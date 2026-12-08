import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_352 = buildWeekLessons({
  weekNumber: 352,
  level: 'Level B2→C1',
  weekTitleVi: 'Quản trị công, Minh bạch & Chính phủ số',
  weekTitleEn: 'Public Governance, Transparency & Digital Gov',
  days: [
    {
      dayNumber: 1,
      slug: 'public-accountability-institutional-trust',
      title: {
        vi: 'Trách nhiệm giải trình công & Niềm tin thể chế',
        en: 'Public Accountability & Institutional Trust',
      },
      subtitle: {
        vi: 'accountability, transparency, institutional trust, oversight',
        en: 'Articulate how transparent governance sustains civic confidence',
      },
      goal: {
        vi: 'Phân tích mối liên hệ giữa tính minh bạch, cơ chế giám sát và niềm tin của người dân vào cơ quan công quyền ở trình độ C1.',
        en: 'Explain how public accountability and independent oversight reinforce institutional trust at C1 level.',
      },
      intro: {
        vi: 'Một nền hành chính hiện đại không chỉ vận hành nhanh mà còn phải giải trình rõ ràng trước người dân. Tuần 352 mở đầu với bộ từ vựng C1 về quản trị công và niềm tin thể chế.',
        en: 'Modern governance demands more than administrative speed—it relies on visible accountability. Week 352 opens with C1 language for public oversight and civic trust.',
      },
      vocab: [
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.təˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình (nghĩa vụ công khai lý giải và chịu trách nhiệm về quyết định)',
          example: 'Clear performance dashboards strengthen public accountability across municipal agencies.',
          exampleVi: 'Các bảng theo dõi hiệu suất rõ ràng giúp tăng cường trách nhiệm giải trình của cơ quan đô thị.',
        },
        {
          en: 'transparency',
          ipa: '/trænsˈper.ən.si/',
          vi: 'tính minh bạch, công khai thông tin để xã hội giám sát',
          example: 'Proactive budget transparency enables citizens to trace how tax revenue is allocated.',
          exampleVi: 'Việc chủ động minh bạch ngân sách cho phép người dân theo dõi tiền thuế được phân bổ ra sao.',
        },
        {
          en: 'institutional trust',
          ipa: '/ˌɪn.stəˈtuː.ʃən.əl trʌst/',
          vi: 'niềm tin thể chế (sự tín nhiệm của công chúng vào hệ thống cơ quan công quyền)',
          example: 'Consistent enforcement of impartial rules gradually rebuilds institutional trust.',
          exampleVi: 'Việc thực thi nhất quán các quy tắc công tâm sẽ từng bước bồi đắp lại niềm tin thể chế.',
        },
        {
          en: 'oversight',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          vi: 'sự giám sát, thanh kiểm tra độc lập',
          example: 'Independent legislative oversight prevents automated public systems from drifting unchecked.',
          exampleVi: 'Cơ chế giám sát độc lập của cơ quan lập pháp giúp ngăn hệ thống công tự động vận hành thiếu kiểm soát.',
        },
      ],
      patterns: [
        {
          en: 'Without independent [oversight] and measurable [transparency], [accountability] erodes—and [institutional trust] soon follows.',
          vi: 'Nếu thiếu [cơ chế giám sát] độc lập và [tính minh bạch] đo lường được, [trách nhiệm giải trình] sẽ xói mòn—và [niềm tin thể chế] sớm suy giảm theo.',
          note: {
            vi: 'Cấu trúc điều kiện nhấn mạnh hệ quả thể chế rất sắc nét trong tranh luận chính sách công.',
            en: 'A sharp conditional frame for policy analysis and public-administration briefings.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.təˈbɪl.ə.t̬i/ · transparency /trænsˈper.ən.si/',
          ipa: '/əˌkaʊn.təˈbɪl.ə.t̬i · trænsˈper.ən.si/',
          tip: {
            vi: 'Nhấn âm BIL trong "accountability" và PER trong "transparency", giữ âm /s/ rõ trước /p/.',
            en: 'Stress BIL in "accountability" and PER in "transparency", keeping a crisp /s/ before /p/.',
          },
          example: 'accountability · transparency · oversight',
        },
      ],
      audioLines: [
        'Citizens rarely judge public institutions by glossy slogans; they judge them by visible outcomes.',
        'When agencies publish clear timelines and spending records, transparency becomes a daily habit.',
        'Paired with independent oversight, open reporting ensures genuine accountability when errors occur.',
        'Over time, predictable fairness is what turns skeptical taxpayers into partners with institutional trust.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, nhại theo trọng âm của "accountability" và "transparency", rồi ghi âm 1 ví dụ về minh bạch ở địa phương.',
          en: 'Listen to the 4 lines, mirror the stress on "accountability" and "transparency", and record one local transparency example.',
        },
      ],
      voicePromptEn: 'Consistent transparency and independent oversight turn formal accountability into lasting institutional trust.',
      voicePromptVi: 'Sự minh bạch nhất quán và giám sát độc lập biến trách nhiệm giải trình trên giấy thành niềm tin thể chế bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 2: Dịch vụ công trực tuyến & Liên thông dữ liệu (Listening Quiz)!',
        en: 'Day 2: Citizen-centric digital services, interoperability, and Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'digital-public-services-interoperability',
      title: {
        vi: 'Dịch vụ công trực tuyến & Liên thông dữ liệu',
        en: 'E-Government & Data Interoperability',
      },
      subtitle: {
        vi: 'interoperability, streamline, red tape, citizen-centric',
        en: 'Listen to how integrated portals cut bureaucracy',
      },
      goal: {
        vi: 'Nghe hiểu cách liên thông dữ liệu giúp cắt giảm thủ tục rườm rà và hoàn thành 3 câu hỏi Listening Quiz C1.',
        en: 'Comprehend how interoperable digital systems reduce bureaucracy and pass a 3-item C1 listening quiz.',
      },
      intro: {
        vi: 'Số hóa không chỉ là chuyển tờ đơn giấy thành file PDF; chính phủ số thực thụ đòi hỏi các cơ quan liên thông dữ liệu để người dân chỉ khai báo một lần. Hôm nay bạn luyện nghe và làm bài kiểm tra 3 câu.',
        en: 'Digitization is not merely uploading paper forms as PDFs; true digital government connects agency databases so citizens submit information only once. Listen closely for today’s quiz.',
      },
      vocab: [
        {
          en: 'interoperability',
          ipa: '/ˌɪn.t̬ɚˌɑː.pɚ.əˈbɪl.ə.t̬i/',
          vi: 'khả năng liên thông và trao đổi dữ liệu trơn tru giữa các hệ thống',
          example: 'Cross-ministry interoperability eliminates the need to submit identical birth records repeatedly.',
          exampleVi: 'Khả năng liên thông liên bộ giúp người dân không phải nộp lặp đi lặp lại cùng một giấy khai sinh.',
        },
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh gọn hóa, làm quy trình trở nên trôi chảy và ít bước thừa hơn',
          example: 'Automated tax pre-filling helped streamline annual filings for millions of households.',
          exampleVi: 'Việc điền sẵn tờ khai thuế tự động đã giúp tinh gọn hóa thủ tục hằng năm cho hàng triệu hộ gia đình.',
        },
        {
          en: 'red tape',
          ipa: '/ˌred ˈteɪp/',
          vi: 'thủ tục hành chính rườm rà, quan liêu gây chậm trễ',
          example: 'Small exporters spend far too many hours navigating overlapping customs red tape.',
          exampleVi: 'Các doanh nghiệp xuất khẩu nhỏ tốn quá nhiều thời gian xoay xở với thủ tục hải quan chồng chéo.',
        },
        {
          en: 'citizen-centric',
          ipa: '/ˈsɪt̬.ə.zən ˈsen.trɪk/',
          vi: 'lấy người dân làm trung tâm trong thiết kế dịch vụ công',
          example: 'A citizen-centric portal organizes services around life events rather than internal ministry charts.',
          exampleVi: 'Cổng dịch vụ lấy người dân làm trung tâm sắp xếp thủ tục theo sự kiện đời sống thay vì theo sơ đồ bộ ngành.',
        },
      ],
      patterns: [
        {
          en: 'By prioritizing [interoperability] over isolated apps, agencies can [streamline] permits, cut [red tape], and deliver [citizen-centric] care.',
          vi: 'Bằng cách ưu tiên [liên thông dữ liệu] thay vì ứng dụng rời rạc, cơ quan công quyền có thể [tinh gọn] cấp phép, cắt giảm [thủ tục rườm rà] và phục vụ [lấy người dân làm trung tâm].',
        },
      ],
      pronunciation: [
        {
          sound: 'interoperability /ˌɪn.t̬ɚˌɑː.pɚ.əˈbɪl.ə.t̬i/ · streamline /ˈstriːm.laɪn/',
          ipa: '/ˌɪn.t̬ɚˌɑː.pɚ.əˈbɪl.ə.t̬i · ˈstriːm.laɪn/',
          tip: {
            vi: 'Chia nhịp "interoperability": in-ter-AH-per-uh-BIL-uh-tee, nhấn chính vào BIL.',
            en: 'Break "interoperability" into smooth beats: in-ter-AH-per-uh-BIL-uh-tee, main stress on BIL.',
          },
          example: 'interoperability · streamline · citizen-centric',
        },
      ],
      audioLines: [
        'Many cities launch dozens of standalone apps, yet citizens still carry paper stamps between offices.',
        'True e-government relies on interoperability—letting verified registries exchange data securely behind the scenes.',
        'Once agencies adopt a once-only principle, they streamline licensing and strip away needless red tape.',
        'The hallmark of citizen-centric design is measuring success by minutes saved for ordinary families.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích về chính phủ số, hoàn thành 3 câu Listening Quiz và thu âm 1 ví dụ về thủ tục bạn muốn được tinh gọn.',
          en: 'Listen to the passage, complete the 3-item quiz, and record one public service you wish were streamlined.',
        },
      ],
      voicePromptEn: 'True interoperability helps agencies streamline services, slash red tape, and stay genuinely citizen-centric.',
      voicePromptVi: 'Liên thông dữ liệu thực chất giúp cơ quan công quyền tinh gọn dịch vụ, giảm thủ tục rườm rà và thực sự lấy người dân làm trung tâm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Dữ liệu mở & Liêm chính trong mua sắm công!',
        en: 'Day 3: Open data portals and public procurement integrity!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về chính phủ số và chọn đáp án chính xác nhất.',
          en: 'Listen carefully to the e-government analysis and select the best answer.',
        },
        items: [
          {
            id: 'w352-d2-q1',
            audioText: 'Many cities launch dozens of standalone apps, yet citizens still carry paper stamps between offices.',
            question: {
              vi: 'Hạn chế của việc chỉ tung ra nhiều ứng dụng đơn lẻ là gì?',
              en: 'What flaw arises when cities launch dozens of standalone apps?',
            },
            options: [
              'Citizens still have to carry paper documents between offices',
              'Mobile phones run out of storage space quickly',
              'Public servants refuse to use digital dashboards',
              'Standalone apps require expensive international treaties',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Khi ứng dụng không kết nối với nhau, người dân vẫn phải mang giấy tờ có dấu đi lại giữa các cơ quan.',
              en: 'Without system connection, citizens still carry paper stamps from office to office.',
            },
          },
          {
            id: 'w352-d2-q2',
            audioText: 'True e-government relies on interoperability—letting verified registries exchange data securely behind the scenes.',
            question: {
              vi: 'Theo đoạn nghe, yếu tố cốt lõi của chính phủ điện tử thực thụ là gì?',
              en: 'According to the clip, what does genuine e-government depend on?',
            },
            options: [
              'Printing backup copies of every citizen file',
              'Secure behind-the-scenes data exchange across verified registries',
              'Outsourcing all public databases to social media platforms',
              'Requiring in-person interviews for every online renewal',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chính phủ số thực thụ dựa vào khả năng liên thông cho phép các cơ sở dữ liệu trao đổi an toàn ở tầng nền.',
              en: 'It relies on interoperability—letting verified registries exchange data securely.',
            },
          },
          {
            id: 'w352-d2-q3',
            audioText: 'The hallmark of citizen-centric design is measuring success by minutes saved for ordinary families.',
            question: {
              vi: 'Thước đo thành công của thiết kế lấy người dân làm trung tâm là gì?',
              en: 'How does citizen-centric design measure success?',
            },
            options: [
              'By the number of press releases issued monthly',
              'By the visual complexity of agency logos',
              'By the real time saved for ordinary families',
              'By how many passwords a portal requires',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Dấu hiệu nhận biết thiết kế lấy người dân làm trung tâm là đo bằng số phút tiết kiệm được cho các gia đình.',
              en: 'Success is measured by the minutes saved for ordinary families.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'open-data-procurement-integrity',
      title: {
        vi: 'Dữ liệu mở & Liêm chính trong mua sắm công',
        en: 'Open Data & Public Procurement Integrity',
      },
      subtitle: {
        vi: 'open data, procurement, conflict of interest, auditability',
        en: 'Discuss how public ledgers deter waste and favoritism',
      },
      goal: {
        vi: 'Trình bày mạch lạc vai trò của dữ liệu mở và khả năng kiểm toán trong đấu thầu công minh bạch.',
        en: 'Explain how open contracting data and clear conflict-of-interest rules protect public budgets.',
      },
      intro: {
        vi: 'Mua sắm công chiếm tỷ trọng ngân sách khổng lồ ở mọi quốc gia. Khi dữ liệu đấu thầu được công khai theo chuẩn mở, báo chí và người dân có thể phát hiện bất thường sớm hơn nhiều. Hôm nay ta luyện 4 thuật ngữ trụ cột.',
        en: 'Public procurement accounts for massive state spending worldwide. Opening tender records to scrutiny deters waste and favoritism. Day 3 builds fluent C1 control over open-contracting vocabulary.',
      },
      vocab: [
        {
          en: 'open data',
          ipa: '/ˈoʊ.pən ˈdeɪ.t̬ə/',
          vi: 'dữ liệu mở (dữ liệu công khai có thể đọc máy, tải về và phân tích tự do)',
          example: 'Publishing transit schedules as open data enabled local developers to build real-time commute tools.',
          exampleVi: 'Công bố lịch trình xe buýt dưới dạng dữ liệu mở đã giúp lập trình viên địa phương tạo công cụ theo dõi lộ trình.',
        },
        {
          en: 'procurement',
          ipa: '/prəˈkjʊr.mənt/',
          vi: 'hoạt động mua sắm công, đấu thầu hàng hóa và dịch vụ bằng ngân sách nhà nước',
          example: 'Electronic procurement platforms widen competition among qualified regional suppliers.',
          exampleVi: 'Các nền tảng đấu thầu điện tử mở rộng sự cạnh tranh giữa những nhà cung cấp đủ năng lực.',
        },
        {
          en: 'conflict of interest',
          ipa: '/ˈkɑːn.flɪkt əv ˈɪn.trəst/',
          vi: 'xung đột lợi ích (lợi ích cá nhân có nguy cơ chi phối quyết định công)',
          example: 'Mandatory asset disclosures help flag any potential conflict of interest before contracts are awarded.',
          exampleVi: 'Việc kê khai tài sản bắt buộc giúp phát hiện sớm nguy cơ xung đột lợi ích trước khi trao hợp đồng.',
        },
        {
          en: 'auditability',
          ipa: '/ˌɔː.dɪ.təˈbɪl.ə.t̬i/',
          vi: 'khả năng kiểm toán, truy vết minh bạch từng bước giao dịch',
          example: 'Immutable digital logs enhance auditability from initial tender criteria to final payment.',
          exampleVi: 'Nhật ký số bất biến nâng cao khả năng kiểm toán từ tiêu chí mời thầu ban đầu đến bước thanh toán cuối.',
        },
      ],
      patterns: [
        {
          en: 'Releasing [procurement] records as machine-readable [open data] strengthens [auditability] and exposes any hidden [conflict of interest].',
          vi: 'Công bố hồ sơ [mua sắm công] dưới dạng [dữ liệu mở] đọc được bằng máy giúp củng cố [khả năng kiểm toán] và phơi bày mọi [xung đột lợi ích] tiềm ẩn.',
        },
      ],
      pronunciation: [
        {
          sound: 'procurement /prəˈkjʊr.mənt/ · auditability /ˌɔː.dɪ.təˈbɪl.ə.t̬i/',
          ipa: '/prəˈkjʊr.mənt · ˌɔː.dɪ.təˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Đọc "procurement" là pruh-KYOOR-muhnt; giữ âm /ɔː/ tròn môi đầu "auditability".',
            en: 'Say "procurement" as pruh-KYOOR-muhnt, and keep a rounded /ɔː/ at the start of "auditability".',
          },
          example: 'procurement · auditability · conflict of interest',
        },
      ],
      audioLines: [
        'Public procurement often represents over a tenth of national output, making integrity vital.',
        'When tender records sit locked in scanned PDFs, civic watchdogs struggle to spot pricing anomalies.',
        'By contrast, structured open data boosts auditability across every milestone of a contract.',
        'Automatic conflict-of-interest checks further ensure public funds reward merit rather than connections.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu mẫu chú ý nối âm trong "conflict of interest", rồi ghi âm 1 câu giải thích vì sao dữ liệu mở cần đọc được bằng máy.',
          en: 'Read the 4 lines focusing on linking in "conflict of interest", then record why open data must be machine-readable.',
        },
      ],
      voicePromptEn: 'Machine-readable open data in public procurement boosts auditability and deters hidden conflicts of interest.',
      voicePromptVi: 'Dữ liệu mở đọc được bằng máy trong mua sắm công giúp tăng khả năng kiểm toán và ngăn ngừa xung đột lợi ích ẩn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cơ chế thử nghiệm (Sandbox) & Đổi mới sáng tạo khu vực công!',
        en: 'Day 4: Regulatory sandboxes and disciplined public-sector experimentation!',
      },
    },
    {
      dayNumber: 4,
      slug: 'regulatory-sandboxes-civic-innovation',
      title: {
        vi: 'Cơ chế thử nghiệm có kiểm soát (Sandbox) & Đổi mới công',
        en: 'Regulatory Sandboxes & Public-Sector Innovation',
      },
      subtitle: {
        vi: 'regulatory sandbox, bureaucratic, pilot program, compliance',
        en: 'Balance legal safeguards with agile policy experimentation',
      },
      goal: {
        vi: 'Giải thích cách cơ quan quản lý vừa bảo vệ người dân vừa cho phép công nghệ mới thử nghiệm an toàn trong khung pháp lý giới hạn.',
        en: 'Explain how governments test emerging technologies safely within bounded legal frameworks.',
      },
      intro: {
        vi: 'Công nghệ tài chính, AI y tế hay giao thông thông minh phát triển nhanh hơn tốc độ sửa luật. Cơ chế thử nghiệm có kiểm soát (regulatory sandbox) ra đời để tháo gỡ thế kẹt này.',
        en: 'Fintech, medical AI, and autonomous mobility evolve faster than traditional statutes. Regulatory sandboxes let innovators test safely under live supervision. Day 4 covers the C1 language of agile regulation.',
      },
      vocab: [
        {
          en: 'regulatory sandbox',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i ˈsænd.bɑːks/',
          vi: 'khung pháp lý thử nghiệm có kiểm soát (không gian an toàn để thử sản phẩm mới)',
          example: 'The central bank launched a regulatory sandbox to test instant cross-border QR payments safely.',
          exampleVi: 'Ngân hàng trung ương đã mở khung thử nghiệm có kiểm soát để kiểm chứng thanh toán QR xuyên biên giới an toàn.',
        },
        {
          en: 'bureaucratic',
          ipa: '/ˌbjʊr.əˈkræt̬.ɪk/',
          vi: 'mang tính hành chính cứng nhắc, nặng nề thủ tục giấy tờ',
          example: 'Excessive bureaucratic hurdles often push promising civic startups to incorporate abroad.',
          exampleVi: 'Rào cản hành chính cứng nhắc quá mức thường đẩy các startup công nghệ công ra nước ngoài đặt trụ sở.',
        },
        {
          en: 'pilot program',
          ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/',
          vi: 'chương trình thí điểm quy mô nhỏ trước khi nhân rộng toàn quốc',
          example: 'A six-month pilot program revealed usability gaps among elderly hospital patients.',
          exampleVi: 'Chương trình thí điểm sáu tháng đã phát hiện các khoảng trống trải nghiệm ở bệnh nhân cao tuổi.',
        },
        {
          en: 'compliance',
          ipa: '/kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ quy định pháp luật và tiêu chuẩn an toàn',
          example: 'Automated reporting tools lowered compliance costs for rural credit cooperatives.',
          exampleVi: 'Công cụ báo cáo tự động giúp giảm chi phí tuân thủ quy định cho các hợp tác xã tín dụng nông thôn.',
        },
      ],
      patterns: [
        {
          en: 'A well-governed [regulatory sandbox] lets a [pilot program] verify [compliance] rapidly without stalling under [bureaucratic] inertia.',
          vi: 'Một [khung thử nghiệm có kiểm soát] vận hành tốt cho phép [chương trình thí điểm] kiểm chứng [mức độ tuân thủ] nhanh chóng mà không bị kẹt bởi sức ì [hành chính cứng nhắc].',
        },
      ],
      pronunciation: [
        {
          sound: 'bureaucratic /ˌbjʊr.əˈkræt̬.ɪk/ · compliance /kəmˈplaɪ.əns/',
          ipa: '/ˌbjʊr.əˈkræt̬.ɪk · kəmˈplaɪ.əns/',
          tip: {
            vi: 'Đọc "bureaucratic" là byoor-uh-KRAT-ik (nhấn CRAT); nhấn PLY trong "compliance".',
            en: 'Say "bureaucratic" as byoor-uh-KRAT-ik, and stress PLY in "compliance".',
          },
          example: 'bureaucratic · regulatory sandbox · compliance',
        },
      ],
      audioLines: [
        'Traditional rulemaking struggles when technology shifts faster than multi-year legislative cycles.',
        'Rather than banning new tools outright, a regulatory sandbox sets clear boundaries for live testing.',
        'During each pilot program, regulators monitor consumer protection and legal compliance in real time.',
        'That disciplined flexibility cuts bureaucratic delay without sacrificing public safety.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 lĩnh vực tại Việt Nam nên áp dụng cơ chế sandbox kèm điều kiện giám sát cụ thể.',
          en: 'Listen to the 4 lines and propose one sector where a regulatory sandbox would help, naming a safety guardrail.',
        },
      ],
      voicePromptEn: 'A disciplined regulatory sandbox lets pilot programs prove safety and compliance without bureaucratic gridlock.',
      voicePromptVi: 'Khung thử nghiệm có kiểm soát chặt chẽ giúp chương trình thí điểm chứng minh độ an toàn và tuân thủ mà không bị tắc nghẽn hành chính.',
      nextDayTeaser: {
        vi: 'Ngày 5: Thu hẹp khoảng cách số & Quản trị công bao trùm!',
        en: 'Day 5: Bridging the digital divide so no citizen gets left behind!',
      },
    },
    {
      dayNumber: 5,
      slug: 'digital-divide-inclusive-governance',
      title: {
        vi: 'Thu hẹp khoảng cách số & Quản trị bao trùm',
        en: 'Bridging the Digital Divide in Public Services',
      },
      subtitle: {
        vi: 'digital divide, accessibility, marginalized, equitable',
        en: 'Ensure digital transformation serves elderly and rural citizens',
      },
      goal: {
        vi: 'Tổng hợp quan điểm C1 về việc số hóa dịch vụ công phải song hành với tiếp cận bình đẳng và hỗ trợ nhóm yếu thế.',
        en: 'Deliver a balanced C1 synthesis arguing that digital governance must remain inclusive and accessible.',
      },
      intro: {
        vi: 'Nếu mọi thủ tục đều chuyển lên ứng dụng điện thoại mà người cao tuổi hoặc vùng sâu chưa tiếp cận được, chuyển đổi số vô tình tạo ra bất bình đẳng mới. Ngày 5 giúp bạn diễn đạt sắc nét chủ đề quản trị bao trùm.',
        en: 'If essential public services move exclusively to smartphones, older adults and rural households risk exclusion. Day 5 unites Week 352 around inclusive, equitable digital governance.',
      },
      vocab: [
        {
          en: 'digital divide',
          ipa: '/ˈdɪdʒ.ə.t̬əl dɪˈvaɪd/',
          vi: 'khoảng cách số (sự chênh lệch về hạ tầng mạng, thiết bị và kỹ năng công nghệ)',
          example: 'Closing the digital divide requires affordable broadband alongside community tech literacy clinics.',
          exampleVi: 'Thu hẹp khoảng cách số đòi hỏi băng thông rộng giá hợp lý song song với các điểm hướng dẫn kỹ năng số cộng đồng.',
        },
        {
          en: 'accessibility',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i/',
          vi: 'tính dễ tiếp cận (thiết kế phù hợp với người khuyết tật, người lớn tuổi)',
          example: 'Voice navigation and high-contrast interfaces dramatically improve portal accessibility.',
          exampleVi: 'Điều hướng bằng giọng nói và giao diện tương phản cao cải thiện rõ rệt khả năng tiếp cận cổng thông tin.',
        },
        {
          en: 'marginalized',
          ipa: '/ˈmɑːr.dʒə.nəl.aɪzd/',
          vi: 'yếu thế, bị đẩy ra bên lề ít có tiếng nói hoặc cơ hội tiếp cận',
          example: 'Offline service counters must stay open so marginalized residents are never locked out of benefits.',
          exampleVi: 'Quầy hỗ trợ trực tiếp vẫn cần duy trì để người dân yếu thế không bao giờ bị gạt khỏi chế độ an sinh.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng thực chất (phân bổ hỗ trợ theo nhu cầu để mọi người cùng tiếp cận được)',
          example: 'Equitable digital transformation measures adoption across every income bracket, not just major cities.',
          exampleVi: 'Chuyển đổi số công bằng thực chất đo lường mức độ tiếp cận ở mọi nhóm thu nhập chứ không chỉ ở đô thị lớn.',
        },
      ],
      patterns: [
        {
          en: 'To achieve truly [equitable] governance, digital portals must prioritize [accessibility] and bridge the [digital divide] for [marginalized] groups.',
          vi: 'Để đạt được quản trị [công bằng thực chất], cổng dịch vụ số phải ưu tiên [tính dễ tiếp cận] và thu hẹp [khoảng cách số] cho các nhóm [yếu thế].',
        },
      ],
      pronunciation: [
        {
          sound: 'accessibility /əkˌses.əˈbɪl.ə.t̬i/ · equitable /ˈek.wɪ.t̬ə.bəl/',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i · ˈek.wɪ.t̬ə.bəl/',
          tip: {
            vi: 'Đọc "equitable" là EK-wi-tuh-buhl (nhấn âm đầu EK); nhấn BIL trong "accessibility".',
            en: 'Stress EK in "equitable" (EK-wi-tuh-buhl) and BIL in "accessibility".',
          },
          example: 'accessibility · equitable · marginalized',
        },
      ],
      audioLines: [
        'Digital government succeeds only when convenience for tech-savvy commuters never excludes everyone else.',
        'Across remote districts, a persistent digital divide can turn online-only forms into silent barriers.',
        'Investing in screen-reader accessibility and local support desks protects marginalized citizens.',
        'Keeping hybrid human assistance alongside fast apps makes public innovation genuinely equitable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và thu âm đoạn chia sẻ 1 phút kết nối minh bạch, liên thông dữ liệu và công bằng tiếp cận số.',
          en: 'Listen to the synthesis and record a 1-minute talk uniting transparency, interoperability, and equitable digital access.',
        },
      ],
      voicePromptEn: 'Equitable e-government pairs fast digital portals with strong accessibility so the digital divide never leaves marginalized citizens behind.',
      voicePromptVi: 'Chính phủ số công bằng kết hợp cổng trực tuyến nhanh nhạy với tính dễ tiếp cận cao để khoảng cách số không bỏ lại người dân yếu thế.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ bảo vệ cải cách Quản trị công & Chính phủ số!',
        en: 'Day 6: Speed Drill on defending transparent digital governance!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week352-digital-gov-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Minh bạch hóa & Cải cách Chính phủ số',
        en: 'Speed Drill: Reforming Public Governance & E-Gov',
      },
      subtitle: {
        vi: 'bottleneck, legitimacy, mandate, grievance',
        en: 'Diagnose governance bottlenecks aloud within 8 seconds',
      },
      goal: {
        vi: 'Phản hồi dứt khoát các tình huống thực tế về tắc nghẽn hành chính, minh bạch dữ liệu và khiếu nại công trong 8 giây.',
        en: 'Propose crisp C1 governance remedies within 8 seconds per scenario.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 352! Hãy vận dụng vốn từ quản trị công vừa học để chỉ ra điểm nghẽn và đề xuất giải pháp chính phủ số chỉ trong 8 giây mỗi lượt.',
        en: 'Time for your Week 352 Speed Drill! Pinpoint administrative bottlenecks and deliver sharp e-government solutions in 8 seconds.',
      },
      vocab: [
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai làm chậm tiến độ toàn hệ thống',
          example: 'Manual signature routing remained the single biggest bottleneck in land-permit approvals.',
          exampleVi: 'Việc luân chuyển chữ ký thủ công vẫn là nút thắt lớn nhất trong cấp phép đất đai.',
        },
        {
          en: 'legitimacy',
          ipa: '/lɪˈdʒɪt̬.ə.mə.si/',
          vi: 'tính chính danh, sự thừa nhận và tin phục hợp pháp của công chúng',
          example: 'Procedural fairness gives public enforcement lasting legitimacy even during unpopular reforms.',
          exampleVi: 'Sự công bằng về quy trình mang lại tính chính danh bền vững ngay cả trong những đợt cải cách khó khăn.',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'thẩm quyền được giao phó hoặc quy định bắt buộc thi hành',
          example: 'The digital ministry received a clear mandate to standardize APIs across provincial portals.',
          exampleVi: 'Bộ phụ trách chuyển đổi số được giao thẩm quyền rõ ràng để chuẩn hóa giao diện kết nối giữa các cổng địa phương.',
        },
        {
          en: 'grievance',
          ipa: '/ˈɡriː.vəns/',
          vi: 'khiếu nại, phản ánh bức xúc chính đáng của công dân',
          example: 'Transparent grievance tracking ensures citizen complaints receive timely, documented replies.',
          exampleVi: 'Hệ thống theo dõi khiếu nại minh bạch bảo đảm phản ánh của công dân nhận được hồi đáp đúng hạn và có lưu vết.',
        },
      ],
      patterns: [
        {
          en: 'Resolving that [bottleneck] requires a clear [mandate] and a transparent [grievance] channel to protect public [legitimacy].',
          vi: 'Tháo gỡ [nút thắt] đó đòi hỏi một [thẩm quyền] rõ ràng và kênh [tiếp nhận khiếu nại] minh bạch để bảo vệ [tính chính danh] công quyền.',
        },
      ],
      pronunciation: [
        {
          sound: 'legitimacy /lɪˈdʒɪt̬.ə.mə.si/ · grievance /ˈɡriː.vəns/',
          ipa: '/lɪˈdʒɪt̬.ə.mə.si · ˈɡriː.vəns/',
          tip: {
            vi: 'Nhấn âm JIT trong "legitimacy" (li-JIT-uh-muh-see) và âm GREEV trong "grievance".',
            en: 'Stress JIT in "legitimacy" and keep a long /iː/ in "grievance" (GREE-vuhns).',
          },
          example: 'legitimacy · grievance · bottleneck · mandate',
        },
      ],
      audioLines: [
        'Digital transformation stalls when agencies automate broken workflows instead of removing bottlenecks.',
        'Clear inter-agency mandates keep regional portals aligned on shared security rules.',
        'Responsive grievance channels show citizens that errors are corrected rather than buried.',
        'Deliver your remedies concisely in eight seconds with steady, authoritative pacing.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 tình huống Speed Drill trong 8 giây/câu, sau đó nghe lại giọng mình để kiểm tra độ gãy gọn.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and review your conciseness.',
        },
      ],
      voicePromptEn: 'Removing manual bottlenecks with a clear mandate and open grievance tracking protects institutional legitimacy.',
      voicePromptVi: 'Gỡ bỏ nút thắt thủ công bằng thẩm quyền rõ ràng và theo dõi khiếu nại công khai giúp bảo vệ tính chính danh của thể chế.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai phiên điều trần cải cách Chính phủ số cùng Ủy viên Minh bạch!',
        en: 'Day 7: Role-play a public hearing on e-government reform!',
      },
      speedDrill: [
        {
          id: 'w352-sd1',
          promptEn: 'Citizens complain they must upload the same residency certificate to three city agencies. What core fix do you propose?',
          promptVi: 'Người dân than phiền phải nộp cùng một giấy xác nhận cư trú cho ba cơ quan thành phố. Bạn đề xuất giải pháp cốt lõi nào?',
          sampleAnswerEn: 'Enforce cross-agency interoperability under a once-only mandate so portals verify records internally and cut red tape.',
          sampleAnswerVi: 'Thực thi liên thông dữ liệu liên cơ quan theo nguyên tắc khai báo một lần để các cổng tự xác thực ngầm và giảm thủ tục rườm rà.',
          targetSeconds: 8,
        },
        {
          id: 'w352-sd2',
          promptEn: 'A city’s new welfare app cuts costs, yet elderly residents cannot use it. How should officials respond?',
          promptVi: 'Ứng dụng trợ cấp mới giúp giảm chi phí nhưng người cao tuổi không dùng được. Cơ quan chức năng nên phản ứng thế nào?',
          sampleAnswerEn: 'Upgrade voice accessibility and keep neighborhood help desks open so the digital divide never blocks equitable aid.',
          sampleAnswerVi: 'Nâng cấp tính dễ tiếp cận bằng giọng nói và giữ quầy hỗ trợ tại khu dân cư để khoảng cách số không cản trở an sinh công bằng.',
          targetSeconds: 8,
        },
        {
          id: 'w352-sd3',
          promptEn: 'Why should municipal procurement tenders be published as open data rather than scanned PDFs?',
          promptVi: 'Vì sao hồ sơ đấu thầu đô thị nên công bố dưới dạng dữ liệu mở thay vì bản scan PDF?',
          sampleAnswerEn: 'Structured open data enables real-time auditability, flags conflicts of interest early, and strengthens institutional trust.',
          sampleAnswerVi: 'Dữ liệu mở có cấu trúc cho phép kiểm toán theo thời gian thực, phát hiện sớm xung đột lợi ích và củng cố niềm tin thể chế.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week352-govtech-panel-roleplay',
      title: {
        vi: 'Nhập vai: Điều trần hội đồng cải cách Dịch vụ công số',
        en: 'Role-Play: Digital Governance Reform Hearing',
      },
      subtitle: {
        vi: 'safeguard, rollout, stakeholder, benchmark',
        en: '6-turn policy hearing with Commissioner Park',
      },
      goal: {
        vi: 'Bảo vệ lộ trình triển khai cổng dịch vụ công liên thông minh bạch và bao trùm trong phiên trao đổi 6 lượt cùng Ủy viên Park.',
        en: 'Defend an interoperable, accountable digital government rollout in a 6-turn hearing with Commissioner Park.',
      },
      intro: {
        vi: 'Bạn là Kiến trúc sư trưởng Chuyển đổi số tham gia phiên điều trần với Ủy viên Park. Hãy thuyết phục hội đồng về tính liên thông, liêm chính đấu thầu và rào chắn bảo vệ nhóm yếu thế.',
        en: 'As Chief Digital Reform Lead, you are briefing Oversight Commissioner Park. Make a persuasive C1 case for interoperability, open procurement, and citizen-centric safeguards.',
      },
      vocab: [
        {
          en: 'safeguard',
          ipa: '/ˈseɪf.ɡɑːrd/',
          vi: 'biện pháp bảo vệ, rào chắn an toàn pháp lý và kỹ thuật',
          example: 'Strict encryption and access logs act as essential safeguards for citizen health registries.',
          exampleVi: 'Mã hóa nghiêm ngặt và nhật ký truy cập đóng vai trò rào chắn thiết yếu cho dữ liệu y tế công dân.',
        },
        {
          en: 'rollout',
          ipa: '/ˈroʊl.aʊt/',
          vi: 'đợt triển khai, đưa hệ thống hoặc chính sách vào vận hành thực tế',
          example: 'A phased rollout allowed provincial clerks to flag workflow glitches before nationwide launch.',
          exampleVi: 'Lộ trình triển khai theo từng giai đoạn giúp cán bộ địa phương báo lỗi quy trình trước khi nhân rộng toàn quốc.',
        },
        {
          en: 'stakeholder',
          ipa: '/ˈsteɪkˌhoʊl.dɚ/',
          vi: 'bên liên quan chịu tác động hoặc tham gia vào chính sách, dự án',
          example: 'Early stakeholder consultations prevented small clinics from being blindsided by new billing rules.',
          exampleVi: 'Tham vấn các bên liên quan từ sớm giúp phòng khám nhỏ không bị bất ngờ trước quy định thanh toán mới.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn đối sánh, mốc chuẩn đánh giá hiệu quả thực thi',
          example: 'Publishing response-time benchmarks keeps every municipal office focused on measurable service quality.',
          exampleVi: 'Công khai chuẩn đối sánh thời gian xử lý giúp từng cơ quan đô thị tập trung vào chất lượng phục vụ đo lường được.',
        },
      ],
      patterns: [
        {
          en: 'Before a nationwide [rollout], we must engage every [stakeholder], set public [benchmarks], and embed strict privacy [safeguards].',
          vi: 'Trước khi [triển khai] toàn quốc, ta phải tham vấn mọi [bên liên quan], đặt [chuẩn đối sánh] công khai và tích hợp [rào chắn bảo vệ] quyền riêng tư chặt chẽ.',
        },
      ],
      pronunciation: [
        {
          sound: 'safeguard /ˈseɪf.ɡɑːrd/ · benchmark /ˈbentʃ.mɑːrk/',
          ipa: '/ˈseɪf.ɡɑːrd · ˈbentʃ.mɑːrk/',
          tip: {
            vi: 'Đọc rõ âm /f/ trước /g/ trong "safeguard" và âm /tʃ/ giữa "benchmark" (BENCH-mark).',
            en: 'Articulate /f/ cleanly before /g/ in "safeguard" and /tʃ/ in "benchmark".',
          },
          example: 'safeguard · benchmark · stakeholder · rollout',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Commissioner Park',
          text: 'Citizens support faster portals, yet they worry that linking databases could weaken privacy oversight.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That concern is valid, which is why our rollout embeds strict access logs as non-negotiable safeguards.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Commissioner Park',
          text: 'What about the procurement contracts behind the platform—how do we guarantee fair competition?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Every tender will publish as machine-readable open data, giving watchdogs full auditability from day one.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Commissioner Park',
          text: 'And how will you ensure older residents are not shut out once online forms launch?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We set equity benchmarks alongside stakeholder feedback, pairing voice accessibility with local help desks.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành đủ 6 lượt điều trần với Ủy viên Park và tự đánh giá khả năng kết nối từ vựng Tuần 352.',
          en: 'Complete all 6 hearing turns with Commissioner Park and self-assess your Week 352 fluency.',
        },
      ],
      voicePromptEn: 'A phased rollout backed by privacy safeguards, open procurement benchmarks, and stakeholder input builds lasting institutional trust.',
      voicePromptVi: 'Lộ trình triển khai từng bước đi kèm rào chắn bảo mật, chuẩn đối sánh đấu thầu mở và ý kiến các bên liên quan tạo dựng niềm tin thể chế bền vững.',
      nextDayTeaser: {
        vi: 'Tuần 353: Quan hệ quốc tế & Ngoại giao đa phương!',
        en: 'Week 353: International Relations & Multilateral Diplomacy!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên điều trần cùng Ủy viên Giám sát Park về lộ trình triển khai Cổng dịch vụ công liên thông và minh bạch đấu thầu.',
          en: 'Oversight hearing with Commissioner Park on launching an interoperable, accountable digital government portal.',
        },
        partnerName: 'Commissioner Park',
        learnerRole: 'Kiến trúc sư trưởng Cải cách số (Digital Reform Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'We want to slash red tape, yet residents worry that linking agency registries weakens privacy oversight. How do you answer them?',
            vi: 'Chúng tôi muốn giảm thủ tục rườm rà, nhưng người dân lo việc liên thông dữ liệu sẽ làm suy yếu giám sát riêng tư. Bạn trả lời sao?',
          },
          {
            speaker: 'learner',
            en: 'True interoperability does not mean uncontrolled data sharing; our rollout embeds zero-trust encryption and citizen-visible access logs as strict safeguards.',
            vi: 'Liên thông thực chất không có nghĩa là chia sẻ tùy tiện; lộ trình triển khai của chúng tôi tích hợp mã hóa chặt chẽ và nhật ký truy cập công khai làm rào chắn bắt buộc.',
            hint: {
              vi: 'Dùng "interoperability", "rollout" và "safeguards".',
              en: 'Use "interoperability", "rollout", and "safeguards".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good safeguard. Still, large IT procurement contracts often trigger skepticism about hidden favoritism.',
            vi: 'Rào chắn ổn đấy. Tuy nhiên, các hợp đồng mua sắm CNTT lớn thường dễ gây nghi ngại về ưu ái ngầm.',
          },
          {
            speaker: 'learner',
            en: 'To protect institutional trust, we will release all tender milestones as open data for full auditability and run automated conflict-of-interest screening.',
            vi: 'Để bảo vệ niềm tin thể chế, chúng tôi sẽ công bố mọi mốc đấu thầu dạng dữ liệu mở phục vụ kiểm toán toàn diện và sàng lọc xung đột lợi ích tự động.',
            hint: {
              vi: 'Nhắc tới "institutional trust", "open data", "auditability" và "conflict-of-interest".',
              en: 'Reference "institutional trust", "open data", "auditability", and "conflict-of-interest".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, how do we prove this citizen-centric design is not leaving rural or elderly citizens behind?',
            vi: 'Cuối cùng, làm sao chứng minh thiết kế lấy người dân làm trung tâm này không bỏ lại cư dân nông thôn hay người cao tuổi?',
          },
          {
            speaker: 'learner',
            en: 'We will track adoption benchmarks with local stakeholders, pairing voice accessibility with offline counters to bridge the digital divide equitably.',
            vi: 'Chúng tôi sẽ theo dõi chuẩn đối sánh tiếp cận cùng các bên liên quan, kết hợp giao diện giọng nói dễ tiếp cận với quầy hỗ trợ trực tiếp để thu hẹp khoảng cách số công bằng.',
            hint: {
              vi: 'Dùng "benchmarks", "stakeholders", "accessibility" và "digital divide".',
              en: 'Include "benchmarks", "stakeholders", "accessibility", and "digital divide".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_353 = buildWeekLessons({
  weekNumber: 353,
  level: 'Level B2→C1',
  weekTitleVi: 'Quan hệ quốc tế & Ngoại giao đa phương',
  weekTitleEn: 'International Relations & Multilateral Diplomacy',
  days: [
    {
      dayNumber: 1,
      slug: 'multilateralism-rules-based-order',
      title: {
        vi: 'Chủ nghĩa đa phương & Trật tự dựa trên luật lệ',
        en: 'Multilateralism & the Rules-Based Order',
      },
      subtitle: {
        vi: 'multilateralism, sovereignty, diplomatic leverage, consensus',
        en: 'Discuss how coalitions and shared rules stabilize global affairs',
      },
      goal: {
        vi: 'Diễn giải rành mạch vai trò của cơ chế đa phương trong việc cân bằng quyền lực và bảo vệ chủ quyền quốc gia ở trình độ C1.',
        en: 'Articulate why multilateral institutions matter for sovereign equality and peaceful dispute resolution.',
      },
      intro: {
        vi: 'Trong thế giới đan xen nhiều thách thức vượt biên giới, không quốc gia nào có thể đơn phương giải quyết mọi khủng hoảng. Tuần 353 trang bị ngôn ngữ ngoại giao chuẩn C1 về hợp tác đa phương.',
        en: 'In an interconnected world, major security and economic shocks ignore borders. Week 353 equips you with precise C1 vocabulary for international relations and multilateral diplomacy.',
      },
      vocab: [
        {
          en: 'multilateralism',
          ipa: '/ˌmʌl.t̬iˈlæt̬.ɚ.ə.lɪ.zəm/',
          vi: 'chủ nghĩa đa phương (nhiều quốc gia cùng hợp tác giải quyết vấn đề qua thể chế chung)',
          example: 'Middle-sized economies rely on multilateralism to ensure trade disputes follow predictable rules.',
          exampleVi: 'Các nền kinh tế tầm trung dựa vào chủ nghĩa đa phương để bảo đảm tranh chấp thương mại tuân theo luật lệ dự đoán được.',
        },
        {
          en: 'sovereignty',
          ipa: '/ˈsɑːv.rən.ti/',
          vi: 'chủ quyền quốc gia (quyền tối cao và độc lập tự quyết của một nhà nước)',
          example: 'Effective maritime treaties balance shared navigation freedom with respect for coastal sovereignty.',
          exampleVi: 'Các điều ước hàng hải hiệu quả cân bằng giữa tự do hàng hải chung và sự tôn trọng chủ quyền quốc gia ven biển.',
        },
        {
          en: 'diplomatic leverage',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk ˈlev.ɚ.ɪdʒ/',
          vi: 'đòn bẩy ngoại giao, sức nặng ảnh hưởng trên bàn đàm phán',
          example: 'Speaking with a unified regional voice gives smaller states far stronger diplomatic leverage.',
          exampleVi: 'Phát ngôn với tiếng nói khu vực thống nhất mang lại cho các nước nhỏ đòn bẩy ngoại giao mạnh mẽ hơn nhiều.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung đạt được qua thương lượng',
          example: 'Building durable international consensus often moves slowly, yet prevents fragile agreements from unraveling.',
          exampleVi: 'Xây dựng đồng thuận quốc tế bền vững thường đi chậm, nhưng giúp ngăn các thỏa thuận mong manh bị phá vỡ.',
        },
      ],
      patterns: [
        {
          en: 'Through principled [multilateralism], nations safeguard their [sovereignty] while pooling [diplomatic leverage] around rules-based [consensus].',
          vi: 'Thông qua [chủ nghĩa đa phương] có nguyên tắc, các quốc gia bảo vệ [chủ quyền] đồng thời cộng hưởng [đòn bẩy ngoại giao] quanh [đồng thuận] dựa trên luật lệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'multilateralism /ˌmʌl.t̬iˈlæt̬.ɚ.ə.lɪ.zəm/ · sovereignty /ˈsɑːv.rən.ti/',
          ipa: '/ˌmʌl.t̬iˈlæt̬.ɚ.ə.lɪ.zəm · ˈsɑːv.rən.ti/',
          tip: {
            vi: 'Lưu ý "sovereignty" đọc gọn 3 âm tiết: SAHV-ruhn-tee (âm "g" câm hoàn toàn).',
            en: 'Keep "sovereignty" to 3 smooth syllables: SAHV-ruhn-tee (the "g" is completely silent).',
          },
          example: 'sovereignty · multilateralism · consensus',
        },
      ],
      audioLines: [
        'When global tensions rise, unilateral deals often favor the largest military or market power.',
        'By contrast, multilateralism anchors negotiations in transparent charters that respect national sovereignty.',
        'Coalitions allow emerging nations to pool diplomatic leverage on climate, health, and sea-lane security.',
        'Patient consensus-building takes effort, yet produces rules every signatory has a stake in upholding.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý phát âm chuẩn "sovereignty" (3 âm tiết), rồi ghi âm 1 ví dụ về lợi ích của cơ chế đa phương.',
          en: 'Listen, pronounce "sovereignty" cleanly in 3 syllables, and record one benefit of multilateral rules.',
        },
      ],
      voicePromptEn: 'Principled multilateralism protects national sovereignty by replacing raw power with rules-based consensus and shared diplomatic leverage.',
      voicePromptVi: 'Chủ nghĩa đa phương có nguyên tắc bảo vệ chủ quyền quốc gia bằng cách thay thế sức mạnh đơn thuần bằng đồng thuận luật lệ và đòn bẩy ngoại giao chung.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ngoại giao kênh hai & Trung gian hòa giải xung đột (Listening Quiz)!',
        en: 'Day 2: Track-two diplomacy, de-escalation, and Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'track-two-diplomacy-conflict-mediation',
      title: {
        vi: 'Ngoại giao kênh hai & Trung gian hòa giải xung đột',
        en: 'Track-Two Diplomacy & Conflict Mediation',
      },
      subtitle: {
        vi: 'mediation, de-escalation, envoy, bilateral',
        en: 'Listen to how quiet backchannels prevent crises from spiraling',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế hạ nhiệt căng thẳng bằng ngoại giao hậu trường và hoàn thành 3 câu Listening Quiz C1.',
        en: 'Understand how informal backchannels and mediators support de-escalation and pass a 3-item quiz.',
      },
      intro: {
        vi: 'Khi đàm phán chính thức giữa các chính phủ rơi vào bế tắc công khai, các học giả, cựu đặc phái viên và diễn đàn phi chính thức (Track-Two diplomacy) thường mở lối thoát. Hôm nay ta luyện nghe sâu về nghệ thuật hạ nhiệt căng thẳng.',
        en: 'When official talks stall under media scrutiny, informal Track-Two dialogues among scholars and retired envoys keep channels alive. Listen closely for today’s comprehension quiz.',
      },
      vocab: [
        {
          en: 'mediation',
          ipa: '/ˌmiː.diˈeɪ.ʃən/',
          vi: 'sự trung gian hòa giải giữa các bên bất đồng',
          example: 'Neutral third-party mediation helped both neighbors agree on shared fishing coordinates.',
          exampleVi: 'Sự trung gian hòa giải của bên thứ ba trung lập đã giúp hai nước láng giềng thống nhất tọa độ đánh bắt chung.',
        },
        {
          en: 'de-escalation',
          ipa: '/ˌdiː.es.kəˈleɪ.ʃən/',
          vi: 'sự hạ nhiệt căng thẳng, giảm leo thang xung đột',
          example: 'Hotlines between maritime commanders are indispensable tools for rapid de-escalation.',
          exampleVi: 'Đường dây nóng giữa các chỉ huy hàng hải là công cụ không thể thiếu để hạ nhiệt căng thẳng nhanh chóng.',
        },
        {
          en: 'envoy',
          ipa: '/ˈen.vɔɪ/',
          vi: 'đặc phái viên, sứ giả ngoại giao được cử đi thương lượng nhiệm vụ cụ thể',
          example: 'A seasoned climate envoy shuttled between capitals to bridge deadlocked financing talks.',
          exampleVi: 'Một đặc phái viên khí hậu dày dạn đã con thoi giữa các thủ đô để thu hẹp bế tắc về tài chính.',
        },
        {
          en: 'bilateral',
          ipa: '/ˌbaɪˈlæt̬.ɚ.əl/',
          vi: 'song phương (giữa hai quốc gia hoặc hai bên trực tiếp)',
          example: 'Beyond multilateral summits, steady bilateral dialogue keeps border trade predictable.',
          exampleVi: 'Bên cạnh các hội nghị đa phương, đối thoại song phương đều đặn giữ giao thương biên giới ổn định.',
        },
      ],
      patterns: [
        {
          en: 'Quiet [mediation] led by an experienced [envoy] creates breathing room for [de-escalation] before formal [bilateral] talks resume.',
          vi: 'Hoạt động [trung gian hòa giải] thầm lặng do một [đặc phái viên] giàu kinh nghiệm dẫn dắt tạo khoảng thở cho [sự hạ nhiệt] trước khi đàm phán [song phương] chính thức nối lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'mediation /ˌmiː.diˈeɪ.ʃən/ · bilateral /ˌbaɪˈlæt̬.ɚ.əl/',
          ipa: '/ˌmiː.diˈeɪ.ʃən · ˌbaɪˈlæt̬.ɚ.əl/',
          tip: {
            vi: 'Đọc "mediation" là mee-dee-AY-shuhn (âm đầu /miː/, không nhầm với "meditation").',
            en: 'Pronounce "mediation" as mee-dee-AY-shuhn—distinct from "meditation".',
          },
          example: 'mediation · de-escalation · envoy · bilateral',
        },
      ],
      audioLines: [
        'Public summits force diplomats to perform for domestic headlines, leaving scant room to compromise.',
        'That is why Track-Two mediation brings scholars and retired envoys together behind closed doors.',
        'Without cameras rolling, participants can test creative de-escalation ideas without losing face.',
        'Once trust warms up informally, bilateral officials can step back in to sign practical confidence measures.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi Listening Quiz và nói to 1 câu phân biệt vai trò ngoại giao công khai và ngoại giao hậu trường.',
          en: 'Listen, complete the 3-item quiz, and state aloud why closed-door mediation aids de-escalation.',
        },
      ],
      voicePromptEn: 'Informal mediation by trusted envoys opens space for de-escalation before formal bilateral agreements can take hold.',
      voicePromptVi: 'Hoạt động trung gian hòa giải phi chính thức của các đặc phái viên uy tín mở không gian hạ nhiệt trước khi thỏa thuận song phương có thể thành hình.',
      nextDayTeaser: {
        vi: 'Ngày 3: Sức mạnh mềm & Ngoại giao văn hóa đương đại!',
        en: 'Day 3: Soft power, credibility, and cultural statecraft!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phân tích về ngoại giao kênh hai và chọn đáp án đúng.',
          en: 'Listen carefully to the Track-Two diplomacy passage and choose the correct option.',
        },
        items: [
          {
            id: 'w353-d2-q1',
            audioText: 'Public summits force diplomats to perform for domestic headlines, leaving scant room to compromise.',
            question: {
              vi: 'Theo đoạn nghe, nhược điểm của các hội nghị thượng đỉnh công khai là gì?',
              en: 'What limitation of public summits does the speaker identify?',
            },
            options: [
              'Translation equipment slows down speeches',
              'Domestic media pressure leaves little room for compromise',
              'Diplomats prefer writing memos over speaking',
              'Summits exclude bilateral trade topics',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Áp lực dư luận và tiêu đề báo chí trong nước khiến các nhà ngoại giao ít dư địa nhượng bộ công khai.',
              en: 'Performing for domestic headlines leaves diplomats scant room to compromise.',
            },
          },
          {
            id: 'w353-d2-q2',
            audioText: 'Without cameras rolling, participants can test creative de-escalation ideas without losing face.',
            question: {
              vi: 'Lợi ích chính của đối thoại kín không có máy quay là gì?',
              en: 'What is the main advantage of closed-door Track-Two meetings?',
            },
            options: [
              'Participants can explore creative de-escalation ideas without losing face',
              'Retired envoys gain legal authority to ratify treaties immediately',
              'Governments avoid paying travel expenses',
              'Media outlets receive exclusive leaks faster',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Không có ống kính truyền thông giúp các bên thử nghiệm ý tưởng hạ nhiệt linh hoạt mà không sợ mất thể diện.',
              en: 'Without cameras, participants can test creative de-escalation ideas without losing face.',
            },
          },
          {
            id: 'w353-d2-q3',
            audioText: 'Once trust warms up informally, bilateral officials can step back in to sign practical confidence measures.',
            question: {
              vi: 'Vai trò của quan chức song phương sau khi đối thoại phi chính thức tạo được lòng tin là gì?',
              en: 'What happens once informal trust begins to build?',
            },
            options: [
              'They cancel all future multilateral summits',
              'They replace scholars with military commanders',
              'Bilateral officials step back in to formalize practical confidence measures',
              'They publish confidential transcripts online',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Khi lòng tin được hâm nóng, quan chức song phương chính thức quay lại để ký các biện pháp xây dựng lòng tin thực chất.',
              en: 'Bilateral officials step in to sign practical confidence-building measures.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'soft-power-cultural-statecraft',
      title: {
        vi: 'Sức mạnh mềm & Ngoại giao văn hóa đương đại',
        en: 'Soft Power & Cultural Statecraft',
      },
      subtitle: {
        vi: 'soft power, statecraft, credibility, reciprocity',
        en: 'Explain how attraction, culture, and reliability shape influence',
      },
      goal: {
        vi: 'Phân biệt sức mạnh cưỡng ép với sức mạnh mềm bền vững dựa trên văn hóa, giáo dục, uy tín và có đi có lại.',
        en: 'Analyze how cultural attraction, educational exchange, and policy credibility generate durable soft power.',
      },
      intro: {
        vi: 'Ảnh hưởng quốc tế không chỉ đo bằng đội tàu hay thuế quan; ẩm thực, điện ảnh, học bổng và cách một quốc gia giữ lời hứa đều tạo nên sức mạnh mềm (soft power). Ngày 3 giúp bạn bình luận chủ đề này tự nhiên như chuyên gia.',
        en: 'Global influence goes beyond military or tariff muscle—cuisine, cinema, scholarships, and keeping one’s word all build soft power. Day 3 sharpens your C1 commentary on cultural statecraft.',
      },
      vocab: [
        {
          en: 'soft power',
          ipa: '/sɔːft ˈpaʊ.ɚ/',
          vi: 'sức mạnh mềm (khả năng thu hút, thuyết phục người khác tự nguyện đồng hành qua văn hóa và giá trị)',
          example: 'Global scholarships and culinary diplomacy quietly cultivate enduring soft power.',
          exampleVi: 'Các chương trình học bổng toàn cầu và ngoại giao ẩm thực âm thầm nuôi dưỡng sức mạnh mềm bền lâu.',
        },
        {
          en: 'statecraft',
          ipa: '/ˈsteɪt.kræft/',
          vi: 'nghệ thuật điều hành quốc gia và hoạch định đối ngoại chiến lược',
          example: 'Wise statecraft pairs economic pragmatism with consistent humanitarian engagement.',
          exampleVi: 'Nghệ thuật đối ngoại khôn ngoan kết hợp sự thực dụng kinh tế với cam kết nhân đạo nhất quán.',
        },
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'độ tin cậy, uy tín nhất quán giữa lời nói và hành động',
          example: 'Fulfilling peacekeeping pledges enhances a nation’s diplomatic credibility at the United Nations.',
          exampleVi: 'Thực hiện trọn vẹn cam kết gìn giữ hòa bình nâng cao uy tín ngoại giao của quốc gia tại Liên Hợp Quốc.',
        },
        {
          en: 'reciprocity',
          ipa: '/ˌres.əˈprɑː.sə.t̬i/',
          vi: 'nguyên tắc có đi có lại, tôn trọng lợi ích tương xứng giữa các bên',
          example: 'Visa-waiver talks usually hinge on mutual trust and diplomatic reciprocity.',
          exampleVi: 'Đàm phán miễn thị thực thường xoay quanh lòng tin và nguyên tắc có đi có lại trong ngoại giao.',
        },
      ],
      patterns: [
        {
          en: 'True [soft power] grows out of consistent [credibility] and cultural [reciprocity] rather than loud propaganda—an insight central to modern [statecraft].',
          vi: '[Sức mạnh mềm] đích thực nảy nở từ [uy tín] nhất quán và sự [có đi có lại] về văn hóa chứ không phải tuyên truyền ồn ào—đây là cốt lõi của [nghệ thuật đối ngoại] hiện đại.',
        },
      ],
      pronunciation: [
        {
          sound: 'credibility /ˌkred.əˈbɪl.ə.t̬i/ · reciprocity /ˌres.əˈprɑː.sə.t̬i/',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i · ˌres.əˈprɑː.sə.t̬i/',
          tip: {
            vi: 'Nhấn âm BIL trong "credibility" và PRAS trong "reciprocity" (res-uh-PRAH-suh-tee).',
            en: 'Stress BIL in "credibility" and PRAH in "reciprocity" (res-uh-PRAH-suh-tee).',
          },
          example: 'credibility · reciprocity · statecraft',
        },
      ],
      audioLines: [
        'Unlike coercive threats, soft power persuades foreign publics through admiration rather than fear.',
        'Yet cultural festivals alone fade fast if domestic policies contradict stated international values.',
        'In modern statecraft, credibility comes from honoring treaties and showing up reliably in crises.',
        'Educational exchanges built on genuine reciprocity turn visiting students into lifelong cultural bridges.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 ví dụ về yếu tố tạo sức mạnh mềm ấn tượng nhất của Việt Nam hoặc một quốc gia bạn quan tâm.',
          en: 'Listen to the 4 lines and record one example of soft power that genuinely builds international goodwill.',
        },
      ],
      voicePromptEn: 'Effective statecraft anchors soft power in policy credibility and genuine cultural reciprocity.',
      voicePromptVi: 'Nghệ thuật đối ngoại hiệu quả đặt nền tảng sức mạnh mềm trên uy tín hành động và sự trao đổi văn hóa có đi có lại.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ngoại giao kinh tế, Cấm vận & Chuỗi cung ứng chiến lược!',
        en: 'Day 4: Economic statecraft, tariffs, and strategic autonomy!',
      },
    },
    {
      dayNumber: 4,
      slug: 'sanctions-trade-diplomacy-resilience',
      title: {
        vi: 'Ngoại giao kinh tế, Cấm vận & Chuỗi cung ứng chiến lược',
        en: 'Economic Statecraft & Supply-Chain Diplomacy',
      },
      subtitle: {
        vi: 'sanctions, strategic autonomy, tariff, interdependence',
        en: 'Analyze trade leverage without losing economic resilience',
      },
      goal: {
        vi: 'Phân tích thế giằng co giữa phụ thuộc lẫn nhau toàn cầu và nhu cầu tự chủ chiến lược trong thương mại quốc tế.',
        en: 'Analyze the tension between global interdependence and strategic autonomy in trade diplomacy.',
      },
      intro: {
        vi: 'Ngày nay thương mại, bán dẫn và năng lượng thường xuyên trở thành công cụ địa chính trị. Các quốc gia vừa muốn hưởng lợi từ toàn cầu hóa vừa phải giữ tự chủ chiến lược (strategic autonomy). Hôm nay bạn làm chủ 4 khái niệm then chốt.',
        en: 'Semiconductors, tariffs, and energy corridors now sit at the center of geopolitics. Day 4 builds C1 precision around balancing global interdependence with strategic autonomy.',
      },
      vocab: [
        {
          en: 'sanctions',
          ipa: '/ˈsæŋk.ʃənz/',
          vi: 'các biện pháp trừng phạt kinh tế hoặc tài chính nhằm gây sức ép chính trị',
          example: 'Targeted financial sanctions often trigger unexpected rerouting across global shipping lanes.',
          exampleVi: 'Các lệnh trừng phạt tài chính có mục tiêu thường kéo theo sự chuyển hướng bất ngờ trên tuyến vận tải biển toàn cầu.',
        },
        {
          en: 'strategic autonomy',
          ipa: '/strəˈtiː.dʒɪk ɔːˈtɑː.nə.mi/',
          vi: 'quyền tự chủ chiến lược (năng lực tự quyết đường lối mà không lệ thuộc vào một đối tác duy nhất)',
          example: 'Diversifying energy imports strengthens a country’s strategic autonomy during regional shocks.',
          exampleVi: 'Đa dạng hóa nguồn nhập khẩu năng lượng giúp củng cố quyền tự chủ chiến lược khi xảy ra biến động khu vực.',
        },
        {
          en: 'tariff',
          ipa: '/ˈter.ɪf/',
          vi: 'thuế quan đánh vào hàng hóa xuất nhập khẩu',
          example: 'Retaliatory tariffs rarely hurt foreign exporters without raising costs for domestic consumers.',
          exampleVi: 'Thuế quan trả đũa hiếm khi gây tổn hại cho nhà xuất khẩu nước ngoài mà không đẩy giá cho người tiêu dùng nội địa.',
        },
        {
          en: 'interdependence',
          ipa: '/ˌɪn.t̬ɚ.dɪˈpen.dəns/',
          vi: 'sự phụ thuộc lẫn nhau chặt chẽ về kinh tế, công nghệ giữa các quốc gia',
          example: 'Deep supply-chain interdependence makes sudden economic decoupling extraordinarily costly.',
          exampleVi: 'Sự phụ thuộc lẫn nhau sâu sắc trong chuỗi cung ứng khiến việc tách rời kinh tế đột ngột trở nên cực kỳ đắt đỏ.',
        },
      ],
      patterns: [
        {
          en: 'Even amidst deep [interdependence], rising [tariffs] and [sanctions] push nations to diversify partners and protect [strategic autonomy].',
          vi: 'Ngay cả giữa [sự phụ thuộc lẫn nhau] sâu sắc, [thuế quan] và [lệnh trừng phạt] gia tăng thúc đẩy các nước đa dạng hóa đối tác để giữ [tự chủ chiến lược].',
        },
      ],
      pronunciation: [
        {
          sound: 'sanctions /ˈsæŋk.ʃənz/ · autonomy /ɔːˈtɑː.nə.mi/',
          ipa: '/ˈsæŋk.ʃənz · ɔːˈtɑː.nə.mi/',
          tip: {
            vi: 'Đọc rõ cụm /ŋkʃ/ trong "sanctions" (SANGK-shuhnz); nhấn âm TAH trong "autonomy".',
            en: 'Articulate /ŋkʃ/ cleanly in "sanctions" and stress TAH in "autonomy".',
          },
          example: 'sanctions · tariff · strategic autonomy',
        },
      ],
      audioLines: [
        'For decades, trade policy assumed economic interdependence would automatically guarantee geopolitical peace.',
        'Recent shocks showed that concentrated chokepoints can quickly turn into tariff disputes or sanctions.',
        'Yet full isolation is unrealistic; nations cannot manufacture every specialized component alone.',
        'Instead, pragmatic leaders diversify suppliers to guard strategic autonomy without abandoning open trade.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh sự khác nhau giữa "tự chủ chiến lược" (diversifying) và "tách rời cô lập" (isolation).',
          en: 'Listen and explain aloud how strategic autonomy differs from complete economic isolation.',
        },
      ],
      voicePromptEn: 'Protecting strategic autonomy in an era of interdependence means diversifying supply chains rather than retreating behind blanket tariffs.',
      voicePromptVi: 'Bảo vệ tự chủ chiến lược trong kỷ nguyên phụ thuộc lẫn nhau nghĩa là đa dạng hóa chuỗi cung ứng chứ không phải thu mình sau hàng rào thuế quan.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ngoại giao khí hậu & Tài sản chung toàn cầu!',
        en: 'Day 5: Climate diplomacy, ratification, and the global commons!',
      },
    },
    {
      dayNumber: 5,
      slug: 'climate-diplomacy-global-commons',
      title: {
        vi: 'Ngoại giao khí hậu & Tài sản chung toàn cầu',
        en: 'Climate Diplomacy & Governing the Global Commons',
      },
      subtitle: {
        vi: 'global commons, ratify, binding, climate finance',
        en: 'Synthesize collective-action dilemmas across borders',
      },
      goal: {
        vi: 'Tổng hợp lập luận C1 về bảo vệ đại dương, khí quyển và cam kết tài chính khí hậu công bằng giữa các nước phát triển và đang phát triển.',
        en: 'Deliver a 1-minute C1 talk balancing binding climate treaties with fair financing for developing nations.',
      },
      intro: {
        vi: 'Khí quyển, biển cả hay quỹ đạo vệ tinh là tài sản chung toàn cầu (global commons)—nơi hành động của một nước ảnh hưởng tới tất cả. Ngày 5 giúp bạn kết nối ngoại giao đa phương với bài toán khí hậu.',
        en: 'The atmosphere and high seas belong to everyone and no one at once. Day 5 synthesizes Week 353 around governing the global commons and fair climate diplomacy.',
      },
      vocab: [
        {
          en: 'global commons',
          ipa: '/ˈɡloʊ.bəl ˈkɑː.mənz/',
          vi: 'tài sản chung toàn cầu (không gian vượt ngoài biên giới một nước như đại dương, khí quyển)',
          example: 'Protecting the global commons demands enforceable rules against deep-sea habitat destruction.',
          exampleVi: 'Bảo vệ tài sản chung toàn cầu đòi hỏi quy tắc có hiệu lực chống hủy hoại hệ sinh thái biển sâu.',
        },
        {
          en: 'ratify',
          ipa: '/ˈræt̬.ə.faɪ/',
          vi: 'phê chuẩn chính thức (quốc hội hoặc cơ quan thẩm quyền thông qua điều ước quốc tế)',
          example: 'Signing a treaty is largely symbolic until enough legislatures ratify it into domestic law.',
          exampleVi: 'Ký kết điều ước chủ yếu mang tính biểu tượng cho đến khi đủ quốc hội phê chuẩn thành luật nội địa.',
        },
        {
          en: 'binding',
          ipa: '/ˈbaɪn.dɪŋ/',
          vi: 'có tính ràng buộc pháp lý, bắt buộc tuân thủ',
          example: 'Voluntary pledges often falter unless paired with binding emissions-reporting standards.',
          exampleVi: 'Các cam kết tự nguyện thường chững lại nếu không đi kèm chuẩn báo cáo phát thải có tính ràng buộc.',
        },
        {
          en: 'climate finance',
          ipa: '/ˈklaɪ.mət ˈfaɪ.næns/',
          vi: 'tài chính khí hậu (nguồn vốn hỗ trợ chuyển đổi năng lượng và thích ứng biến đổi khí hậu)',
          example: 'Predictable climate finance empowers vulnerable delta regions to build flood-resilient infrastructure.',
          exampleVi: 'Nguồn tài chính khí hậu ổn định giúp các vùng đồng bằng dễ tổn thương xây dựng hạ tầng chống ngập.',
        },
      ],
      patterns: [
        {
          en: 'Safeguarding the [global commons] requires nations not only to [ratify] [binding] standards, but also to honor fair [climate finance] pledges.',
          vi: 'Bảo vệ [tài sản chung toàn cầu] đòi hỏi các nước không chỉ [phê chuẩn] tiêu chuẩn [có tính ràng buộc] mà còn thực hiện cam kết [tài chính khí hậu] công bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'ratify /ˈræt̬.ə.faɪ/ · global commons /ˈɡloʊ.bəl ˈkɑː.mənz/',
          ipa: '/ˈræt̬.ə.faɪ · ˈɡloʊ.bəl ˈkɑː.mənz/',
          tip: {
            vi: 'Nhấn âm đầu RAT trong "ratify" và giữ âm cuối /-faɪ/ rõ nét.',
            en: 'Stress RAT in "ratify" and finish cleanly on /-faɪ/.',
          },
          example: 'ratify · binding · global commons · climate finance',
        },
      ],
      audioLines: [
        'Climate diplomacy tests multilateralism at its hardest because pollution crosses every border instantly.',
        'High-seas fisheries and upper atmosphere health are classic global commons vulnerable to free-riding.',
        'To move beyond rhetoric, countries must ratify binding transparency rules alongside credible climate finance.',
        'Shared responsibility recognizes both historical emissions and urgent adaptation needs across developing deltas.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về lý do tài chính khí hậu công bằng quyết định thành công của các hiệp ước toàn cầu.',
          en: 'Listen and record a 1-minute talk explaining why fair climate finance underpins binding global treaties.',
        },
      ],
      voicePromptEn: 'Governing the global commons demands treaties that countries actually ratify, binding verification, and predictable climate finance.',
      voicePromptVi: 'Quản trị tài sản chung toàn cầu đòi hỏi các điều ước được phê chuẩn thực chất, kiểm chứng có tính ràng buộc và tài chính khí hậu ổn định.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phân tích địa chính trị & đàm phán trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill on diplomacy and strategic trade-offs!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week353-diplomacy-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phân tích địa chính trị & Đàm phán đa phương',
        en: 'Speed Drill: Geopolitics & Multilateral Negotiation',
      },
      subtitle: {
        vi: 'stalemate, concession, deterrence, pragmatic',
        en: 'Articulate nuanced diplomatic positions within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh, cân bằng và mang tính xây dựng trước các câu hỏi hóc búa về bế tắc đàm phán và nhượng bộ ngoại giao.',
        en: 'Respond calmly and diplomatically within 8 seconds to negotiation stalemates and trade tensions.',
      },
      intro: {
        vi: 'Trên bàn đàm phán quốc tế, ngôn từ vừa phải giữ vững nguyên tắc vừa chừa lối mở cho đối thoại. Hoàn thành 3 câu Speed Drill Tuần 353 trong 8 giây mỗi câu!',
        en: 'International diplomacy demands firm principles paired with flexible pathways forward. Tackle Week 353’s Speed Drill in 8 crisp seconds per prompt!',
      },
      vocab: [
        {
          en: 'stalemate',
          ipa: '/ˈsteɪl.meɪt/',
          vi: 'thế bế tắc giằng co (không bên nào tiến lên hay nhượng bộ được)',
          example: 'Creative sequencing helped negotiators break a three-year stalemate over fishery quotas.',
          exampleVi: 'Cách sắp xếp lộ trình linh hoạt đã giúp các nhà đàm phán phá vỡ thế bế tắc ba năm về hạn ngạch thủy sản.',
        },
        {
          en: 'concession',
          ipa: '/kənˈseʃ.ən/',
          vi: 'sự nhượng bộ có tính toán để đạt được thỏa thuận chung',
          example: 'Mutual concessions on transition timelines unlocked the stalled regional tariff deal.',
          exampleVi: 'Những nhượng bộ tương xứng về lộ trình chuyển đổi đã khai thông thỏa thuận thuế quan khu vực bị đình trệ.',
        },
        {
          en: 'deterrence',
          ipa: '/dɪˈtɜːr.əns/',
          vi: 'sự răn đe (ngăn chặn hành vi gây hấn bằng năng lực phòng thủ và hậu quả rõ ràng)',
          example: 'Credible deterrence works best when paired with open diplomatic channels to avoid miscalculation.',
          exampleVi: 'Răn đe đáng tin cậy hiệu quả nhất khi đi kèm kênh đối thoại mở nhằm tránh tính toán sai lầm.',
        },
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực dụng, thực tế (ưu tiên giải pháp khả thi hơn giáo điều cứng nhắc)',
          example: 'A pragmatic foreign policy focuses on shared prosperity rather than ideological slogans.',
          exampleVi: 'Chính sách đối ngoại thực tế đặt trọng tâm vào thịnh vượng chung thay vì khẩu hiệu giáo điều.',
        },
      ],
      patterns: [
        {
          en: 'To break a diplomatic [stalemate], [pragmatic] envoys pair credible [deterrence] with calibrated, reciprocal [concessions].',
          vi: 'Để phá vỡ [thế bế tắc] ngoại giao, các đặc phái viên [thực tế] kết hợp [răn đe] đáng tin với những [nhượng bộ] có tính toán và tương xứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'stalemate /ˈsteɪl.meɪt/ · concession /kənˈseʃ.ən/',
          ipa: '/ˈsteɪl.meɪt · kənˈseʃ.ən/',
          tip: {
            vi: 'Giữ nguyên âm đôi /eɪ/ rõ trong cả hai âm tiết của "stalemate"; nhấn SESH trong "concession".',
            en: 'Keep crisp /eɪ/ vowels in "stalemate" and stress SESH in "concession".',
          },
          example: 'stalemate · concession · deterrence · pragmatic',
        },
      ],
      audioLines: [
        'Good diplomats avoid emotional rhetoric even when negotiations hit a stubborn stalemate.',
        'Instead, they look for pragmatic concessions that preserve each side’s core sovereignty.',
        'Pairing firm deterrence with quiet backchannels keeps rivals from misreading intentions.',
        'Respond within eight seconds with measured, balanced C1 phrasing.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill Tuần 353 trong 8 giây/câu với giọng điềm tĩnh, chuẩn mực ngoại giao.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each using calm diplomatic tone.',
        },
      ],
      voicePromptEn: 'Pragmatic statecraft breaks a stalemate by pairing clear deterrence with face-saving, reciprocal concessions.',
      voicePromptVi: 'Nghệ thuật đối ngoại thực tế phá vỡ bế tắc bằng cách kết hợp răn đe rõ ràng với các nhượng bộ tương xứng giữ thể diện cho hai bên.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán Tuyên bố chung tại Hội nghị Đa phương!',
        en: 'Day 7: Role-play drafting a joint summit communiqué!',
      },
      speedDrill: [
        {
          id: 'w353-sd1',
          promptEn: 'Official talks between two maritime neighbors have stalled under media pressure. What diplomatic step helps?',
          promptVi: 'Đàm phán chính thức giữa hai nước láng giềng hàng hải bế tắc dưới áp lực truyền thông. Bước ngoại giao nào giúp ích?',
          sampleAnswerEn: 'Open quiet Track-Two mediation through trusted envoys so both sides can test de-escalation options without losing face.',
          sampleAnswerVi: 'Mở đối thoại trung gian kênh hai qua các đặc phái viên uy tín để hai bên thử phương án hạ nhiệt mà không mất thể diện.',
          targetSeconds: 8,
        },
        {
          id: 'w353-sd2',
          promptEn: 'A small economy worries that rising great-power tariffs will crush its exports. What strategy protects it?',
          promptVi: 'Một nền kinh tế nhỏ lo ngại thuế quan giữa các nước lớn sẽ bóp nghẹt xuất khẩu. Chiến lược nào bảo vệ họ?',
          sampleAnswerEn: 'Diversify trade partners for strategic autonomy while defending rules-based multilateralism with regional coalitions.',
          sampleAnswerVi: 'Đa dạng hóa đối tác để giữ tự chủ chiến lược, đồng thời cùng liên minh khu vực bảo vệ chủ nghĩa đa phương dựa trên luật lệ.',
          targetSeconds: 8,
        },
        {
          id: 'w353-sd3',
          promptEn: 'Why did a widely celebrated climate agreement fail to curb emissions five years after signing?',
          promptVi: 'Vì sao một hiệp ước khí hậu được ca ngợi rầm rộ vẫn không giảm được phát thải sau năm năm ký kết?',
          sampleAnswerEn: 'Too few parliaments moved to ratify binding verification rules, and wealthy donors fell short on climate finance.',
          sampleAnswerVi: 'Quá ít quốc hội phê chuẩn quy tắc kiểm chứng có tính ràng buộc, và các nước giàu chưa thực hiện đủ cam kết tài chính khí hậu.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week353-summit-drafting-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán Tuyên bố chung tại Diễn đàn Đa phương',
        en: 'Role-Play: Drafting a Joint Summit Communiqué',
      },
      subtitle: {
        vi: 'communiqué, preamble, coalition, ratification',
        en: '6-turn diplomatic drafting session with Ambassador Vance',
      },
      goal: {
        vi: 'Thương lượng ngôn từ Tuyên bố chung khéo léo, giữ vững nguyên tắc chủ quyền nhưng vẫn tạo đồng thuận với Đại sứ Vance.',
        en: 'Negotiate balanced communiqué wording with Ambassador Vance using diplomatic C1 register.',
      },
      intro: {
        vi: 'Tại phòng soạn thảo trước giờ bế mạc hội nghị thượng đỉnh, bạn và Đại sứ Vance đang chốt những dòng cuối của Tuyên bố chung về an ninh hàng hải và khí hậu. Hãy dùng ngôn ngữ ngoại giao mềm mỏng mà kiên định!',
        en: 'Inside the summit drafting room with Ambassador Vance, you must finalize joint communiqué language on maritime rules and climate finance. Balance firmness with diplomatic tact!',
      },
      vocab: [
        {
          en: 'communiqué',
          ipa: '/kəˌmjuː.nəˈkeɪ/',
          vi: 'thông cáo chung, tuyên bố chính thức sau hội nghị cấp cao',
          example: 'Negotiators worked past midnight to refine two disputed paragraphs in the joint communiqué.',
          exampleVi: 'Các nhà đàm phán làm việc qua nửa đêm để trau chuốt hai đoạn còn tranh cãi trong thông cáo chung.',
        },
        {
          en: 'preamble',
          ipa: '/ˈpriː.æm.bəl/',
          vi: 'lời mở đầu của hiệp ước hoặc văn kiện nêu tinh thần và nguyên tắc chung',
          example: 'The preamble reaffirmed every signatory’s commitment to peaceful dispute settlement.',
          exampleVi: 'Lời mở đầu khẳng định lại cam kết của mọi bên ký kết đối với giải quyết tranh chấp hòa bình.',
        },
        {
          en: 'coalition',
          ipa: '/ˌkoʊ.əˈlɪʃ.ən/',
          vi: 'liên minh hợp tác giữa các quốc gia hoặc nhóm có mục tiêu chung',
          example: 'A broad coastal coalition backed binding standards against illegal, unreported fishing.',
          exampleVi: 'Một liên minh rộng lớn các nước ven biển đã ủng hộ tiêu chuẩn ràng buộc chống đánh bắt bất hợp pháp.',
        },
        {
          en: 'ratification',
          ipa: '/ˌræt̬.ə.fəˈkeɪ.ʃən/',
          vi: 'tiến trình phê chuẩn chính thức để điều ước có hiệu lực pháp lý',
          example: 'Clear transition funding accelerated domestic ratification across twelve partner parliaments.',
          exampleVi: 'Nguồn tài trợ chuyển đổi rõ ràng đã đẩy nhanh tiến trình phê chuẩn trong nước tại mười hai quốc hội đối tác.',
        },
      ],
      patterns: [
        {
          en: 'If the [preamble] anchors our shared principles, the [coalition] can endorse the [communiqué] and clear a smoother path to [ratification].',
          vi: 'Nếu [lời mở đầu] neo giữ vững các nguyên tắc chung, [liên minh] có thể thông qua [thông cáo chung] và mở đường thuận lợi hơn cho [tiến trình phê chuẩn].',
        },
      ],
      pronunciation: [
        {
          sound: 'communiqué /kəˌmjuː.nəˈkeɪ/ · coalition /ˌkoʊ.əˈlɪʃ.ən/',
          ipa: '/kəˌmjuː.nəˈkeɪ · ˌkoʊ.əˈlɪʃ.ən/',
          tip: {
            vi: 'Đọc "communiqué" kết thúc bằng âm /keɪ/ nhấn mạnh (kuh-MYOO-nuh-KAY); nhấn LISH trong "coalition".',
            en: 'End "communiqué" with a stressed /keɪ/ (kuh-MYOO-nuh-KAY) and stress LISH in "coalition".',
          },
          example: 'communiqué · preamble · coalition · ratification',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Ambassador Vance',
          text: 'Our delegations remain deadlocked on paragraph four of the joint communiqué.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'To break the stalemate, what if we affirm sovereignty in the preamble while keeping technical measures pragmatic?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Ambassador Vance',
          text: 'That helps, though several partners worry that binding climate targets lack clear financing.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Linking verification timelines to predictable climate finance will bring the entire coalition on board.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Ambassador Vance',
          text: 'Agreed—that mutual concession preserves diplomatic leverage and avoids unilateral tariffs.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s lock in that balanced text so every capital can move swiftly toward ratification.',
        },
      ],
      missionSteps: [
        {
          vi: 'Đóng vai đủ 6 lượt thương lượng cùng Đại sứ Vance và ghi âm bản tóm tắt 1 phút về nghệ thuật tạo đồng thuận đa phương.',
          en: 'Complete all 6 drafting turns with Ambassador Vance and record a 1-minute summary on multilateral consensus.',
        },
      ],
      voicePromptEn: 'A balanced communiqué anchors sovereignty in the preamble while pairing binding goals with climate finance for smooth ratification.',
      voicePromptVi: 'Một thông cáo chung cân bằng neo giữ chủ quyền ở lời mở đầu, đồng thời gắn mục tiêu ràng buộc với tài chính khí hậu để phê chuẩn thuận lợi.',
      nextDayTeaser: {
        vi: 'Tuần 354: Hợp tác ASEAN & Vị thế Việt Nam trong khu vực!',
        en: 'Week 354: ASEAN Cooperation & Regional Integration!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phòng soạn thảo Thông cáo chung cùng Đại sứ Vance: tìm điểm cân bằng giữa chủ quyền, đồng thuận đa phương và tài chính khí hậu.',
          en: 'Summit drafting room with Ambassador Vance: bridging sovereignty, trade, and climate finance into a final communiqué.',
        },
        partnerName: 'Ambassador Vance',
        learnerRole: 'Trưởng đoàn Đàm phán (Senior Envoy)',
        lines: [
          {
            speaker: 'partner',
            en: 'We have two hours before the closing plenary, and paragraph four of the communiqué is still at a stalemate over maritime rules.',
            vi: 'Chỉ còn hai tiếng trước phiên bế mạc mà đoạn bốn của thông cáo chung vẫn bế tắc về quy tắc hàng hải.',
          },
          {
            speaker: 'learner',
            en: 'To break the stalemate pragmatically, let’s reaffirm coastal sovereignty in the preamble while framing navigation safety under multilateralism.',
            vi: 'Để tháo gỡ bế tắc một cách thực tế, hãy tái khẳng định chủ quyền quốc gia ven biển trong lời mở đầu đồng thời đặt an toàn hàng hải trong khung đa phương.',
            hint: {
              vi: 'Dùng "stalemate", "sovereignty", "preamble" và "multilateralism".',
              en: 'Use "stalemate", "sovereignty", "preamble", and "multilateralism".',
            },
          },
          {
            speaker: 'partner',
            en: 'Constructive bridge. Yet developing members of our coalition still resist binding emissions language without funding guarantees.',
            vi: 'Cầu nối xây dựng đấy. Nhưng các thành viên đang phát triển trong liên minh vẫn ngại ngôn từ ràng buộc phát thải nếu thiếu bảo đảm tài chính.',
          },
          {
            speaker: 'learner',
            en: 'A fair concession is pairing binding reporting milestones directly with predictable climate finance so no country shoulders the transition alone.',
            vi: 'Nhượng bộ công bằng là gắn các mốc báo cáo có tính ràng buộc trực tiếp với nguồn tài chính khí hậu ổn định để không nước nào phải gánh chuyển đổi một mình.',
            hint: {
              vi: 'Nhắc tới "concession", "binding" và "climate finance".',
              en: 'Include "concession", "binding", and "climate finance".',
            },
          },
          {
            speaker: 'partner',
            en: 'That addresses reciprocity nicely—and keeps trade ministries from resorting to retaliatory tariffs.',
            vi: 'Điều đó bảo đảm nguyên tắc có đi có lại rất khéo—và ngăn các bộ thương mại quay sang dùng thuế quan trả đũa.',
          },
          {
            speaker: 'learner',
            en: 'Exactly—with consensus secured across the coalition, our capitals can advance swiftly toward domestic ratification.',
            vi: 'Chính xác—khi đồng thuận được bảo đảm trong toàn liên minh, các thủ đô có thể tiến nhanh sang bước phê chuẩn trong nước.',
            hint: {
              vi: 'Dùng "consensus", "coalition" và "ratification".',
              en: 'Wrap up with "consensus", "coalition", and "ratification".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_354 = buildWeekLessons({
  weekNumber: 354,
  level: 'Level B2→C1',
  weekTitleVi: 'Hợp tác ASEAN & Vị thế Việt Nam trong khu vực',
  weekTitleEn: 'ASEAN Cooperation & Regional Integration',
  days: [
    {
      dayNumber: 1,
      slug: 'asean-centrality-consensus-way',
      title: {
        vi: 'Vai trò trung tâm của ASEAN & Phương thức đồng thuận',
        en: 'ASEAN Centrality & the Consensus Framework',
      },
      subtitle: {
        vi: 'centrality, regional integration, non-interference, cohesion',
        en: 'Explain how ASEAN convenes major powers around shared stability',
      },
      goal: {
        vi: 'Phân tích bản chất "vai trò trung tâm của ASEAN" (ASEAN centrality) cùng ưu điểm và thách thức của cơ chế đồng thuận ở trình độ C1.',
        en: 'Analyze both the strengths and limits of ASEAN centrality and consensus-based regionalism at C1 level.',
      },
      intro: {
        vi: 'Hơn nửa thế kỷ qua, ASEAN giữ được vai trò cầu nối hiếm có giữa các cường quốc tại Đông Nam Á. Tuần 354 đưa bạn đi sâu vào ngôn ngữ C1 về hội nhập khu vực và vị thế của Việt Nam trong khối.',
        en: 'For over five decades, ASEAN has served as Southeast Asia’s indispensable diplomatic convener. Week 354 equips you to discuss regional integration and Vietnam’s standing with C1 depth.',
      },
      vocab: [
        {
          en: 'centrality',
          ipa: '/senˈtræl.ə.t̬i/',
          vi: 'vai trò trung tâm điều phối (vị trí hạt nhân kết nối đối thoại khu vực)',
          example: 'Maintaining ASEAN centrality ensures major powers engage Southeast Asia through shared forums.',
          exampleVi: 'Duy trì vai trò trung tâm của ASEAN bảo đảm các cường quốc tiếp xúc Đông Nam Á qua diễn đàn chung.',
        },
        {
          en: 'regional integration',
          ipa: '/ˈriː.dʒən.əl ˌɪn.t̬əˈɡreɪ.ʃən/',
          vi: 'hội nhập khu vực (liên kết chặt chẽ kinh tế, hạ tầng và thể chế giữa các nước láng giềng)',
          example: 'Deeper regional integration lowers shipping costs between Ho Chi Minh City, Bangkok, and Singapore.',
          exampleVi: 'Hội nhập khu vực sâu rộng hơn giúp giảm chi phí vận tải giữa TP.HCM, Bangkok và Singapore.',
        },
        {
          en: 'non-interference',
          ipa: '/ˌnɑːn.ɪn.t̬ɚˈfɪr.əns/',
          vi: 'nguyên tắc không can thiệp công việc nội bộ của nhau',
          example: 'While non-interference built early trust, critics debate how to address cross-border crises faster.',
          exampleVi: 'Dù nguyên tắc không can thiệp từng tạo lòng tin ban đầu, giới quan sát vẫn tranh luận cách xử lý khủng hoảng xuyên biên giới nhanh hơn.',
        },
        {
          en: 'cohesion',
          ipa: '/koʊˈhiː.ʒən/',
          vi: 'sự gắn kết, đoàn kết thống nhất nội khối',
          example: 'Internal cohesion determines whether the ten-member bloc speaks credibly on maritime security.',
          exampleVi: 'Sự gắn kết nội khối quyết định liệu khối mười nước có tiếng nói đáng tin cậy về an ninh hàng hải hay không.',
        },
      ],
      patterns: [
        {
          en: 'Preserving ASEAN [centrality] depends on internal [cohesion] and practical [regional integration]—even while balancing traditional [non-interference].',
          vi: 'Giữ vững [vai trò trung tâm] của ASEAN phụ thuộc vào [sự gắn kết] nội khối và [hội nhập khu vực] thực chất—ngay cả khi phải cân bằng với nguyên tắc [không can thiệp].',
        },
      ],
      pronunciation: [
        {
          sound: 'centrality /senˈtræl.ə.t̬i/ · cohesion /koʊˈhiː.ʒən/',
          ipa: '/senˈtræl.ə.t̬i · koʊˈhiː.ʒən/',
          tip: {
            vi: 'Nhấn TRAL trong "centrality"; âm "-sion" trong "cohesion" đọc là /ʒ/ (giống "vision").',
            en: 'Stress TRAL in "centrality" and pronounce "-sion" in "cohesion" with /ʒ/ like "vision".',
          },
          example: 'centrality · cohesion · regional integration',
        },
      ],
      audioLines: [
        'Southeast Asia sits at the crossroads of global maritime trade, attracting intense geopolitical interest.',
        'ASEAN centrality means the region itself sets the agenda for inclusive dialogue rather than becoming an arena.',
        'Historical norms of non-interference helped diverse neighbors join together without fearing domination.',
        'Yet lasting cohesion today demands faster regional integration on shared economic and security shocks.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 lợi thế cùng 1 thách thức của cơ chế đồng thuận ASEAN bằng tiếng Anh.',
          en: 'Listen to the 4 lines and voice one strength alongside one challenge of ASEAN’s consensus model.',
        },
      ],
      voicePromptEn: 'ASEAN centrality endures only when member states strengthen internal cohesion and practical regional integration.',
      voicePromptVi: 'Vai trò trung tâm của ASEAN chỉ bền vững khi các nước thành viên củng cố sự gắn kết nội khối và hội nhập khu vực thực chất.',
      nextDayTeaser: {
        vi: 'Ngày 2: Chuỗi cung ứng ASEAN & Hợp tác kinh tế RCEP (Listening Quiz)!',
        en: 'Day 2: Regional supply chains, trade facilitation, and Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'rcep-intra-asean-supply-chains',
      title: {
        vi: 'Chuỗi cung ứng khu vực & Hợp tác kinh tế ASEAN',
        en: 'Regional Supply Chains & Economic Integration',
      },
      subtitle: {
        vi: 'supply chain, harmonize, cross-border, trade facilitation',
        en: 'Listen to how harmonized customs unlock intra-ASEAN manufacturing',
      },
      goal: {
        vi: 'Nghe hiểu cách hài hòa hóa tiêu chuẩn hải quan thúc đẩy chuỗi cung ứng nội khối và hoàn thành 3 câu Listening Quiz.',
        en: 'Understand how customs harmonization accelerates intra-ASEAN trade and pass a 3-item C1 listening check.',
      },
      intro: {
        vi: 'Các hiệp định như ATIGA hay RCEP giúp giảm thuế suất, nhưng rào cản phi thuế quan và quy tắc xuất xứ khác biệt vẫn có thể làm chậm dòng hàng. Ngày 2 phân tích động lực chuỗi cung ứng khu vực.',
        en: 'Trade pacts lower headline tariffs, yet fragmented customs checks can still stall factories. Day 2 focuses on listening precision around ASEAN supply-chain integration.',
      },
      vocab: [
        {
          en: 'supply chain',
          ipa: '/səˈplaɪ tʃeɪn/',
          vi: 'chuỗi cung ứng (mạng lưới sản xuất, linh kiện và vận chuyển xuyên quốc gia)',
          example: 'Electronics manufacturers increasingly split supply chains across Vietnam, Malaysia, and Thailand.',
          exampleVi: 'Các hãng điện tử ngày càng phân bổ chuỗi cung ứng trải rộng qua Việt Nam, Malaysia và Thái Lan.',
        },
        {
          en: 'harmonize',
          ipa: '/ˈhɑːr.mə.naɪz/',
          vi: 'hài hòa hóa, đồng bộ hóa tiêu chuẩn và quy định giữa nhiều quốc gia',
          example: 'Efforts to harmonize food-safety inspections cut border delays for fresh agricultural exports.',
          exampleVi: 'Nỗ lực hài hòa hóa kiểm dịch an toàn thực phẩm giúp rút ngắn thời gian thông quan nông sản tươi.',
        },
        {
          en: 'cross-border',
          ipa: '/ˌkrɔːsˈbɔːr.dɚ/',
          vi: 'xuyên biên giới (vượt qua ranh giới giữa hai hay nhiều quốc gia)',
          example: 'Seamless cross-border logistics lower inventory costs for mid-sized textile suppliers.',
          exampleVi: 'Vận tải xuyên biên giới thông suốt giúp giảm chi phí tồn kho cho các nhà cung ứng dệt may cỡ vừa.',
        },
        {
          en: 'trade facilitation',
          ipa: '/treɪd fəˌsɪl.əˈteɪ.ʃən/',
          vi: 'tạo thuận lợi thương mại (đơn giản hóa thủ tục, giấy tờ xuất nhập khẩu)',
          example: 'Electronic certificates of origin are a cornerstone of modern ASEAN trade facilitation.',
          exampleVi: 'Giấy chứng nhận xuất xứ điện tử là trụ cột của công tác tạo thuận lợi thương mại hiện đại tại ASEAN.',
        },
      ],
      patterns: [
        {
          en: 'When member states [harmonize] customs rules, [trade facilitation] accelerates [cross-border] flows across the regional [supply chain].',
          vi: 'Khi các nước thành viên [hài hòa hóa] quy định hải quan, [việc tạo thuận lợi thương mại] sẽ thúc đẩy dòng chảy [xuyên biên giới] trên toàn [chuỗi cung ứng] khu vực.',
        },
      ],
      pronunciation: [
        {
          sound: 'harmonize /ˈhɑːr.mə.naɪz/ · facilitation /fəˌsɪl.əˈteɪ.ʃən/',
          ipa: '/ˈhɑːr.mə.naɪz · fəˌsɪl.əˈteɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu HAR trong "harmonize" và âm TAY trong "facilitation".',
            en: 'Stress HAR in "harmonize" and TAY in "facilitation".',
          },
          example: 'harmonize · trade facilitation · cross-border',
        },
      ],
      audioLines: [
        'A single smartphone assembled in northern Vietnam often relies on sensors and chips from three ASEAN neighbors.',
        'Cutting tariffs helps, yet inconsistent customs paperwork can still stall trucks at land checkpoints.',
        'Through the ASEAN Single Window, countries harmonize digital certificates to speed trade facilitation.',
        'Smoother cross-border logistics turn ten separate markets into one competitive regional supply chain.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio về chuỗi cung ứng ASEAN, làm 3 câu Listening Quiz và tóm tắt thành tiếng lợi ích của một cửa hải quan điện tử.',
          en: 'Listen to the ASEAN supply-chain clip, complete the 3-item quiz, and summarize the Single Window benefit aloud.',
        },
      ],
      voicePromptEn: 'Harmonizing digital customs rules strengthens trade facilitation and makes cross-border ASEAN supply chains far more resilient.',
      voicePromptVi: 'Hài hòa hóa quy định hải quan số giúp tăng cường tạo thuận lợi thương mại và làm chuỗi cung ứng xuyên biên giới ASEAN vững vàng hơn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Hợp tác Tiểu vùng Mê Kông & An ninh nguồn nước xuyên biên giới!',
        en: 'Day 3: Mekong subregion and transboundary water stewardship!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phân tích về hội nhập kinh tế ASEAN và chọn đáp án đúng.',
          en: 'Listen carefully to the ASEAN trade passage and select the right answer.',
        },
        items: [
          {
            id: 'w354-d2-q1',
            audioText: 'A single smartphone assembled in northern Vietnam often relies on sensors and chips from three ASEAN neighbors.',
            question: {
              vi: 'Ví dụ về chiếc điện thoại lắp ráp tại miền Bắc Việt Nam minh họa điều gì?',
              en: 'What does the smartphone assembly example illustrate?',
            },
            options: [
              'Production components move across multiple interconnected ASEAN economies',
              'Vietnam imports zero electronic parts from neighbors',
              'Smartphones are cheaper to ship by air than by sea',
              'Regional tariffs on electronics have doubled recently',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Một sản phẩm công nghệ thường kết hợp linh kiện từ nhiều nền kinh tế ASEAN nối liền trong chuỗi cung ứng.',
              en: 'Finished electronics rely on components sourced across multiple ASEAN neighbors.',
            },
          },
          {
            id: 'w354-d2-q2',
            audioText: 'Cutting tariffs helps, yet inconsistent customs paperwork can still stall trucks at land checkpoints.',
            question: {
              vi: 'Dù thuế suất đã giảm, nguyên nhân nào vẫn có thể làm chậm xe hàng ở cửa khẩu?',
              en: 'Even after tariff cuts, what can still delay trucks at land borders?',
            },
            options: [
              'Lack of smartphone demand in Southeast Asia',
              'Inconsistent customs paperwork across checkpoints',
              'Excessive investment in automated warehouses',
              'Unified digital origin certificates',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thủ tục giấy tờ hải quan thiếu đồng bộ giữa các nước vẫn gây ùn ứ tại cửa khẩu đường bộ.',
              en: 'Inconsistent customs paperwork still stalls trucks at land checkpoints.',
            },
          },
          {
            id: 'w354-d2-q3',
            audioText: 'Through the ASEAN Single Window, countries harmonize digital certificates to speed trade facilitation.',
            question: {
              vi: 'Cơ chế Một cửa ASEAN (ASEAN Single Window) đạt được kết quả gì?',
              en: 'What does the ASEAN Single Window accomplish?',
            },
            options: [
              'It replaces regional trade pacts with bilateral bans',
              'It harmonizes digital certificates to speed up trade facilitation',
              'It requires physical inspection of every parcel',
              'It restricts agricultural exports to domestic markets',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cơ chế này giúp hài hòa hóa chứng từ điện tử để đẩy nhanh tiến độ thông quan và tạo thuận lợi thương mại.',
              en: 'It harmonizes digital certificates to accelerate trade facilitation.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'mekong-subregion-transboundary-resilience',
      title: {
        vi: 'Hợp tác Tiểu vùng Mê Kông & An ninh nguồn nước',
        en: 'Mekong Subregion & Transboundary Resource Governance',
      },
      subtitle: {
        vi: 'transboundary, hydrological, downstream, stewardship',
        en: 'Discuss river-basin data sharing and Mekong Delta resilience',
      },
      goal: {
        vi: 'Trình bày bằng tiếng Anh C1 tầm quan trọng của việc chia sẻ dữ liệu thủy văn và quản trị bền vững lưu vực sông Mê Kông.',
        en: 'Articulate why transparent hydrological data sharing and joint stewardship protect the Mekong Delta.',
      },
      intro: {
        vi: 'Sông Mê Kông nuôi sống hàng chục triệu người qua nhiều quốc gia, đặc biệt là vùng Đồng bằng sông Cửu Long ở hạ lưu. Bảo vệ dòng sông đòi hỏi chia sẻ dữ liệu minh bạch và quản trị xuyên biên giới. Hôm nay ta học 4 từ khóa cốt lõi.',
        en: 'The Mekong River sustains tens of millions across borders, culminating in Vietnam’s fertile delta downstream. Day 3 builds C1 fluency around transboundary water governance and shared stewardship.',
      },
      vocab: [
        {
          en: 'transboundary',
          ipa: '/ˌtrænzˈbaʊn.dɚ.i/',
          vi: 'xuyên biên giới (vượt qua ranh giới lãnh thổ giữa nhiều quốc gia)',
          example: 'Effective transboundary basin governance requires real-time reservoir disclosure from upstream operators.',
          exampleVi: 'Quản trị lưu vực xuyên biên giới hiệu quả đòi hỏi công bố vận hành hồ chứa theo thời gian thực từ thượng nguồn.',
        },
        {
          en: 'hydrological',
          ipa: '/ˌhaɪ.drəˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc về thủy văn (dòng chảy, mực nước, phù sa và mùa lũ)',
          example: 'Year-round hydrological data helps delta farmers adjust rice planting ahead of saltwater intrusion.',
          exampleVi: 'Dữ liệu thủy văn quanh năm giúp nông dân đồng bằng điều chỉnh lịch gieo sạ trước khi xâm nhập mặn xảy ra.',
        },
        {
          en: 'downstream',
          ipa: '/ˌdaʊnˈstriːm/',
          vi: 'vùng hạ lưu (nơi dòng sông chảy về cuối trước khi ra biển)',
          example: 'Upstream hydropower schedules carry immediate ecological consequences for downstream wetlands.',
          exampleVi: 'Lịch xả nước thủy điện ở thượng nguồn mang lại hệ quả sinh thái trực tiếp cho vùng ngập nước hạ lưu.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'trách nhiệm gìn giữ, quản lý bền vững tài nguyên chung cho thế hệ sau',
          example: 'Collaborative river stewardship protects sediment flow and fisheries across six Mekong nations.',
          exampleVi: 'Trách nhiệm quản lý chung dòng sông giúp bảo vệ dòng phù sa và nguồn lợi thủy sản qua sáu nước Mê Kông.',
        },
      ],
      patterns: [
        {
          en: 'Responsible [transboundary] [stewardship] depends on timely [hydrological] alerts so [downstream] deltas can adapt before shocks hit.',
          vi: 'Trách nhiệm [quản lý bền vững] [xuyên biên giới] phụ thuộc vào cảnh báo [thủy văn] kịp thời để vùng đồng bằng [hạ lưu] thích ứng trước khi cú sốc ập tới.',
        },
      ],
      pronunciation: [
        {
          sound: 'transboundary /ˌtrænzˈbaʊn.dɚ.i/ · hydrological /ˌhaɪ.drəˈlɑː.dʒɪ.kəl/',
          ipa: '/ˌtrænzˈbaʊn.dɚ.i · ˌhaɪ.drəˈlɑː.dʒɪ.kəl/',
          tip: {
            vi: 'Nhấn BOUN trong "transboundary" và LAH trong "hydrological" (hy-druh-LAH-ji-kuhl).',
            en: 'Stress BOUN in "transboundary" and LAH in "hydrological".',
          },
          example: 'transboundary · hydrological · downstream · stewardship',
        },
      ],
      audioLines: [
        'A river basin ignores political borders; sediment loss upstream reshapes livelihoods thousands of kilometers downstream.',
        'In the Mekong subregion, shifting rainfall and dam operations test delta food security every dry season.',
        'Open hydrological data exchange gives coastal provinces precious weeks to manage salinity and irrigation.',
        'Long-term transboundary stewardship treats shared water not as zero-sum leverage, but as mutual survival.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 đoạn ngắn giải thích vì sao dữ liệu thủy văn minh bạch mang lại lợi ích cho cả thượng nguồn và hạ lưu.',
          en: 'Listen and record a short explanation of why open hydrological data benefits both upstream and downstream communities.',
        },
      ],
      voicePromptEn: 'Sharing timely hydrological data turns transboundary river management from tension into joint stewardship for downstream deltas.',
      voicePromptVi: 'Chia sẻ kịp thời dữ liệu thủy văn giúp chuyển hóa quản lý dòng sông xuyên biên giới từ căng thẳng sang trách nhiệm chung bảo vệ vùng hạ lưu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kinh tế số ASEAN & Kết nối thanh toán xuyên biên giới!',
        en: 'Day 4: ASEAN Digital Economy Framework & fintech links!',
      },
    },
    {
      dayNumber: 4,
      slug: 'asean-digital-economy-fintech-links',
      title: {
        vi: 'Kinh tế số ASEAN & Kết nối thanh toán xuyên biên giới',
        en: 'ASEAN Digital Economy & Cross-Border Connectivity',
      },
      subtitle: {
        vi: 'interoperable, fintech, e-commerce, regulatory alignment',
        en: 'Discuss QR payment links and digital trade governance',
      },
      goal: {
        vi: 'Mô tả lợi ích và thách thức pháp lý khi liên kết mã QR thanh toán và thương mại điện tử giữa các nước Đông Nam Á.',
        en: 'Discuss how cross-border QR payments and digital trade agreements empower regional SMEs.',
      },
      intro: {
        vi: 'Du khách Việt Nam sang Thái Lan hay Campuchia ngày nay có thể quét mã QR thanh toán bằng tài khoản nội địa chỉ trong vài giây. Đằng sau sự tiện lợi đó là sự phối hợp pháp lý tinh vi trong ASEAN. Hôm nay ta luyện 4 thuật ngữ kinh tế số khu vực.',
        en: 'Travelers across Southeast Asia can now scan local QR codes abroad using home banking apps. Behind that seamless tap sits intricate regional regulatory alignment. Day 4 covers ASEAN digital connectivity.',
      },
      vocab: [
        {
          en: 'interoperable',
          ipa: '/ˌɪn.t̬ɚˈɑː.pɚ.ə.bəl/',
          vi: 'có thể kết nối và vận hành tương thích trực tiếp với nhau',
          example: 'Interoperable QR payment networks let tourists pay street vendors in local currency without steep card fees.',
          exampleVi: 'Mạng lưới thanh toán QR tương thích cho phép du khách trả tiền bằng nội tệ mà không chịu phí thẻ đắt đỏ.',
        },
        {
          en: 'fintech',
          ipa: '/ˈfɪn.tek/',
          vi: 'công nghệ tài chính (ứng dụng phần mềm hiện đại hóa dịch vụ ngân hàng và thanh toán)',
          example: 'Regional fintech partnerships help micro-merchants build verifiable credit histories online.',
          exampleVi: 'Các hợp tác công nghệ tài chính khu vực giúp tiểu thương xây dựng lịch sử tín dụng đáng tin cậy trên mạng.',
        },
        {
          en: 'e-commerce',
          ipa: '/ˈiːˌkɑː.mɜːrs/',
          vi: 'thương mại điện tử',
          example: 'Clear consumer-refund standards boost cross-border e-commerce confidence for first-time buyers.',
          exampleVi: 'Tiêu chuẩn hoàn tiền rõ ràng giúp tăng niềm tin mua sắm thương mại điện tử xuyên biên giới.',
        },
        {
          en: 'regulatory alignment',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i əˈlaɪn.mənt/',
          vi: 'sự tương thích, xích lại gần nhau về khung pháp lý giữa các quốc gia',
          example: 'Greater regulatory alignment on cybersecurity helps startups scale across ASEAN without ten separate audits.',
          exampleVi: 'Sự tương thích pháp lý cao hơn về an ninh mạng giúp startup mở rộng khắp ASEAN mà không phải kiểm định rời rạc mười lần.',
        },
      ],
      patterns: [
        {
          en: 'With stronger [regulatory alignment], [interoperable] [fintech] rails can unlock inclusive [e-commerce] for millions of regional small businesses.',
          vi: 'Với [sự tương thích pháp lý] cao hơn, hạ tầng [công nghệ tài chính] [tương thích liên thông] sẽ mở khóa [thương mại điện tử] bao trùm cho hàng triệu doanh nghiệp nhỏ khu vực.',
        },
      ],
      pronunciation: [
        {
          sound: 'interoperable /ˌɪn.t̬ɚˈɑː.pɚ.ə.bəl/ · alignment /əˈlaɪn.mənt/',
          ipa: '/ˌɪn.t̬ɚˈɑː.pɚ.ə.bəl · əˈlaɪn.mənt/',
          tip: {
            vi: 'Trong "alignment", chữ "g" câm hoàn toàn: uh-LINE-muhnt.',
            en: 'Keep the "g" silent in "alignment": uh-LINE-muhnt.',
          },
          example: 'interoperable · alignment · fintech · e-commerce',
        },
      ],
      audioLines: [
        'Southeast Asia boasts one of the fastest-growing mobile internet populations in the world.',
        'Yet small artisans once struggled to sell abroad when payment gateways and fraud rules stopped at borders.',
        'Linking interoperable QR networks across central banks lets fintech platforms settle cross-border sales swiftly.',
        'Ongoing regulatory alignment on privacy and e-commerce trust turns regional scale into an everyday reality.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 lợi ích thực tế của thanh toán QR liên thông đối với hộ kinh doanh nhỏ hoặc ngành du lịch.',
          en: 'Listen and describe aloud one concrete benefit of interoperable QR payments for small vendors or tourism.',
        },
      ],
      voicePromptEn: 'Regulatory alignment across ASEAN lets interoperable fintech networks empower small e-commerce sellers regionally.',
      voicePromptVi: 'Sự tương thích pháp lý trong ASEAN cho phép mạng lưới fintech liên thông tiếp sức cho người bán thương mại điện tử nhỏ trên toàn khu vực.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ngoại giao cây tre & Vai trò chủ động của Việt Nam!',
        en: 'Day 5: Vietnam’s balanced regional diplomacy and strategic resilience!',
      },
    },
    {
      dayNumber: 5,
      slug: 'vietnam-proactive-middle-power-role',
      title: {
        vi: 'Ngoại giao cân bằng & Vai trò chủ động của Việt Nam',
        en: 'Vietnam’s Proactive Regional Diplomacy & Resilience',
      },
      subtitle: {
        vi: 'hedging, strategic partnership, middle power, resilience',
        en: 'Articulate how Vietnam builds balanced ties across global partners',
      },
      goal: {
        vi: 'Trình bày mạch lạc chiến lược đối ngoại đa phương hóa, đa dạng hóa của Việt Nam và đóng góp tích cực trong khu vực.',
        en: 'Deliver a 1-minute C1 talk explaining Vietnam’s balanced partnerships and regional resilience.',
      },
      intro: {
        vi: 'Từ vị thế bên lề trước đây, Việt Nam ngày nay đã thiết lập mạng lưới đối tác chiến lược toàn diện với nhiều cường quốc và giữ vai trò năng động trong ASEAN. Ngày 5 giúp bạn diễn đạt chủ đề này khách quan, chuẩn học thuật C1.',
        en: 'Vietnam has steadily elevated its international standing through diversified partnerships and active ASEAN leadership. Day 5 synthesizes Week 354 with balanced C1 geopolitical vocabulary.',
      },
      vocab: [
        {
          en: 'hedging',
          ipa: '/ˈhedʒ.ɪŋ/',
          vi: 'chiến lược cân bằng phòng ngừa rủi ro (không nghiêng hẳn về một cực để giữ tự chủ)',
          example: 'Balanced diplomatic hedging allows middle-sized nations to cooperate broadly without picking rigid blocs.',
          exampleVi: 'Chiến lược cân bằng phòng ngừa rủi ro giúp các nước tầm trung hợp tác rộng mở mà không bị bó vào một phe cứng nhắc.',
        },
        {
          en: 'strategic partnership',
          ipa: '/strəˈtiː.dʒɪk ˈpɑːrt.nɚ.ʃɪp/',
          vi: 'quan hệ đối tác chiến lược (hợp tác sâu rộng, dài hạn về kinh tế, công nghệ và an ninh)',
          example: 'Upgrading a strategic partnership often unlocks semiconductor training and green-grid financing.',
          exampleVi: 'Việc nâng cấp quan hệ đối tác chiến lược thường mở ra hợp tác đào tạo bán dẫn và tài chính lưới điện xanh.',
        },
        {
          en: 'middle power',
          ipa: '/ˈmɪd.əl ˈpaʊ.ɚ/',
          vi: 'cường quốc tầm trung (quốc gia có ảnh hưởng ngoại giao và kinh tế đáng kể trong khu vực)',
          example: 'Acting as an agile middle power, Vietnam contributes actively to UN peacekeeping and regional summits.',
          exampleVi: 'Vận hành như một quốc gia tầm trung linh hoạt, Việt Nam đóng góp tích cực vào gìn giữ hòa bình LHQ và các hội nghị khu vực.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng chống chịu và phục hồi vững vàng trước biến động',
          example: 'Diversified trade pacts strengthen domestic economic resilience during global demand swings.',
          exampleVi: 'Mạng lưới hiệp định thương mại đa dạng củng cố khả năng chống chịu của nền kinh tế trước biến động cầu toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'By expanding diversified [strategic partnerships] rather than choosing rigid sides, a nimble [middle power] turns diplomatic [hedging] into lasting [resilience].',
          vi: 'Bằng cách mở rộng [quan hệ đối tác chiến lược] đa dạng thay vì chọn phe cứng nhắc, một [quốc gia tầm trung] linh hoạt biến [chiến lược cân bằng] thành [sức chống chịu] bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience /rɪˈzɪl.jəns/ · strategic /strəˈtiː.dʒɪk/',
          ipa: '/rɪˈzɪl.jəns · strəˈtiː.dʒɪk/',
          tip: {
            vi: 'Nhấn ZIL trong "resilience" (ri-ZIL-yuhns) và TEE trong "strategic".',
            en: 'Stress ZIL in "resilience" (ri-ZIL-yuhns) and TEE in "strategic".',
          },
          example: 'resilience · strategic partnership · hedging · middle power',
        },
      ],
      audioLines: [
        'Over the past three decades, Vietnam shifted from economic isolation to becoming a vital manufacturing hub.',
        'Its foreign policy prioritizes strategic partnerships across Asia, Europe, and the Americas simultaneously.',
        'Analysts often describe this balanced hedging as pragmatic: welcoming investment while safeguarding independence.',
        'Anchored inside ASEAN, Vietnam leverages middle-power credibility to foster regional peace and economic resilience.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và thu âm bài nói 1 phút về cách hội nhập đa dạng giúp Việt Nam nâng cao sức chống chịu kinh tế.',
          en: 'Listen and record a 1-minute talk on how diversified regional partnerships bolster Vietnam’s resilience.',
        },
      ],
      voicePromptEn: 'Balanced strategic partnerships and active ASEAN leadership strengthen Vietnam’s economic resilience as an agile middle power.',
      voicePromptVi: 'Các quan hệ đối tác chiến lược cân bằng và vai trò chủ động trong ASEAN củng cố sức chống chịu kinh tế của Việt Nam với tư cách quốc gia tầm trung linh hoạt.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ về Hội nhập ASEAN & Chiến lược khu vực!',
        en: 'Day 6: 8-second Speed Drill on ASEAN integration and strategy!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week354-asean-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Hội nhập ASEAN & Lợi thế chiến lược khu vực',
        en: 'Speed Drill: ASEAN Integration & Regional Strategy',
      },
      subtitle: {
        vi: 'disparity, connectivity, convergence, bloc',
        en: 'Explain regional integration challenges concisely in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi gãy gọn các câu hỏi về chênh lệch phát triển nội khối, kết nối hạ tầng và vai trò liên kết ASEAN trong 8 giây.',
        en: 'Respond sharply within 8 seconds on intra-ASEAN development gaps, connectivity, and policy convergence.',
      },
      intro: {
        vi: 'ASEAN quy tụ từ trung tâm tài chính siêu hiện đại đến các nền kinh tế đang công nghiệp hóa nhanh. Làm sao thu hẹp chênh lệch và tăng kết nối? Hãy hoàn thành 3 câu Speed Drill Tuần 354 trong 8 giây mỗi câu!',
        en: 'ASEAN spans ultra-modern financial hubs and fast-industrializing deltas. Complete Week 354’s Speed Drill by addressing regional gaps and connectivity in 8 crisp seconds!',
      },
      vocab: [
        {
          en: 'disparity',
          ipa: '/dɪˈsper.ə.t̬i/',
          vi: 'sự chênh lệch đáng kể về thu nhập, hạ tầng hoặc trình độ phát triển',
          example: 'Narrowing the infrastructure disparity between mainland and maritime members remains a key ASEAN priority.',
          exampleVi: 'Thu hẹp chênh lệch hạ tầng giữa các nước lục địa và hải đảo vẫn là ưu tiên trọng tâm của ASEAN.',
        },
        {
          en: 'connectivity',
          ipa: '/ˌkɑː.nekˈtɪv.ə.t̬i/',
          vi: 'sự kết nối thông suốt (giao thông, lưới điện, dữ liệu và con người)',
          example: 'Cross-border rail and grid connectivity unlock cleaner industrial growth across inland provinces.',
          exampleVi: 'Kết nối đường sắt và lưới điện xuyên biên giới mở khóa tăng trưởng công nghiệp sạch hơn cho các tỉnh nội địa.',
        },
        {
          en: 'convergence',
          ipa: '/kənˈvɜːr.dʒəns/',
          vi: 'sự hội tụ, tiệm cận dần về tiêu chuẩn hoặc mức độ phát triển',
          example: 'Digital skills training supports gradual regulatory and economic convergence across the region.',
          exampleVi: 'Đào tạo kỹ năng số hỗ trợ quá trình hội tụ dần về quy chuẩn và trình độ kinh tế trong khu vực.',
        },
        {
          en: 'bloc',
          ipa: '/blɑːk/',
          vi: 'khối liên kết khu vực (nhóm quốc gia hợp tác chặt chẽ về kinh tế hoặc chính trị)',
          example: 'Acting as a cohesive ten-nation bloc amplifies Southeast Asia’s bargaining power in trade talks.',
          exampleVi: 'Hành động như một khối mười nước gắn kết khuếch đại sức nặng thương lượng của Đông Nam Á.',
        },
      ],
      patterns: [
        {
          en: 'Expanding physical and digital [connectivity] helps narrow regional [disparities] and accelerates [convergence] across the [bloc].',
          vi: 'Mở rộng [kết nối] hạ tầng và số giúp thu hẹp [chênh lệch] khu vực và đẩy nhanh [sự hội tụ] trong toàn [khối].',
        },
      ],
      pronunciation: [
        {
          sound: 'disparity /dɪˈsper.ə.t̬i/ · convergence /kənˈvɜːr.dʒəns/',
          ipa: '/dɪˈsper.ə.t̬i · kənˈvɜːr.dʒəns/',
          tip: {
            vi: 'Nhấn PAIR trong "disparity" và VUR trong "convergence" (kuhn-VUR-juhns).',
            en: 'Stress PAIR in "disparity" and VUR in "convergence".',
          },
          example: 'disparity · connectivity · convergence · bloc',
        },
      ],
      audioLines: [
        'Fast regional growth creates opportunity, yet development disparities between capitals and borderlands persist.',
        'Investing in grid and rail connectivity turns geographic proximity into shared industrial competitiveness.',
        'Gradual convergence on digital rules helps the bloc negotiate from a position of genuine strength.',
        'Answer each prompt in eight seconds with clear cause-and-effect structure.',
      ],
      missionSteps: [
        {
          vi: 'Chạy cả 3 câu Speed Drill trong 8 giây/câu và kiểm tra lại trọng âm của "disparity" và "convergence".',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and check your stress on "disparity" and "convergence".',
        },
      ],
      voicePromptEn: 'Investing in cross-border connectivity reduces regional disparities and drives steady economic convergence across the bloc.',
      voicePromptVi: 'Đầu tư vào kết nối xuyên biên giới giúp giảm chênh lệch khu vực và thúc đẩy sự hội tụ kinh tế ổn định trong toàn khối.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Diễn đàn Chuỗi cung ứng Xanh & Số ASEAN!',
        en: 'Day 7: Role-play an ASEAN Green & Digital Supply-Chain Forum!',
      },
      speedDrill: [
        {
          id: 'w354-sd1',
          promptEn: 'Even with low tariffs, trucks still wait hours at ASEAN border gates. What practical reform fixes this?',
          promptVi: 'Dù thuế quan thấp, xe tải vẫn phải chờ nhiều giờ ở cửa khẩu ASEAN. Cải cách thực tế nào giải quyết việc này?',
          sampleAnswerEn: 'Harmonize inspection standards through electronic Single Windows to speed cross-border trade facilitation.',
          sampleAnswerVi: 'Hài hòa hóa tiêu chuẩn kiểm tra qua Cơ chế Một cửa điện tử để đẩy nhanh tạo thuận lợi thương mại xuyên biên giới.',
          targetSeconds: 8,
        },
        {
          id: 'w354-sd2',
          promptEn: 'Why is sharing upstream hydrological data essential for Mekong subregion stability?',
          promptVi: 'Vì sao chia sẻ dữ liệu thủy văn thượng nguồn thiết yếu cho sự ổn định Tiểu vùng Mê Kông?',
          sampleAnswerEn: 'Transparent transboundary data lets downstream deltas anticipate salinity and plan crop stewardship early.',
          sampleAnswerVi: 'Dữ liệu xuyên biên giới minh bạch giúp vùng đồng bằng hạ lưu dự báo xâm nhập mặn và chủ động quản lý mùa vụ sớm.',
          targetSeconds: 8,
        },
        {
          id: 'w354-sd3',
          promptEn: 'How does Vietnam maintain strategic autonomy amidst rivalry among larger economies?',
          promptVi: 'Việt Nam duy trì quyền tự chủ chiến lược thế nào giữa cạnh tranh của các nền kinh tế lớn?',
          sampleAnswerEn: 'Through diversified strategic partnerships and active ASEAN cohesion, turning balanced hedging into resilience.',
          sampleAnswerVi: 'Thông qua các quan hệ đối tác chiến lược đa dạng và sự gắn kết tích cực trong ASEAN, biến thế cân bằng thành sức chống chịu.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week354-asean-forum-roleplay',
      title: {
        vi: 'Nhập vai: Diễn đàn Kinh tế & Chuỗi cung ứng Xanh ASEAN',
        en: 'Role-Play: ASEAN Green & Digital Supply-Chain Forum',
      },
      subtitle: {
        vi: 'corridor, decarbonization, roadmap, inclusive growth',
        en: '6-turn regional forum with Director Somsak',
      },
      goal: {
        vi: 'Đối thoại tự tin với Giám đốc Điều phối khu vực Somsak về lộ trình kết nối lưới điện sạch, thanh toán số và tăng trưởng bao trùm tại ASEAN.',
        en: 'Engage Regional Coordinator Somsak in a 6-turn forum on clean corridors, digital trade, and inclusive ASEAN growth.',
      },
      intro: {
        vi: 'Bạn đại diện cho đoàn chuyên gia Việt Nam tại Diễn đàn ASEAN về Chuỗi cung ứng Xanh và Số do ông Somsak chủ trì. Hãy thể hiện tầm nhìn hợp tác khu vực rõ ràng, thực chất chuẩn C1!',
        en: 'Representing Vietnam’s policy delegation at an ASEAN Supply-Chain Forum hosted by Director Somsak, articulate how green grids, harmonized customs, and Mekong stewardship reinforce one another.',
      },
      vocab: [
        {
          en: 'corridor',
          ipa: '/ˈkɔːr.ɪ.dɔːr/',
          vi: 'hành lang kinh tế hoặc giao thông kết nối xuyên quốc gia',
          example: 'Upgrading the East-West economic corridor links inland manufacturing hubs directly to deep-sea ports.',
          exampleVi: 'Nâng cấp hành lang kinh tế Đông–Tây kết nối trực tiếp các trung tâm sản xuất nội địa với cảng nước sâu.',
        },
        {
          en: 'decarbonization',
          ipa: '/diːˌkɑːr.bə.nəˈzeɪ.ʃən/',
          vi: 'quá trình khử carbon, giảm phát thải khí nhà kính trong sản xuất và năng lượng',
          example: 'Industrial decarbonization depends on affordable clean-power transmission across neighboring grids.',
          exampleVi: 'Quá trình khử carbon công nghiệp phụ thuộc vào truyền tải điện sạch giá hợp lý qua lưới điện các nước láng giềng.',
        },
        {
          en: 'roadmap',
          ipa: '/ˈroʊd.mæp/',
          vi: 'lộ trình hành động theo từng mốc giai đoạn cụ thể',
          example: 'A phased digital roadmap helps smaller ASEAN members adopt common data standards smoothly.',
          exampleVi: 'Lộ trình số theo giai đoạn giúp các thành viên nhỏ hơn trong ASEAN áp dụng chuẩn dữ liệu chung thuận lợi.',
        },
        {
          en: 'inclusive growth',
          ipa: '/ɪnˈkluː.sɪv ɡroʊθ/',
          vi: 'tăng trưởng bao trùm (mọi nhóm dân cư và địa phương cùng được hưởng lợi)',
          example: 'Inclusive growth ensures rural cooperatives benefit from cross-border e-commerce just as much as urban exporters.',
          exampleVi: 'Tăng trưởng bao trùm bảo đảm hợp tác xã nông thôn cũng hưởng lợi từ thương mại điện tử xuyên biên giới như doanh nghiệp đô thị.',
        },
      ],
      patterns: [
        {
          en: 'A shared regional [roadmap] along green transport [corridors] accelerates industrial [decarbonization] while delivering [inclusive growth].',
          vi: 'Một [lộ trình] chung khu vực dọc theo các [hành lang] vận tải xanh giúp đẩy nhanh [khử carbon] công nghiệp đồng thời mang lại [tăng trưởng bao trùm].',
        },
      ],
      pronunciation: [
        {
          sound: 'decarbonization /diːˌkɑːr.bə.nəˈzeɪ.ʃən/ · corridor /ˈkɔːr.ɪ.dɔːr/',
          ipa: '/diːˌkɑːr.bə.nəˈzeɪ.ʃən · ˈkɔːr.ɪ.dɔːr/',
          tip: {
            vi: 'Nhấn âm ZAY trong "decarbonization" và KOR trong "corridor".',
            en: 'Stress ZAY in "decarbonization" and KOR in "corridor".',
          },
          example: 'decarbonization · corridor · roadmap · inclusive growth',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Director Somsak',
          text: 'How can ASEAN keep factories competitive as global buyers demand lower-carbon exports?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'By building clean-power grid connectivity along our main trade corridors under a shared decarbonization roadmap.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Director Somsak',
          text: 'Will smaller suppliers manage the paperwork if digital customs and green rules multiply?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Only if we harmonize digital certificates and link interoperable fintech payments to protect inclusive growth.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Director Somsak',
          text: 'And what role does Vietnam hope to play in strengthening regional cohesion this decade?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We aim to bridge diversified strategic partnerships while championing ASEAN centrality and Mekong stewardship.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Giám đốc Somsak và tự chấm điểm mức độ tự tin khi bàn về hội nhập ASEAN.',
          en: 'Complete all 6 turns with Director Somsak and self-rate your regional policy fluency.',
        },
      ],
      voicePromptEn: 'A shared ASEAN roadmap linking clean corridors, harmonized digital trade, and Mekong stewardship drives truly inclusive growth.',
      voicePromptVi: 'Lộ trình chung ASEAN kết nối hành lang xanh, thương mại số hài hòa và quản trị sông Mê Kông bền vững thúc đẩy tăng trưởng bao trùm thực chất.',
      nextDayTeaser: {
        vi: 'Tuần 355: Quyền công dân số & Trách nhiệm cộng đồng toàn cầu!',
        en: 'Week 355: Digital Citizenship & Global Responsibility!',
      },
      rolePlay: {
        scenario: {
          vi: 'Diễn đàn Kinh tế & Chuỗi cung ứng Xanh ASEAN do Giám đốc Somsak điều phối: thảo luận kết nối xanh, kinh tế số và vai trò Việt Nam.',
          en: 'ASEAN Green & Digital Supply-Chain Forum with Director Somsak on clean corridors, fintech links, and regional cohesion.',
        },
        partnerName: 'Director Somsak',
        learnerRole: 'Đại diện Chính sách Việt Nam (Policy Delegate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Global manufacturers are demanding greener supply chains. How can our regional bloc respond without widening development disparities?',
            vi: 'Các nhà sản xuất toàn cầu đang đòi hỏi chuỗi cung ứng xanh hơn. Khối khu vực ta ứng phó sao để không nới rộng chênh lệch phát triển?',
          },
          {
            speaker: 'learner',
            en: 'We need a phased decarbonization roadmap backed by cross-border grid connectivity along our economic corridors so every member transitions smoothly.',
            vi: 'Ta cần lộ trình khử carbon theo từng giai đoạn gắn với kết nối lưới điện xuyên biên giới dọc các hành lang kinh tế để mọi thành viên chuyển đổi thuận lợi.',
            hint: {
              vi: 'Dùng "decarbonization", "roadmap", "connectivity" và "corridors".',
              en: 'Use "decarbonization", "roadmap", "connectivity", and "corridors".',
            },
          },
          {
            speaker: 'partner',
            en: 'Practical. Yet small artisans worry that cross-border digital rules and e-commerce standards are still too fragmented.',
            vi: 'Thực tế đấy. Nhưng các hộ sản xuất nhỏ vẫn lo quy định số xuyên biên giới và chuẩn thương mại điện tử còn phân mảnh.',
          },
          {
            speaker: 'learner',
            en: 'Greater regulatory alignment—paired with interoperable QR fintech and harmonized customs facilitation—will deliver genuine inclusive growth.',
            vi: 'Sự tương thích pháp lý cao hơn—đi cùng fintech QR liên thông và tạo thuận lợi hải quan hài hòa—sẽ mang lại tăng trưởng bao trùm thực chất.',
            hint: {
              vi: 'Nhắc tới "regulatory alignment", "interoperable", "harmonized" và "inclusive growth".',
              en: 'Include "regulatory alignment", "interoperable", "harmonized", and "inclusive growth".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, how does Vietnam balance its expanding strategic partnerships with strengthening ASEAN cohesion?',
            vi: 'Cuối cùng, Việt Nam cân bằng thế nào giữa việc mở rộng đối tác chiến lược và củng cố gắn kết ASEAN?',
          },
          {
            speaker: 'learner',
            en: 'We treat diversified partnerships as a bridge that reinforces ASEAN centrality, while championing open transboundary stewardship across the Mekong.',
            vi: 'Chúng tôi coi các quan hệ đối tác đa dạng là cầu nối củng cố vai trò trung tâm của ASEAN, đồng thời thúc đẩy quản trị xuyên biên giới cởi mở ở lưu vực Mê Kông.',
            hint: {
              vi: 'Dùng "ASEAN centrality", "transboundary" và "stewardship".',
              en: 'Close with "ASEAN centrality", "transboundary", and "stewardship".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_355 = buildWeekLessons({
  weekNumber: 355,
  level: 'Level B2→C1',
  weekTitleVi: 'Quyền công dân số & Trách nhiệm cộng đồng toàn cầu',
  weekTitleEn: 'Digital Citizenship & Global Responsibility',
  days: [
    {
      dayNumber: 1,
      slug: 'digital-rights-informational-autonomy',
      title: {
        vi: 'Quyền công dân số & Quyền tự quyết dữ liệu',
        en: 'Digital Rights & Informational Autonomy',
      },
      subtitle: {
        vi: 'digital citizenship, data sovereignty, informed consent, surveillance',
        en: 'Define ethical boundaries over personal data and online agency',
      },
      goal: {
        vi: 'Trình bày bằng tiếng Anh C1 về quyền tự quyết thông tin cá nhân, đồng thuận thực chất và ranh giới giám sát số.',
        en: 'Articulate digital rights, meaningful consent, and limits on pervasive tracking at C1 level.',
      },
      intro: {
        vi: 'Mỗi cú nhấp chuột ngày nay để lại hồ sơ hành vi có thể định hình giá bảo hiểm, cơ hội việc làm hay nội dung ta nhìn thấy. Tuần 355 mở ra góc nhìn C1 về quyền công dân số và trách nhiệm công dân trong kỷ nguyên kết nối.',
        en: 'Every click feeds behavioral profiles that influence credit, hiring, and news feeds. Week 355 explores what responsible digital citizenship and global stewardship demand at C1 level.',
      },
      vocab: [
        {
          en: 'digital citizenship',
          ipa: '/ˈdɪdʒ.ə.t̬əl ˈsɪt̬.ə.zən.ʃɪp/',
          vi: 'quyền và trách nhiệm công dân số khi tham gia không gian mạng',
          example: 'Schools increasingly teach digital citizenship alongside civic history and media ethics.',
          exampleVi: 'Trường học ngày càng giảng dạy kỹ năng công dân số song song với lịch sử công dân và đạo đức truyền thông.',
        },
        {
          en: 'data sovereignty',
          ipa: '/ˈdeɪ.t̬ə ˈsɑːv.rən.ti/',
          vi: 'chủ quyền dữ liệu (quyền kiểm soát và chi phối dữ liệu thuộc về cá nhân hoặc quốc gia)',
          example: 'Stronger data sovereignty lets patients decide which clinics can view their genetic profiles.',
          exampleVi: 'Chủ quyền dữ liệu mạnh mẽ cho phép bệnh nhân tự quyết phòng khám nào được xem hồ sơ di truyền của mình.',
        },
        {
          en: 'informed consent',
          ipa: '/ɪnˈfɔːrmd kənˈsent/',
          vi: 'sự đồng thuận trên cơ sở hiểu biết đầy đủ, minh bạch (không bị lừa bởi điều khoản dài lê thê)',
          example: 'Forty-page legalese notices make a mockery of genuine informed consent.',
          exampleVi: 'Những bản điều khoản dài bốn mươi trang đầy thuật ngữ pháp lý làm mất ý nghĩa của sự đồng thuận có hiểu biết.',
        },
        {
          en: 'surveillance',
          ipa: '/sɚˈveɪ.ləns/',
          vi: 'sự theo dõi, giám sát liên tục hành vi cá nhân hoặc công cộng',
          example: 'Unchecked commercial surveillance monetizes intimate habits without users ever noticing.',
          exampleVi: 'Hoạt động giám sát thương mại thiếu kiểm soát kiếm tiền từ thói quen riêng tư mà người dùng chẳng hề hay biết.',
        },
      ],
      patterns: [
        {
          en: 'Meaningful [digital citizenship] requires plain-language [informed consent] and [data sovereignty] to curb intrusive commercial [surveillance].',
          vi: '[Quyền công dân số] thực chất đòi hỏi [sự đồng thuận minh bạch] bằng ngôn ngữ dễ hiểu và [chủ quyền dữ liệu] nhằm kiềm chế [giám sát] thương mại xâm lấn.',
        },
      ],
      pronunciation: [
        {
          sound: 'surveillance /sɚˈveɪ.ləns/ · sovereignty /ˈsɑːv.rən.ti/',
          ipa: '/sɚˈveɪ.ləns · ˈsɑːv.rən.ti/',
          tip: {
            vi: 'Đọc "surveillance" là ser-VAY-luhns (nhấn VAY); giữ "sovereignty" gọn 3 âm tiết.',
            en: 'Say "surveillance" as ser-VAY-luhns and keep "sovereignty" to 3 syllables.',
          },
          example: 'surveillance · data sovereignty · informed consent',
        },
      ],
      audioLines: [
        'Clicking "Accept All" in two seconds rarely reflects genuine informed consent.',
        'When platforms harvest location and biometric trails silently, convenience masks constant surveillance.',
        'Reclaiming data sovereignty means citizens can inspect, export, or revoke access with one clear toggle.',
        'Educated digital citizenship empowers people to demand privacy rights without disconnecting from modern life.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 thay đổi thiết kế bạn muốn thấy trên hộp thoại xin quyền dữ liệu của các ứng dụng hiện nay.',
          en: 'Listen and state aloud one design change that would make app privacy prompts reflect real informed consent.',
        },
      ],
      voicePromptEn: 'Digital citizenship depends on real informed consent and data sovereignty rather than hidden commercial surveillance.',
      voicePromptVi: 'Quyền công dân số dựa trên sự đồng thuận minh bạch thực chất và chủ quyền dữ liệu thay vì sự giám sát thương mại ẩn giấu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Liêm chính thông tin & Bản lĩnh công dân trước tin giả (Listening Quiz)!',
        en: 'Day 2: Information integrity, algorithmic amplification, and Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'information-integrity-civic-media-literacy',
      title: {
        vi: 'Liêm chính thông tin & Bản lĩnh công dân trước tin giả',
        en: 'Information Integrity & Civic Media Literacy',
      },
      subtitle: {
        vi: 'disinformation, algorithmic amplification, fact-check, epistemic',
        en: 'Listen to how outrage algorithms distort public debate',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế thuật toán khuếch đại thông tin sai lệch và vượt qua bài Listening Quiz 3 câu chuẩn C1.',
        en: 'Comprehend how recommendation engines amplify disinformation and pass a 3-item C1 listening quiz.',
      },
      intro: {
        vi: 'Tin giả lan nhanh không chỉ vì người viết khéo bịa đặt, mà vì thuật toán ưu tiên giữ chân người xem bằng sự phẫn nộ. Hôm nay bạn luyện nghe sâu về liêm chính thông tin và trách nhiệm kiểm chứng của công dân số.',
        en: 'False claims spread rapidly not just because fabrications look convincing, but because engagement feeds reward outrage. Listen closely for today’s C1 media-literacy quiz.',
      },
      vocab: [
        {
          en: 'disinformation',
          ipa: '/ˌdɪs.ɪn.fɚˈmeɪ.ʃən/',
          vi: 'thông tin sai sự thật được cố tình tạo ra và phát tán nhằm đánh lừa công chúng',
          example: 'Coordinated disinformation campaigns often surge right before public health or election votes.',
          exampleVi: 'Các chiến dịch tung tin sai lệch có chủ đích thường bùng phát ngay trước các đợt bỏ phiếu hay chiến dịch y tế công.',
        },
        {
          en: 'algorithmic amplification',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk ˌæm.plə.fəˈkeɪ.ʃən/',
          vi: 'sự khuếch đại theo thuật toán (đẩy mạnh hiển thị nội dung gây sốc để tăng tương tác)',
          example: 'Even without banning speech, reducing algorithmic amplification slows viral panic dramatically.',
          exampleVi: 'Ngay cả khi không cần xóa bài, việc giảm khuếch đại thuật toán cũng làm chậm đáng kể sự hoảng loạn lan truyền.',
        },
        {
          en: 'fact-check',
          ipa: '/ˈfækt.tʃek/',
          vi: 'kiểm chứng sự thật đối chiếu với nguồn gốc đáng tin cậy',
          example: 'Pausing thirty seconds to fact-check a dramatic screenshot prevents unwitting rumor-sharing.',
          exampleVi: 'Dừng lại ba mươi giây để kiểm chứng một ảnh chụp màn hình giật gân giúp tránh vô tình tiếp tay cho tin đồn.',
        },
        {
          en: 'epistemic',
          ipa: '/ˌep.ɪˈstiː.mɪk/',
          vi: 'thuộc về nhận thức luận, cơ sở xác lập tri thức và sự thật',
          example: 'Healthy democracies depend on shared epistemic habits—agreeing on how evidence is verified.',
          exampleVi: 'Xã hội lành mạnh phụ thuộc vào thói quen nhận thức chung—cùng thống nhất cách kiểm chứng bằng chứng.',
        },
      ],
      patterns: [
        {
          en: 'Curbing [algorithmic amplification] of [disinformation] protects our shared [epistemic] ecosystem—especially when citizens pause to [fact-check] before sharing.',
          vi: 'Kiềm chế [khuếch đại thuật toán] đối với [tin sai lệch có chủ đích] giúp bảo vệ hệ sinh thái [nhận thức chung]—nhất là khi công dân dừng lại [kiểm chứng] trước khi chia sẻ.',
        },
      ],
      pronunciation: [
        {
          sound: 'disinformation /ˌdɪs.ɪn.fɚˈmeɪ.ʃən/ · epistemic /ˌep.ɪˈstiː.mɪk/',
          ipa: '/ˌdɪs.ɪn.fɚˈmeɪ.ʃən · ˌep.ɪˈstiː.mɪk/',
          tip: {
            vi: 'Nhấn MAY trong "disinformation" và STEE trong "epistemic" (ep-i-STEE-mik).',
            en: 'Stress MAY in "disinformation" and STEE in "epistemic".',
          },
          example: 'disinformation · epistemic · algorithmic amplification',
        },
      ],
      audioLines: [
        'People rarely share manipulated clips out of malice; usually, outrage overrides calm verification.',
        'Because engagement engines reward strong emotion, algorithmic amplification pushes divisive claims to the top.',
        'Waiting a minute to fact-check primary sources acts like handwashing for our shared epistemic health.',
        'Freedom of expression never requires platforms to boost coordinated disinformation automatically.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích, hoàn thành 3 câu Listening Quiz và thu âm 1 nguyên tắc kiểm chứng tin tức bạn áp dụng hằng ngày.',
          en: 'Listen, complete the 3-item quiz, and record one daily fact-checking habit you practice before reposting.',
        },
      ],
      voicePromptEn: 'Pausing to fact-check viral claims weakens disinformation while reining in outrage-driven algorithmic amplification.',
      voicePromptVi: 'Dừng lại kiểm chứng các tin lan truyền nhanh giúp làm suy yếu tin sai lệch có chủ đích và kiềm chế thuật toán khuếch đại phẫn nộ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Công bằng thuật toán & Quyền được giải trình trước hệ thống tự động!',
        en: 'Day 3: Algorithmic fairness and the right to explanation!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về liêm chính thông tin và chọn đáp án đúng.',
          en: 'Listen carefully to the media-integrity commentary and choose the correct answer.',
        },
        items: [
          {
            id: 'w355-d2-q1',
            audioText: 'People rarely share manipulated clips out of malice; usually, outrage overrides calm verification.',
            question: {
              vi: 'Theo người nói, lý do phổ biến khiến người dùng chia sẻ clip bị cắt ghép là gì?',
              en: 'Why do ordinary users most often share manipulated clips?',
            },
            options: [
              'They are paid directly by marketing agencies',
              'Emotional outrage overrides calm verification',
              'Fact-checking websites require paid subscriptions',
              'Phones automatically repost trending videos',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cảm xúc phẫn nộ tức thời thường lấn át sự kiểm chứng bình tĩnh, chứ ít khi do ác ý.',
              en: 'Outrage typically overrides calm verification rather than deliberate malice.',
            },
          },
          {
            id: 'w355-d2-q2',
            audioText: 'Because engagement engines reward strong emotion, algorithmic amplification pushes divisive claims to the top.',
            question: {
              vi: 'Thuật toán gợi ý nội dung tác động thế nào đến các tuyên bố gây chia rẽ?',
              en: 'How do engagement-driven algorithms affect divisive claims?',
            },
            options: [
              'They filter them out until experts review them',
              'They boost divisive claims to the top because emotion drives engagement',
              'They translate them into multiple languages automatically',
              'They limit visibility exclusively to verified journalists',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Do hệ thống ưu tiên cảm xúc mạnh để tăng tương tác, thuật toán đẩy nội dung gây chia rẽ lên đầu bảng.',
              en: 'Engagement engines reward strong emotion, pushing divisive claims upward.',
            },
          },
          {
            id: 'w355-d2-q3',
            audioText: 'Freedom of expression never requires platforms to boost coordinated disinformation automatically.',
            question: {
              vi: 'Quan điểm của đoạn nghe về tự do ngôn luận và thuật toán nền tảng là gì?',
              en: 'What distinction does the speaker draw regarding free expression?',
            },
            options: [
              'Free expression does not obligate platforms to algorithmically boost disinformation',
              'Platforms should shut down all user comments permanently',
              'Disinformation can only be solved by banning smartphones',
              'Newsrooms should avoid publishing primary sources online',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tự do biểu đạt không đồng nghĩa với việc nền tảng bắt buộc phải tự động khuếch đại chiến dịch tin giả có phối hợp.',
              en: 'Free expression does not require platforms to amplify coordinated disinformation.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'algorithmic-fairness-right-to-explanation',
      title: {
        vi: 'Công bằng thuật toán & Quyền được giải trình',
        en: 'Algorithmic Fairness & the Right to Explanation',
      },
      subtitle: {
        vi: 'algorithmic bias, redress, opacity, due process',
        en: 'Demand human accountability when automated systems decide',
      },
      goal: {
        vi: 'Biện luận sắc bén ở cấp độ C1 về quyền được giải thích và khiếu nại khi hệ thống AI từ chối hồ sơ vay vốn, tuyển dụng hoặc trợ cấp.',
        en: 'Defend due process and human redress when automated scoring tools affect citizens’ livelihoods.',
      },
      intro: {
        vi: 'Khi một thuật toán chấm điểm loại hồ sơ xin việc hay từ chối khoản vay mà không giải thích lý do, công dân bị đẩy vào bức tường vô hình (opacity). Ngày 3 trang bị ngôn ngữ pháp lý–đạo đức chuẩn C1 về công bằng thuật toán.',
        en: 'When an automated screening tool rejects a job applicant or loan without explanation, opacity blocks fair appeal. Day 3 equips you to argue for algorithmic due process and human redress.',
      },
      vocab: [
        {
          en: 'algorithmic bias',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk ˈbaɪ.əs/',
          vi: 'thiên kiến thuật toán (hệ thống tự động phân biệt đối xử lặp lại sai lệch từ dữ liệu quá khứ)',
          example: 'Hiring models trained on skewed historical records often reproduce subtle algorithmic bias.',
          exampleVi: 'Các mô hình tuyển dụng huấn luyện trên hồ sơ lịch sử lệch lạc thường tái tạo thiên kiến thuật toán tinh vi.',
        },
        {
          en: 'redress',
          ipa: '/rɪˈdres/',
          vi: 'cơ chế khắc phục, đền bù hoặc xem xét lại khi bị xử lý oan sai',
          example: 'Victims of automated benefit cutoffs deserve swift human redress rather than endless chatbots.',
          exampleVi: 'Người bị cắt trợ cấp nhầm do hệ thống tự động xứng đáng được con người xem xét khắc phục nhanh chóng thay vì vòng lặp chatbot.',
        },
        {
          en: 'opacity',
          ipa: '/oʊˈpæs.ə.t̬i/',
          vi: 'tính mờ ám, thiếu minh bạch ("hộp đen" không thể kiểm chứng bên trong)',
          example: 'Proprietary software opacity should never shield public-sector risk scores from independent audits.',
          exampleVi: 'Tính hộp đen của phần mềm độc quyền không bao giờ được phép che chắn các thang điểm công khỏi kiểm toán độc lập.',
        },
        {
          en: 'due process',
          ipa: '/ˌduː ˈprɑː.ses/',
          vi: 'quy trình tố tụng, xét xử công bằng và minh bạch theo luật định',
          example: 'Digital due process guarantees citizens notice, clear reasoning, and a chance to contest errors.',
          exampleVi: 'Quy trình công bằng trong môi trường số bảo đảm công dân được thông báo, giải thích rõ lý do và quyền khiếu nại sai sót.',
        },
      ],
      patterns: [
        {
          en: 'Software [opacity] must not override [due process]: whenever [algorithmic bias] harms applicants, clear human [redress] is essential.',
          vi: '[Tính hộp đen] phần mềm không được lấn át [quy trình công bằng]: hễ [thiên kiến thuật toán] gây thiệt hại cho người nộp hồ sơ, cơ chế [khắc phục] bởi con người là thiết yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'opacity /oʊˈpæs.ə.t̬i/ · redress /rɪˈdres/',
          ipa: '/oʊˈpæs.ə.t̬i · rɪˈdres/',
          tip: {
            vi: 'Nhấn PAS trong "opacity" (oh-PAS-uh-tee) và DRES trong "redress" (khi là danh từ vẫn hay nhấn âm 2 trong Mỹ ngữ).',
            en: 'Stress PAS in "opacity" and DRES in "redress".',
          },
          example: 'opacity · redress · due process · algorithmic bias',
        },
      ],
      audioLines: [
        'Automated triage saves agencies time, yet speed without fairness erodes civic dignity.',
        'If historical data mirrors past discrimination, algorithmic bias quietly scales unfairness silently.',
        'Citizens facing opaque rejections need a plain-language explanation rather than corporate trade-secret excuses.',
        'Embedding due process and timely human redress keeps technology accountable to the people it scores.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lập luận 30 giây giải thích vì sao "bí mật thương mại" không thể cao hơn quyền được giải trình của người dân.',
          en: 'Listen and record a 30-second argument explaining why software trade secrets cannot override citizen due process.',
        },
      ],
      voicePromptEn: 'Algorithmic opacity cannot replace due process; citizens harmed by algorithmic bias need clear explanations and human redress.',
      voicePromptVi: 'Tính hộp đen thuật toán không thể thay thế quy trình công bằng; công dân chịu tác động từ thiên kiến thuật toán cần được giải thích rõ và khắc phục bởi con người.',
      nextDayTeaser: {
        vi: 'Ngày 4: Trách nhiệm toàn cầu & Tiêu dùng có đạo đức!',
        en: 'Day 4: Intergenerational stewardship and circular consumption!',
      },
    },
    {
      dayNumber: 4,
      slug: 'global-civic-responsibility-sustainable-consumption',
      title: {
        vi: 'Trách nhiệm toàn cầu & Tiêu dùng có đạo đức',
        en: 'Global Civic Responsibility & Ethical Stewardship',
      },
      subtitle: {
        vi: 'intergenerational, carbon footprint, circular economy, civic duty',
        en: 'Connect everyday choices with planetary and social responsibility',
      },
      goal: {
        vi: 'Phân tích mối liên kết giữa hành vi tiêu dùng hằng ngày, kinh tế tuần hoàn và công bằng liên thế hệ ở trình độ C1.',
        en: 'Connect daily consumption, circular systems, and intergenerational responsibility without moralizing clichés.',
      },
      intro: {
        vi: 'Công dân toàn cầu không chỉ là người đi du lịch nhiều nước, mà là người ý thức dấu chân sinh thái và chuỗi lao động đằng sau món hàng mình mua. Ngày 4 đào sâu trách nhiệm liên thế hệ và kinh tế tuần hoàn.',
        en: 'Global citizenship is less about passport stamps than understanding how daily habits ripple through shared ecosystems and labor chains. Day 4 builds C1 fluency around ethical stewardship.',
      },
      vocab: [
        {
          en: 'intergenerational',
          ipa: '/ˌɪn.t̬ɚ.dʒen.əˈreɪ.ʃən.əl/',
          vi: 'liên thế hệ (gắn trách nhiệm giữa thế hệ hiện tại với thế hệ tương lai)',
          example: 'Protecting coastal mangroves is an act of intergenerational fairness for children born decades from now.',
          exampleVi: 'Bảo vệ rừng ngập mặn ven biển là hành động công bằng liên thế hệ cho trẻ em sinh ra nhiều thập kỷ tới.',
        },
        {
          en: 'carbon footprint',
          ipa: '/ˈkɑːr.bən ˈfʊt.prɪnt/',
          vi: 'dấu chân carbon (tổng lượng phát thải khí nhà kính do một cá nhân, sản phẩm hay tổ chức tạo ra)',
          example: 'Repairing electronics instead of upgrading yearly shrinks a household’s embodied carbon footprint.',
          exampleVi: 'Sửa chữa thiết bị điện tử thay vì đổi mới hằng năm giúp thu nhỏ dấu chân carbon tích lũy của hộ gia đình.',
        },
        {
          en: 'circular economy',
          ipa: '/ˈsɜːr.kjə.lɚ ɪˈkɑː.nə.mi/',
          vi: 'kinh tế tuần hoàn (thiết kế sản phẩm để tái sử dụng, sửa chữa, tái chế khép kín)',
          example: 'Right-to-repair laws push appliance makers toward a genuine circular economy.',
          exampleVi: 'Luật về quyền được sửa chữa thúc đẩy các hãng gia dụng tiến tới nền kinh tế tuần hoàn thực thụ.',
        },
        {
          en: 'civic duty',
          ipa: '/ˈsɪv.ɪk ˈduː.t̬i/',
          vi: 'bổn phận công dân đối với lợi ích chung của cộng đồng',
          example: 'Sorting waste accurately and conserving water during droughts reflect quiet everyday civic duty.',
          exampleVi: 'Phân loại rác đúng cách và tiết kiệm nước mùa hạn hán thể hiện bổn phận công dân thầm lặng hằng ngày.',
        },
      ],
      patterns: [
        {
          en: 'Guided by [intergenerational] [civic duty], transitioning toward a [circular economy] trims our collective [carbon footprint] far more than guilt alone.',
          vi: 'Được dẫn dắt bởi [bổn phận công dân] [liên thế hệ], quá trình chuyển sang [kinh tế tuần hoàn] cắt giảm [dấu chân carbon] chung hiệu quả hơn hẳn cảm giác tội lỗi đơn thuần.',
        },
      ],
      pronunciation: [
        {
          sound: 'intergenerational /ˌɪn.t̬ɚ.dʒen.əˈreɪ.ʃən.əl/ · circular /ˈsɜːr.kjə.lɚ/',
          ipa: '/ˌɪn.t̬ɚ.dʒen.əˈreɪ.ʃən.əl · ˈsɜːr.kjə.lɚ/',
          tip: {
            vi: 'Nhấn RAY trong "intergenerational" và SUR trong "circular" (SUR-kyuh-ler).',
            en: 'Stress RAY in "intergenerational" and SUR in "circular" (SUR-kyuh-ler).',
          },
          example: 'intergenerational · circular economy · carbon footprint',
        },
      ],
      audioLines: [
        'Individual recycling helps, yet systemic product design determines most of a device’s carbon footprint.',
        'Advocating for durable, modular goods moves cities from disposable waste to a circular economy.',
        'Global responsibility pairs personal restraint with civic duty—voting for cleaner grids and transit.',
        'Looking through an intergenerational lens reminds us that today’s convenience shouldn’t mortgage tomorrow’s stability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói to 1 thay đổi thiết kế sản phẩm hoặc thói quen công dân giúp thúc đẩy kinh tế tuần hoàn.',
          en: 'Listen and name aloud one policy or design change that advances a circular economy beyond individual guilt.',
        },
      ],
      voicePromptEn: 'Intergenerational civic duty connects everyday choices with circular economy reforms that lower our collective carbon footprint.',
      voicePromptVi: 'Bổn phận công dân liên thế hệ kết nối lựa chọn hằng ngày với cải cách kinh tế tuần hoàn nhằm giảm dấu chân carbon chung.',
      nextDayTeaser: {
        vi: 'Ngày 5: Công dân trẻ tham gia cộng đồng & Đoàn kết xuyên biên giới!',
        en: 'Day 5: Grassroots solidarity and constructive civic advocacy!',
      },
    },
    {
      dayNumber: 5,
      slug: 'youth-civic-engagement-cross-border-solidarity',
      title: {
        vi: 'Công dân trẻ tham gia cộng đồng & Đoàn kết xuyên biên giới',
        en: 'Civic Engagement & Cross-Border Solidarity',
      },
      subtitle: {
        vi: 'grassroots, solidarity, collective action, advocacy',
        en: 'Synthesize community-led problem solving from local to global',
      },
      goal: {
        vi: 'Tổng hợp diễn ngôn C1 về cách sáng kiến cộng đồng địa phương kết nối với hành động tập thể và vận động chính sách toàn cầu.',
        en: 'Deliver a 1-minute C1 talk uniting local grassroots initiatives with global civic solidarity.',
      },
      intro: {
        vi: 'Từ nhóm tình nguyện dọn kênh rạch, câu lạc bộ dạy kỹ năng số cho người cao tuổi đến mạng lưới thanh niên khí hậu khu vực, thay đổi bền vững luôn bắt đầu từ cơ sở (grassroots). Ngày 5 kết nối toàn bộ chủ đề Tuần 355.',
        en: 'From neighborhood flood-watch groups to regional youth climate networks, durable change grows from the grassroots up. Day 5 synthesizes Week 355 into cohesive C1 civic advocacy.',
      },
      vocab: [
        {
          en: 'grassroots',
          ipa: '/ˈɡræs.ruːts/',
          vi: 'từ cơ sở, xuất phát tự nguyện từ người dân và cộng đồng địa phương',
          example: 'Grassroots volunteer networks mapped flooded alleys within hours using shared mobile pins.',
          exampleVi: 'Các mạng lưới tình nguyện từ cơ sở đã lập bản đồ hẻm ngập chỉ trong vài giờ bằng ghim định vị chia sẻ.',
        },
        {
          en: 'solidarity',
          ipa: '/ˌsɑː.ləˈder.ə.t̬i/',
          vi: 'tình đoàn kết, sự sẻ chia gắn bó cùng vượt khó khăn chung',
          example: 'Cross-border disaster solidarity sped emergency water filters to typhoon-hit coastal villages.',
          exampleVi: 'Tinh thần đoàn kết xuyên biên giới đã đưa nhanh bộ lọc nước khẩn cấp tới các làng ven biển chịu bão.',
        },
        {
          en: 'collective action',
          ipa: '/kəˈlek.tɪv ˈæk.ʃən/',
          vi: 'hành động tập thể có phối hợp để giải quyết vấn đề vượt sức một cá nhân',
          example: 'Solving plastic river runoff requires coordinated collective action across upstream towns and factories.',
          exampleVi: 'Giải quyết rác thải nhựa trôi sông đòi hỏi hành động tập thể phối hợp giữa các thị trấn và nhà máy thượng lưu.',
        },
        {
          en: 'advocacy',
          ipa: '/ˈæd.və.kə.si/',
          vi: 'sự vận động, lên tiếng bảo vệ giải pháp hoặc nhóm dễ tổn thương một cách có căn cứ',
          example: 'Evidence-based youth advocacy persuaded city planners to add shaded bike lanes near schools.',
          exampleVi: 'Hoạt động vận động chính sách dựa trên bằng chứng của giới trẻ đã thuyết phục thành phố bổ sung làn xe đạp có bóng mát gần trường học.',
        },
      ],
      patterns: [
        {
          en: 'When [grassroots] [advocacy] connects through cross-border [solidarity], isolated goodwill scales into lasting [collective action].',
          vi: 'Khi [vận động chính sách] [từ cơ sở] kết nối qua [tình đoàn kết] xuyên biên giới, thiện chí rời rạc sẽ vươn tầm thành [hành động tập thể] bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'solidarity /ˌsɑː.ləˈder.ə.t̬i/ · advocacy /ˈæd.və.kə.si/',
          ipa: '/ˌsɑː.ləˈder.ə.t̬i · ˈæd.və.kə.si/',
          tip: {
            vi: 'Nhấn DAIR trong "solidarity" và âm đầu AD trong "advocacy" (AD-vuh-kuh-see).',
            en: 'Stress DAIR in "solidarity" and AD in "advocacy" (AD-vuh-kuh-see).',
          },
          example: 'solidarity · advocacy · grassroots · collective action',
        },
      ],
      audioLines: [
        'Cynicism tempts people to believe global challenges are simply too vast for ordinary citizens.',
        'Yet grassroots projects consistently prove that local data and neighborhood solidarity spark real reform.',
        'When community findings inform constructive advocacy, officials gain practical partners rather than mere critics.',
        'Across borders, youth exchanges turn empathy into coordinated collective action on climate and digital ethics.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về một sáng kiến cộng đồng (grassroots) có thể nhân rộng xuyên biên giới.',
          en: 'Listen and record a 1-minute talk about a local grassroots project worthy of cross-border collaboration.',
        },
      ],
      voicePromptEn: 'Grassroots solidarity and evidence-based advocacy turn individual empathy into durable collective action across borders.',
      voicePromptVi: 'Tình đoàn kết từ cơ sở và vận động dựa trên bằng chứng biến sự thấu cảm cá nhân thành hành động tập thể bền vững xuyên biên giới.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill bảo vệ quyền số & đạo đức toàn cầu trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill on digital rights and global ethics!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week355-digital-citizen-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bảo vệ quyền số & Trách nhiệm toàn cầu',
        en: 'Speed Drill: Digital Rights & Global Ethics',
      },
      subtitle: {
        vi: 'digital footprint, accountable, exploitation, restraint',
        en: 'Deliver sharp ethical stances in 8 decisive seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh, sắc sảo trước các tình huống về dấu vết số, khai thác dữ liệu và trách nhiệm nền tảng trong 8 giây.',
        en: 'Respond decisively within 8 seconds to digital privacy, misinformation, and sustainability dilemmas.',
      },
      intro: {
        vi: 'Sẵn sàng cho Speed Drill Tuần 355! Chỉ trong 8 giây mỗi lượt, hãy lên tiếng bảo vệ quyền công dân số và trách nhiệm cộng đồng toàn cầu với từ vựng chuẩn C1.',
        en: 'Time for Week 355’s Speed Drill! Deliver clear, principled C1 responses on digital citizenship and global ethics in 8 seconds.',
      },
      vocab: [
        {
          en: 'digital footprint',
          ipa: '/ˈdɪdʒ.ə.t̬əl ˈfʊt.prɪnt/',
          vi: 'dấu chân số (toàn bộ dữ liệu và dấu vết hoạt động để lại trên mạng)',
          example: 'Young jobseekers rarely realize how far a careless adolescent digital footprint can travel.',
          exampleVi: 'Người tìm việc trẻ hiếm khi nhận ra dấu chân số bất cẩn thời thiếu niên có thể lưu truyền xa tới mức nào.',
        },
        {
          en: 'accountable',
          ipa: '/əˈkaʊn.t̬ə.bəl/',
          vi: 'phải chịu trách nhiệm giải trình trước pháp luật hoặc cộng đồng',
          example: 'Platforms must stay accountable for harms amplified by their automated ranking feeds.',
          exampleVi: 'Các nền tảng phải chịu trách nhiệm về tác hại bị khuếch đại bởi thuật toán xếp hạng tin của mình.',
        },
        {
          en: 'exploitation',
          ipa: '/ˌek.splɔɪˈteɪ.ʃən/',
          vi: 'sự bóc lột, lợi dụng trục lợi bất công (lao động hoặc dữ liệu cá nhân)',
          example: 'Global supply-chain audits aim to root out hidden labor exploitation in tier-three workshops.',
          exampleVi: 'Kiểm toán chuỗi cung ứng toàn cầu nhằm xóa bỏ tình trạng bóc lột lao động ẩn ở các xưởng gia công cấp ba.',
        },
        {
          en: 'restraint',
          ipa: '/rɪˈstreɪnt/',
          vi: 'sự tự kiềm chế có ý thức, không lạm dụng quyền lực hoặc tài nguyên',
          example: 'Ethical leadership means exercising restraint even when aggressive data harvesting is technically legal.',
          exampleVi: 'Lãnh đạo có đạo đức nghĩa là biết tự kiềm chế ngay cả khi việc thu thập dữ liệu ráo riết không phạm luật.',
        },
      ],
      patterns: [
        {
          en: 'Keeping platforms [accountable] protects users’ [digital footprint] from data [exploitation] and encourages ethical design [restraint].',
          vi: 'Buộc các nền tảng [chịu trách nhiệm] giúp bảo vệ [dấu chân số] người dùng khỏi sự [lợi dụng] dữ liệu và thúc đẩy [sự kiềm chế] có đạo đức trong thiết kế.',
        },
      ],
      pronunciation: [
        {
          sound: 'exploitation /ˌek.splɔɪˈteɪ.ʃən/ · restraint /rɪˈstreɪnt/',
          ipa: '/ˌek.splɔɪˈteɪ.ʃən · rɪˈstreɪnt/',
          tip: {
            vi: 'Nhấn TAY trong "exploitation" (ek-sploy-TAY-shuhn) và STRAYNT trong "restraint".',
            en: 'Stress TAY in "exploitation" and STRAYNT in "restraint".',
          },
          example: 'exploitation · restraint · accountable · digital footprint',
        },
      ],
      audioLines: [
        'Every digital footprint tells a story, yet users rarely control who buys or interprets it.',
        'Holding recommendation engines accountable curbs both data exploitation and viral outrage.',
        'True ethical maturity shows up in voluntary restraint long before regulators force changes.',
        'Respond within eight seconds with firm, constructive C1 reasoning.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill Tuần 355 trong 8 giây/câu và thu âm lại một câu tâm đắc nhất để chỉnh phát âm.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and re-record your best response for polish.',
        },
      ],
      voicePromptEn: 'Holding platforms accountable protects every citizen’s digital footprint against commercial exploitation and rewards design restraint.',
      voicePromptVi: 'Buộc nền tảng chịu trách nhiệm giúp bảo vệ dấu chân số của mọi công dân khỏi sự khai thác trục lợi và khuyến khích sự tự kiềm chế trong thiết kế.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm Toàn cầu về Quyền dữ liệu & Cộng đồng số!',
        en: 'Day 7: Role-play a Global Town Hall on Digital Rights & Ethics!',
      },
      speedDrill: [
        {
          id: 'w355-sd1',
          promptEn: 'A fitness app hides location sharing inside a 30-page agreement and sells user trails. What fails ethically?',
          promptVi: 'Một ứng dụng thể thao giấu điều khoản chia sẻ vị trí trong văn bản 30 trang rồi bán dữ liệu lộ trình. Điều gì sai về đạo đức?',
          sampleAnswerEn: 'Buried fine print violates informed consent and data sovereignty, turning convenience into silent commercial surveillance.',
          sampleAnswerVi: 'Chữ nhỏ bị chôn vùi vi phạm sự đồng thuận minh bạch và chủ quyền dữ liệu, biến tiện ích thành giám sát thương mại ngầm.',
          targetSeconds: 8,
        },
        {
          id: 'w355-sd2',
          promptEn: 'An automated loan tool rejects an applicant without giving any reason. What civic principle must apply?',
          promptVi: 'Công cụ xét duyệt khoản vay tự động từ chối hồ sơ mà không nêu lý do. Nguyên tắc công dân nào cần áp dụng?',
          sampleAnswerEn: 'Due process demands piercing software opacity with a clear explanation and swift human redress for algorithmic bias.',
          sampleAnswerVi: 'Quy trình công bằng đòi hỏi phá vỡ hộp đen phần mềm bằng giải thích rõ ràng và cơ chế khắc phục bởi con người cho thiên kiến thuật toán.',
          targetSeconds: 8,
        },
        {
          id: 'w355-sd3',
          promptEn: 'How should digital citizens respond when an outrage-bait clip goes viral during a community crisis?',
          promptVi: 'Công dân số nên ứng xử thế nào khi một đoạn clip kích động phẫn nộ lan truyền giữa khủng hoảng cộng đồng?',
          sampleAnswerEn: 'Exercise restraint, pause to fact-check primary sources, and refuse to feed algorithmic amplification of disinformation.',
          sampleAnswerVi: 'Hãy tự kiềm chế, dừng lại kiểm chứng nguồn gốc trước và từ chối tiếp tay cho thuật toán khuếch đại tin sai lệch.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week355-global-townhall-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm Toàn cầu về Quyền dữ liệu & Cộng đồng số',
        en: 'Role-Play: Global Town Hall on Digital Rights & Ethics',
      },
      subtitle: {
        vi: 'charter, enforcement, consent, empowerment',
        en: '6-turn civic town hall with Moderator Lin',
      },
      goal: {
        vi: 'Tranh luận sâu sắc trong 6 lượt tọa đàm cùng Điều phối viên Lin về Hiến chương Quyền số, kiểm chứng tin giả và công bằng công nghệ.',
        en: 'Engage Moderator Lin in a 6-turn global town hall advocating a Digital Rights Charter, algorithmic redress, and civic empowerment.',
      },
      intro: {
        vi: 'Tại Diễn đàn Công dân Toàn cầu do Điều phối viên Lin chủ trì, bạn đại diện tiếng nói công dân trẻ góp ý cho Dự thảo Hiến chương Quyền số. Hãy trình bày thuyết phục, cân bằng giữa đổi mới và bảo vệ con người!',
        en: 'At a Global Civic Town Hall moderated by Lin, you represent young digital citizens reviewing a draft Digital Rights Charter. Speak with balanced C1 conviction!',
      },
      vocab: [
        {
          en: 'charter',
          ipa: '/ˈtʃɑːr.tɚ/',
          vi: 'hiến chương (văn kiện nền tảng tuyên bố các quyền và nguyên tắc cốt lõi)',
          example: 'A municipal digital rights charter sets clear privacy baselines before cities buy smart-camera tools.',
          exampleVi: 'Hiến chương quyền số cấp thành phố đặt chuẩn riêng tư rõ ràng trước khi mua hệ thống camera thông minh.',
        },
        {
          en: 'enforcement',
          ipa: '/ɪnˈfɔːrs.mənt/',
          vi: 'sự thực thi nghiêm minh trên thực tế (không chỉ nằm trên văn bản)',
          example: 'Privacy laws lose credibility without consistent enforcement against repeat data brokers.',
          exampleVi: 'Luật bảo vệ dữ liệu mất uy tín nếu thiếu sự thực thi nghiêm minh đối với các đơn vị môi giới dữ liệu tái phạm.',
        },
        {
          en: 'consent',
          ipa: '/kənˈsent/',
          vi: 'sự đồng ý tự nguyện, rõ ràng',
          example: 'Default opt-out switches respect user consent far better than dark-pattern pop-ups.',
          exampleVi: 'Công tắc mặc định không thu thập tôn trọng sự đồng ý của người dùng hơn hẳn các cửa sổ gây nhiễu.',
        },
        {
          en: 'empowerment',
          ipa: '/ɪmˈpaʊ.ɚ.mənt/',
          vi: 'sự trao quyền, nâng cao năng lực tự chủ của người dân và cộng đồng',
          example: 'Open civic tech platforms foster community empowerment when residents co-design neighborhood budgets.',
          exampleVi: 'Nền tảng công nghệ công mở nuôi dưỡng sự trao quyền cộng đồng khi người dân cùng thiết kế ngân sách khu phố.',
        },
      ],
      patterns: [
        {
          en: 'A credible digital [charter] pairs strict [enforcement] of explicit [consent] with genuine civic [empowerment] tools.',
          vi: 'Một [hiến chương] số đáng tin cậy kết hợp [sự thực thi] nghiêm minh về [đồng thuận] rõ ràng với các công cụ [trao quyền] công dân thực chất.',
        },
      ],
      pronunciation: [
        {
          sound: 'enforcement /ɪnˈfɔːrs.mənt/ · empowerment /ɪmˈpaʊ.ɚ.mənt/',
          ipa: '/ɪnˈfɔːrs.mənt · ɪmˈpaʊ.ɚ.mənt/',
          tip: {
            vi: 'Nhấn FORS trong "enforcement" và POW trong "empowerment".',
            en: 'Stress FORS in "enforcement" and POW in "empowerment".',
          },
          example: 'enforcement · empowerment · charter · consent',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Moderator Lin',
          text: 'Many citizens worry that a global digital rights charter will sound inspiring yet lack teeth.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Agreed—only independent enforcement and plain-language informed consent can turn principles into data sovereignty.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Moderator Lin',
          text: 'And how should the charter tackle automated scoring and disinformation without censoring healthy debate?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Require human redress against algorithmic bias, and dial down algorithmic amplification of coordinated falsehoods.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Moderator Lin',
          text: 'What can ordinary residents do locally rather than waiting for giant platforms to reform?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Grassroots fact-checking, circular-economy habits, and civic empowerment show global responsibility starts at home.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Điều phối viên Lin và ghi âm thông điệp 1 phút chốt lại quyền & trách nhiệm công dân số.',
          en: 'Complete all 6 town hall turns with Moderator Lin and record a 1-minute closing statement on digital citizenship.',
        },
      ],
      voicePromptEn: 'Effective digital charters pair strict enforcement of consent with human redress and genuine grassroots empowerment.',
      voicePromptVi: 'Các hiến chương số hiệu quả kết hợp thực thi nghiêm minh sự đồng thuận với cơ chế khắc phục bởi con người và trao quyền từ cơ sở.',
      nextDayTeaser: {
        vi: 'Tuần 356: Checkpoint 32 · Ôn tập C1 Tuần 347–355!',
        en: 'Week 356: Checkpoint 32 · C1 Weeks 347–355 Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm Toàn cầu về Hiến chương Quyền số & Trách nhiệm công dân do Điều phối viên Lin dẫn dắt.',
          en: 'Global Civic Town Hall moderated by Lin reviewing a Digital Rights Charter and global ethics.',
        },
        partnerName: 'Moderator Lin',
        learnerRole: 'Đại biểu Công dân số (Digital Civic Advocate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to our Global Town Hall. Skeptics say digital charters sound noble on paper but fail to stop commercial surveillance. Your take?',
            vi: 'Chào mừng đến Tọa đàm Toàn cầu. Nhiều người hoài nghi hiến chương số nghe hay trên giấy nhưng không ngăn được giám sát thương mại. Ý kiến của bạn?',
          },
          {
            speaker: 'learner',
            en: 'Principles fail without enforcement. A credible charter must mandate plain-language informed consent and real data sovereignty so users control their digital footprint.',
            vi: 'Nguyên tắc sẽ thất bại nếu thiếu thực thi. Một hiến chương đáng tin phải bắt buộc sự đồng thuận dễ hiểu và chủ quyền dữ liệu thực chất để người dùng kiểm soát dấu chân số.',
            hint: {
              vi: 'Dùng "enforcement", "charter", "informed consent", "data sovereignty" và "digital footprint".',
              en: 'Use "enforcement", "charter", "informed consent", "data sovereignty", and "digital footprint".',
            },
          },
          {
            speaker: 'partner',
            en: 'Clear standard. Next, how do we curb disinformation and algorithmic bias without shutting down open civic advocacy?',
            vi: 'Tiêu chuẩn rõ đấy. Tiếp theo, làm sao kiềm chế tin sai lệch và thiên kiến thuật toán mà không bóp nghẹt tiếng nói vận động công dân?',
          },
          {
            speaker: 'learner',
            en: 'Target design, not peaceful voices: curb outrage-driven algorithmic amplification, pierce opacity with audits, and guarantee due process plus human redress.',
            vi: 'Hãy nhắm vào thiết kế chứ không phải tiếng nói ôn hòa: giảm khuếch đại thuật toán theo sự phẫn nộ, mở hộp đen bằng kiểm toán, và bảo đảm quy trình công bằng cùng khắc phục bởi con người.',
            hint: {
              vi: 'Nhắc tới "algorithmic amplification", "opacity", "due process" và "redress".',
              en: 'Reference "algorithmic amplification", "opacity", "due process", and "redress".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, what connects online rights with broader global responsibility—like climate and sustainability?',
            vi: 'Cuối cùng, điều gì gắn kết quyền trên mạng với trách nhiệm toàn cầu rộng lớn hơn—như khí hậu và phát triển bền vững?',
          },
          {
            speaker: 'learner',
            en: 'Both rest on intergenerational civic duty: grassroots solidarity and empowerment scale individual restraint into collective circular-economy action.',
            vi: 'Cả hai đều đặt trên bổn phận công dân liên thế hệ: đoàn kết từ cơ sở và sự trao quyền giúp nhân rộng sự tự kiềm chế cá nhân thành hành động kinh tế tuần hoàn tập thể.',
            hint: {
              vi: 'Dùng "intergenerational", "civic duty", "grassroots solidarity", "empowerment" và "circular-economy".',
              en: 'Unite "intergenerational", "civic duty", "grassroots solidarity", "empowerment", and "circular-economy".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_356 = buildWeekLessons({
  weekNumber: 356,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 32 · Ôn tập C1 Tuần 347–355',
  weekTitleEn: 'Checkpoint 32 · C1 Weeks 347–355 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint32-public-policy-institutional-trust',
      title: {
        vi: 'Ôn tập C1 (1/5): Quản trị công, Chính sách & Niềm tin thể chế',
        en: 'C1 Review 1: Public Policy, Transparency & Trust',
      },
      subtitle: {
        vi: 'governance, legitimacy, public-private, fiscal',
        en: 'Synthesize institutional reform, budgeting, and digital gov',
      },
      goal: {
        vi: 'Hệ thống hóa vốn từ C1 giai đoạn Tuần 347–355 về thể chế công, tài khóa minh bạch và hợp tác công–tư hiệu quả.',
        en: 'Consolidate C1 Weeks 347–355 mastery across public governance, fiscal clarity, and institutional legitimacy.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 32 (Tuần 356) — tuần tổng ôn chặng Tuần 347–355! Năm ngày đầu của tuần này giúp bạn nối liền mạch các chủ đề chính sách công, chính phủ số, đối ngoại đa phương, hội nhập ASEAN và quyền công dân số ở chuẩn C1.',
        en: 'Welcome to Checkpoint 32! Week 356 consolidates C1 Weeks 347–355 by weaving public governance, digital infrastructure, multilateral diplomacy, ASEAN connectivity, and civic ethics into one fluent repertoire.',
      },
      vocab: [
        {
          en: 'governance',
          ipa: '/ˈɡʌv.ɚ.nəns/',
          vi: 'nền quản trị, hệ thống quy tắc và cách thức điều hành tổ chức hoặc quốc gia',
          example: 'Transparent data governance ensures public agencies earn trust before rolling out smart infrastructure.',
          exampleVi: 'Quản trị dữ liệu minh bạch bảo đảm cơ quan công giành được lòng tin trước khi triển khai hạ tầng thông minh.',
        },
        {
          en: 'legitimacy',
          ipa: '/lɪˈdʒɪt̬.ə.mə.si/',
          vi: 'tính chính danh, uy tín hợp pháp được công chúng tin phục',
          example: 'Policy legitimacy rests equally on measurable results and fair, explainable procedures.',
          exampleVi: 'Tính chính danh của chính sách dựa đồng đều trên kết quả đo lường được và quy trình công bằng có thể giải trình.',
        },
        {
          en: 'public-private',
          ipa: '/ˌpʌb.lɪk ˈpraɪ.vət/',
          vi: 'công–tư (mô hình phối hợp nguồn lực giữa nhà nước và doanh nghiệp tư nhân)',
          example: 'Well-audited public-private partnerships accelerated rural fiber expansion without inflating debt.',
          exampleVi: 'Các dự án hợp tác công–tư được kiểm toán tốt đã đẩy nhanh phủ cáp quang nông thôn mà không làm phình nợ công.',
        },
        {
          en: 'fiscal',
          ipa: '/ˈfɪs.kəl/',
          vi: 'thuộc về tài khóa, thu chi ngân sách và thuế khóa nhà nước',
          example: 'Open-data procurement dashboards enforce fiscal discipline across municipal infrastructure grants.',
          exampleVi: 'Bảng dữ liệu mở về mua sắm công củng cố kỷ luật tài khóa cho các gói tài trợ hạ tầng đô thị.',
        },
      ],
      patterns: [
        {
          en: 'Sound [governance] combines [fiscal] discipline and transparent [public-private] oversight to sustain democratic [legitimacy].',
          vi: 'Nền [quản trị] vững chắc kết hợp kỷ luật [tài khóa] với cơ chế giám sát [công–tư] minh bạch để duy trì [tính chính danh] lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'governance /ˈɡʌv.ɚ.nəns/ · fiscal /ˈfɪs.kəl/',
          ipa: '/ˈɡʌv.ɚ.nəns · ˈfɪs.kəl/',
          tip: {
            vi: 'Đọc "governance" là GUV-er-nuhns (nhấn GUV); giữ âm /sk/ gọn trong "fiscal".',
            en: 'Pronounce "governance" as GUV-er-nuhns and keep a crisp /sk/ cluster in "fiscal".',
          },
          example: 'governance · legitimacy · public-private · fiscal',
        },
      ],
      audioLines: [
        'Checkpoint 32 begins by linking institutional design across every civic and economic topic in Weeks 347–355.',
        'Whether managing municipal budgets or public-private tech rollouts, transparent governance lowers corruption risk.',
        'Citizens tolerate difficult fiscal choices far better when oversight rules apply impartially.',
        'Durable legitimacy grows whenever digital convenience reinforces rather than bypasses public accountability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và tự tóm tắt thành tiếng mối liên kết giữa kỷ luật tài khóa, dữ liệu mở và niềm tin thể chế.',
          en: 'Listen and summarize aloud how fiscal transparency, open data, and institutional trust reinforce one another.',
        },
      ],
      voicePromptEn: 'Transparent fiscal governance and accountable public-private oversight anchor institutional legitimacy in the digital era.',
      voicePromptVi: 'Quản trị tài khóa minh bạch và giám sát hợp tác công–tư có trách nhiệm là điểm tựa cho tính chính danh thể chế trong kỷ nguyên số.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ôn tập Ngoại giao đa phương & Bài kiểm tra Nghe Checkpoint 32!',
        en: 'Day 2: Reviewing diplomacy & Checkpoint 32 Critical Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint32-diplomacy-critical-listening',
      title: {
        vi: 'Ôn tập C1 (2/5): Ngoại giao đa phương & Nghe hiểu phản biện',
        en: 'C1 Review 2: Diplomacy, Treaties & Critical Listening',
      },
      subtitle: {
        vi: 'nuance, caveat, sovereign, arbitration',
        en: 'Catch hedged diplomatic language and caveats at native speed',
      },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe Checkpoint 32 bằng cách bắt chính xác sắc thái rào đón, điều kiện ngoại giao và giải quyết tranh chấp.',
        en: 'Pass the Checkpoint 32 listening check by decoding diplomatic caveats, hedging, and dispute mechanisms.',
      },
      intro: {
        vi: 'Trong diễn văn ngoại giao và báo cáo chính sách quốc tế, thông điệp thật thường nằm ở các điều kiện rào đón (caveats) hoặc cụm từ trung tính đầy hàm ý. Ngày 2 của Checkpoint 32 kiểm tra khả năng nghe tinh tế chuẩn C1.',
        en: 'In diplomatic briefings and summit readouts, crucial distinctions hide inside subtle caveats and neutral phrasing. Day 2 tests your C1 critical listening across Weeks 347–355 themes.',
      },
      vocab: [
        {
          en: 'nuance',
          ipa: '/ˈnuː.ɑːns/',
          vi: 'sắc thái tinh tế về nghĩa, ngữ điệu hoặc lập trường ngoại giao',
          example: 'Interpreters must preserve every diplomatic nuance between "regret" and "condemn" in treaty drafts.',
          exampleVi: 'Phiên dịch viên phải giữ trọn mọi sắc thái ngoại giao giữa từ "lấy làm tiếc" và "lên án" trong dự thảo hiệp ước.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'điều kiện lưu ý, ngoại lệ đi kèm để tránh hiểu sai cam kết',
          example: 'The trade ministry endorsed the tariff schedule with one caveat regarding transition assistance.',
          exampleVi: 'Bộ thương mại tán thành biểu thuế với một điều kiện lưu ý về gói hỗ trợ chuyển đổi.',
        },
        {
          en: 'sovereign',
          ipa: '/ˈsɑːv.rən/',
          vi: 'có chủ quyền độc lập, tự quyết',
          example: 'Multilateral arbitration respects sovereign equality regardless of a state’s geographic size.',
          exampleVi: 'Cơ chế trọng tài đa phương tôn trọng quyền bình đẳng chủ quyền bất kể quy mô lãnh thổ quốc gia.',
        },
        {
          en: 'arbitration',
          ipa: '/ˌɑːr.bəˈtreɪ.ʃən/',
          vi: 'phân xử trọng tài độc lập (giải quyết tranh chấp theo luật quốc tế hoặc thương mại)',
          example: 'Binding commercial arbitration gives cross-border investors predictable dispute resolution.',
          exampleVi: 'Trọng tài thương mại có tính ràng buộc mang lại cơ chế giải quyết tranh chấp dự đoán được cho nhà đầu tư xuyên biên giới.',
        },
      ],
      patterns: [
        {
          en: 'Catching each diplomatic [nuance] and [caveat] reveals how [sovereign] partners balance compromise with rules-based [arbitration].',
          vi: 'Bắt được từng [sắc thái] và [điều kiện lưu ý] ngoại giao giúp thấy cách các đối tác [có chủ quyền] cân bằng nhượng bộ với [phân xử trọng tài] theo luật lệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/ · arbitration /ˌɑːr.bəˈtreɪ.ʃən/',
          ipa: '/ˈkæv.i.æt · ˌɑːr.bəˈtreɪ.ʃən/',
          tip: {
            vi: 'Đọc "caveat" là KAV-ee-at (3 âm tiết, âm đầu /kæv/); nhấn TRAY trong "arbitration".',
            en: 'Pronounce "caveat" in 3 syllables (KAV-ee-at) and stress TRAY in "arbitration".',
          },
          example: 'caveat · arbitration · nuance · sovereign',
        },
      ],
      audioLines: [
        'At C1 level, diplomatic listening means hearing what a carefully worded caveat quietly leaves open.',
        'Whether covering Track-Two mediation, tariffs, or climate pledges, tone signals room for compromise.',
        'Sovereign states often favor binding arbitration when bilateral stalemates threaten shipping or trade.',
        'Test your ear across three rapid Checkpoint 32 briefings right now.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 tình huống phân tích tổng hợp và hoàn thành bài kiểm tra Listening Quiz Checkpoint 32.',
          en: 'Listen to the 3 integrated Checkpoint 32 clips and complete the comprehension quiz.',
        },
      ],
      voicePromptEn: 'Listening for subtle caveats and diplomatic nuance shows how sovereign nations balance compromise with rules-based arbitration.',
      voicePromptVi: 'Lắng nghe những điều kiện lưu ý tinh tế và sắc thái ngoại giao cho thấy cách các quốc gia có chủ quyền cân bằng nhượng bộ với phân xử theo luật lệ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập Hội nhập ASEAN & Kết nối khu vực!',
        en: 'Day 3: Reviewing ASEAN connectivity and regional resilience!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Bài kiểm tra nghe Checkpoint 32: Nghe kỹ 3 bản tin xuyên chủ đề (Quản trị số, Ngoại giao & ASEAN) và chọn đáp án đúng.',
          en: 'Checkpoint 32 Listening Check: Listen to each cross-topic briefing and choose the most accurate option.',
        },
        items: [
          {
            id: 'w356d2-q1',
            audioText: 'Yes, the city’s new permit portal trimmed average approval times in half, yet elderly applicants without smartphones had to hire private middlemen—turning convenience into an equity gap.',
            question: {
              vi: 'Hạn chế ẩn sau tốc độ xử lý nhanh gấp đôi của cổng cấp phép mới là gì?',
              en: 'What hidden drawback accompanied the faster permit portal?',
            },
            options: [
              'City clerks refused to adopt digital signatures',
              'Elderly residents without smartphones had to pay middlemen, creating an equity gap',
              'Server outages doubled approval times during holidays',
              'The portal failed to integrate procurement records',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người cao tuổi không có điện thoại thông minh phải thuê dịch vụ trung gian, tạo ra khoảng cách bất bình đẳng.',
              en: 'Residents without smartphones relied on paid middlemen, creating an equity gap.',
            },
          },
          {
            id: 'w356d2-q2',
            audioText: 'While the joint communiqué hailed climate solidarity, three major donors attached a caveat making new adaptation grants contingent on separate parliamentary ratification next year.',
            question: {
              vi: 'Điều kiện lưu ý (caveat) của ba nước tài trợ lớn ảnh hưởng thế nào đến cam kết khí hậu?',
              en: 'How does the donors’ caveat affect the climate adaptation grants?',
            },
            options: [
              'The funds are guaranteed to arrive within forty-eight hours',
              'New grants depend on separate parliamentary ratification next year',
              'Developing nations must match every grant with fossil-fuel tariffs',
              'The communiqué cancelled all bilateral climate talks',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khoản tài trợ mới phụ thuộc vào cuộc phê chuẩn riêng của quốc hội các nước tài trợ vào năm sau.',
              en: 'The grants depend on separate parliamentary ratification next year.',
            },
          },
          {
            id: 'w356d2-q3',
            audioText: 'Tariff rates across the ASEAN corridor dropped near zero years ago, yet exporters still lose two days per shipment because phytosanitary certificates aren’t harmonized digitally at the border.',
            question: {
              vi: 'Vì sao hàng xuất khẩu dọc hành lang ASEAN vẫn mất thêm hai ngày dù thuế suất gần bằng 0?',
              en: 'Why do shipments along the ASEAN corridor still lose two days despite near-zero tariffs?',
            },
            options: [
              'Phytosanitary certificates are not yet digitally harmonized across borders',
              'Truck drivers prefer overnight routes to avoid daytime traffic',
              'QR fintech payments charge excessive currency fees',
              'Upstream river levels slow down maritime container ships',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Giấy chứng nhận kiểm dịch thực vật chưa được hài hòa hóa điện tử giữa các cửa khẩu biên giới.',
              en: 'Phytosanitary certificates lack digital cross-border harmonization.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint32-asean-regional-connectivity',
      title: {
        vi: 'Ôn tập C1 (3/5): Hội nhập ASEAN & Phát triển bền vững khu vực',
        en: 'C1 Review 3: ASEAN Integration & Regional Resilience',
      },
      subtitle: {
        vi: 'synergy, subregional, value chain, asymmetry',
        en: 'Connect trade corridors, clean grids, and Mekong resilience',
      },
      goal: {
        vi: 'Tổng hợp linh hoạt các khái niệm hợp tác ASEAN, chuỗi giá trị khu vực và cân bằng chênh lệch phát triển ở trình độ C1.',
        en: 'Synthesize ASEAN value chains, subregional resource sharing, and balanced growth strategies at C1 level.',
      },
      intro: {
        vi: 'Ngày 3 của Checkpoint 32 ôn tập sâu trục hợp tác khu vực: làm sao để các hành lang kinh tế, lưới điện sạch và quản trị sông Mê Kông bổ trợ lẫn nhau thành sức mạnh chung của ASEAN?',
        en: 'Day 3 consolidates regional cooperation: how clean-energy corridors, harmonized customs, and Mekong basin stewardship generate lasting ASEAN synergy.',
      },
      vocab: [
        {
          en: 'synergy',
          ipa: '/ˈsɪn.ɚ.dʒi/',
          vi: 'sự cộng hưởng (tác động tổng hợp lớn hơn tổng từng phần riêng lẻ)',
          example: 'Linking solar farms in Laos with industrial grids in Vietnam creates genuine regional energy synergy.',
          exampleVi: 'Kết nối trang trại điện mặt trời ở Lào với lưới điện công nghiệp tại Việt Nam tạo ra sự cộng hưởng năng lượng khu vực.',
        },
        {
          en: 'subregional',
          ipa: '/ˌsʌb.riːˈdʒən.əl/',
          vi: 'thuộc tiểu vùng (hợp tác nhóm nhỏ các nước có chung địa lý như Tiểu vùng Mê Kông)',
          example: 'Subregional water-data networks complement broader ASEAN summits with practical local action.',
          exampleVi: 'Các mạng lưới dữ liệu nước tiểu vùng bổ trợ cho hội nghị cấp cao ASEAN bằng hành động địa phương thiết thực.',
        },
        {
          en: 'value chain',
          ipa: '/ˈvæl.juː tʃeɪn/',
          vi: 'chuỗi giá trị (toàn bộ các công đoạn từ thiết kế, linh kiện, sản xuất đến phân phối)',
          example: 'Training semiconductor engineers helps domestic firms climb higher up the regional value chain.',
          exampleVi: 'Đào tạo kỹ sư bán dẫn giúp doanh nghiệp trong nước vươn lên nấc cao hơn trong chuỗi giá trị khu vực.',
        },
        {
          en: 'asymmetry',
          ipa: '/eɪˈsɪm.ə.tri/',
          vi: 'sự bất đối xứng, chênh lệch về năng lực, quy mô hoặc vị thế giữa các bên',
          example: 'Cohesive regional standards help cushion power asymmetry when small economies negotiate global trade terms.',
          exampleVi: 'Các tiêu chuẩn khu vực gắn kết giúp giảm nhẹ sự bất đối xứng quyền lực khi nước nhỏ đàm phán thương mại toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'Pooling [subregional] infrastructure builds industrial [synergy], helping smaller economies climb the [value chain] despite market [asymmetry].',
          vi: 'Cộng hưởng hạ tầng [tiểu vùng] tạo ra [sức mạnh tổng hợp] công nghiệp, giúp các nền kinh tế nhỏ vươn lên trong [chuỗi giá trị] bất chấp [sự bất đối xứng] thị trường.',
        },
      ],
      pronunciation: [
        {
          sound: 'synergy /ˈsɪn.ɚ.dʒi/ · asymmetry /eɪˈsɪm.ə.tri/',
          ipa: '/ˈsɪn.ɚ.dʒi · eɪˈsɪm.ə.tri/',
          tip: {
            vi: 'Nhấn SIN trong "synergy" và SIM trong "asymmetry" (ay-SIM-uh-tree).',
            en: 'Stress SIN in "synergy" and SIM in "asymmetry".',
          },
          example: 'synergy · subregional · value chain · asymmetry',
        },
      ],
      audioLines: [
        'Individual Southeast Asian economies face sharp size asymmetry alongside global trading giants.',
        'By coordinating subregional power grids and logistics corridors, neighbors turn proximity into real synergy.',
        'Climbing up the clean-tech value chain requires both local engineering talent and harmonized cross-border rules.',
        'Vietnam’s balanced diplomacy links domestic resilience directly with stronger ASEAN cohesion.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và thu âm 1 đoạn ngắn về cách Việt Nam có thể vươn lên nấc cao hơn trong chuỗi giá trị ASEAN.',
          en: 'Listen and record a short reflection on how Vietnam can move up the regional value chain.',
        },
      ],
      voicePromptEn: 'Regional energy synergy and harmonized trade corridors help ASEAN overcome asymmetry and climb higher up the global value chain.',
      voicePromptVi: 'Sự cộng hưởng năng lượng khu vực và hành lang thương mại hài hòa giúp ASEAN vượt qua bất đối xứng và vươn lên cao hơn trong chuỗi giá trị toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập Quyền công dân số, Dữ liệu & Đạo đức toàn cầu!',
        en: 'Day 4: Reviewing digital citizenship, provenance, and global ethics!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint32-digital-rights-civic-ethics',
      title: {
        vi: 'Ôn tập C1 (4/5): Quyền công dân số, Dữ liệu & Đạo đức toàn cầu',
        en: 'C1 Review 4: Digital Citizenship, AI Governance & Ethics',
      },
      subtitle: {
        vi: 'agency, jurisdiction, provenance, steward',
        en: 'Unite informational autonomy, content verification, and civic duty',
      },
      goal: {
        vi: 'Diễn đạt chặt chẽ mối quan hệ giữa quyền tự quyết cá nhân, thẩm quyền pháp lý xuyên biên giới và kiểm chứng nguồn gốc nội dung số.',
        en: 'Articulate how user agency, cross-border jurisdiction, and content provenance safeguard digital societies.',
      },
      intro: {
        vi: 'Ngày 4 của Checkpoint 32 xâu chuỗi các bài học về quyền riêng tư, tin giả AI, công bằng thuật toán và trách nhiệm toàn cầu. Làm sao bảo vệ quyền tự quyết của công dân khi nền tảng công nghệ hoạt động xuyên biên giới?',
        en: 'Day 4 synthesizes digital rights, AI-era information integrity, and global responsibility. How do citizens retain genuine agency when platforms operate across jurisdictions?',
      },
      vocab: [
        {
          en: 'agency',
          ipa: '/ˈeɪ.dʒən.si/',
          vi: 'quyền tự chủ, năng lực chủ động lựa chọn và tác động của cá nhân',
          example: 'Transparent recommendation controls restore user agency over what appears on daily feeds.',
          exampleVi: 'Các nút điều chỉnh gợi ý minh bạch giúp khôi phục quyền tự chủ của người dùng trước bảng tin hằng ngày.',
        },
        {
          en: 'jurisdiction',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən/',
          vi: 'phạm vi thẩm quyền tài phán và thực thi pháp luật của một cơ quan hoặc quốc gia',
          example: 'Cross-border cloud servers complicate legal jurisdiction when enforcing personal data fines.',
          exampleVi: 'Máy chủ đám mây xuyên biên giới làm phức tạp thẩm quyền pháp lý khi thực thi phạt vi phạm dữ liệu cá nhân.',
        },
        {
          en: 'provenance',
          ipa: '/ˈprɑː.və.nəns/',
          vi: 'nguồn gốc xuất xứ xác thực của thông tin, hình ảnh hoặc dữ liệu',
          example: 'Cryptographic provenance tags help journalists verify whether crisis footage is authentic or synthetic.',
          exampleVi: 'Thẻ xác thực nguồn gốc mật mã giúp nhà báo kiểm chứng video khủng hoảng là thật hay tổng hợp nhân tạo.',
        },
        {
          en: 'steward',
          ipa: '/ˈstuː.ɚd/',
          vi: 'người hoặc tổ chức có trách nhiệm gìn giữ, bảo quản nguồn lực chung cẩn trọng',
          example: 'Public agencies must act as careful stewards of biometric records rather than commercial brokers.',
          exampleVi: 'Cơ quan công quyền phải đóng vai trò người gìn giữ cẩn trọng hồ sơ sinh trắc học thay vì bên môi giới thương mại.',
        },
      ],
      patterns: [
        {
          en: 'Acting as accountable data [stewards] across legal [jurisdictions] preserves human [agency] and protects media [provenance].',
          vi: 'Hành xử như những người [gìn giữ] dữ liệu có trách nhiệm qua các [thẩm quyền pháp lý] giúp bảo toàn [quyền tự chủ] con người và bảo vệ [nguồn gốc xác thực] thông tin.',
        },
      ],
      pronunciation: [
        {
          sound: 'jurisdiction /ˌdʒʊr.ɪsˈdɪk.ʃən/ · provenance /ˈprɑː.və.nəns/',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən · ˈprɑː.və.nəns/',
          tip: {
            vi: 'Nhấn DIK trong "jurisdiction" và PRAH trong "provenance" (PRAH-vuh-nuhns).',
            en: 'Stress DIK in "jurisdiction" and PRAH in "provenance".',
          },
          example: 'jurisdiction · provenance · agency · steward',
        },
      ],
      audioLines: [
        'When synthetic audio and video look indistinguishable from reality, verifying provenance becomes urgent.',
        'Citizens retain meaningful agency only when platforms offer real choices instead of manipulative defaults.',
        'Because online harms cross borders instantly, governments need clear cooperation across legal jurisdictions.',
        'Ultimately, institutions and tech leaders alike must behave as ethical stewards of both truth and ecosystems.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 lý do vì sao xác thực nguồn gốc (provenance) ngày càng quan trọng trong kỷ nguyên AI tạo sinh.',
          en: 'Listen and explain aloud why digital provenance matters more than ever in an age of synthetic media.',
        },
      ],
      voicePromptEn: 'Protecting human agency in an era of cross-border platforms demands clear jurisdiction, media provenance, and ethical data stewards.',
      voicePromptVi: 'Bảo vệ quyền tự chủ con người trong thời đại nền tảng xuyên biên giới đòi hỏi thẩm quyền pháp lý rõ ràng, nguồn gốc truyền thông xác thực và người gìn giữ dữ liệu có đạo đức.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp diễn ngôn công dân toàn cầu chuẩn C1!',
        en: 'Day 5: Synthesizing C1 civic, diplomatic, and ethical fluency!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint32-c1-civic-synthesis',
      title: {
        vi: 'Ôn tập C1 (5/5): Tổng hợp diễn ngôn công dân toàn cầu chuẩn C1',
        en: 'C1 Review 5: Synthesizing Global Civic & Policy Fluency',
      },
      subtitle: {
        vi: 'articulate, coherence, synthesis, diplomatic',
        en: 'Deliver a polished 2-minute policy synthesis across Weeks 347–355',
      },
      goal: {
        vi: 'Kết hợp mạch lạc các lớp chủ đề từ quản trị nội địa, liên kết khu vực đến trách nhiệm toàn cầu trong bài nói chuẩn C1 tự nhiên.',
        en: 'Weave domestic governance, regional integration, and global digital responsibility into one cohesive C1 talk.',
      },
      intro: {
        vi: 'Ngày 5 là buổi diễn tập tổng lực trước khi bước vào Speed Drill và Hội đồng Checkpoint 32. Hãy kết nối sợi chỉ đỏ xuyên suốt Tuần 347–355: niềm tin thể chế bên trong, hợp tác có nguyên tắc bên ngoài, và đạo đức số vì tương lai chung.',
        en: 'Day 5 bridges the review days into your Checkpoint 32 Speed Drill and Capstone Forum. Connect the common thread of Weeks 347–355: accountable institutions at home, principled regionalism abroad, and responsible digital citizenship.',
      },
      vocab: [
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt rõ ràng, mạch lạc và sắc sảo các ý tưởng phức tạp',
          example: 'C1 speakers articulate policy trade-offs calmly without retreating into vague slogans.',
          exampleVi: 'Người nói trình độ C1 diễn đạt các đánh đổi chính sách bình tĩnh và mạch lạc mà không sa vào khẩu hiệu chung chung.',
        },
        {
          en: 'coherence',
          ipa: '/koʊˈhɪr.əns/',
          vi: 'tính mạch lạc, gắn kết logic xuyên suốt bài nói hoặc chính sách',
          example: 'Policy coherence ensures climate goals align with customs rules rather than working at cross-purposes.',
          exampleVi: 'Tính nhất quán chính sách bảo đảm mục tiêu khí hậu đi cùng chiều với quy định hải quan thay vì triệt tiêu lẫn nhau.',
        },
        {
          en: 'synthesis',
          ipa: '/ˈsɪn.θə.sɪs/',
          vi: 'sự tổng hợp đa chiều thành nhận định mới súc tích',
          example: 'Her closing synthesis bridged domestic digital inclusion with ASEAN supply-chain competitiveness.',
          exampleVi: 'Phần tổng hợp kết bài của cô ấy nối liền bao trùm số trong nước với năng lực cạnh tranh chuỗi cung ứng ASEAN.',
        },
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo, chuẩn mực ngoại giao (kiên định nhưng tôn trọng và mang tính xây dựng)',
          example: 'A diplomatic tone invites tough feedback without alienating cautious stakeholders.',
          exampleVi: 'Giọng điệu chuẩn mực ngoại giao khuyến khích góp ý thẳng thắn mà không đẩy các bên thận trọng ra xa.',
        },
      ],
      patterns: [
        {
          en: 'True policy [coherence] requires an [articulate] [synthesis]—pairing domestic accountability with [diplomatic] regional partnership.',
          vi: '[Tính nhất quán] chính sách thực thụ đòi hỏi một sự [tổng hợp] [mạch lạc]—gắn trách nhiệm giải trình trong nước với hợp tác khu vực [khéo léo].',
        },
      ],
      pronunciation: [
        {
          sound: 'articulate /ɑːrˈtɪk.jə.lət/ · coherence /koʊˈhɪr.əns/',
          ipa: '/ɑːrˈtɪk.jə.lət · koʊˈhɪr.əns/',
          tip: {
            vi: 'Tính từ "articulate" kết thúc bằng /-lət/ (rõ ràng); động từ mới đọc /-leɪt/.',
            en: 'As an adjective, "articulate" ends in /-lət/ (whereas the verb ends in /-leɪt/).',
          },
          example: 'articulate · coherence · synthesis · diplomatic',
        },
      ],
      audioLines: [
        'Across Weeks 347 to 355, one theme repeats: trust is built through verifiable systems, not slogans.',
        'Domestically, interoperable portals and open procurement earn legitimacy only when they stay equitable.',
        'Regionally, ASEAN centrality and Mekong stewardship show how middle powers turn dialogue into resilience.',
        'Globally, defending digital rights and intergenerational climate duty makes every citizen a co-author of the future.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 90 giây kết nối 3 tầng: Chính phủ số trong nước — Hợp tác ASEAN — Công dân số toàn cầu.',
          en: 'Listen and record a 90-second synthesis linking digital governance, ASEAN cohesion, and global digital responsibility.',
        },
      ],
      voicePromptEn: 'Policy coherence connects domestic transparency, diplomatic ASEAN stewardship, and responsible digital citizenship into one articulate synthesis.',
      voicePromptVi: 'Tính nhất quán chính sách kết nối minh bạch trong nước, vai trò điều phối ASEAN khéo léo và quyền công dân số có trách nhiệm thành một tổng thể mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Checkpoint 32 Speed Drill tổng hợp phản xạ C1 trong 8 giây!',
        en: 'Day 6: Checkpoint 32 Integrated Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint32-integrated-speed-drill',
      title: {
        vi: 'Checkpoint 32 Speed Drill: Phản xạ tổng hợp Chính sách & Toàn cầu C1',
        en: 'Checkpoint 32 Speed Drill: Integrated C1 Policy & Global Reflex',
      },
      subtitle: {
        vi: 'trade-off, consensus-building, reconcile, principled',
        en: 'Switch seamlessly across governance, ASEAN, and digital ethics in 8s',
      },
      goal: {
        vi: 'Ứng biến nhanh trong 8 giây trước các câu hỏi tổng hợp xuyên chủ đề Tuần 347–355 với lập trường cân bằng, có nguyên tắc.',
        en: 'Deliver sharp, principled 8-second answers across Checkpoint 32 themes.',
      },
      intro: {
        vi: 'Bước vào bài Speed Drill tổng kết của Checkpoint 32! Ba câu hỏi hôm nay kiểm tra phản xạ chuyển đề tài tức thì giữa chính phủ số, ngoại giao khu vực và quyền công dân số trong đúng 8 giây.',
        en: 'Checkpoint 32 Speed Drill! Each prompt challenges you to pivot effortlessly across public governance, ASEAN strategy, and digital ethics within 8 seconds.',
      },
      vocab: [
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi (được mặt này thì phải cân đối nhượng lại phần ở mặt kia)',
          example: 'Every security measure involves a transparent trade-off between convenience and privacy safeguards.',
          exampleVi: 'Mọi biện pháp bảo mật đều đi kèm sự đánh đổi minh bạch giữa tiện lợi và rào chắn riêng tư.',
        },
        {
          en: 'consensus-building',
          ipa: '/kənˈsen.səs ˌbɪl.dɪŋ/',
          vi: 'quá trình xây dựng đồng thuận qua lắng nghe và điều chỉnh chung',
          example: 'Patient consensus-building kept diverse regional ministries aligned behind shared AI safety norms.',
          exampleVi: 'Quá trình xây dựng đồng thuận kiên nhẫn giữ các bộ ngành khu vực đi cùng hướng về chuẩn an toàn AI.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, hóa giải hai yêu cầu tưởng như mâu thuẫn nhau',
          example: 'Smart sandboxes reconcile rapid fintech innovation with strict consumer protection rules.',
          exampleVi: 'Khung thử nghiệm thông minh dung hòa đổi mới fintech nhanh chóng với quy định bảo vệ người tiêu dùng chặt chẽ.',
        },
        {
          en: 'principled',
          ipa: '/ˈprɪn.sə.pəld/',
          vi: 'có nguyên tắc, kiên định giá trị đạo đức hoặc luật lệ chung',
          example: 'Principled pragmatism avoids empty grandstanding while refusing to compromise core sovereignty.',
          exampleVi: 'Sự thực tế có nguyên tắc tránh phô trương rỗng tuếch nhưng không đánh đổi chủ quyền cốt lõi.',
        },
      ],
      patterns: [
        {
          en: 'Rather than ignoring the [trade-off], [principled] [consensus-building] helps leaders [reconcile] competing priorities cleanly.',
          vi: 'Thay vì phớt lờ [sự đánh đổi], quá trình [xây dựng đồng thuận] [có nguyên tắc] giúp lãnh đạo [dung hòa] các ưu tiên cạnh tranh một cách rành mạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/ · principled /ˈprɪn.sə.pəld/',
          ipa: '/ˈrek.ən.saɪl · ˈprɪn.sə.pəld/',
          tip: {
            vi: 'Đọc "reconcile" là REK-uhn-syl; giữ âm cuối /-pəld/ gọn nhẹ trong "principled" (không tách thêm âm tiết thừa).',
            en: 'Say "reconcile" as REK-uhn-syl and keep "principled" crisp at the ending /-pəld/.',
          },
          example: 'reconcile · principled · trade-off · consensus-building',
        },
      ],
      audioLines: [
        'Checkpoint drills test whether C1 vocabulary holds steady when topics shift from portals to geopolitics.',
        'Naming the real trade-off immediately signals analytical maturity to any international panel.',
        'Principled consensus-building seeks practical rules that reconcile innovation, sovereignty, and fairness.',
        'Take a steady breath and deliver each answer cleanly within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill Checkpoint 32 trong 8 giây/câu và kiểm tra lại độ tự nhiên khi chuyển chủ đề.',
          en: 'Complete all 3 Checkpoint 32 Speed Drill prompts in 8 seconds each and check your topic transitions.',
        },
      ],
      voicePromptEn: 'Principled consensus-building names each policy trade-off honestly and reconciles innovation with public trust.',
      voicePromptVi: 'Việc xây dựng đồng thuận có nguyên tắc gọi tên thẳng thắn từng đánh đổi chính sách và dung hòa đổi mới với niềm tin công chúng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Diễn đàn Đánh giá C1 Checkpoint 32 cùng Tiến sĩ Clara Thorne!',
        en: 'Day 7: Checkpoint 32 C1 Global Governance Capstone Forum!',
      },
      speedDrill: [
        {
          id: 'w356-sd1',
          promptEn: 'How can a city reconcile rapid e-government rollout with strict privacy safeguards and equity?',
          promptVi: 'Thành phố dung hòa thế nào giữa triển khai chính phủ số nhanh với bảo mật riêng tư và công bằng tiếp cận?',
          sampleAnswerEn: 'Pair interoperable encryption and audit logs with offline service counters so efficiency never undermines institutional trust.',
          sampleAnswerVi: 'Kết hợp mã hóa liên thông và nhật ký kiểm toán với quầy hỗ trợ trực tiếp để hiệu suất không làm xói mòn niềm tin thể chế.',
          targetSeconds: 8,
        },
        {
          id: 'w356-sd2',
          promptEn: 'What helps a middle power protect strategic autonomy when global trade rules fracture?',
          promptVi: 'Điều gì giúp quốc gia tầm trung giữ tự chủ chiến lược khi luật lệ thương mại toàn cầu phân mảnh?',
          sampleAnswerEn: 'Diversified strategic partnerships, strong ASEAN cohesion, and steady defense of rules-based multilateralism.',
          sampleAnswerVi: 'Đa dạng hóa đối tác chiến lược, gắn kết nội khối ASEAN vững chắc và kiên trì bảo vệ chủ nghĩa đa phương dựa trên luật lệ.',
          targetSeconds: 8,
        },
        {
          id: 'w356-sd3',
          promptEn: 'What single duty unites digital citizenship with global sustainability in the coming decade?',
          promptVi: 'Bổn phận chung nào gắn kết quyền công dân số với phát triển bền vững toàn cầu trong thập kỷ tới?',
          sampleAnswerEn: 'Demanding verifiable provenance and algorithmic redress online while practicing intergenerational circular stewardship offline.',
          sampleAnswerVi: 'Đòi hỏi nguồn gốc xác thực và cơ chế khắc phục thuật toán trên mạng, đồng thời thực hành kinh tế tuần hoàn liên thế hệ ngoài đời.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint32-global-forum-roleplay',
      title: {
        vi: 'Checkpoint 32: Diễn đàn Toàn cầu & Chính sách C1',
        en: 'Checkpoint 32 Role-Play: C1 Global Governance & Civic Forum',
      },
      subtitle: {
        vi: 'mandate, bilateral, deliverable, accountable',
        en: '6-turn C1 capstone panel with Chair Dr. Clara Thorne',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc bài đánh giá tổng kết Checkpoint 32 cùng Chủ tọa Tiến sĩ Clara Thorne, kết nối trọn vẹn cải cách công, ngoại giao ASEAN và quyền công dân số.',
        en: 'Pass the Checkpoint 32 capstone forum with Dr. Clara Thorne by integrating public governance, ASEAN integration, and digital citizenship.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Ngày 7 Tuần 356 — bài đánh giá tổng kết Checkpoint 32! Bạn tham gia phiên tọa đàm cấp cao do Tiến sĩ Clara Thorne chủ trì để trình bày tầm nhìn liên kết giữa quản trị công minh bạch, hợp tác khu vực ASEAN và đạo đức công dân số chuẩn CEFR C1.',
        en: 'Congratulations on reaching the Checkpoint 32 Finale! You are a featured panelist at a high-level policy forum chaired by Dr. Clara Thorne, synthesizing Weeks 347–355 with authoritative CEFR C1 fluency.',
      },
      vocab: [
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'thẩm quyền và nhiệm vụ trọng tâm được giao phó để thực thi',
          example: 'The regional task force holds a clear mandate to harmonize cross-border data safeguards.',
          exampleVi: 'Nhóm đặc nhiệm khu vực nắm thẩm quyền rõ ràng để hài hòa hóa các rào chắn bảo vệ dữ liệu xuyên biên giới.',
        },
        {
          en: 'bilateral',
          ipa: '/ˌbaɪˈlæt̬.ɚ.əl/',
          vi: 'song phương (giữa hai quốc gia hoặc hai thực thể trực tiếp)',
          example: 'Focused bilateral energy links often serve as building blocks for wider ASEAN grid integration.',
          exampleVi: 'Các kết nối năng lượng song phương trọng điểm thường làm nền móng cho liên kết lưới điện ASEAN rộng lớn hơn.',
        },
        {
          en: 'deliverable',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl/',
          vi: 'kết quả đầu ra cụ thể, đo lường được cam kết bàn giao sau hội nghị hoặc dự án',
          example: 'Concrete deliverables like interoperable customs timelines matter far more than vague summit pledges.',
          exampleVi: 'Những kết quả đầu ra cụ thể như lộ trình hải quan liên thông có ý nghĩa hơn hẳn cam kết hội nghị chung chung.',
        },
        {
          en: 'accountable',
          ipa: '/əˈkaʊn.t̬ə.bəl/',
          vi: 'chịu trách nhiệm giải trình rõ ràng trước công chúng và luật lệ',
          example: 'Keeping public algorithms accountable protects civic agency without halting technological progress.',
          exampleVi: 'Giữ cho thuật toán công phải giải trình rõ ràng giúp bảo vệ quyền tự chủ công dân mà không kìm hãm tiến bộ công nghệ.',
        },
      ],
      patterns: [
        {
          en: 'With a clear [mandate] and measurable [deliverables], both [bilateral] pacts and multilateral institutions stay [accountable] to citizens.',
          vi: 'Với [thẩm quyền] rõ ràng và [kết quả đầu ra] đo lường được, cả thỏa thuận [song phương] lẫn thể chế đa phương đều giữ được [trách nhiệm giải trình] trước công dân.',
        },
      ],
      pronunciation: [
        {
          sound: 'deliverable /dɪˈlɪv.ɚ.ə.bəl/ · accountable /əˈkaʊn.t̬ə.bəl/',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl · əˈkaʊn.t̬ə.bəl/',
          tip: {
            vi: 'Nhấn LIV trong "deliverable" và KOUN trong "accountable".',
            en: 'Stress LIV in "deliverable" and KOUN in "accountable".',
          },
          example: 'deliverable · accountable · mandate · bilateral',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Clara Thorne',
          text: 'Welcome to Checkpoint 32. Looking across Weeks 347 to 355, what truly anchors institutional trust in the digital age?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Measurable deliverables: open-data procurement, interoperable portals, and offline equity so no citizen is shut out.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Clara Thorne',
          text: 'And internationally, how can ASEAN members safeguard sovereignty amidst rising trade friction?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'By pairing diversified bilateral and strategic partnerships with ASEAN centrality, harmonized corridors, and rules-based multilateralism.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Clara Thorne',
          text: 'Finally, what keeps AI tools and cross-border platforms accountable to ordinary citizens?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Plain-language consent, human redress against algorithmic bias, and grassroots civic empowerment backed by intergenerational duty.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại Checkpoint 32 cùng Tiến sĩ Clara Thorne và tự chấm điểm năng lực C1 toàn chặng Tuần 347–355.',
          en: 'Complete the 6-turn Checkpoint 32 Capstone Forum with Dr. Clara Thorne and self-assess your C1 mastery.',
        },
      ],
      voicePromptEn: 'Measurable deliverables, ASEAN centrality, and accountable digital charters unite domestic trust with principled global citizenship.',
      voicePromptVi: 'Những kết quả đầu ra đo lường được, vai trò trung tâm ASEAN và các hiến chương số có trách nhiệm giải trình kết nối niềm tin trong nước với công dân toàn cầu có nguyên tắc.',
      nextDayTeaser: {
        vi: 'Hoàn thành Checkpoint 32! Sẵn sàng chinh phục chặng C1 nâng cao tiếp theo!',
        en: 'Checkpoint 32 complete! Ready to advance into the next C1 milestone!',
      },
      rolePlay: {
        scenario: {
          vi: 'Diễn đàn Tổng kết Checkpoint 32 do Tiến sĩ Clara Thorne chủ trì (tổng hợp Tuần 347–355: Quản trị công, Ngoại giao, ASEAN & Công dân số).',
          en: 'Checkpoint 32 Capstone C1 Forum chaired by Dr. Clara Thorne integrating Weeks 347–355 across governance, diplomacy, ASEAN, and digital ethics.',
        },
        partnerName: 'Dr. Clara Thorne',
        learnerRole: 'Diễn giả Chính sách C1 (Featured C1 Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to our Checkpoint 32 panel. Starting domestically, why do many flashy e-government launches fail to build lasting institutional trust?',
            vi: 'Chào mừng đến tọa đàm Checkpoint 32. Bắt đầu từ trong nước, vì sao nhiều cổng chính phủ số hào nhoáng vẫn thất bại trong việc tạo niềm tin thể chế bền vững?',
          },
          {
            speaker: 'learner',
            en: 'Because speed without oversight is fragile: citizens trust systems backed by open-data auditability, interoperability that cuts red tape, and equitable offline access.',
            vi: 'Bởi tốc độ thiếu giám sát rất mong manh: người dân chỉ tin những hệ thống có khả năng kiểm toán dữ liệu mở, liên thông giảm thủ tục rườm rà và tiếp cận trực tiếp công bằng.',
            hint: {
              vi: 'Dùng "auditability", "interoperability", "red tape" và "equitable".',
              en: 'Use "auditability", "interoperability", "red tape", and "equitable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong synthesis. Turning outward, how does Vietnam turn ASEAN centrality and regional integration into tangible deliverables?',
            vi: 'Tổng hợp sắc sảo đấy. Hướng ra bên ngoài, Việt Nam biến vai trò trung tâm ASEAN và hội nhập khu vực thành kết quả cụ thể ra sao?',
          },
          {
            speaker: 'learner',
            en: 'Through principled pragmatism: pairing diversified strategic partnerships with harmonized trade facilitation, clean corridors, and transparent Mekong hydrological stewardship.',
            vi: 'Thông qua sự thực tế có nguyên tắc: kết hợp đối tác chiến lược đa dạng với tạo thuận lợi thương mại hài hòa, hành lang sạch và quản trị thủy văn Mê Kông minh bạch.',
            hint: {
              vi: 'Nhắc tới "strategic partnerships", "trade facilitation", "corridors" và "hydrological stewardship".',
              en: 'Include "strategic partnerships", "trade facilitation", "corridors", and "hydrological stewardship".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, what clear mandate should a global digital charter carry to protect citizens in the decade ahead?',
            vi: 'Cuối cùng, một hiến chương số toàn cầu cần mang thẩm quyền cốt lõi nào để bảo vệ công dân trong thập kỷ tới?',
          },
          {
            speaker: 'learner',
            en: 'It must keep platforms accountable—enforcing informed consent, provenance checks, and human redress against algorithmic bias while empowering grassroots intergenerational action.',
            vi: 'Nó phải buộc các nền tảng chịu trách nhiệm giải trình—thực thi đồng thuận minh bạch, kiểm chứng nguồn gốc và khắc phục thiên kiến thuật toán bởi con người, đồng thời trao quyền cho hành động liên thế hệ từ cơ sở.',
            hint: {
              vi: 'Dùng "accountable", "informed consent", "provenance", "redress" và "intergenerational".',
              en: 'Wrap up with "accountable", "informed consent", "provenance", "redress", and "intergenerational".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_352_TO_356: LessonDay[] = [
  ...WEEK_352,
  ...WEEK_353,
  ...WEEK_354,
  ...WEEK_355,
  ...WEEK_356,
];
