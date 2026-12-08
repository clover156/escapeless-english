import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_312 = buildWeekLessons({
  weekNumber: 312,
  level: 'Level B2→C1',
  weekTitleVi: 'Tài chính xanh, ESG & Phát triển doanh nghiệp bền vững',
  weekTitleEn: 'ESG, Green Finance & Sustainable Business',
  days: [
    {
      dayNumber: 1,
      slug: 'esg-materiality-stakeholder-value',
      title: {
        vi: 'Trọng yếu ESG & Giá trị dài hạn cho các bên liên quan',
        en: 'Framing ESG Materiality & Long-Term Stakeholder Value',
      },
      subtitle: {
        vi: 'materiality, decarbonization, fiduciary duty, stakeholder capitalism',
        en: 'Articulate why sustainability metrics are financially material at C1 level',
      },
      goal: {
        vi: 'Trình bày mạch lạc mối liên hệ giữa tính trọng yếu ESG (materiality), nghĩa vụ ủy thác và khả năng sinh lời dài hạn.',
        en: 'Explain how ESG materiality intersects with fiduciary duty and long-term enterprise value.',
      },
      intro: {
        vi: 'Ở trình độ C1, thảo luận về phát triển bền vững không còn dừng ở khẩu hiệu "bảo vệ môi trường", mà đòi hỏi ngôn ngữ tài chính và quản trị chính xác. Tuần 312 mở đầu với khái niệm tính trọng yếu ESG (ESG materiality) và vai trò của nó trong quyết định phân bổ vốn.',
        en: 'At C1 level, discussing sustainability moves beyond broad slogans into boardroom finance and governance. Day 1 introduces ESG materiality and how boards weigh non-financial risks alongside fiduciary duty.',
      },
      vocab: [
        {
          en: 'materiality',
          ipa: '/məˌtɪr.iˈæl.ə.t̬i/',
          vi: 'tính trọng yếu (mức độ tác động thực chất đến tài chính doanh nghiệp)',
          example: 'Water scarcity has shifted from a PR issue to a matter of financial materiality for semiconductor fabs.',
          exampleVi: 'Sự khan hiếm nước đã chuyển từ vấn đề truyền thông sang vấn đề trọng yếu tài chính đối với các nhà máy bán dẫn.',
        },
        {
          en: 'decarbonization',
          ipa: '/diːˌkɑːr.bə.nəˈzeɪ.ʃən/',
          vi: 'quá trình khử carbon, giảm phát thải khí nhà kính',
          example: 'Credible decarbonization requires capital reallocation rather than vague 2050 pledges.',
          exampleVi: 'Quá trình khử carbon đáng tin cậy đòi hỏi tái phân bổ vốn thay vì những cam kết mơ hồ cho năm 2050.',
        },
        {
          en: 'fiduciary duty',
          ipa: '/fɪˈduː.ʃer.i ˈduː.t̬i/',
          vi: 'nghĩa vụ ủy thác (trách nhiệm hành động vì lợi ích tốt nhất của cổ đông/quỹ)',
          example: 'Institutional investors increasingly argue that assessing climate risk is integral to fiduciary duty.',
          exampleVi: 'Các nhà đầu tư tổ chức ngày càng lập luận rằng đánh giá rủi ro khí hậu là phần không thể tách rời của nghĩa vụ ủy thác.',
        },
        {
          en: 'stakeholder capitalism',
          ipa: '/ˈsteɪk.hoʊl.dɚ ˈkæp.ɪ.t̬əl.ɪ.zəm/',
          vi: 'chủ nghĩa tư bản các bên liên quan (cân bằng cổ đông, nhân viên, cộng đồng)',
          example: 'Stakeholder capitalism posits that resilient returns depend on fair treatment of workers and suppliers.',
          exampleVi: 'Chủ nghĩa tư bản các bên liên quan cho rằng lợi nhuận bền vững phụ thuộc vào sự đối xử công bằng với người lao động và nhà cung cấp.',
        },
      ],
      patterns: [
        {
          en: 'Far from contradicting [fiduciary duty], incorporating [materiality] into [decarbonization] planning protects long-term shareholder value.',
          vi: 'Không hề mâu thuẫn với [nghĩa vụ ủy thác], việc lồng ghép [tính trọng yếu] vào kế hoạch [khử carbon] giúp bảo vệ giá trị cổ đông dài hạn.',
          note: {
            vi: 'Cấu trúc "Far from + V-ing" rất hiệu quả ở trình độ C1 để bác bỏ quan điểm sai lầm một cách trang trọng.',
            en: '"Far from + V-ing" is a crisp C1 structure for reframing a perceived conflict.',
          },
        },
        {
          en: 'Under a [stakeholder capitalism] lens, climate resilience is treated as a core operational driver rather than an optional cost.',
          vi: 'Dưới lăng kính [chủ nghĩa tư bản các bên liên quan], khả năng chống chịu khí hậu được xem là động lực vận hành cốt lõi chứ không phải chi phí tùy chọn.',
        },
      ],
      pronunciation: [
        {
          sound: 'fiduciary /fɪˈduː.ʃer.i/ · materiality /məˌtɪr.iˈæl.ə.t̬i/',
          ipa: '/fɪˈduː.ʃer.i · məˌtɪr.iˈæl.ə.t̬i/',
          tip: {
            vi: 'Đọc rõ âm /ʃ/ ở giữa "fiduciary" (fi-DOO-shuh-ree) và nhấn âm 4 AL trong "materiality".',
            en: 'Pronounce the /ʃ/ in "fiduciary" (fi-DOO-shuh-ree) and hit primary stress on AL in "materiality".',
          },
          example: 'fiduciary · materiality · decarbonization',
        },
      ],
      audioLines: [
        'In modern boardrooms, ESG is evaluated primarily through the lens of financial materiality.',
        'Far from contradicting fiduciary duty, climate risk modeling shields portfolios from regulatory shocks.',
        'Investors now demand concrete decarbonization roadmaps backed by measurable capital expenditure.',
        'Ultimately, stakeholder capitalism aligns operational resilience with durable long-term returns.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, sau đó giải thích trong 30 giây vì sao "materiality" quan trọng hơn khẩu hiệu xanh chung chung.',
          en: 'Shadow the 4 audio lines, then explain in 30 seconds why financial materiality matters more than broad green slogans.',
        },
      ],
      voicePromptEn: 'Far from contradicting fiduciary duty, integrating ESG materiality into decarbonization strategy safeguards long-term value.',
      voicePromptVi: 'Không hề mâu thuẫn với nghĩa vụ ủy thác, việc tích hợp tính trọng yếu ESG vào chiến lược khử carbon giúp bảo vệ giá trị dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe nhận diện "tẩy xanh" (Greenwashing) và kiểm chứng số liệu Scope 3!',
        en: 'Day 2: Listening audit to spot corporate greenwashing and verify Scope 3 claims!',
      },
    },
    {
      dayNumber: 2,
      slug: 'greenwashing-vs-verifiable-impact',
      title: {
        vi: 'Nhận diện "Tẩy xanh" (Greenwashing) & Kiểm chứng tác động thực',
        en: 'Auditing Corporate Claims & Spotting Greenwashing',
      },
      subtitle: {
        vi: 'greenwashing, unsubstantiated, scope three emissions, third-party verification',
        en: 'Distinguish credible climate disclosures from selective marketing',
      },
      goal: {
        vi: 'Nghe phân tích kiểm toán ESG để phát hiện tuyên bố thiếu cơ sở (unsubstantiated) và hiểu phạm vi phát thải Scope 3.',
        en: 'Evaluate sustainability briefings critically to spot greenwashing and Scope 3 omissions.',
      },
      intro: {
        vi: 'Không ít doanh nghiệp quảng bá sản phẩm "trung hòa carbon" nhưng lại bỏ qua phần phát thải lớn nhất trong chuỗi cung ứng (Scope 3). Hôm nay bạn luyện kỹ năng nghe phản biện để phân biệt số liệu có kiểm chứng và chiêu trò đánh bóng thương hiệu.',
        en: 'Many firms advertise "carbon-neutral" lines while ignoring supply-chain emissions where most impact occurs. Today you sharpen your listening radar for unsubstantiated ESG claims.',
      },
      vocab: [
        {
          en: 'greenwashing',
          ipa: '/ˈɡriːn.wɑː.ʃɪŋ/',
          vi: 'hành vi "tẩy xanh" (phóng đại hoặc tô hồng thành tích môi trường)',
          example: 'Regulators imposed hefty fines after uncovering systematic greenwashing in the fund’s marketing brochure.',
          exampleVi: 'Cơ quan quản lý đã phạt nặng sau khi phát hiện hành vi tẩy xanh có hệ thống trong tài liệu tiếp thị của quỹ.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'chưa có bằng chứng xác thực, thiếu căn cứ',
          example: 'Analysts dismissed the packaging claim as unsubstantiated because no baseline data was disclosed.',
          exampleVi: 'Giới phân tích bác bỏ tuyên bố về bao bì là thiếu căn cứ vì không có dữ liệu nền nào được công bố.',
        },
        {
          en: 'scope three emissions',
          ipa: '/skoʊp θriː ɪˈmɪʃ.ənz/',
          vi: 'phát thải Phạm vi 3 (gián tiếp dọc chuỗi cung ứng và sử dụng sản phẩm)',
          example: 'For most apparel brands, scope three emissions account for over eighty percent of their total footprint.',
          exampleVi: 'Với hầu hết thương hiệu may mặc, phát thải Phạm vi 3 chiếm hơn tám mươi phần trăm tổng dấu chân carbon.',
        },
        {
          en: 'third-party verification',
          ipa: '/ˌθɜːrdˈpɑːr.t̬i ˌver.ə.fəˈkeɪ.ʃən/',
          vi: 'sự kiểm chứng bởi bên thứ ba độc lập',
          example: 'Without third-party verification, sustainability reports risk being viewed as self-serving.',
          exampleVi: 'Nếu thiếu kiểm chứng từ bên thứ ba độc lập, báo cáo bền vững có nguy cơ bị xem là tự tâng bốc.',
        },
      ],
      patterns: [
        {
          en: 'Absent [third-party verification], claims about cutting footprints remain [unsubstantiated] whenever [scope three emissions] are omitted.',
          vi: 'Khi thiếu [kiểm chứng bên thứ ba], các tuyên bố cắt giảm phát thải vẫn [thiếu căn cứ] nếu bỏ qua [phát thải Phạm vi 3].',
          note: {
            vi: '"Absent + danh từ" là cách mở đầu câu điều kiện trang trọng rất phổ biến trong văn bản pháp lý và phân tích tài chính.',
            en: '"Absent + noun phrase" acts as a concise C1 formal substitute for "Without...".',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'unsubstantiated /ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          tip: {
            vi: 'Nhấn mạnh âm STAN và nối mượt /ʃi.eɪ/: un-sub-STAN-shee-ay-tid.',
            en: 'Place main stress on STAN and glide through -shee-ay-tid.',
          },
          example: 'unsubstantiated · verification · emissions',
        },
      ],
      audioLines: [
        'A flashy eco-label means very little if the underlying methodology is withheld from public scrutiny.',
        'Watch closely for greenwashing when a company highlights minor office recycling while expanding fossil capacity.',
        'True accountability requires tracking scope three emissions across upstream suppliers and downstream logistics.',
        'Investors increasingly insist on third-party verification before rewarding firms with lower borrowing costs.',
      ],
      missionSteps: [
        {
          vi: 'Nghe phần phân tích kiểm toán ESG và hoàn thành bài trắc nghiệm nghe hiểu 3 câu.',
          en: 'Listen to the ESG audit briefing and complete the 3-question listening quiz.',
        },
      ],
      voicePromptEn: 'Absent third-party verification and scope three emissions data, bold net-zero claims remain largely unsubstantiated.',
      voicePromptVi: 'Nếu thiếu kiểm chứng bên thứ ba và dữ liệu phát thải Phạm vi 3, các tuyên bố phát thải ròng bằng không phần lớn vẫn chưa có căn cứ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Trái phiếu xanh (Green Bonds) & Khoản vay liên kết bền vững!',
        en: 'Day 3: Green Bonds & Sustainability-Linked Loans in capital markets!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các đoạn phân tích ngắn về kiểm toán ESG và chọn đáp án chính xác nhất.',
          en: 'Listen to each ESG audit excerpt and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w312-d2-q1',
            audioText: 'Although the retailer proudly advertised carbon-neutral shipping last quarter, an independent review found that its disclosure excluded scope three emissions from overseas freight and relied on unsubstantiated offset credits.',
            question: {
              vi: 'Vì sao tuyên bố "giao hàng trung hòa carbon" của nhà bán lẻ bị nghi ngờ?',
              en: 'Why was the retailer’s carbon-neutral shipping claim criticized?',
            },
            options: [
              'It used too much recycled cardboard in domestic warehouses',
              'It omitted overseas freight scope three emissions and used unverified offsets',
              'It published its audit report three months ahead of schedule',
              'It switched its entire delivery fleet to electric vans',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe nêu rõ công ty bỏ qua phát thải Phạm vi 3 từ vận tải biển/hàng không và dùng tín chỉ bù trừ thiếu căn cứ.',
              en: 'The excerpt notes that scope three freight emissions were excluded and the offset credits were unsubstantiated.',
            },
          },
          {
            id: 'w312-d2-q2',
            audioText: 'To deter greenwashing, European disclosure rules now require third-party verification whenever a corporate bond is marketed as environmentally sustainable.',
            question: {
              vi: 'Quy định mới tại châu Âu yêu cầu điều gì đối với trái phiếu gắn nhãn bền vững?',
              en: 'What do the new European rules require for sustainable bonds?',
            },
            options: [
              'Independent third-party verification to prevent greenwashing',
              'A voluntary press release signed by the marketing team',
              'Lower interest rates guaranteed by local commercial banks',
              'Eliminating all manufacturing plants within twelve months',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Quy định yêu cầu sự kiểm chứng từ bên thứ ba độc lập nhằm ngăn chặn hành vi tẩy xanh.',
              en: 'The rules mandate third-party verification to deter greenwashing.',
            },
          },
          {
            id: 'w312-d2-q3',
            audioText: 'While Scope 1 and Scope 2 cover direct factory fuel and purchased electricity, Scope 3 captures the vast indirect footprint embedded in raw materials and customer usage.',
            question: {
              vi: 'Phát thải Phạm vi 3 (Scope 3) phản ánh điều gì?',
              en: 'What does Scope 3 emissions tracking capture?',
            },
            options: [
              'Only electricity bought for corporate headquarters',
              'Direct fuel burned inside company-owned vehicles',
              'Indirect emissions across raw materials and product usage',
              'Government fines levied on overdue tax returns',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Scope 3 bao gồm các phát thải gián tiếp nằm trong nguyên liệu đầu vào và quá trình khách hàng sử dụng sản phẩm.',
              en: 'Scope 3 covers indirect emissions embedded in raw materials and customer usage.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'green-bonds-sustainability-linked-loans',
      title: {
        vi: 'Trái phiếu xanh & Tín dụng liên kết bền vững',
        en: 'Green Bonds & Sustainability-Linked Financing',
      },
      subtitle: {
        vi: 'green bond, sustainability-linked, covenant, concessional capital',
        en: 'Compare ring-fenced green proceeds with KPI-tied interest step-downs',
      },
      goal: {
        vi: 'Phân biệt chính xác trái phiếu xanh (chỉ định mục đích vốn) và khoản vay liên kết bền vững (gắn lãi suất với KPI).',
        en: 'Contrast use-of-proceeds green bonds with KPI-driven sustainability-linked loans.',
      },
      intro: {
        vi: 'Tài chính xanh không chỉ là quyên góp từ thiện mà là công cụ thị trường vốn trị giá hàng nghìn tỷ USD. Ngày 3 trang bị cho bạn thuật ngữ cốt lõi về cấu trúc trái phiếu xanh, điều khoản ràng buộc (covenants) và vốn ưu đãi.',
        en: 'Green finance operates through sophisticated debt instruments. Today you learn how green bonds ring-fence proceeds while sustainability-linked loans tie borrowing costs directly to ESG targets.',
      },
      vocab: [
        {
          en: 'green bond',
          ipa: '/ɡriːn bɑːnd/',
          vi: 'trái phiếu xanh (vốn huy động chỉ dùng cho dự án môi trường/khí hậu)',
          example: 'Proceeds from the five-year green bond were ring-fenced exclusively for offshore wind turbines.',
          exampleVi: 'Số tiền thu được từ trái phiếu xanh kỳ hạn năm năm được khoanh vùng riêng cho các tuabin điện gió ngoài khơi.',
        },
        {
          en: 'sustainability-linked',
          ipa: '/səˌsteɪ.nəˈbɪl.ə.t̬i lɪŋkt/',
          vi: 'liên kết mục tiêu bền vững (lãi suất thay đổi theo KPI ESG)',
          example: 'Under a sustainability-linked loan, the borrower earns a margin discount if emissions drop by ten percent.',
          exampleVi: 'Với khoản vay liên kết bền vững, bên vay được giảm biên lãi suất nếu mức phát thải giảm mười phần trăm.',
        },
        {
          en: 'covenant',
          ipa: '/ˈkʌv.ə.nənt/',
          vi: 'điều khoản cam kết ràng buộc trong hợp đồng tín dụng',
          example: 'Breaching an environmental covenant triggers an automatic twenty-five-basis-point step-up in interest.',
          exampleVi: 'Vi phạm điều khoản cam kết môi trường sẽ kích hoạt mức tăng lãi suất tự động hai mươi lăm điểm cơ bản.',
        },
        {
          en: 'concessional capital',
          ipa: '/kənˈseʃ.ən.əl ˈkæp.ɪ.t̬əl/',
          vi: 'vốn ưu đãi (lãi suất thấp hơn thị trường hoặc kỳ hạn dài hơn để hỗ trợ chuyển đổi)',
          example: 'Blended finance pairs concessional capital from development banks with private institutional funds.',
          exampleVi: 'Tài chính hỗn hợp kết hợp nguồn vốn ưu đãi từ ngân hàng phát triển với dòng vốn tư nhân của các tổ chức.',
        },
      ],
      patterns: [
        {
          en: 'Whereas a [green bond] restricts proceeds to eligible projects, a [sustainability-linked] facility ties the coupon directly to audited KPIs via a pricing [covenant].',
          vi: 'Trong khi [trái phiếu xanh] giới hạn dòng tiền vào dự án đủ chuẩn, khoản vay [liên kết bền vững] gắn thẳng lãi suất với KPI kiểm toán qua [điều khoản ràng buộc] giá.',
          note: {
            vi: 'Cặp tương phản "Whereas A..., B..." là mẫu câu so sánh phân tích chuẩn C1.',
            en: 'Use "Whereas A..., B..." to draw sharp structural distinctions in finance.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'covenant /ˈkʌv.ə.nənt/ · concessional /kənˈseʃ.ən.əl/',
          ipa: '/ˈkʌv.ə.nənt · kənˈseʃ.ən.əl/',
          tip: {
            vi: 'Đọc "covenant" bắt đầu bằng âm /ʌ/ (như "cup": KUH-vuh-nuhnt), không đọc thành /oʊ/.',
            en: 'Start "covenant" with /ʌ/ (KUH-vuh-nuhnt), not a long O.',
          },
          example: 'covenant · concessional · capital',
        },
      ],
      audioLines: [
        'Green bonds require issuers to ring-fence capital exclusively for verified environmental assets.',
        'By contrast, sustainability-linked loans allow general corporate use while tying interest margins to performance targets.',
        'If a borrower misses its milestone, an automatic covenant penalty raises the annual coupon.',
        'In emerging markets, concessional capital helps de-risk grid upgrades so private lenders can co-invest.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt sự khác biệt giữa Green Bond và Sustainability-Linked Loan trong 2 câu.',
          en: 'Shadow the 4 lines and summarize the difference between a green bond and a sustainability-linked loan in two sentences.',
        },
      ],
      voicePromptEn: 'Whereas a green bond earmarks proceeds for eligible assets, a sustainability-linked loan uses covenants to reward measurable KPI progress.',
      voicePromptVi: 'Trong khi trái phiếu xanh chỉ định vốn cho tài sản đủ chuẩn, khoản vay liên kết bền vững dùng điều khoản ràng buộc để thưởng cho tiến độ KPI đo lường được.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kinh tế tuần hoàn & Truy xuất nguồn gốc chuỗi cung ứng!',
        en: 'Day 4: Circular Economy & End-to-End Supply Chain Traceability!',
      },
    },
    {
      dayNumber: 4,
      slug: 'supply-chain-traceability-circular-economy',
      title: {
        vi: 'Kinh tế tuần hoàn & Truy xuất nguồn gốc chuỗi cung ứng',
        en: 'Circular Economy & Supply Chain Traceability',
      },
      subtitle: {
        vi: 'circularity, traceability, cradle-to-cradle, lifecycle assessment',
        en: 'Design out waste and verify provenance across multi-tier suppliers',
      },
      goal: {
        vi: 'Diễn đạt chiến lược kinh tế tuần hoàn và quy trình đánh giá vòng đời sản phẩm (LCA) bằng vốn từ chính xác.',
        en: 'Discuss circular business models and lifecycle assessments with precision.',
      },
      intro: {
        vi: 'Chuyển từ mô hình tuyến tính "khai thác – sản xuất – thải bỏ" sang kinh tế tuần hoàn đòi hỏi doanh nghiệp kiểm soát cả chuỗi cung ứng đa tầng. Ngày 4 giúp bạn làm chủ thuật ngữ về truy xuất nguồn gốc và đánh giá vòng đời sản phẩm.',
        en: 'Moving from linear take-make-waste manufacturing to circular models demands deep visibility across Tier-2 and Tier-3 suppliers. Day 4 builds fluency in traceability and lifecycle metrics.',
      },
      vocab: [
        {
          en: 'circularity',
          ipa: '/ˌsɜːr.kjəˈlær.ə.t̬i/',
          vi: 'tính tuần hoàn (tái sử dụng, tân trang, khép kín dòng vật liệu)',
          example: 'Designing modular batteries boosted circularity and cut virgin lithium demand by a third.',
          exampleVi: 'Thiết kế pin dạng mô-đun giúp tăng tính tuần hoàn và giảm một phần ba nhu cầu lithium nguyên sinh.',
        },
        {
          en: 'traceability',
          ipa: '/ˌtreɪ.səˈbɪl.ə.t̬i/',
          vi: 'khả năng truy xuất nguồn gốc xuyên suốt chuỗi cung ứng',
          example: 'New deforestation regulations compel food importers to prove farm-level traceability.',
          exampleVi: 'Quy định chống phá rừng mới buộc nhà nhập khẩu thực phẩm chứng minh khả năng truy xuất nguồn gốc đến tận nông trại.',
        },
        {
          en: 'cradle-to-cradle',
          ipa: '/ˌkreɪ.dəl.təˈkreɪ.dəl/',
          vi: 'từ nguồn tới nguồn (thiết kế sản phẩm để tái sinh hoàn toàn sau vòng đời)',
          example: 'Unlike conventional recycling, cradle-to-cradle engineering ensures polymers retain full grade quality.',
          exampleVi: 'Khác với tái chế thông thường, kỹ thuật từ nguồn tới nguồn bảo đảm nhựa giữ nguyên chất lượng cấp ban đầu.',
        },
        {
          en: 'lifecycle assessment',
          ipa: '/ˈlaɪf.saɪ.kəl əˈses.mənt/',
          vi: 'đánh giá vòng đời sản phẩm (LCA từ khai thác đến xử lý cuối vòng đời)',
          example: 'A rigorous lifecycle assessment revealed that laundry temperature outweighed packaging material in total impact.',
          exampleVi: 'Một đánh giá vòng đời nghiêm ngặt cho thấy nhiệt độ giặt giũ ảnh hưởng lớn hơn cả chất liệu bao bì.',
        },
      ],
      patterns: [
        {
          en: 'Conducting a [lifecycle assessment] enables teams to embed [circularity] early rather than retrofitting [traceability] later.',
          vi: 'Thực hiện [đánh giá vòng đời] giúp đội ngũ tích hợp [tính tuần hoàn] từ đầu thay vì chắp vá [truy xuất nguồn gốc] về sau.',
        },
      ],
      pronunciation: [
        {
          sound: 'circularity /ˌsɜːr.kjəˈlær.ə.t̬i/ · traceability /ˌtreɪ.səˈbɪl.ə.t̬i/',
          ipa: '/ˌsɜːr.kjəˈlær.ə.t̬i · ˌtreɪ.səˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm LAR trong "circularity" và âm BIL trong "traceability" (mọi từ đuôi -ility nhấn ngay trước -ility).',
            en: 'Stress LAR in "circularity" and BIL in "traceability"—words ending in -ility stress the preceding syllable.',
          },
          example: 'circularity · traceability · cradle-to-cradle',
        },
      ],
      audioLines: [
        'True circularity begins at the drafting table, where components are engineered for easy disassembly.',
        'Rather than downcycling scrap, cradle-to-cradle systems keep high-value alloys circulating indefinitely.',
        'At the same time, digital batch passports improve traceability across obscure tier-three subcontractors.',
        'Without a rigorous lifecycle assessment, well-meaning material swaps can inadvertently shift emissions elsewhere.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ sản phẩm thực tế có thể áp dụng thiết kế tuần hoàn (circularity).',
          en: 'Shadow the 4 lines and describe one real-world product that would benefit from circular design.',
        },
      ],
      voicePromptEn: 'A rigorous lifecycle assessment guides cradle-to-cradle design and strengthens supply-chain traceability.',
      voicePromptVi: 'Một đánh giá vòng đời chặt chẽ định hướng thiết kế từ nguồn tới nguồn và củng cố khả năng truy xuất nguồn gốc chuỗi cung ứng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Chuyển dịch công bằng (Just Transition) & Tổng hợp đánh đổi ESG!',
        en: 'Day 5: Navigating the Just Transition & Double Materiality Synthesis!',
      },
    },
    {
      dayNumber: 5,
      slug: 'just-transition-esg-synthesis',
      title: {
        vi: 'Chuyển dịch công bằng & Tổng hợp đánh đổi trong ESG',
        en: 'Navigating ESG Trade-Offs & the Just Transition',
      },
      subtitle: {
        vi: 'just transition, stranded asset, regulatory tailwind, double materiality',
        en: 'Synthesize social equity, transition risk, and policy momentum in one argument',
      },
      goal: {
        vi: 'Tổng hợp đa chiều giữa rủi ro tài sản mắc kẹt, yếu tố xã hội cho người lao động và cơ hội chính sách trong bài nói 1 phút.',
        en: 'Deliver a balanced 1-minute synthesis weighing transition risks, workforce fairness, and policy tailwinds.',
      },
      intro: {
        vi: 'Chuyển đổi xanh hiếm khi có giải pháp toàn thắng ngay lập tức: đóng cửa nhà máy phát thải cao giúp giảm khí thải nhưng có thể làm mất việc làm địa phương. Ngày 5 giúp bạn nối toàn bộ bức tranh Tuần 312 bằng lập luận C1 chín chắn.',
        en: 'Green transitions involve real trade-offs between rapid decarbonization and community livelihoods. Today you synthesize every Week 312 concept into a cohesive executive argument.',
      },
      vocab: [
        {
          en: 'just transition',
          ipa: '/dʒʌst trænˈzɪʃ.ən/',
          vi: 'chuyển dịch công bằng (bảo vệ sinh kế người lao động khi chuyển sang kinh tế xanh)',
          example: 'Retraining coal technicians for grid maintenance is central to a socially just transition.',
          exampleVi: 'Đào tạo lại kỹ thuật viên ngành than sang bảo trì lưới điện là trọng tâm của một quá trình chuyển dịch công bằng.',
        },
        {
          en: 'stranded asset',
          ipa: '/ˈstræn.dɪd ˈæs.et/',
          vi: 'tài sản mắc kẹt (tài sản mất giá sớm do thay đổi khí hậu hoặc quy định)',
          example: 'Unhedged diesel fleets risk becoming stranded assets once urban low-emission zones expand.',
          exampleVi: 'Đội xe dầu không được phòng ngừa rủi ro có nguy cơ thành tài sản mắc kẹt khi vùng phát thải thấp đô thị mở rộng.',
        },
        {
          en: 'regulatory tailwind',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i ˈteɪl.wɪnd/',
          vi: 'làn gió thuận từ chính sách/quy định giúp thúc đẩy tăng trưởng ngành',
          example: 'Grid-scale storage enjoys a powerful regulatory tailwind thanks to clean-energy tax credits.',
          exampleVi: 'Hệ thống lưu trữ điện quy mô lưới đang hưởng làn gió thuận mạnh mẽ nhờ ưu đãi thuế năng lượng sạch.',
        },
        {
          en: 'double materiality',
          ipa: '/ˈdʌb.əl məˌtɪr.iˈæl.ə.t̬i/',
          vi: 'tính trọng yếu kép (tác động môi trường lên công ty VÀ tác động của công ty lên xã hội)',
          example: 'Double materiality forces boards to report both climate risks to earnings and factory impacts on local rivers.',
          exampleVi: 'Tính trọng yếu kép buộc hội đồng quản trị báo cáo cả rủi ro khí hậu lên lợi nhuận lẫn tác động của nhà máy lên dòng sông địa phương.',
        },
      ],
      patterns: [
        {
          en: 'While legacy infrastructure risks turning into a [stranded asset], pairing [regulatory tailwind] incentives with a [just transition] turns compliance into durable advantage.',
          vi: 'Trong khi hạ tầng cũ có nguy cơ thành [tài sản mắc kẹt], việc kết hợp ưu đãi từ [làn gió thuận chính sách] với [chuyển dịch công bằng] biến tuân thủ thành lợi thế bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'tailwind /ˈteɪl.wɪnd/ · double materiality /ˈdʌb.əl məˌtɪr.iˈæl.ə.t̬i/',
          ipa: '/ˈteɪl.wɪnd · ˈdʌb.əl məˌtɪr.iˈæl.ə.t̬i/',
          tip: {
            vi: 'Ngắt nhịp nhẹ trước mệnh đề chính để giữ giọng đĩnh đạc khi nói câu dài C1.',
            en: 'Use a crisp pause at the comma boundary to maintain authority in multi-clause C1 sentences.',
          },
          example: 'just transition · stranded asset · double materiality',
        },
      ],
      audioLines: [
        'Transitioning to net-zero is never purely technical; it demands careful management of workforce disruption.',
        'Under double materiality, leaders weigh how climate shocks hit margins alongside how operations affect communities.',
        'Firms that delay capex upgrades risk holding stranded assets as carbon pricing tightens.',
        'Conversely, aligning a just transition with regulatory tailwinds unlocks resilient growth and lower financing spreads.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài tổng hợp 45–60 giây không nhìn chữ về chiến lược chuyển đổi xanh có trách nhiệm.',
          en: 'Shadow the 4 lines, then record an unscripted 45–60s synthesis on responsible green transition strategy.',
        },
      ],
      voicePromptEn: 'Under double materiality, firms must avoid stranded assets while harnessing regulatory tailwinds for a just transition.',
      voicePromptVi: 'Theo nguyên tắc trọng yếu kép, doanh nghiệp cần tránh tài sản mắc kẹt đồng thời tận dụng làn gió thuận chính sách cho chuyển dịch công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ 8 giây về ESG & Tài chính xanh!',
        en: 'Day 6: 8-second Speed Drill on ESG & Green Finance strategy!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week312-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Tài chính xanh & Chiến lược ESG',
        en: 'Speed Drill: ESG & Green Finance Strategy',
      },
      subtitle: {
        vi: 'carbon offset, net-zero pledge, disclosure, governance',
        en: 'Respond to tough ESG investor questions within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh, chính xác trong 8 giây trước các câu hỏi hóc búa về tín chỉ carbon, công bố thông tin và quản trị ESG.',
        en: 'Deliver sharp 8-second C1 answers to skeptical ESG and green finance questions.',
      },
      intro: {
        vi: 'Bước vào Speed Drill Tuần 312! Nhà đầu tư và cổ đông thường đặt câu hỏi rất trực diện về tính thực chất của cam kết xanh. Hãy bật câu trả lời đanh thép chỉ trong 8 giây.',
        en: 'Time for Week 312 Speed Drill! Institutional analysts rarely accept vague sustainability claims. Hit each prompt cleanly within 8 seconds.',
      },
      vocab: [
        {
          en: 'carbon offset',
          ipa: '/ˈkɑːr.bən ˈɑːf.set/',
          vi: 'tín chỉ bù trừ carbon',
          example: 'High-integrity carbon offsets should complement, not substitute for, direct operational cuts.',
          exampleVi: 'Tín chỉ bù trừ carbon chất lượng cao nên bổ trợ chứ không thay thế việc cắt giảm phát thải trực tiếp.',
        },
        {
          en: 'net-zero pledge',
          ipa: '/ˌnetˈzɪr.oʊ pledʒ/',
          vi: 'cam kết phát thải ròng bằng không',
          example: 'Without interim 2030 targets, a distant net-zero pledge invites accusations of greenwashing.',
          exampleVi: 'Nếu thiếu mốc trung gian năm 2030, một cam kết phát thải ròng xa vời dễ bị chỉ trích là tẩy xanh.',
        },
        {
          en: 'disclosure',
          ipa: '/dɪˈskloʊ.ʒɚ/',
          vi: 'sự công bố thông tin minh bạch',
          example: 'Mandatory climate disclosure standardizes how banks price physical and transition risk.',
          exampleVi: 'Quy định công bố thông tin khí hậu bắt buộc giúp chuẩn hóa cách ngân hàng định giá rủi ro vật lý và chuyển đổi.',
        },
        {
          en: 'governance',
          ipa: '/ˈɡʌv.ɚ.nəns/',
          vi: 'quản trị doanh nghiệp (cơ cấu giám sát, minh bạch và trách nhiệm giải trình)',
          example: 'Strong governance links executive bonuses directly to audited safety and emissions KPIs.',
          exampleVi: 'Quản trị vững mạnh gắn trực tiếp tiền thưởng điều hành với các KPI an toàn và phát thải đã kiểm toán.',
        },
      ],
      patterns: [
        {
          en: 'Unless [disclosure] covers [scope three emissions] with strong [governance], a [net-zero pledge] lacks market credibility.',
          vi: 'Trừ phi việc [công bố thông tin] bao gồm [phát thải Phạm vi 3] cùng [quản trị] vững chắc, [cam kết phát thải ròng] sẽ thiếu độ tin cậy trên thị trường.',
        },
      ],
      pronunciation: [
        {
          sound: 'disclosure /dɪˈskloʊ.ʒɚ/ · governance /ˈɡʌv.ɚ.nəns/',
          ipa: '/dɪˈskloʊ.ʒɚ · ˈɡʌv.ɚ.nəns/',
          tip: {
            vi: 'Chú ý âm /ʒ/ êm trong "disclosure" (dis-KLOH-zhur) và không đọc thừa chữ "n" ở "governance" (GUH-vur-nuhns).',
            en: 'Use a voiced /ʒ/ in "disclosure" and keep "governance" to three crisp syllables: GUH-vur-nuhns.',
          },
          example: 'disclosure · governance · carbon offset',
        },
      ],
      audioLines: [
        'High-integrity carbon offsets are a last-mile tool, never an excuse to delay factory upgrades.',
        'Boards enforce credible governance when executive compensation depends on audited ESG milestones.',
        'Standardized climate disclosure lets investors compare transition readiness across peers.',
        'Every net-zero pledge must be anchored by near-term capex and transparent reporting.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây/câu mà không ngắt quãng.',
          en: 'Complete all 3 Speed Drill prompts cleanly within the 8-second target.',
        },
      ],
      voicePromptEn: 'Credible ESG governance pairs transparent disclosure with direct emissions cuts rather than relying solely on carbon offsets.',
      voicePromptVi: 'Quản trị ESG đáng tin cậy kết hợp công bố thông tin minh bạch với cắt giảm phát thải trực tiếp thay vì chỉ dựa vào bù trừ carbon.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai bảo vệ đề xuất đầu tư xanh trước Ủy ban Đầu tư!',
        en: 'Day 7: Role-play defending a green capex proposal to the Investment Committee!',
      },
      speedDrill: [
        {
          id: 'w312-sd1',
          promptEn: 'A board member asks why buying cheap carbon offsets is not enough for your net-zero pledge. Respond concisely.',
          promptVi: 'Thành viên hội đồng hỏi vì sao chỉ mua tín chỉ carbon giá rẻ là chưa đủ cho cam kết phát thải ròng. Hãy đáp ngắn gọn.',
          sampleAnswerEn: 'Offsets alone look like greenwashing; investors require direct decarbonization and third-party verification.',
          sampleAnswerVi: 'Chỉ bù trừ dễ bị xem là tẩy xanh; nhà đầu tư đòi hỏi khử carbon trực tiếp và kiểm chứng bên thứ ba.',
          targetSeconds: 8,
        },
        {
          id: 'w312-sd2',
          promptEn: 'How does a sustainability-linked loan differ from a traditional green bond?',
          promptVi: 'Khoản vay liên kết bền vững khác gì so với trái phiếu xanh truyền thống?',
          sampleAnswerEn: 'Green bonds ring-fence proceeds for green projects, whereas sustainability-linked loans tie interest rates to KPI covenants.',
          sampleAnswerVi: 'Trái phiếu xanh khoanh vùng vốn cho dự án xanh, còn khoản vay liên kết bền vững gắn lãi suất với điều khoản KPI.',
          targetSeconds: 8,
        },
        {
          id: 'w312-sd3',
          promptEn: 'Why is a lifecycle assessment essential before switching packaging materials?',
          promptVi: 'Tại sao cần đánh giá vòng đời (LCA) trước khi thay đổi vật liệu bao bì?',
          sampleAnswerEn: 'A lifecycle assessment prevents unintended emissions shifts across manufacturing, freight, and end-of-life circularity.',
          sampleAnswerVi: 'Đánh giá vòng đời giúp ngăn việc dịch chuyển phát thải ngoài ý muốn giữa khâu sản xuất, vận chuyển và tái chế cuối vòng đời.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week312-roleplay',
      title: {
        vi: 'Nhập vai: Bảo vệ Đề xuất Đầu tư Xanh trước Hội đồng',
        en: 'Role-Play: Defending a Green Capex Proposal',
      },
      subtitle: {
        vi: 'payback horizon, mitigate, audit trail, resilience',
        en: '6-turn Investment Committee negotiation on ESG capital allocation',
      },
      goal: {
        vi: 'Bảo vệ thuyết phục dự án chuyển đổi xanh bằng ngôn ngữ tài chính C1 về thời gian hoàn vốn, phòng ngừa rủi ro và kiểm toán.',
        en: 'Defend a sustainability capital proposal using C1 financial logic on payback, risk mitigation, and auditability.',
      },
      intro: {
        vi: 'Bạn là Giám đốc Bền vững đang trình bày đề xuất nâng cấp nhà máy bằng năng lượng sạch trước Giám đốc Tài chính Elena—người rất khắt khe về dòng tiền và rủi ro tẩy xanh. Hãy đối thoại 6 lượt thật tự tin!',
        en: 'You are presenting a clean-energy plant retrofit to CFO Elena, who scrutinizes payback horizons and greenwashing risks closely. Complete the 6-turn committee exchange.',
      },
      vocab: [
        {
          en: 'payback horizon',
          ipa: '/ˈpeɪ.bæk həˈraɪ.zən/',
          vi: 'khung thời gian hoàn vốn',
          example: 'Clean-energy tax credits shorten the solar microgrid’s payback horizon from seven years to four.',
          exampleVi: 'Ưu đãi thuế năng lượng sạch rút ngắn thời gian hoàn vốn của lưới điện mặt trời từ bảy năm xuống bốn năm.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu, làm dịu rủi ro hoặc tác động xấu',
          example: 'Localizing battery assembly helps mitigate supply-chain disruptions and carbon border tariffs.',
          exampleVi: 'Nội địa hóa lắp ráp pin giúp giảm thiểu gián đoạn chuỗi cung ứng và thuế biên giới carbon.',
        },
        {
          en: 'audit trail',
          ipa: '/ˈɑː.dɪt treɪl/',
          vi: 'dấu vết kiểm toán (hồ sơ chứng từ đầy đủ để kiểm tra độc lập)',
          example: 'Digital utility meters create an unbroken audit trail for our sustainability-linked loan covenants.',
          exampleVi: 'Đồng hồ điện tử tạo ra dấu vết kiểm toán liền mạch cho các điều khoản khoản vay liên kết bền vững.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'sức chống chịu, khả năng phục hồi trước cú sốc',
          example: 'Investing in closed-loop water recycling strengthens operational resilience during severe droughts.',
          exampleVi: 'Đầu tư tuần hoàn nước khép kín củng cố sức chống chịu vận hành trong các đợt hạn hán nghiêm trọng.',
        },
      ],
      patterns: [
        {
          en: 'While the upfront capex extends the [payback horizon], pairing a clear [audit trail] with green debt helps [mitigate] transition risk and build [resilience].',
          vi: 'Dù vốn đầu tư ban đầu kéo dài [thời gian hoàn vốn], việc kết hợp [dấu vết kiểm toán] rõ ràng với nợ xanh giúp [giảm thiểu] rủi ro chuyển đổi và tăng [sức chống chịu].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Đọc nhẹ âm "t" thành flap /t̬/ trong "mitigate" và nhấn âm ZIL trong "resilience".',
            en: 'Use a quick flap /t̬/ in "mitigate" and stress ZIL in "resilience".',
          },
          example: 'mitigate · resilience · audit trail',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena (CFO)',
          text: 'Your clean-heat retrofit carries an eight-million-dollar price tag—how do we justify that payback horizon to shareholders?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sustainability Lead',
          text: 'It is a matter of financial materiality: regulatory tailwinds and energy savings bring the payback horizon down to four years.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena (CFO)',
          text: 'Still, borrowing in a tight credit market is expensive unless we secure lower-cost financing.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sustainability Lead',
          text: 'That is why we structured a sustainability-linked facility that cuts our interest margin once emissions targets are met.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena (CFO)',
          text: 'Fair enough—and how do we prevent accusations of greenwashing when reporting Scope 3 supplier data?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sustainability Lead',
          text: 'We embedded digital traceability for an unbroken audit trail backed by third-party verification.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Giám đốc Tài chính Elena và tự đánh giá độ thuyết phục C1.',
          en: 'Complete the 6-turn committee role-play with CFO Elena and self-check your C1 precision.',
        },
      ],
      voicePromptEn: 'By locking in a transparent audit trail and green debt covenants, this retrofit mitigates transition risk and boosts operational resilience.',
      voicePromptVi: 'Bằng cách khóa chặt dấu vết kiểm toán minh bạch và điều khoản nợ xanh, dự án nâng cấp này giảm thiểu rủi ro chuyển đổi và tăng sức chống chịu vận hành.',
      nextDayTeaser: {
        vi: 'Tuần 313: Hành vi người tiêu dùng & Kinh tế học hành vi!',
        en: 'Week 313: Behavioral Economics & Consumer Psychology!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp Ủy ban Đầu tư giữa Giám đốc Tài chính Elena và Trưởng bộ phận Bền vững về dự án nâng cấp nhà máy xanh.',
          en: 'Investment Committee review between CFO Elena and the Sustainability Lead on a clean-energy plant retrofit.',
        },
        partnerName: 'Elena (CFO)',
        learnerRole: 'Trưởng bộ phận Bền vững (Sustainability Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for the proposal. Honestly, eight million dollars upfront feels steep—why shouldn’t we wait until compliance is strictly mandatory?',
            vi: 'Cảm ơn bản đề xuất. Thật lòng thì tám triệu đô trả trước khá cao—sao ta không đợi đến khi quy định bắt buộc hoàn toàn?',
          },
          {
            speaker: 'learner',
            en: 'Delaying increases stranded-asset risk, whereas acting now captures regulatory tailwinds and shortens our payback horizon to four years.',
            vi: 'Trì hoãn làm tăng rủi ro tài sản mắc kẹt, trong khi hành động ngay giúp đón làn gió thuận chính sách và rút thời gian hoàn vốn còn bốn năm.',
            hint: {
              vi: 'Dùng "stranded-asset risk", "regulatory tailwinds", "payback horizon".',
              en: 'Use "stranded-asset risk", "regulatory tailwinds", and "payback horizon".',
            },
          },
          {
            speaker: 'partner',
            en: 'A four-year payback helps, yet debt financing remains costly. How would you fund this without straining our balance sheet?',
            vi: 'Hoàn vốn bốn năm thì ổn, nhưng vay nợ vẫn đắt đỏ. Bạn huy động vốn thế nào để không làm căng bảng cân đối?',
          },
          {
            speaker: 'learner',
            en: 'We can pair concessional capital with a sustainability-linked loan whose covenants lower our interest spread as we hit verified milestones.',
            vi: 'Ta có thể kết hợp vốn ưu đãi với khoản vay liên kết bền vững có điều khoản giảm biên lãi suất khi đạt các mốc đã kiểm chứng.',
            hint: {
              vi: 'Dùng "concessional capital", "sustainability-linked loan", "covenants".',
              en: 'Use "concessional capital", "sustainability-linked loan", and "covenants".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart structure. One final concern: critics love calling corporate projects greenwashing. How do we protect our credibility?',
            vi: 'Cấu trúc thông minh đấy. Một lo ngại cuối: giới phê bình rất hay gán mác tẩy xanh. Ta bảo vệ uy tín bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'By maintaining a digital audit trail across scope three emissions and commissioning independent third-party verification before any public disclosure.',
            vi: 'Bằng cách duy trì dấu vết kiểm toán số cho phát thải Phạm vi 3 và thuê bên thứ ba độc lập kiểm chứng trước mọi công bố.',
            hint: {
              vi: 'Dùng "audit trail", "scope three emissions", "third-party verification".',
              en: 'Use "audit trail", "scope three emissions", and "third-party verification".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_313 = buildWeekLessons({
  weekNumber: 313,
  level: 'Level B2→C1',
  weekTitleVi: 'Hành vi người tiêu dùng & Kinh tế học hành vi',
  weekTitleEn: 'Behavioral Economics & Consumer Psychology',
  days: [
    {
      dayNumber: 1,
      slug: 'bounded-rationality-cognitive-biases',
      title: {
        vi: 'Tính hợp lý có giới hạn & Thiên kiến nhận thức trong quyết định mua',
        en: 'Bounded Rationality & Cognitive Biases in Markets',
      },
      subtitle: {
        vi: 'bounded rationality, heuristic, anchoring effect, confirmation bias',
        en: 'Explain why real consumers deviate from textbook rational models',
      },
      goal: {
        vi: 'Phân tích chính xác lý do người tiêu dùng ra quyết định dựa trên lối tắt tư duy (heuristics) và hiệu ứng neo giá.',
        en: 'Articulate how bounded rationality, heuristics, and anchoring shape real-world market behavior.',
      },
      intro: {
        vi: 'Kinh tế học cổ điển giả định con người luôn tính toán tối ưu hoàn hảo, nhưng kinh tế học hành vi chứng minh điều ngược lại. Tuần 313 mở đầu với "tính hợp lý có giới hạn" (bounded rationality) và cách các lối tắt tư duy chi phối lựa chọn hằng ngày.',
        en: 'Classical economics assumes perfectly rational actors, yet behavioral science reveals systematic mental shortcuts. Day 1 introduces bounded rationality, heuristics, and anchoring in pricing and consumer choice.',
      },
      vocab: [
        {
          en: 'bounded rationality',
          ipa: '/ˈbaʊn.dɪd ˌræʃ.əˈnæl.ə.t̬i/',
          vi: 'tính hợp lý có giới hạn (ra quyết định trong phạm vi thời gian và thông tin hạn hẹp)',
          example: 'Bounded rationality explains why shoppers pick familiar brands rather than comparing forty spreadsheets.',
          exampleVi: 'Tính hợp lý có giới hạn giải thích vì sao người mua chọn thương hiệu quen thuộc thay vì so sánh bốn mươi bảng tính.',
        },
        {
          en: 'heuristic',
          ipa: '/hjʊˈrɪs.tɪk/',
          vi: 'lối tắt tư duy, quy tắc kinh nghiệm nhanh',
          example: 'Consumers frequently rely on price as a mental heuristic for product quality.',
          exampleVi: 'Người tiêu dùng thường dựa vào giá cả như một lối tắt tư duy để đánh giá chất lượng sản phẩm.',
        },
        {
          en: 'anchoring effect',
          ipa: '/ˈæŋ.kɚ.ɪŋ ɪˈfekt/',
          vi: 'hiệu ứng neo (bị chi phối bởi con số đầu tiên nhìn thấy)',
          example: 'Displaying an inflated original price exploits the anchoring effect to make a discount seem generous.',
          exampleVi: 'Hiển thị giá gốc bị thổi phồng khai thác hiệu ứng neo để khiến mức giảm giá trông hào phóng hơn.',
        },
        {
          en: 'confirmation bias',
          ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/',
          vi: 'thiên kiến xác nhận (chỉ tìm và tin thông tin củng cố định kiến sẵn có)',
          example: 'Confirmation bias leads brand loyalists to overlook negative reliability reviews.',
          exampleVi: 'Thiên kiến xác nhận khiến khách hàng trung thành bỏ qua các đánh giá tiêu cực về độ bền.',
        },
      ],
      patterns: [
        {
          en: 'Given [bounded rationality], consumers rarely optimize exhaustively; instead, they lean on a [heuristic] shaped by the [anchoring effect].',
          vi: 'Do [tính hợp lý có giới hạn], người tiêu dùng hiếm khi tối ưu tuyệt đối; thay vào đó họ dựa vào [lối tắt tư duy] chịu tác động của [hiệu ứng neo].',
          note: {
            vi: '"Given + danh từ" là cách mở câu C1 súc tích để nêu tiền đề hoặc bối cảnh phân tích.',
            en: '"Given + noun phrase" concisely sets an analytical premise at C1 level.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'heuristic /hjʊˈrɪs.tɪk/ · rationality /ˌræʃ.əˈnæl.ə.t̬i/',
          ipa: '/hjʊˈrɪs.tɪk · ˌræʃ.əˈnæl.ə.t̬i/',
          tip: {
            vi: 'Đọc rõ âm /hjʊ/ ở đầu "heuristic" (hyoo-RIS-tik) và nhấn âm NAL trong "rationality".',
            en: 'Start "heuristic" with /hjʊ/ (hyoo-RIS-tik) and stress NAL in "rationality".',
          },
          example: 'heuristic · bounded rationality · anchoring',
        },
      ],
      audioLines: [
        'Textbook models assume buyers weigh every variable, yet bounded rationality limits our cognitive bandwidth.',
        'When choices multiply, shoppers default to mental heuristics such as brand familiarity or star ratings.',
        'Retailers routinely leverage the anchoring effect by placing a premium tier beside a mid-range subscription.',
        'Even after purchasing, confirmation bias keeps customers searching for evidence that validates their decision.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và kể lại một lần bạn hoặc người quen bị hiệu ứng neo (anchoring effect) tác động khi mua sắm.',
          en: 'Shadow the 4 lines and describe one real situation where the anchoring effect influenced a purchase.',
        },
      ],
      voicePromptEn: 'Because of bounded rationality, shoppers rely on mental heuristics and remain vulnerable to the anchoring effect.',
      voicePromptVi: 'Do tính hợp lý có giới hạn, người mua dựa vào lối tắt tư duy và dễ bị tác động bởi hiệu ứng neo.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về Ác cảm mất mát (Loss Aversion) & Thiên kiến giữ nguyên trạng!',
        en: 'Day 2: Listening to unpack Loss Aversion, Endowment & Status Quo Bias!',
      },
    },
    {
      dayNumber: 2,
      slug: 'loss-aversion-status-quo-bias',
      title: {
        vi: 'Ác cảm mất mát, Hiệu ứng sở hữu & Thiên kiến nguyên trạng',
        en: 'Loss Aversion, Endowment & Status Quo Bias',
      },
      subtitle: {
        vi: 'loss aversion, endowment effect, status quo bias, asymmetric',
        en: 'Understand why losing $100 hurts twice as much as gaining $100 feels good',
      },
      goal: {
        vi: 'Nghe hiểu các thí nghiệm kinh tế học hành vi về nỗi sợ mất mát (loss aversion) và sức ỳ tâm lý khi giữ nguyên lựa chọn cũ.',
        en: 'Comprehend behavioral research explaining asymmetric loss sensitivity and inertia.',
      },
      intro: {
        vi: 'Vì sao dùng thử miễn phí 30 ngày lại có tỷ lệ chuyển đổi cao hơn giảm giá trực tiếp? Câu trả lời nằm ở ác cảm mất mát (loss aversion) và hiệu ứng sở hữu (endowment effect). Hôm nay bạn luyện nghe phân tích chuyên sâu về hiện tượng này.',
        en: 'Why do 30-day free trials convert better than upfront discounts? Once people feel ownership, parting with a benefit hurts disproportionately. Today you audit behavioral findings on loss aversion.',
      },
      vocab: [
        {
          en: 'loss aversion',
          ipa: '/lɑːs əˈvɜːr.ʒən/',
          vi: 'ác cảm mất mát (nỗi đau khi mất lớn hơn niềm vui khi được cùng giá trị)',
          example: 'Loss aversion explains why framing a fee as "avoiding a penalty" outperforms "earning a bonus."',
          exampleVi: 'Ác cảm mất mát giải thích vì sao cách diễn đạt "tránh bị phạt" hiệu quả hơn "nhận tiền thưởng".',
        },
        {
          en: 'endowment effect',
          ipa: '/ɪnˈdaʊ.mənt ɪˈfekt/',
          vi: 'hiệu ứng sở hữu (định giá món đồ cao hơn hẳn ngay khi đã thuộc về mình)',
          example: 'Free trial periods trigger the endowment effect so canceling feels like losing an existing perk.',
          exampleVi: 'Thời gian dùng thử miễn phí kích hoạt hiệu ứng sở hữu khiến việc hủy gói mang cảm giác mất đi quyền lợi sẵn có.',
        },
        {
          en: 'status quo bias',
          ipa: '/ˌsteɪ.t̬əs ˈkwoʊ ˈbaɪ.əs/',
          vi: 'thiên kiến giữ nguyên trạng (ngại thay đổi dù có phương án tốt hơn)',
          example: 'Status quo bias keeps millions of savers in low-yield bank accounts for years.',
          exampleVi: 'Thiên kiến giữ nguyên trạng giữ hàng triệu người gửi tiết kiệm ở lại các tài khoản lãi suất thấp suốt nhiều năm.',
        },
        {
          en: 'asymmetric',
          ipa: '/ˌeɪ.sɪˈmet.rɪk/',
          vi: 'bất đối xứng, không cân xứng',
          example: 'Humans exhibit an asymmetric emotional response to financial losses versus equivalent windfalls.',
          exampleVi: 'Con người thể hiện phản ứng cảm xúc bất đối xứng giữa tổn thất tài chính và khoản lợi tương đương.',
        },
      ],
      patterns: [
        {
          en: 'Because psychological pain from losses is [asymmetric], [loss aversion] reinforces [status quo bias] even when switching is objectively beneficial.',
          vi: 'Vì nỗi đau tâm lý từ mất mát mang tính [bất đối xứng], [ác cảm mất mát] củng cố [thiên kiến nguyên trạng] ngay cả khi chuyển đổi có lợi rõ rệt.',
        },
      ],
      pronunciation: [
        {
          sound: 'asymmetric /ˌeɪ.sɪˈmet.rɪk/ · endowment /ɪnˈdaʊ.mənt/',
          ipa: '/ˌeɪ.sɪˈmet.rɪk · ɪnˈdaʊ.mənt/',
          tip: {
            vi: 'Nhấn âm MET trong "asymmetric" và âm DOW trong "endowment" (in-DOW-muhnt).',
            en: 'Stress MET in "asymmetric" and DOW in "endowment" (in-DOW-muhnt).',
          },
          example: 'asymmetric · endowment · status quo',
        },
      ],
      audioLines: [
        'Behavioral economists have repeatedly shown that our reaction to gains and losses is starkly asymmetric.',
        'Losing a hundred dollars stings roughly twice as hard as finding a hundred dollars delights us.',
        'Once customers experience a thirty-day trial, the endowment effect turns cancellation into a perceived loss.',
        'Combined with status quo bias, this inertia explains why subscribers rarely switch plans proactively.',
      ],
      missionSteps: [
        {
          vi: 'Nghe phân tích hành vi người tiêu dùng và hoàn thành bài trắc nghiệm 3 câu.',
          en: 'Listen to the behavioral briefings and answer the 3 comprehension questions.',
        },
      ],
      voicePromptEn: 'Asymmetric loss aversion and the endowment effect explain why status quo bias anchors so many subscription decisions.',
      voicePromptVi: 'Ác cảm mất mát bất đối xứng và hiệu ứng sở hữu giải thích vì sao thiên kiến nguyên trạng neo giữ nhiều quyết định gia hạn dịch vụ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Kiến trúc lựa chọn (Choice Architecture) & Cú hích đạo đức (Ethical Nudges)!',
        en: 'Day 3: Choice Architecture & Ethical Nudging vs. Dark Patterns!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích kinh tế học hành vi và chọn đáp án đúng.',
          en: 'Listen to each behavioral economics excerpt and select the correct option.',
        },
        items: [
          {
            id: 'w313-d2-q1',
            audioText: 'A software firm noticed higher conversion when offering a thirty-day full-access trial instead of an immediate twenty-percent discount, because once users customized their workspace, the endowment effect made downgrading feel painful.',
            question: {
              vi: 'Vì sao gói dùng thử 30 ngày lại hiệu quả hơn giảm giá ngay 20%?',
              en: 'Why did the 30-day full-access trial outperform an immediate discount?',
            },
            options: [
              'Users forgot their passwords after thirty days',
              'Customizing the workspace triggered the endowment effect, making loss feel painful',
              'The twenty-percent discount excluded enterprise accounts',
              'Customer support required a written cancellation letter',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khi người dùng đã tùy biến không gian làm việc, hiệu ứng sở hữu khiến việc hạ cấp mang cảm giác mất mát.',
              en: 'Customizing the workspace triggered the endowment effect so downgrading felt like a loss.',
            },
          },
          {
            id: 'w313-d2-q2',
            audioText: 'Even when an energy supplier offers an identical tariff at a fifteen-percent lower rate, status quo bias keeps most households on their legacy contract simply to avoid perceived transition hassle.',
            question: {
              vi: 'Thiên kiến giữ nguyên trạng (status quo bias) khiến hộ gia đình hành xử thế nào?',
              en: 'How does status quo bias affect households in the energy example?',
            },
            options: [
              'They switch suppliers every single quarter to chase promos',
              'They install solar panels immediately without comparing quotes',
              'They stay on costlier legacy contracts to avoid switching friction',
              'They reduce electricity usage by fifteen percent overnight',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Họ giữ nguyên hợp đồng cũ đắt hơn chỉ để né tránh phiền toái chuyển đổi.',
              en: 'Households remain on legacy contracts despite cheaper identical tariffs to avoid perceived hassle.',
            },
          },
          {
            id: 'w313-d2-q3',
            audioText: 'Because human valuation is asymmetric, utility companies saw greater participation when framing insulation grants as "stopping three hundred dollars in annual heat loss" rather than "saving three hundred dollars."',
            question: {
              vi: 'Cách diễn đạt nào thu hút người dân tham gia trợ cấp cách nhiệt tốt hơn?',
              en: 'Which framing drove higher participation in the insulation grant?',
            },
            options: [
              'Framing it as preventing a $300 annual loss',
              'Promising a $300 lottery ticket for homeowners',
              'Sending a twenty-page engineering manual by mail',
              'Raising winter electricity rates without prior notice',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhấn mạnh việc "ngăn mất 300 USD" đánh trúng tâm lý ác cảm mất mát bất đối xứng.',
              en: 'Framing it as stopping a $300 loss leverages asymmetric loss aversion.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'choice-architecture-ethical-nudging',
      title: {
        vi: 'Kiến trúc lựa chọn, Cú hích (Nudge) & Ranh giới đạo đức',
        en: 'Choice Architecture & Ethical Nudging',
      },
      subtitle: {
        vi: 'choice architecture, nudge, default option, dark pattern',
        en: 'Distinguish helpful behavioral design from manipulative dark patterns',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa thiết kế hỗ trợ lựa chọn có lợi (nudge) và thủ thuật gài bẫy người dùng (dark pattern).',
        en: 'Contrast benevolent choice architecture and ethical nudges with coercive dark patterns.',
      },
      intro: {
        vi: 'Mọi giao diện đặt hàng hay mẫu đăng ký đều đang âm thầm định hướng hành vi của bạn—đó là kiến trúc lựa chọn (choice architecture). Ngày 3 giúp bạn gọi tên chính xác ranh giới giữa cú hích tích cực (nudge) và thiết kế đánh lừa (dark pattern).',
        en: 'Every checkout screen or enrollment form shapes decisions—there is no neutral layout. Day 3 draws the ethical line between helpful nudges and manipulative dark patterns.',
      },
      vocab: [
        {
          en: 'choice architecture',
          ipa: '/tʃɔɪs ˈɑːr.kə.tek.tʃɚ/',
          vi: 'kiến trúc lựa chọn (cách sắp xếp, trình bày các phương án để tác động hành vi)',
          example: 'Thoughtful choice architecture places healthy snacks at eye level without banning desserts.',
          exampleVi: 'Kiến trúc lựa chọn tinh tế đặt đồ ăn lành mạnh ngang tầm mắt mà không cấm đoán món tráng miệng.',
        },
        {
          en: 'nudge',
          ipa: '/nʌdʒ/',
          vi: 'cú hích hành vi (gợi ý nhẹ nhàng giúp người chọn quyết định tốt hơn mà không ép buộc)',
          example: 'Automatic pension enrollment acts as a gentle nudge that boosts retirement savings dramatically.',
          exampleVi: 'Tự động ghi danh quỹ hưu trí đóng vai trò như một cú hích nhẹ giúp tăng mạnh tỷ lệ tiết kiệm tuổi già.',
        },
        {
          en: 'default option',
          ipa: '/dɪˈfɑːlt ˈɑːp.ʃən/',
          vi: 'lựa chọn mặc định (phương án tự động áp dụng nếu người dùng không đổi)',
          example: 'Setting paperless billing as the default option cut printing waste across the bank by sixty percent.',
          exampleVi: 'Đặt hóa đơn điện tử làm lựa chọn mặc định giúp ngân hàng giảm sáu mươi phần trăm rác thải giấy.',
        },
        {
          en: 'dark pattern',
          ipa: '/dɑːrk ˈpæt̬.ɚn/',
          vi: 'thiết kế tối / gài bẫy UX (gây hiểu nhầm để ép người dùng mua thêm hoặc khó hủy)',
          example: 'Hiding the unsubscribe button in tiny gray text is a textbook dark pattern that erodes trust.',
          exampleVi: 'Giấu nút hủy đăng ký bằng chữ xám li ti là một thiết kế gài bẫy kinh điển làm xói mòn niềm tin.',
        },
      ],
      patterns: [
        {
          en: 'A legitimate [nudge] preserves freedom of choice through transparent [choice architecture], whereas a [dark pattern] exploits a [default option] to trap users.',
          vi: 'Một [cú hích] chính đáng giữ nguyên tự do lựa chọn qua [kiến trúc lựa chọn] minh bạch, còn [thiết kế gài bẫy] lợi dụng [lựa chọn mặc định] để bẫy người dùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'architecture /ˈɑːr.kə.tek.tʃɚ/ · nudge /nʌdʒ/',
          ipa: '/ˈɑːr.kə.tek.tʃɚ · nʌdʒ/',
          tip: {
            vi: 'Đọc "architecture" là AR-kuh-tek-chur (âm /k/ chứ không phải /tʃ/ ở "ch") và giữ âm cuối /dʒ/ tròn trong "nudge".',
            en: 'Pronounce "ch" as /k/ in "architecture" (AR-kuh-tek-chur) and release the final /dʒ/ in "nudge".',
          },
          example: 'choice architecture · nudge · dark pattern',
        },
      ],
      audioLines: [
        'Because no menu or interface is ever truly neutral, every product designer is a choice architect.',
        'An ethical nudge guides people toward outcomes they themselves value, while keeping opt-outs effortless.',
        'For example, making green energy the default option raises adoption without restricting consumer freedom.',
        'By contrast, sneaking paid add-ons into checkout baskets is a dark pattern that invites regulatory backlash.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ "nudge" tích cực và 1 "dark pattern" bạn từng gặp trên ứng dụng.',
          en: 'Shadow the 4 lines and contrast one helpful nudge with one dark pattern you have seen in an app.',
        },
      ],
      voicePromptEn: 'Ethical choice architecture uses a transparent default option as a helpful nudge rather than slipping into a manipulative dark pattern.',
      voicePromptVi: 'Kiến trúc lựa chọn có đạo đức dùng phương án mặc định minh bạch như một cú hích hữu ích thay vì trượt sang thiết kế gài bẫy.',
      nextDayTeaser: {
        vi: 'Ngày 4: Chiết khấu hypebol (Hyperbolic Discounting) & Thiết bị cam kết!',
        en: 'Day 4: Hyperbolic Discounting, Present Bias & Commitment Devices!',
      },
    },
    {
      dayNumber: 4,
      slug: 'hyperbolic-discounting-intertemporal-choice',
      title: {
        vi: 'Thiên kiến hiện tại & Sự đánh đổi theo thời gian',
        en: 'Hyperbolic Discounting & Intertemporal Choice',
      },
      subtitle: {
        vi: 'hyperbolic discounting, present bias, commitment device, friction',
        en: 'Explain why consumers overvalue immediate gratification over future rewards',
      },
      goal: {
        vi: 'Phân tích vì sao con người ưu tiên phần thưởng tức thời ("mua trước trả sau") và cách thiết kế cơ chế tự cam kết.',
        en: 'Analyze present bias in spending and saving, and explain how commitment devices counteract it.',
      },
      intro: {
        vi: 'Tại sao ai cũng muốn tiết kiệm cho tương lai nhưng lại dễ chốt đơn ngay lúc nửa đêm? Kinh tế học hành vi gọi đó là "chiết khấu hypebol" và "thiên kiến hiện tại". Ngày 4 mang đến bộ từ vựng sắc bén về tâm lý tiêu dùng liên thời gian.',
        en: 'Why do we plan to save tomorrow yet splurge tonight? Behavioral science calls this hyperbolic discounting and present bias. Day 4 unpacks how friction and commitment devices reshape habits.',
      },
      vocab: [
        {
          en: 'hyperbolic discounting',
          ipa: '/ˌhaɪ.pɚˈbɑː.lɪk dɪˈskaʊn.t̬ɪŋ/',
          vi: 'chiết khấu hypebol (giảm mạnh giá trị phần thưởng tương lai để chọn lợi ích ngay lập tức)',
          example: 'Hyperbolic discounting fuels impulse buy-now-pay-later purchases despite steep late penalties.',
          exampleVi: 'Chiết khấu hypebol thúc đẩy hành vi mua trước trả sau bốc đồng bất chấp phí trễ hạn cao.',
        },
        {
          en: 'present bias',
          ipa: '/ˈprez.ənt ˈbaɪ.əs/',
          vi: 'thiên kiến hiện tại (đặt trọng số quá cao cho khoái cảm hoặc chi phí ngay lúc này)',
          example: 'Present bias makes tomorrow’s gym session feel easy while today’s workout feels exhausting.',
          exampleVi: 'Thiên kiến hiện tại khiến buổi tập ngày mai có vẻ nhẹ nhàng còn buổi tập hôm nay lại quá mệt mỏi.',
        },
        {
          en: 'commitment device',
          ipa: '/kəˈmɪt.mənt dɪˈvaɪs/',
          vi: 'cơ chế tự cam kết (ràng buộc bản thân trước để tránh bỏ cuộc giữa chừng)',
          example: 'Locking funds in a penalty-bearing savings vault acts as a practical commitment device.',
          exampleVi: 'Khóa tiền trong sổ tiết kiệm có phí rút sớm đóng vai trò như một cơ chế tự cam kết thiết thực.',
        },
        {
          en: 'friction',
          ipa: '/ˈfrɪk.ʃən/',
          vi: 'lực cản / độ trễ quy trình (thêm hoặc bớt bước để điều chỉnh hành vi)',
          example: 'One-click checkout removes purchasing friction, whereas removing saved cards restores deliberate pause.',
          exampleVi: 'Thanh toán một chạm xóa bỏ lực cản mua hàng, còn xóa thẻ đã lưu giúp khôi phục khoảng dừng cân nhắc.',
        },
      ],
      patterns: [
        {
          en: 'To counteract [present bias] and [hyperbolic discounting], savers can introduce deliberate [friction] or adopt a binding [commitment device].',
          vi: 'Để đối trọng với [thiên kiến hiện tại] và [chiết khấu hypebol], người tiết kiệm có thể tạo [lực cản] có chủ đích hoặc dùng [cơ chế tự cam kết] ràng buộc.',
        },
      ],
      pronunciation: [
        {
          sound: 'hyperbolic /ˌhaɪ.pɚˈbɑː.lɪk/ · friction /ˈfrɪk.ʃən/',
          ipa: '/ˌhaɪ.pɚˈbɑː.lɪk · ˈfrɪk.ʃən/',
          tip: {
            vi: 'Nhấn âm BAL trong "hyperbolic" (hy-per-BOL-ik), không đọc theo tiếng Việt "hy-pe-bôn".',
            en: 'Stress BOL in "hyperbolic": hy-per-BOL-ik.',
          },
          example: 'hyperbolic discounting · present bias · commitment device',
        },
      ],
      audioLines: [
        'Under hyperbolic discounting, an immediate reward looms far larger than a superior payoff next year.',
        'Driven by present bias, consumers frequently underestimate future repayment strain at checkout.',
        'Adding minor friction—such as a twenty-four-hour cooling-off cart—curbs impulsive spending dramatically.',
        'Meanwhile, automated payroll deductions serve as a reliable commitment device for long-term wealth building.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và chia sẻ 1 cơ chế tự cam kết (commitment device) hoặc lực cản (friction) giúp giảm chi tiêu bốc đồng.',
          en: 'Shadow the 4 lines and explain one friction tweak or commitment device that curbs impulse spending.',
        },
      ],
      voicePromptEn: 'Adding slight checkout friction or a binding commitment device helps consumers overcome present bias and hyperbolic discounting.',
      voicePromptVi: 'Thêm một chút lực cản khi thanh toán hoặc cơ chế tự cam kết giúp người tiêu dùng vượt qua thiên kiến hiện tại và chiết khấu hypebol.',
      nextDayTeaser: {
        vi: 'Ngày 5: Hiệu ứng đám đông, Khung khan hiếm & Tổng hợp tâm lý giá!',
        en: 'Day 5: Social Proof, Scarcity Framing & Behavioral Pricing Synthesis!',
      },
    },
    {
      dayNumber: 5,
      slug: 'social-proof-scarcity-synthesis',
      title: {
        vi: 'Bằng chứng xã hội, Tâm lý khan hiếm & Tổng hợp hành vi',
        en: 'Social Proof, Scarcity Framing & Behavioral Synthesis',
      },
      subtitle: {
        vi: 'social proof, herd behavior, salience, decoy pricing',
        en: 'Synthesize cognitive biases, nudges, and pricing psychology into an executive critique',
      },
      goal: {
        vi: 'Tổng hợp toàn diện các cơ chế tâm lý thị trường—từ bằng chứng xã hội đến gói mồi (decoy pricing)—trong bài nói C1 liền mạch.',
        en: 'Integrate social proof, salience, and decoy pricing into a nuanced 1-minute behavioral critique.',
      },
      intro: {
        vi: 'Vì sao quán đông khách lại càng đông, hay gói cỡ vừa bỗng trở nên hấp dẫn lạ thường khi đứng cạnh gói cỡ lớn đắt hơn một chút? Ngày 5 kết nối toàn bộ hệ thống tâm lý tiêu dùng của Tuần 313.',
        en: 'Why do crowded restaurants attract even longer lines, and why does a middle tier suddenly look like a bargain next to a slightly pricier decoy? Day 5 weaves all Week 313 insights together.',
      },
      vocab: [
        {
          en: 'social proof',
          ipa: '/ˈsoʊ.ʃəl pruːf/',
          vi: 'bằng chứng xã hội (xu hướng làm theo số đông khi chưa chắc chắn)',
          example: 'Verified buyer badges provide social proof that reduces hesitation for first-time visitors.',
          exampleVi: 'Huy hiệu người mua đã xác thực tạo bằng chứng xã hội giúp giảm do dự cho khách ghé lần đầu.',
        },
        {
          en: 'herd behavior',
          ipa: '/hɜːrd bɪˈheɪ.vjɚ/',
          vi: 'hành vi bầy đàn (chạy theo đám đông bất chấp phân tích riêng)',
          example: 'Herd behavior can inflate speculative retail bubbles long after fundamentals deteriorate.',
          exampleVi: 'Hành vi bầy đàn có thể thổi phồng bong bóng đầu cơ cá nhân rất lâu sau khi nền tảng cơ bản đã xấu đi.',
        },
        {
          en: 'salience',
          ipa: '/ˈseɪ.li.əns/',
          vi: 'độ nổi bật thu hút sự chú ý (thứ đập vào mắt dễ chi phối quyết định)',
          example: 'Increasing the salience of annual subscription totals prompted more users to cancel unused apps.',
          exampleVi: 'Tăng độ nổi bật của tổng chi phí gói năm đã khiến nhiều người dùng hủy các ứng dụng không xài tới.',
        },
        {
          en: 'decoy pricing',
          ipa: '/ˈdiː.kɔɪ ˈpraɪ.sɪŋ/',
          vi: 'định giá mồi nhử (thêm phương án kém hấp dẫn để đẩy khách chọn gói mục tiêu)',
          example: 'Through clever decoy pricing, the cinema nudged patrons from the small popcorn straight to the large.',
          exampleVi: 'Nhờ định giá mồi nhử khéo léo, rạp phim đã đẩy khách từ bắp cỡ nhỏ sang thẳng cỡ lớn.',
        },
      ],
      patterns: [
        {
          en: 'By amplifying [salience] and deploying [decoy pricing] alongside [social proof], marketers steer choices without altering underlying product value.',
          vi: 'Bằng cách tăng [độ nổi bật] và áp dụng [định giá mồi] cùng [bằng chứng xã hội], nhà tiếp thị điều hướng lựa chọn mà không đổi giá trị thực của sản phẩm.',
        },
      ],
      pronunciation: [
        {
          sound: 'salience /ˈseɪ.li.əns/ · decoy /ˈdiː.kɔɪ/',
          ipa: '/ˈseɪ.li.əns · ˈdiː.kɔɪ/',
          tip: {
            vi: 'Đọc "salience" ba âm tiết SAY-lee-uhns, và nhấn âm đầu DEE trong danh từ "decoy".',
            en: 'Pronounce "salience" as SAY-lee-uhns and stress the first syllable DEE in noun "decoy".',
          },
          example: 'salience · decoy pricing · herd behavior',
        },
      ],
      audioLines: [
        'When consumers face uncertainty, social proof acts as a powerful shortcut to gauge credibility.',
        'Yet unchecked social proof can spiral into herd behavior during viral product drops or market rallies.',
        'On pricing pages, decoy pricing shifts relative value perceptions by introducing an intentionally unattractive middle option.',
        'Ultimately, ethical firms raise the salience of total costs so trust endures long after initial conversion.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài tổng kết 45–60 giây phân tích cách doanh nghiệp ứng dụng kinh tế học hành vi có trách nhiệm.',
          en: 'Shadow the 4 lines and record a 45–60s synthesis on applying behavioral economics responsibly.',
        },
      ],
      voicePromptEn: 'While decoy pricing and social proof shape short-term conversion, highlighting cost salience preserves long-term consumer trust.',
      voicePromptVi: 'Trong khi định giá mồi và bằng chứng xã hội tác động chuyển đổi ngắn hạn, làm nổi bật tổng chi phí giúp giữ niềm tin lâu dài.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây về Tâm lý người tiêu dùng & Định giá!',
        en: 'Day 6: 8-second Speed Drill on Behavioral Economics & Pricing!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week313-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Kinh tế học hành vi & Chiến lược giá',
        en: 'Speed Drill: Behavioral Economics & Pricing Strategy',
      },
      subtitle: {
        vi: 'framing effect, sunk cost, cognitive overload, opt-out',
        en: 'Diagnose consumer psychology traps rapidly in 8 seconds',
      },
      goal: {
        vi: 'Gọi tên và giải thích nhanh trong 8 giây các bẫy tâm lý như chi phí chìm, quá tải lựa chọn và hiệu ứng khung.',
        en: 'Diagnose framing effects, sunk costs, and choice overload within 8 seconds.',
      },
      intro: {
        vi: 'Speed Drill Tuần 313! Hãy tưởng tượng bạn đang trong buổi họp sản phẩm và cần chỉ ra ngay cơ chế hành vi ẩn sau hành động của khách hàng trong vòng 8 giây.',
        en: 'Week 313 Speed Drill! Imagine a fast-paced product review where you must diagnose the behavioral driver behind user behavior in 8 seconds flat.',
      },
      vocab: [
        {
          en: 'framing effect',
          ipa: '/ˈfreɪ.mɪŋ ɪˈfekt/',
          vi: 'hiệu ứng khung (cùng dữ kiện nhưng cách diễn đạt khác dẫn đến quyết định khác)',
          example: 'The framing effect explains why "ninety-five percent fat-free" outsells "five percent fat."',
          exampleVi: 'Hiệu ứng khung giải thích vì sao nhãn "95% không chất béo" bán chạy hơn "chứa 5% chất béo".',
        },
        {
          en: 'sunk cost',
          ipa: '/sʌŋk kɑːst/',
          vi: 'chi phí chìm (khoản đã bỏ ra không thể thu hồi nhưng vẫn níu giữ quyết định sai)',
          example: 'Respecting sunk cost fallacy keeps managers pouring capital into failing legacy software.',
          exampleVi: 'Mắc kẹt vào ngụy biện chi phí chìm khiến quản lý tiếp tục đổ vốn vào phần mềm cũ thất bại.',
        },
        {
          en: 'cognitive overload',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˈoʊ.vɚ.loʊd/',
          vi: 'quá tải nhận thức (quá nhiều lựa chọn hoặc thông tin khiến người dùng bỏ cuộc)',
          example: 'Presenting twelve insurance tiers at once triggered cognitive overload and slashed checkout completion.',
          exampleVi: 'Hiển thị mười hai gói bảo hiểm cùng lúc gây quá tải nhận thức và làm tụt tỷ lệ hoàn tất đơn.',
        },
        {
          en: 'opt-out',
          ipa: '/ˈɑːpt.aʊt/',
          vi: 'từ chối tham gia / tự động mặc định trừ khi chủ động rút lui',
          example: 'Opt-out organ donation policies consistently yield far higher participation than opt-in systems.',
          exampleVi: 'Chính sách hiến tạng mặc định trừ khi từ chối (opt-out) luôn đạt tỷ lệ tham gia cao hơn hẳn cơ chế tự đăng ký.',
        },
      ],
      patterns: [
        {
          en: 'Switching from twenty options to three curbs [cognitive overload], while an ethical [opt-out] design relies on the [framing effect] responsibly.',
          vi: 'Giảm từ hai mươi phương án xuống ba giúp hạn chế [quá tải nhận thức], còn cơ chế [từ chối tham gia] có đạo đức vận dụng [hiệu ứng khung] một cách minh bạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'cognitive /ˈkɑːɡ.nə.t̬ɪv/ · framing /ˈfreɪ.mɪŋ/',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv · ˈfreɪ.mɪŋ/',
          tip: {
            vi: 'Đọc rõ âm /ɡ/ trong "cognitive" (KOG-nuh-tiv), không nuốt âm thành "conitive".',
            en: 'Articulate the /ɡ/ clearly in "cognitive": KOG-nuh-tiv.',
          },
          example: 'cognitive overload · sunk cost · opt-out',
        },
      ],
      audioLines: [
        'When users abandon a pricing page with fifteen add-ons, cognitive overload is usually the culprit.',
        'The framing effect reminds product teams that identical numbers feel radically different depending on wording.',
        'Rationally, sunk costs are unrecoverable, yet loss aversion tempts teams to stay the wrong course.',
        'Ethical opt-out defaults work best when paired with plain-language reminders before billing begins.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời dứt khoát cả 3 tình huống Speed Drill trong 8 giây mỗi câu.',
          en: 'Answer all 3 behavioral Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Streamlining choices prevents cognitive overload, while recognizing sunk costs stops teams from compounding past mistakes.',
      voicePromptVi: 'Tinh gọn lựa chọn giúp ngăn quá tải nhận thức, còn nhận diện chi phí chìm giúp đội ngũ ngừng nhân rộng sai lầm cũ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp thiết kế lại bảng giá & quy trình onboarding minh bạch!',
        en: 'Day 7: Role-play an ethical pricing & onboarding redesign review!',
      },
      speedDrill: [
        {
          id: 'w313-sd1',
          promptEn: 'Your e-commerce checkout currently offers nine delivery tiers and abandonment is spiking. Diagnose why.',
          promptVi: 'Trang thanh toán đang có chín gói giao hàng và tỷ lệ bỏ giỏ tăng vọt. Hãy chẩn đoán nguyên nhân.',
          sampleAnswerEn: 'Nine tiers cause cognitive overload; simplifying to three clear options reduces friction and boosts conversion.',
          sampleAnswerVi: 'Chín gói gây quá tải nhận thức; tinh gọn còn ba lựa chọn rõ ràng giúp giảm lực cản và tăng chuyển đổi.',
          targetSeconds: 8,
        },
        {
          id: 'w313-sd2',
          promptEn: 'Explain why a 30-day free trial increases paid retention even more than an upfront discount.',
          promptVi: 'Giải thích vì sao dùng thử miễn phí 30 ngày giúp giữ chân khách trả phí tốt hơn giảm giá trực tiếp.',
          sampleAnswerEn: 'The trial activates the endowment effect and loss aversion, making cancellation feel like losing an owned benefit.',
          sampleAnswerVi: 'Gói dùng thử kích hoạt hiệu ứng sở hữu và ác cảm mất mát, khiến việc hủy gói giống như mất quyền lợi đang có.',
          targetSeconds: 8,
        },
        {
          id: 'w313-sd3',
          promptEn: 'What separates a constructive default nudge from a deceptive dark pattern?',
          promptVi: 'Điều gì phân biệt cú hích mặc định mang tính xây dựng với thiết kế gài bẫy (dark pattern)?',
          sampleAnswerEn: 'An ethical nudge preserves transparency and easy opt-out, whereas a dark pattern hides terms to trap users.',
          sampleAnswerVi: 'Cú hích đạo đức giữ sự minh bạch và hủy dễ dàng, còn thiết kế gài bẫy giấu điều khoản để bẫy người dùng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week313-roleplay',
      title: {
        vi: 'Nhập vai: Đánh giá Đạo đức Bảng giá & Trải nghiệm Đăng ký',
        en: 'Role-Play: Ethical Pricing & Onboarding Redesign',
      },
      subtitle: {
        vi: 'churn, retention, transparent, prosocial',
        en: '6-turn product strategy debate balancing conversion with consumer trust',
      },
      goal: {
        vi: 'Thương lượng giải pháp tăng tỷ lệ giữ chân khách hàng bằng kiến trúc lựa chọn minh bạch thay vì thủ thuật gài bẫy.',
        en: 'Negotiate sustainable retention strategies using transparent choice architecture instead of dark patterns.',
      },
      intro: {
        vi: 'Trưởng nhóm Tăng trưởng Marcus muốn ẩn nút hủy gói và thêm gói bảo hiểm mặc định để giảm tỷ lệ rời bỏ (churn). Với vai trò Chuyên gia Kinh tế Hành vi, bạn hãy thuyết phục Marcus chuyển sang giải pháp đạo đức và bền vững hơn!',
        en: 'Growth Lead Marcus proposes hiding the cancel button and pre-checking paid add-ons to cut churn. As Behavioral Product Strategist, steer him toward ethical, trust-building design in 6 turns.',
      },
      vocab: [
        {
          en: 'churn',
          ipa: '/tʃɜːrn/',
          vi: 'tỷ lệ khách hàng rời bỏ / hủy dịch vụ',
          example: 'Trapping reluctant users with cancel mazes only delays churn while wrecking brand referrals.',
          exampleVi: 'Giam chân người dùng miễn cưỡng bằng mê cung hủy gói chỉ trì hoãn tỷ lệ rời bỏ chứ còn phá hủy uy tín giới thiệu.',
        },
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'tỷ lệ giữ chân khách hàng',
          example: 'Long-term retention improves when users experience genuine habit-forming value during week one.',
          exampleVi: 'Tỷ lệ giữ chân dài hạn tăng khi người dùng cảm nhận giá trị thực chất ngay trong tuần đầu.',
        },
        {
          en: 'transparent',
          ipa: '/trænsˈper.ənt/',
          vi: 'minh bạch, rõ ràng không che giấu',
          example: 'Transparent renewal reminders two days before billing earned unexpectedly high goodwill.',
          exampleVi: 'Lời nhắc gia hạn minh bạch trước hai ngày tính phí mang lại thiện cảm cao ngoài mong đợi.',
        },
        {
          en: 'prosocial',
          ipa: '/ˌproʊˈsoʊ.ʃəl/',
          vi: 'vì lợi ích chung / hướng thiện cho cộng đồng và người dùng',
          example: 'Prosocial nudges—like default savings round-ups—align user wellbeing with platform engagement.',
          exampleVi: 'Các cú hích hướng lợi ích người dùng—như mặc định làm tròn tiền tiết kiệm—gắn kết phúc lợi khách hàng với mức độ gắn bó nền tảng.',
        },
      ],
      patterns: [
        {
          en: 'Rather than masking [churn] with a [dark pattern], [transparent] nudges drive genuine [retention] and [prosocial] loyalty.',
          vi: 'Thay vì che giấu [tỷ lệ rời bỏ] bằng [thiết kế gài bẫy], các cú hích [minh bạch] tạo ra [sự giữ chân] thực chất và lòng trung thành tích cực.',
        },
      ],
      pronunciation: [
        {
          sound: 'retention /rɪˈten.ʃən/ · prosocial /ˌproʊˈsoʊ.ʃəl/',
          ipa: '/rɪˈten.ʃən · ˌproʊˈsoʊ.ʃəl/',
          tip: {
            vi: 'Nhấn âm TEN trong "retention" và âm SO trong "prosocial".',
            en: 'Stress TEN in "retention" and SO in "prosocial".',
          },
          example: 'churn · retention · transparent · prosocial',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus (Growth Lead)',
          text: 'Our quarterly churn ticked up by two percent—what if we pre-select the annual plan and move cancellation to phone support?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Behavioral Strategist',
          text: 'That crosses straight into a dark pattern; artificial friction inflates short-term retention while destroying user trust.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus (Growth Lead)',
          text: 'Fair point, yet leaving the pricing page unchanged hurts revenue. How can behavioral design help ethically?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Behavioral Strategist',
          text: 'We can streamline five tiers down to three to cure cognitive overload and highlight annual savings clearly.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus (Growth Lead)',
          text: 'What about our trial users? Many never finish setting up their workspace before day fourteen.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Behavioral Strategist',
          text: 'Let’s use prosocial onboarding nudges plus a transparent renewal reminder so retention reflects real value.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Marcus và vận dụng ít nhất 4 thuật ngữ hành vi đã học trong tuần.',
          en: 'Complete all 6 turns with Marcus using at least 4 behavioral economics terms from Week 313.',
        },
      ],
      voicePromptEn: 'Transparent choice architecture and prosocial nudges reduce churn authentically without resorting to dark patterns.',
      voicePromptVi: 'Kiến trúc lựa chọn minh bạch và các cú hích hướng lợi ích người dùng giảm tỷ lệ rời bỏ thực chất mà không cần thiết kế gài bẫy.',
      nextDayTeaser: {
        vi: 'Tuần 314: Chính sách thuế, Ngân sách công & An sinh xã hội!',
        en: 'Week 314: Fiscal Policy, Public Budgets & Welfare!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp chiến lược sản phẩm giữa Trưởng nhóm Tăng trưởng Marcus và Chuyên gia Kinh tế Hành vi về thiết kế bảng giá.',
          en: 'Product strategy review between Growth Lead Marcus and the Behavioral Strategist on pricing and churn.',
        },
        partnerName: 'Marcus (Growth Lead)',
        learnerRole: 'Chuyên gia Kinh tế Hành vi (Behavioral Strategist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Look, churn jumped this quarter. If we pre-check the add-on insurance and bury the cancel link, revenue stabilizes immediately.',
            vi: 'Nghe này, tỷ lệ rời bỏ quý này tăng mạnh. Nếu mình tích sẵn gói bảo hiểm bổ sung và giấu link hủy đi, doanh thu ổn định ngay.',
          },
          {
            speaker: 'learner',
            en: 'Pre-checking add-ons and hiding cancellation is a dark pattern—it masks churn briefly while triggering backlash and regulatory risk.',
            vi: 'Tích sẵn gói phụ và giấu nút hủy là thiết kế gài bẫy—nó chỉ che tỷ lệ rời bỏ tạm thời trong khi gây phản ứng dữ dội và rủi ro pháp lý.',
            hint: {
              vi: 'Dùng "dark pattern", "churn", "regulatory risk".',
              en: 'Use "dark pattern", "churn", and "regulatory risk".',
            },
          },
          {
            speaker: 'partner',
            en: 'Okay, I hear you on trust. Still, our checkout conversion is slipping—what behavioral lever can we pull safely?',
            vi: 'Được rồi, mình hiểu vấn đề niềm tin. Nhưng tỷ lệ chốt đơn đang giảm—ta có thể dùng đòn bẩy hành vi nào an toàn?',
          },
          {
            speaker: 'learner',
            en: 'First, cut six tiers down to three to eliminate cognitive overload, and add transparent social proof beside our core plan.',
            vi: 'Trước tiên hãy giảm từ sáu gói xuống ba để xóa quá tải nhận thức, và đặt bằng chứng xã hội minh bạch cạnh gói chủ lực.',
            hint: {
              vi: 'Dùng "cognitive overload", "transparent", "social proof".',
              en: 'Use "cognitive overload", "transparent", and "social proof".',
            },
          },
          {
            speaker: 'partner',
            en: 'And how do we keep trial users from forgetting the product and canceling right before billing?',
            vi: 'Và làm sao để khách dùng thử không quên sản phẩm rồi hủy ngay trước ngày tính phí?',
          },
          {
            speaker: 'learner',
            en: 'Build a prosocial nudge during day-one setup so the endowment effect grows naturally, paired with a transparent renewal alert for lasting retention.',
            vi: 'Hãy tạo cú hích tích cực ngay khi cài đặt ngày đầu để hiệu ứng sở hữu hình thành tự nhiên, kèm thông báo gia hạn minh bạch nhằm giữ chân bền vững.',
            hint: {
              vi: 'Dùng "prosocial", "endowment effect", "transparent", "retention".',
              en: 'Use "prosocial", "endowment effect", "transparent", and "retention".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_314 = buildWeekLessons({
  weekNumber: 314,
  level: 'Level B2→C1',
  weekTitleVi: 'Chính sách thuế, Ngân sách công & An sinh xã hội',
  weekTitleEn: 'Fiscal Policy, Public Budgets & Welfare',
  days: [
    {
      dayNumber: 1,
      slug: 'fiscal-stance-countercyclical-policy',
      title: {
        vi: 'Lập trường tài khóa & Chính sách điều tiết ngược chu kỳ',
        en: 'Fiscal Stance & Countercyclical Policy',
      },
      subtitle: {
        vi: 'countercyclical, fiscal stimulus, austerity, automatic stabilizer',
        en: 'Debate when governments should expand spending versus tighten belts',
      },
      goal: {
        vi: 'Phân tích chính xác chính sách tài khóa ngược chu kỳ (countercyclical), kích thích kinh tế và thắt lưng buộc bụng.',
        en: 'Articulate the mechanics and timing of countercyclical fiscal stimulus, austerity, and automatic stabilizers.',
      },
      intro: {
        vi: 'Khi kinh tế suy thoái hay lạm phát nóng, ngân sách nhà nước đóng vai trò bộ giảm xóc vĩ mô. Tuần 314 trang bị cho bạn ngôn ngữ C1 sắc bén để thảo luận về chính sách tài khóa, hệ thống thuế và an sinh xã hội.',
        en: 'Public budgets act as macroeconomic shock absorbers. Week 314 equips you with precise C1 vocabulary to debate fiscal policy, taxation fairness, and welfare design.',
      },
      vocab: [
        {
          en: 'countercyclical',
          ipa: '/ˌkaʊn.t̬ɚˈsɪk.lɪ.kəl/',
          vi: 'ngược chu kỳ (bơm chi tiêu khi suy thoái, thu hẹp khi kinh tế quá nóng)',
          example: 'Countercyclical infrastructure spending cushions employment when private investment freezes.',
          exampleVi: 'Chi tiêu hạ tầng ngược chu kỳ giúp nâng đỡ việc làm khi đầu tư tư nhân đóng băng.',
        },
        {
          en: 'fiscal stimulus',
          ipa: '/ˈfɪs.kəl ˈstɪm.jə.ləs/',
          vi: 'gói kích thích tài khóa (tăng chi tiêu công hoặc giảm thuế để thúc đẩy tổng cầu)',
          example: 'Targeted fiscal stimulus lifted household demand without overheating supply-constrained sectors.',
          exampleVi: 'Kích thích tài khóa có trọng điểm đã nâng cầu hộ gia đình mà không làm quá nhiệt các ngành nghẽn cung.',
        },
        {
          en: 'austerity',
          ipa: '/ɑːˈster.ə.t̬i/',
          vi: 'chính sách thắt lưng buộc bụng (cắt giảm mạnh chi tiêu công để giảm thâm hụt)',
          example: 'Premature austerity during a fragile recovery often deepens recession and shrinks tax receipts.',
          exampleVi: 'Thắt lưng buộc bụng quá sớm trong giai đoạn phục hồi mong manh thường làm suy thoái sâu thêm và sụt giảm nguồn thu thuế.',
        },
        {
          en: 'automatic stabilizer',
          ipa: '/ˌɑː.t̬əˈmæt̬.ɪk ˈsteɪ.bə.laɪ.zɚ/',
          vi: 'bộ ổn định tự động (như trợ cấp thất nghiệp, thuế lũy tiến tự điều chỉnh theo chu kỳ)',
          example: 'Unemployment insurance functions as an automatic stabilizer that injects cash immediately during downturns.',
          exampleVi: 'Bảo hiểm thất nghiệp vận hành như một bộ ổn định tự động bơm tiền ngay lập tức khi kinh tế đi xuống.',
        },
      ],
      patterns: [
        {
          en: 'Unlike delayed legislative [fiscal stimulus], an [automatic stabilizer] operates in a [countercyclical] manner without parliamentary gridlock.',
          vi: 'Khác với [kích thích tài khóa] chờ phê duyệt chậm trễ, [bộ ổn định tự động] vận hành [ngược chu kỳ] mà không vướng bế tắc nghị trường.',
          note: {
            vi: 'Cấu trúc "Unlike X, Y..." giúp bạn so sánh chính sách rất sắc nét trong tranh luận học thuật.',
            en: '"Unlike X, Y..." provides an immediate C1 contrast between policy mechanisms.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'austerity /ɑːˈster.ə.t̬i/ · countercyclical /ˌkaʊn.t̬ɚˈsɪk.lɪ.kəl/',
          ipa: '/ɑːˈster.ə.t̬i · ˌkaʊn.t̬ɚˈsɪk.lɪ.kəl/',
          tip: {
            vi: 'Nhấn âm STER trong "austerity" (aw-STER-uh-tee) và âm SIK trong "countercyclical".',
            en: 'Stress STER in "austerity" and SIK in "countercyclical".',
          },
          example: 'austerity · countercyclical · fiscal stimulus',
        },
      ],
      audioLines: [
        'Sound fiscal management hinges on acting in a countercyclical rhythm rather than amplifying booms and busts.',
        'When private demand collapses, timely fiscal stimulus prevents temporary layoffs from turning structural.',
        'Even before lawmakers vote, automatic stabilizers like progressive taxes and jobless benefits cushion household income.',
        'By contrast, imposing harsh austerity amid weak growth can backfire by depressing GDP faster than debt falls.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích vì sao "automatic stabilizers" phản ứng nhanh hơn gói kích thích tài khóa thông thường.',
          en: 'Shadow the 4 lines and explain why automatic stabilizers act faster than discretionary stimulus bills.',
        },
      ],
      voicePromptEn: 'Effective countercyclical policy relies on automatic stabilizers first and avoids premature austerity during fragile recoveries.',
      voicePromptVi: 'Chính sách ngược chu kỳ hiệu quả dựa vào bộ ổn định tự động trước tiên và tránh thắt lưng buộc bụng quá sớm khi đà phục hồi còn yếu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về Thuế lũy tiến, Thuế lũy thoái & Người gánh thuế thực sự!',
        en: 'Day 2: Listening on Progressive Taxation & Real Tax Incidence!',
      },
    },
    {
      dayNumber: 2,
      slug: 'progressive-taxation-tax-incidence',
      title: {
        vi: 'Thuế lũy tiến, Tác động lũy thoái & Phân bổ gánh nặng thuế',
        en: 'Progressive Taxation, Regressive Impacts & Tax Incidence',
      },
      subtitle: {
        vi: 'progressive taxation, regressive, tax incidence, fiscal drag',
        en: 'Analyze who genuinely pays a tax once prices and wages adjust',
      },
      goal: {
        vi: 'Nghe phân tích kinh tế công để phân biệt ai là người nộp thuế trên giấy và ai là người chịu gánh nặng thuế thực tế (tax incidence).',
        en: 'Understand progressive versus regressive structures, fiscal drag, and real economic tax incidence.',
      },
      intro: {
        vi: 'Đánh thuế doanh nghiệp hay tăng thuế tiêu thụ đặc biệt: cuối cùng người lao động, cổ đông hay người tiêu dùng mới là bên chịu thiệt? Hôm nay bạn luyện nghe phân tích sâu về cấu trúc thuế và khái niệm "gánh nặng thuế thực tế" (tax incidence).',
        en: 'When governments raise payroll or consumption taxes, who ultimately bears the economic cost? Today you train your ear on tax incidence, regressive impacts, and fiscal drag.',
      },
      vocab: [
        {
          en: 'progressive taxation',
          ipa: '/prəˈɡres.ɪv tækˈseɪ.ʃən/',
          vi: 'thuế lũy tiến (thuế suất tăng theo mức thu nhập)',
          example: 'Progressive taxation ensures marginal rates rise gradually as household earnings climb into higher brackets.',
          exampleVi: 'Thuế lũy tiến bảo đảm thuế suất biên tăng dần khi thu nhập hộ gia đình bước vào các bậc cao hơn.',
        },
        {
          en: 'regressive',
          ipa: '/rɪˈɡres.ɪv/',
          vi: 'lũy thoái (chiếm tỷ trọng thu nhập cao hơn ở người nghèo so với người giàu)',
          example: 'Flat sales taxes on groceries are inherently regressive because low-income families spend nearly all they earn.',
          exampleVi: 'Thuế bán hàng đồng mức trên thực phẩm vốn mang tính lũy thoái vì gia đình thu nhập thấp chi gần hết tiền kiếm được.',
        },
        {
          en: 'tax incidence',
          ipa: '/tæks ˈɪn.sɪ.dəns/',
          vi: 'phân bổ gánh nặng thuế thực tế (ai thực sự chịu phần thuế sau điều chỉnh giá/lương)',
          example: 'Depending on price elasticity, the tax incidence of a fuel levy may fall heavily on commuters.',
          exampleVi: 'Tùy vào độ co giãn giá, gánh nặng thực tế của thuế nhiên liệu có thể dồn nặng lên người đi làm hằng ngày.',
        },
        {
          en: 'fiscal drag',
          ipa: '/ˈfɪs.kəl dræɡ/',
          vi: 'lực kéo tài khóa (lạm phát đẩy thu nhập danh nghĩa vào bậc thuế cao hơn dù sức mua không tăng)',
          example: 'Unindexed income brackets create stealth fiscal drag whenever inflation outpaces wage growth.',
          exampleVi: 'Các bậc thuế không điều chỉnh theo lạm phát tạo ra lực kéo tài khóa âm thầm mỗi khi lạm phát vượt tốc độ tăng lương.',
        },
      ],
      patterns: [
        {
          en: 'Although framed as a levy on suppliers, the true [tax incidence] often becomes [regressive] unless paired with rebates or [progressive taxation].',
          vi: 'Dù được gọi là khoản thu lên nhà cung cấp, [gánh nặng thuế thực tế] thường trở nên [lũy thoái] nếu không đi kèm hoàn thuế hoặc [thuế lũy tiến].',
        },
      ],
      pronunciation: [
        {
          sound: 'incidence /ˈɪn.sɪ.dəns/ · regressive /rɪˈɡres.ɪv/',
          ipa: '/ˈɪn.sɪ.dəns · rɪˈɡres.ɪv/',
          tip: {
            vi: 'Nhấn âm đầu IN trong "incidence" và âm GRES trong "regressive".',
            en: 'Stress IN in "incidence" and GRES in "regressive".',
          },
          example: 'tax incidence · regressive · fiscal drag',
        },
      ],
      audioLines: [
        'Statutory tax labels rarely tell the whole story; economists focus instead on real tax incidence.',
        'When consumers cannot easily switch away from essentials, retailers pass sales levies directly into shelf prices.',
        'That makes broad consumption taxes regressive unless low-income households receive targeted rebates.',
        'Meanwhile, freezing tax thresholds during inflation generates quiet fiscal drag that trims take-home pay.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài phân tích chính sách thuế và hoàn thành 3 câu trắc nghiệm.',
          en: 'Listen to the tax policy briefing and complete the 3-question quiz.',
        },
      ],
      voicePromptEn: 'Evaluating tax incidence reveals whether a seemingly neutral fee creates regressive pressure or hidden fiscal drag.',
      voicePromptVi: 'Đánh giá phân bổ gánh nặng thuế cho thấy liệu một khoản phí tưởng chừng trung lập có tạo áp lực lũy thoái hay lực kéo tài khóa ẩn hay không.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nợ công, Thâm hụt ngân sách & Không gian tài khóa!',
        en: 'Day 3: Sovereign Debt, Deficit Spending & Fiscal Space!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định kinh tế công và chọn câu trả lời chính xác.',
          en: 'Listen to each public finance excerpt and choose the right answer.',
        },
        items: [
          {
            id: 'w314-d2-q1',
            audioText: 'Even though a carbon fee is collected from fuel wholesalers, inelastic demand for daily commuting means most of the tax incidence lands on household drivers unless revenue is rebated.',
            question: {
              vi: 'Ai là bên chịu phần lớn gánh nặng thuế thực tế (tax incidence) trong trường hợp phí nhiên liệu?',
              en: 'Who bears most of the tax incidence in the fuel levy example?',
            },
            options: [
              'Foreign crude oil explorers exclusively',
              'Fuel wholesalers absorbing every cent of the fee',
              'Household drivers, because commuting demand is inelastic',
              'Railroad operators offering free weekend passes',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Do nhu cầu đi lại hằng ngày ít co giãn, nhà phân phối chuyển phần lớn chi phí vào giá bán cho hộ gia đình.',
              en: 'Because commuting demand is inelastic, most of the tax incidence passes to household drivers.',
            },
          },
          {
            id: 'w314-d2-q2',
            audioText: 'When a government leaves income tax brackets frozen during a period of six-percent inflation, workers receiving nominal cost-of-living raises drift into higher brackets—a phenomenon called fiscal drag.',
            question: {
              vi: 'Hiện tượng "fiscal drag" xảy ra khi nào?',
              en: 'When does fiscal drag occur according to the briefing?',
            },
            options: [
              'When governments slash corporate rates to zero overnight',
              'When frozen brackets push inflation-adjusted wages into higher tax tiers',
              'When citizens refuse to file annual electronic tax returns',
              'When central banks print commemorative silver coins',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Các bậc thuế giữ nguyên giữa lúc lạm phát đẩy lương danh nghĩa lên bậc thuế cao hơn gọi là fiscal drag.',
              en: 'Frozen tax brackets combined with inflation push nominal wage gains into higher tax tiers.',
            },
          },
          {
            id: 'w314-d2-q3',
            audioText: 'A flat ten-percent levy on staple groceries is regressive because lower-earners devote a vastly larger share of monthly income to food than affluent households do.',
            question: {
              vi: 'Vì sao thuế tiêu dùng đồng mức trên lương thực bị xem là lũy thoái (regressive)?',
              en: 'Why is a flat grocery tax considered regressive?',
            },
            options: [
              'It takes a larger share of income from lower-earning households',
              'It exempts luxury imported goods automatically',
              'It requires complex quarterly accounting from supermarkets',
              'It fluctuates every week with foreign exchange rates',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Người thu nhập thấp dành tỷ trọng thu nhập cho thực phẩm lớn hơn nhiều, nên thuế đồng mức bào mòn tỷ lệ thu nhập cao hơn ở họ.',
              en: 'Lower-income families spend a larger fraction of their income on food, so a flat tax hits them harder proportionally.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sovereign-debt-fiscal-space',
      title: {
        vi: 'Nợ công, Bội chi ngân sách & Không gian tài khóa',
        en: 'Sovereign Debt, Deficit Spending & Fiscal Space',
      },
      subtitle: {
        vi: 'fiscal space, debt-to-GDP ratio, crowding out, debt servicing',
        en: 'Evaluate when public borrowing invests in growth versus crowds out capital',
      },
      goal: {
        vi: 'Thảo luận khách quan về ngưỡng an toàn nợ công, chi phí trả lãi và ranh giới giữa đầu tư công sinh lời với hiệu ứng lấn át tư nhân.',
        en: 'Discuss sovereign borrowing limits, debt servicing costs, and crowding-out risks objectively.',
      },
      intro: {
        vi: 'Nợ công tự thân không hẳn là xấu nếu tiền vay tạo ra hạ tầng tăng trưởng vượt chi phí lãi vay—nhưng khi lãi suất tăng, chi phí trả nợ có thể bóp nghẹt ngân sách y tế, giáo dục. Ngày 3 giúp bạn phân tích sâu chủ đề này.',
        en: 'Public borrowing is neither inherently virtuous nor automatically reckless; what matters is fiscal space and return on spending. Day 3 builds nuance around debt ratios and crowding out.',
      },
      vocab: [
        {
          en: 'fiscal space',
          ipa: '/ˈfɪs.kəl speɪs/',
          vi: 'không gian tài khóa (dư địa ngân sách để chi tiêu/giảm thuế mà không mất ổn định nợ)',
          example: 'Years of prudent surpluses gave the treasury ample fiscal space to respond rapidly to the energy shock.',
          exampleVi: 'Nhiều năm thặng dư thận trọng đã tạo cho kho bạc không gian tài khóa dồi dào để ứng phó nhanh với cú sốc năng lượng.',
        },
        {
          en: 'debt-to-GDP ratio',
          ipa: '/det tə ˌdʒiː.diːˈpiː ˈreɪ.ʃoʊ/',
          vi: 'tỷ lệ nợ công trên GDP',
          example: 'Stabilizing the debt-to-GDP ratio depends as much on denominator growth as on deficit cuts.',
          exampleVi: 'Ổn định tỷ lệ nợ công trên GDP phụ thuộc vào tăng trưởng mẫu số (GDP) không kém gì việc cắt giảm thâm hụt.',
        },
        {
          en: 'crowding out',
          ipa: '/ˈkraʊ.dɪŋ aʊt/',
          vi: 'hiệu ứng lấn át (nhà nước vay nhiều đẩy lãi suất lên, thu hẹp vốn cho khu vực tư nhân)',
          example: 'Heavy sovereign issuance at full employment risks crowding out private capital investment.',
          exampleVi: 'Phát hành trái phiếu chính phủ ồ ạt khi nền kinh tế đã toàn dụng lao động có nguy cơ lấn át đầu tư tư nhân.',
        },
        {
          en: 'debt servicing',
          ipa: '/det ˈsɜːr.vɪ.sɪŋ/',
          vi: 'chi phí trả gốc và lãi nợ vay',
          example: 'Rising bond yields pushed annual debt servicing costs above the entire national higher-education budget.',
          exampleVi: 'Lợi suất trái phiếu tăng đã đẩy chi phí trả nợ hằng năm vượt cả ngân sách giáo dục đại học quốc gia.',
        },
      ],
      patterns: [
        {
          en: 'Preserving [fiscal space] ensures [debt servicing] remains manageable without [crowding out] productive private credit or inflating the [debt-to-GDP ratio].',
          vi: 'Duy trì [không gian tài khóa] bảo đảm [chi phí trả nợ] nằm trong tầm kiểm soát mà không [lấn át] tín dụng tư nhân hay thổi phồng [tỷ lệ nợ trên GDP].',
        },
      ],
      pronunciation: [
        {
          sound: 'debt /det/ · sovereign /ˈsɑːv.rən/',
          ipa: '/det · ˈsɑːv.rən/',
          tip: {
            vi: 'Chữ "b" trong "debt" hoàn toàn câm (/det/); "sovereign" đọc hai âm tiết SOV-ruhn.',
            en: 'Keep the "b" silent in "debt" (/det/), and say "sovereign" in two syllables: SOV-ruhn.',
          },
          example: 'debt-to-GDP ratio · debt servicing · fiscal space',
        },
      ],
      audioLines: [
        'Fiscal space measures a government’s capacity to borrow in a crisis without triggering investor panic.',
        'Economists track the debt-to-GDP ratio over time rather than fixating on nominal debt figures alone.',
        'When interest rates climb, escalating debt servicing expenses squeeze discretionary funds for schools and clinics.',
        'Borrowing during an already booming economy also risks crowding out private entrepreneurs seeking loans.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 trường hợp đầu tư công làm giảm tỷ lệ nợ/GDP về dài hạn.',
          en: 'Shadow the 4 lines and explain one type of public investment that can lower the debt-to-GDP ratio over time.',
        },
      ],
      voicePromptEn: 'Maintaining healthy fiscal space keeps debt servicing manageable and prevents public borrowing from crowding out private investment.',
      voicePromptVi: 'Giữ không gian tài khóa lành mạnh giúp chi phí trả nợ trong tầm kiểm soát và ngăn vay nợ công lấn át đầu tư tư nhân.',
      nextDayTeaser: {
        vi: 'Ngày 4: An sinh xã hội—Trợ cấp có điều kiện vs. Chương trình phổ quát!',
        en: 'Day 4: Social Safety Nets: Means-Tested vs. Universal Programs!',
      },
    },
    {
      dayNumber: 4,
      slug: 'welfare-design-targeted-vs-universal',
      title: {
        vi: 'Thiết kế An sinh: Trợ cấp nhắm mục tiêu vs. Phổ quát',
        en: 'Social Safety Nets: Targeted Transfers vs. Universal Programs',
      },
      subtitle: {
        vi: 'means-tested, universal basic income, social safety net, poverty trap',
        en: 'Weigh administrative efficiency, stigma, and work incentives in welfare design',
      },
      goal: {
        vi: 'So sánh ưu nhược điểm của trợ cấp xét thu nhập (means-tested) và phúc lợi phổ quát, đồng thời giải thích "bẫy nghèo" (poverty trap).',
        en: 'Compare means-tested versus universal welfare programs and explain how poverty traps arise.',
      },
      intro: {
        vi: 'An sinh xã hội nên tập trung trợ cấp cho nhóm thu nhập thấp nhất hay mở rộng phổ quát cho mọi công dân? Ngày 4 giúp bạn lập luận tinh tế về hiệu quả hành chính, động lực làm việc và bẫy phúc lợi.',
        en: 'Should welfare target only low-income households or cover everyone universally? Day 4 examines administrative trade-offs, eligibility cliffs, and poverty traps.',
      },
      vocab: [
        {
          en: 'means-tested',
          ipa: '/ˈmiːnz.tes.tɪd/',
          vi: 'xét theo điều kiện thu nhập/tài sản (chỉ cấp cho người dưới ngưỡng)',
          example: 'Means-tested housing vouchers direct scarce funds to families in acute need, though paperwork can deter applicants.',
          exampleVi: 'Phiếu hỗ trợ nhà ở xét theo thu nhập hướng nguồn lực hạn hẹp tới gia đình khó khăn nhất, dù thủ tục có thể làm nản lòng người nộp đơn.',
        },
        {
          en: 'universal basic income',
          ipa: '/ˌjuː.nəˈvɜːr.səl ˈbeɪ.sɪk ˈɪn.kʌm/',
          vi: 'thu nhập cơ bản phổ quát (trợ cấp định kỳ cho mọi công dân không điều kiện)',
          example: 'Critics contend that universal basic income carries prohibitive fiscal costs unless paired with broad tax reform.',
          exampleVi: 'Giới phản biện cho rằng thu nhập cơ bản phổ quát đòi hỏi chi phí ngân sách khổng lồ nếu không đi kèm cải cách thuế sâu rộng.',
        },
        {
          en: 'social safety net',
          ipa: '/ˈsoʊ.ʃəl ˈseɪf.ti net/',
          vi: 'mạng lưới an sinh xã hội',
          example: 'A resilient social safety net allows displaced workers time to retrain instead of accepting predatory debt.',
          exampleVi: 'Mạng lưới an sinh xã hội vững chắc giúp người lao động mất việc có thời gian đào tạo lại thay vì vay nợ nặng lãi.',
        },
        {
          en: 'poverty trap',
          ipa: '/ˈpɑː.vɚ.t̬i træp/',
          vi: 'bẫy nghèo (tăng lương nhẹ lại bị cắt trợ cấp khiến tổng thu nhập ròng sụt giảm)',
          example: 'Abrupt benefit cliffs create a poverty trap where taking extra shifts leaves a worker worse off.',
          exampleVi: 'Ngưỡng cắt trợ cấp đột ngột tạo ra bẫy nghèo khiến việc làm thêm giờ lại làm người lao động thiệt hơn.',
        },
      ],
      patterns: [
        {
          en: 'While [means-tested] aid targets the [social safety net] efficiently, phasing out benefits too steeply risks creating a [poverty trap].',
          vi: 'Trong khi trợ cấp [xét thu nhập] nhắm trúng [mạng lưới an sinh] hiệu quả, cắt trợ cấp quá gắt khi thu nhập tăng có nguy cơ tạo [bẫy nghèo].',
        },
      ],
      pronunciation: [
        {
          sound: 'means-tested /ˈmiːnz.tes.tɪd/ · universal /ˌjuː.nəˈvɜːr.səl/',
          ipa: '/ˈmiːnz.tes.tɪd · ˌjuː.nəˈvɜːr.səl/',
          tip: {
            vi: 'Giữ âm /z/ ở "means" và đọc âm /j/ ở đầu "universal" (yoo-nuh-VUR-suhl).',
            en: 'Keep the voiced /z/ in "means" and start "universal" with /juː/.',
          },
          example: 'means-tested · universal basic income · poverty trap',
        },
      ],
      audioLines: [
        'Designing a fair social safety net requires balancing fiscal precision against administrative simplicity.',
        'Means-tested programs concentrate aid on vulnerable households, yet complex audits can exclude eligible citizens.',
        'Even worse, sudden benefit cutoffs trigger a poverty trap that penalizes workers for earning modest raises.',
        'Consequently, many economists favor gradual benefit tapers rather than an expensive universal basic income.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng lời của bạn cách "benefit taper" (giảm dần trợ cấp) giúp tháo gỡ bẫy nghèo.',
          en: 'Shadow the 4 lines and explain in your own words how gradual benefit phase-outs prevent poverty traps.',
        },
      ],
      voicePromptEn: 'To fortify the social safety net without creating a poverty trap, means-tested benefits should phase out gradually as wages rise.',
      voicePromptVi: 'Để củng cố mạng lưới an sinh mà không tạo bẫy nghèo, trợ cấp xét thu nhập nên giảm dần từ từ khi tiền lương tăng lên.',
      nextDayTeaser: {
        vi: 'Ngày 5: Công bằng liên thế hệ & Tổng hợp bài toán ngân sách công!',
        en: 'Day 5: Intergenerational Equity & Public Budget Trade-Off Synthesis!',
      },
    },
    {
      dayNumber: 5,
      slug: 'intergenerational-equity-fiscal-synthesis',
      title: {
        vi: 'Công bằng liên thế hệ & Tổng hợp bài toán Ngân sách công',
        en: 'Intergenerational Equity & Budget Trade-Off Synthesis',
      },
      subtitle: {
        vi: 'intergenerational equity, entitlement, revenue base, earmarked',
        en: 'Synthesize taxation, debt sustainability, and welfare fairness in 1 minute',
      },
      goal: {
        vi: 'Kết nối cân bằng giữa chi tiêu phúc lợi hiện tại, cơ sở thu thuế bền vững và nghĩa vụ công bằng với thế hệ tương lai.',
        en: 'Deliver a balanced 1-minute C1 synthesis connecting revenue bases, entitlements, and intergenerational equity.',
      },
      intro: {
        vi: 'Khi dân số già hóa nhanh, ngân sách lương hưu và y tế tăng mạnh trong khi lực lượng lao động đóng thuế thu hẹp. Ngày 5 giúp bạn tổng hợp toàn bộ Tuần 314 qua góc nhìn công bằng giữa các thế hệ.',
        en: 'Aging demographics strain pay-as-you-go pensions and healthcare while shrinking the active workforce. Day 5 unites Week 314 around revenue sustainability and intergenerational fairness.',
      },
      vocab: [
        {
          en: 'intergenerational equity',
          ipa: '/ˌɪn.t̬ɚ.dʒen.əˈreɪ.ʃən.əl ˈek.wə.t̬i/',
          vi: 'công bằng liên thế hệ (không dồn gánh nặng nợ hoặc suy thoái môi trường sang thế hệ sau)',
          example: 'Intergenerational equity demands that current deficits finance enduring assets rather than routine consumption.',
          exampleVi: 'Công bằng liên thế hệ đòi hỏi thâm hụt hiện tại phải tài trợ cho tài sản lâu dài thay vì tiêu dùng thường xuyên.',
        },
        {
          en: 'entitlement',
          ipa: '/ɪnˈtaɪ.t̬əl.mənt/',
          vi: 'chương trình phúc lợi bắt buộc theo luật định (như hưu trí, bảo hiểm y tế công)',
          example: 'Unchecked entitlement growth gradually squeezes discretionary budgets for research and transit.',
          exampleVi: 'Chi phúc lợi bắt buộc tăng không kiểm soát dần bóp nghẹt ngân sách tùy ý cho nghiên cứu và giao thông.',
        },
        {
          en: 'revenue base',
          ipa: '/ˈrev.ə.nuː beɪs/',
          vi: 'cơ sở thu ngân sách (nền tảng đối tượng và hoạt động chịu thuế)',
          example: 'Closing narrow exemptions broadens the revenue base so statutory tax rates can stay competitive.',
          exampleVi: 'Bịt các miễn trừ hẹp giúp mở rộng cơ sở thu để thuế suất niêm yết vẫn giữ tính cạnh tranh.',
        },
        {
          en: 'earmarked',
          ipa: '/ˈɪr.mɑːrkt/',
          vi: 'được phân bổ riêng / chỉ định mục đích cụ thể',
          example: 'Payroll levies earmarked specifically for healthcare often enjoy stronger public compliance.',
          exampleVi: 'Khoản thu từ lương được chỉ định riêng cho y tế thường nhận được sự tuân thủ cao hơn từ công chúng.',
        },
      ],
      patterns: [
        {
          en: 'Safeguarding [intergenerational equity] requires broadening the [revenue base] and indexing [entitlement] commitments to realistic demographic trends.',
          vi: 'Bảo vệ [công bằng liên thế hệ] đòi hỏi mở rộng [cơ sở thu] và điều chỉnh cam kết [phúc lợi bắt buộc] theo xu hướng nhân khẩu học thực tế.',
        },
      ],
      pronunciation: [
        {
          sound: 'equity /ˈek.wə.t̬i/ · revenue /ˈrev.ə.nuː/',
          ipa: '/ˈek.wə.t̬i · ˈrev.ə.nuː/',
          tip: {
            vi: 'Nhấn âm đầu EK trong "equity" và REV trong "revenue" (REV-uh-noo).',
            en: 'Stress EK in "equity" and REV in "revenue" (REV-uh-noo).',
          },
          example: 'intergenerational equity · revenue base · earmarked',
        },
      ],
      audioLines: [
        'Every public budget reflects implicit choices about intergenerational equity between retirees and younger workers.',
        'As populations age, mandatory entitlement outlays rise automatically while traditional payroll tax pools shrink.',
        'Broadening the revenue base—and curbing regressive exemptions—stabilizes public finances more fairly than across-the-board cuts.',
        'Where trust is low, earmarked taxes tied visibly to schools or clinics strengthen civic legitimacy.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài nói 60 giây trình bày 3 trụ cột cho một ngân sách công bền vững.',
          en: 'Shadow the 4 lines and record a 60-second talk outlining three pillars of a sustainable public budget.',
        },
      ],
      voicePromptEn: 'Broadening the revenue base and earmarking funds transparently protect both the social safety net and intergenerational equity.',
      voicePromptVi: 'Mở rộng cơ sở thu ngân sách và phân bổ nguồn vốn minh bạch giúp bảo vệ cả mạng lưới an sinh lẫn công bằng liên thế hệ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây về Thuế, Nợ công & Phúc lợi!',
        en: 'Day 6: 8-second Speed Drill on Fiscal Policy & Welfare!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week314-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chính sách Thuế & Ngân sách công',
        en: 'Speed Drill: Fiscal Policy & Welfare Debates',
      },
      subtitle: {
        vi: 'broaden the base, loophole, multiplier effect, solvency',
        en: 'Field tough policy press questions concisely in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi gãy gọn trong 8 giây về hệ số nhân tài khóa, lỗ hổng thuế và tính bền vững của quỹ hưu trí.',
        en: 'Answer tough fiscal policy questions on multipliers, loopholes, and solvency within 8 seconds.',
      },
      intro: {
        vi: 'Speed Drill Tuần 314! Hãy vào vai chuyên viên phân tích ngân sách trả lời nhanh trước các câu hỏi từ báo chí và ủy ban tài chính.',
        en: 'Week 314 Speed Drill! Step into a budget analyst briefing and answer sharp fiscal questions in 8 seconds.',
      },
      vocab: [
        {
          en: 'broaden the base',
          ipa: '/ˈbrɑː.dən ðə beɪs/',
          vi: 'mở rộng cơ sở tính thuế (giảm miễn trừ để thu đều và công bằng hơn)',
          example: 'Reforming property valuations helped broaden the base without raising headline municipal rates.',
          exampleVi: 'Cải cách định giá bất động sản giúp mở rộng cơ sở thu mà không cần tăng thuế suất danh nghĩa.',
        },
        {
          en: 'loophole',
          ipa: '/ˈluːp.hoʊl/',
          vi: 'lỗ hổng pháp lý / kẽ hở trốn thuế hợp pháp',
          example: 'Closing cross-border transfer-pricing loopholes recovered billions in corporate tax revenue.',
          exampleVi: 'Bịt kẽ hở chuyển giá xuyên biên giới đã thu hồi hàng tỷ đô la tiền thuế doanh nghiệp.',
        },
        {
          en: 'multiplier effect',
          ipa: '/ˈmʌl.tə.plaɪ.ɚ ɪˈfekt/',
          vi: 'hiệu ứng số nhân (mỗi đồng chi tiêu công tạo ra nhiều đồng GDP lan tỏa)',
          example: 'Transfers to low-income households carry a high multiplier effect because funds are spent locally immediately.',
          exampleVi: 'Trợ cấp cho hộ thu nhập thấp tạo hiệu ứng số nhân cao vì tiền được chi tiêu ngay tại địa phương.',
        },
        {
          en: 'solvency',
          ipa: '/ˈsɑːl.vən.si/',
          vi: 'khả năng thanh toán dài hạn / sự vững mạnh tài chính của quỹ',
          example: 'Adjusting retirement ages gradually preserved pension solvency for the next three decades.',
          exampleVi: 'Điều chỉnh tuổi nghỉ hưu theo lộ trình đã bảo toàn khả năng chi trả của quỹ hưu trí cho ba thập kỷ tới.',
        },
      ],
      patterns: [
        {
          en: 'Closing a [loophole] to [broaden the base] funds targeted aid with a strong [multiplier effect] while safeguarding long-term [solvency].',
          vi: 'Bịt [lỗ hổng] để [mở rộng cơ sở thuế] giúp cấp vốn cho trợ cấp có [hiệu ứng số nhân] cao đồng thời bảo toàn [khả năng chi trả] dài hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'loophole /ˈluːp.hoʊl/ · solvency /ˈsɑːl.vən.si/',
          ipa: '/ˈluːp.hoʊl · ˈsɑːl.vən.si/',
          tip: {
            vi: 'Đọc rõ âm /h/ nhẹ trong "loophole" và nhấn âm đầu SOL trong "solvency".',
            en: 'Release a light /h/ in "loophole" and stress SOL in "solvency".',
          },
          example: 'loophole · solvency · multiplier effect',
        },
      ],
      audioLines: [
        'Policymakers often broaden the base by trimming narrow tax breaks rather than hiking headline rates.',
        'Closing offshore profit-shifting loopholes restores perceived fairness across domestic taxpayers.',
        'During recessions, public transit repairs generate a stronger multiplier effect than windfall rebates to top brackets.',
        'Long-term pension solvency relies on matching demographic reality with steady revenue growth.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu hỏi Speed Drill trong 8 giây/câu với lập luận súc tích.',
          en: 'Finish all 3 fiscal Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Closing tax loopholes to broaden the base funds high-multiplier public investments and protects long-term pension solvency.',
      voicePromptVi: 'Bịt lỗ hổng thuế để mở rộng cơ sở thu giúp tài trợ các khoản đầu tư công có số nhân cao và bảo vệ khả năng chi trả dài hạn của quỹ hưu trí.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Phiên điều trần Ngân sách Thành phố về Cải cách Thuế & Y tế!',
        en: 'Day 7: Role-play a Municipal Budget Hearing on Tax Reform & Healthcare!',
      },
      speedDrill: [
        {
          id: 'w314-sd1',
          promptEn: 'Why do low-income cash transfers deliver a larger fiscal multiplier than upper-bracket tax cuts?',
          promptVi: 'Vì sao trợ cấp cho người thu nhập thấp tạo hệ số nhân tài khóa lớn hơn giảm thuế cho nhóm thu nhập cao?',
          sampleAnswerEn: 'Low-income households spend nearly every dollar immediately, creating a rapid multiplier effect across local businesses.',
          sampleAnswerVi: 'Hộ thu nhập thấp chi tiêu gần như toàn bộ ngay lập tức, tạo hiệu ứng số nhân nhanh cho kinh tế địa phương.',
          targetSeconds: 8,
        },
        {
          id: 'w314-sd2',
          promptEn: 'What happens if a welfare program cuts off benefits abruptly the moment a worker gets a small raise?',
          promptVi: 'Điều gì xảy ra nếu chương trình phúc lợi cắt phăng trợ cấp ngay khi người lao động được tăng lương nhẹ?',
          sampleAnswerEn: 'It creates a poverty trap where extra work reduces net income, discouraging upward mobility.',
          sampleAnswerVi: 'Nó tạo ra bẫy nghèo khiến làm thêm lại giảm thu nhập ròng, làm nản lòng nỗ lực vươn lên.',
          targetSeconds: 8,
        },
        {
          id: 'w314-sd3',
          promptEn: 'How can a city raise infrastructure revenue without relying on regressive flat fees?',
          promptVi: 'Thành phố làm thế nào tăng nguồn thu hạ tầng mà không dựa vào phí đồng mức mang tính lũy thoái?',
          sampleAnswerEn: 'It can broaden the base by closing property loopholes and adopting progressive brackets or earmarked rebates.',
          sampleAnswerVi: 'Thành phố có thể mở rộng cơ sở thu bằng cách bịt lỗ hổng thuế tài sản và áp dụng biểu thuế lũy tiến hoặc hoàn thuế mục tiêu.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week314-roleplay',
      title: {
        vi: 'Nhập vai: Điều trần Ngân sách về Cải cách Thuế & Y tế Công',
        en: 'Role-Play: Municipal Budget Hearing on Tax & Healthcare',
      },
      subtitle: {
        vi: 'allocate, contingent, reprioritize, cushion',
        en: '6-turn policy hearing balancing fiscal solvency and social protection',
      },
      goal: {
        vi: 'Thảo luận cân bằng giữa kỷ luật ngân sách, công bằng thuế và bảo vệ nhóm yếu thế trong phiên điều trần 6 lượt.',
        en: 'Navigate a 6-turn budget hearing balancing fiscal discipline, tax fairness, and social protection.',
      },
      intro: {
        vi: 'Bạn là Cố vấn Chính sách Ngân sách đang điều trần trước Nghị viên Thành phố David về kế hoạch tài trợ cho phòng khám cộng đồng mà không làm phình nợ công. Hãy đối thoại 6 lượt thật sắc bén!',
        en: 'You are advising City Councilor David at a public budget hearing on funding community clinics without worsening municipal debt. Complete the 6-turn exchange.',
      },
      vocab: [
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (nguồn lực, ngân sách cho hạng mục cụ thể)',
          example: 'The council voted to allocate forty percent of the transit surplus to preventive rural clinics.',
          exampleVi: 'Hội đồng bỏ phiếu phân bổ bốn mươi phần trăm thặng dư giao thông cho các phòng khám dự phòng vùng ven.',
        },
        {
          en: 'contingent',
          ipa: '/kənˈtɪn.dʒənt/',
          vi: 'tùy thuộc vào, gắn điều kiện với',
          example: 'Second-phase funding remains contingent upon independently audited clinic wait-time reductions.',
          exampleVi: 'Nguồn vốn giai đoạn hai vẫn tùy thuộc vào kết quả kiểm toán độc lập về việc rút ngắn thời gian chờ khám.',
        },
        {
          en: 'reprioritize',
          ipa: '/ˌriː.praɪˈɔːr.ə.taɪz/',
          vi: 'sắp xếp lại thứ tự ưu tiên chi tiêu',
          example: 'Tighter bond markets forced city planners to reprioritize essential water repairs over decorative plazas.',
          exampleVi: 'Thị trường trái phiếu thắt chặt buộc nhà hoạch định phải ưu tiên sửa hệ thống nước thiết yếu trước các quảng trường trang trí.',
        },
        {
          en: 'cushion',
          ipa: '/ˈkʊʃ.ən/',
          vi: 'làm dịu, nâng đỡ trước cú sốc kinh tế',
          example: 'Targeted utility vouchers help cushion senior citizens against sudden winter heating spikes.',
          exampleVi: 'Phiếu hỗ trợ điện nước đúng đối tượng giúp nâng đỡ người cao tuổi trước đợt tăng giá sưởi mùa đông.',
        },
      ],
      patterns: [
        {
          en: 'Rather than raising regressive fees, we can [reprioritize] underperforming subsidies and [allocate] savings to [cushion] vulnerable households, [contingent] on clear metrics.',
          vi: 'Thay vì tăng phí lũy thoái, ta có thể [sắp xếp lại ưu tiên] các khoản trợ giá kém hiệu quả và [phân bổ] phần tiết kiệm để [nâng đỡ] hộ yếu thế, [gắn điều kiện] với chỉ số rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · contingent /kənˈtɪn.dʒənt/',
          ipa: '/ˈæl.ə.keɪt · kənˈtɪn.dʒənt/',
          tip: {
            vi: 'Nhấn âm đầu AL trong "allocate" và âm TIN trong "contingent" (kuhn-TIN-juhnt).',
            en: 'Stress AL in "allocate" and TIN in "contingent" (kuhn-TIN-juhnt).',
          },
          example: 'allocate · contingent · reprioritize · cushion',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Councilor David',
          text: 'Our debt servicing costs jumped twelve percent this year—how can we afford new community clinics without austerity elsewhere?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Budget Advisor',
          text: 'Instead of cutting services blindly, we can broaden the base by closing commercial property loopholes.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Councilor David',
          text: 'And what if the tax reform takes a year to collect? Voters need relief on utility bills right now.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Budget Advisor',
          text: 'We can reprioritize non-essential capital projects and allocate targeted vouchers to cushion low-income families.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Councilor David',
          text: 'Fair enough, provided we avoid creating a poverty trap if household wages recover next spring.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Budget Advisor',
          text: 'Agreed—benefits will taper gradually, with second-year expansion contingent upon audited clinic outcomes.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt điều trần ngân sách cùng Nghị viên David và tự kiểm tra độ chặt chẽ của lập luận.',
          en: 'Complete the 6-turn hearing with Councilor David and review your policy precision.',
        },
      ],
      voicePromptEn: 'If we reprioritize low-impact outlays and broaden the base, we can cushion households while preserving fiscal space.',
      voicePromptVi: 'Nếu sắp xếp lại các khoản chi kém hiệu quả và mở rộng cơ sở thu, ta có thể nâng đỡ hộ gia đình mà vẫn giữ không gian tài khóa.',
      nextDayTeaser: {
        vi: 'Tuần 315: Đọc hiểu báo cáo tài chính & Xu hướng thị trường!',
        en: 'Week 315: Interpreting Financial Reports & Market Trends!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên điều trần ngân sách thành phố giữa Nghị viên David và Cố vấn Ngân sách về cải cách thuế và tài trợ y tế.',
          en: 'Municipal budget hearing between Councilor David and the Budget Advisor on tax reform and clinic funding.',
        },
        partnerName: 'Councilor David',
        learnerRole: 'Cố vấn Chính sách Ngân sách (Budget Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome. With debt servicing climbing rapidly, why shouldn’t we freeze clinic funding or add a flat city service fee?',
            vi: 'Chào bạn. Khi chi phí trả nợ tăng nhanh, sao ta không đóng băng ngân sách phòng khám hoặc thu thêm phí dịch vụ đồng mức?',
          },
          {
            speaker: 'learner',
            en: 'A flat fee is regressive and premature austerity hurts local demand; instead, we should broaden the base by closing outdated exemptions.',
            vi: 'Phí đồng mức mang tính lũy thoái còn thắt lưng buộc bụng sớm làm suy yếu cầu nội địa; thay vào đó hãy mở rộng cơ sở thu bằng cách bỏ các miễn trừ lỗi thời.',
            hint: {
              vi: 'Dùng "regressive", "austerity", "broaden the base".',
              en: 'Use "regressive", "austerity", and "broaden the base".',
            },
          },
          {
            speaker: 'partner',
            en: 'Broadening the base helps long term, yet we need cash immediately to shield seniors from rising costs without borrowing recklessly.',
            vi: 'Mở rộng cơ sở thu tốt cho dài hạn, nhưng ta cần tiền ngay để bảo vệ người cao tuổi trước bão giá mà không vay nợ liều lĩnh.',
          },
          {
            speaker: 'learner',
            en: 'We can reprioritize non-urgent capital outlays and allocate earmarked rebates to cushion vulnerable households without straining fiscal space.',
            vi: 'Ta có thể sắp xếp lại các khoản chi vốn chưa cấp bách và phân bổ hoàn thuế chỉ định riêng để nâng đỡ hộ yếu thế mà không làm căng không gian tài khóa.',
            hint: {
              vi: 'Dùng "reprioritize", "allocate", "cushion", "fiscal space".',
              en: 'Use "reprioritize", "allocate", "cushion", and "fiscal space".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good plan. Still, taxpayers worry that new clinics become permanent entitlements without measurable performance.',
            vi: 'Kế hoạch hay đấy. Nhưng người nộp thuế vẫn lo các phòng khám mới thành gánh nặng phúc lợi vĩnh viễn mà thiếu hiệu quả đo lường.',
          },
          {
            speaker: 'learner',
            en: 'Make expansion contingent upon audited health outcomes, and taper household support smoothly so nobody falls into a poverty trap.',
            vi: 'Hãy gắn điều kiện mở rộng với kết quả y tế được kiểm toán, và giảm dần hỗ trợ một cách êm ái để không ai rơi vào bẫy nghèo.',
            hint: {
              vi: 'Dùng "contingent", "poverty trap", "taper".',
              en: 'Use "contingent" and "poverty trap".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_315 = buildWeekLessons({
  weekNumber: 315,
  level: 'Level B2→C1',
  weekTitleVi: 'Đọc hiểu báo cáo tài chính & Xu hướng thị trường',
  weekTitleEn: 'Interpreting Financial Reports & Market Trends',
  days: [
    {
      dayNumber: 1,
      slug: 'income-statement-margin-quality',
      title: {
        vi: 'Báo cáo Kết quả Kinh doanh: Chất lượng Doanh thu & Biên lợi nhuận',
        en: 'Income Statements, Revenue Quality & Margin Compression',
      },
      subtitle: {
        vi: 'gross margin, margin compression, operating leverage, recurring revenue',
        en: 'Read beyond headline sales growth to assess earnings durability',
      },
      goal: {
        vi: 'Phân tích sắc bén chất lượng tăng trưởng doanh thu, áp lực co hẹp biên lợi nhuận và đòn bẩy hoạt động.',
        en: 'Evaluate top-line growth quality, margin compression, and operating leverage in C1 business English.',
      },
      intro: {
        vi: 'Một công ty tăng doanh thu 30% vẫn có thể rơi vào khó khăn nếu biên lợi nhuận gộp sụt giảm hoặc doanh thu chỉ đến từ khuyến mãi một lần. Tuần 315 giúp bạn đọc vị báo cáo tài chính và xu hướng thị trường như chuyên viên phân tích thực thụ.',
        en: 'Thirty-percent top-line growth can mask trouble if discounts erode margins or sales are one-off. Week 315 trains you to interpret financial statements and market signals at C1 level.',
      },
      vocab: [
        {
          en: 'gross margin',
          ipa: '/ɡroʊs ˈmɑːr.dʒɪn/',
          vi: 'biên lợi nhuận gộp (doanh thu trừ giá vốn hàng bán trên doanh thu)',
          example: 'Software automation lifted gross margin from sixty-two to sixty-nine percent year-over-year.',
          exampleVi: 'Tự động hóa phần mềm đã nâng biên lợi nhuận gộp từ sáu mươi hai lên sáu mươi chín phần trăm so với cùng kỳ.',
        },
        {
          en: 'margin compression',
          ipa: '/ˈmɑːr.dʒɪn kəmˈpreʃ.ən/',
          vi: 'sự thu hẹp / bị ép biên lợi nhuận',
          example: 'Rising freight rates caused sharp margin compression despite record unit sales.',
          exampleVi: 'Cước vận tải tăng cao gây ra sự thu hẹp biên lợi nhuận mạnh dù sản lượng bán đạt kỷ lục.',
        },
        {
          en: 'operating leverage',
          ipa: '/ˈɑː.pə.reɪ.t̬ɪŋ ˈlev.ɚ.ɪdʒ/',
          vi: 'đòn bẩy hoạt động (chi phí cố định trải đều khi doanh thu tăng giúp lợi nhuận bật mạnh)',
          example: 'High operating leverage meant every incremental subscription dollar flowed mostly straight to operating profit.',
          exampleVi: 'Đòn bẩy hoạt động cao đồng nghĩa mỗi đô la thuê bao tăng thêm gần như chảy thẳng vào lợi nhuận hoạt động.',
        },
        {
          en: 'recurring revenue',
          ipa: '/rɪˈkɜːr.ɪŋ ˈrev.ə.nuː/',
          vi: 'doanh thu định kỳ (từ hợp đồng thuê bao hoặc bảo trì lặp lại)',
          example: 'Investors assign higher multiples to predictable recurring revenue than to lumpy hardware contracts.',
          exampleVi: 'Nhà đầu tư định giá cao hơn cho doanh thu định kỳ dễ dự báo so với hợp đồng phần cứng trồi sụt.',
        },
      ],
      patterns: [
        {
          en: 'Although [recurring revenue] expanded briskly, input inflation triggered [margin compression] that masked underlying [operating leverage].',
          vi: 'Mặc dù [doanh thu định kỳ] tăng nhanh, lạm phát chi phí đầu vào gây [co hẹp biên lợi nhuận] làm lu mờ [đòn bẩy hoạt động] tiềm ẩn.',
        },
      ],
      pronunciation: [
        {
          sound: 'margin /ˈmɑːr.dʒɪn/ · leverage /ˈlev.ɚ.ɪdʒ/',
          ipa: '/ˈmɑːr.dʒɪn · ˈlev.ɚ.ɪdʒ/',
          tip: {
            vi: 'Đọc rõ âm /dʒ/ cuối cả "margin" và "leverage" (LEV-er-ij), không nuốt thành âm /tʃ/.',
            en: 'End both "margin" and "leverage" (LEV-er-ij) with a crisp /dʒ/ sound.',
          },
          example: 'gross margin · margin compression · operating leverage',
        },
      ],
      audioLines: [
        'Headline revenue growth tells only half the story if heavy discounting drives margin compression.',
        'Analysts prize recurring revenue because multi-year subscriptions smooth out seasonal volatility.',
        'Once fixed engineering costs are covered, strong operating leverage accelerates earnings growth rapidly.',
        'Tracking gross margin quarter by quarter reveals whether a brand holds genuine pricing power.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích trong 30 giây vì sao một công ty tăng doanh thu nhưng giá cổ phiếu vẫn giảm do co hẹp biên lợi nhuận.',
          en: 'Shadow the 4 lines and explain in 30 seconds why revenue growth accompanied by margin compression worries analysts.',
        },
      ],
      voicePromptEn: 'Predictable recurring revenue and resilient gross margin unlock powerful operating leverage over time.',
      voicePromptVi: 'Doanh thu định kỳ ổn định và biên lợi nhuận gộp vững chắc mở khóa đòn bẩy hoạt động mạnh mẽ theo thời gian.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân biệt Dòng tiền tự do (Free Cash Flow) vs. Lợi nhuận kế toán!',
        en: 'Day 2: Listening on Free Cash Flow vs. Accrual Earnings!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cash-flow-vs-accrual-earnings',
      title: {
        vi: 'Dòng tiền Tự do (FCF) vs. Lợi nhuận Kế toán dồn tích',
        en: 'Free Cash Flow vs. Accrual Earnings',
      },
      subtitle: {
        vi: 'free cash flow, accrual accounting, working capital, capital expenditure',
        en: 'Spot cash-conversion gaps hidden behind optimistic net income',
      },
      goal: {
        vi: 'Nghe phân tích báo cáo tài chính để nhận ra sự chênh lệch giữa lợi nhuận trên sổ sách và dòng tiền thực tế vào két.',
        en: 'Listen to earnings analyses and spot gaps between accrual net income and real free cash flow.',
      },
      intro: {
        vi: '"Doanh thu là phù du, dòng tiền mới là chân lý"—nhiều doanh nghiệp báo lãi ròng đẹp mắt theo kế toán dồn tích nhưng lại cạn kiệt tiền mặt vì vốn lưu động bị chôn trong hàng tồn kho. Hôm nay bạn luyện nghe phân tích báo cáo lưu chuyển tiền tệ.',
        en: 'A profitable company on paper can still run short of cash if receivables pile up or capex balloons. Today you train your ear on free cash flow, working capital, and accrual timing.',
      },
      vocab: [
        {
          en: 'free cash flow',
          ipa: '/friː kæʃ floʊ/',
          vi: 'dòng tiền tự do (tiền mặt còn lại sau chi phí vận hành và đầu tư tài sản cố định)',
          example: 'Robust free cash flow enabled management to pay down debt while funding dividends.',
          exampleVi: 'Dòng tiền tự do dồi dào giúp ban lãnh đạo trả bớt nợ trong khi vẫn chi trả cổ tức.',
        },
        {
          en: 'accrual accounting',
          ipa: '/əˈkruː.əl əˈkaʊn.t̬ɪŋ/',
          vi: 'kế toán dồn tích (ghi nhận doanh thu/chi phí khi phát sinh nghĩa vụ, chưa chắc đã thu/chi tiền)',
          example: 'Under accrual accounting, multi-year shipments can boost reported profit months before cash arrives.',
          exampleVi: 'Theo kế toán dồn tích, các lô hàng lớn có thể làm tăng lợi nhuận báo cáo nhiều tháng trước khi tiền mặt về tài khoản.',
        },
        {
          en: 'working capital',
          ipa: '/ˈwɜːr.kɪŋ ˈkæp.ə.t̬əl/',
          vi: 'vốn lưu động (tài sản ngắn hạn trừ nợ ngắn hạn phục vụ vận hành hằng ngày)',
          example: 'Uncollected invoices tied up working capital and forced the supplier onto a short-term credit line.',
          exampleVi: 'Các hóa đơn chưa thu được đã giam vốn lưu động và buộc nhà cung cấp phải dùng hạn mức tín dụng ngắn hạn.',
        },
        {
          en: 'capital expenditure',
          ipa: '/ˈkæp.ə.t̬əl ɪkˈspen.dɪ.tʃɚ/',
          vi: 'chi tiêu vốn / đầu tư tài sản cố định dài hạn (CapEx)',
          example: 'Surging data-center capital expenditure depressed near-term free cash flow despite strong operating cash.',
          exampleVi: 'Chi tiêu vốn tăng vọt cho trung tâm dữ liệu đã kéo giảm dòng tiền tự do ngắn hạn dù dòng tiền từ kinh doanh vẫn mạnh.',
        },
      ],
      patterns: [
        {
          en: 'While [accrual accounting] showed healthy net income, bloated [working capital] and heavy [capital expenditure] left [free cash flow] negative.',
          vi: 'Dù [kế toán dồn tích] cho thấy lãi ròng tốt, [vốn lưu động] phình to và [chi tiêu vốn] lớn khiến [dòng tiền tự do] bị âm.',
        },
      ],
      pronunciation: [
        {
          sound: 'accrual /əˈkruː.əl/ · expenditure /ɪkˈspen.dɪ.tʃɚ/',
          ipa: '/əˈkruː.əl · ɪkˈspen.dɪ.tʃɚ/',
          tip: {
            vi: 'Đọc "accrual" là uh-KROO-uhl (nhấn âm 2) và nhấn âm PEN trong "expenditure".',
            en: 'Pronounce "accrual" as uh-KROO-uhl and stress PEN in "expenditure".',
          },
          example: 'accrual accounting · capital expenditure · working capital',
        },
      ],
      audioLines: [
        'Accrual accounting aligns revenue with deliveries, yet it can obscure cash collection delays.',
        'When inventory sits unsold and receivables stretch past ninety days, working capital absorbs vital cash.',
        'Subtracting capital expenditure from operating cash reveals true free cash flow available to investors.',
        'Sustainable dividend payers consistently convert most of their accounting earnings into hard free cash flow.',
      ],
      missionSteps: [
        {
          vi: 'Nghe các trích đoạn phân tích dòng tiền và trả lời 3 câu hỏi trắc nghiệm.',
          en: 'Listen to the cash-flow analysis clips and complete the 3-question quiz.',
        },
      ],
      voicePromptEn: 'Even when accrual accounting reports solid profit, rising working capital or heavy capital expenditure can squeeze free cash flow.',
      voicePromptVi: 'Ngay cả khi kế toán dồn tích báo lãi tốt, vốn lưu động tăng hoặc chi tiêu vốn nặng vẫn có thể bóp nghẹt dòng tiền tự do.',
      nextDayTeaser: {
        vi: 'Ngày 3: Sức khỏe Bảng cân đối kế toán: Thanh khoản, Đòn bẩy & Khả năng thanh toán!',
        en: 'Day 3: Balance Sheet Health: Liquidity, Leverage & Solvency!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn bình luận báo cáo tài chính và chọn đáp án đúng.',
          en: 'Listen to each financial statement clip and choose the accurate interpretation.',
        },
        items: [
          {
            id: 'w315-d2-q1',
            audioText: 'Although the machinery maker reported a twenty-percent jump in net income under accrual accounting, lenient credit terms pushed unpaid customer invoices up sharply, tying up working capital and leaving free cash flow flat.',
            question: {
              vi: 'Vì sao dòng tiền tự do đi ngang dù lãi ròng tăng 20%?',
              en: 'Why did free cash flow stay flat despite a 20% rise in net income?',
            },
            options: [
              'Management retired all outstanding long-term bonds early',
              'Unpaid customer invoices tied up working capital under accrual accounting',
              'Factory energy bills dropped unexpectedly by twenty percent',
              'The firm sold off two warehouses for immediate cash',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Điều khoản bán chịu nới lỏng làm tăng khoản phải thu chưa thu tiền, giam vốn lưu động.',
              en: 'Unpaid invoices from lenient credit terms absorbed working capital.',
            },
          },
          {
            id: 'w315-d2-q2',
            audioText: 'Operating cash flow surged to four hundred million dollars, yet three hundred and fifty million in chip-fab capital expenditure left only fifty million in free cash flow.',
            question: {
              vi: 'Điều gì làm dòng tiền tự do thu hẹp còn 50 triệu đô la?',
              en: 'What reduced free cash flow to fifty million dollars?',
            },
            options: [
              'Heavy capital expenditure on chip fabrication facilities',
              'A sharp drop in quarterly customer subscriptions',
              'Unexpected currency depreciation in European sales',
              'Higher corporate income tax penalties',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Chi tiêu vốn (CapEx) 350 triệu đô vào nhà máy chip đã lấy đi phần lớn dòng tiền hoạt động.',
              en: 'Three hundred and fifty million in chip-fab capital expenditure reduced free cash flow.',
            },
          },
          {
            id: 'w315-d2-q3',
            audioText: 'Over a five-year cycle, healthy companies demonstrate close alignment between cumulative net profit and cumulative free cash flow after routine maintenance capex.',
            question: {
              vi: 'Chỉ báo nào cho thấy chất lượng lợi nhuận bền vững qua chu kỳ 5 năm?',
              en: 'What signals durable earnings quality over a five-year cycle?',
            },
            options: [
              'Frequent restatements of prior-year revenue',
              'Close alignment between cumulative profit and free cash flow',
              'Rapidly expanding unpaid inventory balances',
              'Eliminating all capital expenditure permanently',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Lợi nhuận kế toán lũy kế khớp sát với dòng tiền tự do lũy kế chứng tỏ tiền thực sự chảy vào doanh nghiệp.',
              en: 'Alignment between cumulative net profit and cumulative free cash flow proves earnings convert to cash.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'balance-sheet-liquidity-solvency',
      title: {
        vi: 'Bảng cân đối kế toán: Thanh khoản, Đòn bẩy & Sức chịu nợ',
        en: 'Balance Sheet Health: Liquidity, Leverage & Solvency',
      },
      subtitle: {
        vi: 'liquidity, leverage ratio, interest coverage, goodwill impairment',
        en: 'Assess whether a company can weather credit tightening without distress',
      },
      goal: {
        vi: 'Đánh giá chính xác rủi ro bảng cân đối kế toán qua hệ số thanh khoản, đòn bẩy nợ, khả năng trả lãi và suy giảm lợi thế thương mại.',
        en: 'Evaluate balance sheet resilience using liquidity, leverage, interest coverage, and impairment risk.',
      },
      intro: {
        vi: 'Khi lãi suất thị trường đảo chiều tăng, những công ty gánh nợ cao sẽ lộ điểm yếu nhanh nhất trên bảng cân đối kế toán. Ngày 3 trang bị bộ từ vựng kiểm tra sức bền tài chính doanh nghiệp.',
        en: 'When credit tightens, fragile balance sheets surface quickly. Day 3 equips you to diagnose liquidity cushions, debt coverage, and hidden asset write-downs.',
      },
      vocab: [
        {
          en: 'liquidity',
          ipa: '/lɪˈkwɪd.ə.t̬i/',
          vi: 'tính thanh khoản (khả năng chuyển nhanh thành tiền mặt để trả nghĩa vụ ngắn hạn)',
          example: 'Holding ample cash and undrawn credit lines gave the airline crucial liquidity during border closures.',
          exampleVi: 'Nắm giữ lượng tiền mặt dồi dào và hạn mức tín dụng chưa rút giúp hãng bay có thanh khoản sống còn khi đóng biên giới.',
        },
        {
          en: 'leverage ratio',
          ipa: '/ˈlev.ɚ.ɪdʒ ˈreɪ.ʃoʊ/',
          vi: 'hệ số đòn bẩy nợ (mức độ sử dụng nợ vay so với vốn chủ sở hữu hoặc EBITDA)',
          example: 'After two debt-funded acquisitions, the conglomerate’s net leverage ratio climbed to four-point-five times.',
          exampleVi: 'Sau hai thương vụ thâu tóm bằng vốn vay, hệ số đòn bẩy ròng của tập đoàn tăng lên bốn phẩy năm lần.',
        },
        {
          en: 'interest coverage',
          ipa: '/ˈɪn.trəst ˈkʌv.ɚ.ɪdʒ/',
          vi: 'hệ số khả năng thanh toán lãi vay (lợi nhuận hoạt động chia chi phí lãi)',
          example: 'Once interest coverage slipped below two times, credit agencies placed the issuer on negative watch.',
          exampleVi: 'Khi khả năng thanh toán lãi vay tụt xuống dưới hai lần, các tổ chức xếp hạng đưa nhà phát hành vào diện theo dõi tiêu cực.',
        },
        {
          en: 'goodwill impairment',
          ipa: '/ɡʊdˈwɪl ɪmˈper.mənt/',
          vi: 'suy giảm giá trị lợi thế thương mại (ghi giảm tài sản vô hình khi thương vụ M&A kém hiệu quả)',
          example: 'Overpaying for a struggling startup eventually triggered a two-billion-dollar goodwill impairment charge.',
          exampleVi: 'Trả giá quá cao để mua một startup gặp khó cuối cùng dẫn đến khoản ghi giảm lợi thế thương mại hai tỷ đô.',
        },
      ],
      patterns: [
        {
          en: 'Even if near-term [liquidity] looks adequate, an elevated [leverage ratio] erodes [interest coverage] whenever floating debt refinances at higher rates.',
          vi: 'Ngay cả khi [thanh khoản] ngắn hạn có vẻ ổn, [hệ số đòn bẩy] cao sẽ bào mòn [khả năng trả lãi] mỗi khi nợ lãi suất thả nổi phải đảo nợ ở mức lãi cao hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'liquidity /lɪˈkwɪd.ə.t̬i/ · impairment /ɪmˈper.mənt/',
          ipa: '/lɪˈkwɪd.ə.t̬i · ɪmˈper.mənt/',
          tip: {
            vi: 'Nhấn âm KWID trong "liquidity" (li-KWID-uh-tee) và âm PER trong "impairment".',
            en: 'Stress KWID in "liquidity" and PER in "impairment".',
          },
          example: 'liquidity · leverage ratio · goodwill impairment',
        },
      ],
      audioLines: [
        'Short-term liquidity ensures a business can meet next month’s payroll and supplier bills smoothly.',
        'Longer term, a conservative leverage ratio shields equity holders when interest rates spike.',
        'Credit analysts watch interest coverage closely to confirm operating earnings comfortably exceed debt coupons.',
        'Finally, a sudden goodwill impairment signals that past acquisitions failed to deliver projected synergies.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và phân biệt giữa rủi ro thanh khoản ngắn hạn (liquidity) với rủi ro đòn bẩy dài hạn.',
          en: 'Shadow the 4 lines and contrast short-term liquidity risk with long-term leverage risk.',
        },
      ],
      voicePromptEn: 'Adequate liquidity buys time, yet a modest leverage ratio and strong interest coverage ultimately determine balance-sheet resilience.',
      voicePromptVi: 'Thanh khoản đầy đủ giúp mua thời gian, nhưng hệ số đòn bẩy vừa phải và khả năng trả lãi vững mới quyết định sức bền bảng cân đối.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đọc vị chu kỳ thị trường, Chỉ báo dẫn dắt & Đường cong lợi suất!',
        en: 'Day 4: Market Cycles, Leading Indicators & Yield Curve Signals!',
      },
    },
    {
      dayNumber: 4,
      slug: 'macro-leading-indicators-yield-curve',
      title: {
        vi: 'Chu kỳ Thị trường, Chỉ báo Dẫn dắt & Đường cong Lợi suất',
        en: 'Reading Market Cycles, Leading Indicators & Yield Curves',
      },
      subtitle: {
        vi: 'leading indicator, yield curve inversion, breadth, consensus estimate',
        en: 'Interpret macro signals and market positioning beyond daily headlines',
      },
      goal: {
        vi: 'Diễn giải rành mạch các tín hiệu vĩ mô như đường cong lợi suất đảo ngược, độ rộng thị trường và kỳ vọng đồng thuận.',
        en: 'Interpret leading macro indicators, market breadth, and consensus expectations with nuance.',
      },
      intro: {
        vi: 'Thị trường tài chính luôn định giá kỳ vọng tương lai thay vì chờ số liệu GDP quá khứ. Ngày 4 giúp bạn đọc hiểu các chỉ báo đi trước (leading indicators), độ rộng dòng tiền và phản ứng trước kỳ vọng đồng thuận.',
        en: 'Markets price future inflection points months before official GDP revisions arrive. Day 4 covers leading indicators, yield curves, breadth, and consensus expectations.',
      },
      vocab: [
        {
          en: 'leading indicator',
          ipa: '/ˈliː.dɪŋ ˈɪn.də.keɪ.t̬ɚ/',
          vi: 'chỉ báo dẫn dắt (dữ liệu chuyển hướng trước khi nền kinh tế chung đổi chiều)',
          example: 'New manufacturing orders and freight bookings act as reliable leading indicators of industrial momentum.',
          exampleVi: 'Đơn hàng sản xuất mới và đặt chỗ vận tải đóng vai trò chỉ báo dẫn dắt đáng tin cậy cho đà công nghiệp.',
        },
        {
          en: 'yield curve inversion',
          ipa: '/jiːld kɜːrv ɪnˈvɜːr.ʒən/',
          vi: 'hiện tượng đường cong lợi suất đảo ngược (lãi suất trái phiếu ngắn hạn cao hơn dài hạn)',
          example: 'Historically, a prolonged yield curve inversion has preceded credit tightening and slower hiring.',
          exampleVi: 'Trong lịch sử, đường cong lợi suất đảo ngược kéo dài thường đi trước giai đoạn thắt chặt tín dụng và tuyển dụng chậm lại.',
        },
        {
          en: 'breadth',
          ipa: '/bredθ/',
          vi: 'độ rộng thị trường (tỷ lệ cổ phiếu tăng đồng thuận chứ không chỉ vài mã lớn kéo chỉ số)',
          example: 'Thin market breadth left the index vulnerable whenever mega-cap tech stocks paused.',
          exampleVi: 'Độ rộng thị trường mỏng khiến chỉ số dễ tổn thương mỗi khi nhóm công nghệ vốn hóa siêu lớn chững lại.',
        },
        {
          en: 'consensus estimate',
          ipa: '/kənˈsen.səs ˈes.tə.mət/',
          vi: 'ước tính đồng thuận (mức dự báo trung bình của các nhà phân tích Phố Wall)',
          example: 'Shares fell five percent because earnings merely matched—rather than beat—the consensus estimate.',
          exampleVi: 'Cổ phiếu giảm năm phần trăm vì lợi nhuận chỉ khớp—chứ không vượt—ước tính đồng thuận.',
        },
      ],
      patterns: [
        {
          en: 'Even when an index nears highs, narrow [breadth] and a [yield curve inversion] urge caution alongside softer [leading indicator] readings.',
          vi: 'Ngay cả khi chỉ số tiệm cận đỉnh, [độ rộng] hẹp và [đường cong lợi suất đảo ngược] nhắc nhở thận trọng bên cạnh các [chỉ báo dẫn dắt] suy yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'breadth /bredθ/ · consensus /kənˈsen.səs/',
          ipa: '/bredθ · kənˈsen.səs/',
          tip: {
            vi: 'Đọc rõ âm /θ/ cuối ở "breadth" (bred-th) và nhấn âm SEN trong "consensus".',
            en: 'Finish "breadth" with a soft /θ/ (not "bread") and stress SEN in "consensus".',
          },
          example: 'breadth · yield curve inversion · consensus estimate',
        },
      ],
      audioLines: [
        'Smart investors track leading indicators like factory orders rather than backward-looking unemployment figures.',
        'A persistent yield curve inversion signals that bond traders expect central banks to cut rates later into weakness.',
        'Meanwhile, healthy market breadth confirms that rallies are supported across sectors instead of a handful of giants.',
        'Because prices reflect expectations, stocks often react more to surprises against the consensus estimate than raw totals.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích vì sao một cổ phiếu báo lãi kỷ lục vẫn có thể giảm giá ngay hôm công bố.',
          en: 'Shadow the 4 lines and explain why a company reporting record profit can still drop on earnings day.',
        },
      ],
      voicePromptEn: 'Tracking leading indicators, market breadth, and the consensus estimate keeps investors grounded beyond headline index highs.',
      voicePromptVi: 'Theo dõi chỉ báo dẫn dắt, độ rộng thị trường và ước tính đồng thuận giúp nhà đầu tư tỉnh táo trước các đỉnh chỉ số bề nổi.',
      nextDayTeaser: {
        vi: 'Ngày 5: Giải mã ẩn ý trong cuộc họp công bố kết quả kinh doanh (Earnings Call)!',
        en: 'Day 5: Decoding Earnings Calls & Forward Guidance Subtext!',
      },
    },
    {
      dayNumber: 5,
      slug: 'earnings-call-subtext-synthesis',
      title: {
        vi: 'Giải mã Ẩn ý Cuộc họp Công bố Lợi nhuận & Định hướng Tương lai',
        en: 'Decoding Earnings Calls & Guidance Subtext',
      },
      subtitle: {
        vi: 'forward guidance, headwind, priced in, beat and raise',
        en: 'Synthesize financial statements, market expectations, and management tone',
      },
      goal: {
        vi: 'Đọc vị ngôn ngữ khéo léo của ban điều hành trong buổi báo cáo quý và tổng hợp đánh giá đầu tư C1 trong 1 phút.',
        en: 'Decode executive guidance language and deliver a cohesive 1-minute market synthesis.',
      },
      intro: {
        vi: 'Trong cuộc họp báo cáo quý (earnings call), ban lãnh đạo hiếm khi nói thẳng "quý tới sẽ tệ"—họ dùng các từ như "macro headwinds" hay "moderating cadence". Ngày 5 kết nối toàn bộ Tuần 315 để bạn phân tích báo cáo như nhà quản lý danh mục.',
        en: 'Executives rarely announce trouble bluntly on earnings calls; they cite "macro headwinds" or "prudently calibrated guidance." Day 5 synthesizes Week 315 into sharp market commentary.',
      },
      vocab: [
        {
          en: 'forward guidance',
          ipa: '/ˈfɔːr.wɚd ˈɡaɪ.dəns/',
          vi: 'dự báo / định hướng kết quả tương lai do ban lãnh đạo công bố',
          example: 'Shares tumbled twelve percent after management trimmed full-year forward guidance.',
          exampleVi: 'Cổ phiếu lao dốc mười hai phần trăm sau khi ban lãnh đạo hạ dự báo định hướng cả năm.',
        },
        {
          en: 'headwind',
          ipa: '/ˈhed.wɪnd/',
          vi: 'cơn gió ngược / yếu tố bất lợi cản trở tăng trưởng',
          example: 'A stronger dollar created a three-percentage-point currency headwind on European revenue.',
          exampleVi: 'Đồng đô la mạnh lên tạo ra cơn gió ngược tỷ giá ba điểm phần trăm lên doanh thu tại châu Âu.',
        },
        {
          en: 'priced in',
          ipa: '/praɪst ɪn/',
          vi: 'đã được phản ánh / chiết khấu sẵn vào giá thị trường',
          example: 'Two rate cuts were already priced in, leaving bond yields flat after the central bank announcement.',
          exampleVi: 'Hai đợt cắt giảm lãi suất đã được phản ánh sẵn vào giá, khiến lợi suất trái phiếu đi ngang sau thông báo của ngân hàng trung ương.',
        },
        {
          en: 'beat and raise',
          ipa: '/biːt ənd reɪz/',
          vi: 'vượt kỳ vọng quý này và nâng dự báo cả năm',
          example: 'Consistent beat-and-raise quarters signaled accelerating enterprise adoption of the new platform.',
          exampleVi: 'Chuỗi quý liên tiếp vượt kỳ vọng và nâng dự báo cho thấy tốc độ ứng dụng nền tảng mới đang tăng tốc.',
        },
      ],
      patterns: [
        {
          en: 'Because the past quarter was largely [priced in], investors zeroed in on [forward guidance] and whether currency [headwind] pressures would fade.',
          vi: 'Vì kết quả quý vừa qua phần lớn đã [phản ánh vào giá], nhà đầu tư tập trung vào [định hướng tương lai] và liệu áp lực [gió ngược] tỷ giá có dịu bớt hay không.',
        },
      ],
      pronunciation: [
        {
          sound: 'guidance /ˈɡaɪ.dəns/ · headwind /ˈhed.wɪnd/',
          ipa: '/ˈɡaɪ.dəns · ˈhed.wɪnd/',
          tip: {
            vi: 'Đọc "guidance" với âm /ɡaɪ/ rõ ràng (GUY-duhns) và nhấn âm đầu HEAD trong "headwind".',
            en: 'Say "guidance" as GUY-duhns and place primary stress on HEAD in "headwind".',
          },
          example: 'forward guidance · headwind · priced in · beat and raise',
        },
      ],
      audioLines: [
        'On earnings day, backward-looking profit matters far less than management’s forward guidance.',
        'If strong quarterly demand is already priced in, even a modest beat can trigger profit-taking.',
        'Analysts listen closely to distinguish temporary foreign-exchange headwinds from structural margin erosion.',
        'Only a credible beat-and-raise quarter backed by robust free cash flow sustains multiple expansion.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bản tin tóm tắt 60 giây đánh giá một công ty vừa công bố báo cáo tài chính.',
          en: 'Shadow the 4 lines and record a 60-second market briefing evaluating a company’s quarterly report.',
        },
      ],
      voicePromptEn: 'Even after a beat-and-raise quarter, analysts scrutinize free cash flow, margin trends, and forward guidance for signs of macro headwinds.',
      voicePromptVi: 'Ngay cả sau một quý vượt kỳ vọng và nâng dự báo, giới phân tích vẫn soi kỹ dòng tiền tự do, xu hướng biên lợi nhuận và định hướng tương lai để tìm dấu hiệu gió ngược vĩ mô.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây về Chỉ số Tài chính & Định giá Thị trường!',
        en: 'Day 6: 8-second Speed Drill on Financial Metrics & Valuation!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week315-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chỉ số Tài chính & Định giá Thị trường',
        en: 'Speed Drill: Financial Statement & Market Interpretation',
      },
      subtitle: {
        vi: 'EBITDA, burn rate, valuation multiple, downside risk',
        en: 'Deliver crisp 8-second analyst answers on cash burn and multiples',
      },
      goal: {
        vi: 'Phản xạ nhanh trong 8 giây trước các câu hỏi thực chiến về EBITDA, tốc độ đốt tiền (burn rate) và bội số định giá.',
        en: 'Respond in 8 seconds to real-world analyst questions on EBITDA, burn rate, and valuation.',
      },
      intro: {
        vi: 'Speed Drill Tuần 315! Giả sử bạn đang ngồi bàn giao dịch buổi sáng và cần trả lời ngắn gọn, chuẩn xác các câu hỏi về chỉ số tài chính trong 8 giây.',
        en: 'Week 315 Speed Drill! Step onto the morning research desk and answer rapid-fire financial reporting questions within 8 seconds.',
      },
      vocab: [
        {
          en: 'EBITDA',
          ipa: '/ˈiː.bɪt.dɑː/',
          vi: 'lợi nhuận trước lãi vay, thuế, khấu hao và phân bổ (EBITDA)',
          example: 'Adjusted EBITDA looks impressive, yet heavy equipment leases still drain real operating cash.',
          exampleVi: 'EBITDA điều chỉnh trông ấn tượng, nhưng chi phí thuê thiết bị nặng vẫn rút cạn dòng tiền vận hành thực.',
        },
        {
          en: 'burn rate',
          ipa: '/ˈbɜːrn reɪt/',
          vi: 'tốc độ đốt tiền mặt hằng tháng (khi công ty chưa có dòng tiền dương)',
          example: 'Trimming non-core marketing cut monthly burn rate in half and extended cash runway to twenty months.',
          exampleVi: 'Cắt giảm tiếp thị ngoài trọng tâm giúp giảm một nửa tốc độ đốt tiền và kéo dài đường băng tiền mặt lên hai mươi tháng.',
        },
        {
          en: 'valuation multiple',
          ipa: '/ˌvæl.juˈeɪ.ʃən ˈmʌl.tə.pəl/',
          vi: 'bội số định giá (như P/E, EV/EBITDA)',
          example: 'Higher bond yields typically compress equity valuation multiples across long-duration growth stocks.',
          exampleVi: 'Lợi suất trái phiếu cao hơn thường ép thu hẹp bội số định giá của nhóm cổ phiếu tăng trưởng dài hạn.',
        },
        {
          en: 'downside risk',
          ipa: '/ˈdaʊn.saɪd rɪsk/',
          vi: 'rủi ro suy giảm giá trị / kịch bản xấu',
          example: 'A fortress balance sheet limits downside risk even if enterprise software renewals slow.',
          exampleVi: 'Bảng cân đối kế toán vững chắc giới hạn rủi ro suy giảm ngay cả khi việc gia hạn phần mềm doanh nghiệp chậm lại.',
        },
      ],
      patterns: [
        {
          en: 'Relying blindly on [EBITDA] obscures [burn rate] pressure, whereas checking free cash flow protects against [downside risk] at any [valuation multiple].',
          vi: 'Tin mù quáng vào [EBITDA] sẽ che lấp áp lực [tốc độ đốt tiền], còn kiểm tra dòng tiền tự do giúp phòng ngừa [rủi ro suy giảm] ở mọi [bội số định giá].',
        },
      ],
      pronunciation: [
        {
          sound: 'EBITDA /ˈiː.bɪt.dɑː/ · valuation /ˌvæl.juˈeɪ.ʃən/',
          ipa: '/ˈiː.bɪt.dɑː · ˌvæl.juˈeɪ.ʃən/',
          tip: {
            vi: 'Đọc "EBITDA" liền mạch là EE-bit-dah (nhấn âm đầu) và nhấn âm AY trong "valuation".',
            en: 'Say "EBITDA" smoothly as EE-bit-dah and stress AY in "valuation".',
          },
          example: 'EBITDA · burn rate · valuation multiple',
        },
      ],
      audioLines: [
        'Seasoned analysts never treat adjusted EBITDA as a substitute for genuine free cash flow.',
        'For early-stage ventures, monthly burn rate matters far more than aggressive top-line projections.',
        'Rising real interest rates compress valuation multiples when future profits lie many years ahead.',
        'Strong interest coverage and recurring revenue create a floor against severe downside risk.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill tài chính trong 8 giây/câu mà không ngập ngừng.',
          en: 'Complete all 3 financial Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Focusing on free cash flow and monthly burn rate reveals downside risk far better than adjusted EBITDA alone.',
      voicePromptVi: 'Tập trung vào dòng tiền tự do và tốc độ đốt tiền hàng tháng giúp phát hiện rủi ro suy giảm tốt hơn hẳn chỉ nhìn EBITDA điều chỉnh.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp phân tích báo cáo quý cùng Giám đốc Danh mục Đầu tư!',
        en: 'Day 7: Role-play a quarterly earnings debrief with a Portfolio Manager!',
      },
      speedDrill: [
        {
          id: 'w315-sd1',
          promptEn: 'A startup boasts rapid revenue growth and positive adjusted EBITDA, yet its cash balance is shrinking. Explain why.',
          promptVi: 'Một startup khoe doanh thu tăng nhanh và EBITDA dương nhưng tiền mặt vẫn sụt giảm. Hãy giải thích vì sao.',
          sampleAnswerEn: 'Adjusted EBITDA ignores working capital spikes, debt interest, and heavy capital expenditure that drain free cash flow.',
          sampleAnswerVi: 'EBITDA điều chỉnh bỏ qua vốn lưu động tăng, lãi vay và chi tiêu vốn lớn đang rút cạn dòng tiền tự do.',
          targetSeconds: 8,
        },
        {
          id: 'w315-sd2',
          promptEn: 'Why did a company’s stock drop 8% right after beating quarterly earnings estimates?',
          promptVi: 'Vì sao cổ phiếu công ty vẫn giảm 8% ngay sau khi lợi nhuận quý vượt dự báo?',
          sampleAnswerEn: 'The beat was likely priced in, while softer forward guidance or margin compression signaled macro headwinds ahead.',
          sampleAnswerVi: 'Mức vượt dự báo có lẽ đã phản ánh vào giá, còn định hướng tương lai yếu hoặc biên lợi nhuận hẹp báo hiệu gió ngược phía trước.',
          targetSeconds: 8,
        },
        {
          id: 'w315-sd3',
          promptEn: 'Which balance-sheet ratios tell you if a company can survive higher interest rates?',
          promptVi: 'Những chỉ số bảng cân đối nào cho biết công ty có chịu nổi lãi suất tăng cao hay không?',
          sampleAnswerEn: 'Check short-term liquidity alongside the net leverage ratio and interest coverage against fixed debt maturities.',
          sampleAnswerVi: 'Kiểm tra thanh khoản ngắn hạn cùng hệ số đòn bẩy ròng và khả năng trả lãi so với lịch đáo hạn nợ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week315-roleplay',
      title: {
        vi: 'Nhập vai: Phân tích Báo cáo Quý cùng Giám đốc Danh mục',
        en: 'Role-Play: Quarterly Earnings Debrief with a Portfolio Manager',
      },
      subtitle: {
        vi: 'fundamentals, reallocate, conviction, catalyst',
        en: '6-turn investment committee debrief on earnings quality and catalysts',
      },
      goal: {
        vi: 'Báo cáo ngắn gọn, sắc bén chất lượng báo cáo quý và đề xuất phân bổ vốn dựa trên nền tảng cơ bản và chất xúc tác.',
        en: 'Deliver a razor-sharp 6-turn earnings debrief recommending capital reallocation based on fundamentals.',
      },
      intro: {
        vi: 'Buổi họp sáng sau mùa công bố kết quả kinh doanh cùng Giám đốc Danh mục Priya. Hai mã cổ phiếu vừa báo cáo trái ngược nhau: một mã lãi kế toán đẹp nhưng yếu dòng tiền, mã kia biên lợi nhuận bật mạnh. Hãy hoàn thành 6 lượt phân tích!',
        en: 'Morning investment debrief with Portfolio Manager Priya after two contrasting earnings releases. Complete the 6-turn discussion using sharp C1 financial fluency.',
      },
      vocab: [
        {
          en: 'fundamentals',
          ipa: '/ˌfʌn.dəˈmen.t̬əlz/',
          vi: 'các yếu tố nền tảng cơ bản của doanh nghiệp (doanh thu, dòng tiền, lợi thế cạnh tranh)',
          example: 'Short-term sentiment swings often diverge from a company’s underlying business fundamentals.',
          exampleVi: 'Biến động tâm lý ngắn hạn thường tách rời khỏi các yếu tố nền tảng cốt lõi của doanh nghiệp.',
        },
        {
          en: 'reallocate',
          ipa: '/ˌriːˈæl.ə.keɪt/',
          vi: 'tái phân bổ (chuyển vốn từ vị thế yếu sang cơ hội tốt hơn)',
          example: 'We decided to trim cyclical retail exposure and reallocate capital toward grid infrastructure.',
          exampleVi: 'Chúng tôi quyết định hạ tỷ trọng bán lẻ theo chu kỳ và tái phân bổ vốn sang hạ tầng lưới điện.',
        },
        {
          en: 'conviction',
          ipa: '/kənˈvɪk.ʃən/',
          vi: 'niềm tin đầu tư vững chắc dựa trên nghiên cứu sâu',
          example: 'Rising free cash flow conversion reinforced our high conviction in the industrial software position.',
          exampleVi: 'Tỷ lệ chuyển hóa dòng tiền tự do tăng lên củng cố niềm tin vững chắc của chúng tôi vào cổ phiếu phần mềm công nghiệp.',
        },
        {
          en: 'catalyst',
          ipa: '/ˈkæt̬.əl.ɪst/',
          vi: 'chất xúc tác (sự kiện hoặc bước ngoặt kích hoạt việc định giá lại cổ phiếu)',
          example: 'Winning regulatory approval for the new plant served as the primary catalyst behind the re-rating.',
          exampleVi: 'Đạt phê duyệt pháp lý cho nhà máy mới đóng vai trò chất xúc tác chính cho đợt định giá lại cổ phiếu.',
        },
      ],
      patterns: [
        {
          en: 'Given the divergence in [fundamentals], I recommend we [reallocate] capital toward the name with clearer free-cash-flow [conviction] and an upcoming [catalyst].',
          vi: 'Trước sự phân hóa về [yếu tố nền tảng], tôi đề xuất [tái phân bổ] vốn sang mã có [niềm tin] dòng tiền tự do rõ hơn và [chất xúc tác] sắp tới.',
        },
      ],
      pronunciation: [
        {
          sound: 'conviction /kənˈvɪk.ʃən/ · catalyst /ˈkæt̬.əl.ɪst/',
          ipa: '/kənˈvɪk.ʃən · ˈkæt̬.əl.ɪst/',
          tip: {
            vi: 'Nhấn âm VIK trong "conviction" và âm đầu KAT trong "catalyst" (KAT-uh-list).',
            en: 'Stress VIK in "conviction" and KAT in "catalyst" (KAT-uh-list).',
          },
          example: 'fundamentals · reallocate · conviction · catalyst',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Priya (Portfolio Manager)',
          text: 'AlphaRetail beat consensus earnings by four cents—are we adding to the position before the market opens?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Equity Analyst',
          text: 'Actually, I would hold off. Heavy discounting caused gross margin compression, and unpaid inventory drained free cash flow.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya (Portfolio Manager)',
          text: 'Good catch. What about GridTech—shares slipped three percent despite solid recurring revenue growth?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Equity Analyst',
          text: 'That dip looks driven by currency headwinds rather than weak fundamentals; operating leverage actually expanded.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya (Portfolio Manager)',
          text: 'So do you see enough conviction to reallocate capital from AlphaRetail into GridTech today?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Equity Analyst',
          text: 'Yes—conservative leverage protects downside risk, and next quarter’s utility contract serves as a clear catalyst.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt phân tích báo cáo quý cùng Priya và tóm tắt luận điểm đầu tư trong 30 giây.',
          en: 'Complete the 6-turn debrief with Priya and summarize your investment thesis in 30 seconds.',
        },
      ],
      voicePromptEn: 'Because AlphaRetail’s fundamentals show margin compression and weak cash flow, we should reallocate toward GridTech on high-conviction catalysts.',
      voicePromptVi: 'Vì nền tảng của AlphaRetail cho thấy biên lợi nhuận thu hẹp và dòng tiền yếu, ta nên tái phân bổ sang GridTech dựa trên các chất xúc tác đáng tin cậy.',
      nextDayTeaser: {
        vi: 'Tuần 316: Checkpoint 28 · Ôn tập tổng hợp C1 Tuần 307–315!',
        en: 'Week 316: Checkpoint 28 · C1 Weeks 307–315 Comprehensive Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp phân tích báo cáo tài chính buổi sáng giữa Giám đốc Danh mục Priya và Chuyên viên Phân tích Cổ phiếu.',
          en: 'Morning earnings debrief between Portfolio Manager Priya and the Equity Analyst.',
        },
        partnerName: 'Priya (Portfolio Manager)',
        learnerRole: 'Chuyên viên Phân tích Cổ phiếu (Equity Analyst)',
        lines: [
          {
            speaker: 'partner',
            en: 'Morning! AlphaRetail beat consensus estimates on net profit, and the headline looks great. Should we increase our stake?',
            vi: 'Chào buổi sáng! AlphaRetail vượt ước tính đồng thuận về lãi ròng, tiêu đề tin tức rất đẹp. Ta có nên tăng tỷ trọng không?',
          },
          {
            speaker: 'learner',
            en: 'I advise caution—accrual accounting masks bloated working capital, while aggressive promotions triggered gross margin compression.',
            vi: 'Tôi khuyên thận trọng—kế toán dồn tích đang che lấp vốn lưu động phình to, còn khuyến mãi mạnh tay gây thu hẹp biên lợi nhuận gộp.',
            hint: {
              vi: 'Dùng "accrual accounting", "working capital", "margin compression".',
              en: 'Use "accrual accounting", "working capital", and "margin compression".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart check. Meanwhile, GridTech fell four percent overnight—is its business deteriorating, or did investors overreact?',
            vi: 'Soi kỹ đấy. Trong khi đó, GridTech giảm bốn phần trăm qua đêm—kinh doanh của họ đi xuống hay nhà đầu tư phản ứng thái quá?',
          },
          {
            speaker: 'learner',
            en: 'Core fundamentals remain strong: recurring revenue and operating leverage rose, and the dip stems from a temporary currency headwind.',
            vi: 'Nền tảng cốt lõi vẫn vững: doanh thu định kỳ và đòn bẩy hoạt động đều tăng, nhịp giảm chỉ do gió ngược tỷ giá tạm thời.',
            hint: {
              vi: 'Dùng "fundamentals", "recurring revenue", "operating leverage", "headwind".',
              en: 'Use "fundamentals", "recurring revenue", "operating leverage", and "headwind".',
            },
          },
          {
            speaker: 'partner',
            en: 'Makes sense. What gives you conviction that GridTech won’t face balance-sheet stress if interest rates stay elevated?',
            vi: 'Hợp lý. Điều gì tạo cho bạn niềm tin rằng GridTech sẽ không gặp áp lực bảng cân đối nếu lãi suất neo cao?',
          },
          {
            speaker: 'learner',
            en: 'Its low leverage ratio and strong interest coverage cap downside risk, so I recommend we reallocate capital ahead of next quarter’s contract catalyst.',
            vi: 'Hệ số đòn bẩy thấp và khả năng trả lãi vững khóa chặt rủi ro suy giảm, nên tôi đề xuất tái phân bổ vốn trước chất xúc tác hợp đồng quý tới.',
            hint: {
              vi: 'Dùng "leverage ratio", "interest coverage", "downside risk", "reallocate", "catalyst".',
              en: 'Use "leverage ratio", "interest coverage", "downside risk", "reallocate", and "catalyst".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_316 = buildWeekLessons({
  weekNumber: 316,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 28 · Ôn tập C1 Tuần 307–315',
  weekTitleEn: 'Checkpoint 28 · C1 Weeks 307–315 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-macro-trade-fiscal-synthesis',
      title: {
        vi: 'Ôn tập C1 (Tuần 307–309 & 314): Chính sách Vĩ mô, Chuỗi cung ứng & Tài khóa',
        en: 'Macro Policy, Trade & Fiscal Trade-Offs (Weeks 307–309 & 314 Review)',
      },
      subtitle: {
        vi: 'macroeconomic, supply shock, policy transmission, trade-off',
        en: 'Connect monetary/trade dynamics with countercyclical fiscal tools at C1 level',
      },
      goal: {
        vi: 'Hệ thống hóa khả năng phân tích tác động lan truyền của cú sốc cung, chính sách tiền tệ–tài khóa và sự đánh đổi vĩ mô.',
        en: 'Synthesize macroeconomic shocks, policy transmission channels, and fiscal trade-offs fluently.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 28 (Tuần 316)—tuần tổng ôn chặng C1 Tuần 307–315! Ngày 1 giúp bạn kết nối lại các chủ đề kinh tế vĩ mô, thương mại quốc tế đầu chặng với bài toán ngân sách và chính sách tài khóa của Tuần 314.',
        en: 'Welcome to Checkpoint 28! Over Week 316, you consolidate everything from Weeks 307–315. Day 1 bridges early macro, trade, and supply-chain themes with Week 314 fiscal policy.',
      },
      vocab: [
        {
          en: 'macroeconomic',
          ipa: '/ˌmæk.roʊ.iː.kəˈnɑː.mɪk/',
          vi: 'thuộc kinh tế vĩ mô',
          example: 'Coordinated macroeconomic policy prevented energy spikes from derailing post-crisis employment.',
          exampleVi: 'Chính sách kinh tế vĩ mô phối hợp nhịp nhàng đã ngăn cú sốc năng lượng làm chệch hướng việc làm hậu khủng hoảng.',
        },
        {
          en: 'supply shock',
          ipa: '/səˈplaɪ ʃɑːk/',
          vi: 'cú sốc nguồn cung (chi phí hoặc khan hiếm hàng hóa tăng đột ngột làm giá tăng và sản lượng giảm)',
          example: 'Shipping bottlenecks triggered a severe supply shock that complicated central-bank rate decisions.',
          exampleVi: 'Điểm nghẽn vận tải biển gây ra cú sốc nguồn cung nghiêm trọng làm phức tạp quyết định lãi suất của ngân hàng trung ương.',
        },
        {
          en: 'policy transmission',
          ipa: '/ˈpɑː.lə.si trænzˈmɪʃ.ən/',
          vi: 'cơ chế truyền dẫn chính sách (từ quyết định lãi suất/thuế tới nền kinh tế thực)',
          example: 'Long fixed-rate mortgages slow monetary policy transmission into household spending.',
          exampleVi: 'Các khoản vay thế chấp lãi suất cố định dài hạn làm chậm cơ chế truyền dẫn chính sách tiền tệ vào chi tiêu hộ gia đình.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɑːf/',
          vi: 'sự đánh đổi (được mặt này phải chấp nhận nhượng bộ mặt khác)',
          example: 'Every budget confronts a trade-off between near-term stimulus and long-term debt stability.',
          exampleVi: 'Mọi bản ngân sách đều đối mặt sự đánh đổi giữa kích thích ngắn hạn và ổn định nợ dài hạn.',
        },
      ],
      patterns: [
        {
          en: 'When a [supply shock] complicates [policy transmission], governments face an acute [trade-off] between targeted fiscal relief and inflation control.',
          vi: 'Khi một [cú sốc nguồn cung] làm phức tạp [cơ chế truyền dẫn chính sách], chính phủ đối mặt [sự đánh đổi] gay gắt giữa cứu trợ tài khóa có mục tiêu và kiểm soát lạm phát.',
        },
      ],
      pronunciation: [
        {
          sound: 'macroeconomic /ˌmæk.roʊ.iː.kəˈnɑː.mɪk/ · transmission /trænzˈmɪʃ.ən/',
          ipa: '/ˌmæk.roʊ.iː.kəˈnɑː.mɪk · trænzˈmɪʃ.ən/',
          tip: {
            vi: 'Nhấn âm NOM trong "macroeconomic" và âm MISH trong "transmission".',
            en: 'Place main stress on NOM in "macroeconomic" and MISH in "transmission".',
          },
          example: 'macroeconomic · supply shock · policy transmission',
        },
      ],
      audioLines: [
        'Unlike demand-driven booms, a supply shock raises prices while simultaneously cooling industrial output.',
        'Because monetary policy transmission operates with a lag, automatic fiscal stabilizers provide faster relief.',
        'Still, policymakers must weigh the trade-off between cushioning households and preserving long-term fiscal space.',
        'Coordinating trade resilience with countercyclical budgets keeps macroeconomic volatility within bounds.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt mối liên hệ giữa cú sốc cung, truyền dẫn chính sách và ổn định tài khóa.',
          en: 'Shadow the 4 lines and summarize how supply shocks, policy transmission, and fiscal buffers interact.',
        },
      ],
      voicePromptEn: 'During a supply shock, slow policy transmission forces leaders to manage a delicate trade-off between targeted relief and fiscal discipline.',
      voicePromptVi: 'Trong cú sốc nguồn cung, độ trễ truyền dẫn chính sách buộc nhà lãnh đạo xử lý sự đánh đổi tinh tế giữa hỗ trợ đúng đối tượng và kỷ luật tài khóa.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe tổng hợp C1—Tích hợp ESG, Hành vi tiêu dùng & Thị trường!',
        en: 'Day 2: C1 Listening Briefing integrating ESG, Behavioral Science & Markets!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-checkpoint28-listening-briefing',
      title: {
        vi: 'Nghe hiểu C1 Tổng hợp: ESG, Tâm lý thị trường & Báo cáo tài chính',
        en: 'Listening Briefing: Integrating ESG, Behavioral Insights & Markets',
      },
      subtitle: {
        vi: 'cross-functional, corroborate, nuanced, systemic risk',
        en: 'Decode multi-topic C1 executive briefings across Weeks 307–315',
      },
      goal: {
        vi: 'Nghe bắt trọn ý chính và sắc thái lập luận khi người nói kết hợp nhiều mảng từ ESG, kinh tế hành vi đến thị trường tài chính.',
        en: 'Track multi-layered C1 briefings linking ESG, behavioral biases, fiscal policy, and financial metrics.',
      },
      intro: {
        vi: 'Trong các buổi họp cấp cao thực tế, chủ đề hiếm khi tách rời: một quyết định đầu tư có thể đụng cả rủi ro khí hậu, tâm lý khách hàng lẫn chỉ số dòng tiền. Ngày 2 kiểm tra độ nhạy tai nghe C1 tổng hợp của bạn.',
        en: 'Real executive briefings rarely stay inside one silo—climate risk, consumer behavior, and cash flow collide constantly. Today tests your integrated C1 listening comprehension.',
      },
      vocab: [
        {
          en: 'cross-functional',
          ipa: '/ˌkrɑːsˈfʌŋk.ʃən.əl/',
          vi: 'liên phòng ban / đa chức năng (kết hợp tài chính, sản phẩm, pháp chế, ESG)',
          example: 'Tackling scope three emissions requires cross-functional alignment between procurement, finance, and engineering.',
          exampleVi: 'Giải quyết phát thải Phạm vi 3 đòi hỏi sự phối hợp liên phòng ban giữa thu mua, tài chính và kỹ thuật.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'chứng thực, củng cố thêm bằng bằng chứng độc lập',
          example: 'Free cash flow conversion helped corroborate management’s upbeat commentary on recurring demand.',
          exampleVi: 'Tỷ lệ chuyển hóa dòng tiền tự do đã chứng thực cho nhận định lạc quan của ban điều hành về nhu cầu định kỳ.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, đa chiều, không phiến diện',
          example: 'A nuanced budget critique distinguishes productive green capex from wasteful subsidies.',
          exampleVi: 'Một bình luận ngân sách đa chiều biết tách bạch đầu tư xanh sinh lời khỏi trợ cấp lãng phí.',
        },
        {
          en: 'systemic risk',
          ipa: '/sɪˈstem.ɪk rɪsk/',
          vi: 'rủi ro hệ thống (nguy cơ sụp đổ dây chuyền toàn thị trường chứ không chỉ một đơn vị)',
          example: 'Concentrated fossil lending exposes regional banks to correlated systemic risk during rapid policy shifts.',
          exampleVi: 'Tập trung cho vay nhiên liệu hóa thạch đặt các ngân hàng khu vực trước rủi ro hệ thống dây chuyền khi chính sách đổi chiều nhanh.',
        },
      ],
      patterns: [
        {
          en: 'A [nuanced] [cross-functional] review seeks hard cash-flow data to [corroborate] strategic claims and contain [systemic risk].',
          vi: 'Một đánh giá [đa chiều] và [liên phòng ban] luôn tìm dữ liệu dòng tiền thực để [chứng thực] các tuyên bố chiến lược và kiềm chế [rủi ro hệ thống].',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · nuanced /ˈnuː.ɑːnst/',
          ipa: '/kəˈrɑː.bə.reɪt · ˈnuː.ɑːnst/',
          tip: {
            vi: 'Nhấn âm ROB trong "corroborate" (kuh-ROB-uh-rayt) và đọc gọn 2 âm tiết NOO-ahnst cho "nuanced".',
            en: 'Stress ROB in "corroborate" and pronounce "nuanced" in two crisp syllables: NOO-ahnst.',
          },
          example: 'corroborate · nuanced · systemic risk',
        },
      ],
      audioLines: [
        'Executive committees demand cross-functional briefings that bridge sustainability metrics with balance-sheet reality.',
        'Analysts look for free cash flow and third-party audits to corroborate optimistic headline claims.',
        'Similarly, behavioral insight reminds teams that transparent nudges outperform coercive dark patterns over time.',
        'Taking a nuanced view helps leaders spot systemic risk long before it hits quarterly earnings.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn tổng hợp C1 từ Tuần 307–315 và trả lời chính xác bài trắc nghiệm Checkpoint.',
          en: 'Listen to the 3 Checkpoint C1 briefings and answer the listening quiz accurately.',
        },
      ],
      voicePromptEn: 'Cross-functional leaders rely on independent audits to corroborate disclosures and build nuanced defenses against systemic risk.',
      voicePromptVi: 'Lãnh đạo liên phòng ban dựa vào kiểm toán độc lập để chứng thực công bố thông tin và xây dựng hàng rào đa chiều trước rủi ro hệ thống.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập Quản trị Doanh nghiệp, ESG & Chiến lược Hành vi (Tuần 310–313)!',
        en: 'Day 3: Corporate Governance, ESG & Behavioral Strategy Review (Weeks 310–313)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các trích đoạn tổng hợp kiến thức Tuần 307–315 và chọn đáp án đúng.',
          en: 'Listen to each Weeks 307–315 review excerpt and choose the best answer.',
        },
        items: [
          {
            id: 'w316-d2-q1',
            audioText: 'To avoid accusations of greenwashing while funding a plant upgrade, the firm combined a sustainability-linked loan with third-party verification across its scope three supplier trail.',
            question: {
              vi: 'Doanh nghiệp đã kết hợp công cụ nào để vừa huy động vốn xanh vừa giữ uy tín?',
              en: 'How did the firm combine green financing with credibility?',
            },
            options: [
              'It issued unverified carbon offsets without disclosing data',
              'It paired a sustainability-linked loan with third-party Scope 3 verification',
              'It hid cancellation links on its consumer checkout page',
              'It froze all capital expenditure for five consecutive years',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Công ty kết hợp khoản vay liên kết bền vững với kiểm chứng độc lập bên thứ ba cho chuỗi Phạm vi 3.',
              en: 'It paired a sustainability-linked loan with third-party Scope 3 verification.',
            },
          },
          {
            id: 'w316-d2-q2',
            audioText: 'When redesigning retirement enrollment, policymakers replaced twenty confusing fund tiers with a transparent default option, reducing cognitive overload and curbing present bias.',
            question: {
              vi: 'Việc tinh gọn gói hưu trí và đặt mặc định minh bạch giải quyết vấn đề hành vi nào?',
              en: 'Which behavioral hurdles did the retirement redesign solve?',
            },
            options: [
              'Cognitive overload and present bias',
              'Goodwill impairment and yield curve inversion',
              'Regressive sales taxes and fiscal drag',
              'Tariff retaliation and currency depreciation',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Giảm 20 gói xuống lựa chọn mặc định minh bạch giúp giảm quá tải nhận thức và thiên kiến hiện tại.',
              en: 'Simplifying tiers and adding a transparent default addressed cognitive overload and present bias.',
            },
          },
          {
            id: 'w316-d2-q3',
            audioText: 'Even though revenue beat consensus estimates, rising working capital and a high leverage ratio lowered free cash flow, reminding portfolio managers to corroborate profits with balance-sheet liquidity.',
            question: {
              vi: 'Vì sao các nhà quản lý danh mục vẫn dè chừng dù doanh thu vượt kỳ vọng?',
              en: 'Why did portfolio managers stay cautious despite the revenue beat?',
            },
            options: [
              'The firm achieved a clean beat-and-raise with zero debt',
              'High leverage and rising working capital squeezed free cash flow',
              'Leading indicators showed an immediate drop in electricity costs',
              'Management eliminated all capital expenditure permanently',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đòn bẩy nợ cao và vốn lưu động tăng đã bóp nghẹt dòng tiền tự do.',
              en: 'Rising working capital and high leverage reduced free cash flow despite the revenue beat.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-esg-governance-behavioral-review',
      title: {
        vi: 'Ôn tập (Tuần 310–313): Quản trị, ESG & Thiết kế Hành vi',
        en: 'Corporate Governance, ESG & Behavioral Strategy (Weeks 310–313 Review)',
      },
      subtitle: {
        vi: 'incentive alignment, fiduciary, stewardship, behavioral friction',
        en: 'Connect board incentives, sustainable transition, and ethical customer architecture',
      },
      goal: {
        vi: 'Liên kết mượt mà các nguyên tắc quản trị công ty, đồng bộ lợi ích lãnh đạo (incentives), ESG và hành vi người dùng.',
        en: 'Synthesize governance incentives, ESG stewardship, and behavioral design principles seamlessly.',
      },
      intro: {
        vi: 'Ở cả quản trị doanh nghiệp lẫn kinh tế học hành vi, con người và tổ chức đều phản ứng theo hệ thống khuyến khích (incentives). Ngày 3 giúp bạn liên kết kiến thức Tuần 310–313 thành khung tư duy chiến lược.',
        en: 'Both corporate governance and behavioral economics hinge on how incentives shape choices. Day 3 ties together Weeks 310–313 around stewardship and ethical design.',
      },
      vocab: [
        {
          en: 'incentive alignment',
          ipa: '/ɪnˈsen.tɪv əˈlaɪn.mənt/',
          vi: 'sự đồng bộ hóa động lực khuyến khích (giữa thưởng lãnh đạo với lợi ích dài hạn)',
          example: 'Linking executive equity vesting to five-year cash and decarbonization targets improves incentive alignment.',
          exampleVi: 'Gắn quyền nhận cổ phiếu của lãnh đạo với mục tiêu tiền mặt và khử carbon năm năm giúp tăng sự đồng bộ động lực.',
        },
        {
          en: 'fiduciary',
          ipa: '/fɪˈduː.ʃer.i/',
          vi: 'thuộc ủy thác / người được ủy thác quản lý tài sản cho người khác',
          example: 'As a fiduciary, the pension board cannot ignore material stranded-asset exposure.',
          exampleVi: 'Với tư cách đơn vị nhận ủy thác, hội đồng quỹ hưu trí không thể phớt lờ rủi ro tài sản mắc kẹt trọng yếu.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'trách nhiệm quản trị và chăm lo tài sản dài hạn',
          example: 'Active institutional stewardship pushes companies toward transparent climate disclosure before crises hit.',
          exampleVi: 'Trách nhiệm quản trị chủ động từ nhà đầu tư tổ chức thúc đẩy doanh nghiệp minh bạch khí hậu trước khi khủng hoảng xảy ra.',
        },
        {
          en: 'behavioral friction',
          ipa: '/bɪˈheɪ.vjɚ.əl ˈfrɪk.ʃən/',
          vi: 'lực cản hành vi (độ khó thao tác làm thay đổi tỷ lệ hành động của người dùng)',
          example: 'Removing behavioral friction from opt-out cancellation builds trust far better than trapping subscribers.',
          exampleVi: 'Loại bỏ lực cản hành vi khi hủy gói tạo dựng niềm tin tốt hơn nhiều so với việc gài bẫy người dùng.',
        },
      ],
      patterns: [
        {
          en: 'Sound corporate [stewardship] depends on [incentive alignment]—both in [fiduciary] ESG oversight and in removing manipulative [behavioral friction].',
          vi: 'Sự [quản trị dài hạn] lành mạnh phụ thuộc vào [đồng bộ động lực]—cả trong giám sát ESG theo nghĩa vụ [ủy thác] lẫn loại bỏ [lực cản hành vi] mang tính thao túng.',
        },
      ],
      pronunciation: [
        {
          sound: 'stewardship /ˈstuː.ɚd.ʃɪp/ · incentive /ɪnˈsen.tɪv/',
          ipa: '/ˈstuː.ɚd.ʃɪp · ɪnˈsen.tɪv/',
          tip: {
            vi: 'Đọc "stewardship" nhấn âm đầu STOO-erd-ship và nhấn âm SEN trong "incentive".',
            en: 'Stress STOO in "stewardship" and SEN in "incentive".',
          },
          example: 'stewardship · incentive alignment · fiduciary',
        },
      ],
      audioLines: [
        'Weak governance often stems from poor incentive alignment between short-term quarterly bonuses and durable value.',
        'True fiduciary stewardship requires treating double materiality and stranded-asset risks seriously.',
        'In consumer markets, ethical leaders use choice architecture to help buyers rather than adding deceptive behavioral friction.',
        'When ESG accountability and transparent pricing reinforce each other, brand trust compounds steadily.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ về cách sửa hệ thống thưởng hoặc giao diện để tạo đồng bộ lợi ích (incentive alignment).',
          en: 'Shadow the 4 lines and give one example of fixing executive incentives or UX design for better alignment.',
        },
      ],
      voicePromptEn: 'Effective stewardship pairs fiduciary ESG oversight with genuine incentive alignment and transparent consumer choice architecture.',
      voicePromptVi: 'Quản trị dài hạn hiệu quả kết hợp giám sát ESG theo nghĩa vụ ủy thác với đồng bộ động lực thực chất và kiến trúc lựa chọn minh bạch.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập Tài chính Công, Báo cáo Tài chính & Phân bổ Vốn (Tuần 314–315)!',
        en: 'Day 4: Financial Reporting, Fiscal Policy & Capital Allocation Review!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-financial-reporting-capital-allocation',
      title: {
        vi: 'Ôn tập (Tuần 314–315): Báo cáo Tài chính, Thuế & Phân bổ Vốn',
        en: 'Financial Statements, Valuation & Capital Allocation (Weeks 314–315 Review)',
      },
      subtitle: {
        vi: 'capital allocation, solvency, cash conversion, asymmetric upside',
        en: 'Evaluate public budgets and corporate balance sheets with one disciplined toolkit',
      },
      goal: {
        vi: 'Áp dụng nhất quán tư duy phân bổ vốn, khả năng thanh toán và tỷ lệ chuyển hóa tiền mặt cho cả doanh nghiệp lẫn khu vực công.',
        en: 'Apply capital allocation, solvency, and cash conversion logic across corporate and public finance.',
      },
      intro: {
        vi: 'Dù là Bộ Tài chính quản lý ngân sách quốc gia hay CFO điều hành doanh nghiệp niêm yết, bài toán cốt lõi vẫn là phân bổ nguồn lực hữu hạn và giữ vững khả năng thanh toán dài hạn. Ngày 4 củng cố kỹ năng phân tích tài chính Tuần 314–315.',
        en: 'Whether advising a treasury or a listed CFO, core discipline revolves around capital allocation, cash conversion, and solvency. Day 4 consolidates Weeks 314–315.',
      },
      vocab: [
        {
          en: 'capital allocation',
          ipa: '/ˈkæp.ə.t̬əl ˌæl.əˈkeɪ.ʃən/',
          vi: 'phân bổ vốn (quyết định đầu tư vào mở rộng, trả nợ, M&A hay chia cổ tức)',
          example: 'Disciplined capital allocation separates compounding market leaders from empire-building conglomerates.',
          exampleVi: 'Phân bổ vốn có kỷ luật tách biệt các doanh nghiệp dẫn đầu tăng trưởng bền bỉ khỏi những tập đoàn bành trướng kém hiệu quả.',
        },
        {
          en: 'solvency',
          ipa: '/ˈsɑːl.vən.si/',
          vi: 'khả năng thanh toán dài hạn / độ bền tài chính',
          example: 'Testing pension and corporate solvency under higher interest rates prevents sudden liquidity crunches.',
          exampleVi: 'Kiểm tra khả năng thanh toán của quỹ hưu trí và doanh nghiệp trong kịch bản lãi suất cao giúp ngăn khủng hoảng thanh khoản.',
        },
        {
          en: 'cash conversion',
          ipa: '/kæʃ kənˈvɜːr.ʒən/',
          vi: 'tỷ lệ chuyển hóa lợi nhuận kế toán thành tiền mặt thực tế',
          example: 'High cash conversion above ninety percent proves earnings are not trapped in bloated working capital.',
          exampleVi: 'Tỷ lệ chuyển hóa tiền mặt trên chín mươi phần trăm chứng minh lợi nhuận không bị kẹt trong vốn lưu động phình to.',
        },
        {
          en: 'asymmetric upside',
          ipa: '/ˌeɪ.sɪˈmet.rɪk ˈʌp.saɪd/',
          vi: 'tiềm năng tăng trưởng bất đối xứng (rủi ro mất hạn chế nhưng cơ hội sinh lời lớn)',
          example: 'Backing resilient grid upgrades offered asymmetric upside capped by conservative leverage.',
          exampleVi: 'Đầu tư vào nâng cấp lưới điện bền vững mang lại tiềm năng tăng trưởng bất đối xứng với rủi ro được khóa bởi đòn bẩy thận trọng.',
        },
      ],
      patterns: [
        {
          en: 'Strong [cash conversion] and disciplined [capital allocation] safeguard long-term [solvency] while capturing [asymmetric upside].',
          vi: 'Tỷ lệ [chuyển hóa tiền mặt] cao và [phân bổ vốn] có kỷ luật bảo vệ [khả năng thanh toán] dài hạn đồng thời nắm bắt [tiềm năng tăng trưởng bất đối xứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocation /ˌæl.əˈkeɪ.ʃən/ · conversion /kənˈvɜːr.ʒən/',
          ipa: '/ˌæl.əˈkeɪ.ʃən · kənˈvɜːr.ʒən/',
          tip: {
            vi: 'Nhấn âm KAY trong "allocation" và dùng âm /ʒ/ trong "conversion" (kuhn-VUR-zhuhn).',
            en: 'Stress KAY in "allocation" and pronounce /ʒ/ in "conversion" (kuhn-VUR-zhuhn).',
          },
          example: 'capital allocation · cash conversion · asymmetric upside',
        },
      ],
      audioLines: [
        'At the end of every cycle, disciplined capital allocation drives both corporate compounding and public fiscal health.',
        'Looking beyond headline EBITDA, cash conversion confirms that accrual profits actually reach the bank.',
        'Likewise, monitoring leverage ratios and debt servicing protects solvency when yield curves invert.',
        'Focusing on solid balance sheets lets investors pursue asymmetric upside without courting ruinous downside risk.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng 3 câu mối liên hệ giữa cash conversion, leverage và capital allocation.',
          en: 'Shadow the 4 lines and explain in three sentences how cash conversion, leverage, and capital allocation connect.',
        },
      ],
      voicePromptEn: 'Disciplined capital allocation and high cash conversion protect solvency while positioning portfolios for asymmetric upside.',
      voicePromptVi: 'Phân bổ vốn kỷ luật và tỷ lệ chuyển hóa tiền mặt cao bảo vệ khả năng thanh toán đồng thời đặt danh mục vào thế hưởng lợi bất đối xứng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp Cấp điều hành—Kết nối Chính sách, Tâm lý & Lợi nhuận!',
        en: 'Day 5: Executive Board Synthesis: Policy, Psychology & Profit!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-executive-policy-board-synthesis',
      title: {
        vi: 'Tổng hợp Cấp điều hành: Kết nối Chính sách, Tâm lý & Lợi nhuận',
        en: 'Executive Board Synthesis: Connecting Policy, Psychology & Profit',
      },
      subtitle: {
        vi: 'synthesize, holistic, second-order effect, pivot',
        en: 'Deliver an unscripted 1-minute board-level synthesis across all Checkpoint 28 domains',
      },
      goal: {
        vi: 'Xây dựng bài nói C1 dài 1 phút kết nối trơn tru góc nhìn vĩ mô, ESG, tâm lý tiêu dùng và hiệu quả tài chính.',
        en: 'Deliver a polished 1-minute board-level talk integrating macro policy, ESG, behavioral insights, and financials.',
      },
      intro: {
        vi: 'Đây là bước tổng hợp đỉnh cao của chặng Tuần 307–315: trình bày như một cố vấn chiến lược trước hội đồng quản trị, nhìn thấy cả tác động bậc hai (second-order effects) của mỗi quyết định. Hãy luyện bài nói 1 phút thật sắc nét!',
        en: 'Day 5 brings Weeks 307–315 together at executive level: spotting second-order effects across macro policy, consumer behavior, ESG, and balance sheets in one seamless 60-second talk.',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp, kết hợp các dữ kiện rời rạc thành bức tranh nhất quán',
          example: 'Board advisors must synthesize macro forecasts, ESG audits, and cash-flow metrics into one clear recommendation.',
          exampleVi: 'Cố vấn hội đồng cần tổng hợp dự báo vĩ mô, kiểm toán ESG và chỉ số dòng tiền thành một khuyến nghị rõ ràng.',
        },
        {
          en: 'holistic',
          ipa: '/hoʊˈlɪs.tɪk/',
          vi: 'toàn diện, nhìn tổng thể các mối liên hệ',
          example: 'A holistic pricing review weighs short-term conversion alongside long-term customer retention.',
          exampleVi: 'Một đánh giá giá bán toàn diện cân nhắc chuyển đổi ngắn hạn song hành cùng tỷ lệ giữ chân khách hàng dài hạn.',
        },
        {
          en: 'second-order effect',
          ipa: '/ˌsek.əndˈɔːr.dɚ ɪˈfekt/',
          vi: 'hệ quả bậc hai (tác động gián tiếp nảy sinh sau kết quả ban đầu)',
          example: 'Imposing sudden tariffs can trigger second-order effects such as domestic input inflation and retaliation.',
          exampleVi: 'Áp thuế quan đột ngột có thể kích hoạt hệ quả bậc hai như lạm phát đầu vào nội địa và đòn trả đũa.',
        },
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'chuyển hướng chiến lược kịp thời',
          example: 'Spotting margin compression early allowed the manufacturer to pivot toward higher-margin recurring services.',
          exampleVi: 'Nhận diện sớm sự co hẹp biên lợi nhuận giúp nhà sản xuất kịp thời chuyển hướng sang dịch vụ định kỳ biên cao.',
        },
      ],
      patterns: [
        {
          en: 'When we [synthesize] policy trends and customer psychology through a [holistic] lens, we anticipate [second-order effect] risks and [pivot] capital proactively.',
          vi: 'Khi ta [tổng hợp] xu hướng chính sách và tâm lý khách hàng qua lăng kính [toàn diện], ta lường trước được [hệ quả bậc hai] và chủ động [chuyển hướng] vốn.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · holistic /hoʊˈlɪs.tɪk/',
          ipa: '/ˈsɪn.θə.saɪz · hoʊˈlɪs.tɪk/',
          tip: {
            vi: 'Giữ âm /θ/ rõ trong "synthesize" (SIN-thuh-syz) và nhấn âm LIS trong "holistic".',
            en: 'Articulate /θ/ in "synthesize" (SIN-thuh-syz) and stress LIS in "holistic".',
          },
          example: 'synthesize · holistic · second-order effect',
        },
      ],
      audioLines: [
        'Great strategic leaders do not optimize one silo at the expense of the whole enterprise.',
        'Instead, they synthesize macro tailwinds, ESG materiality, behavioral nudges, and free cash flow.',
        'Crucially, checking every second-order effect prevents quick revenue hacks from eroding customer trust.',
        'Equipped with a holistic view, boards can pivot capital swiftly before market catalysts pass them by.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài nói tổng hợp 60 giây không nhìn chữ cho chủ đề tự chọn trong Tuần 307–315.',
          en: 'Shadow the 4 lines, then record a 60-second unscripted synthesis bridging at least three Checkpoint 28 topics.',
        },
      ],
      voicePromptEn: 'Taking a holistic approach helps leaders synthesize policy, psychology, and financials while anticipating second-order effects before they pivot.',
      voicePromptVi: 'Cách tiếp cận toàn diện giúp lãnh đạo tổng hợp chính sách, tâm lý và tài chính đồng thời lường trước hệ quả bậc hai trước khi chuyển hướng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill Tổng ôn Checkpoint 28 trong 8 giây!',
        en: 'Day 6: Checkpoint 28 Rapid C1 Defense Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week316-speed-drill',
      title: {
        vi: 'Phản xạ nhanh Checkpoint 28: Bảo vệ Luận điểm C1',
        en: 'Speed Drill: Checkpoint 28 C1 Rapid Defense',
      },
      subtitle: {
        vi: 'substantiate, reconcile, contingent upon, on balance',
        en: 'Defend cross-topic C1 arguments under pressure in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi dứt khoát trong 8 giây trước các câu hỏi tổng hợp xuyên suốt ESG, hành vi, thuế và báo cáo tài chính.',
        en: 'Deliver crisp 8-second C1 defenses spanning ESG, behavioral economics, fiscal policy, and financial analysis.',
      },
      intro: {
        vi: 'Speed Drill Checkpoint 28! Đây là bài kiểm tra tốc độ phản xạ ngôn ngữ học thuật và kinh doanh C1 của cả chặng Tuần 307–315. Giữ câu trả lời gọn, trúng trọng tâm trong 8 giây.',
        en: 'Checkpoint 28 Speed Drill! Put your Weeks 307–315 reflexes to the test by synthesizing cross-topic arguments within 8 seconds.',
      },
      vocab: [
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh bằng bằng chứng, số liệu cụ thể',
          example: 'Audited utility records help substantiate emission reductions before a bond pricing review.',
          exampleVi: 'Hồ sơ điện nước được kiểm toán giúp chứng minh mức giảm phát thải trước kỳ rà soát lãi suất trái phiếu.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'đối chiếu, dung hòa hai góc nhìn hoặc số liệu tưởng chừng mâu thuẫn',
          example: 'Analysts must reconcile optimistic accrual earnings with declining free cash flow before rating a stock.',
          exampleVi: 'Chuyên viên phân tích phải đối chiếu lợi nhuận dồn tích lạc quan với dòng tiền tự do sụt giảm trước khi xếp hạng cổ phiếu.',
        },
        {
          en: 'contingent upon',
          ipa: '/kənˈtɪn.dʒənt əˈpɑːn/',
          vi: 'phụ thuộc vào, có điều kiện đi kèm là',
          example: 'Sustaining the valuation multiple remains contingent upon expanding recurring gross margins.',
          exampleVi: 'Việc duy trì bội số định giá vẫn phụ thuộc vào khả năng mở rộng biên lợi nhuận gộp định kỳ.',
        },
        {
          en: 'on balance',
          ipa: '/ɑːn ˈbæl.əns/',
          vi: 'tính chung lại, sau khi cân nhắc mọi mặt',
          example: 'On balance, targeted countercyclical investment outperforms premature austerity during slowdowns.',
          exampleVi: 'Tính chung lại, đầu tư ngược chu kỳ có trọng điểm hiệu quả hơn thắt lưng buộc bụng quá sớm khi kinh tế chững lại.',
        },
      ],
      patterns: [
        {
          en: 'To [reconcile] these metrics and [substantiate] our thesis, [on balance], expansion remains [contingent upon] verified cash conversion.',
          vi: 'Để [đối chiếu] các chỉ số này và [chứng minh] luận điểm, [tính chung lại], việc mở rộng vẫn [tùy thuộc vào] tỷ lệ chuyển hóa tiền mặt được kiểm chứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · reconcile /ˈrek.ən.saɪl/',
          ipa: '/səbˈstæn.ʃi.eɪt · ˈrek.ən.saɪl/',
          tip: {
            vi: 'Nhấn âm STAN trong "substantiate" và âm đầu REK trong "reconcile" (REK-uhn-syl).',
            en: 'Stress STAN in "substantiate" and REK in "reconcile" (REK-uhn-syl).',
          },
          example: 'substantiate · reconcile · contingent upon · on balance',
        },
      ],
      audioLines: [
        'C1 fluency shines when you can substantiate bold policy or investment claims in a single crisp sentence.',
        'Whenever profit and cash diverge, pause immediately to reconcile working capital and capital expenditure.',
        'State clearly which outcomes remain contingent upon external catalysts or regulatory tailwinds.',
        'Finally, close with "on balance" to show mature judgment after weighing competing trade-offs.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill Checkpoint 28 trong vòng 8 giây mỗi câu.',
          en: 'Complete all 3 Checkpoint 28 Speed Drill prompts cleanly within 8 seconds each.',
        },
      ],
      voicePromptEn: 'On balance, once we reconcile accrual profit with free cash flow, capital expansion remains contingent upon substantiated demand.',
      voicePromptVi: 'Tính chung lại, sau khi đối chiếu lợi nhuận dồn tích với dòng tiền tự do, việc mở rộng vốn vẫn tùy thuộc vào nhu cầu đã được chứng thực.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Cố vấn Chiến lược Checkpoint 28!',
        en: 'Day 7: Role-play the Checkpoint 28 C1 Strategic Advisory Panel!',
      },
      speedDrill: [
        {
          id: 'w316-sd1',
          promptEn: 'How do you connect ESG materiality with corporate financing costs in one concise sentence?',
          promptVi: 'Hãy kết nối tính trọng yếu ESG với chi phí huy động vốn doanh nghiệp chỉ trong một câu súc tích.',
          sampleAnswerEn: 'Substantiating material emissions cuts via third-party verification unlocks lower spreads on sustainability-linked loans.',
          sampleAnswerVi: 'Chứng minh mức giảm phát thải trọng yếu qua kiểm chứng bên thứ ba giúp mở khóa biên lãi thấp hơn trên khoản vay liên kết bền vững.',
          targetSeconds: 8,
        },
        {
          id: 'w316-sd2',
          promptEn: 'A product manager wants to use hidden opt-outs to boost subscription retention. Push back in C1 style.',
          promptVi: 'Quản lý sản phẩm muốn dùng cơ chế tự đăng ký ẩn để tăng giữ chân khách hàng. Hãy phản biện chuẩn C1.',
          sampleAnswerEn: 'On balance, dark patterns trigger churn and regulatory backlash; transparent choice architecture builds durable retention.',
          sampleAnswerVi: 'Tính chung lại, thiết kế gài bẫy gây rời bỏ và phản ứng pháp lý; kiến trúc lựa chọn minh bạch mới tạo giữ chân bền vững.',
          targetSeconds: 8,
        },
        {
          id: 'w316-sd3',
          promptEn: 'Why must analysts reconcile net income with free cash flow alongside fiscal or macro headwinds?',
          promptVi: 'Vì sao chuyên viên phân tích phải đối chiếu lãi ròng với dòng tiền tự do cùng các cơn gió ngược vĩ mô?',
          sampleAnswerEn: 'Because accrual profit can hide working capital strain, whereas cash conversion and leverage reveal true solvency under headwinds.',
          sampleAnswerVi: 'Vì lợi nhuận dồn tích có thể che giấu áp lực vốn lưu động, còn chuyển hóa tiền mặt và đòn bẩy mới lộ rõ khả năng thanh toán trước gió ngược.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week316-roleplay',
      title: {
        vi: 'Nhập vai Checkpoint 28: Hội đồng Cố vấn Chiến lược C1',
        en: 'Role-Play: Checkpoint 28 C1 Strategic Advisory Panel',
      },
      subtitle: {
        vi: 'pragmatic, viable, horizon, benchmark',
        en: '6-turn C1 capstone advisory panel integrating Weeks 307–315',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc phần đối thoại tổng kết Checkpoint 28, vận dụng nhuần nhuyễn từ vựng kinh tế–tài chính–hành vi C1.',
        en: 'Complete the Checkpoint 28 capstone advisory panel using C1 economics, finance, and behavioral fluency.',
      },
      intro: {
        vi: 'Chào mừng đến bài kiểm tra tổng kết Checkpoint 28! Giám đốc Điều hành Sophia mời bạn tham gia Hội đồng Cố vấn Chiến lược để thẩm định kế hoạch mở rộng nhà máy xanh, mô hình giá thuê bao mới và bảng cân đối kế toán giữa bối cảnh vĩ mô thắt chặt. Hãy tự tin hoàn thành 6 lượt đối thoại!',
        en: 'Welcome to your Checkpoint 28 Capstone! CEO Sophia convenes a Strategic Advisory Panel covering green capex, subscription pricing, public incentives, and balance-sheet resilience. Nail all 6 turns!',
      },
      vocab: [
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực tế, thực dụng theo hướng giải quyết vấn đề khả thi',
          example: 'We took a pragmatic approach by phasing capital expenditure across audited quarterly milestones.',
          exampleVi: 'Chúng tôi chọn cách tiếp cận thực tế bằng cách chia giai đoạn chi tiêu vốn theo từng mốc quý được kiểm toán.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi, có thể tồn tại và sinh lời được',
          example: 'Clean-energy tax credits made the regional grid battery project commercially viable.',
          exampleVi: 'Các khoản tín dụng thuế năng lượng sạch đã giúp dự án pin lưu trữ lưới điện khu vực trở nên khả thi thương mại.',
        },
        {
          en: 'horizon',
          ipa: '/həˈraɪ.zən/',
          vi: 'tầm nhìn thời gian / chân trời hoạch định',
          example: 'Aligning executive incentives with a five-year horizon prevents shortsighted cost-cutting.',
          exampleVi: 'Gắn động lực lãnh đạo với tầm nhìn năm năm giúp ngăn việc cắt giảm chi phí thiển cận.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn mực đối chiếu, thước đo chuẩn',
          example: 'Our Checkpoint 28 synthesis sets a high benchmark for cross-functional C1 communication.',
          exampleVi: 'Phần tổng hợp Checkpoint 28 của chúng ta đặt ra một chuẩn mực cao cho giao tiếp C1 liên phòng ban.',
        },
      ],
      patterns: [
        {
          en: 'Over a multi-year [horizon], a [pragmatic] roadmap remains commercially [viable] only when measured against a clear financial and ESG [benchmark].',
          vi: 'Trong [tầm nhìn] nhiều năm, một lộ trình [thực tế] chỉ giữ được tính [khả thi] thương mại khi được đo lường trước [chuẩn mực] tài chính và ESG rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'pragmatic /præɡˈmæt̬.ɪk/ · viable /ˈvaɪ.ə.bəl/',
          ipa: '/præɡˈmæt̬.ɪk · ˈvaɪ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm MAT trong "pragmatic" và đọc rõ 3 âm tiết VY-uh-buhl trong "viable".',
            en: 'Stress MAT in "pragmatic" and pronounce "viable" in three syllables: VY-uh-buhl.',
          },
          example: 'pragmatic · viable · horizon · benchmark',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sophia (CEO)',
          text: 'Before the board votes on our five-year horizon, how do we justify green capex while macro rates squeeze margins?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Strategic Advisor',
          text: 'It is a pragmatic investment: sustainability-linked financing and clean-energy tax credits keep the payback viable.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sophia (CEO)',
          text: 'Agreed—and on the commercial side, should we introduce a pre-checked annual add-on to offset input inflation?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Strategic Advisor',
          text: 'No, dark patterns create second-order churn; transparent choice architecture and three clear tiers convert better long term.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sophia (CEO)',
          text: 'Smart pushback. Finally, what financial benchmark guarantees we survive any sudden downturn?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Strategic Advisor',
          text: 'Keep cash conversion above ninety percent, cap our leverage ratio, and maintain ample liquidity for asymmetric resilience.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành trọn vẹn 6 lượt đối thoại Checkpoint 28 cùng CEO Sophia và tự chấm điểm C1 Tuần 307–315.',
          en: 'Complete all 6 Checkpoint 28 turns with CEO Sophia and self-assess your Weeks 307–315 C1 mastery.',
        },
      ],
      voicePromptEn: 'Over a five-year horizon, a pragmatic strategy pairs viable green capex and transparent choice architecture with strict cash-conversion benchmarks.',
      voicePromptVi: 'Trong tầm nhìn năm năm, chiến lược thực tế kết hợp đầu tư xanh khả thi và kiến trúc lựa chọn minh bạch với chuẩn mực chuyển hóa tiền mặt chặt chẽ.',
      nextDayTeaser: {
        vi: 'Chúc mừng hoàn thành Checkpoint 28! Hẹn gặp bạn ở Tuần 317 chặng C1 tiếp theo!',
        en: 'Congratulations on mastering Checkpoint 28! See you in Week 317!',
      },
      rolePlay: {
        scenario: {
          vi: 'Hội đồng Cố vấn Chiến lược Checkpoint 28 giữa CEO Sophia và Cố vấn Chiến lược C1 tổng hợp Tuần 307–315.',
          en: 'Checkpoint 28 Strategic Advisory Panel between CEO Sophia and the Senior Advisor integrating Weeks 307–315.',
        },
        partnerName: 'Sophia (CEO)',
        learnerRole: 'Cố vấn Chiến lược Cấp cao (Strategic Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to the Checkpoint 28 advisory review. With macro headwinds and high rates, is our decarbonization capex still viable?',
            vi: 'Chào mừng đến buổi rà soát cố vấn Checkpoint 28. Giữa gió ngược vĩ mô và lãi suất cao, vốn đầu tư khử carbon có còn khả thi không?',
          },
          {
            speaker: 'learner',
            en: 'Yes—if we stay pragmatic by tapping regulatory tailwinds and a sustainability-linked loan backed by third-party verification over a five-year horizon.',
            vi: 'Có chứ—nếu ta giữ cách tiếp cận thực tế bằng cách tận dụng làn gió thuận chính sách và khoản vay liên kết bền vững có kiểm chứng bên thứ ba trong tầm nhìn năm năm.',
            hint: {
              vi: 'Dùng "pragmatic", "regulatory tailwinds", "sustainability-linked loan", "horizon".',
              en: 'Use "pragmatic", "regulatory tailwinds", "sustainability-linked loan", and "horizon".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good framing. On pricing, marketing pitched pre-selected upsells to fight margin compression. Should I greenlight that?',
            vi: 'Lập luận tốt. Về giá bán, bộ phận tiếp thị đề xuất tích sẵn gói nâng cấp để chống co hẹp biên lợi nhuận. Tôi có nên duyệt không?',
          },
          {
            speaker: 'learner',
            en: 'Please reject dark patterns—second-order churn will hurt retention. Instead, simplify tiers to cure cognitive overload and use transparent social proof.',
            vi: 'Xin đừng duyệt thiết kế gài bẫy—tỷ lệ rời bỏ hệ quả bậc hai sẽ làm hại mức độ giữ chân. Thay vào đó hãy tinh gọn gói để giảm quá tải nhận thức và dùng bằng chứng xã hội minh bạch.',
            hint: {
              vi: 'Dùng "dark patterns", "second-order", "retention", "cognitive overload", "social proof".',
              en: 'Use "dark patterns", "second-order", "retention", "cognitive overload", and "social proof".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough. Finally, looking at our balance sheet and public tax changes, what benchmark proves we are genuinely resilient?',
            vi: 'Hợp lý đấy. Cuối cùng, nhìn vào bảng cân đối kế toán và thay đổi thuế công, chuẩn mực nào chứng minh ta thực sự vững vàng?',
          },
          {
            speaker: 'learner',
            en: 'Reconcile accrual profit against free cash flow, keep leverage and interest coverage conservative, and benchmark cash conversion above ninety percent.',
            vi: 'Hãy đối chiếu lợi nhuận dồn tích với dòng tiền tự do, giữ đòn bẩy và khả năng trả lãi thận trọng, và đặt chuẩn chuyển hóa tiền mặt trên chín mươi phần trăm.',
            hint: {
              vi: 'Dùng "reconcile", "free cash flow", "interest coverage", "benchmark", "cash conversion".',
              en: 'Use "reconcile", "free cash flow", "interest coverage", "benchmark", and "cash conversion".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_312_TO_316: LessonDay[] = [
  ...WEEK_312,
  ...WEEK_313,
  ...WEEK_314,
  ...WEEK_315,
  ...WEEK_316,
];
