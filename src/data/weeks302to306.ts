import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_302 = buildWeekLessons({
  weekNumber: 302,
  level: 'Level B2→C1',
  weekTitleVi: 'Viết đề xuất chiến lược & Bản ghi nhớ điều hành',
  weekTitleEn: 'Executive Memos & Strategic Proposals',
  days: [
    {
      dayNumber: 1,
      slug: 'bottom-line-up-front-bluf',
      title: { vi: 'Nguyên tắc BLUF & Tóm tắt điều hành', en: 'The BLUF Method & Executive Summaries' },
      subtitle: { vi: 'bottom line up front, executive summary, actionable, distill', en: 'Lead with your recommendation in the first 30 seconds' },
      goal: {
        vi: 'Trình bày kết luận và khuyến nghị cốt lõi ngay câu mở đầu theo chuẩn giao tiếp điều hành C1.',
        en: 'Deliver your core conclusion and recommendation in the opening sentences using the BLUF framework.',
      },
      intro: {
        vi: 'Lãnh đạo cấp cao thường không có thời gian đọc hết 5 trang nền tảng trước khi biết bạn muốn gì. Tuần 302 mở đầu với phương pháp BLUF (Bottom Line Up Front)—đưa kết luận, tác động tài chính và quyết định cần phê duyệt lên ngay đầu văn bản hoặc bài nói.',
        en: 'Senior executives rarely have patience for five pages of background before hearing your point. Week 302 begins with the BLUF (Bottom Line Up Front) method—putting your recommendation, business impact, and decision ask right at the top.',
      },
      vocab: [
        { en: 'bottom line up front', ipa: '/ˌbɑː.t̬əm laɪn ʌp frʌnt/', vi: 'đưa kết luận cốt lõi lên ngay đầu (nguyên tắc BLUF)', example: 'Using a bottom line up front structure cut our board briefing time in half.', exampleVi: 'Áp dụng cấu trúc đưa kết luận lên đầu đã giúp rút ngắn một nửa thời gian họp hội đồng.' },
        { en: 'executive summary', ipa: '/ɪɡˈzek.jə.t̬ɪv ˈsʌm.ɚ.i/', vi: 'bản tóm tắt điều hành (dành cho lãnh đạo)', example: 'The executive summary outlines the projected revenue gain and timeline in six lines.', exampleVi: 'Bản tóm tắt điều hành nêu bật mức tăng doanh thu dự kiến và lộ trình chỉ trong sáu dòng.' },
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'có thể hành động ngay, cụ thể để triển khai', example: 'Rather than listing abstract observations, conclude with three actionable next steps.', exampleVi: 'Thay vì liệt kê nhận xét chung chung, hãy chốt lại bằng ba bước hành động cụ thể.' },
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc, cô đọng ý cốt lõi', example: 'A strong memo must distill forty pages of market research into clear priorities.', exampleVi: 'Một bản ghi nhớ tốt phải chắt lọc được bốn mươi trang nghiên cứu thị trường thành các ưu tiên rõ ràng.' },
      ],
      patterns: [
        {
          en: 'To put the [bottom line up front], we recommend [consolidating regional vendors] to deliver [a 14% cost reduction] by Q3.',
          vi: 'Để [đưa kết luận lên đầu], chúng tôi đề xuất [hợp nhất nhà cung cấp khu vực] nhằm mang lại [mức giảm 14% chi phí] vào Quý 3.',
        },
        {
          en: 'This [executive summary] [distills] our findings into three [actionable] decisions for approval today.',
          vi: 'Bản [tóm tắt điều hành] này [chắt lọc] các phát hiện thành ba quyết định [có thể triển khai ngay] để phê duyệt hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'executive /ɪɡˈzek.jə.t̬ɪv/ · distill /dɪˈstɪl/',
          ipa: '/ɪɡˈzek.jə.t̬ɪv · dɪˈstɪl/',
          tip: { vi: 'Nhấn mạnh âm ZEK trong "executive" và STILL trong "distill"; phát âm rõ âm /ɡz/ thay vì /ks/.', en: 'Stress ZEK in "executive" and STILL in "distill"; voice the /ɡz/ cluster clearly.' },
          example: 'executive summary · actionable · distill',
        },
      ],
      audioLines: [
        'Senior stakeholders read for decisions first and supporting evidence second.',
        'When you lead with the bottom line up front, you signal clarity, preparation, and respect for their time.',
        'A sharp executive summary distills complex analysis into scope, financial impact, and a clear ask.',
        'Always close the opening paragraph with actionable next steps rather than vague commentary.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và viết nháp lại phần mở đầu 2 câu theo nguyên tắc BLUF cho một đề xuất thật ở công ty bạn.', en: 'Listen to the 4 lines and draft a 2-sentence BLUF opener for a real proposal at your workplace.' },
        { vi: 'Đọc to câu mẫu thu âm với ngữ điệu dứt khoát, ngắt nghỉ rõ sau cụm chuyển ý.', en: 'Record the voice prompt with crisp pacing and a clear pause after the opening phrase.' },
      ],
      voicePromptEn: 'To put the bottom line up front, this executive summary distills our audit into three actionable priorities.',
      voicePromptVi: 'Để đưa kết luận lên đầu, bản tóm tắt điều hành này chắt lọc kết quả kiểm toán thành ba ưu tiên hành động ngay.',
      nextDayTeaser: { vi: 'Ngày 2: Luyện nghe & diễn đạt các đánh đổi chiến lược (Strategic Trade-Offs)!', en: 'Day 2: Listening & framing strategic trade-offs!' },
    },
    {
      dayNumber: 2,
      slug: 'framing-strategic-tradeoffs-listening',
      title: { vi: 'Diễn đạt đánh đổi chiến lược & Lắng nghe phản biện', en: 'Framing Strategic Trade-Offs & Listening' },
      subtitle: { vi: 'trade-off, opportunity cost, allocate, mitigate', en: 'Present options objectively without hiding downside risks' },
      goal: {
        vi: 'Phân tích cân bằng giữa lợi ích và chi phí cơ hội khi trình bày phương án chiến lược trước ban lãnh đạo.',
        en: 'Articulate strategic options, opportunity costs, and risk trade-offs objectively to senior leaders.',
      },
      intro: {
        vi: 'Không có đề xuất chiến lược nào chỉ toàn ưu điểm. Ở trình độ C1, khả năng thừa nhận "trade-off" (sự đánh đổi) và "opportunity cost" (chi phí cơ hội) một cách bình tĩnh chính là yếu tố tạo dựng niềm tin tuyệt đối với hội đồng điều hành.',
        en: 'No strategic proposal is risk-free. At C1 level, calmly acknowledging trade-offs and opportunity costs is what earns genuine executive trust.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi (được mặt này, chấp nhận mất mặt kia)', example: 'Accelerating the launch creates a direct trade-off between speed and feature depth.', exampleVi: 'Đẩy nhanh ngày ra mắt tạo ra sự đánh đổi trực tiếp giữa tốc độ và độ sâu tính năng.' },
        { en: 'opportunity cost', ipa: '/ˌɑː.pɚˈtuː.nə.t̬i kɔːst/', vi: 'chi phí cơ hội', example: 'The opportunity cost of building in-house is delaying our European expansion by six months.', exampleVi: 'Chi phí cơ hội của việc tự xây dựng nội bộ là trì hoãn mở rộng sang châu Âu sáu tháng.' },
        { en: 'allocate', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ (ngân sách, nguồn lực)', example: 'We propose reallocating twenty percent of the ad budget toward enterprise retention.', exampleVi: 'Chúng tôi đề xuất tái phân bổ hai mươi phần trăm ngân sách quảng cáo sang giữ chân khách hàng doanh nghiệp.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu (rủi ro, tác động tiêu cực)', example: 'Staged rollouts help mitigate operational disruption during peak season.', exampleVi: 'Triển khai theo từng giai đoạn giúp giảm thiểu gián đoạn vận hành trong mùa cao điểm.' },
      ],
      patterns: [
        {
          en: 'While [Option A] requires upfront capital, it [mitigates] long-term [opportunity cost] better than staying reactive.',
          vi: 'Dù [Phương án A] đòi hỏi vốn ban đầu, nó [giảm thiểu] [chi phí cơ hội] dài hạn tốt hơn là phản ứng bị động.',
        },
        {
          en: 'The core [trade-off] is whether we [allocate] engineering hours to [retention] or [new market entry].',
          vi: '[Sự đánh đổi] cốt lõi nằm ở việc liệu ta có [phân bổ] giờ kỹ thuật cho [giữ chân khách] hay [thâm nhập thị trường mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈæl.ə.keɪt · ˈmɪt̬.ə.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu trên cả "AL-locate" và "MI-tigate", giữ rõ âm đuôi /t/ ở cuối.', en: 'Stress the first syllable in both AL-locate and MI-tigate, keeping the final /t/ crisp.' },
          example: 'allocate · mitigate · opportunity cost',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus (COO)', text: 'Your proposal recommends partnering with a third-party logistics firm instead of expanding our warehouse. Why not keep it internal?' },
        { speaker: 'B', speakerLabel: 'Linh (Strategy Lead)', text: 'Fair question. The main trade-off is margin versus speed: keeping it internal preserves three percent margin, but the opportunity cost is an eighteen-month delay.' },
        { speaker: 'A', speakerLabel: 'Marcus (COO)', text: 'And how would you allocate capital if our volume doubles sooner than expected?' },
        { speaker: 'B', speakerLabel: 'Linh (Strategy Lead)', text: 'We have negotiated a flexible tier that lets us scale capacity quarterly and mitigate peak-season bottlenecks.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Marcus và Linh rồi hoàn thành bài kiểm tra nghe hiểu 3 câu.', en: 'Listen to the exchange between Marcus and Linh and complete the 3-item listening quiz.' },
        { vi: 'Nhại lại lời giải thích của Linh về sự đánh đổi với tốc độ vừa phải, bình tĩnh.', en: 'Shadow Linh’s explanation of the trade-off with a calm, measured executive tone.' },
      ],
      voicePromptEn: 'The core trade-off is margin versus speed, and this structure helps mitigate our long-term opportunity cost.',
      voicePromptVi: 'Sự đánh đổi cốt lõi là biên lợi nhuận so với tốc độ, và cấu trúc này giúp giảm thiểu chi phí cơ hội dài hạn.',
      nextDayTeaser: { vi: 'Ngày 3: Định lượng ROI, giả định & Kế hoạch dự phòng rủi ro!', en: 'Day 3: Quantifying ROI, assumptions, and contingency plans!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ đoạn trao đổi chiến lược và chọn đáp án chính xác nhất.', en: 'Listen carefully to the strategy exchange and select the best answer.' },
        items: [
          {
            id: 'w302d2-q1',
            audioText: 'Keeping it internal preserves three percent margin, but the opportunity cost is an eighteen-month delay.',
            question: { vi: 'Đâu là sự đánh đổi chính nếu tự mở rộng kho nội bộ?', en: 'What is the primary trade-off of expanding the warehouse internally?' },
            options: [
              'Higher shipping speed but lower product quality',
              'Saving 3% margin at the cost of an 18-month delay',
              'Immediate capacity growth with zero upfront spend',
              'Losing access to third-party software tools',
            ],
            correctIndex: 1,
            explanation: { vi: 'Linh nêu rõ giữ nội bộ bảo toàn 3% biên lợi nhuận nhưng chi phí cơ hội là chậm 18 tháng.', en: 'Linh notes that keeping it internal saves 3% margin but incurs an 18-month delay.' },
          },
          {
            id: 'w302d2-q2',
            audioText: 'We have negotiated a flexible tier that lets us scale capacity quarterly and mitigate peak-season bottlenecks.',
            question: { vi: 'Phương án đối tác giúp giải quyết rủi ro tăng đột biến sản lượng như thế nào?', en: 'How does the partner option address a sudden surge in volume?' },
            options: [
              'Through a flexible tier that scales capacity every quarter',
              'By freezing customer orders during peak months',
              'By requiring a five-year fixed minimum commitment',
              'Through hiring temporary warehouse staff in-house',
            ],
            correctIndex: 0,
            explanation: { vi: 'Họ đàm phán gói linh hoạt cho phép mở rộng công suất theo quý để giảm tắc nghẽn.', en: 'They negotiated a flexible tier allowing quarterly capacity scaling to mitigate bottlenecks.' },
          },
          {
            id: 'w302d2-q3',
            audioText: 'How would you allocate capital if our volume doubles sooner than expected?',
            question: { vi: 'Mối bận tâm chính của Marcus khi hỏi câu thứ hai là gì?', en: 'What is Marcus primarily concerned about in his second question?' },
            options: [
              'Employee satisfaction scores',
              'Capital allocation under faster-than-expected growth',
              'Compliance with regional tax filings',
              'Marketing creative deadlines',
            ],
            correctIndex: 1,
            explanation: { vi: 'Marcus hỏi cách phân bổ vốn nếu sản lượng tăng gấp đôi sớm hơn dự kiến.', en: 'Marcus asks how capital would be allocated if volume doubles earlier than projected.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'quantifying-roi-risk-mitigation',
      title: { vi: 'Định lượng ROI, giả định & Quản trị rủi ro', en: 'Quantifying ROI, Assumptions & Risk Mitigation' },
      subtitle: { vi: 'return on investment, contingency plan, baseline, bottleneck', en: 'Back strategic proposals with credible metrics and fallback plans' },
      goal: {
        vi: 'Trình bày chỉ số hoàn vốn (ROI), đường cơ sở (baseline) và kế hoạch dự phòng (contingency plan) rõ ràng.',
        en: 'Present return on investment, baseline metrics, and realistic contingency plans clearly.',
      },
      intro: {
        vi: 'Một bản đề xuất thiếu số liệu chỉ là ý kiến cá nhân. Để bản ghi nhớ đạt chuẩn C1, bạn cần nêu rõ mức ROI kỳ vọng, giả định nền tảng so với đường cơ sở hiện tại và phương án dự phòng nếu kịch bản xấu xảy ra.',
        en: 'A proposal without metrics is just an opinion. To write and speak at C1 executive level, anchor your case in expected ROI, baseline comparisons, and concrete contingency plans.',
      },
      vocab: [
        { en: 'return on investment', ipa: '/rɪˈtɜːrn ɑːn ɪnˈvest.mənt/', vi: 'tỷ suất hoàn vốn (ROI)', example: 'Based on conservative adoption rates, the project achieves positive return on investment within nine months.', exampleVi: 'Dựa trên tỷ lệ áp dụng thận trọng, dự án đạt hoàn vốn dương trong vòng chín tháng.' },
        { en: 'contingency plan', ipa: '/kənˈtɪn.dʒən.si plæn/', vi: 'kế hoạch dự phòng rủi ro', example: 'Every capital request should include a contingency plan in case supplier onboarding slips.', exampleVi: 'Mỗi đề xuất xin ngân sách nên kèm kế hoạch dự phòng phòng trường hợp chậm tích hợp nhà cung cấp.' },
        { en: 'baseline', ipa: '/ˈbeɪs.laɪn/', vi: 'mức cơ sở ban đầu (để đối chiếu)', example: 'Against our Q1 baseline, onboarding turnaround dropped by twenty-two percent.', exampleVi: 'So với mức cơ sở Quý 1, thời gian hoàn tất tiếp nhận khách hàng giảm hai mươi hai phần trăm.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'nút thắt cổ chai, điểm nghẽn quy trình', example: 'Automating compliance checks removes the single biggest bottleneck in contract approval.', exampleVi: 'Tự động hóa khâu kiểm tra tuân thủ giúp gỡ bỏ nút thắt lớn nhất trong quy trình duyệt hợp đồng.' },
      ],
      patterns: [
        {
          en: 'Measured against our current [baseline], removing this [bottleneck] yields a 2.4x [return on investment] within a year.',
          vi: 'Đo lường so với [mức cơ sở] hiện tại, việc gỡ bỏ [nút thắt] này mang lại [tỷ suất hoàn vốn] gấp 2,4 lần trong một năm.',
        },
        {
          en: 'Our [contingency plan] caps downside exposure if [adoption lags behind] our conservative forecast.',
          vi: '[Kế hoạch dự phòng] của chúng tôi giới hạn mức rủi ro nếu [tốc độ áp dụng chậm hơn] dự báo thận trọng.',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/ · bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/kənˈtɪn.dʒən.si · ˈbɑː.t̬əl.nek/',
          tip: { vi: 'Nhấn âm TIN trong "con-TIN-gen-cy" (/dʒ/) và BOT trong "BOT-tle-neck".', en: 'Stress TIN in con-TIN-gen-cy with a soft /dʒ/ sound, and stress BOT in BOT-tle-neck.' },
          example: 'contingency plan · baseline · bottleneck',
        },
      ],
      audioLines: [
        'Executive reviewers immediately test whether your return on investment rests on realistic assumptions.',
        'Always compare projected gains against a documented baseline rather than an arbitrary target.',
        'Calling out the main operational bottleneck shows you understand how work actually flows.',
        'Finally, pairing your forecast with a clear contingency plan proves you have stress-tested downside risk.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 1 nút thắt quy trình ở nơi bạn làm việc kèm mức cải thiện so với baseline.', en: 'Listen and describe one workplace bottleneck alongside a measurable baseline improvement.' },
      ],
      voicePromptEn: 'Against our current baseline, removing that approval bottleneck delivers strong return on investment with a clear contingency plan.',
      voicePromptVi: 'So với mức cơ sở hiện tại, việc gỡ nút thắt phê duyệt đó mang lại tỷ suất hoàn vốn tốt cùng kế hoạch dự phòng rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 4: Văn phong bản ghi nhớ súc tích, khách quan & Thuyết phục!', en: 'Day 4: Concise, objective & persuasive memo tone!' },
    },
    {
      dayNumber: 4,
      slug: 'concise-persuasive-memo-tone',
      title: { vi: 'Văn phong súc tích, khách quan & Thuyết phục cấp cao', en: 'Concise, Objective & Persuasive Memo Tone' },
      subtitle: { vi: 'substantiate, concise, salient, unwarranted', en: 'Replace vague hype with crisp, evidence-backed executive prose' },
      goal: {
        vi: 'Loại bỏ tính từ phóng đại và dùng ngôn ngữ chuẩn xác, có căn cứ để nâng tầm uy tín bản ghi nhớ.',
        en: 'Eliminate hype and use precise, substantiated language that elevates executive credibility.',
      },
      intro: {
        vi: 'Các cụm như "revolutionary", "guaranteed success" hay "huge win" thường khiến lãnh đạo nghi ngờ tính khách quan. Ở C1, sức thuyết phục đến từ sự cô đọng (concise), làm nổi bật điểm then chốt (salient) và chứng minh bằng dữ liệu (substantiate).',
        en: 'Words like "revolutionary" or "guaranteed win" often make executives skeptical. At C1, persuasion comes from concise phrasing, highlighting salient facts, and substantiating every claim.',
      },
      vocab: [
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh bằng dữ liệu hoặc bằng chứng cụ thể', example: 'Every projection in the proposal is substantiated by three quarters of pilot data.', exampleVi: 'Mọi dự báo trong đề xuất đều được chứng minh bằng dữ liệu thử nghiệm suốt ba quý.' },
        { en: 'concise', ipa: '/kənˈsaɪs/', vi: 'súc tích, ngắn gọn nhưng đầy đủ ý', example: 'Keep section headers concise so busy directors can scan the memo in two minutes.', exampleVi: 'Hãy giữ tiêu đề mục thật súc tích để các giám đốc bận rộn lướt qua bản ghi nhớ trong hai phút.' },
        { en: 'salient', ipa: '/ˈseɪ.li.ənt/', vi: 'nổi bật nhất, trọng yếu nhất', example: 'Let me summarize the three most salient points from the legal review.', exampleVi: 'Tôi xin tóm tắt ba điểm trọng yếu nhất từ báo cáo rà soát pháp lý.' },
        { en: 'unwarranted', ipa: '/ʌnˈwɔːr.ən.t̬ɪd/', vi: 'không có cơ sở, thiếu căn cứ', example: 'Promising zero downtime would be unwarranted given legacy server constraints.', exampleVi: 'Hứa hẹn không gián đoạn hoàn toàn là thiếu căn cứ khi hạ tầng máy chủ cũ còn hạn chế.' },
      ],
      patterns: [
        {
          en: 'To keep this brief [concise], I will focus on the three [salient] risks [substantiated] by Q2 data.',
          vi: 'Để bản tóm tắt [súc tích], tôi sẽ tập trung vào ba rủi ro [trọng yếu nhất] được [chứng minh] bởi dữ liệu Quý 2.',
        },
        {
          en: 'Claiming full automation by May would be [unwarranted]; a staged rollout is far more defensible.',
          vi: 'Tuyên bố tự động hóa hoàn toàn vào tháng 5 là [thiếu căn cứ]; triển khai theo giai đoạn hợp lý hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · salient /ˈseɪ.li.ənt/',
          ipa: '/səbˈstæn.ʃi.eɪt · ˈseɪ.li.ənt/',
          tip: { vi: 'Nhấn âm STAN trong "sub-STAN-ti-ate" (/ʃi.eɪt/) và SAY trong "SAY-li-ent".', en: 'Stress STAN in sub-STAN-ti-ate and SAY in SAY-li-ent.' },
          example: 'substantiate · concise · salient',
        },
      ],
      audioLines: [
        'Executive writing persuades through discipline, not adjectives.',
        'When your claims are substantiated with hard numbers, you never need exaggerated language.',
        'Cutting filler makes your memo concise and ensures the most salient facts stand out immediately.',
        'Avoiding unwarranted promises also protects your credibility if conditions shift later.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thử viết lại câu "This idea is super amazing and will definitely double sales" sang văn phong C1 có căn cứ.', en: 'Listen and rewrite "This idea is super amazing and will definitely double sales" into substantiated C1 tone.' },
      ],
      voicePromptEn: 'To stay concise, let us highlight the salient findings substantiated by our pilot rather than making unwarranted claims.',
      voicePromptVi: 'Để giữ sự súc tích, hãy nêu bật các phát hiện trọng yếu được chứng minh qua thử nghiệm thay vì đưa ra tuyên bố thiếu căn cứ.',
      nextDayTeaser: { vi: 'Ngày 5: Bảo vệ đề xuất trước câu hỏi hóc búa (Executive Q&A)!', en: 'Day 5: Defending your proposal in tough executive Q&A!' },
    },
    {
      dayNumber: 5,
      slug: 'defending-proposal-executive-qna',
      title: { vi: 'Trình bày & Bảo vệ đề xuất trước Ban điều hành', en: 'Presenting & Defending Proposals in Q&A' },
      subtitle: { vi: 'pushback, vet, greenlight, ramification', en: 'Respond to tough board scrutiny calmly and strategically' },
      goal: {
        vi: 'Phản hồi khéo léo trước sự chất vấn (pushback) và làm rõ hệ quả chiến lược (ramification) để giành phê duyệt.',
        en: 'Handle executive pushback gracefully and clarify strategic ramifications to secure a greenlight.',
      },
      intro: {
        vi: 'Viết bản ghi nhớ chỉ là nửa chặng đường; nửa còn lại là bảo vệ nó trong phòng họp khi CFO hoặc Giám đốc Pháp chế đặt câu hỏi phản biện. Hôm nay bạn luyện cách đón nhận phản hồi và trả lời không phòng thủ.',
        en: 'Writing the memo is half the battle; defending it when the CFO or General Counsel probes your assumptions is the other half. Today you practice welcoming scrutiny without sounding defensive.',
      },
      vocab: [
        { en: 'pushback', ipa: '/ˈpʊʃ.bæk/', vi: 'sự phản đối, chất vấn phản biện', example: 'We anticipated pushback from Finance on the upfront licensing fee.', exampleVi: 'Chúng tôi đã lường trước sự phản biện từ phòng Tài chính về phí bản quyền trả trước.' },
        { en: 'vet', ipa: '/vet/', vi: 'thẩm định kỹ, rà soát cẩn trọng', example: 'Legal and Security have already vetted the vendor’s data-handling protocol.', exampleVi: 'Phòng Pháp chế và Bảo mật đã thẩm định kỹ quy trình xử lý dữ liệu của nhà cung cấp.' },
        { en: 'greenlight', ipa: '/ˈɡriːn.laɪt/', vi: 'bật đèn xanh, phê duyệt triển khai', example: 'Once we clarify the Q4 staffing cap, the committee is ready to greenlight Phase One.', exampleVi: 'Ngay khi ta làm rõ mức trần nhân sự Quý 4, hội đồng sẵn sàng phê duyệt Giai đoạn Một.' },
        { en: 'ramification', ipa: '/ˌræm.ə.fəˈkeɪ.ʃən/', vi: 'hệ quả, tác động dây chuyền', example: 'Have we assessed the tax ramifications of billing through our Singapore entity?', exampleVi: 'Chúng ta đã đánh giá các hệ quả về thuế khi xuất hóa đơn qua pháp nhân Singapore chưa?' },
      ],
      patterns: [
        {
          en: 'That [pushback] is completely fair—we actually [vetted] that exact [ramification] with Legal last week.',
          vi: 'Sự [phản biện] đó hoàn toàn xác đáng—chúng tôi thực ra đã [thẩm định] chính [hệ quả] đó cùng phòng Pháp chế tuần trước.',
        },
        {
          en: 'If the committee can [greenlight] a sixty-day pilot, we can validate those metrics with minimal risk.',
          vi: 'Nếu hội đồng có thể [bật đèn xanh] cho thử nghiệm 60 ngày, ta có thể kiểm chứng các chỉ số đó với rủi ro tối thiểu.',
        },
      ],
      pronunciation: [
        {
          sound: 'ramification /ˌræm.ə.fəˈkeɪ.ʃən/ · pushback /ˈpʊʃ.bæk/',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən · ˈpʊʃ.bæk/',
          tip: { vi: 'Nhấn âm KAY trong "ram-i-fi-CA-tion" và PUSH trong danh từ ghép "PUSH-back".', en: 'Stress KAY in ram-i-fi-CA-tion and PUSH in the compound noun PUSH-back.' },
          example: 'ramification · pushback · greenlight',
        },
      ],
      audioLines: [
        'Smart leaders treat executive pushback as a test of resilience, not a personal attack.',
        'Showing that cross-functional peers have already vetted your numbers removes half the friction.',
        'Always think two moves ahead about operational and compliance ramifications before stepping into the room.',
        'When a full budget feels premature, propose a bounded pilot to earn an immediate greenlight.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chuẩn bị câu trả lời 20 giây cho tình huống CFO hỏi "Chi phí bảo mật đã được thẩm định chưa?".', en: 'Listen and prepare a 20-second response if the CFO asks whether security costs were vetted.' },
      ],
      voicePromptEn: 'I appreciate that pushback; we vetted the compliance ramifications with Legal and are ready for a pilot greenlight.',
      voicePromptVi: 'Tôi trân trọng phản biện đó; chúng tôi đã thẩm định hệ quả tuân thủ với Pháp chế và sẵn sàng xin phê duyệt thử nghiệm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp Tuần 302!', en: 'Day 6: Week 302 Executive Memo Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week302-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tóm tắt BLUF & Bảo vệ đề xuất', en: 'Speed Drill: BLUF & Proposal Defense' },
      subtitle: { vi: 'succinct, reiterate, pivotal, viable', en: 'Respond to executive questions in 8 seconds with precision' },
      goal: {
        vi: 'Bật phản xạ trả lời súc tích, có cấu trúc BLUF trong 8 giây trước các câu hỏi từ ban điều hành.',
        en: 'Deliver structured, BLUF-ready answers to executive questions within 8 seconds.',
      },
      intro: {
        vi: 'Chào mừng đến bài Speed Drill Tuần 302! Trong phòng họp cấp cao, bạn chỉ có vài giây đầu để định hướng câu trả lời. Hãy dùng cấu trúc dứt khoát và từ vựng đã học để trả lời gọn gàng.',
        en: 'Welcome to Week 302 Speed Drill! In the boardroom, the first few seconds set the tone. Answer sharply with executive precision.',
      },
      vocab: [
        { en: 'succinct', ipa: '/səkˈsɪŋkt/', vi: 'ngắn gọn súc tích (đến mức tối ưu)', example: 'Her succinct reply answered all three board concerns in twenty seconds.', exampleVi: 'Câu trả lời ngắn gọn súc tích của cô ấy giải đáp cả ba băn khoăn của hội đồng trong hai mươi giây.' },
        { en: 'reiterate', ipa: '/riˈɪt̬.ə.reɪt/', vi: 'nhấn mạnh lại, nhắc lại cho rõ', example: 'Let me reiterate our primary goal: reducing churn without expanding headcount.', exampleVi: 'Tôi xin nhấn mạnh lại mục tiêu chính: giảm tỷ lệ rời bỏ mà không tăng định biên nhân sự.' },
        { en: 'pivotal', ipa: '/ˈpɪv.ə.t̬əl/', vi: 'mang tính bước ngoặt, then chốt', example: 'Q3 is a pivotal window for locking in enterprise renewals.', exampleVi: 'Quý 3 là giai đoạn then chốt để chốt gia hạn hợp đồng doanh nghiệp.' },
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi, có thể thực hiện bền vững', example: 'Delaying hiring until revenue stabilizes is the only financially viable option.', exampleVi: 'Hoãn tuyển dụng cho đến khi doanh thu ổn định là lựa chọn khả thi duy nhất về tài chính.' },
      ],
      patterns: [
        {
          en: 'To be [succinct], the only [viable] path in this [pivotal] quarter is to [reiterate] our pilot scope.',
          vi: 'Nói một cách [súc tích], hướng đi [khả thi] duy nhất trong quý [then chốt] này là [nhấn mạnh lại] phạm vi thử nghiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'succinct /səkˈsɪŋkt/ · reiterate /riˈɪt̬.ə.reɪt/',
          ipa: '/səkˈsɪŋkt · riˈɪt̬.ə.reɪt/',
          tip: { vi: 'Đọc rõ cụm phụ âm cuối /ŋkt/ trong "succinct" và nhấn âm IT trong "re-IT-er-ate".', en: 'Articulate the final /ŋkt/ cluster in "succinct" and stress IT in "re-IT-er-ate".' },
          example: 'succinct · reiterate · viable',
        },
      ],
      audioLines: [
        'In executive Q&A, succinct openings prevent rambling before it starts.',
        'Reiterate your core recommendation whenever discussion drifts into minor details.',
        'Highlight why the current quarter is pivotal for locking in strategic advantage.',
        'Frame every alternative clearly around what is operationally and financially viable.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu hỏi Speed Drill trong 8 giây mỗi câu, không ậm ừ.', en: 'Complete all 3 Speed Drill prompts within 8 seconds each without filler words.' },
      ],
      voicePromptEn: 'To be succinct, let me reiterate why this pilot is the most viable option during a pivotal quarter.',
      voicePromptVi: 'Để nói ngắn gọn súc tích, tôi xin nhấn mạnh lại vì sao thử nghiệm này là lựa chọn khả thi nhất trong quý then chốt.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bảo vệ bản ghi nhớ chiến lược trước CFO!', en: 'Day 7: Role-play defending a strategic memo to the CFO!' },
      speedDrill: [
        {
          id: 'w302-sd1',
          promptEn: 'The CEO interrupts and says, "Give me the bottom line in one sentence." How do you answer?',
          promptVi: 'CEO ngắt lời và nói: "Cho tôi kết luận cốt lõi trong một câu." Bạn trả lời sao?',
          sampleAnswerEn: 'To put the bottom line up front, automating invoice review saves two hundred thousand dollars annually with a four-month payback.',
          sampleAnswerVi: 'Đưa kết luận lên đầu, tự động hóa rà soát hóa đơn giúp tiết kiệm 200.000 đô mỗi năm và hoàn vốn sau bốn tháng.',
          targetSeconds: 8,
        },
        {
          id: 'w302-sd2',
          promptEn: 'A director asks why your proposal mentions risks instead of only benefits. Respond calmly.',
          promptVi: 'Một giám đốc hỏi vì sao đề xuất của bạn lại nêu rủi ro thay vì chỉ nói lợi ích. Hãy trả lời bình tĩnh.',
          sampleAnswerEn: 'Surfacing trade-offs early lets us mitigate downside risk with a clear contingency plan before committing capital.',
          sampleAnswerVi: 'Nêu sớm các sự đánh đổi giúp chúng ta giảm thiểu rủi ro bằng kế hoạch dự phòng rõ ràng trước khi rót vốn.',
          targetSeconds: 8,
        },
        {
          id: 'w302-sd3',
          promptEn: 'Finance pushes back on full funding right now. What smart compromise do you propose?',
          promptVi: 'Phòng Tài chính phản đối cấp toàn bộ ngân sách ngay lúc này. Bạn đề xuất phương án dung hòa nào?',
          sampleAnswerEn: 'Rather than full funding today, greenlight a sixty-day pilot so we can substantiate ROI against our Q1 baseline.',
          sampleAnswerVi: 'Thay vì cấp toàn bộ hôm nay, hãy duyệt thử nghiệm 60 ngày để chúng tôi chứng minh ROI so với mức cơ sở Quý 1.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week302-roleplay',
      title: { vi: 'Nhập vai: Bảo vệ bản ghi nhớ chiến lược trước CFO', en: 'Role-Play: Defending a Strategic Memo to the CFO' },
      subtitle: { vi: 'Đối thoại 6 lượt bảo vệ đề xuất đầu tư cùng CFO Elena', en: '6-turn proposal defense with CFO Elena' },
      goal: {
        vi: 'Vận dụng BLUF, đánh đổi chiến lược, định lượng ROI và ứng xử bản lĩnh trước phản biện của CFO.',
        en: 'Apply BLUF framing, strategic trade-offs, ROI evidence, and poise under CFO scrutiny.',
      },
      intro: {
        vi: 'Hôm nay bạn bước vào phòng họp cùng CFO Elena Vance để bảo vệ bản ghi nhớ chiến lược đề xuất chuyển đổi hệ thống thanh toán khu vực. Hãy giữ nhịp nói điềm tĩnh, số liệu chắc chắn và chốt được phê duyệt thử nghiệm.',
        en: 'Today you step into a briefing with CFO Elena Vance to defend your strategic memo on upgrading regional billing systems. Keep your cadence calm, cite your baseline, and secure sign-off.',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɔːf/', vi: 'sự ký duyệt chính thức', example: 'We only need final sign-off from Finance to kick off the vendor integration.', exampleVi: 'Chúng tôi chỉ cần chữ ký duyệt cuối cùng từ Tài chính để bắt đầu tích hợp nhà cung cấp.' },
        { en: 'stipulate', ipa: '/ˈstɪp.jə.leɪt/', vi: 'quy định rõ điều kiện trong văn bản/hợp đồng', example: 'The memo stipulates strict monthly milestones before releasing the second tranche.', exampleVi: 'Bản ghi nhớ quy định rõ các cột mốc hàng tháng trước khi giải ngân đợt hai.' },
        { en: 'roadmap', ipa: '/ˈroʊd.mæp/', vi: 'lộ trình triển khai tổng thể', example: 'Our twelve-month roadmap sequences high-margin regions first.', exampleVi: 'Lộ trình mười hai tháng của chúng tôi ưu tiên các khu vực biên lợi nhuận cao trước.' },
        { en: 'align with', ipa: '/əˈlaɪn wɪð/', vi: 'phù hợp, đồng bộ với mục tiêu lớn hơn', example: 'Every milestone in this proposal aligns with the board’s margin expansion mandate.', exampleVi: 'Mọi cột mốc trong đề xuất này đều đồng bộ với mục tiêu mở rộng biên lợi nhuận của hội đồng.' },
      ],
      patterns: [
        {
          en: 'Our [roadmap] [aligns with] the Q4 target and [stipulates] a gated review before final [sign-off].',
          vi: '[Lộ trình] của chúng tôi [đồng bộ với] mục tiêu Quý 4 và [quy định rõ] khâu rà soát theo cổng trước khi [ký duyệt] cuối cùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'stipulate /ˈstɪp.jə.leɪt/ · roadmap /ˈroʊd.mæp/',
          ipa: '/ˈstɪp.jə.leɪt · ˈroʊd.mæp/',
          tip: { vi: 'Nhấn âm STIP trong "STIP-u-late" và ROAD trong "ROAD-map".', en: 'Stress STIP in STIP-u-late and ROAD in ROAD-map.' },
          example: 'sign-off · stipulate · roadmap',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena (CFO)', text: 'I skimmed your memo—give me the bottom line up front before we look at the appendix.' },
        { speaker: 'B', speakerLabel: 'You (Strategy Lead)', text: 'Sure. Consolidating regional billing cuts leakage by four percent and delivers full payback inside eight months.' },
        { speaker: 'A', speakerLabel: 'Elena (CFO)', text: 'That sounds optimistic. What is the main trade-off if engineering bandwidth tightens next quarter?' },
        { speaker: 'B', speakerLabel: 'You (Strategy Lead)', text: 'Fair pushback. We would defer two secondary reporting features to protect core migration speed and mitigate cost overrun.' },
        { speaker: 'A', speakerLabel: 'Elena (CFO)', text: 'And have Legal and Security vetted the cross-border tax ramifications yet?' },
        { speaker: 'B', speakerLabel: 'You (Strategy Lead)', text: 'Yes—both teams vetted the protocol last week, and the roadmap stipulates a gated sixty-day pilot before full sign-off.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành trọn vẹn 6 lượt nhập vai cùng CFO Elena và tự đánh giá theo 3 tiêu chí C1.', en: 'Complete the 6-turn role-play with CFO Elena and self-rate against the 3 C1 criteria.' },
      ],
      voicePromptEn: 'Our roadmap aligns with your margin target and stipulates a sixty-day pilot check before full budget sign-off.',
      voicePromptVi: 'Lộ trình của chúng tôi đồng bộ với mục tiêu biên lợi nhuận của chị và quy định rõ khâu kiểm tra thử nghiệm 60 ngày trước khi ký duyệt toàn bộ ngân sách.',
      nextDayTeaser: { vi: 'Tuần 303: Bán hàng tư vấn & Khám phá nhu cầu khách hàng B2B!', en: 'Week 303: Consultative B2B Sales & Discovery Calls!' },
      rolePlay: {
        scenario: {
          vi: 'Buổi rà soát bản ghi nhớ chiến lược cùng CFO Elena Vance để xin phê duyệt thử nghiệm dự án.',
          en: 'Executive Memo Review: Defending a regional billing consolidation proposal to CFO Elena Vance.',
        },
        partnerName: 'Elena Vance (CFO)',
        learnerRole: 'Trưởng nhóm Chiến lược (Strategy Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'I have three minutes before my next call. Give me the bottom line up front on this billing proposal.',
            vi: 'Tôi có ba phút trước cuộc gọi tiếp theo. Hãy cho tôi kết luận cốt lõi ngay đầu về đề xuất thanh toán này.',
          },
          {
            speaker: 'learner',
            en: 'Bottom line up front: consolidating three regional systems eliminates four percent revenue leakage and reaches positive ROI in eight months.',
            vi: 'Kết luận cốt lõi: hợp nhất ba hệ thống khu vực giúp xóa bỏ 4% thất thoát doanh thu và đạt ROI dương sau tám tháng.',
            hint: { vi: 'Dùng "Bottom line up front" và nêu rõ ROI.', en: 'Lead with BLUF and state the measurable ROI.' },
          },
          {
            speaker: 'partner',
            en: 'What is the trade-off if our engineering team hits a bottleneck during Q3 peak volume?',
            vi: 'Sự đánh đổi là gì nếu đội kỹ thuật gặp nút thắt trong giai đoạn cao điểm Quý 3?',
          },
          {
            speaker: 'learner',
            en: 'Good question. Our contingency plan defers non-essential reporting tools so we protect core migration speed and mitigate operational risk.',
            vi: 'Câu hỏi rất hay. Kế hoạch dự phòng của chúng tôi tạm hoãn các công cụ báo cáo phụ để bảo vệ tốc độ chuyển đổi cốt lõi và giảm rủi ro vận hành.',
            hint: { vi: 'Nhắc đến "contingency plan" và "mitigate".', en: 'Reference your contingency plan and risk mitigation.' },
          },
          {
            speaker: 'partner',
            en: 'Have Legal vetted the compliance ramifications, and what exact sign-off are you asking for today?',
            vi: 'Pháp chế đã thẩm định hệ quả tuân thủ chưa, và hôm nay bạn cần tôi ký duyệt cụ thể điều gì?',
          },
          {
            speaker: 'learner',
            en: 'Yes, Legal vetted everything last week, and this roadmap stipulates a sixty-day pilot sign-off that aligns with your Q4 margin mandate.',
            vi: 'Dạ rồi, Pháp chế đã thẩm định toàn bộ tuần trước, và lộ trình này quy định rõ việc ký duyệt thử nghiệm 60 ngày phù hợp với mục tiêu biên lợi nhuận Quý 4 của chị.',
            hint: { vi: 'Dùng "vetted", "stipulates", "sign-off", và "aligns with".', en: 'Use vetted, stipulates, sign-off, and aligns with.' },
          },
        ],
      },
      rubricCriteria: [
        { id: 'w302-c1', label: { vi: 'Cấu trúc BLUF & Súc tích', en: 'BLUF Clarity & Conciseness' }, description: { vi: 'Đưa khuyến nghị và tác động tài chính ngay câu đầu, không vòng vo.', en: 'Led with clear conclusion and financial impact without rambling.' }, maxPoints: 5 },
        { id: 'w302-c2', label: { vi: 'Phân tích đánh đổi & Rủi ro', en: 'Trade-offs & Risk Defense' }, description: { vi: 'Xử lý tự tin các câu hỏi về opportunity cost, bottleneck và contingency plan.', en: 'Addressed trade-offs, bottlenecks, and contingency plans credibly.' }, maxPoints: 5 },
        { id: 'w302-c3', label: { vi: 'Văn phong C1 & Phát âm chuẩn', en: 'C1 Executive Lexis & Delivery' }, description: { vi: 'Dùng đúng substantiate, stipulate, mitigate với trọng âm và nhịp độ vững vàng.', en: 'Accurate C1 business vocabulary with composed executive cadence.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_303 = buildWeekLessons({
  weekNumber: 303,
  level: 'Level B2→C1',
  weekTitleVi: 'Bán hàng tư vấn & Khám phá nhu cầu khách hàng B2B',
  weekTitleEn: 'Consultative B2B Sales & Discovery Calls',
  days: [
    {
      dayNumber: 1,
      slug: 'opening-b2b-discovery-credibility',
      title: { vi: 'Mở đầu cuộc gọi khám phá B2B & Tạo uy tín', en: 'Opening Discovery Calls with Credibility' },
      subtitle: { vi: 'consultative, rapport, pain point, agenda', en: 'Shift from pitching slides to diagnosing real business needs' },
      goal: {
        vi: 'Mở đầu cuộc gọi B2B như một cố vấn chiến lược: thiết lập agenda rõ ràng, tạo thiện cảm và khơi gợi vấn đề cốt lõi.',
        en: 'Open B2B discovery calls as a trusted advisor with a clear agenda, warm rapport, and focused curiosity.',
      },
      intro: {
        vi: 'Bán hàng B2B đỉnh cao không bắt đầu bằng màn thuyết trình sản phẩm 20 slide. Người bán hàng tư vấn (consultative seller) mở đầu bằng cách thống nhất chương trình làm việc (agenda), chia sẻ một góc nhìn ngành có giá trị rồi lắng nghe nỗi đau vận hành (pain point) của khách hàng.',
        en: 'Elite B2B selling never starts with a 20-slide product pitch. A consultative seller opens by aligning on the agenda, sharing a sharp industry insight, and diagnosing the client’s real pain points.',
      },
      vocab: [
        { en: 'consultative', ipa: '/kənˈsʌl.tə.t̬ɪv/', vi: 'mang tính tư vấn chuyên sâu (thay vì ép mua)', example: 'Enterprise buyers prefer a consultative approach over aggressive product demos.', exampleVi: 'Khách hàng doanh nghiệp ưa chuộng cách tiếp cận tư vấn chuyên sâu hơn là trình diễn sản phẩm dồn dập.' },
        { en: 'rapport', ipa: '/ræˈpɔːr/', vi: 'sự gắn kết, tin cậy ban đầu', example: 'Referencing their recent expansion built immediate rapport in the first two minutes.', exampleVi: 'Nhắc tới đợt mở rộng gần đây của họ đã tạo sự gắn kết ngay trong hai phút đầu.' },
        { en: 'pain point', ipa: '/ˈpeɪn pɔɪnt/', vi: 'điểm đau, vấn đề nhức nhối của khách hàng', example: 'Manual reconciliation across four subsidiaries was their biggest operational pain point.', exampleVi: 'Đối soát thủ công giữa bốn công ty con là điểm đau vận hành lớn nhất của họ.' },
        { en: 'agenda', ipa: '/əˈdʒen.də/', vi: 'chương trình, nội dung làm việc dự kiến', example: 'Setting a mutual agenda keeps the discovery call focused and respectful of executive time.', exampleVi: 'Thống nhất chương trình làm việc giúp cuộc gọi khám phá đi đúng trọng tâm và tôn trọng thời gian lãnh đạo.' },
      ],
      patterns: [
        {
          en: 'To make the best use of our thirty minutes, I propose a quick [agenda]: understand your current [pain points] before showing anything.',
          vi: 'Để tận dụng tốt nhất ba mươi phút, tôi đề xuất [chương trình] nhanh: tìm hiểu [điểm đau] hiện tại của anh chị trước khi giới thiệu giải pháp.',
        },
        {
          en: 'Taking a [consultative] lens, what prompted your team to look at this workflow right now?',
          vi: 'Dưới góc độ [tư vấn], điều gì đã thúc đẩy đội ngũ bên anh chị xem xét lại quy trình này ngay lúc này?',
        },
      ],
      pronunciation: [
        {
          sound: 'consultative /kənˈsʌl.tə.t̬ɪv/ · agenda /əˈdʒen.də/',
          ipa: '/kənˈsʌl.tə.t̬ɪv · əˈdʒen.də/',
          tip: { vi: 'Nhấn âm SUL trong "con-SUL-ta-tive" và JEN trong "a-GEN-da"; nhớ âm /t/ câm trong "rapport".', en: 'Stress SUL in con-SUL-ta-tive and JEN in a-GEN-da; keep the final "t" silent in "rapport".' },
          example: 'consultative · rapport · agenda',
        },
      ],
      audioLines: [
        'Great discovery calls feel like an executive peer conversation, not an interrogation.',
        'Start by building brief, authentic rapport tied to the buyer’s actual market context.',
        'Next, propose a concise agenda so the buyer knows you will listen before pitching.',
        'Once aligned, invite them to share the specific operational pain points behind the meeting.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm lời mở đầu 20 giây thống nhất agenda cho một cuộc gọi B2B giả định.', en: 'Listen and record a 20-second agenda-setting opener for a mock B2B discovery call.' },
      ],
      voicePromptEn: 'Before sharing any slides, let us align on a quick agenda so I can understand your main operational pain points first.',
      voicePromptVi: 'Trước khi chiếu bất kỳ slide nào, hãy thống nhất nhanh chương trình làm việc để tôi hiểu rõ các điểm đau vận hành chính của anh chị trước.',
      nextDayTeaser: { vi: 'Ngày 2: Khai thác nguyên nhân gốc & Nghe tín hiệu mua hàng!', en: 'Day 2: Probing root causes & spotting buying signals!' },
    },
    {
      dayNumber: 2,
      slug: 'probing-root-causes-listening',
      title: { vi: 'Đặt câu hỏi khai thác nguyên nhân gốc & Nghe tín hiệu mua', en: 'Probing Root Causes & Buying Signals' },
      subtitle: { vi: 'root cause, status quo, friction, quantify', en: 'Go beyond surface symptoms to uncover measurable impact' },
      goal: {
        vi: 'Đào sâu từ triệu chứng bề mặt tới nguyên nhân gốc rễ và giúp khách hàng tự định lượng thiệt hại của hiện trạng.',
        en: 'Move past surface complaints to diagnose root causes and quantify the cost of the status quo.',
      },
      intro: {
        vi: 'Khách hàng thường nói "Báo cáo của chúng tôi hơi chậm." Nếu vội giới thiệu tính năng ngay, bạn sẽ bán bằng giá rẻ. Chuyên gia C1 hỏi tiếp để tìm nguyên nhân gốc (root cause), điểm ma sát (friction) và giúp khách tự tính toán tổn thất nếu giữ nguyên hiện trạng (status quo).',
        en: 'Buyers often start with surface symptoms like "Reporting feels slow." Pitching too early commoditizes your solution. Today you practice diagnosing root causes, spotting workflow friction, and quantifying the cost of the status quo.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Slow approvals were only a symptom; disconnected data tables were the root cause.', exampleVi: 'Phê duyệt chậm chỉ là triệu chứng; bảng dữ liệu rời rạc mới là nguyên nhân gốc rễ.' },
        { en: 'status quo', ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/', vi: 'hiện trạng hiện tại (chưa thay đổi)', example: 'If the cost of the status quo stays low, buyers rarely feel urgency to switch.', exampleVi: 'Nếu chi phí duy trì hiện trạng vẫn thấp, người mua hiếm khi thấy cấp bách để chuyển đổi.' },
        { en: 'friction', ipa: '/ˈfrɪk.ʃən/', vi: 'lực cản, sự trục trặc gây chậm trễ trong quy trình', example: 'Every manual handoff adds friction between sales and finance.', exampleVi: 'Mỗi lần bàn giao thủ công đều tạo thêm ma sát giữa bộ phận kinh doanh và tài chính.' },
        { en: 'quantify', ipa: '/ˈkwɑːn.t̬ə.faɪ/', vi: 'định lượng thành con số cụ thể', example: 'Can you help me quantify how many analyst hours go into weekly cleanup?', exampleVi: 'Anh chị có thể giúp tôi định lượng xem mỗi tuần mất bao nhiêu giờ chuyên viên để làm sạch dữ liệu không?' },
      ],
      patterns: [
        {
          en: 'When you trace that [friction] back to its [root cause], how would you [quantify] the weekly impact on your team?',
          vi: 'Khi truy ngược [sự trục trặc] đó về [nguyên nhân gốc], anh chị [định lượng] tác động hàng tuần lên đội ngũ như thế nào?',
        },
        {
          en: 'What happens to Q4 margins if the [status quo] remains unchanged for another six months?',
          vi: 'Biên lợi nhuận Quý 4 sẽ ra sao nếu [hiện trạng] này vẫn giữ nguyên thêm sáu tháng nữa?',
        },
      ],
      pronunciation: [
        {
          sound: 'status quo /ˌsteɪ.t̬əs ˈkwoʊ/ · quantify /ˈkwɑːn.t̬ə.faɪ/',
          ipa: '/ˌsteɪ.t̬əs ˈkwoʊ · ˈkwɑːn.t̬ə.faɪ/',
          tip: { vi: 'Trong tiếng Anh Mỹ, "status" đọc /ˈsteɪ.t̬əs/ (STAY-tus), và "quo" đọc /kwoʊ/.', en: 'In US English, say STAY-tus kwoʊ and stress QWAN in QWAN-ti-fy.' },
          example: 'status quo · root cause · quantify',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David (VP Sales)', text: 'Honestly, our forecast accuracy has been off for two quarters, and the team is frustrated.' },
        { speaker: 'B', speakerLabel: 'Minh (Advisor)', text: 'That sounds exhausting. When you look beneath the missed numbers, what is the root cause of that friction?' },
        { speaker: 'A', speakerLabel: 'David (VP Sales)', text: 'Reps update three separate spreadsheets on Friday afternoons, so pipeline stages never match.' },
        { speaker: 'B', speakerLabel: 'Minh (Advisor)', text: 'Got it. If you quantify that lost Friday time plus slipped renewals, what is the status quo costing you this year?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa David và Minh rồi trả lời 3 câu hỏi nhận diện kỹ thuật khai thác nhu cầu.', en: 'Listen to the dialogue between David and Minh and answer the 3 diagnostic quiz questions.' },
      ],
      voicePromptEn: 'If we trace that reporting friction back to its root cause, how would you quantify the cost of the status quo?',
      voicePromptVi: 'Nếu truy ngược sự trục trặc báo cáo đó về nguyên nhân gốc, anh chị định lượng chi phí của việc giữ nguyên hiện trạng thế nào?',
      nextDayTeaser: { vi: 'Ngày 3: Đánh giá ngân sách, quyền quyết định & Tiến độ mua (Qualification)!', en: 'Day 3: Qualifying budget, authority, and procurement timelines!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi khám phá và xác định chiến lược đặt câu hỏi của Minh.', en: 'Listen to the discovery call and identify Minh’s diagnostic approach.' },
        items: [
          {
            id: 'w303d2-q1',
            audioText: 'Reps update three separate spreadsheets on Friday afternoons, so pipeline stages never match.',
            question: { vi: 'Nguyên nhân gốc rễ của việc dự báo doanh số sai lệch là gì?', en: 'What is the root cause of David’s inaccurate forecasts?' },
            options: [
              'Sales reps lack product training',
              'Fragmented manual updates across three separate spreadsheets',
              'Customers are canceling subscriptions early',
              'The finance team refuses to share revenue data',
            ],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên kinh doanh phải cập nhật thủ công vào ba file Excel tách biệt khiến dữ liệu lệch nhau.', en: 'Reps manually update three separate spreadsheets, causing mismatched pipeline stages.' },
          },
          {
            id: 'w303d2-q2',
            audioText: 'If you quantify that lost Friday time plus slipped renewals, what is the status quo costing you this year?',
            question: { vi: 'Mục đích câu hỏi cuối của Minh là gì?', en: 'What is the purpose of Minh’s final question?' },
            options: [
              'To ask for a discount on behalf of David',
              'To help David quantify the business cost of doing nothing',
              'To criticize the sales reps for working slowly',
              'To schedule a technical support ticket',
            ],
            correctIndex: 1,
            explanation: { vi: 'Minh giúp khách hàng tự quy đổi thời gian lãng phí và hợp đồng trễ thành chi phí của hiện trạng.', en: 'Minh guides the buyer to quantify the financial cost of maintaining the status quo.' },
          },
          {
            id: 'w303d2-q3',
            audioText: 'When you look beneath the missed numbers, what is the root cause of that friction?',
            question: { vi: 'Minh phản ứng thế nào ngay khi David than phiền dự báo bị lệch?', en: 'How does Minh respond right after David mentions inaccurate forecasts?' },
            options: [
              'He immediately launches into a software demo',
              'He acknowledges the frustration and probes for the root cause',
              'He sends over a pricing sheet right away',
              'He changes the topic to marketing campaigns',
            ],
            correctIndex: 1,
            explanation: { vi: 'Minh đồng cảm ngắn gọn và đặt câu hỏi đào sâu nguyên nhân gốc thay vì vội chào hàng.', en: 'Minh validates the frustration briefly and probes for the underlying root cause.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'qualification-budget-authority-timeline',
      title: { vi: 'Đánh giá ngân sách, quyền quyết định & Tiến độ', en: 'Qualifying Budget, Authority & Timeline' },
      subtitle: { vi: 'decision-maker, procurement, fiscal, stakeholder', en: 'Navigate enterprise buying committees with tact and clarity' },
      goal: {
        vi: 'Hỏi khéo về quy trình phê duyệt ngân sách, người ra quyết định và lịch trình mua sắm mà không gây cảm giác soi mói.',
        en: 'Ask tactful questions about budget, decision authority, and procurement timelines without sounding pushy.',
      },
      intro: {
        vi: 'Trong B2B, hỏi thẳng "Bạn có tiền mua không?" rất thiếu tinh tế. Ở trình độ C1, bạn đặt câu hỏi theo quy trình tổ chức: năm tài chính (fiscal year), quy trình mua sắm (procurement) và những bên liên quan (stakeholders) cần đồng ký duyệt.',
        en: 'Asking "Do you have the budget?" bluntly kills rapport. At C1, you qualify deals smoothly by referencing fiscal cycles, procurement steps, and the cross-functional stakeholders involved in sign-off.',
      },
      vocab: [
        { en: 'decision-maker', ipa: '/dɪˈsɪʒ.ənˌmeɪ.kɚ/', vi: 'người có thẩm quyền quyết định cuối cùng', example: 'Our champion loves the tool, but the CFO remains the final decision-maker.', exampleVi: 'Người ủng hộ nội bộ rất thích công cụ này, nhưng CFO vẫn là người ra quyết định cuối cùng.' },
        { en: 'procurement', ipa: '/prəˈkjʊr.mənt/', vi: 'bộ phận/quy trình mua sắm & thẩm định nhà cung cấp', example: 'Early engagement with procurement prevents last-minute contract bottlenecks.', exampleVi: 'Làm việc sớm với bộ phận mua sắm giúp tránh tắc nghẽn hợp đồng vào phút chót.' },
        { en: 'fiscal', ipa: '/ˈfɪs.kəl/', vi: 'thuộc về tài chính / năm tài khóa', example: 'Does this initiative fall under this fiscal quarter’s allocated budget?', exampleVi: 'Sáng kiến này có nằm trong ngân sách đã phân bổ của quý tài chính này không?' },
        { en: 'stakeholder', ipa: '/ˈsteɪkˌhoʊl.dɚ/', vi: 'các bên liên quan có ảnh hưởng tới quyết định', example: 'We should invite IT Security as an early stakeholder before the pilot kicks off.', exampleVi: 'Ta nên mời bộ phận An ninh CNTT tham gia sớm với tư cách bên liên quan trước khi chạy thử nghiệm.' },
      ],
      patterns: [
        {
          en: 'So we do not miss your [fiscal] deadline, how does [procurement] typically sequence reviews once the [decision-maker] approves?',
          vi: 'Để không lỡ hạn [năm tài chính] của anh chị, quy trình [mua sắm] thường diễn ra theo trình tự nào sau khi [người quyết định] duyệt?',
        },
        {
          en: 'Beyond your immediate team, which other [stakeholders] will weigh in before final signature?',
          vi: 'Ngoài nhóm trực tiếp của anh chị, còn [những bên liên quan] nào sẽ góp ý trước khi ký kết cuối cùng?',
        },
      ],
      pronunciation: [
        {
          sound: 'procurement /prəˈkjʊr.mənt/ · fiscal /ˈfɪs.kəl/',
          ipa: '/prəˈkjʊr.mənt · ˈfɪs.kəl/',
          tip: { vi: 'Nhấn âm KYUR trong "pro-CURE-ment" và FIS trong "FIS-cal".', en: 'Stress CURE in pro-CURE-ment and FIS in FIS-cal.' },
          example: 'procurement · fiscal · stakeholder',
        },
      ],
      audioLines: [
        'Enterprise deals stall not because buyers dislike your product, but because hidden stakeholders surface late.',
        'Frame qualification around helping the buyer hit their own internal go-live date.',
        'Ask how procurement and legal reviews align with their current fiscal calendar.',
        'Identifying every decision-maker early saves weeks of back-and-forth during closing.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện 1 câu hỏi khéo để biết ai là decision-maker ngoài người đang nói chuyện với bạn.', en: 'Listen and practice one tactful question to uncover additional decision-makers.' },
      ],
      voicePromptEn: 'To keep your fiscal timeline intact, which other stakeholders and procurement steps should we factor in early?',
      voicePromptVi: 'Để giữ đúng tiến độ tài khóa của anh chị, ta nên tính sớm thêm những bên liên quan và bước mua sắm nào?',
      nextDayTeaser: { vi: 'Ngày 4: Thiết kế tuyên bố giá trị may đo theo tác động kinh doanh!', en: 'Day 4: Tailoring your value proposition to business impact!' },
    },
    {
      dayNumber: 4,
      slug: 'tailoring-value-proposition-roi',
      title: { vi: 'Điều chỉnh giải pháp theo giá trị kinh doanh', en: 'Tailoring Value Propositions to Business Impact' },
      subtitle: { vi: 'value proposition, tailor, compelling, benchmark', en: 'Connect features directly to the buyer’s exact metrics' },
      goal: {
        vi: 'Chuyển hóa tính năng sản phẩm thành tuyên bố giá trị may đo riêng theo bài toán và chuẩn ngành của khách hàng.',
        en: 'Translate product capabilities into a tailored value proposition anchored in buyer metrics and benchmarks.',
      },
      intro: {
        vi: 'Sau khi khám phá xong nhu cầu, đừng đọc bản giới thiệu rập khuôn cho mọi khách hàng. Hãy may đo (tailor) tuyên bố giá trị dựa đúng trên ba điểm đau vừa nghe, đối chiếu với chuẩn ngành (benchmark) để tạo lập luận thuyết phục (compelling).',
        en: 'After discovery, never deliver a generic pitch. Tailor your value proposition directly to the three priorities the buyer just shared, backed by credible industry benchmarks.',
      },
      vocab: [
        { en: 'value proposition', ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/', vi: 'tuyên bố giá trị cốt lõi mang lại cho khách hàng', example: 'Our value proposition centers on cutting onboarding cycles in half rather than adding dashboards.', exampleVi: 'Tuyên bố giá trị của chúng tôi tập trung vào việc giảm một nửa chu kỳ tiếp nhận khách thay vì thêm bảng biểu.' },
        { en: 'tailor', ipa: '/ˈteɪ.lɚ/', vi: 'may đo, tùy chỉnh cho khớp với từng đối tượng', example: 'We tailor the rollout sequence to match each plant’s shift schedule.', exampleVi: 'Chúng tôi tùy chỉnh trình tự triển khai để khớp với lịch ca làm việc của từng nhà máy.' },
        { en: 'compelling', ipa: '/kəmˈpel.ɪŋ/', vi: 'đầy sức thuyết phục, khó có thể bỏ qua', example: 'Linking compliance savings directly to headcount avoided makes a compelling CFO case.', exampleVi: 'Gắn kết khoản tiết kiệm tuân thủ trực tiếp với số nhân sự không phải tuyển thêm tạo nên lập luận thuyết phục với CFO.' },
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'chỉ số chuẩn đối chiếu trong ngành', example: 'Top-quartile distributors hit ninety-eight percent order accuracy against industry benchmarks.', exampleVi: 'Các nhà phân phối nhóm đầu đạt độ chính xác đơn hàng chín mươi tám phần trăm so với chuẩn ngành.' },
      ],
      patterns: [
        {
          en: 'Given what you shared about [manual audits], our [value proposition] is [tailored] to lift your team toward the top [benchmark].',
          vi: 'Dựa trên những gì anh chị chia sẻ về [kiểm tra thủ công], [giá trị cốt lõi] của chúng tôi được [may đo] để đưa đội ngũ tiệm cận [chuẩn ngành] nhóm đầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'proposition /ˌprɑː.pəˈzɪʃ.ən/ · compelling /kəmˈpel.ɪŋ/',
          ipa: '/ˌprɑː.pəˈzɪʃ.ən · kəmˈpel.ɪŋ/',
          tip: { vi: 'Nhấn âm ZISH trong "pro-po-SI-tion" và PEL trong "com-PEL-ling".', en: 'Stress ZISH in pro-po-SI-tion and PEL in com-PEL-ling.' },
          example: 'value proposition · compelling · benchmark',
        },
      ],
      audioLines: [
        'Features explain what your tool does; a value proposition explains what the buyer gains.',
        'Echo the exact words the customer used during discovery so your pitch feels genuinely tailored.',
        'Pairing their internal baseline with an external industry benchmark creates urgency without pressure.',
        'That combination gives your champion a compelling business case to share upstairs.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và ghép 1 câu kết nối điểm đau của khách với chuẩn ngành benchmark.', en: 'Listen and craft one sentence connecting a client’s pain point to an industry benchmark.' },
      ],
      voicePromptEn: 'Because your team loses twelve hours a week on manual handoffs, our tailored value proposition puts you ahead of the industry benchmark.',
      voicePromptVi: 'Vì đội ngũ của anh chị mất mười hai giờ mỗi tuần cho việc bàn giao thủ công, giá trị may đo của chúng tôi giúp anh chị vượt chuẩn ngành.',
      nextDayTeaser: { vi: 'Ngày 5: Xử lý từ chối về giá & Tâm lý ngại thay đổi!', en: 'Day 5: Handling price and status-quo objections!' },
    },
    {
      dayNumber: 5,
      slug: 'handling-price-status-quo-objections',
      title: { vi: 'Xử lý từ chối về giá & Tâm lý ngại thay đổi', en: 'Handling Price & Status-Quo Objections' },
      subtitle: { vi: 'objection, reframe, total cost of ownership, defer', en: 'Acknowledge concerns calmly and pivot back to total value' },
      goal: {
        vi: 'Đón nhận lời từ chối mà không đối đầu, tái định khung (reframe) cuộc trò chuyện về tổng chi phí sở hữu (TCO).',
        en: 'Welcome objections calmly and reframe price pushback around total cost of ownership.',
      },
      intro: {
        vi: 'Khi khách hàng nói "Giá hơi cao" hoặc "Chúng tôi muốn hoãn sang năm sau", người bán thiếu kinh nghiệm lập tức giảm giá. Chuyên gia C1 hiểu rằng lời từ chối (objection) thường là dấu hiệu cần tái định khung (reframe) giá trị và chỉ ra tổng chi phí sở hữu (total cost of ownership).',
        en: 'When buyers say "It is too expensive" or "Let us defer this until next year," amateurs rush to discount. C1 sellers treat objections as cues to reframe value around total cost of ownership.',
      },
      vocab: [
        { en: 'objection', ipa: '/əbˈdʒek.ʃən/', vi: 'lời phản đối, băn khoăn cản trở quyết định', example: 'Treat every pricing objection as a request for clearer ROI justification.', exampleVi: 'Hãy xem mọi băn khoăn về giá là một yêu cầu làm rõ hơn cơ sở hoàn vốn.' },
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'tái định khung, đổi góc nhìn vấn đề', example: 'She deftly reframed the license fee against three months of prevented overtime.', exampleVi: 'Cô ấy khéo léo đổi góc nhìn chi phí bản quyền sang ba tháng làm thêm giờ được tiết kiệm.' },
        { en: 'total cost of ownership', ipa: '/ˌtoʊ.t̬əl kɔːst əv ˈoʊ.nɚ.ʃɪp/', vi: 'tổng chi phí sở hữu (gồm cả bảo trì, đào tạo, ẩn phí)', example: 'While our license looks higher upfront, our total cost of ownership is twenty percent lower.', exampleVi: 'Dù phí bản quyền ban đầu nhìn cao hơn, tổng chi phí sở hữu của chúng tôi lại thấp hơn hai mươi phần trăm.' },
        { en: 'defer', ipa: '/dɪˈfɜːr/', vi: 'trì hoãn, dời lại sang thời điểm sau', example: 'If we defer automation until next fiscal year, error rates will keep compounding.', exampleVi: 'Nếu ta dời tự động hóa sang năm tài khóa tới, tỷ lệ sai sót sẽ tiếp tục cộng dồn.' },
      ],
      patterns: [
        {
          en: 'I hear that [objection] often—if we [reframe] it around [total cost of ownership], maintenance alone offsets the gap.',
          vi: 'Tôi hay nghe [băn khoăn] này—nếu ta [đổi góc nhìn] sang [tổng chi phí sở hữu], riêng chi phí bảo trì đã bù đắp phần chênh lệch.',
        },
        {
          en: 'Before we [defer] until Q1, what is the cost of carrying those manual workarounds for six more months?',
          vi: 'Trước khi [dời] sang Quý 1, chi phí phải gánh các thao tác thủ công đó thêm sáu tháng nữa là bao nhiêu?',
        },
      ],
      pronunciation: [
        {
          sound: 'objection /əbˈdʒek.ʃən/ · defer /dɪˈfɜːr/',
          ipa: '/əbˈdʒek.ʃən · dɪˈfɜːr/',
          tip: { vi: 'Nhấn âm JEK trong "ob-JEC-tion" và FER trong "de-FER".', en: 'Stress JEC in ob-JEC-tion and FER in de-FER.' },
          example: 'objection · reframe · defer',
        },
      ],
      audioLines: [
        'Never argue with an objection; validate the buyer’s logic first so their guard drops.',
        'When price comes up, reframe the conversation from sticker price to total cost of ownership.',
        'If a prospect asks to defer, calmly calculate what waiting another two quarters actually costs.',
        'Discounting without a trade-off erodes credibility; anchoring in measurable value preserves both margin and trust.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thực hành đáp lại câu "Đối thủ của bạn rẻ hơn 20%" bằng khung TCO.', en: 'Listen and practice responding to "Your competitor is 20% cheaper" using TCO.' },
      ],
      voicePromptEn: 'That price objection makes sense; when we reframe around total cost of ownership, our option actually saves eighteen percent over two years.',
      voicePromptVi: 'Băn khoăn về giá đó rất hợp lý; khi nhìn theo tổng chi phí sở hữu, giải pháp của chúng tôi thực tế giúp tiết kiệm 18% trong hai năm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý tình huống khám phá & từ chối B2B!', en: 'Day 6: Speed Drill on B2B discovery & objections!' },
    },
    {
      dayNumber: 6,
      slug: 'week303-speed-drill',
      title: { vi: 'Phản xạ nhanh: Khai thác nhu cầu & Xử lý từ chối B2B', en: 'Speed Drill: B2B Discovery & Objection Handling' },
      subtitle: { vi: 'uncover, leverage, pilot program, next steps', en: 'Respond to buyers smoothly in 8 seconds' },
      goal: {
        vi: 'Phản xạ nhanh trong 8 giây trước các tình huống bán hàng B2B thực tế với phong thái tư vấn chuyên nghiệp.',
        en: 'Respond smoothly within 8 seconds to live B2B buyer questions and objections.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 303! Khách hàng doanh nghiệp đánh giá rất cao sự điềm tĩnh và câu hỏi sắc bén. Hãy phản hồi gọn gàng trong 8 giây cho mỗi tình huống.',
        en: 'Time for Week 303 Speed Drill! Enterprise buyers respect calm, incisive replies. Deliver each answer cleanly within 8 seconds.',
      },
      vocab: [
        { en: 'uncover', ipa: '/ʌnˈkʌv.ɚ/', vi: 'khai mở, phát hiện ra điều ẩn sâu', example: 'Good discovery questions uncover operational bottlenecks the buyer had normalized.', exampleVi: 'Câu hỏi khám phá hay giúp phát hiện ra các điểm nghẽn mà khách hàng vốn đã xem là bình thường.' },
        { en: 'leverage', ipa: '/ˈlev.ɚ.ɪdʒ/', vi: 'tận dụng đòn bẩy, khai thác lợi thế', example: 'We can leverage existing ERP connectors so deployment takes days instead of months.', exampleVi: 'Chúng tôi có thể tận dụng bộ kết nối ERP sẵn có để triển khai trong vài ngày thay vì vài tháng.' },
        { en: 'pilot program', ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/', vi: 'chương trình chạy thử nghiệm có giới hạn', example: 'A thirty-day pilot program lowers perceived risk for skeptical department heads.', exampleVi: 'Chương trình thử nghiệm ba mươi ngày giúp giảm rủi ro cảm nhận cho các trưởng bộ phận còn hoài nghi.' },
        { en: 'next steps', ipa: '/nekst steps/', vi: 'các bước tiếp theo đã thống nhất', example: 'Never leave a discovery call without locking in concrete, calendar-booked next steps.', exampleVi: 'Đừng bao giờ rời cuộc gọi khám phá mà chưa chốt lịch cụ thể cho các bước tiếp theo.' },
      ],
      patterns: [
        {
          en: 'To [uncover] the fastest win, we can [leverage] a low-risk [pilot program] and agree on [next steps] today.',
          vi: 'Để [khai mở] kết quả nhanh nhất, ta có thể [tận dụng] [chương trình thử nghiệm] rủi ro thấp và chốt [các bước tiếp theo] hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'leverage /ˈlev.ɚ.ɪdʒ/ · uncover /ʌnˈkʌv.ɚ/',
          ipa: '/ˈlev.ɚ.ɪdʒ · ʌnˈkʌv.ɚ/',
          tip: { vi: 'Trong tiếng Anh Mỹ, "leverage" thường đọc /ˈlev.ɚ.ɪdʒ/ (LEV-er-ij), nhấn âm đầu.', en: 'In US English, pronounce "leverage" as LEV-er-ij with primary stress on LEV.' },
          example: 'leverage · uncover · pilot program',
        },
      ],
      audioLines: [
        'Every discovery call should uncover at least one quantified cost of inaction.',
        'Leverage industry benchmarks to turn vague interest into concrete executive urgency.',
        'When a full rollout feels too heavy, propose a bounded pilot program with clear success criteria.',
        'Always close the final two minutes by confirming mutual next steps on the calendar.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây với giọng điệu tư vấn tự tin.', en: 'Complete all 3 Speed Drill prompts in 8 seconds using a consultative tone.' },
      ],
      voicePromptEn: 'If we uncover the root bottleneck today, we can leverage a thirty-day pilot program and lock in clear next steps.',
      voicePromptVi: 'Nếu hôm nay ta tìm ra nút thắt gốc rễ, ta có thể tận dụng chương trình thử nghiệm 30 ngày và chốt các bước tiếp theo rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai cuộc gọi khám phá B2B cùng Phó Chủ tịch Vận hành!', en: 'Day 7: Role-play a B2B discovery call with a VP of Operations!' },
      speedDrill: [
        {
          id: 'w303-sd1',
          promptEn: 'A prospect starts the call by saying, "Just show me your pricing slide right away." How do you steer back to discovery?',
          promptVi: 'Khách hàng mở đầu: "Chiếu thẳng slide bảng giá cho tôi xem luôn đi." Bạn lái lại về phần khám phá thế nào?',
          sampleAnswerEn: 'Happy to cover pricing shortly—first, let me ask two quick questions about your volume so the numbers actually fit your scope.',
          sampleAnswerVi: 'Rất sẵn lòng nói về giá ngay sau đây—trước tiên cho tôi hỏi nhanh hai câu về quy mô để con số khớp đúng phạm vi bên anh chị.',
          targetSeconds: 8,
        },
        {
          id: 'w303-sd2',
          promptEn: 'The buyer says, "We want to wait until next year to look at new software." Respond without sounding pushy.',
          promptVi: 'Khách nói: "Chúng tôi muốn đợi sang năm sau mới xem xét phần mềm mới." Hãy đáp lại khéo léo.',
          sampleAnswerEn: 'Understood—before deferring, have you quantified how much manual rework is costing your team each quarter right now?',
          sampleAnswerVi: 'Tôi hiểu—trước khi dời sang năm sau, bên anh chị đã định lượng xem việc làm lại thủ công đang tốn bao nhiêu mỗi quý chưa?',
          targetSeconds: 8,
        },
        {
          id: 'w303-sd3',
          promptEn: 'Only two minutes remain on the call and the buyer seems interested. Lock in the close.',
          promptVi: 'Chỉ còn hai phút cuối cuộc gọi và khách tỏ ra quan tâm. Hãy chốt bước tiếp theo.',
          sampleAnswerEn: 'Great—let us book a thirty-minute technical review with your IT stakeholder on Thursday to scope a low-risk pilot program.',
          sampleAnswerVi: 'Tuyệt vời—hãy đặt lịch 30 phút rà soát kỹ thuật cùng đại diện CNTT bên anh vào thứ Năm để khoanh vùng thử nghiệm rủi ro thấp nhé.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week303-roleplay',
      title: { vi: 'Nhập vai: Cuộc gọi khám phá B2B với Giám đốc Vận hành', en: 'Role-Play: B2B Discovery Call with a VP of Operations' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Phó Chủ tịch Vận hành Daniel', en: '6-turn discovery conversation with VP of Ops Daniel' },
      goal: {
        vi: 'Điều phối trọn vẹn cuộc gọi khám phá B2B: đặt agenda, tìm nguyên nhân gốc, định lượng tác động và chốt lộ trình hành động.',
        en: 'Lead an end-to-end B2B discovery call: set agenda, diagnose root cause, handle price pushback, and align on next steps.',
      },
      intro: {
        vi: 'Bạn đang chủ trì cuộc gọi khám phá 30 phút với Daniel Cho, VP Vận hành của một chuỗi phân phối khu vực. Hãy lắng nghe tín hiệu, đào sâu nguyên nhân gốc và chuyển hóa thành bước tiếp theo cụ thể.',
        en: 'You are leading a 30-minute discovery call with Daniel Cho, VP of Operations at a regional distribution firm. Probe beneath surface symptoms, handle his budget concern, and lock in a mutual action plan.',
      },
      vocab: [
        { en: 'scope', ipa: '/skoʊp/', vi: 'phạm vi triển khai / khoanh vùng yêu cầu', example: 'We kept the Phase One scope limited to two regional hubs for speed.', exampleVi: 'Chúng tôi giữ phạm vi Giai đoạn Một giới hạn ở hai trung tâm khu vực để đảm bảo tốc độ.' },
        { en: 'onboarding', ipa: '/ˈɑːnˌbɔːr.dɪŋ/', vi: 'quy trình tiếp nhận & hướng dẫn triển khai ban đầu', example: 'Dedicated onboarding ensures warehouse leads adopt the workflow inside two weeks.', exampleVi: 'Quy trình hướng dẫn chuyên biệt giúp các trưởng kho làm quen quy trình chỉ trong hai tuần.' },
        { en: 'mutual action plan', ipa: '/ˈmjuː.tʃu.əl ˈæk.ʃən plæn/', vi: 'kế hoạch hành động song phương (hai bên cùng cam kết mốc)', example: 'Sharing a mutual action plan keeps both legal teams aligned on the target launch date.', exampleVi: 'Chia sẻ kế hoạch hành động song phương giúp pháp chế hai bên bám sát ngày ra mắt mục tiêu.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'đẩy lên cấp cao hơn xử lý khi cần', example: 'Any data discrepancy is automatically flagged so supervisors can escalate immediately.', exampleVi: 'Mọi sai lệch dữ liệu được gắn cờ tự động để quản lý có thể báo cáo lên cấp trên ngay lập tức.' },
      ],
      patterns: [
        {
          en: 'To keep the [scope] tight, let us build a [mutual action plan] covering [onboarding] and security sign-off.',
          vi: 'Để giữ [phạm vi] gọn gàng, hãy lập một [kế hoạch hành động song phương] gồm cả [hướng dẫn triển khai] và duyệt bảo mật.',
        },
      ],
      pronunciation: [
        {
          sound: 'mutual /ˈmjuː.tʃu.əl/ · escalate /ˈes.kə.leɪt/',
          ipa: '/ˈmjuː.tʃu.əl · ˈes.kə.leɪt/',
          tip: { vi: 'Nhấn âm MYU trong "MU-tu-al" (/tʃu/) và ES trong "ES-ca-late".', en: 'Stress MYU in MU-tu-al and ES in ES-ca-late.' },
          example: 'mutual action plan · scope · escalate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Daniel (VP of Ops)', text: 'Thanks for jumping on. We have twenty minutes—what exactly does your platform do?' },
        { speaker: 'B', speakerLabel: 'You (Account Advisor)', text: 'Happy to share that—first, could I ask what operational pain point made this call a priority this quarter?' },
        { speaker: 'A', speakerLabel: 'Daniel (VP of Ops)', text: 'Warehouse dispatch errors keep slipping into billing, and fixing them takes twelve hours a week.' },
        { speaker: 'B', speakerLabel: 'You (Account Advisor)', text: 'When you trace that friction to its root cause, is it manual handoffs or disconnected systems?' },
        { speaker: 'A', speakerLabel: 'Daniel (VP of Ops)', text: 'Manual handoffs—though frankly, we are worried new software costs too much upfront.' },
        { speaker: 'B', speakerLabel: 'You (Account Advisor)', text: 'Fair concern. If we reframe around total cost of ownership, would a scoped pilot with a mutual action plan make sense to test next Thursday?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt nhập vai cùng Daniel và tự chấm điểm kỹ năng bán hàng tư vấn B2B.', en: 'Complete the 6-turn discovery role-play with Daniel and self-assess your consultative skills.' },
      ],
      voicePromptEn: 'If we align on a focused pilot scope and a mutual action plan, your onboarding can stay completely risk-free.',
      voicePromptVi: 'Nếu ta thống nhất phạm vi thử nghiệm tập trung và kế hoạch hành động song phương, quá trình triển khai ban đầu sẽ hoàn toàn an toàn.',
      nextDayTeaser: { vi: 'Tuần 304: Quản trị thay đổi & Thuyết phục tổ chức (Stakeholder Buy-In)!', en: 'Week 304: Change Management & Stakeholder Buy-In!' },
      rolePlay: {
        scenario: {
          vi: 'Cuộc gọi khám phá B2B với Daniel Cho (VP Vận hành) đang gặp lỗi sai lệch giữa kho và thanh toán.',
          en: 'B2B Discovery Call with VP of Operations Daniel Cho regarding warehouse-to-billing friction.',
        },
        partnerName: 'Daniel Cho (VP of Operations)',
        learnerRole: 'Cố vấn Giải pháp B2B (Enterprise Account Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for making time. Before you pull up a deck, we only have twenty minutes—why should we look at another operations tool?',
            vi: 'Cảm ơn đã thu xếp thời gian. Trước khi bạn mở slide, ta chỉ có hai mươi phút—vì sao chúng tôi nên xem thêm một công cụ vận hành nữa?',
          },
          {
            speaker: 'learner',
            en: 'Totally fair, Daniel. Let us skip the slides—what specific operational pain point put workflow efficiency on your agenda this quarter?',
            vi: 'Hoàn toàn hợp lý, anh Daniel. Ta bỏ qua slide nhé—điểm đau vận hành cụ thể nào đã đưa hiệu suất quy trình vào ưu tiên quý này của anh?',
            hint: { vi: 'Bỏ qua slide, hỏi về "pain point" và "agenda".', en: 'Skip slides and probe for the buyer’s pain point and agenda.' },
          },
          {
            speaker: 'partner',
            en: 'Honestly, dispatch mismatches between our hubs and finance force my supervisors to spend twelve hours a week cleaning spreadsheets.',
            vi: 'Thật lòng thì sự lệch số liệu điều phối giữa các kho và tài chính khiến quản lý của tôi mất mười hai giờ mỗi tuần để dọn bảng tính.',
          },
          {
            speaker: 'learner',
            en: 'That sounds costly. Beyond lost hours, what is the root cause of that friction, and how does the status quo affect client billing disputes?',
            vi: 'Nghe thật tốn kém. Ngoài số giờ mất đi, nguyên nhân gốc của ma sát đó là gì, và hiện trạng này ảnh hưởng sao tới tranh chấp hóa đơn với khách?',
            hint: { vi: 'Dùng "root cause", "friction", và "status quo".', en: 'Probe with root cause, friction, and status quo.' },
          },
          {
            speaker: 'partner',
            en: 'Manual CSV exports—and disputes delay cash collection by ten days. Still, our CFO pushes back on high upfront software fees.',
            vi: 'Do xuất file CSV thủ công—và tranh chấp làm chậm thu tiền tới mười ngày. Dù vậy, CFO bên tôi hay phản đối phí phần mềm trả trước cao.',
          },
          {
            speaker: 'learner',
            en: 'That objection makes sense. When we reframe around total cost of ownership, recovering ten days of cash flow offsets the fee—shall we outline a thirty-day pilot scope and mutual action plan with your CFO next week?',
            vi: 'Băn khoăn đó rất hợp lý. Khi nhìn theo tổng chi phí sở hữu, việc thu hồi dòng tiền sớm 10 ngày đã bù đắp chi phí—tuần tới ta cùng phác thảo phạm vi thử nghiệm 30 ngày và kế hoạch hành động song phương với CFO nhé?',
            hint: { vi: 'Dùng "objection", "reframe", "total cost of ownership", "pilot scope", và "mutual action plan".', en: 'Reframe on TCO and propose a pilot scope plus mutual action plan.' },
          },
        ],
      },
      rubricCriteria: [
        { id: 'w303-c1', label: { vi: 'Đặt câu hỏi khám phá sâu', en: 'Diagnostic Discovery Questions' }, description: { vi: 'Không vội chào hàng mà đào sâu root cause, friction và định lượng tác động.', en: 'Resisted premature pitching; uncovered root cause and quantified impact.' }, maxPoints: 5 },
        { id: 'w303-c2', label: { vi: 'Xử lý từ chối & TCO', en: 'TCO Objection Reframing' }, description: { vi: 'Tái định khung phản đối về giá sang tổng chi phí sở hữu và dòng tiền.', en: 'Reframed price pushback around TCO and cash-flow impact smoothly.' }, maxPoints: 5 },
        { id: 'w303-c3', label: { vi: 'Chốt bước tiếp theo rõ ràng', en: 'Mutual Action Plan Close' }, description: { vi: 'Đề xuất gọn gàng phạm vi thử nghiệm và sự tham gia của các bên liên quan.', en: 'Proposed concrete pilot scope and stakeholder next steps.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_304 = buildWeekLessons({
  weekNumber: 304,
  level: 'Level B2→C1',
  weekTitleVi: 'Quản trị thay đổi & Thuyết phục tổ chức',
  weekTitleEn: 'Change Management & Stakeholder Buy-In',
  days: [
    {
      dayNumber: 1,
      slug: 'articulating-case-for-change',
      title: { vi: 'Trình bày lý do cấp bách của sự thay đổi', en: 'Articulating the Case for Change' },
      subtitle: { vi: 'imperative, inertia, catalyst, transformative', en: 'Frame why standing still is riskier than evolving' },
      goal: {
        vi: 'Xây dựng lập luận chiến lược giải thích vì sao tổ chức bắt buộc phải thay đổi ngay bây giờ thay vì giữ quán tính cũ.',
        en: 'Articulate a compelling strategic case showing why organizational inertia is riskier than change.',
      },
      intro: {
        vi: 'Mọi sáng kiến chuyển đổi đều vấp phải quán tính tổ chức (organizational inertia) nếu mọi người nghĩ "Mọi thứ vẫn đang ổn mà". Tuần 304 giúp bạn truyền đạt tính cấp thiết (imperative) một cách thuyết phục, không gây hoảng loạn nhưng đủ sức lay chuyển.',
        en: 'Every transformation hits organizational inertia when teams think "Things work fine as they are." Week 304 trains you to frame the strategic imperative for change clearly—without creating panic.',
      },
      vocab: [
        { en: 'imperative', ipa: '/ɪmˈper.ə.t̬ɪv/', vi: 'điều cấp thiết bắt buộc phải làm', example: 'Modernizing our data architecture is no longer optional; it is a competitive imperative.', exampleVi: 'Hiện đại hóa kiến trúc dữ liệu không còn là lựa chọn phụ; đó là yêu cầu sống còn về cạnh tranh.' },
        { en: 'inertia', ipa: '/ɪnˈɜːr.ʃə/', vi: 'sức ì, quán tính ngại thay đổi', example: 'Institutional inertia often blocks promising automation projects long before budget does.', exampleVi: 'Sức ì tổ chức thường cản trở các dự án tự động hóa đầy hứa hẹn trước cả vấn đề ngân sách.' },
        { en: 'catalyst', ipa: '/ˈkæt̬.əl.ɪst/', vi: 'chất xúc tác, động lực thúc đẩy thay đổi', example: 'The new compliance regulation served as a catalyst for unifying our regional workflows.', exampleVi: 'Quy định tuân thủ mới đóng vai trò chất xúc tác để hợp nhất quy trình khu vực.' },
        { en: 'transformative', ipa: '/trænsˈfɔːr.mə.t̬ɪv/', vi: 'mang tính chuyển đổi sâu sắc', example: 'We are aiming for transformative workflow simplification rather than cosmetic tweaks.', exampleVi: 'Chúng tôi hướng tới việc đơn giản hóa quy trình mang tính chuyển đổi thay vì chỉnh sửa bề nổi.' },
      ],
      patterns: [
        {
          en: 'Overcoming [inertia] is a strategic [imperative]—standing still carries far greater risk than a [transformative] shift.',
          vi: 'Vượt qua [sức ì] là một [điều cấp thiết] chiến lược—đứng yên mang lại rủi ro lớn hơn nhiều so với bước chuyển [mang tính chuyển đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'inertia /ɪnˈɜːr.ʃə/ · catalyst /ˈkæt̬.əl.ɪst/',
          ipa: '/ɪnˈɜːr.ʃə · ˈkæt̬.əl.ɪst/',
          tip: { vi: 'Nhấn âm NER trong "in-ER-tia" (/ʃə/) và CAT trong "CAT-a-lyst".', en: 'Stress NER in in-ER-tia (/ʃə/) and CAT in CAT-a-lyst.' },
          example: 'inertia · imperative · catalyst',
        },
      ],
      audioLines: [
        'People rarely resist change simply out of stubbornness; they resist unclear purpose.',
        'To overcome organizational inertia, contrast the hidden risks of inaction against the rewards of evolving.',
        'Point to a concrete external catalyst—such as shifting customer expectations or compliance rules.',
        'When teams grasp the strategic imperative, a transformative plan feels purposeful rather than imposed.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nói 2 câu nêu lý do vì sao giữ nguyên cách làm cũ lại rủi ro hơn đổi mới.', en: 'Listen and state in 2 sentences why maintaining old habits carries more risk than evolving.' },
      ],
      voicePromptEn: 'Overcoming institutional inertia is a strategic imperative, and this regulatory shift is our catalyst for transformative change.',
      voicePromptVi: 'Vượt qua sức ì tổ chức là yêu cầu cấp thiết mang tính chiến lược, và sự thay đổi quy định này là chất xúc tác cho chuyển đổi sâu sắc.',
      nextDayTeaser: { vi: 'Ngày 2: Lắng nghe phản kháng ngầm & Bắt mạch nỗi lo các phòng ban!', en: 'Day 2: Listening for hidden resistance & department concerns!' },
    },
    {
      dayNumber: 2,
      slug: 'listening-hidden-resistance-concerns',
      title: { vi: 'Lắng nghe phản kháng ngầm & Nỗi lo của các phòng ban', en: 'Listening for Hidden Resistance & Concerns' },
      subtitle: { vi: 'resistance, skepticism, vested interest, acknowledge', en: 'Read polite hesitation and surface unspoken fears constructively' },
      goal: {
        vi: 'Nhận diện sự hoài nghi ẩn sau lời đồng ý xã giao và công nhận mối bận tâm thật của từng nhóm lợi ích.',
        en: 'Decode polite skepticism and acknowledge stakeholders’ unspoken concerns constructively.',
      },
      intro: {
        vi: 'Trong tổ chức lớn, ít ai nói thẳng "Tôi phản đối dự án này." Thay vào đó họ nói "Để nhóm tôi xem xét thêm" hoặc im lặng. Hôm nay bạn luyện tai nghe nhận diện sự phản kháng ngầm (resistance) và lợi ích gắn liền (vested interest) để tháo gỡ tận gốc.',
        en: 'In large organizations, few people say "I oppose this project" out loud. Instead, resistance hides behind polite delays. Today you practice spotting skepticism and vested interests so you can address them openly.',
      },
      vocab: [
        { en: 'resistance', ipa: '/rɪˈzɪs.təns/', vi: 'sự phản kháng, chống đối thay đổi', example: 'Early resistance usually signals fear of lost autonomy or unclear workload expectations.', exampleVi: 'Sự phản kháng ban đầu thường báo hiệu nỗi lo mất quyền tự chủ hoặc khối lượng việc chưa rõ ràng.' },
        { en: 'skepticism', ipa: '/ˈskep.tə.sɪ.zəm/', vi: 'thái độ hoài nghi, dè dặt', example: 'Healthy skepticism from veteran managers helped us spot three migration edge cases.', exampleVi: 'Sự hoài nghi lành mạnh từ các quản lý kỳ cựu giúp chúng tôi phát hiện ba tình huống ngoại lệ khi chuyển đổi.' },
        { en: 'vested interest', ipa: '/ˌves.tɪd ˈɪn.trəst/', vi: 'lợi ích riêng gắn liền với hiện trạng', example: 'Regional leads had a vested interest in preserving local reporting autonomy.', exampleVi: 'Các trưởng khu vực có lợi ích gắn liền với việc giữ quyền tự chủ báo cáo tại địa phương.' },
        { en: 'acknowledge', ipa: '/əkˈnɑː.lɪdʒ/', vi: 'công nhận, thấu hiểu công khai', example: 'Before pitching benefits, acknowledge the short-term learning curve teams will face.', exampleVi: 'Trước khi nói về lợi ích, hãy công nhận đường cong học hỏi ngắn hạn mà các nhóm sẽ trải qua.' },
      ],
      patterns: [
        {
          en: 'I want to [acknowledge] your [skepticism] upfront—it makes sense given your team’s [vested interest] in uptime.',
          vi: 'Tôi muốn [công nhận] thẳng thắn [sự hoài nghi] của anh chị—điều đó dễ hiểu vì đội ngũ có [lợi ích gắn liền] với độ ổn định hệ thống.',
        },
      ],
      pronunciation: [
        {
          sound: 'skepticism /ˈskep.tə.sɪ.zəm/ · acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/ˈskep.tə.sɪ.zəm · əkˈnɑː.lɪdʒ/',
          tip: { vi: 'Nhấn âm SKEP trong "SKEP-ti-cism" và NOL trong "ac-KNOW-ledge" (/k/ ở "kn" đọc cùng âm đầu: ak-NOL-ij).', en: 'Stress SKEP in SKEP-ti-cism and NOL in ac-KNOW-ledge.' },
          example: 'skepticism · resistance · acknowledge',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah (Change Lead)', text: 'Raj, your operations leads seemed quiet when we previewed the unified ticketing workflow. What is their honest take?' },
        { speaker: 'B', speakerLabel: 'Raj (Regional Director)', text: 'To be candid, there is quiet resistance. They have a vested interest in keeping direct control over urgent client escalations.' },
        { speaker: 'A', speakerLabel: 'Hannah (Change Lead)', text: 'That skepticism makes complete sense—I should have acknowledged escalation speed upfront instead of focusing solely on standardization.' },
        { speaker: 'B', speakerLabel: 'Raj (Regional Director)', text: 'If you preserve local override authority for tier-one accounts, most of their concern disappears.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Hannah và Raj rồi hoàn thành bài nghe hiểu 3 câu.', en: 'Listen to Hannah and Raj and complete the 3-item comprehension quiz.' },
      ],
      voicePromptEn: 'I acknowledge your team’s skepticism—preserving local control over urgent escalations addresses that resistance directly.',
      voicePromptVi: 'Tôi công nhận sự hoài nghi của đội ngũ anh—giữ quyền kiểm soát tại chỗ với các sự cố khẩn cấp sẽ giải quyết trực tiếp sự phản kháng đó.',
      nextDayTeaser: { vi: 'Ngày 3: Xây dựng liên minh & Thuyết phục đồng thuận liên phòng ban!', en: 'Day 3: Building coalitions & securing cross-functional buy-in!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi về quản trị thay đổi và chọn đáp án đúng.', en: 'Listen to the change-management exchange and choose the right answer.' },
        items: [
          {
            id: 'w304d2-q1',
            audioText: 'They have a vested interest in keeping direct control over urgent client escalations.',
            question: { vi: 'Vì sao nhóm vận hành của Raj phản kháng ngầm với quy trình mới?', en: 'Why are Raj’s operations leads quietly resisting the new workflow?' },
            options: [
              'They dislike using cloud software tools',
              'They want to retain direct control over urgent client escalations',
              'They were not invited to the annual company retreat',
              'They requested higher overtime pay',
            ],
            correctIndex: 1,
            explanation: { vi: 'Họ lo ngại mất quyền kiểm soát trực tiếp khi xử lý các sự cố khẩn cấp của khách hàng.', en: 'They have a vested interest in retaining direct control over urgent escalations.' },
          },
          {
            id: 'w304d2-q2',
            audioText: 'I should have acknowledged escalation speed upfront instead of focusing solely on standardization.',
            question: { vi: 'Hannah nhận ra mình đã thiếu sót điều gì trong buổi giới thiệu trước đó?', en: 'What does Hannah realize she overlooked in the earlier preview?' },
            options: [
              'Sending calendar invites on time',
              'Acknowledging escalation speed upfront alongside standardization',
              'Preparing printed handouts for the room',
              'Testing the projector before speaking',
            ],
            correctIndex: 1,
            explanation: { vi: 'Cô nhận ra lẽ ra phải công nhận tầm quan trọng của tốc độ xử lý khẩn cấp ngay từ đầu.', en: 'She realizes she should have acknowledged escalation speed upfront.' },
          },
          {
            id: 'w304d2-q3',
            audioText: 'If you preserve local override authority for tier-one accounts, most of their concern disappears.',
            question: { vi: 'Giải pháp dung hòa nào được Raj đề xuất để giải tỏa lo ngại?', en: 'What compromise does Raj suggest to ease their concern?' },
            options: [
              'Delaying the launch by twelve months',
              'Preserving local override authority for top-tier clients',
              'Outsourcing urgent tickets to a call center',
              'Removing reporting requirements completely',
            ],
            correctIndex: 1,
            explanation: { vi: 'Giữ quyền can thiệp trực tiếp tại địa phương cho nhóm khách hàng hạng nhất sẽ tháo gỡ phần lớn lo ngại.', en: 'Keeping local override authority for tier-one accounts removes most of their concern.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'securing-cross-functional-buy-in',
      title: { vi: 'Thuyết phục đồng thuận liên phòng ban', en: 'Securing Cross-Functional Buy-In' },
      subtitle: { vi: 'buy-in, cross-functional, coalition, consensus', en: 'Build early coalitions before formal steering-committee votes' },
      goal: {
        vi: 'Vận động sự ủng hộ (buy-in) từ nhiều phòng ban trước cuộc họp chốt để đạt đồng thuận bền vững.',
        en: 'Build cross-functional coalitions ahead of formal reviews to secure durable consensus.',
      },
      intro: {
        vi: 'Thuyết phục tổ chức không diễn ra trong một cuộc họp chung lớn—nó được quyết định qua các buổi trao đổi 1-1 trước giờ họp để tạo liên minh ủng hộ (coalition). Hôm nay bạn học cách tạo sự đồng thuận liên phòng ban (cross-functional buy-in).',
        en: 'Organizational buy-in is rarely won in big town halls—it is built in pre-meeting conversations that form a cross-functional coalition. Today you learn the language of durable consensus.',
      },
      vocab: [
        { en: 'buy-in', ipa: '/ˈbaɪ.ɪn/', vi: 'sự đồng thuận, cam kết ủng hộ thực chất', example: 'Securing early buy-in from engineering leads cut rollout delays in half.', exampleVi: 'Giành được sự đồng thuận sớm từ các trưởng nhóm kỹ thuật đã giảm một nửa độ trễ triển khai.' },
        { en: 'cross-functional', ipa: '/ˌkrɔːsˈfʌŋk.ʃən.əl/', vi: 'liên phòng ban, đa chức năng', example: 'A cross-functional working group prevents finance and product priorities from colliding.', exampleVi: 'Một nhóm làm việc liên phòng ban giúp ngăn ưu tiên tài chính và sản phẩm xung đột nhau.' },
        { en: 'coalition', ipa: '/ˌkoʊ.əˈlɪʃ.ən/', vi: 'liên minh những người cùng ủng hộ sáng kiến', example: 'Build a coalition of respected mid-level managers before pitching the executive board.', exampleVi: 'Hãy xây dựng liên minh các quản lý cấp trung có uy tín trước khi trình bày trước ban điều hành.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự nhất trí, đồng thuận chung', example: 'We reached broad consensus on the migration timeline after adjusting testing windows.', exampleVi: 'Chúng tôi đạt được đồng thuận rộng rãi về lộ trình chuyển đổi sau khi điều chỉnh thời gian kiểm thử.' },
      ],
      patterns: [
        {
          en: 'Before the steering vote, we built a [cross-functional] [coalition] so [buy-in] did not depend on top-down mandates.',
          vi: 'Trước buổi bỏ phiếu điều hành, chúng tôi xây dựng [liên minh] [liên phòng ban] để [sự đồng thuận] không chỉ dựa vào mệnh lệnh từ trên xuống.',
        },
        {
          en: 'We may not have unanimity on every detail, but we have solid [consensus] on the core rollout principles.',
          vi: 'Ta có thể chưa nhất trí tuyệt đối từng tiểu tiết, nhưng đã có [đồng thuận] vững chắc về các nguyên tắc triển khai cốt lõi.',
        },
      ],
      pronunciation: [
        {
          sound: 'coalition /ˌkoʊ.əˈlɪʃ.ən/ · consensus /kənˈsen.səs/',
          ipa: '/ˌkoʊ.əˈlɪʃ.ən · kənˈsen.səs/',
          tip: { vi: 'Nhấn âm LISH trong "co-a-LI-tion" và SEN trong "con-SEN-sus".', en: 'Stress LISH in co-a-LI-tion and SEN in con-SEN-sus.' },
          example: 'coalition · consensus · cross-functional',
        },
      ],
      audioLines: [
        'Mandates ensure compliance for a week, whereas genuine buy-in sustains behavior for years.',
        'Engage cross-functional peers in shaping the solution before finalizing the slide deck.',
        'Once you form a coalition of credible early adopters, skeptics feel safer joining in.',
        'Aim for practical consensus on shared outcomes rather than endless debate over minor preferences.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 2 phòng ban bạn cần vận động trước tiên khi triển khai quy trình mới.', en: 'Listen and name 2 departments you would align first before launching a new process.' },
      ],
      voicePromptEn: 'Building a cross-functional coalition early gave us genuine buy-in and durable consensus before launch.',
      voicePromptVi: 'Việc xây dựng liên minh liên phòng ban từ sớm đã mang lại sự đồng thuận thực chất và bền vững trước khi ra mắt.',
      nextDayTeaser: { vi: 'Ngày 4: Truyền thông lộ trình & Giảm mệt mỏi do thay đổi!', en: 'Day 4: Communicating milestones & curbing change fatigue!' },
    },
    {
      dayNumber: 4,
      slug: 'communicating-milestones-reducing-fatigue',
      title: { vi: 'Truyền thông lộ trình & Giảm mệt mỏi do thay đổi', en: 'Communicating Milestones & Curbing Change Fatigue' },
      subtitle: { vi: 'rollout, change fatigue, transparency, phased', en: 'Pace transitions clearly so teams stay energized rather than burned out' },
      goal: {
        vi: 'Truyền thông các giai đoạn triển khai minh bạch để đội ngũ không bị kiệt sức vì đổi mới liên tục.',
        en: 'Communicate phased rollouts with transparency to prevent change fatigue across teams.',
      },
      intro: {
        vi: 'Thay đổi dồn dập mà thiếu minh bạch khiến nhân sự rơi vào trạng thái mệt mỏi (change fatigue) và làm qua loa cho xong. Học cách truyền đạt lộ trình theo từng giai đoạn (phased rollout) giúp mọi người nhìn thấy tiến bộ rõ ràng.',
        en: 'Rapid changes without clear communication trigger change fatigue and quiet burnout. Communicating a transparent, phased rollout keeps teams focused and confident.',
      },
      vocab: [
        { en: 'rollout', ipa: '/ˈroʊl.aʊt/', vi: 'đợt triển khai, áp dụng chính thức trên diện rộng', example: 'Clear training guides made the Q2 CRM rollout noticeably smoother than last year’s.', exampleVi: 'Tài liệu hướng dẫn rõ ràng khiến đợt triển khai CRM Quý 2 mượt mà hơn hẳn năm ngoái.' },
        { en: 'change fatigue', ipa: '/tʃeɪndʒ fəˈtiːɡ/', vi: 'sự mệt mỏi, chán nản vì thay đổi liên tục', example: 'Pausing non-critical tool migrations helped curb change fatigue among frontline reps.', exampleVi: 'Tạm dừng chuyển đổi các công cụ không thiết yếu giúp giảm sự mệt mỏi thay đổi ở nhân viên tuyến đầu.' },
        { en: 'transparency', ipa: '/trænsˈper.ən.si/', vi: 'sự minh bạch, công khai thông tin', example: 'Radical transparency around known bugs built more trust than pretending everything was seamless.', exampleVi: 'Sự minh bạch thẳng thắn về các lỗi đã biết tạo niềm tin tốt hơn là giả vờ mọi thứ hoàn hảo.' },
        { en: 'phased', ipa: '/feɪzd/', vi: 'chia theo từng giai đoạn nối tiếp', example: 'A phased transition gives support teams breathing room to refine playbooks.', exampleVi: 'Chuyển đổi theo từng giai đoạn giúp đội hỗ trợ có khoảng thở để tinh chỉnh cẩm nang xử lý.' },
      ],
      patterns: [
        {
          en: 'To prevent [change fatigue], we are taking a [phased] [rollout] with full [transparency] on what shifts each month.',
          vi: 'Để tránh [mệt mỏi vì thay đổi], chúng tôi thực hiện [triển khai] [theo giai đoạn] với sự [minh bạch] đầy đủ về những gì thay đổi mỗi tháng.',
        },
      ],
      pronunciation: [
        {
          sound: 'fatigue /fəˈtiːɡ/ · transparency /trænsˈper.ən.si/',
          ipa: '/fəˈtiːɡ · trænsˈper.ən.si/',
          tip: { vi: 'Nhấn âm TEEG trong "fa-TIGUE" (u-e cuối câm) và PER trong "trans-PAR-en-cy".', en: 'Stress TEEG in fa-TIGUE and PER in trans-PAR-en-cy.' },
          example: 'change fatigue · transparency · phased rollout',
        },
      ],
      audioLines: [
        'Even well-designed transformations fail when teams suffer from chronic change fatigue.',
        'A phased rollout breaks overwhelming disruption into predictable, manageable milestones.',
        'Transparency about temporary friction reassures staff that leadership sees their real workload.',
        'Celebrate early milestone wins visibly so people feel progress rather than endless upheaval.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm thông báo ngắn giải thích lý do chia lộ trình thành 3 giai đoạn.', en: 'Listen and record a brief update explaining why a rollout is structured in 3 phases.' },
      ],
      voicePromptEn: 'A phased rollout backed by full transparency protects our teams from change fatigue while hitting every milestone.',
      voicePromptVi: 'Triển khai theo từng giai đoạn kèm sự minh bạch đầy đủ giúp bảo vệ đội ngũ khỏi mệt mỏi thay đổi mà vẫn đạt mọi cột mốc.',
      nextDayTeaser: { vi: 'Ngày 5: Duy trì động lực & Trách nhiệm giải trình sau ra mắt!', en: 'Day 5: Sustaining momentum & post-launch accountability!' },
    },
    {
      dayNumber: 5,
      slug: 'sustaining-momentum-accountability',
      title: { vi: 'Duy trì động lực & Trách nhiệm giải trình sau chuyển đổi', en: 'Sustaining Momentum & Post-Launch Accountability' },
      subtitle: { vi: 'accountability, embed, retrospective, traction', en: 'Turn pilot enthusiasm into lasting operational habits' },
      goal: {
        vi: 'Thiết lập cơ chế đo lường, tổng kết (retrospective) và trách nhiệm giải trình để thay đổi thực sự ăn sâu vào vận hành.',
        en: 'Establish accountability loops and retrospectives that embed new habits into daily operations.',
      },
      intro: {
        vi: 'Nhiều dự án thay đổi thất bại sau tuần lễ ra mắt vì mọi người âm thầm quay lại thói quen cũ. Để giữ đà tăng trưởng (traction) và ăn sâu (embed) quy trình mới, lãnh đạo C1 cần cơ chế trách nhiệm giải trình (accountability) rõ ràng.',
        en: 'Many initiatives fade right after launch week as staff quietly revert to old habits. To build lasting traction and embed new workflows, C1 leaders establish clear accountability and structured retrospectives.',
      },
      vocab: [
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình rõ ràng về kết quả', example: 'Assigning one executive owner per metric created genuine accountability after launch.', exampleVi: 'Giao một lãnh đạo phụ trách mỗi chỉ số đã tạo ra trách nhiệm giải trình thực chất sau khi ra mắt.' },
        { en: 'embed', ipa: '/ɪmˈbed/', vi: 'cấy sâu, gắn chặt vào thói quen vận hành', example: 'Updating onboarding checklists helps embed the new standard across incoming hires.', exampleVi: 'Cập nhật danh mục kiểm tra hội nhập giúp gắn chặt tiêu chuẩn mới với nhân sự mới vào.' },
        { en: 'retrospective', ipa: '/ˌret.rəˈspek.tɪv/', vi: 'buổi nhìn lại, đúc kết bài học sau một chặng', example: 'Our thirty-day retrospective uncovered two quick fixes that boosted adoption by fifteen percent.', exampleVi: 'Buổi tổng kết 30 ngày đã phát hiện hai chỉnh sửa nhanh giúp tăng tỷ lệ áp dụng lên mười lăm phần trăm.' },
        { en: 'traction', ipa: '/ˈtræk.ʃən/', vi: 'độ bám, đà tiến triển thực tế', example: 'Once regional teams saw faster payouts, the new portal gained immediate traction.', exampleVi: 'Khi các nhóm khu vực thấy thanh toán nhanh hơn, cổng thông tin mới lập tức có đà áp dụng mạnh mẽ.' },
      ],
      patterns: [
        {
          en: 'To [embed] this change and maintain [traction], we pair clear [accountability] with a biweekly [retrospective].',
          vi: 'Để [gắn chặt] thay đổi này và duy trì [đà tiến triển], ta kết hợp [trách nhiệm giải trình] rõ ràng với buổi [tổng kết] hai tuần một lần.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/ · retrospective /ˌret.rəˈspek.tɪv/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i · ˌret.rəˈspek.tɪv/',
          tip: { vi: 'Nhấn âm BIL trong "ac-coun-ta-BIL-i-ty" và SPEK trong "ret-ro-SPEC-tive".', en: 'Stress BIL in ac-coun-ta-BIL-i-ty and SPEK in ret-ro-SPEC-tive.' },
          example: 'accountability · retrospective · traction',
        },
      ],
      audioLines: [
        'Launch day is the starting line of change management, never the finish line.',
        'Track weekly traction using simple adoption metrics rather than vague impressions.',
        'Run blameless retrospectives so teams refine friction points before reverting to old spreadsheets.',
        'Clear ownership and updated playbooks embed the new habits permanently.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 1 thói quen hoặc nghi thức (retrospective) giúp giữ nhịp đội ngũ sau khi đổi quy trình.', en: 'Listen and describe one accountability ritual that prevents teams from slipping back into old habits.' },
      ],
      voicePromptEn: 'Pairing clear accountability with regular retrospectives helps us embed the new standard and sustain real traction.',
      voicePromptVi: 'Kết hợp trách nhiệm giải trình rõ ràng với các buổi tổng kết định kỳ giúp gắn chặt tiêu chuẩn mới và duy trì đà tiến triển thực tế.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý phản đối & Tạo đồng thuận tổ chức!', en: 'Day 6: Speed Drill on change resistance & stakeholder buy-in!' },
    },
    {
      dayNumber: 6,
      slug: 'week304-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý phản đối & Tạo đồng thuận', en: 'Speed Drill: Overcoming Resistance & Building Buy-In' },
      subtitle: { vi: 'address, champion, disruption, reassure', en: 'Respond to organizational skepticism in 8 seconds' },
      goal: {
        vi: 'Trả lời nhanh, thấu cảm và có trọng tâm khi đồng nghiệp hoặc trưởng bộ phận bày tỏ lo ngại về thay đổi.',
        en: 'Deliver empathetic, decisive responses to stakeholder resistance within 8 seconds.',
      },
      intro: {
        vi: 'Đến lượt bài Speed Drill Tuần 304! Khi người dẫn dắt thay đổi nghe thấy sự nghi ngại, phản xạ đầu tiên là công nhận (acknowledge), giải quyết trực diện (address) và trấn an bằng hành động cụ thể (reassure).',
        en: 'Welcome to Week 304 Speed Drill! Great change leaders acknowledge concerns immediately, address the root risk, and reassure teams with concrete safeguards.',
      },
      vocab: [
        { en: 'address', ipa: '/əˈdres/', vi: 'giải quyết trực diện, xử lý thẳng vấn đề', example: 'Updating shift handoff rules directly addresses the frontline workload concern.', exampleVi: 'Cập nhật quy tắc bàn giao ca giải quyết trực diện nỗi lo khối lượng việc của tuyến đầu.' },
        { en: 'champion', ipa: '/ˈtʃæm.pi.ən/', vi: 'người tiên phong bảo trợ & lan tỏa sáng kiến', example: 'Each branch nominated a peer champion to coach colleagues during launch week.', exampleVi: 'Mỗi chi nhánh cử một người tiên phong đồng hành để hướng dẫn đồng nghiệp trong tuần ra mắt.' },
        { en: 'disruption', ipa: '/dɪsˈrʌp.ʃən/', vi: 'sự xáo trộn, gián đoạn tạm thời', example: 'Running parallel systems for ten days prevented any customer-facing disruption.', exampleVi: 'Chạy song song hai hệ thống trong mười ngày đã ngăn mọi gián đoạn tới khách hàng.' },
        { en: 'reassure', ipa: '/ˌriː.əˈʃʊr/', vi: 'trấn an, tạo sự yên tâm dựa trên cơ sở thực tế', example: 'Sharing pilot metrics helped reassure anxious managers that targets stayed realistic.', exampleVi: 'Chia sẻ số liệu thử nghiệm giúp trấn an các quản lý đang lo âu rằng chỉ tiêu vẫn thực tế.' },
      ],
      patterns: [
        {
          en: 'To [reassure] your team and [address] any [disruption], we are pairing a peer [champion] with every squad.',
          vi: 'Để [trấn an] đội ngũ của anh chị và [xử lý] mọi [xáo trộn], chúng tôi bố trí một [người tiên phong] đồng hành cùng từng nhóm.',
        },
      ],
      pronunciation: [
        {
          sound: 'disruption /dɪsˈrʌp.ʃən/ · reassure /ˌriː.əˈʃʊr/',
          ipa: '/dɪsˈrʌp.ʃən · ˌriː.əˈʃʊr/',
          tip: { vi: 'Nhấn âm RUP trong "dis-RUP-tion" và SHUR trong "re-as-SURE".', en: 'Stress RUP in dis-RUP-tion and SHUR in re-as-SURE.' },
          example: 'disruption · reassure · champion',
        },
      ],
      audioLines: [
        'Address frontline objections openly in town halls rather than dismissing them offline.',
        'Empower respected peer champions inside each team so change feels owned, not imposed.',
        'Design transition buffers to minimize operational disruption during peak delivery weeks.',
        'Reassure skeptical leaders with transparent milestone data and clear rollback criteria.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây với thái độ điềm tĩnh, thấu cảm.', en: 'Complete all 3 Speed Drill prompts in 8 seconds with calm empathy.' },
      ],
      voicePromptEn: 'Our peer champions will address workflow questions fast to reassure teams and minimize daily disruption.',
      voicePromptVi: 'Các nhân sự tiên phong sẽ giải đáp nhanh các câu hỏi quy trình để trấn an đội ngũ và giảm thiểu xáo trộn hàng ngày.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết phục Giám đốc Kỹ thuật ủng hộ quy trình mới!', en: 'Day 7: Role-play winning buy-in from a skeptical Engineering Director!' },
      speedDrill: [
        {
          id: 'w304-sd1',
          promptEn: 'A manager says, "My team already survived two reorganizations this year—we cannot handle another rollout." Respond empathetically.',
          promptVi: 'Một quản lý nói: "Nhóm tôi vừa qua hai đợt tái cấu trúc năm nay rồi—chúng tôi không kham nổi đợt triển khai mới đâu." Hãy đáp lại thấu cảm.',
          sampleAnswerEn: 'I completely acknowledge that change fatigue—that is why we are taking a phased rollout and pausing non-essential reports this quarter.',
          sampleAnswerVi: 'Tôi hoàn toàn thấu hiểu sự mệt mỏi vì thay đổi đó—vì vậy chúng tôi triển khai theo giai đoạn và tạm dừng các báo cáo không thiết yếu quý này.',
          targetSeconds: 8,
        },
        {
          id: 'w304-sd2',
          promptEn: 'A regional lead worries the new system will slow urgent customer fixes. Reassure them concisely.',
          promptVi: 'Trưởng khu vực lo hệ thống mới sẽ làm chậm xử lý sự cố khẩn cho khách. Hãy trấn an ngắn gọn.',
          sampleAnswerEn: 'To reassure your leads and prevent disruption, tier-one escalations keep direct local override authority from day one.',
          sampleAnswerVi: 'Để trấn an các trưởng nhóm và tránh gián đoạn, các ca khẩn cấp hạng nhất vẫn giữ quyền xử lý trực tiếp tại chỗ từ ngày đầu.',
          targetSeconds: 8,
        },
        {
          id: 'w304-sd3',
          promptEn: 'How do you make sure teams do not quietly drift back to old spreadsheets after launch month?',
          promptVi: 'Làm sao đảm bảo các nhóm không âm thầm quay lại dùng bảng tính cũ sau tháng ra mắt?',
          sampleAnswerEn: 'We assign clear metric accountability, run biweekly retrospectives, and embed peer champions in each department.',
          sampleAnswerVi: 'Chúng tôi giao trách nhiệm chỉ số rõ ràng, tổ chức tổng kết hai tuần một lần và bố trí nhân sự tiên phong ở từng phòng ban.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week304-roleplay',
      title: { vi: 'Nhập vai: Thuyết phục Trưởng bộ phận Kỹ thuật ủng hộ quy trình mới', en: 'Role-Play: Winning Buy-In from a Skeptical Engineering Director' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Giám đốc Kỹ thuật Victor', en: '6-turn alignment dialogue with Engineering Director Victor' },
      goal: {
        vi: 'Chuyển hóa sự hoài nghi kỹ thuật thành sự đồng thuận thiết kế chung (co-design) và cam kết ủng hộ thực chất.',
        en: 'Turn technical skepticism into collaborative co-design and formal stakeholder endorsement.',
      },
      intro: {
        vi: 'Hôm nay bạn họp 1-1 với Victor Alvarez, Giám đốc Kỹ thuật, người đang dè dặt với quy trình đánh giá sản phẩm liên phòng ban mới vì lo tốn thời gian kỹ sư. Hãy lắng nghe, nhượng bộ hợp lý và biến anh ấy thành đồng minh.',
        en: 'Today you meet 1-1 with Engineering Director Victor Alvarez, who is skeptical of a new cross-functional release process because he fears wasted engineering bandwidth. Acknowledge his view, co-design safeguards, and win his endorsement.',
      },
      vocab: [
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian & năng lực tiếp nhận công việc của đội ngũ', example: 'Engineering lacks the bandwidth for weekly status meetings right before a release freeze.', exampleVi: 'Đội kỹ thuật không đủ quỹ thời gian cho các cuộc họp cập nhật hàng tuần ngay trước kỳ đóng băng phát hành.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp, dung hòa lợi ích hai bên', example: 'Replacing live meetings with an async summary was a practical compromise.', exampleVi: 'Thay họp trực tiếp bằng bản tóm tắt bất đồng bộ là một thỏa hiệp thiết thực.' },
        { en: 'co-design', ipa: '/ˌkoʊ.dɪˈzaɪn/', vi: 'cùng nhau thiết kế giải pháp', example: 'Inviting skeptics to co-design the checklist turned critics into vocal supporters.', exampleVi: 'Mời những người hoài nghi cùng thiết kế danh mục kiểm tra đã biến người phản đối thành người ủng hộ nhiệt thành.' },
        { en: 'endorse', ipa: '/ɪnˈdɔːrs/', vi: 'chính thức tán thành, đứng ra bảo chứng ủng hộ', example: 'Having both Product and Engineering endorse the charter removed executive hesitation.', exampleVi: 'Việc cả Sản phẩm và Kỹ thuật cùng tán thành hiến chương đã xóa bỏ sự do dự của ban điều hành.' },
      ],
      patterns: [
        {
          en: 'To protect your [bandwidth], let us [co-design] a lighter [compromise] that you feel comfortable [endorsing].',
          vi: 'Để bảo vệ [quỹ thời gian] của đội anh, hãy [cùng thiết kế] một [thỏa hiệp] gọn nhẹ hơn mà anh thấy thoải mái [tán thành].',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/ · endorse /ɪnˈdɔːrs/',
          ipa: '/ˈkɑːm.prə.maɪz · ɪnˈdɔːrs/',
          tip: { vi: 'Nhấn âm KOM trong "COM-pro-mise" (/aɪz/) và DORS trong "en-DORSE".', en: 'Stress COM in COM-pro-mise and DORSE in en-DORSE.' },
          example: 'compromise · co-design · endorse',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Victor (Eng Director)', text: 'To be honest, adding another cross-functional review gate feels like pure bureaucracy right now.' },
        { speaker: 'B', speakerLabel: 'You (Program Lead)', text: 'I acknowledge that skepticism—your team’s bandwidth is tight, and change fatigue is real.' },
        { speaker: 'A', speakerLabel: 'Victor (Eng Director)', text: 'Exactly. My leads cannot sit in extra ninety-minute syncs every sprint.' },
        { speaker: 'B', speakerLabel: 'You (Program Lead)', text: 'Agreed. What if we co-design a five-minute async checklist instead, as a practical compromise?' },
        { speaker: 'A', speakerLabel: 'Victor (Eng Director)', text: 'Async works much better, provided we test it on one squad first before rolling it out broadly.' },
        { speaker: 'B', speakerLabel: 'You (Program Lead)', text: 'Deal—a phased pilot on one squad with a two-week retrospective. Would you endorse that at tomorrow’s steering review?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại thuyết phục cùng Victor và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 6-turn buy-in dialogue with Victor and self-assess on all 3 criteria.' },
      ],
      voicePromptEn: 'To protect engineering bandwidth, let us co-design an async compromise and run a phased pilot you can endorse.',
      voicePromptVi: 'Để bảo vệ quỹ thời gian kỹ thuật, hãy cùng thiết kế một thỏa hiệp bất đồng bộ và chạy thử nghiệm theo giai đoạn mà anh có thể tán thành.',
      nextDayTeaser: { vi: 'Tuần 305: Thương hiệu cá nhân & Kết nối lãnh đạo cấp cao!', en: 'Week 305: Executive Presence & Senior Networking!' },
      rolePlay: {
        scenario: {
          vi: 'Họp 1-1 với Giám đốc Kỹ thuật Victor Alvarez để tháo gỡ phản kháng và xin ủng hộ quy trình phát hành mới.',
          en: '1-1 Alignment Meeting with Engineering Director Victor Alvarez to win buy-in on a cross-functional release workflow.',
        },
        partnerName: 'Victor Alvarez (Engineering Director)',
        learnerRole: 'Trưởng Chương trình (Program Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'I read the change charter, and frankly my leads are skeptical—we simply do not have the bandwidth for another review meeting.',
            vi: 'Tôi đã đọc hiến chương thay đổi, và thẳng thắn là các trưởng nhóm của tôi rất hoài nghi—chúng tôi đơn giản là không còn quỹ thời gian cho thêm một cuộc họp duyệt nữa.',
          },
          {
            speaker: 'learner',
            en: 'I want to acknowledge your skepticism upfront, Victor. Protecting engineering bandwidth and avoiding change fatigue are top priorities for me too.',
            vi: 'Tôi muốn công nhận thẳng thắn sự hoài nghi của anh, Victor. Bảo vệ quỹ thời gian kỹ thuật và tránh mệt mỏi thay đổi cũng là ưu tiên hàng đầu của tôi.',
            hint: { vi: 'Dùng "acknowledge", "skepticism", "bandwidth", và "change fatigue".', en: 'Acknowledge his skepticism, bandwidth, and change fatigue.' },
          },
          {
            speaker: 'partner',
            en: 'Glad we agree on that. Still, cross-functional launches keep breaking when Support learns about changes on release morning.',
            vi: 'Mừng là ta đồng ý điểm đó. Dù vậy, các đợt ra mắt liên phòng ban vẫn trục trặc khi đội Hỗ trợ sáng hôm phát hành mới biết tin.',
          },
          {
            speaker: 'learner',
            en: 'That is the exact imperative we want to solve without bureaucracy. Would you co-design a two-minute async tag in your existing ticket template as a compromise?',
            vi: 'Đó chính là vấn đề cấp thiết ta cần giải quyết mà không rườm rà. Anh có sẵn lòng cùng thiết kế một thẻ bất đồng bộ mất hai phút ngay trong mẫu ticket hiện tại như một giải pháp dung hòa không?',
            hint: { vi: 'Dùng "imperative", "co-design", và "compromise".', en: 'Highlight the imperative and offer an async compromise via co-design.' },
          },
          {
            speaker: 'partner',
            en: 'An async tag I can live with—as long as we test it with one squad first and measure friction before mandating it everywhere.',
            vi: 'Thẻ bất đồng bộ thì tôi chấp nhận được—miễn là ta thử nghiệm ở một nhóm trước và đo độ ma sát trước khi áp dụng bắt buộc toàn bộ.',
          },
          {
            speaker: 'learner',
            en: 'Done. Let us run a phased two-week pilot with clear accountability and a quick retrospective—can I count on you to endorse that coalition plan tomorrow?',
            vi: 'Nhất trí. Ta chạy thử nghiệm hai tuần theo giai đoạn với trách nhiệm rõ ràng và một buổi tổng kết nhanh—ngày mai tôi có thể trông cậy vào sự tán thành của anh cho kế hoạch liên minh này chứ?',
            hint: { vi: 'Dùng "phased", "accountability", "retrospective", "endorse", và "coalition".', en: 'Propose a phased pilot with retrospective and ask him to endorse it.' },
          },
        ],
      },
      rubricCriteria: [
        { id: 'w304-c1', label: { vi: 'Thấu cảm & Công nhận phản kháng', en: 'Validating Resistance Smoothly' }, description: { vi: 'Công nhận mối lo về bandwidth và change fatigue trước khi đề xuất giải pháp.', en: 'Acknowledged bandwidth and change fatigue before pitching.' }, maxPoints: 5 },
        { id: 'w304-c2', label: { vi: 'Thỏa hiệp & Đồng thiết kế', en: 'Co-Design & Practical Compromise' }, description: { vi: 'Biến xung đột thành giải pháp cùng thiết kế (co-design) nhẹ nhàng, khả thi.', en: 'Proposed realistic compromise and invited co-design.' }, maxPoints: 5 },
        { id: 'w304-c3', label: { vi: 'Chốt liên minh & Trách nhiệm', en: 'Coalition & Accountability Close' }, description: { vi: 'Chốt lộ trình thử nghiệm theo giai đoạn, retrospective và sự tán thành.', en: 'Locked in phased pilot, retrospective, and endorsement.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_305 = buildWeekLessons({
  weekNumber: 305,
  level: 'Level B2→C1',
  weekTitleVi: 'Thương hiệu cá nhân & Kết nối lãnh đạo cấp cao',
  weekTitleEn: 'Executive Presence & Senior Networking',
  days: [
    {
      dayNumber: 1,
      slug: 'gravitas-measured-cadence',
      title: { vi: 'Phong thái đĩnh đạc & Nhịp nói tạo uy tín', en: 'Gravitas, Poise & Measured Cadence' },
      subtitle: { vi: 'gravitas, poise, cadence, commanding', en: 'Project authority through pacing, silence, and vocal weight' },
      goal: {
        vi: 'Kiểm soát tốc độ nói, khoảng lặng chiến lược và tông giọng vững chãi để tạo phong thái lãnh đạo (executive presence).',
        en: 'Control speaking cadence, strategic pauses, and vocal composure to project C1 executive presence.',
      },
      intro: {
        vi: 'Ở cấp quản lý cấp cao, cách bạn hiện diện quan trọng ngang với nội dung bạn nói. Người nói quá nhanh hoặc kết thúc câu khẳng định bằng ngữ điệu đi lên thường vô tình làm giảm uy tín. Tuần 305 rèn phong thái đĩnh đạc (gravitas) và sự điềm tĩnh (poise).',
        en: 'At senior levels, how you occupy the room carries as much weight as your slides. Rushing sentences or ending statements with upward inflection undermines authority. Week 305 trains gravitas, poise, and measured cadence.',
      },
      vocab: [
        { en: 'gravitas', ipa: '/ˈɡræv.ə.t̬ɑːs/', vi: 'phong thái uy nghiêm, sức nặng và độ tin cậy tự nhiên', example: 'Slowing down before key numbers immediately adds gravitas to your delivery.', exampleVi: 'Chậm lại trước các con số then chốt lập tức tăng thêm sức nặng uy tín cho lời nói của bạn.' },
        { en: 'poise', ipa: '/pɔɪz/', vi: 'sự điềm tĩnh, tự chủ trước áp lực', example: 'She maintained remarkable poise even when the board questioned her forecast.', exampleVi: 'Cô ấy giữ được sự điềm tĩnh đáng nể ngay cả khi hội đồng chất vấn dự báo của mình.' },
        { en: 'cadence', ipa: '/ˈkeɪ.dəns/', vi: 'nhịp điệu, tiết tấu lên xuống trong giọng nói', example: 'A measured cadence gives listeners time to absorb complex strategic points.', exampleVi: 'Nhịp nói chừng mực giúp người nghe có thời gian tiếp thu các luận điểm chiến lược phức tạp.' },
        { en: 'commanding', ipa: '/kəˈmæn.dɪŋ/', vi: 'thu hút, làm chủ không gian và sự chú ý', example: 'Opening with a clear thesis gave him a commanding presence from the very first sentence.', exampleVi: 'Mở đầu bằng luận điểm rõ ràng mang lại cho anh ấy sự làm chủ phòng họp ngay từ câu đầu tiên.' },
      ],
      patterns: [
        {
          en: 'True [gravitas] comes from [poise] and a measured [cadence]—letting key points land in silence rather than rushing.',
          vi: '[Phong thái uy tín] thật sự đến từ [sự điềm tĩnh] và [nhịp nói] chừng mực—để các ý chính lắng xuống trong khoảng lặng thay vì nói vội.',
        },
      ],
      pronunciation: [
        {
          sound: 'gravitas /ˈɡræv.ə.t̬ɑːs/ · cadence /ˈkeɪ.dəns/',
          ipa: '/ˈɡræv.ə.t̬ɑːs · ˈkeɪ.dəns/',
          tip: { vi: 'Nhấn âm GRAV trong "GRAV-i-tas" và KAY trong "CA-dence"; hạ giọng xuống hẳn ở cuối câu khẳng định.', en: 'Stress GRAV in GRAV-i-tas and KAY in CA-dence; use clean downward pitch at sentence ends.' },
          example: 'gravitas · poise · cadence',
        },
      ],
      audioLines: [
        'Executive presence is not about speaking the loudest; it is about speaking with deliberate weight.',
        'When you replace filler sounds with a one-second pause, your poise rises noticeably.',
        'A steady, measured cadence signals that you are unhurried and fully in command of the room.',
        'Drop your pitch at the end of recommendations so they sound like decisions, not tentative guesses.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm lại câu mẫu với khoảng nghỉ 1 giây rõ ràng sau dấu phẩy và hạ giọng cuối câu.', en: 'Listen and record the prompt with a deliberate 1-second pause and downward ending pitch.' },
      ],
      voicePromptEn: 'Measured cadence and quiet poise project far more gravitas than rushing through ten slides.',
      voicePromptVi: 'Nhịp nói chừng mực và sự điềm tĩnh mang lại sức nặng uy tín hơn nhiều so với việc nói vội qua mười slide.',
      nextDayTeaser: { vi: 'Ngày 2: Quan sát phòng họp cấp cao & Ngắt lời tinh tế đúng lúc!', en: 'Day 2: Reading the executive room & interjecting with tact!' },
    },
    {
      dayNumber: 2,
      slug: 'reading-executive-room-cues-listening',
      title: { vi: 'Quan sát phòng họp cấp cao & Bắt tín hiệu tinh tế', en: 'Reading the Executive Room & Listening for Signals' },
      subtitle: { vi: 'subtext, interject, calibrated, read the room', en: 'Spot unspoken alignment and step into fast conversations cleanly' },
      goal: {
        vi: 'Đọc vị hàm ý trong phòng họp lãnh đạo và chen lời góp ý (interject) đúng nhịp một cách có tính toán.',
        en: 'Decode executive subtext and deliver calibrated interjections at the right moment.',
      },
      intro: {
        vi: 'Trong các cuộc họp lãnh đạo cấp cao, nhịp trao đổi diễn ra rất nhanh và nhiều thông điệp nằm ở tầng hàm ý (subtext). Biết khi nào nên lùi lại quan sát (read the room) và khi nào nên xen vào một nhận xét được cân chỉnh kỹ (calibrated) là kỹ năng C1 thiết yếu.',
        en: 'Senior leadership meetings move fast, and critical cues sit in the subtext. Knowing how to read the room and deliver a well-timed, calibrated interjection separates C1 speakers from passive observers.',
      },
      vocab: [
        { en: 'subtext', ipa: '/ˈsʌb.tekst/', vi: 'hàm ý ẩn sau lời nói ngoại giao', example: 'When the VP asked about Q1 dependencies, the subtext was concern over staffing readiness.', exampleVi: 'Khi Phó Chủ tịch hỏi về các đầu việc phụ thuộc Quý 1, hàm ý là sự lo ngại về mức sẵn sàng nhân sự.' },
        { en: 'interject', ipa: '/ˌɪn.t̬ɚˈdʒekt/', vi: 'xen vào góp ý đúng lúc trong cuộc thảo luận', example: 'Learn to interject briefly with a synthesis statement when debate circles back.', exampleVi: 'Hãy học cách xen lời ngắn gọn bằng một câu tổng hợp khi cuộc tranh luận đi vòng tròn.' },
        { en: 'calibrated', ipa: '/ˈkæl.ə.breɪ.t̬ɪd/', vi: 'được cân chỉnh khéo léo, vừa vặn ngữ cảnh', example: 'Her calibrated question reframed the disagreement without embarrassing either director.', exampleVi: 'Câu hỏi được cân chỉnh khéo léo của cô ấy định hướng lại bất đồng mà không làm giám đốc nào mất mặt.' },
        { en: 'read the room', ipa: '/riːd ðə ruːm/', vi: 'quan sát tâm lý, bầu không khí chung trong phòng', example: 'Reading the room told him it was time to table details and call for a decision.', exampleVi: 'Quan sát bầu không khí phòng họp giúp anh ấy nhận ra đã đến lúc gác chi tiết lại và đề nghị chốt quyết định.' },
      ],
      patterns: [
        {
          en: 'If I may [interject] for ten seconds—reading the [subtext] here, it sounds like we are aligned on outcomes but split on timing.',
          vi: 'Xin phép [góp ý nhanh] mười giây—lắng nghe [hàm ý] ở đây, có vẻ ta đã thống nhất mục tiêu nhưng còn lệch về thời điểm.',
        },
      ],
      pronunciation: [
        {
          sound: 'interject /ˌɪn.t̬ɚˈdʒekt/ · calibrated /ˈkæl.ə.breɪ.t̬ɪd/',
          ipa: '/ˌɪn.t̬ɚˈdʒekt · ˈkæl.ə.breɪ.t̬ɪd/',
          tip: { vi: 'Nhấn âm JECT trong "in-ter-JECT" và CAL trong "CAL-i-bra-ted".', en: 'Stress JECT in in-ter-JECT and CAL in CAL-i-bra-ted.' },
          example: 'interject · calibrated · subtext',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Claire (Mentor)', text: 'Notice how the CFO said, "Let us make sure Marketing and Ops see the same forecast" twice? Catch the subtext?' },
        { speaker: 'B', speakerLabel: 'Tuan (Director)', text: 'Yes—she was politely signaling that our two departments brought conflicting numbers to the table.' },
        { speaker: 'A', speakerLabel: 'Claire (Mentor)', text: 'Spot on. You read the room well, and your calibrated interjection proposing a single joint model stopped twenty minutes of blame.' },
        { speaker: 'B', speakerLabel: 'Tuan (Director)', text: 'Thank you—I tried to interject concisely without putting either VP on the defensive.' },
      ],
      missionSteps: [
        { vi: 'Nghe phân tích tình huống phòng họp giữa Claire và Tuấn rồi hoàn thành bài nghe hiểu 3 câu.', en: 'Listen to the debrief between Claire and Tuan and complete the 3-item quiz.' },
      ],
      voicePromptEn: 'If I may interject briefly, reading the room suggests we agree on the goal and just need one calibrated timeline.',
      voicePromptVi: 'Nếu tôi có thể góp ý ngắn gọn, quan sát phòng họp cho thấy ta đều thống nhất mục tiêu và chỉ cần một lộ trình được cân chỉnh hợp lý.',
      nextDayTeaser: { vi: 'Ngày 3: Kể câu chuyện thương hiệu lãnh đạo (Leadership Narrative)!', en: 'Day 3: Crafting your high-impact leadership narrative!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi sau cuộc họp và chọn nhận định đúng nhất.', en: 'Listen to the post-meeting debrief and select the most accurate answer.' },
        items: [
          {
            id: 'w305d2-q1',
            audioText: 'She was politely signaling that our two departments brought conflicting numbers to the table.',
            question: { vi: 'Hàm ý (subtext) đằng sau câu nói lặp lại của CFO là gì?', en: 'What was the subtext behind the CFO’s repeated comment?' },
            options: [
              'Marketing should take over Operations',
              'The two departments presented inconsistent forecast numbers',
              'The meeting room projector needed adjustment',
              'She wanted to cancel both Q1 budgets',
            ],
            correctIndex: 1,
            explanation: { vi: 'CFO nhắc khéo rằng hai phòng ban đang mang đến những con số dự báo vênh nhau.', en: 'She politely signaled that Marketing and Ops presented conflicting forecasts.' },
          },
          {
            id: 'w305d2-q2',
            audioText: 'Your calibrated interjection proposing a single joint model stopped twenty minutes of blame.',
            question: { vi: 'Lời xen vào của Tuấn hiệu quả nhờ yếu tố nào?', en: 'Why was Tuan’s interjection effective?' },
            options: [
              'He raised his voice to end the argument',
              'He proposed a single joint model concisely without blaming anyone',
              'He promised to work overtime over the weekend',
              'He asked the CFO to leave the discussion',
            ],
            correctIndex: 1,
            explanation: { vi: 'Tuấn đề xuất một mô hình chung gọn nhẹ mà không đẩy bên nào vào thế phòng thủ.', en: 'He proposed a single joint model concisely without making anyone defensive.' },
          },
          {
            id: 'w305d2-q3',
            audioText: 'You read the room well, and your calibrated interjection proposing a single joint model stopped twenty minutes of blame.',
            question: { vi: 'Lợi ích trực tiếp của phản ứng kịp thời từ Tuấn là gì?', en: 'What was the immediate benefit of Tuan’s intervention?' },
            options: [
              'It prevented twenty minutes of unproductive finger-pointing',
              'It doubled the marketing budget immediately',
              'It delayed the product launch by one quarter',
              'It replaced the CFO’s presentation deck',
            ],
            correctIndex: 0,
            explanation: { vi: 'Câu nói đúng lúc giúp chặn đứng 20 phút đổ lỗi qua lại mất thời gian.', en: 'It prevented twenty minutes of unproductive blame.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'elevating-personal-brand-narrative',
      title: { vi: 'Kể câu chuyện thương hiệu lãnh đạo súc tích', en: 'Crafting a High-Impact Leadership Narrative' },
      subtitle: { vi: 'narrative, differentiate, credibility, signature', en: 'Introduce your value in 30 seconds without sounding boastful' },
      goal: {
        vi: 'Giới thiệu bản thân ở cấp lãnh đạo bằng câu chuyện súc tích làm rõ năng lực khác biệt và giá trị tạo ra.',
        en: 'Deliver a 30-second leadership narrative that communicates distinct strengths and credibility naturally.',
      },
      intro: {
        vi: 'Khi gặp một Phó Chủ tịch hay thành viên hội đồng quản trị, câu trả lời cho "So, what do you focus on?" không nên là bản liệt kê chức danh khô khan. Hãy xây dựng câu chuyện thương hiệu (narrative) xoay quanh bài toán bạn chuyên giải quyết và dấu ấn đặc trưng (signature) của bạn.',
        en: 'When a board member asks "What do you focus on?", reciting job titles falls flat. Build a leadership narrative anchored in the thorny problems you solve and your signature strength.',
      },
      vocab: [
        { en: 'narrative', ipa: '/ˈnær.ə.t̬ɪv/', vi: 'câu chuyện định vị xuyên suốt về bản thân/sự nghiệp', example: 'A cohesive career narrative ties your past roles to the impact you want to drive next.', exampleVi: 'Một câu chuyện sự nghiệp mạch lạc kết nối các vai trò cũ với tác động bạn muốn tạo ra tiếp theo.' },
        { en: 'differentiate', ipa: '/ˌdɪf.əˈren.ʃi.eɪt/', vi: 'tạo sự khác biệt rõ rệt so với số đông', example: 'Bridging technical depth with commercial clarity is what differentiates her as a VP.', exampleVi: 'Kết nối chiều sâu kỹ thuật với tư duy thương mại sắc bén là điều tạo nên sự khác biệt của cô ấy ở vị trí VP.' },
        { en: 'credibility', ipa: '/ˌkred.əˈbɪl.ə.t̬i/', vi: 'uy tín chuyên môn được công nhận', example: 'Citing specific turnaround metrics builds instant credibility without bragging.', exampleVi: 'Nêu số liệu xoay chuyển tình thế cụ thể giúp tạo uy tín ngay lập tức mà không có cảm giác khoe khoang.' },
        { en: 'signature', ipa: '/ˈsɪɡ.nə.tʃɚ/', vi: 'dấu ấn đặc trưng mang thương hiệu cá nhân', example: 'Turning chaotic post-merger integrations into calm playbooks became his signature strength.', exampleVi: 'Biến các đợt sáp nhập hỗn loạn thành quy trình vận hành trơn tru trở thành dấu ấn đặc trưng của anh ấy.' },
      ],
      patterns: [
        {
          en: 'What [differentiates] my work is turning [messy cross-border launches] into repeatable systems—that has become my [signature] focus.',
          vi: 'Điều tạo nên [sự khác biệt] trong công việc của tôi là biến [các đợt ra mắt xuyên biên giới phức tạp] thành hệ thống lặp lại được—đó là trọng tâm [đặc trưng] của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'differentiate /ˌdɪf.əˈren.ʃi.eɪt/ · credibility /ˌkred.əˈbɪl.ə.t̬i/',
          ipa: '/ˌdɪf.əˈren.ʃi.eɪt · ˌkred.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm REN trong "dif-fer-EN-ti-ate" và BIL trong "cred-i-BIL-i-ty".', en: 'Stress REN in dif-fer-EN-ti-ate and BIL in cred-i-BIL-i-ty.' },
          example: 'differentiate · credibility · narrative',
        },
      ],
      audioLines: [
        'Job titles tell people where you sit; a leadership narrative tells them why you matter.',
        'Anchor your story around one signature problem you reliably solve for organizations.',
        'Let concrete outcomes prove your credibility so you never need self-congratulatory adjectives.',
        'Keep your thirty-second introduction conversational enough to invite a genuine follow-up question.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và soạn phần tự giới thiệu thương hiệu lãnh đạo dài 2–3 câu cho chính bạn.', en: 'Listen and craft a 2–3 sentence executive narrative highlighting your signature strength.' },
      ],
      voicePromptEn: 'My leadership narrative centers on one signature strength that differentiates my teams: turning complex strategy into disciplined execution.',
      voicePromptVi: 'Câu chuyện lãnh đạo của tôi xoay quanh một thế mạnh đặc trưng tạo nên khác biệt cho đội ngũ: biến chiến lược phức tạp thành thực thi kỷ luật.',
      nextDayTeaser: { vi: 'Ngày 4: Kết nối lãnh đạo cấp cao dựa trên giá trị hai chiều!', en: 'Day 4: Senior networking built on mutual value!' },
    },
    {
      dayNumber: 4,
      slug: 'senior-networking-mutual-value',
      title: { vi: 'Kết nối lãnh đạo cấp cao dựa trên giá trị hai chiều', en: 'Senior Networking Through Mutual Value' },
      subtitle: { vi: 'reciprocity, synergy, warm introduction, thought leadership', en: 'Build lasting executive relationships without transactional awkwardness' },
      goal: {
        vi: 'Mở rộng mạng lưới quan hệ cấp cao dựa trên sự chia sẻ góc nhìn và giá trị hai chiều thay vì xin xỏ lộ liễu.',
        en: 'Cultivate senior relationships through reciprocity, shared insights, and thoughtful follow-ups.',
      },
      intro: {
        vi: 'Lãnh đạo cấp cao rất dị ứng với kiểu kết nối chỉ để "xin việc" hoặc "xin bán hàng". Kết nối bền vững ở đẳng cấp C1 dựa trên nguyên tắc có đi có lại (reciprocity): chia sẻ góc nhìn chuyên môn (thought leadership), kết nối đúng người (warm introduction) và tìm điểm cộng hưởng (synergy).',
        en: 'Senior leaders quickly tune out transactional networking. C1 relationship-building runs on reciprocity—offering timely thought leadership, spotting strategic synergy, and making thoughtful warm introductions.',
      },
      vocab: [
        { en: 'reciprocity', ipa: '/ˌres.əˈprɑː.sə.t̬i/', vi: 'nguyên tắc có đi có lại, trao giá trị hai chiều', example: 'Authentic executive networks thrive on quiet reciprocity rather than keeping score.', exampleVi: 'Mạng lưới lãnh đạo chân thực phát triển nhờ sự trao giá trị hai chiều tự nhiên thay vì tính toán thiệt hơn.' },
        { en: 'synergy', ipa: '/ˈsɪn.ɚ.dʒi/', vi: 'sự cộng hưởng tạo giá trị lớn hơn tổng từng phần', example: 'We saw immediate synergy between their supply-chain analytics and our retail network.', exampleVi: 'Chúng tôi thấy ngay sự cộng hưởng giữa phân tích chuỗi cung ứng của họ và mạng lưới bán lẻ của mình.' },
        { en: 'warm introduction', ipa: '/wɔːrm ˌɪn.trəˈdʌk.ʃən/', vi: 'lời giới thiệu kết nối qua người quen tin cậy', example: 'A two-line warm introduction from a mutual board advisor opened the door instantly.', exampleVi: 'Lời giới thiệu hai dòng từ một cố vấn hội đồng chung đã mở cánh cửa hợp tác ngay lập tức.' },
        { en: 'thought leadership', ipa: '/θɔːt ˈliː.dɚ.ʃɪp/', vi: 'tư duy dẫn dắt ngành, góc nhìn chuyên sâu có tầm ảnh hưởng', example: 'Publishing concise post-mortems on market shifts positioned her for genuine thought leadership.', exampleVi: 'Việc chia sẻ các bài phân tích sắc sảo về chuyển dịch thị trường giúp cô ấy tạo dựng vị thế dẫn dắt tư duy.' },
      ],
      patterns: [
        {
          en: 'Given the [synergy] between our teams, I would be glad to make a [warm introduction] to our regional head.',
          vi: 'Nhận thấy sự [cộng hưởng] giữa hai đội ngũ, tôi rất sẵn lòng gửi một [lời giới thiệu kết nối] tới giám đốc khu vực của chúng tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'reciprocity /ˌres.əˈprɑː.sə.t̬i/ · synergy /ˈsɪn.ɚ.dʒi/',
          ipa: '/ˌres.əˈprɑː.sə.t̬i · ˈsɪn.ɚ.dʒi/',
          tip: { vi: 'Nhấn âm PROS trong "rec-i-PROC-i-ty" và SIN trong "SYN-er-gy".', en: 'Stress PROS in rec-i-PROC-i-ty and SIN in SYN-er-gy.' },
          example: 'reciprocity · synergy · warm introduction',
        },
      ],
      audioLines: [
        'Senior networking starts with curiosity about the other leader’s hardest priorities, not your own wish list.',
        'Offer small acts of reciprocity—a relevant benchmark report, an insight, or a warm introduction.',
        'Look for strategic synergy where both organizations learn faster without competing.',
        'Consistent, thoughtful perspective over time builds authentic thought leadership that draws peers to you.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nghĩ 1 giá trị hoặc góc nhìn ngành bạn có thể chủ động chia sẻ sau hội thảo.', en: 'Listen and identify one insight or warm introduction you could offer after an executive event.' },
      ],
      voicePromptEn: 'Because I see strong synergy between our priorities, let me offer a warm introduction and share our latest benchmark note.',
      voicePromptVi: 'Vì thấy sự cộng hưởng rõ rệt giữa ưu tiên của hai bên, tôi xin phép giới thiệu kết nối và gửi anh chị bản ghi chú chuẩn ngành mới nhất của chúng tôi.',
      nextDayTeaser: { vi: 'Ngày 5: Bản lĩnh kiên quyết nhưng lịch thiệp khi bị thách thức!', en: 'Day 5: Assertive grace under executive pressure!' },
    },
    {
      dayNumber: 5,
      slug: 'assertive-grace-under-pressure',
      title: { vi: 'Giữ bản lĩnh kiên quyết nhưng lịch thiệp khi bị thách thức', en: 'Assertive Grace Under Pressure' },
      subtitle: { vi: 'composed, anchor, pivot, disarming', en: 'Hold firm boundaries and respond calmly to sharp challenges' },
      goal: {
        vi: 'Giữ vững lập trường trước câu hỏi khiêu khích hoặc ngắt lời mà không nổi nóng hay nhượng bộ vô lý.',
        en: 'Hold firm ground against sharp interruptions or tough challenges with disarming composure.',
      },
      intro: {
        vi: 'Thử thách thật sự của phong thái lãnh đạo xuất hiện khi bạn bị ngắt lời, bị chất vấn gay gắt hoặc bị đẩy vào thế bị động. Thay vì gắt gỏng hoặc xin lỗi rối rít, bạn giữ bình tĩnh (composed), neo lại nguyên tắc cốt lõi (anchor) và chuyển hướng khéo léo (pivot).',
        en: 'True executive presence is tested when someone interrupts you or challenges your premise sharply. Instead of snapping or over-apologizing, stay composed, anchor on shared facts, and pivot with disarming grace.',
      },
      vocab: [
        { en: 'composed', ipa: '/kəmˈpoʊzd/', vi: 'điềm tĩnh, làm chủ cảm xúc hoàn toàn', example: 'Remaining composed during a tense audit signaled confidence to the entire team.', exampleVi: 'Giữ được sự điềm tĩnh trong buổi kiểm toán căng thẳng đã truyền sự tự tin cho cả đội.' },
        { en: 'anchor', ipa: '/ˈæŋ.kɚ/', vi: 'neo giữ cuộc trò chuyện về điểm cốt lõi / dữ liệu gốc', example: 'Whenever debate gets emotional, anchor the room back on customer impact.', exampleVi: 'Mỗi khi tranh luận trở nên cảm tính, hãy neo cả phòng quay lại tác động lên khách hàng.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'xoay trục, chuyển hướng thảo luận mượt mà', example: 'She acknowledged the setback briefly and pivoted cleanly to Q3 recovery steps.', exampleVi: 'Cô ấy công nhận ngắn gọn sự cố rồi chuyển hướng mượt mà sang các bước phục hồi Quý 3.' },
        { en: 'disarming', ipa: '/dɪsˈɑːr.mɪŋ/', vi: 'khéo léo làm dịu căng thẳng, khiến đối phương hạ vũ khí', example: 'His disarming candor about early mistakes defused a hostile board Q&A.', exampleVi: 'Sự thẳng thắn đầy thiện chí của anh ấy về các sai sót ban đầu đã hóa giải buổi hỏi đáp căng thẳng.' },
      ],
      patterns: [
        {
          en: 'I appreciate the direct challenge; let us [anchor] on the shared goal and [pivot] to what we can verify by Friday.',
          vi: 'Tôi trân trọng câu hỏi thẳng thắn đó; hãy [neo lại] vào mục tiêu chung và [chuyển hướng] sang những gì ta có thể kiểm chứng trước thứ Sáu.',
        },
      ],
      pronunciation: [
        {
          sound: 'composed /kəmˈpoʊzd/ · disarming /dɪsˈɑːr.mɪŋ/',
          ipa: '/kəmˈpoʊzd · dɪsˈɑːr.mɪŋ/',
          tip: { vi: 'Nhấn âm POZD trong "com-POSED" (/z/+/d/ rõ) và ARM trong "dis-ARM-ing".', en: 'Stress POSED in com-POSED with a clean /zd/ ending, and ARM in dis-ARM-ing.' },
          example: 'composed · anchor · disarming',
        },
      ],
      audioLines: [
        'When a senior peer interrupts sharply, pause for one breath so you stay visibly composed.',
        'A disarming phrase like "Fair challenge—let us test that assumption" lowers defensiveness immediately.',
        'Anchor controversial debates in verified data rather than defending personal pride.',
        'Then pivot smoothly from backward blame toward concrete forward ownership.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện phản hồi trong 15 giây khi bị đồng nghiệp ngắt lời giữa chừng.', en: 'Listen and practice a 15-second composed response to being interrupted mid-point.' },
      ],
      voicePromptEn: 'Staying composed lets us anchor on verified customer data and pivot constructively toward next-quarter solutions.',
      voicePromptVi: 'Giữ được sự điềm tĩnh giúp chúng ta neo lại dữ liệu khách hàng đã kiểm chứng và chuyển hướng tích cực sang giải pháp cho quý tới.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill kết nối cấp cao & Trả lời bản lĩnh!', en: 'Day 6: Speed Drill on executive presence & networking!' },
    },
    {
      dayNumber: 6,
      slug: 'week305-speed-drill',
      title: { vi: 'Phản xạ nhanh: Kết nối cấp cao & Trả lời bản lĩnh', en: 'Speed Drill: Executive Networking & Composed Replies' },
      subtitle: { vi: 'articulate, resonate, follow up, conciseness', en: 'Deliver sharp leadership introductions and poised replies in 8 seconds' },
      goal: {
        vi: 'Phản xạ nói súc tích, có sức nặng khi giới thiệu bản thân hoặc xử lý câu hỏi bất ngờ tại sự kiện cấp cao.',
        en: 'Deliver crisp, resonant executive introductions and composed answers within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 305! Dù là trong thang máy cùng CEO hay khi bị hỏi xoáy ở hội thảo, bạn cần diễn đạt mạch lạc (articulate), chạm đúng mối quan tâm của người nghe (resonate) và giữ sự cô đọng (conciseness).',
        en: 'Time for Week 305 Speed Drill! Whether sharing an elevator with a CEO or fielding an unexpected panel question, articulate your point with conciseness so it resonates immediately.',
      },
      vocab: [
        { en: 'articulate', ipa: '/ɑːrˈtɪk.jə.lət/', vi: 'diễn đạt rành mạch, sắc sảo (tính từ)', example: 'Being articulate under time pressure signals mastery of your subject.', exampleVi: 'Diễn đạt rành mạch dưới áp lực thời gian thể hiện sự làm chủ vấn đề.' },
        { en: 'resonate', ipa: '/ˈrez.ə.neɪt/', vi: 'tạo sự đồng cảm, chạm đúng mối quan tâm của người nghe', example: 'Customer retention stories resonate far better with boards than feature lists.', exampleVi: 'Câu chuyện giữ chân khách hàng chạm đúng mối quan tâm của hội đồng hơn nhiều so với danh sách tính năng.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'chủ động kết nối lại, gửi thông tin tiếp nối sau gặp gỡ', example: 'Always follow up within twenty-four hours with one specific takeaway you promised.', exampleVi: 'Luôn chủ động gửi thông tin tiếp nối trong vòng hai mươi bốn giờ kèm đúng nội dung đã hứa.' },
        { en: 'conciseness', ipa: '/kənˈsaɪs.nəs/', vi: 'tính cô đọng, ngắn gọn sắc nét', example: 'Executive communication prizes conciseness over exhaustive detail.', exampleVi: 'Giao tiếp điều hành đề cao tính cô đọng hơn là chi tiết dàn trải.' },
      ],
      patterns: [
        {
          en: 'To ensure my point [resonates] with [conciseness], I will share one outcome today and [follow up] with details tomorrow.',
          vi: 'Để luận điểm của tôi [chạm đúng trọng tâm] một cách [cô đọng], hôm nay tôi xin chia sẻ một kết quả và [gửi tiếp] chi tiết vào ngày mai.',
        },
      ],
      pronunciation: [
        {
          sound: 'articulate (adj.) /ɑːrˈtɪk.jə.lət/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/ɑːrˈtɪk.jə.lət · ˈrez.ə.neɪt/',
          tip: { vi: 'Phân biệt tính từ "ar-TIC-u-late" (/lət/) với động từ (/leɪt/); nhấn âm REZ trong "RES-o-nate".', en: 'Use /-lət/ for the adjective "ar-TIC-u-late", and stress REZ in RES-o-nate.' },
          example: 'articulate · resonate · conciseness',
        },
      ],
      audioLines: [
        'Articulate leaders earn attention by respecting brevity as much as insight.',
        'Tailor your examples so they resonate with the listener’s strategic priorities.',
        'Conciseness during an executive chat leaves space for real dialogue.',
        'A thoughtful follow up turns a three-minute hallway chat into a lasting alliance.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây với nhịp nói điềm tĩnh, hạ giọng cuối câu.', en: 'Complete all 3 Speed Drill prompts in 8 seconds with measured pacing and downward endings.' },
      ],
      voicePromptEn: 'With conciseness and poise, an articulate story will always resonate before you follow up the next morning.',
      voicePromptVi: 'Với sự cô đọng và điềm tĩnh, một câu chuyện rành mạch sẽ luôn chạm đúng mối quan tâm trước khi bạn gửi thông tin kết nối sáng hôm sau.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kết nối chiến lược cùng Phó Chủ tịch tại hội nghị thượng đỉnh!', en: 'Day 7: Role-play strategic networking with an SVP at a summit!' },
      speedDrill: [
        {
          id: 'w305-sd1',
          promptEn: 'An SVP asks at a conference reception, "What makes your team’s work stand out this year?" Answer in 8 seconds.',
          promptVi: 'Một Phó Chủ tịch cấp cao hỏi tại tiệc hội nghị: "Điều gì làm công việc của đội bạn nổi bật năm nay?" Trả lời trong 8 giây.',
          sampleAnswerEn: 'My signature focus is turning fragmented regional launches into repeatable playbooks—we cut time-to-market by thirty percent this year.',
          sampleAnswerVi: 'Thế mạnh đặc trưng của tôi là biến các đợt ra mắt khu vực rời rạc thành quy trình chuẩn—năm nay chúng tôi rút ngắn 30% thời gian ra thị trường.',
          targetSeconds: 8,
        },
        {
          id: 'w305-sd2',
          promptEn: 'A fellow panelist interrupts and dismisses your data as outdated. Respond with assertive grace.',
          promptVi: 'Một diễn giả khác ngắt lời và cho rằng số liệu của bạn đã cũ. Hãy đáp lại kiên quyết nhưng lịch thiệp.',
          sampleAnswerEn: 'I appreciate that challenge—let us anchor on last month’s audited figures and pivot to what both datasets confirm for Q4.',
          sampleAnswerVi: 'Tôi trân trọng phản biện đó—hãy neo vào số liệu kiểm toán tháng trước và chuyển sang những gì cả hai bộ dữ liệu đều xác nhận cho Quý 4.',
          targetSeconds: 8,
        },
        {
          id: 'w305-sd3',
          promptEn: 'You have had a great 3-minute chat with an industry advisor. Wrap up and set a mutual follow-up.',
          promptVi: 'Bạn vừa có 3 phút trò chuyện rất hay với một cố vấn ngành. Hãy kết thúc và hẹn kết nối tiếp theo dựa trên giá trị hai chiều.',
          sampleAnswerEn: 'Great synergy here—let me follow up tomorrow with our Southeast Asia benchmark note and a warm introduction to our ops lead.',
          sampleAnswerVi: 'Sự cộng hưởng rất tuyệt—ngày mai tôi sẽ gửi anh bản ghi chú chuẩn ngành Đông Nam Á và giới thiệu kết nối với trưởng vận hành bên tôi.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week305-roleplay',
      title: { vi: 'Nhập vai: Kết nối chiến lược cùng Phó Chủ tịch tại hội nghị thượng đỉnh', en: 'Role-Play: Strategic Networking with an SVP at a Leadership Summit' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Phó Chủ tịch Chiến lược Sophia', en: '6-turn executive networking chat with SVP Sophia' },
      goal: {
        vi: 'Thể hiện phong thái lãnh đạo C1 khi trò chuyện cùng lãnh đạo cấp cao: kể câu chuyện bản thân súc tích, trao giá trị hai chiều và thiết lập kết nối tiếp nối.',
        en: 'Demonstrate C1 executive presence in a summit conversation: concise narrative, mutual value, and warm follow-up.',
      },
      intro: {
        vi: 'Giờ giải lao sau phiên thảo luận cấp cao tại Hội nghị Lãnh đạo Châu Á. Bạn tình cờ đứng cạnh Sophia Lim, SVP Chiến lược của một tập đoàn đối tác tiềm năng. Hãy trò chuyện tự nhiên, đĩnh đạc và tạo dấu ấn đáng nhớ.',
        en: 'It is networking break after a keynote panel at the Asia Leadership Summit. You meet Sophia Lim, SVP of Strategy at a major partner firm. Project quiet poise, share a sharp perspective, and build genuine mutual value.',
      },
      vocab: [
        { en: 'trajectory', ipa: '/trəˈdʒek.tɚ.i/', vi: 'quỹ đạo phát triển, xu hướng đi lên dài hạn', example: 'We compared notes on the three-year trajectory of cross-border fintech adoption.', exampleVi: 'Chúng tôi trao đổi góc nhìn về quỹ đạo phát triển ba năm của công nghệ tài chính xuyên biên giới.' },
        { en: 'overlap', ipa: '/ˈoʊ.vɚ.læp/', vi: 'điểm giao thoa, vùng cùng quan tâm', example: 'There is clear strategic overlap between your supply-chain hubs and our merchant base.', exampleVi: 'Có điểm giao thoa chiến lược rõ rệt giữa các trung tâm cung ứng của chị và tệp nhà bán hàng của chúng tôi.' },
        { en: 'sounding board', ipa: '/ˈsaʊn.dɪŋ bɔːrd/', vi: 'người đối thoại tin cậy để kiểm chứng ý tưởng', example: 'Senior peers often serve as an invaluable sounding board before a board reshuffle.', exampleVi: 'Các đồng cấp cấp cao thường là người phản biện tin cậy vô giá trước những thay đổi nhân sự hội đồng.' },
        { en: 'stay in touch', ipa: '/steɪ ɪn tʌtʃ/', vi: 'giữ liên lạc thường xuyên, có chiều sâu', example: 'Let us stay in touch over coffee next month rather than letting this turn into another forgotten card.', exampleVi: 'Hãy giữ liên lạc qua buổi cà phê tháng tới thay vì để cuộc gặp này trôi vào quên lãng.' },
      ],
      patterns: [
        {
          en: 'I see genuine [overlap] in our [trajectories]—I would value having you as a [sounding board] as we [stay in touch].',
          vi: 'Tôi thấy có [điểm giao thoa] thực sự trong [quỹ đạo phát triển] của hai bên—tôi rất trân trọng nếu có chị làm [người đối thoại tin cậy] khi ta [giữ liên lạc].',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · overlap /ˈoʊ.vɚ.læp/',
          ipa: '/trəˈdʒek.tɚ.i · ˈoʊ.vɚ.læp/',
          tip: { vi: 'Nhấn âm JEK trong "tra-JEC-to-ry" và âm đầu O trong danh từ "O-ver-lap".', en: 'Stress JEK in tra-JEC-to-ry and O in the noun O-ver-lap.' },
          example: 'trajectory · overlap · sounding board',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sophia (SVP Strategy)', text: 'That panel on AI governance moved quickly. What stood out to you most?' },
        { speaker: 'B', speakerLabel: 'You (Senior Lead)', text: 'I appreciated how the speakers read the room—moving past hype to real accountability and cross-functional buy-in.' },
        { speaker: 'A', speakerLabel: 'Sophia (SVP Strategy)', text: 'Agreed. By the way, I am Sophia Lim—what is your signature focus right now?' },
        { speaker: 'B', speakerLabel: 'You (Senior Lead)', text: 'Nice to meet you, Sophia. My narrative centers on turning messy regional expansions into disciplined, repeatable playbooks.' },
        { speaker: 'A', speakerLabel: 'Sophia (SVP Strategy)', text: 'Interesting overlap—we are entering two ASEAN markets next year and still debating local autonomy.' },
        { speaker: 'B', speakerLabel: 'You (Senior Lead)', text: 'Great synergy. Let me follow up tomorrow with our governance checklist, and I would love to stay in touch as a sounding board.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt kết nối chiến lược cùng SVP Sophia và tự chấm điểm phong thái C1.', en: 'Complete the 6-turn summit networking dialogue with SVP Sophia and self-assess.' },
      ],
      voicePromptEn: 'Given the strategic overlap in our trajectories, let us stay in touch so I can share that checklist and act as a sounding board.',
      voicePromptVi: 'Với điểm giao thoa chiến lược trong quỹ đạo phát triển của hai bên, hãy giữ liên lạc để tôi gửi chị danh mục kiểm tra đó và cùng trao đổi phản biện ý tưởng.',
      nextDayTeaser: { vi: 'Tuần 306: Checkpoint 27 · Ôn tập C1 Tuần 297–305!', en: 'Week 306: Checkpoint 27 · C1 Weeks 297–305 Review!' },
      rolePlay: {
        scenario: {
          vi: 'Trò chuyện kết nối cấp cao giờ giải lao cùng Phó Chủ tịch Chiến lược Sophia Lim tại Hội nghị Lãnh đạo.',
          en: 'Executive Summit Networking: Building strategic rapport with SVP of Strategy Sophia Lim during coffee break.',
        },
        partnerName: 'Sophia Lim (SVP of Strategy)',
        learnerRole: 'Giám đốc Điều hành Khu vực (Regional Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Great panel—though I noticed the moderator had to read the room carefully when the budget question came up. What was your takeaway?',
            vi: 'Phiên thảo luận rất hay—dù tôi để ý người điều phối phải quan sát bầu không khí rất kỹ khi câu hỏi ngân sách được nêu ra. Góc nhìn của bạn là gì?',
          },
          {
            speaker: 'learner',
            en: 'I caught that subtext too. The panel showed real poise by anchoring on customer retention rather than getting pulled into defensive cost debates.',
            vi: 'Tôi cũng bắt được hàm ý đó. Các diễn giả thể hiện sự điềm tĩnh rất tốt khi neo lại câu chuyện giữ chân khách hàng thay vì bị cuốn vào tranh luận chi phí mang tính phòng thủ.',
            hint: { vi: 'Dùng "subtext", "poise", và "anchoring".', en: 'Comment on subtext, poise, and anchoring.' },
          },
          {
            speaker: 'partner',
            en: 'Spot on. I am Sophia—I oversee corporate strategy across APAC. What differentiates the work your team is leading?',
            vi: 'Rất chính xác. Tôi là Sophia—tôi phụ trách chiến lược tập đoàn khu vực APAC. Điều gì tạo nên sự khác biệt trong công việc đội ngũ của bạn?',
          },
          {
            speaker: 'learner',
            en: 'Pleasure to meet you, Sophia. My signature focus is bridging strategy and execution—turning cross-border rollouts into repeatable systems that cut friction.',
            vi: 'Rất hân hạnh được gặp chị, Sophia. Trọng tâm đặc trưng của tôi là kết nối chiến lược và thực thi—biến các đợt triển khai xuyên biên giới thành hệ thống lặp lại được để giảm ma sát vận hành.',
            hint: { vi: 'Chia sẻ câu chuyện thương hiệu với "signature", "cross-border", hoặc "differentiate".', en: 'Deliver a concise narrative using signature strength and outcomes.' },
          },
          {
            speaker: 'partner',
            en: 'There is real overlap in our trajectories—we are scaling into Vietnam and Indonesia next year and trying to avoid change fatigue locally.',
            vi: 'Có điểm giao thoa thực sự trong quỹ đạo của hai bên đấy—năm tới chúng tôi mở rộng sang Việt Nam và Indonesia và đang cố tránh sự mệt mỏi vì thay đổi tại địa phương.',
          },
          {
            speaker: 'learner',
            en: 'I see genuine synergy there. Let me follow up tomorrow with a brief thought-leadership note on local champions, and let us stay in touch as a sounding board.',
            vi: 'Tôi thấy sự cộng hưởng rất rõ ở đây. Ngày mai tôi xin phép gửi chị bản ghi chú ngắn về cách xây dựng nhân sự tiên phong địa phương, và mong hai bên giữ liên lạc để trao đổi phản biện ý tưởng.',
            hint: { vi: 'Dùng "synergy", "follow up", "thought-leadership", "stay in touch", và "sounding board".', en: 'Offer mutual value, a follow-up, and stay in touch as a sounding board.' },
          },
        ],
      },
      rubricCriteria: [
        { id: 'w305-c1', label: { vi: 'Phong thái đĩnh đạc & Nhịp nói', en: 'Gravitas & Measured Cadence' }, description: { vi: 'Nói điềm tĩnh, hạ giọng cuối câu khẳng định, không vội vã.', en: 'Spoke with unhurried cadence, poised pauses, and steady pitch.' }, maxPoints: 5 },
        { id: 'w305-c2', label: { vi: 'Câu chuyện thương hiệu súc tích', en: 'Concise Leadership Narrative' }, description: { vi: 'Nêu rõ thế mạnh đặc trưng và tác động kinh doanh trong 2 câu gọn.', en: 'Articulated signature strength and business value concisely.' }, maxPoints: 5 },
        { id: 'w305-c3', label: { vi: 'Kết nối giá trị hai chiều', en: 'Mutual-Value Networking' }, description: { vi: 'Biết đọc hàm ý, tìm điểm giao thoa (synergy) và hẹn follow-up thực chất.', en: 'Identified synergy and offered concrete reciprocal follow-up.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_306 = buildWeekLessons({
  weekNumber: 306,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 27 · Ôn tập C1 Tuần 297–305',
  weekTitleEn: 'Checkpoint 27 · C1 Weeks 297–305 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint27-executive-framing-bluf',
      title: { vi: 'Ôn tập C1: Khung tư duy điều hành & Đề xuất BLUF', en: 'C1 Review: Executive Framing & BLUF Proposals' },
      subtitle: { vi: 'synthesize, premise, cohesive, overarching', en: 'Integrate executive clarity across strategic memos and briefings' },
      goal: {
        vi: 'Tổng hợp toàn bộ kỹ năng cấu trúc lập luận C1 (Tuần 297–305) thành khung trình bày nhất quán và sắc bén.',
        en: 'Synthesize C1 executive framing skills from Weeks 297–305 into cohesive, decision-ready briefings.',
      },
      intro: {
        vi: 'Chào mừng đến Tuần 306 — Checkpoint 27! Chặng Tuần 297–305 đưa bạn bước hẳn vào năng lực điều hành C1: từ viết đề xuất chiến lược BLUF, bán hàng tư vấn B2B, dẫn dắt thay đổi tổ chức đến phong thái lãnh đạo cấp cao. Hôm nay ta củng cố nền tảng tư duy khung tổng thể.',
        en: 'Welcome to Week 306 — Checkpoint 27! Weeks 297–305 elevated your English into C1 executive territory: strategic memos, consultative B2B discovery, change leadership, and boardroom presence. Today we sharpen overarching structural synthesis.',
      },
      vocab: [
        { en: 'synthesize', ipa: '/ˈsɪn.θə.saɪz/', vi: 'tổng hợp đa nguồn thành luận điểm mạch lạc', example: 'Great leaders synthesize competing departmental reports into a single strategic direction.', exampleVi: 'Lãnh đạo giỏi biết tổng hợp các báo cáo trái chiều thành một định hướng chiến lược thống nhất.' },
        { en: 'premise', ipa: '/ˈprem.ɪs/', vi: 'tiền đề, giả định nền tảng của lập luận', example: 'Before debating tactics, verify whether everyone accepts the core financial premise.', exampleVi: 'Trước khi tranh luận chiến thuật, hãy kiểm tra xem mọi người có đồng ý tiền đề tài chính cốt lõi không.' },
        { en: 'cohesive', ipa: '/koʊˈhiː.sɪv/', vi: 'gắn kết chặt chẽ, mạch lạc thống nhất', example: 'Linking sales discovery notes directly to the executive memo created a cohesive pitch.', exampleVi: 'Gắn kết ghi chú khám phá bán hàng trực tiếp vào bản ghi nhớ điều hành tạo nên bài trình bày chặt chẽ.' },
        { en: 'overarching', ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/', vi: 'bao trùm, mang tính định hướng tổng thể', example: 'Our overarching priority this year is profitable retention rather than unbridled expansion.', exampleVi: 'Ưu tiên bao trùm năm nay của chúng tôi là giữ chân khách hàng sinh lời thay vì mở rộng ồ ạt.' },
      ],
      patterns: [
        {
          en: 'To [synthesize] these threads into a [cohesive] proposal, our [overarching] [premise] is that margin discipline drives growth.',
          vi: 'Để [tổng hợp] các mạch ý này thành đề xuất [chặt chẽ], [tiền đề] [bao trùm] của chúng tôi là kỷ luật biên lợi nhuận sẽ dẫn dắt tăng trưởng.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · cohesive /koʊˈhiː.sɪv/',
          ipa: '/ˈsɪn.θə.saɪz · koʊˈhiː.sɪv/',
          tip: { vi: 'Nhấn âm SIN trong "SYN-the-size" (/θ/ thổi nhẹ đầu lưỡi) và HEE trong "co-HE-sive".', en: 'Stress SIN in SYN-the-size with a crisp /θ/, and HEE in co-HE-sive.' },
          example: 'synthesize · premise · cohesive',
        },
      ],
      audioLines: [
        'Checkpoint 27 tests whether you can connect strategy, persuasion, and presence under one roof.',
        'Every high-stakes briefing begins by testing the core premise before diving into spreadsheets.',
        'Synthesize customer pain points, risk trade-offs, and ROI into a single cohesive narrative.',
        'Keep one overarching priority visible so senior audiences never lose the thread.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và tóm tắt trong 30 giây ưu tiên bao trùm (overarching priority) cho dự án lớn nhất của bạn hiện nay.', en: 'Listen and summarize in 30 seconds the overarching priority of your biggest current initiative.' },
      ],
      voicePromptEn: 'To synthesize our review into a cohesive plan, let us test the overarching premise before locking in next quarter’s budget.',
      voicePromptVi: 'Để tổng hợp phần rà soát thành một kế hoạch chặt chẽ, hãy kiểm chứng tiền đề bao trùm trước khi chốt ngân sách quý tới.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Nghe C1 — Đọc vị hàm ý, phản đối & Tín hiệu lãnh đạo!', en: 'Day 2: C1 Listening Review — Decoding subtext, objections & executive cues!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint27-diagnostic-listening-signals',
      title: { vi: 'Ôn tập Nghe C1: Đọc vị hàm ý, phản đối & Tín hiệu lãnh đạo', en: 'C1 Listening Review: Decoding Subtext, Objections & Cues' },
      subtitle: { vi: 'nuance, discrepancy, underlying, implication', en: 'Catch subtle executive warnings and hidden buyer objections' },
      goal: {
        vi: 'Luyện nghe C1 phân biệt độ vênh dữ liệu, hàm ý phản đối và hệ quả ẩn trong các cuộc họp điều hành.',
        en: 'Sharpen C1 listening to catch data discrepancies, subtle objections, and strategic implications.',
      },
      intro: {
        vi: 'Ở cấp độ C1, bài nghe không còn dừng ở việc nghe từng từ khóa—bạn phải phát hiện ra độ vênh (discrepancy), nguyên nhân ẩn bên dưới (underlying) và hệ quả thực tế (implication) đằng sau những câu nói lịch sự.',
        en: 'At C1 level, listening goes beyond catching keywords—you must spot discrepancies, underlying motives, and strategic implications hidden inside polite executive dialogue.',
      },
      vocab: [
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế trong ngữ điệu hoặc nghĩa', example: 'Missing a single nuance in the client’s tone can lead you to misread urgency.', exampleVi: 'Bỏ lỡ một sắc thái nhỏ trong giọng điệu khách hàng có thể khiến bạn đánh giá sai mức độ khẩn cấp.' },
        { en: 'discrepancy', ipa: '/dɪˈskrep.ən.si/', vi: 'sự chênh lệch, bất nhất giữa hai nguồn thông tin', example: 'Finance flagged a seven-percent discrepancy between projected and billed utilization.', exampleVi: 'Tài chính đã đánh dấu mức chênh lệch bảy phần trăm giữa mức sử dụng dự kiến và hóa đơn thực tế.' },
        { en: 'underlying', ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ/', vi: 'ẩn sâu bên dưới, cốt lõi bên trong', example: 'The underlying concern was not price—it was fear of disrupting Q4 fulfillment.', exampleVi: 'Mối lo ẩn sâu bên dưới không phải là giá—mà là nỗi sợ làm gián đoạn giao hàng Quý 4.' },
        { en: 'implication', ipa: '/ˌɪm.pləˈkeɪ.ʃən/', vi: 'hệ quả gián tiếp, điều suy ra có ảnh hưởng', example: 'Have we modeled the staffing implication if enterprise churn stays flat?', exampleVi: 'Chúng ta đã mô hình hóa hệ quả nhân sự nếu tỷ lệ rời bỏ của khách doanh nghiệp giữ nguyên chưa?' },
      ],
      patterns: [
        {
          en: 'Behind that [discrepancy], the [underlying] [implication] is that regional teams need clearer onboarding support.',
          vi: 'Đằng sau [sự chênh lệch] đó, [hệ quả] [ẩn bên dưới] là các đội ngũ khu vực cần hỗ trợ hội nhập rõ ràng hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'discrepancy /dɪˈskrep.ən.si/ · implication /ˌɪm.pləˈkeɪ.ʃən/',
          ipa: '/dɪˈskrep.ən.si · ˌɪm.pləˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm KREP trong "dis-CREP-an-cy" và KAY trong "im-pli-CA-tion".', en: 'Stress CREP in dis-CREP-an-cy and KAY in im-pli-CA-tion.' },
          example: 'discrepancy · underlying · implication',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nora (VP Finance)', text: 'Your regional proposal shows strong adoption, yet there is a noticeable discrepancy in the Q2 support hours.' },
        { speaker: 'B', speakerLabel: 'Khai (Advisor)', text: 'Sharp catch—the underlying driver was manual ticket routing during week two, not the software itself.' },
        { speaker: 'A', speakerLabel: 'Nora (VP Finance)', text: 'Fair enough, though the implication for our operating budget is real if that manual step persists.' },
        { speaker: 'B', speakerLabel: 'Khai (Advisor)', text: 'Agreed—which is why our contingency plan automates routing before Phase Two begins.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Nora và Khải rồi hoàn thành bài kiểm tra nghe hiểu C1 gồm 3 câu.', en: 'Listen to Nora and Khai and complete the 3-item C1 listening review quiz.' },
      ],
      voicePromptEn: 'Spotting that nuance early lets us address the underlying discrepancy before its budget implication compounds.',
      voicePromptVi: 'Nhận ra sắc thái đó sớm giúp chúng ta xử lý sự chênh lệch cốt lõi trước khi hệ quả ngân sách cộng dồn.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập C1 — Bán hàng tư vấn & Thuyết phục đa bên!', en: 'Day 3: C1 Review — Consultative discovery & stakeholder persuasion!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn đối thoại rà soát số liệu và chọn đáp án đúng.', en: 'Listen to the executive review exchange and choose the best answer.' },
        items: [
          {
            id: 'w306d2-q1',
            audioText: 'Your regional proposal shows strong adoption, yet there is a noticeable discrepancy in the Q2 support hours.',
            question: { vi: 'Nora phát hiện vấn đề gì khi rà soát đề xuất?', en: 'What issue does Nora point out in the regional proposal?' },
            options: [
              'Adoption rates dropped to zero in Q2',
              'An unexplained gap in Q2 support-hour figures',
              'Missing legal signatures on vendor contracts',
              'Excessive travel expenses in Q1',
            ],
            correctIndex: 1,
            explanation: { vi: 'Nora chỉ ra có sự chênh lệch đáng chú ý trong số giờ hỗ trợ Quý 2.', en: 'Nora flags a noticeable discrepancy in the Q2 support hours.' },
          },
          {
            id: 'w306d2-q2',
            audioText: 'The underlying driver was manual ticket routing during week two, not the software itself.',
            question: { vi: 'Nguyên nhân cốt lõi bên dưới sự chênh lệch giờ hỗ trợ là gì?', en: 'What was the underlying cause of the extra support hours?' },
            options: [
              'Software server outages during launch week',
              'Manual ticket routing during the second week',
              'Lack of customer demand for the portal',
              'Understaffed marketing teams',
            ],
            correctIndex: 1,
            explanation: { vi: 'Khải giải thích nguyên nhân nằm ở khâu phân luồng ticket thủ công trong tuần thứ hai.', en: 'Khai clarifies that manual ticket routing in week two drove the discrepancy.' },
          },
          {
            id: 'w306d2-q3',
            audioText: 'Which is why our contingency plan automates routing before Phase Two begins.',
            question: { vi: 'Khải cam kết xử lý hệ quả ngân sách này bằng cách nào?', en: 'How does Khai resolve Nora’s concern about the budget implication?' },
            options: [
              'By requesting extra headcount for manual sorting',
              'By automating routing under the contingency plan prior to Phase Two',
              'By canceling Phase Two completely',
              'By shifting support hours to next fiscal year',
            ],
            correctIndex: 1,
            explanation: { vi: 'Kế hoạch dự phòng sẽ tự động hóa khâu phân luồng trước khi Giai đoạn Hai bắt đầu.', en: 'Their contingency plan automates routing before Phase Two starts.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint27-consultative-persuasion-review',
      title: { vi: 'Ôn tập C1: Tư vấn B2B & Thuyết phục đa bên', en: 'C1 Review: Consultative Discovery & Stakeholder Persuasion' },
      subtitle: { vi: 'diagnose, alignment, reciprocal, substantive', en: 'Connect client discovery insights with internal executive consensus' },
      goal: {
        vi: 'Liên kết kỹ năng chẩn đoán nhu cầu khách hàng B2B với khả năng xây dựng đồng thuận thực chất trong nội bộ.',
        en: 'Bridge B2B diagnostic discovery with substantive internal stakeholder alignment.',
      },
      intro: {
        vi: 'Người làm chiến lược giỏi phát hiện ra rằng thuyết phục khách hàng bên ngoài và thuyết phục đồng nghiệp bên trong dùng chung một gốc rễ: chẩn đoán trước khi kê đơn (diagnose before prescribing) và tạo sự đồng bộ có chiều sâu (substantive alignment).',
        en: 'Great leaders discover that external B2B discovery and internal persuasion share the same DNA: diagnose before prescribing, and build substantive, reciprocal alignment.',
      },
      vocab: [
        { en: 'diagnose', ipa: '/ˌdaɪ.əɡˈnoʊz/', vi: 'chẩn đoán kỹ nguyên nhân trước khi đề xuất giải pháp', example: 'Consultative leaders diagnose workflow bottlenecks before pitching any software change.', exampleVi: 'Lãnh đạo tư vấn chẩn đoán nút thắt quy trình trước khi đề xuất bất kỳ thay đổi phần mềm nào.' },
        { en: 'alignment', ipa: '/əˈlaɪn.mənt/', vi: 'sự đồng bộ, thống nhất mục tiêu giữa các bên', example: 'True alignment means Sales and Delivery share the exact same customer success metric.', exampleVi: 'Sự đồng bộ thực sự nghĩa là Kinh doanh và Triển khai dùng chung đúng một chỉ số thành công của khách hàng.' },
        { en: 'reciprocal', ipa: '/rɪˈsɪp.rə.kəl/', vi: 'có tính tương hỗ hai chiều, đôi bên cùng có lợi', example: 'A reciprocal pilot agreement pairs client data access with discounted onboarding.', exampleVi: 'Thỏa thuận thử nghiệm tương hỗ gắn quyền tiếp cận dữ liệu khách hàng với ưu đãi chi phí triển khai.' },
        { en: 'substantive', ipa: '/ˈsʌb.stən.tɪv/', vi: 'có thực chất, đi thẳng vào nội dung cốt lõi (không hình thức)', example: 'Let us shift from polite updates to a substantive discussion of margin trade-offs.', exampleVi: 'Hãy chuyển từ cập nhật xã giao sang thảo luận thực chất về sự đánh đổi biên lợi nhuận.' },
      ],
      patterns: [
        {
          en: 'Once we [diagnose] the real constraint, we can drive [substantive] [alignment] around a [reciprocal] pilot.',
          vi: 'Khi đã [chẩn đoán] đúng điểm nghẽn thật sự, ta có thể thúc đẩy [sự đồng bộ] [thực chất] quanh một thử nghiệm [tương hỗ hai chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'diagnose /ˌdaɪ.əɡˈnoʊz/ · substantive /ˈsʌb.stən.tɪv/',
          ipa: '/ˌdaɪ.əɡˈnoʊz · ˈsʌb.stən.tɪv/',
          tip: { vi: 'Nhấn âm NOZE trong "di-ag-NOSE" và SUB trong "SUB-stan-tive".', en: 'Stress NOSE in di-ag-NOSE and SUB in SUB-stan-tive.' },
          example: 'diagnose · alignment · substantive',
        },
      ],
      audioLines: [
        'Whether facing a prospective client or a skeptical VP, diagnose the root friction before proposing.',
        'Superficial agreement collapses quickly; aim for substantive alignment on real trade-offs.',
        'Reciprocal commitments—where each side owns clear milestones—keep pilots from drifting.',
        'Diagnostic clarity earns both commercial wins and internal executive trust.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện 1 câu chuyển từ cập nhật hình thức sang thảo luận thực chất (substantive).', en: 'Listen and practice one sentence shifting a meeting from surface updates to substantive alignment.' },
      ],
      voicePromptEn: 'Before pitching solutions, let us diagnose the constraint together so we reach substantive, reciprocal alignment.',
      voicePromptVi: 'Trước khi đề xuất giải pháp, hãy cùng chẩn đoán điểm nghẽn để đạt được sự đồng bộ thực chất và tương hỗ hai chiều.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập C1 — Dẫn dắt thay đổi & Bản lĩnh tổ chức!', en: 'Day 4: C1 Review — Change leadership & organizational resilience!' },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint27-change-leadership-resilience',
      title: { vi: 'Ôn tập C1: Dẫn dắt thay đổi & Xử lý khủng hoảng tổ chức', en: 'C1 Review: Change Leadership & Navigating Pushback' },
      subtitle: { vi: 'stewardship, reconcile, resilience, mandate', en: 'Balance executive mandate with cross-team trust during transformation' },
      goal: {
        vi: 'Dung hòa các ưu tiên xung đột và thể hiện tinh thần trách nhiệm lãnh đạo (stewardship) khi dẫn dắt chuyển đổi.',
        en: 'Reconcile competing priorities and demonstrate executive stewardship through organizational shifts.',
      },
      intro: {
        vi: 'Chuyển đổi tổ chức hiếm khi đi theo đường thẳng. Để giữ vững năng lực lãnh đạo C1, bạn cần biết dung hòa (reconcile) lợi ích đối nghịch, nuôi dưỡng sức bền đội ngũ (resilience) và thực thi nhiệm vụ chiến lược (mandate) với tinh thần bảo vệ chung (stewardship).',
        en: 'Organizational change rarely follows a straight line. At C1, leaders reconcile competing team interests, build resilience against fatigue, and execute their mandate with visible stewardship.',
      },
      vocab: [
        { en: 'stewardship', ipa: '/ˈstuː.ɚd.ʃɪp/', vi: 'tinh thần quản trị có trách nhiệm với tài sản & con người chung', example: 'True stewardship means protecting long-term team health, not just quarterly optics.', exampleVi: 'Quản trị có trách nhiệm thật sự nghĩa là bảo vệ sức khỏe dài hạn của đội ngũ chứ không chỉ làm đẹp số liệu quý.' },
        { en: 'reconcile', ipa: '/ˈrek.ən.saɪl/', vi: 'dung hòa, hòa giải các yêu cầu tưởng như mâu thuẫn', example: 'The steering memo reconciled Finance’s cost cap with Engineering’s reliability goals.', exampleVi: 'Bản ghi nhớ điều hành đã dung hòa mức trần chi phí của Tài chính với mục tiêu độ tin cậy của Kỹ thuật.' },
        { en: 'resilience', ipa: '/rɪˈzɪl.jəns/', vi: 'sức bền, khả năng phục hồi và thích nghi trước biến động', example: 'Transparent retrospectives build operational resilience when market plans shift unexpectedly.', exampleVi: 'Các buổi tổng kết minh bạch xây dựng sức bền vận hành khi kế hoạch thị trường biến động bất ngờ.' },
        { en: 'mandate', ipa: '/ˈmæn.deɪt/', vi: 'nhiệm vụ, thẩm quyền chiến lược được giao phó', example: 'Our board mandate is clear: simplify regional operations without losing enterprise velocity.', exampleVi: 'Nhiệm vụ từ hội đồng rất rõ: đơn giản hóa vận hành khu vực mà không làm chậm tốc độ phục vụ khách doanh nghiệp.' },
      ],
      patterns: [
        {
          en: 'Executing this [mandate] with real [stewardship] requires us to [reconcile] speed with operational [resilience].',
          vi: 'Thực thi [nhiệm vụ chiến lược] này với [tinh thần quản trị trách nhiệm] đòi hỏi ta phải [dung hòa] giữa tốc độ và [sức bền] vận hành.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˈrek.ən.saɪl · rɪˈzɪl.jəns/',
          tip: { vi: 'Nhấn âm REK trong "REC-on-cile" (/saɪl/) và ZIL trong "re-SIL-ience".', en: 'Stress REK in REC-on-cile and ZIL in re-SIL-ience.' },
          example: 'reconcile · resilience · stewardship',
        },
      ],
      audioLines: [
        'Executive stewardship balances today’s quarterly targets against long-term organizational trust.',
        'Use transparent dialogue to reconcile conflicting priorities across finance, sales, and engineering.',
        'Resilience grows when teams see clear contingency plans rather than blind optimism.',
        'Frame your leadership mandate around shared customer value so every department pulls together.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 1 tình huống bạn từng dung hòa (reconcile) hai mục tiêu xung đột tại nơi làm việc.', en: 'Listen and describe one moment you helped reconcile two conflicting team priorities.' },
      ],
      voicePromptEn: 'Good stewardship means reconciling short-term urgency with long-term resilience as we deliver on our board mandate.',
      voicePromptVi: 'Quản trị có trách nhiệm nghĩa là dung hòa sự cấp bách ngắn hạn với sức bền dài hạn khi thực thi nhiệm vụ từ hội đồng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài trình bày điều hành C1 tổng hợp không nhìn giấy!', en: 'Day 5: Unscripted C1 executive capstone briefing!' },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint27-executive-capstone-briefing',
      title: { vi: 'Tổng hợp C1: Bài trình bày điều hành 2 phút không nhìn giấy', en: 'C1 Capstone: 2-Minute Unscripted Executive Briefing' },
      subtitle: { vi: 'articulacy, conviction, culmination, command', en: 'Deliver a polished executive briefing uniting Tuần 297–305' },
      goal: {
        vi: 'Trình bày mạch lạc trong 1–2 phút kết nối đề xuất BLUF, góc nhìn khách hàng B2B, quản trị thay đổi và phong thái C1.',
        en: 'Deliver a 1–2 minute unscripted briefing weaving together BLUF proposals, B2B insights, change buy-in, and poise.',
      },
      intro: {
        vi: 'Đây là điểm hội tụ (culmination) của chặng Tuần 297–305! Hôm nay bạn luyện nói liền mạch bài trình bày điều hành với độ rõ ràng sắc sảo (articulacy), niềm tin vững chắc (conviction) và sự làm chủ hoàn toàn phòng họp (command).',
        en: 'Today is the culmination of Weeks 297–305! You synthesize everything into a crisp executive briefing delivered with articulacy, quiet conviction, and effortless command of the room.',
      },
      vocab: [
        { en: 'articulacy', ipa: '/ɑːrˈtɪk.jə.lə.si/', vi: 'khả năng diễn đạt mạch lạc, chuẩn xác ở mức cao', example: 'Her articulacy during Q&A turned skeptical investors into active champions.', exampleVi: 'Khả năng diễn đạt mạch lạc của cô ấy trong phần hỏi đáp đã biến các nhà đầu tư hoài nghi thành người ủng hộ tích cực.' },
        { en: 'conviction', ipa: '/kənˈvɪk.ʃən/', vi: 'niềm tin xác tín vững vàng vào định hướng', example: 'Speak with quiet conviction backed by evidence rather than theatrical volume.', exampleVi: 'Hãy nói bằng niềm tin xác tín điềm tĩnh có bằng chứng hậu thuẫn thay vì lên giọng phô trương.' },
        { en: 'culmination', ipa: '/ˌkʌl.məˈneɪ.ʃən/', vi: 'đỉnh cao, kết quả hội tụ của cả một quá trình', example: 'This board charter represents the culmination of six months of cross-functional alignment.', exampleVi: 'Bản hiến chương hội đồng này là kết quả hội tụ của sáu tháng đồng bộ liên phòng ban.' },
        { en: 'command', ipa: '/kəˈmænd/', vi: 'sự làm chủ hoàn toàn (ngôn ngữ, dữ liệu, tình huống)', example: 'His calm command of regional unit economics ended debate within five minutes.', exampleVi: 'Sự làm chủ điềm tĩnh của anh ấy đối với kinh tế đơn vị khu vực đã chấm dứt tranh luận trong năm phút.' },
      ],
      patterns: [
        {
          en: 'As the [culmination] of our cross-functional review, I present this [BLUF] roadmap with full [conviction] and [command] of the risks.',
          vi: 'Là [kết quả hội tụ] của quá trình rà soát liên phòng ban, tôi trình bày lộ trình [BLUF] này với đầy đủ [niềm tin xác tín] và sự [làm chủ] mọi rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'conviction /kənˈvɪk.ʃən/ · culmination /ˌkʌl.məˈneɪ.ʃən/',
          ipa: '/kənˈvɪk.ʃən · ˌkʌl.məˈneɪ.ʃən/',
          tip: { vi: 'Nhấn âm VIK trong "con-VIC-tion" và NAY trong "cul-mi-NA-tion".', en: 'Stress VIK in con-VIC-tion and NAY in cul-mi-NA-tion.' },
          example: 'conviction · culmination · articulacy',
        },
      ],
      audioLines: [
        'Lead your executive briefing with the bottom line up front in one crisp sentence.',
        'Ground your case in verified buyer pain points and honest strategic trade-offs.',
        'Show how phased milestones and peer champions mitigate change fatigue across teams.',
        'Deliver your closing recommendation with measured cadence, quiet conviction, and natural command.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu định hướng và tự thu âm bài nói tổng hợp 60–90 giây chỉ dựa vào 4 từ khóa: BLUF · Discovery · Buy-In · Poise.', en: 'Listen and record a 60–90s unscripted briefing using only 4 keywords: BLUF · Discovery · Buy-In · Poise.' },
      ],
      voicePromptEn: 'As the culmination of our C1 work, I can brief senior stakeholders with articulacy, quiet conviction, and full command.',
      voicePromptVi: 'Là kết quả hội tụ của chặng C1, tôi có thể trình bày trước các bên liên quan cấp cao với sự mạch lạc, niềm tin xác tín điềm tĩnh và bản lĩnh làm chủ.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint 27 Speed Drill tổng hợp toàn chặng!', en: 'Day 6: Checkpoint 27 Integrated Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week306-speed-drill',
      title: { vi: 'Checkpoint 27 Speed Drill: Phản xạ điều hành tổng hợp C1', en: 'Checkpoint 27 Speed Drill: Integrated C1 Executive Reflex' },
      subtitle: { vi: 'extemporaneous, decisive, tactful, precision', en: 'Handle cross-domain C1 executive prompts in 8 seconds' },
      goal: {
        vi: 'Phản xạ ứng biến không cần chuẩn bị trước (extemporaneous) qua cả 4 kỹ năng: BLUF, B2B, Change & Executive Presence.',
        en: 'Deliver decisive, tactful extemporaneous responses across memos, B2B sales, change buy-in, and presence.',
      },
      intro: {
        vi: 'Bước vào Checkpoint 27 Speed Drill! Các câu hỏi hôm nay kiểm tra phản xạ tổng hợp cả chặng Tuần 297–305: quyết đoán (decisive), khéo léo (tactful), chuẩn xác (precision) và ứng biến tức thì trong 8 giây.',
        en: 'Welcome to Checkpoint 27 Speed Drill! Today’s prompts test your integrated C1 reflex—extemporaneous, decisive, tactful, and delivered with executive precision in 8 seconds.',
      },
      vocab: [
        { en: 'extemporaneous', ipa: '/ekˌstem.pəˈreɪ.ni.əs/', vi: 'ứng biến nói ngay không cần kịch bản soạn sẵn', example: 'Extemporaneous Q&A answers reveal true mastery far better than memorized slides.', exampleVi: 'Câu trả lời ứng biến trực tiếp bộc lộ sự làm chủ thực sự rõ hơn nhiều so với slide học thuộc.' },
        { en: 'decisive', ipa: '/dɪˈsaɪ.sɪv/', vi: 'quyết đoán, dứt khoát đúng lúc', example: 'Boards back leaders who stay decisive while openly acknowledging downside caveats.', exampleVi: 'Hội đồng ủng hộ những lãnh đạo giữ sự quyết đoán trong khi vẫn thẳng thắn thừa nhận rủi ro.' },
        { en: 'tactful', ipa: '/ˈtækt.fəl/', vi: 'khéo léo, tinh tế giữ thể diện cho đối tác', example: 'A tactful correction preserves coalition harmony even during heated budget reviews.', exampleVi: 'Lời chỉnh sửa khéo léo giữ được hòa khí liên minh ngay cả trong buổi rà soát ngân sách căng thẳng.' },
        { en: 'precision', ipa: '/prɪˈsɪʒ.ən/', vi: 'độ chuẩn xác cao về số liệu và câu chữ', example: 'Replacing vague estimates with fiscal precision instantly raises CFO confidence.', exampleVi: 'Thay ước lượng mơ hồ bằng độ chuẩn xác tài chính lập tức nâng cao niềm tin của CFO.' },
      ],
      patterns: [
        {
          en: 'Even in an [extemporaneous] exchange, pairing [tactful] framing with fiscal [precision] sounds naturally [decisive].',
          vi: 'Ngay cả khi [ứng biến trực tiếp], kết hợp diễn đạt [khéo léo] với [độ chuẩn xác] tài chính sẽ tạo cảm giác [quyết đoán] tự nhiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'extemporaneous /ekˌstem.pəˈreɪ.ni.əs/ · precision /prɪˈsɪʒ.ən/',
          ipa: '/ekˌstem.pəˈreɪ.ni.əs · prɪˈsɪʒ.ən/',
          tip: { vi: 'Nhấn âm RAY trong "ex-tem-po-RA-ne-ous" và SIZH (/ʒ/) trong "pre-CI-sion".', en: 'Stress RAY in ex-tem-po-RA-ne-ous and SIZH (/ʒ/) in pre-CI-sion.' },
          example: 'extemporaneous · decisive · precision',
        },
      ],
      audioLines: [
        'Extemporaneous fluency comes from clear mental frameworks, not memorized paragraphs.',
        'Pair tactful acknowledgment with decisive recommendations whenever time is short.',
        'Precision in numbers and verbs keeps senior audiences engaged without extra explanation.',
        'Pause, breathe, and let your closing cadence land cleanly.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill tổng hợp C1 trong 8 giây mỗi câu.', en: 'Complete all 3 integrated C1 Speed Drill prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'Even in extemporaneous board Q&A, tactful framing and verbal precision keep your answers calm and decisive.',
      voicePromptVi: 'Ngay cả khi hỏi đáp ứng biến trước hội đồng, cách diễn đạt khéo léo và độ chuẩn xác câu chữ giúp câu trả lời luôn điềm tĩnh và quyết đoán.',
      nextDayTeaser: { vi: 'Ngày 7: Hội đồng Đánh giá Nói C1 Checkpoint 27!', en: 'Day 7: Checkpoint 27 C1 Executive Board Assessment!' },
      speedDrill: [
        {
          id: 'w306-sd1',
          promptEn: 'A board member asks why your strategic proposal matters right now instead of waiting six months.',
          promptVi: 'Thành viên hội đồng hỏi vì sao đề xuất chiến lược của bạn cần làm ngay bây giờ thay vì đợi sáu tháng nữa.',
          sampleAnswerEn: 'Waiting increases our opportunity cost by fifteen percent quarterly, whereas a phased pilot mitigates risk and reaches payback inside eight months.',
          sampleAnswerVi: 'Chờ đợi làm tăng chi phí cơ hội 15% mỗi quý, trong khi thử nghiệm theo giai đoạn giúp giảm rủi ro và hoàn vốn trong tám tháng.',
          targetSeconds: 8,
        },
        {
          id: 'w306-sd2',
          promptEn: 'A B2B prospect says they like your solution but their team is exhausted from recent software changes.',
          promptVi: 'Khách hàng B2B nói họ thích giải pháp của bạn nhưng đội ngũ đang kiệt sức vì đổi phần mềm gần đây.',
          sampleAnswerEn: 'I acknowledge that change fatigue—let us co-design a thirty-day pilot with peer champions and zero disruption to daily shifts.',
          sampleAnswerVi: 'Tôi thấu hiểu sự mệt mỏi thay đổi đó—hãy cùng thiết kế thử nghiệm 30 ngày với nhân sự tiên phong và không làm xáo trộn ca làm việc hàng ngày.',
          targetSeconds: 8,
        },
        {
          id: 'w306-sd3',
          promptEn: 'Two senior directors start arguing over conflicting forecasts in a meeting you are facilitating. Interject smoothly.',
          promptVi: 'Hai giám đốc bắt đầu tranh cãi về hai bản dự báo lệch nhau trong cuộc họp bạn điều phối. Hãy xen lời khéo léo.',
          sampleAnswerEn: 'If I may interject—let us anchor on our shared Q4 goal, reconcile the baseline discrepancy offline, and decide the pilot scope today.',
          sampleAnswerVi: 'Xin phép góp ý ngắn—hãy neo vào mục tiêu chung Quý 4, đối chiếu chênh lệch số liệu cơ sở sau cuộc họp và chốt phạm vi thử nghiệm hôm nay.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week306-roleplay',
      title: { vi: 'Checkpoint 27: Hội đồng chiến lược C1', en: 'Checkpoint 27 Role-Play: C1 Executive Board Review' },
      subtitle: { vi: 'Bài kiểm tra nói tổng hợp 6 lượt cùng Chủ tịch Hội đồng Arthur', en: '6-turn C1 capstone review with Board Chair Arthur' },
      goal: {
        vi: 'Vượt qua bài đánh giá nói C1 Checkpoint 27 qua xử lý tổng hợp đề xuất chiến lược, thương thuyết khách hàng, đồng thuận tổ chức và phong thái lãnh đạo.',
        en: 'Pass Checkpoint 27 oral assessment by integrating strategic memos, B2B value, change buy-in, and executive poise.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đến bài đánh giá Checkpoint 27! Hôm nay bạn đối thoại 6 lượt trực tiếp với Arthur Vance, Chủ tịch Hội đồng Chiến lược, để bảo vệ sáng kiến mở rộng B2B khu vực từ góc nhìn tổng thể chuẩn CEFR C1.',
        en: 'Congratulations on reaching Checkpoint 27! Today you face a 6-turn executive board review with Board Chair Arthur Vance, defending an enterprise expansion initiative with full CEFR C1 polish.',
      },
      vocab: [
        { en: 'ratify', ipa: '/ˈræt̬.ə.faɪ/', vi: 'phê chuẩn chính thức ở cấp hội đồng', example: 'The board voted unanimously to ratify the regional expansion charter.', exampleVi: 'Hội đồng đã bỏ phiếu nhất trí phê chuẩn hiến chương mở rộng khu vực.' },
        { en: 'jurisdiction', ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən/', vi: 'phạm vi thẩm quyền, khu vực pháp lý phụ trách', example: 'Tax reporting standards vary significantly across each ASEAN jurisdiction.', exampleVi: 'Tiêu chuẩn báo cáo thuế khác nhau đáng kể giữa từng khu vực pháp lý Đông Nam Á.' },
        { en: 'precedent', ipa: '/ˈpres.ə.dənt/', vi: 'tiền lệ làm chuẩn tham chiếu cho các lần sau', example: 'This clean pilot governance sets a positive precedent for future acquisitions.', exampleVi: 'Mô hình quản trị thử nghiệm gọn nhẹ này tạo tiền lệ tích cực cho các thương vụ sáp nhập sau này.' },
        { en: 'endorsement', ipa: '/ɪnˈdɔːrs.mənt/', vi: 'sự bảo chứng tán thành chính thức', example: 'With unanimous cross-functional endorsement, execution began the very next Monday.', exampleVi: 'Với sự tán thành nhất trí liên phòng ban, việc thực thi bắt đầu ngay thứ Hai tuần kế tiếp.' },
      ],
      patterns: [
        {
          en: 'With full cross-functional [endorsement], we ask the board to [ratify] Phase One and set a strong [precedent] across every [jurisdiction].',
          vi: 'Với sự [tán thành] đầy đủ liên phòng ban, chúng tôi kính đề nghị hội đồng [phê chuẩn] Giai đoạn Một và tạo [tiền lệ] vững chắc trên từng [khu vực phụ trách].',
        },
      ],
      pronunciation: [
        {
          sound: 'ratify /ˈræt̬.ə.faɪ/ · precedent /ˈpres.ə.dənt/',
          ipa: '/ˈræt̬.ə.faɪ · ˈpres.ə.dənt/',
          tip: { vi: 'Nhấn âm RAT trong "RAT-i-fy" (/faɪ/) và PRES trong "PRES-e-dent".', en: 'Stress RAT in RAT-i-fy and PRES in PRES-e-dent.' },
          example: 'ratify · precedent · endorsement',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Arthur (Board Chair)', text: 'Welcome to Checkpoint 27. Give me the bottom line up front on your enterprise expansion memo.' },
        { speaker: 'B', speakerLabel: 'You (Executive Candidate)', text: 'Bottom line up front: shifting to consultative B2B discovery lifts enterprise retention by twelve percent and pays back inside nine months.' },
        { speaker: 'A', speakerLabel: 'Arthur (Board Chair)', text: 'What if regional leads resist changing their current sales playbook due to change fatigue?' },
        { speaker: 'B', speakerLabel: 'You (Executive Candidate)', text: 'We addressed that by co-designing a phased rollout with peer champions, giving every jurisdiction local flexibility.' },
        { speaker: 'A', speakerLabel: 'Arthur (Board Chair)', text: 'And how do you handle clients who push back on upfront pricing during discovery?' },
        { speaker: 'B', speakerLabel: 'You (Executive Candidate)', text: 'We diagnose the root cost of inaction and reframe around total cost of ownership—a precedent our Finance team already endorsed for ratification.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành xuất sắc 6 lượt đánh giá Hội đồng Checkpoint 27 và tự chấm điểm chuẩn C1.', en: 'Complete the 6-turn Checkpoint 27 Board Review and self-rate against C1 benchmarks.' },
      ],
      voicePromptEn: 'With cross-functional endorsement already secured, we ask the board to ratify this phased precedent across each jurisdiction.',
      voicePromptVi: 'Với sự tán thành liên phòng ban đã được bảo chứng, chúng tôi đề nghị hội đồng phê chuẩn tiền lệ triển khai theo giai đoạn này trên từng khu vực.',
      nextDayTeaser: { vi: 'Tuần 307: Nâng tầm C1 chuyên sâu — Đàm phán hợp đồng & Xử lý khủng hoảng truyền thông!', en: 'Week 307: Advanced C1 — Contract Negotiation & Crisis Communications!' },
      rolePlay: {
        scenario: {
          vi: 'Phiên đánh giá Hội đồng Chiến lược Checkpoint 27 cùng Chủ tịch Arthur Vance (tổng hợp Tuần 297–305).',
          en: 'Checkpoint 27 C1 Executive Board Review with Board Chair Arthur Vance integrating Weeks 297–305.',
        },
        partnerName: 'Arthur Vance (Board Chair)',
        learnerRole: 'Ứng viên Lãnh đạo C1 (C1 Executive Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to your Checkpoint 27 review. Before we open the floor, give me the bottom line up front on your regional enterprise proposal.',
            vi: 'Chào mừng đến buổi đánh giá Checkpoint 27. Trước khi thảo luận mở, hãy cho tôi kết luận cốt lõi ngay đầu về đề xuất doanh nghiệp khu vực của bạn.',
          },
          {
            speaker: 'learner',
            en: 'Bottom line up front: adopting a consultative B2B model across two priority hubs yields a 2.3x return on investment while capping downside via a gated pilot.',
            vi: 'Kết luận cốt lõi: áp dụng mô hình tư vấn B2B tại hai trung tâm ưu tiên mang lại ROI gấp 2,3 lần đồng thời khóa rủi ro bằng thử nghiệm có cổng kiểm soát.',
            hint: { vi: 'Dùng "Bottom line up front", "consultative", "return on investment", và "gated pilot".', en: 'Lead with BLUF, consultative model, ROI, and gated pilot.' },
          },
          {
            speaker: 'partner',
            en: 'Suppose enterprise buyers push back on price and ask to defer until next fiscal year. How should our reps respond?',
            vi: 'Giả sử khách hàng doanh nghiệp phản đối về giá và muốn dời sang năm tài khóa tới. Đội kinh doanh nên ứng phó ra sao?',
          },
          {
            speaker: 'learner',
            en: 'Instead of discounting, reps diagnose the root cause of workflow friction, quantify the cost of the status quo, and reframe around total cost of ownership.',
            vi: 'Thay vì giảm giá, đội kinh doanh sẽ chẩn đoán nguyên nhân gốc của ma sát quy trình, định lượng chi phí của hiện trạng và tái định khung theo tổng chi phí sở hữu.',
            hint: { vi: 'Dùng "diagnose", "root cause", "status quo", và "total cost of ownership".', en: 'Combine diagnose, root cause, status quo, and TCO reframing.' },
          },
          {
            speaker: 'partner',
            en: 'Solid commercial logic. Internally, though, two country directors are quietly resisting the change. How do you secure buy-in with poise?',
            vi: 'Logic thương mại rất chắc. Tuy nhiên trong nội bộ, hai giám đốc quốc gia đang phản kháng ngầm. Bạn tạo đồng thuận thế nào với phong thái vững vàng?',
          },
          {
            speaker: 'learner',
            en: 'With composed stewardship: I acknowledge their change fatigue, invite them to co-design a phased compromise across their jurisdiction, and ask the board to ratify this precedent with full cross-functional endorsement.',
            vi: 'Bằng tinh thần quản trị điềm tĩnh: tôi công nhận sự mệt mỏi thay đổi của họ, mời họ cùng thiết kế thỏa hiệp theo giai đoạn phù hợp từng khu vực, và đề nghị hội đồng phê chuẩn tiền lệ này với sự tán thành liên phòng ban đầy đủ.',
            hint: { vi: 'Dùng "composed", "stewardship", "co-design", "phased", "jurisdiction", "ratify", "precedent", và "endorsement".', en: 'Tie together poise, stewardship, co-design, ratification, and endorsement.' },
          },
        ],
      },
      rubricCriteria: [
        { id: 'w306-c1', label: { vi: 'Tổng hợp năng lực C1 Tuần 297–305', en: 'Integrated C1 Mastery (Weeks 297–305)' }, description: { vi: 'Kết nối nhuần nhuyễn BLUF, khám phá B2B, quản trị thay đổi và ngoại giao cấp cao.', en: 'Seamlessly united BLUF memos, B2B discovery, change buy-in, and presence.' }, maxPoints: 5 },
        { id: 'w306-c2', label: { vi: 'Tư duy chiến lược & Phản biện sắc sảo', en: 'Strategic Depth & Composed Persuasion' }, description: { vi: 'Trả lời thuyết phục, cân bằng giữa số liệu ROI, TCO và sự thấu cảm tổ chức.', en: 'Balanced ROI/TCO rigor with empathetic stakeholder leadership.' }, maxPoints: 5 },
        { id: 'w306-c3', label: { vi: 'Phong thái lãnh đạo & Độ chuẩn xác', en: 'Executive Presence & Accuracy' }, description: { vi: 'Nhịp nói đĩnh đạc, trọng âm chuẩn xác và kiểm soát hoàn toàn câu chữ C1.', en: 'Measured cadence, clean stress/IPA accuracy, and poised C1 command.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_302_TO_306: LessonDay[] = [
  ...WEEK_302,
  ...WEEK_303,
  ...WEEK_304,
  ...WEEK_305,
  ...WEEK_306,
];
