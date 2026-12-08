import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_227 = buildWeekLessons({
  weekNumber: 227,
  level: 'Level B1→B2',
  weekTitleVi: 'Lạm phát, Chi phí sống & Ngân sách',
  weekTitleEn: 'Inflation, Cost of Living & Budgets',
  days: [
    {
      dayNumber: 1,
      slug: 'inflation-purchasing-power-pressures',
      title: { vi: 'Lạm phát & Sức mua của đồng tiền', en: 'Inflation & Eroding Purchasing Power' },
      subtitle: { vi: 'inflation, purchasing power, cost of living, squeeze, essential', en: 'Analyze how rising prices affect everyday household finances' },
      goal: {
        vi: 'Giải thích được tác động của lạm phát lên sức mua và chi phí sinh hoạt bằng ngôn ngữ kinh tế B2.',
        en: 'Explain how inflation erodes purchasing power and squeezes household budgets at a B2 level.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 6 (Tuần 227–236): Kinh tế, Tài chính & Xu hướng! Tuần 227 mở đầu bằng chủ đề sát sườn nhất: lạm phát và bài toán cân đối ngân sách khi giá cả leo thang.',
        en: 'Welcome to Module 6: Economics, Finance & Trends! Week 227 opens with a topic everyone feels firsthand: inflation and managing household budgets when everyday prices climb.',
      },
      vocab: [
        { en: 'inflation', ipa: '/ɪnˈfleɪ.ʃən/', vi: 'lạm phát', example: 'Persistent inflation has forced many families to rethink their monthly spending.', exampleVi: 'Lạm phát kéo dài đã buộc nhiều gia đình phải xem xét lại chi tiêu hằng tháng.' },
        { en: 'purchasing power', ipa: '/ˈpɝː.tʃə.sɪŋ ˌpaʊ.ɚ/', vi: 'sức mua', example: 'Even with a small raise, our purchasing power has actually declined.', exampleVi: 'Dù được tăng lương nhẹ, sức mua của chúng tôi thực chất vẫn giảm.' },
        { en: 'cost of living', ipa: '/ˌkɑːst əv ˈlɪv.ɪŋ/', vi: 'chi phí sinh hoạt', example: 'The cost of living in major cities has outpaced average wage growth.', exampleVi: 'Chi phí sinh hoạt ở các thành phố lớn đã vượt tốc độ tăng lương trung bình.' },
        { en: 'squeeze', ipa: '/skwiːz/', vi: 'gây áp lực, bóp nghẹt (ngân sách)', example: 'Higher utility bills are squeezing middle-income households.', exampleVi: 'Hóa đơn điện nước tăng cao đang gây áp lực lên các hộ gia đình thu nhập trung bình.' },
        { en: 'outpace', ipa: '/ˌaʊtˈpeɪs/', vi: 'vượt nhanh hơn', example: 'Rent increases have outpaced salary adjustments for three years running.', exampleVi: 'Tiền thuê nhà tăng nhanh hơn mức điều chỉnh lương suốt ba năm liên tiếp.' },
        { en: 'discretionary spending', ipa: '/dɪˈskreʃ.ə.ner.i ˈspen.dɪŋ/', vi: 'chi tiêu tùy ý (không thiết yếu)', example: 'Dining out is usually the first item cut from discretionary spending.', exampleVi: 'Ăn ngoài thường là khoản đầu tiên bị cắt khỏi chi tiêu không thiết yếu.' },
      ],
      patterns: [
        {
          en: 'Even though [wages have risen], [the cost of living] has [outpaced] [income growth].',
          vi: 'Mặc dù [tiền lương đã tăng], [chi phí sinh hoạt] vẫn [vượt nhanh hơn] [tốc độ tăng thu nhập].',
          note: { vi: 'Dùng "Even though" + mệnh đề để nêu sự tương phản rõ nét ở trình độ B2.', en: 'Use "Even though" + clause to highlight economic contrast clearly.' },
        },
        {
          en: 'When [inflation] persists, [households] tend to cut back on [discretionary spending].',
          vi: 'Khi [lạm phát] kéo dài, [các hộ gia đình] có xu hướng cắt giảm [chi tiêu không thiết yếu].',
        },
        {
          en: 'Rising [energy prices] are putting a [squeeze] on [everyday budgets].',
          vi: '[Giá năng lượng] tăng đang tạo [áp lực] lên [ngân sách hằng ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'inflation /ɪnˈfleɪ.ʃən/',
          ipa: '/ɪnˈfleɪ.ʃən/',
          tip: { vi: 'Nhấn âm 2 FLAY: in-FLAY-shừn, kết thúc nhẹ bằng /-ʃən/.', en: 'Stress FLAY: in-FLAY-shun with a soft /ʃən/ ending.' },
          example: 'inflation · discretionary · purchasing',
        },
        {
          sound: 'outpace /ˌaʊtˈpeɪs/',
          ipa: '/ˌaʊtˈpeɪs/',
          tip: { vi: 'Nhấn chính ở PACE: aot-PAYS, âm /s/ rõ ở cuối.', en: 'Main stress on PACE: out-PACE with a crisp final /s/.' },
          example: 'outpace · squeeze · cost of living',
        },
      ],
      audioLines: [
        'Over the past two years, inflation has reshaped how most households plan their finances.',
        'Even though nominal wages have risen slightly, the cost of living has outpaced income growth.',
        'As a result, everyday groceries and utility bills are putting a noticeable squeeze on purchasing power.',
        'To stay afloat, many families are trimming discretionary spending such as travel and dining out.',
        'Understanding where every dollar goes is no longer optional—it is essential for financial stability.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách dùng "Even though" và cụm từ "put a squeeze on".', en: 'Listen to the 5 lines, noting "Even though" and "put a squeeze on".' },
        { vi: 'Thu âm 3 câu phân tích ảnh hưởng của giá cả tăng đến ngân sách cá nhân hoặc gia đình.', en: 'Record 3 sentences analyzing how rising prices affect your personal or household budget.' },
      ],
      voicePromptEn: 'Even though wages have risen slightly, the cost of living has outpaced income growth and squeezed our purchasing power.',
      voicePromptVi: 'Mặc dù lương có tăng nhẹ, chi phí sinh hoạt vẫn vượt tốc độ tăng thu nhập và bóp nghẹt sức mua của chúng tôi.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về lập ngân sách thông minh & cắt giảm chi phí ẩn!', en: 'Day 2: Listening to a conversation on smart budgeting & hidden costs!' },
    },
    {
      dayNumber: 2,
      slug: 'household-budgeting-hidden-expenses',
      title: { vi: 'Lập ngân sách & Nhận diện chi phí ẩn', en: 'Household Budgeting & Hidden Expenses' },
      subtitle: { vi: 'allocate, fixed expenses, track, cushion, trim', en: 'Discuss practical ways to audit and rebalance a monthly budget' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về cách rà soát chi tiêu và phân bổ ngân sách hằng tháng.',
        en: 'Understand a conversation about auditing expenses and reallocating a monthly budget.',
      },
      intro: {
        vi: 'Nhiều người làm ra tiền nhưng vẫn hụt trước thiếu sau vì không theo dõi các khoản chi nhỏ. Hôm nay bạn sẽ nghe Linh và David bàn cách kiểm toán lại ngân sách tháng.',
        en: 'Many earners still run short at month-end because small recurring charges slip under the radar. Listen to Linh and David audit their monthly budgets.',
      },
      vocab: [
        { en: 'allocate', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ', example: 'I allocate fifty percent of my take-home pay to fixed expenses.', exampleVi: 'Tôi phân bổ 50% thu nhập thực nhận cho các chi phí cố định.' },
        { en: 'fixed expenses', ipa: '/fɪkst ɪkˈspen.sɪz/', vi: 'chi phí cố định', example: 'Rent, insurance, and loan payments count as fixed expenses.', exampleVi: 'Tiền thuê nhà, bảo hiểm và trả góp vay là các chi phí cố định.' },
        { en: 'shrinkflation', ipa: '/ʃrɪŋkˈfleɪ.ʃən/', vi: 'lạm phát thu nhỏ (giá giữ nguyên nhưng lượng giảm)', example: 'Have you noticed shrinkflation in cereal boxes and snack bags?', exampleVi: 'Bạn có để ý tình trạng giảm khối lượng sản phẩm ở hộp ngũ cốc và gói snack không?' },
        { en: 'financial cushion', ipa: '/faɪˈnæn.ʃəl ˈkʊʃ.ən/', vi: 'quỹ đệm tài chính', example: 'Building a three-month financial cushion reduces daily stress.', exampleVi: 'Xây dựng quỹ đệm tài chính đủ dùng 3 tháng giúp giảm áp lực hằng ngày.' },
        { en: 'audit', ipa: '/ˈɔː.dɪt/', vi: 'kiểm tra, rà soát kỹ', example: 'Once a quarter, we audit our bank statements for unused fees.', exampleVi: 'Mỗi quý một lần, chúng tôi rà soát sao kê ngân hàng để tìm các khoản phí không dùng tới.' },
      ],
      patterns: [
        {
          en: 'By [auditing our statements], we realized we could [allocate] more to [our financial cushion].',
          vi: 'Nhờ [rà soát sao kê], chúng tôi nhận ra mình có thể [phân bổ] nhiều hơn vào [quỹ đệm tài chính].',
        },
        {
          en: 'It is not just [higher prices]—[shrinkflation] also means we get [less for the same money].',
          vi: 'Không chỉ là [giá tăng]—[lạm phát thu nhỏ] còn khiến ta nhận được [ít hơn với cùng số tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/',
          ipa: '/ˈæl.ə.keɪt/',
          tip: { vi: 'Nhấn âm 1 AL: Á-lờ-kayt.', en: 'Stress AL: AL-uh-kate.' },
          example: 'allocate · audit · cushion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I finally sat down to audit my bank statements last weekend, and the results surprised me.' },
        { speaker: 'B', text: 'Really? Was it your fixed expenses like rent and utilities?' },
        { speaker: 'A', text: 'Actually, my fixed expenses stayed steady. What caught me off guard was small impulse buys and food delivery fees.' },
        { speaker: 'B', text: 'Those add up fast! Plus, shrinkflation at the supermarket means I am restocking staples more often.' },
        { speaker: 'A', text: 'Exactly. So starting this month, I am going to allocate a strict limit to dining out and move the difference into my financial cushion.' },
        { speaker: 'B', text: 'That sounds sustainable. Even an extra hundred dollars a month builds momentum.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra chi tiết.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Nói 2 câu về một khoản chi bạn muốn cắt giảm để tăng quỹ dự phòng.', en: 'Say 2 sentences about an expense you would trim to build a financial cushion.' },
      ],
      voicePromptEn: 'By auditing my bank statements, I found hidden delivery fees and allocated more to my financial cushion.',
      voicePromptVi: 'Nhờ rà soát sao kê ngân hàng, tôi phát hiện các khoản phí giao hàng ẩn và phân bổ thêm vào quỹ đệm tài chính.',
      nextDayTeaser: { vi: 'Ngày 3: Tranh luận về cắt giảm chi tiêu hay tăng thu nhập!', en: 'Day 3: Debating cutting expenses vs. boosting income!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án chính xác.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w227d2-q1',
            question: { vi: 'Điều gì khiến người A bất ngờ khi rà soát sao kê?', en: 'What surprised Speaker A when auditing bank statements?' },
            options: ['A sudden rent increase', 'Small impulse buys and food delivery fees', 'Higher bank interest charges'],
            correctIndex: 1,
            explanation: { vi: 'Chi phí cố định vẫn ổn định; khoản gây bất ngờ là mua sắm ngẫu hứng và phí giao đồ ăn.', en: 'Fixed expenses stayed steady; small impulse buys and delivery fees were the surprise.' },
          },
          {
            id: 'w227d2-q2',
            question: { vi: 'Người B nhắc đến "shrinkflation" gây ra hệ quả gì?', en: 'What effect of shrinkflation does Speaker B mention?' },
            options: ['Supermarkets closing earlier', 'Having to restock staples more often', 'Lower quality fresh fruit'],
            correctIndex: 1,
            explanation: { vi: 'Bao bì nhỏ lại nên phải mua bổ sung nhu yếu phẩm thường xuyên hơn.', en: 'Speaker B has to restock staples more often.' },
          },
          {
            id: 'w227d2-q3',
            question: { vi: 'Người A dự định làm gì với khoản tiền tiết kiệm được?', en: 'What does Speaker A plan to do with the saved money?' },
            options: ['Move it into a financial cushion', 'Spend it on weekend travel', 'Pay off a car loan'],
            correctIndex: 0,
            explanation: { vi: 'Người A chuyển phần chênh lệch vào quỹ đệm tài chính.', en: 'Speaker A will move the difference into their financial cushion.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'frugality-vs-income-growth',
      title: { vi: 'Tiết kiệm thắt lưng buộc bụng hay Tăng thu nhập?', en: 'Frugality vs. Increasing Income' },
      subtitle: { vi: 'frugality, diminishing returns, side income, upskill, trade-off', en: 'Weigh the limits of cutting costs against growing earning power' },
      goal: {
        vi: 'So sánh ưu nhược điểm của việc thắt chặt chi tiêu và mở rộng nguồn thu nhập.',
        en: 'Compare the pros and cons of extreme frugality versus expanding earning potential.',
      },
      intro: {
        vi: 'Cắt giảm chi tiêu có giới hạn sàn, nhưng tăng thu nhập lại cần đầu tư thời gian. Hôm nay hai người bạn thảo luận về điểm cân bằng hợp lý giữa hai hướng này.',
        en: 'There is a floor to how much you can cut, whereas growing your income requires upfront effort. Hear two friends weigh this trade-off.',
      },
      vocab: [
        { en: 'frugality', ipa: '/fruːˈɡæl.ə.t̬i/', vi: 'lối sống tiết kiệm, chắt chiu', example: 'Frugality helps early on, yet extreme penny-pinching can hurt morale.', exampleVi: 'Tiết kiệm giúp ích ở giai đoạn đầu, nhưng bóp chặt quá mức dễ làm giảm tinh thần.' },
        { en: 'diminishing returns', ipa: '/dɪˈmɪn.ɪ.ʃɪŋ rɪˈtɝːnz/', vi: 'hiệu suất giảm dần', example: 'At some point, cutting small pleasures hits diminishing returns.', exampleVi: 'Đến một lúc nào đó, việc cắt giảm các niềm vui nhỏ sẽ rơi vào hiệu suất giảm dần.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɑːf/', vi: 'sự đánh đổi', example: 'Taking a second job involves a clear trade-off with personal rest.', exampleVi: 'Làm thêm công việc thứ hai đòi hỏi sự đánh đổi rõ ràng với thời gian nghỉ ngơi.' },
        { en: 'upskill', ipa: '/ˈʌp.skɪl/', vi: 'nâng cao kỹ năng', example: 'She chose to upskill in data analytics to negotiate a higher salary.', exampleVi: 'Cô ấy chọn nâng cao kỹ năng phân tích dữ liệu để đàm phán mức lương cao hơn.' },
      ],
      patterns: [
        {
          en: 'While [frugality] is useful up to a point, [cutting every comfort] eventually hits [diminishing returns].',
          vi: 'Dù [tiết kiệm] hữu ích tới một mức nhất định, [cắt bỏ mọi tiện nghi] rồi cũng gặp [hiệu suất giảm dần].',
        },
        {
          en: 'In my view, [upskilling] offers a better [long-term payoff] than [obsessing over tiny discounts].',
          vi: 'Theo tôi, [nâng cao kỹ năng] mang lại [lợi ích dài hạn] tốt hơn là [mải mê săn giảm giá nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'frugality /fruːˈɡæl.ə.t̬i/',
          ipa: '/fruːˈɡæl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 GAL: fru-GÁ-lờ-đi.', en: 'Stress GAL: froo-GAL-uh-tee.' },
          example: 'frugality · diminishing · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I have been reading blogs about extreme frugality, where people save seventy percent of their income.' },
        { speaker: 'B', text: 'That takes serious discipline, though I think cutting every small comfort hits diminishing returns pretty quickly.' },
        { speaker: 'A', text: 'What do you mean? Saving more is always safer, isn’t it?' },
        { speaker: 'B', text: 'Up to a point, yes. Still, you can only cut expenses so far before your quality of life suffers. At the same time, upskilling can raise your income ceiling.' },
        { speaker: 'A', text: 'True—there is a trade-off between spending hours hunting coupons and investing that energy into a higher-paying skill.' },
        { speaker: 'B', text: 'Exactly. A balanced budget trims waste while leaving room to invest in your own career.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Nói 2 câu nêu quan điểm của bạn về sự đánh đổi giữa tiết kiệm và đầu tư nâng cao kỹ năng.', en: 'State your view in 2 sentences on the trade-off between frugality and upskilling.' },
      ],
      voicePromptEn: 'While frugality helps up to a point, upskilling offers a better long-term payoff than obsessing over tiny discounts.',
      voicePromptVi: 'Dù tiết kiệm hữu ích tới một mức nào đó, nâng cao kỹ năng mang lại lợi ích dài hạn tốt hơn việc mải mê giảm giá nhỏ.',
      nextDayTeaser: { vi: 'Ngày 4: Chính sách lãi suất & Vai trò của ngân hàng trung ương!', en: 'Day 4: Interest rates & how central banks cool inflation!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w227d3-q1',
            question: { vi: 'Người B nhận xét gì về việc cắt giảm mọi tiện nghi nhỏ?', en: 'What does Speaker B say about cutting every small comfort?' },
            options: ['It guarantees early retirement', 'It hits diminishing returns quickly', 'It is easier than upskilling'],
            correctIndex: 1,
            explanation: { vi: 'Người B cho rằng cắt giảm quá mức nhanh chóng chạm ngưỡng hiệu suất giảm dần.', en: 'Speaker B says it hits diminishing returns pretty quickly.' },
          },
          {
            id: 'w227d3-q2',
            question: { vi: 'Theo người B, một ngân sách cân bằng nên làm gì?', en: 'According to Speaker B, what should a balanced budget do?' },
            options: ['Eliminate all leisure spending', 'Trim waste while leaving room to invest in your career', 'Avoid any career changes'],
            correctIndex: 1,
            explanation: { vi: 'Cắt lãng phí nhưng vẫn dành dư địa đầu tư cho sự nghiệp.', en: 'Trim waste while leaving room to invest in your career.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'interest-rates-central-bank-policy',
      title: { vi: 'Lãi suất & Cách kiềm chế lạm phát', en: 'Interest Rates & Cooling Inflation' },
      subtitle: { vi: 'central bank, interest rate, borrowing cost, cool down, mortgage', en: 'Discuss how monetary policy affects loans, savings, and prices' },
      goal: {
        vi: 'Giải thích ở mức phổ thông cách lãi suất cao tác động đến vay mượn, tiết kiệm và lạm phát.',
        en: 'Explain in accessible terms how higher interest rates affect borrowing, saving, and inflation.',
      },
      intro: {
        vi: 'Khi đọc tin tức tài chính, bạn thường thấy cụm từ "tăng lãi suất để hạ nhiệt lạm phát". Ngày 4 giúp bạn nói mạch lạc về cơ chế này mà không bị rối thuật ngữ.',
        en: 'Financial headlines often mention raising interest rates to cool inflation. Today you will practice explaining this mechanism clearly.',
      },
      vocab: [
        { en: 'central bank', ipa: '/ˌsen.trəl ˈbæŋk/', vi: 'ngân hàng trung ương', example: 'The central bank raised rates to slow down price increases.', exampleVi: 'Ngân hàng trung ương đã tăng lãi suất để làm chậm đà tăng giá.' },
        { en: 'borrowing cost', ipa: '/ˈbɑːr.oʊ.ɪŋ kɑːst/', vi: 'chi phí đi vay', example: 'Higher borrowing costs make businesses more cautious about expanding.', exampleVi: 'Chi phí đi vay cao hơn khiến doanh nghiệp thận trọng hơn khi mở rộng.' },
        { en: 'cool down', ipa: '/kuːl daʊn/', vi: 'hạ nhiệt (nền kinh tế)', example: 'Policymakers hope rate hikes will cool down overheated demand.', exampleVi: 'Các nhà hoạch định chính sách hy vọng việc tăng lãi suất sẽ hạ nhiệt nhu cầu quá nóng.' },
        { en: 'mortgage', ipa: '/ˈmɔːr.ɡɪdʒ/', vi: 'khoản vay thế chấp mua nhà', example: 'Variable mortgage payments jumped after the latest rate hike.', exampleVi: 'Tiền trả góp vay mua nhà thả nổi đã tăng mạnh sau đợt tăng lãi suất mới nhất.' },
      ],
      patterns: [
        {
          en: 'When the [central bank] raises [interest rates], [borrowing costs] rise, which helps [cool down demand].',
          vi: 'Khi [ngân hàng trung ương] tăng [lãi suất], [chi phí đi vay] tăng theo, giúp [hạ nhiệt nhu cầu].',
        },
        {
          en: 'On the flip side, [higher rates] also mean [heavier mortgage payments] for [homeowners].',
          vi: 'Ở chiều ngược lại, [lãi suất cao hơn] cũng đồng nghĩa với [tiền trả góp nhà nặng hơn] cho [chủ nhà].',
        },
      ],
      pronunciation: [
        {
          sound: 'mortgage /ˈmɔːr.ɡɪdʒ/',
          ipa: '/ˈmɔːr.ɡɪdʒ/',
          tip: { vi: 'Chữ "t" bị câm! Đọc là MOR-gij, không đọc âm /t/.', en: 'Silent "t"! Pronounce it MOR-gij, never with a /t/.' },
          example: 'mortgage · borrowing · central bank',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why does the central bank keep raising interest rates when people are already worried about bills?' },
        { speaker: 'B', text: 'The main goal is to cool down inflation by making borrowing more expensive.' },
        { speaker: 'A', text: 'So if borrowing costs go up, companies and shoppers spend less?' },
        { speaker: 'B', text: 'Exactly. Demand slows down, which eases pressure on prices. On the flip side, it makes mortgage payments and business loans much heavier.' },
        { speaker: 'A', text: 'No wonder savers like higher rates, while borrowers feel the pinch.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen to the dialogue and answer the quiz.' },
        { vi: 'Đọc chuẩn từ "mortgage" (âm t câm) trong câu mẫu.', en: 'Practice pronouncing "mortgage" (silent t) in the model sentence.' },
      ],
      voicePromptEn: 'When the central bank raises interest rates, higher borrowing costs cool down inflation, though mortgage payments get heavier.',
      voicePromptVi: 'Khi ngân hàng trung ương tăng lãi suất, chi phí vay cao hơn giúp hạ nhiệt lạm phát, dù tiền trả góp nhà nặng hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Lạm phát & Chiến lược ngân sách!', en: 'Day 5: 2-minute synthesis talk on Inflation & Budgeting!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án chính xác.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w227d4-q1',
            question: { vi: 'Mục tiêu chính của việc tăng lãi suất là gì?', en: 'What is the main goal of raising interest rates?' },
            options: ['To encourage more credit card spending', 'To cool down inflation by making borrowing costlier', 'To lower savings account returns'],
            correctIndex: 1,
            explanation: { vi: 'Làm chi phí vay đắt hơn để giảm cầu và hạ nhiệt lạm phát.', en: 'To make borrowing more expensive and cool down inflation.' },
          },
          {
            id: 'w227d4-q2',
            question: { vi: 'Ai là người chịu áp lực trực tiếp khi lãi suất tăng?', en: 'Who feels the pinch when rates rise?' },
            options: ['Savers with fixed deposits', 'Borrowers with mortgages and business loans', 'Cash-only shoppers'],
            correctIndex: 1,
            explanation: { vi: 'Người vay thế chấp mua nhà và vay kinh doanh chịu áp lực trả lãi cao hơn.', en: 'Borrowers with mortgages and business loans.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week227-monologue-review',
      title: { vi: 'Tổng hợp Tuần 227: Bài nói 2 phút về Chi phí sống', en: 'Week 227 Review: 2-Minute Cost of Living Talk' },
      subtitle: { vi: 'Kết nối lạm phát, ngân sách, lãi suất và nâng cao thu nhập', en: 'Synthesize inflation, budgeting, interest rates, and upskilling' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây mạch lạc về áp lực chi phí sống và chiến lược tài chính cá nhân.',
        en: 'Deliver a structured 90–120 second talk on living-cost pressures and personal financial strategy.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn kết nối bức tranh vĩ mô (lạm phát, lãi suất) với hành động vi mô (kiểm toán chi tiêu, quỹ đệm, nâng cao kỹ năng).',
        en: 'Connect macro trends (inflation, interest rates) with micro habits (budget audits, financial cushions, upskilling).',
      },
      vocab: [
        { en: 'resilient', ipa: '/rɪˈzɪl.jənt/', vi: 'vững vàng, có sức chống chịu tốt', example: 'A diversified skillset makes your household finances more resilient.', exampleVi: 'Bộ kỹ năng đa dạng giúp tài chính gia đình bạn vững vàng hơn.' },
        { en: 'weather the storm', ipa: '/ˈweð.ɚ ðə stɔːrm/', vi: 'vượt qua giai đoạn khó khăn', example: 'Having six months of savings helped them weather the storm.', exampleVi: 'Có khoản tiết kiệm 6 tháng giúp họ vượt qua giai đoạn khó khăn.' },
      ],
      patterns: [
        {
          en: 'To [weather] rising [living costs], we need a two-part approach: [auditing expenses] while [investing in higher-value skills].',
          vi: 'Để [vượt qua] [chi phí sống] tăng cao, ta cần cách tiếp cận hai mũi nhọn: [rà soát chi tiêu] song song với [đầu tư kỹ năng giá trị cao].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilient /rɪˈzɪl.jənt/',
          ipa: '/rɪˈzɪl.jənt/',
          tip: { vi: 'Nhấn âm 2 ZIL: ri-ZIL-yừnt.', en: 'Stress ZIL: ri-ZIL-yuhnt.' },
          example: 'resilient · purchasing power · diminishing returns',
        },
      ],
      audioLines: [
        'Rising inflation has become one of the defining financial challenges of our time.',
        'Even when salaries inch upward, the cost of living often outpaces wage growth and squeezes purchasing power.',
        'To respond effectively, households first need to audit their statements and trim unnecessary discretionary spending.',
        'At the same time, extreme frugality hits diminishing returns if it leaves no room for growth.',
        'That is why combining a solid financial cushion with continuous upskilling is the smartest way to stay resilient.',
        'In short, managing money well today means balancing disciplined budgeting with long-term earning power.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách chuyển ý bằng "At the same time" và "In short".', en: 'Listen twice, noting transitions like "At the same time" and "In short".' },
        { vi: 'Tự trình bày 90–120 giây không nhìn văn bản về cách bạn ứng phó với chi phí sống tăng.', en: 'Deliver a 90–120 second unscripted talk on coping with rising living costs.' },
      ],
      voicePromptEn: 'To weather rising living costs, we should combine a solid financial cushion with continuous upskilling to stay resilient.',
      voicePromptVi: 'Để vượt qua chi phí sống tăng cao, chúng ta nên kết hợp quỹ đệm tài chính vững vàng với việc nâng cao kỹ năng liên tục.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Lạm phát & Ngân sách!', en: 'Day 6: Speed Drill on Inflation & Budgets!' },
    },
    {
      dayNumber: 6,
      slug: 'week227-speed-drill',
      title: { vi: 'Phản xạ nhanh: Lạm phát & Ngân sách', en: 'Speed Drill: Inflation & Budgets' },
      subtitle: { vi: 'Trả lời sắc bén trong 4–5 giây ở cấp độ B2', en: 'Respond concisely within 4–5 seconds at B2 level' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về sức mua, shrinkflation, quỹ đệm và lãi suất.',
        en: 'Respond swiftly to questions about purchasing power, shrinkflation, cushions, and rates.',
      },
      intro: {
        vi: 'Mỗi câu trả lời chỉ cần 1 luận điểm rõ + 1 hệ quả hoặc ví dụ cụ thể.',
        en: 'Keep each response sharp: one clear point plus one consequence or concrete example.',
      },
      vocab: [
        { en: 'stay afloat', ipa: '/steɪ əˈfloʊt/', vi: 'duy trì ổn định, không bị hụt hơi tài chính', example: 'Side consulting helped her stay afloat during the downturn.', exampleVi: 'Công việc tư vấn thêm giúp cô ấy đứng vững trong giai đoạn suy giảm.' },
      ],
      patterns: [
        {
          en: 'The biggest impact of [inflation] is that it [erodes purchasing power] even when [income stays flat].',
          vi: 'Tác động lớn nhất của [lạm phát] là nó [bào mòn sức mua] ngay cả khi [thu nhập đứng yên].',
        },
      ],
      pronunciation: [
        {
          sound: 'inflation · mortgage · frugality',
          ipa: '/ɪnˈfleɪ.ʃən · ˈmɔːr.ɡɪdʒ · fruːˈɡæl.ə.t̬i/',
          tip: { vi: 'Đọc dứt khoát âm cuối và không thêm âm /t/ vào "mortgage".', en: 'Keep endings crisp and drop the silent "t" in "mortgage".' },
          example: 'inflation · mortgage · frugality',
        },
      ],
      audioLines: [
        'Why does inflation hurt even when salaries rise slightly? Because living costs often outpace wage growth!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giới hạn thời gian.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Building a financial cushion and auditing hidden fees help households stay afloat during inflation.',
      voicePromptVi: 'Xây dựng quỹ đệm tài chính và rà soát các khoản phí ẩn giúp hộ gia đình đứng vững trong thời kỳ lạm phát.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thảo luận ngân sách gia đình & kế hoạch năm tới!', en: 'Day 7: Role-play planning next year’s budget with a partner!' },
      speedDrill: [
        {
          id: 'w227-sd1',
          questionEn: 'How does persistent inflation affect ordinary households?',
          questionVi: 'Lạm phát kéo dài ảnh hưởng thế nào đến các hộ gia đình bình thường?',
          responseSeconds: 5,
          modelAnswerEn: 'It erodes purchasing power and forces families to cut back on discretionary spending.',
          hintVi: 'Dùng "erodes purchasing power" và "discretionary spending".',
        },
        {
          id: 'w227-sd2',
          questionEn: 'What is the first thing you check when auditing a monthly budget?',
          questionVi: 'Điều đầu tiên bạn kiểm tra khi rà soát ngân sách tháng là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I separate fixed expenses from impulse buys and unused subscriptions.',
          hintVi: 'Dùng "fixed expenses" hoặc "audit".',
        },
        {
          id: 'w227-sd3',
          questionEn: 'Why can extreme frugality hit diminishing returns?',
          questionVi: 'Tại sao tiết kiệm cực đoan dễ chạm ngưỡng hiệu suất giảm dần?',
          responseSeconds: 5,
          modelAnswerEn: 'Because there is a limit to cutting costs, whereas upskilling can raise your income.',
          hintVi: 'Nhắc đến giới hạn cắt giảm và "upskilling".',
        },
        {
          id: 'w227-sd4',
          questionEn: 'How do higher interest rates help cool down inflation?',
          questionVi: 'Lãi suất cao hơn giúp hạ nhiệt lạm phát bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Higher borrowing costs slow down demand, which eases upward pressure on prices.',
          hintVi: 'Dùng "borrowing costs" và "slow down demand".',
        },
        {
          id: 'w227-sd5',
          questionEn: 'Why is a financial cushion essential during uncertain times?',
          questionVi: 'Tại sao quỹ đệm tài chính lại thiết yếu trong giai đoạn bất ổn?',
          responseSeconds: 4,
          modelAnswerEn: 'It gives you breathing room to weather unexpected bills without taking on debt.',
          hintVi: 'Dùng "weather" hoặc "unexpected bills".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week227-roleplay',
      title: { vi: 'Nhập vai: Tái cân đối ngân sách cùng bạn đời/bạn cùng nhà', en: 'Role-Play: Rebalancing the Annual Budget' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Minh về chi phí tăng và kế hoạch tiết kiệm', en: '8-turn planning session with Minh on rising costs' },
      goal: {
        vi: 'Thảo luận mang tính xây dựng về việc cắt chi tiêu không thiết yếu, xây quỹ đệm và đầu tư nâng cao thu nhập.',
        en: 'Lead a constructive budget discussion balancing cost cuts, emergency savings, and income growth.',
      },
      intro: {
        vi: 'Hóa đơn sinh hoạt quý này tăng mạnh. Bạn và Minh ngồi lại rà soát ngân sách để vừa giữ chất lượng sống vừa đảm bảo quỹ dự phòng.',
        en: 'This quarter’s living expenses jumped. Sit down with Minh to audit the numbers, trim waste, and protect your savings goal.',
      },
      vocab: [
        { en: 'reallocate', ipa: '/ˌriːˈæl.ə.keɪt/', vi: 'tái phân bổ', example: 'We can reallocate our dining budget toward the emergency fund.', exampleVi: 'Chúng ta có thể tái phân bổ ngân sách ăn ngoài sang quỹ khẩn cấp.' },
      ],
      patterns: [
        {
          en: 'Rather than [cutting everything], let us [reallocate] [part of our discretionary spending] to [our cushion].',
          vi: 'Thay vì [cắt hết mọi thứ], mình hãy [tái phân bổ] [một phần chi tiêu tùy ý] sang [quỹ đệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'reallocate · purchasing power · resilient',
          ipa: '/ˌriːˈæl.ə.keɪt · ˈpɝː.tʃə.sɪŋ ˌpaʊ.ɚ · rɪˈzɪl.jənt/',
          tip: { vi: 'Giữ nhịp nói điềm tĩnh, nhấn vào động từ hành động.', en: 'Keep a calm pace and stress action verbs.' },
          example: 'reallocate · purchasing power · resilient',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you looked at our grocery and utility totals this month? Inflation is really squeezing us.' },
        { speaker: 'B', text: 'I did. Our fixed expenses are mostly locked in, so we should audit our discretionary spending first.' },
        { speaker: 'A', text: 'Fair enough. I do not want extreme frugality that makes us miserable, though.' },
        { speaker: 'B', text: 'Agreed—that hits diminishing returns. Let us trim unused fees and invest in upskilling too.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Minh và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Minh and self-rate.' },
      ],
      voicePromptEn: 'Rather than extreme frugality, let us reallocate wasted spending to our financial cushion and invest in upskilling.',
      voicePromptVi: 'Thay vì tiết kiệm cực đoan, hãy tái phân bổ khoản chi lãng phí vào quỹ đệm và đầu tư nâng cao kỹ năng.',
      nextDayTeaser: { vi: 'Tuần 228: Tâm lý người tiêu dùng & Nghệ thuật tiếp thị!', en: 'Week 228: Consumer Psychology & Marketing!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp gia đình với Minh để tái cân đối ngân sách trước áp lực lạm phát.', en: 'Household budget review with Minh amid rising living costs.' },
        partnerName: 'Minh',
        learnerRole: 'Bạn đời / Người đồng quản lý ngân sách (Co-budgeter)',
        lines: [
          { speaker: 'partner', en: 'I just totaled this month’s bills, and our cost of living is up nearly twelve percent. Are you seeing the same squeeze?', vi: 'Mình vừa cộng hóa đơn tháng này, chi phí sinh hoạt tăng gần 12%. Bạn có thấy áp lực tương tự không?' },
          { speaker: 'learner', en: 'Definitely. Even though our pay went up slightly, inflation has outpaced it and eroded our purchasing power.', vi: 'Chắc chắn rồi. Dù thu nhập tăng nhẹ, lạm phát vẫn vượt nhanh hơn và bào mòn sức mua của tụi mình.', hint: { vi: 'Dùng "outpaced" và "purchasing power".', en: 'Use "outpaced" and "purchasing power".' } },
          { speaker: 'partner', en: 'So what should we adjust first—housing, groceries, or leisure?', vi: 'Vậy mình nên điều chỉnh khoản nào trước—nhà ở, thực phẩm hay giải trí?' },
          { speaker: 'learner', en: 'Since fixed expenses are harder to change right away, let us audit our statements and trim discretionary spending like delivery fees.', vi: 'Vì chi phí cố định khó đổi ngay, hãy rà soát sao kê và cắt giảm chi tiêu tùy ý như phí giao đồ ăn.', hint: { vi: 'Phân biệt "fixed expenses" và "discretionary spending".', en: 'Contrast "fixed expenses" with "discretionary spending".' } },
          { speaker: 'partner', en: 'Good call. Should we go all-in on extreme frugality for the next six months?', vi: 'Hợp lý đấy. Hay mình áp dụng tiết kiệm cực đoan suốt 6 tháng tới luôn nhé?' },
          { speaker: 'learner', en: 'I think extreme frugality hits diminishing returns quickly. Instead, let us reallocate the savings into a solid financial cushion.', vi: 'Mình nghĩ tiết kiệm cực đoan nhanh chạm ngưỡng hiệu suất giảm dần. Thay vào đó, hãy tái phân bổ khoản tiết kiệm vào quỹ đệm tài chính.', hint: { vi: 'Dùng "diminishing returns" và "financial cushion".', en: 'Use "diminishing returns" and "financial cushion".' } },
          { speaker: 'partner', en: 'That feels much more sustainable. Anything else we should focus on for the long run?', vi: 'Nghe bền vững hơn hẳn. Về lâu dài mình còn nên tập trung điều gì nữa không?' },
          { speaker: 'learner', en: 'Yes—we should both set aside time to upskill so our earning power stays resilient even if interest rates remain high.', vi: 'Có chứ—cả hai nên dành thời gian nâng cao kỹ năng để sức kiếm tiền vững vàng ngay cả khi lãi suất còn cao.', hint: { vi: 'Kết hợp "upskill", "resilient" và "interest rates".', en: 'Include "upskill", "resilient", and "interest rates".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w227-c1', label: { vi: 'Vận dụng từ vựng kinh tế & ngân sách B2', en: 'B2 economics & budgeting vocabulary' }, description: { vi: 'Dùng tự nhiên "purchasing power", "fixed expenses", "discretionary spending", "cushion".', en: 'Used key inflation and budgeting terms naturally.' }, maxPoints: 5 },
        { id: 'w227-c2', label: { vi: 'Lập luận cân bằng & giải pháp thực tế', en: 'Balanced reasoning & practical solutions' }, description: { vi: 'Tránh cực đoan, biết kết hợp cắt lãng phí và nâng cao thu nhập.', en: 'Balanced cost control with upskilling and resilience.' }, maxPoints: 5 },
        { id: 'w227-c3', label: { vi: 'Ngữ điệu thuyết phục & phát âm chuẩn', en: 'Persuasive tone & accurate pronunciation' }, description: { vi: 'Phát âm rõ "inflation", "outpace", "allocate", "resilient".', en: 'Clear stress and smooth conversational pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_228 = buildWeekLessons({
  weekNumber: 228,
  level: 'Level B1→B2',
  weekTitleVi: 'Tâm lý người tiêu dùng & Tiếp thị',
  weekTitleEn: 'Consumer Psychology & Marketing',
  days: [
    {
      dayNumber: 1,
      slug: 'cognitive-biases-in-shopping',
      title: { vi: 'Thiên kiến nhận thức trong mua sắm', en: 'Cognitive Biases in Everyday Shopping' },
      subtitle: { vi: 'impulse buy, scarcity, social proof, anchoring, persuade', en: 'Spot the psychological triggers behind consumer decisions' },
      goal: {
        vi: 'Nhận diện và mô tả các đòn tâm lý tiếp thị phổ biến như khan hiếm, hiệu ứng đám đông và giá neo.',
        en: 'Identify and explain common marketing triggers such as scarcity, social proof, and anchoring.',
      },
      intro: {
        vi: 'Vì sao chúng ta bước vào cửa hàng chỉ định mua một món nhưng lại ra về với cả giỏ hàng? Tuần 228 giải mã tâm lý người tiêu dùng và cách tiếp thị tác động đến quyết định mua.',
        en: 'Why do we walk in for one item and leave with a full cart? Week 228 unpacks consumer psychology and the subtle cues that shape buying behavior.',
      },
      vocab: [
        { en: 'impulse buy', ipa: '/ˈɪm.pʌls baɪ/', vi: 'món đồ mua theo cảm hứng nhất thời', example: 'Checkout displays are designed to trigger last-minute impulse buys.', exampleVi: 'Quầy trưng bày gần thu ngân được thiết kế để kích thích mua sắm ngẫu hứng phút chót.' },
        { en: 'scarcity', ipa: '/ˈsker.sə.t̬i/', vi: 'sự khan hiếm (tạo cảm giác sắp hết)', example: 'Countdown timers create artificial scarcity to speed up decisions.', exampleVi: 'Đồng hồ đếm ngược tạo sự khan hiếm nhân tạo để thúc đẩy quyết định nhanh.' },
        { en: 'social proof', ipa: '/ˈsoʊ.ʃəl pruːf/', vi: 'bằng chứng xã hội (đánh giá, số người đã mua)', example: 'Five-star reviews serve as powerful social proof for online shoppers.', exampleVi: 'Đánh giá 5 sao đóng vai trò là bằng chứng xã hội mạnh mẽ cho người mua online.' },
        { en: 'price anchoring', ipa: '/praɪs ˈæŋ.kɚ.ɪŋ/', vi: 'hiệu ứng neo giá', example: 'Showing a crossed-out original price is a classic price anchoring tactic.', exampleVi: 'Hiển thị giá gốc bị gạch ngang là chiêu neo giá kinh điển.' },
        { en: 'brand loyalty', ipa: '/brænd ˈlɔɪ.əl.ti/', vi: 'lòng trung thành với thương hiệu', example: 'Consistent quality builds stronger brand loyalty than flashy ads.', exampleVi: 'Chất lượng ổn định tạo dựng lòng trung thành thương hiệu bền hơn quảng cáo hào nhoáng.' },
      ],
      patterns: [
        {
          en: 'By creating a sense of [scarcity], marketers nudge shoppers into [making impulse buys].',
          vi: 'Bằng cách tạo cảm giác [khan hiếm], nhà tiếp thị thúc đẩy người mua [chốt đơn theo cảm hứng].',
        },
        {
          en: 'Even when we think we are [rational], [price anchoring] subtly shapes [what feels like a bargain].',
          vi: 'Ngay cả khi ta nghĩ mình [lý trí], [hiệu ứng neo giá] vẫn âm thầm định hình [cảm giác món hời].',
        },
      ],
      pronunciation: [
        {
          sound: 'scarcity /ˈsker.sə.t̬i/',
          ipa: '/ˈsker.sə.t̬i/',
          tip: { vi: 'Nhấn âm đầu SKER: SKÉR-sờ-đi.', en: 'Stress SKER: SKER-suh-tee.' },
          example: 'scarcity · anchoring · loyalty',
        },
      ],
      audioLines: [
        'Most shoppers like to believe their purchases are completely rational.',
        'In reality, retail environments are carefully engineered around consumer psychology.',
        'For example, price anchoring makes a discounted jacket look like a steal next to a high original tag.',
        'Meanwhile, limited-time banners use scarcity to stop you from comparing alternatives.',
        'Once you recognize these triggers, it becomes much easier to pause before making an impulse buy.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách dùng "In reality" và "By + V-ing".', en: 'Listen to the 5 lines, noting "In reality" and "By + V-ing".' },
        { vi: 'Thu âm 3 câu kể về một lần bạn nhận ra mình bị tác động bởi neo giá hoặc khan hiếm.', en: 'Record 3 sentences about a time you noticed price anchoring or scarcity in action.' },
      ],
      voicePromptEn: 'By creating a sense of scarcity, marketers nudge shoppers into making impulse buys before comparing alternatives.',
      voicePromptVi: 'Bằng cách tạo cảm giác khan hiếm, nhà tiếp thị thúc đẩy người mua chốt đơn ngẫu hứng trước khi kịp so sánh.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân tích chiến dịch tiếp thị dựa trên câu chuyện thương hiệu!', en: 'Day 2: Listening to a breakdown of storytelling & brand trust!' },
    },
    {
      dayNumber: 2,
      slug: 'storytelling-and-brand-positioning',
      title: { vi: 'Kể chuyện thương hiệu & Định vị sản phẩm', en: 'Brand Storytelling & Positioning' },
      subtitle: { vi: 'target audience, resonate, value proposition, authentic, differentiate', en: 'Understand how brands stand out in a crowded market' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về định vị thương hiệu, tệp khách hàng mục tiêu và thông điệp chân thực.',
        en: 'Understand a marketing discussion on brand positioning, target audiences, and authentic messaging.',
      },
      intro: {
        vi: 'Quảng cáo ồn ào không còn hiệu quả như trước. Hôm nay hai chuyên viên marketing phân tích lý do một chiến dịch địa phương chạm đúng tâm lý khách hàng.',
        en: 'Loud ads no longer guarantee sales. Listen to two marketers analyze why a local campaign resonated with its target audience.',
      },
      vocab: [
        { en: 'target audience', ipa: '/ˈtɑːr.ɡɪt ˈɑː.di.əns/', vi: 'đối tượng khách hàng mục tiêu', example: 'Every successful campaign starts with a clearly defined target audience.', exampleVi: 'Mọi chiến dịch thành công đều bắt đầu từ việc xác định rõ khách hàng mục tiêu.' },
        { en: 'resonate with', ipa: '/ˈrez.ən.eɪt wɪð/', vi: 'chạm tới cảm xúc, tạo sự đồng cảm với', example: 'The ad resonated with busy parents looking for simple meals.', exampleVi: 'Quảng cáo đó chạm đúng tâm lý các phụ huynh bận rộn đang tìm bữa ăn đơn giản.' },
        { en: 'value proposition', ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/', vi: 'tuyên ngôn giá trị (lý do khách nên chọn)', example: 'Our value proposition is saving teams two hours of manual work a day.', exampleVi: 'Giá trị cốt lõi của chúng tôi là giúp đội ngũ tiết kiệm hai giờ làm thủ công mỗi ngày.' },
        { en: 'differentiate', ipa: '/ˌdɪf.əˈren.ʃi.eɪt/', vi: 'tạo sự khác biệt', example: 'Transparent pricing helps us differentiate ourselves from competitors.', exampleVi: 'Giá cả minh bạch giúp chúng tôi tạo khác biệt so với đối thủ.' },
      ],
      patterns: [
        {
          en: 'What [differentiates] this brand is a clear [value proposition] that [resonates with] [young professionals].',
          vi: 'Điều [tạo khác biệt] cho thương hiệu này là [giá trị cốt lõi] rõ ràng, [chạm đúng tâm lý] [người đi làm trẻ].',
        },
      ],
      pronunciation: [
        {
          sound: 'differentiate /ˌdɪf.əˈren.ʃi.eɪt/',
          ipa: '/ˌdɪf.əˈren.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm 3 REN: đi-fờ-REN-shi-ayt.', en: 'Stress REN: dif-uh-REN-shee-ayt.' },
          example: 'differentiate · resonate · proposition',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see how well that local coffee roaster’s new video campaign performed?' },
        { speaker: 'B', text: 'Yes! I think it worked because they stopped pushing discounts and focused on their value proposition.' },
        { speaker: 'A', text: 'True—showing the farmers and the roasting craft really resonated with their target audience.' },
        { speaker: 'B', text: 'In such a crowded market, storytelling is often the easiest way to differentiate a small brand.' },
        { speaker: 'A', text: 'Especially when consumers are tired of generic ads and crave something authentic.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz 3 câu.', en: 'Listen to the conversation and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu mô tả điểm khác biệt của một thương hiệu bạn tin dùng.', en: 'Say 2 sentences describing what differentiates a brand you trust.' },
      ],
      voicePromptEn: 'What differentiates a strong brand is an authentic value proposition that genuinely resonates with its target audience.',
      voicePromptVi: 'Điều tạo khác biệt cho thương hiệu mạnh là giá trị cốt lõi chân thực, thực sự chạm tới khách hàng mục tiêu.',
      nextDayTeaser: { vi: 'Ngày 3: Ranh giới đạo đức giữa thuyết phục và thao túng người dùng!', en: 'Day 3: Ethics in marketing—persuasion vs. dark patterns!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w228d2-q1',
            question: { vi: 'Thương hiệu rang xay cà phê đã thay đổi cách tiếp cận như thế nào?', en: 'How did the coffee roaster change its marketing approach?' },
            options: ['Offered deeper weekend coupons', 'Stopped pushing discounts and focused on its value proposition', 'Hired celebrity influencers'],
            correctIndex: 1,
            explanation: { vi: 'Họ ngừng đẩy khuyến mãi giảm giá và tập trung vào giá trị cốt lõi.', en: 'They stopped pushing discounts and focused on their value proposition.' },
          },
          {
            id: 'w228d2-q2',
            question: { vi: 'Nội dung nào trong video đã tạo sự đồng cảm với khách hàng mục tiêu?', en: 'What part of the campaign resonated with the target audience?' },
            options: ['Showing the farmers and roasting craft', 'Comparing prices with supermarkets', 'Using flash-sale timers'],
            correctIndex: 0,
            explanation: { vi: 'Hình ảnh người nông dân và quy trình rang thủ công đã tạo đồng cảm.', en: 'Showing the farmers and the roasting craft.' },
          },
          {
            id: 'w228d2-q3',
            question: { vi: 'Theo người A, người tiêu dùng hiện nay đang tìm kiếm điều gì?', en: 'According to Speaker A, what do consumers crave today?' },
            options: ['Longer commercials', 'Something authentic rather than generic ads', 'More pop-up banners'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng chán quảng cáo rập khuôn và mong muốn sự chân thực.', en: 'They crave something authentic instead of generic ads.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'persuasion-vs-dark-patterns',
      title: { vi: 'Thuyết phục hay Thao túng? (Dark Patterns)', en: 'Persuasion vs. Manipulation in Digital UX' },
      subtitle: { vi: 'dark pattern, opt out, backfire, transparency, trust', en: 'Critique manipulative checkout tricks and long-term brand damage' },
      goal: {
        vi: 'Phân biệt được tiếp thị thuyết phục lành mạnh với các "bẫy giao diện" (dark patterns) gây mất niềm tin.',
        en: 'Distinguish healthy persuasion from manipulative dark patterns that erode trust.',
      },
      intro: {
        vi: 'Bạn từng bấm hủy gói dịch vụ mà phải qua 5 màn hình rắc rối chưa? Ngày 3 bàn về ranh giới đạo đức trong thiết kế tiếp thị số.',
        en: 'Ever tried canceling a trial only to face five confusing screens? Day 3 examines the ethical line between persuasion and digital manipulation.',
      },
      vocab: [
        { en: 'dark pattern', ipa: '/dɑːrk ˈpæt̬.ɚn/', vi: 'bẫy giao diện đánh lừa người dùng', example: 'Hiding the cancel button in tiny gray text is a classic dark pattern.', exampleVi: 'Giấu nút hủy bằng chữ xám li ti là một bẫy giao diện điển hình.' },
        { en: 'opt out', ipa: '/ɑːpt aʊt/', vi: 'chọn không tham gia / từ chối nhận', example: 'Users should be able to opt out of marketing emails in one click.', exampleVi: 'Người dùng nên được quyền từ chối email tiếp thị chỉ với một cú nhấp.' },
        { en: 'backfire', ipa: '/ˈbæk.faɪr/', vi: 'phản tác dụng', example: 'Aggressive pop-ups often backfire and drive visitors away.', exampleVi: 'Cửa sổ bật lên quá dồn dập thường phản tác dụng và khiến khách rời đi.' },
        { en: 'transparency', ipa: '/trænˈsper.ən.si/', vi: 'sự minh bạch', example: 'Pricing transparency earns repeat customers faster than hidden fees.', exampleVi: 'Sự minh bạch về giá giúp giữ chân khách quay lại nhanh hơn phí ẩn.' },
      ],
      patterns: [
        {
          en: 'While [dark patterns] may boost [short-term clicks], they almost always [backfire] by eroding [customer trust].',
          vi: 'Dù [bẫy giao diện] có thể tăng [lượt nhấp ngắn hạn], chúng gần như luôn [phản tác dụng] vì làm xói mòn [niềm tin khách hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'transparency /trænˈsper.ən.si/',
          ipa: '/trænˈsper.ən.si/',
          tip: { vi: 'Nhấn âm 2 SPER: tran-SPER-ừn-si.', en: 'Stress SPER: tran-SPER-uhn-see.' },
          example: 'transparency · backfire · opt out',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you noticed how some booking sites pre-check travel insurance during checkout?' },
        { speaker: 'B', text: 'Yes, and forcing users to hunt for the opt-out box is a textbook dark pattern.' },
        { speaker: 'A', text: 'It might bump up revenue for a quarter, but surely it irritates customers.' },
        { speaker: 'B', text: 'It definitely backfires in the long run. Once people feel tricked, they rarely come back.' },
        { speaker: 'A', text: 'I agree. Brands that practice real transparency win far stronger word-of-mouth.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Nói 2 câu giải thích vì sao bẫy giao diện thường phản tác dụng về lâu dài.', en: 'Explain in 2 sentences why dark patterns backfire over time.' },
      ],
      voicePromptEn: 'While dark patterns may boost short-term clicks, they backfire in the long run by destroying customer trust.',
      voicePromptVi: 'Dù bẫy giao diện có thể tăng lượt nhấp ngắn hạn, chúng phản tác dụng về lâu dài vì phá hủy niềm tin khách hàng.',
      nextDayTeaser: { vi: 'Ngày 4: Thử nghiệm A/B & Đo lường hiệu quả tiếp thị!', en: 'Day 4: A/B testing & measuring marketing impact!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa trên nội dung hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w228d3-q1',
            question: { vi: 'Ví dụ nào được nêu như một "dark pattern" điển hình?', en: 'Which example is described as a textbook dark pattern?' },
            options: ['Offering free shipping', 'Pre-checking insurance and hiding the opt-out box', 'Sending a welcome email'],
            correctIndex: 1,
            explanation: { vi: 'Tự động tích sẵn bảo hiểm và khiến người dùng phải tìm nút bỏ chọn.', en: 'Pre-checking insurance and making users hunt for the opt-out box.' },
          },
          {
            id: 'w228d3-q2',
            question: { vi: 'Hệ quả lâu dài của việc khiến khách hàng cảm thấy bị lừa là gì?', en: 'What is the long-term consequence when customers feel tricked?' },
            options: ['They buy more upgrades', 'They rarely return, so the tactic backfires', 'They leave more five-star reviews'],
            correctIndex: 1,
            explanation: { vi: 'Họ hiếm khi quay lại, khiến chiêu trò bị phản tác dụng.', en: 'They rarely come back, so it backfires.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'data-driven-campaigns-ab-testing',
      title: { vi: 'Tiếp thị dựa trên dữ liệu & Thử nghiệm A/B', en: 'Data-Driven Campaigns & A/B Testing' },
      subtitle: { vi: 'conversion rate, A/B test, metric, insight, bounce rate', en: 'Discuss how teams test assumptions before scaling a campaign' },
      goal: {
        vi: 'Trình bày được cách đội ngũ tiếp thị thử nghiệm giả thuyết và đọc chỉ số hiệu quả.',
        en: 'Explain how marketing teams test hypotheses and interpret performance metrics.',
      },
      intro: {
        vi: 'Thay vì đoán mò khách hàng thích gì, các đội ngũ hiện đại dùng thử nghiệm A/B để để dữ liệu lên tiếng.',
        en: 'Instead of guessing what shoppers prefer, modern teams run controlled A/B tests and let user behavior guide the decision.',
      },
      vocab: [
        { en: 'conversion rate', ipa: '/kənˈvɝː.ʒən reɪt/', vi: 'tỷ lệ chuyển đổi (từ xem sang mua/đăng ký)', example: 'Simplifying the checkout form lifted our conversion rate by four percent.', exampleVi: 'Đơn giản hóa biểu mẫu thanh toán đã giúp tỷ lệ chuyển đổi tăng 4%.' },
        { en: 'A/B test', ipa: '/ˌeɪˈbiː test/', vi: 'thử nghiệm so sánh hai phiên bản A và B', example: 'We ran an A/B test on two email subject lines before the launch.', exampleVi: 'Chúng tôi chạy thử nghiệm A/B trên hai tiêu đề email trước ngày ra mắt.' },
        { en: 'metric', ipa: '/ˈmet.rɪk/', vi: 'chỉ số đo lường', example: 'Click-through is a useful metric, though retention matters even more.', exampleVi: 'Tỷ lệ nhấp là chỉ số hữu ích, nhưng tỷ lệ giữ chân còn quan trọng hơn.' },
        { en: 'vanity metric', ipa: '/ˈvæn.ə.t̬i ˈmet.rɪk/', vi: 'chỉ số ảo (đẹp mắt nhưng ít giá trị kinh doanh)', example: 'Page likes can be a vanity metric if nobody actually buys.', exampleVi: 'Lượt thích trang có thể chỉ là chỉ số ảo nếu không ai thực sự mua hàng.' },
      ],
      patterns: [
        {
          en: 'Rather than relying on [gut feeling], we ran an [A/B test] to see which [headline] improved [conversion rates].',
          vi: 'Thay vì dựa vào [cảm tính], chúng tôi chạy [thử nghiệm A/B] để xem [tiêu đề] nào cải thiện [tỷ lệ chuyển đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'conversion /kənˈvɝː.ʒən/',
          ipa: '/kənˈvɝː.ʒən/',
          tip: { vi: 'Âm /ʒ/ giữa từ đọc rung nhẹ như "zh": kừn-VỚR-zhừn.', en: 'Soft /ʒ/ in the middle: kuhn-VUR-zhuhn.' },
          example: 'conversion · metric · vanity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our social post got ten thousand likes, yet sales barely moved.' },
        { speaker: 'B', text: 'That is a classic case of chasing a vanity metric instead of looking at conversion rate.' },
        { speaker: 'A', text: 'What should we test next week before spending more ad budget?' },
        { speaker: 'B', text: 'Let us run an A/B test on the landing page—one version with customer reviews up top and one with a clearer trial offer.' },
        { speaker: 'A', text: 'Smart. That way we let real user data guide the rollout.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen to the dialogue and answer the quiz.' },
        { vi: 'Nói 2 câu phân biệt "conversion rate" với "vanity metric".', en: 'Say 2 sentences contrasting a conversion rate with a vanity metric.' },
      ],
      voicePromptEn: 'Rather than chasing vanity metrics, we ran an A/B test to measure which offer lifted our conversion rate.',
      voicePromptVi: 'Thay vì chạy theo chỉ số ảo, chúng tôi chạy thử nghiệm A/B để đo xem ưu đãi nào giúp tăng tỷ lệ chuyển đổi.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Tâm lý tiêu dùng & Tiếp thị!', en: 'Day 5: 2-minute synthesis talk on Consumer Psychology!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w228d4-q1',
            question: { vi: 'Vì sao 10.000 lượt thích bị xem là "vanity metric" trong tình huống này?', en: 'Why are 10,000 likes called a vanity metric here?' },
            options: ['The post had typos', 'Sales barely moved despite high likes', 'The ad was too expensive'],
            correctIndex: 1,
            explanation: { vi: 'Lượt thích cao nhưng doanh số hầu như không nhúc nhích.', en: 'Sales barely moved despite the high number of likes.' },
          },
          {
            id: 'w228d4-q2',
            question: { vi: 'Họ dự định thử nghiệm A/B yếu tố nào?', en: 'What do they plan to A/B test?' },
            options: ['Two versions of the landing page', 'Two office locations', 'Two delivery companies'],
            correctIndex: 0,
            explanation: { vi: 'Thử hai phiên bản trang đích (một bản có đánh giá khách hàng, một bản có ưu đãi dùng thử rõ hơn).', en: 'Two versions of the landing page.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week228-monologue-review',
      title: { vi: 'Tổng hợp Tuần 228: Bài nói 2 phút về Tiếp thị & Tâm lý mua', en: 'Week 228 Review: 2-Minute Consumer Psychology Talk' },
      subtitle: { vi: 'Kết nối thiên kiến mua sắm, đạo đức tiếp thị và dữ liệu', en: 'Connect cognitive biases, ethical marketing, and testing' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây phân tích cách tiếp thị hiện đại vừa thuyết phục vừa giữ niềm tin.',
        en: 'Deliver a cohesive 90–120 second talk on how modern marketing persuades without breaking trust.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp góc nhìn của cả người tiêu dùng tỉnh táo lẫn nhà tiếp thị có trách nhiệm.',
        en: 'Synthesize both sides of the coin: being a mindful consumer and an ethical, data-informed marketer.',
      },
      vocab: [
        { en: 'informed consumer', ipa: '/ɪnˈfɔːrmd kənˈsuː.mɚ/', vi: 'người tiêu dùng thông thái, có hiểu biết', example: 'Becoming an informed consumer starts with questioning urgency tactics.', exampleVi: 'Trở thành người tiêu dùng thông thái bắt đầu từ việc đặt câu hỏi trước các chiêu thúc ép gấp gáp.' },
      ],
      patterns: [
        {
          en: 'Great marketing does not rely on [dark patterns]; it pairs [clear positioning] with [real transparency].',
          vi: 'Tiếp thị giỏi không dựa vào [bẫy giao diện]; nó kết hợp [định vị rõ ràng] với [sự minh bạch thực chất].',
        },
      ],
      pronunciation: [
        {
          sound: 'informed consumer · scarcity · transparency',
          ipa: '/ɪnˈfɔːrmd kənˈsuː.mɚ · ˈsker.sə.t̬i · trænˈsper.ən.si/',
          tip: { vi: 'Giữ nhịp nói chắc, nhấn rõ các cặp tương phản.', en: 'Keep a steady cadence and stress contrasting ideas.' },
          example: 'informed consumer · scarcity · transparency',
        },
      ],
      audioLines: [
        'Every day, subtle psychological triggers shape what we click, add to cart, and recommend.',
        'Tactics like price anchoring, social proof, and artificial scarcity often nudge us toward impulse buys.',
        'At the same time, ethical brands understand that manipulative dark patterns backfire over time.',
        'Instead of tricking visitors, strong companies focus on an authentic value proposition and transparent pricing.',
        'They also run A/B tests to learn what genuinely resonates with their target audience rather than chasing vanity metrics.',
        'Ultimately, both informed consumers and honest marketers benefit when trust sits at the center of the transaction.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm cấu trúc lập luận B2.', en: 'Listen twice to absorb the B2 argument structure.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về tâm lý người tiêu dùng và tiếp thị lành mạnh.', en: 'Speak for 90–120 seconds unscripted on consumer psychology and ethical marketing.' },
      ],
      voicePromptEn: 'Great marketing pairs a clear value proposition with real transparency rather than relying on manipulative dark patterns.',
      voicePromptVi: 'Tiếp thị giỏi kết hợp giá trị cốt lõi rõ ràng với sự minh bạch thực chất thay vì dựa vào bẫy giao diện thao túng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Tiếp thị & Tâm lý mua!', en: 'Day 6: Speed Drill on Marketing & Consumer Psychology!' },
    },
    {
      dayNumber: 6,
      slug: 'week228-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tâm lý tiêu dùng & Tiếp thị', en: 'Speed Drill: Consumer Psychology & Marketing' },
      subtitle: { vi: 'Trả lời gọn, sắc bén trong 4–5 giây', en: 'Deliver sharp B2 answers within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về neo giá, bằng chứng xã hội, dark patterns và thử nghiệm A/B.',
        en: 'Respond swiftly to prompts on anchoring, social proof, dark patterns, and A/B testing.',
      },
      intro: {
        vi: 'Trả lời thẳng vào trọng tâm bằng từ vựng chuẩn B2.',
        en: 'Hit the core point immediately using precise B2 marketing vocabulary.',
      },
      vocab: [
        { en: 'word-of-mouth', ipa: '/ˌwɝːd.əvˈmaʊθ/', vi: 'truyền miệng', example: 'Authentic customer service drives powerful word-of-mouth.', exampleVi: 'Dịch vụ khách hàng chân thành thúc đẩy sức lan tỏa truyền miệng mạnh mẽ.' },
      ],
      patterns: [
        {
          en: '[Social proof] works because people look to [peer reviews] when they feel [uncertain].',
          vi: '[Bằng chứng xã hội] hiệu quả vì mọi người thường nhìn vào [đánh giá của người khác] khi còn [phân vân].',
        },
      ],
      pronunciation: [
        {
          sound: 'scarcity · conversion · transparency',
          ipa: '/ˈsker.sə.t̬i · kənˈvɝː.ʒən · trænˈsper.ən.si/',
          tip: { vi: 'Nhấn đúng trọng âm từng từ khóa.', en: 'Hit the primary stress cleanly on each keyword.' },
          example: 'scarcity · conversion · transparency',
        },
      ],
      audioLines: [
        'How does price anchoring work? Showing a higher original price makes the sale price feel like a bargain!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Social proof works because shoppers trust peer reviews when comparing unfamiliar products.',
      voicePromptVi: 'Bằng chứng xã hội hiệu quả vì người mua tin vào đánh giá của người đi trước khi so sánh sản phẩm mới.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chiến lược ra mắt sản phẩm cùng team marketing!', en: 'Day 7: Role-play a product launch marketing review!' },
      speedDrill: [
        {
          id: 'w228-sd1',
          questionEn: 'How do countdown timers influence online shoppers?',
          questionVi: 'Đồng hồ đếm ngược tác động thế nào đến người mua online?',
          responseSeconds: 5,
          modelAnswerEn: 'They create artificial scarcity, nudging shoppers into impulse buys before comparing alternatives.',
          hintVi: 'Dùng "scarcity" và "impulse buys".',
        },
        {
          id: 'w228-sd2',
          questionEn: 'Why is a clear value proposition more effective than constant discounts?',
          questionVi: 'Vì sao tuyên ngôn giá trị rõ ràng hiệu quả hơn việc giảm giá liên tục?',
          responseSeconds: 5,
          modelAnswerEn: 'It differentiates the brand and builds long-term loyalty instead of attracting bargain hunters only.',
          hintVi: 'Dùng "differentiates" và "loyalty".',
        },
        {
          id: 'w228-sd3',
          questionEn: 'What is the risk of using dark patterns at checkout?',
          questionVi: 'Rủi ro của việc dùng bẫy giao diện ở bước thanh toán là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'They backfire in the long run because tricked customers lose trust and rarely return.',
          hintVi: 'Dùng "backfire" và "trust".',
        },
        {
          id: 'w228-sd4',
          questionEn: 'What is the difference between a vanity metric and a useful metric?',
          questionVi: 'Sự khác biệt giữa chỉ số ảo và chỉ số hữu ích là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Vanity metrics like likes look impressive, whereas conversion rate measures real business results.',
          hintVi: 'So sánh "likes" và "conversion rate".',
        },
        {
          id: 'w228-sd5',
          questionEn: 'Why do marketing teams run A/B tests?',
          questionVi: 'Tại sao đội ngũ tiếp thị lại chạy thử nghiệm A/B?',
          responseSeconds: 4,
          modelAnswerEn: 'To test two options with real users and let data guide the final decision.',
          hintVi: 'Nêu yếu tố dữ liệu thực tế.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week228-roleplay',
      title: { vi: 'Nhập vai: Họp chiến lược chiến dịch ra mắt', en: 'Role-Play: Ethical Launch Campaign Review' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng trưởng nhóm tiếp thị Sarah', en: '8-turn campaign review with marketing lead Sarah' },
      goal: {
        vi: 'Phản biện lịch sự một đề xuất dùng bẫy giao diện và đề xuất phương án tiếp thị minh bạch, dựa trên dữ liệu.',
        en: 'Push back constructively on manipulative tactics and propose an authentic, data-driven launch plan.',
      },
      intro: {
        vi: 'Trước ngày ra mắt ứng dụng học tập mới, Sarah muốn bàn về trang thanh toán và cách đo hiệu quả chiến dịch. Hãy bảo vệ trải nghiệm người dùng và tư duy dài hạn nhé!',
        en: 'Before launching a new learning app, Sarah wants your input on the checkout flow and campaign metrics. Advocate for trust and smart testing.',
      },
      vocab: [
        { en: 'churn', ipa: '/tʃɝːn/', vi: 'tỷ lệ khách hàng rời bỏ dịch vụ', example: 'Confusing billing policies drive up customer churn.', exampleVi: 'Chính sách thanh toán mập mờ làm tăng tỷ lệ khách rời bỏ dịch vụ.' },
      ],
      patterns: [
        {
          en: 'Instead of [a pre-checked add-on], we would see lower [churn] if we focused on [transparency] and [A/B testing].',
          vi: 'Thay vì [tích sẵn gói mua thêm], ta sẽ giảm [tỷ lệ rời bỏ] nếu tập trung vào [sự minh bạch] và [thử nghiệm A/B].',
        },
      ],
      pronunciation: [
        {
          sound: 'value proposition · transparency · conversion',
          ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən · trænˈsper.ən.si · kənˈvɝː.ʒən/',
          tip: { vi: 'Giữ giọng chuyên nghiệp, tự tin khi phản biện.', en: 'Keep a confident, collaborative tone when pushing back.' },
          example: 'value proposition · transparency · conversion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'To boost launch revenue, someone suggested pre-checking our annual add-on and adding a fake countdown timer.' },
        { speaker: 'B', text: 'I get the urgency, yet those are dark patterns that usually backfire once users feel tricked.' },
        { speaker: 'A', text: 'Fair point. How can we lift our conversion rate without hurting brand trust?' },
        { speaker: 'B', text: 'Let us A/B test a clearer value proposition and highlight authentic reviews as social proof.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sarah và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Sarah and self-rate.' },
      ],
      voicePromptEn: 'Instead of dark patterns, let us A/B test a clearer value proposition and authentic social proof to lift conversion.',
      voicePromptVi: 'Thay vì dùng bẫy giao diện, hãy thử nghiệm A/B giá trị cốt lõi rõ ràng và đánh giá chân thực để tăng chuyển đổi.',
      nextDayTeaser: { vi: 'Tuần 229: Khởi nghiệp & Rủi ro kinh doanh nhỏ!', en: 'Week 229: Entrepreneurship & Small Business Risks!' },
      rolePlay: {
        scenario: { vi: 'Họp rà soát chiến dịch ra mắt sản phẩm cùng trưởng nhóm Sarah.', en: 'Pre-launch marketing strategy review with Sarah.' },
        partnerName: 'Sarah',
        learnerRole: 'Chuyên viên chiến lược sản phẩm (Product Strategist)',
        lines: [
          { speaker: 'partner', en: 'Thanks for reviewing the launch funnel. To hit our week-one target, the agency suggested a 15-minute countdown timer and a pre-checked add-on.', vi: 'Cảm ơn bạn đã xem phễu ra mắt. Để đạt mục tiêu tuần đầu, bên agency gợi ý thêm đồng hồ đếm ngược 15 phút và tích sẵn gói mua thêm.' },
          { speaker: 'learner', en: 'I understand the pressure to convert, yet artificial scarcity and pre-checked boxes are dark patterns that tend to backfire.', vi: 'Mình hiểu áp lực doanh số, nhưng sự khan hiếm giả và ô tích sẵn là bẫy giao diện dễ gây phản tác dụng.', hint: { vi: 'Dùng "scarcity", "dark patterns" và "backfire".', en: 'Use "scarcity", "dark patterns", and "backfire".' } },
          { speaker: 'partner', en: 'True—we do not want angry refund requests. What would you put on the landing page instead?', vi: 'Đúng là ta không muốn bị khiếu nại hoàn tiền. Vậy bạn muốn đặt gì lên trang đích thay thế?' },
          { speaker: 'learner', en: 'Let us sharpen our value proposition up top and feature real customer reviews as social proof.', vi: 'Hãy làm sắc nét tuyên ngôn giá trị ở phần đầu trang và đưa đánh giá thật của khách hàng làm bằng chứng xã hội.', hint: { vi: 'Dùng "value proposition" và "social proof".', en: 'Use "value proposition" and "social proof".' } },
          { speaker: 'partner', en: 'Nice. Our teaser video already got thirty thousand likes—do you think that guarantees strong sales?', vi: 'Hay đấy. Video nhá hàng đã đạt 30 nghìn lượt thích rồi—bạn có nghĩ điều đó đảm bảo doanh số mạnh không?' },
          { speaker: 'learner', en: 'Not necessarily. Likes can be a vanity metric unless they translate into a higher conversion rate and lower churn.', vi: 'Chưa chắc. Lượt thích có thể chỉ là chỉ số ảo nếu không chuyển hóa thành tỷ lệ chuyển đổi cao hơn và tỷ lệ rời bỏ thấp hơn.', hint: { vi: 'Phân biệt "vanity metric" với "conversion rate" / "churn".', en: 'Contrast "vanity metric" with "conversion rate".' } },
          { speaker: 'partner', en: 'Makes sense. How should we decide between the two headline options the copywriter wrote?', vi: 'Hợp lý. Vậy mình nên chọn thế nào giữa hai tiêu đề mà người viết nội dung vừa gửi?' },
          { speaker: 'learner', en: 'Rather than guessing, let us run a quick A/B test on our target audience and let real behavior decide.', vi: 'Thay vì đoán mò, hãy chạy nhanh một thử nghiệm A/B trên tệp khách hàng mục tiêu để dữ liệu thực tế quyết định.', hint: { vi: 'Đề xuất "A/B test" trên "target audience".', en: 'Propose an "A/B test" on the "target audience".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w228-c1', label: { vi: 'Phản biện tinh tế về đạo đức tiếp thị', en: 'Thoughtful critique of marketing ethics' }, description: { vi: 'Phân tích rõ rủi ro của dark patterns và artificial scarcity.', en: 'Explained why dark patterns and fake urgency backfire.' }, maxPoints: 5 },
        { id: 'w228-c2', label: { vi: 'Đề xuất giải pháp dựa trên giá trị & dữ liệu', en: 'Value & data-driven alternatives' }, description: { vi: 'Dùng đúng "value proposition", "social proof", "vanity metric", "A/B test".', en: 'Proposed testing, social proof, and real conversion metrics.' }, maxPoints: 5 },
        { id: 'w228-c3', label: { vi: 'Ngữ điệu chuyên nghiệp & phát âm chuẩn', en: 'Professional tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "scarcity", "transparency", "conversion".', en: 'Clear stress and persuasive executive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_229 = buildWeekLessons({
  weekNumber: 229,
  level: 'Level B1→B2',
  weekTitleVi: 'Khởi nghiệp & Rủi ro kinh doanh nhỏ',
  weekTitleEn: 'Entrepreneurship & Small Business Risks',
  days: [
    {
      dayNumber: 1,
      slug: 'validating-business-ideas-cash-flow',
      title: { vi: 'Kiểm chứng ý tưởng & Bài toán dòng tiền', en: 'Validating Ideas & Cash Flow Reality' },
      subtitle: { vi: 'bootstrap, cash flow, break even, overhead, validate', en: 'Discuss the practical risks of launching a small venture' },
      goal: {
        vi: 'Trình bày được các rủi ro thực tế khi khởi nghiệp nhỏ như dòng tiền, chi phí cố định và kiểm chứng nhu cầu.',
        en: 'Explain practical small-business risks including cash flow, overhead, and demand validation.',
      },
      intro: {
        vi: 'Ý tưởng hay mới chỉ là điểm khởi đầu—nhiều doanh nghiệp nhỏ dừng bước vì hụt dòng tiền trước khi kịp hòa vốn. Tuần 229 đi sâu vào ngôn ngữ khởi nghiệp thực tế.',
        en: 'A great idea is only the starting line—many small businesses stall because cash flow dries up before they break even. Week 229 covers real-world entrepreneurship.',
      },
      vocab: [
        { en: 'cash flow', ipa: '/ˈkæʃ floʊ/', vi: 'dòng tiền (tiền vào và tiền ra)', example: 'Even profitable shops can fail if their cash flow timing breaks down.', exampleVi: 'Ngay cả cửa hàng có lãi vẫn có thể thất bại nếu dòng tiền bị đứt quãng.' },
        { en: 'overhead', ipa: '/ˈoʊ.vɚ.hed/', vi: 'chi phí vận hành cố định (mặt bằng, điện nước...)', example: 'Keeping overhead low gave the café breathing room in year one.', exampleVi: 'Giữ chi phí vận hành thấp giúp quán cà phê có dư địa thở trong năm đầu.' },
        { en: 'break even', ipa: '/breɪk ˈiː.vən/', vi: 'hòa vốn', example: 'It took fourteen months for the studio to break even.', exampleVi: 'Phòng tập mất mười bốn tháng mới hòa vốn.' },
        { en: 'bootstrap', ipa: '/ˈbuːt.stræp/', vi: 'tự lực khởi nghiệp bằng vốn tự có', example: 'We decided to bootstrap the agency rather than chase outside investors.', exampleVi: 'Chúng tôi quyết định tự xoay vốn khởi nghiệp thay vì tìm nhà đầu tư ngoài.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'kiểm chứng (nhu cầu thị trường)', example: 'Pre-orders are the fastest way to validate demand before manufacturing.', exampleVi: 'Đơn đặt trước là cách nhanh nhất để kiểm chứng nhu cầu trước khi sản xuất.' },
      ],
      patterns: [
        {
          en: 'Before [signing a long lease], founders should [validate demand] and calculate when they will [break even].',
          vi: 'Trước khi [ký hợp đồng thuê dài hạn], người sáng lập nên [kiểm chứng nhu cầu] và tính xem bao giờ sẽ [hòa vốn].',
        },
        {
          en: 'Choosing to [bootstrap] keeps [overhead] lean, even though growth may be [more gradual].',
          vi: 'Chọn [tự lực vốn] giúp giữ [chi phí vận hành] gọn nhẹ, dù tốc độ tăng trưởng có thể [từ tốn hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'validate /ˈvæl.ə.deɪt/',
          ipa: '/ˈvæl.ə.deɪt/',
          tip: { vi: 'Nhấn âm đầu VAL: VÁ-lờ-dayt.', en: 'Stress VAL: VAL-uh-date.' },
          example: 'validate · overhead · bootstrap',
        },
      ],
      audioLines: [
        'Starting a small business looks glamorous online, yet the day-to-day reality revolves around cash flow.',
        'Many first-time founders underestimate overhead such as rent, software licenses, and inventory.',
        'Rather than pouring savings into a polished store, smart entrepreneurs validate demand with a simple pilot first.',
        'Choosing to bootstrap can feel slower, but it forces discipline and keeps fixed costs manageable.',
        'Once you know your monthly burn rate, you can set a realistic timeline to break even.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "underestimate overhead" và "break even".', en: 'Listen to the 5 lines, noting "underestimate overhead" and "break even".' },
        { vi: 'Thu âm 3 câu khuyên một người bạn đang muốn mở tiệm hoặc bán hàng nhỏ.', en: 'Record 3 sentences advising a friend who wants to launch a small business.' },
      ],
      voicePromptEn: 'Before taking on heavy overhead, founders should validate demand and calculate how long it takes to break even.',
      voicePromptVi: 'Trước khi gánh chi phí vận hành lớn, người sáng lập nên kiểm chứng nhu cầu và tính thời gian hòa vốn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe câu chuyện gọi vốn vs. tự lực khởi nghiệp!', en: 'Day 2: Listening to bootstrapping vs. raising capital!' },
    },
    {
      dayNumber: 2,
      slug: 'bootstrapping-vs-external-funding',
      title: { vi: 'Tự xoay vốn hay Gọi vốn đầu tư?', en: 'Bootstrapping vs. Raising Outside Capital' },
      subtitle: { vi: 'equity, investor, autonomy, scale, pitch', en: 'Compare the trade-offs of self-funding versus taking investor money' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về việc giữ quyền tự chủ khi tự xoay vốn và áp lực tăng trưởng khi nhận vốn ngoài.',
        en: 'Understand a discussion weighing founder autonomy in bootstrapping against growth pressure from investors.',
      },
      intro: {
        vi: 'Không phải doanh nghiệp nhỏ nào cũng cần gọi vốn. Hôm nay Tuấn và Claire bàn về cái giá của cổ phần và quyền quyết định.',
        en: 'Not every small business needs venture capital. Listen to Tuan and Claire weigh equity dilution against rapid scaling.',
      },
      vocab: [
        { en: 'equity', ipa: '/ˈek.wə.t̬i/', vi: 'cổ phần, vốn chủ sở hữu', example: 'Giving up thirty percent equity early on can limit future options.', exampleVi: 'Nhượng lại 30% cổ phần quá sớm có thể thu hẹp lựa chọn sau này.' },
        { en: 'autonomy', ipa: '/ɑːˈtɑː.nə.mi/', vi: 'quyền tự chủ', example: 'Bootstrapping gave them full autonomy over product quality.', exampleVi: 'Tự xoay vốn mang lại cho họ toàn quyền tự chủ về chất lượng sản phẩm.' },
        { en: 'scale up', ipa: '/skeɪl ʌp/', vi: 'mở rộng quy mô', example: 'Outside funding helps tech startups scale up across borders quickly.', exampleVi: 'Vốn đầu tư ngoài giúp startup công nghệ mở rộng quy mô xuyên biên giới nhanh chóng.' },
        { en: 'pitch', ipa: '/pɪtʃ/', vi: 'thuyết trình gọi vốn / chào dự án', example: 'She practiced her three-minute pitch before meeting angel investors.', exampleVi: 'Cô ấy tập bài thuyết trình 3 phút trước khi gặp các nhà đầu tư thiên thần.' },
      ],
      patterns: [
        {
          en: 'Raising capital helps you [scale up faster], whereas [bootstrapping] preserves [your equity and autonomy].',
          vi: 'Gọi vốn giúp bạn [mở rộng quy mô nhanh hơn], trong khi [tự xoay vốn] giữ lại [cổ phần và quyền tự chủ].',
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɑːˈtɑː.nə.mi/',
          ipa: '/ɑːˈtɑː.nə.mi/',
          tip: { vi: 'Nhấn âm 2 TO: o-TO-nờ-mi.', en: 'Stress TO: aw-TAH-nuh-mee.' },
          example: 'autonomy · equity · pitch',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your design studio is growing fast. Are you planning to pitch to investors this year?' },
        { speaker: 'B', text: 'Honestly, we prefer to bootstrap for now. Our clients pay upfront, so cash flow is healthy.' },
        { speaker: 'A', text: 'That is rare! Do you worry competitors with big funding will scale up faster?' },
        { speaker: 'B', text: 'A little, yet giving up equity brings pressure to chase growth at any cost. Keeping autonomy lets us focus on profitability.' },
        { speaker: 'A', text: 'Makes sense. Once your model is proven, you will have far stronger leverage if you ever raise capital.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu quiz.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu so sánh lợi ích của tự xoay vốn và gọi vốn ngoài.', en: 'Compare bootstrapping and outside funding in 2 sentences.' },
      ],
      voicePromptEn: 'Raising outside capital helps you scale up faster, whereas bootstrapping preserves both your equity and autonomy.',
      voicePromptVi: 'Gọi vốn ngoài giúp mở rộng quy mô nhanh hơn, trong khi tự xoay vốn giữ lại cả cổ phần lẫn quyền tự chủ.',
      nextDayTeaser: { vi: 'Ngày 3: Xoay trục mô hình kinh doanh (Pivot) khi thị trường đổi chiều!', en: 'Day 3: When to pivot vs. persevere!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w229d2-q1',
            question: { vi: 'Vì sao studio của người B chưa cần gọi vốn?', en: 'Why does Speaker B’s studio not need outside investors yet?' },
            options: ['They have no competitors', 'Clients pay upfront, keeping cash flow healthy', 'They are shutting down soon'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng trả tiền trước nên dòng tiền rất ổn định.', en: 'Clients pay upfront, so cash flow is healthy.' },
          },
          {
            id: 'w229d2-q2',
            question: { vi: 'Người B lo ngại điều gì nếu nhượng cổ phần quá sớm?', en: 'What concern does Speaker B have about giving up equity?' },
            options: ['Pressure to chase growth at any cost', 'Losing their office lease', 'Paying higher taxes'],
            correctIndex: 0,
            explanation: { vi: 'Áp lực phải chạy theo tăng trưởng bằng mọi giá thay vì lợi nhuận bền vững.', en: 'Pressure to chase growth at any cost.' },
          },
          {
            id: 'w229d2-q3',
            question: { vi: 'Theo người A, việc chứng minh mô hình có lãi trước mang lại lợi thế gì?', en: 'What advantage does proving the model first give them later?' },
            options: ['Stronger leverage if they ever raise capital', 'Free office space', 'Shorter client contracts'],
            correctIndex: 0,
            explanation: { vi: 'Có vị thế thương lượng mạnh hơn nếu sau này cần gọi vốn.', en: 'Stronger leverage if they ever raise capital.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'pivoting-when-assumptions-fail',
      title: { vi: 'Xoay trục kịp thời khi giả định sai', en: 'Knowing When to Pivot' },
      subtitle: { vi: 'pivot, sunk cost, customer feedback, niche, adapt', en: 'Recognize sunk-cost traps and adapt a business model' },
      goal: {
        vi: 'Giải thích được khái niệm chi phí chìm (sunk cost) và cách doanh nghiệp nhỏ xoay trục theo phản hồi khách hàng.',
        en: 'Explain the sunk-cost trap and how small businesses pivot based on customer feedback.',
      },
      intro: {
        vi: 'Kiên trì là tốt, nhưng cố chấp giữ một mô hình không có người mua lại rất tốn kém. Ngày 3 nói về nghệ thuật "pivot" (xoay trục).',
        en: 'Persistence matters, yet clinging to an unwanted product drains time and money. Day 3 explores the art of the smart pivot.',
      },
      vocab: [
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'xoay trục (chuyển hướng mô hình/sản phẩm)', example: 'After six slow months, the bakery pivoted to corporate catering.', exampleVi: 'Sau 6 tháng bán chậm, tiệm bánh xoay trục sang cung cấp tiệc cho doanh nghiệp.' },
        { en: 'sunk cost', ipa: '/sʌŋk kɑːst/', vi: 'chi phí chìm (đã bỏ ra không thể thu hồi)', example: 'Do not let sunk costs trap you in a failing product line.', exampleVi: 'Đừng để chi phí chìm giữ chân bạn ở một dòng sản phẩm thất bại.' },
        { en: 'niche', ipa: '/niːʃ/', vi: 'thị trường ngách', example: 'Serving a narrow niche often beats competing head-on with giants.', exampleVi: 'Phục vụ một thị trường ngách hẹp thường hiệu quả hơn đối đầu trực diện với ông lớn.' },
      ],
      patterns: [
        {
          en: 'Instead of falling into the [sunk-cost trap], we listened to [customer feedback] and [pivoted toward a profitable niche].',
          vi: 'Thay vì rơi vào [bẫy chi phí chìm], chúng tôi lắng nghe [phản hồi khách hàng] và [xoay trục sang thị trường ngách có lãi].',
        },
      ],
      pronunciation: [
        {
          sound: 'pivot /ˈpɪv.ət/ · niche /niːʃ/',
          ipa: '/ˈpɪv.ət · niːʃ/',
          tip: { vi: '"Niche" đọc là NEESH (như "ni-sh") trong tiếng Anh hiện đại.', en: 'Pronounce "niche" as NEESH.' },
          example: 'pivot · niche · sunk cost',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did you know it was time to pivot your meal-prep business?' },
        { speaker: 'B', text: 'Individual orders were unpredictable, and we were losing money on delivery routes.' },
        { speaker: 'A', text: 'Must have been tough to walk away from the website you already built.' },
        { speaker: 'B', text: 'It was, until I reminded myself that the website was a sunk cost. Office teams kept asking for bulk lunches, so we focused on that niche.' },
        { speaker: 'A', text: 'And that one shift turned the numbers around?' },
        { speaker: 'B', text: 'Yes—within three months, predictable weekly contracts stabilized our cash flow.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Nói 2 câu giải thích vì sao doanh nghiệp cần tránh bẫy chi phí chìm.', en: 'Explain in 2 sentences why founders should avoid the sunk-cost trap.' },
      ],
      voicePromptEn: 'Instead of falling into the sunk-cost trap, we listened to feedback and pivoted toward a profitable B2B niche.',
      voicePromptVi: 'Thay vì rơi vào bẫy chi phí chìm, chúng tôi lắng nghe phản hồi và xoay trục sang thị trường ngách doanh nghiệp có lãi.',
      nextDayTeaser: { vi: 'Ngày 4: Quản trị rủi ro, bảo hiểm & hợp đồng rõ ràng!', en: 'Day 4: Managing operational risks, contracts & margins!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung đoạn nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w229d3-q1',
            question: { vi: 'Vấn đề ban đầu của mô hình giao đồ ăn cá nhân là gì?', en: 'What was the initial problem with individual meal orders?' },
            options: ['Too many staff members', 'Unpredictable orders and money-losing delivery routes', 'Lack of kitchen equipment'],
            correctIndex: 1,
            explanation: { vi: 'Đơn lẻ thất thường và tốn kém chi phí tuyến giao hàng.', en: 'Orders were unpredictable and delivery routes lost money.' },
          },
          {
            id: 'w229d3-q2',
            question: { vi: 'Họ đã xoay trục sang thị trường ngách nào?', en: 'Which niche did they pivot to?' },
            options: ['School cafeterias', 'Bulk lunches for office teams', 'Frozen supermarket meals'],
            correctIndex: 1,
            explanation: { vi: 'Cung cấp bữa trưa số lượng lớn theo hợp đồng tuần cho các văn phòng.', en: 'Bulk lunches for office teams.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'managing-operational-risks-margins',
      title: { vi: 'Quản trị rủi ro vận hành & Biên lợi nhuận', en: 'Operational Risks & Protecting Margins' },
      subtitle: { vi: 'profit margin, contingency, single point of failure, diversify', en: 'Discuss how small businesses protect themselves from shocks' },
      goal: {
        vi: 'Trình bày được các biện pháp phòng ngừa rủi ro như đa dạng hóa tệp khách hàng và bảo vệ biên lợi nhuận.',
        en: 'Explain risk-mitigation habits such as diversifying clients and protecting profit margins.',
      },
      intro: {
        vi: 'Phụ thuộc vào một khách hàng lớn hay một nhà cung cấp duy nhất là rủi ro kinh điển của doanh nghiệp nhỏ. Ngày 4 giúp bạn nói tự tin về phương án dự phòng.',
        en: 'Relying on a single big client or supplier is a classic small-business vulnerability. Day 4 covers contingency planning and margins.',
      },
      vocab: [
        { en: 'profit margin', ipa: '/ˈprɑː.fɪt ˈmɑːr.dʒɪn/', vi: 'biên lợi nhuận', example: 'Rising shipping fees can quietly eat into your profit margin.', exampleVi: 'Phí vận chuyển tăng có thể âm thầm ăn mòn biên lợi nhuận của bạn.' },
        { en: 'contingency plan', ipa: '/kənˈtɪn.dʒən.si plæn/', vi: 'kế hoạch dự phòng', example: 'Every supplier contract needs a backup contingency plan.', exampleVi: 'Mọi hợp đồng nhà cung cấp đều cần phương án dự phòng.' },
        { en: 'over-reliant', ipa: '/ˌoʊ.vɚ.rɪˈlaɪ.ənt/', vi: 'quá phụ thuộc', example: 'Never become over-reliant on a single client for half your revenue.', exampleVi: 'Đừng bao giờ quá phụ thuộc vào một khách hàng chiếm tới nửa doanh thu.' },
      ],
      patterns: [
        {
          en: 'Becoming [over-reliant] on [one client] creates a serious risk; having a [contingency plan] protects [cash flow].',
          vi: 'Việc [quá phụ thuộc] vào [một khách hàng] tạo ra rủi ro lớn; có [kế hoạch dự phòng] giúp bảo vệ [dòng tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/',
          ipa: '/kənˈtɪn.dʒən.si/',
          tip: { vi: 'Nhấn âm 2 TIN: kừn-TIN-jừn-si.', en: 'Stress TIN: kuhn-TIN-juhn-see.' },
          example: 'contingency · margin · over-reliant',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'One client brings in sixty percent of our agency revenue—it feels convenient, right?' },
        { speaker: 'B', text: 'Convenient now, yes, though becoming over-reliant on one account is risky if they cut budgets.' },
        { speaker: 'A', text: 'Good point. We should diversify our client base and build a contingency plan.' },
        { speaker: 'B', text: 'Definitely. Also, review your pricing quarterly so rising software costs do not shrink your profit margin.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu cảnh báo rủi ro phụ thuộc vào một nguồn thu duy nhất.', en: 'Say 2 sentences warning against over-reliance on a single revenue source.' },
      ],
      voicePromptEn: 'Becoming over-reliant on one client is risky, so we need a contingency plan and healthy profit margins.',
      voicePromptVi: 'Quá phụ thuộc vào một khách hàng rất rủi ro, nên ta cần kế hoạch dự phòng và biên lợi nhuận lành mạnh.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Khởi nghiệp & Quản trị rủi ro!', en: 'Day 5: 2-minute synthesis talk on Entrepreneurship & Risk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w229d4-q1',
            question: { vi: 'Rủi ro lớn nhất được nhắc tới trong đoạn hội thoại là gì?', en: 'What is the main risk highlighted in the conversation?' },
            options: ['Hiring too many designers', 'Getting 60% of revenue from a single client', 'Moving to a smaller office'],
            correctIndex: 1,
            explanation: { vi: 'Phụ thuộc 60% doanh thu vào một khách hàng duy nhất.', en: 'Relying on one client for 60% of revenue.' },
          },
          {
            id: 'w229d4-q2',
            question: { vi: 'Vì sao nên rà soát giá dịch vụ hằng quý?', en: 'Why should they review pricing quarterly?' },
            options: ['To protect their profit margin from rising costs', 'To match competitors’ logos', 'To eliminate all contracts'],
            correctIndex: 0,
            explanation: { vi: 'Để chi phí phần mềm tăng không làm thu hẹp biên lợi nhuận.', en: 'So rising costs do not shrink their profit margin.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week229-monologue-review',
      title: { vi: 'Tổng hợp Tuần 229: Bài nói 2 phút về Khởi nghiệp bền vững', en: 'Week 229 Review: 2-Minute Small Business Risk Talk' },
      subtitle: { vi: 'Kết nối kiểm chứng ý tưởng, dòng tiền, xoay trục và dự phòng', en: 'Synthesize validation, cash flow, pivoting, and risk management' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây về những yếu tố giúp doanh nghiệp nhỏ sống sót và phát triển.',
        en: 'Deliver a clear 90–120 second talk on what helps a small business survive and thrive.',
      },
      intro: {
        vi: 'Tổng hợp toàn bộ bài học Tuần 229 thành một phần chia sẻ kinh nghiệm khởi nghiệp thực tế, cân bằng giữa tham vọng và quản trị rủi ro.',
        en: 'Pull together Week 229 into an insightful, grounded talk balancing entrepreneurial ambition with risk discipline.',
      },
      vocab: [
        { en: 'calculated risk', ipa: '/ˈkæl.kjə.leɪ.t̬ɪd rɪsk/', vi: 'rủi ro có tính toán', example: 'Successful founders take calculated risks rather than blind leaps.', exampleVi: 'Người sáng lập thành công chấp nhận rủi ro có tính toán chứ không nhảy liều mù quáng.' },
      ],
      patterns: [
        {
          en: 'Launching a venture means taking [calculated risks]: [validating demand] early, protecting [cash flow], and avoiding [sunk-cost traps].',
          vi: 'Khởi sự kinh doanh nghĩa là chấp nhận [rủi ro có tính toán]: [kiểm chứng nhu cầu] sớm, bảo vệ [dòng tiền] và tránh [bẫy chi phí chìm].',
        },
      ],
      pronunciation: [
        {
          sound: 'calculated · contingency · autonomy',
          ipa: '/ˈkæl.kjə.leɪ.t̬ɪd · kənˈtɪn.dʒən.si · ɑːˈtɑː.nə.mi/',
          tip: { vi: 'Nhấn rõ trọng âm và giữ tốc độ vừa phải ở các từ dài.', en: 'Articulate long words cleanly at a measured pace.' },
          example: 'calculated · contingency · autonomy',
        },
      ],
      audioLines: [
        'Launching a small business is exciting, yet passion alone cannot cover monthly overhead.',
        'Smart founders take calculated risks by validating customer demand before committing to heavy fixed costs.',
        'Whether they bootstrap for full autonomy or raise outside capital to scale, managing cash flow remains the top priority.',
        'If early assumptions turn out to be wrong, avoiding the sunk-cost trap makes it easier to pivot toward a healthier niche.',
        'Finally, diversifying clients and building a contingency plan protects profit margins when unexpected shocks hit.',
        'In short, lasting entrepreneurship is less about luck and more about disciplined adaptability.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm mạch lập luận.', en: 'Listen twice to follow the logical progression.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về các nguyên tắc giảm rủi ro khi khởi nghiệp.', en: 'Speak for 90–120 seconds unscripted on reducing small-business risks.' },
      ],
      voicePromptEn: 'Smart founders take calculated risks by validating demand early, protecting cash flow, and avoiding sunk-cost traps.',
      voicePromptVi: 'Người sáng lập thông minh chấp nhận rủi ro có tính toán bằng cách kiểm chứng nhu cầu sớm, bảo vệ dòng tiền và tránh bẫy chi phí chìm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Khởi nghiệp & Rủi ro!', en: 'Day 6: Speed Drill on Entrepreneurship & Risks!' },
    },
    {
      dayNumber: 6,
      slug: 'week229-speed-drill',
      title: { vi: 'Phản xạ nhanh: Khởi nghiệp & Rủi ro', en: 'Speed Drill: Entrepreneurship & Risks' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Answer decisively within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về hòa vốn, tự xoay vốn, xoay trục và biên lợi nhuận.',
        en: 'Respond swiftly to questions about breaking even, bootstrapping, pivoting, and margins.',
      },
      intro: {
        vi: 'Nói ngắn gọn nhưng trúng đích bằng thuật ngữ kinh doanh chính xác.',
        en: 'Keep answers tight and accurate using core startup and finance terms.',
      },
      vocab: [
        { en: 'burn rate', ipa: '/ˈbɝːn reɪt/', vi: 'tốc độ đốt tiền hằng tháng', example: 'Cutting unnecessary software lowered our monthly burn rate.', exampleVi: 'Cắt phần mềm không cần thiết giúp giảm tốc độ đốt tiền hằng tháng.' },
      ],
      patterns: [
        {
          en: 'To [reach break-even] faster, a new shop should [keep overhead lean] and [validate demand] first.',
          vi: 'Để [chạm điểm hòa vốn] nhanh hơn, cửa hàng mới nên [giữ chi phí vận hành gọn nhẹ] và [kiểm chứng nhu cầu] trước.',
        },
      ],
      pronunciation: [
        {
          sound: 'overhead · validate · pivot',
          ipa: '/ˈoʊ.vɚ.hed · ˈvæl.ə.deɪt · ˈpɪv.ət/',
          tip: { vi: 'Nhấn âm đầu ở cả ba từ này!', en: 'Stress the first syllable on all three words!' },
          example: 'overhead · validate · pivot',
        },
      ],
      audioLines: [
        'Why do profitable businesses still fail? Because poor cash flow timing leaves them unable to pay bills!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Keeping overhead lean and validating demand early help a small business reach break-even faster.',
      voicePromptVi: 'Giữ chi phí vận hành gọn nhẹ và kiểm chứng nhu cầu sớm giúp doanh nghiệp nhỏ hòa vốn nhanh hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai cố vấn cho bạn thân đang chuẩn bị mở quán/dự án riêng!', en: 'Day 7: Role-play advising a friend launching a small business!' },
      speedDrill: [
        {
          id: 'w229-sd1',
          questionEn: 'Why is cash flow more urgent than paper profit in year one?',
          questionVi: 'Tại sao dòng tiền lại cấp bách hơn lợi nhuận trên giấy trong năm đầu?',
          responseSeconds: 5,
          modelAnswerEn: 'Because you need cash on hand to cover rent and payroll before invoices are paid.',
          hintVi: 'Nhắc đến tiền mặt trả chi phí cố định.',
        },
        {
          id: 'w229-sd2',
          questionEn: 'What is the main advantage of bootstrapping?',
          questionVi: 'Lợi thế chính của việc tự xoay vốn khởi nghiệp là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'You keep full equity and autonomy over how the business grows.',
          hintVi: 'Dùng "equity" và "autonomy".',
        },
        {
          id: 'w229-sd3',
          questionEn: 'How can a founder validate demand cheaply?',
          questionVi: 'Người sáng lập có thể kiểm chứng nhu cầu với chi phí thấp bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'By running a small pilot or collecting pre-orders before signing big leases.',
          hintVi: 'Dùng "pilot" hoặc "pre-orders".',
        },
        {
          id: 'w229-sd4',
          questionEn: 'What does it mean to fall into a sunk-cost trap?',
          questionVi: 'Rơi vào bẫy chi phí chìm nghĩa là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'It means sticking with a losing idea just because you already spent money on it.',
          hintVi: 'Giải thích bám víu vì đã lỡ đầu tư.',
        },
        {
          id: 'w229-sd5',
          questionEn: 'How do you protect a small business from losing its biggest client?',
          questionVi: 'Làm sao bảo vệ doanh nghiệp nhỏ trước nguy cơ mất khách hàng lớn nhất?',
          responseSeconds: 5,
          modelAnswerEn: 'Diversify your client base early and maintain a solid financial contingency plan.',
          hintVi: 'Dùng "diversify" và "contingency plan".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week229-roleplay',
      title: { vi: 'Nhập vai: Cố vấn khởi nghiệp cùng Khoa', en: 'Role-Play: Advising a First-Time Founder' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Khoa về kế hoạch mở xưởng rang cà phê', en: '8-turn advisory chat with Khoa on his new venture' },
      goal: {
        vi: 'Đưa ra lời khuyên thực tế, khích lệ nhưng tỉnh táo về dòng tiền, chi phí vận hành và phương án dự phòng.',
        en: 'Give realistic, encouraging yet grounded advice on cash flow, overhead, and contingency planning.',
      },
      intro: {
        vi: 'Khoa đang háo hức thuê mặt bằng lớn để mở tiệm bánh và cà phê. Hãy giúp Khoa nhìn rõ các rủi ro tài chính trước khi ký hợp đồng nhé!',
        en: 'Khoa is excited to sign a pricey lease for a new café-bakery. Help him stress-test his assumptions before committing.',
      },
      vocab: [
        { en: 'stress-test', ipa: '/ˈstres.test/', vi: 'kiểm tra sức chịu đựng (của kế hoạch trước kịch bản xấu)', example: 'Let us stress-test your budget assuming slower sales in the first quarter.', exampleVi: 'Hãy thử kiểm tra sức chịu đựng ngân sách của bạn với giả định doanh số quý đầu chậm hơn.' },
      ],
      patterns: [
        {
          en: 'Before [committing to high overhead], why not [validate demand] with a [lower-risk pilot]?',
          vi: 'Trước khi [gánh chi phí vận hành cao], sao bạn không [kiểm chứng nhu cầu] bằng một [mô hình thử nghiệm ít rủi ro hơn]?',
        },
      ],
      pronunciation: [
        {
          sound: 'stress-test · overhead · break even',
          ipa: '/ˈstres.test · ˈoʊ.vɚ.hed · breɪk ˈiː.vən/',
          tip: { vi: 'Giữ giọng thân thiện nhưng dứt khoát khi góp ý rủi ro.', en: 'Sound supportive yet clear when flagging risks.' },
          example: 'stress-test · overhead · break even',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I found a corner shop downtown for my bakery! The rent is steep, yet the foot traffic looks amazing.' },
        { speaker: 'B', text: 'Congrats on taking action! Before signing, have you stress-tested how long it will take to break even with that overhead?' },
        { speaker: 'A', text: 'I figured if I put all my savings in, it will work out.' },
        { speaker: 'B', text: 'Bootstrapping is great for autonomy, though you also need a cash flow cushion in case demand starts slowly.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Khoa và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Khoa and self-rate.' },
      ],
      voicePromptEn: 'Before committing to steep overhead, validate demand with a smaller pilot and stress-test your break-even timeline.',
      voicePromptVi: 'Trước khi gánh chi phí vận hành cao, hãy kiểm chứng nhu cầu bằng thử nghiệm nhỏ và kiểm tra mốc hòa vốn.',
      nextDayTeaser: { vi: 'Tuần 230: Kiến thức đầu tư cơ bản & Tư duy dài hạn!', en: 'Week 230: Investing Basics & Long-Term Thinking!' },
      rolePlay: {
        scenario: { vi: 'Cố vấn cho Khoa trước khi bạn ấy ký hợp đồng thuê mặt bằng mở tiệm bánh.', en: 'Advising Khoa before he signs a costly café-bakery lease.' },
        partnerName: 'Khoa',
        learnerRole: 'Người bạn cố vấn kinh doanh (Business Advisor Friend)',
        lines: [
          { speaker: 'partner', en: 'I am about to sign a two-year lease for my dream bakery downtown! The rent is high, yet I am sure people will love my pastries.', vi: 'Mình sắp ký hợp đồng thuê mặt bằng 2 năm cho tiệm bánh mơ ước ở trung tâm! Giá thuê hơi cao, nhưng mình tin khách sẽ mê bánh của mình.' },
          { speaker: 'learner', en: 'I love your energy, Khoa! Before locking in that overhead, though, have you validated demand with pop-up orders first?', vi: 'Mình rất thích nhiệt huyết của Khoa! Nhưng trước khi chốt chi phí vận hành lớn vậy, bạn đã kiểm chứng nhu cầu qua đơn thử nghiệm chưa?', hint: { vi: 'Dùng "overhead" và "validate demand".', en: 'Use "overhead" and "validate demand".' } },
          { speaker: 'partner', en: 'Not yet—I wanted to launch big right away. Plus, I am bootstrapping everything from my own savings.', vi: 'Chưa—mình muốn mở hoành tráng luôn. Với lại mình tự xoay vốn từ tiền tiết kiệm nên không nợ ai cả.' },
          { speaker: 'learner', en: 'Bootstrapping protects your equity and autonomy, yet it also means cash flow is tight until you break even.', vi: 'Tự xoay vốn giúp giữ cổ phần và quyền tự chủ, nhưng dòng tiền sẽ khá căng cho tới khi bạn hòa vốn.', hint: { vi: 'Nhắc đến "equity", "cash flow" và "break even".', en: 'Mention "equity", "cash flow", and "break even".' } },
          { speaker: 'partner', en: 'Fair point. What if retail foot traffic is slower than I expect in the first three months?', vi: 'Cũng đúng. Nhỡ lượng khách vãng lai 3 tháng đầu chậm hơn dự kiến thì sao?' },
          { speaker: 'learner', en: 'That is why you need a contingency plan—maybe target a B2B niche like supplying local offices to keep profit margins steady.', vi: 'Đó là lý do bạn cần kế hoạch dự phòng—chẳng hạn nhắm tới ngách B2B như giao bánh cho văn phòng để giữ biên lợi nhuận ổn định.', hint: { vi: 'Dùng "contingency plan", "niche" và "profit margins".', en: 'Use "contingency plan", "niche", and "profit margins".' } },
          { speaker: 'partner', en: 'Smart idea! And if the downtown location still struggles after six months, I guess I should not be stubborn.', vi: 'Ý hay đấy! Và nếu mặt bằng trung tâm vẫn chật vật sau 6 tháng, chắc mình cũng không nên cố chấp.' },
          { speaker: 'learner', en: 'Exactly—avoid the sunk-cost trap and stay ready to pivot if customer feedback points you in a better direction.', vi: 'Chuẩn luôn—hãy tránh bẫy chi phí chìm và sẵn sàng xoay trục nếu phản hồi khách hàng chỉ ra hướng tốt hơn.', hint: { vi: 'Kết bằng "sunk-cost trap" và "pivot".', en: 'Wrap up with "sunk-cost trap" and "pivot".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w229-c1', label: { vi: 'Nhận diện đúng rủi ro khởi nghiệp', en: 'Accurate startup risk analysis' }, description: { vi: 'Phân tích được overhead, cash flow, break-even và sunk cost.', en: 'Addressed overhead, cash flow, break-even, and sunk costs.' }, maxPoints: 5 },
        { id: 'w229-c2', label: { vi: 'Đề xuất giải pháp khả thi & khích lệ', en: 'Actionable & supportive advice' }, description: { vi: 'Gợi ý kiểm chứng nhu cầu, ngách B2B và phương án dự phòng.', en: 'Suggested validation, niche pivoting, and contingency plans.' }, maxPoints: 5 },
        { id: 'w229-c3', label: { vi: 'Diễn đạt mạch lạc B2 & phát âm chuẩn', en: 'Cohesive B2 delivery & pronunciation' }, description: { vi: 'Phát âm rõ "validate", "autonomy", "contingency", "niche".', en: 'Clear stress and natural advisory tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_230 = buildWeekLessons({
  weekNumber: 230,
  level: 'Level B1→B2',
  weekTitleVi: 'Kiến thức đầu tư cơ bản & Tư duy dài hạn',
  weekTitleEn: 'Investing Basics & Long-Term Thinking',
  days: [
    {
      dayNumber: 1,
      slug: 'compound-interest-time-horizon',
      title: { vi: 'Lãi kép & Tầm nhìn dài hạn', en: 'Compound Interest & Time Horizon' },
      subtitle: { vi: 'compound interest, asset, risk tolerance, time horizon, inflation', en: 'Explain why starting early beats timing the market' },
      goal: {
        vi: 'Giải thích được sức mạnh của lãi kép và sự khác biệt giữa tiết kiệm tiền mặt với đầu tư dài hạn.',
        en: 'Explain compound interest and why long-term investing differs from holding cash.',
      },
      intro: {
        vi: 'Để tiền nằm yên trong tài khoản có thể khiến sức mua bị bào mòn bởi lạm phát. Tuần 230 trang bị từ vựng B2 về đầu tư cơ bản, phân tán rủi ro và kỷ luật dài hạn.',
        en: 'Leaving all savings in idle cash can quietly erode purchasing power. Week 230 builds your B2 vocabulary for investing basics, diversification, and patience.',
      },
      vocab: [
        { en: 'compound interest', ipa: '/ˌkɑːm.paʊnd ˈɪn.trəst/', vi: 'lãi kép (lãi sinh ra lãi)', example: 'Compound interest rewards consistency far more than large one-off bets.', exampleVi: 'Lãi kép tưởng thưởng cho sự đều đặn nhiều hơn những cú đặt cược lớn một lần.' },
        { en: 'time horizon', ipa: '/taɪm həˈraɪ.zən/', vi: 'khung thời gian đầu tư', example: 'With a twenty-year time horizon, short-term market dips matter less.', exampleVi: 'Với khung thời gian đầu tư 20 năm, các nhịp giảm ngắn hạn ít đáng ngại hơn.' },
        { en: 'risk tolerance', ipa: '/rɪsk ˈtɑːl.ɚ.əns/', vi: 'khả năng chịu đựng rủi ro', example: 'Your portfolio should match your actual risk tolerance, not your neighbor’s.', exampleVi: 'Danh mục đầu tư nên khớp với khả năng chịu rủi ro của bạn, chứ không phải của hàng xóm.' },
        { en: 'asset', ipa: '/ˈæs.et/', vi: 'tài sản (sinh lời)', example: 'Productive assets like index funds or real estate can outpace inflation over time.', exampleVi: 'Các tài sản sinh lời như quỹ chỉ số hay bất động sản có thể vượt lạm phát theo thời gian.' },
        { en: 'volatility', ipa: '/ˌvɑː.ləˈtɪl.ə.t̬i/', vi: 'sự biến động mạnh (giá lên xuống)', example: 'Expect short-term volatility whenever you invest in stocks.', exampleVi: 'Hãy lường trước biến động ngắn hạn mỗi khi đầu tư vào cổ phiếu.' },
      ],
      patterns: [
        {
          en: 'Because of [compound interest], investing [small amounts consistently] over a [long time horizon] builds significant wealth.',
          vi: 'Nhờ [lãi kép], việc đầu tư [đều đặn những khoản nhỏ] trong [khung thời gian dài] tạo ra tài sản đáng kể.',
        },
        {
          en: 'Before choosing [any asset], you need to assess your [time horizon] and [risk tolerance].',
          vi: 'Trước khi chọn [bất kỳ tài sản nào], bạn cần đánh giá [khung thời gian] và [khả năng chịu rủi ro] của mình.',
        },
      ],
      pronunciation: [
        {
          sound: 'volatility /ˌvɑː.ləˈtɪl.ə.t̬i/',
          ipa: '/ˌvɑː.ləˈtɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 3 TIL: vo-lờ-TIL-ờ-đi.', en: 'Stress TIL: vah-luh-TIL-uh-tee.' },
          example: 'volatility · horizon · tolerance',
        },
      ],
      audioLines: [
        'Many beginners think investing requires a huge sum of money or perfect market timing.',
        'In truth, compound interest turns modest, regular contributions into meaningful growth over decades.',
        'While cash feels safe, leaving all your savings uninvested lets inflation erode their real value.',
        'Of course, higher-return assets come with short-term volatility that can test your nerves.',
        'That is why matching your choices to your time horizon and risk tolerance is the foundation of smart investing.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách nối ý với "In truth" và "Of course".', en: 'Listen to the 5 lines, noting "In truth" and "Of course".' },
        { vi: 'Thu âm 3 câu giải thích vai trò của lãi kép và khung thời gian đầu tư.', en: 'Record 3 sentences explaining compound interest and time horizon.' },
      ],
      voicePromptEn: 'Because of compound interest, regular contributions over a long time horizon matter far more than timing the market.',
      voicePromptVi: 'Nhờ lãi kép, việc đóng góp đều đặn trong khung thời gian dài quan trọng hơn nhiều so với việc canh thời điểm thị trường.',
      nextDayTeaser: { vi: 'Ngày 2: Đa dạng hóa danh mục (Diversification) & Quỹ chỉ số!', en: 'Day 2: Diversification & index funds!' },
    },
    {
      dayNumber: 2,
      slug: 'diversification-and-index-funds',
      title: { vi: 'Đa dạng hóa danh mục & Quỹ chỉ số', en: 'Diversification & Index Funds' },
      subtitle: { vi: 'diversify, portfolio, index fund, fee, passive', en: 'Understand how spreading risk simplifies long-term investing' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện về nguyên tắc "không bỏ hết trứng vào một giỏ" và quỹ chỉ số chi phí thấp.',
        en: 'Understand a conversation about diversification and low-fee index funds.',
      },
      intro: {
        vi: 'Chọn từng cổ phiếu riêng lẻ rất dễ rủi ro nếu thiếu thời gian nghiên cứu. Hôm nay bạn sẽ nghe về cách phân tán rủi ro qua quỹ chỉ số.',
        en: 'Picking individual stocks carries high single-company risk. Listen to two colleagues discuss spreading risk with index funds.',
      },
      vocab: [
        { en: 'diversify', ipa: '/dɪˈvɝː.sə.faɪ/', vi: 'đa dạng hóa (phân tán rủi ro)', example: 'Spreading money across sectors helps diversify your portfolio.', exampleVi: 'Phân bổ tiền vào nhiều lĩnh vực giúp đa dạng hóa danh mục đầu tư.' },
        { en: 'portfolio', ipa: '/pɔːrtˈfoʊ.li.oʊ/', vi: 'danh mục đầu tư', example: 'A balanced portfolio usually mixes stocks, bonds, and cash.', exampleVi: 'Một danh mục cân bằng thường kết hợp cổ phiếu, trái phiếu và tiền mặt.' },
        { en: 'index fund', ipa: '/ˈɪn.deks fʌnd/', vi: 'quỹ chỉ số (mô phỏng thị trường chung)', example: 'Low-fee index funds let beginners own hundreds of companies at once.', exampleVi: 'Quỹ chỉ số phí thấp giúp người mới sở hữu cùng lúc hàng trăm công ty.' },
        { en: 'expense ratio', ipa: '/ɪkˈspens ˈreɪ.ʃoʊ/', vi: 'tỷ lệ phí quản lý quỹ', example: 'Always check the expense ratio, since high fees eat into long-term returns.', exampleVi: 'Hãy luôn kiểm tra tỷ lệ phí quản lý vì phí cao sẽ bào mòn lợi nhuận dài hạn.' },
      ],
      patterns: [
        {
          en: 'Rather than [betting on one stock], [an index fund] lets you [diversify] across [hundreds of companies] at a low cost.',
          vi: 'Thay vì [đặt cược vào một mã cổ phiếu], [quỹ chỉ số] giúp bạn [đa dạng hóa] qua [hàng trăm công ty] với chi phí thấp.',
        },
      ],
      pronunciation: [
        {
          sound: 'diversify /dɪˈvɝː.sə.faɪ/',
          ipa: '/dɪˈvɝː.sə.faɪ/',
          tip: { vi: 'Nhấn âm 2 VER: đi-VỚR-sờ-fai.', en: 'Stress VER: di-VUR-suh-fy.' },
          example: 'diversify · portfolio · expense ratio',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I want to start investing a little each month, yet picking individual stocks feels overwhelming.' },
        { speaker: 'B', text: 'I felt the exact same way. That is why many long-term investors use broad index funds.' },
        { speaker: 'A', text: 'How do index funds reduce risk?' },
        { speaker: 'B', text: 'They automatically diversify your portfolio across hundreds of companies, so one bad quarter for a single firm will not wipe you out.' },
        { speaker: 'A', text: 'Anything I should watch out for before picking a fund?' },
        { speaker: 'B', text: 'Check the expense ratio—keeping annual fees low leaves more compound growth in your pocket.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu giải thích lợi ích của việc đa dạng hóa danh mục.', en: 'Explain the benefit of portfolio diversification in 2 sentences.' },
      ],
      voicePromptEn: 'Rather than betting on one company, low-fee index funds diversify your portfolio across the broader market.',
      voicePromptVi: 'Thay vì đặt cược vào một công ty, quỹ chỉ số phí thấp giúp đa dạng hóa danh mục trên toàn thị trường.',
      nextDayTeaser: { vi: 'Ngày 3: Tránh bẫy tâm lý FOMO & đầu cơ ngắn hạn!', en: 'Day 3: Avoiding FOMO, hype & emotional investing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w230d2-q1',
            question: { vi: 'Tại sao người A ngần ngại khi tự chọn cổ phiếu lẻ?', en: 'Why is Speaker A hesitant to pick individual stocks?' },
            options: ['It feels overwhelming', 'It is illegal for beginners', 'Stocks have no returns'],
            correctIndex: 0,
            explanation: { vi: 'Người A thấy việc tự chọn từng cổ phiếu khá choáng ngợp.', en: 'Speaker A says picking individual stocks feels overwhelming.' },
          },
          {
            id: 'w230d2-q2',
            question: { vi: 'Quỹ chỉ số giúp giảm rủi ro bằng cách nào?', en: 'How do index funds reduce risk?' },
            options: ['By guaranteeing zero volatility', 'By diversifying across hundreds of companies', 'By locking cash for 50 years'],
            correctIndex: 1,
            explanation: { vi: 'Phân tán danh mục qua hàng trăm doanh nghiệp cùng lúc.', en: 'By diversifying across hundreds of companies.' },
          },
          {
            id: 'w230d2-q3',
            question: { vi: 'Người B khuyên nên kiểm tra chỉ số nào trước khi chọn quỹ?', en: 'What should Speaker A check before choosing a fund?' },
            options: ['The CEO’s age', 'The expense ratio (annual fees)', 'Daily news headlines'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm tra tỷ lệ phí quản lý để tránh phí cao ăn mòn lãi kép.', en: 'Check the expense ratio to keep fees low.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'fomo-speculation-vs-investing',
      title: { vi: 'Tâm lý FOMO, Đầu cơ & Kỷ luật cảm xúc', en: 'FOMO, Speculation & Emotional Discipline' },
      subtitle: { vi: 'speculate, herd mentality, panic sell, discipline, hype', en: 'Distinguish long-term investing from speculative hype' },
      goal: {
        vi: 'Phân biệt được đầu tư dài hạn với đầu cơ theo đám đông (FOMO) và hiện tượng bán tháo hoảng loạn.',
        en: 'Distinguish disciplined investing from herd-driven speculation and panic selling.',
      },
      intro: {
        vi: 'Kẻ thù lớn nhất của nhà đầu tư thường không phải thị trường, mà là cảm xúc tham lam khi giá tăng và hoảng sợ khi giá giảm.',
        en: 'An investor’s toughest opponent is rarely the market itself—it is FOMO at the top and panic at the bottom.',
      },
      vocab: [
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'đầu cơ ngắn hạn', example: 'Chasing overnight trends is speculating, not building long-term wealth.', exampleVi: 'Chạy theo xu hướng qua đêm là đầu cơ, không phải xây dựng tài sản dài hạn.' },
        { en: 'herd mentality', ipa: '/hɝːd menˈtæl.ə.t̬i/', vi: 'tâm lý bầy đàn', example: 'Herd mentality pushes people to buy high out of fear of missing out.', exampleVi: 'Tâm lý bầy đàn khiến nhiều người mua đuổi ở giá cao vì sợ bỏ lỡ.' },
        { en: 'panic sell', ipa: '/ˈpæn.ɪk sel/', vi: 'bán tháo vì hoảng loạn', example: 'If you panic sell during a downturn, you lock in your losses.', exampleVi: 'Nếu bạn bán tháo hoảng loạn khi thị trường giảm, bạn tự chốt lỗ thật cho mình.' },
      ],
      patterns: [
        {
          en: 'When [herd mentality] takes over, people often [buy on hype] and [panic sell] at the worst moment.',
          vi: 'Khi [tâm lý bầy đàn] chi phối, mọi người hay [mua theo tin đồn] rồi [bán tháo hoảng loạn] đúng lúc tệ nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/',
          ipa: '/ˈspek.jə.leɪt/',
          tip: { vi: 'Nhấn âm đầu SPEK: SPÉK-yờ-layt.', en: 'Stress SPEK: SPEK-yuh-late.' },
          example: 'speculate · herd mentality · panic sell',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Everyone at the office is talking about a hot new coin that doubled last week. Should I jump in?' },
        { speaker: 'B', text: 'Be careful—that sounds like herd mentality and hype rather than a sound investment.' },
        { speaker: 'A', text: 'I just hate feeling like I am missing out on easy gains.' },
        { speaker: 'B', text: 'FOMO is normal, yet people who speculate on hype often panic sell the moment prices drop twenty percent. Automated monthly investing removes that emotional drama.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen to the dialogue and answer the quiz.' },
        { vi: 'Nói 2 câu giải thích vì sao đầu tư tự động hằng tháng giúp giảm áp lực cảm xúc.', en: 'Explain in 2 sentences why automated monthly investing reduces emotional stress.' },
      ],
      voicePromptEn: 'When herd mentality takes over, people speculate on hype and panic sell during normal market dips.',
      voicePromptVi: 'Khi tâm lý bầy đàn lấn át, người ta đầu cơ theo tin đồn rồi bán tháo hoảng loạn khi thị trường điều chỉnh.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết lập quỹ khẩn cấp trước khi đầu tư!', en: 'Day 4: Emergency funds before investing!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the audio.' },
        items: [
          {
            id: 'w230d3-q1',
            question: { vi: 'Người B cảnh báo người A đang bị tác động bởi điều gì?', en: 'What does Speaker B warn Speaker A about?' },
            options: ['Tax penalties', 'Herd mentality and hype', 'Bank transfer limits'],
            correctIndex: 1,
            explanation: { vi: 'Tâm lý bầy đàn và sự thổi phồng ngắn hạn.', en: 'Herd mentality and hype.' },
          },
          {
            id: 'w230d3-q2',
            question: { vi: 'Giải pháp nào giúp loại bỏ sự chi phối của cảm xúc?', en: 'What solution removes emotional drama?' },
            options: ['Checking prices every hour', 'Automated monthly investing', 'Borrowing money to speculate'],
            correctIndex: 1,
            explanation: { vi: 'Đầu tư tự động hằng tháng giúp giữ kỷ luật và bỏ qua cảm xúc nhất thời.', en: 'Automated monthly investing.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'emergency-fund-before-investing',
      title: { vi: 'Quỹ khẩn cấp & Thứ tự ưu tiên tài chính', en: 'Emergency Funds & Financial Order' },
      subtitle: { vi: 'liquid, emergency fund, high-interest debt, sequence, safety net', en: 'Explain why liquidity comes before long-term market exposure' },
      goal: {
        vi: 'Trình bày được thứ tự ưu tiên tài chính lành mạnh: xóa nợ lãi cao → lập quỹ khẩn cấp thanh khoản cao → đầu tư dài hạn.',
        en: 'Articulate a sound financial sequence: pay high-interest debt, build liquid reserves, then invest long term.',
      },
      intro: {
        vi: 'Đầu tư dài hạn chỉ phát huy tác dụng khi bạn không bị ép bán tháo lúc gặp chuyện đột xuất. Ngày 4 nhấn mạnh vai trò của thanh khoản.',
        en: 'Long-term investing only works if an unexpected bill never forces you to sell at a loss. Day 4 focuses on liquidity and sequence.',
      },
      vocab: [
        { en: 'liquid', ipa: '/ˈlɪk.wɪd/', vi: 'có tính thanh khoản cao (dễ rút thành tiền mặt)', example: 'Your emergency fund should stay in a liquid account, not locked in real estate.', exampleVi: 'Quỹ khẩn cấp nên nằm ở tài khoản thanh khoản cao, không nên kẹt trong bất động sản.' },
        { en: 'safety net', ipa: '/ˈseɪf.ti net/', vi: 'lưới an toàn tài chính', example: 'Six months of living expenses acts as a reliable safety net.', exampleVi: 'Chi phí sinh hoạt 6 tháng đóng vai trò như một lưới an toàn đáng tin cậy.' },
        { en: 'high-interest debt', ipa: '/ˌhaɪˈɪn.trəst det/', vi: 'nợ lãi suất cao (như thẻ tín dụng)', example: 'Paying off high-interest debt gives a guaranteed return.', exampleVi: 'Trả dứt nợ lãi suất cao mang lại mức sinh lời chắc chắn nhất.' },
      ],
      patterns: [
        {
          en: 'Before putting money into [volatile assets], you need a [liquid safety net] so you never have to [sell at a loss].',
          vi: 'Trước khi đưa tiền vào [tài sản biến động], bạn cần một [lưới an toàn thanh khoản cao] để không bao giờ phải [bán lỗ].',
        },
      ],
      pronunciation: [
        {
          sound: 'liquid /ˈlɪk.wɪd/ · debt /det/',
          ipa: '/ˈlɪk.wɪd · det/',
          tip: { vi: 'Chữ "b" trong "debt" bị câm! Đọc là DET.', en: 'Silent "b" in "debt"—pronounce it DET.' },
          example: 'liquid · debt · safety net',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I just got a year-end bonus. Should I put all of it into an index fund tomorrow?' },
        { speaker: 'B', text: 'Hold on—do you have any high-interest debt or a liquid emergency fund yet?' },
        { speaker: 'A', text: 'I still have a small credit card balance, and maybe one month of savings.' },
        { speaker: 'B', text: 'Then clear the credit card first and build a three-to-six-month safety net. Once that foundation is solid, your long-term investments will never be interrupted.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Đọc chuẩn từ "debt" (âm b câm) trong câu nêu thứ tự ưu tiên tài chính.', en: 'Practice pronouncing "debt" (silent b) in your priority sentence.' },
      ],
      voicePromptEn: 'Before investing in volatile assets, pay off high-interest debt and build a liquid safety net.',
      voicePromptVi: 'Trước khi đầu tư vào tài sản biến động, hãy trả hết nợ lãi cao và xây dựng lưới an toàn thanh khoản cao.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Tư duy đầu tư dài hạn!', en: 'Day 5: 2-minute synthesis talk on Long-Term Investing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w230d4-q1',
            question: { vi: 'Người B khuyên người A xử lý khoản nào đầu tiên với tiền thưởng?', en: 'What does Speaker B advise doing first with the bonus?' },
            options: ['Buying high-risk stocks', 'Clearing the credit card balance and building a safety net', 'Booking a luxury trip'],
            correctIndex: 1,
            explanation: { vi: 'Trả dứt nợ thẻ tín dụng lãi cao và xây quỹ khẩn cấp 3–6 tháng.', en: 'Clear the credit card balance and build a 3–6 month safety net.' },
          },
          {
            id: 'w230d4-q2',
            question: { vi: 'Tại sao cần có quỹ khẩn cấp trước khi đầu tư dài hạn?', en: 'Why build an emergency fund before long-term investing?' },
            options: ['So investments are never interrupted by sudden bills', 'To avoid paying any fees', 'Because banks require it'],
            correctIndex: 0,
            explanation: { vi: 'Để các khoản đầu tư dài hạn không bị gián đoạn khi có việc đột xuất.', en: 'So long-term investments are never interrupted.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week230-monologue-review',
      title: { vi: 'Tổng hợp Tuần 230: Bài nói 2 phút về Tư duy đầu tư dài hạn', en: 'Week 230 Review: 2-Minute Long-Term Investing Talk' },
      subtitle: { vi: 'Kết nối lãi kép, đa dạng hóa, kỷ luật và thanh khoản', en: 'Connect compounding, diversification, discipline, and liquidity' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây về triết lý đầu tư dài hạn an toàn cho người mới.',
        en: 'Deliver a structured 90–120 second talk on sound long-term investing principles.',
      },
      intro: {
        vi: 'Kết nối toàn bộ nền tảng Tuần 230 thành một bài nói B2 rõ ràng, có cấu trúc từ nền móng an toàn tới tăng trưởng dài hạn.',
        en: 'Tie Week 230 together into a clear B2 monologue moving from financial foundations to long-term compounding.',
      },
      vocab: [
        { en: 'stay the course', ipa: '/steɪ ðə kɔːrs/', vi: 'kiên định giữ vững lộ trình', example: 'During market drops, the hardest yet smartest move is to stay the course.', exampleVi: 'Khi thị trường giảm, bước đi khó nhất nhưng khôn ngoan nhất là kiên định giữ lộ trình.' },
      ],
      patterns: [
        {
          en: 'Long-term investing is less about [predicting headlines] and more about [building a safety net, diversifying, and staying the course].',
          vi: 'Đầu tư dài hạn ít phụ thuộc vào [đoán tin tức], mà nằm ở việc [xây lưới an toàn, đa dạng hóa và kiên định lộ trình].',
        },
      ],
      pronunciation: [
        {
          sound: 'diversify · volatility · compound interest',
          ipa: '/dɪˈvɝː.sə.faɪ · ˌvɑː.ləˈtɪl.ə.t̬i · ˌkɑːm.paʊnd ˈɪn.trəst/',
          tip: { vi: 'Giữ nhịp nói điềm tĩnh, nhấn mạnh các động từ cốt lõi.', en: 'Maintain a calm, authoritative cadence.' },
          example: 'diversify · volatility · compound interest',
        },
      ],
      audioLines: [
        'Smart investing begins long before you buy your first stock or fund.',
        'First, clearing high-interest debt and keeping a liquid safety net ensures you never have to sell during an emergency.',
        'Once that foundation is ready, compound interest becomes your strongest ally over a ten- or twenty-year time horizon.',
        'Rather than speculating on hype, low-fee index funds help beginners diversify easily and protect returns from high fees.',
        'Naturally, short-term volatility will test your nerves, yet avoiding herd mentality keeps you from panic selling.',
        'Ultimately, patience and consistency outperform flashy shortcuts every single time.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý trình tự "First → Once → Rather than → Ultimately".', en: 'Listen twice, noting the sequence markers.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về nguyên tắc đầu tư dài hạn.', en: 'Speak for 90–120 seconds unscripted on long-term investing principles.' },
      ],
      voicePromptEn: 'Long-term investing relies on a liquid safety net, broad diversification, and the discipline to stay the course.',
      voicePromptVi: 'Đầu tư dài hạn dựa trên lưới an toàn thanh khoản cao, sự đa dạng hóa rộng và kỷ luật kiên định lộ trình.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Đầu tư dài hạn!', en: 'Day 6: Speed Drill on Long-Term Investing!' },
    },
    {
      dayNumber: 6,
      slug: 'week230-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đầu tư & Tư duy dài hạn', en: 'Speed Drill: Investing & Long-Term Thinking' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond decisively within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về lãi kép, quỹ chỉ số, FOMO và thanh khoản.',
        en: 'Respond swiftly to questions on compounding, index funds, FOMO, and liquidity.',
      },
      intro: {
        vi: 'Trả lời ngắn gọn, chắc chắn bằng thuật ngữ tài chính chuẩn B2.',
        en: 'Keep answers concise and grounded in B2 financial terminology.',
      },
      vocab: [
        { en: 'nest egg', ipa: '/ˈnest eɡ/', vi: 'khoản tiền tích lũy cho tương lai/hưu trí', example: 'Automating transfers helps grow your retirement nest egg.', exampleVi: 'Chuyển khoản tự động giúp tích lũy khoản tiền hưu trí lớn dần.' },
      ],
      patterns: [
        {
          en: 'Because [inflation] erodes cash, [long-term assets] help preserve and grow your [nest egg].',
          vi: 'Vì [lạm phát] bào mòn tiền mặt, [tài sản dài hạn] giúp bảo toàn và gia tăng [khoản tích lũy tương lai].',
        },
      ],
      pronunciation: [
        {
          sound: 'liquid · debt · volatility',
          ipa: '/ˈlɪk.wɪd · det · ˌvɑː.ləˈtɪl.ə.t̬i/',
          tip: { vi: 'Không đọc âm "b" trong "debt".', en: 'Keep the "b" silent in "debt".' },
          example: 'liquid · debt · volatility',
        },
      ],
      audioLines: [
        'Why avoid panic selling during a market dip? Because selling locks in temporary losses!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Matching your portfolio to your time horizon and risk tolerance helps you stay the course during volatility.',
      voicePromptVi: 'Điều chỉnh danh mục theo khung thời gian và khả năng chịu rủi ro giúp bạn vững vàng khi thị trường biến động.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi kế hoạch tài chính dài hạn với cố vấn!', en: 'Day 7: Role-play a long-term financial planning check-in!' },
      speedDrill: [
        {
          id: 'w230-sd1',
          questionEn: 'Why is starting early so powerful in investing?',
          questionVi: 'Tại sao bắt đầu sớm lại có sức mạnh lớn trong đầu tư?',
          responseSeconds: 4,
          modelAnswerEn: 'Because compound interest gives your returns decades to multiply.',
          hintVi: 'Dùng "compound interest".',
        },
        {
          id: 'w230-sd2',
          questionEn: 'How do index funds help beginners manage risk?',
          questionVi: 'Quỹ chỉ số giúp người mới quản lý rủi ro bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They diversify your money across hundreds of companies at a very low expense ratio.',
          hintVi: 'Dùng "diversify" và "expense ratio".',
        },
        {
          id: 'w230-sd3',
          questionEn: 'What is the danger of herd mentality in markets?',
          questionVi: 'Mối nguy của tâm lý bầy đàn trên thị trường là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'It pushes people to buy on hype and panic sell when prices dip.',
          hintVi: 'Dùng "hype" và "panic sell".',
        },
        {
          id: 'w230-sd4',
          questionEn: 'Why should an emergency fund stay liquid?',
          questionVi: 'Vì sao quỹ khẩn cấp cần giữ tính thanh khoản cao?',
          responseSeconds: 4,
          modelAnswerEn: 'So you can access cash immediately without selling long-term assets at a loss.',
          hintVi: 'Nhắc đến tiếp cận tiền ngay mà không phải bán lỗ.',
        },
        {
          id: 'w230-sd5',
          questionEn: 'What should guide your asset mix before you invest?',
          questionVi: 'Điều gì nên dẫn dắt tỷ trọng tài sản trước khi bạn đầu tư?',
          responseSeconds: 4,
          modelAnswerEn: 'Your personal time horizon and genuine risk tolerance.',
          hintVi: 'Dùng "time horizon" và "risk tolerance".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week230-roleplay',
      title: { vi: 'Nhập vai: Lập kế hoạch đầu tư dài hạn cùng cố vấn', en: 'Role-Play: Long-Term Investing Strategy Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng cố vấn tài chính Elena', en: '8-turn planning session with financial educator Elena' },
      goal: {
        vi: 'Trình bày mục tiêu dài hạn, khả năng chịu rủi ro và lựa chọn chiến lược đầu tư kỷ luật.',
        en: 'Discuss your time horizon, risk tolerance, and disciplined investing plan with a financial educator.',
      },
      intro: {
        vi: 'Bạn vừa nhận khoản tiền tiết kiệm đầu tiên và muốn trao đổi với cố vấn Elena để lên lộ trình 15 năm tới thay vì chạy theo tin đồn ngắn hạn.',
        en: 'You are sitting down with financial educator Elena to map out a 15-year plan instead of chasing short-term market noise.',
      },
      vocab: [
        { en: 'rebalance', ipa: '/ˌriːˈbæl.əns/', vi: 'tái cân bằng danh mục', example: 'We rebalance our portfolio once a year to keep risk on target.', exampleVi: 'Chúng tôi tái cân bằng danh mục mỗi năm một lần để giữ mức rủi ro đúng mục tiêu.' },
      ],
      patterns: [
        {
          en: 'Given my [15-year time horizon], I want to [diversify] through [index funds] and [rebalance] once a year.',
          vi: 'Với [khung thời gian 15 năm], tôi muốn [đa dạng hóa] qua [quỹ chỉ số] và [tái cân bằng] mỗi năm một lần.',
        },
      ],
      pronunciation: [
        {
          sound: 'rebalance · time horizon · compound interest',
          ipa: '/ˌriːˈbæl.əns · taɪm həˈraɪ.zən · ˌkɑːm.paʊnd ˈɪn.trəst/',
          tip: { vi: 'Giữ giọng điềm tĩnh, thể hiện tư duy kỷ luật dài hạn.', en: 'Keep a steady, thoughtful tone.' },
          example: 'rebalance · time horizon · compound interest',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! Before we look at specific assets, what is your time horizon for this goal?' },
        { speaker: 'B', text: 'At least fifteen years. I already cleared high-interest debt and built a six-month liquid safety net.' },
        { speaker: 'A', text: 'Great foundation! Are you tempted to speculate on hot trends, or do you prefer steady growth?' },
        { speaker: 'B', text: 'Steady growth—I would rather diversify with low-fee index funds and let compound interest work.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Elena và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'With a fifteen-year time horizon and a liquid safety net in place, I want to diversify via low-fee index funds.',
      voicePromptVi: 'Với khung thời gian 15 năm và lưới an toàn thanh khoản sẵn sàng, tôi muốn đa dạng hóa qua quỹ chỉ số phí thấp.',
      nextDayTeaser: { vi: 'Tuần 231: Chuỗi cung ứng toàn cầu & Thương mại!', en: 'Week 231: Global Supply Chains & Trade!' },
      rolePlay: {
        scenario: { vi: 'Buổi trao đổi lộ trình đầu tư 15 năm cùng cố vấn Elena.', en: '15-year investing strategy review with financial educator Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Nhà đầu tư cá nhân (Individual Investor)',
        lines: [
          { speaker: 'partner', en: 'Glad we could meet! Before we talk about returns, have you already set up your financial foundation?', vi: 'Rất vui được gặp bạn! Trước khi nói chuyện lợi nhuận, bạn đã chuẩn bị nền tảng tài chính an toàn chưa?' },
          { speaker: 'learner', en: 'Yes—I paid off all high-interest debt and keep a six-month liquid safety net in case of emergencies.', vi: 'Rồi ạ—mình đã trả hết nợ lãi cao và giữ lưới an toàn thanh khoản 6 tháng phòng khi khẩn cấp.', hint: { vi: 'Dùng "high-interest debt" và "liquid safety net".', en: 'Use "high-interest debt" and "liquid safety net".' } },
          { speaker: 'partner', en: 'That puts you ahead of most beginners. What is your time horizon and risk tolerance for this portfolio?', vi: 'Vậy là bạn đi trước hầu hết người mới rồi. Khung thời gian và khả năng chịu rủi ro của bạn thế nào?' },
          { speaker: 'learner', en: 'My time horizon is about fifteen years, and I have moderate risk tolerance—I can handle normal volatility without panic selling.', vi: 'Khung thời gian của mình khoảng 15 năm, mức chịu rủi ro trung bình—mình chịu được biến động bình thường mà không bán tháo.', hint: { vi: 'Dùng "time horizon", "risk tolerance", "volatility" và "panic selling".', en: 'Include "time horizon", "risk tolerance", and "volatility".' } },
          { speaker: 'partner', en: 'A lot of people ask me whether they should speculate on single trending stocks. Where do you stand?', vi: 'Nhiều người hay hỏi mình có nên đầu cơ vào một vài cổ phiếu đang sốt không. Quan điểm của bạn thì sao?' },
          { speaker: 'learner', en: 'I prefer to avoid herd mentality. Instead, I want to diversify using low-fee index funds and check the expense ratio carefully.', vi: 'Mình muốn tránh tâm lý bầy đàn. Thay vào đó, mình chọn đa dạng hóa bằng quỹ chỉ số phí thấp và soi kỹ tỷ lệ phí quản lý.', hint: { vi: 'Dùng "herd mentality", "diversify", "index funds" và "expense ratio".', en: 'Use "herd mentality", "diversify", and "expense ratio".' } },
          { speaker: 'partner', en: 'Solid plan. How will you stay consistent when headlines get noisy?', vi: 'Kế hoạch rất chắc chắn. Bạn sẽ giữ sự đều đặn thế nào khi tin tức thị trường nhiễu loạn?' },
          { speaker: 'learner', en: 'I will automate monthly contributions so compound interest works quietly, and rebalance once a year to stay the course.', vi: 'Mình sẽ tự động hóa khoản góp hằng tháng để lãi kép làm việc âm thầm, và tái cân bằng mỗi năm một lần để giữ đúng lộ trình.', hint: { vi: 'Kết hợp "compound interest", "rebalance" và "stay the course".', en: 'Include "compound interest", "rebalance", and "stay the course".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w230-c1', label: { vi: 'Nắm vững thứ tự ưu tiên tài chính', en: 'Sound financial sequencing' }, description: { vi: 'Nêu rõ xử lý nợ lãi cao và quỹ khẩn cấp thanh khoản trước.', en: 'Prioritized debt payoff and liquid safety net first.' }, maxPoints: 5 },
        { id: 'w230-c2', label: { vi: 'Chiến lược dài hạn & kiểm soát cảm xúc', en: 'Long-term strategy & emotional discipline' }, description: { vi: 'Dùng đúng "compound interest", "diversify", "index funds", "herd mentality".', en: 'Applied compounding, diversification, and discipline clearly.' }, maxPoints: 5 },
        { id: 'w230-c3', label: { vi: 'Phát âm chuẩn & diễn đạt tự tin B2', en: 'Accurate pronunciation & confident B2 tone' }, description: { vi: 'Phát âm chuẩn "debt", "liquid", "volatility", "diversify".', en: 'Accurate stress and composed delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_231 = buildWeekLessons({
  weekNumber: 231,
  level: 'Level B1→B2',
  weekTitleVi: 'Chuỗi cung ứng toàn cầu & Thương mại',
  weekTitleEn: 'Global Supply Chains & Trade',
  days: [
    {
      dayNumber: 1,
      slug: 'global-supply-chain-interdependence',
      title: { vi: 'Chuỗi cung ứng toàn cầu & Sự phụ thuộc lẫn nhau', en: 'Global Supply Chains & Interdependence' },
      subtitle: { vi: 'supply chain, bottleneck, raw materials, logistics, disrupt', en: 'Describe how components travel across borders before reaching shelves' },
      goal: {
        vi: 'Giải thích được cách một sản phẩm hiện đại phụ thuộc vào chuỗi cung ứng xuyên biên giới và tác động của điểm nghẽn.',
        en: 'Explain how modern products rely on cross-border supply chains and what happens when bottlenecks occur.',
      },
      intro: {
        vi: 'Một chiếc điện thoại hay đôi giày chạy bộ thường đi qua hàng chục quốc gia trước khi tới tay bạn. Tuần 231 khám phá hậu trường thương mại toàn cầu.',
        en: 'A single smartphone or pair of running shoes crosses dozens of borders before reaching your hands. Week 231 explores global trade and logistics.',
      },
      vocab: [
        { en: 'supply chain', ipa: '/səˈplaɪ tʃeɪn/', vi: 'chuỗi cung ứng', example: 'A resilient supply chain keeps factories running smoothly.', exampleVi: 'Một chuỗi cung ứng vững vàng giúp các nhà máy vận hành trơn tru.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'điểm nghẽn cổ chai', example: 'A port bottleneck delayed component deliveries by three weeks.', exampleVi: 'Điểm nghẽn tại cảng biển đã làm trễ giao linh kiện ba tuần.' },
        { en: 'raw materials', ipa: '/ˌrɑː məˈtɪr.i.əlz/', vi: 'nguyên vật liệu thô', example: 'Factories face higher costs when raw materials become scarce.', exampleVi: 'Các nhà máy đối mặt chi phí cao hơn khi nguyên vật liệu thô khan hiếm.' },
        { en: 'logistics', ipa: '/ləˈdʒɪs.tɪks/', vi: 'hậu cần, vận tải và kho bãi', example: 'Smart logistics software tracks containers in real time.', exampleVi: 'Phần mềm hậu cần thông minh theo dõi container theo thời gian thực.' },
        { en: 'disrupt', ipa: '/dɪsˈrʌpt/', vi: 'làm gián đoạn', example: 'Severe weather can disrupt shipping lanes across entire regions.', exampleVi: 'Thời tiết khắc nghiệt có thể làm gián đoạn tuyến hàng hải qua cả một khu vực.' },
      ],
      patterns: [
        {
          en: 'Because [modern manufacturing] is deeply interconnected, a [bottleneck] in one port can [disrupt] [global deliveries].',
          vi: 'Vì [sản xuất hiện đại] gắn kết chặt chẽ, một [điểm nghẽn] ở một cảng có thể [làm gián đoạn] [giao hàng toàn cầu].',
        },
        {
          en: 'When [raw materials] face [logistics delays], consumers eventually see [higher retail prices].',
          vi: 'Khi [nguyên vật liệu thô] gặp [chậm trễ hậu cần], người tiêu dùng cuối cùng sẽ thấy [giá bán lẻ tăng].',
        },
      ],
      pronunciation: [
        {
          sound: 'logistics /ləˈdʒɪs.tɪks/',
          ipa: '/ləˈdʒɪs.tɪks/',
          tip: { vi: 'Nhấn âm 2 JIS: lờ-JIS-tiks, không đọc là "lô-gíc-tíc".', en: 'Stress JIS: luh-JIS-tiks with a soft /dʒ/.' },
          example: 'logistics · bottleneck · disrupt',
        },
      ],
      audioLines: [
        'We rarely think about logistics until an item we ordered goes out of stock for weeks.',
        'In reality, most everyday products depend on a complex global supply chain.',
        'Raw materials are extracted in one country, processed in another, and assembled thousands of miles away.',
        'Because this system is so tightly timed, even a minor port bottleneck can disrupt production lines.',
        'When delays pile up, companies face higher freight costs that eventually pass on to consumers.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách đọc chuẩn từ "logistics".', en: 'Listen to the 5 lines, focusing on "logistics".' },
        { vi: 'Thu âm 3 câu mô tả tác động dây chuyền khi một khâu vận tải bị tắc nghẽn.', en: 'Record 3 sentences describing the domino effect of a shipping bottleneck.' },
      ],
      voicePromptEn: 'Because global manufacturing is tightly timed, a single port bottleneck can disrupt the entire supply chain.',
      voicePromptVi: 'Vì sản xuất toàn cầu được căn giờ rất sát, chỉ một điểm nghẽn cảng biển cũng có thể làm gián đoạn cả chuỗi cung ứng.',
      nextDayTeaser: { vi: 'Ngày 2: Mô hình "Just-in-Time" vs. Dự trữ an toàn!', en: 'Day 2: Just-in-Time vs. building supply buffers!' },
    },
    {
      dayNumber: 2,
      slug: 'just-in-time-vs-resilience',
      title: { vi: 'Tối ưu "Just-in-Time" hay Dự trữ an toàn?', en: 'Just-in-Time vs. Supply Chain Resilience' },
      subtitle: { vi: 'just-in-time, inventory, buffer, diversify suppliers, lead time', en: 'Compare lean efficiency with shock-resistant inventory buffers' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi giữa hai quản lý vận hành về đánh đổi giữa giảm tồn kho và tăng sức chống chịu.',
        en: 'Understand an operations discussion weighing lean inventory against resilient supply buffers.',
      },
      intro: {
        vi: 'Nhiều năm qua, các hãng chuộng mô hình "Just-in-Time" (hàng tới đúng lúc cần) để tiết kiệm kho bãi. Nhưng khi khủng hoảng xảy ra, mô hình này bộc lộ điểm yếu nào?',
        en: 'For decades, firms favored Just-in-Time delivery to slash storage costs. Listen to two operations managers debate its limits.',
      },
      vocab: [
        { en: 'inventory', ipa: '/ˈɪn.vən.tɔːr.i/', vi: 'hàng tồn kho', example: 'Holding extra inventory ties up cash, yet prevents factory shutdowns.', exampleVi: 'Giữ thêm hàng tồn kho tốn vốn, nhưng giúp tránh phải dừng dây chuyền nhà máy.' },
        { en: 'lead time', ipa: '/ˈliːd taɪm/', vi: 'thời gian chờ từ lúc đặt đến lúc nhận hàng', example: 'Our lead time for imported chips jumped from four weeks to twelve.', exampleVi: 'Thời gian chờ chip nhập khẩu của chúng tôi tăng từ 4 tuần lên 12 tuần.' },
        { en: 'buffer', ipa: '/ˈbʌf.ɚ/', vi: 'khoảng đệm dự phòng', example: 'Keeping a two-week buffer of parts protects us from sudden delays.', exampleVi: 'Giữ lượng linh kiện đệm đủ dùng 2 tuần giúp chúng tôi tránh trễ đột xuất.' },
      ],
      patterns: [
        {
          en: 'While [just-in-time] cuts [storage costs], a [modest buffer] prevents [costly shutdowns] when [lead times] stretch.',
          vi: 'Dù [vừa kịp lúc] giảm [chi phí lưu kho], một [lượng đệm vừa phải] giúp tránh [dừng máy tốn kém] khi [thời gian chờ] kéo dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'inventory /ˈɪn.vən.tɔːr.i/',
          ipa: '/ˈɪn.vən.tɔːr.i/',
          tip: { vi: 'Nhấn âm đầu IN: IN-vừn-to-ri.', en: 'Stress IN: IN-vuhn-tor-ee.' },
          example: 'inventory · lead time · buffer',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our finance team wants to cut warehouse inventory to save money next quarter.' },
        { speaker: 'B', text: 'Careful—pure just-in-time looks great on a spreadsheet until lead times suddenly double.' },
        { speaker: 'A', text: 'So you think we should keep a buffer of critical parts?' },
        { speaker: 'B', text: 'Yes, at least for components with only one supplier. Even better, let us qualify a second local supplier so we are not exposed to one route.' },
        { speaker: 'A', text: 'Smart—balancing cost efficiency with resilience makes way more sense.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 3 câu.', en: 'Listen to the dialogue and answer the 3-question quiz.' },
        { vi: 'Nói 2 câu về lý do doanh nghiệp nên giữ lượng hàng đệm cho linh kiện trọng yếu.', en: 'Say 2 sentences on why firms need a buffer for critical parts.' },
      ],
      voicePromptEn: 'While just-in-time cuts storage costs, keeping a modest buffer prevents costly shutdowns when lead times stretch.',
      voicePromptVi: 'Dù mô hình vừa kịp lúc giảm chi phí kho, giữ lượng đệm vừa phải giúp tránh dừng máy tốn kém khi thời gian chờ kéo dài.',
      nextDayTeaser: { vi: 'Ngày 3: Thuế quan, bảo hộ thương mại & dịch chuyển sản xuất!', en: 'Day 3: Tariffs, trade policy & nearshoring!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w231d2-q1',
            question: { vi: 'Đội ngũ tài chính muốn làm gì để tiết kiệm chi phí?', en: 'What does the finance team want to do to save money?' },
            options: ['Cut warehouse inventory', 'Hire more drivers', 'Double office space'],
            correctIndex: 0,
            explanation: { vi: 'Cắt giảm lượng hàng tồn kho trong kho bãi.', en: 'Cut warehouse inventory.' },
          },
          {
            id: 'w231d2-q2',
            question: { vi: 'Người B đề xuất giữ hàng đệm cho loại linh kiện nào?', en: 'Which parts does Speaker B suggest keeping a buffer for?' },
            options: ['Cheap packaging', 'Critical components with only one supplier', 'Seasonal decorations'],
            correctIndex: 1,
            explanation: { vi: 'Các linh kiện trọng yếu chỉ có một nhà cung cấp.', en: 'Critical components with only one supplier.' },
          },
          {
            id: 'w231d2-q3',
            question: { vi: 'Giải pháp bổ sung mà người B đưa ra là gì?', en: 'What additional solution does Speaker B propose?' },
            options: ['Qualifying a second local supplier', 'Canceling all overseas orders', 'Raising retail prices immediately'],
            correctIndex: 0,
            explanation: { vi: 'Tìm và thẩm định thêm một nhà cung cấp nội địa thứ hai.', en: 'Qualifying a second local supplier.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tariffs-and-nearshoring-trends',
      title: { vi: 'Thuế quan & Xu hướng dịch chuyển sản xuất', en: 'Tariffs & Nearshoring Trends' },
      subtitle: { vi: 'tariff, nearshoring, domestic, trade barrier, competitive', en: 'Discuss how trade policies reshape where goods are made' },
      goal: {
        vi: 'Giải thích được tác động của thuế quan nhập khẩu và xu hướng đặt nhà máy gần thị trường tiêu thụ (nearshoring).',
        en: 'Explain how import tariffs work and why companies explore nearshoring.',
      },
      intro: {
        vi: 'Thương mại quốc tế không chỉ do chi phí nhân công quyết định, mà còn chịu ảnh hưởng mạnh từ thuế quan và địa chính trị. Ngày 3 giải thích xu hướng nearshoring.',
        en: 'Global trade is shaped by policy as much as wages. Today you will hear how tariffs push firms toward nearshoring.',
      },
      vocab: [
        { en: 'tariff', ipa: '/ˈter.ɪf/', vi: 'thuế quan (đánh vào hàng nhập khẩu)', example: 'New import tariffs raised the price of foreign steel overnight.', exampleVi: 'Thuế quan nhập khẩu mới đã đẩy giá thép ngoại tăng vọt chỉ sau một đêm.' },
        { en: 'nearshoring', ipa: '/ˈnɪr.ʃɔːr.ɪŋ/', vi: 'dịch chuyển sản xuất về các nước lân cận', example: 'Nearshoring cuts shipping times and simplifies quality inspections.', exampleVi: 'Dịch chuyển sản xuất về gần thị trường giúp rút ngắn thời gian vận chuyển và dễ kiểm tra chất lượng.' },
        { en: 'trade barrier', ipa: '/treɪd ˈber.i.ɚ/', vi: 'rào cản thương mại', example: 'Lowering trade barriers usually expands choices for everyday shoppers.', exampleVi: 'Giảm rào cản thương mại thường mở rộng lựa chọn cho người tiêu dùng.' },
      ],
      patterns: [
        {
          en: 'When [tariffs] rise, companies often explore [nearshoring] to shorten [shipping routes] and avoid [trade barriers].',
          vi: 'Khi [thuế quan] tăng, doanh nghiệp thường cân nhắc [dịch chuyển sản xuất về gần] để rút ngắn [tuyến vận chuyển] và tránh [rào cản thương mại].',
        },
      ],
      pronunciation: [
        {
          sound: 'tariff /ˈter.ɪf/',
          ipa: '/ˈter.ɪf/',
          tip: { vi: 'Nhấn âm đầu TER: TÉ-rìf.', en: 'Stress TER: TER-if.' },
          example: 'tariff · nearshoring · trade barrier',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why are so many manufacturers talking about nearshoring lately?' },
        { speaker: 'B', text: 'Two main reasons: rising import tariffs and the desire for shorter shipping routes.' },
        { speaker: 'A', text: 'Does moving production closer to customers automatically make goods cheaper?' },
        { speaker: 'B', text: 'Not always, since local labor can cost more. Still, faster delivery and fewer trade barriers often balance out the extra wage cost.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu nêu mặt được và mặt tốn kém của xu hướng nearshoring.', en: 'State one benefit and one trade-off of nearshoring in 2 sentences.' },
      ],
      voicePromptEn: 'When tariffs rise, nearshoring shortens shipping routes even if local labor costs slightly more.',
      voicePromptVi: 'Khi thuế quan tăng, dịch chuyển sản xuất về gần giúp rút ngắn tuyến vận chuyển dù chi phí nhân công nội địa có thể cao hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Thương mại công bằng & Tính minh bạch nguồn gốc!', en: 'Day 4: Ethical sourcing & supply chain transparency!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn nghe.', en: 'Choose the correct answer based on the audio.' },
        items: [
          {
            id: 'w231d3-q1',
            question: { vi: 'Hai lý do chính thúc đẩy xu hướng nearshoring là gì?', en: 'What are the two main drivers of nearshoring mentioned?' },
            options: ['Rising tariffs and shorter shipping routes', 'Free land and zero taxes', 'Lower internet speeds'],
            correctIndex: 0,
            explanation: { vi: 'Thuế nhập khẩu tăng và nhu cầu rút ngắn tuyến vận tải.', en: 'Rising import tariffs and shorter shipping routes.' },
          },
          {
            id: 'w231d3-q2',
            question: { vi: 'Chi phí nào có thể bù đắp cho việc nhân công gần thị trường đắt hơn?', en: 'What offsets higher local labor costs?' },
            options: ['Faster delivery and fewer trade barriers', 'Larger packaging', 'Longer store hours'],
            correctIndex: 0,
            explanation: { vi: 'Giao hàng nhanh hơn và ít rào cản thương mại hơn.', en: 'Faster delivery and fewer trade barriers.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'ethical-sourcing-supply-transparency',
      title: { vi: 'Tìm nguồn cung có đạo đức & Minh bạch chuỗi cung ứng', en: 'Ethical Sourcing & Supply Transparency' },
      subtitle: { vi: 'ethical sourcing, trace, fair wage, compliance, accountability', en: 'Discuss how brands verify labor and environmental standards' },
      goal: {
        vi: 'Trình bày được lý do người tiêu dùng và luật pháp đòi hỏi doanh nghiệp truy xuất nguồn gốc minh bạch.',
        en: 'Explain why consumers and regulators demand traceable, ethical supply chains.',
      },
      intro: {
        vi: 'Giá rẻ không còn là tiêu chí duy nhất. Ngày nay các thương hiệu lớn phải chứng minh hàng hóa của mình không đánh đổi bằng lao động bóc lột hay ô nhiễm.',
        en: 'Low cost is no longer the only metric. Brands increasingly face pressure to trace where materials come from and how workers are treated.',
      },
      vocab: [
        { en: 'ethical sourcing', ipa: '/ˈeθ.ɪ.kəl ˈsɔːr.sɪŋ/', vi: 'tìm nguồn cung ứng có đạo đức', example: 'Ethical sourcing ensures workers earn fair wages in safe factories.', exampleVi: 'Tìm nguồn cung có đạo đức đảm bảo người lao động nhận lương công bằng trong nhà máy an toàn.' },
        { en: 'traceable', ipa: '/ˈtreɪ.sə.bəl/', vi: 'có thể truy xuất nguồn gốc', example: 'Shoppers increasingly prefer coffee with traceable farm origins.', exampleVi: 'Người mua ngày càng chuộng cà phê có thể truy xuất nguồn gốc nông trại.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình', example: 'Public supplier lists increase accountability across the industry.', exampleVi: 'Công khai danh sách nhà cung cấp giúp tăng trách nhiệm giải trình trong toàn ngành.' },
      ],
      patterns: [
        {
          en: 'Making [supply chains] [traceable] strengthens [accountability] and reassures customers about [ethical sourcing].',
          vi: 'Việc giúp [chuỗi cung ứng] [truy xuất được nguồn gốc] củng cố [trách nhiệm giải trình] và tạo sự yên tâm về [nguồn cung có đạo đức].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn chính ở BIL: ờ-kaon-tờ-BIL-ờ-đi.', en: 'Main stress on BIL: uh-kown-tuh-BIL-uh-tee.' },
          example: 'accountability · traceable · ethical',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Customers keep asking where our cotton comes from, not just how soft the shirt feels.' },
        { speaker: 'B', text: 'That is why ethical sourcing and traceable supply chains matter so much now.' },
        { speaker: 'A', text: 'Is it hard to verify subcontractors two or three tiers down?' },
        { speaker: 'B', text: 'It takes regular audits and digital tracking, yet that accountability protects our reputation from sudden scandals.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu giải thích lợi ích của việc truy xuất nguồn gốc minh bạch.', en: 'Say 2 sentences on the benefits of traceable supply chains.' },
      ],
      voicePromptEn: 'Making supply chains traceable strengthens accountability and protects a brand’s reputation.',
      voicePromptVi: 'Việc giúp chuỗi cung ứng truy xuất được nguồn gốc củng cố trách nhiệm giải trình và bảo vệ uy tín thương hiệu.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về Chuỗi cung ứng toàn cầu!', en: 'Day 5: 2-minute synthesis talk on Global Supply Chains!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct option.' },
        items: [
          {
            id: 'w231d4-q1',
            question: { vi: 'Khách hàng hiện nay quan tâm thêm điều gì ngoài chất lượng áo?', en: 'What else do customers ask about besides shirt softness?' },
            options: ['Where the cotton comes from', 'How many stores the brand owns', 'Which airline ships the boxes'],
            correctIndex: 0,
            explanation: { vi: 'Họ muốn biết nguồn gốc bông vải đến từ đâu.', en: 'Where the cotton comes from.' },
          },
          {
            id: 'w231d4-q2',
            question: { vi: 'Việc kiểm tra và truy xuất nguồn gốc bảo vệ doanh nghiệp khỏi điều gì?', en: 'What does supply chain accountability protect the brand from?' },
            options: ['Sudden reputational scandals', 'Seasonal weather', 'Higher electricity bills'],
            correctIndex: 0,
            explanation: { vi: 'Bảo vệ uy tín thương hiệu khỏi các bê bối bất ngờ.', en: 'Sudden reputational scandals.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week231-monologue-review',
      title: { vi: 'Tổng hợp Tuần 231: Bài nói 2 phút về Chuỗi cung ứng', en: 'Week 231 Review: 2-Minute Global Trade Talk' },
      subtitle: { vi: 'Kết nối điểm nghẽn, dự phòng, thuế quan và minh bạch', en: 'Connect bottlenecks, buffers, tariffs, and ethical sourcing' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây về sự chuyển dịch từ tối ưu chi phí thuần túy sang chuỗi cung ứng bền vững.',
        en: 'Deliver a cohesive 90–120 second talk on the shift from pure cost-cutting to resilient, ethical supply chains.',
      },
      intro: {
        vi: 'Tổng kết Tuần 231 với góc nhìn chiến lược: làm sao thương mại toàn cầu cân bằng giữa hiệu quả, tốc độ và trách nhiệm.',
        en: 'Wrap up Week 231 by explaining how global trade balances efficiency, resilience, and accountability.',
      },
      vocab: [
        { en: 'ripple effect', ipa: '/ˈrɪp.əl ɪˈfekt/', vi: 'hiệu ứng lan tỏa dây chuyền', example: 'One factory closure created a ripple effect across three continents.', exampleVi: 'Việc đóng cửa một nhà máy đã tạo ra hiệu ứng lan tỏa dây chuyền khắp ba châu lục.' },
      ],
      patterns: [
        {
          en: 'Because disruptions create a [ripple effect], businesses are shifting from [pure just-in-time] toward [resilience and ethical sourcing].',
          vi: 'Vì gián đoạn tạo ra [hiệu ứng dây chuyền], doanh nghiệp đang dịch chuyển từ [vừa kịp lúc thuần túy] sang [sức chống chịu và nguồn cung có đạo đức].',
        },
      ],
      pronunciation: [
        {
          sound: 'logistics · inventory · accountability',
          ipa: '/ləˈdʒɪs.tɪks · ˈɪn.vən.tɔːr.i · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn đúng trọng âm ở từng từ học thuật.', en: 'Hit the primary stress cleanly on each multi-syllable word.' },
          example: 'logistics · inventory · accountability',
        },
      ],
      audioLines: [
        'Global supply chains have made everyday goods more affordable, yet they also link distant economies tightly together.',
        'When raw materials run short or a port bottleneck hits, the ripple effect can disrupt shelves worldwide.',
        'That is why many companies are rethinking pure just-in-time models and holding modest inventory buffers.',
        'At the same time, rising tariffs and trade barriers are nudging firms toward nearshoring and qualifying backup suppliers.',
        'Meanwhile, consumers increasingly expect traceable, ethical sourcing backed by real accountability.',
        'In the years ahead, the strongest supply chains will be built not just for speed, but for resilience.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm các từ nối chuyển ý B2.', en: 'Listen twice to note the B2 transition phrases.' },
        { vi: 'Tự nói 90–120 giây không nhìn chữ về xu hướng chuỗi cung ứng toàn cầu.', en: 'Speak for 90–120 seconds unscripted on global supply chain trends.' },
      ],
      voicePromptEn: 'Because supply disruptions create a global ripple effect, companies are balancing efficiency with buffers, nearshoring, and accountability.',
      voicePromptVi: 'Vì gián đoạn nguồn cung tạo hiệu ứng dây chuyền toàn cầu, doanh nghiệp đang cân bằng hiệu quả với dự trữ đệm, sản xuất gần và trách nhiệm giải trình.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Chuỗi cung ứng & Thương mại!', en: 'Day 6: Speed Drill on Supply Chains & Trade!' },
    },
    {
      dayNumber: 6,
      slug: 'week231-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chuỗi cung ứng & Thương mại', en: 'Speed Drill: Supply Chains & Trade' },
      subtitle: { vi: 'Trả lời gọn gàng trong 4–5 giây', en: 'Respond crisply within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về điểm nghẽn, tồn kho đệm, thuế quan và truy xuất nguồn gốc.',
        en: 'Respond swiftly to prompts on bottlenecks, buffers, tariffs, and traceability.',
      },
      intro: {
        vi: 'Giữ câu trả lời ngắn gọn, có từ khóa kinh tế chính xác.',
        en: 'Keep answers tight and anchored in precise trade vocabulary.',
      },
      vocab: [
        { en: 'freight', ipa: '/freɪt/', vi: 'cước vận tải hàng hóa', example: 'Ocean freight rates doubled during the holiday rush.', exampleVi: 'Giá cước vận tải biển tăng gấp đôi vào mùa cao điểm lễ.' },
      ],
      patterns: [
        {
          en: 'To avoid [a single point of failure], companies [qualify backup suppliers] and [keep a modest buffer].',
          vi: 'Để tránh [rủi ro đứt gãy một đầu mối], công ty [thẩm định nhà cung cấp dự phòng] và [giữ lượng đệm vừa phải].',
        },
      ],
      pronunciation: [
        {
          sound: 'freight /freɪt/ · tariff /ˈter.ɪf/',
          ipa: '/freɪt · ˈter.ɪf/',
          tip: { vi: '"Freight" vần với "great": FRAYT.', en: '"Freight" rhymes with "great": FRAYT.' },
          example: 'freight · tariff · logistics',
        },
      ],
      audioLines: [
        'Why do companies qualify a second supplier? So one disruption never halts production!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Qualifying backup suppliers and keeping a modest buffer protect factories when freight lead times stretch.',
      voicePromptVi: 'Thẩm định nhà cung cấp dự phòng và giữ lượng hàng đệm vừa phải giúp bảo vệ nhà máy khi thời gian vận tải kéo dài.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chuỗi cung ứng xử lý sự cố trễ linh kiện!', en: 'Day 7: Role-play an operations meeting on supplier delays!' },
      speedDrill: [
        {
          id: 'w231-sd1',
          questionEn: 'What happens when a major shipping port hits a bottleneck?',
          questionVi: 'Chuyện gì xảy ra khi một cảng biển lớn gặp điểm nghẽn?',
          responseSeconds: 5,
          modelAnswerEn: 'Lead times stretch, freight costs rise, and factories face component shortages.',
          hintVi: 'Dùng "lead times", "freight" và "shortages".',
        },
        {
          id: 'w231-sd2',
          questionEn: 'What is the main weakness of a pure just-in-time system?',
          questionVi: 'Điểm yếu chính của hệ thống vừa kịp lúc thuần túy là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'It leaves almost no inventory buffer if a supplier is disrupted.',
          hintVi: 'Dùng "inventory buffer" và "disrupted".',
        },
        {
          id: 'w231-sd3',
          questionEn: 'Why are some brands moving production closer via nearshoring?',
          questionVi: 'Vì sao một số thương hiệu đưa sản xuất về gần hơn qua nearshoring?',
          responseSeconds: 5,
          modelAnswerEn: 'To shorten delivery routes, avoid tariffs, and respond faster to customer demand.',
          hintVi: 'Nhắc đến tuyến vận chuyển và thuế quan.',
        },
        {
          id: 'w231-sd4',
          questionEn: 'How do import tariffs affect everyday shoppers?',
          questionVi: 'Thuế quan nhập khẩu ảnh hưởng thế nào đến người mua hàng?',
          responseSeconds: 4,
          modelAnswerEn: 'They raise the cost of imported goods, which often pushes up retail prices.',
          hintVi: 'Nêu tác động lên giá bán lẻ.',
        },
        {
          id: 'w231-sd5',
          questionEn: 'Why does ethical sourcing require traceable supply chains?',
          questionVi: 'Tại sao tìm nguồn cung có đạo đức đòi hỏi chuỗi cung ứng truy xuất được?',
          responseSeconds: 5,
          modelAnswerEn: 'Because brands need real accountability to verify fair wages and safe conditions.',
          hintVi: 'Dùng "accountability" và "fair wages".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week231-roleplay',
      title: { vi: 'Nhập vai: Họp ứng phó sự cố chuỗi cung ứng', en: 'Role-Play: Fixing a Supply Chain Bottleneck' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng giám đốc vận hành Kenji', en: '8-turn operations review with Kenji' },
      goal: {
        vi: 'Đánh giá nguyên nhân trễ hàng, đề xuất nhà cung cấp dự phòng và phương án minh bạch nguồn gốc.',
        en: 'Diagnose a shipping delay and propose backup suppliers, buffers, and transparent sourcing.',
      },
      intro: {
        vi: 'Lô linh kiện chính vừa bị kẹt tại cảng do thời tiết và cước vận tải tăng. Hãy cùng Kenji bàn phương án trước mắt lẫn giải pháp dài hạn.',
        en: 'A key component shipment is stuck at port while freight rates spike. Work with Kenji on immediate fixes and long-term resilience.',
      },
      vocab: [
        { en: 'dual-sourcing', ipa: '/ˈduː.əl ˈsɔːr.sɪŋ/', vi: 'mua hàng từ hai nguồn cung song song', example: 'Dual-sourcing prevents a single factory from halting our launch.', exampleVi: 'Mua từ hai nguồn song song giúp tránh việc một nhà máy làm ngưng trệ ngày ra mắt.' },
      ],
      patterns: [
        {
          en: 'In the short term, we can [tap our buffer]; long term, [dual-sourcing] and [nearshoring] will reduce [bottleneck risks].',
          vi: 'Ngắn hạn ta có thể [dùng lượng đệm]; dài hạn, [đa nguồn cung] và [sản xuất gần] sẽ giảm [rủi ro tắc nghẽn].',
        },
      ],
      pronunciation: [
        {
          sound: 'logistics · dual-sourcing · accountability',
          ipa: '/ləˈdʒɪs.tɪks · ˈduː.əl ˈsɔːr.sɪŋ · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ giọng bình tĩnh, tập trung vào giải pháp vận hành.', en: 'Keep a steady, solution-oriented operations tone.' },
          example: 'logistics · dual-sourcing · accountability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Bad news—our main shipment hit a port bottleneck, and lead times just jumped by three weeks.' },
        { speaker: 'B', text: 'That is why pure just-in-time is risky. Do we have enough inventory buffer to keep assembly running?' },
        { speaker: 'A', text: 'Only for ten days. Plus, new tariffs and freight spikes are squeezing our margins.' },
        { speaker: 'B', text: 'Let us qualify a nearshore backup supplier for dual-sourcing while keeping ethical sourcing standards strict.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Kenji và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Kenji and self-rate.' },
      ],
      voicePromptEn: 'To prevent another bottleneck from halting assembly, let us combine a modest inventory buffer with nearshore dual-sourcing.',
      voicePromptVi: 'Để tránh một điểm nghẽn khác làm dừng dây chuyền, hãy kết hợp lượng tồn kho đệm vừa phải với hai nguồn cung gần thị trường.',
      nextDayTeaser: { vi: 'Tuần 232: Kinh tế tự do & Cuộc sống Freelancer!', en: 'Week 232: Gig Economy & Freelance Life!' },
      rolePlay: {
        scenario: { vi: 'Họp khẩn với giám đốc vận hành Kenji về sự cố trễ linh kiện tại cảng.', en: 'Operations review with Kenji regarding a port bottleneck.' },
        partnerName: 'Kenji',
        learnerRole: 'Trưởng nhóm thu mua & chuỗi cung ứng (Procurement Lead)',
        lines: [
          { speaker: 'partner', en: 'Thanks for jumping on. Our overseas shipment hit a port bottleneck, and lead times just stretched by three weeks.', vi: 'Cảm ơn đã họp gấp. Lô hàng nước ngoài của ta bị kẹt ở cảng, thời gian chờ vừa bị kéo dài thêm ba tuần.' },
          { speaker: 'learner', en: 'That is a tough disruption. How many days of inventory buffer do we have left before assembly stalls?', vi: 'Gián đoạn căng đấy. Ta còn lượng hàng tồn kho đệm đủ dùng bao nhiêu ngày trước khi dây chuyền phải dừng?', hint: { vi: 'Dùng "disruption" và "inventory buffer".', en: 'Use "disruption" and "inventory buffer".' } },
          { speaker: 'partner', en: 'Roughly ten days. Our pure just-in-time setup left almost zero margin for error.', vi: 'Khoảng mười ngày thôi. Mô hình vừa kịp lúc thuần túy khiến ta gần như không có khoảng dự phòng.' },
          { speaker: 'learner', en: 'Understood. On top of freight delays, are rising tariffs also pushing up the cost of raw materials?', vi: 'Rõ rồi. Ngoài việc trễ vận tải, thuế quan tăng có đang đẩy giá nguyên vật liệu lên không?', hint: { vi: 'Nhắc đến "freight", "tariffs" và "raw materials".', en: 'Mention "freight", "tariffs", and "raw materials".' } },
          { speaker: 'partner', en: 'Yes, landed costs are up eight percent. How do we prevent this ripple effect next quarter?', vi: 'Có, chi phí về kho tăng 8%. Làm sao ngăn hiệu ứng dây chuyền này lặp lại vào quý tới?' },
          { speaker: 'learner', en: 'Let us shift to dual-sourcing and explore nearshoring for thirty percent of our volume so we avoid a single point of failure.', vi: 'Hãy chuyển sang đa nguồn cung và cân nhắc sản xuất gần cho 30% sản lượng để tránh rủi ro đứt gãy một đầu mối.', hint: { vi: 'Dùng "dual-sourcing" và "nearshoring".', en: 'Use "dual-sourcing" and "nearshoring".' } },
          { speaker: 'partner', en: 'Makes sense. Should we pick the cheapest local factory right away?', vi: 'Hợp lý đấy. Mình có nên chọn ngay xưởng nội địa rẻ nhất không?' },
          { speaker: 'learner', en: 'Not without proper audits—we still need traceable ethical sourcing and clear accountability so our brand stays protected.', vi: 'Không thể bỏ qua kiểm định—ta vẫn cần nguồn cung có đạo đức, truy xuất được nguồn gốc và trách nhiệm giải trình rõ ràng.', hint: { vi: 'Kết bằng "traceable", "ethical sourcing" và "accountability".', en: 'Close with "traceable", "ethical sourcing", and "accountability".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w231-c1', label: { vi: 'Chẩn đoán đúng điểm nghẽn & tồn kho', en: 'Accurate bottleneck & buffer diagnosis' }, description: { vi: 'Sử dụng chính xác "bottleneck", "lead time", "inventory buffer", "freight".', en: 'Used core logistics and inventory terms accurately.' }, maxPoints: 5 },
        { id: 'w231-c2', label: { vi: 'Đề xuất giải pháp chiến lược bền vững', en: 'Resilient & ethical strategic solutions' }, description: { vi: 'Kết hợp dual-sourcing, nearshoring và ethical sourcing.', en: 'Combined dual-sourcing, nearshoring, and accountability.' }, maxPoints: 5 },
        { id: 'w231-c3', label: { vi: 'Phát âm chuẩn & phong thái điều hành B2', en: 'Clear pronunciation & B2 executive tone' }, description: { vi: 'Phát âm chuẩn "logistics", "tariff", "inventory", "accountability".', en: 'Clear stress and calm operations leadership tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_227_TO_231: LessonDay[] = [
  ...WEEK_227,
  ...WEEK_228,
  ...WEEK_229,
  ...WEEK_230,
  ...WEEK_231,
];
