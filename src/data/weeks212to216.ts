import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_212 = buildWeekLessons({
  weekNumber: 212,
  level: 'Level B1→B2',
  weekTitleVi: 'Đàm phán lương & Thăng tiến',
  weekTitleEn: 'Salary & Promotion Negotiations',
  days: [
    {
      dayNumber: 1,
      slug: 'w212-anchoring-market-value',
      title: {
        vi: 'Đặt neo đàm phán lương bằng Dữ liệu thị trường & Giá trị đóng góp',
        en: 'Anchoring Compensation with Market Data & Impact',
      },
      subtitle: {
        vi: 'total compensation, market benchmark, anchor, scope expansion, counteroffer',
        en: 'Frame salary requests around market rates and expanded impact',
      },
      goal: {
        vi: 'Biết cách mở đầu cuộc đàm phán lương hoặc đề nghị nhận việc dựa trên dữ liệu thị trường và giá trị mang lại thay vì nhu cầu cá nhân.',
        en: 'Anchor salary discussions on market benchmarks and business value rather than personal expenses.',
      },
      intro: {
        vi: 'Đàm phán lương không phải là xin xỏ—đó là cuộc trao đổi kinh doanh về giá trị tương xứng. Ở trình độ B2, bạn dùng ngôn ngữ hợp tác, dẫn chứng "market benchmark" và "total compensation".',
        en: 'Compensation negotiation is a collaborative business conversation. At B2, you pair market benchmarks with your proven scope and impact.',
      },
      vocab: [
        {
          en: 'total compensation',
          ipa: '/ˈtoʊ.təl ˌkɑːm.pənˈseɪ.ʃən/',
          vi: 'tổng gói đãi ngộ (lương cứng, thưởng, cổ phần, phụ cấp)',
          example: 'When comparing offers, look at total compensation rather than base salary alone.',
          exampleVi: 'Khi so sánh các đề nghị, hãy nhìn vào tổng gói đãi ngộ thay vì chỉ lương cứng.',
        },
        {
          en: 'market benchmark',
          ipa: '/ˈmɑːr.kɪt ˈbentʃ.mɑːrk/',
          vi: 'mức chuẩn thị trường cho vị trí tương đương',
          example: 'Based on market benchmarks for this role, the range sits higher.',
          exampleVi: 'Dựa trên mức chuẩn thị trường cho vị trí này, khung lương nằm ở mức cao hơn.',
        },
        {
          en: 'scope expansion',
          ipa: '/skoʊp ɪkˈspæn.ʃən/',
          vi: 'sự mở rộng phạm vi trách nhiệm công việc',
          example: 'Given my scope expansion this year, I would like to revisit my base pay.',
          exampleVi: 'Xét việc phạm vi trách nhiệm của tôi đã mở rộng trong năm nay, tôi muốn trao đổi lại về lương cứng.',
        },
      ],
      patterns: [
        {
          en: 'Based on [market benchmarks] and the [impact/scope] I bring, I was hoping to see a package closer to [target range].',
          vi: 'Dựa trên [chuẩn thị trường] và [tác động/phạm vi] tôi mang lại, tôi kỳ vọng một gói đãi ngộ gần mức [khoảng mục tiêu].',
          note: {
            vi: '"I was hoping to see..." là cách nói mềm (hedging) lịch sự nhưng vẫn giữ vững con số mục tiêu.',
            en: '"I was hoping to see..." softens tone while holding firm on your target range.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'compensation /ˌkɑːm.pənˈseɪ.ʃən/',
          ipa: '/ˌkɑːm.pənˈseɪ.ʃən/',
          tip: {
            vi: 'Nhấn chính âm SAY: kom-puhn-SAY-shuhn.',
            en: 'Primary stress on SAY: kom-puhn-SAY-shuhn.',
          },
          example: 'compensation · benchmark · expansion',
        },
      ],
      audioLines: [
        'I am genuinely excited about joining the team and contributing to the Q4 launch.',
        'Based on market benchmarks for senior analysts and my track record, I was hoping to see a base salary closer to seventy-five thousand.',
        'Is there flexibility in the total compensation package to bridge that gap?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập nói một câu đề xuất mức lương mong muốn theo chuẩn B2.',
          en: 'Listen and practice stating a target compensation range politely.',
        },
      ],
      voicePromptEn:
        'Based on market benchmarks and the scope I will be owning, I was hoping to see a base salary closer to seventy-five thousand.',
      voicePromptVi:
        'Dựa trên mức chuẩn thị trường và phạm vi công việc tôi sẽ đảm nhận, tôi kỳ vọng mức lương cơ bản gần bảy mươi lăm nghìn.',
      nextDayTeaser: {
        vi: 'Ngày 2: Thương lượng gói đãi ngộ (lương cứng vs thưởng, ngày phép, làm từ xa)!',
        en: 'Day 2: Negotiating beyond base salary—bonuses, equity, and flexibility!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w212-negotiating-beyond-base-pay',
      title: {
        vi: 'Đàm phán linh hoạt khi ngân sách lương cứng đã kịch trần',
        en: 'Negotiating Beyond Base Salary When Budgets Are Tight',
      },
      subtitle: {
        vi: 'signing bonus, review cycle, flexible arrangement, wiggle room',
        en: 'Trade creatively on bonuses, early reviews, and benefits',
      },
      goal: {
        vi: 'Nghe hiểu cách chuyển hướng sang thưởng ký hợp đồng, kỳ xét tăng lương sớm hoặc phúc lợi khi lương cứng bị giới hạn.',
        en: 'Pivot smoothly to signing bonuses, accelerated review cycles, or perks when base pay hits a ceiling.',
      },
      intro: {
        vi: 'Khi nhà tuyển dụng nói "Khung lương cứng đã tối đa", người đàm phán B2 không bỏ cuộc—họ hỏi về các đòn bẩy khác như "signing bonus" hoặc "six-month review".',
        en: 'When base salary is capped, skilled negotiators explore alternative levers such as a signing bonus or an early performance review.',
      },
      vocab: [
        {
          en: 'wiggle room',
          ipa: '/ˈwɪɡ.əl ruːm/',
          vi: 'khoảng linh hoạt để thương lượng thêm',
          example: 'If base pay has no wiggle room, could we explore a signing bonus?',
          exampleVi: 'Nếu lương cứng không còn khoảng linh hoạt, ta có thể cân nhắc thưởng ký hợp đồng không?',
        },
        {
          en: 'signing bonus',
          ipa: '/ˈsaɪ.nɪŋ ˈboʊ.nəs/',
          vi: 'khoản thưởng một lần khi ký hợp đồng nhận việc',
          example: 'A five-thousand-dollar signing bonus helped bridge the first-year gap.',
          exampleVi: 'Khoản thưởng ký hợp đồng 5.000 đô giúp bù khoảng chênh trong năm đầu.',
        },
      ],
      patterns: [
        {
          en: 'I understand the base band is capped; would there be wiggle room for [a signing bonus / an early six-month review]?',
          vi: 'Tôi hiểu khung lương cứng đã kịch trần; vậy có khoảng linh hoạt nào cho [thưởng ký hợp đồng / kỳ đánh giá sớm sau 6 tháng] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'wiggle room /ˈwɪɡ.əl ruːm/',
          ipa: '/ˈwɪɡ.əl ruːm/',
          tip: {
            vi: 'Đọc nhẹ âm cuối "-gle": WIG-uhl room.',
            en: 'Keep "-gle" light: WIG-uhl room.',
          },
          example: 'wiggle room · signing bonus · capped',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'We really want you on board, though seventy thousand is the absolute top of our base salary band.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Khanh',
          text: 'I appreciate your transparency. Since the base band is capped, would there be wiggle room for a one-time signing bonus?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'Let me check—we could likely offer a four-thousand-dollar signing bonus and a formal compensation review at six months.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Khanh',
          text: 'If we can put the six-month review criteria in writing, that works very well for me.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I understand the base band is capped; would there be wiggle room for a signing bonus or an early six-month review?',
      voicePromptVi:
        'Tôi hiểu khung lương cứng đã kịch trần; vậy có khoảng linh hoạt cho thưởng ký hợp đồng hoặc kỳ đánh giá sớm sau sáu tháng không?',
      nextDayTeaser: {
        vi: 'Ngày 3: Đề xuất tăng lương & thăng chức với quản lý hiện tại!',
        en: 'Day 3: Making a promotion & raise case to your current manager!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w212d2-q1',
            question: {
              vi: 'Khó khăn ban đầu trong buổi đàm phán là gì?',
              en: 'What was the initial constraint?',
            },
            options: [
              'The role was canceled',
              'Seventy thousand was the top of the base salary band',
              'Khanh wanted fewer hours',
            ],
            correctIndex: 1,
            explanation: {
              vi: '70.000 đã là mức trần của khung lương cơ bản.',
              en: 'Seventy thousand was the absolute top of the base band.',
            },
          },
          {
            id: 'w212d2-q2',
            question: {
              vi: 'Nhà tuyển dụng đề xuất hai phương án bù đắp nào?',
              en: 'What two alternatives did the recruiter offer?',
            },
            options: [
              'A signing bonus and a six-month review',
              'A company car and free lunch',
              'Extra overtime hours',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thưởng ký hợp đồng 4.000 đô và kỳ xem xét đãi ngộ sau 6 tháng.',
              en: 'A $4,000 signing bonus and a six-month compensation review.',
            },
          },
          {
            id: 'w212d2-q3',
            question: {
              vi: 'Khanh yêu cầu điều kiện gì để chốt thỏa thuận?',
              en: 'What did Khanh ask for to finalize the agreement?',
            },
            options: [
              'Putting the six-month review criteria in writing',
              'Doubling the signing bonus',
              'Skipping the first month',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Ghi rõ tiêu chí đánh giá sau 6 tháng bằng văn bản.',
              en: 'Putting the six-month review criteria in writing.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w212-internal-raise-and-promotion',
      title: {
        vi: 'Đề xuất tăng lương & Thăng chức nội bộ với Quản lý',
        en: 'Making the Case for an Internal Raise & Promotion',
      },
      subtitle: {
        vi: 'operating at the next level, budget cycle, revisit, title alignment',
        en: 'Present evidence that you are already performing at the next tier',
      },
      goal: {
        vi: 'Nghe hiểu cách lập luận đề xuất thăng chức nội bộ dựa trên việc bạn đã đảm nhận trách nhiệm ở cấp cao hơn.',
        en: 'Build a persuasive internal promotion case around operating at the next level.',
      },
      intro: {
        vi: 'Khi xin tăng lương hoặc thăng chức nội bộ, sếp cần lý do để trình lên hội đồng ngân sách. Hãy đưa họ "đạn dược" gồm: phạm vi công việc đã mở rộng và tác động kinh doanh cụ thể.',
        en: 'Your manager needs solid evidence to justify your promotion to leadership. Give them clear proof of expanded scope and business impact.',
      },
      vocab: [
        {
          en: 'operating at the next level',
          ipa: '/ˈɑː.pə.reɪ.t̬ɪŋ æt ðə nekst ˈlev.əl/',
          vi: 'đang thực sự làm việc ở tầm vóc của cấp bậc cao hơn',
          example: 'For six months, I have already been operating at the next level.',
          exampleVi: 'Trong sáu tháng qua, tôi đã thực sự làm việc ở tầm vóc của cấp bậc cao hơn.',
        },
        {
          en: 'budget cycle',
          ipa: '/ˈbʌdʒ.ɪt ˈsaɪ.kəl/',
          vi: 'chu kỳ lập ngân sách của công ty',
          example: 'Let us align this request ahead of the Q4 budget cycle.',
          exampleVi: 'Hãy thống nhất đề xuất này trước chu kỳ lập ngân sách quý 4.',
        },
      ],
      patterns: [
        {
          en: 'Over the past [period], my scope has expanded to [higher-level duties], so I would like to align my title and pay ahead of the [budget cycle].',
          vi: 'Trong [thời gian] qua, phạm vi việc của em đã mở rộng sang [nhiệm vụ cấp cao hơn], nên em muốn đồng bộ chức danh và lương trước [chu kỳ ngân sách].',
        },
      ],
      pronunciation: [
        {
          sound: 'operating /ˈɑː.pə.reɪ.t̬ɪŋ/',
          ipa: '/ˈɑː.pə.reɪ.t̬ɪŋ/',
          tip: {
            vi: 'Nhấn âm đầu OP: OP-uh-ray-ting.',
            en: 'Stress OP: OP-uh-ray-ting.',
          },
          example: 'operating · budget cycle · revisit',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Vy',
          text: 'Since our lead left in March, I have taken on client escalations and mentored two new analysts.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Mark (Manager)',
          text: 'You really stepped up, Vy. Our clients have noticed the difference.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Vy',
          text: 'Thank you. Given that I have been operating at the senior level, I would like to discuss aligning my title and compensation ahead of the Q4 budget cycle.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Mark (Manager)',
          text: 'Fair ask. Send me a one-page summary of those wins by Friday so I can champion it with HR.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và trả lời 3 câu quiz.',
          en: 'Listen and answer the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'Given that I have been operating at the senior level for six months, I would like to align my title and compensation ahead of the budget cycle.',
      voicePromptVi:
        'Xét việc em đã làm việc ở tầm cấp senior suốt sáu tháng qua, em muốn trao đổi về việc đồng bộ chức danh và đãi ngộ trước chu kỳ ngân sách tới ạ.',
      nextDayTeaser: {
        vi: 'Ngày 4: Xử lý khéo khi câu trả lời là "Chưa thể tăng lương lúc này"!',
        en: 'Day 4: Responding constructively when the answer is "Not right now"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w212d3-q1',
            question: {
              vi: 'Vy đã đảm nhận thêm những việc gì từ tháng Ba?',
              en: 'What extra responsibilities did Vy take on since March?',
            },
            options: [
              'Office maintenance',
              'Client escalations and mentoring two new analysts',
              'Payroll processing',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Xử lý các ca leo thang của khách hàng và kèm cặp hai chuyên viên mới.',
              en: 'Client escalations and mentoring two new analysts.',
            },
          },
          {
            id: 'w212d3-q2',
            question: {
              vi: 'Vy muốn đồng bộ điều gì trước chu kỳ ngân sách Q4?',
              en: 'What does Vy want to align ahead of the Q4 budget cycle?',
            },
            options: ['Her vacation days', 'Her title and compensation', 'Her desk location'],
            correctIndex: 1,
            explanation: {
              vi: 'Chức danh và gói đãi ngộ ("title and compensation").',
              en: 'Her title and compensation.',
            },
          },
          {
            id: 'w212d3-q3',
            question: {
              vi: 'Mark nhờ Vy gửi gì trước thứ Sáu?',
              en: 'What did Mark ask Vy to send by Friday?',
            },
            options: [
              'A one-page summary of her wins',
              'A two-week notice',
              'Market competitor secrets',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Bản tóm tắt 1 trang các thành tích để Mark trình lên nhân sự.',
              en: 'A one-page summary of her wins so he can champion it with HR.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w212-handling-not-right-now',
      title: {
        vi: 'Ứng xử bản lĩnh khi bị từ chối tăng lương tạm thời',
        en: 'Responding Constructively When Told "Not Right Now"',
      },
      subtitle: {
        vi: 'hiring freeze, revisit, concrete milestone, commit to a date',
        en: 'Turn a temporary "no" into a clear timeline and written criteria',
      },
      goal: {
        vi: 'Nghe hiểu cách giữ thái độ chuyên nghiệp khi ngân sách đóng băng và chốt ngày xem xét lại cụ thể.',
        en: 'Stay composed during a budget freeze and lock in a specific follow-up date and criteria.',
      },
      intro: {
        vi: 'Đôi khi công ty thực sự đóng băng ngân sách. Thay vì hờn dỗi hay bỏ cuộc, người chuyên nghiệp B2 hỏi rõ: "Khi nào ta xem xét lại, và cần đạt cột mốc nào để được duyệt?"',
        en: 'If budgets are frozen, do not walk away empty-handed—agree on exact criteria and a specific date to revisit.',
      },
      vocab: [
        {
          en: 'budget freeze',
          ipa: '/ˈbʌdʒ.ɪt friːz/',
          vi: 'tình trạng tạm dừng chi tiêu / tăng lương toàn công ty',
          example: 'Because of the Q2 budget freeze, promotions were paused across all teams.',
          exampleVi: 'Do đóng băng ngân sách quý 2, việc thăng chức bị tạm hoãn ở mọi nhóm.',
        },
        {
          en: 'revisit',
          ipa: '/ˌriːˈvɪz.ɪt/',
          vi: 'xem xét lại vào thời điểm khác',
          example: 'Can we schedule a date in October to revisit this conversation?',
          exampleVi: 'Ta có thể hẹn một ngày trong tháng 10 để xem xét lại cuộc trao đổi này không?',
        },
      ],
      patterns: [
        {
          en: 'I understand the current [budget freeze]. If I hit [milestones], could we commit to revisiting this on [date]?',
          vi: 'Em hiểu tình trạng [đóng băng ngân sách] hiện tại. Nếu em đạt [các cột mốc], ta có thể hẹn xem xét lại vào [ngày] không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'revisit /ˌriːˈvɪz.ɪt/',
          ipa: '/ˌriːˈvɪz.ɪt/',
          tip: {
            vi: 'Nhấn chính âm VIS (/ˈvɪz/): ree-VIZ-it.',
            en: 'Primary stress on VIS: ree-VIZ-it.',
          },
          example: 'revisit · budget freeze · commit',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Mark (Manager)',
          text: 'HR confirmed there is a company-wide salary freeze until Q4, so I cannot approve a raise this month.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Vy',
          text: 'I understand the budget freeze, and I appreciate you pushing for it.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Mark (Manager)',
          text: 'Thank you for being flexible. You are still top of my list once budgets reopen.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Vy',
          text: 'To keep things clear, if I lead the Q3 migration successfully, could we put a date on the calendar in October to revisit this?',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I understand the current budget freeze. If I deliver the Q3 migration on schedule, could we put a date in October to revisit this?',
      voicePromptVi:
        'Em hiểu tình trạng đóng băng ngân sách hiện tại. Nếu em hoàn thành chuyển đổi hệ thống quý 3 đúng hạn, ta có thể đặt lịch tháng 10 để xem xét lại không ạ?',
      nextDayTeaser: {
        vi: 'Ngày 5: Viết/nói email xác nhận thỏa thuận lương sau cuộc gọi!',
        en: 'Day 5: Confirming negotiated terms clearly in writing!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w212d4-q1',
            question: {
              vi: 'Vì sao Mark chưa thể duyệt tăng lương tháng này?',
              en: 'Why could Mark not approve a raise this month?',
            },
            options: [
              'Vy missed her targets',
              'There is a company-wide salary freeze until Q4',
              'Mark forgot to submit the form',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Công ty đang đóng băng tăng lương toàn diện đến quý 4.',
              en: 'There is a company-wide salary freeze until Q4.',
            },
          },
          {
            id: 'w212d4-q2',
            question: {
              vi: 'Vy đề xuất cột mốc nào để chứng minh tiếp?',
              en: 'What milestone did Vy propose hitting?',
            },
            options: ['Leading the Q3 migration successfully', 'Working weekends', 'Taking a pay cut'],
            correctIndex: 0,
            explanation: {
              vi: 'Dẫn dắt thành công dự án chuyển đổi hệ thống quý 3.',
              en: 'Leading the Q3 migration successfully.',
            },
          },
          {
            id: 'w212d4-q3',
            question: {
              vi: 'Vy muốn hẹn lại vào lúc nào?',
              en: 'When did Vy ask to revisit the conversation?',
            },
            options: ['In October', 'Next week', 'In two years'],
            correctIndex: 0,
            explanation: {
              vi: 'Đặt lịch trong tháng 10 để xem xét lại.',
              en: 'Put a date on the calendar in October.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w212-counteroffer-and-gratitude',
      title: {
        vi: 'Cấu trúc 3 phần cho lời đề nghị đối ứng (Counteroffer) lịch sự',
        en: 'Delivering a Polite 3-Part Counteroffer',
      },
      subtitle: {
        vi: 'enthusiasm, rationale, collaborative close, counteroffer',
        en: 'Keep warmth high while asking for a stronger offer',
      },
      goal: {
        vi: 'Kết hợp đủ 3 bước: Bày tỏ hào hứng – Đưa lý do khách quan – Chốt câu hỏi mở mang tính hợp tác.',
        en: 'Combine enthusiasm, objective rationale, and a collaborative question in one smooth counteroffer.',
      },
      intro: {
        vi: 'Người mới thường sợ đàm phán sẽ làm mất offer. Thực tế, nhà tuyển dụng chuyên nghiệp kỳ vọng bạn thương lượng—miễn là bạn giữ tông giọng trân trọng và hợp tác.',
        en: 'Employers expect thoughtful negotiation when you pair genuine enthusiasm with objective rationale.',
      },
      vocab: [
        {
          en: 'counteroffer',
          ipa: '/ˈkaʊn.t̬ɚˌɔː.fɚ/',
          vi: 'đề nghị đối ứng (mức lương hoặc điều kiện bạn đề xuất lại)',
          example: 'A well-reasoned counteroffer shows you know your market value.',
          exampleVi: 'Một đề nghị đối ứng có lý lẽ rõ ràng cho thấy bạn hiểu giá trị thị trường của mình.',
        },
      ],
      patterns: [
        {
          en: 'I am thrilled about [role]. Given [rationale], would it be possible to adjust [item] to [target] so we can sign right away?',
          vi: 'Tôi rất hào hứng với [vị trí]. Dựa trên [lý do], liệu có thể điều chỉnh [hạng mục] lên [mục tiêu] để tôi ký nhận ngay không?',
        },
      ],
      pronunciation: [
        {
          sound: 'rationale /ˌræʃ.əˈnæl/',
          ipa: '/ˌræʃ.əˈnæl/',
          tip: {
            vi: 'Nhấn âm cuối NAL: rash-uh-NAL.',
            en: 'Stress NAL: rash-uh-NAL.',
          },
          example: 'rationale · counteroffer · enthusiasm',
        },
      ],
      audioLines: [
        'I am genuinely thrilled about joining your product team and working alongside Elena.',
        'Given my five years of enterprise experience and market benchmarks, would it be possible to adjust the base salary to seventy-six thousand?',
        'If we can land near that number, I am ready to sign the offer today.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập nói một lời đề nghị đối ứng 3 bước.',
          en: 'Shadow the 3-step counteroffer and record your own version.',
        },
      ],
      voicePromptEn:
        'I am genuinely excited about the role. Given my enterprise track record, would it be possible to adjust the base to seventy-six thousand so I can sign today?',
      voicePromptVi:
        'Tôi thực sự hào hứng với vị trí này. Xét bề dày kinh nghiệm doanh nghiệp của tôi, liệu có thể điều chỉnh lương cơ bản lên 76 nghìn để tôi ký nhận hôm nay không?',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill đàm phán lương & thăng tiến!',
        en: 'Day 6: Speed Drill on salary & promotion negotiations!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w212-negotiation-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Đàm phán lương, Thưởng & Lộ trình tăng cấp',
        en: 'Speed Drill: Compensation & Promotion Talks',
      },
      subtitle: {
        vi: '5 tình huống đàm phán thực tế phản xạ trong 6 giây',
        en: '5 timed prompts for anchoring, perks, and budget freezes',
      },
      goal: {
        vi: 'Phản xạ bình tĩnh, không ngập ngừng khi nói về tiền bạc và giá trị bản thân.',
        en: 'Speak calmly and persuasively about money, perks, and promotion timelines.',
      },
      intro: {
        vi: 'Luyện 5 tình huống đàm phán phổ biến nhất để giọng nói của bạn luôn vững vàng khi bước vào cuộc thương lượng thật.',
        en: 'Practice five essential negotiation prompts so your voice stays steady when discussing numbers.',
      },
      vocab: [
        {
          en: 'meet in the middle',
          ipa: '/miːt ɪn ðə ˈmɪd.əl/',
          vi: 'nhượng bộ gặp nhau ở điểm giữa hợp lý',
          example: 'Could we meet in the middle with a higher bonus and an early review?',
          exampleVi: 'Chúng ta có thể gặp nhau ở điểm giữa với mức thưởng cao hơn và kỳ đánh giá sớm không?',
        },
      ],
      patterns: [
        {
          en: 'Could we meet in the middle by combining [base] with [bonus/review]?',
          vi: 'Ta có thể gặp nhau ở điểm giữa bằng cách kết hợp [lương cơ bản] với [thưởng/đánh giá sớm] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'middle /ˈmɪd.əl/',
          ipa: '/ˈmɪd.əl/',
          tip: {
            vi: 'Đọc gọn hai âm tiết: MID-uhl.',
            en: 'Keep it crisp: MID-uhl.',
          },
          example: 'meet in the middle · wiggle room · revisit',
        },
      ],
      audioLines: [
        'Based on market benchmarks, I was hoping to see a package closer to seventy-five thousand.',
        'Could we meet in the middle with a signing bonus and a six-month review?',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill đàm phán.',
          en: 'Complete all 5 negotiation Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'Could we meet in the middle by pairing the current base offer with a four-thousand-dollar signing bonus?',
      voicePromptVi:
        'Chúng ta có thể gặp nhau ở điểm giữa bằng cách kết hợp mức lương cơ bản hiện tại với khoản thưởng ký hợp đồng 4 nghìn đô không?',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đàm phán gói đãi ngộ cùng Recruiter Rachel!',
        en: 'Day 7: Full compensation negotiation role-play!',
      },
      speedDrill: [
        {
          id: 'w212-sd1',
          questionEn: 'Anchor your salary expectation using market data and your scope.',
          questionVi: 'Đặt neo kỳ vọng lương bằng dữ liệu thị trường và phạm vi công việc.',
          responseSeconds: 6,
          modelAnswerEn: 'Based on market benchmarks and the scope I will own, I was hoping to see a base closer to seventy-five thousand.',
          hintVi: 'Dùng "market benchmarks" và "I was hoping to see...".',
        },
        {
          id: 'w212-sd2',
          questionEn: 'Base salary is capped. Ask for a signing bonus instead.',
          questionVi: 'Lương cứng đã kịch trần. Hỏi sang thưởng ký hợp đồng.',
          responseSeconds: 6,
          modelAnswerEn: 'I understand the base band is capped; would there be wiggle room for a one-time signing bonus?',
          hintVi: 'Dùng "wiggle room" và "signing bonus".',
        },
        {
          id: 'w212-sd3',
          questionEn: 'Ask your current manager to align your title and pay ahead of the budget cycle.',
          questionVi: 'Đề xuất sếp đồng bộ chức danh và lương trước chu kỳ ngân sách.',
          responseSeconds: 6,
          modelAnswerEn: 'Since I have been operating at the senior level, I would like to align my title and pay ahead of the Q4 budget cycle.',
          hintVi: 'Dùng "operating at the senior level" và "budget cycle".',
        },
        {
          id: 'w212-sd4',
          questionEn: 'Your manager cites a budget freeze. Lock in a specific follow-up date.',
          questionVi: 'Sếp báo đóng băng ngân sách. Chốt một ngày hẹn xem xét lại cụ thể.',
          responseSeconds: 6,
          modelAnswerEn: 'I understand the budget freeze; if I deliver the Q3 migration, could we put a date in October to revisit this?',
          hintVi: 'Dùng "budget freeze" và "revisit".',
        },
        {
          id: 'w212-sd5',
          questionEn: 'Close a counteroffer warmly, signaling readiness to sign.',
          questionVi: 'Chốt lời đề nghị đối ứng thật thiện chí, thể hiện sẵn sàng ký nhận.',
          responseSeconds: 5,
          modelAnswerEn: 'If we can land near that package, I am thrilled to sign the offer today.',
          hintVi: 'Thể hiện sự hào hứng và sẵn sàng ký ngay.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w212-salary-negotiation-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán gói đãi ngộ cùng Recruiter Rachel',
        en: 'Role-Play: Negotiating Your Offer with Rachel',
      },
      subtitle: {
        vi: '8 lượt từ đặt neo, xử lý trần lương đến chốt thưởng & kỳ đánh giá sớm',
        en: '8-turn offer negotiation balancing warmth and firmness',
      },
      goal: {
        vi: 'Thực hành trọn vẹn cuộc gọi đàm phán lương: bày tỏ thiện chí, nêu chuẩn thị trường, thương lượng thưởng ký hợp đồng và chốt văn bản.',
        en: 'Navigate a full offer call: express enthusiasm, anchor on benchmarks, negotiate perks, and confirm terms in writing.',
      },
      intro: {
        vi: 'Rachel vừa gửi cho bạn lời đề nghị nhận việc ở mức 68.000 USD, thấp hơn mức kỳ vọng của bạn. Hãy đàm phán khéo léo để nâng tổng gói đãi ngộ.',
        en: 'Rachel has offered $68,000, below your target. Negotiate collaboratively to improve the total package.',
      },
      vocab: [
        {
          en: 'in writing',
          ipa: '/ɪn ˈraɪ.t̬ɪŋ/',
          vi: 'bằng văn bản chính thức',
          example: 'Could we include the six-month review date in writing in the offer letter?',
          exampleVi: 'Chúng ta có thể ghi rõ ngày đánh giá sau 6 tháng bằng văn bản trong thư mời nhận việc không?',
        },
      ],
      patterns: [
        {
          en: 'Thank you for sending that over—if we can include [term] in writing, I am ready to sign.',
          vi: 'Cảm ơn bạn đã gửi đề nghị—nếu ta đưa [điều khoản] vào văn bản chính thức, tôi sẵn sàng ký ngay.',
        },
      ],
      pronunciation: [
        {
          sound: 'writing /ˈraɪ.t̬ɪŋ/',
          ipa: '/ˈraɪ.t̬ɪŋ/',
          tip: {
            vi: 'Chữ "w" câm, nhấn âm đầu RAI: RAI-ting.',
            en: 'Silent "w"; stress RAI: RAI-ting.',
          },
          example: 'in writing · total compensation · wiggle room',
        },
      ],
      audioLines: [
        'I am genuinely thrilled about the offer and the team.',
        'If we can include the six-month review criteria in writing, I am ready to sign today.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai đàm phán gói đãi ngộ với Rachel.',
          en: 'Complete the 8-turn salary negotiation role-play with Rachel.',
        },
      ],
      voicePromptEn:
        'I appreciate the offer and am excited to join; if we can include the signing bonus and six-month review in writing, I am ready to sign.',
      voicePromptVi:
        'Tôi rất trân trọng lời đề nghị và hào hứng gia nhập; nếu ta đưa khoản thưởng ký hợp đồng và kỳ đánh giá sáu tháng vào văn bản, tôi sẵn sàng ký ngay.',
      nextDayTeaser: {
        vi: 'Tuần 213: Xây dựng uy tín chuyên môn (Building Professional Credibility)!',
        en: 'Week 213: Building Professional Credibility!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc gọi đàm phán gói đãi ngộ với chuyên viên tuyển dụng Rachel sau khi nhận offer 68.000 USD.',
          en: 'Offer negotiation call with recruiter Rachel after receiving a $68,000 base salary offer.',
        },
        partnerName: 'Rachel',
        learnerRole: 'Ứng viên được mời nhận việc (Offer-Stage Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! Thanks for hopping on. We are thrilled to offer you the Senior Analyst role at sixty-eight thousand base salary.',
            vi: 'Chào bạn! Cảm ơn đã tham gia cuộc gọi. Bên mình rất vui mời bạn nhận vị trí Chuyên viên phân tích cấp cao với lương cơ bản 68 nghìn.',
          },
          {
            speaker: 'learner',
            en: 'Thank you so much, Rachel—I am genuinely excited about the team. Based on market benchmarks and my scope, I was hoping to see a base closer to seventy-five thousand.',
            vi: 'Cảm ơn Rachel rất nhiều—mình thực sự hào hứng với đội ngũ. Dựa trên chuẩn thị trường và phạm vi công việc, mình kỳ vọng mức lương cơ bản gần 75 nghìn.',
            hint: {
              vi: 'Bày tỏ hào hứng trước, rồi đặt neo bằng "market benchmarks".',
              en: 'Show enthusiasm first, then anchor with market benchmarks.',
            },
          },
          {
            speaker: 'partner',
            en: 'I hear you. Let me check—our hiring manager can stretch to seventy thousand, which is the absolute cap of this band.',
            vi: 'Mình hiểu. Để mình xem—quản lý tuyển dụng có thể nhích lên 70 nghìn, đó là mức trần tuyệt đối của khung này rồi.',
          },
          {
            speaker: 'learner',
            en: 'I appreciate you stretching to seventy. Since the base band is capped, would there be wiggle room in total compensation for a signing bonus?',
            vi: 'Mình rất trân trọng việc bạn nhích lên 70 nghìn. Vì khung lương cứng đã kịch trần, liệu tổng gói đãi ngộ có khoảng linh hoạt cho thưởng ký hợp đồng không?',
            hint: {
              vi: 'Ghi nhận thiện chí và chuyển sang "wiggle room" + "signing bonus".',
              en: 'Acknowledge the stretch and pivot to total comp / signing bonus.',
            },
          },
          {
            speaker: 'partner',
            en: 'Good question. We could offer a four-thousand-dollar signing bonus, plus a formal compensation review at six months.',
            vi: 'Câu hỏi hay đấy. Bên mình có thể tặng thưởng ký hợp đồng 4 nghìn đô, kèm kỳ đánh giá đãi ngộ chính thức sau 6 tháng.',
          },
          {
            speaker: 'learner',
            en: 'That sounds like a fair way to meet in the middle. Could we put the six-month review date and success criteria in writing in the offer letter?',
            vi: 'Nghe như một cách gặp nhau ở điểm giữa rất hợp lý. Ta có thể ghi rõ ngày đánh giá sau 6 tháng và tiêu chí thành công bằng văn bản trong thư mời không?',
            hint: {
              vi: 'Dùng "meet in the middle" và yêu cầu "in writing".',
              en: 'Acknowledge meeting in the middle and ask for written terms.',
            },
          },
          {
            speaker: 'partner',
            en: 'Yes, we can add a clear note about the October review to your offer letter today.',
            vi: 'Được nhé, bên mình có thể thêm ghi chú rõ ràng về kỳ đánh giá tháng 10 vào thư mời hôm nay.',
          },
          {
            speaker: 'learner',
            en: 'Wonderful—once that updated letter arrives, I am thrilled to sign right away. Thank you for working with me on this, Rachel!',
            vi: 'Tuyệt vời—ngay khi nhận được thư cập nhật, mình rất vui ký nhận ngay. Cảm ơn Rachel đã phối hợp hỗ trợ nhé!',
            hint: {
              vi: 'Chốt thiện chí, xác nhận sẵn sàng ký và cảm ơn.',
              en: 'Close warmly and confirm readiness to sign.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w212-c1',
          label: { vi: 'Đặt neo hợp lý bằng dữ liệu thị trường', en: 'Market-based anchoring' },
          description: {
            vi: 'Kết hợp sự hào hứng với mức chuẩn thị trường và phạm vi công việc.',
            en: 'Paired enthusiasm with market benchmarks and scope.',
          },
          maxPoints: 5,
        },
        {
          id: 'w212-c2',
          label: { vi: 'Thương lượng linh hoạt ngoài lương cứng', en: 'Creative total-comp negotiation' },
          description: {
            vi: 'Chuyển khéo sang thưởng ký hợp đồng, kỳ đánh giá sớm và chốt bằng văn bản.',
            en: 'Pivoted to signing bonus, 6-month review, and written confirmation.',
          },
          maxPoints: 5,
        },
        {
          id: 'w212-c3',
          label: { vi: 'Tông giọng hợp tác & từ vựng B2', en: 'Collaborative tone & B2 phrasing' },
          description: {
            vi: 'Giữ thái độ lịch sự, chuyên nghiệp và dùng đúng thuật ngữ đàm phán.',
            en: 'Maintained warmth and used negotiation terms naturally.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_213 = buildWeekLessons({
  weekNumber: 213,
  level: 'Level B1→B2',
  weekTitleVi: 'Xây dựng uy tín chuyên môn',
  weekTitleEn: 'Building Professional Credibility',
  days: [
    {
      dayNumber: 1,
      slug: 'w213-executive-presence-and-precision',
      title: {
        vi: 'Nói gọn, chắc & có chứng cứ: Ngôn ngữ tạo uy tín (Executive Presence)',
        en: 'Speaking with Precision & Evidence (Credibility)',
      },
      subtitle: {
        vi: 'credibility, bottom line up front, substantiate, follow through, reliable',
        en: 'Replace hedging fillers with crisp, evidence-backed statements',
      },
      goal: {
        vi: 'Loại bỏ các từ làm yếu câu nói ("I guess", "kind of") và dùng cấu trúc BLUF (Bottom Line Up Front) để tăng uy tín.',
        en: 'Replace weak fillers with Bottom Line Up Front (BLUF) framing and concrete evidence.',
      },
      intro: {
        vi: 'Uy tín chuyên môn (credibility) không đến từ việc nói nhiều—nó đến từ việc kết luận ngắn gọn ngay từ câu đầu, đưa bằng chứng xác thực và luôn giữ lời hứa (follow through).',
        en: 'Professional credibility grows when you state your conclusion upfront, back it with evidence, and consistently follow through.',
      },
      vocab: [
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'uy tín, sự đáng tin cậy về chuyên môn',
          example: 'Backing claims with real user data builds instant credibility.',
          exampleVi: 'Chứng minh nhận định bằng dữ liệu người dùng thật tạo uy tín ngay lập tức.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh bằng bằng chứng hoặc số liệu cụ thể',
          example: 'Can you substantiate that forecast with last quarter’s conversion rates?',
          exampleVi: 'Bạn có thể chứng minh dự báo đó bằng tỷ lệ chuyển đổi quý trước không?',
        },
        {
          en: 'follow through',
          ipa: '/ˈfɑː.loʊ θruː/',
          vi: 'làm tới cùng đúng như đã cam kết',
          example: 'Her habit of following through on small promises earned leadership’s trust.',
          exampleVi: 'Thói quen làm tới cùng cả những lời hứa nhỏ giúp cô ấy có được niềm tin của lãnh đạo.',
        },
      ],
      patterns: [
        {
          en: 'The bottom line is [conclusion]; this is substantiated by [evidence], so I recommend [action].',
          vi: 'Điểm mấu chốt là [kết luận]; điều này được chứng minh bởi [bằng chứng], nên tôi đề xuất [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: {
            vi: 'Nhấn âm hai STAN: suhb-STAN-shee-ayt.',
            en: 'Stress STAN: suhb-STAN-shee-ayt.',
          },
          example: 'substantiate · credibility · follow through',
        },
      ],
      audioLines: [
        'The bottom line is that we should delay the rollout by one week.',
        'That recommendation is substantiated by three hundred failed checkout tests on mobile.',
        'I will follow through with a daily bug-fix tracker until we hit ninety-nine percent stability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập nói lại một đề xuất của bạn theo cấu trúc BLUF.',
          en: 'Listen and restate one recommendation using Bottom Line Up Front.',
        },
      ],
      voicePromptEn:
        'The bottom line is that we need one extra week for mobile QA, substantiated by three hundred test errors.',
      voicePromptVi:
        'Điểm mấu chốt là chúng ta cần thêm một tuần kiểm thử trên di động, được chứng minh bởi ba trăm lỗi thử nghiệm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nói "Tôi chưa biết" một cách chuyên nghiệp mà không mất uy tín!',
        en: 'Day 2: Saying "I don’t know yet" without losing credibility!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w213-owning-unknowns-calmly',
      title: {
        vi: 'Trả lời "Tôi chưa rõ" một cách bản lĩnh và đáng tin cậy',
        en: 'Saying "I Don’t Know Yet" Without Losing Trust',
      },
      subtitle: {
        vi: 'verify, get back to you, ballpark, speculate, commit to a time',
        en: 'Protect credibility by never guessing facts in front of stakeholders',
      },
      goal: {
        vi: 'Nghe hiểu cách từ chối đoán mò khi bị hỏi số liệu bất ngờ và hẹn giờ phản hồi chính xác.',
        en: 'Avoid guessing under pressure and commit to a clear time to return with verified facts.',
      },
      intro: {
        vi: 'Đoán đại một con số sai sẽ phá hủy uy tín nhanh hơn bất cứ điều gì. Ở trình độ B2, câu trả lời thông minh là: "Tôi chưa có số chính xác ngay lúc này—để tôi kiểm tra và gửi lại trước 3 giờ chiều."',
        en: 'Guessing a wrong number destroys trust. Strong leaders say what they know, state what they will verify, and give a firm deadline.',
      },
      vocab: [
        {
          en: 'speculate',
          ipa: '/ˈspek.jə.leɪt/',
          vi: 'suy đoán thiếu căn cứ',
          example: 'Rather than speculate on server costs, let me pull the exact invoice.',
          exampleVi: 'Thay vì suy đoán chi phí máy chủ, để tôi trích xuất hóa đơn chính xác.',
        },
        {
          en: 'ballpark',
          ipa: '/ˈbɔːl.pɑːrk/',
          vi: 'con số ước lượng sơ bộ (cần nói rõ đây chỉ là ước lượng)',
          example: 'I can give you a ballpark figure now and confirm the exact total by four.',
          exampleVi: 'Tôi có thể đưa con số ước lượng sơ bộ ngay và xác nhận tổng chính xác trước 4 giờ.',
        },
      ],
      patterns: [
        {
          en: 'Rather than speculate, let me verify [the exact figure] and get back to you by [specific time].',
          vi: 'Thay vì suy đoán, để tôi kiểm tra lại [con số chính xác] và phản hồi bạn trước [giờ cụ thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/',
          ipa: '/ˈspek.jə.leɪt/',
          tip: {
            vi: 'Nhấn âm đầu SPEK: SPEK-yuh-layt.',
            en: 'Stress SPEK: SPEK-yuh-layt.',
          },
          example: 'speculate · verify · ballpark',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'VP of Sales',
          text: 'Do you happen to know the exact churn rate for our European tier last month?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'I do not have the verified European breakdown in front of me. Rather than speculate, let me pull the exact figure and get back to you by two p.m.',
        },
        {
          speaker: 'A',
          speakerLabel: 'VP of Sales',
          text: 'Appreciate that—accuracy matters more than speed here. Do you have a rough ballpark in the meantime?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'Ballpark is around three percent, and I will confirm the exact decimal right after this call.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I do not have the verified figure in front of me; rather than speculate, let me check and get back to you by two p.m.',
      voicePromptVi:
        'Tôi chưa có số liệu đã xác minh ngay trước mặt; thay vì suy đoán, để tôi kiểm tra và phản hồi bạn trước 2 giờ chiều.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phản biện sếp hoặc khách hàng dựa trên dữ liệu mà vẫn giữ hòa khí!',
        en: 'Day 3: Pushing back on senior stakeholders with data!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w213d2-q1',
            question: {
              vi: 'Phó chủ tịch Kinh doanh hỏi Huy về số liệu nào?',
              en: 'What metric did the VP of Sales ask Huy for?',
            },
            options: [
              'Last month’s European churn rate',
              'Annual office rent',
              'Next year’s hiring budget',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tỷ lệ rời bỏ (churn rate) của nhóm khách hàng châu Âu tháng trước.',
              en: 'The exact churn rate for the European tier last month.',
            },
          },
          {
            id: 'w213d2-q2',
            question: {
              vi: 'Huy xử lý thế nào khi chưa có số chính xác?',
              en: 'How did Huy handle not having the exact number?',
            },
            options: [
              'Invented a number confidently',
              'Declined to speculate and promised the verified figure by 2 p.m.',
              'Blamed the data team',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Từ chối suy đoán và hẹn gửi số liệu chính xác trước 2 giờ chiều.',
              en: 'He declined to speculate and promised to verify by 2 p.m.',
            },
          },
          {
            id: 'w213d2-q3',
            question: {
              vi: 'Con số ước lượng sơ bộ (ballpark) Huy nêu là bao nhiêu?',
              en: 'What ballpark figure did Huy share?',
            },
            options: ['Around 3%', 'Around 30%', 'Around 0.1%'],
            correctIndex: 0,
            explanation: {
              vi: 'Khoảng 3% và sẽ xác nhận số lẻ chính xác ngay sau cuộc gọi.',
              en: 'Around three percent.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w213-diplomatic-pushback',
      title: {
        vi: 'Phản biện lịch sự khi cấp trên đưa ra yêu cầu thiếu thực tế',
        en: 'Diplomatic Pushback on Unrealistic Requests',
      },
      subtitle: {
        vi: 'push back, feasibility, trade-off, alternative path, align on',
        en: 'Say "no" to unrealistic timelines by offering workable options',
      },
      goal: {
        vi: 'Nghe hiểu cách phản biện một yêu cầu gấp của cấp trên bằng cách trình bày rõ các phương án đánh đổi.',
        en: 'Push back diplomatically on unrealistic requests by framing clear options and trade-offs.',
      },
      intro: {
        vi: 'Luôn gật đầu "Vâng, làm được hết" rồi trễ hẹn là cách nhanh nhất làm mất uy tín. Người có bản lĩnh B2 nói: "Để kịp thứ Sáu, ta có hai phương án..."',
        en: 'Saying yes to impossible deadlines destroys credibility. Protect trust by offering two realistic options instead.',
      },
      vocab: [
        {
          en: 'push back',
          ipa: '/pʊʃ bæk/',
          vi: 'phản biện, từ chối khéo một yêu cầu chưa hợp lý',
          example: 'Learning when to push back respectfully is vital for senior roles.',
          exampleVi: 'Biết khi nào nên phản biện lịch sự là kỹ năng thiết yếu ở vị trí cấp cao.',
        },
        {
          en: 'feasibility',
          ipa: '/ˌfiː.zəˈbɪl.ə.t̬i/',
          vi: 'tính khả thi về mặt thực tế',
          example: 'Let us check the technical feasibility before promising a launch date.',
          exampleVi: 'Hãy kiểm tra tính khả thi kỹ thuật trước khi hứa ngày ra mắt.',
        },
      ],
      patterns: [
        {
          en: 'To hit [Friday’s deadline] without sacrificing quality, we have two realistic options: [Option A] or [Option B]. Which do you prefer?',
          vi: 'Để kịp [hạn thứ Sáu] mà không hy sinh chất lượng, ta có hai phương án khả thi: [Phương án A] hoặc [Phương án B]. Anh/chị ưu tiên hướng nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'feasibility /ˌfiː.zəˈbɪl.ə.t̬i/',
          ipa: '/ˌfiː.zəˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn chính âm BIL: fee-zuh-BIL-uh-tee.',
            en: 'Primary stress on BIL: fee-zuh-BIL-uh-tee.',
          },
          example: 'feasibility · push back · quality',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Director',
          text: 'Can your team ship all five new dashboard widgets by Wednesday?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'I want to be upfront about feasibility: shipping all five by Wednesday risks skipping proper QA.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Director',
          text: 'Hmm, we definitely cannot afford broken charts in front of the board.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'To protect quality, we can either ship the top two widgets by Wednesday and the rest next Monday, or move the full launch to Friday.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'To hit Wednesday without sacrificing quality, we can either ship the top two widgets first or move the full launch to Friday.',
      voicePromptVi:
        'Để kịp thứ Tư mà không ảnh hưởng chất lượng, ta có thể phát hành hai tiện ích quan trọng nhất trước hoặc dời toàn bộ sang thứ Sáu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Chia sẻ góc nhìn chuyên môn trong cuộc họp cấp cao!',
        en: 'Day 4: Contributing strategic insights in senior meetings!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w213d3-q1',
            question: {
              vi: 'Giám đốc yêu cầu nhóm của Huy làm gì?',
              en: 'What did the Director ask Huy’s team to do?',
            },
            options: [
              'Ship all five new widgets by Wednesday',
              'Delete the dashboard',
              'Hire five new engineers',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Phát hành cả 5 tiện ích bảng điều khiển mới trước thứ Tư.',
              en: 'Ship all five new dashboard widgets by Wednesday.',
            },
          },
          {
            id: 'w213d3-q2',
            question: {
              vi: 'Huy cảnh báo rủi ro gì nếu cố làm cả 5 trong 2 ngày?',
              en: 'What risk did Huy flag?',
            },
            options: ['Higher travel costs', 'Skipping proper QA', 'Running out of coffee'],
            correctIndex: 1,
            explanation: {
              vi: 'Nguy cơ phải bỏ qua khâu kiểm thử chất lượng (QA) kỹ lưỡng.',
              en: 'Risking skipping proper QA.',
            },
          },
          {
            id: 'w213d3-q3',
            question: {
              vi: 'Huy đưa ra hai phương án nào?',
              en: 'What two options did Huy offer?',
            },
            options: [
              'Ship top 2 by Wednesday or full launch on Friday',
              'Cancel the board meeting or quit',
              'Work without QA or outsource everything',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Phát hành 2 tiện ích quan trọng nhất vào thứ Tư và phần còn lại thứ Hai, hoặc dời toàn bộ sang thứ Sáu.',
              en: 'Top two by Wednesday and rest Monday, or full launch Friday.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w213-speaking-up-in-senior-rooms',
      title: {
        vi: 'Góp ý chiến lược trong phòng họp nhiều lãnh đạo',
        en: 'Speaking Up Strategically in Senior Meetings',
      },
      subtitle: {
        vi: 'build on, zoom out, long-term risk, second-order effect',
        en: 'Add high-value perspective without rambling',
      },
      goal: {
        vi: 'Nghe hiểu cách nối tiếp ý kiến người khác ("build on") và mở rộng góc nhìn hệ thống ("zoom out") trong họp cấp cao.',
        en: 'Build on others’ points and zoom out to highlight second-order impacts concisely.',
      },
      intro: {
        vi: 'Trong phòng họp có nhiều lãnh đạo, bạn không cần nói dài để chứng tỏ mình giỏi. Một câu nói nối ý thông minh và chỉ ra hệ quả dài hạn ("second-order effect") đủ giúp bạn nổi bật.',
        en: 'In senior rooms, one concise comment that zooms out to long-term impact carries more weight than a five-minute monologue.',
      },
      vocab: [
        {
          en: 'zoom out',
          ipa: '/zuːm aʊt/',
          vi: 'nhìn rộng ra bức tranh toàn cảnh',
          example: 'If we zoom out for a moment, how does this affect Q4 retention?',
          exampleVi: 'Nếu nhìn rộng ra bức tranh toàn cảnh một chút, điều này ảnh hưởng thế nào đến tỷ lệ giữ chân quý 4?',
        },
        {
          en: 'second-order effect',
          ipa: '/ˌsek.ənd ˈɔːr.dɚ ɪˈfekt/',
          vi: 'hệ quả dây chuyền cấp hai (hệ quả gián tiếp về sau)',
          example: 'Cutting support hours creates a second-order effect on renewal rates.',
          exampleVi: 'Cắt giảm giờ hỗ trợ sẽ tạo ra hệ quả dây chuyền lên tỷ lệ gia hạn hợp đồng.',
        },
      ],
      patterns: [
        {
          en: 'Building on [Name]’s point, if we zoom out, there is a second-order effect on [area] we should factor in.',
          vi: 'Tiếp nối ý của [Tên], nếu nhìn rộng ra bức tranh chung, có một hệ quả dây chuyền lên [mảng] mà ta nên tính đến.',
        },
      ],
      pronunciation: [
        {
          sound: 'effect /ɪˈfekt/',
          ipa: '/ɪˈfekt/',
          tip: {
            vi: 'Nhấn âm hai FECT: ih-FEKT.',
            en: 'Stress FECT: ih-FEKT.',
          },
          example: 'second-order effect · zoom out · build on',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'CFO',
          text: 'Reducing onboarding calls from two to one would save the support team ten hours a week.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'Building on that, if we zoom out, there is a second-order effect we should factor in: accounts that skip the second check-in churn twice as fast.',
        },
        {
          speaker: 'A',
          speakerLabel: 'CFO',
          text: 'Good catch. Is there a lighter way to keep that second touchpoint?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Huy',
          text: 'Yes—we can replace the live call with an automated check-in video and only call accounts that flag a blocker.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Building on that point, if we zoom out, there is a second-order effect on customer retention we should factor in.',
      voicePromptVi:
        'Tiếp nối ý đó, nếu nhìn rộng ra bức tranh toàn cảnh, có một hệ quả dây chuyền lên tỷ lệ giữ chân khách hàng mà ta nên tính đến.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bí quyết giữ uy tín qua việc "Follow Through" sau cuộc họp!',
        en: 'Day 5: Building trust through crisp post-meeting follow-through!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w213d4-q1',
            question: {
              vi: 'CFO đề xuất cắt giảm cuộc gọi hội nhập để làm gì?',
              en: 'Why did the CFO suggest cutting onboarding calls?',
            },
            options: [
              'To save the support team 10 hours a week',
              'Because customers hated calls',
              'To close the support team',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tiết kiệm cho nhóm hỗ trợ 10 giờ mỗi tuần.',
              en: 'To save the support team ten hours a week.',
            },
          },
          {
            id: 'w213d4-q2',
            question: {
              vi: 'Huy chỉ ra hệ quả dây chuyền (second-order effect) nào?',
              en: 'What second-order effect did Huy point out?',
            },
            options: [
              'Accounts skipping the second check-in churn twice as fast',
              'Support staff will quit',
              'Video software costs more',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Khách hàng bỏ qua buổi rà soát thứ hai có tỷ lệ rời bỏ cao gấp đôi.',
              en: 'Accounts that skip the second check-in churn twice as fast.',
            },
          },
          {
            id: 'w213d4-q3',
            question: {
              vi: 'Huy đề xuất giải pháp cân bằng nào?',
              en: 'What balanced solution did Huy propose?',
            },
            options: [
              'Automated check-in video and calling only accounts with blockers',
              'Keeping all live calls as before',
              'Sending paper letters',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Gửi video hướng dẫn tự động và chỉ gọi cho tài khoản báo vướng mắc.',
              en: 'An automated check-in video and calling only accounts that flag a blocker.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w213-closing-the-loop-habit',
      title: {
        vi: 'Khép vòng cam kết (Close the Loop) để trở thành người đáng tin nhất nhóm',
        en: 'Closing the Loop: The Habit That Cements Credibility',
      },
      subtitle: {
        vi: 'close the loop, owner, ETA, proactive update',
        en: 'Follow up before anyone has to ask you for a status update',
      },
      goal: {
        vi: 'Thực hành ngôn ngữ cập nhật chủ động (proactive update) trước khi người khác phải nhắn tin hỏi thăm tiến độ.',
        en: 'Deliver proactive status updates that close the loop before stakeholders chase you.',
      },
      intro: {
        vi: 'Nếu sếp phải hỏi "Việc hôm trước tới đâu rồi em?", bạn đã mất một phần uy tín. Chủ động "close the loop" đúng giờ hẹn là thói quen vàng của nhân sự cấp cao.',
        en: 'Never make stakeholders chase you for updates. Closing the loop proactively proves reliability.',
      },
      vocab: [
        {
          en: 'close the loop',
          ipa: '/kloʊz ðə luːp/',
          vi: 'khép lại vòng trao đổi bằng kết quả hoặc xác nhận cuối cùng',
          example: 'Just closing the loop on the European churn figure—it came in at 2.8%.',
          exampleVi: 'Mình nhắn khép lại thông tin về tỷ lệ rời bỏ châu Âu nhé—con số chính xác là 2,8%.',
        },
      ],
      patterns: [
        {
          en: 'Just closing the loop on [item] as promised: [verified result], and our next step is [action].',
          vi: 'Xin gửi cập nhật khép lại [nội dung] đúng như đã hẹn: [kết quả xác minh], và bước tiếp theo là [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'proactive /ˌproʊˈæk.tɪv/',
          ipa: '/ˌproʊˈæk.tɪv/',
          tip: {
            vi: 'Nhấn chính âm AC: proh-AK-tiv.',
            en: 'Stress AC: proh-AK-tiv.',
          },
          example: 'proactive · close the loop · verified',
        },
      ],
      audioLines: [
        'Just closing the loop on the European churn figure as promised—it came in at two-point-eight percent.',
        'I have added the breakdown to our shared folder and flagged the top two risk accounts.',
        'Let me know if you need any extra context before tomorrow’s board call.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập nói một tin nhắn cập nhật khép vòng cam kết.',
          en: 'Listen and practice a proactive loop-closing update.',
        },
      ],
      voicePromptEn:
        'Just closing the loop on the European churn figure as promised—it came in at two-point-eight percent, and the breakdown is in our shared folder.',
      voicePromptVi:
        'Xin gửi cập nhật khép lại số liệu châu Âu đúng như đã hẹn—tỷ lệ là 2,8% và bảng chi tiết đã nằm trong thư mục chung.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill xây dựng uy tín chuyên môn!',
        en: 'Day 6: Speed Drill on executive credibility!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w213-credibility-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: BLUF, Từ chối đoán mò & Phản biện dữ liệu',
        en: 'Speed Drill: Credibility Under Scrutiny',
      },
      subtitle: {
        vi: '5 tình huống giữ vững uy tín trong 6 giây',
        en: '5 timed prompts for BLUF, unknowns, pushback, and closing the loop',
      },
      goal: {
        vi: 'Phản xạ dứt khoát, không vòng vo khi đối mặt với câu hỏi khó từ lãnh đạo.',
        en: 'Respond concisely without hedging when questioned by senior leaders.',
      },
      intro: {
        vi: 'Luyện 5 tình huống thử thách uy tín để giọng điệu của bạn luôn điềm tĩnh, chính xác và đáng tin.',
        en: 'Practice five high-stakes credibility prompts to keep your delivery calm and authoritative.',
      },
      vocab: [
        {
          en: 'upfront',
          ipa: '/ˌʌpˈfrʌnt/',
          vi: 'thẳng thắn ngay từ đầu',
          example: 'I want to be upfront about the timeline risk.',
          exampleVi: 'Tôi muốn nói thẳng thắn ngay từ đầu về rủi ro tiến độ.',
        },
      ],
      patterns: [
        {
          en: 'I want to be upfront about [risk] so we can decide early.',
          vi: 'Tôi muốn thẳng thắn ngay từ đầu về [rủi ro] để ta quyết định sớm.',
        },
      ],
      pronunciation: [
        {
          sound: 'upfront /ˌʌpˈfrʌnt/',
          ipa: '/ˌʌpˈfrʌnt/',
          tip: {
            vi: 'Nhấn âm hai FRONT: uhp-FRUNT.',
            en: 'Stress FRONT: uhp-FRUNT.',
          },
          example: 'upfront · substantiate · speculate',
        },
      ],
      audioLines: [
        'The bottom line is that we need one extra week, substantiated by test data.',
        'Rather than speculate, let me verify and get back to you by two.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill uy tín chuyên môn.',
          en: 'Complete all 5 credibility Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'I want to be upfront about the timeline risk so we can choose between phased delivery or a Friday launch.',
      voicePromptVi:
        'Tôi muốn thẳng thắn ngay từ đầu về rủi ro tiến độ để ta chọn giữa giao theo giai đoạn hoặc phát hành vào thứ Sáu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp chiến lược cấp cao bảo vệ uy tín!',
        en: 'Day 7: Senior executive review role-play!',
      },
      speedDrill: [
        {
          id: 'w213-sd1',
          questionEn: 'Deliver a recommendation using Bottom Line Up Front plus evidence.',
          questionVi: 'Đưa ra đề xuất theo cấu trúc kết luận trước kèm bằng chứng.',
          responseSeconds: 6,
          modelAnswerEn: 'The bottom line is we should delay one week, substantiated by three hundred mobile checkout errors.',
          hintVi: 'Dùng "The bottom line is..., substantiated by...".',
        },
        {
          id: 'w213-sd2',
          questionEn: 'An executive asks for a figure you do not have memorized. Respond without guessing.',
          questionVi: 'Lãnh đạo hỏi một con số bạn chưa nhớ chính xác. Trả lời không đoán mò.',
          responseSeconds: 6,
          modelAnswerEn: 'Rather than speculate, let me verify the exact figure and get back to you by two p.m.',
          hintVi: 'Dùng "Rather than speculate..." và hẹn giờ cụ thể.',
        },
        {
          id: 'w213-sd3',
          questionEn: 'Push back on an unrealistic Wednesday deadline with two clear options.',
          questionVi: 'Phản biện lịch giao thứ Tư bất khả thi bằng 2 phương án rõ ràng.',
          responseSeconds: 6,
          modelAnswerEn: 'To protect quality, we can either ship the top two items Wednesday or move the full launch to Friday.',
          hintVi: 'Dùng "To protect quality, we can either... or...".',
        },
        {
          id: 'w213-sd4',
          questionEn: 'Zoom out in a meeting to flag a hidden second-order effect.',
          questionVi: 'Mở rộng góc nhìn trong cuộc họp để chỉ ra hệ quả dây chuyền.',
          responseSeconds: 6,
          modelAnswerEn: 'Building on that, if we zoom out, cutting that check-in creates a second-order effect on retention.',
          hintVi: 'Dùng "zoom out" và "second-order effect".',
        },
        {
          id: 'w213-sd5',
          questionEn: 'Send a crisp follow-up closing the loop on a promised number.',
          questionVi: 'Nhắn cập nhật ngắn gọn khép lại vòng cam kết số liệu đã hứa.',
          responseSeconds: 5,
          modelAnswerEn: 'Just closing the loop as promised—the verified churn rate came in at two-point-eight percent.',
          hintVi: 'Dùng "Just closing the loop as promised...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w213-executive-credibility-roleplay',
      title: {
        vi: 'Nhập vai: Họp rà soát chiến lược cùng Phó Giám đốc Tom',
        en: 'Role-Play: Executive Review with VP Tom',
      },
      subtitle: {
        vi: '8 lượt trình bày BLUF, từ chối đoán mò, phản biện lịch & chỉ ra hệ quả dài hạn',
        en: '8-turn executive room scenario testing poise and precision',
      },
      goal: {
        vi: 'Giữ vững uy tín chuyên môn trước Phó Giám đốc Tom trong cuộc họp nhiều áp lực.',
        en: 'Maintain executive credibility under scrutiny from VP Tom.',
      },
      intro: {
        vi: 'Tom là Phó Giám đốc đặt câu hỏi rất nhanh và gắt về tiến độ ra mắt sản phẩm. Hãy bình tĩnh dùng BLUF, số liệu xác thực và phương án đánh đổi.',
        en: 'VP Tom challenges timelines and numbers rapidly. Stay composed with BLUF, verified facts, and clear options.',
      },
      vocab: [
        {
          en: 'poise',
          ipa: '/pɔɪz/',
          vi: 'phong thái điềm tĩnh, tự tin dưới áp lực',
          example: 'She answered every tough board question with remarkable poise.',
          exampleVi: 'Cô ấy trả lời mọi câu hỏi hóc búa của hội đồng với phong thái điềm tĩnh đáng nể.',
        },
      ],
      patterns: [
        {
          en: 'I appreciate the urgency; here is what the data substantiates.',
          vi: 'Tôi hiểu tính cấp bách; đây là điều dữ liệu chứng minh.',
        },
      ],
      pronunciation: [
        {
          sound: 'poise /pɔɪz/',
          ipa: '/pɔɪz/',
          tip: {
            vi: 'Đọc tròn nguyên âm đôi /ɔɪ/ và âm cuối /z/: POIZ.',
            en: 'Clear /ɔɪ/ diphthong ending in /z/: POIZ.',
          },
          example: 'poise · substantiate · credibility',
        },
      ],
      audioLines: [
        'I appreciate the urgency; rather than speculate, I will verify that figure by two p.m.',
        'If we zoom out, there is a second-order effect on retention we should factor in.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai họp chiến lược cùng VP Tom.',
          en: 'Complete the 8-turn executive review role-play with VP Tom.',
        },
      ],
      voicePromptEn:
        'I appreciate the urgency; to protect quality, we can either ship the core features Wednesday or move the full rollout to Friday.',
      voicePromptVi:
        'Tôi hiểu tính cấp bách; để bảo vệ chất lượng, ta có thể phát hành các tính năng cốt lõi vào thứ Tư hoặc dời toàn bộ sang thứ Sáu.',
      nextDayTeaser: {
        vi: 'Tuần 214: Dẫn dắt buổi nhìn lại dự án (Leading Retrospectives)!',
        en: 'Week 214: Leading Retrospectives!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp rà soát chiến lược trước giờ ra mắt với Phó Giám đốc Tom.',
          en: 'Pre-launch executive review meeting with VP Tom.',
        },
        partnerName: 'Tom',
        learnerRole: 'Trưởng nhóm Sản phẩm (Product Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us get straight to it—are we ready to launch the new checkout flow this Wednesday?',
            vi: 'Vào thẳng vấn đề nhé—ta đã sẵn sàng ra mắt luồng thanh toán mới vào thứ Tư này chưa?',
          },
          {
            speaker: 'learner',
            en: 'The bottom line is that we recommend delaying the full launch by two days to Friday, substantiated by forty unresolved mobile test errors.',
            vi: 'Điểm mấu chốt là chúng tôi đề xuất dời ngày ra mắt toàn bộ thêm hai ngày sang thứ Sáu, được chứng minh bởi 40 lỗi thử nghiệm di động chưa xử lý xong.',
            hint: {
              vi: 'Dùng BLUF ("The bottom line is...") kèm bằng chứng ("substantiated by...").',
              en: 'Lead with BLUF and substantiate with test data.',
            },
          },
          {
            speaker: 'partner',
            en: 'Friday is tight for marketing. Do you know the exact percentage of our users on mobile right now?',
            vi: 'Thứ Sáu hơi gấp cho bên marketing. Bạn có biết chính xác bao nhiêu phần trăm người dùng đang dùng di động hiện tại không?',
          },
          {
            speaker: 'learner',
            en: 'Ballpark is around sixty-five percent; rather than speculate on the exact decimal, let me verify and close the loop with you by two p.m.',
            vi: 'Ước lượng sơ bộ khoảng 65%; thay vì suy đoán số lẻ chính xác, để tôi kiểm tra và nhắn khép lại với anh trước 2 giờ chiều.',
            hint: {
              vi: 'Nêu "ballpark", từ chối "speculate" và hẹn giờ "close the loop".',
              en: 'Give a ballpark, decline to speculate, and set a 2 p.m. follow-up.',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough. Still, could we just ship everything Wednesday and patch mobile bugs later?',
            vi: 'Hợp lý. Nhưng liệu ta cứ phát hành hết vào thứ Tư rồi vá lỗi di động sau được không?',
          },
          {
            speaker: 'learner',
            en: 'I want to be upfront about feasibility: if we zoom out, broken mobile checkouts create a second-order effect on paid ad ROI and user trust.',
            vi: 'Tôi muốn thẳng thắn về tính khả thi: nếu nhìn rộng ra, lỗi thanh toán di động sẽ tạo hệ quả dây chuyền lên hiệu quả quảng cáo trả phí và niềm tin người dùng.',
            hint: {
              vi: 'Phản biện lịch sự bằng "upfront", "zoom out" và "second-order effect".',
              en: 'Push back using feasibility, zoom out, and second-order effect.',
            },
          },
          {
            speaker: 'partner',
            en: 'True, we cannot burn ad spend. What is the cleanest compromise?',
            vi: 'Đúng, ta không thể đốt tiền quảng cáo. Phương án dung hòa gọn nhất là gì?',
          },
          {
            speaker: 'learner',
            en: 'We can ship desktop on Wednesday for marketing’s announcement and roll out mobile on Friday once QA passes. I will follow through with a daily tracker.',
            vi: 'Ta có thể ra mắt bản máy tính vào thứ Tư cho chiến dịch marketing và phát hành di động vào thứ Sáu ngay khi qua QA. Tôi sẽ theo sát với bảng cập nhật hằng ngày.',
            hint: {
              vi: 'Đưa phương án tách giai đoạn rõ ràng và cam kết "follow through".',
              en: 'Propose the phased option and commit to follow-through.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w213-c1',
          label: { vi: 'Trình bày BLUF có bằng chứng xác thực', en: 'BLUF & evidence-backed precision' },
          description: {
            vi: 'Đi thẳng vào kết luận và chứng minh bằng số liệu cụ thể.',
            en: 'Stated the bottom line upfront and substantiated with metrics.',
          },
          maxPoints: 5,
        },
        {
          id: 'w213-c2',
          label: { vi: 'Không đoán mò & phản biện hợp tác', en: 'Verified facts & diplomatic pushback' },
          description: {
            vi: 'Tách bạch ước lượng với số chính xác và chỉ ra hệ quả dài hạn khi phản biện.',
            en: 'Avoided speculation and framed pushback around second-order effects.',
          },
          maxPoints: 5,
        },
        {
          id: 'w213-c3',
          label: { vi: 'Phong thái & từ vựng B2 đáng tin cậy', en: 'Executive poise & B2 vocabulary' },
          description: {
            vi: 'Dùng mượt "substantiate", "speculate", "zoom out", "close the loop", "follow through".',
            en: 'Delivered with calm poise and accurate B2 phrasing.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_214 = buildWeekLessons({
  weekNumber: 214,
  level: 'Level B1→B2',
  weekTitleVi: 'Dẫn dắt buổi nhìn lại dự án',
  weekTitleEn: 'Leading Retrospectives',
  days: [
    {
      dayNumber: 1,
      slug: 'w214-blame-free-retro-framing',
      title: {
        vi: 'Mở đầu buổi Retrospective: An toàn tâm lý & Không đổ lỗi',
        en: 'Setting a Blame-Free Retrospective Tone',
      },
      subtitle: {
        vi: 'retrospective, blame-free, ground rules, systemic, candid',
        en: 'Frame post-project reviews around processes rather than finger-pointing',
      },
      goal: {
        vi: 'Mở đầu buổi nhìn lại dự án (retrospective) bằng bộ quy tắc an toàn để mọi người dám nói thật.',
        en: 'Open a retrospective with clear ground rules that invite candid feedback without blame.',
      },
      intro: {
        vi: 'Buổi nhìn lại dự án (retrospective) thất bại khi biến thành cuộc đấu tố tìm người có lỗi. Người điều phối B2 thiết lập khung "blame-free": tập trung vào quy trình và bài học tương lai.',
        en: 'A retrospective fails if people feel blamed. Good facilitators set blame-free ground rules focused on systems, not individuals.',
      },
      vocab: [
        {
          en: 'retrospective',
          ipa: '/ˌret.rəˈspek.tɪv/',
          vi: 'buổi họp nhìn lại sau khi kết thúc dự án hoặc giai đoạn',
          example: 'Let us run a thirty-minute retrospective while the launch is still fresh.',
          exampleVi: 'Hãy tổ chức buổi nhìn lại 30 phút khi ký ức về đợt ra mắt vẫn còn mới.',
        },
        {
          en: 'blame-free',
          ipa: '/ˈbleɪm friː/',
          vi: 'không đổ lỗi cá nhân',
          example: 'A blame-free culture encourages honest post-mortems.',
          exampleVi: 'Văn hóa không đổ lỗi khuyến khích các buổi rút kinh nghiệm trung thực.',
        },
        {
          en: 'candid',
          ipa: '/ˈkæn.dɪd/',
          vi: 'thẳng thắn, chân thành',
          example: 'Thank you for sharing such candid reflections today.',
          exampleVi: 'Cảm ơn mọi người đã chia sẻ những góc nhìn thẳng thắn hôm nay.',
        },
      ],
      patterns: [
        {
          en: 'Today’s retrospective is a blame-free space—we are here to examine [our process], not point fingers at [individuals].',
          vi: 'Buổi nhìn lại hôm nay là không gian không đổ lỗi—chúng ta ở đây để xem xét [quy trình], không phải chỉ trích [cá nhân].',
        },
      ],
      pronunciation: [
        {
          sound: 'retrospective /ˌret.rəˈspek.tɪv/',
          ipa: '/ˌret.rəˈspek.tɪv/',
          tip: {
            vi: 'Nhấn chính âm SPEK: ret-ruh-SPEK-tiv.',
            en: 'Primary stress on SPEK: ret-ruh-SPEK-tiv.',
          },
          example: 'retrospective · blame-free · candid',
        },
      ],
      audioLines: [
        'Welcome everyone to our Q3 launch retrospective—thank you for making time while the lessons are fresh.',
        'One ground rule upfront: this is a blame-free space focused on improving our process, not pointing fingers.',
        'Let us start with what went well before diving into friction points.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập mở đầu một buổi retrospective trong 20 giây.',
          en: 'Listen and practice a 20-second blame-free retro opening.',
        },
      ],
      voicePromptEn:
        'Welcome to our launch retrospective. One ground rule upfront: this is a blame-free space focused on fixing processes, not pointing fingers.',
      voicePromptVi:
        'Chào mừng mọi người đến buổi nhìn lại đợt ra mắt. Một quy tắc đầu tiên: đây là không gian không đổ lỗi, tập trung cải thiện quy trình chứ không chỉ trích cá nhân.',
      nextDayTeaser: {
        vi: 'Ngày 2: Khuyến khích người ít nói chia sẻ & điều tiết người nói quá nhiều!',
        en: 'Day 2: Drawing out quiet voices and balancing discussion!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w214-balancing-voices-in-retro',
      title: {
        vi: 'Điều phối công bằng: Mời người ít nói & Hạ nhiệt căng thẳng',
        en: 'Balancing Voices & De-escalating Tension',
      },
      subtitle: {
        vi: 'silent reflection, chime in, step back, reframe',
        en: 'Ensure every role is heard without letting one voice dominate',
      },
      goal: {
        vi: 'Nghe hiểu cách điều phối khi một người nói quá nhiều hoặc hai nhóm bắt đầu tranh cãi gay gắt.',
        en: 'Invite quieter teammates to chime in and reframe tense comments constructively.',
      },
      intro: {
        vi: 'Trong buổi retro, người hướng ngoại thường chiếm sóng, còn đội kỹ thuật hay QA lại im lặng. Người điều phối B2 biết dùng "silent brainstorming" và mời đúng người đúng lúc.',
        en: 'Loud voices can drown out quiet insights. Use silent brainstorming and gentle prompts to include everyone.',
      },
      vocab: [
        {
          en: 'chime in',
          ipa: '/tʃaɪm ɪn/',
          vi: 'tham gia góp ý vào cuộc thảo luận',
          example: 'I would love for our QA team to chime in on how testing felt.',
          exampleVi: 'Tôi rất muốn nhóm kiểm thử góp ý xem giai đoạn test vừa rồi thế nào.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'diễn đạt lại theo hướng xây dựng hơn',
          example: 'Let me reframe that frustration as a workflow question we can solve.',
          exampleVi: 'Để tôi diễn đạt lại nỗi bức xúc đó thành một câu hỏi quy trình mà ta có thể giải quyết.',
        },
      ],
      patterns: [
        {
          en: 'Let us pause for a moment so [quiet group] can chime in—how did [step] look from your side?',
          vi: 'Ta dừng một nhịp để [nhóm ít nói] góp ý nhé—[bước đó] nhìn từ phía các bạn thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'reframe /ˌriːˈfreɪm/',
          ipa: '/ˌriːˈfreɪm/',
          tip: {
            vi: 'Nhấn âm hai FRAME: ree-FRAYM.',
            en: 'Stress FRAME: ree-FRAYM.',
          },
          example: 'reframe · chime in · tension',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sam (Sales)',
          text: 'Honestly, engineering changed the pricing page twice without telling us, which made our demos look messy.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh (Facilitator)',
          text: 'Thanks for being candid, Sam. Let me reframe that into a process question: where did our handoff notification break down?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sam (Sales)',
          text: 'Probably in Slack—updates got buried in the main channel.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh (Facilitator)',
          text: 'Helpful insight. Before we brainstorm fixes, let us hear from QA—Mai, would you like to chime in from your side?',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và hoàn thành 3 câu quiz.',
          en: 'Listen and complete the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'Let me reframe that into a process question: where did our notification break down, and would QA like to chime in?',
      voicePromptVi:
        'Để mình diễn đạt lại thành câu hỏi quy trình: khâu thông báo bị đứt ở đâu, và nhóm kiểm thử có muốn góp ý thêm từ phía các bạn không?',
      nextDayTeaser: {
        vi: 'Ngày 3: Tổng hợp các điểm nghẽn lặp lại & chọn 2 hành động ưu tiên!',
        en: 'Day 3: Grouping friction points and picking top action items!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w214d2-q1',
            question: {
              vi: 'Sam phàn nàn về vấn đề gì?',
              en: 'What frustrated Sam?',
            },
            options: [
              'Engineering changed the pricing page without telling sales',
              'The meeting room was too cold',
              'Demos were canceled',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đội kỹ thuật đổi trang giá hai lần mà không báo cho đội sales.',
              en: 'Engineering changed the pricing page twice without notifying sales.',
            },
          },
          {
            id: 'w214d2-q2',
            question: {
              vi: 'Linh đã hạ nhiệt và điều hướng ý kiến của Sam thế nào?',
              en: 'How did Linh reframe Sam’s comment?',
            },
            options: [
              'Told Sam to stop complaining',
              'Reframed it into where the handoff notification broke down',
              'Changed the subject to lunch',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Diễn đạt lại thành câu hỏi quy trình: khâu thông báo bàn giao bị đứt ở đâu.',
              en: 'Reframed it into where the handoff notification broke down.',
            },
          },
          {
            id: 'w214d2-q3',
            question: {
              vi: 'Linh mời ai phát biểu tiếp theo?',
              en: 'Whom did Linh invite to chime in next?',
            },
            options: ['Mai from QA', 'The CEO', 'An external vendor'],
            correctIndex: 0,
            explanation: {
              vi: 'Linh mời Mai bên đội kiểm thử (QA) chia sẻ góc nhìn.',
              en: 'Mai from QA.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w214-prioritizing-action-items',
      title: {
        vi: 'Chuyển góp ý thành Hành động cụ thể (Action Items có chủ sở hữu)',
        en: 'Turning Retro Insights into Owned Action Items',
      },
      subtitle: {
        vi: 'action item, owner, root cause, quick win, accountability',
        en: 'Avoid "retro fatigue" by committing to 2 concrete owners and dates',
      },
      goal: {
        vi: 'Nghe hiểu cách nhóm họp gom ý kiến, chọn 2 hành động khả thi nhất và gắn tên người phụ trách + hạn chót.',
        en: 'Distill a long list of issues into two owned action items with clear deadlines.',
      },
      intro: {
        vi: 'Lý do khiến mọi người chán họp retro ("retro fatigue") là nói rất hay nhưng không ai làm. Nguyên tắc B2: Chỉ chọn tối đa 2 hành động ưu tiên, mỗi hành động phải có 1 người chịu trách nhiệm (owner) và ngày hoàn thành.',
        en: 'Teams get retro fatigue when nothing changes afterward. Pick at most two high-impact actions, each with one owner and a due date.',
      },
      vocab: [
        {
          en: 'quick win',
          ipa: '/kwɪk wɪn/',
          vi: 'cải tiến nhỏ dễ làm ngay nhưng thấy hiệu quả liền',
          example: 'Creating a dedicated release-updates channel is an easy quick win.',
          exampleVi: 'Tạo một kênh riêng cho cập nhật phát hành là một cải tiến nhỏ hiệu quả ngay.',
        },
        {
          en: 'retro fatigue',
          ipa: '/ˈret.roʊ fəˈtiːɡ/',
          vi: 'sự chán nản vì họp nhìn lại mãi mà không có gì thay đổi',
          example: 'Following through on two concrete items prevents retro fatigue.',
          exampleVi: 'Thực hiện tới cùng hai đầu việc cụ thể giúp tránh sự chán nản họp nhìn lại.',
        },
      ],
      patterns: [
        {
          en: 'Rather than listing ten wishes, let us commit to two owned action items—who can own [Action 1] by [date]?',
          vi: 'Thay vì liệt kê mười điều ước, ta chốt hai hành động có người phụ trách nhé—ai có thể nhận [Hành động 1] trước [ngày]?',
        },
      ],
      pronunciation: [
        {
          sound: 'fatigue /fəˈtiːɡ/',
          ipa: '/fəˈtiːɡ/',
          tip: {
            vi: 'Nhấn âm hai TIGUE (/ˈtiːɡ/): fuh-TEEG.',
            en: 'Stress TIGUE: fuh-TEEG.',
          },
          example: 'fatigue · quick win · owner',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Linh (Facilitator)',
          text: 'We have great themes here, yet trying to fix eight things at once usually causes retro fatigue.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sam',
          text: 'Agreed. Creating a dedicated release-alerts channel looks like an easy quick win.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Linh (Facilitator)',
          text: 'Love it. Who is willing to own setting up that channel and pinning our rules by Friday?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Sam',
          text: 'I can own that by Thursday afternoon and share the link with both teams.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và trả lời 3 câu quiz.',
          en: 'Listen and answer the 3 quiz questions.',
        },
      ],
      voicePromptEn:
        'Rather than trying to fix eight things at once, let us commit to two owned action items—who can own this quick win by Friday?',
      voicePromptVi:
        'Thay vì cố sửa tám thứ cùng lúc, ta chốt hai hành động có người phụ trách nhé—ai có thể nhận cải tiến nhanh này trước thứ Sáu?',
      nextDayTeaser: {
        vi: 'Ngày 4: Kết thúc buổi retro bằng lời ghi nhận & theo dõi sau 2 tuần!',
        en: 'Day 4: Closing with appreciation & 2-week follow-up!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w214d3-q1',
            question: {
              vi: 'Vì sao Linh không muốn sửa cả 8 vấn đề cùng lúc?',
              en: 'Why did Linh avoid fixing eight things at once?',
            },
            options: [
              'It usually causes retro fatigue and nothing gets done',
              'The meeting room was booked',
              'Only one problem mattered',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Cố sửa 8 thứ cùng lúc thường gây chán nản (retro fatigue) và không đi đến đâu.',
              en: 'Trying to fix eight things at once causes retro fatigue.',
            },
          },
          {
            id: 'w214d3-q2',
            question: {
              vi: 'Cải tiến nhanh (quick win) họ chọn là gì?',
              en: 'What quick win did they choose?',
            },
            options: [
              'A dedicated release-alerts channel',
              'Banning Slack',
              'Hiring a new manager',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tạo kênh thông báo phát hành riêng.',
              en: 'Creating a dedicated release-alerts channel.',
            },
          },
          {
            id: 'w214d3-q3',
            question: {
              vi: 'Ai nhận trách nhiệm làm việc đó và hạn khi nào?',
              en: 'Who took ownership and by when?',
            },
            options: [
              'Sam, by Thursday afternoon',
              'Linh, next month',
              'Nobody volunteered',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Sam nhận làm xong trước chiều thứ Năm.',
              en: 'Sam, by Thursday afternoon.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w214-closing-retro-and-follow-up',
      title: {
        vi: 'Khép lại buổi Retro: Ghi nhận đóng góp & Hẹn kiểm tra tiến độ',
        en: 'Closing a Retro with Recognition & Accountability',
      },
      subtitle: {
        vi: 'shout-out, wrap up, revisit in two weeks, momentum',
        en: 'End on a motivating note while locking in follow-up dates',
      },
      goal: {
        vi: 'Nghe hiểu cách kết thúc buổi nhìn lại bằng lời cảm ơn đồng đội ("shout-out") và chốt lịch rà soát hành động sau 2 tuần.',
        en: 'Close a retrospective by inviting peer shout-outs and scheduling a two-week action check.',
      },
      intro: {
        vi: 'Đừng kết thúc buổi retro trong không khí nặng nề vì chỉ toàn nói về lỗi. Dành 3 phút cuối cho "shout-outs" (lời cảm ơn đồng đội) và chốt lịch kiểm tra lại 2 hành động đã cam kết.',
        en: 'End every retrospective with peer shout-outs and a calendar check-in two weeks later to verify progress.',
      },
      vocab: [
        {
          en: 'shout-out',
          ipa: '/ˈʃaʊt.aʊt/',
          vi: 'lời khen ngợi, ghi nhận công khai dành cho đồng nghiệp',
          example: 'Before we wrap up, I want to give a shout-out to Mai for catching that mobile bug.',
          exampleVi: 'Trước khi kết thúc, mình muốn gửi lời cảm ơn công khai tới Mai vì đã bắt được lỗi di động đó.',
        },
      ],
      patterns: [
        {
          en: 'Before we wrap up, let us do a quick round of shout-outs, and we will revisit these two actions in [two weeks].',
          vi: 'Trước khi kết thúc, ta dành một vòng cảm ơn đồng đội nhé, và mình sẽ kiểm tra lại hai hành động này sau [hai tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'shout-out /ˈʃaʊt.aʊt/',
          ipa: '/ˈʃaʊt.aʊt/',
          tip: {
            vi: 'Đọc rõ âm /ʃ/ đầu và nối sang "out": SHOW-towt.',
            en: 'Clear /ʃ/ and link into "out": SHOW-towt.',
          },
          example: 'shout-out · wrap up · revisit',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Linh (Facilitator)',
          text: 'Before we wrap up, does anyone have a quick shout-out for a teammate who helped during launch week?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Mai',
          text: 'Big shout-out to Sam for jumping onto customer calls at short notice!',
        },
        {
          speaker: 'A',
          speakerLabel: 'Linh (Facilitator)',
          text: 'Awesome. I will post our two owned actions in Slack and revisit them at our stand-up in two weeks.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Mai',
          text: 'Thanks for keeping this super focused, Linh!',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Before we wrap up, let us do a quick round of shout-outs, and I will revisit our two owned action items in two weeks.',
      voicePromptVi:
        'Trước khi kết thúc, ta dành một vòng cảm ơn đồng đội nhé, và mình sẽ kiểm tra lại hai hành động đã phân công sau hai tuần nữa.',
      nextDayTeaser: {
        vi: 'Ngày 5: Khung 4 bước dẫn dắt một buổi Retrospective 30 phút!',
        en: 'Day 5: The 4-step 30-minute Retrospective playbook!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w214d4-q1',
            question: {
              vi: 'Linh mời mọi người làm gì trước khi kết thúc?',
              en: 'What did Linh invite before wrapping up?',
            },
            options: ['A shout-out for teammates', 'A two-hour exam', 'Budget cuts'],
            correctIndex: 0,
            explanation: {
              vi: 'Gửi lời khen ngợi/cảm ơn (shout-out) tới đồng đội đã hỗ trợ.',
              en: 'A quick shout-out for a teammate.',
            },
          },
          {
            id: 'w214d4-q2',
            question: {
              vi: 'Mai gửi lời cảm ơn tới ai?',
              en: 'Whom did Mai give a shout-out to?',
            },
            options: ['Sam', 'Tom', 'Herself'],
            correctIndex: 0,
            explanation: {
              vi: 'Mai cảm ơn Sam vì đã hỗ trợ các cuộc gọi khách hàng gấp.',
              en: 'Sam, for jumping onto customer calls at short notice.',
            },
          },
          {
            id: 'w214d4-q3',
            question: {
              vi: 'Linh sẽ kiểm tra lại hai hành động đã chốt khi nào?',
              en: 'When will Linh revisit the two action items?',
            },
            options: ['In two weeks', 'Next year', 'Never'],
            correctIndex: 0,
            explanation: {
              vi: 'Tại buổi họp nhanh sau hai tuần.',
              en: 'At their stand-up in two weeks.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w214-30-minute-retro-playbook',
      title: {
        vi: 'Kịch bản dẫn dắt buổi Retro 30 phút: Mở – Nghe – Chốt – Ghi nhận',
        en: 'The 30-Minute Retrospective Facilitation Playbook',
      },
      subtitle: {
        vi: 'timebox, silent brainstorm, prioritize, close the loop',
        en: 'Run focused retros that stay on time and drive real change',
      },
      goal: {
        vi: 'Nắm trọn bộ câu chuyển tiếp 4 chặng để tự tin điều phối bất kỳ buổi retrospective nào bằng tiếng Anh.',
        en: 'Master the 4-stage transition phrases to facilitate any English retrospective smoothly.',
      },
      intro: {
        vi: 'Khi bạn cầm trịch buổi họp nhìn lại, các câu chuyển tiếp rõ ràng ("timebox", "let us cluster") giúp cả nhóm cảm thấy thời gian của họ được tôn trọng.',
        en: 'Crisp facilitation transitions keep discussions focused and respect everyone’s calendar.',
      },
      vocab: [
        {
          en: 'timebox',
          ipa: '/ˈtaɪm.bɑːks/',
          vi: 'giới hạn khung thời gian cố định cho từng phần',
          example: 'Let us timebox this topic to five minutes so we have time for actions.',
          exampleVi: 'Hãy giới hạn chủ đề này trong năm phút để còn thời gian chốt hành động.',
        },
      ],
      patterns: [
        {
          en: 'Let us timebox [phase] to [minutes] before we cluster themes and assign owners.',
          vi: 'Hãy giới hạn [phần này] trong [số phút] trước khi nhóm các chủ đề và phân công người phụ trách.',
        },
      ],
      pronunciation: [
        {
          sound: 'timebox /ˈtaɪm.bɑːks/',
          ipa: '/ˈtaɪm.bɑːks/',
          tip: {
            vi: 'Nhấn âm đầu TIME: TIME-boks.',
            en: 'Stress TIME: TIME-boks.',
          },
          example: 'timebox · cluster · assign',
        },
      ],
      audioLines: [
        'First, let us timebox five minutes of silent reflection on what went well and what caused friction.',
        'Next, I will cluster similar notes so we can pick our top two action items.',
        'Finally, let us assign an owner and deadline to each item before sharing shout-outs.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu chuyển tiếp và tập dẫn dắt thử theo đúng trình tự.',
          en: 'Listen and practice the 3 facilitation transitions.',
        },
      ],
      voicePromptEn:
        'Let us timebox five minutes for silent reflection, then cluster similar themes and assign an owner to our top two actions.',
      voicePromptVi:
        'Hãy giới hạn năm phút tự suy ngẫm, sau đó nhóm các ý giống nhau và phân công người phụ trách cho hai hành động ưu tiên nhất.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill điều phối buổi nhìn lại dự án!',
        en: 'Day 6: Speed Drill on leading retrospectives!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w214-retro-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Điều phối Retrospective chuyên nghiệp',
        en: 'Speed Drill: Facilitating Retrospectives',
      },
      subtitle: {
        vi: '5 tình huống giữ không khí an toàn, điều tiết và chốt hành động trong 6 giây',
        en: '5 timed facilitation prompts for blame-free, action-driven retros',
      },
      goal: {
        vi: 'Phản xạ nhanh khi cần đặt quy tắc không đổ lỗi, hạ nhiệt tranh luận hoặc chốt người phụ trách.',
        en: 'Respond swiftly when setting ground rules, reframing tension, or assigning owners.',
      },
      intro: {
        vi: 'Luyện 5 câu điều phối cốt lõi để bạn làm chủ mọi buổi họp nhìn lại dự án.',
        en: 'Practice five core facilitation moves to lead any retrospective with confidence.',
      },
      vocab: [
        {
          en: 'point fingers',
          ipa: '/pɔɪnt ˈfɪŋ.ɡɚz/',
          vi: 'chỉ trích, đổ lỗi cho nhau',
          example: 'We are here to fix the system, not point fingers.',
          exampleVi: 'Chúng ta ở đây để sửa hệ thống, không phải để đổ lỗi cho nhau.',
        },
      ],
      patterns: [
        {
          en: 'Let us focus on the workflow rather than pointing fingers.',
          vi: 'Hãy tập trung vào quy trình làm việc thay vì đổ lỗi cho nhau.',
        },
      ],
      pronunciation: [
        {
          sound: 'fingers /ˈfɪŋ.ɡɚz/',
          ipa: '/ˈfɪŋ.ɡɚz/',
          tip: {
            vi: 'Đọc rõ âm /ŋɡ/ ở giữa: FING-gerz.',
            en: 'Clear /ŋɡ/ in the middle: FING-gerz.',
          },
          example: 'point fingers · timebox · chime in',
        },
      ],
      audioLines: [
        'This is a blame-free space focused on processes, not pointing fingers.',
        'Who is willing to own this quick win by Friday?',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill điều phối.',
          en: 'Complete all 5 facilitation Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'This is a blame-free space—let us focus on fixing the workflow rather than pointing fingers.',
      voicePromptVi:
        'Đây là không gian không đổ lỗi—hãy tập trung sửa quy trình làm việc thay vì chỉ trích nhau.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai dẫn dắt buổi Retrospective sau đợt ra mắt!',
        en: 'Day 7: Full Retrospective Facilitation Role-Play!',
      },
      speedDrill: [
        {
          id: 'w214-sd1',
          questionEn: 'Open a retrospective by setting a blame-free ground rule.',
          questionVi: 'Mở đầu buổi nhìn lại bằng quy tắc không đổ lỗi.',
          responseSeconds: 5,
          modelAnswerEn: 'Welcome everyone—this retro is a blame-free space focused on improving our process, not pointing fingers.',
          hintVi: 'Dùng "blame-free space" và "pointing fingers".',
        },
        {
          id: 'w214-sd2',
          questionEn: 'A teammate sounds frustrated at another team. Reframe it into a process question.',
          questionVi: 'Đồng nghiệp bực bội với nhóm khác. Diễn đạt lại thành câu hỏi quy trình.',
          responseSeconds: 6,
          modelAnswerEn: 'Thanks for being candid; let me reframe that into a process question: where did our handoff break down?',
          hintVi: 'Dùng "candid" và "reframe".',
        },
        {
          id: 'w214-sd3',
          questionEn: 'Invite a quiet QA engineer to share their perspective.',
          questionVi: 'Mời một kỹ sư QA ít nói chia sẻ góc nhìn.',
          responseSeconds: 5,
          modelAnswerEn: 'Let us pause for a moment so QA can chime in—how did testing look from your side?',
          hintVi: 'Dùng "chime in".',
        },
        {
          id: 'w214-sd4',
          questionEn: 'Ask who can take ownership of a chosen quick win by Friday.',
          questionVi: 'Hỏi ai nhận phụ trách cải tiến nhanh vừa chọn trước thứ Sáu.',
          responseSeconds: 5,
          modelAnswerEn: 'To avoid retro fatigue, who can own this quick win and share it by Friday?',
          hintVi: 'Dùng "retro fatigue" và "quick win".',
        },
        {
          id: 'w214-sd5',
          questionEn: 'Close the meeting with shout-outs and a two-week follow-up.',
          questionVi: 'Kết thúc buổi họp bằng lời cảm ơn đồng đội và hẹn kiểm tra sau 2 tuần.',
          responseSeconds: 5,
          modelAnswerEn: 'Before we wrap up, let us do quick shout-outs, and we will revisit these actions in two weeks.',
          hintVi: 'Dùng "shout-outs" và "revisit".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w214-leading-retro-roleplay',
      title: {
        vi: 'Nhập vai: Dẫn dắt buổi Retrospective cùng Sam',
        en: 'Role-Play: Leading a Project Retro with Sam',
      },
      subtitle: {
        vi: '8 lượt từ mở đầu không đổ lỗi, hạ nhiệt, chốt hành động đến shout-out',
        en: '8-turn facilitation scenario after a rocky launch',
      },
      goal: {
        vi: 'Điều phối trọn vẹn buổi nhìn lại dự án: giữ an toàn tâm lý, chuyển bức xúc thành giải pháp và phân công rõ ràng.',
        en: 'Facilitate a full retrospective: maintain safety, reframe tension, assign owned actions, and close warmly.',
      },
      intro: {
        vi: 'Đợt ra mắt vừa rồi khá trắc trở và Sam đang hơi căng thẳng. Hãy dẫn dắt buổi họp thật điềm tĩnh để biến phàn nàn thành cải tiến.',
        en: 'Last week’s launch was bumpy and Sam is frustrated. Guide the conversation calmly from venting to owned solutions.',
      },
      vocab: [
        {
          en: 'friction point',
          ipa: '/ˈfrɪk.ʃən pɔɪnt/',
          vi: 'điểm gây ma sát, vướng mắc trong phối hợp',
          example: 'Identifying the top friction point saved us hours next sprint.',
          exampleVi: 'Xác định đúng điểm vướng mắc chính giúp ta tiết kiệm nhiều giờ ở giai đoạn sau.',
        },
      ],
      patterns: [
        {
          en: 'Let us isolate the friction point and agree on one quick win.',
          vi: 'Hãy tách riêng điểm vướng mắc đó và thống nhất một cải tiến nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'friction /ˈfrɪk.ʃən/',
          ipa: '/ˈfrɪk.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu FRIC: FRIK-shuhn.',
            en: 'Stress FRIC: FRIK-shuhn.',
          },
          example: 'friction point · blame-free · shout-out',
        },
      ],
      audioLines: [
        'Let us isolate the friction point in our handoff and pick one quick win.',
        'Thanks for owning that action item—we will revisit it in two weeks.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai điều phối buổi retrospective với Sam.',
          en: 'Complete the 8-turn retrospective facilitation role-play with Sam.',
        },
      ],
      voicePromptEn:
        'Let us keep this a blame-free space and reframe that friction point into one quick win with a clear owner.',
      voicePromptVi:
        'Hãy giữ đây là không gian không đổ lỗi và chuyển điểm vướng mắc đó thành một cải tiến nhanh có người phụ trách rõ ràng.',
      nextDayTeaser: {
        vi: 'Tuần 215: Kết nối tại hội thảo quốc tế (Networking at International Conferences)!',
        en: 'Week 215: Networking at International Conferences!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn là Người điều phối (Facilitator) dẫn dắt buổi Retrospective sau đợt ra mắt với Sam.',
          en: 'You are facilitating a post-launch retrospective with teammate Sam.',
        },
        partnerName: 'Sam',
        learnerRole: 'Người điều phối họp (Retro Facilitator)',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey, thanks for setting up this retro—last week’s launch was pretty chaotic.',
            vi: 'Chào bạn, cảm ơn đã tổ chức buổi nhìn lại này—đợt ra mắt tuần trước khá hỗn loạn.',
          },
          {
            speaker: 'learner',
            en: 'Glad we are talking while it is fresh. One ground rule upfront: this is a blame-free space focused on improving our process, not pointing fingers.',
            vi: 'Rất vui ta trao đổi khi mọi thứ còn mới. Một quy tắc đầu tiên: đây là không gian không đổ lỗi, tập trung cải thiện quy trình chứ không chỉ trích cá nhân.',
            hint: {
              vi: 'Đặt quy tắc "blame-free space" và "not pointing fingers".',
              en: 'Set the blame-free ground rule upfront.',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough. Still, engineering changed the pricing page twice without telling sales, which threw off my demos.',
            vi: 'Hợp lý. Nhưng đội kỹ thuật đã đổi trang giá hai lần mà không báo sales, làm hỏng buổi demo của mình.',
          },
          {
            speaker: 'learner',
            en: 'Thanks for being candid, Sam. Let me reframe that friction point as a process question: where did our handoff notification break down?',
            vi: 'Cảm ơn Sam đã thẳng thắn. Để mình diễn đạt lại điểm vướng mắc đó thành câu hỏi quy trình: khâu thông báo bàn giao bị đứt ở đâu?',
            hint: {
              vi: 'Dùng "candid", "reframe" và "friction point".',
              en: 'Reframe his frustration into a process question.',
            },
          },
          {
            speaker: 'partner',
            en: 'Updates got buried in our huge general Slack channel. Also, QA never got a chance to speak earlier.',
            vi: 'Thông báo bị trôi trong kênh Slack chung quá đông. Với lại lúc nãy đội QA cũng chưa có dịp nói.',
          },
          {
            speaker: 'learner',
            en: 'Good catch—let us pause so QA can chime in too. Afterward, to avoid retro fatigue, let us pick just one quick win—like a dedicated release channel. Who can own that?',
            vi: 'Phát hiện rất hay—ta dừng chút để QA góp ý nhé. Sau đó, để tránh chán họp retro, ta chọn một cải tiến nhanh—như kênh thông báo phát hành riêng. Ai nhận việc này được?',
            hint: {
              vi: 'Mời QA "chime in" + tránh "retro fatigue" + hỏi người nhận "quick win".',
              en: 'Invite QA to chime in, avoid retro fatigue, and ask for an owner.',
            },
          },
          {
            speaker: 'partner',
            en: 'I can own setting up the release channel by Thursday afternoon!',
            vi: 'Mình có thể nhận lập kênh phát hành đó trước chiều thứ Năm!',
          },
          {
            speaker: 'learner',
            en: 'Awesome, thank you for owning that. Before we wrap up, let us share quick shout-outs, and we will revisit this in two weeks.',
            vi: 'Tuyệt vời, cảm ơn bạn đã nhận trách nhiệm. Trước khi kết thúc, ta dành vài lời cảm ơn đồng đội nhé, và sẽ kiểm tra lại sau hai tuần.',
            hint: {
              vi: 'Ghi nhận người nhận việc + "shout-outs" + hẹn "revisit" sau 2 tuần.',
              en: 'Confirm ownership, invite shout-outs, and set a 2-week check.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w214-c1',
          label: { vi: 'Thiết lập an toàn tâm lý & hạ nhiệt căng thẳng', en: 'Blame-free safety & reframing' },
          description: {
            vi: 'Đặt quy tắc không đổ lỗi và diễn đạt lại bức xúc thành câu hỏi quy trình.',
            en: 'Set blame-free ground rules and reframed complaints constructively.',
          },
          maxPoints: 5,
        },
        {
          id: 'w214-c2',
          label: { vi: 'Điều phối công bằng & chốt hành động có chủ sở hữu', en: 'Balanced voices & owned actions' },
          description: {
            vi: 'Mời nhóm ít nói góp ý và chốt cải tiến nhanh kèm người phụ trách + hạn chót.',
            en: 'Invited QA to chime in and assigned a quick win with a deadline.',
          },
          maxPoints: 5,
        },
        {
          id: 'w214-c3',
          label: { vi: 'Từ vựng điều phối chuẩn B2', en: 'B2 facilitation vocabulary' },
          description: {
            vi: 'Dùng mượt "blame-free", "reframe", "chime in", "retro fatigue", "shout-out".',
            en: 'Used facilitation terms naturally and fluently.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_215 = buildWeekLessons({
  weekNumber: 215,
  level: 'Level B1→B2',
  weekTitleVi: 'Kết nối tại hội thảo quốc tế',
  weekTitleEn: 'Networking at International Conferences',
  days: [
    {
      dayNumber: 1,
      slug: 'w215-breaking-the-ice-at-conferences',
      title: {
        vi: 'Bắt chuyện tự nhiên tại hội thảo (Không sáo rỗng, không bán hàng lộ liễu)',
        en: 'Natural Conference Icebreakers Beyond Small Talk',
      },
      subtitle: {
        vi: 'icebreaker, keynote, take away, mingle, common interest',
        en: 'Start engaging conversations around sessions and shared industry themes',
      },
      goal: {
        vi: 'Mở đầu cuộc trò chuyện với người lạ tại hội thảo quốc tế một cách tự nhiên bằng cách bình luận về phiên chia sẻ vừa nghe.',
        en: 'Start effortless conversations at conferences using session takeaways instead of stiff scripts.',
      },
      intro: {
        vi: 'Ở hội thảo quốc tế, câu hỏi "What do you do?" ngay giây đầu tiên dễ gây gượng gạo. Cách mở lời B2 tự nhiên nhất là chia sẻ một ý hay từ bài diễn thuyết vừa nghe ("keynote") và hỏi góc nhìn của đối phương.',
        en: 'Skip stiff elevator pitches at the coffee table. Bond over a keynote takeaway first, then ask what brought them to the event.',
      },
      vocab: [
        {
          en: 'keynote',
          ipa: '/ˈkiː.noʊt/',
          vi: 'bài phát biểu chính quan trọng nhất của hội thảo',
          example: 'Did you catch the opening keynote on AI governance?',
          exampleVi: 'Bạn có kịp nghe bài phát biểu chính mở màn về quản trị AI không?',
        },
        {
          en: 'resonate with',
          ipa: '/ˈrez.ə.neɪt wɪð/',
          vi: 'tạo sự đồng cảm, chạm đúng điều mình đang quan tâm',
          example: 'That point about cross-team trust really resonated with me.',
          exampleVi: 'Ý về niềm tin liên phòng ban đó thực sự chạm đúng điều tôi quan tâm.',
        },
        {
          en: 'elevator pitch',
          ipa: '/ˈel.ə.veɪ.t̬ɚ pɪtʃ/',
          vi: 'phần tự giới thiệu ngắn gọn trong 20–30 giây',
          example: 'Keep your elevator pitch conversational rather than robotic.',
          exampleVi: 'Hãy giữ phần tự giới thiệu ngắn theo kiểu trò chuyện tự nhiên thay vì học thuộc lòng.',
        },
      ],
      patterns: [
        {
          en: 'That point about [topic] really resonated with me—what has your experience been on your team?',
          vi: 'Ý về [chủ đề] đó thực sự rất đúng với trải nghiệm của tôi—ở nhóm bạn thì chuyện đó diễn ra thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈrez.ə.neɪt/',
          tip: {
            vi: 'Nhấn âm đầu REZ: REZ-uh-nayt.',
            en: 'Stress REZ: REZ-uh-nayt.',
          },
          example: 'resonate · keynote · elevator pitch',
        },
      ],
      audioLines: [
        'That opening keynote on hybrid leadership really resonated with me—especially the part about async updates.',
        'I am Minh, by the way; I lead product operations for a fintech team in Ho Chi Minh City.',
        'What brought you to the summit this year?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu mẫu và tập một câu mở đầu bắt chuyện tại hội thảo.',
          en: 'Listen and practice a natural conference icebreaker.',
        },
      ],
      voicePromptEn:
        'That keynote point about async updates really resonated with me. I am Minh, by the way—what brought you to the conference?',
      voicePromptVi:
        'Ý trong bài phát biểu chính về cập nhật bất đồng bộ thực sự rất chạm đúng điều mình quan tâm. Nhân tiện mình là Minh—điều gì đưa bạn tới hội thảo lần này?',
      nextDayTeaser: {
        vi: 'Ngày 2: Tự giới thiệu giá trị bản thân trong 20 giây & lắng nghe chủ động!',
        en: 'Day 2: Sharing a conversational 20-second intro & active listening!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w215-conversational-20-second-intro',
      title: {
        vi: 'Giới thiệu bản thân 20 giây hấp dẫn & Chuyển tiếp khéo',
        en: 'A Conversational 20-Second Intro & Active Listening',
      },
      subtitle: {
        vi: 'who I help, problem I solve, spark curiosity, follow-up question',
        en: 'Describe your work in plain outcomes rather than dry job titles',
      },
      goal: {
        vi: 'Nghe hiểu cách giới thiệu công việc bằng vấn đề bạn giải quyết thay vì chỉ đọc chức danh khô khan.',
        en: 'Describe your role through real-world impact rather than jargon-heavy titles.',
      },
      intro: {
        vi: 'Thay vì nói "Tôi là Senior Operations Specialist", hãy nói: "Tôi giúp các nhóm kỹ thuật và kinh doanh phối hợp mượt mà hơn khi mở rộng quy mô." Người nghe sẽ lập tức tò mò hỏi tiếp.',
        en: 'Job titles rarely spark conversation; stating the problem you solve invites genuine curiosity.',
      },
      vocab: [
        {
          en: 'jargon',
          ipa: '/ˈdʒɑːr.ɡən/',
          vi: 'thuật ngữ chuyên ngành khó hiểu với người ngoài',
          example: 'Avoid heavy jargon when networking across different industries.',
          exampleVi: 'Tránh dùng quá nhiều thuật ngữ chuyên ngành khi kết nối với người khác lĩnh vực.',
        },
        {
          en: 'spark curiosity',
          ipa: '/spɑːrk ˌkjʊr.iˈɑː.sə.t̬i/',
          vi: 'khơi gợi sự tò mò muốn hỏi tiếp',
          example: 'Framing your work around a real problem sparks curiosity.',
          exampleVi: 'Mô tả công việc xoay quanh một vấn đề thực tế giúp khơi gợi sự tò mò.',
        },
      ],
      patterns: [
        {
          en: 'I work in [field]—basically, I help [audience] solve [problem] without [pain point].',
          vi: 'Mình làm trong mảng [lĩnh vực]—nói đơn giản là mình giúp [đối tượng] giải quyết [vấn đề] mà không bị [khó khăn].',
        },
      ],
      pronunciation: [
        {
          sound: 'curiosity /ˌkjʊr.iˈɑː.sə.t̬i/',
          ipa: '/ˌkjʊr.iˈɑː.sə.t̬i/',
          tip: {
            vi: 'Nhấn chính âm OS (/ˈɑː/): kyoor-ee-OS-uh-tee.',
            en: 'Primary stress on OS: kyoor-ee-OS-uh-tee.',
          },
          example: 'curiosity · jargon · resonate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'Nice to meet you, Minh! So what kind of work do you focus on in Ho Chi Minh City?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'I work in fintech operations—basically, I help product and support teams launch new features without overwhelming customer service.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'Oh, we struggle with that exact handoff in Singapore! How do you usually bridge those two teams?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'We run a short readiness checklist two weeks before launch. What does your team in Singapore focus on?',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại giữa Priya và Minh rồi làm quiz 3 câu.',
          en: 'Listen to Priya and Minh and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I work in operations—basically, I help product and support teams launch new features without overwhelming customer service.',
      voicePromptVi:
        'Mình làm mảng vận hành—nói đơn giản là giúp đội sản phẩm và hỗ trợ ra mắt tính năng mới mà không làm quá tải bộ phận chăm sóc khách hàng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thoát khỏi một cuộc trò chuyện lịch sự để tiếp tục kết nối!',
        en: 'Day 3: Exiting a conference conversation gracefully!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w215d2-q1',
            question: {
              vi: 'Minh mô tả công việc của mình thế nào?',
              en: 'How did Minh describe his work?',
            },
            options: [
              'Helping product and support teams launch without overwhelming service',
              'Writing legal contracts',
              'Managing office snacks',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Giúp đội sản phẩm và hỗ trợ ra mắt tính năng mà không làm quá tải chăm sóc khách hàng.',
              en: 'Helping product and support teams launch without overwhelming customer service.',
            },
          },
          {
            id: 'w215d2-q2',
            question: {
              vi: 'Priya phản ứng thế nào?',
              en: 'How did Priya react?',
            },
            options: [
              'She said her team in Singapore struggles with the exact same handoff',
              'She walked away silently',
              'She did not understand him',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Priya nói nhóm cô ấy ở Singapore cũng gặp đúng vấn đề bàn giao đó.',
              en: 'She said her team in Singapore struggles with that exact handoff.',
            },
          },
          {
            id: 'w215d2-q3',
            question: {
              vi: 'Minh nhắc tới giải pháp ngắn gọn nào?',
              en: 'What brief solution did Minh mention?',
            },
            options: [
              'A short readiness checklist two weeks before launch',
              'Hiring fifty interns',
              'Canceling launches',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Bảng kiểm tra mức độ sẵn sàng trước khi ra mắt hai tuần.',
              en: 'A short readiness checklist two weeks before launch.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w215-graceful-exit-and-linkedin',
      title: {
        vi: 'Rời cuộc trò chuyện khéo léo & Xin kết nối LinkedIn đúng lúc',
        en: 'Exiting Gracefully & Exchanging Contacts',
      },
      subtitle: {
        vi: 'excuse myself, keep in touch, connect on LinkedIn, mingle',
        en: 'Wrap up a great chat politely without awkwardness',
      },
      goal: {
        vi: 'Nghe hiểu cách kết thúc cuộc trò chuyện sau 5–10 phút để đi nghe phiên tiếp theo hoặc gặp thêm người mới một cách lịch sự.',
        en: 'End a networking chat warmly, exchange contacts, and move on without awkwardness.',
      },
      intro: {
        vi: 'Nhiều người bị mắc kẹt 40 phút với một người chỉ vì không biết cách chào tạm biệt. Ở trình độ B2, bạn khen cuộc trò chuyện, xin kết nối LinkedIn và nêu lý do lịch sự để di chuyển.',
        en: 'Do not get stuck in one spot all afternoon. Praise the chat, suggest connecting on LinkedIn, and excuse yourself politely.',
      },
      vocab: [
        {
          en: 'excuse oneself',
          ipa: '/ɪkˈskjuːz wʌnˈself/',
          vi: 'xin phép rời đi một cách lịch sự',
          example: 'I should excuse myself before the next panel starts.',
          exampleVi: 'Tôi xin phép đi trước khi phiên thảo luận tiếp theo bắt đầu nhé.',
        },
        {
          en: 'keep in touch',
          ipa: '/kiːp ɪn tʌtʃ/',
          vi: 'giữ liên lạc',
          example: 'Let us connect on LinkedIn so we can keep in touch.',
          exampleVi: 'Hãy kết nối trên LinkedIn để chúng ta giữ liên lạc nhé.',
        },
      ],
      patterns: [
        {
          en: 'It was wonderful chatting with you—I should excuse myself to catch [the next session], yet let us connect on LinkedIn so we can keep in touch.',
          vi: 'Rất vui được trò chuyện với bạn—mình xin phép đi kịp [phiên tiếp theo], nhưng hãy kết nối LinkedIn để giữ liên lạc nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'excuse /ɪkˈskjuːz/',
          ipa: '/ɪkˈskjuːz/',
          tip: {
            vi: 'Động từ kết thúc bằng âm /z/: ik-SKYOOZ.',
            en: 'Verb form ends with /z/: ik-SKYOOZ.',
          },
          example: 'excuse myself · keep in touch · panel',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Minh',
          text: 'It has been great hearing how your Singapore team handles launches, Priya.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Priya',
          text: 'Same here! I definitely want to hear more about that readiness checklist.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Minh',
          text: 'I should excuse myself to grab a seat for the 2 p.m. panel, yet let us connect on LinkedIn—I can send you our checklist template.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Priya',
          text: 'That would be amazing—here is my QR code!',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'It was wonderful chatting with you; I should excuse myself to catch the next panel, yet let us connect on LinkedIn to keep in touch.',
      voicePromptVi:
        'Rất vui được trò chuyện với bạn; mình xin phép đi kịp phiên thảo luận tiếp theo, nhưng hãy kết nối LinkedIn để giữ liên lạc nhé.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nhắn tin follow-up trong 24 giờ sau hội thảo!',
        en: 'Day 4: Following up within 24 hours after the conference!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w215d3-q1',
            question: {
              vi: 'Minh dùng lý do gì để xin phép rời cuộc trò chuyện?',
              en: 'Why did Minh excuse himself?',
            },
            options: [
              'To grab a seat for the 2 p.m. panel',
              'To go back to the hotel',
              'To take a personal phone call',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Để kịp lấy chỗ ngồi cho phiên thảo luận lúc 2 giờ chiều.',
              en: 'To grab a seat for the 2 p.m. panel.',
            },
          },
          {
            id: 'w215d3-q2',
            question: {
              vi: 'Minh hứa sẽ gửi cho Priya tài liệu gì qua LinkedIn?',
              en: 'What did Minh offer to send Priya on LinkedIn?',
            },
            options: ['Their readiness checklist template', 'A job contract', 'Flight tickets'],
            correctIndex: 0,
            explanation: {
              vi: 'Mẫu danh sách kiểm tra mức độ sẵn sàng (readiness checklist template).',
              en: 'Their readiness checklist template.',
            },
          },
          {
            id: 'w215d3-q3',
            question: {
              vi: 'Priya phản ứng thế nào?',
              en: 'How did Priya respond?',
            },
            options: [
              'Shared her LinkedIn QR code enthusiastically',
              'Declined to connect',
              'Asked him to mail a letter',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Priya rất hào hứng và đưa mã QR kết nối ngay.',
              en: 'She shared her QR code enthusiastically.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w215-post-conference-follow-up',
      title: {
        vi: 'Nhắn tin Follow-Up sau hội thảo để biến người quen thành đối tác',
        en: 'Post-Conference Follow-Up That Builds Real Ties',
      },
      subtitle: {
        vi: 'follow up, jog your memory, promised resource, virtual coffee',
        en: 'Send a warm, specific follow-up within 24 hours',
      },
      goal: {
        vi: 'Nghe hiểu cách nhắc lại chi tiết cuộc trò chuyện ("jog your memory") và giữ lời hứa gửi tài liệu sau hội thảo.',
        en: 'Reference a specific conversation detail and deliver a promised resource within 24 hours.',
      },
      intro: {
        vi: '90% danh thiếp sau hội thảo bị bỏ quên vì người ta gửi tin nhắn chung chung "Rất vui được gặp bạn". Tin nhắn B2 hiệu quả nhắc lại đúng chủ đề hai người đã nói và đính kèm giá trị nhỏ.',
        en: 'Generic "nice to meet you" notes are forgotten. Mention the exact topic you discussed and share the promised resource.',
      },
      vocab: [
        {
          en: 'jog someone’s memory',
          ipa: '/dʒɑːɡ ˈsʌm.wʌnz ˈmem.ɚ.i/',
          vi: 'gợi nhắc lại trí nhớ cho ai đó',
          example: 'Mentioning the coffee-line chat helped jog his memory.',
          exampleVi: 'Nhắc lại cuộc trò chuyện lúc xếp hàng cà phê giúp gợi nhớ cho anh ấy ngay.',
        },
      ],
      patterns: [
        {
          en: 'Great meeting you at [event]—to jog your memory, we chatted about [topic]. As promised, here is [resource].',
          vi: 'Rất vui được gặp bạn tại [sự kiện]—để gợi nhớ chút, chúng ta đã nói về [chủ đề]. Đúng như đã hẹn, gửi bạn [tài liệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'memory /ˈmem.ɚ.i/',
          ipa: '/ˈmem.ɚ.i/',
          tip: {
            vi: 'Nhấn âm đầu MEM: MEM-uh-ree.',
            en: 'Stress MEM: MEM-uh-ree.',
          },
          example: 'jog your memory · resource · virtual coffee',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Minh',
          text: 'Hi Priya, great meeting you at the summit yesterday—we chatted after the morning keynote about product-support handoffs.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Priya',
          text: 'Of course, Minh! Good to hear from you so soon.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Minh',
          text: 'As promised, here is the link to our launch readiness checklist. Let me know if you would ever like to swap notes over a fifteen-minute virtual coffee.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Priya',
          text: 'Thank you! Let us definitely set up a quick call next week.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Great meeting you at the summit yesterday—we chatted about launch handoffs. As promised, here is our checklist template.',
      voicePromptVi:
        'Rất vui được gặp bạn tại hội thảo hôm qua—chúng ta đã trao đổi về khâu bàn giao ra mắt. Đúng như đã hẹn, gửi bạn mẫu danh sách kiểm tra của bên mình.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đặt câu hỏi thông minh trong phần Q&A của hội thảo!',
        en: 'Day 5: Asking a crisp, memorable question in a conference Q&A!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w215d4-q1',
            question: {
              vi: 'Minh nhắc lại chi tiết gì để Priya nhớ ra ngay?',
              en: 'What detail did Minh mention to jog Priya’s memory?',
            },
            options: [
              'Chatting after the morning keynote about product-support handoffs',
              'The hotel breakfast',
              'The flight delay',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Cuộc trò chuyện sau bài phát biểu chính buổi sáng về bàn giao sản phẩm - hỗ trợ.',
              en: 'Chatting after the morning keynote about product-support handoffs.',
            },
          },
          {
            id: 'w215d4-q2',
            question: {
              vi: 'Minh đã thực hiện lời hứa nào?',
              en: 'What promise did Minh deliver on?',
            },
            options: [
              'Sent the launch readiness checklist link',
              'Sent a gift basket',
              'Applied for a job at her company',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Gửi đường link mẫu danh sách kiểm tra mức độ sẵn sàng.',
              en: 'He sent the link to the launch readiness checklist.',
            },
          },
          {
            id: 'w215d4-q3',
            question: {
              vi: 'Hai người hẹn làm gì vào tuần tới?',
              en: 'What did they agree to do next week?',
            },
            options: ['Have a 15-minute virtual coffee call', 'Organize a conference', 'Write a book'],
            correctIndex: 0,
            explanation: {
              vi: 'Trò chuyện nhanh 15 phút qua cuộc gọi trực tuyến (virtual coffee).',
              en: 'Set up a quick virtual coffee call.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w215-conference-qa-mic-skills',
      title: {
        vi: 'Cầm micro hỏi diễn giả trong phần Q&A (Gọn – Sắc – Không lạc đề)',
        en: 'Asking Sharp Questions in a Conference Q&A',
      },
      subtitle: {
        vi: 'panellist, concise context, single question, takeaway',
        en: 'Stand out positively in front of a room of peers',
      },
      goal: {
        vi: 'Đặt một câu hỏi ngắn gọn dưới 20 giây cho diễn giả gồm: Tên + Ngữ cảnh 1 câu + Câu hỏi mở sắc bén.',
        en: 'Ask a crisp 20-second Q&A question: name, one-line context, and one focused question.',
      },
      intro: {
        vi: 'Ai cũng ngán người cầm micro kể lể 3 phút rồi không thấy câu hỏi đâu. Một câu hỏi 20 giây sắc bén giúp cả khán phòng nhớ tên bạn và thu hút người muốn kết nối sau buổi.',
        en: 'A crisp 20-second question makes the whole room remember you—and draws people to you right after the session.',
      },
      vocab: [
        {
          en: 'panellist',
          ipa: '/ˈpæn.əl.ɪst/',
          vi: 'diễn giả tham gia bàn tròn thảo luận',
          example: 'The panellist gave a super practical answer about scaling remote teams.',
          exampleVi: 'Diễn giả bàn tròn đã đưa ra câu trả lời rất thực tế về mở rộng nhóm làm từ xa.',
        },
      ],
      patterns: [
        {
          en: 'Hi, I am [Name] from [Company]. Given [one-line context], how do you decide [focused question]?',
          vi: 'Chào anh/chị, tôi là [Tên] từ [Công ty]. Với [bối cảnh 1 câu], anh/chị quyết định [câu hỏi trọng tâm] như thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'panellist /ˈpæn.əl.ɪst/',
          ipa: '/ˈpæn.əl.ɪst/',
          tip: {
            vi: 'Nhấn âm đầu PAN: PAN-uh-list.',
            en: 'Stress PAN: PAN-uh-list.',
          },
          example: 'panellist · concise · context',
        },
      ],
      audioLines: [
        'Hi, I am Minh from Ho Chi Minh City—thank you for a very practical session.',
        'At a fifty-person startup, we often struggle to balance speed with documentation.',
        'How do you decide which processes are worth documenting early without slowing the team down?',
      ],
      missionSteps: [
        {
          vi: 'Nghe câu hỏi Q&A mẫu và tập đọc trôi chảy trong dưới 20 giây.',
          en: 'Listen and deliver the sample Q&A question in under 20 seconds.',
        },
      ],
      voicePromptEn:
        'Hi, I am Minh from Ho Chi Minh City. At a fast-growing startup, how do you decide which processes to document early without slowing the team down?',
      voicePromptVi:
        'Xin chào, tôi là Minh từ TP.HCM. Ở một startup tăng trưởng nhanh, anh/chị quyết định quy trình nào cần tài liệu hóa sớm mà không làm chậm nhóm như thế nào?',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill kết nối tại hội thảo quốc tế!',
        en: 'Day 6: Speed Drill on international conference networking!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w215-networking-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bắt chuyện, Tự giới thiệu & Hẹn kết nối',
        en: 'Speed Drill: Conference Networking',
      },
      subtitle: {
        vi: '5 tình huống giao tiếp hội thảo phản xạ trong 6 giây',
        en: '5 timed prompts for icebreakers, intros, exits, and follow-ups',
      },
      goal: {
        vi: 'Phản xạ tự nhiên, ấm áp và chuyên nghiệp trong mọi khoảnh khắc networking.',
        en: 'Respond naturally across every stage of conference networking.',
      },
      intro: {
        vi: 'Luyện 5 tình huống gặp gỡ quốc tế để bạn luôn tự tin bước tới bắt chuyện.',
        en: 'Practice five international networking prompts so walking up to new people feels effortless.',
      },
      vocab: [
        {
          en: 'swap notes',
          ipa: '/swɑːp noʊts/',
          vi: 'trao đổi kinh nghiệm, chia sẻ góc nhìn thực tế',
          example: 'Let us swap notes over coffee next week.',
          exampleVi: 'Hãy cùng trao đổi kinh nghiệm bên ly cà phê vào tuần tới nhé.',
        },
      ],
      patterns: [
        {
          en: 'I would love to swap notes on [shared topic] sometime.',
          vi: 'Tôi rất muốn có dịp trao đổi kinh nghiệm về [chủ đề chung].',
        },
      ],
      pronunciation: [
        {
          sound: 'swap /swɑːp/',
          ipa: '/swɑːp/',
          tip: {
            vi: 'Đọc tròn âm /sw/: SWOP notes.',
            en: 'Clear /sw/ blend: SWOP notes.',
          },
          example: 'swap notes · keynote · resonate',
        },
      ],
      audioLines: [
        'That point about async updates really resonated with me.',
        'I would love to swap notes over a fifteen-minute virtual coffee.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill hội thảo.',
          en: 'Complete all 5 networking Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'It was great chatting about launch handoffs—let us connect on LinkedIn and swap notes over a quick virtual coffee.',
      voicePromptVi:
        'Rất vui được trò chuyện về khâu bàn giao ra mắt—hãy kết nối LinkedIn và trao đổi kinh nghiệm qua một buổi cà phê trực tuyến nhanh nhé.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai kết nối với Priya tại hội thảo quốc tế!',
        en: 'Day 7: Conference networking role-play with Priya!',
      },
      speedDrill: [
        {
          id: 'w215-sd1',
          questionEn: 'Start a conversation at the coffee break using a keynote takeaway.',
          questionVi: 'Bắt chuyện giờ giải lao bằng một ý hay từ bài phát biểu chính.',
          responseSeconds: 6,
          modelAnswerEn: 'That keynote point about async updates really resonated with me—what has your experience been on your team?',
          hintVi: 'Dùng "keynote" và "resonated with me".',
        },
        {
          id: 'w215-sd2',
          questionEn: 'Introduce your work in 1 sentence without jargon.',
          questionVi: 'Giới thiệu công việc của bạn trong 1 câu không dùng thuật ngữ khó hiểu.',
          responseSeconds: 6,
          modelAnswerEn: 'I work in operations—basically, I help product and support teams launch features without overwhelming customer service.',
          hintVi: 'Dùng "basically, I help [ai] solve [gì]".',
        },
        {
          id: 'w215-sd3',
          questionEn: 'Excuse yourself politely to attend the next session while keeping the connection.',
          questionVi: 'Xin phép rời đi dự phiên tiếp theo mà vẫn giữ kết nối.',
          responseSeconds: 6,
          modelAnswerEn: 'I should excuse myself to catch the next panel, yet let us connect on LinkedIn so we can keep in touch.',
          hintVi: 'Dùng "excuse myself" và "keep in touch".',
        },
        {
          id: 'w215-sd4',
          questionEn: 'Send a 24-hour follow-up message jogging their memory and sharing a resource.',
          questionVi: 'Nhắn follow-up trong 24 giờ nhắc lại chuyện đã bàn và gửi tài liệu.',
          responseSeconds: 6,
          modelAnswerEn: 'Great meeting you yesterday—we chatted about launch handoffs. As promised, here is our readiness checklist.',
          hintVi: 'Nhắc lại chủ đề + "As promised, here is...".',
        },
        {
          id: 'w215-sd5',
          questionEn: 'Ask a crisp 15-second question during a conference Q&A.',
          questionVi: 'Đặt một câu hỏi sắc bén trong 15 giây ở phần Q&A.',
          responseSeconds: 6,
          modelAnswerEn: 'Hi, I am Minh. At a growing startup, how do you decide which processes to document early without slowing teams down?',
          hintVi: 'Tên + bối cảnh 1 câu + 1 câu hỏi trọng tâm.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w215-conference-networking-roleplay',
      title: {
        vi: 'Nhập vai: Kết nối tại Hội thảo Quốc tế cùng Priya',
        en: 'Role-Play: Conference Networking with Priya',
      },
      subtitle: {
        vi: '8 lượt từ bắt chuyện, giới thiệu giá trị, xin LinkedIn đến hẹn cà phê trực tuyến',
        en: '8-turn international summit networking scenario',
      },
      goal: {
        vi: 'Thực hành trọn vẹn cuộc trò chuyện networking chuẩn B2 tại một hội thảo quốc tế.',
        en: 'Navigate a full international conference networking exchange smoothly and memorably.',
      },
      intro: {
        vi: 'Bạn đang đứng ở quầy cà phê tại hội thảo công nghệ ở Singapore và bắt chuyện với Priya, một trưởng nhóm từ công ty bạn ngưỡng mộ.',
        en: 'You are at a summit coffee break in Singapore chatting with Priya, a team lead from an organization you admire.',
      },
      vocab: [
        {
          en: 'bridge',
          ipa: '/brɪdʒ/',
          vi: 'làm cầu nối giữa hai nhóm hoặc hai góc nhìn',
          example: 'My role bridges engineering and customer success.',
          exampleVi: 'Vai trò của tôi làm cầu nối giữa đội kỹ thuật và chăm sóc khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'I would love to swap notes once we are both back in the office.',
          vi: 'Tôi rất muốn có dịp trao đổi thêm khi cả hai quay lại văn phòng.',
        },
      ],
      pronunciation: [
        {
          sound: 'bridge /brɪdʒ/',
          ipa: '/brɪdʒ/',
          tip: {
            vi: 'Âm cuối /dʒ/ rõ ràng: BRIJ.',
            en: 'Crisp /dʒ/ ending: BRIJ.',
          },
          example: 'bridge · swap notes · resonate',
        },
      ],
      audioLines: [
        'It was wonderful hearing how your Singapore team handles launches.',
        'Let us connect on LinkedIn and swap notes over a virtual coffee next week.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai kết nối tại hội thảo với Priya.',
          en: 'Complete the 8-turn conference networking role-play with Priya.',
        },
      ],
      voicePromptEn:
        'It was great chatting with you, Priya—let us connect on LinkedIn so I can send our checklist and swap notes next week.',
      voicePromptVi:
        'Rất vui được trò chuyện với bạn, Priya—hãy kết nối LinkedIn để mình gửi mẫu danh sách kiểm tra và trao đổi thêm vào tuần tới nhé.',
      nextDayTeaser: {
        vi: 'Tuần 216: Checkpoint 19 · Ôn tập toàn diện Tuần 207–215!',
        en: 'Week 216: Checkpoint 19 · Weeks 207–215 Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Trò chuyện kết nối tại giờ giải lao hội thảo quốc tế ở Singapore cùng Priya.',
          en: 'Coffee-break networking conversation at an international summit in Singapore with Priya.',
        },
        partnerName: 'Priya',
        learnerRole: 'Đại biểu tham dự hội thảo (Conference Attendee)',
        lines: [
          {
            speaker: 'partner',
            en: 'Whew, that morning session was packed! What did you think of the opening keynote?',
            vi: 'Chà, phiên sáng nay đông thật đấy! Bạn thấy bài phát biểu chính mở màn thế nào?',
          },
          {
            speaker: 'learner',
            en: 'That point about async team updates really resonated with me. I am Minh, by the way—what brought you to the summit?',
            vi: 'Ý về cập nhật nhóm bất đồng bộ thực sự rất chạm đúng điều mình quan tâm. Nhân tiện mình là Minh—điều gì đưa bạn tới hội thảo lần này?',
            hint: {
              vi: 'Dùng "resonated with me", giới thiệu tên và hỏi lại Priya.',
              en: 'Use "resonated with me", share your name, and ask about her.',
            },
          },
          {
            speaker: 'partner',
            en: 'I am Priya—I lead customer operations in Singapore, mostly looking for ways to scale without burning out our team. What do you focus on?',
            vi: 'Mình là Priya—mình phụ trách vận hành khách hàng ở Singapore, chủ yếu tìm cách mở rộng mà không làm nhóm kiệt sức. Bạn làm mảng nào?',
          },
          {
            speaker: 'learner',
            en: 'I work in fintech operations in Ho Chi Minh City—basically, I help product and support teams launch features without overwhelming customer service.',
            vi: 'Mình làm vận hành fintech ở TP.HCM—nói đơn giản là giúp đội sản phẩm và hỗ trợ ra mắt tính năng mà không làm quá tải chăm sóc khách hàng.',
            hint: {
              vi: 'Giới thiệu 20 giây không thuật ngữ khó bằng "basically, I help...".',
              en: 'Give a jargon-free 20-second intro focused on impact.',
            },
          },
          {
            speaker: 'partner',
            en: 'Oh, we struggle with that exact handoff! Do you have a system that actually works?',
            vi: 'Ồ, bên mình cũng vật lộn với đúng khâu bàn giao đó! Bạn có hệ thống nào thực sự hiệu quả không?',
          },
          {
            speaker: 'learner',
            en: 'Yes—we use a short readiness checklist two weeks before launch. I would be happy to share our template if you would like to swap notes.',
            vi: 'Có chứ—bên mình dùng bảng kiểm tra sẵn sàng trước khi ra mắt hai tuần. Mình rất sẵn lòng chia sẻ mẫu đó nếu bạn muốn trao đổi kinh nghiệm.',
            hint: {
              vi: 'Nêu giải pháp ngắn gọn và đề nghị "swap notes".',
              en: 'Share your brief solution and offer to swap notes.',
            },
          },
          {
            speaker: 'partner',
            en: 'I would love that! The afternoon panel starts in five minutes—are you heading in too?',
            vi: 'Tuyệt quá! Phiên thảo luận chiều bắt đầu sau 5 phút nữa—bạn cũng vào nghe chứ?',
          },
          {
            speaker: 'learner',
            en: 'Yes, I should excuse myself to grab a seat, yet let us scan LinkedIn right now so I can send that checklist and keep in touch!',
            vi: 'Có chứ, mình xin phép đi lấy chỗ ngồi nhé, nhưng hãy quét LinkedIn ngay bây giờ để mình gửi bảng kiểm tra và giữ liên lạc!',
            hint: {
              vi: 'Dùng "excuse myself", xin LinkedIn và "keep in touch".',
              en: 'Excuse yourself politely, connect on LinkedIn, and keep in touch.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w215-c1',
          label: { vi: 'Mở chuyện tự nhiên & tự giới thiệu không sáo rỗng', en: 'Natural icebreaker & clear intro' },
          description: {
            vi: 'Bắt chuyện qua ý hay của keynote và mô tả công việc bằng giá trị thực tế.',
            en: 'Bonded over a keynote takeaway and gave a jargon-free intro.',
          },
          maxPoints: 5,
        },
        {
          id: 'w215-c2',
          label: { vi: 'Trao đổi giá trị & rời cuộc trò chuyện khéo léo', en: 'Value exchange & graceful exit' },
          description: {
            vi: 'Đề nghị chia sẻ tài liệu hữu ích, xin kết nối LinkedIn và xin phép rời đi lịch sự.',
            en: 'Offered a helpful resource, connected on LinkedIn, and exited smoothly.',
          },
          maxPoints: 5,
        },
        {
          id: 'w215-c3',
          label: { vi: 'Từ vựng giao tiếp hội thảo chuẩn B2', en: 'B2 networking vocabulary' },
          description: {
            vi: 'Dùng mượt "resonate", "swap notes", "excuse myself", "keep in touch".',
            en: 'Used conference networking expressions naturally.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_216 = buildWeekLessons({
  weekNumber: 216,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 19 · Ôn tập Tuần 207–215',
  weekTitleEn: 'Checkpoint 19 · Weeks 207–215 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'w216-review-advocacy-and-delegation',
      title: {
        vi: 'Ôn tập 1: Tự bảo vệ thành quả & Giao việc trao quyền (W207–208)',
        en: 'Review 1: Self-Advocacy & Clear Delegation (W207–208)',
      },
      subtitle: {
        vi: 'quantifiable impact, pivotal role, bandwidth, deliverable, autonomy',
        en: 'Synthesize performance review and delegation language at B2 level',
      },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn ngôn ngữ chứng minh thành tích cá nhân và ngôn ngữ giao việc trao quyền cho đồng đội.',
        en: 'Consolidate B2 phrasing for quantifiable self-advocacy and empowering delegation.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 19! Hôm nay ta ôn lại hai trụ cột đầu của Module 4: biết tự bảo vệ thành quả bằng số liệu (W207) và biết giao việc rõ ràng không kiểm soát vi mô (W208).',
        en: 'Welcome to Checkpoint 19! Today reviews Module 4’s first two pillars: quantifying your own impact and delegating clearly.',
      },
      vocab: [
        {
          en: 'self-advocacy',
          ipa: '/ˌselfˈæd.və.kə.si/',
          vi: 'tự bảo vệ và ghi nhận thành quả bản thân',
          example: 'Self-advocacy paired with clear delegation marks true leadership growth.',
          exampleVi: 'Khả năng tự ghi nhận thành quả đi cùng giao việc rõ ràng đánh dấu bước trưởng thành lãnh đạo thực thụ.',
        },
        {
          en: 'deliverable',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl/',
          vi: 'sản phẩm đầu ra cần bàn giao',
          example: 'Always define the deliverable before discussing how someone executes it.',
          exampleVi: 'Luôn xác định rõ đầu ra trước khi bàn cách triển khai.',
        },
      ],
      patterns: [
        {
          en: 'I took ownership of [initiative], which resulted in [impact]; now I am delegating [deliverable] so the team builds autonomy.',
          vi: 'Tôi đã đảm nhận [sáng kiến], mang lại [tác động]; giờ tôi giao lại [đầu ra] để nhóm rèn quyền tự chủ.',
        },
      ],
      pronunciation: [
        {
          sound: 'ownership /ˈoʊ.nɚ.ʃɪp/',
          ipa: '/ˈoʊ.nɚ.ʃɪp/',
          tip: {
            vi: 'Nhấn âm đầu OH: OH-ner-ship.',
            en: 'Stress OH: OH-ner-ship.',
          },
          example: 'ownership · deliverable · autonomy',
        },
      ],
      audioLines: [
        'Over the past half, I took ownership of our onboarding workflow, which cut delays by twenty-five percent.',
        'Now I am handing off weekly reporting with clear guardrails and a Wednesday milestone check-in.',
        'That frees up my bandwidth for cross-team strategy.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu tổng hợp và tự nói lại một câu nối thành tích với việc trao quyền.',
          en: 'Listen and speak one sentence linking your achievement with delegation.',
        },
      ],
      voicePromptEn:
        'I took ownership of the onboarding workflow, which cut delays by twenty-five percent, and now I am delegating weekly reports with clear guardrails.',
      voicePromptVi:
        'Tôi đã đảm nhận quy trình hội nhập giúp giảm 25% trễ hạn, và giờ đang giao lại báo cáo tuần với khung giới hạn rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ôn tập Kèm cặp nhân sự mới & Chuyển hướng nghề nghiệp (W209–210)!',
        en: 'Day 2: Reviewing Mentoring & Career Transitions (W209–210)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'w216-review-mentoring-and-pivots',
      title: {
        vi: 'Ôn tập 2: Kèm cặp đồng nghiệp & Chuyển hướng sự nghiệp (W209–210)',
        en: 'Review 2: Mentoring & Career Transitions (W209–210)',
      },
      subtitle: {
        vi: 'psychological safety, safeguard, transferable skills, adjacent experience',
        en: 'Review coaching questions, SBI feedback, and career-pivot storytelling',
      },
      goal: {
        vi: 'Nghe hiểu và ôn lại cách đặt câu hỏi gợi mở khi kèm cặp cũng như cách nối kỹ năng chuyển đổi khi đổi vai trò.',
        en: 'Review blame-free coaching dialogue and career-pivot framing.',
      },
      intro: {
        vi: 'Ngày 2 kết nối bài học làm Mentor (W209) và bài học Chuyển hướng sự nghiệp (W210)—cả hai đều cần tư duy tăng trưởng và giao tiếp thấu cảm.',
        en: 'Today pairs mentoring juniors with navigating your own career pivot—both rely on growth mindset and clear framing.',
      },
      vocab: [
        {
          en: 'transferable skills',
          ipa: '/trænsˈfɜːr.ə.bəl skɪlz/',
          vi: 'kỹ năng chuyển đổi áp dụng sang vai trò mới',
          example: 'Mentoring juniors gave me strong transferable skills for people leadership.',
          exampleVi: 'Kèm cặp nhân sự mới cho tôi nhiều kỹ năng chuyển đổi mạnh mẽ cho vai trò quản lý con người.',
        },
      ],
      patterns: [
        {
          en: 'While I have not held [new title] yet, mentoring juniors gave me transferable skills in [coaching/SBI].',
          vi: 'Dù chưa từng giữ [chức danh mới], việc kèm cặp nhân sự mới đã cho tôi kỹ năng chuyển đổi về [huấn luyện/SBI].',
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
          example: 'safeguard · transferable · learning curve',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Coach',
          text: 'You are pivoting into a team-lead track—what transferable skills from mentoring are you bringing?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'Creating psychological safety and giving SBI feedback. When juniors make mistakes, I guide them to build safeguards instead of fixing things myself.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Coach',
          text: 'Great mindset! How are you bridging any management gaps?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'I am shadowing our director in calibration meetings and leading our biweekly retrospectives.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại ôn tập và làm quiz 3 câu.',
          en: 'Listen to the review dialogue and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Mentoring juniors gave me transferable skills in psychological safety, SBI feedback, and helping teammates build safeguards.',
      voicePromptVi:
        'Việc kèm cặp nhân sự mới cho tôi kỹ năng chuyển đổi về tạo an toàn tâm lý, góp ý SBI và giúp đồng đội đặt chốt chặn an toàn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập Phỏng vấn B2 & Đàm phán lương (W211–212)!',
        en: 'Day 3: Reviewing B2 Interviews & Salary Negotiations (W211–212)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Select the accurate answer based on the dialogue.',
        },
        items: [
          {
            id: 'w216d2-q1',
            question: {
              vi: 'Minh đang chuyển hướng sang lộ trình nào?',
              en: 'Which track is Minh pivoting into?',
            },
            options: ['A team-lead track', 'Accounting', 'Graphic design'],
            correctIndex: 0,
            explanation: {
              vi: 'Lộ trình trưởng nhóm (team-lead track).',
              en: 'A team-lead track.',
            },
          },
          {
            id: 'w216d2-q2',
            question: {
              vi: 'Khi nhân sự mới mắc lỗi, Minh làm gì?',
              en: 'What does Minh do when juniors make mistakes?',
            },
            options: [
              'Guides them to build safeguards instead of fixing it himself',
              'Fixes everything silently',
              'Reports them immediately',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Hướng dẫn họ tự đặt chốt chặn an toàn thay vì làm thay.',
              en: 'Guides them to build safeguards instead of fixing things himself.',
            },
          },
          {
            id: 'w216d2-q3',
            question: {
              vi: 'Minh đang làm gì để thu hẹp khoảng cách kỹ năng quản lý?',
              en: 'How is Minh bridging management gaps?',
            },
            options: [
              'Shadowing his director and leading retrospectives',
              'Taking a year off',
              'Avoiding meetings',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Quan sát giám đốc trong các buổi đánh giá và dẫn dắt buổi nhìn lại dự án.',
              en: 'Shadowing his director and leading biweekly retrospectives.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w216-review-interviews-and-negotiation',
      title: {
        vi: 'Ôn tập 3: Phỏng vấn hành vi B2 & Đàm phán đãi ngộ (W211–212)',
        en: 'Review 3: Behavioral Interviews & Negotiations (W211–212)',
      },
      subtitle: {
        vi: 'trade-off, accountability, market benchmark, wiggle room, in writing',
        en: 'Combine STAR-L interview answers with confident offer negotiation',
      },
      goal: {
        vi: 'Nghe hiểu và ôn lại cách trả lời phỏng vấn có chiều sâu đánh đổi lẫn cách đàm phán gói đãi ngộ linh hoạt.',
        en: 'Review STAR-L trade-off answers and collaborative total-compensation negotiation.',
      },
      intro: {
        vi: 'Phỏng vấn giỏi giúp bạn có offer; đàm phán giỏi giúp bạn được trả xứng đáng. Hãy ôn lại bộ từ khóa mạnh nhất của Tuần 211–212.',
        en: 'Strong interviews win the offer; smart negotiation ensures fair value. Review your sharpest phrases from Weeks 211–212.',
      },
      vocab: [
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'tinh thần nhận trách nhiệm hoàn toàn',
          example: 'Owning trade-offs and accountability proves senior readiness.',
          exampleVi: 'Nhận trách nhiệm và phân tích đánh đổi chứng minh sự sẵn sàng cho cấp bậc cao.',
        },
      ],
      patterns: [
        {
          en: 'Given my track record and market benchmarks, is there wiggle room in total compensation?',
          vi: 'Xét bề dày thành tích của tôi và chuẩn thị trường, liệu tổng gói đãi ngộ có khoảng linh hoạt nào không?',
        },
      ],
      pronunciation: [
        {
          sound: 'benchmark /ˈbentʃ.mɑːrk/',
          ipa: '/ˈbentʃ.mɑːrk/',
          tip: {
            vi: 'Đọc rõ âm /tʃ/ ở "bench": BENCH-mark.',
            en: 'Clear /tʃ/ in "bench": BENCH-mark.',
          },
          example: 'benchmark · trade-off · wiggle room',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'Your STAR-L story about pausing features to fix the root cause really impressed the panel. Our base band caps at seventy thousand.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'Thank you—I am thrilled about the offer. Since base pay is capped, would there be wiggle room for a signing bonus or an early six-month review?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Recruiter',
          text: 'We can add a three-thousand-dollar signing bonus and put a six-month review in writing.',
        },
        {
          speaker: 'B',
          speakerLabel: 'Linh',
          text: 'That is a great way to meet in the middle—once the updated letter arrives, I am ready to sign.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'I am thrilled about the offer; since base pay is capped, is there wiggle room for a signing bonus and a six-month review in writing?',
      voicePromptVi:
        'Tôi rất hào hứng với lời đề nghị; vì lương cơ bản đã kịch trần, liệu có khoảng linh hoạt cho thưởng ký hợp đồng và kỳ đánh giá sáu tháng bằng văn bản không?',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập Uy tín chuyên môn, Retro & Networking (W213–215)!',
        en: 'Day 4: Reviewing Credibility, Retros & Networking (W213–215)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w216d3-q1',
            question: {
              vi: 'Hội đồng phỏng vấn ấn tượng với câu chuyện nào của Linh?',
              en: 'Which story impressed the interview panel?',
            },
            options: [
              'Pausing features to fix a root cause',
              'Traveling abroad',
              'Organizing a party',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Câu chuyện STAR-L về việc tạm dừng tính năng để xử lý nguyên nhân gốc rễ.',
              en: 'Her STAR-L story about pausing features to fix the root cause.',
            },
          },
          {
            id: 'w216d3-q2',
            question: {
              vi: 'Nhà tuyển dụng bổ sung gì khi lương cứng kịch trần?',
              en: 'What did the recruiter add when base pay was capped?',
            },
            options: [
              'A $3,000 signing bonus and a written six-month review',
              'Free parking only',
              'Extra unpaid hours',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thưởng ký hợp đồng 3.000 đô và cam kết kỳ đánh giá 6 tháng bằng văn bản.',
              en: 'A $3,000 signing bonus and a six-month review in writing.',
            },
          },
          {
            id: 'w216d3-q3',
            question: {
              vi: 'Linh phản hồi thế nào?',
              en: 'How did Linh respond?',
            },
            options: [
              'Agreed it met in the middle and confirmed readiness to sign',
              'Rejected the offer immediately',
              'Asked for a month to think',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đồng ý đó là điểm giữa hợp lý và sẵn sàng ký ngay khi nhận thư cập nhật.',
              en: 'She called it a great way to meet in the middle and agreed to sign.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w216-review-credibility-retro-networking',
      title: {
        vi: 'Ôn tập 4: Uy tín, Điều phối Retro & Kết nối Quốc tế (W213–215)',
        en: 'Review 4: Credibility, Retros & Networking (W213–215)',
      },
      subtitle: {
        vi: 'substantiate, close the loop, blame-free, reframe, resonate',
        en: 'Bring executive presence into meetings, retros, and conferences',
      },
      goal: {
        vi: 'Nghe hiểu sự kết hợp giữa uy tín chuyên môn, điều phối nhóm không đổ lỗi và kết nối tại hội thảo.',
        en: 'Integrate BLUF credibility, blame-free facilitation, and conference networking.',
      },
      intro: {
        vi: 'Dù bạn đang ngồi trong phòng họp lãnh đạo (W213), dẫn dắt buổi nhìn lại dự án (W214) hay trò chuyện ở hội thảo quốc tế (W215), điểm chung của B2 là sự rõ ràng, tôn trọng và giữ lời hứa.',
        en: 'Whether in a boardroom, a retro, or a summit hallway, B2 leadership shines through clarity, respect, and follow-through.',
      },
      vocab: [
        {
          en: 'close the loop',
          ipa: '/kloʊz ðə luːp/',
          vi: 'khép vòng cam kết bằng cập nhật cuối cùng',
          example: 'Closing the loop within 24 hours sets you apart at conferences and at work.',
          exampleVi: 'Khép vòng cam kết trong 24 giờ giúp bạn nổi bật cả ở hội thảo lẫn nơi làm việc.',
        },
      ],
      patterns: [
        {
          en: 'To close the loop from our session, here is the verified data and our two owned action items.',
          vi: 'Để khép lại vòng trao đổi từ buổi họp, đây là số liệu đã xác minh và hai hành động đã phân công.',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: {
            vi: 'Nhấn âm hai STAN: suhb-STAN-shee-ayt.',
            en: 'Stress STAN: suhb-STAN-shee-ayt.',
          },
          example: 'substantiate · reframe · close the loop',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'Thanks for jumping on this virtual coffee after the summit, Minh! How did your team’s Q3 retrospective go?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'Really well—keeping it blame-free helped us reframe friction points into two owned quick wins.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya',
          text: 'Love that. Did your VP accept the two-day mobile delay?',
        },
        {
          speaker: 'B',
          speakerLabel: 'Minh',
          text: 'Yes—leading with BLUF and substantiating the risk with test data convinced him right away.',
        },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại tổng hợp và làm quiz 3 câu.',
          en: 'Listen and complete the 3-question quiz.',
        },
      ],
      voicePromptEn:
        'Keeping the retro blame-free helped us reframe friction points into two owned quick wins, and substantiating risks with data won VP buy-in.',
      voicePromptVi:
        'Giữ buổi nhìn lại không đổ lỗi giúp chúng tôi chuyển điểm vướng mắc thành hai cải tiến nhanh có người phụ trách, và chứng minh rủi ro bằng dữ liệu đã thuyết phục được Phó Giám đốc.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tự kiểm tra tổng hợp 9 năng lực Tuần 207–215!',
        en: 'Day 5: Self-check across all 9 leadership skills (W207–215)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Chọn đáp án đúng theo hội thoại.',
          en: 'Choose the right answer based on the dialogue.',
        },
        items: [
          {
            id: 'w216d4-q1',
            question: {
              vi: 'Hai người đang trò chuyện ở đâu?',
              en: 'Where are Priya and Minh speaking?',
            },
            options: [
              'On a virtual coffee call after the summit',
              'In an airport security line',
              'At a job interview',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Cuộc gọi cà phê trực tuyến sau hội thảo.',
              en: 'On a virtual coffee call after the summit.',
            },
          },
          {
            id: 'w216d4-q2',
            question: {
              vi: 'Điều gì giúp buổi retro của Minh hiệu quả?',
              en: 'What made Minh’s retro effective?',
            },
            options: [
              'Keeping it blame-free and reframing friction into two owned quick wins',
              'Skipping the meeting',
              'Blaming one engineer',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Giữ không khí không đổ lỗi và chuyển điểm vướng mắc thành 2 cải tiến nhanh có người phụ trách.',
              en: 'Keeping it blame-free and reframing friction into two owned quick wins.',
            },
          },
          {
            id: 'w216d4-q3',
            question: {
              vi: 'Nhờ đâu Phó Giám đốc đồng ý dời lịch 2 ngày cho bản di động?',
              en: 'Why did the VP accept the two-day mobile delay?',
            },
            options: [
              'Minh led with BLUF and substantiated the risk with test data',
              'Minh guessed a random date',
              'The VP forgot about the launch',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Minh đi thẳng vào kết luận (BLUF) và chứng minh rủi ro bằng dữ liệu thử nghiệm.',
              en: 'Minh led with BLUF and substantiated the risk with test data.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w216-executive-story-synthesis',
      title: {
        vi: 'Tổng hợp bài nói Lãnh đạo B2: Thành quả – Trao quyền – Tầm nhìn',
        en: 'Synthesizing Your B2 Leadership Narrative',
      },
      subtitle: {
        vi: 'ownership, empower, systemic, credibility, growth',
        en: 'Deliver a cohesive 45-second leadership summary',
      },
      goal: {
        vi: 'Nói trôi chảy một đoạn 45 giây kết nối năng lực cá nhân, khả năng dẫn dắt nhóm và định hướng phát triển.',
        en: 'Deliver a polished 45-second summary uniting personal impact, coaching, and executive presence.',
      },
      intro: {
        vi: 'Trước khi bước vào Speed Drill và Role-Play tốt nghiệp Module 4, hãy ghép các mảnh ghép Tuần 207–215 thành một câu chuyện lãnh đạo mạch lạc của riêng bạn.',
        en: 'Before the Checkpoint 19 Speed Drill and Role-Play, weave Weeks 207–215 into one cohesive leadership statement.',
      },
      vocab: [
        {
          en: 'multiplier',
          ipa: '/ˈmʌl.tə.plaɪ.ɚ/',
          vi: 'người nhân rộng năng lực cho cả tập thể (không chỉ làm giỏi một mình)',
          example: 'Delegating and mentoring turn a strong contributor into a team multiplier.',
          exampleVi: 'Giao việc và kèm cặp biến một cá nhân giỏi thành người nhân rộng năng lực cho cả nhóm.',
        },
      ],
      patterns: [
        {
          en: 'I focus on driving [quantifiable impact] while acting as a multiplier through [delegation/coaching].',
          vi: 'Tôi tập trung tạo ra [tác động đo lường được] đồng thời nhân rộng năng lực nhóm qua [giao việc/kèm cặp].',
        },
      ],
      pronunciation: [
        {
          sound: 'multiplier /ˈmʌl.tə.plaɪ.ɚ/',
          ipa: '/ˈmʌl.tə.plaɪ.ɚ/',
          tip: {
            vi: 'Nhấn âm đầu MUL: MUL-tuh-ply-er.',
            en: 'Stress MUL: MUL-tuh-ply-er.',
          },
          example: 'multiplier · ownership · credibility',
        },
      ],
      audioLines: [
        'Over the past year, I took ownership of core workflows that cut delays by twenty-five percent.',
        'At the same time, I acted as a multiplier by delegating clearly and coaching two junior teammates.',
        'Going forward, I aim to bring that same data-driven credibility to a senior leadership role.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 câu tổng hợp và thu âm lại bài nói lãnh đạo 3 câu của bạn.',
          en: 'Listen and record your 3-sentence B2 leadership summary.',
        },
      ],
      voicePromptEn:
        'I took ownership of core workflows that cut delays by twenty-five percent while acting as a multiplier through clear delegation and coaching.',
      voicePromptVi:
        'Tôi đã đảm nhận các quy trình cốt lõi giúp giảm 25% trễ hạn, đồng thời nhân rộng năng lực nhóm qua việc giao việc rõ ràng và kèm cặp.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill tổng ôn Tuần 207–215!',
        en: 'Day 6: Checkpoint 19 Comprehensive Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'w216-checkpoint-19-speed-drill',
      title: {
        vi: 'Phản xạ nhanh Checkpoint 19: Toàn bộ Module 4 (W207–215)',
        en: 'Checkpoint 19 Speed Drill: Career & Leadership',
      },
      subtitle: {
        vi: '5 tình huống tổng hợp từ review, giao việc, đàm phán đến retro & hội thảo',
        en: '5 mixed timed prompts across Weeks 207–215',
      },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa 5 bối cảnh lãnh đạo và phát triển sự nghiệp chỉ trong 6 giây mỗi câu.',
        en: 'Switch effortlessly across five career and leadership contexts in 6 seconds each.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ tổng hợp Module 4: bạn sẽ lần lượt xử lý đánh giá năng lực, kèm cặp, đàm phán lương, phản biện dữ liệu và networking.',
        en: 'Mixed Module 4 drill covering reviews, mentoring, salary talks, data pushback, and networking.',
      },
      vocab: [
        {
          en: 'agility',
          ipa: '/əˈdʒɪl.ə.t̬i/',
          vi: 'sự linh hoạt thích ứng nhanh giữa các tình huống',
          example: 'Communication agility is essential as your career scope grows.',
          exampleVi: 'Sự linh hoạt trong giao tiếp là yếu tố thiết yếu khi phạm vi sự nghiệp mở rộng.',
        },
      ],
      patterns: [
        {
          en: 'Adapting tone to the room—from coaching to executive pushback—shows B2 agility.',
          vi: 'Điều chỉnh tông giọng phù hợp từng bối cảnh—từ kèm cặp đến phản biện cấp cao—thể hiện sự linh hoạt chuẩn B2.',
        },
      ],
      pronunciation: [
        {
          sound: 'agility /əˈdʒɪl.ə.t̬i/',
          ipa: '/əˈdʒɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm hai JIL: uh-JIL-uh-tee.',
            en: 'Stress JIL: uh-JIL-uh-tee.',
          },
          example: 'agility · multiplier · benchmark',
        },
      ],
      audioLines: [
        'I took ownership of the workflow, which cut delays by twenty-five percent.',
        'Rather than speculate, let me verify that figure and close the loop by two.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 5 câu Speed Drill tổng ôn Module 4.',
          en: 'Complete all 5 Checkpoint 19 Speed Drill prompts.',
        },
      ],
      voicePromptEn:
        'Based on market benchmarks and my track record, is there wiggle room for a signing bonus or an early six-month review?',
      voicePromptVi:
        'Dựa trên chuẩn thị trường và bề dày thành tích của tôi, liệu có khoảng linh hoạt cho thưởng ký hợp đồng hoặc kỳ đánh giá sớm sau sáu tháng không?',
      nextDayTeaser: {
        vi: 'Ngày 7: Bài thi Nhập vai Tổng kết Checkpoint 19 (W207–215)!',
        en: 'Day 7: Checkpoint 19 Graduation Role-Play!',
      },
      speedDrill: [
        {
          id: 'w216-sd1',
          questionEn: 'W207–208: Advocate for a metric-based win and explain what you delegated afterward.',
          questionVi: 'W207–208: Nêu thành quả có số liệu và việc bạn đã giao lại sau đó.',
          responseSeconds: 6,
          modelAnswerEn: 'I took ownership of onboarding, cutting delays by twenty-five percent, then delegated weekly reports with clear guardrails.',
          hintVi: 'Kết hợp "took ownership" và "delegated... with clear guardrails".',
        },
        {
          id: 'w216-sd2',
          questionEn: 'W209–210: Coach a junior through a mistake and connect it to your transferable skills.',
          questionVi: 'W209–210: Kèm cặp lỗi của người mới và liên hệ kỹ năng chuyển đổi.',
          responseSeconds: 6,
          modelAnswerEn: 'I normalized the learning curve to build a safeguard, which gave me strong transferable skills in coaching.',
          hintVi: 'Dùng "learning curve", "safeguard", "transferable skills".',
        },
        {
          id: 'w216-sd3',
          questionEn: 'W211–212: Own a STAR-L trade-off or negotiate beyond a capped base salary.',
          questionVi: 'W211–212: Đàm phán thêm khi lương cơ bản đã kịch trần.',
          responseSeconds: 6,
          modelAnswerEn: 'Since the base band is capped, would there be wiggle room for a signing bonus and a six-month review in writing?',
          hintVi: 'Dùng "wiggle room", "signing bonus", "in writing".',
        },
        {
          id: 'w216-sd4',
          questionEn: 'W213–214: Push back on an unrealistic timeline and reframe tension in a retro.',
          questionVi: 'W213–214: Phản biện tiến độ bất khả thi bằng hai phương án rõ ràng.',
          responseSeconds: 6,
          modelAnswerEn: 'To protect quality, we can either ship the core items Wednesday or move the full launch to Friday.',
          hintVi: 'Dùng "To protect quality, we can either... or...".',
        },
        {
          id: 'w216-sd5',
          questionEn: 'W215: Send a crisp 24-hour conference follow-up jogging someone’s memory.',
          questionVi: 'W215: Nhắn follow-up sau hội thảo nhắc lại chủ đề đã bàn và gửi tài liệu.',
          responseSeconds: 6,
          modelAnswerEn: 'Great meeting you yesterday—we chatted about launch handoffs. As promised, here is our checklist and let us swap notes soon.',
          hintVi: 'Nhắc lại chủ đề + "As promised" + "swap notes".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w216-checkpoint-19-roleplay',
      title: {
        vi: 'Nhập vai Checkpoint 19: Đánh giá Năng lực Lãnh đạo B2 cùng Rachel',
        en: 'Checkpoint 19 Role-Play: B2 Leadership Panel with Rachel',
      },
      subtitle: {
        vi: '8 lượt kiểm tra tổng hợp: Thành tích, Giao việc, Đàm phán, Phản biện & Retro',
        en: '8-turn capstone assessment across Weeks 207–215',
      },
      goal: {
        vi: 'Hoàn thành bài kiểm tra tổng kết Module 4 (Tuần 207–215) ở chuẩn CEFR B2.',
        en: 'Demonstrate integrated CEFR B2 mastery across career growth, negotiation, and leadership scenarios.',
      },
      intro: {
        vi: 'Chào mừng đến bài đánh giá tổng kết Checkpoint 19! Rachel sẽ lần lượt đặt 4 tình huống thực tế từ Tuần 207–215. Hãy trả lời sắc bén, tự nhiên và đúng chuẩn B2.',
        en: 'Welcome to your Checkpoint 19 capstone! Rachel will test four integrated scenarios from Weeks 207–215. Respond with B2 clarity and poise.',
      },
      vocab: [
        {
          en: 'capstone',
          ipa: '/ˈkæp.stoʊn/',
          vi: 'bài đánh giá tổng kết hoàn chỉnh cuối chặng',
          example: 'Passing this capstone proves you are ready for B2 leadership conversations.',
          exampleVi: 'Vượt qua bài tổng kết này chứng minh bạn đã sẵn sàng cho các cuộc hội thoại lãnh đạo chuẩn B2.',
        },
      ],
      patterns: [
        {
          en: 'Across all these scenarios, my focus is clear communication, accountability, and measurable impact.',
          vi: 'Xuyên suốt mọi tình huống, trọng tâm của tôi là giao tiếp rõ ràng, tinh thần trách nhiệm và tác động đo lường được.',
        },
      ],
      pronunciation: [
        {
          sound: 'capstone /ˈkæp.stoʊn/',
          ipa: '/ˈkæp.stoʊn/',
          tip: {
            vi: 'Nhấn âm đầu CAP: KAP-stohn.',
            en: 'Stress CAP: KAP-stohn.',
          },
          example: 'capstone · accountability · multiplier',
        },
      ],
      audioLines: [
        'I took ownership of the workflow, acted as a multiplier, and substantiated risks with data.',
        'That concludes Module 4—ready for the next level of CEFR B2!',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 8 lượt nhập vai tổng kết Checkpoint 19 với Rachel.',
          en: 'Complete the 8-turn Checkpoint 19 capstone role-play with Rachel.',
        },
      ],
      voicePromptEn:
        'I took ownership of core workflows, coached juniors with blame-free safeguards, and substantiated every timeline pushback with real data.',
      voicePromptVi:
        'Tôi đã đảm nhận các quy trình cốt lõi, kèm cặp đồng nghiệp mới bằng các chốt chặn không đổ lỗi và chứng minh mọi phản biện tiến độ bằng dữ liệu thật.',
      nextDayTeaser: {
        vi: 'Chúc mừng hoàn thành Module 4 (Tuần 207–216)! Sẵn sàng cho chặng cuối B1→B2!',
        en: 'Congrats on completing Module 4 (Weeks 207–216)! Ready for the final B1→B2 stretch!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên đánh giá tổng kết Checkpoint 19 (Module 4 · Career Growth & Leadership) cùng Giám đốc Rachel.',
          en: 'Checkpoint 19 capstone leadership assessment with Director Rachel across Weeks 207–215.',
        },
        partnerName: 'Rachel',
        learnerRole: 'Ứng viên thăng cấp Lãnh đạo (Leadership Promotion Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to your Checkpoint 19 leadership panel! First, summarize a recent win with quantifiable impact and how you delegated afterward.',
            vi: 'Chào mừng bạn đến hội đồng đánh giá Checkpoint 19! Đầu tiên, hãy tóm tắt một thành quả gần đây có số liệu và cách bạn giao việc sau đó.',
          },
          {
            speaker: 'learner',
            en: 'I took ownership of our onboarding workflow, which cut delays by twenty-five percent, then delegated weekly reporting with clear guardrails and autonomy.',
            vi: 'Em đã đảm nhận quy trình hội nhập giúp giảm 25% trễ hạn, sau đó giao lại báo cáo tuần kèm khung giới hạn rõ ràng và quyền tự chủ.',
            hint: {
              vi: 'Kết hợp "took ownership", số liệu và "delegated... with clear guardrails".',
              en: 'Combine ownership, a metric, and clear guardrails.',
            },
          },
          {
            speaker: 'partner',
            en: 'Great multiplier mindset. Next, how do you coach a junior who makes a mistake and keep retrospectives constructive?',
            vi: 'Tư duy nhân rộng rất tốt. Tiếp theo, bạn kèm cặp nhân sự mới mắc lỗi và giữ buổi nhìn lại dự án mang tính xây dựng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I treat mistakes as part of the learning curve to build safeguards, and in retros I keep a blame-free space that reframes tension into two owned quick wins.',
            vi: 'Em xem sai sót là một phần của quá trình học việc để đặt chốt chặn an toàn, và trong buổi retro em giữ không gian không đổ lỗi để chuyển căng thẳng thành hai cải tiến nhanh có người phụ trách.',
            hint: {
              vi: 'Dùng "learning curve", "safeguards", "blame-free" và "quick wins".',
              en: 'Link learning curve, safeguards, blame-free retros, and quick wins.',
            },
          },
          {
            speaker: 'partner',
            en: 'Strong people leadership. Now suppose I ask your team to ship five features in two days—what do you say?',
            vi: 'Lãnh đạo con người rất vững. Giờ giả sử tôi yêu cầu nhóm bạn phát hành 5 tính năng trong 2 ngày—bạn nói gì?',
          },
          {
            speaker: 'learner',
            en: 'I would lead with BLUF and be upfront about feasibility: to protect quality, we can either ship the top two items Wednesday or move the full launch to Friday.',
            vi: 'Em sẽ đi thẳng vào kết luận và thẳng thắn về tính khả thi: để bảo vệ chất lượng, ta có thể phát hành 2 hạng mục quan trọng nhất vào thứ Tư hoặc dời toàn bộ sang thứ Sáu.',
            hint: {
              vi: 'Phản biện lịch sự bằng BLUF, "feasibility" và hai phương án.',
              en: 'Push back with BLUF, feasibility, and two clear options.',
            },
          },
          {
            speaker: 'partner',
            en: 'Very poised. Finally, if our promotion budget is capped this quarter, how would you negotiate or follow up?',
            vi: 'Rất điềm tĩnh. Cuối cùng, nếu ngân sách thăng chức quý này bị trần hoặc đóng băng, bạn sẽ thương lượng hoặc hẹn lại thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I understand budget constraints; I would ask if there is wiggle room for a signing bonus or commit to concrete milestones with a written date in October to revisit.',
            vi: 'Em hiểu giới hạn ngân sách; em sẽ hỏi xem có khoảng linh hoạt cho khoản thưởng hay không, hoặc chốt các cột mốc cụ thể kèm lịch tháng 10 bằng văn bản để xem xét lại.',
            hint: {
              vi: 'Dùng "wiggle room" và chốt mốc + ngày hẹn "revisit" bằng văn bản.',
              en: 'Ask about wiggle room or lock in written milestones to revisit.',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w216-c1',
          label: { vi: 'Thành thạo ngôn ngữ Thành quả, Giao việc & Kèm cặp (W207–210)', en: 'Advocacy, delegation & coaching mastery' },
          description: {
            vi: 'Nêu số liệu thuyết phục, trao quyền rõ ràng và tạo an toàn tâm lý.',
            en: 'Quantified impact, delegated with guardrails, and coached safely.',
          },
          maxPoints: 5,
        },
        {
          id: 'w216-c2',
          label: { vi: 'Bản lĩnh Phản biện, Đàm phán & Điều phối (W211–215)', en: 'Pushback, negotiation & facilitation poise' },
          description: {
            vi: 'Phản biện dựa trên tính khả thi, đàm phán linh hoạt và dẫn dắt không đổ lỗi.',
            en: 'Pushed back with options, negotiated creatively, and kept retros blame-free.',
          },
          maxPoints: 5,
        },
        {
          id: 'w216-c3',
          label: { vi: 'Độ trôi chảy & Từ vựng chuẩn CEFR B2', en: 'CEFR B2 fluency & lexical range' },
          description: {
            vi: 'Sử dụng tự nhiên, chính xác bộ từ vựng lãnh đạo Module 4.',
            en: 'Used Module 4 leadership vocabulary smoothly and accurately.',
          },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_212_TO_216: LessonDay[] = [
  ...WEEK_212,
  ...WEEK_213,
  ...WEEK_214,
  ...WEEK_215,
  ...WEEK_216,
];
