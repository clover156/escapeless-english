import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_387 = buildWeekLessons({
  weekNumber: 387,
  level: 'Level B2→C1',
  weekTitleVi: 'Viết luận học thuật C1: Luận điểm sắc & Phản đề cân bằng',
  weekTitleEn: 'C1 Academic Essays: Thesis & Balanced Counter',
  days: [
    {
      dayNumber: 1,
      slug: 'sharp-defensible-c1-thesis-statements',
      title: {
        vi: 'Xây dựng luận điểm (Thesis) sắc bén và có ranh giới rõ ràng',
        en: 'Crafting Sharp, Defensible C1 Thesis Statements',
      },
      subtitle: {
        vi: 'contention, scope, untenable, nuanced',
        en: 'Move beyond vague opinions to arguable, bounded academic claims',
      },
      goal: {
        vi: 'Viết và diễn đạt được luận điểm chính vừa có lập trường rõ ràng vừa xác định phạm vi phân tích chặt chẽ ở trình độ C1.',
        en: 'Formulate arguable C1 thesis statements that stake a clear claim while defining analytical boundaries.',
      },
      intro: {
        vi: 'Ở trình độ B2, nhiều bài luận mở đầu bằng câu chung chung như "Technology has both advantages and disadvantages." Lên C1, giám khảo tìm kiếm một luận điểm sắc (sharp thesis): nêu rõ bạn bảo vệ điều gì, trong phạm vi nào và vì sao lập trường đối lập chưa đủ thuyết phục.',
        en: 'B2 essays often stall on broad truisms like "Technology has pros and cons." At C1, readers expect a sharp, defensible thesis that specifies what you argue, under what scope, and why.',
      },
      vocab: [
        {
          en: 'contention',
          ipa: '/kənˈten.ʃən/',
          vi: 'luận điểm chính, nhận định được bảo vệ trong tranh luận',
          example: 'The central contention of this essay is that congestion pricing cuts emissions faster than transit subsidies alone.',
          exampleVi: 'Luận điểm trung tâm của bài luận này là thu phí kẹt xe giúp giảm khí thải nhanh hơn so với chỉ trợ giá giao thông công cộng.',
        },
        {
          en: 'scope',
          ipa: '/skoʊp/',
          vi: 'phạm vi phân tích, giới hạn của vấn đề',
          example: 'Narrowing the scope to mid-sized coastal cities makes the policy comparison far more rigorous.',
          exampleVi: 'Thu hẹp phạm vi vào các thành phố ven biển quy mô vừa giúp phép so sánh chính sách chặt chẽ hơn hẳn.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể đứng vững, thiếu cơ sở để bảo vệ trước phản biện',
          example: 'Once demographic shifts are factored in, the assumption of endless urban growth becomes untenable.',
          exampleVi: 'Khi tính đến biến động dân số, giả định về tăng trưởng đô thị vô hạn trở nên không thể đứng vững.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, có tầng bậc và tránh tuyệt đối hóa',
          example: 'A nuanced thesis acknowledges regulatory trade-offs rather than declaring an outright ban.',
          exampleVi: 'Một luận điểm tinh tế ghi nhận sự đánh đổi về mặt quản lý thay vì tuyên bố cấm đoán tuyệt đối.',
        },
      ],
      patterns: [
        {
          en: 'While total deregulation remains [untenable], a [nuanced] framework—narrowed in [scope] to high-risk sectors—supports the [contention] that targeted oversight fosters trust.',
          vi: 'Dù việc bãi bỏ hoàn toàn quy định là [không thể đứng vững], một khung quản lý [tinh tế]—giới hạn [phạm vi] ở các ngành rủi ro cao—củng cố [luận điểm] rằng giám sát có trọng tâm nuôi dưỡng niềm tin.',
          note: {
            vi: 'Mẫu câu luận điểm C1 kết hợp nhượng bộ ngắn + giới hạn phạm vi + khẳng định trọng tâm.',
            en: 'A classic C1 thesis formula: brief concession + scope limiter + core contention.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'contention /kənˈten.ʃən/ · untenable /ʌnˈten.ə.bəl/',
          ipa: '/kənˈten.ʃən · ʌnˈten.ə.bəl/',
          tip: {
            vi: 'Nhấn âm TEN trong cả "contention" và "untenable", đọc nhẹ âm schwa /ə/ ở các âm tiết không nhấn.',
            en: 'Stress TEN in both "contention" and "untenable," keeping unstressed vowels light.',
          },
          example: 'contention · scope · untenable · nuanced',
        },
      ],
      audioLines: [
        'A strong C1 essay never hides behind safe summaries like "there are two sides to every issue."',
        'Instead, your thesis states a clear contention and defines the exact scope you intend to defend.',
        'Calling a counter-position untenable works best when you narrow where it breaks down.',
        'Precision and nuanced qualification turn a generic opinion into an academic argument.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lại một luận điểm 1 câu về giáo dục đại học hoặc làm việc từ xa có chứa "contention" và "scope".',
          en: 'Listen to the 4 lines, then record a one-sentence thesis on higher education or remote work using "contention" and "scope".',
        },
      ],
      voicePromptEn: 'My central contention, within the scope of urban transit, is that unpriced road space is economically untenable.',
      voicePromptVi: 'Luận điểm trung tâm của tôi, trong phạm vi giao thông đô thị, là việc miễn phí hoàn toàn không gian đường bộ là điều không thể đứng vững về kinh tế.',
      nextDayTeaser: {
        vi: 'Ngày 2: Câu chủ đề (Topic Sentence) & Chỉ dẫn mạch lạc + Bài kiểm tra nghe C1!',
        en: 'Day 2: Anchoring body paragraphs with topic sentences & signposting—plus a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'topic-sentences-cohesive-signposting',
      title: {
        vi: 'Câu chủ đề (Topic Sentence) & Dẫn mạch lập luận chặt chẽ',
        en: 'Anchoring Paragraphs with Topic Sentences & Signposting',
      },
      subtitle: {
        vi: 'pivotal, premise, underpin, corroborate',
        en: 'Connect every paragraph directly back to your central claim',
      },
      goal: {
        vi: 'Nghe hiểu cách triển khai câu chủ đề gắn kết với chứng cứ và dùng từ vựng dẫn mạch học thuật chuẩn C1.',
        en: 'Recognize how strong topic sentences link evidence to the thesis using precise C1 academic verbs.',
      },
      intro: {
        vi: 'Nhiều bài viết bị rời rạc vì đoạn văn bắt đầu bằng một số liệu thô thay vì một câu chủ đề định hướng lập luận. Hôm nay bạn luyện tai nhận diện cách mở đoạn và nối chứng cứ mượt mà.',
        en: 'Essays lose coherence when paragraphs open with raw statistics instead of analytical claims. Today you train your ear for strong topic sentences and evidence signposting.',
      },
      vocab: [
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.t̬əl/',
          vi: 'mang tính then chốt, xoay chuyển cục diện lập luận',
          example: 'Early childhood nutrition plays a pivotal role in closing long-term educational gaps.',
          exampleVi: 'Dinh dưỡng đầu đời đóng vai trò then chốt trong việc thu hẹp khoảng cách giáo dục dài hạn.',
        },
        {
          en: 'premise',
          ipa: '/ˈprem.ɪs/',
          vi: 'tiền đề, giả định nền tảng làm điểm tựa cho suy luận',
          example: 'Each body paragraph should test a distinct premise rather than repeating the introduction.',
          exampleVi: 'Mỗi đoạn thân bài nên kiểm chứng một tiền đề riêng thay vì lặp lại phần mở bài.',
        },
        {
          en: 'underpin',
          ipa: '/ˌʌn.dɚˈpɪn/',
          vi: 'làm nền tảng, nâng đỡ từ bên dưới cho một lý thuyết hoặc chính sách',
          example: 'Longitudinal wage data underpin the claim that vocational apprenticeships boost stability.',
          exampleVi: 'Dữ liệu tiền lương theo thời gian làm nền tảng cho nhận định rằng học nghề giúp tăng tính ổn định.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố thêm bằng chứng độc lập, xác chứng chéo',
          example: 'Three independent municipal audits corroborate the link between tree canopy and lower heat stress.',
          exampleVi: 'Ba báo cáo kiểm toán đô thị độc lập xác chứng mối liên hệ giữa tán cây xanh và việc giảm căng thẳng nhiệt.',
        },
      ],
      patterns: [
        {
          en: 'A [pivotal] [premise] [underpins] this section: independent field studies [corroborate] the claim that transparent feedback accelerates mastery.',
          vi: 'Một [tiền đề] [then chốt] [làm nền tảng] cho phần này: các nghiên cứu thực địa độc lập [xác chứng] nhận định rằng phản hồi minh bạch đẩy nhanh quá trình làm chủ kỹ năng.',
        },
      ],
      pronunciation: [
        {
          sound: 'premise /ˈprem.ɪs/ · corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/ˈprem.ɪs · kəˈrɑː.bə.reɪt/',
          tip: {
            vi: 'Nhấn âm đầu PREM trong "premise" và âm 2 ROB trong "corroborate".',
            en: 'Stress PREM in "premise" and ROB in "corroborate".',
          },
          example: 'pivotal · premise · underpin · corroborate',
        },
      ],
      audioLines: [
        'A paragraph loses force when it opens with a loose fact instead of an analytical topic sentence.',
        'Start by stating the specific premise you want the reader to examine in that block.',
        'Then introduce empirical findings that underpin and corroborate that pivotal claim.',
        'Clear signposting lets readers trace your logic without pausing to guess your intent.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ đoạn mẫu, hoàn thành bài kiểm tra nghe 3 câu và thu âm lại một câu chủ đề mở đoạn có dùng "underpin" hoặc "corroborate".',
          en: 'Listen closely, complete the 3-item quiz, and record a paragraph topic sentence using "underpin" or "corroborate".',
        },
      ],
      voicePromptEn: 'A pivotal premise underpins this argument, and recent hospital records corroborate its real-world impact.',
      voicePromptVi: 'Một tiền đề then chốt làm nền tảng cho lập luận này, và hồ sơ bệnh viện gần đây xác chứng tác động thực tế của nó.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nghệ thuật nhượng bộ & Phản đề cân bằng (Concession & Rebuttal)!',
        en: 'Day 3: Conceding merit before delivering a surgical rebuttal!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ từng nhận định về cấu trúc đoạn văn học thuật và chọn đáp án đúng nhất.',
          en: 'Listen to each statement on paragraph structure and select the most accurate option.',
        },
        items: [
          {
            id: 'w387-d2-q1',
            audioText: 'A paragraph loses force when it opens with a loose fact instead of an analytical topic sentence.',
            question: {
              vi: 'Theo người nói, điều gì khiến một đoạn thân bài bị giảm sức nặng?',
              en: 'What weakens a body paragraph according to the speaker?',
            },
            options: [
              'Using formal academic vocabulary in the opening line',
              'Opening with an unframed fact instead of an analytical topic sentence',
              'Testing a distinct premise in each section',
              'Citing more than one empirical study',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Mở đoạn bằng một dữ kiện rời rạc thay vì câu chủ đề mang tính phân tích sẽ làm đoạn văn mất lực.',
              en: 'Starting with a loose fact rather than an analytical topic sentence weakens the paragraph.',
            },
          },
          {
            id: 'w387-d2-q2',
            audioText: 'Then introduce empirical findings that underpin and corroborate that pivotal claim.',
            question: {
              vi: 'Vai trò của "empirical findings" (dữ liệu thực nghiệm) trong đoạn này là gì?',
              en: 'What role do empirical findings play here?',
            },
            options: [
              'They replace the thesis statement completely',
              'They introduce unrelated anecdotes for variety',
              'They support and independently confirm the paragraph’s key claim',
              'They contradict the writer’s main premise',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Underpin" và "corroborate" cho thấy dữ liệu giúp nâng đỡ và xác chứng chéo cho luận điểm then chốt.',
              en: '"Underpin" and "corroborate" mean the findings support and confirm the pivotal claim.',
            },
          },
          {
            id: 'w387-d2-q3',
            audioText: 'Clear signposting lets readers trace your logic without pausing to guess your intent.',
            question: {
              vi: 'Lợi ích chính của "clear signposting" là gì?',
              en: 'What is the main benefit of clear signposting?',
            },
            options: [
              'It makes paragraphs much shorter than normal',
              'It allows readers to follow the line of reasoning effortlessly',
              'It hides weak evidence from critical examiners',
              'It removes the need for a conclusion',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chỉ dẫn mạch lạc giúp người đọc theo sát dòng lập luận mà không phải dừng lại đoán ý tác giả.',
              en: 'Clear signposting lets readers follow your logic smoothly without guessing.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'concession-and-balanced-rebuttal',
      title: {
        vi: 'Nhượng bộ khéo léo & Phản đề cân bằng (Concession & Rebuttal)',
        en: 'Conceding Merit Before Delivering a Rebuttal',
      },
      subtitle: {
        vi: 'concede, merit, mitigate, rebuttal',
        en: 'Strengthen credibility by engaging the strongest opposing view fairly',
      },
      goal: {
        vi: 'Biết cách thừa nhận phần hợp lý của phe đối lập rồi phản biện sắc sảo mà không bóp méo quan điểm của họ.',
        en: 'Acknowledge valid opposing points fairly before countering them with precision.',
      },
      intro: {
        vi: 'Lập luận một chiều rất dễ bị đánh giá là thiên vị (one-sided). Ở C1, cấu trúc "Nhượng bộ + Phản đề" (Granted / Admittedly... Yet...) chứng minh bạn đã cân nhắc thấu đáo phản biện mạnh nhất trước khi giữ vững lập trường.',
        en: 'One-sided essays read as naive. At C1, pairing genuine concession with a targeted rebuttal proves you have tested your thesis against the strongest objection.',
      },
      vocab: [
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'thừa nhận (một phần sự thật hoặc điểm hợp lý của phía đối lập)',
          example: 'Critics rightly concede that strict privacy laws increase initial compliance costs for small firms.',
          exampleVi: 'Các nhà phê bình thừa nhận chính xác rằng luật bảo mật nghiêm ngặt làm tăng chi phí tuân thủ ban đầu cho doanh nghiệp nhỏ.',
        },
        {
          en: 'merit',
          ipa: '/ˈmer.ɪt/',
          vi: 'giá trị hợp lý, điểm đáng ghi nhận trong một lập luận',
          example: 'While the deregulation argument holds some merit in emerging markets, it fails in natural monopolies.',
          exampleVi: 'Dù lập luận nới lỏng quy định có phần hợp lý ở thị trường mới nổi, nó thất bại trong các ngành độc quyền tự nhiên.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm nhẹ, làm dịu tác động tiêu cực hoặc rủi ro',
          example: 'Targeted tax credits can mitigate short-term transition expenses during green-energy upgrades.',
          exampleVi: 'Ưu đãi thuế có mục tiêu có thể giảm nhẹ chi phí chuyển đổi ngắn hạn khi nâng cấp năng lượng xanh.',
        },
        {
          en: 'rebuttal',
          ipa: '/rɪˈbʌt̬.əl/',
          vi: 'lời phản bác có căn cứ nhằm bác bỏ một phản đề',
          example: 'Her rebuttal dismantled the cost objection by comparing multi-year maintenance savings.',
          exampleVi: 'Lời phản bác của cô ấy đã hóa giải phản đối về chi phí bằng cách so sánh khoản tiết kiệm bảo trì nhiều năm.',
        },
      ],
      patterns: [
        {
          en: 'Admittedly, opponents raise a point of [merit] regarding upfront costs; [conceding] that friction, however, does not weaken the [rebuttal] that phased subsidies [mitigate] the burden.',
          vi: 'Phải thừa nhận rằng phe đối lập nêu ra một điểm có [giá trị] về chi phí ban đầu; tuy nhiên, việc [thừa nhận] lực cản đó không làm yếu đi [lời phản bác] rằng trợ cấp theo lộ trình sẽ [giảm nhẹ] gánh nặng.',
        },
      ],
      pronunciation: [
        {
          sound: 'concede /kənˈsiːd/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/kənˈsiːd · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Kéo nhẹ âm /iː/ ở "concede" và giữ âm /t/ vỗ nhẹ (flap t) trong "mitigate" và "rebuttal".',
            en: 'Hold the /iː/ in "concede" and keep a crisp US flap /t̬/ in "mitigate" and "rebuttal".',
          },
          example: 'concede · merit · mitigate · rebuttal',
        },
      ],
      audioLines: [
        'Dismissing an opposing view outright rarely convinces a skeptical academic reader.',
        'When you concede the genuine merit in a counterargument, your voice immediately gains authority.',
        'From there, pivot smoothly to a focused rebuttal showing how risks can be mitigated.',
        'Balance does not mean sitting on the fence; it means weighing evidence before deciding.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi nói một cặp câu Nhượng bộ + Phản bác về việc sử dụng AI trong lớp học.',
          en: 'Listen and record a two-part concession + rebuttal on using AI tools in university classrooms.',
        },
      ],
      voicePromptEn: 'While critics raise a point of merit about AI dependency, guided assessments can mitigate that risk without banning the tool.',
      voicePromptVi: 'Dù giới phê bình nêu ra điểm hợp lý về sự lệ thuộc AI, các bài đánh giá có định hướng có thể giảm nhẹ rủi ro đó mà không cần cấm công cụ.',
      nextDayTeaser: {
        vi: 'Ngày 4: Diễn đạt thận trọng học thuật (Academic Hedging) tránh khẳng định cực đoan!',
        en: 'Day 4: Hedging claims with academic caution so you never overstate evidence!',
      },
    },
    {
      dayNumber: 4,
      slug: 'hedging-claims-epistemic-caution',
      title: {
        vi: 'Rào đón học thuật (Hedging): Khẳng định vừa độ với chứng cứ',
        en: 'Hedging Claims with Academic Caution',
      },
      subtitle: {
        vi: 'tentative, plausible, warrant, overstate',
        en: 'Calibrate certainty so your conclusions never outrun your data',
      },
      goal: {
        vi: 'Sử dụng động từ, trạng từ và tính từ rào đón học thuật (hedging) để phân biệt điều chắc chắn với giả thuyết hợp lý.',
        en: 'Use hedging verbs, modals, and adjectives to distinguish proven findings from plausible interpretations.',
      },
      intro: {
        vi: 'Các từ tuyệt đối như "always", "proves beyond doubt", "everyone" thường khiến bài luận học thuật mất điểm vì phóng đại quá mức dữ liệu. Chuẩn C1 biết dùng "hedging" để giữ lập luận vừa sắc vừa đáng tin.',
        en: 'Sweeping absolutes like "always" or "proves conclusively" undermine scholarly credibility. C1 writers calibrate certainty through strategic hedging.',
      },
      vocab: [
        {
          en: 'tentative',
          ipa: '/ˈten.tə.tɪv/',
          vi: 'mang tính thăm dò, bước đầu (chưa khẳng định dứt khoát)',
          example: 'Because the sample covered only one semester, the authors offered tentative conclusions.',
          exampleVi: 'Vì mẫu khảo sát chỉ phủ một học kỳ, các tác giả chỉ đưa ra những kết luận bước đầu.',
        },
        {
          en: 'plausible',
          ipa: '/ˈplɔː.zə.bəl/',
          vi: 'hợp lý, đáng tin cậy về mặt logic (có thể giải thích được)',
          example: 'Sleep deprivation offers a plausible explanation for the dip in morning recall scores.',
          exampleVi: 'Thiếu ngủ là một lời giải thích hợp lý cho sự sụt giảm điểm ghi nhớ buổi sáng.',
        },
        {
          en: 'warrant',
          ipa: '/ˈwɔːr.ənt/',
          vi: 'đủ cơ sở để biện minh, cho phép hoặc đòi hỏi điều gì',
          example: 'Two anomalous trials do not warrant discarding an otherwise robust clinical protocol.',
          exampleVi: 'Hai ca thử nghiệm bất thường không đủ cơ sở để bác bỏ một phác đồ lâm sàng vốn vững chắc.',
        },
        {
          en: 'overstate',
          ipa: '/ˌoʊ.vɚˈsteɪt/',
          vi: 'thổi phồng, khẳng định quá mức so với thực tế chứng cứ',
          example: 'Commentators often overstate the speed at which automation displaces entire professions.',
          exampleVi: 'Giới bình luận thường thổi phồng tốc độ tự động hóa thay thế toàn bộ các ngành nghề.',
        },
      ],
      patterns: [
        {
          en: 'Although this correlation appears [plausible], the limited dataset only [warrants] a [tentative] reading—so we must not [overstate] causal links.',
          vi: 'Mặc dù mối tương quan này có vẻ [hợp lý], tập dữ liệu hạn chế chỉ [cho phép] một cách hiểu [bước đầu]—vì vậy ta không nên [thổi phồng] quan hệ nhân quả.',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɔː.zə.bəl/ · tentative /ˈten.tə.tɪv/',
          ipa: '/ˈplɔː.zə.bəl · ˈten.tə.tɪv/',
          tip: {
            vi: 'Âm /z/ rung nhẹ ở giữa "plausible" (plaw-zuh-bul), không đọc thành /s/.',
            en: 'Voice the middle /z/ in "plausible" (plaw-zuh-bul), not /s/.',
          },
          example: 'tentative · plausible · warrant · overstate',
        },
      ],
      audioLines: [
        'In academic writing, sounding cautious is a sign of intellectual discipline, not weakness.',
        'Rather than claiming one variable causes an outcome, examine whether it offers a plausible driver.',
        'Check whether your sample size truly warrants a broad generalization or only a tentative claim.',
        'Refusing to overstate your results makes readers trust the claims you do stand behind.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và hạ độ tuyệt đối của câu "Social media always ruins teenage focus" xuống mức học thuật C1 dùng "plausible" hoặc "overstate".',
          en: 'Listen and soften "Social media always ruins teenage focus" into a calibrated C1 claim using "plausible" or "overstate".',
        },
      ],
      voicePromptEn: 'While it is plausible that constant alerts fragment attention, sweeping claims overstate what short-term studies warrant.',
      voicePromptVi: 'Dù có cơ sở hợp lý khi cho rằng thông báo liên tục làm phân mảnh sự chú ý, những tuyên bố vơ đũa cả nắm đã thổi phồng điều mà nghiên cứu ngắn hạn cho phép kết luận.',
      nextDayTeaser: {
        vi: 'Ngày 5: Viết kết luận tổng hợp (Synthesis) mở rộng tầm nhìn thay vì chép lại mở bài!',
        en: 'Day 5: Writing conclusions that synthesize implications rather than repeating the intro!',
      },
    },
    {
      dayNumber: 5,
      slug: 'synthesis-conclusions-and-implications',
      title: {
        vi: 'Kết luận tổng hợp: Nâng tầm hệ quả thay vì lặp lại mở bài',
        en: 'Synthesizing Arguments & Highlighting Implications',
      },
      subtitle: {
        vi: 'culminate, implication, underscore, trajectory',
        en: 'Leave the reader with significance, not mechanical repetition',
      },
      goal: {
        vi: 'Kết nối các nhánh lập luận ở thân bài thành một tổng hợp có chiều sâu và nêu rõ hệ quả thực tiễn hoặc nghiên cứu.',
        en: 'Weave body-paragraph threads into a cohesive synthesis that highlights broader implications.',
      },
      intro: {
        vi: 'Lỗi phổ biến nhất ở đoạn kết là sao chép nguyên ý đoạn mở bài với từ khác. Một kết luận C1 phải cho thấy các luận điểm đã giao thoa thế nào và điều đó định hình xu hướng (trajectory) tương lai ra sao.',
        en: 'The weakest endings merely rephrase the introduction. A C1 conclusion shows how your arguments converge and why that trajectory matters going forward.',
      },
      vocab: [
        {
          en: 'culminate',
          ipa: '/ˈkʌl.mə.neɪt/',
          vi: 'lên đến đỉnh điểm, hội tụ thành kết quả cuối cùng',
          example: 'Decades of underinvestment in rail maintenance eventually culminate in chronic service delays.',
          exampleVi: 'Nhiều thập kỷ đầu tư thiếu hụt cho bảo trì đường sắt cuối cùng hội tụ thành tình trạng trễ chuyến kinh niên.',
        },
        {
          en: 'implication',
          ipa: '/ˌɪm.pləˈkeɪ.ʃən/',
          vi: 'hệ quả, hàm ý sâu xa đối với chính sách hoặc thực tiễn',
          example: 'These findings carry immediate implications for how municipalities zone affordable housing.',
          exampleVi: 'Những phát hiện này mang lại hàm ý tức thì cho cách các đô thị quy hoạch nhà ở giá hợp lý.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh tầm quan trọng, làm nổi bật rõ nét',
          example: 'The regional energy crunch underscores the urgency of diversifying grid storage.',
          exampleVi: 'Cuộc khủng hoảng năng lượng khu vực nhấn mạnh tính cấp bách của việc đa dạng hóa lưu trữ lưới điện.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển, xu hướng vận động theo thời gian',
          example: 'Without retraining programs, automation could widen the wage trajectory between urban and rural workers.',
          exampleVi: 'Nếu thiếu chương trình đào tạo lại, tự động hóa có thể nới rộng quỹ đạo chênh lệch lương giữa lao động thành thị và nông thôn.',
        },
      ],
      patterns: [
        {
          en: 'Taken together, these arguments [underscore] a broader [implication]: policy choices made today will set the long-term [trajectory] for equitable growth.',
          vi: 'Đặt cạnh nhau, các lập luận này [làm nổi bật] một [hệ quả] rộng lớn hơn: những lựa chọn chính sách hôm nay sẽ định hình [quỹ đạo] dài hạn cho tăng trưởng công bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · underscore /ˌʌn.dɚˈskɔːr/',
          ipa: '/trəˈdʒek.tɚ.i · ˌʌn.dɚˈskɔːr/',
          tip: {
            vi: 'Nhấn âm JEK trong "trajectory" và âm cuối SKOR trong động từ "underscore".',
            en: 'Stress JEK in "trajectory" and SKOR in the verb "underscore".',
          },
          example: 'culminate · implication · underscore · trajectory',
        },
      ],
      audioLines: [
        'When your final paragraph simply echoes your opening lines, the essay ends on a flat note.',
        'Instead, show how your evidence and counterarguments culminate in a sharper understanding.',
        'Underscore one concrete implication for educators, regulators, or industry leaders.',
        'Pointing to the wider trajectory leaves readers thinking long after the last period.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một câu kết luận 20 giây cho chủ đề quy hoạch giao thông xanh, dùng ít nhất 2 từ vựng hôm nay.',
          en: 'Listen and record a 20-second concluding synthesis on green urban transit using at least two of today’s words.',
        },
      ],
      voicePromptEn: 'Taken together, these trends underscore a clear implication: early grid investments will shape our climate trajectory for decades.',
      voicePromptVi: 'Tổng hợp lại, những xu hướng này nhấn mạnh một hệ quả rõ ràng: đầu tư sớm vào lưới điện sẽ định hình quỹ đạo khí hậu của chúng ta trong nhiều thập kỷ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Nâng cấp luận điểm yếu & phản bác sắc bén!',
        en: 'Day 6: 8-second Speed Drill — upgrading weak claims into C1 arguments!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week387-thesis-counter-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Tinh chỉnh luận điểm & Phản đề',
        en: 'Speed Drill: Sharpening Theses & Rebuttals',
      },
      subtitle: {
        vi: 'substantiate, reductive, dichotomy, refute',
        en: 'Transform vague or lopsided claims into C1 prose in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh trong 8 giây để sửa các câu luận điểm mơ hồ, nhị nguyên hoặc thiếu chứng cứ sang văn phong C1.',
        en: 'Rapidly upgrade vague, reductive, or unhedged statements into balanced C1 arguments within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 387! Khi gặp một lập luận đơn giản hóa quá mức (reductive) hoặc chia đôi cực đoan (dichotomy), bạn chỉ có 8 giây để nâng cấp ngay bằng cấu trúc luận điểm và phản đề C1.',
        en: 'Time for Week 387 Speed Drill! Spot reductive claims and false dichotomies fast, and recast them with C1 precision in 8 seconds.',
      },
      vocab: [
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh bằng dữ kiện cụ thể, củng cố cho vững chắc',
          example: 'You must substantiate broad economic claims with peer-reviewed empirical figures.',
          exampleVi: 'Bạn phải chứng minh các nhận định kinh tế rộng bằng số liệu thực nghiệm được bình duyệt.',
        },
        {
          en: 'reductive',
          ipa: '/rɪˈdʌk.tɪv/',
          vi: 'quy giản quá mức, làm mất đi tính phức tạp thật của vấn đề',
          example: 'Blaming housing shortages solely on interest rates is an overly reductive diagnosis.',
          exampleVi: 'Đổ lỗi tình trạng thiếu nhà ở hoàn toàn cho lãi suất là một chẩn đoán quá quy giản.',
        },
        {
          en: 'dichotomy',
          ipa: '/daɪˈkɑː.t̬ə.mi/',
          vi: 'sự phân đôi cực đoan (chỉ chọn A hoặc B mà bỏ qua vùng trung gian)',
          example: 'Framing growth and environmental protection as a strict dichotomy ignores clean-tech innovation.',
          exampleVi: 'Đặt tăng trưởng và bảo vệ môi trường như một thế lưỡng phân cứng nhắc đã bỏ qua đổi mới công nghệ sạch.',
        },
        {
          en: 'refute',
          ipa: '/rɪˈfjuːt/',
          vi: 'bác bỏ hoàn toàn bằng lập luận hoặc bằng chứng chặt chẽ',
          example: 'Long-term literacy data refute the claim that digital reading automatically lowers comprehension.',
          exampleVi: 'Dữ liệu đọc hiểu dài hạn bác bỏ nhận định rằng đọc trên màn hình mặc định làm giảm khả năng hiểu.',
        },
      ],
      patterns: [
        {
          en: 'Rather than accepting a [reductive] [dichotomy], we should [substantiate] a balanced middle ground and [refute] extreme claims with evidence.',
          vi: 'Thay vì chấp nhận một thế [lưỡng phân] [quy giản], ta nên [chứng minh] điểm cân bằng và [bác bỏ] các tuyên bố cực đoan bằng bằng chứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'dichotomy /daɪˈkɑː.t̬ə.mi/ · substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/daɪˈkɑː.t̬ə.mi · səbˈstæn.ʃi.eɪt/',
          tip: {
            vi: 'Chữ "ch" trong "dichotomy" đọc là /k/ (dai-KOT-uh-mee), nhấn âm 2 KOT.',
            en: 'Pronounce "ch" as /k/ in "dichotomy" (die-KOT-uh-mee), stressing KOT.',
          },
          example: 'substantiate · reductive · dichotomy · refute',
        },
      ],
      audioLines: [
        'Weak essays often rely on a false dichotomy, forcing complex debates into "all good" or "all bad."',
        'Before defending a claim, ask how you will substantiate it beyond personal intuition.',
        'If a counterargument sounds reductive, refute the missing link rather than attacking the author.',
        'Let’s put these skills under clock pressure with three 8-second prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây/câu, dùng đúng từ khóa C1 gợi ý.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each using the target C1 vocabulary.',
        },
      ],
      voicePromptEn: 'Data substantiate a balanced approach and refute the reductive dichotomy between privacy and innovation.',
      voicePromptVi: 'Dữ liệu chứng minh cho hướng tiếp cận cân bằng và bác bỏ thế lưỡng phân quy giản giữa quyền riêng tư và đổi mới.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai buổi bảo vệ dàn ý luận văn C1 cùng Tiến sĩ Evans!',
        en: 'Day 7: Role-play defending an academic essay outline with Dr. Evans!',
      },
      speedDrill: [
        {
          id: 'w387-sd1',
          promptEn: 'A student writes: "Remote work is either 100% productive or completely chaotic." Critique and sharpen it.',
          promptVi: 'Một sinh viên viết: "Làm việc từ xa hoặc hiệu quả 100% hoặc hỗn loạn hoàn toàn." Hãy phê bình và làm sắc câu này.',
          sampleAnswerEn: 'That is a reductive dichotomy; a nuanced thesis depends on scope, such as role autonomy and clear team norms.',
          sampleAnswerVi: 'Đó là một thế lưỡng phân quy giản; một luận điểm tinh tế phụ thuộc vào phạm vi như tính tự chủ công việc và quy chuẩn nhóm rõ ràng.',
          targetSeconds: 8,
        },
        {
          id: 'w387-sd2',
          promptEn: 'Someone writes: "This single survey proves that exams should be abolished forever." Apply academic hedging.',
          promptVi: 'Có người viết: "Khảo sát duy nhất này chứng minh phải xóa bỏ kỳ thi mãi mãi." Hãy thêm rào đón học thuật.',
          sampleAnswerEn: 'One survey offers tentative insight, yet it does not warrant abolishing exams outright—let us not overstate the findings.',
          sampleAnswerVi: 'Một khảo sát mang lại góc nhìn bước đầu, nhưng chưa đủ cơ sở để xóa bỏ hoàn toàn kỳ thi—đừng thổi phồng kết quả.',
          targetSeconds: 8,
        },
        {
          id: 'w387-sd3',
          promptEn: 'A peer skips counterarguments entirely to save space. Explain in one line why concession is essential.',
          promptVi: 'Một bạn bỏ hẳn đoạn phản đề để tiết kiệm chữ. Giải thích ngắn gọn vì sao cần có nhượng bộ.',
          sampleAnswerEn: 'Conceding merit in an opposing view before delivering a sharp rebuttal proves your central contention can withstand scrutiny.',
          sampleAnswerVi: 'Thừa nhận điểm hợp lý của phe đối lập trước khi phản bác sắc bén chứng minh luận điểm trung tâm của bạn đứng vững trước phản biện.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week387-essay-seminar-roleplay',
      title: {
        vi: 'Nhập vai: Bảo vệ dàn ý bài luận C1 trong hội thảo học thuật',
        en: 'Role-Play: Defending a C1 Essay Outline in Seminar',
      },
      subtitle: {
        vi: 'cogent, rigorous, counterbalance, dispel',
        en: '6-turn academic supervision dialogue with Dr. Evans',
      },
      goal: {
        vi: 'Vận dụng trọn bộ kỹ năng Tuần 387 (thesis, scope, concession, hedging, implications) trong trao đổi học thuật trực tiếp.',
        en: 'Defend your essay thesis, scope, counterargument, and synthesis fluently with an academic advisor.',
      },
      intro: {
        vi: 'Bạn đang ngồi trao đổi trực tiếp 1-1 với Tiến sĩ Evans về dàn ý bài luận C1 chủ đề "Thuế carbon biên giới và công bằng thương mại". Hãy bảo vệ luận điểm thật sắc nét và cân bằng!',
        en: 'You are meeting Dr. Evans in an academic seminar to review your C1 essay outline on carbon border tariffs. Defend your thesis with nuance and rigor!',
      },
      vocab: [
        {
          en: 'cogent',
          ipa: '/ˈkoʊ.dʒənt/',
          vi: 'rõ ràng, chặt chẽ và có sức thuyết phục logic cao',
          example: 'Dr. Evans praised the essay for offering a cogent link between trade rules and climate targets.',
          exampleVi: 'Tiến sĩ Evans khen bài luận vì tạo được liên kết chặt chẽ, thuyết phục giữa luật thương mại và mục tiêu khí hậu.',
        },
        {
          en: 'rigorous',
          ipa: '/ˈrɪɡ.ɚ.əs/',
          vi: 'chặt chẽ, kỹ lưỡng theo tiêu chuẩn học thuật cao',
          example: 'Rigorous methodology ensures that outlier cases do not skew the overall conclusion.',
          exampleVi: 'Phương pháp luận chặt chẽ đảm bảo các trường hợp ngoại lệ không làm lệch kết luận chung.',
        },
        {
          en: 'counterbalance',
          ipa: '/ˌkaʊn.t̬ɚˈbæl.əns/',
          vi: 'cân bằng lại, đối trọng để giảm lệch lạc',
          example: 'Reinvesting tariff revenue into clean-tech grants helps counterbalance short-term export shocks.',
          exampleVi: 'Tái đầu tư nguồn thu thuế vào trợ cấp công nghệ sạch giúp cân bằng lại các cú sốc xuất khẩu ngắn hạn.',
        },
        {
          en: 'dispel',
          ipa: '/dɪˈspel/',
          vi: 'xua tan, giải tỏa nghi ngờ hoặc hiểu lầm',
          example: 'Transparent pricing formulas help dispel fears of hidden protectionism.',
          exampleVi: 'Công thức định giá minh bạch giúp xua tan nỗi lo về chủ nghĩa bảo hộ trá hình.',
        },
      ],
      patterns: [
        {
          en: 'To keep the argument [cogent] and [rigorous], I [concede] the export friction while proposing transition grants to [counterbalance] it.',
          vi: 'Để giữ lập luận [thuyết phục] và [chặt chẽ], tôi [thừa nhận] lực cản xuất khẩu đồng thời đề xuất trợ cấp chuyển đổi để [cân bằng lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'cogent /ˈkoʊ.dʒənt/ · rigorous /ˈrɪɡ.ɚ.əs/',
          ipa: '/ˈkoʊ.dʒənt · ˈrɪɡ.ɚ.əs/',
          tip: {
            vi: 'Đọc âm /dʒ/ mềm trong "cogent" (KOH-juhnt) và không thêm âm thừa giữa "rig-er-ous".',
            en: 'Use a clean /dʒ/ in "cogent" (KOH-juhnt) and keep "rigorous" to three crisp syllables.',
          },
          example: 'cogent · rigorous · counterbalance · dispel',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Evans',
          text: 'Your draft introduction covers carbon tariffs broadly, yet the central contention still feels slightly diffuse.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Good catch—I am narrowing the scope to heavy manufacturing so the thesis makes a cogent, testable claim.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Evans',
          text: 'That helps. How will you address critics who warn that tariffs penalize developing exporters?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I will concede that compliance friction holds real merit, then offer a rebuttal showing how revenue recycling can mitigate it.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Evans',
          text: 'Solid balance. Just watch paragraph three so you do not overstate what early pilot data warrant.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Definitely—I will add tentative hedging there and close by underscoring the long-term policy trajectory.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại bảo vệ dàn ý cùng Tiến sĩ Evans và tự ghi âm bản tóm tắt luận điểm dài 1 phút.',
          en: 'Complete all 6 seminar turns with Dr. Evans and record a 1-minute spoken summary of your essay plan.',
        },
      ],
      voicePromptEn: 'Narrowing my scope yields a cogent thesis, while conceding export friction lets a rigorous rebuttal dispel protectionist fears.',
      voicePromptVi: 'Thu hẹp phạm vi mang lại luận điểm chặt chẽ, trong khi thừa nhận lực cản xuất khẩu giúp lời phản bác nghiêm túc xua tan nỗi lo bảo hộ.',
      nextDayTeaser: {
        vi: 'Tuần 388: Viết báo cáo phân tích & Đề xuất hành động (Executive Policy Briefs)!',
        en: 'Week 388: Analytical Reports & Executive Policy Briefs!',
      },
      rolePlay: {
        scenario: {
          vi: 'Trao đổi 1-1 với Tiến sĩ Evans để hoàn thiện luận điểm, phạm vi và phản đề cho bài luận C1.',
          en: 'One-on-one academic seminar with Dr. Evans to refine your C1 essay thesis, scope, and counterargument.',
        },
        partnerName: 'Dr. Evans',
        learnerRole: 'Nghiên cứu sinh / Học viên C1 (Essay Author)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for sending your outline on carbon border tariffs. Right now, the opening claim tries to cover every sector at once.',
            vi: 'Cảm ơn bạn đã gửi dàn ý về thuế carbon biên giới. Hiện tại, nhận định mở đầu đang cố bao trùm mọi ngành cùng lúc.',
          },
          {
            speaker: 'learner',
            en: 'True—I am narrowing the scope to steel and cement so my central contention becomes sharper and more cogent.',
            vi: 'Đúng vậy—tôi đang thu hẹp phạm vi vào ngành thép và xi măng để luận điểm trung tâm sắc nét và thuyết phục hơn.',
            hint: {
              vi: 'Dùng "scope", "central contention" và "cogent".',
              en: 'Use "scope", "central contention", and "cogent".',
            },
          },
          {
            speaker: 'partner',
            en: 'Much better. Still, economists argue these tariffs hurt emerging exporters—how do you avoid sounding one-sided?',
            vi: 'Khá hơn nhiều rồi. Nhưng các nhà kinh tế cho rằng thuế này gây bất lợi cho nước xuất khẩu mới nổi—bạn tránh vẻ phiến diện thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I will concede that compliance costs hold real merit, then rebut by proposing green transition grants to counterbalance that burden.',
            vi: 'Tôi sẽ thừa nhận chi phí tuân thủ có cơ sở hợp lý, rồi phản bác bằng đề xuất trợ cấp chuyển đổi xanh để cân bằng lại gánh nặng đó.',
            hint: {
              vi: 'Dùng "concede", "merit" và "counterbalance".',
              en: 'Use "concede", "merit", and "counterbalance".',
            },
          },
          {
            speaker: 'partner',
            en: 'Rigorous framing. What about the pilot results from 2024—are you hedging your interpretation carefully?',
            vi: 'Khung lập luận chặt chẽ đấy. Còn số liệu thí điểm năm 2024—bạn có rào đón cách diễn giải cẩn thận không?',
          },
          {
            speaker: 'learner',
            en: 'Yes, I am keeping those claims tentative so I do not overstate what limited data warrant, and closing on the wider climate trajectory.',
            vi: 'Có ạ, tôi giữ các nhận định đó ở mức bước đầu để không thổi phồng điều dữ liệu hạn chế cho phép, và kết bài bằng quỹ đạo khí hậu rộng hơn.',
            hint: {
              vi: 'Dùng "tentative", "overstate", "warrant" và "trajectory".',
              en: 'Use "tentative", "overstate", "warrant", and "trajectory".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_388 = buildWeekLessons({
  weekNumber: 388,
  level: 'Level B2→C1',
  weekTitleVi: 'Viết báo cáo phân tích & Đề xuất hành động (Policy Brief)',
  weekTitleEn: 'Analytical Reports & Executive Policy Briefs',
  days: [
    {
      dayNumber: 1,
      slug: 'executive-summary-front-loading-bottom-line',
      title: {
        vi: 'Tóm tắt điều hành (Executive Summary): Đưa kết luận lên đầu',
        en: 'Front-Loading Decisions in Executive Summaries',
      },
      subtitle: {
        vi: 'distill, actionable, salient, mandate',
        en: 'Give busy decision-makers the verdict in the first 60 seconds',
      },
      goal: {
        vi: 'Chuyển từ lối kể chuyện dài dòng sang cấu trúc kim tự tháp ngược: kết luận trọng tâm trước, dữ liệu hỗ trợ sau.',
        en: 'Structure executive summaries bottom-line first so leaders grasp key findings and actions immediately.',
      },
      intro: {
        vi: 'Khác với bài luận học thuật giữ kết luận đến cuối, báo cáo phân tích và Policy Brief buộc phải "front-load" — đưa phát hiện cốt lõi và khuyến nghị hành động ngay đầu trang để lãnh đạo ra quyết định nhanh.',
        en: 'Unlike suspenseful essays, executive reports and policy briefs must front-load the core takeaway and recommended action on page one.',
      },
      vocab: [
        {
          en: 'distill',
          ipa: '/dɪˈstɪl/',
          vi: 'chắt lọc, cô đọng khối dữ liệu phức tạp thành vài ý cốt lõi',
          example: 'An effective executive summary distills forty pages of field research into three clear priorities.',
          exampleVi: 'Một bản tóm tắt điều hành hiệu quả chắt lọc bốn mươi trang nghiên cứu thực địa thành ba ưu tiên rõ ràng.',
        },
        {
          en: 'actionable',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          vi: 'có thể triển khai thành hành động cụ thể ngay',
          example: 'Decision-makers ignore vague warnings and look for actionable options with clear owners.',
          exampleVi: 'Người ra quyết định thường bỏ qua cảnh báo mơ hồ và tìm kiếm phương án khả thi có đầu mối phụ trách rõ ràng.',
        },
        {
          en: 'salient',
          ipa: '/ˈseɪ.li.ənt/',
          vi: 'nổi bật nhất, trọng yếu nhất cần chú ý ngay',
          example: 'Highlight only the most salient risks rather than burying readers in peripheral metrics.',
          exampleVi: 'Chỉ làm nổi bật những rủi ro trọng yếu nhất thay vì vùi người đọc trong các chỉ số thứ yếu.',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'thẩm quyền chỉ đạo, nhiệm vụ chính thức được giao',
          example: 'Ensure every proposed reform falls squarely within the municipal agency’s legal mandate.',
          exampleVi: 'Đảm bảo mọi cải cách đề xuất nằm gọn trong thẩm quyền pháp lý của cơ quan đô thị.',
        },
      ],
      patterns: [
        {
          en: 'To [distill] the [salient] findings within our current [mandate], this brief front-loads three [actionable] priorities for Q3.',
          vi: 'Để [chắt lọc] các phát hiện [trọng yếu] trong [thẩm quyền] hiện tại, bản tóm tắt này đưa ba ưu tiên [có thể hành động] lên đầu cho quý 3.',
        },
      ],
      pronunciation: [
        {
          sound: 'salient /ˈseɪ.li.ənt/ · distill /dɪˈstɪl/',
          ipa: '/ˈseɪ.li.ənt · dɪˈstɪl/',
          tip: {
            vi: 'Đọc "salient" là SAY-lee-uhnt (3 âm tiết, nhấn SAY), và nhấn âm 2 STILL trong "distill".',
            en: 'Pronounce "salient" as SAY-lee-unt (3 syllables), and stress STILL in "distill".',
          },
          example: 'distill · actionable · salient · mandate',
        },
      ],
      audioLines: [
        'Senior executives rarely have twenty minutes to hunt for your recommendation on page twelve.',
        'A strong policy brief distills complex evidence into a crisp bottom line right at the top.',
        'Select only the salient drivers that justify why action cannot wait until next year.',
        'Pair each insight with an actionable step aligned to the team’s real mandate.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một đoạn mở đầu Executive Summary dài 20 giây cho vấn đề kẹt xe giờ cao điểm.',
          en: 'Listen and record a 20-second front-loaded executive opening proposing a rush-hour traffic solution.',
        },
      ],
      voicePromptEn: 'To distill our salient findings, transit delays cost the city heavily, making bus-lane enforcement an actionable priority within our mandate.',
      voicePromptVi: 'Chắt lọc các phát hiện trọng yếu, tình trạng chậm xe buýt gây thiệt hại lớn cho thành phố, khiến việc siết làn xe buýt thành ưu tiên hành động ngay trong thẩm quyền của ta.',
      nextDayTeaser: {
        vi: 'Ngày 2: Chẩn đoán nguyên nhân gốc rễ & Nút thắt hệ thống + Bài kiểm tra nghe!',
        en: 'Day 2: Diagnosing systemic root causes & bottlenecks—plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'diagnosing-root-causes-systemic-bottlenecks',
      title: {
        vi: 'Phân tích nguyên nhân gốc rễ & Nút thắt hệ thống',
        en: 'Diagnosing Root Causes & Systemic Bottlenecks',
      },
      subtitle: {
        vi: 'systemic, exacerbate, precipitate, bottleneck',
        en: 'Separate surface symptoms from structural breakdowns in reports',
      },
      goal: {
        vi: 'Nghe hiểu và mô tả chính xác chuỗi nhân quả trong báo cáo: nguyên nhân gốc rễ, yếu tố làm trầm trọng thêm và nút thắt quy trình.',
        en: 'Analyze multi-factor causal chains in reports, separating root causes from aggravating triggers.',
      },
      intro: {
        vi: 'Báo cáo yếu thường chỉ liệt kê triệu chứng ("khách hàng phàn nàn nhiều"). Báo cáo C1 chỉ ra vấn đề mang tính hệ thống (systemic), phân biệt điều gì châm ngòi (precipitate) và điều gì làm trầm trọng thêm (exacerbate) nút thắt.',
        en: 'Weak reports merely list symptoms. C1 analytical writing distinguishes systemic root causes from triggers that precipitate crises or bottlenecks that exacerbate delays.',
      },
      vocab: [
        {
          en: 'systemic',
          ipa: '/sɪˈstem.ɪk/',
          vi: 'mang tính hệ thống, ăn sâu vào toàn bộ cấu trúc vận hành',
          example: 'Recurring permit backlogs reflect a systemic staffing mismatch rather than isolated staff error.',
          exampleVi: 'Tình trạng tồn đọng giấy phép lặp đi lặp lại phản ánh sự lệch pha mang tính hệ thống về nhân sự chứ không phải lỗi cá nhân đơn lẻ.',
        },
        {
          en: 'exacerbate',
          ipa: '/ɪɡˈzæs.ɚ.beɪt/',
          vi: 'làm trầm trọng thêm một vấn đề vốn đã tồn tại',
          example: 'Manual data re-entry exacerbates approval delays whenever seasonal applications surge.',
          exampleVi: 'Việc nhập lại dữ liệu thủ công làm trầm trọng thêm sự chậm trễ phê duyệt mỗi khi hồ sơ theo mùa tăng vọt.',
        },
        {
          en: 'precipitate',
          ipa: '/prɪˈsɪp.ə.teɪt/',
          vi: 'châm ngòi, đẩy nhanh dẫn tới một sự cố hoặc khủng hoảng đột ngột',
          example: 'A sudden port closure can precipitate region-wide component shortages within days.',
          exampleVi: 'Một đợt đóng cảng đột ngột có thể châm ngòi cho tình trạng thiếu linh kiện toàn khu vực chỉ trong vài ngày.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai làm tắc nghẽn dòng công việc hoặc cung ứng',
          example: 'Single-signatory legal review emerged as the primary bottleneck delaying vendor onboarding.',
          exampleVi: 'Khâu rà soát pháp lý chỉ có một người ký duyệt nổi lên thành nút thắt chính làm chậm việc tiếp nhận nhà cung cấp.',
        },
      ],
      patterns: [
        {
          en: 'Although a sudden demand spike [precipitated] the backlog, a [systemic] inspection [bottleneck]—[exacerbated] by manual handoffs—caused the prolonged stall.',
          vi: 'Dù đợt tăng cầu đột ngột đã [châm ngòi] cho sự tồn đọng, một [nút thắt] kiểm định [mang tính hệ thống]—bị [làm trầm trọng thêm] bởi bàn giao thủ công—mới là nguyên nhân gây đình trệ kéo dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'exacerbate /ɪɡˈzæs.ɚ.beɪt/ · precipitate /prɪˈsɪp.ə.teɪt/',
          ipa: '/ɪɡˈzæs.ɚ.beɪt · prɪˈsɪp.ə.teɪt/',
          tip: {
            vi: 'Nhấn âm ZAS trong "exacerbate" (ig-ZAS-ur-bayt) và SIP trong "precipitate".',
            en: 'Stress ZAS in "exacerbate" (ig-ZAS-ur-bayt) and SIP in "precipitate".',
          },
          example: 'systemic · exacerbate · precipitate · bottleneck',
        },
      ],
      audioLines: [
        'Diagnostic reports fall flat when they treat symptoms as root causes.',
        'Notice how a sudden supplier outage may precipitate an immediate disruption.',
        'Yet the deeper culprit is often a systemic bottleneck hidden inside legacy approval rules.',
        'Unclear accountability then exacerbates the backlog long after supply stabilizes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio phân tích nguyên nhân gốc, trả lời 3 câu trắc nghiệm và đặt 1 câu về nút thắt công việc bằng "exacerbate".',
          en: 'Listen to the diagnostic clip, finish the 3-item quiz, and record one sentence on a workplace bottleneck using "exacerbate".',
        },
      ],
      voicePromptEn: 'Fragmented software does not precipitate every outage, yet it exacerbates systemic bottlenecks across regional clinics.',
      voicePromptVi: 'Phần mềm rời rạc không châm ngòi cho mọi sự cố, nhưng nó làm trầm trọng thêm các nút thắt hệ thống tại các phòng khám khu vực.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bình luận số liệu báo cáo: Xu hướng, độ lệch và cảnh báo dữ liệu!',
        en: 'Day 3: Interpreting trends, discrepancies, and data caveats cleanly!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phân tích nguyên nhân – hệ quả trong báo cáo và chọn đáp án đúng.',
          en: 'Listen carefully to the causal analysis statements and pick the best answer.',
        },
        items: [
          {
            id: 'w388-d2-q1',
            audioText: 'Notice how a sudden supplier outage may precipitate an immediate disruption.',
            question: {
              vi: 'Động từ "precipitate" trong câu này diễn đạt điều gì?',
              en: 'What does "precipitate" convey in this statement?',
            },
            options: [
              'To permanently solve a staffing issue',
              'To trigger or bring on a sudden disruption',
              'To measure customer satisfaction monthly',
              'To delay a meeting until next quarter',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Precipitate" mang nghĩa kích hoạt hoặc đẩy nhanh dẫn tới sự gián đoạn tức thì.',
              en: '"Precipitate" means to trigger or hasten an immediate disruption.',
            },
          },
          {
            id: 'w388-d2-q2',
            audioText: 'Yet the deeper culprit is often a systemic bottleneck hidden inside legacy approval rules.',
            question: {
              vi: 'Theo người nói, nguyên nhân sâu xa hơn thường nằm ở đâu?',
              en: 'Where does the deeper problem usually reside according to the speaker?',
            },
            options: [
              'In a systemic bottleneck built into outdated approval rules',
              'In unusually rainy weather during Q4',
              'In excessive marketing budgets',
              'In a single junior employee’s mistake',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thủ phạm sâu xa thường là nút thắt mang tính hệ thống ẩn trong các quy tắc phê duyệt cũ.',
              en: 'The deeper culprit is a systemic bottleneck embedded in legacy approval rules.',
            },
          },
          {
            id: 'w388-d2-q3',
            audioText: 'Unclear accountability then exacerbates the backlog long after supply stabilizes.',
            question: {
              vi: 'Điều gì xảy ra khi trách nhiệm không rõ ràng ("unclear accountability")?',
              en: 'What happens when accountability remains unclear?',
            },
            options: [
              'The backlog clears automatically once supply returns',
              'It worsens and prolongs the backlog even after supply recovers',
              'Suppliers immediately lower their prices',
              'Legacy approval rules disappear on their own',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Trách nhiệm mập mờ làm trầm trọng thêm ("exacerbates") tình trạng tồn đọng ngay cả khi nguồn cung đã ổn định.',
              en: 'Unclear accountability worsens the backlog long after supply stabilizes.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'interpreting-metrics-discrepancies-caveats',
      title: {
        vi: 'Diễn giải số liệu báo cáo: Xu hướng, Sai lệch & Ngữ cảnh chuẩn',
        en: 'Interpreting Metrics, Discrepancies & Data Caveats',
      },
      subtitle: {
        vi: 'discrepancy, plateau, skew, benchmark',
        en: 'Turn raw numbers into trustworthy executive insight without distortion',
      },
      goal: {
        vi: 'Bình luận biểu đồ và số liệu báo cáo bằng động từ, danh từ chỉ độ lệch (skew, discrepancy), điểm chững (plateau) và mốc đối chiếu (benchmark).',
        en: 'Describe quantitative trends, outliers, plateaus, and benchmarks accurately in analytical prose.',
      },
      intro: {
        vi: 'Số liệu thô không tự biết nói. Nhiệm vụ của người viết báo cáo C1 là giải thích vì sao con số đi ngang (plateau), cảnh báo nếu giá trị ngoại lai làm méo trung bình (skew), và đối chiếu với chuẩn ngành (benchmark).',
        en: 'Raw figures never speak for themselves. C1 analysts explain why growth hits a plateau, flag outliers that skew averages, and anchor results against a benchmark.',
      },
      vocab: [
        {
          en: 'discrepancy',
          ipa: '/dɪˈskrep.ən.si/',
          vi: 'sự chênh lệch, bất nhất giữa hai nguồn số liệu hoặc kỳ vọng và thực tế',
          example: 'Auditors flagged a twelve-percent discrepancy between warehouse logs and regional sales invoices.',
          exampleVi: 'Kiểm toán viên đã đánh dấu mức chênh lệch mười hai phần trăm giữa sổ kho và hóa đơn bán hàng khu vực.',
        },
        {
          en: 'plateau',
          ipa: '/plæˈtoʊ/',
          vi: 'giai đoạn chững lại, đi ngang sau một thời kỳ tăng trưởng (danh từ & động từ)',
          example: 'Subscription sign-ups surged in spring before reaching a plateau throughout late summer.',
          exampleVi: 'Lượt đăng ký thuê bao tăng vọt vào mùa xuân trước khi đi vào giai đoạn chững lại suốt cuối hè.',
        },
        {
          en: 'skew',
          ipa: '/skjuː/',
          vi: 'làm lệch, bóp méo bức tranh thống kê chung',
          example: 'Two enterprise renewals skewed the average contract size sharply upward in October.',
          exampleVi: 'Hai hợp đồng gia hạn cỡ lớn đã làm lệch hẳn quy mô hợp đồng trung bình tăng vọt trong tháng Mười.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'mốc chuẩn đối chiếu để đánh giá hiệu suất',
          example: 'Even after optimization, clinic wait times still lag behind the national benchmark by nine minutes.',
          exampleVi: 'Ngay cả sau khi tối ưu, thời gian chờ khám vẫn chậm hơn mốc chuẩn quốc gia chín phút.',
        },
      ],
      patterns: [
        {
          en: 'While total volume hit a [plateau], two mega-accounts [skewed] the mean—a [discrepancy] that vanishes once measured against the median [benchmark].',
          vi: 'Trong khi tổng sản lượng chạm ngưỡng [đi ngang], hai tài khoản lớn đã [làm lệch] giá trị trung bình—một [sự chênh lệch] biến mất khi đối chiếu với [mốc chuẩn] trung vị.',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau /plæˈtoʊ/ · discrepancy /dɪˈskrep.ən.si/',
          ipa: '/plæˈtoʊ · dɪˈskrep.ən.si/',
          tip: {
            vi: 'Âm cuối "-eau" trong "plateau" đọc là /oʊ/ (pla-TOH); nhấn SKREP trong "discrepancy".',
            en: 'End "plateau" with a clean /oʊ/ (pla-TOH), and stress SKREP in "discrepancy".',
          },
          example: 'discrepancy · plateau · skew · benchmark',
        },
      ],
      audioLines: [
        'Reporting an average without checking the distribution is a classic analytical trap.',
        'One unusually large transaction can skew the mean and hide an actual revenue plateau.',
        'Likewise, any discrepancy between field surveys and billing records deserves an explicit footnote.',
        'Measuring progress against a realistic benchmark gives leadership true perspective.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm phần bình luận ngắn về một lần số liệu trung bình bị "skew" hoặc chạm ngưỡng "plateau".',
          en: 'Listen and record a short data commentary explaining a metric that hit a "plateau" or was "skewed" by outliers.',
        },
      ],
      voicePromptEn: 'Although average scores rose, one flagship branch skewed the figure, masking a clear plateau against our regional benchmark.',
      voicePromptVi: 'Dù điểm trung bình tăng, một chi nhánh đầu tàu đã làm lệch con số, che khuất giai đoạn đi ngang rõ rệt so với mốc chuẩn khu vực.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cân đo Đánh đổi (Trade-offs), Tính khả thi & Rủi ro chính sách!',
        en: 'Day 4: Evaluating policy trade-offs, feasibility, and unintended effects!',
      },
    },
    {
      dayNumber: 4,
      slug: 'evaluating-policy-tradeoffs-and-feasibility',
      title: {
        vi: 'Đánh giá phương án chính sách: Đánh đổi, Khả thi & Hệ quả phụ',
        en: 'Weighing Policy Trade-Offs, Cost & Feasibility',
      },
      subtitle: {
        vi: 'feasible, trade-off, stringent, unintended',
        en: 'Compare competing options transparently like a senior policy analyst',
      },
      goal: {
        vi: 'So sánh nhiều phương án chính sách một cách khách quan qua các tiêu chí: tính khả thi, sự đánh đổi, mức độ nghiêm ngặt và hệ quả ngoài ý muốn.',
        en: 'Compare policy alternatives objectively across feasibility, trade-offs, stringency, and unintended consequences.',
      },
      intro: {
        vi: 'Một Policy Brief thuyết phục không tô hồng giải pháp ưa thích như phép màu. Thay vào đó, bạn đặt 2–3 lựa chọn lên bàn cân, nêu rõ đánh đổi (trade-off) và lường trước hệ quả ngoài ý muốn (unintended consequences).',
        en: 'Credible policy briefs never pretend a preferred option is cost-free. Instead, they lay out explicit trade-offs, feasibility limits, and potential unintended consequences.',
      },
      vocab: [
        {
          en: 'feasible',
          ipa: '/ˈfiː.zə.bəl/',
          vi: 'khả thi về mặt tài chính, kỹ thuật và vận hành',
          example: 'Full underground cabling is technically feasible, yet prohibitively expensive for rural districts.',
          exampleVi: 'Ngầm hóa toàn bộ cáp điện khả thi về kỹ thuật nhưng quá đắt đỏ đối với các huyện nông thôn.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi (được lợi mặt này thì phải chấp nhận giảm mặt khác)',
          example: 'Every verification step introduces a trade-off between fraud prevention and user completion speed.',
          exampleVi: 'Mỗi bước xác minh đều tạo ra sự đánh đổi giữa ngăn chặn gian lận và tốc độ hoàn tất của người dùng.',
        },
        {
          en: 'stringent',
          ipa: '/ˈstrɪn.dʒənt/',
          vi: 'nghiêm ngặt, khắt khe (về tiêu chuẩn, quy định, kiểm soát)',
          example: 'Overly stringent licensing rules can inadvertently push small vendors into the informal economy.',
          exampleVi: 'Quy định cấp phép quá khắt khe có thể vô tình đẩy các hộ kinh doanh nhỏ sang khu vực phi chính thức.',
        },
        {
          en: 'unintended',
          ipa: '/ˌʌn.ɪnˈten.dɪd/',
          vi: 'ngoài ý muốn, không nằm trong dự tính ban đầu',
          example: 'Price caps often carry unintended consequences, including reduced maintenance by landlords.',
          exampleVi: 'Trần giá thường kéo theo các hệ quả ngoài ý muốn, bao gồm việc chủ nhà cắt giảm bảo trì.',
        },
      ],
      patterns: [
        {
          en: 'Although [stringent] mandates are administratively [feasible], policymakers must weigh the [trade-off] against [unintended] compliance burdens.',
          vi: 'Mặc dù các quy định [nghiêm ngặt] là [khả thi] về mặt hành chính, nhà hoạch định phải cân nhắc [sự đánh đổi] với gánh nặng tuân thủ [ngoài ý muốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/ · stringent /ˈstrɪn.dʒənt/',
          ipa: '/ˈfiː.zə.bəl · ˈstrɪn.dʒənt/',
          tip: {
            vi: 'Đọc "feasible" với âm /z/ (FEE-zuh-bul) và nhấn âm đầu STRIN trong "stringent".',
            en: 'Use a voiced /z/ in "feasible" (FEE-zuh-bul) and stress STRIN in "stringent".',
          },
          example: 'feasible · trade-off · stringent · unintended',
        },
      ],
      audioLines: [
        'Policy options rarely fail because goals are wrong; they fail when trade-offs go unexamined.',
        'Before endorsing a stringent rule, test whether local inspectors have the capacity to make it feasible.',
        'Ask what unintended incentives the rule might create for smaller operators.',
        'Candidly mapping pros and cons makes your final recommendation far harder to dismiss.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm phần phân tích 1 sự đánh đổi (trade-off) giữa bảo mật dữ liệu và tốc độ dịch vụ công.',
          en: 'Listen and record a short analysis weighing one trade-off between strict data security and public-service speed.',
        },
      ],
      voicePromptEn: 'While stringent audits are technically feasible, we must guard against the unintended trade-off of slowing urgent aid.',
      voicePromptVi: 'Dù kiểm toán nghiêm ngặt khả thi về kỹ thuật, ta phải đề phòng sự đánh đổi ngoài ý muốn là làm chậm viện trợ khẩn cấp.',
      nextDayTeaser: {
        vi: 'Ngày 5: Viết Khuyến nghị theo thứ tự ưu tiên & Lộ trình triển khai rõ ràng!',
        en: 'Day 5: Framing phased, prioritized recommendations and ownership!',
      },
    },
    {
      dayNumber: 5,
      slug: 'prioritized-recommendations-and-implementation',
      title: {
        vi: 'Đề xuất hành động ưu tiên & Lộ trình triển khai theo giai đoạn',
        en: 'Framing Prioritized Recommendations & Roadmaps',
      },
      subtitle: {
        vi: 'imperative, phased, allocate, contingent',
        en: 'Turn analysis into sequenced, accountable next steps',
      },
      goal: {
        vi: 'Viết khuyến nghị mang tính hành động rõ ràng: phân tầng ưu tiên, triển khai theo giai đoạn, phân bổ nguồn lực và điều kiện kích hoạt.',
        en: 'Draft sequenced recommendations specifying priorities, phased rollout, resource allocation, and contingencies.',
      },
      intro: {
        vi: 'Khuyến nghị kiểu "Chúng ta cần nâng cao nhận thức" không giúp gì cho người thực thi. Chuẩn Policy Brief C1 biến giải pháp thành lộ trình theo giai đoạn (phased), gắn với ngân sách phân bổ (allocate) và điều kiện tiên quyết (contingent).',
        en: 'Generic advice like "We should raise awareness" is useless in a brief. C1 recommendations specify phased steps, resource allocation, and contingent milestones.',
      },
      vocab: [
        {
          en: 'imperative',
          ipa: '/ɪmˈper.ə.t̬ɪv/',
          vi: 'nhiệm vụ cấp thiết, mang tính bắt buộc ưu tiên hàng đầu',
          example: 'Standardizing incident reporting across districts is an immediate operational imperative.',
          exampleVi: 'Chuẩn hóa báo cáo sự cố giữa các quận là một nhiệm vụ vận hành cấp thiết ngay lập tức.',
        },
        {
          en: 'phased',
          ipa: '/feɪzd/',
          vi: 'triển khai theo từng giai đoạn, có lộ trình nối tiếp',
          example: 'A phased rollout lets engineers stress-test billing accuracy before migrating all accounts.',
          exampleVi: 'Triển khai theo từng giai đoạn giúp kỹ sư kiểm tra độ chính xác thanh toán trước khi chuyển toàn bộ tài khoản.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (ngân sách, nhân lực, thời gian) có chủ đích',
          example: 'The ministry should allocate thirty percent of transition funds to rural grid upgrades.',
          exampleVi: 'Bộ nên phân bổ ba mươi phần trăm quỹ chuyển đổi cho việc nâng cấp lưới điện nông thôn.',
        },
        {
          en: 'contingent',
          ipa: '/kənˈtɪn.dʒənt/',
          vi: 'phụ thuộc vào điều kiện, tùy thuộc vào cột mốc đi trước',
          example: 'Phase two expansion remains contingent upon hitting a ninety-percent pilot reliability score.',
          exampleVi: 'Việc mở rộng giai đoạn hai vẫn phụ thuộc vào điều kiện đạt độ tin cậy thí điểm chín mươi phần trăm.',
        },
      ],
      patterns: [
        {
          en: 'As an immediate [imperative], leadership should [allocate] seed funding for a [phased] pilot, with scale-up [contingent] on quarterly targets.',
          vi: 'Như một [nhiệm vụ cấp thiết] trước mắt, ban lãnh đạo nên [phân bổ] vốn khởi động cho thí điểm [theo giai đoạn], với việc mở rộng [phụ thuộc vào] các chỉ tiêu theo quý.',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · contingent /kənˈtɪn.dʒənt/',
          ipa: '/ˈæl.ə.keɪt · kənˈtɪn.dʒənt/',
          tip: {
            vi: 'Nhấn âm đầu AL trong "allocate" và âm 2 TIN trong "contingent".',
            en: 'Stress AL in "allocate" and TIN in "contingent".',
          },
          example: 'imperative · phased · allocate · contingent',
        },
      ],
      audioLines: [
        'Recommendations carry weight only when readers can tell what happens Monday morning versus next year.',
        'Label the single immediate imperative first instead of presenting ten equal bullet points.',
        'Recommend a phased launch and specify which budget lines you plan to allocate.',
        'Making full expansion contingent on verified pilot metrics protects public funds from sunk-cost traps.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một khuyến nghị 2 bước cho trường học hoặc doanh nghiệp có dùng "phased", "allocate" và "contingent".',
          en: 'Listen and record a 2-step recommendation for a school or firm using "phased", "allocate", and "contingent".',
        },
      ],
      voicePromptEn: 'It is imperative to allocate funds toward a phased rollout, keeping full expansion contingent on verified safety audits.',
      voicePromptVi: 'Việc cấp thiết là phân bổ kinh phí cho lộ trình triển khai theo giai đoạn, giữ điều kiện mở rộng toàn phần phụ thuộc vào kết quả kiểm tra an toàn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Biến báo cáo rườm rà thành Policy Brief sắc nét!',
        en: 'Day 6: 8-second Speed Drill — sharpening executive brief responses!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week388-policy-brief-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Cô đọng báo cáo & Đề xuất hành động',
        en: 'Speed Drill: Crisp Executive Briefings',
      },
      subtitle: {
        vi: 'expedite, retrospective, viable, remediate',
        en: 'Deliver bottom-line policy answers under an 8-second clock',
      },
      goal: {
        vi: 'Chuyển nhanh các mô tả sự cố dài dòng thành câu tóm tắt điều hành gọn gàng, chỉ rõ khả năng triển khai và giải pháp khắc phục.',
        en: 'Condense wordy operational problems into crisp executive answers within 8 seconds.',
      },
      intro: {
        vi: 'Đã đến giờ Speed Drill Tuần 388! Trong các cuộc họp lãnh đạo, bạn chỉ có vài giây để chốt nguyên nhân, tính khả thi (viable) và hướng khắc phục (remediate). Sẵn sàng phản xạ trong 8 giây!',
        en: 'Time for Week 388 Speed Drill! In executive briefings, you get seconds to state what is viable and how to remediate risk. Answer cleanly within 8 seconds!',
      },
      vocab: [
        {
          en: 'expedite',
          ipa: '/ˈek.spə.daɪt/',
          vi: 'đẩy nhanh tiến độ xử lý một quy trình hoặc hồ sơ',
          example: 'Automated pre-screening will expedite routine renewals without lowering compliance standards.',
          exampleVi: 'Sàng lọc sơ bộ tự động sẽ đẩy nhanh các hồ sơ gia hạn thông thường mà không hạ tiêu chuẩn tuân thủ.',
        },
        {
          en: 'retrospective',
          ipa: '/ˌret.rəˈspek.tɪv/',
          vi: 'nhìn lại, rà soát hồi cứu sau một giai đoạn hoặc sự cố',
          example: 'A candid retrospective revealed that three teams were duplicating compliance checks.',
          exampleVi: 'Một buổi rà soát hồi cứu thẳng thắn cho thấy ba nhóm đang làm trùng lặp khâu kiểm tra tuân thủ.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'có sức sống, khả dĩ để vận hành bền vững về lâu dài',
          example: 'Without predictable revenue sharing, the regional ferry route is not commercially viable.',
          exampleVi: 'Nếu thiếu cơ chế chia sẻ doanh thu ổn định, tuyến phà khu vực này không thể vận hành khả dĩ về mặt thương mại.',
        },
        {
          en: 'remediate',
          ipa: '/rɪˈmiː.di.eɪt/',
          vi: 'khắc phục, sửa chữa tận gốc một sai sót hoặc thiếu hụt',
          example: 'Targeted tutoring helped remediate foundational math gaps within two grading periods.',
          exampleVi: 'Việc phụ đạo đúng trọng tâm đã giúp khắc phục lỗ hổng toán nền tảng chỉ trong hai kỳ học.',
        },
      ],
      patterns: [
        {
          en: 'Our [retrospective] shows two [viable] paths to [remediate] the delay and [expedite] delivery within current budgets.',
          vi: 'Đợt [rà soát hồi cứu] cho thấy hai hướng [khả dĩ] nhằm [khắc phục] sự chậm trễ và [đẩy nhanh] tiến độ trong ngân sách hiện có.',
        },
      ],
      pronunciation: [
        {
          sound: 'expedite /ˈek.spə.daɪt/ · viable /ˈvaɪ.ə.bəl/',
          ipa: '/ˈek.spə.daɪt · ˈvaɪ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu EK trong "expedite" và âm VAI trong "viable" (VAI-uh-bul).',
            en: 'Stress EK in "expedite" and VAI in "viable" (VAI-uh-bul).',
          },
          example: 'expedite · retrospective · viable · remediate',
        },
      ],
      audioLines: [
        'When an executive asks for the bottom line, avoid narrating your research diary chronologically.',
        'Lead with whether the current model remains viable or needs structural change.',
        'Specify what retrospective data proved and how your plan will remediate the bottleneck.',
        'Keep every word focused on decisions as you tackle today’s three 8-second drills.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, tập trung đưa kết luận lên đầu câu.',
          en: 'Finish all 3 Speed Drill prompts in 8 seconds each, front-loading the key decision.',
        },
      ],
      voicePromptEn: 'A retrospective review proves that automated intake is the only viable way to remediate backlogs and expedite approvals.',
      voicePromptVi: 'Báo cáo rà soát hồi cứu chứng minh tiếp nhận tự động là cách khả dĩ duy nhất để khắc phục tồn đọng và đẩy nhanh phê duyệt.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai trình bày Policy Brief trước Giám đốc Chính sách Patel!',
        en: 'Day 7: Role-play defending an executive policy brief with Director Patel!',
      },
      speedDrill: [
        {
          id: 'w388-sd1',
          promptEn: 'A draft executive summary spends two paragraphs explaining how the survey was emailed. Fix the structure fast.',
          promptVi: 'Bản tóm tắt điều hành tốn hai đoạn chỉ để kể cách gửi email khảo sát. Chỉnh lại tư duy trình bày ngay.',
          sampleAnswerEn: 'Cut the methodology backstory from page one and front-load the salient findings alongside two actionable steps.',
          sampleAnswerVi: 'Cắt phần kể quy trình khỏi trang đầu và đưa ngay các phát hiện trọng yếu cùng hai bước hành động lên trước.',
          targetSeconds: 8,
        },
        {
          id: 'w388-sd2',
          promptEn: 'A manager assumes an average clinic wait time of 18 minutes means all patients are fine, despite complaints. Diagnose the flaw.',
          promptVi: 'Quản lý thấy thời gian chờ khám trung bình là 18 phút nên cho rằng mọi thứ ổn dù dân phàn nàn. Chỉ ra lỗ hổng dữ liệu.',
          sampleAnswerEn: 'Short routine visits can skew the average down, masking a systemic bottleneck at specialist intake.',
          sampleAnswerVi: 'Các ca khám nhanh có thể làm lệch mức trung bình xuống thấp, che khuất nút thắt hệ thống ở khâu tiếp nhận chuyên khoa.',
          targetSeconds: 8,
        },
        {
          id: 'w388-sd3',
          promptEn: 'Your boss asks how to roll out an expensive new software across 50 offices safely. Give a C1 recommendation.',
          promptVi: 'Sếp hỏi làm sao triển khai phần mềm mới đắt đỏ cho 50 văn phòng an toàn. Đưa khuyến nghị chuẩn C1.',
          sampleAnswerEn: 'Adopt a phased rollout across five offices first, making full funding contingent on verified error reductions.',
          sampleAnswerVi: 'Áp dụng lộ trình theo giai đoạn ở năm văn phòng trước, gắn điều kiện giải ngân toàn phần vào mức giảm lỗi đã kiểm chứng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week388-policy-brief-boardroom-roleplay',
      title: {
        vi: 'Nhập vai: Trình bày Policy Brief trước Giám đốc Điều hành',
        en: 'Role-Play: Defending a Policy Brief to Director Patel',
      },
      subtitle: {
        vi: 'pragmatic, scalable, mitigation, ratify',
        en: '6-turn executive policy review with Director Patel',
      },
      goal: {
        vi: 'Trình bày và bảo vệ khuyến nghị chính sách gãy gọn, thực tế và cân nhắc đủ rủi ro trước lãnh đạo cấp cao.',
        en: 'Present and defend a concise policy brief covering root causes, trade-offs, and phased implementation.',
      },
      intro: {
        vi: 'Bạn có buổi họp ngắn với Giám đốc Patel để trình bản Policy Brief về rút ngắn thời gian cấp phép kinh doanh trực tuyến. Hãy giữ câu trả lời ngắn, sắc và bám sát tính khả thi!',
        en: 'You are briefing Director Patel on a policy brief to streamline online business permitting. Keep your defense concise, pragmatic, and grounded in data!',
      },
      vocab: [
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực tế, chú trọng tính hiệu quả thi hành hơn lý thuyết suông',
          example: 'Facing tight budgets, the committee favored a pragmatic two-step upgrade over a costly overhaul.',
          exampleVi: 'Trước ngân sách eo hẹp, ủy ban chọn giải pháp nâng cấp hai bước thực tế thay vì đập đi xây lại tốn kém.',
        },
        {
          en: 'scalable',
          ipa: '/ˈskeɪ.lə.bəl/',
          vi: 'có thể nhân rộng quy mô mà không làm vỡ hệ thống hoặc chi phí',
          example: 'Pilot workflows must be scalable before being mandated across twenty provincial offices.',
          exampleVi: 'Quy trình thí điểm phải có khả năng nhân rộng trước khi áp dụng bắt buộc cho hai mươi sở địa phương.',
        },
        {
          en: 'mitigation',
          ipa: '/ˌmɪt̬.əˈɡeɪ.ʃən/',
          vi: 'biện pháp giảm thiểu rủi ro đã được dự liệu trước',
          example: 'Every risk matrix requires a concrete mitigation owner and trigger threshold.',
          exampleVi: 'Mỗi ma trận rủi ro đều cần người phụ trách biện pháp giảm thiểu và ngưỡng kích hoạt cụ thể.',
        },
        {
          en: 'ratify',
          ipa: '/ˈræt̬.ə.faɪ/',
          vi: 'phê chuẩn chính thức, thông qua để có hiệu lực thi hành',
          example: 'The board agreed to ratify the pilot charter once privacy safeguards were documented.',
          exampleVi: 'Hội đồng đồng ý phê chuẩn điều lệ thí điểm sau khi các biện pháp bảo vệ dữ liệu được văn bản hóa.',
        },
      ],
      patterns: [
        {
          en: 'To stay [pragmatic] and [scalable], our brief pairs a phased launch with clear risk [mitigation] so the board can [ratify] it confidently.',
          vi: 'Để đảm bảo tính [thực tế] và [khả năng nhân rộng], bản đề xuất kết hợp triển khai theo giai đoạn với [giảm thiểu] rủi ro rõ ràng để hội đồng tự tin [phê chuẩn].',
        },
      ],
      pronunciation: [
        {
          sound: 'pragmatic /præɡˈmæt̬.ɪk/ · ratify /ˈræt̬.ə.faɪ/',
          ipa: '/præɡˈmæt̬.ɪk · ˈræt̬.ə.faɪ/',
          tip: {
            vi: 'Nhấn âm MAT trong "pragmatic" và âm đầu RAT trong "ratify" (âm cuối /faɪ/).',
            en: 'Stress MAT in "pragmatic" and RAT in "ratify" ending cleanly on /faɪ/.',
          },
          example: 'pragmatic · scalable · mitigation · ratify',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Director Patel',
          text: 'Give me the bottom line on your permitting brief—why did average processing jump to twenty-one days?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'The salient issue is a systemic bottleneck at legal sign-off, exacerbated by manual re-entry across three portals.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Director Patel',
          text: 'And why did last month’s dashboard show an average of only nine days?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Simple renewals skewed the mean downward; checking the regional benchmark reveals a sharp discrepancy for complex permits.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Director Patel',
          text: 'Clear diagnosis. What is your most pragmatic, scalable recommendation before we ratify anything?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Allocate funds for a phased auto-triage pilot with fraud mitigation, keeping city-wide rollout contingent on 90-day accuracy.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại điều hành với Giám đốc Patel và thu âm lại phần chốt 1 phút bảo vệ Policy Brief.',
          en: 'Complete all 6 briefing turns with Director Patel and record a 1-minute executive pitch of your brief.',
        },
      ],
      voicePromptEn: 'Our pragmatic, scalable brief diagnoses the systemic bottleneck, resolves data discrepancies, and pairs phased rollout with risk mitigation.',
      voicePromptVi: 'Bản đề xuất thực tế và có khả năng nhân rộng của chúng tôi chẩn đoán nút thắt hệ thống, giải thích độ lệch số liệu và gắn lộ trình theo giai đoạn với giảm thiểu rủi ro.',
      nextDayTeaser: {
        vi: 'Tuần 389: Viết bài đánh giá chuyên sâu (Critical Reviews & Cultural Commentary)!',
        en: 'Week 389: Critical Reviews & Cultural Commentary!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp duyệt Policy Brief cùng Giám đốc Patel: bảo vệ chẩn đoán nguyên nhân, số liệu và lộ trình hành động.',
          en: 'Executive policy review with Director Patel: defend your root-cause diagnosis, data caveats, and phased roadmap.',
        },
        partnerName: 'Director Patel',
        learnerRole: 'Chuyên viên Phân tích Chính sách (Policy Analyst)',
        lines: [
          {
            speaker: 'partner',
            en: 'I only have five minutes before the board meets. Distill the root cause behind our permit delays.',
            vi: 'Tôi chỉ có năm phút trước khi hội đồng họp. Hãy chắt lọc nguyên nhân gốc rễ gây chậm cấp phép.',
          },
          {
            speaker: 'learner',
            en: 'The salient finding is a systemic bottleneck at legal review, exacerbated by staff retyping forms across disconnected portals.',
            vi: 'Phát hiện trọng yếu là một nút thắt hệ thống ở khâu rà soát pháp lý, bị làm trầm trọng thêm bởi việc nhân viên phải nhập lại biểu mẫu trên nhiều cổng rời rạc.',
            hint: {
              vi: 'Dùng "salient", "systemic bottleneck" và "exacerbated".',
              en: 'Use "salient", "systemic bottleneck", and "exacerbated".',
            },
          },
          {
            speaker: 'partner',
            en: 'Hold on—our monthly summary claimed the average wait dropped to nine days. Why the discrepancy?',
            vi: 'Khoan đã—báo cáo tháng của ta ghi thời gian chờ trung bình giảm xuống còn chín ngày. Vì sao lại có độ lệch này?',
          },
          {
            speaker: 'learner',
            en: 'Fast routine renewals skewed that average down; against our safety benchmark, new commercial permits actually plateaued at three weeks.',
            vi: 'Các hồ sơ gia hạn nhanh đã làm lệch mức trung bình xuống; đối chiếu với mốc chuẩn an toàn, giấy phép thương mại mới thực chất bị chững ở mức ba tuần.',
            hint: {
              vi: 'Dùng "skewed", "benchmark" và "plateaued".',
              en: 'Use "skewed", "benchmark", and "plateaued".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point. Still, scraping the entire system is not feasible this quarter. What pragmatic option can we ratify today?',
            vi: 'Hợp lý đấy. Nhưng thay toàn bộ hệ thống chưa khả thi trong quý này. Phương án thực tế nào ta có thể phê chuẩn hôm nay?',
          },
          {
            speaker: 'learner',
            en: 'Allocate a modest budget to a phased, scalable auto-triage pilot with audit mitigation, making full expansion contingent on accuracy.',
            vi: 'Hãy phân bổ ngân sách vừa phải cho thí điểm phân loại tự động theo giai đoạn có khả năng nhân rộng kèm biện pháp giảm thiểu rủi ro, và gắn mở rộng toàn phần vào độ chính xác.',
            hint: {
              vi: 'Dùng "allocate", "phased", "scalable", "mitigation" và "contingent".',
              en: 'Use "allocate", "phased", "scalable", "mitigation", and "contingent".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_389 = buildWeekLessons({
  weekNumber: 389,
  level: 'Level B2→C1',
  weekTitleVi: 'Viết bài đánh giá chuyên sâu (Critical Review & Commentary)',
  weekTitleEn: 'Critical Reviews & Cultural Commentary',
  days: [
    {
      dayNumber: 1,
      slug: 'beyond-plot-summary-critical-evaluation',
      title: {
        vi: 'Vượt qua kể lại nội dung: Viết đánh giá có tiêu chí sắc nét',
        en: 'Moving Beyond Summary to Critical Evaluation',
      },
      subtitle: {
        vi: 'compelling, derivative, transcend, resonant',
        en: 'Replace "it was good" with analytical judgment on artistic or intellectual merit',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa tóm tắt cốt truyện (summary) và bình luận đánh giá (evaluation) trong bài review phim, sách hoặc triển lãm.',
        en: 'Separate brief contextual summary from sharp evaluative judgment in C1 critical reviews.',
      },
      intro: {
        vi: 'Sai lầm lớn nhất khi viết review ở trình độ B2 là dành 80% bài chỉ để kể lại phim hoặc sách nói gì. Độc giả C1 chỉ cần vài dòng tóm tắt nền, phần còn lại phải trả lời: tác phẩm thành công hay hụt hơi ở điểm nào và tại sao có sức nặng (resonant)?',
        en: 'B2 reviews often spend eighty percent retelling the plot. At C1, summary stays brief and subordinate to evaluation—judging whether a work is derivative or genuinely compelling.',
      },
      vocab: [
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'lôi cuốn mạnh mẽ, thuyết phục sâu sắc về mặt cảm xúc hoặc lý lẽ',
          example: 'The documentary builds a compelling portrait of rural teachers adapting to school closures.',
          exampleVi: 'Bộ phim tài liệu dựng nên một chân dung đầy sức thuyết phục về các giáo viên vùng nông thôn thích ứng với việc đóng cửa trường học.',
        },
        {
          en: 'derivative',
          ipa: '/dɪˈrɪv.ə.t̬ɪv/',
          vi: 'bắt chước, vay mượn thiếu nét sáng tạo riêng',
          example: 'Despite glossy cinematography, the thriller feels overly derivative of 1990s courtroom dramas.',
          exampleVi: 'Dù quay phim bóng bẩy, bộ phim giật gân vẫn mang cảm giác vay mượn quá nhiều từ phim xử án thập niên 1990.',
        },
        {
          en: 'transcend',
          ipa: '/trænˈsend/',
          vi: 'vượt lên trên giới hạn thông thường (thể loại, thời đại, khuôn mẫu)',
          example: 'Sharp character writing allows the novel to transcend standard detective-fiction formulas.',
          exampleVi: 'Ngòi bút xây dựng nhân vật sắc sảo giúp cuốn tiểu thuyết vượt lên trên công thức trinh thám thông thường.',
        },
        {
          en: 'resonant',
          ipa: '/ˈrez.ən.ənt/',
          vi: 'dư âm sâu sắc, chạm tới tâm lý và trải nghiệm rộng lớn',
          example: 'Its quiet final scene remains emotionally resonant long after the closing credits roll.',
          exampleVi: 'Cảnh kết lặng lẽ của phim vẫn giữ được dư âm cảm xúc sâu sắc rất lâu sau khi danh đề chạy hết.',
        },
      ],
      patterns: [
        {
          en: 'Rather than sinking into [derivative] genre habits, the director delivers a [compelling] drama that [transcends] nostalgia to feel urgently [resonant].',
          vi: 'Thay vì sa vào lối mòn thể loại [vay mượn], đạo diễn mang đến một bộ phim [lôi cuốn], [vượt lên trên] hoài niệm để tạo [dư âm] cấp thiết.',
        },
      ],
      pronunciation: [
        {
          sound: 'derivative /dɪˈrɪv.ə.t̬ɪv/ · transcend /trænˈsend/',
          ipa: '/dɪˈrɪv.ə.t̬ɪv · trænˈsend/',
          tip: {
            vi: 'Nhấn âm RIV trong "derivative" và âm SEND trong "transcend" (giữ rõ /nd/ cuối).',
            en: 'Stress RIV in "derivative" and SEND in "transcend" with a crisp final /nd/.',
          },
          example: 'compelling · derivative · transcend · resonant',
        },
      ],
      audioLines: [
        'A critical review is never a plot recap padded with two generic adjectives at the end.',
        'Summarize only what the reader needs to follow your analytical criteria.',
        'Ask whether the work feels fresh and compelling, or merely derivative of earlier hits.',
        'Great criticism explains exactly why a piece transcends its genre and stays resonant.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói 2 câu đánh giá một bộ phim hoặc cuốn sách bạn xem gần đây (không kể cốt truyện, chỉ đánh giá chất lượng).',
          en: 'Listen and record a two-sentence critical evaluation of a recent film or book without retelling the plot.',
        },
      ],
      voicePromptEn: 'Though its opening act feels slightly derivative, the novel soon transcends familiar tropes to deliver a compelling, resonant finale.',
      voicePromptVi: 'Dù phần mở đầu có chút vay mượn quen thuộc, cuốn tiểu thuyết nhanh chóng vượt lên trên mô-típ cũ để mang lại cái kết lôi cuốn và đầy dư âm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phân tích kỹ thuật dàn dựng, nhịp độ & ẩn ý + Bài kiểm tra nghe C1!',
        en: 'Day 2: Analyzing craft, pacing, and subtext—plus a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'evaluating-craft-pacing-and-subtext',
      title: {
        vi: 'Đánh giá tay nghề dàn dựng: Nhịp điệu, Kết cấu & Ẩn ý',
        en: 'Analyzing Craft, Pacing & Execution',
      },
      subtitle: {
        vi: 'cohesive, jarring, subtext, deftly',
        en: 'Point to concrete stylistic choices when praising or critiquing a work',
      },
      goal: {
        vi: 'Nghe hiểu và phân tích được kỹ thuật dàn dựng (craft) như nhịp độ (pacing), sự liền mạch (cohesive), chuyển cảnh gượng (jarring) hay xử lý khéo léo (deftly).',
        en: 'Listen for and critique technical execution—cohesion, jarring tonal shifts, and deft handling of subtext.',
      },
      intro: {
        vi: 'Để bài bình luận chuyên sâu có sức nặng chuyên môn, bạn cần gọi tên chính xác kỹ thuật tác giả đã làm: đường dây câu chuyện có liền mạch (cohesive) không, hay cú chuyển tông lại chỏi tai (jarring)?',
        en: 'Expert commentary grounds value judgments in specific craft details: whether structure feels cohesive or jarring, and how deftly subtext is handled.',
      },
      vocab: [
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'liền mạch, gắn kết chặt chẽ thành một chỉnh thể thống nhất',
          example: 'Crisp editing binds three separate timelines into a surprisingly cohesive narrative.',
          exampleVi: 'Kỹ thuật dựng phim gọn ghẽ kết nối ba dòng thời gian tách biệt thành một mạch truyện gắn kết đáng ngạc nhiên.',
        },
        {
          en: 'jarring',
          ipa: '/ˈdʒɑːr.ɪŋ/',
          vi: 'chỏi, gượng gạo, gây hẫng nhịp hoặc lạc tông đột ngột',
          example: 'Cutting from a poignant courtroom monologue to slapstick comedy creates a jarring tonal shift.',
          exampleVi: 'Cắt cảnh từ độc thoại phòng xử án đầy xúc động sang hài hình thể tạo ra bước chuyển tông chỏi nhịp.',
        },
        {
          en: 'subtext',
          ipa: '/ˈsʌb.tekst/',
          vi: 'tầng nghĩa ẩn, điều không nói thẳng qua lời thoại mà thể hiện qua bối cảnh',
          example: 'Silent dinner scenes carry rich subtext about generational resentment.',
          exampleVi: 'Những cảnh ăn tối im lặng chứa đựng tầng nghĩa ẩn sâu sắc về nỗi ấm ức giữa các thế hệ.',
        },
        {
          en: 'deftly',
          ipa: '/ˈdeft.li/',
          vi: 'một cách khéo léo, tinh tế và điêu luyện',
          example: 'The essayist deftly weaves archival letters into modern urban reporting.',
          exampleVi: 'Tác giả bài tiểu luận lồng ghép khéo léo các bức thư lưu trữ vào phóng sự đô thị hiện đại.',
        },
      ],
      patterns: [
        {
          en: 'While the screenplay [deftly] conveys unspoken [subtext] in its quieter acts, a [jarring] finale undercuts an otherwise [cohesive] visual arc.',
          vi: 'Trong khi kịch bản truyền tải [khéo léo] [tầng nghĩa ẩn] không lời ở các hồi trầm lắng, một cái kết [lạc tông] lại làm suy yếu đường dây hình ảnh vốn [liền mạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesive /koʊˈhiː.sɪv/ · jarring /ˈdʒɑːr.ɪŋ/',
          ipa: '/koʊˈhiː.sɪv · ˈdʒɑːr.ɪŋ/',
          tip: {
            vi: 'Nhấn âm HEE trong "cohesive" (ko-HEE-siv) và giữ âm /dʒ/ rõ ở đầu "jarring".',
            en: 'Stress HEE in "cohesive" (ko-HEE-siv) and start "jarring" with a crisp /dʒ/.',
          },
          example: 'cohesive · jarring · subtext · deftly',
        },
      ],
      audioLines: [
        'Audiences sense when a film works, yet critics must pinpoint the craft choices behind that effect.',
        'Notice how a deftly staged pause can pack more subtext than three minutes of exposition.',
        'Conversely, a jarring music cue or rushed third act breaks immersion immediately.',
        'Evaluating pacing and visual architecture turns personal taste into cohesive analysis.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài giảng ngắn về kỹ thuật bình luận tác phẩm, hoàn thành 3 câu trắc nghiệm và đặt 1 câu dùng "jarring" hoặc "deftly".',
          en: 'Listen to the craft commentary, finish the 3-item quiz, and record one critique line using "jarring" or "deftly".',
        },
      ],
      voicePromptEn: 'The series deftly builds quiet family subtext, though one jarring subplot nearly fractures its cohesive rhythm.',
      voicePromptVi: 'Loạt phim xử lý khéo léo tầng nghĩa ẩn trầm lắng trong gia đình, dù một tuyến phụ lạc tông suýt phá vỡ nhịp điệu liền mạch của nó.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đặt tác phẩm vào bối cảnh văn hóa & tinh thần thời đại (Zeitgeist)!',
        en: 'Day 3: Situating works within broader cultural debates and the zeitgeist!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ nhận xét về tay nghề dàn dựng tác phẩm và chọn đáp án chính xác nhất.',
          en: 'Listen to each statement on artistic craft and select the best answer.',
        },
        items: [
          {
            id: 'w389-d2-q1',
            audioText: 'Audiences sense when a film works, yet critics must pinpoint the craft choices behind that effect.',
            question: {
              vi: 'Theo người nói, điểm khác biệt giữa khán giả thông thường và nhà phê bình là gì?',
              en: 'How does a critic differ from a casual viewer according to the speaker?',
            },
            options: [
              'Critics only watch independent documentaries',
              'Critics identify the specific craft choices producing the emotional effect',
              'Critics ignore audience reactions entirely',
              'Critics avoid discussing pacing or editing',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhà phê bình phải chỉ ra được chính xác những lựa chọn kỹ thuật tạo nên hiệu ứng của tác phẩm.',
              en: 'Critics pinpoint the specific craft choices behind the audience’s experience.',
            },
          },
          {
            id: 'w389-d2-q2',
            audioText: 'Notice how a deftly staged pause can pack more subtext than three minutes of exposition.',
            question: {
              vi: 'Câu này khen ngợi kỹ thuật nào?',
              en: 'What technique does this sentence praise?',
            },
            options: [
              'Using long verbal explanations for every plot twist',
              'Skillfully using a quiet pause to convey unspoken meaning',
              'Removing all dialogue from a film',
              'Adding dramatic background narration',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Một khoảng lặng được dàn dựng khéo léo ("deftly staged pause") truyền tải nhiều ẩn ý hơn lời giải thích dài dòng.',
              en: 'A skillfully staged pause conveys richer subtext than lengthy exposition.',
            },
          },
          {
            id: 'w389-d2-q3',
            audioText: 'Conversely, a jarring music cue or rushed third act breaks immersion immediately.',
            question: {
              vi: 'Điều gì có thể làm người xem tụt cảm xúc ngay lập tức?',
              en: 'What breaks viewer immersion immediately?',
            },
            options: [
              'A cohesive visual arc',
              'Subtle dinner-table subtext',
              'An abrupt, clashing music cue or hurried ending',
              'Careful character development',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Nhạc nền lạc tông gượng gạo ("jarring music cue") hoặc hồi kết vội vã lập tức phá vỡ sự nhập tâm.',
              en: 'A jarring music cue or rushed third act shatters immersion.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'situating-works-in-cultural-zeitgeist',
      title: {
        vi: 'Đặt tác phẩm vào dòng chảy văn hóa & tinh thần thời đại',
        en: 'Situating Works Within Broader Cultural Debates',
      },
      subtitle: {
        vi: 'zeitgeist, trope, subvert, allegory',
        en: 'Explain why a book, film, or exhibition matters right now',
      },
      goal: {
        vi: 'Kết nối tác phẩm nghệ thuật hoặc sản phẩm truyền thông với tinh thần thời đại (zeitgeist), mô-típ văn hóa và cách lật ngược khuôn mẫu.',
        en: 'Connect cultural works to contemporary debates, showing how they echo, subvert, or allegorize trends.',
      },
      intro: {
        vi: 'Một bài Cultural Commentary hay không xem tác phẩm trong chân không. Bạn nâng tầm bài viết khi giải thích được vì sao tác phẩm bắt đúng mạch tinh thần thời đại (zeitgeist) hoặc khéo léo lật ngược (subvert) một mô-típ cũ kỹ.',
        en: 'Great cultural commentary never treats art in a vacuum. It explains why a work captures the current zeitgeist or subverts a tired trope.',
      },
      vocab: [
        {
          en: 'zeitgeist',
          ipa: '/ˈzaɪt.ɡaɪst/',
          vi: 'tinh thần thời đại, bầu không khí tư tưởng và cảm xúc chung của một giai đoạn',
          example: 'Satirical workplace shows tapped straight into the post-pandemic burnout zeitgeist.',
          exampleVi: 'Các loạt phim châm biếm công sở đã chạm đúng tinh thần thời đại về sự kiệt sức hậu đại dịch.',
        },
        {
          en: 'trope',
          ipa: '/troʊp/',
          vi: 'mô-típ quen thuộc lặp đi lặp lại trong văn học, điện ảnh hoặc truyền thông',
          example: 'The script avoids the tired trope of the lone genius saving an entire city overnight.',
          exampleVi: 'Kịch bản tránh được mô-típ nhàm chán về thiên tài đơn độc cứu cả thành phố chỉ sau một đêm.',
        },
        {
          en: 'subvert',
          ipa: '/səbˈvɜːrt/',
          vi: 'lật ngược, đảo chiều kỳ vọng hoặc quy ước quen thuộc một cách có chủ đích',
          example: 'By centering the translator’s perspective, the novel subverts classic colonial travelogues.',
          exampleVi: 'Khi đặt góc nhìn người phiên dịch làm trung tâm, cuốn tiểu thuyết lật ngược dòng du ký thực dân kinh điển.',
        },
        {
          en: 'allegory',
          ipa: '/ˈæl.ə.ɡɔːr.i/',
          vi: 'tác phẩm ẩn dụ, dùng câu chuyện bề mặt để phản ánh vấn đề xã hội sâu xa',
          example: 'On the surface a quiet architectural mystery, the film doubles as an allegory for urban displacement.',
          exampleVi: 'Bề ngoài là câu chuyện bí ẩn kiến trúc trầm lắng, bộ phim đồng thời là ẩn dụ cho sự dịch chuyển dân cư đô thị.',
        },
      ],
      patterns: [
        {
          en: 'Capturing the anxious [zeitgeist] of gig-economy cities, the series [subverts] a familiar romance [trope] into a sharp social [allegory].',
          vi: 'Nắm bắt [tinh thần thời đại] đầy bất an của các đô thị kinh tế tự do, loạt phim [lật ngược] một [mô-típ] tình cảm quen thuộc thành [ẩn dụ] xã hội sắc bén.',
        },
      ],
      pronunciation: [
        {
          sound: 'zeitgeist /ˈzaɪt.ɡaɪst/ · allegory /ˈæl.ə.ɡɔːr.i/',
          ipa: '/ˈzaɪt.ɡaɪst · ˈæl.ə.ɡɔːr.i/',
          tip: {
            vi: 'Đọc "zeitgeist" là ZAIT-gaist (hai vần /aɪ/ rõ) và nhấn âm đầu AL trong "allegory".',
            en: 'Pronounce "zeitgeist" as ZITE-guyst and stress AL in "allegory".',
          },
          example: 'zeitgeist · trope · subvert · allegory',
        },
      ],
      audioLines: [
        'Cultural commentary shines when you step back and ask why a work resonates this year.',
        'Sometimes a breakout album captures the exact emotional zeitgeist of a restless generation.',
        'Other times, a daring playwright takes a predictable trope and subverts every audience expectation.',
        'Reading a genre story as an allegory reveals deeper anxieties beneath the entertainment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói 2 câu bình luận về một tác phẩm văn hóa phản ánh "zeitgeist" hiện đại hoặc "subvert" một mô-típ cũ.',
          en: 'Listen and record two sentences explaining how a contemporary film or book captures the "zeitgeist" or "subverts" a trope.',
        },
      ],
      voicePromptEn: 'Rather than repeating a tired superhero trope, the animated feature acts as an allegory capturing our ecological zeitgeist.',
      voicePromptVi: 'Thay vì lặp lại mô-típ siêu anh hùng cũ kỹ, bộ phim hoạt hình đóng vai trò một ẩn dụ nắm bắt tinh thần thời đại sinh thái của chúng ta.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kết án công tâm — Cân bằng lời khen sắc sảo và điểm trừ rõ ràng!',
        en: 'Day 4: Delivering a balanced verdict that weighs ambition against flaws!',
      },
    },
    {
      dayNumber: 4,
      slug: 'balanced-critical-verdict-praise-and-flaws',
      title: {
        vi: 'Đưa phán quyết cân bằng: Ghi nhận tham vọng & Chỉ rõ điểm hụt',
        en: 'Balancing Genuine Praise with Sharp Critique',
      },
      subtitle: {
        vi: 'redeeming, overindulgent, uneven, ambitious',
        en: 'Avoid hollow hype or lazy cynicism in critical reviews',
      },
      goal: {
        vi: 'Viết lời đánh giá tổng thể giàu sắc thái: tách bạch phẩm chất cứu vãn tác phẩm (redeeming) khỏi sự dài dòng thái quá (overindulgent) hay thiếu đồng đều (uneven).',
        en: 'Craft nuanced critical verdicts that credit ambitious strengths alongside uneven or overindulgent execution.',
      },
      intro: {
        vi: 'Bài review chỉ toàn lời ca ngợi nghe như quảng cáo, còn bài chỉ toàn chê bai lại thiếu thuyết phục. Các cây bút phê bình C1 biết viết đánh giá cân bằng: trân trọng quy mô tham vọng (ambitious) ngay cả khi nhịp điệu còn chênh vênh (uneven).',
        en: 'All-praise reviews read like PR copy, while pure takedowns feel petty. C1 critics weigh bold ambition fairly against uneven pacing or overindulgent moments.',
      },
      vocab: [
        {
          en: 'redeeming',
          ipa: '/rɪˈdiː.mɪŋ/',
          vi: 'có giá trị cứu vãn, gỡ gạc lại điểm sáng cho tổng thể chưa hoàn hảo',
          example: 'Even when the plot stalls, the lead actor’s warmth remains the film’s redeeming anchor.',
          exampleVi: 'Ngay cả khi mạch truyện chững lại, sự ấm áp của diễn viên chính vẫn là điểm sáng cứu vãn bộ phim.',
        },
        {
          en: 'overindulgent',
          ipa: '/ˌoʊ.vɚ.ɪnˈdʌl.dʒənt/',
          vi: 'tự nuông chiều thái quá, dài dòng phô diễn không biết tiết chế',
          example: 'A forty-minute prologue makes the otherwise gripping exhibition feel overindulgent.',
          exampleVi: 'Phần mở đầu dài bốn mươi phút khiến triển lãm vốn lôi cuốn này trở nên phô diễn thái quá.',
        },
        {
          en: 'uneven',
          ipa: '/ʌnˈiː.vən/',
          vi: 'không đồng đều về chất lượng giữa các phần hoặc chương',
          example: 'The anthology is undeniably uneven, pairing brilliant opening essays with rushed closing notes.',
          exampleVi: 'Tuyển tập này rõ ràng thiếu đồng đều, ghép các bài tiểu luận mở đầu xuất sắc với phần kết vội vàng.',
        },
        {
          en: 'ambitious',
          ipa: '/æmˈbɪʃ.əs/',
          vi: 'giàu tham vọng nghệ thuật hoặc tư tưởng, dám thử thách quy mô lớn',
          example: 'Few debut directors attempt anything quite as structurally ambitious as a triple-perspective portrait.',
          exampleVi: 'Ít đạo diễn đầu tay nào dám thử thách cấu trúc giàu tham vọng như chân dung ba góc nhìn.',
        },
      ],
      patterns: [
        {
          en: 'Though structurally [ambitious], the three-hour cut turns [uneven] and occasionally [overindulgent]—yet its fierce humanity offers a [redeeming] triumph.',
          vi: 'Dù giàu [tham vọng] về cấu trúc, bản dựng ba tiếng trở nên [thiếu đồng đều] và đôi lúc [dài dòng thái quá]—nhưng chất nhân văn mạnh mẽ vẫn là điểm [cứu vãn] đầy thuyết phục.',
        },
      ],
      pronunciation: [
        {
          sound: 'overindulgent /ˌoʊ.vɚ.ɪnˈdʌl.dʒənt/ · redeeming /rɪˈdiː.mɪŋ/',
          ipa: '/ˌoʊ.vɚ.ɪnˈdʌl.dʒənt · rɪˈdiː.mɪŋ/',
          tip: {
            vi: 'Nhấn âm DUL trong "overindulgent" và DEEM trong "redeeming".',
            en: 'Stress DUL in "overindulgent" and DEEM in "redeeming".',
          },
          example: 'redeeming · overindulgent · uneven · ambitious',
        },
      ],
      audioLines: [
        'Few artistic projects are flawless masterpieces or complete disasters.',
        'An ambitious novel may stumble across an uneven middle chapter without losing its core power.',
        'When an author lingers too long on clever wordplay, be honest enough to call the stretch overindulgent.',
        'Highlighting a genuine redeeming strength keeps your critique fair and authoritative.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một nhận xét công tâm 2 vế cho một sản phẩm giải trí hoặc sách bạn từng thấy hay nhưng hơi dài.',
          en: 'Listen and record a two-part balanced verdict on a work you found ambitious yet slightly uneven or overindulgent.',
        },
      ],
      voicePromptEn: 'While the trilogy’s middle volume grows uneven and overindulgent, its fearless world-building remains a redeeming achievement.',
      voicePromptVi: 'Dù tập giữa của bộ ba trở nên thiếu đồng đều và hơi sa đà, cách xây dựng thế giới táo bạo vẫn là thành tựu cứu vãn đáng giá.',
      nextDayTeaser: {
        vi: 'Ngày 5: Viết câu mở đầu cuốn hút & Cái kết đọng lại dư âm cho bài bình luận!',
        en: 'Day 5: Crafting evocative openings and memorable critical closings!',
      },
    },
    {
      dayNumber: 5,
      slug: 'evocative-hooks-and-memorable-closings',
      title: {
        vi: 'Câu mở khơi gợi & Câu kết đọng dư âm trong bài bình luận',
        en: 'Crafting Evocative Hooks & Memorable Closings',
      },
      subtitle: {
        vi: 'evocative, polemical, linger, canon',
        en: 'Frame cultural commentary with literary flair and intellectual weight',
      },
      goal: {
        vi: 'Mở bài phê bình bằng hình ảnh gợi cảm xúc (evocative) hoặc góc nhìn gai góc (polemical) và khép lại bằng vị thế của tác phẩm trong dòng chảy văn hóa (canon).',
        en: 'Open reviews with evocative imagery or crisp framing and close by placing the work in broader cultural perspective.',
      },
      intro: {
        vi: 'Độc giả chuyên mục văn hóa hiếm khi đọc hết một bài review mở đầu bằng "In 2025, Director X released a new movie." Hãy tập mở bài bằng một chi tiết gợi hình (evocative) và kết bài bằng câu hỏi hoặc dư âm đọng lại (linger).',
        en: 'Cultural readers tune out dry openings like "In 2025, Director X released a film." Today you practice evocative hooks and closings that linger.',
      },
      vocab: [
        {
          en: 'evocative',
          ipa: '/ɪˈvɑː.kə.t̬ɪv/',
          vi: 'giàu sức gợi hình, gợi ký ức và cảm xúc sống động',
          example: 'Her evocative opening paragraph recreates the humid hush of a midnight train platform.',
          exampleVi: 'Đoạn mở đầu giàu sức gợi của cô ấy tái hiện bầu không khí ẩm ướt tĩnh mịch của sân ga nửa đêm.',
        },
        {
          en: 'polemical',
          ipa: '/pəˈlem.ɪ.kəl/',
          vi: 'mang tính tranh luận gay gắt, công kích mạnh mẽ một quan điểm',
          example: 'Rather than turning polemical, the critic dissects the manifesto with calm wit.',
          exampleVi: 'Thay vì trở nên gay gắt công kích, nhà phê bình mổ xẻ bản tuyên ngôn bằng sự hóm hỉnh điềm tĩnh.',
        },
        {
          en: 'linger',
          ipa: '/ˈlɪŋ.ɡɚ/',
          vi: 'đọng lại, vương vấn lâu dài trong tâm trí người đọc hoặc người xem',
          example: 'A sharp closing image lets the essay’s central tension linger past the final sentence.',
          exampleVi: 'Một hình ảnh kết thúc sắc sảo giúp sự giằng co trung tâm của bài tiểu luận đọng lại sau câu cuối cùng.',
        },
        {
          en: 'canon',
          ipa: '/ˈkæn.ən/',
          vi: 'tập hợp các tác phẩm kinh điển chuẩn mực của một nền văn học hay nghệ thuật',
          example: 'Over the past decade, contemporary Asian cinema has permanently reshaped the global film canon.',
          exampleVi: 'Trong thập kỷ qua, điện ảnh châu Á đương đại đã tái định hình vĩnh viễn kho tàng kinh điển điện ảnh toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'Opening with an [evocative] scene rather than a [polemical] rant lets the critic show why this debut deserves a place in the modern [canon]—and why its questions [linger].',
          vi: 'Mở đầu bằng một khung cảnh [giàu sức gợi] thay vì bài công kích [gay gắt] giúp nhà phê bình cho thấy vì sao tác phẩm đầu tay này xứng đáng có chỗ trong [kho tàng kinh điển] hiện đại—và vì sao câu hỏi của nó cứ [đọng lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'evocative /ɪˈvɑː.kə.t̬ɪv/ · polemical /pəˈlem.ɪ.kəl/',
          ipa: '/ɪˈvɑː.kə.t̬ɪv · pəˈlem.ɪ.kəl/',
          tip: {
            vi: 'Nhấn âm VOK trong "evocative" (ih-VOK-uh-tiv) và LEM trong "polemical".',
            en: 'Stress VOK in "evocative" (ih-VOK-uh-tiv) and LEM in "polemical".',
          },
          example: 'evocative · polemical · linger · canon',
        },
      ],
      audioLines: [
        'Your opening sentence sets the temperature for the entire piece of cultural commentary.',
        'An evocative sensory detail invites readers inside the work before you pass judgment.',
        'Avoid turning needlessly polemical when a measured contrast makes your point twice as sharp.',
        'At the close, reflect on whether the work earns a lasting spot in its canon or merely fades.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một câu mở bài hoặc kết bài 20 giây đầy sức gợi cho một triển lãm hoặc album âm nhạc.',
          en: 'Listen and record a 20-second evocative hook or closing verdict for a music album or art exhibition.',
        },
      ],
      voicePromptEn: 'Through evocative detail rather than polemical noise, the exhibition earns a place in the modern canon and lingers in memory.',
      voicePromptVi: 'Bằng chi tiết giàu sức gợi thay vì ồn ào công kích, triển lãm giành được vị trí trong kho tàng kinh điển hiện đại và đọng lại lâu dài trong ký ức.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Nâng cấp nhận xét cảm tính thành bình luận C1!',
        en: 'Day 6: 8-second Speed Drill — upgrading casual reactions into C1 criticism!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week389-critical-review-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Nâng cấp nhận xét cảm tính thành phê bình sắc sảo',
        en: 'Speed Drill: Upgrading Casual Reactions to C1 Criticism',
      },
      subtitle: {
        vi: 'hackneyed, visceral, nuanced, pretentious',
        en: 'Replace vague praise and harsh clichés with surgical commentary in 8 seconds',
      },
      goal: {
        vi: 'Thay thế nhanh các nhận xét chung chung ("boring", "cool", "amazing") bằng từ vựng phê bình chuẩn xác trong 8 giây.',
        en: 'Swap generic reactions for precise critical descriptors under an 8-second timer.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 389! Khi ai đó nhận xét kiểu B2 như "The ending was boring and fake", bạn hãy nâng cấp ngay trong 8 giây bằng ngôn ngữ phê bình sắc bén mà vẫn giữ thái độ công tâm.',
        en: 'Time for Week 389 Speed Drill! Take casual reactions and upgrade them within 8 seconds into nuanced, publication-ready C1 criticism.',
      },
      vocab: [
        {
          en: 'hackneyed',
          ipa: '/ˈhæk.nid/',
          vi: 'sáo mòn, nhai đi nhai lại đến mức mất sức sống',
          example: 'Even charismatic performers struggle to rescue dialogue packed with hackneyed clichés.',
          exampleVi: 'Ngay cả diễn viên duyên dáng cũng khó cứu nổi lời thoại chất đầy những câu sáo mòn.',
        },
        {
          en: 'visceral',
          ipa: '/ˈvɪs.ɚ.əl/',
          vi: 'mạnh mẽ trực diện, đánh thẳng vào bản năng và cảm xúc ruột gan',
          example: 'The handheld sound design delivers a visceral sense of crowding on the ferry deck.',
          exampleVi: 'Thiết kế âm thanh quay cầm tay mang lại cảm giác bản năng trực diện về sự chật chội trên boong phà.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'đa chiều, tinh tế nhiều lớp nghĩa',
          example: 'Reviewers applauded the series for offering a nuanced portrait of caregiving burnout.',
          exampleVi: 'Giới phê bình tán dương loạt phim vì khắc họa đa chiều sự kiệt sức của người chăm sóc gia đình.',
        },
        {
          en: 'pretentious',
          ipa: '/prɪˈten.ʃəs/',
          vi: 'làm màu, ra vẻ uyên bác rỗng tuếch vượt quá nội dung thật',
          example: 'Without emotional grounding, dense philosophical voiceovers quickly sound pretentious.',
          exampleVi: 'Nếu thiếu nền tảng cảm xúc, lời thuyết minh triết lý dày đặc nhanh chóng nghe đầy vẻ làm màu rỗng tuếch.',
        },
      ],
      patterns: [
        {
          en: 'Far from feeling [pretentious] or relying on [hackneyed] tricks, the film pairs [visceral] realism with [nuanced] empathy.',
          vi: 'Không hề có cảm giác [làm màu] hay dựa vào mánh lới [sáo mòn], bộ phim kết hợp chủ nghĩa hiện thực [trực diện] với sự thấu cảm [tinh tế].',
        },
      ],
      pronunciation: [
        {
          sound: 'hackneyed /ˈhæk.nid/ · visceral /ˈvɪs.ɚ.əl/',
          ipa: '/ˈhæk.nid · ˈvɪs.ɚ.əl/',
          tip: {
            vi: 'Đọc "hackneyed" hai âm tiết HAK-need và nhấn âm đầu VIS trong "visceral" (VIS-ur-ul).',
            en: 'Say "hackneyed" in two syllables (HAK-need) and stress VIS in "visceral".',
          },
          example: 'hackneyed · visceral · nuanced · pretentious',
        },
      ],
      audioLines: [
        'Calling a play "boring" tells the reader about your mood, not the artwork.',
        'Ask whether the dialogue felt hackneyed, or whether slow scenes became pretentious without substance.',
        'Likewise, replace "exciting" with concrete descriptors like visceral energy or nuanced tension.',
        'Sharpen your critical reflexes on three rapid prompts now.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu để đổi nhận xét cảm tính sang ngôn ngữ phê bình C1.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, turning casual views into sharp criticism.',
        },
      ],
      voicePromptEn: 'Instead of hackneyed jump scares, the director builds visceral dread through nuanced silence without ever turning pretentious.',
      voicePromptVi: 'Thay vì các pha hù dọa sáo mòn, đạo diễn tạo nỗi sợ trực diện qua sự im lặng tinh tế mà không hề bị làm màu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Biên tập viên đề xuất bài bình luận văn hóa với Tổng biên tập Maya!',
        en: 'Day 7: Role-play pitching a critical review to Culture Editor Maya!',
      },
      speedDrill: [
        {
          id: 'w389-sd1',
          promptEn: 'A friend says: "That novel was just copying older sci-fi books and used boring clichés." Upgrade it to C1 prose.',
          promptVi: 'Một người bạn nói: "Cuốn tiểu thuyết đó toàn bắt chước sách khoa học viễn tưởng cũ và dùng mô-típ nhàm." Nâng cấp lên C1.',
          sampleAnswerEn: 'The novel feels overly derivative, leaning on hackneyed genre tropes rather than offering a fresh voice.',
          sampleAnswerVi: 'Cuốn tiểu thuyết mang cảm giác vay mượn quá mức, dựa dẫm vào các mô-típ thể loại sáo mòn thay vì tạo tiếng nói mới.',
          targetSeconds: 8,
        },
        {
          id: 'w389-sd2',
          promptEn: 'Someone writes: "I loved the ending, even though the middle dragged on too long." Make it sharper and balanced.',
          promptVi: 'Có người viết: "Tôi thích cái kết dù đoạn giữa hơi lê thê." Diễn đạt lại sắc sảo và cân bằng hơn.',
          sampleAnswerEn: 'While an overindulgent middle stretch makes the pacing uneven, the resonant finale serves as a powerful redeeming strength.',
          sampleAnswerVi: 'Dù đoạn giữa hơi sa đà khiến nhịp điệu thiếu đồng đều, cái kết đầy dư âm vẫn là điểm sáng cứu vãn mạnh mẽ.',
          targetSeconds: 8,
        },
        {
          id: 'w389-sd3',
          promptEn: 'A review uses 300 words to summarize a two-hour film and only two lines to judge it. Give crisp editorial feedback.',
          promptVi: 'Một bài review tốn 300 chữ kể cốt truyện phim hai tiếng nhưng chỉ có hai dòng đánh giá. Đưa góp ý biên tập gọn.',
          sampleAnswerEn: 'Trim the plot recap drastically and spend that space evaluating craft choices, subtext, and cultural relevance.',
          sampleAnswerVi: 'Cắt mạnh phần tóm tắt cốt truyện và dành dung lượng đó đánh giá kỹ thuật dàn dựng, tầng nghĩa ẩn và giá trị văn hóa.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week389-culture-desk-pitch-roleplay',
      title: {
        vi: 'Nhập vai: Đề xuất góc nhìn bài Critical Review cùng Biên tập viên',
        en: 'Role-Play: Pitching a Cultural Review to Editor Maya',
      },
      subtitle: {
        vi: 'incisive, polarizing, understated, verdict',
        en: '6-turn editorial pitch dialogue with Culture Editor Maya',
      },
      goal: {
        vi: 'Trình bày luận điểm phê bình (critical angle), phân tích kỹ thuật, đặt tác phẩm vào bối cảnh văn hóa và chốt phán quyết cân bằng.',
        en: 'Pitch a C1 critical review covering craft, cultural zeitgeist, balanced flaws, and an incisive verdict.',
      },
      intro: {
        vi: 'Bạn đang họp chuyên mục Văn hóa cùng Biên tập viên Maya để duyệt góc tiếp cận cho bài review một bộ phim tài liệu – chính kịch đang gây tranh cãi. Hãy bảo vệ góc nhìn thật sắc sảo và công tâm!',
        en: 'You are pitching a cultural review of a much-debated film to Culture Editor Maya. Defend your angle with precision, nuance, and editorial flair!',
      },
      vocab: [
        {
          en: 'incisive',
          ipa: '/ɪnˈsaɪ.sɪv/',
          vi: 'sắc bén, đi thẳng vào bản chất vấn đề',
          example: 'Maya commissioned the essay because of its incisive take on urban nostalgia.',
          exampleVi: 'Maya đặt bài tiểu luận vì góc nhìn sắc bén của nó về nỗi hoài niệm đô thị.',
        },
        {
          en: 'polarizing',
          ipa: '/ˈpoʊ.lə.raɪ.zɪŋ/',
          vi: 'gây phân cực ý kiến mạnh mẽ (khen – chê trái chiều gay gắt)',
          example: 'The polarizing exhibition sparked fierce debate among architects and local residents alike.',
          exampleVi: 'Triển lãm gây phân cực này đã châm ngòi tranh luận gay gắt giữa cả giới kiến trúc sư lẫn cư dân địa phương.',
        },
        {
          en: 'understated',
          ipa: '/ˌʌn.dɚˈsteɪ.t̬ɪd/',
          vi: 'tiết chế tinh tế, không phô trương ồn ào nhưng giàu chiều sâu',
          example: 'Its understated score leaves room for viewers to process the emotional stakes themselves.',
          exampleVi: 'Phần nhạc nền tiết chế tinh tế chừa khoảng lặng để người xem tự cảm nhận sức nặng cảm xúc.',
        },
        {
          en: 'verdict',
          ipa: '/ˈvɜːr.dɪkt/',
          vi: 'nhận định chốt cuối, phán quyết đánh giá tổng thể',
          example: 'A credible verdict explains both why the flaws matter and why the work still rewards attention.',
          exampleVi: 'Một phán quyết đáng tin cậy giải thích cả vì sao các lỗi đó đáng bàn lẫn vì sao tác phẩm vẫn đáng xem.',
        },
      ],
      patterns: [
        {
          en: 'To deliver an [incisive] [verdict] on this [polarizing] film, I focus on its [understated] craft and its dialogue with the current [zeitgeist].',
          vi: 'Để đưa ra [phán quyết] [sắc bén] về bộ phim [gây phân cực] này, tôi tập trung vào kỹ thuật [tiết chế] và cuộc đối thoại của nó với [tinh thần thời đại].',
        },
      ],
      pronunciation: [
        {
          sound: 'incisive /ɪnˈsaɪ.sɪv/ · polarizing /ˈpoʊ.lə.raɪ.zɪŋ/',
          ipa: '/ɪnˈsaɪ.sɪv · ˈpoʊ.lə.raɪ.zɪŋ/',
          tip: {
            vi: 'Nhấn âm SAI trong "incisive" (in-SY-siv) và âm đầu POH trong "polarizing".',
            en: 'Stress SAI in "incisive" (in-SY-siv) and POH in "polarizing".',
          },
          example: 'incisive · polarizing · understated · verdict',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Everyone online is arguing about this new housing drama—what makes your review angle different?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Instead of a polemical hot take, I open with an evocative bus-stop scene to show how it captures our urban zeitgeist.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Nice hook. How much plot recap are you planning to include?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Only three lines—I spend most of the piece analyzing how the director deftly uses understated silence for subtext.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Smart. Will you address the pacing complaints in act two so the verdict stays balanced?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—I note that act two feels slightly uneven and overindulgent, yet argue the resonant ending offers a redeeming triumph.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt họp biên tập cùng Maya và thu âm 1 phút phần mở bài + chốt đánh giá bằng tiếng Anh.',
          en: 'Complete all 6 editorial pitch turns with Maya and record a 1-minute spoken opening plus verdict.',
        },
      ],
      voicePromptEn: 'My incisive verdict on this polarizing film weighs its uneven middle stretch against understated craft and resonant cultural subtext.',
      voicePromptVi: 'Phán quyết sắc bén của tôi về bộ phim gây phân cực này cân nhắc giữa đoạn giữa thiếu đồng đều với tay nghề tiết chế và ẩn ý văn hóa đầy dư âm.',
      nextDayTeaser: {
        vi: 'Tuần 390: Tổng hợp tài liệu & Paraphrase chuẩn không đạo văn!',
        en: 'Week 390: Synthesizing Sources & Clean Paraphrasing!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp duyệt bài cùng Biên tập viên Văn hóa Maya: trình bày góc tiếp cận phê bình, kỹ thuật và phán quyết cân bằng.',
          en: 'Editorial pitch with Culture Editor Maya: present your critical angle, craft evaluation, and balanced verdict.',
        },
        partnerName: 'Maya',
        learnerRole: 'Cộng tác viên Phê bình Văn hóa (Culture Critic)',
        lines: [
          {
            speaker: 'partner',
            en: 'This new city-housing film is super polarizing right now. Give me your incisive angle—and please skip a long plot summary.',
            vi: 'Bộ phim mới về nhà ở đô thị đang gây phân cực dữ dội. Cho tôi biết góc nhìn sắc bén của bạn—và nhớ bỏ qua đoạn kể cốt truyện dài nhé.',
          },
          {
            speaker: 'learner',
            en: 'I open with one evocative kitchen scene rather than polemical commentary, showing how it subverts rags-to-riches tropes into a social allegory.',
            vi: 'Tôi mở đầu bằng một cảnh bếp giàu sức gợi thay vì bình luận công kích, cho thấy phim lật ngược mô-típ đổi đời thành ẩn dụ xã hội.',
            hint: {
              vi: 'Dùng "evocative", "polemical", "subverts" và "allegory".',
              en: 'Use "evocative", "polemical", "subverts", and "allegory".',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong framing. What concrete craft choices justify praising it beyond personal taste?',
            vi: 'Khung mở hay đấy. Những lựa chọn kỹ thuật cụ thể nào biện minh cho lời khen vượt trên sở thích cá nhân?',
          },
          {
            speaker: 'learner',
            en: 'The director deftly relies on understated sound design and lingering silence to carry rich family subtext without hackneyed speeches.',
            vi: 'Đạo diễn khéo léo dựa vào thiết kế âm thanh tiết chế và khoảng lặng đọng lại để truyền tải tầng nghĩa ẩn gia đình mà không cần thoại sáo mòn.',
            hint: {
              vi: 'Dùng "deftly", "understated", "subtext" và "hackneyed".',
              en: 'Use "deftly", "understated", "subtext", and "hackneyed".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair. Still, several readers felt the two-and-a-half-hour runtime dragged—what is your final verdict?',
            vi: 'Công nhận. Nhưng nhiều độc giả thấy thời lượng hai tiếng rưỡi hơi lê thê—phán quyết cuối của bạn là gì?',
          },
          {
            speaker: 'learner',
            en: 'Even though an overindulgent middle makes pacing uneven, its visceral empathy and resonant final act earn a redeeming spot in this year’s canon.',
            vi: 'Dù đoạn giữa hơi sa đà làm nhịp phim thiếu đồng đều, sự thấu cảm trực diện và hồi kết đầy dư âm vẫn giành được điểm sáng cứu vãn trong danh sách tiêu biểu năm nay.',
            hint: {
              vi: 'Dùng "overindulgent", "uneven", "visceral", "redeeming" và "canon".',
              en: 'Use "overindulgent", "uneven", "visceral", "redeeming", and "canon".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_390 = buildWeekLessons({
  weekNumber: 390,
  level: 'Level B2→C1',
  weekTitleVi: 'Tổng hợp tài liệu & Paraphrase chuẩn không đạo văn',
  weekTitleEn: 'Synthesizing Sources & Clean Paraphrasing',
  days: [
    {
      dayNumber: 1,
      slug: 'structural-paraphrasing-beyond-synonyms',
      title: {
        vi: 'Paraphrase thực thụ: Đổi cấu trúc câu thay vì chỉ tráo từ đồng nghĩa',
        en: 'True Paraphrasing: Shifting Syntax & Perspective',
      },
      subtitle: {
        vi: 'recast, verbatim, distort, fidelity',
        en: 'Preserve the original meaning accurately in completely fresh grammar',
      },
      goal: {
        vi: 'Diễn đạt lại ý của tác giả nguồn bằng cấu trúc ngữ pháp và trật tự ý mới mà vẫn giữ nguyên độ trung thực về nghĩa.',
        en: 'Restate source ideas using new syntax and clause hierarchy while maintaining strict fidelity to meaning.',
      },
      intro: {
        vi: 'Nhiều người lầm tưởng paraphrase là giữ nguyên khung câu gốc rồi thay vài từ bằng từ điển đồng nghĩa—cách làm đó gọi là "patchwriting" và vẫn bị tính là đạo văn! Paraphrase chuẩn C1 phải xoay trục cấu trúc (recast) từ góc nhìn mới mà không làm méo ý (distort).',
        en: 'Swapping every third word with a thesaurus while keeping the original sentence skeleton is still plagiarism. Real C1 paraphrasing recasts both syntax and angle without distorting meaning.',
      },
      vocab: [
        {
          en: 'recast',
          ipa: '/ˌriːˈkæst/',
          vi: 'đúc lại, tái cấu trúc hoàn toàn câu văn theo dạng thức mới',
          example: 'Start by closing the source tab so you can recast the author’s claim in your own syntax.',
          exampleVi: 'Hãy bắt đầu bằng việc đóng thẻ tài liệu gốc để bạn có thể tái cấu trúc nhận định của tác giả bằng cú pháp của riêng mình.',
        },
        {
          en: 'verbatim',
          ipa: '/vɜːrˈbeɪ.t̬ɪm/',
          vi: 'nguyên văn từng chữ một (dùng cho trích dẫn trực tiếp trong ngoặc kép)',
          example: 'Unless a technical definition must appear verbatim, paraphrase the finding and cite the author.',
          exampleVi: 'Trừ khi một định nghĩa kỹ thuật cần giữ nguyên văn từng chữ, hãy paraphrase phát hiện đó và trích nguồn tác giả.',
        },
        {
          en: 'distort',
          ipa: '/dɪˈstɔːrt/',
          vi: 'bóp méo, làm sai lệch sắc thái hoặc phạm vi nghĩa của nguồn gốc',
          example: 'Replacing "may contribute to" with "causes" will distort the study’s cautious conclusion.',
          exampleVi: 'Thay cụm "có thể góp phần vào" bằng "gây ra" sẽ làm sai lệch kết luận thận trọng của nghiên cứu.',
        },
        {
          en: 'fidelity',
          ipa: '/fɪˈdel.ə.t̬i/',
          vi: 'độ trung thực, bám sát chính xác tinh thần của văn bản gốc',
          example: 'Strong academic paraphrasing balances original phrasing with strict fidelity to the source’s qualifiers.',
          exampleVi: 'Paraphrase học thuật chuẩn cân bằng giữa diễn đạt mới và độ trung thực nghiêm ngặt với các từ giới hạn của nguồn gốc.',
        },
      ],
      patterns: [
        {
          en: 'Rather than copying phrases [verbatim], [recast] the clause structure so you maintain [fidelity] to the author’s qualifiers and never [distort] their claim.',
          vi: 'Thay vì chép cụm từ [nguyên văn], hãy [tái cấu trúc] mệnh đề để giữ [độ trung thực] với các từ rào đón của tác giả mà không [làm sai lệch] nhận định của họ.',
        },
      ],
      pronunciation: [
        {
          sound: 'verbatim /vɜːrˈbeɪ.t̬ɪm/ · fidelity /fɪˈdel.ə.t̬i/',
          ipa: '/vɜːrˈbeɪ.t̬ɪm · fɪˈdel.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm BAY trong "verbatim" (vur-BAY-tim) và DEL trong "fidelity".',
            en: 'Stress BAY in "verbatim" (vur-BAY-tim) and DEL in "fidelity".',
          },
          example: 'recast · verbatim · distort · fidelity',
        },
      ],
      audioLines: [
        'Good paraphrasing begins with understanding the full argument, not hunting for synonyms.',
        'Read the passage once, look away, and recast the core relationship from memory.',
        'Check your draft against the original to verify fidelity to every hedge and limitation.',
        'Unless exact wording is irreplaceable verbatim, fresh sentence structure keeps your voice intact.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi đọc thành tiếng một câu paraphrase lại ý: "Remote workers save commuting hours, yet some report feeling disconnected from mentors."',
          en: 'Listen and record a clean spoken paraphrase of: "Remote workers save commuting hours, yet some report feeling disconnected from mentors."',
        },
      ],
      voicePromptEn: 'Recasting a passage in fresh syntax avoids verbatim copying while preserving full fidelity so you never distort the data.',
      voicePromptVi: 'Tái cấu trúc đoạn văn bằng cú pháp mới giúp tránh chép nguyên văn đồng thời giữ trọn độ trung thực để không làm sai lệch dữ liệu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Động từ tường thuật thể hiện thái độ tác giả + Bài kiểm tra nghe!',
        en: 'Day 2: Reporting verbs that signal authorial stance—plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'reporting-verbs-signaling-authorial-stance',
      title: {
        vi: 'Động từ dẫn nguồn (Reporting Verbs): Thể hiện thái độ & Độ tin cậy',
        en: 'Reporting Verbs That Signal Authorial Stance',
      },
      subtitle: {
        vi: 'posit, contend, refute, acknowledge',
        en: 'Go beyond "X says" to show whether a source proposes, argues, or concedes',
      },
      goal: {
        vi: 'Nghe hiểu và lựa chọn chính xác động từ dẫn nguồn thể hiện thái độ trung lập, khẳng định giả thuyết hay bác bỏ luận điểm khác.',
        en: 'Select precise reporting verbs that convey whether a source hypothesizes, argues strongly, concedes, or disproves.',
      },
      intro: {
        vi: 'Lặp lại "Smith says... Lee says..." làm bài tổng hợp tài liệu tẻ nhạt và thiếu định hướng. Ở C1, động từ dẫn nguồn là công cụ dẫn đường giúp người đọc biết ngay tác giả đang đề xuất giả thuyết (posit), tranh luận bảo vệ (contend) hay bác bỏ (refute).',
        en: 'Repeating "Smith says... Lee says..." flattens academic synthesis. C1 reporting verbs signal immediately whether an author posits a theory, contends a point, or refutes a rival.',
      },
      vocab: [
        {
          en: 'posit',
          ipa: '/ˈpɑː.zɪt/',
          vi: 'đặt ra giả thuyết, đề xuất một nguyên lý để xem xét',
          example: 'Early urban sociologists posit that dense transit corridors foster spontaneous civic trust.',
          exampleVi: 'Các nhà xã hội học đô thị đời đầu đặt giả thuyết rằng hành lang giao thông mật độ cao nuôi dưỡng niềm tin cộng đồng tự phát.',
        },
        {
          en: 'contend',
          ipa: '/kənˈtend/',
          vi: 'lập luận bảo vệ mạnh mẽ trước các quan điểm khác',
          example: 'Chen (2024) contends that algorithm audits fail unless independent researchers inspect training logs.',
          exampleVi: 'Chen (2024) lập luận bảo vệ quan điểm rằng kiểm toán thuật toán sẽ thất bại nếu nhà nghiên cứu độc lập không được xem nhật ký huấn luyện.',
        },
        {
          en: 'refute',
          ipa: '/rɪˈfjuːt/',
          vi: 'bác bỏ hoàn toàn bằng dữ liệu hoặc lập luận phản chứng',
          example: 'Multi-country wage panels refute the notion that minimum-wage increases always trigger job losses.',
          exampleVi: 'Dữ liệu tiền lương đa quốc gia bác bỏ quan niệm rằng tăng lương tối thiểu luôn gây mất việc làm.',
        },
        {
          en: 'acknowledge',
          ipa: '/əkˈnɑː.lɪdʒ/',
          vi: 'thừa nhận (một giới hạn nghiên cứu hoặc một điểm hợp lý đối lập)',
          example: 'Both papers acknowledge that self-reported survey hours likely undercount informal overtime.',
          exampleVi: 'Cả hai bài báo đều thừa nhận rằng số giờ tự khai qua khảo sát nhiều khả năng tính thiếu giờ làm thêm phi chính thức.',
        },
      ],
      patterns: [
        {
          en: 'While Patel [posits] a skill-gap mechanism, Alvarez [contends] that hiring bias drives the gap—though both [acknowledge] regional variation.',
          vi: 'Trong khi Patel [đặt giả thuyết] về cơ chế hụt kỹ năng, Alvarez [lập luận bảo vệ] rằng thiên kiến tuyển dụng mới tạo ra khoảng cách—dù cả hai đều [thừa nhận] sự khác biệt theo vùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'posit /ˈpɑː.zɪt/ · acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/ˈpɑː.zɪt · əkˈnɑː.lɪdʒ/',
          tip: {
            vi: 'Đọc "posit" là POZ-it (âm /z/ rõ) và nhấn âm NOL trong "acknowledge" (chữ "k" câm đầu).',
            en: 'Pronounce "posit" as POZ-it (/z/), and stress NOL in "acknowledge" (silent k).',
          },
          example: 'posit · contend · refute · acknowledge',
        },
      ],
      audioLines: [
        'Every reporting verb silently tells your reader how much weight a source carries.',
        'Use "posit" when a researcher puts forward a working model or theoretical explanation.',
        'Reserve "contend" for assertive claims in active debate, and "refute" only when evidence disproves a rival.',
        'Noting what authors openly acknowledge prevents you from misrepresenting their limits.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ phân biệt 4 động từ dẫn nguồn, hoàn thành 3 câu trắc nghiệm và đặt 1 câu đối chiếu hai tác giả bằng "posit" và "contend".',
          en: 'Listen to the stance cues, finish the 3-item quiz, and record one sentence contrasting two authors with "posit" and "contend".',
        },
      ],
      voicePromptEn: 'Whereas Rivera posits an incentive mismatch, Okafor contends that outdated training drives errors—yet both acknowledge budget limits.',
      voicePromptVi: 'Trong khi Rivera đặt giả thuyết về sự lệch pha động lực, Okafor lập luận rằng đào tạo lỗi thời gây ra sai sót—nhưng cả hai đều thừa nhận giới hạn ngân sách.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tổng hợp tài liệu theo chủ đề (Thematic Synthesis) thay vì liệt kê từng bài!',
        en: 'Day 3: Grouping sources by theme instead of listing summaries!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ cách dùng động từ dẫn nguồn học thuật và chọn đáp án đúng.',
          en: 'Listen carefully to each statement on reporting verbs and choose the best answer.',
        },
        items: [
          {
            id: 'w390-d2-q1',
            audioText: 'Use "posit" when a researcher puts forward a working model or theoretical explanation.',
            question: {
              vi: 'Khi nào nên dùng động từ "posit"?',
              en: 'When is "posit" the most accurate reporting verb?',
            },
            options: [
              'When an author disproves another team’s lab measurements',
              'When a researcher proposes a theoretical model or explanation',
              'When a writer admits a mistake in their spreadsheet',
              'When two authors copy each other verbatim',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Posit" dùng khi tác giả đặt ra một mô hình giả định hoặc cách giải thích lý thuyết.',
              en: '"Posit" fits when an author puts forward a working model or theory.',
            },
          },
          {
            id: 'w390-d2-q2',
            audioText: 'Reserve "contend" for assertive claims in active debate, and "refute" only when evidence disproves a rival.',
            question: {
              vi: 'Người nói khuyên chỉ dùng "refute" trong trường hợp nào?',
              en: 'When should a writer use "refute" according to the clip?',
            },
            options: [
              'Whenever an author simply disagrees emotionally',
              'Only when solid evidence actually disproves a competing claim',
              'Every time you paraphrase a textbook definition',
              'Only at the start of an introduction',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chỉ dùng "refute" khi có bằng chứng thực sự bác bỏ được lập luận đối thủ.',
              en: 'Use "refute" only when evidence genuinely disproves a rival claim.',
            },
          },
          {
            id: 'w390-d2-q3',
            audioText: 'Noting what authors openly acknowledge prevents you from misrepresenting their limits.',
            question: {
              vi: 'Việc trích rõ những điểm tác giả "acknowledge" mang lại lợi ích gì?',
              en: 'Why should you note what authors openly acknowledge?',
            },
            options: [
              'It increases your essay word count artificially',
              'It ensures you represent their study boundaries fairly without distortion',
              'It lets you skip citing page numbers',
              'It proves all studies are completely flawed',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Ghi nhận điều tác giả tự thừa nhận giúp bạn phản ánh đúng giới hạn nghiên cứu của họ mà không bóp méo.',
              en: 'It keeps you from distorting or misrepresenting the study’s stated boundaries.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'thematic-synthesis-grouping-sources',
      title: {
        vi: 'Tổng hợp tài liệu theo chủ đề: Cho các tác giả đối thoại với nhau',
        en: 'Grouping Sources by Theme Instead of Listing',
      },
      subtitle: {
        vi: 'converge, diverge, corroborate, juxtapose',
        en: 'Turn "Author A wrote X; Author B wrote Y" into real academic synthesis',
      },
      goal: {
        vi: 'Tổ chức đoạn tổng quan tài liệu theo trục chủ đề, chỉ ra điểm đồng thuận (converge), phân kỳ (diverge) và đối chiếu (juxtapose) giữa nhiều nguồn.',
        en: 'Structure literature synthesis around themes, mapping where studies converge, diverge, and corroborate one another.',
      },
      intro: {
        vi: 'Lỗi phổ biến ở tổng quan tài liệu (literature review) là viết dạng danh sách mua sắm: đoạn 1 tóm tắt tác giả A, đoạn 2 tóm tắt tác giả B. Tổng hợp C1 gom các nguồn theo chủ đề và để chúng đối thoại trực tiếp trong cùng một đoạn văn!',
        en: 'Weak literature reviews read like a laundry list: paragraph one on Study A, paragraph two on Study B. C1 synthesis groups sources by theme so scholars speak to one another.',
      },
      vocab: [
        {
          en: 'converge',
          ipa: '/kənˈvɜːrdʒ/',
          vi: 'hội tụ, gặp nhau ở cùng một kết luận từ nhiều hướng độc lập',
          example: 'Studies from three continents converge on the finding that early reading habits predict vocabulary breadth.',
          exampleVi: 'Các nghiên cứu từ ba châu lục hội tụ ở phát hiện rằng thói quen đọc sớm dự báo độ rộng vốn từ.',
        },
        {
          en: 'diverge',
          ipa: '/daɪˈvɜːrdʒ/',
          vi: 'phân kỳ, tách hướng bất đồng về nguyên nhân hoặc mức độ tác động',
          example: 'Economists agree on rising housing costs, yet diverge sharply over whether zoning reform alone lowers rents.',
          exampleVi: 'Các nhà kinh tế đồng thuận về giá nhà tăng nhưng phân kỳ rõ rệt về việc liệu cải cách quy hoạch đơn thuần có hạ được tiền thuê.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố chéo, xác nhận thêm cho độ tin cậy của kết quả khác',
          example: 'Satellite air-quality readings corroborate ground-sensor spikes recorded near freight highways.',
          exampleVi: 'Dữ liệu chất lượng không khí từ vệ tinh xác nhận chéo cho các đỉnh ô nhiễm cảm biến mặt đất đo được gần cao tốc chở hàng.',
        },
        {
          en: 'juxtapose',
          ipa: '/ˌdʒʌk.stəˈpoʊz/',
          vi: 'đặt cạnh nhau để làm nổi bật điểm tương đồng hoặc tương phản',
          example: 'Juxtaposing Nordic and East Asian childcare policies exposes contrasting assumptions about parental leave.',
          exampleVi: 'Việc đặt cạnh nhau chính sách chăm sóc trẻ Bắc Âu và Đông Á phơi bày những giả định trái ngược về nghỉ phép nuôi con.',
        },
      ],
      patterns: [
        {
          en: 'While field trials [converge] on short-term engagement gains and [corroborate] survey trends, scholars [diverge] once longitudinal data are [juxtaposed].',
          vi: 'Trong khi các thử nghiệm thực địa [hội tụ] về mức tăng gắn kết ngắn hạn và [xác nhận chéo] xu hướng khảo sát, giới học giả lại [phân kỳ] khi dữ liệu dài hạn được [đặt cạnh nhau].',
        },
      ],
      pronunciation: [
        {
          sound: 'converge /kənˈvɜːrdʒ/ · juxtapose /ˌdʒʌk.stəˈpoʊz/',
          ipa: '/kənˈvɜːrdʒ · ˌdʒʌk.stəˈpoʊz/',
          tip: {
            vi: 'Giữ âm /dʒ/ cuối ở "converge/diverge" và nhấn âm cuối POZE trong "juxtapose".',
            en: 'Finish "converge/diverge" with a crisp /dʒ/ and stress POZE in "juxtapose".',
          },
          example: 'converge · diverge · corroborate · juxtapose',
        },
      ],
      audioLines: [
        'A literature review should never read like isolated book reports stacked end to end.',
        'Lead each paragraph with a shared theme and show where multiple studies converge.',
        'Then signal clearly where findings diverge because of sample age, geography, or method.',
        'When you juxtapose two contrasting papers in one sentence, your analysis comes alive.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một câu tổng hợp gộp 2 luồng nghiên cứu dùng "converge" và "diverge".',
          en: 'Listen and record one synthesis sentence linking multiple studies using "converge" and "diverge".',
        },
      ],
      voicePromptEn: 'Although clinical and workplace studies converge on stress reduction, their outcomes diverge when irregular shift schedules are juxtaposed.',
      voicePromptVi: 'Dù nghiên cứu lâm sàng và công sở hội tụ về hiệu quả giảm căng thẳng, kết quả lại phân kỳ khi đặt lịch làm việc theo ca thất thường cạnh nhau.',
      nextDayTeaser: {
        vi: 'Ngày 4: Lồng trích dẫn ngắn mượt mà vào dòng văn bản (Seamless Quotations)!',
        en: 'Day 4: Embedding short quotes seamlessly without breaking sentence flow!',
      },
    },
    {
      dayNumber: 4,
      slug: 'integrating-quotations-seamlessly',
      title: {
        vi: 'Lồng trích dẫn ngắn tự nhiên vào mạch câu học thuật',
        en: 'Embedding Short Quotes Without Breaking Flow',
      },
      subtitle: {
        vi: 'embed, contextualize, excerpt, attribution',
        en: 'Weave exact keywords into your grammar instead of dropping orphan quotes',
      },
      goal: {
        vi: 'Biết khi nào nên giữ trích dẫn ngắn nguyên văn, đặt ngữ cảnh trước trích dẫn (contextualize) và lồng gọn vào cấu trúc ngữ pháp của chính bạn.',
        en: 'Contextualize and embed concise quoted phrases grammatically into your own sentences with clean attribution.',
      },
      intro: {
        vi: 'Một lỗi hay gặp là "trích dẫn rơi tự do" (dropped quote): ném nguyên một câu dài của người khác đứng chơ vơ giữa đoạn văn. Chuẩn C1 chỉ trích những cụm từ đắt giá nhất (excerpt), đặt ngữ cảnh trước và lồng (embed) mượt mà vào đúng ngữ pháp câu của bạn.',
        en: 'Dropping a whole unintroduced sentence in quotation marks interrupts your rhythm. C1 writers contextualize brief excerpts and embed them smoothly into their own grammar.',
      },
      vocab: [
        {
          en: 'embed',
          ipa: '/ɪmˈbed/',
          vi: 'lồng ghép khít vào bên trong cấu trúc câu văn của chính mình',
          example: 'Embed three- or four-word phrases from interviews inside your analytical sentences.',
          exampleVi: 'Hãy lồng những cụm ba đến bốn từ từ bài phỏng vấn vào ngay bên trong câu phân tích của bạn.',
        },
        {
          en: 'contextualize',
          ipa: '/kənˈtek.stʃu.ə.laɪz/',
          vi: 'đặt vào bối cảnh rõ ràng (ai nói, trong tình huống nào, vì mục đích gì)',
          example: 'Always contextualize a historical excerpt before analyzing its rhetorical impact.',
          exampleVi: 'Luôn đặt một đoạn trích lịch sử vào đúng bối cảnh trước khi phân tích hiệu ứng tu từ của nó.',
        },
        {
          en: 'excerpt',
          ipa: '/ˈek.sɜːrpt/',
          vi: 'đoạn trích ngắn được chọn lọc từ văn bản dài hơn',
          example: 'Trim long block quotes down to the single excerpt that carries memorable phrasing.',
          exampleVi: 'Rút gọn các đoạn trích dài xuống đúng phần trích ngắn mang cách diễn đạt đắt giá nhất.',
        },
        {
          en: 'attribution',
          ipa: '/ˌæt.rəˈbjuː.ʃən/',
          vi: 'sự ghi nhận nguồn tác giả rõ ràng, chính xác',
          example: 'Clear attribution lets readers verify whether an insight belongs to you or to a cited source.',
          exampleVi: 'Ghi nguồn rõ ràng giúp người đọc kiểm chứng đâu là nhận định của bạn và đâu là của tài liệu trích dẫn.',
        },
      ],
      patterns: [
        {
          en: 'After [contextualizing] the report, [embed] only the sharpest [excerpt] inside your own syntax alongside transparent [attribution].',
          vi: 'Sau khi [đặt bối cảnh] cho báo cáo, chỉ [lồng ghép] [đoạn trích] sắc nhất vào cú pháp của bạn kèm [ghi nguồn] minh bạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'excerpt /ˈek.sɜːrpt/ · attribution /ˌæt.rəˈbjuː.ʃən/',
          ipa: '/ˈek.sɜːrpt · ˌæt.rəˈbjuː.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu EK trong danh từ "excerpt" và âm BYOO trong "attribution".',
            en: 'Stress EK in the noun "excerpt" and BYOO in "attribution".',
          },
          example: 'embed · contextualize · excerpt · attribution',
        },
      ],
      audioLines: [
        'Dropping an unintroduced full-sentence quote forces readers to do your interpretive work.',
        'Instead, contextualize who is speaking and why that specific phrase matters right now.',
        'Embed a short, vivid excerpt directly into your clause so grammar and punctuation flow as one.',
        'Consistent attribution protects academic integrity while keeping your authorial voice in charge.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói một câu có lồng cụm trích dẫn ngắn kèm ngữ cảnh và tên tác giả.',
          en: 'Listen and record one sentence that contextualizes a speaker and smoothly embeds a short quoted phrase.',
        },
      ],
      voicePromptEn: 'Contextualizing the mayor’s speech lets you embed a short excerpt with clean attribution rather than dropping a whole paragraph.',
      voicePromptVi: 'Đặt bài phát biểu của thị trưởng vào bối cảnh giúp bạn lồng ghép một đoạn trích ngắn kèm ghi nguồn rõ ràng thay vì chép cả đoạn dài.',
      nextDayTeaser: {
        vi: 'Ngày 5: Nhận diện & Diệt trừ "Patchwriting" (Paraphrase nửa mùa dễ dính đạo văn)!',
        en: 'Day 5: Spotting and eliminating patchwriting before submission!',
      },
    },
    {
      dayNumber: 5,
      slug: 'eliminating-patchwriting-and-plagiarism',
      title: {
        vi: 'Nhận diện & Xóa bỏ "Patchwriting" (Đạo văn chắp vá vô tình)',
        en: 'Spotting & Eliminating Patchwriting',
      },
      subtitle: {
        vi: 'plagiarism, paraphrase, autonomous, unattributed',
        en: 'Build genuine distance from the source text so your writing stays clean',
      },
      goal: {
        vi: 'Nhận ra bẫy "patchwriting" (giữ khung câu gốc, chỉ đổi vài từ) và biết quy trình tách rời văn bản gốc để tạo bản paraphrase độc lập hoàn toàn.',
        en: 'Spot accidental patchwriting and follow a clean source-free drafting workflow for original synthesis.',
      },
      intro: {
        vi: 'Rất nhiều học viên không hề có ý gian lận nhưng vẫn bị phần mềm kiểm tra đạo văn báo đỏ vì "patchwriting" — chép khung câu gốc rồi vá vài từ đồng nghĩa và quên ghi nguồn (unattributed). Hôm nay bạn khóa chặt quy trình viết độc lập (autonomous).',
        en: 'Many diligent writers trigger plagiarism flags unintentionally through patchwriting—stitching source syntax with swapped synonyms. Today you master an autonomous, clean-room drafting habit.',
      },
      vocab: [
        {
          en: 'plagiarism',
          ipa: '/ˈpleɪ.dʒə.rɪ.zəm/',
          vi: 'đạo văn, sử dụng ý tưởng hoặc câu chữ của người khác mà không ghi nguồn hợp lệ',
          example: 'Even accidental plagiarism undermines credibility in university dissertations and policy reports.',
          exampleVi: 'Ngay cả đạo văn vô ý cũng làm suy giảm uy tín trong luận văn đại học và báo cáo chính sách.',
        },
        {
          en: 'paraphrase',
          ipa: '/ˈper.ə.freɪz/',
          vi: 'diễn giải lại bằng lời và cấu trúc câu mới nhưng giữ nguyên ý nguồn',
          example: 'A clean paraphrase alters clause order, active-passive voice, and phrasing simultaneously.',
          exampleVi: 'Một bản paraphrase sạch sẽ thay đổi đồng thời trật tự mệnh đề, thể chủ động–bị động và cách chọn từ.',
        },
        {
          en: 'autonomous',
          ipa: '/ɔːˈtɑː.nə.məs/',
          vi: 'độc lập, tự chủ (không phụ thuộc vào khung câu của tài liệu gốc)',
          example: 'Drafting from brief keyword notes produces autonomous prose free from source-sentence echoes.',
          exampleVi: 'Soạn nháp từ ghi chú từ khóa ngắn tạo ra văn phong độc lập, thoát khỏi dư âm câu gốc.',
        },
        {
          en: 'unattributed',
          ipa: '/ˌʌn.əˈtrɪb.jə.t̬ɪd/',
          vi: 'không ghi nguồn tác giả, bỏ sót trích dẫn nguồn gốc',
          example: 'Paraphrasing an original statistical claim without citation still counts as unattributed borrowing.',
          exampleVi: 'Paraphrase một nhận định thống kê độc đáo mà không trích dẫn vẫn bị tính là vay mượn không ghi nguồn.',
        },
      ],
      patterns: [
        {
          en: 'Even a well-worded [paraphrase] becomes [unattributed] [plagiarism] if it lacks a citation or fails to stay structurally [autonomous] from the original.',
          vi: 'Ngay cả một câu [paraphrase] trau chuốt cũng trở thành [đạo văn] [thiếu ghi nguồn] nếu thiếu trích dẫn hoặc không giữ được sự [độc lập] về cấu trúc với bản gốc.',
        },
      ],
      pronunciation: [
        {
          sound: 'plagiarism /ˈpleɪ.dʒə.rɪ.zəm/ · autonomous /ɔːˈtɑː.nə.məs/',
          ipa: '/ˈpleɪ.dʒə.rɪ.zəm · ɔːˈtɑː.nə.məs/',
          tip: {
            vi: 'Nhấn âm đầu PLAY trong "plagiarism" (PLAY-juh-riz-um) và âm TON trong "autonomous".',
            en: 'Stress PLAY in "plagiarism" (PLAY-juh-riz-um) and TON in "autonomous".',
          },
          example: 'plagiarism · paraphrase · autonomous · unattributed',
        },
      ],
      audioLines: [
        'Patchwriting happens when you stare at an open paragraph and type sentence by sentence beside it.',
        'Even after swapping five synonyms, the borrowed skeleton triggers plagiarism alerts.',
        'Break the habit by extracting bulleted concepts, closing the source, and drafting autonomous prose.',
        'Finally, pair every paraphrase with a citation so zero borrowed ideas remain unattributed.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói lại quy trình 3 bước để tránh "patchwriting" khi làm bài tiểu luận.',
          en: 'Listen and summarize aloud the three-step workflow that prevents patchwriting and unattributed borrowing.',
        },
      ],
      voicePromptEn: 'Drafting from brief keyword notes creates autonomous prose, while citing every paraphrase prevents unattributed plagiarism.',
      voicePromptVi: 'Viết nháp từ ghi chú từ khóa tạo ra văn phong độc lập, còn trích nguồn mọi bản paraphrase giúp tránh đạo văn do thiếu ghi nguồn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Paraphrase & Tổng hợp nhanh không vấp!',
        en: 'Day 6: 8-second Speed Drill — clean recasting and source synthesis!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week390-paraphrase-synthesis-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Paraphrase sạch & Tổng hợp nguồn chính xác',
        en: 'Speed Drill: Clean Recasting & Source Attribution',
      },
      subtitle: {
        vi: 'extrapolate, dispute, consensus, conflate',
        en: 'Synthesize and recast tricky academic claims in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh để nhận diện lỗi gộp sai nguồn (conflate), suy diễn quá đà (extrapolate) và diễn đạt lại chuẩn xác sự đồng thuận học thuật.',
        en: 'Spot conflation and over-extrapolation quickly while recasting source consensus cleanly in 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 390! Bạn sẽ gặp những lỗi thường thấy khi tổng hợp tài liệu như đánh đồng hai khái niệm khác nhau (conflate) hoặc suy rộng quá mức dữ liệu (extrapolate). Phản xạ gọn trong 8 giây!',
        en: 'Time for Week 390 Speed Drill! Spot conflated terms and unsupported extrapolations fast, and recast source consensus within 8 seconds.',
      },
      vocab: [
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'suy rộng, ngoại suy từ mẫu dữ liệu nhỏ ra bối cảnh lớn hơn',
          example: 'Researchers caution readers not to extrapolate lab-mouse results directly onto human diets.',
          exampleVi: 'Các nhà nghiên cứu cảnh báo người đọc không nên ngoại suy trực tiếp kết quả trên chuột thí nghiệm sang chế độ ăn của người.',
        },
        {
          en: 'dispute',
          ipa: '/dɪˈspjuːt/',
          vi: 'tranh chấp, phản bác tính chính xác của một kết luận hoặc số liệu',
          example: 'Two urban-planning journals dispute the claim that wider lanes ease long-term congestion.',
          exampleVi: 'Hai tạp chí quy hoạch đô thị phản bác nhận định rằng mở rộng làn xe giúp giảm ùn tắc dài hạn.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận rộng rãi của đa số chuyên gia trong lĩnh vực',
          example: 'Scientific consensus attributes accelerated glacial melt primarily to human greenhouse emissions.',
          exampleVi: 'Sự đồng thuận khoa học quy nguyên nhân chính của băng tan nhanh cho phát thải khí nhà kính từ con người.',
        },
        {
          en: 'conflate',
          ipa: '/kənˈfleɪt/',
          vi: 'đánh đồng, gộp nhầm hai khái niệm hoặc nguồn dữ liệu riêng biệt làm một',
          example: 'Careful reviewers never conflate short-term screen fatigue with permanent cognitive decline.',
          exampleVi: 'Người tổng hợp tài liệu cẩn thận không bao giờ đánh đồng sự mỏi mắt ngắn hạn do màn hình với suy giảm nhận thức vĩnh viễn.',
        },
      ],
      patterns: [
        {
          en: 'Although a broad [consensus] exists, reviewers must not [conflate] separate variables or [extrapolate] beyond what the cited studies [dispute] or confirm.',
          vi: 'Dù có một [sự đồng thuận] rộng rãi, người viết không được [đánh đồng] các biến số tách biệt hay [suy rộng] vượt quá những gì tài liệu trích dẫn xác nhận hoặc [phản bác].',
        },
      ],
      pronunciation: [
        {
          sound: 'extrapolate /ɪkˈstræp.ə.leɪt/ · conflate /kənˈfleɪt/',
          ipa: '/ɪkˈstræp.ə.leɪt · kənˈfleɪt/',
          tip: {
            vi: 'Nhấn âm STRAP trong "extrapolate" và âm FLATE trong "conflate".',
            en: 'Stress STRAP in "extrapolate" and FLATE in "conflate".',
          },
          example: 'extrapolate · dispute · consensus · conflate',
        },
      ],
      audioLines: [
        'Clean synthesis honors the exact boundary of each study before connecting them.',
        'Never conflate correlation noted by one author with causation claimed by another.',
        'Be equally alert when someone tries to extrapolate a local survey into a universal consensus.',
        'Put your source-checking reflexes to work on today’s three 8-second drills.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu để rèn phản xạ paraphrase và giữ độ trung thực với nguồn.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each to sharpen faithful paraphrasing.',
        },
      ],
      voicePromptEn: 'Even where scholarly consensus is strong, writers must never conflate separate metrics or extrapolate beyond the evidence.',
      voicePromptVi: 'Ngay cả khi đồng thuận học thuật rất rõ, người viết không bao giờ được đánh đồng các chỉ số riêng hay ngoại suy vượt quá bằng chứng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai rà soát chương Tổng quan tài liệu cùng Giáo sư hướng dẫn Lin!',
        en: 'Day 7: Role-play a literature review check-in with Advisor Lin!',
      },
      speedDrill: [
        {
          id: 'w390-sd1',
          promptEn: 'A student paraphrases "Solar subsidies may reduce bills in sunny states" as "Solar subsidies cut everyone’s bills nationwide." Catch the error.',
          promptVi: 'Một sinh viên paraphrase "Trợ cấp điện mặt trời có thể giảm hóa đơn ở các bang nhiều nắng" thành "Trợ cấp cắt giảm hóa đơn toàn quốc." Chỉ ra lỗi.',
          sampleAnswerEn: 'That paraphrase distorts fidelity by dropping the "may" hedge and extrapolating a regional finding nationwide.',
          sampleAnswerVi: 'Câu paraphrase đó làm sai lệch độ trung thực vì bỏ mất từ rào đón "có thể" và ngoại suy phát hiện vùng sang cả nước.',
          targetSeconds: 8,
        },
        {
          id: 'w390-sd2',
          promptEn: 'A draft runs: "Smith (2022) studied sleep. Next, Kim (2023) studied sleep. Next, Ali (2024) studied sleep." Fix the structure.',
          promptVi: 'Bản nháp viết: "Smith (2022) nghiên cứu giấc ngủ. Tiếp theo Kim (2023) nghiên cứu giấc ngủ..." Sửa lỗi cấu trúc này.',
          sampleAnswerEn: 'Group those citations by theme—state where their findings converge, then juxtapose where their conclusions diverge.',
          sampleAnswerVi: 'Hãy gộp các trích dẫn theo chủ đề—nêu nơi kết quả hội tụ rồi đặt cạnh nhau chỗ kết luận phân kỳ.',
          targetSeconds: 8,
        },
        {
          id: 'w390-sd3',
          promptEn: 'Someone copies a researcher’s exact sentence structure, swapping only four adjectives, and skips the citation. Name both problems fast.',
          promptVi: 'Ai đó chép y khung câu của tác giả, chỉ đổi bốn tính từ và bỏ qua trích dẫn. Gọi tên hai lỗi ngay.',
          sampleAnswerEn: 'That is unattributed patchwriting—recast the syntax autonomously from keyword notes and add clear attribution.',
          sampleAnswerVi: 'Đó là lỗi chép vá thiếu ghi nguồn (unattributed patchwriting)—hãy tái cấu trúc cú pháp độc lập từ ghi chú từ khóa và ghi nguồn rõ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week390-literature-review-advisor-roleplay',
      title: {
        vi: 'Nhập vai: Rà soát Tổng quan Tài liệu cùng Cố vấn học thuật',
        en: 'Role-Play: Literature Review Check-In with Advisor Lin',
      },
      subtitle: {
        vi: 'synthesize, disparity, substantiate, reconcile',
        en: '6-turn academic source review with Advisor Lin',
      },
      goal: {
        vi: 'Thảo luận tự tin về cách paraphrase sạch, chọn động từ dẫn nguồn, hòa giải các nghiên cứu trái chiều và giữ tính trung thực học thuật.',
        en: 'Discuss paraphrasing hygiene, thematic synthesis, and conflicting evidence fluently with an academic advisor.',
      },
      intro: {
        vi: 'Bạn đang họp định kỳ với Cố vấn học thuật Lin để rà lại chương Tổng quan tài liệu (Literature Review) về tác động của tuần làm việc 4 ngày. Hãy chứng minh các trích dẫn của bạn sạch, trung thực và đối thoại chặt chẽ!',
        en: 'You are meeting Advisor Lin to review your literature synthesis on four-day workweeks. Show that your paraphrasing is autonomous, faithful, and thematically structured!',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp nhiều nguồn riêng lẻ thành một bức tranh mạch lạc mới',
          example: 'Good scholars synthesize opposing trials to reveal what conditions explain the difference.',
          exampleVi: 'Học giả giỏi biết tổng hợp các thử nghiệm đối lập để chỉ ra điều kiện nào giải thích sự khác biệt.',
        },
        {
          en: 'disparity',
          ipa: '/dɪˈsper.ə.t̬i/',
          vi: 'sự chênh lệch hoặc bất nhất đáng kể giữa hai kết quả hay nhóm đối tượng',
          example: 'Differences in shift length explain the disparity between hospital and office productivity scores.',
          exampleVi: 'Sự khác biệt về độ dài ca làm giải thích độ chênh lệch giữa điểm năng suất ở bệnh viện và văn phòng.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'cung cấp chứng cứ xác thực để củng cố cho một nhận định tổng hợp',
          example: 'Payroll logs substantiate the claim that overtime hours fell during the pilot.',
          exampleVi: 'Nhật ký bảng lương củng cố chứng cứ cho nhận định rằng giờ làm thêm đã giảm trong giai đoạn thí điểm.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'hòa giải, lý giải hợp lý hai kết quả tưởng như mâu thuẫn nhau',
          example: 'Focusing on staffing ratios helps reconcile two seemingly contradictory hospital studies.',
          exampleVi: 'Tập trung vào tỷ lệ nhân sự giúp lý giải hòa giải hai nghiên cứu bệnh viện tưởng như mâu thuẫn.',
        },
      ],
      patterns: [
        {
          en: 'To [synthesize] these reports cleanly, I [reconcile] the [disparity] across sectors and [substantiate] each theme with autonomous paraphrases.',
          vi: 'Để [tổng hợp] các báo cáo này sạch sẽ, tôi [hòa giải] [sự chênh lệch] giữa các ngành và [củng cố] từng chủ đề bằng những câu paraphrase độc lập.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · reconcile /ˈrek.ən.saɪl/',
          ipa: '/ˈsɪn.θə.saɪz · ˈrek.ən.saɪl/',
          tip: {
            vi: 'Đọc rõ âm /θ/ đầu lưỡi ở "synthesize" và âm cuối /saɪl/ trong "reconcile".',
            en: 'Keep a crisp /θ/ in "synthesize" and end "reconcile" clearly on /saɪl/.',
          },
          example: 'synthesize · disparity · substantiate · reconcile',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Advisor Lin',
          text: 'Your literature draft reads smoothly—did you paraphrase straight from the PDFs or work from notes?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I extracted keyword notes first, closed the PDFs, and recast every claim autonomously to avoid patchwriting.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Advisor Lin',
          text: 'Smart workflow. How did you handle the tech-firm trials versus the hospital staffing studies?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Instead of listing them separately, I grouped them by theme—showing where they converge on burnout and diverge on output.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Advisor Lin',
          text: 'That disparity is important. Did you check that your reporting verbs match each paper’s tone?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—I used "posit" for exploratory models, "contend" for policy papers, and embedded short excerpts with full attribution.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt rà soát tổng quan tài liệu với Cố vấn Lin và thu âm 1 phút giải thích quy trình paraphrase sạch của bạn.',
          en: 'Complete all 6 advisor check-in turns with Lin and record a 1-minute summary of your clean synthesis process.',
        },
      ],
      voicePromptEn: 'To synthesize conflicting studies cleanly, I recast paraphrases autonomously, reconcile sector disparities, and keep attribution exact.',
      voicePromptVi: 'Để tổng hợp các nghiên cứu trái chiều sạch sẽ, tôi tái cấu trúc paraphrase độc lập, lý giải độ chênh giữa các ngành và giữ ghi nguồn chuẩn xác.',
      nextDayTeaser: {
        vi: 'Tuần 391: Biên tập văn bản — Cắt từ thừa & Nâng độ sắc nét câu văn!',
        en: 'Week 391: Editing for Clarity, Concision & Flow!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp rà soát chương Tổng quan tài liệu cùng Cố vấn học thuật Lin về tính trung thực trích dẫn và tổng hợp chủ đề.',
          en: 'Literature review check-in with Advisor Lin on paraphrasing hygiene, reporting verbs, and thematic synthesis.',
        },
        partnerName: 'Advisor Lin',
        learnerRole: 'Học viên Nghiên cứu (Graduate Writer)',
        lines: [
          {
            speaker: 'partner',
            en: 'I ran your draft through our citation check and saw zero similarity flags. How did you keep your paraphrases so clean?',
            vi: 'Tôi đã chạy kiểm tra trùng lặp bài nháp của bạn và không thấy cảnh báo nào. Bạn giữ các câu paraphrase sạch như vậy bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'I closed the original papers and recast every idea from brief notes, ensuring autonomous syntax and strict fidelity without verbatim patchwriting.',
            vi: 'Tôi đóng tài liệu gốc lại và tái cấu trúc từng ý từ ghi chú ngắn, đảm bảo cú pháp độc lập và độ trung thực nghiêm ngặt mà không chép vá nguyên văn.',
            hint: {
              vi: 'Dùng "recast", "autonomous", "fidelity" và "verbatim".',
              en: 'Use "recast", "autonomous", "fidelity", and "verbatim".',
            },
          },
          {
            speaker: 'partner',
            en: 'Great discipline. Notice how section two compares tech-sector pilots with hospital trials—how did you avoid a laundry-list summary?',
            vi: 'Kỷ luật tốt đấy. Phần hai so sánh thí điểm ngành công nghệ với thử nghiệm bệnh viện—bạn tránh lối tóm tắt liệt kê bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'I synthesized them by theme, highlighting where burnout findings converge while reconciling the productivity disparity across shift schedules.',
            vi: 'Tôi tổng hợp theo chủ đề, nêu rõ chỗ kết quả giảm kiệt sức hội tụ đồng thời lý giải độ chênh lệch năng suất giữa các lịch làm theo ca.',
            hint: {
              vi: 'Dùng "synthesized", "converge", "reconciling" và "disparity".',
              en: 'Use "synthesized", "converge", "reconciling", and "disparity".',
            },
          },
          {
            speaker: 'partner',
            en: 'Clear structure. One last check: did you accidentally conflate any exploratory models with established consensus?',
            vi: 'Cấu trúc rõ rồi. Kiểm tra cuối: bạn có vô tình đánh đồng mô hình thăm dò nào với đồng thuận đã xác lập không?',
          },
          {
            speaker: 'learner',
            en: 'Not at all—I used "posit" for tentative models, "contend" for policy arguments, and embedded one short excerpt with full attribution.',
            vi: 'Không hề ạ—tôi dùng "posit" cho các mô hình bước đầu, "contend" cho lập luận chính sách và lồng một đoạn trích ngắn kèm ghi nguồn đầy đủ.',
            hint: {
              vi: 'Dùng "posit", "contend", "embedded", "excerpt" và "attribution".',
              en: 'Use "posit", "contend", "embedded", "excerpt", and "attribution".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_391 = buildWeekLessons({
  weekNumber: 391,
  level: 'Level B2→C1',
  weekTitleVi: 'Biên tập văn bản: Cắt từ thừa & Nâng độ sắc nét câu văn',
  weekTitleEn: 'Editing for Clarity, Concision & Flow',
  days: [
    {
      dayNumber: 1,
      slug: 'cutting-wordiness-and-circumlocution',
      title: {
        vi: 'Cắt từ thừa & Lối nói vòng vo (Circumlocution) để câu văn gọn sắc',
        en: 'Cutting Fluff, Redundancy & Wordy Padding',
      },
      subtitle: {
        vi: 'concise, redundant, circumlocution, streamline',
        en: 'Say more with thirty percent fewer words in C1 prose',
      },
      goal: {
        vi: 'Nhận diện và cắt bỏ cụm đệm sáo rỗng ("in order to", "due to the fact that", "at this point in time") để giữ câu văn cô đọng, giàu năng lượng.',
        en: 'Eliminate redundant modifiers and empty filler phrases to make prose crisp and energetic.',
      },
      intro: {
        vi: 'Nhiều người học B2 nhầm tưởng viết dài và nhồi cụm từ rườm rà là "trang trọng". Thực chất, văn phong C1 xuất sắc luôn cô đọng (concise): cắt bỏ sự lặp thừa (redundant) và lối nói vòng vo (circumlocution) để ý chính bật sáng ngay.',
        en: 'B2 writers often mistake wordy padding for sophistication. True C1 elegance is concise—cutting redundant clutter and circumlocution so every word pulls its weight.',
      },
      vocab: [
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'cô đọng, ngắn gọn nhưng đầy đủ ý sâu sắc',
          example: 'Replacing "due to the fact that" with "because" makes policy memos instantly more concise.',
          exampleVi: 'Thay cụm "do thực tế là bởi vì" bằng "bởi vì" giúp bản ghi nhớ chính sách lập tức cô đọng hơn.',
        },
        {
          en: 'redundant',
          ipa: '/rɪˈdʌn.dənt/',
          vi: 'dư thừa, lặp lại nghĩa đã có sẵn trong từ đi kèm',
          example: 'Phrases like "past history" and "final outcome" contain redundant modifiers you can cut safely.',
          exampleVi: 'Các cụm như "lịch sử quá khứ" hay "kết cục cuối cùng" chứa từ bổ nghĩa dư thừa có thể cắt bỏ gọn.',
        },
        {
          en: 'circumlocution',
          ipa: '/ˌsɜːr.kəm.loʊˈkjuː.ʃən/',
          vi: 'lối diễn đạt vòng vo rườm rà thay vì nói thẳng ý chính',
          example: 'Cut circumlocution such as "it is worth noting the possibility that" down to "notably".',
          exampleVi: 'Hãy cắt lối nói vòng vo như "đáng chú ý khả năng là" xuống gọn thành "đáng chú ý".',
        },
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh gọn, sắp xếp lại cho trơn tru và hiệu quả hơn',
          example: 'Good line editors streamline clunky transitions without sacrificing technical nuance.',
          exampleVi: 'Biên tập viên giỏi biết tinh gọn các câu chuyển ý cồng kềnh mà không làm mất sắc thái chuyên môn.',
        },
      ],
      patterns: [
        {
          en: 'To [streamline] bloated drafts, trim [redundant] pairs and replace [circumlocution] with one [concise] verb.',
          vi: 'Để [tinh gọn] bản nháp phình to, hãy cắt các cặp từ [dư thừa] và thay [lối nói vòng vo] bằng một động từ [cô đọng].',
        },
      ],
      pronunciation: [
        {
          sound: 'concise /kənˈsaɪs/ · circumlocution /ˌsɜːr.kəm.loʊˈkjuː.ʃən/',
          ipa: '/kənˈsaɪs · ˌsɜːr.kəm.loʊˈkjuː.ʃən/',
          tip: {
            vi: 'Nhấn âm SAIS trong "concise" và âm KYOO trong "circumlocution".',
            en: 'Stress SAIS in "concise" and KYOO in "circumlocution".',
          },
          example: 'concise · redundant · circumlocution · streamline',
        },
      ],
      audioLines: [
        'Every unnecessary word in a sentence acts like static on a clear radio broadcast.',
        'Watch for redundant pairs such as "completely eliminate" or "advance planning" during revision.',
        'Whenever you spot circumlocution like "in the event that," swap it cleanly for "if."',
        'Cutting filler helps you streamline complex arguments without losing a drop of nuance.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đọc gọn lại câu dài dòng: "Due to the fact that there is a high level of traffic at this point in time, we are delayed."',
          en: 'Listen and record a streamlined version of: "Due to the fact that there is a high level of traffic at this point in time, we are delayed."',
        },
      ],
      voicePromptEn: 'Streamlining a draft means cutting redundant modifiers and circumlocution until every concise sentence lands cleanly.',
      voicePromptVi: 'Tinh gọn bản nháp nghĩa là cắt bỏ từ bổ nghĩa dư thừa và lối nói vòng vo cho đến khi từng câu cô đọng chạm đích gọn gàng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Khôi phục Động từ mạnh & Chủ thể hành động rõ ràng + Bài kiểm tra nghe!',
        en: 'Day 2: Restoring strong active verbs and clear agency—plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'active-verbs-and-clear-agency',
      title: {
        vi: 'Thức tỉnh câu văn: Động từ hành động mạnh & Chủ thể rõ ràng',
        en: 'Restoring Strong Verbs & Clear Agency',
      },
      subtitle: {
        vi: 'agency, passive, evasive, precise',
        en: 'Convert sluggish "zombie nouns" and vague passives into crisp verbs',
      },
      goal: {
        vi: 'Nghe hiểu cách nhận diện câu bị làm mờ chủ thể (bị động né tránh hoặc danh từ hóa nặng nề) và khôi phục động từ mạnh, chính xác.',
        en: 'Spot nominalizations and agentless passives in drafts and restore active, accountable verbs.',
      },
      intro: {
        vi: 'Khi câu viết "An implementation of the policy was conducted by the team," động từ thật ("implement") bị nhốt vào danh từ hóa (zombie noun) và bị động kéo dài. Hôm nay bạn luyện tai bắt lỗi mờ chủ thể (agency) để câu văn sống động trở lại.',
        en: 'Sentences like "An implementation of the policy was conducted" trap real action inside heavy nouns. Today you train your ear to rescue strong verbs and clear agency.',
      },
      vocab: [
        {
          en: 'agency',
          ipa: '/ˈeɪ.dʒən.si/',
          vi: 'chủ thể thực hiện hành động, vai trò chịu trách nhiệm rõ ràng trong câu',
          example: 'Naming who reviewed the budget restores clear agency to an otherwise vague memo.',
          exampleVi: 'Nêu rõ ai đã rà soát ngân sách giúp khôi phục chủ thể hành động rõ ràng cho bản ghi nhớ vốn mơ hồ.',
        },
        {
          en: 'passive',
          ipa: '/ˈpæs.ɪv/',
          vi: 'bị động, giấu nhẹm hoặc đẩy chủ thể hành động ra sau',
          example: 'Passive phrasing works when the actor is unknown, yet weakens accountability in action plans.',
          exampleVi: 'Cách diễn đạt bị động phù hợp khi không rõ tác nhân, nhưng làm suy yếu trách nhiệm trong kế hoạch hành động.',
        },
        {
          en: 'evasive',
          ipa: '/ɪˈveɪ.sɪv/',
          vi: 'lảng tránh trách nhiệm, nói vòng không chỉ mặt đặt tên',
          example: '"Mistakes were made" is notorious as an evasive line that hides who authorized the error.',
          exampleVi: 'Câu "Sai sót đã xảy ra" khét tiếng là cách nói lảng tránh che giấu ai là người phê duyệt lỗi.',
        },
        {
          en: 'precise',
          ipa: '/prɪˈsaɪs/',
          vi: 'chính xác từng nét nghĩa, dùng đúng một động từ đắt thay cụm chung chung',
          example: 'Swap generic verbs like "make" or "do" for precise verbs such as "audit," "curtail," or "revise."',
          exampleVi: 'Thay các động từ chung chung như "làm" hay "thực hiện" bằng động từ chính xác như "kiểm toán", "cắt giảm" hay "hiệu đính".',
        },
      ],
      patterns: [
        {
          en: 'Converting [evasive], [passive] nouns back into [precise] active verbs immediately restores clarity and [agency].',
          vi: 'Chuyển các danh từ [bị động], [lảng tránh] trở lại thành động từ chủ động [chính xác] sẽ lập tức khôi phục sự rõ ràng và [chủ thể hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'agency /ˈeɪ.dʒən.si/ · precise /prɪˈsaɪs/',
          ipa: '/ˈeɪ.dʒən.si · prɪˈsaɪs/',
          tip: {
            vi: 'Đọc "agency" với âm /dʒ/ (AY-juhn-see) và nhấn âm SAIS (/s/, không phải /z/) trong "precise".',
            en: 'Use a clean /dʒ/ in "agency" and end "precise" with /s/, not /z/.',
          },
          example: 'agency · passive · evasive · precise',
        },
      ],
      audioLines: [
        'Weak drafts often bury action inside heavy nouns like "conducted an evaluation of."',
        'Ask who is actually doing what, then let a precise active verb carry the sentence.',
        'Overusing passive constructions can make reports sound bureaucratic or even evasive.',
        'Restoring human agency cuts word count while making responsibilities unmistakable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ 4 câu phân tích về động từ mạnh, trả lời 3 câu trắc nghiệm và chuyển câu "A decision was made by the committee to reduce costs" sang chủ động sắc nét.',
          en: 'Listen to the verb-editing tips, finish the 3-item quiz, and recast "A decision was made by the committee to reduce costs" actively.',
        },
      ],
      voicePromptEn: 'Replacing evasive passive phrasing with precise active verbs restores human agency and sharpens executive clarity.',
      voicePromptVi: 'Thay cách diễn đạt bị động lảng tránh bằng động từ chủ động chính xác giúp khôi phục chủ thể hành động và làm sắc nét văn bản điều hành.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nhịp chảy đoạn văn — Nguyên tắc "Thông tin cũ trước, thông tin mới sau"!',
        en: 'Day 3: Paragraph cohesion through the Old-Before-New rhythm!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nguyên tắc biên tập động từ và chủ thể hành động, rồi chọn đáp án đúng.',
          en: 'Listen carefully to each editing guideline and select the best option.',
        },
        items: [
          {
            id: 'w391-d2-q1',
            audioText: 'Weak drafts often bury action inside heavy nouns like "conducted an evaluation of."',
            question: {
              vi: 'Ví dụ "conducted an evaluation of" minh họa lỗi văn phong nào?',
              en: 'What writing habit does "conducted an evaluation of" illustrate?',
            },
            options: [
              'Using overly emotional slang in formal writing',
              'Burying a clear action verb inside a heavy noun phrase',
              'Adding too many short active sentences',
              'Omitting citations from an academic essay',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cụm này nhốt động từ "evaluate" vào danh từ nặng nề "evaluation", khiến câu văn ì ạch.',
              en: 'It traps the crisp verb "evaluate" inside a sluggish noun phrase.',
            },
          },
          {
            id: 'w391-d2-q2',
            audioText: 'Overusing passive constructions can make reports sound bureaucratic or even evasive.',
            question: {
              vi: 'Lạm dụng cấu trúc bị động thường tạo ấn tượng gì trong báo cáo?',
              en: 'What impression can overusing passive constructions create?',
            },
            options: [
              'Warm, conversational humor',
              'Bureaucratic stiffness or evasion of responsibility',
              'Faster reading speed for busy executives',
              'Stronger visual imagery',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dùng quá nhiều bị động dễ khiến báo cáo mang vẻ quan liêu hoặc né tránh trách nhiệm.',
              en: 'Excessive passive voice sounds bureaucratic or evasive about who is accountable.',
            },
          },
          {
            id: 'w391-d2-q3',
            audioText: 'Restoring human agency cuts word count while making responsibilities unmistakable.',
            question: {
              vi: 'Lợi ích kép của việc khôi phục chủ thể hành động ("human agency") là gì?',
              en: 'What dual benefit comes from restoring clear agency?',
            },
            options: [
              'It lengthens sentences and adds passive modifiers',
              'It trims word count and clarifies exactly who is responsible',
              'It removes all technical terminology',
              'It avoids naming any teams or departments',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khôi phục chủ thể hành động vừa giúp rút gọn số từ vừa làm rõ ai chịu trách nhiệm.',
              en: 'It reduces word count while making accountability crystal clear.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cohesion-old-before-new-flow',
      title: {
        vi: 'Mạch chảy đoạn văn: Nguyên tắc Cũ-trước Mới-sau (Given-to-New)',
        en: 'Improving Flow with Given-to-New Sentence Rhythm',
      },
      subtitle: {
        vi: 'cohesion, disjointed, bridge, cadence',
        en: 'Link consecutive sentences seamlessly without relying on mechanical connectors',
      },
      goal: {
        vi: 'Áp dụng nguyên tắc "Thông tin đã biết ở đầu câu, thông tin mới ở cuối câu" để tạo liên kết ngầm mượt mà giữa các câu.',
        en: 'Connect sentences organically by placing familiar context first and new emphasis at the end.',
      },
      intro: {
        vi: 'Nhiều đoạn văn tuy đúng ngữ pháp từng câu nhưng đọc lên vẫn rời rạc (disjointed) vì mỗi câu nhảy sang một chủ ngữ hoàn toàn lạ. Nguyên tắc Given-to-New đặt điểm neo quen thuộc ở đầu câu mới để làm cầu nối (bridge) mượt mà tới ý tiếp theo.',
        en: 'Grammatically correct paragraphs still feel disjointed when every sentence starts with an unexpected subject. Placing familiar context first creates an invisible bridge to new information.',
      },
      vocab: [
        {
          en: 'cohesion',
          ipa: '/koʊˈhiː.ʒən/',
          vi: 'tính liên kết bề mặt mượt mà giữa các câu liền kề',
          example: 'Strong cohesion lets readers glide from one sentence to the next without re-reading.',
          exampleVi: 'Tính liên kết chặt chẽ giúp người đọc lướt từ câu này sang câu khác mà không phải đọc lại.',
        },
        {
          en: 'disjointed',
          ipa: '/dɪsˈdʒɔɪn.t̬ɪd/',
          vi: 'rời rạc, đứt gãy mạch liên kết giữa các ý',
          example: 'Abrupt shifts in grammatical subject often make a promising paragraph feel disjointed.',
          exampleVi: 'Việc đổi chủ ngữ ngữ pháp đột ngột thường làm một đoạn văn có ý hay trở nên rời rạc.',
        },
        {
          en: 'bridge',
          ipa: '/brɪdʒ/',
          vi: 'cầu nối ý nghĩa giữa thông tin câu trước và trọng tâm câu sau',
          example: 'Echoing a key concept from the previous clause builds an effortless cognitive bridge.',
          exampleVi: 'Nhắc khéo một khái niệm cốt lõi từ mệnh đề trước tạo nên cầu nối tư duy nhẹ nhàng.',
        },
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu tự nhiên, độ lên xuống êm tai của câu văn khi đọc lên',
          example: 'Reading a draft aloud immediately exposes awkward phrasing and choppy cadence.',
          exampleVi: 'Đọc to bản nháp lập tức phơi bày những chỗ diễn đạt gượng gạo và nhịp điệu khựng cục.',
        },
      ],
      patterns: [
        {
          en: 'When paragraphs feel [disjointed], place familiar terms upfront to [bridge] into new details—boosting both [cohesion] and natural [cadence].',
          vi: 'Khi đoạn văn có cảm giác [rời rạc], hãy đặt khái niệm quen ở đầu để [làm cầu nối] sang chi tiết mới—tăng cả [tính liên kết] lẫn [nhịp điệu] tự nhiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesion /koʊˈhiː.ʒən/ · cadence /ˈkeɪ.dəns/',
          ipa: '/koʊˈhiː.ʒən · ˈkeɪ.dəns/',
          tip: {
            vi: 'Đọc âm /ʒ/ (giống "measure") trong "cohesion" (ko-HEE-zhun), và nhấn âm KAY trong "cadence".',
            en: 'Use /ʒ/ (as in "measure") in "cohesion" and stress KAY in "cadence".',
          },
          example: 'cohesion · disjointed · bridge · cadence',
        },
      ],
      audioLines: [
        'Cohesion is not built by pasting "Moreover" and "Furthermore" onto every sentence.',
        'Instead, notice where a sentence ends—because the new idea introduced there becomes your bridge.',
        'Opening the next sentence with that familiar thread eliminates disjointed leaps.',
        'Once given-to-new flow locks in, your paragraph gains an effortless, authoritative cadence.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện đọc to 2 câu nối tiếp theo nguyên tắc thông tin cũ ở đầu câu hai.',
          en: 'Listen and record two linked sentences where the second opens by echoing the end of the first.',
        },
      ],
      voicePromptEn: 'Given-to-new flow builds an effortless bridge across clauses, fixing disjointed drafts while improving cohesion and cadence.',
      voicePromptVi: 'Mạch chảy từ cũ đến mới tạo cầu nối nhẹ nhàng qua các mệnh đề, sửa bản nháp rời rạc đồng thời nâng độ liên kết và nhịp điệu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tạo lực nhấn bằng Cấu trúc song song (Parallelism) & Đa dạng nhịp câu!',
        en: 'Day 4: Sharpening impact through parallelism and sentence variety!',
      },
    },
    {
      dayNumber: 4,
      slug: 'parallelism-and-sentence-rhythm-variety',
      title: {
        vi: 'Cấu trúc song song (Parallelism) & Nhịp câu dài–ngắn có chủ đích',
        en: 'Sharpening Impact Through Parallelism & Rhythm',
      },
      subtitle: {
        vi: 'parallelism, monotonous, punchy, symmetry',
        en: 'Balance grammatical forms and vary sentence length for rhetorical punch',
      },
      goal: {
        vi: 'Sửa lỗi lệch cấu trúc trong phép liệt kê (faulty parallelism) và phối hợp câu dài phân tích với câu ngắn chốt hạ đầy uy lực (punchy).',
        en: 'Fix faulty parallelism and alternate layered analytical sentences with crisp, punchy statements.',
      },
      intro: {
        vi: 'Nếu mọi câu trong đoạn đều dài 25 chữ với cùng một nhịp, người đọc sẽ mệt mỏi vì đơn điệu (monotonous). Ngược lại, khi bạn phối cấu trúc song song (parallelism) cân xứng rồi hạ màn bằng một câu ngắn sắc lẹm (punchy), thông điệp trở nên khó quên.',
        en: 'Strings of identical twenty-five-word sentences grow monotonous fast. Pairing grammatical symmetry with occasional short, punchy lines keeps readers locked in.',
      },
      vocab: [
        {
          en: 'parallelism',
          ipa: '/ˈper.ə.lel.ɪ.zəm/',
          vi: 'phép song song (các ý ngang hàng dùng chung một dạng thức ngữ pháp)',
          example: 'Clean parallelism—"to clarify goals, trim waste, and track outcomes"—makes lists memorable.',
          exampleVi: 'Cấu trúc song song gọn gàng—"làm rõ mục tiêu, cắt lãng phí và theo dõi kết quả"—giúp danh sách dễ nhớ.',
        },
        {
          en: 'monotonous',
          ipa: '/məˈnɑː.tən.əs/',
          vi: 'đều đều một nhịp, gây nhàm chán thiếu điểm nhấn',
          example: 'Starting five consecutive sentences with "The study also..." creates a monotonous rhythm.',
          exampleVi: 'Mở đầu năm câu liên tiếp bằng "Nghiên cứu cũng..." tạo ra nhịp điệu đơn điệu.',
        },
        {
          en: 'punchy',
          ipa: '/ˈpʌn.tʃi/',
          vi: 'ngắn gọn, sắc bén và đánh thẳng vào trọng tâm',
          example: 'After two layered analytical sentences, drop in a punchy five-word verdict.',
          exampleVi: 'Sau hai câu phân tích nhiều tầng lớp, hãy đặt vào một câu chốt ngắn năm từ thật sắc.',
        },
        {
          en: 'symmetry',
          ipa: '/ˈsɪm.ə.tri/',
          vi: 'tính cân xứng hài hòa giữa các vế đối sánh',
          example: 'Grammatical symmetry sharpens contrasts between upfront cost and long-term value.',
          exampleVi: 'Sự cân xứng ngữ pháp làm sắc nét phép đối chiếu giữa chi phí ban đầu và giá trị dài hạn.',
        },
      ],
      patterns: [
        {
          en: 'Break [monotonous] prose by pairing grammatical [symmetry] and [parallelism] in complex points with one [punchy] closing line.',
          vi: 'Phá vỡ văn phong [đơn điệu] bằng cách kết hợp [tính cân xứng] ngữ pháp và [cấu trúc song song] ở ý phức tạp với một câu kết [ngắn gọn sắc bén].',
        },
      ],
      pronunciation: [
        {
          sound: 'parallelism /ˈper.ə.lel.ɪ.zəm/ · monotonous /məˈnɑː.tən.əs/',
          ipa: '/ˈper.ə.lel.ɪ.zəm · məˈnɑː.tən.əs/',
          tip: {
            vi: 'Nhấn âm đầu PER trong "parallelism" và âm NOT trong "monotonous".',
            en: 'Stress PER in "parallelism" and NOT in "monotonous".',
          },
          example: 'parallelism · monotonous · punchy · symmetry',
        },
      ],
      audioLines: [
        'When listed items switch from nouns to verbs mid-sentence, readers trip over broken symmetry.',
        'Consistent parallelism aligns related ideas effortlessly: "measure clearly, decide fairly, and act swiftly."',
        'Equally vital is rhythm variety—never trap your reader inside a monotonous string of long clauses.',
        'Following a complex explanation with one punchy short sentence creates instant emphasis.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và sửa lại câu liệt kê lệch ngữ pháp: "The program teaches clear writing, how to edit fast, and speaking concisely."',
          en: 'Listen and record a corrected parallel version of: "The program teaches clear writing, how to edit fast, and speaking concisely."',
        },
      ],
      voicePromptEn: 'Clean parallelism and grammatical symmetry break monotonous prose, letting a punchy final line land with real force.',
      voicePromptVi: 'Cấu trúc song song gọn gàng và tính cân xứng ngữ pháp phá vỡ văn phong đơn điệu, giúp câu kết ngắn sắc chạm đích đầy uy lực.',
      nextDayTeaser: {
        vi: 'Ngày 5: Biên tập từ Tổng thể đến Chi tiết — Dám cắt bỏ đoạn thừa (Macro-to-Micro)!',
        en: 'Day 5: Macro-to-micro revision — fixing structure before polishing commas!',
      },
    },
    {
      dayNumber: 5,
      slug: 'macro-editing-structural-revision-first',
      title: {
        vi: 'Biên tập hai tầng: Chỉnh cấu trúc trước, gọt câu chữ sau',
        en: 'Macro-to-Micro Revision: Structure Before Polish',
      },
      subtitle: {
        vi: 'ruthless, structural, digression, coherence',
        en: 'Avoid polishing paragraphs that belong on the cutting-room floor',
      },
      goal: {
        vi: 'Thực hành quy trình biên tập 2 vòng chuẩn chuyên nghiệp: rà mạch logic tổng thể và cắt lạc đề (macro) trước khi chỉnh từ vựng và dấu câu (micro).',
        en: 'Apply a two-pass editing workflow: resolving structural coherence and digressions before line-level polish.',
      },
      intro: {
        vi: 'Sai lầm lớn khi tự biên tập là sửa chính tả ngay từ dòng đầu. Nếu đoạn 3 bị lạc đề (digression), mọi công sức gọt câu ở đó đều uổng phí! Biên tập viên C1 luôn làm vòng cấu trúc (macro) thật quyết liệt (ruthless) trước khi chải chuốt từng chữ.',
        en: 'Polishing commas on a paragraph that belongs deleted wastes precious time. C1 editors run a ruthless structural pass first to lock in coherence before line editing.',
      },
      vocab: [
        {
          en: 'ruthless',
          ipa: '/ˈruːθ.ləs/',
          vi: 'quyết liệt không nương tay (dám cắt bỏ đoạn viết hay nhưng lạc mạch)',
          example: 'Good editors stay ruthless toward favorite anecdotes that distract from the thesis.',
          exampleVi: 'Biên tập viên giỏi luôn quyết liệt cắt bỏ cả những giai thoại tâm đắc nếu chúng làm phân tán khỏi luận điểm chính.',
        },
        {
          en: 'structural',
          ipa: '/ˈstrʌk.tʃɚ.əl/',
          vi: 'thuộc về khung xương, thứ tự sắp xếp và tỷ trọng các phần',
          example: 'A quick reverse outline catches structural flaws before you touch individual adjectives.',
          exampleVi: 'Lập dàn ý ngược nhanh giúp phát hiện lỗi cấu trúc trước khi bạn đụng vào từng tính từ.',
        },
        {
          en: 'digression',
          ipa: '/daɪˈɡreʃ.ən/',
          vi: 'đoạn rẽ nhánh lạc đề làm loãng dòng lập luận chính',
          example: 'Trimming a three-paragraph historical digression sharpened the memo’s urgency immediately.',
          exampleVi: 'Cắt bỏ một đoạn rẽ nhánh lịch sử dài ba đoạn đã lập tức làm tăng tính cấp bách của bản ghi nhớ.',
        },
        {
          en: 'coherence',
          ipa: '/koʊˈhɪr.əns/',
          vi: 'tính mạch lạc logic toàn bài (mọi phần đều phục vụ một mục tiêu chung)',
          example: 'Global coherence improves when every section title explicitly answers the central question.',
          exampleVi: 'Tính mạch lạc toàn bài tăng lên khi mỗi tiêu đề phần đều trả lời trực diện câu hỏi trung tâm.',
        },
      ],
      patterns: [
        {
          en: 'Run a [structural] pass first: stay [ruthless] toward any [digression] so global [coherence] holds before polishing single lines.',
          vi: 'Hãy chạy vòng rà [cấu trúc] trước: giữ thái độ [quyết liệt] với mọi đoạn [lạc đề] để bảo đảm [tính mạch lạc] toàn bài trước khi gọt từng câu.',
        },
      ],
      pronunciation: [
        {
          sound: 'digression /daɪˈɡreʃ.ən/ · coherence /koʊˈhɪr.əns/',
          ipa: '/daɪˈɡreʃ.ən · koʊˈhɪr.əns/',
          tip: {
            vi: 'Nhấn âm GRESH trong "digression" và âm HEAR trong "coherence" (ko-HEER-uns).',
            en: 'Stress GRESH in "digression" and HEAR in "coherence" (ko-HEER-uns).',
          },
          example: 'ruthless · structural · digression · coherence',
        },
      ],
      audioLines: [
        'Line-editing a poorly organized draft is like painting a wall before fixing the foundation.',
        'Start with a reverse outline—summarize each paragraph’s job in five words on the margin.',
        'Be ruthless when spotting a fascinating digression that pulls readers away from your core goal.',
        'Once structural coherence is airtight, word-level polishing becomes fast and deeply satisfying.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt thành tiếng kỹ thuật "reverse outline" (lập dàn ý ngược) để phát hiện đoạn lạc đề.',
          en: 'Listen and explain aloud how a "reverse outline" helps spot digressions and restore structural coherence.',
        },
      ],
      voicePromptEn: 'A structural reverse outline exposes digressions early, letting ruthless cuts restore coherence before any line-level polish.',
      voicePromptVi: 'Dàn ý ngược về cấu trúc giúp lộ diện sớm các đoạn lạc đề, cho phép cắt gọn quyết liệt để khôi phục mạch lạc trước khi gọt từng dòng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Cắt câu rườm rà & Khử mơ hồ tức thì!',
        en: 'Day 6: 8-second Speed Drill — slashing wordiness and ambiguity fast!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week391-concision-editing-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Cắt từ thừa & Khử mơ hồ trong 8 giây',
        en: 'Speed Drill: Slashing Wordiness & Ambiguity',
      },
      subtitle: {
        vi: 'taut, verbose, prune, ambiguity',
        en: 'Tighten bloated sentences into razor-sharp C1 prose under the clock',
      },
      goal: {
        vi: 'Phản xạ nhanh để tỉa gọn (prune) các câu dài dòng (verbose), khử nghĩa mơ hồ (ambiguity) và giữ nhịp câu căng gọn (taut).',
        en: 'Prune verbose sentences and resolve structural ambiguity rapidly within 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill cuối cùng của chặng! Trong 8 giây, hãy biến các câu văn phình to, rườm rà hoặc mơ hồ thành câu C1 căng gọn, sắc nét không một từ thừa.',
        en: 'Final Speed Drill of this block! Take verbose or ambiguous lines and prune them within 8 seconds into taut, crystal-clear C1 prose.',
      },
      vocab: [
        {
          en: 'taut',
          ipa: '/tɔːt/',
          vi: 'căng gọn, chắc nịch, không một chi tiết lỏng lẻo dư thừa',
          example: 'Two rounds of trimming turned a rambling draft into a taut, persuasive editorial.',
          exampleVi: 'Hai vòng cắt tỉa đã biến bản nháp lan man thành một bài xã luận chắc gọn, đầy sức thuyết phục.',
        },
        {
          en: 'verbose',
          ipa: '/vɜːrˈboʊs/',
          vi: 'dài dòng, thừa chữ so với lượng ý truyền tải',
          example: 'Verbose emails bury action deadlines inside polite filler.',
          exampleVi: 'Email dài dòng vùi lấp hạn chót hành động trong những câu chữ xã giao thừa thãi.',
        },
        {
          en: 'prune',
          ipa: '/pruːn/',
          vi: 'tỉa gọn, cắt bớt nhánh thừa để phần cốt lõi phát triển mạnh',
          example: 'Prune vague adverbs like "really" and "basically" whenever a stronger verb can stand alone.',
          exampleVi: 'Hãy tỉa bỏ các trạng từ mơ hồ như "thực sự" hay "về cơ bản" mỗi khi một động từ mạnh tự đứng vững được.',
        },
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'sự mơ hồ đa nghĩa gây hiểu nhầm (ví dụ đại từ "it/this" không rõ quy chiếu)',
          example: 'Replacing a vague "this" with "this delay" eliminates pronoun ambiguity instantly.',
          exampleVi: 'Thay đại từ mơ hồ "this" bằng "this delay" xóa bỏ ngay sự nhập nhằng về nghĩa.',
        },
      ],
      patterns: [
        {
          en: 'When you [prune] [verbose] clauses and resolve pronoun [ambiguity], your paragraph emerges [taut] and unmistakable.',
          vi: 'Khi bạn [tỉa gọn] các mệnh đề [dài dòng] và xử lý [sự mơ hồ] của đại từ, đoạn văn sẽ trở nên [chắc gọn] và không thể hiểu nhầm.',
        },
      ],
      pronunciation: [
        {
          sound: 'taut /tɔːt/ · ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/',
          ipa: '/tɔːt · ˌæm.bɪˈɡjuː.ə.t̬i/',
          tip: {
            vi: 'Đọc "taut" gọn như "taught" (/tɔːt/), và nhấn âm GYOO trong "ambiguity".',
            en: 'Pronounce "taut" cleanly like "taught" (/tɔːt/), and stress GYOO in "ambiguity".',
          },
          example: 'taut · verbose · prune · ambiguity',
        },
      ],
      audioLines: [
        'Great writing is rarely born concise on the first draft; it is pruned during editing.',
        'Watch for verbose warm-up clauses and vague pronouns like "this" standing alone.',
        'Naming the exact noun after "this" kills ambiguity before readers have to guess.',
        'Keep your edits swift and taut as you clear today’s three 8-second drills.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu để cắt từ thừa và sửa lỗi mơ hồ ngữ pháp.',
          en: 'Finish all 3 Speed Drill prompts within 8 seconds each to cut bloat and clarify meaning.',
        },
      ],
      voicePromptEn: 'Pruning verbose warm-ups and fixing pronoun ambiguity turns sprawling drafts into taut C1 prose.',
      voicePromptVi: 'Tỉa bỏ phần mở đầu dài dòng và sửa lỗi mơ hồ đại từ biến bản nháp dàn trải thành văn phong C1 chắc gọn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai buổi Biên tập tinh chỉnh (Line-Edit) cùng Tổng biên tập Sam!',
        en: 'Day 7: Role-play a final line-edit session with Chief Editor Sam!',
      },
      speedDrill: [
        {
          id: 'w391-sd1',
          promptEn: 'Tighten this verbose sentence: "At this point in time, the board is making a review of the budget in order to save money."',
          promptVi: 'Cắt gọn câu dài dòng sau: "At this point in time, the board is making a review of the budget in order to save money."',
          sampleAnswerEn: 'The board is now reviewing the budget to cut costs.',
          sampleAnswerVi: 'Hiện tại, hội đồng đang rà soát ngân sách để cắt giảm chi phí.',
          targetSeconds: 8,
        },
        {
          id: 'w391-sd2',
          promptEn: 'Fix the ambiguity here: "The manager met the intern before the audit, which made her nervous."',
          promptVi: 'Sửa sự mơ hồ ở câu: "The manager met the intern before the audit, which made her nervous."',
          sampleAnswerEn: 'Before the audit, the manager met the intern, who felt nervous about the review.',
          sampleAnswerVi: 'Trước buổi kiểm toán, quản lý đã gặp thực tập sinh—người đang cảm thấy hồi hộp về đợt rà soát.',
          targetSeconds: 8,
        },
        {
          id: 'w391-sd3',
          promptEn: 'Fix broken parallelism: "Editors must check facts, cutting wordiness, and to keep flow smooth."',
          promptVi: 'Sửa lỗi lệch cấu trúc song song: "Editors must check facts, cutting wordiness, and to keep flow smooth."',
          sampleAnswerEn: 'Editors must verify facts, prune wordiness, and maintain smooth flow.',
          sampleAnswerVi: 'Biên tập viên phải kiểm chứng dữ kiện, tỉa bớt từ thừa và giữ mạch chảy mượt mà.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week391-chief-editor-line-edit-roleplay',
      title: {
        vi: 'Nhập vai: Buổi biên tập hoàn thiện bản in cùng Tổng biên tập',
        en: 'Role-Play: Final Line-Edit Session with Chief Editor Sam',
      },
      subtitle: {
        vi: 'lucid, crisp, excise, polish',
        en: '6-turn editorial polish dialogue with Chief Editor Sam',
      },
      goal: {
        vi: 'Trao đổi chuyên nghiệp về biên tập cấu trúc, cắt từ thừa, khôi phục động từ mạnh, sửa song song và tạo nhịp câu sắc nét.',
        en: 'Collaborate like a senior editor to justify structural cuts, active verbs, cohesion bridges, and crisp polish.',
      },
      intro: {
        vi: 'Bạn ngồi rà lần cuối bài chuyên luận trước giờ xuất bản cùng Tổng biên tập Sam. Hãy vận dụng toàn bộ kỹ năng Tuần 391 để biến bản thảo thành một văn bản trong sáng (lucid), gọn sắc (crisp) và bóng bẩy chuẩn C1!',
        en: 'You are in a final pre-publication edit session with Chief Editor Sam. Use everything from Week 391 to make the piece lucid, crisp, and publication-ready!',
      },
      vocab: [
        {
          en: 'lucid',
          ipa: '/ˈluː.sɪd/',
          vi: 'trong sáng, minh bạch đến mức ý phức tạp cũng dễ nắm bắt ngay',
          example: 'After two rounds of editing, the tax explainer became remarkably lucid.',
          exampleVi: 'Sau hai vòng biên tập, bài giải thích thuế trở nên trong sáng rõ ràng đáng ngạc nhiên.',
        },
        {
          en: 'crisp',
          ipa: '/krɪsp/',
          vi: 'sắc gọn, dứt khoát và tươi mới trong từng câu chữ',
          example: 'Keep your opening transition crisp so momentum carries straight into the evidence.',
          exampleVi: 'Giữ câu chuyển mở đầu thật sắc gọn để đà đọc đi thẳng vào phần chứng cứ.',
        },
        {
          en: 'excise',
          ipa: '/ekˈsaɪz/',
          vi: 'cắt bỏ triệt để một đoạn hoặc cụm từ thừa khỏi văn bản',
          example: 'We had to excise two clever jokes that broke the essay’s analytical cadence.',
          exampleVi: 'Chúng tôi phải cắt bỏ hai câu đùa thông minh nhưng làm gãy nhịp điệu phân tích của bài tiểu luận.',
        },
        {
          en: 'polish',
          ipa: '/ˈpɑː.lɪʃ/',
          vi: 'chải chuốt, đánh bóng lần cuối cho câu văn mượt hoàn hảo',
          example: 'Save final word-choice polish until the overall argument structure is locked in.',
          exampleVi: 'Hãy để dành bước chải chuốt từ ngữ cuối cùng cho đến khi cấu trúc lập luận tổng thể đã khóa chặt.',
        },
      ],
      patterns: [
        {
          en: 'Once we [excise] that early digression and restore active verbs, a light [polish] leaves the essay [lucid] and [crisp].',
          vi: 'Một khi ta [cắt bỏ] đoạn lạc đề đầu bài và khôi phục động từ chủ động, chỉ cần [chải chuốt] nhẹ là bài viết đã [trong sáng] và [sắc gọn].',
        },
      ],
      pronunciation: [
        {
          sound: 'lucid /ˈluː.sɪd/ · excise /ekˈsaɪz/',
          ipa: '/ˈluː.sɪd · ekˈsaɪz/',
          tip: {
            vi: 'Đọc "lucid" nhẹ nhàng LOO-sid, và nhấn âm SAIZ (/z/ cuối) trong động từ "excise".',
            en: 'Say "lucid" as LOO-sid, and stress SAIZ (ending in /z/) in the verb "excise".',
          },
          example: 'lucid · crisp · excise · polish',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sam',
          text: 'The ideas in this draft are strong, yet page one still feels heavy—where should we start cutting?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s do a structural pass first and excise that three-sentence historical digression so the thesis lands immediately.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sam',
          text: 'Agreed—that restores coherence fast. Now look at paragraph two: "An audit of vendors was performed by finance."',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That evasive passive hides agency—let’s rewrite it crisply as "Finance audited every vendor."',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sam',
          text: 'Much tauter! The transition into paragraph three still feels a bit disjointed though.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We can open paragraph three with "Those vendor audits" to build a given-to-new bridge, then finish with one punchy closing line.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt biên tập cùng Tổng biên tập Sam và thu âm 1 phút chia sẻ bộ quy tắc biên tập C1 tâm đắc nhất của bạn.',
          en: 'Complete all 6 line-editing turns with Sam and record a 1-minute wrap-up on your core C1 editing rules.',
        },
      ],
      voicePromptEn: 'When we excise digressions, rescue active verbs, and bridge given-to-new ideas, our polish yields lucid, crisp C1 writing.',
      voicePromptVi: 'Khi ta cắt bỏ đoạn lạc đề, cứu lại động từ chủ động và bắc cầu từ cũ đến mới, bước chải chuốt cuối tạo ra văn phong C1 trong sáng và sắc gọn.',
      nextDayTeaser: {
        vi: 'Tuần 392: Nghe hiểu chuyên sâu bài giảng dài & Ghi chú học thuật (Academic Listening)!',
        en: 'Week 392: Extended Academic Lectures & Strategic Note-Taking!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên biên tập hoàn thiện trước giờ xuất bản cùng Tổng biên tập Sam: chỉnh cấu trúc, cắt từ thừa, khôi phục động từ mạnh và tạo nhịp chảy mượt.',
          en: 'Pre-publication editing session with Chief Editor Sam: apply macro cuts, active verbs, cohesion bridges, and final polish.',
        },
        partnerName: 'Sam',
        learnerRole: 'Biên tập viên Chính (Senior Editor)',
        lines: [
          {
            speaker: 'partner',
            en: 'We go to press in two hours, and page one still feels bloated. Where do you want to make the first cut?',
            vi: 'Hai tiếng nữa lên khuôn mà trang một vẫn còn nặng chữ. Bạn muốn đặt nhát cắt đầu tiên ở đâu?',
          },
          {
            speaker: 'learner',
            en: 'Let’s run a ruthless structural pass and excise the opening historical digression so global coherence is clear before we polish lines.',
            vi: 'Hãy chạy vòng rà cấu trúc quyết liệt và cắt bỏ đoạn rẽ nhánh lịch sử ở mở bài để mạch lạc toàn bài rõ ràng trước khi gọt từng dòng.',
            hint: {
              vi: 'Dùng "ruthless", "structural", "excise", "digression" và "coherence".',
              en: 'Use "ruthless", "structural", "excise", "digression", and "coherence".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart—that immediately frees up half a column. Next, how should we fix "An assessment of compliance risks was conducted"?',
            vi: 'Thông minh đấy—giải phóng ngay nửa cột báo. Tiếp theo, ta sửa câu "An assessment of compliance risks was conducted" thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Replace that verbose, passive phrase with a precise active verb and clear agency, such as "Inspectors assessed compliance risks."',
            vi: 'Hãy thay cụm bị động dài dòng đó bằng một động từ chủ động chính xác và chủ thể rõ ràng, như "Inspectors assessed compliance risks."',
            hint: {
              vi: 'Dùng "verbose", "passive", "precise" và "agency".',
              en: 'Use "verbose", "passive", "precise", and "agency".',
            },
          },
          {
            speaker: 'partner',
            en: 'Crisp and lucid! Any final touches on paragraph flow and that closing takeaway?',
            vi: 'Sắc gọn và trong sáng hẳn! Có tinh chỉnh cuối nào cho mạch đoạn và câu kết không?',
          },
          {
            speaker: 'learner',
            en: 'I will bridge paragraph three with a given-to-new subject, fix parallelism in the bullet list, and end on a taut, punchy verdict.',
            vi: 'Tôi sẽ bắc cầu sang đoạn ba bằng chủ ngữ cũ-đến-mới, chỉnh cấu trúc song song ở danh sách và chốt bằng một nhận định chắc gọn, sắc bén.',
            hint: {
              vi: 'Dùng "bridge", "parallelism", "taut" và "punchy".',
              en: 'Use "bridge", "parallelism", "taut", and "punchy".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_387_TO_391: LessonDay[] = [
  ...WEEK_387,
  ...WEEK_388,
  ...WEEK_389,
  ...WEEK_390,
  ...WEEK_391,
];
