import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_207 = buildWeekLessons({
  weekNumber: 207,
  level: 'Level B1→B2',
  weekTitleVi: 'Đánh giá năng lực & Tự bảo vệ thành quả',
  weekTitleEn: 'Performance Reviews & Self-Advocacy',
  days: [
    {
      dayNumber: 1,
      slug: 'w207-framing-annual-impact',
      title: {
        vi: 'Trình bày thành quả định lượng & Tự đánh giá chuẩn B2',
        en: 'Framing Quantifiable Impact in Self-Reviews',
      },
      subtitle: {
        vi: 'self-advocacy, quantifiable impact, exceed expectations, ownership, track record',
        en: 'Articulate measurable achievements without sounding boastful',
      },
      goal: {
        vi: 'Diễn đạt thành quả công việc bằng số liệu cụ thể và ngôn ngữ chuyên nghiệp, tự tin nhưng vẫn khiêm tốn.',
        en: 'Present measurable outcomes and ownership clearly in performance reviews without sounding arrogant.',
      },
      intro: {
        vi: 'Bước vào Module 4 (Career Growth & Leadership), kỹ năng nói về thành quả của bản thân (self-advocacy) là bước ngoặt lớn ở trình độ B2. Thay vì chỉ nói "I worked hard", bạn sẽ học cách gắn hành động với tác động đo lường được.',
        en: 'In B2 workplace communication, self-advocacy means connecting your daily effort to measurable business outcomes rather than simply saying you worked hard.',
      },
      vocab: [
        {
          en: 'self-advocacy',
          ipa: '/ˌselfˈæd.və.kə.si/',
          vi: 'khả năng tự lên tiếng bảo vệ và ghi nhận thành quả của bản thân',
          example: 'Effective self-advocacy ensures your behind-the-scenes work does not go unnoticed.',
          exampleVi: 'Kỹ năng tự bảo vệ thành quả hiệu quả giúp công sức thầm lặng của bạn không bị bỏ qua.',
        },
        {
          en: 'quantifiable impact',
          ipa: '/ˈkwɑːn.tə.faɪ.ə.bəl ˈɪm.pækt/',
          vi: 'tác động có thể đo lường bằng số liệu',
          example: 'Highlighting quantifiable impact makes your performance review far more persuasive.',
          exampleVi: 'Nhấn mạnh tác động đo lường được giúp bản đánh giá năng lực thuyết phục hơn nhiều.',
        },
        {
          en: 'take ownership of',
          ipa: '/teɪk ˈoʊ.nɚ.ʃɪp əv/',
          vi: 'nhận trách nhiệm hoàn toàn về',
          example: 'She took ownership of the onboarding overhaul from day one.',
          exampleVi: 'Cô ấy đã nhận trách nhiệm toàn diện cho việc cải tổ quy trình hội nhập ngay từ ngày đầu.',
        },
        {
          en: 'track record',
          ipa: '/ˈtræk ˌrek.ɚd/',
          vi: 'bề dày thành tích đã được chứng minh',
          example: 'His track record of meeting tight deadlines earned him the lead role.',
          exampleVi: 'Bề dày thành tích hoàn thành đúng hạn gấp rút đã giúp anh ấy nhận vị trí trưởng nhóm.',
        },
      ],
      patterns: [
        {
          en: 'Over the past [quarter/year], I took ownership of [initiative], which resulted in [quantifiable outcome].',
          vi: 'Trong [quý/năm] qua, tôi đã đảm nhận toàn diện [sáng kiến], mang lại [kết quả đo lường được].',
          note: {
            vi: 'Mệnh đề quan hệ không xác định ", which resulted in..." là dấu ấn ngữ pháp B2 giúp nối hành động với kết quả mượt mà.',
            en: 'Using ", which resulted in..." smoothly links ownership to measurable impact at B2.',
          },
        },
        {
          en: 'Rather than just [routine task], I focused on [strategic improvement] to [business benefit].',
          vi: 'Thay vì chỉ [việc thường ngày], tôi tập trung vào [cải tiến chiến lược] nhằm [lợi ích kinh doanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'quantifiable /ˈkwɑːn.tə.faɪ.ə.bəl/',
          ipa: '/ˈkwɑːn.tə.faɪ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu QUAN (/ˈkwɑːn/), đọc nhẹ các âm giữa: KWON-tuh-fy-uh-buhl.',
            en: 'Primary stress on QUAN; keep the middle syllables light and rhythmic.',
          },
          example: 'quantifiable · advocacy · ownership',
        },
      ],
      audioLines: [
        'Over the past two quarters, I took ownership of our client onboarding workflow, which resulted in a twenty-five percent drop in setup delays.',
        'Rather than just resolving individual tickets, I built a shared troubleshooting guide that cut repeat questions in half.',
        'That track record of proactive problem-solving is what I would like to build on next year.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và chú ý cách dùng ", which resulted in..." để nêu số liệu.',
          en: 'Listen to the 3 lines and notice how ", which resulted in..." frames results.',
        },
        {
          vi: 'Tự viết và đọc to 1 câu tổng kết thành tích quý vừa rồi của bạn kèm một con số ước lượng.',
          en: 'Speak one summary sentence of your recent achievement with a concrete metric.',
        },
      ],
      voicePromptEn:
        'Over the past year, I took ownership of our weekly reporting process, which resulted in saving the team four hours every week.',
      voicePromptVi:
        'Trong năm qua, tôi đã đảm nhận quy trình báo cáo tuần, giúp cả nhóm tiết kiệm được bốn tiếng mỗi tuần.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hội thoại 1-1 đánh giá năng lực & cách đón nhận góp ý!',
        en: 'Day 2: Listening to a 1-on-1 review & handling constructive feedback!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w207-one-on-one-review-dialogue',
      title: {
        vi: 'Hội thoại đánh giá 1-1 & Phản hồi chuyên nghiệp',
        en: 'Navigating a 1-on-1 Performance Review',
      },
      subtitle: {
        vi: 'constructive feedback, blind spot, align on, stretch goal, calibrate',
        en: 'Respond thoughtfully to both praise and development areas',
      },
      goal: {
        vi: 'Nghe hiểu các sắc thái khen ngợi lẫn góp ý phát triển trong buổi review 1-1 và phản hồi chín chắn.',
        en: 'Understand nuanced praise and growth feedback in a 1-on-1 review and respond constructively.',
      },
      intro: {
        vi: 'Trong buổi đánh giá 1-1, sếp thường khen điểm mạnh trước rồi mới gợi ý "blind spot" (điểm mù). Người nói B2 biết cách cảm ơn, hỏi rõ ví dụ và thống nhất mục tiêu thử thách (stretch goal).',
        en: 'Managers often pair recognition with a development area. At B2, you acknowledge feedback calmly, ask for concrete examples, and align on next steps.',
      },
      vocab: [
        {
          en: 'constructive feedback',
          ipa: '/kənˈstrʌk.tɪv ˈfiːd.bæk/',
          vi: 'góp ý mang tính xây dựng',
          example: 'I always welcome constructive feedback on how I run cross-team meetings.',
          exampleVi: 'Tôi luôn hoan nghênh góp ý xây dựng về cách mình điều phối các cuộc họp liên phòng ban.',
        },
        {
          en: 'blind spot',
          ipa: '/ˈblaɪnd spɑːt/',
          vi: 'điểm mù (khía cạnh bản thân chưa nhận ra)',
          example: 'Speaking too quickly under pressure used to be a blind spot for me.',
          exampleVi: 'Nói quá nhanh khi chịu áp lực từng là một điểm mù của tôi.',
        },
        {
          en: 'stretch goal',
          ipa: '/ˈstretʃ ɡoʊl/',
          vi: 'mục tiêu thử thách vượt ngưỡng an toàn',
          example: 'Leading the Q4 product launch will be a great stretch goal.',
          exampleVi: 'Dẫn dắt buổi ra mắt sản phẩm quý 4 sẽ là một mục tiêu thử thách tuyệt vời.',
        },
      ],
      patterns: [
        {
          en: 'I appreciate you pointing that out—could you share a specific instance where I could have [handled X differently]?',
          vi: 'Cảm ơn anh/chị đã chỉ ra điều đó—anh/chị có thể chia sẻ một tình huống cụ thể mà em có thể [xử lý khác đi] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'constructive /kənˈstrʌk.tɪv/',
          ipa: '/kənˈstrʌk.tɪv/',
          tip: {
            vi: 'Nhấn âm hai STRUC (/ˈstrʌk/), âm đầu đọc lướt /kən/.',
            en: 'Stress STRUC; reduce the first syllable to /kən/.',
          },
          example: 'constructive · blind spot · stretch goal',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Rachel (Manager)',
          text: 'Overall, your analytical work has been rock-solid this half, especially on the retention audit.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'Thank you, Rachel. I really enjoyed digging into that data and seeing the fixes go live.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Rachel (Manager)',
          text: 'One blind spot to watch is visibility—senior stakeholders sometimes do not hear about your progress until launch week.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'That is fair constructive feedback. Would a biweekly executive summary help close that gap?',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại giữa Rachel và Minh, chú ý cách Minh biến góp ý thành hành động.',
          en: 'Listen to Rachel and Minh, noting how Minh turns feedback into a concrete proposal.',
        },
      ],
      voicePromptEn:
        'I appreciate you pointing out that blind spot. Would sending a brief biweekly update help keep stakeholders aligned?',
      voicePromptVi:
        'Em cảm ơn chị đã chỉ ra điểm mù đó. Việc gửi bản cập nhật ngắn hai tuần một lần có giúp các bên liên quan nắm rõ tiến độ hơn không ạ?',
      nextDayTeaser: {
        vi: 'Ngày 3: Cách bảo vệ thành quả khi công lao bị bỏ sót hoặc chia sẻ chưa công bằng!',
        en: 'Day 3: Advocating diplomatically when your contribution was overlooked!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe hội thoại và chọn đáp án đúng.',
          en: 'Listen to the review dialogue and select the accurate answers.',
        },
        items: [
          {
            id: 'w207d2-q1',
            question: {
              vi: 'Rachel đánh giá cao nhất phần việc nào của Minh?',
              en: 'What part of Minh’s work did Rachel praise most?',
            },
            options: ['His presentation slides', 'His analytical work on the retention audit', 'His event planning'],
            correctIndex: 1,
            explanation: {
              vi: 'Rachel khen năng lực phân tích của Minh ở dự án retention audit ("rock-solid").',
              en: 'She praised his analytical work on the retention audit.',
            },
          },
          {
            id: 'w207d2-q2',
            question: {
              vi: 'Điểm mù (blind spot) của Minh là gì?',
              en: 'What was Minh’s blind spot?',
            },
            options: [
              'Missing project deadlines',
              'Low visibility with senior stakeholders before launch week',
              'Refusing to work with data',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Các bên liên quan cấp cao không nắm được tiến độ của Minh cho đến tuần ra mắt.',
              en: 'Senior stakeholders do not hear about his progress until launch week.',
            },
          },
          {
            id: 'w207d2-q3',
            question: {
              vi: 'Minh đề xuất giải pháp gì?',
              en: 'What solution did Minh propose?',
            },
            options: [
              'A biweekly executive summary',
              'Daily two-hour meetings',
              'Switching to a different team',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Minh đề xuất gửi bản tóm tắt cấp quản lý hai tuần một lần.',
              en: 'He suggested a biweekly executive summary.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w207-advocating-when-overlooked',
      title: {
        vi: 'Tự bảo vệ thành quả một cách khéo léo khi bị bỏ sót',
        en: 'Advocating Diplomatically When Overlooked',
      },
      subtitle: {
        vi: 'set the record straight, behind the scenes, pivotal role, credit',
        en: 'Clarify your contribution without creating friction',
      },
      goal: {
        vi: 'Nghe hiểu cách làm rõ vai trò đóng góp của bản thân khi báo cáo hoặc đánh giá chưa phản ánh đúng thực tế.',
        en: 'Clarify your role calmly when a summary or review overlooks your behind-the-scenes work.',
      },
      intro: {
        vi: 'Không ít lần người làm hậu trường bị quên tên khi dự án thành công. Ở mức B2, bạn cần biết cách "set the record straight" (làm rõ sự thật) dựa trên bằng chứng mà không gây căng thẳng.',
        en: 'Behind-the-scenes contributors are sometimes left out of final summaries. At B2, you set the record straight using facts rather than emotion.',
      },
      vocab: [
        {
          en: 'set the record straight',
          ipa: '/set ðə ˈrek.ɚd streɪt/',
          vi: 'đính chính, làm rõ lại sự thật cho đúng',
          example: 'I wanted to set the record straight about who drafted the client proposal.',
          exampleVi: 'Tôi muốn làm rõ lại thông tin về người đã soạn bản đề xuất cho khách hàng.',
        },
        {
          en: 'pivotal role',
          ipa: '/ˈpɪv.ə.təl roʊl/',
          vi: 'vai trò then chốt',
          example: 'Our QA lead played a pivotal role in preventing the outage.',
          exampleVi: 'Trưởng nhóm kiểm thử đã đóng vai trò then chốt trong việc ngăn sự cố.',
        },
        {
          en: 'give credit where credit is due',
          ipa: '/ɡɪv ˈkred.ɪt wer ˈkred.ɪt ɪz duː/',
          vi: 'ghi nhận công lao đúng người đúng việc',
          example: 'Good leaders always give credit where credit is due.',
          exampleVi: 'Người lãnh đạo giỏi luôn ghi nhận công lao đúng người.',
        },
      ],
      patterns: [
        {
          en: 'To add a bit of context to [the summary], I also [led/built X], which was key to [outcome].',
          vi: 'Để bổ sung thêm bối cảnh cho [bản tóm tắt], tôi cũng đã [dẫn dắt/xây dựng X], yếu tố then chốt cho [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'pivotal /ˈpɪv.ə.təl/',
          ipa: '/ˈpɪv.ə.təl/',
          tip: {
            vi: 'Nhấn âm đầu PIV (/ˈpɪv/), hai âm sau rất nhẹ: PIV-uh-tuhl.',
            en: 'Stress PIV; keep the remaining syllables short and unstressed.',
          },
          example: 'pivotal · record · context',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'I noticed the Q2 recap credited the sales team for the pricing model, even though you spent three weeks building it.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'Yes, I saw that. I do not want to make it awkward, yet I do think it is important to set the record straight before review season.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David',
          text: 'Definitely. How do you plan to bring it up with your director?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'I will share the model documentation in our check-in and highlight the pivotal role it played in closing the two enterprise deals.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu về chiến lược đính chính khéo léo.',
          en: 'Listen to the dialogue and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'To add a bit of context to the Q2 recap, I built the pricing model that played a pivotal role in closing those two deals.',
      voicePromptVi:
        'Để bổ sung thêm bối cảnh cho bản tổng kết quý 2, tôi đã xây dựng mô hình định giá đóng vai trò then chốt trong việc chốt hai hợp đồng đó.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thỏa thuận mục tiêu thăng tiến & lộ trình phát triển!',
        en: 'Day 4: Aligning on promotion criteria and growth milestones!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn câu trả lời chính xác dựa trên hội thoại.',
          en: 'Choose the accurate option based on the dialogue.',
        },
        items: [
          {
            id: 'w207d3-q1',
            question: {
              vi: 'Vấn đề trong bản tổng kết quý 2 là gì?',
              en: 'What was wrong with the Q2 recap?',
            },
            options: [
              'It had incorrect revenue numbers',
              'It credited the sales team for a pricing model Linh built',
              'It was sent to the wrong client',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Bản tổng kết ghi công cho đội sales dù Linh mất 3 tuần xây dựng mô hình giá.',
              en: 'It credited sales even though Linh spent three weeks building the model.',
            },
          },
          {
            id: 'w207d3-q2',
            question: {
              vi: 'Linh muốn xử lý việc này thế nào?',
              en: 'How does Linh want to handle this?',
            },
            options: [
              'Avoid awkwardness while still setting the record straight',
              'Send an angry reply-all email',
              'Ignore it completely',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Linh không muốn gây khó xử nhưng vẫn thấy cần làm rõ trước mùa đánh giá.',
              en: 'She wants to avoid awkwardness yet set the record straight before reviews.',
            },
          },
          {
            id: 'w207d3-q3',
            question: {
              vi: 'Linh sẽ mang gì vào buổi trao đổi với giám đốc?',
              en: 'What will Linh bring to her director check-in?',
            },
            options: [
              'A resignation letter',
              'The model documentation and its deal impact',
              'A new vacation request',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Linh sẽ chia sẻ tài liệu mô hình và nêu rõ vai trò của nó trong hai hợp đồng lớn.',
              en: 'She will share the model documentation and its role in closing two enterprise deals.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w207-calibrating-growth-roadmap',
      title: {
        vi: 'Thống nhất tiêu chí thăng cấp & Lộ trình 6 tháng',
        en: 'Aligning on Promotion Criteria & Milestones',
      },
      subtitle: {
        vi: 'benchmark, readiness, scope of influence, calibrate, actionable',
        en: 'Turn vague career advice into measurable milestones',
      },
      goal: {
        vi: 'Nghe hiểu cách biến nhận xét chung chung ("chưa sẵn sàng") thành tiêu chí cụ thể, có thể đo lường.',
        en: 'Turn vague feedback like "not quite ready" into concrete, actionable criteria.',
      },
      intro: {
        vi: 'Khi sếp nói "bạn cần thể hiện tầm ảnh hưởng lớn hơn", câu hỏi B2 xuất sắc là: "Tiêu chí cụ thể nào sẽ chứng minh điều đó trong 6 tháng tới?"',
        en: 'When told you need "more strategic presence," a strong B2 response asks what concrete evidence proves readiness over the next six months.',
      },
      vocab: [
        {
          en: 'scope of influence',
          ipa: '/skoʊp əv ˈɪn.flu.əns/',
          vi: 'phạm vi ảnh hưởng (vượt ra ngoài nhóm trực tiếp)',
          example: 'Moving to senior level requires expanding your scope of influence across teams.',
          exampleVi: 'Lên cấp senior đòi hỏi bạn mở rộng phạm vi ảnh hưởng sang các nhóm khác.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn mực đánh giá, cột mốc chuẩn',
          example: 'Let us agree on clear benchmarks for the next review cycle.',
          exampleVi: 'Hãy thống nhất các chuẩn mực rõ ràng cho kỳ đánh giá tiếp theo.',
        },
        {
          en: 'actionable',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          vi: 'có thể hành động ngay, cụ thể',
          example: 'She turned general advice into three actionable quarterly goals.',
          exampleVi: 'Cô ấy biến lời khuyên chung chung thành ba mục tiêu quý cụ thể.',
        },
      ],
      patterns: [
        {
          en: 'What specific [milestones/behaviors] would demonstrate readiness for [the next level] by [timeframe]?',
          vi: 'Những [cột mốc/hành vi] cụ thể nào sẽ chứng minh sự sẵn sàng cho [cấp bậc tiếp theo] trước [thời hạn]?',
        },
      ],
      pronunciation: [
        {
          sound: 'actionable /ˈæk.ʃən.ə.bəl/',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu AC (/ˈæk/): AK-shuhn-uh-buhl.',
            en: 'Stress AC; keep "-tionable" smooth and even.',
          },
          example: 'actionable · benchmark · readiness',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hana',
          text: 'I am aiming for a senior specialist title next cycle. Based on today’s review, where do you see the biggest gap?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Tom (Manager)',
          text: 'Your technical execution is already there. What we need to see is a wider scope of influence across partner teams.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hana',
          text: 'That helps. What specific milestones would demonstrate readiness for that level over the next six months?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Tom (Manager)',
          text: 'Leading two cross-functional workshops and mentoring a junior analyst would be a clear benchmark.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và xác định 2 cột mốc cụ thể Tom đặt ra cho Hana.',
          en: 'Listen and identify the two concrete benchmarks Tom sets for Hana.',
        },
      ],
      voicePromptEn:
        'What specific milestones would demonstrate my readiness for the senior role over the next six months?',
      voicePromptVi:
        'Những cột mốc cụ thể nào sẽ chứng minh em đã sẵn sàng cho vị trí senior trong sáu tháng tới ạ?',
      nextDayTeaser: {
        vi: 'Ngày 5: Viết & nói phần tự đánh giá (Self-Review) chuẩn B2 mạch lạc!',
        en: 'Day 5: Structuring a cohesive B2 self-review narrative!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo nội dung hội thoại.',
          en: 'Choose the right answer based on the conversation.',
        },
        items: [
          {
            id: 'w207d4-q1',
            question: {
              vi: 'Hana đang hướng tới mục tiêu gì ở kỳ đánh giá sau?',
              en: 'What is Hana aiming for next cycle?',
            },
            options: ['A department transfer', 'A senior specialist title', 'A remote-only contract'],
            correctIndex: 1,
            explanation: {
              vi: 'Hana đặt mục tiêu lên vị trí senior specialist.',
              en: 'She is aiming for a senior specialist title.',
            },
          },
          {
            id: 'w207d4-q2',
            question: {
              vi: 'Tom nhận xét kỹ năng chuyên môn của Hana thế nào?',
              en: 'What did Tom say about Hana’s technical execution?',
            },
            options: ['It needs major improvement', 'It is already at senior level', 'It was not reviewed'],
            correctIndex: 1,
            explanation: {
              vi: 'Tom nói năng lực thực thi kỹ thuật của Hana đã đạt chuẩn ("already there").',
              en: 'He said her technical execution is already there.',
            },
          },
          {
            id: 'w207d4-q3',
            question: {
              vi: 'Một trong hai cột mốc Tom đề xuất là gì?',
              en: 'What is one benchmark Tom suggested?',
            },
            options: [
              'Leading two cross-functional workshops',
              'Working overtime every weekend',
              'Taking over payroll',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Dẫn dắt hai buổi workshop liên phòng ban và kèm cặp một chuyên viên mới.',
              en: 'Leading two cross-functional workshops and mentoring a junior analyst.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w207-balanced-self-review-pitch',
      title: {
        vi: 'Tổng hợp bài nói Tự đánh giá 60 giây (Wins + Growth)',
        en: 'Delivering a Balanced 60-Second Self-Review',
      },
      subtitle: {
        vi: 'key win, lesson learned, looking ahead, prioritize, value-add',
        en: 'Combine achievements, lessons learned, and forward goals',
      },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn 3 phần: Thành quả chính – Bài học rút ra – Định hướng quý tới trong một lượt nói trôi chảy.',
        en: 'Deliver a smooth 3-part review summary: key wins, lessons learned, and forward priorities.',
      },
      intro: {
        vi: 'Một bài tự đánh giá xuất sắc không chỉ khoe thành tích mà còn cho thấy tư duy trưởng thành: bạn học được gì từ thử thách và ưu tiên tiếp theo là gì.',
        en: 'A strong review balances wins with reflection—showing what you learned from challenges and how you will create value next.',
      },
      vocab: [
        {
          en: 'value-add',
          ipa: '/ˈvæl.juː æd/',
          vi: 'giá trị gia tăng mang lại',
          example: 'Automating the invoice check was my biggest value-add this quarter.',
          exampleVi: 'Tự động hóa khâu kiểm tra hóa đơn là giá trị gia tăng lớn nhất của tôi quý này.',
        },
        {
          en: 'in hindsight',
          ipa: '/ɪn ˈhaɪnd.saɪt/',
          vi: 'nhìn lại sau khi mọi việc đã qua',
          example: 'In hindsight, I should have flagged the scope creep a week earlier.',
          exampleVi: 'Nhìn lại thì lẽ ra tôi nên báo sớm tình trạng phình phạm vi dự án trước một tuần.',
        },
      ],
      patterns: [
        {
          en: 'My main value-add was [win]. In hindsight, I learned [lesson], so going forward I am prioritizing [next step].',
          vi: 'Giá trị chính tôi tạo ra là [thành quả]. Nhìn lại, tôi rút ra [bài học], nên sắp tới tôi ưu tiên [bước tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'hindsight /ˈhaɪnd.saɪt/',
          ipa: '/ˈhaɪnd.saɪt/',
          tip: {
            vi: 'Đọc rõ âm /d/ nhẹ ở giữa hoặc nối mượt: HIND-sait.',
            en: 'Stress HIND with a clear /aɪ/ vowel in both syllables.',
          },
          example: 'hindsight · value-add · prioritize',
        },
      ],
      audioLines: [
        'My main value-add this half was redesigning our QA checklist, which reduced post-release bugs by thirty percent.',
        'In hindsight, I waited too long to loop in the design team during the first sprint.',
        'Going forward, I am prioritizing earlier cross-team alignment and documenting our release standards.',
      ],
      missionSteps: [
        {
          vi: 'Nghe và nói lại bài tổng kết 3 câu theo nhịp tự nhiên, không ngắt quãng.',
          en: 'Shadow the 3-part summary smoothly without pausing between clauses.',
        },
      ],
      voicePromptEn:
        'My main value-add was streamlining client reports. In hindsight, I should have delegated earlier, so going forward I am prioritizing team handoffs.',
      voicePromptVi:
        'Giá trị chính của tôi là tinh gọn báo cáo khách hàng. Nhìn lại thì lẽ ra tôi nên giao việc sớm hơn, nên sắp tới tôi sẽ ưu tiên bàn giao cho nhóm.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ nhanh các tình huống đánh giá năng lực!',
        en: 'Day 6: Speed Drill for performance review questions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w207-review-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bảo vệ thành quả & Đón nhận góp ý',
        en: 'Speed Drill: Self-Advocacy Under Pressure',
      },
      subtitle: {
        vi: '5 tình huống trả lời nhanh câu hỏi hóc búa của quản lý',
        en: '5 timed responses for tough performance review prompts',
      },
      goal: {
        vi: 'Phản xạ trong 5–7 giây khi được hỏi về thành tích, sai sót hoặc mục tiêu thăng tiến.',
        en: 'Respond in 5–7 seconds to questions about impact, mistakes, and promotion readiness.',
      },
      intro: {
        vi: 'Trong buổi review thật, quản lý thường hỏi bất ngờ. Hãy luyện phản xạ 5 câu chuẩn B2 ngắn gọn, thẳng thắn và giàu tính xây dựng.',
        en: 'Reviews often include unexpected follow-ups. Practice crisp, constructive B2 answers under time pressure.',
      },
      vocab: [
        {
          en: 'takeaway',
          ipa: '/ˈteɪk.ə.weɪ/',
          vi: 'bài học cốt lõi rút ra',
          example: 'My biggest takeaway from that delay was to confirm dependencies early.',
          exampleVi: 'Bài học lớn nhất của tôi từ lần trễ đó là phải xác nhận các khâu phụ thuộc từ sớm.',
        },
      ],
      patterns: [
        {
          en: 'The biggest takeaway for me was [lesson], which I have already applied by [action].',
          vi: 'Bài học lớn nhất với tôi là [bài học], và tôi đã áp dụng ngay bằng cách [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'takeaway /ˈteɪk.ə.weɪ/',
          ipa: '/ˈteɪk.ə.weɪ/',
          tip: {
            vi: 'Nhấn âm đầu TAKE: TAY-kuh-way.',
            en: 'Stress TAKE: TAY-kuh-way.',
          },
          example: 'takeaway · ownership · benchmark',
        },
      ],
      audioLines: [
        'The biggest takeaway for me was flagging risks earlier, which I have already applied on our current sprint.',
        'I would love to take on a stretch goal next quarter to expand my scope of influence.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill với số liệu hoặc hành động cụ thể.',
          en: 'Complete all 5 Speed Drill prompts with concrete metrics or actions.',
        },
      ],
      voicePromptEn:
        'My biggest takeaway from that project was confirming stakeholder expectations upfront, which I now do at every kickoff.',
      voicePromptVi:
        'Bài học lớn nhất của tôi từ dự án đó là xác nhận kỳ vọng các bên ngay từ đầu, điều mà giờ tôi luôn làm ở mọi buổi khởi động.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai buổi đánh giá năng lực cuối năm cùng Quản lý!',
        en: 'Day 7: Full B2 Performance Review Role-Play!',
      },
      speedDrill: [
        {
          id: 'w207-sd1',
          questionEn: 'Your manager asks: "What achievement are you proudest of this quarter?" Give a metric-based answer.',
          questionVi: 'Sếp hỏi: "Thành tựu nào khiến bạn tự hào nhất quý này?" Trả lời kèm số liệu.',
          responseSeconds: 6,
          modelAnswerEn: 'I took ownership of our support macros, which cut average ticket response time by thirty percent.',
          hintVi: 'Dùng "I took ownership of..., which cut/increased...".',
        },
        {
          id: 'w207-sd2',
          questionEn: 'Your manager points out you missed a deadline in May. Acknowledge it maturely.',
          questionVi: 'Sếp nhắc bạn từng trễ hạn hồi tháng 5. Hãy nhìn nhận trưởng thành.',
          responseSeconds: 6,
          modelAnswerEn: 'In hindsight, I underestimated the QA phase; my takeaway was building a two-day buffer into every timeline.',
          hintVi: 'Dùng "In hindsight..." và nêu bài học áp dụng.',
        },
        {
          id: 'w207-sd3',
          questionEn: 'Your contribution was left off a project summary. Clarify politely.',
          questionVi: 'Tên bạn bị thiếu trong bản tổng kết dự án. Làm rõ lịch sự.',
          responseSeconds: 6,
          modelAnswerEn: 'To add a bit of context, I also built the analytics dashboard that played a pivotal role in the launch.',
          hintVi: 'Dùng "To add a bit of context..." và "pivotal role".',
        },
        {
          id: 'w207-sd4',
          questionEn: 'Your manager says you need "more visibility." Propose a concrete habit.',
          questionVi: 'Sếp nói bạn cần tăng độ hiện diện. Đề xuất một thói quen cụ thể.',
          responseSeconds: 6,
          modelAnswerEn: 'I appreciate that feedback—would a concise biweekly status note to leadership help close that gap?',
          hintVi: 'Cảm ơn góp ý và đề xuất giải pháp cụ thể.',
        },
        {
          id: 'w207-sd5',
          questionEn: 'Ask what specific benchmarks will prove you are ready for a promotion.',
          questionVi: 'Hỏi tiêu chí cụ thể chứng minh bạn sẵn sàng thăng tiến.',
          responseSeconds: 6,
          modelAnswerEn: 'What specific milestones would demonstrate my readiness for the senior role over the next six months?',
          hintVi: 'Dùng "What specific milestones would demonstrate readiness...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w207-performance-review-roleplay',
      title: {
        vi: 'Nhập vai: Buổi đánh giá năng lực 1-1 chuẩn B2',
        en: 'Role-Play: Full B2 Performance Review',
      },
      subtitle: {
        vi: '8 lượt trao đổi thành tích, xử lý điểm mù & chốt mục tiêu thăng cấp',
        en: '8-turn review covering impact, feedback, credit, and promotion milestones',
      },
      goal: {
        vi: 'Thực hành trọn vẹn buổi đánh giá năng lực: tự bảo vệ thành quả, đón nhận góp ý và thống nhất lộ trình phát triển.',
        en: 'Conduct a complete B2 performance review: advocate for your work, receive feedback, and set promotion benchmarks.',
      },
      intro: {
        vi: 'Bạn đang ngồi cùng Rachel trong buổi đánh giá 6 tháng. Hãy giữ phong thái bình tĩnh, dẫn số liệu thuyết phục và biến mọi góp ý thành kế hoạch hành động.',
        en: 'You are in your mid-year review with Rachel. Stay composed, cite measurable impact, and turn feedback into clear benchmarks.',
      },
      vocab: [
        {
          en: 'exceed expectations',
          ipa: '/ɪkˈsiːd ˌek.spekˈteɪ.ʃənz/',
          vi: 'vượt kỳ vọng',
          example: 'Your client retention metrics exceeded expectations this half.',
          exampleVi: 'Chỉ số giữ chân khách hàng của bạn đã vượt kỳ vọng trong nửa năm nay.',
        },
      ],
      patterns: [
        {
          en: 'Building on that track record, I would like to align on [next goal].',
          vi: 'Tiếp nối bề dày thành tích đó, tôi muốn thống nhất về [mục tiêu tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'expectations /ˌek.spekˈteɪ.ʃənz/',
          ipa: '/ˌek.spekˈteɪ.ʃənz/',
          tip: {
            vi: 'Nhấn âm ba TAY: ek-spek-TAY-shuhnz.',
            en: 'Stress TAY: ek-spek-TAY-shuhnz.',
          },
          example: 'expectations · align · track record',
        },
      ],
      audioLines: [
        'Building on that track record, I would like to align on concrete milestones for the next level.',
        'I appreciate the constructive feedback and will send a summary of our agreed benchmarks.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai đánh giá năng lực với Rachel.',
          en: 'Complete the 8-turn performance review role-play with Rachel.',
        },
      ],
      voicePromptEn:
        'Building on that track record, what specific milestones would demonstrate my readiness for a senior role next cycle?',
      voicePromptVi:
        'Tiếp nối thành tích đó, những cột mốc cụ thể nào sẽ chứng minh em sẵn sàng cho vị trí senior ở kỳ sau ạ?',
      nextDayTeaser: {
        vi: 'Tuần 208: Giao việc rõ ràng & Trao quyền (Delegating Tasks Clearly)!',
        en: 'Week 208: Delegating Tasks Clearly & Empowering Others!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi đánh giá năng lực giữa năm với quản lý Rachel về thành tích, điểm cần cải thiện và lộ trình thăng cấp.',
          en: 'Mid-year performance review with manager Rachel covering impact, feedback, and promotion readiness.',
        },
        partnerName: 'Rachel',
        learnerRole: 'Chuyên viên phân tích cấp trung (Mid-level Analyst)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for coming in. To kick off, how would you summarize your biggest value-add over the past six months?',
            vi: 'Cảm ơn bạn đã tham gia. Để bắt đầu, bạn tóm tắt giá trị lớn nhất mình mang lại trong 6 tháng qua thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I took ownership of our client onboarding workflow, which resulted in a twenty-five percent drop in setup delays.',
            vi: 'Em đã đảm nhận toàn diện quy trình hội nhập khách hàng, giúp giảm 25% tình trạng trễ cài đặt.',
            hint: {
              vi: 'Dùng "took ownership of..." kèm ", which resulted in..." và số liệu.',
              en: 'Use "took ownership of..." plus ", which resulted in..." with a metric.',
            },
          },
          {
            speaker: 'partner',
            en: 'Those numbers definitely exceeded expectations. One thing though—the Q2 deck credited the sales team for the new pricing sheet.',
            vi: 'Những con số đó chắc chắn vượt kỳ vọng. Tuy nhiên có một điểm—bản tổng kết quý 2 lại ghi công đội sales cho bảng giá mới.',
          },
          {
            speaker: 'learner',
            en: 'To add a bit of context, I actually built that pricing model over three weeks, and it played a pivotal role in closing two key deals.',
            vi: 'Để bổ sung thêm bối cảnh thì thực ra em đã xây dựng mô hình giá đó trong 3 tuần, và nó đóng vai trò then chốt khi chốt 2 hợp đồng lớn.',
            hint: {
              vi: 'Làm rõ đóng góp nhẹ nhàng bằng "To add a bit of context..." và "pivotal role".',
              en: 'Clarify politely with "To add a bit of context..." and "pivotal role".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good to set the record straight—I will update the calibration notes. On the growth side, your main blind spot is cross-team visibility.',
            vi: 'Rất tốt khi làm rõ lại—tôi sẽ cập nhật ghi chú đánh giá. Về mặt phát triển, điểm mù chính của bạn là độ hiện diện liên phòng ban.',
          },
          {
            speaker: 'learner',
            en: 'I appreciate that constructive feedback. In hindsight, I shared updates too late—would a biweekly summary help close that gap?',
            vi: 'Em cảm ơn góp ý xây dựng đó. Nhìn lại thì em chia sẻ tiến độ hơi muộn—bản tóm tắt hai tuần một lần có giúp thu hẹp khoảng cách này không ạ?',
            hint: {
              vi: 'Đón nhận góp ý + "In hindsight" + đề xuất giải pháp.',
              en: 'Acknowledge feedback + "In hindsight" + propose a concrete habit.',
            },
          },
          {
            speaker: 'partner',
            en: 'Yes, a biweekly summary would be ideal. What are you hoping to focus on next cycle?',
            vi: 'Đúng rồi, bản tóm tắt hai tuần một lần rất lý tưởng. Bạn kỳ vọng tập trung vào điều gì ở kỳ tới?',
          },
          {
            speaker: 'learner',
            en: 'Building on my track record, I am aiming for senior level. What specific milestones would demonstrate my readiness over the next six months?',
            vi: 'Tiếp nối bề dày thành tích vừa qua, em đang hướng tới cấp senior. Những cột mốc cụ thể nào sẽ chứng minh em sẵn sàng trong 6 tháng tới ạ?',
            hint: {
              vi: 'Hỏi tiêu chí đo lường thăng tiến bằng "What specific milestones...".',
              en: 'Ask for concrete promotion benchmarks.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w207-c1',
          label: { vi: 'Trình bày thành quả có số liệu', en: 'Quantifiable impact framing' },
          description: {
            vi: 'Nêu rõ quyền sở hữu công việc và kết quả đo lường được.',
            en: 'Linked ownership directly to measurable outcomes.',
          },
          maxPoints: 5,
        },
        {
          id: 'w207-c2',
          label: { vi: 'Tự bảo vệ thành quả & tiếp thu góp ý khéo léo', en: 'Diplomatic self-advocacy & feedback' },
          description: {
            vi: 'Đính chính công lao dựa trên thực tế và biến góp ý thành hành động.',
            en: 'Clarified credit calmly and turned feedback into concrete steps.',
          },
          maxPoints: 5,
        },
        {
          id: 'w207-c3',
          label: { vi: 'Ngữ pháp & từ vựng chuẩn CEFR B2', en: 'B2 grammar & executive vocabulary' },
          description: {
            vi: 'Dùng tự nhiên mệnh đề quan hệ nối kết quả, "in hindsight", "pivotal role", "milestones".',
            en: 'Used B2 connectors and leadership vocabulary smoothly.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_208 = buildWeekLessons({
  weekNumber: 208,
  level: 'Level B1→B2',
  weekTitleVi: 'Giao việc rõ ràng & Trao quyền',
  weekTitleEn: 'Delegating Tasks Clearly',
  days: [
    {
      dayNumber: 1,
      slug: 'w208-delegation-vs-dumping',
      title: {
        vi: 'Nguyên tắc giao việc: Bối cảnh, Kỳ vọng & Quyền tự chủ',
        en: 'Delegating with Context, Expectations & Autonomy',
      },
      subtitle: {
        vi: 'delegate, empower, micromanage, deliverable, autonomy',
        en: 'Hand off tasks clearly without micromanaging',
      },
      goal: {
        vi: 'Phân biệt giữa giao việc trao quyền (delegate) và kiểm soát vi mô (micromanage); biết nêu rõ đầu ra kỳ vọng.',
        en: 'Delegate tasks with clear deliverables and autonomy rather than micromanaging or dumping vague work.',
      },
      intro: {
        vi: 'Khi lên vị trí dẫn dắt, tự làm hết mọi thứ sẽ khiến bạn kiệt sức. Giao việc chuẩn B2 cần đủ 3 yếu tố: Vì sao việc này quan trọng, Đầu ra cụ thể (deliverable), và Phạm vi tự quyết (autonomy).',
        en: 'Effective delegation is not dumping tasks—it means sharing context, defining the deliverable, and granting autonomy.',
      },
      vocab: [
        {
          en: 'delegate',
          ipa: '/ˈdel.ə.ɡeɪt/',
          vi: 'giao việc, ủy thác trách nhiệm',
          example: 'Learning to delegate routine analysis freed up time for strategic planning.',
          exampleVi: 'Học cách giao việc phân tích thường ngày giúp tôi có thời gian lập kế hoạch chiến lược.',
        },
        {
          en: 'micromanage',
          ipa: '/ˌmaɪ.kroʊˈmæn.ɪdʒ/',
          vi: 'quản lý chi li, kiểm soát từng chút một',
          example: 'If you micromanage every step, your team will stop taking initiative.',
          exampleVi: 'Nếu bạn kiểm soát từng bước nhỏ, nhóm của bạn sẽ ngừng chủ động.',
        },
        {
          en: 'deliverable',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl/',
          vi: 'sản phẩm đầu ra cần bàn giao',
          example: 'Our main deliverable for Friday is a two-page executive brief.',
          exampleVi: 'Sản phẩm đầu ra chính cho thứ Sáu là bản tóm tắt điều hành dài hai trang.',
        },
        {
          en: 'autonomy',
          ipa: '/ɑːˈtɑː.nə.mi/',
          vi: 'quyền tự chủ trong cách làm',
          example: 'Giving juniors autonomy over how they structure the draft builds confidence.',
          exampleVi: 'Trao cho nhân sự mới quyền tự chủ về cách bố cục bản nháp giúp họ tự tin hơn.',
        },
      ],
      patterns: [
        {
          en: 'I would like you to own [deliverable] by [deadline]; how you [approach it] is up to you, as long as [constraint].',
          vi: 'Mình muốn bạn phụ trách [đầu ra] trước [hạn chót]; cách bạn [triển khai] tùy bạn chọn, miễn là [điều kiện].',
          note: {
            vi: 'Cấu trúc "how you... is up to you, as long as..." trao quyền tự chủ nhưng vẫn giữ khung kiểm soát an toàn.',
            en: '"How you... is up to you, as long as..." balances autonomy with clear guardrails.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɑːˈtɑː.nə.mi/',
          ipa: '/ɑːˈtɑː.nə.mi/',
          tip: {
            vi: 'Nhấn âm hai TO (/ˈtɑː/): aw-TON-uh-mee.',
            en: 'Stress the second syllable: aw-TON-uh-mee.',
          },
          example: 'autonomy · delegate · deliverable',
        },
      ],
      audioLines: [
        'I would like you to own the competitor benchmark slide deck by Thursday afternoon.',
        'How you gather the data is completely up to you, as long as we cover our top three rivals.',
        'I do not want to micromanage—just ping me if you hit any blockers.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập giao một đầu việc giả định kèm thời hạn và giới hạn.',
          en: 'Listen and practice delegating one sample task with a deadline and guardrail.',
        },
      ],
      voicePromptEn:
        'I would like you to own the weekly client summary by Friday; how you format it is up to you, as long as key risks are highlighted.',
      voicePromptVi:
        'Mình muốn bạn phụ trách bản tóm tắt khách hàng tuần trước thứ Sáu; cách trình bày tùy bạn, miễn là nêu bật được các rủi ro chính.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hội thoại giao việc & kiểm tra mức độ hiểu đúng (check-in)!',
        en: 'Day 2: Delegating a task and confirming mutual understanding!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w208-clear-handoff-dialogue',
      title: {
        vi: 'Bàn giao đầu việc & Xác nhận hiểu đúng kỳ vọng',
        en: 'Handing Off a Task & Confirming Alignment',
      },
      subtitle: {
        vi: 'scope, bandwidth, check-in, clarify expectations, walk through',
        en: 'Ensure the assignee has capacity and clear priorities',
      },
      goal: {
        vi: 'Biết hỏi khối lượng công việc hiện tại (bandwidth) trước khi giao và xác nhận lại kỳ vọng hai chiều.',
        en: 'Check bandwidth before delegating and confirm shared expectations without sounding pushy.',
      },
      intro: {
        vi: 'Trước khi giao việc, người dẫn dắt giỏi luôn kiểm tra xem đồng nghiệp có đủ "bandwidth" (quỹ thời gian/sức chứa) hay không và để họ tóm tắt lại đầu việc.',
        en: 'Before handing off work, great leads check bandwidth and ask the assignee to recap priorities in their own words.',
      },
      vocab: [
        {
          en: 'bandwidth',
          ipa: '/ˈbænd.wɪdθ/',
          vi: 'quỹ thời gian và sức lực hiện có để nhận thêm việc',
          example: 'Do you have the bandwidth to take on a quick client audit this week?',
          exampleVi: 'Tuần này bạn còn quỹ thời gian để nhận thêm một bài rà soát nhanh cho khách hàng không?',
        },
        {
          en: 'deprioritize',
          ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/',
          vi: 'tạm hoãn, hạ mức ưu tiên xuống',
          example: 'If this is urgent, what should I deprioritize on my list?',
          exampleVi: 'Nếu việc này gấp, tôi nên tạm hoãn việc nào trong danh sách hiện tại?',
        },
        {
          en: 'milestone check-in',
          ipa: '/ˈmaɪl.stoʊn ˈtʃek.ɪn/',
          vi: 'buổi rà soát nhanh giữa chặng',
          example: 'Let us do a ten-minute milestone check-in on Wednesday.',
          exampleVi: 'Hãy dành 10 phút rà soát giữa chặng vào thứ Tư nhé.',
        },
      ],
      patterns: [
        {
          en: 'Before I hand this over, do you have the bandwidth, or should we deprioritize [other task]?',
          vi: 'Trước khi mình bàn giao việc này, bạn có đủ quỹ thời gian không, hay ta nên tạm hoãn [việc khác]?',
        },
      ],
      pronunciation: [
        {
          sound: 'deprioritize /ˌdiː.praɪˈɔːr.ə.taɪz/',
          ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/',
          tip: {
            vi: 'Nhấn chính âm OR (/ˈɔːr/): dee-pry-OR-uh-tize.',
            en: 'Main stress on OR: dee-pry-OR-uh-tize.',
          },
          example: 'deprioritize · bandwidth · deliverable',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Nam',
          text: 'Hey Claire, do you have the bandwidth to own the vendor comparison sheet this week?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Claire',
          text: 'I can definitely take it on, though I am also wrapping up the Q3 budget. Should I deprioritize the budget draft until Monday?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nam',
          text: 'Good call—the vendor sheet is higher priority right now. Let us do a quick milestone check-in on Wednesday at two.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Claire',
          text: 'Sounds good. Just to confirm, you need pricing, support hours, and contract length for four vendors, right?',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm bài quiz 3 câu.',
          en: 'Listen to the handoff dialogue and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Before I hand this over, do you have the bandwidth this week, or should we deprioritize another task?',
      voicePromptVi:
        'Trước khi mình bàn giao việc này, tuần này bạn có đủ thời gian không hay ta nên tạm hoãn bớt một việc khác?',
      nextDayTeaser: {
        vi: 'Ngày 3: Trao quyền ra quyết định & xử lý khi người nhận việc lúng túng!',
        en: 'Day 3: Empowering decisions when an assignee hesitates!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án chính xác theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w208d2-q1',
            question: {
              vi: 'Nam muốn giao cho Claire nhiệm vụ gì?',
              en: 'What task does Nam want Claire to own?',
            },
            options: ['The Q3 budget', 'The vendor comparison sheet', 'The hiring plan'],
            correctIndex: 1,
            explanation: {
              vi: 'Nam hỏi Claire có đủ bandwidth nhận bảng so sánh nhà cung cấp không.',
              en: 'Nam asked if she could own the vendor comparison sheet.',
            },
          },
          {
            id: 'w208d2-q2',
            question: {
              vi: 'Claire đề xuất tạm hoãn việc nào?',
              en: 'Which task did Claire suggest deprioritizing?',
            },
            options: ['The Q3 budget draft', 'The client call', 'The Wednesday check-in'],
            correctIndex: 0,
            explanation: {
              vi: 'Claire hỏi có nên dời bản nháp ngân sách Q3 sang thứ Hai không.',
              en: 'She asked whether to deprioritize the Q3 budget draft until Monday.',
            },
          },
          {
            id: 'w208d2-q3',
            question: {
              vi: 'Họ hẹn rà soát giữa chặng lúc nào?',
              en: 'When is their milestone check-in?',
            },
            options: ['Monday morning', 'Wednesday at 2:00', 'Friday afternoon'],
            correctIndex: 1,
            explanation: {
              vi: 'Nam hẹn check-in nhanh vào thứ Tư lúc 2 giờ.',
              en: 'Wednesday at two.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w208-empowering-decision-making',
      title: {
        vi: 'Trao quyền tự quyết thay vì trả lời hộ',
        en: 'Empowering Ownership Instead of Solving Everything',
      },
      subtitle: {
        vi: 'rubber-stamp, decision-making authority, empower, ownership',
        en: 'Coach teammates to propose solutions instead of asking for every step',
      },
      goal: {
        vi: 'Nghe hiểu cách khuyến khích nhân sự tự đề xuất phương án thay vì cứ hỏi lại từng chi tiết nhỏ.',
        en: 'Encourage teammates to bring recommendations instead of asking you to make every minor call.',
      },
      intro: {
        vi: 'Nhiều người giao việc xong nhưng cuối cùng vẫn làm hộ vì nhân viên cứ hỏi "Em nên chọn cái nào?". Giải pháp B2 là hỏi ngược lại: "Bạn nghiêng về phương án nào và vì sao?"',
        en: 'Delegation fails if teammates still ask you to make every tiny decision. Shift ownership by asking for their recommendation first.',
      },
      vocab: [
        {
          en: 'decision-making authority',
          ipa: '/dɪˈsɪʒ.ən ˌmeɪ.kɪŋ əˈθɔːr.ə.t̬i/',
          vi: 'thẩm quyền tự ra quyết định',
          example: 'You have full decision-making authority on layouts under that budget.',
          exampleVi: 'Bạn có toàn quyền quyết định về bố cục trong hạn mức ngân sách đó.',
        },
        {
          en: 'lean toward',
          ipa: '/liːn tɔːrd/',
          vi: 'nghiêng về phương án nào',
          example: 'Which option are you leaning toward, and what trade-offs do you see?',
          exampleVi: 'Bạn đang nghiêng về phương án nào và thấy những đánh đổi gì?',
        },
      ],
      patterns: [
        {
          en: 'You have full authority to [make that call]—what option are you leaning toward?',
          vi: 'Bạn có toàn quyền [quyết định việc đó]—bạn đang nghiêng về phương án nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'authority /əˈθɔːr.ə.t̬i/',
          ipa: '/əˈθɔːr.ə.t̬i/',
          tip: {
            vi: 'Đưa lưỡi nhẹ cho âm /θ/ và nhấn âm hai THOR: uh-THOR-uh-tee.',
            en: 'Gentle /θ/ and stress THOR: uh-THOR-uh-tee.',
          },
          example: 'authority · lean toward · empower',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Leo',
          text: 'Hey, for the workshop email, should I send the short version or the detailed agenda?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Trang (Lead)',
          text: 'You know the audience well, Leo. Which version are you leaning toward?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Leo',
          text: 'I lean toward the short version with a link to the full agenda, so busy managers actually read it.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Trang (Lead)',
          text: 'That reasoning makes total sense. You have full authority to send that out today.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và trả lời 3 câu quiz về cách Trang trao quyền cho Leo.',
          en: 'Listen and answer the 3 quiz questions on how Trang empowers Leo.',
        },
      ],
      voicePromptEn:
        'You know the client well—which option are you leaning toward, and why do you think it fits best?',
      voicePromptVi:
        'Bạn hiểu rõ khách hàng mà—bạn đang nghiêng về phương án nào và vì sao bạn thấy nó phù hợp nhất?',
      nextDayTeaser: {
        vi: 'Ngày 4: Theo dõi tiến độ mà không gây cảm giác soi mói (micromanage)!',
        en: 'Day 4: Following up on delegated work without micromanaging!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the correct option based on the dialogue.',
        },
        items: [
          {
            id: 'w208d3-q1',
            question: {
              vi: 'Leo hỏi Trang điều gì?',
              en: 'What did Leo ask Trang?',
            },
            options: [
              'Whether to cancel the workshop',
              'Whether to send a short email or a detailed agenda',
              'Who should host the meeting',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Leo hỏi nên gửi email bản ngắn hay kèm lịch trình chi tiết.',
              en: 'He asked whether to send the short version or the detailed agenda.',
            },
          },
          {
            id: 'w208d3-q2',
            question: {
              vi: 'Trang phản hồi thế nào?',
              en: 'How did Trang respond?',
            },
            options: [
              'She chose the detailed version immediately',
              'She asked which option Leo was leaning toward',
              'She rewrote the email herself',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Trang hỏi ngược lại Leo đang nghiêng về phương án nào để khuyến khích tự quyết.',
              en: 'She asked which version Leo was leaning toward.',
            },
          },
          {
            id: 'w208d3-q3',
            question: {
              vi: 'Vì sao Leo chọn bản ngắn kèm đường link?',
              en: 'Why did Leo prefer the short version with a link?',
            },
            options: [
              'So busy managers actually read it',
              'Because the link was broken',
              'To save server space',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Để các quản lý bận rộn thực sự đọc được email.',
              en: 'So busy managers will actually read it.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w208-course-correcting-without-taking-over',
      title: {
        vi: 'Chỉnh hướng khi đầu việc đi lệch mà không giành làm thay',
        en: 'Course-Correcting Without Taking Over',
      },
      subtitle: {
        vi: 'course-correct, off track, supportive, guardrail, step in',
        en: 'Steer delegated tasks back on track constructively',
      },
      goal: {
        vi: 'Nghe hiểu cách góp ý chỉnh hướng ở buổi check-in giữa chặng mà vẫn giữ tinh thần chủ động cho đồng nghiệp.',
        en: 'Give mid-course feedback that fixes direction while keeping ownership with the assignee.',
      },
      intro: {
        vi: 'Đôi khi bản nháp đầu tiên chưa đúng ý. Thay vì giật lại làm cho xong, người quản lý B2 chỉ ra điểm lệch so với mục tiêu ban đầu và để đồng nghiệp tự chỉnh.',
        en: 'When a first draft misses the mark, resist taking it back. Point out the gap against the original goal and let them refine it.',
      },
      vocab: [
        {
          en: 'course-correct',
          ipa: '/ˈkɔːrs kəˌrekt/',
          vi: 'điều chỉnh lại hướng đi kịp thời',
          example: 'A quick Wednesday check-in lets us course-correct before Friday.',
          exampleVi: 'Buổi rà soát nhanh vào thứ Tư giúp ta chỉnh hướng kịp trước thứ Sáu.',
        },
        {
          en: 'take over',
          ipa: '/teɪk ˈoʊ.vɚ/',
          vi: 'tiếp quản, giành lấy làm thay',
          example: 'I resisted the urge to take over the deck and offered three focused edits instead.',
          exampleVi: 'Tôi kìm lại thôi thúc giành làm thay bộ slide và thay vào đó đưa ra ba góp ý trọng tâm.',
        },
      ],
      patterns: [
        {
          en: 'The structure looks solid; to align closer with [goal], could you tweak [part] before [day]?',
          vi: 'Bố cục rất ổn; để bám sát [mục tiêu] hơn, bạn chỉnh nhẹ [phần] trước [ngày] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'course-correct /ˈkɔːrs kəˌrekt/',
          ipa: '/ˈkɔːrs kəˌrekt/',
          tip: {
            vi: 'Đọc rõ "course" /kɔːrs/ nối sang "correct" /kəˈrekt/.',
            en: 'Keep "course" clear and stress "-rect" in "correct".',
          },
          example: 'course-correct · take over · guardrail',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sam',
          text: 'Thanks for sending the draft early. The competitor data is super thorough.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Vy',
          text: 'Glad to hear that! Anything that feels off track?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sam',
          text: 'Just one tweak to course-correct: right now the pricing table is on slide eight, yet executives need it upfront on slide two.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Vy',
          text: 'Makes sense—I will move the pricing summary up and resend by noon tomorrow.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen to the check-in dialogue and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'The research looks thorough; to course-correct slightly, could you move the pricing summary to slide two?',
      voicePromptVi:
        'Phần nghiên cứu rất kỹ lưỡng; để chỉnh hướng nhẹ một chút, bạn đưa phần tóm tắt giá lên slide số 2 được không?',
      nextDayTeaser: {
        vi: 'Ngày 5: Cấu trúc 4 bước giao việc trong 30 giây!',
        en: 'Day 5: The 4-step delegation brief in 30 seconds!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng dựa trên hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w208d4-q1',
            question: {
              vi: 'Sam khen điểm nào ở bản nháp của Vy?',
              en: 'What did Sam praise in Vy’s draft?',
            },
            options: ['The slide animations', 'The thorough competitor data', 'The font choices'],
            correctIndex: 1,
            explanation: {
              vi: 'Sam khen dữ liệu đối thủ rất kỹ lưỡng ("super thorough").',
              en: 'The competitor data was super thorough.',
            },
          },
          {
            id: 'w208d4-q2',
            question: {
              vi: 'Sam muốn chỉnh điểm nào?',
              en: 'What change did Sam request?',
            },
            options: [
              'Delete the pricing table',
              'Move the pricing table from slide 8 to slide 2',
              'Add ten more competitors',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cấp quản lý cần xem bảng giá ngay ở slide 2 thay vì slide 8.',
              en: 'Executives need the pricing table upfront on slide two.',
            },
          },
          {
            id: 'w208d4-q3',
            question: {
              vi: 'Vy hẹn gửi lại bản chỉnh sửa khi nào?',
              en: 'When will Vy resend the updated draft?',
            },
            options: ['By noon tomorrow', 'Next month', 'Right now'],
            correctIndex: 0,
            explanation: {
              vi: 'Vy sẽ gửi lại trước trưa mai.',
              en: 'By noon tomorrow.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w208-four-part-delegation-brief',
      title: {
        vi: 'Bản giao việc 4 bước: Mục đích – Đầu ra – Giới hạn – Hẹn rà soát',
        en: 'The 4-Part Delegation Brief',
      },
      subtitle: {
        vi: 'context, deliverable, guardrail, check-in cadence',
        en: 'Structure a complete delegation handoff in 30 seconds',
      },
      goal: {
        vi: 'Nói trôi chảy một lượt giao việc gồm đủ 4 phần: Lý do, Đầu ra, Quyền tự chủ & Buổi rà soát.',
        en: 'Deliver a concise delegation brief covering context, deliverable, autonomy, and check-in.',
      },
      intro: {
        vi: 'Thay vì nhắn "Làm hộ anh file này nhé", một bản giao việc 4 bước giúp người nhận hiểu ngay bức tranh lớn và làm đúng ngay từ lần đầu.',
        en: 'A crisp 4-part brief eliminates guesswork and ensures the task gets done right the first time.',
      },
      vocab: [
        {
          en: 'guardrail',
          ipa: '/ˈɡɑːrd.reɪl/',
          vi: 'khung giới hạn an toàn (ngân sách, thương hiệu, thời gian)',
          example: 'Clear guardrails let people innovate safely.',
          exampleVi: 'Khung giới hạn rõ ràng giúp mọi người sáng tạo một cách an toàn.',
        },
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp độ cập nhật định kỳ',
          example: 'Let us agree on a weekly check-in cadence.',
          exampleVi: 'Hãy thống nhất nhịp độ rà soát mỗi tuần một lần.',
        },
      ],
      patterns: [
        {
          en: 'Because [context], I need [deliverable] by [deadline]. You have autonomy on [approach] within [guardrail], and we will check in on [day].',
          vi: 'Vì [bối cảnh], mình cần [đầu ra] trước [hạn chót]. Bạn tự chủ [cách làm] trong [giới hạn], và ta sẽ rà soát vào [ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'cadence /ˈkeɪ.dəns/',
          ipa: '/ˈkeɪ.dəns/',
          tip: {
            vi: 'Nhấn âm đầu KAY: KAY-duhns.',
            en: 'Stress KAY: KAY-duhns.',
          },
          example: 'cadence · guardrail · deliverable',
        },
      ],
      audioLines: [
        'Because leadership meets on Friday, I need a one-page risk summary by Thursday at three.',
        'You have full autonomy over the layout, as long as it stays under three hundred words.',
        'Let us do a ten-minute check-in on Wednesday morning to make sure you have everything you need.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập giao một đầu việc hoàn chỉnh cho đồng nghiệp.',
          en: 'Shadow the 3 lines and practice a complete delegation brief.',
        },
      ],
      voicePromptEn:
        'Because the client reviews this Friday, I need the risk summary by Thursday noon; how you structure it is up to you, as long as it fits on one page.',
      voicePromptVi:
        'Vì khách hàng xem vào thứ Sáu, mình cần bản tóm tắt rủi ro trước trưa thứ Năm; cách bố cục tùy bạn, miễn là gọn trong một trang.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ giao việc & trao quyền!',
        en: 'Day 6: Speed Drill on delegating & empowering!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w208-delegation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giao việc, Hỏi quỹ thời gian & Trao quyền',
        en: 'Speed Drill: Delegating & Empowering',
      },
      subtitle: {
        vi: '5 tình huống giao việc và điều chỉnh tiến độ trong 6 giây',
        en: '5 timed prompts for clear handoffs and course-correction',
      },
      goal: {
        vi: 'Phản xạ nhanh khi cần kiểm tra bandwidth, trao quyền quyết định hoặc chỉnh hướng đầu việc.',
        en: 'Respond swiftly when checking capacity, granting autonomy, or course-correcting.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 tình huống giao việc thực tế để không bao giờ nói chung chung hay ôm hết việc vào mình.',
        en: 'Practice 5 real-world delegation prompts so you never stay vague or take tasks back unnecessarily.',
      },
      vocab: [
        {
          en: 'hand off',
          ipa: '/hænd ɔːf/',
          vi: 'bàn giao trách nhiệm sang người khác',
          example: 'I am ready to hand off the weekly newsletter to a junior teammate.',
          exampleVi: 'Tôi đã sẵn sàng bàn giao bản tin tuần cho một đồng nghiệp mới.',
        },
      ],
      patterns: [
        {
          en: 'Before I hand this off, what is on your plate right now?',
          vi: 'Trước khi mình bàn giao việc này, hiện tại bạn đang có những đầu việc nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'hand off /hænd ɔːf/',
          ipa: '/hænd ɔːf/',
          tip: {
            vi: 'Nối mượt âm /d/ sang "off": han-DOFF.',
            en: 'Link /d/ smoothly into "off".',
          },
          example: 'hand off · bandwidth · lean toward',
        },
      ],
      audioLines: [
        'Before I hand this off, do you have the bandwidth this week?',
        'Which option are you leaning toward, and what trade-offs do you see?',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill trong thời gian quy định.',
          en: 'Complete all 5 Speed Drill prompts within the timer.',
        },
      ],
      voicePromptEn:
        'Before I hand this off, do you have the bandwidth this week, or should we deprioritize another task?',
      voicePromptVi:
        'Trước khi mình bàn giao việc này, tuần này bạn có đủ quỹ thời gian không hay ta nên tạm hoãn việc khác?',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai giao một dự án nhỏ cho đồng nghiệp Claire!',
        en: 'Day 7: Full delegation & check-in role-play with Claire!',
      },
      speedDrill: [
        {
          id: 'w208-sd1',
          questionEn: 'Check if a teammate has capacity before delegating a new report.',
          questionVi: 'Kiểm tra quỹ thời gian của đồng nghiệp trước khi giao báo cáo mới.',
          responseSeconds: 5,
          modelAnswerEn: 'Do you have the bandwidth to own this client report by Thursday, or should we deprioritize something else?',
          hintVi: 'Dùng "bandwidth" và "deprioritize".',
        },
        {
          id: 'w208-sd2',
          questionEn: 'Define a clear deliverable while giving autonomy on the method.',
          questionVi: 'Nêu rõ đầu ra cần có nhưng vẫn trao quyền tự chủ cách làm.',
          responseSeconds: 6,
          modelAnswerEn: 'I need a two-page brief by Friday; how you gather the inputs is up to you, as long as we include Q2 figures.',
          hintVi: 'Dùng "how you... is up to you, as long as...".',
        },
        {
          id: 'w208-sd3',
          questionEn: 'A teammate asks you to pick between two email drafts. Empower them to decide.',
          questionVi: 'Đồng nghiệp nhờ bạn chọn giữa 2 bản nháp. Hãy khuyến khích họ tự quyết.',
          responseSeconds: 5,
          modelAnswerEn: 'You know the audience well—which version are you leaning toward, and why?',
          hintVi: 'Dùng "Which version are you leaning toward?".',
        },
        {
          id: 'w208-sd4',
          questionEn: 'Ask someone to move a chart earlier in their slide deck without taking over.',
          questionVi: 'Nhờ đồng nghiệp đưa biểu đồ lên đầu slide mà không làm thay.',
          responseSeconds: 6,
          modelAnswerEn: 'The data looks solid; to course-correct slightly, could you move the cost chart to slide two by tomorrow?',
          hintVi: 'Dùng "to course-correct slightly...".',
        },
        {
          id: 'w208-sd5',
          questionEn: 'Set a mid-week check-in so you do not micromanage daily.',
          questionVi: 'Hẹn lịch rà soát giữa tuần để không phải hỏi thăm mỗi ngày.',
          responseSeconds: 5,
          modelAnswerEn: 'Let us do a ten-minute milestone check-in on Wednesday so you can run with it smoothly.',
          hintVi: 'Dùng "milestone check-in".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w208-delegation-roleplay',
      title: {
        vi: 'Nhập vai: Giao việc & Điều chỉnh giữa chặng với Claire',
        en: 'Role-Play: Delegating & Coaching Claire',
      },
      subtitle: {
        vi: '8 lượt từ kiểm tra bandwidth, trao quyền đến rà soát bản nháp',
        en: '8-turn leadership scenario from handoff to course-correction',
      },
      goal: {
        vi: 'Thực hành giao một đầu việc quan trọng cho Claire, cân đối ưu tiên, trao quyền tự chủ và góp ý chỉnh hướng.',
        en: 'Delegate a key deliverable to Claire, align on priorities, grant autonomy, and course-correct smoothly.',
      },
      intro: {
        vi: 'Bạn là trưởng nhóm đang cần giao bảng phân tích nhà cung cấp cho Claire. Hãy đảm bảo bạn không kiểm soát vi mô mà vẫn giữ được chất lượng đầu ra.',
        en: 'You are leading a project and handing off a vendor analysis to Claire. Keep expectations sharp while giving her room to own it.',
      },
      vocab: [
        {
          en: 'run with it',
          ipa: '/rʌn wɪð ɪt/',
          vi: 'tự tin triển khai tiếp',
          example: 'Once we agreed on the outline, she ran with it.',
          exampleVi: 'Ngay khi thống nhất dàn ý, cô ấy tự tin triển khai tiếp.',
        },
      ],
      patterns: [
        {
          en: 'Ping me if you hit a blocker; otherwise, run with it until our check-in.',
          vi: 'Nhắn mình nếu gặp vướng mắc; còn lại bạn cứ tự tin triển khai đến buổi rà soát nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'deliverable /dɪˈlɪv.ɚ.ə.bəl/',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm hai LIV: dih-LIV-er-uh-buhl.',
            en: 'Stress LIV: dih-LIV-er-uh-buhl.',
          },
          example: 'deliverable · run with it · autonomy',
        },
      ],
      audioLines: [
        'You have full authority over the format, as long as pricing and support SLAs are clear.',
        'Ping me if you hit any blockers; otherwise, run with it until Wednesday.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai giao việc và trao quyền với Claire.',
          en: 'Complete the 8-turn delegation role-play with Claire.',
        },
      ],
      voicePromptEn:
        'You have full decision-making authority over the layout, as long as pricing and support hours are clearly compared.',
      voicePromptVi:
        'Bạn có toàn quyền quyết định bố cục, miễn là giá cả và giờ hỗ trợ được so sánh rõ ràng.',
      nextDayTeaser: {
        vi: 'Tuần 209: Hướng dẫn & Kèm cặp đồng nghiệp mới (Mentoring & Coaching Juniors)!',
        en: 'Week 209: Mentoring & Coaching Juniors!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn là Trưởng dự án giao nhiệm vụ lập bảng so sánh nhà cung cấp cho Claire và hỗ trợ khi cô ấy phân vân.',
          en: 'You are a Project Lead delegating a vendor comparison to Claire and coaching her through a decision.',
        },
        partnerName: 'Claire',
        learnerRole: 'Trưởng dự án (Project Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! You mentioned wanting to hand off the vendor comparison for Friday’s leadership meeting?',
            vi: 'Chào bạn! Bạn có nhắc muốn bàn giao bảng so sánh nhà cung cấp cho buổi họp lãnh đạo thứ Sáu đúng không?',
          },
          {
            speaker: 'learner',
            en: 'Yes—before I hand it over, do you have the bandwidth this week, or should we deprioritize another task?',
            vi: 'Đúng rồi—trước khi bàn giao, tuần này bạn có đủ quỹ thời gian không, hay ta nên tạm hoãn một việc khác?',
            hint: {
              vi: 'Kiểm tra bandwidth và sẵn sàng điều chỉnh ưu tiên.',
              en: 'Check bandwidth and offer to deprioritize if needed.',
            },
          },
          {
            speaker: 'partner',
            en: 'If we push the Q3 budget draft to Monday, I have plenty of room. What exact deliverable do you need?',
            vi: 'Nếu dời bản nháp ngân sách Q3 sang thứ Hai thì mình hoàn toàn kịp. Bạn cần đầu ra cụ thể như thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Let us push the budget draft. I need a one-page comparison by Thursday noon; how you format it is up to you, as long as pricing and support hours are clear.',
            vi: 'Vậy ta dời bản nháp ngân sách nhé. Mình cần bảng so sánh 1 trang trước trưa thứ Năm; cách trình bày tùy bạn, miễn là giá và giờ hỗ trợ rõ ràng.',
            hint: {
              vi: 'Nêu rõ deliverable, deadline, autonomy và guardrail.',
              en: 'State deliverable, deadline, autonomy, and guardrail.',
            },
          },
          {
            speaker: 'partner',
            en: 'Got it. One quick question—should I include the small startup vendor or stick to the three established ones?',
            vi: 'Rõ rồi. Hỏi nhanh chút—mình có nên đưa cả nhà cung cấp startup nhỏ vào không hay chỉ giữ 3 bên lâu năm?',
          },
          {
            speaker: 'learner',
            en: 'You know the requirements well—which option are you leaning toward, and why?',
            vi: 'Bạn nắm rõ yêu cầu mà—bạn đang nghiêng về phương án nào và vì sao?',
            hint: {
              vi: 'Trao quyền suy nghĩ thay vì chọn hộ bằng "leaning toward".',
              en: 'Coach her to decide by asking what she is leaning toward.',
            },
          },
          {
            speaker: 'partner',
            en: 'I lean toward keeping just the three established vendors since we need 24/7 support. Does Wednesday at two work for a quick check-in?',
            vi: 'Mình nghiêng về giữ 3 bên lâu năm vì ta cần hỗ trợ 24/7. Thứ Tư lúc 2 giờ rà soát nhanh được chứ?',
          },
          {
            speaker: 'learner',
            en: 'Great reasoning—you have full authority to go with those three. Wednesday at two works; ping me if you hit any blockers before then.',
            vi: 'Lập luận rất hợp lý—bạn có toàn quyền chốt 3 bên đó nhé. Hẹn thứ Tư lúc 2 giờ; nhắn mình nếu gặp vướng mắc trước lúc đó.',
            hint: {
              vi: 'Xác nhận thẩm quyền tự quyết và lịch milestone check-in.',
              en: 'Confirm decision-making authority and Wednesday check-in.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w208-c1',
          label: { vi: 'Kiểm tra quỹ thời gian & xác định đầu ra rõ ràng', en: 'Bandwidth check & clear deliverables' },
          description: {
            vi: 'Hỏi bandwidth, điều chỉnh ưu tiên và nêu rõ thời hạn + giới hạn.',
            en: 'Checked capacity, adjusted priorities, and defined clear guardrails.',
          },
          maxPoints: 5,
        },
        {
          id: 'w208-c2',
          label: { vi: 'Trao quyền thay vì kiểm soát vi mô', en: 'Empowerment without micromanaging' },
          description: {
            vi: 'Khuyến khích đồng nghiệp tự chọn phương án và tôn trọng thẩm quyền.',
            en: 'Invited her recommendation and confirmed decision authority.',
          },
          maxPoints: 5,
        },
        {
          id: 'w208-c3',
          label: { vi: 'Ngôn ngữ dẫn dắt tự nhiên chuẩn B2', en: 'Natural B2 leadership phrasing' },
          description: {
            vi: 'Dùng mượt "bandwidth", "deprioritize", "deliverable", "lean toward", "autonomy".',
            en: 'Used delegation vocabulary accurately and fluently.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_209 = buildWeekLessons({
  weekNumber: 209,
  level: 'Level B1→B2',
  weekTitleVi: 'Hướng dẫn & Kèm cặp đồng nghiệp mới',
  weekTitleEn: 'Mentoring & Coaching Juniors',
  days: [
    {
      dayNumber: 1,
      slug: 'w209-coaching-vs-telling',
      title: {
        vi: 'Kèm cặp (Coaching) vs Chỉ bảo (Telling): Đặt câu hỏi gợi mở',
        en: 'Coaching vs. Telling: Asking Guiding Questions',
      },
      subtitle: {
        vi: 'mentor, guiding question, troubleshooting, psychological safety, walk through',
        en: 'Help junior teammates build independent problem-solving skills',
      },
      goal: {
        vi: 'Phân biệt cách chỉ dẫn trực tiếp và cách đặt câu hỏi gợi mở để đồng nghiệp mới tự tìm ra lời giải.',
        en: 'Use guiding questions instead of giving instant answers so juniors build problem-solving confidence.',
      },
      intro: {
        vi: 'Khi nhân sự mới gặp lỗi, phản xạ tự nhiên là sửa hộ cho nhanh. Nhưng mentor giỏi ở trình độ B2 biết tạo "psychological safety" (an toàn tâm lý) và dẫn dắt tư duy bằng câu hỏi.',
        en: 'Fixing a junior teammate’s mistake saves five minutes today, yet asking guiding questions builds their independence for months.',
      },
      vocab: [
        {
          en: 'psychological safety',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/',
          vi: 'cảm giác an toàn tâm lý (dám hỏi, dám nhận sai mà không sợ bị chê)',
          example: 'Creating psychological safety encourages juniors to flag errors early.',
          exampleVi: 'Tạo sự an toàn tâm lý giúp nhân sự mới dám báo lỗi từ sớm.',
        },
        {
          en: 'guiding question',
          ipa: '/ˈɡaɪ.dɪŋ ˈkwes.tʃən/',
          vi: 'câu hỏi gợi mở định hướng',
          example: 'Instead of giving the answer, she asked two guiding questions.',
          exampleVi: 'Thay vì đưa đáp án luôn, cô ấy đặt hai câu hỏi gợi mở.',
        },
        {
          en: 'walk through',
          ipa: '/wɔːk θruː/',
          vi: 'cùng đi từng bước để rà soát',
          example: 'Let us walk through your reasoning step by step.',
          exampleVi: 'Hãy cùng rà soát lập luận của bạn từng bước một nhé.',
        },
      ],
      patterns: [
        {
          en: 'Walk me through [what you tried so far]—what do you think might be causing [the issue]?',
          vi: 'Hãy kể lại cho mình [những gì bạn đã thử]—bạn nghĩ điều gì có thể đang gây ra [vấn đề]?',
        },
      ],
      pronunciation: [
        {
          sound: 'psychological /ˌsaɪ.kəˈlɑː.dʒɪ.kəl/',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl/',
          tip: {
            vi: 'Chữ "p" đầu câm, nhấn âm ba LA (/ˈlɑː/): sy-kuh-LA-ji-kuhl.',
            en: 'Silent "p"; primary stress on LA: sy-kuh-LA-ji-kuhl.',
          },
          example: 'psychological · guiding · walk through',
        },
      ],
      audioLines: [
        'It is completely normal to get stuck on your first deployment—thanks for flagging it early.',
        'Before I jump in, walk me through what you have tried so far.',
        'What do you think might be causing the mismatch in those two numbers?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập đặt một câu hỏi gợi mở khi đồng nghiệp mới báo lỗi.',
          en: 'Listen and practice asking a guiding question when a junior reports an issue.',
        },
      ],
      voicePromptEn:
        'Thanks for flagging that early. Walk me through what you have tried so far, and what do you think might be causing the issue?',
      voicePromptVi:
        'Cảm ơn bạn đã báo sớm nhé. Hãy kể cho mình những gì bạn đã thử xem, và bạn nghĩ điều gì có thể gây ra lỗi này?',
      nextDayTeaser: {
        vi: 'Ngày 2: Góp ý bài làm đầu tay của nhân sự mới mà không làm họ nản lòng!',
        en: 'Day 2: Reviewing a junior’s first draft constructively!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w209-reviewing-junior-work',
      title: {
        vi: 'Góp ý bài làm đầu tay mà vẫn giữ động lực',
        en: 'Reviewing Junior Work Without Discouraging Them',
      },
      subtitle: {
        vi: 'solid foundation, polish, prioritize edits, actionable',
        en: 'Separate critical fixes from minor style preferences',
      },
      goal: {
        vi: 'Nghe hiểu cách khen đúng chỗ, tách bạch lỗi quan trọng với góp ý tiểu tiết để nhân sự mới không bị choáng.',
        en: 'Praise genuine strengths and separate must-fix issues from minor polish.',
      },
      intro: {
        vi: 'Nếu một bản nháp có 20 lỗi, sửa hết một lúc sẽ làm người mới nản chí. Mentor B2 biết khen nền tảng tốt ("solid foundation") rồi chỉ ra 2–3 điểm ưu tiên cần chỉnh trước.',
        en: 'Pointing out twenty flaws at once overwhelms a junior teammate. Highlight what works, then prioritize the top two fixes.',
      },
      vocab: [
        {
          en: 'solid foundation',
          ipa: '/ˈsɑː.lɪd faʊnˈdeɪ.ʃən/',
          vi: 'nền tảng vững chắc, khởi đầu tốt',
          example: 'Your research gives us a solid foundation to build on.',
          exampleVi: 'Phần nghiên cứu của bạn tạo cho chúng ta một nền tảng vững chắc để phát triển tiếp.',
        },
        {
          en: 'nitpick',
          ipa: '/ˈnɪt.pɪk/',
          vi: 'soi tiểu tiết không đáng kể',
          example: 'I do not want to nitpick formatting before we finalize the core message.',
          exampleVi: 'Tôi không muốn soi tiểu tiết định dạng trước khi ta chốt thông điệp chính.',
        },
      ],
      patterns: [
        {
          en: 'You have a solid foundation here, especially [strength]. To take it to the next level, let us focus on [1–2 priorities].',
          vi: 'Bạn có nền tảng rất tốt ở đây, đặc biệt là [điểm mạnh]. Để nâng tầm thêm, ta tập trung vào [1–2 ưu tiên] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'foundation /faʊnˈdeɪ.ʃən/',
          ipa: '/faʊnˈdeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm hai DAY: fown-DAY-shuhn.',
            en: 'Stress DAY: fown-DAY-shuhn.',
          },
          example: 'foundation · nitpick · polish',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Mai (Junior)',
          text: 'I just shared my first client deck—honestly, I am nervous it is not detailed enough.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Kevin (Mentor)',
          text: 'Do not worry—you have a solid foundation here, especially the customer quotes on slide three.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Mai (Junior)',
          text: 'Really? What should I focus on fixing first?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Kevin (Mentor)',
          text: 'Rather than nitpicking fonts right now, let us tighten the executive summary so the main recommendation stands out.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại giữa Mai và Kevin rồi làm quiz 3 câu.',
          en: 'Listen to Mai and Kevin and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'You have a solid foundation here, especially your user examples. To take it to the next level, let us tighten the opening summary.',
      voicePromptVi:
        'Bạn có nền tảng rất tốt ở đây, đặc biệt là các ví dụ người dùng. Để tốt hơn nữa, ta cùng cô đọng lại phần tóm tắt mở đầu nhé.',
      nextDayTeaser: {
        vi: 'Ngày 3: Hướng dẫn nhân sự mới vượt qua sai sót đầu tiên!',
        en: 'Day 3: Coaching a junior through their first mistake!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án chính xác theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w209d2-q1',
            question: {
              vi: 'Mai cảm thấy thế nào về bản slide đầu tiên của mình?',
              en: 'How did Mai feel about her first client deck?',
            },
            options: ['Overconfident', 'Nervous it lacked detail', 'Annoyed at the client'],
            correctIndex: 1,
            explanation: {
              vi: 'Mai lo lắng bản slide chưa đủ chi tiết.',
              en: 'She was nervous it was not detailed enough.',
            },
          },
          {
            id: 'w209d2-q2',
            question: {
              vi: 'Kevin khen điểm nào ở slide của Mai?',
              en: 'What did Kevin praise in Mai’s deck?',
            },
            options: ['The font style', 'The customer quotes on slide three', 'The budget appendix'],
            correctIndex: 1,
            explanation: {
              vi: 'Kevin khen các trích dẫn khách hàng ở slide số 3.',
              en: 'The customer quotes on slide three.',
            },
          },
          {
            id: 'w209d2-q3',
            question: {
              vi: 'Kevin đề xuất ưu tiên sửa phần nào trước?',
              en: 'What did Kevin suggest fixing first?',
            },
            options: [
              'Tightening the executive summary',
              'Changing every font',
              'Deleting slide three',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thay vì soi tiểu tiết phông chữ, Kevin khuyên cô đọng phần tóm tắt điều hành.',
              en: 'Tightening the executive summary so the main recommendation stands out.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w209-handling-junior-mistake',
      title: {
        vi: 'Đồng hành khi nhân sự mới mắc lỗi: Bình tĩnh & Học hỏi',
        en: 'Coaching Through a First Mistake Calmly',
      },
      subtitle: {
        vi: 'own up to, safeguard, blame-free, learning curve',
        en: 'Focus on fixing the system rather than blaming the person',
      },
      goal: {
        vi: 'Nghe hiểu cách xử lý sự cố do nhân sự mới gây ra: tách bạch con người với quy trình và đặt chốt chặn an toàn.',
        en: 'Separate the person from the process and help juniors build safeguards after a mistake.',
      },
      intro: {
        vi: 'Ai cũng từng mắc lỗi khi mới vào nghề. Cách mentor phản ứng sẽ quyết định nhân sự mới dám trung thực hay tìm cách giấu lỗi lần sau.',
        en: 'How you react to a junior’s first mistake determines whether they speak up early next time or hide problems.',
      },
      vocab: [
        {
          en: 'learning curve',
          ipa: '/ˈlɜːr.nɪŋ kɜːrv/',
          vi: 'giai đoạn làm quen và học hỏi ban đầu',
          example: 'Every new tool comes with a steep learning curve at first.',
          exampleVi: 'Công cụ mới nào lúc đầu cũng có giai đoạn làm quen khá dốc.',
        },
        {
          en: 'safeguard',
          ipa: '/ˈseɪf.ɡɑːrd/',
          vi: 'biện pháp phòng ngừa, chốt chặn an toàn',
          example: 'Let us add a peer-review safeguard before emails go to all clients.',
          exampleVi: 'Hãy thêm một bước kiểm tra chéo làm chốt chặn trước khi gửi email cho toàn bộ khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'Everyone hits a bump on the learning curve—what safeguard can we put in place so it does not happen again?',
          vi: 'Ai cũng có lúc vấp trong giai đoạn học việc—ta có thể đặt chốt chặn nào để việc này không lặp lại?',
        },
      ],
      pronunciation: [
        {
          sound: 'safeguard /ˈseɪf.ɡɑːrd/',
          ipa: '/ˈseɪf.ɡɑːrd/',
          tip: {
            vi: 'Nhấn âm đầu SAFE: SAYF-gard.',
            en: 'Stress SAFE: SAYF-gard.',
          },
          example: 'safeguard · learning curve · blame-free',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Tuan (Junior)',
          text: 'I am really sorry—I sent the test newsletter to fifty real subscribers by mistake.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Elena (Mentor)',
          text: 'Thank you for telling me right away. Let us pause the campaign first, then figure out a safeguard.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Tuan (Junior)',
          text: 'I feel terrible. I rushed because I wanted to finish before lunch.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Elena (Mentor)',
          text: 'It is part of the learning curve. Going forward, let us use a sandbox list for tests and have a teammate double-check live sends.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và hoàn thành 3 câu quiz.',
          en: 'Listen to the dialogue and complete the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'Thank you for telling me right away. It is part of the learning curve—let us put a checklist safeguard in place for next time.',
      voicePromptVi:
        'Cảm ơn bạn đã báo mình ngay lập tức. Đó là một phần của quá trình học việc—hãy đặt một danh sách kiểm tra làm chốt chặn cho lần sau nhé.',
      nextDayTeaser: {
        vi: 'Ngày 4: Giúp đồng nghiệp mới đặt mục tiêu phát triển 90 ngày đầu!',
        en: 'Day 4: Helping a new hire set 90-day growth goals!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w209d3-q1',
            question: {
              vi: 'Tuấn đã vô tình gây ra lỗi gì?',
              en: 'What mistake did Tuan make?',
            },
            options: [
              'Deleted the subscriber list',
              'Sent a test newsletter to 50 real subscribers',
              'Missed a client flight',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tuấn gửi nhầm bản tin thử nghiệm cho 50 người đăng ký thật.',
              en: 'He sent the test newsletter to fifty real subscribers.',
            },
          },
          {
            id: 'w209d3-q2',
            question: {
              vi: 'Phản ứng đầu tiên của Elena là gì?',
              en: 'What was Elena’s first reaction?',
            },
            options: [
              'Thanked him for speaking up right away and paused the campaign',
              'Blamed him in front of the team',
              'Ignored the message',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Elena cảm ơn Tuấn đã báo ngay và tạm dừng chiến dịch trước.',
              en: 'She thanked him for telling her right away and paused the campaign.',
            },
          },
          {
            id: 'w209d3-q3',
            question: {
              vi: 'Hai người thống nhất chốt chặn nào?',
              en: 'What safeguard did they agree on?',
            },
            options: [
              'Stop sending newsletters forever',
              'Use a sandbox list for tests and have a teammate double-check live sends',
              'Work only after midnight',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dùng danh sách thử nghiệm riêng (sandbox) và nhờ đồng nghiệp kiểm tra chéo khi gửi thật.',
              en: 'A sandbox list for tests and a teammate double-check for live sends.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w209-90-day-onboarding-check',
      title: {
        vi: 'Buổi trò chuyện định hướng 30–60–90 ngày cho người mới',
        en: '30-60-90 Day Mentoring Check-In',
      },
      subtitle: {
        vi: 'ramp up, shadow, solo ownership, confidence gap',
        en: 'Track a junior’s transition from observing to owning tasks',
      },
      goal: {
        vi: 'Nghe hiểu cách trao đổi về tiến độ hòa nhập (ramp up) và chuyển dần từ quan sát (shadow) sang tự làm.',
        en: 'Discuss ramp-up progress and transition a junior from shadowing to solo ownership.',
      },
      intro: {
        vi: 'Trong 90 ngày đầu, nhân sự mới thường đi qua 3 chặng: Quan sát (shadow), Làm cùng (pair), và Tự chủ (solo ownership). Mentor giỏi biết khi nào nên đẩy họ lên chặng tiếp theo.',
        en: 'New hires move from shadowing to pairing to solo ownership. A mentor spots when they are ready for the next step.',
      },
      vocab: [
        {
          en: 'ramp up',
          ipa: '/ræmp ʌp/',
          vi: 'bắt nhịp, tăng tốc làm quen công việc mới',
          example: 'You have ramped up remarkably fast over your first month.',
          exampleVi: 'Bạn đã bắt nhịp công việc nhanh đáng kinh ngạc trong tháng đầu tiên.',
        },
        {
          en: 'shadow',
          ipa: '/ˈʃæd.oʊ/',
          vi: 'đi cùng quan sát người có kinh nghiệm làm việc để học',
          example: 'Spend this week shadowing two senior client calls.',
          exampleVi: 'Tuần này hãy dành thời gian dự thính và quan sát hai cuộc gọi khách hàng của anh chị senior.',
        },
      ],
      patterns: [
        {
          en: 'Now that you have shadowed [X], how ready do you feel to co-lead [Y] next week?',
          vi: 'Giờ bạn đã quan sát [X] rồi, bạn thấy sẵn sàng đến mức nào để đồng dẫn dắt [Y] vào tuần tới?',
        },
      ],
      pronunciation: [
        {
          sound: 'ramp up /ræmp ʌp/',
          ipa: '/ræmp ʌp/',
          tip: {
            vi: 'Nối /p/ sang "up": ram-PUP.',
            en: 'Link /p/ into "up": ram-PUP.',
          },
          example: 'ramp up · shadow · ownership',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena (Mentor)',
          text: 'You have ramped up really well this month. Now that you have shadowed three client demos, how ready do you feel to lead the intro section next week?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Tuan (Junior)',
          text: 'I feel about eighty percent ready—I would just like to rehearse the pricing transition once with you.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena (Mentor)',
          text: 'Love that self-awareness. Let us do a ten-minute dry run on Tuesday, and I will stay on the call as backup.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Tuan (Junior)',
          text: 'Knowing you are there as backup takes a lot of pressure off.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Now that you have shadowed three client demos, how ready do you feel to co-lead the intro next week?',
      voicePromptVi:
        'Giờ bạn đã quan sát ba buổi demo khách hàng rồi, bạn thấy sẵn sàng đến mức nào để đồng dẫn phần mở đầu vào tuần tới?',
      nextDayTeaser: {
        vi: 'Ngày 5: Kỹ thuật phản hồi SBI (Situation – Behavior – Impact) khi kèm cặp!',
        en: 'Day 5: Giving clear SBI (Situation–Behavior–Impact) feedback!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w209d4-q1',
            question: {
              vi: 'Tuấn đã làm gì trong tháng đầu tiên?',
              en: 'What has Tuan already done in his first month?',
            },
            options: [
              'Led ten solo demos',
              'Shadowed three client demos',
              'Built a new pricing tier',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tuấn đã quan sát (shadowed) ba buổi demo khách hàng.',
              en: 'He shadowed three client demos.',
            },
          },
          {
            id: 'w209d4-q2',
            question: {
              vi: 'Tuấn muốn luyện tập thêm phần nào trước buổi demo tuần tới?',
              en: 'Which part does Tuan want to rehearse?',
            },
            options: ['The pricing transition', 'The goodbye slide', 'The audio setup'],
            correctIndex: 0,
            explanation: {
              vi: 'Tuấn muốn tập dượt phần chuyển ý sang bảng giá.',
              en: 'The pricing transition.',
            },
          },
          {
            id: 'w209d4-q3',
            question: {
              vi: 'Elena hỗ trợ Tuấn bằng cách nào?',
              en: 'How will Elena support Tuan?',
            },
            options: [
              'Doing a dry run on Tuesday and staying on the call as backup',
              'Taking over the whole demo',
              'Canceling the client call',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Elena hẹn tập dượt 10 phút vào thứ Ba và ngồi dự phòng trên cuộc gọi.',
              en: 'A ten-minute dry run on Tuesday plus staying on the call as backup.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w209-sbi-feedback-model',
      title: {
        vi: 'Mô hình góp ý SBI: Bối cảnh – Hành vi – Tác động',
        en: 'Delivering Clear SBI Coaching Feedback',
      },
      subtitle: {
        vi: 'Situation, Behavior, Impact, objective, observation',
        en: 'Give feedback based on observable facts instead of personality judgments',
      },
      goal: {
        vi: 'Áp dụng mô hình SBI để góp ý khách quan, không phán xét tính cách nhưng vẫn chỉ rõ tác động.',
        en: 'Use Situation–Behavior–Impact to deliver objective, kind, and actionable coaching.',
      },
      intro: {
        vi: 'Thay vì nói "Bạn hay cắt lời người khác" (dễ gây phòng thủ), mô hình SBI giúp bạn nói: "Trong buổi họp sáng nay (S), khi bạn ngắt lời đội thiết kế (B), họ đã ngần ngại chia sẻ tiếp (I)."',
        en: 'SBI replaces vague labels like "you interrupt too much" with observable facts and clear impact.',
      },
      vocab: [
        {
          en: 'observable',
          ipa: '/əbˈzɜːr.və.bəl/',
          vi: 'có thể quan sát cụ thể được (không suy đoán)',
          example: 'Keep your coaching focused on observable behaviors.',
          exampleVi: 'Hãy giữ lời góp ý tập trung vào những hành vi quan sát được.',
        },
      ],
      patterns: [
        {
          en: 'During [Situation], when you [Behavior], the impact was [Impact]. Next time, try [Alternative].',
          vi: 'Trong [Bối cảnh], khi bạn [Hành vi], tác động là [Tác động]. Lần tới, hãy thử [Phương án thay thế].',
        },
      ],
      pronunciation: [
        {
          sound: 'observable /əbˈzɜːr.və.bəl/',
          ipa: '/əbˈzɜːr.və.bəl/',
          tip: {
            vi: 'Nhấn âm hai ZER (/ˈzɜːr/): uhb-ZER-vuh-buhl.',
            en: 'Stress ZER: uhb-ZER-vuh-buhl.',
          },
          example: 'observable · situation · impact',
        },
      ],
      audioLines: [
        'During this morning’s stand-up, when you jumped in before the designer finished, she stopped sharing her concern.',
        'The impact was that we almost missed a key usability risk.',
        'Next time, try jotting down your question and waiting two seconds after someone pauses.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu SBI và tập nói một lời góp ý SBI cho tình huống quen thuộc.',
          en: 'Shadow the 3 SBI lines and practice one SBI coaching note.',
        },
      ],
      voicePromptEn:
        'During yesterday’s client call, when you paused to confirm their goal first, they opened up about their real budget constraint.',
      voicePromptVi:
        'Trong cuộc gọi khách hàng hôm qua, khi bạn dừng lại xác nhận mục tiêu của họ trước, họ đã cởi mở chia sẻ giới hạn ngân sách thật.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill kèm cặp đồng nghiệp mới!',
        en: 'Day 6: Speed Drill on mentoring & coaching!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w209-mentoring-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Gợi mở, Khen đúng chỗ & Góp ý SBI',
        en: 'Speed Drill: Mentoring & Coaching',
      },
      subtitle: {
        vi: '5 tình huống kèm cặp đồng nghiệp mới phản xạ trong 6 giây',
        en: '5 timed coaching prompts for everyday mentoring moments',
      },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi gợi mở, phản hồi sai sót không đổ lỗi và góp ý SBI.',
        en: 'Respond swiftly with guiding questions, blame-free mistake handling, and SBI feedback.',
      },
      intro: {
        vi: 'Luyện 5 tình huống mentor thực tế để bạn luôn bình tĩnh, ấm áp và sắc bén khi dìu dắt người mới.',
        en: 'Practice 5 mentoring prompts to stay calm, supportive, and sharp when guiding juniors.',
      },
      vocab: [
        {
          en: 'dry run',
          ipa: '/ˈdraɪ rʌn/',
          vi: 'buổi chạy thử, tập dượt trước khi làm thật',
          example: 'Let us do a quick dry run before your first presentation.',
          exampleVi: 'Hãy tập dượt nhanh một lần trước buổi thuyết trình đầu tiên của bạn nhé.',
        },
      ],
      patterns: [
        {
          en: 'Let us do a quick dry run together so you feel confident.',
          vi: 'Hãy cùng tập dượt nhanh một lần để bạn thấy tự tin nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'dry run /ˈdraɪ rʌn/',
          ipa: '/ˈdraɪ rʌn/',
          tip: {
            vi: 'Đọc rõ phụ âm /dr/ ở "dry": DRAI run.',
            en: 'Clear /dr/ blend in "dry": DRAI run.',
          },
          example: 'dry run · safeguard · solid foundation',
        },
      ],
      audioLines: [
        'Walk me through what you have tried so far.',
        'Let us do a ten-minute dry run so you feel ready.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill kèm cặp.',
          en: 'Complete all 5 mentoring Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'Let us do a quick dry run before the client call so you can test the transition smoothly.',
      voicePromptVi:
        'Hãy cùng tập dượt nhanh một lần trước cuộc gọi khách hàng để bạn thử phần chuyển ý cho mượt nhé.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai kèm cặp nhân sự mới Tuan!',
        en: 'Day 7: Full mentoring & coaching role-play with Tuan!',
      },
      speedDrill: [
        {
          id: 'w209-sd1',
          questionEn: 'A junior asks you to fix a bug immediately. Ask a guiding question first.',
          questionVi: 'Nhân sự mới nhờ bạn sửa lỗi ngay. Hãy đặt câu hỏi gợi mở trước.',
          responseSeconds: 5,
          modelAnswerEn: 'Walk me through what you have tried so far—what do you think might be causing the error?',
          hintVi: 'Dùng "Walk me through...".',
        },
        {
          id: 'w209-sd2',
          questionEn: 'Encourage a nervous junior about their first draft before suggesting one edit.',
          questionVi: 'Động viên nhân sự mới đang lo về bản nháp đầu tiên trước khi góp ý.',
          responseSeconds: 6,
          modelAnswerEn: 'You have a solid foundation here; to take it further, let us tighten the opening summary first.',
          hintVi: 'Dùng "solid foundation".',
        },
        {
          id: 'w209-sd3',
          questionEn: 'A junior admits sending an email to the wrong list. Respond calmly with a safeguard.',
          questionVi: 'Người mới nhận đã gửi nhầm email. Phản hồi bình tĩnh và đề xuất chốt chặn.',
          responseSeconds: 6,
          modelAnswerEn: 'Thanks for telling me right away. It is part of the learning curve—let us add a peer-review safeguard.',
          hintVi: 'Dùng "learning curve" và "safeguard".',
        },
        {
          id: 'w209-sd4',
          questionEn: 'Invite a junior who shadowed you to co-lead part of the next meeting.',
          questionVi: 'Mời người mới từng quan sát bạn cùng dẫn dắt một phần cuộc họp tới.',
          responseSeconds: 5,
          modelAnswerEn: 'Now that you have shadowed three calls, how ready do you feel to lead the intro next week?',
          hintVi: 'Dùng "shadowed" và "how ready do you feel...".',
        },
        {
          id: 'w209-sd5',
          questionEn: 'Give positive SBI feedback on a junior’s great habit.',
          questionVi: 'Khen ngợi thói quen tốt của người mới theo mô hình SBI.',
          responseSeconds: 6,
          modelAnswerEn: 'During today’s stand-up, when you summarized the blocker in one sentence, it saved everyone ten minutes.',
          hintVi: 'Dùng "During [S], when you [B], it [I]".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w209-mentoring-roleplay',
      title: {
        vi: 'Nhập vai: Kèm cặp đồng nghiệp mới Tuan',
        en: 'Role-Play: Mentoring & Coaching Tuan',
      },
      subtitle: {
        vi: '8 lượt từ xử lý sự cố, gợi mở giải pháp đến tập dượt buổi demo',
        en: '8-turn coaching conversation building confidence and safeguards',
      },
      goal: {
        vi: 'Thực hành kèm cặp Tuan vượt qua lỗi nhỏ, tự tìm hướng xử lý và chuẩn bị cho buổi trình bày đầu tiên.',
        en: 'Coach Tuan through a small mistake, guide his troubleshooting, and prepare his first client intro.',
      },
      intro: {
        vi: 'Tuan vừa vào nhóm được 3 tuần và đang khá căng thẳng vì lỡ gửi nhầm bản nháp. Hãy tạo sự an toàn tâm lý và dìu dắt cậu ấy trưởng thành hơn.',
        en: 'Tuan is three weeks in and stressed about sending a rough draft early. Create psychological safety and guide him forward.',
      },
      vocab: [
        {
          en: 'step up',
          ipa: '/step ʌp/',
          vi: 'mạnh dạn bước lên nhận trách nhiệm lớn hơn',
          example: 'She really stepped up when our team lead was away.',
          exampleVi: 'Cô ấy thực sự đã mạnh dạn đứng ra gánh vác khi trưởng nhóm vắng mặt.',
        },
      ],
      patterns: [
        {
          en: 'You are ready to step up—let us rehearse once so you feel solid.',
          vi: 'Bạn đã sẵn sàng tiến lên rồi—hãy tập dượt một lần cho thật vững nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'rehearse /rɪˈhɜːrs/',
          ipa: '/rɪˈhɜːrs/',
          tip: {
            vi: 'Nhấn âm hai HERSE: rih-HERS.',
            en: 'Stress HERSE: rih-HERS.',
          },
          example: 'rehearse · step up · safeguard',
        },
      ],
      audioLines: [
        'Thanks for owning up to it right away—that is part of the learning curve.',
        'Let us do a quick dry run on Tuesday so you feel confident leading the intro.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai mentor cùng Tuan.',
          en: 'Complete the 8-turn mentoring role-play with Tuan.',
        },
      ],
      voicePromptEn:
        'Thanks for flagging that right away. Walk me through what happened, and let us set up a simple safeguard together.',
      voicePromptVi:
        'Cảm ơn bạn đã báo ngay lập tức. Kể mình nghe chuyện gì đã xảy ra, rồi mình cùng đặt một chốt chặn đơn giản nhé.',
      nextDayTeaser: {
        vi: 'Tuần 210: Chuyển hướng sự nghiệp & Học kỹ năng mới!',
        en: 'Week 210: Navigating Career Transitions & Upskilling!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn là Mentor trò chuyện 1-1 với nhân sự mới Tuan sau khi cậu ấy gửi nhầm bản nháp báo cáo và sắp dẫn phần mở đầu cuộc họp khách hàng.',
          en: 'You are a Mentor having a 1-on-1 with junior teammate Tuan after a minor draft error and ahead of his first client intro.',
        },
        partnerName: 'Tuan',
        learnerRole: 'Người hướng dẫn (Senior Mentor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey, I feel awful—I accidentally shared the unpolished Q3 draft with the marketing channel instead of our internal folder.',
            vi: 'Chào anh/chị, em thấy tệ quá—em lỡ gửi bản nháp Q3 chưa chỉnh sửa sang kênh marketing thay vì thư mục nội bộ.',
          },
          {
            speaker: 'learner',
            en: 'Thanks for telling me right away, Tuan. Everyone hits a bump on the learning curve—first, let us remove the link, then look at a safeguard.',
            vi: 'Cảm ơn em đã báo ngay nhé Tuấn. Ai cũng có lúc vấp trong giai đoạn học việc—trước hết mình gỡ link đó, rồi tính một chốt chặn an toàn.',
            hint: {
              vi: 'Tạo an toàn tâm lý, dùng "learning curve" và "safeguard".',
              en: 'Build psychological safety with "learning curve" and "safeguard".',
            },
          },
          {
            speaker: 'partner',
            en: 'I already deleted the message and posted a quick note. Should we add a "DRAFT" tag to file names?',
            vi: 'Em đã xóa tin nhắn và nhắn đính chính nhanh rồi ạ. Mình có nên thêm chữ "DRAFT" vào tên file không?',
          },
          {
            speaker: 'learner',
            en: 'That is a great safeguard. Also, I reviewed your actual slides—you have a solid foundation here, especially the customer metrics.',
            vi: 'Đó là một chốt chặn rất hay. À, anh/chị xem nội dung slide của em rồi—em có nền tảng rất tốt đấy, nhất là phần số liệu khách hàng.',
            hint: {
              vi: 'Khen điểm mạnh thực chất bằng "solid foundation".',
              en: 'Praise genuine strengths using "solid foundation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Really? I was worried the executive summary was still too wordy.',
            vi: 'Thật ạ? Em vẫn lo phần tóm tắt mở đầu hơi dài dòng.',
          },
          {
            speaker: 'learner',
            en: 'Good eye—rather than nitpicking formatting, tightening that summary to three bullets is our top priority. What do you think should stay?',
            vi: 'Em nhìn ra rất chuẩn—thay vì soi tiểu tiết định dạng, cô đọng phần tóm tắt thành 3 gạch đầu dòng là ưu tiên số 1. Em nghĩ nên giữ ý nào?',
            hint: {
              vi: 'Tránh nitpick + đặt câu hỏi gợi mở cho Tuan tự chọn.',
              en: 'Avoid nitpicking and ask a guiding question.',
            },
          },
          {
            speaker: 'partner',
            en: 'I will keep the retention rate, the top blocker, and our Q4 action plan. By the way, am I still okay to co-lead Friday’s client intro?',
            vi: 'Em sẽ giữ tỷ lệ giữ chân, vướng mắc chính và kế hoạch Q4. Nhân tiện, thứ Sáu em vẫn đồng dẫn phần mở đầu với khách hàng chứ ạ?',
          },
          {
            speaker: 'learner',
            en: 'Absolutely—you have ramped up fast. Let us do a ten-minute dry run on Thursday so you feel completely ready.',
            vi: 'Chắc chắn rồi—em bắt nhịp rất nhanh. Thứ Năm mình tập dượt nhanh 10 phút để em thấy hoàn toàn tự tin nhé.',
            hint: {
              vi: 'Khẳng định sự tiến bộ ("ramped up") và hẹn "dry run".',
              en: 'Affirm his ramp-up and schedule a dry run.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w209-c1',
          label: { vi: 'Tạo an toàn tâm lý & xử lý lỗi không đổ lỗi', en: 'Psychological safety & blame-free coaching' },
          description: {
            vi: 'Giữ bình tĩnh, bình thường hóa giai đoạn học việc và cùng đặt chốt chặn.',
            en: 'Normalized the learning curve and co-created a safeguard.',
          },
          maxPoints: 5,
        },
        {
          id: 'w209-c2',
          label: { vi: 'Đặt câu hỏi gợi mở & ưu tiên góp ý trọng tâm', en: 'Guiding questions & focused feedback' },
          description: {
            vi: 'Khen nền tảng tốt, không soi tiểu tiết và để người mới tự đề xuất chỉnh sửa.',
            en: 'Praised strengths, avoided nitpicking, and prompted self-reflection.',
          },
          maxPoints: 5,
        },
        {
          id: 'w209-c3',
          label: { vi: 'Từ vựng & cấu trúc mentor chuẩn B2', en: 'B2 mentoring vocabulary & phrasing' },
          description: {
            vi: 'Dùng tự nhiên "learning curve", "safeguard", "solid foundation", "ramp up", "dry run".',
            en: 'Used key coaching expressions naturally and accurately.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_210 = buildWeekLessons({
  weekNumber: 210,
  level: 'Level B1→B2',
  weekTitleVi: 'Chuyển hướng sự nghiệp & Học kỹ năng mới',
  weekTitleEn: 'Navigating Career Transitions',
  days: [
    {
      dayNumber: 1,
      slug: 'w210-transferable-skills',
      title: {
        vi: 'Kể câu chuyện chuyển ngành bằng Kỹ năng chuyển đổi (Transferable Skills)',
        en: 'Framing Transferable Skills in a Career Pivot',
      },
      subtitle: {
        vi: 'career pivot, transferable skills, upskill, bridge the gap, steep curve',
        en: 'Connect past experience convincingly to a new role',
      },
      goal: {
        vi: 'Diễn đạt lý do chuyển hướng sự nghiệp một cách logic, biến kinh nghiệm cũ thành lợi thế cho vị trí mới.',
        en: 'Explain a career transition logically by mapping past experience to new role requirements.',
      },
      intro: {
        vi: 'Khi chuyển sang lĩnh vực mới (career pivot), nhà tuyển dụng không sợ bạn thiếu kinh nghiệm—họ chỉ cần thấy câu chuyện của bạn có tính liên kết. Chìa khóa ở trình độ B2 là "transferable skills".',
        en: 'Employers welcome career changers who can clearly connect the dots between what they have done and where they are going.',
      },
      vocab: [
        {
          en: 'career pivot',
          ipa: '/kəˈrɪr ˈpɪv.ət/',
          vi: 'bước chuyển hướng nghề nghiệp có chủ đích',
          example: 'My move from teaching to UX research was a deliberate career pivot.',
          exampleVi: 'Việc tôi chuyển từ giảng dạy sang nghiên cứu trải nghiệm người dùng là một bước chuyển hướng có chủ đích.',
        },
        {
          en: 'transferable skills',
          ipa: '/trænsˈfɜːr.ə.bəl skɪlz/',
          vi: 'kỹ năng có thể chuyển đổi áp dụng sang ngành mới',
          example: 'Stakeholder interviewing and synthesis are strong transferable skills.',
          exampleVi: 'Phỏng vấn các bên liên quan và tổng hợp thông tin là những kỹ năng chuyển đổi rất mạnh.',
        },
        {
          en: 'upskill',
          ipa: '/ˈʌp.skɪl/',
          vi: 'nâng cấp kỹ năng mới đáp ứng yêu cầu thị trường',
          example: 'I spent six months upskilling in SQL and product analytics.',
          exampleVi: 'Tôi đã dành sáu tháng nâng cấp kỹ năng về SQL và phân tích sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'While my background is in [old field], I am making a deliberate pivot into [new field], bringing transferable skills in [skill 1] and [skill 2].',
          vi: 'Dù nền tảng của tôi ở [ngành cũ], tôi đang chủ động chuyển hướng sang [ngành mới], mang theo kỹ năng chuyển đổi về [kỹ năng 1] và [kỹ năng 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'transferable /trænsˈfɜːr.ə.bəl/',
          ipa: '/trænsˈfɜːr.ə.bəl/',
          tip: {
            vi: 'Nhấn âm hai FER (/ˈfɜːr/): trans-FER-uh-buhl.',
            en: 'Stress FER: trans-FER-uh-buhl.',
          },
          example: 'transferable · pivot · upskill',
        },
      ],
      audioLines: [
        'While my background is in customer operations, I am making a deliberate pivot into product management.',
        'I bring transferable skills in translating user pain points into clear priorities.',
        'To bridge the technical gap, I have been upskilling through hands-on analytics projects.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập nói một đoạn ngắn giải thích lý do chuyển hướng của bạn.',
          en: 'Listen and practice a short career-pivot statement.',
        },
      ],
      voicePromptEn:
        'While my background is in marketing, I am making a deliberate pivot into data analytics, bringing transferable skills in storytelling and testing.',
      voicePromptVi:
        'Dù nền tảng của tôi ở mảng marketing, tôi đang chủ động chuyển sang phân tích dữ liệu, mang theo kỹ năng kể chuyện và thử nghiệm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Hẹn cà phê thông tin (Informational Interview) với người trong ngành mới!',
        en: 'Day 2: Having an informational chat with someone in your target field!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w210-informational-interview',
      title: {
        vi: 'Trò chuyện tìm hiểu ngành mới (Informational Interview)',
        en: 'Conducting an Informational Interview',
      },
      subtitle: {
        vi: 'pick your brain, day-to-day reality, entry point, portfolio',
        en: 'Ask insightful questions when exploring a new career path',
      },
      goal: {
        vi: 'Nghe hiểu cách đặt câu hỏi thông minh khi xin lời khuyên từ người đi trước mà không xin việc trực tiếp.',
        en: 'Ask thoughtful questions in an informational chat to learn industry realities and build rapport.',
      },
      intro: {
        vi: 'Trước khi nhảy việc, người khôn ngoan thường hẹn 20 phút trò chuyện (informational interview) với người đang làm vị trí đó. Bí quyết là hỏi về thực tế công việc và lỗ hổng kỹ năng cần bù.',
        en: 'Informational interviews uncover what a role is really like—and what skills matter most—before you apply.',
      },
      vocab: [
        {
          en: 'day-to-day reality',
          ipa: '/ˌdeɪ.təˈdeɪ riˈæl.ə.t̬i/',
          vi: 'thực tế công việc hằng ngày (khác với mô tả trên giấy)',
          example: 'I wanted to understand the day-to-day reality of a solutions architect.',
          exampleVi: 'Tôi muốn hiểu thực tế công việc hằng ngày của một kiến trúc sư giải pháp.',
        },
        {
          en: 'bridge the gap',
          ipa: '/brɪdʒ ðə ɡæp/',
          vi: 'thu hẹp khoảng cách (về kỹ năng hoặc kinh nghiệm)',
          example: 'Building two real case studies helped me bridge the gap.',
          exampleVi: 'Xây dựng hai nghiên cứu tình huống thực tế giúp tôi thu hẹp khoảng cách kinh nghiệm.',
        },
      ],
      patterns: [
        {
          en: 'What surprised you most about the day-to-day reality of [role] compared to what you expected?',
          vi: 'Điều gì khiến bạn bất ngờ nhất về thực tế hằng ngày của [vị trí] so với kỳ vọng ban đầu?',
        },
      ],
      pronunciation: [
        {
          sound: 'reality /riˈæl.ə.t̬i/',
          ipa: '/riˈæl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm hai AL: ree-AL-uh-tee (4 âm tiết rõ ràng).',
            en: 'Stress AL: ree-AL-uh-tee (4 clear syllables).',
          },
          example: 'reality · portfolio · bridge the gap',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Nga',
          text: 'Thanks so much for sparing twenty minutes, Jordan. I am exploring a transition into product operations.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Jordan',
          text: 'Happy to help! What drew you to product ops from finance?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nga',
          text: 'I love building clean workflows across teams. What surprised you most about the day-to-day reality of the role?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Jordan',
          text: 'Honestly, it is eighty percent stakeholder alignment and only twenty percent tooling—strong communication is huge.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Thanks for sparing twenty minutes. What surprised you most about the day-to-day reality of the role?',
      voicePromptVi:
        'Cảm ơn bạn đã dành 20 phút nhé. Điều gì khiến bạn bất ngờ nhất về thực tế công việc hằng ngày ở vị trí này?',
      nextDayTeaser: {
        vi: 'Ngày 3: Xin chuyển vị trí nội bộ (Internal Mobility) với sếp hiện tại!',
        en: 'Day 3: Discussing internal mobility with your current manager!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w210d2-q1',
            question: {
              vi: 'Nga đang muốn chuyển từ mảng nào sang product operations?',
              en: 'Which field is Nga transitioning from?',
            },
            options: ['Legal', 'Finance', 'Graphic design'],
            correctIndex: 1,
            explanation: {
              vi: 'Jordan hỏi điều gì khiến Nga muốn chuyển từ finance sang product ops.',
              en: 'She is transitioning from finance.',
            },
          },
          {
            id: 'w210d2-q2',
            question: {
              vi: 'Theo Jordan, 80% thực tế công việc là gì?',
              en: 'According to Jordan, what makes up 80% of the role?',
            },
            options: ['Coding scripts', 'Stakeholder alignment', 'Social media'],
            correctIndex: 1,
            explanation: {
              vi: '80% là kết nối và đồng bộ các bên liên quan, chỉ 20% là công cụ.',
              en: 'Eighty percent stakeholder alignment.',
            },
          },
          {
            id: 'w210d2-q3',
            question: {
              vi: 'Kỹ năng nào Jordan nhấn mạnh là cực kỳ quan trọng?',
              en: 'Which skill did Jordan emphasize as huge?',
            },
            options: ['Strong communication', 'Video editing', 'Hardware repair'],
            correctIndex: 0,
            explanation: {
              vi: 'Kỹ năng giao tiếp mạnh mẽ ("strong communication").',
              en: 'Strong communication.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w210-internal-mobility-pitch',
      title: {
        vi: 'Đề xuất chuyển nhóm nội bộ (Internal Mobility) mà không mất lòng sếp',
        en: 'Pitching an Internal Role Move Gracefully',
      },
      subtitle: {
        vi: 'internal mobility, stretch project, smooth handoff, long-term growth',
        en: 'Express interest in another internal team while staying loyal and professional',
      },
      goal: {
        vi: 'Nghe hiểu cách trao đổi cởi mở với quản lý hiện tại về mong muốn thử sức ở một bộ phận khác trong công ty.',
        en: 'Discuss an internal transfer openly with your current manager while committing to a smooth handoff.',
      },
      intro: {
        vi: 'Nhiều người ngại nói với sếp rằng mình muốn sang bộ phận khác vì sợ bị đánh giá là "không trung thành". Ở văn hóa chuyên nghiệp B2, bạn nhấn mạnh mong muốn phát triển lâu dài ngay trong công ty và cam kết bàn giao chu đáo.',
        en: 'Framing an internal move as wanting to grow long-term within the company—plus offering a clean handoff—keeps trust intact.',
      },
      vocab: [
        {
          en: 'internal mobility',
          ipa: '/ɪnˈtɜːr.nəl moʊˈbɪl.ə.t̬i/',
          vi: 'sự luân chuyển, phát triển vị trí ngay trong nội bộ công ty',
          example: 'Our company encourages internal mobility so talent stays longer.',
          exampleVi: 'Công ty chúng tôi khuyến khích luân chuyển nội bộ để nhân tài gắn bó lâu hơn.',
        },
        {
          en: 'smooth handoff',
          ipa: '/smuːð ˈhænd.ɔːf/',
          vi: 'sự bàn giao êm thấm, không đứt gãy',
          example: 'I will document every workflow to ensure a smooth handoff.',
          exampleVi: 'Tôi sẽ tài liệu hóa mọi quy trình để đảm bảo việc bàn giao êm thấm.',
        },
      ],
      patterns: [
        {
          en: 'I really value working with you, and I want to grow long-term at the company—would you support me exploring [new team] once we complete a smooth handoff?',
          vi: 'Em rất trân trọng thời gian làm việc cùng anh/chị và muốn gắn bó lâu dài với công ty—anh/chị có ủng hộ em tìm hiểu [nhóm mới] sau khi bàn giao êm thấm không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'mobility /moʊˈbɪl.ə.t̬i/',
          ipa: '/moʊˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm hai BIL: moh-BIL-uh-tee.',
            en: 'Stress BIL: moh-BIL-uh-tee.',
          },
          example: 'mobility · handoff · long-term',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Peter',
          text: 'I wanted to be transparent early—there is an opening on the product analytics team that aligns closely with my upskilling.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sarah (Manager)',
          text: 'I appreciate you telling me upfront, Peter. We would miss you here, yet I support internal mobility.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Peter',
          text: 'Thank you, Sarah. Regardless of the outcome, I am committed to finishing the Q3 audit and ensuring a smooth handoff.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sarah (Manager)',
          text: 'That professionalism means a lot. Let me know when you apply so I can put in a good word.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và trả lời 3 câu quiz.',
          en: 'Listen to the dialogue and answer the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'I wanted to be transparent early—an internal role opened up that matches my upskilling, and I am committed to a smooth handoff.',
      voicePromptVi:
        'Em muốn chia sẻ thẳng thắn từ sớm—có một vị trí nội bộ đang mở rất hợp với hướng nâng cấp kỹ năng của em, và em cam kết sẽ bàn giao thật chu đáo.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thuyết phục nhà tuyển dụng khi bạn chưa có 100% kinh nghiệm yêu cầu!',
        en: 'Day 4: Addressing a skill gap honestly in an interview!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w210d3-q1',
            question: {
              vi: 'Peter muốn ứng tuyển sang nhóm nào?',
              en: 'Which internal team is Peter interested in?',
            },
            options: ['Product analytics', 'Legal compliance', 'Facilities'],
            correctIndex: 0,
            explanation: {
              vi: 'Nhóm product analytics phù hợp với quá trình tự học nâng cấp kỹ năng của Peter.',
              en: 'The product analytics team.',
            },
          },
          {
            id: 'w210d3-q2',
            question: {
              vi: 'Peter cam kết điều gì trước khi chuyển đi?',
              en: 'What did Peter commit to doing?',
            },
            options: [
              'Leaving immediately',
              'Finishing the Q3 audit and ensuring a smooth handoff',
              'Hiring his own replacement alone',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Peter cam kết hoàn tất kiểm toán Q3 và bàn giao êm thấm.',
              en: 'Finishing the Q3 audit and ensuring a smooth handoff.',
            },
          },
          {
            id: 'w210d3-q3',
            question: {
              vi: 'Sarah phản ứng thế nào?',
              en: 'How did Sarah react?',
            },
            options: [
              'She blocked his application',
              'She supported internal mobility and offered to put in a good word',
              'She asked him to resign',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sarah ủng hộ luân chuyển nội bộ và sẵn sàng giới thiệu tốt cho Peter.',
              en: 'She supported internal mobility and offered to put in a good word.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w210-addressing-skill-gaps',
      title: {
        vi: 'Trả lời khéo léo khi bị hỏi về kỹ năng mình chưa từng làm chính thức',
        en: 'Addressing a Skill Gap Honestly & Confidently',
      },
      subtitle: {
        vi: 'ramp-up speed, self-taught, adjacent experience, steep learning curve',
        en: 'Turn a missing bullet point into proof of fast learning',
      },
      goal: {
        vi: 'Nghe hiểu cách thừa nhận trung thực một kỹ năng còn thiếu và chứng minh tốc độ học nhanh bằng dự án thực tế.',
        en: 'Acknowledge a missing skill honestly and back up your ramp-up speed with concrete proof.',
      },
      intro: {
        vi: 'Đừng bao giờ nói dối là mình đã thạo công cụ chưa từng dùng. Ở trình độ B2, bạn thừa nhận thẳng ("I have not used X in a full-time role yet") rồi lập tức nối sang kinh nghiệm tương đồng ("adjacent experience") và dự án tự học.',
        en: 'Never fake expertise. Admit the gap cleanly, then pivot to adjacent experience and self-driven projects.',
      },
      vocab: [
        {
          en: 'adjacent experience',
          ipa: '/əˈdʒeɪ.sənt ɪkˈspɪr.i.əns/',
          vi: 'kinh nghiệm liền kề, tương đồng gần gũi',
          example: 'Managing vendor budgets gave me adjacent experience for corporate procurement.',
          exampleVi: 'Quản lý ngân sách nhà cung cấp cho tôi kinh nghiệm liền kề cho mảng thu mua doanh nghiệp.',
        },
        {
          en: 'self-taught',
          ipa: '/ˌselfˈtɑːt/',
          vi: 'tự học, tự mày mò thành thạo',
          example: 'I am largely self-taught in Python through building automation scripts.',
          exampleVi: 'Tôi chủ yếu tự học Python thông qua việc viết các đoạn mã tự động hóa.',
        },
      ],
      patterns: [
        {
          en: 'While I have not used [Tool X] in a full-time role yet, I have adjacent experience with [Tool Y] and built [sample project] to ramp up fast.',
          vi: 'Dù tôi chưa dùng [Công cụ X] ở vị trí chính thức, tôi có kinh nghiệm tương đồng với [Công cụ Y] và đã tự làm [dự án mẫu] để bắt nhịp nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'adjacent /əˈdʒeɪ.sənt/',
          ipa: '/əˈdʒeɪ.sənt/',
          tip: {
            vi: 'Nhấn âm hai JAY (/ˈdʒeɪ/): uh-JAY-suhnt.',
            en: 'Stress JAY: uh-JAY-suhnt.',
          },
          example: 'adjacent · self-taught · ramp up',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'Our team relies heavily on Looker for dashboards, and I do not see it on your resume.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Peter',
          text: 'That is fair—I have not used Looker in a full-time role yet. However, I have three years of adjacent experience building Tableau dashboards.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'Tableau definitely helps. Have you explored Looker at all?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Peter',
          text: 'Yes, I completed two Looker sandbox projects last month, so the learning curve should be very short.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại phỏng vấn và hoàn thành 3 câu quiz.',
          en: 'Listen to the interview exchange and complete the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'While I have not used that tool full-time yet, I have adjacent experience with Tableau and built two practice projects to keep the learning curve short.',
      voicePromptVi:
        'Dù chưa dùng công cụ đó ở vị trí toàn thời gian, tôi có kinh nghiệm tương đồng với Tableau và đã làm hai dự án thực hành để rút ngắn thời gian làm quen.',
      nextDayTeaser: {
        vi: 'Ngày 5: Kế hoạch học kỹ năng mới 90 ngày (Upskilling Roadmap)!',
        en: 'Day 5: Presenting your 90-day upskilling plan!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w210d4-q1',
            question: {
              vi: 'Công cụ nào không có trong CV của Peter?',
              en: 'Which tool is missing from Peter’s resume?',
            },
            options: ['Tableau', 'Looker', 'Excel'],
            correctIndex: 1,
            explanation: {
              vi: 'Looker chưa có trên CV của Peter.',
              en: 'Looker is not on his resume.',
            },
          },
          {
            id: 'w210d4-q2',
            question: {
              vi: 'Peter dùng kinh nghiệm liền kề nào để chứng minh nền tảng?',
              en: 'What adjacent experience did Peter highlight?',
            },
            options: ['Three years building Tableau dashboards', 'Teaching high school math', 'Event photography'],
            correctIndex: 0,
            explanation: {
              vi: 'Ba năm xây dựng bảng điều khiển bằng Tableau.',
              en: 'Three years of building Tableau dashboards.',
            },
          },
          {
            id: 'w210d4-q3',
            question: {
              vi: 'Peter đã làm gì để chuẩn bị trước cho Looker?',
              en: 'How did Peter prepare with Looker?',
            },
            options: [
              'Completed two sandbox projects last month',
              'Asked a friend to do his test',
              'Nothing yet',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Peter đã hoàn thành hai dự án thử nghiệm (sandbox) trên Looker tháng trước.',
              en: 'He completed two Looker sandbox projects last month.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w210-90-day-upskilling-pitch',
      title: {
        vi: 'Trình bày lộ trình tự nâng cấp kỹ năng trong 90 ngày',
        en: 'Articulating Your 90-Day Upskilling Plan',
      },
      subtitle: {
        vi: 'hands-on, certification, apply on the job, momentum',
        en: 'Show discipline and measurable progress in learning a new skill',
      },
      goal: {
        vi: 'Nói trôi chảy về cách bạn học một kỹ năng mới qua 3 bước: Học nền tảng – Làm dự án thật – Áp dụng vào việc.',
        en: 'Explain how you upskill systematically through study, hands-on practice, and workplace application.',
      },
      intro: {
        vi: 'Nói "I am a fast learner" rất sáo rỗng. Thay vào đó, hãy kể lộ trình 90 ngày bạn đã tự học và áp dụng kỹ năng mới ra sao.',
        en: 'Saying "I am a fast learner" is cliché. Show your concrete 90-day learning system instead.',
      },
      vocab: [
        {
          en: 'hands-on',
          ipa: '/ˌhændzˈɑːn/',
          vi: 'thực hành trực tiếp, bắt tay vào làm thật',
          example: 'Hands-on projects stick much better than passive video lectures.',
          exampleVi: 'Các dự án thực hành trực tiếp giúp nhớ lâu hơn hẳn việc chỉ xem video thụ động.',
        },
      ],
      patterns: [
        {
          en: 'Instead of just taking courses, I paired [study] with hands-on [projects] and applied it directly to [work task].',
          vi: 'Thay vì chỉ học khóa học, tôi kết hợp [lý thuyết] với [dự án] thực hành và áp dụng thẳng vào [công việc].',
        },
      ],
      pronunciation: [
        {
          sound: 'hands-on /ˌhændzˈɑːn/',
          ipa: '/ˌhændzˈɑːn/',
          tip: {
            vi: 'Đọc nối /z/ sang "on": hand-ZON.',
            en: 'Link /z/ smoothly into "on": hand-ZON.',
          },
          example: 'hands-on · upskill · momentum',
        },
      ],
      audioLines: [
        'When I decided to upskill in SQL, I set a structured ninety-day plan.',
        'Instead of just watching tutorials, I built three hands-on reports using anonymized sales data.',
        'By month three, I was automating weekly queries that used to take our team two hours.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập kể lộ trình học một kỹ năng mới của chính bạn.',
          en: 'Listen and describe your own system for learning a new skill.',
        },
      ],
      voicePromptEn:
        'Instead of just watching tutorials, I paired my study with three hands-on projects and applied them directly to our weekly reporting.',
      voicePromptVi:
        'Thay vì chỉ xem video hướng dẫn, tôi kết hợp việc học với ba dự án thực hành và áp dụng thẳng vào báo cáo tuần của nhóm.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill chuyển hướng sự nghiệp & xử lý câu hỏi về kỹ năng mới!',
        en: 'Day 6: Speed Drill on career transitions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w210-transition-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chuyển hướng nghề nghiệp & Chứng minh năng lực',
        en: 'Speed Drill: Career Pivots & Upskilling',
      },
      subtitle: {
        vi: '5 tình huống trả lời nhanh về chuyển ngành, xin chuyển nội bộ và lỗ hổng kỹ năng',
        en: '5 timed responses for career transitions and skill gaps',
      },
      goal: {
        vi: 'Phản xạ tự tin trong 5–7 giây trước các câu hỏi hoài nghi về việc chuyển ngành.',
        en: 'Respond confidently in 5–7 seconds to skeptical questions about changing roles.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 câu hỏi thường gặp nhất khi bạn bước sang vai trò hoặc lĩnh vực mới.',
        en: 'Practice the five most common questions people face when stepping into a new field.',
      },
      vocab: [
        {
          en: 'connect the dots',
          ipa: '/kəˈnekt ðə dɑːts/',
          vi: 'xâu chuỗi các mảnh ghép cho thấy sự liên kết logic',
          example: 'My cover letter connects the dots between teaching and product training.',
          exampleVi: 'Thư xin việc của tôi xâu chuỗi sự liên kết giữa giảng dạy và đào tạo sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'To connect the dots, my experience in [A] directly supports [B].',
          vi: 'Để xâu chuỗi lại, kinh nghiệm ở [A] hỗ trợ trực tiếp cho [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'connect /kəˈnekt/',
          ipa: '/kəˈnekt/',
          tip: {
            vi: 'Nhấn âm hai NECT: kuh-NEKT.',
            en: 'Stress NECT: kuh-NEKT.',
          },
          example: 'connect · pivot · adjacent',
        },
      ],
      audioLines: [
        'To connect the dots, my background in support gives me deep empathy for end users.',
        'I bridged the technical gap through hands-on projects.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill chuyển hướng nghề nghiệp.',
          en: 'Complete all 5 career-transition Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'To connect the dots, my three years in customer support give me deep user empathy for product management.',
      voicePromptVi:
        'Để xâu chuỗi lại, ba năm làm hỗ trợ khách hàng cho tôi sự thấu cảm sâu sắc với người dùng để làm quản lý sản phẩm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai trò chuyện chuyển hướng sự nghiệp cùng Jordan!',
        en: 'Day 7: Career transition & interview role-play!',
      },
      speedDrill: [
        {
          id: 'w210-sd1',
          questionEn: 'Explain your career pivot in one crisp sentence using "transferable skills".',
          questionVi: 'Giải thích bước chuyển ngành trong một câu gọn dùng "transferable skills".',
          responseSeconds: 6,
          modelAnswerEn: 'I am pivoting from finance into product ops, bringing transferable skills in process design and stakeholder alignment.',
          hintVi: 'Dùng "pivoting from... into..., bringing transferable skills in...".',
        },
        {
          id: 'w210-sd2',
          questionEn: 'Ask a senior peer what surprised them most about their role’s daily reality.',
          questionVi: 'Hỏi người đi trước điều gì khiến họ bất ngờ nhất về thực tế công việc.',
          responseSeconds: 5,
          modelAnswerEn: 'What surprised you most about the day-to-day reality of this role compared to your expectations?',
          hintVi: 'Dùng "day-to-day reality".',
        },
        {
          id: 'w210-sd3',
          questionEn: 'Tell your manager you are interested in an internal role while promising a clean handoff.',
          questionVi: 'Báo với sếp bạn muốn thử sức vị trí nội bộ khác và cam kết bàn giao tốt.',
          responseSeconds: 6,
          modelAnswerEn: 'I want to grow long-term here and am exploring an internal analytics role, yet I am committed to a smooth handoff first.',
          hintVi: 'Dùng "internal" và "smooth handoff".',
        },
        {
          id: 'w210-sd4',
          questionEn: 'Address a missing tool on your resume honestly with adjacent experience.',
          questionVi: 'Trả lời trung thực về một công cụ bạn chưa làm chính thức bằng kinh nghiệm liền kề.',
          responseSeconds: 6,
          modelAnswerEn: 'While I have not used Looker full-time yet, I have adjacent experience in Tableau and built two practice projects.',
          hintVi: 'Dùng "While I have not..." và "adjacent experience".',
        },
        {
          id: 'w210-sd5',
          questionEn: 'Prove you learn fast without saying "I am a fast learner."',
          questionVi: 'Chứng minh bạn học nhanh mà không dùng câu sáo rỗng "I am a fast learner".',
          responseSeconds: 6,
          modelAnswerEn: 'I paired online study with three hands-on reports and automated our team’s weekly query within ninety days.',
          hintVi: 'Nêu dự án thực hành ("hands-on") và kết quả cụ thể.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w210-career-pivot-roleplay',
      title: {
        vi: 'Nhập vai: Phỏng vấn chuyển hướng nội bộ cùng Jordan',
        en: 'Role-Play: Career Pivot Interview with Jordan',
      },
      subtitle: {
        vi: '8 lượt bảo vệ lý do chuyển ngành, chứng minh kỹ năng tự học & cam kết bàn giao',
        en: '8-turn transition interview connecting past impact to a new role',
      },
      goal: {
        vi: 'Thuyết phục quản lý tuyển dụng nội bộ Jordan rằng nền tảng cũ + quá trình tự nâng cấp kỹ năng giúp bạn phù hợp với vai trò mới.',
        en: 'Convince hiring manager Jordan that your transferable skills and hands-on upskilling make you ready for the pivot.',
      },
      intro: {
        vi: 'Bạn đang phỏng vấn chuyển từ bộ phận Vận hành/Tài chính sang nhóm Phân tích Sản phẩm. Hãy tự tin xâu chuỗi câu chuyện của mình!',
        en: 'You are interviewing to move into Product Analytics. Connect the dots clearly and own your learning curve.',
      },
      vocab: [
        {
          en: 'hit the ground running',
          ipa: '/hɪt ðə ɡraʊnd ˈrʌn.ɪŋ/',
          vi: 'bắt tay vào việc và tạo hiệu quả ngay lập tức',
          example: 'With my domain knowledge, I can hit the ground running.',
          exampleVi: 'Với kiến thức sẵn có về lĩnh vực, tôi có thể bắt nhịp và làm việc hiệu quả ngay.',
        },
      ],
      patterns: [
        {
          en: 'Because I already know our customers, I can hit the ground running while continuing to upskill.',
          vi: 'Vì tôi đã hiểu rõ khách hàng của công ty, tôi có thể bắt nhịp ngay trong khi tiếp tục nâng cấp kỹ năng.',
        },
      ],
      pronunciation: [
        {
          sound: 'running /ˈrʌn.ɪŋ/',
          ipa: '/ˈrʌn.ɪŋ/',
          tip: {
            vi: 'Đọc gọn cụm "hit the ground running" với nhịp nhấn ở HIT – GROUND – RUN.',
            en: 'Stress the content words: HIT the GROUND RUN-ning.',
          },
          example: 'hit the ground running · connect the dots',
        },
      ],
      audioLines: [
        'Because I already know our product and stakeholders, I can hit the ground running.',
        'I have paired my transferable skills with hands-on projects to bridge the technical gap.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai phỏng vấn chuyển hướng cùng Jordan.',
          en: 'Complete the 8-turn career pivot role-play with Jordan.',
        },
      ],
      voicePromptEn:
        'Because I already understand our stakeholders, I can hit the ground running while bridging the technical gap through hands-on projects.',
      voicePromptVi:
        'Vì tôi đã hiểu rõ các bên liên quan trong công ty, tôi có thể bắt nhịp ngay trong khi thu hẹp khoảng cách kỹ thuật qua các dự án thực hành.',
      nextDayTeaser: {
        vi: 'Tuần 211: Phỏng vấn hành vi nâng cao chuẩn B2 (Behavioral Interviews)!',
        en: 'Week 211: Behavioral Interviews at B2 Level!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phỏng vấn chuyển vị trí nội bộ sang nhóm Product Analytics với Hiring Manager Jordan.',
          en: 'Internal transition interview for a Product Analytics role with hiring manager Jordan.',
        },
        partnerName: 'Jordan',
        learnerRole: 'Ứng viên chuyển hướng nội bộ (Internal Pivot Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome! I know you are coming from operations—what sparked this career pivot into product analytics?',
            vi: 'Chào mừng bạn! Tôi biết bạn đang làm ở mảng vận hành—điều gì thúc đẩy bước chuyển hướng sang phân tích sản phẩm này?',
          },
          {
            speaker: 'learner',
            en: 'While my background is in operations, I am making a deliberate pivot because I love turning messy user data into clear team priorities.',
            vi: 'Dù nền tảng của tôi ở mảng vận hành, tôi chủ động chuyển hướng vì rất thích biến dữ liệu người dùng phức tạp thành ưu tiên rõ ràng cho nhóm.',
            hint: {
              vi: 'Dùng "While my background is in..., I am making a deliberate pivot...".',
              en: 'Use "While my background is in..." and "deliberate pivot".',
            },
          },
          {
            speaker: 'partner',
            en: 'That makes sense. Still, what transferable skills from operations do you think will help you most here?',
            vi: 'Hợp lý đấy. Vậy những kỹ năng chuyển đổi nào từ mảng vận hành sẽ giúp bạn nhiều nhất ở đây?',
          },
          {
            speaker: 'learner',
            en: 'To connect the dots, stakeholder alignment and root-cause analysis are my strongest transferable skills—both are huge in analytics.',
            vi: 'Để xâu chuỗi lại thì đồng bộ các bên liên quan và phân tích nguyên nhân gốc rễ là hai kỹ năng chuyển đổi mạnh nhất của tôi—cả hai đều rất quan trọng trong phân tích.',
            hint: {
              vi: 'Nêu 2 kỹ năng chuyển đổi bằng "connect the dots" và "transferable skills".',
              en: 'Highlight two transferable skills clearly.',
            },
          },
          {
            speaker: 'partner',
            en: 'True. However, we use Looker daily, and I noticed it is not on your current job profile.',
            vi: 'Đúng vậy. Tuy nhiên bên tôi dùng Looker hằng ngày, và tôi thấy nó chưa có trong hồ sơ công việc hiện tại của bạn.',
          },
          {
            speaker: 'learner',
            en: 'That is fair—I have not used Looker full-time yet, though I have adjacent experience in Tableau and completed two Looker sandbox projects to bridge the gap.',
            vi: 'Đúng là tôi chưa dùng Looker toàn thời gian, nhưng tôi có kinh nghiệm tương đồng với Tableau và đã hoàn thành hai dự án thử nghiệm trên Looker để thu hẹp khoảng cách.',
            hint: {
              vi: 'Thừa nhận thẳng + "adjacent experience" + "bridge the gap".',
              en: 'Admit the gap + cite adjacent experience + sandbox projects.',
            },
          },
          {
            speaker: 'partner',
            en: 'Nice initiative! If we move forward, how soon could you transition without hurting your current team?',
            vi: 'Rất chủ động đấy! Nếu đi tiếp, bạn có thể chuyển sang sớm nhất khi nào mà không ảnh hưởng nhóm cũ?',
          },
          {
            speaker: 'learner',
            en: 'My manager already supports internal mobility, and I am committed to a two-week smooth handoff so I can hit the ground running with your team.',
            vi: 'Quản lý của tôi đã ủng hộ luân chuyển nội bộ, và tôi cam kết bàn giao êm thấm trong hai tuần để có thể bắt nhịp ngay với nhóm bạn.',
            hint: {
              vi: 'Chốt bằng "internal mobility", "smooth handoff" và "hit the ground running".',
              en: 'Close with internal mobility, smooth handoff, and hitting the ground running.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w210-c1',
          label: { vi: 'Xâu chuỗi logic giữa ngành cũ & vai trò mới', en: 'Cohesive career pivot narrative' },
          description: {
            vi: 'Nêu rõ động lực chuyển hướng và kỹ năng chuyển đổi phù hợp.',
            en: 'Connected past experience logically to the target role.',
          },
          maxPoints: 5,
        },
        {
          id: 'w210-c2',
          label: { vi: 'Xử lý trung thực lỗ hổng kỹ năng', en: 'Honest & proactive skill-gap response' },
          description: {
            vi: 'Không né tránh thiếu sót mà chứng minh bằng kinh nghiệm liền kề và dự án tự học.',
            en: 'Backed up a missing tool with adjacent skills and hands-on practice.',
          },
          maxPoints: 5,
        },
        {
          id: 'w210-c3',
          label: { vi: 'Ngôn ngữ chuyển hướng chuẩn B2', en: 'B2 transition vocabulary & fluency' },
          description: {
            vi: 'Dùng mượt "career pivot", "transferable skills", "adjacent experience", "smooth handoff".',
            en: 'Used career-transition terminology accurately and smoothly.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_211 = buildWeekLessons({
  weekNumber: 211,
  level: 'Level B1→B2',
  weekTitleVi: 'Phỏng vấn hành vi nâng cao chuẩn B2',
  weekTitleEn: 'Behavioral Interviews at B2 Level',
  days: [
    {
      dayNumber: 1,
      slug: 'w211-star-to-carl-upgrade',
      title: {
        vi: 'Nâng cấp STAR lên STAR-L: Thêm Bài học & Tác động dài hạn',
        en: 'Upgrading STAR to STAR-L (Learning & Scale)',
      },
      subtitle: {
        vi: 'trade-off, root cause, systemic fix, lasting impact, reflection',
        en: 'Elevate behavioral stories from basic tasks to B2 leadership judgment',
      },
      goal: {
        vi: 'Nâng cấp câu chuyện phỏng vấn từ mức kể việc (B1) lên mức phân tích đánh đổi, nguyên nhân gốc và bài học hệ thống (B2).',
        en: 'Upgrade behavioral stories from task lists to B2 judgment, trade-offs, and systemic learnings.',
      },
      intro: {
        vi: 'Ở trình độ B1, bạn đã biết kể STAR (Tình huống – Nhiệm vụ – Hành động – Kết quả). Ở B2, nhà tuyển dụng tìm kiếm chữ L (Learning) và lý do bạn chọn phương án đó giữa các đánh đổi (trade-offs).',
        en: 'At B2, interviewers listen for why you chose one option over another (trade-offs) and what lasting system or habit you changed afterward.',
      },
      vocab: [
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi (được cái này phải cân nhắc mất cái kia)',
          example: 'The main trade-off was sacrificing speed for higher data accuracy.',
          exampleVi: 'Sự đánh đổi chính là chấp nhận chậm hơn một chút để đạt độ chính xác dữ liệu cao hơn.',
        },
        {
          en: 'root cause',
          ipa: '/ruːt kɔːz/',
          vi: 'nguyên nhân gốc rễ',
          example: 'Instead of patching symptoms, we fixed the root cause.',
          exampleVi: 'Thay vì vá tạm phần ngọn, chúng tôi đã xử lý nguyên nhân gốc rễ.',
        },
        {
          en: 'systemic',
          ipa: '/sɪˈstem.ɪk/',
          vi: 'mang tính hệ thống, quy trình chung',
          example: 'We turned the lesson into a systemic checklist for every launch.',
          exampleVi: 'Chúng tôi biến bài học đó thành danh sách kiểm tra mang tính hệ thống cho mọi đợt ra mắt.',
        },
      ],
      patterns: [
        {
          en: 'Rather than [quick fix], I weighed the trade-off and chose [action], which not only [Result] but also [Learning/Systemic change].',
          vi: 'Thay vì [sửa tạm], tôi cân nhắc sự đánh đổi và chọn [hành động], điều này không chỉ [Kết quả] mà còn [Thay đổi hệ thống].',
          note: {
            vi: 'Cấu trúc "not only..., but also..." giúp nêu bật cả kết quả ngắn hạn lẫn giá trị dài hạn.',
            en: '"Not only..., but also..." pairs immediate results with lasting impact.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'systemic /sɪˈstem.ɪk/',
          ipa: '/sɪˈstem.ɪk/',
          tip: {
            vi: 'Nhấn âm hai STEM: sih-STEM-ik.',
            en: 'Stress STEM: sih-STEM-ik.',
          },
          example: 'systemic · trade-off · root cause',
        },
      ],
      audioLines: [
        'Rather than applying a quick patch, I dug into the root cause of our recurring billing errors.',
        'The main trade-off was pausing new features for two days to rebuild the validation rule.',
        'That choice not only cut errors by ninety percent, but also became a systemic check for future releases.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập bổ sung yếu tố "trade-off" và "learning" vào một câu chuyện STAR của bạn.',
          en: 'Listen and add a trade-off and systemic learning to one of your STAR stories.',
        },
      ],
      voicePromptEn:
        'Rather than rushing a temporary fix, I weighed the trade-off and rebuilt the template, which not only saved five hours weekly but also prevented repeat errors.',
      voicePromptVi:
        'Thay vì sửa tạm cho nhanh, tôi cân nhắc đánh đổi và làm lại biểu mẫu, việc này không chỉ tiết kiệm 5 giờ mỗi tuần mà còn ngăn lỗi lặp lại.',
      nextDayTeaser: {
        vi: 'Ngày 2: Trả lời câu hỏi về Xung đột & Bất đồng quan điểm với đồng nghiệp!',
        en: 'Day 2: Answering "Tell me about a time you disagreed with a teammate"!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w211-conflict-disagreement-story',
      title: {
        vi: 'Kể chuyện bất đồng quan điểm & Tìm tiếng nói chung',
        en: 'Handling Workplace Disagreement Stories',
      },
      subtitle: {
        vi: 'common ground, data-driven, de-escalate, compromise',
        en: 'Show maturity and objectivity when telling conflict stories',
      },
      goal: {
        vi: 'Nghe hiểu cách kể câu chuyện bất đồng mà không nói xấu đồng nghiệp, tập trung vào dữ liệu và mục tiêu chung.',
        en: 'Tell a disagreement story objectively without blaming the other person, focusing on shared goals and data.',
      },
      intro: {
        vi: 'Khi bị hỏi "Kể về lần bạn bất đồng với đồng nghiệp/sếp", sai lầm lớn nhất là biến câu trả lời thành buổi nói xấu. Chuẩn B2 là tôn trọng góc nhìn bên kia và dùng dữ liệu tìm điểm chung.',
        en: 'Never turn a conflict question into a complaint. Respect the other viewpoint and show how you used data to find common ground.',
      },
      vocab: [
        {
          en: 'common ground',
          ipa: '/ˈkɑː.mən ɡraʊnd/',
          vi: 'điểm chung, tiếng nói chung',
          example: 'Once we focused on customer retention, we quickly found common ground.',
          exampleVi: 'Ngay khi tập trung vào giữ chân khách hàng, chúng tôi nhanh chóng tìm được tiếng nói chung.',
        },
        {
          en: 'de-escalate',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          vi: 'hạ nhiệt căng thẳng',
          example: 'Moving the debate from Slack to a ten-minute call helped de-escalate tension.',
          exampleVi: 'Chuyển cuộc tranh luận từ chat sang cuộc gọi 10 phút giúp hạ nhiệt căng thẳng.',
        },
      ],
      patterns: [
        {
          en: 'I understood their concern about [X]; to find common ground, I suggested we test [Y] with real data.',
          vi: 'Tôi hiểu mối lo của họ về [X]; để tìm tiếng nói chung, tôi đề xuất thử nghiệm [Y] bằng dữ liệu thật.',
        },
      ],
      pronunciation: [
        {
          sound: 'de-escalate /ˌdiːˈes.kə.leɪt/',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          tip: {
            vi: 'Nhấn chính âm ES (/ˈes/): dee-ES-kuh-late.',
            en: 'Primary stress on ES: dee-ES-kuh-late.',
          },
          example: 'de-escalate · common ground · compromise',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'Tell me about a time you strongly disagreed with a teammate on a project direction.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Anh',
          text: 'Last quarter, our designer wanted to launch a full redesign, while I pushed for a smaller A/B test first.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'How did you resolve the stalemate without slowing the launch?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Anh',
          text: 'I acknowledged his concern about brand consistency, and to find common ground we ran a one-week prototype test—the data showed which two screens actually needed updating.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại phỏng vấn và hoàn thành 3 câu quiz.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I understood his concern about brand consistency; to find common ground, we ran a one-week test and let user data guide the final call.',
      voicePromptVi:
        'Tôi hiểu mối lo của anh ấy về tính nhất quán thương hiệu; để tìm tiếng nói chung, chúng tôi chạy thử nghiệm một tuần và để dữ liệu người dùng quyết định.',
      nextDayTeaser: {
        vi: 'Ngày 3: Trả lời câu hỏi khó nhất: "Kể về một thất bại lớn nhất của bạn"!',
        en: 'Day 3: Answering "Tell me about a time you failed"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w211d2-q1',
            question: {
              vi: 'Hai người bất đồng về điều gì?',
              en: 'What did Anh and the designer disagree on?',
            },
            options: [
              'Office seating',
              'Launching a full redesign vs. running a smaller A/B test first',
              'Hiring an external agency',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhà thiết kế muốn làm lại toàn bộ, còn Anh đề xuất thử nghiệm A/B nhỏ trước.',
              en: 'Full redesign vs. a smaller A/B test first.',
            },
          },
          {
            id: 'w211d2-q2',
            question: {
              vi: 'Anh đã công nhận mối lo nào của đồng nghiệp?',
              en: 'What concern of the designer did Anh acknowledge?',
            },
            options: ['Brand consistency', 'Salary bands', 'Server uptime'],
            correctIndex: 0,
            explanation: {
              vi: 'Tính nhất quán thương hiệu ("brand consistency").',
              en: 'Brand consistency.',
            },
          },
          {
            id: 'w211d2-q3',
            question: {
              vi: 'Họ giải quyết bất đồng bằng cách nào?',
              en: 'How did they resolve the disagreement?',
            },
            options: [
              'Let the manager flip a coin',
              'Ran a one-week prototype test to gather data',
              'Canceled the project',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chạy thử nghiệm mẫu trong 1 tuần để dữ liệu chỉ ra màn hình nào cần sửa.',
              en: 'They ran a one-week prototype test.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w211-failure-and-resilience-story',
      title: {
        vi: 'Kể chuyện thất bại (Failure Story) thật thà & bản lĩnh',
        en: 'Owning a Failure Story with Maturity',
      },
      subtitle: {
        vi: 'misjudge, accountability, course-correct, prevent recurrence',
        en: 'Share a real mistake without disguising a strength as a flaw',
      },
      goal: {
        vi: 'Nghe hiểu cách kể một thất bại thật (không phải "tôi làm việc quá chăm chỉ"), nhận trách nhiệm 100% và nêu thay đổi vĩnh viễn.',
        en: 'Own a genuine mistake without excuses and emphasize the permanent habit you built afterward.',
      },
      intro: {
        vi: 'Nhà tuyển dụng rất ghét câu trả lời giả tạo kiểu "Nhược điểm của tôi là quá cầu toàn". Hãy chọn một lỗi thật có mức độ vừa phải, nhận trách nhiệm hoàn toàn và dành 50% thời gian nói về cách bạn sửa quy trình.',
        en: 'Skip fake flaws like "I work too hard." Pick a real, recoverable mistake, own it fully, and spend half your answer on what changed.',
      },
      vocab: [
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'tinh thần nhận trách nhiệm hoàn toàn',
          example: 'Taking full accountability immediately builds trust with interviewers.',
          exampleVi: 'Nhận trách nhiệm hoàn toàn ngay lập tức tạo niềm tin với nhà tuyển dụng.',
        },
        {
          en: 'misjudge',
          ipa: '/ˌmɪsˈdʒʌdʒ/',
          vi: 'đánh giá sai, ước lượng nhầm',
          example: 'I misjudged how long legal review would take.',
          exampleVi: 'Tôi đã ước lượng nhầm thời gian khâu rà soát pháp lý cần.',
        },
      ],
      patterns: [
        {
          en: 'I misjudged [factor], which caused [consequence]. I took full accountability by [fixing it], and now I always [permanent habit].',
          vi: 'Tôi đã ước lượng sai [yếu tố], dẫn đến [hệ quả]. Tôi nhận trách nhiệm bằng cách [khắc phục], và từ đó tôi luôn [thói quen mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn chính âm BIL: uh-kown-tuh-BIL-uh-tee.',
            en: 'Primary stress on BIL: uh-kown-tuh-BIL-uh-tee.',
          },
          example: 'accountability · misjudge · recurrence',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'Could you share a time a project missed the mark because of a call you made?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'Certainly. Early last year, I misjudged the time needed for vendor security checks, so we missed our partner launch by four days.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'How did you handle that with the partner?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'I took full accountability, briefed them honestly with a revised date, and added a mandatory two-week compliance buffer to every future timeline.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I misjudged the time needed for security review, took full accountability with the partner, and added a two-week buffer to every future timeline.',
      voicePromptVi:
        'Tôi đã ước lượng sai thời gian rà soát bảo mật, nhận trách nhiệm thẳng thắn với đối tác và thêm khoảng đệm hai tuần vào mọi lịch trình sau đó.',
      nextDayTeaser: {
        vi: 'Ngày 4: Trả lời câu hỏi về Áp lực & Thay đổi ưu tiên phút chót!',
        en: 'Day 4: Handling shifting priorities under tight deadlines!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w211d3-q1',
            question: {
              vi: 'Linh đã ước lượng nhầm khâu nào?',
              en: 'What did Linh misjudge?',
            },
            options: [
              'The catering budget',
              'The time needed for vendor security checks',
              'The office Wi-Fi speed',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Linh ước lượng nhầm thời gian kiểm tra bảo mật của nhà cung cấp.',
              en: 'She misjudged the time needed for vendor security checks.',
            },
          },
          {
            id: 'w211d3-q2',
            question: {
              vi: 'Dự án bị trễ bao lâu?',
              en: 'How late was the partner launch?',
            },
            options: ['Four days', 'Four months', 'One hour'],
            correctIndex: 0,
            explanation: {
              vi: 'Trễ 4 ngày ("missed our partner launch by four days").',
              en: 'Four days.',
            },
          },
          {
            id: 'w211d3-q3',
            question: {
              vi: 'Thói quen lâu dài Linh áp dụng sau đó là gì?',
              en: 'What permanent habit did Linh adopt afterward?',
            },
            options: [
              'Skipping security checks',
              'Adding a mandatory two-week compliance buffer to every timeline',
              'Refusing to work with partners',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thêm khoảng đệm tuân thủ bắt buộc 2 tuần cho mọi lịch trình tương lai.',
              en: 'Adding a mandatory two-week compliance buffer.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w211-ambiguity-and-pressure',
      title: {
        vi: 'Kể chuyện xử lý sự mơ hồ & Đổi ưu tiên gấp (Ambiguity)',
        en: 'Leading Through Ambiguity & Shifting Priorities',
      },
      subtitle: {
        vi: 'ambiguity, triage, align stakeholders, pivot fast',
        en: 'Demonstrate calm structure when requirements change mid-stream',
      },
      goal: {
        vi: 'Nghe hiểu cách mô tả sự bình tĩnh, phân loại ưu tiên (triage) khi yêu cầu thay đổi đột ngột.',
        en: 'Explain how you bring structure to ambiguous situations and reprioritize calmly.',
      },
      intro: {
        vi: 'Ở cấp bậc cao hơn, đề bài hiếm khi rõ ràng 100%. Câu hỏi về "ambiguity" kiểm tra xem bạn có biết tự lập khung ưu tiên (triage) và kéo mọi người về cùng hướng hay không.',
        en: 'Senior roles rarely have a neat playbook. Interviewers test whether you can triage tasks and align stakeholders when goals shift.',
      },
      vocab: [
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'sự mơ hồ, chưa rõ ràng về thông tin hoặc định hướng',
          example: 'Comfortable with ambiguity is a key trait for fast-growing teams.',
          exampleVi: 'Thoải mái làm việc trong sự mơ hồ là phẩm chất quan trọng ở các nhóm tăng trưởng nhanh.',
        },
        {
          en: 'triage',
          ipa: '/ˈtriː.ɑːʒ/',
          vi: 'phân loại mức độ khẩn cấp để xử lý trước',
          example: 'We triaged the bug list into launch-blockers and nice-to-haves.',
          exampleVi: 'Chúng tôi phân loại danh sách lỗi thành nhóm chặn ra mắt và nhóm có thể làm sau.',
        },
      ],
      patterns: [
        {
          en: 'Faced with shifting priorities, I triaged the deliverables into [must-haves] and [later items] and aligned everyone within [timeframe].',
          vi: 'Trước sự thay đổi ưu tiên, tôi phân loại đầu việc thành [việc bắt buộc] và [việc làm sau] rồi thống nhất cả nhóm trong [thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          tip: {
            vi: 'Nhấn chính âm GU (/ˈɡjuː/): am-bih-GYOO-uh-tee.',
            en: 'Primary stress on GU: am-bih-GYOO-uh-tee.',
          },
          example: 'ambiguity · triage · align',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'Describe a time priorities shifted suddenly right before a deadline.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Anh',
          text: 'Two days before our quarterly review, leadership asked to include a new regional breakdown with very little context.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Interviewer',
          text: 'How did you manage the ambiguity?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Anh',
          text: 'I triaged our remaining tasks, paused two low-impact charts, and sent a quick three-bullet scope check to confirm we were answering their exact question.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Faced with shifting priorities, I triaged the deliverables, paused low-impact charts, and sent a quick scope check to align leadership.',
      voicePromptVi:
        'Trước sự thay đổi ưu tiên, tôi phân loại lại đầu việc, tạm dừng các biểu đồ ít tác động và gửi xác nhận nhanh phạm vi để thống nhất với lãnh đạo.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đặt câu hỏi ngược lại cho nhà tuyển dụng để ghi điểm B2!',
        en: 'Day 5: Asking sharp B2 questions at the end of an interview!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w211d4-q1',
            question: {
              vi: 'Điều gì xảy ra hai ngày trước buổi đánh giá quý?',
              en: 'What happened two days before the quarterly review?',
            },
            options: [
              'The meeting was canceled',
              'Leadership requested a new regional breakdown with little context',
              'The team went on holiday',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Lãnh đạo yêu cầu bổ sung phần phân tích theo khu vực nhưng ít thông tin chi tiết.',
              en: 'Leadership asked for a new regional breakdown with very little context.',
            },
          },
          {
            id: 'w211d4-q2',
            question: {
              vi: 'Anh đã làm gì với các biểu đồ ít tác động?',
              en: 'What did Anh do with low-impact charts?',
            },
            options: ['Paused them after triaging tasks', 'Spent all night polishing them', 'Sent them to a competitor'],
            correctIndex: 0,
            explanation: {
              vi: 'Anh phân loại ưu tiên (triaged) và tạm dừng hai biểu đồ ít tác động.',
              en: 'He triaged tasks and paused two low-impact charts.',
            },
          },
          {
            id: 'w211d4-q3',
            question: {
              vi: 'Anh xác nhận kỳ vọng của lãnh đạo bằng cách nào?',
              en: 'How did Anh confirm leadership’s expectations?',
            },
            options: [
              'Sent a quick three-bullet scope check',
              'Guessed without asking',
              'Waited until the meeting started',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Gửi xác nhận phạm vi ngắn gọn gồm 3 gạch đầu dòng.',
              en: 'He sent a quick three-bullet scope check.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w211-reverse-interview-questions',
      title: {
        vi: 'Đặt câu hỏi ngược cho nhà tuyển dụng để thể hiện tầm nhìn B2',
        en: 'Asking High-Impact Reverse Interview Questions',
      },
      subtitle: {
        vi: 'success metrics, team dynamics, biggest bottleneck, 90-day expectation',
        en: 'Close the interview by evaluating fit like a peer',
      },
      goal: {
        vi: 'Đặt 2–3 câu hỏi sắc sảo ở cuối buổi phỏng vấn về thước đo thành công và thách thức của nhóm.',
        en: 'Ask sharp closing questions about success metrics and team bottlenecks.',
      },
      intro: {
        vi: 'Nói "Em không có câu hỏi nào" là bỏ lỡ cơ hội vàng. Câu hỏi hay cho thấy bạn đã suy nghĩ như một thành viên thực thụ trong nhóm.',
        en: 'Saying "I have no questions" wastes your best chance to show strategic thinking.',
      },
      vocab: [
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.təl.nek/',
          vi: 'điểm nghẽn làm chậm cả quy trình',
          example: 'What is the biggest bottleneck your team is trying to solve this quarter?',
          exampleVi: 'Điểm nghẽn lớn nhất nhóm bạn đang cố giải quyết quý này là gì?',
        },
      ],
      patterns: [
        {
          en: 'Looking six months ahead, what would make you say the person in this role truly succeeded?',
          vi: 'Nhìn về 6 tháng tới, điều gì sẽ khiến anh/chị nói rằng người ở vị trí này đã thực sự thành công?',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck /ˈbɑː.təl.nek/',
          ipa: '/ˈbɑː.təl.nek/',
          tip: {
            vi: 'Nhấn âm đầu BOT: BOT-uhl-nek.',
            en: 'Stress BOT: BOT-uhl-nek.',
          },
          example: 'bottleneck · dynamics · success metrics',
        },
      ],
      audioLines: [
        'Looking six months ahead, what measurable outcome would show that the person in this role truly succeeded?',
        'What is the biggest bottleneck the team is currently trying to solve?',
        'How does this team typically balance rapid delivery with long-term quality?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu hỏi và chọn 2 câu bạn sẽ dùng trong buổi phỏng vấn tiếp theo.',
          en: 'Listen to the 3 questions and pick two for your next interview.',
        },
      ],
      voicePromptEn:
        'Looking six months ahead, what measurable outcome would show that the person in this role truly succeeded?',
      voicePromptVi:
        'Nhìn về sáu tháng tới, kết quả đo lường được nào sẽ cho thấy người ở vị trí này đã thực sự thành công?',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phỏng vấn hành vi chuẩn B2!',
        en: 'Day 6: Behavioral interview Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w211-behavioral-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Trả lời phỏng vấn hành vi chuẩn B2',
        en: 'Speed Drill: Behavioral Interview Mastery',
      },
      subtitle: {
        vi: '5 tình huống trả lời nhanh về đánh đổi, xung đột, thất bại & mơ hồ',
        en: '5 timed prompts for STAR-L, conflict, failure, and ambiguity',
      },
      goal: {
        vi: 'Phản xạ mạch lạc trong 6 giây cho các câu hỏi hành vi hóc búa.',
        en: 'Deliver structured 6-second hooks for tough behavioral prompts.',
      },
      intro: {
        vi: 'Trong phỏng vấn thật, 10 giây đầu quyết định người nghe có bị cuốn theo câu chuyện của bạn không. Hãy luyện 5 câu mở đầu và kết luận cực sắc.',
        en: 'The opening and closing lines of a behavioral answer determine its impact. Practice five crisp B2 hooks.',
      },
      vocab: [
        {
          en: 'weigh the options',
          ipa: '/weɪ ði ˈɑːp.ʃənz/',
          vi: 'cân nhắc các lựa chọn',
          example: 'We weighed the options carefully before choosing a phased rollout.',
          exampleVi: 'Chúng tôi cân nhắc kỹ các lựa chọn trước khi quyết định triển khai theo từng giai đoạn.',
        },
      ],
      patterns: [
        {
          en: 'After weighing the options, I chose [action] because [reason].',
          vi: 'Sau khi cân nhắc các lựa chọn, tôi chọn [hành động] vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'weigh /weɪ/',
          ipa: '/weɪ/',
          tip: {
            vi: 'Đọc giống "way" (/weɪ/), "gh" câm hoàn toàn.',
            en: 'Pronounced identically to "way" (/weɪ/).',
          },
          example: 'weigh · trade-off · triage',
        },
      ],
      audioLines: [
        'After weighing the trade-offs, we paused new features for two days to fix the root cause.',
        'I took full accountability and added a permanent safeguard.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill phỏng vấn hành vi.',
          en: 'Complete all 5 behavioral Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'After weighing the options, I chose a phased rollout, which not only reduced risk but also gave us early user feedback.',
      voicePromptVi:
        'Sau khi cân nhắc các lựa chọn, tôi chọn triển khai theo giai đoạn, việc này không chỉ giảm rủi ro mà còn giúp có phản hồi người dùng sớm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai phỏng vấn hành vi toàn diện chuẩn B2!',
        en: 'Day 7: Full B2 Behavioral Interview Role-Play!',
      },
      speedDrill: [
        {
          id: 'w211-sd1',
          questionEn: 'Explain a key trade-off you made on a project and its systemic result.',
          questionVi: 'Nêu một sự đánh đổi bạn từng chọn và kết quả mang tính hệ thống.',
          responseSeconds: 6,
          modelAnswerEn: 'Rather than rushing a patch, I weighed the trade-off and rebuilt the check, which cut errors by ninety percent.',
          hintVi: 'Dùng "weighed the trade-off" và số liệu.',
        },
        {
          id: 'w211-sd2',
          questionEn: 'Summarize how you resolved a disagreement with a teammate using data.',
          questionVi: 'Tóm tắt cách bạn giải quyết bất đồng với đồng nghiệp bằng dữ liệu.',
          responseSeconds: 6,
          modelAnswerEn: 'I acknowledged their concern and, to find common ground, proposed a one-week prototype test with real users.',
          hintVi: 'Dùng "find common ground".',
        },
        {
          id: 'w211-sd3',
          questionEn: 'Own a real mistake and state the permanent habit you built afterward.',
          questionVi: 'Nhận trách nhiệm một sai sót thật và nêu thói quen mới sau đó.',
          responseSeconds: 6,
          modelAnswerEn: 'I misjudged the legal timeline, took full accountability, and added a two-week buffer to every future plan.',
          hintVi: 'Dùng "misjudged", "accountability", "buffer".',
        },
        {
          id: 'w211-sd4',
          questionEn: 'Describe how you handled sudden ambiguity right before a deadline.',
          questionVi: 'Mô tả cách bạn xử lý sự mơ hồ bất ngờ ngay trước hạn chót.',
          responseSeconds: 6,
          modelAnswerEn: 'Faced with ambiguity, I triaged the deliverables, paused low-impact items, and sent a quick scope check.',
          hintVi: 'Dùng "triaged" và "scope check".',
        },
        {
          id: 'w211-sd5',
          questionEn: 'Ask a sharp closing question to your interviewer.',
          questionVi: 'Đặt một câu hỏi kết buổi sắc sảo cho nhà tuyển dụng.',
          responseSeconds: 5,
          modelAnswerEn: 'Looking six months ahead, what measurable outcome would prove the person in this role truly succeeded?',
          hintVi: 'Hỏi về thước đo thành công sau 6 tháng.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w211-behavioral-interview-roleplay',
      title: {
        vi: 'Nhập vai: Vòng phỏng vấn hành vi B2 cùng David',
        en: 'Role-Play: B2 Behavioral Interview with David',
      },
      subtitle: {
        vi: '8 lượt trả lời sâu về đánh đổi, xung đột, thất bại & đặt câu hỏi ngược',
        en: '8-turn panel interview testing B2 judgment and reflection',
      },
      goal: {
        vi: 'Vượt qua vòng phỏng vấn hành vi B2 với câu chuyện có chiều sâu (STAR-L), thái độ chín chắn và câu hỏi kết ấn tượng.',
        en: 'Ace a B2 behavioral interview using STAR-L stories, mature accountability, and a sharp closing question.',
      },
      intro: {
        vi: 'David là Giám đốc tuyển dụng đang phỏng vấn bạn cho vị trí cấp trung/cao. Hãy trả lời thẳng vào trọng tâm, nêu rõ đánh đổi và bài học hệ thống.',
        en: 'David is a Hiring Director assessing your leadership readiness. Focus on trade-offs, data, accountability, and systemic lessons.',
      },
      vocab: [
        {
          en: 'lasting impact',
          ipa: '/ˈlæs.tɪŋ ˈɪm.pækt/',
          vi: 'tác động bền vững lâu dài',
          example: 'That checklist had a lasting impact on our team quality.',
          exampleVi: 'Danh sách kiểm tra đó tạo ra tác động lâu dài lên chất lượng nhóm.',
        },
      ],
      patterns: [
        {
          en: 'That experience had a lasting impact on how I plan every project.',
          vi: 'Trải nghiệm đó tạo ra tác động lâu dài lên cách tôi lập kế hoạch mọi dự án.',
        },
      ],
      pronunciation: [
        {
          sound: 'lasting /ˈlæs.tɪŋ/',
          ipa: '/ˈlæs.tɪŋ/',
          tip: {
            vi: 'Nhấn âm đầu LAS: LAS-ting.',
            en: 'Stress LAS: LAS-ting.',
          },
          example: 'lasting impact · accountability · common ground',
        },
      ],
      audioLines: [
        'That experience had a lasting impact on how I align stakeholders early.',
        'Looking six months ahead, what is the biggest bottleneck this role will tackle?',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt phỏng vấn hành vi chuẩn B2 với David.',
          en: 'Complete the 8-turn B2 behavioral interview with David.',
        },
      ],
      voicePromptEn:
        'I took full accountability, fixed the root cause, and built a systemic checklist that had a lasting impact on our release quality.',
      voicePromptVi:
        'Tôi đã nhận trách nhiệm hoàn toàn, xử lý nguyên nhân gốc rễ và xây dựng quy trình kiểm tra mang tính hệ thống có tác động lâu dài lên chất lượng phát hành.',
      nextDayTeaser: {
        vi: 'Tuần 212: Đàm phán lương & Thăng tiến (Salary & Promotion Negotiations)!',
        en: 'Week 212: Salary & Promotion Negotiations!',
      },
      rolePlay: {
        scenario: {
          vi: 'Vòng phỏng vấn hành vi cấp B2 với Giám đốc tuyển dụng David.',
          en: 'B2 behavioral interview with Hiring Director David.',
        },
        partnerName: 'David',
        learnerRole: 'Ứng viên vị trí Senior / Lead (Senior Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for joining today. First, tell me about a time you solved a recurring problem by making a tough trade-off.',
            vi: 'Cảm ơn bạn đã tham gia hôm nay. Đầu tiên, hãy kể về một lần bạn giải quyết vấn đề lặp đi lặp lại bằng một quyết định đánh đổi khó khăn.',
          },
          {
            speaker: 'learner',
            en: 'Rather than rushing quick patches, I weighed the trade-off and paused feature work for two days to fix the root cause—which cut errors by ninety percent and became a systemic check.',
            vi: 'Thay vì vá lỗi tạm thời, tôi cân nhắc đánh đổi và tạm dừng làm tính năng mới 2 ngày để xử lý nguyên nhân gốc—giúp giảm 90% lỗi và thành bước kiểm tra hệ thống.',
            hint: {
              vi: 'Dùng "weighed the trade-off", "root cause" và "systemic".',
              en: 'Highlight the trade-off, root cause, and systemic change.',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong judgment. Now tell me about a time you disagreed with a teammate—how did you handle it?',
            vi: 'Nhận định rất tốt. Giờ hãy kể về một lần bạn bất đồng quan điểm với đồng nghiệp—bạn xử lý thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I acknowledged their concern about brand consistency, and to find common ground we ran a one-week prototype test so real user data guided the final call.',
            vi: 'Tôi công nhận mối lo của họ về tính nhất quán thương hiệu, và để tìm tiếng nói chung, chúng tôi chạy thử nghiệm mẫu 1 tuần để dữ liệu thật dẫn dắt quyết định.',
            hint: {
              vi: 'Tôn trọng góc nhìn đối phương + "common ground" + dữ liệu.',
              en: 'Acknowledge their view, find common ground, and use data.',
            },
          },
          {
            speaker: 'partner',
            en: 'Very collaborative. Can you also share a genuine mistake you made and what changed afterward?',
            vi: 'Rất có tinh thần hợp tác. Bạn cũng có thể chia sẻ một sai sót thật sự và điều gì thay đổi sau đó không?',
          },
          {
            speaker: 'learner',
            en: 'Early last year, I misjudged the time needed for security review, delaying launch by four days. I took full accountability and added a two-week buffer to every future timeline.',
            vi: 'Đầu năm ngoái tôi ước lượng nhầm thời gian rà soát bảo mật khiến ra mắt trễ 4 ngày. Tôi nhận trách nhiệm hoàn toàn và thêm khoảng đệm 2 tuần vào mọi lịch trình sau đó.',
            hint: {
              vi: 'Dùng "misjudged", "full accountability" và thói quen mới.',
              en: 'Own the mistake cleanly and state the permanent habit.',
            },
          },
          {
            speaker: 'partner',
            en: 'I appreciate that honesty. We have a few minutes left—what questions do you have for me?',
            vi: 'Tôi rất trân trọng sự thẳng thắn đó. Ta còn vài phút—bạn có câu hỏi nào dành cho tôi không?',
          },
          {
            speaker: 'learner',
            en: 'Looking six months ahead, what is the biggest bottleneck this role will tackle, and what measurable outcome would prove true success?',
            vi: 'Nhìn về 6 tháng tới, điểm nghẽn lớn nhất vị trí này cần giải quyết là gì, và kết quả đo lường nào sẽ chứng minh thành công thực sự ạ?',
            hint: {
              vi: 'Hỏi về "bottleneck" và thước đo thành công sau 6 tháng.',
              en: 'Ask about the team bottleneck and 6-month success metrics.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w211-c1',
          label: { vi: 'Câu chuyện STAR-L có đánh đổi & tác động hệ thống', en: 'STAR-L depth with trade-offs' },
          description: {
            vi: 'Nêu rõ lý do chọn phương án và thay đổi lâu dài thay vì chỉ kể việc.',
            en: 'Included trade-offs, root causes, and lasting systemic learning.',
          },
          maxPoints: 5,
        },
        {
          id: 'w211-c2',
          label: { vi: 'Xử lý xung đột & thất bại đầy bản lĩnh', en: 'Mature conflict & failure ownership' },
          description: {
            vi: 'Không đổ lỗi, dùng dữ liệu giải quyết bất đồng và nhận trách nhiệm 100%.',
            en: 'Used data for common ground and owned a real mistake cleanly.',
          },
          maxPoints: 5,
        },
        {
          id: 'w211-c3',
          label: { vi: 'Câu hỏi kết sắc sảo & ngôn ngữ B2', en: 'Sharp closing question & B2 fluency' },
          description: {
            vi: 'Đặt câu hỏi chiến lược và sử dụng tự nhiên từ vựng phỏng vấn B2.',
            en: 'Asked a strategic closing question with natural B2 phrasing.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_207_TO_211: LessonDay[] = [
  ...WEEK_207,
  ...WEEK_208,
  ...WEEK_209,
  ...WEEK_210,
  ...WEEK_211,
];
