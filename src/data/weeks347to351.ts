import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_347 = buildWeekLessons({
  weekNumber: 347,
  level: 'Level B2→C1',
  weekTitleVi: 'Chính sách khí hậu toàn cầu & Kinh tế tuần hoàn',
  weekTitleEn: 'Global Climate Policy & Circular Economy',
  days: [
    {
      dayNumber: 1,
      slug: 'carbon-pricing-binding-pledges',
      title: {
        vi: 'Định giá carbon & Cam kết khí hậu có tính ràng buộc',
        en: 'Carbon Pricing & Binding Climate Pledges',
      },
      subtitle: {
        vi: 'carbon pricing, binding, decarbonization, emissions trajectory',
        en: 'Evaluate national climate targets and enforcement mechanisms',
      },
      goal: {
        vi: 'Phân biệt chính sách khí hậu tự nguyện với cơ chế định giá carbon có tính ràng buộc pháp lý ở trình độ C1.',
        en: 'Contrast voluntary climate pledges with legally binding carbon-pricing mechanisms at C1 precision.',
      },
      intro: {
        vi: 'Các hội nghị khí hậu thường tạo ra nhiều tuyên bố tham vọng, nhưng khoảng cách giữa lời hứa và hành động nằm ở cơ chế ràng buộc (binding rules) và định giá carbon. Tuần 347 khởi đầu với bộ từ vựng chính sách khí hậu cốt lõi.',
        en: 'International climate summits often produce bold headlines, yet real progress hinges on enforceable rules and carbon pricing. Week 347 opens with essential C1 climate policy vocabulary.',
      },
      vocab: [
        {
          en: 'carbon pricing',
          ipa: '/ˈkɑːr.bən ˈpraɪ.sɪŋ/',
          vi: 'định giá carbon (đánh thuế hoặc thu phí phát thải khí nhà kính)',
          example: 'Economists broadly view carbon pricing as the most cost-effective lever to curb industrial emissions.',
          exampleVi: 'Các nhà kinh tế nhìn chung xem định giá carbon là đòn bẩy tiết kiệm chi phí nhất để kiềm chế phát thải công nghiệp.',
        },
        {
          en: 'binding',
          ipa: '/ˈbaɪn.dɪŋ/',
          vi: 'có tính ràng buộc pháp lý, bắt buộc thực thi',
          example: 'Without binding enforcement clauses, multilateral pledges frequently stall during economic downturns.',
          exampleVi: 'Nếu thiếu điều khoản thực thi có tính ràng buộc, các cam kết đa phương thường chững lại khi kinh tế suy giảm.',
        },
        {
          en: 'decarbonization',
          ipa: '/ˌdiː.kɑːr.bə.nəˈzeɪ.ʃən/',
          vi: 'quá trình khử carbon, loại bỏ dần nhiên liệu hóa thạch',
          example: 'Grid modernization is indispensable for rapid decarbonization in heavy manufacturing.',
          exampleVi: 'Hiện đại hóa lưới điện là yếu tố không thể thiếu để khử carbon nhanh trong sản xuất công nghiệp nặng.',
        },
        {
          en: 'emissions trajectory',
          ipa: '/ɪˈmɪʃ.ənz trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát thải (xu hướng tăng hoặc giảm phát thải theo thời gian)',
          example: 'Current policies have bent the global emissions trajectory downward, yet not fast enough for 1.5°C.',
          exampleVi: 'Các chính sách hiện tại đã bẻ cong quỹ đạo phát thải toàn cầu đi xuống, nhưng vẫn chưa đủ nhanh cho mục tiêu 1,5°C.',
        },
      ],
      patterns: [
        {
          en: 'Unless governments pair [carbon pricing] with [binding] targets, our [emissions trajectory] will lag behind true [decarbonization].',
          vi: 'Trừ phi chính phủ kết hợp [định giá carbon] với mục tiêu [ràng buộc pháp lý], [quỹ đạo phát thải] sẽ tụt lại so với lộ trình [khử carbon] thực chất.',
          note: {
            vi: 'Dùng "Unless..." để nêu điều kiện chính sách sắc bén trong tranh luận học thuật.',
            en: 'Use "Unless..." to frame sharp policy prerequisites in C1 arguments.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'decarbonization /ˌdiː.kɑːr.bə.nəˈzeɪ.ʃən/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ˌdiː.kɑːr.bə.nəˈzeɪ.ʃən · trəˈdʒek.tɚ.i/',
          tip: {
            vi: 'Nhấn âm ZAY trong "decarbonization" và JEC trong "trajectory" (truh-JEK-tuh-ree).',
            en: 'Stress ZAY in "decarbonization" and JEC in "trajectory" (truh-JEK-tuh-ree).',
          },
          example: 'decarbonization · trajectory · binding',
        },
      ],
      audioLines: [
        'Ambitious climate declarations mean little unless they alter a country’s long-term emissions trajectory.',
        'By putting an explicit cost on pollution, carbon pricing pushes firms to innovate rather than delay.',
        'However, voluntary targets often collapse when short-term energy prices spike unexpectedly.',
        'Legally binding frameworks ensure that industrial decarbonization stays on schedule across election cycles.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm của "decarbonization" và "trajectory", rồi ghi âm 1 nhận định về vai trò của định giá carbon.',
          en: 'Listen to the 4 lines, mirror the stress on "decarbonization" and "trajectory", and record one policy claim about carbon pricing.',
        },
      ],
      voicePromptEn: 'Binding rules and transparent carbon pricing are essential to bend our emissions trajectory toward real decarbonization.',
      voicePromptVi: 'Quy định ràng buộc và định giá carbon minh bạch rất cần thiết để bẻ cong quỹ đạo phát thải hướng tới khử carbon thực chất.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích Thị trường tín chỉ carbon, Bù trừ phát thải & Tẩy xanh (Greenwashing)!',
        en: 'Day 2: Cap-and-trade, carbon offsets, greenwashing, and a listening comprehension quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'emissions-trading-offsets-greenwashing',
      title: {
        vi: 'Thị trường hạn ngạch, Bù trừ carbon & Bẫy "tẩy xanh"',
        en: 'Cap-and-Trade, Carbon Offsets & Greenwashing',
      },
      subtitle: {
        vi: 'cap-and-trade, carbon offset, greenwashing, additionality',
        en: 'Critique offset integrity and corporate sustainability claims',
      },
      goal: {
        vi: 'Nghe hiểu và đánh giá được chất lượng thật sự của tín chỉ bù trừ carbon cũng như chiêu trò "tẩy xanh".',
        en: 'Analyze market-based emission caps, offset additionality, and corporate greenwashing in C1 listening.',
      },
      intro: {
        vi: 'Không phải đồng tiền "bù trừ carbon" nào cũng tạo ra lượng giảm phát thải mới. Hôm nay bạn luyện nghe phân tích lỗ hổng của tín chỉ carbon kém chất lượng và hoàn thành bài trắc nghiệm nghe 3 câu.',
        en: 'Not every carbon offset removes genuine emissions from the atmosphere. Today you dissect cap-and-trade integrity and greenwashing through a 3-item listening check.',
      },
      vocab: [
        {
          en: 'cap-and-trade',
          ipa: '/ˌkæp.ənˈtreɪd/',
          vi: 'cơ chế trần phát thải và mua bán hạn ngạch',
          example: 'Under a strict cap-and-trade system, total permitted emissions shrink steadily each year.',
          exampleVi: 'Trong hệ thống trần phát thải và mua bán hạn ngạch nghiêm ngặt, tổng lượng phát thải cho phép giảm dần mỗi năm.',
        },
        {
          en: 'carbon offset',
          ipa: '/ˈkɑːr.bən ˈɔːf.set/',
          vi: 'tín chỉ bù trừ carbon (mua dự án giảm phát thải nơi khác để bù cho phát thải của mình)',
          example: 'Relying solely on cheap carbon offsets lets companies postpone cutting factory emissions.',
          exampleVi: 'Chỉ dựa vào tín chỉ bù trừ carbon giá rẻ khiến doanh nghiệp trì hoãn cắt giảm phát thải tại nhà máy.',
        },
        {
          en: 'greenwashing',
          ipa: '/ˈɡriːn.wɑː.ʃɪŋ/',
          vi: 'hành vi "tẩy xanh" (quảng bá thân thiện môi trường quá sự thật)',
          example: 'Regulators now fine brands for greenwashing when vague "eco-friendly" labels lack verification.',
          exampleVi: 'Cơ quan quản lý hiện phạt các thương hiệu vì hành vi tẩy xanh khi nhãn "thân thiện môi trường" thiếu kiểm chứng.',
        },
        {
          en: 'additionality',
          ipa: '/əˌdɪʃ.əˈnæl.ə.t̬i/',
          vi: 'tính bổ sung (dự án giảm phát thải chỉ xảy ra nhờ tiền bán tín chỉ, không phải việc vốn đã làm)',
          example: 'Auditors rejected the forest credits because the project failed to prove additionality.',
          exampleVi: 'Kiểm toán viên bác bỏ số tín chỉ rừng vì dự án không chứng minh được tính bổ sung.',
        },
      ],
      patterns: [
        {
          en: 'Without verifiable [additionality], buying a [carbon offset] risks becoming [greenwashing] rather than complementing [cap-and-trade] cuts.',
          vi: 'Nếu thiếu [tính bổ sung] có thể kiểm chứng, việc mua [tín chỉ bù trừ carbon] có nguy cơ biến thành [tẩy xanh] thay vì bổ trợ cho cắt giảm theo [cơ chế trần và trao đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'greenwashing /ˈɡriːn.wɑː.ʃɪŋ/ · additionality /əˌdɪʃ.əˈnæl.ə.t̬i/',
          ipa: '/ˈɡriːn.wɑː.ʃɪŋ · əˌdɪʃ.əˈnæl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm NAL trong "additionality" và giữ nguyên âm /ɑː/ tròn trong "-wash-".',
            en: 'Stress NAL in "additionality" and keep a clear open /ɑː/ in "-washing".',
          },
          example: 'greenwashing · additionality · offset',
        },
      ],
      audioLines: [
        'A well-designed cap-and-trade program forces high-emitting sectors to innovate under a shrinking ceiling.',
        'By contrast, unregulated carbon offset markets have often overstated how much carbon was actually stored.',
        'If a forest was already legally protected, selling credits for saving it violates the principle of additionality.',
        'When firms market net-zero claims built on phantom credits, critics rightly call it greenwashing.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, trả lời 3 câu hỏi kiểm tra hiểu bài và thu âm 1 câu giải thích khái niệm "additionality".',
          en: 'Listen to the passage, complete the 3-item quiz, and record a concise explanation of additionality.',
        },
      ],
      voicePromptEn: 'To prevent greenwashing, every carbon offset must prove strict additionality alongside real operational cuts.',
      voicePromptVi: 'Để ngăn hành vi tẩy xanh, mọi tín chỉ bù trừ carbon phải chứng minh được tính bổ sung nghiêm ngặt song song với cắt giảm thực tế.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thiết kế tuần hoàn, Chống lỗi thời có chủ đích & Trách nhiệm mở rộng của nhà sản xuất!',
        en: 'Day 3: Circular design, planned obsolescence, and product stewardship!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về thị trường carbon và chọn đáp án đúng nhất.',
          en: 'Listen carefully to the claims on carbon markets and choose the best answer.',
        },
        items: [
          {
            id: 'w347-d2-q1',
            audioText: 'A well-designed cap-and-trade program forces high-emitting sectors to innovate under a shrinking ceiling.',
            question: {
              vi: 'Theo đoạn nghe, điểm mạnh của cơ chế cap-and-trade thiết kế tốt là gì?',
              en: 'What does a well-designed cap-and-trade program compel high-emitting sectors to do?',
            },
            options: [
              'Purchase unlimited low-cost offsets abroad',
              'Innovate as the overall emissions limit tightens',
              'Eliminate all environmental audits',
              'Switch immediately to voluntary pledges',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Trần phát thải thu hẹp dần buộc các ngành phát thải cao phải đổi mới công nghệ.',
              en: 'A shrinking emissions ceiling pushes high-emitting industries to innovate.',
            },
          },
          {
            id: 'w347-d2-q2',
            audioText: 'If a forest was already legally protected, selling credits for saving it violates the principle of additionality.',
            question: {
              vi: 'Vì sao việc bán tín chỉ cho một khu rừng vốn đã được pháp luật bảo vệ lại có vấn đề?',
              en: 'Why is selling credits for an already legally protected forest problematic?',
            },
            options: [
              'It raises the cost of renewable electricity',
              'It reduces biodiversity inside national parks',
              'It violates the principle of additionality',
              'It blocks international trade agreements',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Khu rừng đó vốn đã được bảo vệ nên tín chỉ không tạo ra lợi ích giảm phát thải bổ sung mới.',
              en: 'Because the forest was already protected, the credit creates no additional climate benefit.',
            },
          },
          {
            id: 'w347-d2-q3',
            audioText: 'When firms market net-zero claims built on phantom credits, critics rightly call it greenwashing.',
            question: {
              vi: 'Cụm từ "greenwashing" được dùng trong ngữ cảnh nào ở đoạn cuối?',
              en: 'In the final clip, what triggers accusations of greenwashing?',
            },
            options: [
              'Publishing detailed factory emission logs',
              'Funding clean public transit projects',
              'Promoting net-zero claims backed by questionable credits',
              'Replacing fossil boilers with heat pumps',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Quảng bá mục tiêu net-zero dựa trên các tín chỉ "ảo" (phantom credits) bị chỉ trích là tẩy xanh.',
              en: 'Marketing net-zero pledges built on phantom credits draws accusations of greenwashing.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'circular-design-remanufacturing',
      title: {
        vi: 'Kinh tế tuần hoàn, Tái chế tạo & Chống lỗi thời có chủ đích',
        en: 'Circular Economy, Remanufacturing & Right to Repair',
      },
      subtitle: {
        vi: 'circular economy, planned obsolescence, remanufacturing, stewardship',
        en: 'Shift from take-make-waste models to closed-loop design',
      },
      goal: {
        vi: 'Trình bày logic kinh tế và thiết kế của mô hình tuần hoàn thay cho mô hình tuyến tính "khai thác–sản xuất–vứt bỏ".',
        en: 'Articulate how closed-loop design replaces linear take-make-waste production.',
      },
      intro: {
        vi: 'Kinh tế tuần hoàn không chỉ là tái chế vỏ chai; nó bắt đầu ngay từ khâu thiết kế để linh kiện dễ tháo rời, sửa chữa và tái chế tạo (remanufacturing). Hôm nay ta học cách diễn đạt mô hình này.',
        en: 'A circular economy goes far beyond recycling bins—it starts on the drawing board so components can be repaired, upgraded, and remanufactured. Today focuses on closed-loop systems.',
      },
      vocab: [
        {
          en: 'circular economy',
          ipa: '/ˈsɜːr.kjə.lɚ ɪˈkɑː.nə.mi/',
          vi: 'kinh tế tuần hoàn (tối ưu vòng đời tài nguyên, giảm thiểu chất thải)',
          example: 'Transitioning to a circular economy decouples economic growth from raw material extraction.',
          exampleVi: 'Chuyển sang kinh tế tuần hoàn giúp tách tăng trưởng kinh tế khỏi việc khai thác tài nguyên thô.',
        },
        {
          en: 'planned obsolescence',
          ipa: '/plænd ˌɑːb.səˈles.əns/',
          vi: 'sự lỗi thời có chủ đích (thiết kế sản phẩm nhanh hỏng để ép người dùng mua mới)',
          example: 'Glued-in smartphone batteries are often cited as an example of planned obsolescence.',
          exampleVi: 'Pin điện thoại gắn keo chết thường bị xem là một ví dụ về thiết kế lỗi thời có chủ đích.',
        },
        {
          en: 'remanufacturing',
          ipa: '/ˌriː.mæn.jəˈfæk.tʃɚ.ɪŋ/',
          vi: 'tái chế tạo (phục hồi sản phẩm cũ đạt chuẩn như mới bằng linh kiện tái sử dụng)',
          example: 'Heavy machinery suppliers cut material costs significantly through industrial remanufacturing.',
          exampleVi: 'Các nhà cung cấp máy móc hạng nặng giảm đáng kể chi phí vật liệu nhờ tái chế tạo công nghiệp.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'trách nhiệm quản trị, bảo quản vòng đời tài nguyên/sản phẩm',
          example: 'Extended producer stewardship requires manufacturers to finance end-of-life collection.',
          exampleVi: 'Trách nhiệm quản trị vòng đời của nhà sản xuất buộc doanh nghiệp tài trợ việc thu hồi cuối vòng đời sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'Moving toward a [circular economy] means outlawing [planned obsolescence] and rewarding [remanufacturing] and product [stewardship].',
          vi: 'Hướng tới [kinh tế tuần hoàn] đồng nghĩa với việc cấm [thiết kế lỗi thời có chủ đích] và khuyến khích [tái chế tạo] cùng [trách nhiệm vòng đời sản phẩm].',
        },
      ],
      pronunciation: [
        {
          sound: 'obsolescence /ˌɑːb.səˈles.əns/ · stewardship /ˈstuː.ɚd.ʃɪp/',
          ipa: '/ˌɑːb.səˈles.əns · ˈstuː.ɚd.ʃɪp/',
          tip: {
            vi: 'Nhấn âm LES trong "obsolescence" và chú ý cụm "sc" đọc nhẹ thành /s/.',
            en: 'Stress LES in "obsolescence" and pronounce "sc" smoothly as /s/.',
          },
          example: 'obsolescence · remanufacturing · stewardship',
        },
      ],
      audioLines: [
        'For decades, linear manufacturing treated finite metals and plastics as disposable single-use inputs.',
        'Critics argue that planned obsolescence accelerates e-waste while trapping consumers in costly replacement cycles.',
        'By designing modular hardware, firms make industrial remanufacturing both profitable and energy-efficient.',
        'True product stewardship keeps materials circulating at high value rather than ending in landfills.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi tự nói 30 giây về một sản phẩm điện tử bạn từng dùng và cách thiết kế nó theo hướng tuần hoàn.',
          en: 'Listen to the 4 lines and speak for 30 seconds about how an everyday gadget could be redesigned for circularity.',
        },
      ],
      voicePromptEn: 'A genuine circular economy rejects planned obsolescence in favor of modular remanufacturing and producer stewardship.',
      voicePromptVi: 'Một nền kinh tế tuần hoàn thực thụ bác bỏ thiết kế lỗi thời có chủ đích để ưu tiên tái chế tạo mô-đun và trách nhiệm nhà sản xuất.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tài chính khí hậu, Quỹ Tổn thất & Thiệt hại và Chuyển dịch công bằng!',
        en: 'Day 4: Climate finance, stranded assets, and a just transition!',
      },
    },
    {
      dayNumber: 4,
      slug: 'climate-finance-just-transition',
      title: {
        vi: 'Tài chính khí hậu, Tài sản mắc kẹt & Chuyển dịch công bằng',
        en: 'Climate Finance, Stranded Assets & Just Transition',
      },
      subtitle: {
        vi: 'just transition, loss and damage, concessional finance, stranded asset',
        en: 'Balance decarbonization speed with social equity and capital',
      },
      goal: {
        vi: 'Phân tích khía cạnh công bằng xã hội và tài chính trong quá trình chuyển đổi năng lượng sạch toàn cầu.',
        en: 'Analyze the social equity and financing dimensions of global climate adaptation and energy transition.',
      },
      intro: {
        vi: 'Đóng cửa nhà máy than không chỉ là câu chuyện kỹ thuật mà còn liên quan đến sinh kế người lao động và dòng vốn ưu đãi cho các nước đang phát triển. Ngày 4 giúp bạn bàn sâu vấn đề này.',
        en: 'Phasing out coal involves workers’ livelihoods and affordable capital for emerging economies, not just engineering. Day 4 unpacks the human and financial stakes.',
      },
      vocab: [
        {
          en: 'just transition',
          ipa: '/dʒʌst trænˈzɪʃ.ən/',
          vi: 'chuyển dịch công bằng (đảm bảo công nhân và cộng đồng yếu thế không bị bỏ lại phía sau)',
          example: 'Retraining coal-region technicians is central to a politically durable just transition.',
          exampleVi: 'Đào tạo lại kỹ thuật viên ở vùng than là trọng tâm của một quá trình chuyển dịch công bằng bền vững về chính trị.',
        },
        {
          en: 'loss and damage',
          ipa: '/lɔːs ənd ˈdæm.ɪdʒ/',
          vi: 'tổn thất và thiệt hại (những mất mát do biến đổi khí hậu vượt quá khả năng thích ứng)',
          example: 'Small island nations championed a dedicated loss and damage fund for irreversible coastal erosion.',
          exampleVi: 'Các quốc đảo nhỏ đã vận động thành lập quỹ tổn thất và thiệt hại riêng cho tình trạng xói lở bờ biển không thể đảo ngược.',
        },
        {
          en: 'concessional finance',
          ipa: '/kənˈseʃ.ən.əl ˈfaɪ.næns/',
          vi: 'tài chính ưu đãi (vốn vay lãi suất thấp hoặc kỳ hạn dài hơn thị trường)',
          example: 'Developing grids often require concessional finance to de-risk early solar investments.',
          exampleVi: 'Lưới điện tại các nước đang phát triển thường cần tài chính ưu đãi để giảm rủi ro cho các dự án điện mặt trời đầu tiên.',
        },
        {
          en: 'stranded asset',
          ipa: '/ˈstræn.dɪd ˈæs.et/',
          vi: 'tài sản mắc kẹt (hạ tầng hóa thạch mất giá trị trước hết khấu hao do chính sách hoặc thị trường)',
          example: 'Pension funds are divesting from pipelines to avoid holding billions in stranded assets.',
          exampleVi: 'Các quỹ hưu trí đang thoái vốn khỏi đường ống dầu khí để tránh nắm giữ hàng tỷ đô la tài sản mắc kẹt.',
        },
      ],
      patterns: [
        {
          en: 'Scaling [concessional finance] helps emerging economies retire potential [stranded assets] while funding a [just transition] and addressing [loss and damage].',
          vi: 'Mở rộng [tài chính ưu đãi] giúp các nền kinh tế mới nổi rút dần [tài sản mắc kẹt] trong khi tài trợ [chuyển dịch công bằng] và bù đắp [tổn thất và thiệt hại].',
        },
      ],
      pronunciation: [
        {
          sound: 'concessional /kənˈseʃ.ən.əl/ · transition /trænˈzɪʃ.ən/',
          ipa: '/kənˈseʃ.ən.əl · trænˈzɪʃ.ən/',
          tip: {
            vi: 'Đọc "concessional" là kuhn-SESH-uh-nuhl với âm /ʃ/ rõ ràng.',
            en: 'Say kuhn-SESH-uh-nuhl with a crisp /ʃ/ in the stressed syllable.',
          },
          example: 'concessional · transition · stranded',
        },
      ],
      audioLines: [
        'Climate policies fail politically when workers fear that green regulations will erase their livelihoods.',
        'A credible just transition pairs clean-energy subsidies with regional job guarantees and retraining.',
        'Internationally, concessional finance lowers borrowing costs so clean infrastructure can outcompete coal.',
        'Meanwhile, vulnerable countries demand loss and damage support for climate shocks they barely caused.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói lại lý do vì sao vốn vay ưu đãi (concessional finance) giúp giảm rủi ro tài sản mắc kẹt.',
          en: 'Listen and explain aloud why concessional finance helps countries avoid locking into stranded fossil assets.',
        },
      ],
      voicePromptEn: 'Pairing concessional finance with a just transition prevents stranded assets and eases loss and damage for vulnerable communities.',
      voicePromptVi: 'Kết hợp tài chính ưu đãi với chuyển dịch công bằng giúp tránh tài sản mắc kẹt và giảm nhẹ tổn thất cho cộng đồng dễ tổn thương.',
      nextDayTeaser: {
        vi: 'Ngày 5: Chuỗi cung ứng xanh, Phát thải Phạm vi 3 & Đánh giá vòng đời sản phẩm!',
        en: 'Day 5: Scope 3 emissions, embodied carbon, and lifecycle assessment!',
      },
    },
    {
      dayNumber: 5,
      slug: 'scope-3-supply-chain-lca',
      title: {
        vi: 'Khử carbon chuỗi cung ứng & Đánh giá vòng đời (LCA)',
        en: 'Supply-Chain Decarbonization & Scope 3 Reporting',
      },
      subtitle: {
        vi: 'scope 3 emissions, embodied carbon, traceability, lifecycle assessment',
        en: 'Measure hidden upstream and downstream climate footprints',
      },
      goal: {
        vi: 'Giải thích mạch lạc khái niệm phát thải gián tiếp (Scope 3), carbon hàm chứa và đánh giá vòng đời sản phẩm.',
        en: 'Explain indirect supply-chain emissions, embodied carbon, and full lifecycle assessments clearly.',
      },
      intro: {
        vi: 'Với nhiều tập đoàn, hơn 75% lượng khí thải nằm ngoài nhà máy của họ—ẩn trong nguyên liệu thô và vận tải (Scope 3). Ngày 5 trang bị ngôn ngữ đo lường chuỗi cung ứng chuẩn C1.',
        en: 'For many corporations, over 75% of emissions sit outside their own walls in raw materials and freight. Day 5 covers Scope 3 accounting and lifecycle thinking.',
      },
      vocab: [
        {
          en: 'scope 3 emissions',
          ipa: '/skoʊp θriː ɪˈmɪʃ.ənz/',
          vi: 'phát thải Phạm vi 3 (phát thải gián tiếp xuyên suốt chuỗi cung ứng thượng nguồn và hạ nguồn)',
          example: 'Automakers now require steel suppliers to disclose scope 3 emissions data annually.',
          exampleVi: 'Các hãng xe hiện yêu cầu nhà cung cấp thép công bố dữ liệu phát thải Phạm vi 3 hằng năm.',
        },
        {
          en: 'embodied carbon',
          ipa: '/ɪmˈbɑː.did ˈkɑːr.bən/',
          vi: 'carbon hàm chứa (tổng phát thải từ khâu khai thác, sản xuất đến vận chuyển vật liệu)',
          example: 'Low-carbon cement cuts the embodied carbon of high-rise construction projects dramatically.',
          exampleVi: 'Xi măng ít phát thải giúp cắt giảm đáng kể lượng carbon hàm chứa trong các dự án nhà cao tầng.',
        },
        {
          en: 'traceability',
          ipa: '/ˌtreɪ.səˈbɪl.ə.t̬i/',
          vi: 'khả năng truy xuất nguồn gốc xuyên chuỗi cung ứng',
          example: 'Digital product passports enhance material traceability for battery recyclers.',
          exampleVi: 'Hộ chiếu sản phẩm số nâng cao khả năng truy xuất vật liệu cho các đơn vị tái chế pin.',
        },
        {
          en: 'lifecycle assessment',
          ipa: '/ˈlaɪfˌsaɪ.kəl əˈses.mənt/',
          vi: 'đánh giá vòng đời sản phẩm (tính tác động từ khai thác đến thải bỏ)',
          example: 'A rigorous lifecycle assessment showed that reusable glass only wins if returned locally.',
          exampleVi: 'Một đánh giá vòng đời chặt chẽ cho thấy chai thủy tinh tái sử dụng chỉ có lợi nếu được thu hồi tại chỗ.',
        },
      ],
      patterns: [
        {
          en: 'A [lifecycle assessment] reveals how [embodied carbon] dominates [scope 3 emissions], making supplier [traceability] essential.',
          vi: 'Một bản [đánh giá vòng đời] cho thấy [carbon hàm chứa] chiếm tỷ trọng lớn trong [phát thải Phạm vi 3], khiến [truy xuất nguồn gốc] nhà cung cấp trở nên thiết yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'embodied /ɪmˈbɑː.did/ · traceability /ˌtreɪ.səˈbɪl.ə.t̬i/',
          ipa: '/ɪmˈbɑː.did · ˌtreɪ.səˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm BOD trong "embodied" và BIL trong "traceability".',
            en: 'Stress BOD in "embodied" and BIL in "traceability".',
          },
          example: 'embodied · traceability · lifecycle',
        },
      ],
      audioLines: [
        'Cutting office electricity barely scratches the surface if scope 3 emissions remain unmeasured.',
        'Every ton of virgin aluminum or concrete carries substantial embodied carbon before reaching a site.',
        'Without end-to-end traceability, brands cannot verify whether recycled inputs actually came from certified loops.',
        'Conducting a cradle-to-grave lifecycle assessment prevents swapping one environmental burden for another.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn mẫu rồi tóm tắt bằng lời của bạn sự khác nhau giữa phát thải vận hành tại chỗ và carbon hàm chứa.',
          en: 'Listen and summarize aloud the difference between on-site operational energy and embodied carbon.',
        },
      ],
      voicePromptEn: 'Full traceability and a lifecycle assessment expose hidden embodied carbon across corporate scope 3 emissions.',
      voicePromptVi: 'Khả năng truy xuất toàn diện và đánh giá vòng đời giúp phơi bày lượng carbon hàm chứa ẩn trong phát thải Phạm vi 3.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ nhanh 8 giây về chính sách khí hậu & kinh tế tuần hoàn!',
        en: 'Day 6: 8-second Speed Drill on carbon border taxes and circular policy!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week347-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chính sách khí hậu & Kinh tế tuần hoàn',
        en: 'Speed Drill: Climate Policy & Circularity',
      },
      subtitle: {
        vi: 'border carbon adjustment, net-zero, subsidy, retrofit',
        en: 'Respond in 8 seconds to decarbonization & circularity prompts',
      },
      goal: {
        vi: 'Phản hồi gãy gọn các câu hỏi chính sách khí hậu khó trong vòng 8 giây với từ vựng C1 chính xác.',
        en: 'Answer tough climate policy and circular-economy questions crisply within 8 seconds.',
      },
      intro: {
        vi: 'Đã đến giờ Speed Drill Tuần 347! Hãy nghe tình huống về thuế carbon biên giới, cải tạo công trình hay kinh tế tuần hoàn và phản hồi trong 8 giây.',
        en: 'Time for Week 347 Speed Drill! Tackle rapid questions on carbon border tariffs, retrofits, and circular design in 8 seconds.',
      },
      vocab: [
        {
          en: 'border carbon adjustment',
          ipa: '/ˈbɔːr.dɚ ˈkɑːr.bən əˈdʒʌst.mənt/',
          vi: 'cơ chế điều chỉnh carbon qua biên giới (thuế nhập khẩu theo lượng phát thải của hàng hóa)',
          example: 'A border carbon adjustment prevents heavy industries from relocating to countries with lax rules.',
          exampleVi: 'Cơ chế điều chỉnh carbon qua biên giới ngăn công nghiệp nặng chuyển sang các nước có quy định lỏng lẻo.',
        },
        {
          en: 'net-zero',
          ipa: '/ˌnetˈzɪr.oʊ/',
          vi: 'phát thải ròng bằng 0 (cân bằng giữa lượng phát thải và lượng hấp thụ)',
          example: 'Credible net-zero pledges prioritize deep emission cuts before neutralizing residual carbon.',
          exampleVi: 'Các cam kết net-zero đáng tin ưu tiên cắt giảm sâu phát thải trước khi trung hòa phần dư còn lại.',
        },
        {
          en: 'subsidy',
          ipa: '/ˈsʌb.sə.di/',
          vi: 'khoản trợ cấp của nhà nước',
          example: 'Shifting public subsidies from fossil fuels to heat pumps accelerates residential decarbonization.',
          exampleVi: 'Chuyển trợ cấp công từ nhiên liệu hóa thạch sang bơm nhiệt giúp tăng tốc khử carbon hộ gia đình.',
        },
        {
          en: 'retrofit',
          ipa: '/ˈret.roʊ.fɪt/',
          vi: 'cải tạo nâng cấp thiết bị/công trình cũ để tiết kiệm năng lượng',
          example: 'Deep energy retrofits of older office blocks slash heating demand by half.',
          exampleVi: 'Cải tạo sâu về năng lượng cho các tòa nhà văn phòng cũ giúp giảm một nửa nhu cầu sưởi.',
        },
      ],
      patterns: [
        {
          en: 'Pairing a [border carbon adjustment] with targeted [retrofit] [subsidies] keeps [net-zero] transitions competitive.',
          vi: 'Kết hợp [cơ chế điều chỉnh carbon qua biên giới] với [trợ cấp] [cải tạo nâng cấp] giúp lộ trình [net-zero] giữ được sức cạnh tranh.',
        },
      ],
      pronunciation: [
        {
          sound: 'subsidy /ˈsʌb.sə.di/ · retrofit /ˈret.roʊ.fɪt/',
          ipa: '/ˈsʌb.sə.di · ˈret.roʊ.fɪt/',
          tip: {
            vi: 'Nhấn âm đầu SUB trong "subsidy" và RET trong "retrofit".',
            en: 'Stress SUB in "subsidy" and RET in "retrofit".',
          },
          example: 'subsidy · retrofit · net-zero',
        },
      ],
      audioLines: [
        'Why do blocs adopt a border carbon adjustment? To stop carbon leakage when domestic rules tighten!',
        'Instead of demolishing aging structures, deep retrofits preserve embodied carbon while cutting utility bills.',
        'Redirecting perverse fossil subsidies frees up capital for clean grids and circular manufacturing.',
        'Keep answers concise: name the mechanism, state the benefit, and finish cleanly!',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu hỏi Speed Drill trong giới hạn 8 giây/câu mà không đọc lại kịch bản ở lượt thứ hai.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each, speaking off-script on round two.',
        },
      ],
      voicePromptEn: 'Redirecting subsidies toward building retrofits and enforcing a border carbon adjustment keeps net-zero goals realistic.',
      voicePromptVi: 'Chuyển hướng trợ cấp sang cải tạo công trình và áp dụng điều chỉnh carbon biên giới giúp mục tiêu net-zero khả thi hơn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp hội đồng bền vững cùng Giám đốc Hannah!',
        en: 'Day 7: Role-play a circular supply-chain audit with CSO Hannah!',
      },
      speedDrill: [
        {
          id: 'w347-sd1',
          promptEn: 'A factory owner asks why the region is introducing a border carbon adjustment on imported steel. Explain in one sharp sentence.',
          promptVi: 'Một chủ nhà máy hỏi vì sao khu vực áp dụng cơ chế điều chỉnh carbon biên giới với thép nhập khẩu. Giải thích gọn trong một câu.',
          sampleAnswerEn: 'It ensures imported steel pays the same carbon price as local producers, preventing carbon leakage.',
          sampleAnswerVi: 'Cơ chế này đảm bảo thép nhập khẩu chịu mức giá carbon tương đương sản xuất nội địa, ngăn chặn rò rỉ phát thải.',
          targetSeconds: 8,
        },
        {
          id: 'w347-sd2',
          promptEn: 'A brand claims to be net-zero simply by buying cheap forest credits without changing its factories. Critique this.',
          promptVi: 'Một thương hiệu tuyên bố đạt net-zero chỉ nhờ mua tín chỉ rừng giá rẻ mà không đổi mới nhà máy. Hãy phản biện.',
          sampleAnswerEn: 'That looks like greenwashing because credible net-zero targets demand deep operational cuts before using verified offsets.',
          sampleAnswerVi: 'Điều đó dễ bị xem là tẩy xanh vì mục tiêu net-zero đáng tin đòi hỏi cắt giảm sâu tại chỗ trước khi dùng tín chỉ đã kiểm chứng.',
          targetSeconds: 8,
        },
        {
          id: 'w347-sd3',
          promptEn: 'Should a city demolish an old concrete office block or fund an energy retrofit? Defend the circular choice.',
          promptVi: 'Thành phố nên phá dỡ tòa nhà bê tông cũ hay tài trợ cải tạo năng lượng? Hãy bảo vệ lựa chọn tuần hoàn.',
          sampleAnswerEn: 'A deep retrofit is far better because it preserves embodied carbon while slashing ongoing energy demand.',
          sampleAnswerVi: 'Cải tạo sâu tốt hơn hẳn vì nó giữ lại lượng carbon hàm chứa sẵn có trong khi cắt mạnh nhu cầu năng lượng vận hành.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week347-circular-policy-roleplay',
      title: {
        vi: 'Nhập vai: Kiểm toán chuỗi cung ứng tuần hoàn & Chính sách carbon',
        en: 'Role-Play: Circular Supply-Chain & Carbon Policy Review',
      },
      subtitle: {
        vi: 'circularity, upcycling, compliance, mitigation',
        en: '6-turn executive review with CSO Hannah',
      },
      goal: {
        vi: 'Bảo vệ lộ trình khử carbon thực chất và thiết kế sản phẩm tuần hoàn trước Giám đốc Bền vững.',
        en: 'Defend a credible Scope 3 decarbonization and circularity roadmap in a 6-turn executive dialogue.',
      },
      intro: {
        vi: 'Bạn là Trưởng nhóm Chiến lược Chuỗi cung ứng đang họp với Giám đốc Bền vững Hannah. Bà muốn đẩy nhanh mục tiêu net-zero nhưng phân vân giữa mua tín chỉ bù trừ giá rẻ hay đầu tư tái chế tạo và cắt Scope 3.',
        en: 'As Supply-Chain Strategy Lead, you meet Chief Sustainability Officer Hannah to decide between cheap carbon offsets and real circular-economy investments.',
      },
      vocab: [
        {
          en: 'circularity',
          ipa: '/ˌsɜːr.kjəˈlær.ə.t̬i/',
          vi: 'tính tuần hoàn (mức độ quay vòng, tái sử dụng vật liệu trong hệ thống)',
          example: 'Designing products for easy disassembly boosted component circularity to 65%.',
          exampleVi: 'Thiết kế sản phẩm dễ tháo rời đã nâng tỷ lệ tuần hoàn linh kiện lên 65%.',
        },
        {
          en: 'upcycling',
          ipa: '/ˈʌpˌsaɪ.klɪŋ/',
          vi: 'tái chế nâng cấp (biến phế liệu thành sản phẩm có giá trị cao hơn)',
          example: 'Unlike downcycling plastic into filler, chemical upcycling restores food-grade purity.',
          exampleVi: 'Khác với tái chế hạ cấp nhựa thành vật liệu độn, tái chế nâng cấp khôi phục độ tinh khiết chuẩn thực phẩm.',
        },
        {
          en: 'compliance',
          ipa: '/kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ quy định pháp luật và tiêu chuẩn',
          example: 'Mandatory border tariffs turned voluntary climate reporting into a strict compliance issue.',
          exampleVi: 'Thuế biên giới bắt buộc đã biến báo cáo khí hậu tự nguyện thành yêu cầu tuân thủ nghiêm ngặt.',
        },
        {
          en: 'mitigation',
          ipa: '/ˌmɪt̬.əˈɡeɪ.ʃən/',
          vi: 'sự giảm thiểu (hạn chế mức độ phát thải hoặc tác động biến đổi khí hậu)',
          example: 'Direct emissions mitigation inside factories carries far lower reputational risk than offsets.',
          exampleVi: 'Giảm thiểu phát thải trực tiếp trong nhà máy mang lại rủi ro uy tín thấp hơn hẳn việc mua bù trừ.',
        },
      ],
      patterns: [
        {
          en: 'Rather than relying on offsets for [compliance], investing in [circularity] and direct [mitigation] lowers Scope 3 risk permanently.',
          vi: 'Thay vì dựa vào bù trừ để đạt [tuân thủ], đầu tư vào [tính tuần hoàn] và [giảm thiểu] trực tiếp sẽ hạ rủi ro Phạm vi 3 lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'circularity /ˌsɜːr.kjəˈlær.ə.t̬i/ · mitigation /ˌmɪt̬.əˈɡeɪ.ʃən/',
          ipa: '/ˌsɜːr.kjəˈlær.ə.t̬i · ˌmɪt̬.əˈɡeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm LAR trong "circularity" và GAY trong "mitigation".',
            en: 'Stress LAR in "circularity" and GAY in "mitigation".',
          },
          example: 'circularity · compliance · mitigation',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Our new border carbon compliance deadline is approaching—should we just buy more offsets for Q4?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Unverified offsets risk greenwashing charges; direct Scope 3 mitigation is far safer long term.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'True, yet our packaging and hardware suppliers account for eighty percent of our footprint.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is why we should mandate traceability and launch a modular remanufacturing pilot.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Won’t remanufacturing raise upfront costs before we see real circularity gains?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Slightly at first, but recovering high-value parts shields us from volatile raw-material and carbon pricing.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai với Giám đốc Hannah rồi thu âm bản tóm tắt 1 phút về chiến lược kinh tế tuần hoàn.',
          en: 'Complete the 6-turn review with Hannah and record a 1-minute summary of your circular-economy strategy.',
        },
      ],
      voicePromptEn: 'Direct mitigation and product circularity provide durable compliance without the greenwashing risk of weak offsets.',
      voicePromptVi: 'Giảm thiểu trực tiếp và tính tuần hoàn sản phẩm mang lại sự tuân thủ bền vững mà không gặp rủi ro tẩy xanh từ bù trừ yếu.',
      nextDayTeaser: {
        vi: 'Tuần 348: Bảo tồn đa dạng sinh học & Hệ sinh thái biển!',
        en: 'Week 348: Biodiversity Conservation & Marine Ecosystems!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi rà soát chiến lược bền vững cùng Giám đốc Hannah trước hạn chót tuân thủ thuế carbon biên giới.',
          en: 'Sustainability board review with CSO Hannah ahead of a strict border carbon compliance deadline.',
        },
        partnerName: 'Hannah',
        learnerRole: 'Trưởng nhóm Chuỗi cung ứng (Supply-Chain Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'With binding carbon disclosure kicking in next year, wouldn’t purchasing cheap forest offsets be the fastest path to compliance?',
            vi: 'Khi quy định công bố carbon có hiệu lực vào năm tới, mua tín chỉ rừng giá rẻ chẳng phải là cách đạt tuân thủ nhanh nhất sao?',
          },
          {
            speaker: 'learner',
            en: 'If those credits lack additionality, relying on them invites greenwashing scrutiny instead of real mitigation.',
            vi: 'Nếu các tín chỉ đó thiếu tính bổ sung, việc dựa vào chúng sẽ rước rủi ro bị chỉ trích tẩy xanh thay vì giảm thiểu thực chất.',
            hint: {
              vi: 'Dùng "additionality", "greenwashing", và "mitigation".',
              en: 'Include "additionality", "greenwashing", and "mitigation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair warning. Yet nearly eighty percent of our embodied carbon sits inside supplier components.',
            vi: 'Cảnh báo xác đáng đấy. Nhưng gần tám mươi phần trăm carbon hàm chứa lại nằm ở linh kiện nhà cung cấp.',
          },
          {
            speaker: 'learner',
            en: 'Exactly—so we should demand supplier traceability and shift from linear disposal toward modular remanufacturing and circularity.',
            vi: 'Chính xác—vì vậy ta nên yêu cầu truy xuất nguồn gốc từ nhà cung cấp và chuyển sang tái chế tạo mô-đun cùng tính tuần hoàn.',
            hint: {
              vi: 'Dùng "traceability", "remanufacturing", và "circularity".',
              en: 'Use "traceability", "remanufacturing", and "circularity".',
            },
          },
          {
            speaker: 'partner',
            en: 'How do we convince finance that circular redesign and upcycling won’t hurt short-term margins?',
            vi: 'Làm sao thuyết phục bộ phận tài chính rằng thiết kế tuần hoàn và tái chế nâng cấp không làm sụt biên lợi nhuận ngắn hạn?',
          },
          {
            speaker: 'learner',
            en: 'A lifecycle assessment proves recovered parts cut virgin material spend and insulate us from rising carbon pricing.',
            vi: 'Đánh giá vòng đời chứng minh linh kiện thu hồi giúp giảm chi phí nguyên liệu thô và bảo vệ ta trước giá carbon tăng cao.',
            hint: {
              vi: 'Kết hợp "lifecycle assessment" và "carbon pricing".',
              en: 'Combine "lifecycle assessment" and "carbon pricing".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_348 = buildWeekLessons({
  weekNumber: 348,
  level: 'Level B2→C1',
  weekTitleVi: 'Bảo tồn đa dạng sinh học & Hệ sinh thái biển',
  weekTitleEn: 'Biodiversity Conservation & Marine Ecosystems',
  days: [
    {
      dayNumber: 1,
      slug: 'habitat-fragmentation-keystone-species',
      title: {
        vi: 'Phân mảnh sinh cảnh & Loài chủ chốt trong hệ sinh thái',
        en: 'Habitat Fragmentation & Keystone Species',
      },
      subtitle: {
        vi: 'biodiversity, habitat fragmentation, keystone species, ecological corridor',
        en: 'Explain why ecosystem connectivity matters as much as total area',
      },
      goal: {
        vi: 'Diễn đạt mối liên hệ giữa chia cắt sinh cảnh, sự suy giảm loài chủ chốt và vai trò của hành lang sinh thái.',
        en: 'Articulate how habitat fragmentation threatens keystone species and how ecological corridors restore balance.',
      },
      intro: {
        vi: 'Khi đường cao tốc hay đồn điền cắt đôi một cánh rừng, tổng diện tích rừng có thể vẫn còn nhưng hệ sinh thái bị đứt gãy. Tuần 348 mở đầu với ngôn ngữ sinh thái học bảo tồn chuẩn C1.',
        en: 'When highways or plantations slice through a forest, remaining patches often cannot sustain wildlife alone. Week 348 begins with core conservation biology concepts.',
      },
      vocab: [
        {
          en: 'biodiversity',
          ipa: '/ˌbaɪ.oʊ.daɪˈvɜːr.sə.t̬i/',
          vi: 'đa dạng sinh học',
          example: 'Preserving tropical wetlands safeguards disproportionate levels of global biodiversity.',
          exampleVi: 'Bảo vệ các vùng đất ngập nước nhiệt đới giúp gìn giữ mức độ đa dạng sinh học khổng lồ của toàn cầu.',
        },
        {
          en: 'habitat fragmentation',
          ipa: '/ˈhæb.ə.tæt ˌfræɡ.mənˈteɪ.ʃən/',
          vi: 'sự phân mảnh sinh cảnh (môi trường sống bị chia cắt thành các mảnh nhỏ cô lập)',
          example: 'Unplanned road networks accelerate habitat fragmentation across migratory ranges.',
          exampleVi: 'Mạng lưới đường sá thiếu quy hoạch đẩy nhanh sự phân mảnh sinh cảnh trên các tuyến di cư.',
        },
        {
          en: 'keystone species',
          ipa: '/ˈkiː.stoʊn ˈspiː.ʃiːz/',
          vi: 'loài chủ chốt (loài có ảnh hưởng quyết định tới cấu trúc cả hệ sinh thái)',
          example: 'Sea otters act as a keystone species by keeping urchin populations from destroying kelp forests.',
          exampleVi: 'Rái cá biển đóng vai trò loài chủ chốt khi kiềm chế nhím biển khỏi tàn phá rừng tảo bẹ.',
        },
        {
          en: 'ecological corridor',
          ipa: '/ˌiː.kəˈlɑː.dʒɪ.kəl ˈkɔːr.ə.dɔːr/',
          vi: 'hành lang sinh thái (dải đất/biển nối liền các khu bảo tồn bị tách rời)',
          example: 'Building vegetated overpasses creates a vital ecological corridor for large mammals.',
          exampleVi: 'Xây cầu vượt phủ cây xanh tạo nên hành lang sinh thái sống còn cho các loài thú lớn.',
        },
      ],
      patterns: [
        {
          en: 'Because [habitat fragmentation] isolates [keystone species], reconnecting reserves via an [ecological corridor] is vital for [biodiversity].',
          vi: 'Vì [sự phân mảnh sinh cảnh] cô lập [loài chủ chốt], việc nối lại các khu bảo tồn qua [hành lang sinh thái] là tối quan trọng cho [đa dạng sinh học].',
        },
      ],
      pronunciation: [
        {
          sound: 'biodiversity /ˌbaɪ.oʊ.daɪˈvɜːr.sə.t̬i/ · fragmentation /ˌfræɡ.mənˈteɪ.ʃən/',
          ipa: '/ˌbaɪ.oʊ.daɪˈvɜːr.sə.t̬i · ˌfræɡ.mənˈteɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm VER trong "biodiversity" và TAY trong "fragmentation".',
            en: 'Stress VER in "biodiversity" and TAY in "fragmentation".',
          },
          example: 'biodiversity · fragmentation · corridor',
        },
      ],
      audioLines: [
        'Protecting isolated pockets of forest is rarely enough when roads sever ancient migration routes.',
        'Severe habitat fragmentation shrinks genetic diversity and exposes edge zones to drying winds.',
        'If a keystone species disappears from a fragmented patch, the entire food web can unravel.',
        'Connecting reserves with an ecological corridor restores movement and stabilizes regional biodiversity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý phát âm "biodiversity" và "keystone species", rồi thu âm giải thích vai trò của hành lang sinh thái.',
          en: 'Listen to the 4 lines and record a 20-second explanation of how ecological corridors counter habitat fragmentation.',
        },
      ],
      voicePromptEn: 'Restoring an ecological corridor prevents habitat fragmentation from wiping out keystone species and eroding biodiversity.',
      voicePromptVi: 'Khôi phục hành lang sinh thái giúp ngăn phân mảnh sinh cảnh xóa sổ loài chủ chốt và bào mòn đa dạng sinh học.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về Axit hóa đại dương & Hiện tượng tẩy trắng san hô!',
        en: 'Day 2: Ocean acidification, coral bleaching, and a C1 listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'ocean-acidification-coral-bleaching',
      title: {
        vi: 'Axit hóa đại dương & Tẩy trắng rạn san hô',
        en: 'Ocean Acidification & Coral Bleaching',
      },
      subtitle: {
        vi: 'ocean acidification, coral bleaching, thermal stress, calcification',
        en: 'Understand the twin chemical and heat threats facing coral reefs',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế hóa học và nhiệt độ khiến hệ sinh thái rạn san hô suy thoái nhanh chóng.',
        en: 'Comprehend how warming waters and dissolved carbon dioxide stress coral reef ecosystems.',
      },
      intro: {
        vi: 'Đại dương hấp thụ khoảng một phần tư lượng CO2 do con người thải ra, nhưng cái giá phải trả là nước biển ngày càng có tính axit hơn. Hôm nay bạn luyện nghe chủ đề đại dương và làm bài trắc nghiệm 3 câu.',
        en: 'Oceans absorb roughly a quarter of human CO2 emissions, shifting seawater chemistry in the process. Today tests your listening comprehension on ocean acidification and coral reefs.',
      },
      vocab: [
        {
          en: 'ocean acidification',
          ipa: '/ˈoʊ.ʃən əˌsɪd.ə.fəˈkeɪ.ʃən/',
          vi: 'hiện tượng axit hóa đại dương (nước biển giảm độ pH do hấp thụ CO2)',
          example: 'Rising ocean acidification dissolves the calcium shells of microscopic marine plankton.',
          exampleVi: 'Axit hóa đại dương gia tăng làm hòa tan lớp vỏ canxi của các sinh vật phù du biển siêu nhỏ.',
        },
        {
          en: 'coral bleaching',
          ipa: '/ˈkɔːr.əl ˈbliː.tʃɪŋ/',
          vi: 'hiện tượng tẩy trắng san hô (san hô trục xuất tảo cộng sinh khi nước quá nóng)',
          example: 'Prolonged marine heatwaves triggered mass coral bleaching across shallow tropical reefs.',
          exampleVi: 'Các đợt sóng nhiệt biển kéo dài đã kích hoạt hiện tượng tẩy trắng san hô hàng loạt trên các rạn cạn nhiệt đới.',
        },
        {
          en: 'thermal stress',
          ipa: '/ˈθɜːr.məl stres/',
          vi: 'căng thẳng nhiệt (áp lực sinh lý do nhiệt độ nước vượt ngưỡng chịu đựng)',
          example: 'Even a one-degree spike sustained over weeks imposes severe thermal stress on reefs.',
          exampleVi: 'Chỉ cần nhiệt độ tăng một độ kéo dài vài tuần cũng gây căng thẳng nhiệt nghiêm trọng cho rạn san hô.',
        },
        {
          en: 'calcification',
          ipa: '/ˌkæl.sə.fəˈkeɪ.ʃən/',
          vi: 'quá trình vôi hóa (tạo khung xương hoặc vỏ canxi cacbonat)',
          example: 'Lower seawater pH slows calcification in oysters, clams, and reef-building corals.',
          exampleVi: 'Độ pH nước biển giảm làm chậm quá trình vôi hóa ở hàu, nghêu và san hô tạo rạn.',
        },
      ],
      patterns: [
        {
          en: 'While [thermal stress] triggers acute [coral bleaching], ongoing [ocean acidification] steadily impairs skeletal [calcification].',
          vi: 'Trong khi [căng thẳng nhiệt] kích hoạt [tẩy trắng san hô] cấp tính, thì [axit hóa đại dương] kéo dài lại làm suy yếu [quá trình vôi hóa] bộ khung.',
        },
      ],
      pronunciation: [
        {
          sound: 'acidification /əˌsɪd.ə.fəˈkeɪ.ʃən/ · calcification /ˌkæl.sə.fəˈkeɪ.ʃən/',
          ipa: '/əˌsɪd.ə.fəˈkeɪ.ʃən · ˌkæl.sə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Cả hai danh từ đuôi "-fication" đều nhấn mạnh ở âm KAY.',
            en: 'Both "-fication" nouns carry primary stress on the KAY syllable.',
          },
          example: 'acidification · calcification · thermal',
        },
      ],
      audioLines: [
        'Coral reefs cover less than one percent of the seafloor yet shelter roughly a quarter of marine species.',
        'When prolonged thermal stress warms surface waters, corals expel colorful algae, resulting in coral bleaching.',
        'Bleached corals are not dead immediately, but they starve unless water temperatures cool quickly.',
        'Simultaneously, ocean acidification strips carbonate ions from seawater, slowing reef calcification and recovery.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu hỏi kiểm tra hiểu bài và đọc to mẫu câu so sánh hai tác nhân gây hại san hô.',
          en: 'Listen to the passage, complete the 3-item quiz, and read aloud the comparison between heat stress and acidification.',
        },
      ],
      voicePromptEn: 'Thermal stress drives rapid coral bleaching, whereas ocean acidification quietly weakens calcification across marine food webs.',
      voicePromptVi: 'Căng thẳng nhiệt gây tẩy trắng san hô nhanh chóng, trong khi axit hóa đại dương âm thầm làm suy yếu quá trình vôi hóa trong lưới thức ăn biển.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đánh bắt quá mức, Đánh bắt ngoài ý muốn & Khu bảo tồn biển!',
        en: 'Day 3: Overfishing, bycatch, and marine protected areas!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ đoạn mô tả hệ sinh thái rạn san hô và chọn đáp án đúng.',
          en: 'Listen carefully to the marine science briefing and select the best answer.',
        },
        items: [
          {
            id: 'w348-d2-q1',
            audioText: 'When prolonged thermal stress warms surface waters, corals expel colorful algae, resulting in coral bleaching.',
            question: {
              vi: 'Hiện tượng tẩy trắng san hô xảy ra trực tiếp do điều gì?',
              en: 'What directly happens during coral bleaching according to the clip?',
            },
            options: [
              'Corals absorb excess nitrogen from rivers',
              'Corals expel algae when stressed by warm water',
              'Fish populations eat all surrounding kelp',
              'Storm surges bury reefs under deep sand',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khi chịu căng thẳng nhiệt kéo dài, san hô trục xuất tảo cộng sinh khiến bộ khung mất màu trắng.',
              en: 'Under prolonged thermal stress, corals expel their symbiotic algae.',
            },
          },
          {
            id: 'w348-d2-q2',
            audioText: 'Bleached corals are not dead immediately, but they starve unless water temperatures cool quickly.',
            question: {
              vi: 'Nhận định nào đúng về san hô vừa bị tẩy trắng?',
              en: 'What is true about corals immediately after bleaching?',
            },
            options: [
              'They turn permanently into volcanic rock',
              'They can survive if waters cool down promptly',
              'They migrate to colder polar oceans',
              'They double their growth rate',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'San hô bị tẩy trắng chưa chết ngay và có thể hồi phục nếu nhiệt độ nước hạ xuống kịp thời.',
              en: 'They are not dead immediately and can recover if water temperatures drop quickly.',
            },
          },
          {
            id: 'w348-d2-q3',
            audioText: 'Simultaneously, ocean acidification strips carbonate ions from seawater, slowing reef calcification and recovery.',
            question: {
              vi: 'Axit hóa đại dương cản trở sự phục hồi của rạn san hô bằng cách nào?',
              en: 'How does ocean acidification hinder reef recovery?',
            },
            options: [
              'By blocking sunlight near the equator',
              'By reducing carbonate ions needed for calcification',
              'By increasing salt levels in coastal rivers',
              'By attracting deep-sea predators to reefs',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Axit hóa làm giảm ion cacbonat, khiến quá trình vôi hóa (tạo khung xương) chậm lại.',
              en: 'It strips carbonate ions from seawater, slowing reef calcification.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'overfishing-bycatch-marine-reserves',
      title: {
        vi: 'Khai thác cạn kiệt, Đánh bắt ngoài ý muốn & Khu bảo tồn biển',
        en: 'Overfishing, Bycatch & Marine Protected Areas',
      },
      subtitle: {
        vi: 'overfishing, bycatch, marine protected area, trophic cascade',
        en: 'Analyze industrial fishing impacts and ocean zoning solutions',
      },
      goal: {
        vi: 'Phân tích hệ quả dây chuyền khi mất loài săn mồi đỉnh và hiệu quả phục hồi của khu bảo tồn biển.',
        en: 'Explain trophic cascades triggered by overfishing and how marine reserves rebuild fish stocks.',
      },
      intro: {
        vi: 'Khi tàu lưới kéo đánh bắt cả những loài không mong muốn (bycatch) và xóa sổ cá săn mồi lớn, cả chuỗi thức ăn biển sẽ đảo lộn. Ngày 3 đi sâu vào quản trị nghề cá bền vững.',
        en: 'Industrial trawling often sweeps up non-target wildlife and strips top predators from the ocean. Day 3 explores fisheries collapse and marine spatial protection.',
      },
      vocab: [
        {
          en: 'overfishing',
          ipa: '/ˌoʊ.vɚˈfɪʃ.ɪŋ/',
          vi: 'khai thác thủy sản quá mức (vượt khả năng tự tái tạo của quần thể)',
          example: 'Subsidized distant-water fleets have worsened overfishing along fragile continental shelves.',
          exampleVi: 'Các đội tàu đánh bắt xa bờ được trợ cấp đã làm trầm trọng thêm tình trạng khai thác quá mức dọc thềm lục địa.',
        },
        {
          en: 'bycatch',
          ipa: '/ˈbaɪ.kætʃ/',
          vi: 'sản lượng đánh bắt ngoài ý muốn (rùa, cá heo, cá non mắc lưới cùng mục tiêu chính)',
          example: 'Selective gear modifications drastically cut sea-turtle bycatch in shrimp fisheries.',
          exampleVi: 'Cải tiến ngư cụ chọn lọc đã giảm mạnh tỷ lệ đánh bắt nhầm rùa biển trong nghề đánh tôm.',
        },
        {
          en: 'marine protected area',
          ipa: '/məˈriːn prəˈtek.tɪd ˈer.i.ə/',
          vi: 'khu bảo tồn biển (vùng biển giới hạn hoặc cấm khai thác để phục hồi hệ sinh thái)',
          example: 'Well-enforced marine protected areas allow mature breeding fish to repopulate neighboring waters.',
          exampleVi: 'Các khu bảo tồn biển được giám sát tốt giúp cá trưởng thành sinh sản và bổ sung lại nguồn lợi cho vùng nước lân cận.',
        },
        {
          en: 'trophic cascade',
          ipa: '/ˈtroʊ.fɪk kæˈskeɪd/',
          vi: 'hiệu ứng thác dinh dưỡng (mất một bậc trong chuỗi thức ăn gây xáo trộn toàn bộ hệ sinh thái)',
          example: 'Removing large sharks triggered a trophic cascade that decimated coastal scallop beds.',
          exampleVi: 'Việc đánh bắt cạn cá mập lớn đã gây ra hiệu ứng thác dinh dưỡng làm suy kiệt các bãi sò điệp ven bờ.',
        },
      ],
      patterns: [
        {
          en: 'Left unchecked, [overfishing] and high [bycatch] can spark a [trophic cascade], which makes a strictly enforced [marine protected area] essential.',
          vi: 'Nếu không kiểm soát, [khai thác quá mức] và [đánh bắt ngoài ý muốn] có thể châm ngòi [hiệu ứng thác dinh dưỡng], khiến [khu bảo tồn biển] được thực thi nghiêm trở nên thiết yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'trophic /ˈtroʊ.fɪk/ · cascade /kæˈskeɪd/',
          ipa: '/ˈtroʊ.fɪk · kæˈskeɪd/',
          tip: {
            vi: 'Đọc "trophic" với nguyên âm đôi /oʊ/ (TROH-fik), nhấn âm 2 CADE trong "cascade".',
            en: 'Pronounce "trophic" with /oʊ/ (TROH-fik), and stress CADE in "cascade".',
          },
          example: 'trophic cascade · bycatch · overfishing',
        },
      ],
      audioLines: [
        'Industrial fishing pressure does not just shrink the stock of one commercially prized species.',
        'Bottom trawlers frequently haul up massive amounts of unintended bycatch, from juvenile fish to seabirds.',
        'Depleting apex predators can unleash a trophic cascade that reshapes entire seafloor habitats.',
        'Establishing a no-take marine protected area gives depleted populations safe breeding sanctuaries.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi giải thích bằng tiếng Anh khái niệm "trophic cascade" bằng một ví dụ tự chọn.',
          en: 'Listen to the 4 lines and explain a trophic cascade in your own words with one ocean example.',
        },
      ],
      voicePromptEn: 'Curbing overfishing and bycatch through a marine protected area prevents destructive trophic cascades.',
      voicePromptVi: 'Kiềm chế khai thác quá mức và đánh bắt ngoài ý muốn thông qua khu bảo tồn biển giúp ngăn hiệu ứng thác dinh dưỡng tàn phá.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tái hoang dã (Rewilding), Loài ngoại lai xâm hại & Dịch vụ hệ sinh thái!',
        en: 'Day 4: Rewilding, invasive species, and valuing ecosystem services!',
      },
    },
    {
      dayNumber: 4,
      slug: 'rewilding-invasive-ecosystem-services',
      title: {
        vi: 'Tái hoang dã (Rewilding), Loài xâm hại & Dịch vụ hệ sinh thái',
        en: 'Rewilding, Invasive Species & Restoration',
      },
      subtitle: {
        vi: 'rewilding, invasive species, endemic, ecosystem services',
        en: 'Discuss active ecological restoration and native protection',
      },
      goal: {
        vi: 'Tranh luận cân bằng về cơ hội của tái hoang dã và rủi ro từ loài ngoại lai xâm hại đối với loài bản địa.',
        en: 'Weigh the benefits of rewilding and ecosystem services against threats from invasive species.',
      },
      intro: {
        vi: 'Phục hồi thiên nhiên không chỉ là trồng lại một hàng cây đơn điệu, mà còn là khôi phục quy trình tự nhiên (rewilding) và bảo vệ loài đặc hữu trước loài xâm hại.',
        en: 'Ecological restoration means more than planting uniform rows of trees—it involves restoring self-regulating natural processes while defending endemic wildlife.',
      },
      vocab: [
        {
          en: 'rewilding',
          ipa: '/ˌriːˈwaɪl.dɪŋ/',
          vi: 'tái hoang dã (khôi phục hệ sinh thái tự vận hành, đôi khi tái du nhập loài bản địa chủ chốt)',
          example: 'Wetland rewilding turned drained farmland back into natural flood buffers for nearby towns.',
          exampleVi: 'Tái hoang dã vùng ngập nước đã biến đất nông nghiệp thoát nước thành vùng đệm chống lũ tự nhiên cho thị trấn gần đó.',
        },
        {
          en: 'invasive species',
          ipa: '/ɪnˈveɪ.sɪv ˈspiː.ʃiːz/',
          vi: 'loài ngoại lai xâm hại (sinh vật du nhập phát triển mất kiểm soát, lấn át loài bản địa)',
          example: 'Ballast water from cargo ships often introduces aggressive invasive species into harbors.',
          exampleVi: 'Nước dằn tàu từ tàu hàng thường đưa các loài ngoại lai xâm hại hung hãn vào cảng biển.',
        },
        {
          en: 'endemic',
          ipa: '/enˈdem.ɪk/',
          vi: 'đặc hữu (chỉ tồn tại tự nhiên ở một khu vực địa lý duy nhất)',
          example: 'Island sanctuaries protect rare endemic birds found nowhere else on Earth.',
          exampleVi: 'Các khu bảo tồn đảo bảo vệ những loài chim đặc hữu quý hiếm không nơi nào khác trên Trái Đất có được.',
        },
        {
          en: 'ecosystem services',
          ipa: '/ˈiː.koʊˌsɪs.təm ˈsɜːr.vɪs.ɪz/',
          vi: 'dịch vụ hệ sinh thái (lợi ích thiên nhiên cung cấp miễn phí: lọc nước, thụ phấn, chắn bão)',
          example: 'Pollination and water filtration are essential ecosystem services rarely priced on balance sheets.',
          exampleVi: 'Thụ phấn và lọc nước là những dịch vụ hệ sinh thái thiết yếu hiếm khi được định giá trên bảng cân đối kế toán.',
        },
      ],
      patterns: [
        {
          en: 'Strategic [rewilding] safeguards [endemic] wildlife from [invasive species] while restoring vital [ecosystem services].',
          vi: 'Việc [tái hoang dã] có chiến lược bảo vệ loài [đặc hữu] khỏi [loài ngoại lai xâm hại] đồng thời khôi phục [dịch vụ hệ sinh thái] thiết yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'endemic /enˈdem.ɪk/ · invasive /ɪnˈveɪ.sɪv/',
          ipa: '/enˈdem.ɪk · ɪnˈveɪ.sɪv/',
          tip: {
            vi: 'Nhấn âm DEM trong "endemic" và VAY trong "invasive".',
            en: 'Stress DEM in "endemic" and VAY in "invasive".',
          },
          example: 'endemic · invasive · rewilding',
        },
      ],
      audioLines: [
        'Modern conservation increasingly measures nature’s value through the ecosystem services it supplies for free.',
        'Removing invasive species from fragile islands often allows endemic plants and birds to rebound rapidly.',
        'At a larger scale, rewilding lets rivers meander naturally instead of trapping them behind concrete.',
        'When self-sustaining habitats return, communities gain cleaner water, healthier soils, and flood protection.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu to 2 ví dụ về dịch vụ hệ sinh thái ở địa phương bạn.',
          en: 'Listen to the 4 lines and name aloud two ecosystem services that benefit your local community.',
        },
      ],
      voicePromptEn: 'Protecting endemic habitats from invasive species through rewilding preserves irreplaceable ecosystem services.',
      voicePromptVi: 'Bảo vệ sinh cảnh đặc hữu khỏi loài ngoại lai xâm hại thông qua tái hoang dã giúp giữ gìn các dịch vụ hệ sinh thái không thể thay thế.',
      nextDayTeaser: {
        vi: 'Ngày 5: Carbon xanh (Blue Carbon), Rừng ngập mặn & Phục hồi ven biển!',
        en: 'Day 5: Blue carbon, mangrove forests, and coastal carbon sequestration!',
      },
    },
    {
      dayNumber: 5,
      slug: 'blue-carbon-mangroves-estuaries',
      title: {
        vi: 'Carbon xanh (Blue Carbon), Rừng ngập mặn & Cửa sông',
        en: 'Blue Carbon, Mangroves & Coastal Resilience',
      },
      subtitle: {
        vi: 'blue carbon, mangrove, carbon sequestration, estuary',
        en: 'Connect coastal habitat conservation with climate mitigation',
      },
      goal: {
        vi: 'Tổng hợp kiến thức khí hậu và biển để giải thích giá trị kép của rừng ngập mặn, cỏ biển và vùng cửa sông.',
        en: 'Synthesize climate and marine themes by explaining the dual value of coastal blue carbon ecosystems.',
      },
      intro: {
        vi: 'Rừng ngập mặn và thảm cỏ biển không chỉ là "vườn ươm" của cá tôm mà còn khóa chặt lượng carbon khổng lồ dưới lớp bùn kỵ khí—gọi là Carbon xanh (Blue Carbon).',
        en: 'Mangroves and seagrass meadows double as marine nurseries and potent carbon sinks locked in oxygen-poor sediment—known collectively as blue carbon.',
      },
      vocab: [
        {
          en: 'blue carbon',
          ipa: '/bluː ˈkɑːr.bən/',
          vi: 'carbon xanh (lượng carbon được hấp thụ và lưu trữ bởi hệ sinh thái ven biển và đại dương)',
          example: 'Investing in blue carbon delivers both climate mitigation and coastal storm defense.',
          exampleVi: 'Đầu tư vào carbon xanh mang lại cả lợi ích giảm nhẹ khí hậu lẫn phòng thủ bão ven biển.',
        },
        {
          en: 'mangrove',
          ipa: '/ˈmæŋ.ɡroʊv/',
          vi: 'rừng ngập mặn / cây đước ven biển',
          example: 'Dense mangrove roots dissipate wave energy before typhoons reach coastal villages.',
          exampleVi: 'Bộ rễ rậm rạp của rừng ngập mặn làm tiêu tán năng lượng sóng trước khi bão đổ bộ vào làng ven biển.',
        },
        {
          en: 'carbon sequestration',
          ipa: '/ˈkɑːr.bən ˌsiː.kwəˈstreɪ.ʃən/',
          vi: 'quá trình cô lập và lưu trữ carbon lâu dài',
          example: 'Tidal marshes achieve remarkable rates of long-term carbon sequestration in deep peat.',
          exampleVi: 'Đầm lầy thủy triều đạt tốc độ cô lập carbon lâu dài đáng kinh ngạc trong lớp than bùn sâu.',
        },
        {
          en: 'estuary',
          ipa: '/ˈes.tʃu.er.i/',
          vi: 'vùng cửa sông (nơi nước ngọt hòa với thủy triều nước mặn)',
          example: 'Restoring tidal flow across the estuary revived juvenile shrimp and migratory shorebirds.',
          exampleVi: 'Khôi phục dòng thủy triều qua vùng cửa sông đã hồi sinh tôm giống và các loài chim ven bờ di cư.',
        },
      ],
      patterns: [
        {
          en: 'Preserving [mangrove] belts around every [estuary] accelerates [carbon sequestration] and anchors high-integrity [blue carbon] projects.',
          vi: 'Bảo tồn vành đai [rừng ngập mặn] quanh các [vùng cửa sông] giúp tăng tốc [cô lập carbon] và làm trụ cột cho các dự án [carbon xanh] đáng tin cậy.',
        },
      ],
      pronunciation: [
        {
          sound: 'sequestration /ˌsiː.kwəˈstreɪ.ʃən/ · estuary /ˈes.tʃu.er.i/',
          ipa: '/ˌsiː.kwəˈstreɪ.ʃən · ˈes.tʃu.er.i/',
          tip: {
            vi: 'Nhấn âm STRAY trong "sequestration" và âm đầu ES trong "estuary".',
            en: 'Stress STRAY in "sequestration" and the first syllable ES in "estuary".',
          },
          example: 'sequestration · estuary · mangrove',
        },
      ],
      audioLines: [
        'Coastal ecosystems store carbon up to several times faster per hectare than many inland forests.',
        'Because mangrove sediments stay waterlogged, trapped organic matter resists decay for centuries.',
        'At the same time, every healthy estuary serves as a nursery for commercially vital fisheries.',
        'Protecting blue carbon therefore bridges biodiversity conservation, fisheries resilience, and climate policy.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm đoạn trình bày 45 giây liên kết rừng ngập mặn với bảo vệ bờ biển và lưu trữ carbon.',
          en: 'Listen and record a 45-second synthesis linking mangroves to storm defense and carbon sequestration.',
        },
      ],
      voicePromptEn: 'Healthy mangrove forests inside each estuary drive long-term carbon sequestration and anchor blue carbon resilience.',
      voicePromptVi: 'Những cánh rừng ngập mặn khỏe mạnh tại mỗi vùng cửa sông thúc đẩy lưu trữ carbon lâu dài và củng cố sức chống chịu carbon xanh.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản biện chính sách bảo tồn & khai thác biển!',
        en: 'Day 6: 8-second Speed Drill on ocean conservation and biodiversity!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week348-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bảo tồn đa dạng sinh học & Biển',
        en: 'Speed Drill: Biodiversity & Marine Protection',
      },
      subtitle: {
        vi: 'poaching, biodiversity credit, pelagic, sustainable yield',
        en: 'Deliver sharp C1 conservation arguments in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ mạch lạc trong 8 giây trước các tình huống săn trộm, tín chỉ đa dạng sinh học và quản lý nguồn lợi biển.',
        en: 'Respond decisively within 8 seconds to conservation enforcement and marine sustainability prompts.',
      },
      intro: {
        vi: 'Speed Drill Tuần 348 kiểm tra khả năng gọi tên đúng thuật ngữ sinh thái biển và phản biện chính sách bảo tồn chỉ trong 8 giây.',
        en: 'Week 348 Speed Drill challenges you to diagnose ecological threats and defend marine policies in 8 seconds flat.',
      },
      vocab: [
        {
          en: 'poaching',
          ipa: '/ˈpoʊ.tʃɪŋ/',
          vi: 'nạn săn bắt hoặc khai thác trái phép động thực vật hoang dã',
          example: 'Community ranger patrols reduced illegal reef poaching by over sixty percent.',
          exampleVi: 'Các đội tuần tra kiểm lâm cộng đồng đã giảm nạn khai thác trộm trên rạn san hô hơn sáu mươi phần trăm.',
        },
        {
          en: 'biodiversity credit',
          ipa: '/ˌbaɪ.oʊ.daɪˈvɜːr.sə.t̬i ˈkred.ɪt/',
          vi: 'tín chỉ đa dạng sinh học (công cụ tài chính thưởng cho kết quả phục hồi sinh cảnh đo đạc được)',
          example: 'Unlike carbon offsets, a biodiversity credit measures verified gains in native species richness.',
          exampleVi: 'Khác với bù trừ carbon, tín chỉ đa dạng sinh học đo lường mức tăng đã kiểm chứng về độ phong phú loài bản địa.',
        },
        {
          en: 'pelagic',
          ipa: '/pəˈlædʒ.ɪk/',
          vi: 'thuộc tầng nước khơi (vùng biển mở xa bờ và xa đáy)',
          example: 'Migratory tuna spend most of their lives crossing deep pelagic waters.',
          exampleVi: 'Các loài cá ngừ di cư dành phần lớn vòng đời băng qua vùng nước khơi sâu.',
        },
        {
          en: 'sustainable yield',
          ipa: '/səˈsteɪ.nə.bəl jiːld/',
          vi: 'sản lượng khai thác bền vững tối đa mà quần thể vẫn tự phục hồi được',
          example: 'Harvest quotas must stay below maximum sustainable yield to buffer climate shocks.',
          exampleVi: 'Hạn ngạch đánh bắt phải duy trì dưới mức sản lượng bền vững tối đa để dự phòng trước sốc khí hậu.',
        },
      ],
      patterns: [
        {
          en: 'Enforcing [sustainable yield] limits and deterring [poaching] protects [pelagic] stocks better than unverified [biodiversity credits].',
          vi: 'Thực thi giới hạn [sản lượng bền vững] và ngăn chặn [khai thác trái phép] bảo vệ nguồn cá [tầng khơi] tốt hơn các [tín chỉ đa dạng sinh học] thiếu kiểm chứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'pelagic /pəˈlædʒ.ɪk/ · yield /jiːld/',
          ipa: '/pəˈlædʒ.ɪk · jiːld/',
          tip: {
            vi: 'Nhấn âm LAJ trong "pelagic" (puh-LAJ-ik) và giữ rõ âm cuối /ld/ trong "yield".',
            en: 'Stress LAJ in "pelagic" (puh-LAJ-ik) and finish "yield" with a clear /ld/.',
          },
          example: 'pelagic · yield · poaching',
        },
      ],
      audioLines: [
        'Marine treaties often stall because policing remote pelagic waters is logistically expensive.',
        'Satellite vessel tracking now helps coastal states curb illegal poaching outside territorial bays.',
        'Setting quotas conservatively below sustainable yield leaves room for marine heatwaves.',
        'Respond promptly in 8 seconds—state the ecological risk first, then the policy fix!',
      ],
      missionSteps: [
        {
          vi: 'Chạy 3 tình huống Speed Drill trong 8 giây/câu và kiểm tra lại độ chuẩn xác của các từ khóa sinh thái.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and check your precision on key ecology terms.',
        },
      ],
      voicePromptEn: 'Keeping catch quotas within sustainable yield and stopping poaching protects pelagic species far more reliably.',
      voicePromptVi: 'Giữ hạn ngạch đánh bắt trong ngưỡng sản lượng bền vững và chặn khai thác lậu bảo vệ các loài tầng khơi đáng tin cậy hơn hẳn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai quy hoạch Khu bảo tồn biển ven bờ cùng Tiến sĩ Mateo!',
        en: 'Day 7: Role-play designing a coastal marine sanctuary with Dr. Mateo!',
      },
      speedDrill: [
        {
          id: 'w348-sd1',
          promptEn: 'A highway cuts a national park in two, and wildlife sightings drop. Name the issue and the physical fix.',
          promptVi: 'Một tuyến cao tốc cắt đôi vườn quốc gia khiến thú hoang giảm mạnh. Gọi tên vấn đề và giải pháp vật lý.',
          sampleAnswerEn: 'That is habitat fragmentation; building vegetated ecological corridors restores safe wildlife movement.',
          sampleAnswerVi: 'Đó là phân mảnh sinh cảnh; xây các hành lang sinh thái phủ cây xanh sẽ khôi phục đường di chuyển an toàn.',
          targetSeconds: 8,
        },
        {
          id: 'w348-sd2',
          promptEn: 'Someone claims coral bleaching happens solely because of plastic litter. Correct them concisely.',
          promptVi: 'Có người cho rằng tẩy trắng san hô chỉ do rác thải nhựa. Hãy đính chính ngắn gọn.',
          sampleAnswerEn: 'Mass coral bleaching is driven primarily by thermal stress from marine heatwaves, compounded by ocean acidification.',
          sampleAnswerVi: 'Tẩy trắng san hô hàng loạt chủ yếu do căng thẳng nhiệt từ sóng nhiệt biển, cộng hưởng thêm bởi axit hóa đại dương.',
          targetSeconds: 8,
        },
        {
          id: 'w348-sd3',
          promptEn: 'Why is clearing coastal mangroves for shrimp ponds a false economy?',
          promptVi: 'Vì sao phá rừng ngập mặn ven biển để làm ao nuôi tôm lại là bài toán kinh tế sai lầm?',
          sampleAnswerEn: 'It destroys high-value blue carbon sequestration, storm buffers, and natural nursery habitats in one stroke.',
          sampleAnswerVi: 'Việc đó phá hủy cùng lúc khả năng cô lập carbon xanh giá trị cao, vành đai chắn bão và vườn ươm sinh sản tự nhiên.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week348-marine-sanctuary-roleplay',
      title: {
        vi: 'Nhập vai: Thiết kế khu bảo tồn biển & Đồng quản lý nghề cá',
        en: 'Role-Play: Designing a Coastal Marine Sanctuary',
      },
      subtitle: {
        vi: 'sanctuary, artisanal fishing, co-management, spillover effect',
        en: '6-turn policy negotiation with Marine Biologist Dr. Mateo',
      },
      goal: {
        vi: 'Thương lượng hài hòa giữa bảo tồn rạn san hô nghiêm ngặt và sinh kế ngư dân ven bờ.',
        en: 'Negotiate a balanced marine sanctuary plan uniting reef conservation with local fishers’ livelihoods.',
      },
      intro: {
        vi: 'Bạn là Điều phối viên Bảo tồn Biển họp cùng nhà sinh học biển Tiến sĩ Mateo. Ngư dân địa phương lo ngại khu bảo tồn mới sẽ cướp mất ngư trường của họ—hãy thuyết phục bằng giải pháp đồng quản lý.',
        en: 'As Marine Conservation Planner, you meet Marine Biologist Dr. Mateo to address local fishers’ fears about a new coastal sanctuary through co-management.',
      },
      vocab: [
        {
          en: 'sanctuary',
          ipa: '/ˈsæŋk.tʃu.er.i/',
          vi: 'khu bảo tồn / vùng trú ẩn an toàn cho sinh vật',
          example: 'Turning the degraded lagoon into a strict sanctuary allowed coral cover to rebound in five years.',
          exampleVi: 'Biến đầm phá suy thoái thành khu bảo tồn nghiêm ngặt giúp độ phủ san hô phục hồi sau năm năm.',
        },
        {
          en: 'artisanal fishing',
          ipa: '/ɑːrˈtɪz.ən.əl ˈfɪʃ.ɪŋ/',
          vi: 'nghề cá thủ công quy mô nhỏ (tàu nhỏ ven bờ, ít tàn phá đáy biển)',
          example: 'Zoning rules reserved nearshore reefs exclusively for low-impact artisanal fishing.',
          exampleVi: 'Quy định phân vùng dành riêng dải ven bờ cho nghề cá thủ công quy mô nhỏ ít tác động.',
        },
        {
          en: 'co-management',
          ipa: '/ˌkoʊˈmæn.ɪdʒ.mənt/',
          vi: 'đồng quản lý (chính quyền, nhà khoa học và cộng đồng ngư dân cùng giám sát)',
          example: 'Transparent co-management gives coastal villages a direct stake in reporting illegal trawlers.',
          exampleVi: 'Cơ chế đồng quản lý minh bạch giúp các làng ven biển có quyền lợi trực tiếp trong việc báo cáo tàu giã cào trái phép.',
        },
        {
          en: 'spillover effect',
          ipa: '/ˈspɪlˌoʊ.vɚ ɪˈfekt/',
          vi: 'hiệu ứng tràn (cá sinh sôi trong khu bảo tồn rồi bơi sang vùng được phép đánh bắt)',
          example: 'Within three years, the spillover effect boosted catch weights just outside the reserve boundary.',
          exampleVi: 'Trong vòng ba năm, hiệu ứng tràn đã làm tăng sản lượng đánh bắt ngay bên ngoài ranh giới khu bảo tồn.',
        },
      ],
      patterns: [
        {
          en: 'Through [co-management] around the core [sanctuary], the [spillover effect] soon lifts catches for local [artisanal fishing].',
          vi: 'Thông qua [đồng quản lý] quanh vùng lõi [khu bảo tồn], [hiệu ứng tràn] sẽ sớm nâng cao sản lượng cho [nghề cá thủ công] địa phương.',
        },
      ],
      pronunciation: [
        {
          sound: 'sanctuary /ˈsæŋk.tʃu.er.i/ · artisanal /ɑːrˈtɪz.ən.əl/',
          ipa: '/ˈsæŋk.tʃu.er.i · ɑːrˈtɪz.ən.əl/',
          tip: {
            vi: 'Đọc "sanctuary" là SANGK-choo-er-ee và nhấn âm TIZ trong "artisanal".',
            en: 'Pronounce "sanctuary" as SANGK-choo-er-ee and stress TIZ in "artisanal".',
          },
          example: 'sanctuary · artisanal · co-management',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Mateo',
          text: 'Our reef survey shows severe overfishing, yet local crews oppose locking off the entire bay.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'They are right to worry unless we pair the no-take sanctuary with community co-management.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Mateo',
          text: 'How would co-management work without weakening protection around fragile mangrove estuaries?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We seal the inner reef and mangroves, while reserving outer buffer zones for low-impact artisanal fishing.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Mateo',
          text: 'And how long before fishermen see tangible proof that the closure helps their income?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Usually within three years—once spawning stocks recover, the spillover effect raises catches right along the boundary.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với Tiến sĩ Mateo và tự nói 1 phút giải thích lợi ích kép của khu bảo tồn đồng quản lý.',
          en: 'Complete the 6-turn dialogue with Dr. Mateo and record a 1-minute wrap-up on co-managed marine sanctuaries.',
        },
      ],
      voicePromptEn: 'Combining a core marine sanctuary with co-management lets the spillover effect sustain local artisanal fishing.',
      voicePromptVi: 'Kết hợp vùng lõi khu bảo tồn biển với cơ chế đồng quản lý giúp hiệu ứng tràn nuôi sống nghề cá thủ công địa phương.',
      nextDayTeaser: {
        vi: 'Tuần 349: An ninh lương thực & Nông nghiệp công nghệ cao!',
        en: 'Week 349: Food Security & AgriTech Innovation!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp quy hoạch vùng biển ven bờ cùng Tiến sĩ Mateo để dung hòa bảo tồn rạn san hô và sinh kế ngư dân.',
          en: 'Coastal planning briefing with Dr. Mateo to reconcile reef protection with local fishing livelihoods.',
        },
        partnerName: 'Dr. Mateo',
        learnerRole: 'Điều phối viên Bảo tồn (Marine Planner)',
        lines: [
          {
            speaker: 'partner',
            en: 'Our dive transects confirm severe overfishing and trophic cascades, yet captains refuse a blanket ban across the bay.',
            vi: 'Khảo sát lặn xác nhận tình trạng khai thác quá mức và thác dinh dưỡng nghiêm trọng, nhưng thuyền trưởng phản đối lệnh cấm toàn vịnh.',
          },
          {
            speaker: 'learner',
            en: 'Instead of an across-the-board closure, let’s protect the core reef sanctuary and bring fleets into formal co-management.',
            vi: 'Thay vì đóng cửa toàn bộ, hãy bảo vệ vùng lõi khu bảo tồn rạn san hô và mời ngư dân tham gia đồng quản lý chính thức.',
            hint: {
              vi: 'Dùng "sanctuary" và "co-management".',
              en: 'Use "sanctuary" and "co-management".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good compromise—what about the industrial trawlers generating massive bycatch near our mangrove estuary?',
            vi: 'Thỏa hiệp hay đấy—còn các tàu giã cào công nghiệp gây đánh bắt ngoài ý muốn lớn gần vùng cửa sông ngập mặn thì sao?',
          },
          {
            speaker: 'learner',
            en: 'Ban bottom trawling outright nearshore so blue carbon nurseries recover, and reserve the buffer belt for artisanal fishing.',
            vi: 'Cấm hẳn giã cào đáy gần bờ để vườn ươm carbon xanh phục hồi, và dành vùng đệm cho nghề cá thủ công quy mô nhỏ.',
            hint: {
              vi: 'Dùng "blue carbon" và "artisanal fishing".',
              en: 'Include "blue carbon" and "artisanal fishing".',
            },
          },
          {
            speaker: 'partner',
            en: 'If captains accept those boundaries, what tangible payoff can we project for them within a few years?',
            vi: 'Nếu các thuyền trưởng chấp thuận ranh giới đó, ta có thể dự báo lợi ích cụ thể nào cho họ trong vài năm tới?',
          },
          {
            speaker: 'learner',
            en: 'As keystone species and spawning stocks rebuild inside the reserve, the spillover effect will reliably boost catches outside.',
            vi: 'Khi loài chủ chốt và đàn cá sinh sản phục hồi bên trong, hiệu ứng tràn sẽ giúp tăng sản lượng đánh bắt bền vững bên ngoài.',
            hint: {
              vi: 'Kết hợp "keystone species" và "spillover effect".',
              en: 'Combine "keystone species" and "spillover effect".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_349 = buildWeekLessons({
  weekNumber: 349,
  level: 'Level B2→C1',
  weekTitleVi: 'An ninh lương thực & Nông nghiệp công nghệ cao',
  weekTitleEn: 'Food Security & AgriTech Innovation',
  days: [
    {
      dayNumber: 1,
      slug: 'food-security-yield-gap-losses',
      title: {
        vi: 'An ninh lương thực, Khoảng trống năng suất & Thất thoát sau thu hoạch',
        en: 'Global Food Security & Supply Bottlenecks',
      },
      subtitle: {
        vi: 'food security, arable land, yield gap, post-harvest loss',
        en: 'Diagnose where calories and nutrition are lost before reaching plates',
      },
      goal: {
        vi: 'Phân tích các nút thắt cấu trúc của an ninh lương thực toàn cầu bằng từ vựng nông nghiệp – kinh tế trình độ C1.',
        en: 'Analyze structural bottlenecks in global food security using precise C1 agrifood terminology.',
      },
      intro: {
        vi: 'Thế giới không chỉ cần trồng thêm lương thực mà còn phải thu hẹp khoảng trống năng suất trên diện tích đất canh tác hữu hạn và chặn thất thoát sau thu hoạch. Tuần 349 bắt đầu từ bức tranh vĩ mô này.',
        en: 'Feeding a growing population means closing productivity gaps on finite arable land and curbing post-harvest spoilage. Week 349 opens with this systems view.',
      },
      vocab: [
        {
          en: 'food security',
          ipa: '/fuːd sɪˈkjʊr.ə.t̬i/',
          vi: 'an ninh lương thực (mọi người đều tiếp cận được thực phẩm an toàn, đủ dinh dưỡng ổn định)',
          example: 'Export bans during droughts often undermine global food security for import-dependent nations.',
          exampleVi: 'Lệnh cấm xuất khẩu trong mùa hạn thường làm suy yếu an ninh lương thực toàn cầu đối với các nước phụ thuộc nhập khẩu.',
        },
        {
          en: 'arable land',
          ipa: '/ˈer.ə.bəl lænd/',
          vi: 'đất canh tác được (đất phù hợp để trồng trọt)',
          example: 'Urban sprawl and soil salinization are steadily shrinking prime arable land.',
          exampleVi: 'Đô thị hóa tràn lan và nhiễm mặn đất đang thu hẹp dần diện tích đất canh tác màu mỡ.',
        },
        {
          en: 'yield gap',
          ipa: '/jiːld ɡæp/',
          vi: 'khoảng trống năng suất (chênh lệch giữa năng suất thực tế và tiềm năng tối đa)',
          example: 'Better irrigation scheduling can close the yield gap on smallholder grain farms.',
          exampleVi: 'Lên lịch tưới tiêu tốt hơn có thể thu hẹp khoảng trống năng suất tại các nông hộ trồng ngũ cốc nhỏ.',
        },
        {
          en: 'post-harvest loss',
          ipa: '/ˌpoʊstˈhɑːr.vɪst lɔːs/',
          vi: 'thất thoát sau thu hoạch (hư hỏng trong lưu trữ, vận chuyển trước khi tới người tiêu dùng)',
          example: 'Solar-powered cooling hubs sharply reduced post-harvest loss among tropical fruit growers.',
          exampleVi: 'Các trạm làm mát bằng năng lượng mặt trời đã giảm mạnh thất thoát sau thu hoạch cho nông dân trồng trái cây nhiệt đới.',
        },
      ],
      patterns: [
        {
          en: 'With [arable land] constrained, strengthening [food security] depends on narrowing the [yield gap] and cutting [post-harvest loss].',
          vi: 'Khi [đất canh tác] bị giới hạn, củng cố [an ninh lương thực] phụ thuộc vào việc thu hẹp [khoảng trống năng suất] và giảm [thất thoát sau thu hoạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'arable /ˈer.ə.bəl/ · post-harvest /ˌpoʊstˈhɑːr.vɪst/',
          ipa: '/ˈer.ə.bəl · ˌpoʊstˈhɑːr.vɪst/',
          tip: {
            vi: 'Đọc "arable" là ER-uh-buhl (nhấn âm đầu) và giữ rõ âm /st/ nối sang "harvest".',
            en: 'Stress the first syllable in "arable" (ER-uh-buhl) and link cleanly into "harvest".',
          },
          example: 'arable land · yield gap · post-harvest',
        },
      ],
      audioLines: [
        'Expanding farmland into remaining forests carries massive biodiversity and climate penalties.',
        'Instead, boosting food security requires getting higher, steadier output from existing arable land.',
        'Closing the yield gap often comes down to timely soil data, resilient seed varieties, and fair credit.',
        'Just as critically, cutting post-harvest loss saves water and fertilizer already invested in the crop.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm 1 nhận định về lý do giảm thất thoát sau thu hoạch hiệu quả hơn khai hoang thêm đất.',
          en: 'Listen to the 4 lines and record a 20-second statement on why cutting post-harvest loss beats clearing new land.',
        },
      ],
      voicePromptEn: 'Closing the yield gap and cutting post-harvest loss protects food security without sacrificing more arable land.',
      voicePromptVi: 'Thu hẹp khoảng trống năng suất và giảm thất thoát sau thu hoạch bảo vệ an ninh lương thực mà không phải đánh đổi thêm đất canh tác.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nông nghiệp chính xác (Precision Ag), Viễn thám & Bài nghe kiểm tra!',
        en: 'Day 2: Precision agriculture, remote sensing, and a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'precision-ag-remote-sensing',
      title: {
        vi: 'Nông nghiệp chính xác & Công nghệ viễn thám đồng ruộng',
        en: 'Precision Agriculture & Remote Sensing',
      },
      subtitle: {
        vi: 'precision agriculture, remote sensing, variable-rate, agronomy',
        en: 'Apply data-driven inputs to optimize yields and cut runoff',
      },
      goal: {
        vi: 'Nghe hiểu cách vệ tinh, drone và cảm biến giúp bón phân, tưới nước chính xác từng mét vuông ruộng.',
        en: 'Comprehend how satellite imaging and variable-rate tools optimize crop inputs in precision farming.',
      },
      intro: {
        vi: 'Thay vì rải cùng một lượng phân bón lên cả cánh đồng, nông nghiệp chính xác dùng dữ liệu viễn thám để cấp đúng chất dinh dưỡng vào nơi cây đang thiếu. Hôm nay bạn luyện nghe chủ đề này kèm quiz 3 câu.',
        en: 'Rather than blanketing an entire field uniformly, precision agriculture uses remote sensing to tailor water and nutrients zone by zone. Today features a 3-item listening check.',
      },
      vocab: [
        {
          en: 'precision agriculture',
          ipa: '/prɪˈsɪʒ.ən ˈæɡ.rɪ.kʌl.tʃɚ/',
          vi: 'nông nghiệp chính xác (canh tác dựa trên dữ liệu cảm biến, GPS để tối ưu đầu vào)',
          example: 'Precision agriculture helps growers cut nitrogen fertilizer use without sacrificing grain quality.',
          exampleVi: 'Nông nghiệp chính xác giúp nông dân giảm lượng phân đạm mà vẫn giữ nguyên chất lượng hạt.',
        },
        {
          en: 'remote sensing',
          ipa: '/rɪˈmoʊt ˈsen.sɪŋ/',
          vi: 'công nghệ viễn thám (thu thập dữ liệu mặt đất từ vệ tinh hoặc máy bay không người lái)',
          example: 'Multispectral remote sensing detects early crop moisture stress days before leaves visibly wilt.',
          exampleVi: 'Viễn thám đa phổ phát hiện sớm tình trạng thiếu ẩm của cây trồng vài ngày trước khi lá kịp héo.',
        },
        {
          en: 'variable-rate',
          ipa: '/ˈver.i.ə.bəl reɪt/',
          vi: 'tỷ lệ biến thiên (tự động điều chỉnh liều lượng phân/nước theo từng khu vực đất)',
          example: 'GPS-guided sprayers enable variable-rate application across uneven soil patches.',
          exampleVi: 'Máy phun dẫn đường GPS cho phép áp dụng liều lượng biến thiên trên các vùng đất không đồng đều.',
        },
        {
          en: 'agronomy',
          ipa: '/əˈɡrɑː.nə.mi/',
          vi: 'nông học (khoa học quản lý đất và sản xuất cây trồng)',
          example: 'Data tools work best when paired with sound local agronomy and field scouting.',
          exampleVi: 'Các công cụ dữ liệu phát huy tối đa hiệu quả khi kết hợp với kiến thức nông học vững chắc tại đồng ruộng.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [remote sensing] with [agronomy], [precision agriculture] enables [variable-rate] dosing that cuts waste.',
          vi: 'Khi kết hợp [viễn thám] với [nông học], [nông nghiệp chính xác] cho phép rải [liều lượng biến thiên] giúp giảm lãng phí.',
        },
      ],
      pronunciation: [
        {
          sound: 'precision /prɪˈsɪʒ.ən/ · agronomy /əˈɡrɑː.nə.mi/',
          ipa: '/prɪˈsɪʒ.ən · əˈɡrɑː.nə.mi/',
          tip: {
            vi: 'Âm giữa "precision" là /ʒ/ (giống "vision"), và "agronomy" nhấn âm GRON.',
            en: 'Use /ʒ/ in "precision" (like "vision"), and stress GRON in "agronomy".',
          },
          example: 'precision · agronomy · variable-rate',
        },
      ],
      audioLines: [
        'Traditional farming often applies identical water and fertilizer doses across every corner of a field.',
        'Precision agriculture replaces guesswork with soil sensors and aerial remote sensing imagery.',
        'When satellites spot nutrient deficits in one corner, tractors switch to variable-rate spreading automatically.',
        'Still, seasoned agronomy expertise remains essential to interpret anomalies caused by pests rather than drought.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành bài trắc nghiệm 3 câu và thu âm lại lợi ích của bón phân biến thiên.',
          en: 'Listen to the passage, complete the 3-item quiz, and record why variable-rate application saves inputs.',
        },
      ],
      voicePromptEn: 'Combining remote sensing with local agronomy turns precision agriculture and variable-rate dosing into real savings.',
      voicePromptVi: 'Kết hợp viễn thám với nông học địa phương giúp nông nghiệp chính xác và rải liều lượng biến thiên tạo ra tiết kiệm thực sự.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nông trại thẳng đứng (Vertical Farming) & Thủy canh trong đô thị!',
        en: 'Day 3: Vertical farming, hydroponics, and energy trade-offs!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ đoạn giới thiệu về nông nghiệp chính xác và chọn đáp án đúng.',
          en: 'Listen to the precision-agriculture briefing and choose the correct option.',
        },
        items: [
          {
            id: 'w349-d2-q1',
            audioText: 'Precision agriculture replaces guesswork with soil sensors and aerial remote sensing imagery.',
            question: {
              vi: 'Nông nghiệp chính xác thay thế cách làm phỏng đoán truyền thống bằng gì?',
              en: 'What replaces guesswork in precision agriculture?',
            },
            options: [
              'Doubling chemical fertilizer across all acres',
              'Soil sensors and aerial remote sensing imagery',
              'Importing extra seasonal farm labor',
              'Eliminating irrigation canals entirely',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cảm biến đất và ảnh viễn thám trên cao giúp ra quyết định dựa trên dữ liệu thay vì phỏng đoán.',
              en: 'It relies on soil sensors and aerial remote sensing imagery.',
            },
          },
          {
            id: 'w349-d2-q2',
            audioText: 'When satellites spot nutrient deficits in one corner, tractors switch to variable-rate spreading automatically.',
            question: {
              vi: 'Máy kéo phản ứng thế nào khi vệ tinh phát hiện vùng thiếu dinh dưỡng?',
              en: 'How do tractors respond when satellites detect localized nutrient deficits?',
            },
            options: [
              'They stop harvesting for the rest of the season',
              'They switch automatically to variable-rate spreading',
              'They plow under the affected crop immediately',
              'They broadcast uniform water across the whole farm',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Máy kéo tự động chuyển sang rải theo tỷ lệ biến thiên đúng khu vực cần bổ sung.',
              en: 'They automatically apply variable-rate spreading tailored to that zone.',
            },
          },
          {
            id: 'w349-d2-q3',
            audioText: 'Still, seasoned agronomy expertise remains essential to interpret anomalies caused by pests rather than drought.',
            question: {
              vi: 'Vì sao chuyên môn nông học (agronomy) vẫn không thể thiếu?',
              en: 'Why does agronomy expertise remain essential alongside satellite tools?',
            },
            options: [
              'To distinguish pest anomalies from drought stress',
              'To repair damaged satellite launch vehicles',
              'To negotiate supermarket retail packaging',
              'To replace digital GPS receivers manually',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Cần chuyên gia nông học để phân biệt bất thường trên ảnh do sâu bệnh hay do thiếu nước.',
              en: 'Agronomists distinguish pest damage from drought stress when interpreting sensor anomalies.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'vertical-farming-hydroponics-energy',
      title: {
        vi: 'Nông trại thẳng đứng, Thủy canh & Bài toán năng lượng',
        en: 'Vertical Farming & Controlled Environments',
      },
      subtitle: {
        vi: 'vertical farming, hydroponics, controlled environment, resource intensity',
        en: 'Evaluate water savings against lighting and power costs',
      },
      goal: {
        vi: 'Đánh giá khách quan cả ưu điểm tiết kiệm nước lẫn thách thức điện năng của nông trại trong nhà.',
        en: 'Objectively weigh the water efficiency of indoor vertical farms against their electricity demands.',
      },
      intro: {
        vi: 'Nông trại thẳng đứng dùng ít hơn tới 90% nước so với ngoài đồng, nhưng đèn LED chiếu sáng 16 tiếng mỗi ngày tiêu tốn lượng điện lớn. Ngày 3 giúp bạn bình luận cân bằng hai mặt này.',
        en: 'Indoor vertical farms slash water consumption dramatically, yet artificial lighting and climate control demand substantial power. Day 3 sharpens balanced evaluation.',
      },
      vocab: [
        {
          en: 'vertical farming',
          ipa: '/ˈvɜːr.t̬ɪ.kəl ˈfɑːr.mɪŋ/',
          vi: 'nông nghiệp thẳng đứng (trồng cây nhiều tầng trong không gian khép kín)',
          example: 'Urban vertical farming delivers crisp leafy greens hours after harvest with minimal transport.',
          exampleVi: 'Nông nghiệp thẳng đứng đô thị cung cấp rau lá tươi chỉ vài giờ sau thu hoạch với quãng đường vận chuyển tối thiểu.',
        },
        {
          en: 'hydroponics',
          ipa: '/ˌhaɪ.drəˈpɑː.nɪks/',
          vi: 'thủy canh (trồng cây không dùng đất mà dùng dung dịch dinh dưỡng tuần hoàn)',
          example: 'Closed-loop hydroponics recirculates nutrient water, preventing agricultural runoff into rivers.',
          exampleVi: 'Hệ thống thủy canh tuần hoàn khép kín tái sử dụng nước dinh dưỡng, ngăn dòng chảy ô nhiễm ra sông.',
        },
        {
          en: 'controlled environment',
          ipa: '/kənˈtroʊld ɪnˈvaɪ.rən.mənt/',
          vi: 'môi trường kiểm soát (điều chỉnh chủ động nhiệt độ, độ ẩm, ánh sáng và CO2)',
          example: 'Growing herbs in a controlled environment shields harvests from hailstorms and heatwaves.',
          exampleVi: 'Trồng thảo mộc trong môi trường kiểm soát giúp bảo vệ mùa vụ khỏi mưa đá và sóng nhiệt.',
        },
        {
          en: 'resource intensity',
          ipa: '/ˈriː.sɔːrs ɪnˈten.sə.t̬i/',
          vi: 'cường độ tiêu thụ tài nguyên (lượng điện, nước hoặc vốn trên mỗi đơn vị sản phẩm)',
          example: 'High electricity resource intensity currently limits indoor farms mainly to fast-growing greens.',
          exampleVi: 'Cường độ tiêu thụ điện năng cao hiện vẫn giới hạn nông trại trong nhà chủ yếu ở các loại rau lớn nhanh.',
        },
      ],
      patterns: [
        {
          en: 'Although [hydroponics] in a [controlled environment] slashes water use, high energy [resource intensity] still constrains [vertical farming].',
          vi: 'Dù [thủy canh] trong [môi trường kiểm soát] giảm mạnh lượng nước, [cường độ tiêu thụ] điện năng cao vẫn đang giới hạn [nông nghiệp thẳng đứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'hydroponics /ˌhaɪ.drəˈpɑː.nɪks/ · intensity /ɪnˈten.sə.t̬i/',
          ipa: '/ˌhaɪ.drəˈpɑː.nɪks · ɪnˈten.sə.t̬i/',
          tip: {
            vi: 'Nhấn âm PON trong "hydroponics" và TEN trong "intensity".',
            en: 'Stress PON in "hydroponics" and TEN in "intensity".',
          },
          example: 'hydroponics · controlled · intensity',
        },
      ],
      audioLines: [
        'As climate volatility disrupts open-field harvests, controlled environment agriculture offers year-round predictability.',
        'Through recirculating hydroponics, indoor facilities save up to ninety percent of the water used outdoors.',
        'Yet replacing free sunlight with LED arrays creates steep electricity resource intensity.',
        'Consequently, vertical farming excels at high-margin greens rather than calorie-dense staple grains.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi nói to vì sao lúa mì hay lúa gạo chưa phù hợp trồng trong nông trại thẳng đứng.',
          en: 'Listen and explain aloud why staple grains like wheat or rice are rarely viable in indoor vertical farms.',
        },
      ],
      voicePromptEn: 'Hydroponics inside controlled environments saves water, yet energy resource intensity restricts vertical farming to fast greens.',
      voicePromptVi: 'Thủy canh trong môi trường kiểm soát tiết kiệm nước, nhưng cường độ tiêu thụ năng lượng giới hạn nông trại thẳng đứng ở rau ăn lá ngắn ngày.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cây trồng chịu hạn, Hệ vi sinh vật đất & Nông nghiệp tái sinh!',
        en: 'Day 4: Drought-tolerant seeds, soil microbiomes, and regenerative farming!',
      },
    },
    {
      dayNumber: 4,
      slug: 'drought-resilient-regenerative-soil',
      title: {
        vi: 'Giống cây chịu hạn & Nông nghiệp tái sinh bảo vệ đất',
        en: 'Drought-Resilient Crops & Regenerative Soil',
      },
      subtitle: {
        vi: 'drought-tolerant, regenerative agriculture, soil microbiome, monoculture',
        en: 'Compare brittle monocultures with biologically rich living soils',
      },
      goal: {
        vi: 'Phân tích lý do canh tác độc canh làm suy kiệt đất và cách nông nghiệp tái sinh khôi phục độ phì tự nhiên.',
        en: 'Contrast vulnerable monocultures with regenerative agriculture and healthy soil microbiomes.',
      },
      intro: {
        vi: 'Đất nông nghiệp khỏe mạnh là một hệ sinh thái sống chứa hàng tỷ vi sinh vật giúp giữ ẩm và chống chịu hạn hán. Ngày 4 tập trung vào giống cây thích ứng khí hậu và phục hồi đất.',
        en: 'Healthy topsoil is a living ecosystem whose microbial networks hold moisture and cycle nutrients naturally. Day 4 explores resilient genetics and living soils.',
      },
      vocab: [
        {
          en: 'drought-tolerant',
          ipa: '/ˈdraʊtˌtɑː.lɚ.ənt/',
          vi: 'chịu hạn tốt (có khả năng sống và cho năng suất khi thiếu nước kéo dài)',
          example: 'Gene editing has accelerated the breeding of drought-tolerant maize varieties for dry corridors.',
          exampleVi: 'Chỉnh sửa gen đã đẩy nhanh việc lai tạo các giống ngô chịu hạn tốt cho các vùng hành lang khô hạn.',
        },
        {
          en: 'regenerative agriculture',
          ipa: '/rɪˈdʒen.ɚ.ə.t̬ɪv ˈæɡ.rɪ.kʌl.tʃɚ/',
          vi: 'nông nghiệp tái sinh (giảm cày xới, trồng cây che phủ để phục hồi độ màu mỡ và giữ carbon)',
          example: 'Cover cropping and reduced tillage sit at the heart of regenerative agriculture.',
          exampleVi: 'Trồng cây che phủ và giảm cày xới là trọng tâm của nông nghiệp tái sinh.',
        },
        {
          en: 'soil microbiome',
          ipa: '/sɔɪl ˌmaɪ.kroʊˈbaɪ.oʊm/',
          vi: 'hệ vi sinh vật đất (nấm rễ và vi khuẩn có lợi giúp cây hấp thụ dưỡng chất)',
          example: 'Heavy synthetic fungicide applications can disrupt the delicate soil microbiome.',
          exampleVi: 'Việc phun thuốc diệt nấm tổng hợp quá liều có thể phá vỡ hệ vi sinh vật đất mong manh.',
        },
        {
          en: 'monoculture',
          ipa: '/ˈmɑː.noʊˌkʌl.tʃɚ/',
          vi: 'độc canh (trồng duy nhất một giống cây trên diện tích lớn qua nhiều vụ)',
          example: 'Vast corn monoculture belts remain highly vulnerable to single-pathogen outbreaks.',
          exampleVi: 'Các vành đai độc canh ngô rộng lớn rất dễ tổn thương trước dịch bệnh từ một tác nhân duy nhất.',
        },
      ],
      patterns: [
        {
          en: 'Unlike brittle [monoculture] plots, [regenerative agriculture] nurtures the [soil microbiome] and supports [drought-tolerant] harvests.',
          vi: 'Khác với các mảnh ruộng [độc canh] dễ tổn thương, [nông nghiệp tái sinh] nuôi dưỡng [hệ vi sinh vật đất] và nâng đỡ mùa vụ [chịu hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'regenerative /rɪˈdʒen.ɚ.ə.t̬ɪv/ · microbiome /ˌmaɪ.kroʊˈbaɪ.oʊm/',
          ipa: '/rɪˈdʒen.ɚ.ə.t̬ɪv · ˌmaɪ.kroʊˈbaɪ.oʊm/',
          tip: {
            vi: 'Nhấn âm JEN trong "regenerative" và BI trong "microbiome".',
            en: 'Stress JEN in "regenerative" and BI in "microbiome".',
          },
          example: 'regenerative · microbiome · monoculture',
        },
      ],
      audioLines: [
        'Industrial monoculture simplifies harvesting machinery, yet it strips organic matter from topsoil year after year.',
        'By contrast, regenerative agriculture keeps living roots in the ground using diverse cover crops.',
        'Those roots feed a thriving soil microbiome that acts like a sponge during prolonged dry spells.',
        'Combined with drought-tolerant seeds, healthier soils stabilize farm incomes amid erratic rainfall.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi so sánh ngắn gọn bằng tiếng Anh giữa canh tác độc canh và nông nghiệp tái sinh.',
          en: 'Listen to the 4 lines and compare monoculture with regenerative soil management in 30 seconds.',
        },
      ],
      voicePromptEn: 'Moving beyond monoculture through regenerative agriculture strengthens the soil microbiome alongside drought-tolerant crops.',
      voicePromptVi: 'Vượt qua mô hình độc canh nhờ nông nghiệp tái sinh giúp củng cố hệ vi sinh vật đất song hành cùng giống cây chịu hạn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Protein thay thế, Nông nghiệp tế bào & Chuyển dịch khẩu phần!',
        en: 'Day 5: Alternative proteins, precision fermentation, and consumer adoption!',
      },
    },
    {
      dayNumber: 5,
      slug: 'alternative-proteins-cellular-ag',
      title: {
        vi: 'Protein thay thế & Công nghệ nông nghiệp tế bào',
        en: 'Alternative Proteins & Cellular Agriculture',
      },
      subtitle: {
        vi: 'cellular agriculture, fermentation, palatability, protein transition',
        en: 'Analyze biotech food innovation and consumer acceptance',
      },
      goal: {
        vi: 'Thảo luận khách quan về vai trò của lên men chính xác và thịt nuôi cấy tế bào trong giảm phát thải chăn nuôi.',
        en: 'Discuss precision fermentation and cellular agriculture with balanced attention to cost and consumer taste.',
      },
      intro: {
        vi: 'Ngành protein thay thế đã vượt ra khỏi đậu phụ truyền thống để tiến tới lên men chính xác (fermentation) và nuôi cấy tế bào. Nhưng rào cản lớn nhất vẫn là giá thành và độ ngon miệng (palatability).',
        en: 'Alternative protein innovation now spans precision fermentation and cultivated cells, yet widespread adoption hinges on price parity and palatability.',
      },
      vocab: [
        {
          en: 'cellular agriculture',
          ipa: '/ˈsel.jə.lɚ ˈæɡ.rɪ.kʌl.tʃɚ/',
          vi: 'nông nghiệp tế bào (nuôi cấy tế bào động vật hoặc vi sinh để tạo thực phẩm không qua giết mổ)',
          example: 'Cellular agriculture aims to produce real dairy proteins without maintaining massive cattle herds.',
          exampleVi: 'Nông nghiệp tế bào hướng tới tạo ra protein sữa thật mà không cần duy trì đàn gia súc khổng lồ.',
        },
        {
          en: 'fermentation',
          ipa: '/ˌfɜːr.menˈteɪ.ʃən/',
          vi: 'công nghệ lên men (dùng vi sinh vật chuyển hóa đường thành protein, hương vị hoặc dưỡng chất)',
          example: 'Precision fermentation already supplies animal-free rennet for most commercial cheesemaking.',
          exampleVi: 'Công nghệ lên men chính xác hiện đã cung cấp enzyme không nguồn gốc động vật cho phần lớn ngành làm phô mai thương mại.',
        },
        {
          en: 'palatability',
          ipa: '/ˌpæl.ə.t̬əˈbɪl.ə.t̬i/',
          vi: 'độ ngon miệng, sự hấp dẫn về hương vị và kết cấu món ăn',
          example: 'Even climate-conscious diners reject meat alternatives that fall short on texture and palatability.',
          exampleVi: 'Ngay cả thực khách quan tâm khí hậu cũng từ chối món thay thế thịt nếu kết cấu và độ ngon miệng chưa đạt.',
        },
        {
          en: 'protein transition',
          ipa: '/ˈproʊ.tiːn trænˈzɪʃ.ən/',
          vi: 'quá trình chuyển dịch nguồn đạm (giảm tỷ trọng đạm động vật phát thải cao sang nguồn bền vững hơn)',
          example: 'Blended burgers mixing beef with fungi represent a pragmatic step in the protein transition.',
          exampleVi: 'Bánh mì kẹp pha trộn thịt bò và nấm là bước đi thực tế trong quá trình chuyển dịch nguồn đạm.',
        },
      ],
      patterns: [
        {
          en: 'To accelerate the [protein transition], [cellular agriculture] and [fermentation] must match conventional meat in price and [palatability].',
          vi: 'Để đẩy nhanh [chuyển dịch nguồn đạm], [nông nghiệp tế bào] và [công nghệ lên men] phải sánh ngang thịt truyền thống về giá và [độ ngon miệng].',
        },
      ],
      pronunciation: [
        {
          sound: 'fermentation /ˌfɜːr.menˈteɪ.ʃən/ · palatability /ˌpæl.ə.t̬əˈbɪl.ə.t̬i/',
          ipa: '/ˌfɜːr.menˈteɪ.ʃən · ˌpæl.ə.t̬əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TAY trong "fermentation" và BIL trong "palatability".',
            en: 'Stress TAY in "fermentation" and BIL in "palatability".',
          },
          example: 'fermentation · palatability · cellular',
        },
      ],
      audioLines: [
        'Livestock production uses vast tracts of pasture and feed crops while emitting potent methane.',
        'Proponents of the protein transition look to precision fermentation and cellular agriculture to ease land pressure.',
        'However, scaling sterile bioreactors to grocery-aisle prices remains an engineering hurdle.',
        'Ultimately, taste, texture, and cultural palatability decide whether shoppers make repeat purchases.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu quan điểm của bạn về hai rào cản lớn nhất của thịt nuôi cấy hoặc đạm lên men.',
          en: 'Listen and summarize aloud the two biggest commercial hurdles facing alternative proteins.',
        },
      ],
      voicePromptEn: 'Scaling fermentation and cellular agriculture for the protein transition requires both affordability and genuine palatability.',
      voicePromptVi: 'Mở rộng công nghệ lên men và nông nghiệp tế bào cho chuyển dịch đạm đòi hỏi cả giá hợp lý lẫn độ ngon miệng thực sự.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ nhanh về an ninh lương thực & AgriTech!',
        en: 'Day 6: 8-second Speed Drill on food security and AgriTech!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week349-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: An ninh lương thực & Nông nghiệp công nghệ cao',
        en: 'Speed Drill: Food Security & AgriTech',
      },
      subtitle: {
        vi: 'food sovereignty, cold chain, biofortification, scalability',
        en: 'Respond in 8 seconds to supply-chain and AgriTech trade-offs',
      },
      goal: {
        vi: 'Đưa ra lập luận nhanh, sắc bén trong 8 giây về chuỗi lạnh, chủ quyền lương thực và khả năng nhân rộng công nghệ.',
        en: 'Deliver sharp 8-second C1 critiques on cold chains, biofortification, and AgriTech scalability.',
      },
      intro: {
        vi: 'Speed Drill Tuần 349 kiểm tra khả năng phản biện công nghệ nông nghiệp và chính sách lương thực chỉ trong 8 giây cho mỗi câu hỏi.',
        en: 'Week 349 Speed Drill tests how fast you can diagnose agrifood trade-offs and propose targeted fixes within 8 seconds.',
      },
      vocab: [
        {
          en: 'food sovereignty',
          ipa: '/fuːd ˈsɑːv.rən.t̬i/',
          vi: 'chủ quyền lương thực (quyền của cộng đồng/quốc gia tự chủ hệ thống thực phẩm phù hợp văn hóa và sinh thái)',
          example: 'Seed-saving cooperatives strengthen rural food sovereignty against corporate price spikes.',
          exampleVi: 'Các hợp tác xã lưu giữ giống bản địa củng cố chủ quyền lương thực nông thôn trước biến động giá.',
        },
        {
          en: 'cold chain',
          ipa: '/ˈkoʊld tʃeɪn/',
          vi: 'chuỗi cung ứng lạnh (hệ thống bảo quản nhiệt độ thấp liên tục từ nông trại tới siêu thị)',
          example: 'Expanding rural cold chain access halves spoilage for dairy and berry producers.',
          exampleVi: 'Mở rộng chuỗi lạnh nông thôn giúp giảm một nửa tỷ lệ hư hỏng cho người nuôi bò sữa và trồng dâu.',
        },
        {
          en: 'biofortification',
          ipa: '/ˌbaɪ.oʊ.fɔːr.t̬ə.fəˈkeɪ.ʃən/',
          vi: 'tăng cường vi chất sinh học (lai tạo cây trồng giàu sắt, kẽm hoặc vitamin tự nhiên)',
          example: 'Iron-rich biofortification of staple beans combats hidden malnutrition affordably.',
          exampleVi: 'Tăng cường vi chất sắt sinh học trong giống đậu phổ thông giúp chống suy dinh dưỡng vi chất hiệu quả.',
        },
        {
          en: 'scalability',
          ipa: '/ˌskeɪ.ləˈbɪl.ə.t̬i/',
          vi: 'khả năng mở rộng quy mô (vận hành hiệu quả khi tăng sản lượng gấp nhiều lần)',
          example: 'Investors always scrutinize unit-cost scalability before backing hardware-heavy AgriTech.',
          exampleVi: 'Nhà đầu tư luôn soi kỹ khả năng mở rộng quy mô chi phí đơn vị trước khi rót vốn vào AgriTech nặng phần cứng.',
        },
      ],
      patterns: [
        {
          en: 'Investing in rural [cold chain] infrastructure and [biofortification] offers faster [scalability] while reinforcing local [food sovereignty].',
          vi: 'Đầu tư vào hạ tầng [chuỗi lạnh] nông thôn và [tăng cường vi chất sinh học] mang lại [khả năng nhân rộng] nhanh hơn trong khi củng cố [chủ quyền lương thực].',
        },
      ],
      pronunciation: [
        {
          sound: 'sovereignty /ˈsɑːv.rən.t̬i/ · biofortification /ˌbaɪ.oʊ.fɔːr.t̬ə.fəˈkeɪ.ʃən/',
          ipa: '/ˈsɑːv.rən.t̬i · ˌbaɪ.oʊ.fɔːr.t̬ə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Đọc "sovereignty" là SOV-ruhn-tee (âm "g" câm) và nhấn KAY trong "biofortification".',
            en: 'Keep the "g" silent in "sovereignty" (SOV-ruhn-tee) and stress KAY in "biofortification".',
          },
          example: 'sovereignty · cold chain · scalability',
        },
      ],
      audioLines: [
        'Smart drones mean little if farmers lose thirty percent of tomatoes waiting for unrefrigerated trucks.',
        'Strengthening the cold chain often delivers higher returns per dollar than experimental farm gadgets.',
        'At the same time, biofortification tackles micronutrient deficiencies inside everyday staple diets.',
        'Aim for 8-second clarity: pinpoint the bottleneck and name the practical solution!',
      ],
      missionSteps: [
        {
          vi: 'Thực hiện đủ 3 câu hỏi Speed Drill trong 8 giây/câu và thu âm lượt 2 không cần nhìn chữ.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and run round two without reading.',
        },
      ],
      voicePromptEn: 'Rural cold chain hubs and crop biofortification deliver high scalability while strengthening regional food sovereignty.',
      voicePromptVi: 'Các trạm chuỗi lạnh nông thôn và tăng cường vi chất sinh học mang lại khả năng nhân rộng cao đồng thời củng cố chủ quyền lương thực.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai gọi vốn AgriTech nông nghiệp thông minh với Nhà đầu tư Claire!',
        en: 'Day 7: Role-play an AgriTech investment pitch with Claire!',
      },
      speedDrill: [
        {
          id: 'w349-sd1',
          promptEn: 'A regional vegetable belt produces plenty of food, yet half spoils before reaching cities. What is missing?',
          promptVi: 'Một vùng rau sản xuất rất nhiều nhưng một nửa bị hỏng trước khi tới thành phố. Hệ thống đang thiếu gì?',
          sampleAnswerEn: 'It lacks a reliable cold chain, causing massive post-harvest loss that wastes water and farmer income.',
          sampleAnswerVi: 'Vùng này thiếu chuỗi lạnh ổn định, gây thất thoát sau thu hoạch lớn và lãng phí nước lẫn thu nhập nông dân.',
          targetSeconds: 8,
        },
        {
          id: 'w349-sd2',
          promptEn: 'A startup wants to grow wheat inside multi-story LED skyscrapers. Challenge its scalability.',
          promptVi: 'Một startup muốn trồng lúa mì trong tòa nhà đèn LED nhiều tầng. Hãy phản biện tính khả thi nhân rộng.',
          sampleAnswerEn: 'Vertical farming has too much energy resource intensity for staple grains; it scales better for fast leafy greens.',
          sampleAnswerVi: 'Nông trại thẳng đứng tiêu tốn quá nhiều điện năng cho cây lương thực chính; mô hình này chỉ hợp mở rộng với rau lá ngắn ngày.',
          targetSeconds: 8,
        },
        {
          id: 'w349-sd3',
          promptEn: 'How can precision agriculture help a river polluted by excess chemical fertilizer?',
          promptVi: 'Nông nghiệp chính xác giúp giảm ô nhiễm sông do dư thừa phân bón hóa học bằng cách nào?',
          sampleAnswerEn: 'Remote sensing guides variable-rate spreading so crops absorb nutrients locally instead of washing them into waterways.',
          sampleAnswerVi: 'Viễn thám dẫn đường rải phân theo tỷ lệ biến thiên giúp cây hấp thụ tại chỗ thay vì rửa trôi xuống sông suối.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week349-agritech-pitch-roleplay',
      title: {
        vi: 'Nhập vai: Thẩm định dự án AgriTech thích ứng khí hậu',
        en: 'Role-Play: Pitching Climate-Smart AgriTech',
      },
      subtitle: {
        vi: 'unit economics, adoption, smallholder, agritech',
        en: '6-turn investor Q&A with Venture Partner Claire',
      },
      goal: {
        vi: 'Trả lời thuyết phục các câu hỏi hóc búa của nhà đầu tư về bài toán chi phí và khả năng tiếp cận nông hộ nhỏ.',
        en: 'Defend AgriTech unit economics and smallholder adoption in a 6-turn investor Q&A.',
      },
      intro: {
        vi: 'Bạn là Nhà sáng lập nền tảng AgriTech kết hợp cảm biến đất, viễn thám và trạm làm mát năng lượng mặt trời. Nhà đầu tư Claire sẽ chất vấn về hiệu quả kinh tế đơn vị (unit economics) và mức độ sẵn sàng của nông dân.',
        en: 'As an AgriTech founder combining remote sensing with solar cooling hubs, you field tough due-diligence questions from venture partner Claire.',
      },
      vocab: [
        {
          en: 'unit economics',
          ipa: '/ˈjuː.nɪt ˌek.əˈnɑː.mɪks/',
          vi: 'kinh tế học đơn vị (lợi nhuận và chi phí tính trên từng khách hàng hoặc từng héc-ta)',
          example: 'Software subscriptions improved our unit economics far faster than selling stand-alone hardware.',
          exampleVi: 'Gói thuê bao phần mềm giúp cải thiện kinh tế học đơn vị nhanh hơn hẳn việc bán phần cứng đơn lẻ.',
        },
        {
          en: 'adoption',
          ipa: '/əˈdɑːp.ʃən/',
          vi: 'tỷ lệ tiếp nhận và ứng dụng thực tế bởi người dùng',
          example: 'User-friendly mobile alerts in local languages doubled farmer adoption within two seasons.',
          exampleVi: 'Cảnh báo di động dễ dùng bằng ngôn ngữ địa phương đã tăng gấp đôi tỷ lệ ứng dụng của nông dân sau hai vụ.',
        },
        {
          en: 'smallholder',
          ipa: '/ˈsmɔːlˌhoʊl.dɚ/',
          vi: 'nông hộ nhỏ (canh tác trên diện tích đất khiêm tốn)',
          example: 'Pooling equipment access makes precision tools affordable for smallholder cooperatives.',
          exampleVi: 'Chia sẻ thiết bị dùng chung giúp công cụ chính xác vừa túi tiền của các hợp tác xã nông hộ nhỏ.',
        },
        {
          en: 'agritech',
          ipa: '/ˈæɡ.rɪ.tek/',
          vi: 'công nghệ nông nghiệp',
          example: 'Resilient agritech startups solve immediate cash-flow pains alongside long-term soil health.',
          exampleVi: 'Các startup công nghệ nông nghiệp bền vững giải quyết nỗi đau dòng tiền trước mắt song song với sức khỏe đất lâu dài.',
        },
      ],
      patterns: [
        {
          en: 'Our [agritech] platform proves [unit economics] by cutting [post-harvest loss] and accelerating [smallholder] [adoption] through co-ops.',
          vi: 'Nền tảng [công nghệ nông nghiệp] của chúng tôi chứng minh [kinh tế đơn vị] nhờ giảm [thất thoát sau thu hoạch] và thúc đẩy [nông hộ nhỏ] [tiếp nhận] qua hợp tác xã.',
        },
      ],
      pronunciation: [
        {
          sound: 'smallholder /ˈsmɔːlˌhoʊl.dɚ/ · economics /ˌek.əˈnɑː.mɪks/',
          ipa: '/ˈsmɔːlˌhoʊl.dɚ · ˌek.əˈnɑː.mɪks/',
          tip: {
            vi: 'Nhấn âm NOM trong "economics" và giữ rõ nguyên âm đôi /oʊ/ trong "holder".',
            en: 'Stress NOM in "economics" and hold the /oʊ/ vowel cleanly in "smallholder".',
          },
          example: 'smallholder · unit economics · adoption',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Many agritech startups build flashy sensors that smallholder farmers never pay to renew.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Agreed—that is why we bundle low-cost remote sensing with solar cold chain storage.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Interesting bundle, yet how do the unit economics work if individual farms are tiny?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We contract with rural cooperatives, spreading hardware costs across fifty farms to speed adoption.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'And what measurable impact convinces growers to stay on board after the first harvest?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Cutting post-harvest loss by thirty percent and closing their yield gap pays back the subscription in one season.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại gọi vốn cùng Claire rồi ghi âm bài thuyết trình 1 phút cho startup AgriTech của bạn.',
          en: 'Complete all 6 investor Q&A turns with Claire and record a 1-minute elevator pitch.',
        },
      ],
      voicePromptEn: 'By bundling remote sensing with co-op cold chain hubs, our agritech model achieves strong unit economics and smallholder adoption.',
      voicePromptVi: 'Nhờ gộp viễn thám với trạm chuỗi lạnh hợp tác xã, mô hình AgriTech đạt kinh tế đơn vị vững và tỷ lệ nông hộ nhỏ đón nhận cao.',
      nextDayTeaser: {
        vi: 'Tuần 350: Quản trị tài nguyên nước & Thích ứng thiên tai!',
        en: 'Week 350: Water Security & Disaster Resilience!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên thẩm định đầu tư cùng Đối tác Quỹ mạo hiểm Claire về mô hình AgriTech phục vụ nông hộ nhỏ.',
          en: 'Investor due-diligence Q&A with Venture Partner Claire on scaling climate-smart AgriTech.',
        },
        partnerName: 'Claire',
        learnerRole: 'Nhà sáng lập AgriTech (Founder)',
        lines: [
          {
            speaker: 'partner',
            en: 'We see plenty of agritech apps fail because smallholder farmers cannot justify paying for standalone analytics.',
            vi: 'Chúng tôi thấy nhiều ứng dụng AgriTech thất bại vì nông hộ nhỏ khó chi trả cho phần mềm phân tích đơn lẻ.',
          },
          {
            speaker: 'learner',
            en: 'True—so we tie satellite remote sensing directly to shared cold chain hubs that immediately cut post-harvest loss.',
            vi: 'Đúng vậy—nên chúng tôi gắn viễn thám vệ tinh trực tiếp với trạm chuỗi lạnh dùng chung giúp giảm ngay thất thoát sau thu hoạch.',
            hint: {
              vi: 'Dùng "remote sensing", "cold chain", và "post-harvest loss".',
              en: 'Include "remote sensing", "cold chain", and "post-harvest loss".',
            },
          },
          {
            speaker: 'partner',
            en: 'Solar cooling hardware requires capital upfront. How do you protect unit economics and scalability?',
            vi: 'Thiết bị làm mát năng lượng mặt trời đòi hỏi vốn ban đầu. Bạn bảo vệ kinh tế đơn vị và khả năng nhân rộng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Co-op partnerships aggregate dozens of growers per hub, driving strong unit economics and rapid adoption without heavy sales overhead.',
            vi: 'Hợp tác xã gom hàng chục hộ quanh mỗi trạm, tạo kinh tế đơn vị vững và đẩy nhanh tỷ lệ ứng dụng mà không tốn chi phí bán hàng lẻ.',
            hint: {
              vi: 'Dùng "unit economics" và "adoption".',
              en: 'Use "unit economics" and "adoption".',
            },
          },
          {
            speaker: 'partner',
            en: 'What about long-term climate resilience when droughts hit those same cooperatives?',
            vi: 'Còn sức chống chịu khí hậu dài hạn khi hạn hán ập xuống chính các hợp tác xã đó thì sao?',
          },
          {
            speaker: 'learner',
            en: 'Our agronomy guidance promotes drought-tolerant seeds and regenerative agriculture to protect the soil microbiome and narrow the yield gap.',
            vi: 'Hướng dẫn nông học của chúng tôi thúc đẩy giống chịu hạn và nông nghiệp tái sinh để bảo vệ vi sinh đất và thu hẹp khoảng trống năng suất.',
            hint: {
              vi: 'Kết hợp "drought-tolerant", "regenerative agriculture", và "yield gap".',
              en: 'Combine "drought-tolerant", "regenerative agriculture", and "yield gap".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_350 = buildWeekLessons({
  weekNumber: 350,
  level: 'Level B2→C1',
  weekTitleVi: 'Quản trị tài nguyên nước & Thích ứng thiên tai',
  weekTitleEn: 'Water Security & Disaster Resilience',
  days: [
    {
      dayNumber: 1,
      slug: 'aquifers-watersheds-transboundary-water',
      title: {
        vi: 'Tầng chứa nước ngầm, Lưu vực sông & Quản trị nước xuyên biên giới',
        en: 'Aquifer Depletion & Watershed Governance',
      },
      subtitle: {
        vi: 'aquifer, watershed, groundwater depletion, transboundary',
        en: 'Examine underground water stress and cross-border basin treaties',
      },
      goal: {
        vi: 'Giải thích cơ chế cạn kiệt nước ngầm và tầm quan trọng của hợp tác quản trị lưu vực sông xuyên biên giới.',
        en: 'Articulate how groundwater over-extraction threatens watersheds and why transboundary water compacts matter.',
      },
      intro: {
        vi: 'Phần lớn nước ngọt không nằm ở sông hồ lộ thiên mà ẩn dưới các tầng ngậm nước cổ đại (aquifers), mất hàng thế kỷ mới bổ cập lại được. Tuần 350 mở đầu với bài toán quản trị nguồn nước toàn cầu.',
        en: 'Most accessible freshwater sits unseen inside ancient underground aquifers that recharge far slower than modern pumps extract them. Week 350 opens with water governance.',
      },
      vocab: [
        {
          en: 'aquifer',
          ipa: '/ˈæk.wə.fɚ/',
          vi: 'tầng chứa nước ngầm (lớp đá, cát hoặc sỏi bão hòa nước dưới lòng đất)',
          example: 'Unmetered agricultural pumping has pushed the regional aquifer to historic lows.',
          exampleVi: 'Việc bơm tưới nông nghiệp không gắn đồng hồ đo đã đẩy mực nước tầng chứa ngầm khu vực xuống mức thấp kỷ lục.',
        },
        {
          en: 'watershed',
          ipa: '/ˈwɔː.t̬ɚ.ʃed/',
          vi: 'lưu vực sông / đường phân thủy (vùng đất gom nước mưa đổ về cùng một dòng sông)',
          example: 'Upstream reforestation protects drinking supplies across the entire downstream watershed.',
          exampleVi: 'Tái trồng rừng ở thượng nguồn bảo vệ nguồn nước sinh hoạt cho toàn bộ lưu vực hạ du.',
        },
        {
          en: 'groundwater depletion',
          ipa: '/ˈɡraʊndˌwɔː.t̬ɚ dɪˈpliː.ʃən/',
          vi: 'sự suy kiệt nước ngầm (khai thác nhanh hơn tốc độ thấm bổ cập tự nhiên)',
          example: 'Chronic groundwater depletion causes coastal land subsidence and saltwater intrusion.',
          exampleVi: 'Suy kiệt nước ngầm kéo dài gây sụt lún đất ven biển và xâm nhập mặn.',
        },
        {
          en: 'transboundary',
          ipa: '/ˌtrænzˈbaʊn.dɚ.i/',
          vi: 'xuyên biên giới (vắt qua ranh giới giữa nhiều quốc gia hoặc địa phương)',
          example: 'Hydrologists urge transparent data sharing across every transboundary river basin.',
          exampleVi: 'Các nhà thủy văn kêu gọi chia sẻ dữ liệu minh bạch trên mọi lưu vực sông xuyên biên giới.',
        },
      ],
      patterns: [
        {
          en: 'Halting [groundwater depletion] in a shared [aquifer] requires coordinated [transboundary] governance across the entire [watershed].',
          vi: 'Chặn đứng [suy kiệt nước ngầm] tại một [tầng chứa nước] dùng chung đòi hỏi quản trị [xuyên biên giới] đồng bộ trên toàn [lưu vực].',
        },
      ],
      pronunciation: [
        {
          sound: 'aquifer /ˈæk.wə.fɚ/ · transboundary /ˌtrænzˈbaʊn.dɚ.i/',
          ipa: '/ˈæk.wə.fɚ · ˌtrænzˈbaʊn.dɚ.i/',
          tip: {
            vi: 'Nhấn âm đầu AK trong "aquifer" (AK-wuh-fer) và BOUN trong "transboundary".',
            en: 'Stress AK in "aquifer" (AK-wuh-fer) and BOUN in "transboundary".',
          },
          example: 'aquifer · watershed · transboundary',
        },
      ],
      audioLines: [
        'Because underground reserves are invisible, groundwater depletion often worsens quietly for decades.',
        'Once an aquifer compacts under heavy pumping, it permanently loses capacity to store future rainfall.',
        'Managing surface rivers calls for basin-wide watershed planning rather than piecemeal local dams.',
        'In transboundary river systems, upstream dam operations directly govern downstream farming security.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, luyện nhấn trọng âm từ "aquifer" và "transboundary", rồi ghi âm 1 câu nêu hậu quả của suy kiệt nước ngầm.',
          en: 'Listen to the 4 lines, practice stressing "aquifer" and "transboundary", and record one consequence of groundwater depletion.',
        },
      ],
      voicePromptEn: 'Protecting each watershed and halting groundwater depletion demands honest transboundary stewardship of every shared aquifer.',
      voicePromptVi: 'Bảo vệ từng lưu vực và chặn suy kiệt nước ngầm đòi hỏi quản trị xuyên biên giới minh bạch đối với mỗi tầng chứa nước chung.',
      nextDayTeaser: {
        vi: 'Ngày 2: Khử muối nước biển, Tái sử dụng nước thải & Thất thoát đường ống đô thị!',
        en: 'Day 2: Desalination, potable reuse, and a C1 listening comprehension quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'desalination-potable-reuse-leakage',
      title: {
        vi: 'Khử mặn, Tái sử dụng nước & Chống thất thoát đô thị',
        en: 'Desalination, Water Reuse & Urban Leakage',
      },
      subtitle: {
        vi: 'desalination, potable reuse, brine, non-revenue water',
        en: 'Evaluate engineering options for drought-stressed cities',
      },
      goal: {
        vi: 'Nghe hiểu và so sánh chi phí, tác động môi trường giữa khử mặn, tái sử dụng nước tinh khiết và sửa rò rỉ.',
        en: 'Comprehend the energy, brine, and efficiency trade-offs across urban water-supply technologies.',
      },
      intro: {
        vi: 'Khi hồ chứa cạn đáy, nhiều thành phố ven biển nghĩ ngay tới nhà máy khử mặn (desalination), nhưng thường quên rằng gần 30% nước sạch đang thất thoát qua đường ống rò rỉ. Hôm nay bạn luyện nghe và làm trắc nghiệm 3 câu.',
        en: 'When reservoirs run dry, coastal cities look to desalination and water reuse—yet fixing leaky mains often saves water faster. Today includes a 3-item listening quiz.',
      },
      vocab: [
        {
          en: 'desalination',
          ipa: '/ˌdiː.sæl.əˈneɪ.ʃən/',
          vi: 'công nghệ khử muối nước biển thành nước ngọt',
          example: 'Reverse-osmosis desalination secures drought-proof supply for arid coastal metropolises.',
          exampleVi: 'Công nghệ khử mặn thẩm thấu ngược bảo đảm nguồn nước chống hạn cho các siêu đô thị ven biển khô hạn.',
        },
        {
          en: 'potable reuse',
          ipa: '/ˈpoʊ.t̬ə.bəl ˌriːˈjuːs/',
          vi: 'tái sử dụng nước đạt chuẩn uống (lọc sâu nước thải đô thị để cấp lại cho sinh hoạt)',
          example: 'Advanced membrane treatment makes direct potable reuse cleaner than many river intakes.',
          exampleVi: 'Công nghệ lọc màng tiên tiến giúp nước tái sử dụng đạt chuẩn uống còn sạch hơn nhiều nguồn nước sông.',
        },
        {
          en: 'brine',
          ipa: '/braɪn/',
          vi: 'nước muối cô đặc (phụ phẩm thải ra từ quá trình khử mặn)',
          example: 'Concentrated brine discharge can suffocate bottom-dwelling marine life if poorly diffused.',
          exampleVi: 'Xả nước muối cô đặc có thể làm ngạt sinh vật đáy biển nếu không được khuếch tán đúng kỹ thuật.',
        },
        {
          en: 'non-revenue water',
          ipa: '/ˌnɑːnˈrev.ə.nuː ˈwɔː.t̬ɚ/',
          vi: 'nước thất thoát không doanh thu (nước đã xử lý nhưng mất do rò rỉ đường ống hoặc thất thu)',
          example: 'Acoustic pipe sensors helped Singapore cut non-revenue water to some of the lowest levels worldwide.',
          exampleVi: 'Cảm biến âm thanh đường ống đã giúp Singapore giảm tỷ lệ nước thất thoát xuống mức thấp nhất thế giới.',
        },
      ],
      patterns: [
        {
          en: 'Before building costly [desalination] plants that generate [brine], utilities should curb [non-revenue water] and expand [potable reuse].',
          vi: 'Trước khi xây nhà máy [khử mặn] tốn kém tạo ra [nước muối cô đặc], công ty cấp nước nên giảm [nước thất thoát] và mở rộng [tái sử dụng đạt chuẩn uống].',
        },
      ],
      pronunciation: [
        {
          sound: 'desalination /ˌdiː.sæl.əˈneɪ.ʃən/ · potable /ˈpoʊ.t̬ə.bəl/',
          ipa: '/ˌdiː.sæl.əˈneɪ.ʃən · ˈpoʊ.t̬ə.bəl/',
          tip: {
            vi: 'Đọc "potable" là POH-tuh-buhl (vần với "floatable"), không đọc là POT-uh-buhl.',
            en: 'Pronounce "potable" as POH-tuh-buhl (rhyming with "floatable"), not POT-uh-buhl.',
          },
          example: 'desalination · potable · brine',
        },
      ],
      audioLines: [
        'Coastal cities facing multi-year droughts increasingly turn to seawater desalination for reliability.',
        'Yet reverse osmosis demands intense electricity and leaves behind hypersaline brine that harms nearby seagrass.',
        'Purified potable reuse actually consumes roughly half the energy needed to desalinate ocean water.',
        'Even cheaper, plugging underground leaks slashes non-revenue water before a city builds a single new plant.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu hỏi trắc nghiệm và đọc to mẫu câu ưu tiên giảm thất thoát trước khi xây nhà máy khử mặn.',
          en: 'Listen to the passage, complete the 3-item quiz, and read aloud the policy priority comparing leaks, reuse, and desalination.',
        },
      ],
      voicePromptEn: 'Cutting non-revenue water and scaling potable reuse deliver drought resilience with far less energy and brine than desalination.',
      voicePromptVi: 'Giảm nước thất thoát và mở rộng tái sử dụng chuẩn uống mang lại khả năng chống hạn với ít điện năng và nước muối thải hơn khử mặn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thành phố bọt biển (Sponge Cities) & Chống ngập thuận thiên!',
        en: 'Day 3: Sponge cities, permeable surfaces, and floodplain design!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phân tích so sánh các giải pháp cấp nước đô thị và chọn đáp án đúng.',
          en: 'Listen carefully to the urban water engineering briefing and select the best answer.',
        },
        items: [
          {
            id: 'w350-d2-q1',
            audioText: 'Yet reverse osmosis demands intense electricity and leaves behind hypersaline brine that harms nearby seagrass.',
            question: {
              vi: 'Hai nhược điểm chính của công nghệ khử mặn thẩm thấu ngược được nhắc tới là gì?',
              en: 'What two drawbacks of reverse-osmosis desalination are highlighted?',
            },
            options: [
              'Slow construction and river siltation',
              'Intense electricity use and hypersaline brine waste',
              'High labor turnover and pipe rust',
              'Mineral deficiency and seasonal freezing',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khử mặn tiêu tốn nhiều điện năng và thải ra nước muối đậm đặc gây hại thảm cỏ biển.',
              en: 'It consumes intense electricity and produces hypersaline brine that can harm seagrass.',
            },
          },
          {
            id: 'w350-d2-q2',
            audioText: 'Purified potable reuse actually consumes roughly half the energy needed to desalinate ocean water.',
            question: {
              vi: 'So với khử mặn nước biển, tái sử dụng nước tinh khiết tiêu tốn khoảng bao nhiêu năng lượng?',
              en: 'How does potable reuse compare to seawater desalination in energy consumption?',
            },
            options: [
              'Roughly twice as much energy',
              'Almost the exact same electricity',
              'Roughly half the energy required for desalination',
              'Zero electricity at any treatment stage',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Tái sử dụng nước đạt chuẩn uống chỉ tiêu tốn khoảng một nửa năng lượng so với khử mặn nước biển.',
              en: 'Purified potable reuse takes roughly half the energy of ocean desalination.',
            },
          },
          {
            id: 'w350-d2-q3',
            audioText: 'Even cheaper, plugging underground leaks slashes non-revenue water before a city builds a single new plant.',
            question: {
              vi: 'Giải pháp nào được đánh giá là rẻ hơn nữa trước khi xây thêm nhà máy mới?',
              en: 'What is presented as an even cheaper step before building new treatment plants?',
            },
            options: [
              'Importing bottled drinking water by rail',
              'Plugging underground leaks to cut non-revenue water',
              'Raising industrial tariffs overnight',
              'Covering reservoirs with floating mirrors',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sửa chữa rò rỉ ngầm giúp cắt giảm nước thất thoát (non-revenue water) với chi phí thấp hơn.',
              en: 'Plugging underground leaks cuts non-revenue water more cheaply than constructing new plants.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sponge-cities-nature-based-floods',
      title: {
        vi: 'Đô thị bọt biển (Sponge Cities) & Thoát lũ thuận thiên',
        en: 'Sponge Cities & Nature-Based Flood Control',
      },
      subtitle: {
        vi: 'sponge city, permeable, stormwater, floodplain',
        en: 'Replace concrete runoff channels with absorbent urban landscapes',
      },
      goal: {
        vi: 'Giải thích nguyên lý thiết kế đô thị bọt biển giúp thấm giữ nước mưa thay vì đẩy nhanh dòng chảy gây ngập.',
        en: 'Explain how sponge-city infrastructure absorbs stormwater instead of overwhelming concrete drains.',
      },
      intro: {
        vi: 'Bê tông hóa kín mặt đất khiến mưa lớn dồn ứ tức thì trên mặt đường. Mô hình "đô thị bọt biển" sử dụng mặt đường thấm nước, công viên trũng và vùng ngập lũ tự nhiên để giữ nước tại chỗ.',
        en: 'Paving every surface forces intense cloudbursts straight into overwhelmed storm drains. Sponge cities use permeable ground and restored floodplains to absorb water locally.',
      },
      vocab: [
        {
          en: 'sponge city',
          ipa: '/spʌndʒ ˈsɪt̬.i/',
          vi: 'đô thị bọt biển (mô hình quy hoạch thấm, giữ và lọc nước mưa tự nhiên ngay trong thành phố)',
          example: 'Architects converted paved parking lots into sunken rain gardens as part of the sponge city masterplan.',
          exampleVi: 'Các kiến trúc sư đã chuyển bãi đỗ xe lát bê tông thành vườn mưa trũng trong quy hoạch tổng thể đô thị bọt biển.',
        },
        {
          en: 'permeable',
          ipa: '/ˈpɜːr.mi.ə.bəl/',
          vi: 'có tính thấm (cho phép nước đi xuyên qua xuống tầng đất bên dưới)',
          example: 'Replacing asphalt alleys with permeable paving tiles cuts flash-flood runoff sharply.',
          exampleVi: 'Thay mặt hẻm nhựa đường bằng gạch lát thấm nước giúp giảm mạnh dòng chảy gây ngập cục bộ.',
        },
        {
          en: 'stormwater',
          ipa: '/ˈstɔːrmˌwɔː.t̬ɚ/',
          vi: 'nước mưa chảy tràn đô thị (mang theo dầu mỡ, rác và trầm tích từ mặt đường)',
          example: 'Bioswales filter polluted stormwater naturally before it enters neighborhood creeks.',
          exampleVi: 'Các rãnh sinh học lọc sạch nước mưa chảy tràn một cách tự nhiên trước khi đổ vào rạch địa phương.',
        },
        {
          en: 'floodplain',
          ipa: '/ˈflʌd.pleɪn/',
          vi: 'vùng đồng bằng ngập lũ tự nhiên ven sông',
          example: 'Zoning residential towers on an active floodplain creates predictable, costly flood disasters.',
          exampleVi: 'Quy hoạch chung cư ngay trên vùng ngập lũ tự nhiên sẽ tạo ra các thảm họa ngập lụt tốn kém dễ đoán trước.',
        },
      ],
      patterns: [
        {
          en: 'A [sponge city] pairs [permeable] pavements with protected [floodplains] so heavy [stormwater] recharges soil rather than flooding streets.',
          vi: 'Một [đô thị bọt biển] kết hợp vỉa hè [thấm nước] với [vùng ngập lũ] được bảo vệ để lượng [nước mưa chảy tràn] lớn ngấm xuống đất thay vì gây ngập phố.',
        },
      ],
      pronunciation: [
        {
          sound: 'permeable /ˈpɜːr.mi.ə.bəl/ · floodplain /ˈflʌd.pleɪn/',
          ipa: '/ˈpɜːr.mi.ə.bəl · ˈflʌd.pleɪn/',
          tip: {
            vi: 'Nhấn âm đầu PER trong "permeable" (PER-mee-uh-buhl) và giữ nguyên âm /ʌ/ ngắn trong "flood".',
            en: 'Stress PER in "permeable" (PER-mee-uh-buhl) and keep a short /ʌ/ in "flood".',
          },
          example: 'permeable · stormwater · floodplain',
        },
      ],
      audioLines: [
        'Conventional gray infrastructure tries to rush stormwater away through concrete pipes as fast as possible.',
        'Under extreme cloudbursts, sealed asphalt turns streets into torrents that overwhelm downstream neighborhoods.',
        'By contrast, a sponge city uses permeable plazas, wetlands, and green roofs to slow and absorb rainfall.',
        'Keeping buildings off every natural floodplain gives swelling rivers room to spread safely.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi đề xuất bằng tiếng Anh 2 hạng mục "bọt biển" có thể áp dụng ngay cho khu phố của bạn.',
          en: 'Listen to the 4 lines and propose aloud two sponge-city upgrades suited to your own neighborhood.',
        },
      ],
      voicePromptEn: 'Integrating permeable surfaces and open floodplains lets a sponge city capture stormwater before flash floods form.',
      voicePromptVi: 'Tích hợp bề mặt thấm nước và vùng ngập lũ thông thoáng giúp đô thị bọt biển giữ nước mưa trước khi lũ quét hình thành.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hệ thống cảnh báo sớm, Bản đồ hiểm họa & Quy trình sơ tán!',
        en: 'Day 4: Early-warning systems, hazard mapping, and climate adaptation!',
      },
    },
    {
      dayNumber: 4,
      slug: 'early-warning-hazard-mapping-adaptation',
      title: {
        vi: 'Hệ thống cảnh báo sớm, Bản đồ hiểm họa & Thích ứng thiên tai',
        en: 'Early-Warning Systems & Disaster Preparedness',
      },
      subtitle: {
        vi: 'early-warning system, climate adaptation, hazard mapping, evacuation protocol',
        en: 'Translate meteorological forecasts into life-saving local action',
      },
      goal: {
        vi: 'Trình bày các mắt xích từ dự báo khí tượng đến hành động sơ tán cộng đồng trong thích ứng thiên tai.',
        en: 'Articulate how hazard mapping, early-warning alerts, and clear protocols save lives during disasters.',
      },
      intro: {
        vi: 'Một bản tin bão chuẩn xác vẫn vô ích nếu thông điệp không tới được người dân vùng sâu kịp giờ di dời. Ngày 4 tập trung vào năng lực thích ứng khí hậu và ứng phó khẩn cấp.',
        en: 'Even pinpoint weather forecasts fail if alerts never reach vulnerable households in time. Day 4 focuses on climate adaptation and last-mile disaster readiness.',
      },
      vocab: [
        {
          en: 'early-warning system',
          ipa: '/ˈɜːr.li ˈwɔːr.nɪŋ ˈsɪs.təm/',
          vi: 'hệ thống cảnh báo sớm (mạng lưới cảm biến, dự báo và truyền tin khẩn trước thiên tai)',
          example: 'Even twenty-four hours’ notice from an early-warning system can cut storm fatalities dramatically.',
          exampleVi: 'Chỉ cần thông báo trước hai mươi bốn giờ từ hệ thống cảnh báo sớm cũng có thể giảm mạnh thương vong do bão.',
        },
        {
          en: 'climate adaptation',
          ipa: '/ˈklaɪ.mət ˌæd.æpˈteɪ.ʃən/',
          vi: 'thích ứng biến đổi khí hậu (điều chỉnh hạ tầng và sinh kế để giảm thiểu thiệt hại)',
          example: 'Urban shade canopies and cooling centers are vital investments in heatwave climate adaptation.',
          exampleVi: 'Mái che xanh đô thị và trung tâm làm mát là khoản đầu tư thiết yếu để thích ứng với sóng nhiệt.',
        },
        {
          en: 'hazard mapping',
          ipa: '/ˈhæz.ɚd ˈmæp.ɪŋ/',
          vi: 'lập bản đồ hiểm họa (xác định khu vực có nguy cơ sạt lở, lũ quét hoặc nước dâng)',
          example: 'Updated landslide hazard mapping guides municipalities on where clinics must never be sited.',
          exampleVi: 'Bản đồ hiểm họa sạt lở cập nhật giúp chính quyền xác định nơi tuyệt đối không được xây bệnh viện.',
        },
        {
          en: 'evacuation protocol',
          ipa: '/ɪˌvæk.juˈeɪ.ʃən ˈproʊ.t̬ə.kɑːl/',
          vi: 'quy trình sơ tán khẩn cấp (lộ trình, điểm tập kết và phân công hỗ trợ người yếu thế)',
          example: 'Regular neighborhood drills ensure every household knows the typhoon evacuation protocol.',
          exampleVi: 'Các buổi diễn tập định kỳ giúp mọi hộ dân nắm rõ quy trình sơ tán khi có bão lớn.',
        },
      ],
      patterns: [
        {
          en: 'Effective [climate adaptation] links high-resolution [hazard mapping] with a trusted [early-warning system] and rehearsed [evacuation protocol].',
          vi: '[Thích ứng khí hậu] hiệu quả gắn kết [bản đồ hiểm họa] độ phân giải cao với [hệ thống cảnh báo sớm] đáng tin và [quy trình sơ tán] đã diễn tập.',
        },
      ],
      pronunciation: [
        {
          sound: 'evacuation /ɪˌvæk.juˈeɪ.ʃən/ · adaptation /ˌæd.æpˈteɪ.ʃən/',
          ipa: '/ɪˌvæk.juˈeɪ.ʃən · ˌæd.æpˈteɪ.ʃən/',
          tip: {
            vi: 'Cả hai từ đều nhấn trọng âm ở âm A trước "-tion": e-vac-u-AY-shun, ad-ap-TAY-shun.',
            en: 'Stress the AY syllable before "-tion" in both words: e-vac-u-AY-shun, ad-ap-TAY-shun.',
          },
          example: 'evacuation · adaptation · hazard',
        },
      ],
      audioLines: [
        'Climate adaptation begins well before a cyclone forms offshore, starting with accurate hazard mapping.',
        'Yet maps sitting inside government binders protect nobody unless alerts reach mobile phones and village sirens.',
        'An inclusive early-warning system delivers clear instructions in local languages with zero technical jargon.',
        'When paired with a practiced evacuation protocol, communities move swiftly without panic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi liệt kê bằng tiếng Anh 3 yếu tố làm nên một hệ thống cảnh báo sớm hiệu quả cho người cao tuổi.',
          en: 'Listen and outline aloud three features that make an early-warning system accessible for elderly residents.',
        },
      ],
      voicePromptEn: 'Combining hazard mapping with an accessible early-warning system and clear evacuation protocol anchors climate adaptation.',
      voicePromptVi: 'Kết hợp bản đồ hiểm họa với hệ thống cảnh báo sớm dễ tiếp cận và quy trình sơ tán rõ ràng tạo nền tảng thích ứng khí hậu.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bảo hiểm tham số (Parametric Insurance) & Tái thiết tốt hơn sau thiên tai!',
        en: 'Day 5: Parametric insurance, critical infrastructure, and building back better!',
      },
    },
    {
      dayNumber: 5,
      slug: 'parametric-insurance-build-back-better',
      title: {
        vi: 'Bảo hiểm tham số & Nguyên tắc "Tái thiết tốt hơn"',
        en: 'Parametric Insurance & Post-Disaster Recovery',
      },
      subtitle: {
        vi: 'parametric insurance, build back better, critical infrastructure, vulnerability',
        en: 'Accelerate recovery payouts and upgrade fragile public systems',
      },
      goal: {
        vi: 'Giải thích cơ chế chi trả nhanh của bảo hiểm tham số và tư duy tái thiết nâng cấp sức chống chịu sau thảm họa.',
        en: 'Explain how parametric insurance speeds disaster payouts and why rebuilding must reduce future vulnerability.',
      },
      intro: {
        vi: 'Sau bão lũ, việc chờ giám định từng thiệt hại có thể kéo dài nhiều tháng khiến hộ dân kiệt quệ. Bảo hiểm tham số chi trả tự động ngay khi sức gió hoặc lượng mưa vượt ngưỡng đo lường.',
        en: 'Traditional loss adjusters can take months after a storm, delaying urgent recovery. Parametric insurance pays automatically once wind speed or rainfall crosses an objective threshold.',
      },
      vocab: [
        {
          en: 'parametric insurance',
          ipa: '/ˌper.əˈmet.rɪk ɪnˈʃʊr.əns/',
          vi: 'bảo hiểm tham số (chi trả tự động dựa trên chỉ số thiên tai đo được thay vì đợi thẩm định từng hóa đơn)',
          example: 'Parametric insurance wired emergency funds to island municipalities within seventy-two hours of landfall.',
          exampleVi: 'Bảo hiểm tham số đã chuyển tiền khẩn cấp cho các đô thị đảo chỉ trong bảy mươi hai giờ sau khi bão đổ bộ.',
        },
        {
          en: 'build back better',
          ipa: '/bɪld bæk ˈbet̬.ɚ/',
          vi: 'nguyên tắc tái thiết tốt hơn (xây lại công trình sau thiên tai với chuẩn an toàn cao hơn trước)',
          example: 'Rather than patching washed-out wooden bridges, planners used grants to build back better with elevated steel.',
          exampleVi: 'Thay vì vá tạm cầu gỗ bị cuốn trôi, các nhà quy hoạch dùng vốn tài trợ để tái thiết tốt hơn bằng cầu thép nâng cao.',
        },
        {
          en: 'critical infrastructure',
          ipa: '/ˈkrɪt̬.ɪ.kəl ˈɪn.frəˌstrʌk.tʃɚ/',
          vi: 'hạ tầng thiết yếu (bệnh viện, trạm biến áp, mạng viễn thông, nhà máy nước)',
          example: 'Floodproofing critical infrastructure prevents a storm from cascading into a prolonged blackout.',
          exampleVi: 'Chống ngập cho hạ tầng thiết yếu giúp ngăn một cơn bão biến thành sự cố mất điện kéo dài.',
        },
        {
          en: 'vulnerability',
          ipa: '/ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          vi: 'mức độ dễ bị tổn thương trước rủi ro hoặc cú sốc',
          example: 'Informal hillside settlements face heightened vulnerability during record monsoon downpours.',
          exampleVi: 'Các khu dân cư tự phát trên sườn dốc đối mặt với mức độ dễ tổn thương cao trong các trận mưa bão kỷ lục.',
        },
      ],
      patterns: [
        {
          en: 'Rapid payouts from [parametric insurance] help cities [build back better], hardening [critical infrastructure] and lowering long-term [vulnerability].',
          vi: 'Khoản chi trả nhanh từ [bảo hiểm tham số] giúp thành phố [tái thiết tốt hơn], gia cố [hạ tầng thiết yếu] và giảm [mức độ dễ tổn thương] lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'parametric /ˌper.əˈmet.rɪk/ · vulnerability /ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          ipa: '/ˌper.əˈmet.rɪk · ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm MET trong "parametric" và BIL trong "vulnerability" (đọc rõ âm /l/ ở đầu: VUL-ner-uh-BIL-uh-tee).',
            en: 'Stress MET in "parametric" and BIL in "vulnerability" (keep the first /l/: VUL-ner-uh-BIL-uh-tee).',
          },
          example: 'parametric · vulnerability · infrastructure',
        },
      ],
      audioLines: [
        'When disasters strike, slow claims paperwork leaves small businesses and clinics unable to reopen promptly.',
        'Parametric insurance bypasses lengthy loss inspections by triggering payouts from verified weather-station readings.',
        'Speedy liquidity enables authorities to build back better instead of repeating past design mistakes.',
        'Elevating substations and hospital generators cuts systemic vulnerability across critical infrastructure.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt trong 30 giây vì sao việc khôi phục giống hệt hiện trạng cũ sau bão lại là sai lầm.',
          en: 'Listen and record a 30-second explanation of why simply restoring damaged buildings to pre-storm specs invites repeat losses.',
        },
      ],
      voicePromptEn: 'Parametric insurance accelerates recovery so cities can build back better and cut critical infrastructure vulnerability.',
      voicePromptVi: 'Bảo hiểm tham số đẩy nhanh phục hồi để thành phố tái thiết tốt hơn và giảm mức độ dễ tổn thương của hạ tầng thiết yếu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ tình huống xâm nhập mặn & ứng phó hạn hán!',
        en: 'Day 6: 8-second Speed Drill on salinity intrusion and drought resilience!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week350-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: An ninh nước & Ứng phó thiên tai',
        en: 'Speed Drill: Water Security & Resilience',
      },
      subtitle: {
        vi: 'salinity intrusion, drought mitigation, reservoir, redundancy',
        en: 'Deliver crisp 8-second infrastructure and water decisions',
      },
      goal: {
        vi: 'Phản hồi gãy gọn trong 8 giây trước các tình huống xâm nhập mặn đồng bằng, cạn hồ chứa và dự phòng hệ thống.',
        en: 'Respond decisively within 8 seconds to delta salinity intrusion, reservoir deficits, and grid redundancy.',
      },
      intro: {
        vi: 'Speed Drill Tuần 350 đặt bạn vào vai trò chuyên gia quản lý tài nguyên nước và hạ tầng chống chịu: nghe vấn đề và đưa ra giải pháp kỹ thuật – chính sách trong 8 giây.',
        en: 'Week 350 Speed Drill puts you in the resilience hot seat—diagnose water and disaster risks and propose actionable fixes in 8 seconds.',
      },
      vocab: [
        {
          en: 'salinity intrusion',
          ipa: '/səˈlɪn.ə.t̬i ɪnˈtruː.ʒən/',
          vi: 'xâm nhập mặn (nước biển tràn sâu vào sông ngòi và đất nông nghiệp vùng đồng bằng)',
          example: 'Low dry-season river flows worsen salinity intrusion across coastal rice deltas.',
          exampleVi: 'Lưu lượng sông mùa khô thấp làm trầm trọng thêm tình trạng xâm nhập mặn ở các vùng đồng bằng trồng lúa ven biển.',
        },
        {
          en: 'drought mitigation',
          ipa: '/draʊt ˌmɪt̬.əˈɡeɪ.ʃən/',
          vi: 'giảm nhẹ tác động hạn hán (tiết kiệm nước, tích trữ, chuyển đổi cơ cấu cây trồng)',
          example: 'Tiered water tariffs and drip irrigation form the backbone of urban-rural drought mitigation.',
          exampleVi: 'Biểu giá nước bậc thang và tưới nhỏ giọt là xương sống của chiến lược giảm nhẹ hạn hán đô thị–nông thôn.',
        },
        {
          en: 'reservoir',
          ipa: '/ˈrez.ɚ.vwɑːr/',
          vi: 'hồ chứa nước nhân tạo',
          example: 'Severe evaporation losses shrink open-air reservoir capacity during prolonged heatwaves.',
          exampleVi: 'Lượng bốc hơi lớn làm sụt giảm dung tích hồ chứa lộ thiên trong các đợt nắng nóng kéo dài.',
        },
        {
          en: 'redundancy',
          ipa: '/rɪˈdʌn.dən.si/',
          vi: 'tính dự phòng hệ thống (có tuyến cấp nước/điện thay thế khi tuyến chính bị hỏng)',
          example: 'Engineering redundancy ensures a single burst main never cuts off an entire hospital district.',
          exampleVi: 'Tính dự phòng kỹ thuật đảm bảo một đường ống chính bị vỡ không làm mất nước toàn khu bệnh viện.',
        },
      ],
      patterns: [
        {
          en: 'To counter [salinity intrusion] and shrinking [reservoirs], planners build supply [redundancy] alongside proactive [drought mitigation].',
          vi: 'Để ứng phó [xâm nhập mặn] và [hồ chứa] thu hẹp, nhà quy hoạch xây dựng [tính dự phòng] nguồn cấp song song với [giảm nhẹ hạn hán] chủ động.',
        },
      ],
      pronunciation: [
        {
          sound: 'reservoir /ˈrez.ɚ.vwɑːr/ · salinity /səˈlɪn.ə.t̬i/',
          ipa: '/ˈrez.ɚ.vwɑːr · səˈlɪn.ə.t̬i/',
          tip: {
            vi: 'Đọc "reservoir" kết thúc bằng /-vwɑːr/ (REZ-er-vwar) và nhấn âm LIN trong "salinity".',
            en: 'End "reservoir" with /-vwɑːr/ (REZ-er-vwar) and stress LIN in "salinity".',
          },
          example: 'reservoir · salinity · redundancy',
        },
      ],
      audioLines: [
        'In low-lying river deltas, sea-level rise and upstream damming combine to accelerate salinity intrusion.',
        'Relying on a single open reservoir leaves cities exposed when rainfall misses the basin.',
        'Building system redundancy—linking reuse plants, aquifers, and reservoirs—prevents single-point failures.',
        'Keep every answer under 8 seconds: identify the hazard and name the engineering response!',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và thu âm lượt 2 mượt mà không vấp.',
          en: 'Finish all 3 Speed Drill prompts within 8 seconds each, delivering round two smoothly without hesitation.',
        },
      ],
      voicePromptEn: 'System redundancy and proactive drought mitigation protect deltas against salinity intrusion and shrinking reservoirs.',
      voicePromptVi: 'Tính dự phòng hệ thống và giảm nhẹ hạn hán chủ động giúp bảo vệ vùng đồng bằng trước xâm nhập mặn và hồ chứa cạn kiệt.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai nâng cấp phòng thủ lũ lụt & an ninh nước cùng Giám đốc Tariq!',
        en: 'Day 7: Role-play upgrading coastal flood & water defenses with Director Tariq!',
      },
      speedDrill: [
        {
          id: 'w350-sd1',
          promptEn: 'A coastal city loses 35% of its treated water in old pipes and plans a massive desalination plant first. Push back concisely.',
          promptVi: 'Một thành phố ven biển thất thoát 35% nước sạch qua đường ống cũ nhưng lại định xây nhà máy khử mặn trước. Hãy phản biện gọn.',
          sampleAnswerEn: 'Cutting non-revenue water by fixing leaks is far cheaper and avoids the heavy energy and brine of desalination.',
          sampleAnswerVi: 'Giảm nước thất thoát bằng sửa rò rỉ rẻ hơn nhiều và tránh được gánh nặng điện năng lẫn nước muối thải từ khử mặn.',
          targetSeconds: 8,
        },
        {
          id: 'w350-sd2',
          promptEn: 'A fast-growing town paved over its riverside marshland and now suffers flash floods every storm. What caused this?',
          promptVi: 'Một thị trấn lấp đầm lầy ven sông để lát bê tông và nay mưa bão nào cũng ngập. Nguyên nhân cốt lõi là gì?',
          sampleAnswerEn: 'Building on an active floodplain eliminated natural stormwater absorption; sponge-city permeable zones are urgently needed.',
          sampleAnswerVi: 'Xây dựng trên vùng ngập lũ tự nhiên đã xóa bỏ khả năng thấm nước mưa; cần gấp các vùng thấm kiểu đô thị bọt biển.',
          targetSeconds: 8,
        },
        {
          id: 'w350-sd3',
          promptEn: 'Why do disaster agencies favor parametric insurance over traditional loss claims after major cyclones?',
          promptVi: 'Vì sao cơ quan ứng phó thiên tai ưa chuộng bảo hiểm tham số hơn bồi thường truyền thống sau bão lớn?',
          sampleAnswerEn: 'Because payouts trigger automatically from measured storm data within days, letting communities build back better immediately.',
          sampleAnswerVi: 'Vì tiền bồi thường tự động giải ngân sau vài ngày theo số liệu đo bão, giúp cộng đồng tái thiết tốt hơn ngay lập tức.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week350-flood-resilience-roleplay',
      title: {
        vi: 'Nhập vai: Quy hoạch phòng thủ lũ lụt & An ninh nước đô thị',
        en: 'Role-Play: Upgrading Coastal Flood & Water Defenses',
      },
      subtitle: {
        vi: 'seawall, retention basin, zoning, resilience',
        en: '6-turn municipal planning session with Director Tariq',
      },
      goal: {
        vi: 'Thuyết phục Giám đốc Hạ tầng kết hợp công trình cứng với giải pháp thuận thiên và phân vùng đất an toàn.',
        en: 'Persuade Municipal Resilience Director Tariq to balance seawalls with sponge-city basins and smart zoning.',
      },
      intro: {
        vi: 'Sau trận bão gây ngập nặng trạm bơm nước sạch, Giám đốc Tariq muốn dồn toàn bộ ngân sách vào xây đê biển bê tông cao hơn. Hãy đề xuất chiến lược kết hợp công trình cứng và hạ tầng xanh bền vững.',
        en: 'After a severe storm flooded the main water plant, Resilience Director Tariq favors pouring the entire budget into taller concrete seawalls. Advocate for a layered green-and-gray defense.',
      },
      vocab: [
        {
          en: 'seawall',
          ipa: '/ˈsiː.wɔːl/',
          vi: 'đê kè biển (công trình cứng chắn sóng và triều cường ven bờ)',
          example: 'Relying solely on a concrete seawall can worsen erosion at neighboring unprotected beaches.',
          exampleVi: 'Chỉ dựa vào đê biển bê tông có thể làm xói lở nặng hơn tại các bãi biển lân cận không được kè.',
        },
        {
          en: 'retention basin',
          ipa: '/rɪˈten.ʃən ˈbeɪ.sən/',
          vi: 'hồ điều hòa giữ nước mưa tạm thời để giảm đỉnh lũ',
          example: 'Converting a sunken park into a retention basin spared three downtown blocks from flooding.',
          exampleVi: 'Biến công viên trũng thành hồ điều hòa đã giúp ba khu phố trung tâm thoát cảnh ngập úng.',
        },
        {
          en: 'zoning',
          ipa: '/ˈzoʊ.nɪŋ/',
          vi: 'quy hoạch phân vùng sử dụng đất (quy định nơi được phép xây dựng và mật độ)',
          example: 'Strict floodplain zoning keeps hospitals and substations on high, dry ground.',
          exampleVi: 'Quy hoạch phân vùng vùng lũ nghiêm ngặt giữ bệnh viện và trạm biến áp ở vùng đất cao ráo.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'năng lực chống chịu và phục hồi nhanh trước cú sốc',
          example: 'Layered water redundancy builds municipal resilience against both typhoons and multi-year droughts.',
          exampleVi: 'Dự phòng nguồn nước đa tầng tạo nên năng lực chống chịu đô thị trước cả bão lớn lẫn hạn hán nhiều năm.',
        },
      ],
      patterns: [
        {
          en: 'Pairing a targeted [seawall] with urban [retention basins] and strict [zoning] builds deeper flood [resilience] than concrete alone.',
          vi: 'Kết hợp [đê biển] có trọng điểm với [hồ điều hòa] đô thị và [quy hoạch phân vùng] nghiêm ngặt tạo [sức chống chịu] lũ sâu hơn hẳn bê tông đơn thuần.',
        },
      ],
      pronunciation: [
        {
          sound: 'retention /rɪˈten.ʃən/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/rɪˈten.ʃən · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Nhấn âm TEN trong "retention" và ZIL trong "resilience" (ri-ZIL-yuhns).',
            en: 'Stress TEN in "retention" and ZIL in "resilience" (ri-ZIL-yuhns).',
          },
          example: 'retention basin · zoning · resilience',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Tariq',
          text: 'Last month’s storm surge overwhelmed our harbor—shouldn’t we double down on a taller seawall?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'A targeted seawall protects port terminals, yet inland cloudbursts still flood streets trapped behind concrete.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Tariq',
          text: 'True, water backed up downtown for days. What inland upgrade gives us the best return?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Build sponge-city retention basins in public parks and enforce floodplain zoning for new permits.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Tariq',
          text: 'And how do we keep drinking water flowing if salinity intrusion hits our main river intake?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Cut pipe leakage first and add potable reuse capacity so our network gains real drought resilience.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với Giám đốc Tariq và thu âm 1 phút trình bày phương án phòng chống ngập & thiếu nước tích hợp.',
          en: 'Complete the 6-turn briefing with Tariq and record a 1-minute integrated flood-and-water resilience proposal.',
        },
      ],
      voicePromptEn: 'Combining selective seawalls with retention basins, strict zoning, and reuse builds lasting urban water resilience.',
      voicePromptVi: 'Kết hợp đê biển có chọn lọc với hồ điều hòa, phân vùng chặt chẽ và tái sử dụng nước tạo nên sức chống chịu đô thị bền vững.',
      nextDayTeaser: {
        vi: 'Tuần 351: Pháp luật quốc tế, Quyền sở hữu trí tuệ & Bản quyền!',
        en: 'Week 351: International Law & Intellectual Property!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên họp ngân sách hạ tầng chống chịu cùng Giám đốc Tariq sau trận bão ngập nặng.',
          en: 'Post-storm infrastructure planning review with Municipal Resilience Director Tariq.',
        },
        partnerName: 'Tariq',
        learnerRole: 'Chuyên gia Quy hoạch Nước (Water & Resilience Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Storm surge knocked out our coastal pumping station—let’s allocate the whole grant to raising the concrete seawall.',
            vi: 'Triều cường đã làm tê liệt trạm bơm ven biển—hãy dồn toàn bộ ngân sách để nâng cao đê biển bê tông thôi.',
          },
          {
            speaker: 'learner',
            en: 'A stronger seawall helps the harbor, yet concrete traps heavy inland stormwater unless we pair it with sponge-city retention basins.',
            vi: 'Đê biển vững hơn giúp bảo vệ cảng, nhưng bê tông sẽ giữ ứ nước mưa nội đô trừ phi ta kết hợp với các hồ điều hòa kiểu đô thị bọt biển.',
            hint: {
              vi: 'Dùng "seawall", "stormwater", và "retention basins".',
              en: 'Include "seawall", "stormwater", and "retention basins".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good point—what stops developers from putting new substations inside low-lying neighborhoods anyway?',
            vi: 'Ý hay đấy—nhưng điều gì ngăn các chủ đầu tư xây trạm biến áp mới ngay trong khu đất trũng?',
          },
          {
            speaker: 'learner',
            en: 'Update hazard mapping immediately and enforce strict floodplain zoning so critical infrastructure stays elevated and builds back better.',
            vi: 'Hãy cập nhật bản đồ hiểm họa ngay và thực thi phân vùng vùng lũ nghiêm ngặt để hạ tầng thiết yếu nằm ở nền cao và tái thiết tốt hơn.',
            hint: {
              vi: 'Dùng "hazard mapping", "zoning", "critical infrastructure", và "build back better".',
              en: 'Use "hazard mapping", "zoning", "critical infrastructure", and "build back better".',
            },
          },
          {
            speaker: 'partner',
            en: 'And during dry months when salinity intrusion creeps up the river, how do we guarantee steady tap water?',
            vi: 'Còn vào mùa khô khi xâm nhập mặn lấn sâu vào sông, ta đảm bảo nước máy ổn định bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'Slash non-revenue water leaks and invest in potable reuse alongside aquifer protection for multi-layered resilience.',
            vi: 'Giảm mạnh thất thoát rò rỉ nước và đầu tư tái sử dụng nước chuẩn uống song song với bảo vệ tầng chứa ngầm để đạt sức chống chịu đa tầng.',
            hint: {
              vi: 'Kết hợp "non-revenue water", "potable reuse", "aquifer", và "resilience".',
              en: 'Combine "non-revenue water", "potable reuse", "aquifer", and "resilience".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_351 = buildWeekLessons({
  weekNumber: 351,
  level: 'Level B2→C1',
  weekTitleVi: 'Pháp luật quốc tế, Quyền sở hữu trí tuệ & Bản quyền',
  weekTitleEn: 'International Law & Intellectual Property',
  days: [
    {
      dayNumber: 1,
      slug: 'treaties-jurisdiction-arbitration',
      title: {
        vi: 'Điều ước quốc tế, Thẩm quyền tài phán & Trọng tài thương mại',
        en: 'Treaties, Jurisdiction & Cross-Border Arbitration',
      },
      subtitle: {
        vi: 'treaty, jurisdiction, ratify, arbitration',
        en: 'Navigate sovereignty, cross-border disputes, and treaty enforcement',
      },
      goal: {
        vi: 'Phân biệt chính xác giữa ký kết với phê chuẩn điều ước, phạm vi thẩm quyền tài phán và giải quyết tranh chấp bằng trọng tài.',
        en: 'Distinguish signing from ratifying treaties and explain cross-border jurisdiction and arbitration.',
      },
      intro: {
        vi: 'Trong môi trường kinh doanh và công nghệ xuyên biên giới, một câu hỏi luôn được đặt ra đầu tiên: "Luật nước nào điều chỉnh và tòa án nào có thẩm quyền?" Tuần 351 mở đầu bằng nền tảng pháp lý quốc tế chuẩn C1.',
        en: 'Whenever commerce, data, or climate rules cross borders, the first question is always whose law governs and where disputes are settled. Week 351 opens with international legal foundations.',
      },
      vocab: [
        {
          en: 'treaty',
          ipa: '/ˈtriː.t̬i/',
          vi: 'điều ước quốc tế (thỏa thuận pháp lý chính thức giữa các quốc gia có chủ quyền)',
          example: 'Member states negotiated a landmark digital-trade treaty to harmonize cross-border data rules.',
          exampleVi: 'Các quốc gia thành viên đã đàm phán một điều ước thương mại số mang tính bước ngoặt nhằm hài hòa quy tắc dữ liệu xuyên biên giới.',
        },
        {
          en: 'jurisdiction',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən/',
          vi: 'thẩm quyền tài phán (quyền hợp pháp của tòa án hoặc quốc gia được xét xử và thi hành luật)',
          example: 'Cloud providers must clarify which court holds jurisdiction over disputes involving foreign servers.',
          exampleVi: 'Nhà cung cấp dịch vụ đám mây phải làm rõ tòa án nào có thẩm quyền tài phán đối với tranh chấp liên quan máy chủ nước ngoài.',
        },
        {
          en: 'ratify',
          ipa: '/ˈræt̬.ə.faɪ/',
          vi: 'phê chuẩn (chính thức thông qua điều ước ở cấp quốc hội/nhà nước để có hiệu lực ràng buộc)',
          example: 'Signing a convention signals intent, yet a country is not legally bound until parliament ratifies it.',
          exampleVi: 'Ký công ước chỉ thể hiện ý định, còn quốc gia chưa bị ràng buộc pháp lý cho tới khi nghị viện phê chuẩn nó.',
        },
        {
          en: 'arbitration',
          ipa: '/ˌɑːr.bəˈtreɪ.ʃən/',
          vi: 'trọng tài (cơ chế giải quyết tranh chấp ngoài tòa án do trọng tài viên độc lập phán quyết)',
          example: 'International joint ventures favor neutral commercial arbitration over litigating in domestic courts.',
          exampleVi: 'Các liên doanh quốc tế ưa chuộng trọng tài thương mại trung lập hơn là kiện tụng tại tòa án nội địa của một bên.',
        },
      ],
      patterns: [
        {
          en: 'Even after states [ratify] a [treaty], commercial contracts still specify neutral [arbitration] to avoid tangled [jurisdiction] battles.',
          vi: 'Ngay cả sau khi các quốc gia [phê chuẩn] [điều ước], hợp đồng thương mại vẫn chỉ định [trọng tài] trung lập để tránh tranh chấp [thẩm quyền tài phán] chồng chéo.',
        },
      ],
      pronunciation: [
        {
          sound: 'jurisdiction /ˌdʒʊr.ɪsˈdɪk.ʃən/ · arbitration /ˌɑːr.bəˈtreɪ.ʃən/',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən · ˌɑːr.bəˈtreɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm DIK trong "jurisdiction" và TRAY trong "arbitration".',
            en: 'Stress DIK in "jurisdiction" and TRAY in "arbitration".',
          },
          example: 'jurisdiction · ratify · arbitration',
        },
      ],
      audioLines: [
        'International law relies heavily on sovereign consent, meaning countries choose which obligations to accept.',
        'Negotiators may sign a treaty at a summit, but domestic legislatures must still ratify the text.',
        'Because domestic courts differ widely, cross-border disputes often stall over contested jurisdiction.',
        'Neutral international arbitration gives global companies a predictable, enforceable forum outside local politics.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi giải thích bằng tiếng Anh sự khác nhau giữa "sign a treaty" và "ratify a treaty".',
          en: 'Listen to the 4 lines and explain aloud the legal difference between signing and ratifying a treaty.',
        },
      ],
      voicePromptEn: 'Until states ratify a treaty, enforcement lags—which is why global contracts specify jurisdiction and neutral arbitration.',
      voicePromptVi: 'Khi các nước chưa phê chuẩn điều ước, việc thực thi sẽ chậm trễ—đó là lý do hợp đồng toàn cầu luôn ghi rõ thẩm quyền và trọng tài trung lập.',
      nextDayTeaser: {
        vi: 'Ngày 2: Bằng sáng chế, Bí mật kinh doanh & Cấp phép bắt buộc!',
        en: 'Day 2: Patents, trade secrets, compulsory licensing, and a listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'patents-trade-secrets-compulsory-licensing',
      title: {
        vi: 'Bằng sáng chế, Bí mật kinh doanh & Cấp phép bắt buộc',
        en: 'Patents, Trade Secrets & Compulsory Licensing',
      },
      subtitle: {
        vi: 'patent, trade secret, compulsory licensing, prior art',
        en: 'Weigh public disclosure against perpetual confidentiality in IP strategy',
      },
      goal: {
        vi: 'Nghe hiểu sự đánh đổi chiến lược giữa đăng ký bằng sáng chế công khai và giữ bí mật thương mại.',
        en: 'Comprehend the strategic trade-off between time-limited patent monopolies and perpetual trade secrets.',
      },
      intro: {
        vi: 'Để được bảo hộ bằng sáng chế 20 năm, doanh nghiệp phải công khai toàn bộ thiết kế kỹ thuật. Vì vậy nhiều hãng chọn giữ công thức làm bí mật thương mại. Hôm nay bạn luyện nghe chủ đề này kèm 3 câu hỏi kiểm tra.',
        en: 'Patent protection grants temporary exclusivity only in exchange for full public disclosure, prompting some firms to guard trade secrets instead. Today includes a 3-item listening quiz.',
      },
      vocab: [
        {
          en: 'patent',
          ipa: '/ˈpæt.ənt/',
          vi: 'bằng sáng chế (độc quyền khai thác sáng chế kỹ thuật trong thời hạn nhất định, thường 20 năm)',
          example: 'Biotech startups rely on strong patent portfolios to attract clinical-trial venture capital.',
          exampleVi: 'Các startup công nghệ sinh học dựa vào danh mục bằng sáng chế mạnh để thu hút vốn thử nghiệm lâm sàng.',
        },
        {
          en: 'trade secret',
          ipa: '/treɪd ˈsiː.krət/',
          vi: 'bí mật kinh doanh (công thức, thuật toán hoặc quy trình được giữ kín để tạo lợi thế cạnh tranh)',
          example: 'Unlike patents, a well-guarded trade secret can remain protected indefinitely without filing.',
          exampleVi: 'Khác với bằng sáng chế, bí mật kinh doanh được bảo mật kỹ có thể được bảo vệ vô thời hạn mà không cần nộp hồ sơ công khai.',
        },
        {
          en: 'compulsory licensing',
          ipa: '/kəmˈpʌl.sɚ.i ˈlaɪ.sən.sɪŋ/',
          vi: 'cấp phép bắt buộc (chính phủ cho phép hãng khác sản xuất sản phẩm sáng chế trong tình huống khẩn cấp y tế)',
          example: 'Public-health treaties permit compulsory licensing so generic makers can supply affordable vaccines.',
          exampleVi: 'Các điều ước y tế công cộng cho phép cấp phép bắt buộc để hãng thuốc generic sản xuất vắc-xin giá hợp lý.',
        },
        {
          en: 'prior art',
          ipa: '/ˈpraɪ.ɚ ɑːrt/',
          vi: 'tài liệu kỹ thuật đã công bố trước (bằng chứng sáng chế không còn tính mới)',
          example: 'Examiners invalidated the software claim after uncovering clear prior art from an open-source paper.',
          exampleVi: 'Thẩm định viên đã bác bỏ yêu cầu bảo hộ phần mềm sau khi phát hiện tài liệu kỹ thuật có trước từ một bài báo mã nguồn mở.',
        },
      ],
      patterns: [
        {
          en: 'Firms choose a [trade secret] when reverse engineering is hard, but file a [patent]—cleared of [prior art]—when inventions are visible.',
          vi: 'Doanh nghiệp chọn [bí mật kinh doanh] khi khó giải mã ngược, nhưng nộp [bằng sáng chế]—không trùng [tài liệu kỹ thuật có trước]—khi phát minh dễ quan sát.',
        },
      ],
      pronunciation: [
        {
          sound: 'patent /ˈpæt.ənt/ · compulsory /kəmˈpʌl.sɚ.i/',
          ipa: '/ˈpæt.ənt · kəmˈpʌl.sɚ.i/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ, "patent" dùng âm /æ/ (PAT-uhnt), còn "compulsory" nhấn âm PUL.',
            en: 'In US English, "patent" uses short /æ/ (PAT-uhnt), and "compulsory" stresses PUL.',
          },
          example: 'patent · compulsory · prior art',
        },
      ],
      audioLines: [
        'A patent grants roughly twenty years of market exclusivity, but requires publishing exact blueprints.',
        'Before approving an application, examiners search global databases for prior art proving the idea already existed.',
        'To keep core algorithms private forever, many firms opt for trade secret protection instead of filing.',
        'During severe health crises, international rules allow compulsory licensing to expand life-saving medicine supply.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành bài trắc nghiệm 3 câu và thu âm so sánh giữa patent và trade secret.',
          en: 'Listen to the passage, finish the 3-item quiz, and record a short comparison between patents and trade secrets.',
        },
      ],
      voicePromptEn: 'Choosing between a public patent cleared of prior art and a confidential trade secret shapes long-term IP strategy.',
      voicePromptVi: 'Lựa chọn giữa bằng sáng chế công khai không trùng tài liệu trước và bí mật kinh doanh kín đáo định hình chiến lược sở hữu trí tuệ dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bản quyền (Copyright), Sử dụng hợp lý (Fair Use) & Tác phẩm phái sinh!',
        en: 'Day 3: Copyright, fair use, public domain, and derivative works!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ đoạn phân tích về bằng sáng chế và bí mật kinh doanh rồi chọn đáp án đúng.',
          en: 'Listen carefully to the IP strategy briefing and choose the best answer.',
        },
        items: [
          {
            id: 'w351-d2-q1',
            audioText: 'A patent grants roughly twenty years of market exclusivity, but requires publishing exact blueprints.',
            question: {
              vi: 'Điều kiện đánh đổi để được cấp độc quyền bằng sáng chế khoảng 20 năm là gì?',
              en: 'What must an inventor give up in exchange for roughly 20 years of patent exclusivity?',
            },
            options: [
              'Paying royalties to rival manufacturers',
              'Publishing the exact technical blueprints',
              'Sharing profits equally with the government',
              'Renewing registration every six months',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chủ sở hữu sáng chế phải công bố bản thiết kế kỹ thuật chi tiết cho công chúng.',
              en: 'Applicants must publish exact technical blueprints of the invention.',
            },
          },
          {
            id: 'w351-d2-q2',
            audioText: 'Before approving an application, examiners search global databases for prior art proving the idea already existed.',
            question: {
              vi: 'Thẩm định viên tìm kiếm "prior art" nhằm mục đích gì?',
              en: 'Why do patent examiners search databases for prior art?',
            },
            options: [
              'To verify whether the idea already existed publicly',
              'To estimate the product’s retail selling price',
              'To translate claims into multiple languages',
              'To calculate corporate income tax exemptions',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Họ kiểm tra xem giải pháp kỹ thuật đó đã từng tồn tại công khai trước đây hay chưa.',
              en: 'To verify whether the invention already existed in public records.',
            },
          },
          {
            id: 'w351-d2-q3',
            audioText: 'During severe health crises, international rules allow compulsory licensing to expand life-saving medicine supply.',
            question: {
              vi: 'Cơ chế "compulsory licensing" được phép áp dụng trong tình huống nào?',
              en: 'When do international rules permit compulsory licensing?',
            },
            options: [
              'When startups run out of marketing funds',
              'During severe public-health crises needing medicine supply',
              'Whenever a software logo expires after five years',
              'Only for agricultural machinery exports',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khi xảy ra khủng hoảng y tế nghiêm trọng cần mở rộng nguồn cung thuốc thiết yếu.',
              en: 'During severe health crises to expand the supply of life-saving medicines.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'copyright-fair-use-derivative-works',
      title: {
        vi: 'Bản quyền (Copyright), Sử dụng hợp lý & Tác phẩm phái sinh',
        en: 'Copyright, Fair Use & Derivative Works',
      },
      subtitle: {
        vi: 'copyright, fair use, public domain, derivative work',
        en: 'Distinguish lawful commentary and remixing from infringement',
      },
      goal: {
        vi: 'Áp dụng bốn tiêu chí đánh giá sử dụng hợp lý (fair use) khi trích dẫn, phê bình hoặc tạo tác phẩm phái sinh.',
        en: 'Evaluate commentary, education, and remix projects using fair use and public domain principles.',
      },
      intro: {
        vi: 'Không phải mọi trích dẫn video hay ảnh có bản quyền đều vi phạm pháp luật; học thuyết "sử dụng hợp lý" (fair use) cho phép trích đoạn phục vụ bình luận, giảng dạy hoặc sáng tạo biến đổi (transformative).',
        en: 'Not every quotation of copyrighted material is unlawful. Fair use shields genuine criticism, teaching, and transformative commentary within careful boundaries.',
      },
      vocab: [
        {
          en: 'copyright',
          ipa: '/ˈkɑːp.i.raɪt/',
          vi: 'quyền tác giả / bản quyền (bảo hộ hình thức thể hiện gốc của tác phẩm văn học, nghệ thuật, phần mềm)',
          example: 'Copyright protects the specific lines of code you write, not the underlying mathematical concept.',
          exampleVi: 'Bản quyền bảo hộ đoạn mã cụ thể bạn viết ra, chứ không bảo hộ ý tưởng toán học nền tảng.',
        },
        {
          en: 'fair use',
          ipa: '/fer juːs/',
          vi: 'sử dụng hợp lý (ngoại lệ cho phép trích dẫn tác phẩm có bản quyền để phê bình, đưa tin, giáo dục)',
          example: 'Short film clips used in a critical video essay typically qualify as transformative fair use.',
          exampleVi: 'Các đoạn phim ngắn dùng trong bài tiểu luận video phê bình thường đủ điều kiện là sử dụng hợp lý mang tính biến đổi.',
        },
        {
          en: 'public domain',
          ipa: '/ˈpʌb.lɪk doʊˈmeɪn/',
          vi: 'phạm vi công cộng (tác phẩm hết hạn bảo hộ hoặc được hiến tặng, ai cũng tự do sử dụng)',
          example: 'Once classic novels enter the public domain, publishers may adapt them freely without licensing fees.',
          exampleVi: 'Khi tiểu thuyết kinh điển bước vào phạm vi công cộng, nhà xuất bản được tự do chuyển thể mà không phải trả phí bản quyền.',
        },
        {
          en: 'derivative work',
          ipa: '/dɪˈrɪv.ə.t̬ɪv wɜːrk/',
          vi: 'tác phẩm phái sinh (bản dịch, chuyển thể, phối lại dựa trên tác phẩm gốc sẵn có)',
          example: 'Translating a bestseller into Vietnamese creates a derivative work requiring the author’s permission.',
          exampleVi: 'Dịch một cuốn sách bán chạy sang tiếng Việt tạo ra tác phẩm phái sinh cần sự cho phép của tác giả.',
        },
      ],
      patterns: [
        {
          en: 'Unless a work has entered the [public domain] or qualifies as [fair use], adapting it into a [derivative work] requires [copyright] permission.',
          vi: 'Trừ phi tác phẩm đã thuộc [phạm vi công cộng] hoặc đạt chuẩn [sử dụng hợp lý], việc chuyển thể thành [tác phẩm phái sinh] đều cần xin phép [bản quyền].',
        },
      ],
      pronunciation: [
        {
          sound: 'derivative /dɪˈrɪv.ə.t̬ɪv/ · domain /doʊˈmeɪn/',
          ipa: '/dɪˈrɪv.ə.t̬ɪv · doʊˈmeɪn/',
          tip: {
            vi: 'Nhấn âm RIV trong "derivative" (di-RIV-uh-tiv) và MAIN trong "domain".',
            en: 'Stress RIV in "derivative" (di-RIV-uh-tiv) and MAIN in "domain".',
          },
          example: 'derivative · public domain · fair use',
        },
      ],
      audioLines: [
        'Many creators mistakenly assume that crediting an original author automatically makes copying legal.',
        'In reality, commercial reuse or releasing an unauthorized derivative work still violates copyright law.',
        'Fair use applies narrowly when your commentary transforms the excerpt’s purpose without harming the original market.',
        'Only works in the public domain may be remixed, translated, and sold freely by anyone.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi giải thích bằng tiếng Anh vì sao việc ghi nguồn (credit) chưa đủ để miễn trừ vi phạm bản quyền.',
          en: 'Listen and explain aloud why merely adding "credit to the artist" does not automatically satisfy fair use.',
        },
      ],
      voicePromptEn: 'Simply crediting creators does not turn an unlicensed derivative work into fair use unless the piece sits in the public domain.',
      voicePromptVi: 'Chỉ ghi tên tác giả không biến tác phẩm phái sinh trái phép thành sử dụng hợp lý, trừ khi tác phẩm thuộc phạm vi công cộng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Dữ liệu huấn luyện AI tạo sinh, Ghi nhận tác giả & Quyền từ chối (Opt-out)!',
        en: 'Day 4: Generative AI training data, creator attribution, and licensing frameworks!',
      },
    },
    {
      dayNumber: 4,
      slug: 'generative-ai-training-data-ip',
      title: {
        vi: 'AI tạo sinh, Dữ liệu huấn luyện & Quyền của người sáng tạo',
        en: 'Generative AI, Training Data & Attribution',
      },
      subtitle: {
        vi: 'attribution, opt-out, licensing framework, originality',
        en: 'Debate copyright boundaries in the era of foundation models',
      },
      goal: {
        vi: 'Tranh luận đa chiều về tính hợp pháp của việc thu thập dữ liệu huấn luyện AI và các mô hình cấp phép công bằng.',
        en: 'Debate the legal and ethical boundaries of AI training data, opt-outs, and creator compensation.',
      },
      intro: {
        vi: 'Các mô hình AI tạo sinh học từ hàng tỷ văn bản, hình ảnh và bản nhạc trên web—làm dấy lên tranh cãi gay gắt về bản quyền, ghi công (attribution) và quyền từ chối (opt-out). Ngày 4 trang bị ngôn ngữ pháp lý cập nhật nhất.',
        en: 'Foundation models trained on vast web archives have ignited fierce lawsuits over copyright, attribution, and consent. Day 4 covers the frontier of AI intellectual property law.',
      },
      vocab: [
        {
          en: 'attribution',
          ipa: '/ˌæt.rəˈbjuː.ʃən/',
          vi: 'sự ghi nhận nguồn gốc tác giả, dẫn nguồn chính xác',
          example: 'News publishers demand clear attribution and revenue sharing whenever AI summaries cite their reporting.',
          exampleVi: 'Các tòa soạn yêu cầu ghi nhận nguồn rõ ràng và chia sẻ doanh thu mỗi khi bản tóm tắt AI trích dẫn bài viết của họ.',
        },
        {
          en: 'opt-out',
          ipa: '/ˈɑːpt.aʊt/',
          vi: 'quyền từ chối tham gia (chủ sở hữu chủ động chặn dữ liệu của mình khỏi tập huấn luyện AI)',
          example: 'Visual artists argue that an opt-out registry puts an unfair burden on individual creators.',
          exampleVi: 'Giới họa sĩ cho rằng cơ chế tự đăng ký từ chối đặt gánh nặng bất công lên từng cá nhân sáng tạo.',
        },
        {
          en: 'licensing framework',
          ipa: '/ˈlaɪ.sən.sɪŋ ˈfreɪm.wɜːrk/',
          vi: 'khung pháp lý cấp phép sử dụng và trả phí bản quyền',
          example: 'Collective music societies are building a transparent licensing framework for commercial AI voice models.',
          exampleVi: 'Các hiệp hội âm nhạc đang xây dựng khung cấp phép minh bạch cho mô hình giọng nói AI thương mại.',
        },
        {
          en: 'originality',
          ipa: '/əˌrɪdʒ.əˈnæl.ə.t̬i/',
          vi: 'tính nguyên bản / tính sáng tạo độc đáo do con người tạo ra',
          example: 'Several copyright offices refuse registration unless human authorship demonstrates sufficient originality.',
          exampleVi: 'Nhiều cơ quan bản quyền từ chối cấp đăng ký nếu tác phẩm thiếu dấu ấn tác giả con người thể hiện tính nguyên bản.',
        },
      ],
      patterns: [
        {
          en: 'Rather than forcing creators into reactive [opt-out] lists, regulators favor a proactive [licensing framework] with clear [attribution].',
          vi: 'Thay vì ép người sáng tạo chạy theo danh sách [từ chối], nhà quản lý ưu tiên [khung cấp phép] chủ động kèm [ghi nhận nguồn] minh bạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'attribution /ˌæt.rəˈbjuː.ʃən/ · originality /əˌrɪdʒ.əˈnæl.ə.t̬i/',
          ipa: '/ˌæt.rəˈbjuː.ʃən · əˌrɪdʒ.əˈnæl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm BYU trong "attribution" và NAL trong "originality".',
            en: 'Stress BYU in "attribution" and NAL in "originality".',
          },
          example: 'attribution · originality · opt-out',
        },
      ],
      audioLines: [
        'Courts worldwide are now testing whether scraping copyrighted books to train AI models qualifies as fair use.',
        'Media coalitions insist that sustainable AI requires a commercial licensing framework rather than uncompensated ingestion.',
        'Critics also question whether passive opt-out tags adequately protect independent illustrators and journalists.',
        'Meanwhile, copyright agencies emphasize human originality when deciding what AI-assisted outputs deserve legal protection.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trình bày quan điểm cá nhân (30 giây): mô hình opt-in (xin phép trước) hay opt-out hợp lý hơn cho AI?',
          en: 'Listen and state your view in 30 seconds: should AI training follow an opt-in licensing model or an opt-out rule?',
        },
      ],
      voicePromptEn: 'Sustainable AI governance pairs a fair licensing framework and creator attribution with clear standards for human originality.',
      voicePromptVi: 'Quản trị AI bền vững kết hợp khung cấp phép công bằng và ghi nhận nguồn tác giả với tiêu chuẩn rõ ràng về tính nguyên bản con người.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bảo hộ nhãn hiệu, Hàng giả & Thư yêu cầu chấm dứt vi phạm!',
        en: 'Day 5: Trademarks, counterfeits, infringement, and cease-and-desist notices!',
      },
    },
    {
      dayNumber: 5,
      slug: 'trademarks-counterfeits-enforcement',
      title: {
        vi: 'Bảo hộ nhãn hiệu, Chống hàng giả & Thực thi xuyên biên giới',
        en: 'Trademark Protection & Cross-Border Infringement',
      },
      subtitle: {
        vi: 'trademark, infringement, counterfeit, cease-and-desist',
        en: 'Protect brand identity across global e-commerce marketplaces',
      },
      goal: {
        vi: 'Phân biệt chính xác nhãn hiệu (trademark) với bản quyền và trình bày quy trình xử lý vi phạm nhãn hiệu trực tuyến.',
        en: 'Distinguish trademarks from copyright and outline practical enforcement steps against online counterfeits.',
      },
      intro: {
        vi: 'Khi thương hiệu mở rộng ra quốc tế, logo hoặc tên sản phẩm rất dễ bị đăng ký trước hoặc làm giả trên sàn thương mại điện tử. Ngày 5 cung cấp từ vựng thực chiến về bảo vệ nhãn hiệu.',
        en: 'As brands scale globally, logos and product names face lookalike registrations and online knockoffs. Day 5 equips you with practical brand-enforcement English.',
      },
      vocab: [
        {
          en: 'trademark',
          ipa: '/ˈtreɪd.mɑːrk/',
          vi: 'nhãn hiệu thương mại (tên, biểu trưng, khẩu hiệu phân biệt nguồn gốc hàng hóa/dịch vụ)',
          example: 'Registering your brand trademark early in key export markets prevents bad-faith squatting.',
          exampleVi: 'Đăng ký nhãn hiệu sớm tại các thị trường xuất khẩu trọng điểm giúp ngăn tình trạng đầu cơ đăng ký trước.',
        },
        {
          en: 'infringement',
          ipa: '/ɪnˈfrɪndʒ.mənt/',
          vi: 'hành vi xâm phạm quyền sở hữu trí tuệ',
          example: 'Using a confusingly similar domain name constitutes trademark infringement under international guidelines.',
          exampleVi: 'Dùng tên miền gây nhầm lẫn tương tự cấu thành hành vi xâm phạm nhãn hiệu theo hướng dẫn quốc tế.',
        },
        {
          en: 'counterfeit',
          ipa: '/ˈkaʊn.t̬ɚ.fɪt/',
          vi: 'hàng giả mạo nhãn hiệu (sao chép trái phép gây nhầm lẫn là hàng chính hãng)',
          example: 'Customs officers seized thousands of counterfeit chargers posing severe fire hazards.',
          exampleVi: 'Lực lượng hải quan đã thu giữ hàng nghìn bộ sạc giả mạo tiềm ẩn nguy cơ cháy nổ cao.',
        },
        {
          en: 'cease-and-desist',
          ipa: '/ˌsiːs.ən.dɪˈzɪst/',
          vi: 'thư yêu cầu chấm dứt ngay hành vi vi phạm trước khi khởi kiện',
          example: 'Our legal team issued a formal cease-and-desist letter before initiating marketplace takedowns.',
          exampleVi: 'Đội ngũ pháp lý đã gửi thư yêu cầu chấm dứt vi phạm chính thức trước khi tiến hành gỡ bỏ trên sàn.',
        },
      ],
      patterns: [
        {
          en: 'To curb [counterfeit] listings and [trademark] [infringement], counsel typically sends a [cease-and-desist] notice first.',
          vi: 'Để chặn tin rao [hàng giả] và hành vi [xâm phạm] [nhãn hiệu], luật sư thường gửi thông báo [yêu cầu chấm dứt] trước tiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'infringement /ɪnˈfrɪndʒ.mənt/ · counterfeit /ˈkaʊn.t̬ɚ.fɪt/',
          ipa: '/ɪnˈfrɪndʒ.mənt · ˈkaʊn.t̬ɚ.fɪt/',
          tip: {
            vi: 'Nhấn âm FRINJ trong "infringement" và COUN trong "counterfeit" (đọc phần cuối nhẹ là /-fɪt/).',
            en: 'Stress FRINJ in "infringement" and COUN in "counterfeit" (finish lightly with /-fɪt/).',
          },
          example: 'infringement · counterfeit · cease-and-desist',
        },
      ],
      audioLines: [
        'Unlike patents that expire after twenty years, a registered trademark can remain valid indefinitely if actively used.',
        'Online marketplaces make scaling easier, yet they also let counterfeit sellers reach global buyers overnight.',
        'When brand monitoring flags clear infringement, companies rarely jump straight into expensive cross-border lawsuits.',
        'Instead, a firm cease-and-desist notice paired with platform takedown tools resolves most disputes swiftly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi phân biệt bằng tiếng Anh sự khác nhau giữa "copyright", "patent", và "trademark".',
          en: 'Listen and explain aloud the distinct purpose of copyright, patents, and trademarks in 30 seconds.',
        },
      ],
      voicePromptEn: 'Early trademark registration and swift cease-and-desist notices deter counterfeit sellers and costly infringement disputes.',
      voicePromptVi: 'Đăng ký nhãn hiệu sớm cùng thông báo yêu cầu chấm dứt kịp thời giúp răn đe hàng giả và tránh tranh chấp xâm phạm tốn kém.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây thẩm định rủi ro pháp lý & sở hữu trí tuệ!',
        en: 'Day 6: 8-second Speed Drill on IP risk, royalties, and due diligence!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week351-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Pháp luật quốc tế & Sở hữu trí tuệ',
        en: 'Speed Drill: International Law & IP Risk',
      },
      subtitle: {
        vi: 'exclusivity, royalty, indemnification, due diligence',
        en: 'Spot legal traps and licensing terms in 8 seconds flat',
      },
      goal: {
        vi: 'Phản xạ nhạy bén trong 8 giây với các điều khoản thương mại cốt lõi như tiền bản quyền, bồi thường và thẩm định pháp lý.',
        en: 'Respond within 8 seconds to commercial IP clauses covering royalties, exclusivity, and indemnification.',
      },
      intro: {
        vi: 'Speed Drill Tuần 351 kiểm tra phản xạ pháp lý thương mại của bạn: nghe tình huống đàm phán bản quyền, sáp nhập hay rủi ro AI và chốt hướng xử lý trong 8 giây.',
        en: 'Week 351 Speed Drill sharpens your legal reflexes—spot IP exposure in contracts, M&A diligence, and licensing deals in 8 seconds.',
      },
      vocab: [
        {
          en: 'exclusivity',
          ipa: '/ˌek.skluːˈsɪv.ə.t̬i/',
          vi: 'tính độc quyền (quyền khai thác duy nhất trong một lãnh thổ hoặc lĩnh vực)',
          example: 'Granting regional exclusivity only makes sense if the distributor commits to minimum sales targets.',
          exampleVi: 'Trao quyền độc quyền khu vực chỉ hợp lý nếu nhà phân phối cam kết chỉ tiêu doanh số tối thiểu.',
        },
        {
          en: 'royalty',
          ipa: '/ˈrɔɪ.əl.ti/',
          vi: 'tiền bản quyền / phí nhượng quyền (tính theo tỷ lệ phần trăm doanh thu hoặc từng đơn vị bán)',
          example: 'The university negotiated a three-percent net-sales royalty on its patented battery chemistry.',
          exampleVi: 'Trường đại học đã đàm phán mức phí bản quyền ba phần trăm doanh thu ròng cho công thức pin được cấp bằng sáng chế.',
        },
        {
          en: 'indemnification',
          ipa: '/ɪnˌdem.nə.fəˈkeɪ.ʃən/',
          vi: 'điều khoản bồi thường miễn trách nhiệm (một bên gánh chi phí kiện tụng nếu sản phẩm vi phạm IP bên thứ ba)',
          example: 'Enterprise software buyers insist on broad IP indemnification before deploying generative tools.',
          exampleVi: 'Khách hàng doanh nghiệp luôn yêu cầu điều khoản bồi thường SHTT rộng trước khi triển khai công cụ AI tạo sinh.',
        },
        {
          en: 'due diligence',
          ipa: '/ˌduː ˈdɪl.ə.dʒəns/',
          vi: 'thẩm định pháp lý / tài chính chuyên sâu trước khi ký kết hoặc đầu tư',
          example: 'IP due diligence uncovered an unlicensed open-source library inside the target startup’s codebase.',
          exampleVi: 'Thẩm định pháp lý SHTT đã phát hiện một thư viện mã nguồn mở chưa được cấp phép nằm trong mã nguồn của startup mục tiêu.',
        },
      ],
      patterns: [
        {
          en: 'Thorough [due diligence] verifies clean IP ownership before negotiating [exclusivity], [royalty] tiers, and [indemnification] caps.',
          vi: '[Thẩm định chuyên sâu] kỹ lưỡng giúp xác minh quyền sở hữu SHTT sạch trước khi đàm phán [độc quyền], mức [phí bản quyền] và trần [bồi thường].',
        },
      ],
      pronunciation: [
        {
          sound: 'exclusivity /ˌek.skluːˈsɪv.ə.t̬i/ · indemnification /ɪnˌdem.nə.fəˈkeɪ.ʃən/',
          ipa: '/ˌek.skluːˈsɪv.ə.t̬i · ɪnˌdem.nə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm SIV trong "exclusivity" và KAY trong "indemnification".',
            en: 'Stress SIV in "exclusivity" and KAY in "indemnification".',
          },
          example: 'exclusivity · indemnification · due diligence',
        },
      ],
      audioLines: [
        'Acquiring a tech company without rigorous IP due diligence can mean buying someone else’s lawsuit.',
        'If a supplier bundles unauthorized code or images, strong indemnification clauses protect your balance sheet.',
        'In licensing talks, founders should tie regional exclusivity to strict performance milestones.',
        'Deliver your 8-second verdict clearly: name the legal risk and the protective clause!',
      ],
      missionSteps: [
        {
          vi: 'Chạy hết 3 câu Speed Drill trong 8 giây/câu và thu âm lượt thứ hai không nhìn gợi ý.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, running round two completely off-script.',
        },
      ],
      voicePromptEn: 'Rigorous due diligence, capped indemnification, and milestone-based exclusivity protect both royalty revenue and IP rights.',
      voicePromptVi: 'Thẩm định kỹ lưỡng, điều khoản bồi thường có trần và độc quyền gắn chỉ tiêu giúp bảo vệ cả doanh thu bản quyền lẫn tài sản trí tuệ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán hợp đồng cấp phép quốc tế & bản quyền AI cùng Luật sư Sofia!',
        en: 'Day 7: Role-play negotiating cross-border licensing & AI rights with Counsel Sofia!',
      },
      speedDrill: [
        {
          id: 'w351-sd1',
          promptEn: 'A founder asks whether a global treaty signed at a summit is already legally binding inside her country. Clarify in one sentence.',
          promptVi: 'Một nhà sáng lập hỏi điều ước vừa ký tại hội nghị đã có hiệu lực ràng buộc tại nước mình chưa. Làm rõ trong một câu.',
          sampleAnswerEn: 'Signing signals political intent, but a treaty generally becomes binding only after domestic parliaments ratify it.',
          sampleAnswerVi: 'Ký kết chỉ thể hiện thiện chí chính trị, còn điều ước thường chỉ có hiệu lực ràng buộc sau khi quốc hội trong nước phê chuẩn.',
          targetSeconds: 8,
        },
        {
          id: 'w351-sd2',
          promptEn: 'A startup wants to protect a secret sauce recipe for fifty years. Should they file a patent or keep a trade secret?',
          promptVi: 'Một startup muốn bảo vệ công thức bí mật suốt năm mươi năm. Họ nên nộp bằng sáng chế hay giữ bí mật kinh doanh?',
          sampleAnswerEn: 'Keep a trade secret, because patents expire after roughly twenty years and force full public blueprint disclosure.',
          sampleAnswerVi: 'Nên giữ bí mật kinh doanh, vì bằng sáng chế hết hạn sau khoảng hai mươi năm và buộc phải công khai toàn bộ công thức.',
          targetSeconds: 8,
        },
        {
          id: 'w351-sd3',
          promptEn: 'An investor is buying a software firm. Why must IP due diligence inspect third-party libraries and AI outputs?',
          promptVi: 'Nhà đầu tư sắp mua một công ty phần mềm. Vì sao thẩm định SHTT phải kiểm tra thư viện bên thứ ba và đầu ra AI?',
          sampleAnswerEn: 'Because unlicensed code or unoriginal AI assets can trigger costly infringement claims unless covered by clear indemnification.',
          sampleAnswerVi: 'Vì mã nguồn chưa cấp phép hoặc tài sản AI thiếu tính nguyên bản có thể dẫn tới kiện tụng xâm phạm tốn kém nếu thiếu điều khoản bồi thường.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week351-ip-licensing-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán hợp đồng cấp phép xuyên biên giới & Quyền AI',
        en: 'Role-Play: Negotiating Cross-Border Licensing & AI Rights',
      },
      subtitle: {
        vi: 'indemnity, royalty-free, jurisdictional, licensing agreement',
        en: '6-turn contract negotiation with IP Counsel Sofia',
      },
      goal: {
        vi: 'Đàm phán rành mạch các điều khoản cấp phép quốc tế, cơ chế giải quyết tranh chấp và bồi thường rủi ro AI.',
        en: 'Negotiate licensing scope, arbitration venue, and AI IP indemnity cleanly in a 6-turn legal role-play.',
      },
      intro: {
        vi: 'Bạn là Giám đốc Đối tác chuẩn bị ký hợp đồng cấp phép nội dung và công nghệ đa quốc gia với Luật sư SHTT Sofia. Hãy bảo vệ quyền lợi công ty về phạm vi sử dụng AI, trọng tài trung lập và điều khoản bồi thường.',
        en: 'As Partnerships Director, you negotiate a cross-border content and software licensing agreement with IP Counsel Sofia, balancing AI rights, arbitration venue, and indemnity.',
      },
      vocab: [
        {
          en: 'indemnity',
          ipa: '/ɪnˈdem.nə.t̬i/',
          vi: 'cam kết bồi thường thiệt hại pháp lý cho bên đối tác khi phát sinh khiếu nại bên thứ ba',
          example: 'We can offer capped IP indemnity provided the client uses the software within licensed guidelines.',
          exampleVi: 'Chúng tôi có thể cung cấp cam kết bồi thường SHTT có giới hạn trần nếu khách hàng dùng phần mềm đúng phạm vi cấp phép.',
        },
        {
          en: 'royalty-free',
          ipa: '/ˈrɔɪ.əl.ti friː/',
          vi: 'miễn phí bản quyền lặp lại (trả một lần hoặc không thu phí theo từng lượt sử dụng sau đó)',
          example: 'Stock libraries often sell royalty-free assets for standard ads while restricting AI model training.',
          exampleVi: 'Các kho dữ liệu thường bán tài nguyên miễn phí bản quyền lặp lại cho quảng cáo chuẩn nhưng cấm dùng để huấn luyện mô hình AI.',
        },
        {
          en: 'jurisdictional',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən.əl/',
          vi: 'thuộc về thẩm quyền tài phán / ranh giới luật pháp địa phương',
          example: 'Clear contract language prevents expensive jurisdictional disputes across three continents.',
          exampleVi: 'Ngôn từ hợp đồng rõ ràng giúp ngăn các tranh chấp thẩm quyền tài phán tốn kém xuyên ba châu lục.',
        },
        {
          en: 'licensing agreement',
          ipa: '/ˈlaɪ.sən.sɪŋ əˈɡriː.mənt/',
          vi: 'hợp đồng cấp phép sử dụng tài sản trí tuệ',
          example: 'The licensing agreement explicitly separates broadcast distribution from derivative AI training rights.',
          exampleVi: 'Hợp đồng cấp phép tách bạch rõ quyền phát sóng phân phối khỏi quyền huấn luyện AI phái sinh.',
        },
      ],
      patterns: [
        {
          en: 'Our [licensing agreement] grants [royalty-free] promotional use, caps IP [indemnity], and selects neutral arbitration to avoid [jurisdictional] clashes.',
          vi: '[Hợp đồng cấp phép] của chúng tôi cho phép dùng quảng bá [không thu phí lặp lại], giới hạn trần [bồi thường] SHTT và chọn trọng tài trung lập để tránh xung đột [thẩm quyền].',
        },
      ],
      pronunciation: [
        {
          sound: 'indemnity /ɪnˈdem.nə.t̬i/ · jurisdictional /ˌdʒʊr.ɪsˈdɪk.ʃən.əl/',
          ipa: '/ɪnˈdem.nə.t̬i · ˌdʒʊr.ɪsˈdɪk.ʃən.əl/',
          tip: {
            vi: 'Nhấn âm DEM trong "indemnity" và DIK trong "jurisdictional".',
            en: 'Stress DEM in "indemnity" and DIK in "jurisdictional".',
          },
          example: 'indemnity · royalty-free · jurisdictional',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'Before signing this licensing agreement, our partner wants unlimited royalty-free rights across every region.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We can allow royalty-free marketing use, but AI training and derivative works require a separate fee.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'Sensible boundary. They are also demanding uncapped IP indemnity if a third party sues.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Uncapped indemnity is too risky; let’s cap liability at annual contract value after due diligence.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'What about governing law? Both headquarters insist on their own domestic courts.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'To prevent jurisdictional deadlocks, let’s specify neutral international arbitration in Singapore.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đàm phán với Luật sư Sofia rồi thu âm bản tóm tắt 1 phút nêu 3 điều khoản then chốt của hợp đồng cấp phép quốc tế.',
          en: 'Complete the 6-turn negotiation with Sofia and record a 1-minute wrap-up covering the three core clauses of your IP deal.',
        },
      ],
      voicePromptEn: 'A clean licensing agreement balances royalty-free marketing scope, capped indemnity, and neutral arbitration against jurisdictional friction.',
      voicePromptVi: 'Một hợp đồng cấp phép chặt chẽ cân bằng giữa phạm vi quảng bá không phí lặp lại, bồi thường có trần và trọng tài trung lập để tránh vướng mắc thẩm quyền.',
      nextDayTeaser: {
        vi: 'Chúc mừng bạn hoàn thành Khối B2→C1 (Tuần 347–351)! Sẵn sàng cho chặng C1→C2 sắp tới!',
        en: 'Congratulations on completing Weeks 347–351! Ready for the next C1→C2 milestone!',
      },
      rolePlay: {
        scenario: {
          vi: 'Đàm phán hợp đồng cấp phép tài sản trí tuệ đa quốc gia cùng Luật sư SHTT Sofia.',
          en: 'Cross-border IP licensing and AI rights negotiation with IP Counsel Sofia.',
        },
        partnerName: 'Sofia',
        learnerRole: 'Giám đốc Đối tác (Partnerships Director)',
        lines: [
          {
            speaker: 'partner',
            en: 'The distributor wants a blanket royalty-free licensing agreement covering both retail distribution and AI model training.',
            vi: 'Nhà phân phối muốn một hợp đồng cấp phép miễn phí bản quyền lặp lại trọn gói cho cả phân phối bán lẻ lẫn huấn luyện mô hình AI.',
          },
          {
            speaker: 'learner',
            en: 'We can grant royalty-free retail marketing, but any AI training or derivative work falls outside fair use and needs separate licensing.',
            vi: 'Chúng ta có thể cho phép tiếp thị bán lẻ miễn phí lặp lại, nhưng mọi hoạt động huấn luyện AI hay tác phẩm phái sinh đều nằm ngoài sử dụng hợp lý và cần cấp phép riêng.',
            hint: {
              vi: 'Dùng "royalty-free", "derivative work", và "fair use".',
              en: 'Include "royalty-free", "derivative work", and "fair use".',
            },
          },
          {
            speaker: 'partner',
            en: 'Clear separation. Next, they insist on unlimited IP indemnity if any third party alleges trademark or copyright infringement.',
            vi: 'Tách bạch rất rõ. Tiếp theo, họ đòi điều khoản bồi thường SHTT không giới hạn nếu bên thứ ba cáo buộc xâm phạm nhãn hiệu hoặc bản quyền.',
          },
          {
            speaker: 'learner',
            en: 'Our due diligence confirms clean ownership, yet uncapped indemnity is unacceptable—let’s cap indemnification at total fees paid.',
            vi: 'Thẩm định cho thấy quyền sở hữu sạch, nhưng bồi thường không trần là không thể chấp nhận—hãy đặt trần bồi thường bằng tổng phí hợp đồng đã trả.',
            hint: {
              vi: 'Dùng "due diligence", "indemnity", và "indemnification".',
              en: 'Use "due diligence", "indemnity", and "indemnification".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair compromise. Finally, neither side trusts the other’s home courts—how should we resolve cross-border disputes?',
            vi: 'Thỏa hiệp công bằng đấy. Cuối cùng, không bên nào tin tưởng tòa án nước đối tác—ta nên giải quyết tranh chấp xuyên biên giới ra sao?',
          },
          {
            speaker: 'learner',
            en: 'To avoid jurisdictional standoffs, write neutral commercial arbitration into the licensing agreement with binding enforcement under treaty rules.',
            vi: 'Để tránh bế tắc thẩm quyền tài phán, hãy đưa điều khoản trọng tài thương mại trung lập vào hợp đồng cấp phép với hiệu lực thi hành theo quy tắc điều ước quốc tế.',
            hint: {
              vi: 'Kết hợp "jurisdictional", "arbitration", "licensing agreement", và "treaty".',
              en: 'Combine "jurisdictional", "arbitration", "licensing agreement", and "treaty".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_347_TO_351: LessonDay[] = [
  ...WEEK_347,
  ...WEEK_348,
  ...WEEK_349,
  ...WEEK_350,
  ...WEEK_351,
];
