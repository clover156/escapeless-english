import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_297 = buildWeekLessons({
  weekNumber: 297,
  level: 'Level B2→C1',
  weekTitleVi: 'Đàm phán hợp đồng & Điều khoản thương mại',
  weekTitleEn: 'Commercial Contract & Terms Negotiation',
  days: [
    {
      dayNumber: 1,
      slug: 'framing-commercial-terms-leverage',
      title: {
        vi: 'Định khung điều khoản & Vị thế đàm phán thương mại',
        en: 'Framing Terms & Commercial Leverage',
      },
      subtitle: {
        vi: 'leverage, non-negotiable, concession, redline',
        en: 'Establish priorities and protect core deal margins early',
      },
      goal: {
        vi: 'Phân biệt rạch ròi điều khoản cốt lõi (non-negotiable) và điểm có thể nhượng bộ có điều kiện để giữ thế chủ động.',
        en: 'Distinguish non-negotiable guardrails from flexible concessions while preserving commercial leverage.',
      },
      intro: {
        vi: 'Ở trình độ C1, đàm phán hợp đồng không phải là tranh cãi giá cả mà là nghệ thuật định khung (framing) giá trị, ranh giới pháp lý và nhượng bộ có tính toán. Tuần 297 rèn cho bạn ngôn ngữ thương lượng chuẩn doanh nghiệp toàn cầu.',
        en: 'At C1 level, commercial negotiation is not about haggling—it is about framing value, legal boundaries, and calibrated trade-offs. Week 297 equips you with crisp enterprise negotiation language.',
      },
      vocab: [
        {
          en: 'leverage',
          ipa: '/ˈlev.ər.ɪdʒ/',
          vi: 'vị thế, đòn bẩy thương lượng',
          example: 'Multi-year commitment gives the buyer significant pricing leverage.',
          exampleVi: 'Cam kết hợp đồng nhiều năm mang lại cho bên mua đòn bẩy đáng kể về giá.',
        },
        {
          en: 'non-negotiable',
          ipa: '/ˌnɑːn.nɪˈɡoʊ.ʃə.bəl/',
          vi: 'không thể thương lượng, điều khoản bất di bất dịch',
          example: 'Data residency in the EU is non-negotiable for our compliance team.',
          exampleVi: 'Việc lưu trữ dữ liệu tại EU là điều khoản không thể thương lượng đối với đội tuân thủ của chúng tôi.',
        },
        {
          en: 'concession',
          ipa: '/kənˈseʃ.ən/',
          vi: 'sự nhượng bộ (trong đàm phán)',
          example: 'We never offer a pricing concession without securing volume in return.',
          exampleVi: 'Chúng tôi không bao giờ nhượng bộ về giá nếu không nhận lại cam kết sản lượng tương xứng.',
        },
        {
          en: 'redline',
          ipa: '/ˈred.laɪn/',
          vi: 'chỉnh sửa trực tiếp vào dự thảo hợp đồng (danh/động từ)',
          example: 'Our legal counsel sent back a clean redline of Section 8 this morning.',
          exampleVi: 'Cố vấn pháp lý của chúng tôi đã gửi lại bản chỉnh sửa sạch sẽ cho Điều 8 vào sáng nay.',
        },
      ],
      patterns: [
        {
          en: 'While [pricing] leaves some room for [concession], our [data-security] clause remains [non-negotiable].',
          vi: 'Trong khi [mức giá] vẫn còn dư địa để [nhượng bộ], điều khoản [bảo mật dữ liệu] của chúng tôi vẫn là [bất di bất dịch].',
          note: {
            vi: 'Dùng "While A..., B remains..." để tỏ ra hợp tác nhưng giữ vững ranh giới.',
            en: 'Use "While A..., B remains..." to signal flexibility on one front while holding firm on another.',
          },
        },
        {
          en: 'Before we review the [redline], let us align on which commercial terms carry the highest [leverage].',
          vi: 'Trước khi xem bản [chỉnh sửa hợp đồng], hãy thống nhất những điều khoản thương mại nào mang lại [đòn bẩy] cao nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'negotiable /nɪˈɡoʊ.ʃə.bəl/ · concession /kənˈseʃ.ən/',
          ipa: '/nɪˈɡoʊ.ʃə.bəl · kənˈseʃ.ən/',
          tip: {
            vi: 'Đọc âm /ʃ/ rõ và nhẹ ở âm tiết thứ 2 của "concession" (kən-SE-shən) và âm tiết thứ 3 của "negotiable".',
            en: 'Articulate a crisp /ʃ/ in "concession" (kən-SE-shən) and "negotiable" (ni-GO-shə-bəl).',
          },
          example: 'leverage · non-negotiable · concession · redline',
        },
      ],
      audioLines: [
        'Strong negotiators separate non-negotiable compliance terms from areas open to concession.',
        'Before sending a redline, clarify what truly drives commercial leverage for both sides.',
        'Offering a concession too early weakens your position without earning goodwill.',
        'Frame every boundary around shared risk management rather than rigid refusal.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành phân biệt một điều khoản bạn có thể nhượng bộ với một ranh giới cố định.',
          en: 'Listen to the 4 lines and state one flexible term versus one non-negotiable boundary.',
        },
        {
          vi: 'Thu âm câu mẫu với ngữ điệu bình tĩnh, chắc chắn ở cụm "remains non-negotiable".',
          en: 'Record the voice prompt with calm authority on "remains non-negotiable."',
        },
      ],
      voicePromptEn: 'While our payment schedule leaves room for a minor concession, intellectual property ownership remains non-negotiable.',
      voicePromptVi: 'Trong khi lịch thanh toán vẫn còn dư địa nhượng bộ nhỏ, quyền sở hữu trí tuệ là điều khoản không thể thương lượng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe đàm phán điều khoản Giới hạn trách nhiệm & Bồi thường rủi ro!',
        en: 'Day 2: Listening to a negotiation on Liability Caps & Indemnification!',
      },
    },
    {
      dayNumber: 2,
      slug: 'liability-caps-indemnification',
      title: {
        vi: 'Giới hạn trách nhiệm & Điều khoản bồi thường rủi ro',
        en: 'Liability Caps & Indemnification Clauses',
      },
      subtitle: {
        vi: 'indemnify, liability cap, consequential damages, carve-out',
        en: 'Discuss legal exposure calmly without derailing commercial momentum',
      },
      goal: {
        vi: 'Nghe hiểu và diễn đạt mạch lạc về mức trần trách nhiệm (liability cap), ngoại lệ (carve-out) và bồi thường thiệt hại.',
        en: 'Understand and articulate liability caps, carve-outs, and indemnification limits in commercial calls.',
      },
      intro: {
        vi: 'Phần gây tắc nghẽn lâu nhất khi chốt hợp đồng B2B thường nằm ở điều khoản bồi thường (indemnification) và mức trần trách nhiệm (liability cap). Hôm nay bạn luyện nghe đối thoại pháp lý–thương mại thực chiến.',
        en: 'The biggest bottleneck in B2B deal closing is almost always indemnification and liability caps. Today you train your ear on realistic legal-commercial dialogue.',
      },
      vocab: [
        {
          en: 'indemnify',
          ipa: '/ɪnˈdem.nɪ.faɪ/',
          vi: 'bồi thường, gánh chịu tổn thất pháp lý thay cho bên kia',
          example: 'The vendor agreed to indemnify the client against third-party IP claims.',
          exampleVi: 'Nhà cung cấp đồng ý bồi thường cho khách hàng trước các khiếu nại sở hữu trí tuệ từ bên thứ ba.',
        },
        {
          en: 'liability cap',
          ipa: '/ˌlaɪ.əˈbɪl.ə.t̬i kæp/',
          vi: 'mức trần giới hạn trách nhiệm bồi thường',
          example: 'Standard practice sets the liability cap at twelve months of fees paid.',
          exampleVi: 'Thông lệ chuẩn đặt mức trần trách nhiệm ở mức 12 tháng phí đã thanh toán.',
        },
        {
          en: 'consequential damages',
          ipa: '/ˌkɑːn.sɪˈkwen.ʃəl ˈdæm.ɪ.dʒɪz/',
          vi: 'thiệt hại gián tiếp / hệ lụy phát sinh',
          example: 'Both parties routinely waive consequential damages such as lost profits.',
          exampleVi: 'Cả hai bên thường miễn trừ trách nhiệm đối với thiệt hại gián tiếp như lợi nhuận bị mất.',
        },
        {
          en: 'carve-out',
          ipa: '/ˈkɑːrv.aʊt/',
          vi: 'điều khoản ngoại lệ tách riêng khỏi quy định chung',
          example: 'Data breaches require a higher carve-out above the general liability cap.',
          exampleVi: 'Sự cố rò rỉ dữ liệu đòi hỏi một ngoại lệ mức trần cao hơn giới hạn trách nhiệm chung.',
        },
      ],
      patterns: [
        {
          en: 'We can agree to a [12-month liability cap], provided there is a clear [carve-out] for [gross negligence].',
          vi: 'Chúng tôi có thể đồng ý [mức trần trách nhiệm 12 tháng], với điều kiện có [ngoại lệ] rõ ràng cho [sự cẩu thả nghiêm trọng].',
        },
      ],
      pronunciation: [
        {
          sound: 'indemnify /ɪnˈdem.nɪ.faɪ/ · consequential /ˌkɑːn.sɪˈkwen.ʃəl/',
          ipa: '/ɪnˈdem.nɪ.faɪ · ˌkɑːn.sɪˈkwen.ʃəl/',
          tip: {
            vi: 'Nhấn âm DEM trong "indemnify" và WEN trong "consequential".',
            en: 'Stress DEM in "indemnify" and WEN in "consequential."',
          },
          example: 'indemnify · liability cap · consequential · carve-out',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Counsel',
          text: 'Our standard contract sets the liability cap at twelve months of subscription fees.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Buyer',
          text: 'Understood, though our board requires a carve-out for confidentiality breaches and IP claims.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Counsel',
          text: 'We can indemnify you for third-party IP claims up to two times annual contract value.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Buyer',
          text: 'That super-cap works for us, as long as consequential damages remain mutually waived.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe đối thoại giữa cố vấn pháp lý và bên mua, sau đó hoàn thành 3 câu hỏi kiểm tra hiểu sâu.',
          en: 'Listen to the legal-commercial dialogue and complete the 3-question comprehension check.',
        },
      ],
      voicePromptEn: 'We can accept a twelve-month liability cap, provided there is a dedicated carve-out to indemnify IP claims.',
      voicePromptVi: 'Chúng tôi có thể chấp nhận mức trần trách nhiệm 12 tháng, miễn là có ngoại lệ riêng để bồi thường các khiếu nại sở hữu trí tuệ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Cam kết SLA và điều khoản xử lý vi phạm hợp đồng!',
        en: 'Day 3: SLA benchmarks and breach-remedy clauses!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn đàm phán pháp lý và chọn đáp án chính xác nhất.',
          en: 'Listen to the contract clause discussion and choose the best answer.',
        },
        items: [
          {
            id: 'w297d2-q1',
            audioText: 'Our standard contract sets the liability cap at twelve months of subscription fees.',
            question: {
              vi: 'Mức trần trách nhiệm tiêu chuẩn ban đầu của nhà cung cấp là bao nhiêu?',
              en: 'What is the vendor’s standard general liability cap?',
            },
            options: [
              'Six months of implementation fees',
              'Twelve months of subscription fees',
              'Unlimited liability for all claims',
              'Twenty-four months of projected revenue',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cố vấn nêu rõ mức trần tiêu chuẩn là 12 tháng phí thuê bao (subscription fees).',
              en: 'The counsel states the standard liability cap equals twelve months of subscription fees.',
            },
          },
          {
            id: 'w297d2-q2',
            audioText: 'Understood, though our board requires a carve-out for confidentiality breaches and IP claims.',
            question: {
              vi: 'Hội đồng của bên mua yêu cầu ngoại lệ (carve-out) cho những rủi ro nào?',
              en: 'Which risks does the buyer’s board want included in a carve-out?',
            },
            options: [
              'Late invoice payments and tax audits',
              'Minor UI bugs and scheduled maintenance',
              'Confidentiality breaches and IP claims',
              'Hardware shipping delays only',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Bên mua yêu cầu carve-out cho vi phạm bảo mật (confidentiality breaches) và khiếu nại sở hữu trí tuệ (IP claims).',
              en: 'The buyer explicitly requests a carve-out for confidentiality breaches and IP claims.',
            },
          },
          {
            id: 'w297d2-q3',
            audioText: 'We can indemnify you for third-party IP claims up to two times annual contract value.',
            question: {
              vi: 'Mức trần riêng (super-cap) cho khiếu nại IP được đề xuất là bao nhiêu?',
              en: 'What super-cap does the counsel propose for third-party IP indemnification?',
            },
            options: [
              'Two times annual contract value',
              'Fifty percent of the first-year fee',
              'Five times monthly recurring revenue',
              'Zero indemnification coverage',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhà cung cấp đề xuất bồi thường khiếu nại IP tối đa gấp 2 lần giá trị hợp đồng hằng năm.',
              en: 'The counsel offers indemnification for third-party IP claims capped at 2x annual contract value.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sla-benchmarks-termination-clauses',
      title: {
        vi: 'Cam kết SLA & Điều khoản chấm dứt hợp đồng',
        en: 'SLA Benchmarks & Termination Triggers',
      },
      subtitle: {
        vi: 'service-level agreement, remedy, breach of contract, cure period',
        en: 'Define uptime guarantees, service credits, and fair exit ramps',
      },
      goal: {
        vi: 'Thảo luận rõ ràng về chỉ số cam kết chất lượng dịch vụ (SLA), thời hạn khắc phục vi phạm và quyền chấm dứt hợp đồng.',
        en: 'Negotiate SLA commitments, cure periods, and termination remedies with precision.',
      },
      intro: {
        vi: 'Hợp đồng tốt không chỉ nói lúc hợp tác êm đẹp mà còn định rõ quy trình xử lý khi dịch vụ dưới chuẩn: có bao nhiêu ngày khắc phục (cure period) và biện pháp bù đắp (remedy) là gì.',
        en: 'A strong commercial agreement defines clear remedies when service slips: how long the cure period lasts and when a material breach triggers termination.',
      },
      vocab: [
        {
          en: 'service-level agreement',
          ipa: '/ˈsɜːr.vɪs ˌlev.əl əˈɡriː.mənt/',
          vi: 'thỏa thuận cam kết mức độ dịch vụ (SLA)',
          example: 'Our service-level agreement guarantees 99.95% monthly uptime.',
          exampleVi: 'Thỏa thuận mức độ dịch vụ của chúng tôi cam kết thời gian hoạt động 99,95% mỗi tháng.',
        },
        {
          en: 'remedy',
          ipa: '/ˈrem.ə.di/',
          vi: 'biện pháp khắc phục, bù đắp theo hợp đồng',
          example: 'Service credits serve as the sole remedy for brief SLA shortfalls.',
          exampleVi: 'Khoản tín dụng dịch vụ đóng vai trò là biện pháp bù đắp duy nhất cho sự sụt giảm SLA ngắn hạn.',
        },
        {
          en: 'breach of contract',
          ipa: '/briːtʃ əv ˈkɑːn.trækt/',
          vi: 'hành vi vi phạm hợp đồng',
          example: 'Repeated failure to meet uptime targets may constitute a material breach of contract.',
          exampleVi: 'Việc liên tục không đạt chỉ tiêu vận hành có thể cấu thành vi phạm hợp đồng nghiêm trọng.',
        },
        {
          en: 'cure period',
          ipa: '/kjʊr ˈpɪr.i.əd/',
          vi: 'thời hạn ân hạn để khắc phục vi phạm',
          example: 'Either side has a thirty-day cure period after receiving written notice.',
          exampleVi: 'Mỗi bên có thời hạn 30 ngày để khắc phục sau khi nhận được thông báo bằng văn bản.',
        },
      ],
      patterns: [
        {
          en: 'If an SLA shortfall persists beyond the [thirty-day cure period], the client may invoke [termination] as a final [remedy].',
          vi: 'Nếu việc hụt SLA kéo dài quá [thời hạn khắc phục 30 ngày], khách hàng có thể kích hoạt quyền [chấm dứt hợp đồng] như [biện pháp khắc phục] cuối cùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'remedy /ˈrem.ə.di/ · breach /briːtʃ/',
          ipa: '/ˈrem.ə.di · briːtʃ/',
          tip: {
            vi: 'Nhấn âm đầu REM trong "remedy" và kéo dài nguyên âm /iː/ trong "breach".',
            en: 'Stress REM in "remedy" (not re-ME-dy) and hold the long /iː/ in "breach."',
          },
          example: 'service-level agreement · remedy · breach · cure period',
        },
      ],
      audioLines: [
        'Every enterprise service-level agreement needs measurable uptime targets and clear escalation paths.',
        'Service credits are a fair remedy for isolated incidents, provided chronic failures allow exit.',
        'Including a thirty-day cure period protects both sides from sudden breach-of-contract claims.',
        'Once both teams define objective triggers, termination clauses stop feeling adversarial.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng lời của bạn vai trò của "cure period" trong hợp đồng B2B.',
          en: 'Listen and explain in your own words why a cure period protects both parties.',
        },
      ],
      voicePromptEn: 'Service credits are our primary remedy, yet an uncured breach of contract after thirty days allows termination.',
      voicePromptVi: 'Tín dụng dịch vụ là biện pháp bù đắp chính, nhưng vi phạm hợp đồng không được khắc phục sau 30 ngày sẽ cho phép chấm dứt hợp đồng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đưa ra đề xuất đối ứng (Counteroffer) & Đánh đổi có điều kiện!',
        en: 'Day 4: Crafting counteroffers and conditional trade-offs!',
      },
    },
    {
      dayNumber: 4,
      slug: 'counteroffers-conditional-trade-offs',
      title: {
        vi: 'Đề xuất đối ứng & Nghệ thuật đánh đổi có điều kiện',
        en: 'Counteroffers & Conditional Trade-offs',
      },
      subtitle: {
        vi: 'reciprocity, contingent upon, counterproposal, deadlock',
        en: 'Trade value constructively instead of giving unilateral discounts',
      },
      goal: {
        vi: 'Sử dụng cấu trúc điều kiện ("contingent upon", "on the condition that") để biến yêu cầu giảm giá thành sự trao đổi đôi bên cùng có lợi.',
        en: 'Use conditional framing to convert unilateral demands into balanced counterproposals.',
      },
      intro: {
        vi: 'Khi đối tác đòi giảm 15% giá, câu trả lời C1 không phải "Không được" hay "Đồng ý ngay", mà là gắn nhượng bộ với điều kiện đối ứng (reciprocity) như kỳ hạn thanh toán sớm hoặc hợp đồng 24 tháng.',
        en: 'When a counterpart asks for a 15% discount, C1 negotiators neither cave nor flatly refuse—they tie concessions to reciprocity such as upfront billing or a multi-year term.',
      },
      vocab: [
        {
          en: 'reciprocity',
          ipa: '/ˌres.əˈprɑː.sə.t̬i/',
          vi: 'nguyên tắc có đi có lại, tương hỗ',
          example: 'Healthy deal-making relies on reciprocity rather than one-sided concessions.',
          exampleVi: 'Việc chốt thương vụ lành mạnh dựa trên nguyên tắc có đi có lại thay vì nhượng bộ một chiều.',
        },
        {
          en: 'contingent upon',
          ipa: '/kənˈtɪn.dʒənt əˈpɑːn/',
          vi: 'phụ thuộc vào, với điều kiện là',
          example: 'The discounted rate is contingent upon annual upfront invoicing.',
          exampleVi: 'Mức giá ưu đãi này phụ thuộc vào điều kiện xuất hóa đơn thanh toán trước cả năm.',
        },
        {
          en: 'counterproposal',
          ipa: '/ˈkaʊn.t̬ɚ.prəˌpoʊ.zəl/',
          vi: 'đề xuất đối ứng, phương án phản hồi',
          example: 'Rather than rejecting their draft, we presented a structured counterproposal.',
          exampleVi: 'Thay vì bác bỏ bản nháp của họ, chúng tôi đưa ra một đề xuất đối ứng có cấu trúc.',
        },
        {
          en: 'deadlock',
          ipa: '/ˈded.lɑːk/',
          vi: 'tình trạng bế tắc hoàn toàn',
          example: 'Bundling implementation support broke the pricing deadlock within ten minutes.',
          exampleVi: 'Việc gộp gói hỗ trợ triển khai đã phá vỡ thế bế tắc về giá chỉ trong mười phút.',
        },
      ],
      patterns: [
        {
          en: 'We are open to that [counterproposal], [contingent upon] [annual upfront payment] and a [two-year commitment].',
          vi: 'Chúng tôi sẵn sàng cân nhắc [đề xuất đối ứng] đó, [với điều kiện] [thanh toán trước theo năm] và [cam kết 2 năm].',
        },
        {
          en: 'In the spirit of [reciprocity], if we accommodate [net-45 terms], could you move forward on [Q3 signature]?',
          vi: 'Trên tinh thần [có đi có lại], nếu chúng tôi đáp ứng [thanh toán 45 ngày], phía bạn có thể đẩy nhanh [ký kết trong Q3] chứ?',
        },
      ],
      pronunciation: [
        {
          sound: 'reciprocity /ˌres.əˈprɑː.sə.t̬i/ · contingent /kənˈtɪn.dʒənt/',
          ipa: '/ˌres.əˈprɑː.sə.t̬i · kənˈtɪn.dʒənt/',
          tip: {
            vi: 'Nhấn âm PRA trong "reciprocity" và TIN trong "contingent".',
            en: 'Stress PRA in "reciprocity" and TIN in "contingent."',
          },
          example: 'reciprocity · contingent upon · counterproposal · deadlock',
        },
      ],
      audioLines: [
        'Never issue a flat discount; make every price adjustment contingent upon measurable value in return.',
        'Reciprocity keeps both commercial teams invested in finding creative middle ground.',
        'A thoughtful counterproposal reframes an either-or deadlock into a multi-variable package.',
        'Trading payment timing for unit pricing often unlocks agreement without eroding margin.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tạo 1 câu đề xuất đối ứng dùng "contingent upon" để đổi lấy hợp đồng 2 năm.',
          en: 'Listen and craft one conditional counteroffer using "contingent upon" for a two-year term.',
        },
      ],
      voicePromptEn: 'In the spirit of reciprocity, this counterproposal is contingent upon signing a twenty-four-month agreement by Friday.',
      voicePromptVi: 'Trên tinh thần có đi có lại, đề xuất đối ứng này phụ thuộc vào việc ký hợp đồng 24 tháng trước thứ Sáu.',
      nextDayTeaser: {
        vi: 'Ngày 5: Phá vỡ bế tắc & Chốt tóm tắt điều khoản thống nhất!',
        en: 'Day 5: Breaking impasses and recapping agreed terms!',
      },
    },
    {
      dayNumber: 5,
      slug: 'bridging-impasses-executive-summary',
      title: {
        vi: 'Phá vỡ bế tắc & Tóm tắt điều khoản thống nhất',
        en: 'Breaking Impasses & Summarizing Agreed Terms',
      },
      subtitle: {
        vi: 'impasse, compromise, binding, memorandum of understanding',
        en: 'De-escalate stalled talks and lock clarity in writing',
      },
      goal: {
        vi: 'Tạm gác điểm tắc để giữ đà thương lượng và tóm tắt súc tích các điều khoản đã chốt trước khi lập văn bản chính thức.',
        en: 'Bridge impasses constructively and recap agreed terms before formal contract execution.',
      },
      intro: {
        vi: 'Khi cuộc họp chạm ngõ bế tắc (impasse), người dẫn dắt C1 biết cách "park" (tạm gác) vấn đề hẹp để chốt phần lớn đã đồng thuận, rồi gửi bản tóm tắt rõ ràng phân biệt cam kết ràng buộc (binding) và ý định hợp tác.',
        en: 'When talks hit an impasse, C1 leaders park isolated sticking points to bank areas of agreement, then recap clearly what is binding versus exploratory.',
      },
      vocab: [
        {
          en: 'impasse',
          ipa: '/ˈɪm.pæs/',
          vi: 'ngõ cụt, thế bế tắc trong đàm phán',
          example: 'When the two legal teams reached an impasse, the executives stepped in to reframe priorities.',
          exampleVi: 'Khi hai đội pháp lý rơi vào bế tắc, ban điều hành đã vào cuộc để định khung lại ưu tiên.',
        },
        {
          en: 'compromise',
          ipa: '/ˈkɑːm.prə.maɪz/',
          vi: 'thỏa hiệp, phương án dung hòa',
          example: 'A phased rollout offered a practical compromise for both engineering and procurement.',
          exampleVi: 'Kế hoạch triển khai theo giai đoạn là phương án dung hòa thực tế cho cả kỹ thuật và mua sắm.',
        },
        {
          en: 'binding',
          ipa: '/ˈbaɪn.dɪŋ/',
          vi: 'có tính ràng buộc pháp lý',
          example: 'Only the executed master agreement is legally binding on either corporation.',
          exampleVi: 'Chỉ hợp đồng khung đã ký kết mới có giá trị ràng buộc pháp lý đối với hai doanh nghiệp.',
        },
        {
          en: 'memorandum of understanding',
          ipa: '/ˌmem.əˈræn.dəm əv ˌʌn.dɚˈstæn.dɪŋ/',
          vi: 'biên bản ghi nhớ hợp tác (MOU)',
          example: 'We signed a non-binding memorandum of understanding to outline pilot milestones.',
          exampleVi: 'Chúng tôi đã ký biên bản ghi nhớ không ràng buộc để phác thảo các mốc thử nghiệm.',
        },
      ],
      patterns: [
        {
          en: 'To move past this [impasse], let us park [exclusivity] and confirm a [compromise] on the [pilot scope].',
          vi: 'Để vượt qua [thế bế tắc] này, hãy tạm gác [quyền độc quyền] và chốt [phương án dung hòa] cho [phạm vi thử nghiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'impasse /ˈɪm.pæs/ · compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈɪm.pæs · ˈkɑːm.prə.maɪz/',
          tip: {
            vi: 'Nhấn âm đầu KOM trong "compromise" và đọc âm cuối /z/, không đọc /s/.',
            en: 'Stress KOM in "compromise" and end with a voiced /z/ sound.',
          },
          example: 'impasse · compromise · binding · memorandum',
        },
      ],
      audioLines: [
        'When a single clause creates an impasse, step back and review the broader commercial goal.',
        'Finding a smart compromise often means splitting risk across pilot and expansion phases.',
        'Always state clearly which points belong in a non-binding memorandum of understanding.',
        'Closing with a concise verbal recap prevents costly surprises in the final binding draft.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bản tóm tắt 4 câu chốt các điều khoản đã thống nhất.',
          en: 'Listen and record a 4-sentence executive recap of agreed terms.',
        },
      ],
      voicePromptEn: 'To break the impasse, we propose a phased compromise captured in a memorandum of understanding before signing binding terms.',
      voicePromptVi: 'Để phá vỡ thế bế tắc, chúng tôi đề xuất phương án dung hòa theo giai đoạn trong biên bản ghi nhớ trước khi ký điều khoản ràng buộc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ thương lượng hợp đồng!',
        en: 'Day 6: 8-second Speed Drill on commercial contract terms!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week297-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Đàm phán hợp đồng & Điều khoản',
        en: 'Speed Drill: Contract & Terms Negotiation',
      },
      subtitle: {
        vi: 'stipulate, waive, amendment, mutual',
        en: 'Respond sharply to pricing, liability, and SLA pushback in 8 seconds',
      },
      goal: {
        vi: 'Bật ra phản hồi thương lượng lịch thiệp, chắc chắn và có điều kiện đối ứng trong vòng 8 giây.',
        en: 'Deliver composed, conditional negotiation responses within 8 seconds under pressure.',
      },
      intro: {
        vi: 'Bước vào bài Speed Drill Tuần 297! Bạn có 8 giây cho mỗi tình huống phản biện từ đối tác để giữ nguyên lợi thế thương mại và sự chuyên nghiệp.',
        en: 'Time for Week 297 Speed Drill! You have 8 seconds per scenario to hold your commercial guardrails with executive poise.',
      },
      vocab: [
        {
          en: 'stipulate',
          ipa: '/ˈstɪp.jə.leɪt/',
          vi: 'quy định rõ ràng trong hợp đồng',
          example: 'Section 4 stipulates that renewal notices must arrive sixty days prior.',
          exampleVi: 'Điều 4 quy định rõ thông báo gia hạn phải được gửi trước sáu mươi ngày.',
        },
        {
          en: 'waive',
          ipa: '/weɪv/',
          vi: 'miễn trừ, từ bỏ quyền hoặc khoản phí nào đó',
          example: 'We can waive onboarding fees if you commit before quarter-end.',
          exampleVi: 'Chúng tôi có thể miễn phí triển khai ban đầu nếu bạn ký cam kết trước cuối quý.',
        },
        {
          en: 'amendment',
          ipa: '/əˈmend.mənt/',
          vi: 'phụ lục sửa đổi, bổ sung hợp đồng',
          example: 'Any change in licensing volume requires a signed written amendment.',
          exampleVi: 'Mọi thay đổi về số lượng giấy phép đều cần một phụ lục sửa đổi có chữ ký.',
        },
        {
          en: 'mutual',
          ipa: '/ˈmjuː.tʃu.əl/',
          vi: 'song phương, áp dụng cho cả hai phía',
          example: 'Both legal teams insisted on a mutual confidentiality obligation.',
          exampleVi: 'Cả hai đội pháp lý đều yêu cầu nghĩa vụ bảo mật song phương.',
        },
      ],
      patterns: [
        {
          en: 'We can [waive] that fee via a brief [amendment], provided the obligation remains [mutual].',
          vi: 'Chúng tôi có thể [miễn] khoản phí đó qua một [phụ lục sửa đổi] ngắn, miễn là nghĩa vụ vẫn mang tính [song phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'stipulate /ˈstɪp.jə.leɪt/ · mutual /ˈmjuː.tʃu.əl/',
          ipa: '/ˈstɪp.jə.leɪt · ˈmjuː.tʃu.əl/',
          tip: {
            vi: 'Đọc âm /tʃu/ rõ trong "mutual" (MYOO-chu-əl) và nhấn âm đầu STIP trong "stipulate".',
            en: 'Articulate /tʃu/ in "mutual" (MYOO-chu-əl) and stress STIP in "stipulate."',
          },
          example: 'stipulate · waive · amendment · mutual',
        },
      ],
      audioLines: [
        'Speed Drill builds executive poise when procurement pushes back unexpectedly.',
        'Tie every concession to reciprocity instead of reacting defensively.',
        'Keep sentences crisp: state what works, state the condition, and propose the next step.',
        'Press record and respond within eight seconds without hedging unnecessarily.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây, giữ giọng điệu điềm tĩnh và rõ ràng.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds with steady, authoritative pacing.',
        },
      ],
      voicePromptEn: 'We can waive the setup fee through a short amendment, provided the SLA terms remain mutual and clearly stipulated.',
      voicePromptVi: 'Chúng tôi có thể miễn phí thiết lập qua một phụ lục ngắn, miễn là các điều khoản SLA vẫn song phương và được quy định rõ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán chốt hợp đồng Enterprise SaaS!',
        en: 'Day 7: Role-play closing an Enterprise SaaS contract!',
      },
      speedDrill: [
        {
          id: 'w297-sd1',
          promptEn: 'Procurement demands a 20% discount with no change in scope. Offer a conditional counterproposal.',
          promptVi: 'Bộ phận mua sắm đòi giảm giá 20% nhưng không đổi phạm vi. Hãy đưa đề xuất đối ứng có điều kiện.',
          sampleAnswerEn: 'We cannot cut twenty percent flat, yet we can offer ten percent contingent upon a two-year upfront commitment.',
          sampleAnswerVi: 'Dùng "contingent upon" để đổi giảm giá lấy cam kết 2 năm trả trước.',
          targetSeconds: 8,
        },
        {
          id: 'w297-sd2',
          promptEn: 'The buyer asks for unlimited liability across all contract claims. Hold your guardrail politely.',
          promptVi: 'Bên mua đòi trách nhiệm bồi thường không giới hạn cho mọi khiếu nại. Hãy giữ ranh giới lịch sự.',
          sampleAnswerEn: 'Unlimited liability is non-negotiable for us, though we can add a dedicated carve-out for IP indemnification.',
          sampleAnswerVi: 'Dùng "non-negotiable" và đề xuất "carve-out" thay thế.',
          targetSeconds: 8,
        },
        {
          id: 'w297-sd3',
          promptEn: 'The client wants to waive the 30-day cure period for minor service glitches. Respond constructively.',
          promptVi: 'Khách hàng muốn bỏ thời hạn 30 ngày khắc phục cho lỗi dịch vụ nhỏ. Hãy phản hồi mang tính xây dựng.',
          sampleAnswerEn: 'Keep the thirty-day cure period for termination, while service credits serve as the immediate remedy for minor dips.',
          sampleAnswerVi: 'Phân biệt rõ "cure period" cho chấm dứt hợp đồng và "remedy" cho lỗi nhỏ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week297-roleplay',
      title: {
        vi: 'Nhập vai: Chốt hợp đồng Enterprise SaaS cùng đối tác',
        en: 'Role-Play: Closing an Enterprise SaaS Contract',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Mua sắm Rachel',
        en: '6-turn negotiation with VP of Procurement Rachel',
      },
      goal: {
        vi: 'Vận dụng trọn bộ từ vựng đàm phán (leverage, carve-out, contingent upon, lock in) để chốt thương vụ đôi bên cùng thắng.',
        en: 'Apply Week 297 terms smoothly to resolve redlines and close a mutually beneficial deal.',
      },
      intro: {
        vi: 'Bạn đang ở vòng đàm phán cuối với Rachel (VP of Procurement) để ký hợp đồng phần mềm doanh nghiệp trước cuối quý. Hãy giữ vững biên lợi nhuận mà vẫn tạo sự tin cậy.',
        en: 'You are in the final negotiation call with Rachel, VP of Procurement, aiming to close an enterprise software deal before quarter-end. Protect margin while building trust.',
      },
      vocab: [
        {
          en: 'lock in',
          ipa: '/lɑːk ɪn/',
          vi: 'chốt cứng (mức giá, điều khoản ưu đãi)',
          example: 'Signing by Friday lets your team lock in current pricing for three years.',
          exampleVi: 'Ký trước thứ Sáu giúp đội bạn chốt cứng mức giá hiện tại trong ba năm.',
        },
        {
          en: 'sign-off',
          ipa: '/ˈsaɪn.ɑːf/',
          vi: 'sự phê duyệt, ký thông qua cuối cùng',
          example: 'We only need final CFO sign-off before issuing the order form.',
          exampleVi: 'Chúng tôi chỉ còn cần chữ ký phê duyệt cuối của CFO trước khi xuất đơn đặt hàng.',
        },
        {
          en: 'mutually beneficial',
          ipa: '/ˈmjuː.tʃu.ə.li ˌben.əˈfɪʃ.əl/',
          vi: 'đôi bên cùng có lợi',
          example: 'Our goal is a mutually beneficial partnership that scales smoothly.',
          exampleVi: 'Mục tiêu của chúng tôi là quan hệ hợp tác đôi bên cùng có lợi và mở rộng suôn sẻ.',
        },
        {
          en: 'boilerplate',
          ipa: '/ˈbɔɪ.lɚ.pleɪt/',
          vi: 'điều khoản mẫu tiêu chuẩn trong hợp đồng',
          example: 'Once the commercial points are settled, the remaining boilerplate takes minutes.',
          exampleVi: 'Khi các điểm thương mại đã xong, phần điều khoản mẫu còn lại chỉ mất vài phút.',
        },
      ],
      patterns: [
        {
          en: 'If we [lock in] those two [carve-outs] today, can we secure your [sign-off] on a [mutually beneficial] timeline?',
          vi: 'Nếu hôm nay chúng ta [chốt] hai [ngoại lệ] đó, chúng ta có thể có [phê duyệt] của bạn theo lộ trình [đôi bên cùng có lợi] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'mutually /ˈmjuː.tʃu.ə.li/ · boilerplate /ˈbɔɪ.lɚ.pleɪt/',
          ipa: '/ˈmjuː.tʃu.ə.li · ˈbɔɪ.lɚ.pleɪt/',
          tip: {
            vi: 'Giữ nhịp nói điềm tĩnh, dứt khoát khi đề xuất thời điểm ký kết.',
            en: 'Keep your cadence steady and unhurried when proposing signature timing.',
          },
          example: 'lock in · sign-off · mutually beneficial · boilerplate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Rachel',
          text: 'Thanks for sending the updated redline. Most of the boilerplate looks clean now.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Account Lead',
          text: 'Glad to hear it. Where do we still stand on the liability cap and payment terms?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Rachel',
          text: 'We can accept the twelve-month cap if you add an IP indemnification carve-out.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Account Lead',
          text: 'That works on a mutual basis, contingent upon annual upfront invoicing.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Rachel',
          text: 'Fair reciprocity. If you waive onboarding fees, I can lock in executive sign-off tomorrow.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Account Lead',
          text: 'Deal—let us finalize the amendment tonight for a mutually beneficial launch.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai với Rachel và tự chấm độ rõ ràng của các điều kiện đánh đổi.',
          en: 'Complete all 6 turns with Rachel and evaluate how cleanly you framed conditional trade-offs.',
        },
      ],
      voicePromptEn: 'If we include that mutual carve-out and waive onboarding, can we lock in executive sign-off by Friday?',
      voicePromptVi: 'Nếu chúng tôi bổ sung ngoại lệ song phương đó và miễn phí triển khai, chúng ta có thể chốt phê duyệt lãnh đạo trước thứ Sáu chứ?',
      nextDayTeaser: {
        vi: 'Tuần 298: Thương lượng lương, cổ phần & Lộ trình thăng tiến!',
        en: 'Week 298: Negotiating Compensation, Equity & Promotion!',
      },
      rolePlay: {
        scenario: {
          vi: 'Đàm phán vòng cuối chốt hợp đồng Enterprise SaaS với Rachel (VP of Procurement).',
          en: 'Final-round commercial negotiation with VP of Procurement Rachel to close an Enterprise SaaS contract.',
        },
        partnerName: 'Rachel (VP of Procurement)',
        learnerRole: 'Enterprise Account Lead',
        lines: [
          {
            speaker: 'partner',
            en: 'We reviewed your latest redline. Honestly, the pricing still feels high unless you waive onboarding fees and extend net-60 payment.',
            vi: 'Chúng tôi đã xem bản sửa đổi mới nhất. Thật lòng thì giá vẫn hơi cao trừ khi bên bạn miễn phí triển khai và cho thanh toán chậm 60 ngày.',
          },
          {
            speaker: 'learner',
            en: 'I appreciate the transparency. In the spirit of reciprocity, we can waive onboarding contingent upon annual upfront invoicing and a two-year term.',
            vi: 'Tôi trân trọng sự thẳng thắn của bạn. Trên tinh thần có đi có lại, chúng tôi có thể miễn phí triển khai với điều kiện thanh toán trước theo năm và cam kết 2 năm.',
            hint: {
              vi: 'Dùng "reciprocity", "waive", và "contingent upon".',
              en: 'Use "reciprocity", "waive", and "contingent upon."',
            },
          },
          {
            speaker: 'partner',
            en: 'Annual upfront works if you lock in current renewal rates. Legal also flagged the twelve-month liability cap—they want unlimited IP indemnity.',
            vi: 'Trả trước hằng năm được nếu bên bạn chốt cứng giá gia hạn hiện tại. Pháp lý cũng lưu ý mức trần trách nhiệm 12 tháng—họ muốn bồi thường IP không giới hạn.',
          },
          {
            speaker: 'learner',
            en: 'Unlimited liability is non-negotiable for us, yet we can add a dedicated IP carve-out capped at two times annual contract value.',
            vi: 'Trách nhiệm vô hạn là điều khoản không thể thương lượng, nhưng chúng tôi có thể thêm ngoại lệ bồi thường IP ở mức gấp đôi giá trị hợp đồng năm.',
            hint: {
              vi: 'Dùng "non-negotiable" và "carve-out".',
              en: 'Use "non-negotiable" and "carve-out."',
            },
          },
          {
            speaker: 'partner',
            en: 'Two times contract value plus a thirty-day cure period for SLA breaches should satisfy our counsel. What is our timeline to close?',
            vi: 'Mức gấp đôi giá trị hợp đồng cộng thêm thời hạn khắc phục 30 ngày cho vi phạm SLA chắc sẽ thuyết phục được luật sư bên tôi. Lộ trình chốt thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Let us capture those mutual compromises in the final amendment today so we can secure sign-off tomorrow and lock in your Q3 launch.',
            vi: 'Hãy đưa những thỏa hiệp song phương này vào phụ lục cuối hôm nay để lấy phê duyệt ngày mai và chốt cứng lịch ra mắt Q3 cho bên bạn.',
            hint: {
              vi: 'Dùng "mutual", "amendment", "sign-off", và "lock in".',
              en: 'Use "mutual", "amendment", "sign-off", and "lock in."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_298 = buildWeekLessons({
  weekNumber: 298,
  level: 'Level B2→C1',
  weekTitleVi: 'Thương lượng lương, cổ phần & Lộ trình thăng tiến',
  weekTitleEn: 'Negotiating Compensation, Equity & Promotion',
  days: [
    {
      dayNumber: 1,
      slug: 'anchoring-total-compensation-value',
      title: {
        vi: 'Neo mức đãi ngộ & Định giá tác động công việc',
        en: 'Anchoring Total Compensation & Business Impact',
      },
      subtitle: {
        vi: 'total compensation, anchor, market benchmark, quantifiable',
        en: 'Shift the conversation from personal need to measurable ROI',
      },
      goal: {
        vi: 'Đặt mốc neo (anchor) tổng thu nhập dựa trên dữ liệu thị trường và kết quả đo lường được thay vì nói theo cảm tính.',
        en: 'Anchor total compensation discussions around market benchmarks and quantifiable business impact.',
      },
      intro: {
        vi: 'Sai lầm phổ biến nhất khi thương lượng lương là chỉ nhìn vào lương cứng hoặc viện lý do chi phí sinh hoạt. Tuần 298 giúp bạn trình bày gói tổng đãi ngộ (total compensation) ở đẳng cấp C1 đầy thuyết phục.',
        en: 'The most common mistake in salary talks is focusing only on base pay or personal expenses. Week 298 trains you to frame total compensation around market data and executive impact.',
      },
      vocab: [
        {
          en: 'total compensation',
          ipa: '/ˈtoʊ.t̬əl ˌkɑːm.pənˈseɪ.ʃən/',
          vi: 'tổng gói đãi ngộ (lương cứng, thưởng, cổ phần, phúc lợi)',
          example: 'When evaluating the offer, I am looking at total compensation rather than base salary alone.',
          exampleVi: 'Khi đánh giá đề nghị này, tôi xem xét tổng gói đãi ngộ chứ không chỉ riêng lương cơ bản.',
        },
        {
          en: 'anchor',
          ipa: '/ˈæŋ.kɚ/',
          vi: 'neo mốc giá trị mở đầu cuộc thương lượng',
          example: 'Citing verified market data lets you anchor the range high without sounding unreasonable.',
          exampleVi: 'Dẫn dữ liệu thị trường xác thực giúp bạn neo khung lương ở mức cao mà không hề vô lý.',
        },
        {
          en: 'market benchmark',
          ipa: '/ˈmɑːr.kɪt ˈbentʃ.mɑːrk/',
          vi: 'mặt bằng chuẩn tham chiếu của thị trường',
          example: 'For a principal engineer in this tier, the market benchmark sits considerably higher.',
          exampleVi: 'Với vị trí kỹ sư trưởng ở phân khúc này, mặt bằng tham chiếu của thị trường cao hơn đáng kể.',
        },
        {
          en: 'quantifiable',
          ipa: '/ˈkwɑːn.tə.faɪ.ə.bəl/',
          vi: 'có thể đo lường bằng con số cụ thể',
          example: 'My automation work delivered quantifiable savings of four hundred thousand dollars annually.',
          exampleVi: 'Dự án tự động hóa của tôi đã mang lại khoản tiết kiệm đo lường được 400.000 đô mỗi năm.',
        },
      ],
      patterns: [
        {
          en: 'Given the [quantifiable] revenue impact and current [market benchmarks], I am targeting a [total compensation] package around [X].',
          vi: 'Xét trên tác động doanh thu [đo lường được] và [mặt bằng thị trường] hiện tại, tôi đang hướng tới tổng gói [đãi ngộ] quanh mức [X].',
        },
      ],
      pronunciation: [
        {
          sound: 'compensation /ˌkɑːm.pənˈseɪ.ʃən/ · quantifiable /ˈkwɑːn.tə.faɪ.ə.bəl/',
          ipa: '/ˌkɑːm.pənˈseɪ.ʃən · ˈkwɑːn.tə.faɪ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm SAY trong "compensation" và KWAN trong "quantifiable".',
            en: 'Stress SAY in "compensation" and KWAN in "quantifiable."',
          },
          example: 'total compensation · anchor · market benchmark · quantifiable',
        },
      ],
      audioLines: [
        'Effective compensation talks begin with total compensation, not just monthly base pay.',
        'Use verified market benchmarks to anchor expectations objectively and calmly.',
        'Tie your ask directly to quantifiable revenue growth, retention, or cost savings.',
        'Confidence sounds effortless when your numbers speak louder than adjectives.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói 1 câu neo mức tổng đãi ngộ dựa trên thành tích đo lường được của bạn.',
          en: 'Listen and deliver one anchoring statement backed by a quantifiable achievement.',
        },
      ],
      voicePromptEn: 'Based on market benchmarks and quantifiable cost savings I delivered last year, I am targeting total compensation near that upper tier.',
      voicePromptVi: 'Dựa trên mặt bằng thị trường và mức tiết kiệm chi phí đo lường được năm ngoái, tôi hướng tới tổng gói đãi ngộ ở nhóm trên đó.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe đàm phán cổ phần (RSU/Options), lịch Vesting & thưởng ký hợp đồng!',
        en: 'Day 2: Listening on Equity Grants, Vesting & Sign-On Levers!',
      },
    },
    {
      dayNumber: 2,
      slug: 'equity-vesting-sign-on-levers',
      title: {
        vi: 'Đàm phán cổ phần, lịch Vesting & Thưởng ký hợp đồng',
        en: 'Navigating Equity, Vesting Schedules & Sign-On Levers',
      },
      subtitle: {
        vi: 'vesting schedule, cliff, equity grant, sign-on bonus',
        en: 'Balance cash liquidity and long-term equity upside smartly',
      },
      goal: {
        vi: 'Nghe hiểu chính xác các cấu phần cổ phần (equity grant, cliff, vesting) và biết đề xuất sign-on bonus để bù phần thu nhập bị mất.',
        en: 'Understand equity mechanics and negotiate sign-on cash to offset unvested forfeitures.',
      },
      intro: {
        vi: 'Ở cấp quản lý và senior, cổ phần (equity) và thưởng ký hợp đồng (sign-on bonus) thường là đòn bẩy linh hoạt nhất khi khung lương cứng bị giới hạn. Hôm nay bạn luyện nghe bài phân tích đãi ngộ từ chuyên gia tuyển dụng.',
        en: 'At senior levels, equity grants and sign-on bonuses are often far more flexible than base salary bands. Today you listen to a real offer-structuring exchange.',
      },
      vocab: [
        {
          en: 'vesting schedule',
          ipa: '/ˈves.tɪŋ ˈskedʒ.uːl/',
          vi: 'lịch trình giải ngân / sở hữu cổ phần theo thời gian',
          example: 'Our standard vesting schedule runs over four years with quarterly tranches.',
          exampleVi: 'Lịch trình vesting tiêu chuẩn của chúng tôi kéo dài bốn năm theo từng đợt hàng quý.',
        },
        {
          en: 'cliff',
          ipa: '/klɪf/',
          vi: 'mốc thời gian tối thiểu đầu tiên trước khi nhận đợt cổ phần đầu',
          example: 'Twenty-five percent of the grant vests after a one-year cliff.',
          exampleVi: 'Hai mươi lăm phần trăm gói cổ phần sẽ được giải ngân sau mốc thử thách một năm.',
        },
        {
          en: 'equity grant',
          ipa: '/ˈek.wə.t̬i ɡrænt/',
          vi: 'gói cổ phần thưởng được cấp',
          example: 'Increasing the initial equity grant helped bridge the gap on base pay.',
          exampleVi: 'Việc tăng gói cổ phần ban đầu đã giúp bù đắp khoảng chênh lệch ở lương cơ bản.',
        },
        {
          en: 'sign-on bonus',
          ipa: '/ˈsaɪn.ɑːn ˈboʊ.nəs/',
          vi: 'khoản thưởng nhận việc một lần (ký hợp đồng)',
          example: 'A sign-on bonus offsets the annual bonus I am forfeiting at my current firm.',
          exampleVi: 'Khoản thưởng ký hợp đồng giúp bù đắp phần thưởng năm mà tôi phải bỏ lại ở công ty hiện tại.',
        },
      ],
      patterns: [
        {
          en: 'Since I am forfeiting [unvested equity], could we structure a [sign-on bonus] alongside an enhanced [equity grant]?',
          vi: 'Vì tôi phải bỏ lại [cổ phần chưa đến hạn], chúng ta có thể cơ cấu một [khoản thưởng ký hợp đồng] kèm [gói cổ phần] tốt hơn không?',
        },
      ],
      pronunciation: [
        {
          sound: 'equity /ˈek.wə.t̬i/ · schedule /ˈskedʒ.uːl/',
          ipa: '/ˈek.wə.t̬i · ˈskedʒ.uːl/',
          tip: {
            vi: 'Đọc "equity" gọn 3 âm tiết EK-wə-tee và giọng Mỹ "schedule" là SKED-jool.',
            en: 'Keep "equity" crisp (EK-wə-tee) and pronounce US "schedule" as SKED-jool.',
          },
          example: 'vesting schedule · cliff · equity grant · sign-on bonus',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'Our base band tops out at 165K, plus a four-year vesting schedule with a one-year cliff.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'I understand the base ceiling. However, leaving now means walking away from 40K in unvested stock.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'We have room on the equity grant—we could add 50K in RSUs and a 25K sign-on bonus.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'That sign-on bonus bridges the first-year gap nicely while keeping long-term incentives aligned.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại thương lượng offer và trả lời 3 câu hỏi kiểm tra chi tiết tài chính.',
          en: 'Listen to the offer-structuring dialogue and answer all 3 comprehension questions.',
        },
      ],
      voicePromptEn: 'Since transitioning now forfeits unvested shares, a sign-on bonus and larger equity grant would bridge the gap smoothly.',
      voicePromptVi: 'Vì chuyển việc lúc này sẽ mất phần cổ phiếu chưa giải ngân, khoản thưởng ký hợp đồng và gói cổ phần lớn hơn sẽ lấp khoảng trống rất hợp lý.',
      nextDayTeaser: {
        vi: 'Ngày 3: Xây dựng hồ sơ thăng tiến dựa trên tác động thực tế!',
        en: 'Day 3: Building a data-backed promotion business case!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn trao đổi giữa nhà tuyển dụng và ứng viên rồi chọn đáp án đúng.',
          en: 'Listen to the recruiter–candidate discussion and select the correct answer.',
        },
        items: [
          {
            id: 'w298d2-q1',
            audioText: 'Our base band tops out at 165K, plus a four-year vesting schedule with a one-year cliff.',
            question: {
              vi: 'Cấu trúc vesting mặc định của công ty là gì?',
              en: 'What is the company’s default equity vesting structure?',
            },
            options: [
              'Two-year schedule with no cliff',
              'Three-year schedule with a six-month cliff',
              'Four-year vesting schedule with a one-year cliff',
              'Immediate full vesting upon signing',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Nhà tuyển dụng nêu rõ lịch vesting 4 năm kèm mốc thử thách 1 năm (one-year cliff).',
              en: 'The recruiter describes a four-year vesting schedule with a one-year cliff.',
            },
          },
          {
            id: 'w298d2-q2',
            audioText: 'I understand the base ceiling. However, leaving now means walking away from 40K in unvested stock.',
            question: {
              vi: 'Ứng viên đang mất khoản gì nếu nghỉ việc tại công ty cũ ngay lúc này?',
              en: 'What does the candidate forfeit by leaving their current company now?',
            },
            options: [
              '40K in unvested stock',
              'A 25K relocation reimbursement',
              'Unused vacation payout only',
              'A guaranteed base salary raise',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Ứng viên cho biết phải bỏ lại 40.000 đô cổ phiếu chưa đến kỳ giải ngân (unvested stock).',
              en: 'The candidate notes they would walk away from 40K in unvested stock.',
            },
          },
          {
            id: 'w298d2-q3',
            audioText: 'We have room on the equity grant—we could add 50K in RSUs and a 25K sign-on bonus.',
            question: {
              vi: 'Nhà tuyển dụng đề xuất bổ sung những gì để bù đắp?',
              en: 'What additional components does the recruiter propose?',
            },
            options: [
              'An extra 20K in base salary',
              '50K in RSUs and a 25K sign-on bonus',
              'Eliminating the one-year cliff',
              'A higher annual cash bonus target only',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Công ty tăng thêm 50K cổ phần RSU và thưởng ký hợp đồng 25K.',
              en: 'The recruiter offers an extra 50K in RSUs plus a 25K sign-on bonus.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'building-promotion-business-case',
      title: {
        vi: 'Xây dựng hồ sơ thăng tiến dựa trên tác động thực tế',
        en: 'Building a Data-Backed Promotion Business Case',
      },
      subtitle: {
        vi: 'scope of influence, calibration, track record, next-level readiness',
        en: 'Demonstrate you are already operating at the next band',
      },
      goal: {
        vi: 'Trình bày đề xuất thăng tiến bằng ngôn ngữ hiệu chỉnh (calibration) mà hội đồng xét duyệt cấp cao sử dụng.',
        en: 'Present a promotion case framed in the exact calibration criteria senior leadership evaluates.',
      },
      intro: {
        vi: 'Thăng tiến ở tập đoàn đa quốc gia không dựa vào thâm niên mà dựa vào bằng chứng bạn đã vận hành ở cấp độ tiếp theo. Hôm nay bạn học từ khóa vàng trong các kỳ họp calibration.',
        en: 'In global organizations, promotions reward proven next-level scope rather than tenure. Today you master the language used inside promotion calibration committees.',
      },
      vocab: [
        {
          en: 'scope of influence',
          ipa: '/skoʊp əv ˈɪn.flu.əns/',
          vi: 'phạm vi ảnh hưởng (vượt ra ngoài nhóm trực tiếp)',
          example: 'Over the past two quarters, my scope of influence expanded across three regional product lines.',
          exampleVi: 'Trong hai quý qua, phạm vi ảnh hưởng của tôi đã mở rộng ra ba dòng sản phẩm khu vực.',
        },
        {
          en: 'calibration',
          ipa: '/ˌkæl.əˈbreɪ.ʃən/',
          vi: 'phiên họp hiệu chỉnh, đối chiếu chuẩn đánh giá nhân sự',
          example: 'Managers need concrete peer feedback before entering annual calibration.',
          exampleVi: 'Quản lý cần phản hồi cụ thể từ đồng nghiệp trước khi bước vào phiên họp hiệu chỉnh thường niên.',
        },
        {
          en: 'track record',
          ipa: '/ˈtræk ˌrek.ɚd/',
          vi: 'chuỗi thành tích đã được kiểm chứng qua thời gian',
          example: 'She has an unbroken track record of delivering high-risk migrations ahead of schedule.',
          exampleVi: 'Cô ấy có chuỗi thành tích liên tục hoàn thành các đợt chuyển đổi rủi ro cao trước thời hạn.',
        },
        {
          en: 'next-level readiness',
          ipa: '/ˌnekstˈlev.əl ˈred.i.nəs/',
          vi: 'sự sẵn sàng đảm nhận cấp bậc cao hơn',
          example: 'Mentoring two junior leads clearly demonstrates next-level readiness.',
          exampleVi: 'Việc dẫn dắt hai trưởng nhóm trẻ chứng tỏ rõ ràng sự sẵn sàng cho cấp bậc tiếp theo.',
        },
      ],
      patterns: [
        {
          en: 'Ahead of [calibration], I would like to highlight how my [scope of influence] and [track record] reflect [next-level readiness].',
          vi: 'Trước kỳ [hiệu chỉnh đánh giá], tôi muốn nhấn mạnh cách [phạm vi ảnh hưởng] và [thành tích] của tôi thể hiện [sự sẵn sàng cho cấp bậc mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'calibration /ˌkæl.əˈbreɪ.ʃən/ · influence /ˈɪn.flu.əns/',
          ipa: '/ˌkæl.əˈbreɪ.ʃən · ˈɪn.flu.əns/',
          tip: {
            vi: 'Nhấn âm BRAY trong "calibration" và âm đầu IN trong "influence".',
            en: 'Stress BRAY in "calibration" and IN in "influence."',
          },
          example: 'scope of influence · calibration · track record · readiness',
        },
      ],
      audioLines: [
        'Promotions recognize sustained performance at the next tier, not merely hard work in your current seat.',
        'Document cross-team initiatives that prove your expanding scope of influence.',
        'Give your manager concise evidence they can champion effortlessly during calibration.',
        'A documented track record transforms a hopeful request into an obvious business decision.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt 2 bằng chứng cho thấy bạn đã sẵn sàng ở cấp bậc tiếp theo.',
          en: 'Listen and state two pieces of evidence showing next-level readiness in your role.',
        },
      ],
      voicePromptEn: 'Ahead of calibration, my cross-functional track record and growing scope of influence demonstrate clear next-level readiness.',
      voicePromptVi: 'Trước kỳ hiệu chỉnh đánh giá, chuỗi thành tích liên phòng ban và phạm vi ảnh hưởng mở rộng của tôi cho thấy sự sẵn sàng rõ ràng cho cấp bậc tiếp theo.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ứng phó khéo khi sếp báo "đóng băng ngân sách"!',
        en: 'Day 4: Handling budget-freeze and salary-band pushback!',
      },
    },
    {
      dayNumber: 4,
      slug: 'handling-budget-freeze-pushback',
      title: {
        vi: 'Ứng phó khéo khi công ty báo "đóng băng ngân sách"',
        en: 'Handling Budget-Freeze & Band-Cap Pushback',
      },
      subtitle: {
        vi: 'compensation band, out-of-cycle, bridge the gap, accelerated review',
        en: 'Stay collaborative while securing written milestones and timelines',
      },
      goal: {
        vi: 'Không nản lòng hay đối đầu khi bị từ chối vì lý do ngân sách; biết đàm phán lộ trình xét duyệt sớm (accelerated review) có mốc rõ ràng.',
        en: 'Respond constructively to budget freezes by negotiating milestone-based accelerated reviews.',
      },
      intro: {
        vi: 'Khi sếp nói "Ngân sách năm nay bị đóng băng", người thiếu kinh nghiệm thường im lặng bỏ qua. Người giao tiếp C1 biết giữ thái độ đồng hành nhưng vẫn chốt được kỳ xét duyệt sớm hoặc điều chỉnh ngoài chu kỳ (out-of-cycle).',
        en: 'When told "budgets are frozen," inexperienced professionals walk away empty-handed. C1 speakers stay collaborative while locking in concrete out-of-cycle review triggers.',
      },
      vocab: [
        {
          en: 'compensation band',
          ipa: '/ˌkɑːm.pənˈseɪ.ʃən bænd/',
          vi: 'khung bậc lương chuẩn theo cấp bậc nội bộ',
          example: 'My current salary already sits near the top of the Senior Analyst compensation band.',
          exampleVi: 'Mức lương hiện tại của tôi đã nằm gần ngưỡng trên của khung lương Chuyên viên cao cấp.',
        },
        {
          en: 'out-of-cycle',
          ipa: '/ˌaʊt.əvˈsaɪ.kəl/',
          vi: 'ngoài chu kỳ xét duyệt thông thường',
          example: 'Leadership occasionally approves out-of-cycle adjustments for critical retention cases.',
          exampleVi: 'Ban lãnh đạo thỉnh thoảng phê duyệt điều chỉnh ngoài chu kỳ cho các nhân sự chủ chốt cần giữ chân.',
        },
        {
          en: 'bridge the gap',
          ipa: '/brɪdʒ ðə ɡæp/',
          vi: 'thu hẹp, lấp đầy khoảng chênh lệch',
          example: 'Spot equity grants can bridge the gap until annual merit budgets reopen.',
          exampleVi: 'Các gói thưởng cổ phần đột xuất có thể lấp khoảng chênh lệch cho tới khi ngân sách tăng lương mở lại.',
        },
        {
          en: 'accelerated review',
          ipa: '/əkˈsel.ə.reɪ.t̬ɪd rɪˈvjuː/',
          vi: 'đợt đánh giá rút gọn / xét duyệt sớm hơn lịch',
          example: 'Can we agree on clear KPIs for an accelerated review in six months?',
          exampleVi: 'Chúng ta có thể thống nhất các chỉ số KPI rõ ràng cho một đợt xét duyệt sớm sau sáu tháng không?',
        },
      ],
      patterns: [
        {
          en: 'I understand the [budget constraints] today; what milestones would unlock an [accelerated review] or [out-of-cycle] adjustment in Q3?',
          vi: 'Tôi hiểu [giới hạn ngân sách] hiện tại; những cột mốc nào sẽ giúp mở khóa một đợt [xét duyệt sớm] hoặc điều chỉnh [ngoài chu kỳ] vào Q3?',
        },
      ],
      pronunciation: [
        {
          sound: 'accelerated /əkˈsel.ə.reɪ.t̬ɪd/ · cycle /ˈsaɪ.kəl/',
          ipa: '/əkˈsel.ə.reɪ.t̬ɪd · ˈsaɪ.kəl/',
          tip: {
            vi: 'Đọc âm /ks/ ở cụm "cc" trong "accelerated": ək-SEL-ə-ray-tɪd.',
            en: 'Pronounce the /ks/ cluster in "accelerated": ək-SEL-ə-ray-tɪd.',
          },
          example: 'compensation band · out-of-cycle · bridge the gap · accelerated review',
        },
      ],
      audioLines: [
        'A polite "no today" does not have to end the conversation—pivot toward concrete timelines.',
        'Ask what measurable outcomes would justify an out-of-cycle adjustment once budgets thaw.',
        'If cash is frozen inside your compensation band, explore spot equity or expanded title scope.',
        'Documenting an accelerated review date turns vague reassurance into shared accountability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm câu hỏi chốt mốc KPI cho kỳ xét duyệt sớm (accelerated review).',
          en: 'Listen and record a poised question locking in KPIs for an accelerated review.',
        },
      ],
      voicePromptEn: 'Since cash budgets are paused this quarter, could we define clear milestones for an accelerated review in October?',
      voicePromptVi: 'Vì ngân sách tiền mặt đang tạm dừng trong quý này, chúng ta có thể đặt cột mốc rõ ràng cho đợt xét duyệt sớm vào tháng 10 không?',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp bài trình bày đề xuất thăng tiến 1 phút!',
        en: 'Day 5: Delivering a poised 1-minute promotion & comp pitch!',
      },
    },
    {
      dayNumber: 5,
      slug: 'executive-comp-pitch-synthesis',
      title: {
        vi: 'Tổng hợp bài trình bày đề xuất thăng tiến 1 phút',
        en: 'Delivering a Poised Promotion & Comp Pitch',
      },
      subtitle: {
        vi: 'mandate, value proposition, trajectory, alignment',
        en: 'Synthesize scope, impact, and ask into one compelling narrative',
      },
      goal: {
        vi: 'Trình bày mạch lạc trong 60 giây lý do thăng tiến, giá trị tương lai và mức đãi ngộ kỳ vọng mà không dài dòng hay rụt rè.',
        en: 'Deliver a 60-second executive pitch aligning past impact, future mandate, and compensation ask.',
      },
      intro: {
        vi: 'Hôm nay bạn kết nối mọi mảnh ghép tuần 298 thành một bài trình bày súc tích: thành tích đã qua, trọng trách mới (mandate) và sự đồng thuận chiến lược với mục tiêu công ty.',
        en: 'Today you weave Week 298 into a crisp 60-second pitch connecting past results, future mandate, and strategic company alignment.',
      },
      vocab: [
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'nhiệm vụ trọng tâm, quyền hạn được giao',
          example: 'My expanded mandate now covers regional partner enablement and pricing governance.',
          exampleVi: 'Trọng trách mở rộng của tôi hiện bao gồm hỗ trợ đối tác khu vực và quản trị giá.',
        },
        {
          en: 'value proposition',
          ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/',
          vi: 'đề xuất giá trị cốt lõi mang lại',
          example: 'Frame your promotion case around the future value proposition you bring to leadership.',
          exampleVi: 'Hãy định khung hồ sơ thăng tiến quanh giá trị cốt lõi bạn mang lại cho ban lãnh đạo trong tương lai.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển, đà tăng trưởng',
          example: 'I am excited about my long-term trajectory here and want my title to reflect that scope.',
          exampleVi: 'Tôi rất hào hứng với quỹ đạo phát triển dài hạn ở đây và muốn chức danh phản ánh đúng phạm vi đó.',
        },
        {
          en: 'alignment',
          ipa: '/əˈlaɪn.mənt/',
          vi: 'sự đồng bộ, thống nhất mục tiêu',
          example: 'We left the 1:1 with full alignment on both next-quarter deliverables and comp review.',
          exampleVi: 'Chúng tôi kết thúc buổi họp 1:1 với sự đồng thuận hoàn toàn về mục tiêu quý tới và lịch xét lương.',
        },
      ],
      patterns: [
        {
          en: 'Given my expanded [mandate] and long-term [trajectory], I want to ensure [alignment] between my [value proposition] and total compensation.',
          vi: 'Với [trọng trách] mở rộng và [quỹ đạo phát triển] dài hạn, tôi muốn đảm bảo [sự đồng bộ] giữa [giá trị đóng góp] và tổng đãi ngộ.',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · alignment /əˈlaɪn.mənt/',
          ipa: '/trəˈdʒek.tɚ.i · əˈlaɪn.mənt/',
          tip: {
            vi: 'Chữ "g" trong "alignment" câm hoàn toàn: ə-LINE-mənt; nhấn JEK trong "trajectory".',
            en: 'Keep "g" silent in "alignment" (ə-LINE-mənt) and stress JEK in "trajectory."',
          },
          example: 'mandate · value proposition · trajectory · alignment',
        },
      ],
      audioLines: [
        'Start your pitch with gratitude and alignment around the team’s upcoming strategic mandate.',
        'Anchor your value proposition in two quantifiable wins rather than a list of daily tasks.',
        'Connect your long-term trajectory at the firm directly to fair market recognition.',
        'End with a calm question inviting dialogue rather than issuing an ultimatum.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài nói 45–60 giây không nhìn chữ cho buổi trao đổi lương sắp tới.',
          en: 'Listen and record an unscripted 45–60 second promotion and compensation pitch.',
        },
      ],
      voicePromptEn: 'I am deeply committed to my trajectory here and want full alignment between my expanded mandate and total compensation.',
      voicePromptVi: 'Tôi rất gắn bó với quỹ đạo phát triển tại đây và muốn có sự đồng bộ trọn vẹn giữa trọng trách mở rộng và tổng đãi ngộ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ thương lượng lương & cổ phần!',
        en: 'Day 6: 8-second Speed Drill on comp & equity pushback!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week298-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Lương, Cổ phần & Thăng tiến',
        en: 'Speed Drill: Comp, Equity & Promotion',
      },
      subtitle: {
        vi: 'counteroffer, upside, prorated, retention',
        en: 'Handle tricky HR and manager pushback smoothly in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi tự tin, không lúng túng trước các câu hỏi nhạy cảm về mức lương kỳ vọng, thưởng tỷ lệ và cổ phần.',
        en: 'Handle sensitive compensation and promotion questions smoothly within 8 seconds.',
      },
      intro: {
        vi: 'Đã đến giờ Speed Drill Tuần 298! Lắng nghe câu hỏi khó từ HR hoặc sếp trực tiếp và bật ra câu trả lời chuyên nghiệp trong 8 giây.',
        en: 'Welcome to Week 298 Speed Drill! Respond to tough HR and manager prompts in 8 seconds with calm confidence.',
      },
      vocab: [
        {
          en: 'counteroffer',
          ipa: '/ˈkaʊn.t̬ɚˌɑː.fɚ/',
          vi: 'đề xuất đãi ngộ đáp trả từ ứng viên hoặc công ty cũ',
          example: 'She submitted a thoughtful counteroffer emphasizing sign-on equity rather than base.',
          exampleVi: 'Cô ấy gửi lại đề xuất đối ứng khéo léo nhấn mạnh cổ phần thưởng hơn là lương cứng.',
        },
        {
          en: 'upside',
          ipa: '/ˈʌp.saɪd/',
          vi: 'tiềm năng sinh lợi / tăng trưởng giá trị trong tương lai',
          example: 'Early-stage equity carries higher risk alongside meaningful long-term upside.',
          exampleVi: 'Cổ phần giai đoạn đầu đi kèm rủi ro cao hơn nhưng có tiềm năng tăng trưởng lớn về dài hạn.',
        },
        {
          en: 'prorated',
          ipa: '/proʊˈreɪ.t̬ɪd/',
          vi: 'được tính theo tỷ lệ thời gian làm việc thực tế',
          example: 'Employees joining in Q3 receive a prorated annual performance bonus.',
          exampleVi: 'Nhân sự gia nhập trong quý 3 sẽ nhận thưởng hiệu suất năm tính theo tỷ lệ thời gian.',
        },
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'chính sách giữ chân nhân tài',
          example: 'A multi-year retention grant kept key architects through the acquisition.',
          exampleVi: 'Gói cổ phần giữ chân nhiều năm đã giữ được các kiến trúc sư chủ chốt qua thương vụ sáp nhập.',
        },
      ],
      patterns: [
        {
          en: 'To offset a [prorated] bonus, could my [counteroffer] emphasize long-term [upside] through an extra equity grant?',
          vi: 'Để bù cho khoản thưởng [tính theo tỷ lệ], [đề xuất đối ứng] của tôi có thể tập trung vào [tiềm năng tăng trưởng] dài hạn qua gói cổ phần thêm không?',
        },
      ],
      pronunciation: [
        {
          sound: 'prorated /proʊˈreɪ.t̬ɪd/ · retention /rɪˈten.ʃən/',
          ipa: '/proʊˈreɪ.t̬ɪd · rɪˈten.ʃən/',
          tip: {
            vi: 'Nhấn âm RAY trong "prorated" và TEN trong "retention".',
            en: 'Stress RAY in "prorated" and TEN in "retention."',
          },
          example: 'counteroffer · upside · prorated · retention',
        },
      ],
      audioLines: [
        'Never apologize for negotiating compensation professionally; HR expects structured dialogue.',
        'Ask clearly whether year-end bonuses are prorated or guaranteed in year one.',
        'Balance cash security today with equity upside over a four-year horizon.',
        'Keep every answer steady, data-backed, and under eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống Speed Drill trong 8 giây với ngữ điệu tự nhiên, tự tin.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds with steady executive confidence.',
        },
      ],
      voicePromptEn: 'Since my first-year bonus is prorated, this counteroffer focuses on sign-on cash and long-term equity upside.',
      voicePromptVi: 'Vì khoản thưởng năm đầu được tính theo tỷ lệ, đề xuất đối ứng này tập trung vào thưởng ký hợp đồng và tiềm năng cổ phần dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán gói đãi ngộ Senior Lead với HR Director!',
        en: 'Day 7: Role-play negotiating a Senior Lead package with HR!',
      },
      speedDrill: [
        {
          id: 'w298-sd1',
          promptEn: 'The recruiter asks, "What is your current salary?" Redirect politely toward market value.',
          promptVi: 'Nhà tuyển dụng hỏi "Lương hiện tại của bạn bao nhiêu?". Hãy lái khéo sang giá trị thị trường.',
          sampleAnswerEn: 'I prefer focusing on the market benchmark and quantifiable scope of this role rather than past compensation.',
          sampleAnswerVi: 'Dùng "market benchmark" và "quantifiable scope" để chuyển hướng lịch sự.',
          targetSeconds: 8,
        },
        {
          id: 'w298-sd2',
          promptEn: 'Your manager says budgets are frozen right now. Ask for a milestone-based alternative.',
          promptVi: 'Quản lý nói ngân sách đang đóng băng. Hãy đề xuất phương án gắn cột mốc.',
          sampleAnswerEn: 'Understood—let us define clear KPIs for an accelerated out-of-cycle review once Q3 budgets reopen.',
          sampleAnswerVi: 'Dùng "accelerated review" và "out-of-cycle" để chốt mốc cụ thể.',
          targetSeconds: 8,
        },
        {
          id: 'w298-sd3',
          promptEn: 'HR says the base salary band is strictly capped. Negotiate two non-base levers.',
          promptVi: 'HR nói khung lương cứng đã chạm trần. Hãy thương lượng hai đòn bẩy ngoài lương cứng.',
          sampleAnswerEn: 'If base pay is capped, could we bridge the gap with a sign-on bonus and an enhanced equity grant?',
          sampleAnswerVi: 'Dùng "bridge the gap", "sign-on bonus", và "equity grant".',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week298-roleplay',
      title: {
        vi: 'Nhập vai: Thương lượng gói đãi ngộ Senior Lead cùng HR',
        en: 'Role-Play: Negotiating a Senior Lead Offer with HR',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Nhân sự David',
        en: '6-turn offer negotiation with HR Director David',
      },
      goal: {
        vi: 'Thương lượng trọn vẹn gói lương cứng, thưởng ký hợp đồng và cổ phần RSU một cách thiện chí và hiệu quả.',
        en: 'Negotiate base pay, sign-on cash, and RSU upside smoothly while building strong goodwill.',
      },
      intro: {
        vi: 'Bạn vừa nhận thư mời làm việc vị trí Senior Product Lead từ David (HR Director). Mức lương cứng hơi thấp hơn kỳ vọng, nhưng bạn vẫn còn cơ hội tối ưu tổng gói đãi ngộ.',
        en: 'You just received a Senior Product Lead offer from HR Director David. The base sits slightly below your target, leaving room to optimize total compensation.',
      },
      vocab: [
        {
          en: 'base salary',
          ipa: '/beɪs ˈsæl.ər.i/',
          vi: 'mức lương cơ bản cố định',
          example: 'While base salary sits at the midpoint, total compensation includes strong equity.',
          exampleVi: 'Dù lương cơ bản ở mức giữa khung, tổng đãi ngộ có phần cổ phần rất tốt.',
        },
        {
          en: 'relocation stipend',
          ipa: '/ˌriː.loʊˈkeɪ.ʃən ˈstaɪ.pend/',
          vi: 'khoản hỗ trợ chi phí chuyển chỗ ở / công tác',
          example: 'The company provides a ten-thousand-dollar relocation stipend for regional hires.',
          exampleVi: 'Công ty cung cấp khoản hỗ trợ chuyển chỗ ở 10.000 đô cho nhân sự chuyển vùng.',
        },
        {
          en: 'in good faith',
          ipa: '/ɪn ɡʊd feɪθ/',
          vi: 'trên tinh thần thiện chí, trung thực',
          example: 'Both sides negotiated in good faith and reached agreement in forty-eight hours.',
          exampleVi: 'Cả hai bên thương lượng trên tinh thần thiện chí và đạt thỏa thuận sau 48 giờ.',
        },
        {
          en: 'formalize',
          ipa: '/ˈfɔːr.mə.laɪz/',
          vi: 'chính thức hóa bằng văn bản',
          example: 'Once you confirm the numbers, we will formalize the revised offer letter today.',
          exampleVi: 'Khi bạn xác nhận con số, chúng tôi sẽ chính thức hóa thư mời làm việc sửa đổi ngay hôm nay.',
        },
      ],
      patterns: [
        {
          en: 'I am negotiating [in good faith] because I want to accept—if we adjust [equity] and [sign-on], we can [formalize] today.',
          vi: 'Tôi thương lượng [trên tinh thần thiện chí] vì thực sự muốn nhận việc—nếu điều chỉnh [cổ phần] và [thưởng ký], ta có thể [chính thức hóa] ngay hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'stipend /ˈstaɪ.pend/ · formalize /ˈfɔːr.mə.laɪz/',
          ipa: '/ˈstaɪ.pend · ˈfɔːr.mə.laɪz/',
          tip: {
            vi: 'Đọc "stipend" là STY-pend (không đọc "stip-end").',
            en: 'Pronounce "stipend" as STY-pend with a long /aɪ/ vowel.',
          },
          example: 'base salary · relocation stipend · in good faith · formalize',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'We are thrilled to extend the Senior Lead offer—how did the total compensation look to you?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'Thank you, David! I am very excited about the mandate and negotiating in good faith.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'Great. Our base salary band is firm at 170K, though I want to hear what matters most to you.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'Since I forfeit unvested stock and a bonus, could we bridge the gap with sign-on cash and RSUs?',
        },
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'I can add a 25K sign-on bonus plus a relocation stipend and bump the equity grant by 20%.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'That alignment feels very fair—please formalize the revised offer and I will sign tonight.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng David và giữ giọng điệu nhiệt tình nhưng chắc chắn.',
          en: 'Complete all 6 turns with David, balancing enthusiasm with calm financial clarity.',
        },
      ],
      voicePromptEn: 'Thank you for working with me in good faith; that sign-on bonus and equity bump make it easy to formalize today.',
      voicePromptVi: 'Cảm ơn anh đã hợp tác trên tinh thần thiện chí; khoản thưởng ký hợp đồng và mức tăng cổ phần này giúp tôi sẵn sàng chốt văn bản ngay hôm nay.',
      nextDayTeaser: {
        vi: 'Tuần 299: Quản trị khủng hoảng & Truyền thông rủi ro!',
        en: 'Week 299: Crisis Communication & Reputation Recovery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Thương lượng gói đãi ngộ Senior Product Lead cùng Giám đốc Nhân sự David.',
          en: 'Negotiating a Senior Product Lead compensation package with HR Director David.',
        },
        partnerName: 'David (HR Director)',
        learnerRole: 'Senior Lead Candidate',
        lines: [
          {
            speaker: 'partner',
            en: 'We are thrilled to have you join us! We put together an offer at 170K base salary plus standard equity. How does that align with your expectations?',
            vi: 'Chúng tôi rất hào hứng chào đón bạn! Đề nghị gồm 170K lương cứng kèm cổ phần tiêu chuẩn. Mức này có khớp kỳ vọng của bạn không?',
          },
          {
            speaker: 'learner',
            en: 'Thank you, David—I am genuinely excited about the team’s mandate. Based on market benchmarks and my track record, I was targeting total compensation closer to 220K.',
            vi: 'Cảm ơn David—tôi thực sự hào hứng với trọng trách của nhóm. Dựa trên mặt bằng thị trường và chuỗi thành tích của mình, tôi hướng tới tổng đãi ngộ gần mức 220K.',
            hint: {
              vi: 'Dùng "mandate", "market benchmarks", và "total compensation".',
              en: 'Use "mandate", "market benchmarks", and "total compensation."',
            },
          },
          {
            speaker: 'partner',
            en: 'I appreciate your candor. Our Senior Lead base salary band tops out at 175K internally, so we have very limited flexibility on cash base.',
            vi: 'Tôi trân trọng sự thẳng thắn của bạn. Khung lương cứng nội bộ cho Senior Lead chạm trần ở 175K, nên dư địa tăng lương cứng rất hạn chế.',
          },
          {
            speaker: 'learner',
            en: 'That makes sense—I am negotiating in good faith. Since leaving now forfeits unvested equity, could we bridge the gap with a sign-on bonus and an enhanced equity grant?',
            vi: 'Tôi hiểu điều đó và đang thương lượng trên tinh thần thiện chí. Vì chuyển việc lúc này mất phần cổ phần chưa vesting, ta có thể bù bằng thưởng ký hợp đồng và tăng gói cổ phần không?',
            hint: {
              vi: 'Dùng "in good faith", "bridge the gap", "sign-on bonus", và "equity grant".',
              en: 'Use "in good faith", "bridge the gap", "sign-on bonus", and "equity grant."',
            },
          },
          {
            speaker: 'partner',
            en: 'Let me check—I can secure 175K base, a 25K sign-on bonus, and bump the four-year equity grant by 30K, plus our standard relocation stipend.',
            vi: 'Để tôi cân đối—tôi có thể duyệt 175K lương cứng, 25K thưởng ký hợp đồng, tăng thêm 30K cổ phần 4 năm, kèm khoản hỗ trợ chuyển chỗ ở tiêu chuẩn.',
          },
          {
            speaker: 'learner',
            en: 'That addresses my near-term transition and gives me real long-term upside. Please formalize those updated terms in writing, and I will sign promptly.',
            vi: 'Phương án đó giải quyết tốt giai đoạn chuyển tiếp và cho tôi động lực dài hạn. Anh hãy chính thức hóa các điều khoản mới bằng văn bản nhé, tôi sẽ ký ngay.',
            hint: {
              vi: 'Dùng "upside" và "formalize".',
              en: 'Use "upside" and "formalize."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_299 = buildWeekLessons({
  weekNumber: 299,
  level: 'Level B2→C1',
  weekTitleVi: 'Quản trị khủng hoảng & Truyền thông rủi ro',
  weekTitleEn: 'Crisis Communication & Reputation Recovery',
  days: [
    {
      dayNumber: 1,
      slug: 'crisis-acknowledgment-accountability',
      title: {
        vi: 'Thừa nhận sự cố kịp thời & Nhận trách nhiệm chuẩn mực',
        en: 'Timely Acknowledgment & Measured Accountability',
      },
      subtitle: {
        vi: 'transparency, accountability, mitigate, escalate',
        en: 'Own the problem early without triggering unnecessary legal panic',
      },
      goal: {
        vi: 'Phát đi thông điệp thừa nhận sự cố minh bạch, thể hiện trách nhiệm lãnh đạo và nêu hành động giảm thiểu rủi ro ngay lập tức.',
        en: 'Communicate early crisis ownership clearly while avoiding speculation or blame-shifting.',
      },
      intro: {
        vi: 'Trong khủng hoảng, sự im lặng hoặc né tránh làm mất niềm tin nhanh hơn chính sự cố kỹ thuật. Tuần 299 rèn luyện ngôn ngữ truyền thông bản lĩnh khi áp lực từ khách hàng, hội đồng và truyền thông lên cao nhất.',
        en: 'In a crisis, silence and evasiveness erode trust faster than the incident itself. Week 299 builds composed executive communication under intense stakeholder pressure.',
      },
      vocab: [
        {
          en: 'transparency',
          ipa: '/trænsˈper.ən.si/',
          vi: 'sự minh bạch, công khai rõ ràng',
          example: 'Proactive transparency prevented rumors from escalating among enterprise accounts.',
          exampleVi: 'Sự minh bạch chủ động đã ngăn tin đồn lan rộng trong nhóm khách hàng doanh nghiệp.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình, dám chịu trách nhiệm',
          example: 'True leadership means demonstrating accountability before pointing to external factors.',
          exampleVi: 'Lãnh đạo thực thụ nghĩa là thể hiện trách nhiệm giải trình trước khi nhắc đến yếu tố bên ngoài.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu mức độ tác động / thiệt hại',
          example: 'Engineering deployed a patch within twenty minutes to mitigate customer impact.',
          exampleVi: 'Đội kỹ thuật đã tung bản vá trong 20 phút để giảm thiểu tác động lên khách hàng.',
        },
        {
          en: 'escalate',
          ipa: '/ˈes.kə.leɪt/',
          vi: 'báo cáo vượt cấp / nâng mức độ xử lý khẩn cấp',
          example: 'On-call leads must escalate Tier-1 security alerts immediately to the incident commander.',
          exampleVi: 'Trưởng ca trực phải báo cáo khẩn các cảnh báo bảo mật cấp 1 ngay cho chỉ huy sự cố.',
        },
      ],
      patterns: [
        {
          en: 'In the interest of [transparency], we take full [accountability] for today’s disruption and have already taken steps to [mitigate] further risk.',
          vi: 'Trên tinh thần [minh bạch], chúng tôi nhận hoàn toàn [trách nhiệm] cho gián đoạn hôm nay và đã triển khai biện pháp [giảm thiểu] rủi ro tiếp theo.',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/ · escalate /ˈes.kə.leɪt/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt · ˈes.kə.leɪt/',
          tip: {
            vi: 'Nhấn âm đầu MIT trong "mitigate" và ES trong "escalate"; đọc rõ đuôi /-eɪt/.',
            en: 'Stress MIT in "mitigate" and ES in "escalate," finishing with a crisp /-eɪt/.',
          },
          example: 'transparency · accountability · mitigate · escalate',
        },
      ],
      audioLines: [
        'When a major incident hits, fast transparency calms stakeholders far better than polished silence.',
        'Take clear accountability for what went wrong without promising fixes you cannot yet verify.',
        'Escalate critical anomalies early so leadership can mobilize cross-functional support.',
        'Lead every crisis update with concrete steps already underway to mitigate impact.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết nháp nhanh trong đầu mở bài thông báo sự cố 2 câu rõ ràng, không đổ lỗi.',
          en: 'Listen and craft a calm two-sentence incident opening showing ownership without blame.',
        },
      ],
      voicePromptEn: 'We take full accountability for this service disruption and escalated response teams immediately to mitigate customer impact.',
      voicePromptVi: 'Chúng tôi chịu hoàn toàn trách nhiệm về sự gián đoạn dịch vụ này và đã nâng cấp độ điều phối đội ứng cứu ngay để giảm thiểu tác động tới khách hàng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Soạn thông cáo tạm thời & Phân luồng truyền thông các bên!',
        en: 'Day 2: Holding statements & stakeholder communication triage!',
      },
    },
    {
      dayNumber: 2,
      slug: 'holding-statements-stakeholder-triage',
      title: {
        vi: 'Thông cáo tạm thời & Phân luồng truyền thông các bên',
        en: 'Holding Statements & Stakeholder Triage',
      },
      subtitle: {
        vi: 'holding statement, dissemination, stakeholder, speculation',
        en: 'Control the narrative before rumors fill the information vacuum',
      },
      goal: {
        vi: 'Soạn thảo và trình bày thông cáo tạm thời (holding statement) chuẩn xác khi sự cố vẫn đang được điều tra.',
        en: 'Deliver disciplined holding statements while technical investigation is still underway.',
      },
      intro: {
        vi: 'Trong 30 phút đầu khủng hoảng, bạn chưa thể có đủ dữ liệu nguyên nhân gốc, nhưng vẫn phải lên tiếng để dập tắt suy đoán (speculation). Đó là lúc cần một holding statement súc tích, đồng nhất cho từng nhóm đối tượng.',
        en: 'In the first 30 minutes of a crisis, root cause isn’t verified yet—but staying quiet fuels speculation. A disciplined holding statement buys investigation time while reassuring stakeholders.',
      },
      vocab: [
        {
          en: 'holding statement',
          ipa: '/ˈhoʊl.dɪŋ ˈsteɪt.mənt/',
          vi: 'thông cáo tạm thời ban đầu (trong lúc chờ điều tra đầy đủ)',
          example: 'Communications published a concise holding statement within fifteen minutes of the alert.',
          exampleVi: 'Bộ phận truyền thông đã phát thông cáo tạm thời súc tích chỉ 15 phút sau cảnh báo.',
        },
        {
          en: 'dissemination',
          ipa: '/dɪˌsem.əˈneɪ.ʃən/',
          vi: 'sự phổ biến, phát tán thông tin đồng bộ',
          example: 'Centralized dissemination ensures support reps and PR share identical facts.',
          exampleVi: 'Việc phát tán thông tin tập trung đảm bảo CSKH và PR chia sẻ cùng một dữ kiện chính xác.',
        },
        {
          en: 'stakeholder',
          ipa: '/ˈsteɪkˌhoʊl.dɚ/',
          vi: 'các bên liên quan (khách hàng, đối tác, cổ đông, nhân viên)',
          example: 'Map every external and internal stakeholder before deciding update cadence.',
          exampleVi: 'Hãy lập danh sách mọi bên liên quan nội bộ và bên ngoài trước khi chốt tần suất cập nhật.',
        },
        {
          en: 'speculation',
          ipa: '/ˌspek.jəˈleɪ.ʃən/',
          vi: 'sự đồn đoán thiếu căn cứ',
          example: 'Sticking strictly to verified facts prevents harmful speculation online.',
          exampleVi: 'Chỉ bám sát các dữ kiện đã xác minh giúp ngăn chặn sự đồn đoán gây hại trên mạng.',
        },
      ],
      patterns: [
        {
          en: 'Our [holding statement] confirms what we know right now, avoids [speculation], and commits to a [stakeholder] update by [3 PM].',
          vi: '[Thông cáo tạm thời] của chúng tôi xác nhận những gì đã rõ lúc này, tránh [đồn đoán], và cam kết cập nhật cho [các bên liên quan] trước [3 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'dissemination /dɪˌsem.əˈneɪ.ʃən/ · speculation /ˌspek.jəˈleɪ.ʃən/',
          ipa: '/dɪˌsem.əˈneɪ.ʃən · ˌspek.jəˈleɪ.ʃən/',
          tip: {
            vi: 'Cả hai từ đều có trọng âm chính ở âm tiết NAY trước đuôi /-ʃən/.',
            en: 'Both words place primary stress on NAY right before /-ʃən/.',
          },
          example: 'holding statement · dissemination · stakeholder · speculation',
        },
      ],
      audioLines: [
        'A timely holding statement buys your technical team breathing room without leaving stakeholders in the dark.',
        'Coordinate dissemination internally first so account managers never contradict public status pages.',
        'State clearly what is verified, what remains under investigation, and when the next update drops.',
        'Refusing to engage in premature speculation protects both legal accuracy and public trust.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm thông báo tạm thời hẹn giờ cập nhật tiếp theo cho khách hàng.',
          en: 'Listen and record a crisp holding statement with a firm timestamp for the next update.',
        },
      ],
      voicePromptEn: 'This holding statement shares only verified facts to curb speculation, with our next stakeholder update scheduled within two hours.',
      voicePromptVi: 'Thông cáo tạm thời này chỉ chia sẻ các dữ kiện đã xác minh nhằm ngăn đồn đoán, và bản cập nhật tiếp theo sẽ được gửi trong vòng hai giờ tới.',
      nextDayTeaser: {
        vi: 'Ngày 3: Trấn an khách hàng doanh nghiệp lớn khi hệ thống gián đoạn!',
        en: 'Day 3: Reassuring enterprise accounts during an active outage!',
      },
    },
    {
      dayNumber: 3,
      slug: 'reassuring-enterprise-clients-outage',
      title: {
        vi: 'Trấn an khách hàng lớn khi hệ thống gián đoạn',
        en: 'Reassuring Enterprise Clients During an Outage',
      },
      subtitle: {
        vi: 'root cause, remediation, workaround, repercussion',
        en: 'Deliver practical workarounds and credible recovery timelines',
      },
      goal: {
        vi: 'Giải thích rõ nguyên nhân gốc, phương án xử lý tạm (workaround) và lộ trình khắc phục triệt để cho khách hàng trọng điểm.',
        en: 'Brief key accounts on root cause, interim workarounds, and permanent remediation milestones.',
      },
      intro: {
        vi: 'Khi khách hàng lớn gọi điện trong lúc hệ thống đang chập chờn, họ không cần lời xin lỗi sáo rỗng—họ cần giải pháp tạm thời (workaround) để vận hành tiếp và kế hoạch khắc phục triệt để (remediation).',
        en: 'When enterprise accounts call during an outage, empty apologies frustrate them—they want an actionable workaround immediately and a credible remediation timeline.',
      },
      vocab: [
        {
          en: 'root cause',
          ipa: '/ruːt kɑːz/',
          vi: 'nguyên nhân gốc rễ',
          example: 'Engineers isolated the root cause to a misconfigured database failover rule.',
          exampleVi: 'Đội kỹ thuật đã khoanh vùng nguyên nhân gốc do cấu hình sai quy tắc chuyển đổi dự phòng cơ sở dữ liệu.',
        },
        {
          en: 'remediation',
          ipa: '/rɪˌmiː.diˈeɪ.ʃən/',
          vi: 'quá trình khắc phục, sửa chữa triệt để',
          example: 'Full remediation across regional clusters will conclude within ninety minutes.',
          exampleVi: 'Quá trình khắc phục triệt để trên các cụm máy chủ khu vực sẽ hoàn tất trong chín mươi phút.',
        },
        {
          en: 'workaround',
          ipa: '/ˈwɜːr.kə.raʊnd/',
          vi: 'giải pháp xử lý tạm thời để duy trì công việc',
          example: 'In the meantime, we can enable a safe API workaround to keep checkout running.',
          exampleVi: 'Trong lúc chờ đợi, chúng tôi có thể bật giải pháp API tạm thời để giữ luồng thanh toán hoạt động.',
        },
        {
          en: 'repercussion',
          ipa: '/ˌriː.pɚˈkʌʃ.ən/',
          vi: 'hệ lụy, tác động dây chuyền',
          example: 'We assessed every downstream repercussion before rolling out the hotfix.',
          exampleVi: 'Chúng tôi đã đánh giá mọi hệ lụy dây chuyền trước khi phát hành bản sửa nóng.',
        },
      ],
      patterns: [
        {
          en: 'While we complete [remediation] of the [root cause], here is an immediate [workaround] to prevent operational [repercussions].',
          vi: 'Trong lúc chúng tôi hoàn tất [khắc phục] [nguyên nhân gốc], đây là [giải pháp tạm] ngay lập tức để tránh [hệ lụy] vận hành.',
        },
      ],
      pronunciation: [
        {
          sound: 'remediation /rɪˌmiː.diˈeɪ.ʃən/ · repercussion /ˌriː.pɚˈkʌʃ.ən/',
          ipa: '/rɪˌmiː.diˈeɪ.ʃən · ˌriː.pɚˈkʌʃ.ən/',
          tip: {
            vi: 'Nhấn âm AY trong "remediation" và KUSH trong "repercussion".',
            en: 'Stress AY in "remediation" and KUSH in "repercussion."',
          },
          example: 'root cause · remediation · workaround · repercussion',
        },
      ],
      audioLines: [
        'Enterprise clients calm down quickly once you name the root cause with technical clarity.',
        'Always lead with an actionable workaround so their teams can resume critical workflows.',
        'Give realistic remediation windows rather than optimistic guesses that force repeated delays.',
        'Acknowledge downstream operational repercussions honestly to show you grasp their business risk.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành giải thích nguyên nhân gốc kèm giải pháp tạm cho khách hàng.',
          en: 'Listen and explain a root cause alongside a practical workaround in clear business English.',
        },
      ],
      voicePromptEn: 'We isolated the root cause and deployed an immediate workaround to limit operational repercussions during final remediation.',
      voicePromptVi: 'Chúng tôi đã khoanh vùng nguyên nhân gốc và triển khai giải pháp tạm thời ngay nhằm hạn chế hệ lụy vận hành trong lúc khắc phục dứt điểm.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe thực hành đối đáp câu hỏi gai góc từ báo chí & hội đồng!',
        en: 'Day 4: Listening to tough Q&A with press and board members!',
      },
    },
    {
      dayNumber: 4,
      slug: 'handling-hostile-press-board-qa',
      title: {
        vi: 'Đối đáp câu hỏi gai góc từ báo chí & hội đồng',
        en: 'Fielding Tough Questions from Press & the Board',
      },
      subtitle: {
        vi: 'deflect, pivot, unsubstantiated, on the record',
        en: 'Stay composed under leading questions without sounding evasive',
      },
      goal: {
        vi: 'Nghe nhận diện kỹ thuật chuyển hướng khéo (bridging/pivoting) và trả lời câu hỏi bẫy một cách bình tĩnh, chuẩn mực.',
        en: 'Recognize and use bridging and pivoting techniques to answer leading questions accurately.',
      },
      intro: {
        vi: 'Khi phóng viên hoặc thành viên hội đồng đặt câu hỏi gài bẫy ("Có phải ban lãnh đạo đã phớt lờ cảnh báo bảo mật?"), cách trả lời C1 là bác bỏ nhẹ nhàng các nhận định chưa kiểm chứng (unsubstantiated) rồi chuyển hướng (pivot) về dữ kiện bảo vệ khách hàng.',
        en: 'When reporters or board members ask loaded questions, C1 spokespersons calmly correct unsubstantiated premises and pivot back to verified remediation facts.',
      },
      vocab: [
        {
          en: 'deflect',
          ipa: '/dɪˈflekt/',
          vi: 'lái tránh, né câu hỏi (nếu làm thô sẽ mất thiện cảm)',
          example: 'Audiences lose trust immediately when executives clumsily deflect direct questions.',
          exampleVi: 'Khán giả mất niềm tin ngay lập tức khi lãnh đạo né tránh câu hỏi trực diện một cách vụng về.',
        },
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'chuyển trục câu trả lời sang thông điệp trọng tâm',
          example: 'Acknowledge the concern briefly, then pivot to verified corrective actions.',
          exampleVi: 'Ghi nhận mối bận tâm một cách ngắn gọn, sau đó chuyển trục sang các hành động khắc phục đã xác thực.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'chưa có căn cứ, chưa được kiểm chứng',
          example: 'We cannot comment on unsubstantiated claims circulating on social forums.',
          exampleVi: 'Chúng tôi không thể bình luận về những cáo buộc chưa có căn cứ đang lan truyền trên mạng xã hội.',
        },
        {
          en: 'on the record',
          ipa: '/ɑːn ðə ˈrek.ɚd/',
          vi: 'phát ngôn chính thức, được phép trích dẫn công khai',
          example: 'Assume every remark during a briefing is strictly on the record.',
          exampleVi: 'Hãy luôn mặc định mọi phát ngôn trong buổi họp báo đều là phát ngôn chính thức được trích dẫn.',
        },
      ],
      patterns: [
        {
          en: 'I cannot speak to [unsubstantiated] rumors, yet [on the record], our immediate priority is [customer protection].',
          vi: 'Tôi không thể bình luận về các tin đồn [chưa kiểm chứng], nhưng [nói chính thức] thì ưu tiên trước mắt của chúng tôi là [bảo vệ khách hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'unsubstantiated /ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/ · pivot /ˈpɪv.ət/',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd · ˈpɪv.ət/',
          tip: {
            vi: 'Nhấn âm STAN trong "unsubstantiated" và giữ âm /ɪ/ ngắn trong "pivot" (PIV-ət).',
            en: 'Stress STAN in "unsubstantiated" and keep a short /ɪ/ in "pivot" (PIV-ət).',
          },
          example: 'deflect · pivot · unsubstantiated · on the record',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Reporter',
          text: 'Sources online claim your leadership ignored security warnings for months. Is that true?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Spokesperson',
          text: 'I will not speculate on unsubstantiated posts, yet on the record, our audit logs show no ignored alerts.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Reporter',
          text: 'Are you trying to deflect responsibility away from engineering leadership?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Spokesperson',
          text: 'Not at all—let me pivot directly to how our leadership team is funding independent verification this week.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe phần hỏi đáp báo chí và hoàn thành 3 câu hỏi nhận diện chiến lược truyền thông.',
          en: 'Listen to the press Q&A and complete all 3 strategic comprehension questions.',
        },
      ],
      voicePromptEn: 'Rather than commenting on unsubstantiated claims, let me state on the record what our remediation audit already confirmed.',
      voicePromptVi: 'Thay vì bình luận về những nhận định chưa kiểm chứng, tôi xin khẳng định chính thức những gì báo cáo kiểm tra khắc phục đã xác nhận.',
      nextDayTeaser: {
        vi: 'Ngày 5: Báo cáo hậu kiểm (Post-Mortem) & Tái thiết niềm tin!',
        en: 'Day 5: Blameless post-mortems & long-term trust recovery!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn hỏi đáp giữa phóng viên và người phát ngôn rồi chọn đáp án đúng.',
          en: 'Listen to the press briefing exchange and choose the best answer.',
        },
        items: [
          {
            id: 'w299d4-q1',
            audioText: 'I will not speculate on unsubstantiated posts, yet on the record, our audit logs show no ignored alerts.',
            question: {
              vi: 'Người phát ngôn xử lý tin đồn trên mạng bằng cách nào?',
              en: 'How does the spokesperson handle the online rumor?',
            },
            options: [
              'By confirming leadership delayed security fixes',
              'By declining to speculate on unsubstantiated posts and citing audit logs on the record',
              'By ending the interview immediately',
              'By blaming an external contractor',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người phát ngôn từ chối suy đoán về bài đăng chưa kiểm chứng và dẫn nhật ký kiểm tra (audit logs) một cách chính thức.',
              en: 'They refuse to speculate on unsubstantiated posts and cite verified audit logs on the record.',
            },
          },
          {
            id: 'w299d4-q2',
            audioText: 'Are you trying to deflect responsibility away from engineering leadership?',
            question: {
              vi: 'Phóng viên đang cáo buộc người phát ngôn làm gì?',
              en: 'What does the reporter accuse the spokesperson of doing?',
            },
            options: [
              'Fabricating audit statistics',
              'Deflecting responsibility from engineering leadership',
              'Sharing confidential customer records',
              'Refusing to offer service credits',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Phóng viên hỏi thẳng liệu người phát ngôn có đang né tránh (deflect) trách nhiệm cho lãnh đạo kỹ thuật hay không.',
              en: 'The reporter directly asks whether they are trying to deflect responsibility from leadership.',
            },
          },
          {
            id: 'w299d4-q3',
            audioText: 'Not at all—let me pivot directly to how our leadership team is funding independent verification this week.',
            question: {
              vi: 'Người phát ngôn chuyển trục (pivot) câu trả lời sang hành động cụ thể nào?',
              en: 'What concrete leadership action does the spokesperson pivot toward?',
            },
            options: [
              'Cutting engineering budgets for next quarter',
              'Funding independent verification this week',
              'Deleting older social media threads',
              'Delaying customer updates until next month',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người phát ngôn chuyển hướng sang việc ban lãnh đạo đang tài trợ kiểm định độc lập ngay trong tuần này.',
              en: 'They pivot to leadership funding independent verification this week.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'post-mortem-reputation-recovery',
      title: {
        vi: 'Báo cáo hậu kiểm (Post-Mortem) & Tái thiết niềm tin',
        en: 'Blameless Post-Mortems & Trust Recovery',
      },
      subtitle: {
        vi: 'post-mortem, safeguard, credibility, overhaul',
        en: 'Turn painful incidents into visible systemic upgrades',
      },
      goal: {
        vi: 'Trình bày báo cáo hậu kiểm mang tính hệ thống (không đổ lỗi cá nhân) và các lớp bảo vệ mới nhằm khôi phục uy tín.',
        en: 'Present a blameless post-mortem highlighting structural safeguards that rebuild lasting credibility.',
      },
      intro: {
        vi: 'Khủng hoảng chỉ thực sự kết thúc khi khách hàng thấy bạn đã nâng cấp hệ thống ra sao để sự việc không lặp lại. Hôm nay bạn tổng hợp tuần 299 bằng bài trình bày hậu kiểm 1 phút chuẩn lãnh đạo.',
        en: 'A crisis truly ends only when clients see the structural safeguards preventing recurrence. Today you synthesize Week 299 into a confident 1-minute post-mortem summary.',
      },
      vocab: [
        {
          en: 'post-mortem',
          ipa: '/ˌpoʊstˈmɔːr.t̬əm/',
          vi: 'báo cáo đánh giá hậu kiểm sau sự cố',
          example: 'We shared an unvarnished post-mortem with enterprise customers within seventy-two hours.',
          exampleVi: 'Chúng tôi đã chia sẻ báo cáo hậu kiểm thẳng thắn cho khách hàng doanh nghiệp trong vòng 72 giờ.',
        },
        {
          en: 'safeguard',
          ipa: '/ˈseɪf.ɡɑːrd/',
          vi: 'biện pháp / lớp rào chắn bảo vệ ngăn tái diễn',
          example: 'Automated canary rollbacks now act as a safeguard against bad configuration pushes.',
          exampleVi: 'Cơ chế khôi phục tự động từng phần giờ đóng vai trò lớp bảo vệ chống lỗi đẩy cấu hình.',
        },
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'uy tín, sự đáng tin cậy',
          example: 'Consistent follow-through after an incident restores credibility faster than marketing campaigns.',
          exampleVi: 'Việc thực hiện cam kết nhất quán sau sự cố khôi phục uy tín nhanh hơn mọi chiến dịch truyền thông.',
        },
        {
          en: 'overhaul',
          ipa: '/ˈoʊ.vɚ.hɑːl/',
          vi: 'cuộc đại tu, cải tổ toàn diện quy trình hoặc hệ thống',
          example: 'The outage prompted a complete overhaul of our disaster-recovery drills.',
          exampleVi: 'Sự cố mất kết nối đã thúc đẩy cuộc cải tổ toàn diện các buổi diễn tập khôi phục thảm họa.',
        },
      ],
      patterns: [
        {
          en: 'Our [post-mortem] goes beyond quick fixes by introducing permanent [safeguards] and a process [overhaul] to earn back [credibility].',
          vi: '[Báo cáo hậu kiểm] của chúng tôi không dừng ở vá lỗi nhanh mà bổ sung [lớp bảo vệ] lâu dài và [cải tổ] quy trình để lấy lại [uy tín].',
        },
      ],
      pronunciation: [
        {
          sound: 'credibility /ˌkred.əˈbɪl.ə.t̬i/ · overhaul /ˈoʊ.vɚ.hɑːl/',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i · ˈoʊ.vɚ.hɑːl/',
          tip: {
            vi: 'Nhấn âm BIL trong "credibility" và âm đầu O trong danh từ "overhaul".',
            en: 'Stress BIL in "credibility" and O in the noun "overhaul."',
          },
          example: 'post-mortem · safeguard · credibility · overhaul',
        },
      ],
      audioLines: [
        'A blameless post-mortem focuses on broken safeguards rather than scapegoating individuals.',
        'Clients regain confidence when they see concrete architectural overhauls on a firm calendar.',
        'Transparency during recovery proves your engineering culture values long-term credibility.',
        'Measure trust recovery through retention and audit completion, not just quiet support queues.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài tổng kết hậu kiểm 1 phút nêu rõ 2 lớp bảo vệ mới.',
          en: 'Listen and record a 1-minute post-mortem briefing detailing two new safeguards.',
        },
      ],
      voicePromptEn: 'Our blameless post-mortem outlines new automated safeguards and a deployment overhaul designed to earn back lasting credibility.',
      voicePromptVi: 'Báo cáo hậu kiểm không đổ lỗi của chúng tôi nêu rõ các lớp bảo vệ tự động mới và cuộc cải tổ quy trình triển khai nhằm lấy lại uy tín bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ truyền thông khủng hoảng!',
        en: 'Day 6: 8-second Speed Drill on crisis communication!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week299-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Quản trị khủng hoảng & Truyền thông rủi ro',
        en: 'Speed Drill: Crisis Response Under Pressure',
      },
      subtitle: {
        vi: 'containment, proactive, reassure, scrutiny',
        en: 'Respond calmly to outage, rumor, and executive scrutiny in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi gãy gọn trong 8 giây trước câu hỏi gấp của khách hàng hoặc lãnh đạo giữa lúc khủng hoảng.',
        en: 'Deliver calm, accurate crisis updates under intense scrutiny within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 299! Dưới áp lực soi xét (scrutiny), người nói C1 giữ nhịp giọng điềm tĩnh, tách rõ sự thật đã xác minh và hành động đang làm.',
        en: 'Time for Week 299 Speed Drill! Under scrutiny, C1 leaders stay poised, separating verified facts from active containment steps.',
      },
      vocab: [
        {
          en: 'containment',
          ipa: '/kənˈteɪn.mənt/',
          vi: 'việc khoanh vùng, cô lập ngăn sự cố lan rộng',
          example: 'Containment was achieved within twelve minutes by isolating the affected gateway.',
          exampleVi: 'Việc khoanh vùng đã hoàn tất trong mười hai phút bằng cách cô lập cổng kết nối bị ảnh hưởng.',
        },
        {
          en: 'proactive',
          ipa: '/ˌproʊˈæk.tɪv/',
          vi: 'chủ động đi trước một bước',
          example: 'Proactive outreach to VIP accounts reduced inbound escalation tickets by half.',
          exampleVi: 'Việc chủ động liên hệ trước tới các tài khoản VIP đã giảm một nửa số phiếu khiếu nại dồn về.',
        },
        {
          en: 'reassure',
          ipa: '/ˌriː.əˈʃʊr/',
          vi: 'trấn an, giúp đối phương yên tâm',
          example: 'Clear audit evidence helped reassure regulators that no financial records were exposed.',
          exampleVi: 'Bằng chứng kiểm toán rõ ràng đã giúp trấn an cơ quan quản lý rằng không có hồ sơ tài chính nào bị lộ.',
        },
        {
          en: 'scrutiny',
          ipa: '/ˈskruː.tən.i/',
          vi: 'sự giám sát, soi xét gắt gao',
          example: 'Every public statement faces intense media scrutiny after a service outage.',
          exampleVi: 'Mọi phát ngôn công khai đều chịu sự soi xét gắt gao của truyền thông sau sự cố mất dịch vụ.',
        },
      ],
      patterns: [
        {
          en: 'Under close [scrutiny], [proactive] [containment] updates do far more to [reassure] partners than vague apologies.',
          vi: 'Dưới [sự soi xét] gắt gao, các cập nhật [khoanh vùng] [chủ động] giúp [trấn an] đối tác tốt hơn nhiều so với lời xin lỗi chung chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'reassure /ˌriː.əˈʃʊr/ · scrutiny /ˈskruː.tən.i/',
          ipa: '/ˌriː.əˈʃʊr · ˈskruː.tən.i/',
          tip: {
            vi: 'Nhấn âm SHUR trong "reassure" và SKROO trong "scrutiny".',
            en: 'Stress SHUR in "reassure" and SKROO in "scrutiny."',
          },
          example: 'containment · proactive · reassure · scrutiny',
        },
      ],
      audioLines: [
        'Keep your voice steady and lower your pitch slightly when answering tough scrutiny.',
        'State containment status first, then verify what data or services remain unaffected.',
        'Proactive updates earn trust even when full remediation takes several hours.',
        'Answer each Speed Drill prompt cleanly within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây, tránh ậm ừ hoặc suy đoán vô căn cứ.',
          en: 'Complete all 3 Speed Drill responses in 8 seconds without hedging or speculation.',
        },
      ],
      voicePromptEn: 'Proactive containment updates and verified metrics reassure stakeholders even under intense public scrutiny.',
      voicePromptVi: 'Các cập nhật khoanh vùng chủ động cùng số liệu đã xác minh giúp trấn an các bên ngay cả dưới sự soi xét gắt gao của công chúng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp khẩn ứng phó sự cố dữ liệu cùng VP Truyền thông!',
        en: 'Day 7: Role-play an emergency incident briefing with VP of Comms!',
      },
      speedDrill: [
        {
          id: 'w299-sd1',
          promptEn: 'An enterprise client demands to know why their dashboard is down right now, though root cause is still unconfirmed.',
          promptVi: 'Khách hàng lớn gặng hỏi tại sao bảng điều khiển sập ngay lúc này dù nguyên nhân gốc chưa chốt xong.',
          sampleAnswerEn: 'We take full accountability for this disruption; containment is underway, a workaround is live, and we will update you in thirty minutes.',
          sampleAnswerVi: 'Dùng "accountability", "containment", và "workaround".',
          targetSeconds: 8,
        },
        {
          id: 'w299-sd2',
          promptEn: 'A journalist asks if an unverified rumor about 100,000 leaked passwords is true.',
          promptVi: 'Phóng viên hỏi tin đồn chưa kiểm chứng về việc lộ 100.000 mật khẩu có đúng không.',
          sampleAnswerEn: 'I cannot speak to unsubstantiated rumors, yet on the record, our containment audit confirms password hashes remain secure.',
          sampleAnswerVi: 'Dùng "unsubstantiated" và "on the record" để chuyển trục về dữ kiện đã kiểm chứng.',
          targetSeconds: 8,
        },
        {
          id: 'w299-sd3',
          promptEn: 'A board member asks how you will prevent this outage from ever happening again.',
          promptVi: 'Thành viên hội đồng hỏi bạn sẽ làm gì để sự cố này không bao giờ tái diễn.',
          sampleAnswerEn: 'Our post-mortem introduces automated rollback safeguards and an infrastructure overhaul to rebuild credibility.',
          sampleAnswerVi: 'Dùng "post-mortem", "safeguards", "overhaul", và "credibility".',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week299-roleplay',
      title: {
        vi: 'Nhập vai: Họp khẩn ứng phó sự cố dữ liệu',
        en: 'Role-Play: Emergency Data-Incident Briefing',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Phó Chủ tịch Truyền thông Elena',
        en: '6-turn crisis war-room briefing with VP of Comms Elena',
      },
      goal: {
        vi: 'Điều phối chiến lược truyền thông khủng hoảng: phân luồng holding statement, công bố minh bạch đúng chuẩn pháp lý và kế hoạch hậu kiểm.',
        en: 'Align crisis messaging, holding statements, regulatory disclosure, and post-mortem trust recovery.',
      },
      intro: {
        vi: 'Hệ thống vừa phát hiện một lỗi cấu hình khiến dữ liệu báo cáo của vài khách hàng bị hiển thị nhầm trong 20 phút. Bạn đang họp khẩn với Elena (VP of Communications) để chốt phương án lên tiếng.',
        en: 'A misconfiguration briefly exposed summary metrics for a handful of accounts over 20 minutes. You are in an emergency war-room call with VP of Comms Elena to align the response.',
      },
      vocab: [
        {
          en: 'breach',
          ipa: '/briːtʃ/',
          vi: 'sự cố xâm phạm / rò rỉ bảo mật dữ liệu',
          example: 'Forensics confirmed the incident was a brief configuration glitch rather than an external breach.',
          exampleVi: 'Đội điều tra số xác nhận đây là lỗi cấu hình ngắn chứ không phải xâm nhập rò rỉ từ bên ngoài.',
        },
        {
          en: 'disclosure',
          ipa: '/dɪsˈkloʊ.ʒɚ/',
          vi: 'việc công bố thông tin chính thức (theo luật hoặc quy định)',
          example: 'Prompt disclosure to affected accounts builds far more goodwill than waiting for leaks.',
          exampleVi: 'Việc công bố kịp thời cho các tài khoản bị ảnh hưởng tạo thiện cảm tốt hơn nhiều so với đợi tin lọt ra ngoài.',
        },
        {
          en: 'regulatory',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i/',
          vi: 'thuộc về quy định pháp lý / cơ quan quản lý',
          example: 'Counsel is reviewing our seventy-two-hour regulatory notification obligations.',
          exampleVi: 'Đội pháp lý đang rà soát nghĩa vụ thông báo cho cơ quan quản lý trong 72 giờ.',
        },
        {
          en: 'restore trust',
          ipa: '/rɪˈstɔːr trʌst/',
          vi: 'khôi phục niềm tin',
          example: 'Publishing verified post-mortem milestones is essential to restore trust with enterprise buyers.',
          exampleVi: 'Công bố các mốc hậu kiểm đã xác minh là điều thiết yếu để khôi phục niềm tin với khách hàng doanh nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'Consistent [disclosure] and strict [regulatory] compliance are the fastest path to [restore trust] after any security incident.',
          vi: '[Công bố] nhất quán và tuân thủ chặt quy định [quản lý] là con đường nhanh nhất để [khôi phục niềm tin] sau mọi sự cố bảo mật.',
        },
      ],
      pronunciation: [
        {
          sound: 'disclosure /dɪsˈkloʊ.ʒɚ/ · regulatory /ˈreɡ.jə.lə.tɔːr.i/',
          ipa: '/dɪsˈkloʊ.ʒɚ · ˈreɡ.jə.lə.tɔːr.i/',
          tip: {
            vi: 'Đọc âm /ʒ/ êm trong "disclosure" (dis-KLO-zhər) và nhấn âm đầu REG trong "regulatory".',
            en: 'Use a smooth /ʒ/ in "disclosure" (dis-KLO-zhər) and stress REG in "regulatory."',
          },
          example: 'breach · disclosure · regulatory · restore trust',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Engineering contained the exposure twelve minutes ago. Should we wait until tomorrow to message clients?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Incident Lead',
          text: 'No—proactive transparency matters here. Let us publish a holding statement within thirty minutes.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Legal asked whether we should call this a breach or a misconfiguration in public notes.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Incident Lead',
          text: 'Stick strictly to verified facts to avoid speculation while meeting regulatory disclosure timelines.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Makes sense. What concrete remediation milestone can I highlight to reassure our top accounts?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Incident Lead',
          text: 'Promise a blameless post-mortem in forty-eight hours detailing automated safeguards to restore trust.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Elena với giọng điệu bình tĩnh, quyết đoán và chính xác.',
          en: 'Complete all 6 turns with Elena, keeping messaging legally disciplined and empathetic.',
        },
      ],
      voicePromptEn: 'Timely disclosure, proactive containment, and transparent post-mortem safeguards are how we restore trust quickly.',
      voicePromptVi: 'Công bố kịp thời, khoanh vùng chủ động và các lớp bảo vệ minh bạch trong báo cáo hậu kiểm là cách chúng ta khôi phục niềm tin nhanh nhất.',
      nextDayTeaser: {
        vi: 'Tuần 300: Lãnh đạo nhóm đa văn hóa & Giao tiếp gián tiếp!',
        en: 'Week 300: Leading Multicultural & High-Context Teams!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp khẩn phòng chiến lược ứng phó sự cố hiển thị dữ liệu cùng Elena (VP of Communications).',
          en: 'Emergency incident war-room briefing with VP of Communications Elena.',
        },
        partnerName: 'Elena (VP of Communications)',
        learnerRole: 'Incident Response Lead',
        lines: [
          {
            speaker: 'partner',
            en: 'Engineering just confirmed containment on the dashboard exposure. Some executives want to stay quiet until Monday—what is your recommendation?',
            vi: 'Đội kỹ thuật vừa xác nhận đã khoanh vùng lỗi hiển thị bảng điều khiển. Một vài sếp muốn giữ im lặng tới thứ Hai—đề xuất của bạn là gì?',
          },
          {
            speaker: 'learner',
            en: 'Silence invites speculation and hurts accountability. Let us release a concise holding statement today and start proactive outreach to affected enterprise stakeholders.',
            vi: 'Im lặng sẽ châm ngòi đồn đoán và làm tổn hại trách nhiệm giải trình. Hãy phát thông cáo tạm thời súc tích ngay hôm nay và chủ động liên hệ các bên bị ảnh hưởng.',
            hint: {
              vi: 'Dùng "speculation", "accountability", "holding statement", và "proactive".',
              en: 'Use "speculation", "accountability", "holding statement", and "proactive."',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed. Reporters are already asking whether this was a major external breach and whether our team ignored earlier security warnings.',
            vi: 'Đồng ý. Phóng viên đang bắt đầu hỏi liệu đây có phải vụ xâm nhập rò rỉ nghiêm trọng từ bên ngoài và đội mình có phớt lờ cảnh báo trước đó không.',
          },
          {
            speaker: 'learner',
            en: 'On the record, we should avoid commenting on unsubstantiated claims, confirm no external breach occurred, and pivot to our rapid containment and regulatory disclosure compliance.',
            vi: 'Về phát ngôn chính thức, ta tránh bình luận tin chưa kiểm chứng, xác nhận không có xâm nhập từ ngoài, rồi chuyển trục sang việc khoanh vùng nhanh và tuân thủ công bố theo quy định.',
            hint: {
              vi: 'Dùng "on the record", "unsubstantiated", "breach", "pivot", và "disclosure".',
              en: 'Use "on the record", "unsubstantiated", "breach", "pivot", and "disclosure."',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong framing. How do we reassure top clients next week so churn does not spike?',
            vi: 'Định khung rất chắc. Tuần tới ta trấn an các khách hàng lớn thế nào để tỷ lệ rời bỏ không tăng vọt?',
          },
          {
            speaker: 'learner',
            en: 'We will publish a blameless post-mortem within forty-eight hours outlining the root cause, automated safeguards, and our monitoring overhaul to restore trust.',
            vi: 'Ta sẽ công bố báo cáo hậu kiểm không đổ lỗi trong 48 giờ nêu rõ nguyên nhân gốc, các lớp bảo vệ tự động và cuộc cải tổ giám sát để khôi phục niềm tin.',
            hint: {
              vi: 'Dùng "post-mortem", "root cause", "safeguards", "overhaul", và "restore trust".',
              en: 'Use "post-mortem", "root cause", "safeguards", "overhaul", and "restore trust."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_300 = buildWeekLessons({
  weekNumber: 300,
  level: 'Level B2→C1',
  weekTitleVi: 'Lãnh đạo nhóm đa văn hóa & Giao tiếp gián tiếp',
  weekTitleEn: 'Leading Multicultural & High-Context Teams',
  days: [
    {
      dayNumber: 1,
      slug: 'high-context-vs-low-context-cues',
      title: {
        vi: 'Giải mã giao tiếp ngữ cảnh cao (High-Context) & thấp (Low-Context)',
        en: 'Decoding High-Context vs. Low-Context Signals',
      },
      subtitle: {
        vi: 'high-context, low-context, implicit, ambiguous',
        en: 'Bridge direct Western clarity and subtle relational communication',
      },
      goal: {
        vi: 'Nhận biết sự khác biệt giữa văn hóa nói thẳng (low-context) và văn hóa hàm ý (high-context) để tránh hiểu sai thiện chí đồng nghiệp.',
        en: 'Recognize implicit versus explicit communication norms to prevent cross-cultural misreads.',
      },
      intro: {
        vi: 'Ở môi trường toàn cầu, câu "That could be challenging" từ đồng nghiệp Nhật hoặc Anh đôi khi có nghĩa là "Không khả thi", trong khi cách nói thẳng của người Hà Lan hay Mỹ lại dễ bị hiểu nhầm là gay gắt. Tuần 300 nâng tầm trí tuệ văn hóa của bạn lên C1.',
        en: 'In global teams, "That could be challenging" in Tokyo or London may mean "No," while direct feedback from Amsterdam or New York can feel blunt. Week 300 sharpens your cultural leadership fluency.',
      },
      vocab: [
        {
          en: 'high-context',
          ipa: '/ˌhaɪˈkɑːn.tekst/',
          vi: 'giao tiếp giàu ngữ cảnh (hàm ý, đọc giữa các dòng, trọng hòa khí)',
          example: 'In high-context cultures, silence during a proposal often signals polite disagreement.',
          exampleVi: 'Trong các nền văn hóa ngữ cảnh cao, sự im lặng khi nghe đề xuất thường báo hiệu sự không đồng tình lịch sự.',
        },
        {
          en: 'low-context',
          ipa: '/ˌloʊˈkɑːn.tekst/',
          vi: 'giao tiếp ngữ cảnh thấp (nói thẳng, rõ ràng từng chữ)',
          example: 'Low-context teams expect explicit written owners and direct pushback in meetings.',
          exampleVi: 'Các nhóm ngữ cảnh thấp kỳ vọng người phụ trách được ghi rõ bằng văn bản và phản biện thẳng trong cuộc họp.',
        },
        {
          en: 'implicit',
          ipa: '/ɪmˈplɪs.ɪt/',
          vi: 'ngầm hiểu, ẩn ý không nói toạc ra',
          example: 'New hires often miss implicit norms unless leaders articulate expectations clearly.',
          exampleVi: 'Nhân sự mới thường bỏ lỡ các quy tắc ngầm trừ khi lãnh đạo nói rõ kỳ vọng.',
        },
        {
          en: 'ambiguous',
          ipa: '/æmˈbɪɡ.ju.əs/',
          vi: 'mơ hồ, có thể hiểu theo nhiều cách',
          example: 'Polite phrasing can sound ambiguous to teammates waiting for a clear green light.',
          exampleVi: 'Cách diễn đạt quá lịch sự có thể nghe mơ hồ với những đồng nghiệp đang chờ tín hiệu đồng ý rõ ràng.',
        },
      ],
      patterns: [
        {
          en: 'To bridge [high-context] nuance and [low-context] clarity, let us make our [implicit] assumptions explicit before closing.',
          vi: 'Để nối nhịp giữa sắc thái [ngữ cảnh cao] và sự rõ ràng [ngữ cảnh thấp], hãy biến các giả định [ngầm hiểu] thành rõ ràng trước khi kết thúc họp.',
        },
      ],
      pronunciation: [
        {
          sound: 'implicit /ɪmˈplɪs.ɪt/ · ambiguous /æmˈbɪɡ.ju.əs/',
          ipa: '/ɪmˈplɪs.ɪt · æmˈbɪɡ.ju.əs/',
          tip: {
            vi: 'Nhấn âm PLIS trong "implicit" và BIG trong "ambiguous" (æm-BIG-yoo-əs).',
            en: 'Stress PLIS in "implicit" and BIG in "ambiguous" (æm-BIG-yoo-əs).',
          },
          example: 'high-context · low-context · implicit · ambiguous',
        },
      ],
      audioLines: [
        'Global leaders translate smoothly between high-context diplomacy and low-context directness.',
        'What sounds crisp and efficient in New York may feel abrupt in Seoul or Bangkok.',
        'Conversely, implicit polite hesitation can leave direct teammates thinking everyone agreed.',
        'Making next steps explicit in writing removes ambiguous guesswork without bruising relationships.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 tình huống công việc dễ bị hiểu nhầm giữa hai phong cách giao tiếp.',
          en: 'Listen and describe one workplace scenario where high- and low-context norms collide.',
        },
      ],
      voicePromptEn: 'Bridging high-context nuance and low-context clarity starts by turning implicit concerns into explicit next steps.',
      voicePromptVi: 'Việc kết nối sắc thái ngữ cảnh cao và sự rõ ràng ngữ cảnh thấp bắt đầu từ việc biến các băn khoăn ngầm thành bước hành động rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe nhận diện sự ngập ngừng & Giữ thể diện cho cộng sự!',
        en: 'Day 2: Listening to decode hedging and preserve face!',
      },
    },
    {
      dayNumber: 2,
      slug: 'reading-hesitation-saving-face',
      title: {
        vi: 'Đọc vị sự ngập ngừng & Giữ thể diện cho cộng sự',
        en: 'Reading Hesitation & Preserving Face Across Cultures',
      },
      subtitle: {
        vi: 'save face, hedging, reluctance, diplomatic',
        en: 'Spot polite "no" signals and invite honest risk flags safely',
      },
      goal: {
        vi: 'Nghe ra các từ rào đón (hedging) và sự do dự (reluctance), đồng thời mở đường cho cộng sự nói thật mà vẫn giữ được thể diện.',
        en: 'Detect hedging and subtle reluctance in meetings while helping teammates voice risks without losing face.',
      },
      intro: {
        vi: 'Trong nhiều nền văn hóa Á Đông và châu Âu, câu "Yes, we will try our best" sau một khoảng ngập ngừng thực chất là lời cảnh báo tiến độ có nguy cơ trễ. Hôm nay bạn luyện tai bắt sóng tín hiệu gián tiếp này.',
        en: 'Across many cultures, a hesitant "Yes, we will try our best" is actually a polite warning that a deadline is at risk. Today you train your ear to catch these subtle signals.',
      },
      vocab: [
        {
          en: 'save face',
          ipa: '/seɪv feɪs/',
          vi: 'giữ thể diện, tránh làm bẽ mặt trước tập thể',
          example: 'Offering a private follow-up lets a partner revise an error and save face.',
          exampleVi: 'Đề xuất trao đổi riêng giúp đối tác sửa sai mà vẫn giữ được thể diện.',
        },
        {
          en: 'hedging',
          ipa: '/ˈhedʒ.ɪŋ/',
          vi: 'cách nói rào đón, giảm nhẹ mức độ khẳng định',
          example: 'Heavy hedging such as "perhaps we might revisit" often signals hidden concern.',
          exampleVi: 'Cách nói rào đón nhiều như "có lẽ ta nên xem lại" thường báo hiệu mối lo ẩn giấu.',
        },
        {
          en: 'reluctance',
          ipa: '/rɪˈlʌk.təns/',
          vi: 'sự miễn cưỡng, e ngại',
          example: 'The regional lead’s reluctance surfaced through repeated questions about staffing capacity.',
          exampleVi: 'Sự e ngại của trưởng nhóm khu vực bộc lộ qua hàng loạt câu hỏi về năng lực nhân sự.',
        },
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo, ngoại giao, tế nhị',
          example: 'A diplomatic manager probes for blockers gently instead of cornering people publicly.',
          exampleVi: 'Người quản lý khéo léo thăm dò vướng mắc nhẹ nhàng thay vì dồn người khác vào chân tường trước đám đông.',
        },
      ],
      patterns: [
        {
          en: 'I sense a bit of [reluctance] around the launch date—to keep things [diplomatic], could we review capacity offline?',
          vi: 'Tôi cảm nhận có chút [e ngại] quanh ngày ra mắt—để thật [khéo léo], chúng ta rà lại nguồn lực riêng sau buổi họp nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'reluctance /rɪˈlʌk.təns/ · diplomatic /ˌdɪp.ləˈmæt̬.ɪk/',
          ipa: '/rɪˈlʌk.təns · ˌdɪp.ləˈmæt̬.ɪk/',
          tip: {
            vi: 'Nhấn âm LUK trong "reluctance" và MAT trong "diplomatic".',
            en: 'Stress LUK in "reluctance" and MAT in "diplomatic."',
          },
          example: 'save face · hedging · reluctance · diplomatic',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Kenji',
          text: 'Well, launching next Tuesday might be slightly challenging given our QA bandwidth, though we will try.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Maya',
          text: 'Thanks for flagging the QA constraint, Kenji. Would shifting to Friday protect quality without overloading your team?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Kenji',
          text: 'Friday would certainly reduce risk and give the engineers time to test properly.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Maya',
          text: 'Perfect—let us adjust the timeline together so nobody has to cut corners.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại giữa Kenji và Maya rồi trả lời 3 câu hỏi đọc vị giao tiếp gián tiếp.',
          en: 'Listen to the dialogue between Kenji and Maya and answer all 3 nuance questions.',
        },
      ],
      voicePromptEn: 'Rather than ignoring polite hedging, a diplomatic leader spots reluctance early and helps teammates save face.',
      voicePromptVi: 'Thay vì bỏ qua lời nói rào đón lịch sự, nhà lãnh đạo khéo léo nhận ra sự e ngại sớm và giúp cộng sự giữ thể diện.',
      nextDayTeaser: {
        vi: 'Ngày 3: Điều phối cuộc họp toàn cầu để mọi giọng nói đều được lắng nghe!',
        en: 'Day 3: Running inclusive global meetings across communication styles!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn trao đổi giữa Kenji và Maya rồi chọn đáp án chính xác nhất.',
          en: 'Listen to the exchange between Kenji and Maya and select the best answer.',
        },
        items: [
          {
            id: 'w300d2-q1',
            audioText: 'Well, launching next Tuesday might be slightly challenging given our QA bandwidth, though we will try.',
            question: {
              vi: 'Ý thật đằng sau câu nói rào đón (hedging) của Kenji là gì?',
              en: 'What does Kenji’s hedging ("might be slightly challenging") actually mean?',
            },
            options: [
              'Tuesday launch is easy and fully on track',
              'The Tuesday deadline is unrealistic given current QA capacity',
              'He wants to cancel the entire project permanently',
              'He expects another region to take over QA',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Trong giao tiếp ngữ cảnh cao, "might be slightly challenging" nghĩa là mốc thứ Ba quá rủi ro so với năng lực QA.',
              en: 'In high-context phrasing, "might be slightly challenging" politely flags that Tuesday is unrealistic.',
            },
          },
          {
            id: 'w300d2-q2',
            audioText: 'Thanks for flagging the QA constraint, Kenji. Would shifting to Friday protect quality without overloading your team?',
            question: {
              vi: 'Maya đã phản ứng như thế nào để vừa rõ ràng vừa giữ thể diện cho Kenji?',
              en: 'How does Maya respond diplomatically while preserving Kenji’s face?',
            },
            options: [
              'She criticizes Kenji for not speaking up sooner',
              'She insists on Tuesday regardless of quality',
              'She thanks him for flagging the constraint and proposes shifting to Friday',
              'She reassigns the launch without consulting him',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Maya cảm ơn Kenji đã nêu vướng mắc và chủ động đề xuất dời sang thứ Sáu để bảo vệ chất lượng.',
              en: 'Maya validates his concern and proactively proposes moving the launch to Friday.',
            },
          },
          {
            id: 'w300d2-q3',
            audioText: 'Friday would certainly reduce risk and give the engineers time to test properly.',
            question: {
              vi: 'Kết quả sau khi Maya mở đường đối thoại an toàn là gì?',
              en: 'What is the outcome once Maya creates a safe adjustment option?',
            },
            options: [
              'Kenji agrees that Friday reduces risk and improves testing quality',
              'Kenji refuses to commit to any date',
              'The meeting ends in silence',
              'They decide to skip QA testing altogether',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Kenji xác nhận ngay thứ Sáu giúp giảm rủi ro và đủ thời gian kiểm thử chuẩn.',
              en: 'Kenji openly confirms Friday lowers risk and gives engineers proper testing time.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'running-inclusive-global-meetings',
      title: {
        vi: 'Điều phối cuộc họp toàn cầu để mọi tiếng nói được lắng nghe',
        en: 'Running Inclusive Meetings Across Direct & Indirect Styles',
      },
      subtitle: {
        vi: 'psychological safety, solicit, dominate, turn-taking',
        en: 'Ensure reflective thinkers are heard alongside fast talkers',
      },
      goal: {
        vi: 'Áp dụng các mẫu câu điều phối họp giúp hạn chế người nói át chế, đồng thời mời gọi ý kiến từ các thành viên trầm tĩnh.',
        en: 'Facilitate global meetings that balance outspoken voices and invite thoughtful perspectives.',
      },
      intro: {
        vi: 'Trong cuộc họp đa quốc gia, những người nói tiếng Anh bản xứ hoặc văn hóa nói nhanh thường chiếm 80% thời lượng, khiến các chuyên gia giỏi từ văn hóa lắng nghe ít có cơ hội lên tiếng. Hôm nay bạn học kỹ thuật điều phối công bằng.',
        en: 'In global calls, fast talkers often dominate airtime while reflective thinkers wait for a pause that never comes. Today you practice inclusive facilitation phrases.',
      },
      vocab: [
        {
          en: 'psychological safety',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/',
          vi: 'sự an toàn tâm lý (dám góp ý phản biện mà không sợ bị chê cười)',
          example: 'Psychological safety climbs when leaders thank dissenters publicly.',
          exampleVi: 'Sự an toàn tâm lý tăng lên khi lãnh đạo công khai cảm ơn người dám đưa ý kiến trái chiều.',
        },
        {
          en: 'solicit',
          ipa: '/səˈlɪs.ɪt/',
          vi: 'chủ động mời gọi, tìm kiếm ý kiến đóng góp',
          example: 'Always solicit input from quieter regional leads before locking a decision.',
          exampleVi: 'Luôn chủ động mời ý kiến từ các trưởng nhóm khu vực ít nói hơn trước khi chốt quyết định.',
        },
        {
          en: 'dominate',
          ipa: '/ˈdɑː.mə.neɪt/',
          vi: 'chiếm lĩnh, lấn át thời lượng',
          example: 'Without structured turn-taking, two voices can easily dominate a twelve-person call.',
          exampleVi: 'Nếu không phân lượt phát biểu rõ ràng, hai người có thể dễ dàng lấn át cả cuộc gọi mười hai người.',
        },
        {
          en: 'turn-taking',
          ipa: '/ˈtɜːrnˌteɪ.kɪŋ/',
          vi: 'sự luân phiên phát biểu công bằng',
          example: 'Sending the agenda ahead improves turn-taking for non-native English speakers.',
          exampleVi: 'Gửi trước nội dung họp giúp việc luân phiên phát biểu thuận lợi hơn cho người không nói tiếng Anh bản xứ.',
        },
      ],
      patterns: [
        {
          en: 'Before we wrap up, I want to [solicit] thoughts from [Seoul and Hanoi] so no single perspective [dominates] our [turn-taking].',
          vi: 'Trước khi kết thúc, tôi muốn [mời gọi] góc nhìn từ [Seoul và Hà Nội] để không quan điểm nào [lấn át] [lượt phát biểu].',
        },
      ],
      pronunciation: [
        {
          sound: 'psychological /ˌsaɪ.kəˈlɑː.dʒɪ.kəl/ · solicit /səˈlɪs.ɪt/',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl · səˈlɪs.ɪt/',
          tip: {
            vi: 'Âm "p" đầu trong "psychological" câm hoàn toàn: sy-kə-LA-ji-kəl.',
            en: 'The initial "p" in "psychological" is completely silent: sy-kə-LA-ji-kəl.',
          },
          example: 'psychological safety · solicit · dominate · turn-taking',
        },
      ],
      audioLines: [
        'Great global leaders do not let the loudest voice dominate strategic discussions.',
        'Build turn-taking pauses explicitly by inviting quieter hubs to weigh in by name.',
        'Also offer async written channels so non-native speakers can refine complex points comfortably.',
        'Visible psychological safety turns diverse teams into sharper problem-solvers.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lời mời ý kiến nhẹ nhàng dành cho thành viên chưa phát biểu.',
          en: 'Listen and record a warm facilitation prompt inviting a quieter colleague to share.',
        },
      ],
      voicePromptEn: 'To protect psychological safety and balanced turn-taking, I would love to solicit input from our APAC leads before deciding.',
      voicePromptVi: 'Để bảo vệ sự an toàn tâm lý và lượt phát biểu cân bằng, tôi rất muốn mời ý kiến từ các trưởng nhóm APAC trước khi quyết định.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thu hẹp khoảng cách múi giờ & Chuẩn giao tiếp bất đồng bộ!',
        en: 'Day 4: Aligning global norms and asynchronous decision-making!',
      },
    },
    {
      dayNumber: 4,
      slug: 'bridging-time-zones-async-norms',
      title: {
        vi: 'Thu hẹp khoảng cách múi giờ & Giao tiếp bất đồng bộ',
        en: 'Aligning Global Norms & Async Decision-Making',
      },
      subtitle: {
        vi: 'asynchronous, consensus, autonomy, misalignment',
        en: 'Keep distributed teams moving fast without endless midnight calls',
      },
      goal: {
        vi: 'Thiết lập quy chuẩn làm việc bất đồng bộ (async), phân định khi nào cần đồng thuận (consensus) và khi nào trao quyền tự chủ (autonomy).',
        en: 'Establish async team norms that balance local autonomy with cross-region consensus.',
      },
      intro: {
        vi: 'Quản lý nhóm trải dài từ San Francisco tới Singapore không thể dựa mãi vào các cuộc họp lúc 11 giờ đêm. Hôm nay bạn học ngôn ngữ thiết kế quy trình bất đồng bộ chuẩn C1.',
        en: 'Leading teams spanning San Francisco to Singapore cannot rely on midnight syncs. Today you master the language of asynchronous alignment and decision autonomy.',
      },
      vocab: [
        {
          en: 'asynchronous',
          ipa: '/ˌeɪˈsɪŋ.krə.nəs/',
          vi: 'bất đồng bộ (trao đổi qua tài liệu/tin nhắn không cần online cùng lúc)',
          example: 'Shifting status updates to asynchronous memos saved six hours of weekly meetings.',
          exampleVi: 'Chuyển báo cáo tiến độ sang văn bản bất đồng bộ đã tiết kiệm sáu giờ họp mỗi tuần.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung của tập thể',
          example: 'Use a forty-eight-hour comment window to build asynchronous consensus across time zones.',
          exampleVi: 'Hãy dùng khung 48 giờ góp ý để xây dựng sự đồng thuận bất đồng bộ qua các múi giờ.',
        },
        {
          en: 'autonomy',
          ipa: '/ɑːˈtɑː.nə.mi/',
          vi: 'quyền tự chủ trong phạm vi phụ trách',
          example: 'Clear decision boundaries give regional squads real autonomy without constant headquarters approval.',
          exampleVi: 'Ranh giới quyết định rõ ràng trao cho các nhóm khu vực quyền tự chủ thực sự mà không cần đợi trụ sở duyệt từng việc.',
        },
        {
          en: 'misalignment',
          ipa: '/ˌmɪs.əˈlaɪn.mənt/',
          vi: 'sự lệch pha, thiếu đồng bộ về mục tiêu hoặc cách hiểu',
          example: 'Most cross-border delays trace back to silent misalignment on ownership rather than poor effort.',
          exampleVi: 'Phần lớn chậm trễ xuyên biên giới bắt nguồn từ sự lệch pha ngầm về quyền phụ trách hơn là thiếu nỗ lực.',
        },
      ],
      patterns: [
        {
          en: 'To prevent [misalignment], let us use [asynchronous] briefs for [consensus] while preserving regional [autonomy] on execution.',
          vi: 'Để tránh [lệch pha], hãy dùng bản tóm tắt [bất đồng bộ] để chốt [đồng thuận] trong khi giữ [quyền tự chủ] thực thi cho từng khu vực.',
        },
      ],
      pronunciation: [
        {
          sound: 'asynchronous /ˌeɪˈsɪŋ.krə.nəs/ · autonomy /ɑːˈtɑː.nə.mi/',
          ipa: '/ˌeɪˈsɪŋ.krə.nəs · ɑːˈtɑː.nə.mi/',
          tip: {
            vi: 'Nhấn âm SING trong "asynchronous" và TAW trong "autonomy".',
            en: 'Stress SING in "asynchronous" and TAW in "autonomy."',
          },
          example: 'asynchronous · consensus · autonomy · misalignment',
        },
      ],
      audioLines: [
        'High-performing global teams reserve live calls for debate and move updates to asynchronous briefs.',
        'Rotating meeting hours shares time-zone inconvenience fairly instead of burdening one hub.',
        'Define clearly which choices require global consensus and which belong to local autonomy.',
        'Written decision logs eliminate silent misalignment before regional teams diverge.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 quy tắc làm việc bất đồng bộ giúp giảm lệch pha giữa hai múi giờ.',
          en: 'Listen and propose one async norm that prevents misalignment across distant time zones.',
        },
      ],
      voicePromptEn: 'Written asynchronous briefs build faster consensus and prevent misalignment while protecting local team autonomy.',
      voicePromptVi: 'Các bản tóm tắt bất đồng bộ bằng văn bản giúp tạo đồng thuận nhanh hơn và tránh lệch pha mà vẫn bảo vệ quyền tự chủ của nhóm địa phương.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp tư duy linh hoạt văn hóa trong lãnh đạo cấp cao!',
        en: 'Day 5: Synthesizing cultural agility in global leadership!',
      },
    },
    {
      dayNumber: 5,
      slug: 'cultural-agility-leadership-pitch',
      title: {
        vi: 'Tư duy linh hoạt văn hóa trong lãnh đạo cấp cao',
        en: 'Synthesizing Cultural Agility in Global Leadership',
      },
      subtitle: {
        vi: 'cultural agility, adaptability, empathy, cohesion',
        en: 'Lead distributed teams with curiosity, clarity, and high cohesion',
      },
      goal: {
        vi: 'Trình bày mạch lạc triết lý lãnh đạo đa văn hóa trong 1 phút, kết hợp giữa sự đồng cảm (empathy) và tiêu chuẩn rõ ràng.',
        en: 'Articulate a 1-minute leadership philosophy balancing empathy, adaptability, and clear alignment.',
      },
      intro: {
        vi: 'Hôm nay bạn kết nối mọi kỹ năng tuần 300 thành tuyên ngôn lãnh đạo đa văn hóa chuẩn C1: biết thích ứng phong cách nhưng vẫn giữ sự gắn kết chung (cohesion) của cả tổ chức.',
        en: 'Today you synthesize Week 300 into a 1-minute leadership statement uniting cultural agility, empathy, and high team cohesion.',
      },
      vocab: [
        {
          en: 'cultural agility',
          ipa: '/ˈkʌl.tʃɚ.əl əˈdʒɪl.ə.t̬i/',
          vi: 'sự linh hoạt thích ứng đa văn hóa',
          example: 'Cultural agility allows leaders to flex their feedback style without diluting standards.',
          exampleVi: 'Sự linh hoạt văn hóa giúp lãnh đạo điều chỉnh cách góp ý mà không làm giảm tiêu chuẩn chất lượng.',
        },
        {
          en: 'adaptability',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i/',
          vi: 'khả năng thích nghi linh hoạt',
          example: 'True adaptability starts with curiosity rather than assuming one communication style is superior.',
          exampleVi: 'Khả năng thích nghi thực sự bắt đầu từ sự tò mò học hỏi thay vì mặc định một kiểu giao tiếp là chuẩn hơn.',
        },
        {
          en: 'empathy',
          ipa: '/ˈem.pə.θi/',
          vi: 'sự thấu cảm, đặt mình vào góc nhìn người khác',
          example: 'Empathy across borders means noticing fatigue from late calls and non-native language strain.',
          exampleVi: 'Sự thấu cảm xuyên biên giới là nhận ra sự mệt mỏi từ các cuộc họp khuya và áp lực nói ngoại ngữ.',
        },
        {
          en: 'cohesion',
          ipa: '/koʊˈhiː.ʒən/',
          vi: 'sự gắn kết, đồng lòng chặt chẽ',
          example: 'Shared working agreements build lasting cohesion across culturally diverse offices.',
          exampleVi: 'Các thỏa thuận làm việc chung xây dựng sự gắn kết bền vững giữa các văn phòng đa văn hóa.',
        },
      ],
      patterns: [
        {
          en: '[Cultural agility] combines [empathy] and [adaptability] so distributed teams maintain strong [cohesion] without sacrificing clarity.',
          vi: '[Sự linh hoạt văn hóa] kết hợp [thấu cảm] và [thích nghi] để các nhóm phân tán giữ vững [sự gắn kết] mà không đánh mất sự rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'agility /əˈdʒɪl.ə.t̬i/ · cohesion /koʊˈhiː.ʒən/',
          ipa: '/əˈdʒɪl.ə.t̬i · koʊˈhiː.ʒən/',
          tip: {
            vi: 'Đọc âm /ʒ/ êm ở cuối "cohesion" (ko-HEE-zhən) và nhấn JIL trong "agility".',
            en: 'Use a soft /ʒ/ in "cohesion" (ko-HEE-zhən) and stress JIL in "agility."',
          },
          example: 'cultural agility · adaptability · empathy · cohesion',
        },
      ],
      audioLines: [
        'Cultural agility is not about stereotyping regions; it is about observing individuals with empathy.',
        'Flex between high-context diplomacy and low-context explicitness depending on what the moment demands.',
        'Co-create team norms so every hub enjoys adaptability without losing shared cohesion.',
        'When people feel respected across cultures, global execution speeds up naturally.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm đoạn chia sẻ 1 phút về cách bạn lãnh đạo đội ngũ đa văn hóa.',
          en: 'Listen and record a 1-minute talk on how you lead multicultural teams effectively.',
        },
      ],
      voicePromptEn: 'Cultural agility blends empathy and adaptability so global teams preserve deep cohesion alongside crystal-clear accountability.',
      voicePromptVi: 'Sự linh hoạt văn hóa hòa quyện giữa thấu cảm và thích nghi để các đội ngũ toàn cầu giữ được sự gắn kết sâu sắc cùng trách nhiệm rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây xử lý tình huống giao tiếp đa văn hóa!',
        en: 'Day 6: 8-second Speed Drill on cross-cultural leadership!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week300-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Lãnh đạo đa văn hóa & Giao tiếp gián tiếp',
        en: 'Speed Drill: Cross-Cultural Leadership',
      },
      subtitle: {
        vi: 'decode, rephrase, nuanced, inclusive',
        en: 'Spot hidden friction and adjust tone in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh trong 8 giây để điều phối cuộc họp, giải mã lời từ chối tế nhị và ngăn hiểu nhầm văn hóa.',
        en: 'React smoothly within 8 seconds to cross-cultural friction, hedging, and meeting imbalance.',
      },
      intro: {
        vi: 'Chào mừng đến Speed Drill Tuần 300! Hãy lắng nghe từng tình huống lãnh đạo toàn cầu và đưa ra câu ứng xử khéo léo trong 8 giây.',
        en: 'Welcome to Week 300 Speed Drill! Hear each multicultural leadership prompt and respond with poise in 8 seconds.',
      },
      vocab: [
        {
          en: 'decode',
          ipa: '/diːˈkoʊd/',
          vi: 'giải mã, đọc đúng ý ẩn bên dưới',
          example: 'Experience teaches you to decode polite hesitation before it becomes a missed deadline.',
          exampleVi: 'Kinh nghiệm giúp bạn giải mã sự do dự lịch sự trước khi nó biến thành trễ hạn.',
        },
        {
          en: 'rephrase',
          ipa: '/ˌriːˈfreɪz/',
          vi: 'diễn đạt lại theo cách dễ hiểu / tế nhị hơn',
          example: 'Let me rephrase that deadline request so our local teams can flag risks openly.',
          exampleVi: 'Để tôi diễn đạt lại yêu cầu tiến độ đó sao cho các nhóm địa phương có thể nêu rủi ro cởi mở.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'có sắc thái tinh tế, nhiều tầng nghĩa',
          example: 'Cross-border feedback requires a more nuanced approach than blunt bullet points.',
          exampleVi: 'Phản hồi xuyên biên giới đòi hỏi cách tiếp cận tinh tế hơn là gạch đầu dòng thẳng thừng.',
        },
        {
          en: 'inclusive',
          ipa: '/ɪnˈkluː.sɪv/',
          vi: 'cởi mở, bao trùm mọi thành viên',
          example: 'An inclusive agenda gives every region twenty-four hours to contribute written feedback.',
          exampleVi: 'Lịch trình họp cởi mở cho phép mọi khu vực có 24 giờ đóng góp phản hồi bằng văn bản.',
        },
      ],
      patterns: [
        {
          en: 'Once you [decode] the [nuanced] hesitation, [rephrase] the question in a more [inclusive] way.',
          vi: 'Khi đã [giải mã] được sự do dự [tinh tế], hãy [diễn đạt lại] câu hỏi theo cách [cởi mở, bao trùm] hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'rephrase /ˌriːˈfreɪz/ · inclusive /ɪnˈkluː.sɪv/',
          ipa: '/ˌriːˈfreɪz · ɪnˈkluː.sɪv/',
          tip: {
            vi: 'Nhấn âm PHRASE trong "rephrase" và KLOO trong "inclusive".',
            en: 'Stress PHRASE in "rephrase" and KLOO in "inclusive."',
          },
          example: 'decode · rephrase · nuanced · inclusive',
        },
      ],
      audioLines: [
        'When a meeting falls silent after a bold timeline, decode the pause rather than rushing ahead.',
        'Rephrase yes-or-no questions into open invitations such as "What risks should we factor in?"',
        'Nuanced leadership respects local face while keeping project ownership crystal clear.',
        'Run through all three Speed Drill prompts cleanly inside eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây với giọng điềm đạm, thân thiện và rõ ý.',
          en: 'Complete all 3 Speed Drill responses within 8 seconds using warm, clear phrasing.',
        },
      ],
      voicePromptEn: 'Decoding nuanced hesitation early lets us rephrase decisions in an inclusive way that strengthens global cohesion.',
      voicePromptVi: 'Giải mã sự ngập ngừng tinh tế từ sớm giúp chúng ta diễn đạt lại quyết định theo cách bao trùm, tăng cường sự gắn kết toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai gỡ nút thắt hiểu lầm giữa team Tokyo và New York!',
        en: 'Day 7: Role-play resolving Tokyo–New York alignment friction!',
      },
      speedDrill: [
        {
          id: 'w300-sd1',
          promptEn: 'Two fast-talking US colleagues have dominated the call for 20 minutes while your Vietnam team stayed quiet. Intervene inclusively.',
          promptVi: 'Hai đồng nghiệp Mỹ nói nhanh đã chiếm sóng 20 phút trong khi team Việt Nam im lặng. Hãy điều phối khéo.',
          sampleAnswerEn: 'Great points from New York—before deciding, let us pause to solicit perspectives from our Vietnam team so turn-taking stays balanced.',
          sampleAnswerVi: 'Dùng "solicit" và "turn-taking" để nhường lượt nói khéo.',
          targetSeconds: 8,
        },
        {
          id: 'w300-sd2',
          promptEn: 'A high-context partner replies, "We will study your tight timeline carefully." Decode and respond safely.',
          promptVi: 'Một đối tác ngữ cảnh cao đáp: "Chúng tôi sẽ nghiên cứu kỹ mốc gấp của bạn." Hãy phản hồi để họ giữ thể diện.',
          sampleAnswerEn: 'I sense some reluctance on that date—let us check capacity offline so we can align realistically and preserve quality.',
          sampleAnswerVi: 'Dùng "reluctance" và đề xuất trao đổi riêng để giữ thể diện.',
          targetSeconds: 8,
        },
        {
          id: 'w300-sd3',
          promptEn: 'Your European and APAC teams keep having silent misalignment because of time-zone gaps. Propose one fix.',
          promptVi: 'Nhóm châu Âu và APAC liên tục lệch pha ngầm vì chênh múi giờ. Hãy đề xuất một giải pháp.',
          sampleAnswerEn: 'Let us shift updates to asynchronous briefs with a forty-eight-hour window for consensus before execution.',
          sampleAnswerVi: 'Dùng "asynchronous" và "consensus".',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week300-roleplay',
      title: {
        vi: 'Nhập vai: Gỡ nút thắt hiểu lầm giữa team Tokyo & New York',
        en: 'Role-Play: Resolving Tokyo–New York Alignment Friction',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Trưởng nhóm Kỹ thuật Hiro',
        en: '6-turn alignment conversation with Tokyo Engineering Lead Hiro',
      },
      goal: {
        vi: 'Làm cầu nối giữa phong cách trực diện của New York và sự cẩn trọng ngữ cảnh cao của Tokyo để tái lập sự tin tưởng và rõ ràng.',
        en: 'Bridge direct US urgency and high-context Japanese caution to restore alignment and mutual respect.',
      },
      intro: {
        vi: 'Team New York vừa gửi email chê team Tokyo "thiếu quyết đoán" sau một cuộc họp căng thẳng, còn team Tokyo cảm thấy bị ép tiến độ mà không được tôn trọng quy trình kiểm thử. Bạn nói chuyện riêng với Hiro (Tokyo Lead) để tháo gỡ.',
        en: 'New York felt Tokyo was "indecisive" on yesterday’s call, while Tokyo felt rushed and dismissed. You sit down 1:1 with Hiro, Tokyo Engineering Lead, to rebuild common ground.',
      },
      vocab: [
        {
          en: 'deferential',
          ipa: '/ˌdef.əˈren.ʃəl/',
          vi: 'tôn kính, giữ phép lịch sự nhường nhịn',
          example: 'What looked overly deferential to New York was actually careful consensus-building.',
          exampleVi: 'Điều mà New York nhìn nhận là quá nhường nhịn thực ra là quá trình xây dựng đồng thuận cẩn trọng.',
        },
        {
          en: 'friction',
          ipa: '/ˈfrɪk.ʃən/',
          vi: 'sự cọ xát, mâu thuẫn âm ỉ',
          example: 'Addressing communication friction early kept it from hurting delivery morale.',
          exampleVi: 'Xử lý sự cọ xát trong giao tiếp từ sớm đã ngăn nó làm tổn hại tinh thần giao hàng.',
        },
        {
          en: 'clarify',
          ipa: '/ˈkler.ə.faɪ/',
          vi: 'làm rõ, giải tỏa hiểu lầm',
          example: 'Take two minutes to clarify intent before debating technical schedules.',
          exampleVi: 'Hãy dành hai phút làm rõ thiện chí trước khi tranh luận lịch trình kỹ thuật.',
        },
        {
          en: 'common ground',
          ipa: '/ˈkɑː.mən ɡraʊnd/',
          vi: 'điểm chung, tiếng nói chung',
          example: 'Both hubs quickly found common ground around preventing production outages.',
          exampleVi: 'Cả hai văn phòng nhanh chóng tìm thấy điểm chung quanh mục tiêu ngăn sự cố trên hệ thống thật.',
        },
      ],
      patterns: [
        {
          en: 'To clear up the [friction], let us [clarify] how both hubs share [common ground] on quality, even if our styles differ.',
          vi: 'Để gỡ [cọ xát] này, hãy [làm rõ] hai văn phòng đều có [điểm chung] về chất lượng, dù phong cách trao đổi khác nhau.',
        },
      ],
      pronunciation: [
        {
          sound: 'deferential /ˌdef.əˈren.ʃəl/ · friction /ˈfrɪk.ʃən/',
          ipa: '/ˌdef.əˈren.ʃəl · ˈfrɪk.ʃən/',
          tip: {
            vi: 'Nhấn âm REN trong "deferential" và giữ âm /ʃ/ rõ ở cả hai từ.',
            en: 'Stress REN in "deferential" and articulate a crisp /ʃ/ in both words.',
          },
          example: 'deferential · friction · clarify · common ground',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hiro',
          text: 'Honestly, yesterday’s call felt rushed, and my engineers hesitated to push back openly.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Global Lead',
          text: 'Thank you for sharing that candidly, Hiro. I noticed the reluctance and want to clarify intent.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hiro',
          text: 'New York sounded frustrated with our silence, yet we simply needed time to verify risks.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Global Lead',
          text: 'That is classic high-context versus low-context friction—both teams want a flawless launch.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hiro',
          text: 'Yes, we share common ground on quality, though live rapid-fire debate makes my team shut down.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Global Lead',
          text: 'Let us add asynchronous pre-reads before calls so Tokyo’s insights shape decisions fairly.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Hiro, thể hiện sự thấu cảm văn hóa và giải pháp quy trình rõ ràng.',
          en: 'Complete all 6 turns with Hiro, blending cultural empathy with concrete async workflow fixes.',
        },
      ],
      voicePromptEn: 'To ease that cross-team friction, let us clarify our shared common ground and introduce asynchronous pre-reads before live calls.',
      voicePromptVi: 'Để giảm cọ xát giữa hai nhóm, hãy làm rõ điểm chung của chúng ta và áp dụng tài liệu đọc trước bất đồng bộ trước các buổi họp trực tiếp.',
      nextDayTeaser: {
        vi: 'Tuần 301: Phản hồi hiệu suất nhạy cảm & Coaching nhân sự!',
        en: 'Week 301: Sensitive Performance Reviews & Coaching!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi trao đổi 1:1 cùng Hiro (Trưởng nhóm Kỹ thuật Tokyo) để tháo gỡ hiểu lầm giao tiếp với team New York.',
          en: '1:1 alignment chat with Tokyo Engineering Lead Hiro to resolve communication friction with New York.',
        },
        partnerName: 'Hiro (Tokyo Engineering Lead)',
        learnerRole: 'Global Program Lead',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for setting up this 1:1. After yesterday’s review, my engineers felt New York dismissed their caution—though we tried to stay deferential on the call.',
            vi: 'Cảm ơn bạn đã xếp buổi 1:1 này. Sau buổi họp hôm qua, đội kỹ sư của tôi thấy phía New York gạt bỏ sự thận trọng của họ—dù chúng tôi đã cố giữ thái độ nhường nhịn.',
          },
          {
            speaker: 'learner',
            en: 'I appreciate your honesty, Hiro. I noticed the reluctance in the room and wanted to clarify New York’s urgency—they were not questioning your quality standards.',
            vi: 'Tôi trân trọng sự thẳng thắn của bạn, Hiro. Tôi nhận ra sự e ngại trong phòng họp và muốn làm rõ sự gấp gáp của New York—họ không hề nghi ngờ tiêu chuẩn chất lượng của bên bạn.',
            hint: {
              vi: 'Dùng "reluctance" và "clarify".',
              en: 'Use "reluctance" and "clarify."',
            },
          },
          {
            speaker: 'partner',
            en: 'That helps to hear. Still, New York’s low-context pushback feels quite blunt in front of junior staff, which makes everyone want to save face and stay quiet.',
            vi: 'Nghe vậy cũng nhẹ lòng hơn. Tuy nhiên, kiểu phản biện thẳng thừng của New York trước mặt nhân viên trẻ khiến mọi người muốn giữ thể diện và im lặng.',
          },
          {
            speaker: 'learner',
            en: 'That makes complete sense—that high-context versus low-context friction is purely stylistic. Both hubs share common ground on wanting zero production issues.',
            vi: 'Rất dễ hiểu—sự cọ xát giữa ngữ cảnh cao và thấp hoàn toàn do khác biệt phong cách. Cả hai văn phòng đều có điểm chung là muốn không có lỗi trên hệ thống thật.',
            hint: {
              vi: 'Dùng "high-context", "low-context", "friction", và "common ground".',
              en: 'Use "high-context", "low-context", "friction", and "common ground."',
            },
          },
          {
            speaker: 'partner',
            en: 'True. How can we run next week’s planning so Tokyo’s implicit concerns are heard without turning calls into awkward debates?',
            vi: 'Đúng thế. Tuần tới mình điều phối buổi lập kế hoạch thế nào để các băn khoăn ngầm của Tokyo được lắng nghe mà cuộc họp không trở nên căng thẳng?',
          },
          {
            speaker: 'learner',
            en: 'Let us circulate asynchronous briefs twenty-four hours ahead for written feedback, and I will actively solicit Tokyo’s turn-taking first to build psychological safety.',
            vi: 'Ta hãy gửi bản tóm tắt bất đồng bộ trước 24 giờ để góp ý bằng văn bản, và tôi sẽ chủ động mời Tokyo phát biểu trước để xây dựng sự an toàn tâm lý.',
            hint: {
              vi: 'Dùng "asynchronous", "solicit", "turn-taking", và "psychological safety".',
              en: 'Use "asynchronous", "solicit", "turn-taking", and "psychological safety."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_301 = buildWeekLessons({
  weekNumber: 301,
  level: 'Level B2→C1',
  weekTitleVi: 'Phản hồi hiệu suất nhạy cảm & Coaching nhân sự',
  weekTitleEn: 'Sensitive Performance Reviews & Coaching',
  days: [
    {
      dayNumber: 1,
      slug: 'separating-behavior-from-character',
      title: {
        vi: 'Tách biệt hành vi cụ thể khỏi phán xét cá nhân',
        en: 'Separating Observable Behavior from Character',
      },
      subtitle: {
        vi: 'objective, observable, constructive, defensiveness',
        en: 'Replace vague labels with specific facts and business impact',
      },
      goal: {
        vi: 'Đưa ra góp ý hiệu suất dựa trên hành vi quan sát được (observable behavior) và hệ quả công việc, giảm tối đa tâm lý phòng thủ.',
        en: 'Anchor sensitive feedback in objective, observable behaviors rather than personality labels.',
      },
      intro: {
        vi: 'Nói "Em làm việc thiếu trách nhiệm" khiến nhân sự bật chế độ phòng thủ (defensiveness) ngay lập tức. Ở cấp độ C1, người quản lý mô tả chính xác hành vi khách quan và tác động thực tế để mở ra đối thoại xây dựng.',
        en: 'Labels like "You seem careless" trigger instant defensiveness. C1 leaders describe specific observable events and business impact to keep reviews constructive.',
      },
      vocab: [
        {
          en: 'objective',
          ipa: '/əbˈdʒek.tɪv/',
          vi: 'khách quan, dựa trên dữ kiện thực tế',
          example: 'Keeping performance notes objective prevents annual reviews from feeling personal.',
          exampleVi: 'Giữ ghi chú đánh giá mang tính khách quan giúp buổi review cuối năm không bị cảm tính cá nhân.',
        },
        {
          en: 'observable',
          ipa: '/əbˈzɜːr.və.bəl/',
          vi: 'có thể quan sát, kiểm chứng cụ thể được',
          example: 'Focus on observable behaviors, such as missing two client handoff deadlines.',
          exampleVi: 'Hãy tập trung vào các hành vi quan sát được, như việc trễ hai mốc bàn giao cho khách hàng.',
        },
        {
          en: 'constructive',
          ipa: '/kənˈstrʌk.tɪv/',
          vi: 'mang tính xây dựng, hướng tới cải thiện',
          example: 'Constructive feedback pairs honest impact analysis with actionable next steps.',
          exampleVi: 'Phản hồi mang tính xây dựng kết hợp phân tích tác động thẳng thắn với bước cải thiện cụ thể.',
        },
        {
          en: 'defensiveness',
          ipa: '/dɪˈfen.sɪv.nəs/',
          vi: 'tâm lý phòng thủ, phản ứng chống đỡ',
          example: 'Avoiding sweeping generalizations lowers defensiveness within the first minute.',
          exampleVi: 'Tránh quy chụp chung chung giúp giảm tâm lý phòng thủ ngay trong phút đầu tiên.',
        },
      ],
      patterns: [
        {
          en: 'To keep this review [objective] and [constructive], let us look at two [observable] moments rather than broad labels.',
          vi: 'Để buổi đánh giá này [khách quan] và [mang tính xây dựng], hãy xem xét hai tình huống [quan sát được] cụ thể thay vì gán nhãn chung chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'objective /əbˈdʒek.tɪv/ · observable /əbˈzɜːr.və.bəl/',
          ipa: '/əbˈdʒek.tɪv · əbˈzɜːr.və.bəl/',
          tip: {
            vi: 'Đọc "ob-" nhẹ thành /əb-/ ở cả hai từ; nhấn JEK và ZUR.',
            en: 'Reduce the opening "ob-" to /əb-/ in both words; stress JEK and ZUR.',
          },
          example: 'objective · observable · constructive · defensiveness',
        },
      ],
      audioLines: [
        'Labels such as "unprofessional" spark defensiveness because they attack identity rather than habits.',
        'Ground every sensitive review in observable facts: what happened, when, and what it affected.',
        'Objective examples help employees hear hard truths without feeling ambushed.',
        'When defensiveness drops, genuine constructive problem-solving can finally begin.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và chuyển câu chê chung chung "You are disorganized" thành một câu nhận xét hành vi quan sát được.',
          en: 'Listen and reframe "You are disorganized" into an objective, observable observation.',
        },
      ],
      voicePromptEn: 'To keep our review objective and constructive, let us examine two observable handoff delays without triggering defensiveness.',
      voicePromptVi: 'Để giữ buổi đánh giá khách quan và mang tính xây dựng, hãy cùng xem xét hai lần trễ bàn giao quan sát được mà không gây tâm lý phòng thủ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nói thẳng sự thật khó nghe nhưng vẫn đầy thấu cảm!',
        en: 'Day 2: Delivering hard truths with radical candor and empathy!',
      },
    },
    {
      dayNumber: 2,
      slug: 'delivering-hard-truths-with-empathy',
      title: {
        vi: 'Nói thẳng sự thật khó nghe nhưng vẫn đầy thấu cảm',
        en: 'Delivering Hard Truths with Candor & Empathy',
      },
      subtitle: {
        vi: 'radical candor, empathetic, underperformance, blind spot',
        en: 'Avoid sugarcoating while showing genuine care for someone’s growth',
      },
      goal: {
        vi: 'Tránh kiểu khen-chê kẹp bánh mì (feedback sandwich) sáo rỗng; nói thẳng vấn đề hiệu suất kèm sự tôn trọng và thấu cảm.',
        en: 'Deliver direct, clear messages about underperformance paired with genuine empathy.',
      },
      intro: {
        vi: 'Quá nhẹ nhàng khiến nhân viên không nhận ra mức độ nghiêm trọng; quá lạnh lùng lại làm họ mất tinh thần. Hôm nay bạn luyện phong cách "Radical Candor"—quan tâm chân thành đi đôi với phản hồi trực diện.',
        en: 'Sugarcoating leaves employees unaware of serious gaps, while harshness crushes morale. Today you practice Radical Candor: caring personally while challenging directly.',
      },
      vocab: [
        {
          en: 'radical candor',
          ipa: '/ˈræd.ɪ.kəl ˈkæn.dɚ/',
          vi: 'sự thẳng thắn triệt để đi kèm quan tâm chân thành',
          example: 'Radical candor means telling a teammate the hard truth kindly rather than whispering behind their back.',
          exampleVi: 'Sự thẳng thắn triệt để nghĩa là nói sự thật khó nghe một cách tử tế với cộng sự thay vì bàn tán sau lưng.',
        },
        {
          en: 'empathetic',
          ipa: '/ˌem.pəˈθet̬.ɪk/',
          vi: 'đầy thấu cảm, biết lắng nghe cảm xúc người khác',
          example: 'Being empathetic does not mean lowering performance expectations; it means listening without judgment.',
          exampleVi: 'Thấu cảm không có nghĩa là hạ thấp tiêu chuẩn hiệu suất; nó là lắng nghe mà không phán xét.',
        },
        {
          en: 'underperformance',
          ipa: '/ˌʌn.dɚ.pɚˈfɔːr.məns/',
          vi: 'tình trạng hiệu suất dưới mức kỳ vọng',
          example: 'Addressing underperformance early gives the employee a fair window to recover.',
          exampleVi: 'Xử lý tình trạng hiệu suất dưới chuẩn từ sớm cho nhân viên cơ hội công bằng để cải thiện.',
        },
        {
          en: 'blind spot',
          ipa: '/ˈblaɪnd spɑːt/',
          vi: 'điểm mù (khuyết điểm bản thân người đó không tự nhận ra)',
          example: 'Interrupting quieter peers during sprints had become an unintended blind spot for him.',
          exampleVi: 'Việc ngắt lời các đồng nghiệp ít nói trong buổi họp sprint đã trở thành điểm mù vô tình của anh ấy.',
        },
      ],
      patterns: [
        {
          en: 'Because I care about your growth, I want to be candid about a [blind spot] that is driving recent [underperformance].',
          vi: 'Vì tôi thực sự quan tâm tới sự phát triển của bạn, tôi muốn thẳng thắn về một [điểm mù] đang dẫn tới [hiệu suất chưa đạt] gần đây.',
        },
      ],
      pronunciation: [
        {
          sound: 'candor /ˈkæn.dɚ/ · empathetic /ˌem.pəˈθet̬.ɪk/',
          ipa: '/ˈkæn.dɚ · ˌem.pəˈθet̬.ɪk/',
          tip: {
            vi: 'Nhấn âm KAN trong "candor" và THET trong "empathetic".',
            en: 'Stress KAN in "candor" and THET in "empathetic."',
          },
          example: 'radical candor · empathetic · underperformance · blind spot',
        },
      ],
      audioLines: [
        'Ruinous empathy hides hard truths until a sudden termination shocks everyone.',
        'Radical candor respects your teammate enough to name their blind spot clearly and early.',
        'Acknowledge pressure empathetically without diluting the reality of underperformance.',
        'Clear expectations delivered kindly are the greatest gift a manager can offer.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lời mở đầu một buổi góp ý thẳng thắn nhưng ấm áp.',
          en: 'Listen and record an opening statement that pairs warmth with direct clarity.',
        },
      ],
      voicePromptEn: 'In the spirit of radical candor, I want to highlight a blind spot behind this underperformance while supporting you empathetically.',
      voicePromptVi: 'Trên tinh thần thẳng thắn chân thành, tôi muốn chỉ ra một điểm mù đằng sau hiệu suất chưa đạt này và đồng hành hỗ trợ bạn một cách thấu cảm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đặt câu hỏi Coaching giúp nhân sự tự nhận trách nhiệm!',
        en: 'Day 3: Asking coaching questions that spark real ownership!',
      },
    },
    {
      dayNumber: 3,
      slug: 'coaching-questions-ownership',
      title: {
        vi: 'Đặt câu hỏi Coaching giúp nhân sự tự nhận trách nhiệm',
        en: 'Coaching Questions That Spark Ownership',
      },
      subtitle: {
        vi: 'open-ended, ownership, accountable, self-reflection',
        en: 'Shift from lecturing to guiding people toward their own solutions',
      },
      goal: {
        vi: 'Chuyển từ kiểu "ra lệnh sửa sai" sang đặt câu hỏi mở (open-ended) kích thích tự suy ngẫm và nhận trách nhiệm thực sự.',
        en: 'Use open-ended coaching prompts that inspire self-reflection and personal accountability.',
      },
      intro: {
        vi: 'Khi quản lý tự giải quyết hộ mọi vấn đề, nhân viên chỉ làm theo máy móc và không trưởng thành. Coaching C1 là nghệ thuật hỏi đúng câu hỏi mở để nhân sự tự nhìn ra giải pháp và cam kết thực hiện.',
        en: 'When managers dictate every fix, employees comply mechanically without growing. C1 coaching uses crisp open-ended questions so teammates own the solution.',
      },
      vocab: [
        {
          en: 'open-ended',
          ipa: '/ˌoʊ.pənˈen.dɪd/',
          vi: 'câu hỏi mở (bắt đầu bằng What/How, không phải Yes/No)',
          example: 'Open-ended questions invite honest diagnosis instead of one-word excuses.',
          exampleVi: 'Câu hỏi mở mời gọi sự tự nhìn nhận trung thực thay vì những lời bào chữa một chữ.',
        },
        {
          en: 'ownership',
          ipa: '/ˈoʊ.nɚ.ʃɪp/',
          vi: 'tinh thần làm chủ, chủ động gánh vác kết quả',
          example: 'Genuine ownership grows when people co-design their own recovery plan.',
          exampleVi: 'Tinh thần làm chủ thực sự lớn lên khi nhân sự tự cùng thiết kế kế hoạch khắc phục của mình.',
        },
        {
          en: 'accountable',
          ipa: '/əˈkaʊn.t̬ə.bəl/',
          vi: 'có trách nhiệm giải trình đối với cam kết đã nhận',
          example: 'Ask how they would like you to hold them accountable over the next sprint.',
          exampleVi: 'Hãy hỏi xem họ muốn bạn theo sát trách nhiệm giải trình của họ thế nào trong sprint tới.',
        },
        {
          en: 'self-reflection',
          ipa: '/ˌself.rɪˈflek.ʃən/',
          vi: 'sự tự chiêm nghiệm, nhìn lại bản thân',
          example: 'Pausing five seconds after a coaching question encourages deeper self-reflection.',
          exampleVi: 'Ngừng lại năm giây sau câu hỏi coaching giúp khuyến khích sự tự chiêm nghiệm sâu sắc hơn.',
        },
      ],
      patterns: [
        {
          en: 'Looking back through [self-reflection], what part of this outcome do you feel you have [ownership] over, and how can we keep it [accountable]?',
          vi: 'Nhìn lại qua [tự chiêm nghiệm], phần nào của kết quả này bạn thấy mình nắm [quyền làm chủ], và ta giữ [trách nhiệm giải trình] thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'ownership /ˈoʊ.nɚ.ʃɪp/ · accountable /əˈkaʊn.t̬ə.bəl/',
          ipa: '/ˈoʊ.nɚ.ʃɪp · əˈkaʊn.t̬ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu OH trong "ownership" và KOWN trong "accountable".',
            en: 'Stress OH in "ownership" and KOWN in "accountable."',
          },
          example: 'open-ended · ownership · accountable · self-reflection',
        },
      ],
      audioLines: [
        'Swap "Why did you miss this?" for open-ended prompts like "What got in the way of hitting this milestone?"',
        'Resist filling awkward silence immediately; give your colleague space for self-reflection.',
        'People defend plans they help create, which turns compliance into authentic ownership.',
        'Close every coaching session by agreeing how both sides stay accountable next week.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện chuyển 1 câu hỏi trách móc thành câu hỏi coaching mở.',
          en: 'Listen and rewrite one blaming "why" question into a constructive "what/how" coaching prompt.',
        },
      ],
      voicePromptEn: 'Through honest self-reflection and open-ended coaching, teammates build real ownership and stay accountable to their goals.',
      voicePromptVi: 'Qua sự tự chiêm nghiệm trung thực và câu hỏi coaching mở, cộng sự xây dựng tinh thần làm chủ thực sự và giữ vững trách nhiệm với mục tiêu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe thiết lập lộ trình cải thiện (PIP) rõ ràng & công bằng!',
        en: 'Day 4: Listening on fair, measurable PIP milestones!',
      },
    },
    {
      dayNumber: 4,
      slug: 'setting-clear-pip-milestones',
      title: {
        vi: 'Thiết lập lộ trình cải thiện (PIP) rõ ràng & công bằng',
        en: 'Setting Clear Improvement Milestones Without Demoralizing',
      },
      subtitle: {
        vi: 'milestone, measurable, performance improvement plan, check-in',
        en: 'Structure formal coaching plans with clarity, fairness, and weekly support',
      },
      goal: {
        vi: 'Nghe hiểu cách trao đổi kế hoạch cải thiện hiệu suất (PIP) minh bạch với các cột mốc đo lường được và buổi kiểm tra định kỳ.',
        en: 'Communicate formal Performance Improvement Plans fairly using measurable milestones and structured check-ins.',
      },
      intro: {
        vi: 'Kế hoạch cải thiện hiệu suất (PIP) thường bị xem là "án treo", nhưng khi được triển khai minh bạch và công bằng, đó là bản đồ rõ ràng nhất giúp nhân viên biết chính xác cần đạt gì để quay lại quỹ đạo. Hôm nay bạn luyện nghe buổi trao đổi PIP mẫu mực.',
        en: 'A Performance Improvement Plan often carries stigma, yet done fairly it gives an employee an unambiguous roadmap to succeed. Today you listen to a clear, respectful PIP conversation.',
      },
      vocab: [
        {
          en: 'milestone',
          ipa: '/ˈmaɪl.stoʊn/',
          vi: 'cột mốc tiến độ quan trọng',
          example: 'Each two-week milestone outlines exact deliverables and quality thresholds.',
          exampleVi: 'Mỗi cột mốc hai tuần nêu rõ sản phẩm bàn giao và ngưỡng chất lượng cụ thể.',
        },
        {
          en: 'measurable',
          ipa: '/ˈmeʒ.ɚ.ə.bəl/',
          vi: 'đo lường được bằng tiêu chí rõ ràng',
          example: 'Success criteria must be measurable rather than left to subjective impressions.',
          exampleVi: 'Tiêu chí thành công phải đo lường được thay vì để dựa vào cảm nhận chủ quan.',
        },
        {
          en: 'performance improvement plan',
          ipa: '/pɚˈfɔːr.məns ɪmˈpruːv.mənt plæn/',
          vi: 'kế hoạch cải thiện hiệu suất chính thức (PIP)',
          example: 'We designed this thirty-day performance improvement plan to give you structured support.',
          exampleVi: 'Chúng tôi thiết kế kế hoạch cải thiện hiệu suất 30 ngày này để hỗ trợ bạn có hệ thống.',
        },
        {
          en: 'check-in',
          ipa: '/ˈtʃek.ɪn/',
          vi: 'buổi rà soát, cập nhật nhanh định kỳ',
          example: 'Weekly check-ins ensure there are zero surprises at the end of the review window.',
          exampleVi: 'Các buổi kiểm tra hằng tuần đảm bảo không có bất ngờ nào vào cuối kỳ đánh giá.',
        },
      ],
      patterns: [
        {
          en: 'This [performance improvement plan] sets [measurable] thirty-day [milestones] backed by weekly [check-ins] so expectations stay crystal clear.',
          vi: '[Kế hoạch cải thiện hiệu suất] này đặt ra các [cột mốc] 30 ngày [đo lường được] kèm [buổi rà soát] hằng tuần để kỳ vọng luôn rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'measurable /ˈmeʒ.ɚ.ə.bəl/ · milestone /ˈmaɪl.stoʊn/',
          ipa: '/ˈmeʒ.ɚ.ə.bəl · ˈmaɪl.stoʊn/',
          tip: {
            vi: 'Đọc âm /ʒ/ êm ở "measurable" (MEZH-ər-ə-bəl), nhấn âm đầu MEZH.',
            en: 'Use a smooth /ʒ/ in "measurable" (MEZH-ər-ə-bəl), stressing MEZH.',
          },
          example: 'milestone · measurable · performance improvement plan · check-in',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Manager',
          text: 'I am putting a formal thirty-day performance improvement plan in place so our expectations are unmistakable.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Employee',
          text: 'To be honest, hearing "PIP" feels discouraging—does this mean the decision is already made?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Manager',
          text: 'Not at all. Every milestone is measurable, and we will hold weekly check-ins to remove blockers together.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Employee',
          text: 'Having clear metrics and weekly coaching makes the goal feel achievable.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe buổi trao đổi PIP và trả lời 3 câu hỏi kiểm tra hiểu đúng mục đích & cấu trúc kế hoạch.',
          en: 'Listen to the PIP conversation and complete the 3-question comprehension check.',
        },
      ],
      voicePromptEn: 'This performance improvement plan pairs measurable milestones with weekly check-ins so you have full clarity and support.',
      voicePromptVi: 'Kế hoạch cải thiện hiệu suất này kết hợp các cột mốc đo lường được với buổi rà soát hằng tuần để bạn có đầy đủ sự rõ ràng và hỗ trợ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Coaching nhân sự giỏi đang có dấu hiệu kiệt sức!',
        en: 'Day 5: Coaching high performers through burnout and boundaries!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn trao đổi về PIP và chọn đáp án đúng nhất.',
          en: 'Listen to the PIP discussion and select the best answer.',
        },
        items: [
          {
            id: 'w301d4-q1',
            audioText: 'I am putting a formal thirty-day performance improvement plan in place so our expectations are unmistakable.',
            question: {
              vi: 'Thời hạn kế hoạch cải thiện hiệu suất (PIP) được quản lý nêu ra là bao lâu?',
              en: 'How long is the formal Performance Improvement Plan?',
            },
            options: [
              'Fourteen days',
              'Thirty days',
              'Ninety days with no reviews',
              'Six months',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Quản lý nêu rõ đây là kế hoạch cải thiện hiệu suất 30 ngày (thirty-day PIP).',
              en: 'The manager specifies a formal thirty-day performance improvement plan.',
            },
          },
          {
            id: 'w301d4-q2',
            audioText: 'To be honest, hearing "PIP" feels discouraging—does this mean the decision is already made?',
            question: {
              vi: 'Nỗi lo chính của nhân viên khi nghe nhắc tới "PIP" là gì?',
              en: 'What is the employee’s immediate concern upon hearing "PIP"?',
            },
            options: [
              'They fear the termination decision has already been made',
              'They want more travel assignments',
              'They think the targets are too easy',
              'They prefer skipping weekly meetings',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhân viên lo ngại rằng quyết định cho nghỉ việc đã được chốt sẵn từ trước.',
              en: 'The employee worries the final outcome has already been predetermined.',
            },
          },
          {
            id: 'w301d4-q3',
            audioText: 'Not at all. Every milestone is measurable, and we will hold weekly check-ins to remove blockers together.',
            question: {
              vi: 'Quản lý cam kết hai cơ chế hỗ trợ nào để chứng minh kế hoạch công bằng?',
              en: 'What two safeguards does the manager commit to in order to keep the plan fair?',
            },
            options: [
              'Immediate bonus cuts and silent monitoring',
              'Measurable milestones and weekly check-ins to remove blockers',
              'Transferring all tasks to another department',
              'Eliminating written feedback completely',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Quản lý cam kết mọi cột mốc đều đo lường được và có buổi rà soát hằng tuần để cùng gỡ vướng mắc.',
              en: 'The manager commits to measurable milestones and weekly check-ins to clear blockers.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'coaching-high-potential-burnout',
      title: {
        vi: 'Coaching nhân sự giỏi đang có dấu hiệu kiệt sức',
        en: 'Coaching High Performers Through Burnout & Stretch Goals',
      },
      subtitle: {
        vi: 'burnout, sustainable, delegation, boundaries',
        en: 'Protect top talent from overcommitting while scaling their leadership',
      },
      goal: {
        vi: 'Nhận diện dấu hiệu kiệt sức (burnout) ở nhân sự xuất sắc và hướng dẫn họ ủy quyền (delegation) cùng ranh giới công việc bền vững.',
        en: 'Coach top performers to adopt sustainable pacing, delegation, and healthy boundaries.',
      },
      intro: {
        vi: 'Không phải buổi coaching nào cũng dành cho người yếu; nhiều nhân viên giỏi nhất lại sa sút vì ôm đồm quá sức. Hôm nay bạn tổng hợp tuần 301 bằng nghệ thuật coaching bảo vệ năng lượng bền vững.',
        en: 'Sensitive coaching is not only for underperformance—top performers often burn out from saying yes to everything. Today you synthesize Week 301 by coaching sustainable impact.',
      },
      vocab: [
        {
          en: 'burnout',
          ipa: '/ˈbɜːrn.aʊt/',
          vi: 'tình trạng kiệt sức về thể chất lẫn tinh thần do quá tải kéo dài',
          example: 'Early signs of burnout often look like rising cynicism and missed small details.',
          exampleVi: 'Dấu hiệu sớm của kiệt sức thường biểu hiện qua thái độ hoài nghi tăng lên và hay sót các chi tiết nhỏ.',
        },
        {
          en: 'sustainable',
          ipa: '/səˈsteɪ.nə.bəl/',
          vi: 'bền vững, có thể duy trì lâu dài',
          example: 'Heroic late nights are not a sustainable operating model for a senior lead.',
          exampleVi: 'Những đêm thức khuya "gánh team" không phải là mô hình vận hành bền vững cho một trưởng nhóm.',
        },
        {
          en: 'delegation',
          ipa: '/ˌdel.əˈɡeɪ.ʃən/',
          vi: 'sự ủy quyền, phân giao công việc cho cấp dưới hoặc đồng đội',
          example: 'Stronger delegation multiplies team output while freeing you for strategic work.',
          exampleVi: 'Ủy quyền tốt hơn giúp nhân rộng sản lượng cả nhóm đồng thời giải phóng bạn cho việc chiến lược.',
        },
        {
          en: 'boundaries',
          ipa: '/ˈbaʊn.dɚ.iz/',
          vi: 'ranh giới lành mạnh giữa công việc và nghỉ ngơi / phạm vi trách nhiệm',
          example: 'Respecting clear boundaries helps high achievers stay sharp quarter after quarter.',
          exampleVi: 'Tôn trọng các ranh giới rõ ràng giúp những người xuất sắc giữ được phong độ sắc bén qua từng quý.',
        },
      ],
      patterns: [
        {
          en: 'To prevent [burnout] and keep your impact [sustainable], what work needs [delegation] and stronger [boundaries] this month?',
          vi: 'Để ngăn [kiệt sức] và giữ tác động của bạn [bền vững], phần việc nào cần [ủy quyền] và thiết lập [ranh giới] chặt hơn trong tháng này?',
        },
      ],
      pronunciation: [
        {
          sound: 'sustainable /səˈsteɪ.nə.bəl/ · delegation /ˌdel.əˈɡeɪ.ʃən/',
          ipa: '/səˈsteɪ.nə.bəl · ˌdel.əˈɡeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm STAY trong "sustainable" và GAY trong "delegation".',
            en: 'Stress STAY in "sustainable" and GAY in "delegation."',
          },
          example: 'burnout · sustainable · delegation · boundaries',
        },
      ],
      audioLines: [
        'High performers rarely ask for help until burnout already erodes their enthusiasm.',
        'Coach them to treat delegation as a growth opportunity for junior peers, not a loss of control.',
        'Model healthy boundaries yourself by clarifying which urgent pings can wait until morning.',
        'Sustainable pacing keeps top talent thriving across multi-year leadership journeys.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 phút coaching nhân sự giỏi cách nói "không" khéo léo và ủy quyền.',
          en: 'Listen and record a 1-minute coaching reflection on delegation and sustainable boundaries.',
        },
      ],
      voicePromptEn: 'Protecting clear boundaries and practicing smart delegation will prevent burnout and make your leadership impact sustainable.',
      voicePromptVi: 'Bảo vệ ranh giới rõ ràng và thực hành ủy quyền thông minh sẽ ngăn kiệt sức và giúp tầm ảnh hưởng lãnh đạo của bạn bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ phản hồi nhạy cảm & Coaching!',
        en: 'Day 6: 8-second Speed Drill on sensitive reviews & coaching!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week301-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phản hồi nhạy cảm & Coaching nhân sự',
        en: 'Speed Drill: Sensitive Reviews & Coaching',
      },
      subtitle: {
        vi: 'receptive, reframe, actionable, supportive',
        en: 'Navigate emotional reactions and set clear next steps in 8 seconds',
      },
      goal: {
        vi: 'Xử lý nhanh trong 8 giây các phản ứng cảm xúc (tự ái, phòng thủ, lo lắng) trong buổi đánh giá nhân sự.',
        en: 'De-escalate emotional reactions and steer review conversations constructively within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill cuối cùng của chặng 5 tuần! Bạn có 8 giây để đáp lại các tình huống khó khi góp ý nhân sự mà vẫn giữ sự điềm tĩnh và tôn trọng.',
        en: 'Final Speed Drill of this 5-week block! You have 8 seconds per scenario to handle defensive or anxious reactions with calm coaching poise.',
      },
      vocab: [
        {
          en: 'receptive',
          ipa: '/rɪˈsep.tɪv/',
          vi: 'cởi mở tiếp thu, sẵn sàng lắng nghe',
          example: 'People stay far more receptive when you cite specific facts rather than broad judgments.',
          exampleVi: 'Mọi người giữ thái độ cởi mở tiếp thu hơn nhiều khi bạn dẫn chứng cụ thể thay vì phán xét chung chung.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'định khung lại góc nhìn theo hướng tích cực, thực tế',
          example: 'Let us reframe this setback as data about which workflow needs redesigning.',
          exampleVi: 'Hãy định khung lại trục trặc này như dữ liệu cho thấy quy trình nào cần thiết kế lại.',
        },
        {
          en: 'actionable',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          vi: 'cụ thể, có thể bắt tay vào thực hiện ngay',
          example: 'Every review should end with two actionable habits for the following Monday.',
          exampleVi: 'Mọi buổi đánh giá nên khép lại bằng hai thói quen cụ thể có thể làm ngay từ thứ Hai tới.',
        },
        {
          en: 'supportive',
          ipa: '/səˈpɔːr.tɪv/',
          vi: 'đồng hành, nâng đỡ',
          example: 'Clear standards and a supportive tone are strongest when delivered side by side.',
          exampleVi: 'Tiêu chuẩn rõ ràng và giọng điệu nâng đỡ phát huy sức mạnh nhất khi đi song hành cùng nhau.',
        },
      ],
      patterns: [
        {
          en: 'Let us [reframe] this feedback into two [actionable] habits while keeping our weekly check-ins deeply [supportive].',
          vi: 'Hãy [định khung lại] góp ý này thành hai thói quen [cụ thể dễ làm] trong khi giữ các buổi rà soát tuần thật [nâng đỡ].',
        },
      ],
      pronunciation: [
        {
          sound: 'receptive /rɪˈsep.tɪv/ · actionable /ˈæk.ʃən.ə.bəl/',
          ipa: '/rɪˈsep.tɪv · ˈæk.ʃən.ə.bəl/',
          tip: {
            vi: 'Nhấn âm SEP trong "receptive" và AK trong "actionable".',
            en: 'Stress SEP in "receptive" and AK in "actionable."',
          },
          example: 'receptive · reframe · actionable · supportive',
        },
      ],
      audioLines: [
        'When emotions rise in a 1:1, slow your pace and validate feelings without retreating from facts.',
        'Reframe past misses as solvable systems issues rather than permanent personal flaws.',
        'Keep coaching goals actionable enough to test within seven days.',
        'Answer all three Speed Drill prompts cleanly within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây với tông giọng ấm áp, vững vàng.',
          en: 'Complete all 3 Speed Drill responses in 8 seconds with calm, supportive authority.',
        },
      ],
      voicePromptEn: 'Reframing tough feedback into actionable weekly habits keeps teammates receptive and supported.',
      voicePromptVi: 'Việc định khung lại góp ý khó nghe thành các thói quen hằng tuần cụ thể giúp đồng đội luôn cởi mở tiếp thu và cảm thấy được nâng đỡ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai buổi đánh giá hiệu suất nhạy cảm 1:1!',
        en: 'Day 7: Role-play conducting a sensitive 1:1 performance review!',
      },
      speedDrill: [
        {
          id: 'w301-sd1',
          promptEn: 'An employee becomes defensive and says, "You just do not like my working style!" Respond calmly.',
          promptVi: 'Nhân viên tự ái nói: "Anh/chị chỉ là không thích phong cách làm việc của tôi thôi!" Hãy đáp bình tĩnh.',
          sampleAnswerEn: 'This is not about personality—let us stay objective and review two observable client handoffs where deadlines slipped.',
          sampleAnswerVi: 'Dùng "objective" và "observable" để đưa về dữ kiện cụ thể.',
          targetSeconds: 8,
        },
        {
          id: 'w301-sd2',
          promptEn: 'Instead of telling a struggling teammate exactly what to fix, ask one coaching question to spark ownership.',
          promptVi: 'Thay vì chỉ đạo từng bước, hãy đặt một câu hỏi coaching mở để đồng đội tự nhận trách nhiệm.',
          sampleAnswerEn: 'Looking back at last sprint, what single workflow change do you feel you have ownership over to prevent delays?',
          sampleAnswerVi: 'Dùng câu hỏi mở bắt đầu bằng "What..." và từ khóa "ownership".',
          targetSeconds: 8,
        },
        {
          id: 'w301-sd3',
          promptEn: 'A star performer looks exhausted and insists on taking on another major project. Coach them gently.',
          promptVi: 'Một nhân viên xuất sắc trông kiệt sức nhưng vẫn đòi ôm thêm dự án lớn. Hãy coaching nhẹ nhàng.',
          sampleAnswerEn: 'I value your drive, yet protecting boundaries through smart delegation keeps your impact sustainable and prevents burnout.',
          sampleAnswerVi: 'Dùng "boundaries", "delegation", "sustainable", và "burnout".',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week301-roleplay',
      title: {
        vi: 'Nhập vai: Buổi đánh giá hiệu suất nhạy cảm 1:1',
        en: 'Role-Play: Conducting a Sensitive 1:1 Performance Review',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Chuyên viên cao cấp Jordan',
        en: '6-turn coaching and performance review with Senior Specialist Jordan',
      },
      goal: {
        vi: 'Thực hành trọn vẹn một buổi review 1:1 khó: tách biệt hành vi khỏi con người, nói thẳng đầy thấu cảm, đặt câu hỏi coaching và chốt cam kết.',
        en: 'Lead a complete 1:1 sensitive review uniting objective facts, radical candor, coaching prompts, and clear commitments.',
      },
      intro: {
        vi: 'Jordan từng là nhân sự rất tốt, nhưng hai tháng qua liên tục trễ hạn bàn giao liên phòng ban và phản ứng phòng thủ khi bị nhắc. Hôm nay bạn trực tiếp chủ trì buổi 1:1 nhạy cảm để giúp Jordan xoay chuyển tình thế.',
        en: 'Jordan has strong talent, yet over the past two months missed cross-team handoffs and reacted defensively to feedback. Today you lead a sensitive 1:1 to spark a genuine turnaround.',
      },
      vocab: [
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'chiều hướng, quỹ đạo hiệu suất hiện tại',
          example: 'Our goal today is shifting your performance trajectory back toward promotion readiness.',
          exampleVi: 'Mục tiêu hôm nay là đưa quỹ đạo hiệu suất của bạn trở lại đúng hướng sẵn sàng thăng tiến.',
        },
        {
          en: 'turnaround',
          ipa: '/ˈtɜːrn.ə.raʊnd/',
          vi: 'sự xoay chuyển, bứt phá cải thiện ngoạn mục',
          example: 'With clear milestones and weekly coaching, she achieved a remarkable turnaround in six weeks.',
          exampleVi: 'Với cột mốc rõ ràng và coaching hằng tuần, cô ấy đã tạo ra sự xoay chuyển ấn tượng chỉ trong sáu tuần.',
        },
        {
          en: 'support system',
          ipa: '/səˈpɔːrt ˈsɪs.təm/',
          vi: 'hệ thống / mạng lưới hỗ trợ đi kèm',
          example: 'Pairing clear accountability with a reliable support system makes high expectations fair.',
          exampleVi: 'Kết hợp trách nhiệm rõ ràng với hệ thống hỗ trợ đáng tin cậy khiến kỳ vọng cao trở nên công bằng.',
        },
        {
          en: 'commitment',
          ipa: '/kəˈmɪt.mənt/',
          vi: 'cam kết hành động cụ thể',
          example: 'Jordan closed the review with a written commitment to forty-eight-hour draft handoffs.',
          exampleVi: 'Jordan khép lại buổi đánh giá bằng cam kết bằng văn bản về việc bàn giao bản nháp trước 48 giờ.',
        },
      ],
      patterns: [
        {
          en: 'I believe in your [turnaround]—pair your [commitment] on measurable milestones with my [support system] every Friday.',
          vi: 'Tôi tin vào [sự xoay chuyển] của bạn—hãy kết hợp [cam kết] ở các cột mốc đo lường được với [hệ thống hỗ trợ] của tôi mỗi thứ Sáu.',
        },
      ],
      pronunciation: [
        {
          sound: 'turnaround /ˈtɜːrn.ə.raʊnd/ · commitment /kəˈmɪt.mənt/',
          ipa: '/ˈtɜːrn.ə.raʊnd · kəˈmɪt.mənt/',
          tip: {
            vi: 'Nhấn âm đầu TURN trong "turnaround" và MIT trong "commitment".',
            en: 'Stress TURN in "turnaround" and MIT in "commitment."',
          },
          example: 'trajectory · turnaround · support system · commitment',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Manager',
          text: 'Thanks for meeting, Jordan. Because I value your growth, I want to use radical candor today.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Jordan',
          text: 'Honestly, I feel like people are picking on my style lately—it makes me pretty defensive.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Manager',
          text: 'Let us keep this objective and focus on two observable handoff delays rather than personal labels.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Jordan',
          text: 'Fair point. Looking back, saying yes to extra ad-hoc work left me stretched too thin.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Manager',
          text: 'Great self-reflection. What measurable commitment can we set for weekly check-ins to spark a turnaround?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Jordan',
          text: 'I will share draft specs forty-eight hours early and use you as a support system to protect boundaries.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Jordan và tự đánh giá khả năng cân bằng giữa thẳng thắn và thấu cảm.',
          en: 'Complete all 6 turns with Jordan, balancing directness, coaching questions, and warmth.',
        },
      ],
      voicePromptEn: 'I believe in your turnaround—let us pair clear weekly commitments with a strong support system starting Monday.',
      voicePromptVi: 'Tôi tin vào sự xoay chuyển của bạn—hãy kết hợp các cam kết hằng tuần rõ ràng với hệ thống hỗ trợ vững chắc bắt đầu từ thứ Hai.',
      nextDayTeaser: {
        vi: 'Hoàn thành chặng B2→C1 Tuần 297–301! Chuyển sang chặng tiếp theo về chiến lược điều hành cấp cao!',
        en: 'Weeks 297–301 complete! Ready for the next C1 executive leadership block!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi đánh giá hiệu suất nhạy cảm 1:1 với Jordan nhằm tháo gỡ tâm lý phòng thủ và thiết lập kế hoạch cải thiện.',
          en: 'Sensitive 1:1 performance review with Senior Specialist Jordan to overcome defensiveness and co-create a turnaround plan.',
        },
        partnerName: 'Jordan (Senior Specialist)',
        learnerRole: 'People Manager',
        lines: [
          {
            speaker: 'partner',
            en: 'Look, before we start, I feel like Marketing has been unfairly blaming me lately—I have been working late every night.',
            vi: 'Này, trước khi bắt đầu, tôi thấy bên Marketing dạo này cứ đổ lỗi bất công cho tôi—tôi đã làm muộn mỗi tối rồi.',
          },
          {
            speaker: 'learner',
            en: 'I hear your frustration, Jordan, and I appreciate your effort. In the spirit of radical candor, let us keep this objective and examine two observable handoff delays rather than blaming personalities.',
            vi: 'Tôi hiểu sự bức xúc của bạn, Jordan, và ghi nhận nỗ lực của bạn. Trên tinh thần thẳng thắn chân thành, hãy giữ trao đổi thật khách quan và xem xét hai lần trễ bàn giao quan sát được thay vì đổ lỗi cá nhân.',
            hint: {
              vi: 'Dùng "radical candor", "objective", và "observable".',
              en: 'Use "radical candor", "objective", and "observable."',
            },
          },
          {
            speaker: 'partner',
            en: 'Okay, seeing those two specific dates helps lower my defensiveness. Honestly, I kept saying yes to ad-hoc requests and lost track of the main deliverables.',
            vi: 'Được rồi, nhìn đúng hai ngày cụ thể đó giúp tôi bớt phòng thủ hơn. Thật lòng là tôi cứ nhận thêm việc phát sinh nên bị trôi mất đầu việc chính.',
          },
          {
            speaker: 'learner',
            en: 'That is strong self-reflection—spotting that blind spot is half the battle. Looking ahead, what boundaries or delegation steps do you feel real ownership over?',
            vi: 'Đó là sự tự chiêm nghiệm rất tốt—nhận ra điểm mù đó đã thắng một nửa rồi. Hướng tới phía trước, bạn thấy mình chủ động nắm quyền kiểm soát với ranh giới hoặc bước ủy quyền nào?',
            hint: {
              vi: 'Dùng "self-reflection", "blind spot", "boundaries", và "ownership".',
              en: 'Use "self-reflection", "blind spot", "boundaries", and "ownership."',
            },
          },
          {
            speaker: 'partner',
            en: 'I need to route ad-hoc requests through intake instead of absorbing them quietly. Do you think we can turn my trajectory around before Q4 calibration?',
            vi: 'Tôi cần điều hướng các yêu cầu phát sinh qua quy trình tiếp nhận thay vì tự ôm âm thầm. Bạn có nghĩ ta có thể đảo ngược quỹ đạo của tôi trước kỳ đánh giá Q4 không?',
          },
          {
            speaker: 'learner',
            en: 'Absolutely—I believe in your turnaround. Let us formalize two measurable milestones with weekly check-ins so you have a clear support system behind your commitment.',
            vi: 'Chắc chắn rồi—tôi tin vào sự xoay chuyển của bạn. Hãy chốt hai cột mốc đo lường được kèm buổi rà soát hằng tuần để bạn có hệ thống hỗ trợ rõ ràng sau cam kết của mình.',
            hint: {
              vi: 'Dùng "turnaround", "measurable", "check-ins", "support system", và "commitment".',
              en: 'Use "turnaround", "measurable", "check-ins", "support system", and "commitment."',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_297_TO_301: LessonDay[] = [
  ...WEEK_297,
  ...WEEK_298,
  ...WEEK_299,
  ...WEEK_300,
  ...WEEK_301,
];
