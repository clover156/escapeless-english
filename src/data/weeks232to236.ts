import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_232 = buildWeekLessons({
  weekNumber: 232,
  level: 'Level B1→B2',
  weekTitleVi: 'Kinh tế tự do & Cuộc sống Freelancer',
  weekTitleEn: 'Gig Economy & Freelance Life',
  days: [
    {
      dayNumber: 1,
      slug: 'gig-economy-flexibility-vs-stability',
      title: { vi: 'Kinh tế tự do: Linh hoạt hay Bấp bênh?', en: 'The Gig Economy: Flexibility vs. Stability' },
      subtitle: { vi: 'gig economy, independent contractor, benefits, irregular, autonomy', en: 'Evaluate the pros and cons of non-traditional work' },
      goal: {
        vi: 'Phân tích được hai mặt của kinh tế tự do (gig economy): sự chủ động thời gian và sự thiếu hụt phúc lợi ổn định.',
        en: 'Analyze both sides of the gig economy: schedule autonomy versus irregular income and missing benefits.',
      },
      intro: {
        vi: 'Làm việc tự do không chỉ là mở laptop ở quán cà phê. Tuần 232 giúp bạn bàn sâu về kinh tế tự do (gig economy), hợp đồng freelancer và cách giữ thu nhập ổn định.',
        en: 'Freelance life is more than working from cafés. Week 232 explores the gig economy, independent contracts, pricing, and income stability.',
      },
      vocab: [
        { en: 'gig economy', ipa: '/ɡɪɡ ɪˈkɑː.nə.mi/', vi: 'nền kinh tế tự do (làm theo dự án/chuyến ngắn hạn)', example: 'The gig economy offers flexible hours, yet shifts financial risk onto workers.', exampleVi: 'Kinh tế tự do mang lại giờ giấc linh hoạt, nhưng chuyển rủi ro tài chính sang người lao động.' },
        { en: 'independent contractor', ipa: '/ˌɪn.dɪˈpen.dənt ˈkɑːn.træk.tɚ/', vi: 'người làm hợp đồng độc lập', example: 'As an independent contractor, you handle your own taxes and health insurance.', exampleVi: 'Là người làm hợp đồng độc lập, bạn tự lo thuế và bảo hiểm y tế cho mình.' },
        { en: 'irregular income', ipa: '/ɪˈreɡ.jə.lɚ ˈɪn.kʌm/', vi: 'thu nhập không đều đặn', example: 'Managing irregular income requires a larger emergency buffer.', exampleVi: 'Quản lý thu nhập không đều đòi hỏi quỹ dự phòng lớn hơn.' },
        { en: 'feast or famine', ipa: '/fiːst ɔːr ˈfæm.ɪn/', vi: 'lúc ngập việc, lúc cạn khách', example: 'Many freelancers struggle with a feast-or-famine cycle in their first year.', exampleVi: 'Nhiều freelancer chật vật với vòng xoáy lúc quá tải việc, lúc vắng khách trong năm đầu.' },
        { en: 'safety net', ipa: '/ˈseɪf.ti net/', vi: 'lưới an toàn phúc lợi', example: 'Traditional jobs include paid leave and other safety nets that gig roles lack.', exampleVi: 'Công việc truyền thống có nghỉ phép hưởng lương và các phúc lợi mà việc tự do thiếu.' },
      ],
      patterns: [
        {
          en: 'While [the gig economy] provides [unmatched autonomy], it often comes at the cost of [irregular income] and [fewer benefits].',
          vi: 'Dù [kinh tế tự do] mang lại [quyền tự chủ vượt trội], nó thường đi kèm cái giá là [thu nhập bấp bênh] và [ít phúc lợi hơn].',
        },
        {
          en: 'To smooth out [the feast-or-famine cycle], experienced freelancers build [retainer relationships].',
          vi: 'Để làm phẳng [vòng xoáy lúc đầy lúc vơi], các freelancer dày dạn xây dựng [hợp đồng duy trì dài hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'contractor /ˈkɑːn.træk.tɚ/',
          ipa: '/ˈkɑːn.træk.tɚ/',
          tip: { vi: 'Nhấn âm đầu KON: KON-trak-tờ.', en: 'Stress KON: KON-trak-tur.' },
          example: 'contractor · irregular · autonomy',
        },
      ],
      audioLines: [
        'Over the last decade, the gig economy has transformed how millions of people earn a living.',
        'Working as an independent contractor gives you autonomy over your schedule and the projects you accept.',
        'At the same time, it shifts the burden of taxes, equipment, and health coverage onto the individual.',
        'Without careful planning, irregular income can create a stressful feast-or-famine cycle.',
        'Successful freelancers balance that freedom by pricing their skills accurately and keeping a strong cash reserve.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "shifts the burden onto" và "feast-or-famine".', en: 'Listen to the 5 lines, noting "shifts the burden onto" and "feast-or-famine".' },
        { vi: 'Thu âm 3 câu nhận xét về sự đánh đổi giữa tự do và ổn định trong công việc tự do.', en: 'Record 3 sentences evaluating the freedom-versus-stability trade-off in freelance work.' },
      ],
      voicePromptEn: 'While the gig economy offers unmatched autonomy, independent contractors must plan carefully for irregular income.',
      voicePromptVi: 'Dù kinh tế tự do mang lại quyền tự chủ lớn, người làm độc lập phải lên kế hoạch kỹ cho thu nhập không đều.',
      nextDayTeaser: { vi: 'Ngày 2: Định giá dịch vụ & Tránh làm việc quá tải (Scope creep)!', en: 'Day 2: Pricing your work & preventing scope creep!' },
    },
    {
      dayNumber: 2,
      slug: 'freelance-pricing-and-scope-creep',
      title: { vi: 'Định giá dịch vụ & Kiểm soát phát sinh (Scope Creep)', en: 'Freelance Pricing & Managing Scope Creep' },
      subtitle: { vi: 'retainer, scope creep, deliverable, rate, invoice', en: 'Negotiate clear project boundaries and sustainable freelance rates' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về cách định giá theo giá trị, ký hợp đồng duy trì (retainer) và xử lý yêu cầu phát sinh.',
        en: 'Understand a conversation about value-based pricing, retainers, and handling scope creep.',
      },
      intro: {
        vi: 'Nỗi sợ lớn nhất của người mới làm freelancer là khách nhờ "sửa thêm chút xíu" mãi không dứt. Hôm nay hai freelancer chia sẻ cách giữ ranh giới chuyên nghiệp.',
        en: 'Every freelancer dreads endless "quick extra favors" outside the agreement. Listen to two pros discuss pricing and scope creep.',
      },
      vocab: [
        { en: 'scope creep', ipa: '/skoʊp kriːp/', vi: 'sự phình to phạm vi công việc ngoài thỏa thuận', example: 'Clear written milestones are the best cure for scope creep.', exampleVi: 'Các mốc bàn giao rõ ràng bằng văn bản là cách trị bệnh phát sinh việc hiệu quả nhất.' },
        { en: 'retainer', ipa: '/rɪˈteɪ.nɚ/', vi: 'hợp đồng duy trì cố định hằng tháng', example: 'Signing two monthly retainers stabilized my freelance income.', exampleVi: 'Ký được hai hợp đồng duy trì hằng tháng giúp thu nhập tự do của tôi ổn định hẳn.' },
        { en: 'deliverable', ipa: '/dɪˈlɪv.ər.ə.bəl/', vi: 'hạng mục sản phẩm bàn giao', example: 'Always list exact deliverables and revision limits in your proposal.', exampleVi: 'Luôn liệt kê chính xác hạng mục bàn giao và số lần chỉnh sửa trong đề xuất.' },
      ],
      patterns: [
        {
          en: 'To prevent [scope creep], I specify [exact deliverables] upfront and charge extra for [additional revisions].',
          vi: 'Để ngăn [phát sinh ngoài phạm vi], tôi quy định rõ [hạng mục bàn giao] từ đầu và tính phí thêm cho [lần chỉnh sửa bổ sung].',
        },
      ],
      pronunciation: [
        {
          sound: 'retainer /rɪˈteɪ.nɚ/',
          ipa: '/rɪˈteɪ.nɚ/',
          tip: { vi: 'Nhấn âm 2 TAY: ri-TAY-nờ.', en: 'Stress TAY: ri-TAY-nur.' },
          example: 'retainer · deliverable · scope creep',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I worked sixty hours last week on a design project, yet my hourly pay ended up lower than an entry-level job.' },
        { speaker: 'B', text: 'Let me guess—scope creep? Did the client keep asking for extra revisions?' },
        { speaker: 'A', text: 'Yes! I did not want to seem difficult, so I just kept saying yes.' },
        { speaker: 'B', text: 'Next time, spell out exact deliverables and two rounds of edits in the contract. Also, try pitching a monthly retainer for ongoing clients so your cash flow stays predictable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 3 câu.', en: 'Listen and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu về cách bạn thiết lập ranh giới hạng mục bàn giao với khách hàng.', en: 'Say 2 sentences on setting deliverable boundaries with clients.' },
      ],
      voicePromptEn: 'To prevent scope creep, spell out exact deliverables upfront and pitch a monthly retainer for ongoing work.',
      voicePromptVi: 'Để ngăn phát sinh ngoài phạm vi, hãy nêu rõ hạng mục bàn giao từ đầu và đề xuất hợp đồng duy trì hằng tháng cho việc dài hạn.',
      nextDayTeaser: { vi: 'Ngày 3: Thuật toán nền tảng & Quyền lợi lao động tự do!', en: 'Day 3: Platform algorithms & gig worker protections!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w232d2-q1',
            question: { vi: 'Tại sao thu nhập theo giờ của người A bị thấp?', en: 'Why did Speaker A’s effective hourly pay drop?' },
            options: ['Software crashed', 'Client kept asking for extra revisions (scope creep)', 'Taxes doubled'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng liên tục yêu cầu chỉnh sửa thêm ngoài phạm vi ban đầu.', en: 'Scope creep from endless extra revisions.' },
          },
          {
            id: 'w232d2-q2',
            question: { vi: 'Người B khuyên ghi rõ điều gì trong hợp đồng?', en: 'What does Speaker B advise putting in the contract?' },
            options: ['Exact deliverables and revision limits', 'Personal phone numbers', 'Free weekend support'],
            correctIndex: 0,
            explanation: { vi: 'Ghi rõ các hạng mục bàn giao và giới hạn hai vòng chỉnh sửa.', en: 'Exact deliverables and two rounds of edits.' },
          },
          {
            id: 'w232d2-q3',
            question: { vi: 'Hợp đồng "monthly retainer" giúp ích gì cho freelancer?', en: 'How does a monthly retainer help a freelancer?' },
            options: ['Makes cash flow more predictable', 'Eliminates all client meetings', 'Guarantees zero taxes'],
            correctIndex: 0,
            explanation: { vi: 'Giúp dòng tiền hằng tháng ổn định và dễ dự đoán hơn.', en: 'It makes monthly cash flow predictable.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'platform-dependency-and-worker-rights',
      title: { vi: 'Phụ thuộc nền tảng & Quyền lợi người lao động', en: 'Platform Dependency & Worker Protections' },
      subtitle: { vi: 'algorithm, commission, classification, portable benefits, leverage', en: 'Discuss the policy debate around app-based gig platforms' },
      goal: {
        vi: 'Trình bày được vấn đề phụ thuộc thuật toán nền tảng và cuộc tranh luận về phúc lợi cho lao động tự do.',
        en: 'Discuss platform algorithm dependency and the policy debate over gig worker protections.',
      },
      intro: {
        vi: 'Các ứng dụng gọi xe, giao hàng hay sàn việc làm tự do giúp tìm khách nhanh, nhưng đổi lại người làm có thể bị giảm thu nhập chỉ sau một lần đổi thuật toán.',
        en: 'Gig apps connect workers to demand instantly, yet a single algorithm or fee tweak can slash take-home pay overnight.',
      },
      vocab: [
        { en: 'commission', ipa: '/kəˈmɪʃ.ən/', vi: 'phí hoa hồng (nền tảng thu lại)', example: 'Freelance marketplaces often take a twenty percent commission on early orders.', exampleVi: 'Các sàn việc làm tự do thường thu 20% hoa hồng trên các đơn hàng đầu.' },
        { en: 'portable benefits', ipa: '/ˈpɔːr.tə.bəl ˈben.ə.fɪts/', vi: 'phúc lợi linh hoạt gắn với cá nhân (không phụ thuộc một chủ)', example: 'Some economists propose portable benefits that follow workers across gigs.', exampleVi: 'Một số nhà kinh tế đề xuất phúc lợi gắn theo cá nhân người lao động qua nhiều công việc.' },
        { en: 'algorithm', ipa: '/ˈæl.ɡə.rɪ.ðəm/', vi: 'thuật toán', example: 'One algorithm update can cut a freelancer’s visibility in half.', exampleVi: 'Chỉ một lần cập nhật thuật toán có thể làm giảm một nửa độ hiển thị của freelancer.' },
      ],
      patterns: [
        {
          en: 'Relying solely on [one platform] leaves workers vulnerable to [commission hikes] and [algorithm changes].',
          vi: 'Chỉ phụ thuộc vào [một nền tảng] khiến người làm dễ tổn thương trước [việc tăng hoa hồng] và [thay đổi thuật toán].',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithm /ˈæl.ɡə.rɪ.ðəm/',
          ipa: '/ˈæl.ɡə.rɪ.ðəm/',
          tip: { vi: 'Nhấn âm đầu AL, âm /ð/ ở cuối như "th" hữu thanh: ÁL-gờ-ri-dừm.', en: 'Stress AL, with a voiced /ð/ near the end: AL-guh-ri-thum.' },
          example: 'algorithm · commission · portable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think app-based gig platforms empower workers or exploit them?' },
        { speaker: 'B', text: 'Honestly, both can be true. Platforms lower barriers to earning, yet high commissions and opaque algorithms limit workers’ leverage.' },
        { speaker: 'A', text: 'What policy change would make gig work fairer?' },
        { speaker: 'B', text: 'Portable benefits—so health and retirement contributions follow the worker regardless of which platform they use.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu nêu rủi ro khi phụ thuộc hoàn toàn vào một sàn việc làm.', en: 'State the risk of relying on a single gig platform in 2 sentences.' },
      ],
      voicePromptEn: 'Relying solely on one marketplace leaves independent workers vulnerable to commission hikes and algorithm shifts.',
      voicePromptVi: 'Chỉ phụ thuộc vào một sàn việc làm khiến người lao động tự do dễ tổn thương trước việc tăng hoa hồng và đổi thuật toán.',
      nextDayTeaser: { vi: 'Ngày 4: Xây dựng hệ thống khách hàng trực tiếp & Chống kiệt sức!', en: 'Day 4: Building direct client pipelines & avoiding burnout!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w232d3-q1',
            question: { vi: 'Hai yếu tố nào làm giảm vị thế thương lượng của người làm trên nền tảng?', en: 'What two factors limit gig workers’ leverage on platforms?' },
            options: ['High commissions and opaque algorithms', 'Free training and laptops', 'Short commutes'],
            correctIndex: 0,
            explanation: { vi: 'Phí hoa hồng cao và thuật toán thiếu minh bạch.', en: 'High commissions and opaque algorithms.' },
          },
          {
            id: 'w232d3-q2',
            question: { vi: '"Portable benefits" hoạt động như thế nào?', en: 'How do portable benefits work?' },
            options: ['They stay with one employer only', 'They follow the worker across different gigs and platforms', 'They only cover travel costs'],
            correctIndex: 1,
            explanation: { vi: 'Phúc lợi đi theo cá nhân người lao động qua nhiều công việc/nền tảng khác nhau.', en: 'They follow the worker across different gigs and platforms.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'direct-clients-and-sustainable-solo-routine',
      title: { vi: 'Tìm khách trực tiếp & Giữ nhịp làm việc bền vững', en: 'Direct Clients & Sustainable Solo Routines' },
      subtitle: { vi: 'pipeline, referral, time-block, overhead, burnout', en: 'Build a steady freelance pipeline without working 24/7' },
      goal: {
        vi: 'Trình bày được cách freelancer phát triển nguồn khách hàng trực tiếp qua giới thiệu và quản lý năng lượng cá nhân.',
        en: 'Explain how freelancers grow direct referrals and protect personal boundaries.',
      },
      intro: {
        vi: 'Làm chủ thời gian không có nghĩa là làm việc suốt cuối tuần. Ngày 4 tập trung vào cách tạo nguồn khách ổn định và kỷ luật giờ giấc.',
        en: 'Being your own boss should not mean working every Sunday. Day 4 covers building a direct referral pipeline and protecting downtime.',
      },
      vocab: [
        { en: 'referral', ipa: '/rɪˈfɝː.əl/', vi: 'sự giới thiệu khách hàng mới', example: 'Half of our direct contracts come from client referrals.', exampleVi: 'Một nửa số hợp đồng trực tiếp của chúng tôi đến từ sự giới thiệu của khách hàng cũ.' },
        { en: 'client pipeline', ipa: '/ˈklaɪ.ənt ˈpaɪp.laɪn/', vi: 'nguồn khách hàng tiềm năng nối tiếp nhau', example: 'Keep networking even when busy so your client pipeline never runs dry.', exampleVi: 'Hãy duy trì kết nối ngay cả khi đang bận để nguồn khách hàng không bị cạn.' },
        { en: 'billable hours', ipa: '/ˈbɪl.ə.bəl ˈaʊ.ɚz/', vi: 'số giờ làm việc tính tiền được cho khách', example: 'Admin and invoicing eat into your billable hours if you do not batch them.', exampleVi: 'Việc hành chính và xuất hóa đơn sẽ ăn mất giờ tính phí nếu bạn không gom lại xử lý theo lô.' },
      ],
      patterns: [
        {
          en: 'To keep [my client pipeline] full without burning out, I [batch admin work] and rely on [direct referrals].',
          vi: 'Để giữ [nguồn khách hàng] đều đặn mà không kiệt sức, tôi [gom việc hành chính làm theo cụm] và tận dụng [giới thiệu trực tiếp].',
        },
      ],
      pronunciation: [
        {
          sound: 'referral /rɪˈfɝː.əl/',
          ipa: '/rɪˈfɝː.əl/',
          tip: { vi: 'Nhấn âm 2 FUR: ri-FỚR-ồl.', en: 'Stress FUR: ri-FUR-uhl.' },
          example: 'referral · pipeline · billable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How do you keep your freelance schedule full without spending all day pitching on marketplaces?' },
        { speaker: 'B', text: 'I focus on direct client referrals and stay in touch with past clients every quarter.' },
        { speaker: 'A', text: 'And how do you separate work from personal life at home?' },
        { speaker: 'B', text: 'I batch admin tasks on Friday mornings so the rest of the week goes to billable hours—and I close my laptop at six.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về cách cân bằng giờ tính phí (billable hours) và việc hành chính.', en: 'Say 2 sentences on balancing billable hours with admin work.' },
      ],
      voicePromptEn: 'By batching admin tasks and nurturing direct referrals, freelancers protect both their billable hours and personal time.',
      voicePromptVi: 'Nhờ gom việc hành chính xử lý theo lô và chăm sóc nguồn giới thiệu trực tiếp, freelancer bảo vệ được cả giờ tính phí lẫn thời gian cá nhân.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Kinh tế tự do!', en: 'Day 5: 2-minute synthesis talk on the Gig Economy!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w232d4-q1',
            question: { vi: 'Người B duy trì nguồn khách hàng bằng cách nào thay vì phụ thuộc sàn việc làm?', en: 'How does Speaker B keep work steady instead of relying on marketplaces?' },
            options: ['Cold-calling strangers at night', 'Direct referrals and quarterly check-ins with past clients', 'Lowering rates by half'],
            correctIndex: 1,
            explanation: { vi: 'Tập trung vào giới thiệu trực tiếp và giữ liên lạc hằng quý với khách cũ.', en: 'Direct referrals and quarterly check-ins with past clients.' },
          },
          {
            id: 'w232d4-q2',
            question: { vi: 'Người B xử lý việc hành chính vào lúc nào?', en: 'When does Speaker B handle admin tasks?' },
            options: ['Batched on Friday mornings', 'Every night after dinner', 'Only once a year'],
            correctIndex: 0,
            explanation: { vi: 'Gom lại xử lý vào sáng thứ Sáu.', en: 'Batched on Friday mornings.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week232-monologue-review',
      title: { vi: 'Tổng hợp Tuần 232: Bài nói 2 phút về Kinh tế tự do', en: 'Week 232 Review: 2-Minute Gig Economy Talk' },
      subtitle: { vi: 'Kết nối tự chủ, thu nhập bấp bênh, hợp đồng và bền vững', en: 'Synthesize autonomy, irregular pay, contracts, and sustainability' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây đánh giá cơ hội và thách thức của mô hình làm việc tự do.',
        en: 'Deliver a balanced 90–120 second talk on the opportunities and challenges of freelance life.',
      },
      intro: {
        vi: 'Tổng hợp toàn bộ Tuần 232 thành một bài phân tích B2 khách quan, sắc sảo.',
        en: 'Synthesize Week 232 into a nuanced, well-structured B2 commentary.',
      },
      vocab: [
        { en: 'double-edged sword', ipa: '/ˌdʌb.əl.edʒd ˈsɔːrd/', vi: 'con dao hai lưỡi', example: 'Schedule flexibility can be a double-edged sword if you never truly unplug.', exampleVi: 'Sự linh hoạt giờ giấc có thể là con dao hai lưỡi nếu bạn không bao giờ thực sự nghỉ ngơi.' },
      ],
      patterns: [
        {
          en: 'Freelancing is a [double-edged sword]: it rewards [initiative and autonomy], yet demands [strict contracts and financial buffers].',
          vi: 'Làm tự do là [con dao hai lưỡi]: nó thưởng cho [sự chủ động và tự do], nhưng đòi hỏi [hợp đồng chặt chẽ và quỹ đệm tài chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'contractor · deliverable · algorithm',
          ipa: '/ˈkɑːn.træk.tɚ · dɪˈlɪv.ər.ə.bəl · ˈæl.ɡə.rɪ.ðəm/',
          tip: { vi: 'Giữ nhịp nói rõ ràng, nhấn đúng trọng âm từ chuyên ngành.', en: 'Articulate each term clearly with steady pacing.' },
          example: 'contractor · deliverable · algorithm',
        },
      ],
      audioLines: [
        'The gig economy has reshaped modern careers by giving workers unprecedented autonomy over when and how they work.',
        'Yet independence is a double-edged sword for many independent contractors.',
        'Without employer-provided safety nets, irregular income and the feast-or-famine cycle can create constant pressure.',
        'Meanwhile, relying on a single marketplace exposes freelancers to high commissions and sudden algorithm shifts.',
        'To thrive long term, pros spell out clear deliverables to stop scope creep, build monthly retainers, and nurture direct referrals.',
        'With strong boundaries and a solid cash cushion, freelance life can be both flexible and financially sustainable.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cấu trúc cân bằng hai mặt.', en: 'Listen twice to note the balanced two-sided structure.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về kinh tế tự do.', en: 'Speak for 90–120 seconds unscripted on the gig economy.' },
      ],
      voicePromptEn: 'Freelancing is a double-edged sword that rewards autonomy yet demands clear contracts, retainers, and a solid cash cushion.',
      voicePromptVi: 'Làm tự do là con dao hai lưỡi: tưởng thưởng sự tự chủ nhưng đòi hỏi hợp đồng rõ ràng, gói duy trì và quỹ tiền mặt vững.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Kinh tế tự do!', en: 'Day 6: Speed Drill on Gig Economy & Freelancing!' },
    },
    {
      dayNumber: 6,
      slug: 'week232-speed-drill',
      title: { vi: 'Phản xạ nhanh: Kinh tế tự do & Freelancer', en: 'Speed Drill: Gig Economy & Freelance Life' },
      subtitle: { vi: 'Trả lời gọn, trúng ý trong 4–5 giây', en: 'Respond crisply within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về thu nhập bấp bênh, scope creep, retainer và phúc lợi.',
        en: 'Respond swiftly to prompts on irregular pay, scope creep, retainers, and benefits.',
      },
      intro: {
        vi: 'Bật đồng hồ và trả lời bằng từ vựng B2 chuẩn xác.',
        en: 'Beat the timer with crisp B2 freelance and economics vocabulary.',
      },
      vocab: [
        { en: 'non-billable', ipa: '/ˌnɑːnˈbɪl.ə.bəl/', vi: 'không tính phí trực tiếp được', example: 'Long unpaid proposals are non-billable time.', exampleVi: 'Những bản đề xuất dài không trả phí là thời gian không tính tiền được.' },
      ],
      patterns: [
        {
          en: 'Clear [deliverables] protect your [billable hours] from [scope creep].',
          vi: '[Hạng mục bàn giao] rõ ràng bảo vệ [giờ tính phí] của bạn khỏi [phát sinh ngoài phạm vi].',
        },
      ],
      pronunciation: [
        {
          sound: 'retainer · referral · contractor',
          ipa: '/rɪˈteɪ.nɚ · rɪˈfɝː.əl · ˈkɑːn.træk.tɚ/',
          tip: { vi: 'Phân biệt rõ trọng âm âm 2 ở retainer/referral và âm 1 ở contractor.', en: 'Contrast 2nd-syllable stress on retainer/referral with 1st on contractor.' },
          example: 'retainer · referral · contractor',
        },
      ],
      audioLines: [
        'How do freelancers beat the feast-or-famine cycle? Monthly retainers and a steady referral pipeline!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Clear deliverables protect your billable hours from scope creep, while monthly retainers smooth out irregular income.',
      voicePromptVi: 'Hạng mục bàn giao rõ ràng bảo vệ giờ tính phí khỏi phát sinh ngoài phạm vi, còn hợp đồng duy trì giúp thu nhập đều hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đàm phán hợp đồng freelance với khách hàng!', en: 'Day 7: Role-play negotiating scope and rates with a client!' },
      speedDrill: [
        {
          id: 'w232-sd1',
          questionEn: 'What is the biggest financial risk of the gig economy?',
          questionVi: 'Rủi ro tài chính lớn nhất của kinh tế tự do là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Irregular income and the lack of employer-paid benefits like health coverage.',
          hintVi: 'Dùng "irregular income" và "benefits".',
        },
        {
          id: 'w232-sd2',
          questionEn: 'How can a freelancer prevent scope creep?',
          questionVi: 'Freelancer ngăn chặn việc phát sinh ngoài phạm vi bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'List exact deliverables and revision limits in the contract before starting.',
          hintVi: 'Dùng "deliverables" và "revision limits".',
        },
        {
          id: 'w232-sd3',
          questionEn: 'Why are monthly retainers valuable for independent contractors?',
          questionVi: 'Tại sao hợp đồng duy trì hằng tháng lại giá trị với người làm tự do?',
          responseSeconds: 5,
          modelAnswerEn: 'They smooth out the feast-or-famine cycle and make cash flow predictable.',
          hintVi: 'Dùng "feast-or-famine" và "cash flow".',
        },
        {
          id: 'w232-sd4',
          questionEn: 'Why is it risky to rely on a single freelance marketplace?',
          questionVi: 'Vì sao chỉ dựa vào một sàn việc làm tự do lại rủi ro?',
          responseSeconds: 5,
          modelAnswerEn: 'Commission hikes or algorithm changes can cut your income overnight.',
          hintVi: 'Dùng "commission" và "algorithm".',
        },
        {
          id: 'w232-sd5',
          questionEn: 'How do experienced freelancers grow their client pipeline sustainably?',
          questionVi: 'Freelancer có kinh nghiệm mở rộng nguồn khách bền vững bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'By nurturing direct referrals and staying in touch with past clients.',
          hintVi: 'Dùng "direct referrals".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week232-roleplay',
      title: { vi: 'Nhập vai: Đàm phán phạm vi & Phí dự án freelance', en: 'Role-Play: Negotiating Scope & a Monthly Retainer' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng khách hàng Jordan', en: '8-turn client negotiation with Jordan' },
      goal: {
        vi: 'Từ chối khéo yêu cầu làm thêm miễn phí, giải thích giới hạn bàn giao và đề xuất gói duy trì hằng tháng.',
        en: 'Push back politely on scope creep, clarify deliverables, and propose a monthly retainer.',
      },
      intro: {
        vi: 'Khách hàng Jordan rất hài lòng với thiết kế của bạn, nhưng đang muốn thêm vài hạng mục mới ngoài hợp đồng cũ. Hãy đàm phán chuyên nghiệp nhé!',
        en: 'Your client Jordan loves your work, yet keeps adding extra tasks outside the original agreement. Negotiate boundaries and pitch a retainer.',
      },
      vocab: [
        { en: 'add-on', ipa: '/ˈæd.ɑːn/', vi: 'hạng mục bổ sung tính phí thêm', example: 'We can treat the extra landing page as a separate add-on.', exampleVi: 'Ta có thể tách trang đích bổ sung thành một hạng mục tính phí riêng.' },
      ],
      patterns: [
        {
          en: 'Those extra requests fall outside our [original deliverables], so we can handle them as an [add-on] or roll them into a [monthly retainer].',
          vi: 'Các yêu cầu thêm này nằm ngoài [hạng mục bàn giao ban đầu], nên ta có thể tính như [phần bổ sung] hoặc gộp vào [gói duy trì hằng tháng].',
        },
      ],
      pronunciation: [
        {
          sound: 'deliverables · retainer · scope creep',
          ipa: '/dɪˈlɪv.ər.ə.bəlz · rɪˈteɪ.nɚ · skoʊp kriːp/',
          tip: { vi: 'Giữ giọng hợp tác, tôn trọng nhưng dứt khoát về giá trị công việc.', en: 'Keep a warm, firm, value-focused tone.' },
          example: 'deliverables · retainer · scope creep',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Love the homepage draft! Could you also redesign our pricing page and five social banners this week?' },
        { speaker: 'B', text: 'I am glad you like it! Those extra assets fall outside our original deliverables, though I can quote them as an add-on.' },
        { speaker: 'A', text: 'We actually have ongoing design needs every month—is there a smoother way to work together?' },
        { speaker: 'B', text: 'Definitely! A monthly retainer gives you predictable priority hours while keeping my schedule sustainable.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Jordan và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'Those extra assets fall outside our original deliverables, so let us handle them as an add-on or start a monthly retainer.',
      voicePromptVi: 'Các hạng mục thêm này nằm ngoài thỏa thuận bàn giao ban đầu, nên hãy tính thành phần bổ sung hoặc chuyển sang gói duy trì hằng tháng.',
      nextDayTeaser: { vi: 'Tuần 233: Kinh doanh bền vững & Chiêu trò Tẩy xanh (Greenwashing)!', en: 'Week 233: Sustainable Business & Greenwashing!' },
      rolePlay: {
        scenario: { vi: 'Đàm phán phạm vi công việc và gói duy trì hằng tháng với khách hàng Jordan.', en: 'Scope and retainer negotiation with client Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Chuyên gia thiết kế tự do (Freelance Designer)',
        lines: [
          { speaker: 'partner', en: 'Thanks for sending the website mockups—they look great! By the way, could you also design four email templates and an investor deck by Friday?', vi: 'Cảm ơn bạn đã gửi bản mẫu website—đẹp lắm! Nhân tiện, trước thứ Sáu bạn làm thêm giúp mình 4 mẫu email và bộ slide gọi vốn được không?' },
          { speaker: 'learner', en: 'I am thrilled you love the mockups! Those extra items fall outside our original deliverables, so I will need to quote them as a separate add-on.', vi: 'Mình rất vui vì bạn thích bản mẫu! Các hạng mục thêm này nằm ngoài danh sách bàn giao ban đầu, nên mình sẽ cần báo giá thành phần bổ sung riêng nhé.', hint: { vi: 'Dùng "original deliverables" và "add-on".', en: 'Use "original deliverables" and "add-on".' } },
          { speaker: 'partner', en: 'Oh, I thought small design tweaks were all included in the flat project fee.', vi: 'Ồ, mình tưởng mấy phần thiết kế nhỏ nhỏ đó đều nằm trong gói trọn gói dự án rồi.' },
          { speaker: 'learner', en: 'Two rounds of homepage revisions are included, yet new assets take significant billable hours. Clear boundaries prevent scope creep and protect quality.', vi: 'Hai vòng chỉnh sửa trang chủ đã bao gồm sẵn, nhưng sản phẩm mới tốn nhiều giờ làm việc tính phí. Ranh giới rõ giúp tránh phát sinh ngoài phạm vi và giữ chất lượng.', hint: { vi: 'Dùng "billable hours" và "scope creep".', en: 'Use "billable hours" and "scope creep".' } },
          { speaker: 'partner', en: 'That is fair. Honestly, we will probably need fresh graphics every month after launch anyway.', vi: 'Cũng hợp lý. Thật ra sau khi ra mắt tháng nào bên mình cũng sẽ cần hình ảnh mới.' },
          { speaker: 'learner', en: 'In that case, a monthly retainer would fit you much better—it locks in dedicated hours each month at a predictable rate.', vi: 'Nếu vậy, gói duy trì hằng tháng sẽ hợp với bạn hơn nhiều—nó giữ sẵn số giờ ưu tiên mỗi tháng với mức phí ổn định.', hint: { vi: 'Đề xuất "monthly retainer".', en: 'Propose a "monthly retainer".' } },
          { speaker: 'partner', en: 'I like that idea. Do we work through the freelance marketplace, or contract directly?', vi: 'Mình thích ý đó. Mình làm qua sàn việc làm hay ký hợp đồng trực tiếp?' },
          { speaker: 'learner', en: 'Contracting directly as an independent contractor avoids the twenty percent platform commission and keeps our communication simple.', vi: 'Ký trực tiếp với tư cách nhà thầu độc lập sẽ tránh được 20% hoa hồng của sàn và giúp hai bên trao đổi gọn nhẹ hơn.', hint: { vi: 'Dùng "independent contractor" và "commission".', en: 'Use "independent contractor" and "commission".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w232-c1', label: { vi: 'Đàm phán ranh giới khéo léo & chuyên nghiệp', en: 'Tactful & firm boundary setting' }, description: { vi: 'Xử lý tốt scope creep và tách rõ deliverables với add-on.', en: 'Addressed scope creep and separated deliverables cleanly.' }, maxPoints: 5 },
        { id: 'w232-c2', label: { vi: 'Đề xuất giải pháp đôi bên cùng có lợi', en: 'Win-win commercial proposal' }, description: { vi: 'Chuyển đổi khéo sang monthly retainer và hợp đồng trực tiếp.', en: 'Pitched monthly retainer and direct contracting smoothly.' }, maxPoints: 5 },
        { id: 'w232-c3', label: { vi: 'Phát âm chuẩn & giọng điệu tự tin B2', en: 'Accurate pronunciation & confident B2 tone' }, description: { vi: 'Phát âm rõ "deliverables", "retainer", "commission", "contractor".', en: 'Clear stress and professional client-facing tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_233 = buildWeekLessons({
  weekNumber: 233,
  level: 'Level B1→B2',
  weekTitleVi: 'Kinh doanh bền vững & Tẩy xanh',
  weekTitleEn: 'Sustainable Business & Greenwashing',
  days: [
    {
      dayNumber: 1,
      slug: 'spotting-greenwashing-claims',
      title: { vi: 'Nhận diện chiêu trò Tẩy xanh (Greenwashing)', en: 'Spotting Greenwashing in Corporate Claims' },
      subtitle: { vi: 'greenwashing, eco-friendly, carbon footprint, vague, verify', en: 'Critique misleading environmental marketing claims' },
      goal: {
        vi: 'Phân biệt được cam kết bền vững thực chất với chiêu trò "tẩy xanh" (greenwashing) mơ hồ, thiếu bằng chứng.',
        en: 'Distinguish genuine sustainability efforts from vague, unverified greenwashing claims.',
      },
      intro: {
        vi: 'Bao bì màu xanh lá và chữ "eco-friendly" xuất hiện khắp nơi, nhưng không phải sản phẩm nào cũng thực sự thân thiện môi trường. Tuần 233 giúp bạn đọc vị greenwashing.',
        en: 'Leafy packaging and "eco-friendly" labels are everywhere, yet not every claim holds up under scrutiny. Week 233 unpacks sustainable business and greenwashing.',
      },
      vocab: [
        { en: 'greenwashing', ipa: '/ˈɡriːn.wɑː.ʃɪŋ/', vi: 'tẩy xanh (tô vẽ hình ảnh thân thiện môi trường giả tạo)', example: 'Slapping a green leaf on plastic bottles without cutting waste is pure greenwashing.', exampleVi: 'Dán hình chiếc lá xanh lên chai nhựa mà không giảm rác thải là tẩy xanh thuần túy.' },
        { en: 'carbon footprint', ipa: '/ˌkɑːr.bən ˈfʊt.prɪnt/', vi: 'dấu chân carbon (lượng khí thải nhà kính)', example: 'Measuring our factory carbon footprint revealed where emissions spiked.', exampleVi: 'Đo lường dấu chân carbon của nhà máy giúp phát hiện nơi phát thải tăng vọt.' },
        { en: 'vague', ipa: '/veɪɡ/', vi: 'mơ hồ, chung chung', example: 'Be skeptical of vague buzzwords like "all-natural" without third-party proof.', exampleVi: 'Hãy hoài nghi những từ sáo rỗng mơ hồ như "hoàn toàn tự nhiên" nếu thiếu kiểm chứng độc lập.' },
        { en: 'third-party certification', ipa: '/ˌθɝːdˈpɑːr.ti ˌsɝː.t̬ə.fəˈkeɪ.ʃən/', vi: 'chứng nhận từ bên thứ ba độc lập', example: 'Credible brands back up sustainability claims with third-party certification.', exampleVi: 'Các thương hiệu uy tín củng cố tuyên bố bền vững bằng chứng nhận của bên thứ ba.' },
        { en: 'emissions', ipa: '/iˈmɪʃ.ənz/', vi: 'khí thải', example: 'Switching to renewable energy cut the warehouse’s emissions by forty percent.', exampleVi: 'Chuyển sang năng lượng tái tạo giúp giảm 40% khí thải của nhà kho.' },
      ],
      patterns: [
        {
          en: 'Without [third-party certification], [vague eco-labels] often amount to [greenwashing] rather than [measurable impact].',
          vi: 'Nếu thiếu [chứng nhận bên thứ ba], [nhãn xanh mơ hồ] thường chỉ là [tẩy xanh] chứ không phải [tác động đo lường được].',
        },
        {
          en: 'Instead of focusing on [minor packaging tweaks], firms need to cut [their overall carbon footprint].',
          vi: 'Thay vì chỉ tập trung vào [chỉnh sửa bao bì nhỏ], doanh nghiệp cần cắt giảm [tổng dấu chân carbon].',
        },
      ],
      pronunciation: [
        {
          sound: 'vague /veɪɡ/ · emissions /iˈmɪʃ.ənz/',
          ipa: '/veɪɡ · iˈmɪʃ.ənz/',
          tip: { vi: '"Vague" một âm tiết: VAYG; "emissions" nhấn âm 2 MISH.', en: '"Vague" rhymes with "cake" plus /ɡ/; stress MISH in "emissions".' },
          example: 'vague · emissions · greenwashing',
        },
      ],
      audioLines: [
        'As climate awareness grows, consumers are willing to support genuinely sustainable brands.',
        'Unfortunately, some companies rely on greenwashing—using leafy imagery and vague slogans to look responsible.',
        'For instance, a fashion brand might advertise one "green" capsule collection while expanding fast-fashion emissions elsewhere.',
        'Real sustainability requires transparent numbers, third-party certification, and measurable reductions in a company’s carbon footprint.',
        'Learning to ask for evidence helps shoppers separate true progress from clever PR.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách dùng "amount to" và "back up with".', en: 'Listen to the 5 lines, noting "amount to" and "measurable reductions".' },
        { vi: 'Thu âm 3 câu chỉ ra dấu hiệu nhận biết một quảng cáo đang tẩy xanh.', en: 'Record 3 sentences identifying warning signs of greenwashing.' },
      ],
      voicePromptEn: 'Without third-party certification and measurable emissions cuts, vague eco-labels often amount to greenwashing.',
      voicePromptVi: 'Nếu thiếu chứng nhận bên thứ ba và mức giảm khí thải đo được, các nhãn xanh mơ hồ thường chỉ là chiêu tẩy xanh.',
      nextDayTeaser: { vi: 'Ngày 2: Mô hình kinh tế tuần hoàn (Circular Economy) trong thực tế!', en: 'Day 2: The circular economy in action!' },
    },
    {
      dayNumber: 2,
      slug: 'circular-economy-business-models',
      title: { vi: 'Kinh tế tuần hoàn & Tái thiết kế sản phẩm', en: 'Circular Economy Business Models' },
      subtitle: { vi: 'circular economy, repairable, lifespan, waste, refurbish', en: 'Explore how repair, reuse, and refurbishment create business value' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về kinh tế tuần hoàn: kéo dài vòng đời sản phẩm thay vì "sản xuất – dùng – vứt bỏ".',
        en: 'Understand a discussion on circular business models that prioritize repair, refurbishment, and product lifespan.',
      },
      intro: {
        vi: 'Kinh tế tuần hoàn không chỉ là tái chế rác thải, mà là thiết kế sản phẩm bền hơn, dễ sửa hơn ngay từ đầu. Hôm nay hãy nghe một ví dụ thực tế.',
        en: 'A circular economy goes beyond recycling—it starts with designing products to last, be repaired, and be refurbished.',
      },
      vocab: [
        { en: 'circular economy', ipa: '/ˈsɝː.kjə.lɚ ɪˈkɑː.nə.mi/', vi: 'kinh tế tuần hoàn', example: 'A circular economy keeps materials in use instead of sending them to landfills.', exampleVi: 'Kinh tế tuần hoàn giữ vật liệu tiếp tục quay vòng thay vì đưa ra bãi rác.' },
        { en: 'refurbish', ipa: '/ˌriːˈfɝː.bɪʃ/', vi: 'tân trang, phục hồi như mới', example: 'We refurbish returned laptops and sell them with a full warranty.', exampleVi: 'Chúng tôi tân trang laptop thu hồi và bán lại kèm bảo hành đầy đủ.' },
        { en: 'lifespan', ipa: '/ˈlaɪf.spæn/', vi: 'vòng đời, tuổi thọ sản phẩm', example: 'Modular parts can double the useful lifespan of home appliances.', exampleVi: 'Linh kiện dạng mô-đun có thể tăng gấp đôi tuổi thọ thiết bị gia dụng.' },
      ],
      patterns: [
        {
          en: 'By designing products to be [repairable] and [refurbished], companies extend [product lifespan] and cut [raw material waste].',
          vi: 'Nhờ thiết kế sản phẩm [dễ sửa chữa] và [tân trang được], doanh nghiệp kéo dài [tuổi thọ sản phẩm] và giảm [lãng phí nguyên liệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'refurbish /ˌriːˈfɝː.bɪʃ/',
          ipa: '/ˌriːˈfɝː.bɪʃ/',
          tip: { vi: 'Nhấn âm 2 FUR: ri-FỚR-bìsh.', en: 'Stress FUR: ree-FUR-bish.' },
          example: 'refurbish · circular · lifespan',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you seen that electronics brand offering trade-ins and refurbished phones directly on its main site?' },
        { speaker: 'B', text: 'Yes! That is a smart circular economy move—they extend the product lifespan while reaching budget-conscious buyers.' },
        { speaker: 'A', text: 'I wondered if refurbished sales cannibalize brand-new models.' },
        { speaker: 'B', text: 'Actually, it builds loyalty and lowers raw material costs, especially since their devices are designed to be easily repairable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 3 câu.', en: 'Listen and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu về lợi ích kinh doanh của việc bán hàng tân trang (refurbished).', en: 'Say 2 sentences on the business benefits of selling refurbished goods.' },
      ],
      voicePromptEn: 'By designing repairable products and offering refurbished models, brands extend product lifespan and reduce material waste.',
      voicePromptVi: 'Bằng cách thiết kế sản phẩm dễ sửa và bán hàng tân trang, thương hiệu kéo dài tuổi thọ sản phẩm và giảm lãng phí vật liệu.',
      nextDayTeaser: { vi: 'Ngày 3: Tiêu chuẩn ESG & Áp lực từ nhà đầu tư!', en: 'Day 3: ESG standards & investor pressure!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w233d2-q1',
            question: { vi: 'Hãng điện tử được nhắc tới đang làm gì trên trang web chính?', en: 'What is the electronics brand offering on its main site?' },
            options: ['Free battery disposal only', 'Trade-ins and refurbished phones', 'Single-use plastic cases'],
            correctIndex: 1,
            explanation: { vi: 'Thu cũ đổi mới và bán điện thoại tân trang.', en: 'Trade-ins and refurbished phones.' },
          },
          {
            id: 'w233d2-q2',
            question: { vi: 'Việc bán hàng tân trang giúp ích gì cho thương hiệu?', en: 'How does selling refurbished devices help the brand?' },
            options: ['Reaches budget-conscious buyers and lowers material costs', 'Eliminates customer support', 'Doubles shipping fees'],
            correctIndex: 0,
            explanation: { vi: 'Tiếp cận nhóm khách quan tâm ngân sách, tăng lòng trung thành và giảm chi phí nguyên liệu.', en: 'It reaches budget-conscious buyers, builds loyalty, and lowers material costs.' },
          },
          {
            id: 'w233d2-q3',
            question: { vi: 'Yếu tố thiết kế nào giúp mô hình này khả thi?', en: 'What design choice makes this model work?' },
            options: ['Devices are designed to be easily repairable', 'Devices are glued shut', 'No warranty is offered'],
            correctIndex: 0,
            explanation: { vi: 'Thiết bị được thiết kế để dễ dàng sửa chữa.', en: 'Devices are designed to be easily repairable.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'esg-investing-and-corporate-incentives',
      title: { vi: 'Tiêu chuẩn ESG & Động lực của doanh nghiệp', en: 'ESG Standards & Corporate Incentives' },
      subtitle: { vi: 'ESG, incentive, stakeholder, long-term value, regulation', en: 'Discuss how regulation and investors shape sustainability' },
      goal: {
        vi: 'Giải thích được vì sao tính bền vững ngày nay gắn với quản trị rủi ro dài hạn và kỳ vọng của nhà đầu tư (ESG).',
        en: 'Explain how sustainability ties into long-term risk management and ESG expectations.',
      },
      intro: {
        vi: 'Liệu doanh nghiệp làm xanh chỉ vì "tốt bụng", hay vì lợi ích tài chính dài hạn? Ngày 3 bàn về tiêu chuẩn ESG (Môi trường – Xã hội – Quản trị).',
        en: 'Do companies go green out of goodwill alone, or because long-term finance demands it? Day 3 examines ESG incentives.',
      },
      vocab: [
        { en: 'stakeholder', ipa: '/ˈsteɪk.hoʊl.dɚ/', vi: 'các bên liên quan (nhân viên, khách hàng, cộng đồng, cổ đông)', example: 'Listening to all stakeholders prevents short-sighted decisions.', exampleVi: 'Lắng nghe tất cả các bên liên quan giúp tránh những quyết định thiển cận.' },
        { en: 'incentive', ipa: '/ɪnˈsen.tɪv/', vi: 'động lực, cơ chế khuyến khích', example: 'Tax credits give factories a clear financial incentive to cut emissions.', exampleVi: 'Ưu đãi thuế tạo động lực tài chính rõ ràng để nhà máy giảm khí thải.' },
        { en: 'compliance', ipa: '/kəmˈplaɪ.əns/', vi: 'sự tuân thủ (quy định, tiêu chuẩn)', example: 'Early compliance with clean-energy rules avoids costly fines later.', exampleVi: 'Tuân thủ sớm quy định năng lượng sạch giúp tránh các khoản phạt tốn kém về sau.' },
      ],
      patterns: [
        {
          en: 'When [governments and investors] align [financial incentives], sustainability shifts from [optional PR] to [core strategy].',
          vi: 'Khi [chính phủ và nhà đầu tư] đồng bộ [động lực tài chính], tính bền vững chuyển từ [PR tùy chọn] thành [chiến lược cốt lõi].',
        },
      ],
      pronunciation: [
        {
          sound: 'incentive /ɪnˈsen.tɪv/',
          ipa: '/ɪnˈsen.tɪv/',
          tip: { vi: 'Nhấn âm 2 SEN: in-SEN-tiv.', en: 'Stress SEN: in-SEN-tiv.' },
          example: 'incentive · stakeholder · compliance',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do companies actually care about ESG goals, or is it mostly about avoiding bad headlines?' },
        { speaker: 'B', text: 'Smart firms see it as risk management. Energy efficiency lowers utility bills, and early compliance avoids future fines.' },
        { speaker: 'A', text: 'Plus, younger talent and institutional investors pay closer attention to stakeholder impact now.' },
        { speaker: 'B', text: 'Exactly—when financial incentives and long-term survival align, real change happens faster.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu giải thích vì sao doanh nghiệp đầu tư vào hiệu quả năng lượng.', en: 'Explain in 2 sentences why firms invest in energy efficiency.' },
      ],
      voicePromptEn: 'When financial incentives and regulations align, sustainability shifts from optional PR to core risk management.',
      voicePromptVi: 'Khi động lực tài chính và quy định đồng bộ, tính bền vững chuyển từ PR tùy chọn thành quản trị rủi ro cốt lõi.',
      nextDayTeaser: { vi: 'Ngày 4: Thói quen tiêu dùng có trách nhiệm mà không bị quá tải!', en: 'Day 4: Practical sustainable habits for everyday consumers!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w233d3-q1',
            question: { vi: 'Theo người B, doanh nghiệp thông minh xem ESG là gì?', en: 'How do smart firms view ESG according to Speaker B?' },
            options: ['Risk management that lowers bills and avoids fines', 'Pure charity with zero return', 'Temporary social media trend'],
            correctIndex: 0,
            explanation: { vi: 'Quản trị rủi ro giúp giảm hóa đơn năng lượng và tránh tiền phạt.', en: 'Risk management that lowers bills and avoids future fines.' },
          },
          {
            id: 'w233d3-q2',
            question: { vi: 'Nhóm nào đang chú ý sát hơn đến tác động lên các bên liên quan?', en: 'Who is paying closer attention to stakeholder impact?' },
            options: ['Younger talent and institutional investors', 'Only retired shoppers', 'Short-term day traders'],
            correctIndex: 0,
            explanation: { vi: 'Nhân sự trẻ và các nhà đầu tư tổ chức.', en: 'Younger talent and institutional investors.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'pragmatic-sustainable-consumption',
      title: { vi: 'Tiêu dùng bền vững thực tế & Không cực đoan', en: 'Pragmatic Sustainable Consumption' },
      subtitle: { vi: 'cost-per-wear, overconsumption, secondhand, durable, mindful', en: 'Evaluate everyday purchasing choices without eco-guilt' },
      goal: {
        vi: 'Trình bày được cách tiêu dùng bền vững thực tế như mua đồ bền, tính chi phí trên mỗi lần sử dụng và mua đồ cũ.',
        en: 'Discuss practical sustainable habits such as buying durable goods, secondhand options, and cost-per-use.',
      },
      intro: {
        vi: 'Sống xanh không có nghĩa là vứt hết đồ cũ để mua đồ "eco" mới. Ngày 4 bàn về tiêu dùng tỉnh táo và giảm mua sắm dư thừa.',
        en: 'Sustainability does not mean throwing away what you own to buy "eco" replacements. Day 4 focuses on durability and mindful buying.',
      },
      vocab: [
        { en: 'overconsumption', ipa: '/ˌoʊ.vɚ.kənˈsʌmp.ʃən/', vi: 'tiêu dùng quá mức', example: 'The greenest product is often the one you avoid buying out of overconsumption.', exampleVi: 'Sản phẩm xanh nhất thường là món bạn không mua do tiêu dùng quá mức.' },
        { en: 'durable', ipa: '/ˈdʊr.ə.bəl/', vi: 'bền bỉ, dùng được lâu', example: 'Spending a little more on durable shoes saves money over five years.', exampleVi: 'Chi thêm một chút cho đôi giày bền sẽ tiết kiệm tiền trong 5 năm.' },
        { en: 'cost per use', ipa: '/kɑːst pɝː juːs/', vi: 'chi phí trên mỗi lần sử dụng', example: 'Calculating cost per use reveals why cheap fast fashion is rarely a bargain.', exampleVi: 'Tính chi phí trên mỗi lần mặc cho thấy thời trang nhanh giá rẻ hiếm khi là món hời.' },
      ],
      patterns: [
        {
          en: 'Instead of chasing [every eco-labeled product], focusing on [durability] and [cost per use] curbs [overconsumption].',
          vi: 'Thay vì chạy theo [mọi sản phẩm gắn mác xanh], tập trung vào [độ bền] và [chi phí mỗi lần dùng] giúp kiềm chế [tiêu dùng quá mức].',
        },
      ],
      pronunciation: [
        {
          sound: 'durable /ˈdʊr.ə.bəl/',
          ipa: '/ˈdʊr.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu DUR: ĐUR-ờ-bồl.', en: 'Stress DUR: DOOR-uh-buhl.' },
          example: 'durable · overconsumption · secondhand',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I get overwhelmed trying to pick the most eco-friendly brand in every aisle.' },
        { speaker: 'B', text: 'Honestly, the simplest rule is just fighting overconsumption—use what you already own first.' },
        { speaker: 'A', text: 'And when I genuinely need something new?' },
        { speaker: 'B', text: 'Look at durability, repairability, or secondhand options, and check the cost per use rather than just the sticker price.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một món đồ bền giúp bạn tiết kiệm về lâu dài.', en: 'Say 2 sentences about a durable item that saved you money over time.' },
      ],
      voicePromptEn: 'Focusing on durability, secondhand options, and cost per use is the most practical way to curb overconsumption.',
      voicePromptVi: 'Tập trung vào độ bền, lựa chọn đồ cũ và chi phí mỗi lần dùng là cách thực tế nhất để kiềm chế tiêu dùng quá mức.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Kinh doanh bền vững & Tẩy xanh!', en: 'Day 5: 2-minute synthesis talk on Sustainability & Greenwashing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w233d4-q1',
            question: { vi: 'Nguyên tắc đơn giản nhất mà người B gợi ý là gì?', en: 'What is the simplest rule Speaker B recommends?' },
            options: ['Buy only imported eco-brands', 'Fight overconsumption and use what you already own first', 'Replace all appliances yearly'],
            correctIndex: 1,
            explanation: { vi: 'Giảm tiêu dùng quá mức và tận dụng đồ đang có trước.', en: 'Fight overconsumption and use what you already own first.' },
          },
          {
            id: 'w233d4-q2',
            question: { vi: 'Khi thực sự cần mua đồ mới, người B khuyên xét chỉ số nào?', en: 'When buying something new, what should you check besides sticker price?' },
            options: ['Cost per use and durability', 'Celebrity endorsements', 'Box color'],
            correctIndex: 0,
            explanation: { vi: 'Xem xét độ bền, khả năng sửa chữa và chi phí trên mỗi lần sử dụng.', en: 'Durability, repairability, and cost per use.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week233-monologue-review',
      title: { vi: 'Tổng hợp Tuần 233: Bài nói 2 phút về Kinh doanh bền vững', en: 'Week 233 Review: 2-Minute Sustainability Talk' },
      subtitle: { vi: 'Kết nối tẩy xanh, kinh tế tuần hoàn, ESG và tiêu dùng tỉnh táo', en: 'Connect greenwashing, circular models, ESG, and mindful buying' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây phân tích cách phân biệt doanh nghiệp xanh thật với tẩy xanh.',
        en: 'Deliver a clear 90–120 second talk on separating genuine corporate sustainability from greenwashing.',
      },
      intro: {
        vi: 'Tổng kết Tuần 233 bằng một bài nói B2 sắc sảo, kết hợp góc nhìn doanh nghiệp, nhà đầu tư và người tiêu dùng.',
        en: 'Pull together Week 233 into a sharp B2 talk bridging corporate strategy, regulation, and everyday consumer habits.',
      },
      vocab: [
        { en: 'accountable', ipa: '/əˈkaʊn.t̬ə.bəl/', vi: 'chịu trách nhiệm giải trình', example: 'Clear data holds companies accountable for their climate pledges.', exampleVi: 'Dữ liệu minh bạch buộc doanh nghiệp chịu trách nhiệm giải trình cho các cam kết khí hậu.' },
      ],
      patterns: [
        {
          en: 'Genuine sustainability goes beyond [vague greenwashing]; it requires [measurable emissions cuts], [circular design], and [informed consumers].',
          vi: 'Tính bền vững thực chất vượt xa [tẩy xanh mơ hồ]; nó đòi hỏi [giảm phát thải đo được], [thiết kế tuần hoàn] và [người tiêu dùng hiểu biết].',
        },
      ],
      pronunciation: [
        {
          sound: 'greenwashing · refurbish · overconsumption',
          ipa: '/ˈɡriːn.wɑː.ʃɪŋ · ˌriːˈfɝː.bɪʃ · ˌoʊ.vɚ.kənˈsʌmp.ʃən/',
          tip: { vi: 'Giữ nhịp nói chắc, nhấn rõ từ khóa tương phản.', en: 'Keep a confident pace and emphasize contrast words.' },
          example: 'greenwashing · refurbish · overconsumption',
        },
      ],
      audioLines: [
        'Sustainability has become a major selling point, yet not every "eco-friendly" label tells the full story.',
        'Without third-party certification, vague environmental claims often amount to greenwashing.',
        'By contrast, genuinely sustainable firms measure their carbon footprint, cut emissions, and design products for a circular economy.',
        'Offering repairable goods and refurbished options extends product lifespan while reducing material waste.',
        'At the same time, stronger ESG incentives and regulations hold stakeholders accountable for long-term impact.',
        'As consumers, prioritizing durability and cost per use over overconsumption pushes the entire market in a healthier direction.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách chuyển ý bằng "By contrast" và "At the same time".', en: 'Listen twice, noting transitions like "By contrast" and "At the same time".' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về kinh doanh bền vững và tẩy xanh.', en: 'Speak for 90–120 seconds unscripted on sustainable business and greenwashing.' },
      ],
      voicePromptEn: 'Genuine sustainability replaces vague greenwashing with measurable emissions cuts, circular design, and durable products.',
      voicePromptVi: 'Tính bền vững thực chất thay thế chiêu tẩy xanh mơ hồ bằng mức giảm khí thải đo được, thiết kế tuần hoàn và sản phẩm bền bỉ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Kinh doanh bền vững!', en: 'Day 6: Speed Drill on Sustainability & Greenwashing!' },
    },
    {
      dayNumber: 6,
      slug: 'week233-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bền vững & Tẩy xanh', en: 'Speed Drill: Sustainability & Greenwashing' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond decisively within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về greenwashing, chứng nhận độc lập, kinh tế tuần hoàn và tiêu dùng bền vững.',
        en: 'Respond swiftly to prompts on greenwashing, certification, circular design, and mindful buying.',
      },
      intro: {
        vi: 'Trả lời ngắn gọn, sắc bén ở cấp độ B2.',
        en: 'Deliver crisp, evidence-focused B2 answers.',
      },
      vocab: [
        { en: 'net-zero', ipa: '/ˌnet ˈzɪr.oʊ/', vi: 'phát thải ròng bằng không', example: 'Credible net-zero pledges include short-term milestones.', exampleVi: 'Cam kết phát thải ròng bằng không đáng tin cậy luôn đi kèm các mốc ngắn hạn.' },
      ],
      patterns: [
        {
          en: 'To verify [a green claim], look for [third-party certification] and [measurable targets].',
          vi: 'Để kiểm chứng [một tuyên bố xanh], hãy tìm [chứng nhận bên thứ ba] và [mục tiêu đo lường được].',
        },
      ],
      pronunciation: [
        {
          sound: 'vague · durable · incentive',
          ipa: '/veɪɡ · ˈdʊr.ə.bəl · ɪnˈsen.tɪv/',
          tip: { vi: 'Nhấn âm đầu ở "durable", âm 2 ở "incentive".', en: 'Stress 1st syllable on "durable", 2nd on "incentive".' },
          example: 'vague · durable · incentive',
        },
      ],
      audioLines: [
        'How do you spot greenwashing? Vague buzzwords with zero third-party certification!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To spot greenwashing, look past vague buzzwords and check for third-party certification and measurable emissions cuts.',
      voicePromptVi: 'Để nhận diện tẩy xanh, hãy nhìn qua những từ sáo rỗng để kiểm tra chứng nhận bên thứ ba và mức giảm khí thải đo được.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp rà soát chiến dịch truyền thông bền vững!', en: 'Day 7: Role-play auditing a brand’s sustainability claims!' },
      speedDrill: [
        {
          id: 'w233-sd1',
          questionEn: 'What is greenwashing in simple terms?',
          questionVi: 'Nói đơn giản thì tẩy xanh (greenwashing) là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Making vague or exaggerated eco-claims without measurable environmental impact.',
          hintVi: 'Dùng "vague" và "measurable".',
        },
        {
          id: 'w233-sd2',
          questionEn: 'How can shoppers verify whether a green label is trustworthy?',
          questionVi: 'Người mua kiểm chứng nhãn xanh có đáng tin hay không bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Look for independent third-party certification and transparent emissions data.',
          hintVi: 'Dùng "third-party certification".',
        },
        {
          id: 'w233-sd3',
          questionEn: 'How does a circular economy differ from a throwaway model?',
          questionVi: 'Kinh tế tuần hoàn khác gì mô hình dùng rồi vứt?',
          responseSeconds: 5,
          modelAnswerEn: 'It extends product lifespan through repair, reuse, and refurbishment instead of landfill waste.',
          hintVi: 'Dùng "lifespan" và "refurbishment".',
        },
        {
          id: 'w233-sd4',
          questionEn: 'Why do smart companies treat ESG as risk management?',
          questionVi: 'Tại sao doanh nghiệp thông minh coi ESG là quản trị rủi ro?',
          responseSeconds: 5,
          modelAnswerEn: 'Because energy efficiency cuts costs and early compliance avoids future fines.',
          hintVi: 'Dùng "compliance" và "fines".',
        },
        {
          id: 'w233-sd5',
          questionEn: 'Why does cost per use matter more than sticker price?',
          questionVi: 'Tại sao chi phí mỗi lần dùng lại quan trọng hơn giá niêm yết?',
          responseSeconds: 4,
          modelAnswerEn: 'Because durable goods last longer, saving money and reducing overconsumption.',
          hintVi: 'Dùng "durable" và "overconsumption".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week233-roleplay',
      title: { vi: 'Nhập vai: Kiểm duyệt thông điệp bền vững của thương hiệu', en: 'Role-Play: Auditing a Green Marketing Pitch' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng giám đốc thương hiệu Maya', en: '8-turn brand audit with Maya' },
      goal: {
        vi: 'Góp ý thẳng thắn để loại bỏ ngôn từ tẩy xanh mơ hồ và đề xuất sáng kiến kinh tế tuần hoàn có bằng chứng.',
        en: 'Flag greenwashing risks in a campaign pitch and propose verifiable circular-economy actions.',
      },
      intro: {
        vi: 'Giám đốc thương hiệu Maya vừa gửi dự thảo chiến dịch "100% Xanh" cho dòng sản phẩm mới. Hãy giúp Maya tránh rủi ro tẩy xanh và xây dựng uy tín thật!',
        en: 'Brand director Maya drafted a "100% Green" campaign for a new product line. Help her replace vague claims with credible action.',
      },
      vocab: [
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh bằng dữ liệu cụ thể', example: 'Regulators require brands to substantiate every environmental claim.', exampleVi: 'Cơ quan quản lý yêu cầu thương hiệu chứng minh bằng dữ liệu mọi tuyên bố môi trường.' },
      ],
      patterns: [
        {
          en: 'Unless we can [substantiate] that claim with [third-party data], calling it ["100% green"] risks [a greenwashing backlash].',
          vi: 'Trừ phi ta [chứng minh được] tuyên bố đó bằng [dữ liệu bên thứ ba], việc gọi là ["100% xanh"] có nguy cơ gây [phản ứng ngược vì tẩy xanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate · greenwashing · circular',
          ipa: '/səbˈstæn.ʃi.eɪt · ˈɡriːn.wɑː.ʃɪŋ · ˈsɝː.kjə.lɚ/',
          tip: { vi: 'Nhấn âm 2 STAN ở "substantiate": sờb-STAN-shi-ayt.', en: 'Stress STAN in "substantiate": suhb-STAN-shee-ayt.' },
          example: 'substantiate · greenwashing · circular',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our agency proposed calling the new packaging "100% Planet-Friendly" in big green letters.' },
        { speaker: 'B', text: 'Hold on—unless we can substantiate that with third-party certification, it sounds like vague greenwashing.' },
        { speaker: 'A', text: 'Good catch. What measurable step could we highlight instead?' },
        { speaker: 'B', text: 'Let us publish our carbon footprint reduction and launch a repair-and-refurbish program for older units.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Maya và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'Unless we can substantiate that slogan with third-party certification, we risk a greenwashing backlash.',
      voicePromptVi: 'Trừ phi ta chứng minh được khẩu hiệu đó bằng chứng nhận bên thứ ba, ta có nguy cơ hứng chịu phản ứng ngược vì tẩy xanh.',
      nextDayTeaser: { vi: 'Tuần 234: Thương mại điện tử, Gói thuê bao & Thanh toán không tiền mặt!', en: 'Week 234: E-Commerce, Subscriptions & Cashless Pay!' },
      rolePlay: {
        scenario: { vi: 'Rà soát chiến dịch truyền thông bền vững cùng giám đốc thương hiệu Maya.', en: 'Sustainability campaign audit with brand director Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Cố vấn phát triển bền vững (Sustainability Advisor)',
        lines: [
          { speaker: 'partner', en: 'Thanks for reviewing our campaign draft! The agency loves the headline "100% Eco-Pure" on our new shipping boxes.', vi: 'Cảm ơn bạn đã xem bản nháp chiến dịch! Bên agency rất thích dòng tiêu đề "100% Thuần Khiết Sinh Thái" trên hộp giao hàng mới.' },
          { speaker: 'learner', en: 'Glad you asked me early, Maya. "100% Eco-Pure" is too vague—unless we substantiate it, critics will call it greenwashing.', vi: 'May quá bạn hỏi sớm, Maya ạ. "100% Thuần Khiết Sinh Thái" quá mơ hồ—nếu không chứng minh được bằng dữ liệu, giới phê bình sẽ gọi đó là tẩy xanh.', hint: { vi: 'Dùng "vague", "substantiate" và "greenwashing".', en: 'Use "vague", "substantiate", and "greenwashing".' } },
          { speaker: 'partner', en: 'Whoa, we definitely want to avoid a backlash. What kind of proof makes a claim credible?', vi: 'Ôi, chắc chắn ta muốn tránh phản ứng ngược rồi. Loại bằng chứng nào giúp tuyên bố trở nên đáng tin?' },
          { speaker: 'learner', en: 'Stick to specific facts backed by third-party certification—for example, stating the exact percentage of recycled fiber and our carbon footprint cut.', vi: 'Hãy bám vào số liệu cụ thể có chứng nhận bên thứ ba—ví dụ nêu chính xác tỷ lệ sợi tái chế và mức giảm dấu chân carbon của mình.', hint: { vi: 'Dùng "third-party certification" và "carbon footprint".', en: 'Use "third-party certification" and "carbon footprint".' } },
          { speaker: 'partner', en: 'That is much cleaner. Beyond packaging, how can we build real circular economy value into our products?', vi: 'Rõ ràng hơn hẳn. Ngoài bao bì, làm sao ta đưa giá trị kinh tế tuần hoàn thực chất vào sản phẩm?' },
          { speaker: 'learner', en: 'We could make parts easier to replace and launch a trade-in program to refurbish returned devices, extending their lifespan.', vi: 'Ta có thể làm linh kiện dễ thay hơn và mở chương trình thu cũ để tân trang thiết bị trả về, kéo dài tuổi thọ sản phẩm.', hint: { vi: 'Dùng "refurbish" và "lifespan".', en: 'Use "refurbish" and "lifespan".' } },
          { speaker: 'partner', en: 'Will finance sign off on that, or will they see it as an extra cost?', vi: 'Bộ phận tài chính có duyệt không, hay họ sẽ coi đó là chi phí đội thêm?' },
          { speaker: 'learner', en: 'Show them the long-term incentives: lower raw material waste, stronger stakeholder trust, and early compliance with upcoming rules.', vi: 'Hãy cho họ thấy động lực dài hạn: giảm lãng phí nguyên liệu, tăng niềm tin các bên liên quan và tuân thủ sớm các quy định sắp tới.', hint: { vi: 'Kết bằng "incentives", "stakeholder" và "compliance".', en: 'Wrap up with "incentives", "stakeholder", and "compliance".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w233-c1', label: { vi: 'Nhận diện & phân tích chuẩn rủi ro tẩy xanh', en: 'Accurate greenwashing risk critique' }, description: { vi: 'Chỉ rõ sự mơ hồ và yêu cầu dữ liệu/chứng nhận bên thứ ba.', en: 'Flagged vague claims and required third-party proof.' }, maxPoints: 5 },
        { id: 'w233-c2', label: { vi: 'Đề xuất mô hình tuần hoàn & động lực tài chính', en: 'Circular solutions & business incentives' }, description: { vi: 'Kết nối refurbish, lifespan với compliance và niềm tin các bên liên quan.', en: 'Linked circular design with compliance and stakeholder trust.' }, maxPoints: 5 },
        { id: 'w233-c3', label: { vi: 'Phát âm chuẩn & diễn đạt thuyết phục B2', en: 'Clear pronunciation & persuasive B2 tone' }, description: { vi: 'Phát âm chuẩn "substantiate", "vague", "emissions", "refurbish".', en: 'Accurate stress and constructive executive tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_234 = buildWeekLessons({
  weekNumber: 234,
  level: 'Level B1→B2',
  weekTitleVi: 'Thương mại điện tử & Thanh toán số',
  weekTitleEn: 'E-Commerce, Subscriptions & Cashless Pay',
  days: [
    {
      dayNumber: 1,
      slug: 'frictionless-ecommerce-and-subscription-fatigue',
      title: { vi: 'Thương mại điện tử mượt mà & Mệt mỏi vì gói thuê bao', en: 'Frictionless E-Commerce & Subscription Fatigue' },
      subtitle: { vi: 'one-click checkout, subscription fatigue, recurring, frictionless, impulse', en: 'Analyze how digital convenience reshapes spending habits' },
      goal: {
        vi: 'Phân tích được mặt trái của thanh toán một chạm và hiện tượng "mệt mỏi vì quá nhiều gói thuê bao" (subscription fatigue).',
        en: 'Analyze how frictionless checkout and recurring subscriptions reshape consumer spending.',
      },
      intro: {
        vi: 'Mua hàng chỉ bằng một chạm hoặc quét khuôn mặt tiện thật, nhưng lại khiến ta chi tiêu nhanh hơn cảm nhận thực tế. Tuần 234 khám phá kinh tế số và thanh toán không tiền mặt.',
        en: 'One-click checkout and biometric pay feel effortless, yet they also remove the natural pause before spending. Week 234 dives into digital commerce.',
      },
      vocab: [
        { en: 'frictionless', ipa: '/ˈfrɪk.ʃən.ləs/', vi: 'mượt mà, không có trở ngại', example: 'Frictionless checkout boosts sales, yet makes overspending much easier.', exampleVi: 'Thanh toán mượt mà giúp tăng doanh số, nhưng cũng khiến người dùng dễ chi quá tay.' },
        { en: 'subscription fatigue', ipa: '/səbˈskrɪp.ʃən fəˈtiːɡ/', vi: 'sự mệt mỏi vì quá nhiều gói thuê bao trả định kỳ', example: 'Consumers are feeling subscription fatigue as even basic apps charge monthly fees.', exampleVi: 'Người dùng đang thấy mệt mỏi với gói thuê bao khi ngay cả ứng dụng cơ bản cũng thu phí tháng.' },
        { en: 'recurring charge', ipa: '/rɪˈkɝː.ɪŋ tʃɑːrdʒ/', vi: 'khoản phí trừ định kỳ', example: 'Forgotten free trials quietly turn into recurring charges.', exampleVi: 'Những bản dùng thử miễn phí bị quên lãng âm thầm biến thành khoản phí trừ định kỳ.' },
        { en: 'cashless', ipa: '/ˈkæʃ.ləs/', vi: 'không dùng tiền mặt', example: 'Cashless payments speed up queues and leave a clear digital trail.', exampleVi: 'Thanh toán không tiền mặt giúp xếp hàng nhanh hơn và để lại dấu vết số rõ ràng.' },
        { en: 'pain of paying', ipa: '/peɪn əv ˈpeɪ.ɪŋ/', vi: 'cảm giác "xót tiền" khi rút ví trả tiền', example: 'Tap-to-pay reduces the psychological pain of paying compared to handing over cash.', exampleVi: 'Chạm để thanh toán làm giảm cảm giác xót tiền so với việc rút tiền mặt.' },
      ],
      patterns: [
        {
          en: 'Because [frictionless payments] dull [the pain of paying], shoppers often underestimate [their monthly total].',
          vi: 'Vì [thanh toán mượt mà] làm mờ [cảm giác xót tiền], người mua thường đánh giá thấp [tổng chi tiêu hằng tháng].',
        },
        {
          en: 'As more services shift to [recurring charges], [subscription fatigue] is pushing users to [cancel unused plans].',
          vi: 'Khi ngày càng nhiều dịch vụ chuyển sang [thu phí định kỳ], [sự mệt mỏi vì gói thuê bao] thúc đẩy người dùng [hủy các gói ít dùng].',
        },
      ],
      pronunciation: [
        {
          sound: 'frictionless /ˈfrɪk.ʃən.ləs/',
          ipa: '/ˈfrɪk.ʃən.ləs/',
          tip: { vi: 'Nhấn âm đầu FRIK: FRIK-shừn-lờs.', en: 'Stress FRIK: FRIK-shuhn-luhs.' },
          example: 'frictionless · recurring · cashless',
        },
      ],
      audioLines: [
        'Digital wallets and one-click checkout have made online shopping remarkably frictionless.',
        'Yet behavioral economists point out that removing physical cash also dulls the psychological pain of paying.',
        'At the same time, everything from music to software now relies on recurring charges.',
        'That shift has triggered widespread subscription fatigue, as households juggle a dozen small monthly bills.',
        'Setting calendar reminders for free trials and reviewing digital statements keeps convenience from turning into silent overspending.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "the pain of paying" và "subscription fatigue".', en: 'Listen to the 5 lines, noting "the pain of paying" and "subscription fatigue".' },
        { vi: 'Thu âm 3 câu chia sẻ thói quen kiểm soát thanh toán một chạm và gói thuê bao.', en: 'Record 3 sentences on how you keep one-click shopping and subscriptions under control.' },
      ],
      voicePromptEn: 'Because frictionless payments dull the pain of paying, households must watch recurring charges to avoid subscription fatigue.',
      voicePromptVi: 'Vì thanh toán mượt mà làm giảm cảm giác xót tiền, các hộ gia đình cần theo dõi phí định kỳ để tránh mệt mỏi vì gói thuê bao.',
      nextDayTeaser: { vi: 'Ngày 2: Mua trước trả sau (BNPL) — Tiện lợi hay Cái bẫy nợ?', en: 'Day 2: Buy Now, Pay Later—convenience or debt trap?' },
    },
    {
      dayNumber: 2,
      slug: 'buy-now-pay-later-and-digital-credit',
      title: { vi: 'Mua trước trả sau (BNPL) & Tín dụng số', en: 'Buy Now, Pay Later & Digital Credit' },
      subtitle: { vi: 'installment, late fee, debt trap, affordability, transparent', en: 'Weigh the convenience and hidden risks of split-payment apps' },
      goal: {
        vi: 'Nghe hiểu cuộc tranh luận về dịch vụ Mua trước trả sau (BNPL) và nguy cơ chi tiêu vượt khả năng chi trả.',
        en: 'Understand a debate on Buy Now, Pay Later services and the risk of hidden debt accumulation.',
      },
      intro: {
        vi: 'Chia nhỏ hóa đơn thành 4 kỳ không lãi suất nghe rất nhẹ nhàng, nhưng nếu chồng nhiều đơn cùng lúc thì sao? Ngày 2 phân tích hai mặt của BNPL.',
        en: 'Splitting a checkout bill into four interest-free installments sounds painless—until multiple plans overlap. Hear two friends weigh BNPL.',
      },
      vocab: [
        { en: 'installment', ipa: '/ɪnˈstɑːl.mənt/', vi: 'kỳ trả góp', example: 'Four small installments feel harmless until three purchases overlap.', exampleVi: 'Bốn kỳ trả góp nhỏ nghe có vẻ vô hại cho tới khi ba đơn hàng chồng chéo nhau.' },
        { en: 'late fee', ipa: '/leɪt fiː/', vi: 'phí phạt chậm thanh toán', example: 'Missing a single due date can trigger steep late fees.', exampleVi: 'Trễ một kỳ thanh toán có thể kéo theo phí phạt rất cao.' },
        { en: 'debt trap', ipa: '/det træp/', vi: 'cái bẫy nợ nần', example: 'Using credit to cover everyday groceries can turn into a debt trap.', exampleVi: 'Dùng tín dụng để trả tiền đi chợ hằng ngày dễ biến thành cái bẫy nợ.' },
      ],
      patterns: [
        {
          en: 'Although [split installments] seem [interest-free], stacking multiple plans can create a [silent debt trap].',
          vi: 'Mặc dù [chia kỳ trả góp] có vẻ [không lãi suất], việc chồng nhiều đơn có thể tạo ra [cái bẫy nợ âm thầm].',
        },
      ],
      pronunciation: [
        {
          sound: 'installment /ɪnˈstɑːl.mənt/',
          ipa: '/ɪnˈstɑːl.mənt/',
          tip: { vi: 'Nhấn âm 2 STALL: in-STOL-mừnt.', en: 'Stress STALL: in-STAWL-muhnt.' },
          example: 'installment · late fee · debt trap',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you tried those Buy Now, Pay Later buttons at checkout? Zero interest in four installments sounds great.' },
        { speaker: 'B', text: 'They can work for a planned, necessary purchase, yet they make unaffordable items feel cheap in the moment.' },
        { speaker: 'A', text: 'What is the main catch if there is no interest?' },
        { speaker: 'B', text: 'People lose track when multiple installments overlap, and one missed payment brings steep late fees—turning convenience into a debt trap.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 3 câu.', en: 'Listen and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu nêu điều kiện để sử dụng trả góp một cách an toàn.', en: 'State two conditions for using installment plans safely.' },
      ],
      voicePromptEn: 'Although split installments seem harmless, overlapping due dates and steep late fees can create a debt trap.',
      voicePromptVi: 'Mặc dù chia kỳ trả góp có vẻ vô hại, các hạn trả chồng chéo và phí phạt trễ cao có thể tạo thành cái bẫy nợ.',
      nextDayTeaser: { vi: 'Ngày 3: Xã hội không tiền mặt — Tiện ích vs. Quyền riêng tư!', en: 'Day 3: Cashless societies—speed vs. privacy & inclusion!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w234d2-q1',
            question: { vi: 'Khi nào người B cho rằng BNPL có thể dùng được?', en: 'When does Speaker B say BNPL can work?' },
            options: ['For impulse luxury shopping', 'For a planned, necessary purchase', 'For daily coffee orders'],
            correctIndex: 1,
            explanation: { vi: 'Cho một món đồ cần thiết và đã nằm trong kế hoạch.', en: 'For a planned, necessary purchase.' },
          },
          {
            id: 'w234d2-q2',
            question: { vi: 'Rủi ro chính của BNPL dù không tính lãi suất là gì?', en: 'What is the main catch even without interest?' },
            options: ['Items take longer to ship', 'Overlapping installments and steep late fees', 'Higher store taxes'],
            correctIndex: 1,
            explanation: { vi: 'Các kỳ trả góp chồng chéo dễ quên và bị phạt chậm trả cao.', en: 'Overlapping installments and steep late fees.' },
          },
          {
            id: 'w234d2-q3',
            question: { vi: 'Tác động tâm lý của việc chia 4 kỳ là gì?', en: 'What psychological effect do split payments create?' },
            options: ['They make unaffordable items feel cheap in the moment', 'They make checkout slower', 'They encourage saving cash'],
            correctIndex: 0,
            explanation: { vi: 'Khiến món đồ vượt khả năng tài chính trông có vẻ rẻ lúc bấm mua.', en: 'They make unaffordable items feel cheap in the moment.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cashless-society-privacy-and-inclusion',
      title: { vi: 'Xã hội không tiền mặt: Tốc độ, Dữ liệu & Hòa nhập', en: 'Cashless Society: Speed, Privacy & Inclusion' },
      subtitle: { vi: 'digital divide, data privacy, unbanked, transaction, outage', en: 'Debate the pros and cons of going fully cashless' },
      goal: {
        vi: 'Trình bày được cả lợi ích (tốc độ, minh bạch thuế) lẫn hạn chế (quyền riêng tư, người chưa có tài khoản ngân hàng) của thanh toán số.',
        en: 'Discuss both the efficiency of cashless systems and concerns around privacy, outages, and financial inclusion.',
      },
      intro: {
        vi: 'Thanh toán mã QR và thẻ chạm đang phổ biến khắp nơi. Nhưng điều gì xảy ra với người lớn tuổi hoặc khi mạng bị sập?',
        en: 'QR codes and tap-to-pay are everywhere, yet what happens to unbanked citizens or when payment networks go down?',
      },
      vocab: [
        { en: 'digital divide', ipa: '/ˌdɪdʒ.ə.t̬əl dɪˈvaɪd/', vi: 'khoảng cách số (giữa người rành công nghệ và người thiếu tiếp cận)', example: 'Going cash-free overnight can widen the digital divide for seniors.', exampleVi: 'Bỏ hoàn toàn tiền mặt chỉ sau một đêm có thể nới rộng khoảng cách số với người cao tuổi.' },
        { en: 'unbanked', ipa: '/ʌnˈbæŋkt/', vi: 'chưa có tài khoản ngân hàng', example: 'Cashless-only stores unintentionally exclude unbanked residents.', exampleVi: 'Cửa hàng chỉ nhận thanh toán số vô tình loại trừ những người chưa có tài khoản ngân hàng.' },
        { en: 'data privacy', ipa: '/ˈdeɪ.t̬ə ˈpraɪ.və.si/', vi: 'quyền riêng tư dữ liệu', example: 'Every digital transaction raises questions about data privacy.', exampleVi: 'Mỗi giao dịch số đều đặt ra câu hỏi về quyền riêng tư dữ liệu.' },
      ],
      patterns: [
        {
          en: 'While [cashless payments] boost [speed and hygiene], keeping [cash as a backup] protects [data privacy] and [unbanked citizens].',
          vi: 'Dù [thanh toán không tiền mặt] tăng [tốc độ và vệ sinh], giữ [tiền mặt làm phương án dự phòng] giúp bảo vệ [quyền riêng tư dữ liệu] và [người chưa có tài khoản].',
        },
      ],
      pronunciation: [
        {
          sound: 'transaction /trænˈzæk.ʃən/',
          ipa: '/trænˈzæk.ʃən/',
          tip: { vi: 'Nhấn âm 2 ZAK: tran-ZÁK-shừn.', en: 'Stress ZAK: tran-ZAK-shuhn.' },
          example: 'transaction · unbanked · privacy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I barely carry cash anymore—QR codes and mobile wallets are so fast.' },
        { speaker: 'B', text: 'They are super convenient, though I worry about a completely cashless society.' },
        { speaker: 'A', text: 'Why? Isn’t digital payment cleaner and easier to track?' },
        { speaker: 'B', text: 'Yes, yet if a network outage hits, or if unbanked seniors are left behind by the digital divide, having cash as a backup really matters.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu nêu lý do nên giữ tiền mặt song song với thanh toán số.', en: 'Give 2 reasons for keeping cash alongside digital payments.' },
      ],
      voicePromptEn: 'While cashless payments boost speed, keeping cash as a backup protects data privacy and bridges the digital divide.',
      voicePromptVi: 'Dù thanh toán không tiền mặt tăng tốc độ, giữ tiền mặt làm dự phòng giúp bảo vệ quyền riêng tư và thu hẹp khoảng cách số.',
      nextDayTeaser: { vi: 'Ngày 4: Tối ưu hoàn trả hàng & Chi phí ẩn của thương mại điện tử!', en: 'Day 4: E-commerce returns & hidden logistics costs!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the audio.' },
        items: [
          {
            id: 'w234d3-q1',
            question: { vi: 'Người B lo ngại điều gì nếu bỏ hoàn toàn tiền mặt?', en: 'What concerns Speaker B about a completely cashless society?' },
            options: ['Slower checkout lines', 'Network outages and excluding unbanked seniors', 'Paper receipts'],
            correctIndex: 1,
            explanation: { vi: 'Sự cố mất mạng và việc người lớn tuổi/chưa có tài khoản ngân hàng bị bỏ lại phía sau.', en: 'Network outages and leaving unbanked seniors behind.' },
          },
          {
            id: 'w234d3-q2',
            question: { vi: 'Giải pháp cân bằng được nhắc tới là gì?', en: 'What balanced approach is mentioned?' },
            options: ['Banning mobile wallets', 'Keeping cash as a backup alongside digital pay', 'Using only gold coins'],
            correctIndex: 1,
            explanation: { vi: 'Giữ tiền mặt làm phương án dự phòng song song với ví điện tử.', en: 'Keeping cash as a backup.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'ecommerce-returns-and-unit-economics',
      title: { vi: 'Chi phí hoàn trả hàng & Kinh tế đơn vị trong TMĐT', en: 'E-Commerce Returns & Hidden Logistics Costs' },
      subtitle: { vi: 'return rate, reverse logistics, customer acquisition, free shipping', en: 'Explain why "free shipping" and easy returns are costly for retailers' },
      goal: {
        vi: 'Giải thích được gánh nặng tài chính và môi trường của tỷ lệ hoàn trả hàng cao trong thương mại điện tử.',
        en: 'Explain the financial and environmental cost of high e-commerce return rates.',
      },
      intro: {
        vi: 'Khách hàng thích "miễn phí vận chuyển và đổi trả 30 ngày", nhưng đằng sau mỗi đơn hoàn lại là bài toán chi phí ngược rất tốn kém.',
        en: '"Free shipping and 30-day returns" drive online conversions, yet reverse logistics quietly squeezes retailer margins.',
      },
      vocab: [
        { en: 'reverse logistics', ipa: '/rɪˈvɝːs ləˈdʒɪs.tɪks/', vi: 'hậu cần ngược (xử lý hàng hoàn trả)', example: 'Handling reverse logistics costs far more than shipping the initial order.', exampleVi: 'Xử lý hậu cần ngược cho hàng hoàn trả tốn kém hơn nhiều so với giao đơn ban đầu.' },
        { en: 'return rate', ipa: '/rɪˈtɝːn reɪt/', vi: 'tỷ lệ hoàn trả hàng', example: 'Accurate sizing charts helped cut our clothing return rate by a third.', exampleVi: 'Bảng đo kích thước chính xác giúp giảm một phần ba tỷ lệ hoàn trả quần áo.' },
        { en: 'margin squeeze', ipa: '/ˈmɑːr.dʒɪn skwiːz/', vi: 'sự thu hẹp biên lợi nhuận', example: 'Free returns on low-priced items cause a severe margin squeeze.', exampleVi: 'Miễn phí đổi trả cho hàng giá rẻ gây thu hẹp biên lợi nhuận nghiêm trọng.' },
      ],
      patterns: [
        {
          en: 'Because [reverse logistics] is expensive, reducing [the return rate] through [better sizing tools] protects [profit margins].',
          vi: 'Vì [hậu cần ngược] rất tốn kém, việc giảm [tỷ lệ hoàn hàng] qua [công cụ chọn kích cỡ tốt hơn] giúp bảo vệ [biên lợi nhuận].',
        },
      ],
      pronunciation: [
        {
          sound: 'reverse logistics /rɪˈvɝːs ləˈdʒɪs.tɪks/',
          ipa: '/rɪˈvɝːs ləˈdʒɪs.tɪks/',
          tip: { vi: 'Nhấn âm 2 VERSE ở "reverse" và JIS ở "logistics".', en: 'Stress VERSE in "reverse" and JIS in "logistics".' },
          example: 'reverse logistics · return rate · margin squeeze',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why are some online stores suddenly charging a small fee for mail-in returns?' },
        { speaker: 'B', text: 'Because high return rates and reverse logistics were causing a massive margin squeeze.' },
        { speaker: 'A', text: 'I suppose inspecting, repacking, and reshipping items takes a lot of labor.' },
        { speaker: 'B', text: 'Exactly—and many brands now invest in better sizing guides and customer photos so shoppers pick the right fit the first time.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu giải thích vì sao các sàn TMĐT tìm cách giảm tỷ lệ hoàn trả hàng.', en: 'Explain in 2 sentences why online retailers work to cut return rates.' },
      ],
      voicePromptEn: 'Because reverse logistics creates a severe margin squeeze, better sizing guides help cut return rates.',
      voicePromptVi: 'Vì hậu cần ngược gây thu hẹp biên lợi nhuận nghiêm trọng, hướng dẫn chọn size tốt hơn giúp giảm tỷ lệ hoàn hàng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Thương mại điện tử & Thanh toán số!', en: 'Day 5: 2-minute synthesis talk on E-Commerce & Cashless Pay!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w234d4-q1',
            question: { vi: 'Tại sao một số cửa hàng online bắt đầu thu phí nhỏ cho đơn hoàn trả?', en: 'Why do some online stores charge a small fee for mail-in returns?' },
            options: ['High return rates and reverse logistics squeezed their margins', 'Post offices closed', 'They stopped selling clothes'],
            correctIndex: 0,
            explanation: { vi: 'Tỷ lệ hoàn hàng cao và chi phí hậu cần ngược làm thu hẹp biên lợi nhuận.', en: 'High return rates and reverse logistics caused a margin squeeze.' },
          },
          {
            id: 'w234d4-q2',
            question: { vi: 'Cách nào giúp khách chọn đúng ngay lần đầu?', en: 'What helps shoppers pick the right item the first time?' },
            options: ['Better sizing guides and customer photos', 'Removing product descriptions', 'Shorter checkout timers'],
            correctIndex: 0,
            explanation: { vi: 'Bảng hướng dẫn kích thước chuẩn hơn và ảnh thực tế từ khách hàng.', en: 'Better sizing guides and customer photos.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week234-monologue-review',
      title: { vi: 'Tổng hợp Tuần 234: Bài nói 2 phút về Thương mại số', en: 'Week 234 Review: 2-Minute Digital Commerce Talk' },
      subtitle: { vi: 'Kết nối thanh toán mượt, gói thuê bao, BNPL và hậu cần ngược', en: 'Connect frictionless pay, subscriptions, BNPL, and returns' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây đánh giá sự tiện lợi và các chi phí ẩn của thương mại điện tử hiện đại.',
        en: 'Deliver a balanced 90–120 second talk on the convenience and hidden trade-offs of digital commerce.',
      },
      intro: {
        vi: 'Tổng kết Tuần 234 bằng một bài nói B2 cân bằng giữa góc nhìn người tiêu dùng và doanh nghiệp bán lẻ số.',
        en: 'Wrap up Week 234 by connecting consumer psychology with digital retail economics.',
      },
      vocab: [
        { en: 'convenience tax', ipa: '/kənˈviː.njəns tæks/', vi: 'cái giá phải trả cho sự tiện lợi', example: 'Delivery markups and unused subscriptions act like a quiet convenience tax.', exampleVi: 'Phí giao hàng cộng thêm và các gói thuê bao bỏ quên giống như một loại thuế tiện lợi âm thầm.' },
      ],
      patterns: [
        {
          en: 'Digital commerce removes [friction], yet both [shoppers and retailers] must manage [recurring costs and reverse logistics].',
          vi: 'Thương mại số xóa bỏ [trở ngại], nhưng cả [người mua lẫn nhà bán lẻ] đều phải quản lý [chi phí định kỳ và hậu cần ngược].',
        },
      ],
      pronunciation: [
        {
          sound: 'frictionless · installment · reverse logistics',
          ipa: '/ˈfrɪk.ʃən.ləs · ɪnˈstɑːl.mənt · rɪˈvɝːs ləˈdʒɪs.tɪks/',
          tip: { vi: 'Nhấn rõ trọng âm và giữ nhịp nói đều.', en: 'Articulate clearly with even pacing.' },
          example: 'frictionless · installment · reverse logistics',
        },
      ],
      audioLines: [
        'E-commerce and cashless payments have made buying anything effortless, from groceries to software.',
        'However, frictionless checkout dulls the pain of paying, making it easy to overlook small recurring charges.',
        'Over time, juggling too many plans causes subscription fatigue, while overlapping Buy Now, Pay Later installments can turn into a debt trap.',
        'On a broader level, going fully cashless raises valid concerns about data privacy and the digital divide for unbanked citizens.',
        'Meanwhile, retailers themselves face a margin squeeze when free shipping and high return rates drive up reverse logistics costs.',
        'In short, enjoying digital convenience safely requires mindful habits from shoppers and smarter design from businesses.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm bố cục hai chiều (người mua & nhà bán lẻ).', en: 'Listen twice to note the dual consumer-and-retailer structure.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về thương mại điện tử và thanh toán số.', en: 'Speak for 90–120 seconds unscripted on digital commerce.' },
      ],
      voicePromptEn: 'While frictionless e-commerce offers speed, mindful budgeting and cash backups protect consumers from hidden debt and exclusion.',
      voicePromptVi: 'Dù thương mại điện tử mượt mà mang lại tốc độ, chi tiêu tỉnh táo và tiền mặt dự phòng giúp bảo vệ người dùng khỏi nợ ẩn và sự loại trừ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Thương mại điện tử!', en: 'Day 6: Speed Drill on E-Commerce & Cashless Pay!' },
    },
    {
      dayNumber: 6,
      slug: 'week234-speed-drill',
      title: { vi: 'Phản xạ nhanh: TMĐT & Thanh toán số', en: 'Speed Drill: E-Commerce & Cashless Pay' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond decisively within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về thanh toán một chạm, gói thuê bao, BNPL, khoảng cách số và hoàn trả hàng.',
        en: 'Respond swiftly to prompts on frictionless pay, subscriptions, BNPL, digital divide, and returns.',
      },
      intro: {
        vi: 'Nói gọn, đúng trọng tâm trong thời gian quy định.',
        en: 'Hit the core insight cleanly before the timer runs out.',
      },
      vocab: [
        { en: 'auto-renew', ipa: '/ˌɔː.t̬oʊ.rɪˈnuː/', vi: 'tự động gia hạn', example: 'Always check whether a trial is set to auto-renew.', exampleVi: 'Luôn kiểm tra xem gói dùng thử có bật tự động gia hạn hay không.' },
      ],
      patterns: [
        {
          en: 'Turn off [auto-renew] early so [a free trial] never becomes an unwanted [recurring charge].',
          vi: 'Hãy tắt [tự động gia hạn] sớm để [bản dùng thử] không biến thành [khoản phí định kỳ] ngoài ý muốn.',
        },
      ],
      pronunciation: [
        {
          sound: 'subscription · transaction · logistics',
          ipa: '/səbˈskrɪp.ʃən · trænˈzæk.ʃən · ləˈdʒɪs.tɪks/',
          tip: { vi: 'Nhấn âm 2 ở cả ba từ.', en: 'Stress the 2nd syllable on all three words.' },
          example: 'subscription · transaction · logistics',
        },
      ],
      audioLines: [
        'Why do cashless apps make spending easier? Because tapping a phone dulls the pain of paying!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Turning off auto-renew early prevents forgotten free trials from turning into unwanted recurring charges.',
      voicePromptVi: 'Tắt tự động gia hạn sớm giúp ngăn các bản dùng thử bị quên biến thành khoản phí định kỳ ngoài ý muốn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp tối ưu trải nghiệm thanh toán & giảm hoàn hàng!', en: 'Day 7: Role-play improving checkout & cutting return rates!' },
      speedDrill: [
        {
          id: 'w234-sd1',
          questionEn: 'Why does frictionless payment sometimes lead to overspending?',
          questionVi: 'Vì sao thanh toán mượt mà đôi khi dẫn đến chi tiêu quá tay?',
          responseSeconds: 4,
          modelAnswerEn: 'Because one-click pay dulls the psychological pain of paying.',
          hintVi: 'Dùng "pain of paying".',
        },
        {
          id: 'w234-sd2',
          questionEn: 'What causes subscription fatigue for modern consumers?',
          questionVi: 'Điều gì gây ra sự mệt mỏi vì gói thuê bao cho người tiêu dùng hiện đại?',
          responseSeconds: 5,
          modelAnswerEn: 'Juggling too many recurring monthly charges across apps and services.',
          hintVi: 'Dùng "recurring charges".',
        },
        {
          id: 'w234-sd3',
          questionEn: 'When can Buy Now, Pay Later become a debt trap?',
          questionVi: 'Khi nào Mua trước trả sau có thể trở thành cái bẫy nợ?',
          responseSeconds: 5,
          modelAnswerEn: 'When overlapping installments and steep late fees pile up beyond your budget.',
          hintVi: 'Dùng "installments" và "late fees".',
        },
        {
          id: 'w234-sd4',
          questionEn: 'Why should cities keep cash available alongside digital wallets?',
          questionVi: 'Tại sao các thành phố vẫn nên giữ tiền mặt song song với ví điện tử?',
          responseSeconds: 5,
          modelAnswerEn: 'To protect data privacy, survive network outages, and avoid widening the digital divide.',
          hintVi: 'Dùng "data privacy" và "digital divide".',
        },
        {
          id: 'w234-sd5',
          questionEn: 'How can online retailers cut reverse logistics costs?',
          questionVi: 'Nhà bán lẻ online giảm chi phí hậu cần ngược bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'By offering clearer sizing guides and real customer photos to lower return rates.',
          hintVi: 'Dùng "sizing guides" và "return rates".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week234-roleplay',
      title: { vi: 'Nhập vai: Tối ưu trang thanh toán & Giảm hoàn hàng TMĐT', en: 'Role-Play: E-Commerce Checkout & Returns Review' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng quản lý TMĐT Nina', en: '8-turn e-commerce strategy chat with Nina' },
      goal: {
        vi: 'Đề xuất cải tiến giúp giảm tỷ lệ hoàn trả hàng, xây gói thuê bao minh bạch và giữ thanh toán đa dạng.',
        en: 'Recommend fixes to lower return rates, keep subscriptions transparent, and offer balanced payment options.',
      },
      intro: {
        vi: 'Cửa hàng thời trang trực tuyến của Nina có tỷ lệ chuyển đổi cao nhưng lợi nhuận bị bào mòn vì đơn hoàn trả và khiếu nại gói gia hạn. Hãy cùng Nina tìm giải pháp.',
        en: 'Nina’s online apparel store converts well, yet profits are squeezed by returns and subscription complaints. Help her fix the funnel.',
      },
      vocab: [
        { en: 'fit predictor', ipa: '/fɪt prɪˈdɪk.tɚ/', vi: 'công cụ gợi ý kích cỡ vừa vặn', example: 'Adding a simple fit predictor cut size-related returns immediately.', exampleVi: 'Thêm công cụ gợi ý size giúp giảm ngay đơn hoàn trả do nhầm kích cỡ.' },
      ],
      patterns: [
        {
          en: 'To ease our [margin squeeze], we should cut [return rates] with a [fit predictor] and make [auto-renew] completely [transparent].',
          vi: 'Để giảm [áp lực biên lợi nhuận], ta nên hạ [tỷ lệ hoàn hàng] bằng [công cụ chọn size] và làm [tự động gia hạn] thật [minh bạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'reverse logistics · margin squeeze · auto-renew',
          ipa: '/rɪˈvɝːs ləˈdʒɪs.tɪks · ˈmɑːr.dʒɪn skwiːz · ˌɔː.t̬oʊ.rɪˈnuː/',
          tip: { vi: 'Giữ giọng tư vấn tự tin, nhấn rõ các giải pháp cụ thể.', en: 'Maintain an analytical, solution-focused tone.' },
          example: 'reverse logistics · margin squeeze · auto-renew',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our online sales look strong, yet reverse logistics from free returns is causing a serious margin squeeze.' },
        { speaker: 'B', text: 'Let us tackle the root cause: add a fit predictor and real customer photos to cut the return rate first.' },
        { speaker: 'A', text: 'Smart. We also want to launch a VIP monthly box—any tips to avoid subscription fatigue?' },
        { speaker: 'B', text: 'Keep auto-renew optional and send a clear reminder before any recurring charge hits.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Nina và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Nina and self-rate.' },
      ],
      voicePromptEn: 'Adding a fit predictor cuts reverse logistics costs, while transparent reminders prevent subscription fatigue.',
      voicePromptVi: 'Thêm công cụ gợi ý size giúp giảm chi phí hậu cần ngược, còn nhắc lịch minh bạch giúp tránh sự mệt mỏi vì gói thuê bao.',
      nextDayTeaser: { vi: 'Tuần 235: Phân tích xu hướng thị trường & Dữ liệu!', en: 'Week 235: Analyzing Market Trends!' },
      rolePlay: {
        scenario: { vi: 'Họp tối ưu hiệu quả kinh doanh TMĐT cùng quản lý Nina.', en: 'E-commerce profitability & UX review with Nina.' },
        partnerName: 'Nina',
        learnerRole: 'Chuyên gia tối ưu TMĐT (E-Commerce Consultant)',
        lines: [
          { speaker: 'partner', en: 'Thanks for auditing our store! Revenue is up, yet free returns and reverse logistics are causing a real margin squeeze.', vi: 'Cảm ơn bạn đã rà soát cửa hàng! Doanh thu tăng, nhưng miễn phí đổi trả và hậu cần ngược đang làm biên lợi nhuận bị bóp nghẹt.' },
          { speaker: 'learner', en: 'That is common in apparel. To lower your return rate without hurting conversion, let us add a fit predictor and verified customer photos.', vi: 'Điều này rất phổ biến ở ngành thời trang. Để giảm tỷ lệ hoàn hàng mà không ảnh hưởng chuyển đổi, hãy thêm công cụ gợi ý size và ảnh thật từ khách đã mua.', hint: { vi: 'Dùng "return rate" và "fit predictor".', en: 'Use "return rate" and "fit predictor".' } },
          { speaker: 'partner', en: 'Great idea. We also added a Buy Now, Pay Later button—have you seen any downsides to that?', vi: 'Ý hay đấy. Bên mình cũng mới gắn nút Mua trước trả sau—bạn thấy có mặt trái nào không?' },
          { speaker: 'learner', en: 'It lifts average order size, yet unclear installments and late fees can trap shoppers. Keep the payment schedule crystal clear at checkout.', vi: 'Nó giúp tăng giá trị đơn hàng, nhưng kỳ trả góp và phí phạt mập mờ dễ khiến khách kẹt nợ. Hãy hiển thị lịch trả thật rõ ở bước thanh toán.', hint: { vi: 'Dùng "installments" và "late fees".', en: 'Use "installments" and "late fees".' } },
          { speaker: 'partner', en: 'Makes sense. Next month we are testing a VIP membership with recurring charges. How do we avoid subscription fatigue?', vi: 'Hợp lý. Tháng tới bên mình thử gói thành viên VIP thu phí định kỳ. Làm sao tránh gây mệt mỏi cho khách?' },
          { speaker: 'learner', en: 'Send a friendly reminder three days before auto-renew and let members pause in one click—transparency builds long-term retention.', vi: 'Hãy gửi nhắc nhở trước khi tự động gia hạn 3 ngày và cho phép tạm dừng chỉ với một cú nhấp—sự minh bạch giúp giữ chân khách lâu dài.', hint: { vi: 'Dùng "auto-renew" và "transparency".', en: 'Use "auto-renew" and "transparency".' } },
          { speaker: 'partner', en: 'What about our pop-up weekend booths? Should we go strictly cashless there?', vi: 'Còn các gian hàng cuối tuần thì sao? Mình có nên chỉ nhận thanh toán không tiền mặt hoàn toàn không?' },
          { speaker: 'learner', en: 'Cashless wallets are fast and frictionless, yet keeping a small cash float ensures you never lose sales during a network outage or exclude unbanked visitors.', vi: 'Ví điện tử rất nhanh và mượt, nhưng giữ một ít tiền mặt dự phòng giúp không mất đơn khi rớt mạng hay bỏ sót khách chưa có tài khoản ngân hàng.', hint: { vi: 'Kết bằng "frictionless", "network outage" và "unbanked".', en: 'Close with "frictionless", "outage", and "unbanked".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w234-c1', label: { vi: 'Giải pháp giảm hoàn hàng & bảo vệ biên lợi nhuận', en: 'Return-rate & margin solutions' }, description: { vi: 'Đề xuất đúng fit predictor để giảm chi phí reverse logistics.', en: 'Proposed practical fixes for reverse logistics and margin squeeze.' }, maxPoints: 5 },
        { id: 'w234-c2', label: { vi: 'Tư duy thanh toán minh bạch & bao trùm', en: 'Transparent & inclusive payment design' }, description: { vi: 'Xử lý tốt BNPL, auto-renew và giữ tiền mặt dự phòng.', en: 'Addressed BNPL clarity, auto-renew, and cash backup.' }, maxPoints: 5 },
        { id: 'w234-c3', label: { vi: 'Phát âm chuẩn & ngôn ngữ tư vấn B2', en: 'Clear pronunciation & B2 consulting tone' }, description: { vi: 'Phát âm chuẩn "reverse logistics", "installments", "frictionless".', en: 'Clear stress and structured consultant delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_235 = buildWeekLessons({
  weekNumber: 235,
  level: 'Level B1→B2',
  weekTitleVi: 'Phân tích xu hướng thị trường',
  weekTitleEn: 'Analyzing Market Trends',
  days: [
    {
      dayNumber: 1,
      slug: 'describing-market-data-and-trajectories',
      title: { vi: 'Mô tả dữ liệu & Quỹ đạo xu hướng thị trường', en: 'Describing Market Data & Trajectories' },
      subtitle: { vi: 'surge, plateau, rebound, cyclical, underlying trend', en: 'Use precise B2 verbs and hedging to describe market shifts' },
      goal: {
        vi: 'Mô tả được biến động biểu đồ thị trường (tăng vọt, đi ngang, phục hồi) kèm ngôn ngữ dè dặt khoa học (hedging).',
        en: 'Describe market trajectories accurately using B2 trend verbs and cautious hedging.',
      },
      intro: {
        vi: 'Ở trình độ B2, bạn không chỉ nói "prices went up or down". Tuần 235 trang bị ngôn ngữ phân tích xu hướng sắc nét: phân biệt nhiễu ngắn hạn với xu hướng nền tảng.',
        en: 'At B2, you go beyond "prices went up or down." Week 235 equips you to describe trajectories, separate noise from real shifts, and hedge claims.',
      },
      vocab: [
        { en: 'plateau', ipa: '/plæˈtoʊ/', vi: 'chững lại, đi ngang (sau giai đoạn tăng)', example: 'After two years of rapid growth, streaming sign-ups began to plateau.', exampleVi: 'Sau hai năm tăng trưởng nhanh, lượt đăng ký xem phim trực tuyến bắt đầu chững lại.' },
        { en: 'rebound', ipa: '/ˈriː.baʊnd/', vi: 'bật tăng trở lại, phục hồi', example: 'Domestic travel is expected to rebound strongly next quarter.', exampleVi: 'Du lịch nội địa được kỳ vọng sẽ phục hồi mạnh mẽ vào quý tới.' },
        { en: 'surge', ipa: '/sɝːdʒ/', vi: 'tăng vọt đột ngột', example: 'Demand for home-office gear surged during the shift to remote work.', exampleVi: 'Nhu cầu thiết bị văn phòng tại nhà tăng vọt trong giai đoạn chuyển sang làm từ xa.' },
        { en: 'cyclical', ipa: '/ˈsɪk.lɪ.kəl/', vi: 'có tính chu kỳ (lặp lại theo mùa/giai đoạn)', example: 'Airline ticket sales are highly cyclical around major holidays.', exampleVi: 'Doanh số vé máy bay mang tính chu kỳ rất rõ vào các dịp lễ lớn.' },
        { en: 'underlying trend', ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ trend/', vi: 'xu hướng nền tảng bên dưới', example: 'Ignore one-week dips and focus on the underlying trend.', exampleVi: 'Hãy bỏ qua các nhịp giảm một tuần và tập trung vào xu hướng nền tảng.' },
      ],
      patterns: [
        {
          en: 'After [surging] in [2024], demand appears to have [plateaued], pointing to a more [moderate pace].',
          vi: 'Sau khi [tăng vọt] vào [năm 2024], nhu cầu dường như đã [chững lại], cho thấy một [nhịp độ ôn hòa hơn].',
          note: { vi: 'Dùng "appears to have..." để diễn đạt nhận định thận trọng chuẩn B2.', en: 'Use "appears to have..." for cautious B2 data commentary.' },
        },
        {
          en: 'Rather than a [permanent shift], this spike looks [cyclical] when we examine [the underlying trend].',
          vi: 'Thay vì là một [sự dịch chuyển vĩnh viễn], đợt tăng này có vẻ [mang tính chu kỳ] khi ta xem xét [xu hướng nền tảng].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau /plæˈtoʊ/ · cyclical /ˈsɪk.lɪ.kəl/',
          ipa: '/plæˈtoʊ · ˈsɪk.lɪ.kəl/',
          tip: { vi: '"Plateau" nhấn âm 2 TO: pla-TÔ; "cyclical" nhấn âm đầu SIK: SIK-li-kồl.', en: 'Stress TO in "plateau"; stress SIK in "cyclical".' },
          example: 'plateau · cyclical · rebound',
        },
      ],
      audioLines: [
        'Reading a market chart well means looking past dramatic headlines to spot the underlying trend.',
        'For example, an industry may surge for two quarters and then naturally plateau as early adopters finish buying.',
        'In other cases, a summer jump is purely cyclical rather than a permanent shift in consumer behavior.',
        'Analysts also watch whether weak segments rebound quickly or stay flat over several quarters.',
        'Using cautious language like "appears to" or "points to" keeps your analysis credible when data is still evolving.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách đọc "plateau" và "cyclical".', en: 'Listen to the 5 lines, focusing on "plateau" and "cyclical".' },
        { vi: 'Thu âm 3 câu mô tả một xu hướng ngành hàng bạn quan tâm (tăng vọt, chững lại hay theo chu kỳ).', en: 'Record 3 sentences describing a real market trend in your field.' },
      ],
      voicePromptEn: 'After surging last year, demand appears to have plateaued, suggesting the earlier spike was largely cyclical.',
      voicePromptVi: 'Sau khi tăng vọt năm ngoái, nhu cầu dường như đã chững lại, cho thấy đợt tăng trước đó chủ yếu mang tính chu kỳ.',
      nextDayTeaser: { vi: 'Ngày 2: Phân biệt Tương quan (Correlation) và Nhân quả (Causation)!', en: 'Day 2: Correlation vs. causation in market reports!' },
    },
    {
      dayNumber: 2,
      slug: 'correlation-vs-causation-in-trends',
      title: { vi: 'Tương quan hay Nhân quả trong phân tích dữ liệu?', en: 'Correlation vs. Causation in Market Reports' },
      subtitle: { vi: 'correlation, causation, confounding factor, skew, sample size', en: 'Question misleading statistics and spot hidden variables' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi chỉ ra lỗi ngụy biện khi nhầm lẫn tương quan với quan hệ nhân quả trong báo cáo thị trường.',
        en: 'Understand a discussion exposing flawed market claims that confuse correlation with causation.',
      },
      intro: {
        vi: 'Hai đường biểu đồ cùng đi lên không có nghĩa đường này gây ra đường kia! Hôm nay hai chuyên viên phân tích bóc tách một báo cáo thị trường đầy lỗ hổng.',
        en: 'Two lines rising together do not prove one caused the other. Listen to two analysts question a flawed market report.',
      },
      vocab: [
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'mối tương quan (đi cùng nhau)', example: 'There is a clear correlation between sunny weekends and ice cream sales.', exampleVi: 'Có mối tương quan rõ rệt giữa cuối tuần nắng đẹp và doanh số kem.' },
        { en: 'causation', ipa: '/kɑːˈzeɪ.ʃən/', vi: 'quan hệ nhân quả (cái này gây ra cái kia)', example: 'Correlation alone never proves causation without deeper testing.', exampleVi: 'Chỉ riêng tương quan không bao giờ chứng minh được nhân quả nếu thiếu kiểm chứng sâu hơn.' },
        { en: 'skew', ipa: '/skjuː/', vi: 'làm sai lệch, làm méo (dữ liệu)', example: 'A few huge corporate orders can skew the monthly average.', exampleVi: 'Vài đơn hàng doanh nghiệp cực lớn có thể làm lệch con số trung bình tháng.' },
      ],
      patterns: [
        {
          en: 'Even though [both numbers rose together], that shows [correlation], not [causation]—another factor could be [skewing the data].',
          vi: 'Dù [cả hai con số cùng tăng], điều đó chỉ cho thấy [tương quan], không phải [nhân quả]—một yếu tố khác có thể đang [làm lệch dữ liệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'correlation /ˌkɔːr.əˈleɪ.ʃən/ · skew /skjuː/',
          ipa: '/ˌkɔːr.əˈleɪ.ʃən · skjuː/',
          tip: { vi: '"Skew" đọc một âm tiết SKYU.', en: 'Pronounce "skew" as one syllable: SKYOO.' },
          example: 'correlation · causation · skew',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This report claims our new app icon caused a twenty percent sales jump in December!' },
        { speaker: 'B', text: 'Hold on—was that causation, or just correlation with holiday shopping?' },
        { speaker: 'A', text: 'Good point. We also ran a huge discount campaign the exact same week.' },
        { speaker: 'B', text: 'Exactly! Those holiday promos probably skewed the numbers. Before rolling out changes, we should isolate variables properly.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 3 câu.', en: 'Listen and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu nhắc nhở đồng nghiệp không vội kết luận nhân quả từ một biểu đồ.', en: 'Caution a colleague in 2 sentences against jumping from correlation to causation.' },
      ],
      voicePromptEn: 'Even though both metrics rose together, that only shows correlation—holiday discounts likely skewed the data.',
      voicePromptVi: 'Dù cả hai chỉ số cùng tăng, điều đó mới chỉ cho thấy tương quan—khuyến mãi mùa lễ có thể đã làm lệch dữ liệu.',
      nextDayTeaser: { vi: 'Ngày 3: Nhận diện tín hiệu sớm (Early Signals) vs. Bong bóng nhất thời!', en: 'Day 3: Early signals vs. short-lived fads!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w235d2-q1',
            question: { vi: 'Báo cáo ban đầu tuyên bố điều gì gây ra mức tăng doanh số 20%?', en: 'What did the report claim caused the 20% sales jump?' },
            options: ['A new app icon', 'Lower shipping fees', 'A TV commercial'],
            correctIndex: 0,
            explanation: { vi: 'Báo cáo cho rằng biểu tượng ứng dụng mới giúp tăng doanh số.', en: 'It claimed the new app icon caused the jump.' },
          },
          {
            id: 'w235d2-q2',
            question: { vi: 'Yếu tố nào thực sự có khả năng đã làm lệch số liệu tháng 12?', en: 'What likely skewed the December numbers?' },
            options: ['Holiday shopping and a huge discount campaign', 'Server downtime', 'Office relocation'],
            correctIndex: 0,
            explanation: { vi: 'Mùa mua sắm lễ hội và chiến dịch giảm giá lớn diễn ra cùng tuần.', en: 'Holiday shopping and a huge discount campaign.' },
          },
          {
            id: 'w235d2-q3',
            question: { vi: 'Người B đề xuất làm gì trước khi nhân rộng thay đổi?', en: 'What does Speaker B recommend before rolling out changes?' },
            options: ['Isolate variables properly', 'Change the icon color again', 'Delete December data'],
            correctIndex: 0,
            explanation: { vi: 'Tách biệt các biến số một cách bài bản.', en: 'Isolate variables properly.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'structural-shifts-vs-short-lived-fads',
      title: { vi: 'Xu hướng cấu trúc dài hạn hay Trào lưu nhất thời?', en: 'Structural Shifts vs. Short-Lived Fads' },
      subtitle: { vi: 'fad, structural shift, adoption rate, tipping point, sustainable', en: 'Evaluate whether a new market trend has staying power' },
      goal: {
        vi: 'Phân biệt được trào lưu nhất thời (fad) với sự chuyển dịch cấu trúc dài hạn dựa trên tốc độ phổ cập và giá trị thực.',
        en: 'Distinguish fleeting fads from lasting structural shifts using adoption and utility signals.',
      },
      intro: {
        vi: 'Không phải cơn sốt nào trên mạng xã hội cũng trở thành thị trường bền vững. Ngày 3 giúp bạn đánh giá sức sống của một xu hướng.',
        en: 'Not every viral craze turns into a lasting market. Day 3 teaches you how to test whether a trend has staying power.',
      },
      vocab: [
        { en: 'fad', ipa: '/fæd/', vi: 'trào lưu nhất thời (sớm nở tối tàn)', example: 'Novelty gadgets often behave like a fad that fades within a year.', exampleVi: 'Các món đồ chơi công nghệ lạ mắt thường giống trào lưu nhất thời, hạ nhiệt trong vòng một năm.' },
        { en: 'structural shift', ipa: '/ˈstrʌk.tʃɚ.əl ʃɪft/', vi: 'sự chuyển dịch mang tính cấu trúc (bền vững, sâu rộng)', example: 'Hybrid work proved to be a structural shift rather than a temporary phase.', exampleVi: 'Làm việc kết hợp đã chứng minh là sự chuyển dịch cấu trúc chứ không phải giai đoạn tạm thời.' },
        { en: 'adoption rate', ipa: '/əˈdɑːp.ʃən reɪt/', vi: 'tỷ lệ chấp nhận / sử dụng rộng rãi', example: 'Steady repeat usage is a better sign than a flashy initial adoption rate.', exampleVi: 'Tần suất quay lại đều đặn là dấu hiệu tốt hơn tỷ lệ tải về ban đầu hào nhoáng.' },
      ],
      patterns: [
        {
          en: 'To tell a [short-lived fad] apart from a [structural shift], look at [repeat usage] rather than [initial hype].',
          vi: 'Để phân biệt [trào lưu nhất thời] với [chuyển dịch cấu trúc], hãy nhìn vào [tỷ lệ dùng lại] thay vì [sự ồn ào ban đầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'structural /ˈstrʌk.tʃɚ.əl/',
          ipa: '/ˈstrʌk.tʃɚ.əl/',
          tip: { vi: 'Nhấn âm đầu STRUK: STRẮK-chờ-rồl.', en: 'Stress STRUK: STRUK-chur-uhl.' },
          example: 'structural shift · adoption rate · fad',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Everyone is talking about this new productivity app—do you think it is a structural shift or just a fad?' },
        { speaker: 'B', text: 'Too early to call, though I look at two clues: does it solve a recurring problem, and do users stick around after month three?' },
        { speaker: 'A', text: 'True—a viral adoption rate means little if retention collapses.' },
        { speaker: 'B', text: 'Exactly. Real structural shifts quietly become part of daily habits long after the headlines fade.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu phân biệt một trào lưu nhất thời với một thay đổi cấu trúc.', en: 'Contrast a fad and a structural shift in 2 sentences.' },
      ],
      voicePromptEn: 'To tell a short-lived fad apart from a structural shift, track repeat usage long after the initial hype fades.',
      voicePromptVi: 'Để phân biệt trào lưu nhất thời với chuyển dịch cấu trúc, hãy theo dõi tỷ lệ dùng lại sau khi cơn sốt ban đầu qua đi.',
      nextDayTeaser: { vi: 'Ngày 4: Dự báo kịch bản (Scenario Planning) khi thị trường bất định!', en: 'Day 4: Scenario planning & hedging forecasts!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w235d3-q1',
            question: { vi: 'Người B dựa vào hai dấu hiệu nào để đánh giá xu hướng?', en: 'What two clues does Speaker B look at?' },
            options: ['Logo design and ad spend', 'Solving a recurring problem and 3-month retention', 'App store ranking on day one'],
            correctIndex: 1,
            explanation: { vi: 'Giải quyết vấn đề lặp lại và người dùng còn ở lại sau tháng thứ ba.', en: 'Solving a recurring problem and whether users stick around after month three.' },
          },
          {
            id: 'w235d3-q2',
            question: { vi: 'Chuyển dịch cấu trúc thực sự có đặc điểm gì?', en: 'What characterizes a real structural shift?' },
            options: ['It becomes part of daily habits after headlines fade', 'It disappears in two weeks', 'It relies on celebrity giveaways'],
            correctIndex: 0,
            explanation: { vi: 'Âm thầm trở thành thói quen hằng ngày ngay cả khi truyền thông hết ồn ào.', en: 'It quietly becomes part of daily habits after headlines fade.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'scenario-planning-and-hedging-forecasts',
      title: { vi: 'Lập kịch bản dự báo & Ngôn ngữ thận trọng', en: 'Scenario Planning & Hedging Forecasts' },
      subtitle: { vi: 'baseline, upside, downside, indicator, cautious', en: 'Present market forecasts responsibly with scenarios' },
      goal: {
        vi: 'Trình bày được dự báo thị trường theo 3 kịch bản (cơ sở, tích cực, thận trọng) thay vì đoán mò một con số duy nhất.',
        en: 'Present forecasts using baseline, upside, and downside scenarios rather than overconfident single guesses.',
      },
      intro: {
        vi: 'Không ai đoán chính xác tuyệt đối tương lai thị trường. Chuyên gia B2 trình bày dự báo bằng kịch bản và các chỉ báo dẫn dắt.',
        en: 'Nobody predicts markets with 100% certainty. Skilled B2 speakers frame forecasts with scenarios and leading indicators.',
      },
      vocab: [
        { en: 'baseline scenario', ipa: '/ˈbeɪs.laɪn səˈner.i.oʊ/', vi: 'kịch bản cơ sở (khả năng cao nhất)', example: 'Our baseline scenario assumes modest growth of three percent.', exampleVi: 'Kịch bản cơ sở của chúng tôi giả định mức tăng trưởng khiêm tốn 3%.' },
        { en: 'leading indicator', ipa: '/ˈliː.dɪŋ ˈɪn.də.keɪ.t̬ɚ/', vi: 'chỉ báo dẫn dắt (báo hiệu sớm xu hướng)', example: 'Pre-orders are a reliable leading indicator for next quarter’s revenue.', exampleVi: 'Đơn đặt trước là chỉ báo dẫn dắt đáng tin cậy cho doanh thu quý tới.' },
        { en: 'cautiously optimistic', ipa: '/ˈkɑː.ʃəs.li ˌɑːp.təˈmɪs.tɪk/', vi: 'lạc quan một cách thận trọng', example: 'We remain cautiously optimistic as inflation cools down.', exampleVi: 'Chúng tôi giữ thái độ lạc quan thận trọng khi lạm phát hạ nhiệt.' },
      ],
      patterns: [
        {
          en: 'While we are [cautiously optimistic], our [baseline scenario] leaves room for [a downside case] if [interest rates stay high].',
          vi: 'Dù [lạc quan thận trọng], [kịch bản cơ sở] của chúng tôi vẫn chừa dư địa cho [kịch bản xấu] nếu [lãi suất duy trì ở mức cao].',
        },
      ],
      pronunciation: [
        {
          sound: 'scenario /səˈner.i.oʊ/',
          ipa: '/səˈner.i.oʊ/',
          tip: { vi: 'Nhấn âm 2 NER: sờ-NE-ri-ô.', en: 'Stress NER: suh-NER-ee-oh.' },
          example: 'scenario · indicator · cautiously',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Management wants a single revenue forecast for next year—how should we present it?' },
        { speaker: 'B', text: 'Instead of one rigid number, let us show a baseline scenario alongside an upside and a downside case.' },
        { speaker: 'A', text: 'Good idea. Which leading indicators should we track monthly to see which path we are on?' },
        { speaker: 'B', text: 'Watch repeat customer orders and freight rates—they usually signal shifts before quarterly revenue does.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu trình bày một dự báo có dùng "baseline scenario" và "cautiously optimistic".', en: 'Give a 2-sentence forecast using "baseline scenario" and "cautiously optimistic".' },
      ],
      voicePromptEn: 'While we remain cautiously optimistic, our baseline scenario tracks repeat orders as a leading indicator.',
      voicePromptVi: 'Dù giữ thái độ lạc quan thận trọng, kịch bản cơ sở của chúng tôi theo dõi đơn đặt lại như một chỉ báo dẫn dắt.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Phân tích xu hướng thị trường!', en: 'Day 5: 2-minute synthesis talk on Analyzing Market Trends!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w235d4-q1',
            question: { vi: 'Người B khuyên trình bày dự báo theo cách nào thay vì một con số cứng?', en: 'How does Speaker B advise presenting the forecast instead of one rigid number?' },
            options: ['Baseline, upside, and downside scenarios', 'Only the best-case number', 'Last year’s exact budget'],
            correctIndex: 0,
            explanation: { vi: 'Trình bày 3 kịch bản: cơ sở, tích cực và thận trọng.', en: 'A baseline scenario alongside upside and downside cases.' },
          },
          {
            id: 'w235d4-q2',
            question: { vi: 'Hai chỉ báo dẫn dắt nào được chọn để theo dõi hằng tháng?', en: 'Which two leading indicators will they track monthly?' },
            options: ['Repeat customer orders and freight rates', 'Social media likes and office rent', 'Weather and holidays'],
            correctIndex: 0,
            explanation: { vi: 'Đơn đặt lại của khách hàng và giá cước vận tải.', en: 'Repeat customer orders and freight rates.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week235-monologue-review',
      title: { vi: 'Tổng hợp Tuần 235: Bài nói 2 phút Phân tích xu hướng', en: 'Week 235 Review: 2-Minute Market Trends Talk' },
      subtitle: { vi: 'Kết nối quỹ đạo dữ liệu, nhân quả, chuyển dịch cấu trúc và kịch bản', en: 'Synthesize trajectories, causation, structural shifts, and scenarios' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây như một bản tóm tắt xu hướng thị trường chuẩn B2.',
        en: 'Deliver a polished 90–120 second B2 briefing on how to read market trends accurately.',
      },
      intro: {
        vi: 'Tổng hợp Tuần 235 thành một bài trình bày phân tích dữ liệu chuyên nghiệp, bình tĩnh và có tính thuyết phục cao.',
        en: 'Pull together Week 235 into a crisp, analytical briefing fit for a strategy meeting.',
      },
      vocab: [
        { en: 'signal vs. noise', ipa: '/ˈsɪɡ.nəl vɝː.səs nɔɪz/', vi: 'tín hiệu thật so với nhiễu thông tin', example: 'Good analysts separate real market signals from daily noise.', exampleVi: 'Nhà phân tích giỏi biết tách tín hiệu thị trường thật khỏi nhiễu thông tin hằng ngày.' },
      ],
      patterns: [
        {
          en: 'Separating [signal from noise] requires checking [the underlying trend], testing [causation], and planning around [multiple scenarios].',
          vi: 'Tách [tín hiệu khỏi nhiễu] đòi hỏi kiểm tra [xu hướng nền tảng], xác minh [nhân quả] và lập kế hoạch theo [nhiều kịch bản].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau · correlation · scenario',
          ipa: '/plæˈtoʊ · ˌkɔːr.əˈleɪ.ʃən · səˈner.i.oʊ/',
          tip: { vi: 'Giữ nhịp nói điềm tĩnh, nhấn nhẹ các cụm từ nối.', en: 'Maintain an analytical cadence and stress transition markers.' },
          example: 'plateau · correlation · scenario',
        },
      ],
      audioLines: [
        'In a fast-moving economy, separating genuine market signals from daily noise is an essential skill.',
        'When a category surges or plateaus, analysts look beneath short-term headlines to identify the underlying trend.',
        'They also remember that correlation never proves causation, especially when seasonal promos skew monthly averages.',
        'To tell a passing fad apart from a lasting structural shift, repeat usage and retention matter far more than initial hype.',
        'Finally, rather than locking into a single rigid forecast, smart teams build a baseline scenario alongside upside and downside plans.',
        'By tracking reliable leading indicators, businesses can stay cautiously optimistic while adapting quickly to real-world shifts.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách dùng ngôn ngữ thận trọng.', en: 'Listen twice, noting the hedged analytical phrasing.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về cách phân tích xu hướng thị trường.', en: 'Speak for 90–120 seconds unscripted on analyzing market trends.' },
      ],
      voicePromptEn: 'Separating signal from noise means checking the underlying trend, testing causation, and planning around multiple scenarios.',
      voicePromptVi: 'Tách tín hiệu khỏi nhiễu nghĩa là kiểm tra xu hướng nền tảng, xác minh nhân quả và lập kế hoạch theo nhiều kịch bản.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Phân tích xu hướng!', en: 'Day 6: Speed Drill on Analyzing Market Trends!' },
    },
    {
      dayNumber: 6,
      slug: 'week235-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phân tích xu hướng thị trường', en: 'Speed Drill: Analyzing Market Trends' },
      subtitle: { vi: 'Trả lời sắc bén trong 4–5 giây', en: 'Respond crisply within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về biểu đồ, tương quan/nhân quả, trào lưu/cấu trúc và kịch bản dự báo.',
        en: 'Respond swiftly to prompts on trajectories, correlation, fads, and scenario planning.',
      },
      intro: {
        vi: 'Trả lời ngắn gọn bằng ngôn ngữ phân tích dữ liệu chuẩn B2.',
        en: 'Keep answers sharp and grounded in B2 analytical language.',
      },
      vocab: [
        { en: 'outlier', ipa: '/ˈaʊt.laɪ.ɚ/', vi: 'điểm dữ liệu ngoại lai bất thường', example: 'One massive order acted as an outlier that skewed the weekly report.', exampleVi: 'Một đơn hàng khổng lồ đã trở thành điểm ngoại lai làm lệch báo cáo tuần.' },
      ],
      patterns: [
        {
          en: 'Because [outliers] can [skew averages], checking [the underlying trend] gives a clearer picture.',
          vi: 'Vì [điểm ngoại lai] có thể [làm lệch số trung bình], kiểm tra [xu hướng nền tảng] sẽ cho bức tranh rõ hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'outlier · cyclical · causation',
          ipa: '/ˈaʊt.laɪ.ɚ · ˈsɪk.lɪ.kəl · kɑːˈzeɪ.ʃən/',
          tip: { vi: 'Phát âm rõ từng âm tiết ở "cyclical" và "causation".', en: 'Articulate every syllable cleanly in "cyclical" and "causation".' },
          example: 'outlier · cyclical · causation',
        },
      ],
      audioLines: [
        'Why use scenarios instead of a single forecast? Because uncertainty demands a baseline plus upside and downside plans!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Because outliers and seasonal spikes can skew averages, checking the underlying trend gives a much clearer picture.',
      voicePromptVi: 'Vì điểm ngoại lai và đột biến theo mùa có thể làm lệch số trung bình, kiểm tra xu hướng nền tảng sẽ cho bức tranh rõ hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết trình báo cáo xu hướng quý trước ban lãnh đạo!', en: 'Day 7: Role-play presenting a quarterly trend briefing!' },
      speedDrill: [
        {
          id: 'w235-sd1',
          questionEn: 'What does it mean when a market trend starts to plateau?',
          questionVi: 'Khi một xu hướng thị trường bắt đầu "plateau" nghĩa là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Growth levels off and stays flat after an earlier surge.',
          hintVi: 'Giải thích tăng trưởng đi ngang sau giai đoạn tăng.',
        },
        {
          id: 'w235-sd2',
          questionEn: 'Why should analysts beware of confusing correlation with causation?',
          questionVi: 'Tại sao nhà phân tích cần tránh nhầm lẫn tương quan với nhân quả?',
          responseSeconds: 5,
          modelAnswerEn: 'Because two numbers moving together could both be driven by a hidden factor or seasonal promo.',
          hintVi: 'Nhắc đến yếu tố ẩn hoặc khuyến mãi theo mùa.',
        },
        {
          id: 'w235-sd3',
          questionEn: 'How can you tell a structural shift apart from a fad?',
          questionVi: 'Làm sao phân biệt chuyển dịch cấu trúc với trào lưu nhất thời?',
          responseSeconds: 5,
          modelAnswerEn: 'A structural shift shows strong repeat usage long after initial hype fades.',
          hintVi: 'Dùng "repeat usage" và "hype".',
        },
        {
          id: 'w235-sd4',
          questionEn: 'Why is scenario planning better than a single-point forecast?',
          questionVi: 'Tại sao lập kế hoạch theo kịch bản tốt hơn dự báo một con số?',
          responseSeconds: 5,
          modelAnswerEn: 'Showing baseline, upside, and downside cases prepares teams for uncertainty.',
          hintVi: 'Dùng "baseline", "upside", "downside".',
        },
        {
          id: 'w235-sd5',
          questionEn: 'What is a leading indicator in business?',
          questionVi: 'Chỉ báo dẫn dắt (leading indicator) trong kinh doanh là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'An early metric, like pre-orders, that signals future revenue before it arrives.',
          hintVi: 'Nêu ví dụ như đơn đặt trước.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week235-roleplay',
      title: { vi: 'Nhập vai: Trình bày báo cáo xu hướng quý', en: 'Role-Play: Quarterly Market Trends Briefing' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng giám đốc chiến lược Marcus', en: '8-turn executive briefing with Marcus' },
      goal: {
        vi: 'Trình bày dữ liệu thị trường thận trọng, bác bỏ kết luận vội vàng về nhân quả và đề xuất kế hoạch theo kịch bản.',
        en: 'Present trend data cautiously, challenge a flawed causation claim, and frame forecasts with scenarios.',
      },
      intro: {
        vi: 'Trong buổi họp giao ban quý, giám đốc Marcus muốn hiểu vì sao doanh số tăng mạnh tháng trước và liệu công ty có nên tăng gấp đôi ngân sách hay không.',
        en: 'At the quarterly briefing, Marcus wants to know if last month’s spike justifies doubling next quarter’s budget.',
      },
      vocab: [
        { en: 'overcommit', ipa: '/ˌoʊ.vɚ.kəˈmɪt/', vi: 'cam kết nguồn lực quá đà', example: 'We should not overcommit inventory based on one seasonal spike.', exampleVi: 'Ta không nên đặt tồn kho quá đà chỉ dựa trên một đợt tăng theo mùa.' },
      ],
      patterns: [
        {
          en: 'Before we [overcommit budget], let us check whether this spike is [cyclical] or part of a [structural shift].',
          vi: 'Trước khi [rót ngân sách quá đà], hãy kiểm tra xem đợt tăng này là [theo chu kỳ] hay thuộc [chuyển dịch cấu trúc].',
        },
      ],
      pronunciation: [
        {
          sound: 'causation · plateau · baseline scenario',
          ipa: '/kɑːˈzeɪ.ʃən · plæˈtoʊ · ˈbeɪs.laɪn səˈner.i.oʊ/',
          tip: { vi: 'Giữ phong thái điềm tĩnh, khách quan của người làm dữ liệu.', en: 'Keep an objective, executive-ready data tone.' },
          example: 'causation · plateau · baseline scenario',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Sales surged twenty-five percent last month! Should we double our Q3 inventory right away?' },
        { speaker: 'B', text: 'Let us stay cautiously optimistic—part of that spike looks cyclical and may plateau next month.' },
        { speaker: 'A', text: 'Our marketing lead thinks the new packaging caused the jump.' },
        { speaker: 'B', text: 'That could be correlation rather than causation, since our holiday promo also skewed the numbers. Let us plan around three scenarios.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Marcus và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Marcus and self-rate.' },
      ],
      voicePromptEn: 'Before doubling inventory, let us test causation and build a baseline scenario alongside upside and downside plans.',
      voicePromptVi: 'Trước khi tăng gấp đôi tồn kho, hãy kiểm chứng quan hệ nhân quả và xây dựng kịch bản cơ sở kèm phương án tích cực và thận trọng.',
      nextDayTeaser: { vi: 'Tuần 236: Checkpoint 21 · Tổng ôn tập Tuần 227–235!', en: 'Week 236: Checkpoint 21 · Weeks 227–235 Review!' },
      rolePlay: {
        scenario: { vi: 'Trình bày báo cáo xu hướng quý trước giám đốc chiến lược Marcus.', en: 'Quarterly market trend briefing with strategy director Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Chuyên viên phân tích thị trường (Market Analyst)',
        lines: [
          { speaker: 'partner', en: 'Welcome! Last month’s orders surged twenty-five percent. Are we looking at a permanent boom?', vi: 'Chào bạn! Đơn hàng tháng trước tăng vọt 25%. Có phải ta đang bước vào đợt bùng nổ dài hạn không?' },
          { speaker: 'learner', en: 'I am cautiously optimistic, Marcus, though the underlying trend suggests part of that surge is cyclical and may plateau soon.', vi: 'Mình lạc quan thận trọng, Marcus ạ, nhưng xu hướng nền tảng cho thấy một phần đợt tăng đó mang tính chu kỳ và có thể sớm chững lại.', hint: { vi: 'Dùng "cautiously optimistic", "underlying trend", "cyclical" và "plateau".', en: 'Use "cautiously optimistic", "underlying trend", and "plateau".' } },
          { speaker: 'partner', en: 'Interesting. The campaign team is convinced their new website banner caused the jump.', vi: 'Thú vị đấy. Đội chiến dịch tin chắc banner web mới của họ đã tạo ra cú nhảy này.' },
          { speaker: 'learner', en: 'I would separate correlation from causation here—we ran a big seasonal discount that same week, which likely skewed the average.', vi: 'Mình cần tách tương quan khỏi nhân quả ở đây—ta đã chạy giảm giá lớn đúng tuần đó, điều này rất có thể đã làm lệch con số trung bình.', hint: { vi: 'Dùng "correlation", "causation" và "skewed".', en: 'Use "correlation", "causation", and "skewed".' } },
          { speaker: 'partner', en: 'Fair catch. How do we tell if our new subscription tier is a real structural shift rather than a fad?', vi: 'Bắt lỗi chuẩn đấy. Làm sao biết gói thuê bao mới là chuyển dịch cấu trúc thật chứ không phải trào lưu nhất thời?' },
          { speaker: 'learner', en: 'Let us watch repeat usage and three-month retention instead of just the initial adoption rate.', vi: 'Hãy theo dõi tỷ lệ dùng lại và mức giữ chân sau 3 tháng thay vì chỉ nhìn tỷ lệ đăng ký ban đầu.', hint: { vi: 'Dùng "repeat usage", "retention" và "adoption rate".', en: 'Use "repeat usage" and "adoption rate".' } },
          { speaker: 'partner', en: 'Got it. So how should we present next quarter’s revenue target to the board?', vi: 'Hiểu rồi. Vậy ta nên trình bày mục tiêu doanh thu quý tới trước hội đồng quản trị thế nào?' },
          { speaker: 'learner', en: 'Let us present a baseline scenario alongside upside and downside cases, and track pre-orders weekly as a leading indicator.', vi: 'Hãy trình bày kịch bản cơ sở cùng phương án tích cực và thận trọng, đồng thời theo dõi đơn đặt trước hằng tuần như chỉ báo dẫn dắt.', hint: { vi: 'Kết bằng "baseline scenario" và "leading indicator".', en: 'Close with "baseline scenario" and "leading indicator".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w235-c1', label: { vi: 'Mô tả xu hướng bằng ngôn ngữ thận trọng B2', en: 'Hedged B2 trend description' }, description: { vi: 'Dùng chuẩn "surge", "plateau", "cyclical", "cautiously optimistic".', en: 'Used trend verbs and hedging language accurately.' }, maxPoints: 5 },
        { id: 'w235-c2', label: { vi: 'Tư duy phân tích dữ liệu sắc bén', en: 'Sharp analytical reasoning' }, description: { vi: 'Phân biệt rõ correlation/causation, fad/structural shift và kịch bản.', en: 'Distinguished correlation vs. causation and framed scenarios.' }, maxPoints: 5 },
        { id: 'w235-c3', label: { vi: 'Phát âm chuẩn & phong thái báo cáo B2', en: 'Clear pronunciation & executive tone' }, description: { vi: 'Phát âm chuẩn "plateau", "cyclical", "scenario", "skew".', en: 'Clear stress and composed analytical delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_236 = buildWeekLessons({
  weekNumber: 236,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 21 · Ôn tập Tuần 227–235',
  weekTitleEn: 'Checkpoint 21 · Weeks 227–235 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint21-macro-and-personal-finance',
      title: { vi: 'Ôn tập 1: Lạm phát, Ngân sách & Đầu tư dài hạn', en: 'Review 1: Inflation, Budgets & Long-Term Investing' },
      subtitle: { vi: 'purchasing power, financial cushion, compound interest, diversify', en: 'Synthesize personal and macro finance concepts from Weeks 227 & 230' },
      goal: {
        vi: 'Kết nối mượt mà kiến thức Tuần 227 & 230 về lạm phát, quỹ đệm, lãi kép và đa dạng hóa danh mục.',
        en: 'Connect Weeks 227 & 230 on inflation, household cushions, compounding, and diversification.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 21! Tuần 236 tổng hợp toàn bộ Module 6 (Tuần 227–235) để bạn làm chủ tiếng Anh B2 về Kinh tế, Tài chính và Xu hướng.',
        en: 'Welcome to Checkpoint 21! Week 236 brings together all of Module 6 (Weeks 227–235) into fluent B2 economic and financial communication.',
      },
      vocab: [
        { en: 'real return', ipa: '/ˈriː.əl rɪˈtɝːn/', vi: 'lợi nhuận thực (sau khi trừ lạm phát)', example: 'Always look at your real return after inflation, not just the headline rate.', exampleVi: 'Hãy luôn nhìn vào lợi nhuận thực sau lạm phát, chứ không chỉ con số bề nổi.' },
        { en: 'purchasing power', ipa: '/ˈpɝː.tʃə.sɪŋ ˌpaʊ.ɚ/', vi: 'sức mua', example: 'Investing in productive assets helps protect purchasing power over decades.', exampleVi: 'Đầu tư vào tài sản sinh lời giúp bảo vệ sức mua qua nhiều thập kỷ.' },
        { en: 'compound interest', ipa: '/ˌkɑːm.paʊnd ˈɪn.trəst/', vi: 'lãi kép', example: 'Time and compound interest turn steady habits into long-term security.', exampleVi: 'Thời gian và lãi kép biến thói quen đều đặn thành sự an toàn dài hạn.' },
      ],
      patterns: [
        {
          en: 'Because [inflation] erodes [cash], building a [liquid cushion] first and then [diversifying] lets [compound interest] protect [real returns].',
          vi: 'Vì [lạm phát] bào mòn [tiền mặt], xây [quỹ đệm thanh khoản] trước rồi [đa dạng hóa] giúp [lãi kép] bảo vệ [lợi nhuận thực].',
        },
      ],
      pronunciation: [
        {
          sound: 'purchasing power · diversify · inflation',
          ipa: '/ˈpɝː.tʃə.sɪŋ ˌpaʊ.ɚ · dɪˈvɝː.sə.faɪ · ɪnˈfleɪ.ʃən/',
          tip: { vi: 'Nhấn rõ trọng âm và giữ nhịp nói đều đặn.', en: 'Hit primary stresses cleanly at a steady B2 pace.' },
          example: 'purchasing power · diversify · inflation',
        },
      ],
      audioLines: [
        'Personal finance starts with defending your purchasing power against steady inflation.',
        'By auditing fixed and discretionary spending, households can build a liquid financial cushion first.',
        'Once high-interest debt is cleared, investing regularly in low-fee index funds helps diversify risk.',
        'Over a long time horizon, compound interest protects your real return without needing risky speculation.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng hợp và luyện đọc nối âm mượt mà.', en: 'Listen to the 4 synthesis lines and practice smooth phrasing.' },
        { vi: 'Thu âm 3 câu tóm tắt lộ trình tài chính từ quỹ khẩn cấp đến đầu tư dài hạn.', en: 'Record 3 sentences summarizing the path from emergency cushion to long-term investing.' },
      ],
      voicePromptEn: 'After building a liquid financial cushion, diversifying through low-fee index funds protects your purchasing power in the long run.',
      voicePromptVi: 'Sau khi xây quỹ đệm tài chính thanh khoản, đa dạng hóa qua quỹ chỉ số phí thấp giúp bảo vệ sức mua về lâu dài.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe ôn tập Khởi nghiệp, Tiếp thị & Kinh tế tự do!', en: 'Day 2: Listening review on Startups, Marketing & Gig Work!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint21-business-marketing-freelance-review',
      title: { vi: 'Ôn tập 2: Khởi nghiệp, Tiếp thị & Kinh tế tự do', en: 'Review 2: Startups, Marketing & Freelance Life' },
      subtitle: { vi: 'value proposition, cash flow, scope creep, validate, conversion', en: 'Review business validation, ethical marketing, and freelance boundaries' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện tổng hợp giữa hai nhà sáng lập về kiểm chứng nhu cầu, tiếp thị minh bạch và quản lý freelancer.',
        en: 'Understand a synthesis dialogue covering demand validation, ethical marketing, and freelance contracts.',
      },
      intro: {
        vi: 'Ngày 2 kết nối Tuần 228, 229 và 232 qua một cuộc trò chuyện thực tế giữa hai người đang xây dựng sản phẩm số.',
        en: 'Day 2 weaves together Weeks 228, 229, and 232 in a realistic conversation between two product builders.',
      },
      vocab: [
        { en: 'unit economics', ipa: '/ˈjuː.nɪt ˌek.əˈnɑː.mɪks/', vi: 'kinh tế đơn vị (doanh thu và chi phí trên mỗi sản phẩm/khách)', example: 'Strong unit economics matter far more than flashy social likes.', exampleVi: 'Kinh tế đơn vị vững chắc quan trọng hơn nhiều so với lượt thích mạng xã hội hào nhoáng.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'kiểm chứng', example: 'Always validate your value proposition with paying customers early.', exampleVi: 'Luôn kiểm chứng giá trị cốt lõi với khách hàng trả tiền từ sớm.' },
      ],
      patterns: [
        {
          en: 'Whether you [run a startup] or [freelance], [healthy cash flow], [transparent marketing], and [clear deliverables] keep growth sustainable.',
          vi: 'Dù bạn [khởi nghiệp] hay [làm tự do], [dòng tiền khỏe], [tiếp thị minh bạch] và [hạng mục bàn giao rõ ràng] giúp tăng trưởng bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'economics · deliverable · proposition',
          ipa: '/ˌek.əˈnɑː.mɪks · dɪˈlɪv.ər.ə.bəl · ˌprɑː.pəˈzɪʃ.ən/',
          tip: { vi: 'Nhấn NOM ở "economics" và ZISH ở "proposition".', en: 'Stress NOM in "economics" and ZISH in "proposition".' },
          example: 'economics · deliverable · proposition',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am bootstrapping a small online course business, yet I am nervous about cash flow.' },
        { speaker: 'B', text: 'Smart to be cautious! Start by validating demand with a pilot and sharpening your value proposition—avoid dark patterns or fake urgency.' },
        { speaker: 'A', text: 'Good call. I also hired a freelance designer on an independent contract.' },
        { speaker: 'B', text: 'Make sure you list exact deliverables so both sides avoid scope creep, and track conversion rate rather than vanity metrics.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu nhắc lại 3 nguyên tắc vàng khi khởi sự kinh doanh nhỏ.', en: 'State 3 golden rules for launching a small venture in 2 sentences.' },
      ],
      voicePromptEn: 'Validating demand early, avoiding dark patterns, and listing clear deliverables protect both cash flow and customer trust.',
      voicePromptVi: 'Kiểm chứng nhu cầu sớm, tránh bẫy giao diện và liệt kê hạng mục bàn giao rõ ràng giúp bảo vệ cả dòng tiền lẫn niềm tin khách hàng.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Chuỗi cung ứng, Bền vững & Thương mại số!', en: 'Day 3: Supply Chains, Sustainability & E-Commerce Review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w236d2-q1',
            question: { vi: 'Người B khuyên người A làm gì đầu tiên khi tự xoay vốn mở khóa học?', en: 'What does Speaker B advise doing first when bootstrapping?' },
            options: ['Signing a five-year office lease', 'Validating demand with a pilot and sharpening the value proposition', 'Using countdown timers'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm chứng nhu cầu bằng bản thử nghiệm và làm sắc nét giá trị cốt lõi.', en: 'Validating demand with a pilot and sharpening the value proposition.' },
          },
          {
            id: 'w236d2-q2',
            question: { vi: 'Cần ghi rõ điều gì trong hợp đồng với nhà thiết kế tự do?', en: 'What should be listed clearly in the freelance contract?' },
            options: ['Exact deliverables to avoid scope creep', 'Social media follower counts', 'Free weekend hours'],
            correctIndex: 0,
            explanation: { vi: 'Liệt kê rõ hạng mục bàn giao để tránh phát sinh ngoài phạm vi.', en: 'Exact deliverables to avoid scope creep.' },
          },
          {
            id: 'w236d2-q3',
            question: { vi: 'Chỉ số nào nên theo dõi thay cho các chỉ số ảo?', en: 'Which metric should be tracked instead of vanity metrics?' },
            options: ['Conversion rate', 'Page likes', 'Number of emails sent'],
            correctIndex: 0,
            explanation: { vi: 'Theo dõi tỷ lệ chuyển đổi (conversion rate).', en: 'Conversion rate.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint21-supply-sustainability-ecommerce-review',
      title: { vi: 'Ôn tập 3: Chuỗi cung ứng, Bền vững & TMĐT', en: 'Review 3: Supply Chains, Sustainability & E-Commerce' },
      subtitle: { vi: 'bottleneck, greenwashing, circular economy, reverse logistics', en: 'Connect global trade, ethical sourcing, and digital retail' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về cách một thương hiệu bán lẻ số xử lý đồng thời rủi ro chuỗi cung ứng, tẩy xanh và hàng hoàn trả.',
        en: 'Understand a discussion linking resilient supply chains, authentic sustainability, and e-commerce margins.',
      },
      intro: {
        vi: 'Ngày 3 xâu chuỗi Tuần 231, 233 và 234: đằng sau một cú click mua hàng online là cả hệ sinh thái vận tải, đạo đức nguồn cung và hậu cần ngược.',
        en: 'Day 3 links Weeks 231, 233, and 234—showing how digital retail relies on resilient logistics and credible sustainability.',
      },
      vocab: [
        { en: 'resilience', ipa: '/rɪˈzɪl.jəns/', vi: 'sức chống chịu, khả năng phục hồi', example: 'Dual-sourcing and inventory buffers build supply chain resilience.', exampleVi: 'Đa nguồn cung và tồn kho đệm tạo nên sức chống chịu cho chuỗi cung ứng.' },
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh bằng số liệu/bằng chứng', example: 'Brands must substantiate sustainability claims with real audits.', exampleVi: 'Thương hiệu phải chứng minh các tuyên bố bền vững bằng kiểm định thực tế.' },
      ],
      patterns: [
        {
          en: 'Modern retailers must balance [supply chain resilience] and [lower reverse logistics] with [verifiable ethical sourcing].',
          vi: 'Nhà bán lẻ hiện đại phải cân bằng [sức chống chịu chuỗi cung ứng] và [giảm hậu cần ngược] với [nguồn cung có đạo đức kiểm chứng được].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience · substantiate · logistics',
          ipa: '/rɪˈzɪl.jəns · səbˈstæn.ʃi.eɪt · ləˈdʒɪs.tɪks/',
          tip: { vi: 'Nhấn âm 2 ở cả ba từ.', en: 'Stress the 2nd syllable in all three words.' },
          example: 'resilience · substantiate · logistics',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Between port bottlenecks and high e-commerce return rates, our operations costs are climbing fast.' },
        { speaker: 'B', text: 'That is why dual-sourcing and better sizing guides are top priorities this year.' },
        { speaker: 'A', text: 'And what about our new recycled-cotton campaign?' },
        { speaker: 'B', text: 'Make sure we substantiate every claim with third-party certification so nobody accuses us of greenwashing.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu kết nối chủ đề chuỗi cung ứng với tính bền vững thực chất.', en: 'Connect supply chain resilience and real sustainability in 2 sentences.' },
      ],
      voicePromptEn: 'Dual-sourcing protects against bottlenecks, while third-party certification substantiates sustainability claims without greenwashing.',
      voicePromptVi: 'Đa nguồn cung bảo vệ trước điểm nghẽn, còn chứng nhận bên thứ ba chứng minh cam kết bền vững mà không tẩy xanh.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Phân tích xu hướng & Tư duy phản biện dữ liệu!', en: 'Day 4: Market Trends & Critical Data Thinking Review!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w236d3-q1',
            question: { vi: 'Hai yếu tố nào đang làm chi phí vận hành tăng nhanh?', en: 'Which two issues are pushing operations costs up?' },
            options: ['Port bottlenecks and high return rates', 'Office snacks and printing', 'Cash payments'],
            correctIndex: 0,
            explanation: { vi: 'Điểm nghẽn cảng biển và tỷ lệ hoàn trả hàng TMĐT cao.', en: 'Port bottlenecks and high e-commerce return rates.' },
          },
          {
            id: 'w236d3-q2',
            question: { vi: 'Làm sao tránh bị cáo buộc "greenwashing" ở chiến dịch mới?', en: 'How do they avoid greenwashing accusations?' },
            options: ['Substantiate every claim with third-party certification', 'Use larger green fonts', 'Remove product labels'],
            correctIndex: 0,
            explanation: { vi: 'Chứng minh mọi tuyên bố bằng chứng nhận của bên thứ ba.', en: 'Substantiate every claim with third-party certification.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint21-market-trends-critical-thinking',
      title: { vi: 'Ôn tập 4: Đọc xu hướng & Tư duy phản biện dữ liệu', en: 'Review 4: Reading Trends & Critical Thinking' },
      subtitle: { vi: 'correlation, causation, structural shift, baseline scenario', en: 'Review data literacy and scenario-based forecasting' },
      goal: {
        vi: 'Nghe hiểu và vận dụng lại ngôn ngữ phân tích xu hướng, tách tương quan khỏi nhân quả và lập kịch bản.',
        en: 'Review trend analysis, separating correlation from causation, and scenario-based forecasting.',
      },
      intro: {
        vi: 'Ngày 4 củng cố kỹ năng đọc vị dữ liệu thị trường từ Tuần 235—kỹ năng giúp bạn tự tin trong mọi cuộc họp chiến lược.',
        en: 'Day 4 sharpens your data-literacy skills from Week 235 so you can speak persuasively in any strategy discussion.',
      },
      vocab: [
        { en: 'leading indicator', ipa: '/ˈliː.dɪŋ ˈɪn.də.keɪ.t̬ɚ/', vi: 'chỉ báo dẫn dắt', example: 'Repeat purchase rate is a stronger leading indicator than first-day clicks.', exampleVi: 'Tỷ lệ mua lại là chỉ báo dẫn dắt mạnh hơn lượt nhấp ngày đầu.' },
        { en: 'structural shift', ipa: '/ˈstrʌk.tʃɚ.əl ʃɪft/', vi: 'chuyển dịch cấu trúc', example: 'Cashless QR adoption proved to be a structural shift across urban retail.', exampleVi: 'Việc dùng mã QR không tiền mặt đã chứng minh là chuyển dịch cấu trúc ở bán lẻ đô thị.' },
      ],
      patterns: [
        {
          en: 'Rather than assuming [causation] from a [short-term surge], track [leading indicators] within a [baseline scenario].',
          vi: 'Thay vì vội suy ra [nhân quả] từ một [đợt tăng ngắn hạn], hãy theo dõi [chỉ báo dẫn dắt] trong [kịch bản cơ sở].',
        },
      ],
      pronunciation: [
        {
          sound: 'correlation · causation · scenario',
          ipa: '/ˌkɔːr.əˈleɪ.ʃən · kɑːˈzeɪ.ʃən · səˈner.i.oʊ/',
          tip: { vi: 'Giữ nhịp nói chắc chắn, nhấn đúng trọng âm.', en: 'Keep a steady analytical rhythm.' },
          example: 'correlation · causation · scenario',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Online subscriptions surged 30% last quarter—is that a permanent structural shift?' },
        { speaker: 'B', text: 'It might be, though let us check whether a seasonal promo skewed the numbers before assuming causation.' },
        { speaker: 'A', text: 'Fair. What leading indicator should we monitor next?' },
        { speaker: 'B', text: 'Watch six-month retention and build a baseline scenario alongside a cautious downside case.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu nhận xét thận trọng về một con số tăng trưởng đột biến.', en: 'Give a cautious 2-sentence comment on a sudden growth spike.' },
      ],
      voicePromptEn: 'Before assuming a structural shift, verify causation and track retention within a realistic baseline scenario.',
      voicePromptVi: 'Trước khi kết luận là chuyển dịch cấu trúc, hãy xác minh nhân quả và theo dõi tỷ lệ giữ chân trong kịch bản cơ sở thực tế.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng kết Checkpoint 21 (2 phút B2)!', en: 'Day 5: Checkpoint 21 2-minute B2 synthesis talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w236d4-q1',
            question: { vi: 'Người B đề nghị kiểm tra điều gì trước khi kết luận nhân quả?', en: 'What does Speaker B want to check before assuming causation?' },
            options: ['Whether a seasonal promo skewed the numbers', 'Office internet speed', 'Competitor logos'],
            correctIndex: 0,
            explanation: { vi: 'Kiểm tra xem khuyến mãi theo mùa có làm lệch số liệu không.', en: 'Whether a seasonal promo skewed the numbers.' },
          },
          {
            id: 'w236d4-q2',
            question: { vi: 'Chỉ báo nào được chọn để theo dõi tiếp?', en: 'Which indicator will they monitor next?' },
            options: ['Six-month retention', 'One-day impressions', 'Printed flyers'],
            correctIndex: 0,
            explanation: { vi: 'Tỷ lệ giữ chân sau 6 tháng.', en: 'Six-month retention.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint21-b2-synthesis-monologue',
      title: { vi: 'Tổng kết Checkpoint 21: Bài nói 2 phút chuẩn B2', en: 'Checkpoint 21: 2-Minute B2 Synthesis Talk' },
      subtitle: { vi: 'Tổng hợp toàn bộ Module 6: Kinh tế, Tài chính & Xu hướng', en: 'Comprehensive synthesis of Weeks 227–235' },
      goal: {
        vi: 'Trình bày mạch lạc trong 2 phút bức tranh tổng thể về tài chính cá nhân, kinh doanh bền vững và phân tích xu hướng.',
        en: 'Deliver a cohesive 2-minute B2 talk connecting personal finance, resilient business, and trend analysis.',
      },
      intro: {
        vi: 'Đây là bài nói tổng kết toàn Module 6. Hãy tự tin xâu chuỗi từ vựng và cấu trúc B2 bạn đã rèn suốt 9 tuần qua!',
        en: 'This is your Module 6 capstone talk. Bring together the vocabulary, hedging, and analytical structures from Weeks 227–235.',
      },
      vocab: [
        { en: 'financial literacy', ipa: '/faɪˈnæn.ʃəl ˈlɪt.ɚ.ə.si/', vi: 'hiểu biết tài chính', example: 'Financial literacy empowers individuals and founders to make calmer decisions.', exampleVi: 'Hiểu biết tài chính trao quyền cho cá nhân và người sáng lập đưa ra quyết định bình tĩnh hơn.' },
      ],
      patterns: [
        {
          en: 'From [managing inflation] and [diversifying assets] to [spotting greenwashing] and [reading market signals], [financial literacy] ties everything together.',
          vi: 'Từ [ứng phó lạm phát] và [đa dạng hóa tài sản] tới [nhận diện tẩy xanh] và [đọc tín hiệu thị trường], [hiểu biết tài chính] kết nối mọi mảnh ghép lại với nhau.',
        },
      ],
      pronunciation: [
        {
          sound: 'literacy · resilience · accountability',
          ipa: '/ˈlɪt.ɚ.ə.si · rɪˈzɪl.jəns · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ nhịp nói đĩnh đạc, tự tin ở cấp độ B2.', en: 'Speak with steady, articulate B2 confidence.' },
          example: 'literacy · resilience · accountability',
        },
      ],
      audioLines: [
        'Navigating today’s economy requires strong financial literacy at both the personal and business levels.',
        'At home, inflation squeezes purchasing power, making budget audits, liquid cushions, and long-term index investing essential.',
        'In the workplace, whether you launch a small venture or thrive as an independent contractor, protecting cash flow and clear boundaries prevents burnout and scope creep.',
        'Across global markets, resilient supply chains and genuine circular-economy practices are replacing short-sighted cost cutting and greenwashing.',
        'Meanwhile, as frictionless e-commerce and cashless payments accelerate, informed consumers stay alert to subscription fatigue and hidden debt traps.',
        'Ultimately, separating market signals from noise—and planning with clear scenarios—turns economic uncertainty into steady, sustainable progress.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm mạch liên kết 6 ý lớn của Module 6.', en: 'Listen twice to follow the 6-part flow across Module 6.' },
        { vi: 'Tự trình bày 2 phút không nhìn văn bản, tổng hợp các bài học tâm đắc nhất từ Tuần 227–235.', en: 'Deliver a 2-minute unscripted talk synthesizing your key takeaways from Weeks 227–235.' },
      ],
      voicePromptEn: 'Strong financial literacy, resilient operations, and clear scenario planning turn economic uncertainty into sustainable progress.',
      voicePromptVi: 'Hiểu biết tài chính vững vàng, vận hành có sức chống chịu và lập kế hoạch theo kịch bản biến bất ổn kinh tế thành tiến bước bền vững.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp Checkpoint 21!', en: 'Day 6: Checkpoint 21 Comprehensive Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint21-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tổng hợp Module 6', en: 'Speed Drill: Checkpoint 21 Mix' },
      subtitle: { vi: 'Trả lời 5 câu hỏi đa chủ đề trong 4–5 giây', en: 'Respond to 5 cross-topic B2 prompts in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ linh hoạt qua cả 5 mảng: lạm phát/đầu tư, tiếp thị/khởi nghiệp, chuỗi cung ứng, bền vững/TMĐT và xu hướng.',
        en: 'Switch effortlessly across personal finance, marketing, supply chains, sustainability, and market trends.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ tổng hợp toàn Module 6. Bật đồng hồ và trả lời dứt khoát!',
        en: 'Final Module 6 speed challenge—switch topics smoothly and beat the clock!',
      },
      vocab: [
        { en: 'long-term mindset', ipa: '/ˌlɔːŋˈtɝːm ˈmaɪnd.set/', vi: 'tư duy dài hạn', example: 'A long-term mindset keeps both investors and founders grounded.', exampleVi: 'Tư duy dài hạn giúp cả nhà đầu tư lẫn người sáng lập giữ được sự vững vàng.' },
      ],
      patterns: [
        {
          en: 'Across [finance and business], [a long-term mindset] consistently outperforms [short-term hype].',
          vi: 'Trong cả [tài chính lẫn kinh doanh], [tư duy dài hạn] luôn vượt trội hơn [sự thổi phồng ngắn hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'inflation · greenwashing · scenario',
          ipa: '/ɪnˈfleɪ.ʃən · ˈɡriːn.wɑː.ʃɪŋ · səˈner.i.oʊ/',
          tip: { vi: 'Phát âm rõ ràng dù chuyển chủ đề nhanh.', en: 'Keep pronunciation crisp across rapid topic switches.' },
          example: 'inflation · greenwashing · scenario',
        },
      ],
      audioLines: [
        'What ties investing, startups, and sustainability together? A disciplined long-term mindset!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp đúng thời gian.', en: 'Complete all 5 cross-topic Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Across investing, startups, and sustainability, a disciplined long-term mindset consistently outperforms short-term hype.',
      voicePromptVi: 'Trong cả đầu tư, khởi nghiệp lẫn phát triển bền vững, tư duy dài hạn kỷ luật luôn vượt trội hơn sự thổi phồng ngắn hạn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng kết Checkpoint 21 cùng cố vấn kinh tế!', en: 'Day 7: Checkpoint 21 capstone role-play!' },
      speedDrill: [
        {
          id: 'w236-sd1',
          questionEn: 'How can households protect purchasing power during inflation?',
          questionVi: 'Các hộ gia đình bảo vệ sức mua thế nào trong thời kỳ lạm phát?',
          responseSeconds: 5,
          modelAnswerEn: 'Audit discretionary spending, keep a liquid cushion, and invest long term to outpace rising costs.',
          hintVi: 'Dùng "audit", "liquid cushion" và "outpace".',
        },
        {
          id: 'w236-sd2',
          questionEn: 'Why do dark patterns and greenwashing both backfire?',
          questionVi: 'Tại sao cả bẫy giao diện (dark patterns) lẫn tẩy xanh (greenwashing) đều phản tác dụng?',
          responseSeconds: 5,
          modelAnswerEn: 'Because once consumers spot manipulation or vague claims, brand trust collapses.',
          hintVi: 'Nhắc đến sự sụp đổ niềm tin thương hiệu.',
        },
        {
          id: 'w236-sd3',
          questionEn: 'What helps both startups and freelancers stay financially stable?',
          questionVi: 'Điều gì giúp cả startup lẫn freelancer giữ ổn định tài chính?',
          responseSeconds: 5,
          modelAnswerEn: 'Keeping overhead lean, protecting cash flow, and avoiding scope creep or sunk-cost traps.',
          hintVi: 'Dùng "cash flow", "overhead", "scope creep".',
        },
        {
          id: 'w236-sd4',
          questionEn: 'How do companies make supply chains and e-commerce more resilient?',
          questionVi: 'Doanh nghiệp giúp chuỗi cung ứng và TMĐT vững vàng hơn bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Use dual-sourcing and inventory buffers while cutting return rates with clearer sizing guides.',
          hintVi: 'Dùng "dual-sourcing", "buffers" và "return rates".',
        },
        {
          id: 'w236-sd5',
          questionEn: 'How should analysts present uncertain market trends?',
          questionVi: 'Nhà phân tích nên trình bày các xu hướng thị trường bất định thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Separate correlation from causation and present baseline, upside, and downside scenarios.',
          hintVi: 'Dùng "correlation", "causation" và "scenarios".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint21-roleplay',
      title: { vi: 'Nhập vai Tổng kết: Diễn đàn Kinh tế & Xu hướng B2', en: 'Checkpoint 21 Role-Play: Business & Finance Roundtable' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng cố vấn chiến lược Claire', en: '8-turn capstone roundtable with Claire' },
      goal: {
        vi: 'Thể hiện năng lực B2 toàn diện khi trao đổi về lạm phát, khởi nghiệp bền vững, TMĐT và phân tích xu hướng.',
        en: 'Demonstrate full B2 fluency across inflation, sustainable business, digital commerce, and market trends.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới ngày cuối cùng của Module 6! Trong buổi tọa đàm tổng kết, cố vấn Claire sẽ hỏi bạn về bức tranh kinh tế – tiêu dùng hiện đại. Hãy trả lời tự tin, có chiều sâu nhé!',
        en: 'Congratulations on reaching the Module 6 finale! Join strategy advisor Claire for a capstone roundtable covering the key themes of Weeks 227–235.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'bài học rút ra, điểm cốt lõi', example: 'My biggest takeaway from this quarter is that resilience beats short-term hype.', exampleVi: 'Bài học lớn nhất của tôi trong quý này là sức chống chịu luôn thắng sự thổi phồng ngắn hạn.' },
      ],
      patterns: [
        {
          en: 'My main [takeaway] across [personal finance and business] is that [transparency, diversification, and scenario planning] create lasting value.',
          vi: '[Bài học cốt lõi] của tôi qua [tài chính cá nhân và kinh doanh] là [sự minh bạch, đa dạng hóa và lập kế hoạch theo kịch bản] tạo ra giá trị bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'purchasing power · greenwashing · scenario',
          ipa: '/ˈpɝː.tʃə.sɪŋ ˌpaʊ.ɚ · ˈɡriːn.wɑː.ʃɪŋ · səˈner.i.oʊ/',
          tip: { vi: 'Nói trôi chảy, nhấn trọng âm tự nhiên như đang tọa đàm chuyên môn.', en: 'Speak smoothly with natural executive roundtable emphasis.' },
          example: 'purchasing power · greenwashing · scenario',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to our Module 6 wrap-up! With inflation squeezing budgets, what should households prioritize first?' },
        { speaker: 'B', text: 'Audit discretionary spending, build a liquid safety net, and then diversify through low-fee index funds so compound interest protects purchasing power.' },
        { speaker: 'A', text: 'Solid advice. What about small businesses navigating supply bottlenecks and digital competition?' },
        { speaker: 'B', text: 'Validate demand early, use dual-sourcing, and replace dark patterns or greenwashing with transparent, circular value.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Claire và tự chấm điểm theo 3 tiêu chí B2.', en: 'Complete the 8-turn Checkpoint 21 role-play with Claire and self-rate.' },
      ],
      voicePromptEn: 'My main takeaway is that transparency, diversification, and scenario planning turn economic uncertainty into lasting resilience.',
      voicePromptVi: 'Bài học cốt lõi của tôi là sự minh bạch, đa dạng hóa và lập kế hoạch theo kịch bản giúp biến bất ổn kinh tế thành sức chống chịu bền vững.',
      nextDayTeaser: { vi: 'Hoàn thành Module 6! Sẵn sàng bước sang Module 7 (Tuần 237): Nghệ thuật đàm phán & Thuyết phục B2!', en: 'Module 6 complete! Get ready for Week 237: Negotiation & Persuasion!' },
      rolePlay: {
        scenario: { vi: 'Tọa đàm tổng kết Module 6 về Kinh tế, Tài chính & Xu hướng cùng cố vấn Claire.', en: 'Module 6 capstone roundtable on Economics, Finance & Trends with Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Khách mời phân tích kinh tế (Guest Panelist)',
        lines: [
          { speaker: 'partner', en: 'Welcome to our economic trends roundtable! First, with living costs rising, how can everyday earners protect their purchasing power?', vi: 'Chào mừng bạn đến với tọa đàm xu hướng kinh tế! Trước hết, khi chi phí sống tăng, người đi làm làm sao bảo vệ sức mua của mình?' },
          { speaker: 'learner', en: 'First, audit statements to trim discretionary spending and build a liquid safety net; then invest steadily in diversified index funds so compound interest works over a long time horizon.', vi: 'Trước tiên, hãy rà soát sao kê để cắt chi tiêu tùy ý và xây lưới an toàn thanh khoản; sau đó đầu tư đều đặn vào quỹ chỉ số đa dạng hóa để lãi kép phát huy tác dụng dài hạn.', hint: { vi: 'Kết hợp kiến thức Tuần 227 & 230.', en: 'Combine Weeks 227 & 230.' } },
          { speaker: 'partner', en: 'Great sequence. Shifting to small businesses and freelancers—what separates resilient ventures from ones that stall?', vi: 'Thứ tự rất chuẩn. Chuyển sang doanh nghiệp nhỏ và freelancer—điều gì tạo khác biệt giữa người đứng vững và người hụt hơi?' },
          { speaker: 'learner', en: 'Resilient founders validate demand before taking on heavy overhead, protect cash flow, and avoid scope creep or sunk-cost traps.', vi: 'Người sáng lập vững vàng kiểm chứng nhu cầu trước khi gánh chi phí vận hành lớn, bảo vệ dòng tiền và tránh phát sinh ngoài phạm vi hay bẫy chi phí chìm.', hint: { vi: 'Dùng "validate", "overhead", "cash flow", "scope creep".', en: 'Use "validate", "overhead", "cash flow", and "scope creep".' } },
          { speaker: 'partner', en: 'In e-commerce and marketing, consumers seem tired of countdown timers and vague "eco" labels. What is replacing them?', vi: 'Trong TMĐT và tiếp thị, người tiêu dùng có vẻ chán đồng hồ đếm ngược và nhãn "xanh" mơ hồ rồi. Điều gì đang thay thế chúng?' },
          { speaker: 'learner', en: 'Smart brands are dropping dark patterns and greenwashing in favor of transparent pricing, third-party certification, and circular options like refurbished goods.', vi: 'Các thương hiệu thông minh đang bỏ bẫy giao diện và tẩy xanh để chuyển sang giá minh bạch, chứng nhận bên thứ ba và lựa chọn tuần hoàn như hàng tân trang.', hint: { vi: 'Dùng "dark patterns", "greenwashing", "third-party certification" và "refurbished".', en: 'Include "dark patterns", "greenwashing", and "refurbished".' } },
          { speaker: 'partner', en: 'Finally, when markets look unpredictable, how should teams read new data without overreacting?', vi: 'Cuối cùng, khi thị trường khó lường, các đội ngũ nên đọc dữ liệu mới thế nào để không phản ứng thái quá?' },
          { speaker: 'learner', en: 'Separate correlation from causation, distinguish structural shifts from fads using repeat usage, and plan around a baseline scenario plus upside and downside cases.', vi: 'Hãy tách tương quan khỏi nhân quả, phân biệt chuyển dịch cấu trúc với trào lưu qua tỷ lệ dùng lại, và lập kế hoạch theo kịch bản cơ sở cùng phương án tích cực lẫn thận trọng.', hint: { vi: 'Tổng hợp Tuần 235: "correlation/causation", "structural shifts" và "baseline scenario".', en: 'Synthesize Week 235: correlation/causation, structural shifts, and scenarios.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w236-c1', label: { vi: 'Tổng hợp chuẩn xác từ vựng toàn Module 6', en: 'Comprehensive Module 6 vocabulary mastery' }, description: { vi: 'Vận dụng tự nhiên thuật ngữ tài chính, khởi nghiệp, bền vững và dữ liệu.', en: 'Used finance, startup, sustainability, and trend terms accurately.' }, maxPoints: 5 },
        { id: 'w236-c2', label: { vi: 'Lập luận B2 cân bằng, có chiều sâu & cấu trúc', en: 'Balanced, structured B2 argumentation' }, description: { vi: 'Biết so sánh đánh đổi, nêu điều kiện và trình bày thận trọng.', en: 'Balanced trade-offs, conditions, and hedged conclusions.' }, maxPoints: 5 },
        { id: 'w236-c3', label: { vi: 'Phát âm chuẩn & phong thái tọa đàm tự tin', en: 'Clear pronunciation & confident panelist tone' }, description: { vi: 'Nhấn đúng trọng âm các từ dài và giữ nhịp nói mạch lạc.', en: 'Accurate stress and fluent, engaging B2 delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_232_TO_236: LessonDay[] = [
  ...WEEK_232,
  ...WEEK_233,
  ...WEEK_234,
  ...WEEK_235,
  ...WEEK_236,
];
