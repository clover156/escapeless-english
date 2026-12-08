import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_292 = buildWeekLessons({
  weekNumber: 292,
  level: 'Level B2→C1',
  weekTitleVi: 'Tóm tắt dữ liệu phức tạp thành thông điệp cốt lõi',
  weekTitleEn: 'Distilling Complex Data Into Insights',
  days: [
    {
      dayNumber: 1,
      slug: 'executive-headline-first-framing',
      title: {
        vi: 'Mở đầu bằng thông điệp cốt lõi (BLUF) trước khi nêu số liệu',
        en: 'Leading with the "So What?" Before the Numbers',
      },
      subtitle: {
        vi: 'distill, granular, bottom line, noise',
        en: 'Cut through spreadsheet clutter and lead with executive clarity',
      },
      goal: {
        vi: 'Nén một báo cáo dày đặc thành một câu kết luận sắc bén ở đầu bài nói theo chuẩn C1.',
        en: 'Condense dense analytical findings into an upfront, insight-first headline.',
      },
      intro: {
        vi: 'Ở trình độ C1, người nghe cấp điều hành không muốn nghe bạn kể lại từng hàng trong bảng tính. Họ cần bạn chắt lọc (distill) dữ liệu thô thành câu trả lời cho câu hỏi "So what?" ngay trong 10 giây đầu tiên.',
        en: 'At C1 level, senior stakeholders rarely want a row-by-row tour of your spreadsheet. They expect you to distill granular numbers into a crisp "so what?" headline in the first ten seconds.',
      },
      vocab: [
        {
          en: 'distill',
          ipa: '/dɪˈstɪl/',
          vi: 'chắt lọc, cô đọng lại thành tinh hoa cốt lõi',
          example: 'Our job is to distill forty pages of survey data into three strategic priorities.',
          exampleVi: 'Nhiệm vụ của chúng ta là chắt lọc 40 trang dữ liệu khảo sát thành ba ưu tiên chiến lược.',
        },
        {
          en: 'granular',
          ipa: '/ˈɡræn.jə.lɚ/',
          vi: 'chi tiết tới từng hạt nhỏ, rất cặn kẽ',
          example: 'Save the granular breakdown for the appendix and open with the main takeaway.',
          exampleVi: 'Hãy để phần phân tích chi tiết ở phụ lục và mở đầu bằng kết luận chính.',
        },
        {
          en: 'bottom line',
          ipa: '/ˌbɑː.t̬əm ˈlaɪn/',
          vi: 'điểm mấu chốt cuối cùng, kết luận cốt lõi',
          example: 'The bottom line is that onboarding friction is costing us twelve percent of trial conversions.',
          exampleVi: 'Mấu chốt là sự rườm rà khi bắt đầu đang làm ta mất 12% lượt chuyển đổi dùng thử.',
        },
        {
          en: 'noise',
          ipa: '/nɔɪz/',
          vi: 'nhiễu dữ liệu, thông tin thừa làm loãng tín hiệu chính',
          example: 'Weekly fluctuations are mostly seasonal noise rather than a shift in demand.',
          exampleVi: 'Biến động theo tuần phần lớn chỉ là nhiễu mùa vụ chứ không phải sự thay đổi nhu cầu.',
        },
      ],
      patterns: [
        {
          en: 'Before diving into the [granular] figures, the [bottom line] is that [user retention has stabilized].',
          vi: 'Trước khi đi vào các con số [chi tiết], [mấu chốt] là [tỷ lệ giữ chân người dùng đã ổn định].',
          note: {
            vi: 'Đặt kết luận lên đầu (BLUF: Bottom Line Up Front) giúp người nghe nắm trục chính trước khi xem bằng chứng.',
            en: 'Putting the bottom line up front anchors your audience before they process supporting figures.',
          },
        },
        {
          en: 'Once we strip away the short-term [noise], the data [distills] down to one clear trend.',
          vi: 'Khi gạt bỏ phần [nhiễu] ngắn hạn, dữ liệu [cô đọng] lại thành một xu hướng rất rõ.',
        },
      ],
      pronunciation: [
        {
          sound: 'granular /ˈɡræn.jə.lɚ/ · distill /dɪˈstɪl/',
          ipa: '/ˈɡræn.jə.lɚ · dɪˈstɪl/',
          tip: {
            vi: 'Nhấn âm 1 GRAN trong "granular" và âm 2 STILL trong "distill", giữ âm /l/ cuối rõ ràng.',
            en: 'Stress GRAN in "granular" and STILL in "distill", holding a clean dark /l/ at the end.',
          },
          example: 'distill · granular · bottom line · noise',
        },
      ],
      audioLines: [
        'Executives rarely tune out because a deck lacks data; they tune out because it lacks a headline.',
        'When you distill a complex report, lead with the bottom line before offering granular context.',
        'If weekly fluctuations are merely seasonal noise, label them as such so the room stays focused.',
        'Once the core insight lands, every chart you show becomes proof rather than clutter.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện tóm tắt một báo cáo tuần của bạn bằng cấu trúc "The bottom line is..." trong 1 câu.',
          en: 'Shadow the 4 lines and compress a real work metric into one upfront "The bottom line is..." headline.',
        },
        {
          vi: 'Thu âm câu prompt mẫu với nhịp dừng nhẹ sau cụm mở đầu.',
          en: 'Record the voice prompt with a deliberate pause after the opening phrase.',
        },
      ],
      voicePromptEn: 'Before we examine the granular breakdown, the bottom line is that once we strip away seasonal noise, conversion efficiency improved.',
      voicePromptVi: 'Trước khi xem phân tích chi tiết, mấu chốt là khi gạt bỏ nhiễu mùa vụ, hiệu suất chuyển đổi đã cải thiện.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân biệt tín hiệu thật và bẫy tương quan (Correlation vs. Causation)!',
        en: 'Day 2: Listening lab on separating genuine signal from spurious correlation!',
      },
    },
    {
      dayNumber: 2,
      slug: 'separating-signal-from-statistical-noise',
      title: {
        vi: 'Tách tín hiệu thật khỏi nhiễu và ngộ nhận tương quan',
        en: 'Separating Signal from Statistical Noise',
      },
      subtitle: {
        vi: 'anomaly, correlation, causation, skew',
        en: 'Spot misleading spikes, outliers, and false cause-and-effect claims',
      },
      goal: {
        vi: 'Nghe và giải thích chính xác sự khác biệt giữa bất thường đơn lẻ (anomaly), tương quan và nhân quả.',
        en: 'Identify and explain anomalies, skewed averages, and correlation-versus-causation traps.',
      },
      intro: {
        vi: 'Một biểu đồ tăng vọt chưa chắc đồng nghĩa với chiến lược thành công. Có thể chỉ một khách hàng lớn đã làm lệch (skew) số trung bình, hoặc hai đường đi cùng nhau nhưng không hề gây ra nhau.',
        en: 'A dramatic chart spike does not automatically prove a strategy worked. One enterprise deal can skew the mean, and two metrics moving together never prove causation on their own.',
      },
      vocab: [
        {
          en: 'anomaly',
          ipa: '/əˈnɑː.mə.li/',
          vi: 'điểm dị thường, ngoại lệ lệch hẳn quy luật chung',
          example: 'Tuesday’s traffic surge was a one-off anomaly triggered by a viral mention.',
          exampleVi: 'Đợt tăng vọt truy cập hôm thứ Ba chỉ là một ngoại lệ đơn lẻ do được nhắc đến lan truyền.',
        },
        {
          en: 'correlation',
          ipa: '/ˌkɔːr.əˈleɪ.ʃən/',
          vi: 'mối tương quan (hai biến cùng biến động theo xu hướng)',
          example: 'There is a visible correlation between webinar attendance and upgrades, though other factors overlap.',
          exampleVi: 'Có mối tương quan rõ giữa việc dự hội thảo và nâng cấp gói, dù nhiều yếu tố khác chồng chéo.',
        },
        {
          en: 'causation',
          ipa: '/kɔːˈzeɪ.ʃən/',
          vi: 'quan hệ nhân quả (A trực tiếp gây ra B)',
          example: 'Without a controlled test, it is premature to claim causation.',
          exampleVi: 'Nếu chưa có thử nghiệm đối chứng thì còn quá sớm để khẳng định quan hệ nhân quả.',
        },
        {
          en: 'skew',
          ipa: '/skjuː/',
          vi: 'làm lệch, bóp méo phân phối số liệu',
          example: 'Two unusually large contracts skew our average deal size upward.',
          exampleVi: 'Hai hợp đồng lớn bất thường đang làm lệch giá trị giao dịch trung bình lên cao.',
        },
      ],
      patterns: [
        {
          en: 'While there is a strong [correlation] between X and Y, that alone does not establish [causation].',
          vi: 'Dù có [tương quan] mạnh giữa X và Y, riêng điều đó không chứng minh được [quan hệ nhân quả].',
          note: {
            vi: 'Mẫu câu chuẩn học thuật và điều hành để phản biện nhẹ nhàng những kết luận vội vàng.',
            en: 'An authoritative way to challenge hasty conclusions without sounding dismissive.',
          },
        },
        {
          en: 'A single [anomaly] appears to [skew] the headline average, so the median gives a truer picture.',
          vi: 'Một [điểm dị thường] đơn lẻ đang làm [lệch] số trung bình, nên số trung vị phản ánh đúng hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'anomaly /əˈnɑː.mə.li/ · correlation /ˌkɔːr.əˈleɪ.ʃən/',
          ipa: '/əˈnɑː.mə.li · ˌkɔːr.əˈleɪ.ʃən/',
          tip: {
            vi: 'Trong "anomaly", nhấn âm 2 NAH; âm đầu là schwa /ə/. Trong "correlation", nhấn âm 3 LAY.',
            en: 'Stress NAH in "anomaly" with a soft opening /ə/, and stress LAY in "correlation".',
          },
          example: 'anomaly · correlation · causation · skew',
        },
      ],
      audioLines: [
        'At first glance, our average order value jumped thirty percent in October.',
        'Yet a single bulk enterprise renewal skewed the mean and masked flat retail demand.',
        'Similarly, seeing support tickets drop alongside a redesign shows correlation, not automatic causation.',
        'Separating anomalies from durable trends protects leadership from chasing phantom wins.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ audio và hoàn thành 3 câu hỏi kiểm tra khả năng phân biệt tín hiệu và nhiễu.',
          en: 'Listen carefully and complete the 3-question diagnostic quiz on signal versus noise.',
        },
      ],
      voicePromptEn: 'That October spike looks like an anomaly that skews the average—we see correlation here, not proven causation.',
      voicePromptVi: 'Đợt tăng vọt tháng Mười có vẻ là một ngoại lệ làm lệch số trung bình—ta thấy tương quan chứ chưa chứng minh được nhân quả.',
      nextDayTeaser: {
        vi: 'Ngày 3: Biến biểu đồ và chỉ số thành tác động kinh doanh cụ thể!',
        en: 'Day 3: Turning raw metrics into concrete business impact!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định ngắn về dữ liệu và chọn cách diễn giải chính xác nhất.',
          en: 'Listen to each data commentary snippet and choose the most accurate interpretation.',
        },
        items: [
          {
            id: 'w292-q1',
            audioText: 'Average revenue per user climbed eighteen percent this month, largely because three enterprise accounts prepaid for two years.',
            question: {
              vi: 'Điều gì thực sự đang xảy ra với chỉ số doanh thu trung bình?',
              en: 'What is actually driving the apparent jump in average revenue per user?',
            },
            options: [
              'Every customer segment steadily increased spending.',
              'Three large prepayments skewed the average upward.',
              'Subscription prices rose by eighteen percent.',
              'Churn dropped to near zero across all cohorts.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Ba hợp đồng trả trước lớn đang làm lệch (skew) chỉ số trung bình lên cao.',
              en: 'Three outlier prepayments skewed the mean rather than reflecting broad growth.',
            },
          },
          {
            id: 'w292-q2',
            audioText: 'Regions that adopted the new dashboard also saw faster collections, though those offices happened to hire extra finance staff in the same quarter.',
            question: {
              vi: 'Kết luận nào chuẩn xác nhất về tác động của dashboard mới?',
              en: 'Which conclusion is most accurate regarding the new dashboard?',
            },
            options: [
              'The dashboard directly caused faster collections everywhere.',
              'Extra finance staff had zero effect on collection speed.',
              'There is correlation, but hiring confounds any claim of causation.',
              'The dashboard slowed down regional finance teams.',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Việc tuyển thêm nhân sự cùng quý là yếu tố gây nhiễu, nên chỉ thấy tương quan chứ chưa khẳng định được nhân quả.',
              en: 'Concurrent hiring is a confounding variable, leaving correlation rather than proven causation.',
            },
          },
          {
            id: 'w292-q3',
            audioText: 'Aside from a brief outage on the fourteenth, server latency remained steady all quarter.',
            question: {
              vi: 'Sự cố ngày 14 nên được phân loại thế nào trong bản tóm tắt?',
              en: 'How should the incident on the fourteenth be framed in the executive summary?',
            },
            options: [
              'As a permanent shift in system trajectory',
              'As a one-off anomaly rather than a systemic trend',
              'As evidence that latency doubled overall',
              'As proof of rising seasonal customer demand',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự cố đơn lẻ giữa một quý ổn định là một anomaly (ngoại lệ), không phải xu hướng hệ thống.',
              en: 'A single brief outage inside an otherwise steady quarter is an anomaly.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'translating-metrics-into-business-impact',
      title: {
        vi: 'Dịch chuyển chỉ số kỹ thuật thành tác động kinh doanh',
        en: 'Translating Metrics Into Business Impact',
      },
      subtitle: {
        vi: 'trajectory, inflection point, net impact, plateau',
        en: 'Bridge analytical indicators to revenue, cost, and strategic risk',
      },
      goal: {
        vi: 'Diễn giải quỹ đạo tăng trưởng, điểm uốn (inflection point) và giai đoạn chững lại gắn liền với quyết định kinh doanh.',
        en: 'Articulate growth trajectories, inflection points, and plateaus in clear commercial terms.',
      },
      intro: {
        vi: 'Nói "Tỷ lệ nhấp tăng 2,4%" chỉ là mô tả con số. Người nói C1 chuyển nó thành giá trị thực: điểm uốn này mở ra quỹ đạo doanh thu gì, hay việc chững lại (plateau) báo hiệu rủi ro nào.',
        en: 'Saying "CTR rose 2.4%" merely reports a number. C1 communicators translate movement into trajectory, inflection points, and net commercial impact.',
      },
      vocab: [
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo, chiều hướng phát triển dài hạn',
          example: 'If this trajectory holds, our APAC unit will break even two quarters early.',
          exampleVi: 'Nếu quỹ đạo này giữ vững, mảng APAC sẽ hòa vốn sớm hơn hai quý.',
        },
        {
          en: 'inflection point',
          ipa: '/ɪnˈflek.ʃən pɔɪnt/',
          vi: 'điểm uốn, bước ngoặt đổi chiều xu hướng',
          example: 'Crossing fifty thousand daily users marked a true inflection point for word-of-mouth growth.',
          exampleVi: 'Cán mốc 50.000 người dùng hằng ngày đánh dấu bước ngoặt thực sự cho tăng trưởng truyền miệng.',
        },
        {
          en: 'net impact',
          ipa: '/net ˈɪm.pækt/',
          vi: 'tác động ròng (sau khi trừ hết chi phí hoặc bù trừ)',
          example: 'Once support costs are factored in, the net impact on margin is modest.',
          exampleVi: 'Khi tính cả chi phí hỗ trợ, tác động ròng lên biên lợi nhuận chỉ ở mức khiêm tốn.',
        },
        {
          en: 'plateau',
          ipa: '/plæˈtoʊ/',
          vi: 'đi ngang, chững lại sau giai đoạn tăng trưởng',
          example: 'Organic sign-ups began to plateau after we saturated our core niche.',
          exampleVi: 'Lượng đăng ký tự nhiên bắt đầu chững lại sau khi ta phủ kín phân khúc cốt lõi.',
        },
      ],
      patterns: [
        {
          en: 'This shift represents an [inflection point]—putting us on a [trajectory] toward [higher net margins].',
          vi: 'Sự dịch chuyển này đánh dấu một [điểm uốn]—đưa ta vào [quỹ đạo] hướng tới [biên lợi nhuận ròng cao hơn].',
        },
        {
          en: 'Although top-line traffic grew, growth has begun to [plateau], leaving the [net impact] largely flat.',
          vi: 'Dù lượng truy cập bề mặt tăng, đà tăng đã bắt đầu [chững lại], khiến [tác động ròng] gần như đi ngang.',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · plateau /plæˈtoʊ/',
          ipa: '/trəˈdʒek.tɚ.i · plæˈtoʊ/',
          tip: {
            vi: 'Nhấn âm 2 JEC trong "trajectory" và âm 2 TOE trong "plateau" (âm /oʊ/ tròn môi ở cuối).',
            en: 'Stress JEC in "trajectory" and TOE in "plateau" with a rounded /oʊ/ ending.',
          },
          example: 'trajectory · inflection point · net impact · plateau',
        },
      ],
      audioLines: [
        'Numbers earn attention only when listeners grasp what they change on the ground.',
        'Instead of reciting percentages, show whether a metric signals a plateau or an inflection point.',
        'Always weigh gross gains against hidden costs so you report the true net impact.',
        'When you connect a chart’s trajectory to cash flow or retention, stakeholders act immediately.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện chuyển đổi 1 chỉ số bạn theo dõi thành câu có chứa "net impact" và "trajectory".',
          en: 'Shadow the 4 lines and reframe one metric you track using "net impact" and "trajectory".',
        },
      ],
      voicePromptEn: 'While engagement appears to plateau in legacy markets, this inflection point puts our enterprise tier on a stronger trajectory.',
      voicePromptVi: 'Dù mức tương tác có dấu hiệu chững lại ở thị trường cũ, điểm uốn này đưa gói doanh nghiệp vào quỹ đạo vững hơn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nêu giới hạn dữ liệu (caveats) mà vẫn giữ trọn uy tín chuyên gia!',
        en: 'Day 4: Flagging data caveats without undermining your authority!',
      },
    },
    {
      dayNumber: 4,
      slug: 'qualifying-caveats-without-losing-conviction',
      title: {
        vi: 'Nêu giới hạn dữ liệu khéo léo mà không làm mất sức thuyết phục',
        en: 'Qualifying Caveats Without Losing Conviction',
      },
      subtitle: {
        vi: 'caveat, extrapolate, margin of error, warrant',
        en: 'Balance intellectual honesty with decisive recommendations',
      },
      goal: {
        vi: 'Trình bày các điều kiện ràng buộc và phạm vi sai số của dữ liệu một cách tự tin, không rụt rè.',
        en: 'Present methodological caveats and error margins clearly while preserving decisive conviction.',
      },
      intro: {
        vi: 'Nói "Số liệu này hơi thiếu nên em không chắc lắm" làm giảm uy tín ngay lập tức. Ngược lại, giấu nhược điểm dữ liệu sẽ phản tác dụng khi bị chất vấn. Bí quyết C1 là nêu caveat chủ động rồi chốt hành động vẫn hợp lý (warrant).',
        en: 'Hedging timidly weakens credibility, while hiding data limits invites ambush during Q&A. C1 speakers proactively name caveats and show why the evidence still warrants action.',
      },
      vocab: [
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.ɑːt/',
          vi: 'lưu ý giới hạn, điều kiện ngoại lệ cần ghi nhớ',
          example: 'One caveat worth noting is that our sample excludes mobile-only users.',
          exampleVi: 'Một điểm cần lưu ý là mẫu khảo sát của ta chưa tính nhóm chỉ dùng di động.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy, suy rộng ra cho toàn bộ hoặc tương lai',
          example: 'We should be cautious not to extrapolate early adopter enthusiasm to the mass market.',
          exampleVi: 'Ta nên thận trọng, không suy rộng sự hào hứng của nhóm tiên phong sang thị trường đại chúng.',
        },
        {
          en: 'margin of error',
          ipa: '/ˈmɑːr.dʒɪn əv ˈer.ɚ/',
          vi: 'biên độ sai số thống kê',
          example: 'A two-point lead falls well within the survey’s margin of error.',
          exampleVi: 'Mức dẫn trước hai điểm vẫn nằm gọn trong biên độ sai số của khảo sát.',
        },
        {
          en: 'warrant',
          ipa: '/ˈwɔːr.ənt/',
          vi: 'xứng đáng, đủ cơ sở để biện minh cho một hành động',
          example: 'Even with those caveats, the cost savings warrant a controlled pilot.',
          exampleVi: 'Ngay cả với những giới hạn đó, mức tiết kiệm chi phí vẫn đủ cơ sở cho một thử nghiệm có kiểm soát.',
        },
      ],
      patterns: [
        {
          en: 'With the [caveat] that we cannot [extrapolate] too far from a small sample, the trend still [warrants] action.',
          vi: 'Với [lưu ý] rằng ta không thể [suy rộng] quá mức từ mẫu nhỏ, xu hướng này vẫn [đủ cơ sở] để hành động.',
          note: {
            vi: 'Cấu trúc "With the caveat that..., X still warrants Y" thể hiện sự chín chắn về phân tích.',
            en: '"With the caveat that..., X still warrants Y" projects analytical rigor and decisiveness.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.ɑːt/ · extrapolate /ɪkˈstræp.ə.leɪt/',
          ipa: '/ˈkæv.i.ɑːt · ɪkˈstræp.ə.leɪt/',
          tip: {
            vi: 'Đọc rõ 3 âm tiết của "caveat": KAV-ee-aht, không nuốt âm giữa.',
            en: 'Articulate all three syllables of "caveat": KAV-ee-aht, without dropping the middle vowel.',
          },
          example: 'caveat · extrapolate · margin of error · warrant',
        },
      ],
      audioLines: [
        'Intellectual honesty builds far more trust in a boardroom than pretending data is flawless.',
        'State the key caveat upfront—such as a narrow sample or a wide margin of error.',
        'Remind listeners where it would be risky to extrapolate short-term results into next year.',
        'Then pivot smoothly to why the directional evidence still warrants a focused next step.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành nối 1 giới hạn dữ liệu với 1 đề xuất hành động dứt khoát.',
          en: 'Shadow the 4 lines and pair one real data caveat with a decisive recommended step.',
        },
      ],
      voicePromptEn: 'With the caveat that we should not extrapolate beyond Q3 yet, the margin of error is narrow enough to warrant a pilot.',
      voicePromptVi: 'Với lưu ý rằng ta chưa nên suy rộng vượt quá quý 3, biên độ sai số đủ hẹp để biện minh cho một đợt thử nghiệm.',
      nextDayTeaser: {
        vi: 'Ngày 5: Dựng mạch kể chuyện dữ liệu 3 phần chỉ trong 60 giây!',
        en: 'Day 5: Building a 60-second three-act data narrative!',
      },
    },
    {
      dayNumber: 5,
      slug: 'data-storytelling-three-act-arc',
      title: {
        vi: 'Dựng câu chuyện dữ liệu 3 hồi trong 60 giây',
        en: 'Structuring a 60-Second Data Narrative',
      },
      subtitle: {
        vi: 'crystallize, underpin, disparity, imperative',
        en: 'Unite tension, evidence, and strategic action in one cohesive talk',
      },
      goal: {
        vi: 'Trình bày bài nói 60 giây mạch lạc kết nối mâu thuẫn dữ liệu, nguyên nhân nền tảng và hành động bắt buộc.',
        en: 'Deliver a 60-second narrative connecting data disparity, underlying drivers, and strategic imperatives.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép mọi mảnh ghép Tuần 292 thành một câu chuyện 3 hồi: Bối cảnh tạo chênh lệch (disparity), bằng chứng nền tảng (underpin), và mệnh lệnh hành động (imperative).',
        en: 'Today you weave Week 292 into a tight three-act arc: surface the core disparity, show what underpins it, and crystallize the strategic imperative.',
      },
      vocab: [
        {
          en: 'crystallize',
          ipa: '/ˈkrɪs.tə.laɪz/',
          vi: 'kết tinh, làm sáng tỏ rõ nét thành hình hài cụ thể',
          example: 'That single cohort chart crystallized why our renewal rate had been slipping.',
          exampleVi: 'Chỉ một biểu đồ nhóm người dùng đó đã làm sáng tỏ vì sao tỷ lệ gia hạn bị tụt giảm.',
        },
        {
          en: 'underpin',
          ipa: '/ˌʌn.dɚˈpɪn/',
          vi: 'làm nền tảng, nâng đỡ phía sau cho một hiện tượng',
          example: 'Three behavioral shifts underpin the sudden drop in desktop usage.',
          exampleVi: 'Ba thay đổi hành vi là nền tảng dẫn tới cú sụt giảm đột ngột trên máy tính.',
        },
        {
          en: 'disparity',
          ipa: '/dɪˈspær.ə.t̬i/',
          vi: 'sự chênh lệch, khoảng cách rõ rệt giữa hai nhóm',
          example: 'There is a stark disparity in activation between guided and self-serve accounts.',
          exampleVi: 'Có sự chênh lệch rõ rệt về mức kích hoạt giữa tài khoản có hướng dẫn và tự thao tác.',
        },
        {
          en: 'imperative',
          ipa: '/ɪmˈper.ə.t̬ɪv/',
          vi: 'yêu cầu cấp thiết, điều bắt buộc phải làm',
          example: 'Fixing first-week support is no longer optional; it is a strategic imperative.',
          exampleVi: 'Cải thiện hỗ trợ tuần đầu không còn là tùy chọn; đó là yêu cầu cấp thiết về chiến lược.',
        },
      ],
      patterns: [
        {
          en: 'The [disparity] between A and B [crystallizes] our [imperative]: address what [underpins] the gap.',
          vi: 'Sự [chênh lệch] giữa A và B [làm sáng tỏ] [yêu cầu cấp thiết] của ta: xử lý gốc rễ [nâng đỡ] khoảng cách đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'disparity /dɪˈspær.ə.t̬i/ · imperative /ɪmˈper.ə.t̬ɪv/',
          ipa: '/dɪˈspær.ə.t̬i · ɪmˈper.ə.t̬ɪv/',
          tip: {
            vi: 'Nhấn âm 2 SPAR trong "disparity" và PER trong "imperative"; hạ nhẹ âm cuối để câu kết có trọng lượng.',
            en: 'Stress SPAR in "disparity" and PER in "imperative", dropping pitch slightly at the end for authority.',
          },
          example: 'crystallize · underpin · disparity · imperative',
        },
      ],
      audioLines: [
        'At first glance, overall sign-ups looked healthy, yet cohort data exposed a stark disparity.',
        'What underpins that gap is not pricing, but a confusing third step during setup.',
        'Seeing half of mobile users stall there crystallized the root bottleneck in seconds.',
        'Simplifying that handoff is now our top imperative before next quarter’s campaign launches.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài mẫu 4 câu rồi tự nói 1 phút không nhìn chữ về một "disparity" và "imperative" trong công việc.',
          en: 'Shadow the 4-line arc, then deliver a 60-second unscripted data story from memory.',
        },
      ],
      voicePromptEn: 'That cohort disparity crystallizes what underpins our churn—streamlining onboarding is now an immediate imperative.',
      voicePromptVi: 'Sự chênh lệch theo nhóm đó làm sáng tỏ gốc rễ tỷ lệ rời bỏ—tinh giản quy trình bắt đầu giờ là yêu cầu cấp thiết ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây tóm tắt dữ liệu tức thì!',
        en: 'Day 6: 8-second Speed Drill on instant data distillation!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week292-data-distillation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Nén dữ liệu trong 8 giây',
        en: 'Speed Drill: Instant Data Synthesis',
      },
      subtitle: {
        vi: 'consolidate, pivot, takeaway, concise',
        en: 'Deliver crisp analytical takeaways under strict time pressure',
      },
      goal: {
        vi: 'Phản xạ trong 8 giây để chắt lọc dữ liệu, tách nhiễu và nêu giới hạn hợp lý.',
        en: 'Respond within 8 seconds to distill findings, flag noise, and frame caveats crisply.',
      },
      intro: {
        vi: 'Trong phòng họp thực tế, sếp chỉ cho bạn một nhịp thở để chốt ý. Hãy tập nén thông điệp gọn sắc trong 8 giây ở bài Speed Drill hôm nay.',
        en: 'In live leadership reviews, you often get a single breath to deliver the takeaway. Train your 8-second analytical reflex in today’s Speed Drill.',
      },
      vocab: [
        {
          en: 'consolidate',
          ipa: '/kənˈsɑː.lə.deɪt/',
          vi: 'hợp nhất, gộp nhiều nguồn thành một khối gọn',
          example: 'Let us consolidate those four regional spreadsheets into one executive view.',
          exampleVi: 'Hãy hợp nhất bốn bảng tính khu vực đó thành một góc nhìn điều hành duy nhất.',
        },
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'xoay trục, chuyển hướng trọng tâm nhanh chóng',
          example: 'Once the trend plateaued, the team had to pivot from acquisition to retention.',
          exampleVi: 'Khi xu hướng chững lại, nhóm phải xoay trục từ thu hút mới sang giữ chân.',
        },
        {
          en: 'takeaway',
          ipa: '/ˈteɪk.ə.weɪ/',
          vi: 'điểm rút ra cốt lõi sau khi xem xét',
          example: 'If you remember only one takeaway today, focus on enterprise renewal velocity.',
          exampleVi: 'Nếu hôm nay chỉ nhớ một điểm rút ra, hãy tập trung vào tốc độ gia hạn khối doanh nghiệp.',
        },
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'ngắn gọn, súc tích mà đầy đủ ý',
          example: 'A concise three-sentence brief beats a thirty-slide data dump every time.',
          exampleVi: 'Bản tóm tắt ba câu súc tích luôn thắng một bộ slide 30 trang nhồi nhét số liệu.',
        },
      ],
      patterns: [
        {
          en: 'To be [concise], if we [consolidate] these metrics, the main [takeaway] is that we should [pivot] resources.',
          vi: 'Nói [súc tích], khi [hợp nhất] các chỉ số này, [điểm rút ra] chính là ta nên [xoay trục] nguồn lực.',
        },
      ],
      pronunciation: [
        {
          sound: 'consolidate /kənˈsɑː.lə.deɪt/ · concise /kənˈsaɪs/',
          ipa: '/kənˈsɑː.lə.deɪt · kənˈsaɪs/',
          tip: {
            vi: 'Tiền tố "con-" trong cả hai từ đều đọc nhẹ là /kən/, tránh nhấn mạnh thành "con" tiếng Việt.',
            en: 'Keep the opening "con-" reduced to /kən/ in both "consolidate" and "concise".',
          },
          example: 'consolidate · pivot · takeaway · concise',
        },
      ],
      audioLines: [
        'Executive speed is not talking faster; it is cutting the preamble and landing the takeaway first.',
        'When asked for the bottom line, consolidate the evidence into one clear cause and one action.',
        'Name any skew or caveat in half a clause so your concise answer still feels airtight.',
        'Ready? Answer each prompt inside eight seconds without trailing off.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 tình huống Speed Drill trong giới hạn 8 giây mỗi câu.',
          en: 'Complete all 3 Speed Drill prompts within the 8-second target window.',
        },
      ],
      voicePromptEn: 'To keep it concise, consolidating these reports yields one clear takeaway: we need to pivot toward retention.',
      voicePromptVi: 'Để thật súc tích, hợp nhất các báo cáo này cho ra một điểm rút ra rõ ràng: ta cần xoay trục sang giữ chân khách hàng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai báo cáo CFO về số liệu giữ chân khách hàng Quý 3!',
        en: 'Day 7: Role-Play briefing the CFO on Q3 retention insights!',
      },
      speedDrill: [
        {
          id: 'w292-sd1',
          promptEn: 'The VP interrupts your 20-slide deck and asks: "Just give me the bottom line in one sentence."',
          promptVi: 'Phó Chủ tịch ngắt lời giữa bộ slide 20 trang: "Cho tôi kết luận mấu chốt trong một câu thôi."',
          sampleAnswerEn: 'The bottom line is that once we strip out one-off anomalies, net retention is on an upward trajectory.',
          sampleAnswerVi: 'Mấu chốt là khi loại bỏ các ngoại lệ đơn lẻ, tỷ lệ giữ chân ròng đang đi theo quỹ đạo tăng.',
          targetSeconds: 8,
        },
        {
          id: 'w292-sd2',
          promptEn: 'A teammate claims a feature launch caused sales to rise, even though a holiday promo ran simultaneously.',
          promptVi: 'Đồng nghiệp khẳng định tính năng mới làm doanh số tăng, dù tuần đó đang chạy khuyến mãi lễ.',
          sampleAnswerEn: 'We see correlation here, not proven causation, because the holiday promo skews the comparison.',
          sampleAnswerVi: 'Ta thấy tương quan chứ chưa chứng minh được nhân quả, vì đợt khuyến mãi đã làm lệch phép so sánh.',
          targetSeconds: 8,
        },
        {
          id: 'w292-sd3',
          promptEn: 'Your survey sample is small (n=80), yet the pain point is clear. Recommend a next step without losing credibility.',
          promptVi: 'Mẫu khảo sát nhỏ (80 người) nhưng vấn đề khá rõ. Hãy đề xuất bước tiếp theo mà vẫn chắc chắn.',
          sampleAnswerEn: 'With the caveat that we cannot extrapolate widely yet, the disparity still warrants a focused pilot.',
          sampleAnswerVi: 'Với lưu ý chưa thể suy rộng quá xa, sự chênh lệch này vẫn đủ cơ sở cho một thử nghiệm tập trung.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week292-board-briefing-roleplay',
      title: {
        vi: 'Nhập vai C1: Báo cáo dữ liệu Quý 3 cho CFO',
        en: 'Role-Play: Briefing the CFO on Q3 Retention Data',
      },
      subtitle: {
        vi: 'actionable, underscore, ramification, alignment',
        en: '6-turn executive data briefing with CFO Claire',
      },
      goal: {
        vi: 'Dẫn dắt buổi báo cáo dữ liệu 6 lượt với CFO: chốt kết luận trước, giải trình sai lệch và đề xuất hành động.',
        en: 'Lead a 6-turn briefing with CFO Claire covering headline takeaway, caveats, and next steps.',
      },
      intro: {
        vi: 'Bạn có 5 phút đầu giờ họp với CFO Claire để trình bày dữ liệu giữ chân khách hàng Quý 3. Hãy giữ phong thái C1: chắt lọc, thẳng thắn về sai số và gắn chặt với tác động tài chính.',
        en: 'You have five minutes with CFO Claire to brief Q3 retention trends. Deliver crisp BLUF framing, transparent caveats, and commercially actionable recommendations.',
      },
      vocab: [
        {
          en: 'actionable',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          vi: 'có thể chuyển hóa ngay thành hành động cụ thể',
          example: 'Data is only valuable when it translates into actionable priorities for the next sprint.',
          exampleVi: 'Dữ liệu chỉ có giá trị khi chuyển hóa thành ưu tiên hành động cho chặng làm việc tới.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh, làm nổi bật tầm quan trọng',
          example: 'These renewal numbers underscore the urgency of redesigning our billing alerts.',
          exampleVi: 'Các con số gia hạn này nhấn mạnh sự cấp bách phải thiết kế lại cảnh báo thanh toán.',
        },
        {
          en: 'ramification',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən/',
          vi: 'hệ quả sâu rộng, tác động dây chuyền về sau',
          example: 'Ignoring mid-market churn carries serious revenue ramifications by Q4.',
          exampleVi: 'Làm ngơ trước tỷ lệ rời bỏ phân khúc tầm trung sẽ kéo theo hệ quả doanh thu lớn vào quý 4.',
        },
        {
          en: 'alignment',
          ipa: '/əˈlaɪn.mənt/',
          vi: 'sự thống nhất định hướng giữa các bên liên quan',
          example: 'Before funding the fix, we need alignment between Finance and Product.',
          exampleVi: 'Trước khi cấp ngân sách sửa lỗi, ta cần sự thống nhất giữa Tài chính và Sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'The data [underscores] a clear [ramification]—if we get [alignment] now, our plan is immediately [actionable].',
          vi: 'Dữ liệu [nhấn mạnh] một [hệ quả] rõ rệt—nếu đạt được [sự thống nhất] ngay, kế hoạch sẽ [khả thi hành động] tức thì.',
        },
      ],
      pronunciation: [
        {
          sound: 'ramification /ˌræm.ə.fəˈkeɪ.ʃən/ · actionable /ˈæk.ʃən.ə.bəl/',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən · ˈæk.ʃən.ə.bəl/',
          tip: {
            vi: 'Nhấn âm 4 KAY trong "ramification" và âm 1 AK trong "actionable".',
            en: 'Stress KAY in "ramification" and AK in "actionable".',
          },
          example: 'actionable · underscore · ramification · alignment',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'CFO Claire', text: 'I only have five minutes before the board call—distill Q3 retention for me.' },
        { speaker: 'B', speakerLabel: 'Lead Analyst', text: 'The bottom line is that net retention dipped two points, driven by mid-market onboarding friction.' },
        { speaker: 'A', speakerLabel: 'CFO Claire', text: 'Wait—last week’s summary showed a sharp jump. Was that just noise?' },
        { speaker: 'B', speakerLabel: 'Lead Analyst', text: 'Good catch—one large annual prepayment skewed that week’s average, which was an anomaly.' },
        { speaker: 'A', speakerLabel: 'CFO Claire', text: 'Got it. Does our sample size actually warrant shifting engineering budget right now?' },
        { speaker: 'B', speakerLabel: 'Lead Analyst', text: 'With the caveat that enterprise data is early, the revenue ramifications underscore an actionable pilot this month.' },
      ],
      missionSteps: [
        {
          vi: 'Thực hiện trọn vẹn 6 lượt đối thoại với CFO Claire và tự đánh giá độ sắc gọn của câu trả lời.',
          en: 'Complete all 6 turns with CFO Claire and evaluate your concise C1 delivery.',
        },
      ],
      voicePromptEn: 'These retention figures underscore clear revenue ramifications, so securing alignment today makes our next step immediately actionable.',
      voicePromptVi: 'Các số liệu giữ chân này nhấn mạnh hệ quả doanh thu rõ rệt, nên đạt sự thống nhất hôm nay giúp bước tới hành động được ngay.',
      nextDayTeaser: {
        vi: 'Tuần 293: Xử lý câu hỏi hóc búa & áp lực từ khán giả trong Q&A!',
        en: 'Week 293: Navigating hostile & high-stakes Q&A under pressure!',
      },
      rolePlay: {
        scenario: {
          vi: 'Báo cáo tóm tắt dữ liệu giữ chân khách hàng Quý 3 với CFO Claire trước phiên họp Hội đồng.',
          en: 'Five-minute Q3 retention executive briefing with CFO Claire prior to a board call.',
        },
        partnerName: 'Claire (CFO)',
        learnerRole: 'Lead Product Analyst (Trưởng nhóm Phân tích)',
        lines: [
          {
            speaker: 'partner',
            en: 'I only have five minutes before the board call. Skip the walkthrough and distill the Q3 retention picture for me.',
            vi: 'Tôi chỉ có năm phút trước cuộc gọi với Hội đồng. Bỏ qua phần dẫn và chắt lọc bức tranh giữ chân Quý 3 giúp tôi.',
          },
          {
            speaker: 'learner',
            en: 'The bottom line is that once we strip away seasonal noise, mid-market retention slipped two points due to setup friction.',
            vi: 'Mấu chốt là khi gạt bỏ nhiễu mùa vụ, tỷ lệ giữ chân tầm trung giảm hai điểm do rào cản khi thiết lập ban đầu.',
            hint: {
              vi: 'Dùng "The bottom line is..." và "strip away noise".',
              en: 'Open with "The bottom line is..." and strip out noise.',
            },
          },
          {
            speaker: 'partner',
            en: 'Hold on—your Tuesday dashboard showed average contract value spiking. Why are we seeing a dip here?',
            vi: 'Khoan—bảng theo dõi hôm thứ Ba cho thấy giá trị hợp đồng trung bình tăng vọt. Sao ở đây lại giảm?',
          },
          {
            speaker: 'learner',
            en: 'That spike was a single enterprise prepayment anomaly that skewed the weekly mean; the underlying cohort trajectory is flat.',
            vi: 'Đợt tăng đó chỉ là một ngoại lệ trả trước lớn làm lệch số trung bình tuần; quỹ đạo thực chất của nhóm người dùng đang đi ngang.',
            hint: {
              vi: 'Giải thích bằng "anomaly", "skewed" và "trajectory".',
              en: 'Clarify using "anomaly", "skewed", and "trajectory".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair distinction. Still, is the dataset solid enough to warrant reallocating budget from acquisition?',
            vi: 'Phân biệt rất hợp lý. Nhưng bộ dữ liệu này đã đủ chắc để chuyển ngân sách từ mảng thu hút khách mới chưa?',
          },
          {
            speaker: 'learner',
            en: 'With the caveat that we should not extrapolate to enterprise yet, the Q4 revenue ramifications warrant an actionable pilot with Product alignment.',
            vi: 'Với lưu ý chưa nên suy rộng sang khối doanh nghiệp lớn, hệ quả doanh thu Quý 4 đủ cơ sở cho một thử nghiệm khả thi nếu thống nhất với team Sản phẩm.',
            hint: {
              vi: 'Kết hợp "caveat", "ramifications", "warrant" và "alignment".',
              en: 'Combine "caveat", "ramifications", "warrant", and "alignment".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w292-c1',
          label: { vi: 'Đưa kết luận cốt lõi lên đầu (BLUF)', en: 'Upfront executive framing' },
          description: { vi: 'Mở đầu thẳng vào kết luận thay vì liệt kê số liệu rời rạc.', en: 'Led immediately with the bottom line before details.' },
          maxPoints: 5,
        },
        {
          id: 'w292-c2',
          label: { vi: 'Phân biệt nhiễu, sai lệch & giới hạn', en: 'Noise, skew & caveat control' },
          description: { vi: 'Dùng chuẩn "anomaly", "skew", "caveat", "warrant".', en: 'Handled outliers and caveats without losing conviction.' },
          maxPoints: 5,
        },
        {
          id: 'w292-c3',
          label: { vi: 'Gắn số liệu với hành động tài chính', en: 'Commercial & actionable impact' },
          description: { vi: 'Chốt rõ hệ quả kinh doanh và bước triển khai tiếp theo.', en: 'Connected insights to revenue ramifications and alignment.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_293 = buildWeekLessons({
  weekNumber: 293,
  level: 'Level B2→C1',
  weekTitleVi: 'Xử lý câu hỏi hóc búa & Áp lực từ khán giả',
  weekTitleEn: 'Navigating Hostile & High-Stakes Q&A',
  days: [
    {
      dayNumber: 1,
      slug: 'buying-time-composure-under-fire',
      title: {
        vi: 'Giữ bình tĩnh & Mua thêm thời gian suy nghĩ khi bị chất vấn',
        en: 'Staying Composed & Buying Thinking Time',
      },
      subtitle: {
        vi: 'composure, unflustered, unpack, premise',
        en: 'Respond with poise instead of rushing into defensive answers',
      },
      goal: {
        vi: 'Giữ phong thái điềm tĩnh (unflustered) và dùng cụm bóc tách câu hỏi để có 3–5 giây tổ chức lập luận C1.',
        en: 'Maintain composure under pressure and buy structured thinking time by unpacking multi-part questions.',
      },
      intro: {
        vi: 'Khi bị hỏi dồn trong một phiên điều trần hay họp hội đồng, phản xạ vội vàng dễ khiến bạn rơi vào thế phòng thủ. Người nói C1 tách tiền đề (premise) của câu hỏi một cách điềm đạm để kiểm soát nhịp độ.',
        en: 'Rushing to answer an aggressive question often sounds defensive. C1 speakers stay unflustered, briefly unpack the question’s premise, and control the pacing.',
      },
      vocab: [
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'sự điềm tĩnh, tự chủ trước áp lực',
          example: 'Maintaining composure during tough questioning signals confidence even before you answer.',
          exampleVi: 'Giữ được sự điềm tĩnh khi bị chất vấn gắt đã thể hiện bản lĩnh ngay cả trước khi bạn trả lời.',
        },
        {
          en: 'unflustered',
          ipa: '/ʌnˈflʌs.tɚd/',
          vi: 'không bối rối, bình thản trước tình huống bất ngờ',
          example: 'She remained completely unflustered despite three consecutive interruptions.',
          exampleVi: 'Cô ấy vẫn hoàn toàn bình thản dù bị ngắt lời ba lần liên tiếp.',
        },
        {
          en: 'unpack',
          ipa: '/ʌnˈpæk/',
          vi: 'bóc tách từng lớp ý của một vấn đề hoặc câu hỏi phức tạp',
          example: 'There are two separate issues bundled in that question—let me unpack them one by one.',
          exampleVi: 'Có hai vấn đề tách biệt nằm trong câu hỏi đó—hãy để tôi bóc tách từng ý một.',
        },
        {
          en: 'premise',
          ipa: '/ˈprem.ɪs/',
          vi: 'tiền đề, giả định ngầm làm nền cho câu hỏi',
          example: 'Before answering, I want to examine the underlying premise of your point.',
          exampleVi: 'Trước khi trả lời, tôi muốn xem xét tiền đề ngầm đằng sau ý của bạn.',
        },
      ],
      patterns: [
        {
          en: 'That is an important point—let me [unpack] the two parts of that question and address the core [premise] first.',
          vi: 'Đó là điểm rất đáng chú ý—hãy để tôi [bóc tách] hai vế của câu hỏi và xử lý [tiền đề] cốt lõi trước.',
          note: {
            vi: 'Cụm "let me unpack..." giúp bạn giành lại quyền điều nhịp và có thêm vài giây sắp xếp ý.',
            en: '"Let me unpack..." buys 3–5 seconds of mental runway without awkward filler words.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'composure /kəmˈpoʊ.ʒɚ/ · premise /ˈprem.ɪs/',
          ipa: '/kəmˈpoʊ.ʒɚ · ˈprem.ɪs/',
          tip: {
            vi: 'Âm giữa của "composure" là /ʒ/ (giống âm trong "vision"), không đọc thành /z/ hay /s/.',
            en: 'Use a voiced /ʒ/ in "composure" (as in "measure"), keeping the opening syllable light.',
          },
          example: 'composure · unflustered · unpack · premise',
        },
      ],
      audioLines: [
        'In high-stakes Q&A, losing composure hurts your message far more than a brief pause.',
        'Staying unflustered begins with slowing your breath and acknowledging the question cleanly.',
        'When someone fires a rapid three-part critique, unpack the layers before responding.',
        'By clarifying the premise first, you steer the exchange back onto solid ground.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành bóc tách một câu hỏi kép khó bằng "Let me unpack...".',
          en: 'Shadow the 4 lines and practice unpacking a double-barreled question calmly.',
        },
      ],
      voicePromptEn: 'That raises two separate concerns—let me stay unflustered, unpack each layer, and address the core premise first.',
      voicePromptVi: 'Điều đó đặt ra hai mối bận tâm riêng—hãy để tôi giữ bình tĩnh, bóc tách từng lớp và xử lý tiền đề cốt lõi trước.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghệ thuật xoay trục và tái định khung câu hỏi gài bẫy (Loaded Questions)!',
        en: 'Day 2: Bridging and reframing loaded questions cleanly!',
      },
    },
    {
      dayNumber: 2,
      slug: 'bridging-reframing-loaded-questions',
      title: {
        vi: 'Xoay trục & Tái định khung câu hỏi gài bẫy (Loaded Questions)',
        en: 'Bridging & Reframing Loaded Questions',
      },
      subtitle: {
        vi: 'loaded question, reframe, false dichotomy, pivot back',
        en: 'Escape binary traps without sounding evasive',
      },
      goal: {
        vi: 'Nhận diện bẫy lựa chọn nhị phân (false dichotomy) và tái định khung câu hỏi về trọng tâm chiến lược.',
        en: 'Spot loaded premises and false dichotomies, then reframe and pivot smoothly.',
      },
      intro: {
        vi: 'Câu hỏi gài bẫy thường ép bạn vào thế "chọn sai cũng chết": ví dụ "Tại sao đội bạn lại hy sinh chất lượng để chạy kịp tiến độ?". Nếu trả lời thẳng "Không phải vậy", bạn vẫn bị kẹt trong khung tiêu cực đó. Hãy tái định khung (reframe) ngay.',
        en: 'Loaded questions trap you inside a hostile frame, like "Why did your team sacrifice quality for speed?" Answering literally validates the trap. Reframe the false dichotomy first.',
      },
      vocab: [
        {
          en: 'loaded question',
          ipa: '/ˌloʊ.dɪd ˈkwes.tʃən/',
          vi: 'câu hỏi gài bẫy chứa sẵn giả định bất lợi',
          example: 'Asking "When will you stop ignoring customer feedback?" is a classic loaded question.',
          exampleVi: 'Hỏi "Bao giờ anh mới ngừng phớt lờ góp ý khách hàng?" là một câu hỏi gài bẫy kinh điển.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'tái định khung, đặt lại vấn đề theo góc nhìn công bằng hơn',
          example: 'Rather than accepting the blame frame, reframe the conversation around measurable trade-offs.',
          exampleVi: 'Thay vì chấp nhận khung quy trách nhiệm, hãy đặt lại cuộc trao đổi xoay quanh các đánh đổi đo lường được.',
        },
        {
          en: 'false dichotomy',
          ipa: '/fɔːls daɪˈkɑː.t̬ə.mi/',
          vi: 'ngụy biện hai chọn một (ép chọn giữa hai cực khi thực tế có nhiều hướng)',
          example: 'Framing security and speed as opposites creates a false dichotomy.',
          exampleVi: 'Đặt bảo mật và tốc độ ở hai cực đối nghịch là tạo ra một thế chọn một giả tạo.',
        },
        {
          en: 'pivot back',
          ipa: '/ˈpɪv.ət bæk/',
          vi: 'xoay trục quay lại thông điệp cốt lõi',
          example: 'Acknowledge the concern briefly, then pivot back to the verified safeguards in place.',
          exampleVi: 'Ghi nhận băn khoăn thật ngắn gọn, rồi xoay trục quay lại các lớp bảo vệ đã kiểm chứng.',
        },
      ],
      patterns: [
        {
          en: 'I think framing this as A versus B sets up a [false dichotomy]—a better way to [reframe] it is around [resilience].',
          vi: 'Tôi cho rằng đặt thành A đối đầu B tạo ra [thế chọn một giả tạo]—cách [tái định khung] đúng hơn là xoay quanh [tính bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'dichotomy /daɪˈkɑː.t̬ə.mi/ · reframe /ˌriːˈfreɪm/',
          ipa: '/daɪˈkɑː.t̬ə.mi · ˌriːˈfreɪm/',
          tip: {
            vi: 'Chữ "ch" trong "dichotomy" đọc là /k/ (die-KOT-uh-mee), tuyệt đối không đọc thành /tʃ/.',
            en: 'Pronounce "ch" in "dichotomy" as /k/: die-KOT-uh-mee, never /tʃ/.',
          },
          example: 'loaded question · reframe · false dichotomy · pivot back',
        },
      ],
      audioLines: [
        'A loaded question smuggles an accusation into the grammar before you even open your mouth.',
        'If someone asks why you chose speed over safety, point out that false dichotomy politely.',
        'Reframe the exchange around how automated testing accelerated both quality and delivery.',
        'Then pivot back to your core evidence so the audience remembers facts, not the accusation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện phản biện câu hỏi gài bẫy: "Why are you cutting corners on compliance?"',
          en: 'Shadow the 4 lines and reframe the trap: "Why are you cutting corners on compliance?"',
        },
      ],
      voicePromptEn: 'That framing creates a false dichotomy between speed and rigor; let me reframe it and pivot back to our verified safeguards.',
      voicePromptVi: 'Cách đặt vấn đề đó tạo ra thế chọn một giả tạo giữa tốc độ và sự chặt chẽ; hãy để tôi tái định khung và quay lại các lớp bảo vệ đã kiểm chứng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Công nhận phản biện sắc sảo mà không nhượng bộ lập trường!',
        en: 'Day 3: Validating pushback without conceding your core position!',
      },
    },
    {
      dayNumber: 3,
      slug: 'acknowledging-pushback-without-conceding',
      title: {
        vi: 'Ghi nhận phản biện khéo léo mà không nhượng bộ lập trường',
        en: 'Acknowledging Pushback Without Caving In',
      },
      subtitle: {
        vi: 'pushback, merit, concede, stand one’s ground',
        en: 'Validate legitimate concerns while holding firm on core evidence',
      },
      goal: {
        vi: 'Thể hiện sự cầu thị với phần hợp lý của phản biện (merit) nhưng vẫn giữ vững lập trường (stand your ground).',
        en: 'Grant partial merit where deserved without conceding your central conclusion.',
      },
      intro: {
        vi: 'Bác bỏ hoàn toàn câu hỏi khiến bạn trông bảo thủ, còn đồng ý hết lại làm sụp đổ đề xuất. Kỹ năng C1 nằm ở ranh giới tinh tế: thừa nhận điểm có lý (merit) của phản biện rồi giữ vững trục chính.',
        en: 'Flat denial sounds rigid, while total agreement sinks your proposal. C1 mastery lies in granting real merit to pushback while standing your ground on the main conclusion.',
      },
      vocab: [
        {
          en: 'pushback',
          ipa: '/ˈpʊʃ.bæk/',
          vi: 'sự phản kháng, phản biện gay gắt từ người nghe',
          example: 'Expect sharp pushback from regional leads when you propose centralizing procurement.',
          exampleVi: 'Hãy chuẩn bị đón nhận phản biện gay gắt từ trưởng vùng khi đề xuất tập trung hóa mua sắm.',
        },
        {
          en: 'merit',
          ipa: '/ˈmer.ɪt/',
          vi: 'giá trị hợp lý, phần đáng ghi nhận trong một lập luận',
          example: 'There is genuine merit to your point about transition costs in quarter one.',
          exampleVi: 'Ý kiến của bạn về chi phí chuyển đổi trong quý 1 có điểm rất hợp lý.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'thừa nhận, nhượng bộ một điểm cụ thể',
          example: 'I will concede that our initial timeline was tight, yet the strategic logic holds.',
          exampleVi: 'Tôi thừa nhận tiến độ ban đầu hơi gấp, nhưng logic chiến lược vẫn giữ nguyên giá trị.',
        },
        {
          en: 'stand one’s ground',
          ipa: '/stænd wʌnz ɡraʊnd/',
          vi: 'giữ vững lập trường, không lùi bước trước sức ép',
          example: 'When the facts are on your side, stand your ground calmly without raising your voice.',
          exampleVi: 'Khi dữ kiện đứng về phía bạn, hãy bình tĩnh giữ vững lập trường mà không cần lớn tiếng.',
        },
      ],
      patterns: [
        {
          en: 'I [concede] there is real [merit] to that [pushback] on timing; however, on scope we must [stand our ground].',
          vi: 'Tôi [thừa nhận] phần [phản biện] về thời gian có [điểm hợp lý]; tuy vậy về phạm vi, ta phải [giữ vững lập trường].',
        },
      ],
      pronunciation: [
        {
          sound: 'concede /kənˈsiːd/ · merit /ˈmer.ɪt/',
          ipa: '/kənˈsiːd · ˈmer.ɪt/',
          tip: {
            vi: 'Kéo nhẹ nguyên âm dài /iː/ trong "concede" và giữ âm cuối /d/ rõ để phân biệt với "conceit".',
            en: 'Hold the long /iː/ in "concede" and voice the final /d/ clearly so it does not sound like "conceit".',
          },
          example: 'pushback · merit · concede · stand one’s ground',
        },
      ],
      audioLines: [
        'Healthy pushback is not always hostility; often it is a stakeholder testing whether you did your homework.',
        'When a critic raises a fair operational risk, grant the merit openly instead of brushing it aside.',
        'Conceding a minor detail actually boosts your persuasion when you pivot to the bigger point.',
        'Once you validate what is true, you can stand your ground firmly on the core recommendation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tập đáp lại một ý phản biện bằng cấu trúc "I concede there is merit to..., yet...".',
          en: 'Shadow the 4 lines and respond to a hypothetical pushback using "I concede there is merit to..., yet...".',
        },
      ],
      voicePromptEn: 'While I concede there is merit to that pushback on short-term workload, we should stand our ground on the long-term standard.',
      voicePromptVi: 'Dù thừa nhận phản biện về khối lượng việc ngắn hạn có điểm hợp lý, ta vẫn nên giữ vững lập trường về tiêu chuẩn dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe xử lý các pha "bắt bẻ số liệu" (Gotcha challenges) ngay tại chỗ!',
        en: 'Day 4: Listening drill on handling "gotcha" challenges to your numbers!',
      },
    },
    {
      dayNumber: 4,
      slug: 'handling-gotcha-data-challenges',
      title: {
        vi: 'Đối phó pha bắt bẻ số liệu & chất vấn soi xét gắt',
        en: 'Handling "Gotcha" Challenges on Numbers',
      },
      subtitle: {
        vi: 'scrutinize, cherry-pick, substantiate, discrepancy',
        en: 'Defend methodology and expose selective counter-examples calmly',
      },
      goal: {
        vi: 'Nghe nhận diện chiêu chọn lọc số liệu có lợi (cherry-picking) và chứng minh tính xác thực của báo cáo.',
        en: 'Spot selective cherry-picking during Q&A and substantiate discrepancies cleanly.',
      },
      intro: {
        vi: 'Trong các buổi họp căng thẳng, đối phương có thể trích một con số lẻ để bác bỏ toàn bộ bài trình bày của bạn. Hôm nay bạn luyện tai bắt lỗi "cherry-pick" và phản hồi bằng bằng chứng vững chắc.',
        en: 'Under hostile scrutiny, critics often spotlight one isolated figure to discredit an entire strategy. Today you train your ear to spot cherry-picking and substantiate your methodology.',
      },
      vocab: [
        {
          en: 'scrutinize',
          ipa: '/ˈskruː.t̬ə.naɪz/',
          vi: 'soi xét kỹ lưỡng từng chi tiết nhỏ',
          example: 'Investors will scrutinize every assumption behind your customer acquisition forecast.',
          exampleVi: 'Nhà đầu tư sẽ soi xét kỹ từng giả định đằng sau dự báo chi phí thu hút khách hàng của bạn.',
        },
        {
          en: 'cherry-pick',
          ipa: '/ˈtʃer.i.pɪk/',
          vi: 'nhặt chọn thiên lệch (chỉ lấy ví dụ có lợi cho mình)',
          example: 'Quoting one sluggish week in August cherry-picks the data and misses the annual trend.',
          exampleVi: 'Trích dẫn một tuần chững lại trong tháng Tám là chọn lọc thiên lệch và bỏ qua xu hướng cả năm.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh bằng dữ kiện, bằng chứng xác thực',
          example: 'Every savings figure in this deck is substantiated by audited vendor invoices.',
          exampleVi: 'Mọi con số tiết kiệm trong bộ slide này đều được chứng minh bằng hóa đơn nhà cung cấp đã kiểm toán.',
        },
        {
          en: 'discrepancy',
          ipa: '/dɪˈskrep.ən.si/',
          vi: 'sự chênh lệch, không khớp giữa hai nguồn số liệu',
          example: 'The minor discrepancy stems from differing cut-off dates between CRM and billing.',
          exampleVi: 'Sự chênh lệch nhỏ bắt nguồn từ ngày chốt sổ khác nhau giữa CRM và hệ thống hóa đơn.',
        },
      ],
      patterns: [
        {
          en: 'That [discrepancy] is easily explained—if we avoid [cherry-picking] one outlier, audited records [substantiate] the broader trend.',
          vi: 'Sự [không khớp] đó rất dễ giải thích—nếu tránh [chọn lọc thiên lệch] một ngoại lệ, hồ sơ kiểm toán [chứng minh] xu hướng chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutinize /ˈskruː.t̬ə.naɪz/ · discrepancy /dɪˈskrep.ən.si/',
          ipa: '/ˈskruː.t̬ə.naɪz · dɪˈskrep.ən.si/',
          tip: {
            vi: 'Đọc chắc cụm phụ âm đầu /skr/ trong "scrutinize" và nhấn âm 2 KREP trong "discrepancy".',
            en: 'Hit the crisp /skr/ cluster in "scrutinize" and stress KREP in "discrepancy".',
          },
          example: 'scrutinize · cherry-pick · substantiate · discrepancy',
        },
      ],
      audioLines: [
        'When auditors scrutinize your deck, expect someone to probe any apparent discrepancy between slides.',
        'Sometimes a challenger will cherry-pick one bad month to argue that the whole initiative failed.',
        'Stay calm, point to the full twelve-month baseline, and explain the cut-off logic cleanly.',
        'When your claims are substantiated by primary records, gotcha questions lose their sting.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 tình huống Q&A và chọn cách phản hồi chuẩn xác nhất trong bài Listening Quiz.',
          en: 'Listen to the 3 Q&A scenarios and select the strongest analytical response.',
        },
      ],
      voicePromptEn: 'Rather than cherry-picking one sluggish week, let me substantiate why the minor discrepancy disappears across the full quarter.',
      voicePromptVi: 'Thay vì chọn lọc thiên lệch một tuần chậm, hãy để tôi chứng minh vì sao sự chênh lệch nhỏ biến mất khi nhìn cả quý.',
      nextDayTeaser: {
        vi: 'Ngày 5: Cách nói "Tôi chưa có câu trả lời ngay" mà vẫn giữ trọn uy tín!',
        en: 'Day 5: Owning unknowns transparently without losing authority!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng lời chất vấn gắt và chọn phương án phản hồi bản lĩnh, chính xác nhất.',
          en: 'Listen to each sharp Q&A challenge and choose the strongest executive response.',
        },
        items: [
          {
            id: 'w293-q1',
            audioText: 'Your slide says retention rose four percent, yet our Denver branch lost two clients in July. Are your numbers fabricated?',
            question: {
              vi: 'Phản hồi nào xử lý chuẩn xác nhất cáo buộc này?',
              en: 'Which response handles this accusation most effectively?',
            },
            options: [
              'Denver always underperforms, so we left them out completely.',
              'Two accounts in one branch reflect cherry-picking; audited company-wide data substantiates the four-percent gain.',
              'We guessed the four-percent figure to keep the slide simple.',
              'You are completely wrong to scrutinize branch-level churn.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chỉ ra việc lấy lẻ hai khách hàng ở một chi nhánh là cherry-picking và viện dẫn dữ liệu toàn công ty đã kiểm chứng.',
              en: 'Exposes the cherry-picked branch example while grounding the answer in company-wide audited records.',
            },
          },
          {
            id: 'w293-q2',
            audioText: 'Page four lists net revenue at nine point two million, while Finance’s memo says nine point zero million. Why the contradiction?',
            question: {
              vi: 'Đâu là cách giải thích chênh lệch chuyên nghiệp nhất?',
              en: 'What is the most professional explanation of the discrepancy?',
            },
            options: [
              'Someone in Finance must have mistyped their report.',
              'Ignore the difference—two hundred thousand is basically noise.',
              'The discrepancy comes from differing cut-off dates: our slide includes Friday’s cleared invoices.',
              'Let us skip this question and move to the roadmap.',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Nêu rõ nguyên nhân kỹ thuật (khác ngày chốt sổ) giúp giải tỏa nghi ngờ ngay lập tức.',
              en: 'Explaining the exact accounting cut-off difference resolves the discrepancy transparently.',
            },
          },
          {
            id: 'w293-q3',
            audioText: 'If you cannot guarantee zero downtime after migration, why should we approve this today?',
            question: {
              vi: 'Làm sao xử lý thế gài "bảo đảm tuyệt đối 0% rủi ro"?',
              en: 'How should you address an unrealistic demand for zero downtime?',
            },
            options: [
              'Promise zero downtime anyway so the project gets approved.',
              'Reframe the false dichotomy: zero risk is impossible, yet phased rollbacks keep impact under five minutes.',
              'Say downtime does not matter to customers.',
              'Blame the infrastructure vendor for any future outage.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tái định khung thay vì hứa hão, đưa ra cơ chế kiểm soát rủi ro cụ thể.',
              en: 'Reframes the impossible zero-risk premise into concrete mitigation thresholds.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'owning-unknowns-with-authority',
      title: {
        vi: 'Nói "Tôi chưa rõ" một cách minh bạch và đầy uy tín',
        en: 'Saying "I Don’t Know" Without Losing Authority',
      },
      subtitle: {
        vi: 'transparent, speculate, follow up, credibility',
        en: 'Avoid guessing under pressure and turn gaps into concrete commitments',
      },
      goal: {
        vi: 'Từ chối đoán mò khi thiếu dữ kiện và cam kết thời điểm phản hồi cụ thể để bảo toàn uy tín.',
        en: 'Decline to speculate on missing figures and issue a time-bound follow-up commitment.',
      },
      intro: {
        vi: 'Sai lầm lớn nhất trong Q&A là tự bịa con số ước lượng để không bị mất mặt. Nếu bị phát hiện sai, toàn bộ bài nói sẽ mất sạch độ tin cậy (credibility). Hãy minh bạch và chốt lịch phản hồi rõ ràng.',
        en: 'The fastest way to destroy credibility in Q&A is guessing a number just to avoid saying you do not know. C1 leaders refuse to speculate and lock in a crisp follow-up.',
      },
      vocab: [
        {
          en: 'transparent',
          ipa: '/trænsˈpær.ənt/',
          vi: 'minh bạch, thẳng thắn không giấu giếm',
          example: 'Being transparent about a missing data point earns far more respect than bluffing.',
          exampleVi: 'Minh bạch về một dữ kiện còn thiếu mang lại sự tôn trọng lớn hơn nhiều so với nói liều.',
        },
        {
          en: 'speculate',
          ipa: '/ˈspek.jə.leɪt/',
          vi: 'suy đoán thiếu căn cứ chắc chắn',
          example: 'Rather than speculate on vendor pricing, I will confirm the exact quote by tomorrow noon.',
          exampleVi: 'Thay vì suy đoán về giá nhà cung cấp, tôi sẽ xác nhận báo giá chính xác trước trưa mai.',
        },
        {
          en: 'follow up',
          ipa: '/ˈfɑː.loʊ ʌp/',
          vi: 'theo sát và gửi bổ sung thông tin sau buổi họp',
          example: 'I will follow up with the regional breakdown as soon as the warehouse audit closes.',
          exampleVi: 'Tôi sẽ gửi bổ sung phần phân tích theo vùng ngay khi đợt kiểm kho kết thúc.',
        },
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'uy tín, độ tin cậy chuyên môn',
          example: 'One inaccurate guess can erode months of hard-won credibility.',
          exampleVi: 'Chỉ một lần đoán sai có thể bào mòn uy tín gây dựng suốt nhiều tháng.',
        },
      ],
      patterns: [
        {
          en: 'To be [transparent], I do not have that figure in front of me—rather than [speculate], I will [follow up] by [Thursday at 3 p.m.].',
          vi: 'Nói [minh bạch], tôi chưa có con số đó ngay trước mặt—thay vì [suy đoán], tôi sẽ [gửi bổ sung] trước [3 giờ chiều thứ Năm].',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/ · credibility /ˌkred.əˈbɪl.ə.t̬i/',
          ipa: '/ˈspek.jə.leɪt · ˌkred.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Trong "credibility", nhấn âm 3 BIL; giữ âm /t̬/ nhẹ ở "ity" theo giọng Mỹ.',
            en: 'Stress BIL in "credibility" and tap the final /t̬/ lightly in US pronunciation.',
          },
          example: 'transparent · speculate · follow up · credibility',
        },
      ],
      audioLines: [
        'Nothing undermines a presenter’s credibility faster than inventing a number under pressure.',
        'When a question reaches beyond your verified dataset, stay calm and be transparent.',
        'Tell the room plainly that you prefer not to speculate on unverified figures.',
        'Then share what you do know and commit to an exact deadline to follow up.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói mạch lạc câu từ chối đoán mò kèm cam kết thời hạn gửi lại.',
          en: 'Shadow the 4 lines and rehearse declining to speculate with a time-bound follow-up.',
        },
      ],
      voicePromptEn: 'To be transparent, I do not want to speculate on that breakdown—I will verify it with Finance and follow up by noon.',
      voicePromptVi: 'Nói minh bạch thì tôi không muốn suy đoán về phần phân tích đó—tôi sẽ đối chiếu với Tài chính và gửi lại trước trưa.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây ứng phó tình huống Q&A căng thẳng!',
        en: 'Day 6: 8-second Speed Drill for high-stakes Q&A pivots!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week293-hostile-qa-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Xử lý câu hỏi gắt trong 8 giây',
        en: 'Speed Drill: High-Pressure Q&A Deflection & Precision',
      },
      subtitle: {
        vi: 'deflect, disarm, conciliatory, pertinent',
        en: 'Stay composed, disarm hostility, and anchor every answer in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi câu hỏi công kích, câu hỏi ngoài lề hoặc thiếu dữ kiện chỉ trong 8 giây đầy bản lĩnh.',
        en: 'Respond to hostile, off-topic, or data-gap challenges inside 8 seconds with poise.',
      },
      intro: {
        vi: 'Bài Speed Drill hôm nay thử thách khả năng giữ cái đầu lạnh khi khán giả chất vấn gay gắt. Hãy hóa giải căng thẳng (disarm) và đưa câu chuyện về đúng trọng tâm thích đáng (pertinent).',
        en: 'Today’s Speed Drill tests your composure when facing pointed skepticism. Disarm tension smoothly and steer straight to what is pertinent.',
      },
      vocab: [
        {
          en: 'deflect',
          ipa: '/dɪˈflekt/',
          vi: 'chuyển hướng, gạt khéo đòn công kích sang trọng tâm khác',
          example: 'She deflected the personal jab with humor and returned immediately to the project milestones.',
          exampleVi: 'Cô ấy gạt khéo lời công kích cá nhân bằng sự hài hước và quay ngay về các cột mốc dự án.',
        },
        {
          en: 'disarm',
          ipa: '/dɪsˈɑːrm/',
          vi: 'làm dịu, tước bỏ sự căng thẳng đối đầu của đối phương',
          example: 'Agreeing with the critic’s underlying goal can instantly disarm a tense room.',
          exampleVi: 'Đồng thuận với mục tiêu cốt lõi của người phản biện có thể làm dịu cả khán phòng ngay tức thì.',
        },
        {
          en: 'conciliatory',
          ipa: '/kənˈsɪl.i.ə.tɔːr.i/',
          vi: 'mang tính hòa giải, thiện chí xoa dịu',
          example: 'Opening with a conciliatory tone prevents technical debates from turning personal.',
          exampleVi: 'Mở đầu bằng giọng điệu thiện chí giúp tranh luận kỹ thuật không biến thành công kích cá nhân.',
        },
        {
          en: 'pertinent',
          ipa: '/ˈpɝː.tən.ənt/',
          vi: 'đúng trọng tâm, liên quan trực tiếp tới vấn đề đang xét',
          example: 'Let us keep Q&A focused on details pertinent to next quarter’s budget vote.',
          exampleVi: 'Hãy giữ phần hỏi đáp tập trung vào các chi tiết liên quan trực tiếp tới biểu quyết ngân sách quý tới.',
        },
      ],
      patterns: [
        {
          en: 'I appreciate that concern—to keep things [pertinent] to today’s decision, let us focus on the verified risk controls.',
          vi: 'Tôi trân trọng mối bận tâm đó—để giữ trao đổi [đúng trọng tâm] quyết định hôm nay, hãy tập trung vào các chốt kiểm soát rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'conciliatory /kənˈsɪl.i.ə.tɔːr.i/ · pertinent /ˈpɝː.tən.ənt/',
          ipa: '/kənˈsɪl.i.ə.tɔːr.i · ˈpɝː.tən.ənt/',
          tip: {
            vi: 'Nhấn âm 2 SIL trong "conciliatory" và âm 1 PER trong "pertinent".',
            en: 'Stress SIL in "conciliatory" and PER in "pertinent".',
          },
          example: 'deflect · disarm · conciliatory · pertinent',
        },
      ],
      audioLines: [
        'A sharp Q&A responder never matches hostility with hostility; a conciliatory opener disarms the room.',
        'When a tangent threatens to derail your session, acknowledge it and pivot to what is pertinent.',
        'Buy yourself a breath by unpacking loaded premises cleanly.',
        'Answer each high-pressure prompt below in eight steady seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống Speed Drill trong 8 giây với tông giọng điềm tĩnh.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds while maintaining calm vocal pacing.',
        },
      ],
      voicePromptEn: 'A conciliatory opener can disarm hostility, letting you deflect tangents and focus on what is pertinent.',
      voicePromptVi: 'Lời mở đầu thiện chí có thể làm dịu thái độ đối đầu, giúp bạn gạt ý lạc đề và tập trung vào điều cốt lõi.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai bảo vệ chính sách mới trong buổi họp toàn công ty!',
        en: 'Day 7: Role-Play defending a controversial policy in an All-Hands Q&A!',
      },
      speedDrill: [
        {
          id: 'w293-sd1',
          promptEn: 'A skeptic asks: "Why are you sacrificing customer trust just to hit automated support targets?"',
          promptVi: 'Một người hoài nghi hỏi: "Sao bạn lại hy sinh niềm tin khách hàng chỉ để chạy chỉ tiêu hỗ trợ tự động?"',
          sampleAnswerEn: 'That is a false dichotomy—automation clears routine tickets so humans spend deeper time on complex trust issues.',
          sampleAnswerVi: 'Đó là thế chọn một giả tạo—tự động hóa xử lý yêu cầu đơn giản để nhân sự dành thời gian sâu hơn cho các ca cần niềm tin.',
          targetSeconds: 8,
        },
        {
          id: 'w293-sd2',
          promptEn: 'Someone asks for an exact legal penalty estimate that you have not reviewed with Legal yet.',
          promptVi: 'Có người hỏi con số ước tính phạt pháp lý chính xác mà bạn chưa rà soát với bộ phận Pháp chế.',
          sampleAnswerEn: 'To stay transparent, I will not speculate on legal exposure; I will confirm with Counsel and follow up by five.',
          sampleAnswerVi: 'Để minh bạch, tôi sẽ không suy đoán về rủi ro pháp lý; tôi sẽ xác nhận với Pháp chế và phản hồi trước năm giờ.',
          targetSeconds: 8,
        },
        {
          id: 'w293-sd3',
          promptEn: 'A vocal manager raises a legitimate point about training load, then tells you to scrap the rollout.',
          promptVi: 'Một quản lý nêu đúng khó khăn về tải đào tạo, rồi yêu cầu bạn hủy luôn kế hoạch triển khai.',
          sampleAnswerEn: 'I concede there is merit to easing training load, yet we must stand our ground on launching with phased support.',
          sampleAnswerVi: 'Tôi thừa nhận việc giảm tải đào tạo là hợp lý, nhưng ta vẫn giữ lập trường triển khai theo lộ trình có hỗ trợ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week293-townhall-qa-roleplay',
      title: {
        vi: 'Nhập vai C1: Bảo vệ chính sách gây tranh cãi tại All-Hands Q&A',
        en: 'Role-Play: Defending a Controversial Policy in an All-Hands Q&A',
      },
      subtitle: {
        vi: 'candid, reconcile, mitigate, tenable',
        en: '6-turn high-stakes Q&A with skeptical Director Marcus',
      },
      goal: {
        vi: 'Xử lý trọn vẹn 6 lượt hỏi đáp gắt gao cùng Giám đốc Marcus với phong thái minh bạch, sắc bén.',
        en: 'Handle 6 turns of pointed questioning from Director Marcus with composure and authority.',
      },
      intro: {
        vi: 'Bạn đang chủ trì phần Q&A sau khi công bố chính sách cắt giảm công cụ phần mềm trùng lặp. Giám đốc Vận hành Marcus đặt những câu hỏi rất gắt trước toàn công ty. Hãy giữ bình tĩnh và thuyết phục!',
        en: 'You are hosting the All-Hands Q&A after announcing a software consolidation policy. Operations Director Marcus challenges you openly. Keep your composure and persuade.',
      },
      vocab: [
        {
          en: 'candid',
          ipa: '/ˈkæn.dɪd/',
          vi: 'thẳng thắn, chân thật và không né tránh',
          example: 'Employees value a candid explanation of budget trade-offs over vague corporate slogans.',
          exampleVi: 'Nhân viên trân trọng lời giải thích thẳng thắn về đánh đổi ngân sách hơn những khẩu hiệu mơ hồ.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, kết nối hai quan điểm hay dữ kiện tưởng như trái ngược',
          example: 'Our phased rollout reconciles cost discipline with team productivity.',
          exampleVi: 'Lộ trình triển khai từng giai đoạn dung hòa được kỷ luật chi phí với năng suất nhóm.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu mức độ tác động tiêu cực hoặc rủi ro',
          example: 'Dedicated migration coaches will mitigate disruption during the switchover.',
          exampleVi: 'Các chuyên viên hỗ trợ chuyển đổi riêng sẽ giảm thiểu gián đoạn trong lúc chuyển hệ thống.',
        },
        {
          en: 'tenable',
          ipa: '/ˈten.ə.bəl/',
          vi: 'đứng vững được, khả thi để bảo vệ lâu dài',
          example: 'Maintaining four overlapping chat platforms is no longer financially tenable.',
          exampleVi: 'Duy trì bốn nền tảng chat trùng lặp không còn khả thi về mặt tài chính nữa.',
        },
      ],
      patterns: [
        {
          en: 'To be [candid], the status quo is no longer [tenable], so our transition plan [mitigates] risk while [reconciling] both priorities.',
          vi: 'Nói [thẳng thắn], hiện trạng không còn [duy trì nổi] nữa, nên kế hoạch chuyển đổi giúp [giảm thiểu] rủi ro và [dung hòa] cả hai ưu tiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈrek.ən.saɪl · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Nhấn âm 1 REK trong "reconcile" (âm cuối /saɪl/) và âm 1 MIT trong "mitigate".',
            en: 'Stress REK in "reconcile" (ending cleanly on /saɪl/) and MIT in "mitigate".',
          },
          example: 'candid · reconcile · mitigate · tenable',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Director Marcus', text: 'Let us be candid: isn’t this tool consolidation just cutting costs at the expense of engineering velocity?' },
        { speaker: 'B', speakerLabel: 'Program Lead', text: 'I appreciate the pushback, Marcus, yet framing it as cost versus speed sets up a false dichotomy.' },
        { speaker: 'A', speakerLabel: 'Director Marcus', text: 'Fine, but my leads saw a two-day slowdown during the trial. How do you explain that discrepancy?' },
        { speaker: 'B', speakerLabel: 'Program Lead', text: 'I concede there is merit to that friction—the dip happened on day one before SSO scripts were patched.' },
        { speaker: 'A', speakerLabel: 'Director Marcus', text: 'Can you guarantee zero lost hours if we migrate all forty teams next Monday?' },
        { speaker: 'B', speakerLabel: 'Program Lead', text: 'I will not speculate on zero disruption, yet keeping four overlapping licenses is untenable, and our coaches will mitigate the handoff.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại All-Hands Q&A cùng Giám đốc Marcus.',
          en: 'Complete all 6 All-Hands Q&A turns with Director Marcus.',
        },
      ],
      voicePromptEn: 'To be candid, supporting four duplicate tools is no longer tenable, and our migration coaches will mitigate disruption to reconcile cost and speed.',
      voicePromptVi: 'Thẳng thắn mà nói, duy trì bốn công cụ trùng lặp không còn khả thi nữa, và đội hỗ trợ chuyển đổi sẽ giảm thiểu gián đoạn để dung hòa chi phí lẫn tốc độ.',
      nextDayTeaser: {
        vi: 'Tuần 294: Nghệ thuật đặt câu hỏi sắc bén trong các cuộc họp chiến lược!',
        en: 'Week 294: Asking high-leverage strategic questions in executive meetings!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên Q&A toàn công ty về kế hoạch hợp nhất công cụ phần mềm cùng Giám đốc Vận hành Marcus.',
          en: 'Company All-Hands Q&A defending a software consolidation policy with Operations Director Marcus.',
        },
        partnerName: 'Marcus (Operations Director)',
        learnerRole: 'Program Lead (Trưởng dự án Chuyển đổi)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us be candid—why is leadership prioritizing licensing savings over day-to-day engineering productivity?',
            vi: 'Hãy nói thẳng thắn đi—vì sao ban lãnh đạo lại đặt tiết kiệm bản quyền lên trên năng suất hằng ngày của đội ngũ kỹ sư?',
          },
          {
            speaker: 'learner',
            en: 'That framing sets up a false dichotomy, Marcus—maintaining four fragmented tools is untenable, and unifying them cuts cross-team handoff delays.',
            vi: 'Cách đặt vấn đề đó tạo ra thế chọn một giả tạo đấy Marcus—duy trì bốn công cụ phân mảnh không còn khả thi, và hợp nhất giúp giảm độ trễ phối hợp liên nhóm.',
            hint: {
              vi: 'Gọi tên "false dichotomy" và dùng "untenable".',
              en: 'Name the "false dichotomy" and explain why fragmentation is "untenable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Even so, two squads reported lost hours during the beta, whereas your slide claims faster onboarding. How do you reconcile that?',
            vi: 'Dù vậy, hai nhóm báo mất thời gian trong bản thử nghiệm, trong khi slide của bạn lại nói nhanh hơn. Bạn dung hòa sao?',
          },
          {
            speaker: 'learner',
            en: 'I concede there is merit to their early friction—that dip occurred on day one before our migration patch, and the four-week trend substantiates faster throughput.',
            vi: 'Tôi thừa nhận vướng mắc ban đầu là có thật—cú sụt đó xảy ra ở ngày đầu trước bản vá chuyển đổi, còn xu hướng bốn tuần chứng minh năng suất tăng.',
            hint: {
              vi: 'Thừa nhận "merit", giải thích nguyên nhân và dùng "substantiates".',
              en: 'Grant partial "merit", clarify the day-one context, and cite "substantiates".',
            },
          },
          {
            speaker: 'partner',
            en: 'What will the exact support ticket volume be in week one if we move every department at once?',
            vi: 'Lượng yêu cầu hỗ trợ chính xác trong tuần đầu sẽ là bao nhiêu nếu ta chuyển toàn bộ phòng ban cùng lúc?',
          },
          {
            speaker: 'learner',
            en: 'To remain transparent, I will not speculate on an exact count—instead we are staggering waves to mitigate risk, and I will follow up with capacity projections tomorrow.',
            vi: 'Để minh bạch, tôi không suy đoán con số chính xác—thay vào đó ta chia đợt để giảm thiểu rủi ro, và tôi sẽ gửi dự báo năng lực hỗ trợ vào ngày mai.',
            hint: {
              vi: 'Dùng "transparent", "speculate", "mitigate", "follow up".',
              en: 'Use "transparent", "not speculate", "mitigate", and "follow up".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w293-c1',
          label: { vi: 'Bình tĩnh tái định khung bẫy câu hỏi', en: 'Composure & reframing' },
          description: { vi: 'Phá thế "false dichotomy" mượt mà không bị cuốn vào phòng thủ.', en: 'Reframed loaded premises calmly without defensiveness.' },
          maxPoints: 5,
        },
        {
          id: 'w293-c2',
          label: { vi: 'Cân bằng cầu thị & giữ vững lập trường', en: 'Partial concession & resolve' },
          description: { vi: 'Thừa nhận phần hợp lý nhưng vẫn bảo vệ luận điểm chính.', en: 'Granted fair merit while standing ground on the core plan.' },
          maxPoints: 5,
        },
        {
          id: 'w293-c3',
          label: { vi: 'Minh bạch khi thiếu dữ kiện', en: 'Transparent unknowns' },
          description: { vi: 'Không đoán mò; chốt cam kết phản hồi rõ ràng.', en: 'Declined to speculate and gave a clear follow-up timeline.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_294 = buildWeekLessons({
  weekNumber: 294,
  level: 'Level B2→C1',
  weekTitleVi: 'Nghệ thuật đặt câu hỏi sắc bén trong họp chiến lược',
  weekTitleEn: 'Asking High-Leverage Strategic Questions',
  days: [
    {
      dayNumber: 1,
      slug: 'diagnostic-questions-root-cause',
      title: {
        vi: 'Đặt câu hỏi chẩn đoán để chạm đúng nguyên nhân gốc rễ',
        en: 'Diagnostic Questions That Uncover Root Causes',
      },
      subtitle: {
        vi: 'root cause, symptom, diagnose, bottleneck',
        en: 'Move meetings past surface fixes toward structural bottlenecks',
      },
      goal: {
        vi: 'Đặt câu hỏi tách bạch giữa triệu chứng bề mặt (symptom) và nút thắt gốc rễ (root cause) trong họp chiến lược.',
        en: 'Ask sharp diagnostic questions that separate surface symptoms from structural root causes.',
      },
      intro: {
        vi: 'Trong các buổi họp cấp cao, tầm ảnh hưởng của bạn không chỉ đến từ câu trả lời hay, mà từ một câu hỏi đúng lúc khiến cả phòng nhận ra mình đang chữa nhầm chỗ—chỉ chữa triệu chứng (symptom) mà bỏ sót nút thắt (bottleneck).',
        en: 'In strategy rooms, influence often comes not from talking the most, but from asking the one diagnostic question that reveals everyone is treating a symptom rather than the root bottleneck.',
      },
      vocab: [
        {
          en: 'root cause',
          ipa: '/ruːt kɔːz/',
          vi: 'nguyên nhân gốc rễ sâu xa nhất',
          example: 'Before we add headcount, what evidence shows staffing is the actual root cause?',
          exampleVi: 'Trước khi tuyển thêm người, bằng chứng nào cho thấy thiếu nhân sự thực sự là nguyên nhân gốc rễ?',
        },
        {
          en: 'symptom',
          ipa: '/ˈsɪmp.təm/',
          vi: 'triệu chứng, biểu hiện bề mặt của vấn đề',
          example: 'Missed deadlines may be a symptom of unclear decision rights rather than slow execution.',
          exampleVi: 'Việc trễ hạn có thể chỉ là triệu chứng của quyền quyết định mơ hồ chứ không phải thực thi chậm.',
        },
        {
          en: 'diagnose',
          ipa: '/ˌdaɪ.əɡˈnoʊz/',
          vi: 'chẩn đoán, xác định chính xác bản chất trục trặc',
          example: 'Let us take five minutes to diagnose where deals stall between discovery and legal review.',
          exampleVi: 'Hãy dành năm phút chẩn đoán xem các hợp đồng bị kẹt ở đâu giữa bước tìm hiểu và rà soát pháp lý.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai làm chậm cả dây chuyền',
          example: 'Which single approval step acts as the recurring bottleneck in this workflow?',
          exampleVi: 'Bước phê duyệt đơn lẻ nào đang đóng vai trò nút thắt lặp đi lặp lại trong quy trình này?',
        },
      ],
      patterns: [
        {
          en: 'Are we treating a [symptom] here, or have we actually [diagnosed] the [root cause] behind this [bottleneck]?',
          vi: 'Liệu ta đang xử lý một [triệu chứng], hay đã thực sự [chẩn đoán] được [nguyên nhân gốc rễ] sau [nút thắt] này?',
          note: {
            vi: 'Đặt câu hỏi kiểu lựa chọn tò mò ("Are we..., or...") giúp người nghe tự soi lại giả định mà không thấy bị công kích.',
            en: 'Framing questions with neutral curiosity invites reflection instead of defensiveness.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'diagnose /ˌdaɪ.əɡˈnoʊz/ · symptom /ˈsɪmp.təm/',
          ipa: '/ˌdaɪ.əɡˈnoʊz · ˈsɪmp.təm/',
          tip: {
            vi: 'Nhấn âm 3 NOZE trong "diagnose" (/z/ cuối) và giữ âm /p/ nhẹ tự nhiên trong "symptom".',
            en: 'Stress NOZE in "diagnose" with a voiced /z/, and articulate "symptom" cleanly.',
          },
          example: 'root cause · symptom · diagnose · bottleneck',
        },
      ],
      audioLines: [
        'Teams frequently rush into solutions before agreeing on what problem they are solving.',
        'A high-leverage diagnostic question asks whether low output is a root cause or merely a symptom.',
        'Once you locate the true bottleneck, cheaper and faster fixes often appear immediately.',
        'Try phrasing your challenge as shared curiosity: "Where exactly does the workflow stall?"',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết ra 1 câu hỏi chẩn đoán cho một vấn đề chậm tiến độ ở nhóm bạn.',
          en: 'Shadow the 4 lines and craft one diagnostic question for a recurring bottleneck in your team.',
        },
      ],
      voicePromptEn: 'Before we approve extra budget, are we treating a symptom here or have we diagnosed the true root bottleneck?',
      voicePromptVi: 'Trước khi duyệt thêm ngân sách, liệu ta đang chữa triệu chứng hay đã chẩn đoán đúng nút thắt gốc rễ?',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phát hiện giả định ngầm và điểm mù trong kế hoạch!',
        en: 'Day 2: Listening drill on surfacing unspoken assumptions and blind spots!',
      },
    },
    {
      dayNumber: 2,
      slug: 'challenging-unspoken-assumptions',
      title: {
        vi: 'Lật mở & Kiểm chứng những giả định ngầm (Blind Spots)',
        en: 'Surfacing & Testing Unspoken Assumptions',
      },
      subtitle: {
        vi: 'unspoken, presuppose, blind spot, stress-test',
        en: 'Expose hidden premises politely before committing resources',
      },
      goal: {
        vi: 'Nghe ra các giả định ngầm chưa được kiểm chứng và đặt câu hỏi "stress-test" mang tính xây dựng.',
        en: 'Identify hidden premises in proposals and ask constructive stress-testing questions.',
      },
      intro: {
        vi: 'Nhiều chiến lược thất bại vì dựa trên một giả định ngầm (unspoken assumption) mà không ai dám hỏi: "Điều gì phải đúng để kế hoạch này thành công?". Hôm nay bạn luyện tai phát hiện điểm mù và đặt câu hỏi kiểm chứng.',
        en: 'Strategies often fail on an unspoken assumption nobody questioned aloud. Today you practice spotting blind spots and asking questions that stress-test hidden premises.',
      },
      vocab: [
        {
          en: 'unspoken',
          ipa: '/ʌnˈspoʊ.kən/',
          vi: 'ngầm hiểu, chưa được nói thẳng ra thành lời',
          example: 'The unspoken assumption is that partner agencies will prioritize our integration over theirs.',
          exampleVi: 'Giả định ngầm ở đây là các đại lý đối tác sẽ ưu tiên tích hợp bên ta hơn sản phẩm của họ.',
        },
        {
          en: 'presuppose',
          ipa: '/ˌpriː.səˈpoʊz/',
          vi: 'mặc định trước rằng (một điều kiện nào đó đã đúng)',
          example: 'Doesn’t this forecast presuppose that competitor pricing stays frozen all year?',
          exampleVi: 'Chẳng phải dự báo này đang mặc định trước rằng giá đối thủ sẽ đứng yên cả năm sao?',
        },
        {
          en: 'blind spot',
          ipa: '/ˈblaɪnd spɑːt/',
          vi: 'điểm mù (góc khuất người lập kế hoạch dễ bỏ sót)',
          example: 'Regulatory delays across Europe could be a major blind spot in our Q2 launch plan.',
          exampleVi: 'Độ trễ pháp lý tại châu Âu có thể là một điểm mù lớn trong kế hoạch ra mắt Quý 2.',
        },
        {
          en: 'stress-test',
          ipa: '/ˈstres.test/',
          vi: 'kiểm tra sức chịu đựng dưới kịch bản khắc nghiệt',
          example: 'Let us stress-test this model against a twenty-percent drop in ad efficiency.',
          exampleVi: 'Hãy kiểm tra độ bền của mô hình này trước kịch bản hiệu suất quảng cáo giảm 20%.',
        },
      ],
      patterns: [
        {
          en: 'It seems this plan [presupposes] that [adoption is automatic]—how might we [stress-test] that [unspoken] assumption?',
          vi: 'Có vẻ kế hoạch này đang [mặc định trước] rằng [người dùng tự động đón nhận]—ta [kiểm chứng] giả định [ngầm] đó thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'presuppose /ˌpriː.səˈpoʊz/ · unspoken /ʌnˈspoʊ.kən/',
          ipa: '/ˌpriː.səˈpoʊz · ʌnˈspoʊ.kən/',
          tip: {
            vi: 'Nhấn âm 3 POZE trong "presuppose" (/z/ cuối) và âm 2 SPO trong "unspoken".',
            en: 'Stress POZE in "presuppose" (voiced /z/) and SPO in "unspoken".',
          },
          example: 'unspoken · presuppose · blind spot · stress-test',
        },
      ],
      audioLines: [
        'Every strategic deck rests on silent premises that feel obvious to the author.',
        'Yet what feels obvious inside one department often turns out to be a costly blind spot.',
        'Asking "What would have to be true for this forecast to hold?" gently surfaces what the plan presupposes.',
        'When teams stress-test unspoken assumptions early, pivots stay cheap and painless.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn trình bày ngắn và chọn câu hỏi kiểm chứng giả định sắc bén nhất.',
          en: 'Listen to the 3 short pitches and identify the sharpest assumption-testing question.',
        },
      ],
      voicePromptEn: 'This timeline seems to presuppose zero compliance delays; how can we stress-test that unspoken assumption before committing?',
      voicePromptVi: 'Lộ trình này dường như mặc định không có độ trễ pháp lý; ta kiểm chứng giả định ngầm đó thế nào trước khi cam kết?',
      nextDayTeaser: {
        vi: 'Ngày 3: Đặt câu hỏi về hệ quả bậc hai (Second-Order Consequences)!',
        en: 'Day 3: Probing second-order consequences and ripple effects!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn đề xuất ngắn rồi chọn câu hỏi chiến lược chỉ ra đúng giả định ngầm.',
          en: 'Listen to each brief proposal and choose the question that surfaces its hidden assumption.',
        },
        items: [
          {
            id: 'w294-q1',
            audioText: 'If we slash onboarding emails from five down to one, customers will finish setup twice as fast and churn less.',
            question: {
              vi: 'Câu hỏi nào kiểm chứng đúng giả định ngầm của đề xuất này?',
              en: 'Which question best stress-tests the hidden assumption here?',
            },
            options: [
              'What font color should we use in that single email?',
              'Doesn’t that presuppose users already know all setup steps without extra guidance?',
              'Why did we hire an email designer two years ago?',
              'Can we send six emails instead of five?',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đề xuất mặc định rằng bỏ bớt email hướng dẫn sẽ không làm người dùng lúng túng khi cài đặt.',
              en: 'Surfaces the unspoken assumption that users do not actually need the removed guidance.',
            },
          },
          {
            id: 'w294-q2',
            audioText: 'Expanding into three new countries simultaneously will triple enterprise leads by December.',
            question: {
              vi: 'Đâu là câu hỏi sắc bén nhất nhắm vào điểm mù (blind spot)?',
              en: 'Which question spots the biggest operational blind spot?',
            },
            options: [
              'What happens to local support quality if all three regions ramp faster than our hiring capacity?',
              'Which city has the best airport lounge for executive travel?',
              'Should we translate our logo colors for each country?',
              'Did our competitor launch five years ago?',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đề xuất mặc định nguồn lực tuyển dụng và hỗ trợ địa phương theo kịp tốc độ mở rộng 3 thị trường cùng lúc.',
              en: 'Tests the unstated capacity assumption around hiring and local support.',
            },
          },
          {
            id: 'w294-q3',
            audioText: 'Raising prices twenty percent will leave unit retention unchanged because our product is mission-critical.',
            question: {
              vi: 'Câu hỏi nào giúp stress-test giả định về độ nhạy giá?',
              en: 'Which question best stress-tests the pricing assumption?',
            },
            options: [
              'What evidence tells us mid-tier accounts will absorb twenty percent rather than downgrading at renewal?',
              'Are our servers hosted in a mission-critical data center?',
              'Can we round the twenty percent up to twenty-five?',
              'Who designed the original pricing page in 2021?',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Kiểm chứng xem giả định "không nhạy giá" có thực sự đúng với phân khúc tầm trung khi đến kỳ gia hạn không.',
              en: 'Probes whether the "mission-critical" premise holds across price-sensitive tiers.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'second-order-consequence-questions',
      title: {
        vi: 'Câu hỏi về hệ quả bậc hai & Hiệu ứng gợn sóng (Ripple Effect)',
        en: 'Asking About Second-Order Consequences',
      },
      subtitle: {
        vi: 'second-order, ripple effect, unintended, downstream',
        en: 'Look two moves ahead to spot unintended downstream impacts',
      },
      goal: {
        vi: 'Đặt câu hỏi nhìn xa hơn kết quả bước 1 để phòng ngừa tác dụng phụ ở khâu hạ nguồn (downstream).',
        en: 'Formulate questions that uncover second-order incentives and downstream operational effects.',
      },
      intro: {
        vi: 'Tư duy B2 hỏi: "Việc này có giải quyết vấn đề trước mắt không?". Tư duy C1 hỏi thêm một bước nữa: "Nếu việc này thành công, hiệu ứng gợn sóng (ripple effect) nào sẽ xảy ra tiếp theo ở bộ phận khác?".',
        en: 'First-order thinking asks whether a fix solves today’s issue. C1 strategic thinking asks what second-order ripple effects and unintended incentives will follow downstream.',
      },
      vocab: [
        {
          en: 'second-order',
          ipa: '/ˌsek.əndˈɔːr.dɚ/',
          vi: 'bậc hai, hệ quả gián tiếp nảy sinh sau tác động đầu tiên',
          example: 'What second-order behavior will this bonus structure trigger across regional sales teams?',
          exampleVi: 'Cơ chế thưởng này sẽ kích hoạt hành vi bậc hai nào ở các đội kinh doanh vùng?',
        },
        {
          en: 'ripple effect',
          ipa: '/ˈrɪp.əl ɪˌfekt/',
          vi: 'hiệu ứng gợn sóng, tác động lan truyền dây chuyền',
          example: 'Cutting QA hours creates a ripple effect on customer escalation rates next month.',
          exampleVi: 'Cắt giờ kiểm thử tạo hiệu ứng gợn sóng lên tỷ lệ khiếu nại khách hàng vào tháng sau.',
        },
        {
          en: 'unintended',
          ipa: '/ˌʌn.ɪnˈten.dɪd/',
          vi: 'ngoài ý muốn, không nằm trong dự tính ban đầu',
          example: 'Could strict daily quotas produce the unintended consequence of rushed, low-fit sign-ups?',
          exampleVi: 'Liệu chỉ tiêu ngày quá gắt có gây hệ quả ngoài ý muốn là khách đăng ký vội vàng, kém phù hợp không?',
        },
        {
          en: 'downstream',
          ipa: '/ˌdaʊnˈstriːm/',
          vi: 'ở khâu hạ nguồn, giai đoạn sau trong chuỗi quy trình',
          example: 'How does accelerating sales handoffs affect onboarding workload downstream?',
          exampleVi: 'Đẩy nhanh bàn giao từ bộ phận bán hàng sẽ ảnh hưởng thế nào tới tải công việc triển khai ở khâu sau?',
        },
      ],
      patterns: [
        {
          en: 'If this policy succeeds in Q1, what [second-order] [ripple effect] might we see [downstream] in Q2?',
          vi: 'Nếu chính sách này thành công ở Quý 1, ta có thể thấy [hiệu ứng gợn sóng] [bậc hai] nào ở [khâu sau] trong Quý 2?',
        },
      ],
      pronunciation: [
        {
          sound: 'unintended /ˌʌn.ɪnˈten.dɪd/ · downstream /ˌdaʊnˈstriːm/',
          ipa: '/ˌʌn.ɪnˈten.dɪd · ˌdaʊnˈstriːm/',
          tip: {
            vi: 'Nhấn âm 3 TEN trong "unintended" và âm 2 STREAM trong "downstream".',
            en: 'Stress TEN in "unintended" and STREAM in "downstream".',
          },
          example: 'second-order · ripple effect · unintended · downstream',
        },
      ],
      audioLines: [
        'Clever policies often fail not in week one, but when second-order incentives kick in.',
        'If you reward speed alone, ask what unintended shortcut might appear downstream.',
        'Great strategists trace the ripple effect across Support, Finance, and Partner teams before signing off.',
        'One well-timed "And then what happens?" saves months of cleanup.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt 1 câu hỏi về tác động "downstream" cho một thay đổi KPI gần đây.',
          en: 'Shadow the 4 lines and ask one downstream consequence question about a KPI change.',
        },
      ],
      voicePromptEn: 'If this incentive boosts sign-ups immediately, what unintended second-order ripple effect might hit Support downstream?',
      voicePromptVi: 'Nếu chính sách thưởng này kéo tăng đăng ký ngay, hiệu ứng gợn sóng bậc hai ngoài ý muốn nào có thể dội xuống đội Hỗ trợ ở khâu sau?',
      nextDayTeaser: {
        vi: 'Ngày 4: Đặt câu hỏi ép lộ rõ chi phí cơ hội và ưu tiên thật sự!',
        en: 'Day 4: Forcing clarity on trade-offs and opportunity costs!',
      },
    },
    {
      dayNumber: 4,
      slug: 'opportunity-cost-forcing-prioritization',
      title: {
        vi: 'Câu hỏi ép làm rõ đánh đổi & Chi phí cơ hội',
        en: 'Forcing Trade-Offs & Opportunity Cost Clarity',
      },
      subtitle: {
        vi: 'opportunity cost, trade-off, deprioritize, resource allocation',
        en: 'Stop "everything is priority one" wish-lists diplomatically',
      },
      goal: {
        vi: 'Đặt câu hỏi buộc tập thể chỉ rõ điều gì phải tạm dừng (deprioritize) khi thêm một sáng kiến mới.',
        en: 'Ask constructive prioritization questions that make opportunity costs explicit.',
      },
      intro: {
        vi: 'Khi mọi phòng ban đều muốn nhồi thêm dự án mà không bỏ bớt việc cũ, chiến lược trở thành danh sách điều ước. Câu hỏi đòn bẩy C1 buộc mọi người gọi tên sự đánh đổi (trade-off) và chi phí cơ hội.',
        en: 'When teams keep adding initiatives without dropping anything, strategy collapses into a wish list. A high-leverage C1 question forces explicit trade-offs and opportunity costs.',
      },
      vocab: [
        {
          en: 'opportunity cost',
          ipa: '/ˌɑː.pɚˈtuː.nə.t̬i kɑːst/',
          vi: 'chi phí cơ hội (giá trị bị mất đi khi chọn phương án này thay vì phương án khác)',
          example: 'What is the opportunity cost of putting our senior engineers on a custom one-off request?',
          exampleVi: 'Chi phí cơ hội là gì khi điều các kỹ sư giỏi nhất đi làm một yêu cầu đơn lẻ cho một khách hàng?',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi có tính toán giữa hai lợi ích',
          example: 'Every roadmap choice carries a trade-off; which metric are we willing to slow down temporarily?',
          exampleVi: 'Mỗi lựa chọn lộ trình đều có sự đánh đổi; ta sẵn sàng chấp nhận chỉ số nào chậm lại tạm thời?',
        },
        {
          en: 'deprioritize',
          ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/',
          vi: 'hạ mức ưu tiên, tạm gác lại để dồn lực cho việc khác',
          example: 'If this launch moves to the top, what two initiatives are we explicitly deprioritizing?',
          exampleVi: 'Nếu dự án này lên ưu tiên số một, hai sáng kiến nào ta sẽ chủ động tạm gác lại?',
        },
        {
          en: 'resource allocation',
          ipa: '/ˈriː.sɔːrs ˌæl.əˈkeɪ.ʃən/',
          vi: 'sự phân bổ nguồn lực (nhân sự, ngân sách, thời gian)',
          example: 'Does our current resource allocation actually reflect our stated top goal?',
          exampleVi: 'Cách phân bổ nguồn lực hiện tại có thực sự phản ánh mục tiêu hàng đầu ta vừa tuyên bố không?',
        },
      ],
      patterns: [
        {
          en: 'Saying yes to X carries a real [opportunity cost]—what are we prepared to [deprioritize] to keep [resource allocation] realistic?',
          vi: 'Gật đầu với X kéo theo [chi phí cơ hội] thực sự—ta sẵn sàng [tạm gác] việc gì để [phân bổ nguồn lực] khả thi?',
        },
      ],
      pronunciation: [
        {
          sound: 'deprioritize /ˌdiː.praɪˈɔːr.ə.taɪz/ · allocation /ˌæl.əˈkeɪ.ʃən/',
          ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz · ˌæl.əˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm 3 OR trong "deprioritize" và âm 3 KAY trong "allocation".',
            en: 'Stress OR in "deprioritize" and KAY in "allocation".',
          },
          example: 'opportunity cost · trade-off · deprioritize · resource allocation',
        },
      ],
      audioLines: [
        'Ambitious teams rarely suffer from a shortage of good ideas; they suffer from avoiding trade-offs.',
        'When a stakeholder adds a rush project, avoid saying "We have no time."',
        'Instead, ask constructively: "What should we deprioritize so our resource allocation stays realistic?"',
        'Making the opportunity cost visible turns complaint into shared executive ownership.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm câu hỏi yêu cầu làm rõ việc cần tạm gác khi nhận thêm việc mới.',
          en: 'Shadow the 4 lines and record a diplomatic question forcing an explicit deprioritization choice.',
        },
      ],
      voicePromptEn: 'Given the opportunity cost in engineering hours, what are we willing to deprioritize so our resource allocation matches this trade-off?',
      voicePromptVi: 'Xét chi phí cơ hội về giờ công kỹ sư, ta sẵn sàng tạm gác việc gì để phân bổ nguồn lực khớp với sự đánh đổi này?',
      nextDayTeaser: {
        vi: 'Ngày 5: Nâng tầm cuộc tranh luận chi tiết vụn vặt lên tầm chiến lược!',
        en: 'Day 5: Elevating tactical weeds up to North Star strategy!',
      },
    },
    {
      dayNumber: 5,
      slug: 'elevating-tactical-talks-to-strategy',
      title: {
        vi: 'Nâng tầm tranh luận kỹ thuật vụn vặt lên định hướng chiến lược',
        en: 'Elevating Tactical Debates to Strategic Alignment',
      },
      subtitle: {
        vi: 'tactical, north star, elevate, coherent',
        en: 'Pull meetings out of the weeds back toward long-term direction',
      },
      goal: {
        vi: 'Dùng câu hỏi nâng tầm (elevate) để kéo cuộc họp đang sa đà chi tiết nhỏ về lại mục tiêu Sao Bắc Đẩu.',
        en: 'Use elevating questions to rescue meetings bogged down in tactical minutiae.',
      },
      intro: {
        vi: 'Đôi khi cả nhóm cãi nhau 20 phút về màu nút bấm hay câu chữ email trong khi mục tiêu quý chưa chốt xong. Người dẫn dắt C1 biết đặt câu hỏi kéo cuộc họp thoát khỏi chi tiết tác nghiệp (tactical) để giữ sự mạch lạc chiến lược (coherent).',
        en: 'Meetings frequently stall for twenty minutes over minor tactical details while core direction remains unsettled. C1 leaders ask questions that elevate the room back to its North Star.',
      },
      vocab: [
        {
          en: 'tactical',
          ipa: '/ˈtæk.tɪ.kəl/',
          vi: 'thuộc về tác nghiệp ngắn hạn, chi tiết thực thi cụ thể',
          example: 'We are debating tactical wording before agreeing on who this campaign actually targets.',
          exampleVi: 'Ta đang tranh cãi câu chữ tác nghiệp trước khi thống nhất chiến dịch này nhắm tới ai.',
        },
        {
          en: 'north star',
          ipa: '/nɔːrθ stɑːr/',
          vi: 'sao Bắc Đẩu, chỉ số hoặc mục tiêu định hướng tối cao',
          example: 'How does this proposal move our annual retention North Star?',
          exampleVi: 'Đề xuất này thúc đẩy chỉ số mục tiêu tối cao về giữ chân khách hàng cả năm thế nào?',
        },
        {
          en: 'elevate',
          ipa: '/ˈel.ə.veɪt/',
          vi: 'nâng tầm, đưa góc nhìn lên cấp độ bao quát cao hơn',
          example: 'Can we elevate the discussion for a moment and verify our strategic objective?',
          exampleVi: 'Ta nâng tầm thảo luận lên một chút để rà lại mục tiêu chiến lược được không?',
        },
        {
          en: 'coherent',
          ipa: '/koʊˈhɪr.ənt/',
          vi: 'nhất quán, mạch lạc thành một chỉnh thể hợp lý',
          example: 'Do these five regional initiatives add up to a coherent market strategy?',
          exampleVi: 'Năm sáng kiến khu vực này cộng lại có tạo thành một chiến lược thị trường nhất quán không?',
        },
      ],
      patterns: [
        {
          en: 'Before we settle this [tactical] detail, could we [elevate] up to our [north star] to ensure our plan stays [coherent]?',
          vi: 'Trước khi chốt chi tiết [tác nghiệp] này, ta có thể [nâng tầm] nhìn lại [mục tiêu tối cao] để kế hoạch giữ được sự [nhất quán] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'coherent /koʊˈhɪr.ənt/ · elevate /ˈel.ə.veɪt/',
          ipa: '/koʊˈhɪr.ə.nt · ˈel.ə.veɪt/',
          tip: {
            vi: 'Nhấn âm 2 HEAR trong "coherent" và âm 1 EL trong "elevate".',
            en: 'Stress HEAR in "coherent" and EL in "elevate".',
          },
          example: 'tactical · north star · elevate · coherent',
        },
      ],
      audioLines: [
        'Nothing drains executive energy faster than spending forty minutes on tactical details too early.',
        'When debate loops around minor formatting or edge cases, gently pause and elevate the frame.',
        'Ask how the choice serves your shared North Star rather than debating personal preferences.',
        'Once the strategic logic feels coherent, tactical decisions usually resolve themselves in minutes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành 1 phút giải thích cách kéo cuộc họp sa đà chi tiết về đúng quỹ đạo.',
          en: 'Shadow the 4 lines and record a 60-second explanation of elevating a tactical meeting.',
        },
      ],
      voicePromptEn: 'Can we pause on these tactical tweaks, elevate back to our North Star, and check whether the overall direction stays coherent?',
      voicePromptVi: 'Ta tạm dừng phần chỉnh sửa tác nghiệp này, nâng tầm nhìn lại mục tiêu tối cao và kiểm tra xem định hướng chung có nhất quán không nhé?',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây tung ra những câu hỏi chiến lược đắt giá!',
        en: 'Day 6: 8-second Speed Drill on high-leverage strategic questions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week294-strategic-questions-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Đặt câu hỏi đòn bẩy trong 8 giây',
        en: 'Speed Drill: High-Leverage Questions in 8 Seconds',
      },
      subtitle: {
        vi: 'incisive, probe, caliber, catalyst',
        en: 'Formulate crisp, probing questions instantly during live strategy reviews',
      },
      goal: {
        vi: 'Đặt ra câu hỏi sắc bén, giàu tính gợi mở (incisive) ngay trong 8 giây khi nghe một đề xuất còn lỗ hổng.',
        en: 'Deliver incisive, constructive strategic questions within 8 seconds of hearing a flaw.',
      },
      intro: {
        vi: 'Cơ hội đặt câu hỏi vàng trong cuộc họp trôi qua rất nhanh. Hôm nay bạn luyện phản xạ 8 giây để thăm dò (probe) sắc sảo và trở thành chất xúc tác (catalyst) nâng chất lượng quyết định của cả phòng.',
        en: 'Golden windows to ask the defining question close fast. Train your 8-second reflex to probe weak links and act as a catalyst for sharper decisions.',
      },
      vocab: [
        {
          en: 'incisive',
          ipa: '/ɪnˈsaɪ.sɪv/',
          vi: 'sắc bén, đi thẳng vào cốt lõi vấn đề',
          example: 'One incisive question from the CFO reshaped the entire pricing rollout.',
          exampleVi: 'Chỉ một câu hỏi sắc bén từ CFO đã định hình lại toàn bộ đợt triển khai bảng giá.',
        },
        {
          en: 'probe',
          ipa: '/proʊb/',
          vi: 'thăm dò sâu, hỏi xoáy vào chỗ còn mơ hồ',
          example: 'Use open questions to probe readiness rather than demanding yes-or-no assurances.',
          exampleVi: 'Dùng câu hỏi mở để thăm dò mức sẵn sàng thay vì ép trả lời có hoặc không.',
        },
        {
          en: 'caliber',
          ipa: '/ˈkæl.ə.bɚ/',
          vi: 'tầm cỡ, đẳng cấp chất lượng',
          example: 'The caliber of your questions often defines your perceived seniority in the room.',
          exampleVi: 'Tầm cỡ của những câu hỏi bạn đặt ra thường định hình vị thế của bạn trong phòng họp.',
        },
        {
          en: 'catalyst',
          ipa: '/ˈkæt̬.əl.ɪst/',
          vi: 'chất xúc tác thúc đẩy thay đổi hoặc nhận thức mới',
          example: 'Her question about hidden churn became the catalyst for a full onboarding overhaul.',
          exampleVi: 'Câu hỏi của cô ấy về tỷ lệ rời bỏ ẩn đã trở thành chất xúc tác cho cuộc cải tổ quy trình bắt đầu.',
        },
      ],
      patterns: [
        {
          en: 'To [probe] this more deeply, what is the single assumption that could act as a [catalyst]—or a blocker—for success?',
          vi: 'Để [thăm dò] sâu hơn, đâu là giả định duy nhất có thể đóng vai trò [chất xúc tác]—hoặc vật cản—cho thành công?',
        },
      ],
      pronunciation: [
        {
          sound: 'incisive /ɪnˈsaɪ.sɪv/ · catalyst /ˈkæt̬.əl.ɪst/',
          ipa: '/ɪnˈsaɪ.sɪv · ˈkæt̬.əl.ɪst/',
          tip: {
            vi: 'Nhấn âm 2 SAI trong "incisive" (không đọc thành "in-kysive") và âm 1 KAT trong "catalyst".',
            en: 'Stress SAI in "incisive" (/s/, never /k/) and KAT in "catalyst".',
          },
          example: 'incisive · probe · caliber · catalyst',
        },
      ],
      audioLines: [
        'You raise the caliber of a meeting simply by asking questions nobody else thought to voice.',
        'Keep your tone curious rather than combative so your probe opens minds instead of closing them.',
        'One incisive prompt can serve as the catalyst that uncovers a fatal flaw early.',
        'Listen to each meeting scenario and fire back a high-leverage question in eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill, mỗi câu đặt thành một câu hỏi chiến lược hoàn chỉnh trong 8 giây.',
          en: 'Respond to all 3 Speed Drill prompts with a complete, diplomatic strategic question inside 8 seconds.',
        },
      ],
      voicePromptEn: 'Asking one incisive question to probe hidden risks raises the caliber of discussion and acts as a catalyst for clarity.',
      voicePromptVi: 'Đặt một câu hỏi sắc bén để thăm dò rủi ro ẩn giúp nâng tầm thảo luận và làm chất xúc tác cho sự sáng tỏ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai dẫn dắt buổi rà soát lộ trình cấp điều hành bằng câu hỏi sắc bén!',
        en: 'Day 7: Role-Play steering an executive roadmap review with sharp questions!',
      },
      speedDrill: [
        {
          id: 'w294-sd1',
          promptEn: 'Marketing wants to add three new channels immediately without cutting any existing campaigns.',
          promptVi: 'Đội Marketing muốn mở thêm ba kênh mới ngay mà không cắt giảm chiến dịch nào hiện tại.',
          sampleAnswerEn: 'What is the opportunity cost here, and which active campaign will we deprioritize to protect quality?',
          sampleAnswerVi: 'Chi phí cơ hội ở đây là gì, và ta sẽ tạm gác chiến dịch nào để bảo vệ chất lượng?',
          targetSeconds: 8,
        },
        {
          id: 'w294-sd2',
          promptEn: 'Two teams have argued for 15 minutes over the exact button label on a sign-up screen.',
          promptVi: 'Hai nhóm tranh cãi suốt 15 phút về chữ ghi trên nút bấm ở màn hình đăng ký.',
          sampleAnswerEn: 'Can we elevate this for a moment—how does this tactical detail impact our conversion North Star?',
          sampleAnswerVi: 'Ta nâng tầm thảo luận chút nhé—chi tiết tác nghiệp này tác động thế nào tới mục tiêu chuyển đổi tối cao?',
          targetSeconds: 8,
        },
        {
          id: 'w294-sd3',
          promptEn: 'Product proposes slashing enterprise onboarding time in half by skipping manual compliance checks.',
          promptVi: 'Đội Sản phẩm đề xuất rút một nửa thời gian hướng dẫn doanh nghiệp bằng cách bỏ bước rà soát tuân thủ thủ công.',
          sampleAnswerEn: 'What second-order ripple effects might skipping that check create for Risk and Support downstream?',
          sampleAnswerVi: 'Việc bỏ bước kiểm tra đó có thể tạo hiệu ứng gợn sóng bậc hai nào cho bộ phận Rủi ro và Hỗ trợ ở khâu sau?',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week294-strategy-offsite-roleplay',
      title: {
        vi: 'Nhập vai C1: Điều hướng phiên rà soát lộ trình chiến lược',
        en: 'Role-Play: Steering an Executive Roadmap Review with Sharp Questions',
      },
      subtitle: {
        vi: 'viable, preempt, criteria, mandate',
        en: '6-turn strategic offsite dialogue with VP of Product Elena',
      },
      goal: {
        vi: 'Dùng chuỗi câu hỏi đòn bẩy giúp VP Sản phẩm Elena tự nhận ra điểm mù và chốt tiêu chí rõ ràng trong 6 lượt.',
        en: 'Use high-leverage questions across 6 turns to help VP Elena refine a flawed roadmap pitch.',
      },
      intro: {
        vi: 'Trong buổi họp chiến lược (offsite), VP Elena đề xuất ra mắt một gói tính năng AI rất tham vọng trong 6 tuần. Thay vì bác bỏ trực diện, bạn dùng câu hỏi chiến lược C1 để bóc tách gốc rễ và bảo vệ tính khả thi (viable).',
        en: 'At a strategy offsite, VP Elena pitches launching an ambitious AI suite in six weeks. Instead of shooting it down bluntly, use sharp C1 questions to test viability and preempt downstream risks.',
      },
      vocab: [
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi về mặt thực tế và kinh tế để vận hành được',
          example: 'Before greenlighting, let us check what makes a six-week launch operationally viable.',
          exampleVi: 'Trước khi bật đèn xanh, hãy kiểm tra điều gì khiến kế hoạch ra mắt sáu tuần khả thi về vận hành.',
        },
        {
          en: 'preempt',
          ipa: '/priːˈempt/',
          vi: 'đón đầu, xử lý phủ đầu rủi ro trước khi nó kịp xảy ra',
          example: 'Early security reviews preempt last-minute launch blocks.',
          exampleVi: 'Rà soát bảo mật sớm giúp đón đầu và tránh bị chặn ra mắt vào phút chót.',
        },
        {
          en: 'criteria',
          ipa: '/kraɪˈtɪr.i.ə/',
          vi: 'các tiêu chí đánh giá (số nhiều của criterion)',
          example: 'What success criteria will tell us after thirty days whether to scale or roll back?',
          exampleVi: 'Những tiêu chí thành công nào sau 30 ngày sẽ cho ta biết nên mở rộng hay thu hồi?',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'nhiệm vụ trọng tâm, thẩm quyền được giao',
          example: 'Does this rush build align with our core mandate to stabilize enterprise reliability?',
          exampleVi: 'Đợt làm gấp này có khớp với nhiệm vụ cốt lõi là ổn định độ tin cậy cho doanh nghiệp không?',
        },
      ],
      patterns: [
        {
          en: 'To ensure this remains [viable] and honors our core [mandate], what [criteria] will [preempt] downstream risk?',
          vi: 'Để bảo đảm phương án vẫn [khả thi] và đúng [nhiệm vụ trọng tâm], [tiêu chí] nào sẽ giúp [đón đầu] rủi ro ở khâu sau?',
        },
      ],
      pronunciation: [
        {
          sound: 'criteria /kraɪˈtɪr.i.ə/ · viable /ˈvaɪ.ə.bəl/',
          ipa: '/kraɪˈtɪr.i.ə · ˈvaɪ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm 2 TEER trong "criteria" (3 âm tiết chính + schwa cuối) và âm 1 VAI trong "viable".',
            en: 'Stress TEER in "criteria" and VAI in "viable".',
          },
          example: 'viable · preempt · criteria · mandate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'VP Elena', text: 'I propose we ship the entire AI assistant suite in six weeks to beat our main rival.' },
        { speaker: 'B', speakerLabel: 'Strategy Lead', text: 'Exciting goal—what unspoken assumptions make a six-week full launch viable without sacrificing stability?' },
        { speaker: 'A', speakerLabel: 'VP Elena', text: 'Well, it presupposes our current QA pipeline can double its automated test coverage by Friday.' },
        { speaker: 'B', speakerLabel: 'Strategy Lead', text: 'Good flag. And if QA gets stretched, what second-order ripple effects hit enterprise Support downstream?' },
        { speaker: 'A', speakerLabel: 'VP Elena', text: 'Fair point—tickets could spike unless we narrow the first wave to two high-value workflows.' },
        { speaker: 'B', speakerLabel: 'Strategy Lead', text: 'Agreed! If we narrow scope, what clear exit criteria will preempt risk and honor our reliability mandate?' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt họp chiến lược cùng VP Elena bằng câu hỏi mở khéo léo.',
          en: 'Complete all 6 turns with VP Elena using constructive strategic inquiry.',
        },
      ],
      voicePromptEn: 'To keep this launch viable and aligned with our mandate, what exit criteria will preempt downstream reliability issues?',
      voicePromptVi: 'Để đợt ra mắt này khả thi và đúng nhiệm vụ trọng tâm, tiêu chí đánh giá nào sẽ đón đầu được rủi ro độ tin cậy ở khâu sau?',
      nextDayTeaser: {
        vi: 'Tuần 295: Điều phối tranh luận nhiều phe trái chiều để đạt đồng thuận thực chất!',
        en: 'Week 295: Facilitating genuine consensus across conflicting viewpoints!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên rà soát lộ trình chiến lược cùng VP Sản phẩm Elena về kế hoạch tung bộ tính năng AI trong 6 tuần.',
          en: 'Executive roadmap review with VP of Product Elena pitching a six-week AI suite launch.',
        },
        partnerName: 'Elena (VP of Product)',
        learnerRole: 'Strategy Partner (Đối tác Chiến lược)',
        lines: [
          {
            speaker: 'partner',
            en: 'Our top competitor just teased an AI assistant. I want to ship our full suite in six weeks—no compromises.',
            vi: 'Đối thủ lớn nhất vừa hé lộ trợ lý AI. Tôi muốn tung trọn bộ của ta trong sáu tuần—không nhân nhượng.',
          },
          {
            speaker: 'learner',
            en: 'I love the urgency, Elena. To stress-test this early, what does a six-week timeline presuppose about our core QA bottleneck?',
            vi: 'Tôi thích tinh thần khẩn trương này, Elena. Để kiểm chứng sớm, mốc sáu tuần đang mặc định trước điều gì về nút thắt kiểm thử?',
            hint: {
              vi: 'Dùng "stress-test", "presuppose" và "bottleneck".',
              en: 'Use "stress-test", "presuppose", and "bottleneck".',
            },
          },
          {
            speaker: 'partner',
            en: 'Honestly, it assumes engineering freezes other bug fixes so every squad focuses on AI features.',
            vi: 'Thật lòng là nó mặc định kỹ sư sẽ đóng băng các bản sửa lỗi khác để dồn toàn lực vào tính năng AI.',
          },
          {
            speaker: 'learner',
            en: 'That surfaces a major opportunity cost—what second-order ripple effects might freezing bug fixes trigger for enterprise renewals downstream?',
            vi: 'Điều đó làm lộ chi phí cơ hội lớn đấy—việc đóng băng sửa lỗi có thể gây hiệu ứng gợn sóng bậc hai nào tới tỷ lệ gia hạn doanh nghiệp ở khâu sau?',
            hint: {
              vi: 'Hỏi về "opportunity cost", "second-order ripple effects" và "downstream".',
              en: 'Probe "opportunity cost", "second-order ripple effects", and "downstream".',
            },
          },
          {
            speaker: 'partner',
            en: 'Hmm, risking Q4 renewals is too high a price. Maybe we should launch only one flagship workflow first.',
            vi: 'Ừm, đánh cược hợp đồng gia hạn Quý 4 thì giá quá đắt. Có lẽ ta chỉ nên tung một luồng tính năng chủ lực trước.',
          },
          {
            speaker: 'learner',
            en: 'That feels far more viable and aligns with our reliability mandate. What criteria should we set today to preempt scope creep?',
            vi: 'Phương án đó khả thi hơn hẳn và đúng nhiệm vụ giữ độ tin cậy. Ta nên đặt tiêu chí nào hôm nay để đón đầu việc phình phạm vi?',
            hint: {
              vi: 'Chốt bằng "viable", "mandate", "criteria" và "preempt".',
              en: 'Close with "viable", "mandate", "criteria", and "preempt".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w294-c1',
          label: { vi: 'Đào sâu giả định ngầm khéo léo', en: 'Surfacing hidden assumptions' },
          description: { vi: 'Đặt câu hỏi kiểm chứng mà không tạo cảm giác đối đầu.', en: 'Probed unspoken premises with neutral curiosity.' },
          maxPoints: 5,
        },
        {
          id: 'w294-c2',
          label: { vi: 'Nhìn thấu đánh đổi & hệ quả bậc hai', en: 'Opportunity cost & second-order lens' },
          description: { vi: 'Nêu rõ tác động dây chuyền và chi phí cơ hội.', en: 'Highlighted downstream impacts and explicit trade-offs.' },
          maxPoints: 5,
        },
        {
          id: 'w294-c3',
          label: { vi: 'Chốt tiêu chí hành động rõ ràng', en: 'Actionable strategic closure' },
          description: { vi: 'Chuyển đối thoại về tiêu chí và nhiệm vụ cốt lõi.', en: 'Locked in viability criteria aligned with the core mandate.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_295 = buildWeekLessons({
  weekNumber: 295,
  level: 'Level B2→C1',
  weekTitleVi: 'Điều phối tranh luận đa ý kiến đạt đồng thuận',
  weekTitleEn: 'Facilitating Consensus Across Conflicting Views',
  days: [
    {
      dayNumber: 1,
      slug: 'setting-neutral-ground-rules',
      title: {
        vi: 'Mở đầu cuộc họp phân cực bằng khung trung lập',
        en: 'Opening Polarized Meetings with Neutral Framing',
      },
      subtitle: {
        vi: 'facilitate, impartial, polarized, common ground',
        en: 'Establish psychological safety and shared goals before debate begins',
      },
      goal: {
        vi: 'Thiết lập vai trò điều phối công tâm (impartial) và neo mục tiêu chung (common ground) trước khi các phe tranh luận.',
        en: 'Open contentious discussions with impartial framing and anchor everyone on common ground.',
      },
      intro: {
        vi: 'Khi hai bộ phận đang bất đồng gay gắt, cách bạn mở đầu 60 giây đầu quyết định 80% kết cục. Người điều phối C1 đứng ở vị trí trung lập (impartial) và gọi tên mục tiêu chung trước khi cho phép tranh luận phương án.',
        en: 'When two departments are polarized, the first sixty seconds set the outcome. C1 facilitators signal strict impartiality and anchor the room on common ground before debating tactics.',
      },
      vocab: [
        {
          en: 'facilitate',
          ipa: '/fəˈsɪl.ə.t̬eɪt/',
          vi: 'điều phối, dẫn dắt cuộc thảo luận diễn ra trôi chảy',
          example: 'My role today is to facilitate a clear decision rather than champion one team’s preference.',
          exampleVi: 'Vai trò của tôi hôm nay là điều phối một quyết định rõ ràng chứ không bênh vực phương án riêng của nhóm nào.',
        },
        {
          en: 'impartial',
          ipa: '/ɪmˈpɑːr.ʃəl/',
          vi: 'công tâm, không thiên vị bên nào',
          example: 'A facilitator loses trust the moment participants sense she is not impartial.',
          exampleVi: 'Người điều phối mất niềm tin ngay khoảnh khắc mọi người cảm thấy cô ấy không công tâm.',
        },
        {
          en: 'polarized',
          ipa: '/ˈpoʊ.lə.raɪzd/',
          vi: 'phân cực mạnh thành hai phe đối lập',
          example: 'The pricing debate had grown polarized before we listed our shared retention goals.',
          exampleVi: 'Cuộc tranh luận giá đã bị phân cực trước khi ta liệt kê các mục tiêu giữ chân chung.',
        },
        {
          en: 'common ground',
          ipa: '/ˌkɑː.mən ˈɡraʊnd/',
          vi: 'điểm chung, lợi ích đồng thuận mà mọi bên đều công nhận',
          example: 'Even in fierce disagreements, both teams share common ground on protecting customer trust.',
          exampleVi: 'Ngay cả khi bất đồng gay gắt, cả hai nhóm đều có điểm chung là bảo vệ niềm tin khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'I am stepping in to [facilitate] from an [impartial] lens—before debating options, let us lock in our [common ground].',
          vi: 'Tôi tham gia [điều phối] với góc nhìn [công tâm]—trước khi tranh luận phương án, hãy chốt [điểm chung] của chúng ta.',
        },
      ],
      pronunciation: [
        {
          sound: 'facilitate /fəˈsɪl.ə.t̬eɪt/ · impartial /ɪmˈpɑːr.ʃəl/',
          ipa: '/fəˈsɪl.ə.t̬eɪt · ɪmˈpɑːr.ʃəl/',
          tip: {
            vi: 'Nhấn âm 2 SIL trong "facilitate" và âm 2 PAR trong "impartial" (âm cuối /ʃəl/).',
            en: 'Stress SIL in "facilitate" and PAR in "impartial" ending with /ʃəl/.',
          },
          example: 'facilitate · impartial · polarized · common ground',
        },
      ],
      audioLines: [
        'When a topic feels polarized, jumping straight into pros and cons turns debate into trench warfare.',
        'Start by clarifying that you are there to facilitate fairly from an impartial standpoint.',
        'Name the common ground both sides already care about, such as reliability or customer retention.',
        'Once people feel aligned on the destination, disagreement shifts from personal ego to problem-solving.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện phần mở đầu 30 giây điều phối một buổi họp có 2 phe bất đồng.',
          en: 'Shadow the 4 lines and record a 30-second impartial opening for a polarized meeting.',
        },
      ],
      voicePromptEn: 'Even when views are polarized, facilitating from an impartial stance helps everyone anchor on common ground first.',
      voicePromptVi: 'Ngay cả khi quan điểm bị phân cực, việc điều phối với lập trường công tâm giúp mọi người neo vào điểm chung trước.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kỹ thuật "Steelmanning" — diễn đạt lại quan điểm đối phương hay hơn cả họ nói!',
        en: 'Day 2: Steelmanning every viewpoint before debating solutions!',
      },
    },
    {
      dayNumber: 2,
      slug: 'steelmanning-opposing-positions',
      title: {
        vi: 'Kỹ thuật Steelmanning: Nêu bật phiên bản mạnh nhất của từng phe',
        en: 'Steelmanning Every Side Before Debating',
      },
      subtitle: {
        vi: 'steelman, articulate, charitable, core concern',
        en: 'Ensure every stakeholder feels deeply understood before negotiating',
      },
      goal: {
        vi: 'Tóm tắt lại lập luận của hai phía một cách công bằng và sắc nét nhất (steelman) để hạ nhiệt phòng thủ.',
        en: 'Articulate each party’s strongest case charitably so opponents lower their guard.',
      },
      intro: {
        vi: 'Trái ngược với "strawman" (bóp méo ý người khác cho dễ đánh bại), "steelman" là diễn đạt lại góc nhìn của từng bên ở phiên bản thuyết phục nhất. Khi hai phe thấy bạn hiểu trọn vẹn nỗi lo cốt lõi (core concern) của họ, sự căng thẳng tan biến ngay.',
        en: 'Opposite of strawmanning, steelmanning means summarizing each side’s argument in its strongest, most charitable form. Once people hear their core concern articulated accurately, defensiveness evaporates.',
      },
      vocab: [
        {
          en: 'steelman',
          ipa: '/ˈstiːl.mæn/',
          vi: 'diễn đạt lại lập luận của đối phương theo phiên bản mạnh và công tâm nhất',
          example: 'Before voting, let me steelman Finance’s caution and Sales’s growth case.',
          exampleVi: 'Trước khi biểu quyết, hãy để tôi tóm tắt bản mạnh nhất cho sự thận trọng của Tài chính và lý lẽ tăng trưởng của Kinh doanh.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.leɪt/',
          vi: 'diễn đạt rành mạch, sáng rõ và có sức nặng',
          example: 'Wait until you hear the mediator articulate your team’s position accurately.',
          exampleVi: 'Hãy nghe người điều phối diễn đạt chuẩn xác lập trường của nhóm bạn trước đã.',
        },
        {
          en: 'charitable',
          ipa: '/ˈtʃer.ə.t̬ə.bəl/',
          vi: 'rộng lượng, diễn giải theo hướng thiện chí nhất có thể',
          example: 'Taking a charitable view of a colleague’s objection turns friction into collaboration.',
          exampleVi: 'Nhìn nhận thiện chí với sự phản đối của đồng nghiệp biến ma sát thành hợp tác.',
        },
        {
          en: 'core concern',
          ipa: '/kɔːr kənˈsɝːn/',
          vi: 'mối bận tâm cốt lõi thực sự đằng sau lập trường bề mặt',
          example: 'Beneath Legal’s rigid tone lies a core concern about audit traceability.',
          exampleVi: 'Đằng sau giọng điệu cứng rắn của Pháp chế là nỗi lo cốt lõi về khả năng truy vết kiểm toán.',
        },
      ],
      patterns: [
        {
          en: 'To [steelman] your perspective fairly, your [core concern] is not speed itself—it is [preventing silent customer churn]. Did I [articulate] that right?',
          vi: 'Để [nêu phiên bản mạnh nhất] cho góc nhìn của bạn, [mối bận tâm cốt lõi] không phải bản thân tốc độ—mà là [ngăn khách hàng rời bỏ âm thầm]. Tôi [diễn đạt] đúng ý chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'articulate (v.) /ɑːrˈtɪk.jə.leɪt/ · charitable /ˈtʃer.ə.t̬ə.bəl/',
          ipa: '/ɑːrˈtɪk.jə.leɪt · ˈtʃer.ə.t̬ə.bəl/',
          tip: {
            vi: 'Động từ "articulate" kết thúc bằng /leɪt/ (khác với tính từ /lət/).',
            en: 'As a verb, "articulate" ends with /-leɪt/, unlike the adjective /-lət/.',
          },
          example: 'steelman · articulate · charitable · core concern',
        },
      ],
      audioLines: [
        'People rarely compromise when they suspect the room has misunderstood their true constraint.',
        'Take thirty seconds to steelman each department’s argument in the most charitable terms.',
        'Name the core concern underneath the slogan, then ask: "Did I capture that fairly?"',
        'Once both sides nod yes, half the conflict is already resolved.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện "steelman" lại quan điểm của một đồng nghiệp từng bất đồng với bạn.',
          en: 'Shadow the 4 lines and practice steelmanning an opposing colleague’s core concern.',
        },
      ],
      voicePromptEn: 'To steelman your side in the most charitable light, your core concern is audit safety—did I articulate that accurately?',
      voicePromptVi: 'Để tóm tắt phía bạn theo cách thiện chí nhất, mối bận tâm cốt lõi là an toàn kiểm toán—tôi diễn đạt chuẩn chưa?',
      nextDayTeaser: {
        vi: 'Ngày 3: Phá thế bế tắc bằng cách tổng hợp phương án thứ ba (Option C)!',
        en: 'Day 3: Breaking deadlocks by synthesizing creative Option C solutions!',
      },
    },
    {
      dayNumber: 3,
      slug: 'synthesizing-deadlocks-into-options',
      title: {
        vi: 'Phá thế bế tắc bằng phương án tổng hợp sáng tạo',
        en: 'Breaking Deadlocks by Synthesizing Options',
      },
      subtitle: {
        vi: 'deadlock, hybrid, converge, diverge',
        en: 'Reframe A-vs-B stalemates into practical integrative solutions',
      },
      goal: {
        vi: 'Chuyển thế đối đầu A hay B (deadlock) thành phương án lai (hybrid) giữ được yêu cầu cốt lõi của cả hai phía.',
        en: 'Turn zero-sum deadlocks into hybrid options where conflicting constraints converge.',
      },
      intro: {
        vi: 'Khi hai phe chỉ bám khư khư "Làm ngay" hay "Hoãn lại", cuộc họp rơi vào bế tắc (deadlock). Bí quyết điều phối C1 là tách điều kiện cốt lõi khỏi hình thức thực hiện để tìm điểm hội tụ (converge) thành phương án kết hợp.',
        en: 'When two sides lock onto "Ship now" versus "Delay six months," meetings hit a deadlock. C1 facilitators separate underlying needs from fixed positions so priorities can converge into a hybrid option.',
      },
      vocab: [
        {
          en: 'deadlock',
          ipa: '/ˈded.lɑːk/',
          vi: 'thế bế tắc không bên nào chịu nhượng bộ',
          example: 'After an hour of circular debate, we broke the deadlock by testing a scoped pilot.',
          exampleVi: 'Sau một tiếng tranh luận luẩn quẩn, ta đã phá thế bế tắc bằng cách thử nghiệm phạm vi hẹp.',
        },
        {
          en: 'hybrid',
          ipa: '/ˈhaɪ.brɪd/',
          vi: 'phương án lai ghép, kết hợp ưu điểm của hai mô hình',
          example: 'A hybrid rollout keeps core billing manual while automating low-risk renewals.',
          exampleVi: 'Mô hình triển khai kết hợp giữ phần hóa đơn lõi thủ công trong khi tự động hóa các ca gia hạn ít rủi ro.',
        },
        {
          en: 'converge',
          ipa: '/kənˈvɝːdʒ/',
          vi: 'hội tụ, gặp nhau ở một điểm chung',
          example: 'Notice where our two proposals actually converge on customer verification.',
          exampleVi: 'Hãy để ý điểm hai đề xuất của chúng ta thực ra đang hội tụ ở bước xác minh khách hàng.',
        },
        {
          en: 'diverge',
          ipa: '/daɪˈvɝːdʒ/',
          vi: 'phân kỳ, tách rẽ hướng đi khác nhau',
          example: 'We only diverge on timing, not on the architectural standard itself.',
          exampleVi: 'Ta chỉ khác nhau ở thời điểm triển khai, chứ không khác về chuẩn kiến trúc.',
        },
      ],
      patterns: [
        {
          en: 'Since we [converge] on the goal and only [diverge] on rollout speed, could a [hybrid] pilot break this [deadlock]?',
          vi: 'Vì ta đã [hội tụ] ở mục tiêu và chỉ [khác nhau] ở tốc độ triển khai, liệu một thử nghiệm [lai ghép] có phá được [thế bế tắc] này không?',
        },
      ],
      pronunciation: [
        {
          sound: 'converge /kənˈvɝːdʒ/ · diverge /daɪˈvɝːdʒ/',
          ipa: '/kənˈvɝːdʒ · daɪˈvɝːdʒ/',
          tip: {
            vi: 'Cả hai đều kết thúc bằng âm /dʒ/ (giống chữ "j" trong "job"), nhấn mạnh âm VERGE.',
            en: 'Both words stress VERGE and finish cleanly with a voiced /dʒ/ sound.',
          },
          example: 'deadlock · hybrid · converge · diverge',
        },
      ],
      audioLines: [
        'Stalemates happen when teams confuse one rigid tactic with their underlying objective.',
        'Map out clearly where opinions converge before zooming in on the exact point where they diverge.',
        'Often a hybrid third option preserves safety for Operations while giving Sales an early win.',
        'Frame the hybrid as an experiment with clear guardrails, and deadlocks dissolve quickly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự nghĩ 1 phương án "hybrid" cho một bất đồng giữa tốc độ và chất lượng.',
          en: 'Shadow the 4 lines and propose a hybrid Option C for a speed-versus-quality dispute.',
        },
      ],
      voicePromptEn: 'Since our teams converge on safety and only diverge on timing, a hybrid pilot could break this deadlock immediately.',
      voicePromptVi: 'Vì hai nhóm hội tụ ở mục tiêu an toàn và chỉ khác nhau về thời điểm, một thử nghiệm lai ghép có thể phá thế bế tắc ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe cách xử lý người nói át cả phòng và kéo chuyên gia trầm lặng vào cuộc!',
        en: 'Day 4: Listening lab on balancing dominant voices and drawing out quiet experts!',
      },
    },
    {
      dayNumber: 4,
      slug: 'managing-dominant-and-quiet-voices',
      title: {
        vi: 'Cân bằng người nói lấn át & Khơi gợi chuyên gia ít nói',
        en: 'Balancing Dominant Speakers & Drawing Out Quiet Experts',
      },
      subtitle: {
        vi: 'monopolize, defer, solicit, equitable',
        en: 'Protect equitable airtime without embarrassing anyone in the room',
      },
      goal: {
        vi: 'Nghe nhận diện kỹ năng cắt nhịp khéo léo người nói chiếm sóng (monopolize) và mời góc nhìn chuyên gia thầm lặng.',
        en: 'Interrupt monopolizing speakers tactfully and solicit input from quieter subject-matter experts.',
      },
      intro: {
        vi: 'Đồng thuận giả tạo thường xảy ra khi người nói to nhất át hết cả phòng còn người hiểu sâu nhất lại im lặng. Hôm nay bạn luyện tai nghe các câu điều phối lịch sự giúp phân bổ thời lượng công bằng (equitable).',
        en: 'False consensus happens when the loudest voice dominates while the deepest expert stays silent. Today you learn tactful phrases to curb monopolizing and invite quiet expertise.',
      },
      vocab: [
        {
          en: 'monopolize',
          ipa: '/məˈnɑː.pə.laɪz/',
          vi: 'độc chiếm (thời lượng nói hoặc sự chú ý)',
          example: 'Without active facilitation, two senior voices can easily monopolize a twelve-person call.',
          exampleVi: 'Nếu không có người điều phối chủ động, hai giọng nói lớn dễ dàng độc chiếm cả cuộc họp 12 người.',
        },
        {
          en: 'defer',
          ipa: '/dɪˈfɝː/',
          vi: 'tạm hoãn lại sau hoặc nhường quyền đánh giá cho người có chuyên môn hơn',
          example: 'Let us defer to Mia on database limits before finalizing the migration date.',
          exampleVi: 'Hãy nhường lời cho Mia về giới hạn cơ sở dữ liệu trước khi chốt ngày chuyển đổi.',
        },
        {
          en: 'solicit',
          ipa: '/səˈlɪs.ɪt/',
          vi: 'chủ động mời gọi, xin ý kiến đóng góp',
          example: 'I want to solicit perspectives from the regional leads who have not weighed in yet.',
          exampleVi: 'Tôi muốn chủ động mời góc nhìn từ các trưởng vùng chưa kịp lên tiếng.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng, cân đối giữa các bên',
          example: 'Equitable airtime ensures technical risks surface before a decision is locked.',
          exampleVi: 'Thời lượng phát biểu công bằng giúp các rủi ro kỹ thuật được nêu ra trước khi chốt quyết định.',
        },
      ],
      patterns: [
        {
          en: 'Thanks for laying that out so thoroughly—to keep airtime [equitable], let us [solicit] other views and [defer] to [Security] on feasibility.',
          vi: 'Cảm ơn bạn đã phân tích rất kỹ—để thời lượng thật [công bằng], hãy [mời thêm] góc nhìn khác và [lắng nghe chuyên môn của] bên [Bảo mật] về độ khả thi.',
        },
      ],
      pronunciation: [
        {
          sound: 'monopolize /məˈnɑː.pə.laɪz/ · solicit /səˈlɪs.ɪt/',
          ipa: '/məˈnɑː.pə.laɪz · səˈlɪs.ɪt/',
          tip: {
            vi: 'Nhấn âm 2 NOP trong "monopolize" và âm 2 LIS trong "solicit".',
            en: 'Stress NOP in "monopolize" and LIS in "solicit".',
          },
          example: 'monopolize · defer · solicit · equitable',
        },
      ],
      audioLines: [
        'True consensus requires hearing every critical perspective, not just the fastest talkers.',
        'When one speaker begins to monopolize the floor, summarize their point warmly as a natural bridge.',
        'Use that bridge to solicit input from quieter specialists before momentum locks in prematurely.',
        'Saying "Let us defer to Engineering on load limits" shows respect while protecting decision quality.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn tình huống phòng họp và chọn câu điều phối tinh tế nhất trong bài Listening Quiz.',
          en: 'Listen to the 3 meeting dynamics and choose the sharpest facilitation move.',
        },
      ],
      voicePromptEn: 'Thank you for sharing that context; to keep airtime equitable, let us solicit input from Ops and defer to Security on compliance.',
      voicePromptVi: 'Cảm ơn bạn đã chia sẻ bối cảnh; để thời lượng phát biểu công bằng, hãy mời ý kiến từ Vận hành và tham khảo Pháp chế-Bảo mật về tuân thủ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Chốt quyết định dứt khoát bằng nguyên tắc "Disagree and Commit"!',
        en: 'Day 5: Closing decisions cleanly with "Disagree and Commit"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các tình huống điều phối phòng họp và chọn cách can thiệp chuyên nghiệp nhất.',
          en: 'Listen to each facilitation moment and choose the most effective moderator response.',
        },
        items: [
          {
            id: 'w295-q1',
            audioText: 'One director has repeated the same sales objection for six minutes while two quiet engineers look eager to speak.',
            question: {
              vi: 'Cách ngắt lời lịch sự và hiệu quả nhất là gì?',
              en: 'What is the most tactful way to transition the floor?',
            },
            options: [
              'Please stop talking—you are monopolizing the entire meeting.',
              'Got it—your margin point is clearly logged. To keep airtime equitable, let us solicit Engineering’s take next.',
              'Let the director finish for another ten minutes so nobody gets offended.',
              'End the meeting immediately and vote over email.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tóm tắt nhanh để người nói thấy đã được ghi nhận rồi chuyển sang mời nhóm kỹ sư giúp giữ thể diện và cân bằng thời lượng.',
              en: 'Acknowledges the point cleanly as a bridge to invite silent experts in.',
            },
          },
          {
            id: 'w295-q2',
            audioText: 'Half the room guesses the server migration takes two hours, yet the lead architect has stayed silent.',
            question: {
              vi: 'Người điều phối nên làm gì lúc này?',
              en: 'What should the facilitator say next?',
            },
            options: [
              'Before we lock the window, let us defer to our lead architect on realistic migration downtime.',
              'Go with the majority guess to save time.',
              'Ask Marketing to vote on server migration speed.',
              'Ignore the silent specialist because silence means consent.',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhường quyền đánh giá kỹ thuật (defer) cho kiến trúc sư trưởng giúp tránh sai lầm tốn kém.',
              en: 'Deferring to the technical specialist prevents uninformed majority guesses.',
            },
          },
          {
            id: 'w295-q3',
            audioText: 'Remote participants on video keep getting talked over by colleagues sitting together in the conference room.',
            question: {
              vi: 'Giải pháp nào giúp giữ sự công bằng (equitable) ngay lập tức?',
              en: 'Which facilitation step restores equitable participation?',
            },
            options: [
              'Ask remote callers to turn off their microphones permanently.',
              'Pause the room briefly and specifically solicit input from the remote team before wrapping up.',
              'Tell remote callers to type only after the meeting ends.',
              'Move directly to the next agenda item.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chủ động tạm dừng và mời riêng nhóm họp từ xa lên tiếng đảm bảo mọi góc nhìn được tôn trọng.',
              en: 'Explicitly pausing the room to solicit remote voices guarantees equitable inclusion.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'disagree-and-commit-closure',
      title: {
        vi: 'Khóa quyết định cuối họp với "Disagree and Commit"',
        en: 'Locking Decisions with "Disagree and Commit"',
      },
      subtitle: {
        vi: 'consensus, disagree and commit, ratify, accountability',
        en: 'Distinguish healthy alignment from endless unanimity',
      },
      goal: {
        vi: 'Chốt dứt điểm quyết định hành động và trách nhiệm (accountability) ngay cả khi chưa đạt nhất trí 100%.',
        en: 'Close debates cleanly with ratified ownership and explicit "disagree and commit" alignment.',
      },
      intro: {
        vi: 'Đồng thuận (consensus) không có nghĩa là 100% mọi người đều thích phương án đó—điều đó dẫn tới tê liệt. Đồng thuận C1 là mọi người đã được lắng nghe trọn vẹn, cùng xác nhận quyết định (ratify) và cam kết thực thi trọn vẹn dù còn khác biệt nhỏ.',
        en: 'True consensus rarely means 100% unanimity, which causes paralysis. C1 alignment means every voice was heard, the decision is ratified, and dissenters disagree and commit with clear accountability.',
      },
      vocab: [
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung để cùng tiến hành',
          example: 'Consensus means everyone can live with and back the decision, not that every wish was granted.',
          exampleVi: 'Đồng thuận nghĩa là mọi người chấp nhận và ủng hộ quyết định, không phải mọi mong muốn đều được chiều theo.',
        },
        {
          en: 'disagree and commit',
          ipa: '/ˌdɪs.əˈɡriː ənd kəˈmɪt/',
          vi: 'bất đồng quan điểm nhưng vẫn cam kết dốc sức thực thi sau khi đã chốt',
          example: 'Once the leadership call is made, we ask teams to disagree and commit fully.',
          exampleVi: 'Một khi lãnh đạo đã chốt phương án, ta đề nghị các nhóm giữ tinh thần dù còn ý kiến riêng vẫn cam kết hết mình.',
        },
        {
          en: 'ratify',
          ipa: '/ˈræt̬.ə.faɪ/',
          vi: 'chính thức phê chuẩn, xác nhận thông qua quyết định',
          example: 'Before we adjourn, let us ratify the launch owner and Thursday review date.',
          exampleVi: 'Trước khi tan họp, hãy chính thức xác nhận người chịu trách nhiệm ra mắt và ngày rà soát thứ Năm.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình rõ ràng thuộc về cá nhân cụ thể',
          example: 'Consensus without named accountability fades within forty-eight hours.',
          exampleVi: 'Sự đồng thuận mà không gắn tên người chịu trách nhiệm sẽ tan biến trong vòng 48 giờ.',
        },
      ],
      patterns: [
        {
          en: 'Even if we do not have total unanimity, we have heard every concern—can we [disagree and commit] to [ratify] this plan with clear [accountability]?',
          vi: 'Dù chưa nhất trí tuyệt đối 100%, mọi băn khoăn đã được lắng nghe—ta có thể [đồng thuận thực thi] để [xác nhận] kế hoạch này cùng [trách nhiệm] rõ ràng không?',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · ratify /ˈræt̬.ə.faɪ/',
          ipa: '/kənˈsen.səs · ˈræt̬.ə.faɪ/',
          tip: {
            vi: 'Nhấn âm 2 SEN trong "consensus" và âm 1 RAT trong "ratify" (âm cuối /faɪ/).',
            en: 'Stress SEN in "consensus" and RAT in "ratify" ending on /faɪ/.',
          },
          example: 'consensus · disagree and commit · ratify · accountability',
        },
      ],
      audioLines: [
        'Waiting for one hundred percent enthusiasm guarantees endless follow-up meetings.',
        'Genuine consensus arrives when skeptics feel fully heard and understand the rationale.',
        'At that point, invite the room to disagree and commit so execution moves with unity.',
        'Always ratify one owner, one metric, and one check-in date to anchor accountability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành bài kết thúc cuộc họp 45 giây xác nhận quyền sở hữu hành động.',
          en: 'Shadow the 4 lines and record a 45-second meeting wrap-up ratifying ownership.',
        },
      ],
      voicePromptEn: 'Even without unanimous agreement, every risk has been heard—let us disagree and commit, ratify the owner, and lock accountability.',
      voicePromptVi: 'Dù chưa nhất trí tuyệt đối, mọi rủi ro đều đã được lắng nghe—hãy cùng cam kết thực thi, xác nhận người phụ trách và chốt trách nhiệm rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây hạ nhiệt căng thẳng và chốt đồng thuận!',
        en: 'Day 6: 8-second Speed Drill on de-escalating conflict and locking alignment!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week295-consensus-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Hạ nhiệt xung đột & Chốt đồng thuận trong 8 giây',
        en: 'Speed Drill: De-Escalating & Aligning on the Spot',
      },
      subtitle: {
        vi: 'de-escalate, mediate, impasse, reconcile',
        en: 'Respond in 8 seconds when tensions spike inside group debates',
      },
      goal: {
        vi: 'Can thiệp kịp thời trong 8 giây để hạ nhiệt căng thẳng, phá bế tắc và giữ cuộc họp đi đúng hướng.',
        en: 'Deliver calm, de-escalating facilitation interventions within 8 seconds.',
      },
      intro: {
        vi: 'Khi hai thành viên bắt đầu ngắt lời nhau gay gắt, người điều phối không có thời gian đọc kịch bản. Hãy rèn phản xạ 8 giây để hạ nhiệt (de-escalate) và hòa giải (mediate) ngay lập tức.',
        en: 'When tempers flare in a cross-functional meeting, facilitators cannot pause to draft a script. Train your 8-second reflex to de-escalate and mediate instantly.',
      },
      vocab: [
        {
          en: 'de-escalate',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          vi: 'hạ nhiệt, làm dịu căng thẳng đang leo thang',
          example: 'Lowering your vocal pace helps de-escalate heated exchanges immediately.',
          exampleVi: 'Hạ chậm nhịp giọng nói giúp hạ nhiệt các màn tranh cãi gay gắt ngay tức thì.',
        },
        {
          en: 'mediate',
          ipa: '/ˈmiː.di.eɪt/',
          vi: 'làm trung gian hòa giải giữa các bên bất đồng',
          example: 'I asked our Operations lead to mediate the handoff dispute between Design and QA.',
          exampleVi: 'Tôi nhờ trưởng bộ phận Vận hành đứng ra hòa giải bất đồng bàn giao giữa Thiết kế và Kiểm thử.',
        },
        {
          en: 'impasse',
          ipa: '/ˈɪm.pæs/',
          vi: 'ngõ cụt, thế bế tắc hoàn toàn chưa có lối ra',
          example: 'Time-boxing the trial helped us move past an otherwise stubborn impasse.',
          exampleVi: 'Đặt khung thời gian giới hạn cho đợt thử nghiệm giúp ta vượt qua ngõ cụt tưởng như bế tắc.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'hòa giải, gắn kết lại các ưu tiên đối nghịch',
          example: 'Our revised SLA reconciles rapid customer responses with thorough legal review.',
          exampleVi: 'Cam kết chất lượng mới dung hòa được tốc độ phản hồi khách hàng với việc rà soát pháp lý kỹ lưỡng.',
        },
      ],
      patterns: [
        {
          en: 'Let us pause to [de-escalate] and [reconcile] both needs—we can break this [impasse] with a time-boxed trial.',
          vi: 'Hãy tạm dừng để [hạ nhiệt] và [dung hòa] nhu cầu hai bên—ta có thể vượt qua [ngõ cụt] này bằng một đợt thử có thời hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'de-escalate /ˌdiːˈes.kə.leɪt/ · impasse /ˈɪm.pæs/',
          ipa: '/ˌdiːˈes.kə.leɪt · ˈɪm.pæs/',
          tip: {
            vi: 'Nhấn âm ES trong "de-escalate" và âm 1 IM trong "impasse" (hoặc /ɪmˈpæs/ đều được, giữ rõ nguyên âm).',
            en: 'Stress ES in "de-escalate" and pronounce "impasse" cleanly without dropping the final /s/.',
          },
          example: 'de-escalate · mediate · impasse · reconcile',
        },
      ],
      audioLines: [
        'Effective facilitators speak slightly slower and softer the moment tension rises.',
        'To de-escalate an impasse, validate both core concerns in plain neutral language.',
        'Propose a reversible pilot so neither side feels cornered into permanent surrender.',
        'Deliver your calming intervention inside eight seconds for each prompt below.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây bằng giọng điệu chậm rãi, điềm đạm.',
          en: 'Complete all 3 Speed Drill scenarios inside 8 seconds with steady, calming pacing.',
        },
      ],
      voicePromptEn: 'Let us de-escalate the tone and mediate a reversible trial to move past this impasse and reconcile both goals.',
      voicePromptVi: 'Hãy hạ nhiệt giọng điệu và làm trung gian thống nhất một đợt thử nghiệm đảo ngược được để vượt qua ngõ cụt và dung hòa cả hai mục tiêu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai điều phối cuộc họp Sales vs. Engineering để chốt ngày ra mắt!',
        en: 'Day 7: Role-Play mediating Sales vs. Engineering on launch readiness!',
      },
      speedDrill: [
        {
          id: 'w295-sd1',
          promptEn: 'Sales and Engineering keep interrupting each other over next week’s release deadline.',
          promptVi: 'Đội Kinh doanh và Kỹ sư liên tục ngắt lời nhau về hạn chót phát hành tuần tới.',
          sampleAnswerEn: 'Let us pause to de-escalate—both sides want a credible launch, so let us speak one concern at a time.',
          sampleAnswerVi: 'Hãy tạm dừng để hạ nhiệt—cả hai bên đều muốn màn ra mắt uy tín, nên hãy nêu từng mối lo một.',
          targetSeconds: 8,
        },
        {
          id: 'w295-sd2',
          promptEn: 'Both camps are stuck at a 50-50 impasse over full launch versus postponing three months.',
          promptVi: 'Hai phe kẹt cứng ở thế 50-50 giữa tung ra toàn bộ hoặc hoãn hẳn ba tháng.',
          sampleAnswerEn: 'To break this impasse, let us try a hybrid two-week beta with opt-in accounts to reconcile both goals.',
          sampleAnswerVi: 'Để phá thế bế tắc, hãy thử bản beta hai tuần với nhóm khách hàng tự nguyện nhằm dung hòa cả hai mục tiêu.',
          targetSeconds: 8,
        },
        {
          id: 'w295-sd3',
          promptEn: 'One manager still prefers a different timeline, yet the team needs to move forward today.',
          promptVi: 'Một quản lý vẫn thích lịch trình khác, nhưng cả đội cần triển khai ngay hôm nay.',
          sampleAnswerEn: 'Your objection is noted—let us disagree and commit for this sprint, and ratify our Friday checkpoint.',
          sampleAnswerVi: 'Ý kiến phản biện đã được ghi nhận—hãy cùng cam kết thực thi chặng này và chốt mốc kiểm tra vào thứ Sáu.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week295-cross-functional-consensus-roleplay',
      title: {
        vi: 'Nhập vai C1: Điều phối Sales & Engineering đạt đồng thuận ra mắt',
        en: 'Role-Play: Mediating Sales vs. Engineering on Launch Readiness',
      },
      subtitle: {
        vi: 'concession, middle ground, contingent, buy-in',
        en: '6-turn consensus mediation with VP of Sales Jordan',
      },
      goal: {
        vi: 'Điều phối trọn vẹn 6 lượt thương lượng cùng VP Kinh doanh Jordan để đạt thỏa thuận có điều kiện và sự ủng hộ thực chất.',
        en: 'Mediate 6 turns with VP Jordan to secure real buy-in on a contingent hybrid launch.',
      },
      intro: {
        vi: 'VP Kinh doanh Jordan muốn ra mắt sản phẩm mới vào thứ Hai tới để kịp hợp đồng lớn, trong khi Kỹ thuật lo ngại lỗi thanh toán. Bạn là người điều phối C1 cần đưa hai bên tới điểm dung hòa (middle ground) có cam kết rõ ràng.',
        en: 'VP of Sales Jordan insists on launching Monday to close enterprise deals, while Engineering flags billing risks. Step in as facilitator to find a contingent middle ground with full buy-in.',
      },
      vocab: [
        {
          en: 'concession',
          ipa: '/kənˈseʃ.ən/',
          vi: 'sự nhượng bộ có tính toán để hai bên cùng tiến tới thỏa thuận',
          example: 'Offering a capped rollout was a smart concession that unlocked unanimous sign-off.',
          exampleVi: 'Đề xuất giới hạn quy mô ra mắt là một nhượng bộ khéo léo giúp mở khóa sự đồng thuận toàn diện.',
        },
        {
          en: 'middle ground',
          ipa: '/ˈmɪd.əl ɡraʊnd/',
          vi: 'khoảng dung hòa trung gian chấp nhận được cho cả hai phía',
          example: 'Can we identify a practical middle ground between full release and a total freeze?',
          exampleVi: 'Ta có thể tìm khoảng dung hòa thực tế giữa phát hành toàn bộ và đóng băng hoàn toàn không?',
        },
        {
          en: 'contingent',
          ipa: '/kənˈtɪn.dʒənt/',
          vi: 'phụ thuộc vào điều kiện tiên quyết đi kèm',
          example: 'Monday’s expansion is strictly contingent on zero billing errors during the weekend dry run.',
          exampleVi: 'Việc mở rộng vào thứ Hai phụ thuộc hoàn toàn vào kết quả chạy thử cuối tuần không phát sinh lỗi thanh toán.',
        },
        {
          en: 'buy-in',
          ipa: '/ˈbaɪ.ɪn/',
          vi: 'sự đồng lòng ủng hộ thực sự từ các bên thực thi',
          example: 'True buy-in comes when teams co-author the safety criteria rather than having rules imposed.',
          exampleVi: 'Sự ủng hộ thực chất chỉ có khi các nhóm cùng soạn tiêu chí an toàn thay vì bị áp đặt.',
        },
      ],
      patterns: [
        {
          en: 'With a small [concession] on scope, this [middle ground] is [contingent] on clear safeguards—enough to earn full [buy-in]?',
          vi: 'Với một [nhượng bộ] nhỏ về phạm vi, phương án [dung hòa] này [gắn điều kiện] an toàn rõ ràng—đủ để có [sự ủng hộ] trọn vẹn chứ?',
        },
      ],
      pronunciation: [
        {
          sound: 'concession /kənˈseʃ.ən/ · contingent /kənˈtɪn.dʒənt/',
          ipa: '/kənˈseʃ.ən · kənˈtɪn.dʒənt/',
          tip: {
            vi: 'Giữ âm đầu /kən/ nhẹ trong cả hai từ; nhấn âm 2 SESH và TIN.',
            en: 'Keep the opening /kən/ unstressed in both words, stressing SESH and TIN.',
          },
          example: 'concession · middle ground · contingent · buy-in',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'VP Jordan', text: 'If we delay Monday’s launch again, my enterprise prospects will sign with a competitor.' },
        { speaker: 'B', speakerLabel: 'Facilitator', text: 'To steelman your urgency, Jordan, your core concern is losing Q3 pipeline momentum—and Engineering’s is billing accuracy.' },
        { speaker: 'A', speakerLabel: 'VP Jordan', text: 'Exactly, yet Engineering wants a full three-week freeze, which puts us at a total impasse.' },
        { speaker: 'B', speakerLabel: 'Facilitator', text: 'Since you converge on protecting customer trust, could a hybrid middle ground break this deadlock?' },
        { speaker: 'A', speakerLabel: 'VP Jordan', text: 'What kind of middle ground keeps my top five deals moving without risking mass invoices?' },
        { speaker: 'B', speakerLabel: 'Facilitator', text: 'We onboard those five accounts manually on Monday—contingent on weekend QA sign-off—and secure everyone’s buy-in to scale next month.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt điều phối cùng VP Jordan để chốt phương án dung hòa và quyền trách nhiệm.',
          en: 'Complete all 6 mediation turns with VP Jordan and lock in contingent buy-in.',
        },
      ],
      voicePromptEn: 'With a modest concession on initial volume, this contingent middle ground protects billing accuracy and wins cross-team buy-in.',
      voicePromptVi: 'Với một nhượng bộ nhỏ về số lượng ban đầu, khoảng dung hòa có điều kiện này vừa bảo vệ độ chính xác hóa đơn vừa tạo đồng lòng liên nhóm.',
      nextDayTeaser: {
        vi: 'Tuần 296: Checkpoint 26 · Tổng ôn toàn bộ năng lực C1 Tuần 287–295!',
        en: 'Week 296: Checkpoint 26 · Comprehensive C1 Review of Weeks 287–295!',
      },
      rolePlay: {
        scenario: {
          vi: 'Điều phối cuộc họp chốt ngày ra mắt giữa VP Kinh doanh Jordan và đội Kỹ thuật.',
          en: 'Facilitating a tense launch-readiness compromise with VP of Sales Jordan and Engineering.',
        },
        partnerName: 'Jordan (VP of Sales)',
        learnerRole: 'Cross-Functional Facilitator (Điều phối viên Liên phòng ban)',
        lines: [
          {
            speaker: 'partner',
            en: 'Engineering is stalling again! If we miss Monday’s launch window, three flagship clients walk away.',
            vi: 'Đội Kỹ thuật lại trì hoãn nữa rồi! Nếu lỡ khung giờ ra mắt thứ Hai, ba khách hàng lớn sẽ bỏ đi.',
          },
          {
            speaker: 'learner',
            en: 'Let us step back from an impartial lens—our common ground is landing those clients safely, and to steelman both sides, Sales needs speed while Engineering guards billing integrity.',
            vi: 'Hãy lùi lại với góc nhìn công tâm—điểm chung là đón ba khách hàng đó an toàn, và để nêu đúng ý hai bên, Kinh doanh cần tốc độ còn Kỹ thuật bảo vệ độ chuẩn hóa đơn.',
            hint: {
              vi: 'Dùng "impartial", "common ground" và "steelman".',
              en: 'Open with "impartial", "common ground", and "steelman".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough, you captured my concern accurately. Still, waiting three weeks for automation puts us at an impasse.',
            vi: 'Hợp lý, bạn nắm đúng mối lo của tôi rồi. Nhưng đợi ba tuần để tự động hóa thì đúng là bế tắc.',
          },
          {
            speaker: 'learner',
            en: 'To break that deadlock, what if we take a hybrid middle ground: enable Monday access solely for those three accounts with manual invoice review?',
            vi: 'Để phá thế bế tắc, ta chọn khoảng dung hòa lai ghép nhé: mở quyền truy cập thứ Hai riêng cho ba tài khoản đó kèm kiểm tra hóa đơn thủ công?',
            hint: {
              vi: 'Đề xuất "deadlock", "hybrid" và "middle ground".',
              en: 'Propose breaking the "deadlock" via a "hybrid middle ground".',
            },
          },
          {
            speaker: 'partner',
            en: 'That concession works for my pipeline—though what stops general rollout from slipping indefinitely?',
            vi: 'Nhượng bộ đó ổn cho chỉ tiêu của tôi—nhưng điều gì bảo đảm đợt phát hành rộng rãi không bị trôi mãi?',
          },
          {
            speaker: 'learner',
            en: 'General release will be explicitly contingent on zero errors in week one, and we will ratify named accountability today so both teams disagree and commit with full buy-in.',
            vi: 'Đợt mở rộng sẽ gắn điều kiện tuần đầu không có lỗi, và hôm nay ta xác nhận người chịu trách nhiệm cụ thể để hai đội cam kết thực thi đầy đồng lòng.',
            hint: {
              vi: 'Chốt bằng "contingent", "ratify", "accountability", "disagree and commit" và "buy-in".',
              en: 'Lock closure using "contingent", "ratify", "accountability", and "buy-in".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w295-c1',
          label: { vi: 'Trung lập & Steelman công tâm', en: 'Impartial framing & steelmanning' },
          description: { vi: 'Neo điểm chung và diễn đạt đúng nỗi lo cốt lõi của từng bên.', en: 'Anchored common ground and articulated both concerns fairly.' },
          maxPoints: 5,
        },
        {
          id: 'w295-c2',
          label: { vi: 'Phương án dung hòa phá bế tắc', en: 'Integrative hybrid mediation' },
          description: { vi: 'Đề xuất "middle ground" có điều kiện thực tế.', en: 'Crafted a practical contingent hybrid option.' },
          maxPoints: 5,
        },
        {
          id: 'w295-c3',
          label: { vi: 'Chốt đồng thuận & trách nhiệm', en: 'Ratified buy-in & accountability' },
          description: { vi: 'Khóa cam kết thực thi rõ ràng sau tranh luận.', en: 'Locked clear ownership and disagree-and-commit closure.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_296 = buildWeekLessons({
  weekNumber: 296,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 26 · Ôn tập C1 Tuần 287–295',
  weekTitleEn: 'Checkpoint 26 · C1 Weeks 287–295 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-executive-register-nuance-recap',
      title: {
        vi: 'Ôn tập C1: Ngữ vực điều hành & Sắc thái ngoại giao chuẩn xác',
        en: 'C1 Executive Register & Diplomatic Precision Review',
      },
      subtitle: {
        vi: 'register, eloquent, circumspect, nuanced',
        en: 'Checkpoint 26 Day 1: Refresh strategic tone, hedging, and precision',
      },
      goal: {
        vi: 'Rà soát và vận dụng linh hoạt ngữ vực trang trọng cấp điều hành cùng sắc thái thận trọng (circumspect) của giai đoạn Tuần 287–295.',
        en: 'Consolidate executive register, diplomatic nuance, and calibrated precision from Weeks 287–295.',
      },
      intro: {
        vi: 'Chào mừng tới Checkpoint 26! Tuần 296 tổng hợp toàn bộ kỹ năng nền tảng đầu C1 (Tuần 287–295): từ sắc thái ngoại giao, diễn đạt mạch lạc, chắt lọc dữ liệu tới ứng phó Q&A, đặt câu hỏi chiến lược và điều phối đồng thuận.',
        en: 'Welcome to Checkpoint 26! Week 296 integrates your early-C1 toolkit across Weeks 287–295: diplomatic register, data distillation, high-stakes Q&A, strategic inquiry, and consensus mediation.',
      },
      vocab: [
        {
          en: 'register',
          ipa: '/ˈredʒ.ə.stɚ/',
          vi: 'ngữ vực (mức độ trang trọng phù hợp bối cảnh giao tiếp)',
          example: 'Shifting seamlessly between casual coaching and formal board register defines C1 control.',
          exampleVi: 'Chuyển đổi mượt mà giữa ngữ vực hướng dẫn thân mật và báo cáo hội đồng thể hiện bản lĩnh C1.',
        },
        {
          en: 'eloquent',
          ipa: '/ˈel.ə.kwənt/',
          vi: 'hùng biện tinh tế, diễn đạt trôi chảy đầy sức thuyết phục',
          example: 'An eloquent executive summary values clarity and precision over flowery adjectives.',
          exampleVi: 'Một bản tóm tắt điều hành thuyết phục đề cao sự sáng rõ và chính xác hơn tính từ hoa mỹ.',
        },
        {
          en: 'circumspect',
          ipa: '/ˈsɝː.kəm.spekt/',
          vi: 'thận trọng, cân nhắc kỹ hậu quả trước khi phát ngôn',
          example: 'Be circumspect when projecting unreleased revenue figures in open town halls.',
          exampleVi: 'Hãy thận trọng khi nêu dự báo doanh thu chưa công bố trong các buổi họp đông người.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'giàu sắc thái tinh tế, không đánh đồng trắng đen đơn giản',
          example: 'Global stakeholders expect a nuanced assessment that weighs regional context.',
          exampleVi: 'Các đối tác toàn cầu kỳ vọng một đánh giá tinh tế có cân nhắc bối cảnh từng khu vực.',
        },
      ],
      patterns: [
        {
          en: 'Adopting a [nuanced], [circumspect] [register] makes your argument far more [eloquent] than rigid absolutes.',
          vi: 'Sử dụng [ngữ vực] [tinh tế] và [thận trọng] giúp lập luận của bạn [thuyết phục] hơn hẳn lối nói tuyệt đối cứng nhắc.',
        },
      ],
      pronunciation: [
        {
          sound: 'eloquent /ˈel.ə.kwənt/ · circumspect /ˈsɝː.kəm.spekt/',
          ipa: '/ˈel.ə.kwənt · ˈsɝː.kəm.spekt/',
          tip: {
            vi: 'Nhấn âm 1 EL trong "eloquent" (/kwənt/) và âm 1 SIR trong "circumspect".',
            en: 'Stress EL in "eloquent" and SIR in "circumspect".',
          },
          example: 'register · eloquent · circumspect · nuanced',
        },
      ],
      audioLines: [
        'Reaching C1 means choosing the right register effortlessly whether you are advising peers or briefing a board.',
        'Rather than relying on blunt absolutes, eloquent speakers use nuanced qualifications.',
        'Staying circumspect about fragile forecasts protects your credibility before tough questions even start.',
        'Today’s review re-anchors your voice in calm precision before tomorrow’s listening audit.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết lại 1 nhận xét thẳng thừng thành câu mang ngữ vực C1 tinh tế.',
          en: 'Shadow the 4 lines and upgrade one blunt B2 statement into a nuanced C1 executive sentence.',
        },
      ],
      voicePromptEn: 'An eloquent board update pairs a circumspect tone with a nuanced register that respects every stakeholder’s constraints.',
      voicePromptVi: 'Bản cập nhật hội đồng thuyết phục kết hợp giọng điệu thận trọng với ngữ vực tinh tế tôn trọng giới hạn của mọi bên.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kiểm tra nghe hiểu — Bắt lỗi ngụy biện dữ liệu & suy diễn sai!',
        en: 'Day 2: Listening audit on data fallacies, bias, and invalid inferences!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-data-and-argument-audit',
      title: {
        vi: 'Kiểm tra nghe C1: Bắt lỗi ngụy biện dữ liệu & Suy diễn sai',
        en: 'Listening Audit: Data Claims, Bias & Logical Gaps',
      },
      subtitle: {
        vi: 'fallacy, conflate, empirical, inference',
        en: 'Checkpoint 26 Day 2: Spot flawed reasoning and unverified leaps in speech',
      },
      goal: {
        vi: 'Nghe phân tích lập luận phức tạp và chỉ ra chính xác chỗ đánh tráo khái niệm (conflate) hoặc suy diễn quá đà.',
        en: 'Detect logical fallacies, conflated variables, and unsupported inferences in spoken arguments.',
      },
      intro: {
        vi: 'Người nghe C1 không chỉ nghe đúng từ vựng, mà còn bắt được lỗ hổng logic ngay khi đối phương đang nói trôi chảy. Hôm nay bạn rà soát lại kỹ năng phản biện dữ liệu của Tuần 292–294 qua bài Listening Audit.',
        en: 'C1 listening goes beyond vocabulary—it catches flawed logic in real time even when spoken smoothly. Today’s audit tests your analytical radar across Weeks 292–294.',
      },
      vocab: [
        {
          en: 'fallacy',
          ipa: '/ˈfæl.ə.si/',
          vi: 'ngụy biện, lỗi lập luận sai về mặt logic',
          example: 'Assuming higher activity equals higher value is a classic productivity fallacy.',
          exampleVi: 'Mặc định hoạt động nhiều đồng nghĩa với giá trị cao là một lỗi ngụy biện năng suất kinh điển.',
        },
        {
          en: 'conflate',
          ipa: '/kənˈfleɪt/',
          vi: 'đánh đồng, gộp nhầm hai khái niệm tách biệt thành một',
          example: 'Be careful not to conflate short-term click spikes with durable customer loyalty.',
          exampleVi: 'Hãy cẩn thận đừng đánh đồng cú tăng lượt nhấp ngắn hạn với lòng trung thành bền vững.',
        },
        {
          en: 'empirical',
          ipa: '/ɪmˈpɪr.ɪ.kəl/',
          vi: 'dựa trên thực nghiệm, quan sát và đo lường thực tế',
          example: 'What empirical evidence confirms that users actually prefer the longer workflow?',
          exampleVi: 'Bằng chứng thực nghiệm nào xác nhận người dùng thực sự thích quy trình dài hơn?',
        },
        {
          en: 'inference',
          ipa: '/ˈɪn.fɚ.əns/',
          vi: 'suy luận rút ra từ dữ kiện có sẵn',
          example: 'The report shows lower churn, yet attributing it solely to price is a shaky inference.',
          exampleVi: 'Báo cáo cho thấy tỷ lệ rời bỏ giảm, nhưng quy hoàn toàn cho giá là một suy luận khá mong manh.',
        },
      ],
      patterns: [
        {
          en: 'That argument [conflates] correlation with causation—without [empirical] testing, the [inference] remains a [fallacy].',
          vi: 'Lập luận đó đang [đánh đồng] tương quan với nhân quả—nếu thiếu kiểm chứng [thực nghiệm], [suy luận] này vẫn là một [lỗi ngụy biện].',
        },
      ],
      pronunciation: [
        {
          sound: 'empirical /ɪmˈpɪr.ɪ.kəl/ · conflate /kənˈfleɪt/',
          ipa: '/ɪmˈpɪr.ɪ.kəl · kənˈfleɪt/',
          tip: {
            vi: 'Nhấn âm 2 PEER trong "empirical" và âm 2 FLATE trong "conflate".',
            en: 'Stress PEER in "empirical" and FLATE in "conflate".',
          },
          example: 'fallacy · conflate · empirical · inference',
        },
      ],
      audioLines: [
        'Polished delivery can disguise weak reasoning unless listeners audit the underlying logic.',
        'Watch closely when speakers conflate raw volume with profit, or correlation with causation.',
        'Ask whether a bold claim rests on empirical testing or an optimistic inference.',
        'Naming a fallacy calmly turns you into the sharpest analytical voice in the room.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn lập luận trong Checkpoint Quiz và chỉ ra chính xác lỗi logic ẩn bên trong.',
          en: 'Complete the 3-item Checkpoint 26 listening audit to pinpoint logical and data flaws.',
        },
      ],
      voicePromptEn: 'Rather than conflating traffic with retention, let us ground our inference in empirical cohort data so we avoid that fallacy.',
      voicePromptVi: 'Thay vì đánh đồng lượt truy cập với giữ chân khách hàng, hãy đặt suy luận trên dữ liệu thực nghiệm theo nhóm để tránh lỗi ngụy biện đó.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tổng hợp kỹ năng thuyết phục & ứng phó Q&A dưới áp lực cao!',
        en: 'Day 3: Reviewing persuasion under fire and high-stakes Q&A mastery!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn lập luận ngắn và chọn nhận xét bắt lỗi logic chuẩn xác nhất.',
          en: 'Listen to each argument and select the option that accurately diagnoses its flaw.',
        },
        items: [
          {
            id: 'w296-q1',
            audioText: 'Support calls dropped right after we hid the phone number on our website, proving customers are finally happier with self-service.',
            question: {
              vi: 'Lập luận này đang mắc lỗi suy diễn nào?',
              en: 'Which logical flaw undermines this conclusion?',
            },
            options: [
              'It uses too many empirical tables in the appendix.',
              'It conflates unreachable support with customer satisfaction—a false inference.',
              'It relies on a three-month randomized pilot.',
              'It asks too many second-order questions.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Giảm cuộc gọi vì ẩn số hotline không đồng nghĩa khách hài lòng; đó là đánh đồng (conflate) và suy diễn sai.',
              en: 'Hiding contact options reduces call volume artificially rather than proving higher satisfaction.',
            },
          },
          {
            id: 'w296-q2',
            audioText: 'Either we grant Engineering another six months with zero deadlines, or we ship broken software tomorrow.',
            question: {
              vi: 'Đâu là cách gọi tên lỗi ngụy biện chính xác nhất?',
              en: 'How should a C1 speaker diagnose this statement?',
            },
            options: [
              'It is an empirical bottom line.',
              'It sets up a false dichotomy that ignores phased scope options.',
              'It demonstrates charitable steelmanning.',
              'It ratifies clear team accountability.',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đẩy về hai cực "hoãn vô hạn" hoặc "tung hàng lỗi" là bẫy false dichotomy kinh điển.',
              en: 'Forces an artificial two-way choice while ignoring phased hybrid alternatives.',
            },
          },
          {
            id: 'w296-q3',
            audioText: 'Our new feature raised overall revenue twelve percent—well, ignoring that one five-million-dollar government contract signed in the same week.',
            question: {
              vi: 'Sai sót phân tích nào cần được chỉ ra ngay?',
              en: 'Which analytical issue needs to be flagged immediately?',
            },
            options: [
              'An outlier contract skewed the headline impact, masking true organic performance.',
              'The presenter spoke too slowly during Q&A.',
              'The sample size had zero margin of error.',
              'Remote teams monopolized the discussion.',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Một hợp đồng chính phủ ngoại lệ đã làm lệch (skew) toàn bộ con số tăng trưởng bề mặt.',
              en: 'A single massive contract skewed the apparent feature impact.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-persuasion-and-high-stakes-qa-recap',
      title: {
        vi: 'Ôn tập C1: Thuyết phục vững vàng & Làm chủ Q&A áp lực cao',
        en: 'Persuasion Under Pressure & High-Stakes Q&A Review',
      },
      subtitle: {
        vi: 'poise, counterargument, bolster, unassailable',
        en: 'Checkpoint 26 Day 3: Preempt objections and reinforce your core case',
      },
      goal: {
        vi: 'Chủ động gia cố (bolster) luận điểm bằng cách đón đầu phản biện (counterargument) và giữ phong thái điềm tĩnh (poise).',
        en: 'Bolster arguments by preempting counterarguments while maintaining poise under scrutiny.',
      },
      intro: {
        vi: 'Khi ghép kỹ năng thuyết phục (Tuần 287–291) với xử lý Q&A (Tuần 293), bạn không còn bị động đợi người khác bắt bẻ—bạn chủ động củng cố luận điểm ngay từ trước khi câu hỏi khó được nêu ra.',
        en: 'Combining persuasive framing with Week 293’s Q&A reflexes turns defense into calm leadership: you anticipate counterarguments early and bolster your evidence seamlessly.',
      },
      vocab: [
        {
          en: 'poise',
          ipa: '/pɔɪz/',
          vi: 'phong thái điềm đạm, tự tin và cân bằng trước sức ép',
          example: 'Her calm poise kept the board engaged even during tough margin questions.',
          exampleVi: 'Phong thái điềm đạm của cô ấy giữ cho hội đồng tập trung ngay cả khi chất vấn gay gắt về biên lợi nhuận.',
        },
        {
          en: 'counterargument',
          ipa: '/ˌkaʊn.t̬ɚˈɑːrɡ.jə.mənt/',
          vi: 'luận điểm phản biện, ý kiến đối lập dự kiến trước',
          example: 'Addressing the strongest counterargument upfront takes the wind out of hostile critics.',
          exampleVi: 'Xử lý trước luận điểm phản biện mạnh nhất ngay từ đầu làm dịu đi sự công kích gắt.',
        },
        {
          en: 'bolster',
          ipa: '/ˈboʊl.stɚ/',
          vi: 'củng cố, gia cố thêm sức nặng cho lập luận',
          example: 'Adding customer retention cohorts bolstered her proposal beyond mere anecdotes.',
          exampleVi: 'Bổ sung dữ liệu nhóm giữ chân khách hàng đã củng cố đề xuất của cô ấy vượt xa các câu chuyện lẻ.',
        },
        {
          en: 'unassailable',
          ipa: '/ˌʌn.əˈseɪ.lə.bəl/',
          vi: 'vững chắc khó công phá, thuyết phục không kẽ hở',
          example: 'Transparent caveats paired with audited metrics create a nearly unassailable case.',
          exampleVi: 'Lưu ý minh bạch kết hợp số liệu kiểm toán tạo nên lập luận gần như không thể bác bỏ.',
        },
      ],
      patterns: [
        {
          en: 'By addressing the sharpest [counterargument] early and [bolstering] our case with audited data, our recommendation becomes [unassailable].',
          vi: 'Bằng cách xử lý sớm [luận điểm phản biện] sắc bén nhất và [củng cố] bằng số liệu kiểm toán, đề xuất của ta trở nên [vững chắc khó công phá].',
        },
      ],
      pronunciation: [
        {
          sound: 'poise /pɔɪz/ · unassailable /ˌʌn.əˈseɪ.lə.bəl/',
          ipa: '/pɔɪz · ˌʌn.əˈseɪ.lə.bəl/',
          tip: {
            vi: 'Giữ nguyên âm đôi /ɔɪ/ tròn và âm /z/ cuối rõ trong "poise"; nhấn âm 3 SAY trong "unassailable".',
            en: 'Hold the clean /ɔɪz/ glide in "poise" and stress SAY in "unassailable".',
          },
          example: 'poise · counterargument · bolster · unassailable',
        },
      ],
      audioLines: [
        'The calmest Q&A performers begin defending their proposal inside the presentation itself.',
        'State the toughest counterargument aloud before an opponent can weaponize it against you.',
        'Bolster every headline insight with one verifiable metric and one clear operational guardrail.',
        'Delivered with poise, honest nuance feels far more unassailable than rigid perfection.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành nêu trước 1 phản biện tiềm ẩn rồi tự gia cố bằng dữ kiện.',
          en: 'Shadow the 4 lines and practice preempting one likely counterargument with supporting evidence.',
        },
      ],
      voicePromptEn: 'Maintaining poise while preempting the toughest counterargument bolsters our evidence and makes the recommendation nearly unassailable.',
      voicePromptVi: 'Giữ phong thái điềm đạm khi đón đầu phản biện khó nhất giúp củng cố bằng chứng và làm đề xuất gần như vững chắc không kẽ hở.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập nghệ thuật đặt câu hỏi chiến lược & điều phối đồng thuận!',
        en: 'Day 4: Reviewing strategic inquiry and consensus calibration!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-strategic-inquiry-consensus-recap',
      title: {
        vi: 'Ôn tập C1: Câu hỏi đòn bẩy & Điều phối sự gắn kết đa phòng ban',
        en: 'Strategic Inquiry & Cross-Team Alignment Review',
      },
      subtitle: {
        vi: 'leverage, synthesize, calibrate, cohesion',
        en: 'Checkpoint 26 Day 4: Combine probing questions with unifying facilitation',
      },
      goal: {
        vi: 'Kết hợp nhịp nhàng giữa việc đặt câu hỏi đòn bẩy (Tuần 294) và tổng hợp gắn kết tập thể (Tuần 295).',
        en: 'Synthesize conflicting perspectives and calibrate team cohesion through sharp inquiry.',
      },
      intro: {
        vi: 'Hỏi sắc bén nhưng thiếu điều phối có thể khiến đồng nghiệp ngại nói; điều phối khéo nhưng thiếu câu hỏi sâu dễ tạo ra đồng thuận hời hợt. Ngày 4 giúp bạn cân bằng hai năng lực này ở chuẩn C1.',
        en: 'Sharp questions without warmth can silence teams, while smooth facilitation without inquiry produces shallow agreement. Today balances both skills at C1 level.',
      },
      vocab: [
        {
          en: 'leverage',
          ipa: '/ˈlev.ɚ.ɪdʒ/',
          vi: 'tận dụng tối đa đòn bẩy; sức bật tác động lớn',
          example: 'Strategic facilitators leverage short pauses to let quieter experts step forward.',
          exampleVi: 'Người điều phối chiến lược tận dụng các khoảng lặng ngắn để các chuyên gia ít nói bước lên.',
        },
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp nhiều mảnh ý kiến rời rạc thành bức tranh thống nhất',
          example: 'Take a moment to synthesize three competing proposals into one shared option.',
          exampleVi: 'Hãy dành chút thời gian tổng hợp ba đề xuất cạnh tranh thành một phương án chung.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh, cân đo lại cho khớp chuẩn thực tế',
          example: 'Let us calibrate expectations around Q4 capacity before promising custom builds.',
          exampleVi: 'Hãy hiệu chỉnh lại kỳ vọng về năng lực Quý 4 trước khi hứa nhận thiết kế riêng.',
        },
        {
          en: 'cohesion',
          ipa: '/koʊˈhiː.ʒən/',
          vi: 'sự gắn kết đồng bộ giữa các thành viên hoặc phòng ban',
          example: 'Transparent trade-offs strengthen long-term cohesion far more than artificial harmony.',
          exampleVi: 'Những đánh đổi minh bạch củng cố sự gắn kết dài hạn tốt hơn nhiều so với sự êm đẹp giả tạo.',
        },
      ],
      patterns: [
        {
          en: 'When we [leverage] open inquiry to [calibrate] trade-offs and [synthesize] views, we build genuine cross-team [cohesion].',
          vi: 'Khi ta [tận dụng] câu hỏi mở để [hiệu chỉnh] đánh đổi và [tổng hợp] góc nhìn, ta xây được [sự gắn kết] liên nhóm thực chất.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · cohesion /koʊˈhiː.ʒən/',
          ipa: '/ˈsɪn.θə.saɪz · koʊˈhiː.ʒən/',
          tip: {
            vi: 'Đặt đầu lưỡi nhẹ giữa hai răng cho âm /θ/ trong "synthesize", và dùng /ʒ/ trong "cohesion".',
            en: 'Place the tongue tip lightly for /θ/ in "synthesize", and voice /ʒ/ in "cohesion".',
          },
          example: 'leverage · synthesize · calibrate · cohesion',
        },
      ],
      audioLines: [
        'High-performing leadership teams do not avoid disagreement; they leverage it to uncover blind spots.',
        'Once hidden assumptions surface, calibrate resources honestly against your North Star.',
        'Then synthesize what each side cares about most into a practical middle ground.',
        'That disciplined cycle transforms sharp debate into lasting cross-functional cohesion.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành tổng hợp 2 ý kiến trái chiều thành 1 câu kết luận cân bằng.',
          en: 'Shadow the 4 lines and synthesize two opposing viewpoints into one balanced alignment statement.',
        },
      ],
      voicePromptEn: 'When we leverage diagnostic questions to calibrate trade-offs, we can synthesize dissent into durable team cohesion.',
      voicePromptVi: 'Khi tận dụng câu hỏi chẩn đoán để hiệu chỉnh các đánh đổi, ta có thể tổng hợp bất đồng thành sự gắn kết bền vững của tập thể.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài thi tổng hợp Capstone — Trình bày Executive Briefing 90 giây!',
        en: 'Day 5: Checkpoint 26 Capstone — 90-second C1 executive briefing!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint26-capstone-executive-briefing',
      title: {
        vi: 'Capstone Checkpoint 26: Bài trình bày điều hành C1 trong 90 giây',
        en: 'Checkpoint 26 Capstone: 90-Second C1 Board Briefing',
      },
      subtitle: {
        vi: 'articulation, holistic, trajectory, decisive',
        en: 'Checkpoint 26 Day 5: Deliver a complete, unscripted executive synthesis',
      },
      goal: {
        vi: 'Trình bày mạch lạc bài nói 90 giây hội tụ đủ: chắt lọc dữ liệu, giải trình giới hạn, đón đầu phản biện và chốt đồng thuận.',
        en: 'Deliver a cohesive 90-second talk integrating data distillation, caveats, preemptive Q&A, and alignment.',
      },
      intro: {
        vi: 'Hôm nay là bài tổng hợp Capstone cho Checkpoint 26! Bạn kết hợp mọi kỹ năng từ Tuần 287 đến 295 vào một bài báo cáo 90 giây với góc nhìn toàn diện (holistic), diễn đạt sắc nét (articulation) và quyết đoán (decisive).',
        en: 'Today is your Checkpoint 26 Capstone! Fuse everything from Weeks 287–295 into a 90-second briefing combining holistic context, crisp articulation, and decisive next steps.',
      },
      vocab: [
        {
          en: 'articulation',
          ipa: '/ɑːrˌtɪk.jəˈleɪ.ʃən/',
          vi: 'khả năng diễn đạt và phát âm rành mạch, sáng rõ',
          example: 'Clear articulation under pressure signals executive readiness immediately.',
          exampleVi: 'Khả năng diễn đạt sáng rõ dưới áp lực thể hiện ngay lập tức sự sẵn sàng ở cấp điều hành.',
        },
        {
          en: 'holistic',
          ipa: '/hoʊˈlɪs.tɪk/',
          vi: 'toàn diện, nhìn tổng thể mối liên hệ giữa các bộ phận',
          example: 'A holistic review weighs customer experience alongside short-term margin gains.',
          exampleVi: 'Một đánh giá toàn diện cân nhắc trải nghiệm khách hàng song hành cùng lợi nhuận ngắn hạn.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo biến chuyển theo thời gian',
          example: 'Zooming out reveals an encouraging trajectory once Q1 noise is removed.',
          exampleVi: 'Nhìn rộng ra sẽ thấy quỹ đạo đầy khích lệ một khi loại bỏ nhiễu Quý 1.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'dứt khoát, quyết đoán và tạo bước ngoặt rõ rệt',
          example: 'Nuanced analysis should still end with a decisive recommendation and owner.',
          exampleVi: 'Phân tích tinh tế vẫn phải khép lại bằng một đề xuất dứt khoát và người chịu trách nhiệm.',
        },
      ],
      patterns: [
        {
          en: 'From a [holistic] view, our underlying [trajectory] warrants a [decisive] pilot—let me outline the safeguards and owners.',
          vi: 'Từ góc nhìn [toàn diện], [quỹ đạo] nền tảng của ta đủ cơ sở cho một thử nghiệm [dứt khoát]—hãy để tôi nêu rõ chốt an toàn và người phụ trách.',
        },
      ],
      pronunciation: [
        {
          sound: 'holistic /hoʊˈlɪs.tɪk/ · decisive /dɪˈsaɪ.sɪv/',
          ipa: '/hoʊˈlɪs.tɪk · dɪˈsaɪ.sɪv/',
          tip: {
            vi: 'Nhấn âm 2 LIS trong "holistic" và âm 2 SAI trong "decisive" (giữ âm cuối /v/).',
            en: 'Stress LIS in "holistic" and SAI in "decisive", voicing the final /v/.',
          },
          example: 'articulation · holistic · trajectory · decisive',
        },
      ],
      audioLines: [
        'The bottom line is that once one-off anomalies are stripped out, our core retention trajectory is strengthening.',
        'With the caveat that enterprise samples remain early, the holistic evidence warrants a decisive onboarding pilot.',
        'To preempt delivery friction, we already aligned Sales and Engineering on a reversible two-week scope.',
        'Every team has clear accountability, and we will ratify scale-up criteria at Friday’s review.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài mẫu 4 câu rồi tự trình bày trọn vẹn một bản báo cáo 90 giây không nhìn chữ.',
          en: 'Shadow the 4-line model, then deliver a full 90-second executive briefing from memory.',
        },
      ],
      voicePromptEn: 'Taking a holistic view of our retention trajectory, clear articulation of trade-offs now enables a decisive, aligned pilot.',
      voicePromptVi: 'Nhìn toàn diện quỹ đạo giữ chân khách hàng, việc diễn đạt rõ các đánh đổi giờ cho phép triển khai thử nghiệm dứt khoát và đồng lòng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill Checkpoint 26 — Kiểm tra phản xạ C1 toàn diện trong 8 giây!',
        en: 'Day 6: Checkpoint 26 Speed Drill — 8-second C1 mastery reflexes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint26-c1-mastery-speed-drill',
      title: {
        vi: 'Speed Drill Checkpoint 26: Phản xạ điều hành C1 trong 8 giây',
        en: 'Checkpoint 26 Speed Drill: C1 Executive Reflexes',
      },
      subtitle: {
        vi: 'agile, succinct, discerning, resilient',
        en: 'Checkpoint 26 Day 6: Rapid cross-skill C1 responses under 8 seconds',
      },
      goal: {
        vi: 'Phản ứng linh hoạt (agile) và súc tích (succinct) qua cả 3 nhóm tình huống: dữ liệu, Q&A và điều phối đồng thuận.',
        en: 'Switch effortlessly between data synthesis, Q&A defense, and mediation inside 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill tổng kết Checkpoint 26 kiểm tra tốc độ chuyển đổi tư duy của bạn: câu 1 tóm tắt dữ liệu, câu 2 xử lý phản biện gắt, câu 3 đặt câu hỏi điều phối. Hãy thật sắc sảo (discerning) và vững vàng (resilient)!',
        en: 'This Checkpoint 26 Speed Drill tests your agility across all core C1 pillars: distilling data, handling sharp pushback, and mediating alignment in eight crisp seconds.',
      },
      vocab: [
        {
          en: 'agile',
          ipa: '/ˈædʒ.əl/',
          vi: 'linh hoạt, nhanh nhạy thích ứng với biến đổi bất ngờ',
          example: 'An agile communicator shifts smoothly from presenting slides to fielding tough questions.',
          exampleVi: 'Người giao tiếp linh hoạt chuyển mượt mà từ thuyết trình slide sang đáp trả câu hỏi khó.',
        },
        {
          en: 'succinct',
          ipa: '/səkˈsɪŋkt/',
          vi: 'ngắn gọn cô đọng tới từng từ',
          example: 'Keep your opening headline succinct so executives grasp the stakes immediately.',
          exampleVi: 'Giữ tiêu đề mở đầu thật cô đọng để cấp điều hành nắm ngay mức độ quan trọng.',
        },
        {
          en: 'discerning',
          ipa: '/dɪˈsɝː.nɪŋ/',
          vi: 'tinh tường, biết phân biệt thật giả và trọng tâm',
          example: 'Discerning listeners spot skewed averages before the presenter finishes the slide.',
          exampleVi: 'Người nghe tinh tường nhận ra số trung bình bị lệch trước cả khi người nói xong slide.',
        },
        {
          en: 'resilient',
          ipa: '/rɪˈzɪl.jənt/',
          vi: 'kiên cường, nhanh chóng giữ lại cân bằng trước áp lực',
          example: 'Staying resilient under pointed Q&A keeps the whole room calm.',
          exampleVi: 'Giữ được sự vững vàng khi bị hỏi dồn giúp cả khán phòng bình tĩnh theo.',
        },
      ],
      patterns: [
        {
          en: 'Staying [succinct] yet [discerning] makes your C1 delivery both [agile] and [resilient] under pressure.',
          vi: 'Giữ lời nói [cô đọng] mà [tinh tường] giúp khả năng C1 của bạn vừa [linh hoạt] vừa [vững vàng] trước áp lực.',
        },
      ],
      pronunciation: [
        {
          sound: 'succinct /səkˈsɪŋkt/ · agile /ˈædʒ.əl/',
          ipa: '/səkˈsɪŋkt · ˈædʒ.əl/',
          tip: {
            vi: 'Đọc đầy đủ cụm phụ âm cuối /ŋkt/ trong "succinct" (suk-SINGKT), và giữ âm /dʒ/ mềm trong "agile".',
            en: 'Articulate the final /-ŋkt/ cluster in "succinct" (suk-SINGKT) and the soft /dʒ/ in "agile".',
          },
          example: 'agile · succinct · discerning · resilient',
        },
      ],
      audioLines: [
        'True C1 mastery means shifting effortlessly between analytical precision and human empathy.',
        'Keep every answer succinct without stripping out essential caveats.',
        'Stay discerning when numbers sound suspicious and resilient when pushback turns sharp.',
        'Complete these three cross-skill prompts inside eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Vượt qua 3 câu Speed Drill tổng hợp Tuần 287–295 trong mốc 8 giây mỗi câu.',
          en: 'Clear all 3 Checkpoint 26 Speed Drill challenges within the 8-second benchmark.',
        },
      ],
      voicePromptEn: 'By staying succinct, discerning, and resilient, an agile speaker handles complex data, tough Q&A, and consensus seamlessly.',
      voicePromptVi: 'Nhờ giữ sự cô đọng, tinh tường và vững vàng, người nói linh hoạt xử lý mượt mà cả dữ liệu phức tạp, hỏi đáp khó và đồng thuận.',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội đồng đánh giá Checkpoint 26 — Nhập vai tổng hợp chuẩn C1!',
        en: 'Day 7: Checkpoint 26 Role-Play — C1 Executive Review Panel!',
      },
      speedDrill: [
        {
          id: 'w296-sd1',
          promptEn: 'The board wants one succinct takeaway from a noisy report where one huge deal inflated the monthly average.',
          promptVi: 'Hội đồng muốn một kết luận cô đọng từ báo cáo nhiều nhiễu nơi một hợp đồng lớn làm phồng số trung bình tháng.',
          sampleAnswerEn: 'Once we strip out that single anomaly skewing the mean, the bottom line is steady organic retention.',
          sampleAnswerVi: 'Khi loại bỏ ngoại lệ đơn lẻ làm lệch số trung bình, mấu chốt là tỷ lệ giữ chân tự nhiên vẫn ổn định.',
          targetSeconds: 8,
        },
        {
          id: 'w296-sd2',
          promptEn: 'A panelist asks: "Why choose budget discipline over customer care?" and demands an unverified forecast.',
          promptVi: 'Một thành viên hỏi: "Sao lại chọn kỷ luật ngân sách thay vì chăm sóc khách hàng?" và đòi con số dự báo chưa kiểm chứng.',
          sampleAnswerEn: 'That is a false dichotomy; I will not speculate on exact figures, yet I will follow up with audited projections by four.',
          sampleAnswerVi: 'Đó là thế chọn một giả tạo; tôi không suy đoán con số chính xác, nhưng sẽ gửi dự báo đã kiểm toán trước bốn giờ.',
          targetSeconds: 8,
        },
        {
          id: 'w296-sd3',
          promptEn: 'Two VPs are deadlocked between shipping everything now or delaying a quarter. Intervene in one sentence.',
          promptVi: 'Hai Phó Chủ tịch bế tắc giữa tung hết ngay bây giờ hoặc hoãn một quý. Hãy can thiệp trong một câu.',
          sampleAnswerEn: 'Since you converge on quality, let us break this impasse with a hybrid two-week pilot contingent on QA sign-off.',
          sampleAnswerVi: 'Vì hai anh chị hội tụ ở mục tiêu chất lượng, hãy phá ngõ cụt bằng thử nghiệm lai ghép hai tuần gắn điều kiện kiểm thử.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint26-c1-review-panel-roleplay',
      title: {
        vi: 'Checkpoint 26 Role-Play: Hội đồng Đánh giá Điều hành C1',
        en: 'Checkpoint 26 Role-Play: C1 Executive Review Panel',
      },
      subtitle: {
        vi: 'culminate, proficiency, command, benchmark',
        en: '6-turn C1 review panel with Executive Chair Victoria',
      },
      goal: {
        vi: 'Hoàn tất trọn vẹn phiên đánh giá 6 lượt Checkpoint 26 cùng Chủ tịch Hội đồng Victoria bằng khả năng làm chủ toàn diện chuẩn C1.',
        en: 'Pass the 6-turn Checkpoint 26 review panel with Chair Victoria demonstrating C1 command.',
      },
      intro: {
        vi: 'Chặng cuối Checkpoint 26! Chủ tịch Hội đồng Victoria sẽ thử thách bạn liên hoàn qua cả bốn trụ cột Tuần 287–295: chắt lọc dữ liệu, đối đáp áp lực, đặt câu hỏi chiến lược và điều phối đồng thuận.',
        en: 'Final challenge of Checkpoint 26! Executive Chair Victoria tests your command across all pillars of Weeks 287–295: data distillation, high-stakes Q&A, strategic inquiry, and consensus building.',
      },
      vocab: [
        {
          en: 'culminate',
          ipa: '/ˈkʌl.mə.neɪt/',
          vi: 'lên tới đỉnh điểm kết quả, kết tinh thành thành tựu',
          example: 'Months of deliberate practice culminate in effortless fluency during live board panels.',
          exampleVi: 'Nhiều tháng luyện tập có chủ đích kết tinh thành sự trôi chảy tự nhiên trong các phiên hội đồng trực tiếp.',
        },
        {
          en: 'proficiency',
          ipa: '/prəˈfɪʃ.ən.si/',
          vi: 'trình độ thành thạo chuyên sâu',
          example: 'True C1 proficiency shines when unexpected questions force you off-script.',
          exampleVi: 'Trình độ thành thạo C1 thực thụ tỏa sáng khi những câu hỏi bất ngờ buộc bạn rời khỏi kịch bản.',
        },
        {
          en: 'command',
          ipa: '/kəˈmænd/',
          vi: 'khả năng làm chủ, điều khiển sắc sảo ngôn ngữ và tình huống',
          example: 'He spoke with quiet command that reassured even the most skeptical investors.',
          exampleVi: 'Anh ấy nói với phong thái làm chủ điềm tĩnh giúp ngay cả những nhà đầu tư hoài nghi nhất cũng yên tâm.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'tiêu chuẩn đối chiếu, cột mốc chuẩn mực',
          example: 'Passing Checkpoint 26 sets a strong benchmark for the remainder of your C1 journey.',
          exampleVi: 'Vượt qua Checkpoint 26 thiết lập một cột mốc chuẩn vững chắc cho chặng đường C1 tiếp theo.',
        },
      ],
      patterns: [
        {
          en: 'Weeks 287–295 [culminate] in this C1 [benchmark]—demonstrating steady [proficiency] and calm [command] across every scenario.',
          vi: 'Tuần 287–295 [kết tinh] tại [cột mốc chuẩn] C1 này—cho thấy sự [thành thạo] vững vàng và khả năng [làm chủ] bình tĩnh ở mọi tình huống.',
        },
      ],
      pronunciation: [
        {
          sound: 'proficiency /prəˈfɪʃ.ən.si/ · culminate /ˈkʌl.mə.neɪt/',
          ipa: '/prəˈfɪʃ.ən.si · ˈkʌl.mə.neɪt/',
          tip: {
            vi: 'Nhấn âm 2 FISH trong "proficiency" và âm 1 KUL trong "culminate".',
            en: 'Stress FISH in "proficiency" and KUL in "culminate".',
          },
          example: 'culminate · proficiency · command · benchmark',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chair Victoria', text: 'Welcome to your Checkpoint 26 panel—let us start by distilling our Q3 turnaround story in one sentence.' },
        { speaker: 'B', speakerLabel: 'C1 Candidate', text: 'Once we strip out August anomalies, the bottom line is that retention stabilized on an upward trajectory.' },
        { speaker: 'A', speakerLabel: 'Chair Victoria', text: 'Fair, though why did your team sacrifice speed for compliance checks in September?' },
        { speaker: 'B', speakerLabel: 'C1 Candidate', text: 'That sets up a false dichotomy—automated checks bolstered both audit safety and release confidence.' },
        { speaker: 'A', speakerLabel: 'Chair Victoria', text: 'Impressive poise. Now our VPs are deadlocked on Q4 scope—what strategic question unlocks alignment?' },
        { speaker: 'B', speakerLabel: 'C1 Candidate', text: 'I would ask what we are willing to deprioritize, steelman each side, and ratify a hybrid pilot with clear buy-in.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt thi vấn đáp Checkpoint 26 cùng Victoria và tự chấm điểm năng lực C1.',
          en: 'Complete the 6-turn Checkpoint 26 panel with Victoria and self-assess your C1 benchmark.',
        },
      ],
      voicePromptEn: 'Weeks 287 through 295 culminate in this Checkpoint 26 benchmark, showing calm command and C1 proficiency under pressure.',
      voicePromptVi: 'Tuần 287 đến 295 kết tinh tại cột mốc Checkpoint 26 này, thể hiện bản lĩnh làm chủ điềm tĩnh và độ thành thạo C1 dưới áp lực.',
      nextDayTeaser: {
        vi: 'Chúc mừng hoàn thành Checkpoint 26! Hẹn gặp bạn ở Tuần 297 chặng C1 nâng cao!',
        en: 'Congratulations on clearing Checkpoint 26! See you in Week 297!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên vấn đáp tổng kết Checkpoint 26 (Tuần 287–295) cùng Chủ tịch Hội đồng Victoria.',
          en: 'Checkpoint 26 executive review panel assessing C1 skills from Weeks 287–295 with Chair Victoria.',
        },
        partnerName: 'Victoria (Executive Chair)',
        learnerRole: 'C1 Executive Candidate (Ứng viên C1 Điều hành)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to Checkpoint 26. Suppose the board hands you a forty-page regional audit—how do you open your briefing?',
            vi: 'Chào mừng tới Checkpoint 26. Giả sử Hội đồng đưa bạn bản kiểm toán khu vực 40 trang—bạn mở đầu phần báo cáo thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I lead with the bottom line upfront, distill seasonal noise from real trajectory, and state any sample caveat transparently so our recommendation still warrants action.',
            vi: 'Tôi đưa kết luận cốt lõi lên đầu, chắt lọc nhiễu mùa vụ khỏi quỹ đạo thật, và nêu minh bạch mọi giới hạn mẫu để đề xuất vẫn đủ sức thuyết phục hành động.',
            hint: {
              vi: 'Kết hợp "bottom line", "distill", "trajectory", "caveat" và "warrant".',
              en: 'Combine "bottom line", "distill", "trajectory", "caveat", and "warrant".',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong framing. Next: a skeptical director accuses your plan of risking client trust for short-term margin, and demands unverified Q4 numbers.',
            vi: 'Đặt khung rất chắc. Tiếp theo: một giám đốc hoài nghi cáo buộc kế hoạch của bạn đánh đổi niềm tin khách hàng lấy lợi nhuận ngắn hạn, và đòi số Quý 4 chưa kiểm chứng.',
          },
          {
            speaker: 'learner',
            en: 'I stay unflustered, reframe that false dichotomy around sustainable service, refuse to speculate on unverified figures, and commit to an exact follow-up time.',
            vi: 'Tôi giữ bình tĩnh, tái định khung thế chọn một giả tạo đó xoay quanh dịch vụ bền vững, từ chối suy đoán số chưa kiểm chứng và chốt giờ phản hồi chính xác.',
            hint: {
              vi: 'Dùng "unflustered", "false dichotomy", "speculate" và "follow-up".',
              en: 'Use "unflustered", "false dichotomy", "not speculate", and "follow-up".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good poise. Finally, Product and Sales hit an impasse during your roadmap offsite. How do you move them from conflict to commitment?',
            vi: 'Phong thái rất điềm tĩnh. Cuối cùng, Sản phẩm và Kinh doanh bế tắc trong buổi họp lộ trình. Bạn đưa họ từ xung đột sang cam kết thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I steelman each side’s core concern, ask what opportunity cost we can deprioritize, propose a contingent hybrid middle ground, and ratify clear accountability so both teams disagree and commit.',
            vi: 'Tôi tóm tắt phiên bản mạnh nhất cho mối lo của từng bên, hỏi xem có thể tạm gác chi phí cơ hội nào, đề xuất khoảng dung hòa lai ghép có điều kiện và xác nhận trách nhiệm rõ ràng để cùng cam kết thực thi.',
            hint: {
              vi: 'Gom trọn "steelman", "deprioritize", "contingent middle ground", "ratify", "disagree and commit".',
              en: 'Integrate "steelman", "deprioritize", "contingent middle ground", "ratify", and "disagree and commit".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w296-c1',
          label: { vi: 'Chắt lọc dữ liệu & Lập luận C1', en: 'Data distillation & analytical rigor' },
          description: { vi: 'Áp dụng thuần thục BLUF, tách nhiễu và nêu caveat thuyết phục.', en: 'Applied BLUF framing, noise separation, and caveats smoothly.' },
          maxPoints: 5,
        },
        {
          id: 'w296-c2',
          label: { vi: 'Bản lĩnh Q&A & Câu hỏi chiến lược', en: 'High-stakes Q&A & strategic inquiry' },
          description: { vi: 'Tái định khung khéo léo, minh bạch khi thiếu số và hỏi trúng gốc rễ.', en: 'Reframed traps calmly, owned unknowns, and probed root assumptions.' },
          maxPoints: 5,
        },
        {
          id: 'w296-c3',
          label: { vi: 'Điều phối đồng thuận & Phong thái C1', en: 'Consensus mediation & C1 command' },
          description: { vi: 'Dẫn dắt đạt phương án dung hòa kèm trách nhiệm rõ ràng và phát âm chuẩn.', en: 'Mediated buy-in with ratified accountability and poised delivery.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_292_TO_296: LessonDay[] = [
  ...WEEK_292,
  ...WEEK_293,
  ...WEEK_294,
  ...WEEK_295,
  ...WEEK_296,
];
