import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_307 = buildWeekLessons({
  weekNumber: 307,
  level: 'Level B2→C1',
  weekTitleVi: 'Kinh tế vĩ mô: Lạm phát, Lãi suất & Chu kỳ thị trường',
  weekTitleEn: 'Macroeconomics: Inflation, Rates & Cycles',
  days: [
    {
      dayNumber: 1,
      slug: 'inflation-dynamics-purchasing-power',
      title: { vi: 'Động lực lạm phát & Sức mua thực tế', en: 'Inflation Dynamics & Purchasing Power Erosion' },
      subtitle: { vi: 'persistent inflation, purchasing power erosion, pass-through effect, headline vs. core', en: 'Distinguish headline spikes from sticky core price pressures' },
      goal: {
        vi: 'Phân tích nguyên nhân lạm phát dai dẳng và giải thích rõ sự khác biệt giữa lạm phát toàn phần (headline) và lạm phát lõi (core) bằng tiếng Anh trình độ C1.',
        en: 'Analyze sticky inflation drivers and distinguish headline volatility from core price trends with C1 precision.',
      },
      intro: {
        vi: 'Khi đọc báo cáo kinh tế, chỉ nói "prices are going up" là chưa đủ ở trình độ C1. Hôm nay bạn làm chủ các cụm từ chuẩn của giới phân tích về sức mua bị bào mòn và hiệu ứng truyền dẫn chi phí.',
        en: 'At C1 level, saying "prices are rising" misses the analytical nuance. Today you master how economists describe purchasing power erosion and cost pass-through.',
      },
      vocab: [
        { en: 'persistent inflation', ipa: '/pɚˈsɪs.tənt ɪnˈfleɪ.ʃən/', vi: 'lạm phát dai dẳng, kéo dài khó hạ nhiệt', example: 'Persistent inflation in services kept policymakers cautious despite falling energy prices.', exampleVi: 'Lạm phát dai dẳng trong nhóm dịch vụ khiến các nhà hoạch định chính sách vẫn thận trọng dù giá năng lượng giảm.' },
        { en: 'purchasing power erosion', ipa: '/ˈpɜːr.tʃə.sɪŋ ˈpaʊ.ɚ ɪˈroʊ.ʒən/', vi: 'sự bào mòn sức mua thực tế', example: 'Wage growth barely kept pace with purchasing power erosion over the past two years.', exampleVi: 'Tăng trưởng tiền lương hầu như không theo kịp tốc độ bào mòn sức mua trong hai năm qua.' },
        { en: 'pass-through effect', ipa: '/ˈpæs.θruː ɪˈfekt/', vi: 'hiệu ứng truyền dẫn chi phí sang giá bán', example: 'Manufacturers delayed the pass-through effect until their existing inventory ran out.', exampleVi: 'Các nhà sản xuất trì hoãn việc đẩy chi phí sang giá bán cho đến khi hết lượng hàng tồn kho hiện có.' },
        { en: 'core inflation', ipa: '/kɔːr ɪnˈfleɪ.ʃən/', vi: 'lạm phát lõi (loại trừ thực phẩm và năng lượng)', example: 'Central bankers track core inflation closely because it strips out volatile food and fuel swings.', exampleVi: 'Ngân hàng trung ương theo dõi sát lạm phát lõi vì chỉ số này loại bỏ biến động thất thường của thực phẩm và nhiên liệu.' },
      ],
      patterns: [
        {
          en: 'While headline numbers cooled slightly, [persistent inflation] in housing continues to drive [purchasing power erosion].',
          vi: 'Dù chỉ số toàn phần hạ nhiệt nhẹ, [lạm phát dai dẳng] ở mảng nhà ở vẫn tiếp tục gây ra [sự bào mòn sức mua].',
          note: { vi: 'Dùng "While..., [mệnh đề chính]" để đối chiếu hai số liệu vĩ mô mượt mà.', en: 'Use "While..., [main clause]" to contrast two macroeconomic indicators cleanly.' },
        },
        {
          en: 'Once suppliers absorbed all they could, the [pass-through effect] showed up rapidly in [core inflation].',
          vi: 'Một khi nhà cung cấp không thể gánh thêm chi phí, [hiệu ứng truyền dẫn] nhanh chóng phản ánh vào [lạm phát lõi].',
        },
      ],
      pronunciation: [
        {
          sound: 'inflation /ɪnˈfleɪ.ʃən/ · erosion /ɪˈroʊ.ʒən/',
          ipa: '/ɪnˈfleɪ.ʃən · ɪˈroʊ.ʒən/',
          tip: { vi: 'Phân biệt âm /ʃ/ trong "-tion" (inflation) và âm hữu thanh /ʒ/ trong "-sion" (erosion).', en: 'Contrast voiceless /ʃ/ in "inflation" with voiced /ʒ/ in "erosion".' },
          example: 'persistent inflation · purchasing power erosion · core',
        },
      ],
      audioLines: [
        'Headline inflation often grabs media attention because fuel prices jump noticeably at the pump.',
        'However, central banks focus on core inflation to gauge whether price pressures are truly entrenched.',
        'When input costs stay elevated for months, firms trigger a pass-through effect onto retail consumers.',
        'Over time, even moderate persistent inflation causes steady purchasing power erosion for households.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu phân tích và nhại lại nhịp nhấn ở "persistent" và "erosion".', en: 'Shadow all 4 lines, stressing "persistent" and the /ʒ/ sound in "erosion".' },
        { vi: 'Tự tóm tắt trong 2 câu lý do vì sao ngân hàng trung ương ưu tiên theo dõi lạm phát lõi.', en: 'Summarize in 2 sentences why central banks prioritize core inflation over headline prints.' },
      ],
      voicePromptEn: 'Although headline figures dipped, persistent core inflation and the cost pass-through effect continue to cause purchasing power erosion.',
      voicePromptVi: 'Dù số liệu toàn phần giảm nhẹ, lạm phát lõi dai dẳng và hiệu ứng truyền dẫn chi phí vẫn tiếp tục gây bào mòn sức mua.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hiểu tín hiệu lãi suất & ngôn ngữ "diều hâu" của ngân hàng trung ương!', en: 'Day 2: Decoding central bank rate hikes, pivots & forward guidance!' },
    },
    {
      dayNumber: 2,
      slug: 'central-bank-monetary-policy-pivots',
      title: { vi: 'Chính sách tiền tệ & Tín hiệu điều hành lãi suất', en: 'Central Bank Rate Cycles & Policy Pivots' },
      subtitle: { vi: 'hawkish stance, monetary tightening, policy pivot, forward guidance', en: 'Read between the lines of central bank statements' },
      goal: {
        vi: 'Hiểu và diễn đạt chính xác lập trường thắt chặt (hawkish), nới lỏng (dovish) và bước ngoặt chính sách (policy pivot) của ngân hàng trung ương.',
        en: 'Interpret and articulate central bank tightening, forward guidance, and policy pivots accurately.',
      },
      intro: {
        vi: 'Chỉ một cụm từ trong thông cáo của Fed hay ECB cũng có thể làm rung chuyển thị trường toàn cầu. Hôm nay bạn luyện nghe phân tích chính sách tiền tệ và trả lời bài kiểm tra nghe hiểu.',
        en: 'A single phrase in a central bank statement can reprice global markets. Today you sharpen your listening for policy signals and rate trajectories.',
      },
      vocab: [
        { en: 'hawkish stance', ipa: '/ˈhɔː.kɪʃ stæns/', vi: 'lập trường cứng rắn (ưu tiên tăng lãi suất để kiềm lạm phát)', example: 'The governor maintained a hawkish stance, signaling that rate cuts remain premature.', exampleVi: 'Thống đốc giữ lập trường cứng rắn, phát tín hiệu rằng việc cắt giảm lãi suất lúc này là còn quá sớm.' },
        { en: 'monetary tightening', ipa: '/ˈmʌn.ɪ.ter.i ˈtaɪt.nɪŋ/', vi: 'thắt chặt tiền tệ (tăng lãi suất, hút thanh khoản)', example: 'Aggressive monetary tightening cooled credit demand within three quarters.', exampleVi: 'Việc thắt chặt tiền tệ quyết liệt đã làm hạ nhiệt nhu cầu tín dụng trong vòng ba quý.' },
        { en: 'policy pivot', ipa: '/ˈpɑː.lə.si ˈpɪv.ət/', vi: 'bước ngoặt xoay trục chính sách tiền tệ', example: 'Equity traders rallied prematurely on rumors of an imminent policy pivot.', exampleVi: 'Giới giao dịch cổ phiếu đã tăng mua hơi sớm theo tin đồn về một bước ngoặt chính sách sắp xảy ra.' },
        { en: 'forward guidance', ipa: '/ˈfɔːr.wɚd ˈɡaɪ.dəns/', vi: 'định hướng chính sách tương lai của ngân hàng trung ương', example: 'Clear forward guidance helps markets adjust smoothly without sudden bond sell-offs.', exampleVi: 'Định hướng chính sách rõ ràng giúp thị trường điều chỉnh êm ái mà không gây bán tháo trái phiếu đột ngột.' },
      ],
      patterns: [
        {
          en: 'By pairing [monetary tightening] with explicit [forward guidance], policymakers signaled a sustained [hawkish stance].',
          vi: 'Bằng cách kết hợp [thắt chặt tiền tệ] với [định hướng chính sách] rõ ràng, các nhà hoạch định đã phát tín hiệu giữ vững [lập trường cứng rắn].',
          note: { vi: 'Cấu trúc "By + V-ing..., [chủ ngữ] signaled..." rất đắt giá khi phân tích nguyên nhân—tác động.', en: 'Use "By + V-ing..." to concisely explain policy mechanics and market signaling.' },
        },
      ],
      pronunciation: [
        {
          sound: 'hawkish /ˈhɔː.kɪʃ/ · monetary /ˈmʌn.ɪ.ter.i/',
          ipa: '/ˈhɔː.kɪʃ · ˈmʌn.ɪ.ter.i/',
          tip: { vi: 'Đọc rõ âm /ɔː/ mở tròn môi trong "hawkish" và nhấn âm đầu MON trong "monetary".', en: 'Round the /ɔː/ vowel in "hawkish" and place primary stress on MON in "monetary".' },
          example: 'hawkish stance · monetary tightening · policy pivot',
        },
      ],
      audioLines: [
        'After two years of rapid monetary tightening, investors are scanning every speech for signs of a policy pivot.',
        'Yet the committee kept a distinctly hawkish stance, warning that premature easing could reignite inflation.',
        'Through deliberate forward guidance, the chair stressed that future decisions remain strictly data-dependent.',
        'As a result, markets pushed back their expectations for the first rate cut by at least two meetings.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn audio phân tích chính sách tiền tệ và hoàn thành 3 câu trắc nghiệm.', en: 'Listen to the monetary policy briefing and complete all 3 comprehension items.' },
      ],
      voicePromptEn: 'Through clear forward guidance, the central bank kept a hawkish stance and delayed expectations of a policy pivot.',
      voicePromptVi: 'Thông qua định hướng chính sách rõ ràng, ngân hàng trung ương giữ lập trường cứng rắn và lùi kỳ vọng xoay trục chính sách.',
      nextDayTeaser: { vi: 'Ngày 3: Giải mã đường cong lợi suất đảo ngược & kịch bản "hạ cánh mềm"!', en: 'Day 3: Decoding inverted yield curves, soft landings & stagflation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ đoạn bình luận vĩ mô và chọn phương án đúng nhất cho từng câu hỏi.', en: 'Listen to the macro commentary and choose the best answer for each question.' },
        items: [
          {
            id: 'w307d2-q1',
            audioText: 'After two years of rapid monetary tightening, investors are scanning every speech for signs of a policy pivot.',
            question: { vi: 'Giới đầu tư đang tìm kiếm dấu hiệu gì sau hai năm thắt chặt tiền tệ?', en: 'What are investors looking for after two years of monetary tightening?' },
            options: [
              'An immediate corporate tax cut',
              'Signs of a shift in monetary policy direction',
              'A new wave of emergency stimulus checks',
              'Higher reserve requirements for retail banks',
            ],
            correctIndex: 1,
            explanation: { vi: '"Policy pivot" chỉ bước ngoặt đổi hướng chính sách (từ tăng/giữ lãi suất cao sang giảm lãi suất).', en: 'A "policy pivot" refers to a shift in the central bank’s policy direction.' },
          },
          {
            id: 'w307d2-q2',
            audioText: 'Yet the committee kept a distinctly hawkish stance, warning that premature easing could reignite inflation.',
            question: { vi: 'Tại sao ủy ban vẫn giữ lập trường cứng rắn (hawkish)?', en: 'Why did the committee maintain a hawkish stance?' },
            options: [
              'They worry easing too early could spark inflation again',
              'They want to boost short-term consumer borrowing',
              'Energy prices collapsed below zero',
              'Unemployment fell too slowly to matter',
            ],
            correctIndex: 0,
            explanation: { vi: 'Ủy ban cảnh báo nới lỏng quá sớm ("premature easing") có thể làm lạm phát bùng phát trở lại.', en: 'They warned that premature easing could reignite inflation.' },
          },
          {
            id: 'w307d2-q3',
            audioText: 'As a result, markets pushed back their expectations for the first rate cut by at least two meetings.',
            question: { vi: 'Thị trường đã phản ứng thế nào sau thông điệp định hướng (forward guidance)?', en: 'How did markets react to the forward guidance?' },
            options: [
              'They priced in an immediate rate cut next week',
              'They stopped trading government bonds altogether',
              'They delayed expected timing for the first rate cut',
              'They predicted an emergency rate hike tomorrow',
            ],
            correctIndex: 2,
            explanation: { vi: '"Pushed back expectations" nghĩa là lùi kỳ vọng thời điểm cắt giảm lãi suất muộn hơn dự kiến trước đó.', en: '"Pushed back expectations" means delaying the anticipated timing of the first cut.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'yield-curves-recession-indicators',
      title: { vi: 'Đường cong lợi suất & Tín hiệu suy thoái kinh tế', en: 'Yield Curves, Soft Landings & Stagflation' },
      subtitle: { vi: 'inverted yield curve, stagflation, soft landing, macroeconomic headwinds', en: 'Compare economic cycle scenarios with precision' },
      goal: {
        vi: 'Phân biệt các kịch bản chu kỳ như hạ cánh mềm (soft landing), đình lạm (stagflation) và giải thích ý nghĩa đường cong lợi suất đảo ngược.',
        en: 'Explain recession signals, soft landings, and stagflation risks like an institutional economist.',
      },
      intro: {
        vi: 'Thị trường trái phiếu thường "ngửi" thấy suy thoái trước thị trường chứng khoán. Hôm nay bạn học cách mô tả đường cong lợi suất đảo ngược và cân đo các rủi ro chu kỳ.',
        en: 'Bond markets often price in cyclical turning points before equities do. Today you learn to articulate yield-curve signals and macro scenarios.',
      },
      vocab: [
        { en: 'inverted yield curve', ipa: '/ɪnˈvɜːr.t̬ɪd jiːld kɜːrv/', vi: 'đường cong lợi suất đảo ngược (lãi suất ngắn hạn cao hơn dài hạn)', example: 'An inverted yield curve has historically preceded most major recessions by twelve to eighteen months.', exampleVi: 'Đường cong lợi suất đảo ngược trong lịch sử thường báo trước hầu hết các cuộc suy thoái lớn từ 12 đến 18 tháng.' },
        { en: 'soft landing', ipa: '/sɔːft ˈlæn.dɪŋ/', vi: 'hạ cánh mềm (kiềm được lạm phát mà không gây suy thoái sâu)', example: 'Achieving a soft landing requires cooling demand without triggering widespread layoffs.', exampleVi: 'Để đạt được cú hạ cánh mềm, nền kinh tế phải hạ nhiệt nhu cầu mà không gây sa thải hàng loạt.' },
        { en: 'stagflation', ipa: '/stæɡˈfleɪ.ʃən/', vi: 'đình lạm (tăng trưởng trì trệ đi kèm lạm phát cao)', example: 'Supply shocks combined with weak growth raise the dreaded specter of stagflation.', exampleVi: 'Các cú sốc nguồn cung kết hợp tăng trưởng yếu làm dấy lên nỗi lo về đình lạm.' },
        { en: 'macroeconomic headwinds', ipa: '/ˌmæk.roʊ.iː.kəˈnɑː.mɪk ˈhed.wɪndz/', vi: 'những cơn gió ngược kinh tế vĩ mô (yếu tố kìm hãm tăng trưởng)', example: 'Exporters face mounting macroeconomic headwinds from tighter credit and sluggish European demand.', exampleVi: 'Các doanh nghiệp xuất khẩu đối mặt với nhiều gió ngược vĩ mô từ tín dụng thắt chặt và nhu cầu châu Âu chững lại.' },
      ],
      patterns: [
        {
          en: 'Despite an [inverted yield curve], resilient labor markets kept hopes alive for a [soft landing].',
          vi: 'Bất chấp [đường cong lợi suất đảo ngược], thị trường lao động vững vàng vẫn nuôi hy vọng về một cú [hạ cánh mềm].',
        },
        {
          en: 'If [macroeconomic headwinds] stall output while prices stay elevated, [stagflation] becomes a tangible risk.',
          vi: 'Nếu [những cơn gió ngược vĩ mô] làm sản lượng đình trệ trong khi giá cả vẫn cao, [đình lạm] sẽ trở thành rủi ro hiện hữu.',
        },
      ],
      pronunciation: [
        {
          sound: 'yield /jiːld/ · stagflation /stæɡˈfleɪ.ʃən/',
          ipa: '/jiːld · stæɡˈfleɪ.ʃən/',
          tip: { vi: 'Đọc rõ âm cuối /ld/ trong "yield" (không nuốt chữ "d") và nhấn âm FLAY trong "stagflation".', en: 'Release the final /ld/ cluster in "yield" and stress FLAY in "stagflation".' },
          example: 'inverted yield curve · stagflation · headwinds',
        },
      ],
      audioLines: [
        'When short-term Treasury yields exceed long-term yields, analysts flag an inverted yield curve.',
        'That signal reflects expectations that tighter policy will slow growth and force eventual rate cuts.',
        'If inflation cools gently while employment holds firm, the economy achieves a rare soft landing.',
        'By contrast, persistent macroeconomic headwinds paired with sticky prices risk tipping into stagflation.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện phát âm cụm /ld/ trong "yield curve".', en: 'Listen to all 4 lines and drill the /ld/ cluster in "yield curve".' },
        { vi: 'Giải thích bằng lời của bạn sự khác biệt giữa "soft landing" và "stagflation".', en: 'Explain in your own words the contrast between a soft landing and stagflation.' },
      ],
      voicePromptEn: 'Even with an inverted yield curve and macroeconomic headwinds, policymakers still aim for a soft landing rather than stagflation.',
      voicePromptVi: 'Ngay cả khi đường cong lợi suất đảo ngược và có nhiều gió ngược vĩ mô, giới hoạch định vẫn hướng tới hạ cánh mềm thay vì đình lạm.',
      nextDayTeaser: { vi: 'Ngày 4: Chính sách tài khóa, nợ công & hiệu ứng lấn át đầu tư tư nhân!', en: 'Day 4: Fiscal stimulus, sovereign debt & crowding-out effects!' },
    },
    {
      dayNumber: 4,
      slug: 'fiscal-stimulus-sovereign-debt',
      title: { vi: 'Chính sách tài khóa, Thâm hụt & Nợ công', en: 'Fiscal Stimulus, Deficits & Sovereign Debt' },
      subtitle: { vi: 'fiscal stimulus, sovereign debt, crowding-out effect, austerity measures', en: 'Discuss government spending trade-offs fluently' },
      goal: {
        vi: 'Tranh luận mạch lạc về đánh đổi giữa kích thích tài khóa, thâm hụt ngân sách, nợ công và thắt lưng buộc bụng.',
        en: 'Debate the trade-offs between fiscal stimulus, sovereign debt sustainability, and austerity.',
      },
      intro: {
        vi: 'Chính sách tiền tệ do ngân hàng trung ương điều hành, còn chính sách tài khóa thuộc về chính phủ qua thuế và chi tiêu công. Khi hai chính sách này kéo về hai hướng khác nhau, thị trường phản ứng rất mạnh.',
        en: 'While central banks pull monetary levers, governments deploy fiscal policy through taxes and spending. When the two pull in opposite directions, bond yields react swiftly.',
      },
      vocab: [
        { en: 'fiscal stimulus', ipa: '/ˈfɪs.kəl ˈstɪm.jə.ləs/', vi: 'gói kích thích tài khóa (chi tiêu công hoặc giảm thuế)', example: 'Targeted fiscal stimulus cushioned small businesses during the energy crunch.', exampleVi: 'Gói kích thích tài khóa có trọng tâm đã hỗ trợ các doanh nghiệp nhỏ vượt qua khủng hoảng năng lượng.' },
        { en: 'sovereign debt', ipa: '/ˈsɑːv.rɪn det/', vi: 'nợ công / nợ chính phủ quốc gia', example: 'Rising interest costs have intensified scrutiny over sovereign debt sustainability.', exampleVi: 'Chi phí lãi vay tăng cao đã khiến giới phân tích soi xét gắt gao hơn tính bền vững của nợ công.' },
        { en: 'crowding-out effect', ipa: '/ˌkraʊ.dɪŋˈaʊt ɪˈfekt/', vi: 'hiệu ứng lấn át (vay nợ công đẩy lãi suất lên làm giảm đầu tư tư nhân)', example: 'Heavy government borrowing triggered a crowding-out effect that raised corporate funding costs.', exampleVi: 'Việc chính phủ vay nợ ồ ạt đã gây ra hiệu ứng lấn át, đẩy chi phí vốn của doanh nghiệp tư nhân tăng cao.' },
        { en: 'austerity measures', ipa: '/ɔːˈster.ə.t̬i ˈmeʒ.ɚz/', vi: 'các biện pháp thắt lưng buộc bụng (cắt giảm chi tiêu công)', example: 'Voters pushed back against abrupt austerity measures that slashed infrastructure budgets.', exampleVi: 'Cử tri phản đối các biện pháp thắt lưng buộc bụng đột ngột làm cắt giảm ngân sách hạ tầng.' },
      ],
      patterns: [
        {
          en: 'Unchecked [fiscal stimulus] during full employment can inflate [sovereign debt] and create a [crowding-out effect].',
          vi: '[Kích thích tài khóa] thiếu kiểm soát khi toàn dụng lao động có thể làm phình to [nợ công] và tạo ra [hiệu ứng lấn át].',
          note: { vi: 'Từ "Unchecked" (không kiểm soát) rất tự nhiên trong văn phong phân tích chính sách C1.', en: '"Unchecked" is a high-register C1 modifier for unsustainable policy trends.' },
        },
      ],
      pronunciation: [
        {
          sound: 'sovereign /ˈsɑːv.rɪn/ · austerity /ɔːˈster.ə.t̬i/',
          ipa: '/ˈsɑːv.rɪn · ɔːˈster.ə.t̬i/',
          tip: { vi: 'Chữ "g" trong "sovereign" là âm câm (đọc 2 âm tiết SOV-rin); nhấn âm STER trong "austerity".', en: 'Keep the "g" silent in "sovereign" (SOV-rin) and stress STER in "austerity".' },
          example: 'sovereign debt · austerity measures · fiscal stimulus',
        },
      ],
      audioLines: [
        'During an acute downturn, targeted fiscal stimulus can revive demand far faster than rate cuts alone.',
        'Yet running wide deficits when growth is already solid swells sovereign debt burdens unnecessarily.',
        'As treasury issuance surges, a crowding-out effect can push borrowing yields higher for private firms.',
        'Eventually, governments must balance growth support against painful austerity measures down the road.',
      ],
      missionSteps: [
        { vi: 'Nghe và lặp lại đúng trọng âm của "sovereign" và "austerity".', en: 'Shadow the 4 lines, focusing on silent "g" in "sovereign" and stress in "austerity".' },
      ],
      voicePromptEn: 'Excessive fiscal stimulus can swell sovereign debt, trigger a crowding-out effect, and force harsh austerity measures later.',
      voicePromptVi: 'Kích thích tài khóa quá mức có thể làm phình nợ công, gây hiệu ứng lấn át và buộc phải thắt lưng buộc bụng về sau.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp bài trình bày triển vọng vĩ mô 1 phút chuẩn chuyên gia!', en: 'Day 5: Synthesizing a crisp 1-minute macroeconomic outlook!' },
    },
    {
      dayNumber: 5,
      slug: 'synthesizing-macro-outlook-briefing',
      title: { vi: 'Trình bày Triển vọng Vĩ mô & Kịch bản Chu kỳ', en: 'Delivering a Macroeconomic Outlook Briefing' },
      subtitle: { vi: 'cyclical downturn, secular trend, base-case scenario, downside risk', en: 'Structure a balanced 60-second macro thesis' },
      goal: {
        vi: 'Xây dựng bài nói 60 giây trình bày kịch bản cơ sở (base-case), phân biệt xu hướng chu kỳ (cyclical) và xu hướng dài hạn (secular).',
        en: 'Deliver a structured 60-second macro briefing distinguishing cyclical swings from secular shifts.',
      },
      intro: {
        vi: 'Trong cuộc họp chiến lược, sếp hay khách hàng muốn nghe nhận định rõ ràng: đâu là biến động chu kỳ ngắn hạn, đâu là xu hướng cấu trúc dài hạn, và kịch bản cơ sở của bạn là gì.',
        en: 'In strategy meetings, stakeholders expect clear framing: what is temporary and cyclical, what is structural and secular, and what is your base case.',
      },
      vocab: [
        { en: 'cyclical downturn', ipa: '/ˈsɪk.lɪ.kəl ˈdaʊn.tɜːrn/', vi: 'sự suy giảm theo chu kỳ kinh tế', example: 'Semiconductor demand is emerging from a sharp cyclical downturn.', exampleVi: 'Nhu cầu bán dẫn đang phục hồi sau một đợt suy giảm mạnh theo chu kỳ.' },
        { en: 'secular trend', ipa: '/ˈsek.jə.lɚ trend/', vi: 'xu hướng dài hạn mang tính cấu trúc (không phụ thuộc chu kỳ)', example: 'Aging demographics represent a secular trend that constrains long-term labor supply.', exampleVi: 'Già hóa dân số là một xu hướng cấu trúc dài hạn làm thu hẹp nguồn cung lao động.' },
        { en: 'base-case scenario', ipa: '/ˈbeɪs.keɪs səˈner.i.oʊ/', vi: 'kịch bản cơ sở (kịch bản có xác suất xảy ra cao nhất)', example: 'Our base-case scenario assumes moderate two-percent GDP growth next year.', exampleVi: 'Kịch bản cơ sở của chúng tôi giả định tăng trưởng GDP năm tới ở mức vừa phải 2%.' },
        { en: 'downside risk', ipa: '/ˈdaʊn.saɪd rɪsk/', vi: 'rủi ro suy giảm / rủi ro tiêu cực', example: 'Geopolitical energy disruptions remain the primary downside risk to our forecast.', exampleVi: 'Gián đoạn năng lượng do địa chính trị vẫn là rủi ro suy giảm chính đối với dự báo của chúng tôi.' },
      ],
      patterns: [
        {
          en: 'Under our [base-case scenario], we see a mild [cyclical downturn] rather than a reversal of the broader [secular trend].',
          vi: 'Theo [kịch bản cơ sở], chúng tôi dự báo một [đợt suy giảm chu kỳ] nhẹ chứ không phải sự đảo chiều của [xu hướng dài hạn].',
        },
        {
          en: 'The primary [downside risk] to this outlook lies in tighter credit conditions spilling into consumer spending.',
          vi: '[Rủi ro suy giảm] chính đối với triển vọng này nằm ở việc tín dụng thắt chặt lan sang chi tiêu tiêu dùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'cyclical /ˈsɪk.lɪ.kəl/ · secular /ˈsek.jə.lɚ/',
          ipa: '/ˈsɪk.lɪ.kəl · ˈsek.jə.lɚ/',
          tip: { vi: 'Đọc "cyclical" bắt đầu bằng /sɪk/ (không đọc /saɪ/), và "secular" nhấn âm đầu SEK.', en: 'Start "cyclical" with /sɪk/ (not /saɪ/), and stress SEK in "secular".' },
          example: 'cyclical downturn · secular trend · base-case scenario',
        },
      ],
      audioLines: [
        'In our base-case scenario, growth moderates gradually as past rate hikes filter through corporate balance sheets.',
        'We view the slowdown in manufacturing as a normal cyclical downturn rather than structural decay.',
        'Meanwhile, grid electrification and automation remain powerful secular trends supporting capital expenditure.',
        'Still, the key downside risk is that sticky service inflation forces rates higher for longer.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 4 câu và ghi nhớ khung cấu trúc: Base-case -> Cyclical vs. Secular -> Downside risk.', en: 'Listen and internalize the briefing arc: Base-case -> Cyclical vs. Secular -> Downside risk.' },
        { vi: 'Tự nói 1 phút không nhìn chữ về triển vọng ngành hoặc thị trường bạn quan tâm.', en: 'Deliver an unscripted 1-minute macro briefing on an industry you follow.' },
      ],
      voicePromptEn: 'Our base-case scenario points to a brief cyclical downturn, though sticky inflation poses a clear downside risk to secular growth.',
      voicePromptVi: 'Kịch bản cơ sở cho thấy một đợt suy giảm chu kỳ ngắn, dù lạm phát dai dẳng vẫn là rủi ro suy giảm rõ rệt với tăng trưởng dài hạn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ thuật ngữ vĩ mô trong 8 giây!', en: 'Day 6: 8-second Speed Drill on macro briefings!' },
    },
    {
      dayNumber: 6,
      slug: 'week307-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giải mã Vĩ mô dưới áp lực thời gian', en: 'Speed Drill: Macro Briefings Under Pressure' },
      subtitle: { vi: 'anchor expectations, transmission lag, priced in, disinflationary trend', en: 'Respond cleanly in 8 seconds using C1 economics phrasing' },
      goal: {
        vi: 'Trả lời tức thì các câu hỏi vĩ mô hóc búa trong 8 giây với từ vựng chuẩn xác của giới tài chính.',
        en: 'Field tough macroeconomic questions within 8 seconds using crisp C1 financial phrasing.',
      },
      intro: {
        vi: 'Trong cuộc họp trực tiếp hoặc phỏng vấn tài chính, bạn không có thời gian dịch thầm. Hãy luyện bật câu phản xạ với 4 cụm từ đắt giá và 3 tình huống Speed Drill.',
        en: 'Live market briefings leave zero time for mental translation. Lock in 4 high-impact macro phrases and tackle the 8-second Speed Drill.',
      },
      vocab: [
        { en: 'anchor inflation expectations', ipa: '/ˈæŋ.kɚ ɪnˈfleɪ.ʃən ˌek.spekˈteɪ.ʃənz/', vi: 'neo giữ kỳ vọng lạm phát ổn định', example: 'Credible rate hikes helped anchor inflation expectations before wages spiraled.', exampleVi: 'Các đợt tăng lãi suất đáng tin cậy đã giúp neo giữ kỳ vọng lạm phát trước khi tiền lương tăng xoắn ốc.' },
        { en: 'transmission lag', ipa: '/trænzˈmɪʃ.ən læɡ/', vi: 'độ trễ truyền dẫn chính sách (từ lúc tăng lãi suất đến khi thấm vào nền kinh tế)', example: 'Because of a twelve-month transmission lag, the full impact of tightening is still unfolding.', exampleVi: 'Do độ trễ truyền dẫn 12 tháng, tác động đầy đủ của việc thắt chặt vẫn đang tiếp diễn.' },
        { en: 'priced into the market', ipa: '/praɪst ˈɪn.tuː ðə ˈmɑːr.kɪt/', vi: 'đã được phản ánh vào giá thị trường', example: 'Two quarter-point cuts are already fully priced into the market.', exampleVi: 'Hai đợt giảm lãi suất 0,25% đã được phản ánh hoàn toàn vào giá thị trường.' },
        { en: 'disinflationary trend', ipa: '/ˌdɪs.ɪnˈfleɪ.ʃə.ner.i trend/', vi: 'xu hướng giảm tốc lạm phát (giá vẫn tăng nhưng chậm lại)', example: 'Falling goods prices reinforced the broader disinflationary trend.', exampleVi: 'Giá hàng hóa giảm đã củng cố xu hướng giảm tốc lạm phát trên diện rộng.' },
      ],
      patterns: [
        {
          en: 'Given the [transmission lag], those rate moves are largely [priced into the market] as part of a [disinflationary trend].',
          vi: 'Xét đến [độ trễ truyền dẫn], các đợt điều chỉnh lãi suất đó phần lớn đã [phản ánh vào giá] trong một [xu hướng giảm tốc lạm phát].',
        },
      ],
      pronunciation: [
        {
          sound: 'disinflationary /ˌdɪs.ɪnˈfleɪ.ʃə.ner.i/ · anchor /ˈæŋ.kɚ/',
          ipa: '/ˌdɪs.ɪnˈfleɪ.ʃə.ner.i · ˈæŋ.kɚ/',
          tip: { vi: 'Chữ "ch" trong "anchor" đọc là /k/ (ANG-ker); giữ nhịp đều ở "dis-in-FLAY-shuh-ner-ee".', en: 'Pronounce "ch" in "anchor" as /k/ (ANG-ker) and keep steady rhythm on "disinflationary".' },
          example: 'anchor expectations · transmission lag · disinflationary trend',
        },
      ],
      audioLines: [
        'Central banks hike rates aggressively to anchor inflation expectations before psychology shifts.',
        'Yet policy operates with a transmission lag, meaning borrowing pain arrives quarters later.',
        'By the time data confirms a disinflationary trend, the pivot is often already priced into the market.',
        'Great analysts separate what is already priced in from genuine macro surprises.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây mỗi câu, nói tròn vành rõ chữ.', en: 'Complete all 3 Speed Drill prompts within 8 seconds each using full C1 sentences.' },
      ],
      voicePromptEn: 'Because of the transmission lag, a disinflationary trend often shows up long after expectations are priced into the market.',
      voicePromptVi: 'Do độ trễ truyền dẫn, xu hướng giảm tốc lạm phát thường lộ rõ rất lâu sau khi kỳ vọng đã được phản ánh vào giá thị trường.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp phân tích vĩ mô cùng Chiến lược gia danh mục Elena!', en: 'Day 7: Role-play a quarterly macro briefing with strategist Elena!' },
      speedDrill: [
        {
          id: 'w307-sd1',
          promptEn: 'A client asks why GDP has not slowed immediately after last month’s rate hike. Explain in one crisp sentence.',
          promptVi: 'Khách hàng hỏi vì sao GDP chưa chậm lại ngay sau đợt tăng lãi suất tháng trước. Giải thích gọn trong một câu.',
          sampleAnswerEn: 'Monetary policy works with a transmission lag, so tighter borrowing costs usually hit real activity several quarters later.',
          sampleAnswerVi: 'Chính sách tiền tệ có độ trễ truyền dẫn nên chi phí vay tăng thường tác động tới kinh tế thực sau vài quý.',
          targetSeconds: 8,
        },
        {
          id: 'w307-sd2',
          promptEn: 'Why did stock prices barely move even though the central bank announced an expected rate cut?',
          promptVi: 'Tại sao giá cổ phiếu hầu như không nhúc nhích dù ngân hàng trung ương vừa công bố giảm lãi suất đúng dự kiến?',
          sampleAnswerEn: 'That cut was already fully priced into the market through earlier forward guidance.',
          sampleAnswerVi: 'Đợt cắt giảm đó đã được phản ánh hoàn toàn vào giá thị trường thông qua định hướng chính sách trước đó.',
          targetSeconds: 8,
        },
        {
          id: 'w307-sd3',
          promptEn: 'Explain the difference between a cyclical slowdown and a structural risk in your base-case outlook.',
          promptVi: 'Phân biệt nhanh sự chững lại theo chu kỳ và rủi ro cấu trúc trong kịch bản cơ sở của bạn.',
          sampleAnswerEn: 'Our base-case scenario sees a mild cyclical downturn in orders, whereas labor shortages reflect a deeper secular trend.',
          sampleAnswerVi: 'Kịch bản cơ sở của chúng tôi dự báo đơn hàng giảm nhẹ theo chu kỳ, còn thiếu hụt lao động là xu hướng dài hạn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week307-roleplay',
      title: { vi: 'Nhập vai: Họp Triển vọng Vĩ mô cùng Chiến lược gia', en: 'Role-Play: Quarterly Macro Briefing with Elena' },
      subtitle: { vi: 'calibrate exposure, real yield, duration risk, policy divergence', en: 'Navigate a 6-turn institutional macro discussion' },
      goal: {
        vi: 'Hoàn thành cuộc trao đổi 6 lượt với chuyên gia vĩ mô về lợi suất thực, chênh lệch chính sách và điều chỉnh rủi ro danh mục.',
        en: 'Conduct a fluent 6-turn macro briefing covering real yields, policy divergence, and portfolio positioning.',
      },
      intro: {
        vi: 'Buổi họp quý với Elena Vance — Chiến lược gia Vĩ mô trưởng. Hãy vận dụng toàn bộ thuật ngữ Tuần 307 để trao đổi sắc bén và tự tin!',
        en: 'You are in a quarterly strategy briefing with Lead Macro Strategist Elena Vance. Synthesize Week 307 concepts in a sharp, natural dialogue.',
      },
      vocab: [
        { en: 'real yield', ipa: '/ˈriː.əl jiːld/', vi: 'lợi suất thực (lãi suất danh nghĩa trừ đi lạm phát)', example: 'Positive real yields make government bonds competitive against riskier equities.', exampleVi: 'Lợi suất thực dương giúp trái phiếu chính phủ cạnh tranh hấp dẫn hơn so với cổ phiếu rủi ro cao.' },
        { en: 'policy divergence', ipa: '/ˈpɑː.lə.si daɪˈvɜːr.dʒəns/', vi: 'sự phân kỳ chính sách tiền tệ giữa các quốc gia', example: 'Policy divergence between the Fed and the Bank of Japan fueled sharp currency swings.', exampleVi: 'Sự phân kỳ chính sách giữa Fed và Ngân hàng Trung ương Nhật Bản đã thúc đẩy biến động tỷ giá mạnh.' },
        { en: 'duration risk', ipa: '/dʊˈreɪ.ʃən rɪsk/', vi: 'rủi ro kỳ hạn (mức độ nhạy cảm của giá trái phiếu khi lãi suất đổi)', example: 'Extending bond maturities increases duration risk if inflation surprises upward.', exampleVi: 'Kéo dài kỳ hạn trái phiếu làm tăng rủi ro kỳ hạn nếu lạm phát bất ngờ tăng trở lại.' },
        { en: 'calibrate exposure', ipa: '/ˈkæl.ə.breɪt ɪkˈspoʊ.ʒɚ/', vi: 'cân chỉnh tỷ trọng rủi ro tiếp xúc thị trường', example: 'We need to calibrate exposure ahead of next week’s inflation print.', exampleVi: 'Chúng ta cần cân chỉnh lại tỷ trọng rủi ro trước báo cáo lạm phát tuần tới.' },
      ],
      patterns: [
        {
          en: 'Given the [policy divergence] and rising [real yields], how should we [calibrate exposure] against [duration risk]?',
          vi: 'Trước sự [phân kỳ chính sách] và [lợi suất thực] tăng lên, chúng ta nên [cân chỉnh tỷ trọng] thế nào để kiểm soát [rủi ro kỳ hạn]?',
        },
      ],
      pronunciation: [
        {
          sound: 'divergence /daɪˈvɜːr.dʒəns/ · calibrate /ˈkæl.ə.breɪt/',
          ipa: '/daɪˈvɜːr.dʒəns · ˈkæl.ə.breɪt/',
          tip: { vi: 'Nhấn âm VER trong "divergence" và KAL trong "calibrate".', en: 'Stress VER in "divergence" and KAL in "calibrate".' },
          example: 'policy divergence · calibrate exposure · duration risk',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena', text: 'Core inflation came in stickier than expected—do you still see a soft landing as our base case?' },
        { speaker: 'B', speakerLabel: 'Analyst', text: 'Yes, though the transmission lag from tighter credit creates a clear downside risk to Q4 spending.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'And what about policy divergence if Europe cuts rates while the US maintains a hawkish stance?' },
        { speaker: 'B', speakerLabel: 'Analyst', text: 'That widening rate gap should support the dollar and keep positive real yields attractive.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'Agreed. Should we trim long-end bonds to manage duration risk before Friday’s jobs report?' },
        { speaker: 'B', speakerLabel: 'Analyst', text: 'Definitely—let us calibrate exposure toward intermediate maturities until the disinflationary trend resumes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 nhân vật, sau đó nhập vai 6 lượt với Elena và tự chấm điểm tuần 307.', en: 'Listen to the 2-speaker dialogue, complete the 6-turn role-play, and self-rate.' },
      ],
      voicePromptEn: 'Given widening policy divergence and positive real yields, we should calibrate exposure carefully to limit duration risk.',
      voicePromptVi: 'Trước sự phân kỳ chính sách nới rộng và lợi suất thực dương, ta nên cân chỉnh tỷ trọng thận trọng để hạn chế rủi ro kỳ hạn.',
      nextDayTeaser: { vi: 'Tuần 308: Đầu tư dài hạn, Quản trị rủi ro & Phân bổ danh mục tài sản!', en: 'Week 308: Long-Term Investing & Risk Allocation!' },
      rolePlay: {
        scenario: { vi: 'Họp chiến lược vĩ mô hàng quý cùng Elena Vance (Trưởng bộ phận Chiến lược Vĩ mô).', en: 'Quarterly macro briefing with Elena Vance, Head of Macro Strategy.' },
        partnerName: 'Elena Vance (Macro Strategist)',
        learnerRole: 'Chuyên viên Phân tích Đầu tư (Investment Analyst)',
        lines: [
          { speaker: 'partner', en: 'Core services inflation just printed above consensus. Does that derail our soft-landing base case?', vi: 'Lạm phát dịch vụ lõi vừa công bố cao hơn dự báo. Điều đó có làm chệch kịch bản hạ cánh mềm không?' },
          { speaker: 'learner', en: 'Not necessarily, though persistent inflation raises downside risk and pushes back any policy pivot.', vi: 'Chưa hẳn, nhưng lạm phát dai dẳng làm tăng rủi ro suy giảm và đẩy lùi thời điểm xoay trục chính sách.', hint: { vi: 'Dùng "persistent inflation", "downside risk" và "policy pivot".', en: 'Use "persistent inflation", "downside risk", and "policy pivot".' } },
          { speaker: 'partner', en: 'Fair point. How are bond markets reacting to the central bank’s hawkish forward guidance?', vi: 'Hợp lý đấy. Thị trường trái phiếu phản ứng ra sao trước định hướng cứng rắn của ngân hàng trung ương?' },
          { speaker: 'learner', en: 'The market has already priced in fewer cuts, keeping real yields elevated while the yield curve stays inverted.', vi: 'Thị trường đã phản ánh vào giá kịch bản ít đợt cắt giảm hơn, giữ lợi suất thực cao khi đường cong vẫn đảo ngược.', hint: { vi: 'Nhắc tới "priced in", "real yields" và "yield curve".', en: 'Include "priced in", "real yields", and "yield curve".' } },
          { speaker: 'partner', en: 'Right, and with policy divergence widening across regions, how do we position the portfolio?', vi: 'Đúng vậy, và khi phân kỳ chính sách giữa các khu vực nới rộng, ta bố trí danh mục ra sao?' },
          { speaker: 'learner', en: 'We should calibrate exposure by trimming long duration risk and leaning into secular growth themes.', vi: 'Ta nên cân chỉnh tỷ trọng bằng cách giảm rủi ro kỳ hạn dài và ưu tiên các xu hướng tăng trưởng dài hạn.', hint: { vi: 'Kết hợp "calibrate exposure", "duration risk" và "secular".', en: 'Combine "calibrate exposure", "duration risk", and "secular".' } },
        ],
      },
    },
  ],
});

const WEEK_308 = buildWeekLessons({
  weekNumber: 308,
  level: 'Level B2→C1',
  weekTitleVi: 'Đầu tư dài hạn, Quản trị rủi ro & Danh mục tài sản',
  weekTitleEn: 'Long-Term Investing & Risk Allocation',
  days: [
    {
      dayNumber: 1,
      slug: 'asset-allocation-compounding-discipline',
      title: { vi: 'Phân bổ tài sản & Kỷ luật lãi kép dài hạn', en: 'Strategic Asset Allocation & Compounding' },
      subtitle: { vi: 'asset allocation, compounding returns, time horizon, rebalancing', en: 'Explain why discipline beats short-term market timing' },
      goal: {
        vi: 'Trình bày logic phân bổ tài sản chiến lược, tầm nhìn đầu tư và tái cân bằng danh mục định kỳ bằng tiếng Anh tự nhiên.',
        en: 'Articulate strategic asset allocation, time horizons, and disciplined rebalancing fluently.',
      },
      intro: {
        vi: 'Nghiên cứu cho thấy hơn 85% biến động lợi nhuận dài hạn đến từ cách phân bổ tài sản chứ không phải chọn mã đơn lẻ. Hôm nay bạn học cách diễn đạt triết lý đầu tư dài hạn chuẩn xác.',
        en: 'Research shows long-term portfolio outcomes stem primarily from asset allocation rather than stock picking. Today you master the language of disciplined investing.',
      },
      vocab: [
        { en: 'asset allocation', ipa: '/ˈæs.et ˌæl.əˈkeɪ.ʃən/', vi: 'phân bổ danh mục tài sản (cổ phiếu, trái phiếu, tiền mặt...)', example: 'Thoughtful asset allocation matters far more to long-term wealth than chasing hot sectors.', exampleVi: 'Phân bổ tài sản hợp lý quan trọng với tài sản dài hạn hơn nhiều so với việc chạy theo nhóm ngành nóng.' },
        { en: 'compounding returns', ipa: '/kəmˈpaʊn.dɪŋ rɪˈtɜːrnz/', vi: 'lợi nhuận kép (lãi sinh lãi theo thời gian)', example: 'Interrupting compounding returns through panic selling is one of the costliest investor mistakes.', exampleVi: 'Làm gián đoạn sức mạnh lãi kép vì bán tháo hoảng loạn là sai lầm đắt giá nhất của nhà đầu tư.' },
        { en: 'time horizon', ipa: '/ˈtaɪm həˌraɪ.zən/', vi: 'tầm nhìn thời gian đầu tư', example: 'A twenty-year time horizon allows investors to absorb short-term equity swings calmly.', exampleVi: 'Tầm nhìn đầu tư 20 năm cho phép nhà đầu tư bình tĩnh hấp thụ các nhịp rung lắc ngắn hạn của cổ phiếu.' },
        { en: 'rebalancing', ipa: '/ˌriːˈbæl.ən.sɪŋ/', vi: 'tái cân bằng danh mục về tỷ trọng mục tiêu', example: 'Systematic rebalancing forces you to trim winners and add to undervalued holdings.', exampleVi: 'Tái cân bằng có hệ thống buộc bạn chốt bớt phần tăng mạnh và mua thêm tài sản đang bị định giá thấp.' },
      ],
      patterns: [
        {
          en: 'Over a multi-decade [time horizon], disciplined [asset allocation] and periodic [rebalancing] protect [compounding returns].',
          vi: 'Trong [tầm nhìn] nhiều thập kỷ, [phân bổ tài sản] kỷ luật và [tái cân bằng] định kỳ sẽ bảo vệ [lợi nhuận kép].',
          note: { vi: 'Đặt cụm trạng ngữ "Over a multi-decade time horizon" lên đầu câu để nhấn mạnh khung thời gian.', en: 'Fronting the time frame sets an authoritative analytical tone.' },
        },
      ],
      pronunciation: [
        {
          sound: 'horizon /həˈraɪ.zən/ · allocation /ˌæl.əˈkeɪ.ʃən/',
          ipa: '/həˈraɪ.zən · ˌæl.əˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm RYE trong "horizon" (hờ-RAI-zần), không nhấn âm đầu; nhấn KAY trong "allocation".', en: 'Stress RYE in "horizon" and KAY in "allocation".' },
          example: 'time horizon · asset allocation · rebalancing',
        },
      ],
      audioLines: [
        'Wealth preservation begins with aligning your asset allocation to a realistic time horizon.',
        'When equities surge far above target weights, disciplined rebalancing locks in gains automatically.',
        'Rather than timing every dip, staying invested lets compounding returns accelerate quietly over decades.',
        'Patience turns routine market noise into mere footnotes along a multi-year plan.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo 4 câu mẫu, chú ý trọng âm của "horizon" và "allocation".', en: 'Shadow all 4 lines, focusing on word stress in "horizon" and "allocation".' },
        { vi: 'Nói 2 câu về cách bạn chia tỷ trọng giữa tăng trưởng và an toàn cho mục tiêu 10 năm.', en: 'Speak 2 sentences explaining how you would balance growth and safety over a 10-year horizon.' },
      ],
      voicePromptEn: 'Matching asset allocation to your time horizon and sticking to systematic rebalancing protects compounding returns.',
      voicePromptVi: 'Gắn phân bổ tài sản với tầm nhìn đầu tư và kiên trì tái cân bằng có hệ thống giúp bảo vệ sức mạnh lãi kép.',
      nextDayTeaser: { vi: 'Ngày 2: Đánh giá lợi nhuận điều chỉnh rủi ro & mức sụt giảm tối đa!', en: 'Day 2: Measuring risk-adjusted returns, drawdowns & asymmetric upside!' },
    },
    {
      dayNumber: 2,
      slug: 'risk-adjusted-returns-volatility',
      title: { vi: 'Lợi nhuận điều chỉnh rủi ro & Biên độ sụt giảm', en: 'Risk-Adjusted Returns & Drawdown Control' },
      subtitle: { vi: 'risk-adjusted return, volatility drag, maximum drawdown, asymmetric upside', en: 'Evaluate investments beyond raw percentage gains' },
      goal: {
        vi: 'So sánh các khoản đầu tư dựa trên lợi nhuận sau khi điều chỉnh rủi ro, mức sụt giảm tối đa (drawdown) và cơ hội bất đối xứng.',
        en: 'Assess investment quality using risk-adjusted metrics, drawdown depth, and payoff asymmetry.',
      },
      intro: {
        vi: 'Hai quỹ cùng lãi 12%/năm nhưng quỹ biến động quá mạnh khiến nhà đầu tư dễ bỏ cuộc giữa chừng. Ở trình độ C1, bạn cần ngôn ngữ để đánh giá chất lượng của lợi nhuận chứ không chỉ con số bề nổi.',
        en: 'Two portfolios can both average 12% annually, yet wild swings cause investors to bail out at the bottom. Today you learn to evaluate return quality, not just headline yield.',
      },
      vocab: [
        { en: 'risk-adjusted return', ipa: '/rɪsk əˈdʒʌs.tɪd rɪˈtɜːrn/', vi: 'lợi nhuận đã điều chỉnh theo mức độ rủi ro', example: 'Institutional funds prioritize risk-adjusted return over chasing fragile triple-digit gains.', exampleVi: 'Các quỹ tổ chức ưu tiên lợi nhuận điều chỉnh rủi ro hơn là chạy theo mức tăng ba chữ số mong manh.' },
        { en: 'volatility drag', ipa: '/ˌvɑː.ləˈtɪl.ə.t̬i dræɡ/', vi: 'lực cản do biến động mạnh (lỗ 50% cần lãi 100% mới hòa vốn)', example: 'Severe volatility drag eroded the leveraged fund even though the index finished flat.', exampleVi: 'Lực cản biến động lớn đã bào mòn quỹ đòn bẩy dù chỉ số chung kết năm đi ngang.' },
        { en: 'maximum drawdown', ipa: '/ˈmæk.sɪ.məm ˈdrɔː.daʊn/', vi: 'mức sụt giảm tối đa từ đỉnh xuống đáy', example: 'Capping maximum drawdown below fifteen percent helps clients stay calm during sell-offs.', exampleVi: 'Giới hạn mức sụt giảm tối đa dưới 15% giúp khách hàng giữ bình tĩnh trong các đợt bán tháo.' },
        { en: 'asymmetric upside', ipa: '/ˌeɪ.sɪˈmet.rɪk ˈʌp.saɪd/', vi: 'tiềm năng sinh lời bất đối xứng (lỗ giới hạn, lãi vượt trội)', example: 'Convertible bonds can offer asymmetric upside by capping losses while capturing equity rallies.', exampleVi: 'Trái phiếu chuyển đổi có thể mang lại lợi thế bất đối xứng nhờ chặn lỗ nhưng vẫn hưởng nhịp tăng cổ phiếu.' },
      ],
      patterns: [
        {
          en: 'Because steep losses create severe [volatility drag], minimizing [maximum drawdown] is essential for strong [risk-adjusted returns].',
          vi: 'Vì thua lỗ sâu tạo ra [lực cản biến động] lớn, việc giảm thiểu [mức sụt giảm tối đa] là yếu tố cốt lõi để đạt [lợi nhuận điều chỉnh rủi ro] cao.',
        },
      ],
      pronunciation: [
        {
          sound: 'volatility /ˌvɑː.ləˈtɪl.ə.t̬i/ · asymmetric /ˌeɪ.sɪˈmet.rɪk/',
          ipa: '/ˌvɑː.ləˈtɪl.ə.t̬i · ˌeɪ.sɪˈmet.rɪk/',
          tip: { vi: 'Nhấn âm TIL trong "volatility" và MET trong "asymmetric".', en: 'Stress TIL in "volatility" and MET in "asymmetric".' },
          example: 'volatility drag · maximum drawdown · asymmetric upside',
        },
      ],
      audioLines: [
        'Raw returns never tell the full story unless you measure how much turbulence you endured to earn them.',
        'A fifty-percent drop requires a hundred-percent rally just to break even, illustrating volatility drag.',
        'That is why seasoned managers track maximum drawdown and optimize for risk-adjusted return.',
        'The holy grail of allocation is finding structures with capped downside and asymmetric upside.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện đọc trôi chảy cụm "risk-adjusted return" và "volatility drag".', en: 'Shadow all 4 lines and smooth out "risk-adjusted return" and "volatility drag".' },
      ],
      voicePromptEn: 'Minimizing maximum drawdown reduces volatility drag and delivers a far healthier risk-adjusted return.',
      voicePromptVi: 'Giảm thiểu mức sụt giảm tối đa giúp hạn chế lực cản biến động và tạo ra lợi nhuận điều chỉnh rủi ro lành mạnh hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 3: Đa dạng hóa thực sự, tương quan tài sản & phòng ngừa rủi ro đuôi!', en: 'Day 3: True diversification, correlation & tail-risk hedging!' },
    },
    {
      dayNumber: 3,
      slug: 'diversification-correlation-hedging',
      title: { vi: 'Đa dạng hóa thực chất & Phòng ngừa rủi ro đuôi', en: 'True Diversification & Tail-Risk Hedging' },
      subtitle: { vi: 'uncorrelated assets, tail risk, hedging strategy, concentration risk', en: 'Understand why owning ten similar stocks is not diversification' },
      goal: {
        vi: 'Giải thích sự khác biệt giữa đa dạng hóa bề mặt và sở hữu tài sản không tương quan, cũng như cách phòng hộ rủi ro cực đoan (tail risk).',
        en: 'Distinguish genuine uncorrelated diversification from false security and explain tail-risk hedging.',
      },
      intro: {
        vi: 'Mua 10 cổ phiếu công nghệ khác nhau không phải là đa dạng hóa—khi ngành công nghệ điều chỉnh, cả 10 mã cùng giảm! Hôm nay bạn học cách nói về tương quan tài sản và quản trị rủi ro tập trung.',
        en: 'Holding ten different tech stocks is not diversification—when growth sells off, they fall together. Today you master correlation and concentration risk.',
      },
      vocab: [
        { en: 'uncorrelated assets', ipa: '/ˌʌnˈkɔːr.ə.leɪ.t̬ɪd ˈæs.ets/', vi: 'các tài sản không tương quan (không biến động cùng chiều)', example: 'Adding uncorrelated assets like short-term bills and commodities stabilizes portfolio swings.', exampleVi: 'Bổ sung các tài sản không tương quan như tín phiếu ngắn hạn và hàng hóa giúp ổn định dao động danh mục.' },
        { en: 'tail risk', ipa: '/teɪl rɪsk/', vi: 'rủi ro đuôi (biến cố hiếm gặp nhưng gây thiệt hại cực lớn)', example: 'Pandemic lockdowns served as a brutal reminder of underpriced tail risk.', exampleVi: 'Đợt phong tỏa đại dịch là lời nhắc nhở khắc nghiệt về những rủi ro đuôi bị định giá thấp.' },
        { en: 'hedging strategy', ipa: '/ˈhedʒ.ɪŋ ˈstræt.ə.dʒi/', vi: 'chiến lược phòng hộ rủi ro', example: 'Protective put options serve as a targeted hedging strategy against sudden market crashes.', exampleVi: 'Quyền chọn bán phòng vệ đóng vai trò chiến lược phòng hộ có mục tiêu trước các cú sập đột ngột.' },
        { en: 'concentration risk', ipa: '/ˌkɑːn.sənˈtreɪ.ʃən rɪsk/', vi: 'rủi ro tập trung quá mức vào một tài sản hoặc ngành', example: 'Holding eighty percent of net worth in employer stock creates severe concentration risk.', exampleVi: 'Nắm giữ 80% tài sản ròng bằng cổ phiếu công ty nơi mình làm việc tạo ra rủi ro tập trung nghiêm trọng.' },
      ],
      patterns: [
        {
          en: 'To offset [concentration risk], portfolios rely on [uncorrelated assets] alongside a measured [hedging strategy] for [tail risk].',
          vi: 'Để bù đắp [rủi ro tập trung], danh mục dựa vào [tài sản không tương quan] kết hợp với [chiến lược phòng hộ] có chừng mực cho [rủi ro đuôi].',
        },
      ],
      pronunciation: [
        {
          sound: 'uncorrelated /ˌʌnˈkɔːr.ə.leɪ.t̬ɪd/ · concentration /ˌkɑːn.sənˈtreɪ.ʃən/',
          ipa: '/ˌʌnˈkɔːr.ə.leɪ.t̬ɪd · ˌkɑːn.sənˈtreɪ.ʃən/',
          tip: { vi: 'Nhấn âm KOR trong "uncorrelated" và TRAY trong "concentration".', en: 'Stress KOR in "uncorrelated" and TRAY in "concentration".' },
          example: 'uncorrelated assets · concentration risk · tail risk',
        },
      ],
      audioLines: [
        'True diversification means blending uncorrelated assets whose returns respond to different economic drivers.',
        'Relying heavily on a single employer stock or sector exposes your net worth to acute concentration risk.',
        'In normal markets, correlations stay muted, yet during systemic panics many risky assets drop in unison.',
        'Allocating a small slice to a hedging strategy buys valuable insurance against unexpected tail risk.',
      ],
      missionSteps: [
        { vi: 'Nghe và giải thích vì sao sở hữu nhiều cổ phiếu cùng ngành vẫn bị "concentration risk".', en: 'Listen and explain why owning multiple stocks in one sector still carries concentration risk.' },
      ],
      voicePromptEn: 'Pairing uncorrelated assets with a disciplined hedging strategy reduces concentration risk and cushions extreme tail risk.',
      voicePromptVi: 'Kết hợp tài sản không tương quan với chiến lược phòng hộ kỷ luật giúp giảm rủi ro tập trung và đỡ đòn trước rủi ro đuôi cực đoan.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe phân tích thiên kiến tâm lý khiến nhà đầu tư bán đáy mua đỉnh!', en: 'Day 4: Listening to how behavioral biases sabotage long-term returns!' },
    },
    {
      dayNumber: 4,
      slug: 'behavioral-biases-market-psychology',
      title: { vi: 'Tâm lý học hành vi & Các thiên kiến đầu tư', en: 'Behavioral Biases & Investor Psychology' },
      subtitle: { vi: 'loss aversion, herd mentality, recency bias, stay the course', en: 'Spot emotional traps and pass the listening check' },
      goal: {
        vi: 'Nhận diện và diễn đạt các thiên kiến hành vi phổ biến như ác cảm thua lỗ, tâm lý bầy đàn và thiên kiến gần nhất qua bài nghe.',
        en: 'Identify and discuss behavioral traps like loss aversion, herding, and recency bias in spoken commentary.',
      },
      intro: {
        vi: 'Kẻ thù lớn nhất của nhà đầu tư thường nằm ở tâm lý chính mình. Hôm nay bạn luyện nghe phân tích tâm lý thị trường và trả lời 3 câu hỏi Listening Quiz.',
        en: 'An investor’s toughest opponent is often their own psychology. Today you listen to a behavioral finance breakdown and tackle a 3-question quiz.',
      },
      vocab: [
        { en: 'loss aversion', ipa: '/lɔːs əˈvɜːr.ʒən/', vi: 'tâm lý ác cảm thua lỗ (đau vì mất tiền gấp đôi vui vì kiếm tiền)', example: 'Behavioral studies show loss aversion feels roughly twice as intense as the joy of an equal gain.', exampleVi: 'Các nghiên cứu hành vi cho thấy nỗi đau thua lỗ mạnh gấp khoảng hai lần niềm vui khi lãi cùng một số tiền.' },
        { en: 'herd mentality', ipa: '/hɜːrd menˈtæl.ə.t̬i/', vi: 'tâm lý bầy đàn (mua bán theo đám đông)', example: 'Herd mentality fuels speculative bubbles when everyone fears missing out on easy profits.', exampleVi: 'Tâm lý bầy đàn thổi bùng bong bóng đầu cơ khi ai cũng sợ bỏ lỡ lợi nhuận dễ dàng.' },
        { en: 'recency bias', ipa: '/ˈriː.sən.si ˈbaɪ.əs/', vi: 'thiên kiến gần nhất (tin rằng xu hướng vừa qua sẽ kéo dài mãi)', example: 'Recency bias tempts investors to assume last year’s top sector will lead indefinitely.', exampleVi: 'Thiên kiến gần nhất dễ khiến nhà đầu tư lầm tưởng nhóm ngành dẫn đầu năm ngoái sẽ thắng mãi.' },
        { en: 'stay the course', ipa: '/steɪ ðə kɔːrs/', vi: 'kiên định giữ vững lộ trình đã đề ra', example: 'Automated monthly contributions make it far easier to stay the course during headlines of gloom.', exampleVi: 'Việc góp vốn tự động hàng tháng giúp bạn dễ kiên định giữ vững lộ trình hơn giữa những tin tức u ám.' },
      ],
      patterns: [
        {
          en: 'Rather than succumbing to [herd mentality] or [recency bias], pre-committed rules help investors [stay the course].',
          vi: 'Thay vì khuất phục trước [tâm lý bầy đàn] hay [thiên kiến gần nhất], các nguyên tắc đặt trước giúp nhà đầu tư [kiên định lộ trình].',
        },
      ],
      pronunciation: [
        {
          sound: 'aversion /əˈvɜːr.ʒən/ · recency /ˈriː.sən.si/',
          ipa: '/əˈvɜːr.ʒən · ˈriː.sən.si/',
          tip: { vi: 'Đọc âm /ʒ/ mềm mại trong "aversion" và nhấn âm đầu REE trong "recency".', en: 'Produce a smooth /ʒ/ in "aversion" and stress REE in "recency".' },
          example: 'loss aversion · recency bias · herd mentality',
        },
      ],
      audioLines: [
        'Even well-researched portfolios fail when investors let loss aversion dictate sudden exits at market bottoms.',
        'Similarly, herd mentality lures capital into crowded trades right before momentum stalls.',
        'Meanwhile, recency bias tricks us into projecting the past twelve months indefinitely into the future.',
        'Writing down clear rules in calm periods is the best anchor to stay the course when panic hits.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn audio về tâm lý hành vi và trả lời 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the behavioral finance track and complete all 3 quiz items.' },
      ],
      voicePromptEn: 'Recognizing loss aversion, herd mentality, and recency bias gives you the clarity to stay the course.',
      voicePromptVi: 'Nhận diện ác cảm thua lỗ, tâm lý bầy đàn và thiên kiến gần nhất giúp bạn đủ tỉnh táo để kiên định lộ trình.',
      nextDayTeaser: { vi: 'Ngày 5: Viết & trình bày luận điểm đầu tư (Investment Thesis) sắc bén!', en: 'Day 5: Framing a disciplined investment thesis & exit criteria!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe bài phân tích về thiên kiến tâm lý đầu tư và chọn đáp án đúng.', en: 'Listen to the behavioral finance commentary and select the correct answer.' },
        items: [
          {
            id: 'w308d4-q1',
            audioText: 'Even well-researched portfolios fail when investors let loss aversion dictate sudden exits at market bottoms.',
            question: { vi: 'Tâm lý "loss aversion" thường dẫn tới sai lầm nào trong thị trường giảm?', en: 'What mistake does loss aversion often trigger during market downturns?' },
            options: [
              'Buying too many government bonds too early',
              'Exiting investments suddenly near market bottoms',
              'Ignoring quarterly dividend payouts',
              'Over-diversifying across too many countries',
            ],
            correctIndex: 1,
            explanation: { vi: 'Nỗi sợ lỗ tiếp khiến nhà đầu tư bán tháo đúng vùng đáy ("sudden exits at market bottoms").', en: 'Fear of further pain causes investors to exit abruptly near market bottoms.' },
          },
          {
            id: 'w308d4-q2',
            audioText: 'Meanwhile, recency bias tricks us into projecting the past twelve months indefinitely into the future.',
            question: { vi: 'Thiên kiến gần nhất (recency bias) đánh lừa nhà đầu tư như thế nào?', en: 'How does recency bias mislead investors?' },
            options: [
              'By making them forget fees and taxes completely',
              'By assuming the past year’s trend will continue forever',
              'By forcing them to hold 100% cash',
              'By encouraging deep historical research back fifty years',
            ],
            correctIndex: 1,
            explanation: { vi: '"Recency bias" làm ta phóng chiếu kết quả 12 tháng gần nhất vào tương lai vô thời hạn.', en: 'It tricks investors into assuming the last twelve months will persist indefinitely.' },
          },
          {
            id: 'w308d4-q3',
            audioText: 'Writing down clear rules in calm periods is the best anchor to stay the course when panic hits.',
            question: { vi: 'Cách hiệu quả nhất để kiên định lộ trình (stay the course) khi thị trường hoảng loạn là gì?', en: 'What helps investors stay the course during market panic?' },
            options: [
              'Checking portfolio prices every ten minutes',
              'Following social media sentiment hourly',
              'Documenting clear rules during calm periods',
              'Selling half the portfolio whenever volatility rises',
            ],
            correctIndex: 2,
            explanation: { vi: 'Ghi sẵn nguyên tắc rõ ràng khi tâm lý còn bình tĩnh là điểm tựa tốt nhất lúc hoảng loạn.', en: 'Writing down clear rules when calm serves as the strongest anchor during panics.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'thesis-driven-investment-memo',
      title: { vi: 'Trình bày Luận điểm Đầu tư & Biên an toàn', en: 'Articulating an Investment Thesis & Exit Criteria' },
      subtitle: { vi: 'conviction level, margin of safety, intrinsic value, thesis drift', en: 'Present why you own an asset—and what would prove you wrong' },
      goal: {
        vi: 'Trình bày trọn vẹn một luận điểm đầu tư gồm giá trị nội tại, biên an toàn và tiêu chí cắt lỗ khi luận điểm sai (thesis drift).',
        en: 'Present a complete investment thesis covering intrinsic value, margin of safety, and disconfirming triggers.',
      },
      intro: {
        vi: 'Nhà đầu tư chuyên nghiệp luôn trả lời được hai câu hỏi: "Vì sao tài sản này đáng mua?" và "Điều gì xảy ra thì tôi nhận sai và rút lui?". Hôm nay bạn luyện khung trình bày này.',
        en: 'Professional allocators always answer two questions: why this asset is mispriced, and what evidence would invalidate the thesis. Today you master that framework.',
      },
      vocab: [
        { en: 'margin of safety', ipa: '/ˈmɑːr.dʒɪn əv ˈseɪf.ti/', vi: 'biên an toàn (khoảng chênh lệch giữa giá mua và giá trị nội tại)', example: 'Buying thirty percent below estimated worth provides a comfortable margin of safety.', exampleVi: 'Mua thấp hơn 30% so với giá trị ước tính mang lại một biên an toàn thoải mái.' },
        { en: 'intrinsic value', ipa: '/ɪnˈtrɪn.zɪk ˈvæl.juː/', vi: 'giá trị nội tại (giá trị thực dựa trên dòng tiền tương lai)', example: 'Short-term sentiment swings rarely alter a business’s underlying intrinsic value.', exampleVi: 'Biến động tâm lý ngắn hạn hiếm khi làm thay đổi giá trị nội tại cốt lõi của một doanh nghiệp.' },
        { en: 'conviction level', ipa: '/kənˈvɪk.ʃən ˈlev.əl/', vi: 'mức độ tin cậy / xác tín vào luận điểm đầu tư', example: 'Position sizing should reflect both upside potential and your conviction level.', exampleVi: 'Quy mô vị thế nên phản ánh cả tiềm năng tăng giá lẫn mức độ xác tín của bạn.' },
        { en: 'thesis drift', ipa: '/ˈθiː.sɪs drɪft/', vi: 'sự chệch hướng luận điểm (tìm lý do mới để giữ khoản đầu tư đã sai)', example: 'Calling a failed short-term trade a "long-term holding" is classic thesis drift.', exampleVi: 'Gọi một giao dịch ngắn hạn thua lỗ là "nắm giữ dài hạn" chính là ví dụ kinh điển của sự chệch hướng luận điểm.' },
      ],
      patterns: [
        {
          en: 'Trading well below [intrinsic value] gives us a wide [margin of safety] and justifies a high [conviction level].',
          vi: 'Giao dịch thấp hơn nhiều so với [giá trị nội tại] mang lại [biên an toàn] rộng và củng cố [mức độ xác tín] cao.',
        },
        {
          en: 'To guard against [thesis drift], we define explicit metrics that trigger an exit if fundamentals erode.',
          vi: 'Để phòng ngừa [sự chệch hướng luận điểm], chúng tôi đặt ra các chỉ số cụ thể kích hoạt lệnh thoát nếu nền tảng suy yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'intrinsic /ɪnˈtrɪn.zɪk/ · thesis /ˈθiː.sɪs/',
          ipa: '/ɪnˈtrɪn.zɪk · ˈθiː.sɪs/',
          tip: { vi: 'Nhấn âm TRIN trong "intrinsic" (đọc /zɪk/ cuối) và bật rõ âm /θ/ trong "thesis".', en: 'Stress TRIN in "intrinsic" and articulate the voiceless /θ/ in "thesis".' },
          example: 'intrinsic value · margin of safety · thesis drift',
        },
      ],
      audioLines: [
        'Every high-conviction position starts with an objective estimate of intrinsic value.',
        'Demanding a wide margin of safety protects capital when growth forecasts inevitably miss.',
        'Before committing funds, write down the exact milestones that keep your conviction level intact.',
        'If core cash flows deteriorate, exit promptly rather than rationalizing mistakes through thesis drift.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và tập trình bày 1 phút về nguyên tắc định giá và điểm thoát lệnh.', en: 'Listen and deliver a 1-minute talk on valuation discipline and avoiding thesis drift.' },
      ],
      voicePromptEn: 'Buying at a discount to intrinsic value secures a margin of safety, while clear exit rules prevent thesis drift.',
      voicePromptVi: 'Mua chiết khấu so với giá trị nội tại giúp có biên an toàn, còn quy tắc thoát rõ ràng ngăn chặn chệch hướng luận điểm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill bảo vệ quyết định phân bổ vốn trong 8 giây!', en: 'Day 6: 8-second Speed Drill defending portfolio decisions!' },
    },
    {
      dayNumber: 6,
      slug: 'week308-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bảo vệ Quyết định Quản trị Rủi ro', en: 'Speed Drill: Defending Portfolio Allocation' },
      subtitle: { vi: 'liquidity crunch, fiduciary duty, capital preservation, opportunity cost', en: 'Answer tough committee questions in 8 seconds' },
      goal: {
        vi: 'Phản xạ sắc sảo trong 8 giây trước các câu hỏi chất vấn về thanh khoản, trách nhiệm ủy thác và chi phí cơ hội.',
        en: 'Respond sharply in 8 seconds to committee questions on liquidity, fiduciary duty, and opportunity cost.',
      },
      intro: {
        vi: 'Trong buổi bảo vệ danh mục trước hội đồng đầu tư, câu hỏi chất vấn thường đến rất nhanh. Hãy nạp 4 cụm từ chuẩn xác và hoàn thành 3 vòng Speed Drill.',
        en: 'Investment committees ask pointed questions fast. Lock in 4 essential allocation terms and run through the 3-prompt Speed Drill.',
      },
      vocab: [
        { en: 'liquidity crunch', ipa: '/lɪˈkwɪd.ə.t̬i krʌntʃ/', vi: 'cơn khát / khủng hoảng thanh khoản (khó bán tài sản thành tiền mặt)', example: 'Holding illiquid private stakes can trap investors during a sudden liquidity crunch.', exampleVi: 'Nắm giữ cổ phần tư nhân kém thanh khoản có thể khiến nhà đầu tư mắc kẹt trong cơn khát thanh khoản đột ngột.' },
        { en: 'fiduciary duty', ipa: '/fɪˈduː.ʃer.i ˈduː.t̬i/', vi: 'nghĩa vụ ủy thác (luôn đặt lợi ích khách hàng lên trên hết)', example: 'Advisors have a strict fiduciary duty to disclose fee conflicts and downside risks.', exampleVi: 'Cố vấn có nghĩa vụ ủy thác nghiêm ngặt phải công khai xung đột phí và các rủi ro sụt giảm.' },
        { en: 'capital preservation', ipa: '/ˈkæp.ɪ.təl ˌprez.ɚˈveɪ.ʃən/', vi: 'bảo toàn vốn gốc', example: 'Near retirement, the primary objective shifts from aggressive growth to capital preservation.', exampleVi: 'Khi gần nghỉ hưu, mục tiêu chính chuyển từ tăng trưởng mạnh sang bảo toàn vốn.' },
        { en: 'opportunity cost', ipa: '/ˌɑː.pɚˈtuː.nə.t̬i kɔːst/', vi: 'chi phí cơ hội (giá trị bị bỏ lỡ khi chọn phương án này thay vì phương án khác)', example: 'Keeping excessive cash idle for years carries a steep long-term opportunity cost.', exampleVi: 'Giữ quá nhiều tiền mặt nhàn rỗi nhiều năm mang lại chi phí cơ hội dài hạn rất lớn.' },
      ],
      patterns: [
        {
          en: 'Balancing [capital preservation] against [opportunity cost] is central to fulfilling our [fiduciary duty].',
          vi: 'Cân bằng giữa [bảo toàn vốn] và [chi phí cơ hội] là trọng tâm để thực hiện trọn vẹn [nghĩa vụ ủy thác].',
        },
      ],
      pronunciation: [
        {
          sound: 'fiduciary /fɪˈduː.ʃer.i/ · liquidity /lɪˈkwɪd.ə.t̬i/',
          ipa: '/fɪˈduː.ʃer.i · lɪˈkwɪd.ə.t̬i/',
          tip: { vi: 'Nhấn âm DOO trong "fiduciary" (fih-DOO-sher-ee) và KWID trong "liquidity".', en: 'Stress DOO in "fiduciary" and KWID in "liquidity".' },
          example: 'fiduciary duty · liquidity crunch · opportunity cost',
        },
      ],
      audioLines: [
        'Every portfolio balances two competing forces: capital preservation today versus opportunity cost tomorrow.',
        'Under fiduciary duty, advisors must size risks to match a client’s true cash needs.',
        'Maintaining a cash buffer prevents forced selling if a market-wide liquidity crunch hits.',
        'At the same time, holding too much cash silently erodes wealth behind inflation.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây, giữ giọng dứt khoát và rõ ràng.', en: 'Complete all 3 Speed Drill prompts in 8 seconds each with crisp delivery.' },
      ],
      voicePromptEn: 'Under our fiduciary duty, we weigh capital preservation and liquidity crunch risks against long-term opportunity cost.',
      voicePromptVi: 'Theo nghĩa vụ ủy thác, chúng tôi cân đo rủi ro bảo toàn vốn và khát thanh khoản với chi phí cơ hội dài hạn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp rà soát danh mục thường niên cùng Cố vấn tài sản!', en: 'Day 7: Role-play an annual portfolio review with your wealth advisor!' },
      speedDrill: [
        {
          id: 'w308-sd1',
          promptEn: 'A nervous client wants to move 100% into cash for the next five years. Address the hidden risk concisely.',
          promptVi: 'Một khách hàng lo lắng muốn chuyển 100% sang tiền mặt trong 5 năm tới. Hãy chỉ ra rủi ro ẩn giấu thật ngắn gọn.',
          sampleAnswerEn: 'While cash supports short-term capital preservation, staying 100% uninvested carries a massive opportunity cost against inflation.',
          sampleAnswerVi: 'Dù tiền mặt giúp bảo toàn vốn ngắn hạn, giữ 100% tiền mặt gây ra chi phí cơ hội rất lớn trước lạm phát.',
          targetSeconds: 8,
        },
        {
          id: 'w308-sd2',
          promptEn: 'Why should we avoid holding a failing stock simply because we hope to break even?',
          promptVi: 'Vì sao không nên cố giữ một cổ phiếu đang sa sút chỉ để chờ hòa vốn?',
          sampleAnswerEn: 'Changing your original exit rules just to avoid taking a loss is classic thesis drift.',
          sampleAnswerVi: 'Thay đổi quy tắc thoát ban đầu chỉ để tránh cắt lỗ chính là sự chệch hướng luận điểm.',
          targetSeconds: 8,
        },
        {
          id: 'w308-sd3',
          promptEn: 'Why is diversification across 12 tech stocks still risky?',
          promptVi: 'Tại sao chia vốn vào 12 cổ phiếu công nghệ khác nhau vẫn tiềm ẩn rủi ro lớn?',
          sampleAnswerEn: 'Because they move together in downturns, leaving you exposed to concentration risk instead of uncorrelated assets.',
          sampleAnswerVi: 'Vì chúng biến động cùng chiều khi thị trường giảm, khiến bạn gặp rủi ro tập trung thay vì có tài sản không tương quan.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week308-roleplay',
      title: { vi: 'Nhập vai: Rà soát Danh mục Tài sản Thường niên', en: 'Role-Play: Annual Wealth & Risk Review' },
      subtitle: { vi: 'tactical tilt, tax-loss harvesting, income-generating, glide path', en: 'Conduct a 6-turn portfolio strategy meeting' },
      goal: {
        vi: 'Thực hành trao đổi 6 lượt cùng cố vấn tài sản về tái cân bằng, tối ưu thuế và lộ trình giảm dần rủi ro (glide path).',
        en: 'Lead a 6-turn annual portfolio review covering tactical tilts, tax optimization, and glide paths.',
      },
      intro: {
        vi: 'Cuộc họp rà soát danh mục cuối năm với David Chen — Cố vấn Quản lý Tài sản. Bạn sẽ thảo luận việc chốt bớt tỷ trọng cổ phiếu tăng nóng và điều chỉnh lộ trình đầu tư cho 5 năm tới.',
        en: 'It is your year-end portfolio review with Wealth Advisor David Chen. Discuss rebalancing, tax efficiency, and adjusting your risk glide path.',
      },
      vocab: [
        { en: 'tactical tilt', ipa: '/ˈtæk.tɪ.kəl tɪlt/', vi: 'điều chỉnh tỷ trọng chiến thuật ngắn hạn quanh khung chiến lược', example: 'We took a small tactical tilt toward healthcare without altering our core strategic weights.', exampleVi: 'Chúng tôi điều chỉnh chiến thuật nhẹ sang nhóm y tế mà không làm thay đổi khung tỷ trọng cốt lõi.' },
        { en: 'tax-loss harvesting', ipa: '/ˈtæks.lɔːs ˈhɑːr.vɪs.tɪŋ/', vi: 'bán tài sản lỗ để bù trừ thuế lãi vốn hợp pháp', example: 'Year-end tax-loss harvesting trimmed our client’s tax bill while maintaining market exposure.', exampleVi: 'Việc bán lỗ bù thuế cuối năm giúp giảm hóa đơn thuế cho khách hàng mà vẫn giữ nguyên mức tiếp xúc thị trường.' },
        { en: 'income-generating', ipa: '/ˈɪn.kʌm ˈdʒen.ə.reɪ.t̬ɪŋ/', vi: 'tạo dòng tiền thu nhập định kỳ (cổ tức, trái tức)', example: 'Shifting partly into income-generating assets cushions cash flow during flat markets.', exampleVi: 'Chuyển một phần sang tài sản tạo dòng tiền giúp nâng đỡ dòng tiền trong giai đoạn thị trường đi ngang.' },
        { en: 'glide path', ipa: '/ɡlaɪd pæθ/', vi: 'lộ trình giảm dần tỷ trọng rủi ro theo độ tuổi / mục tiêu', example: 'Our retirement glide path gradually lowers equity exposure five years before withdrawal.', exampleVi: 'Lộ trình giảm rủi ro hưu trí của chúng tôi hạ dần tỷ trọng cổ phiếu năm năm trước khi rút vốn.' },
      ],
      patterns: [
        {
          en: 'Along with [tax-loss harvesting], shifting toward [income-generating] holdings keeps our [glide path] aligned with our [time horizon].',
          vi: 'Cùng với [bán lỗ bù thuế], việc chuyển sang tài sản [tạo dòng tiền] giúp [lộ trình giảm rủi ro] khớp với [tầm nhìn đầu tư].',
        },
      ],
      pronunciation: [
        {
          sound: 'tactical /ˈtæk.tɪ.kəl/ · harvesting /ˈhɑːr.vɪs.tɪŋ/',
          ipa: '/ˈtæk.tɪ.kəl · ˈhɑːr.vɪs.tɪŋ/',
          tip: { vi: 'Nhấn âm TAK trong "tactical" và HAR trong "harvesting".', en: 'Stress TAK in "tactical" and HAR in "harvesting".' },
          example: 'tactical tilt · tax-loss harvesting · glide path',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Your tech equities surged thirty percent this year, pushing your allocation well above target.' },
        { speaker: 'B', speakerLabel: 'Investor', text: 'That means concentration risk is creeping up—let us trigger systematic rebalancing this week.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Smart call. We can pair that trim with tax-loss harvesting on two underperforming positions.' },
        { speaker: 'B', speakerLabel: 'Investor', text: 'Great, and where should we redeploy those proceeds given my eight-year time horizon?' },
        { speaker: 'A', speakerLabel: 'David', text: 'We could add uncorrelated assets or income-generating bonds along a smoother glide path.' },
        { speaker: 'B', speakerLabel: 'Investor', text: 'I prefer steady compounding returns and lower maximum drawdown, so let us keep that balanced mix.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại mẫu và hoàn thành 6 lượt nhập vai rà soát danh mục cùng David.', en: 'Listen to the dialogue and complete the 6-turn review with David.' },
      ],
      voicePromptEn: 'Rebalancing away from concentration risk and using tax-loss harvesting keeps our glide path steady for compounding returns.',
      voicePromptVi: 'Tái cân bằng giảm rủi ro tập trung và tận dụng bán lỗ bù thuế giúp lộ trình giảm rủi ro ổn định để hưởng lãi kép.',
      nextDayTeaser: { vi: 'Tuần 309: Khởi nghiệp, Gọi vốn & Trình bày Pitch Deck thuyết phục!', en: 'Week 309: Startups, Fundraising & Pitch Deck Fluency!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp rà soát danh mục đầu tư thường niên cùng Cố vấn tài sản David Chen.', en: 'Annual portfolio review meeting with Wealth Advisor David Chen.' },
        partnerName: 'David Chen (Wealth Advisor)',
        learnerRole: 'Nhà đầu tư (Portfolio Owner)',
        lines: [
          { speaker: 'partner', en: 'Looking at your year-end statement, your equity weight drifted ten points above target after the rally.', vi: 'Nhìn báo cáo cuối năm, tỷ trọng cổ phiếu của bạn đã vượt mục tiêu 10% sau nhịp tăng vừa rồi.' },
          { speaker: 'learner', en: 'Let us run systematic rebalancing right away so concentration risk does not undermine our risk-adjusted return.', vi: 'Hãy tái cân bằng có hệ thống ngay để rủi ro tập trung không làm suy giảm lợi nhuận điều chỉnh rủi ro.', hint: { vi: 'Dùng "systematic rebalancing", "concentration risk", "risk-adjusted return".', en: 'Use "systematic rebalancing", "concentration risk", and "risk-adjusted return".' } },
          { speaker: 'partner', en: 'Agreed. Should we also use tax-loss harvesting on that lagging industrial ETF before December closes?', vi: 'Đồng ý. Mình có nên bán lỗ bù thuế với quỹ ETF công nghiệp đang tụt lại trước khi hết tháng 12 không?' },
          { speaker: 'learner', en: 'Yes—no sense holding a loser out of thesis drift when we can harvest the tax credit cleanly.', vi: 'Có chứ—không việc gì giữ mã yếu vì chệch hướng luận điểm khi ta có thể tận dụng ưu đãi thuế gọn gàng.', hint: { vi: 'Nhắc "thesis drift" để thể hiện kỷ luật đầu tư.', en: 'Reference "thesis drift" to show exit discipline.' } },
          { speaker: 'partner', en: 'How do you feel about shifting part of those proceeds toward income-generating bonds along your glide path?', vi: 'Bạn thấy sao về việc chuyển một phần tiền đó sang trái phiếu tạo dòng tiền theo lộ trình giảm rủi ro?' },
          { speaker: 'learner', en: 'That fits my time horizon well—capping maximum drawdown helps me stay the course and protect compounding returns.', vi: 'Rất hợp tầm nhìn của tôi—giới hạn mức sụt giảm tối đa giúp tôi kiên định lộ trình và bảo vệ lãi kép.', hint: { vi: 'Kết hợp "time horizon", "maximum drawdown", "stay the course", "compounding returns".', en: 'Use "time horizon", "maximum drawdown", "stay the course", and "compounding returns".' } },
        ],
      },
    },
  ],
});

const WEEK_309 = buildWeekLessons({
  weekNumber: 309,
  level: 'Level B2→C1',
  weekTitleVi: 'Khởi nghiệp, Gọi vốn & Trình bày Pitch Deck',
  weekTitleEn: 'Startups, Fundraising & Pitch Deck Fluency',
  days: [
    {
      dayNumber: 1,
      slug: 'problem-solution-product-market-fit',
      title: { vi: 'Mở đầu Pitch Deck: Nỗi đau thị trường & Product-Market Fit', en: 'Pitch Openings: Pain Points & Product-Market Fit' },
      subtitle: { vi: 'underserved market, product-market fit, value proposition, pain point', en: 'Hook investors in the first 30 seconds of a pitch' },
      goal: {
        vi: 'Trình bày rõ ràng vấn đề thị trường đang bị bỏ ngỏ (underserved), tuyên bố giá trị và bằng chứng Product-Market Fit.',
        en: 'Frame an acute customer pain point, articulate your value proposition, and prove early product-market fit.',
      },
      intro: {
        vi: 'Quỹ đầu tư chỉ mất 30 giây đầu để quyết định có muốn nghe tiếp phần pitch của bạn hay không. Hôm nay bạn học cách mở bài sắc bén, đi thẳng vào nỗi đau thật của khách hàng.',
        en: 'Venture investors decide within thirty seconds whether a pitch deserves deep attention. Today you master crisp, high-conviction startup framing.',
      },
      vocab: [
        { en: 'pain point', ipa: '/ˈpeɪn pɔɪnt/', vi: 'nỗi đau / điểm nghẽn cấp bách của khách hàng', example: 'We built our automation tool around a costly compliance pain point for mid-sized clinics.', exampleVi: 'Chúng tôi xây dựng công cụ tự động hóa xoay quanh nỗi đau tuân thủ tốn kém của các phòng khám cỡ vừa.' },
        { en: 'underserved market', ipa: '/ˌʌn.dɚˈsɜːrvd ˈmɑːr.kɪt/', vi: 'thị trường chưa được phục vụ đầy đủ (còn nhiều dư địa)', example: 'Regional freight brokers remain an underserved market reliant on clunky spreadsheets.', exampleVi: 'Các đơn vị môi giới vận tải khu vực vẫn là thị trường bị bỏ ngỏ, còn phụ thuộc vào bảng tính thủ công.' },
        { en: 'value proposition', ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/', vi: 'tuyên bố giá trị cốt lõi mang lại cho khách hàng', example: 'Our core value proposition cuts invoice reconciliation time from four days to ten minutes.', exampleVi: 'Giá trị cốt lõi của chúng tôi giúp rút ngắn thời gian đối soát hóa đơn từ bốn ngày xuống còn mười phút.' },
        { en: 'product-market fit', ipa: '/ˈprɑː.dʌkt ˈmɑːr.kɪt fɪt/', vi: 'độ khớp sản phẩm – thị trường (khách hàng thực sự cần và quay lại)', example: 'Organic referrals surging past forty percent signaled genuine product-market fit.', exampleVi: 'Tỷ lệ giới thiệu tự nhiên vượt 40% là tín hiệu cho thấy sản phẩm đã khớp thị trường thực sự.' },
      ],
      patterns: [
        {
          en: 'By solving an urgent [pain point] in an [underserved market], our [value proposition] unlocked rapid [product-market fit].',
          vi: 'Bằng cách giải quyết một [nỗi đau] cấp bách tại [thị trường chưa được phục vụ tốt], [giá trị cốt lõi] của chúng tôi đã mở khóa [độ khớp sản phẩm–thị trường] nhanh chóng.',
          note: { vi: 'Mẫu câu 1 hơi chuẩn mực cho Slide 1–3 khi mở màn trước nhà đầu tư.', en: 'A high-impact opening bridge covering Slides 1–3 in a single breath.' },
        },
      ],
      pronunciation: [
        {
          sound: 'proposition /ˌprɑː.pəˈzɪʃ.ən/ · underserved /ˌʌn.dɚˈsɜːrvd/',
          ipa: '/ˌprɑː.pəˈzɪʃ.ən · ˌʌn.dɚˈsɜːrvd/',
          tip: { vi: 'Nhấn âm ZISH trong "proposition" và SERVED trong "underserved".', en: 'Stress ZISH in "proposition" and SERVED in "underserved".' },
          example: 'value proposition · underserved market · product-market fit',
        },
      ],
      audioLines: [
        'Small logistics fleets lose billions annually to manual customs paperwork—a glaring operational pain point.',
        'Enterprise software ignores these smaller operators, leaving a massive underserved market behind.',
        'Our value proposition is simple: instant AI document verification right inside their existing dispatch workflow.',
        'Within six months, ninety-two percent weekly retention proved we had hit early product-market fit.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở màn và tập nói lại cho sản phẩm hoặc ý tưởng của riêng bạn.', en: 'Shadow the 4 opening lines and adapt them to a product or startup idea you know.' },
      ],
      voicePromptEn: 'Solving an acute pain point in an underserved market gave our value proposition undeniable product-market fit.',
      voicePromptVi: 'Giải quyết nỗi đau cấp bách ở một thị trường bị bỏ ngỏ đã giúp tuyên bố giá trị của chúng tôi đạt độ khớp sản phẩm–thị trường rõ rệt.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân tích chỉ số tăng trưởng (Traction) & Kinh tế đơn vị (Unit Economics)!', en: 'Day 2: Listening to unit economics, CAC, LTV & churn metrics!' },
    },
    {
      dayNumber: 2,
      slug: 'traction-unit-economics-storytelling',
      title: { vi: 'Chỉ số Tăng trưởng (Traction) & Kinh tế Đơn vị', en: 'Quantifying Traction & Unit Economics' },
      subtitle: { vi: 'unit economics, customer acquisition cost, lifetime value, churn rate', en: 'Prove your business model scales profitably' },
      goal: {
        vi: 'Giải thích mạch lạc các chỉ số tăng trưởng và kinh tế đơn vị như CAC, LTV và tỷ lệ rời bỏ (churn rate) trong phần nghe hiểu.',
        en: 'Explain unit economics, CAC payback, lifetime value, and churn retention clearly in investor briefings.',
      },
      intro: {
        vi: 'Tăng trưởng doanh thu bằng cách đốt tiền quảng cáo không còn thuyết phục được nhà đầu tư. Hôm nay bạn luyện nghe phần trình bày Unit Economics và trả lời Listening Quiz.',
        en: 'Top-line growth bought with unsustainable ad spend no longer impresses VCs. Today you master the spoken language of unit economics and retention.',
      },
      vocab: [
        { en: 'unit economics', ipa: '/ˈjuː.nɪt ˌek.əˈnɑː.mɪks/', vi: 'kinh tế đơn vị (lãi/lỗ tính trên từng khách hàng hoặc đơn hàng)', example: 'Strong unit economics demonstrate that every new subscriber adds net contribution margin.', exampleVi: 'Kinh tế đơn vị vững chắc chứng minh rằng mỗi thuê bao mới đều mang lại biên đóng góp ròng dương.' },
        { en: 'customer acquisition cost', ipa: '/ˈkʌs.tə.mɚ ˌæk.wəˈzɪʃ.ən kɔːst/', vi: 'chi phí thu hút một khách hàng mới (CAC)', example: 'Organic partnerships trimmed our customer acquisition cost by thirty-five percent.', exampleVi: 'Các kênh đối tác tự nhiên đã giúp giảm 35% chi phí thu hút khách hàng.' },
        { en: 'lifetime value', ipa: '/ˈlaɪf.taɪm ˈvæl.juː/', vi: 'giá trị vòng đời khách hàng (LTV)', example: 'Our customer lifetime value is more than four times what we spend to acquire them.', exampleVi: 'Giá trị vòng đời khách hàng của chúng tôi cao gấp hơn bốn lần chi phí bỏ ra để thu hút họ.' },
        { en: 'churn rate', ipa: '/tʃɜːrn reɪt/', vi: 'tỷ lệ khách hàng ngừng sử dụng / hủy dịch vụ', example: 'Improving onboarding cut monthly churn rate from six percent down to two.', exampleVi: 'Cải thiện quy trình hướng dẫn ban đầu đã kéo tỷ lệ rời bỏ hàng tháng từ 6% xuống còn 2%.' },
      ],
      patterns: [
        {
          en: 'Because we lowered our [churn rate], our [lifetime value] now sits at four times [customer acquisition cost], proving healthy [unit economics].',
          vi: 'Nhờ giảm được [tỷ lệ rời bỏ], [giá trị vòng đời] hiện gấp 4 lần [chi phí thu hút khách hàng], chứng tỏ [kinh tế đơn vị] lành mạnh.',
        },
      ],
      pronunciation: [
        {
          sound: 'acquisition /ˌæk.wəˈzɪʃ.ən/ · churn /tʃɜːrn/',
          ipa: '/ˌæk.wəˈzɪʃ.ən · tʃɜːrn/',
          tip: { vi: 'Nhấn âm ZISH trong "acquisition" (ak-wuh-ZISH-uhn) và uốn lưỡi âm /ɜːr/ trong "churn".', en: 'Stress ZISH in "acquisition" and hold the r-colored vowel in "churn".' },
          example: 'customer acquisition cost · lifetime value · churn rate',
        },
      ],
      audioLines: [
        'Investors do not just want to see revenue growing; they scrutinize the unit economics underneath.',
        'Last quarter, automated product trials cut our customer acquisition cost down to four hundred dollars.',
        'At the same time, enterprise upgrades pushed average lifetime value past two thousand dollars.',
        'Crucially, annual logo churn rate sits below three percent, giving us a six-month payback window.',
      ],
      missionSteps: [
        { vi: 'Nghe phần trình bày số liệu tăng trưởng và hoàn thành 3 câu Listening Quiz.', en: 'Listen to the traction metrics briefing and complete all 3 quiz questions.' },
      ],
      voicePromptEn: 'Cutting our churn rate lifted lifetime value to five times customer acquisition cost, validating strong unit economics.',
      voicePromptVi: 'Việc giảm tỷ lệ rời bỏ đã nâng giá trị vòng đời lên gấp năm lần chi phí thu hút khách, khẳng định kinh tế đơn vị vững vàng.',
      nextDayTeaser: { vi: 'Ngày 3: Định cỡ thị trường (TAM/SAM/SOM) & Lợi thế cạnh tranh bền vững (Moat)!', en: 'Day 3: Sizing TAM/SAM/SOM & defending your competitive moat!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ các số liệu kinh tế đơn vị của startup trong đoạn audio và chọn đáp án đúng.', en: 'Listen to the startup’s unit economics breakdown and choose the right answer.' },
        items: [
          {
            id: 'w309d2-q1',
            audioText: 'Last quarter, automated product trials cut our customer acquisition cost down to four hundred dollars.',
            question: { vi: 'Điều gì đã giúp startup giảm chi phí thu hút khách hàng (CAC) xuống 400 USD?', en: 'What helped lower customer acquisition cost to $400?' },
            options: [
              'Raising subscription prices by forty percent',
              'Automated product trials',
              'Cutting the entire customer support team',
              'Offering lifetime free accounts to everyone',
            ],
            correctIndex: 1,
            explanation: { vi: 'Dùng thử sản phẩm tự động ("automated product trials") đã kéo CAC xuống còn 400 USD.', en: 'Automated product trials reduced CAC to $400.' },
          },
          {
            id: 'w309d2-q2',
            audioText: 'At the same time, enterprise upgrades pushed average lifetime value past two thousand dollars.',
            question: { vi: 'Nhờ đâu giá trị vòng đời khách hàng (LTV) vượt mốc 2.000 USD?', en: 'What pushed average lifetime value past $2,000?' },
            options: [
              'Enterprise upgrades',
              'One-time hardware sales',
              'Government subsidies',
              'Paid social media ads',
            ],
            correctIndex: 0,
            explanation: { vi: 'Khách hàng nâng cấp lên gói doanh nghiệp ("enterprise upgrades") đã đẩy LTV vượt 2.000 USD.', en: 'Enterprise upgrades pushed average LTV above $2,000.' },
          },
          {
            id: 'w309d2-q3',
            audioText: 'Crucially, annual logo churn rate sits below three percent, giving us a six-month payback window.',
            question: { vi: 'Thời gian hoàn vốn thu hút khách hàng (payback window) của startup là bao lâu?', en: 'How long is the startup’s CAC payback window?' },
            options: [
              'Three months',
              'Twelve months',
              'Six months',
              'Twenty-four months',
            ],
            correctIndex: 2,
            explanation: { vi: 'Với tỷ lệ rời bỏ dưới 3%/năm, startup có thời gian hoàn vốn 6 tháng ("six-month payback window").', en: 'The speaker states they have a six-month payback window.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tam-sam-som-competitive-moat',
      title: { vi: 'Định cỡ Thị trường & Xây dựng "Hào lũy" Cạnh tranh', en: 'Market Sizing & Defensible Competitive Moats' },
      subtitle: { vi: 'defensible moat, addressable market, barrier to entry, incumbent advantage', en: 'Show why tech giants cannot copy you overnight' },
      goal: {
        vi: 'Trình bày quy mô thị trường khả thi (addressable market) và chứng minh lợi thế phòng thủ (defensible moat) trước đối thủ lớn.',
        en: 'Size your serviceable market bottom-up and articulate a defensible moat against incumbents.',
      },
      intro: {
        vi: 'Nhà đầu tư rất dị ứng với câu "Nếu chúng tôi chỉ chiếm 1% thị trường tỷ đô". Hôm nay bạn học cách tính thị trường từ dưới lên và lý giải vì sao đối thủ lâu năm khó sao chép.',
        en: 'VCs roll their eyes at "if we just capture 1% of a trillion-dollar market." Today you learn bottom-up market sizing and how to defend your moat.',
      },
      vocab: [
        { en: 'addressable market', ipa: '/əˈdres.ə.bəl ˈmɑːr.kɪt/', vi: 'quy mô thị trường mục tiêu khả thi (TAM / SAM)', example: 'A bottom-up count of licensed clinics puts our serviceable addressable market at 1.4 billion dollars.', exampleVi: 'Phép tính từ dưới lên dựa trên số phòng khám được cấp phép cho thấy thị trường khả dụng của chúng tôi đạt 1,4 tỷ USD.' },
        { en: 'defensible moat', ipa: '/dɪˈfen.sə.bəl moʊt/', vi: 'lợi thế cạnh tranh bền vững khó bị sao chép', example: 'Proprietary regulatory workflows give us a far stronger defensible moat than UI polish alone.', exampleVi: 'Quy trình nghiệp vụ pháp lý độc quyền tạo cho chúng tôi hào lũy phòng thủ vững chắc hơn nhiều so với chỉ giao diện đẹp.' },
        { en: 'barrier to entry', ipa: '/ˈber.i.ɚ tuː ˈen.tri/', vi: 'rào cản gia nhập thị trường', example: 'Strict healthcare data audits create a high barrier to entry for casual competitors.', exampleVi: 'Các cuộc kiểm định dữ liệu y tế nghiêm ngặt tạo ra rào cản gia nhập cao với đối thủ tay ngang.' },
        { en: 'incumbent advantage', ipa: '/ɪnˈkʌm.bənt ədˈvæn.tɪdʒ/', vi: 'lợi thế của các ông lớn lâu năm trên thị trường', example: 'We neutralize incumbent advantage by integrating in hours rather than nine-month IT rollouts.', exampleVi: 'Chúng tôi hóa giải lợi thế của các ông lớn lâu năm bằng cách tích hợp trong vài giờ thay vì triển khai CNTT chín tháng.' },
      ],
      patterns: [
        {
          en: 'Rather than competing head-on with [incumbent advantage], we build a [defensible moat] anchored by high [barriers to entry].',
          vi: 'Thay vì đối đầu trực diện với [lợi thế của ông lớn], chúng tôi xây dựng [hào lũy phòng thủ] dựa trên [rào cản gia nhập] cao.',
        },
      ],
      pronunciation: [
        {
          sound: 'incumbent /ɪnˈkʌm.bənt/ · defensible /dɪˈfen.sə.bəl/',
          ipa: '/ɪnˈkʌm.bənt · dɪˈfen.sə.bəl/',
          tip: { vi: 'Nhấn âm KUM trong "incumbent" và FEN trong "defensible".', en: 'Stress KUM in "incumbent" and FEN in "defensible".' },
          example: 'incumbent advantage · defensible moat · addressable market',
        },
      ],
      audioLines: [
        'Rather than quoting inflated top-down figures, we calculate our addressable market bottom-up from active buyers.',
        'Incumbent advantage rests on legacy distribution, yet slow software updates leave customers frustrated.',
        'Deep integration into daily billing creates a defensible moat with meaningful switching friction.',
        'Combined with regional licensing rules, those compliance hurdles form a durable barrier to entry.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện nói giải thích điểm khác biệt của mô hình trước đối thủ lâu năm.', en: 'Listen and practice explaining how a startup overcomes incumbent advantage.' },
      ],
      voicePromptEn: 'Bottom-up sizing shows a huge addressable market, while compliance hurdles create a high barrier to entry and a defensible moat.',
      voicePromptVi: 'Tính toán từ dưới lên cho thấy thị trường khả thi rất lớn, còn rào cản tuân thủ tạo ra rào cản gia nhập cao và hào lũy phòng thủ bền vững.',
      nextDayTeaser: { vi: 'Ngày 4: Đọc hiểu Term Sheet, Định giá & Pha loãng cổ phần!', en: 'Day 4: Navigating term sheets, valuation & equity dilution!' },
    },
    {
      dayNumber: 4,
      slug: 'term-sheets-valuation-dilution',
      title: { vi: 'Term Sheet, Định giá & Pha loãng Cổ phần', en: 'Term Sheets, Valuation & Equity Dilution' },
      subtitle: { vi: 'pre-money valuation, equity dilution, liquidation preference, runway extension', en: 'Negotiate fundraising terms without losing control' },
      goal: {
        vi: 'Hiểu và trao đổi tự tin về định giá trước gọi vốn, mức độ pha loãng, quyền ưu tiên thanh lý và kéo dài đường băng tiền mặt (runway).',
        en: 'Discuss pre-money valuation, dilution math, liquidation preferences, and runway planning confidently.',
      },
      intro: {
        vi: 'Gọi được vốn mới chỉ là bước một; hiểu rõ các điều khoản trong Term Sheet mới bảo vệ được công ty và quyền lợi của nhà sáng lập. Hôm nay bạn làm chủ ngôn ngữ thương lượng gọi vốn.',
        en: 'Raising capital is only half the battle; understanding term sheet mechanics protects founder ownership. Today you master core fundraising negotiation terms.',
      },
      vocab: [
        { en: 'pre-money valuation', ipa: '/ˌpriːˈmʌn.i ˌvæl.juˈeɪ.ʃən/', vi: 'định giá công ty trước khi nhận vốn đầu tư mới', example: 'We agreed on a twelve-million-dollar pre-money valuation before closing the three-million round.', exampleVi: 'Chúng tôi thống nhất mức định giá trước gọi vốn 12 triệu USD trước khi chốt vòng gọi vốn 3 triệu USD.' },
        { en: 'equity dilution', ipa: '/ˈek.wə.t̬i daɪˈluː.ʃən/', vi: 'sự pha loãng tỷ lệ sở hữu cổ phần', example: 'Founders carefully model equity dilution across Series A and Series B scenarios.', exampleVi: 'Các nhà sáng lập tính toán kỹ mức pha loãng cổ phần qua các kịch bản gọi vốn Series A và Series B.' },
        { en: 'liquidation preference', ipa: '/ˌlɪk.wɪˈdeɪ.ʃən ˈpref.ər.əns/', vi: 'quyền ưu tiên thanh lý (nhà đầu tư được chia tiền trước khi bán công ty)', example: 'We pushed back on a two-times participating liquidation preference and settled on standard one-times terms.', exampleVi: 'Chúng tôi thương lượng bỏ điều khoản ưu tiên thanh lý gấp đôi và chốt mức tiêu chuẩn 1x.' },
        { en: 'runway extension', ipa: '/ˈrʌn.weɪ ɪkˈsten.ʃən/', vi: 'việc kéo dài đường băng tiền mặt (thời gian hoạt động trước khi hết vốn)', example: 'Trimming non-core cloud spend gave us a nine-month runway extension ahead of Series A.', exampleVi: 'Cắt giảm chi phí đám mây ngoài cốt lõi giúp chúng tôi kéo dài đường băng thêm chín tháng trước vòng Series A.' },
      ],
      patterns: [
        {
          en: 'At this [pre-money valuation], the round limits [equity dilution] to twenty percent while securing an eighteen-month [runway extension].',
          vi: 'Ở mức [định giá trước gọi vốn] này, vòng gọi vốn giới hạn [pha loãng cổ phần] ở mức 20% và đảm bảo [kéo dài đường băng] thêm 18 tháng.',
        },
      ],
      pronunciation: [
        {
          sound: 'dilution /daɪˈluː.ʃən/ · liquidation /ˌlɪk.wɪˈdeɪ.ʃən/',
          ipa: '/daɪˈluː.ʃən · ˌlɪk.wɪˈdeɪ.ʃən/',
          tip: { vi: 'Nhấn âm LOO trong "dilution" và DAY trong "liquidation".', en: 'Stress LOO in "dilution" and DAY in "liquidation".' },
          example: 'equity dilution · liquidation preference · pre-money valuation',
        },
      ],
      audioLines: [
        'Setting a realistic pre-money valuation keeps future rounds healthy and avoids painful down-round resets.',
        'At three million raised on twelve pre-money, founders accept twenty percent equity dilution.',
        'Always check the liquidation preference clause, since punitive multiples shrink common shareholder payouts.',
        'Above all, raise enough for a solid runway extension so you hit Series A milestones comfortably.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và tập tính nhẩm bằng tiếng Anh tỷ lệ pha loãng khi gọi 3M trên định giá 12M pre-money.', en: 'Listen and explain out loud the dilution math of raising $3M on a $12M pre-money valuation.' },
      ],
      voicePromptEn: 'A fair pre-money valuation and clean liquidation preference limit equity dilution while securing a two-year runway extension.',
      voicePromptVi: 'Mức định giá trước gọi vốn hợp lý và điều khoản ưu tiên thanh lý chuẩn mực giúp hạn chế pha loãng và kéo dài đường băng hai năm.',
      nextDayTeaser: { vi: 'Ngày 5: Dẫn dắt câu chuyện Pitch 3 phút trọn vẹn & Kế hoạch dùng vốn!', en: 'Day 5: Delivering a crisp 3-minute pitch narrative & use of proceeds!' },
    },
    {
      dayNumber: 5,
      slug: 'delivering-compelling-pitch-narrative',
      title: { vi: 'Dẫn dắt Câu chuyện Pitch & Kế hoạch Sử dụng Vốn', en: 'Delivering a Tight Pitch Narrative & Use of Proceeds' },
      subtitle: { vi: 'inflection point, capital efficiency, go-to-market strategy, use of proceeds', en: 'Connect momentum today to your 18-month roadmap' },
      goal: {
        vi: 'Trình bày mạch lạc điểm bùng phát thị trường ("Why now?"), chiến lược tiếp cận thị trường và kế hoạch phân bổ vốn gọi được.',
        en: 'Deliver a tight pitch narrative covering "why now" inflection points, go-to-market execution, and use of proceeds.',
      },
      intro: {
        vi: 'Nhà đầu tư luôn hỏi "Tại sao lại là lúc này?" (Why now?) và "Bạn sẽ tiêu số tiền gọi được vào đâu để lên nấc thang tiếp theo?". Hôm nay bạn ghép toàn bộ câu chuyện Pitch Deck thành một bài nói mượt mà.',
        en: 'Every pitch hinges on "Why now?" and "What milestones will this capital unlock?" Today you weave market timing, efficiency, and capital allocation into one compelling narrative.',
      },
      vocab: [
        { en: 'inflection point', ipa: '/ɪnˈflek.ʃən pɔɪnt/', vi: 'điểm uốn / bước ngoặt bùng phát của thị trường hoặc công nghệ', example: 'New e-invoicing mandates created an immediate inflection point for digital adoption.', exampleVi: 'Quy định hóa đơn điện tử mới đã tạo ra điểm bùng phát tức thì cho việc chuyển đổi số.' },
        { en: 'capital efficiency', ipa: '/ˈkæp.ɪ.təl ɪˈfɪʃ.ən.si/', vi: 'hiệu quả sử dụng vốn (tạo nhiều tăng trưởng trên mỗi đồng vốn)', example: 'Generating two million in annual recurring revenue on one million raised demonstrates capital efficiency.', exampleVi: 'Tạo ra 2 triệu USD doanh thu định kỳ hằng năm từ 1 triệu USD vốn gọi cho thấy hiệu quả sử dụng vốn cao.' },
        { en: 'go-to-market strategy', ipa: '/ˌɡoʊ.təˈmɑːr.kɪt ˈstræt.ə.dʒi/', vi: 'chiến lược tiếp cận và chiếm lĩnh thị trường', example: 'Our partner-led go-to-market strategy unlocks thirty clinics per distribution deal.', exampleVi: 'Chiến lược tiếp cận thị trường qua đối tác giúp chúng tôi mở khóa 30 phòng khám sau mỗi hợp đồng phân phối.' },
        { en: 'use of proceeds', ipa: '/juːz əv ˈproʊ.siːdz/', vi: 'kế hoạch phân bổ sử dụng số vốn gọi được', example: 'On the final slide, our use of proceeds allocates sixty percent to engineering and GTM hires.', exampleVi: 'Ở slide cuối, kế hoạch sử dụng vốn phân bổ 60% cho đội ngũ kỹ thuật và mở rộng thị trường.' },
      ],
      patterns: [
        {
          en: 'Because regulatory shifts have created a clear [inflection point], our [use of proceeds] focuses on scaling our [go-to-market strategy] with strict [capital efficiency].',
          vi: 'Vì thay đổi chính sách đã tạo ra [điểm bùng phát] rõ rệt, [kế hoạch dùng vốn] tập trung mở rộng [chiến lược tiếp cận thị trường] với [hiệu quả sử dụng vốn] chặt chẽ.',
        },
      ],
      pronunciation: [
        {
          sound: 'proceeds /ˈproʊ.siːdz/ · efficiency /ɪˈfɪʃ.ən.si/',
          ipa: '/ˈproʊ.siːdz · ɪˈfɪʃ.ən.si/',
          tip: { vi: 'Danh từ "proceeds" nhấn âm đầu PRO-seedz (khác với động từ pro-SEED); nhấn FISH trong "efficiency".', en: 'Stress PRO in noun "proceeds" (PRO-seedz) and FISH in "efficiency".' },
          example: 'use of proceeds · capital efficiency · inflection point',
        },
      ],
      audioLines: [
        'We are raising at a decisive inflection point as mid-market firms migrate off paper workflows.',
        'So far, our lean team has shown strong capital efficiency, tripling revenue without paid ads.',
        'Next, our go-to-market strategy pairs direct outbound sales with regional accounting partners.',
        'Regarding use of proceeds, half goes to product automation and half to scaling revenue operations.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm bài giới thiệu Pitch 60 giây không nhìn chữ.', en: 'Listen and record an unscripted 60-second pitch covering timing, traction, and use of proceeds.' },
      ],
      voicePromptEn: 'At this market inflection point, our use of proceeds backs a capital-efficient go-to-market strategy.',
      voicePromptVi: 'Tại điểm bùng phát thị trường này, kế hoạch sử dụng vốn của chúng tôi dồn cho chiến lược tiếp cận thị trường tối ưu vốn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill trả lời câu hỏi hóc búa của quỹ đầu tư trong 8 giây!', en: 'Day 6: 8-second Speed Drill handling tough VC Q&A!' },
    },
    {
      dayNumber: 6,
      slug: 'week309-speed-drill',
      title: { vi: 'Phản xạ nhanh: Trả lời Hỏi–Đáp Nhà đầu tư (VC Q&A)', en: 'Speed Drill: Handling Tough Investor Q&A' },
      subtitle: { vi: 'burn rate, path to profitability, bridging the round, cohort retention', en: 'Defend your numbers crisply in 8 seconds' },
      goal: {
        vi: 'Trả lời dứt khoát các câu hỏi xoáy về tốc độ đốt tiền (burn rate), lộ trình có lãi và giữ chân nhóm người dùng (cohort retention).',
        en: 'Answer tough investor scrutiny on burn rate, profitability milestones, and cohort retention within 8 seconds.',
      },
      intro: {
        vi: 'Phần Q&A sau bài pitch mới là lúc nhà đầu tư đánh giá bản lĩnh người sáng lập. Hãy làm chủ 4 cụm từ thiết yếu và phản xạ ngay trong 8 giây ở phần Speed Drill!',
        en: 'Post-pitch Q&A is where VCs test founder command of the business. Lock in 4 essential metrics terms and tackle the 8-second drill.',
      },
      vocab: [
        { en: 'burn rate', ipa: '/ˈbɜːrn reɪt/', vi: 'tốc độ đốt tiền mặt hàng tháng (net burn)', example: 'We keep monthly net burn rate below forty thousand dollars until enterprise contracts close.', exampleVi: 'Chúng tôi giữ tốc độ đốt tiền ròng hàng tháng dưới 40.000 USD cho đến khi chốt xong các hợp đồng doanh nghiệp.' },
        { en: 'path to profitability', ipa: '/pæθ tuː ˌprɑː.fɪ.təˈbɪl.ə.t̬i/', vi: 'lộ trình tiến tới điểm hòa vốn và có lợi nhuận', example: 'Scaling gross margins to seventy-eight percent gives us a credible path to profitability.', exampleVi: 'Nâng biên lợi nhuận gộp lên 78% mang lại cho chúng tôi lộ trình có lãi đầy thuyết phục.' },
        { en: 'cohort retention', ipa: '/ˈkoʊ.hɔːrt rɪˈten.ʃən/', vi: 'tỷ lệ giữ chân khách hàng theo từng nhóm thời gian gia nhập', example: 'Twelve-month cohort retention actually rises above one hundred percent thanks to seat expansion.', exampleVi: 'Tỷ lệ giữ chân nhóm khách hàng sau 12 tháng thực tế vượt 100% nhờ họ mua thêm tài khoản.' },
        { en: 'bridge round', ipa: '/brɪdʒ raʊnd/', vi: 'vòng gọi vốn cầu nối ngắn hạn giữa hai vòng chính', example: 'Strong quarterly bookings meant we skipped a bridge round and moved straight to Series A.', exampleVi: 'Doanh số ký mới mạnh mẽ giúp chúng tôi không cần gọi vòng cầu nối mà tiến thẳng lên Series A.' },
      ],
      patterns: [
        {
          en: 'With disciplined [burn rate] and expanding [cohort retention], we see a clear [path to profitability] without needing a [bridge round].',
          vi: 'Với [tốc độ đốt tiền] kỷ luật và [tỷ lệ giữ chân theo nhóm] tăng lên, chúng tôi có [lộ trình có lãi] rõ ràng mà không cần [vòng cầu nối].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohort /ˈkoʊ.hɔːrt/ · profitability /ˌprɑː.fɪ.təˈbɪl.ə.t̬i/',
          ipa: '/ˈkoʊ.hɔːrt · ˌprɑː.fɪ.təˈbɪl.ə.t̬i/',
          tip: { vi: 'Đọc rõ 2 âm tiết KOH-hort (không nuốt âm /h/) và nhấn âm BIL trong "profitability".', en: 'Keep the /h/ audible in "cohort" (KOH-hort) and stress BIL in "profitability".' },
          example: 'cohort retention · burn rate · path to profitability',
        },
      ],
      audioLines: [
        'Smart founders quote both gross burn and net burn rate accurately without checking their notes.',
        'Even more persuasive is twelve-month cohort retention showing customers expand spend over time.',
        'That expansion creates a credible path to profitability rather than endless fundraising.',
        'Hitting cash-flow breakeven early removes the stress of raising an emergency bridge round.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu hỏi xoáy của VC trong 8 giây mỗi câu.', en: 'Answer all 3 tough VC Q&A prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'Strong cohort retention and a disciplined burn rate map out a clear path to profitability without a bridge round.',
      voicePromptVi: 'Tỷ lệ giữ chân khách hàng cao và tốc độ đốt tiền kỷ luật vạch ra lộ trình có lãi rõ ràng mà không cần vòng cầu nối.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Pitch gọi vốn vòng Seed với Đối tác quỹ đầu tư!', en: 'Day 7: Role-play a Seed-round partner meeting with a VC!' },
      speedDrill: [
        {
          id: 'w309-sd1',
          promptEn: 'A VC asks why your customer acquisition cost is justifiable for a mid-market SaaS tool.',
          promptVi: 'Một quỹ đầu tư hỏi tại sao chi phí thu hút khách hàng (CAC) của bạn lại hợp lý cho phần mềm doanh nghiệp vừa.',
          sampleAnswerEn: 'Because low churn lifts lifetime value above four times CAC, giving us strong unit economics and a six-month payback.',
          sampleAnswerVi: 'Vì tỷ lệ rời bỏ thấp giúp giá trị vòng đời gấp hơn 4 lần CAC, tạo kinh tế đơn vị tốt và hoàn vốn trong 6 tháng.',
          targetSeconds: 8,
        },
        {
          id: 'w309-sd2',
          promptEn: 'What stops a giant software incumbent from copying your feature set next quarter?',
          promptVi: 'Điều gì ngăn một gã khổng lồ phần mềm sao chép tính năng của bạn ngay quý tới?',
          sampleAnswerEn: 'Our proprietary compliance data and workflow integrations create high switching friction and a defensible moat.',
          sampleAnswerVi: 'Dữ liệu tuân thủ độc quyền và tích hợp sâu vào quy trình tạo rào cản chuyển đổi cao và hào lũy phòng thủ bền vững.',
          targetSeconds: 8,
        },
        {
          id: 'w309-sd3',
          promptEn: 'How will you allocate the capital from this round over the next 18 months?',
          promptVi: 'Bạn sẽ phân bổ số vốn gọi được từ vòng này thế nào trong 18 tháng tới?',
          sampleAnswerEn: 'Our use of proceeds puts sixty percent into product automation and forty percent into our partner go-to-market strategy.',
          sampleAnswerVi: 'Kế hoạch dùng vốn phân bổ 60% vào tự động hóa sản phẩm và 40% vào chiến lược mở rộng thị trường qua đối tác.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week309-roleplay',
      title: { vi: 'Nhập vai: Buổi Pitch & Thẩm định cùng Đối tác Quỹ VC', en: 'Role-Play: Seed-Round Pitch with a VC Partner' },
      subtitle: { vi: 'term sheet, cap table, lead investor, milestone-based', en: 'Navigate a 6-turn fundraising & due diligence conversation' },
      goal: {
        vi: 'Thực hành 6 lượt đối thoại gọi vốn cùng đối tác quỹ đầu tư mạo hiểm về định giá, cấu trúc sở hữu (cap table) và điều khoản giải ngân.',
        en: 'Complete a realistic 6-turn VC partner meeting covering traction, cap table hygiene, and term sheets.',
      },
      intro: {
        vi: 'Bạn đang ngồi đối diện Maya Lin — General Partner tại một quỹ Seed Fund. Hãy thuyết phục cô ấy về độ khớp thị trường, kinh tế đơn vị và thương lượng các điều khoản đầu tư sạch sẽ!',
        en: 'You are in a partner meeting with Maya Lin, General Partner at a Seed fund. Defend your traction, cap table, and valuation expectations smoothly.',
      },
      vocab: [
        { en: 'cap table', ipa: '/ˈkæp ˌteɪ.bəl/', vi: 'bảng cơ cấu sở hữu cổ phần công ty', example: 'Maintaining a clean cap table ensures founders stay motivated through later growth rounds.', exampleVi: 'Giữ bảng cơ cấu sở hữu gọn gàng đảm bảo nhà sáng lập vẫn còn động lực qua các vòng tăng trưởng sau.' },
        { en: 'lead investor', ipa: '/liːd ɪnˈves.tɚ/', vi: 'nhà đầu tư dẫn dắt vòng gọi vốn (đặt điều khoản và rót phần lớn)', example: 'Securing a reputable lead investor quickly unlocked commitments from three angel syndicates.', exampleVi: 'Tìm được nhà đầu tư dẫn dắt uy tín đã nhanh chóng mở khóa cam kết từ ba nhóm nhà đầu tư thiên thần.' },
        { en: 'term sheet', ipa: '/ˈtɜːrm ʃiːt/', vi: 'bản ghi nhớ các điều khoản đầu tư sơ bộ', example: 'We expect to review two competing term sheets by the end of the month.', exampleVi: 'Chúng tôi kỳ vọng sẽ xem xét hai bản điều khoản đầu tư cạnh tranh vào cuối tháng.' },
        { en: 'milestone-based', ipa: '/ˈmaɪl.stoʊn beɪst/', vi: 'dựa trên các cột mốc cụ thể đạt được', example: 'Our hiring plan is strictly milestone-based so burn rate stays aligned with revenue.', exampleVi: 'Kế hoạch tuyển dụng của chúng tôi bám sát từng cột mốc để tốc độ đốt tiền luôn khớp với doanh thu.' },
      ],
      patterns: [
        {
          en: 'With a clean [cap table] and [milestone-based] execution, we are looking for a [lead investor] to anchor this [term sheet].',
          vi: 'Với [cơ cấu cổ phần] gọn sạch và triển khai [theo từng cột mốc], chúng tôi đang tìm một [nhà đầu tư dẫn dắt] để chốt [bản điều khoản] này.',
        },
      ],
      pronunciation: [
        {
          sound: 'cap table /ˈkæp ˌteɪ.bəl/ · milestone /ˈmaɪl.stoʊn/',
          ipa: '/ˈkæp ˌteɪ.bəl · ˈmaɪl.stoʊn/',
          tip: { vi: 'Nối nhẹ âm /p/ và /t/ trong "cap table", nhấn âm đầu MILE trong "milestone".', en: 'Keep "cap table" crisp and stress MILE in "milestone".' },
          example: 'cap table · lead investor · term sheet',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Maya', text: 'I love the pain point, but how do we know you have real product-market fit and not just early pilots?' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'Twelve-month cohort retention is over ninety percent, and referrals now drive forty percent of signups.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'Impressive. What do your unit economics look like as you scale paid channels?' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'Lifetime value is four times customer acquisition cost, with a disciplined monthly burn rate.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'Good. If we step in as lead investor with a clean term sheet, how is your cap table structured?' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'Founders hold eighty percent, and our use of proceeds follows a milestone-based plan for an 18-month runway extension.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại mẫu và hoàn thành 6 lượt nhập vai gọi vốn cùng Maya.', en: 'Listen to the model pitch dialogue and complete all 6 role-play turns with Maya.' },
      ],
      voicePromptEn: 'With a clean cap table and strong cohort retention, we are seeking a lead investor for a milestone-based term sheet.',
      voicePromptVi: 'Với cơ cấu cổ phần gọn sạch và tỷ lệ giữ chân cao, chúng tôi đang tìm nhà đầu tư dẫn dắt cho bản điều khoản theo cột mốc.',
      nextDayTeaser: { vi: 'Tuần 310: Chuỗi cung ứng toàn cầu & Thương mại quốc tế!', en: 'Week 310: Global Supply Chains & International Trade!' },
      rolePlay: {
        scenario: { vi: 'Buổi họp gọi vốn vòng Seed với Maya Lin (General Partner tại quỹ Seed Fund).', en: 'Seed-round partner meeting with Maya Lin, General Partner at a Seed Fund.' },
        partnerName: 'Maya Lin (VC Partner)',
        learnerRole: 'Nhà sáng lập (Startup Founder)',
        lines: [
          { speaker: 'partner', en: 'Your slide deck looks sharp, yet many B2B tools stall after initial pilots. What proves genuine product-market fit?', vi: 'Slide của bạn rất sắc nét, nhưng nhiều công cụ B2B hay chững lại sau giai đoạn thử nghiệm. Điều gì chứng minh độ khớp thị trường thật sự?' },
          { speaker: 'learner', en: 'Strong cohort retention and a two-percent monthly churn rate show customers embed us into daily workflows.', vi: 'Tỷ lệ giữ chân theo nhóm cao và tỷ lệ rời bỏ chỉ 2%/tháng cho thấy khách hàng gắn chặt chúng tôi vào quy trình hằng ngày.', hint: { vi: 'Dùng "cohort retention" và "churn rate".', en: 'Cite "cohort retention" and "churn rate".' } },
          { speaker: 'partner', en: 'Fair enough. How do your unit economics hold up once you expand beyond early organic users?', vi: 'Hợp lý đấy. Kinh tế đơn vị của bạn giữ vững thế nào khi mở rộng ra ngoài nhóm người dùng tự nhiên ban đầu?' },
          { speaker: 'learner', en: 'Lifetime value stays four times customer acquisition cost, giving us capital efficiency and a clear path to profitability.', vi: 'Giá trị vòng đời vẫn gấp 4 lần chi phí thu hút khách, đảm bảo hiệu quả sử dụng vốn và lộ trình có lãi rõ ràng.', hint: { vi: 'Kết hợp "lifetime value", "customer acquisition cost", "capital efficiency" và "path to profitability".', en: 'Use "lifetime value", "customer acquisition cost", "capital efficiency", and "path to profitability".' } },
          { speaker: 'partner', en: 'If we send over a term sheet as lead investor, what pre-money valuation and runway extension are you targeting?', vi: 'Nếu bên mình gửi bản điều khoản với tư cách nhà đầu tư dẫn dắt, bạn đang nhắm mức định giá trước gọi vốn và đường băng bao lâu?' },
          { speaker: 'learner', en: 'We target a fair pre-money valuation to manage equity dilution, securing an eighteen-month milestone-based runway extension.', vi: 'Chúng tôi hướng tới định giá trước gọi vốn hợp lý để kiểm soát pha loãng, đảm bảo kéo dài đường băng 18 tháng theo từng cột mốc.', hint: { vi: 'Dùng "pre-money valuation", "equity dilution", "milestone-based", "runway extension".', en: 'Use "pre-money valuation", "equity dilution", "milestone-based", and "runway extension".' } },
        ],
      },
    },
  ],
});

const WEEK_310 = buildWeekLessons({
  weekNumber: 310,
  level: 'Level B2→C1',
  weekTitleVi: 'Chuỗi cung ứng toàn cầu & Thương mại quốc tế',
  weekTitleEn: 'Global Supply Chains & International Trade',
  days: [
    {
      dayNumber: 1,
      slug: 'supply-chain-resilience-just-in-case',
      title: { vi: 'Từ Just-in-Time sang Chuỗi cung ứng Kiên cường', en: 'From Just-in-Time to Supply Chain Resilience' },
      subtitle: { vi: 'single-source dependency, supply chain bottleneck, buffer inventory, operational resilience', en: 'Discuss trade-offs between lean efficiency and resilience' },
      goal: {
        vi: 'Phân tích sự chuyển dịch từ mô hình tinh gọn tối đa sang mô hình dự phòng rủi ro, giảm phụ thuộc đơn nguồn trong chuỗi cung ứng.',
        en: 'Articulate the shift from lean just-in-time models toward resilient multi-source buffer strategies.',
      },
      intro: {
        vi: 'Các cú sốc toàn cầu cho thấy chuỗi cung ứng rẻ nhất chưa chắc là chuỗi cung ứng an toàn nhất. Hôm nay bạn học từ vựng C1 về nút thắt cổ chai, tồn kho đệm và tính kiên cường vận hành.',
        en: 'Recent global disruptions proved that the leanest supply chain is rarely the safest. Today you master the C1 vocabulary of bottlenecks, safety stock, and operational resilience.',
      },
      vocab: [
        { en: 'single-source dependency', ipa: '/ˈsɪŋ.ɡəl sɔːrs dɪˈpen.dən.si/', vi: 'sự phụ thuộc vào một nhà cung cấp hoặc một quốc gia duy nhất', example: 'Eliminating single-source dependency on specialty microchips became our top board priority.', exampleVi: 'Loại bỏ sự phụ thuộc đơn nguồn đối với chip chuyên dụng đã trở thành ưu tiên hàng đầu của hội đồng quản trị.' },
        { en: 'supply chain bottleneck', ipa: '/səˈplaɪ tʃeɪn ˈbɑː.təl.nek/', vi: 'nút thắt cổ chai trong chuỗi cung ứng', example: 'A shortage of specialized packaging created a severe supply chain bottleneck across assembly plants.', exampleVi: 'Thiếu bao bì chuyên dụng đã tạo ra nút thắt cổ chai nghiêm trọng trên khắp các nhà máy lắp ráp.' },
        { en: 'buffer inventory', ipa: '/ˈbʌf.ɚ ˈɪn.vən.tɔːr.i/', vi: 'hàng tồn kho dự phòng / tồn kho đệm', example: 'Holding six weeks of buffer inventory raises storage costs yet prevents costly line shutdowns.', exampleVi: 'Giữ tồn kho đệm sáu tuần làm tăng chi phí lưu kho nhưng ngăn ngừa việc phải dừng dây chuyền tốn kém.' },
        { en: 'operational resilience', ipa: '/ˌɑː.pəˈreɪ.ʃən.əl rɪˈzɪl.jəns/', vi: 'tính kiên cường và khả năng phục hồi trong vận hành', example: 'Investments in supplier visibility substantially boosted our operational resilience.', exampleVi: 'Đầu tư vào khả năng theo dõi minh bạch nhà cung cấp đã nâng cao đáng kể tính kiên cường vận hành.' },
      ],
      patterns: [
        {
          en: 'To break a recurring [supply chain bottleneck] and reduce [single-source dependency], firms now build [buffer inventory] for [operational resilience].',
          vi: 'Để tháo gỡ [nút thắt chuỗi cung ứng] lặp đi lặp lại và giảm [phụ thuộc đơn nguồn], doanh nghiệp nay xây dựng [tồn kho đệm] nhằm tăng [tính kiên cường vận hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'inventory /ˈɪn.vən.tɔːr.i/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˈɪn.vən.tɔːr.i · rɪˈzɪl.jəns/',
          tip: { vi: 'Nhấn âm đầu IN trong "inventory" (IN-vuhn-tor-ee) và ZIL trong "resilience".', en: 'Stress IN in "inventory" and ZIL in "resilience".' },
          example: 'buffer inventory · operational resilience · bottleneck',
        },
      ],
      audioLines: [
        'For decades, manufacturers stripped warehouses bare under ultra-lean just-in-time schedules.',
        'Yet one factory fire or border closure exposed how fragile single-source dependency truly is.',
        'A single supply chain bottleneck upstream can halt final assembly across three continents.',
        'Companies now balance modest buffer inventory with dual sourcing to protect operational resilience.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và giải thích bằng 2 câu sự đánh đổi giữa tồn kho đệm và chi phí vốn.', en: 'Shadow the 4 lines and explain in 2 sentences the trade-off between buffer stock and working capital.' },
      ],
      voicePromptEn: 'Cutting single-source dependency and holding strategic buffer inventory prevents a supply chain bottleneck and strengthens operational resilience.',
      voicePromptVi: 'Giảm phụ thuộc đơn nguồn và duy trì tồn kho đệm chiến lược giúp tránh nút thắt chuỗi cung ứng và tăng tính kiên cường vận hành.',
      nextDayTeaser: { vi: 'Ngày 2: Xu hướng Nearshoring, Friendshoring & Dịch chuyển sản xuất!', en: 'Day 2: Nearshoring, friendshoring & geopolitical sourcing shifts!' },
    },
    {
      dayNumber: 2,
      slug: 'nearshoring-friendshoring-geopolitics',
      title: { vi: 'Nearshoring, Friendshoring & Địa chính trị Chuỗi cung ứng', en: 'Nearshoring, Friendshoring & Diversified Sourcing' },
      subtitle: { vi: 'nearshoring, geopolitical friction, diversified sourcing, lead time', en: 'Explain regional manufacturing shifts clearly' },
      goal: {
        vi: 'Phân tích xu hướng đưa sản xuất về gần thị trường tiêu thụ (nearshoring), đa dạng hóa nguồn cung và tác động đến thời gian giao hàng (lead time).',
        en: 'Analyze nearshoring trends, geopolitical trade friction, and lead-time compression fluently.',
      },
      intro: {
        vi: 'Bản đồ sản xuất thế giới đang được vẽ lại quanh các tuyến thương mại gần hơn và ít rủi ro địa chính trị hơn. Hôm nay bạn luyện từ vựng chiến lược tái cấu trúc chuỗi cung ứng.',
        en: 'Global manufacturing footprints are shifting toward closer, lower-risk trade corridors. Today you master the language of regionalized sourcing.',
      },
      vocab: [
        { en: 'nearshoring', ipa: '/ˈnɪr.ʃɔːr.ɪŋ/', vi: 'đưa hoạt động sản xuất sang nước láng giềng gần thị trường tiêu thụ', example: 'Nearshoring assembly to Mexico trimmed transit times to US distribution hubs by two weeks.', exampleVi: 'Đưa khâu lắp ráp sang Mexico giúp rút ngắn thời gian vận chuyển tới trung tâm phân phối Mỹ hai tuần.' },
        { en: 'geopolitical friction', ipa: '/ˌdʒiː.oʊ.pəˈlɪt̬.ɪ.kəl ˈfrɪk.ʃən/', vi: 'căng thẳng / ma sát địa chính trị giữa các quốc gia', example: 'Escalating geopolitical friction forced electronics brands to rethink export-only hubs.', exampleVi: 'Ma sát địa chính trị leo thang buộc các hãng điện tử phải tính lại các cứ điểm chỉ phục vụ xuất khẩu.' },
        { en: 'diversified sourcing', ipa: '/daɪˈvɜːr.sə.faɪd ˈsɔːr.sɪŋ/', vi: 'đa dạng hóa nguồn cung ứng (China+1 hoặc đa khu vực)', example: 'A China-plus-one strategy reflects diversified sourcing across Vietnam, India, and Eastern Europe.', exampleVi: 'Chiến lược Trung Quốc+1 thể hiện việc đa dạng hóa nguồn cung qua Việt Nam, Ấn Độ và Đông Âu.' },
        { en: 'lead time', ipa: '/ˈliːd taɪm/', vi: 'thời gian chờ từ lúc đặt hàng tới khi nhận hàng', example: 'Shorter ocean routes cut replenishment lead time from forty-five days to eighteen.', exampleVi: 'Tuyến đường biển ngắn hơn giúp giảm thời gian chờ bổ sung hàng từ 45 ngày xuống còn 18 ngày.' },
      ],
      patterns: [
        {
          en: 'Amid rising [geopolitical friction], [nearshoring] and [diversified sourcing] compress [lead time] and lower disruption exposure.',
          vi: 'Giữa lúc [ma sát địa chính trị] gia tăng, [sản xuất cận bờ] và [đa dạng hóa nguồn cung] giúp rút ngắn [thời gian giao hàng] và giảm rủi ro gián đoạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'geopolitical /ˌdʒiː.oʊ.pəˈlɪt̬.ɪ.kəl/ · diversified /daɪˈvɜːr.sə.faɪd/',
          ipa: '/ˌdʒiː.oʊ.pəˈlɪt̬.ɪ.kəl · daɪˈvɜːr.sə.faɪd/',
          tip: { vi: 'Nhấn âm LIT trong "geopolitical" và VER trong "diversified".', en: 'Stress LIT in "geopolitical" and VER in "diversified".' },
          example: 'geopolitical friction · diversified sourcing · nearshoring',
        },
      ],
      audioLines: [
        'Rising geopolitical friction has pushed multinational boards to re-evaluate concentrated Asian manufacturing.',
        'Through nearshoring, firms locate final assembly closer to end consumers in North America or Europe.',
        'At the same time, diversified sourcing spreads component orders across multiple emerging trade hubs.',
        'Shorter transit corridors also slash replenishment lead time, freeing up substantial working capital.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 2 lợi ích của nearshoring đối với doanh nghiệp xuất khẩu.', en: 'Listen to the 4 lines and state 2 strategic benefits of nearshoring aloud.' },
      ],
      voicePromptEn: 'Responding to geopolitical friction with nearshoring and diversified sourcing cuts replenishment lead time dramatically.',
      voicePromptVi: 'Ứng phó với ma sát địa chính trị bằng sản xuất cận bờ và đa dạng hóa nguồn cung giúp rút ngắn đáng kể thời gian giao hàng.',
      nextDayTeaser: { vi: 'Ngày 3: Thuế quan, Quy tắc xuất xứ & Tổng chi phí nhập khẩu (Landed Cost)!', en: 'Day 3: Tariffs, rules of origin & true landed cost!' },
    },
    {
      dayNumber: 3,
      slug: 'tariffs-incoterms-customs-compliance',
      title: { vi: 'Thuế quan, Quy tắc Xuất xứ & Chi phí Nhập khẩu', en: 'Tariffs, Rules of Origin & Landed Cost' },
      subtitle: { vi: 'tariff exposure, customs clearance, rules of origin, landed cost', en: 'Calculate total cross-border cost beyond factory unit price' },
      goal: {
        vi: 'Phân tích tổng chi phí nhập khẩu thực tế (landed cost), rủi ro thuế quan và tuân thủ quy tắc xuất xứ trong thương mại quốc tế.',
        en: 'Evaluate tariff exposure, customs compliance, rules of origin, and total landed cost accurately.',
      },
      intro: {
        vi: 'Giá xuất xưởng (FOB) rẻ chưa chắc đã có lợi nếu thuế nhập khẩu và chi phí thông quan cao. Hôm nay bạn học ngôn ngữ tài chính thương mại xuyên biên giới.',
        en: 'A low factory unit price means little if import duties and customs delays wipe out your margin. Today you master cross-border trade cost terminology.',
      },
      vocab: [
        { en: 'tariff exposure', ipa: '/ˈter.ɪf ɪkˈspoʊ.ʒɚ/', vi: 'mức độ chịu tác động từ thuế quan nhập khẩu', example: 'Shifting final assembly helped the exporter cut US tariff exposure by eighteen percentage points.', exampleVi: 'Chuyển khâu lắp ráp cuối cùng giúp nhà xuất khẩu giảm 18 điểm phần trăm mức độ chịu thuế quan vào Mỹ.' },
        { en: 'rules of origin', ipa: '/ruːlz əv ˈɔːr.ə.dʒɪn/', vi: 'quy tắc xuất xứ hàng hóa (để được hưởng ưu đãi thuế FTA)', example: 'To qualify for zero duty under the trade pact, garments must satisfy strict rules of origin.', exampleVi: 'Để được hưởng thuế suất 0% theo hiệp định thương mại, hàng may mặc phải đáp ứng quy tắc xuất xứ nghiêm ngặt.' },
        { en: 'customs clearance', ipa: '/ˈkʌs.təmz ˈklɪr.əns/', vi: 'thủ tục thông quan hàng hóa xuất nhập khẩu', example: 'Incomplete HS codes delayed customs clearance at Rotterdam for nearly ten days.', exampleVi: 'Mã HS khai báo thiếu đã làm chậm thủ tục thông quan tại cảng Rotterdam gần mười ngày.' },
        { en: 'landed cost', ipa: '/ˈlæn.dɪd kɔːst/', vi: 'tổng chi phí hàng về đến kho (giá mua + cước + bảo hiểm + thuế)', example: 'When you factor in freight and duties, domestic suppliers actually beat overseas landed cost.', exampleVi: 'Khi tính đủ cước vận tải và thuế, nhà cung cấp nội địa thực tế có tổng chi phí về kho tốt hơn hàng nhập.' },
      ],
      patterns: [
        {
          en: 'Once you add [tariff exposure] and [customs clearance] fees, the true [landed cost] can erase low factory quotes.',
          vi: 'Một khi cộng thêm [rủi ro thuế quan] và phí [thông quan], [tổng chi phí về kho] thực tế có thể xóa sạch lợi thế giá xưởng rẻ.',
        },
      ],
      pronunciation: [
        {
          sound: 'tariff /ˈter.ɪf/ · origin /ˈɔːr.ə.dʒɪn/',
          ipa: '/ˈter.ɪf · ˈɔːr.ə.dʒɪn/',
          tip: { vi: 'Nhấn âm đầu TER trong "tariff" và OR trong "origin" (đọc /dʒɪn/ cuối).', en: 'Stress TER in "tariff" and OR in "origin".' },
          example: 'tariff exposure · rules of origin · landed cost',
        },
      ],
      audioLines: [
        'Procurement teams never compare suppliers on factory unit price alone; they model total landed cost.',
        'That calculation includes ocean freight, marine insurance, brokerage fees, and potential tariff exposure.',
        'Qualifying for preferential trade agreements requires rigorous documentation under rules of origin.',
        'Even minor paperwork mismatches can stall customs clearance and trigger steep port demurrage fines.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và liệt kê bằng tiếng Anh 4 thành phần tạo nên "landed cost".', en: 'Listen and list aloud 4 cost components included in total landed cost.' },
      ],
      voicePromptEn: 'Documenting rules of origin speeds up customs clearance, lowers tariff exposure, and protects total landed cost.',
      voicePromptVi: 'Chứng minh đúng quy tắc xuất xứ giúp thông quan nhanh hơn, giảm rủi ro thuế quan và bảo vệ tổng chi phí về kho.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe xử lý khủng hoảng tắc nghẽn cảng biển & cước vận tải!', en: 'Day 4: Listening to port congestion, freight rates & force majeure!' },
    },
    {
      dayNumber: 4,
      slug: 'freight-logistics-port-congestion',
      title: { vi: 'Khủng hoảng Cước vận tải, Tắc nghẽn Cảng & Bất khả kháng', en: 'Freight Disruptions, Port Congestion & Force Majeure' },
      subtitle: { vi: 'port congestion, freight rates, multimodal transport, force majeure', en: 'Handle logistics crises and pass the listening check' },
      goal: {
        vi: 'Nghe hiểu bản tin xử lý khủng hoảng logistics về tắc nghẽn cảng biển, giá cước tăng vọt, vận tải đa phương thức và điều khoản bất khả kháng.',
        en: 'Comprehend spoken logistics crisis briefings covering port delays, spot freight spikes, and force majeure.',
      },
      intro: {
        vi: 'Khi kênh đào tắc nghẽn hoặc cảng lớn đình công, giá cước giao ngay tăng gấp ba chỉ trong vài tuần. Hôm nay bạn luyện nghe tình huống điều phối khẩn cấp và trả lời Listening Quiz.',
        en: 'When major maritime chokepoints stall, spot container rates can triple in weeks. Today you listen to a logistics escalation update and answer 3 quiz items.',
      },
      vocab: [
        { en: 'port congestion', ipa: '/pɔːrt kənˈdʒes.tʃən/', vi: 'tình trạng tắc nghẽn tàu và container tại cảng biển', example: 'Severe port congestion left forty container vessels anchored outside Singapore for over a week.', exampleVi: 'Tắc nghẽn cảng nghiêm trọng khiến 40 tàu container phải neo đậu ngoài khơi Singapore suốt hơn một tuần.' },
        { en: 'freight rates', ipa: '/freɪt reɪts/', vi: 'giá cước vận tải hàng hóa (đường biển / hàng không)', example: 'Spot ocean freight rates spiked forty percent ahead of the holiday restocking rush.', exampleVi: 'Giá cước vận tải biển giao ngay tăng vọt 40% trước làn sóng nhập hàng mùa lễ hội.' },
        { en: 'multimodal transport', ipa: '/ˌmʌl.tiˈmoʊ.dəl ˈtrænz.pɔːrt/', vi: 'vận tải đa phương thức (kết hợp biển – đường sắt – hàng không – xe tải)', example: 'Switching urgent shipments to sea-air multimodal transport saved our European product launch.', exampleVi: 'Chuyển các lô hàng gấp sang vận tải đa phương thức biển–hàng không đã cứu kịp đợt ra mắt sản phẩm tại châu Âu.' },
        { en: 'force majeure', ipa: '/ˌfɔːrs mɑːˈʒɜːr/', vi: 'điều khoản bất khả kháng (thiên tai, chiến tranh, phong tỏa)', example: 'The carrier invoked force majeure after storms closed the main canal terminal.', exampleVi: 'Hãng tàu đã viện dẫn điều khoản bất khả kháng sau khi bão làm đóng cửa bến cảng chính.' },
      ],
      patterns: [
        {
          en: 'Because [port congestion] drove [freight rates] up, we shifted urgent cargo to [multimodal transport] despite the carrier’s [force majeure] notice.',
          vi: 'Vì [tắc nghẽn cảng] đẩy [giá cước] tăng cao, chúng tôi đã chuyển hàng gấp sang [vận tải đa phương thức] bất chấp thông báo [bất khả kháng] của hãng tàu.',
        },
      ],
      pronunciation: [
        {
          sound: 'freight /freɪt/ · force majeure /ˌfɔːrs mɑːˈʒɜːr/',
          ipa: '/freɪt · ˌfɔːrs mɑːˈʒɜːr/',
          tip: { vi: '"freight" đọc vần /eɪt/ giống "great"; "majeure" đọc âm Pháp /mɑːˈʒɜːr/ (mah-ZHER).', en: '"Freight" rhymes with "great"; pronounce "majeure" with a soft /ʒ/ (mah-ZHER).' },
          example: 'freight rates · port congestion · force majeure',
        },
      ],
      audioLines: [
        'Red Sea rerouting triggered severe port congestion across Mediterranean transshipment hubs this month.',
        'Within three weeks, spot container freight rates nearly doubled on Asia-to-Europe lanes.',
        'Several carriers declared force majeure, suspending standard transit-time guarantees temporarily.',
        'To protect retail launch dates, our logistics desk moved high-margin SKUs onto sea-air multimodal transport.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin điều phối logistics và hoàn thành 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the logistics briefing and complete all 3 listening quiz questions.' },
      ],
      voicePromptEn: 'When port congestion triggers force majeure and soaring freight rates, multimodal transport keeps high-priority launches on schedule.',
      voicePromptVi: 'Khi tắc nghẽn cảng dẫn tới bất khả kháng và giá cước tăng vọt, vận tải đa phương thức giúp các đơn hàng ưu tiên kịp tiến độ.',
      nextDayTeaser: { vi: 'Ngày 5: Đàm phán hợp đồng nhà cung cấp & Cam kết mức dịch vụ (SLA)!', en: 'Day 5: Negotiating supplier SLAs, penalty clauses & dual-sourcing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe bản tin vận tải quốc tế và chọn câu trả lời chính xác.', en: 'Listen to the international freight update and choose the accurate answer.' },
        items: [
          {
            id: 'w310d4-q1',
            audioText: 'Within three weeks, spot container freight rates nearly doubled on Asia-to-Europe lanes.',
            question: { vi: 'Giá cước container giao ngay tuyến Á–Âu biến động thế nào trong ba tuần?', en: 'What happened to spot container freight rates on Asia-to-Europe lanes?' },
            options: [
              'They dropped by half due to low demand',
              'They remained locked under annual contracts',
              'They nearly doubled within three weeks',
              'They rose by only two percent',
            ],
            correctIndex: 2,
            explanation: { vi: 'Giá cước giao ngay ("spot container freight rates") gần như tăng gấp đôi chỉ trong 3 tuần.', en: 'Spot container freight rates nearly doubled within three weeks.' },
          },
          {
            id: 'w310d4-q2',
            audioText: 'Several carriers declared force majeure, suspending standard transit-time guarantees temporarily.',
            question: { vi: 'Việc các hãng tàu tuyên bố "force majeure" dẫn tới hệ quả gì?', en: 'What did carriers do after declaring force majeure?' },
            options: [
              'They temporarily suspended transit-time guarantees',
              'They refunded 100% of past shipping fees',
              'They opened three new Mediterranean ports',
              'They switched exclusively to rail transport',
            ],
            correctIndex: 0,
            explanation: { vi: 'Các hãng tàu tạm đình chỉ cam kết thời gian giao hàng tiêu chuẩn ("suspending standard transit-time guarantees").', en: 'They temporarily suspended standard transit-time guarantees.' },
          },
          {
            id: 'w310d4-q3',
            audioText: 'To protect retail launch dates, our logistics desk moved high-margin SKUs onto sea-air multimodal transport.',
            question: { vi: 'Bộ phận logistics đã làm gì để bảo vệ lịch ra mắt hàng hóa biên lợi nhuận cao?', en: 'How did the logistics desk protect high-margin launch dates?' },
            options: [
              'By canceling all European retail orders',
              'By shifting those items to sea-air multimodal transport',
              'By waiting two extra months at port',
              'By lowering retail prices before launch',
            ],
            correctIndex: 1,
            explanation: { vi: 'Họ chuyển các mã hàng biên lợi nhuận cao sang vận tải kết hợp biển–hàng không ("sea-air multimodal transport").', en: 'They moved high-margin SKUs onto sea-air multimodal transport.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'supplier-negotiation-sla-clauses',
      title: { vi: 'Đàm phán Hợp đồng Cung ứng & Chia sẻ Rủi ro', en: 'Negotiating Supplier SLAs & Risk-Sharing Clauses' },
      subtitle: { vi: 'service-level agreement, penalty clause, dual-sourcing, demand forecasting', en: 'Draft fair, enforceable commercial terms with vendors' },
      goal: {
        vi: 'Thương lượng các điều khoản cam kết dịch vụ (SLA), điều khoản phạt trễ hạn và cơ chế chia sẻ dự báo nhu cầu với nhà cung cấp.',
        en: 'Negotiate enforceable supplier SLAs, penalty triggers, and collaborative demand forecasting.',
      },
      intro: {
        vi: 'Đàm phán cung ứng chuyên nghiệp không phải là ép giá bằng mọi giá, mà là thiết kế hợp đồng phân chia rủi ro hợp lý để đôi bên cùng giữ vững nguồn hàng khi thị trường biến động.',
        en: 'Mature procurement is not merely squeezing unit price; it is structuring risk-sharing terms so supply stays reliable when markets swing.',
      },
      vocab: [
        { en: 'service-level agreement', ipa: '/ˈsɜːr.vɪs ˌlev.əl əˈɡriː.mənt/', vi: 'thỏa thuận cam kết mức độ dịch vụ (SLA)', example: 'Our service-level agreement requires ninety-eight percent on-time-in-full delivery every quarter.', exampleVi: 'Thỏa thuận mức dịch vụ của chúng tôi yêu cầu tỷ lệ giao đúng hạn và đủ số lượng đạt 98% mỗi quý.' },
        { en: 'penalty clause', ipa: '/ˈpen.əl.t̬i klɔːz/', vi: 'điều khoản phạt vi phạm tiến độ hoặc chất lượng', example: 'Rather than harsh upfront fines, we paired our penalty clause with early-delivery incentives.', exampleVi: 'Thay vì phạt nặng ngay từ đầu, chúng tôi kết hợp điều khoản phạt với cơ chế thưởng giao sớm.' },
        { en: 'dual-sourcing', ipa: '/ˈduː.əl ˈsɔːr.sɪŋ/', vi: 'chiến lược mua hàng song song từ hai nhà cung cấp độc lập', example: 'Splitting volume seventy-thirty under a dual-sourcing model keeps both suppliers competitive.', exampleVi: 'Chia sản lượng theo tỷ lệ 70–30 theo mô hình song nguồn giúp cả hai nhà cung cấp luôn giữ tính cạnh tranh.' },
        { en: 'demand forecasting', ipa: '/dɪˈmænd ˈfɔːr.kæs.tɪŋ/', vi: 'dự báo nhu cầu thị trường để đặt nguyên liệu trước', example: 'Sharing rolling twelve-week demand forecasting cut supplier rush surcharges in half.', exampleVi: 'Chia sẻ dự báo nhu cầu cuốn chiếu 12 tuần đã giảm một nửa phụ phí đơn hàng gấp từ nhà cung cấp.' },
      ],
      patterns: [
        {
          en: 'In exchange for transparent [demand forecasting], we expect a binding [service-level agreement] backed by a clear [penalty clause].',
          vi: 'Đổi lại việc chia sẻ [dự báo nhu cầu] minh bạch, chúng tôi kỳ vọng một [cam kết dịch vụ] ràng buộc đi kèm [điều khoản phạt] rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'clause /klɔːz/ · forecasting /ˈfɔːr.kæs.tɪŋ/',
          ipa: '/klɔːz · ˈfɔːr.kæs.tɪŋ/',
          tip: { vi: 'Đọc "clause" với âm /z/ cuối (khác với "claws" nhưng phát âm giống hệt); nhấn âm đầu FOR trong "forecasting".', en: 'End "clause" with voiced /z/ and stress FOR in "forecasting".' },
          example: 'penalty clause · service-level agreement · demand forecasting',
        },
      ],
      audioLines: [
        'Reliable procurement starts with sharing accurate rolling demand forecasting ninety days ahead.',
        'When suppliers receive clear visibility, they can lock in raw materials without emergency surcharges.',
        'In return, our service-level agreement sets explicit targets for defect rates and delivery windows.',
        'Keeping a thirty-percent dual-sourcing split plus a balanced penalty clause aligns incentives cleanly.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện nói 1 phút đề xuất điều khoản SLA công bằng cho nhà cung cấp mới.', en: 'Listen and record a 1-minute proposal outlining fair SLA and forecasting terms.' },
      ],
      voicePromptEn: 'Sharing rolling demand forecasting lets us enforce a strict service-level agreement while maintaining dual-sourcing flexibility.',
      voicePromptVi: 'Chia sẻ dự báo nhu cầu cuốn chiếu cho phép áp dụng cam kết dịch vụ chặt chẽ trong khi vẫn giữ sự linh hoạt đa nguồn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý sự cố chuỗi cung ứng trong 8 giây!', en: 'Day 6: 8-second Speed Drill on supply chain crisis response!' },
    },
    {
      dayNumber: 6,
      slug: 'week310-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ứng phó Sự cố Chuỗi cung ứng', en: 'Speed Drill: Supply Chain Crisis Response' },
      subtitle: { vi: 'contingency plan, reroute shipments, inventory turnover, upstream disruption', en: 'Communicate operational recovery options in 8 seconds' },
      goal: {
        vi: 'Phản hồi nhanh trong 8 giây trước các tình huống đứt gãy nguồn cung thượng nguồn, chuyển tuyến hàng và tối ưu vòng quay tồn kho.',
        en: 'Deliver decisive 8-second responses on contingency plans, rerouting, and inventory turnover.',
      },
      intro: {
        vi: 'Khi dây chuyền có nguy cơ đứt hàng, ban giám đốc cần nghe phương án hành động ngay lập tức chứ không phải lời giải thích dài dòng. Hãy tập phản xạ với 4 cụm từ và 3 bài Speed Drill.',
        en: 'When assembly lines risk stalling, executives want immediate recovery options, not lengthy excuses. Master 4 crisis terms and run the 8-second Speed Drill.',
      },
      vocab: [
        { en: 'contingency plan', ipa: '/kənˈtɪn.dʒən.si plæn/', vi: 'kế hoạch dự phòng khẩn cấp', example: 'Activating our secondary supplier contingency plan prevented a two-week retail stockout.', exampleVi: 'Kích hoạt kế hoạch dự phòng từ nhà cung cấp thứ hai đã ngăn chặn tình trạng cháy hàng bán lẻ hai tuần.' },
        { en: 'reroute shipments', ipa: '/ˌriːˈruːt ˈʃɪp.mənts/', vi: 'chuyển hướng lộ trình các lô hàng sang cảng/tuyến khác', example: 'We can reroute shipments through southern rail terminals to bypass the congested hub.', exampleVi: 'Chúng ta có thể chuyển hướng lô hàng qua ga đường sắt phía nam để né đầu mối đang tắc nghẽn.' },
        { en: 'inventory turnover', ipa: '/ˈɪn.vən.tɔːr.i ˈtɜːrnˌoʊ.vɚ/', vi: 'vòng quay hàng tồn kho (tốc độ bán hết và nhập mới)', example: 'Boosting inventory turnover freed up cash without compromising shelf availability.', exampleVi: 'Tăng tốc vòng quay hàng tồn kho giúp giải phóng tiền mặt mà vẫn đảm bảo hàng trên kệ.' },
        { en: 'upstream disruption', ipa: '/ˈʌp.striːm dɪsˈrʌp.ʃən/', vi: 'sự gián đoạn ở khâu thượng nguồn (nguyên liệu, linh kiện đầu vào)', example: 'An upstream disruption at a resin plant rippled into packaging delays weeks later.', exampleVi: 'Sự gián đoạn thượng nguồn tại một nhà máy nhựa đã lan sang làm chậm bao bì vài tuần sau đó.' },
      ],
      patterns: [
        {
          en: 'To contain this [upstream disruption], our [contingency plan] will [reroute shipments] while protecting [inventory turnover].',
          vi: 'Để khoanh vùng [sự cố thượng nguồn] này, [kế hoạch dự phòng] sẽ [chuyển hướng lô hàng] mà vẫn bảo vệ [vòng quay tồn kho].',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/ · reroute /ˌriːˈruːt/',
          ipa: '/kənˈtɪn.dʒən.si · ˌriːˈruːt/',
          tip: { vi: 'Nhấn âm TIN trong "contingency" và giữ nguyên âm /uː/ trong "reroute" (ree-ROOT).', en: 'Stress TIN in "contingency" and pronounce "reroute" as ree-ROOT.' },
          example: 'contingency plan · reroute shipments · upstream disruption',
        },
      ],
      audioLines: [
        'Every supply leader keeps a pre-approved contingency plan ready before peak season begins.',
        'When an upstream disruption strikes raw materials, early warning lets teams qualify substitutes fast.',
        'At congested ports, freight desks reroute shipments via regional rail or coastal feeder vessels.',
        'Meanwhile, tracking inventory turnover ensures safety buffers never trap excess cash in slow SKUs.',
      ],
      missionSteps: [
        { vi: 'Trả lời cả 3 tình huống sự cố chuỗi cung ứng trong vòng 8 giây mỗi câu.', en: 'Respond to all 3 supply chain crisis prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'Activating our contingency plan lets us reroute shipments during an upstream disruption without hurting inventory turnover.',
      voicePromptVi: 'Kích hoạt kế hoạch dự phòng giúp ta chuyển hướng lô hàng khi có gián đoạn thượng nguồn mà không làm chậm vòng quay tồn kho.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp đánh giá tuân thủ thương mại & biên lợi nhuận!', en: 'Day 7: Role-play a trade compliance & sourcing review!' },
      speedDrill: [
        {
          id: 'w310-sd1',
          promptEn: 'A port strike just froze three containers of critical components. Give your immediate action plan.',
          promptVi: 'Đình công tại cảng vừa làm kẹt 3 container linh kiện thiết yếu. Nêu phương án xử lý ngay lập tức.',
          sampleAnswerEn: 'We will activate our contingency plan to reroute shipments through an alternate port and air-freight urgent parts.',
          sampleAnswerVi: 'Chúng tôi sẽ kích hoạt kế hoạch dự phòng để chuyển hướng lô hàng qua cảng thay thế và chuyển hàng không cho linh kiện gấp.',
          targetSeconds: 8,
        },
        {
          id: 'w310-sd2',
          promptEn: 'Why did the CFO push back against doubling buffer inventory across every product line?',
          promptVi: 'Tại sao Giám đốc tài chính phản đối việc tăng gấp đôi tồn kho đệm cho mọi dòng sản phẩm?',
          sampleAnswerEn: 'Because excess stock slows inventory turnover and ties up working capital needed elsewhere.',
          sampleAnswerVi: 'Vì tồn kho dư thừa làm chậm vòng quay hàng hóa và giam vốn lưu động cần cho hoạt động khác.',
          targetSeconds: 8,
        },
        {
          id: 'w310-sd3',
          promptEn: 'Why is an ultra-cheap overseas quote sometimes misleading for final profitability?',
          promptVi: 'Tại sao báo giá xưởng nước ngoài siêu rẻ đôi khi gây hiểu lầm về lợi nhuận cuối cùng?',
          sampleAnswerEn: 'Once you add ocean freight, customs clearance, and tariff exposure, total landed cost can be higher than nearshoring.',
          sampleAnswerVi: 'Khi cộng thêm cước biển, thông quan và thuế quan, tổng chi phí về kho có thể cao hơn cả sản xuất cận bờ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week310-roleplay',
      title: { vi: 'Nhập vai: Rà soát Thuế quan, Xuất xứ & Nguồn cung', en: 'Role-Play: Global Trade & Sourcing Review' },
      subtitle: { vi: 'origin certification, margin compression, pass-through pricing, vendor audit', en: 'Lead a 6-turn executive operations review' },
      goal: {
        vi: 'Thực hiện cuộc họp 6 lượt cùng Giám đốc Vận hành (COO) về chứng nhận xuất xứ, co hẹp biên lợi nhuận do thuế quan và kiểm toán nhà cung cấp.',
        en: 'Lead a 6-turn trade review with a COO covering origin compliance, margin compression, and vendor audits.',
      },
      intro: {
        vi: 'Bạn đang họp rà soát chuỗi cung ứng với Carlos Mendez — Giám đốc Vận hành (COO). Thị trường xuất khẩu chính vừa tăng thuế nhập khẩu; hãy đưa ra giải pháp nguồn cung thông minh!',
        en: 'You are in a sourcing review with COO Carlos Mendez after new import tariffs threaten margins. Propose a resilient, compliant path forward.',
      },
      vocab: [
        { en: 'origin certification', ipa: '/ˈɔːr.ə.dʒɪn ˌsɜːr.t̬ə.fəˈkeɪ.ʃən/', vi: 'chứng nhận xuất xứ hàng hóa (C/O)', example: 'Digital origin certification cut customs audit delays across our ASEAN shipments.', exampleVi: 'Chứng nhận xuất xứ điện tử đã giảm tình trạng chậm kiểm tra hải quan trên các lô hàng ASEAN.' },
        { en: 'margin compression', ipa: '/ˈmɑːr.dʒɪn kəmˈpreʃ.ən/', vi: 'sự co hẹp biên lợi nhuận', example: 'Absorbing higher freight surcharges caused noticeable margin compression in Q3.', exampleVi: 'Việc tự gánh phụ phí cước tàu tăng cao đã gây co hẹp biên lợi nhuận rõ rệt trong quý 3.' },
        { en: 'pass-through pricing', ipa: '/ˈpæs.θruː ˈpraɪ.sɪŋ/', vi: 'cơ chế chuyển phần chi phí tăng thêm vào giá bán', example: 'Retailers resisted full pass-through pricing, forcing us to split tariff costs internally.', exampleVi: 'Các nhà bán lẻ phản đối việc đẩy toàn bộ chi phí vào giá bán, buộc chúng tôi phải chia sẻ một phần chi phí thuế.' },
        { en: 'vendor audit', ipa: '/ˈven.dɚ ˈɔː.dɪt/', vi: 'cuộc kiểm toán đánh giá năng lực và tuân thủ của nhà cung cấp', example: 'Every new backup factory must pass an on-site quality and labor vendor audit.', exampleVi: 'Mỗi nhà máy dự phòng mới đều phải vượt qua cuộc kiểm toán chất lượng và lao động tại chỗ.' },
      ],
      patterns: [
        {
          en: 'To prevent [margin compression] without relying solely on [pass-through pricing], we should expedite our [vendor audit] and [origin certification].',
          vi: 'Để ngăn [co hẹp biên lợi nhuận] mà không phụ thuộc hoàn toàn vào [tăng giá chuyển chi phí], ta nên đẩy nhanh [kiểm toán nhà cung cấp] và [chứng nhận xuất xứ].',
        },
      ],
      pronunciation: [
        {
          sound: 'compression /kəmˈpreʃ.ən/ · audit /ˈɔː.dɪt/',
          ipa: '/kəmˈpreʃ.ən · ˈɔː.dɪt/',
          tip: { vi: 'Nhấn âm PRESH trong "compression" và AW trong "audit" (AW-dit).', en: 'Stress PRESH in "compression" and AW in "audit".' },
          example: 'margin compression · vendor audit · origin certification',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Carlos', text: 'New ten-percent duties just hit our main product line. How severe is our tariff exposure?' },
        { speaker: 'B', speakerLabel: 'Director', text: 'If we stay on single-source dependency, total landed cost jumps eight percent and drives sharp margin compression.' },
        { speaker: 'A', speakerLabel: 'Carlos', text: 'Can we rely on pass-through pricing with major retail chains this quarter?' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Only partially—buyers are pushy, so diversified sourcing into a duty-free hub is far safer.' },
        { speaker: 'A', speakerLabel: 'Carlos', text: 'How fast can we qualify the backup plant without stalling customs clearance?' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Our vendor audit finishes Friday, and pre-filed origin certification will lock in zero-duty access next month.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại mẫu và hoàn thành 6 lượt nhập vai họp điều hành cùng Carlos.', en: 'Listen to the 2-speaker briefing and complete the 6-turn review with Carlos.' },
      ],
      voicePromptEn: 'Completing the vendor audit and origin certification stops margin compression without risking full pass-through pricing.',
      voicePromptVi: 'Hoàn tất kiểm toán nhà cung cấp và chứng nhận xuất xứ giúp chặn co hẹp biên lợi nhuận mà không mạo hiểm đẩy hết chi phí vào giá bán.',
      nextDayTeaser: { vi: 'Tuần 311: Mô hình Kinh doanh Số, Hiệu ứng Mạng & Kinh tế Nền tảng!', en: 'Week 311: Digital Business Models & Platform Economics!' },
      rolePlay: {
        scenario: { vi: 'Họp đánh giá rủi ro thương mại và nguồn cung cùng COO Carlos Mendez.', en: 'Global trade compliance and sourcing review with COO Carlos Mendez.' },
        partnerName: 'Carlos Mendez (COO)',
        learnerRole: 'Giám đốc Chuỗi cung ứng (Supply Chain Director)',
        lines: [
          { speaker: 'partner', en: 'With new import duties taking effect next quarter, how exposed is our flagship hardware line?', vi: 'Với thuế nhập khẩu mới có hiệu lực quý tới, dòng phần cứng chủ lực của mình chịu rủi ro thế nào?' },
          { speaker: 'learner', en: 'Our tariff exposure is high due to single-source dependency, which drives steep margin compression on landed cost.', vi: 'Mức chịu thuế khá cao do phụ thuộc đơn nguồn, gây co hẹp biên lợi nhuận mạnh tính trên tổng chi phí về kho.', hint: { vi: 'Dùng "tariff exposure", "single-source dependency", "margin compression", "landed cost".', en: 'Use "tariff exposure", "single-source dependency", "margin compression", and "landed cost".' } },
          { speaker: 'partner', en: 'Could we simply use pass-through pricing to offset the duty with our European distributors?', vi: 'Mình có thể đơn giản áp dụng cơ chế tăng giá chuyển chi phí sang các nhà phân phối châu Âu không?' },
          { speaker: 'learner', en: 'Full pass-through pricing risks losing shelf space, so we need diversified sourcing and nearshoring options.', vi: 'Đẩy hết chi phí vào giá bán có nguy cơ mất kệ hàng, nên ta cần đa dạng hóa nguồn cung và phương án cận bờ.', hint: { vi: 'Dùng "pass-through pricing", "diversified sourcing", "nearshoring".', en: 'Use "pass-through pricing", "diversified sourcing", and "nearshoring".' } },
          { speaker: 'partner', en: 'Makes sense. What stands between us and shifting thirty percent of volume to the backup plant?', vi: 'Hợp lý đấy. Điều gì còn cản trở việc chuyển 30% sản lượng sang nhà máy dự phòng?' },
          { speaker: 'learner', en: 'We just need to pass the on-site vendor audit and secure origin certification to guarantee smooth customs clearance.', vi: 'Chúng ta chỉ cần hoàn tất kiểm toán nhà cung cấp tại chỗ và lấy chứng nhận xuất xứ để đảm bảo thông quan trơn tru.', hint: { vi: 'Kết hợp "vendor audit", "origin certification", "customs clearance".', en: 'Use "vendor audit", "origin certification", and "customs clearance".' } },
        ],
      },
    },
  ],
});

const WEEK_311 = buildWeekLessons({
  weekNumber: 311,
  level: 'Level B2→C1',
  weekTitleVi: 'Mô hình kinh doanh số & Kinh tế nền tảng',
  weekTitleEn: 'Digital Business Models & Platform Economics',
  days: [
    {
      dayNumber: 1,
      slug: 'network-effects-two-sided-markets',
      title: { vi: 'Hiệu ứng Mạng & Thị trường Hai phía (Two-Sided Markets)', en: 'Network Effects & Two-Sided Marketplaces' },
      subtitle: { vi: 'network effects, two-sided marketplace, critical mass, switching cost', en: 'Explain why leading digital platforms become so hard to displace' },
      goal: {
        vi: 'Phân tích cơ chế tự củng cố của hiệu ứng mạng, thị trường hai phía, khối lượng tới hạn (critical mass) và chi phí chuyển đổi nền tảng.',
        en: 'Explain direct and cross-side network effects, critical mass, and high switching costs with C1 precision.',
      },
      intro: {
        vi: 'Vì sao một sàn giao dịch hay ứng dụng đặt xe càng đông người dùng lại càng khó bị đánh bại? Hôm nay bạn làm chủ các khái niệm cốt lõi của kinh tế nền tảng số.',
        en: 'Why do digital marketplaces grow stronger as more buyers and sellers join? Today you master the core dynamics of platform economics.',
      },
      vocab: [
        { en: 'network effects', ipa: '/ˈnet.wɜːrk ɪˈfekts/', vi: 'hiệu ứng mạng (giá trị sản phẩm tăng lên khi có thêm người dùng)', example: 'Cross-side network effects mean every new merchant makes the app more valuable to shoppers.', exampleVi: 'Hiệu ứng mạng chéo nghĩa là mỗi người bán mới đều làm ứng dụng trở nên giá trị hơn với người mua.' },
        { en: 'two-sided marketplace', ipa: '/ˌtuːˈsaɪ.dɪd ˈmɑːr.kɪt.pleɪs/', vi: 'sàn giao dịch hai phía (kết nối trực tiếp người mua và người bán)', example: 'Operating a two-sided marketplace requires balancing incentives for both drivers and riders.', exampleVi: 'Vận hành sàn giao dịch hai phía đòi hỏi cân bằng động lực cho cả tài xế lẫn hành khách.' },
        { en: 'critical mass', ipa: '/ˈkrɪt̬.ɪ.kəl mæs/', vi: 'khối lượng tới hạn (ngưỡng quy mô đủ lớn để nền tảng tự tăng trưởng)', example: 'Once local supply reached critical mass, pickup wait times dropped below four minutes.', exampleVi: 'Khi nguồn cung địa phương đạt ngưỡng tới hạn, thời gian chờ đón khách giảm xuống dưới bốn phút.' },
        { en: 'switching cost', ipa: '/ˈswɪtʃ.ɪŋ kɔːst/', vi: 'chi phí chuyển đổi sang nền tảng khác (tiền bạc, dữ liệu, thói quen)', example: 'Saved order histories and payment tokens raise the switching cost for repeat buyers.', exampleVi: 'Lịch sử đơn hàng và thông tin thẻ lưu sẵn làm tăng chi phí chuyển đổi đối với người mua quay lại.' },
      ],
      patterns: [
        {
          en: 'Once a [two-sided marketplace] hits [critical mass], compounding [network effects] lock in users through a high [switching cost].',
          vi: 'Một khi [sàn hai phía] đạt [khối lượng tới hạn], [hiệu ứng mạng] cộng hưởng sẽ giữ chân người dùng nhờ [chi phí chuyển đổi] cao.',
        },
      ],
      pronunciation: [
        {
          sound: 'critical mass /ˈkrɪt̬.ɪ.kəl mæs/ · marketplace /ˈmɑːr.kɪt.pleɪs/',
          ipa: '/ˈkrɪt̬.ɪ.kəl mæs · ˈmɑːr.kɪt.pleɪs/',
          tip: { vi: 'Đọc nhẹ âm "t" giữa trong "critical" kiểu Mỹ (/ˈkrɪt̬.ɪ.kəl/) và giữ âm /s/ cuối ở "marketplace".', en: 'Flap the middle "t" in US "critical" and keep the crisp /s/ at the end of "marketplace".' },
          example: 'network effects · two-sided marketplace · critical mass',
        },
      ],
      audioLines: [
        'Unlike traditional pipelines, a two-sided marketplace creates value by connecting independent buyers and sellers.',
        'At launch, platforms struggle until active listings reach critical mass in a focused city or niche.',
        'Beyond that threshold, cross-side network effects lower customer acquisition costs organically.',
        'Integrated reviews, workflows, and wallets then raise the switching cost against hungry rivals.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và giải thích vì sao "switching cost" giúp bảo vệ biên lợi nhuận nền tảng.', en: 'Shadow all 4 lines and explain aloud how switching costs protect platform margins.' },
      ],
      voicePromptEn: 'Reaching critical mass ignites cross-side network effects, giving a two-sided marketplace a durable switching cost.',
      voicePromptVi: 'Đạt ngưỡng tới hạn sẽ kích hoạt hiệu ứng mạng chéo, tạo cho sàn hai phía một rào cản chuyển đổi bền vững.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân tích mô hình SaaS, Freemium & Giữ chân doanh thu ròng!', en: 'Day 2: Listening to SaaS monetization, freemium & net dollar retention!' },
    },
    {
      dayNumber: 2,
      slug: 'saas-recurring-revenue-monetization',
      title: { vi: 'Mô hình SaaS, Freemium & Giữ chân Doanh thu Ròng', en: 'SaaS Recurring Revenue & Tiered Monetization' },
      subtitle: { vi: 'recurring revenue, freemium conversion, tiered pricing, net dollar retention', en: 'Decode software business health in the listening quiz' },
      goal: {
        vi: 'Nghe hiểu và phân tích các động lực tăng trưởng của phần mềm SaaS: doanh thu định kỳ, chuyển đổi từ miễn phí lên trả phí và chỉ số NDR.',
        en: 'Analyze SaaS monetization levers including freemium funnels, tiered pricing, and net dollar retention.',
      },
      intro: {
        vi: 'Giá trị của một công ty phần mềm SaaS nằm ở tính dự báo được của dòng doanh thu định kỳ và khả năng khách hàng cũ chi tiêu nhiều hơn qua từng năm. Hôm nay bạn luyện nghe và làm Listening Quiz.',
        en: 'SaaS valuations hinge on predictable recurring revenue and expanding spend from existing customers. Today you listen to a SaaS revenue breakdown and take a 3-item quiz.',
      },
      vocab: [
        { en: 'recurring revenue', ipa: '/rɪˈkɜːr.ɪŋ ˈrev.ə.nuː/', vi: 'doanh thu định kỳ lặp lại (ARR / MRR)', example: 'Predictable annual recurring revenue lets software firms invest confidently in R&D.', exampleVi: 'Doanh thu định kỳ hàng năm dễ dự báo giúp các hãng phần mềm tự tin đầu tư cho R&D.' },
        { en: 'freemium conversion', ipa: '/ˈfriː.mi.əm kənˈvɜːr.ʒən/', vi: 'tỷ lệ chuyển đổi từ bản miễn phí sang bản trả phí', example: 'Limiting team storage nudged freemium conversion from two percent up to five.', exampleVi: 'Giới hạn dung lượng nhóm đã thúc đẩy tỷ lệ chuyển đổi từ miễn phí lên trả phí từ 2% lên 5%.' },
        { en: 'tiered pricing', ipa: '/tɪrd ˈpraɪ.sɪŋ/', vi: 'định giá theo nhiều phân tầng tính năng / quy mô', example: 'Well-structured tiered pricing captures higher willingness to pay from enterprise teams.', exampleVi: 'Chính sách giá phân tầng hợp lý giúp thu trọn mức sẵn sàng chi trả cao hơn từ các nhóm doanh nghiệp lớn.' },
        { en: 'net dollar retention', ipa: '/net ˈdɑː.lɚ rɪˈten.ʃən/', vi: 'tỷ lệ giữ chân doanh thu ròng (NDR — tính cả nâng cấp trừ hủy gói)', example: 'Net dollar retention of 118 percent means existing cohorts grow even with zero new sales.', exampleVi: 'Tỷ lệ giữ chân doanh thu ròng 118% nghĩa là nhóm khách hàng cũ vẫn tăng chi tiêu ngay cả khi không có khách mới.' },
      ],
      patterns: [
        {
          en: 'Combining [freemium conversion] with usage-based [tiered pricing] drove [net dollar retention] above 115 percent on our [recurring revenue].',
          vi: 'Kết hợp [chuyển đổi freemium] với [giá phân tầng] theo mức sử dụng đã đẩy [giữ chân doanh thu ròng] vượt 115% trên nền [doanh thu định kỳ].',
        },
      ],
      pronunciation: [
        {
          sound: 'recurring /rɪˈkɜːr.ɪŋ/ · tiered /tɪrd/',
          ipa: '/rɪˈkɜːr.ɪŋ · tɪrd/',
          tip: { vi: 'Nhấn âm KUR trong "recurring" (rɪ-KUR-ing) và đọc "tiered" 1 âm tiết giống "teared" (/tɪrd/).', en: 'Stress KUR in "recurring" and pronounce "tiered" as one syllable (/tɪrd/).' },
          example: 'recurring revenue · tiered pricing · net dollar retention',
        },
      ],
      audioLines: [
        'Software investors prize recurring revenue because multi-year subscriptions smooth out seasonal dips.',
        'At the top of the funnel, our free tier serves as an efficient lead engine for freemium conversion.',
        'Once teams outgrow basic limits, tiered pricing guides them smoothly into paid enterprise plans.',
        'Thanks to seat expansion, net dollar retention reached one hundred fifteen percent last year.',
      ],
      missionSteps: [
        { vi: 'Nghe bài phân tích mô hình SaaS và trả lời 3 câu Listening Quiz.', en: 'Listen to the SaaS revenue model track and complete all 3 quiz items.' },
      ],
      voicePromptEn: 'Smart tiered pricing and steady freemium conversion push net dollar retention well above 100 percent of recurring revenue.',
      voicePromptVi: 'Chính sách giá phân tầng hợp lý và chuyển đổi freemium ổn định giúp tỷ lệ giữ chân doanh thu ròng vượt xa mức 100%.',
      nextDayTeaser: { vi: 'Ngày 3: Bài toán "Con gà – Quả trứng" (Cold Start), Take Rate & Chống giao dịch ngoài sàn!', en: 'Day 3: Cold-start problem, marketplace take rates & disintermediation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe phần trình bày về chỉ số kinh doanh SaaS và chọn đáp án đúng.', en: 'Listen to the SaaS business model briefing and choose the correct answer.' },
        items: [
          {
            id: 'w311d2-q1',
            audioText: 'Software investors prize recurring revenue because multi-year subscriptions smooth out seasonal dips.',
            question: { vi: 'Vì sao nhà đầu tư phần mềm đánh giá cao doanh thu định kỳ (recurring revenue)?', en: 'Why do software investors prize recurring revenue?' },
            options: [
              'It eliminates the need for customer support',
              'Multi-year subscriptions smooth out seasonal revenue dips',
              'It guarantees zero competition in the sector',
              'It avoids paying corporate income taxes',
            ],
            correctIndex: 1,
            explanation: { vi: 'Các gói thuê bao nhiều năm giúp san phẳng biến động doanh thu theo mùa ("smooth out seasonal dips").', en: 'Multi-year subscriptions make revenue predictable and smooth out seasonal dips.' },
          },
          {
            id: 'w311d2-q2',
            audioText: 'Once teams outgrow basic limits, tiered pricing guides them smoothly into paid enterprise plans.',
            question: { vi: 'Vai trò của chính sách giá phân tầng (tiered pricing) là gì?', en: 'What role does tiered pricing play in the funnel?' },
            options: [
              'It removes the free version completely on day one',
              'It guides growing teams into higher-value paid plans',
              'It forces all customers to pay the exact same flat fee',
              'It delays billing until the end of the third year',
            ],
            correctIndex: 1,
            explanation: { vi: 'Giá phân tầng dẫn dắt các nhóm có nhu cầu lớn dần chuyển lên các gói doanh nghiệp trả phí.', en: 'It guides growing teams smoothly into paid enterprise plans.' },
          },
          {
            id: 'w311d2-q3',
            audioText: 'Thanks to seat expansion, net dollar retention reached one hundred fifteen percent last year.',
            question: { vi: 'Chỉ số giữ chân doanh thu ròng (NDR) năm ngoái đạt bao nhiêu?', en: 'What was last year’s net dollar retention?' },
            options: [
              '85 percent',
              '100 percent',
              '115 percent',
              '150 percent',
            ],
            correctIndex: 2,
            explanation: { vi: 'Nhờ khách hàng mua thêm tài khoản ("seat expansion"), NDR đạt 115%.', en: 'Net dollar retention reached 115% thanks to seat expansion.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'take-rate-liquidity-cold-start',
      title: { vi: 'Bài toán Khởi động Lạnh, Thanh khoản Sàn & Take Rate', en: 'Cold-Start Problem, Liquidity & Platform Take Rates' },
      subtitle: { vi: 'cold-start problem, take rate, marketplace liquidity, disintermediation', en: 'Diagnose why marketplaces fail or thrive early on' },
      goal: {
        vi: 'Trình bày cách giải bài toán "con gà – quả trứng" (cold-start), tối ưu tỷ lệ phí sàn (take rate) và ngăn người dùng né sàn giao dịch ngoài (disintermediation).',
        en: 'Explain how platforms solve the cold-start dilemma, calibrate take rates, and curb disintermediation.',
      },
      intro: {
        vi: 'Không có người bán thì không ai vào mua; không có người mua thì chẳng ai đăng bán! Hôm nay bạn học các thuật ngữ sắc bén nhất về vận hành sàn giao dịch số.',
        en: 'No buyers join without sellers, and no sellers list without buyers. Today you master the sharpest vocabulary of marketplace operations.',
      },
      vocab: [
        { en: 'cold-start problem', ipa: '/ˈkoʊld.stɑːrt ˈprɑːb.ləm/', vi: 'bài toán khởi động lạnh (chưa có người dùng cả hai phía khi mới mở)', example: 'We solved the cold-start problem by launching a single-player scheduling tool for clinics first.', exampleVi: 'Chúng tôi giải bài toán khởi động lạnh bằng cách ra mắt công cụ đặt lịch dùng độc lập cho phòng khám trước.' },
        { en: 'take rate', ipa: '/ˈteɪk reɪt/', vi: 'tỷ lệ hoa hồng / phí nền tảng trích từ tổng giá trị giao dịch (GMV)', example: 'Charging a twelve-percent take rate works only if the platform handles escrow and dispute resolution.', exampleVi: 'Thu phí sàn 12% chỉ khả thi nếu nền tảng đảm nhận giữ tiền đảm bảo và giải quyết tranh chấp.' },
        { en: 'marketplace liquidity', ipa: '/ˈmɑːr.kɪt.pleɪs lɪˈkwɪd.ə.t̬i/', vi: 'tính thanh khoản của sàn (tốc độ khớp lệnh mua–bán thành công)', example: 'High marketplace liquidity means listed apartments receive qualified inquiries within twenty-four hours.', exampleVi: 'Thanh khoản sàn cao nghĩa là căn hộ vừa đăng đã nhận được yêu cầu phù hợp trong vòng 24 giờ.' },
        { en: 'disintermediation', ipa: '/ˌdɪs.ɪn.tɚˌmiː.diˈeɪ.ʃən/', vi: 'hiện tượng né sàn / bỏ qua trung gian để tự giao dịch ngoài', example: 'Excessive platform fees often trigger disintermediation once buyer and seller trust each other.', exampleVi: 'Phí nền tảng quá cao thường dẫn tới hiện tượng né sàn ngay khi người mua và người bán đã quen mặt nhau.' },
      ],
      patterns: [
        {
          en: 'To prevent [disintermediation] at a higher [take rate], platforms must keep boosting [marketplace liquidity] past the [cold-start problem].',
          vi: 'Để ngăn [hiện tượng né sàn] ở mức [phí sàn] cao hơn, nền tảng phải liên tục nâng [thanh khoản sàn] vượt qua [bài toán khởi động lạnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'disintermediation /ˌdɪs.ɪn.tɚˌmiː.diˈeɪ.ʃən/ · liquidity /lɪˈkwɪd.ə.t̬i/',
          ipa: '/ˌdɪs.ɪn.tɚˌmiː.diˈeɪ.ʃən · lɪˈkwɪd.ə.t̬i/',
          tip: { vi: 'Chia nhỏ "dis-in-ter-mee-dee-AY-shun", nhấn mạnh âm AY; nhấn KWID trong "liquidity".', en: 'Chunk "dis-in-ter-me-di-A-tion" cleanly, stressing AY, and stress KWID in "liquidity".' },
          example: 'disintermediation · marketplace liquidity · take rate',
        },
      ],
      audioLines: [
        'Every marketplace faces the cold-start problem before either side of the market shows up.',
        'Targeting one tight geography or category builds marketplace liquidity far faster than going national.',
        'Meanwhile, your take rate must match the real value you add—never tax transactions lazily.',
        'If fees feel extractive, repeat partners slip into disintermediation and settle invoices off-platform.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu 1 cách giữ người dùng không giao dịch ngoài sàn (disintermediation).', en: 'Listen and state 1 practical tactic to prevent marketplace disintermediation.' },
      ],
      voicePromptEn: 'Focusing on a tight niche solves the cold-start problem, lifts marketplace liquidity, and justifies our take rate without disintermediation.',
      voicePromptVi: 'Tập trung vào một ngách hẹp giúp giải bài toán khởi động lạnh, tăng thanh khoản sàn và giữ mức phí sàn mà không bị né sàn.',
      nextDayTeaser: { vi: 'Ngày 4: Quản trị nền tảng, Thuật toán đề xuất & Rủi ro chống độc quyền!', en: 'Day 4: Platform governance, algorithmic curation & antitrust scrutiny!' },
    },
    {
      dayNumber: 4,
      slug: 'platform-governance-trust-antitrust',
      title: { vi: 'Quản trị Nền tảng, Thuật toán & Kiểm soát Độc quyền', en: 'Platform Governance, Curation & Antitrust Scrutiny' },
      subtitle: { vi: 'algorithmic curation, platform governance, antitrust scrutiny, walled garden', en: 'Debate trust, fairness, and regulation in tech ecosystems' },
      goal: {
        vi: 'Tranh luận cân bằng về vai trò của thuật toán đề xuất, quản trị niềm tin nền tảng, hệ sinh thái khép kín (walled garden) và giám sát chống độc quyền.',
        en: 'Debate algorithmic ranking, trust governance, walled gardens, and regulatory antitrust pressure.',
      },
      intro: {
        vi: 'Khi nền tảng đủ lớn để định đoạt ai được hiển thị và ai bị ẩn đi, các cơ quan quản lý sẽ vào cuộc. Hôm nay bạn luyện từ vựng C1 để bàn luận sâu về chính sách công nghệ.',
        en: 'Once platforms control who gets discovered and how payments flow, regulators step in. Today you master the language of platform governance and antitrust.',
      },
      vocab: [
        { en: 'algorithmic curation', ipa: '/ˌæl.ɡəˈrɪð.mɪk kjʊˈreɪ.ʃən/', vi: 'sự chọn lọc và sắp xếp hiển thị nội dung/sản phẩm bằng thuật toán', example: 'Algorithmic curation determines which independent creators surface in millions of daily feeds.', exampleVi: 'Thuật toán sắp xếp hiển thị quyết định những nhà sáng tạo độc lập nào xuất hiện trước hàng triệu bảng tin mỗi ngày.' },
        { en: 'platform governance', ipa: '/ˈplæt.fɔːrm ˈɡʌv.ɚ.nəns/', vi: 'quản trị quy tắc vận hành và niềm tin trên nền tảng', example: 'Consistent platform governance against counterfeit listings protects long-term buyer trust.', exampleVi: 'Quản trị nền tảng nhất quán chống hàng giả giúp bảo vệ niềm tin dài hạn của người mua.' },
        { en: 'walled garden', ipa: '/wɔːld ˈɡɑːr.dən/', vi: 'hệ sinh thái khép kín (kiểm soát chặt dữ liệu và ứng dụng bên trong)', example: 'Critics argue that closed app stores operate as a walled garden restricting payment choice.', exampleVi: 'Giới phê bình cho rằng các kho ứng dụng đóng đang vận hành như một hệ sinh thái khép kín hạn chế lựa chọn thanh toán.' },
        { en: 'antitrust scrutiny', ipa: '/ˌæn.tiˈtrʌst ˈskruː.t̬ə.ni/', vi: 'sự giám sát điều tra chống độc quyền từ cơ quan quản lý', example: 'Favoring in-house retail brands over third-party sellers drew fierce antitrust scrutiny.', exampleVi: 'Việc ưu tiên nhãn hàng nội bộ hơn người bán bên thứ ba đã kéo theo sự soi xét chống độc quyền gay gắt.' },
      ],
      patterns: [
        {
          en: 'Tight [platform governance] and [algorithmic curation] boost quality, yet operating as a [walled garden] invites [antitrust scrutiny].',
          vi: '[Quản trị nền tảng] chặt chẽ và [thuật toán chọn lọc] giúp nâng chất lượng, nhưng vận hành như một [hệ sinh thái khép kín] dễ kéo theo [giám sát chống độc quyền].',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithmic /ˌæl.ɡəˈrɪð.mɪk/ · scrutiny /ˈskruː.t̬ə.ni/',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk · ˈskruː.t̬ə.ni/',
          tip: { vi: 'Nhấn âm RITH (âm /ð/ hữu thanh) trong "algorithmic" và SKROO trong "scrutiny".', en: 'Stress RITH (voiced /ð/) in "algorithmic" and SKROO in "scrutiny".' },
          example: 'algorithmic curation · antitrust scrutiny · walled garden',
        },
      ],
      audioLines: [
        'At scale, marketplace operators act like private regulators through their platform governance rules.',
        'Effective algorithmic curation rewards reliable sellers while filtering out spam and fake reviews.',
        'However, locking users inside a strict walled garden often triggers pushback from merchants and developers.',
        'Regulators now apply intense antitrust scrutiny whenever platforms self-preference their own products.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và nêu quan điểm 2 câu về ranh giới giữa bảo vệ người dùng và độc quyền nền tảng.', en: 'Listen and state a 2-sentence balanced view on user protection versus walled-garden monopoly.' },
      ],
      voicePromptEn: 'Strong platform governance and fair algorithmic curation build trust, whereas a closed walled garden risks antitrust scrutiny.',
      voicePromptVi: 'Quản trị nền tảng chặt chẽ và thuật toán công bằng tạo dựng niềm tin, còn hệ sinh thái khép kín dễ đối mặt giám sát chống độc quyền.',
      nextDayTeaser: { vi: 'Ngày 5: Phân tích khả năng mở rộng (Scalability) & Bánh đà tăng trưởng (Flywheel)!', en: 'Day 5: Pitching zero marginal cost & platform flywheels!' },
    },
    {
      dayNumber: 5,
      slug: 'evaluating-digital-unit-scalability',
      title: { vi: 'Khả năng Mở rộng Số, Chi phí Biên & Bánh đà Tăng trưởng', en: 'Digital Scalability, Marginal Cost & Flywheels' },
      subtitle: { vi: 'zero marginal cost, flywheel effect, monetization lever, gross margin', en: 'Explain how digital platforms compound operating leverage' },
      goal: {
        vi: 'Trình bày logic tăng trưởng của mô hình số thông qua chi phí biên tiệm cận bằng không, hiệu ứng bánh đà và các đòn bẩy kiếm tiền mới.',
        en: 'Articulate digital operating leverage, flywheel momentum, and secondary monetization levers clearly.',
      },
      intro: {
        vi: 'Lý do định giá công ty số cao hơn doanh nghiệp truyền thống nằm ở đòn bẩy vận hành: thêm một triệu người dùng mà chi phí biên gần như bằng không. Hôm nay bạn ghép toàn bộ bức tranh tăng trưởng số.',
        en: 'Digital models command premium multiples because serving the millionth user costs almost nothing extra. Today you master the language of digital scalability.',
      },
      vocab: [
        { en: 'zero marginal cost', ipa: '/ˈzɪr.oʊ ˈmɑːr.dʒɪ.nəl kɔːst/', vi: 'chi phí biên gần bằng không (nhân bản phần mềm không tốn thêm chi phí sản xuất)', example: 'Software licenses scale at near zero marginal cost once core engineering is complete.', exampleVi: 'Bản quyền phần mềm mở rộng với chi phí biên gần bằng không sau khi hoàn tất phần kỹ thuật cốt lõi.' },
        { en: 'flywheel effect', ipa: '/ˈflaɪ.wiːl ɪˈfekt/', vi: 'hiệu ứng bánh đà (các vòng lặp tăng trưởng tự đẩy nhau quay nhanh hơn)', example: 'Lower prices drive more traffic, drawing more vendors in a self-reinforcing flywheel effect.', exampleVi: 'Giá tốt thu hút thêm lượng truy cập, kéo thêm nhiều nhà bán vào một hiệu ứng bánh đà tự củng cố.' },
        { en: 'monetization lever', ipa: '/ˌmɑː.nə.təˈzeɪ.ʃən ˈlev.ɚ/', vi: 'đòn bẩy tạo doanh thu / kiếm tiền mới', example: 'Sponsored search ads became a high-margin monetization lever layered onto core bookings.', exampleVi: 'Quảng cáo tìm kiếm tài trợ trở thành đòn bẩy kiếm tiền biên lợi nhuận cao gắn thêm vào lượt đặt dịch vụ.' },
        { en: 'gross margin', ipa: '/ɡroʊs ˈmɑːr.dʒɪn/', vi: 'biên lợi nhuận gộp (doanh thu trừ giá vốn trực tiếp)', example: 'Cloud optimization lifted SaaS gross margin from seventy-two percent to eighty-one percent.', exampleVi: 'Tối ưu hạ tầng đám mây đã nâng biên lợi nhuận gộp SaaS từ 72% lên 81%.' },
      ],
      patterns: [
        {
          en: 'Because digital delivery runs at near [zero marginal cost], adding a new [monetization lever] expands [gross margin] and spins the [flywheel effect].',
          vi: 'Vì phân phối số vận hành với [chi phí biên gần bằng không], việc thêm [đòn bẩy kiếm tiền] mới giúp mở rộng [biên lợi nhuận gộp] và đẩy nhanh [hiệu ứng bánh đà].',
        },
      ],
      pronunciation: [
        {
          sound: 'marginal /ˈmɑːr.dʒɪ.nəl/ · monetization /ˌmɑː.nə.təˈzeɪ.ʃən/',
          ipa: '/ˈmɑːr.dʒɪ.nəl · ˌmɑː.nə.təˈzeɪ.ʃən/',
          tip: { vi: 'Nhấn âm MAR trong "marginal" và ZAY trong "monetization".', en: 'Stress MAR in "marginal" and ZAY in "monetization".' },
          example: 'zero marginal cost · monetization lever · flywheel effect',
        },
      ],
      audioLines: [
        'Digital platforms achieve remarkable operating leverage because software scales at near zero marginal cost.',
        'As user density builds, each transaction feeds a compounding flywheel effect across the ecosystem.',
        'Once engagement stabilizes, leadership can introduce a secondary monetization lever such as embedded fintech.',
        'Those software-driven revenue streams steadily push overall gross margin toward eighty percent.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và tự thuyết trình 1 phút về hiệu ứng bánh đà của một nền tảng số bạn quen thuộc.', en: 'Listen and deliver a 1-minute talk explaining the flywheel of a digital platform you know.' },
      ],
      voicePromptEn: 'Near zero marginal cost allows each new monetization lever to expand gross margin and accelerate our flywheel effect.',
      voicePromptVi: 'Chi phí biên gần bằng không cho phép mỗi đòn bẩy kiếm tiền mới mở rộng biên lợi nhuận gộp và tăng tốc hiệu ứng bánh đà.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chiến lược nền tảng số trong 8 giây!', en: 'Day 6: 8-second Speed Drill on platform strategy!' },
    },
    {
      dayNumber: 6,
      slug: 'week311-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chiến lược Nền tảng dưới Kính lúp', en: 'Speed Drill: Platform Strategy Under Scrutiny' },
      subtitle: { vi: 'multi-homing, winner-take-most, ecosystem lock-in, data flywheel', en: 'Defend digital moat mechanics in 8 seconds' },
      goal: {
        vi: 'Trả lời tức thì các câu hỏi phản biện về việc người dùng dùng nhiều app song song (multi-homing), động lực thắng áp đảo và bánh đà dữ liệu.',
        en: 'Respond incisively in 8 seconds to strategic questions on multi-homing, winner-take-most dynamics, and data moats.',
      },
      intro: {
        vi: 'Đối thủ có dễ lấy mất tài xế hoặc người bán khi họ cài cả hai ứng dụng cùng lúc không? Hôm nay bạn làm chủ 4 khái niệm chiến lược nâng cao và hoàn thành bài Speed Drill 8 giây.',
        en: 'What stops drivers or merchants from using two competing apps simultaneously? Lock in 4 advanced platform concepts and run the 8-second Speed Drill.',
      },
      vocab: [
        { en: 'multi-homing', ipa: '/ˌmʌl.tiˈhoʊ.mɪŋ/', vi: 'hiện tượng người dùng/nhà bán dùng song song nhiều nền tảng cạnh tranh', example: 'Drivers multi-homing across three ride apps weaken pricing power for any single platform.', exampleVi: 'Việc tài xế bật song song ba ứng dụng gọi xe làm suy yếu quyền định giá của từng nền tảng đơn lẻ.' },
        { en: 'winner-take-most', ipa: '/ˈwɪn.ɚ teɪk moʊst/', vi: 'thị trường người dẫn đầu chiếm phần lớn thị phần', example: 'Local search exhibits winner-take-most economics because users rarely scroll past the top hub.', exampleVi: 'Tìm kiếm địa phương có tính chất người thắng chiếm đa số vì người dùng hiếm khi tìm sang đầu mối thứ hai.' },
        { en: 'ecosystem lock-in', ipa: '/ˈiː.koʊ.sɪs.təm ˈlɑːk.ɪn/', vi: 'sự gắn chặt người dùng vào hệ sinh thái tích hợp', example: 'Bundling cloud storage with hardware backups creates powerful ecosystem lock-in.', exampleVi: 'Đóng gói lưu trữ đám mây kèm sao lưu phần cứng tạo ra sự gắn chặt hệ sinh thái rất mạnh.' },
        { en: 'data flywheel', ipa: '/ˈdeɪ.t̬ə ˈflaɪ.wiːl/', vi: 'bánh đà dữ liệu (càng nhiều dữ liệu, gợi ý càng chuẩn, càng hút thêm người dùng)', example: 'Personalized credit scoring powers a proprietary data flywheel that newcomers cannot replicate quickly.', exampleVi: 'Chấm điểm tín dụng cá nhân hóa vận hành một bánh đà dữ liệu độc quyền mà đối thủ mới khó sao chép nhanh.' },
      ],
      patterns: [
        {
          en: 'To counter [multi-homing] in a [winner-take-most] arena, we pair a proprietary [data flywheel] with deep [ecosystem lock-in].',
          vi: 'Để hạn chế [dùng song song nhiều nền tảng] trong sân chơi [kẻ thắng chiếm đa số], ta kết hợp [bánh đà dữ liệu] độc quyền với [gắn kết hệ sinh thái] sâu.',
        },
      ],
      pronunciation: [
        {
          sound: 'ecosystem /ˈiː.koʊ.sɪs.təm/ · multi-homing /ˌmʌl.tiˈhoʊ.mɪŋ/',
          ipa: '/ˈiː.koʊ.sɪs.təm · ˌmʌl.tiˈhoʊ.mɪŋ/',
          tip: { vi: 'Đọc rõ âm /iː/ dài ở đầu "ecosystem" (EE-ko-sis-tuhm) và nhấn HOME trong "multi-homing".', en: 'Start "ecosystem" with long /iː/ (EE-ko-sis-tuhm) and stress HOME in "multi-homing".' },
          example: 'ecosystem lock-in · multi-homing · data flywheel',
        },
      ],
      audioLines: [
        'When switching takes one tap, multi-homing erodes margins unless platforms offer unique workflow tools.',
        'In winner-take-most categories, the leader captures disproportionate profit pools.',
        'Combining payments, analytics, and loyalty builds genuine ecosystem lock-in for merchants.',
        'Every completed order also sharpens the data flywheel, improving matching speed and fraud detection.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây mỗi câu, phát âm rõ các thuật ngữ ghép.', en: 'Complete all 3 Speed Drill prompts in 8 seconds each with crisp compound-noun stress.' },
      ],
      voicePromptEn: 'Reducing multi-homing requires a compounding data flywheel and workflow tools that build durable ecosystem lock-in.',
      voicePromptVi: 'Giảm hiện tượng dùng app song song đòi hỏi bánh đà dữ liệu cộng hưởng và các công cụ quy trình tạo gắn kết hệ sinh thái bền vững.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chiến lược điều chỉnh Take Rate & Tăng giữ chân!', en: 'Day 7: Role-play a marketplace strategy sync on take rates & retention!' },
      speedDrill: [
        {
          id: 'w311-sd1',
          promptEn: 'Sellers are listing on both your marketplace and a rival app. How do you reduce multi-homing?',
          promptVi: 'Người bán đang đăng hàng song song cả trên sàn của bạn lẫn sàn đối thủ. Bạn giảm hiện tượng multi-homing thế nào?',
          sampleAnswerEn: 'By bundling inventory analytics and instant payouts that raise switching costs and create ecosystem lock-in.',
          sampleAnswerVi: 'Bằng cách tích hợp phân tích tồn kho và thanh toán tức thì nhằm tăng chi phí chuyển đổi và tạo gắn kết hệ sinh thái.',
          targetSeconds: 8,
        },
        {
          id: 'w311-sd2',
          promptEn: 'How did your platform overcome the chicken-and-egg problem in your first city?',
          promptVi: 'Nền tảng của bạn đã vượt qua bài toán "con gà – quả trứng" ở thành phố đầu tiên bằng cách nào?',
          sampleAnswerEn: 'We solved the cold-start problem by offering a standalone utility tool to sellers before turning on marketplace discovery.',
          sampleAnswerVi: 'Chúng tôi giải bài toán khởi động lạnh bằng cách cung cấp công cụ tiện ích độc lập cho người bán trước khi mở sàn kết nối.',
          targetSeconds: 8,
        },
        {
          id: 'w311-sd3',
          promptEn: 'Why shouldn’t a young marketplace immediately hike its take rate from 5% to 20%?',
          promptVi: 'Tại sao một sàn giao dịch non trẻ không nên tăng vọt phí sàn từ 5% lên 20% ngay lập tức?',
          sampleAnswerEn: 'An aggressive take rate before hitting critical mass triggers disintermediation and slows marketplace liquidity.',
          sampleAnswerVi: 'Thu phí sàn quá cao trước khi đạt khối lượng tới hạn sẽ kích hoạt giao dịch né sàn và làm chậm thanh khoản sàn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week311-roleplay',
      title: { vi: 'Nhập vai: Họp Chiến lược Phí sàn & Tăng trưởng Nền tảng', en: 'Role-Play: Marketplace Strategy & Take-Rate Sync' },
      subtitle: { vi: 'subsidize supply, cohort expansion, value capture, churn mitigation', en: 'Lead a 6-turn executive product strategy discussion' },
      goal: {
        vi: 'Thực hiện cuộc họp chiến lược 6 lượt với Phó Chủ tịch Sản phẩm về trợ giá nguồn cung, mở rộng doanh thu nhóm khách hàng và giữ chân người dùng.',
        en: 'Lead a 6-turn strategy sync covering supply subsidies, value capture, and churn mitigation.',
      },
      intro: {
        vi: 'Bạn đang họp chiến lược quý cùng Hannah Brooks — VP of Product. Sàn vừa đạt độ phủ tốt ở nhóm người mua nhưng cần cân chỉnh cách thu phí và tính năng giữ chân người bán.',
        en: 'You are in a quarterly strategy sync with VP of Product Hannah Brooks. Balance supply growth, take-rate value capture, and churn mitigation.',
      },
      vocab: [
        { en: 'subsidize supply', ipa: '/ˈsʌb.sə.daɪz səˈplaɪ/', vi: 'trợ giá / miễn giảm phí cho phía nguồn cung để hút hàng về sàn', example: 'We chose to subsidize supply for six months until buyer density guaranteed steady bookings.', exampleVi: 'Chúng tôi chọn trợ giá nguồn cung trong sáu tháng cho tới khi mật độ người mua đảm bảo đơn hàng đều đặn.' },
        { en: 'cohort expansion', ipa: '/ˈkoʊ.hɔːrt ɪkˈspæn.ʃən/', vi: 'sự mở rộng chi tiêu theo thời gian của từng nhóm khách hàng cũ', example: 'Strong cohort expansion pushed net dollar retention past one hundred twenty percent.', exampleVi: 'Sự mở rộng chi tiêu của nhóm khách cũ đã đẩy tỷ lệ giữ chân doanh thu ròng vượt 120%.' },
        { en: 'value capture', ipa: '/ˈvæl.juː ˈkæp.tʃɚ/', vi: 'khả năng thu hồi giá trị thành doanh thu cho nền tảng', example: 'Embedded insurance improved value capture without raising headline commission fees.', exampleVi: 'Bảo hiểm tích hợp giúp tăng khả năng thu hồi giá trị mà không cần tăng tỷ lệ hoa hồng bề nổi.' },
        { en: 'churn mitigation', ipa: '/tʃɜːrn ˌmɪt̬.əˈɡeɪ.ʃən/', vi: 'các biện pháp giảm thiểu tỷ lệ rời bỏ nền tảng', example: 'Proactive onboarding check-ins became our highest-ROI churn mitigation tactic.', exampleVi: 'Các buổi hỗ trợ chủ động giai đoạn đầu trở thành chiến thuật giảm rời bỏ hiệu quả nhất.' },
      ],
      patterns: [
        {
          en: 'Instead of cutting incentives abruptly, let us pair [churn mitigation] with a new [monetization lever] for balanced [value capture].',
          vi: 'Thay vì cắt ưu đãi đột ngột, hãy kết hợp [giảm tỷ lệ rời bỏ] với [đòn bẩy kiếm tiền] mới để [thu hồi giá trị] cân bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'subsidize /ˈsʌb.sə.daɪz/ · mitigation /ˌmɪt̬.əˈɡeɪ.ʃən/',
          ipa: '/ˈsʌb.sə.daɪz · ˌmɪt̬.əˈɡeɪ.ʃən/',
          tip: { vi: 'Nhấn âm SUB trong "subsidize" và GAY trong "mitigation".', en: 'Stress SUB in "subsidize" and GAY in "mitigation".' },
          example: 'subsidize supply · churn mitigation · value capture',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Buyer traffic is surging, yet merchant growth slowed after we stopped offering zero-fee promos.' },
        { speaker: 'B', speakerLabel: 'Strategist', text: 'Should we temporarily subsidize supply in thin categories to protect marketplace liquidity?' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Only if we tie subsidies to reliable fulfillment so we do not erode gross margin.' },
        { speaker: 'B', speakerLabel: 'Strategist', text: 'Agreed—meanwhile, tiered SaaS analytics can serve as a clean value capture lever without hiking the take rate.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Nice idea. That also boosts switching costs and curbs disintermediation among top vendors.' },
        { speaker: 'B', speakerLabel: 'Strategist', text: 'Exactly—combining churn mitigation with workflow lock-in will drive strong cohort expansion next quarter.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại mẫu và hoàn thành 6 lượt nhập vai họp chiến lược cùng Hannah.', en: 'Listen to the 2-speaker sync and complete all 6 strategy role-play turns with Hannah.' },
      ],
      voicePromptEn: 'Pairing targeted supply subsidies with workflow-based value capture strengthens churn mitigation and drives healthy cohort expansion.',
      voicePromptVi: 'Kết hợp trợ giá nguồn cung có chọn lọc với thu hồi giá trị qua công cụ quy trình giúp giảm rời bỏ và thúc đẩy mở rộng chi tiêu nhóm khách hàng.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn tất chặng Kinh tế & Mô hình Kinh doanh B2→C1 (Tuần 307–311)!', en: 'Congratulations on completing the Economics & Business Models sprint (Weeks 307–311)!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp chiến lược nền tảng hàng quý cùng Hannah Brooks (VP of Product).', en: 'Quarterly marketplace strategy sync with Hannah Brooks, VP of Product.' },
        partnerName: 'Hannah Brooks (VP of Product)',
        learnerRole: 'Trưởng nhóm Chiến lược Nền tảng (Platform Strategy Lead)',
        lines: [
          { speaker: 'partner', en: 'Our new city launch hit a wall on seller signups this month. How do we break through?', vi: 'Đợt ra mắt thành phố mới tháng này đang chững lại ở lượng người bán đăng ký. Ta tháo gỡ sao đây?' },
          { speaker: 'learner', en: 'To beat the cold-start problem, we should subsidize supply in core niches until marketplace liquidity reaches critical mass.', vi: 'Để vượt qua bài toán khởi động lạnh, ta nên trợ giá nguồn cung ở các ngách cốt lõi cho đến khi thanh khoản đạt ngưỡng tới hạn.', hint: { vi: 'Dùng "cold-start problem", "subsidize supply", "marketplace liquidity", "critical mass".', en: 'Use "cold-start problem", "subsidize supply", "marketplace liquidity", and "critical mass".' } },
          { speaker: 'partner', en: 'Fair point. Once they join, though, some top sellers keep pulling repeat buyers off-platform.', vi: 'Hợp lý đấy. Nhưng khi vào sàn rồi, vài người bán lớn lại kéo khách quen ra giao dịch bên ngoài.' },
          { speaker: 'learner', en: 'To curb disintermediation and multi-homing, let us add automated invoicing tools that raise switching costs.', vi: 'Để hạn chế né sàn và dùng đa nền tảng, ta nên bổ sung công cụ xuất hóa đơn tự động nhằm tăng chi phí chuyển đổi.', hint: { vi: 'Dùng "disintermediation", "multi-homing", "switching costs".', en: 'Use "disintermediation", "multi-homing", and "switching costs".' } },
          { speaker: 'partner', en: 'If we avoid raising the base take rate, how do we improve value capture and protect gross margin?', vi: 'Nếu không tăng tỷ lệ phí sàn cơ bản, ta cải thiện thu hồi giá trị và bảo vệ biên lợi nhuận gộp bằng cách nào?' },
          { speaker: 'learner', en: 'We can launch tiered pricing for analytics as a new monetization lever, driving net dollar retention and cohort expansion.', vi: 'Ta có thể mở gói giá phân tầng cho phân tích dữ liệu như một đòn bẩy kiếm tiền mới, thúc đẩy giữ chân doanh thu ròng và mở rộng chi tiêu.', hint: { vi: 'Kết hợp "tiered pricing", "monetization lever", "net dollar retention", "cohort expansion".', en: 'Use "tiered pricing", "monetization lever", "net dollar retention", and "cohort expansion".' } },
        ],
      },
    },
  ],
});

export const WEEKS_307_TO_311: LessonDay[] = [
  ...WEEK_307,
  ...WEEK_308,
  ...WEEK_309,
  ...WEEK_310,
  ...WEEK_311,
];
