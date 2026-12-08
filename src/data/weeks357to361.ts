import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_357 = buildWeekLessons({
  weekNumber: 357,
  level: 'Level B2→C1',
  weekTitleVi: 'Đảo ngữ nâng cao C1: Seldom, Little did, Under no circumstances',
  weekTitleEn: 'Advanced C1 Inversion for Impact',
  days: [
    {
      dayNumber: 1,
      slug: 'seldom-rarely-never-inversion',
      title: {
        vi: 'Đảo ngữ với trạng từ tần suất phủ định: Seldom, Rarely & Never',
        en: 'Negative Frequency Inversion: Seldom, Rarely & Never',
      },
      subtitle: {
        vi: 'Seldom have we..., Rarely does..., Never before had...',
        en: 'Front negative adverbs for formal emphasis and authority',
      },
      goal: {
        vi: 'Dùng thành thạo đảo ngữ với "Seldom", "Rarely" và "Never before" để tạo sức nặng học thuật và điều hành ở trình độ C1.',
        en: 'Use negative adverbial inversion with "seldom", "rarely", and "never before" to deliver authoritative C1 emphasis.',
      },
      intro: {
        vi: 'Trong bài phát biểu lãnh đạo hoặc văn viết C1, đưa trạng từ mang nghĩa phủ định như "Seldom" hay "Never before" lên đầu câu rồi đảo trợ động từ trước chủ ngữ sẽ tạo nhịp nhấn cực kỳ sắc sảo. Tuần 357 giúp bạn làm chủ kỹ thuật này một cách tự nhiên.',
        en: 'In executive briefings and C1 prose, fronting a negative frequency adverb like "seldom" or "never before" and inverting the auxiliary verb creates unmistakable rhetorical punch. Week 357 trains your ear and voice for natural C1 inversion.',
      },
      vocab: [
        {
          en: 'unprecedented',
          ipa: '/ʌnˈpres.ə.den.t̬ɪd/',
          vi: 'chưa từng có tiền lệ',
          example: 'Never before has the industry navigated an unprecedented supply disruption of this scale.',
          exampleVi: 'Chưa từng có tiền lệ ngành này phải xoay xở một sự gián đoạn nguồn cung quy mô lớn đến vậy.',
        },
        {
          en: 'seldom',
          ipa: '/ˈsel.dəm/',
          vi: 'hiếm khi (trang trọng)',
          example: 'Seldom have quarterly projections aligned so closely with actual market demand.',
          exampleVi: 'Hiếm khi nào các dự báo quý lại khớp sát với nhu cầu thị trường thực tế đến thế.',
        },
        {
          en: 'culmination',
          ipa: '/ˌkʌl.məˈneɪ.ʃən/',
          vi: 'đỉnh cao, kết quả hội tụ sau quá trình dài',
          example: 'Rarely does a single policy represent the culmination of a decade of bipartisan research.',
          exampleVi: 'Hiếm khi một chính sách đơn lẻ lại là kết quả hội tụ của cả thập kỷ nghiên cứu lưỡng đảng.',
        },
        {
          en: 'watershed',
          ipa: '/ˈwɔː.t̬ɚ.ʃed/',
          vi: 'bước ngoặt lịch sử, dấu mốc phân định',
          example: 'Seldom do analysts witness such a clear watershed moment in renewable energy pricing.',
          exampleVi: 'Hiếm khi các nhà phân tích chứng kiến một bước ngoặt rõ rệt như vậy về giá năng lượng tái tạo.',
        },
      ],
      patterns: [
        {
          en: 'Seldom [have we witnessed] such an [unprecedented] [watershed] in consumer behavior.',
          vi: 'Hiếm khi [chúng ta chứng kiến] một [bước ngoặt] [chưa từng có tiền lệ] như vậy trong hành vi người tiêu dùng.',
          note: {
            vi: 'Nhớ đảo trợ động từ ("have/has/do/does/did/had") lên ngay sau từ phủ định trước chủ ngữ.',
            en: 'Place the auxiliary ("have/has/do/does/did/had") directly after the negative adverb and before the subject.',
          },
        },
        {
          en: 'Never before [had the committee seen] the [culmination] of so many reforms at once.',
          vi: 'Chưa bao giờ [ủy ban từng thấy] sự [hội tụ kết quả] của nhiều cải cách cùng lúc đến thế.',
        },
      ],
      pronunciation: [
        {
          sound: 'unprecedented /ʌnˈpres.ə.den.t̬ɪd/ · culmination /ˌkʌl.məˈneɪ.ʃən/',
          ipa: '/ʌnˈpres.ə.den.t̬ɪd · ˌkʌl.məˈneɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm 2 PRES trong "unprecedented" và âm 3 NAY trong "culmination"; giữ nhịp ngắt nhẹ sau "Seldom" hoặc "Never before".',
            en: 'Stress PRES in "unprecedented" and NAY in "culmination", pausing briefly after the fronted adverb for emphasis.',
          },
          example: 'seldom · unprecedented · culmination',
        },
      ],
      audioLines: [
        'Seldom have economists agreed so quickly on the long-term impact of a single rate shift.',
        'Rarely does an emerging technology reshape both manufacturing and education within five years.',
        'Never before had our engineering team deployed an update across twelve regions overnight.',
        'Notice how inverting the auxiliary verb gives each statement immediate authority and poise.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm vào từ phủ định đầu câu, rồi tự chuyển câu "We have rarely seen such unity" sang dạng đảo ngữ.',
          en: 'Listen to the 4 lines, mirror the stress on the fronted adverb, and transform "We have rarely seen such unity" into an inverted sentence.',
        },
      ],
      voicePromptEn: 'Seldom have we observed such an unprecedented watershed across global markets.',
      voicePromptVi: 'Hiếm khi chúng ta quan sát thấy một bước ngoặt chưa từng có tiền lệ như vậy trên các thị trường toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Đảo ngữ kể chuyện kịch tính với "Little did..." & bài kiểm tra nghe!',
        en: 'Day 2: Dramatic storytelling inversion with "Little did..." plus a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'little-did-realize-narrative-inversion',
      title: {
        vi: 'Đảo ngữ kể chuyện kịch tính với Little did / Little known',
        en: 'Dramatic Narrative Inversion: Little Did We Know',
      },
      subtitle: {
        vi: 'Little did they realize..., Little have they suspected...',
        en: 'Build suspense and highlight overlooked turning points',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng "Little did + S + V" để nhấn mạnh sự bất ngờ hoặc thiếu lường trước trong báo cáo và thuyết trình.',
        en: 'Recognize and deploy "Little did + subject + verb" to dramatize unforeseen turning points in talks and reports.',
      },
      intro: {
        vi: 'Khi muốn nhấn mạnh rằng lúc đó không ai ngờ tới hệ quả phía sau, người nói C1 dùng "Little did we realize..." hoặc "Little did the board suspect...". Hôm nay bạn luyện nghe ngữ điệu kịch tính này và làm bài trắc nghiệm 3 câu.',
        en: 'To highlight how completely unaware people were of an upcoming twist, C1 speakers open with "Little did we realize..." Today you train your ear on this dramatic cadence and complete a 3-question listening check.',
      },
      vocab: [
        {
          en: 'unforeseen',
          ipa: '/ˌʌn.fɔːrˈsiːn/',
          vi: 'không lường trước được, bất ngờ',
          example: 'Little did the planners anticipate the unforeseen logistical bottlenecks at the port.',
          exampleVi: 'Các nhà hoạch định ít ngờ rằng lại xuất hiện những nút thắt hậu cần không lường trước tại cảng.',
        },
        {
          en: 'repercussion',
          ipa: '/ˌriː.pɚˈkʌʃ.ən/',
          vi: 'hệ lụy, tác động dây chuyền (thường tiêu cực)',
          example: 'Little did anyone suspect the legal repercussions that single email would trigger.',
          exampleVi: 'Ít ai ngờ rằng chỉ một bức email đó lại châm ngòi cho những hệ lụy pháp lý nặng nề.',
        },
        {
          en: 'oversight',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          vi: 'sự sơ suất, bỏ sót (hoặc sự giám sát tùy ngữ cảnh)',
          example: 'Little did the auditor know that a minor clerical oversight masked a larger shortfall.',
          exampleVi: 'Kiểm toán viên ít ngờ rằng một sơ suất giấy tờ nhỏ lại che giấu khoản thâm hụt lớn hơn.',
        },
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.t̬əl/',
          vi: 'then chốt, mang tính xoay chuyển cục diện',
          example: 'Little did the interns realize how pivotal that prototype would become to the merger.',
          exampleVi: 'Các thực tập sinh ít nhận ra bản mẫu đó sẽ giữ vai trò then chốt thế nào trong thương vụ sáp nhập.',
        },
      ],
      patterns: [
        {
          en: 'Little did [the leadership team] realize how [pivotal] that [oversight] would prove to be.',
          vi: '[Ban lãnh đạo] ít ngờ rằng [sơ suất] đó hóa ra lại có tính [then chốt] đến vậy.',
        },
        {
          en: 'Little did we [anticipate] the [unforeseen] [repercussions] of delaying the compliance check.',
          vi: 'Chúng tôi ít [lường trước] những [hệ lụy] [bất ngờ] từ việc trì hoãn khâu kiểm tra tuân thủ.',
        },
      ],
      pronunciation: [
        {
          sound: 'repercussion /ˌriː.pɚˈkʌʃ.ən/ · pivotal /ˈpɪv.ə.t̬əl/',
          ipa: '/ˌriː.pɚˈkʌʃ.ən · ˈpɪv.ə.t̬əl/',
          tip: {
            vi: 'Nhấn âm 3 CUSH trong "repercussion" và âm 1 PIV trong "pivotal"; hạ giọng nhẹ ở "Little did..." rồi nâng tông ở động từ chính.',
            en: 'Stress CUSH in "repercussion" and PIV in "pivotal"; keep "Little did" steady before rising slightly on the main verb.',
          },
          example: 'Little did · repercussion · pivotal',
        },
      ],
      audioLines: [
        'When the startup signed its first regional distributor, celebration filled the office.',
        'Little did the founders realize how quickly unforeseen demand would overwhelm their warehouse.',
        'Nor did they anticipate the reputational repercussions of three consecutive shipping delays.',
        'Looking back, that hectic month proved pivotal in forcing a complete supply-chain redesign.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi kiểm tra hiểu bài và tự đặt 1 câu kể lại bước ngoặt bất ngờ dùng "Little did I realize...".',
          en: 'Listen to the passage, complete the 3-item comprehension quiz, and record one turning point using "Little did I realize...".',
        },
      ],
      voicePromptEn: 'Little did we anticipate the unforeseen repercussions of what seemed like a minor oversight.',
      voicePromptVi: 'Chúng tôi ít ngờ tới những hệ lụy không lường trước của điều tưởng chừng chỉ là một sơ suất nhỏ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Khẳng định ranh giới tuyệt đối với "Under no circumstances" & "On no account"!',
        en: 'Day 3: Setting firm boundaries with "Under no circumstances" and "On no account"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ từng câu trích từ bản tin tình huống và chọn đáp án đúng nhất.',
          en: 'Listen carefully to each excerpt and select the most accurate interpretation.',
        },
        items: [
          {
            id: 'w357-d2-q1',
            audioText: 'Little did the founders realize how quickly unforeseen demand would overwhelm their warehouse.',
            question: {
              vi: 'Câu "Little did the founders realize..." cho biết điều gì về các nhà sáng lập?',
              en: 'What does "Little did the founders realize..." indicate about the founders?',
            },
            options: [
              'They expected demand to collapse immediately',
              'They had no idea demand would surge and strain capacity so fast',
              'They intentionally reduced warehouse space before launch',
              'They were already prepared for triple the orders',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Little did + S + realize" mang nghĩa phủ định mạnh: họ hoàn toàn không lường trước việc nhu cầu tăng vượt công suất kho.',
              en: '"Little did they realize" strongly negates awareness—they did not foresee demand overwhelming the warehouse.',
            },
          },
          {
            id: 'w357-d2-q2',
            audioText: 'Nor did they anticipate the reputational repercussions of three consecutive shipping delays.',
            question: {
              vi: 'Vấn đề nào phát sinh sau ba lần giao hàng trễ liên tiếp?',
              en: 'What consequence followed the three consecutive shipping delays?',
            },
            options: [
              'A formal tax audit from customs',
              'Damage to the company’s reputation',
              'Immediate cancellation of their office lease',
              'Higher employee bonuses in logistics',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Reputational repercussions" chỉ những hệ lụy ảnh hưởng trực tiếp tới uy tín của công ty.',
              en: '"Reputational repercussions" refers to negative effects on the company’s reputation.',
            },
          },
          {
            id: 'w357-d2-q3',
            audioText: 'Looking back, that hectic month proved pivotal in forcing a complete supply-chain redesign.',
            question: {
              vi: 'Khi nhìn lại, tháng hỗn loạn đó đóng vai trò gì?',
              en: 'In hindsight, what role did that hectic month play?',
            },
            options: [
              'It forced a crucial overhaul of their supply chain',
              'It convinced them to shut down regional distribution',
              'It had no lasting impact on daily operations',
              'It delayed product development by five years',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tháng đó đóng vai trò "pivotal" (then chốt) khi buộc công ty tái thiết kế toàn bộ chuỗi cung ứng.',
              en: 'It proved pivotal by prompting a complete redesign of the supply chain.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'under-no-circumstances-on-no-account',
      title: {
        vi: 'Nghiêm cấm & Đặt ranh giới: Under no circumstances / On no account',
        en: 'Firm Prohibitions: Under No Circumstances & On No Account',
      },
      subtitle: {
        vi: 'Under no circumstances should..., On no account must..., At no time did...',
        en: 'Deliver non-negotiable rules in compliance, law, and leadership',
      },
      goal: {
        vi: 'Phát biểu các quy tắc không nhân nhượng bằng đảo ngữ với "Under no circumstances", "On no account" và "At no time".',
        en: 'State zero-tolerance rules using formal inversion with "under no circumstances", "on no account", and "at no time".',
      },
      intro: {
        vi: 'Trong hợp đồng, chính sách bảo mật hay họp xử lý rủi ro, "You should never..." nghe vẫn còn nhẹ. Ở trình độ C1, cụm "Under no circumstances should..." hoặc "At no time did..." khẳng định lập trường dứt khoát và chuyên nghiệp tuyệt đối.',
        en: 'In compliance policies and risk briefings, "You must never..." can sound plain. C1 speakers establish unambiguous boundaries with "Under no circumstances should..." and "At no time did..."',
      },
      vocab: [
        {
          en: 'circumstance',
          ipa: '/ˈsɜːr.kəm.stæns/',
          vi: 'hoàn cảnh, tình huống (số nhiều: điều kiện ngoại cảnh)',
          example: 'Under no circumstances should unencrypted client records leave the internal network.',
          exampleVi: 'Trong bất kỳ hoàn cảnh nào cũng không được để dữ liệu khách hàng chưa mã hóa rời khỏi mạng nội bộ.',
        },
        {
          en: 'compliance',
          ipa: '/kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ (quy định, pháp luật)',
          example: 'On no account must speed take precedence over regulatory compliance.',
          exampleVi: 'Vì bất cứ lý do gì cũng không được để tốc độ lấn át việc tuân thủ quy định.',
        },
        {
          en: 'compromise',
          ipa: '/ˈkɑːm.prə.maɪz/',
          vi: 'làm tổn hại, thỏa hiệp (nguyên tắc, an toàn)',
          example: 'At no time did the engineering lead compromise safety standards to hit a launch date.',
          exampleVi: 'Chưa một lúc nào trưởng nhóm kỹ thuật thỏa hiệp tiêu chuẩn an toàn để chạy theo ngày ra mắt.',
        },
        {
          en: 'non-negotiable',
          ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/',
          vi: 'không thể thương lượng, bất di bất dịch',
          example: 'Data privacy is non-negotiable; under no circumstances will we monetize user transcripts.',
          exampleVi: 'Quyền riêng tư dữ liệu là nguyên tắc bất di bất dịch; trong mọi trường hợp chúng tôi sẽ không thương mại hóa bản ghi của người dùng.',
        },
      ],
      patterns: [
        {
          en: 'Under no circumstances [should personnel] [compromise] [compliance] for short-term targets.',
          vi: 'Trong bất kỳ hoàn cảnh nào [nhân sự cũng không được] [thỏa hiệp] việc [tuân thủ] vì mục tiêu ngắn hạn.',
        },
        {
          en: 'At no time [did the vendor] disclose that a [non-negotiable] clause had been altered.',
          vi: 'Chưa một lúc nào [nhà cung cấp] tiết lộ rằng một điều khoản [không thể thương lượng] đã bị sửa đổi.',
        },
      ],
      pronunciation: [
        {
          sound: 'circumstance /ˈsɜːr.kəm.stæns/ · compliance /kəmˈplaɪ.əns/',
          ipa: '/ˈsɜːr.kəm.stæns · kəmˈplaɪ.əns/',
          tip: {
            vi: 'Đọc rõ âm /s/ cuối "circumstances" (/ˈsɜːr.kəm.stæn.sɪz/) và nhấn âm 2 PLI trong "compliance".',
            en: 'Articulate the plural ending in "circumstances" (/ˈsɜːr.kəm.stæn.sɪz/) and stress PLI in "compliance".',
          },
          example: 'circumstances · compliance · compromise',
        },
      ],
      audioLines: [
        'Under no circumstances should third-party contractors access production databases without approval.',
        'On no account must sensitive audit findings be shared prior to board verification.',
        'At no time did our legal team authorize an exception to the privacy charter.',
        'Clear inversion removes ambiguity whenever non-negotiable compliance standards are at stake.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu quy định mẫu với giọng dứt khoát và thu âm 1 nguyên tắc bất di bất dịch tại nơi làm việc của bạn.',
          en: 'Read the 4 compliance rules firmly aloud and record one non-negotiable workplace standard of your own.',
        },
      ],
      voicePromptEn: 'Under no circumstances should we compromise regulatory compliance; data integrity remains non-negotiable.',
      voicePromptVi: 'Trong bất kỳ hoàn cảnh nào chúng ta cũng không được thỏa hiệp việc tuân thủ quy định; tính toàn vẹn dữ liệu là bất di bất dịch.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đảo ngữ kép nhấn mạnh tốc độ & giá trị cộng hưởng: "Not only... but also" & "No sooner... than"!',
        en: 'Day 4: Paired inversion for momentum and speed: "Not only..." and "No sooner... than"!',
      },
    },
    {
      dayNumber: 4,
      slug: 'not-only-but-also-no-sooner-than',
      title: {
        vi: 'Đảo ngữ kép: Not only... but also & No sooner... than',
        en: 'Correlative Inversion: Not Only & No Sooner... Than',
      },
      subtitle: {
        vi: 'Not only did it..., No sooner had... than..., Hardly had... when...',
        en: 'Connect dual benefits or rapid back-to-back events smoothly',
      },
      goal: {
        vi: 'Kết nối hai vế câu giàu sức thuyết phục bằng đảo ngữ "Not only... but also" và diễn tả chuỗi sự kiện xảy ra ngay lập tức với "No sooner... than".',
        en: 'Pair compound impacts using "Not only... but also" and express immediate sequences with "No sooner... than" and "Hardly... when".',
      },
      intro: {
        vi: 'Muốn báo cáo hai kết quả cùng lúc hoặc diễn tả việc vừa mới xong sự kiện A thì sự kiện B ập tới ngay lập tức? "Not only did..." và "No sooner had... than..." là hai cấu trúc vàng của bài viết và thuyết trình C1.',
        en: 'Whether stacking two strategic wins or narrating two events happening seconds apart, "Not only did..." and "No sooner had... than..." elevate your C1 fluency immediately.',
      },
      vocab: [
        {
          en: 'correlate',
          ipa: '/ˈkɔːr.ə.leɪt/',
          vi: 'tương quan, có mối liên hệ chặt chẽ với nhau',
          example: 'Not only did onboarding speed improve, but retention also correlated strongly with early mentoring.',
          exampleVi: 'Không chỉ tốc độ hòa nhập cải thiện, tỷ lệ giữ chân cũng tương quan chặt chẽ với việc cố vấn sớm.',
        },
        {
          en: 'catalyst',
          ipa: '/ˈkæt̬.əl.ɪst/',
          vi: 'chất xúc tác, nhân tố thúc đẩy thay đổi nhanh',
          example: 'No sooner had the grant been announced than local startups treated it as a catalyst for hiring.',
          exampleVi: 'Khoản tài trợ vừa được công bố thì các công ty khởi nghiệp địa phương đã coi đó là chất xúc tác để tuyển dụng.',
        },
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh gọn, tối ưu quy trình cho mượt mà',
          example: 'Not only does automation streamline billing, it also cuts manual reconciliation errors in half.',
          exampleVi: 'Tự động hóa không chỉ tinh gọn quy trình thanh toán mà còn giảm một nửa lỗi đối soát thủ công.',
        },
        {
          en: 'momentum',
          ipa: '/moʊˈmen.t̬əm/',
          vi: 'đà phát triển, động lực tiến tới',
          example: 'Hardly had the pilot launched in Hanoi when regional momentum carried it into three neighboring cities.',
          exampleVi: 'Chương trình thí điểm vừa khởi chạy tại Hà Nội thì đà lan tỏa khu vực đã đưa nó tới ba thành phố lân cận.',
        },
      ],
      patterns: [
        {
          en: 'Not only [did the reform streamline] approvals, [but it also] generated lasting [momentum].',
          vi: '[Cuộc cải cách] không chỉ [tinh gọn] khâu phê duyệt, [mà còn] tạo ra [đà phát triển] bền vững.',
        },
        {
          en: 'No sooner [had the catalyst emerged] than [investor interest] surged.',
          vi: '[Chất xúc tác vừa xuất hiện] thì [sự quan tâm của nhà đầu tư] lập tức tăng vọt.',
          note: {
            vi: 'Lưu ý cặp từ cố định: "No sooner ... than" (dùng quá khứ hoàn thành "had + V3"), còn "Hardly / Scarcely ... when".',
            en: 'Pair "No sooner... than" and "Hardly/Scarcely... when" with the past perfect ("had + past participle").',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'catalyst /ˈkæt̬.əl.ɪst/ · momentum /moʊˈmen.t̬əm/',
          ipa: '/ˈkæt̬.əl.ɪst · moʊˈmen.t̬əm/',
          tip: {
            vi: 'Nhấn âm 1 CAT trong "catalyst" và âm 2 MEN trong "momentum"; giữ chữ "than" đọc nhẹ /ðən/ sau "No sooner".',
            en: 'Stress CAT in "catalyst" and MEN in "momentum"; keep "than" unstressed (/ðən/) following "No sooner".',
          },
          example: 'catalyst · streamline · momentum',
        },
      ],
      audioLines: [
        'Not only did the new dashboard streamline weekly reporting, it also surfaced hidden bottlenecks.',
        'No sooner had the central bank eased rates than housing inquiries rebounded nationwide.',
        'Hardly had the keynote concluded when delegates began debating the timeline.',
        'Matching "no sooner" with "than" and "hardly" with "when" keeps your C1 grammar spotless.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và ghép 2 ý của công việc bạn hôm nay bằng "Not only did... but... also".',
          en: 'Listen to the 4 lines and combine two accomplishments from your week using "Not only did... but... also".',
        },
      ],
      voicePromptEn: 'No sooner had we streamlined the workflow than cross-team momentum accelerated noticeably.',
      voicePromptVi: 'Chúng tôi vừa tinh gọn quy trình làm việc thì đà phối hợp liên nhóm lập tức tăng tốc rõ rệt.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đảo ngữ trễ ở mệnh đề chính với "Only after..." và "Not until..."!',
        en: 'Day 5: Delayed main-clause inversion with "Only after..." and "Not until..."!',
      },
    },
    {
      dayNumber: 5,
      slug: 'only-after-not-until-delayed-inversion',
      title: {
        vi: 'Đảo ngữ ở mệnh đề chính với Only after, Only by & Not until',
        en: 'Delayed Main-Clause Inversion: Only After & Not Until',
      },
      subtitle: {
        vi: 'Only after..., Only by..., Not until... did we...',
        en: 'Invert the second clause—never the first—for analytical precision',
      },
      goal: {
        vi: 'Tránh lỗi sai kinh điển khi dùng "Only after" / "Not until" bằng cách đảo ngữ đúng ở mệnh đề chính phía sau.',
        en: 'Avoid the classic C1 error by keeping the subordinate clause un-inverted and inverting the main clause instead.',
      },
      intro: {
        vi: 'Một bẫy ngữ pháp C1 rất hay gặp: sau "Only after" hoặc "Not until", mệnh đề phụ đầu tiên giữ trật tự bình thường, còn phép đảo ngữ chỉ xuất hiện ở mệnh đề chính phía sau! Ngày 5 giúp bạn xử lý nhuần nhuyễn cấu trúc tinh tế này.',
        en: 'A classic C1 pitfall is inverting too early. After "Only after" or "Not until", keep the opening time clause normal and invert only the main clause that follows.',
      },
      vocab: [
        {
          en: 'retrospect',
          ipa: '/ˈret.rə.spekt/',
          vi: 'sự nhìn lại quá khứ, hồi tưởng đánh giá lại',
          example: 'Only in retrospect did the team recognize how fragile the legacy server had been.',
          exampleVi: 'Chỉ khi nhìn lại đội ngũ mới nhận ra máy chủ cũ từng mong manh đến mức nào.',
        },
        {
          en: 'scrutiny',
          ipa: '/ˈskruː.t̬ə.ni/',
          vi: 'sự soi xét kỹ lưỡng, kiểm tra gắt gao',
          example: 'Not until external auditors applied rigorous scrutiny did the accounting gap surface.',
          exampleVi: 'Mãi đến khi kiểm toán độc lập soi xét gắt gao thì lỗ hổng kế toán mới lộ ra.',
        },
        {
          en: 'discrepancy',
          ipa: '/dɪˈskrep.ən.si/',
          vi: 'sự sai lệch, không khớp nhau (giữa hai số liệu/báo cáo)',
          example: 'Only after reconciling three ledgers did we trace the discrepancy to a currency error.',
          exampleVi: 'Chỉ sau khi đối chiếu ba sổ cái chúng tôi mới lần ra sự sai lệch do lỗi tỷ giá.',
        },
        {
          en: 'elusive',
          ipa: '/iˈluː.sɪv/',
          vi: 'khó nắm bắt, khó đạt được',
          example: 'Only by aligning incentives across departments did an elusive agreement become achievable.',
          exampleVi: 'Chỉ bằng cách đồng bộ động lực giữa các phòng ban thì thỏa thuận khó nắm bắt đó mới khả thi.',
        },
      ],
      patterns: [
        {
          en: 'Only after [applying rigorous scrutiny] [did the discrepancy] finally come to light.',
          vi: 'Chỉ sau khi [áp dụng sự soi xét kỹ lưỡng] thì [sự sai lệch đó] mới lộ diện.',
          note: {
            vi: 'Mệnh đề sau "Not until / Only after" không đảo; chỉ đảo trợ động từ ở mệnh đề chính phía sau.',
            en: 'Do not invert inside the "Not until / Only after" clause; invert only the main clause that follows.',
          },
        },
        {
          en: 'Not until [we viewed it in retrospect] [did we grasp] why consensus felt so [elusive].',
          vi: 'Mãi cho đến khi [nhìn lại] [chúng tôi mới hiểu] vì sao sự đồng thuận từng [khó nắm bắt] đến thế.',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutiny /ˈskruː.t̬ə.ni/ · discrepancy /dɪˈskrep.ən.si/',
          ipa: '/ˈskruː.t̬ə.ni · dɪˈskrep.ən.si/',
          tip: {
            vi: 'Nhấn âm 1 SCRU trong "scrutiny" và âm 2 CREP trong "discrepancy" (dis-CREP-uhn-see).',
            en: 'Stress SCRU in "scrutiny" and CREP in "discrepancy" (dis-CREP-uhn-see).',
          },
          example: 'scrutiny · discrepancy · elusive',
        },
      ],
      audioLines: [
        'Only after running independent stress tests did the engineers spot the timing discrepancy.',
        'Not until the third round of scrutiny did the committee uncover the hidden fee structure.',
        'Only by listening patiently to frontline staff can executives solve elusive retention problems.',
        'Remember: hold the inversion back until you reach the main clause.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành ngắt nhịp đúng giữa vế "Only after..." và vế đảo ngữ "...did we...".',
          en: 'Listen to the 4 lines and pause cleanly between the "Only after..." clause and the inverted main clause.',
        },
      ],
      voicePromptEn: 'Not until independent scrutiny exposed the discrepancy did an elusive consensus finally emerge.',
      voicePromptVi: 'Mãi cho đến khi sự soi xét độc lập phơi bày sai lệch thì một sự đồng thuận khó nắm bắt mới dần hình thành.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill đảo ngữ cấp tốc trong 8 giây (kèm "So... that" & "Such was...")!',
        en: 'Day 6: 8-second Speed Drill on rapid C1 inversion including "So..." and "Such was..."!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week357-inversion-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Đảo ngữ C1 trong 8 giây',
        en: 'Speed Drill: Instant C1 Inversion Under Pressure',
      },
      subtitle: {
        vi: 'So compelling was..., Such was the backlash..., Seldom / Only by',
        en: 'Convert flat statements into sharp inverted C1 sentences',
      },
      goal: {
        vi: 'Phản xạ chuyển câu thông thường sang đảo ngữ C1 ("So + adj + be...", "Such was...", "Seldom...", "Under no circumstances...") chỉ trong 8 giây.',
        en: 'Transform plain clauses into high-impact inverted C1 sentences within 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill kiểm tra độ nhạy cấu trúc: bạn sẽ nghe một tình huống hoặc câu bình thường và phải bật ra phiên bản đảo ngữ đầy sức nặng ngay lập tức.',
        en: 'This Speed Drill tests structural agility: hear a plain situation and immediately reframe it with crisp C1 inversion—including "So + adj..." and "Such was..."',
      },
      vocab: [
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'đầy sức thuyết phục, lôi cuốn khó cưỡng',
          example: 'So compelling was her evidence that even skeptical directors reversed their vote.',
          exampleVi: 'Bằng chứng của cô ấy thuyết phục đến mức ngay cả các giám đốc hoài nghi cũng đổi phiếu.',
        },
        {
          en: 'backlash',
          ipa: '/ˈbæk.læʃ/',
          vi: 'làn sóng phản ứng dữ dội, chỉ trích ngược',
          example: 'Such was the public backlash that the ministry withdrew the draft bill within forty-eight hours.',
          exampleVi: 'Làn sóng phản đối dữ dội đến nỗi bộ đã rút dự luật chỉ trong vòng bốn mươi tám giờ.',
        },
        {
          en: 'rhetorical',
          ipa: '/rɪˈtɔːr.ɪ.kəl/',
          vi: 'thuộc về tu từ, nghệ thuật diễn đạt thuyết phục',
          example: 'Inversion adds rhetorical weight without inflating sentence length.',
          exampleVi: 'Đảo ngữ tăng sức nặng tu từ mà không làm câu bị dài dòng.',
        },
        {
          en: 'gravitas',
          ipa: '/ˈɡræv.ə.tɑːs/',
          vi: 'phong thái uy nghiêm, trọng lượng lời nói',
          example: 'Measured pacing and formal inversion lend undeniable gravitas to a keynote.',
          exampleVi: 'Nhịp nói điềm tĩnh và đảo ngữ trang trọng mang lại trọng lượng không thể phủ nhận cho bài phát biểu.',
        },
      ],
      patterns: [
        {
          en: 'So [compelling] was the [case] that critics suspended their [backlash].',
          vi: '[Lập luận] đó [thuyết phục] đến nỗi phe chỉ trích đã tạm dừng [làn sóng phản đối].',
        },
        {
          en: 'Such was the [gravitas] of the moment that not a single person interrupted.',
          vi: '[Sức nặng] của khoảnh khắc đó lớn đến mức không một ai ngắt lời.',
        },
      ],
      pronunciation: [
        {
          sound: 'compelling /kəmˈpel.ɪŋ/ · gravitas /ˈɡræv.ə.tɑːs/',
          ipa: '/kəmˈpel.ɪŋ · ˈɡræv.ə.tɑːs/',
          tip: {
            vi: 'Nhấn âm 2 PEL trong "compelling" và âm 1 GRAV trong "gravitas" (/ɑːs/ ở cuối).',
            en: 'Stress PEL in "compelling" and GRAV in "gravitas" (ending with /ɑːs/).',
          },
          example: 'compelling · backlash · gravitas',
        },
      ],
      audioLines: [
        'So compelling was the pilot data that the board approved Phase Two immediately.',
        'Such was the customer backlash that support queues doubled overnight.',
        'Speaking with rhetorical gravitas means choosing inversion purposefully rather than overusing it.',
        'Get ready to transform three everyday statements into sharp C1 inversions in eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Chạy 3 câu Speed Drill trong 8 giây/câu, cố gắng đọc liền mạch không vấp trợ động từ.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each without hesitating on the auxiliary verb.',
        },
      ],
      voicePromptEn: 'So compelling was the evidence that such intense backlash faded within days.',
      voicePromptVi: 'Bằng chứng thuyết phục đến mức làn sóng phản đối dữ dội như vậy đã lắng xuống chỉ sau vài ngày.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp khẩn với Chủ tịch Hội đồng Marcus!',
        en: 'Day 7: Role-play an urgent board crisis briefing with Chair Marcus!',
      },
      speedDrill: [
        {
          id: 'w357-sd1',
          promptEn: 'Reframe using "Seldom": "We have seldom seen a product launch recover this fast."',
          promptVi: 'Viết lại câu bằng đảo ngữ "Seldom": "Chúng ta hiếm khi thấy một đợt ra mắt hồi phục nhanh thế này."',
          sampleAnswerEn: 'Seldom have we seen a product launch recover this fast.',
          sampleAnswerVi: 'Hiếm khi chúng ta chứng kiến một đợt ra mắt sản phẩm hồi phục nhanh đến thế.',
          targetSeconds: 8,
        },
        {
          id: 'w357-sd2',
          promptEn: 'Reframe using "Under no circumstances": "Staff must never share client API keys."',
          promptVi: 'Chuyển sang đảo ngữ "Under no circumstances": "Nhân viên tuyệt đối không được chia sẻ khóa API khách hàng."',
          sampleAnswerEn: 'Under no circumstances must staff share client API keys.',
          sampleAnswerVi: 'Trong bất kỳ hoàn cảnh nào nhân viên cũng tuyệt đối không được chia sẻ khóa API của khách hàng.',
          targetSeconds: 8,
        },
        {
          id: 'w357-sd3',
          promptEn: 'Reframe using "So compelling": "Her pitch was so compelling that the skeptics backed it."',
          promptVi: 'Đảo ngữ với "So compelling": "Bài thuyết trình của cô ấy thuyết phục đến mức những người hoài nghi đã ủng hộ."',
          sampleAnswerEn: 'So compelling was her pitch that even the skeptics backed it.',
          sampleAnswerVi: 'Bài thuyết trình của cô ấy thuyết phục đến nỗi ngay cả những người hoài nghi cũng ủng hộ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week357-executive-crisis-briefing-roleplay',
      title: {
        vi: 'Nhập vai: Họp khẩn báo cáo sự cố với Chủ tịch Hội đồng',
        en: 'Role-Play: Executive Crisis Briefing with the Board Chair',
      },
      subtitle: {
        vi: 'accountability, transparency, remediation, resolve',
        en: '6-turn high-stakes briefing using C1 inversion naturally',
      },
      goal: {
        vi: 'Vận dụng linh hoạt các mẫu đảo ngữ Tuần 357 ("Seldom", "Little did", "Under no circumstances", "Only after") trong đối thoại điều hành chuyên nghiệp.',
        en: 'Weave Week 357 inversions naturally into a calm, authoritative crisis briefing.',
      },
      intro: {
        vi: 'Chủ tịch Hội đồng Marcus vừa triệu tập cuộc họp khẩn sau một sự cố gián đoạn hệ thống thanh toán. Hãy báo cáo rõ ràng, giữ vững lập trường nguyên tắc và thể hiện bản lĩnh lãnh đạo chuẩn C1.',
        en: 'Board Chair Marcus has called an emergency briefing following a payment outage. Report clearly, set non-negotiable standards, and demonstrate C1 executive poise.',
      },
      vocab: [
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình',
          example: 'Seldom has clear accountability mattered more to rebuilding partner trust.',
          exampleVi: 'Hiếm khi trách nhiệm giải trình rõ ràng lại quan trọng đến vậy trong việc khôi phục niềm tin đối tác.',
        },
        {
          en: 'transparency',
          ipa: '/trænsˈpær.ən.si/',
          vi: 'tính minh bạch',
          example: 'Only through full transparency can we prevent rumors from escalating.',
          exampleVi: 'Chỉ thông qua sự minh bạch hoàn toàn chúng ta mới ngăn được tin đồn leo thang.',
        },
        {
          en: 'remediation',
          ipa: '/rɪˌmiː.diˈeɪ.ʃən/',
          vi: 'biện pháp khắc phục, sửa chữa sự cố',
          example: 'No sooner had the patch passed testing than remediation rolled out globally.',
          exampleVi: 'Bản vá vừa vượt qua kiểm thử thì quá trình khắc phục lập tức được triển khai toàn cầu.',
        },
        {
          en: 'resolve',
          ipa: '/rɪˈzɑːlv/',
          vi: 'quyết tâm sắt đá (danh từ); giải quyết dứt điểm (động từ)',
          example: 'Such was the team’s resolve that full service resumed before dawn.',
          exampleVi: 'Quyết tâm của đội ngũ lớn đến nỗi toàn bộ dịch vụ đã hoạt động lại trước bình minh.',
        },
      ],
      patterns: [
        {
          en: 'Under no circumstances will we sacrifice [transparency]; only through disciplined [remediation] can we uphold [accountability].',
          vi: 'Trong mọi hoàn cảnh chúng ta sẽ không hy sinh [tính minh bạch]; chỉ qua [khắc phục] bài bản ta mới giữ vững [trách nhiệm giải trình].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/ · remediation /rɪˌmiː.diˈeɪ.ʃən/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i · rɪˌmiː.diˈeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm BIL trong "accountability" và âm A trong "remediation".',
            en: 'Stress BIL in "accountability" and A in "remediation".',
          },
          example: 'accountability · transparency · remediation',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Walk me through last night’s outage—how did a routine update stall our checkout flow?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Little did our release engineers suspect that a partner certificate had expired twelve minutes earlier.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Were any customer card details exposed during the downtime?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'At no time was payment data compromised; under no circumstances do we bypass encryption safeguards.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Good. What turned the recovery around so quickly?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Only after running our automated rollback did service stabilize, and full remediation with transparency is already underway.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Chủ tịch Marcus và tự ghi âm bản tóm tắt 45 giây có ít nhất 2 câu đảo ngữ.',
          en: 'Complete all 6 turns with Chair Marcus and record a 45-second executive summary featuring at least two inversions.',
        },
      ],
      voicePromptEn: 'Seldom have we faced a tougher test, yet only through transparency and accountability did we restore trust.',
      voicePromptVi: 'Hiếm khi chúng tôi đối mặt phép thử cam go hơn thế, nhưng chỉ qua sự minh bạch và trách nhiệm giải trình chúng tôi mới khôi phục được niềm tin.',
      nextDayTeaser: {
        vi: 'Tuần 358: Câu điều kiện đảo ngữ trang trọng — Were it not for, Should you, Had it not been!',
        en: 'Week 358: Formal & Inverted Conditionals — Were it not for, Should you, Had it not been!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp khẩn với Chủ tịch Marcus sau sự cố gián đoạn hệ thống thanh toán.',
          en: 'Emergency post-outage briefing with Board Chair Marcus.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Giám đốc Vận hành (COO)',
        lines: [
          {
            speaker: 'partner',
            en: 'Walk me through last night’s outage—how did a routine update stall our checkout flow?',
            vi: 'Hãy trình bày nhanh sự cố tối qua—làm sao một bản cập nhật thường lệ lại làm treo luồng thanh toán?',
          },
          {
            speaker: 'learner',
            en: 'Little did our engineers anticipate that a third-party certificate had expired minutes before deployment.',
            vi: 'Các kỹ sư của chúng ta ít ngờ rằng chứng chỉ của bên thứ ba đã hết hạn chỉ vài phút trước lúc triển khai.',
            hint: {
              vi: 'Dùng đảo ngữ "Little did..." để nêu yếu tố bất ngờ.',
              en: 'Use "Little did..." inversion to explain the unexpected trigger.',
            },
          },
          {
            speaker: 'partner',
            en: 'That is concerning. Were any sensitive user records exposed or altered?',
            vi: 'Đáng lo ngại đấy. Có dữ liệu nhạy cảm nào của người dùng bị lộ hay thay đổi không?',
          },
          {
            speaker: 'learner',
            en: 'At no time was user data compromised; under no circumstances do we disable core encryption checks.',
            vi: 'Chưa một lúc nào dữ liệu người dùng bị tổn hại; trong mọi hoàn cảnh chúng ta không bao giờ tắt kiểm tra mã hóa cốt lõi.',
            hint: {
              vi: 'Kết hợp "At no time..." và "Under no circumstances...".',
              en: 'Combine "At no time..." and "Under no circumstances...".',
            },
          },
          {
            speaker: 'partner',
            en: 'Glad to hear it. How confident are you in our remediation timeline before markets open?',
            vi: 'Nghe vậy tôi yên tâm hơn. Bạn tự tin mức nào về tiến độ khắc phục trước giờ thị trường mở cửa?',
          },
          {
            speaker: 'learner',
            en: 'No sooner had we verified the rollback than full remediation began, and seldom have I seen such resolve and accountability from the team.',
            vi: 'Chúng ta vừa xác minh xong bước hoàn nguyên thì quá trình khắc phục toàn diện đã chạy, và hiếm khi tôi thấy đội ngũ quyết tâm và có trách nhiệm giải trình cao đến vậy.',
            hint: {
              vi: 'Dùng "No sooner... than" và "seldom have I seen..." cùng từ "remediation", "resolve", "accountability".',
              en: 'Use "No sooner... than" and "seldom have I seen..." with "remediation", "resolve", and "accountability".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_358 = buildWeekLessons({
  weekNumber: 358,
  level: 'Level B2→C1',
  weekTitleVi: 'Câu điều kiện nâng cao: Were it not for / Should you / Had it not been',
  weekTitleEn: 'Inverted & Formal Conditionals (C1)',
  days: [
    {
      dayNumber: 1,
      slug: 'should-you-need-formal-first-conditional',
      title: {
        vi: 'Điều kiện loại 1 trang trọng với Should + S + V',
        en: 'Formal Contingency Conditionals: Should You Need...',
      },
      subtitle: {
        vi: 'Should you require..., Should any delay arise..., Should the board approve...',
        en: 'Replace plain "if" clauses in emails, contracts, and briefings',
      },
      goal: {
        vi: 'Dùng "Should + chủ ngữ + động từ nguyên mẫu" để diễn đạt tình huống dự phòng lịch sự, trang trọng trong email và hợp đồng.',
        en: 'Use "Should + subject + base verb" to frame polite contingencies in professional emails, proposals, and speeches.',
      },
      intro: {
        vi: 'Thay vì viết "If you need further assistance..." vốn khá phổ thông, người dùng tiếng Anh C1 viết "Should you require further clarification..." Nhẹ nhàng, trang trọng và chuẩn mực quốc tế!',
        en: 'Instead of everyday "If you need...", C1 professionals frame contingencies with "Should you require..." It sounds polished, diplomatic, and natural in formal communication.',
      },
      vocab: [
        {
          en: 'contingency',
          ipa: '/kənˈtɪn.dʒən.si/',
          vi: 'tình huống dự phòng, phương án ứng phó bất trắc',
          example: 'Should supply costs spike, our contingency budget will absorb the initial variance.',
          exampleVi: 'Nếu chi phí nguồn cung tăng vọt, ngân sách dự phòng của chúng ta sẽ gánh phần chênh lệch ban đầu.',
        },
        {
          en: 'arise',
          ipa: '/əˈraɪz/',
          vi: 'nảy sinh, phát sinh (vấn đề, cơ hội)',
          example: 'Should any technical discrepancies arise during testing, notify the lead architect immediately.',
          exampleVi: 'Nếu có bất kỳ sai lệch kỹ thuật nào phát sinh trong lúc kiểm thử, hãy báo ngay cho kiến trúc sư trưởng.',
        },
        {
          en: 'clarification',
          ipa: '/ˌkler.ə.fəˈkeɪ.ʃən/',
          vi: 'sự làm rõ, giải thích thêm cho minh bạch',
          example: 'Should you require further clarification on the terms, our legal counsel stands ready to assist.',
          exampleVi: 'Nếu quý vị cần làm rõ thêm về các điều khoản, bộ phận pháp chế của chúng tôi luôn sẵn sàng hỗ trợ.',
        },
        {
          en: 'expedite',
          ipa: '/ˈek.spə.daɪt/',
          vi: 'đẩy nhanh tiến độ, xúc tiến gấp',
          example: 'Should the client sign by Friday, we can expedite onboarding ahead of schedule.',
          exampleVi: 'Nếu khách hàng ký trước thứ Sáu, chúng ta có thể đẩy nhanh quá trình bàn giao sớm hơn kế hoạch.',
        },
      ],
      patterns: [
        {
          en: 'Should [any unexpected issues] [arise], please contact us so we can [expedite] a resolution.',
          vi: 'Nếu [có bất kỳ vấn đề ngoài dự kiến nào] [phát sinh], vui lòng liên hệ để chúng tôi [đẩy nhanh] hướng xử lý.',
          note: {
            vi: 'Động từ sau chủ ngữ luôn ở dạng nguyên mẫu không "to" ("arise", "require", "approve"), không chia số ít.',
            en: 'Always keep the main verb in its bare infinitive form ("arise", "require") regardless of singular subjects.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/ · expedite /ˈek.spə.daɪt/',
          ipa: '/kənˈtɪn.dʒən.si · ˈek.spə.daɪt/',
          tip: {
            vi: 'Nhấn âm 2 TIN trong "contingency" và âm 1 EK trong "expedite" (EK-spuh-dite).',
            en: 'Stress TIN in "contingency" and EK in "expedite" (EK-spuh-dite).',
          },
          example: 'Should you · contingency · expedite',
        },
      ],
      audioLines: [
        'Should you require additional documentation, please reply directly to this thread.',
        'Should unexpected weather delay port clearance, our contingency route activates automatically.',
        'Should the steering committee approve the budget today, we can expedite hiring next week.',
        'Notice that "Should" replaces "If" while the main verb stays cleanly in base form.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết/nói lại câu "If you need clarification, call me" theo mẫu đảo ngữ "Should you...".',
          en: 'Listen to the 4 lines and upgrade "If you need clarification, call me" using "Should you...".',
        },
      ],
      voicePromptEn: 'Should any unforeseen issues arise, please request clarification early so we can expedite our contingency plan.',
      voicePromptVi: 'Nếu có bất kỳ vấn đề nào phát sinh, vui lòng yêu cầu làm rõ sớm để chúng tôi kịp đẩy nhanh phương án dự phòng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Giả định hiện tại & tương lai với "Were it not for..." + bài kiểm tra nghe!',
        en: 'Day 2: Present & future hypothetical inversion with "Were it not for..." plus listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'were-it-not-for-present-hypothetical',
      title: {
        vi: 'Điều kiện loại 2 đảo ngữ: Were it not for & Were we to...',
        en: 'Hypothetical Inversion: Were It Not For & Were We To',
      },
      subtitle: {
        vi: 'Were it not for + noun, Were the team to + verb...',
        en: 'Express gratitude, risk, and strategic hypotheticals with C1 polish',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng "Were it not for..." và "Were + S + to V" để bàn về giả định hiện tại và tương lai một cách trang trọng.',
        en: 'Comprehend and use "Were it not for..." and "Were + subject + to-infinitive" for formal present and future hypotheticals.',
      },
      intro: {
        vi: 'Khi muốn nói "Nếu không có sự hỗ trợ của anh ấy thì dự án đã lâm nguy" hoặc "Nếu chúng ta mở rộng sang châu Âu năm nay...", người nói C1 bỏ "If" và dùng "Were it not for..." hoặc "Were we to...". Hôm nay bạn luyện nghe và làm quiz 3 câu.',
        en: 'To say "If it weren’t for..." or "If we were to expand..." at a C1 standard, drop "if" and front "Were". Today you train listening precision on hypothetical framing and complete a 3-item quiz.',
      },
      vocab: [
        {
          en: 'intervention',
          ipa: '/ˌɪn.t̬ɚˈven.ʃən/',
          vi: 'sự can thiệp kịp thời',
          example: 'Were it not for your timely intervention, the client relationship would be in trouble.',
          exampleVi: 'Nếu không có sự can thiệp kịp thời của bạn, mối quan hệ với khách hàng hẳn đang gặp rắc rối.',
        },
        {
          en: 'jeopardize',
          ipa: '/ˈdʒep.ɚ.daɪz/',
          vi: 'làm tổn hại, đe dọa sự an toàn hoặc thành công',
          example: 'Were we to rush the compliance review, we could jeopardize the entire license.',
          exampleVi: 'Nếu chúng ta làm vội khâu rà soát tuân thủ, ta có thể đặt toàn bộ giấy phép vào thế nguy hiểm.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi, có thể tồn tại và vận hành hiệu quả',
          example: 'Were it not for municipal subsidies, rural broadband would scarcely be commercially viable.',
          exampleVi: 'Nếu không nhờ trợ cấp địa phương, băng thông rộng nông thôn khó mà khả thi về mặt thương mại.',
        },
        {
          en: 'prohibitive',
          ipa: '/prəˈhɪb.ə.t̬ɪv/',
          vi: 'quá cao đến mức ngăn cản (chi phí, rào cản)',
          example: 'Were the firm to build its own data center now, startup costs would be prohibitive.',
          exampleVi: 'Nếu công ty tự xây trung tâm dữ liệu lúc này, chi phí khởi đầu sẽ cao đến mức bất khả thi.',
        },
      ],
      patterns: [
        {
          en: 'Were it not for [your timely intervention], our [viable] partnership would now be [jeopardized].',
          vi: 'Nếu không có [sự can thiệp kịp thời của bạn], quan hệ đối tác [khả thi] của chúng ta hẳn đang bị [đe dọa].',
        },
        {
          en: 'Were we to [delay further], compliance costs would become [prohibitive].',
          vi: 'Nếu chúng ta [trì hoãn thêm], chi phí tuân thủ sẽ trở nên [quá cao khó gánh nổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'jeopardize /ˈdʒep.ɚ.daɪz/ · prohibitive /prəˈhɪb.ə.t̬ɪv/',
          ipa: '/ˈdʒep.ɚ.daɪz · prəˈhɪb.ə.t̬ɪv/',
          tip: {
            vi: 'Đọc "jeopardize" bắt đầu bằng âm /dʒ/ (JEP-er-dize, không đọc "eo") và nhấn âm HIB trong "prohibitive".',
            en: 'Start "jeopardize" with /dʒ/ (JEP-er-dize) and stress HIB in "prohibitive".',
          },
          example: 'jeopardize · viable · prohibitive',
        },
      ],
      audioLines: [
        'In strategy debates, "Were we to..." sounds far more analytical than a casual "If we did..."',
        'For example: Were we to relocate manufacturing now, upfront capital costs would be prohibitive.',
        'Similarly, "Were it not for..." highlights a crucial factor holding a system together today.',
        'Were it not for emergency grid storage, peak summer demand would jeopardize regional stability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài giảng ngắn, hoàn thành 3 câu trắc nghiệm và ghi âm 1 câu cảm ơn dùng "Were it not for...".',
          en: 'Listen to the mini-lecture, complete the 3-item quiz, and record one appreciation sentence using "Were it not for...".',
        },
      ],
      voicePromptEn: 'Were it not for your timely intervention, prohibitive delays would jeopardize a viable launch.',
      voicePromptVi: 'Nếu không có sự can thiệp kịp thời của bạn, những trì hoãn tốn kém sẽ đe dọa kế hoạch ra mắt khả thi này.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đảo ngữ quá khứ không có thật — "Had we known..." & "Had it not been for..."!',
        en: 'Day 3: Past counterfactual inversion — "Had we known..." and "Had it not been for..."!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ từng câu phân tích chiến lược và chọn đáp án đúng.',
          en: 'Listen carefully to each strategic statement and choose the best answer.',
        },
        items: [
          {
            id: 'w358-d2-q1',
            audioText: 'Were we to relocate manufacturing now, upfront capital costs would be prohibitive.',
            question: {
              vi: 'Tại sao việc chuyển cơ sở sản xuất ngay lúc này không khả thi?',
              en: 'Why is relocating manufacturing right now unattractive?',
            },
            options: [
              'The local workforce lacks basic training',
              'Initial capital expenses would be too high to justify',
              'Shipping routes are permanently closed',
              'Demand for the product has vanished',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Upfront capital costs would be prohibitive" nghĩa là chi phí vốn ban đầu quá cao đến mức cản trở thực hiện.',
              en: '"Prohibitive" means the upfront capital costs are high enough to prevent taking action.',
            },
          },
          {
            id: 'w358-d2-q2',
            audioText: 'Were it not for emergency grid storage, peak summer demand would jeopardize regional stability.',
            question: {
              vi: 'Điều gì đang giúp mạng lưới điện khu vực ổn định vào mùa hè?',
              en: 'What currently protects regional grid stability during summer peaks?',
            },
            options: [
              'Mandatory factory shutdowns in July',
              'Emergency grid storage capacity',
              'Lower consumer electricity usage',
              'Imported coal from neighboring states',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Were it not for emergency grid storage..." khẳng định chính hệ thống lưu trữ dự phòng đang giữ sự ổn định.',
              en: '"Were it not for..." identifies emergency grid storage as the factor preventing instability.',
            },
          },
          {
            id: 'w358-d2-q3',
            audioText: 'In strategy debates, "Were we to..." sounds far more analytical than a casual "If we did..."',
            question: {
              vi: 'Theo người nói, "Were we to..." mang lại sắc thái gì trong tranh luận chiến lược?',
              en: 'According to the speaker, what tone does "Were we to..." convey in strategy debates?',
            },
            options: [
              'More analytical and formal than casual phrasing',
              'More emotional and urgent than an apology',
              'More uncertain and hesitant in negotiations',
              'Strictly limited to historical storytelling',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Người nói nhấn mạnh cấu trúc này tạo sắc thái phân tích và trang trọng hơn hẳn cách nói thông thường.',
              en: 'The speaker notes it sounds noticeably more analytical than casual "If we did..."',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'had-it-not-been-for-past-counterfactual',
      title: {
        vi: 'Điều kiện loại 3 đảo ngữ: Had we known & Had it not been for',
        en: 'Past Counterfactual Inversion: Had We Known...',
      },
      subtitle: {
        vi: 'Had it not been for..., Had they intervened earlier...',
        en: 'Analyze past outcomes and near-misses cleanly in post-mortems',
      },
      goal: {
        vi: 'Phân tích nguyên nhân và bài học quá khứ bằng "Had + S + V3" và "Had it not been for + danh từ" thay cho câu điều kiện loại 3 dài dòng.',
        en: 'Evaluate past outcomes and near-misses cleanly using "Had + subject + past participle" and "Had it not been for...".',
      },
      intro: {
        vi: 'Trong báo cáo hậu kiểm (post-mortem) hoặc bình luận lịch sử, câu "If we had not received that warning..." trở nên gọn ghẽ và sắc bén hơn hẳn khi đảo thành "Had it not been for that warning..." hoặc "Had we acted sooner..."',
        en: 'In post-mortems and historical analysis, "If we had known..." becomes sharper when inverted to "Had we known..." or "Had it not been for..."',
      },
      vocab: [
        {
          en: 'counterfactual',
          ipa: '/ˌkaʊn.t̬ɚˈfæk.tʃu.əl/',
          vi: 'phản thực tế (giả định điều đã không xảy ra trong quá khứ)',
          example: 'Counterfactual thinking helps leaders assess what would have happened under different choices.',
          exampleVi: 'Tư duy phản thực tế giúp lãnh đạo đánh giá chuyện gì đã xảy ra nếu chọn phương án khác.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm nhẹ, làm dịu bớt mức độ thiệt hại',
          example: 'Had we diversified suppliers in Q1, we would have mitigated much of the tariff shock.',
          exampleVi: 'Giá như ta đa dạng hóa nhà cung cấp từ Q1, ta đã giảm nhẹ được phần lớn cú sốc thuế quan.',
        },
        {
          en: 'avert',
          ipa: '/əˈvɜːrt/',
          vi: 'ngăn chặn kịp thời (thảm họa, khủng hoảng)',
          example: 'Had it not been for the whistleblower’s memo, the regulator could never have averted the collapse.',
          exampleVi: 'Nếu không nhờ bản ghi nhớ của người tố giác, cơ quan quản lý đã không thể ngăn chặn cú sụp đổ.',
        },
        {
          en: 'catastrophic',
          ipa: '/ˌkæt̬.əˈstrɑː.fɪk/',
          vi: 'thảm khốc, gây thiệt hại nặng nề',
          example: 'Had backup generators failed, the hospital outage would have been catastrophic.',
          exampleVi: 'Giá như máy phát dự phòng bị hỏng, sự cố mất điện tại bệnh viện hẳn đã thảm khốc.',
        },
      ],
      patterns: [
        {
          en: 'Had it not been for [rapid diagnostics], we could not have [averted] a [catastrophic] failure.',
          vi: 'Nếu không nhờ [chẩn đoán nhanh], chúng ta đã không thể [ngăn chặn] một thất bại [thảm khốc].',
        },
        {
          en: 'Had [the board acted] earlier, [quarterly losses] would have been substantially [mitigated].',
          vi: 'Giá như [hội đồng hành động] sớm hơn, [khoản lỗ quý] hẳn đã được [giảm nhẹ] đáng kể.',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/ · catastrophic /ˌkæt̬.əˈstrɑː.fɪk/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt · ˌkæt̬.əˈstrɑː.fɪk/',
          tip: {
            vi: 'Nhấn âm 1 MIT trong "mitigate" và âm 3 STROPH trong "catastrophic".',
            en: 'Stress MIT in "mitigate" and STROPH in "catastrophic".',
          },
          example: 'mitigate · avert · catastrophic',
        },
      ],
      audioLines: [
        'Had the engineering team ignored early latency spikes, Friday’s outage would have lasted hours.',
        'Had it not been for automated failovers, we could never have averted a catastrophic shutdown.',
        'Even small counterfactual reviews teach us which safeguards genuinely mitigated risk.',
        'Remember: in negative third-conditional inversions, place "not" after the subject, never contracted as "Hadn’t".',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu (đặc biệt lưu ý không viết tắt "Hadn’t" ở đầu câu đảo ngữ) rồi kể 1 tình huống suýt gặp sự cố dùng "Had it not been for...".',
          en: 'Listen to the 4 lines (noting never to front "Hadn’t") and describe a past near-miss using "Had it not been for...".',
        },
      ],
      voicePromptEn: 'Had it not been for early monitoring, we could never have averted a catastrophic failure or mitigated the losses.',
      voicePromptVi: 'Nếu không có hệ thống giám sát sớm, chúng tôi đã không thể ngăn chặn thất bại thảm khốc hay giảm nhẹ thiệt hại.',
      nextDayTeaser: {
        vi: 'Ngày 4: Điều kiện hàm ẩn súc tích với "But for", "Otherwise" & "Provided that"!',
        en: 'Day 4: Compact implied conditionals with "But for", "Otherwise", and "Provided that"!',
      },
    },
    {
      dayNumber: 4,
      slug: 'but-for-otherwise-implied-conditionals',
      title: {
        vi: 'Điều kiện hàm ẩn súc tích: But for, Otherwise & Provided that',
        en: 'Compact & Implied Conditionals: But For & Otherwise',
      },
      subtitle: {
        vi: 'But for + noun phrase, ...; otherwise, ...; Provided that...',
        en: 'Express nuanced conditions without repetitive "if" structures',
      },
      goal: {
        vi: 'Thay thế mệnh đề "if" dài dòng bằng các cụm điều kiện gọn và đa sắc thái như "But for", "Otherwise" và "Provided that".',
        en: 'Condense wordy "if" clauses into crisp C1 alternatives such as "But for", "Otherwise", and "Provided that".',
      },
      intro: {
        vi: 'Trong tiếng Anh C1, không phải câu điều kiện nào cũng cần mệnh đề "If" hoặc đảo ngữ dài. Đôi khi chỉ hai từ "But for..." (tương đương "Were it not for / Had it not been for") hoặc "Otherwise" đã đủ truyền tải toàn bộ logic giả định cực kỳ thanh thoát.',
        en: 'At C1 level, not every conditional needs a full clause. Concise markers like "But for..." and "Otherwise" pack full counterfactual logic into a fraction of the words.',
      },
      vocab: [
        {
          en: 'indispensable',
          ipa: '/ˌɪn.dɪˈspen.sə.bəl/',
          vi: 'không thể thiếu, thiết yếu tuyệt đối',
          example: 'But for her indispensable diplomacy, the cross-border talks would have collapsed.',
          exampleVi: 'Nếu không có tài ngoại giao không thể thiếu của cô ấy, cuộc đàm phán xuyên biên giới hẳn đã đổ vỡ.',
        },
        {
          en: 'leverage',
          ipa: '/ˈlev.ɚ.ɪdʒ/',
          vi: 'đòn bẩy, vị thế mặc cả; tận dụng tối đa',
          example: 'We must secure written terms now; otherwise, we surrender all leverage next quarter.',
          exampleVi: 'Ta phải chốt điều khoản bằng văn bản ngay; nếu không, ta sẽ mất toàn bộ lợi thế mặc cả vào quý tới.',
        },
        {
          en: 'falter',
          ipa: '/ˈfɔːl.tɚ/',
          vi: 'chững lại, lung lay, suy yếu',
          example: 'But for sustained public trust, consumer confidence would quickly falter.',
          exampleVi: 'Nếu không có niềm tin công chúng bền vững, sức mua tiêu dùng sẽ nhanh chóng chững lại.',
        },
        {
          en: 'safeguard',
          ipa: '/ˈseɪf.ɡɑːrd/',
          vi: 'biện pháp bảo vệ, chốt chặn an toàn',
          example: 'Provided that strict privacy safeguards remain intact, automated screening is acceptable.',
          exampleVi: 'Miễn là các chốt chặn bảo mật nghiêm ngặt còn nguyên vẹn, việc sàng lọc tự động có thể chấp nhận được.',
        },
      ],
      patterns: [
        {
          en: 'But for [this indispensable safeguard], operations would [falter] under sudden load.',
          vi: 'Nếu không có [chốt chặn thiết yếu này], vận hành sẽ [chững lại] khi tải tăng đột biến.',
        },
        {
          en: 'Provided that [both parties maintain transparency], we retain [leverage]; otherwise, talks stall.',
          vi: 'Miễn là [hai bên giữ minh bạch], ta vẫn giữ [đòn bẩy]; bằng không, đàm phán sẽ bế tắc.',
        },
      ],
      pronunciation: [
        {
          sound: 'indispensable /ˌɪn.dɪˈspen.sə.bəl/ · leverage /ˈlev.ɚ.ɪdʒ/',
          ipa: '/ˌɪn.dɪˈspen.sə.bəl · ˈlev.ɚ.ɪdʒ/',
          tip: {
            vi: 'Nhấn âm SPEN trong "indispensable" và âm LEV trong "leverage" (giọng Mỹ phổ biến đọc LEV-er-ij).',
            en: 'Stress SPEN in "indispensable" and LEV in "leverage" (US: LEV-er-ij).',
          },
          example: 'But for · indispensable · leverage',
        },
      ],
      audioLines: [
        'But for a last-minute bridge loan, the regional carrier could not have survived the winter.',
        'We need to diversify revenue streams this year; otherwise, a single client shift leaves us exposed.',
        'Provided that independent safeguards stay enforceable, the committee endorses the pilot.',
        'Concise markers like "but for" and "otherwise" keep complex conditional logic effortless to follow.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và rút gọn câu "If it had not been for your help, I would have failed" bằng "But for...".',
          en: 'Listen to the 4 lines and compress "If it hadn’t been for your support..." using "But for...".',
        },
      ],
      voicePromptEn: 'But for indispensable safeguards, confidence would falter; otherwise, we risk losing all strategic leverage.',
      voicePromptVi: 'Nếu không có các chốt chặn thiết yếu, niềm tin sẽ lung lay; bằng không, ta có nguy cơ mất toàn bộ lợi thế chiến lược.',
      nextDayTeaser: {
        vi: 'Ngày 5: Điều kiện hỗn hợp đảo ngữ — nối quá khứ với thực tại hiện nay!',
        en: 'Day 5: Mixed inverted conditionals — linking past decisions to present reality!',
      },
    },
    {
      dayNumber: 5,
      slug: 'mixed-inverted-conditionals-nuance',
      title: {
        vi: 'Điều kiện hỗn hợp đảo ngữ: Quá khứ tác động hiện tại',
        en: 'Mixed Inverted Conditionals: Past Choices, Present Impact',
      },
      subtitle: {
        vi: 'Had we invested earlier, we would now..., Were the market..., we would have...',
        en: 'Connect historical decisions to today’s strategic position',
      },
      goal: {
        vi: 'Kết hợp khéo léo hai khung thời gian trong một câu điều kiện đảo ngữ C1 (quá khứ → hiện tại và đặc tính hiện tại → quyết định quá khứ).',
        en: 'Blend two timeframes seamlessly in mixed inverted conditionals linking past actions to present outcomes and vice versa.',
      },
      intro: {
        vi: 'Thực tế kinh doanh và đời sống hiếm khi tách bạch hoàn toàn quá khứ với hiện tại: "Giá như năm ngoái ta hiện đại hóa hạ tầng (quá khứ), thì hôm nay ta đã không chật vật (hiện tại)." Ngày 5 giúp bạn làm chủ câu điều kiện hỗn hợp dạng đảo ngữ cực kỳ tự nhiên.',
        en: 'Real-world analysis often bridges timelines: "Had we modernized earlier, we would now be leading." Day 5 sharpens your control over mixed inverted conditionals across past and present.',
      },
      vocab: [
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển, đường hướng đi lên/xuống',
          example: 'Had we pivoted two years ago, our revenue trajectory would look radically stronger today.',
          exampleVi: 'Giá như ta xoay trục hai năm trước, quỹ đạo doanh thu hôm nay hẳn đã mạnh hơn hẳn.',
        },
        {
          en: 'forfeit',
          ipa: '/ˈfɔːr.fɪt/',
          vi: 'đánh mất, bị tước mất (quyền lợi, cơ hội) do sai lầm',
          example: 'Were the leadership less risk-averse, they would not have forfeited early market share.',
          exampleVi: 'Nếu ban lãnh đạo ít ngại rủi ro hơn, họ đã không đánh mất thị phần ban đầu.',
        },
        {
          en: 'resilient',
          ipa: '/rɪˈzɪl.jənt/',
          vi: 'bền bỉ, kiên cường, phục hồi nhanh trước biến cố',
          example: 'Had we built redundant hubs back in 2022, our network would be far more resilient now.',
          exampleVi: 'Giá như ta xây các trạm dự phòng từ 2022, mạng lưới bây giờ hẳn đã bền bỉ hơn nhiều.',
        },
        {
          en: 'shortsighted',
          ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/',
          vi: 'thiển cận, chỉ nhìn lợi ích ngắn hạn',
          example: 'Had management avoided shortsighted budget cuts, R&D would still be thriving today.',
          exampleVi: 'Giá như ban quản trị tránh cắt giảm ngân sách thiển cận, mảng R&D hôm nay vẫn đang phát triển mạnh.',
        },
      ],
      patterns: [
        {
          en: 'Had we avoided [shortsighted cuts] then, our [trajectory] would be far more [resilient] today.',
          vi: 'Giá như hồi đó ta tránh [cắt giảm thiển cận], [quỹ đạo] hôm nay hẳn đã [bền bỉ] hơn nhiều.',
        },
        {
          en: 'Were the organization [more agile], it would never have [forfeited] that lead last year.',
          vi: 'Nếu tổ chức [linh hoạt hơn], năm ngoái họ đã không bao giờ [đánh mất] lợi thế dẫn đầu đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · resilient /rɪˈzɪl.jənt/',
          ipa: '/trəˈdʒek.tɚ.i · rɪˈzɪl.jənt/',
          tip: {
            vi: 'Nhấn âm 2 JEC trong "trajectory" và âm 2 ZIL trong "resilient"; nối mượt "would be" và "would have" (/wʊdəv/).',
            en: 'Stress JEC in "trajectory" and ZIL in "resilient"; keep "would now be" and "would have" crisp and rhythmic.',
          },
          example: 'trajectory · forfeit · resilient',
        },
      ],
      audioLines: [
        'Had the city invested in rail maintenance a decade ago, commuters would enjoy reliable service today.',
        'Were our onboarding process simpler, we would not have forfeited so many qualified applicants last spring.',
        'Shortsighted cost cutting often looks painless at first, yet leaves teams less resilient years later.',
        'Paying attention to time markers like "now" or "today" signals immediately when a mixed conditional fits.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự nói 1 bài học cá nhân nối quá khứ với hiện tại: "Had I started... earlier, I would now..."',
          en: 'Listen to the 4 lines and record one personal reflection linking past to present: "Had I... earlier, I would now..."',
        },
      ],
      voicePromptEn: 'Had we rejected shortsighted cuts earlier, our resilient team would not have forfeited today’s growth trajectory.',
      voicePromptVi: 'Giá như trước đây ta bác bỏ việc cắt giảm thiển cận, đội ngũ bền bỉ của ta đã không đánh mất quỹ đạo tăng trưởng hôm nay.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill chuyển đổi nhanh "If" sang câu điều kiện đảo ngữ trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill transforming standard "If" clauses into formal C1 inversions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week358-inverted-conditionals-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chuyển câu điều kiện sang đảo ngữ C1',
        en: 'Speed Drill: Formal Conditional Transformations',
      },
      subtitle: {
        vi: 'Should... / Were... to / Had it not been for trong 8 giây',
        en: 'Upgrade casual "if" clauses to executive C1 precision on cue',
      },
      goal: {
        vi: 'Bật phản xạ chuyển đổi trôi chảy giữa điều kiện loại 1, 2, 3 thông thường sang dạng đảo ngữ C1 dưới áp lực thời gian 8 giây.',
        en: 'Rapidly convert standard first, second, and third conditionals into inverted C1 forms within 8 seconds.',
      },
      intro: {
        vi: 'Trong đàm phán và họp cấp cao, bạn không có 30 giây để nghĩ ngữ pháp. Bài Speed Drill hôm nay rèn phản xạ bỏ "If" và đảo đúng trợ động từ "Should / Were / Had" ngay tức thì.',
        en: 'In live negotiations, hesitation undermines authority. Today’s Speed Drill trains instant reflexes to drop "if" and front "Should", "Were", or "Had".',
      },
      vocab: [
        {
          en: 'circumvent',
          ipa: '/ˌsɜːr.kəmˈvent/',
          vi: 'lách luật, đi vòng qua rào cản/quy trình',
          example: 'Should contractors attempt to circumvent security checks, access is revoked automatically.',
          exampleVi: 'Nếu nhà thầu tìm cách lách qua bước kiểm tra an ninh, quyền truy cập sẽ bị thu hồi tự động.',
        },
        {
          en: 'ramification',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən/',
          vi: 'hệ quả phức tạp, tác động lan rộng',
          example: 'Had we ignored the privacy ramifications, regulators would have fined us heavily.',
          exampleVi: 'Giá như ta phớt lờ các hệ quả về quyền riêng tư, cơ quan quản lý hẳn đã phạt nặng.',
        },
        {
          en: 'proactive',
          ipa: '/ˌproʊˈæk.tɪv/',
          vi: 'chủ động phòng ngừa từ sớm',
          example: 'Were teams more proactive about risk reviews, fewer emergencies would reach the board.',
          exampleVi: 'Nếu các nhóm chủ động rà soát rủi ro hơn, ít tình huống khẩn cấp sẽ dồn lên hội đồng.',
        },
        {
          en: 'stipulate',
          ipa: '/ˈstɪp.jə.leɪt/',
          vi: 'quy định rõ, nêu điều kiện cụ thể (trong hợp đồng/luật)',
          example: 'Had the agreement stipulated strict penalties, delays would never have dragged on.',
          exampleVi: 'Giá như thỏa thuận quy định rõ chế tài phạt, sự chậm trễ đã không kéo dài.',
        },
      ],
      patterns: [
        {
          en: 'Should anyone [circumvent] what we [stipulate], the legal [ramifications] are immediate.',
          vi: 'Nếu bất kỳ ai [lách qua] điều chúng ta [quy định], [hệ quả pháp lý] sẽ xảy ra ngay lập tức.',
        },
      ],
      pronunciation: [
        {
          sound: 'circumvent /ˌsɜːr.kəmˈvent/ · ramification /ˌræm.ə.fəˈkeɪ.ʃən/',
          ipa: '/ˌsɜːr.kəmˈvent · ˌræm.ə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm 3 VENT trong "circumvent" và âm 4 CAY trong "ramification".',
            en: 'Stress VENT in "circumvent" and CAY in "ramification".',
          },
          example: 'circumvent · ramification · stipulate',
        },
      ],
      audioLines: [
        'Should a partner try to circumvent what our contract stipulates, legal notice issues immediately.',
        'Were management less proactive, minor technical debt could snowball into major ramifications.',
        'Remember the three clean triggers: "Should" for real contingencies, "Were" for hypotheticals, "Had" for past counterfactuals.',
        'Take a breath and upgrade the next three conditional prompts within eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu mà không dùng từ "if" trong câu trả lời.',
          en: 'Complete all 3 Speed Drill items within 8 seconds each without using the word "if".',
        },
      ],
      voicePromptEn: 'Were we not proactive about what contracts stipulate, severe ramifications could arise if teams circumvent rules.',
      voicePromptVi: 'Nếu chúng ta không chủ động về những điều hợp đồng quy định, hệ quả nghiêm trọng có thể phát sinh nếu đội ngũ lách luật.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán gia hạn hợp đồng với Cố vấn Pháp lý Claire!',
        en: 'Day 7: Role-play a high-stakes contract renewal with Legal Counsel Claire!',
      },
      speedDrill: [
        {
          id: 'w358-sd1',
          promptEn: 'Upgrade without "if": "If you notice any billing discrepancies, alert Finance at once."',
          promptVi: 'Bỏ "if" và nâng cấp câu: "Nếu bạn thấy sai lệch hóa đơn, hãy báo Tài chính ngay."',
          sampleAnswerEn: 'Should you notice any billing discrepancies, alert Finance at once.',
          sampleAnswerVi: 'Nếu quý vị phát hiện bất kỳ sai lệch hóa đơn nào, vui lòng báo ngay cho bộ phận Tài chính.',
          targetSeconds: 8,
        },
        {
          id: 'w358-sd2',
          promptEn: 'Upgrade without "if": "If it were not for strict safeguards, client trust would erode."',
          promptVi: 'Dùng "Were it not for": "Nếu không có các chốt chặn nghiêm ngặt, niềm tin khách hàng sẽ xói mòn."',
          sampleAnswerEn: 'Were it not for strict safeguards, client trust would rapidly erode.',
          sampleAnswerVi: 'Nếu không có các chốt chặn nghiêm ngặt, niềm tin khách hàng hẳn sẽ nhanh chóng xói mòn.',
          targetSeconds: 8,
        },
        {
          id: 'w358-sd3',
          promptEn: 'Upgrade without "if": "If they had not intervened early, the merger would have collapsed."',
          promptVi: 'Dùng "Had it not been for": "Nếu họ không can thiệp sớm, thương vụ sáp nhập đã đổ vỡ."',
          sampleAnswerEn: 'Had it not been for their early intervention, the merger would have collapsed.',
          sampleAnswerVi: 'Nếu không có sự can thiệp sớm của họ, thương vụ sáp nhập đã đổ vỡ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week358-contract-renewal-negotiation-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán gia hạn hợp đồng với Cố vấn Pháp lý',
        en: 'Role-Play: High-Stakes Contract Renewal Negotiation',
      },
      subtitle: {
        vi: 'indemnity, breach, mutual, concession',
        en: '6-turn negotiation dialogue with Legal Counsel Claire',
      },
      goal: {
        vi: 'Dùng câu điều kiện đảo ngữ ("Should...", "Were we to...", "Had it not been for...") để thương lượng nhượng bộ có điều kiện một cách lịch thiệp và sắc bén.',
        en: 'Negotiate conditional concessions diplomatically using Week 358 inverted conditionals.',
      },
      intro: {
        vi: 'Bạn đang đàm phán gia hạn hợp đồng phần mềm doanh nghiệp với Claire, Cố vấn Pháp lý của đối tác. Hãy bảo vệ quyền lợi công ty mình bằng những câu điều kiện đảo ngữ chuẩn mực và đầy thiện chí.',
        en: 'You are negotiating an enterprise contract renewal with Claire, opposing Legal Counsel. Protect your company’s exposure while proposing fair terms using polished inverted conditionals.',
      },
      vocab: [
        {
          en: 'indemnity',
          ipa: '/ɪnˈdem.nə.t̬i/',
          vi: 'điều khoản bồi thường, bảo vệ khỏi tổn thất pháp lý',
          example: 'Were we to accept unlimited indemnity, our board would veto the renewal.',
          exampleVi: 'Nếu chúng tôi chấp nhận điều khoản bồi thường không giới hạn, hội đồng sẽ phủ quyết việc gia hạn.',
        },
        {
          en: 'breach',
          ipa: '/briːtʃ/',
          vi: 'sự vi phạm (hợp đồng, bảo mật)',
          example: 'Should a data breach occur on either side, notification within twenty-four hours is mandatory.',
          exampleVi: 'Nếu sự cố rò rỉ dữ liệu xảy ra ở bất kỳ bên nào, việc thông báo trong hai mươi bốn giờ là bắt buộc.',
        },
        {
          en: 'mutual',
          ipa: '/ˈmjuː.tʃu.əl/',
          vi: 'song phương, lẫn nhau, từ hai phía',
          example: 'We can extend the term provided that liability caps remain mutual.',
          exampleVi: 'Chúng tôi có thể kéo dài thời hạn miễn là mức trần trách nhiệm áp dụng song phương.',
        },
        {
          en: 'concession',
          ipa: '/kənˈseʃ.ən/',
          vi: 'sự nhượng bộ (trong đàm phán)',
          example: 'Had it not been for last quarter’s pricing concession, renewal talks might have stalled.',
          exampleVi: 'Nếu không có sự nhượng bộ về giá ở quý trước, cuộc đàm phán gia hạn có lẽ đã đình trệ.',
        },
      ],
      patterns: [
        {
          en: 'Were we to grant [that concession], we would require [mutual] caps on [indemnity] should a [breach] occur.',
          vi: 'Nếu chúng tôi chấp thuận [nhượng bộ đó], chúng tôi sẽ cần mức trần [bồi thường] [song phương] nếu xảy ra [vi phạm].',
        },
      ],
      pronunciation: [
        {
          sound: 'indemnity /ɪnˈdem.nə.t̬i/ · mutual /ˈmjuː.tʃu.əl/',
          ipa: '/ɪnˈdem.nə.t̬i · ˈmjuː.tʃu.əl/',
          tip: {
            vi: 'Nhấn âm DEM trong "indemnity" và đọc "mutual" là MYOO-choo-uhl.',
            en: 'Stress DEM in "indemnity" and pronounce "mutual" smoothly as MYOO-choo-uhl.',
          },
          example: 'indemnity · breach · mutual · concession',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Before we sign the renewal, our side wants unlimited indemnity on third-party software modules.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Were we to sign unlimited indemnity, our risk committee would reject the contract outright.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Understood, though you made a similar exception during last year’s pilot.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Had it not been for that temporary concession, we could not have launched on time, but enterprise scale is different.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Fair enough. What safeguard would satisfy your leadership?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Should any breach occur, a mutual liability cap tied to two years of fees keeps both sides protected.',
        },
      ],
      missionSteps: [
        {
          vi: 'Thực hành 6 lượt đàm phán với Cố vấn Pháp lý Claire và ghi âm lại câu đề xuất phương án trung dung dùng "Should..." và "Were we to...".',
          en: 'Complete all 6 turns with Legal Counsel Claire and record a closing counteroffer using "Should..." and "Were we to...".',
        },
      ],
      voicePromptEn: 'Were we to grant that concession, mutual indemnity caps would still apply should any breach arise.',
      voicePromptVi: 'Nếu chúng tôi chấp thuận nhượng bộ đó, mức trần bồi thường song phương vẫn sẽ áp dụng nếu có bất kỳ vi phạm nào phát sinh.',
      nextDayTeaser: {
        vi: 'Tuần 359: Thức giả định (Subjunctive) trong văn bản chính sách & họp trang trọng!',
        en: 'Week 359: Formal Subjunctive in Policy Documents & Executive Meetings!',
      },
      rolePlay: {
        scenario: {
          vi: 'Đàm phán gia hạn hợp đồng doanh nghiệp với Cố vấn Pháp lý Claire về giới hạn bồi thường.',
          en: 'Enterprise renewal negotiation with opposing Legal Counsel Claire over liability caps.',
        },
        partnerName: 'Claire',
        learnerRole: 'Trưởng bộ phận Đối tác Chiến lược (Head of Partnerships)',
        lines: [
          {
            speaker: 'partner',
            en: 'We are close to signing, yet my team is still requesting unlimited indemnity on security incidents.',
            vi: 'Ta sắp ký rồi, nhưng phía tôi vẫn đề nghị điều khoản bồi thường không giới hạn cho sự cố bảo mật.',
          },
          {
            speaker: 'learner',
            en: 'I appreciate your diligence, Claire, yet were we to accept unlimited indemnity, our board would halt the renewal.',
            vi: 'Tôi trân trọng sự kỹ lưỡng của bạn, Claire, nhưng nếu chúng tôi chấp nhận bồi thường không giới hạn, hội đồng sẽ dừng việc gia hạn ngay.',
            hint: {
              vi: 'Dùng "were we to..." và từ "indemnity" để từ chối lịch thiệp nhưng dứt khoát.',
              en: 'Use "were we to..." and "indemnity" to push back diplomatically.',
            },
          },
          {
            speaker: 'partner',
            en: 'Didn’t your side waive that limit during the initial pilot agreement last spring?',
            vi: 'Chẳng phải phía bạn từng bỏ giới hạn đó trong thỏa thuận thí điểm mùa xuân năm ngoái sao?',
          },
          {
            speaker: 'learner',
            en: 'Had it not been for a short-term concession to hit your launch date, we would never have waived it; multi-year scale changes the risk.',
            vi: 'Nếu không phải nhượng bộ ngắn hạn để kịp ngày ra mắt của bên bạn thì chúng tôi đã không bỏ giới hạn đó; quy mô nhiều năm thay đổi hẳn mức rủi ro.',
            hint: {
              vi: 'Dùng "Had it not been for..." và "concession" để giải thích bối cảnh quá khứ.',
              en: 'Use "Had it not been for..." and "concession" to frame the past context.',
            },
          },
          {
            speaker: 'partner',
            en: 'That makes sense. What middle ground can we write into Section 9 today?',
            vi: 'Hợp lý đấy. Ta có thể đưa phương án trung dung nào vào Mục 9 hôm nay?',
          },
          {
            speaker: 'learner',
            en: 'Should a breach occur, we propose a mutual liability cap at double annual fees—otherwise, neither side gets predictable risk.',
            vi: 'Nếu xảy ra vi phạm, chúng tôi đề xuất mức trần trách nhiệm song phương gấp đôi phí thường niên—bằng không, cả hai bên đều không kiểm soát được rủi ro.',
            hint: {
              vi: 'Dùng "Should a breach occur...", "mutual", và "otherwise".',
              en: 'Use "Should a breach occur...", "mutual", and "otherwise".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_359 = buildWeekLessons({
  weekNumber: 359,
  level: 'Level B2→C1',
  weekTitleVi: 'Thức giả định (Subjunctive) trong văn bản & họp trang trọng',
  weekTitleEn: 'Formal Subjunctive in Meetings & Policy',
  days: [
    {
      dayNumber: 1,
      slug: 'mandative-subjunctive-verbs-of-urgency',
      title: {
        vi: 'Thức giả định (Mandative Subjunctive) sau động từ kiến nghị',
        en: 'Mandative Subjunctive After Verbs of Proposal & Urgency',
      },
      subtitle: {
        vi: 'recommend that he submit, insist that funds be allocated',
        en: 'Use the uninflected base verb for formal motions and directives',
      },
      goal: {
        vi: 'Sử dụng đúng động từ nguyên mẫu không "s/ed" sau các động từ mệnh lệnh, đề xuất như "recommend", "insist", "propose", "mandate".',
        en: 'Apply the bare-infinitive subjunctive accurately after formal verbs like "recommend", "insist", "propose", and "mandate".',
      },
      intro: {
        vi: 'Trong biên bản họp hội đồng hay văn bản pháp lý chuẩn Mỹ và quốc tế, bạn sẽ thường thấy "The committee recommends that the director submit..." (không có "s" ở "submit"!). Đó chính là Thức giả định (Subjunctive) — dấu hiệu nhận diện rõ nét của tiếng Anh hành chính và học thuật C1.',
        en: 'In board minutes and policy memos, "The committee recommends that she submit..." drops the "-s" deliberately. That is the mandative subjunctive—a hallmark of polished C1 governance and academic writing.',
      },
      vocab: [
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'quy định bắt buộc, chỉ thị chính thức; quyền ủy nhiệm',
          example: 'The new charter mandates that every branch publish an annual impact audit.',
          exampleVi: 'Hiến chương mới quy định bắt buộc mỗi chi nhánh phải công bố báo cáo kiểm toán tác động hằng năm.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (ngân sách, nguồn lực, thời gian)',
          example: 'We propose that twenty percent of surplus funds be allocated to staff retraining.',
          exampleVi: 'Chúng tôi đề xuất hai mươi phần trăm ngân quỹ thặng dư được phân bổ cho đào tạo lại nhân sự.',
        },
        {
          en: 'ratify',
          ipa: '/ˈræt̬.ə.faɪ/',
          vi: 'phê chuẩn, thông qua chính thức (hiệp định, nghị quyết)',
          example: 'Delegates insisted that the assembly ratify the treaty before the session adjourned.',
          exampleVi: 'Các đại biểu kiên quyết yêu cầu đại hội phê chuẩn hiệp ước trước khi phiên họp bế mạc.',
        },
        {
          en: 'amend',
          ipa: '/əˈmend/',
          vi: 'sửa đổi, bổ sung (văn bản luật, điều lệ)',
          example: 'Legal counsel recommended that the team amend Section Four prior to signing.',
          exampleVi: 'Bộ phận pháp chế khuyến nghị nhóm sửa đổi Mục Bốn trước khi ký kết.',
        },
      ],
      patterns: [
        {
          en: 'The board [mandates] that every department [submit] and [amend] its forecast before Friday.',
          vi: 'Hội đồng [quy định bắt buộc] mọi phòng ban [nộp] và [sửa đổi] dự báo trước thứ Sáu.',
          note: {
            vi: 'Dù chủ ngữ là số ít ("every department", "she", "it"), động từ ở thức giả định vẫn giữ nguyên mẫu không thêm "-s/-es" và bị động dùng "be + V3".',
            en: 'Even with singular subjects ("every department", "she"), keep the verb in bare form and use "be + past participle" for passive.',
          },
        },
        {
          en: 'We propose that surplus capital [be allocated] once stakeholders [ratify] the charter.',
          vi: 'Chúng tôi đề xuất nguồn vốn thặng dư [được phân bổ] ngay khi các bên liên quan [phê chuẩn] điều lệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · ratify /ˈræt̬.ə.faɪ/',
          ipa: '/ˈæl.ə.keɪt · ˈræt̬.ə.faɪ/',
          tip: {
            vi: 'Nhấn âm 1 AL trong "allocate" và RAT trong "ratify"; đọc rõ âm cuối /t/ của động từ nguyên mẫu không "s" như "submit", "amend".',
            en: 'Stress AL in "allocate" and RAT in "ratify"; articulate the clean ending of bare subjunctive verbs like "submit" and "amend".',
          },
          example: 'mandate · allocate · ratify · amend',
        },
      ],
      audioLines: [
        'The compliance officer recommended that the regional director review every vendor invoice personally.',
        'Board bylaws mandate that an independent chair oversee the audit process.',
        'Several members proposed that emergency reserves be allocated to coastal infrastructure.',
        'Notice how dropping the third-person "-s" signals formal institutional authority.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự đặt 1 câu đề xuất trong công việc dùng "I suggest that our team + động từ nguyên mẫu".',
          en: 'Listen to the 4 lines and record one workplace proposal using "I suggest that our team + bare infinitive".',
        },
      ],
      voicePromptEn: 'The committee mandates that every subsidiary amend its charter and allocate funds before members ratify the plan.',
      voicePromptVi: 'Ủy ban quy định bắt buộc mọi công ty con sửa đổi điều lệ và phân bổ ngân quỹ trước khi thành viên phê chuẩn kế hoạch.',
      nextDayTeaser: {
        vi: 'Ngày 2: Thức giả định sau tính từ & danh từ trang trọng ("It is imperative that...") + Quiz nghe!',
        en: 'Day 2: Subjunctive after formal adjectives and nouns ("It is imperative that...") plus a listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'subjunctive-adjectives-imperative-essential',
      title: {
        vi: 'Thức giả định sau tính từ cấp bách: Imperative, Vital & Essential',
        en: 'Subjunctive After Formal Adjectives: Imperative & Vital',
      },
      subtitle: {
        vi: 'It is imperative that..., The requirement that data remain...',
        en: 'Frame non-negotiable standards in executive memos and policy',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng thức giả định sau cấu trúc "It is imperative/essential/vital that..." và các danh từ như "requirement", "recommendation".',
        en: 'Recognize and produce subjunctive clauses following "It is imperative/vital that..." and policy nouns like "requirement" or "recommendation".',
      },
      intro: {
        vi: 'Không chỉ đứng sau động từ, thức giả định còn xuất hiện rất nhiều sau các tính từ chỉ tính cấp thiết như "imperative", "crucial", "vital" hoặc danh từ "stipulation", "requirement". Hôm nay bạn luyện nghe ngữ cảnh họp chính sách và làm quiz 3 câu.',
        en: 'The subjunctive also follows high-urgency adjectives ("imperative", "vital", "crucial") and nouns ("requirement", "recommendation"). Today you practice listening in a policy context and complete a 3-item quiz.',
      },
      vocab: [
        {
          en: 'imperative',
          ipa: '/ɪmˈper.ə.t̬ɪv/',
          vi: 'cấp bách, bắt buộc không thể trì hoãn',
          example: 'It is imperative that each department disclose potential conflicts of interest early.',
          exampleVi: 'Việc mỗi phòng ban công khai sớm các xung đột lợi ích tiềm ẩn là điều tối quan trọng.',
        },
        {
          en: 'disclose',
          ipa: '/dɪˈskloʊz/',
          vi: 'tiết lộ, công bố công khai (thông tin nhạy cảm/bắt buộc)',
          example: 'The policy carries a strict requirement that executives disclose outside board seats.',
          exampleVi: 'Chính sách đặt ra yêu cầu nghiêm ngặt rằng lãnh đạo phải công khai các vị trí hội đồng bên ngoài.',
        },
        {
          en: 'confidential',
          ipa: '/ˌkɑːn.fəˈden.ʃəl/',
          vi: 'bảo mật, tuyệt mật',
          example: 'It is vital that medical records remain strictly confidential throughout the review.',
          exampleVi: 'Điều sống còn là hồ sơ y tế phải được giữ bảo mật tuyệt đối suốt quá trình rà soát.',
        },
        {
          en: 'unanimous',
          ipa: '/juːˈnæn.ə.məs/',
          vi: 'nhất trí hoàn toàn, đồng thuận 100%',
          example: 'Bylaws make it essential that the vote be unanimous when altering ownership shares.',
          exampleVi: 'Điều lệ quy định tối cần thiết rằng cuộc bỏ phiếu phải nhất trí tuyệt đối khi thay đổi tỷ lệ sở hữu.',
        },
      ],
      patterns: [
        {
          en: 'It is [imperative] that every applicant [disclose] relevant ties and that records [remain] [confidential].',
          vi: 'Điều [tối cấp bách] là mọi ứng viên phải [công khai] các mối liên hệ liên quan và hồ sơ phải [được giữ] [bảo mật].',
        },
      ],
      pronunciation: [
        {
          sound: 'imperative /ɪmˈper.ə.t̬ɪv/ · unanimous /juːˈnæn.ə.məs/',
          ipa: '/ɪmˈper.ə.t̬ɪv · juːˈnæn.ə.məs/',
          tip: {
            vi: 'Nhấn âm PER trong "imperative" và NAN trong "unanimous" (yoo-NAN-uh-muhs).',
            en: 'Stress PER in "imperative" and NAN in "unanimous" (yoo-NAN-uh-muhs).',
          },
          example: 'imperative · disclose · unanimous',
        },
      ],
      audioLines: [
        'In regulated industries, it is imperative that every vendor disclose security incidents within hours.',
        'Equally important is the requirement that client transcripts remain confidential across regional servers.',
        'When amending core governance rules, the board insists that approval be unanimous rather than a slim majority.',
        'Using "remain" and "be" without "-s" keeps policy language crisp and legally unambiguous.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu chính sách, trả lời 3 câu hỏi trắc nghiệm và đọc lại câu 1 với nhịp nhấn rõ vào "imperative" và "disclose".',
          en: 'Listen to the 4 policy lines, complete the 3-item quiz, and shadow line 1 emphasizing "imperative" and "disclose".',
        },
      ],
      voicePromptEn: 'It is imperative that every director disclose conflicts and that client files remain strictly confidential.',
      voicePromptVi: 'Điều cấp bách là mọi giám đốc phải công khai xung đột lợi ích và hồ sơ khách hàng phải được giữ bảo mật tuyệt đối.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thức giả định phủ định & bị động: "insist that no data be altered"!',
        en: 'Day 3: Negative and passive subjunctive: "insist that no data be altered"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng câu trích về quy tắc quản trị và chọn đáp án chính xác.',
          en: 'Listen to each governance excerpt and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w359-d2-q1',
            audioText: 'In regulated industries, it is imperative that every vendor disclose security incidents within hours.',
            question: {
              vi: 'Các nhà cung cấp trong ngành chịu quản lý chặt bắt buộc phải làm gì?',
              en: 'What must vendors in regulated industries do?',
            },
            options: [
              'Wait until quarterly audits to report minor bugs',
              'Report security incidents promptly within hours',
              'Hire external lawyers before notifying clients',
              'Publish confidential customer passwords online',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Imperative that every vendor disclose... within hours" nêu rõ yêu cầu công bố sự cố bảo mật trong vòng vài giờ.',
              en: 'The subjunctive clause states it is urgent that vendors disclose incidents within hours.',
            },
          },
          {
            id: 'w359-d2-q2',
            audioText: 'Equally important is the requirement that client transcripts remain confidential across regional servers.',
            question: {
              vi: 'Yêu cầu đặt ra đối với bản ghi của khách hàng là gì?',
              en: 'What requirement applies to client transcripts across regional servers?',
            },
            options: [
              'They must be deleted after two minutes',
              'They must be shared publicly for transparency',
              'They must stay confidential across all regional servers',
              'They must be translated into three languages',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Remain confidential across regional servers" yêu cầu giữ bảo mật tuyệt đối trên mọi máy chủ khu vực.',
              en: 'The requirement specifies that transcripts must remain confidential everywhere they are stored.',
            },
          },
          {
            id: 'w359-d2-q3',
            audioText: 'When amending core governance rules, the board insists that approval be unanimous rather than a slim majority.',
            question: {
              vi: 'Để sửa đổi quy tắc quản trị cốt lõi, hội đồng yêu cầu mức đồng thuận nào?',
              en: 'What level of agreement does the board require when amending core governance rules?',
            },
            options: [
              'A slim majority of fifty-one percent',
              'Complete unanimous agreement',
              'Approval from the CEO alone',
              'An informal vote by email',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Hội đồng yêu cầu phê chuẩn phải đạt mức "unanimous" (nhất trí 100%) chứ không chỉ đa số sít sao.',
              en: 'The board insists on unanimous approval rather than a slim majority.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'passive-negative-subjunctive-policy',
      title: {
        vi: 'Thức giả định phủ định & bị động trong quy chế',
        en: 'Negative & Passive Subjunctive in Formal Policy',
      },
      subtitle: {
        vi: 'demand that records not be altered, insist that nothing be waived',
        en: 'Master "not + base verb" and "not be + past participle"',
      },
      goal: {
        vi: 'Dùng chuẩn xác dạng phủ định ("that X not do / not be done") không mượn trợ động từ "do/does" trong thức giả định.',
        en: 'Form negative and passive subjunctives accurately using "not + bare verb" and "not be + past participle"—never "do not".',
      },
      intro: {
        vi: 'Một điểm khác biệt tinh tế của thức giả định là khi phủ định, bạn đặt "not" trực tiếp trước động từ nguyên mẫu hoặc "be", tuyệt đối không dùng "don’t" hay "doesn’t": ví dụ "We ask that the deadline not be extended." Ngày 3 giúp bạn thành thạo cấu trúc này.',
        en: 'A signature feature of the negative subjunctive is placing "not" directly before the bare verb or "be"—never using "don’t" or "doesn’t": e.g., "We insist that the rule not be waived."',
      },
      vocab: [
        {
          en: 'waive',
          ipa: '/weɪv/',
          vi: 'miễn trừ, bỏ qua (một điều kiện, lệ phí hoặc yêu cầu)',
          example: 'Regulators insisted that environmental testing not be waived for expedited permits.',
          exampleVi: 'Cơ quan quản lý kiên quyết yêu cầu không miễn trừ bước kiểm định môi trường cho các giấy phép cấp tốc.',
        },
        {
          en: 'tamper',
          ipa: '/ˈtæm.pɚ/',
          vi: 'can thiệp trái phép, làm sai lệch (hồ sơ, thiết bị)',
          example: 'Audit rules demand that no staff member tamper with time-stamped logs.',
          exampleVi: 'Quy định kiểm toán đòi hỏi không nhân viên nào được phép can thiệp làm sai lệch nhật ký gắn dấu thời gian.',
        },
        {
          en: 'protocol',
          ipa: '/ˈproʊ.t̬ə.kɑːl/',
          vi: 'quy trình chuẩn, nghi thức hoặc giao thức an toàn',
          example: 'The hospital ordered that quarantine protocols not be relaxed prematurely.',
          exampleVi: 'Bệnh viện ra lệnh không nới lỏng các quy trình cách ly trước thời hạn.',
        },
        {
          en: 'adhere',
          ipa: '/ədˈhɪr/',
          vi: 'tuân thủ chặt chẽ, bám sát (đi với "to")',
          example: 'It is critical that contractors adhere strictly to safety protocols and not cut corners.',
          exampleVi: 'Điều tối quan trọng là nhà thầu phải tuân thủ chặt chẽ quy trình an toàn và không làm tắt.',
        },
      ],
      patterns: [
        {
          en: 'The panel insists that [this safety protocol] [not be waived] and that every contractor [adhere] to it.',
          vi: 'Hội đồng kiên quyết yêu cầu [quy trình an toàn này] [không bị miễn trừ] và mọi nhà thầu phải [tuân thủ] nó.',
          note: {
            vi: 'Nhớ đặt "not" ngay trước "be" hoặc động từ nguyên mẫu ("not be waived", "not tamper"), tuyệt đối không dùng "does not".',
            en: 'Place "not" right before "be" or the base verb ("not be waived", "not tamper")—never insert "do/does".',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'waive /weɪv/ · protocol /ˈproʊ.t̬ə.kɑːl/ · adhere /ədˈhɪr/',
          ipa: '/weɪv · ˈproʊ.t̬ə.kɑːl · ədˈhɪr/',
          tip: {
            vi: 'Giữ rõ âm /v/ cuối "waive", nhấn âm đầu PRO trong "protocol" và âm 2 HERE trong "adhere".',
            en: 'Hold the final /v/ in "waive", stress PRO in "protocol", and stress HERE in "adhere".',
          },
          example: 'not be waived · protocol · adhere',
        },
      ],
      audioLines: [
        'Compliance officers demanded that inspection logs not be altered after submission.',
        'Management insisted that the background-check fee not be waived for rush hires.',
        'It is crucial that regional branches adhere to protocol and not bypass dual sign-off.',
        'Notice how "not be" and "not bypass" skip "do" completely in formal C1 subjunctive style.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi tự chuyển câu "We demand that they do not cancel the audit" sang thức giả định chuẩn C1.',
          en: 'Listen to the 4 lines, then convert "We demand that they do not cancel the audit" into proper C1 subjunctive.',
        },
      ],
      voicePromptEn: 'The board demands that safety protocols not be waived and that nobody tamper with audit logs.',
      voicePromptVi: 'Hội đồng yêu cầu các quy trình an toàn không được miễn trừ và không ai được làm sai lệch nhật ký kiểm toán.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thức giả định thành ngữ ngoại giao: "Be that as it may", "Suffice it to say", "Far be it from me"!',
        en: 'Day 4: Diplomatic formulaic subjunctives: "Be that as it may", "Suffice it to say", and "Far be it from me"!',
      },
    },
    {
      dayNumber: 4,
      slug: 'formulaic-subjunctive-as-it-were',
      title: {
        vi: 'Thức giả định thành ngữ trong tranh luận & ngoại giao',
        en: 'Diplomatic Formulaic Subjunctives in Debates',
      },
      subtitle: {
        vi: 'Be that as it may, Suffice it to say, Far be it from me to...',
        en: 'Concede gracefully, summarize tactfully, and soften critique',
      },
      goal: {
        vi: 'Vận dụng tự nhiên các cụm giả định cố định ("Be that as it may", "Suffice it to say", "Far be it from me to...") để điều hướng bất đồng trong cuộc họp.',
        en: 'Deploy fixed subjunctive expressions like "Be that as it may", "Suffice it to say", and "Far be it from me" to navigate disagreement gracefully.',
      },
      intro: {
        vi: 'Trong tranh luận cấp cao, đôi khi bạn muốn thừa nhận ý đối phương nhưng vẫn giữ lập trường ("Be that as it may..."), hoặc góp ý tế nhị ("Far be it from me to question..."). Đây là những cụm thức giả định cổ điển vẫn sống rất mạnh trong tiếng Anh C1 hiện đại.',
        en: 'In high-level debates, fixed subjunctive phrases let you acknowledge another point without yielding ("Be that as it may...") or voice polite critique ("Far be it from me to...").',
      },
      vocab: [
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'nhượng bộ, thừa nhận một điểm đúng của phía đối lập',
          example: 'Be that as it may, we must still concede that shipping timelines slipped.',
          exampleVi: 'Dẫu vậy đi nữa, chúng ta vẫn phải thừa nhận rằng tiến độ giao hàng đã bị trượt.',
        },
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo, ngoại giao, giữ thể diện cho đôi bên',
          example: 'Opening with "Far be it from me to criticize" is a diplomatic way to introduce feedback.',
          exampleVi: 'Mở đầu bằng "Tôi không dám tự tiện chỉ trích" là cách ngoại giao khéo léo để đưa góp ý.',
        },
        {
          en: 'presumptuous',
          ipa: '/prɪˈzʌmp.tʃu.əs/',
          vi: 'tự phụ, mạo muội, vượt quá thẩm quyền',
          example: 'Far be it from me to sound presumptuous, yet the pricing assumption needs testing.',
          exampleVi: 'Tôi không dám tỏ ra mạo muội, nhưng giả định về giá này cần được kiểm chứng lại.',
        },
        {
          en: 'stalemate',
          ipa: '/ˈsteɪl.meɪt/',
          vi: 'thế bế tắc không bên nào nhượng bộ',
          example: 'Suffice it to say, talks ended in a stalemate until an external mediator stepped in.',
          exampleVi: 'Nói ngắn gọn thì đàm phán đã rơi vào thế bế tắc cho đến khi có hòa giải viên độc lập tham gia.',
        },
      ],
      patterns: [
        {
          en: 'Be that as it may, we cannot ignore the risk of a prolonged [stalemate].',
          vi: 'Dẫu vậy đi nữa, chúng ta không thể phớt lờ nguy cơ [bế tắc] kéo dài.',
        },
        {
          en: 'Far be it from me to sound [presumptuous], yet [suffice it to say] a more [diplomatic] tone helps.',
          vi: 'Tôi không dám tỏ ra [mạo muội], nhưng [nói gọn lại là] một giọng điệu [khéo léo] hơn sẽ rất hữu ích.',
        },
      ],
      pronunciation: [
        {
          sound: 'presumptuous /prɪˈzʌmp.tʃu.əs/ · stalemate /ˈsteɪl.meɪt/',
          ipa: '/prɪˈzʌmp.tʃu.əs · ˈsteɪl.meɪt/',
          tip: {
            vi: 'Đọc "presumptuous" là pri-ZUMP-choo-uhs và giữ rõ nguyên âm đôi /eɪ/ ở cả hai âm tiết của "stalemate".',
            en: 'Pronounce "presumptuous" as pri-ZUMP-choo-uhs and keep clean /eɪ/ vowels in both halves of "stalemate".',
          },
          example: 'Be that as it may · presumptuous · stalemate',
        },
      ],
      audioLines: [
        'Be that as it may, budget constraints leave us no room to postpone this decision.',
        'Suffice it to say, the early rollout fell short of our reliability targets.',
        'Far be it from me to seem presumptuous, yet could we revisit the staffing assumptions?',
        'Come what may, keeping negotiations diplomatic prevents a costly stalemate.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 cụm giả định cố định và chọn 1 cụm để phản hồi khéo léo một đồng nghiệp đang bảo vệ ý kiến cũ.',
          en: 'Listen to the 4 formulaic expressions and record a tactful response to a colleague defending an outdated plan.',
        },
      ],
      voicePromptEn: 'Be that as it may, suffice it to say we must stay diplomatic and break this stalemate come what may.',
      voicePromptVi: 'Dẫu vậy đi nữa, nói ngắn gọn là ta phải giữ sự khéo léo ngoại giao và phá vỡ thế bế tắc này dù thế nào đi nữa.',
      nextDayTeaser: {
        vi: 'Ngày 5: Phân biệt US Subjunctive vs. British "should" và chọn đúng văn phong nói/viết!',
        en: 'Day 5: US Subjunctive vs. British "should" — calibrating formal and spoken registers!',
      },
    },
    {
      dayNumber: 5,
      slug: 'subjunctive-vs-should-register-shift',
      title: {
        vi: 'Điều chỉnh sắc thái: Thức giả định Mỹ vs. "should" Anh & Văn nói',
        en: 'Register Calibration: US Subjunctive vs. British "Should"',
      },
      subtitle: {
        vi: 'register, bureaucratic, consensus, binding',
        en: 'Know when to sound official in writing vs. warm in speech',
      },
      goal: {
        vi: 'Phân biệt sắc thái giữa thức giả định trực tiếp ("recommend that he go"), cấu trúc "should" của Anh ("recommend that he should go") và văn nói tự nhiên.',
        en: 'Contrast the US bare subjunctive, the British "should" variant, and conversational phrasing to pick the right register every time.',
      },
      intro: {
        vi: 'Người học giỏi C1 không dùng một kiểu câu cứng nhắc cho mọi tình huống: trong hợp đồng hay văn bản Mỹ dùng "insist that she sign", trong văn Anh trang trọng có thể dùng "insist that she should sign", còn nói chuyện hàng ngày dùng "need her to sign". Ngày 5 giúp bạn linh hoạt chuyển đổi sắc thái (register).',
        en: 'C1 mastery is about range, not rigidity. Knowing when to use bare subjunctive (US/legal), "should" (UK formal), or "for + infinitive" (conversational) keeps your tone calibrated.',
      },
      vocab: [
        {
          en: 'register',
          ipa: '/ˈredʒ.ə.stɚ/',
          vi: 'sắc thái ngôn ngữ, mức độ trang trọng phù hợp bối cảnh',
          example: 'Adjusting your register between a board resolution and a coffee chat is pure C1 fluency.',
          exampleVi: 'Điều chỉnh sắc thái ngôn ngữ giữa nghị quyết hội đồng và cuộc trò chuyện cà phê là sự nhuần nhuyễn chuẩn C1.',
        },
        {
          en: 'bureaucratic',
          ipa: '/ˌbjʊr.əˈkræt̬.ɪk/',
          vi: 'mang tính hành chính quan liêu, rườm rà thủ tục',
          example: 'Overusing formal subjunctive in casual chats can sound stiff and overly bureaucratic.',
          exampleVi: 'Lạm dụng thức giả định trang trọng trong tán gẫu có thể nghe cứng nhắc và quá hành chính.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung của tập thể',
          example: 'There was broad consensus that the steering group should publish minutes within forty-eight hours.',
          exampleVi: 'Có sự đồng thuận rộng rãi rằng nhóm điều hành nên công bố biên bản trong vòng bốn mươi tám giờ.',
        },
        {
          en: 'binding',
          ipa: '/ˈbaɪn.dɪŋ/',
          vi: 'có tính ràng buộc pháp lý bắt buộc thực hiện',
          example: 'Once signed, the clause becomes legally binding and demands that both parties comply.',
          exampleVi: 'Khi đã ký, điều khoản trở nên có hiệu lực ràng buộc pháp lý và đòi hỏi hai bên tuân thủ.',
        },
      ],
      patterns: [
        {
          en: 'Formal/Binding: We require that the vendor [certify] compliance. · Conversational: We need the vendor [to certify] it.',
          vi: 'Trang trọng/Ràng buộc: Chúng tôi yêu cầu nhà cung cấp [chứng nhận] tuân thủ. · Giao tiếp thường: Ta cần họ [chứng nhận] điều đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'bureaucratic /ˌbjʊr.əˈkræt̬.ɪk/ · consensus /kənˈsen.səs/',
          ipa: '/ˌbjʊr.əˈkræt̬.ɪk · kənˈsen.səs/',
          tip: {
            vi: 'Đọc "bureaucratic" là byoor-uh-KRAT-ik (nhấn CRAT) và nhấn âm 2 SEN trong "consensus".',
            en: 'Pronounce "bureaucratic" as byoor-uh-KRAT-ik (stress CRAT) and stress SEN in "consensus".',
          },
          example: 'register · bureaucratic · consensus',
        },
      ],
      audioLines: [
        'In US legal and academic prose, "proposed that the agency audit its suppliers" is standard.',
        'In British formal writing, "proposed that the agency should audit its suppliers" appears just as often.',
        'Yet in a quick stand-up meeting, "We need them to audit suppliers" avoids sounding bureaucratic.',
        'Choosing the right register lets you sound authoritative in binding documents and warm in person.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành nói cùng một ý theo 2 sắc thái: trang trọng (họp hội đồng) và thân mật (trao đổi nhóm).',
          en: 'Listen to the 4 lines and express one request in two registers: formal boardroom subjunctive and casual team speech.',
        },
      ],
      voicePromptEn: 'Matching register keeps us from sounding bureaucratic while ensuring binding consensus in official policy.',
      voicePromptVi: 'Chọn đúng sắc thái giúp ta không nghe cứng nhắc hành chính mà vẫn đảm bảo đồng thuận có tính ràng buộc trong văn bản chính thức.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill nâng cấp câu đề nghị thường thành thức giả định hội đồng trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill converting casual requests into formal subjunctive motions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week359-subjunctive-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Biến câu đề nghị thành Thức giả định C1',
        en: 'Speed Drill: Formal Subjunctive Motions on Cue',
      },
      subtitle: {
        vi: 'enforce, veto, redraft, provision trong 8 giây',
        en: 'Convert everyday requests into crisp boardroom motions',
      },
      goal: {
        vi: 'Phản xạ bật ra câu thức giả định khẳng định, phủ định và bị động chuẩn xác trong vòng 8 giây.',
        en: 'Produce affirmative, negative, and passive subjunctive motions cleanly within 8 seconds.',
      },
      intro: {
        vi: 'Đã đến lúc kiểm tra phản xạ thức giả định! Hãy nghe 3 yêu cầu thông thường và nâng cấp ngay thành ngôn ngữ nghị quyết hội đồng trong 8 giây.',
        en: 'Time to test your subjunctive reflexes! Hear three everyday requests and immediately rephrase them as formal boardroom directives in 8 seconds.',
      },
      vocab: [
        {
          en: 'enforce',
          ipa: '/ɪnˈfɔːrs/',
          vi: 'thực thi, áp dụng nghiêm ngặt (luật, quy định)',
          example: 'Members moved that the platform enforce stricter verification across new accounts.',
          exampleVi: 'Các thành viên đề nghị nền tảng thực thi xác minh chặt chẽ hơn đối với tài khoản mới.',
        },
        {
          en: 'veto',
          ipa: '/ˈviː.t̬oʊ/',
          vi: 'phủ quyết, bác bỏ chính thức',
          example: 'The chair urged that the board not veto the pilot before Q2 metrics arrive.',
          exampleVi: 'Chủ tịch kêu gọi hội đồng không phủ quyết chương trình thí điểm trước khi có số liệu Q2.',
        },
        {
          en: 'redraft',
          ipa: '/ˌriːˈdræft/',
          vi: 'soạn thảo lại, viết lại dự thảo',
          example: 'We recommend that counsel redraft the privacy appendix to remove vague wording.',
          exampleVi: 'Chúng tôi khuyến nghị bộ phận pháp chế soạn lại phụ lục bảo mật để bỏ câu chữ mơ hồ.',
        },
        {
          en: 'provision',
          ipa: '/prəˈvɪʒ.ən/',
          vi: 'điều khoản quy định (trong luật, hợp đồng)',
          example: 'It is essential that the transition provision remain intact through December.',
          exampleVi: 'Điều thiết yếu là điều khoản chuyển tiếp phải được giữ nguyên vẹn hết tháng Mười Hai.',
        },
      ],
      patterns: [
        {
          en: 'We move that counsel [redraft] the [provision] and that management [enforce] it without delay.',
          vi: 'Chúng tôi kiến nghị pháp chế [soạn thảo lại] [điều khoản] và ban quản lý [thực thi] ngay không chậm trễ.',
        },
      ],
      pronunciation: [
        {
          sound: 'veto /ˈviː.t̬oʊ/ · provision /prəˈvɪʒ.ən/',
          ipa: '/ˈviː.t̬oʊ · prəˈvɪʒ.ən/',
          tip: {
            vi: 'Đọc âm /ʒ/ êm như "vision" trong "provision" (pruh-VIZH-uhn) và nhấn âm 1 VEE trong "veto".',
            en: 'Use soft /ʒ/ in "provision" (pruh-VIZH-uhn) and stress VEE in "veto".',
          },
          example: 'enforce · veto · redraft · provision',
        },
      ],
      audioLines: [
        'In a formal motion, keep your voice calm and drop "-s" from the subjunctive verb.',
        'Say "I move that the team redraft the provision," not "redrafts."',
        'And for negative motions, place "not" directly before the verb: "recommend that we not veto."',
        'Get ready for three rapid transformations—aim to finish each sentence cleanly within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 lượt Speed Drill trong 8 giây/câu, đặc biệt chú ý không thêm "-s" và không dùng "don’t".',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, avoiding "-s" endings and "do not" in the subjunctive clause.',
        },
      ],
      voicePromptEn: 'We move that the committee redraft this provision, enforce compliance, and not veto the pilot early.',
      voicePromptVi: 'Chúng tôi kiến nghị ủy ban soạn lại điều khoản này, thực thi tuân thủ và không phủ quyết sớm chương trình thí điểm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai phiên điều trần Ủy ban Đạo đức Dữ liệu AI cùng Chủ tịch David!',
        en: 'Day 7: Role-play an AI Data Governance Committee hearing with Chair David!',
      },
      speedDrill: [
        {
          id: 'w359-sd1',
          promptEn: 'Upgrade to formal subjunctive: "We suggest that Sarah submits the revised budget today."',
          promptVi: 'Chuyển sang thức giả định chuẩn: "Chúng tôi đề xuất Sarah nộp bản ngân sách chỉnh sửa hôm nay."',
          sampleAnswerEn: 'We recommend that Sarah submit the revised budget today.',
          sampleAnswerVi: 'Chúng tôi khuyến nghị Sarah nộp bản ngân sách đã chỉnh sửa ngay hôm nay.',
          targetSeconds: 8,
        },
        {
          id: 'w359-sd2',
          promptEn: 'Upgrade to passive subjunctive: "It is vital that they redraft the privacy provision immediately."',
          promptVi: 'Dùng thức giả định bị động: "Rất quan trọng là họ phải soạn lại điều khoản bảo mật ngay."',
          sampleAnswerEn: 'It is vital that the privacy provision be redrafted immediately.',
          sampleAnswerVi: 'Điều tối quan trọng là điều khoản bảo mật phải được soạn thảo lại ngay lập tức.',
          targetSeconds: 8,
        },
        {
          id: 'w359-sd3',
          promptEn: 'Upgrade to negative subjunctive: "The board insists that management does not waive the audit."',
          promptVi: 'Dùng thức giả định phủ định: "Hội đồng kiên quyết ban quản lý không được miễn bước kiểm toán."',
          sampleAnswerEn: 'The board insists that management not waive the audit.',
          sampleAnswerVi: 'Hội đồng kiên quyết yêu cầu ban quản lý không miễn trừ bước kiểm toán.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week359-ethics-committee-hearing-roleplay',
      title: {
        vi: 'Nhập vai: Phiên họp Ủy ban Quản trị & Đạo đức Dữ liệu AI',
        en: 'Role-Play: AI Governance & Data Policy Committee',
      },
      subtitle: {
        vi: 'audit, moratorium, jurisdiction, governance',
        en: '6-turn policy deliberation with Committee Chair David',
      },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn thức giả định trực tiếp, phủ định và thành ngữ ("Be that as it may") trong phiên họp chính sách C1.',
        en: 'Combine active, negative, and formulaic subjunctives smoothly in a formal committee deliberation.',
      },
      intro: {
        vi: 'Bạn là Đại diện Tuân thủ trong phiên họp Ủy ban Quản trị AI do Chủ tịch David chủ trì. Hãy đưa ra các kiến nghị rành mạch về kiểm toán dữ liệu, quyền tài phán và thời hạn tạm dừng triển khai.',
        en: 'You are the Compliance Lead at an AI Governance session chaired by David. Propose crisp policy requirements on external audits, jurisdiction, and deployment safeguards.',
      },
      vocab: [
        {
          en: 'audit',
          ipa: '/ˈɔː.dɪt/',
          vi: 'cuộc kiểm toán, rà soát độc lập toàn diện',
          example: 'The committee proposed that an independent firm conduct a quarterly bias audit.',
          exampleVi: 'Ủy ban đề xuất một đơn vị độc lập tiến hành kiểm toán thiên lệch hằng quý.',
        },
        {
          en: 'moratorium',
          ipa: '/ˌmɔːr.əˈtɔːr.i.əm/',
          vi: 'lệnh tạm dừng có thời hạn (để đánh giá hoặc điều chỉnh)',
          example: 'Rather than a permanent ban, advisors recommended that a sixty-day moratorium be declared.',
          exampleVi: 'Thay vì cấm vĩnh viễn, các cố vấn khuyến nghị ban bố lệnh tạm dừng sáu mươi ngày.',
        },
        {
          en: 'jurisdiction',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən/',
          vi: 'thẩm quyền pháp lý, phạm vi khu vực tài phán',
          example: 'It is imperative that cloud storage remain within local legal jurisdiction.',
          exampleVi: 'Điều cấp bách là việc lưu trữ đám mây phải nằm trong phạm vi thẩm quyền pháp lý sở tại.',
        },
        {
          en: 'governance',
          ipa: '/ˈɡʌv.ɚ.nəns/',
          vi: 'cơ chế quản trị, hệ thống quy tắc điều hành và giám sát',
          example: 'Effective AI governance demands that accountability never be outsourced.',
          exampleVi: 'Quản trị AI hiệu quả đòi hỏi trách nhiệm giải trình không bao giờ bị khoán ra bên ngoài.',
        },
      ],
      patterns: [
        {
          en: 'We move that an independent [audit] be completed and that sensitive data remain inside local [jurisdiction].',
          vi: 'Chúng tôi kiến nghị hoàn tất một cuộc [kiểm toán] độc lập và dữ liệu nhạy cảm phải nằm trong [thẩm quyền pháp lý] sở tại.',
        },
      ],
      pronunciation: [
        {
          sound: 'moratorium /ˌmɔːr.əˈtɔːr.i.əm/ · jurisdiction /ˌdʒʊr.ɪsˈdɪk.ʃən/',
          ipa: '/ˌmɔːr.əˈtɔːr.i.əm · ˌdʒʊr.ɪsˈdɪk.ʃən/',
          tip: {
            vi: 'Nhấn âm TOR trong "moratorium" và DIC trong "jurisdiction" (joor-is-DIK-shuhn).',
            en: 'Stress TOR in "moratorium" and DIC in "jurisdiction" (joor-is-DIK-shuhn).',
          },
          example: 'audit · moratorium · jurisdiction · governance',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'Engineering is eager to launch the automated scoring model across all markets on Monday. What is your recommendation?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It is imperative that the team complete an independent fairness audit before public release.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'Marketing warns that a delay could cost us momentum. Should we grant a temporary exception?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Be that as it may, I insist that testing requirements not be waived under launch pressure.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'Fair point. What concrete motion should we enter into today’s governance minutes?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I propose that a thirty-day moratorium be adopted and that user data remain strictly within regional jurisdiction.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt điều trần cùng Chủ tịch David và đọc lại nghị quyết cuối cùng bằng thức giả định rõ ràng, đĩnh đạc.',
          en: 'Complete all 6 committee turns with Chair David and deliver your final resolution cleanly in the subjunctive.',
        },
      ],
      voicePromptEn: 'Be that as it may, we insist that an external audit be completed and that testing rules not be waived.',
      voicePromptVi: 'Dẫu vậy đi nữa, chúng tôi kiên quyết yêu cầu hoàn tất kiểm toán độc lập và không miễn trừ quy tắc kiểm thử.',
      nextDayTeaser: {
        vi: 'Tuần 360: Danh từ hóa (Nominalization) — Bí quyết viết & nói súc tích chuẩn C1!',
        en: 'Week 360: Nominalization — Writing and speaking with crisp C1 conciseness!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên họp Ủy ban Quản trị AI cùng Chủ tịch David về kiểm toán công bằng và phạm vi lưu trữ dữ liệu.',
          en: 'AI Governance Committee deliberation with Chair David on fairness audits and data jurisdiction.',
        },
        partnerName: 'David',
        learnerRole: 'Trưởng bộ phận Tuân thủ (Compliance Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Product wants to deploy our automated scoring model nationwide next week. Where does Compliance stand?',
            vi: 'Bộ phận Sản phẩm muốn triển khai mô hình chấm điểm tự động toàn quốc tuần tới. Quan điểm của Tuân thủ thế nào?',
          },
          {
            speaker: 'learner',
            en: 'It is imperative that Product complete an external bias audit before any customer sees the model.',
            vi: 'Điều cấp bách là bộ phận Sản phẩm phải hoàn tất kiểm toán thiên lệch độc lập trước khi bất kỳ khách hàng nào tiếp xúc mô hình.',
            hint: {
              vi: 'Dùng "It is imperative that + chủ ngữ + động từ nguyên mẫu" cùng từ "audit".',
              en: 'Use "It is imperative that + subject + bare verb" with "audit".',
            },
          },
          {
            speaker: 'partner',
            en: 'Commercial leads argue we already checked internal metrics—could we waive the external review just for Phase One?',
            vi: 'Đội ngũ thương mại cho rằng ta đã tự kiểm tra nội bộ rồi—liệu có thể miễn rà soát độc lập riêng cho Giai đoạn Một không?',
          },
          {
            speaker: 'learner',
            en: 'Be that as it may, strong governance requires that external verification not be waived for speed.',
            vi: 'Dẫu vậy đi nữa, quản trị vững chắc đòi hỏi khâu xác minh độc lập không bị miễn trừ chỉ để chạy tiến độ.',
            hint: {
              vi: 'Dùng "Be that as it may" và thức giả định phủ định bị động "not be waived".',
              en: 'Use "Be that as it may" and the negative passive subjunctive "not be waived".',
            },
          },
          {
            speaker: 'partner',
            en: 'Understood. How should we phrase the formal resolution for the board minutes?',
            vi: 'Tôi hiểu rồi. Ta nên diễn đạt nghị quyết chính thức trong biên bản hội đồng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'We move that a brief moratorium be enacted while the audit runs and that training records remain within local jurisdiction.',
            vi: 'Chúng tôi kiến nghị ban hành lệnh tạm dừng ngắn hạn trong lúc kiểm toán và giữ hồ sơ huấn luyện nằm gọn trong phạm vi thẩm quyền sở tại.',
            hint: {
              vi: 'Dùng "We move that...", "moratorium", và "remain within local jurisdiction".',
              en: 'Use "We move that...", "moratorium", and "remain within local jurisdiction".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_360 = buildWeekLessons({
  weekNumber: 360,
  level: 'Level B2→C1',
  weekTitleVi: 'Danh từ hóa (Nominalization) để viết & nói súc tích chuẩn C1',
  weekTitleEn: 'Nominalization for Concise C1 Style',
  days: [
    {
      dayNumber: 1,
      slug: 'verb-to-noun-precision-c1',
      title: {
        vi: 'Danh từ hóa động từ: Nén mệnh đề dài thành cụm danh từ sắc gọn',
        en: 'Verb-to-Noun Nominalization for Executive Precision',
      },
      subtitle: {
        vi: 'implementation, proliferation, streamlining, allocation',
        en: 'Turn multi-clause verb explanations into crisp C1 concepts',
      },
      goal: {
        vi: 'Chuyển đổi các mệnh đề động từ dài dòng ("Because they implemented the tool quickly...") thành cụm danh từ học thuật súc tích ("Rapid implementation of the tool...").',
        en: 'Compress sprawling verb clauses into compact, high-density noun phrases suitable for C1 reports and executive summaries.',
      },
      intro: {
        vi: 'Tại sao báo cáo kinh tế hay bài luận C1 chỉ cần một câu đã gói trọn được cả hai ý phức tạp? Bí quyết nằm ở Danh từ hóa (Nominalization)—biến hành động ("we implemented", "costs increased") thành khái niệm ("rapid implementation", "cost escalation") để làm chủ ngữ hoặc tân ngữ.',
        en: 'Ever wonder how C1 articles pack two complex ideas into one effortless sentence? Nominalization turns actions ("we implemented") into clean concepts ("rapid implementation") that carry arguments smoothly.',
      },
      vocab: [
        {
          en: 'implementation',
          ipa: '/ˌɪm.plə.menˈteɪ.ʃən/',
          vi: 'sự triển khai, thực thi kế hoạch',
          example: 'Delayed implementation of the billing patch cost the firm two weeks of revenue.',
          exampleVi: 'Việc triển khai chậm bản vá thanh toán đã khiến công ty mất hai tuần doanh thu.',
        },
        {
          en: 'proliferation',
          ipa: '/prəˌlɪf.əˈreɪ.ʃən/',
          vi: 'sự gia tăng nhanh chóng, bùng nổ về số lượng',
          example: 'The rapid proliferation of generative tools has reshaped entry-level workflows.',
          exampleVi: 'Sự bùng nổ nhanh chóng của các công cụ tạo sinh đã định hình lại quy trình làm việc cấp cơ sở.',
        },
        {
          en: 'streamlining',
          ipa: '/ˈstriːm.laɪ.nɪŋ/',
          vi: 'quá trình tinh gọn, tối ưu hóa',
          example: 'The streamlining of customs clearance cut average delivery times by thirty percent.',
          exampleVi: 'Việc tinh gọn thủ tục thông quan đã rút ngắn thời gian giao hàng trung bình ba mươi phần trăm.',
        },
        {
          en: 'allocation',
          ipa: '/ˌæl.əˈkeɪ.ʃən/',
          vi: 'sự phân bổ (nguồn lực, ngân sách)',
          example: 'Uneven allocation of engineering hours slowed core security upgrades.',
          exampleVi: 'Sự phân bổ không đồng đều giờ công kỹ thuật đã làm chậm các nâng cấp bảo mật cốt lõi.',
        },
      ],
      patterns: [
        {
          en: 'The rapid [proliferation] of remote tools demanded tighter [implementation] and smarter resource [allocation].',
          vi: 'Sự [bùng nổ] nhanh của công cụ từ xa đòi hỏi việc [triển khai] chặt chẽ hơn và sự [phân bổ] nguồn lực thông minh hơn.',
          note: {
            vi: 'Đóng gói cả cụm "rapid proliferation of X" làm chủ ngữ giúp câu nối trực tiếp với động từ phân tích mạnh ("demanded", "accelerated").',
            en: 'Packaging "the rapid proliferation of X" as the subject lets you pair it directly with a strong analytical verb.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'proliferation /prəˌlɪf.əˈreɪ.ʃən/ · allocation /ˌæl.əˈkeɪ.ʃən/',
          ipa: '/prəˌlɪf.əˈreɪ.ʃən · ˌæl.əˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm trước đuôi "-tion": pro-lif-er-AY-shuhn và al-uh-KAY-shuhn.',
            en: 'Stress the syllable right before "-tion": pro-lif-er-AY-shuhn and al-uh-KAY-shuhn.',
          },
          example: 'implementation · proliferation · allocation',
        },
      ],
      audioLines: [
        'Instead of saying "When we implemented the rules slowly, costs rose," compress the first half into a noun.',
        'Slow implementation of the new rules drove up operating costs across regional offices.',
        'Similarly, "The proliferation of unvetted apps prompted stricter budget allocation."',
        'Nominalization frees up the main verb slot for high-impact words like "drove", "curbed", or "enabled."',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và rút gọn câu "Because they streamlined approvals, launch became faster" bằng danh từ "streamlining".',
          en: 'Listen to the 4 lines and condense "Because they streamlined approvals, launch sped up" starting with "The streamlining of...".',
        },
      ],
      voicePromptEn: 'The streamlining of approvals and smarter budget allocation accelerated our regional implementation.',
      voicePromptVi: 'Việc tinh gọn khâu phê duyệt và phân bổ ngân sách thông minh hơn đã đẩy nhanh quá trình triển khai khu vực.',
      nextDayTeaser: {
        vi: 'Ngày 2: Danh từ hóa tính từ (feasibility, viability, scalability) + Quiz nghe phân tích dự án!',
        en: 'Day 2: Adjective-to-noun nominalization (feasibility, viability, scalability) plus a listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'adjective-to-noun-abstract-framing',
      title: {
        vi: 'Danh từ hóa tính từ: Feasibility, Viability & Scalability',
        en: 'Adjective-to-Noun Nominalization for Analytical Depth',
      },
      subtitle: {
        vi: 'feasibility, vulnerability, viability, scalability',
        en: 'Evaluate ideas concisely with "-ity" abstract nouns',
      },
      goal: {
        vi: 'Nghe hiểu và thay thế các đánh giá rời rạc ("is it feasible / scalable / vulnerable?") bằng cụm danh từ chuẩn C1 ("technical feasibility", "systemic vulnerability").',
        en: 'Hear and replace wordy adjective evaluations with precise "-ity" abstract nouns in feasibility reviews.',
      },
      intro: {
        vi: 'Trong buổi thẩm định dự án, thay vì hỏi dài dòng "Is this plan able to scale and can it survive long-term?", người nói C1 hỏi gọn: "What is its scalability and long-term viability?" Hôm nay bạn luyện tai nghe nhóm danh từ đuôi "-ity" này và hoàn thành quiz 3 câu.',
        en: 'Instead of asking "Is this plan able to grow and survive?", C1 reviewers ask directly about "scalability and long-term viability". Today you train your ear on "-ity" nouns and take a 3-question quiz.',
      },
      vocab: [
        {
          en: 'feasibility',
          ipa: '/ˌfiː.zəˈbɪl.ə.t̬i/',
          vi: 'tính khả thi (về mặt kỹ thuật, tài chính, thực thi)',
          example: 'Analysts questioned the financial feasibility of building two rail lines simultaneously.',
          exampleVi: 'Các nhà phân tích đặt câu hỏi về tính khả thi tài chính của việc xây đồng thời hai tuyến đường sắt.',
        },
        {
          en: 'vulnerability',
          ipa: '/ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          vi: 'điểm yếu dễ tổn thương, lỗ hổng (bảo mật, chuỗi cung ứng)',
          example: 'Relying on a single port exposes serious supply-chain vulnerability.',
          exampleVi: 'Phụ thuộc vào một cảng duy nhất làm lộ ra điểm yếu dễ tổn thương nghiêm trọng của chuỗi cung ứng.',
        },
        {
          en: 'viability',
          ipa: '/ˌvaɪ.əˈbɪl.ə.t̬i/',
          vi: 'khả năng tồn tại và sinh lời/hiệu quả lâu dài',
          example: 'Rising energy tariffs threaten the commercial viability of small bakeries.',
          exampleVi: 'Giá điện tăng đe dọa khả năng duy trì hoạt động thương mại của các tiệm bánh nhỏ.',
        },
        {
          en: 'scalability',
          ipa: '/ˌskeɪ.ləˈbɪl.ə.t̬i/',
          vi: 'khả năng mở rộng quy mô mà không giảm hiệu năng',
          example: 'Investors praised the platform’s scalability across Southeast Asian currencies.',
          exampleVi: 'Các nhà đầu tư khen ngợi khả năng mở rộng quy mô của nền tảng qua nhiều đồng tiền Đông Nam Á.',
        },
      ],
      patterns: [
        {
          en: 'While the product demonstrates strong [scalability], high energy costs undermine its [viability] and expose [vulnerability].',
          vi: 'Dù sản phẩm thể hiện [khả năng mở rộng] tốt, chi phí năng lượng cao làm suy yếu [tính hiệu quả lâu dài] và lộ ra [điểm yếu].',
        },
      ],
      pronunciation: [
        {
          sound: 'feasibility /ˌfiː.zəˈbɪl.ə.t̬i/ · vulnerability /ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          ipa: '/ˌfiː.zəˈbɪl.ə.t̬i · ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Mọi từ đuôi "-ity" đều nhấn ngay âm tiết trước "-ity": fea-si-BIL-i-ty, vul-ner-a-BIL-i-ty, sca-la-BIL-i-ty.',
            en: 'Words ending in "-ity" consistently stress the syllable right before "-ity": fea-si-BIL-i-ty, vul-ner-a-BIL-i-ty.',
          },
          example: 'feasibility · vulnerability · scalability',
        },
      ],
      audioLines: [
        'Early pilots proved the software’s technical feasibility within a single hospital ward.',
        'Yet expanding to fifty clinics exposed a troubling vulnerability in offline data syncing.',
        'Without resilient architecture, rapid scalability can accidentally undermine long-term viability.',
        'Evaluating all four "-ity" dimensions upfront prevents costly surprises after launch.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu thẩm định, trả lời 3 câu quiz và luyện nhấn đúng trọng âm vào âm "BIL" của các danh từ "-ity".',
          en: 'Listen to the 4 review lines, answer the 3 quiz questions, and practice stressing the "BIL" syllable in "-ity" nouns.',
        },
      ],
      voicePromptEn: 'Testing technical feasibility and system vulnerability early safeguards both scalability and long-term viability.',
      voicePromptVi: 'Kiểm thử tính khả thi kỹ thuật và lỗ hổng hệ thống từ sớm giúp bảo vệ cả khả năng mở rộng lẫn sức sống lâu dài.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chuỗi nguyên nhân–kết quả súc tích bằng danh từ hóa ("led to the erosion of...")!',
        en: 'Day 3: Nominalized cause and consequence ("led to the erosion of...")!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các nhận xét thẩm định phần mềm và chọn đáp án đúng nhất.',
          en: 'Listen to each project evaluation line and choose the correct answer.',
        },
        items: [
          {
            id: 'w360-d2-q1',
            audioText: 'Early pilots proved the software’s technical feasibility within a single hospital ward.',
            question: {
              vi: 'Giai đoạn thử nghiệm ban đầu đã chứng minh được điều gì?',
              en: 'What did the early pilots demonstrate?',
            },
            options: [
              'The software was too expensive for hospitals',
              'The software worked technically in a small ward setting',
              'Nurses refused to use digital charts',
              'Data syncing failed on day one',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Proved the software’s technical feasibility within a single ward" nghĩa là phần mềm đã chứng minh khả thi kỹ thuật ở quy mô nhỏ.',
              en: '"Technical feasibility" means the pilot proved the software could work technically in one ward.',
            },
          },
          {
            id: 'w360-d2-q2',
            audioText: 'Yet expanding to fifty clinics exposed a troubling vulnerability in offline data syncing.',
            question: {
              vi: 'Điều gì bị bộc lộ khi mở rộng lên năm mươi phòng khám?',
              en: 'What emerged when expanding to fifty clinics?',
            },
            options: [
              'A weakness in how data synced while offline',
              'A shortage of clinic computers',
              'Unexpected legal fines from insurers',
              'Zero demand from rural clinics',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Việc mở rộng quy mô làm lộ ra một "vulnerability" (lỗ hổng/điểm yếu) ở tính năng đồng bộ dữ liệu ngoại tuyến.',
              en: 'Expansion exposed a vulnerability specifically in offline data syncing.',
            },
          },
          {
            id: 'w360-d2-q3',
            audioText: 'Without resilient architecture, rapid scalability can accidentally undermine long-term viability.',
            question: {
              vi: 'Rủi ro nào xảy ra nếu mở rộng quy mô nhanh mà thiếu kiến trúc bền vững?',
              en: 'What risk arises from rapid scaling without resilient architecture?',
            },
            options: [
              'Marketing budgets double automatically',
              'The product’s long-term sustainability can be weakened',
              'Technical support becomes unnecessary',
              'Feasibility studies become illegal',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Undermine long-term viability" chỉ việc làm suy yếu khả năng tồn tại và hiệu quả bền vững về dài hạn.',
              en: 'Rapid scaling without solid architecture can weaken long-term viability.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cause-effect-nominalized-connectors',
      title: {
        vi: 'Liên kết nguyên nhân–hệ quả chuẩn C1 bằng danh từ hóa',
        en: 'Cause & Consequence Through Nominalized Connectors',
      },
      subtitle: {
        vi: 'led to the erosion of..., stemmed from..., culminated in...',
        en: 'Replace repetitive "because / so" with crisp causal verbs',
      },
      goal: {
        vi: 'Nối các hiện tượng phức tạp bằng mô hình [Cụm danh từ nguyên nhân] + [Động từ nhân quả] + [Cụm danh từ hệ quả].',
        en: 'Link complex events using the C1 frame [Noun Phrase] + [Causal Verb] + [Noun Phrase] instead of repetitive "because" and "so".',
      },
      intro: {
        vi: 'Thay vì nói "Because communication broke down, trust dropped and the deal failed", cấu trúc C1 gói gọn thành: "A breakdown in communication led to the erosion of trust and culminated in deal collapse." Nhịp điệu rất chắc, gọn và có chiều sâu phân tích.',
        en: 'Instead of stringing clauses together with "because" and "so", C1 style pairs nominalized causes and effects with vivid causal verbs like "triggered", "stemmed from", and "culminated in".',
      },
      vocab: [
        {
          en: 'erosion',
          ipa: '/ɪˈroʊ.ʒən/',
          vi: 'sự xói mòn, suy giảm dần theo thời gian (niềm tin, biên lợi nhuận)',
          example: 'Opaque fee hikes led to the gradual erosion of subscriber loyalty.',
          exampleVi: 'Việc tăng phí thiếu minh bạch dẫn đến sự xói mòn dần lòng trung thành của người đăng ký.',
        },
        {
          en: 'stagnation',
          ipa: '/stæɡˈneɪ.ʃən/',
          vi: 'sự trì trệ, giậm chân tại chỗ',
          example: 'Years of underinvestment culminated in prolonged productivity stagnation.',
          exampleVi: 'Nhiều năm thiếu đầu tư đã kết cục thành sự trì trệ năng suất kéo dài.',
        },
        {
          en: 'disruption',
          ipa: '/dɪsˈrʌp.ʃən/',
          vi: 'sự gián đoạn, xáo trộn lớn',
          example: 'Port congestion stemmed from simultaneous weather delays and labor disruption.',
          exampleVi: 'Tình trạng ùn tắc tại cảng bắt nguồn từ chậm trễ thời tiết và gián đoạn nhân công cùng lúc.',
        },
        {
          en: 'adoption',
          ipa: '/əˈdɑːp.ʃən/',
          vi: 'sự tiếp nhận, áp dụng rộng rãi (công nghệ, chính sách)',
          example: 'Lower hardware prices accelerated enterprise adoption of clean microgrids.',
          exampleVi: 'Giá phần cứng giảm đã thúc đẩy sự tiếp nhận lưới điện vi mô sạch ở khối doanh nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'Prolonged [stagnation] stemmed from repeated [disruption] and led to the [erosion] of investor confidence.',
          vi: 'Tình trạng [trì trệ] kéo dài bắt nguồn từ các đợt [gián đoạn] liên tiếp và dẫn tới sự [xói mòn] niềm tin nhà đầu tư.',
        },
        {
          en: 'Streamlined training accelerated the [adoption] of new tools across regional teams.',
          vi: 'Đào tạo tinh gọn đã đẩy nhanh việc [tiếp nhận áp dụng] công cụ mới trong các đội ngũ khu vực.',
        },
      ],
      pronunciation: [
        {
          sound: 'erosion /ɪˈroʊ.ʒən/ · stagnation /stæɡˈneɪ.ʃən/',
          ipa: '/ɪˈroʊ.ʒən · stæɡˈneɪ.ʃən/',
          tip: {
            vi: 'Đọc âm /ʒ/ trong "erosion" (ih-ROH-zhuhn) và nhấn âm 2 NAY trong "stagnation".',
            en: 'Use soft /ʒ/ in "erosion" (ih-ROH-zhuhn) and stress NAY in "stagnation".',
          },
          example: 'erosion · stagnation · disruption · adoption',
        },
      ],
      audioLines: [
        'Inconsistent messaging triggered an immediate erosion of trust among retail partners.',
        'Meanwhile, slow software onboarding stemmed from outdated manuals rather than staff resistance.',
        'Clear onboarding redesign reversed that stagnation and accelerated enterprise adoption.',
        'Pairing nominalized nouns with verbs like "triggered" or "stemmed from" sharpens any causal argument.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết/nói lại câu "Because tariffs rose, sales slowed down" bằng khung [Cụm danh từ] + "led to" + [Cụm danh từ].',
          en: 'Listen to the 4 lines and rewrite "Because tariffs rose, sales slowed down" as [Noun Phrase] + "led to" + [Noun Phrase].',
        },
      ],
      voicePromptEn: 'Repeated service disruption stemmed from underinvestment and led to the erosion of trust and prolonged stagnation.',
      voicePromptVi: 'Sự gián đoạn dịch vụ lặp lại bắt nguồn từ việc thiếu đầu tư và dẫn tới sự xói mòn niềm tin cùng tình trạng trì trệ kéo dài.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đóng gói nguyên nhân & nhượng bộ trong cụm giới từ: "In light of...", "Notwithstanding..."!',
        en: 'Day 4: Packaging context inside prepositional frames: "In light of...", "Owing to...", "Notwithstanding..."!',
      },
    },
    {
      dayNumber: 4,
      slug: 'prepositional-framing-in-light-of',
      title: {
        vi: 'Đóng gói bối cảnh với In light of, Owing to & Notwithstanding',
        en: 'Prepositional Framing: In Light Of & Notwithstanding',
      },
      subtitle: {
        vi: 'In light of..., Owing to..., Notwithstanding prior objections...',
        en: 'Open C1 sentences cleanly with compact noun-based frames',
      },
      goal: {
        vi: 'Mở đầu câu thuyết trình và báo cáo bằng các cụm giới từ trang trọng kết hợp danh từ hóa ("In light of...", "Owing to...", "Notwithstanding...") thay cho mệnh đề phụ dài.',
        en: 'Open C1 sentences crisply with formal prepositional frames followed by noun phrases instead of clunky adverbial clauses.',
      },
      intro: {
        vi: 'Thay vì mở đầu bằng "Although people objected earlier..." hay "Because data fluctuated recently...", người nói C1 mở bằng "Notwithstanding prior objections..." hoặc "In light of recent fluctuations..." Vừa ngắn gọn, vừa giữ trọng tâm hoàn toàn vào kết luận chính.',
        en: 'Instead of opening with "Although there were objections...", C1 speakers open with "Notwithstanding prior objections..." Prepositional framing keeps the main clause crisp and focused.',
      },
      vocab: [
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ/',
          vi: 'bất chấp, mặc dù (trang trọng, tương đương "despite")',
          example: 'Notwithstanding initial skepticism, the hybrid schedule boosted retention by eighteen percent.',
          exampleVi: 'Bất chấp sự hoài nghi ban đầu, lịch làm việc kết hợp đã tăng tỷ lệ giữ chân nhân sự thêm mười tám phần trăm.',
        },
        {
          en: 'fluctuation',
          ipa: '/ˌflʌk.tʃuˈeɪ.ʃən/',
          vi: 'sự dao động, biến động lên xuống',
          example: 'In light of sharp currency fluctuations, suppliers requested quarterly price reviews.',
          exampleVi: 'Xét tới những biến động tỷ giá mạnh, các nhà cung cấp đề nghị rà soát giá theo quý.',
        },
        {
          en: 'shortfall',
          ipa: '/ˈʃɔːrt.fɑːl/',
          vi: 'sự thiếu hụt (so với mục tiêu, dự toán)',
          example: 'Owing to a modest revenue shortfall, discretionary travel was paused until Q4.',
          exampleVi: 'Do sự thiếu hụt doanh thu nhẹ, các chuyến công tác không thiết yếu được tạm dừng đến Q4.',
        },
        {
          en: 'precedent',
          ipa: '/ˈpres.ə.dənt/',
          vi: 'tiền lệ (làm chuẩn mực tham chiếu cho tương lai)',
          example: 'In view of industry precedent, the mediator proposed a phased settlement.',
          exampleVi: 'Xét theo tiền lệ trong ngành, hòa giải viên đề xuất phương án dàn xếp theo từng giai đoạn.',
        },
      ],
      patterns: [
        {
          en: 'In light of [recent currency fluctuations] and a slight [shortfall], we froze non-essential hiring.',
          vi: 'Xét tới [biến động tỷ giá gần đây] và sự [thiếu hụt] nhẹ, chúng tôi tạm đóng băng tuyển dụng không thiết yếu.',
        },
        {
          en: 'Notwithstanding [the lack of precedent], the board backed the pilot.',
          vi: 'Bất chấp [việc chưa có tiền lệ], hội đồng vẫn ủng hộ chương trình thí điểm.',
        },
      ],
      pronunciation: [
        {
          sound: 'notwithstanding /ˌnɑːt.wɪθˈstæn.dɪŋ/ · precedent /ˈpres.ə.dənt/',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ · ˈpres.ə.dənt/',
          tip: {
            vi: 'Nhấn âm STAND trong "notwithstanding" và âm 1 PRES (ngắn, giống "press") trong "precedent".',
            en: 'Stress STAND in "notwithstanding" and the short PRES in "precedent" (PRES-uh-duhnt).',
          },
          example: 'notwithstanding · fluctuation · precedent',
        },
      ],
      audioLines: [
        'In light of recent audit findings, management revised its procurement guidelines immediately.',
        'Owing to a temporary staffing shortfall, weekend clinic hours shifted to appointments only.',
        'Notwithstanding fierce competition, the independent bookstore expanded its subscriber base.',
        'Prepositional frames keep complex context tight so your main point lands cleanly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và mở đầu 1 câu cập nhật công việc bằng "In light of..." hoặc "Notwithstanding...".',
          en: 'Listen to the 4 lines and record a work update opening with "In light of..." or "Notwithstanding...".',
        },
      ],
      voicePromptEn: 'In light of market fluctuations and a minor shortfall, we proceeded notwithstanding the lack of precedent.',
      voicePromptVi: 'Xét tới biến động thị trường và sự thiếu hụt nhẹ, chúng tôi vẫn tiến hành bất chấp việc chưa có tiền lệ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Cân bằng nghệ thuật danh từ hóa — Tránh "Zombie Nouns" rườm rà!',
        en: 'Day 5: Balancing nominalization — avoiding bloated "zombie nouns"!',
      },
    },
    {
      dayNumber: 5,
      slug: 'balancing-nominalization-avoiding-bloat',
      title: {
        vi: 'Cân bằng danh từ hóa: Khi nào sắc gọn, khi nào bị rườm rà ("Zombie Nouns")',
        en: 'Balancing Nominalization: Crisp Style vs. Bloat',
      },
      subtitle: {
        vi: 'conciseness, verbosity, clarity, punchy',
        en: 'Keep prose lean by avoiding empty "make a decision about" clutter',
      },
      goal: {
        vi: 'Nhận biết và cắt bỏ các "danh từ thây ma" (zombie nouns) thừa thãi như "conduct an investigation into" khi một động từ mạnh ("investigate") làm tốt hơn.',
        en: 'Spot and trim bloated "zombie nouns" like "undertake an evaluation of" when a direct verb ("evaluate") is stronger.',
      },
      intro: {
        vi: 'Danh từ hóa là con dao hai lưỡi! Dùng khéo thì câu C1 cực kỳ súc tích, nhưng lạm dụng kiểu "We made a decision to conduct a review of..." lại biến câu thành văn quan liêu nặng nề. Ngày 5 giúp bạn đạt sự cân bằng vàng giữa súc tích và sống động.',
        en: 'Nominalization is a precision tool, not a magic rule. Overusing weak verb + heavy noun pairs ("conducted an investigation of") bloats prose. Day 5 teaches you when to nominalize—and when to let strong verbs shine.',
      },
      vocab: [
        {
          en: 'conciseness',
          ipa: '/kənˈsaɪs.nəs/',
          vi: 'sự súc tích, ngắn gọn mà đầy đủ ý',
          example: 'True conciseness pairs abstract nouns with active verbs rather than empty fillers.',
          exampleVi: 'Sự súc tích thực thụ kết hợp danh từ trừu tượng với động từ chủ động thay vì từ đệm rỗng.',
        },
        {
          en: 'verbosity',
          ipa: '/vɜːrˈbɑː.sə.t̬i/',
          vi: 'tính dài dòng, rườm rà chữ nghĩa',
          example: 'Replacing "review" with "perform a review of" adds verbosity without adding meaning.',
          exampleVi: 'Thay "review" bằng "perform a review of" chỉ tăng sự dài dòng chứ không thêm nghĩa.',
        },
        {
          en: 'clarity',
          ipa: '/ˈkler.ə.t̬i/',
          vi: 'sự rõ ràng, mạch lạc dễ hiểu',
          example: 'Editing out redundant noun phrases restored clarity to the policy memo.',
          exampleVi: 'Lược bỏ các cụm danh từ dư thừa đã khôi phục sự rõ ràng cho bản ghi nhớ chính sách.',
        },
        {
          en: 'punchy',
          ipa: '/ˈpʌn.tʃi/',
          vi: 'gọn, mạnh, đánh trúng trọng tâm (văn phong, bài nói)',
          example: 'Good executives combine nominalized summaries with punchy action verbs.',
          exampleVi: 'Các nhà điều hành giỏi kết hợp tóm tắt danh từ hóa với các động từ hành động gọn mạnh.',
        },
      ],
      patterns: [
        {
          en: 'Bloated: We reached a [decision] to conduct an [assessment] of delays. · Punchy: We [decided] to [assess] the delays.',
          vi: 'Rườm rà: Chúng tôi đi tới quyết định tiến hành đánh giá... · Gọn mạnh: Chúng tôi [quyết định] [đánh giá] các trì hoãn.',
        },
      ],
      pronunciation: [
        {
          sound: 'conciseness /kənˈsaɪs.nəs/ · verbosity /vɜːrˈbɑː.sə.t̬i/',
          ipa: '/kənˈsaɪs.nəs · vɜːrˈbɑː.sə.t̬i/',
          tip: {
            vi: 'Nhấn âm SICE trong "conciseness" (/s/, không /z/) và BOS trong "verbosity".',
            en: 'Stress SICE in "conciseness" (ending with /s/ before "-ness") and BOS in "verbosity".',
          },
          example: 'conciseness · verbosity · clarity · punchy',
        },
      ],
      audioLines: [
        'Nominalization shines when it packages a whole previous idea as your new subject.',
        'For instance, "This rapid adoption strained support" beats repeating a ten-word backstory.',
        'By contrast, "made a determination regarding" is pure verbosity when "determined" works in one word.',
        'Always ask: does this noun tighten the argument for clarity, or bury the action under clutter?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và rút gọn câu "The team performed an analysis of customer feedback" cho thật gọn mạnh.',
          en: 'Listen to the 4 lines and trim "The team performed an analysis of customer feedback" into a punchy sentence.',
        },
      ],
      voicePromptEn: 'True conciseness eliminates verbosity so every memo stays punchy and preserves crystal clarity.',
      voicePromptVi: 'Sự súc tích thực thụ loại bỏ thói dài dòng để mọi bản ghi nhớ luôn gọn mạnh và giữ được độ rõ ràng sắc nét.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill nén câu dài thành tiêu đề điều hành súc tích trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill compressing wordy clauses into crisp executive statements!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week360-nominalization-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Nén câu dài bằng Danh từ hóa C1',
        en: 'Speed Drill: Compressing Wordy Clauses in 8 Seconds',
      },
      subtitle: {
        vi: 'consolidation, obsolescence, retention, realignment',
        en: 'Turn multi-clause explanations into sharp executive headlines',
      },
      goal: {
        vi: 'Phản xạ nhanh nén các câu miêu tả nhiều mệnh đề thành một câu C1 gọn ghẽ dùng danh từ hóa trong 8 giây.',
        en: 'Compress sprawling two-clause descriptions into crisp nominalized C1 sentences within 8 seconds.',
      },
      intro: {
        vi: 'Khi báo cáo nhanh cho sếp hoặc viết slide tóm tắt, bạn chỉ có vài giây để nói gọn ý cốt lõi. Bài Speed Drill hôm nay rèn kỹ năng biến mệnh đề dài thành danh từ chính xác.',
        en: 'When briefing executives or summarizing slides, conciseness wins attention. Today’s Speed Drill trains instant conversion from wordy clauses to tight nominalized sentences.',
      },
      vocab: [
        {
          en: 'consolidation',
          ipa: '/kənˌsɑː.ləˈdeɪ.ʃən/',
          vi: 'sự hợp nhất, tinh gọn gộp chung (nhiều hệ thống, công ty)',
          example: 'Tool consolidation cut licensing overlap by forty percent.',
          exampleVi: 'Việc hợp nhất công cụ đã cắt giảm bốn mươi phần trăm chi phí bản quyền trùng lặp.',
        },
        {
          en: 'obsolescence',
          ipa: '/ˌɑːb.səˈles.əns/',
          vi: 'sự lỗi thời, lạc hậu không còn dùng được',
          example: 'Rapid software obsolescence forces teams to budget for continuous retraining.',
          exampleVi: 'Sự lỗi thời nhanh của phần mềm buộc các đội ngũ phải dự trù ngân sách đào tạo lại liên tục.',
        },
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'tỷ lệ giữ chân (nhân sự, khách hàng)',
          example: 'Flexible mentoring significantly improved first-year employee retention.',
          exampleVi: 'Chương trình cố vấn linh hoạt cải thiện đáng kể tỷ lệ giữ chân nhân sự năm đầu.',
        },
        {
          en: 'realignment',
          ipa: '/ˌriː.əˈlaɪn.mənt/',
          vi: 'sự tái sắp xếp, điều chỉnh lại cho đồng bộ mục tiêu',
          example: 'Strategic realignment of regional territories ended internal price undercutting.',
          exampleVi: 'Việc tái phân chia địa bàn chiến lược đã chấm dứt tình trạng tự phá giá nội bộ.',
        },
      ],
      patterns: [
        {
          en: '[Vendor consolidation] and [territory realignment] drove higher [retention] despite hardware [obsolescence].',
          vi: 'Việc [hợp nhất nhà cung cấp] và [tái phân bổ địa bàn] đã thúc đẩy [tỷ lệ giữ chân] bất chấp [sự lỗi thời] phần cứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'obsolescence /ˌɑːb.səˈles.əns/ · consolidation /kənˌsɑː.ləˈdeɪ.ʃən/',
          ipa: '/ˌɑːb.səˈles.əns · kənˌsɑː.ləˈdeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm LES trong "obsolescence" (ob-suh-LES-uhns) và DAY trong "consolidation".',
            en: 'Stress LES in "obsolescence" (ob-suh-LES-uhns) and DAY in "consolidation".',
          },
          example: 'consolidation · obsolescence · retention · realignment',
        },
      ],
      audioLines: [
        'Instead of "Because we merged five overlapping vendors, bills dropped," say "Vendor consolidation lowered costs."',
        'Instead of "Tech becomes outdated fast, so we retrain often," say "Rapid obsolescence requires ongoing training."',
        'Nominalization gives your executive updates a clean headline feel.',
        'Try compressing each of the next three prompts in eight seconds or less.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, rút ngắn tối đa số từ mà vẫn giữ đủ ý.',
          en: 'Complete all 3 Speed Drill items within 8 seconds each, maximizing precision and minimizing filler words.',
        },
      ],
      voicePromptEn: 'Vendor consolidation and team realignment boosted retention even amid rapid technological obsolescence.',
      voicePromptVi: 'Việc hợp nhất nhà cung cấp và tái sắp xếp đội ngũ đã nâng cao tỷ lệ giữ chân ngay cả giữa lúc công nghệ nhanh lỗi thời.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thuyết trình bản tóm tắt tái cấu trúc Q4 với Phó Chủ tịch Priya!',
        en: 'Day 7: Role-play pitching a concise Q4 turnaround memo to VP Priya!',
      },
      speedDrill: [
        {
          id: 'w360-sd1',
          promptEn: 'Compress using nominalization: "Because we merged three overlapping databases, errors dropped sharply."',
          promptVi: 'Nén gọn bằng danh từ hóa: "Vì ta gộp ba cơ sở dữ liệu trùng lặp, lỗi giảm mạnh."',
          sampleAnswerEn: 'The consolidation of three overlapping databases sharply reduced errors.',
          sampleAnswerVi: 'Việc hợp nhất ba cơ sở dữ liệu trùng lặp đã giảm mạnh sai sót.',
          targetSeconds: 8,
        },
        {
          id: 'w360-sd2',
          promptEn: 'Compress using nominalization: "Even though staff opposed the idea at first, adoption happened quickly."',
          promptVi: 'Dùng "Notwithstanding" + danh từ hóa: "Dù nhân viên phản đối lúc đầu, việc áp dụng diễn ra rất nhanh."',
          sampleAnswerEn: 'Notwithstanding initial staff opposition, adoption accelerated rapidly.',
          sampleAnswerVi: 'Bất chấp sự phản đối ban đầu của nhân viên, việc áp dụng đã tăng tốc nhanh chóng.',
          targetSeconds: 8,
        },
        {
          id: 'w360-sd3',
          promptEn: 'Compress using nominalization: "Because customers left early, profits fell steadily."',
          promptVi: 'Nén câu dùng danh từ hóa: "Vì khách hàng rời bỏ sớm, lợi nhuận sụt giảm đều."',
          sampleAnswerEn: 'Early customer attrition led to the steady erosion of profits.',
          sampleAnswerVi: 'Tình trạng khách hàng rời bỏ sớm đã dẫn đến sự xói mòn lợi nhuận đều đặn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week360-executive-summary-pitch-roleplay',
      title: {
        vi: 'Nhập vai: Trình bày kế hoạch xoay chuyển Q4 cùng Phó Chủ tịch Priya',
        en: 'Role-Play: Pitching a Crisp Q4 Turnaround Memo',
      },
      subtitle: {
        vi: 'turnaround, attrition, optimization, benchmark',
        en: '6-turn executive review with VP Priya using concise nominalization',
      },
      goal: {
        vi: 'Vận dụng danh từ hóa ("erosion", "attrition", "optimization", "In light of...") để trình bày tóm tắt điều hành súc tích, không lan man.',
        en: 'Deliver a tight, nominalized executive turnaround briefing to VP Priya without redundant filler.',
      },
      intro: {
        vi: 'Phó Chủ tịch Priya chỉ có 5 phút giữa hai cuộc họp để nghe bạn tóm tắt phương án xoay chuyển kết quả Q4. Hãy dùng các cụm danh từ hóa chuẩn C1 để mọi luận điểm đi thẳng vào trọng tâm.',
        en: 'VP Priya has five minutes between board sessions to hear your Q4 turnaround plan. Use Week 360 nominalization frames so every insight lands cleanly.',
      },
      vocab: [
        {
          en: 'turnaround',
          ipa: '/ˈtɜːrn.ə.raʊnd/',
          vi: 'sự xoay chuyển cục diện, phục hồi từ suy giảm sang tăng trưởng',
          example: 'A credible turnaround depends on curbing churn before expanding ad spend.',
          exampleVi: 'Một cú xoay chuyển đáng tin cậy phụ thuộc vào việc kiềm chế rời bỏ trước khi tăng chi quảng cáo.',
        },
        {
          en: 'attrition',
          ipa: '/əˈtrɪʃ.ən/',
          vi: 'sự hao hụt, rời bỏ dần (nhân sự, khách hàng)',
          example: 'Rising customer attrition stemmed from slow onboarding during peak season.',
          exampleVi: 'Tỷ lệ khách hàng rời bỏ gia tăng bắt nguồn từ khâu hướng dẫn chậm trong mùa cao điểm.',
        },
        {
          en: 'optimization',
          ipa: '/ˌɑːp.tə.məˈzeɪ.ʃən/',
          vi: 'sự tối ưu hóa (quy trình, chi phí, hiệu suất)',
          example: 'Workflow optimization cut support wait times in half without extra headcount.',
          exampleVi: 'Việc tối ưu hóa quy trình làm việc giảm một nửa thời gian chờ hỗ trợ mà không cần tăng nhân sự.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'mức chuẩn đối chiếu, cột mốc đánh giá hiệu quả',
          example: 'Notwithstanding regional fluctuations, every branch met the Q4 retention benchmark.',
          exampleVi: 'Bất chấp biến động khu vực, mọi chi nhánh đều đạt mức chuẩn giữ chân khách hàng Q4.',
        },
      ],
      patterns: [
        {
          en: 'In light of [rising attrition], our [turnaround] prioritizes [workflow optimization] against clear Q4 [benchmarks].',
          vi: 'Xét tới [tỷ lệ hao hụt gia tăng], kế hoạch [xoay chuyển] của chúng ta ưu tiên [tối ưu hóa quy trình] theo các [mức chuẩn] Q4 rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'attrition /əˈtrɪʃ.ən/ · optimization /ˌɑːp.tə.məˈzeɪ.ʃən/',
          ipa: '/əˈtrɪʃ.ən · ˌɑːp.tə.məˈzeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm TRISH trong "attrition" và ZAY trong "optimization".',
            en: 'Stress TRISH in "attrition" and ZAY in "optimization".',
          },
          example: 'turnaround · attrition · optimization · benchmark',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'I have five minutes before the board call—what drove our Q3 margin dip?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Rising customer attrition and uneven resource allocation caused an erosion of net margins.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'Clear diagnosis. What is our turnaround lever for Q4 without inflating headcount?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'In light of recent support bottlenecks, workflow optimization and tool consolidation will cut response delays.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'And how confident are you in feasibility given regional demand swings?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Notwithstanding currency fluctuations, early pilots already exceed our Q4 retention benchmark.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt trình bày ngắn gọn với Phó Chủ tịch Priya và ghi âm bài tóm tắt 3 câu không dùng từ đệm thừa.',
          en: 'Complete all 6 turns with VP Priya and record a 3-sentence executive recap free of bloated filler.',
        },
      ],
      voicePromptEn: 'In light of rising attrition, workflow optimization and consolidation will deliver a measurable Q4 turnaround.',
      voicePromptVi: 'Xét tới tỷ lệ rời bỏ gia tăng, việc tối ưu hóa quy trình và hợp nhất công cụ sẽ tạo ra bước xoay chuyển Q4 đo lường được.',
      nextDayTeaser: {
        vi: 'Tuần 361: Mệnh đề phân từ nâng cao & Cấu trúc tuyệt đối (Absolute Clauses) chuẩn C1!',
        en: 'Week 361: Advanced Participle & Absolute Clauses for Sophisticated C1 Flow!',
      },
      rolePlay: {
        scenario: {
          vi: 'Thuyết trình nhanh kế hoạch xoay chuyển Q4 trong 5 phút cùng Phó Chủ tịch Priya.',
          en: 'Five-minute Q4 turnaround memo briefing with VP Priya.',
        },
        partnerName: 'Priya',
        learnerRole: 'Giám đốc Chiến lược Tăng trưởng (Growth Strategy Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Give me the headline version—why did Q3 net margins slide despite steady top-line sales?',
            vi: 'Nói bản tóm tắt tiêu đề cho tôi—tại sao biên lợi nhuận ròng Q3 trượt dốc dù doanh số đầu vào vẫn đều?',
          },
          {
            speaker: 'learner',
            en: 'A spike in customer attrition and uneven ad allocation led to the steady erosion of net margins.',
            vi: 'Sự tăng vọt tỷ lệ khách hàng rời bỏ và việc phân bổ quảng cáo thiếu đồng đều đã dẫn tới sự xói mòn biên lợi nhuận ròng.',
            hint: {
              vi: 'Dùng các danh từ hóa "attrition", "allocation", và "erosion".',
              en: 'Use nominalizations "attrition", "allocation", and "erosion".',
            },
          },
          {
            speaker: 'partner',
            en: 'Makes sense. What concrete turnaround plan do we have that avoids heavy new spending?',
            vi: 'Hợp lý đấy. Ta có kế hoạch xoay chuyển cụ thể nào mà không phải chi mới quá nặng tay không?',
          },
          {
            speaker: 'learner',
            en: 'In light of onboarding delays, our turnaround pairs workflow optimization with software consolidation.',
            vi: 'Xét tới sự chậm trễ khâu hướng dẫn mới, phương án xoay chuyển của ta kết hợp tối ưu hóa quy trình với hợp nhất phần mềm.',
            hint: {
              vi: 'Mở đầu bằng "In light of...", kết hợp "turnaround", "optimization", và "consolidation".',
              en: 'Open with "In light of..." and pair "turnaround", "optimization", and "consolidation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Are there regional risks that could undermine this plan’s viability?',
            vi: 'Có rủi ro khu vực nào có thể làm suy yếu tính khả thi lâu dài của kế hoạch này không?',
          },
          {
            speaker: 'learner',
            en: 'Notwithstanding currency fluctuations, pilot branches already hit our Q4 retention benchmark.',
            vi: 'Bất chấp biến động tỷ giá, các chi nhánh thí điểm đã đạt mức chuẩn giữ chân khách hàng Q4 rồi.',
            hint: {
              vi: 'Dùng "Notwithstanding...", "fluctuations", và "retention benchmark".',
              en: 'Use "Notwithstanding...", "fluctuations", and "retention benchmark".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_361 = buildWeekLessons({
  weekNumber: 361,
  level: 'Level B2→C1',
  weekTitleVi: 'Mệnh đề phân từ nâng cao & Cấu trúc tuyệt đối (Absolute Clauses)',
  weekTitleEn: 'Advanced Participle & Absolute Clauses',
  days: [
    {
      dayNumber: 1,
      slug: 'present-past-participle-fronting',
      title: {
        vi: 'Mệnh đề phân từ V-ing & V3 đặt đầu câu tạo nhịp văn C1',
        en: 'Fronted Present & Past Participle Clauses',
      },
      subtitle: {
        vi: 'Recognizing the risk, ... / Driven by rising costs, ...',
        en: 'Combine reason, condition, and action into one fluid sentence',
      },
      goal: {
        vi: 'Dùng mệnh đề phân từ hiện tại (V-ing) cho nghĩa chủ động và quá khứ phân từ (V3) cho nghĩa bị động ở đầu câu để loại bỏ các liên từ lặp lại.',
        en: 'Front active V-ing and passive past-participle clauses to fuse cause, timing, and action into sleek C1 sentences.',
      },
      intro: {
        vi: 'Thay vì mở câu lặp đi lặp lại bằng "Because they recognized..." hoặc "Since it was spurred by...", văn phong C1 bắt đầu trực tiếp bằng phân từ: "Recognizing the risk, the board..." hoặc "Spurred by rising demand, suppliers..." Tuần 361 kết thúc chặng B2→C1 bằng nghệ thuật nối câu uyển chuyển nhất.',
        en: 'Instead of repeating "Because they recognized..." or "Because it was driven by...", C1 speakers open straight with participles: "Recognizing the risk..." or "Spurred by demand..." Week 361 completes your B2→C1 grammar toolkit with effortless sentence flow.',
      },
      vocab: [
        {
          en: 'prompted',
          ipa: '/ˈprɑːmp.tɪd/',
          vi: 'bị thúc đẩy, thôi thúc (hành động bởi nguyên nhân nào đó)',
          example: 'Prompted by tighter privacy rules, developers redesigned the permission screen.',
          exampleVi: 'Được thúc đẩy bởi quy định bảo mật chặt hơn, các lập trình viên đã thiết kế lại màn hình cấp quyền.',
        },
        {
          en: 'spurred',
          ipa: '/spɜːrd/',
          vi: 'được kích thích, tiếp động lực tăng tốc',
          example: 'Spurred by lower battery costs, municipal transit agencies accelerated fleet electrification.',
          exampleVi: 'Được tiếp lực bởi chi phí pin giảm, các cơ quan giao thông đô thị đã đẩy nhanh điện hóa đội xe.',
        },
        {
          en: 'compelled',
          ipa: '/kəmˈpeld/',
          vi: 'bị buộc phải (hành động do áp lực thực tế hoặc đạo đức)',
          example: 'Feeling compelled to respond swiftly, the spokesperson issued a transparent timeline.',
          exampleVi: 'Cảm thấy cần thiết phải phản hồi nhanh chóng, người phát ngôn đã công bố lộ trình minh bạch.',
        },
        {
          en: 'reassess',
          ipa: '/ˌriː.əˈses/',
          vi: 'đánh giá lại, xem xét lại từ đầu',
          example: 'Recognizing shifting buyer habits, retailers began to reassess flagship store sizes.',
          exampleVi: 'Nhận thấy thói quen mua sắm thay đổi, các nhà bán lẻ bắt đầu đánh giá lại quy mô cửa hàng chủ lực.',
        },
      ],
      patterns: [
        {
          en: '[Recognizing] the shift early, leadership decided to [reassess] its regional footprint.',
          vi: '[Nhận ra] sự dịch chuyển sớm, ban lãnh đạo quyết định [đánh giá lại] sự hiện diện khu vực.',
        },
        {
          en: '[Spurred by] steady adoption and [prompted by] feedback, the team expanded support.',
          vi: '[Được tiếp đà bởi] tỷ lệ tiếp nhận đều và [thúc đẩy bởi] phản hồi, đội ngũ đã mở rộng hỗ trợ.',
        },
      ],
      pronunciation: [
        {
          sound: 'prompted /ˈprɑːmp.tɪd/ · spurred /spɜːrd/ · reassess /ˌriː.əˈses/',
          ipa: '/ˈprɑːmp.tɪd · spɜːrd · ˌriː.əˈses/',
          tip: {
            vi: 'Đọc gọn âm /d/ cuối "spurred" (1 âm tiết) và nhấn âm 3 SESS trong "reassess" (ree-uh-SES).',
            en: 'Keep "spurred" a single clean syllable ending in /d/ and stress SESS in "reassess" (ree-uh-SES).',
          },
          example: 'prompted · spurred · compelled · reassess',
        },
      ],
      audioLines: [
        'Recognizing the supply bottleneck early, operations secured secondary regional warehouses.',
        'Spurred by surging energy prices, manufacturers invested heavily in heat-recovery systems.',
        'Prompted by candid customer surveys, product leads decided to reassess annual pricing tiers.',
        'Use V-ing when the main subject performs the action, and a past participle when the subject is acted upon.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và ghép 2 ý "Because I felt inspired by the talk, I revised my plan" bằng phân từ quá khứ ở đầu câu.',
          en: 'Listen to the 4 lines and merge "Because I was inspired by the talk, I revised my plan" with a fronted past participle.',
        },
      ],
      voicePromptEn: 'Spurred by shifting demand and prompted by honest feedback, we chose to reassess our roadmap.',
      voicePromptVi: 'Được tiếp lực bởi nhu cầu dịch chuyển và thúc đẩy bởi phản hồi thẳng thắn, chúng tôi quyết định đánh giá lại lộ trình.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phân từ hoàn thành ("Having analyzed...", "Having been briefed...") + Quiz nghe!',
        en: 'Day 2: Perfect participles ("Having analyzed...", "Having been briefed...") plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'perfect-participle-having-done',
      title: {
        vi: 'Phân từ hoàn thành: Having done & Having been + V3',
        en: 'Perfect Participles for Clear Sequence: Having Analyzed...',
      },
      subtitle: {
        vi: 'Having reviewed..., Having been warned..., Not having received...',
        en: 'Signal clearly that one action finished before the next began',
      },
      goal: {
        vi: 'Nghe hiểu và sử dụng "Having + V3" (chủ động) và "Having been + V3" (bị động) để nhấn mạnh hành động đã hoàn tất trước khi hành động chính diễn ra.',
        en: 'Hear and produce "Having + past participle" and "Having been + past participle" to mark clear sequence and completed preparation.',
      },
      intro: {
        vi: 'Khi muốn nhấn mạnh rằng việc A đã làm xong trọn vẹn rồi mới dẫn tới bước B ("Sau khi đã phân tích kỹ toàn bộ hồ sơ, hội đồng mới ra phán quyết"), tiếng Anh C1 dùng "Having analyzed..." hoặc dạng bị động "Having been briefed...". Hôm nay bạn luyện nghe và làm quiz 3 câu.',
        en: 'When sequence matters—showing one task was fully completed before the next decision—C1 speakers use "Having + past participle" or passive "Having been + past participle". Today features listening practice and a 3-item quiz.',
      },
      vocab: [
        {
          en: 'exhaustive',
          ipa: '/ɪɡˈzɔː.stɪv/',
          vi: 'toàn diện, thấu đáo, không bỏ sót chi tiết nào',
          example: 'Having conducted an exhaustive review, the panel cleared the vaccine for Phase Three.',
          exampleVi: 'Sau khi tiến hành rà soát toàn diện, hội đồng đã cấp phép vắc-xin bước vào Giai đoạn Ba.',
        },
        {
          en: 'briefing',
          ipa: '/ˈbriː.fɪŋ/',
          vi: 'buổi báo cáo tóm tắt, cung cấp thông tin trọng tâm',
          example: 'Having received a concise briefing, the envoy entered negotiations fully prepared.',
          exampleVi: 'Sau khi nhận bản báo cáo tóm tắt súc tích, đặc phái viên bước vào đàm phán với sự chuẩn bị đầy đủ.',
        },
        {
          en: 'preliminary',
          ipa: '/prɪˈlɪm.ə.ner.i/',
          vi: 'sơ bộ, ban đầu, mở đường trước khi chính thức',
          example: 'Having been validated in preliminary trials, the sensor moved to field deployment.',
          exampleVi: 'Sau khi được xác thực trong các thử nghiệm sơ bộ, cảm biến đã chuyển sang triển khai thực địa.',
        },
        {
          en: 'subsequent',
          ipa: '/ˈsʌb.sə.kwənt/',
          vi: 'tiếp theo sau đó, kế tiếp',
          example: 'Not having resolved the licensing dispute early, the firm faced subsequent delays.',
          exampleVi: 'Do đã không giải quyết sớm tranh chấp bản quyền, công ty đối mặt với các trì hoãn tiếp theo sau đó.',
        },
      ],
      patterns: [
        {
          en: 'Having completed an [exhaustive] [preliminary] check, the team avoided [subsequent] rework.',
          vi: 'Sau khi đã hoàn tất bước kiểm tra [sơ bộ] [toàn diện], đội ngũ đã tránh được việc làm lại [tiếp theo sau đó].',
        },
        {
          en: 'Having been given a clear [briefing], directors voted without hesitation.',
          vi: 'Sau khi đã được nghe [báo cáo tóm tắt] rõ ràng, các giám đốc bỏ phiếu không chút do dự.',
        },
      ],
      pronunciation: [
        {
          sound: 'exhaustive /ɪɡˈzɔː.stɪv/ · preliminary /prɪˈlɪm.ə.ner.i/',
          ipa: '/ɪɡˈzɔː.stɪv · prɪˈlɪm.ə.ner.i/',
          tip: {
            vi: 'Chữ "h" trong "exhaustive" câm (ig-ZAW-stiv); nhấn âm LIM trong "preliminary".',
            en: 'Keep the "h" silent in "exhaustive" (ig-ZAW-stiv) and stress LIM in "preliminary".',
          },
          example: 'exhaustive · preliminary · subsequent',
        },
      ],
      audioLines: [
        'Having spent three months conducting exhaustive interviews, the researchers uncovered an unexpected trend.',
        'Having been briefed on the preliminary data, investors asked sharp questions about cash burn.',
        'Not having secured local permits in advance, the contractor suffered subsequent fines.',
        'Starting with "Having" or "Having been" instantly clarifies which step happened first.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu trắc nghiệm và kể 1 việc bạn làm xong trước khi bắt đầu buổi học hôm nay bằng "Having...".',
          en: 'Listen to the 4 lines, complete the 3-item quiz, and describe one task you finished earlier today using "Having...".',
        },
      ],
      voicePromptEn: 'Having completed an exhaustive preliminary briefing, we prevented subsequent misunderstandings.',
      voicePromptVi: 'Sau khi đã hoàn tất buổi báo cáo tóm tắt sơ bộ toàn diện, chúng tôi đã ngăn ngừa được các hiểu lầm về sau.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bẫy ngữ pháp C1 — Tránh lỗi phân từ lơ lửng (Dangling Participles)!',
        en: 'Day 3: C1 accuracy check — eliminating dangling participles!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng câu sử dụng phân từ hoàn thành và chọn ý diễn giải chính xác.',
          en: 'Listen to each perfect-participle sentence and select the accurate interpretation.',
        },
        items: [
          {
            id: 'w361-d2-q1',
            audioText: 'Having spent three months conducting exhaustive interviews, the researchers uncovered an unexpected trend.',
            question: {
              vi: 'Trình tự thời gian nào được diễn tả trong câu này?',
              en: 'What sequence of events is expressed in this sentence?',
            },
            options: [
              'The researchers published the trend before doing interviews',
              'They completed three months of thorough interviews first, then found the trend',
              'They canceled interviews after one unexpected survey',
              'Another agency interviewed the researchers afterwards',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Having spent three months..." khẳng định quá trình phỏng vấn toàn diện diễn ra trọn vẹn trước khi họ phát hiện xu hướng.',
              en: '"Having spent..." shows the three-month exhaustive interviews were completed before uncovering the trend.',
            },
          },
          {
            id: 'w361-d2-q2',
            audioText: 'Having been briefed on the preliminary data, investors asked sharp questions about cash burn.',
            question: {
              vi: 'Ai là người được báo cáo tóm tắt dữ liệu sơ bộ?',
              en: 'Who received the briefing on the preliminary data?',
            },
            options: [
              'The investors',
              'The customer support team',
              'External regulators',
              'Software contractors',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Chủ ngữ ngay sau dấu phẩy là "investors", khớp với cụm bị động "Having been briefed...".',
              en: 'The subject immediately following the comma is "investors", matching passive "Having been briefed".',
            },
          },
          {
            id: 'w361-d2-q3',
            audioText: 'Not having secured local permits in advance, the contractor suffered subsequent fines.',
            question: {
              vi: 'Nguyên nhân nào dẫn tới các khoản phạt sau đó của nhà thầu?',
              en: 'What caused the contractor’s subsequent fines?',
            },
            options: [
              'Using overly expensive building materials',
              'Failing to obtain local permits ahead of time',
              'Completing construction three weeks early',
              'Filing preliminary blueprints in two offices',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Not having secured local permits in advance" nghĩa là đã không xin giấy phép địa phương trước khi làm.',
              en: '"Not having secured... in advance" means failing to obtain the local permits beforehand.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'avoiding-dangling-participles',
      title: {
        vi: 'Tránh lỗi phân từ lơ lửng (Dangling Participles) để câu chuẩn xác',
        en: 'Subject Alignment & Eliminating Dangling Participles',
      },
      subtitle: {
        vi: 'ambiguity, coherent, align, disjointed',
        en: 'Ensure the noun right after the comma matches the participle’s actor',
      },
      goal: {
        vi: 'Phát hiện và sửa triệt để lỗi "phân từ lơ lửng" (khi chủ ngữ sau dấu phẩy không phải chủ thể thực hiện hành động trong mệnh đề phân từ).',
        en: 'Spot and fix dangling modifiers by ensuring the subject immediately following the comma is the true doer of the participle.',
      },
      intro: {
        vi: 'Hãy thử đọc câu sai kinh điển này: "Having reviewed the draft, the budget errors became obvious." — Nghe như thể... "lỗi ngân sách" biết tự đi đọc bản thảo vậy! Đây là lỗi Dangling Participle rất hay gặp khi viết C1. Ngày 3 giúp bạn chỉnh câu chuẩn xác tuyệt đối.',
        en: 'Compare: "Having reviewed the draft, the budget errors became obvious"—grammatically, that implies the errors read the draft! Day 3 trains you to align your subject cleanly and eliminate dangling participles.',
      },
      vocab: [
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bəˈɡjuː.ə.t̬i/',
          vi: 'sự mơ hồ, nhập nhằng có thể hiểu nhiều nghĩa',
          example: 'Aligning participle subjects removes unintended ambiguity from legal drafts.',
          exampleVi: 'Căn chỉnh đúng chủ ngữ mệnh đề phân từ giúp loại bỏ sự mơ hồ ngoài ý muốn khỏi bản thảo pháp lý.',
        },
        {
          en: 'coherent',
          ipa: '/koʊˈhɪr.ənt/',
          vi: 'mạch lạc, chặt chẽ, liên kết hợp lý',
          example: 'Careful subject placement keeps multi-clause reports coherent and effortless to scan.',
          exampleVi: 'Đặt đúng vị trí chủ ngữ giúp các báo cáo nhiều mệnh đề luôn mạch lạc và dễ đọc lướt.',
        },
        {
          en: 'align',
          ipa: '/əˈlaɪn/',
          vi: 'căn chỉnh cho khớp, đồng bộ với nhau',
          example: 'Always align the subject after the comma with the actor implied by the opening verb.',
          exampleVi: 'Luôn căn chỉnh chủ ngữ sau dấu phẩy khớp với chủ thể được hàm ý bởi động từ mở đầu.',
        },
        {
          en: 'disjointed',
          ipa: '/dɪsˈdʒɔɪn.t̬ɪd/',
          vi: 'rời rạc, thiếu gắn kết, lủng củng',
          example: 'Dangling modifiers make otherwise smart arguments feel disjointed and rushed.',
          exampleVi: 'Cụm bổ nghĩa lơ lửng khiến những lập luận vốn thông minh trở nên rời rạc và vội vàng.',
        },
      ],
      patterns: [
        {
          en: 'Dangling: Walking into the room, the slides looked blurry. · [Coherent]: Walking into the room, [we noticed] the slides looked blurry.',
          vi: 'Lơ lửng: Bước vào phòng, các trang chiếu trông mờ... · [Mạch lạc]: Bước vào phòng, [chúng tôi nhận thấy] các trang chiếu trông mờ.',
          note: {
            vi: 'Mẹo kiểm tra nhanh: lấy chủ ngữ sau dấu phẩy ghép vào đầu câu xem có hợp lý về nghĩa không.',
            en: 'Quick test: read the subject right after the comma as the actor of the opening "-ing" or "-ed" verb.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity /ˌæm.bəˈɡjuː.ə.t̬i/ · coherent /koʊˈhɪr.ənt/',
          ipa: '/ˌæm.bəˈɡjuː.ə.t̬i · koʊˈhɪr.ənt/',
          tip: {
            vi: 'Nhấn âm GYOO trong "ambiguity" (am-bih-GYOO-uh-tee) và HERE trong "coherent".',
            en: 'Stress GYOO in "ambiguity" (am-bih-GYOO-uh-tee) and HERE in "coherent".',
          },
          example: 'ambiguity · coherent · align · disjointed',
        },
      ],
      audioLines: [
        'If you write, "Driven by tight deadlines, the report omitted key citations," the report sounds alive.',
        'Instead, align the actor cleanly: "Driven by tight deadlines, the analysts omitted key citations."',
        'Fixing dangling participles eliminates subtle ambiguity and keeps prose coherent.',
        'Never leave an opening participle orphaned from the true subject after the comma.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và sửa câu sai sau thành đúng: "Analyzing the survey, three clear patterns emerged."',
          en: 'Listen to the 4 lines and fix this dangling sentence aloud: "Analyzing the survey, three clear patterns emerged."',
        },
      ],
      voicePromptEn: 'Aligning participle subjects eliminates ambiguity so complex paragraphs stay coherent rather than disjointed.',
      voicePromptVi: 'Căn chỉnh đúng chủ ngữ mệnh đề phân từ giúp loại bỏ sự mơ hồ để các đoạn văn phức tạp luôn mạch lạc thay vì rời rạc.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cấu trúc tuyệt đối (Absolute Clauses): "The deadline looming...", "All things considered..."!',
        en: 'Day 4: Classic Absolute Clauses: "The deadline looming...", "All things considered..."!',
      },
    },
    {
      dayNumber: 4,
      slug: 'nominative-absolute-clauses-with-without',
      title: {
        vi: 'Cấu trúc tuyệt đối (Absolute Clauses): The deadline looming, ...',
        en: 'Classic Absolute Clauses: Independent Framing at C1',
      },
      subtitle: {
        vi: 'The deadline looming, ... / That said, ... / All things considered, ...',
        en: 'Introduce a separate subject in an opening modifier without errors',
      },
      goal: {
        vi: 'Dùng Cấu trúc tuyệt đối ([Danh từ riêng] + [Phân từ / Tính từ]) khi chủ ngữ của bối cảnh khác với chủ ngữ của mệnh đề chính.',
        en: 'Use nominative absolute clauses ([Noun] + [Participle/Adjective]) smoothly whenever the background scene has its own distinct subject.',
      },
      intro: {
        vi: 'Nếu hai vế có hai chủ ngữ khác nhau mà vẫn muốn nối mượt kiểu phân từ thì sao? Bạn giữ nguyên danh từ chủ thể ở vế đầu trước phân từ! Ví dụ: "The contract signed, both teams celebrated." ("The contract" là chủ thể riêng, không còn bị lỗi lơ lửng!). Đây là cấu trúc tuyệt đối cực kỳ đẳng cấp ở trình độ C1.',
        en: 'What if the opening scene has a different subject from the main clause? Keep that noun right inside the opening phrase! "The contract signed, both teams celebrated" is a classic C1 absolute clause—grammatically spotless and stylistically crisp.',
      },
      vocab: [
        {
          en: 'looming',
          ipa: '/ˈluː.mɪŋ/',
          vi: 'đang đến gần, lù lù xuất hiện (hạn chót, khủng hoảng)',
          example: 'The Q4 deadline looming, engineering froze non-essential feature requests.',
          exampleVi: 'Hạn chót Q4 đang kề cận, bộ phận kỹ thuật tạm đóng băng các yêu cầu tính năng không thiết yếu.',
        },
        {
          en: 'prevailing',
          ipa: '/prɪˈveɪ.lɪŋ/',
          vi: 'đang thịnh hành, chiếm ưu thế ở thời điểm hiện tại',
          example: 'Prevailing uncertainty aside, hiring in clean tech remained surprisingly steady.',
          exampleVi: 'Gác sang một bên sự bất định hiện hành, tuyển dụng trong mảng công nghệ sạch vẫn ổn định đáng ngạc nhiên.',
        },
        {
          en: 'deadlock',
          ipa: '/ˈded.lɑːk/',
          vi: 'thế bế tắc hoàn toàn không tiến triển',
          example: 'The funding deadlock broken, municipal repairs resumed early Monday.',
          exampleVi: 'Thế bế tắc ngân sách được tháo gỡ, công tác sửa chữa đô thị nối lại ngay sáng thứ Hai.',
        },
        {
          en: 'intact',
          ipa: '/ɪnˈtækt/',
          vi: 'nguyên vẹn, không bị sứt mẻ hay hư hại',
          example: 'Core safeguards intact, the pilot expanded safely to three additional cities.',
          exampleVi: 'Các chốt chặn cốt lõi còn nguyên vẹn, chương trình thí điểm mở rộng an toàn sang ba thành phố nữa.',
        },
      ],
      patterns: [
        {
          en: '[The Q4 deadline looming], the committee opted to freeze scope.',
          vi: '[Hạn chót Q4 đang đến gần], ủy ban quyết định đóng băng phạm vi công việc.',
        },
        {
          en: '[The deadlock broken] and [core safeguards intact], both sides signed the memorandum.',
          vi: '[Thế bế tắc được tháo gỡ] và [các chốt chặn vẫn nguyên vẹn], hai bên ký biên bản ghi nhớ.',
        },
      ],
      pronunciation: [
        {
          sound: 'prevailing /prɪˈveɪ.lɪŋ/ · intact /ɪnˈtækt/',
          ipa: '/prɪˈveɪ.lɪŋ · ɪnˈtækt/',
          tip: {
            vi: 'Nhấn âm VAIL trong "prevailing" và TACT trong "intact"; nghỉ phẩy nhẹ sau cụm tuyệt đối trước khi đọc mệnh đề chính.',
            en: 'Stress VAIL in "prevailing" and TACT in "intact"; pause briefly at the comma after the absolute clause.',
          },
          example: 'looming · prevailing · deadlock · intact',
        },
      ],
      audioLines: [
        'The holiday rush looming, logistics managers locked in extra cargo capacity early.',
        'Budget disagreements resolved, the steering team approved Phase Two unanimously.',
        'All things considered, keeping core protections intact outweighed minor speed gains.',
        'Because the absolute noun stands right inside the opener, there is zero subject confusion.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự đặt 1 câu cấu trúc tuyệt đối về công việc hoặc thời tiết: "The rain stopping, ..." hoặc "The slides finalized, ..."',
          en: 'Listen to the 4 lines and record your own absolute clause opening with a distinct noun, e.g., "The slides finalized, ..."',
        },
      ],
      voicePromptEn: 'The launch deadline looming and core safeguards intact, the team broke the deadlock in one afternoon.',
      voicePromptVi: 'Hạn chót ra mắt đang kề cận trong khi các chốt chặn cốt lõi vẫn nguyên vẹn, đội ngũ đã phá vỡ thế bế tắc chỉ trong một buổi chiều.',
      nextDayTeaser: {
        vi: 'Ngày 5: Cấu trúc tuyệt đối với "With + danh từ + V-ing/V3/tính từ" trong phân tích thời sự!',
        en: 'Day 5: "With + noun + participle/adjective" absolutes for vivid journalism and briefings!',
      },
    },
    {
      dayNumber: 5,
      slug: 'with-prepositional-absolutes-vivid-detail',
      title: {
        vi: 'Cấu trúc tuyệt đối với "With + Danh từ + Phân từ" sinh động',
        en: 'Prepositional Absolutes: "With Inflation Cooling..."',
      },
      subtitle: {
        vi: 'With + noun + V-ing / V3 / adj, ... / Without + noun + V-ing',
        en: 'Paint multi-factor context in journalism, economics, and storytelling',
      },
      goal: {
        vi: 'Sử dụng nhuần nhuyễn "With + danh từ + V-ing/V3/tính từ" để mô tả đồng thời nhiều yếu tố bối cảnh trong một câu nói hay bài viết C1.',
        en: 'Use "With + noun + participle/adjective" smoothly to layer simultaneous background conditions in C1 briefings and commentary.',
      },
      intro: {
        vi: 'Đọc báo kinh tế quốc tế (như The Economist hay Financial Times) hay nghe bản tin thời sự, bạn sẽ gặp cấu trúc này liên tục: "With inflation cooling and travel demand surging, airlines..." Thêm chữ "With" vào trước cụm tuyệt đối giúp câu nghe tự nhiên, mềm mại hơn rất nhiều trong văn nói lẫn báo chí.',
        en: 'Pick up any top-tier news briefing and you will hear: "With inflation cooling and bookings surging, carriers..." Adding "With" before an absolute phrase makes multi-factor context flow effortlessly in both speech and prose.',
      },
      vocab: [
        {
          en: 'stalled',
          ipa: '/stɔːld/',
          vi: 'bị đình trệ, khựng lại giữa chừng',
          example: 'With peace talks stalled, energy analysts braced for another volatile quarter.',
          exampleVi: 'Khi các cuộc đàm phán bị đình trệ, giới phân tích năng lượng chuẩn bị tâm lý cho một quý biến động nữa.',
        },
        {
          en: 'surging',
          ipa: '/ˈsɜːr.dʒɪŋ/',
          vi: 'tăng vọt, dâng trào mạnh mẽ',
          example: 'With grid demand surging and reserve margins thin, utilities urged peak-hour conservation.',
          exampleVi: 'Khi nhu cầu lưới điện tăng vọt và biên dự phòng mỏng, các công ty điện kêu gọi tiết kiệm giờ cao điểm.',
        },
        {
          en: 'buoyed',
          ipa: '/ˈbɔɪd/',
          vi: 'được nâng đỡ, tiếp sức phấn khởi (tinh thần, thị trường)',
          example: 'Buoyed by steady exports, small manufacturers expanded hiring.',
          exampleVi: 'Được nâng đỡ bởi xuất khẩu ổn định, các nhà sản xuất nhỏ đã mở rộng tuyển dụng.',
        },
        {
          en: 'unabated',
          ipa: '/ˌʌn.əˈbeɪ.t̬ɪd/',
          vi: 'không hề thuyên giảm, vẫn giữ nguyên cường độ mạnh',
          example: 'With urban construction continuing unabated, acoustic standards grew stricter.',
          exampleVi: 'Khi xây dựng đô thị vẫn tiếp diễn không hề thuyên giảm, các tiêu chuẩn chống ồn trở nên khắt khe hơn.',
        },
      ],
      patterns: [
        {
          en: 'With [supply costs surging] and [negotiations stalled], small firms—[buoyed] only by loyal clients—trimmed expansion.',
          vi: 'Khi [chi phí nguồn cung tăng vọt] và [đàm phán đình trệ], các doanh nghiệp nhỏ—chỉ [được nâng đỡ] bởi khách quen—đã thu hẹp mở rộng.',
        },
        {
          en: 'With pressure continuing [unabated], early planning remains essential.',
          vi: 'Khi áp lực vẫn tiếp diễn [không thuyên giảm], việc lập kế hoạch sớm vẫn thiết yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'buoyed /bɔɪd/ · unabated /ˌʌn.əˈbeɪ.t̬ɪd/',
          ipa: '/bɔɪd · ˌʌn.əˈbeɪ.t̬ɪd/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ, "buoyed" đọc là /bɔɪd/ (vần với "toyed", không đọc /buː/), và nhấn âm BAY trong "unabated".',
            en: 'In US English, pronounce "buoyed" as /bɔɪd/ (rhyming with "toyed") and stress BAY in "unabated".',
          },
          example: 'stalled · surging · buoyed · unabated',
        },
      ],
      audioLines: [
        'With interest rates stabilizing and consumer sentiment improving, retail forecasts turned cautiously optimistic.',
        'By contrast, with freight negotiations stalled, manufacturers kept inventory buffers high.',
        'Buoyed by record pre-orders, the clean-tech startup accelerated factory tooling.',
        'Even with coastal heat continuing unabated, grid backups prevented summer blackouts.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu bản tin mẫu và tự nói 1 câu nhận định xu hướng hiện tại mở đầu bằng "With..."',
          en: 'Listen to the 4 news-style lines and record one current-trend observation opening with "With..."',
        },
      ],
      voicePromptEn: 'With costs surging and talks stalled, firms—buoyed by loyal users—kept growth unabated.',
      voicePromptVi: 'Khi chi phí tăng vọt và đàm phán đình trệ, các doanh nghiệp—nhờ khách hàng trung thành nâng đỡ—vẫn giữ đà tăng không thuyên giảm.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill ghép hai câu rời rạc thành câu phân từ / tuyệt đối mượt mà trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill fusing choppy sentences into flowing participle & absolute clauses!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week361-participle-absolute-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Nối câu mượt bằng Phân từ & Cấu trúc tuyệt đối',
        en: 'Speed Drill: Synthesizing Choppy Clauses in 8 Seconds',
      },
      subtitle: {
        vi: 'synthesize, seamless, cadence, articulate',
        en: 'Merge two flat sentences into one fluid C1 sentence on cue',
      },
      goal: {
        vi: 'Phản xạ nhanh nối hai câu đơn rời rạc thành một câu C1 uyển chuyển dùng mệnh đề phân từ, phân từ hoàn thành hoặc cấu trúc tuyệt đối trong 8 giây.',
        en: 'Fuse two choppy sentences into one seamless C1 participle or absolute structure within 8 seconds.',
      },
      intro: {
        vi: 'Điểm khác biệt rõ nhất giữa B2 và C1 nằm ở nhịp nối câu (cadence). Thay vì nói từng câu ngắn ngắt quãng, bài Speed Drill hôm nay giúp bạn gộp ý mượt mà chỉ trong 8 giây.',
        en: 'Sentence cadence separates solid B2 from effortless C1. Instead of delivering choppy two-sentence pairs, today’s Speed Drill trains you to fuse them smoothly in 8 seconds.',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp, kết hợp nhiều nguồn ý thành một khối mạch lạc',
          example: 'Having synthesized three regional studies, the panel issued unified guidelines.',
          exampleVi: 'Sau khi đã tổng hợp ba nghiên cứu khu vực, hội đồng ban hành bộ hướng dẫn thống nhất.',
        },
        {
          en: 'seamless',
          ipa: '/ˈsiːm.ləs/',
          vi: 'liền mạch, trơn tru không có vết nối gượng gạo',
          example: 'Participle openers create seamless transitions between background and action.',
          exampleVi: 'Mở câu bằng phân từ tạo ra sự chuyển tiếp liền mạch giữa bối cảnh và hành động.',
        },
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu lên xuống tự nhiên của câu văn, giọng nói',
          example: 'Varying sentence openers gives spoken commentary a confident, rhythmic cadence.',
          exampleVi: 'Thay đổi cách mở câu mang lại cho lời bình luận nhịp điệu tự tin và giàu nhạc tính.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt lưu loát, rành mạch, sáng rõ (tính từ)',
          example: 'Articulate speakers pause gently at the comma so complex openers stay crystal clear.',
          exampleVi: 'Người nói lưu loát luôn ngắt nhẹ ở dấu phẩy để các vế mở đầu phức tạp vẫn sáng rõ.',
        },
      ],
      patterns: [
        {
          en: 'Having [synthesized] the evidence, an [articulate] speaker achieves a [seamless] [cadence].',
          vi: 'Sau khi [tổng hợp] bằng chứng, người nói [lưu loát] tạo được [nhịp điệu] [liền mạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · cadence /ˈkeɪ.dəns/',
          ipa: '/ˈsɪn.θə.saɪz · ˈkeɪ.dəns/',
          tip: {
            vi: 'Đặt lưỡi nhẹ cho âm /θ/ trong "synthesize" và nhấn âm 1 KAY trong "cadence".',
            en: 'Articulate /θ/ cleanly in "synthesize" and stress KAY in "cadence".',
          },
          example: 'synthesize · seamless · cadence · articulate',
        },
      ],
      audioLines: [
        'Choppy B2: "We finished the audit. Then we updated the policy."',
        'Fluid C1: "Having finished the audit, we updated the policy."',
        'Different subjects? Keep the opener’s noun: "With the audit finished, the board updated the policy."',
        'Aim for a calm comma pause and seamless cadence across all three prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, giữ nhịp nghỉ nhẹ sau dấu phẩy để câu nghe tự nhiên như phát thanh viên.',
          en: 'Complete all 3 Speed Drill items within 8 seconds each, pausing briefly at the comma for broadcast-grade cadence.',
        },
      ],
      voicePromptEn: 'Having synthesized complex ideas, articulate speakers deliver seamless transitions with natural cadence.',
      voicePromptVi: 'Sau khi tổng hợp các ý phức tạp, người nói lưu loát truyền tải những bước chuyển liền mạch với nhịp điệu tự nhiên.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm Hội nghị Quốc tế cùng Điều phối viên Julian — Khép lại chặng B2→C1!',
        en: 'Day 7: Role-play a live conference panel with Moderator Julian — B2→C1 milestone wrap-up!',
      },
      speedDrill: [
        {
          id: 'w361-sd1',
          promptEn: 'Combine using a participle: "Because our team noticed the drop early, we adjusted pricing."',
          promptVi: 'Nối câu bằng phân từ V-ing: "Vì đội ta nhận thấy mức giảm sớm, ta đã điều chỉnh giá."',
          sampleAnswerEn: 'Noticing the drop early, our team adjusted pricing promptly.',
          sampleAnswerVi: 'Nhận thấy mức sụt giảm từ sớm, đội ngũ của chúng ta đã điều chỉnh giá kịp thời.',
          targetSeconds: 8,
        },
        {
          id: 'w361-sd2',
          promptEn: 'Combine using "Having + V3": "After the auditors checked every ledger, they signed the report."',
          promptVi: 'Nối câu bằng "Having + V3": "Sau khi kiểm toán viên rà mọi sổ cái, họ đã ký báo cáo."',
          sampleAnswerEn: 'Having checked every ledger, the auditors signed the report.',
          sampleAnswerVi: 'Sau khi đã kiểm tra mọi sổ cái, các kiểm toán viên đã ký báo cáo.',
          targetSeconds: 8,
        },
        {
          id: 'w361-sd3',
          promptEn: 'Combine using "With + noun + participle": "Because shipping costs are falling and orders are rising, outlook looks bright."',
          promptVi: 'Nối bằng "With + danh từ + V-ing": "Vì cước vận tải giảm và đơn hàng tăng, triển vọng trông sáng sủa."',
          sampleAnswerEn: 'With shipping costs falling and orders rising, our outlook looks bright.',
          sampleAnswerVi: 'Khi cước vận tải đang giảm và đơn hàng tăng lên, triển vọng của chúng ta trông rất sáng sủa.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week361-keynote-panel-wrapup-roleplay',
      title: {
        vi: 'Nhập vai: Bình luận Tọa đàm Hội nghị cùng Điều phối viên Julian',
        en: 'Role-Play: Live Conference Panel Commentary',
      },
      subtitle: {
        vi: 'nuanced, overarching, landmark, resonate',
        en: '6-turn keynote panel with Moderator Julian using full C1 syntax',
      },
      goal: {
        vi: 'Tổng hợp linh hoạt phân từ đầu câu, phân từ hoàn thành và cấu trúc tuyệt đối trong phần bình luận tọa đàm chuyên sâu cùng Julian.',
        en: 'Blend fronted participles, perfect participles, and absolute clauses naturally in a live conference panel with Julian.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới bài học cuối cùng của chặng B2→C1 (Tuần 361)! Hôm nay bạn ngồi trên sân khấu tọa đàm cùng Điều phối viên Julian để tổng kết xu hướng chuyển đổi số và chính sách nhân lực bằng thứ tiếng Anh C1 sắc sảo, liền mạch nhất.',
        en: 'Welcome to the capstone lesson of Weeks 357–361! Today you join Moderator Julian on stage at an international forum, weaving participles and absolute clauses effortlessly into sharp C1 commentary.',
      },
      vocab: [
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, đa chiều, không phiến diện đen–trắng',
          example: 'Having studied five markets, she offered a nuanced take on automation.',
          exampleVi: 'Sau khi nghiên cứu năm thị trường, cô ấy đưa ra góc nhìn đa chiều tinh tế về tự động hóa.',
        },
        {
          en: 'overarching',
          ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          vi: 'bao trùm, xuyên suốt toàn bộ (chủ đề, mục tiêu)',
          example: 'With public trust as our overarching priority, rapid rollout cannot bypass ethics.',
          exampleVi: 'Với niềm tin công chúng là ưu tiên bao trùm, việc triển khai nhanh không thể bỏ qua đạo đức.',
        },
        {
          en: 'landmark',
          ipa: '/ˈlænd.mɑːrk/',
          vi: 'mang tính bước ngoặt, cột mốc lịch sử',
          example: 'Signed after months of debate, the landmark accord set shared safety baselines.',
          exampleVi: 'Được ký kết sau nhiều tháng tranh luận, hiệp định mang tính bước ngoặt đã thiết lập các chuẩn an toàn chung.',
        },
        {
          en: 'resonate',
          ipa: '/ˈrez.ə.neɪt/',
          vi: 'tạo sự đồng cảm, vang vọng và chạm tới người nghe',
          example: 'Grounded in real worker stories, her closing message resonated across the auditorium.',
          exampleVi: 'Bắt rễ từ những câu chuyện người lao động thật, thông điệp kết của cô ấy đã chạm tới cả khán phòng.',
        },
      ],
      patterns: [
        {
          en: 'Having examined [this landmark shift], we see an [overarching] truth that offers a [nuanced] takeaway likely to [resonate].',
          vi: 'Sau khi xem xét [bước ngoặt lịch sử này], ta thấy một sự thật [bao trùm] mang lại bài học [tinh tế] dễ [chạm tới người nghe].',
        },
      ],
      pronunciation: [
        {
          sound: 'nuanced /ˈnuː.ɑːnst/ · overarching /ˌoʊ.vɚˈɑːr.tʃɪŋ/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈnuː.ɑːnst · ˌoʊ.vɚˈɑːr.tʃɪŋ · ˈrez.ə.neɪt/',
          tip: {
            vi: 'Đọc "nuanced" 2 âm tiết (NOO-ahnst), nhấn ARCH trong "overarching" và REZ trong "resonate".',
            en: 'Keep "nuanced" two syllables (NOO-ahnst), stress ARCH in "overarching", and stress REZ in "resonate".',
          },
          example: 'nuanced · overarching · landmark · resonate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Welcome to our closing panel. After a year of landmark AI legislation, what overarching shift stands out most to you?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Having advised teams across three continents, I see leaders moving past hype toward nuanced governance.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Yet with budgets tightening and competitive pressure surging, can smaller firms keep pace?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Spurred by shared open standards, smaller firms are actually adapting faster than legacy giants.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'That is encouraging. In thirty seconds, what closing thought will resonate most with founders in the room?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Trust remaining intact, speed becomes sustainable—build guardrails early, and long-term momentum follows.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Julian và tự thu âm bài phát biểu kết dài 1 phút tổng hợp cả Đảo ngữ, Giả định, Danh từ hóa và Phân từ!',
          en: 'Complete all 6 panel turns with Julian and record a 1-minute capstone reflection combining Inversion, Subjunctive, Nominalization, and Participles!',
        },
      ],
      voicePromptEn: 'Having reviewed this landmark shift, we find that a nuanced, overarching message resonates longest when trust stays intact.',
      voicePromptVi: 'Sau khi nhìn lại bước ngoặt lịch sử này, ta thấy rằng một thông điệp tinh tế, bao trùm sẽ đồng vọng lâu nhất khi niềm tin còn nguyên vẹn.',
      nextDayTeaser: {
        vi: 'Tuần 362: Tiến vào C1+ với Nghệ thuật Tu từ, Phản biện Học thuật & Diễn thuyết Thuyết phục!',
        en: 'Week 362: Advancing further into C1 Rhetoric, Academic Critique & Persuasive Speaking!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm bế mạc Diễn đàn Công nghệ & Quản trị cùng Điều phối viên Julian.',
          en: 'Closing Technology & Governance forum panel with Moderator Julian.',
        },
        partnerName: 'Julian',
        learnerRole: 'Diễn giả Khách mời (Keynote Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for joining us on stage. Following a year of landmark policy updates, what overarching takeaway do you see?',
            vi: 'Cảm ơn bạn đã lên sân khấu cùng chúng tôi. Sau một năm với hàng loạt cập nhật chính sách mang tính bước ngoặt, bạn thấy bài học bao trùm nào nổi bật nhất?',
          },
          {
            speaker: 'learner',
            en: 'Having worked with operations teams all year, I see leaders trading extreme predictions for a more nuanced focus on real workflows.',
            vi: 'Sau khi làm việc cùng các đội ngũ vận hành suốt cả năm, tôi thấy lãnh đạo đang đổi những dự đoán cực đoan lấy sự tập trung tinh tế hơn vào quy trình thực tế.',
            hint: {
              vi: 'Mở đầu bằng phân từ hoàn thành "Having worked..." và dùng "nuanced".',
              en: 'Open with the perfect participle "Having worked..." and include "nuanced".',
            },
          },
          {
            speaker: 'partner',
            en: 'Still, with engineering budgets tight and expectations surging, aren’t smaller organizations getting left behind?',
            vi: 'Tuy vậy, khi ngân sách kỹ thuật thắt chặt còn kỳ vọng thì tăng vọt, chẳng phải các tổ chức nhỏ đang bị bỏ lại phía sau sao?',
          },
          {
            speaker: 'learner',
            en: 'Spurred by lighter cloud tools and clear standards, many lean teams are actually outpacing larger rivals.',
            vi: 'Được tiếp lực bởi các công cụ đám mây gọn nhẹ và tiêu chuẩn rõ ràng, nhiều đội ngũ tinh gọn thực chất đang vượt tốc các đối thủ lớn hơn.',
            hint: {
              vi: 'Dùng phân từ quá khứ "Spurred by..." ở đầu câu.',
              en: 'Open with the past participle phrase "Spurred by...".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sharp perspective. What final message would you leave the founders in the audience so it resonates after today?',
            vi: 'Góc nhìn sắc bén đấy. Bạn muốn gửi gắm thông điệp cuối cùng nào tới các nhà sáng lập dưới khán phòng để nó đọng lại sau hôm nay?',
          },
          {
            speaker: 'learner',
            en: 'With user trust intact and accountability built early, any landmark innovation will resonate far longer than short-term hype.',
            vi: 'Khi niềm tin người dùng còn nguyên vẹn và trách nhiệm giải trình được xây từ sớm, mọi đổi mới mang tính cột mốc sẽ vang vọng bền lâu hơn hẳn cơn sốt ngắn hạn.',
            hint: {
              vi: 'Dùng cấu trúc tuyệt đối "With user trust intact..." cùng "landmark" và "resonate".',
              en: 'Use the absolute phrase "With user trust intact..." along with "landmark" and "resonate".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_357_TO_361: LessonDay[] = [
  ...WEEK_357,
  ...WEEK_358,
  ...WEEK_359,
  ...WEEK_360,
  ...WEEK_361,
];
