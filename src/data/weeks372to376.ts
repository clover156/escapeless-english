import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_372 = buildWeekLessons({
  weekNumber: 372,
  level: 'Level B2→C1',
  weekTitleVi: 'Từ đồng nghĩa tinh tế: Phân biệt sắc thái nghĩa C1',
  weekTitleEn: 'Fine-Grained Synonyms & Connotation',
  days: [
    {
      dayNumber: 1,
      slug: 'stubborn-resolute-obstinate-connotation',
      title: {
        vi: 'Sắc thái khen–chê ở từ đồng nghĩa: Resolute vs. Obstinate',
        en: 'Positive vs. Negative Connotation in Character Traits',
      },
      subtitle: {
        vi: 'resolute, obstinate, tenacious, headstrong',
        en: 'Choose words whose emotional charge matches your real intent',
      },
      goal: {
        vi: 'Phân biệt được các từ đồng nghĩa gần nghĩa nhưng mang sắc thái khen ngợi, trung tính hay phê phán ở trình độ C1.',
        en: 'Distinguish near-synonyms that carry admiring, neutral, or critical connotations at C1 level.',
      },
      intro: {
        vi: 'Ở trình độ B2, bạn thường nói "stubborn" cho mọi trường hợp kiên quyết. Lên C1, dùng sai sắc thái (connotation) có thể vô tình biến lời khen thành lời chê! Hôm nay bạn làm chủ bốn sắc thái quanh ý nghĩa "không dễ bỏ cuộc".',
        en: 'At B2, learners often reach for one broad adjective like "stubborn." At C1, connotation separates admiration from criticism. Today you master four shades of determination.',
      },
      vocab: [
        {
          en: 'resolute',
          ipa: '/ˈrez.ə.luːt/',
          vi: 'kiên định, quả quyết (sắc thái khen ngợi sự vững vàng có nguyên tắc)',
          example: 'Despite intense market volatility, the leadership team remained resolute in protecting product quality.',
          exampleVi: 'Bất chấp biến động thị trường gay gắt, ban lãnh đạo vẫn kiên định bảo vệ chất lượng sản phẩm.',
        },
        {
          en: 'obstinate',
          ipa: '/ˈɑːb.stə.nət/',
          vi: 'bướng bỉnh, ngoan cố (sắc thái chê sự cố chấp không chịu nghe lý lẽ)',
          example: 'His obstinate refusal to update legacy workflows stalled the entire department.',
          exampleVi: 'Sự ngoan cố từ chối cập nhật quy trình cũ của anh ấy đã làm đình trệ cả phòng ban.',
        },
        {
          en: 'tenacious',
          ipa: '/təˈneɪ.ʃəs/',
          vi: 'bền bỉ, ngoan cường, bám trụ đến cùng (sắc thái tích cực mạnh mẽ)',
          example: 'Through tenacious follow-up, the investigative reporter uncovered three missing audit files.',
          exampleVi: 'Nhờ theo đuổi bền bỉ, phóng viên điều tra đã tìm ra ba hồ sơ kiểm toán bị thất lạc.',
        },
        {
          en: 'headstrong',
          ipa: '/ˈhed.strɔːŋ/',
          vi: 'nóng nảy tự ý, khăng khăng làm theo ý mình (chê sự thiếu lắng nghe)',
          example: 'A headstrong founder may ignore early user warnings until retention drops sharply.',
          exampleVi: 'Một nhà sáng lập quá tự ý có thể phớt lờ cảnh báo sớm của người dùng cho đến khi tỷ lệ giữ chân tụt mạnh.',
        },
      ],
      patterns: [
        {
          en: 'While [tenacious] and [resolute] praise principled grit, calling someone [obstinate] or [headstrong] signals that they resist sound advice.',
          vi: 'Trong khi [tenacious] và [resolute] ca ngợi bản lĩnh có nguyên tắc, gọi ai đó là [obstinate] hay [headstrong] hàm ý họ khước từ lời khuyên đúng đắn.',
          note: {
            vi: 'Luôn kiểm tra sắc thái khen–chê (evaluative charge) trước khi đánh giá đồng nghiệp hoặc nhân vật.',
            en: 'Always check evaluative charge before describing colleagues or case-study figures.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'resolute /ˈrez.ə.luːt/ · tenacious /təˈneɪ.ʃəs/',
          ipa: '/ˈrez.ə.luːt · təˈneɪ.ʃəs/',
          tip: {
            vi: 'Nhấn âm đầu REZ trong "resolute" và âm 2 NAY trong "tenacious" (/ʃəs/ nhẹ ở cuối).',
            en: 'Stress REZ in "resolute" and NAY in "tenacious" with a soft /-ʃəs/ ending.',
          },
          example: 'resolute · obstinate · tenacious · headstrong',
        },
      ],
      audioLines: [
        'Two words can share a dictionary definition while signaling completely opposite attitudes.',
        'Describing a negotiator as resolute or tenacious expresses respect for her steady focus.',
        'By contrast, labeling her obstinate or headstrong implies rigid pride and poor listening.',
        'C1 precision means matching both literal meaning and emotional undertone.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi tự đặt 2 câu đối chiếu: một câu khen một đồng nghiệp là "resolute" và một câu góp ý về thái độ "obstinate".',
          en: 'Listen to the 4 lines, then record two contrasting sentences—one praising "resolute" focus and one critiquing an "obstinate" stance.',
        },
      ],
      voicePromptEn: 'A resolute leader welcomes evidence, whereas an obstinate stance ignores clear warning signs.',
      voicePromptVi: 'Một người lãnh đạo kiên định sẵn sàng đón nhận bằng chứng, trong khi thái độ ngoan cố phớt lờ các dấu hiệu cảnh báo rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phân biệt tiết kiệm khôn ngoan với keo kiệt (Frugal vs. Parsimonious) & Bài kiểm tra nghe!',
        en: 'Day 2: Frugal vs. stingy vs. extravagant—plus a C1 connotation listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'frugal-stingy-prudent-spending-nuance',
      title: {
        vi: 'Sắc thái chi tiêu: Tiết kiệm khéo léo hay Keo kiệt cực đoan?',
        en: 'Spending & Value Connotations: Frugal vs. Parsimonious',
      },
      subtitle: {
        vi: 'frugal, parsimonious, thrifty, extravagant',
        en: 'Separate smart stewardship from miserliness and reckless excess',
      },
      goal: {
        vi: 'Nghe hiểu và phân biệt chính xác các từ vựng mô tả thói quen tài chính từ khôn ngoan đến cực đoan.',
        en: 'Listen for and accurately contrast financial behavior terms across positive and negative registers.',
      },
      intro: {
        vi: 'Nói sếp "frugal" là khen biết quản trị chi phí, nhưng gọi sếp là "parsimonious" hoặc "stingy" lại mang ý chê bủn xỉn! Hôm nay bạn luyện tai bắt sắc thái tinh tế qua ngữ cảnh kinh tế – đời sống.',
        en: 'Calling a budget director "frugal" praises discipline, whereas "parsimonious" stings. Today you train critical C1 listening around money, restraint, and excess.',
      },
      vocab: [
        {
          en: 'frugal',
          ipa: '/ˈfruː.ɡəl/',
          vi: 'tiết kiệm hợp lý, giản dị có chủ đích (sắc thái tích cực)',
          example: 'Living a frugal lifestyle early on gave the co-founders runway to bootstrap without debt.',
          exampleVi: 'Lối sống tiết kiệm hợp lý từ đầu đã cho các đồng sáng lập dư địa tự lực mà không phải vay nợ.',
        },
        {
          en: 'parsimonious',
          ipa: '/ˌpɑːr.səˈmoʊ.ni.əs/',
          vi: 'bủn xỉn, keo kiệt quá mức (sắc thái trang trọng mang ý chê)',
          example: 'Their parsimonious approach to staff training eventually drove experienced engineers away.',
          exampleVi: 'Cách tiếp cận bủn xỉn trong đào tạo nhân sự cuối cùng đã khiến các kỹ sư giàu kinh nghiệm rời đi.',
        },
        {
          en: 'thrifty',
          ipa: '/ˈθrɪf.ti/',
          vi: 'khéo vun vén, biết săn giá tốt và tránh lãng phí (thân thiện, tích cực)',
          example: 'Thrifty shoppers compare unit prices and repair items before replacing them.',
          exampleVi: 'Người tiêu dùng khéo vun vén thường so sánh đơn giá và sửa chữa đồ trước khi thay mới.',
        },
        {
          en: 'extravagant',
          ipa: '/ɪkˈstræv.ə.ɡənt/',
          vi: 'xa hoa, phung phí vượt mức cần thiết',
          example: 'Investors questioned the extravagant launch gala when core revenue was still flat.',
          exampleVi: 'Các nhà đầu tư đặt dấu hỏi về buổi tiệc ra mắt xa hoa khi doanh thu cốt lõi vẫn đi ngang.',
        },
      ],
      patterns: [
        {
          en: 'Being [frugal] protects long-term stability, whereas a [parsimonious] freeze on essentials hurts morale just as much as [extravagant] waste.',
          vi: 'Sự [tiết kiệm hợp lý] bảo vệ ổn định dài hạn, trong khi việc cắt giảm [bủn xỉn] các khoản thiết yếu làm tổn hại tinh thần chẳng kém gì sự lãng phí [xa hoa].',
        },
      ],
      pronunciation: [
        {
          sound: 'parsimonious /ˌpɑːr.səˈmoʊ.ni.əs/ · extravagant /ɪkˈstræv.ə.ɡənt/',
          ipa: '/ˌpɑːr.səˈmoʊ.ni.əs · ɪkˈstræv.ə.ɡənt/',
          tip: {
            vi: 'Nhấn âm 3 MO trong "parsimonious" và âm 2 STRAV trong "extravagant".',
            en: 'Stress MO in "parsimonious" and STRAV in "extravagant".',
          },
          example: 'frugal · parsimonious · thrifty · extravagant',
        },
      ],
      audioLines: [
        'In corporate budgeting, smart restraint and short-sighted stinginess often look similar on a spreadsheet.',
        'A frugal team trims vanity perks so it can invest generously in reliable tools and fair pay.',
        'A parsimonious culture, however, starves essential maintenance and treats every training request with suspicion.',
        'Meanwhile, extravagant spending on flashy events rarely compensates for weak fundamentals.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi trắc nghiệm và thu âm lại nhận xét về ranh giới giữa "frugal" và "parsimonious".',
          en: 'Listen to the passage, complete the 3-item quiz, and record a reflection contrasting "frugal" and "parsimonious".',
        },
      ],
      voicePromptEn: 'Frugal planning funds what matters most, while parsimonious cuts erode quality and trust.',
      voicePromptVi: 'Kế hoạch tiết kiệm hợp lý dồn vốn cho điều cốt lõi, còn cắt giảm bủn xỉn làm xói mòn chất lượng và niềm tin.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thẳng thắn xây dựng hay Thô lỗ thiếu tế nhị? (Candid vs. Blunt)!',
        en: 'Day 3: Candid honesty vs. tactless bluntness in workplace feedback!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các câu về sắc thái chi tiêu và chọn đáp án phản ánh đúng nhất ý người nói.',
          en: 'Listen carefully to the statements on spending connotations and pick the best answer.',
        },
        items: [
          {
            id: 'w372-d2-q1',
            audioText: 'A frugal team trims vanity perks so it can invest generously in reliable tools and fair pay.',
            question: {
              vi: 'Theo đoạn nghe, đội ngũ "frugal" cắt giảm chi phí nhằm mục đích gì?',
              en: 'According to the clip, why does a frugal team trim vanity perks?',
            },
            options: [
              'To freeze all hiring and employee salaries',
              'To redirect funds toward reliable tools and fair pay',
              'To impress investors with zero operating costs',
              'To eliminate every training program permanently',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe nêu rõ sự tiết kiệm hợp lý (frugal) cắt các đặc quyền hình thức để đầu tư vào công cụ tốt và lương công bằng.',
              en: 'The speaker explains that frugal teams cut vanity perks to invest in reliable tools and fair pay.',
            },
          },
          {
            id: 'w372-d2-q2',
            audioText: 'A parsimonious culture, however, starves essential maintenance and treats every training request with suspicion.',
            question: {
              vi: 'Tính từ "parsimonious" trong ngữ cảnh này mang sắc thái nào?',
              en: 'What attitude does the word "parsimonious" convey here?',
            },
            options: [
              'Admiration for creative resourcefulness',
              'Neutral praise for simple living',
              'Criticism of excessive, harmful stinginess',
              'Excitement about generous bonuses',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Parsimonious" mang sắc thái chê trách sự keo kiệt cực đoan làm thiếu hụt bảo trì thiết yếu.',
              en: '"Parsimonious" criticizes stinginess that starves essential maintenance and training.',
            },
          },
          {
            id: 'w372-d2-q3',
            audioText: 'Meanwhile, extravagant spending on flashy events rarely compensates for weak fundamentals.',
            question: {
              vi: 'Người nói đánh giá thế nào về chi tiêu "extravagant"?',
              en: 'What does the speaker conclude about extravagant spending?',
            },
            options: [
              'It consistently boosts long-term customer retention',
              'It fails to make up for weak core performance',
              'It is always necessary for product launches',
              'It matters more than reliable tools',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chi tiêu xa hoa vào sự kiện hào nhoáng hiếm khi bù đắp được nền tảng yếu kém.',
              en: 'Flashy, extravagant spending rarely compensates for weak fundamentals.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'assertive-aggressive-candid-blunt',
      title: {
        vi: 'Sắc thái giao tiếp: Thẳng thắn (Candid) vs. Sỗ sàng (Blunt)',
        en: 'Communication Tone: Candid, Forthright, Blunt & Evasive',
      },
      subtitle: {
        vi: 'candid, blunt, evasive, forthright',
        en: 'Separate constructive candor from tactless harshness or dodging',
      },
      goal: {
        vi: 'Chọn đúng từ mô tả phong cách phản hồi để tránh đánh đồng sự thẳng thắn minh bạch với thái độ thô lỗ.',
        en: 'Accurately characterize feedback styles without confusing transparent candor with rudeness.',
      },
      intro: {
        vi: 'Khi đánh giá một diễn giả hay đồng nghiệp nói thẳng, gọi họ là "candid" hay "forthright" thể hiện sự trân trọng tính trung thực; nhưng "blunt" lại gợi cảm giác cộc lốc, dễ gây tổn thương. Cùng phân tích ranh giới này.',
        en: 'Praising someone as "candid" or "forthright" honors their honesty, whereas "blunt" flags rough, unvarnished delivery. Let’s sharpen this distinction.',
      },
      vocab: [
        {
          en: 'candid',
          ipa: '/ˈkæn.dɪd/',
          vi: 'thẳng thắn, chân thành, cởi mở không giấu giếm',
          example: 'We appreciated her candid assessment of why the pilot failed to convert users.',
          exampleVi: 'Chúng tôi trân trọng đánh giá thẳng thắn và chân thành của cô ấy về lý do thử nghiệm không chuyển đổi được người dùng.',
        },
        {
          en: 'blunt',
          ipa: '/blʌnt/',
          vi: 'thẳng tuột, cộc lốc, thiếu uyển chuyển (dễ gây mất lòng)',
          example: 'His blunt dismissal of junior proposals discouraged anyone from speaking up later.',
          exampleVi: 'Cách bác bỏ thẳng tuột của anh ấy đối với đề xuất từ nhân viên trẻ khiến chẳng ai dám phát biểu sau đó.',
        },
        {
          en: 'evasive',
          ipa: '/ɪˈveɪ.sɪv/',
          vi: 'lảng tránh, trả lời vòng vo không đi vào trọng tâm',
          example: 'When pressed about data retention limits, the spokesperson gave an evasive reply.',
          exampleVi: 'Khi bị hỏi gắt về giới hạn lưu trữ dữ liệu, người phát ngôn đã trả lời lảng tránh.',
        },
        {
          en: 'forthright',
          ipa: '/ˈfɔːrθ.raɪt/',
          vi: 'bộc trực, rõ ràng, đáng tin cậy',
          example: 'Clients stay loyal to advisors who are forthright about both upside and risk.',
          exampleVi: 'Khách hàng luôn trung thành với những cố vấn bộc trực về cả cơ hội lẫn rủi ro.',
        },
      ],
      patterns: [
        {
          en: 'Rather than turning [evasive] under pressure or sounding needlessly [blunt], aim for a [candid], [forthright] explanation.',
          vi: 'Thay vì trở nên [lảng tránh] khi gặp áp lực hay nói năng [cộc lốc] không cần thiết, hãy hướng tới cách giải thích [chân thành] và [rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'candid /ˈkæn.dɪd/ · evasive /ɪˈveɪ.sɪv/',
          ipa: '/ˈkæn.dɪd · ɪˈveɪ.sɪv/',
          tip: {
            vi: 'Nhấn âm đầu CAN trong "candid" và âm 2 VAY trong "evasive".',
            en: 'Stress CAN in "candid" and VAY in "evasive".',
          },
          example: 'candid · blunt · evasive · forthright',
        },
      ],
      audioLines: [
        'Healthy teams depend on candid conversations where problems surface early.',
        'Yet candor never requires the blunt edge that embarrasses someone in public.',
        'At the opposite extreme, evasive answers erode trust faster than bad news ever could.',
        'Forthright clarity paired with respect sets the gold standard for C1 leadership.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và chuyển một câu chê thẳng tuột ("This design is terrible") thành lời góp ý "candid" nhưng tôn trọng.',
          en: 'Listen and reframe a blunt critique ("This design is terrible") into candid, respectful feedback.',
        },
      ],
      voicePromptEn: 'Great leaders stay candid and forthright without becoming blunt or evasive.',
      voicePromptVi: 'Nhà lãnh đạo giỏi luôn thẳng thắn và minh bạch mà không trở nên cộc lốc hay lảng tránh.',
      nextDayTeaser: {
        vi: 'Ngày 4: Danh tiếng lẫy lừng hay Tai tiếng? (Renowned vs. Notorious)!',
        en: 'Day 4: Prestige vs. infamy—renowned, eminent, notorious, and obscure!',
      },
    },
    {
      dayNumber: 4,
      slug: 'notorious-renowned-infamous-prestige',
      title: {
        vi: 'Danh tiếng & Tai tiếng: Renowned, Eminent vs. Notorious',
        en: 'Fame, Reputation & Moral Polarity',
      },
      subtitle: {
        vi: 'renowned, notorious, eminent, obscure',
        en: 'Never confuse positive prestige with negative notoriety',
      },
      goal: {
        vi: 'Sử dụng chuẩn xác các tính từ chỉ mức độ nổi tiếng theo đúng chiều hướng danh dự hoặc tai tiếng.',
        en: 'Use fame-related adjectives accurately according to positive prestige or negative notoriety.',
      },
      intro: {
        vi: 'Một lỗi sai kinh điển ở người học B2 là nói "a notorious scientist" khi muốn khen nhà khoa học nổi tiếng! Thực chất "notorious" mang nghĩa "khét tiếng vì điều xấu". Hôm nay bạn khóa chặt cặp đối lập này.',
        en: 'Calling a respected scholar "notorious" is a classic false step—"notorious" means famous for something bad. Today you lock in the exact polarity of reputation adjectives.',
      },
      vocab: [
        {
          en: 'renowned',
          ipa: '/rɪˈnaʊnd/',
          vi: 'lừng danh, nổi tiếng được kính trọng vì tài năng hoặc chất lượng',
          example: 'The university is renowned for its breakthroughs in renewable battery chemistry.',
          exampleVi: 'Trường đại học này lừng danh nhờ những đột phá trong hóa học pin tái tạo.',
        },
        {
          en: 'notorious',
          ipa: '/noʊˈtɔːr.i.əs/',
          vi: 'khét tiếng, nổi tiếng xấu (gắn với tai tiếng, sự cố, phiền toái)',
          example: 'That coastal highway is notorious for sudden fog and multi-hour traffic bottlenecks.',
          exampleVi: 'Tuyến cao tốc ven biển đó khét tiếng vì sương mù bất chợt và cảnh kẹt xe nhiều giờ liền.',
        },
        {
          en: 'eminent',
          ipa: '/ˈem.ə.nənt/',
          vi: 'xuất chúng, có uy tín cao trong giới chuyên môn (sắc thái trang trọng)',
          example: 'Three eminent economists testified before the parliamentary committee on inflation.',
          exampleVi: 'Ba nhà kinh tế học xuất chúng đã điều trần trước ủy ban quốc hội về lạm phát.',
        },
        {
          en: 'obscure',
          ipa: '/əbˈskjʊr/',
          vi: 'ít người biết đến, mờ mịt hoặc khó hiểu',
          example: 'An obscure municipal regulation ended up delaying the entire solar installation.',
          exampleVi: 'Một quy định cấp thành phố ít người biết tới đã làm chậm cả dự án lắp đặt điện mặt trời.',
        },
      ],
      patterns: [
        {
          en: 'Though once an [obscure] startup, the lab is now [renowned] worldwide—unlike rivals [notorious] for cutting safety corners.',
          vi: 'Dù từng là một công ty khởi nghiệp [ít người biết], phòng lab nay đã [lừng danh] toàn cầu—khác hẳn các đối thủ [khét tiếng] vì làm ẩu quy trình an toàn.',
        },
      ],
      pronunciation: [
        {
          sound: 'renowned /rɪˈnaʊnd/ · notorious /noʊˈtɔːr.i.əs/',
          ipa: '/rɪˈnaʊnd · noʊˈtɔːr.i.əs/',
          tip: {
            vi: 'Đọc rõ âm /d/ cuối "renowned" và nhấn âm 2 TOR trong "notorious".',
            en: 'Keep the final /d/ in "renowned" and stress TOR in "notorious".',
          },
          example: 'renowned · notorious · eminent · obscure',
        },
      ],
      audioLines: [
        'Fame in English carries moral direction built right into the adjective.',
        'Eminent scholars and renowned institutions earn admiration for lasting excellence.',
        'By contrast, anything notorious—from a buggy app to a corrupt official—is famous for the wrong reasons.',
        'Meanwhile, obscure clauses buried in contracts often matter most when disputes arise.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt câu về một địa điểm hoặc chuyên gia "renowned" và một vấn đề "notorious" tại thành phố bạn.',
          en: 'Listen and create one sentence about a "renowned" expert or place and one about a "notorious" local bottleneck.',
        },
      ],
      voicePromptEn: 'While the studio is renowned for craftsmanship, the outdated subway line remains notorious for delays.',
      voicePromptVi: 'Trong khi xưởng thiết kế lừng danh về độ tinh xảo, tuyến tàu điện cũ kỹ vẫn khét tiếng vì hay trễ chuyến.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tỉ mỉ đáng nể hay Bắt bẻ vụn vặt? (Meticulous vs. Pedantic)!',
        en: 'Day 5: Meticulous craftsmanship vs. pedantic nitpicking!',
      },
    },
    {
      dayNumber: 5,
      slug: 'meticulous-pedantic-diligent-precision',
      title: {
        vi: 'Tổng hợp sắc thái: Tỉ mỉ (Meticulous) vs. Bắt bẻ (Pedantic)',
        en: 'Precision vs. Over-Fussiness: Meticulous vs. Pedantic',
      },
      subtitle: {
        vi: 'meticulous, pedantic, scrupulous, slapdash',
        en: 'Judge when attention to detail elevates work or slows teams down',
      },
      goal: {
        vi: 'Tổng hợp kỹ năng phân biệt sắc thái giữa sự cẩn trọng mẫu mực và thói soi mói tiểu tiết.',
        en: 'Synthesize connotation control by contrasting rigorous care with petty nitpicking or carelessness.',
      },
      intro: {
        vi: 'Ngày 5 nối các sắc thái tuần này vào cùng một mạch phân tích: cùng là chú ý chi tiết, nhưng "meticulous" và "scrupulous" là lời khen chuẩn mực, còn "pedantic" là lời chê quá câu nệ tiểu tiết, đối lập hoàn toàn với "slapdash".',
        en: 'Day 5 synthesizes this week’s connotation map: "meticulous" and "scrupulous" celebrate high standards, whereas "pedantic" critiques petty fussiness and "slapdash" exposes carelessness.',
      },
      vocab: [
        {
          en: 'meticulous',
          ipa: '/məˈtɪk.jə.ləs/',
          vi: 'tỉ mỉ, cực kỳ cẩn thận đến từng chi tiết (sắc thái khen cao)',
          example: 'Meticulous documentation enabled new engineers to onboard in three days.',
          exampleVi: 'Tài liệu kỹ thuật tỉ mỉ giúp các kỹ sư mới hòa nhập công việc chỉ trong ba ngày.',
        },
        {
          en: 'pedantic',
          ipa: '/pəˈdæn.tɪk/',
          vi: 'câu nệ tiểu tiết, hay bắt bẻ cứng nhắc về quy tắc nhỏ nhặt',
          example: 'Focusing on comma placement during a crisis brainstorm feels needlessly pedantic.',
          exampleVi: 'Chăm chăm soi dấu phẩy giữa buổi động não xử lý khủng hoảng nghe thật câu nệ tiểu tiết.',
        },
        {
          en: 'scrupulous',
          ipa: '/ˈskruː.pjə.ləs/',
          vi: 'liêm chính, chuẩn xác cẩn trọng về đạo đức lẫn dữ liệu',
          example: 'Auditors must remain scrupulous about verifying every conflict-of-interest disclosure.',
          exampleVi: 'Kiểm toán viên phải cực kỳ chuẩn xác và liêm chính khi xác minh mọi kê khai xung đột lợi ích.',
        },
        {
          en: 'slapdash',
          ipa: '/ˈslæp.dæʃ/',
          vi: 'cẩu thả, làm qua loa cho xong chuyện',
          example: 'A slapdash translation damaged the brand’s credibility within hours of launch.',
          exampleVi: 'Bản dịch làm qua loa đã làm tổn hại uy tín thương hiệu chỉ vài giờ sau khi ra mắt.',
        },
      ],
      patterns: [
        {
          en: 'We need [meticulous], [scrupulous] review on safety metrics—not [slapdash] shortcuts, nor [pedantic] debates over minor formatting.',
          vi: 'Ta cần rà soát [tỉ mỉ] và [chuẩn xác] cho chỉ số an toàn—không phải lối tắt [qua loa], cũng chẳng phải tranh cãi [câu nệ] chuyện định dạng nhỏ nhặt.',
        },
      ],
      pronunciation: [
        {
          sound: 'meticulous /məˈtɪk.jə.ləs/ · scrupulous /ˈskruː.pjə.ləs/',
          ipa: '/məˈtɪk.jə.ləs · ˈskruː.pjə.ləs/',
          tip: {
            vi: 'Nhấn âm 2 TIK trong "meticulous" và âm đầu SKROO trong "scrupulous".',
            en: 'Stress TIK in "meticulous" and SKROO in "scrupulous".',
          },
          example: 'meticulous · pedantic · scrupulous · slapdash',
        },
      ],
      audioLines: [
        'Excellence rarely fails because of missing ambition; it fails when standards lose proportion.',
        'Meticulous engineering and scrupulous ethics build products customers trust for decades.',
        'At one extreme, slapdash shortcuts create hidden liabilities that surface under stress.',
        'At the other, pedantic nitpicking drains momentum from issues that genuinely move the needle.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói một đoạn tổng kết 45 giây phân biệt sự tỉ mỉ cần thiết với thói bắt bẻ tiểu tiết trong công việc của bạn.',
          en: 'Listen and record a 45-second reflection separating necessary rigor from pedantic nitpicking in your field.',
        },
      ],
      voicePromptEn: 'Meticulous care prevents slapdash errors without slipping into pedantic nitpicking.',
      voicePromptVi: 'Sự cẩn trọng tỉ mỉ giúp ngăn sai sót qua loa mà không sa vào thói bắt bẻ tiểu tiết.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill xoay chuyển sắc thái từ đồng nghĩa trong 8 giây!',
        en: 'Day 6: Speed Drill—reframe synonyms and connotations within 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week372-connotation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Đổi sắc thái từ đồng nghĩa trong tích tắc',
        en: 'Speed Drill: Reframing Connotation Under Pressure',
      },
      subtitle: {
        vi: 'pejorative, euphemism, nuanced, disparaging',
        en: 'Swap harsh labels for balanced C1 phrasing in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh thay thế các từ mang sắc thái cực đoan bằng từ đồng nghĩa chính xác với mục đích giao tiếp.',
        en: 'Rapidly replace skewed or imprecise labels with context-appropriate C1 synonyms.',
      },
      intro: {
        vi: 'Đến giờ thử thách phản xạ! Trong 8 giây cho mỗi tình huống, bạn cần nhận ra sắc thái chê bai (pejorative) hoặc nói tránh (euphemism) và đổi ngay sang diễn đạt tinh tế chuẩn C1.',
        en: 'Time for rapid connotation control! Within 8 seconds per prompt, spot skewed phrasing and shift smoothly to the exact C1 tone required.',
      },
      vocab: [
        {
          en: 'pejorative',
          ipa: '/pəˈdʒɔːr.ə.t̬ɪv/',
          vi: 'mang hàm ý miệt thị, chê bai, hạ thấp',
          example: 'Using a pejorative label immediately shuts down constructive dialogue.',
          exampleVi: 'Dùng một nhãn dán mang hàm ý hạ thấp sẽ lập tức đóng sập đối thoại xây dựng.',
        },
        {
          en: 'euphemism',
          ipa: '/ˈjuː.fə.mɪ.zəm/',
          vi: 'cách nói giảm, nói tránh cho nhẹ đi',
          example: '"Right-sizing the workforce" is often a corporate euphemism for layoffs.',
          exampleVi: '"Tinh gọn quy mô nhân sự" thường là cách nói tránh trong doanh nghiệp cho việc sa thải.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'có chiều sâu sắc thái, tinh tế nhiều tầng nghĩa',
          example: 'A nuanced critique acknowledges genuine strengths alongside specific gaps.',
          exampleVi: 'Một lời nhận xét giàu sắc thái luôn ghi nhận điểm mạnh thật sự song hành với các lỗ hổng cụ thể.',
        },
        {
          en: 'disparaging',
          ipa: '/dɪˈsper.ɪ.dʒɪŋ/',
          vi: 'gièm pha, coi thường, hạ giá trị',
          example: 'Avoid disparaging remarks about competitors during client presentations.',
          exampleVi: 'Tránh những nhận xét hạ thấp đối thủ trong các buổi thuyết trình với khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'Instead of a [disparaging] or [pejorative] word, choose a [nuanced] alternative—and skip hollow [euphemisms] when clarity matters.',
          vi: 'Thay vì dùng từ [hạ thấp] hay [chê bai], hãy chọn phương án [tinh tế]—và tránh [nói giảm sáo rỗng] khi sự rõ ràng là quan trọng nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'pejorative /pəˈdʒɔːr.ə.t̬ɪv/ · euphemism /ˈjuː.fə.mɪ.zəm/',
          ipa: '/pəˈdʒɔːr.ə.t̬ɪv · ˈjuː.fə.mɪ.zəm/',
          tip: {
            vi: 'Nhấn âm 2 JOR trong "pejorative" và âm đầu YOO trong "euphemism".',
            en: 'Stress JOR in "pejorative" and YOO in "euphemism".',
          },
          example: 'pejorative · euphemism · nuanced · disparaging',
        },
      ],
      audioLines: [
        'In live discussions, word choice reveals your stance before you finish the sentence.',
        'A pejorative term triggers defensiveness, while a vague euphemism obscures accountability.',
        'Replacing disparaging adjectives with nuanced synonyms preserves credibility.',
        'Practice shifting connotation instantly as you run through today’s three drills.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 bài Speed Drill trong 8 giây/câu, tập trung giữ đúng trọng âm của các tính từ C1.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each, keeping C1 word stress crisp.',
        },
      ],
      voicePromptEn: 'Nuanced synonyms let you critique ideas fairly without sounding disparaging or hiding behind euphemisms.',
      voicePromptVi: 'Từ đồng nghĩa giàu sắc thái giúp bạn phản biện công bằng mà không hạ thấp người khác hay núp sau cách nói tránh.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Biên tập viên chính sửa báo cáo đánh giá nhân sự theo đúng sắc thái C1!',
        en: 'Day 7: Role-play calibrating executive review language with Managing Editor Claire!',
      },
      speedDrill: [
        {
          id: 'w372-sd1',
          promptEn: 'A draft review calls a diligent analyst "obsessive and pedantic" just because she checks edge cases. Reframe it positively.',
          promptVi: 'Bản nháp gọi một chuyên viên phân tích tận tụy là "ám ảnh và bắt bẻ" chỉ vì cô ấy kiểm tra kỹ các ca ngoại lệ. Hãy diễn đạt lại theo hướng khen.',
          sampleAnswerEn: 'I would replace those pejorative labels with "meticulous and scrupulous," since her rigor catches costly errors early.',
          sampleAnswerVi: 'Tôi sẽ thay các nhãn chê bai đó bằng "tỉ mỉ và chuẩn xác", vì sự chặt chẽ của cô ấy giúp phát hiện sớm lỗi tốn kém.',
          targetSeconds: 8,
        },
        {
          id: 'w372-sd2',
          promptEn: 'Someone describes a famously unreliable airline as "renowned for delays." Fix the connotation error fast.',
          promptVi: 'Có người mô tả một hãng bay hay trễ chuyến là "lừng danh vì trễ giờ". Sửa nhanh lỗi sắc thái này.',
          sampleAnswerEn: 'Because delays carry a negative charge, "notorious for delays" fits far better than "renowned."',
          sampleAnswerVi: 'Vì việc trễ chuyến mang nghĩa tiêu cực, "khét tiếng vì trễ giờ" (notorious) chuẩn xác hơn hẳn "lừng danh" (renowned).',
          targetSeconds: 8,
        },
        {
          id: 'w372-sd3',
          promptEn: 'A manager asks whether cutting office snacks while funding staff training is "stingy." Respond with nuanced phrasing.',
          promptVi: 'Một quản lý hỏi liệu việc cắt đồ ăn vặt để dồn tiền đào tạo nhân viên có phải là "keo kiệt" không. Phản hồi tinh tế.',
          sampleAnswerEn: 'Not at all—that is frugal prioritization rather than parsimonious cost-cutting, since it invests directly in growth.',
          sampleAnswerVi: 'Hoàn toàn không—đó là sự ưu tiên tiết kiệm hợp lý (frugal) chứ không phải cắt giảm bủn xỉn (parsimonious), vì nó đầu tư trực tiếp vào phát triển.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week372-editorial-tone-roleplay',
      title: {
        vi: 'Nhập vai: Hiệu đính sắc thái bản đánh giá cấp cao',
        en: 'Role-Play: Calibrating Connotation in an Editorial Review',
      },
      subtitle: {
        vi: 'tactful, diplomatic, unflattering, evenhanded',
        en: '6-turn editorial calibration dialogue with Claire',
      },
      goal: {
        vi: 'Vận dụng thành thạo các cặp từ đồng nghĩa Tuần 372 để điều chỉnh văn phong nhận xét vừa trung thực vừa tế nhị.',
        en: 'Deploy Week 372 synonym pairs fluently to calibrate frank yet diplomatic commentary.',
      },
      intro: {
        vi: 'Bạn họp cùng Tổng biên tập Claire để rà lại một bài hồ sơ lãnh đạo và báo cáo vận hành trước giờ xuất bản. Hãy tinh chỉnh từng tính từ để thông điệp đạt độ chính xác và công tâm chuẩn C1!',
        en: 'You are reviewing a pre-publication leadership profile and operations brief with Managing Editor Claire. Fine-tune every adjective for C1 accuracy and fairness.',
      },
      vocab: [
        {
          en: 'tactful',
          ipa: '/ˈtækt.fəl/',
          vi: 'tế nhị, khéo léo trong cách nói chuyện nhạy cảm',
          example: 'A tactful editor delivers tough structural notes without bruising an author’s confidence.',
          exampleVi: 'Một biên tập viên tế nhị biết đưa ra góp ý cấu trúc sắc sảo mà không làm tổn thương sự tự tin của tác giả.',
        },
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo ngoại giao, giữ hòa khí khi xử lý bất đồng',
          example: 'Staying diplomatic helped both partners discuss sensitive budget overruns calmly.',
          exampleVi: 'Giữ thái độ ngoại giao khéo léo giúp cả hai đối tác bàn bình tĩnh về việc vượt ngân sách nhạy cảm.',
        },
        {
          en: 'unflattering',
          ipa: '/ʌnˈflæt̬.ɚ.ɪŋ/',
          vi: 'không nịnh mắt, phơi bày góc khuất kém đẹp',
          example: 'The audit painted an unflattering picture of the division’s slapdash record-keeping.',
          exampleVi: 'Bản kiểm toán phác họa một bức tranh kém đẹp về cách lưu trữ hồ sơ qua loa của bộ phận.',
        },
        {
          en: 'evenhanded',
          ipa: '/ˌiː.vənˈhæn.dɪd/',
          vi: 'công tâm, cân bằng, không thiên vị',
          example: 'Readers rely on our column because the tone remains scrupulously evenhanded.',
          exampleVi: 'Độc giả tin tưởng chuyên mục của chúng tôi vì giọng văn luôn giữ được sự công tâm chuẩn mực.',
        },
      ],
      patterns: [
        {
          en: 'To keep this [evenhanded] and [tactful], let’s swap that [unflattering] phrasing for a [candid] yet [diplomatic] nuance.',
          vi: 'Để bài viết [công tâm] và [tế nhị], hãy thay cụm [kém thiện cảm] kia bằng một sắc thái [thẳng thắn] nhưng vẫn [khéo léo].',
        },
      ],
      pronunciation: [
        {
          sound: 'diplomatic /ˌdɪp.ləˈmæt̬.ɪk/ · evenhanded /ˌiː.vənˈhæn.dɪd/',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk · ˌiː.vənˈhæn.dɪd/',
          tip: {
            vi: 'Nhấn âm MAT trong "diplomatic" và HAN trong "evenhanded".',
            en: 'Stress MAT in "diplomatic" and HAN in "evenhanded".',
          },
          example: 'tactful · diplomatic · unflattering · evenhanded',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Have you reviewed the draft profile on the new CFO? The tone feels a bit harsh in paragraph two.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—calling her "obstinate and stingy" sounds disparaging when the evidence actually shows a resolute, frugal strategist.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Good catch. What about the line saying she is "blunt" during board meetings?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s shift that to "candid and forthright," which honors her clarity without sounding unflattering.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'That feels much more evenhanded. Should we soften the section on last year’s supply-chain delays too?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Not with empty euphemisms—let’s keep it diplomatic yet accurate by noting the system was notorious for slapdash tracking.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại hiệu đính với Claire và tự thu âm bản tóm tắt 1 phút về tầm quan trọng của sắc thái từ vựng.',
          en: 'Complete all 6 turns with Claire and record a 1-minute wrap-up on why connotation precision defines C1 style.',
        },
      ],
      voicePromptEn: 'Evenhanded editing replaces disparaging labels with candid, tactful precision rather than hollow euphemisms.',
      voicePromptVi: 'Biên tập công tâm thay thế các nhãn chê bai bằng sự chính xác thẳng thắn, tế nhị thay vì những cách nói tránh sáo rỗng.',
      nextDayTeaser: {
        vi: 'Tuần 373: Tiền tố, Hậu tố & Đoán nghĩa từ học thuật không cần từ điển!',
        en: 'Week 373: Morphology & Inferring Academic Vocabulary Without a Dictionary!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp rà soát văn phong bài báo cùng Tổng biên tập Claire: tinh chỉnh sắc thái từ đồng nghĩa trước khi xuất bản.',
          en: 'Pre-publication tone review with Managing Editor Claire: calibrate synonyms for fairness and precision.',
        },
        partnerName: 'Claire',
        learnerRole: 'Biên tập viên cao cấp (Senior Copy Editor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for reviewing the CFO profile. Do you think the opening description of her budget discipline reads fairly?',
            vi: 'Cảm ơn bạn đã xem bản nháp hồ sơ CFO. Bạn thấy đoạn mở đầu mô tả kỷ luật ngân sách của bà ấy đã công bằng chưa?',
          },
          {
            speaker: 'learner',
            en: 'Not quite—calling her "obstinate and parsimonious" carries a pejorative charge, whereas the facts show a resolute, frugal leader.',
            vi: 'Chưa hẳn—gọi bà ấy là "ngoan cố và bủn xỉn" mang sắc thái hạ thấp, trong khi thực tế bà là lãnh đạo kiên định và tiết kiệm hợp lý.',
            hint: {
              vi: 'Dùng "pejorative", "resolute" và "frugal".',
              en: 'Use "pejorative", "resolute", and "frugal".',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed—those swaps restore balance immediately. What about the paragraph describing her feedback style as "blunt"?',
            vi: 'Đồng ý—đổi vậy cân bằng hơn hẳn. Còn đoạn mô tả phong cách góp ý của bà ấy là "cộc lốc" thì sao?',
          },
          {
            speaker: 'learner',
            en: 'To stay evenhanded and tactful, let’s describe her as "candid and forthright," since her notes are direct rather than rude.',
            vi: 'Để giữ giọng công tâm và tế nhị, hãy mô tả bà là "thẳng thắn và bộc trực", vì góp ý của bà rõ ràng chứ không thô lỗ.',
            hint: {
              vi: 'Dùng "evenhanded", "tactful", "candid" và "forthright".',
              en: 'Use "evenhanded", "tactful", "candid", and "forthright".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart refinement. Still, we cannot gloss over the old vendor breakdown—how should we frame that without sounding harsh?',
            vi: 'Tinh chỉnh hay đấy. Nhưng ta không thể lờ đi sự cố nhà cung cấp cũ—nên diễn đạt sao để không quá gắt?',
          },
          {
            speaker: 'learner',
            en: 'We should skip hollow euphemisms and state diplomatically that the legacy process was notorious for slapdash handoffs.',
            vi: 'Ta nên tránh cách nói giảm sáo rỗng và nêu một cách khéo léo rằng quy trình cũ từng khét tiếng vì bàn giao qua loa.',
            hint: {
              vi: 'Dùng "euphemisms", "notorious" và "slapdash".',
              en: 'Use "euphemisms", "notorious", and "slapdash".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_373 = buildWeekLessons({
  weekNumber: 373,
  level: 'Level B2→C1',
  weekTitleVi: 'Tiền tố, Hậu tố & Đoán nghĩa từ học thuật không cần từ điển',
  weekTitleEn: 'Morphology & Inferring Academic Vocabulary',
  days: [
    {
      dayNumber: 1,
      slug: 'prefixes-negation-reversal-degree',
      title: {
        vi: 'Tiền tố phủ định, đảo ngược & sai lệch (mal-, counter-, dis-, ir-)',
        en: 'Negative, Reversal & Degree Prefixes in Academic Lexis',
      },
      subtitle: {
        vi: 'malfunction, counterproductive, irreversible, disenfranchise',
        en: 'Break unfamiliar C1 words into prefix + root on sight',
      },
      goal: {
        vi: 'Giải mã nhanh các từ học thuật dài nhờ nhận diện lớp nghĩa của tiền tố phủ định và đối nghịch.',
        en: 'Decode long academic terms on sight by isolating negative and oppositional prefixes.',
      },
      intro: {
        vi: 'Đọc báo cáo tiếng Anh C1 mà gặp từ mới là tra từ điển ngay sẽ làm đứt mạch tư duy. Từ hình thái học (morphology) cho phép bạn tách tiền tố như "mal-" (xấu/hỏng), "counter-" (ngược lại), "dis-" (tước bỏ) để đoán chuẩn 80–90% nghĩa.',
        en: 'Stopping for a dictionary at every unfamiliar word breaks reading flow. Morphological decoding—splitting prefixes like "mal-" (bad), "counter-" (against), and "dis-" (deprive)—unlocks meaning instantly.',
      },
      vocab: [
        {
          en: 'malfunction',
          ipa: '/ˌmælˈfʌŋk.ʃən/',
          vi: 'trục trặc, hoạt động sai chức năng (mal- = xấu/lỗi + function)',
          example: 'A sensor malfunction distorted temperature readings across the cold-storage facility.',
          exampleVi: 'Một lỗi trục trặc cảm biến đã làm sai lệch số đo nhiệt độ toàn kho lạnh.',
        },
        {
          en: 'counterproductive',
          ipa: '/ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/',
          vi: 'phản tác dụng, gây kết quả ngược lại mong muốn (counter- + productive)',
          example: 'Micromanaging senior specialists often proves counterproductive to innovation.',
          exampleVi: 'Quản lý vi mô các chuyên gia cấp cao thường gây phản tác dụng đối với đổi mới sáng tạo.',
        },
        {
          en: 'irreversible',
          ipa: '/ˌɪr.ɪˈvɝː.sə.bəl/',
          vi: 'không thể đảo ngược, vĩnh viễn (ir- + reverse + -ible)',
          example: 'Unchecked groundwater depletion can cause irreversible soil subsidence.',
          exampleVi: 'Khai thác nước ngầm mất kiểm soát có thể gây sụt lún đất không thể đảo ngược.',
        },
        {
          en: 'disenfranchise',
          ipa: '/ˌdɪs.ɪnˈfræn.tʃaɪz/',
          vi: 'tước quyền tham gia, gạt ra bên lề (dis- + enfranchise)',
          example: 'Complex digital-only portals risk disenfranchising elderly residents.',
          exampleVi: 'Các cổng dịch vụ chỉ hỗ trợ trực tuyến phức tạp có nguy cơ tước quyền tiếp cận của người cao tuổi.',
        },
      ],
      patterns: [
        {
          en: 'Spotting [counter-] or [mal-] immediately signals a clash or defect, helping you decode words like [counterproductive] and [malfunction] without pausing.',
          vi: 'Nhận ra [counter-] hay [mal-] lập tức báo hiệu sự đối nghịch hoặc sai lỗi, giúp bạn giải mã [counterproductive] và [malfunction] mà không cần khựng lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'counterproductive /ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/ · irreversible /ˌɪr.ɪˈvɝː.sə.bəl/',
          ipa: '/ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv · ˌɪr.ɪˈvɝː.sə.bəl/',
          tip: {
            vi: 'Nhấn chính vào DUC trong "counterproductive" và VER trong "irreversible".',
            en: 'Place primary stress on DUC in "counterproductive" and VER in "irreversible".',
          },
          example: 'malfunction · counterproductive · irreversible · disenfranchise',
        },
      ],
      audioLines: [
        'Academic vocabulary looks intimidating only until you see its modular pieces.',
        'The prefix mal- marks something faulty, as in malfunction or malpractice.',
        'Similarly, counter- flags opposition—meaning counterproductive policies actively undermine your goal.',
        'Once you strip away ir-, dis-, and -ible, long words reveal straightforward logic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử tự tách nghĩa hai từ "malpractice" và "counterintuitive" bằng quy tắc tiền tố vừa học.',
          en: 'Listen and verbally break down "malpractice" and "counterintuitive" using today’s prefix rules.',
        },
      ],
      voicePromptEn: 'Recognizing prefixes like mal-, counter-, and ir- turns intimidating academic words into clear building blocks.',
      voicePromptVi: 'Nhận diện các tiền tố như mal-, counter- và ir- biến những từ học thuật dài dòng thành các mảnh ghép dễ hiểu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Tiền tố không gian & thời gian (circum-, trans-, pre-, inter-) & Bài nghe!',
        en: 'Day 2: Spatial and temporal prefixes plus a morphological listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'prefixes-time-position-scope',
      title: {
        vi: 'Tiền tố không gian, thời gian & phạm vi (circum-, trans-, pre-, inter-)',
        en: 'Spatial, Temporal & Scope Prefixes in Spoken Discourse',
      },
      subtitle: {
        vi: 'circumvent, transcend, prerequisite, intermittent',
        en: 'Infer movement across, around, before, or between boundaries',
      },
      goal: {
        vi: 'Nghe hiểu và đoán chuẩn nghĩa các động từ, tính từ học thuật chứa tiền tố định hướng không gian–thời gian.',
        en: 'Comprehend and infer academic verbs and adjectives built on spatial and temporal prefixes.',
      },
      intro: {
        vi: 'Tiền tố định hướng như "circum-" (vòng quanh), "trans-" (vượt qua), "pre-" (trước) và "inter-" (giữa/đứt quãng) xuất hiện dày đặc trong bài giảng và họp chiến lược. Hôm nay bạn luyện nghe giải mã trực tiếp!',
        en: 'Directional prefixes—circum- (around), trans- (across/beyond), pre- (before), and inter- (between)—power academic lectures and strategy briefings. Let’s train your ear to decode them live.',
      },
      vocab: [
        {
          en: 'circumvent',
          ipa: '/ˌsɝː.kəmˈvent/',
          vi: 'lách, đi vòng để né tránh quy định hoặc trở ngại (circum- = vòng quanh)',
          example: 'Regulators closed a loophole that firms used to circumvent emissions caps.',
          exampleVi: 'Cơ quan quản lý đã bịt lỗ hổng mà các công ty từng dùng để lách trần phát thải.',
        },
        {
          en: 'transcend',
          ipa: '/trænˈsend/',
          vi: 'vượt lên trên giới hạn thông thường (trans- = vượt qua)',
          example: 'Great storytelling transcends cultural borders and speaks to shared human hopes.',
          exampleVi: 'Nghệ thuật kể chuyện xuất sắc vượt qua ranh giới văn hóa và chạm tới hy vọng chung của nhân loại.',
        },
        {
          en: 'prerequisite',
          ipa: '/ˌpriːˈrek.wə.zɪt/',
          vi: 'điều kiện tiên quyết phải có trước (pre- + require)',
          example: 'Data hygiene is a non-negotiable prerequisite for reliable AI forecasting.',
          exampleVi: 'Làm sạch dữ liệu là điều kiện tiên quyết không thể thương lượng để dự báo AI chính xác.',
        },
        {
          en: 'intermittent',
          ipa: '/ˌɪn.t̬ɚˈmɪt.ənt/',
          vi: 'ngắt quãng, lúc có lúc không (inter- = xen giữa)',
          example: 'Intermittent connectivity in rural clinics delayed real-time patient uploads.',
          exampleVi: 'Kết nối chập chờn tại các phòng khám vùng sâu làm chậm việc tải hồ sơ bệnh nhân theo thời gian thực.',
        },
      ],
      patterns: [
        {
          en: 'Because [circum-] means around and [trans-] means across, you can infer that [circumvent] means bypassing a rule while [transcend] means rising above it.',
          vi: 'Vì [circum-] nghĩa là vòng quanh còn [trans-] là vượt qua, bạn suy ra ngay [circumvent] là lách luật còn [transcend] là vượt lên trên giới hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'circumvent /ˌsɝː.kəmˈvent/ · prerequisite /ˌpriːˈrek.wə.zɪt/',
          ipa: '/ˌsɝː.kəmˈvent · ˌpriːˈrek.wə.zɪt/',
          tip: {
            vi: 'Nhấn VENT trong "circumvent" và REK trong "prerequisite" (/zɪt/ ngắn ở cuối).',
            en: 'Stress VENT in "circumvent" and REK in "prerequisite" with a crisp /-zɪt/.',
          },
          example: 'circumvent · transcend · prerequisite · intermittent',
        },
      ],
      audioLines: [
        'Spatial prefixes work like miniature compasses inside academic English.',
        'When a report warns that vendors circumvent safety audits, circum- pictures them walking around the rule.',
        'Likewise, prerequisite points to what comes pre- or before everything else can launch.',
        'Even intermittent glitches make sense once you hear inter- meaning broken by gaps between bursts.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn giải thích hình thái học, trả lời 3 câu hỏi trắc nghiệm và đặt 1 câu với "prerequisite".',
          en: 'Listen to the morphology guide, complete the 3-item quiz, and record one sentence using "prerequisite".',
        },
      ],
      voicePromptEn: 'Clear governance is a prerequisite so teams neither circumvent rules nor suffer intermittent oversight.',
      voicePromptVi: 'Quản trị minh bạch là điều kiện tiên quyết để các nhóm không lách quy định hay chịu cảnh giám sát chập chờn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Gốc từ Latin/Hy Lạp quyền năng (cred, voc, spec, dict)!',
        en: 'Day 3: High-yield Latin and Greek roots that unlock dozens of C1 words!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe cách phân tích tiền tố và chọn câu diễn giải đúng nhất.',
          en: 'Listen to the prefix breakdowns and choose the most accurate interpretation.',
        },
        items: [
          {
            id: 'w373-d2-q1',
            audioText: 'When a report warns that vendors circumvent safety audits, circum- pictures them walking around the rule.',
            question: {
              vi: 'Dựa vào tiền tố "circum-", động từ "circumvent" có nghĩa là gì?',
              en: 'Based on the prefix "circum-", what does "circumvent" mean?',
            },
            options: [
              'To enforce a rule more strictly',
              'To bypass or find a way around a rule',
              'To rewrite a policy after an audit',
              'To accelerate safety inspections',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Circum-" (vòng quanh) giúp đoán ngay "circumvent" là đi vòng để né hoặc lách một quy định.',
              en: 'Since "circum-" means around, "circumvent" means bypassing or getting around a rule.',
            },
          },
          {
            id: 'w373-d2-q2',
            audioText: 'Likewise, prerequisite points to what comes pre- or before everything else can launch.',
            question: {
              vi: 'Theo đoạn nghe, "prerequisite" dùng để chỉ điều gì?',
              en: 'What does a "prerequisite" refer to according to the audio?',
            },
            options: [
              'An optional bonus added after launch',
              'A conflict between two departments',
              'Something required beforehand before proceeding',
              'A temporary pause in operations',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Tiền tố "pre-" (trước) chỉ điều kiện bắt buộc phải đáp ứng trước khi bước tiếp.',
              en: 'The prefix "pre-" signals a condition required before anything else can proceed.',
            },
          },
          {
            id: 'w373-d2-q3',
            audioText: 'Even intermittent glitches make sense once you hear inter- meaning broken by gaps between bursts.',
            question: {
              vi: 'Sự cố "intermittent" có đặc điểm gì?',
              en: 'How does an "intermittent" glitch behave?',
            },
            options: [
              'It stops permanently and never returns',
              'It occurs occasionally with gaps in between',
              'It spreads rapidly to every user at once',
              'It fixes itself before launch',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tiền tố "inter-" gợi ý các khoảng xen giữa, nên "intermittent" nghĩa là ngắt quãng, lúc có lúc không.',
              en: '"Inter-" signals gaps between occurrences, so "intermittent" means stopping and starting at intervals.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'latin-greek-roots-academic-verbs',
      title: {
        vi: 'Gốc từ Latin/Hy Lạp cốt lõi: Cred, Voc, Spec, Dict',
        en: 'High-Yield Academic Roots: Cred, Voc, Spec & Dict',
      },
      subtitle: {
        vi: 'unequivocal, retrospective, credibility, contradictory',
        en: 'Unlock entire word families from four core classical roots',
      },
      goal: {
        vi: 'Nắm vững 4 gốc từ học thuật phổ biến nhất để suy luận nghĩa của cả họ từ C1 mà không cần học vẹt.',
        en: 'Master four powerhouse roots to infer meanings across entire C1 word families without rote memorization.',
      },
      intro: {
        vi: 'Biết gốc "cred" (tin), "voc" (giọng/gọi), "spec" (nhìn) và "dict" (nói), bạn mở khóa hàng chục từ C1 cùng lúc: credibility, unequivocal, retrospective, contradictory. Hôm nay ta ghép gốc từ vào phát biểu thực tế.',
        en: 'Know four roots—cred (believe), voc (voice), spec (look), and dict (say)—and dozens of C1 terms click into focus. Today you put those roots into sharp executive speech.',
      },
      vocab: [
        {
          en: 'unequivocal',
          ipa: '/ˌʌn.ɪˈkwɪv.ə.kəl/',
          vi: 'rõ ràng dứt khoát, không mập mờ hai nghĩa (un- + equal + voc = không hai lời)',
          example: 'The ethics board issued an unequivocal ban on undisclosed sponsored reviews.',
          exampleVi: 'Hội đồng đạo đức đã ban hành lệnh cấm dứt khoát đối với các bài đánh giá tài trợ không công khai.',
        },
        {
          en: 'retrospective',
          ipa: '/ˌret.rəˈspek.tɪv/',
          vi: 'nhìn lại quá khứ, hồi cứu (retro- = ngược lại + spec = nhìn)',
          example: 'After every major release, our team holds a candid retrospective to spot process friction.',
          exampleVi: 'Sau mỗi đợt phát hành lớn, nhóm chúng tôi họp hồi cứu thẳng thắn để tìm điểm nghẽn quy trình.',
        },
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'uy tín, độ tin cậy (cred = tin + -ibility)',
          example: 'Admitting uncertainty early actually strengthens an expert’s long-term credibility.',
          exampleVi: 'Thừa nhận sự chưa chắc chắn từ sớm thực ra lại củng cố uy tín dài hạn của chuyên gia.',
        },
        {
          en: 'contradictory',
          ipa: '/ˌkɑːn.trəˈdɪk.tɚ.i/',
          vi: 'mâu thuẫn, trái ngược nhau (contra- = chống + dict = nói)',
          example: 'Two contradictory memos from finance left regional managers unsure which budget applied.',
          exampleVi: 'Hai thông báo mâu thuẫn từ phòng tài chính khiến các quản lý khu vực không biết áp dụng ngân sách nào.',
        },
      ],
      patterns: [
        {
          en: 'In our [retrospective], we saw that [contradictory] updates hurt [credibility], so the next policy must be [unequivocal].',
          vi: 'Trong buổi [hồi cứu], ta thấy các cập nhật [mâu thuẫn] làm tổn hại [uy tín], nên chính sách tới phải thật [rõ ràng dứt khoát].',
        },
      ],
      pronunciation: [
        {
          sound: 'unequivocal /ˌʌn.ɪˈkwɪv.ə.kəl/ · contradictory /ˌkɑːn.trəˈdɪk.tɚ.i/',
          ipa: '/ˌʌn.ɪˈkwɪv.ə.kəl · ˌkɑːn.trəˈdɪk.tɚ.i/',
          tip: {
            vi: 'Nhấn âm 3 KWIV trong "unequivocal" và âm 3 DIK trong "contradictory".',
            en: 'Stress KWIV in "unequivocal" and DIK in "contradictory".',
          },
          example: 'unequivocal · retrospective · credibility · contradictory',
        },
      ],
      audioLines: [
        'One Latin root often anchors twenty high-frequency C1 words.',
        'Hear spec—to look—and retrospective instantly pictures looking back over past events.',
        'Hear dict—to speak—and contradictory pictures statements speaking against each other.',
        'Likewise, unequivocal literally means not speaking with two equal voices—completely clear.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói mượt hai từ dài "unequivocal" và "contradictory" trong một câu tự đặt.',
          en: 'Listen and practice delivering "unequivocal" and "contradictory" smoothly in an original sentence.',
        },
      ],
      voicePromptEn: 'A rigorous retrospective clears up contradictory rules and restores credibility with unequivocal guidance.',
      voicePromptVi: 'Buổi họp hồi cứu chặt chẽ giúp gỡ bỏ các quy định mâu thuẫn và khôi phục uy tín bằng hướng dẫn dứt khoát.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hậu tố chuyển từ loại & Độ chính xác học thuật (-ity, -ize, -ous)!',
        en: 'Day 4: Derivational suffixes (-ity, -ize, -ous) for abstract C1 precision!',
      },
    },
    {
      dayNumber: 4,
      slug: 'suffixes-shifting-word-class-precision',
      title: {
        vi: 'Hậu tố chuyển loại từ & Danh từ hóa học thuật (-ity, -ize, -ous)',
        en: 'Derivational Suffixes & Abstract Precision',
      },
      subtitle: {
        vi: 'ubiquitous, marginalize, ambiguity, substantiate',
        en: 'Shift fluently between adjectives, verbs, and abstract nouns',
      },
      goal: {
        vi: 'Nhận diện hậu tố để đoán ngay loại từ (danh/động/tính từ) và chuyển đổi linh hoạt cấu trúc câu ở mức C1.',
        en: 'Use suffixes to identify word class immediately and nominalize or verbalize ideas smoothly.',
      },
      intro: {
        vi: 'Trong tiếng Anh C1, hậu tố là công cụ nén ý cực mạnh: "-ous" tạo tính từ mô tả bản chất (ubiquitous), "-ize/-ate" biến ý niệm thành hành động (marginalize, substantiate), còn "-ity" tạo danh từ trừu tượng (ambiguity).',
        en: 'Suffixes compress complex ideas at C1: "-ous" marks pervasive traits (ubiquitous), "-ize/-ate" turns concepts into action (marginalize, substantiate), and "-ity" builds crisp abstract nouns (ambiguity).',
      },
      vocab: [
        {
          en: 'ubiquitous',
          ipa: '/juːˈbɪk.wə.t̬əs/',
          vi: 'có mặt khắp nơi, phổ biến đến mức đâu cũng thấy',
          example: 'Contactless QR payments have become virtually ubiquitous across urban markets.',
          exampleVi: 'Thanh toán QR không tiếp xúc đã trở nên phổ biến gần như khắp mọi khu chợ đô thị.',
        },
        {
          en: 'marginalize',
          ipa: '/ˈmɑːr.dʒə.nə.laɪz/',
          vi: 'đẩy ra bên lề, làm giảm vai trò hoặc tiếng nói',
          example: 'Relying solely on automated filters can unintentionally marginalize non-standard accents.',
          exampleVi: 'Chỉ dựa vào bộ lọc tự động có thể vô tình đẩy những giọng địa phương ít phổ biến ra bên lề.',
        },
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'sự mơ hồ, nước đôi, có thể hiểu nhiều cách',
          example: 'Clause four contains enough ambiguity to spark disputes over renewal fees.',
          exampleVi: 'Điều khoản bốn chứa đủ sự mơ hồ để làm bùng lên tranh chấp về phí gia hạn.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh bằng cơ sở thực tế, củng cố bằng bằng chứng',
          example: 'Any bold productivity claim must be substantiated with controlled usage metrics.',
          exampleVi: 'Mọi tuyên bố táo bạo về năng suất đều phải được chứng minh bằng số liệu đo lường có đối chứng.',
        },
      ],
      patterns: [
        {
          en: 'Even when an issue feels [ubiquitous], we must still [substantiate] our critique and strip out [ambiguity] before policies [marginalize] anyone.',
          vi: 'Ngay cả khi một vấn đề có vẻ [phổ biến khắp nơi], ta vẫn phải [chứng minh bằng dẫn chứng] và loại bỏ [sự mơ hồ] trước khi chính sách [đẩy ai đó ra bên lề].',
        },
      ],
      pronunciation: [
        {
          sound: 'ubiquitous /juːˈbɪk.wə.t̬əs/ · ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/',
          ipa: '/juːˈbɪk.wə.t̬əs · ˌæm.bɪˈɡjuː.ə.t̬i/',
          tip: {
            vi: 'Nhấn BIK trong "ubiquitous" (yoo-BIK-wuh-tus) và GYOO trong "ambiguity".',
            en: 'Stress BIK in "ubiquitous" (yoo-BIK-wuh-tus) and GYOO in "ambiguity".',
          },
          example: 'ubiquitous · marginalize · ambiguity · substantiate',
        },
      ],
      audioLines: [
        'Suffixes tell you how a word behaves inside a sentence before you even know its exact translation.',
        'Hear -ity in ambiguity or ubiquity, and you know the speaker is naming an abstract quality.',
        'Hear -ize or -ate in marginalize and substantiate, and you immediately recognize deliberate action.',
        'Mastering suffix families lets you reshape stiff clauses into sleek C1 prose.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử chuyển "ubiquitous" thành danh từ "ubiquity" rồi nói thành câu hoàn chỉnh.',
          en: 'Listen and shift "ubiquitous" into its abstract noun "ubiquity" inside a complete spoken sentence.',
        },
      ],
      voicePromptEn: 'Although mobile tools are ubiquitous, providers must substantiate claims and eliminate legal ambiguity.',
      voicePromptVi: 'Dù công cụ di động có mặt khắp nơi, nhà cung cấp vẫn phải chứng minh tuyên bố và xóa bỏ sự mơ hồ pháp lý.',
      nextDayTeaser: {
        vi: 'Ngày 5: Kết hợp hình thái học & manh mối ngữ cảnh để đọc hiểu văn bản lạ!',
        en: 'Day 5: Combining morphology with context clues to decode unfamiliar texts!',
      },
    },
    {
      dayNumber: 5,
      slug: 'contextual-morphology-synthesis',
      title: {
        vi: 'Tổng hợp: Kết hợp gốc từ & ngữ cảnh để suy luận nghĩa',
        en: 'Synthesizing Morphology & Context Clues in Unfamiliar Texts',
      },
      subtitle: {
        vi: 'infer, etymology, derivative, coalesce',
        en: 'Cross-check word parts against contrast and example clues',
      },
      goal: {
        vi: 'Kết hợp phân tích tiền tố–gốc–hậu tố với manh mối đối lập trong câu để tự tin đoán nghĩa từ mới khi đọc và nghe.',
        en: 'Combine morphological breakdown with surrounding contrast clues to infer new C1 vocabulary reliably.',
      },
      intro: {
        vi: 'Gốc từ chỉ cho bạn khung nghĩa sơ bộ; kết hợp thêm từ nối đối lập ("whereas", "far from") hoặc ví dụ đi kèm sẽ giúp bạn chốt nghĩa chuẩn xác 100% mà không sợ bẫy "từ gần giống giả" (false friends).',
        en: 'Word roots give you a rough sketch; pairing them with surrounding contrast signals ("whereas," "far from") or appositives locks in exact meaning without falling for misleading roots.',
      },
      vocab: [
        {
          en: 'infer',
          ipa: '/ɪnˈfɝː/',
          vi: 'suy luận ra từ dữ kiện gián tiếp (khác với "imply" là hàm ý)',
          example: 'From the sharp drop in bounce rate, readers can infer that the new layout worked.',
          exampleVi: 'Từ việc tỷ lệ thoát giảm mạnh, người đọc có thể suy ra rằng bố cục mới đã phát huy hiệu quả.',
        },
        {
          en: 'etymology',
          ipa: '/ˌet̬.əˈmɑː.lə.dʒi/',
          vi: 'từ nguyên học (nguồn gốc lịch sử và sự biến đổi của từ)',
          example: 'Tracing a word’s etymology often reveals vivid physical metaphors behind abstract terms.',
          exampleVi: 'Lần theo từ nguyên học thường hé lộ những ẩn dụ vật lý sống động đằng sau các khái niệm trừu tượng.',
        },
        {
          en: 'derivative',
          ipa: '/dɪˈrɪv.ə.t̬ɪv/',
          vi: 'từ phái sinh / sản phẩm bắt chước thiếu sáng tạo (tùy ngữ cảnh)',
          example: 'While critics dismissed the film as derivative, linguists studied its derivative terminology.',
          exampleVi: 'Trong khi giới phê bình chê bộ phim thiếu nguyên bản, giới ngôn ngữ lại nghiên cứu hệ thuật ngữ phái sinh của nó.',
        },
        {
          en: 'coalesce',
          ipa: '/ˌkoʊ.əˈles/',
          vi: 'hợp nhất, quy tụ lại thành một khối thống nhất (co- = cùng + alescere = lớn lên)',
          example: 'Scattered neighborhood initiatives began to coalesce into a citywide transit coalition.',
          exampleVi: 'Các sáng kiến rời rạc ở khu dân cư bắt đầu quy tụ thành một liên minh giao thông toàn thành phố.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [etymology] with contrast cues in the clause, you can [infer] why scattered groups [coalesce] instead of splitting further.',
          vi: 'Bằng cách ghép [từ nguyên] với dấu hiệu đối lập trong mệnh đề, bạn có thể [suy luận] vì sao các nhóm rời rạc [hợp nhất] thay vì tiếp tục phân rã.',
        },
      ],
      pronunciation: [
        {
          sound: 'etymology /ˌet̬.əˈmɑː.lə.dʒi/ · coalesce /ˌkoʊ.əˈles/',
          ipa: '/ˌet̬.əˈmɑː.lə.dʒi · ˌkoʊ.əˈles/',
          tip: {
            vi: 'Nhấn âm 3 MOL trong "etymology" và âm 3 LES trong "coalesce".',
            en: 'Stress MOL in "etymology" and LES in "coalesce".',
          },
          example: 'infer · etymology · derivative · coalesce',
        },
      ],
      audioLines: [
        'Morphology is sharpest when paired with surrounding context rather than treated as guesswork.',
        'Seeing co- in coalesce hints at coming together, and a contrast like "from fragmented pilots" confirms it.',
        'Even tracing brief etymology helps you remember subtle shifts in derivative meanings.',
        'Over time, you infer complex academic vocabulary seamlessly without breaking concentration.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và tự thu âm 45 giây giải thích quy trình 2 bước đoán từ mới (tách gốc + soi ngữ cảnh).',
          en: 'Listen and record a 45-second explanation of the two-step inference method: dissect roots, then verify context.',
        },
      ],
      voicePromptEn: 'Combining quick etymology checks with context cues lets you infer unfamiliar C1 words on the fly.',
      voicePromptVi: 'Kết hợp kiểm tra nhanh từ nguyên với manh mối ngữ cảnh giúp bạn suy luận từ C1 lạ ngay khi đang đọc hoặc nghe.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill tách nghĩa từ học thuật trong 8 giây!',
        en: 'Day 6: Speed Drill—decode dense C1 academic terms within 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week373-morphology-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giải mã từ học thuật không cần từ điển',
        en: 'Speed Drill: Unpacking Academic Words Live',
      },
      subtitle: {
        vi: 'unprecedented, deconstruct, hypothetical, multifaceted',
        en: 'Decode multi-affix C1 terms and respond within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh giải thích nghĩa của các từ học thuật nhiều phụ tố trong giao tiếp trực tiếp.',
        en: 'Rapidly unpack and explain multi-affix academic vocabulary in live conversation.',
      },
      intro: {
        vi: 'Bài luyện tốc độ hôm nay kiểm tra khả năng tách tiền tố–gốc–hậu tố ngay trong đầu khi nghe một thuật ngữ dài và phản hồi tự nhiên bằng lời của bạn trong 8 giây.',
        en: 'Today’s Speed Drill challenges you to unpack dense multi-affix terms mentally and explain them clearly in your own words within 8 seconds.',
      },
      vocab: [
        {
          en: 'unprecedented',
          ipa: '/ʌnˈpres.ə.den.t̬əd/',
          vi: 'chưa từng có tiền lệ (un- + precede + -ent + -ed)',
          example: 'Solar adoption expanded at an unprecedented pace across Southeast Asia last year.',
          exampleVi: 'Việc ứng dụng điện mặt trời đã mở rộng với tốc độ chưa từng có tiền lệ tại Đông Nam Á năm ngoái.',
        },
        {
          en: 'deconstruct',
          ipa: '/ˌdiː.kənˈstrʌkt/',
          vi: 'giải cấu trúc, mổ xẻ từng phần để phân tích (de- + con- + struct)',
          example: 'Let’s deconstruct the pricing complaint before redesigning the entire subscription tier.',
          exampleVi: 'Hãy mổ xẻ khiếu nại về giá trước khi thiết kế lại toàn bộ gói thuê bao.',
        },
        {
          en: 'hypothetical',
          ipa: '/ˌhaɪ.pəˈθet̬.ɪ.kəl/',
          vi: 'mang tính giả định, giả thuyết chưa xảy ra (hypo- + thesis)',
          example: 'That worst-case forecast is purely hypothetical rather than an active baseline.',
          exampleVi: 'Dự báo kịch bản xấu nhất đó thuần túy mang tính giả định chứ không phải kịch bản nền hiện tại.',
        },
        {
          en: 'multifaceted',
          ipa: '/ˌmʌl.t̬iˈfæs.ə.t̬əd/',
          vi: 'đa diện, nhiều khía cạnh phức tạp (multi- + facet)',
          example: 'Urban housing affordability is a multifaceted challenge requiring zoning and transit reform.',
          exampleVi: 'Khả năng chi trả nhà ở đô thị là bài toán đa diện đòi hỏi cải cách quy hoạch lẫn giao thông.',
        },
      ],
      patterns: [
        {
          en: 'If we [deconstruct] this [multifaceted] term, we can move past [hypothetical] guesses and grasp why the shift is [unprecedented].',
          vi: 'Nếu [mổ xẻ] thuật ngữ [đa diện] này, ta có thể vượt qua phỏng đoán [giả định] và hiểu vì sao sự chuyển dịch là [chưa từng có tiền lệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'unprecedented /ʌnˈpres.ə.den.t̬əd/ · multifaceted /ˌmʌl.t̬iˈfæs.ə.t̬əd/',
          ipa: '/ʌnˈpres.ə.den.t̬əd · ˌmʌl.t̬iˈfæs.ə.t̬əd/',
          tip: {
            vi: 'Nhấn âm 2 PRES trong "unprecedented" và âm 3 FAS trong "multifaceted".',
            en: 'Stress PRES in "unprecedented" and FAS in "multifaceted".',
          },
          example: 'unprecedented · deconstruct · hypothetical · multifaceted',
        },
      ],
      audioLines: [
        'Dense academic words carry their own roadmap inside prefixes and roots.',
        'Unprecedented simply means nothing has preceded it before.',
        'Deconstruct invites you to take a structure apart piece by piece, just like morphology itself.',
        'Respond rapidly as you unpack three unfamiliar combinations in our Speed Drill.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, nói rõ nghĩa của tiền tố và ngữ cảnh.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each, naming both word parts and real meaning.',
        },
      ],
      voicePromptEn: 'When we deconstruct multifaceted terms like unprecedented, complex reports become instantly transparent.',
      voicePromptVi: 'Khi ta giải cấu trúc các từ đa diện như "unprecedented", những báo cáo phức tạp trở nên sáng rõ ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội thảo nghiên cứu—Giải thích thuật ngữ chuyên sâu cho khán giả đa ngành!',
        en: 'Day 7: Role-play translating dense academic terminology in a live research seminar!',
      },
      speedDrill: [
        {
          id: 'w373-sd1',
          promptEn: 'A speaker warns of "irreversible, counterproductive mandates." Unpack both adjectives quickly in plain English.',
          promptVi: 'Diễn giả cảnh báo về "irreversible, counterproductive mandates". Giải thích nhanh nghĩa hai tính từ này bằng tiếng Anh dễ hiểu.',
          sampleAnswerEn: 'Irreversible means impossible to undo, and counterproductive means rules that backfire against their own goal.',
          sampleAnswerVi: '"Irreversible" nghĩa là không thể đảo ngược, còn "counterproductive" là các quy định phản tác dụng với chính mục tiêu đặt ra.',
          targetSeconds: 8,
        },
        {
          id: 'w373-sd2',
          promptEn: 'You read "a prerequisite to circumvent intermittent ambiguity" in a dense whitepaper. Summarize what it means.',
          promptVi: 'Bạn đọc thấy cụm "a prerequisite to circumvent intermittent ambiguity" trong báo cáo. Tóm tắt nhanh ý nghĩa.',
          sampleAnswerEn: 'It means a required first step so teams can avoid occasional confusion or unclear wording.',
          sampleAnswerVi: 'Nó chỉ một điều kiện tiên quyết cần làm trước để tránh sự mơ hồ lúc có lúc không.',
          targetSeconds: 8,
        },
        {
          id: 'w373-sd3',
          promptEn: 'An article claims a study offers "unequivocal, substantiated credibility." Explain the strength of that phrase.',
          promptVi: 'Một bài báo viết nghiên cứu mang lại "unequivocal, substantiated credibility". Giải thích sức nặng của cụm này.',
          sampleAnswerEn: 'It signals crystal-clear trustworthiness backed by solid, verifiable evidence rather than guesswork.',
          sampleAnswerVi: 'Nó khẳng định uy tín rõ ràng không mập mờ, được chứng minh bằng bằng chứng vững chắc chứ không phải suy đoán.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week373-research-seminar-roleplay',
      title: {
        vi: 'Nhập vai: Giải mã thuật ngữ trong hội thảo đa ngành',
        en: 'Role-Play: Translating Dense Academic Terms in a Seminar',
      },
      subtitle: {
        vi: 'jargon, accessible, dissect, reconcile',
        en: '6-turn seminar Q&A with Dr. Patel',
      },
      goal: {
        vi: 'Vận dụng tư duy hình thái học để giải thích và đối chiếu thuật ngữ học thuật mượt mà trong thảo luận chuyên môn.',
        en: 'Use morphological breakdown and clear paraphrasing smoothly in a live academic seminar.',
      },
      intro: {
        vi: 'Bạn tham gia tọa đàm liên ngành cùng Tiến sĩ Patel: khán giả gồm cả kỹ sư, nhà quản lý và sinh viên. Hãy giúp giải mã các thuật ngữ học thuật nặng nề thành ngôn ngữ sắc gọn, dễ hiểu mà không mất chiều sâu C1!',
        en: 'You are co-leading an interdisciplinary seminar with Dr. Patel for engineers, managers, and students. Help dissect dense academic terms clearly without losing C1 precision.',
      },
      vocab: [
        {
          en: 'jargon',
          ipa: '/ˈdʒɑːr.ɡən/',
          vi: 'thuật ngữ chuyên ngành khó hiểu với người ngoài cuộc',
          example: 'Stripping out unnecessary jargon made the public health brief immediately actionable.',
          exampleVi: 'Lược bỏ thuật ngữ chuyên ngành rườm rà giúp bản tóm tắt y tế công cộng dễ áp dụng ngay.',
        },
        {
          en: 'accessible',
          ipa: '/əkˈses.ə.bəl/',
          vi: 'dễ tiếp cận, dễ hiểu đối với đông đảo người nghe',
          example: 'Good science communicators keep rigorous ideas accessible without dumbing them down.',
          exampleVi: 'Người truyền thông khoa học giỏi giữ cho ý tưởng chặt chẽ vẫn dễ tiếp cận mà không làm tầm thường hóa nội dung.',
        },
        {
          en: 'dissect',
          ipa: '/daɪˈsekt/',
          vi: 'mổ xẻ, phân tích cặn kẽ từng lớp thành phần',
          example: 'Let’s dissect the root of that legal clause before signing off on the partnership.',
          exampleVi: 'Hãy phân tích cặn kẽ gốc rễ của điều khoản pháp lý đó trước khi ký kết hợp tác.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, đối chiếu làm khớp hai dữ kiện tưởng chừng trái ngược',
          example: 'We still need to reconcile two contradictory surveys from Q1 and Q2.',
          exampleVi: 'Chúng ta vẫn cần dung hòa hai khảo sát có vẻ mâu thuẫn từ quý 1 và quý 2.',
        },
      ],
      patterns: [
        {
          en: 'To make that [jargon] more [accessible], let’s [dissect] its roots and [reconcile] the [contradictory] claims plainly.',
          vi: 'Để biến [thuật ngữ] kia trở nên [dễ tiếp cận] hơn, hãy [mổ xẻ] gốc từ của nó và [dung hòa] các nhận định [mâu thuẫn] thật mạch lạc.',
        },
      ],
      pronunciation: [
        {
          sound: 'accessible /əkˈses.ə.bəl/ · reconcile /ˈrek.ən.saɪl/',
          ipa: '/əkˈses.ə.bəl · ˈrek.ən.saɪl/',
          tip: {
            vi: 'Nhấn âm 2 SES trong "accessible" và âm đầu REK trong "reconcile".',
            en: 'Stress SES in "accessible" and REK in "reconcile".',
          },
          example: 'jargon · accessible · dissect · reconcile',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Patel',
          text: 'Our policy brief uses phrases like "disenfranchising communities" and "irreversible externalities." Will general readers follow?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'If we briefly dissect the prefixes—dis- meaning taking access away, and ir- meaning impossible to undo—the terms turn accessible right away.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Patel',
          text: 'Good idea. Also, one reviewer flagged "contradictory retrospective datasets." How should we frame that?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s translate the jargon plainly: looking back at past records revealed conflicting numbers we now need to reconcile.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Patel',
          text: 'And what about keeping the recommendation section sharp without sounding hypothetical?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We can anchor each prerequisite with substantiated examples so readers infer an unequivocal takeaway.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm với Tiến sĩ Patel và thu âm 1 phút chia sẻ mẹo đoán nghĩa từ học thuật không cần từ điển.',
          en: 'Complete all 6 turns with Dr. Patel and record a 1-minute summary on decoding academic vocabulary without a dictionary.',
        },
      ],
      voicePromptEn: 'Dissecting roots makes dense jargon accessible so diverse teams can reconcile conflicting findings.',
      voicePromptVi: 'Mổ xẻ gốc từ giúp thuật ngữ nặng nề trở nên dễ hiểu để các nhóm đa ngành dung hòa được những phát hiện trái chiều.',
      nextDayTeaser: {
        vi: 'Tuần 374: Ngôn ngữ chỉ mức độ chắc chắn & Đánh giá rủi ro (Epistemic Language)!',
        en: 'Week 374: Epistemic Language—Certainty, Probability & Risk Calibration!',
      },
      rolePlay: {
        scenario: {
          vi: 'Chuẩn bị tài liệu hội thảo đa ngành cùng Tiến sĩ Patel: biến thuật ngữ học thuật thành thông điệp dễ hiểu mà vẫn chuẩn xác.',
          en: 'Seminar prep with Dr. Patel: translate dense academic terminology into accessible C1 clarity.',
        },
        partnerName: 'Dr. Patel',
        learnerRole: 'Điều phối viên nghiên cứu (Research Communicator)',
        lines: [
          {
            speaker: 'partner',
            en: 'Half our seminar audience comes from outside economics—do you think phrases like "disenfranchise" and "counterproductive" create a jargon barrier?',
            vi: 'Nửa khán giả hội thảo không thuộc ngành kinh tế—bạn thấy các từ như "disenfranchise" và "counterproductive" có tạo rào cản thuật ngữ không?',
          },
          {
            speaker: 'learner',
            en: 'A quick root check makes them accessible: we can dissect "counterproductive" as policies that backfire, and "disenfranchise" as shutting groups out.',
            vi: 'Chỉ cần tách gốc từ nhanh là dễ hiểu ngay: ta có thể giải thích "counterproductive" là chính sách phản tác dụng, còn "disenfranchise" là tước quyền tham gia của một nhóm.',
            hint: {
              vi: 'Dùng "accessible", "dissect" và giải nghĩa ngắn gọn hai từ.',
              en: 'Use "accessible", "dissect", and paraphrase both terms.',
            },
          },
          {
            speaker: 'partner',
            en: 'Helpful! What about this sentence: "Retrospective audits uncovered contradictory claims with lingering ambiguity"?',
            vi: 'Hữu ích đấy! Còn câu này thì sao: "Retrospective audits uncovered contradictory claims with lingering ambiguity"?',
          },
          {
            speaker: 'learner',
            en: 'Without heavy jargon, that simply means looking back at past records exposed conflicting reports we must reconcile.',
            vi: 'Bỏ bớt thuật ngữ nặng, câu đó đơn giản là nhìn lại hồ sơ cũ đã lộ ra các báo cáo mâu thuẫn mà ta cần đối chiếu dung hòa.',
            hint: {
              vi: 'Dùng "jargon", "reconcile" và diễn giải "retrospective" + "contradictory".',
              en: 'Use "jargon", "reconcile", and unpack "retrospective" + "contradictory".',
            },
          },
          {
            speaker: 'partner',
            en: 'Much cleaner. Finally, how do we keep our closing call-to-action strong rather than purely hypothetical?',
            vi: 'Gọn gàng hơn nhiều rồi. Cuối cùng, làm sao giữ lời kêu gọi hành động mạnh mẽ thay vì chỉ mang tính giả định?',
          },
          {
            speaker: 'learner',
            en: 'Let’s state each prerequisite clearly and substantiate it with real cases so the audience takes away an unequivocal conclusion.',
            vi: 'Hãy nêu rõ từng điều kiện tiên quyết và chứng minh bằng ví dụ thực tế để khán giả rút ra kết luận dứt khoát.',
            hint: {
              vi: 'Dùng "prerequisite", "substantiate" và "unequivocal".',
              en: 'Use "prerequisite", "substantiate", and "unequivocal".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_374 = buildWeekLessons({
  weekNumber: 374,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngôn ngữ chỉ mức độ chắc chắn & Đánh giá rủi ro',
  weekTitleEn: 'Epistemic Language: Certainty & Probability',
  days: [
    {
      dayNumber: 1,
      slug: 'high-certainty-undeniable-inevitable',
      title: {
        vi: 'Mức độ chắc chắn cao: Inevitable, Incontrovertible & Untenable',
        en: 'High Epistemic Certainty Without Overclaiming',
      },
      subtitle: {
        vi: 'inevitable, incontrovertible, bound to, untenable',
        en: 'Express near-certain outcomes backed by structural logic',
      },
      goal: {
        vi: 'Diễn đạt mức độ chắc chắn gần như tuyệt đối (90–100%) bằng ngôn ngữ học thuật chặt chẽ thay vì chỉ lặp lại "100% sure".',
        en: 'Express high epistemic certainty with precision rather than relying on casual absolutes.',
      },
      intro: {
        vi: 'Trong tiếng Anh C1, nói "always" hay "definitely" liên tục dễ khiến lập luận bị cảm tính. Ngôn ngữ nhận thức (epistemic language) giúp bạn định vị chính xác mức độ chắc chắn: điều gì là tất yếu (inevitable), điều gì không thể bác bỏ (incontrovertible), và vị thế nào không thể trụ vững (untenable).',
        en: 'Repeating "definitely" sounds blunt at C1. Epistemic language lets you signal exact confidence—what is structurally inevitable, what rests on incontrovertible proof, and which stance has become untenable.',
      },
      vocab: [
        {
          en: 'inevitable',
          ipa: '/ˌɪnˈev.ə.t̬ə.bəl/',
          vi: 'tất yếu, không thể tránh khỏi về mặt xu thế hoặc nhân quả',
          example: 'With operating costs rising annually, fee restructuring became virtually inevitable.',
          exampleVi: 'Khi chi phí vận hành tăng hằng năm, việc tái cấu trúc mức phí gần như là điều tất yếu.',
        },
        {
          en: 'incontrovertible',
          ipa: '/ˌɪn.kɑːn.trəˈvɝː.t̬ə.bəl/',
          vi: 'không thể chối cãi, không thể bác bỏ vì chứng cứ quá rõ ràng',
          example: 'Timestamped server logs provided incontrovertible proof of when the outage began.',
          exampleVi: 'Nhật ký máy chủ có dấu thời gian cung cấp bằng chứng không thể bác bỏ về thời điểm sự cố bắt đầu.',
        },
        {
          en: 'bound to',
          ipa: '/baʊnd tuː/',
          vi: 'chắc chắn sẽ xảy ra (dựa trên quy luật tự nhiên hoặc logic hiển nhiên)',
          example: 'Skipping load tests before a major sale is bound to trigger checkout bottlenecks.',
          exampleVi: 'Bỏ qua kiểm thử chịu tải trước đợt khuyến mãi lớn chắc chắn sẽ gây tắc nghẽn khâu thanh toán.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể giữ vững, không thể biện hộ hay duy trì được nữa',
          example: 'Once the defect rate doubled, keeping the legacy supplier became commercially untenable.',
          exampleVi: 'Một khi tỷ lệ lỗi tăng gấp đôi, việc giữ nhà cung cấp cũ trở nên không thể duy trì được nữa.',
        },
      ],
      patterns: [
        {
          en: 'Given the [incontrovertible] trend line, delaying reform is [bound to] create an [untenable] backlog, making change [inevitable].',
          vi: 'Với đường xu hướng [không thể chối cãi] này, trì hoãn cải tổ [chắc chắn sẽ] tạo ra tồn đọng [không thể chống đỡ], khiến thay đổi trở thành [tất yếu].',
        },
      ],
      pronunciation: [
        {
          sound: 'inevitable /ˌɪnˈev.ə.t̬ə.bəl/ · untenable /ʌnˈten.ə.bəl/',
          ipa: '/ˌɪnˈev.ə.t̬ə.bəl · ʌnˈten.ə.bəl/',
          tip: {
            vi: 'Nhấn âm 2 EV trong "inevitable" và âm 2 TEN trong "untenable".',
            en: 'Stress EV in "inevitable" and TEN in "untenable".',
          },
          example: 'inevitable · incontrovertible · bound to · untenable',
        },
      ],
      audioLines: [
        'Strong arguments reserve absolute certainty for moments when evidence genuinely earns it.',
        'If hard telemetry confirms an issue, call that proof incontrovertible rather than merely strong.',
        'When incentives point in only one direction, an outcome is bound to follow or even inevitable.',
        'At that threshold, defending the status quo becomes logically untenable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 nhận định công việc dùng cả "bound to" và "untenable".',
          en: 'Listen to the 4 lines and record a workplace assessment using both "bound to" and "untenable".',
        },
      ],
      voicePromptEn: 'Given the incontrovertible cost data, maintaining manual workflows is bound to become untenable.',
      voicePromptVi: 'Trước dữ liệu chi phí không thể chối cãi, việc duy trì quy trình thủ công chắc chắn sẽ trở nên bất khả thi.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ngôn ngữ xác suất vừa phải (60–80%) & Bài kiểm tra nghe đánh giá độ tin cậy!',
        en: 'Day 2: Calibrated probability (60–80%) & Epistemic Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'probability-hedging-plausible-likely',
      title: {
        vi: 'Xác suất có căn cứ: Plausible, Tentative & Preponderance',
        en: 'Calibrated Probability & Measured Hedging',
      },
      subtitle: {
        vi: 'plausible, tentative, preponderance, conceivable',
        en: 'Distinguish strong likelihood from bare possibility in forecasts',
      },
      goal: {
        vi: 'Nghe hiểu và hiệu chỉnh chính xác mức độ chắc chắn trung bình (50–80%) trong báo cáo dự báo và thảo luận rủi ro.',
        en: 'Listen for and calibrate mid-to-high probability expressions accurately in risk forecasts.',
      },
      intro: {
        vi: 'Thực tế kinh doanh hiếm khi đen–trắng 100%. Đôi khi một giả thuyết nghe hợp lý (plausible), kết luận mới chỉ tạm thời (tentative), hoặc phần lớn bằng chứng nghiêng về một phía (preponderance). Hôm nay bạn luyện tai bắt chuẩn từng nấc xác suất này.',
        en: 'Real-world decisions rarely sit at 0% or 100%. Often a mechanism is plausible, a forecast stays tentative, or the preponderance of evidence tilts one way. Today you sharpen your ear for these calibrated rungs.',
      },
      vocab: [
        {
          en: 'plausible',
          ipa: '/ˈplɔː.zə.bəl/',
          vi: 'hợp lý, có vẻ đáng tin và có thể giải thích được',
          example: 'Supply bottlenecks offer a plausible explanation for the sudden Q4 price uptick.',
          exampleVi: 'Nút thắt nguồn cung đưa ra một lời giải thích hợp lý cho đợt tăng giá đột ngột quý 4.',
        },
        {
          en: 'tentative',
          ipa: '/ˈten.tə.t̬ɪv/',
          vi: 'tạm thời, dè dặt, chưa chốt chắc chắn hoàn toàn',
          example: 'Because only half the cohort reported back, our regional estimate remains tentative.',
          exampleVi: 'Vì mới chỉ một nửa nhóm khảo sát phản hồi, ước tính khu vực của chúng tôi vẫn mang tính tạm thời.',
        },
        {
          en: 'preponderance',
          ipa: '/prɪˈpɑːn.dɚ.əns/',
          vi: 'sự áp đảo, phần lớn nghiêng hẳn về một phía (thường dùng với "of evidence")',
          example: 'The preponderance of clinical data favors early screening over delayed intervention.',
          exampleVi: 'Phần lớn áp đảo dữ liệu lâm sàng ủng hộ tầm soát sớm hơn là can thiệp muộn.',
        },
        {
          en: 'conceivable',
          ipa: '/kənˈsiː.və.bəl/',
          vi: 'có thể hình dung được, có khả năng xảy ra (dù xác suất chưa cao)',
          example: 'It is conceivable that battery costs will fall faster if solid-state scaling succeeds.',
          exampleVi: 'Có thể hình dung chi phí pin sẽ giảm nhanh hơn nếu quy mô sản xuất pin thể rắn thành công.',
        },
      ],
      patterns: [
        {
          en: 'While this timeline remains [tentative], the [preponderance] of evidence makes a Q3 recovery [plausible]—and faster gains [conceivable].',
          vi: 'Dù mốc thời gian này vẫn mang tính [tạm thời], [phần lớn áp đảo] bằng chứng cho thấy đà phục hồi quý 3 là [hợp lý]—và mức tăng nhanh hơn cũng [có thể hình dung được].',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɔː.zə.bəl/ · preponderance /prɪˈpɑːn.dɚ.əns/',
          ipa: '/ˈplɔː.zə.bəl · prɪˈpɑːn.dɚ.əns/',
          tip: {
            vi: 'Đọc /z/ rõ giữa từ "plausible" và nhấn âm 2 PON trong "preponderance".',
            en: 'Keep the voiced /z/ in "plausible" and stress PON in "preponderance".',
          },
          example: 'plausible · tentative · preponderance · conceivable',
        },
      ],
      audioLines: [
        'Smart analysts never flatten every probability onto a single vague "maybe."',
        'Calling a hypothesis conceivable merely admits it is possible in theory.',
        'Labeling it plausible means real mechanisms support it, even if early data stays tentative.',
        'Once the preponderance of evidence points one way, confidence rises without pretending absolute certainty.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân bậc xác suất, làm bài trắc nghiệm 3 câu và thu âm lại một dự báo công việc dùng "tentative" và "plausible".',
          en: 'Listen to the probability ladder, complete the 3-item quiz, and record a forecast using "tentative" and "plausible".',
        },
      ],
      voicePromptEn: 'Our budget forecast is still tentative, yet the preponderance of demand signals makes steady growth plausible.',
      voicePromptVi: 'Dự báo ngân sách vẫn mang tính tạm thời, nhưng phần lớn tín hiệu nhu cầu khiến mức tăng trưởng ổn định là hợp lý.',
      nextDayTeaser: {
        vi: 'Ngày 3: Diễn đạt sự hoài nghi, rủi ro thấp & giả định thiếu căn cứ (Dubious vs. Remote)!',
        en: 'Day 3: Voicing sharp skepticism and low-probability risks (Dubious vs. Remote)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định về thang đo xác suất và chọn phương án chính xác nhất.',
          en: 'Listen to each statement on the probability scale and select the best answer.',
        },
        items: [
          {
            id: 'w374-d2-q1',
            audioText: 'Calling a hypothesis conceivable merely admits it is possible in theory.',
            question: {
              vi: 'Theo đoạn nghe, từ "conceivable" biểu thị mức độ chắc chắn nào?',
              en: 'What degree of likelihood does "conceivable" express here?',
            },
            options: [
              'Virtually guaranteed by hard proof',
              'Simply possible in theory, without strong backing yet',
              'Completely disproven by past records',
              'Backed by the majority of clinical studies',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Conceivable" chỉ mới thừa nhận một khả năng có thể tưởng tượng ra về mặt lý thuyết.',
              en: '"Conceivable" merely acknowledges theoretical possibility rather than high probability.',
            },
          },
          {
            id: 'w374-d2-q2',
            audioText: 'Labeling it plausible means real mechanisms support it, even if early data stays tentative.',
            question: {
              vi: 'Sự khác biệt chính của một giả thuyết "plausible" so với "conceivable" là gì?',
              en: 'How does a "plausible" hypothesis differ from a merely "conceivable" one?',
            },
            options: [
              'It has zero supporting mechanisms',
              'It is already final and unchangeable',
              'Real mechanisms support it, though early data may remain provisional',
              'It applies only to financial audits',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Plausible" có cơ chế thực tế hậu thuẫn, dù dữ liệu ban đầu có thể vẫn đang dè dặt (tentative).',
              en: '"Plausible" means real mechanisms support the claim, even while initial data stays tentative.',
            },
          },
          {
            id: 'w374-d2-q3',
            audioText: 'Once the preponderance of evidence points one way, confidence rises without pretending absolute certainty.',
            question: {
              vi: 'Cụm "preponderance of evidence" cho thấy điều gì?',
              en: 'What does "the preponderance of evidence" indicate?',
            },
            options: [
              'The bulk of available evidence favors one conclusion, short of 100% certainty',
              'All studies contradict each other equally',
              'No measurements have been collected yet',
              'The speaker refuses to take any position',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Phần lớn áp đảo bằng chứng nghiêng về một hướng làm tăng độ tự tin mà không cần phóng đại thành tuyệt đối.',
              en: 'It signals that the weight of evidence clearly leans one way without claiming absolute certainty.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'skepticism-improbability-remote-risk',
      title: {
        vi: 'Hoài nghi có cơ sở & Rủi ro xác suất thấp: Dubious vs. Remote',
        en: 'Low Probability, Skepticism & Conditional Risk',
      },
      subtitle: {
        vi: 'dubious, remote, unsubstantiated, implausible',
        en: 'Challenge weak claims and separate rare tail risks from likely threats',
      },
      goal: {
        vi: 'Diễn đạt thái độ hoài nghi chuyên nghiệp trước các tuyên bố thiếu chứng cứ hoặc kịch bản khó xảy ra.',
        en: 'Express measured skepticism toward weak claims and low-probability scenarios without sounding dismissive.',
      },
      intro: {
        vi: 'Khi muốn phản bác một dự báo thiếu căn cứ mà vẫn giữ phong thái điềm tĩnh chuẩn C1, đừng chỉ nói "That’s impossible!" Hãy phân biệt giữa điều đáng ngờ (dubious), điều chưa có chứng cứ (unsubstantiated), và rủi ro rất mong manh (remote).',
        en: 'When pushing back on weak projections at C1, avoid blunt dismissals like "Impossible!" Distinguish between dubious logic, unsubstantiated claims, and remote tail risks.',
      },
      vocab: [
        {
          en: 'dubious',
          ipa: '/ˈduː.bi.əs/',
          vi: 'đáng ngờ, thiếu đáng tin cậy, còn nhiều dấu hỏi',
          example: 'Financial analysts expressed dubious views on whether the merger would double margins overnight.',
          exampleVi: 'Giới phân tích tài chính bày tỏ sự hoài nghi về việc thương vụ sáp nhập có thể nhân đôi biên lợi nhuận chỉ sau một đêm.',
        },
        {
          en: 'remote',
          ipa: '/rɪˈmoʊt/',
          vi: 'rất mong manh, xác suất xảy ra cực thấp (dùng với chance / possibility / risk)',
          example: 'Even though the risk of total grid failure is remote, hospitals keep backup generators ready.',
          exampleVi: 'Dù nguy cơ sập lưới điện hoàn toàn rất mong manh, các bệnh viện vẫn luôn chuẩn bị máy phát dự phòng.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬əd/',
          vi: 'chưa được chứng minh bằng dữ kiện, vô căn cứ',
          example: 'Regulators fined the supplement maker for making unsubstantiated health promises.',
          exampleVi: 'Cơ quan quản lý phạt hãng thực phẩm bổ sung vì đưa ra những lời hứa sức khỏe vô căn cứ.',
        },
        {
          en: 'implausible',
          ipa: '/ɪmˈplɔː.zə.bəl/',
          vi: 'khó tin, phi lý xét theo cơ chế thực tế',
          example: 'Claiming zero onboarding friction across forty legacy offices sounds highly implausible.',
          exampleVi: 'Tuyên bố sẽ không có chút vướng mắc nào khi triển khai ở bốn mươi văn phòng cũ nghe thật khó tin.',
        },
      ],
      patterns: [
        {
          en: 'Because the projection relies on [unsubstantiated] assumptions, achieving it on schedule looks [implausible]—and the upside seems [dubious] at best.',
          vi: 'Vì dự báo dựa trên những giả định [chưa có căn cứ], việc đạt đúng tiến độ trông thật [khó tin]—và lợi ích kỳ vọng nghe cũng rất [đáng ngờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'dubious /ˈduː.bi.əs/ · unsubstantiated /ˌʌn.səbˈstæn.ʃi.eɪ.t̬əd/',
          ipa: '/ˈduː.bi.əs · ˌʌn.səbˈstæn.ʃi.eɪ.t̬əd/',
          tip: {
            vi: 'Nhấn âm đầu DOO trong "dubious" và âm STAN trong "unsubstantiated".',
            en: 'Stress DOO in "dubious" and STAN in "unsubstantiated".',
          },
          example: 'dubious · remote · unsubstantiated · implausible',
        },
      ],
      audioLines: [
        'Measured skepticism persuades boards far better than emotional pushback.',
        'Calling a promise unsubstantiated simply asks where the supporting measurements live.',
        'Likewise, labeling a shortcut implausible or dubious invites rigor without attacking anyone personally.',
        'Meanwhile, acknowledging that a worst-case risk is remote keeps contingency planning proportionate.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện phản biện lịch sự một cam kết phóng đại bằng cụm "unsubstantiated" và "implausible".',
          en: 'Listen and practice pushing back politely on an overhyped pitch using "unsubstantiated" and "implausible".',
        },
      ],
      voicePromptEn: 'While a catastrophic outage remains a remote risk, promising zero downtime without testing sounds implausible and dubious.',
      voicePromptVi: 'Dù sự cố sập toàn hệ thống chỉ là rủi ro mong manh, việc hứa không gián đoạn mà không kiểm thử nghe thật khó tin và đáng ngờ.',
      nextDayTeaser: {
        vi: 'Ngày 4: Trạng từ nhận thức & Quản trị rủi ro có điều kiện (Ostensibly, Contingent on)!',
        en: 'Day 4: Epistemic adverbs and conditional risk mitigation!',
      },
    },
    {
      dayNumber: 4,
      slug: 'epistemic-adverbs-modals-risk-matrix',
      title: {
        vi: 'Trạng từ nhận thức & Điều kiện ràng buộc rủi ro',
        en: 'Epistemic Adverbs & Risk-Weighted Forecasting',
      },
      subtitle: {
        vi: 'ostensibly, presumably, contingent on, mitigate',
        en: 'Separate surface appearances from conditions that control outcomes',
      },
      goal: {
        vi: 'Sử dụng trạng từ nhận thức và cụm điều kiện để phân biệt bề nổi với bản chất rủi ro khi trình bày dự án.',
        en: 'Use epistemic adverbs and conditional structures to separate stated motives from underlying risk drivers.',
      },
      intro: {
        vi: 'Hai trạng từ cực "đắt" ở trình độ C1 là "ostensibly" (bề ngoài có vẻ là vậy, nhưng thực chất có thể khác) và "presumably" (có thể suy đoán hợp lý là). Kết hợp cùng "contingent on" (phụ thuộc vào) và "mitigate" (giảm nhẹ), bạn sẽ phân tích rủi ro như chuyên gia thực thụ.',
        en: 'Two razor-sharp C1 adverbs—"ostensibly" (on the surface, though perhaps not in reality) and "presumably" (reasonably assumed)—pair naturally with "contingent on" and "mitigate" in executive risk analysis.',
      },
      vocab: [
        {
          en: 'ostensibly',
          ipa: '/ɑːˈsten.sə.bli/',
          vi: 'bề ngoài thì có vẻ như vậy, theo lý do công bố (hàm ý nghi ngờ nhẹ động cơ thật)',
          example: 'The fee hike was ostensibly introduced to simplify tiers, though margins also rose sharply.',
          exampleVi: 'Đợt tăng phí bề ngoài được đưa ra để đơn giản hóa các gói, dù biên lợi nhuận cũng tăng mạnh.',
        },
        {
          en: 'presumably',
          ipa: '/prɪˈzuː.mə.bli/',
          vi: 'có lẽ là, theo suy đoán hợp lý dựa trên hoàn cảnh',
          example: 'The summit was pushed to November, presumably to give negotiators extra drafting time.',
          exampleVi: 'Hội nghị thượng đỉnh được dời sang tháng Mười Một, có lẽ để các nhà đàm phán có thêm thời gian soạn thảo.',
        },
        {
          en: 'contingent on',
          ipa: '/kənˈtɪn.dʒənt ɑːn/',
          vi: 'phụ thuộc vào điều kiện tiên quyết nào đó mới xảy ra',
          example: 'Phase-two funding is strictly contingent on hitting a ninety-percent uptime benchmark.',
          exampleVi: 'Khoản vốn giai đoạn hai phụ thuộc chặt chẽ vào việc đạt chuẩn vận hành ổn định chín mươi phần trăm.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm nhẹ mức độ nghiêm trọng hoặc tác động rủi ro',
          example: 'Staggered rollouts help mitigate disruption if an unexpected software bug emerges.',
          exampleVi: 'Triển khai cuốn chiếu từng bước giúp giảm nhẹ gián đoạn nếu phát sinh lỗi phần mềm bất ngờ.',
        },
      ],
      patterns: [
        {
          en: 'The restructure was [ostensibly] designed for speed, yet full savings are [contingent on] training measures that [mitigate] early errors.',
          vi: 'Đợt tái cấu trúc [bề ngoài] nhằm tăng tốc, nhưng mức tiết kiệm trọn vẹn lại [phụ thuộc vào] các bước đào tạo giúp [giảm nhẹ] sai sót ban đầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'ostensibly /ɑːˈsten.sə.bli/ · presumably /prɪˈzuː.mə.bli/',
          ipa: '/ɑːˈsten.sə.bli · prɪˈzuː.mə.bli/',
          tip: {
            vi: 'Nhấn âm 2 STEN trong "ostensibly" và ZOO trong "presumably".',
            en: 'Stress STEN in "ostensibly" and ZOO in "presumably".',
          },
          example: 'ostensibly · presumably · contingent on · mitigate',
        },
      ],
      audioLines: [
        'Epistemic adverbs pack whole paragraphs of nuance into a single word.',
        'Saying a rule was ostensibly passed for safety signals that deeper motives may also exist.',
        'Saying a delay happened presumably due to weather signals a reasonable guess, not insider knowledge.',
        'Meanwhile, spelling out what success is contingent on lets teams mitigate downside early.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt một câu về kế hoạch của bản thân dùng "contingent on" và "mitigate".',
          en: 'Listen and craft one sentence about a personal or team goal using "contingent on" and "mitigate".',
        },
      ],
      voicePromptEn: 'Our expansion timeline is contingent on supplier audits designed to mitigate sudden quality drops.',
      voicePromptVi: 'Lộ trình mở rộng của chúng tôi phụ thuộc vào các đợt kiểm tra nhà cung cấp nhằm giảm nhẹ nguy cơ sụt giảm chất lượng đột ngột.',
      nextDayTeaser: {
        vi: 'Ngày 5: Khớp độ mạnh của ngôn từ với chất lượng bằng chứng (Calibration)!',
        en: 'Day 5: Matching epistemic confidence cleanly to the quality of evidence!',
      },
    },
    {
      dayNumber: 5,
      slug: 'evidence-threshold-probabilistic-synthesis',
      title: {
        vi: 'Tổng hợp: Khớp độ chắc chắn của câu nói với sức nặng chứng cứ',
        en: 'Matching Epistemic Strength to Evidence Quality',
      },
      subtitle: {
        vi: 'calibrate, warrant, speculative, corroborate',
        en: 'Avoid overstating guesses or understating proven trends',
      },
      goal: {
        vi: 'Tổng hợp thang ngôn ngữ nhận thức để cân chỉnh phát ngôn tương xứng với độ mạnh của dữ liệu đang có.',
        en: 'Calibrate spoken certainty proportionally to underlying evidence across speculative and verified cases.',
      },
      intro: {
        vi: 'Đỉnh cao của tư duy C1 là tính kỷ luật nhận thức (epistemic discipline): dữ liệu còn suy đoán (speculative) thì dùng "conceivable/tentative", còn khi nhiều nguồn độc lập xác thực chéo (corroborate), câu nói mới đủ cơ sở (warrant) để khẳng định chắc chắn.',
        en: 'Epistemic discipline defines C1 maturity: match speculative guesses with tentative phrasing, and reserve strong certainty for claims corroborated across independent sources.',
      },
      vocab: [
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh chính xác mức độ cho tương xứng với thực tế',
          example: 'Forecasting teams review past misses monthly to calibrate their confidence intervals.',
          exampleVi: 'Các nhóm dự báo rà soát sai số cũ hằng tháng để hiệu chỉnh khoảng tin cậy của mình.',
        },
        {
          en: 'warrant',
          ipa: '/ˈwɔːr.ənt/',
          vi: 'bảo chứng, đủ cơ sở hợp lý để biện minh cho một kết luận hoặc hành động',
          example: 'Three isolated complaints do not warrant scrapping a system used by fifty thousand people.',
          exampleVi: 'Ba lời phàn nàn đơn lẻ chưa đủ cơ sở để hủy bỏ một hệ thống đang phục vụ năm mươi nghìn người.',
        },
        {
          en: 'speculative',
          ipa: '/ˈspek.jə.lə.t̬ɪv/',
          vi: 'mang tính suy đoán, chưa có bằng chứng kiểm chứng vững chắc',
          example: 'Assigning exact revenue figures to an untested prototype remains largely speculative.',
          exampleVi: 'Gán con số doanh thu cụ thể cho một nguyên mẫu chưa thử nghiệm phần lớn vẫn mang tính suy đoán.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'xác thực chéo, củng cố thêm độ tin cậy bằng nguồn độc lập',
          example: 'Independent lab trials helped corroborate the battery maker’s longevity claims.',
          exampleVi: 'Các thử nghiệm phòng lab độc lập đã giúp xác thực chéo tuyên bố về độ bền pin của nhà sản xuất.',
        },
      ],
      patterns: [
        {
          en: 'Until independent tests [corroborate] these [speculative] figures, the data does not [warrant] bold promises—so let’s [calibrate] our language carefully.',
          vi: 'Chừng nào kiểm thử độc lập chưa [xác thực chéo] các con số [suy đoán] này, dữ liệu chưa đủ [cơ sở] cho lời hứa táo bạo—hãy [hiệu chỉnh] ngôn từ thật cẩn trọng.',
        },
      ],
      pronunciation: [
        {
          sound: 'speculative /ˈspek.jə.lə.t̬ɪv/ · corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/ˈspek.jə.lə.t̬ɪv · kəˈrɑː.bə.reɪt/',
          tip: {
            vi: 'Nhấn âm đầu SPEK trong "speculative" và âm 2 ROB trong "corroborate".',
            en: 'Stress SPEK in "speculative" and ROB in "corroborate".',
          },
          example: 'calibrate · warrant · speculative · corroborate',
        },
      ],
      audioLines: [
        'Overconfidence and excessive caution both distort decisions in different ways.',
        'When findings remain speculative, claiming certainty damages trust the moment projections slip.',
        'Equally, once independent studies corroborate a risk, hesitating to act is no longer warranted.',
        'Learning to calibrate epistemic weight turns every forecast into a credible decision tool.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 45 giây tóm tắt khi nào nên giữ giọng dè dặt và khi nào dữ liệu đủ sức khẳng định.',
          en: 'Listen and record a 45-second reflection on when to hedge cautiously versus when evidence warrants strong certainty.',
        },
      ],
      voicePromptEn: 'Calibrating epistemic tone ensures speculative ideas stay tentative until independent tests corroborate them.',
      voicePromptVi: 'Hiệu chỉnh giọng điệu nhận thức giúp các ý tưởng suy đoán giữ mức dè dặt cho đến khi kiểm thử độc lập xác thực chúng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill hiệu chỉnh mức độ chắc chắn trong 8 giây!',
        en: 'Day 6: Speed Drill—calibrate certainty and risk claims in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week374-epistemic-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Hiệu chỉnh độ chắc chắn & Rủi ro',
        en: 'Speed Drill: Calibrating Certainty Under Pressure',
      },
      subtitle: {
        vi: 'foreseeable, inconclusive, ascribe, hedge',
        en: 'Upgrade vague guesses into precise C1 risk statements in 8s',
      },
      goal: {
        vi: 'Phản xạ nhanh chuyển đổi câu nói cảm tính ("100% / never") sang mức độ xác suất chuẩn xác trong 8 giây.',
        en: 'Rapidly convert blunt absolutes into properly calibrated C1 probability statements.',
      },
      intro: {
        vi: 'Khi bị hỏi dồn trong cuộc họp, phản xạ thường thấy là nói quá chắc ("chắc chắn thắng") hoặc quá mơ hồ ("ai biết được"). Hôm nay bạn luyện 3 tình huống phản xạ 8 giây để giữ giọng điệu sắc bén, có chừng mực.',
        en: 'Under pressure, speakers swing between reckless absolutes and vague shrugs. Today’s 3 Speed Drill prompts train calm, calibrated risk framing within 8 seconds.',
      },
      vocab: [
        {
          en: 'foreseeable',
          ipa: '/fɔːrˈsiː.ə.bəl/',
          vi: 'có thể lường trước được trong tầm nhìn gần',
          example: 'Interest rates appear likely to stay elevated for the foreseeable future.',
          exampleVi: 'Lãi suất nhiều khả năng sẽ duy trì ở mức cao trong tương lai gần có thể lường trước.',
        },
        {
          en: 'inconclusive',
          ipa: '/ˌɪn.kənˈkluː.sɪv/',
          vi: 'chưa ngã ngũ, chưa đủ cơ sở rút ra kết luận dứt điểm',
          example: 'Early A/B test results were inconclusive because mobile traffic dipped over the holiday.',
          exampleVi: 'Kết quả thử nghiệm A/B ban đầu chưa ngã ngũ do lưu lượng di động giảm dịp nghỉ lễ.',
        },
        {
          en: 'ascribe',
          ipa: '/əˈskraɪb/',
          vi: 'quy nguyên nhân cho, gán kết quả cho yếu tố nào đó',
          example: 'It would be premature to ascribe the entire drop in churn to one button redesign.',
          exampleVi: 'Sẽ là vội vàng nếu quy toàn bộ mức giảm tỷ lệ rời bỏ cho một thay đổi nút bấm.',
        },
        {
          en: 'hedge',
          ipa: '/hedʒ/',
          vi: 'rào đón ngôn từ cho an toàn / phòng ngừa rủi ro tài chính',
          example: 'Experienced researchers hedge early conclusions until peer review confirms the sample.',
          exampleVi: 'Các nhà nghiên cứu dày dạn thường rào đón kết luận sớm cho tới khi bình duyệt xác nhận mẫu dữ liệu.',
        },
      ],
      patterns: [
        {
          en: 'Because the trial remains [inconclusive], we should [hedge] our forecast and avoid [ascribing] gains solely to one factor in the [foreseeable] term.',
          vi: 'Vì thử nghiệm vẫn [chưa ngã ngũ], ta nên [rào đón] dự báo và tránh [quy kết] thành quả chỉ cho một yếu tố trong giai đoạn [trước mắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'inconclusive /ˌɪn.kənˈkluː.sɪv/ · ascribe /əˈskraɪb/',
          ipa: '/ˌɪn.kənˈkluː.sɪv · əˈskraɪb/',
          tip: {
            vi: 'Nhấn âm 3 KLOO trong "inconclusive" và âm 2 SKRYB trong "ascribe".',
            en: 'Stress KLOO in "inconclusive" and SKRYB in "ascribe".',
          },
          example: 'foreseeable · inconclusive · ascribe · hedge',
        },
      ],
      audioLines: [
        'Epistemic precision shines brightest when an executive asks for a yes-or-no prediction.',
        'If trials are inconclusive, name that openly rather than fabricating false clarity.',
        'Avoid ascribing complex shifts to a single cause before evidence warrants it.',
        'Deliver crisp, calibrated answers across all three Speed Drill prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 bài Speed Drill trong 8 giây/câu, không bỏ lỡ từ khóa mức độ chắc chắn.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each without dropping calibration markers.',
        },
      ],
      voicePromptEn: 'When pilot findings stay inconclusive, smart leaders hedge expectations and avoid ascribing results prematurely.',
      voicePromptVi: 'Khi kết quả thử nghiệm chưa ngã ngũ, người lãnh đạo khôn ngoan biết rào đón kỳ vọng và tránh quy kết nguyên nhân vội vàng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp Ủy ban Rủi ro—Báo cáo xác suất & phương án dự phòng cùng Giám đốc Marcus!',
        en: 'Day 7: Role-play presenting probability assessments to Chief Risk Officer Marcus!',
      },
      speedDrill: [
        {
          id: 'w374-sd1',
          promptEn: 'A teammate declares a tiny two-week survey "proves 100% that customers hate the new pricing." Calibrate that claim.',
          promptVi: 'Một đồng nghiệp tuyên bố khảo sát nhỏ hai tuần "chứng minh 100% khách hàng ghét bảng giá mới". Hãy hiệu chỉnh nhận định này.',
          sampleAnswerEn: 'Those early findings are still inconclusive and tentative—they scarcely warrant an absolute claim before larger tests corroborate them.',
          sampleAnswerVi: 'Dữ liệu sớm đó vẫn chưa ngã ngũ và mới chỉ tạm thời—nó chưa đủ cơ sở cho kết luận tuyệt đối trước khi khảo sát lớn hơn xác thực.',
          targetSeconds: 8,
        },
        {
          id: 'w374-sd2',
          promptEn: 'Your CEO asks if a major supplier collapse could happen next quarter. The probability is under 5%, yet dangerous. Answer clearly.',
          promptVi: 'CEO hỏi liệu một nhà cung cấp lớn có thể sụp đổ quý tới không. Xác suất dưới 5% nhưng tác động lớn. Trả lời rõ.',
          sampleAnswerEn: 'The risk appears remote for the foreseeable quarter, yet we keep backup vendors ready to mitigate any sudden disruption.',
          sampleAnswerVi: 'Rủi ro đó khá mong manh trong quý tới, nhưng ta vẫn giữ sẵn nhà cung cấp dự phòng để giảm nhẹ gián đoạn bất ngờ.',
          targetSeconds: 8,
        },
        {
          id: 'w374-sd3',
          promptEn: 'A pitch promises to cut costs in half within 30 days with zero operational friction. Voice polite C1 skepticism.',
          promptVi: 'Một bản chào hàng hứa giảm một nửa chi phí trong 30 ngày mà không gây xáo trộn vận hành. Bày tỏ hoài nghi lịch sự chuẩn C1.',
          sampleAnswerEn: 'Without verified benchmarks, that timeline sounds implausible and dubious—any real savings are contingent on smooth staff adoption.',
          sampleAnswerVi: 'Nếu thiếu số liệu đối chứng, mốc thời gian đó nghe khó tin và đáng ngờ—mức tiết kiệm thực tế còn phụ thuộc vào sự thích ứng của nhân sự.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week374-risk-committee-roleplay',
      title: {
        vi: 'Nhập vai: Họp Ủy ban Rủi ro & Đánh giá xác suất',
        en: 'Role-Play: Risk Committee Probability Briefing',
      },
      subtitle: {
        vi: 'exposure, downside, contingency, prudence',
        en: '6-turn executive risk briefing with CRO Marcus',
      },
      goal: {
        vi: 'Điều phối trọn vẹn cuộc họp đánh giá rủi ro bằng hệ thống ngôn ngữ xác suất, chứng cứ và phương án giảm thiểu chuẩn C1.',
        en: 'Lead a realistic risk review using calibrated certainty, conditional dependencies, and mitigation terms.',
      },
      intro: {
        vi: 'Bạn trình bày trước Giám đốc Rủi ro Marcus về kế hoạch mở rộng hệ thống thanh toán sang thị trường mới. Hãy cân bằng giữa cơ hội và rủi ro bằng ngôn ngữ nhận thức chuẩn xác, không tô hồng cũng không bi quan quá đà!',
        en: 'You are briefing Chief Risk Officer Marcus on launching payment infrastructure in a new region. Present realistic probabilities and mitigations without overpromising or panicking.',
      },
      vocab: [
        {
          en: 'exposure',
          ipa: '/ɪkˈspoʊ.ʒɚ/',
          vi: 'mức độ phơi nhiễm rủi ro, phạm vi dễ bị tổn thất',
          example: 'Capping single-region credit limits keeps our financial exposure manageable.',
          exampleVi: 'Giới hạn hạn mức tín dụng tại một khu vực giúp mức độ phơi nhiễm rủi ro của chúng tôi trong tầm kiểm soát.',
        },
        {
          en: 'downside',
          ipa: '/ˈdaʊn.saɪd/',
          vi: 'rủi ro bất lợi, kịch bản tổn thất khi mọi việc không như ý',
          example: 'Before approving any venture, measure the maximum downside alongside projected gains.',
          exampleVi: 'Trước khi duyệt bất kỳ dự án nào, hãy đo lường rủi ro bất lợi tối đa song song với lợi nhuận dự kiến.',
        },
        {
          en: 'contingency',
          ipa: '/kənˈtɪn.dʒən.si/',
          vi: 'phương án dự phòng cho tình huống bất ngờ',
          example: 'A pre-funded liquidity contingency allows operations to run smoothly during banking delays.',
          exampleVi: 'Quỹ thanh khoản dự phòng được chuẩn bị trước giúp vận hành trơn tru khi ngân hàng xử lý chậm.',
        },
        {
          en: 'prudence',
          ipa: '/ˈpruː.dəns/',
          vi: 'sự thận trọng sáng suốt, cân nhắc thấu đáo trước rủi ro',
          example: 'Basic prudence dictates running a regional sandbox trial prior to full rollout.',
          exampleVi: 'Sự thận trọng tối thiểu đòi hỏi phải chạy thử nghiệm giới hạn theo khu vực trước khi triển khai diện rộng.',
        },
      ],
      patterns: [
        {
          en: 'Basic [prudence] calls for a clear [contingency] plan so our [exposure] to severe [downside] remains limited even if assumptions shift.',
          vi: 'Sự [thận trọng sáng suốt] đòi hỏi kế hoạch [dự phòng] rõ ràng để mức [phơi nhiễm rủi ro] trước [bất lợi] lớn luôn được giới hạn ngay cả khi giả định thay đổi.',
        },
      ],
      pronunciation: [
        {
          sound: 'exposure /ɪkˈspoʊ.ʒɚ/ · contingency /kənˈtɪn.dʒən.si/',
          ipa: '/ɪkˈspoʊ.ʒɚ · kənˈtɪn.dʒən.si/',
          tip: {
            vi: 'Đọc âm /ʒ/ mềm trong "exposure" (-zher) và nhấn âm TIN trong "contingency".',
            en: 'Use a soft /ʒ/ in "exposure" (-zher) and stress TIN in "contingency".',
          },
          example: 'exposure · downside · contingency · prudence',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Your expansion deck projects steady volume by Q3. How solid is that forecast right now?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Honestly, the revenue estimate is still tentative—early partner data makes growth plausible, though not guaranteed.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'I appreciate the honesty. What is our main exposure if local compliance approvals slip?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Our timeline is strictly contingent on licensing; if delays occur, fixed vendor retainers become the biggest downside.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Fair point. What prudence measures can mitigate that cost without freezing the whole pilot?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We built a milestone-based contingency clause so heavy spend starts only once regulators give unequivocal sign-off.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt báo cáo rủi ro với Marcus và thu âm 1 phút trình bày một kịch bản có điều kiện trong công việc của bạn.',
          en: 'Complete all 6 turns with Marcus and record a 1-minute conditional risk summary for a real project.',
        },
      ],
      voicePromptEn: 'Prudence means calibrating tentative upside while building contingency clauses that limit downside exposure.',
      voicePromptVi: 'Thận trọng sáng suốt là hiệu chỉnh kỳ vọng tạm thời đồng thời xây dựng điều khoản dự phòng để giới hạn mức độ phơi nhiễm bất lợi.',
      nextDayTeaser: {
        vi: 'Tuần 375: Từ nối diễn ngôn C1—By the same token, That said, Be that as it may!',
        en: 'Week 375: C1 Discourse Markers for Fluid Transitions!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp Ủy ban Rủi ro cùng Giám đốc Marcus: trình bày xác suất triển khai và cơ chế dự phòng cho dự án mở rộng.',
          en: 'Risk Committee briefing with CRO Marcus: calibrate launch probabilities and downside contingencies.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Trưởng dự án mở rộng (Expansion Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s stress-test your launch projections. Should the board treat Q3 profitability as virtually inevitable?',
            vi: 'Hãy kiểm thử dự báo ra mắt của bạn. Hội đồng có nên coi việc có lãi vào quý 3 gần như là tất yếu không?',
          },
          {
            speaker: 'learner',
            en: 'No—calling it inevitable would overstate speculative early numbers. Growth looks plausible, yet our timeline remains tentative.',
            vi: 'Không ạ—gọi là tất yếu sẽ phóng đại các con số sớm còn mang tính suy đoán. Tăng trưởng có vẻ hợp lý, nhưng lộ trình vẫn mang tính tạm thời.',
            hint: {
              vi: 'Dùng "inevitable", "speculative", "plausible" và "tentative".',
              en: 'Use "inevitable", "speculative", "plausible", and "tentative".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good calibration. What is our biggest operational downside if partner onboarding slows down?',
            vi: 'Hiệu chỉnh chuẩn đấy. Rủi ro bất lợi vận hành lớn nhất là gì nếu đối tác hòa nhập chậm?',
          },
          {
            speaker: 'learner',
            en: 'Because merchant volume is contingent on local integration, prolonged delays are bound to leave fixed server exposure idle.',
            vi: 'Vì lưu lượng giao dịch phụ thuộc vào tích hợp địa phương, chậm trễ kéo dài chắc chắn sẽ khiến chi phí máy chủ cố định bị đọng lãng phí.',
            hint: {
              vi: 'Dùng "contingent on", "bound to" và "exposure".',
              en: 'Use "contingent on", "bound to", and "exposure".',
            },
          },
          {
            speaker: 'partner',
            en: 'And how likely is a full regulatory freeze? Do we face an unsubstantiated rumor or a real threat?',
            vi: 'Và nguy cơ bị đóng băng pháp lý hoàn toàn cao đến đâu? Đó là tin đồn vô căn cứ hay mối đe dọa thật?',
          },
          {
            speaker: 'learner',
            en: 'A total freeze looks remote based on corroborated feedback, though prudence still dictates a phased contingency budget to mitigate downside.',
            vi: 'Đóng băng hoàn toàn có xác suất mong manh dựa trên phản hồi đã xác thực chéo, nhưng sự thận trọng vẫn đòi hỏi ngân sách dự phòng theo giai đoạn để giảm nhẹ bất lợi.',
            hint: {
              vi: 'Dùng "remote", "corroborated", "prudence", "contingency" và "mitigate".',
              en: 'Use "remote", "corroborated", "prudence", "contingency", and "mitigate".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_375 = buildWeekLessons({
  weekNumber: 375,
  level: 'Level B2→C1',
  weekTitleVi: 'Từ nối diễn ngôn C1: By the same token, That said, Be that as it may',
  weekTitleEn: 'C1 Discourse Markers for Fluid Transitions',
  days: [
    {
      dayNumber: 1,
      slug: 'parallel-logic-by-the-same-token',
      title: {
        vi: 'Từ nối logic song song: By the same token & In a similar vein',
        en: 'Parallel & Symmetric Logic: By the Same Token',
      },
      subtitle: {
        vi: 'by the same token, in a similar vein, reciprocal, analogous',
        en: 'Apply the same principle cleanly to a parallel or reverse case',
      },
      goal: {
        vi: 'Dùng thành thạo các từ nối C1 để mở rộng cùng một quy luật logic sang vế đối xứng hoặc lĩnh vực tương đồng.',
        en: 'Use C1 symmetric discourse markers to extend a principle logically to a parallel or reciprocal case.',
      },
      intro: {
        vi: 'Thay vì chỉ dùng "similarly" hay "also", người nói C1 dùng "by the same token" (theo cùng lẽ đó / ngược lại cũng đúng theo logic ấy) và "in a similar vein" (theo cùng mạch đó) để nối hai luận điểm chặt như đinh đóng cột.',
        en: 'Beyond basic "also" and "similarly," C1 speakers use "by the same token" (for the exact same logical reason) and "in a similar vein" to connect parallel arguments seamlessly.',
      },
      vocab: [
        {
          en: 'by the same token',
          ipa: '/baɪ ðə seɪm ˈtoʊ.kən/',
          vi: 'theo cùng lẽ đó, tương tự về mặt logic (nhấn mạnh cùng một nguyên tắc áp dụng cho vế kia)',
          example: 'Remote work grants staff deep focus; by the same token, it demands clearer written updates.',
          exampleVi: 'Làm việc từ xa cho nhân sự sự tập trung sâu; theo cùng lẽ đó, nó cũng đòi hỏi cập nhật bằng văn bản rõ ràng hơn.',
        },
        {
          en: 'in a similar vein',
          ipa: '/ɪn ə ˈsɪm.ə.lɚ veɪn/',
          vi: 'theo cùng mạch ý, cùng tinh thần đó',
          example: 'Cities are widening bike lanes; in a similar vein, regional rail is adding late-night departures.',
          exampleVi: 'Các thành phố đang mở rộng làn xe đạp; theo cùng mạch đó, tàu vùng cũng tăng thêm chuyến đêm.',
        },
        {
          en: 'reciprocal',
          ipa: '/rɪˈsɪp.rə.kəl/',
          vi: 'có đi có lại, tương hỗ lẫn nhau',
          example: 'Long-term mentoring thrives on reciprocal curiosity between junior and senior peers.',
          exampleVi: 'Cố vấn dài hạn phát triển nhờ sự tò mò học hỏi tương hỗ giữa người trẻ và người đi trước.',
        },
        {
          en: 'analogous',
          ipa: '/əˈnæl.ə.ɡəs/',
          vi: 'tương đồng về cấu trúc hoặc chức năng (dù khác bối cảnh)',
          example: 'Preventive code reviews are analogous to routine aircraft maintenance checks.',
          exampleVi: 'Việc rà soát mã nguồn phòng ngừa tương đồng với kiểm tra bảo dưỡng máy bay định kỳ.',
        },
      ],
      patterns: [
        {
          en: 'Flexible schedules boost retention; [by the same token], teams owe each other [reciprocal] clarity—and [in a similar vein], onboarding needs structure.',
          vi: 'Lịch làm việc linh hoạt giúp giữ chân nhân sự; [theo cùng lẽ đó], các nhóm cũng cần sự minh bạch [tương hỗ]—và [cùng mạch đó], quy trình hòa nhập cần bài bản.',
        },
      ],
      pronunciation: [
        {
          sound: 'by the same token /baɪ ðə seɪm ˈtoʊ.kən/ · analogous /əˈnæl.ə.ɡəs/',
          ipa: '/baɪ ðə seɪm ˈtoʊ.kən · əˈnæl.ə.ɡəs/',
          tip: {
            vi: 'Lướt nhẹ "by the" rồi nhấn vào SAME TO-ken; nhấn âm 2 NAL trong "analogous".',
            en: 'Keep "by the" light, stress SAME TO-ken, and stress NAL in "analogous".',
          },
          example: 'by the same token · in a similar vein · reciprocal · analogous',
        },
      ],
      audioLines: [
        'C1 fluency shows in how smoothly one thought hands the baton to the next.',
        'Use "by the same token" whenever one rule cuts both ways—if freedom grows, responsibility must too.',
        'Use "in a similar vein" when introducing a second, analogous example that shares the same spirit.',
        'Both markers replace choppy lists with natural, reasoned flow.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự nói một cặp câu cân bằng quyền lợi–trách nhiệm có dùng "by the same token".',
          en: 'Listen and record a two-part sentence balancing a benefit and duty using "by the same token".',
        },
      ],
      voicePromptEn: 'Consumers deserve transparent pricing; by the same token, businesses need predictable contract terms.',
      voicePromptVi: 'Người tiêu dùng xứng đáng có mức giá minh bạch; theo cùng lẽ đó, doanh nghiệp cũng cần điều khoản hợp đồng ổn định.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nhượng bộ khéo léo rồi lật ý (That said, Be that as it may) & Bài nghe!',
        en: 'Day 2: Graceful concessions—"That said" & "Be that as it may"—plus Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'concession-contrast-that-said-be-that',
      title: {
        vi: 'Nhượng bộ & Chuyển hướng mượt mà: That said & Be that as it may',
        en: 'Graceful Concession & Pivot: That Said & Be That as It May',
      },
      subtitle: {
        vi: 'that said, be that as it may, notwithstanding, concede',
        en: 'Acknowledge counterpoints cleanly before advancing your main stance',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng các cụm chuyển ý nhượng bộ (concessive pivots) giúp bài nói lập luận chặt mà vẫn lịch sự.',
        en: 'Listen for and deploy C1 concessive pivots that validate opposing points before steering the argument.',
      },
      intro: {
        vi: 'Khi muốn công nhận một ý phản biện là đúng nhưng vẫn giữ lập trường chính, nói "but" liên tục nghe khá thô. "That said" (nói vậy nhưng), "be that as it may" (dù điều đó có đúng đi nữa thì) và "notwithstanding" (bất chấp) tạo nhịp chuyển ý cực kỳ lịch lãm.',
        en: 'Overusing "but" sounds abrupt. C1 concessive pivots—"that said," "be that as it may," and "notwithstanding"—validate a counterpoint gracefully before moving your core point forward.',
      },
      vocab: [
        {
          en: 'that said',
          ipa: '/ðæt sed/',
          vi: 'nói vậy nhưng, tuy nhiên (dùng sau khi vừa công nhận một điểm tốt/đúng)',
          example: 'The prototype looks sleek; that said, battery drain under heavy load still worries me.',
          exampleVi: 'Nguyên mẫu trông rất mượt; nói vậy nhưng mức hao pin khi chạy nặng vẫn khiến tôi lo ngại.',
        },
        {
          en: 'be that as it may',
          ipa: '/biː ðæt æz ɪt meɪ/',
          vi: 'dù sự thật là vậy đi nữa thì (công nhận hoàn cảnh rồi đưa về trọng tâm bắt buộc)',
          example: 'Staff shortages delayed early reviews; be that as it may, Friday’s compliance deadline holds.',
          exampleVi: 'Thiếu nhân sự đã làm chậm khâu duyệt ban đầu; dù vậy đi nữa, hạn chót tuân thủ thứ Sáu vẫn giữ nguyên.',
        },
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪðˈstæn.dɪŋ/',
          vi: 'mặc dù, bất chấp (trang trọng, có thể đứng trước hoặc sau danh từ)',
          example: 'Their early missteps notwithstanding, the team delivered one of the cleanest launches all year.',
          exampleVi: 'Bất chấp những vấp váp ban đầu, cả nhóm vẫn tạo nên một trong những màn ra mắt gọn ghẽ nhất năm.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'nhượng bộ công nhận một điểm hợp lý của phía đối diện',
          example: 'Even fierce critics concede that regional rail cut commute times by twenty minutes.',
          exampleVi: 'Ngay cả những người chỉ trích gay gắt nhất cũng phải công nhận tàu vùng đã giảm hai mươi phút đi lại.',
        },
      ],
      patterns: [
        {
          en: 'I [concede] that initial costs run high; [that said], long-term savings—and [be that as it may], new safety rules—require upgrading now.',
          vi: 'Tôi [công nhận] chi phí ban đầu khá cao; [nói vậy nhưng] mức tiết kiệm dài hạn—và [dù thế nào đi nữa], quy chuẩn an toàn mới—đòi hỏi phải nâng cấp ngay.',
        },
      ],
      pronunciation: [
        {
          sound: 'be that as it may /biː ðæt æz ɪt meɪ/ · notwithstanding /ˌnɑːt.wɪðˈstæn.dɪŋ/',
          ipa: '/biː ðæt æz ɪt meɪ · ˌnɑːt.wɪðˈstæn.dɪŋ/',
          tip: {
            vi: 'Đọc liền nhịp "be that as-it MAY" (lên nhẹ ở cuối MAY) và nhấn STAN trong "notwithstanding".',
            en: 'Link "as-it MAY" smoothly with slight rise on MAY, and stress STAN in "notwithstanding".',
          },
          example: 'that said · be that as it may · notwithstanding · concede',
        },
      ],
      audioLines: [
        'Concessive discourse markers turn confrontation into balanced dialogue.',
        'When you open with "that said," listeners hear that you genuinely weighed the previous point before pivoting.',
        '"Be that as it may" goes one step further—it grants a valid excuse yet insists an essential constraint still stands.',
        'Meanwhile, "notwithstanding" lets formal speakers fold an obstacle neatly into a single clause.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích, hoàn thành bài nghe 3 câu và thu âm lại một câu chuyển ý dùng "that said".',
          en: 'Listen to the 4 lines, pass the 3-item quiz, and record a diplomatic pivot using "that said".',
        },
      ],
      voicePromptEn: 'The pilot took longer than hoped; that said, its core insights justify expanding next month.',
      voicePromptVi: 'Thử nghiệm tốn thời gian hơn kỳ vọng; nói vậy nhưng các phát hiện cốt lõi đủ sức chứng minh việc mở rộng tháng tới.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chuyển hướng trọng tâm sắc bén (For that matter, To that end, Vis-à-vis)!',
        en: 'Day 3: Reframing focus sharply with "For that matter" and "To that end"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe cách sử dụng từ nối nhượng bộ và chọn đáp án đúng nhất.',
          en: 'Listen to the explanations of concessive markers and choose the best answer.',
        },
        items: [
          {
            id: 'w375-d2-q1',
            audioText: 'When you open with "that said," listeners hear that you genuinely weighed the previous point before pivoting.',
            question: {
              vi: 'Cụm "that said" thực hiện chức năng gì trong câu nói?',
              en: 'What rhetorical function does "that said" perform in speech?',
            },
            options: [
              'It introduces a completely unrelated topic',
              'It dismisses the previous point as untrue',
              'It acknowledges the previous point before introducing a qualifying contrast',
              'It repeats the exact same idea in different words',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"That said" cho thấy bạn ghi nhận điểm vừa nói rồi mới đưa ra vế tương phản hoặc bổ sung điều kiện.',
              en: '"That said" signals you weighed the preceding point before pivoting to a contrast or caveat.',
            },
          },
          {
            id: 'w375-d2-q2',
            audioText: '"Be that as it may" goes one step further—it grants a valid excuse yet insists an essential constraint still stands.',
            question: {
              vi: 'Khi nào người nói thường dùng "Be that as it may"?',
              en: 'When is "Be that as it may" most effective?',
            },
            options: [
              'When conceding a real excuse or circumstance while maintaining that a rule or reality still holds',
              'When listing three parallel examples in chronological order',
              'When thanking an audience at the end of a talk',
              'When asking a stranger for directions',
            ],
            correctIndex: 0,
            explanation: {
              vi: '"Be that as it may" công nhận hoàn cảnh/lý do có thật, nhưng khẳng định giới hạn hay quyết định cốt lõi vẫn không đổi.',
              en: 'It grants that a circumstance or excuse may be true while insisting a core constraint still stands.',
            },
          },
          {
            id: 'w375-d2-q3',
            audioText: 'Meanwhile, "notwithstanding" lets formal speakers fold an obstacle neatly into a single clause.',
            question: {
              vi: 'Theo đoạn nghe, "notwithstanding" thuộc phong cách nào và có tác dụng gì?',
              en: 'What register and purpose characterize "notwithstanding"?',
            },
            options: [
              'Casual slang used to end phone calls',
              'A formal way to acknowledge an obstacle concisely within a sentence',
              'A marker used only in past-tense storytelling',
              'A filler phrase when a speaker forgets a word',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Notwithstanding" là từ nối trang trọng giúp gói gọn một trở ngại ("bất chấp...") ngay trong một mệnh đề gọn.',
              en: 'It is a formal connector that folds an obstacle ("despite...") smoothly into one clause.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reframing-putting-aside-discourse',
      title: {
        vi: 'Mở rộng mục tiêu & Đổi góc nhìn: To that end, For that matter',
        en: 'Purpose, Scope & Reframing: To That End & For That Matter',
      },
      subtitle: {
        vi: 'for that matter, to that end, vis-à-vis, crux',
        en: 'Connect goals to actions and widen scope smoothly in speech',
      },
      goal: {
        vi: 'Dùng các cụm dẫn mục đích và mở rộng phạm vi để giữ mạch thuyết trình C1 sắc sảo, không bị rời rạc.',
        en: 'Link objectives to concrete steps and broaden scope fluidly without stiff transitions.',
      },
      intro: {
        vi: 'Sau khi nêu mục tiêu lớn, muốn nối sang hành động cụ thể, dùng "to that end" (để hướng tới mục tiêu đó) mượt hơn hẳn "in order to do that". Còn khi muốn mở rộng nhận xét sang một đối tượng liên quan nữa ("hay nói rộng ra là..."), "for that matter" là vũ khí tự nhiên của người bản xứ.',
        en: 'To bridge a big goal to concrete action, "to that end" beats clunky "so in order to achieve that." And "for that matter" effortlessly widens a point to an equally relevant group.',
      },
      vocab: [
        {
          en: 'for that matter',
          ipa: '/fɔːr ðæt ˈmæt̬.ɚ/',
          vi: 'mà nói rộng ra thì, kể cả đối tượng liên quan kia cũng vậy',
          example: 'Our guidelines protect new hires—and, for that matter, outside contractors too.',
          exampleVi: 'Bộ quy tắc của chúng tôi bảo vệ nhân sự mới—mà nói rộng ra thì cả nhà thầu bên ngoài cũng vậy.',
        },
        {
          en: 'to that end',
          ipa: '/tə ðæt end/',
          vi: 'để hướng tới mục tiêu đó, nhằm đạt được kết quả vừa nêu',
          example: 'We want faster onboarding; to that end, every workflow will have a five-minute video guide.',
          exampleVi: 'Chúng tôi muốn quy trình hòa nhập nhanh hơn; nhằm mục tiêu đó, mọi quy trình sẽ có video hướng dẫn năm phút.',
        },
        {
          en: 'vis-à-vis',
          ipa: '/ˌviː.zəˈviː/',
          vi: 'trong tương quan với, xét đối chiếu với',
          example: 'Analysts evaluated our pricing power vis-à-vis regional competitors.',
          exampleVi: 'Các nhà phân tích đã đánh giá sức mạnh định giá của chúng ta trong tương quan với đối thủ khu vực.',
        },
        {
          en: 'crux',
          ipa: '/krʌks/',
          vi: 'điểm mấu chốt, cốt lõi quyết định của vấn đề',
          example: 'Pricing clarity, rather than feature count, is the real crux of customer trust.',
          exampleVi: 'Sự minh bạch về giá, chứ không phải số lượng tính năng, mới là điểm mấu chốt của niềm tin khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'Here is the [crux] of our position [vis-à-vis] new markets: stability matters—and [for that matter], speed too; [to that end], we open local hubs.',
          vi: 'Đây là [điểm mấu chốt] trong lập trường của ta [xét tương quan với] thị trường mới: ổn định rất quan trọng—[mà nói rộng ra], tốc độ cũng vậy; [nhằm mục tiêu đó], ta mở các trung tâm địa phương.',
        },
      ],
      pronunciation: [
        {
          sound: 'vis-à-vis /ˌviː.zəˈviː/ · crux /krʌks/',
          ipa: '/ˌviː.zəˈviː · krʌks/',
          tip: {
            vi: 'Đọc "vis-à-vis" là VEE-zuh-VEE (s thành âm /z/, bỏ âm s cuối); bật rõ cụm /ks/ cuối "crux".',
            en: 'Pronounce "vis-à-vis" as VEE-zuh-VEE (silent final s) and finish "crux" with crisp /-ks/.',
          },
          example: 'for that matter · to that end · vis-à-vis · crux',
        },
      ],
      audioLines: [
        'Strong speakers signal not just contrast, but purpose and scope.',
        '"To that end" acts like an arrow pointing directly from a stated goal to the action fulfilling it.',
        '"For that matter" widens your claim naturally so you never sound overly narrow.',
        'Pairing both around the crux of a debate keeps executive briefings tight.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói một mục tiêu học tập hoặc công việc nối sang hành động bằng "to that end".',
          en: 'Listen and record one goal-to-action statement using "to that end".',
        },
      ],
      voicePromptEn: 'Improving reliability is the crux of our roadmap; to that end, we are doubling test coverage—and for that matter, automating alerts.',
      voicePromptVi: 'Cải thiện độ ổn định là mấu chốt lộ trình; nhằm mục tiêu đó, chúng tôi tăng gấp đôi phạm vi kiểm thử—và mở rộng ra, tự động hóa cả cảnh báo.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nói chính xác tuyệt đối hay Khái quát rộng? (Strictly speaking vs. Broadly speaking)!',
        en: 'Day 4: Zooming in and out with "Strictly speaking" and "As a case in point"!',
      },
    },
    {
      dayNumber: 4,
      slug: 'clarifying-qualification-strictly-speaking',
      title: {
        vi: 'Điều chỉnh độ chính xác: Strictly speaking & As a case in point',
        en: 'Qualification & Exemplification: Strictly vs. Broadly Speaking',
      },
      subtitle: {
        vi: 'strictly speaking, broadly speaking, as a case in point, caveat',
        en: 'Zoom smoothly between strict definitions, big trends, and concrete examples',
      },
      goal: {
        vi: 'Dùng các cụm điều chỉnh phạm vi phát biểu để vừa giữ độ chính xác học thuật vừa minh họa bằng ví dụ sắc nét.',
        en: 'Modulate precision cleanly between technical rules, broad generalizations, and targeted examples.',
      },
      intro: {
        vi: 'Trong tranh luận chuyên sâu, nói khái quát quá dễ bị bắt bẻ chi tiết, còn nói kỹ thuật quá lại dễ mất bức tranh lớn. Bộ cụm "strictly speaking" (nói cho chặt chẽ thì), "broadly speaking" (nhìn tổng quát thì) và "as a case in point" (một ví dụ điển hình là) giúp bạn chuyển zoom cực mượt.',
        en: 'Overgeneralizing invites nitpicks; over-qualifying hides the big picture. "Strictly speaking," "broadly speaking," and "as a case in point" let you zoom cleanly between technical precision and vivid illustration.',
      },
      vocab: [
        {
          en: 'strictly speaking',
          ipa: '/ˈstrɪkt.li ˈspiː.kɪŋ/',
          vi: 'nói một cách chặt chẽ/chính xác theo đúng định nghĩa thì',
          example: 'Strictly speaking, a tomato is a botanical fruit, even though chefs treat it as a vegetable.',
          exampleVi: 'Nói chính xác theo thực vật học thì cà chua là một loại quả, dù đầu bếp dùng nó như rau củ.',
        },
        {
          en: 'broadly speaking',
          ipa: '/ˈbrɔːd.li ˈspiː.kɪŋ/',
          vi: 'nói một cách tổng quát, nhìn chung trên diện rộng',
          example: 'Broadly speaking, urban commuters prioritize predictability over sheer top speed.',
          exampleVi: 'Nhìn tổng quát thì người đi làm ở đô thị ưu tiên tính ổn định đúng giờ hơn là tốc độ tối đa.',
        },
        {
          en: 'as a case in point',
          ipa: '/æz ə keɪs ɪn pɔɪnt/',
          vi: 'lấy một ví dụ điển hình minh họa ngay cho điều vừa nói',
          example: 'Simple defaults drive high adoption; automatic pension enrollment serves as a case in point.',
          exampleVi: 'Thiết lập mặc định đơn giản thúc đẩy tỷ lệ tham gia cao; đăng ký hưu trí tự động là một ví dụ điển hình.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'lưu ý giới hạn, điều kiện ngoại lệ cần ghi nhớ trước khi áp dụng',
          example: 'One key caveat is that pilot results came from a single coastal city.',
          exampleVi: 'Một lưu ý quan trọng là kết quả thử nghiệm được thu từ duy nhất một thành phố ven biển.',
        },
      ],
      patterns: [
        {
          en: '[Broadly speaking], automation saves hours—with one [caveat]: [strictly speaking], exceptions still need human eyes, [as a case in point], medical triage.',
          vi: '[Nhìn tổng quát], tự động hóa tiết kiệm nhiều giờ—kèm một [lưu ý]: [nói cho chặt chẽ], các ca ngoại lệ vẫn cần con người, [ví dụ điển hình] là phân loại bệnh nhân y tế.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/ · strictly speaking /ˈstrɪkt.li ˈspiː.kɪŋ/',
          ipa: '/ˈkæv.i.æt · ˈstrɪkt.li ˈspiː.kɪŋ/',
          tip: {
            vi: 'Đọc rõ 3 âm tiết của "caveat" (KAV-ee-at) và giữ cụm /ktl/ gọn trong "strictly".',
            en: 'Articulate all three syllables in "caveat" (KAV-ee-at) and keep /-ktl-/ crisp in "strictly".',
          },
          example: 'strictly speaking · broadly speaking · as a case in point · caveat',
        },
      ],
      audioLines: [
        'Think of qualification markers as camera lenses on your argument.',
        '"Broadly speaking" gives the wide panoramic view without drowning listeners in edge cases.',
        'Adding "strictly speaking" or a quick caveat zooms in to honor exact technical boundaries.',
        'Finally, "as a case in point" snaps the camera onto one memorable real-world example.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện cặp "Broadly speaking...; as a case in point..." cho một xu hướng nghề nghiệp bạn biết.',
          en: 'Listen and record a "Broadly speaking...; as a case in point..." statement about an industry trend.',
        },
      ],
      voicePromptEn: 'Broadly speaking, concise writing wins attention; as a case in point, one-page briefs get read faster.',
      voicePromptVi: 'Nhìn tổng quát, văn phong súc tích luôn thu hút sự chú ý; ví dụ điển hình là các bản tóm tắt một trang được đọc nhanh hơn hẳn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Dệt nhiều mệnh đề phức hợp thành bài nói C1 liền mạch!',
        en: 'Day 5: Weaving parallel logic, concession & examples into one fluid C1 talk!',
      },
    },
    {
      dayNumber: 5,
      slug: 'fluid-spoken-signposting-synthesis',
      title: {
        vi: 'Tổng hợp: Kết nối đa tầng lập luận bằng từ nối C1',
        en: 'Weaving Multi-Clause C1 Arguments Seamlessly',
      },
      subtitle: {
        vi: 'cohesive, juxtapose, pivot, underscore',
        en: 'Combine symmetric, concessive, and qualifying markers in one flow',
      },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn các từ nối đối xứng, nhượng bộ và chuyển hướng để duy trì bài nói dài tự nhiên không ngập ngừng.',
        en: 'Chain parallel, concessive, and exemplifying markers effortlessly across extended C1 speech.',
      },
      intro: {
        vi: 'Từ nối chỉ thực sự có giá trị khi đi thành dòng chảy tự nhiên chứ không phải gắn gượng ép đầu mỗi câu. Ngày 5 giúp bạn liên kết lập luận nhiều tầng: nêu ý chính, công nhận mặt trái, chuyển hướng và nhấn mạnh chốt hạ.',
        en: 'Discourse markers shine when they flow invisibly through multi-step reasoning rather than feeling bolted on. Day 5 integrates parallel logic, concession, and focus pivots into one cohesive stream.',
      },
      vocab: [
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'gắn kết chặt chẽ, mạch lạc thành một thể thống nhất',
          example: 'Strategic signposts turn scattered slides into a cohesive narrative.',
          exampleVi: 'Những dấu hiệu dẫn ý chiến lược biến các trang chiếu rời rạc thành một câu chuyện mạch lạc.',
        },
        {
          en: 'juxtapose',
          ipa: '/ˌdʒʌk.stəˈpoʊz/',
          vi: 'đặt cạnh nhau để đối chiếu tương phản làm nổi bật sự khác biệt',
          example: 'The report juxtaposes urban transit funding with suburban road spending.',
          exampleVi: 'Báo cáo đặt ngân sách giao thông công cộng đô thị cạnh chi tiêu đường bộ ngoại ô để đối chiếu.',
        },
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'xoay trục, chuyển hướng lập luận hoặc chiến lược một cách linh hoạt',
          example: 'Using "that said" lets speakers pivot gracefully from praise to critical fixes.',
          exampleVi: 'Dùng "that said" giúp người nói chuyển trục duyên dáng từ lời khen sang các điểm cần sửa.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh, làm nổi bật tầm quan trọng của một sự thật',
          example: 'Recent grid outages underscore why local battery reserves matter.',
          exampleVi: 'Các đợt mất điện gần đây nhấn mạnh vì sao nguồn pin dự trữ tại chỗ lại quan trọng.',
        },
      ],
      patterns: [
        {
          en: 'When you [juxtapose] two views, a clean [pivot] keeps your argument [cohesive] and [underscores] what truly drives results.',
          vi: 'Khi bạn [đặt đối chiếu] hai góc nhìn, một cú [chuyển trục] gọn gàng giữ lập luận [mạch lạc] và [nhấn mạnh] điều thực sự tạo ra kết quả.',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesive /koʊˈhiː.sɪv/ · juxtapose /ˌdʒʌk.stəˈpoʊz/',
          ipa: '/koʊˈhiː.sɪv · ˌdʒʌk.stəˈpoʊz/',
          tip: {
            vi: 'Nhấn âm 2 HEE trong "cohesive" và âm 3 POSE trong "juxtapose" (JUCK-stuh-pohz).',
            en: 'Stress HEE in "cohesive" and POSE in "juxtapose" (JUCK-stuh-pohz).',
          },
          example: 'cohesive · juxtapose · pivot · underscore',
        },
      ],
      audioLines: [
        'Listening to an advanced speaker feels effortless because transitions do the heavy navigation.',
        'You can juxtapose two opposing realities, concede valid friction, and pivot cleanly with "be that as it may."',
        'Then "by the same token" or "as a case in point" locks in symmetric logic and concrete proof.',
        'Together, these markers underscore a cohesive point from opening line to close.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một bài nói nhỏ 45 giây có đủ cả "by the same token" và "that said".',
          en: 'Listen and record a 45-second mini-talk weaving in both "by the same token" and "that said".',
        },
      ],
      voicePromptEn: 'Juxtaposing cost and speed underscores the trade-off; that said, cohesive transitions guide listeners cleanly to a solution.',
      voicePromptVi: 'Đặt chi phí cạnh tốc độ làm nổi bật sự đánh đổi; nói vậy nhưng các từ nối mạch lạc sẽ dẫn người nghe tới giải pháp một cách gọn gàng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill xoay trục hội thoại bằng từ nối C1 trong 8 giây!',
        en: 'Day 6: Speed Drill—execute instant C1 discourse pivots within 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week375-discourse-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chuyển trục diễn ngôn trong 8 giây',
        en: 'Speed Drill: Instant C1 Discourse Pivots',
      },
      subtitle: {
        vi: 'conversely, all things considered, so to speak, in essence',
        en: 'Bridge opposing clauses spontaneously under an 8-second clock',
      },
      goal: {
        vi: 'Phản xạ nhanh dùng đúng từ nối diễn ngôn C1 khi đối đáp trực tiếp mà không phải khựng lại tìm từ.',
        en: 'Deploy C1 discourse markers spontaneously to pivot, contrast, or summarize within 8 seconds.',
      },
      intro: {
        vi: 'Bài luyện tốc độ hôm nay buộc bạn nối ngay hai ý tưởng trái chiều hoặc song song chỉ bằng một nhịp thở tự nhiên. Đừng dừng lại ở "and/but"—hãy bật ra các cụm chuyển ý đẳng cấp C1!',
        en: 'Today’s Speed Drill trains instant spoken bridging: move past repetitive "and/but" and connect contrasting or parallel clauses smoothly inside 8 seconds.',
      },
      vocab: [
        {
          en: 'conversely',
          ipa: '/kənˈvɝːs.li/',
          vi: 'ngược lại thì (nêu chiều đối nghịch chính xác)',
          example: 'Clear deadlines reduce stress; conversely, vague priorities drain team energy.',
          exampleVi: 'Hạn chót rõ ràng giúp giảm căng thẳng; ngược lại, ưu tiên mơ hồ làm cạn năng lượng nhóm.',
        },
        {
          en: 'all things considered',
          ipa: '/ɔːl θɪŋz kənˈsɪd.ɚd/',
          vi: 'xét tổng thể mọi khía cạnh lại thì',
          example: 'All things considered, delaying launch by two weeks saved far more goodwill than rushing.',
          exampleVi: 'Xét tổng thể mọi yếu tố, việc lùi ngày ra mắt hai tuần giữ được nhiều thiện cảm hơn hẳn so với làm vội.',
        },
        {
          en: 'so to speak',
          ipa: '/soʊ tə spiːk/',
          vi: 'có thể ví von như vậy (dùng khi vừa nói một hình ảnh ẩn dụ)',
          example: 'That single API bug was the straw that broke the camel’s back, so to speak.',
          exampleVi: 'Lỗi API đơn lẻ đó giống như giọt nước làm tràn ly vậy, có thể ví von như thế.',
        },
        {
          en: 'in essence',
          ipa: '/ɪn ˈes.əns/',
          vi: 'về bản chất cốt lõi thì',
          example: 'In essence, the disagreement comes down to speed versus safety verification.',
          exampleVi: 'Về bản chất cốt lõi, bất đồng xoay quanh việc chọn tốc độ hay xác minh an toàn.',
        },
      ],
      patterns: [
        {
          en: '[In essence], strict checks add effort—[conversely], skipping them invites failure; [all things considered], balance wins.',
          vi: '[Về bản chất], kiểm tra kỹ tốn công sức—[ngược lại], bỏ qua sẽ mời gọi thất bại; [xét tổng thể], sự cân bằng luôn thắng.',
        },
      ],
      pronunciation: [
        {
          sound: 'conversely /kənˈvɝːs.li/ · in essence /ɪn ˈes.əns/',
          ipa: '/kənˈvɝːs.li · ɪn ˈes.əns/',
          tip: {
            vi: 'Nhấn âm 2 VERSE trong "conversely" và nối nhẹ "in-ES-sence".',
            en: 'Stress VERSE in "conversely" and link "in-ES-sence" smoothly.',
          },
          example: 'conversely · all things considered · so to speak · in essence',
        },
      ],
      audioLines: [
        'Natural fluency depends on instant transitions when an interviewer shifts direction.',
        'Use "conversely" to flip a relationship cleanly, and "in essence" to distill complexity in five words.',
        '"All things considered" delivers balanced judgment without sounding indecisive.',
        'React briskly to all three Speed Drill prompts using crisp C1 bridges.',
      ],
      missionSteps: [
        {
          vi: 'Chạy 3 tình huống Speed Drill trong 8 giây/câu, giữ ngữ điệu chuyển ý rõ ràng.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each with crisp transitional intonation.',
        },
      ],
      voicePromptEn: 'In essence, automated speed helps; conversely, skipping human review creates blind spots—all things considered, hybrid checks win.',
      voicePromptVi: 'Về bản chất, tốc độ tự động hóa rất hữu ích; ngược lại, bỏ qua rà soát con người tạo ra điểm mù—xét tổng thể, kiểm tra kết hợp là tối ưu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Điều phối tọa đàm chính sách—Nối các quan điểm trái chiều với Sophia!',
        en: 'Day 7: Role-play moderating a lively policy panel with Sophia!',
      },
      speedDrill: [
        {
          id: 'w375-sd1',
          promptEn: 'You agree AI tutors save prep time, yet face-to-face coaching builds deeper motivation. Link both points with "that said" or "by the same token."',
          promptVi: 'Bạn đồng ý gia sư AI tiết kiệm thời gian chuẩn bị, nhưng hướng dẫn trực tiếp tạo động lực sâu hơn. Nối hai ý bằng "that said" hoặc "by the same token".',
          sampleAnswerEn: 'AI tutors cut prep time dramatically; that said, face-to-face coaching still sparks the accountability learners need.',
          sampleAnswerVi: 'Gia sư AI rút ngắn thời gian chuẩn bị đáng kể; nói vậy nhưng hướng dẫn trực tiếp vẫn khơi dậy tính kỷ luật mà người học cần.',
          targetSeconds: 8,
        },
        {
          id: 'w375-sd2',
          promptEn: 'A colleague cites rainy weather as an excuse for missing a quarterly audit due today. Respond firmly yet politely using "be that as it may."',
          promptVi: 'Đồng nghiệp lấy lý do thời tiết xấu để trì hoãn báo cáo kiểm toán hạn hôm nay. Phản hồi kiên quyết mà lịch sự dùng "be that as it may".',
          sampleAnswerEn: 'Travel delays were frustrating; be that as it may, we still need the core numbers submitted before five.',
          sampleAnswerVi: 'Việc di chuyển bị chậm thật phiền; dù vậy đi nữa, chúng ta vẫn cần nộp các số liệu cốt lõi trước năm giờ.',
          targetSeconds: 8,
        },
        {
          id: 'w375-sd3',
          promptEn: 'Connect a company goal ("cutting support wait times") to an action ("adding live chat templates") using "to that end" and "for that matter."',
          promptVi: 'Nối mục tiêu ("giảm thời gian chờ hỗ trợ") sang hành động ("bổ sung mẫu chat nhanh") dùng "to that end" và "for that matter".',
          sampleAnswerEn: 'Cutting wait times is our top priority; to that end, we are adding chat templates—and for that matter, self-serve guides.',
          sampleAnswerVi: 'Giảm thời gian chờ là ưu tiên hàng đầu; nhằm mục tiêu đó, ta bổ sung mẫu chat—và mở rộng ra, cả hướng dẫn tự tra cứu.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week375-panel-moderation-roleplay',
      title: {
        vi: 'Nhập vai: Điều phối tọa đàm & Chuyển ý giữa hai luồng quan điểm',
        en: 'Role-Play: Moderating an Executive Policy Panel',
      },
      subtitle: {
        vi: 'moderator, synthesize, polarize, bridge',
        en: '6-turn live panel moderation with Sophia',
      },
      goal: {
        vi: 'Vận dụng toàn bộ hệ thống từ nối Tuần 375 để điều phối tranh luận, công nhận ý đối lập và đưa hội thảo về đồng thuận.',
        en: 'Moderate a high-level discussion fluently using Week 375 symmetric, concessive, and reframing markers.',
      },
      intro: {
        vi: 'Bạn làm người điều phối (moderator) phiên tọa đàm chính sách công nghệ cùng diễn giả Sophia. Khi tranh luận giữa tăng trưởng nhanh và quy định an toàn trở nên căng thẳng, từ nối C1 chính là chiếc cầu nối giúp cuộc đối thoại vừa sắc bén vừa xây dựng!',
        en: 'You are moderating a live tech-policy panel featuring speaker Sophia. When debate heats up between rapid innovation and strict regulation, C1 discourse markers keep the exchange sharp and constructive.',
      },
      vocab: [
        {
          en: 'moderator',
          ipa: '/ˈmɑː.də.reɪ.t̬ɚ/',
          vi: 'người điều phối cuộc thảo luận hoặc tọa đàm',
          example: 'An alert moderator keeps panelists on topic and gives quiet voices room to weigh in.',
          exampleVi: 'Một người điều phối nhạy bén giữ các diễn giả đi đúng trọng tâm và mở cơ hội cho người ít nói góp ý.',
        },
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp nhiều luồng ý kiến thành một bức tranh thống nhất',
          example: 'At the end of round one, she helped synthesize three competing proposals into one roadmap.',
          exampleVi: 'Cuối vòng một, cô ấy đã giúp tổng hợp ba đề xuất cạnh tranh thành một lộ trình thống nhất.',
        },
        {
          en: 'polarize',
          ipa: '/ˈpoʊ.lə.raɪz/',
          vi: 'phân cực hóa, chia rẽ thành hai thái cực đối đầu',
          example: 'Framing safety versus speed as an all-or-nothing choice tends to polarize the room.',
          exampleVi: 'Đóng khung an toàn và tốc độ thành lựa chọn một mất một còn dễ phân cực hóa cả khán phòng.',
        },
        {
          en: 'bridge',
          ipa: '/brɪdʒ/',
          vi: 'bắc cầu nối thu hẹp khoảng cách giữa hai quan điểm',
          example: 'Pilot sandboxes help bridge startup agility with public-sector accountability.',
          exampleVi: 'Cơ chế thử nghiệm có kiểm soát giúp bắc cầu nối giữa sự linh hoạt của startup và trách nhiệm giải trình công.',
        },
      ],
      patterns: [
        {
          en: 'As [moderator], I want to [bridge] views rather than [polarize] them—let’s [synthesize] both sides cleanly.',
          vi: 'Với vai trò [điều phối viên], tôi muốn [bắc cầu nối] các góc nhìn thay vì [phân cực] chúng—hãy [tổng hợp] cả hai phía thật mạch lạc.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · polarize /ˈpoʊ.lə.raɪz/',
          ipa: '/ˈsɪn.θə.saɪz · ˈpoʊ.lə.raɪz/',
          tip: {
            vi: 'Nhấn âm đầu SIN trong "synthesize" (giữ /θ/ ở giữa) và âm đầu PO trong "polarize".',
            en: 'Stress SIN in "synthesize" (clean /θ/) and PO in "polarize".',
          },
          example: 'moderator · synthesize · polarize · bridge',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sophia',
          text: 'Heavy upfront licensing could stifle small research labs before they even test an idea.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I concede small labs need room to experiment; that said, unchecked releases pose real public risk.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sophia',
          text: 'True, though broad regulation often moves slower than software cycles.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Be that as it may, trust remains the crux—and by the same token, startups benefit when rules feel predictable.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sophia',
          text: 'Agreed—so how do we bridge both priorities without polarizing the panel?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Strictly speaking, tiered sandboxes work well; as a case in point, fintech pilots scaled safely—to that end, let’s recommend tiered rules.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt điều phối tọa đàm với Sophia và thu âm 1 phút kết luận tổng hợp dùng ít nhất 3 từ nối Tuần 375.',
          en: 'Complete all 6 panel turns with Sophia and record a 1-minute synthesis using at least 3 Week 375 markers.',
        },
      ],
      voicePromptEn: 'That said, trust is the crux; by the same token, predictable sandboxes help bridge safety and startup speed.',
      voicePromptVi: 'Nói vậy nhưng niềm tin là mấu chốt; theo cùng lẽ đó, cơ chế thử nghiệm ổn định giúp nối liền an toàn với tốc độ khởi nghiệp.',
      nextDayTeaser: {
        vi: 'Tuần 376: Checkpoint 34 · Tổng ôn Từ vựng & Sắc thái C1 Tuần 367–375!',
        en: 'Week 376: Checkpoint 34 · C1 Lexis Weeks 367–375 Comprehensive Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Điều phối tọa đàm chính sách công nghệ cùng diễn giả Sophia: hóa giải thế phân cực bằng từ nối diễn ngôn C1.',
          en: 'Moderate a live policy panel with Sophia: bridge polarized viewpoints using C1 discourse markers.',
        },
        partnerName: 'Sophia',
        learnerRole: 'Điều phối viên tọa đàm (Panel Moderator)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s be frank: mandatory pre-release audits would slow independent AI labs to a crawl.',
            vi: 'Nói thẳng nhé: kiểm toán bắt buộc trước phát hành sẽ làm các phòng lab AI độc lập chậm như rùa.',
          },
          {
            speaker: 'learner',
            en: 'I concede speed matters for smaller teams; that said, public accountability cannot become an afterthought.',
            vi: 'Tôi công nhận tốc độ rất quan trọng với các nhóm nhỏ; nói vậy nhưng trách nhiệm giải trình trước công chúng không thể bị xem nhẹ.',
            hint: {
              vi: 'Dùng "concede" và "that said".',
              en: 'Use "concede" and "that said".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sure, but compliance paperwork already stretches budgets thin for university spin-offs.',
            vi: 'Đúng, nhưng giấy tờ tuân thủ vốn đã kéo căng ngân sách của các nhóm tách ra từ đại học rồi.',
          },
          {
            speaker: 'learner',
            en: 'Be that as it may, safety remains the crux; by the same token, clear rules actually protect small labs from sudden liability.',
            vi: 'Dù vậy đi nữa, an toàn vẫn là điểm mấu chốt; theo cùng lẽ đó, quy định rõ ràng thực ra bảo vệ các lab nhỏ khỏi rủi ro pháp lý bất ngờ.',
            hint: {
              vi: 'Dùng "be that as it may", "crux" và "by the same token".',
              en: 'Use "be that as it may", "crux", and "by the same token".',
            },
          },
          {
            speaker: 'partner',
            en: 'That’s a fair bridge. Can you give the audience one concrete model that avoids polarizing startups and regulators?',
            vi: 'Cầu nối hợp lý đấy. Bạn có thể nêu cho khán giả một mô hình cụ thể tránh phân cực startup và cơ quan quản lý không?',
          },
          {
            speaker: 'learner',
            en: 'Broadly speaking, tiered sandboxes work; as a case in point, digital banking trials thrived—to that end, let’s synthesize both sides around risk tiers.',
            vi: 'Nhìn tổng quát, cơ chế thử nghiệm phân tầng rất hiệu quả; ví dụ điển hình là các thử nghiệm ngân hàng số—nhằm mục tiêu đó, hãy tổng hợp hai phía quanh các tầng rủi ro.',
            hint: {
              vi: 'Dùng "broadly speaking", "as a case in point", "to that end" và "synthesize".',
              en: 'Use "broadly speaking", "as a case in point", "to that end", and "synthesize".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_376 = buildWeekLessons({
  weekNumber: 376,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 34 · Ôn tập Từ vựng & Sắc thái C1 Tuần 367–375',
  weekTitleEn: 'Checkpoint 34 · C1 Lexis Weeks 367–375 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint34-register-collocation-synonym-review',
      title: {
        vi: 'Ôn tập C1 (1/5): Ngữ vực (Register), Collocation & Sắc thái từ đồng nghĩa',
        en: 'C1 Review 1: Register Control, Collocations & Synonym Nuance',
      },
      subtitle: {
        vi: 'register, collocation, euphemistic, pejorative',
        en: 'Unify formal/informal register shifts with fine-grained connotation',
      },
      goal: {
        vi: 'Tổng ôn cách chọn từ đúng ngữ vực, kết hợp từ tự nhiên (collocation) và sắc thái khen–chê chuẩn C1 của chặng Tuần 367–372.',
        en: 'Consolidate C1 register shifts, natural collocations, and evaluative connotation from Weeks 367–372.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 34 (Tuần 376)! Tuần này tổng hợp toàn bộ khối Từ vựng & Sắc thái C1 Tuần 367–375: từ ngữ vực, kết hợp từ tự nhiên, ẩn dụ tinh tế cho tới sắc thái đồng nghĩa, hình thái học, độ chắc chắn và từ nối diễn ngôn.',
        en: 'Welcome to Checkpoint 34! Week 376 integrates your C1 lexical toolkit across Weeks 367–375—combining register control, natural collocations, fine-grained synonyms, morphology, epistemic calibration, and fluid transitions.',
      },
      vocab: [
        {
          en: 'register',
          ipa: '/ˈredʒ.ə.stɚ/',
          vi: 'ngữ vực, mức độ trang trọng–thân mật phù hợp hoàn cảnh giao tiếp',
          example: 'Shifting effortlessly from casual banter to formal board register marks true C1 fluency.',
          exampleVi: 'Chuyển đổi nhẹ nhàng từ trò chuyện thân mật sang ngữ vực trang trọng của hội đồng đánh dấu độ trôi chảy chuẩn C1 thực thụ.',
        },
        {
          en: 'collocation',
          ipa: '/ˌkɑː.ləˈkeɪ.ʃən/',
          vi: 'cụm từ hay đi đôi tự nhiên với nhau theo thói quen bản xứ',
          example: 'Saying "pose a risk" rather than "make a danger" shows strong collocation awareness.',
          exampleVi: 'Nói "pose a risk" thay vì "make a danger" thể hiện sự nhạy bén về kết hợp từ tự nhiên.',
        },
        {
          en: 'euphemistic',
          ipa: '/ˌjuː.fəˈmɪs.tɪk/',
          vi: 'mang tính nói giảm, nói tránh cho nhẹ nhõm hơn thực tế',
          example: 'Euphemistic phrasing like "workforce optimization" often blurs hard restructuring news.',
          exampleVi: 'Cách diễn đạt nói giảm như "tối ưu hóa lực lượng lao động" thường làm mờ bản chất tin tái cấu trúc khó khăn.',
        },
        {
          en: 'pejorative',
          ipa: '/pəˈdʒɔːr.ə.t̬ɪv/',
          vi: 'mang hàm ý chê bai, hạ thấp giá trị',
          example: 'Replacing a pejorative adjective with a candid, evenhanded term restores fair critique.',
          exampleVi: 'Thay một tính từ mang hàm ý chê bai bằng từ thẳng thắn, công tâm giúp khôi phục sự phản biện công bằng.',
        },
      ],
      patterns: [
        {
          en: 'Strong C1 [register] pairs natural [collocations] with accurate nuance—avoiding both [pejorative] distortion and hollow [euphemistic] spin.',
          vi: '[Ngữ vực] C1 vững vàng kết hợp [cụm từ tự nhiên] với sắc thái chính xác—tránh cả sự bóp méo [chê bai] lẫn lối [nói giảm] sáo rỗng.',
        },
      ],
      pronunciation: [
        {
          sound: 'register /ˈredʒ.ə.stɚ/ · collocation /ˌkɑː.ləˈkeɪ.ʃən/',
          ipa: '/ˈredʒ.ə.stɚ · ˌkɑː.ləˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu REJ trong "register" và âm 3 KAY trong "collocation".',
            en: 'Stress REJ in "register" and KAY in "collocation".',
          },
          example: 'register · collocation · euphemistic · pejorative',
        },
      ],
      audioLines: [
        'Vocabulary mastery at C1 is never about memorizing isolated rare words.',
        'It depends on matching register to the room and choosing collocations native ears expect.',
        'Equally vital is connotation control: knowing when "frugal" praises where "parsimonious" stings.',
        'Balancing clarity against euphemistic fog or pejorative heat keeps your voice authoritative.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng ôn và tự sửa một câu viết quá suồng sã sang ngữ vực báo cáo trang trọng dùng "collocation" chuẩn.',
          en: 'Listen and upgrade one overly casual workplace sentence into formal register with natural C1 collocations.',
        },
      ],
      voicePromptEn: 'Matching register, natural collocations, and fair connotation elevates everyday speaking to C1 precision.',
      voicePromptVi: 'Khớp đúng ngữ vực, cụm từ tự nhiên và sắc thái công tâm nâng tầm lời nói hằng ngày lên độ chính xác C1.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ôn tập Hình thái học, Nghĩa bóng & Bài kiểm tra nghe Checkpoint 34!',
        en: 'Day 2: Morphology, figurative inference & Checkpoint 34 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint34-morphology-idiom-listening',
      title: {
        vi: 'Ôn tập C1 (2/5): Hình thái học, Nghĩa bóng & Nghe hiểu tổng hợp',
        en: 'C1 Review 2: Morphology, Figurative Language & Listening Check',
      },
      subtitle: {
        vi: 'etymological, figurative, dispel, ubiquity',
        en: 'Decode academic roots, idioms, and hedged claims in fast audio',
      },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe Checkpoint 34 bằng khả năng đoán từ học thuật, nhận ra nghĩa ẩn dụ và bắt sắc thái từ nối.',
        en: 'Pass the Checkpoint 34 listening check by decoding academic roots, figurative nuance, and epistemic cues.',
      },
      intro: {
        vi: 'Ngày 2 của Checkpoint 34 kiểm tra tai nghe tốc độ thật qua sự giao thoa giữa gốc từ học thuật (Tuần 373), nghĩa bóng và độ chắc chắn (Tuần 374), cùng từ nối chuyển ý (Tuần 375).',
        en: 'Day 2 of Checkpoint 34 tests real-time listening across academic morphology (Week 373), figurative idioms, calibrated probability (Week 374), and discourse pivots (Week 375).',
      },
      vocab: [
        {
          en: 'etymological',
          ipa: '/ˌet̬.ə.məˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc về từ nguyên, nguồn gốc cấu tạo từ',
          example: 'An etymological clue like "circum-" lets readers unlock "circumvent" without stopping.',
          exampleVi: 'Một manh mối từ nguyên như "circum-" giúp người đọc mở khóa nghĩa của "circumvent" mà không cần dừng lại.',
        },
        {
          en: 'figurative',
          ipa: '/ˈfɪɡ.jɚ.ə.t̬ɪv/',
          vi: 'mang nghĩa bóng, ẩn dụ (đối lập với literal = nghĩa đen)',
          example: 'In policy debates, "moving the goalposts" carries a figurative charge of changing rules unfairly.',
          exampleVi: 'Trong tranh luận chính sách, "dời khung thành" mang nghĩa bóng chỉ việc thay đổi luật chơi thiếu công bằng.',
        },
        {
          en: 'dispel',
          ipa: '/dɪˈspel/',
          vi: 'xua tan, làm tiêu tan (hiểu lầm, tin đồn, nỗi lo vô căn cứ)',
          example: 'Independent audit scores helped dispel lingering skepticism about battery longevity.',
          exampleVi: 'Điểm kiểm toán độc lập đã giúp xua tan sự hoài nghi kéo dài về độ bền pin.',
        },
        {
          en: 'ubiquity',
          ipa: '/juːˈbɪk.wə.t̬i/',
          vi: 'sự hiện diện khắp mọi nơi (danh từ của ubiquitous)',
          example: 'The ubiquity of short-form video has reshaped how brands structure product tutorials.',
          exampleVi: 'Sự phổ biến khắp nơi của video ngắn đã định hình lại cách các thương hiệu xây dựng hướng dẫn sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'Despite the [ubiquity] of buzzwords, [etymological] breakdown helps [dispel] confusion—whether terms are literal or [figurative].',
          vi: 'Bất chấp [sự phổ biến khắp nơi] của thuật ngữ thời thượng, việc tách [từ nguyên] giúp [xua tan] sự nhầm lẫn—dù từ mang nghĩa đen hay [nghĩa bóng].',
        },
      ],
      pronunciation: [
        {
          sound: 'figurative /ˈfɪɡ.jɚ.ə.t̬ɪv/ · ubiquity /juːˈbɪk.wə.t̬i/',
          ipa: '/ˈfɪɡ.jɚ.ə.t̬ɪv · juːˈbɪk.wə.t̬i/',
          tip: {
            vi: 'Nhấn âm đầu FIG trong "figurative" và âm 2 BIK trong "ubiquity".',
            en: 'Stress FIG in "figurative" and BIK in "ubiquity".',
          },
          example: 'etymological · figurative · dispel · ubiquity',
        },
      ],
      audioLines: [
        'Fast listeners rely on structure rather than translating word by word.',
        'When a speaker warns of "counterproductive shortcuts," morphology flags backfiring rules immediately.',
        'Similarly, figurative phrases and subtle hedges show whether a forecast is tentative or backed by corroborated proof.',
        'Use all three Checkpoint 34 clips to test your C1 ear.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn kiểm tra Checkpoint 34 và hoàn thành bài trắc nghiệm 3 câu.',
          en: 'Listen to the 3 Checkpoint 34 audio checks and complete the 3-item comprehension quiz.',
        },
      ],
      voicePromptEn: 'Etymological awareness helps dispel confusion around dense jargon, figurative idioms, and hedged forecasts.',
      voicePromptVi: 'Nhận thức từ nguyên giúp xua tan sự bối rối trước thuật ngữ dày đặc, thành ngữ nghĩa bóng và các dự báo có rào đón.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập Ngôn ngữ rào đón & Hiệu chỉnh xác suất trong phản biện!',
        en: 'Day 3: Reviewing diplomatic hedging & calibrated certainty!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe 3 trích đoạn tổng hợp Checkpoint 34 và chọn phương án chính xác nhất.',
          en: 'Listen to the 3 Checkpoint 34 synthesis clips and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w376-d2-q1',
            audioText: 'While the startup’s frugal discipline helped preserve cash, its obstinate refusal to update legacy security proved counterproductive.',
            question: {
              vi: 'Người nói đánh giá thế nào về ban lãnh đạo startup trong trích đoạn trên?',
              en: 'How does the speaker evaluate the startup’s leadership here?',
            },
            options: [
              'Praising both its spending restraint and its security practices',
              'Praising smart cost restraint while criticizing rigid neglect of security',
              'Criticizing extravagant spending on luxury perks',
              'Recommending an immediate shutdown due to bankruptcy',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Frugal" mang ý khen tiết kiệm khôn ngoan, còn "obstinate" và "counterproductive" phê phán sự cố chấp làm hại bảo mật.',
              en: '"Frugal" praises smart cost discipline, whereas "obstinate" and "counterproductive" critique rigid neglect of security.',
            },
          },
          {
            id: 'w376-d2-q2',
            audioText: 'The recovery forecast remains tentative, as early gains are ostensibly linked to holiday demand rather than corroborated long-term growth.',
            question: {
              vi: 'Tại sao người nói giữ thái độ dè dặt với dự báo phục hồi?',
              en: 'Why does the speaker treat the recovery forecast cautiously?',
            },
            options: [
              'Because the gains may just reflect temporary holiday demand without verified long-term backing',
              'Because independent audits already proved permanent expansion',
              'Because holiday sales dropped to zero percent',
              'Because all competitors exited the market overnight',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Các từ "tentative", "ostensibly" và "rather than corroborated" báo hiệu đà tăng có thể chỉ là yếu tố mùa vụ chưa được kiểm chứng dài hạn.',
              en: '"Tentative," "ostensibly," and "rather than corroborated" warn that seasonal demand may mask unproven long-term trends.',
            },
          },
          {
            id: 'w376-d2-q3',
            audioText: 'Compliance audits add extra paperwork; be that as it may, transparent data hygiene is a non-negotiable prerequisite—and by the same token, protects partner trust.',
            question: {
              vi: 'Lập luận chính của người nói là gì?',
              en: 'What is the speaker’s core argument?',
            },
            options: [
              'Audits should be canceled because paperwork takes too long',
              'Although audits add effort, data hygiene remains essential and equally safeguards partner trust',
              'Partner trust depends only on faster sales discounts',
              'Data hygiene is optional until after launch',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Be that as it may" giữ vững điều kiện tiên quyết bất chấp vất vả giấy tờ, còn "by the same token" nối sang lợi ích bảo vệ niềm tin đối tác.',
              en: '"Be that as it may" insists data hygiene stays mandatory despite extra effort, and "by the same token" extends the logic to partner trust.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint34-epistemic-calibration-review',
      title: {
        vi: 'Ôn tập C1 (3/5): Rào đón khéo léo & Hiệu chỉnh mức độ chắc chắn',
        en: 'C1 Review 3: Diplomatic Hedging & Epistemic Calibration',
      },
      subtitle: {
        vi: 'hedging, tentatively, untenable, substantiated',
        en: 'Balance respectful caution with decisive, evidence-backed claims',
      },
      goal: {
        vi: 'Kết hợp kỹ năng nói giảm lịch sự (diplomatic hedging) với thang đo xác suất để đưa ra khuyến nghị đáng tin cậy.',
        en: 'Combine diplomatic hedging with calibrated probability to deliver authoritative recommendations.',
      },
      intro: {
        vi: 'Ở môi trường làm việc quốc tế C1, biết khi nào cần nói dè dặt ("tentatively") và khi nào cần dứt khoát ("untenable", "substantiated") giúp bạn vừa giữ hòa khí vừa bảo vệ tính liêm chính dữ liệu.',
        en: 'In international C1 workplaces, knowing when to speak tentatively versus when to call a risk untenable keeps both your relationships and your analytical credibility intact.',
      },
      vocab: [
        {
          en: 'hedging',
          ipa: '/ˈhedʒ.ɪŋ/',
          vi: 'ngôn ngữ rào đón để tránh khẳng định quá đà khi chưa đủ dữ liệu',
          example: 'Balanced hedging signals intellectual honesty rather than weak conviction.',
          exampleVi: 'Ngôn ngữ rào đón cân bằng thể hiện sự trung thực trí tuệ chứ không phải lập trường yếu ớt.',
        },
        {
          en: 'tentatively',
          ipa: '/ˈten.tə.t̬ɪv.li/',
          vi: 'một cách tạm thời, dè dặt trong khi chờ xác nhận thêm',
          example: 'The regional rollout was tentatively scheduled for October pending customs clearance.',
          exampleVi: 'Đợt triển khai khu vực tạm thời được lên lịch vào tháng Mười trong lúc chờ thông quan.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể duy trì hay biện hộ thêm được nữa',
          example: 'Continuing manual billing became untenable once daily orders crossed ten thousand.',
          exampleVi: 'Tiếp tục xuất hóa đơn thủ công trở nên bất khả thi khi đơn hàng hằng ngày vượt mốc mười nghìn.',
        },
        {
          en: 'substantiated',
          ipa: '/səbˈstæn.ʃi.eɪ.t̬əd/',
          vi: 'đã được chứng minh có căn cứ xác thực',
          example: 'Only substantiated safety claims may appear on our public compliance dashboard.',
          exampleVi: 'Chỉ những tuyên bố an toàn đã được xác thực căn cứ mới được hiển thị trên bảng tuân thủ công khai.',
        },
      ],
      patterns: [
        {
          en: 'We can [tentatively] endorse the pilot through careful [hedging], yet leaving core gaps unfixed is [untenable] once [substantiated] audits arrive.',
          vi: 'Ta có thể [tạm thời] ủng hộ thử nghiệm qua cách [rào đón] cẩn trọng, nhưng bỏ mặc các lỗ hổng cốt lõi là [không thể chấp nhận] một khi có kiểm toán [xác thực].',
        },
      ],
      pronunciation: [
        {
          sound: 'tentatively /ˈten.tə.t̬ɪv.li/ · substantiated /səbˈstæn.ʃi.eɪ.t̬əd/',
          ipa: '/ˈten.tə.t̬ɪv.li · səbˈstæn.ʃi.eɪ.t̬əd/',
          tip: {
            vi: 'Nhấn âm đầu TEN trong "tentatively" và âm STAN trong "substantiated".',
            en: 'Stress TEN in "tentatively" and STAN in "substantiated".',
          },
          example: 'hedging · tentatively · untenable · substantiated',
        },
      ],
      audioLines: [
        'Smart hedging never sounds timid when anchored to clear thresholds.',
        'Say "tentatively projected" while numbers stay fluid, and demand substantiated proof before scaling.',
        'At the same time, recognize when a risk threshold makes delay genuinely untenable.',
        'Calibrated confidence earns faster trust from skeptical stakeholders.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói một khuyến nghị 30 giây kết hợp "tentatively" với "untenable".',
          en: 'Listen and record a 30-second recommendation combining "tentatively" and "untenable".',
        },
      ],
      voicePromptEn: 'While timeline targets stay tentatively phased, leaving unverified billing errors unfixed is operationally untenable.',
      voicePromptVi: 'Dù các mốc tiến độ tạm thời chia theo giai đoạn, việc bỏ mặc lỗi thanh toán chưa kiểm chứng là điều không thể chấp nhận về vận hành.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập Liên kết diễn ngôn C1 & Đối chiếu lập luận!',
        en: 'Day 4: Reviewing fluid discourse cohesion & rhetorical juxtaposition!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint34-discourse-cohesion-review',
      title: {
        vi: 'Ôn tập C1 (4/5): Liên kết diễn ngôn & Chuyển ý không gượng gạo',
        en: 'C1 Review 4: Fluid Transitions & Rhetorical Cohesion',
      },
      subtitle: {
        vi: 'by the same token, be that as it may, juxtaposition, rhetorical',
        en: 'Link contrasting ideas cleanly across multi-sentence responses',
      },
      goal: {
        vi: 'Rà soát toàn bộ bộ từ nối C1 Tuần 375 để dẫn dắt lập luận đối chiếu mạch lạc trong cả nói và viết.',
        en: 'Reinforce Week 375 discourse markers to steer multi-sentence comparisons smoothly in speech and writing.',
      },
      intro: {
        vi: 'Từ nối diễn ngôn là khung xương của bài nói C1 dài 2–3 phút. Hôm nay bạn luyện ghép phép đặt đối chiếu (juxtaposition) với "by the same token" và "be that as it may" để giữ mạch tư duy trôi chảy.',
        en: 'Discourse markers form the backbone of 2–3 minute C1 turns. Today you practice combining rhetorical juxtaposition with "by the same token" and "be that as it may."',
      },
      vocab: [
        {
          en: 'by the same token',
          ipa: '/baɪ ðə seɪm ˈtoʊ.kən/',
          vi: 'theo cùng lẽ đó (áp dụng nguyên tắc tương tự cho vế đối xứng)',
          example: 'Fast feedback accelerates learning; by the same token, vague praise leaves gaps hidden.',
          exampleVi: 'Phản hồi nhanh giúp học nhanh hơn; theo cùng lẽ đó, lời khen chung chung khiến lỗ hổng bị che khuất.',
        },
        {
          en: 'be that as it may',
          ipa: '/biː ðæt æz ɪt meɪ/',
          vi: 'dù điều đó có đúng đi nữa thì (giữ nguyên kết luận trọng tâm)',
          example: 'Budget pressure slowed hiring; be that as it may, customer support quality cannot slip.',
          exampleVi: 'Áp lực ngân sách làm chậm tuyển dụng; dù vậy đi nữa, chất lượng chăm sóc khách hàng không thể tụt dốc.',
        },
        {
          en: 'juxtaposition',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          vi: 'sự đặt cạnh nhau để đối chiếu làm nổi bật tương phản',
          example: 'The juxtaposition of bold promises and delayed fixes undermined user loyalty.',
          exampleVi: 'Sự đặt cạnh nhau giữa lời hứa hào nhoáng và việc sửa lỗi chậm trễ đã làm xói mòn lòng trung thành người dùng.',
        },
        {
          en: 'rhetorical',
          ipa: '/rɪˈtɔːr.ɪ.kəl/',
          vi: 'thuộc nghệ thuật tu từ, dẫn dắt lập luận thuyết phục',
          example: 'Effective rhetorical transitions signal shifts before listeners lose the thread.',
          exampleVi: 'Các bước chuyển ý tu từ hiệu quả báo hiệu hướng đi trước khi người nghe mất mạch câu chuyện.',
        },
      ],
      patterns: [
        {
          en: 'That sharp [juxtaposition] proves a [rhetorical] point: agility helps—[by the same token], quality matters, and [be that as it may], users notice.',
          vi: 'Phép [đặt đối chiếu] sắc bén đó chứng minh một ý [lập luận]: sự linh hoạt rất tốt—[theo cùng lẽ đó], chất lượng cũng quan trọng, và [dù thế nào], người dùng đều nhận ra.',
        },
      ],
      pronunciation: [
        {
          sound: 'juxtaposition /ˌdʒʌk.stə.pəˈzɪʃ.ən/ · rhetorical /rɪˈtɔːr.ɪ.kəl/',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən · rɪˈtɔːr.ɪ.kəl/',
          tip: {
            vi: 'Nhấn ZISH trong "juxtaposition" và TOR trong "rhetorical" (âm h câm).',
            en: 'Stress ZISH in "juxtaposition" and TOR in "rhetorical" (silent h).',
          },
          example: 'by the same token · be that as it may · juxtaposition · rhetorical',
        },
      ],
      audioLines: [
        'Rhetorical fluency is what turns a good vocabulary list into persuasive speech.',
        'Juxtaposition lets you place two realities side by side so the contrast speaks for itself.',
        'Then "by the same token" extends symmetry while "be that as it may" locks down your non-negotiable point.',
        'Practice delivering these transitions cleanly on a single calm breath.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành đọc liền mạch một cặp câu dùng "juxtaposition" và "be that as it may".',
          en: 'Listen and record two connected sentences featuring "juxtaposition" and "be that as it may".',
        },
      ],
      voicePromptEn: 'That juxtaposition makes the lesson clear; be that as it may, consistent habits remain key—and by the same token, honest review.',
      voicePromptVi: 'Sự đặt đối chiếu đó làm rõ bài học; dù vậy đi nữa, thói quen đều đặn vẫn là chìa khóa—và theo cùng lẽ đó, việc tự rà soát trung thực cũng vậy.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp đỉnh cao C1—Diễn đạt súc tích, tinh tế và giàu sức thuyết phục!',
        en: 'Day 5: Integrated C1 lexical mastery—articulate, discerning & concise fluency!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint34-integrated-c1-lexis-synthesis',
      title: {
        vi: 'Ôn tập C1 (5/5): Tích hợp toàn diện Từ vựng & Sắc thái C1',
        en: 'C1 Review 5: Integrated C1 Lexical Precision Mastery',
      },
      subtitle: {
        vi: 'articulate, discerning, laconic, eloquent',
        en: 'Weave connotation, morphology, probability, and transitions into one voice',
      },
      goal: {
        vi: 'Tổng hợp năng lực từ vựng Tuần 367–375 để nói mạch lạc, súc tích và tinh tế như người sử dụng C1 độc lập.',
        en: 'Integrate Weeks 367–375 lexical skills into discerning, concise, and eloquent C1 expression.',
      },
      intro: {
        vi: 'Ngày 5 ghép mọi mảnh ghép của Tuần 367–375 lại thành phong cách nói của riêng bạn: chọn từ tinh tường (discerning), súc tích (laconic/concise) khi cần gọn, hoặc diễn cảm sâu sắc (eloquent/articulate) khi thuyết phục đám đông.',
        en: 'Day 5 fuses all skills from Weeks 367–375 into your personal C1 voice: discerning word choice, crisp concision when brevity wins, and eloquent clarity when stakes are high.',
      },
      vocab: [
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt mạch lạc, rõ ràng, có chiều sâu (tính từ)',
          example: 'An articulate spokesperson translates dense technical trade-offs into plain civic impact.',
          exampleVi: 'Một người phát ngôn mạch lạc biết chuyển hóa các đánh đổi kỹ thuật dày đặc thành tác động đời sống dễ hiểu.',
        },
        {
          en: 'discerning',
          ipa: '/dɪˈsɝː.nɪŋ/',
          vi: 'tinh tường, biết phân biệt sắc thái tinh tế và chất lượng thật',
          example: 'Discerning readers spot the difference between corroborated trends and speculative hype.',
          exampleVi: 'Độc giả tinh tường nhận ra ngay khác biệt giữa xu hướng đã xác thực và lời thổi phồng suy đoán.',
        },
        {
          en: 'laconic',
          ipa: '/ləˈkɑː.nɪk/',
          vi: 'cô đọng, ít lời nhưng súc tích đầy ý nghĩa',
          example: 'Her laconic summary captured three hours of policy debate in two unforgettable sentences.',
          exampleVi: 'Bản tóm tắt cô đọng của cô ấy gói gọn ba giờ tranh luận chính sách trong hai câu khó quên.',
        },
        {
          en: 'eloquent',
          ipa: '/ˈel.ə.kwənt/',
          vi: 'hùng hồn, truyền cảm và giàu sức thuyết phục tự nhiên',
          example: 'The closing plea was eloquent without resorting to exaggerated promises.',
          exampleVi: 'Lời kêu gọi kết thúc thật giàu sức thuyết phục mà không cần viện tới những lời hứa phóng đại.',
        },
      ],
      patterns: [
        {
          en: 'Whether [laconic] in a quick update or [eloquent] in a keynote, [discerning] speakers stay [articulate] through exact nuance and smooth transitions.',
          vi: 'Dù [cô đọng] trong bản cập nhật nhanh hay [thuyết phục] trên sân khấu, người nói [tinh tường] luôn giữ được sự [mạch lạc] nhờ sắc thái chuẩn và chuyển ý mượt.',
        },
      ],
      pronunciation: [
        {
          sound: 'discerning /dɪˈsɝː.nɪŋ/ · eloquent /ˈel.ə.kwənt/',
          ipa: '/dɪˈsɝː.nɪŋ · ˈel.ə.kwənt/',
          tip: {
            vi: 'Nhấn âm 2 SERN trong "discerning" và âm đầu EL trong "eloquent".',
            en: 'Stress SERN in "discerning" and EL in "eloquent".',
          },
          example: 'articulate · discerning · laconic · eloquent',
        },
      ],
      audioLines: [
        'Reaching C1 lexis means your words carry the exact weight you intend—never louder or softer by accident.',
        'Discerning speakers weigh connotation, decode roots on sight, and calibrate certainty honestly.',
        'Sometimes a laconic two-line pivot works best; elsewhere, an eloquent synthesis wins the room.',
        'Everything from Weeks 367 to 375 now serves one articulate voice.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và tự thu âm bài nói 1 phút trình bày một chủ đề chuyên môn kết hợp sắc thái, xác suất và từ nối C1.',
          en: 'Listen and record a 1-minute talk on a professional topic integrating connotation, probability calibration, and C1 connectors.',
        },
      ],
      voicePromptEn: 'Discerning C1 speakers choose articulate words that balance laconic clarity with eloquent nuance.',
      voicePromptVi: 'Người sử dụng tiếng Anh C1 tinh tường biết chọn từ mạch lạc cân bằng giữa sự cô đọng rõ ràng và sắc thái giàu sức thuyết phục.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill tổng ôn Checkpoint 34 trong 8 giây/tình huống!',
        en: 'Day 6: Checkpoint 34 Speed Drill—8-second C1 lexical agility!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint34-speed-drill',
      title: {
        vi: 'Checkpoint 34 Speed Drill: Phản xạ Từ vựng & Sắc thái C1',
        en: 'Checkpoint 34 Speed Drill: C1 Lexis Under Time Pressure',
      },
      subtitle: {
        vi: 'circumspect, reframe, concede, discern',
        en: 'Respond in 8 seconds across connotation, roots, risk & transitions',
      },
      goal: {
        vi: 'Kiểm tra tốc độ phản xạ C1 tổng hợp: sửa sắc thái, giải mã gốc từ, hiệu chỉnh xác suất và nối ý trong 8 giây.',
        en: 'Test integrated C1 agility across synonym connotation, morphology, epistemic hedging, and discourse pivots.',
      },
      intro: {
        vi: 'Vào bài Speed Drill của Checkpoint 34! Ba tình huống hôm nay trộn đều kiến thức Tuần 367–375 để kiểm chứng bạn đã phản xạ tự động chưa hay vẫn phải dịch thầm trong đầu.',
        en: 'Checkpoint 34 Speed Drill puts Weeks 367–375 to the test! Three brisk prompts combine connotation repair, root decoding, risk calibration, and discourse pivots.',
      },
      vocab: [
        {
          en: 'circumspect',
          ipa: '/ˈsɝː.kəm.spekt/',
          vi: 'thận trọng nhìn trước ngó sau kỹ lưỡng (circum- + spec)',
          example: 'Board advisors remained circumspect about expanding before compliance rules stabilized.',
          exampleVi: 'Các cố vấn hội đồng giữ thái độ thận trọng nhìn trước ngó sau về việc mở rộng trước khi quy định ổn định.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'tái đóng khung góc nhìn, diễn đạt lại theo lăng kính xây dựng hơn',
          example: 'Learning to reframe blunt criticism into candid feedback protects team morale.',
          exampleVi: 'Học cách diễn đạt lại lời chê cộc lốc thành góp ý thẳng thắn giúp bảo vệ tinh thần nhóm.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'nhượng bộ công nhận phần đúng của luận điểm đối diện',
          example: 'Even proponents concede that initial rollout costs exceed early estimates.',
          exampleVi: 'Ngay cả những người ủng hộ cũng phải công nhận chi phí triển khai ban đầu vượt ước tính sớm.',
        },
        {
          en: 'discern',
          ipa: '/dɪˈsɝːn/',
          vi: 'phân biệt rõ, nhận ra tinh tế điều ẩn sâu bên dưới',
          example: 'Experienced editors quickly discern genuine evidence from polished spin.',
          exampleVi: 'Biên tập viên giàu kinh nghiệm nhanh chóng phân biệt được bằng chứng thật với lời tô hồng khéo léo.',
        },
      ],
      patterns: [
        {
          en: 'To [discern] real value, stay [circumspect] with early hype, [concede] valid risks, and [reframe] harsh phrasing constructively.',
          vi: 'Để [nhận ra] giá trị thật, hãy [thận trọng cân nhắc] trước lời thổi phồng sớm, [công nhận] rủi ro xác đáng và [tái đóng khung] cách nói gay gắt theo hướng xây dựng.',
        },
      ],
      pronunciation: [
        {
          sound: 'circumspect /ˈsɝː.kəm.spekt/ · discern /dɪˈsɝːn/',
          ipa: '/ˈsɝː.kəm.spekt · dɪˈsɝːn/',
          tip: {
            vi: 'Nhấn âm đầu SIR trong "circumspect" và âm 2 SERN trong "discern".',
            en: 'Stress SIR in "circumspect" and SERN in "discern".',
          },
          example: 'circumspect · reframe · concede · discern',
        },
      ],
      audioLines: [
        'Checkpoint 34 measures real-time agility across every C1 lexical skill you built.',
        'Spot how "circumspect" itself combines "circum-" (around) with "spec" (look)—looking carefully all around before acting.',
        'When challenged, discern the core issue, reframe skewed tone, and pivot smoothly.',
        'Deliver crisp, natural answers inside 8 seconds for all three prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill Checkpoint 34 đúng 8 giây/câu trước khi bước vào bài Role-Play sát hạch.',
          en: 'Complete all 3 Checkpoint 34 Speed Drill items within 8 seconds each before tomorrow’s final role-play.',
        },
      ],
      voicePromptEn: 'Circumspect thinkers discern weak claims early, concede fair counterpoints, and reframe feedback articulately.',
      voicePromptVi: 'Người tư duy thận trọng nhận ra lập luận yếu từ sớm, công nhận phản biện xác đáng và diễn đạt lại góp ý một cách mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Sát hạch Checkpoint 34—Bảo vệ bản đánh giá C1 cùng Thẩm định viên Dr. Vance!',
        en: 'Day 7: Checkpoint 34 Role-Play—Live Editorial & Policy Defense with Senior Assessor Dr. Vance!',
      },
      speedDrill: [
        {
          id: 'w376-sd1',
          promptEn: 'Someone writes "our pedantic quality team caused delays." Reframe that negative connotation and add a "that said" pivot.',
          promptVi: 'Có người viết "đội chất lượng bắt bẻ của ta gây chậm trễ". Đổi sắc thái tích cực và nối thêm vế chuyển ý bằng "that said".',
          sampleAnswerEn: 'Our meticulous quality team caught critical defects early; that said, we can streamline sign-off handoffs.',
          sampleAnswerVi: 'Đội ngũ kiểm soát chất lượng tỉ mỉ của ta đã phát hiện sớm lỗi nghiêm trọng; nói vậy nhưng ta có thể tinh gọn khâu bàn giao.',
          targetSeconds: 8,
        },
        {
          id: 'w376-sd2',
          promptEn: 'Unpack "disenfranchising" and "circumspect" quickly using their prefixes and roots.',
          promptVi: 'Giải thích nhanh hai từ "disenfranchising" và "circumspect" dựa vào tiền tố và gốc từ.',
          sampleAnswerEn: '"Disenfranchising" means stripping access or voice away, while "circumspect" means looking carefully around before deciding.',
          sampleAnswerVi: '"Disenfranchising" là tước đi quyền tiếp cận hoặc tiếng nói, còn "circumspect" là nhìn xung quanh thật thận trọng trước khi quyết định.',
          targetSeconds: 8,
        },
        {
          id: 'w376-sd3',
          promptEn: 'Respond to an unverified claim that profits will triple next month, using calibrated probability and "by the same token."',
          promptVi: 'Phản hồi tuyên bố chưa kiểm chứng rằng lợi nhuận sẽ tăng gấp ba tháng tới, dùng xác suất chuẩn và "by the same token".',
          sampleAnswerEn: 'Tripling overnight looks implausible without corroborated data; by the same token, modest gains remain plausible if costs hold.',
          sampleAnswerVi: 'Tăng gấp ba chỉ sau một tháng nghe khó tin nếu thiếu dữ liệu xác thực; theo cùng lẽ đó, mức tăng khiêm tốn vẫn khả thi nếu giữ được chi phí.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint34-lexical-mastery-roleplay',
      title: {
        vi: 'Checkpoint 34 Role-Play: Bảo vệ phân tích & Ngôn ngữ C1',
        en: 'Checkpoint 34 Role-Play: Live Editorial & Policy Defense',
      },
      subtitle: {
        vi: 'scrutinize, equitable, implication, concise',
        en: '6-turn Checkpoint 34 mastery evaluation with Dr. Vance',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc bài đối thoại tổng hợp Checkpoint 34: thể hiện đầy đủ sắc thái đồng nghĩa, giải mã từ học thuật, hiệu chỉnh rủi ro và từ nối diễn ngôn.',
        en: 'Complete the Checkpoint 34 synthesis dialogue by demonstrating synonym precision, morphology, epistemic calibration, and fluid C1 transitions.',
      },
      intro: {
        vi: 'Chào mừng đến thử thách cuối của Checkpoint 34 cùng Thẩm định viên cao cấp Tiến sĩ Vance! Bạn bảo vệ một bản đề xuất cải tổ chính sách trước những câu hỏi xoáy về văn phong, thuật ngữ, xác suất rủi ro và logic lập luận. Hãy chứng tỏ bản lĩnh C1 toàn diện!',
        en: 'Welcome to the Checkpoint 34 capstone with Senior Assessor Dr. Vance! Defend an executive policy brief under sharp questioning on tone, academic terminology, risk probabilities, and discourse flow.',
      },
      vocab: [
        {
          en: 'scrutinize',
          ipa: '/ˈskruː.t̬ə.naɪz/',
          vi: 'soi xét kỹ lưỡng từng chi tiết để kiểm chứng tính xác thực',
          example: 'Assessors scrutinize both your evidence strength and the precision of your qualifiers.',
          exampleVi: 'Các thẩm định viên soi xét kỹ cả sức mạnh bằng chứng lẫn độ chính xác trong từ ngữ rào đón của bạn.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wə.t̬ə.bəl/',
          vi: 'công bằng, hợp tình hợp lý theo hoàn cảnh cụ thể',
          example: 'Revising language to sound evenhanded supports more equitable policy outcomes.',
          exampleVi: 'Chỉnh sửa ngôn từ cho công tâm giúp hỗ trợ các kết quả chính sách công bằng hơn.',
        },
        {
          en: 'implication',
          ipa: '/ˌɪm.pləˈkeɪ.ʃən/',
          vi: 'hệ quả gián tiếp hoặc hàm ý rút ra được',
          example: 'Before signing off, unpack the practical implications for smaller regional teams.',
          exampleVi: 'Trước khi chốt duyệt, hãy làm rõ các hệ quả thực tế đối với các nhóm khu vực quy mô nhỏ.',
        },
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'ngắn gọn, súc tích, không thừa chữ',
          example: 'A concise conclusion carries far more authority than padded repetition.',
          exampleVi: 'Một kết luận súc tích mang lại uy lực lớn hơn hẳn những câu lặp lại dài dòng.',
        },
      ],
      patterns: [
        {
          en: 'When we [scrutinize] each [implication], a [concise], [equitable] framing proves far stronger than inflated certainty.',
          vi: 'Khi ta [soi xét kỹ] từng [hệ quả], cách diễn đạt [súc tích] và [công bằng] chứng tỏ sức nặng vượt trội so với sự tự tin phóng đại.',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutinize /ˈskruː.t̬ə.naɪz/ · equitable /ˈek.wə.t̬ə.bəl/',
          ipa: '/ˈskruː.t̬ə.naɪz · ˈek.wə.t̬ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu SKROO trong "scrutinize" và âm đầu EK trong "equitable".',
            en: 'Stress SKROO in "scrutinize" and EK in "equitable".',
          },
          example: 'scrutinize · equitable · implication · concise',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Vance',
          text: 'Your draft brief rejects a popular subsidy as "obstinate and counterproductive." Isn’t that language too harsh?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Good catch—dropping pejorative labels for an evenhanded frame helps keep our critique candid without sounding disparaging.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Vance',
          text: 'Better. Readers may also trip over "disenfranchising rural commuters." How do you make that implication clear?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'A concise gloss—showing dis- means cutting off equitable access—makes the jargon immediately accessible.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Vance',
          text: 'And how confident are you that fee reforms will balance the budget by Q4?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That forecast stays tentative and contingent on adoption; be that as it may, the preponderance of data makes steady gains plausible.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành trọn vẹn 6 lượt sát hạch Checkpoint 34 cùng Dr. Vance và tự chấm điểm mức độ làm chủ Từ vựng C1 Tuần 367–375.',
          en: 'Complete all 6 Checkpoint 34 defense turns with Dr. Vance and self-rate your Weeks 367–375 C1 lexical mastery.',
        },
      ],
      voicePromptEn: 'Scrutinizing connotation, unpacking roots concisely, and calibrating certainty make C1 communication equitable and persuasive.',
      voicePromptVi: 'Soi xét kỹ sắc thái, giải mã gốc từ súc tích và hiệu chỉnh mức độ chắc chắn giúp giao tiếp C1 trở nên công bằng và thuyết phục.',
      nextDayTeaser: {
        vi: 'Tuần 377: Chuyển sang chặng C1 mới—Nghệ thuật thuyết phục, Lập luận học thuật & Viết báo cáo cấp cao!',
        en: 'Week 377: Next C1 Module—Persuasive Rhetoric, Academic Argumentation & Executive Writing!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên bảo vệ tổng hợp Checkpoint 34 cùng Thẩm định viên cao cấp Dr. Vance: tổng hợp toàn bộ kỹ năng Tuần 367–375.',
          en: 'Checkpoint 34 capstone evaluation with Senior Assessor Dr. Vance: integrate Weeks 367–375 lexical mastery.',
        },
        partnerName: 'Dr. Vance',
        learnerRole: 'Tác giả bản đề xuất chính sách (Policy Brief Author)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s scrutinize paragraph one of your brief. You call the city’s old budget "parsimonious and obstinate." Does that serve our goals?',
            vi: 'Hãy soi xét kỹ đoạn một bản đề xuất của bạn. Bạn gọi ngân sách cũ của thành phố là "bủn xỉn và ngoan cố". Cách dùng từ đó có phục vụ mục tiêu của ta không?',
          },
          {
            speaker: 'learner',
            en: 'Not really—those pejorative terms sound disparaging. Replacing them with "overly cautious yet candidly due for reform" sounds far more evenhanded.',
            vi: 'Chưa ổn lắm—các từ mang sắc thái chê bai đó nghe hơi hạ thấp. Thay bằng "quá thận trọng nhưng thẳng thắn cần cải tổ" sẽ công tâm hơn hẳn.',
            hint: {
              vi: 'Dùng "pejorative", "disparaging" và "evenhanded".',
              en: 'Use "pejorative", "disparaging", and "evenhanded".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good recalibration. Next, a non-specialist questioned the phrase "intermittent, irreversible disenfranchisement." Can you reframe its implication concisely?',
            vi: 'Điều chỉnh tốt đấy. Tiếp theo, một người ngoài chuyên ngành thắc mắc cụm "intermittent, irreversible disenfranchisement". Bạn tóm lược hệ quả đó gọn gàng được không?',
          },
          {
            speaker: 'learner',
            en: 'In essence, it means sporadic service gaps could permanently lock vulnerable groups out of equitable access—accessible wording makes the crux clear.',
            vi: 'Về bản chất, nó nghĩa là sự gián đoạn thất thường có thể vĩnh viễn gạt các nhóm yếu thế khỏi quyền tiếp cận công bằng—diễn đạt dễ hiểu làm rõ ngay mấu chốt.',
            hint: {
              vi: 'Dùng "in essence", "equitable", "accessible" và "crux".',
              en: 'Use "in essence", "equitable", "accessible", and "crux".',
            },
          },
          {
            speaker: 'partner',
            en: 'Very concise. Finally, why should the board trust your Q4 cost-recovery projection if only three districts piloted the fix?',
            vi: 'Rất súc tích. Cuối cùng, vì sao hội đồng nên tin dự báo thu hồi chi phí quý 4 khi mới chỉ có ba quận thí điểm?',
          },
          {
            speaker: 'learner',
            en: 'We do not claim it is inevitable—our figure stays tentative and contingent on scale; be that as it may, corroborated metrics make savings plausible, and by the same token, mitigate risk.',
            vi: 'Chúng tôi không tuyên bố điều đó là tất yếu—con số vẫn mang tính tạm thời và phụ thuộc vào quy mô; dù vậy đi nữa, dữ liệu đã xác thực chéo khiến mức tiết kiệm là hợp lý, và theo cùng lẽ đó, giúp giảm nhẹ rủi ro.',
            hint: {
              vi: 'Dùng "inevitable", "tentative", "contingent on", "be that as it may", "plausible", "by the same token" và "mitigate".',
              en: 'Combine "inevitable", "tentative", "contingent on", "be that as it may", "plausible", "by the same token", and "mitigate".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_372_TO_376: LessonDay[] = [
  ...WEEK_372,
  ...WEEK_373,
  ...WEEK_374,
  ...WEEK_375,
  ...WEEK_376,
];
