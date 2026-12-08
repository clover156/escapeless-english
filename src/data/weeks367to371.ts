import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_367 = buildWeekLessons({
  weekNumber: 367,
  level: 'Level B2→C1',
  weekTitleVi: 'Collocations học thuật & Công sở cấp độ C1 (Phần 1)',
  weekTitleEn: 'High-Precision C1 Collocations (Part 1)',
  days: [
    {
      dayNumber: 1,
      slug: 'academic-evidence-research-rigor',
      title: {
        vi: 'Collocations về bằng chứng học thuật & lập luận chặt chẽ',
        en: 'Academic Evidence & Research Rigor',
      },
      subtitle: {
        vi: 'empirical evidence, exhaustive analysis, compelling argument, draw a sharp distinction',
        en: 'Replace vague verbs with natural C1 academic word partnerships',
      },
      goal: {
        vi: 'Kết hợp chính xác động từ và tính từ học thuật để trình bày luận điểm có sức nặng ở trình độ C1.',
        en: 'Use high-precision academic collocations to frame evidence and arguments convincingly.',
      },
      intro: {
        vi: 'Ở trình độ B2, bạn có thể nói "strong proof" hoặc "deep study", nhưng người bản xứ trình độ C1 chuộng những cặp từ kết hợp tự nhiên (collocations) như "empirical evidence" hay "exhaustive analysis". Tuần 367 khởi động bằng bộ khung lập luận học thuật chuẩn xác.',
        en: 'Moving from B2 to C1 is less about rare words and more about natural word partnerships. Instead of saying "strong proof" or "deep study," C1 speakers reach effortlessly for "empirical evidence" and "exhaustive analysis."',
      },
      vocab: [
        {
          en: 'empirical evidence',
          ipa: '/ɪmˈpɪr.ɪ.kəl ˈev.ə.dəns/',
          vi: 'bằng chứng thực nghiệm (dựa trên quan sát và số liệu thực tế)',
          example: 'Our policy proposal rests on empirical evidence gathered across twelve regional hospitals.',
          exampleVi: 'Đề xuất chính sách của chúng tôi dựa trên bằng chứng thực nghiệm thu thập từ mười hai bệnh viện khu vực.',
        },
        {
          en: 'exhaustive analysis',
          ipa: '/ɪɡˈzɔː.stɪv əˈnæl.ə.sɪs/',
          vi: 'phân tích toàn diện, thấu đáo mọi khía cạnh',
          example: 'Before acquiring the startup, the audit team conducted an exhaustive analysis of its liabilities.',
          exampleVi: 'Trước khi mua lại công ty khởi nghiệp đó, đội kiểm toán đã tiến hành phân tích toàn diện các khoản nợ của họ.',
        },
        {
          en: 'compelling argument',
          ipa: '/kəmˈpel.ɪŋ ˈɑːrɡ.jə.mənt/',
          vi: 'lập luận đầy sức thuyết phục',
          example: 'Dr. Patel advanced a compelling argument for revising the clinical trial protocol.',
          exampleVi: 'Tiến sĩ Patel đã đưa ra một lập luận đầy sức thuyết phục cho việc điều chỉnh quy trình thử nghiệm lâm sàng.',
        },
        {
          en: 'draw a sharp distinction',
          ipa: '/drɔː ə ʃɑːrp dɪˈstɪŋk.ʃən/',
          vi: 'vạch ra ranh giới phân biệt rõ rệt',
          example: 'Reviewers must draw a sharp distinction between correlation and direct causation.',
          exampleVi: 'Người thẩm định cần vạch ra ranh giới phân biệt rõ rệt giữa tương quan và quan hệ nhân quả trực tiếp.',
        },
      ],
      patterns: [
        {
          en: 'Drawing on [empirical evidence] from an [exhaustive analysis], the report builds a [compelling argument] while [drawing a sharp distinction] between short-term noise and structural change.',
          vi: 'Dựa trên [bằng chứng thực nghiệm] từ một cuộc [phân tích toàn diện], báo cáo xây dựng [lập luận thuyết phục] đồng thời [phân biệt rõ rệt] giữa nhiễu ngắn hạn và thay đổi mang tính cấu trúc.',
          note: {
            vi: 'Dùng "conduct an exhaustive analysis" và "advance/build a compelling argument" thay cho "do" hay "make".',
            en: 'Pair "analysis" with "conduct" and "argument" with "advance" or "build" for natural C1 register.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'empirical /ɪmˈpɪr.ɪ.kəl/ · exhaustive /ɪɡˈzɔː.stɪv/',
          ipa: '/ɪmˈpɪr.ɪ.kəl · ɪɡˈzɔː.stɪv/',
          tip: {
            vi: 'Trong "exhaustive", chữ "h" câm hoàn toàn, nối âm /ɡz/ sang nguyên âm dài /ɔː/: ig-ZAW-stiv.',
            en: 'The "h" in "exhaustive" is silent; link /ɡz/ smoothly into the stressed vowel: ig-ZAW-stiv.',
          },
          example: 'empirical · exhaustive · compelling',
        },
      ],
      audioLines: [
        'At C1 level, precision comes from choosing words that naturally belong together.',
        'Rather than claiming you did a big study, say you conducted an exhaustive analysis.',
        'Back up every compelling argument with verifiable empirical evidence.',
        'Finally, draw a sharp distinction between isolated anecdotes and measurable trends.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý âm câm "h" trong "exhaustive" và tự thu âm 1 câu tóm tắt báo cáo hoặc nghiên cứu bạn từng đọc.',
          en: 'Listen to the 4 lines, mirror the pronunciation of "exhaustive", and record a 1-sentence summary of a study or report you read.',
        },
      ],
      voicePromptEn: 'After an exhaustive analysis of the empirical evidence, she presented a compelling argument that drew a sharp distinction between hype and reality.',
      voicePromptVi: 'Sau khi phân tích toàn diện các bằng chứng thực nghiệm, cô ấy trình bày lập luận thuyết phục phân biệt rạch ròi giữa thổi phồng và thực tế.',
      nextDayTeaser: {
        vi: 'Ngày 2: Collocations điều phối dự án & bài nghe kiểm tra hiểu C1!',
        en: 'Day 2: Workplace initiative collocations plus a C1 listening comprehension check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'strategic-workplace-initiatives',
      title: {
        vi: 'Collocations triển khai sáng kiến & tối ưu nguồn lực',
        en: 'Strategic Workplace Initiatives & Execution',
      },
      subtitle: {
        vi: 'spearhead an initiative, allocate scarce resources, streamline operations, yield tangible results',
        en: 'Describe leadership execution cleanly in listening and speaking',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng thành thạo các cụm động–danh từ mô tả chiến lược thực thi trong doanh nghiệp.',
        en: 'Recognize and deploy executive execution collocations during team briefings.',
      },
      intro: {
        vi: 'Trong các cuộc họp lãnh đạo, người ta ít nói "lead a project" hay "give money to teams". Thay vào đó là "spearhead an initiative" và "allocate scarce resources". Hôm nay bạn luyện nghe và làm bài kiểm tra 3 câu.',
        en: 'Executive updates rely on crisp verb-noun pairings like "spearhead an initiative" and "yield tangible results." Today sharpens your ear for these collocations with a 3-item quiz.',
      },
      vocab: [
        {
          en: 'spearhead an initiative',
          ipa: '/ˈspɪr.hed ən ɪˈnɪʃ.ə.t̬ɪv/',
          vi: 'đứng mũi chịu sào, dẫn dắt một sáng kiến mới',
          example: 'Elena was tapped to spearhead an initiative aimed at reducing onboarding time by half.',
          exampleVi: 'Elena được chọn dẫn dắt sáng kiến nhằm cắt giảm một nửa thời gian hội nhập cho nhân sự mới.',
        },
        {
          en: 'allocate scarce resources',
          ipa: '/ˈæl.ə.keɪt skers ˈriː.sɔːr.sɪz/',
          vi: 'phân bổ các nguồn lực khan hiếm',
          example: 'Leadership must allocate scarce resources toward high-impact engineering priorities.',
          exampleVi: 'Ban lãnh đạo phải phân bổ nguồn lực khan hiếm cho các ưu tiên kỹ thuật tạo tác động lớn.',
        },
        {
          en: 'streamline operations',
          ipa: '/ˈstriːm.laɪn ˌɑː.pəˈreɪ.ʃənz/',
          vi: 'tinh gọn quy trình vận hành',
          example: 'Automating invoice approvals helped us streamline operations across four regional offices.',
          exampleVi: 'Tự động hóa khâu duyệt hóa đơn giúp chúng tôi tinh gọn vận hành tại bốn văn phòng khu vực.',
        },
        {
          en: 'yield tangible results',
          ipa: '/jiːld ˈtæn.dʒə.bəl rɪˈzʌlts/',
          vi: 'mang lại kết quả cụ thể, đo đếm được',
          example: 'Within two quarters, the revised workflow began to yield tangible results in customer retention.',
          exampleVi: 'Chỉ trong hai quý, quy trình cải tiến đã bắt đầu mang lại kết quả cụ thể về tỷ lệ giữ chân khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'When we [spearhead an initiative] to [streamline operations], we must [allocate scarce resources] wisely so the effort [yields tangible results].',
          vi: 'Khi ta [dẫn dắt sáng kiến] để [tinh gọn vận hành], cần [phân bổ nguồn lực khan hiếm] khôn ngoan để nỗ lực đó [mang lại kết quả cụ thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · tangible /ˈtæn.dʒə.bəl/',
          ipa: '/ˈæl.ə.keɪt · ˈtæn.dʒə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu AL trong "allocate" và TAN trong "tangible"; đọc rõ âm /dʒ/ ở giữa "tangible".',
            en: 'Stress AL in "allocate" and TAN in "tangible", keeping the /dʒ/ crisp in "tan-juh-bul".',
          },
          example: 'spearhead · allocate · streamline · tangible',
        },
      ],
      audioLines: [
        'Senior managers expect initiatives to move beyond vague ambition into measurable impact.',
        'Whoever is asked to spearhead an initiative must first streamline redundant operations.',
        'Because budgets are finite, teams have to allocate scarce resources to the highest-leverage tasks.',
        'Only disciplined execution will yield tangible results before the quarterly review.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ audio, hoàn thành 3 câu hỏi kiểm tra hiểu bài và thu âm câu mô tả một cải tiến trong công việc của bạn.',
          en: 'Listen closely, finish the 3-question quiz, and record one sentence describing an improvement you led.',
        },
      ],
      voicePromptEn: 'To spearhead an initiative that yields tangible results, we first need to streamline operations and allocate scarce resources.',
      voicePromptVi: 'Để dẫn dắt một sáng kiến mang lại kết quả cụ thể, trước hết ta cần tinh gọn vận hành và phân bổ hợp lý nguồn lực khan hiếm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Collocations xử lý rủi ro, khủng hoảng & giải quyết tận gốc!',
        en: 'Day 3: High-stakes collocations for risk mitigation and accountability!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn nhận định về thực thi chiến lược và chọn đáp án đúng nhất.',
          en: 'Listen to each statement on strategic execution and select the accurate answer.',
        },
        items: [
          {
            id: 'w367-d2-q1',
            audioText: 'Simply launching a pilot is not enough; someone must spearhead the initiative and clear bottlenecks.',
            question: {
              vi: 'Theo người nói, ngoài việc khởi động thử nghiệm, điều gì là cần thiết?',
              en: 'According to the speaker, what is needed beyond simply launching a pilot?',
            },
            options: [
              'Hiring an external marketing agency immediately',
              'Having a dedicated leader spearhead it and remove bottlenecks',
              'Increasing the annual budget by fifty percent',
              'Delaying the rollout until next fiscal year',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói nhấn mạnh cần có người dẫn dắt sáng kiến (spearhead the initiative) và gỡ bỏ các điểm nghẽn.',
              en: 'The speaker stresses having someone spearhead the initiative and clear bottlenecks.',
            },
          },
          {
            id: 'w367-d2-q2',
            audioText: 'When headcount is frozen, leaders have to allocate scarce resources rather than spreading talent too thin.',
            question: {
              vi: 'Khi việc tuyển mới bị đóng băng, lãnh đạo cần làm gì?',
              en: 'What should leaders do when headcount is frozen?',
            },
            options: [
              'Spread existing talent evenly across every minor task',
              'Allocate scarce resources selectively instead of diluting focus',
              'Pause all ongoing engineering projects',
              'Outsource core product design immediately',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khi nhân sự giới hạn, lãnh đạo cần phân bổ nguồn lực khan hiếm có chọn lọc thay vì dàn trải.',
              en: 'They must allocate scarce resources carefully rather than spreading talent too thin.',
            },
          },
          {
            id: 'w367-d2-q3',
            audioText: 'Unless automation streamlines operations, the software upgrade will fail to yield tangible results.',
            question: {
              vi: 'Điều kiện để bản nâng cấp phần mềm tạo ra kết quả cụ thể là gì?',
              en: 'What determines whether the software upgrade yields tangible results?',
            },
            options: [
              'Whether staff receive longer training manuals',
              'Whether automation actually streamlines operations',
              'Whether competitors adopt the same tool first',
              'Whether the license fee drops below budget',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Bản nâng cấp chỉ mang lại kết quả đo đếm được nếu tự động hóa thực sự giúp tinh gọn vận hành.',
              en: 'It yields tangible results only if automation genuinely streamlines operations.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'risk-accountability-root-cause',
      title: {
        vi: 'Collocations nhận diện rủi ro & quy trách nhiệm minh bạch',
        en: 'Risk Mitigation, Accountability & Root Causes',
      },
      subtitle: {
        vi: 'pose a formidable challenge, mitigate potential risks, assume full accountability, address the root cause',
        en: 'Discuss setbacks with authority instead of vague excuses',
      },
      goal: {
        vi: 'Diễn đạt vấn đề nghiêm trọng và giải pháp phòng ngừa một cách chững chạc, chuyên nghiệp ở cấp độ C1.',
        en: 'Frame major obstacles, risk controls, and ownership with executive maturity.',
      },
      intro: {
        vi: 'Khi sự cố xảy ra, cách dùng từ quyết định uy tín của bạn. Thay vì nói "stop bad things" hay "say sorry", người nói C1 chọn "mitigate potential risks" và "assume full accountability".',
        en: 'How you describe setbacks shapes your credibility. Today replaces casual phrasing with mature C1 collocations for risk management and ownership.',
      },
      vocab: [
        {
          en: 'pose a formidable challenge',
          ipa: '/poʊz ə ˈfɔːr.mɪ.də.bəl ˈtʃæl.ɪndʒ/',
          vi: 'đặt ra một thách thức đáng gờm, rất khó vượt qua',
          example: 'Cross-border tax compliance continues to pose a formidable challenge for small exporters.',
          exampleVi: 'Việc tuân thủ thuế xuyên biên giới vẫn đặt ra thách thức đáng gờm cho các nhà xuất khẩu nhỏ.',
        },
        {
          en: 'mitigate potential risks',
          ipa: '/ˈmɪt̬.ə.ɡeɪt pəˈten.ʃəl rɪsks/',
          vi: 'giảm thiểu các rủi ro tiềm ẩn',
          example: 'Diversifying suppliers helped the manufacturer mitigate potential risks from port delays.',
          exampleVi: 'Đa dạng hóa nhà cung cấp giúp hãng sản xuất giảm thiểu rủi ro tiềm ẩn từ việc tắc nghẽn cảng.',
        },
        {
          en: 'assume full accountability',
          ipa: '/əˈsuːm fʊl əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'nhận hoàn toàn trách nhiệm giải trình',
          example: 'After the service outage, the engineering director stepped forward to assume full accountability.',
          exampleVi: 'Sau sự cố gián đoạn dịch vụ, giám đốc kỹ thuật đã đứng ra nhận hoàn toàn trách nhiệm.',
        },
        {
          en: 'address the root cause',
          ipa: '/əˈdres ðə ruːt kɔːz/',
          vi: 'giải quyết tận gốc rễ vấn đề',
          example: 'Temporary patches merely mask symptoms; we must address the root cause of server latency.',
          exampleVi: 'Các bản vá tạm thời chỉ che lấp triệu chứng; ta phải giải quyết tận gốc nguyên nhân gây trễ máy chủ.',
        },
      ],
      patterns: [
        {
          en: 'Although shifting regulations [pose a formidable challenge], we [assume full accountability] and are acting to [mitigate potential risks] while [addressing the root cause].',
          vi: 'Dù quy định thay đổi [đặt ra thách thức lớn], chúng tôi [nhận hoàn toàn trách nhiệm] và đang hành động để [giảm thiểu rủi ro tiềm ẩn] đồng thời [xử lý tận gốc vấn đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'formidable /ˈfɔːr.mɪ.də.bəl/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈfɔːr.mɪ.də.bəl · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ, "formidable" thường nhấn âm đầu FOR-mi-də-bəl; "mitigate" nhấn MIT.',
            en: 'In standard US speech, stress the first syllable of "FOR-mi-da-ble" and "MIT-i-gate".',
          },
          example: 'formidable · mitigate · accountability',
        },
      ],
      audioLines: [
        'Supply-chain disruptions continue to pose a formidable challenge across global retail.',
        'Responsible teams do not wait for a crisis; they build safeguards to mitigate potential risks early.',
        'When errors slip through, credible leaders assume full accountability without shifting blame.',
        'Most importantly, post-incident reviews must address the root cause rather than surface symptoms.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói lại tình huống xử lý một sự cố thực tế bằng đủ 4 collocations hôm nay.',
          en: 'Shadow the 4 lines and record a brief post-incident statement using at least 3 of today’s collocations.',
        },
      ],
      voicePromptEn: 'Rather than blaming external factors, we assume full accountability, mitigate potential risks, and address the root cause.',
      voicePromptVi: 'Thay vì đổ lỗi cho yếu tố bên ngoài, chúng tôi nhận hoàn toàn trách nhiệm, giảm thiểu rủi ro tiềm ẩn và giải quyết tận gốc vấn đề.',
      nextDayTeaser: {
        vi: 'Ngày 4: Collocations tạo đồng thuận và cân bằng lợi ích trong tổ chức!',
        en: 'Day 4: Executive alignment, consensus-building, and balancing trade-offs!',
      },
    },
    {
      dayNumber: 4,
      slug: 'persuasion-executive-alignment',
      title: {
        vi: 'Collocations thuyết phục, đồng thuận & cân bằng lợi ích',
        en: 'Persuasion, Alignment & Striking a Balance',
      },
      subtitle: {
        vi: 'garner widespread support, reach a unanimous consensus, bridge a widening gap, strike a delicate balance',
        en: 'Articulate stakeholder alignment with nuance and diplomacy',
      },
      goal: {
        vi: 'Diễn đạt quá trình vận động ủng hộ, thu hẹp bất đồng và giữ thế cân bằng chiến lược một cách tự nhiên.',
        en: 'Describe coalition-building and balanced compromises using polished C1 collocations.',
      },
      intro: {
        vi: 'Trong tổ chức lớn, ý tưởng hay chưa đủ—bạn cần thu hút sự ủng hộ và tạo đồng thuận. Hôm nay bạn học 4 cụm từ kết hợp đắt giá về nghệ thuật liên kết các bên liên quan.',
        en: 'Great ideas still stall without stakeholder alignment. Today equips you with four classic C1 collocations for building support and balancing competing priorities.',
      },
      vocab: [
        {
          en: 'garner widespread support',
          ipa: '/ˈɡɑːr.nɚ ˈwaɪd.spred səˈpɔːrt/',
          vi: 'thu hút được sự ủng hộ rộng rãi',
          example: 'Her transparent roadmap quickly garnered widespread support among skeptical department heads.',
          exampleVi: 'Lộ trình minh bạch của cô ấy nhanh chóng thu hút sự ủng hộ rộng rãi từ các trưởng phòng vốn còn hoài nghi.',
        },
        {
          en: 'reach a unanimous consensus',
          ipa: '/riːtʃ ə juːˈnæn.ə.məs kənˈsen.səs/',
          vi: 'đạt được sự đồng thuận tuyệt đối (nhất trí hoàn toàn)',
          example: 'After three hours of debate, the committee finally reached a unanimous consensus on safety standards.',
          exampleVi: 'Sau ba giờ tranh luận, ủy ban cuối cùng cũng đạt được đồng thuận tuyệt đối về tiêu chuẩn an toàn.',
        },
        {
          en: 'bridge a widening gap',
          ipa: '/brɪdʒ ə ˈwaɪd.nɪŋ ɡæp/',
          vi: 'thu hẹp khoảng cách ngày càng nới rộng',
          example: 'Mentorship stipends were introduced to bridge a widening gap between junior and senior engineers.',
          exampleVi: 'Chính sách hỗ trợ cố vấn được đưa ra nhằm thu hẹp khoảng cách ngày càng rộng giữa kỹ sư mới và kỳ cựu.',
        },
        {
          en: 'strike a delicate balance',
          ipa: '/straɪk ə ˈdel.ə.kət ˈbæl.əns/',
          vi: 'đạt được sự cân bằng mong manh/khéo léo giữa hai thái cực',
          example: 'Product teams must strike a delicate balance between rapid shipping and airtight reliability.',
          exampleVi: 'Đội sản phẩm phải giữ sự cân bằng khéo léo giữa tốc độ ra mắt nhanh và độ tin cậy tuyệt đối.',
        },
      ],
      patterns: [
        {
          en: 'To [garner widespread support] and [bridge the widening gap], our proposal aims to [strike a delicate balance] between growth and governance.',
          vi: 'Để [thu hút sự ủng hộ rộng rãi] và [thu hẹp khoảng cách], đề xuất của chúng tôi hướng tới [cân bằng khéo léo] giữa tăng trưởng và quản trị.',
        },
      ],
      pronunciation: [
        {
          sound: 'unanimous /juːˈnæn.ə.məs/ · consensus /kənˈsen.səs/',
          ipa: '/juːˈnæn.ə.məs · kənˈsen.səs/',
          tip: {
            vi: '"Unanimous" bắt đầu bằng âm /juː/ (yoo-NAN-uh-mus), nên dùng mạo từ "a" chứ không phải "an".',
            en: '"Unanimous" starts with a /j/ consonant glide (yoo-NAN-uh-mus), so always say "a unanimous", never "an".',
          },
          example: 'garner · unanimous · consensus · delicate',
        },
      ],
      audioLines: [
        'Bold reforms rarely succeed unless they garner widespread support from frontline teams.',
        'When priorities clash, skilled mediators help leaders bridge a widening gap in expectations.',
        'Even without full agreement early on, open dialogue can help a board reach a unanimous consensus.',
        'Above all, lasting strategy requires us to strike a delicate balance between speed and quality.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, lưu ý cách phát âm "a unanimous" và ghi âm 1 câu nói về sự cân bằng giữa hai mục tiêu đối lập.',
          en: 'Listen, practice "a unanimous consensus", and record one sentence about balancing two competing priorities.',
        },
      ],
      voicePromptEn: 'To garner widespread support, we must strike a delicate balance between rapid innovation and strict security.',
      voicePromptVi: 'Để thu hút sự ủng hộ rộng rãi, chúng ta phải cân bằng khéo léo giữa đổi mới nhanh và bảo mật nghiêm ngặt.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp bài nói 1 phút với chuỗi collocations học thuật sắc bén!',
        en: 'Day 5: 1-minute C1 talk synthesizing precision collocations!',
      },
    },
    {
      dayNumber: 5,
      slug: 'collocational-precision-synthesis',
      title: {
        vi: 'Tổng hợp: Lập luận C1 bằng chuỗi Collocations liền mạch',
        en: 'Synthesis: Speaking with Collocational Precision',
      },
      subtitle: {
        vi: 'pivotal role, sound judgment, substantiate a claim, far-reaching implications',
        en: 'Deliver a cohesive 1-minute executive commentary',
      },
      goal: {
        vi: 'Kết nối mạch lạc các cụm từ học thuật và công sở đã học thành bài phát biểu dài 1 phút tự nhiên.',
        en: 'Weave Week 367 collocations into a cohesive 1-minute executive perspective.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép nối các mảnh ghép từ Ngày 1–4 cùng bốn cụm từ đúc kết mới để nói một đoạn phân tích chuẩn mực không vấp váp.',
        en: 'Today brings Days 1–4 together with four capstone collocations so you can deliver a fluent, authoritative 1-minute commentary.',
      },
      vocab: [
        {
          en: 'pivotal role',
          ipa: '/ˈpɪv.ə.t̬əl roʊl/',
          vi: 'vai trò then chốt, mang tính bước ngoặt',
          example: 'Transparent communication plays a pivotal role in sustaining morale during restructuring.',
          exampleVi: 'Giao tiếp minh bạch đóng vai trò then chốt trong việc giữ vững tinh thần khi tái cấu trúc.',
        },
        {
          en: 'sound judgment',
          ipa: '/saʊnd ˈdʒʌdʒ.mənt/',
          vi: 'phán đoán sáng suốt, chín chắn',
          example: 'Automated dashboards inform decisions, yet they never replace sound human judgment.',
          exampleVi: 'Bảng dữ liệu tự động hỗ trợ quyết định, nhưng không bao giờ thay thế được phán đoán sáng suốt của con người.',
        },
        {
          en: 'substantiate a claim',
          ipa: '/səbˈstæn.ʃi.eɪt ə kleɪm/',
          vi: 'chứng minh, củng cố luận điểm bằng bằng chứng xác thực',
          example: 'Consultants are expected to substantiate every claim with audited figures.',
          exampleVi: 'Các chuyên gia tư vấn được kỳ vọng phải chứng minh mọi nhận định bằng số liệu đã kiểm toán.',
        },
        {
          en: 'far-reaching implications',
          ipa: '/ˌfɑːrˈriː.tʃɪŋ ˌɪm.pləˈkeɪ.ʃənz/',
          vi: 'những hệ quả sâu rộng, lâu dài',
          example: 'Delaying infrastructure upgrades carries far-reaching implications for regional competitiveness.',
          exampleVi: 'Trì hoãn nâng cấp hạ tầng mang lại những hệ quả sâu rộng cho năng lực cạnh tranh khu vực.',
        },
      ],
      patterns: [
        {
          en: 'Data plays a [pivotal role] when we [substantiate a claim], yet [sound judgment] helps us weigh [far-reaching implications].',
          vi: 'Dữ liệu đóng [vai trò then chốt] khi ta [chứng minh luận điểm], nhưng [phán đoán sáng suốt] giúp ta cân nhắc [những hệ quả sâu rộng].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · pivotal /ˈpɪv.ə.t̬əl/',
          ipa: '/səbˈstæn.ʃi.eɪt · ˈpɪv.ə.t̬əl/',
          tip: {
            vi: 'Nhấn âm 2 STAN trong "substantiate" và bật rõ cụm /ʃi.eɪt/: sub-STAN-shee-ayt.',
            en: 'Stress STAN in "substantiate" and enunciate the ending cleanly: sub-STAN-shee-ayt.',
          },
          example: 'pivotal · substantiate · implications',
        },
      ],
      audioLines: [
        'Executive communication plays a pivotal role whenever an organization faces uncertainty.',
        'Instead of relying on intuition alone, leaders substantiate every claim with empirical evidence.',
        'At the same time, sound judgment requires balancing immediate targets against far-reaching implications.',
        'When we mitigate risks early and strike a delicate balance, teams can yield tangible results.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài mẫu, nhại theo đúng nhịp ngắt nghỉ rồi tự nói lại trong 1 phút không nhìn màn hình.',
          en: 'Shadow the 4-line model, then deliver a 1-minute unscripted talk covering evidence, risk, and judgment.',
        },
      ],
      voicePromptEn: 'Empirical evidence helps substantiate a claim, while sound judgment anticipates its far-reaching implications.',
      voicePromptVi: 'Bằng chứng thực nghiệm giúp củng cố luận điểm, còn phán đoán sáng suốt giúp lường trước những hệ quả sâu rộng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ Collocations dưới áp lực thời gian!',
        en: 'Day 6: 8-second Speed Drill deploying C1 collocations on demand!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week367-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Collocations học thuật & Công sở',
        en: 'Speed Drill: Precision Collocations Under Pressure',
      },
      subtitle: {
        vi: 'mounting pressure, pressing concern, viable alternative, foreseeable future',
        en: 'Upgrade vague B2 phrases into crisp C1 collocations in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ thay thế cụm từ đơn giản bằng collocation C1 chuẩn xác trong vòng 8 giây.',
        en: 'Convert informal ideas into precise C1 collocations within 8 seconds.',
      },
      intro: {
        vi: 'Hôm nay là bài luyện tốc độ 8 giây! Khi gặp áp lực trả lời nhanh trong phỏng vấn hoặc họp giao ban, não cần bật ngay những cụm từ đúc sẵn như "viable alternative" hay "mounting pressure".',
        en: 'In live Q&A, you do not have time to assemble words piece by piece. Drill four versatile collocations and fire back polished C1 answers in 8 seconds.',
      },
      vocab: [
        {
          en: 'mounting pressure',
          ipa: '/ˈmaʊn.t̬ɪŋ ˈpreʃ.ɚ/',
          vi: 'áp lực ngày càng gia tăng',
          example: 'Hospitals face mounting pressure to cut wait times without sacrificing care.',
          exampleVi: 'Các bệnh viện đối mặt với áp lực ngày càng tăng trong việc giảm thời gian chờ mà không giảm chất lượng chăm sóc.',
        },
        {
          en: 'pressing concern',
          ipa: '/ˈpres.ɪŋ kənˈsɜːrn/',
          vi: 'mối bận tâm cấp bách hàng đầu',
          example: 'Energy affordability remains the most pressing concern for small manufacturers.',
          exampleVi: 'Chi phí năng lượng hợp lý vẫn là mối bận tâm cấp bách nhất của các xưởng sản xuất nhỏ.',
        },
        {
          en: 'viable alternative',
          ipa: '/ˈvaɪ.ə.bəl ɔːlˈtɜːr.nə.t̬ɪv/',
          vi: 'phương án thay thế khả thi',
          example: 'Unless we propose a viable alternative, the committee will retain the legacy system.',
          exampleVi: 'Trừ phi ta đề xuất phương án thay thế khả thi, hội đồng sẽ giữ nguyên hệ thống cũ.',
        },
        {
          en: 'for the foreseeable future',
          ipa: '/fɔːr ðə fɔːrˈsiː.ə.bəl ˈfjuː.tʃɚ/',
          vi: 'trong tương lai gần có thể dự liệu được',
          example: 'Hybrid staffing models are likely to remain standard for the foreseeable future.',
          exampleVi: 'Mô hình làm việc kết hợp nhiều khả năng vẫn là tiêu chuẩn trong tương lai gần có thể dự liệu.',
        },
      ],
      patterns: [
        {
          en: 'Under [mounting pressure], our most [pressing concern] is finding a [viable alternative] sustainable for the [foreseeable future].',
          vi: 'Trước [áp lực ngày càng tăng], [mối lo cấp bách] nhất của ta là tìm [phương án thay thế khả thi] bền vững cho [tương lai gần].',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/ · foreseeable /fɔːrˈsiː.ə.bəl/',
          ipa: '/ˈvaɪ.ə.bəl · fɔːrˈsiː.ə.bəl/',
          tip: {
            vi: 'Đọc đủ 3 âm tiết cho "viable" (VY-uh-bul), tránh nuốt mất âm giữa /ə/.',
            en: 'Give "viable" three clean beats: VY-uh-bul, without compressing the middle schwa.',
          },
          example: 'mounting · pressing · viable · foreseeable',
        },
      ],
      audioLines: [
        'Under mounting pressure from shareholders, executives prioritized cost transparency.',
        'Before rejecting an imperfect plan, always present a viable alternative.',
        'Retention has emerged as our most pressing concern across regional offices.',
        'Strict budget discipline will stay in place for the foreseeable future.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill trong giới hạn 8 giây/câu và thu âm câu trả lời mượt nhất.',
          en: 'Complete all 3 Speed Drill prompts within the 8-second window and record your smoothest run.',
        },
      ],
      voicePromptEn: 'Given our pressing concern over costs, we need a viable alternative that works for the foreseeable future.',
      voicePromptVi: 'Trước mối bận tâm cấp bách về chi phí, ta cần một phương án thay thế khả thi cho tương lai gần.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp điều hành cấp cao—Bảo vệ đề xuất bằng collocations C1!',
        en: 'Day 7: Role-play an executive briefing defending a bold proposal!',
      },
      speedDrill: [
        {
          id: 'w367-sd1',
          promptEn: 'Your boss says "Just tell me why this plan has so many problems right now." Respond with C1 precision.',
          promptVi: 'Sếp hỏi thẳng: "Nói nhanh xem tại sao kế hoạch này đang gặp nhiều rắc rối thế?" Hãy nâng tầm câu trả lời lên C1.',
          sampleAnswerEn: 'Under mounting pressure to launch fast, we overlooked a pressing concern that demands we address the root cause.',
          sampleAnswerVi: 'Trước áp lực ra mắt nhanh ngày càng lớn, ta đã bỏ sót một mối lo cấp bách đòi hỏi phải xử lý tận gốc.',
          targetSeconds: 8,
        },
        {
          id: 'w367-sd2',
          promptEn: 'A colleague rejects your budget cut without suggesting anything else. Push back constructively.',
          promptVi: 'Đồng nghiệp bác bỏ đề xuất cắt ngân sách của bạn nhưng không đưa giải pháp khác. Phản hồi mang tính xây dựng.',
          sampleAnswerEn: 'If this budget poses a formidable challenge, let us substantiate a claim and identify a viable alternative together.',
          sampleAnswerVi: 'Nếu ngân sách này đặt ra thách thức lớn, hãy cùng chứng minh bằng số liệu và tìm phương án thay thế khả thi.',
          targetSeconds: 8,
        },
        {
          id: 'w367-sd3',
          promptEn: 'How long will remote onboarding stay in place, and why? Answer concisely.',
          promptVi: 'Quy trình hội nhập từ xa sẽ duy trì bao lâu và vì sao? Trả lời súc tích.',
          sampleAnswerEn: 'It will remain standard for the foreseeable future because it streamlines operations and yields tangible results.',
          sampleAnswerVi: 'Nó sẽ duy trì trong tương lai gần vì giúp tinh gọn vận hành và mang lại kết quả đo đếm được.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week367-executive-briefing-roleplay',
      title: {
        vi: 'Nhập vai: Họp điều hành quý & Bảo vệ đề xuất chiến lược',
        en: 'Role-Play: Quarterly Leadership Briefing',
      },
      subtitle: {
        vi: 'bold departure, decisive action, calculated risk, unwavering commitment',
        en: '6-turn boardroom dialogue with VP Marcus',
      },
      goal: {
        vi: 'Vận dụng tổng hợp bộ collocations Tuần 367 để thuyết phục Phó chủ tịch Marcus phê duyệt sáng kiến mới.',
        en: 'Synthesize Week 367 collocations to win executive approval in a 6-turn briefing.',
      },
      intro: {
        vi: 'Trong buổi họp điều hành cuối tuần, Phó chủ tịch Marcus yêu cầu bạn chứng minh vì sao nên đầu tư vào dự án tái cấu trúc chuỗi cung ứng. Hãy giữ phong thái tự tin và ngôn ngữ chuẩn xác!',
        en: 'VP Marcus is grilling your team on a major supply-chain shift. Use Week 367 collocations to justify the calculated risk and secure unanimous consensus.',
      },
      vocab: [
        {
          en: 'bold departure',
          ipa: '/boʊld dɪˈpɑːr.tʃɚ/',
          vi: 'bước chuyển mình táo bạo (khác hẳn lối mòn cũ)',
          example: 'Moving to regional micro-warehouses marks a bold departure from our decade-old model.',
          exampleVi: 'Chuyển sang các kho nhỏ theo vùng đánh dấu bước chuyển mình táo bạo khỏi mô hình suốt thập kỷ qua.',
        },
        {
          en: 'decisive action',
          ipa: '/dɪˈsaɪ.sɪv ˈæk.ʃən/',
          vi: 'hành động dứt khoát, quyết đoán',
          example: 'Escalating delivery delays call for decisive action rather than incremental tweaks.',
          exampleVi: 'Tình trạng giao hàng chậm leo thang đòi hỏi hành động dứt khoát thay vì chỉnh sửa nhỏ giọt.',
        },
        {
          en: 'calculated risk',
          ipa: '/ˈkæl.kjə.leɪ.t̬ɪd rɪsk/',
          vi: 'rủi ro đã được tính toán kỹ lưỡng',
          example: 'Piloting the workflow in two cities first is a calculated risk with bounded downside.',
          exampleVi: 'Thử nghiệm quy trình mới ở hai thành phố trước là một rủi ro có tính toán với thiệt hại được kiểm soát.',
        },
        {
          en: 'unwavering commitment',
          ipa: '/ʌnˈweɪ.vɚ.ɪŋ kəˈmɪt.mənt/',
          vi: 'cam kết kiên định, không lay chuyển',
          example: 'The leadership team affirmed its unwavering commitment to transparent reporting.',
          exampleVi: 'Đội ngũ lãnh đạo khẳng định cam kết kiên định đối với báo cáo minh bạch.',
        },
      ],
      patterns: [
        {
          en: 'While this marks a [bold departure], taking [decisive action] represents a [calculated risk] backed by our [unwavering commitment] to measurable outcomes.',
          vi: 'Dù đây là [bước chuyển mình táo bạo], việc [hành động dứt khoát] là một [rủi ro có tính toán] được hậu thuẫn bởi [cam kết kiên định] về kết quả.',
        },
      ],
      pronunciation: [
        {
          sound: 'decisive /dɪˈsaɪ.sɪv/ · calculated /ˈkæl.kjə.leɪ.t̬ɪd/',
          ipa: '/dɪˈsaɪ.sɪv · ˈkæl.kjə.leɪ.t̬ɪd/',
          tip: {
            vi: 'Phân biệt âm /s/ và /z/ trong "decisive" (di-SY-siv) và giữ nhịp 4 âm tiết nhẹ cho "cal-kyuh-lay-tid".',
            en: 'Keep both /s/ sounds crisp in "de-CI-sive" and give "cal-cu-la-ted" smooth rhythm.',
          },
          example: 'bold departure · decisive action · calculated risk',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Your proposal looks like a bold departure from how we have managed logistics for ten years.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It is, Marcus, because mounting pressure on delivery times now requires decisive action.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Still, several directors worry that restructuring mid-quarter could disrupt key accounts.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is a fair concern, which is why our exhaustive analysis framed this as a calculated risk.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'How will you reassure skeptical partners if unexpected bottlenecks show up early on?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We will mitigate potential risks via a two-city pilot and demonstrate unwavering commitment to weekly audits.',
        },
      ],
      missionSteps: [
        {
          vi: 'Thực hành đủ 6 lượt nhập vai cùng Phó chủ tịch Marcus và tự đánh giá độ tự nhiên khi dùng collocations.',
          en: 'Complete the 6-turn executive briefing with VP Marcus and review your collocation accuracy.',
        },
      ],
      voicePromptEn: 'This bold departure is a calculated risk backed by empirical evidence and our unwavering commitment to results.',
      voicePromptVi: 'Bước chuyển mình táo bạo này là một rủi ro có tính toán dựa trên bằng chứng thực nghiệm và cam kết kiên định với kết quả.',
      nextDayTeaser: {
        vi: 'Tuần 368: Collocations kinh tế, chính sách công & công nghệ (Phần 2)!',
        en: 'Week 368: High-Precision Collocations in Policy, Economics & Tech (Part 2)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp ban điều hành với Phó chủ tịch Marcus: bạn trình bày và bảo vệ kế hoạch tái cấu trúc vận hành.',
          en: 'Quarterly executive briefing with VP Marcus: defend an operational overhaul using C1 collocations.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Giám đốc vận hành (Operations Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us jump straight in. Moving away from central warehousing feels like a bold departure—why take that leap now?',
            vi: 'Đi thẳng vào vấn đề nhé. Bỏ mô hình kho trung tâm nghe như một bước chuyển táo bạo—tại sao lại làm lúc này?',
          },
          {
            speaker: 'learner',
            en: 'Mounting pressure on shipping costs has become our most pressing concern, so incremental fixes can no longer yield tangible results.',
            vi: 'Áp lực chi phí vận chuyển tăng cao đã thành mối lo cấp bách nhất, nên sửa nhỏ giọt không còn mang lại kết quả cụ thể.',
            hint: {
              vi: 'Dùng "mounting pressure", "pressing concern", "yield tangible results".',
              en: 'Use "mounting pressure", "pressing concern", and "yield tangible results".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough, yet finance fears we will stretch budgets too thin without solid data backing the shift.',
            vi: 'Cũng có lý, nhưng bên tài chính lo ta dàn trải ngân sách mà thiếu dữ liệu chắc chắn hậu thuẫn.',
          },
          {
            speaker: 'learner',
            en: 'We conducted an exhaustive analysis of empirical evidence to substantiate our claim and allocate scarce resources strictly to high-volume hubs.',
            vi: 'Chúng tôi đã phân tích toàn diện bằng chứng thực nghiệm để chứng minh luận điểm và phân bổ nguồn lực khan hiếm đúng vào các trung tâm lớn.',
            hint: {
              vi: 'Dùng "exhaustive analysis", "empirical evidence", "substantiate", "allocate scarce resources".',
              en: 'Use "exhaustive analysis", "empirical evidence", "substantiate", and "allocate scarce resources".',
            },
          },
          {
            speaker: 'partner',
            en: 'That reassures finance. What if regional partners push back during the transition month?',
            vi: 'Điều đó giúp tài chính yên tâm rồi. Thế nếu đối tác khu vực phản đối trong tháng chuyển giao thì sao?',
          },
          {
            speaker: 'learner',
            en: 'By piloting two hubs as a calculated risk, we will mitigate potential risks, strike a delicate balance, and garner widespread support.',
            vi: 'Bằng cách thí điểm hai điểm như một rủi ro có tính toán, ta sẽ giảm thiểu rủi ro tiềm ẩn, cân bằng khéo léo và thu hút sự ủng hộ rộng rãi.',
            hint: {
              vi: 'Dùng "calculated risk", "mitigate potential risks", "strike a delicate balance", "garner widespread support".',
              en: 'Use "calculated risk", "mitigate potential risks", "strike a delicate balance", and "garner widespread support".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w367-c1',
          label: { vi: 'Độ chuẩn xác của Collocations', en: 'Collocational Accuracy' },
          description: { vi: 'Kết hợp đúng cặp động–danh từ và tính–danh từ C1 thay vì ghép từ theo kiểu dịch từng chữ.', en: 'Used natural C1 verb-noun and adjective-noun pairings accurately.' },
          maxPoints: 5,
        },
        {
          id: 'w367-c2',
          label: { vi: 'Lập luận có bằng chứng & quản trị rủi ro', en: 'Evidence & Risk Framing' },
          description: { vi: 'Biết chứng minh luận điểm bằng dữ liệu và trình bày giải pháp kiểm soát rủi ro thuyết phục.', en: 'Substantiated claims with evidence and framed risk controls clearly.' },
          maxPoints: 5,
        },
        {
          id: 'w367-c3',
          label: { vi: 'Phát âm & phong thái điều hành', en: 'Pronunciation & Executive Poise' },
          description: { vi: 'Nhấn đúng trọng âm các từ dài (exhaustive, unanimous, substantiate) với giọng điệu tự tin.', en: 'Maintained crisp word stress and calm executive cadence.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_368 = buildWeekLessons({
  weekNumber: 368,
  level: 'Level B2→C1',
  weekTitleVi: 'Collocations kinh tế, chính sách & công nghệ (Phần 2)',
  weekTitleEn: 'Policy, Tech & Business Collocations (Part 2)',
  days: [
    {
      dayNumber: 1,
      slug: 'macroeconomics-market-dynamics',
      title: {
        vi: 'Collocations kinh tế vĩ mô & biến động thị trường',
        en: 'Macroeconomics & Market Dynamics',
      },
      subtitle: {
        vi: 'curb runaway inflation, spur sustainable growth, weather economic volatility, erode purchasing power',
        en: 'Analyze monetary trends and market resilience like an economist',
      },
      goal: {
        vi: 'Bình luận chính xác về lạm phát, sức mua và tăng trưởng bền vững bằng ngôn ngữ kinh tế chuẩn C1.',
        en: 'Comment fluently on inflation, growth, and market shocks using precise economic collocations.',
      },
      intro: {
        vi: 'Khi đọc báo cáo tài chính hay nghe bản tin kinh tế quốc tế, bạn sẽ liên tục bắt gặp những động từ sắc bén đi cùng danh từ kinh tế: "curb inflation", "spur growth", "erode purchasing power". Tuần 368 mở đầu với bộ từ vựng này.',
        en: 'Financial journalism and boardroom commentary depend on vivid economic collocations. Today builds your fluency with four core macroeconomic partnerships.',
      },
      vocab: [
        {
          en: 'curb runaway inflation',
          ipa: '/kɜːrb ˈrʌn.ə.weɪ ɪnˈfleɪ.ʃən/',
          vi: 'kiềm chế lạm phát phi mã (mất kiểm soát)',
          example: 'Central banks raised benchmark interest rates aggressively to curb runaway inflation.',
          exampleVi: 'Các ngân hàng trung ương đã mạnh tay nâng lãi suất cơ bản để kiềm chế lạm phát phi mã.',
        },
        {
          en: 'spur sustainable growth',
          ipa: '/spɜːr səˈsteɪ.nə.bəl ɡroʊθ/',
          vi: 'thúc đẩy tăng trưởng bền vững',
          example: 'Targeted infrastructure investment can spur sustainable growth across neglected rural corridors.',
          exampleVi: 'Đầu tư hạ tầng có trọng điểm có thể thúc đẩy tăng trưởng bền vững tại các vùng nông thôn ít được chú ý.',
        },
        {
          en: 'weather economic volatility',
          ipa: '/ˈweð.ɚ ˌiː.kəˈnɑː.mɪk ˌvɑː.ləˈtɪl.ə.t̬i/',
          vi: 'vượt qua, trụ vững trước biến động kinh tế',
          example: 'Companies holding healthy cash reserves are better positioned to weather economic volatility.',
          exampleVi: 'Những doanh nghiệp có dự trữ tiền mặt lành mạnh có vị thế tốt hơn để trụ vững trước biến động kinh tế.',
        },
        {
          en: 'erode purchasing power',
          ipa: '/ɪˈroʊd ˈpɜːr.tʃə.sɪŋ ˈpaʊ.ɚ/',
          vi: 'xói mòn sức mua của người tiêu dùng',
          example: 'Persistent food-price hikes steadily erode purchasing power among fixed-income households.',
          exampleVi: 'Giá lương thực tăng kéo dài đang dần xói mòn sức mua của các hộ gia đình có thu nhập cố định.',
        },
      ],
      patterns: [
        {
          en: 'Policymakers must [curb runaway inflation] before it [erodes purchasing power], while still investing to [spur sustainable growth] and help firms [weather economic volatility].',
          vi: 'Các nhà hoạch định cần [kiềm chế lạm phát phi mã] trước khi nó [xói mòn sức mua], đồng thời vẫn đầu tư để [thúc đẩy tăng trưởng bền vững] và giúp doanh nghiệp [trụ vững trước biến động].',
        },
      ],
      pronunciation: [
        {
          sound: 'volatility /ˌvɑː.ləˈtɪl.ə.t̬i/ · erode /ɪˈroʊd/',
          ipa: '/ˌvɑː.ləˈtɪl.ə.t̬i · ɪˈroʊd/',
          tip: {
            vi: 'Nhấn âm 3 TIL trong "volatility" (vah-luh-TIL-uh-tee) và âm 2 RODE trong "erode".',
            en: 'Stress TIL in "vo-la-TIL-i-ty" and RODE in "e-RODE".',
          },
          example: 'inflation · volatility · erode · sustainable',
        },
      ],
      audioLines: [
        'Rising living costs quickly erode purchasing power if wage adjustments lag behind.',
        'Monetary tightening is often used to curb runaway inflation before expectations unanchor.',
        'At the same time, clean-energy subsidies can spur sustainable growth over the next decade.',
        'Diversified revenue streams allow resilient firms to weather economic volatility calmly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm của "volatility" và nói 1 nhận định về tác động của lạm phát tới chi tiêu.',
          en: 'Listen to the 4 lines, practice "volatility", and record one observation on inflation and consumer spending.',
        },
      ],
      voicePromptEn: 'Sound fiscal policy helps curb runaway inflation so rising prices do not erode purchasing power.',
      voicePromptVi: 'Chính sách tài khóa lành mạnh giúp kiềm chế lạm phát phi mã để giá cả tăng không làm xói mòn sức mua.',
      nextDayTeaser: {
        vi: 'Ngày 2: Collocations chính sách công, luật lệ & bài nghe trắc nghiệm C1!',
        en: 'Day 2: Public policy and regulation collocations with a 3-item listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'public-policy-regulatory-design',
      title: {
        vi: 'Collocations chính sách công & thiết kế khung pháp lý',
        en: 'Public Policy & Regulatory Design',
      },
      subtitle: {
        vi: 'enforce stringent regulations, levy a targeted tax, close a regulatory loophole, enact sweeping reforms',
        en: 'Understand legislative debates and compliance news accurately',
      },
      goal: {
        vi: 'Nghe hiểu và diễn đạt các biện pháp quản lý nhà nước, thuế khóa và cải cách thể chế ở mức độ C1.',
        en: 'Comprehend and articulate regulatory actions and policy reforms at C1 level.',
      },
      intro: {
        vi: 'Tin tức về chính sách công thường có mật độ collocation rất cao: "enforce stringent regulations", "close a loophole" hay "enact sweeping reforms". Hôm nay bạn luyện nghe sâu chủ đề này kèm 3 câu hỏi kiểm tra.',
        en: 'Policy commentary packs dense precision into every verb. Today trains you to decode and use four indispensable regulatory collocations.',
      },
      vocab: [
        {
          en: 'enforce stringent regulations',
          ipa: '/ɪnˈfɔːrs ˈstrɪn.dʒənt ˌreɡ.jəˈleɪ.ʃənz/',
          vi: 'thực thi các quy định nghiêm ngặt',
          example: 'Aviation authorities enforce stringent regulations on pilot rest intervals.',
          exampleVi: 'Cơ quan hàng không thực thi các quy định nghiêm ngặt về thời gian nghỉ ngơi của phi công.',
        },
        {
          en: 'levy a targeted tax',
          ipa: '/ˈlev.i ə ˈtɑːr.ɡɪ.t̬ɪd tæks/',
          vi: 'áp đặt sắc thuế có trọng tâm (nhắm vào một nhóm/hoạt động cụ thể)',
          example: 'Several municipalities plan to levy a targeted tax on vacant luxury apartments.',
          exampleVi: 'Nhiều chính quyền đô thị dự kiến áp thuế có trọng tâm lên các căn hộ cao cấp bỏ trống.',
        },
        {
          en: 'close a regulatory loophole',
          ipa: '/kloʊz ə ˈreɡ.jə.lə.tɔːr.i ˈluːp.hoʊl/',
          vi: 'bịt lỗ hổng pháp lý / kẽ hở quy định',
          example: 'Lawmakers amended the statute to close a regulatory loophole exploited by shell companies.',
          exampleVi: 'Các nhà lập pháp đã sửa luật nhằm bịt lỗ hổng quy định bị các công ty bình phong lợi dụng.',
        },
        {
          en: 'enact sweeping reforms',
          ipa: '/ɪˈnækt ˈswiː.pɪŋ rɪˈfɔːrmz/',
          vi: 'ban hành các cải cách sâu rộng',
          example: 'Following the banking inquiry, parliament voted to enact sweeping reforms in capital oversight.',
          exampleVi: 'Sau cuộc điều tra ngân hàng, quốc hội đã bỏ phiếu thông qua các cải cách sâu rộng về giám sát vốn.',
        },
      ],
      patterns: [
        {
          en: 'Rather than [enacting sweeping reforms] overnight, agencies first moved to [close a regulatory loophole] and [enforce stringent regulations].',
          vi: 'Thay vì [ban hành cải cách toàn diện] chỉ sau một đêm, các cơ quan trước tiên đã [bịt lỗ hổng pháp lý] và [thực thi quy định nghiêm ngặt].',
        },
      ],
      pronunciation: [
        {
          sound: 'stringent /ˈstrɪn.dʒənt/ · loophole /ˈluːp.hoʊl/',
          ipa: '/ˈstrɪn.dʒənt · ˈluːp.hoʊl/',
          tip: {
            vi: 'Đọc "stringent" với âm /dʒ/ mềm ở giữa (STRIN-jənt) chứ không phải âm /g/ cứng.',
            en: 'Pronounce the "g" in "stringent" as soft /dʒ/ (STRIN-jent), not hard /ɡ/.',
          },
          example: 'stringent · levy · loophole · enact',
        },
      ],
      audioLines: [
        'Writing ambitious legislation matters little unless agencies enforce stringent regulations consistently.',
        'When firms exploit technical exceptions, legislators step in to close a regulatory loophole.',
        'City planners may also levy a targeted tax to discourage wasteful speculation.',
        'In rare moments of broad consensus, governments can enact sweeping reforms across an entire sector.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu trắc nghiệm nghe hiểu và thu âm 1 câu nhận xét về quy định trong ngành bạn quan tâm.',
          en: 'Listen, complete the 3-item quiz, and record one sentence on regulation in an industry you follow.',
        },
      ],
      voicePromptEn: 'Governments must close regulatory loopholes and enforce stringent regulations before enacting sweeping reforms.',
      voicePromptVi: 'Chính phủ cần bịt các lỗ hổng pháp lý và thực thi quy định nghiêm ngặt trước khi ban hành các cải cách sâu rộng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Collocations đột phá công nghệ, hạ tầng số & an ninh mạng!',
        en: 'Day 3: Tech disruption, scalable infrastructure, and cyber resilience!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn bình luận chính sách công và chọn đáp án đúng.',
          en: 'Listen to each policy excerpt and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w368-d2-q1',
            audioText: 'Even strict rules fail if inspectors lack the authority to enforce stringent regulations on the ground.',
            question: {
              vi: 'Theo đoạn nghe, vì sao các quy tắc chặt chẽ vẫn có thể thất bại?',
              en: 'Why can strict rules still fail according to the speaker?',
            },
            options: [
              'Because consumers dislike reading long legal forms',
              'Because inspectors lack power to enforce stringent regulations in practice',
              'Because tax rates are adjusted too frequently',
              'Because companies prefer voluntary pledges',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe nêu rõ nếu thanh tra thiếu thẩm quyền thực thi thực tế thì quy định vẫn thất bại.',
              en: 'Rules fail when inspectors lack authority to enforce stringent regulations on the ground.',
            },
          },
          {
            id: 'w368-d2-q2',
            audioText: 'Instead of raising rates for everyone, the ministry opted to levy a targeted tax on high-emission freight.',
            question: {
              vi: 'Bộ đã lựa chọn giải pháp thuế nào?',
              en: 'What tax approach did the ministry choose?',
            },
            options: [
              'Eliminating corporate taxes altogether',
              'Raising income taxes across every household',
              'Levying a targeted tax specifically on high-emission freight',
              'Subsidizing fuel imports for five years',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Bộ chọn áp thuế có trọng tâm (levy a targeted tax) vào vận tải phát thải cao thay vì tăng thuế đại trà.',
              en: 'They chose to levy a targeted tax on high-emission freight instead of broad hikes.',
            },
          },
          {
            id: 'w368-d2-q3',
            audioText: 'By closing a regulatory loophole in cross-border invoicing, the bill recovered millions without enacting sweeping reforms.',
            question: {
              vi: 'Dự luật đã thu hồi hàng triệu đô la bằng cách nào?',
              en: 'How did the bill recover millions in revenue?',
            },
            options: [
              'By enacting sweeping reforms across every ministry',
              'By closing a regulatory loophole in cross-border invoicing',
              'By privatizing municipal customs offices',
              'By suspending international trade permits',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dự luật bịt lỗ hổng pháp lý trong hóa đơn xuyên biên giới mà không cần cải cách toàn diện.',
              en: 'It succeeded by closing a regulatory loophole in cross-border invoicing.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tech-disruption-infrastructure',
      title: {
        vi: 'Collocations chuyển đổi số, hạ tầng & an ninh mạng',
        en: 'Technology Disruption & Digital Infrastructure',
      },
      subtitle: {
        vi: 'accelerate digital adoption, render obsolete, fortify cyber resilience, deploy scalable infrastructure',
        en: 'Discuss cloud architecture, obsolescence, and security like a tech lead',
      },
      goal: {
        vi: 'Mô tả chính xác quá trình hiện đại hóa công nghệ, lỗi thời hóa hệ thống cũ và củng cố an ninh mạng.',
        en: 'Describe tech modernization, legacy obsolescence, and security hardening naturally.',
      },
      intro: {
        vi: 'Trong giới công nghệ, nói "make things digital faster" hay "make old tools useless" nghe rất thiếu chuyên nghiệp. Hãy nâng cấp ngay bằng những collocation sắc bén như "accelerate digital adoption" và "render obsolete".',
        en: 'Tech briefings demand exact phrasing. Today upgrades vague phrases into crisp C1 collocations for digital transformation and cybersecurity.',
      },
      vocab: [
        {
          en: 'accelerate digital adoption',
          ipa: '/əkˈsel.ə.reɪt ˈdɪdʒ.ə.t̬əl əˈdɑːp.ʃən/',
          vi: 'đẩy nhanh tốc độ ứng dụng công nghệ số',
          example: 'Intuitive mobile tools helped rural clinics accelerate digital adoption within months.',
          exampleVi: 'Các công cụ di động trực quan đã giúp phòng khám nông thôn đẩy nhanh ứng dụng số chỉ trong vài tháng.',
        },
        {
          en: 'render obsolete',
          ipa: '/ˈren.dɚ ˌɑːb.səˈliːt/',
          vi: 'làm cho trở nên lỗi thời, không còn giá trị sử dụng',
          example: 'Instant cloud backups threatened to render physical tape archives obsolete.',
          exampleVi: 'Sao lưu đám mây tức thì từng bước khiến hệ thống lưu trữ băng từ vật lý trở nên lỗi thời.',
        },
        {
          en: 'fortify cyber resilience',
          ipa: '/ˈfɔːr.t̬ə.faɪ ˈsaɪ.bɚ rɪˈzɪl.jəns/',
          vi: 'củng cố khả năng chống chịu và phục hồi an ninh mạng',
          example: 'Banks invest heavily in tabletop drills to fortify cyber resilience against ransomware.',
          exampleVi: 'Các ngân hàng đầu tư mạnh vào diễn tập giả định để củng cố sức chống chịu an ninh mạng trước mã độc tống tiền.',
        },
        {
          en: 'deploy scalable infrastructure',
          ipa: '/dɪˈplɔɪ ˈskeɪ.lə.bəl ˈɪn.frəˌstrʌk.tʃɚ/',
          vi: 'triển khai hạ tầng có khả năng mở rộng linh hoạt',
          example: 'Before streaming live sports globally, the platform had to deploy scalable infrastructure.',
          exampleVi: 'Trước khi phát trực tiếp thể thao toàn cầu, nền tảng phải triển khai hạ tầng có thể mở rộng linh hoạt.',
        },
      ],
      patterns: [
        {
          en: 'As cloud platforms [accelerate digital adoption] and [render] legacy tools [obsolete], engineers must [deploy scalable infrastructure] and [fortify cyber resilience].',
          vi: 'Khi nền tảng đám mây [đẩy nhanh ứng dụng số] và [khiến] công cụ cũ [trở nên lỗi thời], kỹ sư phải [triển khai hạ tầng mở rộng] và [củng cố khả năng phòng thủ mạng].',
        },
      ],
      pronunciation: [
        {
          sound: 'obsolete /ˌɑːb.səˈliːt/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˌɑːb.səˈliːt · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Nhấn âm 3 LEET trong "obsolete" (ahb-suh-LEET) và âm 2 ZIL trong "resilience".',
            en: 'Stress LEET in "ob-so-LEET" and ZIL in "re-ZIL-ience".',
          },
          example: 'accelerate · obsolete · resilience · scalable',
        },
      ],
      audioLines: [
        'Breakthrough software rarely arrives gently; it can render entire legacy workflows obsolete.',
        'User-friendly interfaces help skeptical organizations accelerate digital adoption smoothly.',
        'To handle sudden traffic surges, teams deploy scalable infrastructure across multiple regions.',
        'Yet speed without protection is reckless, so architects continuously fortify cyber resilience.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 ví dụ về công nghệ đã khiến quy trình cũ trở nên lỗi thời trong ngành của bạn.',
          en: 'Shadow the 4 lines and record one example of a technology that rendered an older process obsolete.',
        },
      ],
      voicePromptEn: 'To accelerate digital adoption safely, firms must deploy scalable infrastructure and fortify cyber resilience.',
      voicePromptVi: 'Để đẩy nhanh chuyển đổi số an toàn, doanh nghiệp cần triển khai hạ tầng mở rộng và củng cố khả năng chống chịu an ninh mạng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Collocations quản trị AI, bảo vệ dữ liệu & đạo đức công nghệ!',
        en: 'Day 4: AI governance, algorithmic auditing, and data privacy collocations!',
      },
    },
    {
      dayNumber: 4,
      slug: 'ai-governance-digital-ethics',
      title: {
        vi: 'Collocations quản trị AI, quyền riêng tư & đạo đức số',
        en: 'AI Governance, Privacy & Digital Ethics',
      },
      subtitle: {
        vi: 'safeguard data privacy, audit algorithmic bias, foster responsible innovation, impose strict oversight',
        en: 'Debate AI policy and ethical guardrails with precision',
      },
      goal: {
        vi: 'Thảo luận cân bằng giữa đổi mới AI và bảo vệ quyền riêng tư, chống thiên kiến thuật toán ở trình độ C1.',
        en: 'Discuss AI ethics, algorithmic accountability, and regulatory oversight with C1 sophistication.',
      },
      intro: {
        vi: 'Trí tuệ nhân tạo đặt ra bài toán vừa khuyến khích sáng tạo vừa kiểm soát rủi ro. Hôm nay bạn làm chủ 4 collocation chủ lực xuất hiện dày đặc trong các diễn đàn công nghệ và hội thảo quốc tế.',
        en: 'AI debates revolve around balancing speed with trust. Today gives you four signature collocations heard in ethics panels and tech policy forums.',
      },
      vocab: [
        {
          en: 'safeguard data privacy',
          ipa: '/ˈseɪf.ɡɑːrd ˈdeɪ.t̬ə ˈpraɪ.və.si/',
          vi: 'bảo vệ nghiêm ngặt quyền riêng tư dữ liệu',
          example: 'End-to-end encryption remains essential to safeguard data privacy in telehealth apps.',
          exampleVi: 'Mã hóa đầu cuối vẫn là yếu tố thiết yếu để bảo vệ quyền riêng tư dữ liệu trong ứng dụng khám bệnh từ xa.',
        },
        {
          en: 'audit algorithmic bias',
          ipa: '/ˈɔː.dɪt ˌæl.ɡəˈrɪð.mɪk ˈbaɪ.əs/',
          vi: 'kiểm toán/rà soát thiên kiến thuật toán',
          example: 'Independent researchers were invited to audit algorithmic bias in automated hiring tools.',
          exampleVi: 'Các nhà nghiên cứu độc lập đã được mời kiểm toán thiên kiến thuật toán trong công cụ tuyển dụng tự động.',
        },
        {
          en: 'foster responsible innovation',
          ipa: '/ˈfɑː.stɚ rɪˈspɑːn.sə.bəl ˌɪn.əˈveɪ.ʃən/',
          vi: 'nuôi dưỡng, thúc đẩy đổi mới có trách nhiệm',
          example: 'Clear technical standards foster responsible innovation without stifling early-stage research.',
          exampleVi: 'Tiêu chuẩn kỹ thuật rõ ràng giúp thúc đẩy đổi mới có trách nhiệm mà không bóp nghẹt nghiên cứu sơ khai.',
        },
        {
          en: 'impose strict oversight',
          ipa: '/ɪmˈpoʊz strɪkt ˈoʊ.vɚ.saɪt/',
          vi: 'áp đặt cơ chế giám sát chặt chẽ',
          example: 'Regulators agreed to impose strict oversight on biometric surveillance in public transit.',
          exampleVi: 'Cơ quan quản lý đồng thuận áp đặt giám sát chặt chẽ đối với hệ thống nhận diện sinh trắc học ở giao thông công cộng.',
        },
      ],
      patterns: [
        {
          en: 'To [foster responsible innovation] while [safeguarding data privacy], boards must [audit algorithmic bias] and [impose strict oversight] on high-risk systems.',
          vi: 'Để [thúc đẩy đổi mới có trách nhiệm] mà vẫn [bảo vệ quyền riêng tư dữ liệu], hội đồng cần [kiểm toán thiên kiến thuật toán] và [áp đặt giám sát chặt] với các hệ thống rủi ro cao.',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithmic /ˌæl.ɡəˈrɪð.mɪk/ · oversight /ˈoʊ.vɚ.saɪt/',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk · ˈoʊ.vɚ.saɪt/',
          tip: {
            vi: 'Đọc rõ âm /ð/ hữu thanh ở âm tiết RITH trong "algorithmic": al-guh-RITH-mik.',
            en: 'Use voiced /ð/ in "al-go-RITH-mic" and stress the first syllable of "O-ver-sight".',
          },
          example: 'safeguard · algorithmic · foster · oversight',
        },
      ],
      audioLines: [
        'Public trust in AI collapses rapidly when platforms fail to safeguard data privacy.',
        'Before deploying automated scoring, teams should audit algorithmic bias across demographic groups.',
        'Sensible guardrails do not halt progress; they foster responsible innovation over the long haul.',
        'For high-stakes medical or credit decisions, regulators rightly impose strict oversight.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm quan điểm cá nhân về việc kiểm soát thiên kiến thuật toán trong AI.',
          en: 'Listen and record your stance on auditing algorithmic bias and overseeing high-risk AI.',
        },
      ],
      voicePromptEn: 'To foster responsible innovation, companies must audit algorithmic bias and safeguard data privacy.',
      voicePromptVi: 'Để thúc đẩy đổi mới có trách nhiệm, doanh nghiệp phải kiểm toán thiên kiến thuật toán và bảo vệ quyền riêng tư dữ liệu.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp 1 phút bình luận giao thoa giữa Kinh tế, Chính sách & Công nghệ!',
        en: 'Day 5: 1-minute synthesis connecting markets, policy, and tech strategy!',
      },
    },
    {
      dayNumber: 5,
      slug: 'markets-policy-tech-synthesis',
      title: {
        vi: 'Tổng hợp: Phân tích liên ngành Kinh tế – Chính sách – Công nghệ',
        en: 'Synthesis: Analyzing Markets, Policy & Tech',
      },
      subtitle: {
        vi: 'systemic vulnerability, competitive edge, long-term viability, cross-sector collaboration',
        en: 'Connect macro trends, regulation, and innovation in one fluent minute',
      },
      goal: {
        vi: 'Trình bày mạch lạc mối liên kết giữa biến động thị trường, khung pháp lý và lợi thế công nghệ.',
        en: 'Deliver a unified C1 commentary linking economic resilience, regulation, and tech strategy.',
      },
      intro: {
        vi: 'Những nhà phân tích giỏi không tách rời kinh tế, luật lệ và công nghệ. Hôm nay bạn ghép toàn bộ collocations của Tuần 368 vào một bài bình luận 1 phút sắc sảo.',
        en: 'Top strategists connect economics, policy, and engineering in one breath. Today integrates Week 368 into a crisp 1-minute briefing.',
      },
      vocab: [
        {
          en: 'systemic vulnerability',
          ipa: '/sɪˈstem.ɪk ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          vi: 'điểm yếu mang tính hệ thống (có nguy cơ lan rộng toàn mạng lưới)',
          example: 'Overreliance on a single cloud vendor creates a systemic vulnerability for regional banks.',
          exampleVi: 'Phụ thuộc quá mức vào một nhà cung cấp đám mây duy nhất tạo ra điểm yếu mang tính hệ thống cho các ngân hàng khu vực.',
        },
        {
          en: 'competitive edge',
          ipa: '/kəmˈpet̬.ə.t̬ɪv edʒ/',
          vi: 'lợi thế cạnh tranh vượt trội',
          example: 'Proprietary logistics routing gives the carrier a durable competitive edge.',
          exampleVi: 'Thuật toán định tuyến giao vận độc quyền mang lại cho hãng lợi thế cạnh tranh bền vững.',
        },
        {
          en: 'long-term viability',
          ipa: '/ˌlɔːŋˈtɜːrm ˌvaɪ.əˈbɪl.ə.t̬i/',
          vi: 'tính khả thi và sức sống dài hạn',
          example: 'Analysts questioned the long-term viability of heavily subsidized delivery apps.',
          exampleVi: 'Giới phân tích đặt dấu hỏi về tính khả thi dài hạn của các ứng dụng giao hàng đốt tiền trợ giá.',
        },
        {
          en: 'cross-sector collaboration',
          ipa: '/ˌkrɔːsˈsek.tɚ kəˌlæb.əˈreɪ.ʃən/',
          vi: 'hợp tác liên ngành (giữa nhà nước, doanh nghiệp, viện nghiên cứu)',
          example: 'Grid modernization demands cross-sector collaboration between utilities, startups, and regulators.',
          exampleVi: 'Hiện đại hóa lưới điện đòi hỏi sự hợp tác liên ngành giữa công ty điện lực, startup và cơ quan quản lý.',
        },
      ],
      patterns: [
        {
          en: 'Addressing [systemic vulnerability] while preserving a [competitive edge] requires [cross-sector collaboration] focused on [long-term viability].',
          vi: 'Xử lý [điểm yếu hệ thống] mà vẫn giữ [lợi thế cạnh tranh] đòi hỏi [hợp tác liên ngành] hướng tới [tính bền vững dài hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerability /ˌvʌl.nɚ.əˈbɪl.ə.t̬i/ · viability /ˌvaɪ.əˈbɪl.ə.t̬i/',
          ipa: '/ˌvʌl.nɚ.əˈbɪl.ə.t̬i · ˌvaɪ.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Đọc rõ âm /l/ đầu tiên trong "vulnerability" (VUL-ner-uh-BIL-uh-tee), không bỏ qua chữ "l".',
            en: 'Keep the first /l/ distinct in "VUL-ner-a-bil-i-ty"—avoid sliding into "vun-er-ability".',
          },
          example: 'systemic · vulnerability · viability · collaboration',
        },
      ],
      audioLines: [
        'Modern economies face interconnected shocks that expose systemic vulnerability across supply chains.',
        'Companies weather economic volatility best when they protect their competitive edge through scalable tech.',
        'Meanwhile, policymakers must enforce stringent regulations without undermining long-term viability.',
        'Ultimately, cross-sector collaboration is what turns bold reforms into sustainable growth.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp 4 câu và tự thu âm bài nói 1 phút về cách doanh nghiệp cân bằng tăng trưởng và tuân thủ.',
          en: 'Shadow the 4-line synthesis and record an unscripted 1-minute talk on balancing growth with governance.',
        },
      ],
      voicePromptEn: 'Cross-sector collaboration reduces systemic vulnerability while safeguarding both our competitive edge and long-term viability.',
      voicePromptVi: 'Hợp tác liên ngành giúp giảm điểm yếu hệ thống đồng thời bảo vệ cả lợi thế cạnh tranh lẫn tính khả thi dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây về Kinh tế, Tài chính & Đổi mới!',
        en: 'Day 6: 8-second Speed Drill on Markets, Capex & Innovation!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week368-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Collocations Kinh tế & Công nghệ',
        en: 'Speed Drill: Economic & Tech Briefings',
      },
      subtitle: {
        vi: 'market saturation, capital expenditure, breakthrough innovation, fiscal discipline',
        en: 'Respond sharply to finance and strategy prompts in 8 seconds',
      },
      goal: {
        vi: 'Bật nhanh các cụm từ tài chính – công nghệ chuẩn C1 khi trả lời phỏng vấn hoặc phản biện số liệu.',
        en: 'Produce crisp financial and tech collocations automatically within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 368! Hãy nghe nhanh câu hỏi tình huống về bão hòa thị trường, chi tiêu vốn hay kỷ luật tài khóa và trả lời dứt khoát trong 8 giây.',
        en: 'Time for Week 368 Speed Drill! Answer three sharp finance and tech prompts in 8 seconds using exact C1 collocations.',
      },
      vocab: [
        {
          en: 'market saturation',
          ipa: '/ˈmɑːr.kɪt ˌsætʃ.əˈreɪ.ʃən/',
          vi: 'sự bão hòa thị trường',
          example: 'Facing domestic market saturation, the telecom provider expanded into Southeast Asia.',
          exampleVi: 'Đối mặt với bão hòa thị trường nội địa, nhà mạng đã mở rộng sang Đông Nam Á.',
        },
        {
          en: 'capital expenditure',
          ipa: '/ˈkæp.ə.t̬əl ɪkˈspen.dɪ.tʃɚ/',
          vi: 'chi tiêu vốn đầu tư (vào tài sản dài hạn, hạ tầng)',
          example: 'Building semiconductor fabs demands billions in upfront capital expenditure.',
          exampleVi: 'Xây dựng nhà máy bán dẫn đòi hỏi hàng tỷ đô la chi tiêu vốn đầu tư ban đầu.',
        },
        {
          en: 'breakthrough innovation',
          ipa: '/ˈbreɪk.θruː ˌɪn.əˈveɪ.ʃən/',
          vi: 'đổi mới mang tính đột phá',
          example: 'Solid-state batteries could become the next breakthrough innovation in electric aviation.',
          exampleVi: 'Pin thể rắn có thể trở thành đổi mới đột phá tiếp theo trong hàng không chạy điện.',
        },
        {
          en: 'fiscal discipline',
          ipa: '/ˈfɪs.kəl ˈdɪs.ə.plɪn/',
          vi: 'kỷ luật tài khóa / kiểm soát chi tiêu công chặt chẽ',
          example: 'Bond investors rewarded the administration for restoring fiscal discipline.',
          exampleVi: 'Giới đầu tư trái phiếu đã phản ứng tích cực khi chính quyền khôi phục kỷ luật tài khóa.',
        },
      ],
      patterns: [
        {
          en: 'Despite [market saturation] and heavy [capital expenditure], [fiscal discipline] funds [breakthrough innovation].',
          vi: 'Bất chấp [bão hòa thị trường] và [chi tiêu vốn] lớn, [kỷ luật tài khóa] giúp nuôi dưỡng [đổi mới đột phá].',
        },
      ],
      pronunciation: [
        {
          sound: 'expenditure /ɪkˈspen.dɪ.tʃɚ/ · saturation /ˌsætʃ.əˈreɪ.ʃən/',
          ipa: '/ɪkˈspen.dɪ.tʃɚ · ˌsætʃ.əˈreɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm 2 SPEN trong "expenditure" (ik-SPEN-di-chur), không nhấn vào âm đầu.',
            en: 'Stress SPEN in "ex-PEN-di-ture", keeping the "t" as a soft /tʃ/ sound.',
          },
          example: 'saturation · expenditure · breakthrough · fiscal',
        },
      ],
      audioLines: [
        'Domestic market saturation pushes mature brands to seek new revenue corridors abroad.',
        'Cloud migration shifts heavy upfront capital expenditure into predictable operating costs.',
        'True breakthrough innovation rarely emerges without patient research funding.',
        'Restoring fiscal discipline helps stabilize bond yields and curb runaway inflation.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây mỗi câu và kiểm tra lại cách nhấn trọng âm.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each and check your stress placement.',
        },
      ],
      voicePromptEn: 'When market saturation hits, disciplined capital expenditure must pivot toward breakthrough innovation.',
      voicePromptVi: 'Khi thị trường bão hòa, chi tiêu vốn có kỷ luật phải chuyển hướng sang đổi mới mang tính đột phá.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai bàn tròn đầu tư & chính sách công nghệ!',
        en: 'Day 7: Role-play a Tech Policy & Investment Roundtable!',
      },
      speedDrill: [
        {
          id: 'w368-sd1',
          promptEn: 'Why did subscriber growth stall in our home market, and what is the strategic next step?',
          promptVi: 'Tại sao tăng trưởng thuê bao ở thị trường nội địa chững lại và bước tiếp theo là gì?',
          sampleAnswerEn: 'We have hit market saturation domestically, so we must invest in breakthrough innovation to unlock fresh demand.',
          sampleAnswerVi: 'Chúng ta đã chạm ngưỡng bão hòa thị trường nội địa, nên cần đầu tư vào đổi mới đột phá để mở khóa nhu cầu mới.',
          targetSeconds: 8,
        },
        {
          id: 'w368-sd2',
          promptEn: 'Investors worry our AI data-center spending is spiraling out of control. Reassure them.',
          promptVi: 'Nhà đầu tư lo chi tiêu cho trung tâm dữ liệu AI đang vượt tầm kiểm soát. Hãy trấn an họ.',
          sampleAnswerEn: 'We pair heavy capital expenditure with strict fiscal discipline to protect long-term viability.',
          sampleAnswerVi: 'Chúng tôi kết hợp chi tiêu vốn lớn với kỷ luật tài khóa chặt chẽ để bảo vệ tính khả thi dài hạn.',
          targetSeconds: 8,
        },
        {
          id: 'w368-sd3',
          promptEn: 'How can new fintech startups avoid breaking privacy laws while scaling fast?',
          promptVi: 'Các startup fintech mới làm sao tránh vi phạm luật riêng tư khi mở rộng nhanh?',
          sampleAnswerEn: 'They should safeguard data privacy from day one and deploy scalable infrastructure that meets stringent regulations.',
          sampleAnswerVi: 'Họ cần bảo vệ quyền riêng tư dữ liệu từ ngày đầu và triển khai hạ tầng mở rộng đáp ứng quy định nghiêm ngặt.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week368-policy-investment-roleplay',
      title: {
        vi: 'Nhập vai: Bàn tròn Đầu tư & Chính sách Công nghệ',
        en: 'Role-Play: Tech Policy & Investment Roundtable',
      },
      subtitle: {
        vi: 'regulatory compliance, commercial viability, strategic moat, proactive governance',
        en: '6-turn panel discussion with Partner Nadia',
      },
      goal: {
        vi: 'Phối hợp nhuần nhuyễn các collocations kinh tế, luật lệ và công nghệ trong cuộc thảo luận bàn tròn 6 lượt.',
        en: 'Debate growth, AI regulation, and defensibility in a 6-turn roundtable with Partner Nadia.',
      },
      intro: {
        vi: 'Bạn tham gia bàn tròn cùng Nadia—đối tác quỹ đầu tư mạo hiểm—để đánh giá xem một nền tảng AI y tế có đủ sức chống chịu pháp lý và lợi thế thương mại hay không.',
        en: 'Join VC Partner Nadia at a roundtable assessing whether an AI health platform balances rapid scaling with proactive governance.',
      },
      vocab: [
        {
          en: 'regulatory compliance',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ quy định pháp lý',
          example: 'Early investment in regulatory compliance prevented costly launch delays across Europe.',
          exampleVi: 'Đầu tư sớm cho tuân thủ quy định pháp lý đã giúp tránh những trì hoãn tốn kém tại châu Âu.',
        },
        {
          en: 'commercial viability',
          ipa: '/kəˈmɜːr.ʃəl ˌvaɪ.əˈbɪl.ə.t̬i/',
          vi: 'tính khả thi về mặt thương mại (có thể sinh lời thực tế)',
          example: 'Lab breakthroughs still need clear unit economics to prove commercial viability.',
          exampleVi: 'Đột phá trong phòng thí nghiệm vẫn cần bài toán chi phí rõ ràng để chứng minh tính khả thi thương mại.',
        },
        {
          en: 'strategic moat',
          ipa: '/strəˈtiː.dʒɪk moʊt/',
          vi: 'con hào chiến lược (lợi thế bảo vệ doanh nghiệp khỏi đối thủ sao chép)',
          example: 'Exclusive clinical partnerships form a deep strategic moat around the diagnostic platform.',
          exampleVi: 'Quan hệ hợp tác lâm sàng độc quyền tạo nên con hào chiến lược sâu bảo vệ nền tảng chẩn đoán này.',
        },
        {
          en: 'proactive governance',
          ipa: '/proʊˈæk.tɪv ˈɡʌv.ɚ.nəns/',
          vi: 'quản trị chủ động (đi trước phòng ngừa rủi ro thay vì đợi sự cố)',
          example: 'Proactive governance turns external audits from an emergency into a routine advantage.',
          exampleVi: 'Quản trị chủ động biến các cuộc kiểm toán bên ngoài từ tình huống khẩn cấp thành lợi thế thường nhật.',
        },
      ],
      patterns: [
        {
          en: 'Strong [regulatory compliance] and [proactive governance] actually strengthen our [strategic moat] and prove [commercial viability].',
          vi: 'Tuân thủ [pháp lý chặt chẽ] và [quản trị chủ động] thực chất củng cố [con hào chiến lược] và chứng minh [tính khả thi thương mại].',
        },
      ],
      pronunciation: [
        {
          sound: 'compliance /kəmˈplaɪ.əns/ · proactive /proʊˈæk.tɪv/',
          ipa: '/kəmˈplaɪ.əns · proʊˈæk.tɪv/',
          tip: {
            vi: 'Nhấn âm 2 PLI trong "compliance" và tách rõ hai nguyên âm ở "pro-AC-tive" (không nuốt âm o).',
            en: 'Stress PLI in "com-PLI-ance" and keep the /oʊ/ clear before AC in "pro-AC-tive".',
          },
          example: 'compliance · viability · moat · proactive',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'Before we back this health-tech startup, I worry stringent regulations might crush its commercial viability.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Actually, Nadia, early regulatory compliance is becoming their strongest strategic moat.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'Interesting—how does compliance protect them instead of slowing down digital adoption?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Hospitals refuse vendors that fail to safeguard data privacy or audit algorithmic bias.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'True, though heavy capital expenditure on security audits can strain a Series A budget.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is why proactive governance and cross-sector collaboration actually help them weather market volatility.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Nadia và ghi âm lại 1 phút tóm tắt luận điểm đầu tư của bạn.',
          en: 'Complete the 6-turn roundtable with Nadia and record a 1-minute summary of your investment thesis.',
        },
      ],
      voicePromptEn: 'Proactive governance and regulatory compliance build a lasting strategic moat that reinforces commercial viability.',
      voicePromptVi: 'Quản trị chủ động và tuân thủ pháp lý xây dựng con hào chiến lược bền vững, củng cố tính khả thi thương mại.',
      nextDayTeaser: {
        vi: 'Tuần 369: Cụm động từ C1 trong đàm phán & phân tích chuyên sâu!',
        en: 'Week 369: C1 Phrasal Verbs for Analysis & Negotiation!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bàn tròn đầu tư & chính sách công nghệ cùng Đối tác quỹ VC Nadia: đánh giá startup AI y tế.',
          en: 'Tech policy & VC roundtable with Partner Nadia evaluating an AI healthcare startup.',
        },
        partnerName: 'Nadia',
        learnerRole: 'Cố vấn Chiến lược (Strategy Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'We love the clinical accuracy of this startup, yet new rules could impose strict oversight and stall growth. What is your take?',
            vi: 'Quỹ rất thích độ chính xác lâm sàng của startup này, nhưng luật mới có thể áp giám sát chặt và kìm tăng trưởng. Quan điểm của bạn sao?',
          },
          {
            speaker: 'learner',
            en: 'Rather than hurting commercial viability, proactive governance and regulatory compliance give them a durable strategic moat against reckless rivals.',
            vi: 'Thay vì hại tới tính khả thi thương mại, quản trị chủ động và tuân thủ pháp lý tạo cho họ con hào chiến lược bền vững trước các đối thủ làm ẩu.',
            hint: {
              vi: 'Dùng "commercial viability", "proactive governance", "regulatory compliance", "strategic moat".',
              en: 'Use "commercial viability", "proactive governance", "regulatory compliance", and "strategic moat".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good point—hospital buyers definitely fear systemic vulnerability. Still, will high capital expenditure erode their margins?',
            vi: 'Ý hay đấy—bệnh viện rõ ràng rất sợ điểm yếu hệ thống. Nhưng chi tiêu vốn lớn có làm mòn biên lợi nhuận không?',
          },
          {
            speaker: 'learner',
            en: 'Not if they deploy scalable infrastructure early, safeguard data privacy, and audit algorithmic bias before scaling across borders.',
            vi: 'Không, nếu họ triển khai hạ tầng mở rộng sớm, bảo vệ quyền riêng tư dữ liệu và kiểm toán thiên kiến thuật toán trước khi mở rộng xuyên biên giới.',
            hint: {
              vi: 'Dùng "deploy scalable infrastructure", "safeguard data privacy", "audit algorithmic bias".',
              en: 'Use "deploy scalable infrastructure", "safeguard data privacy", and "audit algorithmic bias".',
            },
          },
          {
            speaker: 'partner',
            en: 'And how do they keep growing once domestic hospital budgets tighten during economic volatility?',
            vi: 'Và họ giữ đà tăng trưởng thế nào khi ngân sách bệnh viện nội địa thắt chặt giữa biến động kinh tế?',
          },
          {
            speaker: 'learner',
            en: 'Through cross-sector collaboration and fiscal discipline, they can weather economic volatility and foster responsible innovation for long-term viability.',
            vi: 'Thông qua hợp tác liên ngành và kỷ luật tài khóa, họ có thể vượt qua biến động kinh tế và thúc đẩy đổi mới có trách nhiệm vì sức sống dài hạn.',
            hint: {
              vi: 'Dùng "cross-sector collaboration", "fiscal discipline", "weather economic volatility", "long-term viability".',
              en: 'Use "cross-sector collaboration", "fiscal discipline", "weather economic volatility", and "long-term viability".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w368-c1',
          label: { vi: 'Collocations Kinh tế – Chính sách – Công nghệ', en: 'Policy & Tech Collocations' },
          description: { vi: 'Sử dụng nhuần nhuyễn các cụm từ tài chính, pháp lý và hạ tầng số cấp độ C1.', en: 'Applied economic, regulatory, and infrastructure collocations naturally.' },
          maxPoints: 5,
        },
        {
          id: 'w368-c2',
          label: { vi: 'Tư duy cân bằng rủi ro & tăng trưởng', en: 'Balanced Strategic Reasoning' },
          description: { vi: 'Giải thích thuyết phục mối liên hệ giữa tuân thủ pháp lý, chi phí vốn và lợi thế cạnh tranh.', en: 'Connected compliance, capital efficiency, and competitive moat coherently.' },
          maxPoints: 5,
        },
        {
          id: 'w368-c3',
          label: { vi: 'Trọng âm từ ghép & ngữ điệu tự tin', en: 'Stress & Analytical Cadence' },
          description: { vi: 'Đọc đúng trọng âm các từ dài (vulnerability, expenditure, algorithmic, viability).', en: 'Accurate stress on multisyllabic C1 terms with steady pacing.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_369 = buildWeekLessons({
  weekNumber: 369,
  level: 'Level B2→C1',
  weekTitleVi: 'Cụm động từ C1 trong đàm phán & phân tích',
  weekTitleEn: 'C1 Phrasal Verbs for Analysis & Negotiation',
  days: [
    {
      dayNumber: 1,
      slug: 'deep-analysis-investigation-phrasals',
      title: {
        vi: 'Cụm động từ C1: Đào sâu, bóc tách & khoanh vùng vấn đề',
        en: 'Deep Analysis & Investigation Phrasal Verbs',
      },
      subtitle: {
        vi: 'drill down into, tease apart, zero in on, gloss over',
        en: 'Dissect complex reports cleanly instead of using generic verbs',
      },
      goal: {
        vi: 'Sử dụng cụm động từ C1 để mô tả quá trình phân tích sâu, tách bạch nguyên nhân và vạch trần sự né tránh.',
        en: 'Use analytical C1 phrasal verbs to unpack data, separate variables, and critique omissions.',
      },
      intro: {
        vi: 'Nhiều người nghĩ cụm động từ (phrasal verbs) chỉ dùng trong giao tiếp suồng sã—thực tế trong hội đồng quản trị hay báo cáo phân tích, người bản xứ dùng cực nhiều những cụm như "drill down into", "tease apart" hay "gloss over". Tuần 369 giúp bạn làm chủ bộ công cụ này.',
        en: 'Far from being merely casual, crisp phrasal verbs dominate executive analysis and high-stakes negotiation. Today introduces four essential analytical phrasal verbs.',
      },
      vocab: [
        {
          en: 'drill down into',
          ipa: '/drɪl daʊn ˈɪn.tuː/',
          vi: 'đào sâu vào chi tiết từng lớp dữ liệu',
          example: 'Once we drill down into regional churn metrics, the billing bug becomes unmistakable.',
          exampleVi: 'Khi đào sâu vào số liệu rời bỏ theo khu vực, lỗi thanh toán lộ ra ngay lập tức.',
        },
        {
          en: 'tease apart',
          ipa: '/tiːz əˈpɑːrt/',
          vi: 'gỡ rối, tách bạch từng yếu tố đan xen',
          example: 'Economists struggled to tease apart the effects of remote work from broader wage inflation.',
          exampleVi: 'Các nhà kinh tế gặp khó khăn khi tách bạch tác động của làm việc từ xa khỏi lạm phát tiền lương nói chung.',
        },
        {
          en: 'zero in on',
          ipa: '/ˈzɪr.oʊ ɪn ɑːn/',
          vi: 'tập trung mũi nhọn, khoanh vùng đúng trọng tâm',
          example: 'Auditors quickly zeroed in on three unapproved vendor invoices from Q4.',
          exampleVi: 'Kiểm toán viên nhanh chóng khoanh vùng đúng ba hóa đơn nhà cung cấp chưa được duyệt từ quý 4.',
        },
        {
          en: 'gloss over',
          ipa: '/ɡlɔːs ˈoʊ.vɚ/',
          vi: 'lướt qua, che đậy hoặc làm nhẹ vấn đề nghiêm trọng',
          example: 'The glossy summary tended to gloss over rising customer-support wait times.',
          exampleVi: 'Bản tóm tắt hào nhoáng có xu hướng lướt qua tình trạng thời gian chờ hỗ trợ khách hàng đang tăng.',
        },
      ],
      patterns: [
        {
          en: 'Rather than [glossing over] anomalies, we must [drill down into] the numbers, [tease apart] overlapping causes, and [zero in on] the decisive bottleneck.',
          vi: 'Thay vì [lướt qua] các điểm bất thường, ta phải [đào sâu vào] số liệu, [tách bạch] các nguyên nhân chồng chéo và [khoanh vùng đúng] nút thắt quyết định.',
        },
      ],
      pronunciation: [
        {
          sound: 'zero in on /ˈzɪr.oʊ ɪn ɑːn/ · tease apart /tiːz əˈpɑːrt/',
          ipa: '/ˈzɪr.oʊ ɪn ɑːn · tiːz əˈpɑːrt/',
          tip: {
            vi: 'Nối mượt âm /z/ ở cuối "tease" sang "apart" (tee-zə-PART) và giữ nhấn mạnh ở tiểu từ "in" trong "zero IN on".',
            en: 'Link the final /z/ of "tease" smoothly into "apart" (tee-za-PART) and keep stress on "IN" in "zero IN on".',
          },
          example: 'drill down · tease apart · zero in on · gloss over',
        },
      ],
      audioLines: [
        'Surface averages often hide trouble, so analysts have to drill down into subgroup data.',
        'When multiple variables move together, statistical models help tease apart true drivers.',
        'Rather than wasting hours on noise, experienced reviewers zero in on the sharpest anomalies.',
        'Above all, never gloss over inconvenient flaws just to make a slide deck look tidy.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý cách nối âm ở "tease apart" và ghi âm 1 câu mô tả lần bạn phân tích một vấn đề phức tạp.',
          en: 'Listen to the 4 lines, practice linking "tease apart", and record one sentence about dissecting a complex problem.',
        },
      ],
      voicePromptEn: 'Instead of glossing over discrepancies, let us drill down into the report and tease apart the underlying causes.',
      voicePromptVi: 'Thay vì lướt qua các điểm sai lệch, hãy đào sâu vào báo cáo và tách bạch những nguyên nhân cốt lõi.',
      nextDayTeaser: {
        vi: 'Ngày 2: Cụm động từ mở màn đàm phán & bài nghe kiểm tra hiểu C1!',
        en: 'Day 2: Phrasal verbs for framing proposals plus a 3-item listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'framing-proposals-negotiation-openings',
      title: {
        vi: 'Cụm động từ C1: Đề xuất, thảo luận & gỡ vướng điều khoản',
        en: 'Framing Proposals & Negotiation Openings',
      },
      subtitle: {
        vi: 'put forward, hash out, iron out, factor in',
        en: 'Open talks and resolve early friction cleanly in listening & speech',
      },
      goal: {
        vi: 'Nghe hiểu chính xác sắc thái của từng cụm động từ khi các bên nêu đề xuất, tranh luận và tinh chỉnh điều khoản.',
        en: 'Distinguish and apply key negotiation phrasal verbs for proposals, debates, and adjustments.',
      },
      intro: {
        vi: 'Khi hai bên ngồi vào bàn thương lượng, động từ chính xác thể hiện thiện chí và sự chuyên nghiệp: đề xuất ("put forward"), mổ xẻ cho ra nhẽ ("hash out"), là phẳng khúc mắc nhỏ ("iron out") và tính trước biến số ("factor in"). Hôm nay có bài nghe 3 câu!',
        en: 'Negotiations move through distinct stages—proposing, debating openly, smoothing minor snags, and pricing in risks. Master these four phrasal verbs with today’s listening check.',
      },
      vocab: [
        {
          en: 'put forward',
          ipa: '/pʊt ˈfɔːr.wɚd/',
          vi: 'đưa ra, đề xuất chính thức (một phương án, lập luận)',
          example: 'Our legal counsel put forward a tiered licensing structure that lowers upfront risk.',
          exampleVi: 'Cố vấn pháp lý của chúng tôi đã đề xuất cấu trúc cấp phép theo bậc giúp giảm rủi ro ban đầu.',
        },
        {
          en: 'hash out',
          ipa: '/hæʃ aʊt/',
          vi: 'thảo luận thẳng thắn, mổ xẻ kỹ để đi tới thống nhất',
          example: 'Both teams spent the afternoon hashing out delivery milestones before signing the term sheet.',
          exampleVi: 'Cả hai đội đã dành cả buổi chiều mổ xẻ các mốc giao hàng trước khi ký biên bản điều khoản.',
        },
        {
          en: 'iron out',
          ipa: '/ˈaɪ.ɚn aʊt/',
          vi: 'giải quyết êm đẹp, là phẳng các vướng mắc nhỏ còn sót lại',
          example: 'Once we iron out a few payment-schedule details, the agreement is ready for signature.',
          exampleVi: 'Một khi ta xử lý xong vài chi tiết lịch thanh toán, hợp đồng sẽ sẵn sàng để ký.',
        },
        {
          en: 'factor in',
          ipa: '/ˈfæk.tɚ ɪn/',
          vi: 'tính gộp vào, đưa một yếu tố vào phép tính/kế hoạch',
          example: 'Any realistic budget must factor in currency fluctuations and customs clearance delays.',
          exampleVi: 'Bất kỳ ngân sách thực tế nào cũng phải tính thêm biến động tỷ giá và chậm trễ thông quan.',
        },
      ],
      patterns: [
        {
          en: 'Before we [iron out] the final wording, let us [factor in] seasonal demand and [hash out] the terms you [put forward].',
          vi: 'Trước khi [chốt êm] câu chữ cuối cùng, hãy [tính thêm] nhu cầu theo mùa và [mổ xẻ] các điều khoản bạn vừa [đề xuất].',
        },
      ],
      pronunciation: [
        {
          sound: 'iron out /ˈaɪ.ɚn aʊt/ · hash out /hæʃ aʊt/',
          ipa: '/ˈaɪ.ɚn aʊt · hæʃ aʊt/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ, "iron" đọc là /ˈaɪ.ɚn/ (AI-urn), không đọc chữ "r" trước "o" mà lướt thẳng sang "urn".',
            en: 'In US English, "iron" sounds like "EYE-urn"—do not pronounce a separate "r" before the "o".',
          },
          example: 'put forward · hash out · iron out · factor in',
        },
      ],
      audioLines: [
        'At the start of a negotiation, both sides put forward opening terms anchored in clear priorities.',
        'Rather than rushing past disagreements, strong partners hash out tough clauses face to face.',
        'Smart negotiators always factor in hidden transition costs before quoting a fixed fee.',
        'Once core pricing aligns, legal teams can quickly iron out minor compliance details.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu hỏi nhận diện sắc thái cụm động từ và thu âm 1 câu đề xuất lịch họp để tháo gỡ vướng mắc.',
          en: 'Listen, complete the 3-item quiz, and record a sentence proposing a session to iron out contract details.',
        },
      ],
      voicePromptEn: 'After we factor in implementation costs, let us meet to hash out your proposal and iron out the remaining details.',
      voicePromptVi: 'Sau khi tính thêm chi phí triển khai, hãy gặp nhau để thảo luận kỹ đề xuất của bạn và tháo gỡ các chi tiết còn lại.',
      nextDayTeaser: {
        vi: 'Ngày 3: Cụm động từ phản biện cứng rắn & giữ vững lập trường!',
        en: 'Day 3: Pushing back firmly and standing your ground in negotiations!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn trích từ cuộc đàm phán và chọn ý nghĩa chính xác nhất.',
          en: 'Listen to each negotiation excerpt and choose the accurate interpretation.',
        },
        items: [
          {
            id: 'w369-d2-q1',
            audioText: 'We put forward a phased rollout, yet we still need two hours to hash out support guarantees.',
            question: {
              vi: 'Hai bên vẫn cần hai giờ nữa để làm gì?',
              en: 'What do the two sides still need two hours to do?',
            },
            options: [
              'Cancel the phased rollout entirely',
              'Debate and settle support guarantees in detail',
              'Sign the final invoice without changes',
              'Hire a separate customer support vendor',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Hash out" nghĩa là thảo luận thẳng thắn và kỹ lưỡng để chốt thỏa thuận về bảo đảm hỗ trợ.',
              en: '"Hash out" means discussing tough details thoroughly until an agreement is reached.',
            },
          },
          {
            id: 'w369-d2-q2',
            audioText: 'Your quote looks attractive on paper, provided you factored in overnight server migration fees.',
            question: {
              vi: 'Người nói đang kiểm tra điều gì về báo giá?',
              en: 'What is the speaker checking about the price quote?',
            },
            options: [
              'Whether migration fees were already included in the calculation',
              'Whether the vendor can remove all overnight support',
              'Whether the contract can be written on paper only',
              'Whether migration can be delayed by six months',
            ],
            correctIndex: 0,
            explanation: {
              vi: '"Factor in" nghĩa là đã tính gộp chi phí chuyển đổi máy chủ vào tổng báo giá chưa.',
              en: '"Factored in" asks whether overnight migration costs were included in the quote.',
            },
          },
          {
            id: 'w369-d2-q3',
            audioText: 'Major terms are settled; counsel just needs to iron out a minor indemnity phrasing tomorrow.',
            question: {
              vi: 'Tình trạng cuộc đàm phán hiện tại như thế nào?',
              en: 'What is the current status of the negotiation?',
            },
            options: [
              'Talks have collapsed over indemnity liability',
              'Only a small wording snag remains to be smoothed over',
              'Legal counsel is rewriting the entire contract from scratch',
              'The deal has been postponed indefinitely',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Iron out" chỉ việc xử lý nốt vướng mắc nhỏ khi các điều khoản chính đã xong.',
              en: '"Iron out" refers to smoothing over minor remaining snags after major terms are agreed.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'pushing-back-standing-firm',
      title: {
        vi: 'Cụm động từ C1: Phản bác khéo & Giữ vững lằn ranh',
        en: 'Pushing Back & Standing Firm on Terms',
      },
      subtitle: {
        vi: 'push back against, rule out, cave in to, hold out for',
        en: 'Defend non-negotiables diplomatically without sounding abrasive',
      },
      goal: {
        vi: 'Diễn đạt sự từ chối dứt khoát nhưng chuyên nghiệp và kiên trì đợi điều khoản tốt hơn trong đàm phán.',
        en: 'Express firm boundaries, exclusions, and patience for better terms using C1 phrasal verbs.',
      },
      intro: {
        vi: 'Trong đàm phán, biết nói "không" đúng cách quan trọng ngang biết đồng ý. Hôm nay bạn luyện bốn cụm động từ thể hiện bản lĩnh: phản bác ("push back against"), loại trừ hẳn ("rule out"), nhượng bộ trước áp lực ("cave in to") và kiên quyết chờ ("hold out for").',
        en: 'Effective negotiators protect their boundaries without burning bridges. Today covers four essential phrasal verbs for resistance, hard limits, and strategic patience.',
      },
      vocab: [
        {
          en: 'push back against',
          ipa: '/pʊʃ bæk əˈɡenst/',
          vi: 'phản đối, phản biện lại một yêu cầu hoặc giả định bất hợp lý',
          example: 'Our procurement team pushed back against the vendor’s automatic 12% annual price escalator.',
          exampleVi: 'Đội thu mua của chúng tôi đã phản đối điều khoản tự động tăng giá 12% mỗi năm của nhà cung cấp.',
        },
        {
          en: 'rule out',
          ipa: '/ruːl aʊt/',
          vi: 'loại trừ hoàn toàn khả năng (gạch bỏ khỏi bàn đàm phán)',
          example: 'Given strict data laws, we cannot rule out keeping a local backup cluster.',
          exampleVi: 'Trước luật dữ liệu nghiêm ngặt, ta không thể loại trừ phương án giữ một cụm sao lưu tại chỗ.',
        },
        {
          en: 'cave in to',
          ipa: '/keɪv ɪn tuː/',
          vi: 'nhượng bộ, khuất phục trước sức ép (thường mang sắc thái miễn cưỡng)',
          example: 'Refusing to cave in to artificial deadlines kept our engineers from shipping buggy code.',
          exampleVi: 'Không chịu nhượng bộ trước các hạn chót gượng ép đã giúp kỹ sư tránh phát hành mã lỗi.',
        },
        {
          en: 'hold out for',
          ipa: '/hoʊld aʊt fɔːr/',
          vi: 'kiên quyết giữ lập trường để chờ mức thỏa thuận tốt hơn',
          example: 'Because demand was strong, the founders held out for a multi-year distribution commitment.',
          exampleVi: 'Nhờ nhu cầu thị trường cao, các nhà sáng lập đã kiên quyết chờ cam kết phân phối nhiều năm.',
        },
      ],
      patterns: [
        {
          en: 'We must [push back against] unlimited liability and [hold out for] capped damages, rather than [caving in to] rushed demands—though we should not [rule out] staged milestones.',
          vi: 'Ta phải [phản đối] trách nhiệm vô hạn và [kiên quyết đòi] mức bồi thường có trần thay vì [nhượng bộ] yêu cầu gấp gáp—dù không nên [loại trừ] các mốc chia giai đoạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'push back against · hold out for',
          ipa: '/pʊʃ bæk əˈɡenst · hoʊld aʊt fɔːr/',
          tip: {
            vi: 'Trong cụm 3 từ "push back against" và "hold out for", nhấn trọng âm mạnh vào tiểu từ giữa ("BACK", "OUT").',
            en: 'In three-word phrasal verbs, place primary stress on the middle particle: push BACK against, hold OUT for.',
          },
          example: 'push BACK · rule OUT · cave IN · hold OUT',
        },
      ],
      audioLines: [
        'Good negotiators know when to push back against lopsided contract clauses politely.',
        'At the same time, it is unwise to rule out creative compromises before hearing alternatives.',
        'When facing aggressive time pressure, teams often regret caving in to unfavorable terms.',
        'If your position is backed by solid alternatives, you can confidently hold out for fairer pricing.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm vào tiểu từ (BACK, OUT, IN) và thu âm 1 câu phản đối khéo léo một yêu cầu quá mức.',
          en: 'Shadow the 4 lines focusing on particle stress, then record a firm yet polite pushback statement.',
        },
      ],
      voicePromptEn: 'We are pushing back against unlimited liability and holding out for clearer performance guarantees.',
      voicePromptVi: 'Chúng tôi phản đối điều khoản trách nhiệm vô hạn và kiên quyết đề nghị cam kết hiệu năng rõ ràng hơn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nhượng bộ chiến lược, rút lui có tính toán & chốt thỏa thuận!',
        en: 'Day 4: Strategic concessions, walking back stances, and nailing down deals!',
      },
    },
    {
      dayNumber: 4,
      slug: 'concessions-pivots-deal-closing',
      title: {
        vi: 'Cụm động từ C1: Nhượng bộ khéo, điều chỉnh & chốt thỏa thuận',
        en: 'Concessions, Pivots & Nailing Down the Deal',
      },
      subtitle: {
        vi: 'meet halfway, water down, walk back, nail down',
        en: 'Trade concessions strategically and lock in unambiguous commitments',
      },
      goal: {
        vi: 'Phân biệt giữa nhượng bộ hợp lý ("meet halfway") và làm nhạt cam kết ("water down"), đồng thời biết cách chốt điều khoản dứt điểm ("nail down").',
        en: 'Balance compromise with rigor and lock in concrete deliverables using C1 phrasal verbs.',
      },
      intro: {
        vi: 'Đàm phán thành công không phải thắng-thua tuyệt đối, mà là biết lùi một bước để chốt được điều khoản cốt lõi. Hôm nay bạn học 4 cụm động từ cực kỳ thực dụng trong thương lượng hợp đồng và chính sách.',
        en: 'Closing complex deals requires trading concessions wisely without diluting core protections. Today equips you with four high-utility closing phrasal verbs.',
      },
      vocab: [
        {
          en: 'meet someone halfway',
          ipa: '/miːt ˈsʌm.wʌn ˌhæfˈweɪ/',
          vi: 'nhượng bộ tương hỗ, đi một nửa quãng đường để hai bên gặp nhau',
          example: 'If you accelerate delivery by two weeks, we can meet you halfway on expedited freight fees.',
          exampleVi: 'Nếu anh đẩy nhanh giao hàng thêm hai tuần, chúng tôi có thể chia đôi chi phí vận chuyển hỏa tốc.',
        },
        {
          en: 'water down',
          ipa: '/ˈwɔː.t̬ɚ daʊn/',
          vi: 'làm loãng, làm giảm sức nặng hoặc tính chặt chẽ của một đề xuất/quy định',
          example: 'Consumer advocates warned that the amendment would water down data-breach penalties.',
          exampleVi: 'Các nhóm bảo vệ người tiêu dùng cảnh báo bản sửa đổi sẽ làm giảm nhẹ mức phạt rò rỉ dữ liệu.',
        },
        {
          en: 'walk back',
          ipa: '/wɔːk bæk/',
          vi: 'rút lại hoặc điều chỉnh giảm nhẹ một tuyên bố/đòi hỏi đã nêu trước đó',
          example: 'Facing strong backlash, the supplier quietly walked back its surcharge proposal.',
          exampleVi: 'Trước phản ứng gay gắt, nhà cung cấp đã lặng lẽ rút lại đề xuất phụ phí.',
        },
        {
          en: 'nail down',
          ipa: '/neɪl daʊn/',
          vi: 'chốt cứng, xác nhận rõ ràng không còn mơ hồ',
          example: 'Let us nail down exact acceptance criteria in writing before Monday’s kickoff.',
          exampleVi: 'Hãy chốt rõ bằng văn bản tiêu chí nghiệm thu chính xác trước buổi khởi động thứ Hai.',
        },
      ],
      patterns: [
        {
          en: 'While we are happy to [meet you halfway] on timing, we cannot [water down] security standards—so let us [nail down] exact SLAs today.',
          vi: 'Dù sẵn sàng [nhượng bộ tương hỗ] về thời gian, chúng tôi không thể [nới lỏng] tiêu chuẩn bảo mật—nên hãy [chốt cứng] chỉ số cam kết ngay hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'water down /ˈwɔː.t̬ɚ daʊn/ · nail down /neɪl daʊn/',
          ipa: '/ˈwɔː.t̬ɚ daʊn · neɪl daʊn/',
          tip: {
            vi: 'Âm "t" giữa trong "water" ở giọng Mỹ lướt thành flap /t̬/ nhẹ như "d": WAW-der down.',
            en: 'Use a light US flap /t̬/ in "water" (WAW-der DOWN) and stress DOWN.',
          },
          example: 'halfway · water down · walk back · nail down',
        },
      ],
      audioLines: [
        'To break a stalemate, look for low-cost areas where you can meet the other party halfway.',
        'Never water down critical compliance protections just to close a quarter-end sale.',
        'When new evidence surfaces, confident leaders are willing to walk back an early demand gracefully.',
        'Before leaving the table, always nail down owners, dates, and measurable exit conditions.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 câu đề nghị nhượng bộ có điều kiện ("meet halfway") nhưng giữ nguyên chuẩn chất lượng.',
          en: 'Shadow the 4 lines and record a conditional concession using "meet halfway" and "water down".',
        },
      ],
      voicePromptEn: 'We are glad to meet you halfway on payment terms, provided we do not water down quality benchmarks.',
      voicePromptVi: 'Chúng tôi sẵn lòng thỏa hiệp điều khoản thanh toán, miễn là không làm giảm tiêu chuẩn chất lượng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp 1 phút xâu chuỗi nguyên nhân, giải pháp & cam kết thực thi!',
        en: 'Day 5: 1-minute synthesis connecting root causes to negotiated action!',
      },
    },
    {
      dayNumber: 5,
      slug: 'analytical-negotiation-flow-synthesis',
      title: {
        vi: 'Tổng hợp: Xâu chuỗi phân tích nguyên nhân & cam kết hành động',
        en: 'Synthesis: Analytical & Negotiation Flow',
      },
      subtitle: {
        vi: 'boil down to, stem from, bring about, follow through on',
        en: 'Synthesize diagnosis, debate, and execution in one seamless minute',
      },
      goal: {
        vi: 'Kết nối tự nhiên cụm động từ phân tích nguyên nhân với cụm động từ thực thi cam kết sau đàm phán.',
        en: 'Link causal diagnosis to post-negotiation execution in a fluent 1-minute C1 talk.',
      },
      intro: {
        vi: 'Mọi cuộc phân tích và đàm phán đều phải dẫn tới hành động cụ thể. Hôm nay bạn học 4 cụm động từ cầu nối giúp tổng kết vấn đề sắc gọn: quy về cốt lõi ("boil down to"), bắt nguồn từ ("stem from"), tạo ra chuyển biến ("bring about") và theo đuổi tới cùng ("follow through on").',
        en: 'Great talks distill complexity into clear cause and action. Today unites Week 369 with four classic synthesis phrasal verbs.',
      },
      vocab: [
        {
          en: 'boil down to',
          ipa: '/bɔɪl daʊn tuː/',
          vi: 'tóm lại cốt lõi là, quy về yếu tố quyết định nhất',
          example: 'Most vendor disputes ultimately boil down to mismatched expectations around scope.',
          exampleVi: 'Phần lớn tranh chấp nhà cung cấp suy cho cùng đều quy về kỳ vọng lệch pha về phạm vi công việc.',
        },
        {
          en: 'stem from',
          ipa: '/stem frʌm/',
          vi: 'bắt nguồn từ, xuất phát từ nguyên nhân nào đó',
          example: 'Recurring delivery delays often stem from fragmented handoffs between sales and operations.',
          exampleVi: 'Việc giao hàng chậm lặp đi lặp lại thường bắt nguồn từ khâu bàn giao rời rạc giữa kinh doanh và vận hành.',
        },
        {
          en: 'bring about',
          ipa: '/brɪŋ əˈbaʊt/',
          vi: 'mang lại, tạo ra sự thay đổi đáng kể',
          example: 'Transparent pricing alone will not bring about lasting trust unless service improves too.',
          exampleVi: 'Chỉ minh bạch giá cả sẽ không tạo ra niềm tin bền vững nếu chất lượng dịch vụ không cải thiện theo.',
        },
        {
          en: 'follow through on',
          ipa: '/ˈfɑː.loʊ θruː ɑːn/',
          vi: 'thực hiện đến nơi đến chốn điều đã hứa/cam kết',
          example: 'Credibility depends less on bold pledges than on whether teams follow through on small promises.',
          exampleVi: 'Uy tín phụ thuộc ít hơn vào lời hứa lớn mà nằm ở việc đội ngũ có làm tới cùng các cam kết nhỏ hay không.',
        },
      ],
      patterns: [
        {
          en: 'Our delays [stem from] unclear handoffs, so resolving them [boils down to] whether both sides [follow through on] changes that [bring about] real alignment.',
          vi: 'Sự chậm trễ [bắt nguồn từ] khâu bàn giao thiếu rõ ràng, nên giải quyết được hay không [quy về] việc hai bên có [thực hiện tới cùng] các thay đổi để [tạo ra] sự đồng bộ thực chất.',
        },
      ],
      pronunciation: [
        {
          sound: 'stem from /stem frʌm/ · follow through /ˈfɑː.loʊ θruː/',
          ipa: '/stem frʌm · ˈfɑː.loʊ θruː/',
          tip: {
            vi: 'Đưa đầu lưỡi nhẹ giữa hai hàm răng cho âm /θ/ trong "through", tránh đọc thành "tru" hay "sru".',
            en: 'Place the tongue tip lightly between the teeth for voiceless /θ/ in "through", not /t/ or /s/.',
          },
          example: 'boil down · stem from · bring about · follow through',
        },
      ],
      audioLines: [
        'When we drill down into stalled negotiations, deadlocks rarely stem from price alone.',
        'More often, tension boils down to unstated fears about accountability after launch.',
        'By hashing out shared milestones early, partners can bring about genuine mutual confidence.',
        'Even then, a signed contract succeeds only when both parties follow through on every commitment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và tự trình bày trong 1 phút về cách tháo gỡ một bế tắc hợp tác trong thực tế.',
          en: 'Shadow the 4 lines, then deliver an unscripted 1-minute talk explaining how to resolve a partnership deadlock.',
        },
      ],
      voicePromptEn: 'Lasting partnerships boil down to diagnosing issues that stem from poor handoffs and following through on every pledge.',
      voicePromptVi: 'Hợp tác bền vững quy về việc chẩn đoán đúng vấn đề bắt nguồn từ bàn giao kém và thực hiện tới cùng mọi cam kết.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ cụm động từ C1 trong tình huống căng thẳng!',
        en: 'Day 6: 8-second Speed Drill handling live analytical & deal prompts!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week369-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Cụm động từ Phân tích & Đàm phán',
        en: 'Speed Drill: Live Negotiation & Analysis',
      },
      subtitle: {
        vi: 'weigh against, account for, back down from, sign off on',
        en: 'React smoothly to objections and risk checks in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi nhanh bằng cụm động từ chính xác khi bị chất vấn về số liệu, nhượng bộ hay phê duyệt hợp đồng.',
        en: 'Respond fluidly to live analytical and negotiation pressure within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 369! Khi đối tác ép ký gấp hoặc hỏi xoáy vào số liệu thiếu sót, bạn chỉ có vài giây để bật câu trả lời khéo léo và chuẩn C1.',
        en: 'In live negotiations, hesitation weakens leverage. Drill four sharp phrasal verbs and deliver crisp 8-second answers.',
      },
      vocab: [
        {
          en: 'weigh against',
          ipa: '/weɪ əˈɡenst/',
          vi: 'cân nhắc lợi – hại, đặt lên bàn cân so sánh với yếu tố khác',
          example: 'Executives must weigh short-term savings against the risk of alienating loyal clients.',
          exampleVi: 'Lãnh đạo phải cân nhắc khoản tiết kiệm ngắn hạn với nguy cơ làm mất lòng khách hàng trung thành.',
        },
        {
          en: 'account for',
          ipa: '/əˈkaʊnt fɔːr/',
          vi: 'giải thích được nguyên nhân / chiếm tỷ trọng bao nhiêu',
          example: 'Unplanned cloud usage accounted for nearly forty percent of last quarter’s overrun.',
          exampleVi: 'Việc sử dụng đám mây ngoài kế hoạch chiếm gần bốn mươi phần trăm phần vượt chi quý trước.',
        },
        {
          en: 'back down from',
          ipa: '/bæk daʊn frʌm/',
          vi: 'lùi bước, rút lui khỏi lập trường trước đó',
          example: 'Because the safety audit was clear, regulators refused to back down from the recall order.',
          exampleVi: 'Vì kết quả kiểm tra an toàn đã rõ ràng, cơ quan quản lý từ chối lùi bước trước lệnh thu hồi.',
        },
        {
          en: 'sign off on',
          ipa: '/saɪn ɑːf ɑːn/',
          vi: 'ký duyệt chính thức, phê chuẩn sau cùng',
          example: 'Finance cannot sign off on the vendor agreement until tax clauses are verified.',
          exampleVi: 'Bộ phận tài chính chưa thể phê duyệt hợp đồng nhà cung cấp cho đến khi các điều khoản thuế được xác minh.',
        },
      ],
      patterns: [
        {
          en: 'Before we [sign off on] this deal, we need to [account for] hidden fees and [weigh] speed [against] long-term resilience.',
          vi: 'Trước khi [phê duyệt] thương vụ này, ta cần [giải trình] các phí ẩn và [cân nhắc] tốc độ [với] độ bền vững dài hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'weigh against /weɪ əˈɡenst/ · sign off on /saɪn ɑːf ɑːn/',
          ipa: '/weɪ əˈɡenst · saɪn ɑːf ɑːn/',
          tip: {
            vi: 'Nối phụ âm cuối /n/ của "sign" sang "off" (sai-NOFF-on) để cụm từ trôi chảy tự nhiên.',
            en: 'Link the /n/ in "sign" straight into "off" (sigh-NOFF-on) for effortless fluency.',
          },
          example: 'weigh against · account for · back down · sign off',
        },
      ],
      audioLines: [
        'Wise decision-makers always weigh immediate discounts against multi-year lock-in risks.',
        'If travel spikes, your forecast must account for seasonal airfare surges.',
        'Do not back down from essential quality standards simply because talks feel tense.',
        'Once legal and finance agree, the vice president can sign off on the contract.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời đủ 3 tình huống Speed Drill trong 8 giây và thu âm lại phần giải thích mượt nhất.',
          en: 'Complete all 3 Speed Drill scenarios in 8 seconds each and record your sharpest response.',
        },
      ],
      voicePromptEn: 'Before leadership signs off on the budget, we must account for inflation and weigh risk against speed.',
      voicePromptVi: 'Trước khi ban lãnh đạo phê duyệt ngân sách, ta phải tính đủ yếu tố lạm phát và cân nhắc rủi ro với tốc độ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán hợp đồng doanh nghiệp 6 lượt cùng đối tác!',
        en: 'Day 7: Role-play an Enterprise Vendor Contract Negotiation!',
      },
      speedDrill: [
        {
          id: 'w369-sd1',
          promptEn: 'A vendor urges you to approve the contract today before your legal review finishes. Respond firmly.',
          promptVi: 'Nhà cung cấp thúc bạn duyệt hợp đồng ngay hôm nay trước khi bộ phận pháp lý xem xong. Phản hồi dứt khoát.',
          sampleAnswerEn: 'We cannot sign off on any agreement until we iron out liability terms and factor in audit costs.',
          sampleAnswerVi: 'Chúng tôi chưa thể phê duyệt hợp đồng nào cho đến khi xử lý xong điều khoản trách nhiệm và tính đủ chi phí kiểm toán.',
          targetSeconds: 8,
        },
        {
          id: 'w369-sd2',
          promptEn: 'Your manager asks why Q2 support tickets jumped 30% while sales grew only 5%. Explain concisely.',
          promptVi: 'Quản lý hỏi vì sao yêu cầu hỗ trợ quý 2 tăng 30% trong khi doanh số chỉ tăng 5%. Giải thích súc tích.',
          sampleAnswerEn: 'Let us drill down into ticket categories and tease apart what accounts for that spike.',
          sampleAnswerVi: 'Hãy đào sâu vào từng nhóm yêu cầu và tách bạch nguyên nhân nào lý giải cho mức tăng đột biến đó.',
          targetSeconds: 8,
        },
        {
          id: 'w369-sd3',
          promptEn: 'A partner asks you to drop your security-audit clause to close faster. Stand your ground diplomatically.',
          promptVi: 'Đối tác đề nghị bạn bỏ điều khoản kiểm toán bảo mật để chốt nhanh hơn. Giữ lập trường khéo léo.',
          sampleAnswerEn: 'We can meet you halfway on scheduling, yet we cannot water down or back down from security audits.',
          sampleAnswerVi: 'Chúng tôi có thể thỏa hiệp về lịch trình, nhưng không thể nới lỏng hay lùi bước khỏi kiểm toán bảo mật.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week369-vendor-negotiation-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán Hợp đồng Nhà cung cấp Doanh nghiệp',
        en: 'Role-Play: Enterprise Vendor Contract Negotiation',
      },
      subtitle: {
        vi: 'draw up, phase in, carve out, fall through',
        en: '6-turn contract negotiation with Vendor Director Julian',
      },
      goal: {
        vi: 'Điều phối trọn vẹn cuộc thương lượng 6 lượt: phản bác điều khoản bất lợi, tạo ngoại lệ khéo và chốt hợp đồng không bị đổ bể.',
        en: 'Navigate pricing friction, exceptions, and phased rollouts in a 6-turn negotiation with Julian.',
      },
      intro: {
        vi: 'Bạn đang đàm phán gia hạn hợp đồng phần mềm doanh nghiệp với Giám đốc kinh doanh Julian. Hãy dùng cụm động từ C1 của Tuần 369 để bảo vệ ngân sách, cài điều khoản ngoại lệ và đưa hai bên tới cái bắt tay cuối cùng!',
        en: 'You are negotiating an enterprise renewal with Vendor Director Julian. Use Week 369 phrasal verbs to push back on hikes, carve out protections, and prevent the deal from falling through.',
      },
      vocab: [
        {
          en: 'draw up',
          ipa: '/drɔː ʌp/',
          vi: 'soạn thảo văn bản chính thức (hợp đồng, thỏa thuận, kế hoạch)',
          example: 'Our counsel will draw up a clean addendum reflecting today’s revised fee schedule.',
          exampleVi: 'Luật sư của chúng tôi sẽ soạn thảo phụ lục rõ ràng phản ánh biểu phí điều chỉnh hôm nay.',
        },
        {
          en: 'phase in',
          ipa: '/feɪz ɪn/',
          vi: 'triển khai dần theo từng giai đoạn (thay vì áp dụng đột ngột)',
          example: 'To ease adoption, both companies agreed to phase in the new seat pricing over six months.',
          exampleVi: 'Để dễ thích nghi, hai công ty đồng ý áp dụng dần mức giá tài khoản mới trong sáu tháng.',
        },
        {
          en: 'carve out',
          ipa: '/kɑːrv aʊt/',
          vi: 'tách riêng, thiết lập một điều khoản ngoại lệ hoặc phạm vi riêng biệt',
          example: 'We managed to carve out an exemption for seasonal contractors who rarely log in.',
          exampleVi: 'Chúng tôi đã đàm phán được điều khoản miễn trừ riêng cho nhân sự thời vụ ít đăng nhập.',
        },
        {
          en: 'fall through',
          ipa: '/fɔːl θruː/',
          vi: 'đổ bể, bất thành vào phút chót (thỏa thuận, kế hoạch)',
          example: 'The merger nearly fell through when neither board would walk back its valuation demand.',
          exampleVi: 'Thương vụ sáp nhập suýt đổ bể khi không hội đồng nào chịu rút lại mức định giá của mình.',
        },
      ],
      patterns: [
        {
          en: 'So the deal does not [fall through], let us [carve out] a pilot exception, [phase in] rate updates, and [draw up] the addendum.',
          vi: 'Để thỏa thuận không [đổ bể], hãy [tách riêng] ngoại lệ cho bản thử nghiệm, [áp dụng dần] mức phí mới và [soạn thảo] phụ lục.',
        },
      ],
      pronunciation: [
        {
          sound: 'phase in /feɪz ɪn/ · carve out /kɑːrv aʊt/',
          ipa: '/feɪz ɪn · kɑːrv aʊt/',
          tip: {
            vi: 'Nối mượt âm /z/ của "phase" sang "in" (fay-ZIN) và âm /v/ của "carve" sang "out" (car-VOUT).',
            en: 'Link /z/ in "phase" into "in" (fay-ZIN) and /v/ in "carve" into "out" (car-VOUT).',
          },
          example: 'draw up · phase in · carve out · fall through',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Thanks for joining today—we put forward a flat 15% renewal increase to reflect new AI features.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I appreciate the transparency, Julian, though we have to push back against a blanket 15% jump.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'I hear you, and we certainly do not want this partnership to fall through over pricing.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'When we drill down into usage logs, only a third of our teams actually touch those AI tools.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Fair point. Would it help if we carve out standard seats and phase in upgrades gradually?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That meets us halfway—if we nail down an 8% cap today, legal can draw up the addendum tomorrow.',
        },
      ],
      missionSteps: [
        {
          vi: 'Thực hành 6 lượt đàm phán cùng Julian và thu âm lại 1 phút tổng kết các điều khoản đã chốt.',
          en: 'Complete all 6 negotiation turns with Julian and record a 1-minute recap of the settled terms.',
        },
      ],
      voicePromptEn: 'Rather than letting talks fall through, let us carve out an exemption, phase in fees, and draw up the agreement.',
      voicePromptVi: 'Thay vì để đàm phán đổ bể, hãy tách riêng một ngoại lệ, áp dụng dần biểu phí và soạn thảo thỏa thuận.',
      nextDayTeaser: {
        vi: 'Tuần 370: Thành ngữ & Ẩn dụ trí tuệ trong diễn thuyết sắc sảo!',
        en: 'Week 370: Intellectual Idioms & Metaphors in Speaking!',
      },
      rolePlay: {
        scenario: {
          vi: 'Đàm phán gia hạn hợp đồng phần mềm doanh nghiệp với Giám đốc Julian: thương lượng mức tăng phí và ngoại lệ.',
          en: 'Enterprise software renewal negotiation with Vendor Director Julian over fee hikes and scope.',
        },
        partnerName: 'Julian',
        learnerRole: 'Trưởng phòng Thu mua (Procurement Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Glad we could meet. Given our new AI modules, we put forward a 15% renewal increase across all seats.',
            vi: 'Rất vui được gặp bạn. Với các mô-đun AI mới, chúng tôi đề xuất tăng 15% phí gia hạn cho toàn bộ tài khoản.',
          },
          {
            speaker: 'learner',
            en: 'We value the platform, Julian, yet we must push back against a blanket increase when we drill down into our actual usage.',
            vi: 'Chúng tôi trân trọng nền tảng của anh, Julian, nhưng phải phản đối mức tăng cào bằng khi đào sâu vào dữ liệu sử dụng thực tế.',
            hint: {
              vi: 'Dùng "push back against" và "drill down into".',
              en: 'Use "push back against" and "drill down into".',
            },
          },
          {
            speaker: 'partner',
            en: 'Walk me through your numbers—we definitely do not want this three-year relationship to fall through.',
            vi: 'Hãy nói rõ số liệu của bạn xem—chúng tôi chắc chắn không muốn mối quan hệ ba năm này đổ bể.',
          },
          {
            speaker: 'learner',
            en: 'It boils down to scope: half our staff never touch AI tools, so we are holding out for tiered pricing that accounts for light users.',
            vi: 'Cốt lõi nằm ở phạm vi dùng: một nửa nhân sự không hề đụng tới công cụ AI, nên chúng tôi giữ lập trường đề nghị giá theo bậc có tính tới người dùng nhẹ.',
            hint: {
              vi: 'Dùng "boils down to", "holding out for", "accounts for".',
              en: 'Use "boils down to", "holding out for", and "accounts for".',
            },
          },
          {
            speaker: 'partner',
            en: 'I can walk back the blanket hike if we carve out read-only accounts and phase in AI licensing over two quarters.',
            vi: 'Tôi có thể rút lại mức tăng cào bằng nếu ta tách riêng tài khoản chỉ xem và áp dụng dần gói AI trong hai quý.',
          },
          {
            speaker: 'learner',
            en: 'That meets us halfway nicely—let us nail down the SLA metrics today so counsel can draw up the final addendum.',
            vi: 'Phương án đó thỏa hiệp rất hợp lý—hãy chốt cứng các chỉ số SLA hôm nay để luật sư soạn thảo phụ lục cuối cùng.',
            hint: {
              vi: 'Dùng "meets us halfway", "nail down", "draw up".',
              en: 'Use "meets us halfway", "nail down", and "draw up".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w369-c1',
          label: { vi: 'Độ chuẩn xác cụm động từ C1', en: 'C1 Phrasal Verb Control' },
          description: { vi: 'Phân biệt và vận dụng tự nhiên cụm phân tích (drill down, boil down to) và đàm phán (carve out, phase in).', en: 'Used analytical and negotiation phrasal verbs naturally in context.' },
          maxPoints: 5,
        },
        {
          id: 'w369-c2',
          label: { vi: 'Nghệ thuật giữ lằn ranh & thỏa hiệp', en: 'Boundaries & Trade-Offs' },
          description: { vi: 'Phản đối khéo bằng số liệu, không nhượng bộ mù quáng và chốt được cam kết cụ thể.', en: 'Pushed back with data, traded concessions wisely, and nailed down terms.' },
          maxPoints: 5,
        },
        {
          id: 'w369-c3',
          label: { vi: 'Nối âm & trọng âm tiểu từ', en: 'Linking & Particle Stress' },
          description: { vi: 'Nối âm mượt và nhấn đúng trọng âm vào tiểu từ trong các cụm 2–3 từ.', en: 'Smooth linking across particles with accurate secondary/primary stress.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_370 = buildWeekLessons({
  weekNumber: 370,
  level: 'Level B2→C1',
  weekTitleVi: 'Thành ngữ & Ẩn dụ trí tuệ trong diễn thuyết',
  weekTitleEn: 'Intellectual Idioms & Metaphors in Speaking',
  days: [
    {
      dayNumber: 1,
      slug: 'nuance-precision-argument-idioms',
      title: {
        vi: 'Thành ngữ sắc thái cân bằng & bước ngoặt lập luận',
        en: 'Precision & Nuance in Intellectual Argument',
      },
      subtitle: {
        vi: 'a double-edged sword, a watershed moment, blur the lines, tip the scales',
        en: 'Express nuanced turning points without sounding cliché',
      },
      goal: {
        vi: 'Sử dụng các ẩn dụ trí tuệ tinh tế để phân tích mặt hai chiều, ranh giới mờ và điểm bùng phát trong diễn thuyết.',
        en: 'Use refined intellectual idioms to frame duality, shifting boundaries, and decisive turning points.',
      },
      intro: {
        vi: 'Người nói C1 không nhồi nhét thành ngữ bình dân ("raining cats and dogs") vào bài thuyết trình. Họ chọn những ẩn dụ trí tuệ giàu sức gợi như "a double-edged sword" hay "a watershed moment". Tuần 370 mở đầu bộ thành ngữ diễn thuyết tinh hoa.',
        en: 'High-level speakers avoid tired everyday clichés in formal talks. Instead, they use sharp intellectual metaphors that crystallize complex dynamics in one memorable image.',
      },
      vocab: [
        {
          en: 'a double-edged sword',
          ipa: '/ə ˌdʌb.əl.edʒd ˈsɔːrd/',
          vi: 'con dao hai lưỡi (vừa mang lại lợi ích vừa tiềm ẩn rủi ro)',
          example: 'Hyper-personalization is a double-edged sword: it boosts engagement yet triggers privacy unease.',
          exampleVi: 'Cá nhân hóa sâu là con dao hai lưỡi: nó tăng mức độ gắn kết nhưng cũng khơi dậy lo ngại về quyền riêng tư.',
        },
        {
          en: 'a watershed moment',
          ipa: '/ə ˈwɔː.t̬ɚ.ʃed ˈmoʊ.mənt/',
          vi: 'thời khắc bước ngoặt (chia rẽ rõ rệt giai đoạn cũ và mới)',
          example: 'The 2024 energy grid reform marked a watershed moment for clean industrial policy.',
          exampleVi: 'Cải cách lưới điện năm 2024 đánh dấu thời khắc bước ngoặt cho chính sách công nghiệp sạch.',
        },
        {
          en: 'blur the lines',
          ipa: '/blɜːr ðə laɪnz/',
          vi: 'làm mờ ranh giới phân định giữa hai khái niệm',
          example: 'Generative tools increasingly blur the lines between human curation and automated drafting.',
          exampleVi: 'Các công cụ tạo sinh ngày càng làm mờ ranh giới giữa biên tập thủ công và soạn thảo tự động.',
        },
        {
          en: 'tip the scales',
          ipa: '/tɪp ðə skeɪlz/',
          vi: 'làm nghiêng cán cân (trở thành yếu tố quyết định phần thắng/kết quả)',
          example: 'Strong after-sales reliability often tips the scales in enterprise software renewals.',
          exampleVi: 'Độ tin cậy hậu mãi vững vàng thường là yếu tố làm nghiêng cán cân trong các kỳ gia hạn phần mềm.',
        },
      ],
      patterns: [
        {
          en: 'At this [watershed moment], automation acts as [a double-edged sword] that [blurs the lines] of ownership and can [tip the scales] toward either trust or skepticism.',
          vi: 'Tại [thời khắc bước ngoặt] này, tự động hóa như [con dao hai lưỡi] làm [mờ ranh giới] quyền sở hữu và có thể [làm nghiêng cán cân] về phía niềm tin hoặc sự hoài nghi.',
        },
      ],
      pronunciation: [
        {
          sound: 'watershed /ˈwɔː.t̬ɚ.ʃed/ · sword /sɔːrd/',
          ipa: '/ˈwɔː.t̬ɚ.ʃed · sɔːrd/',
          tip: {
            vi: 'Chữ "w" trong "sword" hoàn toàn câm (/sɔːrd/), đọc giống "soared" chứ không đọc thành "sworrd".',
            en: 'The "w" in "sword" is silent (/sɔːrd/)—rhyming cleanly with "bored" and "cord".',
          },
          example: 'double-edged sword · watershed · blur · scales',
        },
      ],
      audioLines: [
        'Every transformative technology arrives as a double-edged sword with both promise and peril.',
        'Historians rarely recognize a watershed moment until its effects reshape daily institutions.',
        'Remote collaboration tools continue to blur the lines between office hours and personal rest.',
        'When products look nearly identical, transparent ethics can tip the scales in a crowded market.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý âm câm "w" trong "sword" và thu âm 1 câu phân tích "con dao hai lưỡi" trong đời sống số.',
          en: 'Listen to the 4 lines, check silent "w" in "sword", and record one observation on a modern double-edged sword.',
        },
      ],
      voicePromptEn: 'AI convenience is a double-edged sword that blurs the lines of authorship, yet human empathy still tips the scales.',
      voicePromptVi: 'Sự tiện lợi của AI là con dao hai lưỡi làm mờ ranh giới tác quyền, nhưng sự thấu cảm của con người vẫn làm nghiêng cán cân.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ẩn dụ về hệ quả dây chuyền & bài nghe trắc nghiệm C1!',
        en: 'Day 2: Metaphors of systemic friction plus a C1 listening comprehension quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'systemic-friction-cascading-risk-idioms',
      title: {
        vi: 'Ẩn dụ trí tuệ: Hệ quả dây chuyền & Rủi ro ẩn giấu',
        en: 'Complexity, Unintended Effects & Systemic Friction',
      },
      subtitle: {
        vi: 'open a Pandora’s box, a slippery slope, the tip of the iceberg, a vicious cycle',
        en: 'Diagnose cascading consequences accurately in listening and speaking',
      },
      goal: {
        vi: 'Nghe hiểu và phân biệt chính xác 4 ẩn dụ kinh điển mô tả rủi ro dây chuyền và hệ quả ngoài ý muốn.',
        en: 'Distinguish and apply four classic intellectual metaphors for hidden depth and escalating risk.',
      },
      intro: {
        vi: 'Trong tranh luận chính sách hay phân tích khủng hoảng, người nói C1 thường dùng ẩn dụ để cảnh báo hệ quả tiềm ẩn chỉ trong một cụm từ ngắn gọn. Hôm nay bạn luyện nghe sâu 4 ẩn dụ này kèm bài kiểm tra 3 câu.',
        en: 'One well-chosen metaphor replaces a paragraph of explanation. Today sharpens your listening comprehension of four classic metaphors of unintended consequences.',
      },
      vocab: [
        {
          en: 'open a Pandora’s box',
          ipa: '/ˈoʊ.pən ə pænˈdɔːr.əz bɑːks/',
          vi: 'mở chiếc hộp Pandora (khơi mào hàng loạt rắc rối khó lường, không kiểm soát nổi)',
          example: 'Permitting unverified synthetic IDs could open a Pandora’s box of financial fraud.',
          exampleVi: 'Cho phép dùng danh tính tổng hợp chưa xác minh có thể mở ra chiếc hộp Pandora đầy rủi ro gian lận tài chính.',
        },
        {
          en: 'a slippery slope',
          ipa: '/ə ˈslɪp.ɚ.i sloʊp/',
          vi: 'con dốc trơn trượt (một nhượng bộ nhỏ dẫn tới chuỗi trượt dốc khó dừng)',
          example: 'Privacy scholars warned that warrantless exemptions represent a dangerous slippery slope.',
          exampleVi: 'Các học giả quyền riêng tư cảnh báo miễn trừ không cần lệnh tòa là một con dốc trơn trượt nguy hiểm.',
        },
        {
          en: 'the tip of the iceberg',
          ipa: '/ðə tɪp əv ði ˈaɪs.bɜːrɡ/',
          vi: 'phần nổi của tảng băng chìm (chỉ lộ ra phần nhỏ của vấn đề lớn hơn nhiều)',
          example: 'The twenty reported complaints were merely the tip of the iceberg beneath deeper billing flaws.',
          exampleVi: 'Hai mươi khiếu nại được báo cáo chỉ là phần nổi của tảng băng chìm che giấu lỗi thanh toán sâu hơn.',
        },
        {
          en: 'a vicious cycle',
          ipa: '/ə ˈvɪʃ.əs ˈsaɪ.kəl/',
          vi: 'vòng luẩn quẩn (hệ quả xấu này làm trầm trọng thêm nguyên nhân ban đầu)',
          example: 'Understaffing fuels burnout, which triggers resignations in a relentless vicious cycle.',
          exampleVi: 'Thiếu nhân sự gây kiệt sức, từ đó dẫn tới nghỉ việc hàng loạt trong một vòng luẩn quẩn không dứt.',
        },
      ],
      patterns: [
        {
          en: 'What looks like [the tip of the iceberg] can trigger [a vicious cycle] and put us on [a slippery slope] that [opens a Pandora’s box] of disputes.',
          vi: 'Điều tưởng như mới là [phần nổi của tảng băng] có thể kích hoạt [vòng luẩn quẩn] và đẩy ta vào [con dốc trượt dài] mở ra [hộp Pandora] đầy tranh chấp.',
        },
      ],
      pronunciation: [
        {
          sound: 'Pandora /pænˈdɔːr.ə/ · vicious /ˈvɪʃ.əs/',
          ipa: '/pænˈdɔːr.ə · ˈvɪʃ.əs/',
          tip: {
            vi: 'Đọc "vicious" là /ˈvɪʃ.əs/ (VISH-us) với nguyên âm ngắn /ɪ/, tránh nhầm sang "viscous" hay "vicious" đọc dài.',
            en: 'Keep "vicious" crisp with short /ɪ/: VISH-us, stress on the first syllable.',
          },
          example: 'Pandora’s box · slippery slope · iceberg · vicious cycle',
        },
      ],
      audioLines: [
        'Early audit anomalies are frequently just the tip of the iceberg in sprawling organizations.',
        'Cutting quality checks to save money creates a vicious cycle of refunds and lost trust.',
        'Critics argue that relaxing ethical boundaries once sets us onto a slippery slope.',
        'Without clear guardrails, hasty exceptions risk opening a Pandora’s box we cannot close.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu hỏi trắc nghiệm và thu âm 1 ví dụ về "vòng luẩn quẩn" trong học tập hoặc công việc.',
          en: 'Listen, answer all 3 quiz questions, and record one example of a vicious cycle in work or study.',
        },
      ],
      voicePromptEn: 'Cutting maintenance is a vicious cycle, and those early glitches are merely the tip of the iceberg.',
      voicePromptVi: 'Cắt giảm bảo trì tạo ra vòng luẩn quẩn, và những trục trặc ban đầu chỉ là phần nổi của tảng băng chìm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thành ngữ nói thẳng, gạn đục khơi trong & chốt trọng tâm!',
        en: 'Day 3: Cutting through noise and hitting the crux of the matter!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định dùng ẩn dụ C1 và chọn cách hiểu chính xác nhất.',
          en: 'Listen to each metaphorical claim and choose the most accurate meaning.',
        },
        items: [
          {
            id: 'w370-d2-q1',
            audioText: 'Six delayed shipments are only the tip of the iceberg compared with our warehouse software flaws.',
            question: {
              vi: 'Người nói muốn nhấn mạnh điều gì về sáu đơn hàng bị trễ?',
              en: 'What does the speaker imply about the six delayed shipments?',
            },
            options: [
              'They are the only issue the warehouse needs to fix',
              'They are a small visible sign of much larger underlying problems',
              'They happened purely because of winter weather',
              'They have already been solved by software updates',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"The tip of the iceberg" chỉ phần nhỏ lộ ra của một vấn đề ngầm lớn hơn nhiều.',
              en: '"The tip of the iceberg" signals a small visible symptom of a far bigger hidden issue.',
            },
          },
          {
            id: 'w370-d2-q2',
            audioText: 'Allowing off-the-record exceptions for one key client puts compliance on a slippery slope.',
            question: {
              vi: 'Cảnh báo "a slippery slope" ở đây mang ý nghĩa gì?',
              en: 'What risk does "a slippery slope" warn against here?',
            },
            options: [
              'A small exception will make future, larger rule-breaking harder to stop',
              'Office floors become unsafe during client visits',
              'Compliance rules will permanently freeze all client onboarding',
              'One exception will immediately double company revenue',
            ],
            correctIndex: 0,
            explanation: {
              vi: '"A slippery slope" cảnh báo một ngoại lệ nhỏ sẽ dẫn tới chuỗi nới lỏng không kiểm soát về sau.',
              en: '"A slippery slope" warns that one concession sets a precedent leading to worse erosion.',
            },
          },
          {
            id: 'w370-d2-q3',
            audioText: 'Skipping training creates errors, which forces overtime and leaves less time to train—a classic vicious cycle.',
            question: {
              vi: 'Chuỗi sự kiện nào minh họa cho "vicious cycle"?',
              en: 'Which sequence illustrates the vicious cycle described?',
            },
            options: [
              'More training leads directly to shorter meetings',
              'Errors from skipped training cause overtime that prevents future training',
              'Overtime bonuses motivate staff to complete training early',
              'Training manuals are replaced by quick checklists',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Bỏ đào tạo sinh ra lỗi, lỗi gây tăng ca, tăng ca lại lấy mất thời gian đào tạo—tạo thành vòng luẩn quẩn.',
              en: 'Skipping training causes errors and overtime, which further prevents training.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'clarity-truth-rhetorical-punch',
      title: {
        vi: 'Thành ngữ diễn thuyết: Nói thẳng trọng tâm & Xuyên thủng nhiễu thông tin',
        en: 'Clarity, Candor & Rhetorical Punch',
      },
      subtitle: {
        vi: 'cut through the noise, call a spade a spade, the crux of the matter, speak volumes',
        en: 'Deliver crisp, memorable takeaways in speeches and Q&A',
      },
      goal: {
        vi: 'Gạt bỏ lời vòng vo để nhấn mạnh bản chất vấn đề một cách thẳng thắn nhưng trí tuệ trong diễn thuyết.',
        en: 'Strip away fluff and spotlight the essential truth using four high-impact rhetorical idioms.',
      },
      intro: {
        vi: 'Khán giả mệt mỏi vì ngôn từ sáo rỗng. Khi diễn giả biết gạt bỏ nhiễu thông tin ("cut through the noise") và chạm đúng lõi vấn đề ("the crux of the matter"), bài nói lập tức có sức nặng.',
        en: 'Audiences tune out buzzwords. Today’s four idioms help you strip away hype, name hard truths candidly, and land memorable takeaways.',
      },
      vocab: [
        {
          en: 'cut through the noise',
          ipa: '/kʌt θruː ðə nɔɪz/',
          vi: 'xuyên thủng lớp thông tin nhiễu để đi thẳng vào điều cốt yếu',
          example: 'Her three-chart briefing cut through the noise and clarified why margins shrank.',
          exampleVi: 'Bài trình bày ba biểu đồ của cô ấy đã xuyên thủng màn nhiễu thông tin và làm rõ vì sao biên lợi nhuận giảm.',
        },
        {
          en: 'call a spade a spade',
          ipa: '/kɔːl ə speɪd ə speɪd/',
          vi: 'nói thẳng sự thật đúng bản chất, không vòng vo tô hồng',
          example: 'Let us call a spade a spade: the pilot failed because onboarding was too slow.',
          exampleVi: 'Hãy nói thẳng bản chất sự việc: đợt thí điểm thất bại vì khâu hướng dẫn người dùng quá chậm.',
        },
        {
          en: 'the crux of the matter',
          ipa: '/ðə krʌks əv ðə ˈmæt̬.ɚ/',
          vi: 'điểm mấu chốt, cốt lõi của vấn đề',
          example: 'Budget aside, the crux of the matter is whether patients actually trust the portal.',
          exampleVi: 'Khoan nói chuyện ngân sách, điểm mấu chốt của vấn đề là liệu bệnh nhân có thực sự tin cổng thông tin này không.',
        },
        {
          en: 'speak volumes',
          ipa: '/spiːk ˈvɑːl.juːmz/',
          vi: 'nói lên rất nhiều điều (thường qua hành động hoặc sự im lặng, không cần giải thích dài)',
          example: 'The fact that zero senior engineers endorsed the memo speaks volumes.',
          exampleVi: 'Việc không có kỹ sư kỳ cựu nào ủng hộ bản ghi nhớ đã nói lên rất nhiều điều.',
        },
      ],
      patterns: [
        {
          en: 'To [cut through the noise] and [call a spade a spade], [the crux of the matter] is simple—and our retention figures [speak volumes].',
          vi: 'Để [gạt bỏ thông tin nhiễu] và [nói thẳng bản chất], [điểm mấu chốt] rất đơn giản—và số liệu giữ chân người dùng [đã nói lên tất cả].',
        },
      ],
      pronunciation: [
        {
          sound: 'crux /krʌks/ · volumes /ˈvɑːl.juːmz/',
          ipa: '/krʌks · ˈvɑːl.juːmz/',
          tip: {
            vi: 'Âm cuối trong "volumes" rung nhẹ thành /z/ (VAHL-yoomz), không đọc thành /s/ hay bỏ mất âm s.',
            en: 'Keep the final "s" voiced as /z/ in "volumes" (VAHL-yoomz) and "crux" crisp as /krʌks/.',
          },
          example: 'cut through · spade · crux · speak volumes',
        },
      ],
      audioLines: [
        'Great speakers cut through the noise with one clear question instead of twenty crowded slides.',
        'At critical reviews, teams respect leaders who call a spade a spade without hostility.',
        'Once you strip away side debates, the crux of the matter becomes remarkably clear.',
        'Sometimes what an organization chooses to fund—or ignore—speaks volumes about its true values.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 câu mở đầu phần phản biện đi thẳng vào "the crux of the matter".',
          en: 'Shadow the 4 lines and record a punchy opening statement centered on "the crux of the matter".',
        },
      ],
      voicePromptEn: 'To cut through the noise and call a spade a spade, the crux of the matter is that customer churn speaks volumes.',
      voicePromptVi: 'Để gạt bỏ nhiễu thông tin và nói thẳng bản chất, mấu chốt vấn đề là tỷ lệ rời bỏ của khách hàng đã nói lên tất cả.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thành ngữ thể hiện sự khiêm tốn trí tuệ & tầm nhìn dài hạn!',
        en: 'Day 4: Intellectual humility, uncharted territory, and perspective!',
      },
    },
    {
      dayNumber: 4,
      slug: 'intellectual-humility-perspective-idioms',
      title: {
        vi: 'Thành ngữ về sự tỉnh táo trí tuệ & tầm nhìn lịch sử',
        en: 'Intellectual Humility & Long-Term Perspective',
      },
      subtitle: {
        vi: 'a cautionary tale, silver bullet, uncharted territory, with the benefit of hindsight',
        en: 'Avoid overclaiming and frame uncertainty with executive wisdom',
      },
      goal: {
        vi: 'Diễn đạt sự thận trọng trước giải pháp thần kỳ, thừa nhận vùng chưa biết và rút bài học quá khứ một cách sâu sắc.',
        en: 'Express nuanced skepticism toward easy fixes and reflect on uncertainty with maturity.',
      },
      intro: {
        vi: 'Sự sắc sảo ở trình độ C1 không phải lúc nào cũng là khẳng định chắc nịch, mà còn là biết nhìn nhận giới hạn: không có "viên đạn bạc" cho mọi bài toán ("no silver bullet"), đang bước vào "vùng đất chưa có bản đồ" ("uncharted territory"), hay nhìn lại "nhờ lợi thế hậu kiểm" ("with the benefit of hindsight").',
        en: 'Mature speakers know how to temper grand claims. Today equips you with four intellectual idioms that signal discernment and humility.',
      },
      vocab: [
        {
          en: 'a cautionary tale',
          ipa: '/ə ˈkɔː.ʃən.er.i teɪl/',
          vi: 'câu chuyện cảnh tỉnh, bài học nhãn tiền cần dè chừng',
          example: 'The rapid collapse of that unhedged lender remains a cautionary tale for fintech founders.',
          exampleVi: 'Sự sụp đổ chóng vánh của tổ chức cho vay thiếu phòng vệ đó vẫn là bài học cảnh tỉnh cho giới sáng lập fintech.',
        },
        {
          en: 'silver bullet',
          ipa: '/ˈsɪl.vɚ ˈbʊl.ɪt/',
          vi: 'viên đạn bạc (giải pháp đơn giản, thần kỳ giải quyết được mọi vấn đề phức tạp)',
          example: 'Artificial intelligence is powerful, yet it is no silver bullet for broken organizational culture.',
          exampleVi: 'Trí tuệ nhân tạo rất mạnh, nhưng không phải viên đạn bạc cho một nền văn hóa tổ chức rạn nứt.',
        },
        {
          en: 'uncharted territory',
          ipa: '/ʌnˈtʃɑːr.t̬ɪd ˈter.ə.tɔːr.i/',
          vi: 'vùng đất chưa được khai phá, lĩnh vực hoàn toàn mới chưa có tiền lệ',
          example: 'Regulating autonomous agents places policymakers in uncharted territory.',
          exampleVi: 'Việc quản lý các tác nhân tự hành đặt nhà hoạch định chính sách vào vùng đất chưa có tiền lệ.',
        },
        {
          en: 'with the benefit of hindsight',
          ipa: '/wɪð ðə ˈben.ə.fɪt əv ˈhaɪnd.saɪt/',
          vi: 'nhìn lại sau khi sự việc đã qua (với góc nhìn hậu kiểm)',
          example: 'With the benefit of hindsight, expanding into three countries simultaneously was premature.',
          exampleVi: 'Nhìn lại sau khi mọi chuyện đã qua, việc mở rộng sang ba quốc gia cùng lúc là quá vội vàng.',
        },
      ],
      patterns: [
        {
          en: 'Because we are entering [uncharted territory], there is no [silver bullet]—and past bubbles serve as [a cautionary tale] clear only [with the benefit of hindsight].',
          vi: 'Vì đang bước vào [vùng chưa có tiền lệ], sẽ không có [viên đạn bạc] nào—và những bong bóng quá khứ là [bài học cảnh tỉnh] chỉ rõ nét khi [nhìn lại về sau].',
        },
      ],
      pronunciation: [
        {
          sound: 'cautionary /ˈkɔː.ʃən.er.i/ · hindsight /ˈhaɪnd.saɪt/',
          ipa: '/ˈkɔː.ʃən.er.i · ˈhaɪnd.saɪt/',
          tip: {
            vi: 'Đọc "cautionary" 4 âm tiết nhẹ (KAW-shuh-ner-ee), nhấn âm đầu KAW; giữ phụ âm /d/ nhẹ ở "hindsight".',
            en: 'Stress KAW in four-beat "KAW-shuh-ner-ee" and keep "HIND-sight" crisp.',
          },
          example: 'cautionary tale · silver bullet · uncharted · hindsight',
        },
      ],
      audioLines: [
        'Whenever someone promises a single silver bullet for a messy crisis, seasoned leaders grow skeptical.',
        'History offers many a cautionary tale of firms mistaking rapid hype for durable demand.',
        'With the benefit of hindsight, early warning signs almost always look obvious.',
        'Yet in real time, innovators must make principled calls inside uncharted territory.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 lời khuyên thận trọng dùng "no silver bullet" và "cautionary tale".',
          en: 'Shadow the 4 lines and record a thoughtful caution using "silver bullet" and "cautionary tale".',
        },
      ],
      voicePromptEn: 'Since we are navigating uncharted territory, there is no silver bullet, and past failures offer a cautionary tale.',
      voicePromptVi: 'Vì ta đang đi vào vùng chưa có tiền lệ nên không có viên đạn bạc nào, và những thất bại quá khứ là bài học cảnh tỉnh.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp bài diễn thuyết 1 phút giàu ẩn dụ & sức thuyết phục!',
        en: 'Day 5: 1-minute keynote weaving intellectual metaphors smoothly!',
      },
    },
    {
      dayNumber: 5,
      slug: 'keynote-metaphors-synthesis',
      title: {
        vi: 'Tổng hợp: Dệt ẩn dụ trí tuệ vào bài diễn thuyết 1 phút',
        en: 'Synthesis: Weaving Metaphors into Keynotes',
      },
      subtitle: {
        vi: 'food for thought, shift the paradigm, stand the test of time, cast doubt on',
        en: 'Deliver an inspiring yet grounded 1-minute keynote excerpt',
      },
      goal: {
        vi: 'Kết hợp khéo léo các ẩn dụ của Tuần 370 để mở đầu, chuyển ý và kết thúc bài nói truyền cảm hứng.',
        en: 'Structure a compelling 1-minute keynote speech anchored by refined intellectual metaphors.',
      },
      intro: {
        vi: 'Một bài diễn thuyết hay cần hình ảnh đọng lại trong tâm trí người nghe sau khi slide tắt. Hôm nay bạn học bốn thành ngữ kết nối mạch nói và thực hành ghép vào bài nói 1 phút.',
        en: 'Memorable keynotes leave listeners with images that outlast the slides. Today pairs four framing idioms with a 1-minute capstone talk.',
      },
      vocab: [
        {
          en: 'food for thought',
          ipa: '/fuːd fɔːr θɔːt/',
          vi: 'điều đáng suy ngẫm, gợi mở tư duy sâu hơn',
          example: 'Her closing question on AI accountability gave the entire panel serious food for thought.',
          exampleVi: 'Câu hỏi kết thúc của cô ấy về trách nhiệm AI đã mang lại nhiều suy ngẫm sâu sắc cho cả hội đồng.',
        },
        {
          en: 'shift the paradigm',
          ipa: '/ʃɪft ðə ˈper.ə.daɪm/',
          vi: 'làm thay đổi hoàn toàn hệ quy chiếu / mô thức tư duy cũ',
          example: 'Preventive diagnostics could shift the paradigm from treating illness to preserving vitality.',
          exampleVi: 'Chẩn đoán dự phòng có thể thay đổi hoàn toàn mô thức từ chữa bệnh sang gìn giữ sức khỏe.',
        },
        {
          en: 'stand the test of time',
          ipa: '/stænd ðə test əv taɪm/',
          vi: 'đứng vững trước thử thách của thời gian (bền vững lâu dài)',
          example: 'Clear design principles stand the test of time long after visual trends fade.',
          exampleVi: 'Những nguyên tắc thiết kế rõ ràng sẽ đứng vững qua thời gian rất lâu sau khi các trào lưu thị giác lụi tàn.',
        },
        {
          en: 'cast doubt on',
          ipa: '/kæst daʊt ɑːn/',
          vi: 'làm dấy lên nghi ngờ về tính xác thực hoặc độ tin cậy',
          example: 'Conflicting lab measurements cast doubt on the team’s initial battery efficiency claim.',
          exampleVi: 'Các phép đo đối lập trong phòng thí nghiệm đã làm dấy lên nghi ngờ về tuyên bố hiệu suất pin ban đầu.',
        },
      ],
      patterns: [
        {
          en: 'While fresh findings [cast doubt on] old assumptions, ideas that [shift the paradigm] and [stand the test of time] always offer rich [food for thought].',
          vi: 'Trong khi phát hiện mới [làm dấy lên nghi ngờ] về giả định cũ, những tư tưởng [thay đổi mô thức] và [bền vững qua thời gian] luôn mang lại nhiều [suy ngẫm sâu sắc].',
        },
      ],
      pronunciation: [
        {
          sound: 'paradigm /ˈper.ə.daɪm/ · doubt /daʊt/',
          ipa: '/ˈper.ə.daɪm · daʊt/',
          tip: {
            vi: 'Chữ "g" trong "paradigm" và chữ "b" trong "doubt" đều câm hoàn toàn: PER-uh-dime, DOWT.',
            en: 'Both "g" in "paradigm" (PER-uh-dime) and "b" in "doubt" (DOWT) are completely silent.',
          },
          example: 'food for thought · paradigm · test of time · doubt',
        },
      ],
      audioLines: [
        'Truly transformative breakthroughs rarely just tweak tools; they shift the paradigm altogether.',
        'Even so, real progress invites scrutiny—fresh evidence should freely cast doubt on fragile dogma.',
        'At this watershed moment, the principles that stand the test of time prioritize human dignity.',
        'Let us leave today with that food for thought before deciding which risks are worth taking.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý âm câm trong "paradigm" và "doubt", rồi tự thu âm bài nói 1 phút giàu ẩn dụ.',
          en: 'Shadow the 4 lines checking silent letters in "paradigm" and "doubt", then record a 1-minute keynote clip.',
        },
      ],
      voicePromptEn: 'Data that casts doubt on old habits can shift the paradigm and leave leaders with lasting food for thought.',
      voicePromptVi: 'Dữ liệu làm dấy lên nghi ngờ về thói quen cũ có thể thay đổi mô thức và để lại cho lãnh đạo nhiều suy ngẫm sâu sắc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây ứng biến thành ngữ sắc bén khi hỏi–đáp!',
        en: 'Day 6: 8-second Speed Drill deploying rhetorical idioms in Q&A!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week370-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Thành ngữ & Ẩn dụ trong Hỏi–Đáp',
        en: 'Speed Drill: Rhetorical Framing on Your Feet',
      },
      subtitle: {
        vi: 'a zero-sum game, move the needle, connect the dots, read between the lines',
        en: 'Answer tough panel questions memorably within 8 seconds',
      },
      goal: {
        vi: 'Ứng biến nhanh bằng ẩn dụ sắc sảo khi phản biện quan điểm "được–mất", đo tác động thực chất hay đọc hàm ý ẩn.',
        en: 'Deploy vivid intellectual idioms automatically during rapid Q&A exchanges.',
      },
      intro: {
        vi: 'Khi ngồi ghế diễn giả trong phần Hỏi–Đáp (Q&A), bạn không có thời gian mở sổ ghi chép. Hãy luyện 4 ẩn dụ cực đắt giá và phản xạ trả lời dứt khoát trong 8 giây!',
        en: 'Live Q&A rewards concise, vivid framing. Drill four high-impact idioms and answer three sharp prompts in 8 seconds.',
      },
      vocab: [
        {
          en: 'a zero-sum game',
          ipa: '/ə ˌzɪr.oʊ.sʌm ˈɡeɪm/',
          vi: 'trò chơi tổng bằng không (bên này được bao nhiêu thì bên kia mất bấy nhiêu)',
          example: 'Regional trade need not be a zero-sum game; shared infrastructure expands value for everyone.',
          exampleVi: 'Thương mại khu vực không nhất thiết là trò chơi tổng bằng không; hạ tầng chung giúp mở rộng giá trị cho mọi bên.',
        },
        {
          en: 'move the needle',
          ipa: '/muːv ðə ˈniː.dəl/',
          vi: 'tạo ra chuyển biến rõ rệt, tác động đo đếm được',
          example: 'Cosmetic tweaks to the homepage barely moved the needle on subscriber retention.',
          exampleVi: 'Những chỉnh sửa bề mặt trên trang chủ hầu như không tạo ra chuyển biến nào về tỷ lệ giữ chân thuê bao.',
        },
        {
          en: 'connect the dots',
          ipa: '/kəˈnekt ðə dɑːts/',
          vi: 'xâu chuỗi các dữ kiện rời rạc để nhìn ra bức tranh toàn cảnh',
          example: 'Once investigators connected the dots across three regions, the supply bottleneck became obvious.',
          exampleVi: 'Khi điều tra viên xâu chuỗi các dữ kiện từ ba khu vực, điểm nghẽn nguồn cung hiện ra rõ mồn một.',
        },
        {
          en: 'read between the lines',
          ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
          vi: 'đọc hiểu ẩn ý đằng sau câu chữ không nói thẳng',
          example: 'Reading between the lines of the press release, leadership clearly expects slower hiring ahead.',
          exampleVi: 'Đọc ẩn ý sau thông cáo báo chí, rõ ràng ban lãnh đạo dự báo tốc độ tuyển dụng sắp tới sẽ chậm lại.',
        },
      ],
      patterns: [
        {
          en: 'Once you [connect the dots] and [read between the lines], it is clear this is not [a zero-sum game], yet only bold changes will [move the needle].',
          vi: 'Khi bạn [xâu chuỗi dữ kiện] và [đọc ra ẩn ý], rõ ràng đây không phải [trò chơi tổng bằng không], nhưng chỉ thay đổi táo bạo mới [tạo chuyển biến rõ rệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'zero-sum /ˌzɪr.oʊˈsʌm/ · needle /ˈniː.dəl/',
          ipa: '/ˌzɪr.oʊˈsʌm · ˈniː.dəl/',
          tip: {
            vi: 'Đọc rõ phụ âm đầu /n/ và nguyên âm dài /iː/ trong "needle" (NEE-dul), kết thúc bằng âm /l/ tối.',
            en: 'Hold the long /iː/ in "needle" (NEE-dul) and keep "sum" crisp as /sʌm/.',
          },
          example: 'zero-sum · needle · connect · between the lines',
        },
      ],
      audioLines: [
        'Growth partnerships thrive when leaders reject the mindset of a zero-sum game.',
        'Busywork feels productive, yet rarely moves the needle on customer loyalty.',
        'Great analysts connect the dots across seemingly unrelated quarterly reports.',
        'In diplomatic briefings, you often have to read between the lines to spot real concern.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và thu âm lại câu trả lời tự tin nhất.',
          en: 'Complete all 3 Speed Drill questions within 8 seconds and record your sharpest answer.',
        },
      ],
      voicePromptEn: 'Once we connect the dots, we see that safety and speed are not a zero-sum game—smart design moves the needle for both.',
      voicePromptVi: 'Khi xâu chuỗi dữ kiện, ta thấy an toàn và tốc độ không phải trò chơi tổng bằng không—thiết kế thông minh tạo chuyển biến cho cả hai.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm & Hỏi–Đáp cấp cao cùng Điều phối viên!',
        en: 'Day 7: Role-Play an Executive Fireside Chat & Panel Q&A!',
      },
      speedDrill: [
        {
          id: 'w370-sd1',
          promptEn: 'A panelist says giving workers flexibility automatically hurts company output. Challenge that framing.',
          promptVi: 'Một diễn giả nói trao sự linh hoạt cho nhân viên tất yếu làm giảm năng suất công ty. Phản biện khung tư duy đó.',
          sampleAnswerEn: 'Flexibility and output are not a zero-sum game; once you connect the dots, autonomy actually moves the needle on retention.',
          sampleAnswerVi: 'Sự linh hoạt và năng suất không phải trò chơi tổng bằng không; khi xâu chuỗi dữ liệu, quyền tự chủ thực chất giúp giữ chân nhân sự.',
          targetSeconds: 8,
        },
        {
          id: 'w370-sd2',
          promptEn: 'The CEO’s memo says "We are exploring strategic pacing adjustments." Help a teammate decode it.',
          promptVi: 'Thông báo của CEO viết "Ta đang xem xét điều chỉnh nhịp độ chiến lược." Giải mã cho đồng nghiệp hiểu.',
          sampleAnswerEn: 'If you read between the lines, that speaks volumes—expansion is slowing down and those cuts may be the tip of the iceberg.',
          sampleAnswerVi: 'Nếu đọc ra ẩn ý, câu đó nói lên rất nhiều điều—tốc độ mở rộng đang chậm lại và có thể mới là phần nổi tảng băng.',
          targetSeconds: 8,
        },
        {
          id: 'w370-sd3',
          promptEn: 'Your team wants to launch twenty tiny UI tweaks instead of fixing slow checkout speed. Push for focus.',
          promptVi: 'Nhóm muốn tung hai mươi chỉnh sửa giao diện nhỏ thay vì sửa tốc độ thanh toán chậm. Thúc đẩy sự tập trung.',
          sampleAnswerEn: 'Let us cut through the noise and tackle the crux of the matter—checkout speed is what truly moves the needle.',
          sampleAnswerVi: 'Hãy gạt bỏ nhiễu thông tin và xử lý đúng mấu chốt—tốc độ thanh toán mới là thứ tạo chuyển biến rõ rệt.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week370-fireside-panel-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm Lãnh đạo & Hỏi–Đáp (Fireside Chat)',
        en: 'Role-Play: Executive Fireside Chat & Panel Q&A',
      },
      subtitle: {
        vi: 'weather the storm, bridge the divide, set a precedent, raise the bar',
        en: '6-turn keynote Q&A with Moderator Claire',
      },
      goal: {
        vi: 'Trả lời tọa đàm 6 lượt đầy sức thuyết phục, dùng ẩn dụ trí tuệ tự nhiên để bàn về đổi mới, tiền lệ và chuẩn mực ngành.',
        en: 'Shine in a 6-turn executive fireside chat using Week 370 metaphors cleanly and persuasively.',
      },
      intro: {
        vi: 'Bạn là khách mời diễn giả trong buổi tọa đàm trực tiếp do nhà báo Claire điều phối. Khán giả đang đặt những câu hỏi hóc búa về trí tuệ nhân tạo, niềm tin thị trường và chuẩn mực đạo đức. Hãy tỏa sáng với ngôn ngữ C1 đầy hình ảnh!',
        en: 'You are the featured speaker in a live fireside chat moderated by Claire. Respond to tough audience questions with crisp metaphors, poise, and intellectual depth.',
      },
      vocab: [
        {
          en: 'weather the storm',
          ipa: '/ˈweð.ɚ ðə stɔːrm/',
          vi: 'vượt qua cơn bão / giai đoạn khủng hoảng cam go',
          example: 'Organizations with transparent reserves are best equipped to weather the storm.',
          exampleVi: 'Những tổ chức có nguồn dự phòng minh bạch là những đơn vị đủ sức vượt qua cơn bão khủng hoảng nhất.',
        },
        {
          en: 'bridge the divide',
          ipa: '/brɪdʒ ðə dɪˈvaɪd/',
          vi: 'bắc nhịp cầu thu hẹp chia rẽ giữa hai phe hoặc hai thế hệ',
          example: 'Community forums helped bridge the divide between local residents and tech planners.',
          exampleVi: 'Các diễn đàn cộng đồng đã giúp bắc cầu thu hẹp chia rẽ giữa cư dân địa phương và nhóm quy hoạch công nghệ.',
        },
        {
          en: 'set a precedent',
          ipa: '/set ə ˈpres.ə.dənt/',
          vi: 'tạo ra tiền lệ (làm chuẩn tham chiếu cho các trường hợp tương lai)',
          example: 'Publishing third-party safety audits early will set a precedent across the industry.',
          exampleVi: 'Công bố sớm kết quả kiểm toán an toàn từ bên thứ ba sẽ tạo tiền lệ tốt cho toàn ngành.',
        },
        {
          en: 'raise the bar',
          ipa: '/reɪz ðə bɑːr/',
          vi: 'nâng cao tiêu chuẩn, đặt mức chuẩn mực mới cao hơn',
          example: 'Instead of racing to the bottom on price, flagship builders chose to raise the bar on durability.',
          exampleVi: 'Thay vì chạy đua giảm giá xuống đáy, các nhà sản xuất đầu ngành chọn nâng cao chuẩn mực về độ bền.',
        },
      ],
      patterns: [
        {
          en: 'To [weather the storm] and [bridge the divide], leaders must [set a precedent] that [raises the bar] for the whole sector.',
          vi: 'Để [vượt qua cơn bão] và [thu hẹp chia rẽ], các nhà lãnh đạo phải [tạo tiền lệ] giúp [nâng tầm chuẩn mực] cho toàn ngành.',
        },
      ],
      pronunciation: [
        {
          sound: 'precedent /ˈpres.ə.dənt/ · divide /dɪˈvaɪd/',
          ipa: '/ˈpres.ə.dənt · dɪˈvaɪd/',
          tip: {
            vi: 'Đọc "precedent" với nguyên âm /e/ ngắn ở âm đầu (PRES-uh-dent), khác hẳn với "president" (PREZ-uh-dent).',
            en: 'Keep /s/ in "PRES-i-dent" ("precedent") distinct from /z/ in "PREZ-i-dent" ("president").',
          },
          example: 'weather the storm · divide · precedent · raise the bar',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Welcome to the stage! With rapid AI disruption, many executives feel we are entering uncharted territory.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Thank you, Claire. This truly is a watershed moment, yet technology remains a double-edged sword.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Some critics claim automation and human talent are locked in a zero-sum game. How do you respond?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let us cut through the noise: tools alone are no silver bullet, and smart training can bridge the divide.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'What keeps companies from cutting ethical corners just to weather the storm during tighter budgets?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Skipping safeguards puts firms on a slippery slope—publishing open audits will set a precedent and raise the bar.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Claire và thu âm bài phát biểu kết thúc 1 phút thật truyền cảm.',
          en: 'Complete all 6 fireside chat turns with Claire and record a 1-minute closing keynote statement.',
        },
      ],
      voicePromptEn: 'This watershed moment gives us a chance to bridge the divide, set a precedent, and raise the bar on trust.',
      voicePromptVi: 'Thời khắc bước ngoặt này trao cho ta cơ hội thu hẹp chia rẽ, tạo tiền lệ mới và nâng cao chuẩn mực niềm tin.',
      nextDayTeaser: {
        vi: 'Tuần 371: Chuyển đổi văn phong (Register Shifting): Thân mật ↔ Trang trọng!',
        en: 'Week 371: Register Shifting: Casual to Formal Mastery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi tọa đàm trực tiếp cùng Điều phối viên Claire: bạn trả lời các câu hỏi hóc búa bằng ẩn dụ trí tuệ C1.',
          en: 'Live executive fireside chat with Moderator Claire on AI disruption, ethics, and leadership.',
        },
        partnerName: 'Claire',
        learnerRole: 'Diễn giả Khách mời (Keynote Guest)',
        lines: [
          {
            speaker: 'partner',
            en: 'Our audience is wondering: has generative AI truly created a watershed moment, or is the hype blurring the lines of reality?',
            vi: 'Khán giả đang tự hỏi: AI tạo sinh có thực sự tạo ra bước ngoặt, hay sự thổi phồng đang làm mờ ranh giới thực tế?',
          },
          {
            speaker: 'learner',
            en: 'To call a spade a spade, it is a double-edged sword—powerful enough to shift the paradigm, yet no silver bullet for flawed workflows.',
            vi: 'Nói thẳng bản chất thì nó là con dao hai lưỡi—đủ mạnh để thay đổi mô thức, nhưng không phải viên đạn bạc cho quy trình vốn dĩ lỗi.',
            hint: {
              vi: 'Dùng "call a spade a spade", "double-edged sword", "shift the paradigm", "silver bullet".',
              en: 'Use "call a spade a spade", "double-edged sword", "shift the paradigm", and "silver bullet".',
            },
          },
          {
            speaker: 'partner',
            en: 'Many workers fear rapid automation is a zero-sum game where efficiency comes straight out of human livelihoods.',
            vi: 'Nhiều người lao động lo tự động hóa nhanh là trò chơi tổng bằng không khi hiệu suất đánh đổi thẳng bằng sinh kế con người.',
          },
          {
            speaker: 'learner',
            en: 'Once we connect the dots, upskilling can bridge the divide and move the needle for both productivity and meaningful careers.',
            vi: 'Khi xâu chuỗi dữ kiện, đào tạo nâng cao kỹ năng có thể thu hẹp chia rẽ và tạo chuyển biến cho cả năng suất lẫn sự nghiệp bền vững.',
            hint: {
              vi: 'Dùng "connect the dots", "bridge the divide", "move the needle".',
              en: 'Use "connect the dots", "bridge the divide", and "move the needle".',
            },
          },
          {
            speaker: 'partner',
            en: 'Still, several data breaches this year cast doubt on self-regulation. Are those glitches just the tip of the iceberg?',
            vi: 'Tuy vậy, vài vụ rò rỉ dữ liệu năm nay làm dấy lên nghi ngờ về cơ chế tự quản. Liệu đó có mới là phần nổi tảng băng?',
          },
          {
            speaker: 'learner',
            en: 'Unchecked shortcuts definitely create a slippery slope, which is why independent audits must set a precedent and raise the bar to stand the test of time.',
            vi: 'Việc đi tắt thiếu kiểm soát chắc chắn tạo con dốc trơn trượt, đó là lý do kiểm toán độc lập phải tạo tiền lệ và nâng cao chuẩn mực để đứng vững qua thời gian.',
            hint: {
              vi: 'Dùng "slippery slope", "set a precedent", "raise the bar", "stand the test of time".',
              en: 'Use "slippery slope", "set a precedent", "raise the bar", and "stand the test of time".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w370-c1',
          label: { vi: 'Dùng ẩn dụ đúng ngữ cảnh học thuật/diễn thuyết', en: 'Register-Appropriate Metaphors' },
          description: { vi: 'Chọn lọc thành ngữ trí tuệ tinh tế, không lạm dụng sáo ngữ bình dân.', en: 'Deployed intellectual idioms naturally without sounding forced or cliché.' },
          maxPoints: 5,
        },
        {
          id: 'w370-c2',
          label: { vi: 'Chiều sâu lập luận & tính cân bằng', en: 'Balanced Nuance & Synthesis' },
          description: { vi: 'Biết thừa nhận tính hai mặt, bác bỏ tư duy tổng bằng không và chốt thông điệp rõ.', en: 'Framed complexity, rejected false dichotomies, and landed clear takeaways.' },
          maxPoints: 5,
        },
        {
          id: 'w370-c3',
          label: { vi: 'Nhịp điệu diễn thuyết & phát âm', en: 'Keynote Pacing & Pronunciation' },
          description: { vi: 'Ngắt nghỉ hợp lý quanh ẩn dụ chính, phát âm chuẩn các từ có âm câm (sword, paradigm, doubt).', en: 'Paused effectively around key metaphors and nailed silent-letter words.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_371 = buildWeekLessons({
  weekNumber: 371,
  level: 'Level B2→C1',
  weekTitleVi: 'Chuyển đổi văn phong (Register Shifting): Thân mật ↔ Trang trọng',
  weekTitleEn: 'Register Shifting: Casual to Formal Mastery',
  days: [
    {
      dayNumber: 1,
      slug: 'casual-chat-vs-executive-summary',
      title: {
        vi: 'Nâng cấp từ tin nhắn nội bộ lên văn phong báo cáo điều hành',
        en: 'From Casual Team Chat to Executive Summary',
      },
      subtitle: {
        vi: 'investigate thoroughly, compromise integrity, initiate formally, substantial volume',
        en: 'Swap everyday phrases for polished C1 formal equivalents',
      },
      goal: {
        vi: 'Nhận diện và chuyển đổi trôi chảy giữa ngôn ngữ trò chuyện thân mật với đồng nghiệp và văn phong báo cáo trang trọng cho lãnh đạo.',
        en: 'Shift smoothly between informal colleague chat and crisp executive reporting register.',
      },
      intro: {
        vi: 'Dấu ấn rõ nhất của người đạt chuẩn C1 là làm chủ văn phong (register): nói chuyện phiếm với bạn thân không cứng nhắc, nhưng viết email cho ban giám đốc hay trình bày hội đồng lại không bị xuồng sã. Tuần 371 rèn luyện kỹ năng chuyển số văn phong linh hoạt.',
        en: 'True C1 mastery means matching tone to audience—conversational with peers, yet effortlessly polished in executive memos and boardrooms. Week 371 trains instant register shifting.',
      },
      vocab: [
        {
          en: 'investigate thoroughly',
          ipa: '/ɪnˈves.tɪ.ɡeɪt ˈθɜːr.oʊ.li/',
          vi: 'điều tra/xem xét kỹ lưỡng (nâng cấp trang trọng cho "look into")',
          example: 'Our compliance team will investigate the billing discrepancy thoroughly before Friday.',
          exampleVi: 'Đội ngũ tuân thủ sẽ điều tra kỹ lưỡng sai lệch thanh toán trước thứ Sáu.',
        },
        {
          en: 'compromise',
          ipa: '/ˈkɑːm.prə.maɪz/',
          vi: 'làm tổn hại, làm suy yếu chất lượng/uy tín (nâng cấp cho "mess up")',
          example: 'Rushing software testing could compromise system reliability during peak traffic.',
          exampleVi: 'Đốt cháy giai đoạn kiểm thử phần mềm có thể làm tổn hại độ ổn định hệ thống vào giờ cao điểm.',
        },
        {
          en: 'initiate',
          ipa: '/ɪˈnɪʃ.i.eɪt/',
          vi: 'khởi xướng, bắt đầu chính thức (nâng cấp cho "get the ball rolling")',
          example: 'Legal will initiate the vendor onboarding audit as soon as signatures clear.',
          exampleVi: 'Bộ phận pháp lý sẽ khởi động quy trình kiểm toán đối tác ngay khi hoàn tất chữ ký.',
        },
        {
          en: 'considerable',
          ipa: '/kənˈsɪd.ɚ.ə.bəl/',
          vi: 'đáng kể, rất lớn (nâng cấp trang trọng cho "a lot of / huge")',
          example: 'Migrating legacy databases required considerable coordination across three time zones.',
          exampleVi: 'Việc di chuyển cơ sở dữ liệu cũ đòi hỏi sự phối hợp đáng kể qua ba múi giờ.',
        },
      ],
      patterns: [
        {
          en: 'Casual: "We had a lot of bugs, so let’s look into it before we mess up launch." → Formal: "Given [considerable] defects, we must [investigate thoroughly] so we do not [compromise] release quality as we [initiate] rollout."',
          vi: 'Thân mật: "Có nhiều lỗi quá, để xem kỹ kẻo hỏng ngày ra mắt." → Trang trọng: "Trước các lỗi [đáng kể], ta cần [điều tra kỹ lưỡng] để không [làm tổn hại] chất lượng khi [khởi động] triển khai."',
        },
      ],
      pronunciation: [
        {
          sound: 'thoroughly /ˈθɜːr.oʊ.li/ · initiate /ɪˈnɪʃ.i.eɪt/',
          ipa: '/ˈθɜːr.oʊ.li · ɪˈnɪʃ.i.eɪt/',
          tip: {
            vi: '"Thoroughly" chỉ có 3 âm tiết (THUR-oh-lee), mở đầu bằng âm /θ/ nhẹ và tuyệt đối không đọc "ough" thành âm /uː/.',
            en: 'Keep "thoroughly" to three crisp beats (THUR-oh-lee), not "threw-ly", and stress NI in "i-NI-ti-ate".',
          },
          example: 'investigate · thoroughly · compromise · initiate',
        },
      ],
      audioLines: [
        'On Slack, you might type, "Let us look into this glitch before it messes up Friday’s launch."',
        'In an executive briefing, shift up: "We will investigate this anomaly thoroughly so it does not compromise launch."',
        'Similarly, "get the ball rolling" becomes "initiate formal onboarding" in client-facing correspondence.',
        'Replacing "a lot of pressure" with "considerable pressure" immediately elevates your credibility.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm chuyển câu thân mật: "We got a lot of feedback, so let’s get the ball rolling" sang văn phong trang trọng.',
          en: 'Listen and record a formal upgrade of: "We got a lot of feedback, so let us get the ball rolling."',
        },
      ],
      voicePromptEn: 'Because the change entails considerable risk, we will investigate thoroughly before we initiate deployment.',
      voicePromptVi: 'Vì thay đổi này tiềm ẩn rủi ro đáng kể, chúng tôi sẽ điều tra kỹ lưỡng trước khi khởi động triển khai.',
      nextDayTeaser: {
        vi: 'Ngày 2: Làm mềm lời phê bình thẳng thừng & bài nghe phân biệt văn phong C1!',
        en: 'Day 2: Softening blunt requests into tactful executive phrasing plus quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'softening-blunt-requests-feedback',
      title: {
        vi: 'Chuyển văn phong: Làm mềm góp ý gắt thành phản hồi ngoại giao',
        en: 'Softening Blunt Requests & Executive Feedback',
      },
      subtitle: {
        vi: 'kindly revisit, warrant clarification, experience slippage, infeasible at present',
        en: 'Recognize and transform blunt phrasing into diplomatic C1 feedback',
      },
      goal: {
        vi: 'Nghe nhận diện sự khác biệt giữa câu nói sỗ sàng và cách diễn đạt ngoại giao sắc sảo khi báo trễ hoặc từ chối.',
        en: 'Distinguish blunt vs. diplomatic phrasing and reframe tough updates tactfully.',
      },
      intro: {
        vi: 'Nói "You made a mistake" hay "No way we can finish" dễ gây phòng thủ ở môi trường quốc tế. Hôm nay bạn luyện nghe và làm bài kiểm tra 3 câu về nghệ thuật chuyển hóa câu nói thẳng thừng thành thông điệp lịch thiệp mà vẫn dứt khoát.',
        en: 'Blunt feedback often triggers defensiveness across cultures. Today trains you to hear and reframe sharp remarks into firm, diplomatic C1 language.',
      },
      vocab: [
        {
          en: 'kindly revisit',
          ipa: '/ˈkaɪnd.li ˌriːˈvɪz.ɪt/',
          vi: 'vui lòng xem xét lại (thay cho "you need to fix this")',
          example: 'Could your team kindly revisit the Q3 assumptions on slide four before tomorrow’s board pack?',
          exampleVi: 'Nhóm bạn vui lòng xem xét lại các giả định quý 3 ở trang bốn trước khi gửi bộ tài liệu hội đồng ngày mai được không?',
        },
        {
          en: 'warrant clarification',
          ipa: '/ˈwɔːr.ənt ˌkler.ə.fəˈkeɪ.ʃən/',
          vi: 'cần được làm rõ thêm (thay cho "that makes no sense")',
          example: 'Two figures in the reconciliation appendix appear inconsistent and warrant clarification.',
          exampleVi: 'Hai số liệu trong phụ lục đối chiếu có vẻ chưa nhất quán và cần được làm rõ thêm.',
        },
        {
          en: 'experience slippage',
          ipa: '/ɪkˈspɪr.i.əns ˈslɪp.ɪdʒ/',
          vi: 'bị trượt tiến độ (cách nói chuẩn xác, chuyên nghiệp thay cho "we’re super behind")',
          example: 'Due to customs inspections, phase two may experience slight schedule slippage.',
          exampleVi: 'Do khâu kiểm tra hải quan, giai đoạn hai có thể bị trượt nhẹ tiến độ.',
        },
        {
          en: 'infeasible at present',
          ipa: '/ɪnˈfiː.zə.bəl æt ˈprez.ənt/',
          vi: 'hiện chưa khả thi (thay cho "no way / impossible")',
          example: 'Adding custom hardware integrations within ten days is infeasible at present.',
          exampleVi: 'Việc tích hợp phần cứng tùy chỉnh trong vòng mười ngày hiện chưa khả thi.',
        },
      ],
      patterns: [
        {
          en: 'While this timeline appears [infeasible at present] as we [experience slippage], several assumptions [warrant clarification]—could we [kindly revisit] scope?',
          vi: 'Dù tiến độ này [hiện chưa khả thi] khi ta đang [trượt lịch], một vài giả định cũng [cần được làm rõ]—chúng ta có thể [xem xét lại] phạm vi không?',
        },
      ],
      pronunciation: [
        {
          sound: 'infeasible /ɪnˈfiː.zə.bəl/ · slippage /ˈslɪp.ɪdʒ/',
          ipa: '/ɪnˈfiː.zə.bəl · ˈslɪp.ɪdʒ/',
          tip: {
            vi: 'Đọc "infeasible" nhấn âm 2 FEE với âm /z/ hữu thanh (in-FEE-zuh-bul); "slippage" kết thúc bằng /ɪdʒ/ nhẹ.',
            en: 'Stress FEE with voiced /z/ in "in-FEA-si-ble" and finish "slippage" with soft /ɪdʒ/.',
          },
          example: 'revisit · warrant · slippage · infeasible',
        },
      ],
      audioLines: [
        'Instead of writing "Your numbers make no sense," say "A few figures warrant clarification."',
        'Rather than telling a partner "Fix this section," invite them to "kindly revisit the draft."',
        'When a project falls behind, executives report that the timeline is experiencing moderate slippage.',
        'And when a request exceeds capacity, "infeasible at present" sounds firmer and far politer than "no way."',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu trắc nghiệm chuyển đổi văn phong và thu âm 1 lời báo trễ tiến độ thật lịch thiệp.',
          en: 'Listen, complete the 3-item register quiz, and record a tactful update on a delayed milestone.',
        },
      ],
      voicePromptEn: 'Several budget items warrant clarification, and expanding scope this month is infeasible at present.',
      voicePromptVi: 'Một số hạng mục ngân sách cần được làm rõ thêm, và việc mở rộng phạm vi trong tháng này hiện chưa khả thi.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nâng cấp từ nối & động từ sang văn phong học thuật – pháp lý chuẩn xác!',
        en: 'Day 3: Academic & legal register upgrades for essays and memos!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng phát ngôn và chọn cách diễn giải hoặc lựa chọn chuyển văn phong chính xác nhất.',
          en: 'Listen to each statement and select the most accurate register interpretation.',
        },
        items: [
          {
            id: 'w371-d2-q1',
            audioText: 'Rather than saying "We are totally behind," write "Shipping milestones are experiencing two-week slippage."',
            question: {
              vi: 'Cụm từ nào dùng để thay thế văn phong thân mật cho việc chậm tiến độ?',
              en: 'Which phrase formally replaces the casual expression "totally behind"?',
            },
            options: [
              'Experiencing two-week slippage',
              'Canceling shipping milestones permanently',
              'Doubling the delivery fleet immediately',
              'Ignoring the client timeline altogether',
            ],
            correctIndex: 0,
            explanation: {
              vi: '"Experiencing slippage" là cách báo cáo trượt tiến độ chuyên nghiệp trong quản trị dự án.',
              en: '"Experiencing slippage" is the standard formal project-management phrase for falling behind schedule.',
            },
          },
          {
            id: 'w371-d2-q2',
            audioText: 'To soften "This chart is completely wrong," tell the analyst that the revenue figures warrant clarification.',
            question: {
              vi: 'Mục đích của cụm "warrant clarification" trong ngữ cảnh này là gì?',
              en: 'What is the purpose of saying figures "warrant clarification"?',
            },
            options: [
              'To praise the analyst for flawless formatting',
              'To flag questionable data diplomatically without attacking the author',
              'To delete the entire revenue section before the meeting',
              'To demand an immediate disciplinary review',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Warrant clarification" giúp chỉ ra số liệu nghi vấn một cách lịch sự, khách quan mà không công kích cá nhân.',
              en: 'It flags unclear or inconsistent numbers diplomatically without sounding confrontational.',
            },
          },
          {
            id: 'w371-d2-q3',
            audioText: 'A client demands free weekend support tomorrow; saying "It is infeasible at present" keeps the refusal professional.',
            question: {
              vi: 'Vì sao nên dùng "infeasible at present" thay vì "no way"?',
              en: 'Why does the speaker recommend "infeasible at present" over "no way"?',
            },
            options: [
              'It promises free weekend support starting next Monday',
              'It declines the request firmly while preserving a respectful tone',
              'It invites the client to negotiate an unpaid trial',
              'It transfers responsibility to another department',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Infeasible at present" giúp từ chối dứt khoát yêu cầu bất khả thi mà vẫn giữ thái độ tôn trọng chuyên nghiệp.',
              en: 'It conveys a clear refusal while maintaining professional respect.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'academic-legal-precision-upgrades',
      title: {
        vi: 'Nâng cấp văn phong Học thuật & Pháp lý chuẩn C1',
        en: 'Academic & Legal Precision Upgrades',
      },
      subtitle: {
        vi: 'substantiate, stemming from, notwithstanding, pertaining to',
        en: 'Elevate essays, briefs, and policy memos effortlessly',
      },
      goal: {
        vi: 'Thay thế các từ nối và động từ phổ thông ("show", "because of", "even though", "about") bằng cấu trúc học thuật – pháp lý chuẩn xác.',
        en: 'Upgrade basic connectors and verbs into formal C1 academic and legal phrasing.',
      },
      intro: {
        vi: 'Khi viết luận C1, báo cáo kiểm toán hay hợp đồng, việc lặp đi lặp lại "show", "because of", "even though" hay "about" khiến bài viết kém sắc. Hôm nay bạn nắm vững bốn từ nâng cấp cực đắt giá.',
        en: 'Formal reports and essays shine when basic connectors give way to precise structure. Today upgrades four everyday words into formal C1 powerhouses.',
      },
      vocab: [
        {
          en: 'demonstrate conclusively',
          ipa: '/ˈdem.ən.streɪt kənˈkluː.sɪv.li/',
          vi: 'chứng minh một cách thuyết phục không thể chối cãi (nâng cấp cho "clearly show")',
          example: 'Longitudinal trials demonstrate conclusively that early intervention lowers hospital readmissions.',
          exampleVi: 'Các thử nghiệm dài hạn chứng minh rõ ràng rằng can thiệp sớm giúp giảm tỷ lệ tái nhập viện.',
        },
        {
          en: 'stemming from',
          ipa: '/ˈstem.ɪŋ frʌm/',
          vi: 'bắt nguồn từ, phát sinh từ (nâng cấp cho "because of")',
          example: 'Delays stemming from incomplete customs paperwork affected twelve regional shipments.',
          exampleVi: 'Sự chậm trễ bắt nguồn từ hồ sơ hải quan thiếu sót đã ảnh hưởng tới mười hai lô hàng khu vực.',
        },
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪðˈstæn.dɪŋ/',
          vi: 'mặc dù, bất chấp (nâng cấp trang trọng cho "even though / despite")',
          example: 'Notwithstanding initial budget cuts, the research division filed fourteen patents.',
          exampleVi: 'Bất chấp việc cắt giảm ngân sách ban đầu, bộ phận nghiên cứu vẫn nộp được mười bốn bằng sáng chế.',
        },
        {
          en: 'pertaining to',
          ipa: '/pɚˈteɪ.nɪŋ tuː/',
          vi: 'liên quan trực tiếp tới (nâng cấp cho "about")',
          example: 'All inquiries pertaining to intellectual property licensing should be directed to legal counsel.',
          exampleVi: 'Mọi thắc mắc liên quan tới cấp phép sở hữu trí tuệ cần được chuyển tới cố vấn pháp lý.',
        },
      ],
      patterns: [
        {
          en: '[Notwithstanding] obstacles [stemming from] tighter rules, audits [pertaining to] safety [demonstrate conclusively] that standards improved.',
          vi: '[Bất chấp] trở ngại [bắt nguồn từ] quy định siết chặt, các cuộc kiểm toán [liên quan tới] an toàn [chứng minh rõ] rằng tiêu chuẩn đã được nâng cao.',
        },
      ],
      pronunciation: [
        {
          sound: 'notwithstanding /ˌnɑːt.wɪðˈstæn.dɪŋ/ · pertaining /pɚˈteɪ.nɪŋ/',
          ipa: '/ˌnɑːt.wɪðˈstæn.dɪŋ · pɚˈteɪ.nɪŋ/',
          tip: {
            vi: 'Đọc "notwithstanding" có nhấn chính ở STAN (not-with-STAN-ding) và giữ âm /ð/ hữu thanh nhẹ ở "with".',
            en: 'Place main stress on STAN in "not-with-STAN-ding" and TAIN in "per-TAIN-ing".',
          },
          example: 'conclusively · stemming from · notwithstanding · pertaining',
        },
      ],
      audioLines: [
        'In formal writing, "because of bad weather" elevates cleanly to "delays stemming from severe weather."',
        'Replace "about privacy rules" with "clauses pertaining to data protection" for crisp legal clarity.',
        'Use "notwithstanding" to acknowledge strong counterarguments without weakening your thesis.',
        'Finally, "demonstrate conclusively" carries far greater authority than "clearly show."',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm chuyển câu: "Even though it rained, the delays because of traffic showed we need backup plans" sang văn phong trang trọng.',
          en: 'Listen and record a formal upgrade of: "Even though costs rose, issues because of late data showed we need audits."',
        },
      ],
      voicePromptEn: 'Notwithstanding headwinds stemming from new tariffs, metrics pertaining to retention demonstrate conclusively that quality wins.',
      voicePromptVi: 'Bất chấp trở lực bắt nguồn từ thuế quan mới, các chỉ số liên quan đến giữ chân khách hàng chứng minh rõ chất lượng vẫn chiến thắng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Bất đồng quan điểm lịch thiệp & nghệ thuật nói rào đón (Hedging) cấp cao!',
        en: 'Day 4: Diplomatic disagreement & executive hedging!',
      },
    },
    {
      dayNumber: 4,
      slug: 'diplomatic-disagreement-executive-hedging',
      title: {
        vi: 'Bất đồng lịch thiệp & Nghệ thuật rào đón (Hedging) C1',
        en: 'Diplomatic Disagreement & Executive Hedging',
      },
      subtitle: {
        vi: 'hold a divergent view, entail substantial risk, stand to reason, conceivably',
        en: 'Disagree sharply in substance while staying impeccably courteous',
      },
      goal: {
        vi: 'Phản bác quan điểm của sếp hoặc đối tác một cách tôn trọng bằng kỹ thuật rào đón trí tuệ (hedging) chuẩn C1.',
        en: 'Express principled disagreement and calibrated uncertainty without sounding blunt or weak.',
      },
      intro: {
        vi: 'Nói "You’re wrong" là tự đóng cánh cửa đối thoại; nhưng nói quá rụt rè lại thiếu trọng lượng. Người nói C1 dùng văn phong rào đón thông minh: thừa nhận góc nhìn đối phương nhưng nêu rõ rủi ro và lập luận logic sắc bén.',
        en: 'Disagreeing upward or across teams is a delicate C1 art. Today replaces blunt contradictions with measured, persuasive executive hedging.',
      },
      vocab: [
        {
          en: 'hold a divergent view',
          ipa: '/hoʊld ə daɪˈvɜːr.dʒənt vjuː/',
          vi: 'giữ quan điểm khác biệt (nâng cấp lịch thiệp cho "I totally disagree")',
          example: 'I respect your urgency, though I hold a divergent view on cutting QA cycles.',
          exampleVi: 'Tôi tôn trọng sự khẩn trương của anh, nhưng tôi có quan điểm khác về việc cắt giảm quy trình kiểm thử.',
        },
        {
          en: 'entail substantial risk',
          ipa: '/ɪnˈteɪl səbˈstæn.ʃəl rɪsk/',
          vi: 'kéo theo rủi ro đáng kể (nâng cấp cho "that will fail badly")',
          example: 'Launching without regional stress-testing would entail substantial operational risk.',
          exampleVi: 'Ra mắt mà chưa kiểm thử chịu tải theo khu vực sẽ kéo theo rủi ro vận hành đáng kể.',
        },
        {
          en: 'it stands to reason',
          ipa: '/ɪt stændz tə ˈriː.zən/',
          vi: 'theo lẽ thường / hoàn toàn hợp lý khi suy ra rằng (nâng cấp cho "obviously")',
          example: 'When onboarding takes forty minutes, it stands to reason that drop-off rates climb.',
          exampleVi: 'Khi quy trình đăng ký mất bốn mươi phút, hoàn toàn hợp lý khi tỷ lệ bỏ cuộc tăng cao.',
        },
        {
          en: 'conceivably',
          ipa: '/kənˈsiː.və.bli/',
          vi: 'có thể hình dung được, hoàn toàn có khả năng xảy ra (nâng cấp cho "maybe")',
          example: 'Supply constraints could conceivably push hardware margins down through winter.',
          exampleVi: 'Hạn chế nguồn cung hoàn toàn có khả năng kéo biên lợi nhuận phần cứng giảm suốt mùa đông.',
        },
      ],
      patterns: [
        {
          en: 'While I appreciate that perspective, I [hold a divergent view]: skipping pilots would [entail substantial risk], and [it stands to reason] costs could [conceivably] double.',
          vi: 'Dù trân trọng góc nhìn đó, tôi [giữ quan điểm khác]: bỏ qua thí điểm sẽ [kéo theo rủi ro đáng kể], và [hợp lý khi suy ra] chi phí [hoàn toàn có thể] tăng gấp đôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'divergent /daɪˈvɜːr.dʒənt/ · conceivably /kənˈsiː.və.bli/',
          ipa: '/daɪˈvɜːr.dʒənt · kənˈsiː.və.bli/',
          tip: {
            vi: 'Nhấn âm 2 VER trong "divergent" (dai-VUR-junt) và SEE trong "conceivably" (kun-SEE-vuh-blee).',
            en: 'Stress VER in "di-VER-gent" and SEE in "con-CEIV-a-bly".',
          },
          example: 'divergent · entail · stands to reason · conceivably',
        },
      ],
      audioLines: [
        'In high-level debates, "I hold a divergent view" invites dialogue far better than "You are wrong."',
        'Similarly, replacing "That will blow up" with "That would entail substantial risk" keeps everyone constructive.',
        'Instead of saying "Obviously people hate waiting," frame logic with "It stands to reason that delays erode trust."',
        'And when forecasting uncertainty, "conceivably" signals balanced realism rather than guesswork.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 lời phản biện lịch thiệp dành cho ý tưởng cắt ngắn thời gian kiểm tra chất lượng.',
          en: 'Shadow the 4 lines and record a diplomatic counterargument to shortening quality checks.',
        },
      ],
      voicePromptEn: 'While I value your speed, I hold a divergent view—skipping audits would entail substantial risk and could conceivably stall growth.',
      voicePromptVi: 'Dù đánh giá cao tốc độ của bạn, tôi có quan điểm khác—bỏ qua kiểm toán sẽ kéo theo rủi ro đáng kể và có thể làm chững tăng trưởng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp 3 tầng văn phong—Thân mật, Trung tính công sở & Trang trọng!',
        en: 'Day 5: Three-register fluency—Casual, Consultative, and Elevated!',
      },
    },
    {
      dayNumber: 5,
      slug: 'three-register-fluency-synthesis',
      title: {
        vi: 'Tổng hợp: Linh hoạt 3 tầng văn phong trong cùng một chủ đề',
        en: 'Synthesis: Adapting Across Three Registers',
      },
      subtitle: {
        vi: 'colloquial, consultative, elevated, code-switching',
        en: 'Deliver the same core message at casual, workplace, and formal levels',
      },
      goal: {
        vi: 'Hiểu và thực hành chuyển đổi cùng một thông điệp qua 3 cấp độ văn phong: thân mật, công sở trung tính và trang trọng.',
        en: 'Translate one core idea smoothly across colloquial, consultative, and elevated C1 registers.',
      },
      intro: {
        vi: 'Người giỏi tiếng Anh thực thụ không nói một giọng duy nhất ở mọi nơi. Hôm nay bạn nắm vững bản đồ 3 tầng văn phong và thực hành nói 1 phút trình diễn khả năng chuyển tông mượt mà theo ngữ cảnh.',
        en: 'Mastery is adaptability, not stiffness. Today maps the three core English registers and builds your 1-minute code-switching fluency.',
      },
      vocab: [
        {
          en: 'colloquial',
          ipa: '/kəˈloʊ.kwi.əl/',
          vi: 'thuộc văn nói thân mật, đời thường (dùng với bạn bè, đồng nghiệp thân)',
          example: '"Heads up, we are swamped" is warm colloquial English, yet out of place in a legal filing.',
          exampleVi: '"Báo trước nhé, tụi mình đang ngập đầu" là tiếng Anh thân mật ấm áp, nhưng không hợp trong hồ sơ pháp lý.',
        },
        {
          en: 'consultative',
          ipa: '/kənˈsʌl.tə.t̬ɪv/',
          vi: 'văn phong công sở chuẩn mực, hợp tác (vừa lịch sự vừa tự nhiên)',
          example: 'Most daily cross-team stand-ups thrive in a clear, consultative register.',
          exampleVi: 'Phần lớn các buổi họp đứng liên nhóm hằng ngày phát huy tốt nhất ở văn phong công sở rõ ràng, hợp tác.',
        },
        {
          en: 'elevated',
          ipa: '/ˈel.ə.veɪ.t̬ɪd/',
          vi: 'văn phong trang trọng, chuẩn mực cao (diễn thuyết, hội đồng, văn bản học thuật)',
          example: 'Board resolutions and keynote addresses call for an elevated, measured register.',
          exampleVi: 'Nghị quyết hội đồng quản trị và bài diễn văn khai mạc đòi hỏi văn phong trang trọng, chừng mực.',
        },
        {
          en: 'code-switching',
          ipa: '/ˈkoʊd ˌswɪtʃ.ɪŋ/',
          vi: 'khả năng chuyển đổi linh hoạt văn phong/ngữ điệu tùy người nghe và hoàn cảnh',
          example: 'Effortless code-switching allows leaders to connect equally well with interns and regulators.',
          exampleVi: 'Khả năng chuyển đổi văn phong linh hoạt giúp lãnh đạo kết nối hiệu quả ngang nhau với thực tập sinh lẫn cơ quan quản lý.',
        },
      ],
      patterns: [
        {
          en: 'Effective [code-switching] means shifting smoothly from [colloquial] shorthand with peers to [consultative] clarity in meetings and [elevated] precision before executives.',
          vi: '[Chuyển đổi văn phong] hiệu quả nghĩa là lướt mượt từ cách nói [thân mật] với bạn cùng nhóm sang sự rõ ràng [công sở] trong cuộc họp và độ chuẩn xác [trang trọng] trước ban lãnh đạo.',
        },
      ],
      pronunciation: [
        {
          sound: 'colloquial /kəˈloʊ.kwi.əl/ · consultative /kənˈsʌl.tə.t̬ɪv/',
          ipa: '/kəˈloʊ.kwi.əl · kənˈsʌl.tə.t̬ɪv/',
          tip: {
            vi: 'Đọc rõ cụm /kwi/ trong "colloquial" (kuh-LOH-kwee-ul) và nhấn âm 2 SUL trong "consultative".',
            en: 'Pronounce the /kw/ clearly in "col-LO-qui-al" and stress SUL in "con-SUL-ta-tive".',
          },
          example: 'colloquial · consultative · elevated · code-switching',
        },
      ],
      audioLines: [
        'Imagine telling a close teammate: "No way we hit Friday unless we trim two features."',
        'In a consultative team sync, shift to: "Hitting Friday looks tight unless we narrow scope slightly."',
        'Before the steering committee, elevate it: "Friday’s target is infeasible at present without a phased scope."',
        'Mastering this effortless code-switching prevents both stiff small talk and overly casual memos.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự thu âm bài nói 1 phút diễn đạt cùng một vấn đề trễ hạn qua cả 3 tầng văn phong.',
          en: 'Shadow the 4 lines and record a 1-minute demonstration expressing one schedule delay in all 3 registers.',
        },
      ],
      voicePromptEn: 'Seamless code-switching lets us move gracefully from colloquial warmth to consultative teamwork and elevated clarity.',
      voicePromptVi: 'Chuyển đổi văn phong mượt mà giúp ta đi tự nhiên từ sự ấm áp thân mật sang hợp tác công sở và độ chuẩn xác trang trọng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây dịch chuyển tức thì Thân mật ↔ Trang trọng!',
        en: 'Day 6: 8-second Speed Drill translating casual lines into formal C1!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week371-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Dịch chuyển tức thì Thân mật ↔ Trang trọng',
        en: 'Speed Drill: Instant Register Translation',
      },
      subtitle: {
        vi: 'defer, ascertain, curtail, conclude',
        en: 'Upgrade casual phrasal verbs into formal verbs in 8 seconds',
      },
      goal: {
        vi: 'Chuyển đổi tức thì các cụm động từ thân mật ("hold off", "figure out", "cut down", "wrap up") sang động từ trang trọng chỉ trong 8 giây.',
        en: 'Convert casual phrasal expressions into crisp formal verbs under 8-second time pressure.',
      },
      intro: {
        vi: 'Vào bài Speed Drill cuối khóa B2→C1! Bạn sẽ nghe một câu nói rất đời thường ở văn phòng và phải "nâng tông" tức thì lên câu chuẩn báo cáo lãnh đạo trong vòng 8 giây.',
        en: 'Time for Week 371 Speed Drill! Hear an informal Slack-style remark and upgrade it instantly into executive C1 prose within 8 seconds.',
      },
      vocab: [
        {
          en: 'defer',
          ipa: '/dɪˈfɜːr/',
          vi: 'hoãn lại có chủ đích (nâng cấp trang trọng cho "hold off / put off")',
          example: 'The board voted to defer the European expansion until inflation stabilizes.',
          exampleVi: 'Hội đồng bỏ phiếu hoãn kế hoạch mở rộng sang châu Âu cho tới khi lạm phát ổn định.',
        },
        {
          en: 'ascertain',
          ipa: '/ˌæs.ɚˈteɪn/',
          vi: 'xác minh cho chắc chắn (nâng cấp cho "find out / figure out")',
          example: 'Engineers are running diagnostics to ascertain the exact cause of packet loss.',
          exampleVi: 'Các kỹ sư đang chạy chẩn đoán để xác minh chính xác nguyên nhân gây mất gói dữ liệu.',
        },
        {
          en: 'curtail',
          ipa: '/kɜːrˈteɪl/',
          vi: 'cắt giảm, thu hẹp quy mô (nâng cấp cho "cut down on")',
          example: 'Rising cloud fees forced several startups to curtail non-essential data retention.',
          exampleVi: 'Phí đám mây tăng cao buộc nhiều startup phải cắt giảm việc lưu trữ dữ liệu không thiết yếu.',
        },
        {
          en: 'conclude',
          ipa: '/kənˈkluːd/',
          vi: 'kết thúc, khép lại chính thức (nâng cấp cho "wrap up")',
          example: 'We expect to conclude vendor interviews and present a shortlist by Thursday.',
          exampleVi: 'Chúng tôi dự kiến hoàn tất phỏng vấn nhà cung cấp và trình danh sách rút gọn vào thứ Năm.',
        },
      ],
      patterns: [
        {
          en: 'We will [defer] the rollout until we [ascertain] root causes, [curtail] discretionary spend, and [conclude] our audit.',
          vi: 'Chúng tôi sẽ [hoãn] đợt triển khai cho tới khi [xác minh rõ] nguyên nhân gốc, [cắt giảm] chi tiêu tùy ý và [hoàn tất] kiểm toán.',
        },
      ],
      pronunciation: [
        {
          sound: 'ascertain /ˌæs.ɚˈteɪn/ · curtail /kɜːrˈteɪl/',
          ipa: '/ˌæs.ɚˈteɪn · kɜːrˈteɪl/',
          tip: {
            vi: 'Cả "ascertain" và "curtail" đều nhấn mạnh vào âm tiết cuối: as-er-TAIN, cur-TAIL.',
            en: 'Place primary stress on the final syllable of both "as-cer-TAIN" and "cur-TAIL".',
          },
          example: 'defer · ascertain · curtail · conclude',
        },
      ],
      audioLines: [
        'Instead of "Let us hold off on hiring," say "We will defer non-critical hiring."',
        'Instead of "We need to figure out why churn jumped," say "We must ascertain the drivers of churn."',
        'Instead of "Cut down travel costs," say "Curtail discretionary travel expenditure."',
        'And instead of "Wrap up the review," write "Conclude the quarterly evaluation."',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 thử thách chuyển đổi văn phong trong 8 giây và thu âm lượt chạy trôi chảy nhất.',
          en: 'Complete all 3 register-shift prompts within 8 seconds each and record your cleanest upgrade.',
        },
      ],
      voicePromptEn: 'We will defer expansion until we ascertain the root cause, curtail waste, and conclude the financial audit.',
      voicePromptVi: 'Chúng tôi sẽ hoãn mở rộng cho tới khi xác minh nguyên nhân gốc, cắt giảm lãng phí và hoàn tất kiểm toán tài chính.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tốt nghiệp Chặng B2→C1—Từ thảo luận nội bộ tới trình bày Hội đồng!',
        en: 'Day 7: B2→C1 Capstone Role-Play—Shifting from Peer Debrief to Boardroom!',
      },
      speedDrill: [
        {
          id: 'w371-sd1',
          promptEn: 'Upgrade this Slack message for the CEO: "Hold off on the launch until we figure out what messed up the checkout."',
          promptVi: 'Nâng cấp tin nhắn này để gửi CEO: "Khoan hẵng ra mắt cho tới khi tụi mình tìm ra cái gì làm hỏng trang thanh toán."',
          sampleAnswerEn: 'We should defer the launch until we ascertain which defect compromised the checkout workflow.',
          sampleAnswerVi: 'Chúng ta nên hoãn ra mắt cho tới khi xác minh được lỗi nào đã làm tổn hại quy trình thanh toán.',
          targetSeconds: 8,
        },
        {
          id: 'w371-sd2',
          promptEn: 'Upgrade this blunt reply for a client: "No way we can finish by Monday—we’re behind and need to cut down features."',
          promptVi: 'Nâng cấp câu trả lời thẳng thừng này cho khách hàng: "Không đời nào xong kịp thứ Hai—tụi mình trễ rồi và phải cắt bớt tính năng."',
          sampleAnswerEn: 'Meeting Monday’s deadline is infeasible at present; given slight slippage, we recommend curtailing initial scope.',
          sampleAnswerVi: 'Đáp ứng hạn chót thứ Hai hiện chưa khả thi; do trượt nhẹ tiến độ, chúng tôi đề xuất thu hẹp phạm vi ban đầu.',
          targetSeconds: 8,
        },
        {
          id: 'w371-sd3',
          promptEn: 'Upgrade this peer note for an official memo: "I totally disagree—this idea has a lot of risk, so let’s wrap up the check first."',
          promptVi: 'Nâng cấp ghi chú nội bộ này cho văn bản chính thức: "Tôi hoàn toàn không đồng ý—ý này nhiều rủi ro lắm, chốt kiểm tra xong đã."',
          sampleAnswerEn: 'I hold a divergent view, as this approach entails substantial risk; let us conclude our assessment first.',
          sampleAnswerVi: 'Tôi giữ quan điểm khác vì hướng đi này kéo theo rủi ro đáng kể; hãy hoàn tất đánh giá trước đã.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week371-register-shift-capstone-roleplay',
      title: {
        vi: 'Nhập vai Tổng kết: Chuyển đổi từ Trao đổi Đồng nghiệp sang Trình bày Hội đồng',
        en: 'Role-Play: Peer Debrief to Boardroom Presentation',
      },
      subtitle: {
        vi: 'layman’s terms, executive register, tactful framing, seamlessly',
        en: '6-turn capstone simulation with Chief of Staff Maya',
      },
      goal: {
        vi: 'Trình diễn trọn vẹn năng lực C1: thảo luận tự nhiên với Chánh văn phòng Maya rồi chuyển văn phong ngay lập tức để thuyết trình trước Hội đồng.',
        en: 'Demonstrate full C1 register agility—moving smoothly from candid prep with Maya to elevated boardroom delivery.',
      },
      intro: {
        vi: 'Đây là bài nhập vai tốt nghiệp chặng B2→C1! Trước khi bước vào phòng họp Hội đồng quản trị, Chánh văn phòng Maya kiểm tra nhanh các điểm nóng cùng bạn và yêu cầu bạn diễn đạt lại theo văn phong điều hành chuẩn xác. Hãy thể hiện sự linh hoạt đỉnh cao!',
        en: 'Welcome to your B2→C1 capstone role-play! Chief of Staff Maya is prepping you minutes before a board session, testing how seamlessly you shift from candid team talk to elevated executive register.',
      },
      vocab: [
        {
          en: 'in layman’s terms',
          ipa: '/ɪn ˈleɪ.mənz tɜːrmz/',
          vi: 'diễn đạt bằng ngôn ngữ bình dân dễ hiểu (cho người không chuyên)',
          example: 'Before presenting formulas, explain in layman’s terms why latency drives user churn.',
          exampleVi: 'Trước khi trình bày công thức, hãy giải thích dễ hiểu vì sao độ trễ khiến người dùng rời bỏ.',
        },
        {
          en: 'executive register',
          ipa: '/ɪɡˈzek.jə.t̬ɪv ˈredʒ.ɪ.stɚ/',
          vi: 'văn phong điều hành (ngắn gọn, trang trọng, tập trung vào tác động và quyết định)',
          example: 'Switching into executive register helped the engineering lead win rapid board approval.',
          exampleVi: 'Chuyển sang văn phong điều hành đã giúp trưởng nhóm kỹ thuật nhanh chóng được hội đồng phê duyệt.',
        },
        {
          en: 'tactful framing',
          ipa: '/ˈtækt.fəl ˈfreɪ.mɪŋ/',
          vi: 'cách đặt vấn đề khéo léo, giữ thể diện và tạo đồng thuận',
          example: 'Tactful framing turned a tense audit finding into a collaborative action plan.',
          exampleVi: 'Cách đặt vấn đề khéo léo đã biến một kết quả kiểm toán căng thẳng thành kế hoạch hành động chung.',
        },
        {
          en: 'seamlessly',
          ipa: '/ˈsiːm.ləs.li/',
          vi: 'mượt mà, liền mạch không để lộ vết nối gượng gạo',
          example: 'Experienced bilingual speakers move seamlessly between casual rapport and formal precision.',
          exampleVi: 'Người sử dụng song ngữ thành thạo chuyển đổi mượt mà giữa sự thân mật tự nhiên và độ chuẩn xác trang trọng.',
        },
      ],
      patterns: [
        {
          en: 'After explaining the issue [in layman’s terms], let us pivot [seamlessly] into an [executive register] with [tactful framing] for the board.',
          vi: 'Sau khi giải thích vấn đề [dễ hiểu cho mọi người], hãy chuyển [mượt mà] sang [văn phong điều hành] với [cách đặt vấn đề khéo léo] trước hội đồng.',
        },
      ],
      pronunciation: [
        {
          sound: 'seamlessly /ˈsiːm.ləs.li/ · register /ˈredʒ.ɪ.stɚ/',
          ipa: '/ˈsiːm.ləs.li · ˈredʒ.ɪ.stɚ/',
          tip: {
            vi: 'Giữ âm /s/ kép ở "seem-ləs-lee" mượt mà và nhấn âm đầu REJ trong "register" (/ˈredʒ.ɪ.stɚ/).',
            en: 'Keep "SEAM-less-ly" crisp without dropping /l/ and stress REJ with soft /dʒ/ in "REG-is-ter".',
          },
          example: 'layman’s terms · executive register · tactful · seamlessly',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'We go into the boardroom in five minutes—just give it to me straight first, what messed up Q3 onboarding?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'In layman’s terms, Maya, our verification form was clunky and a lot of users dropped off.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Got it. Now try that in executive register—how will you frame it for the directors?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Friction stemming from legacy verification compromised completion rates, so we initiated a streamlined redesign.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Sharp! One director still wants the full mobile app shipped next week—any tactful pushback?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'With tactful framing: "While I value urgency, full launch next week is infeasible at present without entailing substantial risk."',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai chuyển đổi văn phong cùng Maya và tự thu âm bài thuyết trình tổng kết 1 phút chuẩn C1.',
          en: 'Complete all 6 register-shifting turns with Maya and record a 1-minute C1 boardroom graduation pitch.',
        },
      ],
      voicePromptEn: 'Explaining concepts in layman’s terms before shifting seamlessly into executive register shows true C1 mastery.',
      voicePromptVi: 'Giải thích khái niệm dễ hiểu trước khi chuyển mượt mà sang văn phong điều hành thể hiện trọn vẹn bản lĩnh C1.',
      nextDayTeaser: {
        vi: 'Chúc mừng bạn hoàn thành chặng B2→C1! Sẵn sàng bước vào giai đoạn C1→C2 đỉnh cao.',
        en: 'Congratulations on completing Level B2→C1! Ready for Level C1→C2 mastery.',
      },
      rolePlay: {
        scenario: {
          vi: 'Chuẩn bị trước phòng họp Hội đồng cùng Chánh văn phòng Maya: chuyển đổi trực tiếp từ trao đổi thân mật sang văn phong điều hành C1.',
          en: 'Pre-boardroom prep with Chief of Staff Maya: shift seamlessly from candid peer debrief to elevated executive register.',
        },
        partnerName: 'Maya',
        learnerRole: 'Trưởng nhóm Sản phẩm (Product Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Five minutes until the board walks in. Off the record in layman’s terms, why did Q3 user sign-ups tank?',
            vi: 'Còn năm phút nữa hội đồng bước vào. Nói thẳng dễ hiểu giữa tụi mình đi, sao lượt đăng ký quý 3 tụt mạnh thế?',
          },
          {
            speaker: 'learner',
            en: 'Honestly, Maya, we got a lot of bugs in the ID check, so users gave up—we are looking into it right now.',
            vi: 'Thật lòng nhé Maya, phần kiểm tra danh tính dính nhiều lỗi quá nên người dùng bỏ ngang—tụi mình đang xem kỹ rồi.',
            hint: {
              vi: 'Trả lời tự nhiên bằng văn phong thân mật đúng yêu cầu "off the record" của Maya.',
              en: 'Reply naturally in warm colloquial register to match Maya’s off-the-record prompt.',
            },
          },
          {
            speaker: 'partner',
            en: 'Crystal clear. Now flip seamlessly into executive register—how will you deliver that exact diagnosis to the board?',
            vi: 'Rõ mồn một rồi. Giờ chuyển mượt sang văn phong điều hành đi—bạn sẽ trình bày chẩn đoán đó trước hội đồng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Elevated version: "Considerable friction stemming from verification defects compromised conversion; we are investigating thoroughly to ascertain the root cause."',
            vi: 'Bản trang trọng: "Sự cản trở đáng kể bắt nguồn từ lỗi xác minh đã làm tổn hại tỷ lệ chuyển đổi; chúng tôi đang điều tra kỹ lưỡng để xác minh nguyên nhân gốc."',
            hint: {
              vi: 'Dùng "considerable", "stemming from", "compromised", "investigating thoroughly", "ascertain".',
              en: 'Use "considerable", "stemming from", "compromised", "investigating thoroughly", and "ascertain".',
            },
          },
          {
            speaker: 'partner',
            en: 'Spot on! What if the Chair insists we ship the whole redesign by Monday anyway? Give me your tactful framing.',
            vi: 'Chuẩn xác! Thế nếu Chủ tịch vẫn khăng khăng phải ra mắt toàn bộ bản thiết kế lại vào thứ Hai thì sao? Cho tôi nghe cách nói khéo léo của bạn.',
          },
          {
            speaker: 'learner',
            en: 'With tactful framing: "Notwithstanding our shared urgency, Monday is infeasible at present; deferring full rollout curtails substantial risk before we conclude testing."',
            vi: 'Đặt vấn đề khéo léo: "Bất chấp sự khẩn trương chung, thứ Hai hiện chưa khả thi; việc hoãn triển khai toàn bộ giúp giảm thiểu rủi ro đáng kể trước khi hoàn tất kiểm thử."',
            hint: {
              vi: 'Dùng "notwithstanding", "infeasible at present", "deferring", "curtails", "substantial risk", "conclude".',
              en: 'Use "notwithstanding", "infeasible at present", "deferring", "curtails", "substantial risk", and "conclude".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w371-c1',
          label: { vi: 'Độ nhạy chuyển đổi văn phong (Register Agility)', en: 'Register-Shifting Agility' },
          description: { vi: 'Phân biệt rạch ròi và chuyển đổi mượt mà giữa ngôn ngữ thân mật (colloquial) và trang trọng (elevated).', en: 'Shifted cleanly between informal candor and polished executive register.' },
          maxPoints: 5,
        },
        {
          id: 'w371-c2',
          label: { vi: 'Ngoại giao & rào đón tinh tế', en: 'Tactful Framing & Hedging' },
          description: { vi: 'Biết làm mềm phản hồi gắt và từ chối lịch thiệp mà vẫn giữ vững lập trường chuyên môn.', en: 'Softened pushback diplomatically while maintaining firm substance.' },
          maxPoints: 5,
        },
        {
          id: 'w371-c3',
          label: { vi: 'Phát âm & nhịp điệu chuẩn C1', en: 'C1 Pronunciation & Cadence' },
          description: { vi: 'Nhấn đúng trọng âm các từ trang trọng (ascertain, notwithstanding, infeasible, seamlessly).', en: 'Accurate word stress and poised pacing across registers.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_367_TO_371: LessonDay[] = [
  ...WEEK_367,
  ...WEEK_368,
  ...WEEK_369,
  ...WEEK_370,
  ...WEEK_371,
];
