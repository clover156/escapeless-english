import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_327 = buildWeekLessons({
  weekNumber: 327,
  level: 'Level B2→C1',
  weekTitleVi: 'Tâm lý học nhận thức & Thiên kiến tư duy',
  weekTitleEn: 'Cognitive Psychology & Mental Biases',
  days: [
    {
      dayNumber: 1,
      slug: 'cognitive-heuristics-dual-process',
      title: {
        vi: 'Tư duy nhanh–chậm & Lối tắt nhận thức (Heuristics)',
        en: 'Fast vs. Slow Thinking & Cognitive Heuristics',
      },
      subtitle: {
        vi: 'heuristic, cognitive load, autopilot, deliberative',
        en: 'Explain how mental shortcuts shape rapid judgments',
      },
      goal: {
        vi: 'Phân tích rạch ròi giữa phản xạ tự động (System 1) và tư duy cân nhắc (System 2) ở trình độ C1.',
        en: 'Articulate the interplay between intuitive shortcuts and analytical reasoning at C1 level.',
      },
      intro: {
        vi: 'Bộ não tiêu tốn rất nhiều năng lượng cho phân tích sâu, nên thường dùng lối tắt nhận thức (heuristics) để tiết kiệm sức. Tuần 327 mở đầu bằng ngôn ngữ học thuật dễ hiểu để gọi tên cơ chế tư duy này.',
        en: 'To conserve mental energy, the human brain relies heavily on heuristics. Week 327 equips you with precise C1 vocabulary to analyze how those shortcuts guide—and sometimes mislead—our decisions.',
      },
      vocab: [
        {
          en: 'heuristic',
          ipa: '/hjʊˈrɪs.tɪk/',
          vi: 'lối tắt nhận thức, quy tắc kinh nghiệm nhanh',
          example: 'Under tight deadlines, managers often rely on mental heuristics rather than exhaustive data.',
          exampleVi: 'Khi hạn chót gấp gáp, các nhà quản lý thường dựa vào lối tắt nhận thức thay vì dữ liệu toàn diện.',
        },
        {
          en: 'cognitive load',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv loʊd/',
          vi: 'tải nhận thức (lượng thông tin bộ não phải xử lý cùng lúc)',
          example: 'Cluttered slide decks impose unnecessary cognitive load on the audience.',
          exampleVi: 'Các trang trình chiếu rối mắt tạo ra tải nhận thức không cần thiết cho khán giả.',
        },
        {
          en: 'autopilot',
          ipa: '/ˈɔː.t̬oʊˌpaɪ.lət/',
          vi: 'chế độ tự động, làm theo thói quen vô thức',
          example: 'Routine commutes put our brains on autopilot, leaving little memory of the drive.',
          exampleVi: 'Việc đi lại hằng ngày đưa não bộ vào chế độ tự động, khiến ta ít nhớ chi tiết quãng đường.',
        },
        {
          en: 'deliberative',
          ipa: '/dɪˈlɪb.ɚ.ə.t̬ɪv/',
          vi: 'có cân nhắc kỹ lưỡng, mang tính suy xét',
          example: 'High-stakes hiring calls for a slow, deliberative evaluation process.',
          exampleVi: 'Việc tuyển dụng quan trọng đòi hỏi một quy trình đánh giá chậm rãi và cân nhắc kỹ lưỡng.',
        },
      ],
      patterns: [
        {
          en: 'When [cognitive load] spikes, we default to [autopilot] and rely on [heuristics] instead of [deliberative] analysis.',
          vi: 'Khi [tải nhận thức] tăng vọt, ta mặc định chuyển sang [chế độ tự động] và dựa vào [lối tắt tư duy] thay vì phân tích [cân nhắc kỹ].',
          note: {
            vi: 'Cấu trúc nguyên nhân–hệ quả rất tự nhiên khi bình luận tâm lý học hành vi.',
            en: 'A crisp cause-and-effect frame ideal for behavioral psychology discussions.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'heuristic /hjʊˈrɪs.tɪk/ · deliberative /dɪˈlɪb.ɚ.ə.t̬ɪv/',
          ipa: '/hjʊˈrɪs.tɪk · dɪˈlɪb.ɚ.ə.t̬ɪv/',
          tip: {
            vi: 'Nhấn âm 2 RIS trong "heuristic" (hyoo-RIS-tik) và LIB trong "deliberative".',
            en: 'Stress RIS in "heuristic" (hyoo-RIS-tik) and LIB in "deliberative".',
          },
          example: 'heuristic · cognitive load · deliberative',
        },
      ],
      audioLines: [
        'Every day, the brain processes thousands of micro-decisions by running mostly on autopilot.',
        'Mental heuristics allow us to react swiftly without exhausting our limited cognitive load.',
        'However, complex strategic choices demand slow, deliberative reasoning rather than gut instinct.',
        'Knowing when to override an automatic shortcut is the foundation of sharper judgment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm của "heuristic" và "deliberative", rồi tự ghi âm lại 1 ví dụ về tải nhận thức trong công việc.',
          en: 'Listen to the 4 lines, mirror the stress on "heuristic" and "deliberative", and record one workplace example of cognitive load.',
        },
      ],
      voicePromptEn: 'High cognitive load pushes us onto autopilot, whereas major decisions demand deliberative thinking.',
      voicePromptVi: 'Tải nhận thức cao đẩy ta vào chế độ tự động, trong khi các quyết định lớn đòi hỏi tư duy cân nhắc kỹ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích Thiên kiến xác nhận (Confirmation Bias) & làm bài kiểm tra nghe!',
        en: 'Day 2: Confirmation bias, echo chambers, and a C1 listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'confirmation-bias-echo-chambers',
      title: {
        vi: 'Thiên kiến xác nhận & Lập luận có động cơ',
        en: 'Confirmation Bias & Motivated Reasoning',
      },
      subtitle: {
        vi: 'confirmation bias, cherry-pick, motivated reasoning, counterevidence',
        en: 'Spot selective evidence gathering in debates and media',
      },
      goal: {
        vi: 'Nghe hiểu và mô tả cách con người vô thức tìm kiếm bằng chứng ủng hộ quan điểm sẵn có.',
        en: 'Comprehend and critique how people selectively filter information to protect existing beliefs.',
      },
      intro: {
        vi: 'Khi đã tin một điều gì đó, ta thường vô thức "nhặt" riêng dữ liệu có lợi và phớt lờ chứng cứ trái chiều. Hôm nay bạn luyện nghe sâu và trả lời 3 câu hỏi phân tích C1.',
        en: 'Once we form a belief, we tend to filter reality to defend it. Today you train C1 listening precision on confirmation bias and complete a 3-item comprehension quiz.',
      },
      vocab: [
        {
          en: 'confirmation bias',
          ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/',
          vi: 'thiên kiến xác nhận (chỉ tin thông tin trùng khớp với định kiến sẵn có)',
          example: 'Confirmation bias leads investors to ignore warning signs about their favorite stocks.',
          exampleVi: 'Thiên kiến xác nhận khiến nhà đầu tư phớt lờ các dấu hiệu cảnh báo về cổ phiếu họ ưa thích.',
        },
        {
          en: 'cherry-pick',
          ipa: '/ˈtʃer.i.pɪk/',
          vi: 'chọn lọc phiến diện (chỉ nhặt dữ liệu có lợi cho mình)',
          example: 'The report was criticized because the authors cherry-picked favorable statistics.',
          exampleVi: 'Báo cáo bị chỉ trích vì tác giả đã chọn lọc phiến diện các số liệu có lợi.',
        },
        {
          en: 'motivated reasoning',
          ipa: '/ˈmoʊ.t̬ə.veɪ.t̬ɪd ˈriː.zən.ɪŋ/',
          vi: 'lập luận có động cơ (tư duy để bảo vệ kết luận mong muốn thay vì tìm sự thật)',
          example: 'Instead of evaluating the policy objectively, both sides engaged in motivated reasoning.',
          exampleVi: 'Thay vì đánh giá chính sách khách quan, cả hai phía đều sa vào lập luận có động cơ.',
        },
        {
          en: 'counterevidence',
          ipa: '/ˈkaʊn.t̬ɚˌev.ə.dəns/',
          vi: 'bằng chứng phản bác, chứng cứ trái chiều',
          example: 'Genuine scientific inquiry requires actively searching for credible counterevidence.',
          exampleVi: 'Nghiên cứu khoa học thực thụ đòi hỏi phải chủ động tìm kiếm bằng chứng phản bác đáng tin cậy.',
        },
      ],
      patterns: [
        {
          en: 'Rather than weighing [counterevidence] fairly, [motivated reasoning] tempts us to [cherry-pick] data that feeds [confirmation bias].',
          vi: 'Thay vì cân nhắc [bằng chứng phản bác] công bằng, [lập luận có động cơ] khiến ta dễ [chọn lọc phiến diện] dữ liệu nuôi dưỡng [thiên kiến xác nhận].',
        },
      ],
      pronunciation: [
        {
          sound: 'confirmation /ˌkɑːn.fɚˈmeɪ.ʃən/ · counterevidence /ˈkaʊn.t̬ɚˌev.ə.dəns/',
          ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən · ˈkaʊn.t̬ɚˌev.ə.dəns/',
          tip: {
            vi: 'Nhấn âm 3 MAY trong "confirmation" và âm 1 COUN trong "counterevidence".',
            en: 'Stress MAY in "confirmation" and COUN in "counterevidence".',
          },
          example: 'confirmation · cherry-pick · counterevidence',
        },
      ],
      audioLines: [
        'Confirmation bias is rarely malicious; it is simply how the brain protects intellectual comfort.',
        'When reading an article we already agree with, we accept weak claims without scrutiny.',
        'By contrast, credible counterevidence triggers skepticism and makes us cherry-pick flaws.',
        'Recognizing motivated reasoning helps us pause before mistaking familiarity for truth.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi kiểm tra hiểu bài và thu âm lại 1 câu cảnh báo về việc chọn lọc số liệu phiến diện.',
          en: 'Listen to the passage, complete the 3-item quiz, and record a sentence critiquing selective data use.',
        },
      ],
      voicePromptEn: 'To resist confirmation bias, we must examine counterevidence instead of cherry-picking convenient facts.',
      voicePromptVi: 'Để chống lại thiên kiến xác nhận, ta phải xem xét bằng chứng phản bác thay vì chọn lọc phiến diện dữ liệu thuận tiện.',
      nextDayTeaser: {
        vi: 'Ngày 3: Hiệu ứng mỏ neo (Anchoring) & Nghệ thuật đóng khung thông tin (Framing)!',
        en: 'Day 3: Anchoring effects and how framing alters our choices!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về thiên kiến xác nhận và chọn đáp án chính xác nhất.',
          en: 'Listen carefully to the claims about confirmation bias and choose the best answer.',
        },
        items: [
          {
            id: 'w327-d2-q1',
            audioText: 'Confirmation bias is rarely malicious; it is simply how the brain protects intellectual comfort.',
            question: {
              vi: 'Theo đoạn nghe, bản chất của thiên kiến xác nhận là gì?',
              en: 'According to the clip, what primarily drives confirmation bias?',
            },
            options: [
              'Deliberate dishonesty toward colleagues',
              'The brain’s desire to protect intellectual comfort',
              'A lack of access to digital information',
              'Slow, analytical mathematical errors',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe nêu rõ thiên kiến xác nhận hiếm khi xuất phát từ ác ý, mà là cách não bảo vệ sự thoải mái về mặt nhận thức.',
              en: 'The speaker notes it is rarely malicious and stems from protecting intellectual comfort.',
            },
          },
          {
            id: 'w327-d2-q2',
            audioText: 'By contrast, credible counterevidence triggers skepticism and makes us cherry-pick flaws.',
            question: {
              vi: 'Con người thường phản ứng thế nào khi gặp bằng chứng phản bác đáng tin?',
              en: 'How do people typically react when encountering credible counterevidence?',
            },
            options: [
              'They immediately revise their core beliefs',
              'They become skeptical and look selectively for flaws',
              'They stop reading news altogether',
              'They accept weak claims without scrutiny',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Bằng chứng trái chiều thường kích hoạt sự hoài nghi và khiến ta nhặt sạn (cherry-pick flaws).',
              en: 'Counterevidence triggers skepticism and prompts people to cherry-pick flaws.',
            },
          },
          {
            id: 'w327-d2-q3',
            audioText: 'Recognizing motivated reasoning helps us pause before mistaking familiarity for truth.',
            question: {
              vi: 'Nhận diện được "motivated reasoning" mang lại lợi ích gì?',
              en: 'What benefit comes from recognizing motivated reasoning?',
            },
            options: [
              'It guarantees faster agreement in debates',
              'It eliminates all personal opinions at work',
              'It helps us avoid confusing familiarity with truth',
              'It lets us memorize statistics effortlessly',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Nhận diện cơ chế này giúp ta dừng lại trước khi nhầm lẫn sự quen thuộc với chân lý.',
              en: 'It helps us pause before mistaking familiarity for truth.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'anchoring-framing-effects',
      title: {
        vi: 'Hiệu ứng mỏ neo (Anchoring) & Đóng khung thông tin (Framing)',
        en: 'Anchoring & Framing Effects in Decision-Making',
      },
      subtitle: {
        vi: 'anchoring effect, framing, baseline, susceptible',
        en: 'Analyze how initial numbers and wording steer preferences',
      },
      goal: {
        vi: 'Giải thích được vì sao cùng một sự thật nhưng cách diễn đạt khác nhau lại dẫn tới quyết định trái ngược.',
        en: 'Explain how identical facts produce opposite choices depending on reference points and wording.',
      },
      intro: {
        vi: 'Con số đầu tiên bạn nghe trong phòng đàm phán—dù vô lý—vẫn âm thầm kéo mọi ước tính sau đó về phía nó. Hôm nay ta khám phá hiệu ứng mỏ neo và đóng khung.',
        en: 'The very first number mentioned in a negotiation quietly pulls subsequent estimates toward it. Today explores anchoring and framing in C1 discourse.',
      },
      vocab: [
        {
          en: 'anchoring effect',
          ipa: '/ˈæŋ.kɚ.ɪŋ ɪˈfekt/',
          vi: 'hiệu ứng mỏ neo (bị chi phối bởi thông tin hoặc con số đầu tiên tiếp nhận)',
          example: 'Listing an inflated original price exploits the anchoring effect to make discounts look generous.',
          exampleVi: 'Niêm yết giá gốc cao vọt là cách tận dụng hiệu ứng mỏ neo để mức giảm giá trông hào phóng hơn.',
        },
        {
          en: 'framing',
          ipa: '/ˈfreɪ.mɪŋ/',
          vi: 'cách đóng khung, cách đặt vấn đề và lựa chọn ngôn từ',
          example: 'Framing a surgery as having a 90% survival rate feels far safer than a 10% mortality rate.',
          exampleVi: 'Đóng khung ca phẫu thuật với tỷ lệ sống 90% tạo cảm giác an toàn hơn hẳn tỷ lệ tử vong 10%.',
        },
        {
          en: 'baseline',
          ipa: '/ˈbeɪs.laɪn/',
          vi: 'mốc chuẩn ban đầu để đối chiếu',
          example: 'Without an objective baseline, teams easily misjudge whether performance has improved.',
          exampleVi: 'Nếu thiếu mốc chuẩn khách quan, các nhóm rất dễ đánh giá sai mức độ cải thiện hiệu suất.',
        },
        {
          en: 'susceptible',
          ipa: '/səˈsep.tə.bəl/',
          vi: 'dễ bị ảnh hưởng, dễ tổn thương trước tác động',
          example: 'Even seasoned analysts remain susceptible to subtle framing in survey questions.',
          exampleVi: 'Ngay cả các chuyên gia phân tích dày dạn vẫn dễ bị ảnh hưởng bởi cách đặt câu hỏi tinh vi.',
        },
      ],
      patterns: [
        {
          en: 'Even experts are [susceptible] to the [anchoring effect] when no independent [baseline] challenges the initial [framing].',
          vi: 'Ngay cả chuyên gia cũng [dễ bị ảnh hưởng] bởi [hiệu ứng mỏ neo] khi không có [mốc chuẩn] độc lập nào phản biện [cách đóng khung] ban đầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'susceptible /səˈsep.tə.bəl/ · anchoring /ˈæŋ.kɚ.ɪŋ/',
          ipa: '/səˈsep.tə.bəl · ˈæŋ.kɚ.ɪŋ/',
          tip: {
            vi: 'Đọc "susceptible" là suh-SEP-tuh-buhl, tránh đọc âm "c" thành /k/.',
            en: 'Pronounce "susceptible" as suh-SEP-tuh-buhl; the "c" before "e" sounds like /s/, not /k/.',
          },
          example: 'susceptible · anchoring · baseline',
        },
      ],
      audioLines: [
        'In salary negotiations, whoever states the first figure often sets a powerful psychological anchor.',
        'Once that number takes root, subsequent counteroffers tend to hover near the initial baseline.',
        'Similarly, framing identical data around gains versus losses can reverse a boardroom vote.',
        'Staying alert to framing makes us far less susceptible to persuasive manipulation.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu mẫu với nhịp nhấn vào "anchoring", "baseline" và "susceptible", rồi ghi âm 1 ví dụ mua sắm hoặc đàm phán.',
          en: 'Read the 4 lines emphasizing "anchoring", "baseline", and "susceptible", then record a real-life shopping or negotiation example.',
        },
      ],
      voicePromptEn: 'Because everyone is susceptible to framing, we need an objective baseline to counter the anchoring effect.',
      voicePromptVi: 'Vì ai cũng dễ bị ảnh hưởng bởi cách đóng khung, ta cần một mốc chuẩn khách quan để hóa giải hiệu ứng mỏ neo.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ngụy biện chi phí chìm (Sunk Cost) & Nỗi sợ mất mát (Loss Aversion)!',
        en: 'Day 4: Why we cling to failing projects—sunk costs and loss aversion!',
      },
    },
    {
      dayNumber: 4,
      slug: 'sunk-cost-fallacy-loss-aversion',
      title: {
        vi: 'Ngụy biện chi phí chìm & Tâm lý né tránh mất mát',
        en: 'The Sunk Cost Fallacy & Loss Aversion',
      },
      subtitle: {
        vi: 'sunk cost fallacy, loss aversion, cut one’s losses, irrational escalation',
        en: 'Know when persisting becomes counterproductive',
      },
      goal: {
        vi: 'Phân biệt sự kiên trì lành mạnh với việc cố đấm ăn xôi do tiếc công sức, tiền bạc đã bỏ ra.',
        en: 'Distinguish healthy grit from irrational persistence driven by past investments.',
      },
      intro: {
        vi: 'Vì sao ta xem hết một bộ phim dở tệ chỉ vì đã mua vé, hay giữ dự án thua lỗ suốt nhiều năm? Câu trả lời nằm ở nỗi đau mất mát (loss aversion) và ngụy biện chi phí chìm.',
        en: 'Why do people sit through terrible movies just because they bought a ticket, or pour funds into failing ventures? Loss aversion and sunk costs explain why.',
      },
      vocab: [
        {
          en: 'sunk cost fallacy',
          ipa: '/sʌŋk kɔːst ˈfæl.ə.si/',
          vi: 'ngụy biện chi phí chìm (tiếp tục sai lầm chỉ vì tiếc công sức, tiền bạc đã mất)',
          example: 'Continuing a failing software rewrite just because we spent a year on it is the sunk cost fallacy.',
          exampleVi: 'Tiếp tục viết lại phần mềm thất bại chỉ vì đã tốn một năm cho nó chính là ngụy biện chi phí chìm.',
        },
        {
          en: 'loss aversion',
          ipa: '/lɔːs əˈvɜːr.ʒən/',
          vi: 'tâm lý né tránh mất mát (nỗi đau khi mất lớn hơn niềm vui khi được tương đương)',
          example: 'Behavioral economists have shown that loss aversion makes people overly cautious in career moves.',
          exampleVi: 'Các nhà kinh tế học hành vi chỉ ra rằng tâm lý né tránh mất mát khiến người ta quá dè dặt khi chuyển việc.',
        },
        {
          en: 'cut one’s losses',
          ipa: '/kʌt wʌnz ˈlɔːs.ɪz/',
          vi: 'dứt khoát cắt lỗ, dừng lại đúng lúc để tránh thiệt hại thêm',
          example: 'A disciplined founder knows when to pivot or cut their losses early.',
          exampleVi: 'Một nhà sáng lập kỷ luật biết lúc nào cần xoay trục hoặc dứt khoát cắt lỗ sớm.',
        },
        {
          en: 'irrational escalation',
          ipa: '/ɪˈræʃ.ən.əl ˌes.kəˈleɪ.ʃən/',
          vi: 'sự leo thang cam kết phi lý (càng thua càng đổ thêm nguồn lực)',
          example: 'Fear of admitting error often triggers irrational escalation in public infrastructure budgets.',
          exampleVi: 'Nỗi sợ thừa nhận sai lầm thường kích hoạt sự leo thang đầu tư phi lý trong ngân sách hạ tầng công.',
        },
      ],
      patterns: [
        {
          en: 'Driven by [loss aversion], teams fall into [irrational escalation] instead of [cutting their losses] and overcoming the [sunk cost fallacy].',
          vi: 'Bị thúc đẩy bởi [tâm lý né tránh mất mát], các đội nhóm dễ sa vào [leo thang phi lý] thay vì [cắt lỗ] và vượt qua [ngụy biện chi phí chìm].',
        },
      ],
      pronunciation: [
        {
          sound: 'fallacy /ˈfæl.ə.si/ · aversion /əˈvɜːr.ʒən/',
          ipa: '/ˈfæl.ə.si · əˈvɜːr.ʒən/',
          tip: {
            vi: 'Trong "aversion", âm "si" đọc là /ʒ/ (giống chữ "s" trong "measure"), không đọc là /ʃ/.',
            en: 'In "aversion", pronounce "-sion" with /ʒ/ (like "measure"), not /ʃ/.',
          },
          example: 'fallacy · aversion · escalation',
        },
      ],
      audioLines: [
        'Psychologically, losing a hundred dollars hurts roughly twice as much as winning a hundred feels good.',
        'That asymmetry—known as loss aversion—makes walking away from past investments agonizing.',
        'Yet past time and money are gone regardless, so clinging to them fuels the sunk cost fallacy.',
        'Clear-eyed decision-makers ask what they would choose starting fresh today, then cut their losses if needed.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trả lời to: bạn đánh giá thế nào nếu bắt đầu lại từ con số 0 hôm nay?',
          en: 'Listen to the 4 lines and answer aloud: how would you evaluate a current commitment if starting from zero today?',
        },
      ],
      voicePromptEn: 'Loss aversion fuels the sunk cost fallacy, making it hard to cut our losses before irrational escalation sets in.',
      voicePromptVi: 'Tâm lý né tránh mất mát tiếp tay cho ngụy biện chi phí chìm, khiến ta khó cắt lỗ trước khi sa vào leo thang phi lý.',
      nextDayTeaser: {
        vi: 'Ngày 5: Siêu nhận thức (Metacognition) & Chiến lược tự gỡ thiên kiến!',
        en: 'Day 5: Metacognition and practical strategies to debias your thinking!',
      },
    },
    {
      dayNumber: 5,
      slug: 'metacognition-debiasing-strategies',
      title: {
        vi: 'Siêu nhận thức (Metacognition) & Chiến lược giảm thiên kiến',
        en: 'Metacognition & Practical Debiasing Habits',
      },
      subtitle: {
        vi: 'metacognition, blind spot, steelman, intellectual humility',
        en: 'Step outside your own thoughts and test opposing views',
      },
      goal: {
        vi: 'Trình bày các kỹ thuật tư duy phản biện C1 như "steelmanning" và tự quan sát điểm mù nhận thức.',
        en: 'Explain advanced critical-thinking practices such as steelmanning and spotting cognitive blind spots.',
      },
      intro: {
        vi: 'Biết tên thiên kiến chưa đủ để miễn nhiễm với nó! Ngày 5 trang bị cho bạn bộ công cụ siêu nhận thức (thinking about thinking) để phản biện chính mình.',
        en: 'Knowing the names of biases does not automatically make us immune to them. Day 5 introduces metacognition—stepping back to audit your own reasoning.',
      },
      vocab: [
        {
          en: 'metacognition',
          ipa: '/ˌmet̬.ə.kɑːɡˈnɪʃ.ən/',
          vi: 'siêu nhận thức (khả năng tự quan sát và điều chỉnh quá trình tư duy của chính mình)',
          example: 'Journaling after major decisions cultivates metacognition over time.',
          exampleVi: 'Viết nhật ký sau các quyết định lớn giúp rèn luyện siêu nhận thức theo thời gian.',
        },
        {
          en: 'blind spot',
          ipa: '/ˈblaɪnd spɑːt/',
          vi: 'điểm mù nhận thức (sai lệch ta dễ thấy ở người khác nhưng khó nhận ra ở mình)',
          example: 'Diverse peer feedback is essential for uncovering our own analytical blind spots.',
          exampleVi: 'Phản hồi đa chiều từ đồng nghiệp rất cần thiết để phát hiện những điểm mù phân tích của chính ta.',
        },
        {
          en: 'steelman',
          ipa: '/ˈstiːl.mæn/',
          vi: 'diễn giải lập luận đối lập ở phiên bản mạnh nhất trước khi phản biện',
          example: 'Before rebutting a rival proposal, try to steelman it so you address its strongest case.',
          exampleVi: 'Trước khi bác bỏ đề xuất đối lập, hãy thử trình bày phiên bản mạnh nhất của nó để phản biện đúng trọng tâm.',
        },
        {
          en: 'intellectual humility',
          ipa: '/ˌɪn.t̬əlˈek.tʃu.əl hjuːˈmɪl.ə.t̬i/',
          vi: 'sự khiêm tốn trí tuệ (sẵn sàng thừa nhận giới hạn hiểu biết của bản thân)',
          example: 'Intellectual humility lets leaders update their stance gracefully when new evidence emerges.',
          exampleVi: 'Sự khiêm tốn trí tuệ giúp người lãnh đạo điều chỉnh lập trường một cách bản lĩnh khi có bằng chứng mới.',
        },
      ],
      patterns: [
        {
          en: 'Practicing [metacognition] and [steelmanning] opposing arguments exposes our [blind spots] and strengthens [intellectual humility].',
          vi: 'Thực hành [siêu nhận thức] và [củng cố luận điểm đối lập trước khi phản biện] giúp lộ ra [điểm mù] và bồi đắp [sự khiêm tốn trí tuệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'metacognition /ˌmet̬.ə.kɑːɡˈnɪʃ.ən/ · humility /hjuːˈmɪl.ə.t̬i/',
          ipa: '/ˌmet̬.ə.kɑːɡˈnɪʃ.ən · hjuːˈmɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm 4 NISH trong "metacognition" và âm 2 MIL trong "humility".',
            en: 'Stress NISH in "metacognition" and MIL in "humility".',
          },
          example: 'metacognition · blind spot · humility',
        },
      ],
      audioLines: [
        'Surprisingly, higher intelligence does not cure cognitive bias; in fact, clever people rationalize better.',
        'True debiasing begins with metacognition—observing your certainty as a hypothesis, not a fact.',
        'One powerful habit is to steelman an opponent’s argument before offering your critique.',
        'Combined with intellectual humility, these routines expose blind spots before they become costly errors.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thử diễn giải phiên bản mạnh nhất (steelman) của một quan điểm bạn từng không đồng ý.',
          en: 'Listen to the synthesis and practice steelmanning one viewpoint you usually disagree with.',
        },
      ],
      voicePromptEn: 'True metacognition means testing our blind spots with intellectual humility and steelmanning opposing views.',
      voicePromptVi: 'Siêu nhận thức thực thụ nghĩa là kiểm chứng điểm mù của mình bằng sự khiêm tốn trí tuệ và thấu hiểu phiên bản mạnh nhất của ý kiến trái chiều.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill phản xạ gọi tên & hóa giải thiên kiến trong 8 giây!',
        en: 'Day 6: 8-second Speed Drill on naming and countering cognitive biases!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week327-cognitive-bias-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Gọi tên & Hóa giải thiên kiến',
        en: 'Speed Drill: Spotting & Debiasing in Real Time',
      },
      subtitle: {
        vi: 'knee-jerk reaction, hindsight bias, availability heuristic, calibrate',
        en: 'Respond sharply within 8 seconds to bias scenarios',
      },
      goal: {
        vi: 'Bật phản xạ giải thích các thiên kiến phổ biến bằng tiếng Anh C1 mạch lạc trong 8 giây.',
        en: 'Diagnose everyday cognitive traps aloud in crisp C1 English within 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill kiểm tra độ nhạy ngôn ngữ học thuật: nghe tình huống thực tế và chỉ ra thiên kiến đang vận hành cùng hướng xử lý trong 8 giây!',
        en: 'Time for your Week 327 Speed Drill! Identify the bias behind each scenario and propose a sharp counterweight within 8 seconds.',
      },
      vocab: [
        {
          en: 'knee-jerk reaction',
          ipa: '/ˈniː.dʒɜːrk riˈæk.ʃən/',
          vi: 'phản ứng bộc phát theo quán tính, thiếu suy xét',
          example: 'Resist the knee-jerk reaction to blame individuals when a systemic flaw is at fault.',
          exampleVi: 'Hãy kiềm chế phản ứng bộc phát đổ lỗi cho cá nhân khi nguyên nhân nằm ở lỗi hệ thống.',
        },
        {
          en: 'hindsight bias',
          ipa: '/ˈhaɪnd.saɪt ˈbaɪ.əs/',
          vi: 'thiên kiến nhận thức muộn (nghĩ rằng "tôi biết ngay mà" sau khi việc đã xảy ra)',
          example: 'Hindsight bias makes market crashes look obvious only after they happen.',
          exampleVi: 'Thiên kiến nhận thức muộn khiến các cú sụp đổ thị trường chỉ trông hiển nhiên sau khi đã xảy ra.',
        },
        {
          en: 'availability heuristic',
          ipa: '/əˌveɪ.ləˈbɪl.ə.t̬i hjʊˈrɪs.tɪk/',
          vi: 'lối tắt sẵn có (đánh giá xác suất dựa trên ví dụ dễ nhớ gần đây thay vì thống kê thật)',
          example: 'Dramatic headlines skew risk perception through the availability heuristic.',
          exampleVi: 'Các tiêu đề giật gân làm méo mó nhận thức rủi ro thông qua lối tắt trí nhớ sẵn có.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh, cân chỉnh mức độ tự tin cho sát thực tế',
          example: 'Tracking predictions helps analysts calibrate their confidence levels accurately.',
          exampleVi: 'Theo dõi các dự đoán giúp nhà phân tích hiệu chỉnh mức độ tự tin cho sát thực tế.',
        },
      ],
      patterns: [
        {
          en: 'Instead of a [knee-jerk reaction] driven by the [availability heuristic], we should [calibrate] our estimate against base rates.',
          vi: 'Thay vì [phản ứng bộc phát] do [lối tắt trí nhớ sẵn có], ta nên [hiệu chỉnh] ước tính dựa trên tỷ lệ nền thực tế.',
        },
      ],
      pronunciation: [
        {
          sound: 'hindsight /ˈhaɪnd.saɪt/ · calibrate /ˈkæl.ə.breɪt/',
          ipa: '/ˈhaɪnd.saɪt · ˈkæl.ə.breɪt/',
          tip: {
            vi: 'Giữ rõ âm /d/ cuối "hind-" trước "sight" và âm /t/ cuối "calibrate".',
            en: 'Articulate /d/ cleanly in "hindsight" and the final /t/ in "calibrate".',
          },
          example: 'hindsight · calibrate · knee-jerk',
        },
      ],
      audioLines: [
        'After a product fails, people rarely admit they were uncertain; hindsight bias rewrites their memory.',
        'Similarly, vivid news stories trigger the availability heuristic and distort everyday risk.',
        'By pausing a knee-jerk reaction, you give yourself room to calibrate confidence with real data.',
        'Speed comes from spotting the pattern early and naming the bias concisely.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 tình huống Speed Drill trong 8 giây/câu mà không nhìn gợi ý ở lượt chạy thứ hai.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each, aiming for zero notes on round two.',
        },
      ],
      voicePromptEn: 'Rather than trusting a knee-jerk reaction or hindsight bias, calibrate your expectations with base-rate evidence.',
      voicePromptVi: 'Thay vì tin vào phản ứng bộc phát hay thiên kiến nhận thức muộn, hãy hiệu chỉnh kỳ vọng bằng dữ liệu tỷ lệ nền.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp chiến lược—Phản biện thiên kiến nhóm (Groupthink) cùng giám đốc sản phẩm!',
        en: 'Day 7: Role-play challenging groupthink and sunk costs in a strategy review!',
      },
      speedDrill: [
        {
          id: 'w327-sd1',
          promptEn: 'A colleague insists "I knew this campaign would flop all along," even though she voted for it last month. Name the bias.',
          promptVi: 'Một đồng nghiệp khẳng định "Tôi biết ngay chiến dịch này sẽ thất bại mà" dù tháng trước cô ấy tán thành. Gọi tên thiên kiến đó.',
          sampleAnswerEn: 'That is classic hindsight bias—retroactively assuming an uncertain outcome was predictable all along.',
          sampleAnswerVi: 'Đó là thiên kiến nhận thức muộn điển hình—tự cho rằng kết quả bất định vốn dĩ đã dễ đoán ngay từ đầu.',
          targetSeconds: 8,
        },
        {
          id: 'w327-sd2',
          promptEn: 'Your friend refuses to fly after seeing one plane incident on TV, even though driving is statistically riskier. Explain why.',
          promptVi: 'Bạn bạn sợ đi máy bay sau khi xem một tin sự cố trên TV dù lái xe có tỷ lệ rủi ro cao hơn. Hãy giải thích cơ chế.',
          sampleAnswerEn: 'The availability heuristic makes vivid, recent headlines feel far more probable than dry statistics.',
          sampleAnswerVi: 'Lối tắt trí nhớ sẵn có khiến các tin tức sống động gần đây có vẻ dễ xảy ra hơn hẳn số liệu thống kê khô khan.',
          targetSeconds: 8,
        },
        {
          id: 'w327-sd3',
          promptEn: 'Your team has poured six months into a feature users dislike, and someone says "We cannot stop now." How do you respond?',
          promptVi: 'Nhóm đã đổ sáu tháng vào tính năng người dùng không thích và có người nói "Giờ không thể dừng được". Bạn phản hồi sao?',
          sampleAnswerEn: 'We need to guard against the sunk cost fallacy, step back objectively, and ask if we would still build this today.',
          sampleAnswerVi: 'Ta cần cảnh giác trước ngụy biện chi phí chìm, lùi lại đánh giá khách quan và tự hỏi hôm nay có chọn làm tính năng này nữa không.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week327-decision-review-roleplay',
      title: {
        vi: 'Nhập vai: Họp phản biện chiến lược & Chống tư duy bầy đàn',
        en: 'Role-Play: Challenging Biases in a Strategy Review',
      },
      subtitle: {
        vi: 'devil’s advocate, pre-mortem, groupthink, rigorous',
        en: '6-turn strategy dialogue with Director Elena',
      },
      goal: {
        vi: 'Vận dụng khéo léo từ vựng Tuần 327 để phản biện ôn hòa, đề xuất đánh giá rủi ro trước (pre-mortem) trong cuộc họp.',
        en: 'Challenge assumptions diplomatically in a leadership meeting using Week 327 cognitive psychology terms.',
      },
      intro: {
        vi: 'Buổi tổng kết quý cùng Giám đốc Elena: cả nhóm đang quá lạc quan về một tính năng tốn nhiều chi phí. Hãy đóng vai người phản biện xây dựng (devil’s advocate) thật sắc sảo!',
        en: 'In a quarterly strategy review with Director Elena, consensus is forming too quickly around a costly bet. Step in constructively as the team’s devil’s advocate.',
      },
      vocab: [
        {
          en: 'devil’s advocate',
          ipa: '/ˈdev.əlz ˈæd.və.kət/',
          vi: 'người đóng vai phản biện ngược chiều để kiểm tra lỗ hổng lập luận',
          example: 'Let me play devil’s advocate for a moment to stress-test our revenue assumptions.',
          exampleVi: 'Hãy để tôi đóng vai phản biện ngược một chút để kiểm thử giả định doanh thu của chúng ta.',
        },
        {
          en: 'pre-mortem',
          ipa: '/ˌpriːˈmɔːr.t̬əm/',
          vi: 'phân tích giả định thất bại trước khi triển khai để phòng ngừa rủi ro',
          example: 'Running a ten-minute pre-mortem uncovered three supply-chain bottlenecks before launch.',
          exampleVi: 'Buổi phân tích tiền rủi ro mười phút đã phơi bày ba nút thắt chuỗi cung ứng trước ngày ra mắt.',
        },
        {
          en: 'groupthink',
          ipa: '/ˈɡruːp.θɪŋk/',
          vi: 'tư duy bầy đàn (đồng thuận gượng ép để tránh xung đột trong nhóm)',
          example: 'Healthy dissent is the surest antidote to corporate groupthink.',
          exampleVi: 'Sự phản biện lành mạnh là liều thuốc giải hiệu quả nhất cho tư duy bầy đàn trong doanh nghiệp.',
        },
        {
          en: 'rigorous',
          ipa: '/ˈrɪɡ.ɚ.əs/',
          vi: 'chặt chẽ, khắt khe, chuẩn xác về phương pháp',
          example: 'The board praised the team’s rigorous evaluation of counterevidence.',
          exampleVi: 'Hội đồng khen ngợi quy trình đánh giá bằng chứng phản bác chặt chẽ của đội ngũ.',
        },
      ],
      patterns: [
        {
          en: 'Before we finalize this, let me play [devil’s advocate]—a quick [pre-mortem] could keep [groupthink] from undermining a [rigorous] decision.',
          vi: 'Trước khi chốt phương án, cho phép tôi đóng vai [phản biện]—một buổi [dự báo rủi ro trước] sẽ ngăn [tư duy bầy đàn] làm suy yếu quyết định [chặt chẽ].',
        },
      ],
      pronunciation: [
        {
          sound: 'pre-mortem /ˌpriːˈmɔːr.t̬əm/ · rigorous /ˈrɪɡ.ɚ.əs/',
          ipa: '/ˌpriːˈmɔːr.t̬əm · ˈrɪɡ.ɚ.əs/',
          tip: {
            vi: 'Nhấn âm đầu RIG trong "rigorous" (RIG-er-us) với âm /ɪ/ ngắn.',
            en: 'Stress RIG in "rigorous" (RIG-er-us) with a crisp short /ɪ/.',
          },
          example: 'pre-mortem · groupthink · rigorous',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Everyone seems aligned on doubling the ad budget for Q3, so should we lock it in?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Before we do, may I play devil’s advocate so we do not slip into groupthink?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Of course—we definitely want rigorous scrutiny, especially given how much we already invested.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That past spend worries me too; I want to make sure the sunk cost fallacy is not steering us.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Fair challenge. What concrete check would you run before signing off?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s run a twenty-minute pre-mortem and review credible counterevidence from last quarter’s churn data.',
        },
      ],
      missionSteps: [
        {
          vi: 'Đóng vai đủ 6 lượt đối thoại với Giám đốc Elena và tự ghi âm bản tổng kết 1 phút về cách tránh thiên kiến khi ra quyết định.',
          en: 'Complete all 6 turns with Director Elena and record a 1-minute wrap-up on debiasing team decisions.',
        },
      ],
      voicePromptEn: 'Playing devil’s advocate with a brief pre-mortem protects teams from groupthink and the sunk cost fallacy.',
      voicePromptVi: 'Đóng vai phản biện cùng một buổi dự báo rủi ro ngắn giúp đội nhóm tránh tư duy bầy đàn và ngụy biện chi phí chìm.',
      nextDayTeaser: {
        vi: 'Tuần 328: Trí tuệ cảm xúc nâng cao & Điều hòa xung đột!',
        en: 'Week 328: Advanced Emotional Intelligence & Conflict Regulation!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp chốt ngân sách Q3 cùng Giám đốc Elena: bạn khéo léo chỉ ra rủi ro tư duy bầy đàn và thiên kiến.',
          en: 'Q3 budget sign-off with Director Elena: diplomatically surface groupthink and sunk cost risks.',
        },
        partnerName: 'Elena',
        learnerRole: 'Chiến lược gia phản biện (Strategy Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Everyone around the table is thrilled about doubling our Q3 spend on this campaign. Ready to approve?',
            vi: 'Mọi người quanh bàn đều hào hứng tăng gấp đôi chi phí chiến dịch Q3. Sẵn sàng thông qua chứ?',
          },
          {
            speaker: 'learner',
            en: 'Before we lock it in, let me play devil’s advocate for two minutes so we guard against groupthink.',
            vi: 'Trước khi chốt, cho phép tôi đóng vai phản biện hai phút để chúng ta phòng tránh tư duy bầy đàn nhé.',
            hint: {
              vi: 'Dùng "play devil’s advocate" và "groupthink".',
              en: 'Use "play devil’s advocate" and "groupthink".',
            },
          },
          {
            speaker: 'partner',
            en: 'Go ahead—I value rigorous debate, especially since we have already poured six months into building this.',
            vi: 'Cứ nói đi—tôi đánh giá cao tranh luận chặt chẽ, nhất là khi ta đã đổ sáu tháng xây dựng nó rồi.',
          },
          {
            speaker: 'learner',
            en: 'That past investment is actually why we must watch out for the sunk cost fallacy and confirmation bias.',
            vi: 'Khoản đầu tư cũ đó chính là lý do ta phải dè chừng ngụy biện chi phí chìm và thiên kiến xác nhận.',
            hint: {
              vi: 'Nhắc tới "sunk cost fallacy" và "confirmation bias".',
              en: 'Reference "sunk cost fallacy" and "confirmation bias".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sharp point. How can we stress-test our optimism without slowing the launch down for weeks?',
            vi: 'Ý sắc đấy. Làm sao kiểm thử sự lạc quan của ta mà không làm chậm ngày ra mắt nhiều tuần?',
          },
          {
            speaker: 'learner',
            en: 'A focused twenty-minute pre-mortem and an honest review of counterevidence will calibrate our plan fast.',
            vi: 'Một buổi dự báo tiền rủi ro hai mươi phút cùng việc rà soát trung thực các bằng chứng phản bác sẽ giúp hiệu chỉnh kế hoạch rất nhanh.',
            hint: {
              vi: 'Đề xuất "pre-mortem", "counterevidence" và "calibrate".',
              en: 'Propose a "pre-mortem", "counterevidence", and "calibrate".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_328 = buildWeekLessons({
  weekNumber: 328,
  level: 'Level B2→C1',
  weekTitleVi: 'Trí tuệ cảm xúc nâng cao & Điều hòa xung đột',
  weekTitleEn: 'Advanced Emotional Intelligence & Conflict',
  days: [
    {
      dayNumber: 1,
      slug: 'emotional-granularity-self-regulation',
      title: {
        vi: 'Độ mịn cảm xúc (Emotional Granularity) & Tự điều hòa',
        en: 'Emotional Granularity & Self-Regulation',
      },
      subtitle: {
        vi: 'emotional granularity, amygdala hijack, trigger, composure',
        en: 'Name nuanced feelings before reacting under stress',
      },
      goal: {
        vi: 'Diễn đạt trạng thái tâm lý chi tiết hơn thay vì chỉ nói chung chung "tức" hay "căng thẳng".',
        en: 'Replace vague labels like "stressed" with high-resolution emotional vocabulary at C1 level.',
      },
      intro: {
        vi: 'Nghiên cứu cho thấy người gọi tên chính xác sắc thái cảm xúc (thất vọng, bất lực hay bị xem nhẹ) điều hòa phản ứng tốt hơn hẳn. Tuần 328 bắt đầu bằng nghệ thuật tự chủ nội tâm.',
        en: 'Research shows that labeling emotions with precision lowers physiological stress. Week 328 opens with the C1 vocabulary of emotional granularity and composure.',
      },
      vocab: [
        {
          en: 'emotional granularity',
          ipa: '/ɪˈmoʊ.ʃən.əl ˌɡræn.jəˈlær.ə.t̬i/',
          vi: 'độ mịn cảm xúc (khả năng phân biệt và gọi tên chính xác các sắc thái cảm xúc)',
          example: 'High emotional granularity helps leaders distinguish frustration from genuine fear.',
          exampleVi: 'Độ mịn cảm xúc cao giúp nhà lãnh đạo phân biệt được sự bực bội với nỗi sợ thực sự.',
        },
        {
          en: 'amygdala hijack',
          ipa: '/əˈmɪɡ.də.lə ˈhaɪ.dʒæk/',
          vi: 'trạng thái bị hạch hạnh nhân chi phối (phản ứng cảm xúc bùng phát lấn át lý trí)',
          example: 'Taking three slow breaths interrupts an amygdala hijack during harsh criticism.',
          exampleVi: 'Hít thở chậm ba nhịp giúp ngắt trạng thái bùng phát cảm xúc khi nhận lời chỉ trích gay gắt.',
        },
        {
          en: 'trigger',
          ipa: '/ˈtrɪɡ.ɚ/',
          vi: 'tác nhân kích hoạt phản ứng cảm xúc mạnh',
          example: 'Recognizing your personal triggers prevents minor slights from spiraling.',
          exampleVi: 'Nhận diện tác nhân kích hoạt của bản thân giúp ngăn những va chạm nhỏ leo thang.',
        },
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'sự điềm tĩnh, phong thái vững vàng trước áp lực',
          example: 'She maintained remarkable composure even when the client questioned her integrity.',
          exampleVi: 'Cô ấy giữ được sự điềm tĩnh đáng nể ngay cả khi khách hàng nghi ngờ uy tín của mình.',
        },
      ],
      patterns: [
        {
          en: 'By cultivating [emotional granularity], you can spot a [trigger] early, avoid an [amygdala hijack], and preserve your [composure].',
          vi: 'Bằng cách rèn luyện [độ mịn cảm xúc], bạn có thể nhận ra [tác nhân kích hoạt] sớm, tránh [bùng phát cảm xúc] và giữ vững [sự điềm tĩnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'amygdala /əˈmɪɡ.də.lə/ · composure /kəmˈpoʊ.ʒɚ/',
          ipa: '/əˈmɪɡ.də.lə · kəmˈpoʊ.ʒɚ/',
          tip: {
            vi: 'Nhấn âm 2 MIG trong "amygdala" (uh-MIG-duh-luh) và dùng âm /ʒ/ trong "composure".',
            en: 'Stress MIG in "amygdala" (uh-MIG-duh-luh) and keep the smooth /ʒ/ in "composure".',
          },
          example: 'amygdala · granularity · composure',
        },
      ],
      audioLines: [
        'Saying "I feel bad" gives your brain very little actionable guidance on what to do next.',
        'Emotional granularity lets you discern whether you feel overlooked, depleted, or quietly anxious.',
        'When a sudden trigger hits, an amygdala hijack can push you into regrettable words within seconds.',
        'Naming the exact feeling creates tiny breathing room to restore composure and respond thoughtfully.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử thay từ "angry" bằng 3 sắc thái cụ thể hơn khi thu âm giọng nói.',
          en: 'Listen to the 4 lines and record a short reflection replacing "angry" with three more precise emotional nuances.',
        },
      ],
      voicePromptEn: 'Emotional granularity creates space between a sudden trigger and an amygdala hijack, protecting your composure.',
      voicePromptVi: 'Độ mịn cảm xúc tạo ra khoảng dừng giữa tác nhân kích hoạt và cơn bùng phát cảm xúc, giúp bảo vệ sự điềm tĩnh.',
      nextDayTeaser: {
        vi: 'Ngày 2: Thấu cảm nhận thức (Cognitive Empathy) & Xác nhận cảm xúc người đối diện!',
        en: 'Day 2: Cognitive empathy versus emotional contagion!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cognitive-empathy-active-validation',
      title: {
        vi: 'Thấu cảm nhận thức & Xác nhận cảm xúc (Validation)',
        en: 'Cognitive Empathy & Active Validation',
      },
      subtitle: {
        vi: 'cognitive empathy, validate, project onto, attentive',
        en: 'Understand another viewpoint without losing boundaries',
      },
      goal: {
        vi: 'Phân biệt thấu cảm lý trí với việc bị cuốn theo cảm xúc người khác, đồng thời biết cách lắng nghe xác nhận cảm xúc.',
        en: 'Differentiate perspective-taking from absorbing others’ distress, and validate concerns effectively.',
      },
      intro: {
        vi: 'Thấu cảm không có nghĩa là phải đồng tình với mọi yêu sách hay kiệt sức theo cảm xúc của người khác. Hôm nay bạn học cách xác nhận cảm xúc (validate) khéo léo mà vẫn giữ ranh giới.',
        en: 'Empathy does not require agreeing with every claim or drowning in someone else’s stress. Today focuses on active validation and cognitive empathy.',
      },
      vocab: [
        {
          en: 'cognitive empathy',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˈem.pə.θi/',
          vi: 'thấu cảm nhận thức (hiểu rõ góc nhìn của người khác mà không bị cảm xúc cuốn trôi)',
          example: 'Negotiators rely on cognitive empathy to anticipate what the other party truly values.',
          exampleVi: 'Người đàm phán dựa vào thấu cảm nhận thức để dự đoán điều đối phương thực sự coi trọng.',
        },
        {
          en: 'validate',
          ipa: '/ˈvæl.ə.deɪt/',
          vi: 'công nhận, xác nhận rằng cảm xúc hoặc góc nhìn của ai đó là hợp lý',
          example: 'You can validate a teammate’s frustration without agreeing to miss the deadline.',
          exampleVi: 'Bạn có thể công nhận sự bực dọc của đồng nghiệp mà không cần đồng ý trễ hạn chót.',
        },
        {
          en: 'project onto',
          ipa: '/prəˈdʒekt ˈɑːn.tuː/',
          vi: 'phóng chiếu (gán ghép cảm xúc hoặc động cơ của mình lên người khác)',
          example: 'Be careful not to project your own anxiety onto a quiet colleague.',
          exampleVi: 'Hãy cẩn thận đừng phóng chiếu nỗi lo của chính bạn lên một đồng nghiệp ít nói.',
        },
        {
          en: 'attentive',
          ipa: '/əˈten.t̬ɪv/',
          vi: 'chú tâm, lắng nghe trọn vẹn',
          example: 'Attentive listening without interrupting signals respect far louder than quick advice.',
          exampleVi: 'Lắng nghe chú tâm mà không ngắt lời thể hiện sự tôn trọng mạnh mẽ hơn hẳn lời khuyên vội.',
        },
      ],
      patterns: [
        {
          en: 'Through [attentive] listening and [cognitive empathy], we can [validate] someone’s concern without [projecting] assumptions [onto] them.',
          vi: 'Qua việc lắng nghe [chú tâm] và [thấu cảm nhận thức], ta có thể [công nhận] nỗi bận tâm của họ mà không [phóng chiếu] giả định lên họ.',
        },
      ],
      pronunciation: [
        {
          sound: 'validate /ˈvæl.ə.deɪt/ · attentive /əˈten.t̬ɪv/',
          ipa: '/ˈvæl.ə.deɪt · əˈten.t̬ɪv/',
          tip: {
            vi: 'Động từ "project" nhấn âm 2 (pruh-JEKT), khác danh từ "project" nhấn âm 1.',
            en: 'As a verb, "project" stresses the second syllable (pruh-JEKT), unlike the noun.',
          },
          example: 'validate · attentive · project onto',
        },
      ],
      audioLines: [
        'Many people confuse empathy with absorbing everyone else’s stress until they burn out.',
        'Cognitive empathy means accurately mapping another person’s perspective while staying grounded.',
        'When someone vents, attentive listening allows you to validate their feelings before proposing fixes.',
        'Checking your own assumptions also stops you from projecting hidden motives onto innocent remarks.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói 1 câu xác nhận cảm xúc của đồng nghiệp nhưng vẫn giữ vững nguyên tắc công việc.',
          en: 'Listen and practice one sentence validating a teammate’s frustration while holding a clear boundary.',
        },
      ],
      voicePromptEn: 'Attentive listening and cognitive empathy let us validate someone’s frustration without projecting our own fears.',
      voicePromptVi: 'Lắng nghe chú tâm và thấu cảm nhận thức giúp ta công nhận sự bức xúc của người khác mà không phóng chiếu nỗi sợ của mình.',
      nextDayTeaser: {
        vi: 'Ngày 3: Giao tiếp bất bạo động (NVC) & Gỡ bỏ thế phòng thủ!',
        en: 'Day 3: Nonviolent Communication and disarming defensiveness!',
      },
    },
    {
      dayNumber: 3,
      slug: 'nonviolent-communication-i-statements',
      title: {
        vi: 'Giao tiếp bất bạo động (NVC) & Diễn đạt nhu cầu cốt lõi',
        en: 'Nonviolent Communication & Expressing Needs',
      },
      subtitle: {
        vi: 'nonviolent communication, defensiveness, underlying need, disarming',
        en: 'Replace blame with observable facts and clear requests',
      },
      goal: {
        vi: 'Chuyển hóa lời trách móc dễ gây tự ái thành nhận xét khách quan gắn với nhu cầu rõ ràng.',
        en: 'Reframe accusatory remarks into objective observations paired with underlying needs.',
      },
      intro: {
        vi: 'Những câu mở đầu bằng "Bạn luôn luôn..." hay "Bạn chẳng bao giờ..." lập tức dựng lên bức tường phòng thủ. Hôm nay bạn thực hành cấu trúc giao tiếp tháo gỡ căng thẳng.',
        en: 'Sentences starting with "You always" trigger instant pushback. Day 3 teaches you disarming C1 phrasing rooted in Nonviolent Communication.',
      },
      vocab: [
        {
          en: 'nonviolent communication',
          ipa: '/ˌnɑːnˈvaɪə.lənt kəˌmjuː.nəˈkeɪ.ʃən/',
          vi: 'giao tiếp bất bạo động (tách quan sát khách quan khỏi phán xét để nói về cảm xúc và nhu cầu)',
          example: 'Nonviolent communication transforms blame-heavy meetings into collaborative problem-solving.',
          exampleVi: 'Giao tiếp bất bạo động biến những cuộc họp nặng tính đổ lỗi thành quá trình hợp tác giải quyết vấn đề.',
        },
        {
          en: 'defensiveness',
          ipa: '/dɪˈfen.sɪv.nəs/',
          vi: 'tâm thế phòng thủ, phản ứng tự vệ khi cảm thấy bị công kích',
          example: 'Sweeping generalizations immediately spark defensiveness in performance reviews.',
          exampleVi: 'Những nhận xét quy chụp chung chung lập tức khơi dậy tâm thế phòng thủ trong buổi đánh giá nhân sự.',
        },
        {
          en: 'underlying need',
          ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ niːd/',
          vi: 'nhu cầu ẩn sau hành vi hoặc lời phàn nàn',
          example: 'Behind sharp complaints about schedules often lies an underlying need for predictability.',
          exampleVi: 'Đằng sau những phàn nàn gay gắt về lịch trình thường là nhu cầu sâu xa về sự ổn định dễ dự đoán.',
        },
        {
          en: 'disarming',
          ipa: '/dɪsˈɑːr.mɪŋ/',
          vi: 'có tác dụng hóa giải căng thẳng, làm dịu sự đối đầu',
          example: 'Opening with a disarming admission of your own oversight lowers hostility fast.',
          exampleVi: 'Mở đầu bằng sự thừa nhận nhẹ nhàng về thiếu sót của bản thân giúp hạ nhiệt đối đầu rất nhanh.',
        },
      ],
      patterns: [
        {
          en: 'Instead of triggering [defensiveness], a [disarming] focus on observable facts reveals each person’s [underlying need].',
          vi: 'Thay vì kích hoạt [tâm thế phòng thủ], cách tiếp cận [hóa giải căng thẳng] tập trung vào dữ kiện quan sát được sẽ làm rõ [nhu cầu ẩn sau] của mỗi bên.',
        },
      ],
      pronunciation: [
        {
          sound: 'defensiveness /dɪˈfen.sɪv.nəs/ · underlying /ˌʌn.dɚˈlaɪ.ɪŋ/',
          ipa: '/dɪˈfen.sɪv.nəs · ˌʌn.dɚˈlaɪ.ɪŋ/',
          tip: {
            vi: 'Nhấn âm FEN trong "defensiveness" và LY trong "underlying".',
            en: 'Stress FEN in "defensiveness" and LY in "underlying".',
          },
          example: 'defensiveness · underlying · disarming',
        },
      ],
      audioLines: [
        'Accusatory phrasing puts listeners on trial, guaranteeing defensiveness before the facts are heard.',
        'Nonviolent communication separates neutral observations from moral judgments or labels.',
        'Once you name your own feeling and underlying need, the conversation turns remarkably disarming.',
        'People become far more willing to cooperate when they feel heard rather than indicted.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và chuyển câu "You never send updates on time!" thành lời đề nghị theo tinh thần NVC.',
          en: 'Listen and rewrite "You never send updates on time!" into a disarming NVC observation and request.',
        },
      ],
      voicePromptEn: 'Addressing an underlying need with disarming clarity prevents defensiveness and invites real collaboration.',
      voicePromptVi: 'Chạm tới nhu cầu cốt lõi bằng sự rõ ràng nhẹ nhàng giúp ngăn tâm thế phòng thủ và mở ra hợp tác thực chất.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe tình huống hạ nhiệt xung đột căng thẳng & làm Listening Quiz!',
        en: 'Day 4: De-escalating heated disagreements + C1 Listening Quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'de-escalating-heated-disagreements',
      title: {
        vi: 'Hạ nhiệt tranh luận căng thẳng & Tìm điểm chung',
        en: 'De-escalating Heated Disagreements in Real Time',
      },
      subtitle: {
        vi: 'de-escalate, volatile, common ground, reframe',
        en: 'Listen to real-time conflict de-escalation techniques',
      },
      goal: {
        vi: 'Nghe hiểu chiến lược hạ nhiệt xung đột (de-escalation) và đóng khung lại vấn đề để tìm điểm chung.',
        en: 'Comprehend practical de-escalation moves and practice reframing polarized positions.',
      },
      intro: {
        vi: 'Khi cuộc họp trở nên căng thẳng (volatile), người có trí tuệ cảm xúc cao không đổ thêm dầu vào lửa mà khéo léo chuyển từ đối đầu cá nhân sang giải quyết bài toán chung. Làm quiz nghe hôm nay nhé!',
        en: 'When discussions turn volatile, emotionally agile speakers shift energy away from personal friction toward shared goals. Listen closely and complete today’s 3-item quiz.',
      },
      vocab: [
        {
          en: 'de-escalate',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          vi: 'hạ nhiệt, làm dịu cường độ căng thẳng hoặc xung đột',
          example: 'Lowering your vocal pace and volume is a proven way to de-escalate a heated call.',
          exampleVi: 'Hạ tốc độ và âm lượng giọng nói là cách hiệu quả để hạ nhiệt một cuộc gọi căng thẳng.',
        },
        {
          en: 'volatile',
          ipa: '/ˈvɑː.lə.t̬əl/',
          vi: 'dễ bùng nổ, bất ổn, thay đổi đột ngột',
          example: 'Without clear norms, online comment threads turn volatile surprisingly quickly.',
          exampleVi: 'Nếu thiếu quy tắc rõ ràng, các luồng bình luận trực tuyến dễ trở nên bùng nổ rất nhanh.',
        },
        {
          en: 'common ground',
          ipa: '/ˌkɑː.mən ˈɡraʊnd/',
          vi: 'điểm chung, lợi ích hoặc mục tiêu tương đồng giữa hai phía',
          example: 'Even fierce competitors can find common ground on industry safety standards.',
          exampleVi: 'Ngay cả những đối thủ gay gắt vẫn có thể tìm thấy điểm chung về tiêu chuẩn an toàn ngành.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'định khung lại, diễn giải vấn đề theo góc nhìn mới tích cực hơn',
          example: 'She expertly reframed the budget dispute as a shared trade-off about customer value.',
          exampleVi: 'Cô ấy khéo léo định khung lại tranh cãi ngân sách thành bài toán đánh đổi chung về giá trị khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'To [de-escalate] a [volatile] exchange, try to [reframe] the clash around shared [common ground].',
          vi: 'Để [hạ nhiệt] một cuộc trao đổi [dễ bùng nổ], hãy thử [định khung lại] mâu thuẫn xoay quanh [điểm chung] đôi bên.',
        },
      ],
      pronunciation: [
        {
          sound: 'volatile /ˈvɑː.lə.t̬əl/ · de-escalate /ˌdiːˈes.kə.leɪt/',
          ipa: '/ˈvɑː.lə.t̬əl · ˌdiːˈes.kə.leɪt/',
          tip: {
            vi: 'Nhấn âm đầu VOL trong "volatile" (VAH-luh-tuhl), khác với giọng Anh đọc "-tail".',
            en: 'In US English, "volatile" ends in /-təl/ (VAH-luh-tuhl), not /-taɪl/.',
          },
          example: 'volatile · de-escalate · reframe',
        },
      ],
      audioLines: [
        'In a volatile disagreement, matching the other person’s volume only pours fuel on the fire.',
        'Skilled mediators de-escalate tension by slowing down and summarizing the speaker’s point accurately.',
        'Once emotions settle slightly, you can reframe the argument from "who is right" to "what solves this".',
        'Highlighting even a small patch of common ground restores momentum toward an agreement.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu hỏi Listening Quiz và thu âm 1 câu mở đầu giúp định khung lại tranh luận.',
          en: 'Listen, complete the 3-item Listening Quiz, and record one line reframing a tense debate.',
        },
      ],
      voicePromptEn: 'Slowing our pace helps de-escalate volatile moments so we can reframe the issue around common ground.',
      voicePromptVi: 'Nói chậm lại giúp hạ nhiệt những khoảnh khắc dễ bùng nổ để ta định khung lại vấn đề xoay quanh điểm chung.',
      nextDayTeaser: {
        vi: 'Ngày 5: An toàn tâm lý (Psychological Safety) & Phản hồi thẳng thắn!',
        en: 'Day 5: Psychological safety and candid team accountability!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các câu hướng dẫn điều hòa xung đột và chọn đáp án đúng nhất.',
          en: 'Listen to the conflict-regulation insights and select the correct answer.',
        },
        items: [
          {
            id: 'w328-d4-q1',
            audioText: 'In a volatile disagreement, matching the other person’s volume only pours fuel on the fire.',
            question: {
              vi: 'Hành động nào làm cuộc tranh luận căng thẳng trở nên tệ hơn?',
              en: 'What makes a volatile disagreement worse?',
            },
            options: [
              'Asking for a short break',
              'Matching the other speaker’s raised volume',
              'Summarizing the other person’s view',
              'Looking for shared goals',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nâng âm lượng ngang với người đang nóng giận chỉ đổ thêm dầu vào lửa.',
              en: 'Matching raised volume escalates tension further.',
            },
          },
          {
            id: 'w328-d4-q2',
            audioText: 'Skilled mediators de-escalate tension by slowing down and summarizing the speaker’s point accurately.',
            question: {
              vi: 'Người hòa giải giỏi làm gì trước tiên để hạ nhiệt căng thẳng?',
              en: 'What do skilled mediators do to de-escalate tension?',
            },
            options: [
              'They interrupt to correct factual mistakes',
              'They change the subject immediately',
              'They slow down and summarize the speaker’s point accurately',
              'They assign blame to end the debate fast',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Họ giảm tốc độ và tóm tắt chuẩn xác ý của người nói để đối phương cảm thấy được lắng nghe.',
              en: 'They slow down and accurately summarize what the speaker said.',
            },
          },
          {
            id: 'w328-d4-q3',
            audioText: 'Once emotions settle slightly, you can reframe the argument from "who is right" to "what solves this".',
            question: {
              vi: 'Mục đích của việc định khung lại (reframe) tranh luận là gì?',
              en: 'What is the goal of reframing the argument?',
            },
            options: [
              'Shifting focus from winning an argument to finding a solution',
              'Proving that both sides made equal mistakes',
              'Avoiding future meetings on difficult topics',
              'Keeping personal feelings out of all decisions',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Định khung lại giúp chuyển trọng tâm từ "ai đúng" sang "cách nào giải quyết vấn đề".',
              en: 'It shifts the focus from "who is right" to "what solves this".',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'psychological-safety-accountability',
      title: {
        vi: 'An toàn tâm lý & Phản hồi thẳng thắn mang tính xây dựng',
        en: 'Psychological Safety & Candid Accountability',
      },
      subtitle: {
        vi: 'psychological safety, candor, constructive friction, owning up',
        en: 'Balance warmth with high standards in team culture',
      },
      goal: {
        vi: 'Giải thích vì sao an toàn tâm lý không phải là né tránh góp ý khó, mà là dám nói thật không sợ bị trù dập.',
        en: 'Clarify that psychological safety enables tough, honest debates rather than artificial politeness.',
      },
      intro: {
        vi: 'Nhiều người hiểu nhầm an toàn tâm lý là "lúc nào cũng khen cho vui". Thực tế, đó là môi trường đủ tin cậy để mọi người dám phản biện thẳng thắn (candor) và nhận trách nhiệm.',
        en: 'Psychological safety is often mistaken for endless niceness. In truth, it creates the trust needed for candid critique and personal accountability.',
      },
      vocab: [
        {
          en: 'psychological safety',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/',
          vi: 'sự an toàn tâm lý (niềm tin rằng lên tiếng góp ý hay nhận sai sẽ không bị trừng phạt hoặc chế giễu)',
          example: 'Psychological safety encourages junior engineers to flag risks early without fear.',
          exampleVi: 'Sự an toàn tâm lý khuyến khích kỹ sư trẻ báo sớm rủi ro mà không sợ bị khiển trách.',
        },
        {
          en: 'candor',
          ipa: '/ˈkæn.dɚ/',
          vi: 'sự thẳng thắn, chân thành không vòng vo',
          example: 'Warmth paired with direct candor builds far deeper trust than vague praise.',
          exampleVi: 'Sự ấm áp đi kèm thẳng thắn trực diện xây dựng niềm tin sâu sắc hơn hẳn lời khen mơ hồ.',
        },
        {
          en: 'constructive friction',
          ipa: '/kənˈstrʌk.tɪv ˈfrɪk.ʃən/',
          vi: 'ma sát mang tính xây dựng (tranh luận gay gắt về ý tưởng để tìm giải pháp tốt hơn)',
          example: 'Great product teams welcome constructive friction over polite silence.',
          exampleVi: 'Các đội ngũ sản phẩm xuất sắc hoan nghênh ma sát mang tính xây dựng hơn là sự im lặng lịch sự.',
        },
        {
          en: 'owning up',
          ipa: '/ˈoʊ.nɪŋ ʌp/',
          vi: 'dám thẳng thắn nhận lỗi hoặc trách nhiệm về mình',
          example: 'Owning up to a miscalculation quickly earns respect across the entire department.',
          exampleVi: 'Thẳng thắn nhận trách nhiệm về một tính toán sai nhanh chóng mang lại sự tôn trọng từ cả phòng ban.',
        },
      ],
      patterns: [
        {
          en: 'True [psychological safety] invites [candor] and [constructive friction] while making [owning up] to mistakes a norm.',
          vi: '[An toàn tâm lý] thực thụ mở đường cho [sự thẳng thắn] và [ma sát xây dựng], đồng thời biến việc [nhận trách nhiệm] thành chuẩn mực.',
        },
      ],
      pronunciation: [
        {
          sound: 'psychological /ˌsaɪ.kəˈlɑː.dʒɪ.kəl/ · candor /ˈkæn.dɚ/',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl · ˈkæn.dɚ/',
          tip: {
            vi: 'Chữ "p" đầu "psychological" câm hoàn toàn: sy-kuh-LAH-ji-kuhl.',
            en: 'The initial "p" in "psychological" is silent: sy-kuh-LAH-ji-kuhl.',
          },
          example: 'psychological · candor · friction',
        },
      ],
      audioLines: [
        'Psychological safety never means lowering standards or avoiding uncomfortable truths.',
        'On the contrary, it gives colleagues confidence to speak with candor when a plan looks flawed.',
        'Healthy organizations distinguish constructive friction about ideas from personal attacks.',
        'When leaders model owning up to errors, everyone else feels safe enough to learn openly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm 1 đoạn 45 giây phân biệt "an toàn tâm lý" với "dễ dãi né tránh góp ý".',
          en: 'Listen and record a 45-second reflection distinguishing psychological safety from artificial niceness.',
        },
      ],
      voicePromptEn: 'Psychological safety fuels candor and constructive friction, empowering people to grow by owning up to mistakes.',
      voicePromptVi: 'An toàn tâm lý thúc đẩy sự thẳng thắn và ma sát xây dựng, giúp mọi người trưởng thành nhờ dám nhận sai.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill ứng biến ngoại giao trong các tình huống xung đột!',
        en: 'Day 6: Speed Drill on diplomatic responses under pressure!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week328-conflict-eq-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giao tiếp khéo léo dưới áp lực',
        en: 'Speed Drill: Navigating Conflict with Emotional Intelligence',
      },
      subtitle: {
        vi: 'empathic, stonewalling, diplomatic, conciliatory',
        en: 'Respond calmly and constructively in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh bằng ngôn từ điềm tĩnh, thấu cảm và ngoại giao trước các tình huống căng thẳng.',
        en: 'Deliver calm, diplomatic, and empathic responses to workplace friction within 8 seconds.',
      },
      intro: {
        vi: 'Trong xung đột, khoảng dừng 8 giây đủ để bạn chọn ngôn từ hòa giải thay vì phản ứng phòng thủ. Vào bài Speed Drill Tuần 328 ngay thôi!',
        en: 'In tense moments, eight seconds is all you have to choose diplomacy over defensiveness. Let’s run your Week 328 Speed Drill!',
      },
      vocab: [
        {
          en: 'empathic',
          ipa: '/emˈpæθ.ɪk/',
          vi: 'giàu sự thấu cảm, thấu hiểu cảm xúc đối phương',
          example: 'An empathic opening phrase can soften even the toughest client escalation.',
          exampleVi: 'Một câu mở đầu giàu thấu cảm có thể làm dịu ngay cả tình huống khách hàng căng thẳng nhất.',
        },
        {
          en: 'stonewalling',
          ipa: '/ˈstoʊn.wɔː.lɪŋ/',
          vi: 'thái độ đóng băng, im lặng né tránh đối thoại hoặc từ chối hợp tác',
          example: 'Stonewalling during disagreements leaves core problems festering underneath.',
          exampleVi: 'Thái độ im lặng đóng băng khi bất đồng khiến vấn đề cốt lõi âm ỉ kéo dài bên dưới.',
        },
        {
          en: 'diplomatic',
          ipa: '/ˌdɪp.ləˈmæt̬.ɪk/',
          vi: 'khéo léo, mang tính ngoại giao, giữ thể diện cho đôi bên',
          example: 'She found a diplomatic way to reject the flawed draft without discouraging the intern.',
          exampleVi: 'Cô ấy tìm ra cách khéo léo để từ chối bản nháp lỗi mà không làm thực tập sinh nản lòng.',
        },
        {
          en: 'conciliatory',
          ipa: '/kənˈsɪl.i.ə.tɔːr.i/',
          vi: 'có thiện chí hòa giải, xoa dịu bất đồng',
          example: 'His conciliatory tone helped both departments return to the negotiating table.',
          exampleVi: 'Giọng điệu thiện chí hòa giải của anh ấy giúp hai phòng ban quay lại bàn đàm phán.',
        },
      ],
      patterns: [
        {
          en: 'Rather than [stonewalling], adopting a [diplomatic] and [conciliatory] tone shows [empathic] leadership.',
          vi: 'Thay vì [đóng băng im lặng], việc giữ giọng điệu [khéo léo] và [thiện chí hòa giải] thể hiện bản lĩnh lãnh đạo [giàu thấu cảm].',
        },
      ],
      pronunciation: [
        {
          sound: 'conciliatory /kənˈsɪl.i.ə.tɔːr.i/ · empathic /emˈpæθ.ɪk/',
          ipa: '/kənˈsɪl.i.ə.tɔːr.i · emˈpæθ.ɪk/',
          tip: {
            vi: 'Nhấn âm SIL trong "conciliatory" (kuhn-SIL-ee-uh-tor-ee) và PATH trong "empathic".',
            en: 'Stress SIL in "conciliatory" (kuhn-SIL-ee-uh-tor-ee) and PATH in "empathic".',
          },
          example: 'conciliatory · empathic · diplomatic',
        },
      ],
      audioLines: [
        'Stonewalling—shutting down and refusing to engage—signals threat just as strongly as shouting.',
        'By contrast, a conciliatory gesture invites dialogue without surrendering your core boundary.',
        'Diplomatic phrasing protects the relationship while keeping the critique focused on behavior.',
        'Try answering each drill prompt in an empathic, unhurried voice.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu với giọng nói điềm tĩnh, không vội vã.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each using a calm, steady pace.',
        },
      ],
      voicePromptEn: 'When stonewalling threatens progress, a diplomatic and conciliatory reply opens the door to empathic dialogue.',
      voicePromptVi: 'Khi thái độ đóng băng im lặng cản trở tiến độ, một lời đáp khéo léo và thiện chí hòa giải sẽ mở lối cho đối thoại thấu cảm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai hòa giải mâu thuẫn hạn chót giữa hai trưởng nhóm!',
        en: 'Day 7: Role-play mediating a cross-team deadline clash!',
      },
      speedDrill: [
        {
          id: 'w328-sd1',
          promptEn: 'A teammate goes completely silent and refuses to reply after receiving critical feedback. What pattern is occurring, and what is your first move?',
          promptVi: 'Một đồng nghiệp im lặng hoàn toàn và từ chối trao đổi sau khi bị góp ý gay gắt. Đó là biểu hiện gì và bạn làm gì đầu tiên?',
          sampleAnswerEn: 'That looks like stonewalling; I would pause, lower tension with an empathic check-in, and invite dialogue later.',
          sampleAnswerVi: 'Đó là biểu hiện đóng băng né tránh; mình sẽ tạm dừng, hạ nhiệt bằng lời hỏi thăm thấu cảm và hẹn trao đổi lại sau.',
          targetSeconds: 8,
        },
        {
          id: 'w328-sd2',
          promptEn: 'Your manager says "You always miss the point in client calls." Give a calm, non-defensive reply.',
          promptVi: 'Quản lý nói "Bạn lúc nào cũng nói lạc đề khi gọi khách hàng." Hãy đáp lại điềm tĩnh, không phòng thủ.',
          sampleAnswerEn: 'I want to align with the client too—could you point to one specific moment so I can adjust right away?',
          sampleAnswerVi: 'Em cũng muốn nắm đúng trọng tâm cho khách hàng—anh/chị có thể chỉ giúp một khoảnh khắc cụ thể để em chỉnh ngay không ạ?',
          targetSeconds: 8,
        },
        {
          id: 'w328-sd3',
          promptEn: 'Two colleagues are arguing angrily about who caused a bug. How do you reframe the conversation?',
          promptVi: 'Hai đồng nghiệp đang cãi nhau gay gắt xem ai gây ra lỗi phần mềm. Bạn định khung lại cuộc nói chuyện thế nào?',
          sampleAnswerEn: 'Let’s step back from blame for a moment and focus on our common ground: fixing the bug before users notice.',
          sampleAnswerVi: 'Mình tạm gác chuyện quy trách nhiệm lại và tập trung vào điểm chung: sửa lỗi này trước khi người dùng nhận ra.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week328-conflict-mediation-roleplay',
      title: {
        vi: 'Nhập vai: Hòa giải xung đột giữa hai phòng ban',
        en: 'Role-Play: Mediating a Cross-Team Deadline Clash',
      },
      subtitle: {
        vi: 'mediate, impasse, compromise, mutual respect',
        en: '6-turn mediation dialogue with Engineering Lead Marcus',
      },
      goal: {
        vi: 'Điều phối cuộc trao đổi căng thẳng để gỡ thế bế tắc và đạt thỏa thuận tôn trọng lẫn nhau.',
        en: 'Guide a tense cross-team conversation out of an impasse toward a workable compromise.',
      },
      intro: {
        vi: 'Trưởng nhóm Kỹ thuật Marcus đang rất bực vì đội Marketing thay đổi yêu cầu sát ngày ra mắt. Bạn vào vai người điều phối (Project Mediator) giúp hai bên tìm tiếng nói chung.',
        en: 'Engineering Lead Marcus is frustrated over last-minute scope changes before launch. Step in as Project Mediator to validate his pressure and unlock common ground.',
      },
      vocab: [
        {
          en: 'mediate',
          ipa: '/ˈmiː.di.eɪt/',
          vi: 'làm trung gian hòa giải giữa các bên bất đồng',
          example: 'An impartial facilitator stepped in to mediate the dispute between sales and legal.',
          exampleVi: 'Một điều phối viên công tâm đã vào cuộc để hòa giải tranh chấp giữa bộ phận kinh doanh và pháp chế.',
        },
        {
          en: 'impasse',
          ipa: '/ˈɪm.pæs/',
          vi: 'thế bế tắc, ngõ cụt không bên nào chịu nhượng bộ',
          example: 'Negotiations hit an impasse until both teams shared their actual constraints.',
          exampleVi: 'Cuộc đàm phán rơi vào thế bế tắc cho đến khi cả hai nhóm chia sẻ những ràng buộc thực tế của mình.',
        },
        {
          en: 'compromise',
          ipa: '/ˈkɑːm.prə.maɪz/',
          vi: 'sự thỏa hiệp, giải pháp dung hòa lợi ích đôi bên',
          example: 'Phasing the rollout offered a realistic compromise that protected code quality.',
          exampleVi: 'Triển khai theo từng giai đoạn mang lại giải pháp dung hòa thực tế giúp bảo vệ chất lượng mã nguồn.',
        },
        {
          en: 'mutual respect',
          ipa: '/ˈmjuː.tʃu.əl rɪˈspekt/',
          vi: 'sự tôn trọng lẫn nhau',
          example: 'Even intense disagreements remain productive when anchored in mutual respect.',
          exampleVi: 'Ngay cả những bất đồng gay gắt vẫn mang lại kết quả nếu được neo giữ trên sự tôn trọng lẫn nhau.',
        },
      ],
      patterns: [
        {
          en: 'To break this [impasse] with [mutual respect], I want to [mediate] a [compromise] that honors both teams’ core priorities.',
          vi: 'Để phá vỡ [thế bế tắc] trên tinh thần [tôn trọng lẫn nhau], tôi muốn [hòa giải] một [giải pháp dung hòa] tôn trọng ưu tiên cốt lõi của cả hai nhóm.',
        },
      ],
      pronunciation: [
        {
          sound: 'mediate /ˈmiː.di.eɪt/ · impasse /ˈɪm.pæs/',
          ipa: '/ˈmiː.di.eɪt · ˈɪm.pæs/',
          tip: {
            vi: 'Đọc "impasse" nhấn âm 1 IM (IM-pass) hoặc âm 2 đều được, nhưng giọng Mỹ chuẩn phổ biến là IM-pass.',
            en: 'In US English, "impasse" commonly stresses the first syllable: IM-pass.',
          },
          example: 'mediate · impasse · compromise',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Marketing keeps dumping new requests onto our sprint, and honestly I am done negotiating.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I hear how exhausting those late changes have been, and your team’s stability is completely valid.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Thanks for acknowledging that—it feels like nobody notices how close we are to burnout.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Let’s move past this impasse by reframing the issue: both teams want a reliable launch.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'True, but we cannot ship stable code if everything is marked urgent.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Agreed—as a compromise, let’s lock core features today and schedule enhancements for next week with mutual respect.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai hòa giải cùng Marcus và tự chấm điểm mức độ điềm tĩnh, thấu cảm của giọng nói.',
          en: 'Complete the 6-turn mediation role-play with Marcus and self-rate your composure and validation.',
        },
      ],
      voicePromptEn: 'By validating concerns and reframing the impasse, we can mediate a fair compromise built on mutual respect.',
      voicePromptVi: 'Bằng cách công nhận nỗi lo và định khung lại thế bế tắc, ta có thể hòa giải một giải pháp dung hòa dựa trên sự tôn trọng lẫn nhau.',
      nextDayTeaser: {
        vi: 'Tuần 329: Khoa học thần kinh về thói quen & Sự tập trung sâu!',
        en: 'Week 329: The Neuroscience of Habits & Deep Focus!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp gỡ nút thắt giữa nhóm Kỹ thuật và Marketing trước tuần ra mắt sản phẩm cùng Trưởng nhóm Marcus.',
          en: 'Mediation check-in with Engineering Lead Marcus over last-minute pre-launch scope pressure.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Điều phối viên dự án (Project Mediator)',
        lines: [
          {
            speaker: 'partner',
            en: 'Marketing added three more last-minute changes today. At this point, we have hit an impasse—my engineers are furious.',
            vi: 'Hôm nay Marketing lại thêm ba thay đổi phút chót. Tới nước này thì bế tắc thật rồi—anh em kỹ sư đang rất bực.',
          },
          {
            speaker: 'learner',
            en: 'I hear your frustration, and your concern for system stability is completely valid. Let’s de-escalate this together.',
            vi: 'Mình hiểu sự bức xúc của bạn, và nỗi lo về độ ổn định hệ thống hoàn toàn chính đáng. Mình cùng hạ nhiệt để xử lý nhé.',
            hint: {
              vi: 'Xác nhận cảm xúc (valid) và dùng "de-escalate".',
              en: 'Validate Marcus’s concern and use "de-escalate".',
            },
          },
          {
            speaker: 'partner',
            en: 'I appreciate that, truly. I just feel like they ignore our underlying need for predictable timelines.',
            vi: 'Thật lòng cảm ơn vì bạn hiểu. Chỉ là mình thấy họ phớt lờ nhu cầu về tiến độ ổn định của bọn mình.',
          },
          {
            speaker: 'learner',
            en: 'That underlying need matters. Let’s reframe the clash around our common ground: both teams want an impressive, bug-free launch.',
            vi: 'Nhu cầu đó rất quan trọng. Mình hãy định khung lại mâu thuẫn xoay quanh điểm chung: cả hai đội đều muốn màn ra mắt ấn tượng và không lỗi.',
            hint: {
              vi: 'Dùng "reframe" và "common ground".',
              en: 'Use "reframe" and "common ground".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair enough—we want a great launch too. What realistic compromise do you see?',
            vi: 'Cũng hợp lý—bọn mình cũng muốn ra mắt tốt. Bạn thấy có phương án dung hòa nào khả thi?',
          },
          {
            speaker: 'learner',
            en: 'Let me mediate a phased compromise: we freeze code tonight for stability and ship the extra tweaks next sprint with mutual respect.',
            vi: 'Để mình điều phối phương án chia giai đoạn: tối nay đóng băng mã nguồn để giữ ổn định, còn các tinh chỉnh phụ sẽ ra ở chu kỳ sau trên tinh thần tôn trọng lẫn nhau.',
            hint: {
              vi: 'Dùng "mediate", "compromise" và "mutual respect".',
              en: 'Include "mediate", "compromise", and "mutual respect".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_329 = buildWeekLessons({
  weekNumber: 329,
  level: 'Level B2→C1',
  weekTitleVi: 'Khoa học thần kinh về thói quen & Sự tập trung sâu',
  weekTitleEn: 'Neuroscience of Habits & Deep Focus',
  days: [
    {
      dayNumber: 1,
      slug: 'habit-loop-basal-ganglia',
      title: {
        vi: 'Vòng lặp thói quen thần kinh & Đường dẫn tự động',
        en: 'The Neurological Habit Loop & Neural Pathways',
      },
      subtitle: {
        vi: 'neural pathway, cue, craving, ingrained',
        en: 'Understand how repetition wires automatic behaviors',
      },
      goal: {
        vi: 'Mô tả chính xác cơ chế bốn bước của thói quen trong não bộ bằng thuật ngữ khoa học hành vi C1.',
        en: 'Describe how cues, cravings, routines, and rewards wire automatic neural pathways.',
      },
      intro: {
        vi: 'Khoảng 40% hành động hằng ngày không xuất phát từ quyết định có ý thức mà từ các rãnh thần kinh đã ăn sâu. Tuần 329 mở đầu với bản đồ não bộ về thói quen.',
        en: 'Roughly 40% of daily actions stem from automatic routines rather than conscious choices. Week 329 begins by mapping how habits wire into the brain.',
      },
      vocab: [
        {
          en: 'neural pathway',
          ipa: '/ˈnʊr.əl ˈpæθ.weɪ/',
          vi: 'đường dẫn truyền thần kinh',
          example: 'Consistent daily practice strengthens the neural pathway until a skill feels effortless.',
          exampleVi: 'Luyện tập đều đặn mỗi ngày củng cố đường dẫn thần kinh cho tới khi kỹ năng trở nên nhẹ nhàng.',
        },
        {
          en: 'cue',
          ipa: '/kjuː/',
          vi: 'tín hiệu kích hoạt thói quen',
          example: 'Placing a book on your pillow acts as a visual cue for evening reading.',
          exampleVi: 'Đặt sách lên gối đóng vai trò như một tín hiệu thị giác cho thói quen đọc sách buổi tối.',
        },
        {
          en: 'craving',
          ipa: '/ˈkreɪ.vɪŋ/',
          vi: 'cơn thèm muốn, sự thôi thúc mong chờ phần thưởng',
          example: 'Every ping on a smartphone sparks a subtle craving for novelty.',
          exampleVi: 'Mỗi tiếng thông báo trên điện thoại khơi lên một sự thôi thúc nhẹ tìm kiếm điều mới lạ.',
        },
        {
          en: 'ingrained',
          ipa: '/ɪnˈɡreɪnd/',
          vi: 'ăn sâu bám rễ, khó thay đổi',
          example: 'Deeply ingrained posture habits take weeks of gentle reminders to reshape.',
          exampleVi: 'Những thói quen tư thế đã ăn sâu cần nhiều tuần nhắc nhở nhẹ nhàng để định hình lại.',
        },
      ],
      patterns: [
        {
          en: 'Once a [cue] sparks a [craving], repeated execution carves an [ingrained] [neural pathway] that runs automatically.',
          vi: 'Một khi [tín hiệu] khơi dậy [sự thôi thúc], việc lặp lại sẽ khắc sâu một [đường dẫn thần kinh] [ăn sâu] vận hành tự động.',
        },
      ],
      pronunciation: [
        {
          sound: 'neural /ˈnʊr.əl/ · ingrained /ɪnˈɡreɪnd/',
          ipa: '/ˈnʊr.əl · ɪnˈɡreɪnd/',
          tip: {
            vi: 'Chữ "cue" đọc giống hệt chữ cái "Q" (/kjuː/); giữ âm /d/ cuối "ingrained".',
            en: 'Pronounce "cue" like the letter "Q" (/kjuː/), and release the final /d/ in "ingrained".',
          },
          example: 'neural · cue · ingrained',
        },
      ],
      audioLines: [
        'Each time you repeat an action in the same context, neurons fire together and wire together.',
        'Over months, that repeated neural pathway turns a slow conscious choice into an ingrained habit.',
        'It starts with an environmental cue—a time, place, or emotion—that triggers a quiet craving.',
        'To change an unwanted routine, redesigning the cue works far better than relying on guilt.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự xác định 1 tín hiệu (cue) thường kéo bạn vào thói quen lướt điện thoại.',
          en: 'Listen and name one daily cue that triggers an automatic phone-checking loop for you.',
        },
      ],
      voicePromptEn: 'Redesigning the environmental cue interrupts the craving before an ingrained neural pathway takes over.',
      voicePromptVi: 'Thiết kế lại tín hiệu môi trường giúp ngắt sự thôi thúc trước khi đường dẫn thần kinh ăn sâu chiếm quyền điều khiển.',
      nextDayTeaser: {
        vi: 'Ngày 2: Dopamine, Phần thưởng ngắt quãng & Bài nghe hiểu C1!',
        en: 'Day 2: Dopamine, intermittent rewards, and your Week 329 listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'dopamine-reward-prediction-error',
      title: {
        vi: 'Dopamine & Cơ chế gây nghiện của kích thích số',
        en: 'Dopamine Loops & Digital Overstimulation',
      },
      subtitle: {
        vi: 'dopamine, intermittent reward, stimulus, hijack',
        en: 'Listen to how unpredictable feeds hijack focus',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế dopamine thực chất gắn với sự mong chờ chứ không chỉ là khoái cảm, và hoàn thành bài kiểm tra nghe.',
        en: 'Understand dopamine’s role in anticipation and complete a 3-item C1 listening quiz.',
      },
      intro: {
        vi: 'Vì sao ta có thể lướt tin ngắn hàng giờ mà không thấy thỏa mãn? Bí mật nằm ở phần thưởng bất định (intermittent reward) khiến hệ dopamine bị bắt cóc.',
        en: 'Why can scrolling short feeds feel endless yet oddly unsatisfying? Unpredictable rewards keep dopamine anticipation spiking. Listen closely for today’s quiz.',
      },
      vocab: [
        {
          en: 'dopamine',
          ipa: '/ˈdoʊ.pə.miːn/',
          vi: 'chất dẫn truyền thần kinh liên quan đến động lực, sự mong chờ và tìm kiếm phần thưởng',
          example: 'Contrary to myth, dopamine peaks during the anticipation of a reward rather than its arrival.',
          exampleVi: 'Trái với lầm tưởng, dopamine đạt đỉnh trong lúc mong chờ phần thưởng hơn là khi nhận được nó.',
        },
        {
          en: 'intermittent reward',
          ipa: '/ˌɪn.t̬ɚˈmɪt.ənt rɪˈwɔːrd/',
          vi: 'phần thưởng ngắt quãng, không đoán trước được (cơ chế gây nghiện mạnh nhất)',
          example: 'Pull-to-refresh feeds mimic slot machines by delivering intermittent rewards.',
          exampleVi: 'Các bảng tin kéo-để-làm-mới mô phỏng máy đánh bạc bằng cách tạo ra phần thưởng ngắt quãng bất định.',
        },
        {
          en: 'stimulus',
          ipa: '/ˈstɪm.jə.ləs/',
          vi: 'tác nhân kích thích (số nhiều: stimuli)',
          example: 'Constant auditory stimuli fragment our attention across dozens of open tabs.',
          exampleVi: 'Các kích thích âm thanh liên tục làm phân mảnh sự chú ý của ta qua hàng chục thẻ trình duyệt.',
        },
        {
          en: 'hijack',
          ipa: '/ˈhaɪ.dʒæk/',
          vi: 'chiếm đoạt, cướp quyền kiểm soát',
          example: 'Hyper-stimulating apps are engineered to hijack human curiosity.',
          exampleVi: 'Các ứng dụng siêu kích thích được thiết kế để chiếm đoạt sự tò mò của con người.',
        },
      ],
      patterns: [
        {
          en: 'By pairing novel [stimuli] with [intermittent rewards], algorithms spike [dopamine] and [hijack] our natural curiosity.',
          vi: 'Bằng cách ghép [kích thích] mới lạ với [phần thưởng ngắt quãng], thuật toán đẩy vọt [dopamine] và [chiếm đoạt] sự tò mò tự nhiên của ta.',
        },
      ],
      pronunciation: [
        {
          sound: 'dopamine /ˈdoʊ.pə.miːn/ · stimulus /ˈstɪm.jə.ləs/',
          ipa: '/ˈdoʊ.pə.miːn · ˈstɪm.jə.ləs/',
          tip: {
            vi: 'Đọc "dopamine" là DOH-puh-meen (nhấn âm 1); số nhiều "stimuli" đọc là STIM-yuh-ly.',
            en: 'Stress DOH in "dopamine" (DOH-puh-meen); the plural "stimuli" is pronounced STIM-yuh-ly.',
          },
          example: 'dopamine · intermittent · stimulus',
        },
      ],
      audioLines: [
        'Dopamine is often mislabeled the pleasure chemical, when it actually drives pursuit and anticipation.',
        'Predictable rewards quickly lose excitement, whereas intermittent rewards keep the brain chasing the next hit.',
        'Every unscheduled notification acts as a high-salience stimulus designed to hijack sustained focus.',
        'Restoring quiet stretches without digital input lets baseline motivation recalibrate naturally.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio về dopamine, làm 3 câu hỏi Listening Quiz và thu âm lại giải pháp giảm kích thích số.',
          en: 'Listen to the dopamine clip, complete the 3-item quiz, and record one way to reduce digital stimuli.',
        },
      ],
      voicePromptEn: 'Intermittent rewards spike dopamine and hijack attention, whereas quiet breaks let our motivation recalibrate.',
      voicePromptVi: 'Phần thưởng ngắt quãng đẩy vọt dopamine và chiếm đoạt sự chú ý, trong khi khoảng nghỉ yên tĩnh giúp động lực cân bằng lại.',
      nextDayTeaser: {
        vi: 'Ngày 3: Vỏ não trước trán (Prefrontal Cortex) & Cạn kiệt năng lượng ra quyết định!',
        en: 'Day 3: Executive function, decision fatigue, and reducing friction!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phần giải thích khoa học thần kinh về dopamine và chọn đáp án đúng.',
          en: 'Listen to the neuroscience explanation of dopamine and select the correct answer.',
        },
        items: [
          {
            id: 'w329-d2-q1',
            audioText: 'Dopamine is often mislabeled the pleasure chemical, when it actually drives pursuit and anticipation.',
            question: {
              vi: 'Theo đoạn nghe, vai trò thực sự của dopamine là gì?',
              en: 'According to the passage, what does dopamine primarily drive?',
            },
            options: [
              'Long-term sleep quality',
              'Pursuit and anticipation',
              'Pure physical relaxation',
              'Muscle memory during exercise',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dopamine thúc đẩy sự theo đuổi và mong chờ phần thưởng, không chỉ đơn thuần là khoái cảm.',
              en: 'The speaker explains it drives pursuit and anticipation rather than pure pleasure.',
            },
          },
          {
            id: 'w329-d2-q2',
            audioText: 'Predictable rewards quickly lose excitement, whereas intermittent rewards keep the brain chasing the next hit.',
            question: {
              vi: 'Loại phần thưởng nào khiến não bộ tiếp tục bám đuổi mạnh nhất?',
              en: 'Which type of reward keeps the brain chasing most persistently?',
            },
            options: [
              'Scheduled weekly bonuses',
              'Predictable daily routines',
              'Intermittent, unpredictable rewards',
              'Delayed academic grades',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Phần thưởng ngắt quãng, khó đoán (intermittent rewards) giữ não bộ liên tục tìm kiếm lượt tiếp theo.',
              en: 'Intermittent rewards sustain persistent pursuit because they are unpredictable.',
            },
          },
          {
            id: 'w329-d2-q3',
            audioText: 'Restoring quiet stretches without digital input lets baseline motivation recalibrate naturally.',
            question: {
              vi: 'Điều gì giúp động lực nền (baseline motivation) tự cân bằng lại?',
              en: 'What allows baseline motivation to recalibrate naturally?',
            },
            options: [
              'Adding more urgent notifications',
              'Quiet stretches without digital input',
              'Multitasking across more screens',
              'Checking messages every ten minutes',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Những khoảng thời gian yên tĩnh không tiếp nhận tín hiệu số giúp động lực nền cân chỉnh lại.',
              en: 'Quiet stretches without digital input let baseline motivation reset.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'prefrontal-cortex-executive-function',
      title: {
        vi: 'Chức năng điều hành & Mệt mỏi vì ra quyết định',
        en: 'Executive Function & Decision Fatigue',
      },
      subtitle: {
        vi: 'prefrontal cortex, executive function, decision fatigue, friction',
        en: 'Design environments that save willpower for what matters',
      },
      goal: {
        vi: 'Giải thích giới hạn của ý chí và cách tăng/giảm độ ma sát (friction) môi trường để bảo vệ năng lượng tập trung.',
        en: 'Explain why willpower depletes under decision fatigue and how friction shapes good vs. bad habits.',
      },
      intro: {
        vi: 'Vỏ não trước trán (prefrontal cortex) là "nhạc trưởng" điều phối sự tập trung, nhưng lại rất nhanh mệt nếu phải liên tục kìm nén cám dỗ. Hôm nay ta học cách dùng "độ ma sát" thông minh.',
        en: 'The prefrontal cortex governs planning and self-control, yet fatigues quickly under constant micro-choices. Day 3 explores friction design as an alternative to raw willpower.',
      },
      vocab: [
        {
          en: 'prefrontal cortex',
          ipa: '/ˌpriːˈfrʌn.təl ˈkɔːr.teks/',
          vi: 'vỏ não trước trán (trung tâm lập kế hoạch, kiểm soát xung động và tư duy bậc cao)',
          example: 'Chronic sleep deprivation impairs the prefrontal cortex before you even notice feeling tired.',
          exampleVi: 'Thiếu ngủ mạn tính làm suy giảm vỏ não trước trán ngay cả trước khi bạn kịp thấy buồn ngủ.',
        },
        {
          en: 'executive function',
          ipa: '/ɪɡˈzek.jə.t̬ɪv ˈfʌŋk.ʃən/',
          vi: 'chức năng điều hành (khả năng lập kế hoạch, ưu tiên và kiềm chế sao nhãng)',
          example: 'Strong executive function allows students to prioritize deep reading over instant messaging.',
          exampleVi: 'Chức năng điều hành vững vàng giúp sinh viên ưu tiên đọc sâu hơn là nhắn tin tức thì.',
        },
        {
          en: 'decision fatigue',
          ipa: '/dɪˈsɪʒ.ən fəˈtiːɡ/',
          vi: 'sự mệt mỏi vì phải ra quá nhiều quyết định liên tiếp',
          example: 'By late afternoon, decision fatigue tempts people into taking the easiest default option.',
          exampleVi: 'Đến cuối buổi chiều, sự mệt mỏi ra quyết định khiến người ta dễ chọn phương án mặc định nhàn nhất.',
        },
        {
          en: 'friction',
          ipa: '/ˈfrɪk.ʃən/',
          vi: 'độ ma sát, rào cản nhỏ làm chậm hoặc ngăn một hành vi',
          example: 'Adding twenty seconds of friction—like logging out of social apps—curbs mindless scrolling.',
          exampleVi: 'Thêm hai mươi giây ma sát—như đăng xuất ứng dụng mạng xã hội—giúp kiềm chế việc lướt vô thức.',
        },
      ],
      patterns: [
        {
          en: 'To protect [executive function] from [decision fatigue], add [friction] to distractions and lower it for meaningful work.',
          vi: 'Để bảo vệ [chức năng điều hành] khỏi [mệt mỏi ra quyết định], hãy tăng [độ ma sát] với thứ gây xao nhãng và giảm ma sát cho việc quan trọng.',
        },
      ],
      pronunciation: [
        {
          sound: 'executive /ɪɡˈzek.jə.t̬ɪv/ · prefrontal /ˌpriːˈfrʌn.təl/',
          ipa: '/ɪɡˈzek.jə.t̬ɪv · ˌpriːˈfrʌn.təl/',
          tip: {
            vi: 'Nhấn âm 2 ZEK trong "executive" (ig-ZEK-yuh-tiv) và âm FRON trong "prefrontal".',
            en: 'Stress ZEK in "executive" (ig-ZEK-yuh-tiv) and FRON in "prefrontal".',
          },
          example: 'executive · prefrontal · decision fatigue',
        },
      ],
      audioLines: [
        'Your prefrontal cortex handles demanding executive function, including focus, planning, and impulse control.',
        'Yet constant micro-choices throughout the morning steadily induce decision fatigue.',
        'Rather than relying on heroic willpower at 4 p.m., adjust the physical friction around you.',
        'Make good habits one step easier to start and unhelpful distractions three steps harder to reach.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 cách tăng ma sát với thói quen xấu (như đặt điện thoại ở phòng khác).',
          en: 'Listen and record one concrete way you can add friction to a daily distraction.',
        },
      ],
      voicePromptEn: 'When decision fatigue drains executive function, smart environmental friction beats raw willpower every time.',
      voicePromptVi: 'Khi mệt mỏi ra quyết định làm cạn chức năng điều hành, thiết kế độ ma sát môi trường luôn thắng ý chí thuần túy.',
      nextDayTeaser: {
        vi: 'Ngày 4: Dư âm chú ý (Attention Residue) & Chi phí ẩn của đa nhiệm!',
        en: 'Day 4: Attention residue and the hidden cost of context switching!',
      },
    },
    {
      dayNumber: 4,
      slug: 'attention-residue-context-switching',
      title: {
        vi: 'Dư âm chú ý (Attention Residue) & Chi phí chuyển ngữ cảnh',
        en: 'Attention Residue & Context Switching',
      },
      subtitle: {
        vi: 'attention residue, context switching, fragmented, cognitive bandwidth',
        en: 'Explain why rapid multitasking lowers output quality',
      },
      goal: {
        vi: 'Diễn giải rành mạch khái niệm "dư âm chú ý" để bảo vệ lịch làm việc tập trung sâu khỏi sự cắt vụn.',
        en: 'Explain attention residue persuasively to defend uninterrupted focus blocks at work.',
      },
      intro: {
        vi: 'Chỉ liếc qua một email khẩn trong 30 giây cũng có thể làm giảm hiệu suất tư duy suốt 20 phút tiếp theo! Ngày 4 giúp bạn gọi tên hiện tượng "dư âm chú ý".',
        en: 'Glancing at one quick message can impair cognitive performance for twenty minutes afterward. Day 4 unpacks attention residue and context switching.',
      },
      vocab: [
        {
          en: 'attention residue',
          ipa: '/əˈten.ʃən ˈrez.ə.duː/',
          vi: 'dư âm chú ý (phần tâm trí vẫn còn vương lại ở tác vụ cũ sau khi chuyển sang việc mới)',
          example: 'Checking chat mid-report leaves attention residue that blurs analytical clarity.',
          exampleVi: 'Kiểm tra tin nhắn giữa lúc viết báo cáo để lại dư âm chú ý làm mờ độ sắc bén khi phân tích.',
        },
        {
          en: 'context switching',
          ipa: '/ˈkɑːn.tekst ˈswɪtʃ.ɪŋ/',
          vi: 'sự chuyển đổi ngữ cảnh liên tục giữa các đầu việc khác nhau',
          example: 'Frequent context switching can silently consume up to a third of a knowledge worker’s day.',
          exampleVi: 'Việc chuyển đổi ngữ cảnh liên tục có thể âm thầm ngốn tới một phần ba thời gian trong ngày của lao động trí óc.',
        },
        {
          en: 'fragmented',
          ipa: '/ˈfræɡ.men.tɪd/',
          vi: 'bị phân mảnh, rời rạc, đứt quãng',
          example: 'Fragmented mornings packed with short meetings rarely produce original ideas.',
          exampleVi: 'Những buổi sáng phân mảnh dày đặc họp ngắn hiếm khi tạo ra ý tưởng đột phá.',
        },
        {
          en: 'cognitive bandwidth',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˈbænd.wɪdθ/',
          vi: 'băng thông nhận thức (dung lượng tập trung khả dụng trong hiện tại)',
          example: 'Batching routine admin tasks frees cognitive bandwidth for complex problem-solving.',
          exampleVi: 'Gộp các việc hành chính lặt vặt giúp giải phóng băng thông nhận thức cho bài toán phức tạp.',
        },
      ],
      patterns: [
        {
          en: 'Rapid [context switching] leaves [attention residue], leaving us with [fragmented] days and depleted [cognitive bandwidth].',
          vi: 'Việc [chuyển ngữ cảnh] liên tục để lại [dư âm chú ý], khiến ngày làm việc bị [phân mảnh] và cạn kiệt [băng thông nhận thức].',
        },
      ],
      pronunciation: [
        {
          sound: 'residue /ˈrez.ə.duː/ · bandwidth /ˈbænd.wɪdθ/',
          ipa: '/ˈrez.ə.duː · ˈbænd.wɪdθ/',
          tip: {
            vi: 'Đọc "residue" là REZ-uh-doo (nhấn âm 1); phát âm đủ âm /θ/ cuối "bandwidth".',
            en: 'Stress REZ in "residue" (REZ-uh-doo) and finish "bandwidth" cleanly with /θ/.',
          },
          example: 'residue · fragmented · bandwidth',
        },
      ],
      audioLines: [
        'Psychologist Sophie Leroy coined the term attention residue to describe what lingers after switching tasks.',
        'Even if you close an urgent email in ten seconds, part of your working memory stays stuck on it.',
        'Repeated context switching leaves your schedule fragmented and starves deep analytical projects.',
        'Batching messages twice a day preserves your cognitive bandwidth for high-value thinking.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lời khuyên gộp thời gian trả lời tin nhắn để tránh dư âm chú ý.',
          en: 'Listen and record a concise recommendation on batching messages to prevent attention residue.',
        },
      ],
      voicePromptEn: 'Constant context switching leaves attention residue that fragments our day and shrinks cognitive bandwidth.',
      voicePromptVi: 'Việc chuyển đổi ngữ cảnh liên tục để lại dư âm chú ý làm phân mảnh ngày làm việc và thu hẹp băng thông nhận thức.',
      nextDayTeaser: {
        vi: 'Ngày 5: Nhịp sinh học siêu ngày (Ultradian Rhythms) & Trạng thái Dòng chảy (Flow)!',
        en: 'Day 5: Ultradian rhythms and entering sustainable flow!',
      },
    },
    {
      dayNumber: 5,
      slug: 'deep-work-ultradian-rhythms',
      title: {
        vi: 'Nhịp sinh học tập trung & Trạng thái dòng chảy (Flow)',
        en: 'Ultradian Rhythms & Sustained Flow States',
      },
      subtitle: {
        vi: 'ultradian rhythm, flow state, monotasking, intentional',
        en: 'Align demanding work with 90-minute biological peaks',
      },
      goal: {
        vi: 'Trình bày phương pháp làm việc theo chu kỳ 90 phút nghỉ–tập trung và đơn nhiệm có chủ đích.',
        en: 'Articulate how 90-minute ultradian cycles and monotasking unlock sustainable flow.',
      },
      intro: {
        vi: 'Tập trung sâu không phải ngồi lì 8 tiếng không nghỉ. Não bộ vận hành theo chu kỳ năng lượng khoảng 90 phút (ultradian rhythms). Ngày 5 kết nối khoa học thần kinh với chiến lược dòng chảy.',
        en: 'Deep focus does not mean grinding nonstop for eight hours. Human alertness rises and dips in roughly 90-minute ultradian cycles. Day 5 integrates this science into flow.',
      },
      vocab: [
        {
          en: 'ultradian rhythm',
          ipa: '/ʌlˈtreɪ.di.ən ˈrɪð.əm/',
          vi: 'nhịp sinh học siêu ngày (chu kỳ tỉnh táo – phục hồi khoảng 90 phút trong ngày)',
          example: 'Scheduling tough writing during a morning ultradian rhythm dramatically boosts output.',
          exampleVi: 'Sắp xếp việc viết lách khó vào chu kỳ tỉnh táo buổi sáng giúp tăng năng suất rõ rệt.',
        },
        {
          en: 'flow state',
          ipa: '/floʊ steɪt/',
          vi: 'trạng thái dòng chảy (đắm chìm hoàn toàn vào công việc với sự tập trung cao độ)',
          example: 'A task slightly above your current skill level is ideal for triggering a flow state.',
          exampleVi: 'Nhiệm vụ nhỉnh hơn trình độ hiện tại một chút là điều kiện lý tưởng để kích hoạt trạng thái dòng chảy.',
        },
        {
          en: 'monotasking',
          ipa: '/ˈmɑːn.oʊˌtæs.kɪŋ/',
          vi: 'đơn nhiệm (làm trọn vẹn một việc tại một thời điểm)',
          example: 'In an age of endless feeds, deliberate monotasking has become a rare competitive edge.',
          exampleVi: 'Trong kỷ nguyên ngập tràn thông tin, đơn nhiệm có chủ đích đã trở thành lợi thế cạnh tranh hiếm có.',
        },
        {
          en: 'intentional',
          ipa: '/ɪnˈten.ʃən.əl/',
          vi: 'có chủ đích, có tính toán rõ ràng',
          example: 'Taking an intentional walk without podcasts helps the brain consolidate complex insights.',
          exampleVi: 'Đi bộ có chủ đích mà không nghe podcast giúp não bộ tổng hợp những ý tưởng phức tạp.',
        },
      ],
      patterns: [
        {
          en: 'Honoring your [ultradian rhythm] through [intentional] [monotasking] clears the runway for a deep [flow state].',
          vi: 'Tôn trọng [nhịp sinh học siêu ngày] qua việc [đơn nhiệm] [có chủ đích] giúp mở đường cho [trạng thái dòng chảy] sâu sắc.',
        },
      ],
      pronunciation: [
        {
          sound: 'ultradian /ʌlˈtreɪ.di.ən/ · monotasking /ˈmɑːn.oʊˌtæs.kɪŋ/',
          ipa: '/ʌlˈtreɪ.di.ən · ˈmɑːn.oʊˌtæs.kɪŋ/',
          tip: {
            vi: 'Nhấn âm 2 TRAY trong "ultradian" (uhl-TRAY-dee-uhn) và âm 1 MON trong "monotasking".',
            en: 'Stress TRAY in "ultradian" (uhl-TRAY-dee-uhn) and MON in "monotasking".',
          },
          example: 'ultradian · flow state · monotasking',
        },
      ],
      audioLines: [
        'The human brain naturally oscillates through ninety-minute ultradian rhythms of peak focus and fatigue.',
        'Pushing straight through that dip diminishes insight, whereas twenty minutes of rest restores clarity.',
        'Inside each peak window, intentional monotasking lets you cross into an effortless flow state.',
        'Mastery is less about working longer hours and more about protecting those focused intervals.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm kế hoạch thử nghiệm 1 chu kỳ đơn nhiệm 90 phút vào sáng mai.',
          en: 'Listen and record your plan for testing one intentional 90-minute monotasking block tomorrow.',
        },
      ],
      voicePromptEn: 'Intentional monotasking aligned with your ninety-minute ultradian rhythm makes deep flow states far easier to sustain.',
      voicePromptVi: 'Việc đơn nhiệm có chủ đích thuận theo nhịp sinh học chín mươi phút giúp duy trì trạng thái dòng chảy sâu dễ dàng hơn nhiều.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill thiết kế thói quen chống xao nhãng!',
        en: 'Day 6: Speed Drill on habit architecture and neuroplasticity!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week329-habits-focus-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Thiết kế thói quen & Bảo vệ tập trung',
        en: 'Speed Drill: Designing Habit & Focus Systems',
      },
      subtitle: {
        vi: 'implementation intention, habit stacking, distraction-proof, neuroplasticity',
        en: 'Respond in 8 seconds with practical neuroscience tactics',
      },
      goal: {
        vi: 'Đề xuất nhanh các chiến lược khoa học thần kinh để xây dựng thói quen bền vững trong 8 giây.',
        en: 'Articulate science-backed habit and focus strategies concisely within 8 seconds.',
      },
      intro: {
        vi: 'Đừng chỉ nói "tôi sẽ cố gắng hơn"—hãy trả lời như một nhà thiết kế hành vi! Vào Speed Drill Tuần 329 với 3 tình huống thực tế.',
        en: 'Move past vague resolutions and speak like a behavioral designer. Complete all 3 Speed Drill prompts within 8 seconds each!',
      },
      vocab: [
        {
          en: 'implementation intention',
          ipa: '/ˌɪm.plə.menˈteɪ.ʃən ɪnˈten.ʃən/',
          vi: 'ý định thực thi cụ thể (kế hoạch rõ "khi nào, ở đâu sẽ làm gì")',
          example: 'Writing an implementation intention—"At 8 a.m. in my study, I will draft two pages"—doubles follow-through.',
          exampleVi: 'Viết ý định thực thi cụ thể—"Lúc 8 giờ sáng tại bàn học, tôi sẽ viết hai trang"—tăng gấp đôi tỷ lệ thực hiện.',
        },
        {
          en: 'habit stacking',
          ipa: '/ˈhæb.ɪt ˈstæk.ɪŋ/',
          vi: 'chồng thói quen (gắn thói quen mới ngay sau một thói quen đã vững chắc)',
          example: 'Habit stacking works well when you review three flashcards right after pouring morning coffee.',
          exampleVi: 'Chồng thói quen rất hiệu quả khi bạn ôn ba thẻ từ vựng ngay sau khi rót cà phê sáng.',
        },
        {
          en: 'distraction-proof',
          ipa: '/dɪˈstræk.ʃən pruːf/',
          vi: 'chống sao nhãng, được thiết kế để ngăn gián đoạn',
          example: 'Turn off desktop badges to build a distraction-proof morning workspace.',
          exampleVi: 'Hãy tắt huy hiệu thông báo trên màn hình để tạo góc làm việc buổi sáng chống sao nhãng.',
        },
        {
          en: 'neuroplasticity',
          ipa: '/ˌnʊr.oʊ.plæsˈtɪs.ə.t̬i/',
          vi: 'tính khả biến thần kinh (khả năng tái cấu trúc liên kết não bộ ở mọi độ tuổi)',
          example: 'Adult neuroplasticity proves that focused practice can still rewire deeply rooted habits.',
          exampleVi: 'Tính khả biến thần kinh ở người trưởng thành chứng minh việc rèn luyện tập trung vẫn tái thiết lập được thói quen cũ.',
        },
      ],
      patterns: [
        {
          en: 'Pairing [habit stacking] with an [implementation intention] leverages [neuroplasticity] inside a [distraction-proof] routine.',
          vi: 'Kết hợp [chồng thói quen] với [ý định thực thi cụ thể] giúp tận dụng [tính khả biến thần kinh] trong một nếp sinh hoạt [chống sao nhãng].',
        },
      ],
      pronunciation: [
        {
          sound: 'neuroplasticity /ˌnʊr.oʊ.plæsˈtɪs.ə.t̬i/ · implementation /ˌɪm.plə.menˈteɪ.ʃən/',
          ipa: '/ˌnʊr.oʊ.plæsˈtɪs.ə.t̬i · ˌɪm.plə.menˈteɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm TIS trong "neuroplasticity" và TAY trong "implementation".',
            en: 'Stress TIS in "neuroplasticity" and TAY in "implementation".',
          },
          example: 'neuroplasticity · habit stacking · distraction-proof',
        },
      ],
      audioLines: [
        'Vague goals rarely survive busy weeks because they lack an explicit time and cue.',
        'An implementation intention anchors your plan to a concrete hour and location.',
        'Habit stacking goes further by linking the new behavior onto an existing daily anchor.',
        'Over repeated cycles, neuroplasticity locks those distraction-proof routines into place.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill trong 8 giây/câu, kết hợp từ khóa chính xác.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each using precise habit terminology.',
        },
      ],
      voicePromptEn: 'Thanks to neuroplasticity, habit stacking and clear implementation intentions turn fragile goals into automatic routines.',
      voicePromptVi: 'Nhờ tính khả biến thần kinh, việc chồng thói quen và ý định thực thi rõ ràng biến mục tiêu mong manh thành nếp quen tự động.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thuyết phục sếp bảo vệ khung giờ Deep Work mỗi sáng!',
        en: 'Day 7: Role-play negotiating protected deep-work hours with your manager!',
      },
      speedDrill: [
        {
          id: 'w329-sd1',
          promptEn: 'A friend says "I am too old to break my procrastination habit." Counter this using neuroscience.',
          promptVi: 'Một người bạn nói "Mình lớn tuổi rồi không bỏ được thói quen trì hoãn đâu." Hãy phản biện bằng khoa học thần kinh.',
          sampleAnswerEn: 'Because of neuroplasticity, our brains can rewire neural pathways at any age through consistent cues and small wins.',
          sampleAnswerVi: 'Nhờ tính khả biến thần kinh, não bộ vẫn có thể tái lập đường dẫn ở mọi lứa tuổi thông qua tín hiệu đều đặn và thắng lợi nhỏ.',
          targetSeconds: 8,
        },
        {
          id: 'w329-sd2',
          promptEn: 'Someone keeps forgetting to practice English after work. Suggest a quick behavioral trick.',
          promptVi: 'Ai đó hay quên luyện tiếng Anh sau giờ làm. Hãy gợi ý một mẹo hành vi nhanh.',
          sampleAnswerEn: 'Use habit stacking—pair ten minutes of speaking directly onto an existing anchor like making evening tea.',
          sampleAnswerVi: 'Hãy dùng kỹ thuật chồng thói quen—gắn mười phút luyện nói ngay sau một thói quen sẵn có như pha trà tối.',
          targetSeconds: 8,
        },
        {
          id: 'w329-sd3',
          promptEn: 'Explain in one sharp sentence why glancing at Slack during deep analysis hurts productivity.',
          promptVi: 'Giải thích trong một câu sắc bén vì sao liếc xem Slack giữa lúc phân tích sâu làm giảm năng suất.',
          sampleAnswerEn: 'Rapid context switching leaves attention residue that fragments focus and drains cognitive bandwidth.',
          sampleAnswerVi: 'Việc chuyển ngữ cảnh nhanh để lại dư âm chú ý làm phân mảnh tập trung và rút cạn băng thông nhận thức.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week329-deep-work-coaching-roleplay',
      title: {
        vi: 'Nhập vai: Đàm phán khung giờ tập trung sâu cùng quản lý',
        en: 'Role-Play: Protecting Deep Work Hours in a Busy Team',
      },
      subtitle: {
        vi: 'asynchronous, time-blocking, boundary, sustainable',
        en: '6-turn negotiation dialogue with Team Lead Claire',
      },
      goal: {
        vi: 'Thuyết phục quản lý cho phép áp dụng lịch làm việc không đồng bộ (asynchronous) và khóa khung giờ tập trung sâu.',
        en: 'Persuade your manager to adopt asynchronous updates and protected morning focus blocks.',
      },
      intro: {
        vi: 'Đội ngũ của bạn bị quá tải bởi các cuộc họp đột xuất và tin nhắn liên tục. Hãy trao đổi với Trưởng nhóm Claire để đề xuất giải pháp tập trung sâu bền vững!',
        en: 'Your team is drowning in ad-hoc calls and instant pings. Meet with Team Lead Claire to negotiate protected deep-work blocks without hurting responsiveness.',
      },
      vocab: [
        {
          en: 'asynchronous',
          ipa: '/eɪˈsɪŋ.krə.nəs/',
          vi: 'không đồng bộ (trao đổi qua văn bản/video ghi sẵn mà không cần phản hồi tức thì cùng lúc)',
          example: 'Moving daily status checks to asynchronous threads saved the team four hours a week.',
          exampleVi: 'Chuyển báo cáo tiến độ hằng ngày sang luồng không đồng bộ giúp cả nhóm tiết kiệm bốn tiếng mỗi tuần.',
        },
        {
          en: 'time-blocking',
          ipa: '/ˈtaɪmˌblɑːk.ɪŋ/',
          vi: 'phân khối thời gian (chốt trước từng khung giờ riêng biệt cho từng loại việc trên lịch)',
          example: 'Time-blocking two uninterrupted hours each morning transformed our engineering quality.',
          exampleVi: 'Phân khối hai giờ không gián đoạn mỗi sáng đã cải thiện rõ rệt chất lượng kỹ thuật của nhóm.',
        },
        {
          en: 'boundary',
          ipa: '/ˈbaʊn.dri/',
          vi: 'ranh giới, giới hạn rõ ràng giữa thời gian tập trung và tương tác',
          example: 'Clear notification boundaries ensure urgent issues are flagged without interrupting routine flow.',
          exampleVi: 'Ranh giới thông báo rõ ràng đảm bảo việc khẩn vẫn được báo mà không làm đứt dòng chảy thường nhật.',
        },
        {
          en: 'sustainable',
          ipa: '/səˈsteɪ.nə.bəl/',
          vi: 'bền vững, có thể duy trì lâu dài mà không kiệt sức',
          example: 'Deep work paired with real recovery creates a far more sustainable pace of delivery.',
          exampleVi: 'Làm việc sâu kết hợp nghỉ ngơi đúng nghĩa tạo ra nhịp độ giao việc bền vững hơn nhiều.',
        },
      ],
      patterns: [
        {
          en: 'Combining [time-blocking] with [asynchronous] updates sets a healthy [boundary] that keeps output high and [sustainable].',
          vi: 'Kết hợp [phân khối thời gian] với cập nhật [không đồng bộ] tạo ra [ranh giới] lành mạnh giúp năng suất cao và [bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'asynchronous /eɪˈsɪŋ.krə.nəs/ · boundary /ˈbaʊn.dri/',
          ipa: '/eɪˈsɪŋ.krə.nəs · ˈbaʊn.dri/',
          tip: {
            vi: 'Nhấn âm SING trong "asynchronous" (ay-SING-kruh-nuhs); "boundary" thường đọc gọn 2 âm tiết BOUN-dree.',
            en: 'Stress SING in "asynchronous" (ay-SING-kruh-nuhs); "boundary" is often two smooth syllables: BOUN-dree.',
          },
          example: 'asynchronous · time-blocking · boundary',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Our project deadlines keep slipping even though everyone looks active on Slack all day.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Constant context switching is leaving attention residue, so nobody gets deep cognitive bandwidth.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Fair point, yet clients still expect timely answers if something breaks.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'What if we test time-blocking from nine to eleven and shift status updates to asynchronous threads?',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'I like that idea—how do we handle real emergencies during that morning boundary?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We keep one urgent escalation channel open, making focused monotasking both safe and sustainable.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Claire và ghi âm tóm tắt 1 phút về thiết kế ngày làm việc sâu của riêng bạn.',
          en: 'Complete all 6 turns with Claire and record a 1-minute summary of your ideal deep-work schedule.',
        },
      ],
      voicePromptEn: 'Time-blocking mornings and using asynchronous check-ins creates a sustainable boundary against attention residue.',
      voicePromptVi: 'Phân khối thời gian buổi sáng và dùng báo cáo không đồng bộ tạo ra ranh giới bền vững chống lại dư âm chú ý.',
      nextDayTeaser: {
        vi: 'Tuần 330: Sức khỏe tâm thần hiện đại & Khả năng phục hồi tâm lý!',
        en: 'Week 330: Modern Mental Health & Psychological Resilience!',
      },
      rolePlay: {
        scenario: {
          vi: 'Trao đổi 1-1 với Trưởng nhóm Claire để đề xuất lịch Focus Hours buổi sáng thay cho việc trực chat liên tục.',
          en: '1-on-1 with Team Lead Claire proposing protected morning deep-work blocks and async updates.',
        },
        partnerName: 'Claire',
        learnerRole: 'Chuyên viên phân tích (Senior Analyst)',
        lines: [
          {
            speaker: 'partner',
            en: 'I noticed our complex deliverables are taking longer lately, even though everyone replies on chat within two minutes.',
            vi: 'Mình thấy dạo này các đầu việc phức tạp kéo dài hơn, dù ai cũng trả lời chat trong vòng hai phút.',
          },
          {
            speaker: 'learner',
            en: 'That instant responsiveness causes constant context switching and attention residue, draining our cognitive bandwidth.',
            vi: 'Chính việc phản hồi tức thì đó gây chuyển đổi ngữ cảnh liên tục và dư âm chú ý, làm cạn băng thông nhận thức của cả nhóm.',
            hint: {
              vi: 'Dùng "context switching", "attention residue" và "cognitive bandwidth".',
              en: 'Include "context switching", "attention residue", and "cognitive bandwidth".',
            },
          },
          {
            speaker: 'partner',
            en: 'That explains why mornings feel so fragmented. Still, I worry stakeholders might feel ignored if we go silent.',
            vi: 'Nghe hợp lý thật. Nhưng mình vẫn lo các bên liên quan thấy bị ngó lơ nếu bọn mình im ắng.',
          },
          {
            speaker: 'learner',
            en: 'We can test time-blocking two morning hours for monotasking while moving routine updates to asynchronous summaries.',
            vi: 'Ta có thể thử phân khối hai giờ buổi sáng để đơn nhiệm, đồng thời chuyển cập nhật thường nhật sang bản tóm tắt không đồng bộ.',
            hint: {
              vi: 'Đề xuất "time-blocking", "monotasking" và "asynchronous".',
              en: 'Propose "time-blocking", "monotasking", and "asynchronous".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart compromise. What boundary ensures genuine emergencies still reach us right away?',
            vi: 'Phương án hay đấy. Cần ranh giới nào để sự cố khẩn cấp thực sự vẫn tới tay mình ngay lập tức?',
          },
          {
            speaker: 'learner',
            en: 'A single phone escalation rule sets a clear boundary—protecting deep flow states and keeping our pace sustainable.',
            vi: 'Một quy tắc gọi điện riêng cho ca khẩn cấp sẽ tạo ranh giới rõ ràng—vừa bảo vệ dòng chảy tập trung vừa giữ nhịp làm việc bền vững.',
            hint: {
              vi: 'Dùng "boundary", "flow states" và "sustainable".',
              en: 'Use "boundary", "flow states", and "sustainable".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_330 = buildWeekLessons({
  weekNumber: 330,
  level: 'Level B2→C1',
  weekTitleVi: 'Sức khỏe tâm thần hiện đại & Khả năng phục hồi',
  weekTitleEn: 'Modern Mental Health & Psychological Resilience',
  days: [
    {
      dayNumber: 1,
      slug: 'chronic-stress-burnout-spectrum',
      title: {
        vi: 'Phân biệt căng thẳng thông thường & Kiệt sức nghề nghiệp (Burnout)',
        en: 'Distinguishing Acute Stress from Chronic Burnout',
      },
      subtitle: {
        vi: 'burnout, cynicism, allostatic load, depleted',
        en: 'Spot early signs of chronic exhaustion accurately',
      },
      goal: {
        vi: 'Diễn đạt chính xác các triệu chứng kiệt sức mạn tính như sự hoài nghi, cạn kiệt cảm xúc và quá tải kéo dài.',
        en: 'Articulate the clinical and everyday dimensions of burnout beyond ordinary tiredness.',
      },
      intro: {
        vi: 'Kiệt sức (burnout) không chỉ là thiếu ngủ một cuối tuần—đó là trạng thái cạn kiệt thể chất lẫn tinh thần đi kèm thái độ lãnh đạm, hoài nghi. Tuần 330 bắt đầu với ngôn ngữ chăm sóc sức khỏe tinh thần chuẩn C1.',
        en: 'Burnout is more than a tiring week; it combines emotional exhaustion, cynicism, and reduced efficacy. Week 330 builds precise C1 fluency around mental health and recovery.',
      },
      vocab: [
        {
          en: 'burnout',
          ipa: '/ˈbɜːrn.aʊt/',
          vi: 'tình trạng kiệt sức toàn diện về thể chất, tinh thần và cảm xúc do căng thẳng kéo dài',
          example: 'Unlike acute stress, burnout cannot be cured by a single weekend of extra sleep.',
          exampleVi: 'Khác với căng thẳng nhất thời, kiệt sức nghề nghiệp không thể chữa khỏi chỉ bằng một cuối tuần ngủ bù.',
        },
        {
          en: 'cynicism',
          ipa: '/ˈsɪn.ə.sɪ.zəm/',
          vi: 'thái độ hoài nghi, chai lì cảm xúc và mất niềm tin vào ý nghĩa công việc',
          example: 'Growing cynicism toward once-loved projects is often an overlooked warning sign of burnout.',
          exampleVi: 'Sự hoài nghi tăng dần đối với những dự án từng yêu thích thường là dấu hiệu cảnh báo bị bỏ qua của burnout.',
        },
        {
          en: 'allostatic load',
          ipa: '/ˌæl.əˈstæt.ɪk loʊd/',
          vi: 'gánh nặng tích tụ trên cơ thể do hệ thần kinh phải gồng mình ứng phó căng thẳng mạn tính',
          example: 'Years of unrelenting pressure elevate allostatic load and undermine immune health.',
          exampleVi: 'Nhiều năm chịu áp lực không ngớt làm tăng gánh nặng tích tụ và suy yếu hệ miễn dịch.',
        },
        {
          en: 'depleted',
          ipa: '/dɪˈpliː.t̬ɪd/',
          vi: 'cạn kiệt năng lượng, trống rỗng sức lực',
          example: 'Constant emotional labor left the support staff feeling thoroughly depleted.',
          exampleVi: 'Việc liên tục xử lý cảm xúc khiến đội ngũ hỗ trợ cảm thấy cạn kiệt hoàn toàn.',
        },
      ],
      patterns: [
        {
          en: 'When prolonged [allostatic load] leaves someone [depleted], early [cynicism] frequently signals impending [burnout].',
          vi: 'Khi [gánh nặng căng thẳng tích tụ] kéo dài khiến một người [cạn kiệt], thái độ [hoài nghi] sớm thường báo hiệu [tình trạng kiệt sức] đang tới gần.',
        },
      ],
      pronunciation: [
        {
          sound: 'cynicism /ˈsɪn.ə.sɪ.zəm/ · depleted /dɪˈpliː.t̬ɪd/',
          ipa: '/ˈsɪn.ə.sɪ.zəm · dɪˈpliː.t̬ɪd/',
          tip: {
            vi: 'Chữ "c" đầu "cynicism" đọc là /s/ (SIN-uh-siz-uhm), không đọc là /k/.',
            en: 'The initial "c" in "cynicism" is /s/ (SIN-uh-siz-uhm), not /k/.',
          },
          example: 'cynicism · depleted · burnout',
        },
      ],
      audioLines: [
        'Ordinary stress feels frantic and urgent, whereas burnout feels strangely hollow and flat.',
        'Over months, unrelieved allostatic load drains emotional reserves until you feel completely depleted.',
        'One telltale shift is cynicism—detaching from colleagues and questioning whether your effort matters.',
        'Naming burnout early shifts the focus from pushing harder to genuine systemic recovery.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm phần so sánh ngắn giữa "căng thẳng nhất thời" và "kiệt sức kéo dài".',
          en: 'Listen to the 4 lines and record a brief contrast between acute stress and chronic burnout.',
        },
      ],
      voicePromptEn: 'Burnout builds silently through prolonged allostatic load, leaving people depleted and prone to cynicism.',
      voicePromptVi: 'Sự kiệt sức tích tụ âm thầm qua gánh nặng căng thẳng kéo dài, khiến con người cạn kiệt và dễ nảy sinh thái độ hoài nghi.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ngắt vòng lặp suy nghĩ quẩn quanh (Rumination) & Tái khung nhận thức!',
        en: 'Day 2: Breaking rumination loops with cognitive reframing!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cognitive-reframing-rumination',
      title: {
        vi: 'Ngắt vòng lặp suy diễn tiêu cực & Tái khung nhận thức',
        en: 'Breaking Rumination Loops & Cognitive Reframing',
      },
      subtitle: {
        vi: 'rumination, catastrophize, cognitive reframing, perspective',
        en: 'Shift from anxious overthinking to balanced appraisal',
      },
      goal: {
        vi: 'Nhận diện thói quen nhai đi nhai lại nỗi lo (rumination) và thực hành tái khung suy nghĩ hợp lý.',
        en: 'Spot repetitive negative thinking and apply realistic cognitive reframing.',
      },
      intro: {
        vi: 'Nửa đêm nằm tua đi tua lại một câu lỡ lời hay kịch bản tồi tệ nhất không giúp giải quyết vấn đề—chỉ làm tăng lo âu. Hôm nay ta học cách thoát khỏi vòng lặp ấy.',
        en: 'Replaying an awkward remark at 2 a.m. feels like problem-solving, yet only deepens anxiety. Day 2 focuses on interrupting rumination with realistic reframing.',
      },
      vocab: [
        {
          en: 'rumination',
          ipa: '/ˌruː.məˈneɪ.ʃən/',
          vi: 'sự suy nghĩ quẩn quanh, nhai đi nhai lại nỗi buồn hoặc sai lầm trong đầu',
          example: 'Unlike productive reflection, late-night rumination traps you in passive regret.',
          exampleVi: 'Khác với sự tự vấn tích cực, suy nghĩ quẩn quanh lúc khuya giam bạn trong cảm giác hối tiếc thụ động.',
        },
        {
          en: 'catastrophize',
          ipa: '/kəˈtæs.trə.faɪz/',
          vi: 'thảm họa hóa (phóng đại một trục trặc nhỏ thành thảm kịch không thể cứu vãn)',
          example: 'Fatigue often makes us catastrophize minor setbacks into career-ending disasters.',
          exampleVi: 'Sự mệt mỏi thường khiến ta thảm họa hóa các trục trặc nhỏ thành thảm kịch chấm dứt sự nghiệp.',
        },
        {
          en: 'cognitive reframing',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˌriːˈfreɪ.mɪŋ/',
          vi: 'tái khung nhận thức (nhìn lại sự việc qua lăng kính thực tế và cân bằng hơn)',
          example: 'Cognitive reframing does not mean fake positivity; it means testing distorted thoughts against facts.',
          exampleVi: 'Tái khung nhận thức không phải lạc quan tếu, mà là kiểm chứng suy nghĩ méo mó bằng thực tế.',
        },
        {
          en: 'perspective',
          ipa: '/pɚˈspek.tɪv/',
          vi: 'góc nhìn toàn cảnh, sự đặt vấn đề đúng tầm vóc',
          example: 'Asking whether an error will matter in five years quickly restores perspective.',
          exampleVi: 'Tự hỏi liệu một sai sót có còn quan trọng trong năm năm nữa không nhanh chóng khôi phục góc nhìn cân bằng.',
        },
      ],
      patterns: [
        {
          en: 'Notice when [rumination] tempts you to [catastrophize], then use [cognitive reframing] to regain balanced [perspective].',
          vi: 'Hãy nhận ra lúc [suy nghĩ quẩn quanh] khiến bạn [thảm họa hóa], rồi dùng [tái khung nhận thức] để lấy lại [góc nhìn toàn cảnh] cân bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'rumination /ˌruː.məˈneɪ.ʃən/ · catastrophize /kəˈtæs.trə.faɪz/',
          ipa: '/ˌruː.məˈneɪ.ʃən · kəˈtæs.trə.faɪz/',
          tip: {
            vi: 'Nhấn âm NAY trong "rumination" và âm TAS trong "catastrophize" (kuh-TAS-truh-fyz).',
            en: 'Stress NAY in "rumination" and TAS in "catastrophize" (kuh-TAS-truh-fyz).',
          },
          example: 'rumination · catastrophize · perspective',
        },
      ],
      audioLines: [
        'Rumination feels deceptive because your mind stays busy without moving one inch closer to a fix.',
        'Left unchecked, it invites you to catastrophize an ordinary mistake into total failure.',
        'Cognitive reframing interrupts that spiral by asking: "What solid evidence supports this worst-case story?"',
        'Stepping back restores perspective—separating a single rough moment from your overall competence.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành đặt 1 câu hỏi phản biện lại suy nghĩ thảm họa hóa bằng tiếng Anh.',
          en: 'Listen and record one grounded question that challenges a catastrophizing thought.',
        },
      ],
      voicePromptEn: 'Cognitive reframing helps us catch rumination before we catastrophize a minor setback and lose perspective.',
      voicePromptVi: 'Tái khung nhận thức giúp ta bắt kịp vòng lặp suy diễn trước khi thảm họa hóa một trở ngại nhỏ và đánh mất góc nhìn cân bằng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Hội chứng kẻ mạo danh (Imposter Syndrome) & Lòng trắc ẩn với bản thân!',
        en: 'Day 3: Imposter syndrome, perfectionism, and self-compassion!',
      },
    },
    {
      dayNumber: 3,
      slug: 'imposter-syndrome-perfectionism',
      title: {
        vi: 'Hội chứng kẻ mạo danh & Chủ nghĩa cầu toàn độc hại',
        en: 'Imposter Syndrome & Maladaptive Perfectionism',
      },
      subtitle: {
        vi: 'imposter syndrome, perfectionism, internalize, self-compassion',
        en: 'Accept accomplishments without harsh self-criticism',
      },
      goal: {
        vi: 'Phân tích tâm lý sợ bị "lật tẩy" dù có năng lực thật và vai trò của lòng trắc ẩn tự thân.',
        en: 'Discuss imposter feelings and perfectionism with nuance, contrasting harshness with self-compassion.',
      },
      intro: {
        vi: 'Nhiều người thành đạt vẫn âm thầm lo rằng thành công của mình chỉ là ăn may (imposter syndrome). Ngày 3 giúp bạn gọi tên cơ chế tâm lý này và bước qua chủ nghĩa cầu toàn.',
        en: 'Even accomplished professionals privately fear they are frauds waiting to be exposed. Day 3 examines imposter syndrome and healthier alternatives to perfectionism.',
      },
      vocab: [
        {
          en: 'imposter syndrome',
          ipa: '/ɪmˈpɑːs.tɚ ˈsɪn.droʊm/',
          vi: 'hội chứng kẻ mạo danh (luôn nghi ngờ năng lực bản thân và sợ bị người khác phát hiện mình "không đủ giỏi")',
          example: 'Imposter syndrome often intensifies right after a well-earned promotion.',
          exampleVi: 'Hội chứng kẻ mạo danh thường trỗi dậy mạnh nhất ngay sau một lần thăng chức hoàn toàn xứng đáng.',
        },
        {
          en: 'perfectionism',
          ipa: '/pɚˈfek.ʃən.ɪ.zəm/',
          vi: 'chủ nghĩa cầu toàn (đòi hỏi không tì vết, gắn giá trị bản thân với việc không bao giờ sai)',
          example: 'Maladaptive perfectionism disguises fear of failure as high standards.',
          exampleVi: 'Chủ nghĩa cầu toàn độc hại ngụy trang nỗi sợ thất bại dưới vỏ bọc tiêu chuẩn cao.',
        },
        {
          en: 'internalize',
          ipa: '/ɪnˈtɜːr.nəl.aɪz/',
          vi: 'nội tâm hóa (biến lời chê hoặc chuẩn mực bên ngoài thành niềm tin cố hữu bên trong)',
          example: 'When learners internalize every typo as proof of inadequacy, fluency stalls.',
          exampleVi: 'Khi người học nội tâm hóa mọi lỗi nhỏ thành bằng chứng kém cỏi, sự trôi chảy sẽ chững lại.',
        },
        {
          en: 'self-compassion',
          ipa: '/ˌself.kəmˈpæʃ.ən/',
          vi: 'lòng trắc ẩn với bản thân (đối xử tử tế, bao dung với chính mình lúc vấp ngã)',
          example: 'Research shows self-compassion motivates improvement far better than harsh self-scolding.',
          exampleVi: 'Nghiên cứu cho thấy lòng trắc ẩn tự thân tạo động lực tiến bộ tốt hơn hẳn việc tự trách khắc nghiệt.',
        },
      ],
      patterns: [
        {
          en: 'Instead of letting [perfectionism] make you [internalize] [imposter syndrome], practice [self-compassion] as you stretch into new roles.',
          vi: 'Thay vì để [chủ nghĩa cầu toàn] khiến bạn [nội tâm hóa] [hội chứng kẻ mạo danh], hãy thực hành [lòng trắc ẩn tự thân] khi bước vào vai trò mới.',
        },
      ],
      pronunciation: [
        {
          sound: 'imposter /ɪmˈpɑːs.tɚ/ · internalize /ɪnˈtɜːr.nəl.aɪz/',
          ipa: '/ɪmˈpɑːs.tɚ · ɪnˈtɜːr.nəl.aɪz/',
          tip: {
            vi: 'Nhấn âm POS trong "imposter" (im-PAH-ster) và TER trong "internalize".',
            en: 'Stress POS in "imposter" (im-PAH-ster) and TER in "internalize".',
          },
          example: 'imposter · perfectionism · self-compassion',
        },
      ],
      audioLines: [
        'Imposter syndrome rarely stems from incompetence; ironically, it thrives among conscientious achievers.',
        'Perfectionism whispers that unless your work is flawless on attempt one, you do not belong.',
        'Over time, people internalize harsh criticism while dismissing genuine wins as mere luck.',
        'Self-compassion breaks that cycle by letting you treat yourself like a friend still learning.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và ghi âm lại 1 lời động viên dành cho chính mình như cách bạn khuyên một người bạn thân.',
          en: 'Listen and record one supportive sentence to yourself using the warmth you would offer a close friend.',
        },
      ],
      voicePromptEn: 'Self-compassion counters imposter syndrome and perfectionism, keeping you from internalizing every mistake as failure.',
      voicePromptVi: 'Lòng trắc ẩn tự thân hóa giải hội chứng kẻ mạo danh và chủ nghĩa cầu toàn, ngăn bạn tự gán mọi sai sót là thất bại.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nghe hướng dẫn điều hòa hệ thần kinh & Listening Quiz Tuần 330!',
        en: 'Day 4: Nervous system regulation + your Week 330 Listening Quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'somatic-awareness-nervous-system',
      title: {
        vi: 'Điều hòa hệ thần kinh & Phục hồi thân–tâm',
        en: 'Nervous System Regulation & Somatic Recovery',
      },
      subtitle: {
        vi: 'parasympathetic, grounded, hypervigilance, respite',
        en: 'Listen to how bodily cues guide emotional recovery',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế hệ thần kinh giao cảm/phó giao cảm và hoàn thành bài kiểm tra nghe 3 câu.',
        en: 'Comprehend somatic stress regulation concepts and pass a 3-item C1 listening check.',
      },
      intro: {
        vi: 'Khi cơ thể căng cứng vì cảnh giác cao độ (hypervigilance), chỉ tự nhủ "bình tĩnh nào" thường không ăn thua. Hôm nay ta tìm hiểu cách đưa hệ thần kinh về trạng thái nghỉ ngơi phục hồi.',
        en: 'When your body stays locked in hypervigilance, telling yourself to relax rarely works. Today’s listening lesson explores somatic cues that shift the nervous system into recovery.',
      },
      vocab: [
        {
          en: 'parasympathetic',
          ipa: '/ˌper.ə.sɪm.pəˈθet̬.ɪk/',
          vi: 'thuộc hệ thần kinh phó giao cảm (chế độ "nghỉ ngơi và phục hồi" của cơ thể)',
          example: 'Extended exhales activate the parasympathetic nervous system and slow heart rate.',
          exampleVi: 'Hơi thở ra kéo dài kích hoạt hệ thần kinh phó giao cảm và làm chậm nhịp tim.',
        },
        {
          en: 'grounded',
          ipa: '/ˈɡraʊn.dɪd/',
          vi: 'vững vàng, neo giữ được tâm trí trong thực tại bình an',
          example: 'Stepping outside onto natural grass helped her feel grounded after a tense morning.',
          exampleVi: 'Bước ra thảm cỏ tự nhiên giúp cô ấy thấy vững vàng trở lại sau buổi sáng căng thẳng.',
        },
        {
          en: 'hypervigilance',
          ipa: '/ˌhaɪ.pɚˈvɪdʒ.ə.ləns/',
          vi: 'trạng thái cảnh giác quá mức, luôn dè chừng mối đe dọa vô hình',
          example: 'Living in constant hypervigilance exhausts sleep quality even when no real danger exists.',
          exampleVi: 'Sống trong trạng thái cảnh giác quá mức bào mòn giấc ngủ ngay cả khi không có nguy hiểm thật.',
        },
        {
          en: 'respite',
          ipa: '/ˈres.pɪt/',
          vi: 'khoảng nghỉ ngơi tạm thời, sự tạm lắng khỏi áp lực',
          example: 'Unplugged Sunday afternoons offer essential respite from relentless workplace demands.',
          exampleVi: 'Những buổi chiều Chủ nhật ngắt kết nối mang lại khoảng nghỉ thiết yếu khỏi áp lực công việc không ngừng.',
        },
      ],
      patterns: [
        {
          en: 'Real [respite] pulls the body out of [hypervigilance] and activates the [parasympathetic] response so you feel [grounded].',
          vi: '[Khoảng nghỉ] đúng nghĩa kéo cơ thể khỏi [trạng thái cảnh giác cao độ] và kích hoạt phản ứng [phó giao cảm] giúp bạn thấy [vững vàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'respite /ˈres.pɪt/ · hypervigilance /ˌhaɪ.pɚˈvɪdʒ.ə.ləns/',
          ipa: '/ˈres.pɪt · ˌhaɪ.pɚˈvɪdʒ.ə.ləns/',
          tip: {
            vi: '"Respite" đọc là RES-pit (vần /-ɪt/, không đọc là re-SPITE); nhấn VIJ trong "hypervigilance".',
            en: 'Pronounce "respite" as RES-pit (short /ɪ/, not /-aɪt/), and stress VIJ in "hypervigilance".',
          },
          example: 'respite · hypervigilance · parasympathetic',
        },
      ],
      audioLines: [
        'Modern work rarely involves physical danger, yet unread emails can trap the body in hypervigilance.',
        'You cannot simply argue yourself out of a racing pulse when your physiology feels under siege.',
        'Slow breathing with longer exhales cues the parasympathetic system that you are safe.',
        'Pairing movement with genuine screen-free respite keeps you grounded before tension turns chronic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, trả lời 3 câu Listening Quiz và thử hít vào 4 giây–thở ra 6 giây trước khi thu âm câu mẫu.',
          en: 'Listen, complete the 3-item quiz, and try one 4-in/6-out breath before recording the prompt.',
        },
      ],
      voicePromptEn: 'Screen-free respite and slow exhales ease hypervigilance, engaging our parasympathetic system so we stay grounded.',
      voicePromptVi: 'Khoảng nghỉ không màn hình và hơi thở ra chậm giúp dịu trạng thái cảnh giác cao độ, kích hoạt hệ phó giao cảm để ta giữ được sự vững vàng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Khả năng phục hồi thích nghi (Resilience) & Làm chủ vùng kiểm soát!',
        en: 'Day 5: Adaptive resilience and locus of control!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các thông tin về điều hòa hệ thần kinh và chọn đáp án chính xác.',
          en: 'Listen carefully to the insights on nervous system regulation and choose the right answer.',
        },
        items: [
          {
            id: 'w330-d4-q1',
            audioText: 'Modern work rarely involves physical danger, yet unread emails can trap the body in hypervigilance.',
            question: {
              vi: 'Theo đoạn nghe, điều gì ở công sở hiện đại có thể giữ cơ thể ở trạng thái cảnh giác cao độ?',
              en: 'What modern workplace factor can trap the body in hypervigilance?',
            },
            options: [
              'Physical threats in the office',
              'Unread emails and constant digital pressure',
              'Long outdoor lunch walks',
              'Slow breathing exercises',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dù không có nguy hiểm thể chất, email chưa đọc vẫn có thể đẩy cơ thể vào trạng thái cảnh giác quá mức.',
              en: 'Unread emails can trigger physiological hypervigilance even without physical danger.',
            },
          },
          {
            id: 'w330-d4-q2',
            audioText: 'Slow breathing with longer exhales cues the parasympathetic system that you are safe.',
            question: {
              vi: 'Kỹ thuật thở nào kích hoạt hệ thần kinh phó giao cảm?',
              en: 'Which breathing pattern signals safety to the parasympathetic system?',
            },
            options: [
              'Rapid shallow breaths',
              'Holding breath as long as possible',
              'Slow breathing with longer exhales',
              'Breathing only while reading alerts',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Thở chậm với nhịp thở ra kéo dài hơn báo hiệu an toàn cho hệ phó giao cảm.',
              en: 'Slow breathing with extended exhales activates the parasympathetic response.',
            },
          },
          {
            id: 'w330-d4-q3',
            audioText: 'Pairing movement with genuine screen-free respite keeps you grounded before tension turns chronic.',
            question: {
              vi: 'Kết hợp vận động và khoảng nghỉ không màn hình mang lại tác dụng gì?',
              en: 'What benefit comes from combining movement with screen-free respite?',
            },
            options: [
              'It eliminates the need for sleep',
              'It doubles your email reply speed',
              'It keeps you grounded before tension becomes chronic',
              'It replaces all team meetings',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Điều đó giúp bạn giữ sự vững vàng trước khi căng thẳng chuyển thành mạn tính.',
              en: 'It keeps you grounded before stress turns chronic.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'post-traumatic-growth-grit',
      title: {
        vi: 'Khả năng phục hồi tâm lý & Vùng kiểm soát nội tại',
        en: 'Psychological Resilience & Locus of Control',
      },
      subtitle: {
        vi: 'resilience, adversity, locus of control, bounce back',
        en: 'Adapt meaningfully when facing major setbacks',
      },
      goal: {
        vi: 'Trình bày quan điểm sâu sắc về khả năng phục hồi như một kỹ năng rèn luyện được qua cộng đồng và nhận thức.',
        en: 'Frame resilience not as solo toughness, but as an adaptable process shaped by agency and support.',
      },
      intro: {
        vi: 'Phục hồi tâm lý (resilience) không có nghĩa là làm bằng sắt thép không bao giờ đau buồn, mà là biết điều chỉnh hướng đi sau biến cố dựa trên những gì ta còn kiểm soát được.',
        en: 'Resilience is not pretending setbacks do not hurt; it is adapting with purpose after adversity by focusing energy where your choices still matter.',
      },
      vocab: [
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng phục hồi tâm lý và thích nghi tích cực sau biến cố',
          example: 'True resilience grows out of supportive relationships as much as individual grit.',
          exampleVi: 'Khả năng phục hồi thực thụ nảy nở từ những mối quan hệ nâng đỡ không kém gì nghị lực cá nhân.',
        },
        {
          en: 'adversity',
          ipa: '/ədˈvɜːr.sə.t̬i/',
          vi: 'nghịch cảnh, thử thách lớn trong cuộc sống',
          example: 'Shared adversity often clarifies which values truly anchor a community.',
          exampleVi: 'Nghịch cảnh chung thường làm sáng tỏ những giá trị nào thực sự neo giữ một cộng đồng.',
        },
        {
          en: 'locus of control',
          ipa: '/ˈloʊ.kəs əv kənˈtroʊl/',
          vi: 'vùng/điểm kiểm soát (niềm tin về việc kết quả phụ thuộc vào hành động của mình hay hoàn cảnh ngoài)',
          example: 'Maintaining an internal locus of control protects motivation during turbulent restructurings.',
          exampleVi: 'Giữ điểm kiểm soát nội tại giúp bảo vệ động lực trong những đợt tái cấu trúc đầy biến động.',
        },
        {
          en: 'bounce back',
          ipa: '/baʊns bæk/',
          vi: 'vực dậy, hồi phục phong độ sau cú ngã',
          example: 'Athletes who process losses openly tend to bounce back stronger next season.',
          exampleVi: 'Các vận động viên nhìn nhận thất bại một cách cởi mở thường vực dậy mạnh mẽ hơn ở mùa giải sau.',
        },
      ],
      patterns: [
        {
          en: 'Facing [adversity] with an internal [locus of control] builds durable [resilience] and helps us [bounce back] wiser.',
          vi: 'Đối diện [nghịch cảnh] với [điểm kiểm soát nội tại] giúp bồi đắp [khả năng phục hồi] bền bỉ và giúp ta [vực dậy] khôn ngoan hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience /rɪˈzɪl.jəns/ · adversity /ədˈvɜːr.sə.t̬i/',
          ipa: '/rɪˈzɪl.jəns · ədˈvɜːr.sə.t̬i/',
          tip: {
            vi: 'Nhấn âm ZIL trong "resilience" (ri-ZIL-yuhns) và VER trong "adversity".',
            en: 'Stress ZIL in "resilience" (ri-ZIL-yuhns) and VER in "adversity".',
          },
          example: 'resilience · adversity · locus of control',
        },
      ],
      audioLines: [
        'Resilience is often misread as stoic isolation, yet humans heal fastest in trusted connection.',
        'When adversity strikes, grieving honestly is part of recovery—not a sign of fragility.',
        'At the same time, focusing on an internal locus of control directs effort toward practical next steps.',
        'Rather than returning unchanged, resilient learners bounce back with clearer priorities.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và chia sẻ trong 1 phút về 1 lần bạn chuyển hóa nghịch cảnh bằng điểm kiểm soát nội tại.',
          en: 'Listen and record a 1-minute reflection on navigating adversity by focusing on what you could control.',
        },
      ],
      voicePromptEn: 'An internal locus of control turns adversity into growth, helping resilient people bounce back with sharper purpose.',
      voicePromptVi: 'Điểm kiểm soát nội tại biến nghịch cảnh thành trưởng thành, giúp người có sức bật vực dậy với mục tiêu sắc nét hơn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill ứng xử văn minh về sức khỏe tâm thần & ranh giới công việc!',
        en: 'Day 6: Speed Drill on mental health literacy and healthy boundaries!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week330-resilience-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Sức khỏe tâm thần & Bảo vệ ranh giới',
        en: 'Speed Drill: Mental Health Literacy & Recovery',
      },
      subtitle: {
        vi: 'stigma, check in, detachment, calibrate',
        en: 'Answer resilience and wellbeing prompts within 8 seconds',
      },
      goal: {
        vi: 'Trả lời dứt khoát, nhân văn về giảm kỳ thị sức khỏe tâm thần và giữ ranh giới phục hồi sau giờ làm.',
        en: 'Respond thoughtfully and concisely about reducing mental health stigma and protecting recovery.',
      },
      intro: {
        vi: 'Thảo luận về sức khỏe tâm thần cần sự tinh tế, rõ ràng và không phán xét. Hãy chinh phục 3 tình huống Speed Drill của Tuần 330 trong 8 giây/câu!',
        en: 'Speaking well about mental health requires clarity without judgment. Tackle today’s 3 Speed Drill scenarios in 8 seconds each!',
      },
      vocab: [
        {
          en: 'stigma',
          ipa: '/ˈstɪɡ.mə/',
          vi: 'sự kỳ thị, định kiến xã hội khiến người gặp khó khăn ngại lên tiếng',
          example: 'Openly discussing therapy at leadership level helps dismantle workplace stigma.',
          exampleVi: 'Việc ban lãnh đạo cởi mở nhắc đến trị liệu tâm lý giúp xóa bỏ dần sự kỳ thị nơi công sở.',
        },
        {
          en: 'check in',
          ipa: '/tʃek ɪn/',
          vi: 'hỏi thăm chân thành tình hình tinh thần, công việc của ai đó',
          example: 'Taking two minutes to check in on a quiet colleague shows genuine care.',
          exampleVi: 'Dành hai phút hỏi thăm chân thành một đồng nghiệp trầm lắng thể hiện sự quan tâm thực sự.',
        },
        {
          en: 'detachment',
          ipa: '/dɪˈtætʃ.mənt/',
          vi: 'sự tách rời tâm trí lành mạnh khỏi công việc sau giờ làm',
          example: 'Psychological detachment after 6 p.m. predicts higher creativity the next morning.',
          exampleVi: 'Sự tách rời tâm trí khỏi công việc sau 6 giờ tối giúp dự báo mức sáng tạo cao hơn vào sáng hôm sau.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'điều chỉnh lại nhịp độ và kỳ vọng cho vừa sức',
          example: 'Regular reflection lets teams calibrate ambitious targets before exhaustion sets in.',
          exampleVi: 'Nhìn lại định kỳ giúp các nhóm điều chỉnh mục tiêu tham vọng trước khi kiệt sức ập đến.',
        },
      ],
      patterns: [
        {
          en: 'Reducing [stigma] starts when colleagues [check in] authentically and normalize psychological [detachment] to [calibrate] workload.',
          vi: 'Giảm [sự kỳ thị] bắt đầu khi đồng nghiệp [hỏi thăm] chân thành và bình thường hóa việc [tách rời công việc] để [điều chỉnh] khối lượng việc.',
        },
      ],
      pronunciation: [
        {
          sound: 'stigma /ˈstɪɡ.mə/ · detachment /dɪˈtætʃ.mənt/',
          ipa: '/ˈstɪɡ.mə · dɪˈtætʃ.mənt/',
          tip: {
            vi: 'Đọc "stigma" ngắn gọn STIG-muh; nhấn âm TACH trong "detachment".',
            en: 'Keep "stigma" crisp as STIG-muh, and stress TACH in "detachment".',
          },
          example: 'stigma · detachment · calibrate',
        },
      ],
      audioLines: [
        'Stigma survives when burnout is treated as personal weakness rather than a systemic warning light.',
        'Simple habits—like pausing to check in before jumping straight to tasks—build trust.',
        'Off-the-clock psychological detachment is not laziness; it is biological maintenance.',
        'Respond clearly in eight seconds as you practice healthy mental-health advocacy.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và kiểm tra lại độ tự nhiên của ngữ điệu.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and review your vocal warmth.',
        },
      ],
      voicePromptEn: 'Removing stigma means checking in with care and protecting evening detachment so we can calibrate our energy.',
      voicePromptVi: 'Xóa bỏ kỳ thị nghĩa là biết hỏi thăm quan tâm và bảo vệ khoảng tách rời buổi tối để điều chỉnh lại năng lượng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai trò chuyện thẳng thắn với cố vấn (Mentor) về nguy cơ kiệt sức!',
        en: 'Day 7: Role-play a candid burnout check-in with your mentor!',
      },
      speedDrill: [
        {
          id: 'w330-sd1',
          promptEn: 'Someone claims "Taking mental health days just proves you cannot handle pressure." Respond constructively.',
          promptVi: 'Có người nói "Nghỉ phép vì sức khỏe tâm thần chỉ chứng tỏ bạn không chịu nổi áp lực." Hãy phản hồi mang tính xây dựng.',
          sampleAnswerEn: 'Rest is preventive maintenance—reducing stigma lets people recover early instead of sliding into costly burnout.',
          sampleAnswerVi: 'Nghỉ ngơi là bảo dưỡng phòng ngừa—xóa bỏ kỳ thị giúp mọi người phục hồi sớm thay vì trượt vào kiệt sức tốn kém.',
          targetSeconds: 8,
        },
        {
          id: 'w330-sd2',
          promptEn: 'You catch yourself replaying an embarrassing comment from noon at midnight. Name the habit and one fix.',
          promptVi: 'Nửa đêm bạn vẫn tua lại một câu nói hớ hồi trưa. Gọi tên thói quen đó và một cách hóa giải.',
          sampleAnswerEn: 'That is rumination; I can use cognitive reframing to test the thought against reality and regain perspective.',
          sampleAnswerVi: 'Đó là suy nghĩ quẩn quanh; mình có thể dùng tái khung nhận thức để kiểm chứng suy nghĩ với thực tế và lấy lại góc nhìn cân bằng.',
          targetSeconds: 8,
        },
        {
          id: 'w330-sd3',
          promptEn: 'Why should professionals protect screen-free psychological detachment in the evenings?',
          promptVi: 'Vì sao người đi làm cần bảo vệ sự tách rời tâm trí khỏi màn hình vào buổi tối?',
          sampleAnswerEn: 'True detachment eases hypervigilance, activates parasympathetic recovery, and keeps performance sustainable.',
          sampleAnswerVi: 'Sự tách rời thực sự giúp dịu trạng thái cảnh giác cao độ, kích hoạt phục hồi phó giao cảm và giữ hiệu suất bền vững.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week330-wellbeing-checkin-roleplay',
      title: {
        vi: 'Nhập vai: Trao đổi thẳng thắn với cố vấn về dấu hiệu kiệt sức',
        en: 'Role-Play: Candid Burnout Check-In with a Mentor',
      },
      subtitle: {
        vi: 'sustainable pace, workload, vulnerable, prioritize',
        en: '6-turn mentor conversation with Dr. Hannah',
      },
      goal: {
        vi: 'Cởi mở chia sẻ tình trạng quá tải một cách chuyên nghiệp để cùng cố vấn sắp xếp lại ưu tiên bền vững.',
        en: 'Speak candidly yet professionally about early burnout signs and renegotiate realistic priorities.',
      },
      intro: {
        vi: 'Trong buổi gặp cố vấn cùng Tiến sĩ Hannah, bạn nhận thấy mình bắt đầu hoài nghi và cạn năng lượng sau hai quý chạy nước rút. Hãy trao đổi chân thành để tìm nhịp độ bền vững!',
        en: 'During a check-in with your mentor Dr. Hannah, you admit that two intense quarters have left you depleted. Practice speaking openly without losing agency.',
      },
      vocab: [
        {
          en: 'sustainable pace',
          ipa: '/səˈsteɪ.nə.bəl peɪs/',
          vi: 'nhịp độ làm việc bền vững lâu dài',
          example: 'High performers protect a sustainable pace rather than sprinting into exhaustion.',
          exampleVi: 'Người đạt hiệu suất cao bảo vệ nhịp độ bền vững thay vì chạy nước rút đến kiệt quệ.',
        },
        {
          en: 'workload',
          ipa: '/ˈwɜːrk.loʊd/',
          vi: 'khối lượng công việc',
          example: 'Redistributing the team’s workload prevented two key analysts from resigning.',
          exampleVi: 'Phân bổ lại khối lượng công việc trong nhóm đã ngăn hai chuyên viên chủ chốt nghỉ việc.',
        },
        {
          en: 'vulnerable',
          ipa: '/ˈvʌl.nɚ.ə.bəl/',
          vi: 'cởi mở chia sẻ điểm yếu hoặc cảm xúc thật (không che giấu)',
          example: 'Being thoughtfully vulnerable with a trusted mentor invites practical solutions.',
          exampleVi: 'Cởi mở chia sẻ thật lòng với một cố vấn đáng tin mở ra những giải pháp thực tế.',
        },
        {
          en: 'prioritize',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          vi: 'sắp xếp thứ tự ưu tiên',
          example: 'To recover energy, you must ruthlessly prioritize high-impact tasks and defer low-value noise.',
          exampleVi: 'Để phục hồi năng lượng, bạn phải quyết liệt ưu tiên việc tác động lớn và gác lại những việc ít giá trị.',
        },
      ],
      patterns: [
        {
          en: 'Being [vulnerable] early about an unsustainable [workload] lets us [prioritize] better and restore a [sustainable pace].',
          vi: 'Cởi mở [chia sẻ thật] sớm về [khối lượng việc] quá tải giúp ta [sắp xếp ưu tiên] tốt hơn và khôi phục [nhịp độ bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerable /ˈvʌl.nɚ.ə.bəl/ · prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/ˈvʌl.nɚ.ə.bəl · praɪˈɔːr.ə.taɪz/',
          tip: {
            vi: 'Nhấn âm đầu VUL trong "vulnerable" và nhớ phát âm âm /l/ (VUL-ner-uh-buhl), tránh nuốt mất âm /l/.',
            en: 'Articulate the /l/ in "vulnerable" (VUL-ner-uh-buhl) and stress OR in "prioritize".',
          },
          example: 'vulnerable · prioritize · workload',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'You have delivered huge milestones this quarter, yet you seem unusually quiet today. How are you really holding up?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'To be candid and a bit vulnerable, I feel depleted—even cynicism toward projects I usually love is creeping in.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Thank you for trusting me with that instead of powering through in silence.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I caught myself catastrophizing small errors at night, which showed my workload is outpacing recovery.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'That is a classic sign of chronic allostatic load. What would help restore a sustainable pace?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'If we prioritize the top two deliverables and protect real evening detachment, I can bounce back quickly.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Tiến sĩ Hannah và tự tổng kết 3 việc bạn sẽ bỏ bớt tuần tới để giữ nhịp bền vững.',
          en: 'Complete the 6-turn check-in with Dr. Hannah and list 3 low-impact tasks you can pause next week.',
        },
      ],
      voicePromptEn: 'Sharing honestly when workload threatens a sustainable pace lets us prioritize recovery before burnout hits.',
      voicePromptVi: 'Chia sẻ chân thành khi khối lượng việc đe dọa nhịp độ bền vững giúp ta ưu tiên phục hồi trước khi kiệt sức ập đến.',
      nextDayTeaser: {
        vi: 'Tuần 331: Giáo dục thế kỷ 21 & Nghệ thuật học tập suốt đời!',
        en: 'Week 331: 21st-Century Education & Lifelong Learning!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi trò chuyện 1-1 cùng cố vấn Tiến sĩ Hannah để nhìn nhận sớm dấu hiệu kiệt sức và tái sắp xếp ưu tiên.',
          en: 'Mentorship check-in with Dr. Hannah to acknowledge early burnout cues and reset priorities.',
        },
        partnerName: 'Dr. Hannah',
        learnerRole: 'Người được cố vấn (Mentee)',
        lines: [
          {
            speaker: 'partner',
            en: 'On paper your quarter looks phenomenal, yet something tells me you are running on fumes. How are things beneath the surface?',
            vi: 'Trên giấy tờ quý này của bạn xuất sắc đấy, nhưng trực giác mách mình bạn đang chạy bằng hơi tàn. Thực chất bên dưới ổn không?',
          },
          {
            speaker: 'learner',
            en: 'Being vulnerable for a moment—I am feeling depleted, and quiet cynicism is starting to replace my usual curiosity.',
            vi: 'Nói thật lòng một chút nhé—mình đang thấy cạn kiệt, và sự hoài nghi âm thầm bắt đầu thay thế sự tò mò vốn có.',
            hint: {
              vi: 'Dùng "vulnerable", "depleted" và "cynicism".',
              en: 'Use "vulnerable", "depleted", and "cynicism".',
            },
          },
          {
            speaker: 'partner',
            en: 'I am glad you flagged that instead of letting stigma keep you silent. What has felt heaviest lately?',
            vi: 'Mừng là bạn lên tiếng sớm thay vì để định kiến làm mình im lặng. Gần đây điều gì đè nặng nhất?',
          },
          {
            speaker: 'learner',
            en: 'My workload has left almost no respite, so late-night rumination keeps me stuck in hypervigilance.',
            vi: 'Khối lượng việc khiến mình gần như không có khoảng nghỉ, nên suy nghĩ quẩn quanh lúc khuya giữ mình mãi trong trạng thái cảnh giác cao độ.',
            hint: {
              vi: 'Nhắc tới "workload", "respite", "rumination", và "hypervigilance".',
              en: 'Reference "workload", "respite", "rumination", and "hypervigilance".',
            },
          },
          {
            speaker: 'partner',
            en: 'That makes total sense. What changes would help you regain a sustainable pace starting Monday?',
            vi: 'Hoàn toàn dễ hiểu. Thay đổi nào sẽ giúp bạn lấy lại nhịp độ bền vững từ thứ Hai tới?',
          },
          {
            speaker: 'learner',
            en: 'Let’s prioritize the two core initiatives, protect evening detachment, and calibrate realistic deadlines so I can bounce back.',
            vi: 'Mình hãy ưu tiên hai sáng kiến cốt lõi, bảo vệ khoảng tách rời buổi tối và điều chỉnh hạn chót thực tế để mình kịp vực dậy.',
            hint: {
              vi: 'Dùng "prioritize", "detachment", "calibrate", và "bounce back".',
              en: 'Include "prioritize", "detachment", "calibrate", and "bounce back".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_331 = buildWeekLessons({
  weekNumber: 331,
  level: 'Level B2→C1',
  weekTitleVi: 'Giáo dục thế kỷ 21 & Học tập suốt đời',
  weekTitleEn: '21st-Century Education & Lifelong Learning',
  days: [
    {
      dayNumber: 1,
      slug: 'rote-memorization-vs-critical-inquiry',
      title: {
        vi: 'Vượt qua học vẹt (Rote Learning) hướng tới tư duy phản biện',
        en: 'Beyond Rote Memorization Toward Critical Inquiry',
      },
      subtitle: {
        vi: 'rote memorization, critical inquiry, pedagogy, synthesis',
        en: 'Contrast passive recall with deep conceptual mastery',
      },
      goal: {
        vi: 'Phê bình mô hình học vẹt thi cử truyền thống và bảo vệ phương pháp giáo dục khơi gợi đặt câu hỏi.',
        en: 'Critique passive exam cramming and advocate inquiry-based pedagogy in fluent C1 English.',
      },
      intro: {
        vi: 'Khi mọi sự kiện tra Google chỉ mất nửa giây, giá trị của giáo dục không còn nằm ở chép thuộc lòng mà ở khả năng tổng hợp và phản biện. Tuần 331 mở ra tầm nhìn giáo dục hiện đại.',
        en: 'When facts are seconds away, education’s true value shifts from passive recall to synthesis and questioning. Week 331 launches into modern learning science.',
      },
      vocab: [
        {
          en: 'rote memorization',
          ipa: '/roʊt ˌmem.ə.rəˈzeɪ.ʃən/',
          vi: 'học vẹt, ghi nhớ máy móc không hiểu bản chất',
          example: 'Rote memorization may pass standardized quizzes, yet fades rapidly once exams end.',
          exampleVi: 'Học vẹt có thể giúp qua các bài kiểm tra chuẩn hóa, nhưng nhanh chóng phai mờ ngay khi thi xong.',
        },
        {
          en: 'critical inquiry',
          ipa: '/ˈkrɪt̬.ɪ.kəl ˈɪŋ.kwɚ.i/',
          vi: 'tư duy truy vấn phản biện (đặt câu hỏi sâu và kiểm chứng lập luận)',
          example: 'Seminar discussions foster critical inquiry by challenging students to defend evidence.',
          exampleVi: 'Thảo luận chuyên đề nuôi dưỡng tư duy truy vấn phản biện bằng cách thử thách sinh viên bảo vệ bằng chứng.',
        },
        {
          en: 'pedagogy',
          ipa: '/ˈped.ə.ɡɑː.dʒi/',
          vi: 'khoa học và nghệ thuật sư phạm, phương pháp giảng dạy',
          example: 'Modern pedagogy treats learners as active meaning-makers rather than empty vessels.',
          exampleVi: 'Sư phạm hiện đại coi người học là chủ thể kiến tạo ý nghĩa chứ không phải chiếc bình rỗng.',
        },
        {
          en: 'synthesis',
          ipa: '/ˈsɪn.θə.sɪs/',
          vi: 'sự tổng hợp đa nguồn thành hiểu biết mới',
          example: 'Writing a policy brief requires genuine synthesis across economics, ethics, and data.',
          exampleVi: 'Viết bản tóm tắt chính sách đòi hỏi sự tổng hợp thực chất giữa kinh tế, đạo đức và dữ liệu.',
        },
      ],
      patterns: [
        {
          en: 'Effective [pedagogy] replaces passive [rote memorization] with [critical inquiry] and cross-topic [synthesis].',
          vi: '[Phương pháp sư phạm] hiệu quả thay thế [học vẹt] thụ động bằng [tư duy truy vấn phản biện] và [tổng hợp] liên chủ đề.',
        },
      ],
      pronunciation: [
        {
          sound: 'pedagogy /ˈped.ə.ɡɑː.dʒi/ · synthesis /ˈsɪn.θə.sɪs/',
          ipa: '/ˈped.ə.ɡɑː.dʒi · ˈsɪn.θə.sɪs/',
          tip: {
            vi: 'Đọc "pedagogy" là PED-uh-gah-jee (âm cuối /-dʒi/); giữ âm /θ/ đầu "-thesis" trong "synthesis".',
            en: 'Pronounce "pedagogy" as PED-uh-gah-jee, and articulate /θ/ clearly in "synthesis".',
          },
          example: 'pedagogy · synthesis · critical inquiry',
        },
      ],
      audioLines: [
        'For centuries, classrooms rewarded rote memorization because printed knowledge was scarce.',
        'Today, memorizing isolated facts without grasping how they connect offers minimal real-world edge.',
        'Progressive pedagogy prioritizes critical inquiry—teaching learners how to frame sharper questions.',
        'True understanding shows up in synthesis: weaving disparate ideas into original solutions.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 trải nghiệm học tập khiến bạn hiểu sâu nhờ tự đặt câu hỏi thay vì học thuộc.',
          en: 'Listen and record one learning memory where inquiry worked far better than rote memorization.',
        },
      ],
      voicePromptEn: 'Twenty-first-century pedagogy shifts away from rote memorization toward critical inquiry and creative synthesis.',
      voicePromptVi: 'Phương pháp sư phạm thế kỷ 21 dịch chuyển từ học vẹt sang tư duy truy vấn phản biện và tổng hợp sáng tạo.',
      nextDayTeaser: {
        vi: 'Ngày 2: Khoa học ghi nhớ bền vững (Spaced Repetition) & Listening Quiz!',
        en: 'Day 2: Retrieval practice, spaced repetition, and your Week 331 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'spaced-repetition-retrieval-practice',
      title: {
        vi: 'Luyện truy xuất chủ động & Lặp lại ngắt quãng',
        en: 'Retrieval Practice & Evidence-Based Memory',
      },
      subtitle: {
        vi: 'retrieval practice, spaced repetition, desirable difficulty, retention',
        en: 'Listen to why effortful recall outperforms re-reading',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế "khó khăn mong muốn" (desirable difficulty) trong học tập và trả lời đúng 3 câu hỏi Listening Quiz.',
        en: 'Understand why effortful retrieval beats passive highlighting and pass a 3-item C1 listening check.',
      },
      intro: {
        vi: 'Đọc đi đọc lại trang sách tạo cảm giác quen mắt dễ chịu nhưng rất dễ quên. Muốn nhớ sâu, não phải được thử thách kéo thông tin ra (retrieval practice). Cùng nghe và làm quiz nhé!',
        en: 'Re-reading highlighted notes feels smooth yet evaporates quickly. Durable memory requires pulling knowledge out under mild challenge. Listen closely for today’s quiz.',
      },
      vocab: [
        {
          en: 'retrieval practice',
          ipa: '/rɪˈtriː.vəl ˈpræk.tɪs/',
          vi: 'luyện tập truy xuất chủ động (tự kiểm tra, nhớ lại kiến thức thay vì nhìn sách đọc lại)',
          example: 'Closing the textbook to summarize key concepts aloud is powerful retrieval practice.',
          exampleVi: 'Gấp sách lại để tự tóm tắt thành tiếng các khái niệm chính là hình thức luyện truy xuất rất mạnh.',
        },
        {
          en: 'spaced repetition',
          ipa: '/speɪst ˌrep.əˈtɪʃ.ən/',
          vi: 'lặp lại ngắt quãng theo khoảng thời gian giãn dần',
          example: 'Spaced repetition defeats the forgetting curve far more efficiently than weekend cramming.',
          exampleVi: 'Lặp lại ngắt quãng đánh bại đường cong quên lãng hiệu quả hơn hẳn việc nhồi nhét cuối tuần.',
        },
        {
          en: 'desirable difficulty',
          ipa: '/dɪˈzaɪ.rə.bəl ˈdɪf.ə.kəl.ti/',
          vi: 'độ khó có chủ đích (cảm giác hơi vất vả lúc học giúp não ghi nhớ sâu hơn)',
          example: 'Struggling slightly to recall a word creates desirable difficulty that strengthens memory traces.',
          exampleVi: 'Việc hơi chật vật nhớ lại một từ vựng tạo ra độ khó có ích giúp củng cố dấu vết trí nhớ.',
        },
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'tỷ lệ ghi nhớ và lưu giữ kiến thức lâu dài',
          example: 'Interleaving problem types boosts long-term retention even when practice feels slower.',
          exampleVi: 'Trộn xen kẽ các dạng bài giúp tăng khả năng lưu giữ lâu dài dù lúc luyện có vẻ chậm hơn.',
        },
      ],
      patterns: [
        {
          en: 'Although [desirable difficulty] feels harder upfront, [retrieval practice] and [spaced repetition] dramatically improve long-term [retention].',
          vi: 'Dù [độ khó có ích] ban đầu có vẻ vất vả hơn, [luyện truy xuất] và [lặp lại ngắt quãng] cải thiện vượt bậc [khả năng nhớ lâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'retrieval /rɪˈtriː.vəl/ · retention /rɪˈten.ʃən/',
          ipa: '/rɪˈtriː.vəl · rɪˈten.ʃən/',
          tip: {
            vi: 'Nhấn âm 2 TREE trong "retrieval" và TEN trong "retention".',
            en: 'Stress TREE in "retrieval" and TEN in "retention".',
          },
          example: 'retrieval · retention · desirable difficulty',
        },
      ],
      audioLines: [
        'Highlighting notes creates an illusion of mastery because familiar pages feel effortless to scan.',
        'Cognitive scientists recommend retrieval practice—forcing your brain to reconstruct ideas from scratch.',
        'That mental strain is a form of desirable difficulty that signals the brain to retain the pathway.',
        'Combining recall with spaced repetition across days locks in lasting retention with less total study time.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu Listening Quiz và thử gấp màn hình lại để tự nhắc 4 từ vựng vừa học.',
          en: 'Listen, finish the 3-item quiz, and look away to recall all 4 target terms from memory.',
        },
      ],
      voicePromptEn: 'Spaced repetition and retrieval practice harness desirable difficulty to build durable retention instead of illusions of fluency.',
      voicePromptVi: 'Lặp lại ngắt quãng và luyện truy xuất tận dụng độ khó có ích để xây dựng trí nhớ bền vững thay vì ảo giác trôi chảy.',
      nextDayTeaser: {
        vi: 'Ngày 3: Năng lực số & Học tập thông minh cùng AI (AI Literacy)!',
        en: 'Day 3: AI literacy and avoiding cognitive offloading!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nguyên lý khoa học học tập và chọn đáp án đúng.',
          en: 'Listen carefully to the learning science insights and choose the correct answer.',
        },
        items: [
          {
            id: 'w331-d2-q1',
            audioText: 'Highlighting notes creates an illusion of mastery because familiar pages feel effortless to scan.',
            question: {
              vi: 'Vì sao tô sáng (highlight) và đọc lướt lại ghi chú dễ gây ảo giác thành thạo?',
              en: 'Why does scanning highlighted notes create an illusion of mastery?',
            },
            options: [
              'Because textbooks use confusing vocabulary',
              'Because familiar pages feel effortless to read',
              'Because colored ink distracts the eye',
              'Because it takes too many hours per day',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự quen mắt khiến trang sách dễ đọc lướt, tạo cảm giác giả rằng ta đã thuộc bài.',
              en: 'Familiarity makes pages feel effortless, fooling learners into thinking they know the material.',
            },
          },
          {
            id: 'w331-d2-q2',
            audioText: 'That mental strain is a form of desirable difficulty that signals the brain to retain the pathway.',
            question: {
              vi: 'Vai trò của "độ khó có ích" (desirable difficulty) khi tự nhớ lại bài là gì?',
              en: 'What role does desirable difficulty play during recall?',
            },
            options: [
              'It discourages students from studying',
              'It signals the brain to strengthen and retain the pathway',
              'It proves the study method is ineffective',
              'It only works for young children',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cảm giác hơi căng sức giúp báo hiệu cho não bộ củng cố và lưu giữ đường dẫn ký ức.',
              en: 'Mild mental strain signals the brain to reinforce and retain that memory pathway.',
            },
          },
          {
            id: 'w331-d2-q3',
            audioText: 'Combining recall with spaced repetition across days locks in lasting retention with less total study time.',
            question: {
              vi: 'Kết hợp tự truy xuất và lặp lại ngắt quãng qua nhiều ngày giúp ích gì?',
              en: 'What is the result of combining recall with spaced repetition across days?',
            },
            options: [
              'Lasting retention in less total study time',
              'Instant fluency in a single afternoon',
              'Eliminating the need for speaking practice',
              'Memorizing textbooks word for word',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nó giúp ghi nhớ lâu dài trong khi tổng thời gian học thực tế lại ít hơn.',
              en: 'It produces lasting retention with less overall study time.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'ai-literacy-epistemic-agency',
      title: {
        vi: 'Năng lực làm chủ AI & Chống lười tư duy trong học tập',
        en: 'AI Literacy & Guarding Against Cognitive Offloading',
      },
      subtitle: {
        vi: 'AI literacy, cognitive offloading, verify, originality',
        en: 'Use AI as a sparring partner rather than a crutch',
      },
      goal: {
        vi: 'Phân tích ranh giới giữa việc dùng AI làm bạn đồng hành phản biện và việc ỷ lại làm mòn năng lực tư duy.',
        en: 'Articulate how to leverage AI tools thoughtfully without surrendering critical judgment.',
      },
      intro: {
        vi: 'Công cụ AI có thể viết bài giúp bạn trong 5 giây, nhưng nếu bạn giao phó toàn bộ việc suy nghĩ (cognitive offloading), chính cơ bắp trí tuệ của bạn sẽ teo dần. Ngày 3 bàn về năng lực làm chủ AI.',
        en: 'Generative AI can draft an essay in seconds, yet outsourcing all thought erodes your own judgment. Day 3 explores AI literacy and epistemic agency.',
      },
      vocab: [
        {
          en: 'AI literacy',
          ipa: '/ˌeɪ.aɪ ˈlɪt̬.ɚ.ə.si/',
          vi: 'năng lực hiểu biết và sử dụng AI có trách nhiệm, phản biện',
          example: 'True AI literacy includes recognizing model hallucinations and hidden dataset biases.',
          exampleVi: 'Năng lực hiểu AI thực thụ bao gồm việc nhận ra ảo giác thông tin và thiên kiến ẩn trong dữ liệu.',
        },
        {
          en: 'cognitive offloading',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˌɔːfˈloʊ.dɪŋ/',
          vi: 'chuyển giao gánh nặng tư duy ra bên ngoài (giao phó việc nghĩ cho công cụ)',
          example: 'Excessive cognitive offloading during early learning leaves students unable to think independently.',
          exampleVi: 'Việc phó mặc tư duy quá mức trong giai đoạn học nền tảng khiến sinh viên mất khả năng suy nghĩ độc lập.',
        },
        {
          en: 'verify',
          ipa: '/ˈver.ə.faɪ/',
          vi: 'kiểm chứng, xác minh độ chính xác của thông tin',
          example: 'Always verify primary sources before citing AI-generated summaries in academic work.',
          exampleVi: 'Luôn kiểm chứng nguồn gốc trước khi trích dẫn bản tóm tắt do AI tạo trong bài nghiên cứu.',
        },
        {
          en: 'originality',
          ipa: '/əˌrɪdʒ.əˈnæl.ə.t̬i/',
          vi: 'tính độc đáo, dấu ấn tư duy nguyên bản của cá nhân',
          example: 'Drafting your own rough outline first preserves human voice and originality.',
          exampleVi: 'Tự phác thảo dàn ý thô trước giúp giữ trọn giọng văn và tính nguyên bản của con người.',
        },
      ],
      patterns: [
        {
          en: '[AI literacy] means using tools to challenge ideas while refusing [cognitive offloading]—so we [verify] claims and protect [originality].',
          vi: '[Năng lực làm chủ AI] nghĩa là dùng công cụ để phản biện ý tưởng nhưng từ chối [phó mặc tư duy]—luôn [kiểm chứng] thông tin và giữ [tính nguyên bản].',
        },
      ],
      pronunciation: [
        {
          sound: 'verify /ˈver.ə.faɪ/ · originality /əˌrɪdʒ.əˈnæl.ə.t̬i/',
          ipa: '/ˈver.ə.faɪ · əˌrɪdʒ.əˈnæl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm đầu VER trong "verify" và âm NAL trong "originality".',
            en: 'Stress VER in "verify" and NAL in "originality".',
          },
          example: 'verify · originality · cognitive offloading',
        },
      ],
      audioLines: [
        'Generative AI excels as a Socratic tutor—asking counterquestions that sharpen your reasoning.',
        'Yet relying on it for every draft triggers cognitive offloading, leaving your own judgment rusty.',
        'Strong AI literacy demands that you verify sources, test logic, and notice subtle blind spots.',
        'Write your first messy thoughts yourself; let tools polish structure without erasing originality.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 nguyên tắc cá nhân khi dùng AI hỗ trợ học tiếng Anh hoặc làm việc.',
          en: 'Listen and record one personal rule you follow when using AI for study or work.',
        },
      ],
      voicePromptEn: 'AI literacy means treating models as critical tutors, verifying claims while guarding against cognitive offloading.',
      voicePromptVi: 'Năng lực làm chủ AI nghĩa là coi mô hình như gia sư phản biện, luôn kiểm chứng thông tin và tránh phó mặc tư duy.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kỹ năng chuyển đổi đa ngành & Tư duy chữ T (Interdisciplinary Skills)!',
        en: 'Day 4: Interdisciplinary fluency and transferable skills!',
      },
    },
    {
      dayNumber: 4,
      slug: 'interdisciplinary-transferable-skills',
      title: {
        vi: 'Kỹ năng chuyển đổi & Tư duy liên ngành',
        en: 'Interdisciplinary Thinking & Transferable Skills',
      },
      subtitle: {
        vi: 'interdisciplinary, transferable, polymath, adaptability',
        en: 'Connect deep domain skill with broad cross-field fluency',
      },
      goal: {
        vi: 'Thảo luận thuyết phục về lợi thế của mô hình năng lực chữ T (chuyên sâu một lĩnh vực, hiểu rộng nhiều ngành).',
        en: 'Discuss why combining deep expertise with cross-disciplinary curiosity builds career resilience.',
      },
      intro: {
        vi: 'Những bài toán lớn của thế kỷ 21—từ khí hậu tới đạo đức công nghệ—không nằm gọn trong một chuyên ngành đơn lẻ. Hôm nay ta học cách nói về tư duy liên ngành và kỹ năng chuyển giao.',
        en: 'Real-world challenges rarely sit neatly inside one textbook department. Day 4 builds C1 fluency around interdisciplinary breadth and transferable skills.',
      },
      vocab: [
        {
          en: 'interdisciplinary',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/',
          vi: 'liên ngành (kết hợp kiến thức, phương pháp từ nhiều lĩnh vực khác nhau)',
          example: 'Urban design has become deeply interdisciplinary, blending architecture, psychology, and data science.',
          exampleVi: 'Thiết kế đô thị đã trở nên mang tính liên ngành sâu sắc, hòa quyện kiến trúc, tâm lý học và khoa học dữ liệu.',
        },
        {
          en: 'transferable',
          ipa: '/trænsˈfɜːr.ə.bəl/',
          vi: 'có thể chuyển đổi, áp dụng linh hoạt sang nhiều bối cảnh và nghề nghiệp khác nhau',
          example: 'Clear technical writing is a highly transferable skill across almost every modern industry.',
          exampleVi: 'Kỹ năng viết kỹ thuật rõ ràng là năng lực chuyển đổi giá trị cao ở hầu hết mọi ngành nghề hiện đại.',
        },
        {
          en: 'polymath',
          ipa: '/ˈpɑː.li.mæθ/',
          vi: 'người uyên bác đa lĩnh vực',
          example: 'Modern polymaths bridge technical execution with persuasive storytelling.',
          exampleVi: 'Những người đa tài hiện đại kết nối năng lực triển khai kỹ thuật với nghệ thuật kể chuyện thuyết phục.',
        },
        {
          en: 'adaptability',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i/',
          vi: 'khả năng thích ứng linh hoạt với cái mới',
          example: 'Rapid technological turnover rewards intellectual adaptability far more than rigid specialization.',
          exampleVi: 'Tốc độ đổi thay công nghệ nhanh chóng ưu ái khả năng thích ứng trí tuệ hơn hẳn chuyên môn cứng nhắc.',
        },
      ],
      patterns: [
        {
          en: 'Building [transferable] foundations alongside [interdisciplinary] curiosity fuels career [adaptability] in shifting markets.',
          vi: 'Xây dựng nền tảng [kỹ năng chuyển đổi] song song với sự tò mò [liên ngành] nuôi dưỡng [khả năng thích ứng] trong thị trường biến động.',
        },
      ],
      pronunciation: [
        {
          sound: 'interdisciplinary /ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/ · polymath /ˈpɑː.li.mæθ/',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i · ˈpɑː.li.mæθ/',
          tip: {
            vi: 'Nhấn âm DIS trong "interdisciplinary" (in-ter-DIS-uh-pluh-ner-ee) và âm POL trong "polymath".',
            en: 'Stress DIS in "interdisciplinary" and POL in "polymath" (PAH-lee-math).',
          },
          example: 'interdisciplinary · transferable · adaptability',
        },
      ],
      audioLines: [
        'Hyper-specialization used to guarantee stability, yet isolated silos now fracture easily.',
        'Interdisciplinary thinkers spot fresh solutions by borrowing mental models from adjacent fields.',
        'Meanwhile, transferable abilities like communication and synthesis remain valuable as tools evolve.',
        'Cultivating adaptability lets you pivot gracefully without starting over from zero.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và kể tên 2 kỹ năng chuyển đổi (transferable skills) mạnh nhất bạn đang sở hữu.',
          en: 'Listen and name aloud your two strongest transferable skills and how they cross industries.',
        },
      ],
      voicePromptEn: 'Combining transferable skills with interdisciplinary curiosity gives professionals lasting adaptability across changing industries.',
      voicePromptVi: 'Kết hợp kỹ năng chuyển đổi với tư duy liên ngành mang lại cho người đi làm khả năng thích ứng bền vững qua mọi biến động ngành nghề.',
      nextDayTeaser: {
        vi: 'Ngày 5: Luyện tập có chủ đích (Deliberate Practice) & Vượt ngưỡng chững lại!',
        en: 'Day 5: Deliberate practice and breaking through learning plateaus!',
      },
    },
    {
      dayNumber: 5,
      slug: 'growth-mindset-deliberate-practice',
      title: {
        vi: 'Luyện tập có chủ đích & Vượt qua giai đoạn chững lại (Plateau)',
        en: 'Deliberate Practice & Breaking Through Plateaus',
      },
      subtitle: {
        vi: 'deliberate practice, plateau, iterative, mastery',
        en: 'Turn repetitive effort into targeted skill growth',
      },
      goal: {
        vi: 'Giải thích vì sao kinh nghiệm 10 năm lặp đi lặp lại không bằng 1 năm luyện tập có chủ đích gắn với phản hồi.',
        en: 'Explain why mindless repetition stalls on a plateau while targeted feedback fuels mastery.',
      },
      intro: {
        vi: 'Vì sao có người lái xe 15 năm nhưng vẫn không giỏi hơn người mới sau năm thứ hai? Bởi họ dừng ở mức tự động hóa mà thiếu luyện tập có chủ đích (deliberate practice).',
        en: 'Why can someone repeat a skill for ten years without getting better? Because automatic comfort stops growth. Day 5 unpacks deliberate practice and iterative mastery.',
      },
      vocab: [
        {
          en: 'deliberate practice',
          ipa: '/dɪˈlɪb.ɚ.ət ˈpræk.tɪs/',
          vi: 'luyện tập có chủ đích (tập trung sửa đúng điểm yếu với phản hồi liên tục)',
          example: 'Deliberate practice targets the exact pronunciation gaps you usually gloss over.',
          exampleVi: 'Luyện tập có chủ đích nhắm thẳng vào những lỗ hổng phát âm mà bạn thường lướt qua.',
        },
        {
          en: 'plateau',
          ipa: '/plæˈtoʊ/',
          vi: 'giai đoạn chững lại, đi ngang (làm nhiều nhưng trình độ không tăng thêm)',
          example: 'Intermediate speakers often hit a plateau when they stay within comfortable phrasing.',
          exampleVi: 'Người học trình độ trung cấp hay gặp giai đoạn chững lại khi cứ giữ mãi lối diễn đạt an toàn.',
        },
        {
          en: 'iterative',
          ipa: '/ˈɪt̬.ɚ.ə.t̬ɪv/',
          vi: 'lặp đi lặp lại theo vòng xoáy cải tiến liên tục',
          example: 'Language fluency unfolds through iterative cycles of speaking, noticing flaws, and refining.',
          exampleVi: 'Sự trôi chảy ngôn ngữ phát triển qua các chu kỳ cải tiến lặp đi lặp lại: nói, nhận ra lỗi và tinh chỉnh.',
        },
        {
          en: 'mastery',
          ipa: '/ˈmæs.tɚ.i/',
          vi: 'sự tinh thông, làm chủ hoàn toàn một lĩnh vực hoặc kỹ năng',
          example: 'True mastery looks effortless only because years of deliberate refinement sit beneath it.',
          exampleVi: 'Sự tinh thông thực sự trông nhẹ nhàng chỉ bởi bên dưới nó là nhiều năm mài giũa có chủ đích.',
        },
      ],
      patterns: [
        {
          en: 'Breaking past an intermediate [plateau] requires [iterative], [deliberate practice] rather than comfortable hours on the road to [mastery].',
          vi: 'Vượt qua [giai đoạn chững lại] ở trình độ trung cấp đòi hỏi [luyện tập có chủ đích] theo hướng [cải tiến từng vòng] thay vì những giờ học nhàn nhã trên đường tới [sự tinh thông].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau /plæˈtoʊ/ · iterative /ˈɪt̬.ɚ.ə.t̬ɪv/',
          ipa: '/plæˈtoʊ · ˈɪt̬.ɚ.ə.t̬ɪv/',
          tip: {
            vi: 'Đọc "plateau" là pla-TOH (âm cuối /oʊ/, không đọc chữ "au" thành /ɔː/); nhấn âm đầu IT trong "iterative".',
            en: 'Pronounce "plateau" as pla-TOH (/oʊ/), and stress IT in "iterative".',
          },
          example: 'plateau · iterative · mastery',
        },
      ],
      audioLines: [
        'Repeating what you already do well feels gratifying, yet it quietly traps skills on a plateau.',
        'Deliberate practice begins right at the edge of your comfort zone, isolating specific weaknesses.',
        'With immediate feedback, each iterative attempt turns awkward hesitation into sharper control.',
        'Viewed this way, mastery is less a fixed destination than a lifelong discipline of refinement.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm 1 điểm yếu cụ thể bạn muốn sửa bằng luyện tập có chủ đích trong tháng tới.',
          en: 'Listen and record one specific speaking weakness you plan to target with deliberate practice.',
        },
      ],
      voicePromptEn: 'Iterative, deliberate practice at the edge of comfort breaks every learning plateau on the path toward mastery.',
      voicePromptVi: 'Việc luyện tập có chủ đích và cải tiến từng vòng ở rìa vùng an toàn giúp phá vỡ mọi điểm chững trên hành trình tới sự tinh thông.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill tranh luận sắc bén về học tập suốt đời & tái đào tạo kỹ năng!',
        en: 'Day 6: Speed Drill on lifelong learning and continuous upskilling!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week331-lifelong-learning-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Học tập suốt đời & Nâng cấp kỹ năng',
        en: 'Speed Drill: Defending Modern Learning Strategies',
      },
      subtitle: {
        vi: 'lifelong learning, upskill, curiosity, obsolete',
        en: 'Respond decisively within 8 seconds on 21st-century learning',
      },
      goal: {
        vi: 'Bảo vệ quan điểm giáo dục hiện đại, học tập suốt đời và tái nâng cấp kỹ năng nhanh gọn trong 8 giây.',
        en: 'Defend evidence-based study habits and continuous upskilling in crisp 8-second answers.',
      },
      intro: {
        vi: 'Kiến thức chuyên môn hiện nay nhanh lỗi thời (obsolete) hơn bao giờ hết. Hãy hoàn thành 3 câu Speed Drill cuối của chuỗi Tuần 327–331 thật sắc bén!',
        en: 'Technical knowledge grows obsolete faster than ever. Finish your Week 331 Speed Drill by delivering sharp 8-second answers on lifelong learning!',
      },
      vocab: [
        {
          en: 'lifelong learning',
          ipa: '/ˈlaɪf.lɔːŋ ˈlɜːr.nɪŋ/',
          vi: 'học tập suốt đời (thái độ chủ động cập nhật tri thức xuyên suốt cuộc đời)',
          example: 'Rapid industry shifts make lifelong learning a survival skill rather than a hobby.',
          exampleVi: 'Sự dịch chuyển ngành nghề nhanh chóng biến học tập suốt đời thành kỹ năng sinh tồn chứ không chỉ là sở thích.',
        },
        {
          en: 'upskill',
          ipa: '/ˈʌp.skɪl/',
          vi: 'nâng cấp kỹ năng, học thêm năng lực mới phù hợp yêu cầu hiện tại',
          example: 'Forward-thinking companies budget paid hours each month for staff to upskill.',
          exampleVi: 'Các công ty có tầm nhìn dành quỹ giờ trả lương hằng tháng để nhân viên nâng cấp kỹ năng.',
        },
        {
          en: 'curiosity',
          ipa: '/ˌkjʊr.iˈɑː.sə.t̬i/',
          vi: 'sự tò mò trí tuệ, niềm ham học hỏi',
          example: 'Sustained curiosity outperforms raw credentials over a thirty-year career.',
          exampleVi: 'Sự tò mò bền bỉ vượt trội hơn hẳn bằng cấp đơn thuần trong suốt sự nghiệp ba mươi năm.',
        },
        {
          en: 'obsolete',
          ipa: '/ˌɑːb.səlˈiːt/',
          vi: 'lỗi thời, không còn hữu dụng trước công nghệ hoặc thực tế mới',
          example: 'Rigid syllabi turn obsolete before graduates even finish paying student loans.',
          exampleVi: 'Những giáo trình cứng nhắc đã trở nên lỗi thời ngay cả trước khi sinh viên trả xong nợ học phí.',
        },
      ],
      patterns: [
        {
          en: 'Because technical tools turn [obsolete] quickly, [curiosity] and continuous [upskill] habits anchor [lifelong learning].',
          vi: 'Vì công cụ kỹ thuật nhanh [lỗi thời], [sự tò mò] và thói quen liên tục [nâng cấp kỹ năng] làm điểm tựa cho [học tập suốt đời].',
        },
      ],
      pronunciation: [
        {
          sound: 'obsolete /ˌɑːb.səlˈiːt/ · curiosity /ˌkjʊr.iˈɑː.sə.t̬i/',
          ipa: '/ˌɑːb.səlˈiːt · ˌkjʊr.iˈɑː.sə.t̬i/',
          tip: {
            vi: 'Nhấn âm LEET trong "obsolete" (ahb-suh-LEET) và âm OS trong "curiosity".',
            en: 'Stress LEET in "obsolete" (ahb-suh-LEET) and OS in "curiosity".',
          },
          example: 'obsolete · curiosity · upskill',
        },
      ],
      audioLines: [
        'A single university degree no longer guarantees forty years of smooth career relevance.',
        'When specific software skills grow obsolete, curiosity keeps learners agile and confident.',
        'Continuous efforts to upskill transform disruption from a threat into steady opportunity.',
        'Keep your answers under eight seconds and emphasize actionable lifelong learning.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill trong 8 giây/câu rồi tự nghe lại để kiểm tra tốc độ và phát âm.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and review your pacing and clarity.',
        },
      ],
      voicePromptEn: 'When tools turn obsolete overnight, genuine curiosity and a habit to upskill turn lifelong learning into lasting security.',
      voicePromptVi: 'Khi công cụ lỗi thời chỉ sau một đêm, sự tò mò chân chính và thói quen nâng cấp kỹ năng biến học tập suốt đời thành sự an toàn bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai hội thảo thiết kế chương trình đào tạo đại học & doanh nghiệp tương lai!',
        en: 'Day 7: Role-play redesigning corporate upskilling and university curricula!',
      },
      speedDrill: [
        {
          id: 'w331-sd1',
          promptEn: 'A student spends six hours re-reading highlighted notes the night before an exam. What science-backed fix do you advise?',
          promptVi: 'Một sinh viên dành sáu tiếng đọc lại vở tô sáng ngay trước đêm thi. Bạn khuyên giải pháp khoa học nào?',
          sampleAnswerEn: 'Replace late re-reading with spaced repetition and active retrieval practice so desirable difficulty locks in retention.',
          sampleAnswerVi: 'Hãy thay việc đọc lại sát giờ bằng lặp lại ngắt quãng và luyện truy xuất chủ động để độ khó có ích giúp nhớ sâu.',
          targetSeconds: 8,
        },
        {
          id: 'w331-sd2',
          promptEn: 'Why is letting AI draft every school assignment harmful even if the final essay looks polished?',
          promptVi: 'Vì sao để AI viết hộ mọi bài tập lại có hại ngay cả khi bài luận cuối trông rất trau chuốt?',
          sampleAnswerEn: 'Excessive cognitive offloading bypasses critical inquiry and synthesis, eroding both originality and independent thinking.',
          sampleAnswerVi: 'Việc phó mặc tư duy quá mức bỏ qua truy vấn phản biện và tổng hợp, làm xói mòn cả tính nguyên bản lẫn tư duy độc lập.',
          targetSeconds: 8,
        },
        {
          id: 'w331-sd3',
          promptEn: 'What makes lifelong learning a non-negotiable career habit in the 21st century?',
          promptVi: 'Điều gì khiến học tập suốt đời trở thành thói quen nghề nghiệp không thể thiếu ở thế kỷ 21?',
          sampleAnswerEn: 'Because narrow tools quickly turn obsolete, ongoing curiosity and efforts to upskill protect adaptability.',
          sampleAnswerVi: 'Bởi các công cụ hẹp rất nhanh lỗi thời, nên sự tò mò liên tục và nỗ lực nâng cấp kỹ năng giúp bảo vệ khả năng thích ứng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week331-curriculum-panel-roleplay',
      title: {
        vi: 'Nhập vai: Tái thiết kế chương trình giáo dục & đào tạo tương lai',
        en: 'Role-Play: Redesigning Curricula for Lifelong Learners',
      },
      subtitle: {
        vi: 'credential, capstone, experiential, future-proof',
        en: '6-turn education panel with Dean Carter',
      },
      goal: {
        vi: 'Tranh luận mạch lạc cấp độ C1 về chuyển dịch từ bằng cấp nặng lý thuyết sang học tập trải nghiệm bền vững.',
        en: 'Debate higher-education reform fluently, advocating experiential projects over outdated rote testing.',
      },
      intro: {
        vi: 'Bạn tham gia hội đồng cải cách giáo dục cùng Hiệu trưởng Carter. Hãy thuyết phục hội đồng đưa dự án trải nghiệm (experiential capstone) và năng lực AI phản biện vào chương trình mới!',
        en: 'You are on an education reform panel with Dean Carter. Make a persuasive C1 case for experiential capstones, AI literacy, and future-proof lifelong learning.',
      },
      vocab: [
        {
          en: 'credential',
          ipa: '/krɪˈden.ʃəl/',
          vi: 'bằng cấp, chứng chỉ xác nhận năng lực',
          example: 'Employers increasingly look beyond a single credential to examine real portfolios.',
          exampleVi: 'Nhà tuyển dụng ngày càng nhìn xa hơn một tấm bằng đơn lẻ để xem xét hồ sơ năng lực thực tế.',
        },
        {
          en: 'capstone',
          ipa: '/ˈkæp.stoʊn/',
          vi: 'đồ án tổng kết cuối khóa (tích hợp toàn bộ kiến thức giải quyết bài toán thực tế)',
          example: 'A real-world capstone challenges graduates to apply interdisciplinary tools under mentorship.',
          exampleVi: 'Một đồ án tổng kết thực tế thử thách sinh viên vận dụng công cụ liên ngành dưới sự dẫn dắt của cố vấn.',
        },
        {
          en: 'experiential',
          ipa: '/ɪkˌspɪr.iˈen.ʃəl/',
          vi: 'dựa trên trải nghiệm thực hành trực tiếp',
          example: 'Experiential learning cements concepts far more deeply than passive lectures alone.',
          exampleVi: 'Học tập qua trải nghiệm khắc sâu khái niệm tốt hơn hẳn các bài giảng một chiều.',
        },
        {
          en: 'future-proof',
          ipa: '/ˈfjuː.tʃɚ.pruːf/',
          vi: 'vững vàng trước tương lai, khó bị lỗi thời bởi biến động công nghệ',
          example: 'Critical thinking and adaptability remain the most future-proof outcomes any university can offer.',
          exampleVi: 'Tư duy phản biện và khả năng thích ứng vẫn là đầu ra bền vững nhất trước tương lai mà đại học có thể mang lại.',
        },
      ],
      patterns: [
        {
          en: 'To [future-proof] graduates beyond a static [credential], curricula need [experiential] [capstone] projects rooted in inquiry.',
          vi: 'Để giúp sinh viên [vững vàng trước tương lai] vượt lên trên [tấm bằng] tĩnh, giáo trình cần các [đồ án tổng kết] [trải nghiệm] bắt nguồn từ tư duy truy vấn.',
        },
      ],
      pronunciation: [
        {
          sound: 'credential /krɪˈden.ʃəl/ · experiential /ɪkˌspɪr.iˈen.ʃəl/',
          ipa: '/krɪˈden.ʃəl · ɪkˌspɪr.iˈen.ʃəl/',
          tip: {
            vi: 'Nhấn âm DEN trong "credential" và EN trong "experiential" (ik-spir-ee-EN-shuhl).',
            en: 'Stress DEN in "credential" and EN in "experiential" (ik-spir-ee-EN-shuhl).',
          },
          example: 'credential · experiential · capstone',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dean Carter',
          text: 'Our alumni say traditional exams no longer reflect what modern workplaces actually demand.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is because static rote memorization fades fast once a paper credential is framed on the wall.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dean Carter',
          text: 'Agreed, yet faculty worry that dropping standard tests might weaken academic rigor.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Rigor grows when we replace cramming with retrieval practice and an interdisciplinary capstone.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dean Carter',
          text: 'How do we prevent AI tools from eroding student originality inside those projects?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'By building experiential oral defenses and AI literacy checks—future-proofing graduates as lifelong learners.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Hiệu trưởng Carter và thu âm tuyên ngôn 1 phút về cách bạn duy trì học tập suốt đời.',
          en: 'Complete all 6 panel turns with Dean Carter and record a 1-minute manifesto on your lifelong learning plan.',
        },
      ],
      voicePromptEn: 'Experiential capstones and genuine AI literacy turn a static credential into future-proof lifelong learning.',
      voicePromptVi: 'Các đồ án tổng kết trải nghiệm và năng lực làm chủ AI thực chất biến tấm bằng tĩnh thành năng lực học tập suốt đời vững vàng trước tương lai.',
      nextDayTeaser: {
        vi: 'Tuần 332: Tiếp tục chinh phục lộ trình C1 nâng cao với chủ đề mới!',
        en: 'Week 332: Continue your C1 journey with the next high-level theme!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên thảo luận cải cách chương trình đào tạo cùng Hiệu trưởng Carter nhằm chuẩn bị cho người học thế kỷ 21.',
          en: 'Curriculum reform roundtable with Dean Carter on preparing future-proof lifelong learners.',
        },
        partnerName: 'Dean Carter',
        learnerRole: 'Cố vấn đổi mới giáo dục (Curriculum Innovator)',
        lines: [
          {
            speaker: 'partner',
            en: 'Employers tell us a traditional university credential no longer signals readiness when specialized tools turn obsolete so fast.',
            vi: 'Nhà tuyển dụng nói với chúng tôi rằng tấm bằng đại học truyền thống không còn bảo chứng sự sẵn sàng khi công cụ chuyên ngành lỗi thời quá nhanh.',
          },
          {
            speaker: 'learner',
            en: 'True—we must replace rote memorization with critical inquiry and transferable synthesis so graduates adapt anywhere.',
            vi: 'Đúng vậy—ta phải thay học vẹt bằng tư duy truy vấn phản biện và năng lực tổng hợp chuyển đổi để sinh viên thích ứng ở bất kỳ đâu.',
            hint: {
              vi: 'Dùng "rote memorization", "critical inquiry", và "transferable".',
              en: 'Use "rote memorization", "critical inquiry", and "transferable".',
            },
          },
          {
            speaker: 'partner',
            en: 'I support that vision, though some professors fear hands-on projects will make assessment less rigorous.',
            vi: 'Tôi ủng hộ tầm nhìn đó, dù một số giáo sư lo dự án thực hành sẽ làm việc đánh giá kém chặt chẽ hơn.',
          },
          {
            speaker: 'learner',
            en: 'An experiential interdisciplinary capstone paired with retrieval practice actually raises rigor and deepens long-term retention.',
            vi: 'Một đồ án tổng kết trải nghiệm liên ngành kết hợp luyện truy xuất thực chất còn nâng cao độ chặt chẽ và tăng khả năng nhớ lâu.',
            hint: {
              vi: 'Kết hợp "experiential", "interdisciplinary", "capstone", và "retention".',
              en: 'Combine "experiential", "interdisciplinary", "capstone", and "retention".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart design. How should our policy address generative AI so students do not fall into cognitive offloading?',
            vi: 'Thiết kế thông minh đấy. Chính sách của ta nên xử lý AI tạo sinh thế nào để sinh viên không sa vào phó mặc tư duy?',
          },
          {
            speaker: 'learner',
            en: 'Teach rigorous AI literacy—requiring students to verify sources, defend originality orally, and build future-proof lifelong learning habits.',
            vi: 'Hãy dạy năng lực làm chủ AI chặt chẽ—yêu cầu sinh viên tự kiểm chứng nguồn, bảo vệ tính nguyên bản trực tiếp và xây dựng thói quen học tập suốt đời vững vàng trước tương lai.',
            hint: {
              vi: 'Dùng "AI literacy", "verify", "originality", "future-proof", và "lifelong learning".',
              en: 'Include "AI literacy", "verify", "originality", "future-proof", and "lifelong learning".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_327_TO_331: LessonDay[] = [
  ...WEEK_327,
  ...WEEK_328,
  ...WEEK_329,
  ...WEEK_330,
  ...WEEK_331,
];
