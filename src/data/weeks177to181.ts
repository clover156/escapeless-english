import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_177 = buildWeekLessons({
  weekNumber: 177,
  level: 'Level B1→B2',
  weekTitleVi: 'Lập luận chặt chẽ: Claim, Evidence & Reasoning',
  weekTitleEn: 'Building a Logical Argument',
  days: [
    {
      dayNumber: 1,
      slug: 'stating-a-clear-claim',
      title: { vi: 'Nêu luận điểm chính xác & có trọng tâm', en: 'Stating a Clear, Defensible Claim' },
      subtitle: { vi: 'claim, thesis, premise, compelling, substantiate, nuanced', en: 'Frame a central argument that invites serious discussion' },
      goal: {
        vi: 'Phân biệt giữa ý kiến cảm tính và một luận điểm (claim) rõ ràng, có thể bảo vệ được bằng lý lẽ.',
        en: 'Distinguish between a vague opinion and a clear, defensible claim in professional discussions.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Level B1→B2! Module 1 tập trung vào Nghệ thuật Thuyết phục & Lập luận. Ngày đầu tiên, bạn sẽ học cách đặt một luận điểm (claim) sắc bén nhưng vẫn chừng mực (nuanced) để người nghe sẵn sàng lắng nghe.',
        en: 'Welcome to Level B1→B2! Module 1 focuses on Persuasion & Argumentation. Today you will learn how to frame a sharp yet nuanced claim that earns your audience’s attention.',
      },
      vocab: [
        { en: 'claim', ipa: '/kleɪm/', vi: 'luận điểm, khẳng định cần chứng minh', example: 'Your central claim should be specific enough to debate.', exampleVi: 'Luận điểm trung tâm của bạn cần đủ cụ thể để có thể tranh luận.' },
        { en: 'premise', ipa: '/ˈprem.ɪs/', vi: 'tiền đề, cơ sở lập luận', example: 'The entire proposal rests on the premise that demand will grow.', exampleVi: 'Toàn bộ đề xuất dựa trên tiền đề rằng nhu cầu sẽ tăng.' },
        { en: 'compelling', ipa: '/kəmˈpel.ɪŋ/', vi: 'thuyết phục, lôi cuốn mạnh mẽ', example: 'She made a compelling case for extending the pilot program.', exampleVi: 'Cô ấy đưa ra lập luận rất thuyết phục cho việc gia hạn chương trình thử nghiệm.' },
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh, củng cố bằng bằng chứng', example: 'We need concrete metrics to substantiate this claim.', exampleVi: 'Chúng ta cần số liệu cụ thể để chứng minh luận điểm này.' },
        { en: 'nuanced', ipa: '/ˈnuː.ɑːnst/', vi: 'tinh tế, có sắc thái (không cực đoan)', example: 'A nuanced argument acknowledges both benefits and limitations.', exampleVi: 'Một lập luận tinh tế luôn nhìn nhận cả lợi ích lẫn hạn chế.' },
        { en: 'overstate', ipa: '/ˌoʊ.vɚˈsteɪt/', vi: 'nói quá, phóng đại', example: 'Be careful not to overstate the impact of a single feature.', exampleVi: 'Hãy cẩn thận đừng phóng đại tác động của một tính năng đơn lẻ.' },
      ],
      patterns: [
        {
          en: 'My central claim is that [hybrid onboarding] improves [retention] without [raising costs].',
          vi: 'Luận điểm chính của tôi là [đào tạo kết hợp] cải thiện [tỷ lệ giữ chân] mà không [tăng chi phí].',
          note: { vi: 'Cấu trúc mở đầu mạch lạc khi trình bày đề xuất trước nhóm.', en: 'Clean opening frame for presenting a proposal.' },
        },
        {
          en: 'While I see the appeal of [moving fast], the premise that [quality can wait] is flawed.',
          vi: 'Dù tôi hiểu sức hấp dẫn của việc [đi nhanh], tiền đề rằng [chất lượng có thể đợi] là chưa vững.',
        },
        {
          en: 'To substantiate this point, let us look at [the retention figures from Q3].',
          vi: 'Để chứng minh điểm này, hãy xem [số liệu giữ chân nhân sự từ quý 3].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm 2 STAN: sờb-STAN-shee-ayt, chú ý âm /ʃ/ nhẹ ở âm tiết thứ 3.', en: 'Stress the second syllable STAN: suhb-STAN-shee-ayt.' },
          example: 'substantiate · compelling · nuanced',
        },
        {
          sound: 'premise /ˈprem.ɪs/',
          ipa: '/ˈprem.ɪs/',
          tip: { vi: 'Nhấn âm đầu PREM, âm cuối /s/ (không đọc là /z/): PREM-iss.', en: 'Stress PREM and end with a crisp /s/: PREM-iss.' },
          example: 'premise · promise',
        },
      ],
      audioLines: [
        'In a high-stakes meeting, a strong opinion is rarely enough on its own.',
        'You need a clear central claim that your listeners can evaluate fairly.',
        'My central claim is that structured peer reviews cut bug rates in half.',
        'Rather than overstating the benefits, a nuanced argument stays grounded in reality.',
        'Once your premise is clear, you can substantiate it with real evidence.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý trọng âm của "substantiate", "premise" và "nuanced".', en: 'Listen to the 5 lines, noting stress on "substantiate", "premise", and "nuanced".' },
        { vi: 'Tự đặt 1 luận điểm (claim) về một thay đổi ở nơi làm việc hoặc học tập và thu âm.', en: 'Record a 2-sentence claim about a workplace or study improvement.' },
      ],
      voicePromptEn: 'My central claim is that shorter weekly meetings boost focus, and we can substantiate it with team output.',
      voicePromptVi: 'Luận điểm chính của tôi là họp tuần ngắn hơn giúp tăng tập trung, và ta có thể chứng minh bằng hiệu suất nhóm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận cách chọn bằng chứng (evidence) đáng tin cậy!', en: 'Day 2: Listening to how teams evaluate credible evidence!' },
    },
    {
      dayNumber: 2,
      slug: 'evaluating-credible-evidence',
      title: { vi: 'Đánh giá & Chọn lọc bằng chứng tin cậy', en: 'Evaluating & Selecting Credible Evidence' },
      subtitle: { vi: 'empirical, anecdotal, sample size, corroborate, cherry-pick', en: 'Separate solid data from weak anecdotes' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về chất lượng bằng chứng và phân biệt dữ liệu thực nghiệm với câu chuyện cá nhân.',
        en: 'Understand a discussion on evidence quality and distinguish empirical data from anecdotal stories.',
      },
      intro: {
        vi: 'Một luận điểm hay sẽ sụp đổ nếu dựa trên bằng chứng yếu. Hôm nay bạn sẽ nghe Linh và David rà soát số liệu trước khi trình bày lên ban giám đốc.',
        en: 'A strong claim collapses if the evidence is weak. Today you will hear Linh and David audit their supporting data before an executive review.',
      },
      vocab: [
        { en: 'empirical', ipa: '/ɪmˈpɪr.ɪ.kəl/', vi: 'thực nghiệm, dựa trên quan sát/số liệu thực tế', example: 'We need empirical evidence, not just gut feelings.', exampleVi: 'Chúng ta cần bằng chứng thực nghiệm, không chỉ là linh cảm.' },
        { en: 'anecdotal', ipa: '/ˌæn.ɪkˈdoʊ.t̬əl/', vi: 'mang tính giai thoại, chuyện cá nhân (chưa đại diện)', example: 'Two positive comments are anecdotal, not a market trend.', exampleVi: 'Hai nhận xét tích cực chỉ là chuyện cá nhân, chưa phải xu hướng thị trường.' },
        { en: 'sample size', ipa: '/ˈsæm.pəl saɪz/', vi: 'cỡ mẫu (khảo sát/nghiên cứu)', example: 'A sample size of ten users is too small for a product launch.', exampleVi: 'Cỡ mẫu 10 người dùng là quá nhỏ cho một đợt ra mắt sản phẩm.' },
        { en: 'corroborate', ipa: '/kəˈrɑː.bə.reɪt/', vi: 'củng cố, xác nhận chéo', example: 'Support tickets corroborate what the survey results show.', exampleVi: 'Phiếu hỗ trợ khách hàng xác nhận chéo đúng những gì khảo sát cho thấy.' },
        { en: 'cherry-pick', ipa: '/ˈtʃer.i.pɪk/', vi: 'chọn lọc thiên vị (chỉ lấy phần có lợi)', example: 'If we cherry-pick the best week, the board will spot it immediately.', exampleVi: 'Nếu ta chỉ chọn tuần đẹp nhất, hội đồng sẽ nhận ra ngay.' },
      ],
      patterns: [
        {
          en: 'That sounds promising, though it is mostly [anecdotal] unless we [check the full dataset].',
          vi: 'Nghe có vẻ hứa hẹn, nhưng chủ yếu mới là [chuyện cá nhân] trừ khi ta [kiểm tra toàn bộ dữ liệu].',
          note: { vi: 'Cách phản hồi lịch sự khi đồng nghiệp đưa ví dụ đơn lẻ.', en: 'Polite pushback when someone relies on a single story.' },
        },
        {
          en: 'The [survey findings] are corroborated by [our quarterly retention report].',
          vi: '[Kết quả khảo sát] được xác nhận chéo bởi [báo cáo giữ chân khách hàng theo quý].',
        },
        {
          en: 'Given the small [sample size], we should avoid [drawing broad conclusions].',
          vi: 'Vì [cỡ mẫu] còn nhỏ, ta nên tránh [rút ra kết luận quá rộng].',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/kəˈrɑː.bə.reɪt/',
          tip: { vi: 'Nhấn âm 2 ROB: kờ-ROB-ờ-rayt (4 âm tiết rõ ràng).', en: 'Stress ROB: kuh-ROB-uh-rayt.' },
          example: 'corroborate · empirical',
        },
        {
          sound: 'anecdotal /ˌæn.ɪkˈdoʊ.t̬əl/',
          ipa: '/ˌæn.ɪkˈdoʊ.t̬əl/',
          tip: { vi: 'Nhấn chính ở DO: an-ik-DOH-tuhl.', en: 'Primary stress on DO: an-ik-DOH-tuhl.' },
          example: 'anecdotal · cherry-pick',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'David, I reviewed our slide deck, and I am worried our second argument relies too much on anecdotal feedback.' },
        { speaker: 'B', speakerLabel: 'David', text: 'You mean the three customer quotes? I thought they made the story feel more human.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'They do, but the directors will ask for empirical data. A sample size of three is easy to dismiss.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Fair point. What if we pair those quotes with the six-month usage logs to corroborate the trend?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Much better. Just make sure we include the slower months too, so it does not look like we cherry-picked the numbers.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Agreed. Showing the full picture actually makes our claim more credible.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra bên dưới.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Thu âm câu giải thích lý do vì sao dữ liệu cần được xác nhận chéo (corroborate).', en: 'Record a sentence explaining why data should be corroborated.' },
      ],
      voicePromptEn: 'Quotes are helpful, but we need empirical data and a larger sample size to corroborate our claim.',
      voicePromptVi: 'Trích dẫn rất hữu ích, nhưng ta cần dữ liệu thực nghiệm và cỡ mẫu lớn hơn để xác nhận chéo luận điểm.',
      nextDayTeaser: { vi: 'Ngày 3: Cầu nối Reasoning — giải thích TẠI SAO bằng chứng lại chứng minh cho luận điểm!', en: 'Day 3: Reasoning — explaining WHY your evidence proves your claim!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w177d2-q1',
            question: { vi: 'Linh lo ngại điều gì về luận điểm thứ hai trong slide?', en: 'What is Linh worried about regarding the second argument?' },
            options: ['It has too many charts', 'It relies too much on anecdotal feedback', 'It is too long for the directors'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói cô lo luận điểm thứ hai dựa quá nhiều vào phản hồi mang tính cá nhân (anecdotal feedback).', en: 'Linh says it relies too much on anecdotal feedback.' },
          },
          {
            id: 'w177d2-q2',
            question: { vi: 'David đề xuất giải pháp gì để củng cố phần trình bày?', en: 'What solution does David propose?' },
            options: ['Removing all customer quotes', 'Pairing the quotes with six-month usage logs', 'Asking three more customers'],
            correctIndex: 1,
            explanation: { vi: 'David đề xuất ghép trích dẫn với dữ liệu sử dụng trong 6 tháng để xác nhận chéo xu hướng.', en: 'David suggests pairing the quotes with six-month usage logs to corroborate the trend.' },
          },
          {
            id: 'w177d2-q3',
            question: { vi: 'Tại sao Linh nhắc David đưa cả những tháng chậm vào báo cáo?', en: 'Why does Linh remind David to include the slower months?' },
            options: ['To avoid looking like they cherry-picked the numbers', 'To make the presentation longer', 'To lower expectations for next year'],
            correctIndex: 0,
            explanation: { vi: 'Để không bị đánh giá là chỉ chọn lọc số liệu có lợi (cherry-picked).', en: 'So it does not look like they cherry-picked the numbers.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'connecting-evidence-with-reasoning',
      title: { vi: 'Kết nối bằng chứng với lập luận (Reasoning)', en: 'Connecting Evidence to Claims with Reasoning' },
      subtitle: { vi: 'warrant, bridge the gap, follow from, imply, underlying mechanism', en: 'Explain why your evidence actually supports your conclusion' },
      goal: {
        vi: 'Không chỉ ném số liệu ra rồi im lặng, mà biết dùng reasoning để giải thích cơ chế liên kết giữa dữ liệu và kết luận.',
        en: 'Explain the logical bridge between raw evidence and your conclusion instead of letting data speak alone.',
      },
      intro: {
        vi: 'Nhiều người nói: "Doanh số tăng 15%, nên hãy giữ chiến dịch này." Nhưng thiếu bước giải thích TẠI SAO. Hôm nay bạn sẽ học cách xây dựng cầu nối reasoning.',
        en: 'Many speakers state a number and jump straight to a conclusion without explaining why. Today you will practice building the reasoning bridge.',
      },
      vocab: [
        { en: 'reasoning', ipa: '/ˈriː.zən.ɪŋ/', vi: 'chuỗi lý lẽ, lập luận giải thích', example: 'Your data is accurate, but the reasoning between steps feels rushed.', exampleVi: 'Số liệu của bạn đúng, nhưng chuỗi lý lẽ giữa các bước hơi vội.' },
        { en: 'bridge the gap', ipa: '/brɪdʒ ðə ɡæp/', vi: 'lấp khoảng trống, nối liền hai ý', example: 'Explicit reasoning bridges the gap between raw metrics and action.', exampleVi: 'Lý lẽ rõ ràng giúp nối liền số liệu thô với hành động cụ thể.' },
        { en: 'imply', ipa: '/ɪmˈplaɪ/', vi: 'hàm ý, dẫn tới hệ quả logic', example: 'Lower response times do not automatically imply higher satisfaction.', exampleVi: 'Thời gian phản hồi nhanh hơn không mặc nhiên hàm ý mức độ hài lòng cao hơn.' },
        { en: 'underlying', ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ/', vi: 'nằm bên dưới, cốt lõi', example: 'We must examine the underlying cause before changing policy.', exampleVi: 'Chúng ta cần xem xét nguyên nhân cốt lõi trước khi đổi chính sách.' },
        { en: 'consistent with', ipa: '/kənˈsɪs.tənt wɪð/', vi: 'nhất quán, phù hợp với', example: 'This pattern is consistent with what we observed in other regions.', exampleVi: 'Xu hướng này nhất quán với những gì ta quan sát ở các khu vực khác.' },
      ],
      patterns: [
        {
          en: 'This matters because [faster onboarding] directly reduces [early-stage drop-off].',
          vi: 'Điều này quan trọng bởi vì [quy trình nhập môn nhanh hơn] trực tiếp giảm [tỷ lệ bỏ cuộc sớm].',
          note: { vi: 'Mẫu câu đơn giản nhất để nối bằng chứng với kết luận.', en: 'Direct bridge from evidence to impact.' },
        },
        {
          en: 'These figures do not merely show [higher traffic]; they imply that [users are returning organically].',
          vi: 'Những con số này không chỉ cho thấy [lưu lượng cao hơn]; chúng hàm ý rằng [người dùng đang quay lại tự nhiên].',
        },
        {
          en: 'That pattern is consistent with the underlying shift in [customer expectations].',
          vi: 'Xu hướng đó nhất quán với sự dịch chuyển cốt lõi trong [kỳ vọng của khách hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'underlying /ˌʌn.dɚˈlaɪ.ɪŋ/',
          ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ/',
          tip: { vi: 'Nhấn chính ở LIE: uhn-der-LY-ing.', en: 'Primary stress on LIE: uhn-der-LY-ing.' },
          example: 'underlying · imply',
        },
        {
          sound: 'consistent /kənˈsɪs.tənt/',
          ipa: '/kənˈsɪs.tənt/',
          tip: { vi: 'Nhấn âm 2 SIS: kờn-SIS-tờnt (không bỏ âm /t/ cuối).', en: 'Stress SIS and release the final /t/: kuhn-SIS-tuhnt.' },
          example: 'consistent with · reasoning',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus', text: 'In your draft, you wrote that support calls dropped twenty percent, so we should cut staff.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Is that not a logical conclusion? Fewer calls mean less demand.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Not necessarily. Fewer calls do not automatically imply fewer problems—maybe customers gave up waiting.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Oh, I see the gap in my reasoning. I need to check whether resolution rates stayed high.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Exactly. If satisfaction rose while calls fell, that is consistent with better self-service tools.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Got it. I will add a sentence explaining that underlying mechanism.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và phân biệt dữ liệu thô với bước suy luận.', en: 'Listen to the dialogue and spot the missing reasoning step.' },
        { vi: 'Hoàn thành bài nghe trắc nghiệm và thu âm mẫu câu nối ý với "imply".', en: 'Complete the listening quiz and record a sentence using "imply".' },
      ],
      voicePromptEn: 'Fewer support calls do not automatically imply higher satisfaction unless resolution rates remain consistent.',
      voicePromptVi: 'Ít cuộc gọi hỗ trợ hơn không mặc nhiên hàm ý sự hài lòng cao hơn trừ khi tỷ lệ giải quyết vẫn ổn định.',
      nextDayTeaser: { vi: 'Ngày 4: Nhận diện ngụy biện (logical fallacies) thường gặp trong tranh luận!', en: 'Day 4: Spotting common logical fallacies in everyday arguments!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc trao đổi giữa Marcus và Mai rồi chọn đáp án đúng.', en: 'Listen to Marcus and Mai and choose the correct answer.' },
        items: [
          {
            id: 'w177d3-q1',
            question: { vi: 'Mai ban đầu kết luận điều gì từ việc cuộc gọi hỗ trợ giảm 20%?', en: 'What did Mai initially conclude from the 20% drop in support calls?' },
            options: ['They should hire more agents', 'They should reduce support staff', 'They should redesign the website'],
            correctIndex: 1,
            explanation: { vi: 'Mai viết rằng vì cuộc gọi giảm 20% nên công ty nên cắt giảm nhân sự.', en: 'Mai wrote that they should cut staff because calls dropped 20%.' },
          },
          {
            id: 'w177d3-q2',
            question: { vi: 'Marcus chỉ ra lỗ hổng lập luận nào?', en: 'What flaw in reasoning does Marcus point out?' },
            options: ['Customers might have simply given up waiting', 'The 20% number was typed wrong', 'Support agents worked fewer hours'],
            correctIndex: 0,
            explanation: { vi: 'Cuộc gọi giảm có thể do khách hàng bỏ cuộc khi chờ quá lâu chứ không hẳn ít lỗi hơn.', en: 'Customers may have given up waiting rather than having fewer problems.' },
          },
          {
            id: 'w177d3-q3',
            question: { vi: 'Điều kiện nào giúp chứng minh công cụ tự phục vụ (self-service) thực sự hiệu quả?', en: 'What would confirm that self-service tools actually worked?' },
            options: ['Longer phone scripts', 'Rising satisfaction alongside fewer calls', 'More email templates'],
            correctIndex: 1,
            explanation: { vi: 'Nếu mức độ hài lòng tăng trong khi cuộc gọi giảm, điều đó mới nhất quán với công cụ tự phục vụ tốt hơn.', en: 'Rising satisfaction while calls fell would be consistent with better self-service tools.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'spotting-logical-fallacies',
      title: { vi: 'Nhận diện ngụy biện phổ biến (Logical Fallacies)', en: 'Spotting Common Logical Fallacies' },
      subtitle: { vi: 'false dilemma, straw man, correlation, causation, hasty generalization', en: 'Identify weak logic calmly without sounding aggressive' },
      goal: {
        vi: 'Nhận ra các lỗi logic kinh điển như "đánh tráo lựa chọn" (false dilemma) hay "nhầm tương quan thành nhân quả".',
        en: 'Recognize classic logical fallacies such as false dilemmas and confusing correlation with causation.',
      },
      intro: {
        vi: 'Trong tranh luận, người nói hay vô tình (hoặc cố ý) dùng ngụy biện để ép bạn chọn một hướng. Hôm nay bạn sẽ học tên gọi và cách chỉ ra chúng một cách lịch sự.',
        en: 'Speakers often use logical shortcuts—intentionally or not—to force a conclusion. Today you will learn how to spot and address them constructively.',
      },
      vocab: [
        { en: 'false dilemma', ipa: '/ˌfɔːls dɪˈlem.ə/', vi: 'ngụy biện song đề giả (ép chỉ có 2 lựa chọn cực đoan)', example: 'Saying we either cut quality or miss the deadline is a false dilemma.', exampleVi: 'Nói rằng ta hoặc phải giảm chất lượng hoặc trễ hạn là một song đề giả.' },
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'sự tương quan (cùng tăng/giảm nhưng chưa chắc cái này gây ra cái kia)', example: 'There is a correlation between remote work and late emails, not necessarily causation.', exampleVi: 'Có sự tương quan giữa làm từ xa và email muộn, chưa chắc là quan hệ nhân quả.' },
        { en: 'causation', ipa: '/kɔːˈzeɪ.ʃən/', vi: 'quan hệ nhân quả', example: 'Before claiming causation, we need to rule out seasonal effects.', exampleVi: 'Trước khi khẳng định quan hệ nhân quả, ta cần loại trừ yếu tố mùa vụ.' },
        { en: 'hasty generalization', ipa: '/ˈheɪ.sti ˌdʒen.ɚ.əl.əˈzeɪ.ʃən/', vi: 'khái quát vội vàng từ vài trường hợp', example: 'Judging the whole market from two clients is a hasty generalization.', exampleVi: 'Đánh giá cả thị trường từ hai khách hàng là khái quát vội vàng.' },
        { en: 'straw man', ipa: '/ˈstrɔː mæn/', vi: 'ngụy biện dựng bù nhìn (bóp méo ý đối phương cho dễ bác bỏ)', example: 'Saying I oppose all automation is a straw man; I only questioned the timeline.', exampleVi: 'Bảo tôi phản đối mọi tự động hóa là bóp méo ý tôi; tôi chỉ đặt câu hỏi về lộ trình.' },
      ],
      patterns: [
        {
          en: 'Framing this as [A or B] creates a false dilemma; a third option is [C].',
          vi: 'Đặt vấn đề theo kiểu [A hoặc B] tạo ra song đề giả; lựa chọn thứ ba là [C].',
          note: { vi: 'Rất hữu ích khi muốn mở rộng không gian giải pháp trong cuộc họp.', en: 'Great for opening up a third path in rigid debates.' },
        },
        {
          en: 'Just because [X and Y rose together] does not establish causation.',
          vi: 'Chỉ vì [X và Y cùng tăng] không có nghĩa là tồn tại quan hệ nhân quả.',
        },
        {
          en: 'To clarify my position, I am not saying [X]; my concern is specifically [Y].',
          vi: 'Để làm rõ quan điểm, tôi không nói [X]; băn khoăn của tôi cụ thể là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'dilemma /dɪˈlem.ə/',
          ipa: '/dɪˈlem.ə/',
          tip: { vi: 'Nhấn âm 2 LEM: đi-LEM-ờ.', en: 'Stress LEM: dih-LEM-uh.' },
          example: 'false dilemma · straw man',
        },
        {
          sound: 'causation /kɔːˈzeɪ.ʃən/',
          ipa: '/kɔːˈzeɪ.ʃən/',
          tip: { vi: 'Nhấn âm 2 ZAY: kaw-ZAY-shuhn.', en: 'Stress ZAY: kaw-ZAY-shuhn.' },
          example: 'correlation · causation',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena', text: 'Look at this chart: ever since we launched the new dashboard, churn went up. Clearly, the redesign caused it.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Hold on—those two events happened in the same month, but correlation alone does not establish causation.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'So are you saying we should ignore user complaints and keep everything as it is?' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'That is a bit of a straw man. I am not saying we ignore complaints—I just want to check if our price hike in the same week drove the churn.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'Fair enough. Either way, we either roll back the dashboard tonight or lose more accounts.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Wait, framing it as roll back tonight or lose accounts feels like a false dilemma. What if we run a quick survey first?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và xác định 3 lỗi ngụy biện được nhắc tới.', en: 'Listen and identify the 3 logical fallacies mentioned.' },
        { vi: 'Thu âm câu làm rõ quan điểm để tránh bị hiểu nhầm thành "straw man".', en: 'Record a clarification sentence to counter a straw man.' },
      ],
      voicePromptEn: 'Framing this as either cutting quality or missing the deadline is a false dilemma; we can narrow the scope.',
      voicePromptVi: 'Đặt vấn đề là giảm chất lượng hoặc trễ hạn là song đề giả; chúng ta có thể thu hẹp phạm vi.',
      nextDayTeaser: { vi: 'Ngày 5: Cấu trúc bài nói 3 phần — Claim, Evidence, Reasoning mượt mà!', en: 'Day 5: Structuring a smooth 3-part persuasive pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Elena và Tom rồi chọn đáp án đúng.', en: 'Listen to Elena and Tom and choose the correct answer.' },
        items: [
          {
            id: 'w177d4-q1',
            question: { vi: 'Yếu tố nào khác mà Tom muốn kiểm tra ngoài giao diện mới?', en: 'What other factor does Tom want to check besides the new dashboard?' },
            options: ['A competitor’s ad campaign', 'A price hike in the same week', 'A server outage'],
            correctIndex: 1,
            explanation: { vi: 'Tom muốn kiểm tra xem đợt tăng giá cùng tuần có phải nguyên nhân gây rời bỏ (churn) không.', en: 'Tom wants to check if a price hike in the same week drove the churn.' },
          },
          {
            id: 'w177d4-q2',
            question: { vi: 'Tom gọi câu hỏi "Vậy anh bảo ta mặc kệ khiếu nại à?" là gì?', en: 'What does Tom call Elena’s question "Are you saying we should ignore user complaints?"' },
            options: ['A straw man', 'A hasty generalization', 'Empirical data'],
            correctIndex: 0,
            explanation: { vi: 'Tom nói đó là "straw man" vì Elena đang đơn giản hóa quá mức quan điểm của anh.', en: 'Tom calls it a straw man because she distorted his actual point.' },
          },
          {
            id: 'w177d4-q3',
            question: { vi: 'Tom đề xuất lựa chọn thứ ba nào để tránh "false dilemma"?', en: 'What third option does Tom suggest to avoid a false dilemma?' },
            options: ['Hiring new designers', 'Running a quick survey first', 'Extending free trials'],
            correctIndex: 1,
            explanation: { vi: 'Tom đề xuất làm khảo sát nhanh trước thay vì chọn một trong hai cực đoan.', en: 'Tom suggests running a quick survey first.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'structuring-a-three-part-pitch',
      title: { vi: 'Xây dựng đoạn thuyết phục 3 bước (CER)', en: 'Structuring a 3-Part CER Argument' },
      subtitle: { vi: 'signpost, concede, counterargument, reinforce, bottom line', en: 'Deliver Claim, Evidence, and Reasoning in 45 seconds' },
      goal: {
        vi: 'Ghép Claim – Evidence – Reasoning cùng tín hiệu chuyển ý (signposting) để nói mạch lạc trong 45 giây.',
        en: 'Combine Claim, Evidence, and Reasoning with clear signposting in a 45-second spoken argument.',
      },
      intro: {
        vi: 'Biết từ vựng thôi chưa đủ—bạn cần khung sườn để người nghe theo kịp ngay lập tức. Hôm nay ta ghép toàn bộ cấu trúc CER thành một bài nói ngắn gọn, sắc nét.',
        en: 'Vocabulary alone is not enough—listeners need structure to follow your logic effortlessly. Today we assemble Claim, Evidence, and Reasoning into one crisp pitch.',
      },
      vocab: [
        { en: 'signpost', ipa: '/ˈsaɪn.poʊst/', vi: 'đánh dấu chuyển ý (giúp người nghe theo dõi)', example: 'Signposting phrases like "First" and "That brings me to" keep listeners engaged.', exampleVi: 'Các cụm chuyển ý giúp người nghe bám sát mạch nói.' },
        { en: 'concede', ipa: '/kənˈsiːd/', vi: 'thừa nhận một phần hợp lý của phía đối diện', example: 'I concede that the upfront cost is higher, yet the long-term savings are clear.', exampleVi: 'Tôi thừa nhận chi phí ban đầu cao hơn, nhưng khoản tiết kiệm dài hạn rất rõ.' },
        { en: 'counterargument', ipa: '/ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/', vi: 'lập luận phản biện', example: 'Addressing the main counterargument early builds trust.', exampleVi: 'Giải quyết sớm lập luận phản biện chính giúp tạo niềm tin.' },
        { en: 'reinforce', ipa: '/ˌriː.ɪnˈfɔːrs/', vi: 'củng cố, nhấn mạnh lại', example: 'End by reinforcing how the evidence supports your main point.', exampleVi: 'Kết thúc bằng cách nhấn mạnh lại bằng chứng đã củng cố luận điểm chính ra sao.' },
        { en: 'bottom line', ipa: '/ˈbɑː.t̬əm laɪn/', vi: 'điểm mấu chốt cuối cùng', example: 'The bottom line is that pilot testing saves money before a full rollout.', exampleVi: 'Điểm mấu chốt là thử nghiệm nhỏ giúp tiết kiệm tiền trước khi triển khai rộng.' },
      ],
      patterns: [
        {
          en: 'I want to argue that [X]. Looking at [evidence], this matters because [reasoning].',
          vi: 'Tôi muốn lập luận rằng [X]. Nhìn vào [bằng chứng], điều này quan trọng vì [lý lẽ].',
          note: { vi: 'Khung 3 câu chuẩn B2 cho mọi câu trả lời phỏng vấn hoặc họp.', en: 'Reliable 3-sentence B2 frame for meetings and interviews.' },
        },
        {
          en: 'Admittedly, [counterargument]; however, [rebuttal].',
          vi: 'Phải thừa nhận rằng [ý kiến phản biện]; tuy nhiên, [lập luận đáp trả].',
        },
        {
          en: 'The bottom line is that [key takeaway].',
          vi: 'Điểm mấu chốt là [kết luận chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'concede /kənˈsiːd/',
          ipa: '/kənˈsiːd/',
          tip: { vi: 'Nhấn âm 2 SEED: kờn-SEED (âm /iː/ kéo dài nhẹ).', en: 'Stress SEED: kuhn-SEED.' },
          example: 'concede · reinforce',
        },
        {
          sound: 'counterargument /ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/',
          ipa: '/ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/',
          tip: { vi: 'Nhấn chính ở COUN, nhấn phụ ở AR: COUN-ter-AR-gyoo-muhnt.', en: 'Primary stress on COUN, secondary on AR.' },
          example: 'counterargument · bottom line',
        },
      ],
      audioLines: [
        'I want to argue that our team should adopt a four-day focus sprint each month.',
        'Looking at last quarter’s data, uninterrupted blocks raised our code quality score by eighteen percent.',
        'This matters because deep work reduces context switching, which is our biggest source of rework.',
        'Admittedly, scheduling a full sprint takes coordination; however, we can start with just two teams.',
        'The bottom line is that protecting focus time pays for itself within weeks.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 5 câu và ghi chú các từ nối chuyển ý.', en: 'Listen to the 5-line pitch and note the signposting transitions.' },
        { vi: 'Thu âm bài nói 4–5 câu theo khung Claim → Evidence → Reasoning → Concede.', en: 'Record a 4–5 sentence CER pitch with one concession.' },
      ],
      voicePromptEn: 'Admittedly, a pilot takes extra setup; however, the bottom line is that it prevents costly mistakes.',
      voicePromptVi: 'Phải thừa nhận thử nghiệm tốn thêm khâu chuẩn bị; tuy nhiên điểm mấu chốt là nó ngăn sai lầm tốn kém.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — trả lời các câu hỏi chất vấn lập luận trong 5 giây!', en: 'Day 6: Speed drill — defending your logic under 5-second pressure!' },
    },
    {
      dayNumber: 6,
      slug: 'argument-logic-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bảo vệ lập luận trước chất vấn', en: 'Speed Drill: Defending Your Logic' },
      subtitle: { vi: 'claim, substantiate, corroborate, false dilemma, concede', en: 'Respond smoothly when someone challenges your reasoning' },
      goal: {
        vi: 'Phản xạ trong 4–6 giây để nêu luận điểm, bổ sung bằng chứng hoặc chỉ ra lỗ hổng logic lịch sự.',
        en: 'Respond in 4–6 seconds to state claims, add evidence, or politely flag weak reasoning.',
      },
      intro: {
        vi: 'Trong họp thực tế, bạn không có 5 phút để nghĩ câu trả lời. Hãy luyện phản xạ 6 tình huống chất vấn lập luận liên tiếp.',
        en: 'In real meetings, you rarely get five minutes to script a reply. Practice six rapid-fire argumentation prompts.',
      },
      vocab: [
        { en: 'back up', ipa: '/ˈbæk ʌp/', vi: 'hỗ trợ, chứng minh thêm cho ý kiến', example: 'Can you back up that claim with recent numbers?', exampleVi: 'Bạn có thể chứng minh luận điểm đó bằng số liệu gần đây không?' },
        { en: 'hold up', ipa: '/hoʊld ʌp/', vi: 'đứng vững (trước sự kiểm tra/phản biện)', example: 'Does that assumption still hold up in smaller markets?', exampleVi: 'Giả định đó có còn đứng vững ở các thị trường nhỏ hơn không?' },
        { en: 'jump to conclusions', ipa: '/dʒʌmp tuː kənˈkluː.ʒənz/', vi: 'vội vàng kết luận', example: 'Let us not jump to conclusions from one survey.', exampleVi: 'Đừng vội vàng kết luận chỉ từ một khảo sát.' },
        { en: 'factor in', ipa: '/ˈfæk.tɚ ɪn/', vi: 'tính đến, đưa vào phép tính', example: 'Did you factor in training time when estimating the savings?', exampleVi: 'Bạn đã tính đến thời gian đào tạo khi ước tính khoản tiết kiệm chưa?' },
        { en: 'stand by', ipa: '/stænd baɪ/', vi: 'giữ vững, bảo vệ (quan điểm)', example: 'I stand by my recommendation, though we can adjust the rollout pace.', exampleVi: 'Tôi vẫn giữ khuyến nghị của mình, dù ta có thể điều chỉnh tốc độ triển khai.' },
      ],
      patterns: [
        {
          en: 'I stand by [that claim], and I can back it up with [recent data].',
          vi: 'Tôi giữ vững [luận điểm đó], và có thể chứng minh bằng [số liệu gần đây].',
        },
        {
          en: 'Before we jump to conclusions, we need to factor in [seasonal changes].',
          vi: 'Trước khi vội kết luận, ta cần tính đến [biến động theo mùa].',
        },
      ],
      pronunciation: [
        {
          sound: 'conclusions /kənˈkluː.ʒənz/',
          ipa: '/kənˈkluː.ʒənz/',
          tip: { vi: 'Âm /ʒ/ giữa từ đọc như "gi" nhẹ: kờn-KLOO-zhuhnz.', en: 'Soft /ʒ/ in the middle: kuhn-KLOO-zhuhnz.' },
          example: 'jump to conclusions · factor in',
        },
        {
          sound: 'empirical /ɪmˈpɪr.ɪ.kəl/',
          ipa: '/ɪmˈpɪr.ɪ.kəl/',
          tip: { vi: 'Nhấn âm 2 PIR: im-PIR-ih-kuhl.', en: 'Stress PIR: im-PIR-ih-kuhl.' },
          example: 'empirical · corroborate',
        },
      ],
      audioLines: [
        'Quick thinking in a debate does not mean talking faster—it means using clean structures.',
        'When challenged, anchor your reply with a single clear reason.',
        'If someone offers an anecdote, ask politely for empirical evidence.',
        'If they force two extremes, offer a practical third option.',
        'Stay calm, concede valid points, and reinforce your bottom line.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh dưới đây, cố gắng trả lời trước khi hết giờ.', en: 'Complete all 5 speed-drill prompts within the target seconds.' },
        { vi: 'Nghe lại câu trả lời của chính mình để kiểm tra độ trôi chảy.', en: 'Play back your recordings to check fluency and stress.' },
      ],
      voicePromptEn: 'I stand by the proposal, and we can back it up with empirical data from our Q2 pilot.',
      voicePromptVi: 'Tôi giữ vững đề xuất này, và ta có thể chứng minh bằng dữ liệu thực nghiệm từ đợt thử nghiệm quý 2.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết phục Giám đốc sản phẩm giữ ngân sách thử nghiệm!', en: 'Day 7: Role-play pitching your logical argument to Product Director Jordan!' },
      speedDrill: [
        {
          id: 'w177-sd1',
          questionEn: 'How would you state a nuanced claim about remote work?',
          questionVi: 'Bạn sẽ nêu một luận điểm cân bằng về làm việc từ xa thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'My central claim is that hybrid work boosts retention when teams set clear communication norms.',
          hintVi: 'Dùng "My central claim is that..." + điều kiện.',
        },
        {
          id: 'w177-sd2',
          questionEn: 'A colleague relies on two customer quotes. How do you ask for stronger proof?',
          questionVi: 'Đồng nghiệp chỉ dựa vào 2 trích dẫn khách hàng. Bạn hỏi thêm bằng chứng mạnh hơn thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Those quotes are helpful, though we need empirical data to corroborate the trend.',
          hintVi: 'Dùng "empirical data" và "corroborate".',
        },
        {
          id: 'w177-sd3',
          questionEn: 'How do you warn someone not to confuse correlation with causation?',
          questionVi: 'Bạn nhắc khéo ai đó đừng nhầm tương quan thành nhân quả thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Those numbers moved together, but correlation alone does not establish causation.',
          hintVi: 'Dùng "correlation alone does not establish causation".',
        },
        {
          id: 'w177-sd4',
          questionEn: 'Someone says: "Either we launch tomorrow or we fail." How do you respond?',
          questionVi: 'Có người nói: "Hoặc ra mắt ngày mai hoặc thất bại." Bạn đáp lại sao?',
          responseSeconds: 6,
          modelAnswerEn: 'That feels like a false dilemma; a third option is launching to a small beta group first.',
          hintVi: 'Dùng "false dilemma" và đề xuất phương án thứ ba.',
        },
        {
          id: 'w177-sd5',
          questionEn: 'How do you acknowledge a valid downside before defending your idea?',
          questionVi: 'Bạn thừa nhận một điểm yếu hợp lý trước khi bảo vệ ý tưởng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Admittedly, setup takes two weeks; however, the long-term savings outweigh the delay.',
          hintVi: 'Dùng "Admittedly, ...; however, ...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'pitching-logical-argument-roleplay',
      title: { vi: 'Nhập vai: Thuyết phục Giám đốc về chương trình thử nghiệm', en: 'Role-Play: Defending a Pilot Proposal' },
      subtitle: { vi: 'Claim, Evidence, Reasoning, Concession & Rebuttal', en: 'Present and defend a structured argument under questioning' },
      goal: {
        vi: 'Trình bày trọn vẹn lập luận CER và xử lý phản biện của Giám đốc Jordan một cách bình tĩnh, thuyết phục.',
        en: 'Deliver a full CER argument and handle Director Jordan’s pushback calmly and persuasively.',
      },
      intro: {
        vi: 'Ngày tổng kết Tuần 177! Bạn đang ngồi trong buổi duyệt ngân sách với Giám đốc Sản phẩm Jordan để thuyết phục giữ lại chương trình đào tạo người dùng mới.',
        en: 'Week 177 capstone! You are in a budget review with Product Director Jordan to defend keeping a new user-onboarding pilot.',
      },
      vocab: [
        { en: 'rollout', ipa: '/ˈroʊl.aʊt/', vi: 'đợt triển khai rộng rãi', example: 'We should test the feature before a full rollout.', exampleVi: 'Ta nên thử nghiệm tính năng trước khi triển khai rộng rãi.' },
        { en: 'merit', ipa: '/ˈmer.ɪt/', vi: 'giá trị, điểm đáng cân nhắc', example: 'There is merit to your concern about onboarding speed.', exampleVi: 'Băn khoăn của bạn về tốc độ nhập môn rất đáng cân nhắc.' },
      ],
      patterns: [
        {
          en: 'My central claim is that [X], which is corroborated by [Y].',
          vi: 'Luận điểm chính của tôi là [X], được xác nhận chéo bởi [Y].',
        },
        {
          en: 'While I concede [concern], the bottom line is that [key impact].',
          vi: 'Dù tôi thừa nhận [băn khoăn], điểm mấu chốt là [tác động chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Giữ nhịp nhấn rõ ràng ở âm 2 STAN khi trình bày trước sếp.', en: 'Keep STAN crisp in formal presentations.' },
          example: 'substantiate · corroborate · nuanced',
        },
      ],
      audioLines: [
        'In this role-play, lead with your claim, back it up with data, and explain the underlying mechanism.',
        'When Jordan challenges your sample size or timeline, avoid getting defensive.',
        'Concede what is fair, then bring the conversation back to your bottom line.',
      ],
      missionSteps: [
        { vi: 'Đóng vai trình bày và bảo vệ đề xuất với Giám đốc Jordan qua 4 lượt hội thoại.', en: 'Complete all 4 learner turns in the role-play with Director Jordan.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria below.' },
      ],
      voicePromptEn: 'My central claim is that guided onboarding lifts retention, and six-week cohorts substantiate that trend.',
      voicePromptVi: 'Luận điểm chính của tôi là hướng dẫn nhập môn giúp tăng giữ chân, và dữ liệu 6 tuần chứng minh xu hướng đó.',
      nextDayTeaser: { vi: 'Tuần 178: Phản biện giả định một cách khéo léo!', en: 'Week 178: Challenging Assumptions Politely!' },
      rolePlay: {
        scenario: { vi: 'Buổi duyệt ngân sách với Giám đốc Sản phẩm Jordan về việc tiếp tục chương trình thử nghiệm onboarding.', en: 'Budget review with Product Director Jordan on continuing the onboarding pilot.' },
        partnerName: 'Jordan',
        learnerRole: 'Product Specialist',
        lines: [
          { speaker: 'partner', en: 'Thanks for coming in. We are trimming side projects this quarter—why should we keep your onboarding pilot?', vi: 'Cảm ơn bạn đã đến. Quý này chúng ta cắt giảm các dự án phụ—tại sao ta nên giữ lại thử nghiệm onboarding của bạn?' },
          { speaker: 'learner', en: 'My central claim is that guided onboarding cuts early churn, and our six-week cohort data substantiates that.', vi: 'Luận điểm chính của tôi là hướng dẫn nhập môn giảm tỷ lệ rời bỏ sớm, và dữ liệu nhóm 6 tuần đã chứng minh điều đó.', hint: { vi: 'Nêu rõ Claim + bằng chứng hỗ trợ (substantiate).', en: 'State your central claim and how data substantiates it.' } },
          { speaker: 'partner', en: 'Two weeks of good numbers could just be seasonal. How do we know it is not correlation rather than causation?', vi: 'Số liệu tốt vài tuần có thể do mùa vụ. Sao ta biết đó không phải tương quan mà là nhân quả?' },
          { speaker: 'learner', en: 'Fair question. We compared against a control group in the same weeks, and support tickets dropped alongside higher completion—which implies users actually understood the workflow.', vi: 'Câu hỏi rất hay. Chúng tôi đã đối chiếu với nhóm chứng cùng thời điểm, và phiếu hỗ trợ giảm song song với tỷ lệ hoàn thành tăng—điều này hàm ý người dùng thực sự hiểu quy trình.', hint: { vi: 'Dùng reasoning ("implies") và nhóm đối chứng để chứng minh nhân quả.', en: 'Explain the reasoning and control group comparison.' } },
          { speaker: 'partner', en: 'Okay, but if we keep this pilot, we will have to freeze the mobile redesign. It is one or the other.', vi: 'Được rồi, nhưng nếu giữ thử nghiệm này, ta phải đóng băng việc thiết kế lại bản di động. Chỉ chọn một thôi.' },
          { speaker: 'learner', en: 'I think framing it as all-or-nothing is a bit of a false dilemma. What if we keep the pilot lightweight with one designer while mobile moves forward?', vi: 'Tôi nghĩ đặt vấn đề được ăn cả ngã về không hơi giống song đề giả. Ta giữ thử nghiệm gọn nhẹ với một nhà thiết kế trong khi bản di động vẫn chạy thì sao?', hint: { vi: 'Chỉ ra "false dilemma" và đề xuất phương án thứ ba.', en: 'Flag the false dilemma and propose a third option.' } },
          { speaker: 'partner', en: 'That is actually reasonable. What is your bottom line if we approve four more weeks?', vi: 'Nghe cũng hợp lý đấy. Điểm mấu chốt của bạn là gì nếu ta duyệt thêm 4 tuần?' },
          { speaker: 'learner', en: 'Admittedly, it takes a bit of coordination; however, the bottom line is that higher retention will pay for the effort before Q3 ends.', vi: 'Phải thừa nhận cần thêm chút phối hợp; tuy nhiên điểm mấu chốt là tỷ lệ giữ chân cao hơn sẽ bù đắp công sức trước cuối quý 3.', hint: { vi: 'Thừa nhận ngắn ("Admittedly") + chốt "the bottom line is...".', en: 'Concede briefly and close with your bottom line.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w177-c1', label: { vi: 'Cấu trúc Claim – Evidence – Reasoning mạch lạc', en: 'Clear Claim–Evidence–Reasoning flow' }, description: { vi: 'Nêu luận điểm rõ, đưa bằng chứng và giải thích cơ chế liên kết.', en: 'Stated a defensible claim, cited evidence, and explained the reasoning.' }, maxPoints: 5 },
        { id: 'w177-c2', label: { vi: 'Xử lý phản biện & chỉ ra ngụy biện khéo léo', en: 'Constructive handling of pushback & fallacies' }, description: { vi: 'Giải thích nhân quả và hóa giải song đề giả (false dilemma) hợp tác.', en: 'Addressed causation and reframed the false dilemma constructively.' }, maxPoints: 5 },
        { id: 'w177-c3', label: { vi: 'Từ vựng B2 & phát âm chuẩn xác', en: 'B2 vocabulary & clear pronunciation' }, description: { vi: 'Dùng tự nhiên "substantiate", "implies", "bottom line", phát âm rõ trọng âm.', en: 'Used target vocabulary naturally with accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_178 = buildWeekLessons({
  weekNumber: 178,
  level: 'Level B1→B2',
  weekTitleVi: 'Phản biện giả định một cách khéo léo',
  weekTitleEn: 'Challenging Assumptions Politely',
  days: [
    {
      dayNumber: 1,
      slug: 'spotting-unspoken-assumptions',
      title: { vi: 'Nhận diện các giả định ngầm (Unspoken Assumptions)', en: 'Spotting Unspoken Assumptions' },
      subtitle: { vi: 'assumption, take for granted, implicit, presuppose, blind spot', en: 'Surface hidden beliefs before a team commits to a plan' },
      goal: {
        vi: 'Nhận ra những giả định ngầm mà mọi người hay mặc định là đúng (take for granted) trong kế hoạch.',
        en: 'Identify hidden assumptions that teams often take for granted in plans and proposals.',
      },
      intro: {
        vi: 'Nhiều dự án thất bại không phải vì tính toán sai, mà vì một giả định ngầm chưa từng được kiểm chứng. Tuần 178 giúp bạn đặt câu hỏi sắc bén mà vẫn giữ hòa khí.',
        en: 'Many projects fail not from bad math, but from an untested assumption. Week 178 trains you to surface and challenge hidden assumptions diplomatically.',
      },
      vocab: [
        { en: 'assumption', ipa: '/əˈsʌmp.ʃən/', vi: 'giả định, điều mặc định cho là đúng', example: 'Our timeline rests on the assumption that legal review takes two days.', exampleVi: 'Lộ trình của ta dựa trên giả định rằng khâu pháp lý chỉ mất hai ngày.' },
        { en: 'take for granted', ipa: '/teɪk fɔːr ˈɡræn.t̬ɪd/', vi: 'coi là hiển nhiên, mặc định không kiểm tra', example: 'We should not take for granted that users read onboarding emails.', exampleVi: 'Ta không nên coi là hiển nhiên rằng người dùng sẽ đọc email hướng dẫn.' },
        { en: 'implicit', ipa: '/ɪmˈplɪs.ɪt/', vi: 'ngầm hiểu, không nói thẳng ra', example: 'There is an implicit belief here that price is the main barrier.', exampleVi: 'Có một niềm tin ngầm ở đây rằng giá cả là rào cản chính.' },
        { en: 'blind spot', ipa: '/ˈblaɪnd spɑːt/', vi: 'điểm mù (góc khuất dễ bỏ sót)', example: 'Focusing only on power users created a blind spot for beginners.', exampleVi: 'Chỉ tập trung vào người dùng lâu năm đã tạo ra điểm mù với người mới.' },
        { en: 'presuppose', ipa: '/ˌpriː.səˈpoʊz/', vi: 'giả định trước, tiền giả định', example: 'That question presupposes we already have budget approval.', exampleVi: 'Câu hỏi đó mặc định trước rằng ta đã được duyệt ngân sách.' },
      ],
      patterns: [
        {
          en: 'This plan seems to take for granted that [users want more notifications].',
          vi: 'Kế hoạch này dường như đang mặc định rằng [người dùng muốn nhận thêm thông báo].',
          note: { vi: 'Dùng "seems to" để làm mềm câu góp ý.', en: 'Soften the observation with "seems to".' },
        },
        {
          en: 'I wonder if there is an implicit assumption about [team capacity] here.',
          vi: 'Tôi tự hỏi liệu có một giả định ngầm về [năng lực của nhóm] ở đây không.',
        },
        {
          en: 'To avoid a blind spot, could we test whether [the premise holds true]?',
          vi: 'Để tránh điểm mù, ta có thể kiểm tra xem [tiền đề đó có đúng không]?',
        },
      ],
      pronunciation: [
        {
          sound: 'assumption /əˈsʌmp.ʃən/',
          ipa: '/əˈsʌmp.ʃən/',
          tip: { vi: 'Nhấn âm 2 SUMP: ờ-SUMP-shuhn.', en: 'Stress SUMP: uh-SUMP-shuhn.' },
          example: 'assumption · presuppose',
        },
        {
          sound: 'implicit /ɪmˈplɪs.ɪt/',
          ipa: '/ɪmˈplɪs.ɪt/',
          tip: { vi: 'Nhấn âm 2 PLIC: im-PLIS-it.', en: 'Stress PLIC: im-PLIS-it.' },
          example: 'implicit · blind spot',
        },
      ],
      audioLines: [
        'Every project plan is built on a handful of quiet assumptions.',
        'Sometimes a team takes for granted that customers behave the same way they do.',
        'Other times, an implicit deadline pressure creates a blind spot around quality.',
        'Good critical thinkers do not attack people—they gently surface the hidden premise.',
        'Once an assumption is on the table, the whole group can test it together.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "seems to" và "I wonder if".', en: 'Listen to the 5 lines, noting hedging phrases like "seems to" and "I wonder if".' },
        { vi: 'Thu âm 1 câu chỉ ra một giả định ngầm trong tình huống công việc quen thuộc.', en: 'Record a polite sentence surfacing a hidden assumption.' },
      ],
      voicePromptEn: 'I wonder if we are taking for granted that every client has time for a weekly call.',
      voicePromptVi: 'Tôi tự hỏi liệu ta có đang mặc định rằng mọi khách hàng đều có thời gian họp hàng tuần không.',
      nextDayTeaser: { vi: 'Ngày 2: Nghệ thuật "Softening & Hedging" — phản biện mà không gây phòng thủ!', en: 'Day 2: Hedging & diplomatic questioning in team discussions!' },
    },
    {
      dayNumber: 2,
      slug: 'diplomatic-hedging-questions',
      title: { vi: 'Đặt câu hỏi khéo léo (Hedging & Softening)', en: 'Diplomatic Hedging & Probing Questions' },
      subtitle: { vi: 'push back, play devil’s advocate, probe, defensive, constructively', en: 'Challenge ideas without triggering defensiveness' },
      goal: {
        vi: 'Nghe hiểu cách dùng ngôn ngữ làm mềm (hedging) và đặt câu hỏi mở để phản biện mang tính xây dựng.',
        en: 'Understand diplomatic hedging and open-ended probing questions that invite reflection rather than defensiveness.',
      },
      intro: {
        vi: 'Nói thẳng "Anh sai rồi" sẽ đóng sập cuộc đối thoại. Hôm nay bạn sẽ nghe Nam và Claire thảo luận về chiến dịch giảm giá bằng các câu hỏi thăm dò tinh tế.',
        en: 'Saying "You are wrong" shuts down dialogue. Today you will hear Nam and Claire examine a discount campaign using diplomatic probing questions.',
      },
      vocab: [
        { en: 'push back', ipa: '/ˈpʊʃ bæk/', vi: 'phản biện, bày tỏ sự không đồng tình khéo léo', example: 'It is healthy to push back respectfully when a target feels unrealistic.', exampleVi: 'Việc phản biện tôn trọng khi mục tiêu thiếu thực tế là rất lành mạnh.' },
        { en: 'devil’s advocate', ipa: '/ˌdev.əlz ˈæd.və.kət/', vi: 'người đóng vai phản biện (để kiểm tra độ vững của ý tưởng)', example: 'Let me play devil’s advocate for a moment: what if costs double?', exampleVi: 'Cho phép tôi đóng vai phản biện một chút: nếu chi phí tăng gấp đôi thì sao?' },
        { en: 'probe', ipa: '/proʊb/', vi: 'đào sâu, thăm dò kỹ hơn', example: 'Her questions gently probed the weakest part of the forecast.', exampleVi: 'Câu hỏi của cô ấy khéo léo đào sâu phần yếu nhất trong bản dự báo.' },
        { en: 'defensive', ipa: '/dɪˈfen.sɪv/', vi: 'phòng thủ, dễ tự ái khi bị góp ý', example: 'Framing feedback around the data keeps people from getting defensive.', exampleVi: 'Đặt góp ý xoay quanh dữ liệu giúp mọi người không bị tâm lý phòng thủ.' },
        { en: 'constructively', ipa: '/kənˈstrʌk.tɪv.li/', vi: 'một cách xây dựng', example: 'She challenged the timeline constructively and offered a workaround.', exampleVi: 'Cô ấy phản biện lộ trình một cách xây dựng và đề xuất phương án thay thế.' },
      ],
      patterns: [
        {
          en: 'Just to play devil’s advocate, what happens if [suppliers delay delivery]?',
          vi: 'Xin phép đóng vai phản biện một chút, điều gì xảy ra nếu [nhà cung cấp giao trễ]?',
          note: { vi: 'Cụm "devil’s advocate" báo hiệu bạn chỉ đang giúp kiểm tra rủi ro, không công kích cá nhân.', en: 'Signals you are stress-testing the idea, not attacking the person.' },
        },
        {
          en: 'Could we probe a little deeper into how you arrived at [that estimate]?',
          vi: 'Ta có thể tìm hiểu sâu hơn một chút về cách bạn tính ra [ước tính đó] được không?',
        },
        {
          en: 'I am all for [the goal], though I am slightly hesitant about [the method].',
          vi: 'Tôi hoàn toàn ủng hộ [mục tiêu], nhưng tôi hơi băn khoăn về [cách làm].',
        },
      ],
      pronunciation: [
        {
          sound: 'advocate /ˈæd.və.kət/',
          ipa: '/ˈæd.və.kət/',
          tip: { vi: 'Danh từ đọc đuôi -kət (AD-vuh-kuht), khác với động từ -keɪt.', en: 'As a noun, end with /-kət/: AD-vuh-kuht.' },
          example: 'devil’s advocate · constructively',
        },
        {
          sound: 'defensive /dɪˈfen.sɪv/',
          ipa: '/dɪˈfen.sɪv/',
          tip: { vi: 'Nhấn âm 2 FEN: dih-FEN-siv.', en: 'Stress FEN: dih-FEN-siv.' },
          example: 'defensive · probe',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Claire', text: 'So if we offer a thirty-percent discount this Friday, sign-ups should jump right away.' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'I am all for boosting sign-ups, though I am slightly hesitant about discounting that deeply.' },
        { speaker: 'A', speakerLabel: 'Claire', text: 'Oh? Do you think thirty percent is still not enough?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Actually, just to play devil’s advocate, what if heavy discounts attract bargain hunters who cancel next month?' },
        { speaker: 'A', speakerLabel: 'Claire', text: 'Hmm, that is a fair pushback. I assumed discounted users would convert at the same rate.' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Could we probe last year’s promo data for five minutes before locking the rate?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu dùng "I am all for..., though I am slightly hesitant about...".', en: 'Record a diplomatic pushback using "I am all for..., though...".' },
      ],
      voicePromptEn: 'I am all for boosting sign-ups, though I am slightly hesitant about assuming discounts guarantee retention.',
      voicePromptVi: 'Tôi hoàn toàn ủng hộ tăng lượt đăng ký, nhưng hơi băn khoăn về giả định giảm giá sẽ đảm bảo giữ chân khách.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm tra "Conventional Wisdom" — những điều ai cũng làm nhưng chưa chắc đúng!', en: 'Day 3: Questioning conventional wisdom!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Claire và Nam rồi chọn đáp án đúng.', en: 'Listen to Claire and Nam and choose the correct answer.' },
        items: [
          {
            id: 'w178d2-q1',
            question: { vi: 'Claire đề xuất mức giảm giá bao nhiêu cho thứ Sáu?', en: 'What discount does Claire propose for Friday?' },
            options: ['15 percent', '30 percent', '50 percent'],
            correctIndex: 1,
            explanation: { vi: 'Claire đề xuất giảm giá 30% để tăng lượt đăng ký.', en: 'Claire proposes a 30% discount.' },
          },
          {
            id: 'w178d2-q2',
            question: { vi: 'Nam lo ngại rủi ro gì khi giảm giá sâu?', en: 'What risk does Nam raise about deep discounting?' },
            options: ['The website might crash', 'It might attract bargain hunters who cancel quickly', 'Competitors will sue them'],
            correctIndex: 1,
            explanation: { vi: 'Nam lo giảm giá sâu sẽ thu hút người săn giá rẻ rồi hủy ngay tháng sau.', en: 'Nam worries it will attract bargain hunters who cancel next month.' },
          },
          {
            id: 'w178d2-q3',
            question: { vi: 'Hai người đồng ý làm gì trước khi chốt mức giảm giá?', en: 'What do they agree to do before locking the discount rate?' },
            options: ['Ask the CEO', 'Check last year’s promo data', 'Run a social media poll'],
            correctIndex: 1,
            explanation: { vi: 'Nam đề nghị xem nhanh dữ liệu khuyến mãi năm ngoái trước khi chốt.', en: 'Nam suggests probing last year’s promo data.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'questioning-conventional-wisdom',
      title: { vi: 'Đặt câu hỏi cho "Lẽ thường" (Conventional Wisdom)', en: 'Questioning Conventional Wisdom' },
      subtitle: { vi: 'conventional wisdom, status quo, outdated, valid, context-dependent', en: 'Evaluate whether "how we always do it" still fits today' },
      goal: {
        vi: 'Nghe hiểu cách đặt vấn đề khi một quy trình cũ ("we have always done it this way") không còn phù hợp bối cảnh mới.',
        en: 'Question outdated habits politely when past practices no longer fit the current context.',
      },
      intro: {
        vi: 'Câu nói nguy hiểm nhất trong tổ chức là: "Trước giờ vẫn làm thế mà." Hôm nay bạn sẽ học cách chất vấn thói quen cũ một cách tôn trọng lịch sử nhưng hướng về thực tại.',
        en: 'One of the riskiest phrases in any team is "We have always done it this way." Today you will practice respecting past wisdom while checking if it still holds.',
      },
      vocab: [
        { en: 'conventional wisdom', ipa: '/kənˈven.ʃən.əl ˈwɪz.dəm/', vi: 'quan niệm phổ thông, lẽ thường được số đông tin', example: 'Conventional wisdom says longer meetings mean better alignment.', exampleVi: 'Quan niệm phổ thông cho rằng họp càng lâu thì càng đồng bộ tốt.' },
        { en: 'status quo', ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/', vi: 'hiện trạng sẵn có', example: 'Challenging the status quo requires tact and clear examples.', exampleVi: 'Thách thức hiện trạng đòi hỏi sự khéo léo và ví dụ rõ ràng.' },
        { en: 'outdated', ipa: '/ˌaʊtˈdeɪ.t̬ɪd/', vi: 'lỗi thời, không còn hợp thời', example: 'That approval rule feels outdated for a remote team.', exampleVi: 'Quy tắc phê duyệt đó có vẻ lỗi thời với một nhóm làm việc từ xa.' },
        { en: 'context-dependent', ipa: '/ˈkɑːn.tekst dɪˈpen.dənt/', vi: 'phụ thuộc vào bối cảnh', example: 'Best practices are often context-dependent rather than universal.', exampleVi: 'Các cách làm chuẩn thường phụ thuộc bối cảnh chứ không đúng cho mọi nơi.' },
        { en: 'revisit', ipa: '/ˌriːˈvɪz.ɪt/', vi: 'xem xét lại, rà soát lại', example: 'Maybe it is time to revisit our assumption about weekly reports.', exampleVi: 'Có lẽ đã đến lúc xem xét lại giả định về báo cáo tuần.' },
      ],
      patterns: [
        {
          en: 'That rule made sense when [the team was five people], but it may be outdated now.',
          vi: 'Quy tắc đó hợp lý khi [nhóm chỉ có 5 người], nhưng giờ có thể đã lỗi thời.',
          note: { vi: 'Công nhận giá trị quá khứ trước khi đề xuất thay đổi.', en: 'Honors past logic before proposing an update.' },
        },
        {
          en: 'While conventional wisdom says [X], our context is different because [Y].',
          vi: 'Dù quan niệm phổ thông nói [X], bối cảnh của ta khác vì [Y].',
        },
        {
          en: 'Is it worth revisiting the status quo on [annual reviews]?',
          vi: 'Liệu có đáng để xem xét lại hiện trạng về [đánh giá thường niên] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'status quo /ˌsteɪ.t̬əs ˈkwoʊ/',
          ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/',
          tip: { vi: 'Mỹ hay đọc STAY-tuhs KWOH (nhấn chính ở KWOH).', en: 'US pronunciation: STAY-tuhs KWOH.' },
          example: 'status quo · outdated',
        },
        {
          sound: 'conventional /kənˈven.ʃən.əl/',
          ipa: '/kənˈven.ʃən.əl/',
          tip: { vi: 'Nhấn âm 2 VEN: kờn-VEN-shuh-nuhl.', en: 'Stress VEN: kuhn-VEN-shuh-nuhl.' },
          example: 'conventional wisdom · revisit',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'Every Friday, everyone spends two hours writing a status memo, even though we track tasks live.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'True, but conventional wisdom here is that memos keep leadership informed.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'That made sense when we did not have a shared dashboard, yet it feels outdated now.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'So you think we should challenge the status quo and drop the memo?' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Not drop it overnight—maybe revisit it and ask leaders if a three-bullet summary works better.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Good call. Effectiveness is context-dependent, and saving two hours a week adds up fast.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Thu âm câu dùng "That made sense when..., but...".', en: 'Record a sentence using "That made sense when..., but...".' },
      ],
      voicePromptEn: 'That policy made sense when everyone worked in one office, but it may be outdated now.',
      voicePromptVi: 'Chính sách đó từng hợp lý khi mọi người làm chung một văn phòng, nhưng giờ có thể đã lỗi thời.',
      nextDayTeaser: { vi: 'Ngày 4: Tách biệt Sự thật (Fact), Diễn giải (Interpretation) & Ý kiến (Opinion)!', en: 'Day 4: Separating Facts, Interpretations, and Opinions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Ben và Hana rồi chọn đáp án đúng.', en: 'Listen to Ben and Hana and choose the correct answer.' },
        items: [
          {
            id: 'w178d3-q1',
            question: { vi: 'Mọi người mất bao lâu mỗi thứ Sáu để viết báo cáo tình hình?', en: 'How long do people spend writing the Friday status memo?' },
            options: ['Thirty minutes', 'Two hours', 'Half a day'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói mọi người mất hai tiếng mỗi thứ Sáu dù đã theo dõi công việc trực tuyến.', en: 'Ben says everyone spends two hours every Friday.' },
          },
          {
            id: 'w178d3-q2',
            question: { vi: 'Tại sao Ben cho rằng quy trình viết memo đã lỗi thời?', en: 'Why does Ben think the memo rule is outdated?' },
            options: ['Leaders stopped reading emails', 'The team now has a shared live dashboard', 'The company hired fewer managers'],
            correctIndex: 1,
            explanation: { vi: 'Trước kia chưa có bảng theo dõi chung (shared dashboard) nên cần memo, giờ đã có rồi.', en: 'They now have a shared dashboard for live task tracking.' },
          },
          {
            id: 'w178d3-q3',
            question: { vi: 'Ben đề xuất thay đổi theo cách nào?', en: 'How does Ben suggest changing the process?' },
            options: ['Deleting all Friday reports immediately', 'Asking leaders if a three-bullet summary works better', 'Moving the memo to Monday'],
            correctIndex: 1,
            explanation: { vi: 'Ben đề xuất hỏi lãnh đạo xem bản tóm tắt 3 gạch đầu dòng có ổn hơn không.', en: 'Ben suggests asking leaders if a three-bullet summary works better.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'separating-fact-from-interpretation',
      title: { vi: 'Tách biệt Sự thật (Fact) & Diễn giải (Interpretation)', en: 'Separating Facts from Interpretations' },
      subtitle: { vi: 'objective, subjective, leap, alternate explanation, verify', en: 'Unpack loaded statements into observable facts and testable theories' },
      goal: {
        vi: 'Biết cách tách một nhận định cảm tính thành phần sự kiện khách quan và phần suy diễn chủ quan.',
        en: 'Deconstruct loaded claims into objective facts and subjective interpretations.',
      },
      intro: {
        vi: 'Khi ai đó nói "Khách hàng không thích tính năng mới", đó là sự thật hay là cách họ diễn giải một con số? Hôm nay bạn sẽ học cách bóc tách hai lớp này.',
        en: 'When someone says "Customers hate the new feature," is that a fact or an interpretation? Today you will practice separating the two.',
      },
      vocab: [
        { en: 'objective', ipa: '/əbˈdʒek.tɪv/', vi: 'khách quan (dựa trên sự thật đo đếm được)', example: 'Let us start with the objective facts before debating causes.', exampleVi: 'Hãy bắt đầu với các sự kiện khách quan trước khi tranh luận nguyên nhân.' },
        { en: 'interpretation', ipa: '/ɪnˌtɝː.prəˈteɪ.ʃən/', vi: 'cách diễn giải, góc nhìn', example: 'Low clicks could have more than one interpretation.', exampleVi: 'Lượt nhấp thấp có thể có nhiều hơn một cách diễn giải.' },
        { en: 'leap', ipa: '/liːp/', vi: 'bước nhảy vọt (trong suy luận, thiếu bước đệm)', example: 'Jumping from slow sign-ups to "nobody wants it" is quite a leap.', exampleVi: 'Nhảy từ việc đăng ký chậm sang "chẳng ai muốn dùng" là một bước suy diễn hơi vội.' },
        { en: 'alternate explanation', ipa: '/ˈɔːl.tɚ.nət ˌek.spləˈneɪ.ʃən/', vi: 'cách giải thích thay thế', example: 'One alternate explanation is that the button is hidden on mobile.', exampleVi: 'Một cách giải thích khác là nút bấm bị ẩn trên điện thoại.' },
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'kiểm chứng, xác minh', example: 'We can verify that in five minutes using session recordings.', exampleVi: 'Ta có thể kiểm chứng điều đó trong 5 phút bằng bản ghi phiên dùng.' },
      ],
      patterns: [
        {
          en: 'The objective fact is [X]; our interpretation is [Y].',
          vi: 'Sự thật khách quan là [X]; còn cách diễn giải của chúng ta là [Y].',
          note: { vi: 'Câu chốt cực kỳ sắc bén để hạ nhiệt tranh cãi.', en: 'De-escalates heated debates by grounding everyone in shared facts.' },
        },
        {
          en: 'Could there be an alternate explanation for [the drop in attendance]?',
          vi: 'Liệu có cách giải thích nào khác cho [việc giảm người tham gia] không?',
        },
        {
          en: 'Before accepting that leap, how could we verify [whether users saw the prompt]?',
          vi: 'Trước khi chấp nhận suy diễn đó, ta kiểm chứng [liệu người dùng có thấy thông báo không] bằng cách nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'interpretation /ɪnˌtɝː.prəˈteɪ.ʃən/',
          ipa: '/ɪnˌtɝː.prəˈteɪ.ʃən/',
          tip: { vi: 'Nhấn chính ở TAY, nhấn phụ ở TER: in-ter-pruh-TAY-shuhn.', en: 'Primary stress on TAY: in-ter-pruh-TAY-shuhn.' },
          example: 'interpretation · alternate explanation',
        },
        {
          sound: 'verify /ˈver.ə.faɪ/',
          ipa: '/ˈver.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu VER: VER-ih-fy.', en: 'Stress VER: VER-ih-fy.' },
          example: 'verify · objective',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: 'Only twelve percent of visitors clicked the new pricing page. Clearly, people think our product is too expensive.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Wait—let us separate the objective fact from the interpretation. Twelve percent clicked; that part is solid.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Right, and twelve percent is terrible.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Saying they think it is too expensive feels like a leap, though. Could there be an alternate explanation?' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Like what? The price is right at the top.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Maybe the link text on the homepage is unclear. Let us verify that with a quick heatmap check.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài trắc nghiệm.', en: 'Listen to the conversation and complete the quiz.' },
        { vi: 'Thu âm câu tách biệt "objective fact" và "interpretation".', en: 'Record a sentence separating objective fact from interpretation.' },
      ],
      voicePromptEn: 'The objective fact is that clicks dropped; saying users dislike the price is an interpretation we should verify.',
      voicePromptVi: 'Sự thật khách quan là lượt nhấp giảm; nói người dùng chê đắt là một cách diễn giải ta cần kiểm chứng.',
      nextDayTeaser: { vi: 'Ngày 5: Kỹ thuật "Steel-manning" — tóm tắt ý đối phương hay hơn cả họ nói trước khi phản biện!', en: 'Day 5: Steel-manning — summarizing the other side fairly before challenging it!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Sam và Linh rồi chọn đáp án đúng.', en: 'Listen to Sam and Linh and choose the correct answer.' },
        items: [
          {
            id: 'w178d4-q1',
            question: { vi: 'Sự thật khách quan nào được cả hai đồng ý?', en: 'What objective fact do both speakers agree on?' },
            options: ['12% of visitors clicked the new pricing page', 'The product is too expensive', 'Competitors lowered their prices'],
            correctIndex: 0,
            explanation: { vi: 'Con số 12% khách truy cập nhấp vào trang giá là sự thật khách quan.', en: '12% of visitors clicking the pricing page is the objective fact.' },
          },
          {
            id: 'w178d4-q2',
            question: { vi: 'Linh đưa ra cách giải thích thay thế nào?', en: 'What alternate explanation does Linh suggest?' },
            options: ['The server was down', 'The homepage link text might be unclear', 'Users prefer phone calls'],
            correctIndex: 1,
            explanation: { vi: 'Linh nghĩ có thể chữ trên đường dẫn ở trang chủ chưa rõ ràng.', en: 'Linh suggests the link text on the homepage might be unclear.' },
          },
          {
            id: 'w178d4-q3',
            question: { vi: 'Họ sẽ kiểm chứng giả thuyết này bằng cách nào?', en: 'How will they verify this hypothesis?' },
            options: ['With a quick heatmap check', 'By calling twelve customers', 'By changing the price immediately'],
            correctIndex: 0,
            explanation: { vi: 'Linh đề xuất kiểm tra nhanh bằng bản đồ nhiệt (heatmap).', en: 'Linh proposes checking with a quick heatmap.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'steel-manning-before-challenging',
      title: { vi: 'Kỹ thuật Steel-manning trước khi phản biện', en: 'Steel-Manning Before You Challenge' },
      subtitle: { vi: 'steel-man, charitable, common ground, pivot, reframe', en: 'Represent the strongest version of someone’s view before questioning it' },
      goal: {
        vi: 'Tóm tắt lại quan điểm của người khác ở phiên bản mạnh nhất, thiện chí nhất trước khi nêu điểm chưa đồng tình.',
        en: 'Summarize another person’s view in its strongest, most charitable form before offering a polite challenge.',
      },
      intro: {
        vi: 'Ngược lại với "straw man" (bóp méo ý), "steel-man" là tóm tắt ý đối phương chặt chẽ đến mức họ phải gật đầu: "Đúng, ý tôi là vậy!" Khi đó, lời phản biện sau đó của bạn có sức nặng gấp đôi.',
        en: 'The opposite of a straw man is a steel man: summarizing someone’s view so fairly that they say, "Yes, exactly!" Once they feel heard, your challenge lands much better.',
      },
      vocab: [
        { en: 'charitable', ipa: '/ˈtʃer.ə.t̬ə.bəl/', vi: 'thiện chí, nhìn ở góc độ tốt nhất', example: 'Give your colleague’s argument the most charitable reading first.', exampleVi: 'Hãy hiểu lập luận của đồng nghiệp theo hướng thiện chí nhất trước đã.' },
        { en: 'common ground', ipa: '/ˈkɑː.mən ɡraʊnd/', vi: 'điểm chung, tiếng nói chung', example: 'Establishing common ground makes tough debates feel collaborative.', exampleVi: 'Tìm được điểm chung khiến những cuộc tranh luận khó trở nên hợp tác hơn.' },
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'đóng khung lại, nhìn vấn đề dưới góc độ mới', example: 'Let us reframe this from a cost issue to a speed-to-market issue.', exampleVi: 'Hãy nhìn lại vấn đề này từ bài toán chi phí sang bài toán tốc độ ra thị trường.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'chuyển hướng mượt mà', example: 'Use "that said" to pivot smoothly from agreement to your question.', exampleVi: 'Dùng "that said" để chuyển mượt từ đồng tình sang câu hỏi phản biện.' },
        { en: 'hold true', ipa: '/hoʊld truː/', vi: 'vẫn đúng, vẫn có hiệu lực', example: 'Does that assumption still hold true for enterprise clients?', exampleVi: 'Giả định đó có còn đúng với nhóm khách hàng doanh nghiệp không?' },
      ],
      patterns: [
        {
          en: 'If I understand you right, your core concern is [protecting brand trust]. That makes total sense.',
          vi: 'Nếu tôi hiểu đúng, băn khoăn cốt lõi của bạn là [bảo vệ uy tín thương hiệu]. Điều đó hoàn toàn hợp lý.',
          note: { vi: 'Bước 1 của Steel-manning: xác nhận lại mục tiêu chung.', en: 'Step 1 of steel-manning: validate their core concern.' },
        },
        {
          en: 'Where I would gently push back is on the assumption that [automation removes human warmth].',
          vi: 'Điểm tôi muốn phản biện nhẹ là ở giả định rằng [tự động hóa làm mất sự ấm áp con người].',
        },
        {
          en: 'Could we reframe the question around [how to blend both]?',
          vi: 'Ta có thể đặt lại câu hỏi xoay quanh [cách kết hợp cả hai] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'charitable /ˈtʃer.ə.t̬ə.bəl/',
          ipa: '/ˈtʃer.ə.t̬ə.bəl/',
          tip: { vi: 'Nhấn âm đầu CHAIR: CHAIR-ih-tuh-buhl.', en: 'Stress CHAIR: CHAIR-ih-tuh-buhl.' },
          example: 'charitable · common ground',
        },
        {
          sound: 'reframe /ˌriːˈfreɪm/',
          ipa: '/ˌriːˈfreɪm/',
          tip: { vi: 'Nhấn âm 2 FRAME: ree-FRAYM.', en: 'Stress FRAME: ree-FRAYM.' },
          example: 'reframe · pivot',
        },
      ],
      audioLines: [
        'If I understand you right, your core concern is protecting our brand voice as we scale.',
        'That makes total sense, and we definitely share that common ground.',
        'Where I would gently push back is on the assumption that templates automatically sound robotic.',
        'In fact, clear guidelines can free writers to focus on the personal details.',
        'Could we reframe this as building smart templates rather than replacing human judgment?',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu áp dụng quy trình Steel-man → Common ground → Gentle pushback → Reframe.', en: 'Listen to the 5-line steel-manning sequence.' },
        { vi: 'Thu âm 3 câu thực hành kỹ thuật Steel-manning cho một tình huống bất đồng.', en: 'Record a 3-sentence steel-manning response.' },
      ],
      voicePromptEn: 'If I understand you right, you want to protect quality; where I would gently push back is on the assumption that speed hurts it.',
      voicePromptVi: 'Nếu tôi hiểu đúng, bạn muốn bảo vệ chất lượng; điểm tôi muốn phản biện nhẹ là giả định rằng tốc độ sẽ làm hại nó.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — đặt câu hỏi khéo léo cho các giả định ngầm!', en: 'Day 6: Speed drill — challenging assumptions in 5 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'challenging-assumptions-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chất vấn giả định khéo léo', en: 'Speed Drill: Challenging Assumptions Politely' },
      subtitle: { vi: 'take for granted, devil’s advocate, alternate explanation, reframe', en: 'Think on your feet with diplomatic pushback phrases' },
      goal: {
        vi: 'Phản xạ nhanh trong 5–6 giây để làm mềm lời phản biện và mở rộng góc nhìn cho người đối diện.',
        en: 'Respond in 5–6 seconds with diplomatic hedging, steel-manning, and reframing.',
      },
      intro: {
        vi: 'Hãy luyện phản xạ nhanh với 5 tình huống thường gặp khi bạn cần phản biện sếp hoặc đồng nghiệp mà vẫn giữ không khí hợp tác.',
        en: 'Practice five realistic workplace scenarios where you need to challenge an assumption politely on the spot.',
      },
      vocab: [
        { en: 'unpack', ipa: '/ʌnˈpæk/', vi: 'mổ xẻ, phân tích từng lớp', example: 'Let us unpack that assumption before voting.', exampleVi: 'Hãy mổ xẻ giả định đó trước khi biểu quyết.' },
        { en: 'stress-test', ipa: '/ˈstres.test/', vi: 'kiểm thử độ bền (của ý tưởng/kế hoạch)', example: 'Asking hard questions helps stress-test our plan.', exampleVi: 'Đặt câu hỏi khó giúp kiểm thử độ vững của kế hoạch.' },
        { en: 'rule out', ipa: '/ruːl aʊt/', vi: 'loại trừ (khả năng)', example: 'We cannot rule out pricing as a factor yet.', exampleVi: 'Ta chưa thể loại trừ yếu tố giá cả lúc này.' },
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'hợp lý đấy, công bằng mà nói', example: 'Fair enough—let us check the numbers together.', exampleVi: 'Hợp lý đấy—hãy cùng kiểm tra số liệu xem.' },
        { en: 'warrant', ipa: '/ˈwɔːr.ənt/', vi: 'xứng đáng, đủ cơ sở để làm gì', example: 'That gap warrants a closer look before launch.', exampleVi: 'Khoảng trống đó đáng để xem kỹ hơn trước khi ra mắt.' },
      ],
      patterns: [
        {
          en: 'Let us unpack that assumption to make sure it still holds true.',
          vi: 'Hãy cùng mổ xẻ giả định đó để chắc rằng nó vẫn đúng.',
        },
        {
          en: 'To stress-test this idea, could we check whether [X]?',
          vi: 'Để kiểm thử ý tưởng này, ta có thể kiểm tra xem [X] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'warrant /ˈwɔːr.ənt/',
          ipa: '/ˈwɔːr.ənt/',
          tip: { vi: 'Nhấn âm đầu WAR: WOR-uhnt.', en: 'Stress WAR: WOR-uhnt.' },
          example: 'warrant · unpack · stress-test',
        },
      ],
      audioLines: [
        'Diplomatic pushback starts with curiosity, not confrontation.',
        'Use phrases like "I wonder if" or "Just to stress-test this" to invite collaboration.',
        'Always separate what happened from why you think it happened.',
        'Respect past rules while checking if today’s context has shifted.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Thu âm lại câu nào bạn thấy còn ngập ngừng.', en: 'Re-record any prompt where you hesitated.' },
      ],
      voicePromptEn: 'Let us unpack that assumption and stress-test whether it still holds true for new users.',
      voicePromptVi: 'Hãy cùng mổ xẻ giả định đó và kiểm thử xem nó có còn đúng với người dùng mới không.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phản biện kế hoạch mở rộng thị trường của trưởng nhóm Alex!', en: 'Day 7: Role-play challenging a flawed expansion plan with Lead Alex!' },
      speedDrill: [
        {
          id: 'w178-sd1',
          questionEn: 'How do you gently point out that a plan assumes every user wants daily alerts?',
          questionVi: 'Bạn chỉ ra khéo léo rằng kế hoạch đang mặc định ai cũng thích thông báo hàng ngày thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'This plan seems to take for granted that every user welcomes daily alerts.',
          hintVi: 'Dùng "seems to take for granted that...".',
        },
        {
          id: 'w178-sd2',
          questionEn: 'How do you introduce a tough "what if" question without sounding negative?',
          questionVi: 'Bạn mở đầu câu hỏi "nhỡ đâu" khó tính mà không bị xem là tiêu cực thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Just to play devil’s advocate, what happens if supplier lead times double?',
          hintVi: 'Dùng "Just to play devil’s advocate...".',
        },
        {
          id: 'w178-sd3',
          questionEn: 'A colleague says "We have always required three approvals." How do you respond?',
          questionVi: 'Đồng nghiệp nói "Trước giờ luôn cần 3 chữ ký duyệt." Bạn đáp sao?',
          responseSeconds: 6,
          modelAnswerEn: 'That rule made sense when we were smaller, though it may be outdated for routine tasks.',
          hintVi: 'Dùng "That rule made sense when..., though...".',
        },
        {
          id: 'w178-sd4',
          questionEn: 'How do you separate a metric from someone’s pessimistic conclusion?',
          questionVi: 'Bạn tách con số thực tế khỏi kết luận bi quan của người khác thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'The objective fact is that traffic dipped; saying users lost interest is an interpretation.',
          hintVi: 'Dùng "The objective fact is..." và "interpretation".',
        },
        {
          id: 'w178-sd5',
          questionEn: 'How do you steel-man a teammate’s concern before offering your view?',
          questionVi: 'Bạn tóm tắt thiện chí nỗi lo của đồng đội trước khi nêu ý mình thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'If I understand you right, your core concern is avoiding rework, which makes total sense.',
          hintVi: 'Dùng "If I understand you right, your core concern is...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'challenging-expansion-assumptions-roleplay',
      title: { vi: 'Nhập vai: Phản biện giả định kế hoạch mở rộng', en: 'Role-Play: Stress-Testing an Expansion Plan' },
      subtitle: { vi: 'Hedging, Steel-manning, Fact vs. Interpretation & Reframing', en: 'Challenge a senior colleague’s assumptions respectfully' },
      goal: {
        vi: 'Thực hành phản biện các giả định ngầm của trưởng nhóm Alex mà vẫn giữ không khí tôn trọng và tìm ra giải pháp chung.',
        en: 'Challenge Team Lead Alex’s hidden assumptions respectfully while steering toward a practical solution.',
      },
      intro: {
        vi: 'Trưởng nhóm Alex rất hào hứng với kế hoạch mở rộng sang thành phố mới trong 3 tuần. Nhiệm vụ của bạn là giúp Alex nhận ra 3 giả định chưa được kiểm chứng mà không làm mất tinh thần đồng đội.',
        en: 'Team Lead Alex is excited about expanding to a new city in three weeks. Your job is to surface three untested assumptions without dampening team morale.',
      },
      vocab: [
        { en: 'ramp up', ipa: '/ˈræmp ʌp/', vi: 'tăng tốc, mở rộng quy mô dần', example: 'We need four weeks to ramp up local support.', exampleVi: 'Ta cần 4 tuần để tăng tốc đội ngũ hỗ trợ địa phương.' },
        { en: 'groundwork', ipa: '/ˈɡraʊnd.wɝːk/', vi: 'nền tảng chuẩn bị ban đầu', example: 'Doing the groundwork early prevents costly surprises.', exampleVi: 'Làm tốt khâu chuẩn bị ban đầu giúp tránh bất ngờ tốn kém.' },
      ],
      patterns: [
        {
          en: 'I am all for [expanding], though I wonder if we are taking [X] for granted.',
          vi: 'Tôi hoàn toàn ủng hộ [mở rộng], nhưng tôi tự hỏi liệu ta có đang mặc định [X] không.',
        },
        {
          en: 'Could we reframe the launch as [a soft pilot] to stress-test [local demand]?',
          vi: 'Ta có thể định hình lại đợt ra mắt thành [thử nghiệm nhẹ] để kiểm thử [nhu cầu địa phương] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'assumption /əˈsʌmp.ʃən/',
          ipa: '/əˈsʌmp.ʃən/',
          tip: { vi: 'Giữ âm lượng ổn định, nói chậm lại ở các cụm làm mềm.', en: 'Keep an even, calm pace on hedging phrases.' },
          example: 'assumption · interpretation · status quo',
        },
      ],
      audioLines: [
        'In this role-play, start by validating Alex’s ambition before probing the timeline.',
        'Separate observed facts from optimistic interpretations.',
        'Close by reframing the three-week launch into a lower-risk pilot.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại phản biện với Alex.', en: 'Complete all 4 learner turns with Alex.' },
        { vi: 'Đánh giá lại phần nói theo 3 tiêu chí rubric.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'I am all for expanding quickly, though I wonder if we are taking local support readiness for granted.',
      voicePromptVi: 'Tôi hoàn toàn ủng hộ mở rộng nhanh, nhưng tự hỏi liệu ta có đang mặc định đội hỗ trợ địa phương đã sẵn sàng không.',
      nextDayTeaser: { vi: 'Tuần 179: Nguyên nhân, Hệ quả & Tác động ngoài ý muốn!', en: 'Week 179: Cause, Effect & Unintended Consequences!' },
      rolePlay: {
        scenario: { vi: 'Họp rà soát kế hoạch mở rộng sang thành phố mới trong 3 tuần với trưởng nhóm Alex.', en: 'Reviewing a three-week city expansion plan with Team Lead Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Strategy Analyst',
        lines: [
          { speaker: 'partner', en: 'I want to launch in the new city in three weeks. Since our current city grew fast, the new one should copy the exact same playbook.', vi: 'Tôi muốn ra mắt ở thành phố mới trong 3 tuần. Vì thành phố hiện tại tăng trưởng nhanh, nơi mới chắc chắn sao chép y hệt kế hoạch được.' },
          { speaker: 'learner', en: 'I am all for expanding quickly, though I wonder if we are taking for granted that customer habits are identical there.', vi: 'Tôi hoàn toàn ủng hộ mở rộng nhanh, nhưng tự hỏi liệu ta có đang mặc định thói quen khách hàng ở đó giống hệt không.', hint: { vi: 'Ủng hộ mục tiêu + chỉ ra giả định "taking for granted".', en: 'Validate the goal, then surface what is taken for granted.' } },
          { speaker: 'partner', en: 'Fair point, though we got 200 newsletter sign-ups from that city—so demand is clearly huge.', vi: 'Cũng có lý, nhưng ta đã có 200 lượt đăng ký bản tin từ thành phố đó—rõ ràng nhu cầu rất lớn.' },
          { speaker: 'learner', en: 'The objective fact is we have 200 sign-ups; jumping to "demand is huge" feels like a slight interpretation unless we verify how many want to buy.', vi: 'Sự thật khách quan là ta có 200 lượt đăng ký; kết luận ngay "nhu cầu rất lớn" hơi mang tính diễn giải trừ khi ta kiểm chứng bao nhiêu người sẵn sàng mua.', hint: { vi: 'Tách "objective fact" khỏi "interpretation" + dùng "verify".', en: 'Separate objective fact from interpretation.' } },
          { speaker: 'partner', en: 'Okay, so are you saying we should delay the whole launch for months?', vi: 'Vậy ý bạn là ta nên hoãn toàn bộ đợt ra mắt thêm vài tháng sao?' },
          { speaker: 'learner', en: 'If I understand you right, you do not want to lose momentum, which makes sense. Could we reframe week three as a small soft pilot to stress-test demand first?', vi: 'Nếu tôi hiểu đúng, bạn không muốn mất đà, điều đó rất hợp lý. Ta định hình lại tuần 3 thành một thử nghiệm nhỏ để kiểm thử nhu cầu trước được không?', hint: { vi: 'Steel-man nỗi lo mất đà + "reframe" thành soft pilot.', en: 'Steel-man the momentum concern and reframe as a soft pilot.' } },
          { speaker: 'partner', en: 'A soft pilot in week three keeps our deadline while lowering risk. I like that—what should we check first?', vi: 'Thử nghiệm nhỏ ở tuần 3 vừa giữ hạn chót vừa giảm rủi ro. Tôi thích đấy—ta nên kiểm tra gì trước?' },
          { speaker: 'learner', en: 'Let us unpack our delivery lead times and run a quick survey with those 200 sign-ups this week.', vi: 'Hãy mổ xẻ thời gian giao hàng và khảo sát nhanh 200 người đã đăng ký trong tuần này.', hint: { vi: 'Đề xuất bước hành động cụ thể ("unpack").', en: 'Suggest concrete next steps to verify assumptions.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w178-c1', label: { vi: 'Làm mềm & phản biện không gây phòng thủ', en: 'Diplomatic hedging & non-defensive tone' }, description: { vi: 'Dùng tự nhiên "I am all for...", "I wonder if", "take for granted".', en: 'Used hedging phrases to keep the conversation collaborative.' }, maxPoints: 5 },
        { id: 'w178-c2', label: { vi: 'Tách biệt Fact vs. Interpretation & Steel-manning', en: 'Fact vs. interpretation & steel-manning' }, description: { vi: 'Tách được số liệu khỏi suy diễn và tóm tắt thiện chí ý của đối phương.', en: 'Separated facts from interpretation and steel-manned Alex’s goal.' }, maxPoints: 5 },
        { id: 'w178-c3', label: { vi: 'Đề xuất tái khung (Reframe) khả thi', en: 'Constructive reframing' }, description: { vi: 'Chuyển bế tắc thành phương án thử nghiệm ít rủi ro hơn.', en: 'Reframed the binary choice into a lower-risk soft pilot.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_179 = buildWeekLessons({
  weekNumber: 179,
  level: 'Level B1→B2',
  weekTitleVi: 'Nguyên nhân, Hệ quả & Tác động ngoài ý muốn',
  weekTitleEn: 'Cause, Effect & Unintended Consequences',
  days: [
    {
      dayNumber: 1,
      slug: 'nuanced-cause-and-effect-language',
      title: { vi: 'Ngôn ngữ Nhân – Quả tinh tế hơn "Because"', en: 'Beyond "Because": Nuanced Cause & Effect' },
      subtitle: { vi: 'stem from, give rise to, trigger, compound, attribute to', en: 'Describe multi-factor causes and cascading effects accurately' },
      goal: {
        vi: 'Thay thế "because/so" đơn điệu bằng các động từ nhân quả chính xác như "stem from", "trigger", "compound".',
        en: 'Replace repetitive "because/so" with precise causal verbs such as "stem from", "trigger", and "compound".',
      },
      intro: {
        vi: 'Ở trình độ B2, một vấn đề hiếm khi chỉ có một nguyên nhân duy nhất. Tuần 179 giúp bạn diễn đạt chuỗi nhân quả nhiều tầng và dự báo tác động ngoài ý muốn.',
        en: 'At B2, complex outcomes rarely have a single cause. Week 179 equips you to trace multi-layered causes and anticipate unintended consequences.',
      },
      vocab: [
        { en: 'stem from', ipa: '/stem frʌm/', vi: 'bắt nguồn từ', example: 'Most delivery delays stem from unclear handoffs between teams.', exampleVi: 'Phần lớn trễ hẹn giao hàng bắt nguồn từ khâu bàn giao thiếu rõ ràng giữa các nhóm.' },
        { en: 'trigger', ipa: '/ˈtrɪɡ.ɚ/', vi: 'châm ngòi, kích hoạt (chuỗi phản ứng)', example: 'A sudden fee increase can trigger a wave of cancellations.', exampleVi: 'Tăng phí đột ngột có thể châm ngòi cho làn sóng hủy dịch vụ.' },
        { en: 'compound', ipa: '/kəmˈpaʊnd/', vi: 'làm trầm trọng thêm, cộng hưởng dồn', example: 'Staff shortages compounded the holiday backlog.', exampleVi: 'Thiếu nhân sự càng làm trầm trọng thêm lượng việc tồn đọng dịp lễ.' },
        { en: 'attribute to', ipa: '/əˈtrɪb.juːt tuː/', vi: 'quy cho, cho là do nguyên nhân nào', example: 'Analysts attribute the rebound to stronger local partnerships.', exampleVi: 'Giới phân tích cho rằng sự phục hồi là nhờ hợp tác địa phương mạnh hơn.' },
        { en: 'give rise to', ipa: '/ɡɪv raɪz tuː/', vi: 'làm nảy sinh, dẫn đến', example: 'Vague job descriptions often give rise to duplicated work.', exampleVi: 'Mô tả công việc mơ hồ thường dẫn đến việc làm trùng lặp.' },
      ],
      patterns: [
        {
          en: 'The bottleneck largely stems from [manual approvals], which in turn triggers [late shipments].',
          vi: 'Điểm nghẽn phần lớn bắt nguồn từ [khâu duyệt thủ công], từ đó kích hoạt [việc giao hàng trễ].',
          note: { vi: '"in turn" giúp nối chuỗi nguyên nhân → hệ quả tầng 2.', en: '"in turn" links a primary effect to a secondary one.' },
        },
        {
          en: 'High turnover has compounded [our training costs].',
          vi: 'Tỷ lệ nghỉ việc cao đã làm trầm trọng thêm [chi phí đào tạo của ta].',
        },
        {
          en: 'We can attribute [the improvement] primarily to [clearer documentation].',
          vi: 'Ta có thể quy [sự cải thiện] chủ yếu cho [tài liệu hướng dẫn rõ hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'attribute (verb) /əˈtrɪb.juːt/',
          ipa: '/əˈtrɪb.juːt/',
          tip: { vi: 'Động từ nhấn âm 2 TRIB: ờ-TRIB-yoot (danh từ mới nhấn âm 1).', en: 'Verb stresses TRIB: uh-TRIB-yoot.' },
          example: 'attribute to · compound',
        },
        {
          sound: 'trigger /ˈtrɪɡ.ɚ/',
          ipa: '/ˈtrɪɡ.ɚ/',
          tip: { vi: 'Nhấn âm đầu TRIG, âm /r/ tròn môi nhẹ.', en: 'Stress TRIG: TRIG-er.' },
          example: 'trigger · stem from',
        },
      ],
      audioLines: [
        'In complex organizations, problems rarely come from a single broken step.',
        'Often, delays stem from an unclear policy, which in turn triggers extra back-and-forth.',
        'Poor communication then compounds the issue when deadlines get tight.',
        'When things go well, we should also attribute success to the right factors.',
        'Precise causal language helps teams fix root causes rather than symptoms.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và phân biệt trọng âm động từ "attribute" và "compound".', en: 'Listen to the 5 lines and note verb stress on "attribute" and "compound".' },
        { vi: 'Thu âm 2 câu mô tả một chuỗi nhân quả bằng "stem from" và "compound".', en: 'Record 2 sentences tracing a cause-and-effect chain.' },
      ],
      voicePromptEn: 'Most delays stem from unclear handoffs, which in turn trigger rework and compound stress.',
      voicePromptVi: 'Phần lớn chậm trễ bắt nguồn từ bàn giao thiếu rõ ràng, từ đó kích hoạt làm lại và cộng dồn áp lực.',
      nextDayTeaser: { vi: 'Ngày 2: Hiệu ứng bậc hai (Second-order effects) & Tác động ngoài ý muốn!', en: 'Day 2: Second-order effects and unintended consequences!' },
    },
    {
      dayNumber: 2,
      slug: 'unintended-consequences-second-order',
      title: { vi: 'Hệ quả ngoài ý muốn & Hiệu ứng bậc hai', en: 'Unintended Consequences & Second-Order Effects' },
      subtitle: { vi: 'unintended consequence, backfire, ripple effect, perverse incentive, short-sighted', en: 'Anticipate what happens after the first reaction' },
      goal: {
        vi: 'Nghe hiểu cách phân tích một chính sách có ý tốt nhưng lại phản tác dụng (backfire) vì hiệu ứng bậc hai.',
        en: 'Understand how well-meaning policies can backfire through second-order effects.',
      },
      intro: {
        vi: 'Một chính sách thưởng theo số lượng cuộc gọi nghe rất hợp lý, nhưng có thể khiến nhân viên cúp máy sớm để đạt chỉ tiêu. Hôm nay bạn sẽ nghe thảo luận về "tác động ngoài ý muốn".',
        en: 'Rewarding agents for call count sounds logical—until agents hang up early to hit targets. Today you will hear a discussion on unintended consequences.',
      },
      vocab: [
        { en: 'unintended consequence', ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɑːn.sə.kwəns/', vi: 'hệ quả ngoài ý muốn', example: 'Strict penalties had the unintended consequence of hiding small errors.', exampleVi: 'Hình phạt nặng có hệ quả ngoài ý muốn là khiến mọi người giấu lỗi nhỏ.' },
        { en: 'backfire', ipa: '/ˈbæk.faɪr/', vi: 'phản tác dụng (gây hại ngược lại)', example: 'The strict attendance rule backfired when morale dropped.', exampleVi: 'Quy định điểm danh quá gắt đã phản tác dụng khi tinh thần giảm sút.' },
        { en: 'ripple effect', ipa: '/ˈrɪp.əl ɪˈfekt/', vi: 'hiệu ứng gợn sóng (lan tỏa sang chỗ khác)', example: 'Cutting QA time creates a ripple effect across customer support.', exampleVi: 'Cắt thời gian kiểm thử tạo hiệu ứng lan tỏa sang bộ phận chăm sóc khách hàng.' },
        { en: 'perverse incentive', ipa: '/pɚˈvɝːs ɪnˈsen.tɪv/', vi: 'động lực lệch lạc (thưởng sai dẫn đến hành vi sai)', example: 'Paying per bug fixed can create a perverse incentive to write sloppy code.', exampleVi: 'Trả thưởng theo số lỗi sửa được có thể tạo động lực lệch lạc khiến code ẩu hơn.' },
        { en: 'short-sighted', ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/', vi: 'thiển cận, chỉ nhìn ngắn hạn', example: 'Skipping maintenance to hit this month’s target is short-sighted.', exampleVi: 'Bỏ qua bảo trì để đạt chỉ tiêu tháng này là cách làm thiển cận.' },
      ],
      patterns: [
        {
          en: 'On paper, [the bonus] looks smart, yet it could backfire by [encouraging rushed work].',
          vi: 'Trên giấy tờ, [khoản thưởng] có vẻ hay, nhưng nó có thể phản tác dụng khi [khuyến khích làm ẩu].',
          note: { vi: 'Mẫu câu cảnh báo rủi ro chính sách cực kỳ tự nhiên.', en: 'Natural frame for flagging policy risks.' },
        },
        {
          en: 'We have to watch out for the ripple effect on [downstream teams].',
          vi: 'Ta phải dè chừng hiệu ứng lan tỏa sang [các nhóm tuyến sau].',
        },
        {
          en: 'That metric might create a perverse incentive to [game the system].',
          vi: 'Chỉ số đó có thể tạo động lực lệch lạc khiến người ta [lách luật].',
        },
      ],
      pronunciation: [
        {
          sound: 'unintended /ˌʌn.ɪnˈten.dɪd/',
          ipa: '/ˌʌn.ɪnˈten.dɪd/',
          tip: { vi: 'Nhấn chính ở TEN: uhn-in-TEN-did.', en: 'Primary stress on TEN: uhn-in-TEN-did.' },
          example: 'unintended consequence · backfire',
        },
        {
          sound: 'perverse /pɚˈvɝːs/',
          ipa: '/pɚˈvɝːs/',
          tip: { vi: 'Nhấn âm 2 VERSE: per-VURS.', en: 'Stress VERSE: per-VURS.' },
          example: 'perverse incentive · ripple effect',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Rachel', text: 'To speed up support, management wants to reward agents based on how many tickets they close per hour.' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'On paper that looks efficient, yet it could backfire fast.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Why? Faster ticket closure means happier customers, right?' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'Not if it creates a perverse incentive to close complex tickets prematurely just to boost the count.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Oh, and then customers reopen the ticket, creating a ripple effect on senior specialists.' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'Exactly. That unintended consequence would actually slow us down in the long run.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu cảnh báo về "unintended consequence" hoặc "backfire".', en: 'Record a warning using "unintended consequence" or "backfire".' },
      ],
      voicePromptEn: 'On paper that policy looks efficient, yet it could backfire and create a ripple effect on quality.',
      voicePromptVi: 'Trên giấy tờ chính sách đó có vẻ hiệu quả, nhưng có thể phản tác dụng và tạo hiệu ứng lan tỏa lên chất lượng.',
      nextDayTeaser: { vi: 'Ngày 3: Điều kiện giả định & Dự báo kết quả (Unless, Provided that, Were we to)!', en: 'Day 3: Conditional forecasting (Unless, Provided that, Were we to)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Rachel và Khải rồi chọn đáp án đúng.', en: 'Listen to Rachel and Khai and choose the correct answer.' },
        items: [
          {
            id: 'w179d2-q1',
            question: { vi: 'Ban quản lý dự định thưởng nhân viên hỗ trợ theo tiêu chí nào?', en: 'How does management want to reward support agents?' },
            options: ['Customer satisfaction scores', 'Tickets closed per hour', 'Years of experience'],
            correctIndex: 1,
            explanation: { vi: 'Ban quản lý muốn thưởng dựa trên số phiếu (tickets) đóng được mỗi giờ.', en: 'Management wants to reward agents by tickets closed per hour.' },
          },
          {
            id: 'w179d2-q2',
            question: { vi: 'Hành vi lệch lạc nào có thể xảy ra?', en: 'What perverse incentive does Khai warn about?' },
            options: ['Closing complex tickets prematurely', 'Taking longer lunch breaks', 'Refusing to answer phones'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên có thể đóng sớm các phiếu phức tạp để tăng số lượng.', en: 'Agents might close complex tickets prematurely to boost their count.' },
          },
          {
            id: 'w179d2-q3',
            question: { vi: 'Hiệu ứng lan tỏa (ripple effect) sẽ ảnh hưởng đến ai?', en: 'Who will feel the ripple effect of reopened tickets?' },
            options: ['The marketing team', 'Senior specialists', 'New interns'],
            correctIndex: 1,
            explanation: { vi: 'Khách mở lại phiếu sẽ tạo áp lực lan tỏa lên các chuyên viên cấp cao (senior specialists).', en: 'Reopened tickets create a ripple effect on senior specialists.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'conditional-forecasting-and-safeguards',
      title: { vi: 'Dự báo có điều kiện & Biện pháp phòng ngừa', en: 'Conditional Forecasting & Safeguards' },
      subtitle: { vi: 'provided that, unless, safeguard, mitigate, spill over', en: 'Specify conditions under which an outcome succeeds or fails' },
      goal: {
        vi: 'Dùng cấu trúc điều kiện nâng cao ("provided that", "unless", "were we to") để dự báo kết quả và đặt hàng rào bảo vệ.',
        en: 'Use advanced conditionals ("provided that", "unless", "were we to") to forecast outcomes and propose safeguards.',
      },
      intro: {
        vi: 'Người lập luận giỏi không nói "Chắc chắn thành công", mà nói "Nó sẽ hiệu quả với điều kiện...". Hôm nay bạn sẽ luyện cách dự báo có điều kiện và gắn kèm biện pháp giảm thiểu rủi ro.',
        en: 'Skilled arguers rarely promise guaranteed success; they specify the conditions required for success and the safeguards needed to prevent failure.',
      },
      vocab: [
        { en: 'provided that', ipa: '/prəˈvaɪ.dɪd ðæt/', vi: 'với điều kiện là (trang trọng hơn "if")', example: 'The rollout will succeed provided that local teams receive training.', exampleVi: 'Đợt triển khai sẽ thành công với điều kiện các nhóm địa phương được đào tạo.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp bảo vệ, hàng rào an toàn', example: 'We need a safeguard so automated emails never double-send.', exampleVi: 'Ta cần hàng rào bảo vệ để email tự động không bao giờ gửi trùng.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu, làm dịu bớt (tác động xấu)', example: 'Clear FAQs can mitigate the spike in support calls.', exampleVi: 'Mục Hỏi Đáp rõ ràng có thể giảm thiểu đợt tăng đột biến cuộc gọi hỗ trợ.' },
        { en: 'spill over', ipa: '/spɪl ˈoʊ.vɚ/', vi: 'tràn sang, lan sang (lĩnh vực/nhóm khác)', example: 'Warehouse delays quickly spill over into customer complaints.', exampleVi: 'Chậm trễ ở kho nhanh chóng lan sang khiếu nại từ khách hàng.' },
        { en: 'contingent on', ipa: '/kənˈtɪn.dʒənt ɑːn/', vi: 'tùy thuộc vào, phụ thuộc điều kiện', example: 'Our Q4 hiring is contingent on hitting revenue targets.', exampleVi: 'Kế hoạch tuyển dụng quý 4 phụ thuộc vào việc đạt chỉ tiêu doanh thu.' },
      ],
      patterns: [
        {
          en: 'This approach works well, provided that we put [a quality safeguard] in place.',
          vi: 'Cách tiếp cận này hiệu quả, với điều kiện ta đặt [hàng rào bảo vệ chất lượng].',
          note: { vi: '"provided that" rất tự nhiên trong báo cáo và đề xuất B2.', en: '"provided that" elevates conditional statements in B2 proposals.' },
        },
        {
          en: 'Unless we [cap overtime], burnout will spill over into [next quarter].',
          vi: 'Trừ khi ta [giới hạn làm thêm giờ], tình trạng kiệt sức sẽ lan sang [quý sau].',
        },
        {
          en: 'To mitigate that risk, our timeline is contingent on [vendor sign-off].',
          vi: 'Để giảm thiểu rủi ro đó, lộ trình của ta phụ thuộc vào [xác nhận của nhà cung cấp].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu MIT: MIT-uh-gayt.', en: 'Stress MIT: MIT-uh-gayt.' },
          example: 'mitigate · safeguard',
        },
        {
          sound: 'contingent /kənˈtɪn.dʒənt/',
          ipa: '/kənˈtɪn.dʒənt/',
          tip: { vi: 'Nhấn âm 2 TIN: kờn-TIN-juhnt.', en: 'Stress TIN: kuhn-TIN-juhnt.' },
          example: 'contingent on · provided that',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'If we automate invoice reminders, finance will save ten hours a week.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'I agree, provided that we add a safeguard for disputed bills.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'Good catch. If an angry client gets an automated reminder, that frustration could spill over into account renewals.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Exactly. Unless we pause reminders on open disputes, we risk damaging relationships.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'So our launch should be contingent on building that pause rule first.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Yes—two days of extra work now will mitigate a much bigger headache later.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu dùng "provided that" hoặc "contingent on".', en: 'Record a conditional sentence using "provided that" or "contingent on".' },
      ],
      voicePromptEn: 'Automation will save hours, provided that we add a safeguard to mitigate billing errors.',
      voicePromptVi: 'Tự động hóa sẽ tiết kiệm nhiều giờ, với điều kiện ta thêm hàng rào bảo vệ để giảm thiểu lỗi hóa đơn.',
      nextDayTeaser: { vi: 'Ngày 4: Phân tích nguyên nhân gốc rễ (Root cause vs. Symptom)!', en: 'Day 4: Distinguishing root causes from surface symptoms!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Minh và Sara rồi chọn đáp án đúng.', en: 'Listen to Minh and Sara and choose the correct answer.' },
        items: [
          {
            id: 'w179d3-q1',
            question: { vi: 'Việc tự động hóa nhắc hóa đơn dự kiến tiết kiệm bao nhiêu thời gian?', en: 'How much time is invoice automation expected to save?' },
            options: ['Two hours a day', 'Ten hours a week', 'Ten hours a month'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói bộ phận tài chính sẽ tiết kiệm 10 giờ mỗi tuần.', en: 'Minh says finance will save ten hours a week.' },
          },
          {
            id: 'w179d3-q2',
            question: { vi: 'Sara yêu cầu thêm hàng rào bảo vệ cho trường hợp nào?', en: 'What case does Sara want a safeguard for?' },
            options: ['Disputed bills', 'New subscribers', 'International taxes'],
            correctIndex: 0,
            explanation: { vi: 'Sara muốn tạm dừng nhắc tự động với các hóa đơn đang có tranh chấp (disputed bills).', en: 'Sara wants a safeguard for disputed bills.' },
          },
          {
            id: 'w179d3-q3',
            question: { vi: 'Nếu không có quy tắc tạm dừng đó, hậu quả có thể lan sang đâu?', en: 'Where could frustration spill over without that pause rule?' },
            options: ['Employee hiring', 'Account renewals', 'Office rent'],
            correctIndex: 1,
            explanation: { vi: 'Sự bực bội của khách hàng có thể lan sang việc gia hạn hợp đồng (account renewals).', en: 'Frustration could spill over into account renewals.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'root-cause-versus-symptoms',
      title: { vi: 'Nguyên nhân gốc rễ (Root Cause) vs. Triệu chứng bề mặt', en: 'Root Cause vs. Surface Symptoms' },
      subtitle: { vi: 'root cause, symptom, band-aid fix, snowball, trace back to', en: 'Diagnose why a recurring problem keeps returning' },
      goal: {
        vi: 'Phân biệt giải pháp chắp vá (band-aid fix) xử lý triệu chứng với việc giải quyết nguyên nhân gốc rễ.',
        en: 'Distinguish temporary band-aid fixes for symptoms from lasting solutions to root causes.',
      },
      intro: {
        vi: 'Nếu tuần nào nhóm cũng phải tăng ca để sửa lỗi phút chót, tăng ca chỉ là triệu chứng. Hôm nay bạn sẽ nghe cuộc trao đổi tìm nguyên nhân gốc rễ.',
        en: 'If a team works overtime every week to fix last-minute bugs, overtime is only a symptom. Today you will hear a root-cause diagnosis.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ˈruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Fixing the root cause stops the problem from coming back.', exampleVi: 'Sửa nguyên nhân gốc rễ giúp vấn đề không tái diễn.' },
        { en: 'symptom', ipa: '/ˈsɪmp.təm/', vi: 'triệu chứng, biểu hiện bên ngoài', example: 'Missed deadlines are often a symptom of unclear priorities.', exampleVi: 'Trễ hạn thường là triệu chứng của việc thiếu ưu tiên rõ ràng.' },
        { en: 'band-aid fix', ipa: '/ˈbæn.deɪd fɪks/', vi: 'giải pháp chắp vá tạm thời', example: 'Adding another meeting is just a band-aid fix.', exampleVi: 'Thêm một cuộc họp nữa chỉ là giải pháp chắp vá tạm thời.' },
        { en: 'snowball', ipa: '/ˈsnoʊ.bɑːl/', vi: 'lăn cầu tuyết (ngày càng phình to nhanh)', example: 'Small scope changes can snowball into a two-month delay.', exampleVi: 'Những thay đổi phạm vi nhỏ có thể phình to thành chậm trễ hai tháng.' },
        { en: 'trace back to', ipa: '/treɪs bæk tuː/', vi: 'lần ngược dấu vết về tới', example: 'We traced the outage back to an expired security certificate.', exampleVi: 'Chúng tôi lần ngược sự cố về một chứng chỉ bảo mật đã hết hạn.' },
      ],
      patterns: [
        {
          en: 'What looks like [a motivation issue] is actually a symptom of [unclear goals].',
          vi: 'Cái trông giống [vấn đề động lực] thực chất là triệu chứng của [mục tiêu thiếu rõ ràng].',
          note: { vi: 'Cấu trúc tái chẩn đoán vấn đề rất hiệu quả trong họp tổng kết.', en: 'Reframes surface complaints into actionable root causes.' },
        },
        {
          en: 'Instead of another band-aid fix, let us trace the delay back to [the intake step].',
          vi: 'Thay vì thêm giải pháp chắp vá, hãy lần ngược sự chậm trễ về [bước tiếp nhận yêu cầu].',
        },
        {
          en: 'If left unchecked, small errors tend to snowball into [major rework].',
          vi: 'Nếu không kiểm soát, lỗi nhỏ dễ phình to thành [việc làm lại quy mô lớn].',
        },
      ],
      pronunciation: [
        {
          sound: 'symptom /ˈsɪmp.təm/',
          ipa: '/ˈsɪmp.təm/',
          tip: { vi: 'Nhấn âm đầu SIMP, bật nhẹ âm /p/ trước /t/: SIMP-tuhm.', en: 'Stress SIMP: SIMP-tuhm.' },
          example: 'symptom · snowball',
        },
        {
          sound: 'root cause /ˈruːt kɔːz/',
          ipa: '/ˈruːt kɔːz/',
          tip: { vi: 'Âm /uː/ tròn dài ở root, tránh đọc thành rút ngắn.', en: 'Long /uː/ in root, clear /ɔː/ in cause.' },
          example: 'root cause · band-aid fix',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tuan', text: 'Our designers have worked late three Fridays in a row. Maybe we need to hire a freelancer.' },
        { speaker: 'B', speakerLabel: 'Nina', text: 'Hiring help could relieve pressure, though late nights might be a symptom rather than the root cause.' },
        { speaker: 'A', speakerLabel: 'Tuan', text: 'What do you mean? They simply have too many projects.' },
        { speaker: 'B', speakerLabel: 'Nina', text: 'When we traced last month’s delays back to the brief stage, half the requests changed mid-week.' },
        { speaker: 'A', speakerLabel: 'Tuan', text: 'Ah, so those small edits snowball by Thursday.' },
        { speaker: 'B', speakerLabel: 'Nina', text: 'Right. Hiring a freelancer without fixing the brief process would just be a band-aid fix.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài trắc nghiệm.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu phân biệt "symptom" và "root cause".', en: 'Record a sentence distinguishing a symptom from a root cause.' },
      ],
      voicePromptEn: 'Late nights are a symptom rather than the root cause; adding staff without fixing briefs is a band-aid fix.',
      voicePromptVi: 'Làm khuya chỉ là triệu chứng chứ không phải nguyên nhân gốc; thêm người mà không sửa bản mô tả chỉ là giải pháp chắp vá.',
      nextDayTeaser: { vi: 'Ngày 5: Phân tích chuỗi Nhân – Quả 3 tầng rõ ràng trong 1 phút!', en: 'Day 5: Presenting a 3-step causal chain clearly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Tuấn và Nina rồi chọn đáp án đúng.', en: 'Listen to Tuan and Nina and choose the correct answer.' },
        items: [
          {
            id: 'w179d4-q1',
            question: { vi: 'Tuấn ban đầu đề xuất giải pháp gì cho việc nhóm thiết kế làm khuya?', en: 'What solution does Tuan initially suggest for designers working late?' },
            options: ['Canceling Friday meetings', 'Hiring a freelancer', 'Extending client deadlines'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nghĩ có lẽ cần thuê thêm freelancer để giảm tải.', en: 'Tuan suggests hiring a freelancer.' },
          },
          {
            id: 'w179d4-q2',
            question: { vi: 'Khi lần ngược lại tháng trước, họ phát hiện nguyên nhân gốc ở đâu?', en: 'Where did they trace last month’s delays back to?' },
            options: ['Slow computers', 'Changes to briefs mid-week', 'Missing software licenses'],
            correctIndex: 1,
            explanation: { vi: 'Một nửa yêu cầu bị thay đổi giữa tuần ngay từ khâu brief.', en: 'Half the requests changed mid-week at the brief stage.' },
          },
          {
            id: 'w179d4-q3',
            question: { vi: 'Tại sao Nina gọi việc thuê thêm người là "band-aid fix"?', en: 'Why does Nina call hiring a freelancer a band-aid fix?' },
            options: ['Freelancers are too expensive', 'It does not fix the changing brief process', 'Designers prefer working alone'],
            correctIndex: 1,
            explanation: { vi: 'Vì nếu không sửa quy trình chốt brief, lỗi và trễ hạn vẫn sẽ lặp lại.', en: 'Because without fixing the brief process, the delays will keep returning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'presenting-causal-chains-clearly',
      title: { vi: 'Trình bày chuỗi Nhân – Quả 3 tầng mạch lạc', en: 'Presenting a 3-Step Causal Chain' },
      subtitle: { vi: 'consequently, downstream, cascade, preempt, preventive', en: 'Walk listeners from root cause to downstream effect and safeguard' },
      goal: {
        vi: 'Trình bày trọn vẹn một chuỗi nguyên nhân → tác động lan tỏa → biện pháp phòng ngừa trong 45 giây.',
        en: 'Present a complete chain from root cause to downstream effect and preventive safeguard in 45 seconds.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép toàn bộ từ vựng Tuần 179 thành một bài phân tích ngắn: chỉ ra gốc rễ, dự báo hiệu ứng bậc hai và đề xuất hàng rào bảo vệ.',
        en: 'Today you will combine Week 179’s vocabulary into a crisp causal analysis: root cause, second-order effect, and preventive safeguard.',
      },
      vocab: [
        { en: 'consequently', ipa: '/ˈkɑːn.sə.kwənt.li/', vi: 'do đó, kết quả là', example: 'Specs arrived late; consequently, testing was compressed.', exampleVi: 'Tài liệu kỹ thuật đến trễ; do đó thời gian kiểm thử bị nén lại.' },
        { en: 'downstream', ipa: '/ˌdaʊnˈstriːm/', vi: 'ở khâu sau, tuyến sau', example: 'Early shortcuts create downstream headaches for customer care.', exampleVi: 'Làm tắt ở khâu đầu tạo rắc rối cho tuyến sau là chăm sóc khách hàng.' },
        { en: 'cascade', ipa: '/kæsˈkeɪd/', vi: 'đổ dồn theo dây chuyền (như thác đổ)', example: 'One missed approval can cascade into three missed deadlines.', exampleVi: 'Một khâu duyệt trễ có thể kéo theo dây chuyền ba hạn chót bị lỡ.' },
        { en: 'preempt', ipa: '/priːˈempt/', vi: 'ngăn chặn trước khi xảy ra', example: 'A quick check-in on Tuesday helps preempt Friday surprises.', exampleVi: 'Trao đổi nhanh vào thứ Ba giúp ngăn trước những bất ngờ ngày thứ Sáu.' },
        { en: 'preventive', ipa: '/prɪˈven.t̬ɪv/', vi: 'mang tính phòng ngừa', example: 'Preventive steps cost far less than emergency fixes.', exampleVi: 'Các bước phòng ngừa tốn kém ít hơn nhiều so với sửa chữa khẩn cấp.' },
      ],
      patterns: [
        {
          en: 'The issue stems from [root cause]; consequently, it cascades into [downstream effect].',
          vi: 'Vấn đề bắt nguồn từ [nguyên nhân gốc]; do đó, nó kéo theo dây chuyền tới [hệ quả tuyến sau].',
          note: { vi: 'Khung tóm tắt sự cố cực kỳ chuyên nghiệp trong báo cáo hậu kiểm (post-mortem).', en: 'Ideal structure for post-mortems and risk briefings.' },
        },
        {
          en: 'To preempt that unintended consequence, we need a preventive safeguard at [step one].',
          vi: 'Để ngăn trước hệ quả ngoài ý muốn đó, ta cần hàng rào phòng ngừa ngay ở [bước một].',
        },
      ],
      pronunciation: [
        {
          sound: 'consequently /ˈkɑːn.sə.kwənt.li/',
          ipa: '/ˈkɑːn.sə.kwənt.li/',
          tip: { vi: 'Nhấn âm đầu CON: KON-suh-kwuhnt-lee.', en: 'Stress CON: KON-suh-kwuhnt-lee.' },
          example: 'consequently · cascade',
        },
        {
          sound: 'preempt /priːˈempt/',
          ipa: '/priːˈempt/',
          tip: { vi: 'Nhấn âm 2 EMPT: pree-EMPT.', en: 'Stress EMPT: pree-EMPT.' },
          example: 'preempt · preventive',
        },
      ],
      audioLines: [
        'Last month’s shipping delays stemmed from incomplete address checks at checkout.',
        'Consequently, courier errors cascaded into a forty-percent jump in support tickets.',
        'Adding extra support agents would only treat the symptom, not the root cause.',
        'To preempt that ripple effect, we added an automated address safeguard before payment.',
        'Preventive fixes at the source save time for every downstream team.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "consequently", "cascaded", "preempt".', en: 'Listen to the 5 lines, noting "consequently", "cascaded", and "preempt".' },
        { vi: 'Thu âm phân tích 4 câu về một vấn đề và biện pháp phòng ngừa.', en: 'Record a 4-sentence causal chain with a preventive fix.' },
      ],
      voicePromptEn: 'The delay stemmed from unclear specs; consequently, errors cascaded downstream until we added a preventive check.',
      voicePromptVi: 'Sự chậm trễ bắt nguồn từ mô tả thiếu rõ ràng; do đó lỗi lan xuống tuyến sau cho tới khi ta thêm bước kiểm tra phòng ngừa.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — phân tích nhân quả & tác động ngoài ý muốn!', en: 'Day 6: Speed drill — tracing causes and unintended effects!' },
    },
    {
      dayNumber: 6,
      slug: 'cause-effect-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nhân quả & Tác động ngoài ý muốn', en: 'Speed Drill: Cause, Effect & Ripple Risks' },
      subtitle: { vi: 'stem from, backfire, perverse incentive, band-aid fix, safeguard', en: 'Diagnose root causes and forecast risks in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh để chỉ ra nguyên nhân gốc, cảnh báo hiệu ứng ngược và đề xuất biện pháp phòng ngừa.',
        en: 'Respond rapidly to pinpoint root causes, warn against backfiring policies, and propose safeguards.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 tình huống phân tích nhân quả nhanh như một buổi họp xử lý sự cố thực thụ.',
        en: 'Practice five rapid-fire causal prompts like a real incident-review meeting.',
      },
      vocab: [
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'nút thắt cổ chai', example: 'One approver became the bottleneck for the entire team.', exampleVi: 'Một người duyệt duy nhất đã trở thành nút thắt cổ chai cho cả nhóm.' },
        { en: 'side effect', ipa: '/ˈsaɪd ɪˌfekt/', vi: 'tác dụng phụ', example: 'Faster shipping had the side effect of higher packaging waste.', exampleVi: 'Giao nhanh hơn có tác dụng phụ là rác thải đóng gói tăng.' },
        { en: 'short-termism', ipa: '/ˌʃɔːrtˈtɝː.mɪ.zəm/', vi: 'tư duy ngắn hạn', example: 'Cutting training budgets is classic short-termism.', exampleVi: 'Cắt ngân sách đào tạo là biểu hiện điển hình của tư duy ngắn hạn.' },
      ],
      patterns: [
        {
          en: 'That sounds like a band-aid fix unless we address [the root cause].',
          vi: 'Nghe giống giải pháp chắp vá trừ khi ta xử lý [nguyên nhân gốc].',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/ˈbɑː.t̬əl.nek/',
          tip: { vi: 'Nhấn âm đầu BOT: BOT-uhl-nek.', en: 'Stress BOT: BOT-uhl-nek.' },
          example: 'bottleneck · side effect',
        },
      ],
      audioLines: [
        'When diagnosing a problem, look past the loudest symptom.',
        'Ask what triggered it, what compounded it, and what might backfire if you rush a fix.',
        'Always pair a bold new incentive with a simple safeguard.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Kiểm tra lại các câu có dùng "provided that" và "unintended consequence".', en: 'Review your recordings for "provided that" and "unintended consequence".' },
      ],
      voicePromptEn: 'Cutting QA time creates a downstream bottleneck and compounds support tickets.',
      voicePromptVi: 'Cắt thời gian kiểm thử tạo nút thắt ở tuyến sau và làm dồn thêm phiếu hỗ trợ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp phân tích rủi ro chính sách thưởng KPI mới cùng Giám đốc nhân sự!', en: 'Day 7: Role-play reviewing a new KPI bonus policy with HR Lead Taylor!' },
      speedDrill: [
        {
          id: 'w179-sd1',
          questionEn: 'How do you explain that late deliveries come from unclear warehouse handoffs?',
          questionVi: 'Bạn diễn đạt việc giao hàng trễ bắt nguồn từ bàn giao kho thiếu rõ ràng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Our late deliveries largely stem from unclear handoffs between packing and dispatch.',
          hintVi: 'Dùng "largely stem from...".',
        },
        {
          id: 'w179-sd2',
          questionEn: 'Warn your team that rewarding speed alone might reduce quality.',
          questionVi: 'Cảnh báo nhóm rằng chỉ thưởng theo tốc độ có thể làm giảm chất lượng.',
          responseSeconds: 6,
          modelAnswerEn: 'Rewarding speed alone could backfire by creating a perverse incentive to rush quality.',
          hintVi: 'Dùng "backfire" và "perverse incentive".',
        },
        {
          id: 'w179-sd3',
          questionEn: 'Someone suggests hiring temps every December instead of fixing inventory planning. Respond.',
          questionVi: 'Có người đề xuất thuê thời vụ mỗi tháng 12 thay vì sửa khâu lập kế hoạch kho. Bạn đáp sao?',
          responseSeconds: 6,
          modelAnswerEn: 'Hiring temps every winter is a band-aid fix; we need to fix the root cause in inventory planning.',
          hintVi: 'Dùng "band-aid fix" và "root cause".',
        },
        {
          id: 'w179-sd4',
          questionEn: 'Add a condition so an automated discount email does not upset recent buyers.',
          questionVi: 'Thêm điều kiện để email giảm giá tự động không làm khách mới mua bực mình.',
          responseSeconds: 6,
          modelAnswerEn: 'The promo will work well, provided that we add a safeguard excluding people who bought this week.',
          hintVi: 'Dùng "provided that" và "safeguard".',
        },
        {
          id: 'w179-sd5',
          questionEn: 'Explain how one delay affects teams further down the line.',
          questionVi: 'Giải thích một sự chậm trễ ảnh hưởng tới các nhóm tuyến sau thế nào.',
          responseSeconds: 5,
          modelAnswerEn: 'One late approval cascades downstream and compounds pressure on the launch team.',
          hintVi: 'Dùng "cascades downstream" hoặc "compounds".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'policy-ripple-effect-roleplay',
      title: { vi: 'Nhập vai: Phân tích hệ quả chính sách KPI mới', en: 'Role-Play: Assessing Policy Consequences' },
      subtitle: { vi: 'Root cause, Perverse incentives, Ripple effects & Safeguards', en: 'Spot unintended consequences in a proposed KPI policy' },
      goal: {
        vi: 'Phân tích nguyên nhân gốc, chỉ ra tác động ngoài ý muốn và đề xuất hàng rào bảo vệ cho chính sách KPI mới cùng HR Lead Taylor.',
        en: 'Analyze root causes, flag unintended consequences, and propose safeguards for a new KPI policy with HR Lead Taylor.',
      },
      intro: {
        vi: 'HR Lead Taylor muốn áp dụng chính sách thưởng mới cho đội bán hàng và hỗ trợ dựa trên tốc độ phản hồi. Hãy giúp Taylor nhìn ra các hiệu ứng bậc hai trước khi ban hành.',
        en: 'HR Lead Taylor wants to roll out a speed-based bonus for sales and support. Help Taylor anticipate second-order effects before launch.',
      },
      vocab: [
        { en: 'roll out', ipa: '/roʊl aʊt/', vi: 'triển khai, ban hành', example: 'Before we roll out the bonus, let us test it with one team.', exampleVi: 'Trước khi ban hành khoản thưởng, hãy thử với một nhóm.' },
        { en: 'balance out', ipa: '/ˈbæl.əns aʊt/', vi: 'cân bằng lại', example: 'Pairing speed with quality scores will balance out the incentive.', exampleVi: 'Ghép tốc độ với điểm chất lượng sẽ cân bằng lại động lực.' },
      ],
      patterns: [
        {
          en: 'On paper that rewards speed, yet it could trigger [an unintended consequence].',
          vi: 'Trên giấy tờ điều đó thưởng cho tốc độ, nhưng nó có thể kích hoạt [hệ quả ngoài ý muốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'consequence /ˈkɑːn.sə.kwəns/',
          ipa: '/ˈkɑːn.sə.kwəns/',
          tip: { vi: 'Nhấn âm đầu CON: KON-suh-kwuhns.', en: 'Stress CON: KON-suh-kwuhns.' },
          example: 'unintended consequence · attribute to',
        },
      ],
      audioLines: [
        'In this role-play, connect the current slowdown to its real root cause.',
        'Warn gently about perverse incentives and downstream ripple effects.',
        'End with a practical safeguard using "provided that".',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với HR Lead Taylor.', en: 'Complete all 4 learner turns with HR Lead Taylor.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'The policy will work well provided that we pair speed targets with a quality safeguard.',
      voicePromptVi: 'Chính sách sẽ hiệu quả với điều kiện ta ghép chỉ tiêu tốc độ với hàng rào bảo vệ chất lượng.',
      nextDayTeaser: { vi: 'Tuần 180: Cân nhắc đánh đổi & Thứ tự ưu tiên (Trade-offs & Priorities)!', en: 'Week 180: Weighing Trade-offs & Priorities!' },
      rolePlay: {
        scenario: { vi: 'Họp rà soát chính sách thưởng KPI tốc độ phản hồi mới cùng HR Lead Taylor.', en: 'Reviewing a new response-speed KPI bonus policy with HR Lead Taylor.' },
        partnerName: 'Taylor',
        learnerRole: 'Operations Lead',
        lines: [
          { speaker: 'partner', en: 'Response times slowed down last month, so I am proposing a bonus for anyone who replies under five minutes.', vi: 'Thời gian phản hồi tháng trước chậm đi, nên tôi đề xuất thưởng cho ai trả lời dưới 5 phút.' },
          { speaker: 'learner', en: 'I appreciate wanting faster replies, though slow responses might be a symptom—our delays actually stem from missing product documentation.', vi: 'Tôi đánh giá cao việc muốn phản hồi nhanh, nhưng trả lời chậm có thể chỉ là triệu chứng—sự chậm trễ thực ra bắt nguồn từ việc thiếu tài liệu sản phẩm.', hint: { vi: 'Chỉ ra "symptom" và "stem from" nguyên nhân gốc.', en: 'Distinguish the symptom and state what delays stem from.' } },
          { speaker: 'partner', en: 'Even so, a speed bonus should motivate everyone right away, don’t you think?', vi: 'Dù vậy, thưởng theo tốc độ chắc chắn sẽ tạo động lực cho mọi người ngay, bạn không nghĩ thế à?' },
          { speaker: 'learner', en: 'On paper it looks motivating, yet it could backfire by creating a perverse incentive to send rushed, unhelpful replies just to beat the clock.', vi: 'Trên giấy tờ nghe rất khích lệ, nhưng nó có thể phản tác dụng vì tạo động lực lệch lạc khiến mọi người gửi câu trả lời vội vàng, kém hữu ích chỉ để kịp giờ.', hint: { vi: 'Dùng "backfire" và "perverse incentive".', en: 'Warn how it could backfire via a perverse incentive.' } },
          { speaker: 'partner', en: 'Hmm, I did not think about rushed replies. What ripple effect would that have?', vi: 'Ừm, tôi chưa nghĩ tới chuyện trả lời vội. Điều đó sẽ tạo hiệu ứng lan tỏa gì?' },
          { speaker: 'learner', en: 'Customers will follow up twice as often, which compounds the workload for our senior specialists downstream.', vi: 'Khách hàng sẽ nhắn hỏi lại gấp đôi, điều này càng dồn thêm khối lượng việc cho các chuyên viên cấp cao ở tuyến sau.', hint: { vi: 'Giải thích "compounds" và "downstream".', en: 'Trace how it compounds workload downstream.' } },
          { speaker: 'partner', en: 'Good catch. Should we scrap the bonus completely, or can we adjust it?', vi: 'Phát hiện hay đấy. Ta nên bỏ hẳn khoản thưởng, hay có thể điều chỉnh lại?' },
          { speaker: 'learner', en: 'We can keep it, provided that we add a quality safeguard—like requiring a high satisfaction score to qualify for the bonus.', vi: 'Ta vẫn giữ được, với điều kiện thêm hàng rào bảo vệ chất lượng—như yêu cầu điểm hài lòng cao mới đủ điều kiện nhận thưởng.', hint: { vi: 'Chốt bằng "provided that" + "safeguard".', en: 'Close with "provided that" and a quality safeguard.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w179-c1', label: { vi: 'Phân biệt rõ triệu chứng & nguyên nhân gốc', en: 'Root cause vs. symptom clarity' }, description: { vi: 'Dùng chuẩn "symptom", "stem from", "root cause".', en: 'Clearly separated surface symptom from underlying cause.' }, maxPoints: 5 },
        { id: 'w179-c2', label: { vi: 'Dự báo được tác động ngoài ý muốn & hiệu ứng lan tỏa', en: 'Forecasted unintended consequences' }, description: { vi: 'Giải thích rõ "backfire", "perverse incentive" và tác động tuyến sau.', en: 'Explained perverse incentives and downstream ripple effects.' }, maxPoints: 5 },
        { id: 'w179-c3', label: { vi: 'Đề xuất điều kiện & hàng rào bảo vệ khả thi', en: 'Practical safeguard proposal' }, description: { vi: 'Dùng "provided that" để cân bằng tốc độ và chất lượng.', en: 'Used conditional framing to propose an actionable safeguard.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_180 = buildWeekLessons({
  weekNumber: 180,
  level: 'Level B1→B2',
  weekTitleVi: 'Cân nhắc đánh đổi & Thứ tự ưu tiên',
  weekTitleEn: 'Weighing Trade-offs & Priorities',
  days: [
    {
      dayNumber: 1,
      slug: 'naming-trade-offs-clearly',
      title: { vi: 'Gọi tên sự đánh đổi (Trade-offs) một cách thẳng thắn', en: 'Naming Trade-offs Explicitly' },
      subtitle: { vi: 'trade-off, at the expense of, outweigh, compromise, zero-sum', en: 'Acknowledge what you give up when choosing one priority over another' },
      goal: {
        vi: 'Diễn đạt rõ cái giá phải trả (at the expense of) và lý do lợi ích vượt trội hơn (outweigh) khi ra quyết định.',
        en: 'Articulate what is gained and sacrificed in a decision using "trade-off", "at the expense of", and "outweigh".',
      },
      intro: {
        vi: 'Mọi quyết định chiến lược đều có sự đánh đổi—không thể vừa rẻ nhất, vừa nhanh nhất, vừa đầy đủ nhất cùng lúc. Tuần 180 giúp bạn nói về đánh đổi và ưu tiên một cách trưởng thành, thuyết phục.',
        en: 'Every strategic choice involves a trade-off—you cannot optimize speed, cost, and scope all at once. Week 180 trains you to weigh trade-offs and set clear priorities.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi (được cái này, mất cái kia)', example: 'Every design choice involves a trade-off between simplicity and power.', exampleVi: 'Mọi lựa chọn thiết kế đều có sự đánh đổi giữa sự đơn giản và tính năng mạnh.' },
        { en: 'at the expense of', ipa: '/æt ði ɪkˈspens ʌv/', vi: 'trả giá bằng, đánh đổi lấy cái gì khác', example: 'We cannot chase short-term clicks at the expense of user trust.', exampleVi: 'Ta không thể chạy theo lượt nhấp ngắn hạn mà đánh đổi niềm tin người dùng.' },
        { en: 'outweigh', ipa: '/ˌaʊtˈweɪ/', vi: 'nặng ký hơn, vượt trội hơn (về lợi ích/rủi ro)', example: 'The long-term savings outweigh the initial setup cost.', exampleVi: 'Khoản tiết kiệm dài hạn vượt trội hơn chi phí thiết lập ban đầu.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp; hoặc làm suy yếu (chất lượng/an toàn)', example: 'We can adjust the launch date, but we will not compromise on security.', exampleVi: 'Ta có thể điều chỉnh ngày ra mắt, nhưng không thỏa hiệp về bảo mật.' },
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi, có thể vận hành được', example: 'A phased rollout is the most viable option given our budget.', exampleVi: 'Triển khai theo từng giai đoạn là phương án khả thi nhất với ngân sách hiện tại.' },
      ],
      patterns: [
        {
          en: 'The core trade-off here is [speed] versus [customization].',
          vi: 'Sự đánh đổi cốt lõi ở đây là giữa [tốc độ] và [tùy biến].',
          note: { vi: 'Đặt rõ hai vế đánh đổi ngay đầu câu giúp cuộc họp đi thẳng vào trọng tâm.', en: 'Puts both sides of the decision clearly on the table.' },
        },
        {
          en: 'Moving faster should not come at the expense of [reliability].',
          vi: 'Đi nhanh hơn không nên trả giá bằng [độ tin cậy].',
        },
        {
          en: 'Overall, the benefits of [Option A] outweigh the [extra two weeks of work].',
          vi: 'Nhìn chung, lợi ích của [Phương án A] vượt trội hơn [hai tuần làm thêm].',
        },
      ],
      pronunciation: [
        {
          sound: 'outweigh /ˌaʊtˈweɪ/',
          ipa: '/ˌaʊtˈweɪ/',
          tip: { vi: 'Nhấn âm 2 WEIGH: owt-WAY.', en: 'Stress WEIGH: owt-WAY.' },
          example: 'outweigh · trade-off',
        },
        {
          sound: 'viable /ˈvaɪ.ə.bəl/',
          ipa: '/ˈvaɪ.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu VI (3 âm tiết): VY-uh-buhl.', en: 'Stress VI (3 syllables): VY-uh-buhl.' },
          example: 'viable · compromise',
        },
      ],
      audioLines: [
        'Pretending a plan has zero downsides usually makes listeners skeptical.',
        'Naming the trade-off openly shows you have thought the decision through.',
        'For example, launching with fewer features is a trade-off we accept to hit Q2.',
        'However, speed should never come at the expense of core security.',
        'When the benefits clearly outweigh the drawbacks, the team can commit with confidence.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý trọng âm "outweigh", "viable", "expense".', en: 'Listen to the 5 lines, noting stress on "outweigh", "viable", and "expense".' },
        { vi: 'Thu âm 2 câu nêu rõ một sự đánh đổi trong công việc hoặc cuộc sống.', en: 'Record 2 sentences naming a real-world trade-off.' },
      ],
      voicePromptEn: 'The core trade-off is speed versus customization, and hitting Q2 should not come at the expense of reliability.',
      voicePromptVi: 'Sự đánh đổi cốt lõi là tốc độ với tùy biến, và kịp quý 2 không nên trả giá bằng độ tin cậy.',
      nextDayTeaser: { vi: 'Ngày 2: So sánh 2 phương án ngang sức ngang tài (Cost-benefit comparison)!', en: 'Day 2: Comparing two strong options side by side!' },
    },
    {
      dayNumber: 2,
      slug: 'comparing-options-side-by-side',
      title: { vi: 'So sánh phương án theo Chi phí – Lợi ích', en: 'Comparing Options: Cost vs. Benefit' },
      subtitle: { vi: 'upfront cost, return on investment, marginal, scalable, lean toward', en: 'Evaluate competing proposals using clear decision criteria' },
      goal: {
        vi: 'Nghe hiểu cuộc họp cân nhắc hai phương án thuê ngoài hay tự xây dựng dựa trên chi phí, khả năng mở rộng và thời gian.',
        en: 'Understand a cost-benefit discussion weighing two options across budget, scalability, and timeline.',
      },
      intro: {
        vi: 'Khi có 2 phương án đều có điểm hay, ta cần tiêu chí chung để so sánh. Hôm nay bạn sẽ nghe Khoa và Emily cân nhắc giữa mua phần mềm sẵn có hay tự phát triển.',
        en: 'When two options both look attractive, clear criteria break the tie. Today you will hear Khoa and Emily compare buying off-the-shelf software versus building in-house.',
      },
      vocab: [
        { en: 'upfront', ipa: '/ˌʌpˈfrʌnt/', vi: 'trả trước, ngay từ đầu', example: 'Buying a license costs more upfront, but saves months of coding.', exampleVi: 'Mua bản quyền tốn nhiều hơn lúc đầu, nhưng tiết kiệm nhiều tháng lập trình.' },
        { en: 'scalable', ipa: '/ˈskeɪ.lə.bəl/', vi: 'có thể mở rộng quy mô dễ dàng', example: 'We need a workflow that stays scalable as orders triple.', exampleVi: 'Ta cần quy trình vẫn mở rộng tốt khi đơn hàng tăng gấp ba.' },
        { en: 'marginal', ipa: '/ˈmɑːr.dʒə.nəl/', vi: 'không đáng kể, rất nhỏ (biên độ ít)', example: 'The speed gain was marginal compared to the maintenance cost.', exampleVi: 'Mức tăng tốc độ không đáng kể so với chi phí bảo trì.' },
        { en: 'lean toward', ipa: '/liːn tɔːrd/', vi: 'nghiêng về phía (lựa chọn nào)', example: 'Given our deadline, I am leaning toward the simpler vendor.', exampleVi: 'Với hạn chót hiện tại, tôi đang nghiêng về nhà cung cấp đơn giản hơn.' },
        { en: 'tip the scales', ipa: '/tɪp ðə skeɪlz/', vi: 'làm nghiêng cán cân quyết định', example: 'Stronger data privacy tipped the scales in favor of Option B.', exampleVi: 'Bảo mật dữ liệu tốt hơn đã làm nghiêng cán cân về Phương án B.' },
      ],
      patterns: [
        {
          en: 'While Option A has a lower [upfront cost], Option B is far more [scalable].',
          vi: 'Trong khi Phương án A có [chi phí ban đầu] thấp hơn, Phương án B lại [dễ mở rộng] hơn nhiều.',
          note: { vi: 'Mẫu câu đối chiếu hai ưu điểm khác nhau rất gọn.', en: 'Clean contrast structure for weighing competing strengths.' },
        },
        {
          en: 'What really tips the scales for me is [faster onboarding].',
          vi: 'Điều thực sự làm tôi nghiêng hẳn về phương án này là [thời gian nhập môn nhanh hơn].',
        },
        {
          en: 'At this stage, I am leaning toward [buying rather than building].',
          vi: 'Ở giai đoạn này, tôi đang nghiêng về [mua hơn là tự xây].',
        },
      ],
      pronunciation: [
        {
          sound: 'scalable /ˈskeɪ.lə.bəl/',
          ipa: '/ˈskeɪ.lə.bəl/',
          tip: { vi: 'Nhấn âm đầu SKAY: SKAY-luh-buhl.', en: 'Stress SKAY: SKAY-luh-buhl.' },
          example: 'scalable · marginal',
        },
        {
          sound: 'upfront /ˌʌpˈfrʌnt/',
          ipa: '/ˌʌpˈfrʌnt/',
          tip: { vi: 'Nhấn âm 2 FRONT khi đứng sau danh từ, hoặc đều nhịp: up-FRONT.', en: 'Even or second-syllable stress: up-FRONT.' },
          example: 'upfront · tip the scales',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Emily', text: 'We have two solid paths for the analytics tool: build it in-house or license Vendor B.' },
        { speaker: 'B', speakerLabel: 'Khoa', text: 'Building in-house has a lower upfront cash cost, though it pulls two engineers off our core app.' },
        { speaker: 'A', speakerLabel: 'Emily', text: 'True. And Vendor B is more scalable if our traffic doubles next year.' },
        { speaker: 'B', speakerLabel: 'Khoa', text: 'Plus, the custom features we would get from building ourselves look pretty marginal right now.' },
        { speaker: 'A', speakerLabel: 'Emily', text: 'So what tips the scales for you?' },
        { speaker: 'B', speakerLabel: 'Khoa', text: 'Keeping engineers focused on our main product. I am leaning toward licensing Vendor B for twelve months.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu nói về yếu tố làm nghiêng cán cân quyết định ("tips the scales").', en: 'Record a sentence explaining what tips the scales in a decision.' },
      ],
      voicePromptEn: 'Building in-house saves cash upfront, but faster time to market tips the scales toward licensing.',
      voicePromptVi: 'Tự xây tiết kiệm tiền ban đầu, nhưng tốc độ ra thị trường nhanh hơn làm nghiêng cán cân về việc mua bản quyền.',
      nextDayTeaser: { vi: 'Ngày 3: Sắp xếp thứ tự ưu tiên — Urgent vs. High-Impact!', en: 'Day 3: Setting priorities — urgent fires vs. high-impact work!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Emily và Khoa rồi chọn đáp án đúng.', en: 'Listen to Emily and Khoa and choose the correct answer.' },
        items: [
          {
            id: 'w180d2-q1',
            question: { vi: 'Nhược điểm của việc tự xây công cụ phân tích là gì?', en: 'What is the downside of building the analytics tool in-house?' },
            options: ['It has no security', 'It pulls two engineers off the core app', 'It takes five years'],
            correctIndex: 1,
            explanation: { vi: 'Khoa nói tự xây sẽ rút hai kỹ sư khỏi ứng dụng cốt lõi.', en: 'Khoa notes it pulls two engineers off their core app.' },
          },
          {
            id: 'w180d2-q2',
            question: { vi: 'Khoa đánh giá các tính năng tùy chỉnh khi tự xây thế nào?', en: 'How does Khoa view the extra custom features of building in-house?' },
            options: ['Essential for launch', 'Pretty marginal right now', 'Too expensive to maintain'],
            correctIndex: 1,
            explanation: { vi: 'Khoa thấy lợi ích từ các tính năng tùy chỉnh đó hiện khá nhỏ (marginal).', en: 'Khoa says those custom gains look pretty marginal right now.' },
          },
          {
            id: 'w180d2-q3',
            question: { vi: 'Điều gì làm Khoa nghiêng về thuê phần mềm của Vendor B?', en: 'What tips the scales for Khoa toward Vendor B?' },
            options: ['Lower monthly price', 'Keeping engineers focused on the main product', 'Free customer support'],
            correctIndex: 1,
            explanation: { vi: 'Giữ kỹ sư tập trung vào sản phẩm chính là yếu tố quyết định với Khoa.', en: 'Keeping engineers focused on their main product tips the scales.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'setting-clear-priorities',
      title: { vi: 'Đặt thứ tự ưu tiên: Khẩn cấp vs. Tác động lớn', en: 'Setting Priorities: Urgent vs. High-Impact' },
      subtitle: { vi: 'prioritize, deprioritize, bottleneck, bandwidth, high-leverage', en: 'Decide what to do now, defer, or drop altogether' },
      goal: {
        vi: 'Nghe hiểu cách đàm phán gác lại việc ít tác động (deprioritize) để dồn nguồn lực cho việc đòn bẩy cao.',
        en: 'Understand how teams deprioritize low-impact tasks to protect bandwidth for high-leverage work.',
      },
      intro: {
        vi: 'Nói "cái gì cũng ưu tiên số 1" nghĩa là chẳng có gì là ưu tiên cả. Hôm nay bạn sẽ nghe cách nói "không" hoặc "để sau" với những việc ít tác động.',
        en: 'If everything is priority one, nothing is a priority. Today you will hear how a team says "not now" to low-impact requests.',
      },
      vocab: [
        { en: 'deprioritize', ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/', vi: 'hạ mức ưu tiên, gác lại sau', example: 'We need to deprioritize minor visual tweaks until after launch.', exampleVi: 'Ta cần gác lại các chỉnh sửa giao diện nhỏ đến sau khi ra mắt.' },
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian & sức chứa công việc (của cá nhân/nhóm)', example: 'Our design team does not have the bandwidth for three campaigns at once.', exampleVi: 'Nhóm thiết kế không đủ sức chứa cho ba chiến dịch cùng lúc.' },
        { en: 'high-leverage', ipa: '/ˈhaɪ ˈlev.ɚ.ɪdʒ/', vi: 'có tính đòn bẩy cao (ít công nhưng tác động lớn)', example: 'Fixing checkout speed is a high-leverage improvement.', exampleVi: 'Tối ưu tốc độ thanh toán là cải tiến có tính đòn bẩy cao.' },
        { en: 'non-negotiable', ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/', vi: 'không thể thương lượng, bắt buộc phải giữ', example: 'Data accuracy is non-negotiable for this release.', exampleVi: 'Độ chính xác dữ liệu là điều không thể thương lượng cho bản phát hành này.' },
        { en: 'defer', ipa: '/dɪˈfɝː/', vi: 'hoãn lại sang giai đoạn sau', example: 'Let us defer the dark-mode request to Q3.', exampleVi: 'Hãy hoãn yêu cầu giao diện tối sang quý 3.' },
      ],
      patterns: [
        {
          en: 'Given our limited bandwidth, we should prioritize [X] and deprioritize [Y].',
          vi: 'Với quỹ thời gian hạn chế, ta nên ưu tiên [X] và hạ ưu tiên [Y].',
          note: { vi: 'Luôn ghép "ưu tiên cái gì" đi kèm với "gác lại cái gì".', en: 'Always pair what you prioritize with what you deprioritize.' },
        },
        {
          en: '[Security] is non-negotiable, whereas [custom themes] can be deferred to next month.',
          vi: '[Bảo mật] là không thể thương lượng, trong khi [giao diện tùy biến] có thể hoãn sang tháng sau.',
        },
      ],
      pronunciation: [
        {
          sound: 'deprioritize /ˌdiː.praɪˈɔːr.ə.taɪz/',
          ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn chính ở OR: dee-pry-OR-uh-tyz.', en: 'Primary stress on OR: dee-pry-OR-uh-tyz.' },
          example: 'deprioritize · prioritize',
        },
        {
          sound: 'bandwidth /ˈbænd.wɪdθ/',
          ipa: '/ˈbænd.wɪdθ/',
          tip: { vi: 'Nhấn âm đầu BAND, kết thúc bằng âm /θ/ nhẹ.', en: 'Stress BAND: BAND-width.' },
          example: 'bandwidth · high-leverage',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Marketing asked for four extra landing pages this week, on top of our checkout fix.' },
        { speaker: 'B', speakerLabel: 'David', text: 'We simply do not have the bandwidth to ship both well.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Agreed. Fixing the checkout bug is high-leverage because it directly lifts revenue.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Right, and payment stability is non-negotiable. So what should we deprioritize?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Let us build one main landing page now and defer the other three until next sprint.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Smart trade-off. That protects quality without blocking marketing completely.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu nói về việc giữ điều bắt buộc (non-negotiable) và hoãn phần phụ (defer).', en: 'Record a sentence using "non-negotiable" and "defer".' },
      ],
      voicePromptEn: 'Given our limited bandwidth, checkout stability is non-negotiable, so we should defer minor tweaks.',
      voicePromptVi: 'Với nguồn lực hạn chế, sự ổn định thanh toán là không thể thương lượng, nên ta cần hoãn các chỉnh sửa nhỏ.',
      nextDayTeaser: { vi: 'Ngày 4: Thuyết phục người khác chấp nhận sự đánh đổi bằng ngôn ngữ đồng cảm!', en: 'Day 4: Helping stakeholders accept a tough trade-off!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w180d3-q1',
            question: { vi: 'Marketing đã yêu cầu thêm gì trong tuần này?', en: 'What extra work did marketing ask for this week?' },
            options: ['Four extra landing pages', 'A new mobile app', 'Two video ads'],
            correctIndex: 0,
            explanation: { vi: 'Marketing yêu cầu thêm 4 trang đích (landing pages) ngoài việc sửa lỗi thanh toán.', en: 'Marketing asked for four extra landing pages.' },
          },
          {
            id: 'w180d3-q2',
            question: { vi: 'Tại sao việc sửa lỗi thanh toán được xem là "high-leverage"?', en: 'Why is fixing the checkout bug considered high-leverage?' },
            options: ['It is easy to code', 'It directly lifts revenue', 'It requires no testing'],
            correctIndex: 1,
            explanation: { vi: 'Sửa lỗi thanh toán trực tiếp giúp tăng doanh thu.', en: 'It directly lifts revenue.' },
          },
          {
            id: 'w180d3-q3',
            question: { vi: 'Họ thống nhất phương án dung hòa nào cho marketing?', en: 'What compromise do they agree on for marketing?' },
            options: ['Cancel all landing pages', 'Build one main page now and defer three', 'Hire an outside agency'],
            correctIndex: 1,
            explanation: { vi: 'Làm 1 trang chính ngay và hoãn 3 trang còn lại sang đợt sau.', en: 'Build one main landing page now and defer the other three.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'framing-trade-offs-for-stakeholders',
      title: { vi: 'Trình bày đánh đổi cho các bên liên quan (Stakeholders)', en: 'Framing Trade-offs for Stakeholders' },
      subtitle: { vi: 'align on, criteria, downside, upside, buy-in', en: 'Help decision-makers choose between clear options' },
      goal: {
        vi: 'Nghe hiểu cách trình bày 2–3 lựa chọn kèm ưu/nhược điểm để lãnh đạo dễ dàng chốt phương án (buy-in).',
        en: 'Present 2–3 clear options with explicit upsides and downsides to earn stakeholder buy-in.',
      },
      intro: {
        vi: 'Thay vì nói "Tôi không làm kịp đâu", hãy mang đến 2 lựa chọn kèm đánh đổi rõ ràng. Hôm nay bạn sẽ nghe cách thuyết phục sếp chọn phương án thực tế.',
        en: 'Instead of saying "We cannot finish on time," bring two clear options with explicit trade-offs. Today you will hear how to earn executive buy-in.',
      },
      vocab: [
        { en: 'buy-in', ipa: '/ˈbaɪ.ɪn/', vi: 'sự đồng thuận, ủng hộ (từ các bên liên quan)', example: 'Sharing the trade-offs early helped us get leadership buy-in.', exampleVi: 'Chia sẻ các đánh đổi từ sớm giúp chúng tôi có được sự đồng thuận của lãnh đạo.' },
        { en: 'criteria', ipa: '/kraɪˈtɪr.i.ə/', vi: 'các tiêu chí đánh giá (số nhiều của criterion)', example: 'Let us agree on our decision criteria before comparing vendors.', exampleVi: 'Hãy thống nhất tiêu chí quyết định trước khi so sánh nhà cung cấp.' },
        { en: 'upside', ipa: '/ˈʌp.saɪd/', vi: 'mặt tích cực, lợi ích tiềm năng', example: 'The upside of a smaller launch is faster feedback.', exampleVi: 'Điểm cộng của đợt ra mắt gọn là nhận phản hồi nhanh hơn.' },
        { en: 'downside', ipa: '/ˈdaʊn.saɪd/', vi: 'mặt hạn chế, rủi ro đi kèm', example: 'The main downside is that power users wait another month.', exampleVi: 'Hạn chế chính là người dùng chuyên sâu phải đợi thêm một tháng.' },
        { en: 'align on', ipa: '/əˈlaɪn ɑːn/', vi: 'thống nhất, đồng bộ quan điểm về', example: 'We need to align on which metric matters most this quarter.', exampleVi: 'Ta cần thống nhất xem chỉ số nào quan trọng nhất quý này.' },
      ],
      patterns: [
        {
          en: 'Before we pick a path, let us align on our top two criteria: [speed] and [reliability].',
          vi: 'Trước khi chọn hướng đi, hãy thống nhất 2 tiêu chí hàng đầu: [tốc độ] và [độ tin cậy].',
          note: { vi: 'Thống nhất tiêu chí trước giúp tránh tranh cãi cảm tính.', en: 'Aligning on criteria prevents emotional debates.' },
        },
        {
          en: 'Option A gives us [the upside], while the downside is [the extra cost].',
          vi: 'Phương án A cho ta [điểm cộng], còn hạn chế là [chi phí phát sinh].',
        },
      ],
      pronunciation: [
        {
          sound: 'criteria /kraɪˈtɪr.i.ə/',
          ipa: '/kraɪˈtɪr.i.ə/',
          tip: { vi: 'Nhấn âm 2 TIR: kry-TEER-ee-uh.', en: 'Stress TIR: kry-TEER-ee-uh.' },
          example: 'criteria · align on',
        },
        {
          sound: 'upside /ˈʌp.saɪd/',
          ipa: '/ˈʌp.saɪd/',
          tip: { vi: 'Nhấn âm đầu UP: UP-syd.', en: 'Stress UP: UP-syd.' },
          example: 'upside · downside · buy-in',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Can we ship both the mobile redesign and the referral program by June 1st?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'To be transparent, doing both by June 1st would mean skipping user testing.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Skipping testing sounds risky. What are our options?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'First, let us align on our criteria: if quality is top priority, Option A ships the redesign in June and defers referrals to July.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'And what is the upside of Option B?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Option B ships referrals first for faster growth, with the downside that the mobile app stays on the old layout a bit longer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu trình bày "upside" và "downside" của một lựa chọn.', en: 'Record a sentence contrasting an upside and a downside.' },
      ],
      voicePromptEn: 'Option A gives us higher reliability, while the downside is pushing the referral launch to July.',
      voicePromptVi: 'Phương án A mang lại độ tin cậy cao hơn, còn hạn chế là dời đợt ra mắt giới thiệu bạn bè sang tháng Bảy.',
      nextDayTeaser: { vi: 'Ngày 5: Bài trình bày đề xuất ưu tiên 45 giây cho lãnh đạo!', en: 'Day 5: Presenting a 45-second priority recommendation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Marcus và Mai rồi chọn đáp án đúng.', en: 'Listen to Marcus and Mai and choose the correct answer.' },
        items: [
          {
            id: 'w180d4-q1',
            question: { vi: 'Điều gì sẽ xảy ra nếu cố làm cả hai dự án trước ngày 1/6?', en: 'What would happen if they tried to ship both projects by June 1st?' },
            options: ['They would need to double the budget', 'They would have to skip user testing', 'They would cancel customer support'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói làm cả hai cùng lúc đồng nghĩa phải bỏ qua khâu kiểm thử người dùng.', en: 'Mai says doing both would mean skipping user testing.' },
          },
          {
            id: 'w180d4-q2',
            question: { vi: 'Phương án A ưu tiên dự án nào vào tháng 6?', en: 'Which project ships in June under Option A?' },
            options: ['The referral program', 'The mobile redesign', 'Both projects'],
            correctIndex: 1,
            explanation: { vi: 'Phương án A giao bản thiết kế lại di động vào tháng 6 và dời chương trình giới thiệu sang tháng 7.', en: 'Option A ships the mobile redesign in June.' },
          },
          {
            id: 'w180d4-q3',
            question: { vi: 'Hạn chế (downside) của Phương án B là gì?', en: 'What is the downside of Option B?' },
            options: ['Higher server costs', 'The mobile app keeps the old layout longer', 'Fewer referral sign-ups'],
            correctIndex: 1,
            explanation: { vi: 'Ứng dụng di động sẽ phải giữ giao diện cũ lâu hơn một chút.', en: 'The mobile app stays on the old layout a bit longer.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'recommending-a-priority-call',
      title: { vi: 'Đề xuất quyết định ưu tiên rõ ràng trong 45 giây', en: 'Making a Clear Priority Recommendation' },
      subtitle: { vi: 'recommendation, decisive, on balance, short-term, long-term', en: 'State criteria, weigh trade-offs, and land on one clear choice' },
      goal: {
        vi: 'Trình bày một khuyến nghị ưu tiên hoàn chỉnh: Tiêu chí → Đánh đổi → Kết luận dứt khoát.',
        en: 'Deliver a complete priority recommendation: Criteria → Trade-off → Decisive recommendation.',
      },
      intro: {
        vi: 'Lãnh đạo không chỉ muốn nghe ưu nhược điểm—họ muốn nghe khuyến nghị của bạn. Hôm nay bạn sẽ luyện cách chốt phương án rõ ràng bằng "on balance".',
        en: 'Decision-makers want more than a list of pros and cons—they want your recommendation. Today you will practice landing decisively with "on balance".',
      },
      vocab: [
        { en: 'on balance', ipa: '/ɑːn ˈbæl.əns/', vi: 'cân nhắc mọi mặt, nhìn chung lại', example: 'On balance, investing in reliability now saves money later.', exampleVi: 'Cân nhắc mọi mặt, đầu tư vào độ ổn định lúc này sẽ tiết kiệm tiền sau này.' },
        { en: 'decisive', ipa: '/dɪˈsaɪ.sɪv/', vi: 'dứt khoát, mang tính quyết định', example: 'Teams move faster when leaders make decisive priority calls.', exampleVi: 'Các nhóm chạy nhanh hơn khi lãnh đạo đưa ra quyết định ưu tiên dứt khoát.' },
        { en: 'opportunity cost', ipa: '/ˌɑː.pɚˈtuː.nə.ti kɑːst/', vi: 'chi phí cơ hội (cái mất đi khi không chọn phương án kia)', example: 'Every extra feature carries an opportunity cost in engineering time.', exampleVi: 'Mỗi tính năng thêm đều mang theo chi phí cơ hội về thời gian kỹ thuật.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'mang lại trái ngọt, đáng công sức', example: 'Focusing on onboarding will pay off in higher renewals.', exampleVi: 'Tập trung vào khâu nhập môn sẽ mang lại kết quả ở tỷ lệ gia hạn cao hơn.' },
      ],
      patterns: [
        {
          en: 'On balance, I recommend [Option A] because [retention] outweighs [short-term speed].',
          vi: 'Cân nhắc mọi mặt, tôi khuyến nghị [Phương án A] vì [giữ chân khách] quan trọng hơn [tốc độ ngắn hạn].',
          note: { vi: 'Câu chốt khuyến nghị chuẩn mực B2.', en: 'Classic B2 executive recommendation closer.' },
        },
        {
          en: 'While the opportunity cost is [delaying X], this focus will pay off by [Q4].',
          vi: 'Dù chi phí cơ hội là [trì hoãn X], sự tập trung này sẽ sinh lời vào [quý 4].',
        },
      ],
      pronunciation: [
        {
          sound: 'decisive /dɪˈsaɪ.sɪv/',
          ipa: '/dɪˈsaɪ.sɪv/',
          tip: { vi: 'Nhấn âm 2 SY: dih-SY-siv.', en: 'Stress SY: dih-SY-siv.' },
          example: 'decisive · on balance',
        },
        {
          sound: 'opportunity cost /ˌɑː.pɚˈtuː.nə.ti kɑːst/',
          ipa: '/ˌɑː.pɚˈtuː.nə.ti kɑːst/',
          tip: { vi: 'Nhấn chính ở TU: op-er-TOO-nuh-tee.', en: 'Primary stress on TU: op-er-TOO-nuh-tee.' },
          example: 'opportunity cost · pay off',
        },
      ],
      audioLines: [
        'When weighing our Q3 roadmap, our top criterion is customer retention.',
        'The core trade-off is between launching three small features or fixing core speed.',
        'Admittedly, deferring new features carries an opportunity cost in marketing buzz.',
        'However, chasing hype at the expense of reliability will hurt renewals.',
        'On balance, I recommend prioritizing core speed now, as it will pay off all year.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu theo cấu trúc Tiêu chí → Đánh đổi → Khuyến nghị.', en: 'Listen to the 5-line Criteria → Trade-off → Recommendation pitch.' },
        { vi: 'Thu âm khuyến nghị 4 câu của riêng bạn dùng "on balance".', en: 'Record your own 4-sentence recommendation using "on balance".' },
      ],
      voicePromptEn: 'On balance, I recommend prioritizing core speed because long-term retention outweighs short-term buzz.',
      voicePromptVi: 'Cân nhắc mọi mặt, tôi khuyến nghị ưu tiên tốc độ cốt lõi vì giữ chân dài hạn quan trọng hơn tiếng vang ngắn hạn.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — cân nhắc đánh đổi & đặt thứ tự ưu tiên!', en: 'Day 6: Speed drill — weighing trade-offs in 5 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'trade-offs-priorities-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cân nhắc đánh đổi & Ưu tiên', en: 'Speed Drill: Weighing Trade-offs' },
      subtitle: { vi: 'at the expense of, outweigh, deprioritize, tip the scales, on balance', en: 'Make crisp priority calls under time pressure' },
      goal: {
        vi: 'Phản xạ trong 5–6 giây để gọi tên sự đánh đổi, gác lại việc phụ và chốt phương án.',
        en: 'Respond in 5–6 seconds to name trade-offs, deprioritize tasks, and recommend a clear path.',
      },
      intro: {
        vi: 'Luyện phản xạ nhanh 5 tình huống buộc phải lựa chọn ưu tiên khi nguồn lực có hạn.',
        en: 'Practice five rapid-fire scenarios where limited resources force a clear priority call.',
      },
      vocab: [
        { en: 'scope creep', ipa: '/ˈskoʊp kriːp/', vi: 'tình trạng phình to phạm vi dự án ngoài kế hoạch', example: 'Saying yes to every request causes scope creep.', exampleVi: 'Gật đầu với mọi yêu cầu sẽ gây phình phạm vi dự án.' },
        { en: 'non-starter', ipa: '/ˌnɑːnˈstɑːr.t̬ɚ/', vi: 'phương án không thể chấp nhận ngay từ đầu', example: 'Cutting safety checks is a non-starter for us.', exampleVi: 'Cắt bước kiểm tra an toàn là điều không thể bàn tới ngay từ đầu.' },
      ],
      patterns: [
        {
          en: 'To prevent scope creep, we need to deprioritize [nice-to-have features].',
          vi: 'Để tránh phình phạm vi, ta cần hạ ưu tiên [các tính năng phụ].',
        },
      ],
      pronunciation: [
        {
          sound: 'outweigh /ˌaʊtˈweɪ/',
          ipa: '/ˌaʊtˈweɪ/',
          tip: { vi: 'Nhấn âm 2 WEIGH rõ ràng khi so sánh hai vế.', en: 'Stress WEIGH clearly when comparing two sides.' },
          example: 'outweigh · scope creep',
        },
      ],
      audioLines: [
        'Strong leaders do not hide trade-offs—they state them clearly.',
        'Keep your criteria visible, protect what is non-negotiable, and defer the rest.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Nghe lại câu chốt dùng "on balance".', en: 'Check your final prompt using "on balance".' },
      ],
      voicePromptEn: 'To prevent scope creep, we should deprioritize nice-to-have tweaks and protect our launch date.',
      voicePromptVi: 'Để tránh phình phạm vi, ta nên hạ ưu tiên các chỉnh sửa phụ và bảo vệ ngày ra mắt.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đàm phán lộ trình quý 3 với Giám đốc sản phẩm Sam!', en: 'Day 7: Role-play negotiating Q3 roadmap priorities with Product Lead Sam!' },
      speedDrill: [
        {
          id: 'w180-sd1',
          questionEn: 'How do you warn against sacrificing quality just to launch two weeks early?',
          questionVi: 'Bạn cảnh báo đừng hy sinh chất lượng chỉ để ra mắt sớm 2 tuần thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Launching early should not come at the expense of core product quality.',
          hintVi: 'Dùng "at the expense of".',
        },
        {
          id: 'w180-sd2',
          questionEn: 'Compare two software tools: one is cheaper upfront, the other scales better.',
          questionVi: 'So sánh 2 phần mềm: một cái rẻ ban đầu, cái kia mở rộng tốt hơn.',
          responseSeconds: 6,
          modelAnswerEn: 'While Tool A costs less upfront, Tool B is far more scalable as we grow.',
          hintVi: 'Dùng "upfront" và "scalable".',
        },
        {
          id: 'w180-sd3',
          questionEn: 'Your team has too many tasks. How do you suggest deferring minor requests?',
          questionVi: 'Nhóm bạn đang quá tải. Bạn đề xuất hoãn các yêu cầu nhỏ thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Given our limited bandwidth, we should deprioritize minor tweaks and defer them to Q4.',
          hintVi: 'Dùng "bandwidth", "deprioritize", hoặc "defer".',
        },
        {
          id: 'w180-sd4',
          questionEn: 'What factor makes you choose Option B over Option A?',
          questionVi: 'Bạn diễn đạt yếu tố làm nghiêng cán cân về Phương án B thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Faster customer onboarding really tips the scales in favor of Option B.',
          hintVi: 'Dùng "tips the scales".',
        },
        {
          id: 'w180-sd5',
          questionEn: 'Give a decisive final recommendation weighing short-term cost vs. long-term value.',
          questionVi: 'Đưa ra khuyến nghị cuối cùng dứt khoát giữa chi phí ngắn hạn và giá trị dài hạn.',
          responseSeconds: 6,
          modelAnswerEn: 'On balance, I recommend investing now because long-term savings outweigh the setup cost.',
          hintVi: 'Dùng "On balance, I recommend..." và "outweigh".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'negotiating-roadmap-tradeoffs-roleplay',
      title: { vi: 'Nhập vai: Đàm phán ưu tiên lộ trình Quý 3', en: 'Role-Play: Negotiating Q3 Roadmap Trade-offs' },
      subtitle: { vi: 'Criteria, Bandwidth, Deprioritizing & Decisive Recommendations', en: 'Align with Product Lead Sam on what ships now vs. later' },
      goal: {
        vi: 'Thuyết phục Product Lead Sam chọn 1 ưu tiên đòn bẩy cao và đồng thuận gác lại các hạng mục phụ.',
        en: 'Persuade Product Lead Sam to prioritize one high-leverage project and defer secondary requests.',
      },
      intro: {
        vi: 'Sam muốn nhồi cả 3 tính năng lớn vào Quý 3. Hãy dùng ngôn ngữ đánh đổi và thứ tự ưu tiên để giúp Sam chốt lộ trình khả thi.',
        en: 'Sam wants to squeeze three major features into Q3. Use trade-off and priority framing to agree on a viable roadmap.',
      },
      vocab: [
        { en: 'stretch thin', ipa: '/stretʃ θɪn/', vi: 'dàn trải quá mỏng (nguồn lực)', example: 'Taking on three big projects will stretch the team too thin.', exampleVi: 'Nhận ba dự án lớn cùng lúc sẽ làm nguồn lực nhóm bị dàn trải quá mỏng.' },
        { en: 'roadmap', ipa: '/ˈroʊd.mæp/', vi: 'lộ trình phát triển', example: 'A realistic roadmap protects team focus.', exampleVi: 'Một lộ trình thực tế giúp bảo vệ sự tập trung của nhóm.' },
      ],
      patterns: [
        {
          en: 'On balance, I recommend [Option A] so we do not stretch the team too thin.',
          vi: 'Cân nhắc mọi mặt, tôi khuyến nghị [Phương án A] để ta không dàn trải nhóm quá mỏng.',
        },
      ],
      pronunciation: [
        {
          sound: 'criteria /kraɪˈtɪr.i.ə/',
          ipa: '/kraɪˈtɪr.i.ə/',
          tip: { vi: 'Phát âm rõ "criteria", "deprioritize", "on balance" trong phần chốt.', en: 'Articulate "criteria" and "on balance" clearly.' },
          example: 'criteria · deprioritize · outweigh',
        },
      ],
      audioLines: [
        'In this role-play, start by aligning on decision criteria.',
        'Show the opportunity cost of trying to do everything at once.',
        'Land on a decisive, balanced recommendation.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại đàm phán lộ trình với Sam.', en: 'Complete all 4 learner turns with Sam.' },
        { vi: 'Tự đánh giá theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'On balance, I recommend prioritizing checkout speed now so we do not compromise reliability.',
      voicePromptVi: 'Cân nhắc mọi mặt, tôi khuyến nghị ưu tiên tốc độ thanh toán lúc này để không thỏa hiệp về độ tin cậy.',
      nextDayTeaser: { vi: 'Tuần 181: Kể chuyện thuyết phục bằng số liệu (Persuasive Storytelling with Data)!', en: 'Week 181: Persuasive Storytelling with Data!' },
      rolePlay: {
        scenario: { vi: 'Buổi chốt lộ trình Quý 3 với Product Lead Sam khi nhóm đang thiếu nguồn lực.', en: 'Finalizing the Q3 roadmap with Product Lead Sam under tight bandwidth.' },
        partnerName: 'Sam',
        learnerRole: 'Engineering Lead',
        lines: [
          { speaker: 'partner', en: 'For Q3, I really want to ship checkout speed, custom dashboards, and dark mode all before September.', vi: 'Trong quý 3, tôi rất muốn ra mắt tốc độ thanh toán, bảng điều khiển tùy biến và giao diện tối trước tháng 9.' },
          { speaker: 'learner', en: 'I love the ambition, though with our current bandwidth, shipping all three would stretch us too thin and come at the expense of stability.', vi: 'Tôi rất thích tinh thần đó, nhưng với nguồn lực hiện tại, làm cả ba sẽ dàn trải quá mỏng và phải trả giá bằng sự ổn định.', hint: { vi: 'Nêu giới hạn "bandwidth" + "at the expense of".', en: 'Note bandwidth limits and what would be sacrificed.' } },
          { speaker: 'partner', en: 'Okay, I do not want an unstable release. How should we decide what stays and what goes?', vi: 'Được, tôi không muốn một bản phát hành thiếu ổn định. Ta nên quyết định giữ lại và bỏ bớt tính năng nào?' },
          { speaker: 'learner', en: 'Let us align on our top criteria first: revenue impact and reliability. By that standard, checkout speed is our highest-leverage item.', vi: 'Hãy thống nhất tiêu chí hàng đầu trước: tác động doanh thu và độ tin cậy. Theo chuẩn đó, tốc độ thanh toán là hạng mục đòn bẩy cao nhất.', hint: { vi: 'Dùng "align on criteria" và "high-leverage".', en: 'Align on criteria and identify the high-leverage item.' } },
          { speaker: 'partner', en: 'Makes sense. What is the downside if we push custom dashboards to Q4?', vi: 'Hợp lý. Nếu dời bảng điều khiển tùy chỉnh sang quý 4 thì mặt trái là gì?' },
          { speaker: 'learner', en: 'The downside is that five enterprise clients wait a bit longer, but the upside is a rock-solid checkout flow that lifts conversions immediately.', vi: 'Hạn chế là 5 khách hàng doanh nghiệp phải đợi thêm chút, nhưng điểm cộng là luồng thanh toán cực kỳ vững, giúp tăng chuyển đổi ngay.', hint: { vi: 'Đối chiếu "downside" và "upside".', en: 'Balance the downside against the upside.' } },
          { speaker: 'partner', en: 'Alright, what is your final call for the Q3 commitment?', vi: 'Được rồi, quyết định cuối cùng của bạn cho cam kết quý 3 là gì?' },
          { speaker: 'learner', en: 'On balance, I recommend committing to checkout speed as non-negotiable, and deferring dark mode and dashboards to Q4.', vi: 'Cân nhắc mọi mặt, tôi khuyến nghị chốt tốc độ thanh toán là ưu tiên bắt buộc, và hoãn giao diện tối cùng bảng tùy biến sang quý 4.', hint: { vi: 'Chốt bằng "On balance, I recommend..." + "defer".', en: 'Close decisively with "On balance" and "defer".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w180-c1', label: { vi: 'Nêu rõ đánh đổi & nguồn lực', en: 'Explicit trade-offs & bandwidth' }, description: { vi: 'Dùng chuẩn "bandwidth", "at the expense of", "upside/downside".', en: 'Framed resource limits and trade-offs transparently.' }, maxPoints: 5 },
        { id: 'w180-c2', label: { vi: 'Đặt tiêu chí & thứ tự ưu tiên hợp lý', en: 'Criteria-based prioritization' }, description: { vi: 'Thống nhất tiêu chí trước khi chọn hạng mục đòn bẩy cao và hoãn phần phụ.', en: 'Aligned on criteria before prioritizing and deferring.' }, maxPoints: 5 },
        { id: 'w180-c3', label: { vi: 'Chốt khuyến nghị dứt khoát', en: 'Decisive recommendation' }, description: { vi: 'Dùng "On balance, I recommend..." rõ ràng, tự tin.', en: 'Closed with a clear, confident recommendation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_181 = buildWeekLessons({
  weekNumber: 181,
  level: 'Level B1→B2',
  weekTitleVi: 'Kể chuyện thuyết phục bằng số liệu',
  weekTitleEn: 'Persuasive Storytelling with Data',
  days: [
    {
      dayNumber: 1,
      slug: 'turning-raw-numbers-into-insights',
      title: { vi: 'Biến số liệu thô thành câu chuyện có ý nghĩa', en: 'Turning Raw Data into a Meaningful Narrative' },
      subtitle: { vi: 'insight, takeaway, benchmark, trend line, translate into', en: 'Move from "what the number is" to "why it matters"' },
      goal: {
        vi: 'Không chỉ đọc lại con số trên slide, mà biết rút ra thông điệp cốt lõi (insight) và gắn với mốc so sánh (benchmark).',
        en: 'Go beyond reading numbers aloud by extracting the core insight and anchoring it to a clear benchmark.',
      },
      intro: {
        vi: 'Người nghe sẽ quên con số sau 5 phút, nhưng họ nhớ câu chuyện phía sau con số. Tuần 181 dạy bạn cách dẫn dắt người nghe đi từ dữ liệu đến hành động.',
        en: 'Audiences forget raw numbers within five minutes, but they remember the story behind them. Week 181 teaches you how to turn data into persuasive action.',
      },
      vocab: [
        { en: 'insight', ipa: '/ˈɪn.saɪt/', vi: 'phát hiện sâu sắc, ý nghĩa cốt lõi rút ra từ dữ liệu', example: 'The real insight is not that traffic grew, but that mobile users stayed longer.', exampleVi: 'Phát hiện thực sự không phải lưu lượng tăng, mà là người dùng di động ở lại lâu hơn.' },
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn để đối chiếu', example: 'A twelve-percent conversion rate is double our industry benchmark.', exampleVi: 'Tỷ lệ chuyển đổi 12% cao gấp đôi mốc chuẩn ngành của chúng ta.' },
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'thông điệp chính đọng lại', example: 'If you remember one takeaway from this chart, let it be retention.', exampleVi: 'Nếu bạn chỉ nhớ một thông điệp từ biểu đồ này, hãy nhớ tỷ lệ giữ chân.' },
        { en: 'translate into', ipa: '/trænzˈleɪt ˈɪn.tuː/', vi: 'quy đổi thành, chuyển hóa thành (kết quả thực tế)', example: 'Saving five minutes per order translates into 400 hours a month.', exampleVi: 'Tiết kiệm 5 phút mỗi đơn quy đổi thành 400 giờ mỗi tháng.' },
        { en: 'trajectory', ipa: '/trəˈdʒek.tɚ.i/', vi: 'quỹ đạo, chiều hướng phát triển', example: 'Our current trajectory puts us ahead of the annual target.', exampleVi: 'Quỹ đạo hiện tại đưa chúng ta vượt trước mục tiêu năm.' },
      ],
      patterns: [
        {
          en: 'At first glance, [the number] looks modest; against our benchmark, however, it is [a strong gain].',
          vi: 'Thoạt nhìn, [con số] có vẻ khiêm tốn; tuy nhiên so với mốc chuẩn, đây là [bước tiến mạnh].',
          note: { vi: 'Đặt con số cạnh benchmark giúp người nghe hiểu ngay lớn hay nhỏ.', en: 'Anchoring a number to a benchmark gives it instant meaning.' },
        },
        {
          en: 'What this translates into is [200 extra hours of capacity] each quarter.',
          vi: 'Điều này quy đổi thành [200 giờ năng lực tăng thêm] mỗi quý.',
        },
        {
          en: 'The key takeaway from this trend is that [small improvements compound].',
          vi: 'Thông điệp chính từ xu hướng này là [những cải tiến nhỏ cộng hưởng rất lớn].',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/trəˈdʒek.tɚ.i/',
          tip: { vi: 'Nhấn âm 2 JEK: truh-JEK-tuh-ree.', en: 'Stress JEK: truh-JEK-tuh-ree.' },
          example: 'trajectory · benchmark',
        },
        {
          sound: 'insight /ˈɪn.saɪt/',
          ipa: '/ˈɪn.saɪt/',
          tip: { vi: 'Nhấn âm đầu IN: IN-syt.', en: 'Stress IN: IN-syt.' },
          example: 'insight · takeaway',
        },
      ],
      audioLines: [
        'A common mistake in presentations is reading every number on a slide.',
        'Instead, anchor your audience with one benchmark so they know if a number is good or bad.',
        'Then translate abstract percentages into human terms, like hours saved or customers kept.',
        'When you highlight the main takeaway clearly, your data tells a persuasive story.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng "benchmark" và "translate into".', en: 'Listen to the 4 lines, noting "benchmark" and "translate into".' },
        { vi: 'Thu âm 2 câu quy đổi một tỷ lệ phần trăm thành tác động thực tế.', en: 'Record 2 sentences translating a percentage into real-world impact.' },
      ],
      voicePromptEn: 'A four-percent lift may sound modest, yet against our benchmark it translates into fifty thousand dollars saved.',
      voicePromptVi: 'Mức tăng 4% nghe có vẻ khiêm tốn, nhưng so với mốc chuẩn nó quy đổi thành 50 nghìn đô la tiết kiệm được.',
      nextDayTeaser: { vi: 'Ngày 2: Mô tả xu hướng tăng, giảm, chững lại & biến động mượt mà!', en: 'Day 2: Describing trends, plateaus, and spikes cleanly!' },
    },
    {
      dayNumber: 2,
      slug: 'describing-trends-and-inflections',
      title: { vi: 'Mô tả xu hướng, điểm uốn & biến động số liệu', en: 'Describing Trends, Plateaus & Spikes' },
      subtitle: { vi: 'plateau, spike, steady climb, dip, level off', en: 'Narrate charts vividly without drowning in decimals' },
      goal: {
        vi: 'Nghe hiểu cách dẫn dắt người nghe qua một biểu đồ có lúc tăng vọt (spike), lúc đi ngang (plateau) và lúc phục hồi.',
        en: 'Follow a spoken chart walkthrough covering spikes, dips, plateaus, and recoveries.',
      },
      intro: {
        vi: 'Khi trình bày biểu đồ, hãy đóng vai người hướng dẫn viên: chỉ vào điểm thay đổi quan trọng nhất thay vì đọc từng tháng. Hôm nay bạn sẽ nghe Elena và Tom tổng kết số liệu quý.',
        en: 'When presenting a chart, act like a tour guide: point out the turning points instead of reading every month. Today Elena and Tom walk through quarterly metrics.',
      },
      vocab: [
        { en: 'spike', ipa: '/spaɪk/', vi: 'tăng vọt đột ngột', example: 'We saw a sharp spike in traffic right after the webinar.', exampleVi: 'Ta thấy lưu lượng tăng vọt ngay sau buổi hội thảo trực tuyến.' },
        { en: 'plateau', ipa: '/plæˈtoʊ/', vi: 'chững lại, đi ngang (sau giai đoạn tăng)', example: 'Sign-ups grew fast in spring, then hit a plateau in summer.', exampleVi: 'Lượt đăng ký tăng nhanh vào mùa xuân, rồi chững lại vào mùa hè.' },
        { en: 'dip', ipa: '/dɪp/', vi: 'giảm nhẹ tạm thời', example: 'There was a brief dip in engagement during the holiday week.', exampleVi: 'Có một nhịp giảm nhẹ về tương tác trong tuần nghỉ lễ.' },
        { en: 'level off', ipa: '/ˈlev.əl ɔːf/', vi: 'ổn định lại, không tăng/giảm mạnh nữa', example: 'Support tickets spiked on Monday, then leveled off by Wednesday.', exampleVi: 'Phiếu hỗ trợ tăng vọt vào thứ Hai, rồi ổn định lại vào thứ Tư.' },
        { en: 'outlier', ipa: '/ˈaʊt.laɪ.ɚ/', vi: 'điểm dị biệt (nằm tách hẳn khỏi xu hướng chung)', example: 'April was an outlier because of a one-time enterprise deal.', exampleVi: 'Tháng Tư là điểm dị biệt do có một hợp đồng doanh nghiệp đơn lẻ.' },
      ],
      patterns: [
        {
          en: 'After a [steady climb] in Q1, growth [leveled off] in Q2.',
          vi: 'Sau một [đà tăng đều] ở quý 1, tăng trưởng đã [chững lại ổn định] vào quý 2.',
          note: { vi: 'Kết hợp 2 thì quá khứ đơn gọn gàng khi kể diễn biến biểu đồ.', en: 'Clean past-tense sequence for narrating chart movement.' },
        },
        {
          en: 'That [May spike] was an outlier driven by [our annual conference].',
          vi: '[Đợt tăng vọt tháng 5] là một điểm dị biệt do [hội nghị thường niên].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau /plæˈtoʊ/',
          ipa: '/plæˈtoʊ/',
          tip: { vi: 'Nhấn âm 2 TOE: pla-TOH (không đọc âm /t/ ở cuối).', en: 'Stress TOE: pla-TOH.' },
          example: 'plateau · outlier',
        },
        {
          sound: 'outlier /ˈaʊt.laɪ.ɚ/',
          ipa: '/ˈaʊt.laɪ.ɚ/',
          tip: { vi: 'Nhấn âm đầu OUT: OWT-ly-er.', en: 'Stress OUT: OWT-ly-er.' },
          example: 'spike · dip · level off',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena', text: 'Let us look at the six-month active user chart. Notice the steady climb from January to March.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Yes, and then there is a huge spike in April—what happened there?' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'April was actually an outlier because a partner featured us in their newsletter.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Got it. And after April, it looks like growth hit a plateau in May and June.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'Right, it leveled off around twelve thousand users—with a brief dip during the June holiday.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'So our underlying baseline is healthy, even without the April outlier.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen to the chart walkthrough and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu mô tả một "spike" hoặc "plateau" trên biểu đồ.', en: 'Record a sentence describing a spike or plateau.' },
      ],
      voicePromptEn: 'After a steady climb in spring, growth hit a plateau, with April standing out as an outlier.',
      voicePromptVi: 'Sau đà tăng đều vào mùa xuân, tăng trưởng chạm ngưỡng đi ngang, còn tháng Tư là một điểm dị biệt.',
      nextDayTeaser: { vi: 'Ngày 3: Nhân hóa số liệu — biến con số thành câu chuyện khách hàng thực!', en: 'Day 3: Humanizing numbers with a concrete customer story!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Elena và Tom rồi chọn đáp án đúng.', en: 'Listen to Elena and Tom and choose the correct answer.' },
        items: [
          {
            id: 'w181d2-q1',
            question: { vi: 'Tại sao tháng Tư lại có sự tăng vọt đột biến (outlier)?', en: 'Why was April an outlier?' },
            options: ['They lowered prices', 'A partner featured them in a newsletter', 'They launched a TV ad'],
            correctIndex: 1,
            explanation: { vi: 'Một đối tác đã giới thiệu họ trong bản tin (newsletter) vào tháng Tư.', en: 'A partner featured them in their newsletter.' },
          },
          {
            id: 'w181d2-q2',
            question: { vi: 'Xu hướng từ tháng 5 đến tháng 6 diễn biến thế nào?', en: 'What happened to growth in May and June?' },
            options: ['It crashed to zero', 'It hit a plateau around 12,000 users', 'It doubled every week'],
            correctIndex: 1,
            explanation: { vi: 'Tăng trưởng đi ngang (plateau / leveled off) quanh mốc 12.000 người dùng.', en: 'Growth leveled off around 12,000 users.' },
          },
          {
            id: 'w181d2-q3',
            question: { vi: 'Đợt giảm nhẹ trong tháng 6 xảy ra khi nào?', en: 'When did the brief dip in June happen?' },
            options: ['During the June holiday', 'After a server crash', 'On the last day of June'],
            correctIndex: 0,
            explanation: { vi: 'Có một nhịp giảm nhẹ trong tuần nghỉ lễ tháng Sáu.', en: 'There was a brief dip during the June holiday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'humanizing-data-with-stories',
      title: { vi: 'Nhân hóa số liệu bằng câu chuyện thực tế', en: 'Humanizing Data with Real Stories' },
      subtitle: { vi: 'put a face to, illustrate, resonate, concrete, abstract', en: 'Pair macro statistics with one vivid human example' },
      goal: {
        vi: 'Nghe hiểu cách kết hợp thống kê vĩ mô với một ví dụ người thật việc thật để tạo sự đồng cảm mạnh mẽ.',
        en: 'Understand how combining macro statistics with one concrete human story makes presentations memorable.',
      },
      intro: {
        vi: 'Con số "tiết kiệm 30% thời gian" nghe hơi trừu tượng. Nhưng nếu kể về một nhân viên điều dưỡng tiết kiệm được 45 phút mỗi ca trực, cả khán phòng sẽ chú ý. Hôm nay bạn sẽ luyện kỹ thuật này.',
        en: '"Saving 30% of time" sounds abstract. Hearing how one nurse saves 45 minutes per shift makes it real. Today you will practice pairing data with human stories.',
      },
      vocab: [
        { en: 'resonate', ipa: '/ˈrez.ə.neɪt/', vi: 'chạm tới, tạo sự đồng cảm vang vọng', example: 'Stories about real customers resonate far better than spreadsheets.', exampleVi: 'Câu chuyện về khách hàng thật tạo đồng cảm tốt hơn bảng tính nhiều.' },
        { en: 'put a face to', ipa: '/pʊt ə feɪs tuː/', vi: 'gắn gương mặt cụ thể vào (một con số/vấn đề)', example: 'One short quote puts a human face to the retention numbers.', exampleVi: 'Một trích dẫn ngắn giúp gắn gương mặt con người vào số liệu giữ chân.' },
        { en: 'illustrate', ipa: '/ˈɪl.ə.streɪt/', vi: 'minh họa, làm sáng tỏ', example: 'Let me illustrate that trend with a story from our Hanoi branch.', exampleVi: 'Để tôi minh họa xu hướng đó bằng một câu chuyện từ chi nhánh Hà Nội.' },
        { en: 'abstract', ipa: '/ˈæb.strækt/', vi: 'trừu tượng, khó hình dung', example: 'Percentage points feel abstract until you show what they change daily.', exampleVi: 'Các điểm phần trăm khá trừu tượng cho đến khi bạn chỉ ra chúng đổi gì mỗi ngày.' },
        { en: 'tangible', ipa: '/ˈtæn.dʒə.bəl/', vi: 'hữu hình, sờ nắm/cảm nhận rõ được', example: 'Faster checkouts gave shoppers a tangible improvement.', exampleVi: 'Thanh toán nhanh hơn mang lại cải thiện rõ rệt cho người mua.' },
      ],
      patterns: [
        {
          en: 'Percentages can feel abstract, so let me illustrate what [a 20% drop] looks like in practice.',
          vi: 'Con số phần trăm hơi trừu tượng, nên hãy để tôi minh họa [mức giảm 20%] trông thế nào trong thực tế.',
          note: { vi: 'Cầu nối mượt mà từ slide số liệu sang câu chuyện ngắn.', en: 'Smooth transition from a chart slide to a micro-story.' },
        },
        {
          en: 'To put a face to that metric, one [store manager] told us [story].',
          vi: 'Để gắn gương mặt cụ thể vào chỉ số đó, một [quản lý cửa hàng] kể với chúng tôi rằng [câu chuyện].',
        },
      ],
      pronunciation: [
        {
          sound: 'resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈrez.ə.neɪt/',
          tip: { vi: 'Nhấn âm đầu REZ, âm /z/ rõ: REZ-uh-nayt.', en: 'Stress REZ with a voiced /z/: REZ-uh-nayt.' },
          example: 'resonate · illustrate',
        },
        {
          sound: 'tangible /ˈtæn.dʒə.bəl/',
          ipa: '/ˈtæn.dʒə.bəl/',
          tip: { vi: 'Nhấn âm đầu TAN: TAN-juh-buhl.', en: 'Stress TAN: TAN-juh-buhl.' },
          example: 'tangible · abstract',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'My board deck has twelve slides of tables, yet nobody seemed excited during rehearsal.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Numbers alone feel abstract. You need one concrete story to make the data resonate.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'So you think I should cut some charts and add a customer example?' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Yes! Keep your strongest metric, then illustrate it by putting a face to the number.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Like sharing how a small café owner saved six hours a week on inventory?' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Exactly. That turns a twenty-percent efficiency gain into something tangible.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu chuyển từ số liệu sang ví dụ minh họa dùng "illustrate".', en: 'Record a transition sentence using "illustrate".' },
      ],
      voicePromptEn: 'Percentages can feel abstract, so let me illustrate that gain with a tangible story from one café owner.',
      voicePromptVi: 'Con số phần trăm khá trừu tượng, nên hãy để tôi minh họa mức tăng đó bằng câu chuyện thực tế từ một chủ quán cà phê.',
      nextDayTeaser: { vi: 'Ngày 4: Trình bày trung thực khi số liệu có điểm yếu hoặc chưa đẹp!', en: 'Day 4: Presenting mixed or imperfect data with credibility!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Ben và Hana rồi chọn đáp án đúng.', en: 'Listen to Ben and Hana and choose the correct answer.' },
        items: [
          {
            id: 'w181d3-q1',
            question: { vi: 'Vấn đề của bài thuyết trình 12 slide bảng biểu của Ben là gì?', en: 'What was the problem with Ben’s 12-slide rehearsal?' },
            options: ['The font was too small', 'Nobody seemed excited', 'The math was wrong'],
            correctIndex: 1,
            explanation: { vi: 'Không ai tỏ ra hào hứng khi nghe toàn bảng biểu khô khan.', en: 'Nobody seemed excited during rehearsal.' },
          },
          {
            id: 'w181d3-q2',
            question: { vi: 'Hana khuyên Ben làm gì để số liệu tạo sự đồng cảm (resonate)?', en: 'What does Hana advise Ben to do?' },
            options: ['Add more tables', 'Pair the top metric with a concrete human story', 'Speak faster'],
            correctIndex: 1,
            explanation: { vi: 'Giữ chỉ số mạnh nhất rồi minh họa bằng câu chuyện người thật việc thật.', en: 'Keep the strongest metric and put a face to the number.' },
          },
          {
            id: 'w181d3-q3',
            question: { vi: 'Ví dụ chủ quán cà phê biến con số 20% thành điều gì?', en: 'What does the café owner example turn the 20% gain into?' },
            options: ['Something tangible (saving six hours a week)', 'A marketing slogan', 'A higher price'],
            correctIndex: 0,
            explanation: { vi: 'Nó biến 20% hiệu suất thành 6 giờ tiết kiệm mỗi tuần—rất hữu hình.', en: 'It turns the 20% gain into something tangible: six hours saved a week.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'presenting-mixed-data-honestly',
      title: { vi: 'Trình bày số liệu hai chiều một cách đáng tin', en: 'Presenting Mixed Data with Credibility' },
      subtitle: { vi: 'caveat, transparent, skew, granular, context', en: 'Acknowledge limitations in your data before critics point them out' },
      goal: {
        vi: 'Nêu rõ giới hạn hoặc điểm chưa đẹp của dữ liệu (caveat) một cách minh bạch để tăng uy tín cho kết luận chính.',
        en: 'State data caveats and limitations transparently to strengthen your credibility.',
      },
      intro: {
        vi: 'Dữ liệu thực tế hiếm khi đẹp 100%. Nếu bạn tự chỉ ra một điểm yếu nhỏ (caveat) trước khi người khác hỏi, bạn lập tức trở thành người đáng tin nhất phòng.',
        en: 'Real-world data is rarely spotless. Naming a caveat before someone else spots it makes you the most credible speaker in the room.',
      },
      vocab: [
        { en: 'caveat', ipa: '/ˈkæv.i.æt/', vi: 'lưu ý giới hạn, điều kiện cần ghi nhớ', example: 'One caveat is that the survey only covered urban customers.', exampleVi: 'Một lưu ý nhỏ là khảo sát mới chỉ phủ khách hàng thành thị.' },
        { en: 'skew', ipa: '/skjuː/', vi: 'làm lệch, bóp méo (giá trị trung bình)', example: 'Two huge orders skewed our average order value upward.', exampleVi: 'Hai đơn hàng cực lớn đã kéo lệch giá trị đơn trung bình lên.' },
        { en: 'granular', ipa: '/ˈɡræn.jə.lɚ/', vi: 'chi tiết tới từng hạt/nhóm nhỏ', example: 'When we look at more granular data, regional differences appear.', exampleVi: 'Khi nhìn dữ liệu chi tiết hơn, sự khác biệt vùng miền mới lộ ra.' },
        { en: 'transparent', ipa: '/trænsˈper.ənt/', vi: 'minh bạch, rõ ràng không giấu giếm', example: 'Being transparent about misses builds long-term trust with the board.', exampleVi: 'Minh bạch về các mục chưa đạt giúp xây niềm tin dài hạn với hội đồng.' },
        { en: 'encouraging', ipa: '/ɪnˈkɝː.ɪ.dʒɪŋ/', vi: 'đáng khích lệ, đầy hứa hẹn', example: 'Despite the dip in week one, the overall trend is encouraging.', exampleVi: 'Dù tuần đầu hơi chững, xu hướng tổng thể rất đáng khích lệ.' },
      ],
      patterns: [
        {
          en: 'One caveat to keep in mind is that [two enterprise deals skewed the average].',
          vi: 'Một lưu ý cần nhớ là [hai hợp đồng lớn đã làm lệch mức trung bình].',
          note: { vi: 'Chủ động nêu caveat giúp bạn kiểm soát hoàn toàn phần hỏi đáp.', en: 'Preempts tough Q&A questions about anomalies.' },
        },
        {
          en: 'At a more granular level, [returning users] actually grew by [15%].',
          vi: 'Ở mức độ chi tiết hơn, [nhóm người dùng quay lại] thực chất tăng [15%].',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/',
          ipa: '/ˈkæv.i.æt/',
          tip: { vi: 'Nhấn âm đầu KAV: KAV-ee-at.', en: 'Stress KAV: KAV-ee-at.' },
          example: 'caveat · skew',
        },
        {
          sound: 'granular /ˈɡræn.jə.lɚ/',
          ipa: '/ˈɡræn.jə.lɚ/',
          tip: { vi: 'Nhấn âm đầu GRAN: GRAN-yuh-ler.', en: 'Stress GRAN: GRAN-yuh-ler.' },
          example: 'granular · transparent',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Our average order size jumped twenty-five percent this quarter! Should I headline that?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Wait—did a couple of bulk corporate orders skew that average?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Let me check the granular breakdown... oh, yes. Three bulk orders pulled the mean way up.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Good thing we checked. If we present the median instead, it is a more transparent picture.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'The median still grew nine percent, which is encouraging—and we can add one caveat about those bulk orders.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Perfect. Honest caveats make the nine-percent growth much more believable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu nêu một lưu ý giới hạn dùng "One caveat to keep in mind is...".', en: 'Record a sentence using "One caveat to keep in mind is...".' },
      ],
      voicePromptEn: 'One caveat to keep in mind is that three bulk orders skewed the average, yet median growth is encouraging.',
      voicePromptVi: 'Một lưu ý cần nhớ là ba đơn hàng lớn đã làm lệch mức trung bình, nhưng tăng trưởng trung vị vẫn rất đáng khích lệ.',
      nextDayTeaser: { vi: 'Ngày 5: Cấu trúc kể chuyện dữ liệu 4 bước (Context → Insight → Story → Action)!', en: 'Day 5: The 4-step data storytelling arc!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w181d4-q1',
            question: { vi: 'Điều gì đã kéo lệch giá trị đơn hàng trung bình lên 25%?', en: 'What skewed the average order size up by 25%?' },
            options: ['A holiday sale', 'Three bulk corporate orders', 'A pricing error'],
            correctIndex: 1,
            explanation: { vi: 'Ba đơn hàng doanh nghiệp số lượng lớn đã kéo giá trị trung bình lên cao.', en: 'Three bulk corporate orders pulled the mean up.' },
          },
          {
            id: 'w181d4-q2',
            question: { vi: 'David gợi ý dùng chỉ số nào để phản ánh trung thực hơn?', en: 'Which metric does David suggest for a more transparent picture?' },
            options: ['The median', 'The highest week', 'Total revenue only'],
            correctIndex: 0,
            explanation: { vi: 'David gợi ý dùng số trung vị (median) thay vì trung bình cộng.', en: 'David suggests presenting the median instead.' },
          },
          {
            id: 'w181d4-q3',
            question: { vi: 'Số trung vị (median) thực tế tăng bao nhiêu phần trăm?', en: 'How much did the median actually grow?' },
            options: ['25 percent', '9 percent', '2 percent'],
            correctIndex: 1,
            explanation: { vi: 'Số trung vị tăng 9%—một con số vẫn rất đáng khích lệ.', en: 'The median grew 9%.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'four-step-data-story-arc',
      title: { vi: 'Khung kể chuyện dữ liệu 4 bước hoàn chỉnh', en: 'The 4-Step Data Story Arc' },
      subtitle: { vi: 'context, inflection point, call to action, compelling, anchor', en: 'Move from Context → Insight → Human Story → Action' },
      goal: {
        vi: 'Dựng một bài thuyết phục bằng dữ liệu dài 45–60 giây theo đúng mạch: Bối cảnh → Điểm ngoặt số liệu → Câu chuyện → Kêu gọi hành động.',
        en: 'Deliver a 45–60 second data story following Context → Data Insight → Human Story → Call to Action.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép mọi kỹ năng Tuần 181 vào một mạch kể chuyện chuẩn mực, giúp số liệu khô khan biến thành quyết định hành động ngay trong cuộc họp.',
        en: 'Today you will assemble all of Week 181’s tools into a four-step arc that turns numbers into immediate action.',
      },
      vocab: [
        { en: 'inflection point', ipa: '/ɪnˈflek.ʃən pɔɪnt/', vi: 'điểm ngoặt, bước ngoặt đổi chiều', example: 'Launching self-serve onboarding was our inflection point.', exampleVi: 'Ra mắt quy trình tự nhập môn là bước ngoặt của chúng tôi.' },
        { en: 'call to action', ipa: '/ˌkɔːl tuː ˈæk.ʃən/', vi: 'lời kêu gọi hành động cụ thể', example: 'Always end a data story with a clear call to action.', exampleVi: 'Luôn kết thúc câu chuyện dữ liệu bằng một lời kêu gọi hành động rõ ràng.' },
        { en: 'underscore', ipa: '/ˌʌn.dɚˈskɔːr/', vi: 'nhấn mạnh, làm nổi bật thêm', example: 'These numbers underscore the urgency of upgrading our servers.', exampleVi: 'Những con số này nhấn mạnh tính cấp bách của việc nâng cấp máy chủ.' },
      ],
      patterns: [
        {
          en: 'These figures underscore why we need to [act now].',
          vi: 'Những con số này nhấn mạnh lý do vì sao ta cần [hành động ngay].',
        },
        {
          en: 'My call to action today is simple: [approve the two-week trial].',
          vi: 'Đề xuất hành động của tôi hôm nay rất đơn giản: [duyệt thử nghiệm hai tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'underscore /ˌʌn.dɚˈskɔːr/',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          tip: { vi: 'Nhấn âm cuối SKOR: uhn-der-SKOR.', en: 'Stress SKOR: uhn-der-SKOR.' },
          example: 'underscore · inflection point',
        },
      ],
      audioLines: [
        'For months, our trial sign-ups climbed steadily, yet conversions hit a plateau at eight percent.',
        'Looking at granular data, we found an inflection point: users who finished setup in ten minutes converted three times higher.',
        'To put a face to that insight, one store owner told us our old checklist felt overwhelming.',
        'One caveat is that this test only covered new sign-ups, yet the median lift is already encouraging.',
        'These numbers underscore our call to action: let us roll out the simplified setup to all users Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe bài kể chuyện dữ liệu 5 câu và theo dõi 4 bước chuyển ý.', en: 'Listen to the 5-line data story and track the 4-step arc.' },
        { vi: 'Thu âm bài kể chuyện 4–5 câu theo khung Context → Insight → Story → Action.', en: 'Record a 4–5 sentence data story following the 4-step arc.' },
      ],
      voicePromptEn: 'These figures underscore our call to action: let us roll out the simplified setup to all users next week.',
      voicePromptVi: 'Những con số này nhấn mạnh đề xuất hành động của ta: hãy triển khai bản cài đặt tinh gọn cho toàn bộ người dùng tuần tới.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — kể chuyện & giải thích số liệu trong 5 giây!', en: 'Day 6: Speed drill — turning numbers into persuasive takeaways!' },
    },
    {
      dayNumber: 6,
      slug: 'data-storytelling-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thuyết phục bằng số liệu', en: 'Speed Drill: Data Storytelling' },
      subtitle: { vi: 'benchmark, translate into, outlier, caveat, underscore', en: 'Turn raw metrics into clear insights on the spot' },
      goal: {
        vi: 'Phản xạ nhanh để neo số liệu vào mốc chuẩn, giải thích điểm dị biệt và nêu lưu ý minh bạch.',
        en: 'Respond rapidly to benchmark numbers, explain outliers, and state honest caveats.',
      },
      intro: {
        vi: 'Hãy luyện 5 tình huống phản xạ nhanh thường gặp khi sếp hoặc khách hàng hỏi xoáy vào biểu đồ của bạn.',
        en: 'Practice five rapid-fire prompts for when executives or clients probe your charts.',
      },
      vocab: [
        { en: 'headline', ipa: '/ˈhed.laɪn/', vi: 'đưa lên làm tiêu đề/điểm nhấn chính', example: 'Headline the takeaway first, then show the table.', exampleVi: 'Hãy đưa thông điệp chính lên đầu trước, rồi mới chiếu bảng số liệu.' },
        { en: 'normalize', ipa: '/ˈnɔːr.mə.laɪz/', vi: 'chuẩn hóa (để so sánh công bằng)', example: 'We normalized the numbers by team size.', exampleVi: 'Chúng tôi đã chuẩn hóa số liệu theo quy mô nhóm.' },
      ],
      patterns: [
        {
          en: 'Headline the takeaway first: [what changed and why it matters].',
          vi: 'Đưa thông điệp chính lên đầu trước: [điều gì thay đổi và vì sao quan trọng].',
        },
      ],
      pronunciation: [
        {
          sound: 'translate /trænzˈleɪt/',
          ipa: '/trænzˈleɪt/',
          tip: { vi: 'Nhấn âm 2 LATE: tranz-LAYT.', en: 'Stress LATE: tranz-LAYT.' },
          example: 'translate into · benchmark',
        },
      ],
      audioLines: [
        'When someone asks what a number means, translate it into time, money, or customer impact.',
        'Never hide an outlier or a caveat—owning them early builds authority.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Kiểm tra lại phát âm của "plateau", "caveat", và "benchmark".', en: 'Double-check pronunciation of "plateau", "caveat", and "benchmark".' },
      ],
      voicePromptEn: 'Headline the takeaway first, then translate the percentage into hours saved for the team.',
      voicePromptVi: 'Hãy đưa thông điệp chính lên đầu, rồi quy đổi tỷ lệ phần trăm thành số giờ tiết kiệm cho nhóm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trình bày báo cáo dữ liệu quý trước Phó chủ tịch Morgan!', en: 'Day 7: Role-play presenting a data-backed proposal to VP Morgan!' },
      speedDrill: [
        {
          id: 'w181-sd1',
          questionEn: 'How do you show that a 10% conversion rate is strong compared to the industry?',
          questionVi: 'Bạn chứng minh tỷ lệ chuyển đổi 10% là rất tốt so với ngành thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Ten percent may sound modest, yet against our industry benchmark of five percent, it is double the norm.',
          hintVi: 'Dùng "against our industry benchmark".',
        },
        {
          id: 'w181-sd2',
          questionEn: 'Translate "saving 4 minutes per support ticket" into real team impact.',
          questionVi: 'Quy đổi việc "tiết kiệm 4 phút mỗi phiếu hỗ trợ" thành tác động thực tế.',
          responseSeconds: 6,
          modelAnswerEn: 'Saving four minutes per ticket translates into over three hundred hours of team capacity each month.',
          hintVi: 'Dùng "translates into".',
        },
        {
          id: 'w181-sd3',
          questionEn: 'Explain why March had an unusual spike on your sales chart.',
          questionVi: 'Giải thích vì sao tháng Ba có một đỉnh tăng vọt bất thường trên biểu đồ.',
          responseSeconds: 5,
          modelAnswerEn: 'The March spike was an outlier driven by a one-time annual renewal.',
          hintVi: 'Dùng "spike" và "outlier".',
        },
        {
          id: 'w181-sd4',
          questionEn: 'Mention one limitation of your survey before the director asks.',
          questionVi: 'Chủ động nêu một giới hạn của khảo sát trước khi giám đốc hỏi.',
          responseSeconds: 6,
          modelAnswerEn: 'One caveat to keep in mind is that the survey only covered desktop users, yet the trend is encouraging.',
          hintVi: 'Dùng "One caveat to keep in mind is...".',
        },
        {
          id: 'w181-sd5',
          questionEn: 'End your data summary with a clear call to action.',
          questionVi: 'Kết thúc phần tóm tắt số liệu bằng lời kêu gọi hành động rõ ràng.',
          responseSeconds: 5,
          modelAnswerEn: 'These figures underscore our call to action: let us approve the pilot budget for next month.',
          hintVi: 'Dùng "underscore" và "call to action".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'executive-data-pitch-roleplay',
      title: { vi: 'Nhập vai: Trình bày câu chuyện dữ liệu với VP Morgan', en: 'Role-Play: Data Pitch to VP Morgan' },
      subtitle: { vi: 'Benchmark, Outliers, Human Stories & Call to Action', en: 'Turn quarterly metrics into an approved budget decision' },
      goal: {
        vi: 'Trình bày câu chuyện số liệu thuyết phục để VP Morgan duyệt kinh phí mở rộng công cụ hỗ trợ tự động.',
        en: 'Deliver a persuasive data narrative to win VP Morgan’s approval for expanding an automated support tool.',
      },
      intro: {
        vi: 'VP Morgan rất bận và ghét những buổi họp chỉ đọc bảng Excel. Hãy dẫn dắt Morgan đi từ điểm chuẩn ngành, qua câu chuyện khách hàng, xử lý thắc mắc về điểm dị biệt, và chốt đề xuất hành động.',
        en: 'VP Morgan is busy and dislikes dry spreadsheet readouts. Guide Morgan from benchmark to human story, handle an outlier question, and land your call to action.',
      },
      vocab: [
        { en: 'greenlight', ipa: '/ˈɡriːn.laɪt/', vi: 'bật đèn xanh, phê duyệt', example: 'We hope to get a greenlight for phase two today.', exampleVi: 'Chúng tôi hy vọng nhận được sự phê duyệt cho giai đoạn hai hôm nay.' },
        { en: 'bottom-line impact', ipa: '/ˈbɑː.t̬əm laɪn ˈɪm.pækt/', vi: 'tác động trực tiếp lên lợi nhuận/kết quả cuối', example: 'Executives care most about bottom-line impact.', exampleVi: 'Lãnh đạo cấp cao quan tâm nhất đến tác động lên kết quả cuối.' },
      ],
      patterns: [
        {
          en: 'To put a face to that insight, [brief story], which underscores [our call to action].',
          vi: 'Để gắn gương mặt cụ thể vào phát hiện đó, [câu chuyện ngắn], điều này nhấn mạnh [đề xuất hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'insight /ˈɪn.saɪt/',
          ipa: '/ˈɪn.saɪt/',
          tip: { vi: 'Giữ nhịp tự tin, nhấn rõ vào các từ khóa "benchmark", "caveat", "call to action".', en: 'Emphasize "benchmark", "caveat", and "call to action".' },
          example: 'insight · caveat · underscore',
        },
      ],
      audioLines: [
        'Start with your core takeaway and anchor it to a benchmark.',
        'Be transparent about any outlier or caveat when Morgan probes.',
        'Close with a concrete call to action.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại trình bày số liệu với VP Morgan.', en: 'Complete all 4 learner turns with VP Morgan.' },
        { vi: 'Tự đánh giá theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'Against our industry benchmark, this lift translates into 200 hours saved, underscoring our call to action.',
      voicePromptVi: 'So với mốc chuẩn ngành, mức tăng này quy đổi thành 200 giờ tiết kiệm, nhấn mạnh đề xuất hành động của chúng ta.',
      nextDayTeaser: { vi: 'Tuần 182: Xử lý phản đối & Câu hỏi hóc búa (Handling Pushback & Objections)!', en: 'Week 182: Handling Pushback & Objections!' },
      rolePlay: {
        scenario: { vi: 'Trình bày báo cáo kết quả thử nghiệm và xin duyệt ngân sách mở rộng với VP Morgan.', en: 'Presenting pilot results and requesting expansion budget from VP Morgan.' },
        partnerName: 'Morgan',
        learnerRole: 'Operations Manager',
        lines: [
          { speaker: 'partner', en: 'I only have five minutes—give me the story behind your support-tool pilot, not a spreadsheet.', vi: 'Tôi chỉ có 5 phút thôi—hãy kể cho tôi câu chuyện phía sau đợt thử nghiệm công cụ hỗ trợ, đừng đọc bảng tính.' },
          { speaker: 'learner', en: 'Our key takeaway is that guided help cut ticket time by eighteen percent, which translates into 150 hours saved a month against our industry benchmark.', vi: 'Thông điệp chính là hướng dẫn tự động giảm 18% thời gian xử lý phiếu, quy đổi thành 150 giờ tiết kiệm mỗi tháng so với mốc chuẩn ngành.', hint: { vi: 'Nêu "key takeaway", "translates into", và "benchmark".', en: 'Lead with takeaway, translation into hours, and benchmark.' } },
          { speaker: 'partner', en: 'Impressive, though I noticed a huge spike in week three. Was that an outlier?', vi: 'Ấn tượng đấy, nhưng tôi thấy tuần thứ ba tăng vọt. Đó có phải là số liệu bất thường không?' },
          { speaker: 'learner', en: 'Yes—to be transparent, week three was an outlier due to a holiday promo, and one caveat is that we tested only on web users. Even so, the median lift is solid.', vi: 'Đúng vậy—nói minh bạch thì tuần 3 là điểm dị biệt do khuyến mãi lễ, và một lưu ý là ta mới thử trên web. Dù vậy, mức tăng trung vị vẫn rất vững.', hint: { vi: 'Thừa nhận "outlier" + nêu "caveat" minh bạch + nhấn mạnh "median".', en: 'Acknowledge the outlier and caveat transparently, then cite the median.' } },
          { speaker: 'partner', en: 'Fair enough. Why should I care about 150 hours if our customer satisfaction stayed flat?', vi: 'Cũng có lý. Nhưng tại sao tôi phải quan tâm đến 150 giờ nếu mức hài lòng của khách hàng vẫn đi ngang?' },
          { speaker: 'learner', en: 'To put a face to those hours, our senior agents stopped answering password resets and finally resolved ten stalled enterprise accounts.', vi: 'Để gắn câu chuyện cụ thể vào 150 giờ đó, các chuyên viên cấp cao không còn phải trả lời đặt lại mật khẩu và đã giải quyết xong 10 tài khoản doanh nghiệp bị tồn đọng.', hint: { vi: 'Dùng "put a face to" + kết quả hữu hình.', en: 'Humanize the hours with a concrete example.' } },
          { speaker: 'partner', en: 'Now that gets my attention. What is your call to action today?', vi: 'Giờ thì tôi thấy đáng chú ý rồi. Hôm nay bạn đề nghị hành động cụ thể gì?' },
          { speaker: 'learner', en: 'These results underscore our call to action: greenlight the mobile rollout next month so we capture the same savings across all channels.', vi: 'Kết quả này nhấn mạnh đề xuất hành động của chúng tôi: phê duyệt triển khai trên di động tháng tới để đạt mức tiết kiệm tương tự trên mọi kênh.', hint: { vi: 'Chốt bằng "underscore our call to action".', en: 'Close with a clear call to action.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w181-c1', label: { vi: 'Biến số liệu thành thông điệp & quy đổi thực tế', en: 'Insight & tangible translation' }, description: { vi: 'Dùng chuẩn "takeaway", "benchmark", "translates into".', en: 'Anchored metrics to benchmarks and translated them into impact.' }, maxPoints: 5 },
        { id: 'w181-c2', label: { vi: 'Minh bạch về điểm dị biệt & nhân hóa số liệu', en: 'Transparent caveats & human story' }, description: { vi: 'Xử lý trung thực "outlier/caveat" và kể câu chuyện minh họa thuyết phục.', en: 'Handled caveats honestly and humanized the data.' }, maxPoints: 5 },
        { id: 'w181-c3', label: { vi: 'Chốt kêu gọi hành động sắc nét', en: 'Clear call to action' }, description: { vi: 'Kết thúc dứt khoát bằng "call to action" gắn với mục tiêu chung.', en: 'Ended with a decisive, aligned call to action.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_177_TO_181: LessonDay[] = [
  ...WEEK_177,
  ...WEEK_178,
  ...WEEK_179,
  ...WEEK_180,
  ...WEEK_181,
];
