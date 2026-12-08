import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_417 = buildWeekLessons({
  weekNumber: 417,
  level: 'Level B2→C1',
  weekTitleVi: 'Thi thử Nói C1 toàn phần (Part 1–4 chuẩn quốc tế)',
  weekTitleEn: 'Full C1 Mock Speaking Exam (Parts 1–4)',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-speaking-part1-abstract-warmup',
      title: {
        vi: 'Thi thử Nói C1 Part 1: Phỏng vấn mở rộng & Trả lời ngẫu hứng',
        en: 'C1 Speaking Part 1: Extended Interview & Spontaneous Warm-Up',
      },
      subtitle: {
        vi: 'elaborate, gravitate toward, off the cuff, intrinsic',
        en: 'Turn routine warm-up questions into poised, C1-grade responses',
      },
      goal: {
        vi: 'Mở rộng câu trả lời Part 1 tự nhiên với lý do sâu sắc và từ vựng học thuật vừa tầm thay vì trả lời cụt ngủn.',
        en: 'Expand Part 1 interview answers smoothly with nuanced reasons and natural C1 lexis.',
      },
      intro: {
        vi: 'Ở phần thi Nói C1 Part 1, giám khảo không chỉ kiểm tra thông tin cá nhân mà quan sát phản xạ tự nhiên, độ đa dạng từ vựng và khả năng mở rộng ý ngay lập tức. Hôm nay bạn luyện làm chủ bốn cụm từ cốt lõi để biến câu hỏi quen thuộc thành màn khởi động ấn tượng.',
        en: 'In C1 Speaking Part 1, examiners assess spontaneity, lexical range, and natural elaboration from the very first question. Today you master four versatile expressions to elevate everyday interview topics effortlessly.',
      },
      vocab: [
        {
          en: 'elaborate',
          ipa: '/ɪˈlæb.ə.reɪt/',
          vi: 'triển khai chi tiết hơn, nói rõ thêm',
          example: 'Rather than stopping at one sentence, strong C1 candidates elaborate with a concrete personal illustration.',
          exampleVi: 'Thay vì dừng lại ở một câu, thí sinh C1 vững vàng thường triển khai thêm bằng một ví dụ cá nhân cụ thể.',
        },
        {
          en: 'gravitate toward',
          ipa: '/ˈɡræv.ə.teɪt təˈwɔːrd/',
          vi: 'có xu hướng nghiêng về, bị thu hút về phía',
          example: 'Whenever I have an unscheduled afternoon, I tend to gravitate toward long-form documentary podcasts.',
          exampleVi: 'Mỗi khi có một buổi chiều trống lịch, tôi thường có xu hướng tìm nghe các podcast tài liệu chuyên sâu.',
        },
        {
          en: 'off the cuff',
          ipa: '/ˌɔːf ðə ˈkʌf/',
          vi: 'ứng biến ngay lập tức, không chuẩn bị trước',
          example: 'Speaking off the cuff without sounding rushed signals genuine fluency to an examiner.',
          exampleVi: 'Nói ứng biến ngay mà không có vẻ vội vã là dấu hiệu của sự trôi chảy thực thụ trước giám khảo.',
        },
        {
          en: 'intrinsic',
          ipa: '/ɪnˈtrɪn.zɪk/',
          vi: 'nội tại, thuộc về bản chất bên trong',
          example: 'For me, the intrinsic appeal of learning languages lies in accessing perspectives firsthand.',
          exampleVi: 'Với tôi, sức hút tự thân của việc học ngoại ngữ nằm ở khả năng tiếp cận trực tiếp các góc nhìn mới.',
        },
      ],
      patterns: [
        {
          en: 'Speaking [off the cuff], I usually [gravitate toward] projects with [intrinsic] value—let me [elaborate] briefly with an example.',
          vi: 'Nói [ứng biến ngay] thì tôi thường [nghiêng về] những dự án có giá trị [tự thân]—để tôi [nói rõ thêm] ngắn gọn bằng một ví dụ.',
          note: {
            vi: 'Đặt cụm mở đầu ngắn giúp bạn có thêm 1–2 giây định hình ý mà vẫn giữ nhịp nói tự nhiên.',
            en: 'Opening with a natural framing phrase buys a second to organize your thought without hesitating.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'elaborate (v) /ɪˈlæb.ə.reɪt/ · intrinsic /ɪnˈtrɪn.zɪk/',
          ipa: '/ɪˈlæb.ə.reɪt · ɪnˈtrɪn.zɪk/',
          tip: {
            vi: 'Động từ "elaborate" đọc đuôi /-eɪt/ rõ ràng, khác với tính từ /-ət/; nhấn âm 2 LAB và TRIN.',
            en: 'Pronounce verb "elaborate" with a full /-eɪt/ ending (not /-ət/), stressing LAB and TRIN.',
          },
          example: 'elaborate · gravitate toward · off the cuff · intrinsic',
        },
      ],
      audioLines: [
        'Part One sets the tone for your entire C1 speaking test before deeper tasks begin.',
        'When asked about habits or career goals, gravitate toward specific motives rather than vague clichés.',
        'If an unfamiliar question catches you off the cuff, buy thinking time smoothly and elaborate with one crisp example.',
        'Highlighting intrinsic motivation immediately signals mature, reflective English.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, sau đó trả lời thử hai câu hỏi Part 1 về thói quen đọc sách và định hướng nghề nghiệp trong 30 giây mỗi câu.',
          en: 'Listen to the 4 lines, then record 30-second Part 1 answers about your reading habits and career direction.',
        },
      ],
      voicePromptEn: 'Speaking off the cuff, I gravitate toward roles with intrinsic purpose, and I would be glad to elaborate.',
      voicePromptVi: 'Nói ứng biến ngay thì tôi có xu hướng chọn những vai trò mang ý nghĩa tự thân, và tôi rất sẵn lòng nói rõ thêm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Part 2 — So sánh ảnh & suy đoán tinh tế (kèm bài nghe kiểm tra)!',
        en: 'Day 2: Part 2 — Comparing visuals & cautious speculation (with a C1 listening quiz)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-speaking-part2-comparing-speculating',
      title: {
        vi: 'Thi thử Nói C1 Part 2: So sánh đối chiếu & Suy đoán có căn cứ',
        en: 'C1 Speaking Part 2: Contrasting Visuals & Measured Speculation',
      },
      subtitle: {
        vi: 'juxtaposition, compelling, by the same token, tentatively',
        en: 'Move beyond describing objects to interpreting tension and intent',
      },
      goal: {
        vi: 'Thực hiện bài nói độc thoại 1 phút Part 2 theo cấu trúc so sánh sắc nét và suy đoán chừng mực.',
        en: 'Deliver a tightly structured 1-minute Part 2 comparison using measured speculative language.',
      },
      intro: {
        vi: 'Sai lầm phổ biến ở Part 2 là mô tả từng chi tiết rời rạc trong ảnh mà quên so sánh và suy đoán câu chuyện phía sau. Giám khảo C1 muốn nghe bạn đặt hai bối cảnh cạnh nhau, dùng ngôn ngữ suy đoán thận trọng và chốt nhận xét súc tích trong đúng 60 giây.',
        en: 'A common Part 2 trap is cataloging visual details instead of comparing themes and speculating intelligently. C1 examiners reward concise contrast, cautious inference, and disciplined 60-second pacing.',
      },
      vocab: [
        {
          en: 'juxtaposition',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          vi: 'sự đặt cạnh nhau để làm nổi bật tương phản',
          example: 'The juxtaposition of a bustling coworking hub and a solitary forest cabin underscores contrasting work cultures.',
          exampleVi: 'Sự đặt cạnh nhau giữa không gian làm việc chung nhộn nhịp và căn nhà gỗ biệt lập làm nổi bật hai văn hóa làm việc trái ngược.',
        },
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'thuyết phục mạnh mẽ, lôi cuốn',
          example: 'The first image offers a more compelling illustration of community resilience under pressure.',
          exampleVi: 'Bức ảnh đầu tiên mang lại minh họa thuyết phục hơn về sức bền cộng đồng trước áp lực.',
        },
        {
          en: 'by the same token',
          ipa: '/baɪ ðə seɪm ˈtoʊ.kən/',
          vi: 'theo cùng lẽ đó, tương tự như vậy',
          example: 'Remote autonomy boosts focus; by the same token, prolonged isolation can erode spontaneous collaboration.',
          exampleVi: 'Sự tự chủ từ xa giúp tăng tập trung; theo cùng lẽ đó, sự cô lập kéo dài có thể làm mòn hợp tác tự phát.',
        },
        {
          en: 'tentatively',
          ipa: '/ˈten.tə.tɪv.li/',
          vi: 'một cách thận trọng, mang tính giả định bước đầu',
          example: 'Judging by their relaxed posture, one might tentatively infer that the negotiation ended amicably.',
          exampleVi: 'Nhìn từ tư thế thư giãn của họ, ta có thể suy đoán một cách thận trọng rằng cuộc đàm phán đã khép lại êm đẹp.',
        },
      ],
      patterns: [
        {
          en: 'The [juxtaposition] here is striking: while image A highlights speed, [by the same token] image B makes a [compelling] case for patience.',
          vi: 'Sự [đối chiếu cạnh nhau] ở đây rất ấn tượng: trong khi ảnh A nhấn mạnh tốc độ, [theo cùng lẽ đó] ảnh B lại đưa ra lập luận [thuyết phục] cho sự kiên nhẫn.',
        },
      ],
      pronunciation: [
        {
          sound: 'juxtaposition /ˌdʒʌk.stə.pəˈzɪʃ.ən/ · tentatively /ˈten.tə.tɪv.li/',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən · ˈten.tə.tɪv.li/',
          tip: {
            vi: 'Nhấn âm ZISH trong "juxtaposition" và âm đầu TEN trong "tentatively".',
            en: 'Stress ZISH in "juxtaposition" and TEN in "tentatively".',
          },
          example: 'juxtaposition · compelling · by the same token · tentatively',
        },
      ],
      audioLines: [
        'In Part Two, avoid listing what each person is wearing and focus straightaway on thematic contrast.',
        'Point out the juxtaposition between the two settings before speculating on how the participants might feel.',
        'Using adverbs like tentatively keeps your hypotheses credible rather than overly certain.',
        'By the same token, closing with a clear evaluative takeaway leaves a compelling final impression.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio mẫu, hoàn thành bài kiểm tra nghe 3 câu và luyện nói so sánh 1 phút về hai môi trường học tập khác nhau.',
          en: 'Listen to the passage, complete the 3-item quiz, and record a 1-minute comparison of two contrasting study environments.',
        },
      ],
      voicePromptEn: 'While the juxtaposition highlights convenience versus depth, one might tentatively argue both environments serve compelling purposes.',
      voicePromptVi: 'Trong khi sự đối chiếu làm nổi bật tính tiện lợi đối lập chiều sâu, ta có thể lập luận thận trọng rằng cả hai môi trường đều phục vụ mục đích thuyết phục.',
      nextDayTeaser: {
        vi: 'Ngày 3: Part 3 — Thảo luận tương tác, thương lượng và chốt đồng thuận!',
        en: 'Day 3: Part 3 — Interactive negotiation & reaching reasoned consensus!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe nhận xét về chiến lược thi Part 2 và chọn đáp án chính xác nhất.',
          en: 'Listen to the C1 Part 2 examiner commentary and choose the best option.',
        },
        items: [
          {
            id: 'w417-d2-q1',
            audioText: 'In Part Two, avoid listing what each person is wearing and focus straightaway on thematic contrast.',
            question: {
              vi: 'Theo đoạn nghe, thí sinh cần tránh lỗi gì ở Part 2?',
              en: 'What habit does the speaker advise candidates to avoid in Part Two?',
            },
            options: [
              'Using speculative adverbs when interpreting feelings',
              'Listing minor visual details instead of comparing themes',
              'Finishing the turn with an evaluative summary',
              'Linking two contrasting environments together',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói khuyên tránh liệt kê chi tiết bề mặt (như trang phục) mà hãy tập trung ngay vào tương phản chủ đề.',
              en: 'The speaker warns against listing clothing or surface details instead of addressing thematic contrast.',
            },
          },
          {
            id: 'w417-d2-q2',
            audioText: 'Using adverbs like tentatively keeps your hypotheses credible rather than overly certain.',
            question: {
              vi: 'Từ "tentatively" giúp bài suy đoán đạt hiệu quả gì?',
              en: 'Why does the speaker recommend adverbs like "tentatively"?',
            },
            options: [
              'They shorten the response under thirty seconds',
              'They prove the speaker witnessed the scene firsthand',
              'They keep interpretations credible without overstating certainty',
              'They eliminate the need for comparative language',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Tentatively" thể hiện sự suy đoán chừng mực, giúp giả thuyết đáng tin cậy hơn thay vì khẳng định quá đà.',
              en: '"Tentatively" signals measured hedging so hypotheses remain realistic and credible.',
            },
          },
          {
            id: 'w417-d2-q3',
            audioText: 'By the same token, closing with a clear evaluative takeaway leaves a compelling final impression.',
            question: {
              vi: 'Điều gì giúp phần kết bài nói 1 phút trở nên ấn tượng?',
              en: 'What creates a strong closing impression in the 1-minute talk?',
            },
            options: [
              'Repeating the examiner’s prompt word for word',
              'Ending abruptly when the timer rings',
              'Delivering a clear evaluative takeaway',
              'Introducing a third unrelated scenario',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Khép lại bằng một nhận định đánh giá rõ ràng tạo ấn tượng thuyết phục cho giám khảo.',
              en: 'Closing with a crisp evaluative takeaway leaves a compelling final impression.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-speaking-part3-collaborative-negotiation',
      title: {
        vi: 'Thi thử Nói C1 Part 3: Thảo luận cặp đôi & Chốt đồng thuận',
        en: 'C1 Speaking Part 3: Collaborative Task & Negotiating Consensus',
      },
      subtitle: {
        vi: 'trade-off, consensus, feasible, weigh up',
        en: 'Balance turn-taking, challenge politely, and converge on a joint choice',
      },
      goal: {
        vi: 'Dẫn dắt và tương tác hai chiều mượt mà ở Part 3 bằng cách cân nhắc đánh đổi và đi tới đồng thuận có lý lẽ.',
        en: 'Navigate two-way Part 3 discussions by weighing trade-offs and building reasoned consensus.',
      },
      intro: {
        vi: 'Part 3 đánh giá khả năng tương tác thực thụ: bạn không được độc thoại hay cắt lời bạn thi thô bạo. Hôm nay bạn luyện ngôn ngữ cân nhắc được–mất (trade-off), đánh giá tính khả thi và mời bạn cùng thi chốt quyết định chung.',
        en: 'Part 3 tests authentic interaction—neither monopolizing the floor nor passively agreeing. Today you practice weighing trade-offs, testing feasibility, and guiding a partner smoothly toward consensus.',
      },
      vocab: [
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi giữa hai lợi ích hoặc yếu tố cạnh tranh nhau',
          example: 'Every public policy involves a trade-off between rapid rollout and thorough oversight.',
          exampleVi: 'Mọi chính sách công đều đòi hỏi sự đánh đổi giữa triển khai nhanh và giám sát chặt chẽ.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung của cả nhóm',
          example: 'Even when we disagree initially, reaching a pragmatic consensus within two minutes is essential.',
          exampleVi: 'Ngay cả khi ban đầu bất đồng, việc đạt được đồng thuận thực tế trong hai phút vẫn rất thiết yếu.',
        },
        {
          en: 'feasible',
          ipa: '/ˈfiː.zə.bəl/',
          vi: 'khả thi, có thể thực hiện được trong thực tế',
          example: 'Subsidizing urban rail is ambitious, yet it remains financially feasible if phased over five years.',
          exampleVi: 'Trợ giá đường sắt đô thị rất tham vọng nhưng vẫn khả thi về tài chính nếu chia lộ trình năm năm.',
        },
        {
          en: 'weigh up',
          ipa: '/weɪ ʌp/',
          vi: 'cân nhắc kỹ lưỡng mặt lợi và hại trước khi quyết định',
          example: 'Before committing to one option, let us weigh up both short-term costs and long-term impact.',
          exampleVi: 'Trước khi chốt một phương án, hãy cùng cân nhắc cả chi phí ngắn hạn lẫn tác động dài hạn.',
        },
      ],
      patterns: [
        {
          en: 'If we [weigh up] the [trade-offs], which option strikes you as the most [feasible] foundation for [consensus]?',
          vi: 'Nếu chúng ta [cân nhắc] các [sự đánh đổi], phương án nào bạn thấy là nền tảng [khả thi] nhất để đạt [đồng thuận]?',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · feasible /ˈfiː.zə.bəl/',
          ipa: '/kənˈsen.səs · ˈfiː.zə.bəl/',
          tip: {
            vi: 'Nhấn âm 2 SEN trong "consensus" và âm đầu FEE trong "feasible" (âm /z/ rõ ở giữa).',
            en: 'Stress SEN in "consensus" and FEE in "feasible" with a voiced /z/.',
          },
          example: 'trade-off · consensus · feasible · weigh up',
        },
      ],
      audioLines: [
        'Strong Part Three partners listen actively and build directly on what the other speaker just said.',
        'Instead of endorsing every prompt equally, weigh up the practical trade-offs of two or three choices.',
        'Ask whether a proposal is genuinely feasible before inviting your partner to compare alternatives.',
        'Even if you keep minor reservations, arriving at a clear consensus closes the task cleanly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm lời mời thảo luận và câu chốt đồng thuận cho đề tài "Cách giảm ùn tắc giao thông đô thị".',
          en: 'Listen to the 4 lines, then record an opening prompt and a consensus-building wrap-up on reducing urban congestion.',
        },
      ],
      voicePromptEn: 'Once we weigh up the budget trade-off, expanding evening transit seems the most feasible path to consensus.',
      voicePromptVi: 'Khi cân nhắc sự đánh đổi ngân sách, mở rộng giao thông buổi tối có vẻ là hướng khả thi nhất để đạt đồng thuận.',
      nextDayTeaser: {
        vi: 'Ngày 4: Part 4 — Thảo luận trừu tượng & Bảo vệ lập trường có chiều sâu!',
        en: 'Day 4: Part 4 — Abstract follow-up questions & nuanced argumentation!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-speaking-part4-abstract-discussion',
      title: {
        vi: 'Thi thử Nói C1 Part 4: Lập luận trừu tượng & Phân tích hệ thống',
        en: 'C1 Speaking Part 4: Abstract Follow-Ups & Systemic Analysis',
      },
      subtitle: {
        vi: 'systemic, nuance, mitigate, unintended consequence',
        en: 'Handle probing examiner follow-ups with nuance and balance',
      },
      goal: {
        vi: 'Trả lời câu hỏi trừu tượng Part 4 bằng tư duy hệ thống, thừa nhận sắc thái hai chiều và đề xuất giải pháp giảm thiểu rủi ro.',
        en: 'Answer abstract Part 4 questions with systemic reasoning, balanced nuance, and risk-mitigation ideas.',
      },
      intro: {
        vi: 'Part 4 là phần phân hóa rõ nhất giữa B2 và C1: giám khảo đặt các câu hỏi rộng về xã hội, đạo đức công nghệ hay giáo dục. Thay vì trả lời một chiều, bạn cần phân tích nguyên nhân hệ thống và lường trước hệ quả ngoài ý muốn.',
        en: 'Part 4 separates B2 from C1 through broad societal, ethical, and policy questions. Instead of one-sided claims, show systemic insight, nuance, and awareness of unintended consequences.',
      },
      vocab: [
        {
          en: 'systemic',
          ipa: '/sɪˈstem.ɪk/',
          vi: 'mang tính hệ thống, ăn sâu vào cấu trúc vận hành',
          example: 'Addressing burnout requires systemic workload reform rather than isolated wellness perks.',
          exampleVi: 'Giải quyết tình trạng kiệt sức đòi hỏi cải tổ khối lượng công việc mang tính hệ thống chứ không chỉ vài phúc lợi lẻ tẻ.',
        },
        {
          en: 'nuance',
          ipa: '/ˈnuː.ɑːns/',
          vi: 'sắc thái tinh tế, tầng nghĩa khác biệt nhỏ nhưng quan trọng',
          example: 'Public debates over automation often lose nuance when framed purely as fear versus hype.',
          exampleVi: 'Các cuộc tranh luận công chúng về tự động hóa thường mất đi chiều sâu sắc thái khi chỉ bị đóng khung thành nỗi sợ đối đầu thổi phồng.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm nhẹ, làm dịu bớt mức độ nghiêm trọng',
          example: 'Transparent retraining grants can mitigate displacement caused by rapid industrial shifts.',
          exampleVi: 'Các gói tài trợ đào tạo lại minh bạch có thể giảm nhẹ nguy cơ mất việc do chuyển dịch công nghiệp nhanh.',
        },
        {
          en: 'unintended consequence',
          ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɑːn.sə.kwəns/',
          vi: 'hệ quả ngoài ý muốn',
          example: 'Stricter zoning rules produced an unintended consequence by pushing affordable housing farther out.',
          exampleVi: 'Quy định phân vùng siết chặt hơn đã tạo ra hệ quả ngoài ý muốn khi đẩy nhà ở giá phải chăng ra xa trung tâm.',
        },
      ],
      patterns: [
        {
          en: 'Because the challenge is [systemic], any simple fix ignores vital [nuance] and risks creating [unintended consequences] we must [mitigate].',
          vi: 'Vì thách thức mang tính [hệ thống], mọi giải pháp đơn giản đều bỏ qua [sắc thái] quan trọng và có nguy cơ tạo ra [hệ quả ngoài ý muốn] cần [giảm nhẹ].',
        },
      ],
      pronunciation: [
        {
          sound: 'systemic /sɪˈstem.ɪk/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/sɪˈstem.ɪk · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Nhấn âm 2 STEM trong "systemic" và âm đầu MIT trong "mitigate".',
            en: 'Stress STEM in "systemic" and MIT in "mitigate".',
          },
          example: 'systemic · nuance · mitigate · unintended consequence',
        },
      ],
      audioLines: [
        'Part Four pushes you beyond personal anecdotes into broader societal patterns and policy dilemmas.',
        'Acknowledging systemic roots shows the examiner you see deeper than surface symptoms.',
        'Equally important is recognizing nuance and spotting an unintended consequence before it escalates.',
        'Concluding with a realistic way to mitigate harm turns abstract critique into constructive insight.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi trả lời câu hỏi Part 4: "Liệu công nghệ làm việc từ xa có làm suy yếu văn hóa doanh nghiệp không?" trong 45 giây.',
          en: 'Listen to the 4 lines, then record a 45-second Part 4 answer on whether remote work erodes organizational culture.',
        },
      ],
      voicePromptEn: 'Since the issue is systemic, adding nuance helps us mitigate unintended consequences early.',
      voicePromptVi: 'Vì vấn đề mang tính hệ thống, việc giữ góc nhìn giàu sắc thái giúp ta giảm nhẹ sớm các hệ quả ngoài ý muốn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn 4 phần thi Nói C1 & Kỹ thuật tự sửa lỗi mượt mà!',
        en: 'Day 5: Full 4-part pacing synthesis & graceful self-correction!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-speaking-pacing-self-correction-synthesis',
      title: {
        vi: 'Tổng hợp thi thử Nói C1: Nhịp độ, Tự sửa lỗi & Chuyển ý',
        en: 'Full Speaking Exam Synthesis: Pacing, Transitions & Self-Repair',
      },
      subtitle: {
        vi: 'pivot, refine, qualify, reiterate',
        en: 'Maintain composure and fluency across all four exam stages',
      },
      goal: {
        vi: 'Kết nối mượt mà chiến lược cả 4 phần thi Nói C1 đồng thời xử lý khéo léo khi muốn chỉnh lại hoặc làm rõ ý.',
        en: 'Unify pacing across Parts 1–4 while refining or self-correcting claims gracefully mid-turn.',
      },
      intro: {
        vi: 'Trong phòng thi thật, ngay cả diễn giả giỏi đôi khi cũng muốn tinh chỉnh lại một nhận định vừa nói. Điểm khác biệt ở trình độ C1 là bạn biết chuyển hướng (pivot), thu hẹp phạm vi khẳng định (qualify) và nhắc lại luận điểm cốt lõi một cách tự tin.',
        en: 'Under real exam pressure, even fluent speakers occasionally refine an imprecise statement mid-sentence. At C1, pivoting smoothly, qualifying broad claims, and reiterating your core point turn stumbles into poise.',
      },
      vocab: [
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'chuyển hướng linh hoạt sang góc nhìn hoặc ý mới',
          example: 'After briefly describing the photo, pivot smoothly toward its wider social implications.',
          exampleVi: 'Sau khi mô tả ngắn bức ảnh, hãy chuyển hướng mượt mà sang hàm ý xã hội rộng hơn của nó.',
        },
        {
          en: 'refine',
          ipa: '/rɪˈfaɪn/',
          vi: 'tinh chỉnh, gọt giũa cho chuẩn xác hơn',
          example: 'Let me refine that last point—it applies mainly to mid-sized cities rather than rural towns.',
          exampleVi: 'Để tôi tinh chỉnh lại ý vừa rồi—nó chủ yếu đúng với các đô thị cỡ vừa hơn là thị trấn nông thôn.',
        },
        {
          en: 'qualify',
          ipa: '/ˈkwɑː.lə.faɪ/',
          vi: 'giới hạn phạm vi, bổ sung điều kiện để nhận định chuẩn hơn',
          example: 'Strong candidates qualify sweeping claims with phrases such as "under certain economic conditions."',
          exampleVi: 'Thí sinh vững vàng biết giới hạn phạm vi các nhận định rộng bằng cụm như "trong một số điều kiện kinh tế nhất định".',
        },
        {
          en: 'reiterate',
          ipa: '/riˈɪt̬.ə.reɪt/',
          vi: 'nhắc lại, nhấn mạnh lại cho rõ trọng tâm',
          example: 'To reiterate my main stance, preventative education outperforms reactive regulation.',
          exampleVi: 'Để nhấn mạnh lại lập trường chính của tôi, giáo dục phòng ngừa hiệu quả hơn quy định chạy theo xử lý.',
        },
      ],
      patterns: [
        {
          en: 'Actually, let me [refine] and [qualify] that claim before I [pivot] to [reiterate] why long-term incentives matter most.',
          vi: 'Thực ra, để tôi [tinh chỉnh] và [giới hạn lại phạm vi] nhận định đó trước khi [chuyển hướng] để [nhấn mạnh lại] vì sao động lực dài hạn quan trọng nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'pivot /ˈpɪv.ət/ · reiterate /riˈɪt̬.ə.reɪt/',
          ipa: '/ˈpɪv.ət · riˈɪt̬.ə.reɪt/',
          tip: {
            vi: 'Đọc rõ vần đầu PIV trong "pivot" và nhấn âm 2 IT trong "reiterate".',
            en: 'Keep PIV short in "pivot" and stress IT in "reiterate".',
          },
          example: 'pivot · refine · qualify · reiterate',
        },
      ],
      audioLines: [
        'A full C1 speaking exam rewards sustained clarity over twenty intense minutes, not rushed brilliance.',
        'If a sentence comes out too broad, refine or qualify it naturally instead of freezing up.',
        'When transitioning between prompts, use crisp signposting to pivot without losing momentum.',
        'Finally, reiterate your central insight cleanly so the examiner remembers a coherent arc.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm lại một bài nói ngắn 60 giây có sử dụng ít nhất một lần tự tinh chỉnh ("Let me refine that...").',
          en: 'Listen to the synthesis, then record a 60-second response featuring one deliberate self-refinement ("Let me refine that...").',
        },
      ],
      voicePromptEn: 'Let me refine and qualify that point before I reiterate why collaborative training works best.',
      voicePromptVi: 'Để tôi tinh chỉnh và giới hạn lại ý đó trước khi nhấn mạnh lại vì sao đào tạo hợp tác hiệu quả nhất.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Trả lời phản xạ câu hỏi thi Nói C1 trong 8 giây!',
        en: 'Day 6: Speed Drill — 8-second C1 speaking exam reflexes under pressure!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week417-speaking-exam-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giải quyết câu hỏi hóc búa phòng thi Nói C1',
        en: 'Speed Drill: Rapid C1 Speaking Exam Reflexes',
      },
      subtitle: {
        vi: 'succinct, poised, cogent, impromptu',
        en: 'Deliver crisp, reasoned C1 answers within 8 seconds',
      },
      goal: {
        vi: 'Kích hoạt phản xạ bật câu mạch lạc, súc tích và điềm tĩnh trong 8 giây trước các tình huống thi Nói C1.',
        en: 'Trigger succinct, poised, and cogent C1 exam answers within an 8-second window.',
      },
      intro: {
        vi: 'Đã đến lúc thử thách tốc độ phòng thi! Trong 8 giây mỗi tình huống, bạn cần trả lời thẳng trọng tâm cho câu hỏi Part 1 bất ngờ, so sánh nhanh Part 2 hoặc phản hồi Part 4 với lập luận sắc bén.',
        en: 'Time for rapid exam-room reflexes! Within 8 seconds per prompt, respond directly to unexpected Part 1, Part 2, and Part 4 speaking pressures.',
      },
      vocab: [
        {
          en: 'succinct',
          ipa: '/səkˈsɪŋkt/',
          vi: 'ngắn gọn, súc tích nhưng đầy đủ ý',
          example: 'A succinct opening sentence anchors the listener before you expand into detail.',
          exampleVi: 'Một câu mở đầu súc tích giúp giữ nhịp cho người nghe trước khi bạn mở rộng chi tiết.',
        },
        {
          en: 'poised',
          ipa: '/pɔɪzd/',
          vi: 'điềm tĩnh, chững chạc, làm chủ tình huống',
          example: 'Even when challenged by a tough follow-up, she remained poised and analytical.',
          exampleVi: 'Ngay cả khi bị hỏi vặn bằng câu tiếp theo hóc búa, cô ấy vẫn giữ vẻ điềm tĩnh và phân tích sắc bén.',
        },
        {
          en: 'cogent',
          ipa: '/ˈkoʊ.dʒənt/',
          vi: 'chặt chẽ, thuyết phục về mặt logic',
          example: 'Two cogent reasons beat five scattered remarks in any oral assessment.',
          exampleVi: 'Hai lý do chặt chẽ luôn thuyết phục hơn năm nhận xét rời rạc trong mọi bài thi nói.',
        },
        {
          en: 'impromptu',
          ipa: '/ɪmˈprɑːmp.tuː/',
          vi: 'tức thời, ứng khẩu không cần kịch bản',
          example: 'Daily speed drills build confidence for impromptu panel questions.',
          exampleVi: 'Luyện phản xạ nhanh hằng ngày xây dựng sự tự tin cho các câu hỏi ứng khẩu trước hội đồng.',
        },
      ],
      patterns: [
        {
          en: 'Stay [poised] during [impromptu] prompts: deliver one [succinct], [cogent] claim first, then support it.',
          vi: 'Giữ sự [điềm tĩnh] khi gặp câu hỏi [ứng khẩu]: đưa ra một luận điểm [súc tích], [chặt chẽ] trước rồi mới chứng minh.',
        },
      ],
      pronunciation: [
        {
          sound: 'succinct /səkˈsɪŋkt/ · cogent /ˈkoʊ.dʒənt/',
          ipa: '/səkˈsɪŋkt · ˈkoʊ.dʒənt/',
          tip: {
            vi: 'Đọc rõ cụm phụ âm cuối /-ŋkt/ trong "succinct" và nhấn âm đầu KO trong "cogent".',
            en: 'Articulate the final /-ŋkt/ cluster in "succinct" and stress KO in "cogent".',
          },
          example: 'succinct · poised · cogent · impromptu',
        },
      ],
      audioLines: [
        'Examiners can hear the difference between panicked rambling and poised control within three seconds.',
        'Start every impromptu turn with a succinct thesis so your listener knows where you stand.',
        'Back it up with one cogent distinction, trade-off, or concrete consequence.',
        'Let us test your 8-second reflexes across three authentic C1 exam moments.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 tình huống Speed Drill trong giới hạn 8 giây/câu, giữ tốc độ nói đều và âm cuối rõ.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each, keeping steady pacing and crisp endings.',
        },
      ],
      voicePromptEn: 'Staying poised during impromptu prompts helps you deliver succinct, cogent answers right away.',
      voicePromptVi: 'Giữ bình tĩnh trước các câu hỏi ứng khẩu giúp bạn đưa ra câu trả lời súc tích và chặt chẽ ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thi thử Nói C1 toàn phần cùng Giám khảo Dr. Bennett!',
        en: 'Day 7: Role-play a full C1 Speaking Mock Exam with Examiner Dr. Bennett!',
      },
      speedDrill: [
        {
          id: 'w417-sd1',
          promptEn: 'Examiner Part 1: "Why do you gravitate toward challenging projects rather than routine tasks?" Answer off the cuff.',
          promptVi: 'Giám khảo Part 1: "Vì sao bạn thường nghiêng về các dự án thử thách thay vì công việc lặp lại?" Trả lời ứng biến ngay.',
          sampleAnswerEn: 'Speaking off the cuff, complex projects carry intrinsic motivation because they push me to refine skills I cannot stretch in routine work.',
          sampleAnswerVi: 'Nói ứng biến ngay thì các dự án phức tạp mang lại động lực tự thân vì chúng thúc đẩy tôi mài giũa những kỹ năng mà việc lặp lại không có.',
          targetSeconds: 8,
        },
        {
          id: 'w417-sd2',
          promptEn: 'Examiner Part 2: Compare working in a noisy café versus a quiet library in one cogent sentence.',
          promptVi: 'Giám khảo Part 2: So sánh việc làm việc ở quán cà phê ồn ào và thư viện yên tĩnh chỉ trong một câu chặt chẽ.',
          sampleAnswerEn: 'The juxtaposition is clear: cafés offer energetic background buzz, whereas by the same token libraries provide deep focus with fewer distractions.',
          sampleAnswerVi: 'Sự đối chiếu rất rõ: quán cà phê tạo nhịp năng lượng sôi nổi, trong khi theo cùng lẽ đó thư viện đem lại sự tập trung sâu với ít xao nhãng hơn.',
          targetSeconds: 8,
        },
        {
          id: 'w417-sd3',
          promptEn: 'Examiner Part 4: "Can a single app fix city traffic?" Give a nuanced systemic answer.',
          promptVi: 'Giám khảo Part 4: "Một ứng dụng có thể giải quyết kẹt xe đô thị không?" Đưa ra câu trả lời giàu sắc thái hệ thống.',
          sampleAnswerEn: 'Not alone—congestion is a systemic issue, so digital tools only mitigate delays if paired with reliable public transit.',
          sampleAnswerVi: 'Không thể đứng một mình—ùn tắc là vấn đề hệ thống, nên công cụ số chỉ giảm nhẹ chậm trễ khi đi cùng giao thông công cộng tin cậy.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week417-full-c1-speaking-mock-roleplay',
      title: {
        vi: 'Nhập vai: Thi thử Nói C1 toàn phần với Giám khảo Dr. Bennett',
        en: 'Role-Play: Full C1 Speaking Mock with Examiner Dr. Bennett',
      },
      subtitle: {
        vi: 'articulate, substantiate, concede, cohesive',
        en: '6-turn integrated Parts 1–4 mock exam simulation',
      },
      goal: {
        vi: 'Hoàn thành bài thi thử Nói C1 mô phỏng đủ cả 4 phần tương tác liên hoàn với phong thái tự tin, lập luận chặt chẽ.',
        en: 'Complete an integrated 6-turn C1 Speaking simulation spanning warm-up, comparison, negotiation, and abstract debate.',
      },
      intro: {
        vi: 'Chào mừng vào phòng thi thử chính thức! Tiến sĩ Bennett sẽ dẫn dắt bạn qua câu hỏi mở đầu, nhận xét so sánh, thương lượng phương án và câu hỏi phản biện trừu tượng cuối buổi. Hãy thể hiện trọn vẹn phong độ C1 của bạn!',
        en: 'Welcome to your live mock speaking room! Dr. Bennett will move rapidly from personal warm-up to visual comparison, joint prioritization, and abstract policy probing. Bring full C1 composure to every turn!',
      },
      vocab: [
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt mạch lạc, rõ ý và tinh tế',
          example: 'An articulate speaker unpacks complex ideas without hiding behind jargon.',
          exampleVi: 'Người nói diễn đạt mạch lạc biết giải thích ý phức tạp mà không núp sau biệt ngữ rối rắm.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh, củng cố bằng dẫn chứng cụ thể',
          example: 'Always substantiate bold claims with a grounded real-world mechanism or example.',
          exampleVi: 'Luôn củng cố các nhận định táo bạo bằng một cơ chế hoặc ví dụ thực tế vững chắc.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'thừa nhận phần đúng ở góc nhìn đối lập',
          example: 'You can concede an opponent’s practical concern while still defending your broader thesis.',
          exampleVi: 'Bạn có thể thừa nhận mối lo thực tế của phía đối lập mà vẫn bảo vệ được luận điểm tổng thể của mình.',
        },
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'gắn kết chặt chẽ, liền mạch từ đầu đến cuối',
          example: 'Signposting phrases keep multi-minute responses cohesive under exam stress.',
          exampleVi: 'Các cụm từ dẫn ý giúp phần trả lời dài nhiều phút vẫn liền mạch dưới áp lực phòng thi.',
        },
      ],
      patterns: [
        {
          en: 'While I [concede] that constraint, I can [substantiate] a [cohesive] alternative if I may [articulate] one key trade-off.',
          vi: 'Dù tôi [thừa nhận] giới hạn đó, tôi có thể [chứng minh] một phương án [gắn kết] nếu được [trình bày mạch lạc] một sự đánh đổi then chốt.',
        },
      ],
      pronunciation: [
        {
          sound: 'articulate (adj) /ɑːrˈtɪk.jə.lət/ · substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/ɑːrˈtɪk.jə.lət · səbˈstæn.ʃi.eɪt/',
          tip: {
            vi: 'Tính từ "articulate" kết thúc bằng /-lət/ nhẹ; nhấn âm 2 STAN trong "substantiate".',
            en: 'End adjective "articulate" with soft /-lət/; stress STAN in "substantiate".',
          },
          example: 'articulate · substantiate · concede · cohesive',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Bennett',
          text: 'Good morning! To begin Part One, what kinds of intellectual challenges do you gravitate toward outside work?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'Speaking off the cuff, I gravitate toward urban history podcasts because they hold intrinsic appeal and broaden my perspective.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Bennett',
          text: 'Interesting. Now look at these two learning spaces—a lecture hall and a peer workshop. What stands out most?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'The juxtaposition highlights passive scale versus active dialogue; by the same token, both can be compelling depending on the goal.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Bennett',
          text: 'Finally, for Part Four, should governments mandate lifelong digital retraining for all adults?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Candidate',
          text: 'I concede universal access is vital, yet rigid mandates risk unintended consequences—subsidized local programs seem more feasible.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt thi thử cùng Dr. Bennett và tự chấm điểm theo 5 tiêu chí ở cuối bài.',
          en: 'Complete all 6 mock exam turns with Dr. Bennett and self-score against the 5-criterion rubric.',
        },
      ],
      voicePromptEn: 'To substantiate a cohesive argument, articulate candidates concede valid drawbacks before proposing feasible solutions.',
      voicePromptVi: 'Để củng cố lập luận gắn kết, thí sinh diễn đạt mạch lạc biết thừa nhận nhược điểm hợp lý trước khi đề xuất giải pháp khả thi.',
      nextDayTeaser: {
        vi: 'Tuần 418: Thi thử Nghe–Đọc C1 tổng hợp tốc độ thật!',
        en: 'Week 418: Full C1 Mock Listening & Reading Exam at real speed!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phòng thi thử Nói C1 toàn phần (Part 1–4) cùng Giám khảo Dr. Bennett.',
          en: 'Live Full C1 Mock Speaking Exam (Parts 1–4) with Examiner Dr. Bennett.',
        },
        partnerName: 'Dr. Bennett',
        learnerRole: 'Thí sinh C1 (C1 Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to your C1 Speaking mock. For Part One, why do you think continuous learning matters to you personally?',
            vi: 'Chào mừng bạn đến với bài thi thử Nói C1. Ở Part 1, vì sao việc học liên tục lại quan trọng với cá nhân bạn?',
          },
          {
            speaker: 'learner',
            en: 'Off the cuff, I gravitate toward continuous learning for its intrinsic satisfaction—let me elaborate briefly through my language routine.',
            vi: 'Nói ứng biến ngay thì tôi nghiêng về việc học liên tục vì sự thỏa mãn tự thân—để tôi nói rõ ngắn gọn qua thói quen học ngôn ngữ của mình.',
            hint: {
              vi: 'Dùng "off the cuff", "gravitate toward", "intrinsic" và "elaborate".',
              en: 'Use "off the cuff", "gravitate toward", "intrinsic", and "elaborate".',
            },
          },
          {
            speaker: 'partner',
            en: 'Thank you. Moving to Part Two, contrast a solo research archive with a collaborative design studio in terms of productivity.',
            vi: 'Cảm ơn bạn. Sang Part 2, hãy đối chiếu một kho lưu trữ nghiên cứu yên tĩnh với một xưởng thiết kế cộng tác về mặt hiệu suất.',
          },
          {
            speaker: 'learner',
            en: 'That juxtaposition is compelling: archives protect deep concentration, whereas by the same token studios spark rapid feedback—though one can only tentatively judge output.',
            vi: 'Sự đối chiếu đó rất thuyết phục: kho lưu trữ bảo vệ sự tập trung sâu, trong khi theo cùng lẽ đó xưởng thiết kế khơi dậy phản hồi nhanh—dù ta chỉ có thể đánh giá thận trọng hiệu quả thực.',
            hint: {
              vi: 'Dùng "juxtaposition", "compelling", "by the same token" và "tentatively".',
              en: 'Use "juxtaposition", "compelling", "by the same token", and "tentatively".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good pacing. Now in Part Three and Four, if a city has limited funding, should it prioritize free transit or green parks—and are there systemic risks?',
            vi: 'Nhịp độ tốt. Ở Part 3 và 4, nếu thành phố có ngân sách hạn chế, nên ưu tiên giao thông công cộng miễn phí hay công viên xanh—và có rủi ro hệ thống nào không?',
          },
          {
            speaker: 'learner',
            en: 'When we weigh up the trade-offs, subsidized transit seems more feasible for systemic equity, though I concede crowding is an unintended consequence we must mitigate.',
            vi: 'Khi cân nhắc các đánh đổi, trợ giá giao thông có vẻ khả thi hơn cho công bằng hệ thống, dù tôi thừa nhận tình trạng quá tải là hệ quả ngoài ý muốn cần giảm nhẹ.',
            hint: {
              vi: 'Kết hợp "weigh up", "trade-offs", "feasible", "systemic", "concede", "unintended consequence" và "mitigate".',
              en: 'Combine "weigh up", "trade-offs", "feasible", "systemic", "concede", "unintended consequence", and "mitigate".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_418 = buildWeekLessons({
  weekNumber: 418,
  level: 'Level B2→C1',
  weekTitleVi: 'Thi thử Nghe–Đọc C1 tổng hợp tốc độ thật',
  weekTitleEn: 'Full C1 Mock Listening & Reading Exam',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-listening-part1-implicit-attitude',
      title: {
        vi: 'Thi thử Nghe C1 Part 1: Nghe hàm ý, Thái độ & Mục đích ngầm',
        en: 'C1 Listening Part 1: Attitude, Implicit Agreement & Intent',
      },
      subtitle: {
        vi: 'implicitly, ambivalent, skeptical, allude to',
        en: 'Catch subtle speaker stance at full natural speed',
      },
      goal: {
        vi: 'Nhận diện thái độ thực sự và sự đồng thuận ngầm của người nói trong các đoạn hội thoại tốc độ thật chuẩn C1.',
        en: 'Detect speaker attitude and implicit agreement in full-speed C1 listening extracts.',
      },
      intro: {
        vi: 'Đề Nghe C1 ít khi nhắc lại nguyên văn đáp án; bẫy nằm ở chỗ người nói tỏ ra lịch sự nhưng thực chất lại hoài nghi hoặc lưỡng lự. Hôm nay bạn luyện bắt chính xác thái độ ẩn qua ngữ điệu và từ khóa tinh tế.',
        en: 'C1 listening tasks rarely state answers verbatim; distractors hinge on speakers sounding polite while remaining skeptical or ambivalent. Today you train your ear for implied attitude at native speed.',
      },
      vocab: [
        {
          en: 'implicitly',
          ipa: '/ɪmˈplɪs.ɪt.li/',
          vi: 'một cách ngầm hiểu, gián tiếp không nói thẳng',
          example: 'By praising the prototype’s speed alone, the reviewer implicitly questioned its long-term reliability.',
          exampleVi: 'Khi chỉ khen tốc độ của bản thử nghiệm, người đánh giá đã ngầm đặt dấu hỏi về độ tin cậy dài hạn của nó.',
        },
        {
          en: 'ambivalent',
          ipa: '/æmˈbɪv.ə.lənt/',
          vi: 'lưỡng lự, có cảm xúc trái chiều vừa muốn vừa ngại',
          example: 'Many residents remain ambivalent about tourism growth because revenue rises alongside congestion.',
          exampleVi: 'Nhiều cư dân vẫn mang tâm lý lưỡng lự trước tăng trưởng du lịch vì doanh thu tăng đi kèm ùn tắc.',
        },
        {
          en: 'skeptical',
          ipa: '/ˈskep.tɪ.kəl/',
          vi: 'hoài nghi, chưa tin nếu thiếu bằng chứng',
          example: 'Auditors grew skeptical when three independent divisions reported identical margin gains.',
          exampleVi: 'Kiểm toán viên trở nên hoài nghi khi ba bộ phận độc lập báo cáo mức tăng biên lợi nhuận giống hệt nhau.',
        },
        {
          en: 'allude to',
          ipa: '/əˈluːd tuː/',
          vi: 'ám chỉ, nhắc khéo tới điều gì mà không nói toẹt ra',
          example: 'In her keynote, the director alluded to funding cuts without naming any specific agency.',
          exampleVi: 'Trong bài phát biểu chính, giám đốc đã nhắc khéo tới việc cắt giảm ngân sách mà không nêu tên cơ quan cụ thể nào.',
        },
      ],
      patterns: [
        {
          en: 'Although the speaker [alludes to] genuine benefits, their tone remains [skeptical]—or at best [ambivalent]—[implicitly] warning against haste.',
          vi: 'Dù người nói [nhắc khéo] đến những lợi ích thật, giọng điệu của họ vẫn [hoài nghi]—hoặc cùng lắm là [lưỡng lự]—[ngầm] cảnh báo việc vội vàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'ambivalent /æmˈbɪv.ə.lənt/ · skeptical /ˈskep.tɪ.kəl/',
          ipa: '/æmˈbɪv.ə.lənt · ˈskep.tɪ.kəl/',
          tip: {
            vi: 'Nhấn âm 2 BIV trong "ambivalent" và âm đầu SKEP trong "skeptical".',
            en: 'Stress BIV in "ambivalent" and SKEP in "skeptical".',
          },
          example: 'implicitly · ambivalent · skeptical · allude to',
        },
      ],
      audioLines: [
        'In fast C1 extracts, what a speaker leaves unsaid often outweighs their polite opening.',
        'Watch for pauses or hedged praise that implicitly signal skeptical resistance.',
        'A speaker who praises convenience yet stresses privacy risks is expressing an ambivalent stance.',
        'Notice whenever a panelist alludes to past failures—that clue unlocks the exam question.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu ở tốc độ chuẩn C1 và tóm tắt thành tiếng sự khác nhau giữa "skeptical" và "ambivalent".',
          en: 'Listen to the 4 lines at full speed, then explain aloud the difference between "skeptical" and "ambivalent".',
        },
      ],
      voicePromptEn: 'When a speaker alludes to hidden risks, their polite tone often masks an ambivalent or skeptical stance.',
      voicePromptVi: 'Khi người nói nhắc khéo đến rủi ro ẩn, giọng điệu lịch sự thường che giấu thái độ lưỡng lự hoặc hoài nghi.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe bài giảng học thuật & đối thoại hội đồng (kèm bài nghe trắc nghiệm C1)!',
        en: 'Day 2: Academic monologues & panel debates (with a full-speed C1 listening quiz)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-listening-academic-monologue-panel',
      title: {
        vi: 'Thi thử Nghe C1 Part 2–3: Bài nói học thuật & Tranh luận chuyên gia',
        en: 'C1 Listening Parts 2–3: Academic Monologues & Panel Debates',
      },
      subtitle: {
        vi: 'corroborate, discrepancy, caveat, underscore',
        en: 'Track shifting claims, caveats, and evidence under real exam tempo',
      },
      goal: {
        vi: 'Theo kịp mạch lập luận dài trong bài nói chuyên môn và phân biệt chính xác bằng chứng với lời dè chừng (caveat).',
        en: 'Follow extended academic monologues and distinguish corroborated findings from speaker caveats.',
      },
      intro: {
        vi: 'Trong phần Nghe học thuật và tọa đàm nhiều diễn giả, thí sinh hay bị đánh lừa bởi một chi tiết nghe quen tai nhưng bị chính diễn giả đính chính ngay sau đó bằng một điều kiện ràng buộc (caveat). Hãy luyện tai bắt đúng điểm ngoặt này.',
        en: 'In extended lectures and panel debates, candidates get tripped up when speakers introduce a familiar claim and immediately attach a caveat. Today you train to track corroboration, discrepancies, and key turns.',
      },
      vocab: [
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'xác thực chéo, củng cố bằng chứng độc lập',
          example: 'Ice-core samples corroborated the historical drought timeline inferred from tree rings.',
          exampleVi: 'Mẫu lõi băng đã xác thực chéo mốc thời gian hạn hán lịch sử được suy ra từ vòng gỗ.',
        },
        {
          en: 'discrepancy',
          ipa: '/dɪˈskrep.ən.si/',
          vi: 'sự sai lệch, không khớp giữa hai nguồn dữ liệu',
          example: 'Researchers flagged a striking discrepancy between self-reported sleep hours and sensor logs.',
          exampleVi: 'Các nhà nghiên cứu chỉ ra sự sai lệch rõ rệt giữa số giờ ngủ tự khai và dữ liệu cảm biến.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'điều kiện cảnh báo, lưu ý giới hạn đi kèm',
          example: 'The vaccine trial looks encouraging, with one crucial caveat regarding older adult cohorts.',
          exampleVi: 'Thử nghiệm vắc-xin có vẻ khả quan, kèm theo một lưu ý quan trọng liên quan đến nhóm người cao tuổi.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'làm nổi bật, nhấn mạnh tầm quan trọng',
          example: 'Repeated coastal flooding underscores the urgency of restoring natural wetlands.',
          exampleVi: 'Lũ lụt ven biển lặp lại càng nhấn mạnh tính cấp bách của việc khôi phục vùng đất ngập nước tự nhiên.',
        },
      ],
      patterns: [
        {
          en: 'While field data [corroborates] the main trend, one [discrepancy] adds a vital [caveat] that [underscores] further study.',
          vi: 'Trong khi dữ liệu thực địa [xác thực chéo] xu hướng chính, một [sự sai lệch] lại thêm [lưu ý giới hạn] quan trọng giúp [nhấn mạnh] cần nghiên cứu tiếp.',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · discrepancy /dɪˈskrep.ən.si/',
          ipa: '/kəˈrɑː.bə.reɪt · dɪˈskrep.ən.si/',
          tip: {
            vi: 'Nhấn âm 2 ROB trong "corroborate" và âm 2 SKREP trong "discrepancy".',
            en: 'Stress ROB in "corroborate" and SKREP in "discrepancy".',
          },
          example: 'corroborate · discrepancy · caveat · underscore',
        },
      ],
      audioLines: [
        'Early sleep surveys relied on diaries, yet wearable sensors exposed a noticeable discrepancy in rest duration.',
        'Follow-up clinical trials corroborated the link between late screen glare and fragmented sleep.',
        'Still, Dr. Patel adds an important caveat: shift workers show different adaptation curves than students.',
        'Taken together, the findings underscore why single-factor lifestyle advice rarely holds for everyone.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn trích học thuật ở tốc độ thật, hoàn thành 3 câu hỏi kiểm tra và tóm tắt bằng lời lưu ý (caveat) của Dr. Patel.',
          en: 'Listen at exam tempo, answer the 3 comprehension questions, and summarize Dr. Patel’s caveat aloud.',
        },
      ],
      voicePromptEn: 'Although clinical trials corroborated the main sleep trend, one demographic discrepancy added a necessary caveat.',
      voicePromptVi: 'Dù thử nghiệm lâm sàng xác thực chéo xu hướng giấc ngủ chính, một sai lệch theo nhóm tuổi đã đặt ra lưu ý cần thiết.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đọc hiểu C1 — Giải mã giọng văn, thiên kiến & mục đích tu từ!',
        en: 'Day 3: C1 Reading — Decoding writer tone, bias & rhetorical purpose!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn tóm tắt nghiên cứu giấc ngủ và chọn đáp án đúng nhất theo thông tin nghe được.',
          en: 'Listen to the research summary on sleep patterns and choose the most accurate option.',
        },
        items: [
          {
            id: 'w418-d2-q1',
            audioText: 'Early sleep surveys relied on diaries, yet wearable sensors exposed a noticeable discrepancy in rest duration.',
            question: {
              vi: 'Thiết bị cảm biến đeo tay đã phát hiện điều gì so với nhật ký tự ghi?',
              en: 'What did wearable sensors reveal compared with self-written sleep diaries?',
            },
            options: [
              'Participants slept far longer than expected',
              'A clear mismatch in recorded rest duration',
              'Diaries were more accurate than digital trackers',
              'Sensors failed to measure deep sleep cycles',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Discrepancy" chỉ sự sai lệch rõ rệt về thời lượng nghỉ ngơi giữa nhật ký tự ghi và cảm biến.',
              en: 'The speaker notes a noticeable discrepancy between diary entries and sensor-measured rest duration.',
            },
          },
          {
            id: 'w418-d2-q2',
            audioText: 'Still, Dr. Patel adds an important caveat: shift workers show different adaptation curves than students.',
            question: {
              vi: 'Điểm lưu ý (caveat) mà Dr. Patel đưa ra là gì?',
              en: 'What caveat does Dr. Patel attach to the sleep findings?',
            },
            options: [
              'Students require no evening rest adjustments',
              'Clinical trials ignored screen brightness completely',
              'Shift workers adapt differently from student groups',
              'Sensor studies should discontinue immediately',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Dr. Patel lưu ý rằng người làm ca kíp có đường cong thích nghi khác với nhóm sinh viên.',
              en: 'Dr. Patel cautions that shift workers exhibit different adaptation curves compared with students.',
            },
          },
          {
            id: 'w418-d2-q3',
            audioText: 'Taken together, the findings underscore why single-factor lifestyle advice rarely holds for everyone.',
            question: {
              vi: 'Kết luận chung của đoạn nghe nhấn mạnh điều gì?',
              en: 'What broader conclusion do the combined findings underscore?',
            },
            options: [
              'One-size-fits-all lifestyle rules seldom apply universally',
              'Single-factor fixes work best for night-shift teams',
              'Everyone should abandon wearable sleep sensors',
              'Screen glare is the sole cause of sleep loss',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Các kết quả cho thấy lời khuyên lối sống đơn yếu tố hiếm khi đúng cho tất cả mọi người.',
              en: 'The speaker concludes that single-factor lifestyle advice rarely applies across every group.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-reading-tone-bias-rhetorical-purpose',
      title: {
        vi: 'Thi thử Đọc C1: Nhận diện giọng văn, Thiên kiến & Mục đích tu từ',
        en: 'C1 Reading: Detecting Tone, Bias & Rhetorical Purpose',
      },
      subtitle: {
        vi: 'polemical, measured, paradoxical, editorialize',
        en: 'Read between lines of opinion columns and academic critiques',
      },
      goal: {
        vi: 'Phân biệt chính xác bài viết mang tính công kích một chiều với bài phân tích chừng mực ở đề Đọc C1.',
        en: 'Distinguish polemical advocacy from measured analysis in C1 reading passages.',
      },
      intro: {
        vi: 'Đề Đọc C1 thường hỏi: "Tác giả trích dẫn nghiên cứu đó nhằm mục đích gì?" hoặc "Thái độ của tác giả ở đoạn ba là gì?". Nắm vững bốn thuật ngữ tu từ học hôm nay giúp bạn loại nhanh các đáp án cực đoan sai lệch.',
        en: 'C1 reading questions constantly probe rhetorical intent and writer stance. Mastering these four analytical terms helps you spot exaggerated distractors and identify a writer’s true tone immediately.',
      },
      vocab: [
        {
          en: 'polemical',
          ipa: '/pəˈlem.ɪ.kəl/',
          vi: 'mang tính bút chiến gay gắt, công kích quan điểm đối lập',
          example: 'Rather than offering balanced data, the op-ed adopts a polemical tone against urban tolls.',
          exampleVi: 'Thay vì đưa dữ liệu cân bằng, bài xã luận chọn giọng điệu bút chiến gay gắt phản đối phí nội đô.',
        },
        {
          en: 'measured',
          ipa: '/ˈmeʒ.ɚd/',
          vi: 'điềm đạm, cân nhắc kỹ lưỡng, chừng mực',
          example: 'Despite heated headlines, the committee published a remarkably measured assessment of AI risk.',
          exampleVi: 'Bất chấp các tiêu đề nóng bỏng, ủy ban vẫn công bố bản đánh giá cực kỳ chừng mực về rủi ro AI.',
        },
        {
          en: 'paradoxical',
          ipa: '/ˌper.əˈdɑːk.sɪ.kəl/',
          vi: 'nghịch lý, tưởng trái ngược nhưng lại có thật',
          example: 'It seems paradoxical that expanding highway lanes often worsens peak-hour congestion.',
          exampleVi: 'Nghe có vẻ nghịch lý khi việc mở rộng làn đường cao tốc lại thường làm tệ hơn tình trạng kẹt xe giờ cao điểm.',
        },
        {
          en: 'editorialize',
          ipa: '/ˌed.ɪˈtɔːr.i.ə.laɪz/',
          vi: 'lồng quan điểm chủ quan vào bản tin đáng lẽ trung lập',
          example: 'Good science journalists report uncertainty accurately without editorializing beyond the evidence.',
          exampleVi: 'Nhà báo khoa học giỏi tường thuật chính xác sự bất định mà không lồng ý kiến chủ quan vượt quá bằng chứng.',
        },
      ],
      patterns: [
        {
          en: 'Unlike a [polemical] blogger who [editorializes] freely, the author adopts a [measured] lens to unpack a [paradoxical] trend.',
          vi: 'Khác với một cây viết [bút chiến] tự do [lồng quan điểm chủ quan], tác giả chọn lăng kính [chừng mực] để mổ xẻ một xu hướng [nghịch lý].',
        },
      ],
      pronunciation: [
        {
          sound: 'polemical /pəˈlem.ɪ.kəl/ · paradoxical /ˌper.əˈdɑːk.sɪ.kəl/',
          ipa: '/pəˈlem.ɪ.kəl · ˌper.əˈdɑːk.sɪ.kəl/',
          tip: {
            vi: 'Nhấn âm LEM trong "polemical" và DOK trong "paradoxical".',
            en: 'Stress LEM in "polemical" and DOK in "paradoxical".',
          },
          example: 'polemical · measured · paradoxical · editorialize',
        },
      ],
      audioLines: [
        'C1 reading passages often contrast measured scholarship with polemical public commentary.',
        'Notice when a reporter stays neutral versus when they subtly editorialize through loaded adjectives.',
        'Writers frequently introduce a paradoxical outcome in paragraph one purely to hook curiosity.',
        'Identifying rhetorical purpose keeps you from mistaking an opponent’s quote for the author’s view.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh sự khác nhau giữa bài viết "measured" và bài viết "polemical".',
          en: 'Listen to the 4 lines and explain in English how a "measured" article differs from a "polemical" piece.',
        },
      ],
      voicePromptEn: 'Rather than editorializing in a polemical style, the columnist offered a measured explanation of a paradoxical outcome.',
      voicePromptVi: 'Thay vì lồng quan điểm chủ quan theo lối bút chiến, cây bút chuyên mục đưa ra lời giải thích chừng mực cho một kết quả nghịch lý.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đọc hiểu C1 — Ghép đoạn văn (Gapped Text) & Mạch liên kết ẩn!',
        en: 'Day 4: C1 Reading — Gapped text cohesion & hidden logical bridges!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-reading-gapped-text-cohesion',
      title: {
        vi: 'Thi thử Đọc C1: Ghép đoạn văn (Gapped Text) & Mạch logic',
        en: 'C1 Reading: Gapped Text Cohesion & Paragraph Architecture',
      },
      subtitle: {
        vi: 'moreover, conversely, subsequently, hinge on',
        en: 'Track backward pronouns and forward logical hooks under time pressure',
      },
      goal: {
        vi: 'Giải quyết dạng bài Đọc C1 điền đoạn còn thiếu nhờ bắt chính xác từ nối, đại từ quy chiếu và quan hệ nhân quả.',
        en: 'Solve C1 gapped-text paragraphs reliably by tracking reference pronouns, transitions, and causal links.',
      },
      intro: {
        vi: 'Dạng bài ghép đoạn (Gapped Text) thường khiến thí sinh mất nhiều thời gian nhất trong bài Đọc C1. Bí quyết tốc độ nằm ở hai đầu khe trống: đại từ chỉ định ("such resistance", "this shift") và từ nối báo hiệu bổ sung, tương phản hay trình tự.',
        en: 'Gapped-text tasks consume the most minutes in C1 Reading unless you read the seams systematically. Track backward reference nouns, contrast pivots, and sequential markers around every gap.',
      },
      vocab: [
        {
          en: 'moreover',
          ipa: '/mɔːrˈoʊ.vɚ/',
          vi: 'hơn nữa, thêm vào đó (bổ sung luận điểm cùng chiều mạnh hơn)',
          example: 'Solar microgrids lower transmission loss; moreover, they keep clinics powered during storms.',
          exampleVi: 'Lưới điện mặt trời vi mô giảm hao hụt truyền tải; hơn nữa, chúng giữ cho phòng khám có điện suốt bão.',
        },
        {
          en: 'conversely',
          ipa: '/kənˈvɜːrs.li/',
          vi: 'ngược lại, ở chiều đối lập',
          example: 'Overly strict curfews may curb noise; conversely, they can push youth gatherings into unlit areas.',
          exampleVi: 'Lệnh giới nghiêm quá gắt có thể giảm tiếng ồn; ngược lại, nó dễ đẩy tụ tập thanh niên sang khu vực thiếu ánh sáng.',
        },
        {
          en: 'subsequently',
          ipa: '/ˈsʌb.sə.kwənt.li/',
          vi: 'sau đó, tiếp theo đó trong chuỗi thời gian hoặc nhân quả',
          example: 'The pilot failed in March; subsequently, engineers redesigned the sensor housing from scratch.',
          exampleVi: 'Đợt thử nghiệm thất bại vào tháng Ba; sau đó, các kỹ sư thiết kế lại vỏ cảm biến từ đầu.',
        },
        {
          en: 'hinge on',
          ipa: '/hɪndʒ ɑːn/',
          vi: 'phụ thuộc cốt lõi vào, xoay quanh yếu tố then chốt',
          example: 'Whether the reform succeeds will hinge on clear communication with frontline teachers.',
          exampleVi: 'Liệu cuộc cải cách có thành công hay không sẽ phụ thuộc cốt lõi vào việc trao đổi rõ ràng với giáo viên trực tiếp đứng lớp.',
        },
      ],
      patterns: [
        {
          en: 'The opening claim [hinges on] trust; [moreover], it proves durable—[conversely], ignoring feedback [subsequently] stalls progress.',
          vi: 'Luận điểm mở đầu [phụ thuộc cốt lõi] vào niềm tin; [hơn nữa] nó chứng minh sự bền vững—[ngược lại], phớt lờ phản hồi [sau đó] làm đình trệ tiến độ.',
        },
      ],
      pronunciation: [
        {
          sound: 'conversely /kənˈvɜːrs.li/ · subsequently /ˈsʌb.sə.kwənt.li/',
          ipa: '/kənˈvɜːrs.li · ˈsʌb.sə.kwənt.li/',
          tip: {
            vi: 'Nhấn âm 2 VERSE trong "conversely" và âm đầu SUB trong "subsequently".',
            en: 'Stress VERSE in "conversely" and SUB in "subsequently".',
          },
          example: 'moreover · conversely · subsequently · hinge on',
        },
      ],
      audioLines: [
        'In a gapped-text task, every missing paragraph acts like a locked puzzle piece with two matching edges.',
        'Check whether the following sentence introduces a parallel benefit with moreover or flips direction with conversely.',
        'Time markers like subsequently help you verify that cause precedes effect across paragraphs.',
        'Often the whole placement hinges on one small noun phrase echoing the sentence right before the gap.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt hai câu nối tiếp nhau dùng "conversely" rồi đến "subsequently" để mô tả một quyết định công việc.',
          en: 'Listen to the 4 lines, then speak a short 2-sentence workplace mini-narrative linking "conversely" and "subsequently".',
        },
      ],
      voicePromptEn: 'Success hinges on early testing; moreover, quick iterations work well, whereas skipping checks subsequently causes rework.',
      voicePromptVi: 'Thành công phụ thuộc vào kiểm thử sớm; hơn nữa, lặp nhanh rất hiệu quả, còn bỏ qua kiểm tra sau đó gây làm lại.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp Nghe–Đọc C1 — Đối chiếu đa nguồn & Diễn giải đồng nghĩa!',
        en: 'Day 5: Listening–Reading Synthesis — Cross-text comparison & paraphrase mastery!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-listening-reading-cross-synthesis',
      title: {
        vi: 'Tổng hợp Nghe–Đọc C1: Đối chiếu đa nguồn & Diễn giải tinh tế',
        en: 'Listening & Reading Synthesis: Cross-Source Comparison',
      },
      subtitle: {
        vi: 'synthesize, diverge, reconcile, salient',
        en: 'Spot where four viewpoints converge, clash, and paraphrase each other',
      },
      goal: {
        vi: 'Tổng hợp nhanh điểm đồng thuận, bất đồng và ý nổi bật nhất khi xử lý nhiều đoạn đọc hoặc nghe ngắn liên tiếp.',
        en: 'Synthesize points of agreement, divergence, and salient takeaways across multiple texts or clips.',
      },
      intro: {
        vi: 'Phần đọc tổng hợp nhiều trích đoạn ngắn (Cross-Text Multiple Matching) đòi hỏi bạn nhận ra tác giả A và C đồng ý hay bất đồng về cùng một điểm dù họ dùng từ vựng hoàn toàn khác nhau. Hôm nay bạn luyện tư duy tổng hợp chuẩn xác này.',
        en: 'Cross-text matching tests whether you can recognize agreement or conflict across four authors using completely different wording. Today you master the language of synthesis and paraphrase.',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp nhiều nguồn thành bức tranh thống nhất',
          example: 'Effective readers synthesize four short critiques into one clear map of shared assumptions.',
          exampleVi: 'Người đọc hiệu quả tổng hợp bốn bài phê bình ngắn thành một bản đồ rõ ràng về các giả định chung.',
        },
        {
          en: 'diverge',
          ipa: '/daɪˈvɜːrdʒ/',
          vi: 'rẽ nhánh, khác biệt hoặc phân kỳ quan điểm',
          example: 'Both economists endorse green subsidies, yet they diverge sharply on how quickly to phase out gas.',
          exampleVi: 'Cả hai nhà kinh tế đều ủng hộ trợ cấp xanh, nhưng họ bất đồng sâu sắc về tốc độ loại bỏ khí đốt.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, giải thích để hai dữ liệu tưởng mâu thuẫn khớp nhau',
          example: 'It takes careful methodology to reconcile optimistic lab trials with messy classroom outcomes.',
          exampleVi: 'Cần phương pháp luận cẩn trọng để dung hòa các thử nghiệm phòng thí nghiệm lạc quan với kết quả lớp học thực tế phức tạp.',
        },
        {
          en: 'salient',
          ipa: '/ˈseɪ.li.ənt/',
          vi: 'nổi bật nhất, đáng chú ý nhất',
          example: 'Under a strict timer, extract only the two most salient contrasts from each passage.',
          exampleVi: 'Dưới áp lực đồng hồ nghiêm ngặt, chỉ trích xuất hai điểm tương phản nổi bật nhất từ mỗi đoạn.',
        },
      ],
      patterns: [
        {
          en: 'Once we [synthesize] all four texts, two [salient] points emerge: the experts [diverge] on cost yet [reconcile] their goals around quality.',
          vi: 'Khi ta [tổng hợp] cả bốn đoạn, hai điểm [nổi bật] hiện ra: các chuyên gia [khác biệt] về chi phí nhưng [dung hòa] mục tiêu quanh chất lượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/ · salient /ˈseɪ.li.ənt/',
          ipa: '/ˈrek.ən.saɪl · ˈseɪ.li.ənt/',
          tip: {
            vi: 'Nhấn âm đầu REK trong "reconcile" và âm đầu SAY trong "salient".',
            en: 'Stress REK in "reconcile" and SAY in "salient".',
          },
          example: 'synthesize · diverge · reconcile · salient',
        },
      ],
      audioLines: [
        'Cross-text questions reward candidates who map ideas rather than hunting for identical keywords.',
        'Summarize each author’s salient claim in five words before checking where their conclusions diverge.',
        'Sometimes two passages sound contradictory until a shared premise lets you reconcile them.',
        'Being able to synthesize quickly protects both accuracy and reading stamina near the end of the paper.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện tóm tắt miệng điểm giống và khác nhau giữa hai ý kiến bất kỳ về làm việc 4 ngày/tuần.',
          en: 'Listen to the 4 lines, then orally synthesize one agreement and one divergence on the 4-day workweek.',
        },
      ],
      voicePromptEn: 'To synthesize complex sources quickly, note the salient claims first and see where perspectives diverge or reconcile.',
      voicePromptVi: 'Để tổng hợp nhanh các nguồn phức tạp, hãy ghi nhận các ý nổi bật trước rồi xem các góc nhìn phân kỳ hay dung hòa ở đâu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Bắt bẫy đáp án nhiễu (Distractor) trong 8 giây!',
        en: 'Day 6: Speed Drill — Spot distractors & false paraphrases in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week418-listening-reading-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Loại đáp án bẫy (Distractor) Nghe–Đọc C1',
        en: 'Speed Drill: Rapid Distractor & Paraphrase Detection',
      },
      subtitle: {
        vi: 'distractor, verbatim, extrapolate, unsubstantiated',
        en: 'Reject tempting word-traps and pick true paraphrases in 8 seconds',
      },
      goal: {
        vi: 'Phát hiện chớp nhoáng trong 8 giây các phương án bẫy dùng từ giống nguyên văn hoặc suy diễn quá đà không có chứng cứ.',
        en: 'Eliminate verbatim traps and over-extrapolated distractors within 8 seconds.',
      },
      intro: {
        vi: '90% lỗi sai ở bài Nghe và Đọc C1 không phải do không hiểu từ, mà do chọn nhầm đáp án bẫy (distractor) có từ lặp lại y hệt bài gốc nhưng bị đảo ngược ý nghĩa hoặc phóng đại quá mức. Luyện phản xạ loại bẫy ngay!',
        en: 'Most C1 Listening and Reading errors happen not from unknown words, but from choosing a distractor that echoes exact passage words while distorting scope or logic. Train your 8-second radar now!',
      },
      vocab: [
        {
          en: 'distractor',
          ipa: '/dɪˈstræk.tɚ/',
          vi: 'phương án gây nhiễu, đáp án bẫy trong đề trắc nghiệm',
          example: 'A classic C1 distractor borrows three exact words from the audio while flipping the speaker’s conclusion.',
          exampleVi: 'Một đáp án nhiễu kinh điển ở C1 mượn đúng ba từ trong file nghe nhưng lại đảo ngược kết luận của người nói.',
        },
        {
          en: 'verbatim',
          ipa: '/vɜːrˈbeɪ.t̬ɪm/',
          vi: 'nguyên văn từng chữ một',
          example: 'Be wary of options that repeat verbatim phrases from the text; correct answers usually paraphrase.',
          exampleVi: 'Hãy cảnh giác với lựa chọn lặp lại nguyên văn cụm từ trong bài; đáp án đúng thường diễn đạt lại bằng từ khác.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy, suy rộng ra ngoài phạm vi dữ liệu hiện có',
          example: 'Wrong options often extrapolate a modest local finding into a permanent global law.',
          exampleVi: 'Các lựa chọn sai thường suy rộng một kết quả địa phương khiêm tốn thành quy luật toàn cầu vĩnh viễn.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'chưa được kiểm chứng, thiếu cơ sở chứng minh',
          example: 'Eliminate any option making unsubstantiated claims about motives the author never addressed.',
          exampleVi: 'Loại ngay mọi lựa chọn đưa ra khẳng định thiếu chứng cứ về động cơ mà tác giả chưa từng nhắc tới.',
        },
      ],
      patterns: [
        {
          en: 'That choice is a [distractor]: it echoes [verbatim] wording yet makes an [unsubstantiated] leap that [extrapolates] too far.',
          vi: 'Lựa chọn đó là [đáp án bẫy]: nó nhại lại câu chữ [nguyên văn] nhưng lại nhảy cóc [thiếu chứng cứ] và [suy rộng] quá đà.',
        },
      ],
      pronunciation: [
        {
          sound: 'verbatim /vɜːrˈbeɪ.t̬ɪm/ · extrapolate /ɪkˈstræp.ə.leɪt/',
          ipa: '/vɜːrˈbeɪ.t̬ɪm · ɪkˈstræp.ə.leɪt/',
          tip: {
            vi: 'Nhấn âm 2 BAY trong "verbatim" và âm 2 STRAP trong "extrapolate".',
            en: 'Stress BAY in "verbatim" and STRAP in "extrapolate".',
          },
          example: 'distractor · verbatim · extrapolate · unsubstantiated',
        },
      ],
      audioLines: [
        'When an option matches the audio verbatim, pause—it is frequently a clever distractor.',
        'Check whether the answer subtly extrapolates beyond what the data actually proved.',
        'Extreme quantifiers like "always" or "never" often betray an unsubstantiated choice.',
        'Run through three 8-second elimination drills to sharpen your exam instinct.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu để chỉ ra lý do loại đáp án bẫy.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, diagnosing why each distractor fails.',
        },
      ],
      voicePromptEn: 'Spotting verbatim distractors saves marks when wrong choices extrapolate unsubstantiated conclusions.',
      voicePromptVi: 'Nhận ra đáp án bẫy lặp nguyên văn giúp giữ điểm khi các lựa chọn sai suy diễn ra kết luận thiếu căn cứ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai tổng kết lỗi Nghe–Đọc C1 cùng Huấn luyện viên học thuật Hannah!',
        en: 'Day 7: Role-play a post-exam Listening & Reading debrief with Coach Hannah!',
      },
      speedDrill: [
        {
          id: 'w418-sd1',
          promptEn: 'The audio says "Some commuters liked the trial, though ticket queues slowed entry." An option claims "Commuters unanimously praised faster entry." Why reject it?',
          promptVi: 'Audio nói "Một số người đi làm thích thử nghiệm, dù hàng chờ vé làm chậm lối vào." Đáp án ghi "Mọi người đồng loạt khen lối vào nhanh hơn." Vì sao loại?',
          sampleAnswerEn: 'That distractor fails twice: it ignores the queue complaint and extrapolates "some" into an unsubstantiated "unanimously."',
          sampleAnswerVi: 'Đáp án bẫy này sai hai chỗ: nó phớt lờ phàn nàn về hàng chờ và suy rộng "một số" thành "đồng loạt" thiếu căn cứ.',
          targetSeconds: 8,
        },
        {
          id: 'w418-sd2',
          promptEn: 'Option A copies four verbatim words from paragraph two; Option B paraphrases the main cause cleanly. Which deserves scrutiny first?',
          promptVi: 'Lựa chọn A chép nguyên văn bốn từ từ đoạn hai; lựa chọn B diễn giải lại nguyên nhân chính gọn gàng. Nên kiểm tra cái nào kỹ trước?',
          sampleAnswerEn: 'Scrutinize Option A as a likely verbatim distractor, while verifying whether Option B faithfully captures the author’s meaning.',
          sampleAnswerVi: 'Cần soi kỹ lựa chọn A vì dễ là bẫy lặp nguyên văn, đồng thời kiểm tra xem lựa chọn B có nắm đúng ý tác giả không.',
          targetSeconds: 8,
        },
        {
          id: 'w418-sd3',
          promptEn: 'A speaker says "I am hesitant to call the policy a triumph just yet." Summarize her stance in C1 terms.',
          promptVi: 'Người nói bảo "Tôi còn ngần ngại chưa dám gọi chính sách này là thắng lợi lúc này." Tóm tắt thái độ đó bằng từ vựng C1.',
          sampleAnswerEn: 'She sounds skeptical—or at least ambivalent—and implicitly withholds judgment until stronger evidence emerges.',
          sampleAnswerVi: 'Cô ấy tỏ ra hoài nghi—hoặc ít nhất là lưỡng lự—và ngầm giữ lại đánh giá cho đến khi có bằng chứng vững chắc hơn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week418-listening-reading-debrief-roleplay',
      title: {
        vi: 'Nhập vai: Phân tích bài thi thử Nghe–Đọc C1 cùng Coach Hannah',
        en: 'Role-Play: C1 Listening & Reading Debrief with Coach Hannah',
      },
      subtitle: {
        vi: 'diagnostic, calibrate, retention, scrutinize',
        en: '6-turn post-exam strategy coaching dialogue',
      },
      goal: {
        vi: 'Phân tích nguyên nhân mất điểm trong bài thi Nghe–Đọc C1 và lập chiến lược điều chỉnh tốc độ cùng Coach Hannah.',
        en: 'Diagnose Listening and Reading score leaks and calibrate test-day strategy with Coach Hannah.',
      },
      intro: {
        vi: 'Bạn vừa hoàn thành bài thi thử Nghe–Đọc C1 tốc độ thật và đang ngồi họp 1–1 cùng Huấn luyện viên học thuật Hannah để phân tích các câu sai. Hãy trình bày rõ mình vướng ở bẫy nào và cách điều chỉnh cho lần thi thật.',
        en: 'You have just finished a timed C1 Listening and Reading mock and are debriefing 1-on-1 with Academic Coach Hannah. Pinpoint where distractors caught you and lock in a sharper pacing plan.',
      },
      vocab: [
        {
          en: 'diagnostic',
          ipa: '/ˌdaɪ.əɡˈnɑːs.tɪk/',
          vi: 'mang tính chẩn đoán điểm mạnh và lỗ hổng cụ thể',
          example: 'A diagnostic review turns raw practice scores into targeted weekly drills.',
          exampleVi: 'Một buổi rà soát mang tính chẩn đoán biến điểm thi thử thô thành các bài luyện tập trúng đích hằng tuần.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh, cân chỉnh lại cho chuẩn xác',
          example: 'Timed mocks help you calibrate how many minutes to allocate to gapped text.',
          exampleVi: 'Thi thử bấm giờ giúp bạn cân chỉnh chính xác số phút nên dành cho bài ghép đoạn.',
        },
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'khả năng ghi nhớ, lưu giữ thông tin trong đầu',
          example: 'Jotting brief margin keywords boosts detail retention across dense four-paragraph texts.',
          exampleVi: 'Ghi chú vài từ khóa ngắn bên lề giúp tăng khả năng lưu giữ chi tiết qua các bài đọc bốn đoạn dày đặc.',
        },
        {
          en: 'scrutinize',
          ipa: '/ˈskruː.tə.naɪz/',
          vi: 'soi xét, kiểm tra thật kỹ lưỡng từng chi tiết',
          example: 'Always scrutinize qualifiers like "solely" or "inevitably" before locking in an answer.',
          exampleVi: 'Luôn soi xét kỹ các từ giới hạn như "duy nhất" hay "tất yếu" trước khi chốt đáp án.',
        },
      ],
      patterns: [
        {
          en: 'This [diagnostic] review helped me [calibrate] my timing and [scrutinize] subtle caveats to protect detail [retention].',
          vi: 'Buổi rà soát [chẩn đoán] này giúp tôi [cân chỉnh] thời gian và [soi xét] các điều kiện lưu ý tinh tế để giữ [khả năng ghi nhớ] chi tiết.',
        },
      ],
      pronunciation: [
        {
          sound: 'diagnostic /ˌdaɪ.əɡˈnɑːs.tɪk/ · scrutinize /ˈskruː.tə.naɪz/',
          ipa: '/ˌdaɪ.əɡˈnɑːs.tɪk · ˈskruː.tə.naɪz/',
          tip: {
            vi: 'Nhấn âm NOS trong "diagnostic" và âm đầu SKROO trong "scrutinize".',
            en: 'Stress NOS in "diagnostic" and SKROO in "scrutinize".',
          },
          example: 'diagnostic · calibrate · retention · scrutinize',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Your Listening score jumped noticeably today—where did those last two tricky items trip you up?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Learner',
          text: 'I caught most caveats, yet I misread a speaker who sounded polite while implicitly expressing skeptical doubt.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'That is a classic C1 trap. What about the Reading paper—did gapped text slow your pacing down?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Learner',
          text: 'A little, because I failed to check backward hooks before trying to reconcile two conflicting paragraphs.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Good diagnostic insight. How will you calibrate your routine before next week’s Writing exam?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Learner',
          text: 'I will scrutinize verbatim distractors faster and note salient margin hooks to improve detail retention.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt phân tích bài thi cùng Coach Hannah và tự đánh giá khả năng đọc–nghe tốc độ thật của bạn.',
          en: 'Complete all 6 debrief turns with Coach Hannah and complete the Week 418 self-assessment.',
        },
      ],
      voicePromptEn: 'A diagnostic debrief lets us calibrate pacing, improve detail retention, and scrutinize distractors before exam day.',
      voicePromptVi: 'Buổi phân tích chẩn đoán giúp ta cân chỉnh nhịp độ, tăng khả năng nhớ chi tiết và soi kỹ đáp án bẫy trước ngày thi.',
      nextDayTeaser: {
        vi: 'Tuần 419: Thi thử Viết & Phản biện C1 hoàn chỉnh!',
        en: 'Week 419: Full C1 Mock Writing & Argumentation Exam!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi họp rà soát kết quả thi thử Nghe–Đọc C1 cùng Huấn luyện viên học thuật Hannah.',
          en: 'Post-mock Listening & Reading diagnostic coaching session with Hannah.',
        },
        partnerName: 'Hannah',
        learnerRole: 'Học viên C1 (C1 Exam Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us run a diagnostic check on your mock Listening paper. Which question type felt trickiest at native speed?',
            vi: 'Hãy cùng rà soát chẩn đoán bài thi thử Nghe của bạn. Dạng câu hỏi nào bạn thấy khó nhất ở tốc độ thật?',
          },
          {
            speaker: 'learner',
            en: 'Part One attitude items—a speaker sounded supportive on the surface while implicitly sounding skeptical and adding a late caveat.',
            vi: 'Các câu hỏi thái độ Part 1—có người nói nghe rất ủng hộ trên bề mặt nhưng ngầm tỏ ra hoài nghi và thêm một lưu ý muộn ở cuối.',
            hint: {
              vi: 'Dùng "implicitly", "skeptical" và "caveat".',
              en: 'Use "implicitly", "skeptical", and "caveat".',
            },
          },
          {
            speaker: 'partner',
            en: 'Spot on. And in Reading Part Seven, why did two gapped-text slots take extra time?',
            vi: 'Chuẩn xác. Còn ở bài Đọc ghép đoạn, vì sao có hai chỗ trống khiến bạn mất nhiều thời gian?',
          },
          {
            speaker: 'learner',
            en: 'My retention dropped mid-passage, so I overlooked "conversely" and had to scrutinize the discrepancy between paragraphs again.',
            vi: 'Khả năng nhớ chi tiết của tôi giảm giữa bài nên đã lướt qua từ "conversely" và phải soi lại sự sai lệch giữa các đoạn.',
            hint: {
              vi: 'Dùng "retention", "conversely", "scrutinize" và "discrepancy".',
              en: 'Use "retention", "conversely", "scrutinize", and "discrepancy".',
            },
          },
          {
            speaker: 'partner',
            en: 'Useful self-awareness. How will you calibrate your strategy for cross-text matching next time?',
            vi: 'Tự nhận diện rất tốt. Lần tới bạn sẽ cân chỉnh chiến lược thế nào cho dạng đối chiếu đa văn bản?',
          },
          {
            speaker: 'learner',
            en: 'I will underline each text’s salient claim first, reject verbatim distractors, and map where authors diverge or reconcile.',
            vi: 'Tôi sẽ gạch chân luận điểm nổi bật của từng đoạn trước, loại các bẫy lặp nguyên văn và đối chiếu chỗ các tác giả phân kỳ hay dung hòa.',
            hint: {
              vi: 'Kết hợp "salient", "verbatim", "distractors", "diverge" và "reconcile".',
              en: 'Combine "salient", "verbatim", "distractors", "diverge", and "reconcile".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_419 = buildWeekLessons({
  weekNumber: 419,
  level: 'Level B2→C1',
  weekTitleVi: 'Thi thử Viết & Phản biện C1 hoàn chỉnh',
  weekTitleEn: 'Full C1 Mock Writing & Argumentation Exam',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-writing-task1-thesis-criteria',
      title: {
        vi: 'Thi thử Viết C1 Task 1: Dựng Luận điểm & Tiêu chí đánh giá',
        en: 'C1 Writing Task 1: Framing a Thesis & Evaluative Criteria',
      },
      subtitle: {
        vi: 'premise, criterion, warranted, overarching',
        en: 'Open discursive essays with authority, focus, and clear scope',
      },
      goal: {
        vi: 'Viết đoạn mở bài và luận điểm trung tâm chuẩn C1 xác lập rõ phạm vi và tiêu chí đánh giá vấn đề.',
        en: 'Frame C1 discursive essays with a razor-sharp thesis and explicit evaluative criteria.',
      },
      intro: {
        vi: 'Bài luận C1 Task 1 yêu cầu bạn chọn hai trong ba yếu tố gợi ý, đánh giá yếu tố nào quan trọng hơn và chứng minh vì sao. Muốn đạt điểm cao về Task Achievement, câu mở bài cần đặt ra tiêu chí đánh giá (criterion) ngay từ đầu thay vì kể lể chung chung.',
        en: 'C1 Task 1 essays ask you to weigh two prompts and decide which factor matters most. Top-band essays define clear evaluative criteria in the opening paragraph rather than drifting into vague summaries.',
      },
      vocab: [
        {
          en: 'premise',
          ipa: '/ˈprem.ɪs/',
          vi: 'tiền đề, giả định nền tảng làm cơ sở cho lập luận',
          example: 'The argument rests on the premise that lifelong employability depends on adaptable literacy.',
          exampleVi: 'Lập luận dựa trên tiền đề rằng khả năng giữ việc làm suốt đời phụ thuộc vào năng lực thích ứng kiến thức.',
        },
        {
          en: 'criterion',
          ipa: '/kraɪˈtɪr.i.ən/',
          vi: 'tiêu chí đánh giá (số nhiều: criteria)',
          example: 'Long-term equity serves as the decisive criterion when comparing public transport investments.',
          exampleVi: 'Công bằng dài hạn đóng vai trò tiêu chí quyết định khi so sánh các dự án đầu tư giao thông công cộng.',
        },
        {
          en: 'warranted',
          ipa: '/ˈwɔːr.ən.t̬ɪd/',
          vi: 'có cơ sở chính đáng, xứng đáng và hợp lý',
          example: 'Targeted funding for rural clinics is fully warranted given widening regional health gaps.',
          exampleVi: 'Việc cấp vốn có trọng tâm cho phòng khám nông thôn hoàn toàn có cơ sở trước khoảng cách y tế vùng miền đang giãn rộng.',
        },
        {
          en: 'overarching',
          ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          vi: 'bao trùm, xuyên suốt toàn bộ vấn đề',
          example: 'An overarching thesis binds both body paragraphs into one unified analytical arc.',
          exampleVi: 'Một luận điểm bao trùm gắn kết cả hai đoạn thân bài thành một mạch phân tích thống nhất.',
        },
      ],
      patterns: [
        {
          en: 'Evaluated against the [criterion] of sustainability, targeted reform is [warranted] under one [overarching] [premise].',
          vi: 'Khi đánh giá theo [tiêu chí] bền vững, cải cách có trọng tâm là [hoàn toàn hợp lý] dựa trên một [tiền đề] [bao trùm].',
        },
      ],
      pronunciation: [
        {
          sound: 'premise /ˈprem.ɪs/ · criterion /kraɪˈtɪr.i.ən/',
          ipa: '/ˈprem.ɪs · kraɪˈtɪr.i.ən/',
          tip: {
            vi: 'Đọc "premise" với nguyên âm /ɛ/ (không đọc /iː/); nhấn âm 2 TEER trong "criterion".',
            en: 'Keep /ɛ/ in "premise" (not /iː/); stress TEER in "criterion".',
          },
          example: 'premise · criterion · warranted · overarching',
        },
      ],
      audioLines: [
        'Weak Task One essays simply list pros and cons without committing to an overarching position.',
        'Stronger writers establish one explicit criterion—such as cost-effectiveness or social equity—in paragraph one.',
        'State clearly which premise holds up under scrutiny and why particular interventions are warranted.',
        'That structural clarity guides both the reader and your own paragraph planning.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi nói nháp hai câu mở bài luận C1 cho đề tài "Chính phủ nên ưu tiên tài trợ nghệ thuật hay khoa học ứng dụng?".',
          en: 'Listen to the 4 lines, then speak a two-sentence C1 essay opening on prioritizing arts vs. applied science funding.',
        },
      ],
      voicePromptEn: 'Measured against the criterion of long-term resilience, preventative spending is warranted as our overarching premise.',
      voicePromptVi: 'Đo theo tiêu chí sức bền dài hạn, chi tiêu phòng ngừa là hợp lý như tiền đề bao trùm của chúng ta.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phản biện & Nhượng bộ (Steel-manning) + Bài nghe kiểm tra lập luận!',
        en: 'Day 2: Counter-argument & Steel-manning + C1 argumentation listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-writing-counterargument-concession',
      title: {
        vi: 'Thi thử Viết C1: Phản biện sắc bén & Nhượng bộ thông minh',
        en: 'C1 Writing: Steel-Manning Counter-Arguments & Concessions',
      },
      subtitle: {
        vi: 'concede, refute, countervailing, tenable',
        en: 'Address the strongest opposing view before dismantling its limits',
      },
      goal: {
        vi: 'Nâng cấp chiều sâu phản biện bằng cách thừa nhận điểm mạnh nhất của phe đối lập trước khi bác bỏ một cách thuyết phục.',
        en: 'Elevate persuasive rigor by steel-manning opposing arguments and refuting them fairly.',
      },
      intro: {
        vi: 'Lỗi hay gặp khi phản biện là dựng lên một ý kiến đối lập yếu ớt rồi tự đánh đổ. Ở trình độ C1, người viết bản lĩnh thừa nhận (concede) lý lẽ mạnh nhất của đối phương trước khi chứng minh vì sao quan điểm đó không còn đứng vững (untenable) trên diện rộng.',
        en: 'Weak essays attack straw-man objections. At C1, persuasive writers concede the strongest countervailing force fairly before demonstrating why an opposing claim is less tenable overall.',
      },
      vocab: [
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'thừa nhận một phần giá trị hợp lý ở phía đối lập',
          example: 'Proponents readily concede that initial compliance audits impose extra paperwork on small firms.',
          exampleVi: 'Những người ủng hộ sẵn sàng thừa nhận rằng kiểm toán tuân thủ ban đầu tạo thêm giấy tờ cho doanh nghiệp nhỏ.',
        },
        {
          en: 'refute',
          ipa: '/rɪˈfjuːt/',
          vi: 'bác bỏ bằng chứng cứ hoặc lập luận logic chặt chẽ',
          example: 'Longitudinal employment figures neatly refute the claim that minimum-wage floors automatically cut jobs.',
          exampleVi: 'Số liệu việc làm dài hạn bác bỏ gọn gàng nhận định rằng mức lương sàn tự động làm giảm việc làm.',
        },
        {
          en: 'countervailing',
          ipa: '/ˌkaʊn.t̬ɚˈveɪ.lɪŋ/',
          vi: 'đối trọng, tác động ngược chiều cân bằng lại',
          example: 'Any efficiency gain must be weighed against countervailing pressures on worker privacy.',
          exampleVi: 'Mọi lợi ích hiệu suất đều phải được cân nhắc trước các áp lực đối trọng lên quyền riêng tư của người lao động.',
        },
        {
          en: 'tenable',
          ipa: '/ˈten.ə.bəl/',
          vi: 'có thể bảo vệ được, đứng vững trước phản biện',
          example: 'Without transparent oversight, self-regulation ceases to be a tenable safeguard.',
          exampleVi: 'Nếu thiếu giám sát minh bạch, cơ chế tự điều chỉnh không còn là rào chắn đứng vững được nữa.',
        },
      ],
      patterns: [
        {
          en: 'While critics raise a [countervailing] concern one must [concede], empirical evidence [refutes] the notion that the status quo remains [tenable].',
          vi: 'Dù giới phê bình nêu một lo ngại [đối trọng] đáng [thừa nhận], bằng chứng thực nghiệm đã [bác bỏ] quan niệm rằng hiện trạng vẫn [đứng vững được].',
        },
      ],
      pronunciation: [
        {
          sound: 'refute /rɪˈfjuːt/ · countervailing /ˌkaʊn.t̬ɚˈveɪ.lɪŋ/',
          ipa: '/rɪˈfjuːt · ˌkaʊn.t̬ɚˈveɪ.lɪŋ/',
          tip: {
            vi: 'Nhấn âm 2 FYOOT trong "refute" và âm 3 VAY in "countervailing".',
            en: 'Stress FYOOT in "refute" and VAY in "countervailing".',
          },
          example: 'concede · refute · countervailing · tenable',
        },
      ],
      audioLines: [
        'Dismissing critics casually weakens your credibility in any C1 argumentative essay.',
        'Instead, concede the strongest countervailing point right at the start of your rebuttal paragraph.',
        'Then deploy concrete evidence to refute why that objection cannot outweigh broader systemic gains.',
        'Showing why an alternative is no longer tenable turns balanced prose into persuasive authority.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn giảng, trả lời 3 câu hỏi kiểm tra và nói một câu nhượng bộ–bác bỏ hoàn chỉnh về chủ đề cấm xe máy xăng.',
          en: 'Listen to the briefing, complete the 3-item quiz, and speak one concession-plus-refutation sentence on urban vehicle bans.',
        },
      ],
      voicePromptEn: 'Although we must concede countervailing transition costs, empirical outcomes refute the view that delay remains tenable.',
      voicePromptVi: 'Dù ta phải thừa nhận các chi phí chuyển đổi đối trọng, kết quả thực nghiệm bác bỏ quan điểm cho rằng trì hoãn vẫn chấp nhận được.',
      nextDayTeaser: {
        vi: 'Ngày 3: Viết C1 Task 2 — Đề xuất giải pháp & Báo cáo chuyên môn khả thi!',
        en: 'Day 3: C1 Task 2 — Formal proposals, reports & actionable recommendations!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe hướng dẫn viết phản biện chuẩn C1 và chọn đáp án đúng nhất.',
          en: 'Listen to the C1 argumentation briefing and select the best answer.',
        },
        items: [
          {
            id: 'w419-d2-q1',
            audioText: 'Dismissing critics casually weakens your credibility in any C1 argumentative essay.',
            question: {
              vi: 'Hành động nào làm suy yếu độ tin cậy của bài luận C1?',
              en: 'What habit undermines a writer’s credibility in a C1 essay?',
            },
            options: [
              'Acknowledging opposing logic with precision',
              'Brushing aside opposing views without engagement',
              'Presenting statistical evidence in body paragraphs',
              'Defining evaluation criteria in the introduction',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Gạt bỏ ý kiến phản đối một cách qua loa làm giảm tính thuyết phục và độ tin cậy của người viết.',
              en: 'Casually dismissing critics weakens credibility instead of strengthening your argument.',
            },
          },
          {
            id: 'w419-d2-q2',
            audioText: 'Instead, concede the strongest countervailing point right at the start of your rebuttal paragraph.',
            question: {
              vi: 'Người viết nên đặt bước nhượng bộ (concession) ở đâu trong đoạn phản biện?',
              en: 'Where does the speaker advise placing the concession?',
            },
            options: [
              'Hidden inside the final footnote only',
              'At the opening of the rebuttal paragraph',
              'Inside the title of the essay',
              'Only if the essay runs under word count',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nên thừa nhận điểm đối trọng mạnh nhất ngay đầu đoạn phản biện trước khi đưa dẫn chứng bác bỏ.',
              en: 'Conceding the strongest countervailing point at the start of the rebuttal paragraph sets up a strong response.',
            },
          },
          {
            id: 'w419-d2-q3',
            audioText: 'Showing why an alternative is no longer tenable turns balanced prose into persuasive authority.',
            question: {
              vi: 'Điều gì giúp văn phong cân bằng trở nên có sức nặng thuyết phục?',
              en: 'What elevates balanced prose into persuasive authority?',
            },
            options: [
              'Avoiding clear conclusions altogether',
              'Demonstrating why an opposing alternative fails to hold up',
              'Repeating the same example three times',
              'Using informal slang for emphasis',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chứng minh rõ vì sao phương án đối lập không còn đứng vững được (no longer tenable) tạo uy lực thuyết phục.',
              en: 'Demonstrating why an alternative is no longer tenable gives balanced writing persuasive authority.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-writing-task2-proposals-reports',
      title: {
        vi: 'Thi thử Viết C1 Task 2: Báo cáo & Đề xuất hành động khả thi',
        en: 'C1 Writing Task 2: Proposals, Reports & Actionable Scope',
      },
      subtitle: {
        vi: 'streamline, viable, allocate, contingent on',
        en: 'Write structured executive proposals with clear ownership and outcomes',
      },
      goal: {
        vi: 'Xây dựng đề xuất hoặc báo cáo Task 2 có tiêu đề mục rõ ràng, phân bổ nguồn lực hợp lý và điều kiện thực thi cụ thể.',
        en: 'Structure C1 proposals and reports with crisp headings, resource allocation, and realistic conditions.',
      },
      intro: {
        vi: 'Trong Task 2 (Proposal / Report), người đọc mục tiêu thường là ban lãnh đạo hoặc hội đồng phê duyệt ngân sách. Họ không cần khẩu hiệu hoa mỹ—họ cần thấy phương án tinh gọn, khả thi, phân bổ vốn rõ ràng và điều kiện thành công minh bạch.',
        en: 'In Task 2 proposals and reports, you address decision-makers—not general readers. Executives value streamlined operations, viable pilots, smart budget allocation, and transparent success conditions.',
      },
      vocab: [
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh gọn, hợp lý hóa quy trình để bớt rườm rà',
          example: 'Digitizing vendor onboarding will streamline approvals from three weeks to forty-eight hours.',
          exampleVi: 'Số hóa quy trình tiếp nhận nhà cung cấp sẽ tinh gọn thời gian duyệt từ ba tuần xuống bốn mươi tám giờ.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi, đủ sức sống và hiệu quả để vận hành lâu dài',
          example: 'Solar battery storage offers a commercially viable backup for remote island clinics.',
          exampleVi: 'Hệ thống pin lưu trữ mặt trời mang lại phương án dự phòng khả thi về thương mại cho các trạm y tế đảo xa.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (ngân sách, nhân lực, thời gian) theo mục tiêu',
          example: 'The department should allocate fifteen percent of Q3 savings to staff mentorship.',
          exampleVi: 'Phòng ban nên phân bổ mười lăm phần trăm khoản tiết kiệm quý ba cho hoạt động kèm cặp nhân sự.',
        },
        {
          en: 'contingent on',
          ipa: '/kənˈtɪn.dʒənt ɑːn/',
          vi: 'tùy thuộc vào, có điều kiện gắn liền với',
          example: 'Phase-two expansion remains contingent on hitting ninety-percent adoption in the pilot district.',
          exampleVi: 'Việc mở rộng giai đoạn hai vẫn tùy thuộc vào việc đạt tỷ lệ tiếp nhận chín mươi phần trăm tại quận thí điểm.',
        },
      ],
      patterns: [
        {
          en: 'To [streamline] operations, we recommend a [viable] two-stage plan: [allocate] seed funds now, with scale-up [contingent on] quarterly metrics.',
          vi: 'Để [tinh gọn] vận hành, chúng tôi đề xuất lộ trình hai giai đoạn [khả thi]: [phân bổ] vốn khởi động ngay, còn việc nhân rộng [tùy thuộc vào] chỉ số theo quý.',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/ · allocate /ˈæl.ə.keɪt/',
          ipa: '/ˈvaɪ.ə.bəl · ˈæl.ə.keɪt/',
          tip: {
            vi: 'Đọc rõ nguyên âm đôi /aɪ/ ở âm đầu "viable"; nhấn âm đầu AL trong "allocate".',
            en: 'Articulate /aɪ/ clearly in "viable"; stress AL in "allocate".',
          },
          example: 'streamline · viable · allocate · contingent on',
        },
      ],
      audioLines: [
        'Executive proposals stand out when each subheading leads straight to an actionable recommendation.',
        'Explain how your proposal will streamline bottlenecks rather than merely listing complaints.',
        'Specify exactly where to allocate budget so the committee sees a financially viable path.',
        'Make phase-two rollout contingent on measurable benchmarks to prove realistic foresight.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi trình bày miệng một đề xuất 30 giây nhằm tinh gọn quy trình học tập hoặc làm việc của nhóm bạn.',
          en: 'Listen to the 4 lines, then pitch a 30-second oral proposal to streamline a workflow at work or university.',
        },
      ],
      voicePromptEn: 'If we allocate resources wisely to streamline onboarding, a viable rollout becomes contingent on clear quarterly milestones.',
      voicePromptVi: 'Nếu ta phân bổ nguồn lực khôn ngoan để tinh gọn quy trình hội nhập, việc triển khai khả thi sẽ gắn với các cột mốc quý rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tinh chỉnh văn phong C1 — Danh từ hóa, độ súc tích & kiểm soát sắc thái trang trọng!',
        en: 'Day 4: C1 Prose Craft — Nominalization, concision & register control!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-writing-nominalization-register-concision',
      title: {
        vi: 'Thi thử Viết C1: Danh từ hóa, Độ súc tích & Kiểm soát văn phong',
        en: 'C1 Writing: Nominalization, Concision & Register Mastery',
      },
      subtitle: {
        vi: 'proliferation, implementation, colloquial, concision',
        en: 'Replace wordy clauses with crisp formal nouns without losing clarity',
      },
      goal: {
        vi: 'Kiểm soát nhất quán văn phong trang trọng chuẩn C1 bằng danh từ hóa tự nhiên và loại bỏ diễn đạt khẩu ngữ hoặc rườm rà.',
        en: 'Maintain consistent formal register in C1 prose via natural nominalization and tight concision.',
      },
      intro: {
        vi: 'Sự khác biệt lớn giữa bài viết B2 và C1 nằm ở mật độ ý tưởng trên mỗi câu. Biết danh từ hóa đúng chỗ (ví dụ đổi "when cities grow too fast" thành "rapid urban proliferation") và giữ văn phong nhất quán giúp câu văn vừa trang trọng vừa gọn sắc.',
        en: 'C1 writing packs sharper meaning into fewer words. Strategic nominalization and disciplined register prevent informal slips while preserving crisp readability.',
      },
      vocab: [
        {
          en: 'proliferation',
          ipa: '/prəˌlɪf.əˈreɪ.ʃən/',
          vi: 'sự gia tăng nhanh chóng, bùng nổ về số lượng',
          example: 'The rapid proliferation of short-form video has reshaped attention habits across generations.',
          exampleVi: 'Sự bùng nổ nhanh chóng của video ngắn đã định hình lại thói quen chú ý qua nhiều thế hệ.',
        },
        {
          en: 'implementation',
          ipa: '/ˌɪm.plə.menˈteɪ.ʃən/',
          vi: 'sự triển khai thực thi vào thực tế',
          example: 'Policy design often looks flawless on paper until uneven local implementation reveals gaps.',
          exampleVi: 'Thiết kế chính sách thường trông hoàn hảo trên giấy cho tới khi việc triển khai thiếu đồng đều ở địa phương bộc lộ lỗ hổng.',
        },
        {
          en: 'colloquial',
          ipa: '/kəˈloʊ.kwi.əl/',
          vi: 'thuộc văn nói thân mật, khẩu ngữ (không hợp báo cáo trang trọng)',
          example: 'Avoid dropping colloquial fillers such as "a bunch of stuff" into formal C1 reports.',
          exampleVi: 'Tránh đưa các từ đệm khẩu ngữ như "a bunch of stuff" vào báo cáo trang trọng trình độ C1.',
        },
        {
          en: 'concision',
          ipa: '/kənˈsɪʒ.ən/',
          vi: 'sự súc tích, cô đọng không thừa chữ',
          example: 'Editing for concision trims empty padding so every verb carries genuine weight.',
          exampleVi: 'Biên tập theo hướng súc tích giúp cắt bỏ phần đệm rỗng để mỗi động từ đều mang sức nặng thật sự.',
        },
      ],
      patterns: [
        {
          en: 'Replacing [colloquial] padding with [concision] clarifies how rapid [proliferation] complicates policy [implementation].',
          vi: 'Thay thế phần đệm [khẩu ngữ] bằng sự [súc tích] giúp làm rõ cách sự [bùng nổ nhanh] gây phức tạp cho việc [triển khai] chính sách.',
        },
      ],
      pronunciation: [
        {
          sound: 'proliferation /prəˌlɪf.əˈreɪ.ʃən/ · colloquial /kəˈloʊ.kwi.əl/',
          ipa: '/prəˌlɪf.əˈreɪ.ʃən · kəˈloʊ.kwi.əl/',
          tip: {
            vi: 'Nhấn âm RAY trong "proliferation" và LOH trong "colloquial".',
            en: 'Stress RAY in "proliferation" and LOH in "colloquial".',
          },
          example: 'proliferation · implementation · colloquial · concision',
        },
      ],
      audioLines: [
        'One misplaced colloquial idiom can instantly disrupt the authority of an otherwise strong report.',
        'Nominalization compresses sprawling clauses into tight nouns like proliferation or implementation.',
        'Still, balance matters—true concision favors clear verbs over bloated academic chains.',
        'Read your final draft aloud in your head to spot awkward register shifts immediately.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi chuyển câu khẩu ngữ "Lots of new apps are popping up everywhere and making privacy rules hard to put in place" sang một câu C1 trang trọng.',
          en: 'Listen to the 4 lines, then upgrade "Lots of new apps are popping up everywhere and making privacy rules hard to put in place" into crisp C1 register.',
        },
      ],
      voicePromptEn: 'Replacing colloquial phrasing with concision shows how rapid proliferation complicates smooth implementation.',
      voicePromptVi: 'Thay diễn đạt khẩu ngữ bằng sự súc tích làm rõ cách sự bùng nổ nhanh gây phức tạp cho quá trình triển khai suôn sẻ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp Viết & Phản biện C1 — Soát mạch logic & Nâng lực câu kết!',
        en: 'Day 5: Writing & Argumentation Synthesis — Logic auditing & memorable closings!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-writing-argument-audit-synthesis',
      title: {
        vi: 'Tổng hợp Viết C1: Kiểm toán mạch logic & Kết bài ấn tượng',
        en: 'Full Writing Synthesis: Logic Auditing & Impactful Conclusions',
      },
      subtitle: {
        vi: 'coherence, substantive, reiterate, culminate',
        en: 'Proofread arguments for logical unity and authoritative closure',
      },
      goal: {
        vi: 'Biết cách tự rà soát bài viết C1 trong 5 phút cuối để siết chặt độ gắn kết ý và viết câu kết đọng lại tầm nhìn.',
        en: 'Run a 5-minute C1 self-audit to tighten paragraph coherence and craft resonant conclusions.',
      },
      intro: {
        vi: 'Năm phút cuối giờ thi Viết không chỉ để sửa lỗi chính tả "s/es" mà là lúc kiểm tra xem đoạn thân bài có thực sự chứng minh được mở bài không. Hôm nay bạn luyện quy trình kiểm toán lập luận trước khi nộp bài.',
        en: 'The last five minutes of a C1 Writing exam do more than fix commas—they verify that every body paragraph substantiates your opening thesis and culminates in a memorable closing claim.',
      },
      vocab: [
        {
          en: 'coherence',
          ipa: '/koʊˈhɪr.əns/',
          vi: 'tính mạch lạc, thông suốt về mặt ý tưởng',
          example: 'Global coherence improves when topic sentences echo key terms introduced in the thesis.',
          exampleVi: 'Tính mạch lạc toàn bài tăng lên khi các câu chủ đề lặp lại khéo léo từ khóa đã nêu trong luận điểm mở đầu.',
        },
        {
          en: 'substantive',
          ipa: '/ˈsʌb.stən.tɪv/',
          vi: 'có thực chất, giàu nội dung và giá trị thực tế',
          example: 'Every paragraph needs one substantive mechanism explaining why an effect occurs, not mere repetition.',
          exampleVi: 'Mỗi đoạn cần một cơ chế thực chất giải thích vì sao hệ quả xảy ra, chứ không chỉ lặp lại ý.',
        },
        {
          en: 'reiterate',
          ipa: '/riˈɪt̬.ə.reɪt/',
          vi: 'nhắc lại với cách diễn đạt mới để khắc sâu trọng tâm',
          example: 'In the conclusion, reiterate your judgment in fresh wording rather than copying sentence one.',
          exampleVi: 'Ở phần kết bài, hãy khẳng định lại nhận định bằng cách diễn đạt mới mẻ thay vì chép lại câu mở đầu.',
        },
        {
          en: 'culminate',
          ipa: '/ˈkʌl.mə.neɪt/',
          vi: 'dẫn đến đỉnh điểm, khép lại bằng kết quả tổng hòa',
          example: 'Three tightly argued sections should culminate in a clear forward-looking recommendation.',
          exampleVi: 'Ba phần lập luận chặt chẽ nên khép lại bằng một khuyến nghị hướng tới tương lai rõ ràng.',
        },
      ],
      patterns: [
        {
          en: 'Strong [coherence] requires [substantive] evidence across body sections that [culminate] by [reiterating] your core judgment freshly.',
          vi: 'Tính [mạch lạc] vững vàng đòi hỏi dẫn chứng [thực chất] xuyên suốt các đoạn thân bài để [khép lại] bằng cách [khẳng định lại] nhận định cốt lõi đầy mới mẻ.',
        },
      ],
      pronunciation: [
        {
          sound: 'coherence /koʊˈhɪr.əns/ · substantive /ˈsʌb.stən.tɪv/',
          ipa: '/koʊˈhɪr.əns · ˈsʌb.stən.tɪv/',
          tip: {
            vi: 'Nhấn âm 2 HEAR trong "coherence" và âm đầu SUB trong "substantive".',
            en: 'Stress HEAR in "coherence" and SUB in "substantive".',
          },
          example: 'coherence · substantive · reiterate · culminate',
        },
      ],
      audioLines: [
        'Reserve five final minutes on exam day to audit global coherence before checking minor punctuation.',
        'Ask whether each paragraph provides substantive reasoning rather than padded generalizations.',
        'Your closing lines should reiterate the verdict in fresher, sharper phrasing than the introduction.',
        'Ideally, the whole argument should culminate in one memorable implication for future action.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một đoạn kết 3 câu cho bài luận về vai trò của giáo dục nghề nghiệp trong kỷ nguyên AI.',
          en: 'Listen to the 4 lines, then speak a 3-sentence C1 conclusion on vocational education in the AI era.',
        },
      ],
      voicePromptEn: 'Substantive evidence maintains essay coherence so that all sections culminate by reiterating a clear recommendation.',
      voicePromptVi: 'Dẫn chứng thực chất giữ sự mạch lạc cho bài luận để mọi phần khép lại bằng cách khẳng định lại khuyến nghị rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Dựng luận điểm & Phản biện C1 trong 8 giây!',
        en: 'Day 6: Speed Drill — Rapid thesis framing & rebuttal reflexes in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week419-writing-argumentation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Lập luận & Bác bỏ C1 trong 8 giây',
        en: 'Speed Drill: Rapid Thesis Framing & Counter-Rebuttals',
      },
      subtitle: {
        vi: 'rebuttal, empirical, untenable, nuanced',
        en: 'Formulate razor-sharp arguments orally before putting pen to paper',
      },
      goal: {
        vi: 'Luyện khả năng phác thảo miệng luận điểm chính và đòn phản biện trong 8 giây để tăng tốc lập dàn ý bài thi Viết C1.',
        en: 'Draft thesis statements and rebuttals orally within 8 seconds to accelerate C1 essay outlining.',
      },
      intro: {
        vi: 'Thí sinh viết chậm thường mất 15 phút đầu chỉ để nghĩ xem nên đứng về phía nào. Khi bạn bật ra được luận điểm và câu phản biện sắc gọn bằng miệng trong 8 giây, thời gian lập dàn ý sẽ rút gọn một nửa!',
        en: 'Slow writers lose fifteen minutes simply deciding what to argue. Once you can articulate a nuanced thesis and empirical rebuttal aloud in 8 seconds, essay outlining takes half the time!',
      },
      vocab: [
        {
          en: 'rebuttal',
          ipa: '/rɪˈbʌt̬.əl/',
          vi: 'lời phản bác trực diện kèm lập luận chứng minh',
          example: 'A sharp rebuttal tackles the opponent’s central premise rather than nibbling at trivial wording.',
          exampleVi: 'Một đòn phản bác sắc bén đánh trúng tiền đề trung tâm của đối phương chứ không bắt bẻ câu chữ vụn vặt.',
        },
        {
          en: 'empirical',
          ipa: '/ɪmˈpɪr.ɪ.kəl/',
          vi: 'dựa trên thực nghiệm, quan sát và dữ liệu đo đạc thực tế',
          example: 'Policy proposals gain instant weight when anchored in empirical pilot results.',
          exampleVi: 'Các đề xuất chính sách có sức nặng ngay lập tức khi neo vào kết quả thí điểm thực nghiệm.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể đứng vững, vô lý khi đối chiếu thực tế',
          example: 'Ignoring rising maintenance debt makes the current budget model fiscally untenable.',
          exampleVi: 'Phớt lờ khoản nợ bảo trì ngày càng tăng khiến mô hình ngân sách hiện tại không thể trụ vững về tài chính.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'giàu sắc thái, cân bằng đa chiều',
          example: 'A nuanced thesis acknowledges regional variation before issuing a national recommendation.',
          exampleVi: 'Một luận điểm giàu sắc thái ghi nhận khác biệt vùng miền trước khi đưa ra khuyến nghị toàn quốc.',
        },
      ],
      patterns: [
        {
          en: 'My [nuanced] [rebuttal] rests on [empirical] trends showing why blanket bans prove [untenable].',
          vi: 'Lời [phản bác] [giàu sắc thái] của tôi dựa trên xu hướng [thực nghiệm] cho thấy vì sao lệnh cấm đồng loạt không thể [đứng vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'rebuttal /rɪˈbʌt̬.əl/ · empirical /ɪmˈpɪr.ɪ.kəl/',
          ipa: '/rɪˈbʌt̬.əl · ɪmˈpɪr.ɪ.kəl/',
          tip: {
            vi: 'Nhấn âm 2 BUT trong "rebuttal" và âm 2 PIR trong "empirical".',
            en: 'Stress BUT in "rebuttal" and PIR in "empirical".',
          },
          example: 'rebuttal · empirical · untenable · nuanced',
        },
      ],
      audioLines: [
        'Fast oral outlining prevents blank-page paralysis during high-stakes writing exams.',
        'Frame a nuanced thesis first, then anticipate the strongest rebuttal immediately.',
        'Test whether your opponent’s premise becomes untenable once empirical data enters the picture.',
        'Complete today’s three 8-second argumentation drills with crisp precision.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 bài Speed Drill trong 8 giây/câu để luyện phản xạ xây luận điểm và phản bác.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each to sharpen rapid thesis and rebuttal framing.',
        },
      ],
      voicePromptEn: 'An empirical rebuttal exposes why an oversimplified premise is untenable while preserving a nuanced thesis.',
      voicePromptVi: 'Một lập luận phản bác thực nghiệm phơi bày vì sao tiền đề đơn giản hóa quá mức không đứng vững được trong khi vẫn giữ luận điểm tinh tế.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai bảo vệ Đề xuất C1 trước Giám khảo phản biện Marcus!',
        en: 'Day 7: Role-play an oral defense of your C1 Proposal with Reviewer Marcus!',
      },
      speedDrill: [
        {
          id: 'w419-sd1',
          promptEn: 'Essay prompt: "Should cities ban private cars from historic centers?" Frame a nuanced thesis with one clear criterion in 8 seconds.',
          promptVi: 'Đề bài: "Thành phố có nên cấm ô tô cá nhân ở khu trung tâm cổ không?" Dựng luận điểm giàu sắc thái kèm một tiêu chí rõ trong 8 giây.',
          sampleAnswerEn: 'Judged by the criterion of liveability, partial restrictions are warranted, provided reliable transit serves elderly and disabled commuters.',
          sampleAnswerVi: 'Đánh giá theo tiêu chí chất lượng sống, việc hạn chế từng phần là hợp lý miễn là có giao thông tin cậy phục vụ người cao tuổi và người khuyết tật.',
          targetSeconds: 8,
        },
        {
          id: 'w419-sd2',
          promptEn: 'A critic argues remote learning can replace universities completely. Deliver an empirical rebuttal.',
          promptVi: 'Một nhà phê bình cho rằng học trực tuyến có thể thay thế hoàn toàn đại học. Đưa ra phản bác dựa trên thực tế.',
          sampleAnswerEn: 'While online access lowers costs, empirical dropout rates refute the claim that screen-only study replaces mentorship.',
          sampleAnswerVi: 'Dù học trực tuyến giảm chi phí, tỷ lệ bỏ học thực tế bác bỏ nhận định rằng việc chỉ nhìn màn hình có thể thay thế sự kèm cặp.',
          targetSeconds: 8,
        },
        {
          id: 'w419-sd3',
          promptEn: 'Upgrade this colloquial report sentence into formal C1 concision: "We gotta spend way more cash right now on fixing old pipes."',
          promptVi: 'Nâng cấp câu khẩu ngữ sau thành văn phong báo cáo C1 súc tích: "We gotta spend way more cash right now on fixing old pipes."',
          sampleAnswerEn: 'Urgent capital allocation toward aging water-main replacement is warranted before maintenance failures escalate.',
          sampleAnswerVi: 'Việc phân bổ vốn khẩn cấp để thay thế đường ống nước xuống cấp là hoàn toàn hợp lý trước khi sự cố bảo trì leo thang.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week419-proposal-defense-roleplay',
      title: {
        vi: 'Nhập vai: Bảo vệ Đề xuất C1 trước Hội đồng phản biện Marcus',
        en: 'Role-Play: Defending Your C1 Proposal with Reviewer Marcus',
      },
      subtitle: {
        vi: 'rigorous, ramification, amend, endorse',
        en: '6-turn formal proposal review & argumentation defense',
      },
      goal: {
        vi: 'Bảo vệ thuyết phục bản đề xuất C1 trước những câu hỏi phản biện gắt gao và điều chỉnh điều khoản hợp lý để được phê duyệt.',
        en: 'Defend a C1 proposal under rigorous questioning and refine conditions to win formal endorsement.',
      },
      intro: {
        vi: 'Bạn vừa nộp một đề xuất cải tổ chương trình đào tạo nội bộ và đang bảo vệ trực tiếp trước Giám đốc thẩm định Marcus. Ông ấy sẽ soi kỹ tiền đề, ngân sách và hệ quả dài hạn—hãy trả lời chắc chắn, điềm tĩnh và chuẩn văn phong C1!',
        en: 'You have submitted a C1 workplace-upskilling proposal and are defending it before Chief Reviewer Marcus. Handle tough probes about premises, budget limits, and policy ramifications to secure his endorsement.',
      },
      vocab: [
        {
          en: 'rigorous',
          ipa: '/ˈrɪɡ.ɚ.əs/',
          vi: 'nghiêm ngặt, chặt chẽ và kỹ lưỡng từng bước',
          example: 'Every pilot proposal undergoes rigorous scrutiny before receiving multi-year funding.',
          exampleVi: 'Mọi đề xuất thí điểm đều trải qua khâu thẩm định nghiêm ngặt trước khi được cấp vốn nhiều năm.',
        },
        {
          en: 'ramification',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən/',
          vi: 'hệ lụy, tác động lan tỏa phức tạp về sau',
          example: 'Cutbacks in junior mentorship carry long-term ramifications for leadership succession.',
          exampleVi: 'Cắt giảm kèm cặp nhân sự trẻ kéo theo những hệ lụy dài hạn cho đội ngũ kế cận lãnh đạo.',
        },
        {
          en: 'amend',
          ipa: '/əˈmend/',
          vi: 'tu chỉnh, sửa đổi bổ sung một điều khoản cho hoàn thiện hơn',
          example: 'We are ready to amend clause three to cap quarterly contractor expenses.',
          exampleVi: 'Chúng tôi sẵn sàng sửa đổi điều khoản ba để áp trần chi phí thuê ngoài theo quý.',
        },
        {
          en: 'endorse',
          ipa: '/ɪnˈdɔːrs/',
          vi: 'chính thức tán thành, phê duyệt hoặc bảo chứng ủng hộ',
          example: 'Once pilot safeguards were added, the steering committee agreed to endorse the rollout.',
          exampleVi: 'Khi các cơ chế bảo vệ thí điểm được bổ sung, ban chỉ đạo đã đồng ý phê duyệt triển khai.',
        },
      ],
      patterns: [
        {
          en: 'Given the [rigorous] budget review and possible [ramifications], we can [amend] the timeline so you can [endorse] phase one.',
          vi: 'Trước khâu thẩm định [nghiêm ngặt] và các [hệ lụy] có thể xảy ra, chúng tôi có thể [tu chỉnh] lộ trình để ông [phê duyệt] giai đoạn một.',
        },
      ],
      pronunciation: [
        {
          sound: 'rigorous /ˈrɪɡ.ɚ.əs/ · ramification /ˌræm.ə.fəˈkeɪ.ʃən/',
          ipa: '/ˈrɪɡ.ɚ.əs · ˌræm.ə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu RIG trong "rigorous" và âm KAY trong "ramification".',
            en: 'Stress RIG in "rigorous" and KAY in "ramification".',
          },
          example: 'rigorous · ramification · amend · endorse',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Your written proposal reads cleanly, yet I want to test its overarching premise under rigorous questioning.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Author',
          text: 'Gladly—measured against long-term retention as our main criterion, targeted mentorship is warranted.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'What about countervailing budget pressures? Could mandatory training carry staffing ramifications?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Author',
          text: 'I concede scheduling pressure initially, yet high turnover makes inaction far more untenable over twelve months.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Fair point. Would you amend the funding request to tie expansion strictly to pilot outcomes?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Author',
          text: 'Certainly—making phase two contingent on verified metrics gives you a viable plan you can endorse confidently.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt bảo vệ đề xuất cùng Marcus và tự chấm điểm bản thân theo 5 tiêu chí Tuần 419.',
          en: 'Complete all 6 proposal-defense turns with Marcus and score your performance on the Week 419 rubric.',
        },
      ],
      voicePromptEn: 'After rigorous review of potential ramifications, we will amend the pilot metrics so the board can endorse rollout.',
      voicePromptVi: 'Sau khi rà soát nghiêm ngặt các hệ lụy tiềm ẩn, chúng tôi sẽ tu chỉnh chỉ số thí điểm để hội đồng có thể phê duyệt triển khai.',
      nextDayTeaser: {
        vi: 'Tuần 420: Tổng ôn toàn diện 135 tuần B2 → C1!',
        en: 'Week 420: Full 135-Week B2→C1 Comprehensive Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi bảo vệ Đề xuất C1 trước Giám đốc thẩm định Marcus.',
          en: 'Formal C1 Proposal Review & Oral Defense with Chief Reviewer Marcus.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Tác giả đề xuất (Proposal Author)',
        lines: [
          {
            speaker: 'partner',
            en: 'I have reviewed your report on streamlining staff onboarding. Why should the board consider this capital allocation warranted right now?',
            vi: 'Tôi đã xem báo cáo của bạn về việc tinh gọn hội nhập nhân sự. Vì sao hội đồng nên coi khoản phân bổ vốn này là hợp lý ngay lúc này?',
          },
          {
            speaker: 'learner',
            en: 'Evaluated against the criterion of first-year retention, the premise is clear: empirical turnover losses make delaying reform fiscally untenable.',
            vi: 'Đánh giá theo tiêu chí tỷ lệ giữ chân năm đầu, tiền đề rất rõ: tổn thất nghỉ việc thực tế khiến việc trì hoãn cải cách không thể đứng vững về tài chính.',
            hint: {
              vi: 'Dùng "criterion", "premise", "empirical" và "untenable".',
              en: 'Use "criterion", "premise", "empirical", and "untenable".',
            },
          },
          {
            speaker: 'partner',
            en: 'That is a cogent rationale. Still, what countervailing operational ramifications might hit busy team leads during Q2?',
            vi: 'Lý lẽ chặt chẽ đấy. Nhưng còn những hệ lụy vận hành đối trọng nào có thể ảnh hưởng các trưởng nhóm bận rộn trong quý hai?',
          },
          {
            speaker: 'learner',
            en: 'I concede short-term coaching hours will dip slightly, yet concise digital modules mitigate friction and refute fears of lost output.',
            vi: 'Tôi thừa nhận giờ hướng dẫn ngắn hạn sẽ giảm nhẹ, nhưng học phần số súc tích sẽ giảm nhẹ ma sát và bác bỏ nỗi lo hụt sản lượng.',
            hint: {
              vi: 'Dùng "concede", "concise", "mitigate" và "refute".',
              en: 'Use "concede", "concise", "mitigate", and "refute".',
            },
          },
          {
            speaker: 'partner',
            en: 'Under our rigorous governance rules, what safeguard would you amend before asking us to endorse the full budget?',
            vi: 'Theo quy tắc quản trị nghiêm ngặt của chúng tôi, bạn sẵn sàng tu chỉnh cơ chế bảo vệ nào trước khi đề nghị phê duyệt toàn bộ ngân sách?',
          },
          {
            speaker: 'learner',
            en: 'We can amend section four to allocate only pilot funding first, leaving scale-up contingent on substantive Q3 retention gains.',
            vi: 'Chúng tôi có thể tu chỉnh mục bốn để chỉ phân bổ vốn thí điểm trước, còn việc nhân rộng sẽ tùy thuộc vào mức tăng giữ chân thực chất ở quý ba.',
            hint: {
              vi: 'Kết hợp "amend", "allocate", "contingent on" và "substantive".',
              en: 'Combine "amend", "allocate", "contingent on", and "substantive".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_420 = buildWeekLessons({
  weekNumber: 420,
  level: 'Level B2→C1',
  weekTitleVi: 'Tổng ôn toàn diện 135 tuần B2 → C1',
  weekTitleEn: 'Full 135-Week B2→C1 Comprehensive Review',
  days: [
    {
      dayNumber: 1,
      slug: 'review-c1-lexis-collocation-precision',
      title: {
        vi: 'Tổng ôn 135 tuần (Phần 1): Từ vựng, Kết hợp từ & Độ chính xác C1',
        en: '135-Week Review (Part 1): Lexical Precision & Collocations',
      },
      subtitle: {
        vi: 'ubiquitous, indispensable, pragmatic, meticulous',
        en: 'Consolidate high-frequency C1 collocations across academic & work domains',
      },
      goal: {
        vi: 'Hệ thống lại nhóm từ vựng và kết hợp từ C1 trụ cột đã học suốt 135 tuần để sử dụng tự nhiên không cần tra cứu.',
        en: 'Consolidate core C1 collocations across 135 weeks for effortless, accurate recall.',
      },
      intro: {
        vi: 'Chặng đường 135 tuần từ B2 lên C1 sắp hoàn tất! Trong tuần tổng ôn toàn diện này, bạn kết nối lại bốn trụ cột đã làm nên đẳng cấp C1: độ chính xác từ vựng, cấu trúc ngữ pháp nâng cao, sắc thái giao tiếp và phản xạ đa kỹ năng.',
        en: 'Your 135-week climb from B2 to C1 is nearing completion! This comprehensive review reconnects all four C1 pillars: lexical precision, advanced syntax, pragmatic nuance, and integrated fluency.',
      },
      vocab: [
        {
          en: 'ubiquitous',
          ipa: '/juːˈbɪk.wə.təs/',
          vi: 'có mặt ở khắp mọi nơi, phổ biến rộng khắp',
          example: 'Algorithmic recommendations have become so ubiquitous that users rarely notice how choices are curated.',
          exampleVi: 'Gợi ý thuật toán đã trở nên phổ biến khắp nơi đến mức người dùng hiếm khi nhận ra lựa chọn đang được sàng lọc thế nào.',
        },
        {
          en: 'indispensable',
          ipa: '/ˌɪn.dɪˈspen.sə.bəl/',
          vi: 'không thể thiếu được, cực kỳ thiết yếu',
          example: 'Critical source checking remains an indispensable habit in an era of synthetic media.',
          exampleVi: 'Kiểm chứng nguồn tin phản biện vẫn là thói quen không thể thiếu trong kỷ nguyên truyền thông tổng hợp.',
        },
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực tế, chú trọng hiệu quả vận hành hơn lý thuyết suông',
          example: 'A pragmatic compromise preserved the coalition while delivering measurable budget relief.',
          exampleVi: 'Một thỏa hiệp thực tế đã giữ vững liên minh đồng thời mang lại giảm tải ngân sách đo lường được.',
        },
        {
          en: 'meticulous',
          ipa: '/məˈtɪk.jə.ləs/',
          vi: 'tỉ mỉ, cẩn trọng từng chi tiết nhỏ',
          example: 'Her meticulous preparation turned a complex cross-border audit into a smooth briefing.',
          exampleVi: 'Sự chuẩn bị tỉ mỉ của cô ấy đã biến cuộc kiểm toán xuyên biên giới phức tạp thành buổi báo cáo suôn sẻ.',
        },
      ],
      patterns: [
        {
          en: 'While digital shortcuts are [ubiquitous], [meticulous] judgment and [pragmatic] habits remain [indispensable] at C1.',
          vi: 'Dù các lối tắt số [có mặt khắp nơi], óc phán đoán [tỉ mỉ] và thói quen [thực tế] vẫn [không thể thiếu] ở trình độ C1.',
        },
      ],
      pronunciation: [
        {
          sound: 'ubiquitous /juːˈbɪk.wə.təs/ · meticulous /məˈtɪk.jə.ləs/',
          ipa: '/juːˈbɪk.wə.təs · məˈtɪk.jə.ləs/',
          tip: {
            vi: 'Nhấn âm 2 BIK trong "ubiquitous" và âm 2 TIK trong "meticulous" (giữ /-əs/ nhẹ cuối từ).',
            en: 'Stress BIK in "ubiquitous" and TIK in "meticulous" with a soft /-əs/ ending.',
          },
          example: 'ubiquitous · indispensable · pragmatic · meticulous',
        },
      ],
      audioLines: [
        'Across 135 weeks, your vocabulary expanded from general B2 words to exact C1 collocations.',
        'Though automated tools are now ubiquitous, human discernment remains indispensable in high-stakes communication.',
        'Combining meticulous accuracy with pragmatic adaptability lets you thrive in any international room.',
        'Notice how effortlessly these four adjectives anchor academic essays and workplace briefings alike.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt một đoạn tự thuật 3 câu nhìn lại thói quen học giúp bạn tiến bộ mạnh nhất suốt 135 tuần qua.',
          en: 'Listen to the 4 lines, then record a 3-sentence reflection on which study habit proved indispensable over your 135 weeks.',
        },
      ],
      voicePromptEn: 'Even as automated tools become ubiquitous, meticulous preparation and pragmatic judgment remain indispensable.',
      voicePromptVi: 'Ngay cả khi công cụ tự động xuất hiện khắp nơi, sự chuẩn bị tỉ mỉ và phán đoán thực tế vẫn không thể thiếu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Tổng ôn ngữ pháp & cú pháp C1 — Đảo ngữ, câu chẻ & điều kiện hỗn hợp (kèm quiz)!',
        en: 'Day 2: C1 Grammar & Syntax Audit — Inversion, clefts & mixed conditionals (with quiz)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'review-c1-advanced-syntax-inversion',
      title: {
        vi: 'Tổng ôn 135 tuần (Phần 2): Đảo ngữ, Câu chẻ & Mệnh đề rút gọn',
        en: '135-Week Review (Part 2): Inversion, Clefts & Advanced Syntax',
      },
      subtitle: {
        vi: 'notwithstanding, seldom, had it not been, thereby',
        en: 'Hear and deploy high-impact C1 grammar under real-time pressure',
      },
      goal: {
        vi: 'Nhận diện qua tai và nói chuẩn các cấu trúc ngữ pháp đỉnh cao của bậc C1 như đảo ngữ phủ định và câu điều kiện đảo ngữ.',
        en: 'Recognize by ear and produce C1 syntactic structures including negative inversion and participle links.',
      },
      intro: {
        vi: 'Ngữ pháp C1 không phải để khoe kiểu sách vở mà để tạo nhịp nhấn mạnh sắc bén: đảo ngữ ("Seldom have we seen..."), điều kiện đảo ngữ ("Had it not been for...") và trạng từ liên kết kết quả ("thereby"). Hôm nay bạn nghe và kích hoạt lại toàn bộ nhóm cấu trúc này.',
        en: 'C1 syntax exists for emphasis and flow, not stiffness. Negative inversion, inverted third conditionals, and result markers like "thereby" pack punch into both formal speech and analytical writing.',
      },
      vocab: [
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ/',
          vi: 'bất chấp, mặc cho (trang trọng, tương đương despite)',
          example: 'Supply bottlenecks notwithstanding, the engineering unit hit every safety target ahead of schedule.',
          exampleVi: 'Bất chấp các điểm nghẽn nguồn cung, đơn vị kỹ thuật vẫn đạt mọi chỉ tiêu an toàn trước hạn.',
        },
        {
          en: 'seldom',
          ipa: '/ˈsel.dəm/',
          vi: 'hiếm khi (khi đứng đầu câu kéo theo đảo ngữ trợ động từ)',
          example: 'Seldom has a single pilot study shifted municipal transit policy so decisively.',
          exampleVi: 'Hiếm khi nào một nghiên cứu thí điểm đơn lẻ lại làm xoay chuyển chính sách giao thông đô thị quyết liệt đến vậy.',
        },
        {
          en: 'had it not been',
          ipa: '/hæd ɪt nɑːt bɪn/',
          vi: 'nếu không nhờ có / nếu không vì (đảo ngữ điều kiện loại 3)',
          example: 'Had it not been for early community alerts, coastal damage would have doubled.',
          exampleVi: 'Nếu không nhờ cảnh báo sớm từ cộng đồng, thiệt hại ven biển hẳn đã tăng gấp đôi.',
        },
        {
          en: 'thereby',
          ipa: '/ˌðerˈbaɪ/',
          vi: 'nhờ đó mà, qua đó tạo ra kết quả (nối liền động từ V-ing)',
          example: 'The clinic extended evening hours, thereby cutting emergency-room wait times by a third.',
          exampleVi: 'Phòng khám đã kéo dài giờ làm buổi tối, qua đó giảm một phần ba thời gian chờ cấp cứu.',
        },
      ],
      patterns: [
        {
          en: '[Seldom] do reforms succeed overnight; [had it not been] for transparent trials—delays [notwithstanding]—trust would falter, [thereby] stalling growth.',
          vi: '[Hiếm khi] cải cách thành công chỉ sau một đêm; [nếu không nhờ] các thử nghiệm minh bạch—[bất chấp] chậm trễ—niềm tin sẽ lung lay, [qua đó] làm đình trệ tăng trưởng.',
        },
      ],
      pronunciation: [
        {
          sound: 'notwithstanding /ˌnɑːt.wɪθˈstæn.dɪŋ/ · thereby /ˌðerˈbaɪ/',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ · ˌðerˈbaɪ/',
          tip: {
            vi: 'Nhấn âm 3 STAND trong "notwithstanding" và âm 2 BY trong "thereby".',
            en: 'Stress STAND in "notwithstanding" and BY in "thereby".',
          },
          example: 'notwithstanding · seldom · had it not been · thereby',
        },
      ],
      audioLines: [
        'Seldom have regional planners aligned housing and clean transit so effectively in a single master plan.',
        'Initial resistance notwithstanding, residents backed the car-free plaza once local retail footfall climbed.',
        'Had it not been for three open town-hall workshops, misinformation might have derailed the entire vote.',
        'City staff also published weekly cost dashboards, thereby building durable public trust.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu trắc nghiệm nhận diện cấu trúc C1 và nói lại một câu dùng "Had it not been for...".',
          en: 'Listen to the 4 lines, complete the 3-item syntax quiz, and speak one original "Had it not been for..." sentence.',
        },
      ],
      voicePromptEn: 'Seldom does trust hold without transparency; open dashboards help teams align early, thereby preventing costly rework.',
      voicePromptVi: 'Hiếm khi niềm tin bền vững nếu thiếu minh bạch; bảng theo dõi công khai giúp các nhóm đồng bộ sớm, qua đó tránh phải làm lại tốn kém.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tổng ôn Sắc thái, Ngoại giao & Đọc vị ẩn ý đa văn hóa!',
        en: 'Day 3: Comprehensive Review — Pragmatics, diplomacy & reading between lines!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe đoạn tường thuật quy hoạch đô thị và chọn đáp án phản ánh đúng nhất ý nghĩa cấu trúc C1.',
          en: 'Listen to the urban planning extract and choose the option that captures each C1 structure accurately.',
        },
        items: [
          {
            id: 'w420-d2-q1',
            audioText: 'Initial resistance notwithstanding, residents backed the car-free plaza once local retail footfall climbed.',
            question: {
              vi: 'Cụm "Initial resistance notwithstanding" cho biết điều gì đã xảy ra?',
              en: 'What does "Initial resistance notwithstanding" indicate here?',
            },
            options: [
              'Opposition forced the city to cancel the plaza',
              'Residents supported the plaza despite early pushback',
              'Retail footfall fell sharply after cars were banned',
              'Only shop owners resisted the final design',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Notwithstanding" nghĩa là "bất chấp"—dù ban đầu có phản đối, cư dân cuối cùng đã ủng hộ quảng trường đi bộ.',
              en: '"Notwithstanding" means "despite"—residents ultimately backed the plaza despite initial opposition.',
            },
          },
          {
            id: 'w420-d2-q2',
            audioText: 'Had it not been for three open town-hall workshops, misinformation might have derailed the entire vote.',
            question: {
              vi: 'Thực tế kết quả cuộc bỏ phiếu đã diễn ra như thế nào?',
              en: 'What actually happened with the vote according to this conditional sentence?',
            },
            options: [
              'The workshops happened, preventing misinformation from ruining the vote',
              'Misinformation canceled all three town-hall workshops',
              'The city avoided holding public workshops completely',
              'The vote failed because too few residents attended',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Câu điều kiện loại 3 đảo ngữ "Had it not been for..." diễn tả việc ngược thực tế: ba buổi họp đã diễn ra và giúp cuộc bỏ phiếu không bị trật bánh.',
              en: 'The inverted third conditional shows that the workshops did take place and prevented misinformation from derailing the vote.',
            },
          },
          {
            id: 'w420-d2-q3',
            audioText: 'City staff also published weekly cost dashboards, thereby building durable public trust.',
            question: {
              vi: 'Việc công bố bảng chi phí hằng tuần đã trực tiếp dẫn tới điều gì?',
              en: 'What resulted directly from publishing weekly cost dashboards?',
            },
            options: [
              'Weekly budgets were cut by half',
              'Durable public trust was strengthened',
              'Staff had to suspend plaza construction',
              'Town-hall workshops became unnecessary',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Từ "thereby" nối trực tiếp hành động công khai số liệu với kết quả là xây dựng niềm tin công chúng bền vững.',
              en: '"Thereby" links the transparent dashboards directly to the outcome of building durable public trust.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'review-c1-pragmatics-diplomacy-subtext',
      title: {
        vi: 'Tổng ôn 135 tuần (Phần 3): Ngữ dụng, Ngoại giao & Đọc vị hàm ý',
        en: '135-Week Review (Part 3): Pragmatics, Diplomacy & Subtext',
      },
      subtitle: {
        vi: 'diplomatic, tactful, read between the lines, equitable',
        en: 'Balance candor and grace in sensitive cross-cultural interactions',
      },
      goal: {
        vi: 'Vận dụng nhuần nhuyễn ngôn ngữ ngoại giao, tế nhị và công bằng khi phản biện ý kiến trái chiều hoặc xử lý bất đồng.',
        en: 'Navigate disagreement and sensitive feedback using tactful, equitable C1 pragmatics.',
      },
      intro: {
        vi: 'Nói đúng ngữ pháp mới là nửa chặng đường; nói đúng sắc thái (pragmatics) mới giúp bạn tạo ảnh hưởng trong môi trường quốc tế. Hôm nay bạn tổng ôn nghệ thuật vừa đọc vị ẩn ý của người đối diện vừa góp ý thẳng thắn mà vẫn giữ hòa khí.',
        en: 'Correct grammar is only half of C1 mastery; pragmatic intelligence builds lasting trust. Today you review how to read subtle subtext while offering candid, tactful, and equitable responses.',
      },
      vocab: [
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo ngoại giao, giữ tôn trọng khi nói điều khó nghe',
          example: 'Her diplomatic phrasing kept both rival departments engaged throughout the budget negotiation.',
          exampleVi: 'Cách diễn đạt khéo léo ngoại giao của cô ấy giữ cho cả hai phòng ban đối đầu vẫn hợp tác suốt buổi đàm phán ngân sách.',
        },
        {
          en: 'tactful',
          ipa: '/ˈtækt.fəl/',
          vi: 'tế nhị, biết chọn đúng lúc và đúng từ để không gây tổn thương',
          example: 'Giving tactful feedback privately preserves dignity while still fixing performance gaps.',
          exampleVi: 'Góp ý tế nhị trong trao đổi riêng giữ được thể diện cho đồng nghiệp mà vẫn sửa được lỗ hổng hiệu suất.',
        },
        {
          en: 'read between the lines',
          ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
          vi: 'đọc vị hàm ý ẩn giữa các dòng chữ hoặc lời nói lịch sự',
          example: 'When a partner repeatedly calls a timeline "ambitious," read between the lines and probe for risks.',
          exampleVi: 'Khi đối tác liên tục gọi tiến độ là "tham vọng", hãy đọc vị hàm ý và hỏi sâu thêm về rủi ro.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wə.t̬ə.bəl/',
          vi: 'công bằng hợp lý, xét đến hoàn cảnh để phân chia xứng đáng',
          example: 'An equitable workload policy accounts for time-zone burdens across global teams.',
          exampleVi: 'Một chính sách khối lượng công việc công bằng hợp lý tính đến gánh nặng múi giờ giữa các nhóm toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'If you [read between the lines], a [tactful], [diplomatic] nudge helps both sides reach an [equitable] settlement.',
          vi: 'Nếu bạn [đọc vị được hàm ý], một lời gợi ý [tế nhị] và [khéo léo] giúp hai bên đạt thỏa thuận [công bằng hợp lý].',
        },
      ],
      pronunciation: [
        {
          sound: 'diplomatic /ˌdɪp.ləˈmæt̬.ɪk/ · equitable /ˈek.wə.t̬ə.bəl/',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk · ˈek.wə.t̬ə.bəl/',
          tip: {
            vi: 'Nhấn âm MAT trong "diplomatic" và âm đầu EK trong "equitable".',
            en: 'Stress MAT in "diplomatic" and EK in "equitable".',
          },
          example: 'diplomatic · tactful · read between the lines · equitable',
        },
      ],
      audioLines: [
        'True C1 fluency means knowing when a direct refusal needs a diplomatic cushion.',
        'When reading a cautious email, read between the lines to catch hesitation before conflict escalates.',
        'A tactful question invites collaboration far faster than blunt public criticism.',
        'Ultimately, clear boundaries paired with equitable solutions sustain international partnerships.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi nói lại câu "Your deadline is impossible" theo cách tế nhị, ngoại giao và đề xuất hướng chia việc công bằng.',
          en: 'Listen to the 4 lines, then soften "Your deadline is impossible" into a tactful suggestion for an equitable schedule.',
        },
      ],
      voicePromptEn: 'Learning to read between the lines lets you stay tactful and diplomatic while proposing equitable solutions.',
      voicePromptVi: 'Biết đọc vị hàm ý giúp bạn giữ sự tế nhị và khéo léo ngoại giao trong khi đề xuất các giải pháp công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tổng ôn giao tiếp chuyên môn & học thuật đỉnh cao!',
        en: 'Day 4: High-stakes workplace & academic leadership fluency!',
      },
    },
    {
      dayNumber: 4,
      slug: 'review-c1-workplace-academic-leadership',
      title: {
        vi: 'Tổng ôn 135 tuần (Phần 4): Dẫn dắt họp chuyên môn & Học thuật C1',
        en: '135-Week Review (Part 4): Executive & Academic Fluency',
      },
      subtitle: {
        vi: 'stakeholder, benchmark, leverage, trajectory',
        en: 'Speak convincingly in strategic reviews, panels, and research seminars',
      },
      goal: {
        vi: 'Vận dụng chuẩn xác nhóm thuật ngữ chiến lược trong báo cáo tiến độ, thảo luận chuyên ngành và thuyết trình trước các bên liên quan.',
        en: 'Deploy strategic C1 vocabulary fluently across briefings, seminars, and stakeholder alignments.',
      },
      intro: {
        vi: 'Khi bước sang ngưỡng C1, tiếng Anh của bạn không chỉ để "hiểu người ta nói gì" mà để dẫn dắt cuộc họp, đặt chuẩn đối sánh (benchmark) và tận dụng thế mạnh sẵn có (leverage). Hôm nay bạn tổng ôn bộ từ khóa chuyên môn xuất hiện dày đặc trong cả môi trường doanh nghiệp lẫn học thuật.',
        en: 'At C1, English becomes an instrument of leadership—aligning stakeholders, setting credible benchmarks, leveraging existing strengths, and projecting realistic trajectories.',
      },
      vocab: [
        {
          en: 'stakeholder',
          ipa: '/ˈsteɪkˌhoʊl.dɚ/',
          vi: 'bên liên quan chịu ảnh hưởng hoặc có quyền lợi trong dự án',
          example: 'Aligning internal and community stakeholders early prevents costly redesigns later.',
          exampleVi: 'Đồng bộ các bên liên quan nội bộ và cộng đồng từ sớm giúp tránh phải thiết kế lại tốn kém về sau.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn mực đối sánh để đo lường hiệu quả hoặc chất lượng',
          example: 'Public accessibility ratings now serve as the industry benchmark for municipal portals.',
          exampleVi: 'Chỉ số tiếp cận công cộng hiện đóng vai trò chuẩn đối sánh toàn ngành cho các cổng thông tin đô thị.',
        },
        {
          en: 'leverage',
          ipa: '/ˈlev.ər.ɪdʒ/',
          vi: 'tận dụng tối đa nguồn lực hoặc lợi thế sẵn có để tạo đòn bẩy',
          example: 'Small clinics can leverage shared lab networks to offer faster diagnostic turnaround.',
          exampleVi: 'Các phòng khám nhỏ có thể tận dụng mạng lưới xét nghiệm dùng chung để trả kết quả chẩn đoán nhanh hơn.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển, xu hướng vận động theo thời gian',
          example: 'Two quarters of steady retention gains put the program on an encouraging growth trajectory.',
          exampleVi: 'Hai quý liên tiếp tăng trưởng giữ chân ổn định đã đưa chương trình vào quỹ đạo phát triển khả quan.',
        },
      ],
      patterns: [
        {
          en: 'To shift our growth [trajectory], we must [leverage] partner data and agree on a shared [benchmark] with every [stakeholder].',
          vi: 'Để xoay chuyển [quỹ đạo] tăng trưởng, ta phải [tận dụng] dữ liệu đối tác và thống nhất một [chuẩn đối sánh] chung với mọi [bên liên quan].',
        },
      ],
      pronunciation: [
        {
          sound: 'leverage /ˈlev.ər.ɪdʒ/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ˈlev.ər.ɪdʒ · trəˈdʒek.tɚ.i/',
          tip: {
            vi: 'Nhấn âm đầu LEV trong "leverage" và âm 2 JEK trong "trajectory".',
            en: 'Stress LEV in "leverage" and JEK in "trajectory".',
          },
          example: 'stakeholder · benchmark · leverage · trajectory',
        },
      ],
      audioLines: [
        'Executive briefings move swiftly when speakers define one clear benchmark from the outset.',
        'Show stakeholders how the team will leverage existing assets instead of requesting bloated budgets.',
        'Tracking a multi-quarter trajectory separates durable progress from short-lived spikes.',
        'Whether presenting research or quarterly results, precision builds immediate professional authority.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trình bày ngắn 30 giây về cách tận dụng kết quả 135 tuần qua cho mục tiêu nghề nghiệp năm tới.',
          en: 'Listen to the 4 lines, then deliver a 30-second briefing on how you will leverage your C1 skills over the coming year.',
        },
      ],
      voicePromptEn: 'By setting a clear benchmark with key stakeholders, we can leverage existing strengths and sustain an upward trajectory.',
      voicePromptVi: 'Khi đặt chuẩn đối sánh rõ ràng cùng các bên liên quan chủ chốt, ta có thể tận dụng thế mạnh sẵn có và giữ quỹ đạo đi lên.',
      nextDayTeaser: {
        vi: 'Ngày 5: Biến kiến thức C1 thụ động thành phản xạ nói tự động 4 kỹ năng!',
        en: 'Day 5: Integrated 4-skill synthesis — Turning C1 knowledge into active automaticity!',
      },
    },
    {
      dayNumber: 5,
      slug: 'review-c1-four-skill-automaticity',
      title: {
        vi: 'Tổng ôn 135 tuần (Phần 5): Hợp nhất 4 kỹ năng thành phản xạ tự nhiên',
        en: '135-Week Review (Part 5): Unifying All Four Skills into Fluency',
      },
      subtitle: {
        vi: 'internalize, versatile, autonomy, articulate',
        en: 'Bridge listening, reading, writing, and speaking into one active system',
      },
      goal: {
        vi: 'Kết nối vòng tuần hoàn Nghe–Đọc–Viết–Nói để biến từ vựng và cấu trúc C1 đã học thành phản xạ sử dụng tự chủ.',
        en: 'Link input and output skills so learned C1 language operates with genuine learner autonomy.',
      },
      intro: {
        vi: 'Rất nhiều người học biết nhiều từ C1 khi đọc nhưng khi nói lại quay về từ B1 quen thuộc. Ngày 5 giúp bạn khóa chặt quy trình biến kiến thức tiếp nhận (Nghe–Đọc) thành năng lực sản sinh (Nói–Viết) linh hoạt và tự chủ hoàn toàn.',
        en: 'Many learners recognize C1 lexis on a page yet fall back on B1 habits when speaking. Day 5 bridges passive recognition into versatile, autonomous output across all four exam and real-world skills.',
      },
      vocab: [
        {
          en: 'internalize',
          ipa: '/ɪnˈtɜːr.nəl.aɪz/',
          vi: 'thấm nhuần, biến thành phản xạ nội tại tự nhiên',
          example: 'Speaking new patterns aloud in personal contexts helps learners internalize syntax far faster than silent reading.',
          exampleVi: 'Nói to mẫu câu mới trong ngữ cảnh cá nhân giúp người học thấm nhuần cú pháp nhanh hơn hẳn việc chỉ đọc thầm.',
        },
        {
          en: 'versatile',
          ipa: '/ˈvɜːr.sə.t̬əl/',
          vi: 'đa năng, linh hoạt thích ứng nhiều tình huống khác nhau',
          example: 'Building a versatile core of twenty discourse markers covers interviews, essays, and board debates.',
          exampleVi: 'Xây dựng bộ khung đa năng gồm hai mươi từ dẫn ý giúp bạn xử lý tốt từ phỏng vấn, bài luận đến tranh luận hội đồng.',
        },
        {
          en: 'autonomy',
          ipa: '/ɔːˈtɑː.nə.mi/',
          vi: 'tính tự chủ, khả năng tự vận hành và tự điều chỉnh độc lập',
          example: 'True C1 autonomy means catching and correcting your own register slips without waiting for a tutor.',
          exampleVi: 'Tính tự chủ C1 thực thụ là tự phát hiện và chỉnh sửa lỗi văn phong của chính mình mà không cần chờ giáo viên nhắc.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.leɪt/',
          vi: 'diễn đạt thành lời rõ ràng, sắc nét (động từ /-eɪt/)',
          example: 'Writing brief daily summaries trains you to articulate nuanced ideas cleanly on demand.',
          exampleVi: 'Viết tóm tắt ngắn mỗi ngày rèn bạn khả năng diễn đạt rõ ràng các ý tinh tế bất cứ khi nào cần.',
        },
      ],
      patterns: [
        {
          en: 'Once you [internalize] a [versatile] toolkit, genuine [autonomy] shows in how calmly you [articulate] complex thought.',
          vi: 'Khi bạn đã [thấm nhuần] bộ công cụ [đa năng], tính [tự chủ] thực thụ thể hiện qua cách bạn bình tĩnh [diễn đạt] tư duy phức tạp.',
        },
      ],
      pronunciation: [
        {
          sound: 'versatile /ˈvɜːr.sə.t̬əl/ · autonomy /ɔːˈtɑː.nə.mi/',
          ipa: '/ˈvɜːr.sə.t̬əl · ɔːˈtɑː.nə.mi/',
          tip: {
            vi: 'Đọc đuôi /-t̬əl/ trong "versatile" (giọng Mỹ) và nhấn âm 2 TON trong "autonomy".',
            en: 'Use US /-t̬əl/ in "versatile" and stress TON in "autonomy".',
          },
          example: 'internalize · versatile · autonomy · articulate',
        },
      ],
      audioLines: [
        'Input fuels output: phrases you hear in podcasts become active speaking tools only after deliberate reuse.',
        'Aim to internalize versatile structures that serve both a formal proposal and a lively dinner debate.',
        'At C1, learner autonomy flourishes because you can diagnose your own phrasing and self-correct mid-turn.',
        'Keep reading widely, listening critically, and speaking aloud to articulate ideas with lasting confidence.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 60 giây tóm tắt kế hoạch tự duy trì tiếng Anh C1 sau khi tốt nghiệp tuần 421.',
          en: 'Listen to the 4 lines, then record a 60-second plan for sustaining autonomous C1 habits beyond Week 421.',
        },
      ],
      voicePromptEn: 'Once you internalize versatile patterns, you gain the autonomy to articulate complex views across every skill.',
      voicePromptVi: 'Khi đã thấm nhuần các mẫu câu đa năng, bạn đạt được sự tự chủ để diễn đạt quan điểm phức tạp qua mọi kỹ năng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill tổng hợp B2→C1 — Chuyển đổi ngữ pháp, văn phong & thành ngữ trong 8 giây!',
        en: 'Day 6: Mixed 135-Week Speed Drill — Grammar, register & idioms in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week420-comprehensive-review-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Tổng ôn hợp nhất B2→C1 trong 8 giây',
        en: 'Speed Drill: Mixed 135-Week B2→C1 Rapid Transformation',
      },
      subtitle: {
        vi: 'agile, spontaneous, calibrate, fluency',
        en: 'Switch grammar, register, and diplomacy on command in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ chuyển đổi tức thì giữa đảo ngữ, văn phong trang trọng và ngôn ngữ ngoại giao trong 8 giây.',
        en: 'Switch seamlessly between C1 inversion, formal concision, and diplomatic phrasing within 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill tuần 420 trộn cả ba thử thách cốt lõi suốt 135 tuần: đảo ngữ câu điều kiện, hạ nhiệt câu phê bình thô lỗ thành góp ý ngoại giao và trả lời câu hỏi chiến lược. Bật phản xạ nhanh chuẩn C1 nào!',
        en: 'Week 420’s Speed Drill blends three signature B2→C1 challenges: inverted syntax, diplomatic reframing, and strategic workplace reasoning. Trigger agile responses in 8 seconds flat!',
      },
      vocab: [
        {
          en: 'agile',
          ipa: '/ˈædʒ.əl/',
          vi: 'nhanh nhạy, linh hoạt xoay chuyển tình huống',
          example: 'An agile communicator adapts register instantly when moving from a lab bench to a boardroom.',
          exampleVi: 'Người giao tiếp linh hoạt điều chỉnh văn phong ngay lập tức khi chuyển từ phòng thí nghiệm sang phòng họp hội đồng.',
        },
        {
          en: 'spontaneous',
          ipa: '/spɑːnˈteɪ.ni.əs/',
          vi: 'tự phát, tự nhiên không cần chuẩn bị kịch bản trước',
          example: 'True mastery reveals itself in spontaneous follow-up exchanges rather than memorized speeches.',
          exampleVi: 'Bản lĩnh thực thụ bộc lộ rõ nhất ở các lượt hỏi đáp tự phát chứ không phải bài diễn văn học thuộc lòng.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'cân chỉnh sắc thái và độ mạnh nhẹ cho khớp bối cảnh',
          example: 'Skilled negotiators calibrate firmness and warmth according to cultural expectations.',
          exampleVi: 'Nhà đàm phán giỏi biết cân chỉnh độ kiên quyết và sự ấm áp theo kỳ vọng văn hóa.',
        },
        {
          en: 'fluency',
          ipa: '/ˈfluː.ən.si/',
          vi: 'sự trôi chảy liền mạch, tự nhiên không gượng gạo',
          example: 'Sustained fluency balances steady speed with thoughtful pauses at natural clause boundaries.',
          exampleVi: 'Sự trôi chảy bền vững cân bằng giữa tốc độ đều đặn và những khoảng ngắt có chủ đích ở ranh giới mệnh đề.',
        },
      ],
      patterns: [
        {
          en: 'Stay [agile] in [spontaneous] talk: [calibrate] tone quickly so [fluency] never sacrifices precision.',
          vi: 'Giữ sự [linh hoạt] trong giao tiếp [tự phát]: [cân chỉnh] tông giọng nhanh để sự [trôi chảy] không bao giờ đánh đổi độ chính xác.',
        },
      ],
      pronunciation: [
        {
          sound: 'agile /ˈædʒ.əl/ · spontaneous /spɑːnˈteɪ.ni.əs/',
          ipa: '/ˈædʒ.əl · spɑːnˈteɪ.ni.əs/',
          tip: {
            vi: 'Đọc "agile" 2 âm tiết /ˈædʒ.əl/ (nhấn AJ); nhấn TAY trong "spontaneous".',
            en: 'Keep "agile" two syllables /ˈædʒ.əl/; stress TAY in "spontaneous".',
          },
          example: 'agile · spontaneous · calibrate · fluency',
        },
      ],
      audioLines: [
        'Comprehensive review tests whether 135 weeks of lessons respond together as one agile reflex.',
        'In spontaneous conversation, you must calibrate grammar, word choice, and politeness in real time.',
        'True fluency is calm control under pressure—never frantic speed at the expense of clarity.',
        'Complete these three mixed drills cleanly within eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill tổng hợp trong 8 giây/câu trước khi bước vào vòng phỏng vấn tổng kết Ngày 7.',
          en: 'Complete all 3 mixed Speed Drill challenges in 8 seconds each before Day 7’s roundtable.',
        },
      ],
      voicePromptEn: 'Agile speakers calibrate tone during spontaneous exchanges so fluency and accuracy reinforce each other.',
      voicePromptVi: 'Người nói linh hoạt biết cân chỉnh tông giọng trong các lượt trao đổi tự phát để sự trôi chảy và chính xác củng cố lẫn nhau.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm tổng kết 135 tuần cùng Mentor Elena!',
        en: 'Day 7: Role-play an Executive Roundtable Review across 135 weeks with Mentor Elena!',
      },
      speedDrill: [
        {
          id: 'w420-sd1',
          promptEn: 'Reframe this sentence using negative inversion: "We have rarely seen such meticulous teamwork."',
          promptVi: 'Đổi câu sau sang đảo ngữ phủ định C1: "We have rarely seen such meticulous teamwork."',
          sampleAnswerEn: 'Seldom have we witnessed such meticulous teamwork across competing regional branches.',
          sampleAnswerVi: 'Hiếm khi nào chúng ta chứng kiến sự phối hợp tỉ mỉ đến vậy giữa các chi nhánh khu vực.',
          targetSeconds: 8,
        },
        {
          id: 'w420-sd2',
          promptEn: 'A colleague delivers a blunt email rejecting your draft. Respond with tactful diplomacy while proposing a fair compromise.',
          promptVi: 'Đồng nghiệp gửi email bác bỏ thẳng thừng bản nháp của bạn. Đáp lại thật tế nhị, ngoại giao và đề xuất hướng công bằng.',
          sampleAnswerEn: 'Thank you for the candid note—reading between the lines, let us schedule ten minutes to align on an equitable revision.',
          sampleAnswerVi: 'Cảm ơn góp ý thẳng thắn của bạn—hiểu ý ẩn sau đó, hãy dành mười phút thống nhất bản chỉnh sửa công bằng cho cả hai bên.',
          targetSeconds: 8,
        },
        {
          id: 'w420-sd3',
          promptEn: 'Explain in one crisp sentence how your team can hit next year’s growth target without hiring more staff.',
          promptVi: 'Giải thích trong một câu gọn sắc cách nhóm bạn có thể đạt mục tiêu tăng trưởng năm tới mà không tuyển thêm người.',
          sampleAnswerEn: 'We can streamline handoffs and leverage existing partner benchmarks, thereby keeping our upward trajectory viable.',
          sampleAnswerVi: 'Chúng ta có thể tinh gọn khâu bàn giao và tận dụng chuẩn đối sánh đối tác sẵn có, qua đó giữ vững quỹ đạo tăng trưởng khả thi.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week420-executive-roundtable-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm tổng kết 135 tuần B2→C1 cùng Mentor Elena',
        en: 'Role-Play: 135-Week Executive Roundtable with Mentor Elena',
      },
      subtitle: {
        vi: 'milestone, consolidate, resilient, culmination',
        en: '6-turn reflective synthesis across grammar, nuance & strategy',
      },
      goal: {
        vi: 'Tổng kết chặng đường 135 tuần B2→C1 cùng Mentor Elena bằng ngôn ngữ chiến lược, sắc thái và cú pháp C1 thuần thục.',
        en: 'Synthesize your 135-week B2→C1 journey with Mentor Elena using confident syntax, nuance, and strategic lexis.',
      },
      intro: {
        vi: 'Trước thềm tuần tốt nghiệp 421, Mentor Elena mời bạn tham gia buổi tọa đàm nhìn lại toàn bộ hành trình 135 tuần B2→C1: bạn đã củng cố gì, vượt qua rào cản nào và sẵn sàng áp dụng năng lực này ra sao.',
        en: 'On the eve of Week 421’s graduation test, Mentor Elena invites you to a reflective executive roundtable reviewing how you consolidated 135 weeks of C1 skills and built resilient fluency.',
      },
      vocab: [
        {
          en: 'milestone',
          ipa: '/ˈmaɪl.stoʊn/',
          vi: 'cột mốc quan trọng đánh dấu bước ngoặt phát triển',
          example: 'Reaching C1 autonomy marks a major personal milestone after years of consistent daily practice.',
          exampleVi: 'Đạt đến tính tự chủ C1 đánh dấu một cột mốc cá nhân lớn sau nhiều năm luyện tập đều đặn mỗi ngày.',
        },
        {
          en: 'consolidate',
          ipa: '/kənˈsɑː.lə.deɪt/',
          vi: 'củng cố vững chắc, hợp nhất thành nền tảng bền lâu',
          example: 'Mock exams consolidate scattered grammar rules into dependable real-time reflexes.',
          exampleVi: 'Các kỳ thi thử củng cố những quy tắc ngữ pháp rời rạc thành phản xạ đáng tin cậy trong thời gian thực.',
        },
        {
          en: 'resilient',
          ipa: '/rɪˈzɪl.jənt/',
          vi: 'bền bỉ, kiên cường phục hồi nhanh sau khó khăn',
          example: 'Resilient learners treat minor slips as diagnostic feedback rather than reasons to quit.',
          exampleVi: 'Người học bền bỉ xem những vấp váp nhỏ là tín hiệu chẩn đoán chứ không phải lý do để bỏ cuộc.',
        },
        {
          en: 'culmination',
          ipa: '/ˌkʌl.məˈneɪ.ʃən/',
          vi: 'đỉnh cao kết tinh của cả một quá trình dài',
          example: 'Next week’s graduation assessment represents the culmination of 421 structured weeks.',
          exampleVi: 'Kỳ kiểm tra tốt nghiệp tuần tới là kết tinh của 421 tuần học bài bản.',
        },
      ],
      patterns: [
        {
          en: 'This [milestone] is the [culmination] of [resilient] daily effort to [consolidate] all four skills into C1 autonomy.',
          vi: '[Cột mốc] này là [kết tinh] của nỗ lực [bền bỉ] hằng ngày nhằm [củng cố] cả bốn kỹ năng thành sự tự chủ C1.',
        },
      ],
      pronunciation: [
        {
          sound: 'consolidate /kənˈsɑː.lə.deɪt/ · resilient /rɪˈzɪl.jənt/',
          ipa: '/kənˈsɑː.lə.deɪt · rɪˈzɪl.jənt/',
          tip: {
            vi: 'Nhấn âm 2 SOL trong "consolidate" và âm 2 ZIL trong "resilient".',
            en: 'Stress SOL in "consolidate" and ZIL in "resilient".',
          },
          example: 'milestone · consolidate · resilient · culmination',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Reaching Week 420 is a genuine milestone—what shift helped you consolidate your C1 fluency most?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'Seldom had I realized how much daily speaking aloud mattered; it helped me internalize grammar with real autonomy.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'And when fast listening extracts or tough debates rattled you early on, how did you stay resilient?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'Difficulties notwithstanding, I treated every slip as diagnostic data, thereby calibrating both pacing and tone.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Now that you stand near the culmination of 135 weeks, how will you leverage this trajectory professionally?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'I plan to lead stakeholder briefings diplomatically while holding my writing and speaking to rigorous benchmarks.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Elena và chấm điểm toàn bộ quá trình tổng ôn trước tuần tốt nghiệp.',
          en: 'Complete all 6 roundtable turns with Elena and score your readiness for Graduation Week 421.',
        },
      ],
      voicePromptEn: 'This milestone is the culmination of resilient daily practice that helped consolidate four skills into C1 autonomy.',
      voicePromptVi: 'Cột mốc này là kết tinh của quá trình luyện tập bền bỉ hằng ngày giúp củng cố bốn kỹ năng thành sự tự chủ C1.',
      nextDayTeaser: {
        vi: 'Tuần 421: Tổng kết & Kiểm tra tốt nghiệp CEFR C1 chính thức!',
        en: 'Week 421: Final Review & CEFR C1 Graduation Test!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi tọa đàm tổng kết hành trình 135 tuần B2→C1 cùng Mentor Elena.',
          en: '135-Week B2→C1 Comprehensive Review Roundtable with Mentor Elena.',
        },
        partnerName: 'Elena',
        learnerRole: 'Học viên tổng kết (Senior Learner)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to Week 420! Looking back across 135 weeks from B2 to C1, which habit helped you consolidate complex vocabulary best?',
            vi: 'Chào mừng đến Tuần 420! Nhìn lại 135 tuần từ B2 lên C1, thói quen nào giúp bạn củng cố vốn từ phức tạp hiệu quả nhất?',
          },
          {
            speaker: 'learner',
            en: 'Had it not been for daily voice prompts, C1 lexis would have stayed passive; speaking aloud helped me internalize versatile collocations.',
            vi: 'Nếu không nhờ bài luyện nói mỗi ngày, từ vựng C1 hẳn vẫn nằm ở dạng thụ động; việc nói thành tiếng giúp tôi thấm nhuần các kết hợp từ đa năng.',
            hint: {
              vi: 'Dùng "Had it not been for", "internalize" và "versatile".',
              en: 'Use "Had it not been for", "internalize", and "versatile".',
            },
          },
          {
            speaker: 'partner',
            en: 'Impressive reflection. Still, high-speed nuance and diplomatic disagreements can rattle even advanced learners—how did you stay resilient?',
            vi: 'Suy ngẫm rất ấn tượng. Nhưng sắc thái tốc độ cao và bất đồng ngoại giao vẫn dễ làm người học giỏi lúng túng—bạn đã giữ sự bền bỉ thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Early stumbles notwithstanding, I learned to read between the lines, stay tactful, and treat errors as diagnostic feedback, thereby building confidence.',
            vi: 'Bất chấp những vấp váp ban đầu, tôi học cách đọc vị hàm ý, giữ sự tế nhị và xem lỗi sai là dữ liệu chẩn đoán, qua đó xây dựng tự tin.',
            hint: {
              vi: 'Dùng "notwithstanding", "read between the lines", "tactful" và "thereby".',
              en: 'Use "notwithstanding", "read between the lines", "tactful", and "thereby".',
            },
          },
          {
            speaker: 'partner',
            en: 'That shows genuine learner autonomy. As you approach the culmination of this stage, how will you leverage C1 English in real work?',
            vi: 'Điều đó cho thấy tính tự chủ thực thụ. Khi chạm tới đỉnh cao chặng này, bạn sẽ tận dụng tiếng Anh C1 vào công việc thật thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I will calibrate presentations for international stakeholders, set rigorous benchmarks, and maintain this upward trajectory past graduation.',
            vi: 'Tôi sẽ cân chỉnh các bài thuyết trình cho các bên liên quan quốc tế, đặt chuẩn đối sánh nghiêm ngặt và duy trì quỹ đạo đi lên này sau khi tốt nghiệp.',
            hint: {
              vi: 'Kết hợp "calibrate", "stakeholders", "rigorous", "benchmarks" và "trajectory".',
              en: 'Combine "calibrate", "stakeholders", "rigorous", "benchmarks", and "trajectory".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_421 = buildWeekLessons({
  weekNumber: 421,
  level: 'Level B2→C1',
  weekTitleVi: 'Tổng kết & Kiểm tra tốt nghiệp CEFR C1',
  weekTitleEn: 'Final Review & CEFR C1 Graduation Test',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-graduation-listening-global-voices',
      title: {
        vi: 'Kiểm tra tốt nghiệp CEFR C1 (Ngày 1): Nghe hiểu & Suy luận đa giọng',
        en: 'CEFR C1 Graduation Test (Day 1): Global Listening & Inference',
      },
      subtitle: {
        vi: 'disseminate, consensus, ambiguous, infer',
        en: 'Extract implicit truth from fast, unscripted global English',
      },
      goal: {
        vi: 'Vượt qua phần kiểm tra Nghe hiểu tốt nghiệp C1 bằng khả năng suy luận ý ẩn trong các đoạn nói tốc độ tự nhiên.',
        en: 'Pass the C1 graduation listening check by inferring unspoken meaning across natural global accents.',
      },
      intro: {
        vi: 'Chào mừng đến Tuần 421—tuần Tổng kết và Kiểm tra tốt nghiệp CEFR C1! Trong năm ngày đầu, bạn lần lượt hoàn thành các trạm sát hạch chuẩn quốc tế về Nghe suy luận, Chính sách & Đạo đức, Nói Keynote, Viết Tổng hợp và Diễn thuyết tốt nghiệp trước hội đồng.',
        en: 'Welcome to Week 421—your Final Review and CEFR C1 Graduation Test! Over the coming days you clear formal C1 benchmarks in global inference listening, ethical policy precision, keynote speaking, executive writing, and your certification panel.',
      },
      vocab: [
        {
          en: 'disseminate',
          ipa: '/dɪˈsem.ə.neɪt/',
          vi: 'lan tỏa, phổ biến rộng rãi thông tin hoặc kiến thức',
          example: 'Public broadcasters must disseminate verified flood guidance rapidly without sparking panic.',
          exampleVi: 'Đài phát thanh công cộng phải phổ biến nhanh hướng dẫn phòng lũ đã xác thực mà không gây hoảng loạn.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận rộng rãi trong cộng đồng hoặc chuyên gia',
          example: 'While researchers debate pricing details, broad consensus backs early grid modernization.',
          exampleVi: 'Dù giới nghiên cứu tranh luận chi tiết định giá, sự đồng thuận rộng rãi vẫn ủng hộ hiện đại hóa lưới điện sớm.',
        },
        {
          en: 'ambiguous',
          ipa: '/æmˈbɪɡ.ju.əs/',
          vi: 'mơ hồ, có thể hiểu theo nhiều cách khác nhau',
          example: 'Ambiguous contract clauses invite disputes whenever project deadlines slip unexpectedly.',
          exampleVi: 'Các điều khoản hợp đồng mơ hồ dễ dẫn đến tranh chấp mỗi khi tiến độ dự án trễ bất ngờ.',
        },
        {
          en: 'infer',
          ipa: '/ɪnˈfɜːr/',
          vi: 'suy luận ra từ manh mối chứ không được nói thẳng',
          example: 'From the director’s abrupt silence, listeners could infer deep skepticism toward the merger.',
          exampleVi: 'Từ sự im lặng đột ngột của giám đốc, người nghe có thể suy ra sự hoài nghi sâu sắc đối với thương vụ sáp nhập.',
        },
      ],
      patterns: [
        {
          en: 'Even when an announcement sounds [ambiguous], careful listeners can [infer] whether [consensus] exists before findings are [disseminated].',
          vi: 'Ngay cả khi thông báo nghe có vẻ [mơ hồ], người nghe tinh ý vẫn có thể [suy luận] xem [đồng thuận] có tồn tại trước khi thông tin được [phổ biến].',
        },
      ],
      pronunciation: [
        {
          sound: 'disseminate /dɪˈsem.ə.neɪt/ · ambiguous /æmˈbɪɡ.ju.əs/',
          ipa: '/dɪˈsem.ə.neɪt · æmˈbɪɡ.ju.əs/',
          tip: {
            vi: 'Nhấn âm 2 SEM trong "disseminate" và âm 2 BIG trong "ambiguous".',
            en: 'Stress SEM in "disseminate" and BIG in "ambiguous".',
          },
          example: 'disseminate · consensus · ambiguous · infer',
        },
      ],
      audioLines: [
        'At the C1 graduation benchmark, speakers rarely announce their conclusions in blunt, textbook labels.',
        'Listeners must infer true alignment even when diplomatic language leaves initial phrasing ambiguous.',
        'Separating genuine scientific consensus from loud minority friction protects sound judgment.',
        'Equally vital is checking how responsibly newsrooms disseminate complex preliminary research.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu kiểm tra đầu vào tốt nghiệp và giải thích miệng sự khác biệt giữa "state explicitly" và "infer from context".',
          en: 'Listen to the 4 lines and explain aloud the difference between stating explicitly and inferring from context.',
        },
      ],
      voicePromptEn: 'Even when phrasing appears ambiguous, attentive C1 listeners infer where consensus lies before findings are disseminated.',
      voicePromptVi: 'Ngay cả khi câu chữ có vẻ mơ hồ, người nghe C1 tinh ý vẫn suy luận được điểm đồng thuận nằm ở đâu trước khi kết quả được phổ biến.',
      nextDayTeaser: {
        vi: 'Ngày 2: Trạm kiểm tra Nghe tốt nghiệp C1 — Bản tin chính sách & đạo đức (kèm Quiz chính thức)!',
        en: 'Day 2: Graduation Listening Exam — Complex policy & ethics brief (with official quiz)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-graduation-listening-ethics-policy',
      title: {
        vi: 'Kiểm tra tốt nghiệp CEFR C1 (Ngày 2): Nghe bản tin Chính sách & Đạo đức',
        en: 'CEFR C1 Graduation Test (Day 2): Policy & Ethics Listening',
      },
      subtitle: {
        vi: 'ethical, accountability, precedent, imperative',
        en: 'Complete the formal 3-item C1 graduation listening assessment',
      },
      goal: {
        vi: 'Hoàn thành chính xác 100% bài kiểm tra Nghe tốt nghiệp C1 về chủ đề quản trị công nghệ và trách nhiệm giải trình.',
        en: 'Pass the 3-item C1 graduation listening check on technology governance and public accountability.',
      },
      intro: {
        vi: 'Hôm nay là bài sát hạch Nghe chính thức của kỳ tốt nghiệp CEFR C1. Bạn sẽ nghe đoạn phân tích chuyên sâu về trí tuệ nhân tạo trong tuyển dụng công, trách nhiệm giải trình và tiền lệ pháp lý—sau đó giải quyết 3 câu hỏi trắc nghiệm chuẩn đề thi.',
        en: 'Today is your formal CEFR C1 Graduation Listening checkpoint. You will hear an analytical briefing on algorithmic hiring, institutional accountability, and legal precedent, followed by a 3-item verification quiz.',
      },
      vocab: [
        {
          en: 'ethical',
          ipa: '/ˈeθ.ɪ.kəl/',
          vi: 'thuộc về đạo đức nghề nghiệp và chuẩn mực công bằng',
          example: 'Deploying automated screening without bias testing raises immediate ethical objections.',
          exampleVi: 'Triển khai sàng lọc tự động mà không kiểm thử thiên kiến làm dấy lên ngay các phản đối về đạo đức.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình rõ ràng khi có quyết định hoặc sai sót',
          example: 'Clear human accountability ensures citizens know who answers for disputed algorithmic decisions.',
          exampleVi: 'Trách nhiệm giải trình rõ ràng của con người bảo đảm người dân biết ai chịu trách nhiệm cho các quyết định thuật toán gây tranh cãi.',
        },
        {
          en: 'precedent',
          ipa: '/ˈpres.ə.dənt/',
          vi: 'tiền lệ làm chuẩn tham chiếu cho các trường hợp sau',
          example: 'Last month’s transparency ruling set a binding precedent for all municipal procurement.',
          exampleVi: 'Phán quyết minh bạch tháng trước đã thiết lập một tiền lệ ràng buộc cho mọi hoạt động mua sắm công cấp thành phố.',
        },
        {
          en: 'imperative',
          ipa: '/ɪmˈper.ə.t̬ɪv/',
          vi: 'mệnh lệnh cấp thiết, điều bắt buộc phải ưu tiên thực hiện',
          example: 'Protecting applicant appeal rights has become an urgent democratic imperative.',
          exampleVi: 'Bảo vệ quyền khiếu nại của ứng viên đã trở thành một yêu cầu cấp thiết mang tính nguyên tắc.',
        },
      ],
      patterns: [
        {
          en: 'Setting an [ethical] [precedent] is an urgent [imperative] so automation never erodes human [accountability].',
          vi: 'Việc thiết lập một [tiền lệ] [đạo đức] là [yêu cầu cấp thiết] để tự động hóa không bao giờ xói mòn [trách nhiệm giải trình] của con người.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/ · precedent /ˈpres.ə.dənt/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i · ˈpres.ə.dənt/',
          tip: {
            vi: 'Nhấn âm BIL trong "accountability" và âm đầu PRES trong "precedent" (tránh đọc thành "president").',
            en: 'Stress BIL in "accountability" and PRES in "precedent" (distinguish from "president").',
          },
          example: 'ethical · accountability · precedent · imperative',
        },
      ],
      audioLines: [
        'When public agencies adopt automated screening tools, efficiency gains never excuse weak ethical oversight.',
        'Without transparent human accountability, rejected applicants have no clear path to challenge flawed scores.',
        'One recent court ruling established a landmark precedent requiring plain-language explanations for every decision.',
        'Legal scholars agree that preserving meaningful human appeal is now an undeniable civic imperative.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bản tin tốt nghiệp một lượt duy nhất ở tốc độ chuẩn, hoàn thành 3 câu hỏi kiểm tra rồi nói tóm tắt lại nguyên tắc cốt lõi.',
          en: 'Listen once at full speed, pass all 3 graduation quiz questions, and orally summarize the core governance principle.',
        },
      ],
      voicePromptEn: 'Setting a strong ethical precedent is an imperative that keeps human accountability intact inside automated systems.',
      voicePromptVi: 'Việc thiết lập tiền lệ đạo đức vững chắc là yêu cầu cấp thiết giúp giữ nguyên trách nhiệm giải trình của con người trong các hệ thống tự động.',
      nextDayTeaser: {
        vi: 'Ngày 3: Kiểm tra Nói Keynote tốt nghiệp C1 & Ứng biến hỏi đáp!',
        en: 'Day 3: C1 Graduation Speaking — Impromptu keynote & live Q&A!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe bản tin chính sách tốt nghiệp CEFR C1 và chọn đáp án chính xác nhất.',
          en: 'Listen to the C1 graduation policy briefing and select the correct answer.',
        },
        items: [
          {
            id: 'w421-d2-q1',
            audioText: 'When public agencies adopt automated screening tools, efficiency gains never excuse weak ethical oversight.',
            question: {
              vi: 'Theo người nói, hiệu quả tốc độ có thể bù đắp cho điều gì không?',
              en: 'What does the speaker state about efficiency gains in public agencies?',
            },
            options: [
              'They justify cutting human staff immediately',
              'They never excuse inadequate ethical oversight',
              'They automatically eliminate screening bias',
              'They remove the need for legal precedent',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói khẳng định lợi ích hiệu suất không bao giờ là cái cớ để buông lỏng giám sát đạo đức.',
              en: 'Efficiency gains never justify weak ethical oversight when agencies use automated tools.',
            },
          },
          {
            id: 'w421-d2-q2',
            audioText: 'One recent court ruling established a landmark precedent requiring plain-language explanations for every decision.',
            question: {
              vi: 'Phán quyết tòa án gần đây đã tạo ra tiền lệ gì?',
              en: 'What precedent did the recent court ruling establish?',
            },
            options: [
              'Agencies must stop using digital forms completely',
              'Every automated decision requires plain-language explanation',
              'Only technical engineers may review appeals',
              'Explanations are optional for rejected applicants',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tiền lệ mới bắt buộc phải có lời giải thích bằng ngôn ngữ dễ hiểu cho mọi quyết định.',
              en: 'The ruling set a precedent mandating plain-language explanations for every decision.',
            },
          },
          {
            id: 'w421-d2-q3',
            audioText: 'Legal scholars agree that preserving meaningful human appeal is now an undeniable civic imperative.',
            question: {
              vi: 'Giới học giả pháp lý đồng thuận điều gì là mệnh lệnh cấp thiết hiện nay?',
              en: 'What do legal scholars view as an urgent civic imperative?',
            },
            options: [
              'Expanding automated scoring to criminal courts',
              'Maintaining genuine human appeal mechanisms',
              'Replacing written notices with audio clips',
              'Lowering public accountability standards',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Các học giả thống nhất rằng duy trì quyền khiếu nại có sự xem xét thực chất của con người là điều bắt buộc cấp thiết.',
              en: 'Scholars agree that preserving meaningful human appeal is a core civic imperative.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-graduation-speaking-keynote-qa',
      title: {
        vi: 'Kiểm tra tốt nghiệp CEFR C1 (Ngày 3): Thuyết trình Keynote & Hỏi đáp',
        en: 'CEFR C1 Graduation Test (Day 3): Impromptu Keynote & Q&A',
      },
      subtitle: {
        vi: 'compelling, envision, galvanize, resonate',
        en: 'Deliver a 90-second C1 keynote with vision, rhythm, and presence',
      },
      goal: {
        vi: 'Thực hiện bài phát biểu ngắn tốt nghiệp có tầm nhìn truyền cảm hứng, cấu trúc chặt chẽ và ngôn từ chạm đúng người nghe.',
        en: 'Deliver an inspiring, well-structured C1 graduation talk that commands attention and resonates clearly.',
      },
      intro: {
        vi: 'Ở trình độ C1, bài nói tốt nghiệp không chỉ đúng ngữ pháp mà còn biết truyền tải tầm nhìn (envision), khơi dậy hành động chung (galvanize) và tạo dư âm đồng cảm với khán giả quốc tế. Hôm nay bạn luyện bài thuyết trình ngắn chuẩn diễn giả.',
        en: 'A C1 graduation speaker moves beyond error-free sentences to compelling vision—inviting listeners to envision possibilities, galvanizing shared action, and letting core messages resonate.',
      },
      vocab: [
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'hấp dẫn, có sức hút thuyết phục mạnh mẽ',
          example: 'Open a keynote with a compelling human story before introducing complex statistics.',
          exampleVi: 'Hãy mở đầu bài phát biểu bằng một câu chuyện con người giàu sức hút trước khi đưa số liệu phức tạp.',
        },
        {
          en: 'envision',
          ipa: '/ɪnˈvɪʒ.ən/',
          vi: 'hình dung, phác họa tầm nhìn tương lai',
          example: 'Educators today envision classrooms where bilingual research becomes everyday practice.',
          exampleVi: 'Các nhà giáo dục ngày nay hình dung những lớp học nơi nghiên cứu song ngữ trở thành thực hành thường nhật.',
        },
        {
          en: 'galvanize',
          ipa: '/ˈɡæl.və.naɪz/',
          vi: 'thúc đẩy mạnh mẽ, khơi dậy tinh thần hành động',
          example: 'One clear pilot victory can galvanize skeptical teams far better than a hundred memos.',
          exampleVi: 'Một thắng lợi thí điểm rõ ràng có thể thúc đẩy các nhóm đang hoài nghi hiệu quả hơn hẳn trăm bản ghi nhớ.',
        },
        {
          en: 'resonate',
          ipa: '/ˈrez.ə.neɪt/',
          vi: 'tạo tiếng vang, chạm đúng cảm xúc và suy nghĩ người nghe',
          example: 'Honest reflections on failure always resonate more deeply than flawless highlight reels.',
          exampleVi: 'Những chiêm nghiệm chân thành về thất bại luôn chạm sâu vào người nghe hơn những thước phim tô hồng hoàn hảo.',
        },
      ],
      patterns: [
        {
          en: 'When you [envision] a [compelling] future honestly, your message will [resonate] and [galvanize] real commitment.',
          vi: 'Khi bạn phác họa [tầm nhìn] tương lai đầy [thuyết phục] một cách chân thực, thông điệp sẽ [tạo tiếng vang] và [thúc đẩy] cam kết thật sự.',
        },
      ],
      pronunciation: [
        {
          sound: 'envision /ɪnˈvɪʒ.ən/ · galvanize /ˈɡæl.və.naɪz/',
          ipa: '/ɪnˈvɪʒ.ən · ˈɡæl.və.naɪz/',
          tip: {
            vi: 'Đọc âm /ʒ/ mềm trong "envision" và nhấn âm đầu GAL trong "galvanize".',
            en: 'Use soft /ʒ/ in "envision" and stress GAL in "galvanize".',
          },
          example: 'compelling · envision · galvanize · resonate',
        },
      ],
      audioLines: [
        'Every memorable keynote anchors one compelling question in the opening fifteen seconds.',
        'Invite your audience to envision concrete progress rather than reciting abstract mission slogans.',
        'Specific examples resonate across cultures and galvanize listeners into tangible action.',
        'Pause intentionally after your closing sentence so your final point lands with poise.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm bài nói Keynote tốt nghiệp dài 60–90 giây về chủ đề "Giá trị của năng lực đa ngôn ngữ trong thập kỷ tới".',
          en: 'Listen to the 4 lines, then record a 60–90 second keynote on the value of multilingual fluency in the decade ahead.',
        },
      ],
      voicePromptEn: 'When we envision a compelling shared goal honestly, our words resonate across teams and galvanize action.',
      voicePromptVi: 'Khi ta phác họa chân thành một mục tiêu chung đầy thuyết phục, lời nói sẽ chạm tới các nhóm và khơi dậy hành động.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kiểm tra Viết tốt nghiệp C1 — Tóm tắt điều hành & Tổng hợp phản biện!',
        en: 'Day 4: Graduation Writing Check — Executive synthesis under strict timing!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-graduation-writing-executive-synthesis',
      title: {
        vi: 'Kiểm tra tốt nghiệp CEFR C1 (Ngày 4): Viết Tổng hợp & Tóm tắt điều hành',
        en: 'CEFR C1 Graduation Test (Day 4): Critical Synthesis & Concise Briefs',
      },
      subtitle: {
        vi: 'distill, exhaustive, pivotal, paramount',
        en: 'Condense complex evidence into sharp, high-stakes C1 prose',
      },
      goal: {
        vi: 'Chưng cất thông tin phức tạp thành bản tóm tắt điều hành súc tích, xác định đúng điểm bản lề và ưu tiên tối thượng.',
        en: 'Distill multi-source material into concise executive summaries highlighting pivotal priorities.',
      },
      intro: {
        vi: 'Ở trạm kiểm tra Viết tốt nghiệp C1, bạn không viết dài cho đủ chữ—bạn chứng tỏ khả năng chưng cất dữ liệu đồ sộ thành nhận định sắc gọn, tách rõ điều tối quan trọng (paramount) khỏi chi tiết thứ yếu.',
        en: 'At the C1 Graduation Writing checkpoint, quality means distilling sprawling material without drowning readers in exhaustive trivia. Highlight pivotal turning points and state what remains paramount.',
      },
      vocab: [
        {
          en: 'distill',
          ipa: '/dɪˈstɪl/',
          vi: 'chưng cất, cô đọng lại phần tinh túy nhất',
          example: 'A senior analyst can distill a forty-page audit into five decisive bullet points.',
          exampleVi: 'Một chuyên viên phân tích cao cấp có thể cô đọng bản kiểm toán bốn mươi trang thành năm gạch đầu dòng quyết định.',
        },
        {
          en: 'exhaustive',
          ipa: '/ɪɡˈzɑːs.tɪv/',
          vi: 'toàn diện đến từng ngóc ngách, không bỏ sót chi tiết nào',
          example: 'Executive readers rarely need an exhaustive log when a crisp risk summary guides action.',
          exampleVi: 'Người đọc cấp điều hành hiếm khi cần bản liệt kê chi tiết toàn bộ khi một tóm tắt rủi ro sắc gọn đã đủ dẫn hướng.',
        },
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.t̬əl/',
          vi: 'có tính bước ngoặt, then chốt làm xoay chuyển cục diện',
          example: 'Public trust proved pivotal during the city’s transition to congestion pricing.',
          exampleVi: 'Niềm tin công chúng đã đóng vai trò then chốt xoay chuyển cục diện trong giai đoạn thành phố chuyển sang thu phí chống ùn tắc.',
        },
        {
          en: 'paramount',
          ipa: '/ˈper.ə.maʊnt/',
          vi: 'tối quan trọng, đặt lên hàng đầu trên hết mọi thứ',
          example: 'Data security remains paramount whenever patient records move onto cloud platforms.',
          exampleVi: 'Bảo mật dữ liệu vẫn là ưu tiên tối thượng mỗi khi hồ sơ bệnh nhân được chuyển lên nền tảng đám mây.',
        },
      ],
      patterns: [
        {
          en: 'Rather than writing an [exhaustive] catalog, [distill] the two [pivotal] factors where safety remains [paramount].',
          vi: 'Thay vì viết bản liệt kê [dài dằng dặc mọi ngóc ngách], hãy [cô đọng] hai yếu tố [then chốt] nơi sự an toàn là [tối thượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'exhaustive /ɪɡˈzɑːs.tɪv/ · pivotal /ˈpɪv.ə.t̬əl/',
          ipa: '/ɪɡˈzɑːs.tɪv · ˈpɪv.ə.t̬əl/',
          tip: {
            vi: 'Đọc âm /ɡz/ trong "exhaustive" (h câm); nhấn âm đầu PIV trong "pivotal".',
            en: 'Pronounce /ɡz/ in "exhaustive" (silent h); stress PIV in "pivotal".',
          },
          example: 'distill · exhaustive · pivotal · paramount',
        },
      ],
      audioLines: [
        'C1 executive writing is judged by clarity under constraint, not by exhaustive wordiness.',
        'Learn to distill sprawling debates into the two pivotal trade-offs decision-makers actually face.',
        'State unmistakably which principle is paramount so no reader misinterprets your recommendation.',
        'Sharp prioritization separates mature C1 writers from verbose B2 drafts.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt miệng một bài học quan trọng nhất từ Week 417–420 chỉ trong 2 câu cô đọng.',
          en: 'Listen to the 4 lines, then orally distill your single biggest takeaway from Weeks 417–420 into two concise sentences.',
        },
      ],
      voicePromptEn: 'Rather than providing an exhaustive list, distill the pivotal insights where clarity remains paramount.',
      voicePromptVi: 'Thay vì liệt kê dàn trải mọi chi tiết, hãy cô đọng những nhận định then chốt nơi sự rõ ràng là tối thượng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài diễn văn tổng kết tốt nghiệp CEFR C1 — Hướng tới chân trời C2!',
        en: 'Day 5: Capstone Graduation Address — Reflecting on C1 & C2 horizons!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-graduation-capstone-speech',
      title: {
        vi: 'Tổng kết tốt nghiệp CEFR C1 (Ngày 5): Diễn văn Tốt nghiệp & Tầm nhìn C2',
        en: 'CEFR C1 Graduation Capstone: Reflections & Future C2 Horizons',
      },
      subtitle: {
        vi: 'proficiency, transformative, stewardship, perseverance',
        en: 'Deliver a polished graduation statement capturing your growth',
      },
      goal: {
        vi: 'Trình bày bài diễn văn tốt nghiệp 1 phút tổng kết trọn vẹn năng lực CEFR C1 và định hướng phát triển tiếp theo.',
        en: 'Deliver a poised 1-minute capstone statement celebrating your C1 proficiency and next milestones.',
      },
      intro: {
        vi: '421 tuần—một chặng đường hiếm có của sự kiên trì! Hôm nay bạn tổng hợp giọng văn điềm tĩnh, từ vựng C1 chuẩn xác và niềm tự hào xứng đáng để nói bài phát biểu tốt nghiệp của riêng mình.',
        en: '421 weeks—an extraordinary testament to sustained commitment! Today you bring calm cadence, exact C1 vocabulary, and earned confidence together in your personal graduation address.',
      },
      vocab: [
        {
          en: 'proficiency',
          ipa: '/prəˈfɪʃ.ən.si/',
          vi: 'năng lực thành thạo ở trình độ cao',
          example: 'Achieving C1 proficiency transforms English from a school subject into an everyday thinking tool.',
          exampleVi: 'Đạt mức thành thạo C1 biến tiếng Anh từ một môn học trên lớp thành công cụ tư duy thường nhật.',
        },
        {
          en: 'transformative',
          ipa: '/trænsˈfɔːr.mə.tɪv/',
          vi: 'có sức chuyển hóa sâu sắc, tạo thay đổi lớn về chất',
          example: 'Consistent daily speaking proved far more transformative than passive grammar memorization.',
          exampleVi: 'Việc nói đều đặn hằng ngày tỏ ra mang tính chuyển hóa mạnh hơn hẳn việc học thuộc lòng ngữ pháp thụ động.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'tinh thần trách nhiệm gìn giữ và dẫn dắt lâu dài',
          example: 'Language stewardship means mentoring newer learners with the patience others once showed you.',
          exampleVi: 'Tinh thần gìn giữ và dẫn dắt ngôn ngữ nghĩa là đồng hành nâng đỡ người học mới bằng sự kiên nhẫn bạn từng nhận được.',
        },
        {
          en: 'perseverance',
          ipa: '/ˌpɜːr.səˈvɪr.əns/',
          vi: 'sự kiên trì bền bỉ vượt qua giai đoạn chững lại',
          example: 'Quiet perseverance across hundreds of ordinary days built fluency no crash course could replicate.',
          exampleVi: 'Sự kiên trì thầm lặng qua hàng trăm ngày bình thường đã xây nên độ trôi chảy mà không khóa cấp tốc nào sao chép được.',
        },
      ],
      patterns: [
        {
          en: 'True C1 [proficiency] is the [transformative] reward of steady [perseverance], calling us toward generous [stewardship] ahead.',
          vi: 'Năng lực [thành thạo] C1 thực thụ là phần thưởng [chuyển hóa] từ sự [kiên trì] bền bỉ, thôi thúc chúng ta hướng tới tinh thần [dẫn dắt] rộng mở phía trước.',
        },
      ],
      pronunciation: [
        {
          sound: 'proficiency /prəˈfɪʃ.ən.si/ · perseverance /ˌpɜːr.səˈvɪr.əns/',
          ipa: '/prəˈfɪʃ.ən.si · ˌpɜːr.səˈvɪr.əns/',
          tip: {
            vi: 'Nhấn âm 2 FISH trong "proficiency" và âm 3 VEER trong "perseverance".',
            en: 'Stress FISH in "proficiency" and VEER in "perseverance".',
          },
          example: 'proficiency · transformative · stewardship · perseverance',
        },
      ],
      audioLines: [
        'Reaching CEFR C1 proficiency is never a lucky accident—it is the harvest of quiet daily perseverance.',
        'Along the way, English shifted from memorized rules into a transformative lens on global ideas.',
        'Now comes stewardship: using nuanced language to build clarity, fairness, and cross-cultural understanding.',
        'Record your graduation reflection proudly before tomorrow’s final speed gauntlet.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm bài phát biểu tốt nghiệp dài 1 phút của chính bạn không nhìn văn bản.',
          en: 'Listen to the 4 lines and record your own 1-minute unscripted CEFR C1 graduation speech.',
        },
      ],
      voicePromptEn: 'Steady perseverance builds transformative C1 proficiency and prepares us for thoughtful stewardship in global conversations.',
      voicePromptVi: 'Sự kiên trì đều đặn xây nên năng lực C1 mang tính chuyển hóa và chuẩn bị cho ta tinh thần dẫn dắt sâu sắc trong các cuộc đối thoại toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill cuối khóa — Bảo vệ lập luận tốt nghiệp CEFR C1 trong 8 giây!',
        en: 'Day 6: Final Graduation Speed Drill — 8-second C1 oral defense!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week421-graduation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh tốt nghiệp: Bảo vệ năng lực CEFR C1 trong 8 giây',
        en: 'Speed Drill: Final CEFR C1 Graduation Oral Defense',
      },
      subtitle: {
        vi: 'unflappable, decisive, eloquent, benchmark',
        en: 'Clear the final 8-second rapid examination across all C1 skills',
      },
      goal: {
        vi: 'Vượt qua 3 câu hỏi sát hạch phản xạ cuối cùng trong 8 giây với sự điềm tĩnh, quyết đoán và văn phong chuẩn C1.',
        en: 'Clear the final three 8-second graduation prompts with unflappable composure and eloquent clarity.',
      },
      intro: {
        vi: 'Trạm áp chót trước lễ tốt nghiệp! Ba câu hỏi Speed Drill hôm nay thử thách trọn vẹn phong độ C1: xử lý thông tin mơ hồ, phản biện chính sách đạo đức và khẳng định bước tiến từ B2 lên C1 chỉ trong 8 giây.',
        en: 'The penultimate checkpoint before certification! Today’s three 8-second drills test everything: handling ambiguity, defending ethical accountability, and articulating your leap from B2 to C1.',
      },
      vocab: [
        {
          en: 'unflappable',
          ipa: '/ʌnˈflæp.ə.bəl/',
          vi: 'bình tĩnh vững vàng, không hề nao núng trước áp lực',
          example: 'An unflappable panelist answers hostile follow-up questions with steady breath and logic.',
          exampleVi: 'Một diễn giả vững vàng trả lời các câu hỏi vặn gay gắt bằng hơi thở đều đặn và lý lẽ chắc chắn.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'dứt khoát, rõ ràng và có tính quyết định',
          example: 'Lead with one decisive verdict before unpacking secondary nuances.',
          exampleVi: 'Hãy mở đầu bằng một kết luận dứt khoát trước khi bóc tách các sắc thái phụ.',
        },
        {
          en: 'eloquent',
          ipa: '/ˈel.ə.kwənt/',
          vi: 'hùng biện, diễn đạt tao nhã và giàu sức lay động',
          example: 'Short, balanced clauses often sound far more eloquent than overloaded sentences.',
          exampleVi: 'Các mệnh đề ngắn cân đối thường nghe tao nhã và lay động hơn hẳn những câu nhồi nhét quá tải.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn mực đánh dấu trình độ đã đạt được',
          example: 'Passing this final defense confirms you have met every C1 fluency benchmark.',
          exampleVi: 'Vượt qua vòng bảo vệ cuối cùng này xác nhận bạn đã đạt trọn vẹn mọi chuẩn mực trôi chảy C1.',
        },
      ],
      patterns: [
        {
          en: 'Stay [unflappable] and [decisive]: let [eloquent] simplicity prove you meet the C1 [benchmark].',
          vi: 'Giữ sự [vững vàng] và [dứt khoát]: để sự giản dị [giàu sức lay động] chứng minh bạn đạt [chuẩn mực] C1.',
        },
      ],
      pronunciation: [
        {
          sound: 'unflappable /ʌnˈflæp.ə.bəl/ · eloquent /ˈel.ə.kwənt/',
          ipa: '/ʌnˈflæp.ə.bəl · ˈel.ə.kwənt/',
          tip: {
            vi: 'Nhấn âm FLAP trong "unflappable" và âm đầu EL trong "eloquent".',
            en: 'Stress FLAP in "unflappable" and EL in "eloquent".',
          },
          example: 'unflappable · decisive · eloquent · benchmark',
        },
      ],
      audioLines: [
        'Under final exam pressure, calm breathing keeps your voice unflappable and clear.',
        'Open decisively, distill your main reason cleanly, and avoid rambling.',
        'Eloquent C1 speech pairs everyday directness with exact conceptual words.',
        'Step into these final three 8-second prompts and claim your C1 benchmark.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill tốt nghiệp trong 8 giây/câu trước khi bước vào Hội đồng phỏng vấn Ngày 7.',
          en: 'Complete all 3 graduation Speed Drill prompts within 8 seconds each ahead of Day 7’s panel.',
        },
      ],
      voicePromptEn: 'Staying unflappable and decisive lets eloquent clarity prove you have mastered the C1 benchmark.',
      voicePromptVi: 'Giữ vững tâm lý điềm tĩnh và dứt khoát giúp sự diễn đạt giàu sức thuyết phục chứng minh bạn đã chinh phục chuẩn mực C1.',
      nextDayTeaser: {
        vi: 'Ngày 7: Lễ Kiểm tra & Trao chứng nhận Tốt nghiệp CEFR C1 cùng Chủ tịch Hội đồng Dr. Morgan!',
        en: 'Day 7: Final CEFR C1 Graduation Panel & Certification with Chair Dr. Morgan!',
      },
      speedDrill: [
        {
          id: 'w421-sd1',
          promptEn: 'A panelist gives an ambiguous answer about AI data privacy. Probe tactfully for human accountability in 8 seconds.',
          promptVi: 'Một thành viên hội đồng trả lời mơ hồ về bảo mật dữ liệu AI. Hãy hỏi sâu khéo léo về trách nhiệm giải trình của con người trong 8 giây.',
          sampleAnswerEn: 'Thank you for outlining the workflow—since transparency is paramount, could you clarify which officer holds final accountability?',
          sampleAnswerVi: 'Cảm ơn bạn đã phác thảo quy trình—vì tính minh bạch là tối thượng, bạn có thể làm rõ nhân sự nào giữ trách nhiệm giải trình cuối cùng không?',
          targetSeconds: 8,
        },
        {
          id: 'w421-sd2',
          promptEn: 'Panelist: "What separates your C1 English today from where you stood at B2?" Answer decisively.',
          promptVi: 'Giám khảo: "Điều gì phân biệt tiếng Anh C1 hôm nay của bạn so với lúc còn ở B2?" Trả lời dứt khoát.',
          sampleAnswerEn: 'I now infer subtle subtext effortlessly, hedge claims with precision, and articulate nuanced arguments off the cuff.',
          sampleAnswerVi: 'Hiện tại tôi suy luận được hàm ý tinh tế một cách tự nhiên, rào đón nhận định chuẩn xác và diễn đạt lập luận giàu sắc thái ngay tức thì.',
          targetSeconds: 8,
        },
        {
          id: 'w421-sd3',
          promptEn: 'Close a graduation pitch with one eloquent call to action on lifelong learning.',
          promptVi: 'Khép lại bài thuyết trình tốt nghiệp bằng một lời kêu gọi giàu sức lay động về việc học suốt đời.',
          sampleAnswerEn: 'Let perseverance keep us curious, so our proficiency always serves thoughtful stewardship rather than empty prestige.',
          sampleAnswerVi: 'Hãy để sự kiên trì giữ cho ta luôn ham học hỏi, để năng lực thành thạo luôn phục vụ tinh thần dẫn dắt sâu sắc thay vì danh hiệu sáo rỗng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week421-cefr-c1-graduation-panel-roleplay',
      title: {
        vi: 'Nhập vai: Hội đồng Kiểm tra Tốt nghiệp CEFR C1 cùng Dr. Morgan',
        en: 'Role-Play: CEFR C1 Graduation Certification Panel with Dr. Morgan',
      },
      subtitle: {
        vi: 'credential, exemplary, commendation, embark',
        en: '6-turn final graduation defense & C1 completion ceremony',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc phiên phỏng vấn tốt nghiệp CEFR C1 cuối cùng, bảo vệ thành quả 421 tuần và sẵn sàng bước tiếp sang chặng C2.',
        en: 'Complete your final CEFR C1 certification interview with Dr. Morgan and celebrate graduating from Week 421.',
      },
      intro: {
        vi: 'Khoảnh khắc tốt nghiệp đã đến! Chủ tịch Hội đồng khảo thí Dr. Morgan sẽ kiểm tra nhanh lần cuối về cách bạn vận dụng Nghe–Đọc–Viết–Nói C1 trong thực tế trước khi chính thức chúc mừng bạn hoàn thành trọn vẹn lộ trình Level B2→C1 của Escapeless English.',
        en: 'Graduation day has arrived! Panel Chair Dr. Morgan conducts your final 6-turn certification interview across real-world reasoning, ethics, and C1 synthesis before awarding full Level B2→C1 completion.',
      },
      vocab: [
        {
          en: 'credential',
          ipa: '/krəˈden.ʃəl/',
          vi: 'chứng chỉ, văn bằng hoặc uy tín chứng thực năng lực',
          example: 'Real-world fluency gives genuine weight to any formal C1 language credential.',
          exampleVi: 'Sự trôi chảy trong đời sống thực mang lại sức nặng thật sự cho mọi chứng nhận ngoại ngữ C1 chính thức.',
        },
        {
          en: 'exemplary',
          ipa: '/ɪɡˈzem.plər.i/',
          vi: 'mẫu mực, xuất sắc đáng làm hình mẫu',
          example: 'Her exemplary synthesis of opposing views earned top marks from every panel member.',
          exampleVi: 'Khả năng tổng hợp mẫu mực các quan điểm trái chiều của cô ấy đã giành điểm tối đa từ mọi thành viên hội đồng.',
        },
        {
          en: 'commendation',
          ipa: '/ˌkɑː.mənˈdeɪ.ʃən/',
          vi: 'lời tuyên dương, ghi nhận thành tích xuất sắc',
          example: 'The committee issued a special commendation for his clarity and diplomatic poise.',
          exampleVi: 'Hội đồng đã trao lời tuyên dương đặc biệt cho sự rõ ràng và phong thái ngoại giao điềm tĩnh của anh ấy.',
        },
        {
          en: 'embark',
          ipa: '/ɪmˈbɑːrk/',
          vi: 'khởi hành, chính thức bước vào một hành trình mới',
          example: 'With C1 autonomy secured, graduates embark confidently on C2 mastery and global leadership.',
          exampleVi: 'Khi đã nắm vững sự tự chủ C1, học viên tốt nghiệp tự tin bước vào chặng tinh thông C2 và dẫn dắt toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'Earning this [credential] with [exemplary] poise earns genuine [commendation] as you [embark] on C2 horizons.',
          vi: 'Đạt được [chứng nhận] này với phong thái [mẫu mực] xứng đáng nhận [lời tuyên dương] chân thành khi bạn [bước vào] chân trời C2.',
        },
      ],
      pronunciation: [
        {
          sound: 'credential /krəˈden.ʃəl/ · exemplary /ɪɡˈzem.plər.i/',
          ipa: '/krəˈden.ʃəl · ɪɡˈzem.plər.i/',
          tip: {
            vi: 'Nhấn âm 2 DEN trong "credential" và âm 2 ZEM trong "exemplary".',
            en: 'Stress DEN in "credential" and ZEM in "exemplary".',
          },
          example: 'credential · exemplary · commendation · embark',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Morgan',
          text: 'Welcome to your final CEFR C1 graduation panel. How do you distinguish genuine proficiency from mere test memorization?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'True proficiency shows when we infer implicit nuance, hedge claims carefully, and speak coherently off the cuff.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Morgan',
          text: 'Well put. When policy debates grow polarized, what principle remains paramount in your communication?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'Accountability and tactful fairness are paramount—we must concede countervailing risks without sacrificing empirical rigor.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Morgan',
          text: 'That is exemplary synthesis. Your 421-week perseverance earns our highest commendation—congratulations on your C1 credential!',
        },
        {
          speaker: 'B',
          speakerLabel: 'Graduate',
          text: 'Thank you, Dr. Morgan! I feel ready to embark on C2 fluency and practice thoughtful stewardship ahead.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt phỏng vấn tốt nghiệp cùng Dr. Morgan và tự chấm điểm 5 tiêu chí để khép lại trọn vẹn chặng Level B2→C1!',
          en: 'Complete all 6 graduation panel turns with Dr. Morgan and finish your final B2→C1 self-assessment!',
        },
      ],
      voicePromptEn: 'After 421 weeks of perseverance, earning this C1 credential with exemplary fluency lets us embark boldly toward C2.',
      voicePromptVi: 'Sau 421 tuần kiên trì, việc đạt được chứng nhận C1 với sự trôi chảy mẫu mực giúp ta tự tin bước tiếp hướng tới C2.',
      nextDayTeaser: {
        vi: 'Chúc mừng bạn đã tốt nghiệp trọn vẹn CEFR C1 (Tuần 421)! Sẵn sàng khám phá đỉnh cao C1→C2!',
        en: 'Congratulations on graduating CEFR C1 (Week 421)! Ready to explore C1→C2 mastery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên phỏng vấn & Lễ công nhận Tốt nghiệp CEFR C1 chính thức cùng Chủ tịch Hội đồng Dr. Morgan.',
          en: 'Official CEFR C1 Graduation Certification Panel with Chair Dr. Morgan.',
        },
        partnerName: 'Dr. Morgan',
        learnerRole: 'Thí sinh tốt nghiệp C1 (C1 Graduating Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to the CEFR C1 Graduation Panel. First, how has completing 135 weeks from B2 to C1 transformed your communication?',
            vi: 'Chào mừng bạn đến Hội đồng Tốt nghiệp CEFR C1. Trước hết, việc hoàn thành 135 tuần từ B2 lên C1 đã chuyển hóa cách giao tiếp của bạn thế nào?',
          },
          {
            speaker: 'learner',
            en: 'It proved deeply transformative: rather than translating word by word, I now distill complex ideas and articulate nuanced stances spontaneously.',
            vi: 'Quá trình này mang tính chuyển hóa rất sâu: thay vì dịch từng từ, giờ đây tôi có thể cô đọng ý phức tạp và diễn đạt lập trường giàu sắc thái một cách tự phát.',
            hint: {
              vi: 'Dùng "transformative", "distill", "articulate" và "spontaneously".',
              en: 'Use "transformative", "distill", "articulate", and "spontaneously".',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong command. Suppose an international committee hands you an ambiguous brief on AI ethics. How would you lead the review?',
            vi: 'Làm chủ ngôn ngữ rất tốt. Giả sử một ủy ban quốc tế giao bạn bản tóm tắt mơ hồ về đạo đức AI. Bạn sẽ dẫn dắt buổi rà soát thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I would read between the lines to surface hidden caveats, establish human accountability as paramount, and keep stakeholders aligned equitably.',
            vi: 'Tôi sẽ đọc vị hàm ý để làm rõ các lưu ý ẩn, đặt trách nhiệm giải trình của con người làm ưu tiên tối thượng và giữ các bên liên quan đồng bộ công bằng.',
            hint: {
              vi: 'Dùng "read between the lines", "caveats", "accountability", "paramount" và "equitably".',
              en: 'Use "read between the lines", "caveats", "accountability", "paramount", and "equitably".',
            },
          },
          {
            speaker: 'partner',
            en: 'An exemplary answer—your steady perseverance across 421 weeks earns the panel’s warmest commendation and full C1 certification.',
            vi: 'Một câu trả lời mẫu mực—sự kiên trì bền bỉ suốt 421 tuần của bạn xứng đáng nhận lời tuyên dương nồng nhiệt nhất và chứng nhận C1 toàn phần.',
          },
          {
            speaker: 'learner',
            en: 'Thank you, Dr. Morgan! I carry this credential with gratitude and look forward to embarking on C2 horizons with real stewardship.',
            vi: 'Cảm ơn Tiến sĩ Morgan! Tôi đón nhận chứng nhận này với lòng biết ơn và háo hức bước vào chân trời C2 cùng tinh thần dẫn dắt thực thụ.',
            hint: {
              vi: 'Kết hợp "credential", "embarking" và "stewardship".',
              en: 'Combine "credential", "embarking", and "stewardship".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_417_TO_421: LessonDay[] = [
  ...WEEK_417,
  ...WEEK_418,
  ...WEEK_419,
  ...WEEK_420,
  ...WEEK_421,
];
