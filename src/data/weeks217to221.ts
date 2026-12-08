import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_217 = buildWeekLessons({
  weekNumber: 217,
  level: 'Level B1→B2',
  weekTitleVi: 'Tư duy sản phẩm & Nhu cầu người dùng',
  weekTitleEn: 'Product Thinking & User Needs',
  days: [
    {
      dayNumber: 1,
      slug: 'identifying-user-pain-points',
      title: { vi: 'Xác định điểm nghẽn người dùng (Pain Points)', en: 'Identifying User Pain Points' },
      subtitle: { vi: 'pain point, friction, root cause, workaround, validate', en: 'Diagnose real user problems before building' },
      goal: {
        vi: 'Phân biệt được triệu chứng bề mặt và nguyên nhân gốc rễ khi nói về vấn đề của người dùng ở trình độ B2.',
        en: 'Distinguish surface symptoms from root causes when discussing user problems at a B2 level.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 5 (Đổi mới, Dữ liệu & AI)! Tuần 217 mở đầu bằng tư duy sản phẩm: đừng vội xây tính năng khi chưa hiểu rõ người dùng đang vướng ở đâu.',
        en: 'Welcome to Module 5 (Innovation, Data & AI)! Week 217 starts with product thinking: never rush to build features before diagnosing real user friction.',
      },
      vocab: [
        { en: 'pain point', ipa: '/ˈpeɪn pɔɪnt/', vi: 'điểm gây khó chịu / vướng mắc của người dùng', example: 'Long checkout forms are our biggest pain point on mobile.', exampleVi: 'Biểu mẫu thanh toán quá dài là điểm vướng lớn nhất trên di động.' },
        { en: 'friction', ipa: '/ˈfrɪk.ʃən/', vi: 'lực cản, sự bất tiện trong trải nghiệm', example: 'Every extra click adds friction to the onboarding flow.', exampleVi: 'Mỗi cú nhấp chuột thừa đều tạo thêm sự bất tiện cho luồng làm quen.' },
        { en: 'workaround', ipa: '/ˈwɜːr.kə.raʊnd/', vi: 'cách làm tạm / lách luật khi công cụ chưa hỗ trợ', example: 'Users built spreadsheet workarounds because our search filter failed.', exampleVi: 'Người dùng phải tự chế bảng tính tạm vì bộ lọc tìm kiếm của ta bị lỗi.' },
        { en: 'root cause', ipa: '/ˌruːt ˈkɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Instead of patching symptoms, we need to address the root cause.', exampleVi: 'Thay vì vá lỗi bề mặt, chúng ta cần xử lý nguyên nhân gốc rễ.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'kiểm chứng, xác thực giả thuyết', example: 'Let us validate this assumption with ten customer interviews.', exampleVi: 'Hãy kiểm chứng giả thuyết này qua mười buổi phỏng vấn khách hàng.' },
      ],
      patterns: [
        {
          en: 'Rather than jumping straight to a feature, we should validate the root cause of the friction.',
          vi: 'Thay vì nhảy thẳng vào làm tính năng, chúng ta nên kiểm chứng nguyên nhân gốc rễ của sự bất tiện.',
          note: { vi: 'Cấu trúc "Rather than + V-ing" rất tự nhiên khi phản biện khéo ở môi trường sản phẩm.', en: '"Rather than + V-ing" is ideal for diplomatic product pushback.' },
        },
        {
          en: 'The fact that users rely on workarounds signals an unmet need in our workflow.',
          vi: 'Việc người dùng phải dùng cách làm tạm cho thấy một nhu cầu chưa được đáp ứng trong quy trình.',
        },
      ],
      pronunciation: [
        {
          sound: 'friction /ˈfrɪk.ʃən/',
          ipa: '/ˈfrɪk.ʃən/',
          tip: { vi: 'Âm /ʃ/ tròn môi ở âm tiết thứ hai: FRIK-shən.', en: 'Round lips for /ʃ/ in the second syllable: FRIK-shuhn.' },
          example: 'friction · validation · assumption',
        },
        {
          sound: 'workaround /ˈwɜːr.kə.raʊnd/',
          ipa: '/ˈwɜːr.kə.raʊnd/',
          tip: { vi: 'Nhấn âm đầu WORK, giữ rõ nguyên âm đôi /aʊ/ ở cuối.', en: 'Stress WORK, and articulate the final /aʊ/ clearly.' },
          example: 'workaround · root cause',
        },
      ],
      audioLines: [
        'When users abandon a product, they rarely complain; they simply leave or invent a workaround.',
        'Rather than guessing what to build next, strong product teams investigate where friction actually starts.',
        'Once we validate the root cause of a pain point, the right solution becomes much clearer.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và chú ý cách dùng "Rather than + V-ing".', en: 'Listen to the 3 lines, noting "Rather than + V-ing".' },
        { vi: 'Thu âm 1 câu mô tả một điểm nghẽn bạn từng gặp khi dùng app.', en: 'Record 1 sentence describing a real app pain point you experienced.' },
      ],
      voicePromptEn: 'Rather than jumping straight to a new feature, we should validate the root cause of user friction.',
      voicePromptVi: 'Thay vì nhảy thẳng vào làm tính năng mới, chúng ta nên kiểm chứng nguyên nhân gốc rễ của sự bất tiện.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe buổi phỏng vấn người dùng & phân tích nhu cầu ẩn!', en: 'Day 2: Listening to a user interview & uncovering hidden needs!' },
    },
    {
      dayNumber: 2,
      slug: 'user-interview-insights',
      title: { vi: 'Phỏng vấn người dùng & Khai thác insight', en: 'User Interviews & Uncovering Insights' },
      subtitle: { vi: 'leading question, behavior, bottleneck, prioritize', en: 'Listen without biasing the customer' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về kỹ thuật phỏng vấn người dùng và cách tránh câu hỏi dẫn dắt.',
        en: 'Understand best practices for user interviews and avoiding leading questions.',
      },
      intro: {
        vi: 'Hỏi "Bạn có thích tính năng này không?" thường cho kết quả sai lệch. Hôm nay bạn sẽ nghe hai thành viên nhóm sản phẩm bàn cách hỏi để khai thác hành vi thật.',
        en: 'Asking "Do you like this feature?" often misleads teams. Today two product teammates discuss how to uncover real behavior.',
      },
      vocab: [
        { en: 'leading question', ipa: '/ˈliː.dɪŋ ˈkwes.tʃən/', vi: 'câu hỏi dẫn dắt (gợi ý sẵn câu trả lời)', example: 'Avoid leading questions that push users to say yes.', exampleVi: 'Hãy tránh câu hỏi dẫn dắt ép người dùng trả lời có.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'nút thắt cổ chai làm chậm quy trình', example: 'Manual approval turned out to be the main bottleneck.', exampleVi: 'Khâu duyệt thủ công hóa ra lại là nút thắt chính.' },
        { en: 'prioritize', ipa: '/praɪˈɔːr.ə.taɪz/', vi: 'ưu tiên sắp xếp thứ tự quan trọng', example: 'We must prioritize fixes that affect daily active users.', exampleVi: 'Ta phải ưu tiên các bản sửa lỗi ảnh hưởng đến người dùng hằng ngày.' },
      ],
      patterns: [
        {
          en: 'Could you walk me through the last time you tried to [task]?',
          vi: 'Bạn có thể kể lại chi tiết lần gần nhất bạn thử làm [tác vụ] không?',
          note: { vi: 'Câu hỏi mở chuẩn mực để khai thác hành vi quá khứ thay vì ý kiến chung chung.', en: 'Gold-standard open prompt for past behavior rather than hypothetical opinions.' },
        },
      ],
      pronunciation: [
        {
          sound: 'prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn âm hai OR: prai-OR-ə-taiz.', en: 'Stress the second syllable OR: pry-OR-uh-tyze.' },
          example: 'prioritize · bottleneck',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'In yesterday’s interviews, five out of six users said they loved the new dashboard.' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'Careful—did we ask them if they liked it, or did we watch how they actually used it?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Fair point. When I asked them to walk me through their morning report, two got stuck exporting the CSV.' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'That is the real bottleneck. Let us prioritize fixing the export flow before adding more charts.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài kiểm tra 3 câu hỏi.', en: 'Listen to the dialogue and complete the 3-question check.' },
      ],
      voicePromptEn: 'Could you walk me through the last time you tried to export your weekly report?',
      voicePromptVi: 'Bạn có thể kể lại lần gần nhất bạn thử xuất báo cáo tuần không?',
      nextDayTeaser: { vi: 'Ngày 3: Đề xuất giải pháp MVP & Đánh đổi phạm vi!', en: 'Day 3: Scoping an MVP & managing trade-offs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi giữa Linh và Marcus rồi chọn đáp án đúng.', en: 'Listen to Linh and Marcus and choose the best answer.' },
        items: [
          {
            id: 'w217d2-q1',
            question: { vi: 'Marcus lo ngại điều gì về kết quả phỏng vấn ban đầu?', en: 'What does Marcus warn Linh about regarding the initial feedback?' },
            options: ['Too few users were interviewed', 'Saying "I like it" differs from real usage', 'The dashboard has too many colors'],
            correctIndex: 1,
            explanation: { vi: 'Marcus nhắc rằng cần quan sát cách họ dùng thật thay vì chỉ hỏi họ có thích không.', en: 'He distinguishes liking something from actually using it.' },
          },
          {
            id: 'w217d2-q2',
            question: { vi: 'Nút thắt thực sự mà người dùng gặp phải là gì?', en: 'What actual bottleneck did two users hit?' },
            options: ['Logging into their account', 'Exporting the CSV file', 'Reading the font size'],
            correctIndex: 1,
            explanation: { vi: 'Hai người bị kẹt ở bước xuất file CSV.', en: 'Two users got stuck exporting the CSV.' },
          },
          {
            id: 'w217d2-q3',
            question: { vi: 'Nhóm quyết định ưu tiên việc gì trước?', en: 'What will the team prioritize first?' },
            options: ['Adding new charts', 'Fixing the export flow', 'Running another survey'],
            correctIndex: 1,
            explanation: { vi: 'Họ ưu tiên sửa luồng xuất file trước khi thêm biểu đồ.', en: 'Fixing the export flow before adding more charts.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'scoping-mvp-trade-offs',
      title: { vi: 'Định hình MVP & Sự đánh đổi (Trade-offs)', en: 'Scoping an MVP & Trade-Offs' },
      subtitle: { vi: 'MVP, scope creep, trade-off, iterate, feasible', en: 'Deliver core value fast without bloat' },
      goal: {
        vi: 'Trình bày được lý do cắt giảm tính năng phụ để ra mắt phiên bản khả dụng tối thiểu (MVP) đúng hạn.',
        en: 'Justify cutting secondary features to ship a focused Minimum Viable Product on time.',
      },
      intro: {
        vi: 'Làm sản phẩm luôn đòi hỏi sự đánh đổi. Nếu ôm đồm mọi ý tưởng vào phiên bản đầu, dự án sẽ phình to (scope creep) và chậm ra mắt.',
        en: 'Product work is about trade-offs. Cramming every idea into version one causes scope creep and delays real learning.',
      },
      vocab: [
        { en: 'scope creep', ipa: '/ˈskoʊp kriːp/', vi: 'tình trạng phình phạm vi dự án ngoài kế hoạch', example: 'Unchecked requests led to serious scope creep.', exampleVi: 'Những yêu cầu phát sinh không kiểm soát đã khiến phạm vi dự án phình to.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi (được cái này mất cái kia)', example: 'Speed versus customization is a classic product trade-off.', exampleVi: 'Tốc độ hay khả năng tùy biến là một sự đánh đổi kinh điển.' },
        { en: 'iterate', ipa: '/ˈɪt̬.ə.reɪt/', vi: 'cải tiến lặp đi lặp lại qua từng vòng', example: 'We can ship the core flow now and iterate next sprint.', exampleVi: 'Ta có thể ra mắt luồng chính trước rồi cải tiến dần ở sprint sau.' },
        { en: 'feasible', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi về mặt kỹ thuật / nguồn lực', example: 'Building offline sync in two weeks is not feasible.', exampleVi: 'Xây đồng bộ ngoại tuyến trong hai tuần là không khả thi.' },
      ],
      patterns: [
        {
          en: 'To prevent scope creep, we are trading off [nice-to-have] for [core value].',
          vi: 'Để tránh phình phạm vi, ta chấp nhận đánh đổi [tính năng phụ] lấy [giá trị cốt lõi].',
        },
        {
          en: 'Once we ship and gather real usage data, we can iterate rapidly.',
          vi: 'Khi đã ra mắt và thu thập dữ liệu sử dụng thật, ta có thể cải tiến rất nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/',
          ipa: '/ˈfiː.zə.bəl/',
          tip: { vi: 'Âm đầu kéo dài /iː/: FEE-zə-bəl.', en: 'Long /iː/ in the first syllable: FEE-zuh-buhl.' },
          example: 'feasible · iterate · trade-off',
        },
      ],
      audioLines: [
        'Every product roadmap is a series of deliberate trade-offs under tight time and budget limits.',
        'To avoid scope creep, an MVP focuses strictly on what is both valuable to users and technically feasible now.',
        'Shipping early lets us observe real behavior and iterate based on evidence rather than guesswork.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện nói lại lý do chọn MVP gọn nhẹ.', en: 'Listen to the 3 lines and practice explaining why a lean MVP wins.' },
      ],
      voicePromptEn: 'To prevent scope creep, we are trading off custom themes for a faster, more reliable checkout flow.',
      voicePromptVi: 'Để tránh phình phạm vi, ta đánh đổi giao diện tùy biến lấy luồng thanh toán nhanh và ổn định hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Đo lường thành công sản phẩm bằng chỉ số thật!', en: 'Day 4: Measuring product success with meaningful metrics!' },
    },
    {
      dayNumber: 4,
      slug: 'measuring-product-outcomes',
      title: { vi: 'Đo lường kết quả: Retention & Adoption', en: 'Measuring Outcomes: Retention & Adoption' },
      subtitle: { vi: 'adoption, retention, vanity metric, churn', en: 'Tell real traction apart from vanity numbers' },
      goal: {
        vi: 'Phân biệt chỉ số thực chất (retention, adoption) với chỉ số ảo (vanity metrics) trong thảo luận B2.',
        en: 'Contrast meaningful product metrics with vanity metrics in a B2 discussion.',
      },
      intro: {
        vi: 'Lượt tải app tăng vọt nhưng tuần sau không ai quay lại thì chưa phải thành công. Hãy học cách nói về chỉ số giữ chân người dùng (retention) và tỷ lệ rời bỏ (churn).',
        en: 'A spike in downloads means little if nobody returns next week. Learn to discuss retention, adoption, and churn accurately.',
      },
      vocab: [
        { en: 'vanity metric', ipa: '/ˈvæn.ə.t̬i ˈmet.rɪk/', vi: 'chỉ số ảo (trông đẹp nhưng không phản ánh giá trị thật)', example: 'Page views alone can be a misleading vanity metric.', exampleVi: 'Chỉ tính lượt xem trang có thể là một chỉ số ảo gây hiểu nhầm.' },
        { en: 'retention', ipa: '/rɪˈten.ʃən/', vi: 'tỷ lệ giữ chân người dùng quay lại', example: 'Day-30 retention improved after we simplified notifications.', exampleVi: 'Tỷ lệ giữ chân ngày thứ 30 tăng lên sau khi ta tinh giản thông báo.' },
        { en: 'churn', ipa: '/tʃɜːrn/', vi: 'tỷ lệ người dùng hủy / rời bỏ sản phẩm', example: 'High churn among new signups points to an onboarding gap.', exampleVi: 'Tỷ lệ rời bỏ cao ở người mới cho thấy lỗ hổng ở khâu làm quen.' },
      ],
      patterns: [
        {
          en: 'Downloads look encouraging, yet high churn tells us users are not finding lasting value.',
          vi: 'Lượt tải trông khả quan, nhưng tỷ lệ rời bỏ cao cho thấy người dùng chưa thấy giá trị lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'retention /rɪˈten.ʃən/',
          ipa: '/rɪˈten.ʃən/',
          tip: { vi: 'Nhấn âm hai TEN: ri-TEN-shən.', en: 'Stress TEN: ri-TEN-shuhn.' },
          example: 'retention · churn · vanity',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Maya', text: 'Our campaign brought in twelve thousand downloads this month—isn’t that huge?' },
        { speaker: 'B', speakerLabel: 'Devon', text: 'It is great for awareness, though downloads can act as a vanity metric if nobody stays.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'True. What does our week-two retention look like so far?' },
        { speaker: 'B', speakerLabel: 'Devon', text: 'Only eighteen percent came back, so cutting early churn is our top priority now.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi về chỉ số sản phẩm.', en: 'Listen to the dialogue and answer the 3 metric questions.' },
      ],
      voicePromptEn: 'Downloads look encouraging, yet high early churn shows we need to strengthen week-two retention.',
      voicePromptVi: 'Lượt tải trông khả quan, nhưng tỷ lệ rời bỏ sớm cao cho thấy ta cần cải thiện giữ chân tuần hai.',
      nextDayTeaser: { vi: 'Ngày 5: Nói bài 1 phút trình bày đề xuất cải tiến sản phẩm!', en: 'Day 5: 1-minute product improvement pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn nhận định chính xác.', en: 'Listen and choose the accurate statement.' },
        items: [
          {
            id: 'w217d4-q1',
            question: { vi: 'Vì sao Devon coi lượt tải là chỉ số chưa đủ tin cậy?', en: 'Why does Devon caution against relying only on downloads?' },
            options: ['Downloads cost too much', 'They can be a vanity metric if users do not return', 'The app store data is delayed'],
            correctIndex: 1,
            explanation: { vi: 'Lượt tải có thể là chỉ số ảo nếu người dùng không quay lại.', en: 'Downloads can be a vanity metric if nobody stays.' },
          },
          {
            id: 'w217d4-q2',
            question: { vi: 'Tỷ lệ giữ chân ở tuần thứ hai hiện là bao nhiêu?', en: 'What is the current week-two retention rate?' },
            options: ['12%', '18%', '80%'],
            correctIndex: 1,
            explanation: { vi: 'Chỉ có 18% người dùng quay lại ở tuần hai.', en: 'Only eighteen percent came back.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'product-proposal-monologue',
      title: { vi: 'Tổng hợp: Trình bày đề xuất sản phẩm 1 phút', en: 'Synthesis: 1-Minute Product Proposal' },
      subtitle: { vi: 'Nối mạch Pain point → MVP → Metric', en: 'Connect user need, scope, and outcome' },
      goal: {
        vi: 'Trình bày mạch lạc một đề xuất cải tiến sản phẩm dài 1 phút theo khung Problem – Trade-off – Metric.',
        en: 'Deliver a cohesive 1-minute product proposal linking problem, trade-off, and metric.',
      },
      intro: {
        vi: 'Ngày 5 là lúc bạn ghép toàn bộ từ vựng Tuần 217 thành một bài nói ngắn gọn, thuyết phục như một Product Manager thực thụ.',
        en: 'Day 5 brings Week 217 together into a crisp, persuasive 1-minute product proposal.',
      },
      vocab: [
        { en: 'hypothesis', ipa: '/haɪˈpɑː.θə.sɪs/', vi: 'giả thuyết kiểm chứng', example: 'Our hypothesis is that one-click login will reduce drop-off.', exampleVi: 'Giả thuyết của ta là đăng nhập một chạm sẽ giảm tỷ lệ bỏ dở.' },
      ],
      patterns: [
        {
          en: 'Our hypothesis is that by removing [friction], we will improve [metric] without [scope creep].',
          vi: 'Giả thuyết của chúng tôi là khi bỏ [điểm nghẽn], [chỉ số] sẽ cải thiện mà không bị [phình phạm vi].',
        },
      ],
      pronunciation: [
        {
          sound: 'hypothesis /haɪˈpɑː.θə.sɪs/',
          ipa: '/haɪˈpɑː.θə.sɪs/',
          tip: { vi: 'Nhấn âm hai PAH, âm /θ/ đặt lưỡi giữa hai răng: hai-PAH-thə-sis.', en: 'Stress PAH and keep /θ/ crisp: hy-PAH-thuh-sis.' },
          example: 'hypothesis · retention · iterate',
        },
      ],
      audioLines: [
        'Recent user interviews revealed a clear bottleneck: new signups abandon setup at the verification step.',
        'Our hypothesis is that switching to a single magic link will cut onboarding friction in half.',
        'To avoid scope creep, we are holding off on social logins for now and tracking week-two retention.',
        'If retention rises by ten percent, we will know the fix solved the root cause.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài mẫu 4 câu với ngữ điệu dứt khoát.', en: 'Listen and shadow the 4-line proposal with confident pacing.' },
        { vi: 'Tự thu âm bài nói 1 phút dựa trên một sản phẩm bạn quen thuộc.', en: 'Record a 1-minute proposal for a product you know well.' },
      ],
      voicePromptEn: 'Our hypothesis is that simplifying onboarding will reduce early churn and boost week-two retention.',
      voicePromptVi: 'Giả thuyết của ta là đơn giản hóa bước làm quen sẽ giảm tỷ lệ rời bỏ sớm và tăng giữ chân tuần hai.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản biện yêu cầu tính năng trong 5 giây!', en: 'Day 6: Speed Drill pushing back on feature requests!' },
    },
    {
      dayNumber: 6,
      slug: 'product-thinking-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ tư duy sản phẩm', en: 'Speed Drill: Product Thinking Under Pressure' },
      subtitle: { vi: '5 tình huống hỏi xoáy đáp nhanh về nhu cầu & MVP', en: 'Respond to stakeholder pushback in 5–6 seconds' },
      goal: {
        vi: 'Phản hồi nhanh, lịch sự và có lập luận khi sếp hoặc khách hàng yêu cầu thêm tính năng gấp.',
        en: 'Respond swiftly and diplomatically when stakeholders push for extra features.',
      },
      intro: {
        vi: 'Trong họp sản phẩm, câu hỏi luôn đến rất nhanh. Hãy dùng cấu trúc gọn để giữ vững trọng tâm vào nhu cầu người dùng.',
        en: 'Product meetings move fast. Keep your answers anchored on user needs, trade-offs, and evidence.',
      },
      vocab: [
        { en: 'stakeholder', ipa: '/ˈsteɪkˌhoʊl.dər/', vi: 'bên liên quan (sếp, khách hàng, đối tác)', example: 'Every stakeholder wants their favorite feature first.', exampleVi: 'Bên liên quan nào cũng muốn tính năng họ thích được làm trước.' },
      ],
      patterns: [
        {
          en: 'Before committing, let us check whether that solves a validated pain point.',
          vi: 'Trước khi cam kết, hãy kiểm tra xem việc đó có giải quyết điểm nghẽn đã kiểm chứng không.',
        },
      ],
      pronunciation: [
        {
          sound: 'stakeholder /ˈsteɪkˌhoʊl.dər/',
          ipa: '/ˈsteɪkˌhoʊl.dər/',
          tip: { vi: 'Nhấn âm đầu STAKE: STAYK-hohl-dər.', en: 'Stress STAKE: STAYK-hohl-duhr.' },
          example: 'stakeholder · validate · feasible',
        },
      ],
      audioLines: [
        'Before committing to that feature, let us validate whether users actually face that pain point.',
        'We can keep the MVP focused now and iterate if retention data supports it.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Before committing to extra features, let us validate the root cause of user friction first.',
      voicePromptVi: 'Trước khi cam kết thêm tính năng, hãy kiểm chứng nguyên nhân gốc rễ của sự bất tiện trước.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chốt phạm vi MVP cùng Lead Engineer!', en: 'Day 7: Role-play scoping an MVP with a Lead Engineer!' },
      speedDrill: [
        {
          id: 'w217-sd1',
          promptEn: 'A stakeholder asks to add five extra widgets before launch. Push back politely.',
          promptVi: 'Một bên liên quan đòi thêm 5 widget phụ trước ngày ra mắt. Hãy từ chối khéo.',
          sampleAnswerEn: 'To prevent scope creep, let us ship the core flow first and iterate based on user feedback.',
          sampleAnswerVi: 'Dùng "prevent scope creep" và "iterate".',
          targetSeconds: 6,
        },
        {
          id: 'w217-sd2',
          promptEn: 'Someone celebrates 50,000 downloads. Remind the team to check retention.',
          promptVi: 'Mọi người đang ăn mừng 50.000 lượt tải. Nhắc nhóm kiểm tra tỷ lệ giữ chân.',
          sampleAnswerEn: 'Downloads are encouraging, yet we should check week-two retention so we do not rely on a vanity metric.',
          sampleAnswerVi: 'Nhắc "retention" và "vanity metric".',
          targetSeconds: 6,
        },
        {
          id: 'w217-sd3',
          promptEn: 'Ask a user about their past behavior without using a leading question.',
          promptVi: 'Hỏi người dùng về hành vi quá khứ mà không dùng câu hỏi dẫn dắt.',
          sampleAnswerEn: 'Could you walk me through the last time you tried to complete this task?',
          sampleAnswerVi: 'Dùng "Could you walk me through...".',
          targetSeconds: 5,
        },
        {
          id: 'w217-sd4',
          promptEn: 'Explain why users building Excel sheets is a signal for your product.',
          promptVi: 'Giải thích vì sao việc người dùng tự làm file Excel là tín hiệu quan trọng.',
          sampleAnswerEn: 'The fact that users rely on spreadsheet workarounds signals an unmet need in our workflow.',
          sampleAnswerVi: 'Dùng "workarounds" và "unmet need".',
          targetSeconds: 6,
        },
        {
          id: 'w217-sd5',
          promptEn: 'State a clear trade-off between speed and customization.',
          promptVi: 'Nêu rõ sự đánh đổi giữa tốc độ và khả năng tùy biến.',
          sampleAnswerEn: 'We are trading off deep customization for a faster, more feasible launch next week.',
          sampleAnswerVi: 'Dùng "trading off ... for ...".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'mvp-scoping-roleplay',
      title: { vi: 'Nhập vai: Chốt phạm vi MVP với Tech Lead', en: 'Role-Play: Scoping an MVP with Tech Lead' },
      subtitle: { vi: '8 lượt thương lượng ưu tiên & đánh đổi kỹ thuật', en: '8-turn product prioritization dialogue' },
      goal: {
        vi: 'Thương lượng được phạm vi MVP dựa trên nhu cầu người dùng, tính khả thi kỹ thuật và chỉ số đo lường.',
        en: 'Negotiate MVP scope balancing user pain points, technical feasibility, and success metrics.',
      },
      intro: {
        vi: 'Bạn đang họp với Minh (Tech Lead) để chốt phạm vi bản thử nghiệm tuần tới. Hãy lắng nghe giới hạn kỹ thuật và giữ đúng trọng tâm giá trị cho người dùng.',
        en: 'You are meeting Minh (Tech Lead) to finalize next week’s pilot scope. Balance engineering constraints with core user value.',
      },
      vocab: [
        { en: 'align on', ipa: '/əˈlaɪn ɑːn/', vi: 'thống nhất quan điểm về', example: 'Let us align on the top metric before coding starts.', exampleVi: 'Hãy thống nhất về chỉ số chính trước khi bắt đầu lập trình.' },
      ],
      patterns: [
        {
          en: 'If [feature] is not feasible this sprint, what is the leanest way to validate our hypothesis?',
          vi: 'Nếu [tính năng] chưa khả thi trong sprint này, cách gọn nhất để kiểm chứng giả thuyết là gì?',
        },
      ],
      pronunciation: [
        {
          sound: 'align /əˈlaɪn/',
          ipa: '/əˈlaɪn/',
          tip: { vi: 'Chữ "g" câm, nhấn âm hai: ə-LAIN.', en: 'Silent "g", stress second syllable: uh-LYNE.' },
          example: 'align · feasible · iterate',
        },
      ],
      audioLines: [
        'Let us align on the core pain point before locking this sprint’s scope.',
        'If full automation is not feasible yet, a manual workaround lets us validate demand fast.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai thương lượng MVP với Tech Lead Minh.', en: 'Complete the 8-turn MVP negotiation with Tech Lead Minh.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 217.', en: 'Self-assess using the Week 217 rubric.' },
      ],
      voicePromptEn: 'Let us align on our core hypothesis first so we avoid scope creep and measure real retention.',
      voicePromptVi: 'Hãy thống nhất giả thuyết cốt lõi trước để tránh phình phạm vi và đo được giữ chân thật.',
      nextDayTeaser: { vi: 'Tuần 218: Giải thích khái niệm kỹ thuật phức tạp thật dễ hiểu!', en: 'Week 218: Explaining Technical Concepts Simply!' },
      rolePlay: {
        scenario: { vi: 'Họp chốt phạm vi MVP giữa Product Owner và Tech Lead Minh trước ngày ra mắt.', en: 'MVP scoping sync between Product Owner and Tech Lead Minh before launch.' },
        partnerName: 'Minh',
        learnerRole: 'Product Owner',
        lines: [
          { speaker: 'partner', en: 'Hey! Looking at the ticket list, building real-time AI search plus custom dashboards in ten days is not feasible.', vi: 'Chào bạn! Nhìn danh sách việc thì làm tìm kiếm AI thời gian thực cộng thêm bảng tùy biến trong 10 ngày là không khả thi.' },
          { speaker: 'learner', en: 'Thanks for flagging that early. To prevent scope creep, let us align on the single biggest user pain point first.', vi: 'Cảm ơn bạn đã báo sớm. Để tránh phình phạm vi, hãy thống nhất điểm nghẽn lớn nhất của người dùng trước nhé.', hint: { vi: 'Dùng "prevent scope creep" và "align on".', en: 'Mention preventing scope creep and aligning on the core pain point.' } },
          { speaker: 'partner', en: 'Agreed. Based on your interviews, users mostly struggle to export weekly summaries without manual copy-pasting.', vi: 'Đồng ý. Theo phỏng vấn của bạn, người dùng chủ yếu vất vả khi xuất tóm tắt tuần mà không phải copy thủ công.' },
          { speaker: 'learner', en: 'Exactly—that spreadsheet workaround is our root cause of churn. Can we trade off custom dashboards for a one-click export?', vi: 'Chuẩn luôn—cách làm tạm bằng bảng tính đó là nguyên nhân gốc gây rời bỏ. Ta đánh đổi bảng tùy biến lấy nút xuất một chạm được không?', hint: { vi: 'Dùng "workaround", "root cause" và "trade off".', en: 'Connect the workaround to churn and propose the trade-off.' } },
          { speaker: 'partner', en: 'One-click CSV export is totally feasible by Friday, and we can add basic filters later.', vi: 'Xuất CSV một chạm thì hoàn toàn khả thi trước thứ Sáu, còn bộ lọc cơ bản có thể thêm sau.' },
          { speaker: 'learner', en: 'Perfect. Our hypothesis is that cutting export friction will lift week-two retention by at least ten percent.', vi: 'Tuyệt. Giả thuyết của ta là giảm vướng mắc khi xuất file sẽ tăng tỷ lệ giữ chân tuần hai ít nhất 10%.', hint: { vi: 'Nêu giả thuyết ("hypothesis") và chỉ số retention.', en: 'State the hypothesis and retention metric.' } },
          { speaker: 'partner', en: 'Clear target. I will lock the sprint around the export flow so we can ship and iterate next week.', vi: 'Mục tiêu rõ ràng rồi. Mình sẽ chốt sprint quanh luồng xuất file để ra mắt và cải tiến tiếp vào tuần sau.' },
          { speaker: 'learner', en: 'Sounds like a solid plan—let us review the retention numbers together right after launch.', vi: 'Kế hoạch rất ổn—hãy cùng xem lại số liệu giữ chân ngay sau khi ra mắt nhé.', hint: { vi: 'Chốt cuộc họp tự nhiên và nhắc lại bước theo dõi.', en: 'Close positively and mention tracking post-launch.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w217-r1',
          label: { vi: 'Từ vựng tư duy sản phẩm B2', en: 'B2 Product Vocabulary' },
          description: { vi: 'Dùng chính xác pain point, friction, workaround, scope creep, trade-off và retention.', en: 'Accurately uses pain point, friction, workaround, scope creep, trade-off, and retention.' },
          maxPoints: 5,
        },
        {
          id: 'w217-r2',
          label: { vi: 'Lập luận & thương lượng phạm vi', en: 'Scoping & Trade-Off Reasoning' },
          description: { vi: 'Biết kết nối nhu cầu người dùng với tính khả thi kỹ thuật và chỉ số đo lường rõ ràng.', en: 'Links user needs with technical feasibility and measurable outcomes.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_218 = buildWeekLessons({
  weekNumber: 218,
  level: 'Level B1→B2',
  weekTitleVi: 'Giải thích khái niệm kỹ thuật dễ hiểu',
  weekTitleEn: 'Explaining Technical Concepts Simply',
  days: [
    {
      dayNumber: 1,
      slug: 'cutting-through-jargon',
      title: { vi: 'Loại bỏ thuật ngữ khó (Jargon) bằng phép ẩn dụ', en: 'Cutting Through Jargon with Analogies' },
      subtitle: { vi: 'jargon, analogy, in plain English, layperson', en: 'Translate complex systems for non-tech listeners' },
      goal: {
        vi: 'Chuyển hóa khái niệm kỹ thuật khô khan sang ngôn ngữ đời thường bằng phép so sánh dễ hiểu.',
        en: 'Translate dense technical concepts into everyday language using clear analogies.',
      },
      intro: {
        vi: 'Người giỏi kỹ thuật thực sự là người giải thích được cho cả người không chuyên hiểu trong 30 giây. Tuần 218 luyện kỹ năng "nói tiếng người" cho các khái niệm công nghệ.',
        en: 'True technical mastery means explaining complex ideas clearly to non-specialists in 30 seconds. Week 218 sharpens your plain-English translation skills.',
      },
      vocab: [
        { en: 'jargon', ipa: '/ˈdʒɑːr.ɡən/', vi: 'thuật ngữ chuyên ngành khó hiểu với người ngoài', example: 'Too much technical jargon will lose your executive audience.', exampleVi: 'Quá nhiều thuật ngữ chuyên ngành sẽ làm lãnh đạo mất tập trung.' },
        { en: 'analogy', ipa: '/əˈnæl.ə.dʒi/', vi: 'phép so sánh tương đồng / ẩn dụ', example: 'Using a restaurant analogy makes APIs effortless to grasp.', exampleVi: 'Dùng phép so sánh nhà hàng giúp hiểu API cực kỳ nhẹ nhàng.' },
        { en: 'in plain English', ipa: '/ɪn pleɪn ˈɪŋ.ɡlɪʃ/', vi: 'nói một cách dễ hiểu, bình dân', example: 'In plain English, caching saves a copy so pages load faster.', exampleVi: 'Nói dễ hiểu thì bộ nhớ đệm lưu sẵn bản sao để trang tải nhanh hơn.' },
        { en: 'layperson', ipa: '/ˈleɪˌpɜːr.sən/', vi: 'người không chuyên', example: 'Always test your explanation on a layperson before presenting.', exampleVi: 'Luôn thử giải thích cho một người không chuyên nghe trước khi thuyết trình.' },
      ],
      patterns: [
        {
          en: 'Think of [tech concept] like [everyday analogy]: it simply [core function].',
          vi: 'Hãy hình dung [khái niệm] giống như [ví dụ đời thường]: nó đơn giản là [chức năng chính].',
          note: { vi: 'Mẫu câu vàng để mở đầu phần giải thích cho người không chuyên.', en: 'A golden opener for non-technical audiences.' },
        },
      ],
      pronunciation: [
        {
          sound: 'analogy /əˈnæl.ə.dʒi/',
          ipa: '/əˈnæl.ə.dʒi/',
          tip: { vi: 'Nhấn âm hai NAL: ə-NAL-ə-jee.', en: 'Stress NAL: uh-NAL-uh-jee.' },
          example: 'analogy · jargon · layperson',
        },
      ],
      audioLines: [
        'When presenting to clients, technical jargon often creates distance instead of trust.',
        'Think of an API like a waiter in a restaurant: it carries your order to the kitchen and brings back your food.',
        'In plain English, good analogies turn invisible software steps into pictures anyone can see.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo nhịp nhấn ở phép so sánh.', en: 'Listen and shadow the rhythm of the analogy.' },
        { vi: 'Thử giải thích một khái niệm công nghệ bạn biết bằng "Think of ... like ...".', en: 'Explain one tech term you know using "Think of ... like ...".' },
      ],
      voicePromptEn: 'Think of an API like a waiter: it takes your request to the kitchen and brings back the data you need.',
      voicePromptVi: 'Hãy hình dung API giống như người phục vụ: nhận yêu cầu của bạn đưa vào bếp và mang dữ liệu bạn cần ra.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe giải thích Cloud & Latency không dùng từ hàn lâm!', en: 'Day 2: Listening to plain-English explanations of Cloud & Latency!' },
    },
    {
      dayNumber: 2,
      slug: 'explaining-latency-and-bandwidth',
      title: { vi: 'Giải thích Latency, Bandwidth & Bottleneck', en: 'Explaining Latency & Bandwidth Simply' },
      subtitle: { vi: 'latency, bandwidth, bottleneck, server load', en: 'Why apps feel slow in everyday terms' },
      goal: {
        vi: 'Nghe hiểu cách phân biệt độ trễ (latency) và băng thông (bandwidth) thông qua hình ảnh giao thông.',
        en: 'Understand the difference between latency and bandwidth through traffic analogies.',
      },
      intro: {
        vi: 'Khách hàng hay phàn nàn "Mạng chậm quá!", nhưng chậm vì đường hẹp (bandwidth) hay vì đèn đỏ xa (latency)? Hãy nghe cách kỹ sư giải thích cho bộ phận kinh doanh.',
        en: 'Clients often say "the app is slow," but is it narrow lanes (bandwidth) or travel time (latency)? Hear how an engineer explains it.',
      },
      vocab: [
        { en: 'latency', ipa: '/ˈleɪ.tən.si/', vi: 'độ trễ phản hồi', example: 'High latency makes video calls feel awkward and delayed.', exampleVi: 'Độ trễ cao khiến cuộc gọi video bị khựng và gượng gạo.' },
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'băng thông (lượng dữ liệu truyền cùng lúc)', example: 'Streaming 4K video requires plenty of bandwidth.', exampleVi: 'Xem video 4K đòi hỏi băng thông rất lớn.' },
        { en: 'server load', ipa: '/ˈsɜːr.vər loʊd/', vi: 'tải trọng máy chủ', example: 'Flash sales can double our server load within seconds.', exampleVi: 'Đợt giảm giá chớp nhoáng có thể làm tải máy chủ tăng gấp đôi trong vài giây.' },
      ],
      patterns: [
        {
          en: 'Whereas [bandwidth] is how wide the highway is, [latency] is how long a single car takes to arrive.',
          vi: 'Trong khi [băng thông] là độ rộng con đường, thì [độ trễ] là thời gian một chiếc xe đi tới nơi.',
        },
      ],
      pronunciation: [
        {
          sound: 'latency /ˈleɪ.tən.si/',
          ipa: '/ˈleɪ.tən.si/',
          tip: { vi: 'Nhấn âm đầu LAY: LAY-tən-see.', en: 'Stress LAY: LAY-tuhn-see.' },
          example: 'latency · bandwidth',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Our client keeps asking why the dashboard lags even though their office Wi-Fi is super fast.' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'That is a classic mix-up between bandwidth and latency. Bandwidth is like the number of lanes on a highway.' },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'So they have a wide highway, yet each request still takes long?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Exactly—high latency means the round trip to our distant server takes too long, regardless of lane width.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
      ],
      voicePromptEn: 'Whereas bandwidth is how wide the highway is, latency is how long one request takes to arrive.',
      voicePromptVi: 'Trong khi băng thông là độ rộng đường cao tốc, độ trễ là thời gian một yêu cầu đi tới nơi.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm tra mức độ hiểu của người nghe mà không làm họ ngại!', en: 'Day 3: Checking understanding without sounding condescending!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Chloe và Sam rồi chọn đáp án đúng.', en: 'Listen to Chloe and Sam and choose the right answer.' },
        items: [
          {
            id: 'w218d2-q1',
            question: { vi: 'Sam ví băng thông (bandwidth) giống với hình ảnh nào?', en: 'What does Sam compare bandwidth to?' },
            options: ['Speed limit signs', 'The number of highway lanes', 'A toll booth'],
            correctIndex: 1,
            explanation: { vi: 'Băng thông giống số làn đường trên cao tốc.', en: 'Number of lanes on a highway.' },
          },
          {
            id: 'w218d2-q2',
            question: { vi: 'Vì sao dashboard vẫn bị trễ dù Wi-Fi văn phòng rất nhanh?', en: 'Why does the dashboard lag despite fast office Wi-Fi?' },
            options: ['High latency to a distant server', 'Broken office router', 'Too many charts'],
            correctIndex: 0,
            explanation: { vi: 'Do độ trễ cao khi gửi yêu cầu tới máy chủ ở xa.', en: 'Round trip to a distant server takes too long (high latency).' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'structuring-clear-explanations',
      title: { vi: 'Cấu trúc giải thích 3 bước: What – Why – Impact', en: '3-Step Explanation: What – Why – Impact' },
      subtitle: { vi: 'bottom line, architecture, downtime, mitigate', en: 'Keep executives focused on business impact' },
      goal: {
        vi: 'Trình bày vấn đề kỹ thuật theo trình tự Chuyện gì xảy ra – Vì sao – Tác động kinh doanh.',
        en: 'Structure technical updates around What happened, Why, and Business Impact.',
      },
      intro: {
        vi: 'Khi báo cáo sự cố hay đề xuất nâng cấp, người quản lý không cần nghe từng dòng code—họ cần biết "Bottom line" (kết luận cốt lõi) và tác động lên khách hàng.',
        en: 'Managers rarely need line-by-line code details; they need the bottom line and customer impact.',
      },
      vocab: [
        { en: 'bottom line', ipa: '/ˌbɑː.təm ˈlaɪn/', vi: 'điểm mấu chốt / kết luận cuối cùng', example: 'The bottom line is that checkout stayed online all weekend.', exampleVi: 'Điểm mấu chốt là khâu thanh toán vẫn hoạt động suốt cuối tuần.' },
        { en: 'downtime', ipa: '/ˈdaʊn.taɪm/', vi: 'thời gian hệ thống ngừng hoạt động', example: 'This backup server cuts planned downtime to under a minute.', exampleVi: 'Máy chủ dự phòng này giảm thời gian ngưng hệ thống xuống dưới một phút.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu tác động / rủi ro', example: 'Adding rate limits helps mitigate sudden traffic spikes.', exampleVi: 'Thêm giới hạn lưu lượng giúp giảm thiểu rủi ro tăng tải đột ngột.' },
      ],
      patterns: [
        {
          en: 'The bottom line is [impact]; to mitigate this, we are [action].',
          vi: 'Điểm mấu chốt là [tác động]; để giảm thiểu, chúng tôi đang [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu MIT: MIT-ə-geit.', en: 'Stress MIT: MIT-uh-gate.' },
          example: 'mitigate · downtime · bottom line',
        },
      ],
      audioLines: [
        'Let me start with the bottom line: no customer data was lost during this morning’s slowdown.',
        'The issue stemmed from a third-party payment gateway timing out under peak load.',
        'To mitigate future downtime, we have added an automatic fallback route.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập tóm tắt một sự cố theo khung What – Why – Impact.', en: 'Listen and practice summarizing an issue with What – Why – Impact.' },
      ],
      voicePromptEn: 'The bottom line is that no data was lost, and we added a fallback route to mitigate future downtime.',
      voicePromptVi: 'Điểm mấu chốt là không mất dữ liệu nào, và chúng tôi đã thêm tuyến dự phòng để giảm thiểu ngưng trệ sau này.',
      nextDayTeaser: { vi: 'Ngày 4: Cách kiểm tra người nghe có theo kịp không thật tinh tế!', en: 'Day 4: Checking comprehension gracefully!' },
    },
    {
      dayNumber: 4,
      slug: 'checking-understanding-gracefully',
      title: { vi: 'Kiểm tra sự thấu hiểu & Tránh nói trịch thượng', en: 'Checking Understanding Gracefully' },
      subtitle: { vi: 'on the same page, gloss over, clarify, unpack', en: 'Keep non-technical teammates engaged' },
      goal: {
        vi: 'Dùng các cụm từ lịch sự để kiểm tra người nghe có theo kịp hay không mà không gây cảm giác coi thường.',
        en: 'Check if listeners follow technical details politely without sounding patronizing.',
      },
      intro: {
        vi: 'Thay vì hỏi "Bạn có hiểu không?", hãy nói "Mình giải thích đoạn đó có rõ chưa?". Sự thay đổi nhỏ này giúp cuộc họp cởi mở hơn hẳn.',
        en: 'Instead of asking "Do you understand?", ask "Did that explanation make sense?" This small shift keeps meetings collaborative.',
      },
      vocab: [
        { en: 'gloss over', ipa: '/ɡlɑːs ˈoʊ.vər/', vi: 'lướt qua nhanh, bỏ sót chi tiết', example: 'Let me not gloss over how permissions work here.', exampleVi: 'Để tôi không lướt qua nhanh phần cơ chế phân quyền ở đây.' },
        { en: 'unpack', ipa: '/ʌnˈpæk/', vi: 'mổ xẻ, phân tích từng lớp cho rõ', example: 'Let us unpack what "end-to-end encryption" means in practice.', exampleVi: 'Hãy cùng mổ xẻ xem "mã hóa đầu cuối" nghĩa là gì trong thực tế.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng hiểu thống nhất một hướng', example: 'Just to make sure we are on the same page, this change affects mobile only.', exampleVi: 'Để chắc chắn ta cùng hiểu một hướng, thay đổi này chỉ áp dụng trên di động.' },
      ],
      patterns: [
        {
          en: 'Before I move on, did I unpack that clearly, or should I clarify any part?',
          vi: 'Trước khi đi tiếp, mình phân tích đoạn vừa rồi đã rõ chưa hay cần làm rõ thêm phần nào không?',
        },
      ],
      pronunciation: [
        {
          sound: 'gloss over /ɡlɑːs ˈoʊ.vər/',
          ipa: '/ɡlɑːs ˈoʊ.vər/',
          tip: { vi: 'Nối /s/ sang "over": glɑː-SOU-vər.', en: 'Link /s/ into "over": glah-SOH-vuhr.' },
          example: 'gloss over · unpack · clarify',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nadia', text: 'So once the webhook fires, it triggers an asynchronous queue that retries three times.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Hold on—could we unpack that in plain English for the marketing team?' },
        { speaker: 'A', speakerLabel: 'Nadia', text: 'Of course! Think of it like a text message that automatically resends itself if the signal drops.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Oh, that makes total sense. Thanks for not glossing over that!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question check.' },
      ],
      voicePromptEn: 'Before I move on, did I unpack that in plain English, or should I clarify any part?',
      voicePromptVi: 'Trước khi đi tiếp, mình giải thích thế đã dễ hiểu chưa hay cần làm rõ phần nào không?',
      nextDayTeaser: { vi: 'Ngày 5: Luyện nói giải thích một tính năng kỹ thuật trong 1 phút!', en: 'Day 5: 1-minute plain-English tech explanation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w218d4-q1',
            question: { vi: 'Tuấn nhờ Nadia làm gì?', en: 'What does Tuan ask Nadia to do?' },
            options: ['Skip the technical step', 'Unpack the idea in plain English for marketing', 'Write code for the queue'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nhờ giải thích dễ hiểu cho đội marketing.', en: 'Unpack it in plain English for marketing.' },
          },
          {
            id: 'w218d4-q2',
            question: { vi: 'Nadia ví hàng đợi bất đồng bộ (async queue) giống cái gì?', en: 'What analogy does Nadia use?' },
            options: ['A restaurant kitchen', 'A text message that resends if signal drops', 'A wide highway'],
            correctIndex: 1,
            explanation: { vi: 'Giống tin nhắn tự gửi lại nếu mất sóng.', en: 'A text message that automatically resends itself.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'plain-english-tech-brief',
      title: { vi: 'Tổng hợp: Giải thích hệ thống trong 1 phút', en: 'Synthesis: 1-Minute Plain-English Tech Brief' },
      subtitle: { vi: 'Kết hợp Analogy + Bottom line + Check-in', en: 'Combine analogy, impact, and check-in' },
      goal: {
        vi: 'Trình bày trôi chảy trong 1 phút một khái niệm kỹ thuật (Cloud, Cache hoặc Two-Factor Auth) cho người không chuyên.',
        en: 'Deliver a smooth 1-minute plain-English explanation of a tech concept for non-specialists.',
      },
      intro: {
        vi: 'Hôm nay bạn kết hợp cả 3 kỹ năng: mở bằng ẩn dụ, chốt tác động thực tế, và mời người nghe đặt câu hỏi.',
        en: 'Today combines all three moves: open with an analogy, state the practical impact, and invite questions.',
      },
      vocab: [
        { en: 'two-factor authentication', ipa: '/ˌtuː ˈfæk.tər ɔːˌθen.tɪˈkeɪ.ʃən/', vi: 'xác thực hai lớp', example: 'Two-factor authentication blocks almost all stolen-password logins.', exampleVi: 'Xác thực hai lớp chặn hầu hết các vụ đăng nhập bằng mật khẩu bị lộ.' },
      ],
      patterns: [
        {
          en: 'In plain English, [concept] works like [analogy]; the bottom line is [benefit].',
          vi: 'Nói dễ hiểu thì [khái niệm] hoạt động như [ví dụ]; điểm mấu chốt là [lợi ích].',
        },
      ],
      pronunciation: [
        {
          sound: 'authentication /ɔːˌθen.tɪˈkeɪ.ʃən/',
          ipa: '/ɔːˌθen.tɪˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm chính KAY: aw-then-ti-KAY-shən.', en: 'Primary stress on KAY: aw-then-ti-KAY-shuhn.' },
          example: 'authentication · analogy · mitigate',
        },
      ],
      audioLines: [
        'People often hear "cloud backup" and imagine something mysterious, so let me unpack it in plain English.',
        'Think of it like keeping spare house keys at a trusted bank vault rather than under your doormat.',
        'If your laptop breaks, your files stay safe and can be restored on a new device in minutes.',
        'The bottom line is zero downtime for your team—did that analogy make sense?',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi theo đoạn giải thích 4 câu.', en: 'Listen and shadow the 4-line explanation.' },
        { vi: 'Thu âm 1 phút giải thích một khái niệm công nghệ bằng tiếng Anh bình dân.', en: 'Record a 1-minute plain-English explanation of any tech concept.' },
      ],
      voicePromptEn: 'Think of cloud backup like a bank vault for spare keys: if your laptop breaks, your team faces zero downtime.',
      voicePromptVi: 'Hãy hình dung sao lưu đám mây như két ngân hàng giữ chìa khóa dự phòng: máy hỏng thì nhóm vẫn không bị gián đoạn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill dịch thuật ngữ sang tiếng Anh bình dân!', en: 'Day 6: Speed Drill translating jargon on the spot!' },
    },
    {
      dayNumber: 6,
      slug: 'jargon-translation-speed-drill',
      title: { vi: 'Speed Drill: Dịch thuật ngữ sang ngôn ngữ đời thường', en: 'Speed Drill: Jargon to Plain English' },
      subtitle: { vi: '5 tình huống giải thích nhanh cho khách hàng & sếp', en: 'Translate 5 technical ideas in under 6 seconds' },
      goal: {
        vi: 'Phản xạ chuyển đổi thuật ngữ sang ẩn dụ hoặc tác động thực tế chỉ trong 5–6 giây.',
        en: 'Translate jargon into analogies or business impacts within 5–6 seconds.',
      },
      intro: {
        vi: 'Khi khách hàng hỏi đột ngột trong cuộc gọi, bạn không có thời gian soạn slide. Hãy luyện phản xạ giải thích thật gọn!',
        en: 'When a client asks a sudden question on a call, there is no time for slides. Practice crisp instant analogies!',
      },
      vocab: [
        { en: 'in other words', ipa: '/ɪn ˈʌð.ər wɜːrdz/', vi: 'nói cách khác', example: 'In other words, the update happens silently overnight.', exampleVi: 'Nói cách khác, bản cập nhật diễn ra âm thầm qua đêm.' },
      ],
      patterns: [
        {
          en: 'In other words, instead of [tech detail], you get [user benefit].',
          vi: 'Nói cách khác, thay vì [chi tiết kỹ thuật], bạn sẽ nhận được [lợi ích].',
        },
      ],
      pronunciation: [
        {
          sound: 'in other words /ɪn ˈʌð.ər wɜːrdz/',
          ipa: '/ɪn ˈʌð.ər wɜːrdz/',
          tip: { vi: 'Đọc nối mượt in-NUH-dhər wurdz.', en: 'Link smoothly: in-NUH-thuhr wurdz.' },
          example: 'in other words · bottom line',
        },
      ],
      audioLines: [
        'In other words, caching keeps popular pages ready so users do not wait.',
        'The bottom line is faster load times without raising server costs.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian giới hạn.', en: 'Complete all 5 Speed Drill prompts before the timer ends.' },
      ],
      voicePromptEn: 'In other words, caching keeps a ready copy nearby so your customers never stare at a loading spinner.',
      voicePromptVi: 'Nói cách khác, bộ nhớ đệm giữ sẵn một bản sao gần đó để khách hàng không phải nhìn vòng xoay tải trang.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giải thích kiến trúc hệ thống cho khách hàng không chuyên!', en: 'Day 7: Role-play briefing a non-technical client!' },
      speedDrill: [
        {
          id: 'w218-sd1',
          promptEn: 'Explain what an API is using a simple everyday analogy.',
          promptVi: 'Giải thích API là gì bằng một ví dụ đời thường đơn giản.',
          sampleAnswerEn: 'Think of an API like a waiter carrying your order to the kitchen and bringing back your dish.',
          sampleAnswerVi: 'Dùng phép so sánh người phục vụ nhà hàng.',
          targetSeconds: 6,
        },
        {
          id: 'w218-sd2',
          promptEn: 'A manager asks for the bottom line after a brief server slowdown.',
          promptVi: 'Sếp hỏi kết luận cốt lõi sau sự cố máy chủ chậm nhẹ.',
          sampleAnswerEn: 'The bottom line is that no data was lost, and we added a fallback route to mitigate future issues.',
          sampleAnswerVi: 'Dùng "The bottom line is..." và "mitigate".',
          targetSeconds: 6,
        },
        {
          id: 'w218-sd3',
          promptEn: 'Contrast bandwidth and latency in one crisp sentence.',
          promptVi: 'Phân biệt băng thông và độ trễ trong một câu gọn.',
          sampleAnswerEn: 'Whereas bandwidth is how wide the highway is, latency is how long a single car takes to arrive.',
          sampleAnswerVi: 'Dùng phép so sánh làn đường cao tốc.',
          targetSeconds: 6,
        },
        {
          id: 'w218-sd4',
          promptEn: 'Check politely if your non-tech teammate understood your explanation.',
          promptVi: 'Hỏi khéo xem đồng nghiệp không chuyên có theo kịp phần giải thích không.',
          sampleAnswerEn: 'Before I move on, did I unpack that clearly, or should I clarify anything?',
          sampleAnswerVi: 'Dùng "unpack" và "clarify".',
          targetSeconds: 5,
        },
        {
          id: 'w218-sd5',
          promptEn: 'Tell a teammate not to skip over security permissions too quickly.',
          promptVi: 'Nhắc đồng nghiệp đừng lướt qua nhanh phần phân quyền bảo mật.',
          sampleAnswerEn: 'Let us not gloss over permissions—let us unpack how access works in plain English.',
          sampleAnswerVi: 'Dùng "gloss over" và "in plain English".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'client-tech-briefing-roleplay',
      title: { vi: 'Nhập vai: Giải thích giải pháp cho khách hàng', en: 'Role-Play: Briefing a Non-Tech Client' },
      subtitle: { vi: '8 lượt đối thoại chuyển ngữ kỹ thuật sang giá trị kinh doanh', en: '8-turn plain-English client briefing' },
      goal: {
        vi: 'Giải thích rõ ràng cách hệ thống mới giảm độ trễ và bảo vệ dữ liệu cho khách hàng không chuyên.',
        en: 'Explain how a new system reduces latency and protects data for a non-technical client.',
      },
      intro: {
        vi: 'Khách hàng Elena (Giám đốc vận hành) đang lo lắng về tốc độ ứng dụng và an toàn dữ liệu. Hãy giúp chị ấy hiểu rõ mà không dùng thuật ngữ rối rắm.',
        en: 'Client Elena (Operations Director) is worried about app speed and data safety. Reassure her without confusing jargon.',
      },
      vocab: [
        { en: 'reassure', ipa: '/ˌriː.əˈʃʊr/', vi: 'trấn an, tạo sự yên tâm', example: 'Clear examples reassure clients far better than buzzwords.', exampleVi: 'Ví dụ rõ ràng giúp khách hàng yên tâm hơn nhiều so với từ ngữ hoa mỹ.' },
      ],
      patterns: [
        {
          en: 'To reassure your team, here is how that works in plain English.',
          vi: 'Để đội ngũ của chị yên tâm, đây là cách nó hoạt động theo ngôn ngữ dễ hiểu nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'reassure /ˌriː.əˈʃʊr/',
          ipa: '/ˌriː.əˈʃʊr/',
          tip: { vi: 'Nhấn âm ba SHUR: ree-ə-SHUR.', en: 'Stress SHUR: ree-uh-SHUR.' },
          example: 'reassure · latency · bottom line',
        },
      ],
      audioLines: [
        'To reassure your team, no technical background is needed to see the speed gain.',
        'The bottom line is that local caching cuts wait time in half.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai giải thích cho khách hàng Elena.', en: 'Complete the 8-turn client briefing with Elena.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 218.', en: 'Self-assess with the Week 218 rubric.' },
      ],
      voicePromptEn: 'The bottom line is that local servers cut latency in half, so your staff will see pages load almost instantly.',
      voicePromptVi: 'Điểm mấu chốt là máy chủ gần giúp giảm một nửa độ trễ, nên nhân viên của chị sẽ thấy trang tải gần như tức thì.',
      nextDayTeaser: { vi: 'Tuần 219: Đạo đức AI, Thiên kiến & Giới hạn thực tế!', en: 'Week 219: AI Ethics, Bias & Practical Limits!' },
      rolePlay: {
        scenario: { vi: 'Buổi trao đổi với Giám đốc vận hành Elena về bản nâng cấp tốc độ và bảo mật hệ thống.', en: 'Briefing Operations Director Elena on a speed and security upgrade.' },
        partnerName: 'Elena',
        learnerRole: 'Solutions Consultant',
        lines: [
          { speaker: 'partner', en: 'Honestly, your team’s proposal mentions latency, caching, and encryption—I am not technical, so I just want to know if it helps our staff.', vi: 'Thật lòng thì đề xuất của bên bạn nhắc tới độ trễ, bộ nhớ đệm và mã hóa—tôi không rành kỹ thuật nên chỉ muốn biết nó có giúp nhân viên của tôi không.' },
          { speaker: 'learner', en: 'That is completely fair, Elena. Let me skip the jargon and give you the bottom line in plain English.', vi: 'Hoàn toàn hợp lý ạ, chị Elena. Để em bỏ qua thuật ngữ và nói thẳng điểm mấu chốt thật dễ hiểu nhé.', hint: { vi: 'Dùng "jargon", "bottom line" và "in plain English".', en: 'Drop jargon and offer the bottom line in plain English.' } },
          { speaker: 'partner', en: 'Please do! Why does our current portal freeze every Monday morning?', vi: 'Tốt quá! Vì sao cổng hiện tại của bên tôi cứ đơ vào mỗi sáng thứ Hai?' },
          { speaker: 'learner', en: 'Think of our server like a coffee shop with one cashier: Monday mornings create a huge line. Caching adds pre-made coffees right at the counter.', vi: 'Chị hãy hình dung máy chủ như quán cà phê chỉ có một thu ngân: sáng thứ Hai xếp hàng rất dài. Bộ nhớ đệm giống như để sẵn cà phê pha sẵn ngay quầy vậy.', hint: { vi: 'Dùng phép ẩn dụ ("Think of ... like ...") cho caching.', en: 'Use an analogy to explain caching.' } },
          { speaker: 'partner', en: 'Aha, that makes sense! And what about the word "latency" on page three?', vi: 'À, nghe vậy dễ hiểu hẳn! Thế còn từ "latency" ở trang ba thì sao?' },
          { speaker: 'learner', en: 'Latency is simply travel time. By moving data closer to your city, pages respond twice as fast—did I unpack that clearly?', vi: 'Độ trễ đơn giản là thời gian di chuyển. Khi đưa dữ liệu về gần thành phố của chị, trang phản hồi nhanh gấp đôi—em giải thích vậy đã rõ chưa ạ?', hint: { vi: 'Giải thích latency gọn và dùng "did I unpack that clearly?".', en: 'Define latency simply and check understanding.' } },
          { speaker: 'partner', en: 'Very clear! And are our customer files still safe with those local copies?', vi: 'Rất rõ rồi! Thế dữ liệu khách hàng có vẫn an toàn với các bản sao gần đó không?' },
          { speaker: 'learner', en: 'Yes—every file stays locked with end-to-end encryption, so only authorized staff can open it. We are on the same page now, right?', vi: 'Có ạ—mọi tệp đều được khóa bằng mã hóa đầu cuối nên chỉ nhân viên được cấp quyền mới mở được. Vậy là mình đã thống nhất cách hiểu rồi chị nhé?', hint: { vi: 'Trấn an bảo mật và chốt bằng "on the same page".', en: 'Reassure security and confirm you are on the same page.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w218-r1',
          label: { vi: 'Chuyển ngữ kỹ thuật tự nhiên', en: 'Plain-English Translation' },
          description: { vi: 'Dùng được phép ẩn dụ (analogy), bottom line và tránh thuật ngữ gây rối.', en: 'Uses clear analogies, states the bottom line, and avoids heavy jargon.' },
          maxPoints: 5,
        },
        {
          id: 'w218-r2',
          label: { vi: 'Kiểm tra thấu hiểu tinh tế', en: 'Graceful Comprehension Checks' },
          description: { vi: 'Biết hỏi lại lịch sự bằng unpack, clarify hoặc on the same page.', en: 'Checks listener understanding politely with unpack, clarify, or on the same page.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_219 = buildWeekLessons({
  weekNumber: 219,
  level: 'Level B1→B2',
  weekTitleVi: 'Đạo đức AI, Thiên kiến & Giới hạn thực tế',
  weekTitleEn: 'AI Ethics, Bias & Practical Limits',
  days: [
    {
      dayNumber: 1,
      slug: 'ai-bias-and-training-data',
      title: { vi: 'Thiên kiến AI & Dữ liệu huấn luyện', en: 'AI Bias & Training Data' },
      subtitle: { vi: 'algorithmic bias, training data, skewed, accountability', en: 'Why models reflect human blind spots' },
      goal: {
        vi: 'Giải thích được nguyên nhân AI sinh ra thiên kiến từ dữ liệu lịch sử và tầm quan trọng của trách nhiệm giải trình.',
        en: 'Explain how AI inherits bias from historical training data and why accountability matters.',
      },
      intro: {
        vi: 'AI không tự nhiên mà công bằng—nó học từ dữ liệu do con người tạo ra. Tuần 219 giúp bạn thảo luận sâu sắc về mặt trái và giới hạn thực tế của AI ở chuẩn B2.',
        en: 'AI is not automatically objective—it learns from human-generated records. Week 219 equips you to discuss AI ethics and real-world limits at B2.',
      },
      vocab: [
        { en: 'algorithmic bias', ipa: '/ˌæl.ɡəˈrɪð.mɪk ˈbaɪ.əs/', vi: 'thiên kiến thuật toán', example: 'Algorithmic bias can unfairly reject qualified applicants.', exampleVi: 'Thiên kiến thuật toán có thể loại oan những ứng viên đủ năng lực.' },
        { en: 'training data', ipa: '/ˈtreɪ.nɪŋ ˈdeɪ.t̬ə/', vi: 'dữ liệu huấn luyện', example: 'If the training data is incomplete, predictions suffer.', exampleVi: 'Nếu dữ liệu huấn luyện thiếu hụt, dự đoán sẽ kém chính xác.' },
        { en: 'skewed', ipa: '/skjuːd/', vi: 'bị lệch, thiếu cân bằng', example: 'A skewed sample leads to misleading recommendations.', exampleVi: 'Một tập mẫu bị lệch sẽ dẫn tới gợi ý sai lệch.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình', example: 'Companies need clear accountability when automated tools fail.', exampleVi: 'Doanh nghiệp cần trách nhiệm giải trình rõ ràng khi công cụ tự động mắc lỗi.' },
      ],
      patterns: [
        {
          en: 'Because the training data is skewed toward [group], the model ends up reinforcing [bias].',
          vi: 'Vì dữ liệu huấn luyện bị lệch về [nhóm], mô hình vô tình củng cố [thiên kiến].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: ə-kaun-tə-BIL-ə-tee.', en: 'Primary stress on BIL: uh-kown-tuh-BIL-uh-tee.' },
          example: 'accountability · algorithmic bias · skewed',
        },
      ],
      audioLines: [
        'Many people assume software is neutral, yet AI models only reflect the training data they receive.',
        'When historical records are skewed, algorithmic bias quietly repeats past unfairness at scale.',
        'That is why human accountability remains essential whenever automated systems influence real lives.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo trọng âm của "accountability" và "algorithmic".', en: 'Listen and shadow stress in "accountability" and "algorithmic".' },
      ],
      voicePromptEn: 'Because historical training data is often skewed, algorithmic bias can repeat unfair decisions unless humans keep accountability.',
      voicePromptVi: 'Vì dữ liệu huấn luyện lịch sử thường bị lệch, thiên kiến thuật toán có thể lặp lại quyết định thiếu công bằng nếu con người không giữ trách nhiệm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về AI "ảo giác" (hallucinations) trong công việc!', en: 'Day 2: Listening to a debate on AI hallucinations at work!' },
    },
    {
      dayNumber: 2,
      slug: 'ai-hallucinations-and-verification',
      title: { vi: 'Hiện tượng AI "ảo giác" & Kiểm chứng thông tin', en: 'AI Hallucinations & Human Verification' },
      subtitle: { vi: 'hallucinate, fabricate, plausible, human-in-the-loop', en: 'Why confident answers still need fact-checking' },
      goal: {
        vi: 'Nghe hiểu rủi ro khi AI bịa thông tin nghe rất thuyết phục và vai trò của kiểm duyệt con người.',
        en: 'Understand the risk of confident AI fabrications and the need for human-in-the-loop review.',
      },
      intro: {
        vi: 'AI có thể viết rất trôi chảy nhưng lại bịa ra trích dẫn hoặc số liệu không có thật. Hãy nghe hai đồng nghiệp bàn cách kiểm soát rủi ro này.',
        en: 'AI can sound completely confident while inventing fake citations. Hear two colleagues discuss how to guard against hallucinations.',
      },
      vocab: [
        { en: 'hallucinate', ipa: '/həˈluː.sə.neɪt/', vi: 'tạo ra thông tin sai sự thật (ảo giác AI)', example: 'Language models sometimes hallucinate legal cases that never existed.', exampleVi: 'Mô hình ngôn ngữ đôi khi bịa ra các vụ án chưa từng tồn tại.' },
        { en: 'plausible', ipa: '/ˈplɑː.zə.bəl/', vi: 'nghe có vẻ hợp lý, thuyết phục', example: 'The biggest danger is that fabricated facts sound plausible.', exampleVi: 'Mối nguy lớn nhất là thông tin bịa đặt nghe lại rất hợp lý.' },
        { en: 'human-in-the-loop', ipa: '/ˈhjuː.mən ɪn ðə luːp/', vi: 'có con người tham gia kiểm duyệt trong quy trình', example: 'We require a human-in-the-loop before sending AI drafts to clients.', exampleVi: 'Chúng tôi bắt buộc có người kiểm duyệt trước khi gửi bản nháp AI cho khách.' },
      ],
      patterns: [
        {
          en: 'Even though the output sounds plausible, we still need a human-in-the-loop to verify sources.',
          vi: 'Dù kết quả nghe rất hợp lý, ta vẫn cần con người kiểm duyệt để xác minh nguồn.',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɑː.zə.bəl/',
          ipa: '/ˈplɑː.zə.bəl/',
          tip: { vi: 'Nhấn âm đầu PLAW: PLAW-zə-bəl.', en: 'Stress PLAW: PLAW-zuh-buhl.' },
          example: 'plausible · hallucinate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Khang', text: 'Did you see the research summary the AI tool wrote? It reads so smoothly!' },
        { speaker: 'B', speakerLabel: 'Rachel', text: 'It does, yet I checked two of the cited studies and the model hallucinated both of them.' },
        { speaker: 'A', speakerLabel: 'Khang', text: 'Whoa—seriously? They sounded totally plausible to me.' },
        { speaker: 'B', speakerLabel: 'Rachel', text: 'That is why we never publish without a human-in-the-loop verifying every number and link.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 comprehension questions.' },
      ],
      voicePromptEn: 'Even though AI summaries sound plausible, a human-in-the-loop must verify every source.',
      voicePromptVi: 'Dù tóm tắt của AI nghe rất hợp lý, vẫn phải có người kiểm duyệt xác minh từng nguồn.',
      nextDayTeaser: { vi: 'Ngày 3: Quyền riêng tư dữ liệu & Đánh đổi khi dùng AI!', en: 'Day 3: Data privacy & AI consent trade-offs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w219d2-q1',
            question: { vi: 'Rachel phát hiện vấn đề gì trong bản tóm tắt của AI?', en: 'What problem did Rachel find in the AI summary?' },
            options: ['Grammar mistakes', 'Two cited studies were hallucinated', 'It was too short'],
            correctIndex: 1,
            explanation: { vi: 'Hai nghiên cứu được trích dẫn đều do AI bịa ra.', en: 'The model hallucinated both cited studies.' },
          },
          {
            id: 'w219d2-q2',
            question: { vi: 'Quy tắc của nhóm trước khi xuất bản nội dung AI là gì?', en: 'What is the team’s rule before publishing AI-assisted work?' },
            options: ['Run it through two AI tools', 'Require a human-in-the-loop to verify', 'Only use short paragraphs'],
            correctIndex: 1,
            explanation: { vi: 'Bắt buộc có con người kiểm duyệt mọi số liệu và đường dẫn.', en: 'A human-in-the-loop must verify every number and link.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'privacy-consent-and-governance',
      title: { vi: 'Quyền riêng tư, Sự đồng thuận & Quản trị AI', en: 'Data Privacy, Consent & AI Governance' },
      subtitle: { vi: 'consent, anonymize, guardrails, transparency', en: 'Protect user trust while innovating' },
      goal: {
        vi: 'Trình bày được các biện pháp bảo vệ quyền riêng tư (ẩn danh hóa dữ liệu, hàng rào bảo vệ) khi triển khai AI.',
        en: 'Discuss privacy safeguards such as anonymization, consent, and guardrails in AI deployment.',
      },
      intro: {
        vi: 'Đưa dữ liệu nhạy cảm của khách hàng vào công cụ AI công cộng có thể gây rò rỉ nghiêm trọng. Hãy học cách nói về ranh giới an toàn và minh bạch.',
        en: 'Pasting sensitive customer records into public AI tools risks leaks. Learn to discuss consent, anonymization, and guardrails.',
      },
      vocab: [
        { en: 'anonymize', ipa: '/əˈnɑː.nə.maɪz/', vi: 'ẩn danh hóa dữ liệu cá nhân', example: 'We anonymize all customer tickets before running trend analysis.', exampleVi: 'Ta ẩn danh hóa mọi phiếu hỗ trợ trước khi chạy phân tích xu hướng.' },
        { en: 'guardrails', ipa: '/ˈɡɑːrd.reɪlz/', vi: 'hàng rào giới hạn an toàn', example: 'Strict guardrails prevent the chatbot from giving medical advice.', exampleVi: 'Hàng rào an toàn nghiêm ngặt ngăn chatbot đưa ra lời khuyên y tế.' },
        { en: 'transparency', ipa: '/trænsˈper.ən.si/', vi: 'tính minh bạch', example: 'Users deserve transparency about when they are chatting with a bot.', exampleVi: 'Người dùng xứng đáng được biết minh bạch khi họ đang chat với bot.' },
      ],
      patterns: [
        {
          en: 'Without proper guardrails and user consent, convenience comes at the cost of trust.',
          vi: 'Nếu thiếu hàng rào an toàn và sự đồng thuận, sự tiện lợi sẽ phải trả giá bằng niềm tin.',
        },
      ],
      pronunciation: [
        {
          sound: 'anonymize /əˈnɑː.nə.maɪz/',
          ipa: '/əˈnɑː.nə.maɪz/',
          tip: { vi: 'Nhấn âm hai NAH: ə-NAH-nə-maiz.', en: 'Stress NAH: uh-NAH-nuh-myze.' },
          example: 'anonymize · transparency · guardrails',
        },
      ],
      audioLines: [
        'Trust is slow to build and quick to lose when companies ignore data consent.',
        'Before feeding feedback into any model, teams should anonymize personal names and account IDs.',
        'Clear guardrails and transparency let innovation move forward responsibly.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện nói lại nguyên tắc bảo vệ dữ liệu.', en: 'Listen and practice stating the data-protection rule.' },
      ],
      voicePromptEn: 'Before analyzing feedback with AI, we anonymize personal details and set strict guardrails.',
      voicePromptVi: 'Trước khi phân tích phản hồi bằng AI, chúng tôi ẩn danh hóa thông tin cá nhân và đặt hàng rào an toàn nghiêm ngặt.',
      nextDayTeaser: { vi: 'Ngày 4: Tranh luận về giới hạn thực tế của AI trong đời sống!', en: 'Day 4: Debating practical limits of AI in daily decisions!' },
    },
    {
      dayNumber: 4,
      slug: 'practical-limits-of-ai',
      title: { vi: 'Giới hạn thực tế: Khi nào KHÔNG nên dùng AI', en: 'Practical Limits: When Not to Use AI' },
      subtitle: { vi: 'overhype, nuance, empathy, deterministic', en: 'Recognize where human judgment wins' },
      goal: {
        vi: 'Phân tích được các tình huống đòi hỏi sự đồng cảm, sắc thái ngữ cảnh hoặc độ chính xác tuyệt đối mà AI không thay thế được.',
        en: 'Analyze scenarios requiring empathy, nuance, or strict accuracy where AI falls short.',
      },
      intro: {
        vi: 'Không phải bài toán nào cũng cần AI. Đôi khi một quy tắc đơn giản (deterministic rule) hoặc một cuộc gọi chân thành từ con người hiệu quả hơn nhiều.',
        en: 'Not every problem needs AI. Sometimes simple rules or genuine human empathy work far better.',
      },
      vocab: [
        { en: 'overhype', ipa: '/ˌoʊ.vərˈhaɪp/', vi: 'thổi phồng quá mức', example: 'It is easy to overhype what chatbots can handle alone.', exampleVi: 'Rất dễ thổi phồng quá mức những gì chatbot tự xử lý được.' },
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế, chi tiết ẩn', example: 'Sensitive negotiations require cultural nuance.', exampleVi: 'Đàm phán nhạy cảm đòi hỏi sự tinh tế về văn hóa.' },
        { en: 'empathy', ipa: '/ˈem.pə.θi/', vi: 'sự thấu cảm', example: 'An automated apology lacks genuine empathy.', exampleVi: 'Một lời xin lỗi tự động thiếu đi sự thấu cảm chân thành.' },
      ],
      patterns: [
        {
          en: 'While AI excels at [pattern matching], it still struggles with [nuance/empathy].',
          vi: 'Dù AI rất giỏi [nhận diện mẫu], nó vẫn gặp khó với [sắc thái / sự thấu cảm].',
        },
      ],
      pronunciation: [
        {
          sound: 'nuance /ˈnuː.ɑːns/',
          ipa: '/ˈnuː.ɑːns/',
          tip: { vi: 'Đọc 2 âm tiết: NOO-ahns.', en: 'Two syllables: NOO-ahns.' },
          example: 'nuance · empathy · overhype',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'Should we let the AI assistant handle all customer refund complaints automatically?' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'For simple duplicate charges, sure. But angry customers need real empathy and nuance.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Good point—we should not overhype automation where human care matters most.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Right. Let AI draft the ticket summary, and let our team have the actual conversation.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi phân tích.', en: 'Listen and answer the 2 analysis questions.' },
      ],
      voicePromptEn: 'While AI excels at summarizing tickets, upset customers still need human empathy and nuance.',
      voicePromptVi: 'Dù AI giỏi tóm tắt phiếu hỗ trợ, khách hàng đang bức xúc vẫn cần sự thấu cảm và tinh tế của con người.',
      nextDayTeaser: { vi: 'Ngày 5: Nói quan điểm cân bằng 1 phút về đạo đức AI!', en: 'Day 5: 1-minute balanced stance on AI ethics!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w219d4-q1',
            question: { vi: 'Hana đồng ý dùng AI tự động cho trường hợp hoàn tiền nào?', en: 'Which refund case does Hana think AI can handle?' },
            options: ['Angry VIP complaints', 'Simple duplicate charges', 'Legal disputes'],
            correctIndex: 1,
            explanation: { vi: 'Các lỗi trừ tiền trùng lặp đơn giản.', en: 'Simple duplicate charges.' },
          },
          {
            id: 'w219d4-q2',
            question: { vi: 'Vai trò hợp lý nhất của AI trong quy trình này là gì?', en: 'What role does Hana suggest for AI in tough cases?' },
            options: ['Drafting the ticket summary for the human agent', 'Sending automatic apologies', 'Closing tickets immediately'],
            correctIndex: 0,
            explanation: { vi: 'AI tóm tắt phiếu để nhân viên trò chuyện trực tiếp.', en: 'Drafting the ticket summary while humans talk.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'balanced-ai-ethics-stance',
      title: { vi: 'Tổng hợp: Trình bày quan điểm cân bằng về AI', en: 'Synthesis: Balanced Stance on AI Ethics' },
      subtitle: { vi: 'Cân bằng giữa đổi mới và trách nhiệm', en: 'Balance innovation with ethical guardrails' },
      goal: {
        vi: 'Trình bày bài nói 1 phút thể hiện góc nhìn đa chiều: công nhận lợi ích AI nhưng đặt rõ giới hạn về thiên kiến và quyền riêng tư.',
        en: 'Deliver a 1-minute balanced view acknowledging AI benefits while setting ethical boundaries.',
      },
      intro: {
        vi: 'Ở trình độ B2, bạn không chỉ nói "AI tốt" hay "AI xấu", mà biết dùng cấu trúc nhượng bộ ("While...", "Even though...") để lập luận chín chắn.',
        en: 'At B2, avoid black-and-white claims. Use concession structures ("While...", "Even though...") to argue thoughtfully.',
      },
      vocab: [
        { en: 'double-edged sword', ipa: '/ˌdʌb.əl.edʒd ˈsɔːrd/', vi: 'con dao hai lưỡi', example: 'Generative AI is a double-edged sword for content teams.', exampleVi: 'AI tạo sinh là con dao hai lưỡi đối với các nhóm làm nội dung.' },
      ],
      patterns: [
        {
          en: 'AI is a powerful assistant, provided that we maintain transparency, anonymize data, and keep a human-in-the-loop.',
          vi: 'AI là trợ lý đắc lực, miễn là ta giữ minh bạch, ẩn danh dữ liệu và có người kiểm duyệt.',
        },
      ],
      pronunciation: [
        {
          sound: 'double-edged /ˌdʌb.əl.edʒd/',
          ipa: '/ˌdʌb.əl.edʒd/',
          tip: { vi: 'Giữ rõ âm cuối /dʒd/ ở "edged".', en: 'Pronounce the /dʒd/ ending in "edged".' },
          example: 'double-edged sword · accountability',
        },
      ],
      audioLines: [
        'Generative AI speeds up research and drafting, making it an impressive productivity partner.',
        'However, it remains a double-edged sword if teams ignore algorithmic bias or hallucinations.',
        'Provided that we anonymize user data and keep a human-in-the-loop, we gain speed without sacrificing trust.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài nói cân bằng 3 câu.', en: 'Listen and shadow the 3-line balanced stance.' },
        { vi: 'Thu âm 1 phút nêu quan điểm của bạn về việc dùng AI ở nơi làm việc.', en: 'Record 1 minute sharing your stance on workplace AI.' },
      ],
      voicePromptEn: 'AI is a powerful assistant, provided that we anonymize data and keep a human-in-the-loop.',
      voicePromptVi: 'AI là trợ lý mạnh mẽ, miễn là ta ẩn danh dữ liệu và giữ con người trong vòng kiểm duyệt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý tình huống đạo đức AI!', en: 'Day 6: Speed Drill on AI ethics dilemmas!' },
    },
    {
      dayNumber: 6,
      slug: 'ai-ethics-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ tình huống đạo đức AI', en: 'Speed Drill: AI Ethics & Limits' },
      subtitle: { vi: '5 tình huống phản biện nhanh về thiên kiến & rủi ro', en: 'Respond to 5 AI governance dilemmas' },
      goal: {
        vi: 'Phản hồi nhanh và có trách nhiệm trước các đề xuất áp dụng AI thiếu kiểm soát.',
        en: 'Respond decisively to risky AI proposals within 5–6 seconds.',
      },
      intro: {
        vi: 'Nếu đồng nghiệp muốn đưa dữ liệu khách hàng thật lên AI miễn phí hoặc bỏ qua khâu kiểm tra nguồn, bạn sẽ phản ứng thế nào? Luyện ngay!',
        en: 'What if a teammate wants to paste real client data into a free AI tool or skip fact-checking? Practice your response now!',
      },
      vocab: [
        { en: 'blind spot', ipa: '/ˈblaɪnd spɑːt/', vi: 'điểm mù (thiếu sót không nhận ra)', example: 'Every automated filter has blind spots we must audit.', exampleVi: 'Bộ lọc tự động nào cũng có điểm mù cần kiểm tra định kỳ.' },
      ],
      patterns: [
        {
          en: 'Before automating this step, we need guardrails for [risk].',
          vi: 'Trước khi tự động hóa bước này, ta cần hàng rào kiểm soát cho [rủi ro].',
        },
      ],
      pronunciation: [
        {
          sound: 'blind spot /ˈblaɪnd spɑːt/',
          ipa: '/ˈblaɪnd spɑːt/',
          tip: { vi: 'Giữ rõ âm /d/ nhẹ ở "blind" và nhấn "spot".', en: 'Keep /d/ light in "blind" and stress "spot".' },
          example: 'blind spot · guardrails · skewed',
        },
      ],
      audioLines: [
        'We cannot paste unmasked customer records into a public model without consent.',
        'Even if an answer sounds plausible, our policy requires human verification.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng tốc độ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Before automating this decision, we need clear guardrails against skewed training data.',
      voicePromptVi: 'Trước khi tự động hóa quyết định này, ta cần hàng rào rõ ràng chống dữ liệu huấn luyện bị lệch.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp hội đồng đánh giá công cụ AI tuyển dụng!', en: 'Day 7: Role-play reviewing an AI hiring tool!' },
      speedDrill: [
        {
          id: 'w219-sd1',
          promptEn: 'A teammate wants to publish an AI-written report without checking citations.',
          promptVi: 'Đồng nghiệp muốn đăng báo cáo AI viết mà không kiểm tra trích dẫn.',
          sampleAnswerEn: 'Models can hallucinate plausible-sounding sources, so we need a human-in-the-loop to verify them.',
          sampleAnswerVi: 'Nhắc "hallucinate", "plausible", "human-in-the-loop".',
          targetSeconds: 6,
        },
        {
          id: 'w219-sd2',
          promptEn: 'Someone plans to upload raw customer emails to a public chatbot.',
          promptVi: 'Ai đó định tải email gốc của khách hàng lên chatbot công cộng.',
          sampleAnswerEn: 'We must anonymize personal data first and respect user consent before using external tools.',
          sampleAnswerVi: 'Nhắc "anonymize" và "consent".',
          targetSeconds: 6,
        },
        {
          id: 'w219-sd3',
          promptEn: 'Explain why an AI hiring screener might be unfair.',
          promptVi: 'Giải thích vì sao công cụ AI lọc hồ sơ tuyển dụng có thể thiếu công bằng.',
          sampleAnswerEn: 'If historical training data is skewed, algorithmic bias can unfairly reject strong candidates.',
          sampleAnswerVi: 'Dùng "skewed", "training data", "algorithmic bias".',
          targetSeconds: 6,
        },
        {
          id: 'w219-sd4',
          promptEn: 'Argue why angry customer complaints should not be handled solely by bots.',
          promptVi: 'Lập luận vì sao khiếu nại bức xúc không nên giao hoàn toàn cho bot.',
          sampleAnswerEn: 'While bots handle simple questions well, upset customers need genuine empathy and nuance.',
          sampleAnswerVi: 'Dùng "empathy" và "nuance".',
          targetSeconds: 6,
        },
        {
          id: 'w219-sd5',
          promptEn: 'State what users deserve to know when interacting with a support bot.',
          promptVi: 'Nêu điều người dùng xứng đáng được biết khi chat với bot hỗ trợ.',
          sampleAnswerEn: 'Users deserve full transparency that they are speaking with an automated assistant.',
          sampleAnswerVi: 'Dùng "transparency".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'ai-ethics-review-roleplay',
      title: { vi: 'Nhập vai: Đánh giá rủi ro công cụ AI mới', en: 'Role-Play: AI Ethics & Risk Review' },
      subtitle: { vi: '8 lượt phản biện triển khai AI cùng Trưởng phòng Nhân sự', en: '8-turn AI governance review with HR Lead' },
      goal: {
        vi: 'Đặt câu hỏi phản biện sắc bén về thiên kiến, minh bạch và trách nhiệm giải trình trước khi mua công cụ AI.',
        en: 'Ask sharp governance questions about bias, transparency, and accountability before adopting an AI tool.',
      },
      intro: {
        vi: 'Trưởng phòng Nhân sự Claire đang cân nhắc mua phần mềm AI chấm điểm hồ sơ ứng viên. Hãy giúp chị ấy nhận ra các điểm mù và đặt hàng rào an toàn.',
        en: 'HR Lead Claire is considering an AI resume-scoring vendor. Help her spot blind spots and set ethical guardrails.',
      },
      vocab: [
        { en: 'audit', ipa: '/ˈɔː.dɪt/', vi: 'kiểm toán / rà soát độc lập', example: 'We should audit the scoring model every quarter for fairness.', exampleVi: 'Ta nên rà soát mô hình chấm điểm mỗi quý để đảm bảo công bằng.' },
      ],
      patterns: [
        {
          en: 'Have they shared how they audit for algorithmic bias or ensure accountability?',
          vi: 'Họ đã chia sẻ cách rà soát thiên kiến thuật toán hay đảm bảo trách nhiệm giải trình chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'audit /ˈɔː.dɪt/',
          ipa: '/ˈɔː.dɪt/',
          tip: { vi: 'Nhấn âm đầu AW: AW-dit.', en: 'Stress AW: AW-dit.' },
          example: 'audit · bias · transparency',
        },
      ],
      audioLines: [
        'Before adopting an automated screener, we should audit its training data for blind spots.',
        'Transparency and human accountability protect both candidates and the company.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt rà soát rủi ro AI với Claire.', en: 'Complete the 8-turn AI risk review with Claire.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 219.', en: 'Self-assess with the Week 219 rubric.' },
      ],
      voicePromptEn: 'Before signing the contract, we should audit the training data and keep a human-in-the-loop for final decisions.',
      voicePromptVi: 'Trước khi ký hợp đồng, ta nên rà soát dữ liệu huấn luyện và giữ con người duyệt các quyết định cuối cùng.',
      nextDayTeaser: { vi: 'Tuần 220: Quyết định dựa trên dữ liệu vs. Trực giác!', en: 'Week 220: Data-Driven Decisions vs. Intuition!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp rà soát rủi ro đạo đức trước khi áp dụng phần mềm AI chấm điểm hồ sơ ứng viên.', en: 'Pre-adoption ethics review of an AI resume-scoring tool with HR Lead Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Ethics & Operations Advisor',
        lines: [
          { speaker: 'partner', en: 'This AI vendor claims their tool cuts resume screening time by eighty percent. Should we pilot it next month?', vi: 'Nhà cung cấp AI này khẳng định công cụ giúp giảm 80% thời gian lọc hồ sơ. Tháng tới mình thử nghiệm luôn nhé?' },
          { speaker: 'learner', en: 'Speed sounds promising, yet we should check for algorithmic bias before piloting. Do we know what training data they used?', vi: 'Tốc độ nghe rất hứa hẹn, nhưng ta nên kiểm tra thiên kiến thuật toán trước khi thử. Ta có biết họ dùng dữ liệu huấn luyện gì không?', hint: { vi: 'Nêu "algorithmic bias" và hỏi về "training data".', en: 'Raise algorithmic bias and ask about training data.' } },
          { speaker: 'partner', en: 'They trained it on ten years of past hires. Isn’t historical data a reliable benchmark?', vi: 'Họ huấn luyện trên 10 năm dữ liệu nhân sự cũ. Dữ liệu lịch sử chẳng phải thước đo đáng tin sao?' },
          { speaker: 'learner', en: 'Not always—if past hiring was skewed toward one background, the model will quietly repeat that blind spot.', vi: 'Không hẳn—nếu tuyển dụng trước đây bị lệch về một nhóm nền tảng, mô hình sẽ âm thầm lặp lại điểm mù đó.', hint: { vi: 'Dùng "skewed" và "blind spot".', en: 'Explain how skewed history creates blind spots.' } },
          { speaker: 'partner', en: 'Good catch. What guardrails would you require if we still test it on a small batch?', vi: 'Phát hiện hay đấy. Nếu vẫn thử trên nhóm nhỏ, bạn yêu cầu hàng rào an toàn nào?' },
          { speaker: 'learner', en: 'First, anonymize candidate names; second, keep a human-in-the-loop so no one is auto-rejected without review.', vi: 'Thứ nhất, ẩn danh tên ứng viên; thứ hai, giữ con người kiểm duyệt để không ai bị loại tự động.', hint: { vi: 'Đề xuất "anonymize" và "human-in-the-loop".', en: 'Require anonymization and human-in-the-loop.' } },
          { speaker: 'partner', en: 'That makes sense. Should we also tell applicants that software assists our initial review?', vi: 'Hợp lý đấy. Ta có nên báo cho ứng viên biết phần mềm hỗ trợ vòng rà soát đầu không?' },
          { speaker: 'learner', en: 'Definitely—transparency builds trust, and quarterly audits will ensure clear accountability.', vi: 'Chắc chắn rồi—sự minh bạch xây dựng niềm tin, và kiểm tra hàng quý sẽ đảm bảo trách nhiệm giải trình rõ ràng.', hint: { vi: 'Chốt bằng "transparency", "audit", "accountability".', en: 'End with transparency, audits, and accountability.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w219-r1',
          label: { vi: 'Nhận diện rủi ro & Thiên kiến AI', en: 'AI Risk & Bias Awareness' },
          description: { vi: 'Giải thích rõ mối liên hệ giữa skewed training data, algorithmic bias và blind spots.', en: 'Clearly links skewed training data, algorithmic bias, and blind spots.' },
          maxPoints: 5,
        },
        {
          id: 'w219-r2',
          label: { vi: 'Đề xuất hàng rào bảo vệ thực tế', en: 'Practical Governance Safeguards' },
          description: { vi: 'Đề xuất được anonymize, human-in-the-loop, transparency và audit.', en: 'Proposes anonymization, human-in-the-loop, transparency, and audits.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_220 = buildWeekLessons({
  weekNumber: 220,
  level: 'Level B1→B2',
  weekTitleVi: 'Quyết định dựa trên dữ liệu vs. Trực giác',
  weekTitleEn: 'Data-Driven Decisions vs. Intuition',
  days: [
    {
      dayNumber: 1,
      slug: 'correlation-vs-causation',
      title: { vi: 'Tương quan (Correlation) vs. Nhân quả (Causation)', en: 'Correlation vs. Causation' },
      subtitle: { vi: 'correlation, causation, gut feeling, outlier', en: 'Avoid jumping to false conclusions from charts' },
      goal: {
        vi: 'Phân biệt chính xác hai sự việc đi cùng nhau (correlation) với việc cái này gây ra cái kia (causation).',
        en: 'Distinguish correlation from causation when interpreting business trends.',
      },
      intro: {
        vi: 'Thấy hai đường biểu đồ cùng tăng không có nghĩa là cái này gây ra cái kia. Tuần 220 giúp bạn kết hợp tư duy dữ liệu sắc bén với trực giác kinh nghiệm.',
        en: 'Two rising lines on a chart do not prove one caused the other. Week 220 teaches you to blend sharp data literacy with seasoned intuition.',
      },
      vocab: [
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'sự tương quan (xu hướng đi cùng nhau)', example: 'There is a correlation between summer heat and ice cream sales.', exampleVi: 'Có sự tương quan giữa nắng nóng mùa hè và doanh số kem.' },
        { en: 'causation', ipa: '/kɑːˈzeɪ.ʃən/', vi: 'quan hệ nhân quả', example: 'Correlation alone never proves causation.', exampleVi: 'Chỉ riêng sự tương quan không bao giờ chứng minh được quan hệ nhân quả.' },
        { en: 'gut feeling', ipa: '/ˈɡʌt ˌfiː.lɪŋ/', vi: 'trực giác, linh cảm nghề nghiệp', example: 'My gut feeling told me the survey missed rural buyers.', exampleVi: 'Trực giác mách bảo tôi khảo sát này bỏ sót người mua ở nông thôn.' },
        { en: 'outlier', ipa: '/ˈaʊtˌlaɪ.ər/', vi: 'giá trị ngoại lai (khác biệt hẳn số đông)', example: 'One enterprise deal acted as an outlier and inflated the average.', exampleVi: 'Một hợp đồng lớn đóng vai trò giá trị ngoại lai làm vọt mức trung bình.' },
      ],
      patterns: [
        {
          en: 'While the numbers show a strong correlation, we cannot assume causation without controlled testing.',
          vi: 'Dù số liệu cho thấy tương quan mạnh, ta chưa thể kết luận nhân quả nếu thiếu thử nghiệm đối chứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'outlier /ˈaʊtˌlaɪ.ər/',
          ipa: '/ˈaʊtˌlaɪ.ər/',
          tip: { vi: 'Nhấn âm đầu OUT: OUT-lai-ər.', en: 'Stress OUT: OUT-ly-uhr.' },
          example: 'outlier · correlation · causation',
        },
      ],
      audioLines: [
        'Good decision-makers respect numbers, yet they also question what those numbers leave out.',
        'One huge outlier can distort an average, and correlation does not automatically mean causation.',
        'The smartest approach pairs clean evidence with a seasoned gut feeling.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo nhịp nhấn giữa "correlation" và "causation".', en: 'Listen and shadow the contrast between correlation and causation.' },
      ],
      voicePromptEn: 'While the numbers show a strong correlation, we cannot assume causation without a proper test.',
      voicePromptVi: 'Dù số liệu cho thấy tương quan mạnh, ta không thể suy ra nhân quả nếu thiếu kiểm thử đúng chuẩn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe họp phân tích thử nghiệm A/B testing!', en: 'Day 2: Listening to an A/B test review!' },
    },
    {
      dayNumber: 2,
      slug: 'ab-testing-and-sample-size',
      title: { vi: 'Thử nghiệm A/B & Độ tin cậy của cỡ mẫu', en: 'A/B Testing & Sample Size' },
      subtitle: { vi: 'sample size, statistically significant, control group', en: 'Know when test results are trustworthy' },
      goal: {
        vi: 'Nghe hiểu cuộc họp đánh giá kết quả A/B test và nhận ra khi nào cỡ mẫu còn quá nhỏ.',
        en: 'Follow an A/B test review and spot when a sample size is too small to trust.',
      },
      intro: {
        vi: 'Thấy bản B thắng bản A sau 2 ngày với 40 lượt bấm chưa chắc đã đáng tin. Hãy nghe cách hai nhà phân tích đọc kết quả thử nghiệm.',
        en: 'Variant B beating Variant A after 40 clicks proves very little. Listen to two analysts review an A/B test.',
      },
      vocab: [
        { en: 'sample size', ipa: '/ˈsæm.pəl saɪz/', vi: 'cỡ mẫu khảo sát / thử nghiệm', example: 'Our sample size is still too small for a final call.', exampleVi: 'Cỡ mẫu của ta vẫn quá nhỏ để ra quyết định cuối.' },
        { en: 'control group', ipa: '/kənˈtroʊl ɡruːp/', vi: 'nhóm đối chứng (giữ nguyên không đổi)', example: 'The control group saw the original pricing page.', exampleVi: 'Nhóm đối chứng vẫn xem trang bảng giá cũ.' },
        { en: 'conclusive', ipa: '/kənˈkluː.sɪv/', vi: 'mang tính kết luận chắc chắn', example: 'Give the test another week so the results are conclusive.', exampleVi: 'Hãy cho thử nghiệm thêm một tuần để kết quả đủ chắc chắn.' },
      ],
      patterns: [
        {
          en: 'The early lift looks promising, yet the sample size is not large enough to be conclusive.',
          vi: 'Mức tăng ban đầu khá hứa hẹn, nhưng cỡ mẫu chưa đủ lớn để kết luận chắc chắn.',
        },
      ],
      pronunciation: [
        {
          sound: 'conclusive /kənˈkluː.sɪv/',
          ipa: '/kənˈkluː.sɪv/',
          tip: { vi: 'Nhấn âm hai KLOO: kən-KLOO-siv.', en: 'Stress KLOO: kuhn-KLOO-siv.' },
          example: 'conclusive · control group · sample size',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Leo', text: 'Version B of the signup button is up twelve percent since Monday—should we roll it out?' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Hold on—how many visitors have been in the control group and the test group so far?' },
        { speaker: 'A', speakerLabel: 'Leo', text: 'About one hundred twenty each.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'That sample size is still too small to be conclusive. Let us run it through Sunday before deciding.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'The early lift looks promising, yet our sample size is still too small to be conclusive.',
      voicePromptVi: 'Mức tăng ban đầu khá hứa hẹn, nhưng cỡ mẫu vẫn còn quá nhỏ để kết luận chắc chắn.',
      nextDayTeaser: { vi: 'Ngày 3: Khi trực giác và dữ liệu mâu thuẫn nhau!', en: 'Day 3: When intuition and data disagree!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi giữa Leo và Sara rồi chọn đáp án đúng.', en: 'Listen to Leo and Sara and choose the right answer.' },
        items: [
          {
            id: 'w220d2-q1',
            question: { vi: 'Vì sao Sara khuyên chưa nên triển khai ngay bản B?', en: 'Why does Sara advise waiting before rolling out Version B?' },
            options: ['Version B performed worse', 'The sample size is too small to be conclusive', 'The button color is broken'],
            correctIndex: 1,
            explanation: { vi: 'Cỡ mẫu khoảng 120 người mỗi nhóm còn quá nhỏ để kết luận.', en: '120 visitors per group is too small to be conclusive.' },
          },
          {
            id: 'w220d2-q2',
            question: { vi: 'Họ thống nhất chạy thử nghiệm tới khi nào?', en: 'Until when will they keep the test running?' },
            options: ['Until Friday morning', 'Through Sunday', 'For two more months'],
            correctIndex: 1,
            explanation: { vi: 'Họ chạy tiếp hết Chủ Nhật rồi mới quyết định.', en: 'Through Sunday before deciding.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'intuition-meets-evidence',
      title: { vi: 'Khi Trực giác & Dữ liệu bổ trợ cho nhau', en: 'Where Intuition & Evidence Meet' },
      subtitle: { vi: 'data-informed, blind faith, qualitative, context', en: 'Use data as a compass, not a blindfold' },
      goal: {
        vi: 'Phân biệt tư duy "data-driven" cứng nhắc với "data-informed" linh hoạt có bối cảnh.',
        en: 'Contrast rigid data-driven thinking with context-aware, data-informed judgment.',
      },
      intro: {
        vi: 'Dữ liệu cho bạn biết CÁI GÌ đang xảy ra, còn trực giác và phỏng vấn định tính giúp bạn hiểu TẠI SAO. Kết hợp cả hai mới là đỉnh cao.',
        en: 'Data tells you WHAT is happening; qualitative context and intuition help explain WHY. The best leaders combine both.',
      },
      vocab: [
        { en: 'data-informed', ipa: '/ˈdeɪ.t̬ə ɪnˈfɔːrmd/', vi: 'ra quyết định có tham khảo dữ liệu (kết hợp bối cảnh)', example: 'We aim to be data-informed rather than blindly chasing charts.', exampleVi: 'Chúng tôi hướng tới ra quyết định có tham khảo dữ liệu chứ không chạy theo biểu đồ mù quáng.' },
        { en: 'qualitative', ipa: '/ˈkwɑː.lə.teɪ.t̬ɪv/', vi: 'định tính (cảm nhận, lý do sâu xa)', example: 'Qualitative interviews explained why users ignored the discount.', exampleVi: 'Phỏng vấn định tính đã giải thích vì sao người dùng bỏ qua mã giảm giá.' },
        { en: 'context', ipa: '/ˈkɑːn.tekst/', vi: 'bối cảnh thực tế', example: 'Numbers without context can lead teams in the wrong direction.', exampleVi: 'Số liệu thiếu bối cảnh có thể dẫn cả nhóm đi sai hướng.' },
      ],
      patterns: [
        {
          en: 'Quantitative data tells us what happened, whereas qualitative context explains why.',
          vi: 'Dữ liệu định lượng cho biết chuyện gì đã xảy ra, còn bối cảnh định tính giải thích vì sao.',
        },
      ],
      pronunciation: [
        {
          sound: 'qualitative /ˈkwɑː.lə.teɪ.t̬ɪv/',
          ipa: '/ˈkwɑː.lə.teɪ.t̬ɪv/',
          tip: { vi: 'Nhấn âm đầu KWAH: KWAH-lə-tei-tiv.', en: 'Stress KWAH: KWAH-luh-tay-tiv.' },
          example: 'qualitative · quantitative · context',
        },
      ],
      audioLines: [
        'Being data-informed does not mean turning off human judgment.',
        'Quantitative dashboards show where traffic drops, whereas qualitative feedback reveals the emotional reason behind it.',
        'When intuition spots a new trend early, small experiments can test it safely.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện nói câu đối sánh "Quantitative ... whereas qualitative ...".', en: 'Listen and practice the "Quantitative ... whereas qualitative ..." contrast.' },
      ],
      voicePromptEn: 'Quantitative data shows where users drop off, whereas qualitative context explains why.',
      voicePromptVi: 'Dữ liệu định lượng cho thấy người dùng rời bỏ ở đâu, còn bối cảnh định tính giải thích vì sao.',
      nextDayTeaser: { vi: 'Ngày 4: Tránh thiên kiến xác nhận (Confirmation Bias) khi đọc số!', en: 'Day 4: Avoiding confirmation bias when reading metrics!' },
    },
    {
      dayNumber: 4,
      slug: 'avoiding-confirmation-bias',
      title: { vi: 'Tránh Thiên kiến Xác nhận (Confirmation Bias)', en: 'Avoiding Confirmation Bias' },
      subtitle: { vi: 'confirmation bias, cherry-pick, objective, counterargument', en: 'Stop only looking for numbers that agree with you' },
      goal: {
        vi: 'Nhận diện và phản biện thói quen chọn lọc số liệu có lợi (cherry-picking) trong cuộc họp.',
        en: 'Spot and challenge cherry-picking and confirmation bias in decision meetings.',
      },
      intro: {
        vi: 'Con người rất dễ chỉ nhặt những con số ủng hộ ý kiến sẵn có của mình. Hôm nay bạn nghe cách hai đồng nghiệp giữ góc nhìn khách quan.',
        en: 'It is tempting to highlight only the metrics that support our favorite idea. Hear two colleagues keep their review objective.',
      },
      vocab: [
        { en: 'confirmation bias', ipa: '/ˌkɑːn.fərˈmeɪ.ʃən ˈbaɪ.əs/', vi: 'thiên kiến xác nhận (chỉ tin điều hợp ý mình)', example: 'Confirmation bias makes us ignore warning signs in the data.', exampleVi: 'Thiên kiến xác nhận khiến ta phớt lờ các dấu hiệu cảnh báo trong số liệu.' },
        { en: 'cherry-pick', ipa: '/ˈtʃer.i.pɪk/', vi: 'chọn lọc khôn lỏi (chỉ lấy phần có lợi)', example: 'Do not cherry-pick one good week while ignoring the quarterly trend.', exampleVi: 'Đừng chỉ nhặt một tuần đẹp mà bỏ qua xu hướng cả quý.' },
        { en: 'objective', ipa: '/əbˈdʒek.tɪv/', vi: 'khách quan, không thiên vị', example: 'Writing success criteria beforehand keeps us objective.', exampleVi: 'Viết tiêu chí thành công từ trước giúp ta giữ được sự khách quan.' },
      ],
      patterns: [
        {
          en: 'To stay objective and avoid cherry-picking, let us look at the full quarterly trend.',
          vi: 'Để giữ khách quan và tránh chọn lọc phiến diện, hãy nhìn toàn bộ xu hướng cả quý.',
        },
      ],
      pronunciation: [
        {
          sound: 'objective /əbˈdʒek.tɪv/',
          ipa: '/əbˈdʒek.tɪv/',
          tip: { vi: 'Nhấn âm hai JEK: əb-JEK-tiv.', en: 'Stress JEK: uhb-JEK-tiv.' },
          example: 'objective · cherry-pick · confirmation bias',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nick', text: 'Look at Tuesday’s spike—our new ad campaign clearly doubled sales!' },
        { speaker: 'B', speakerLabel: 'Thao', text: 'Careful—let us not cherry-pick Tuesday. Overall weekly revenue is still flat.' },
        { speaker: 'A', speakerLabel: 'Nick', text: 'Ah, you caught my confirmation bias. I wanted that ad to work so badly.' },
        { speaker: 'B', speakerLabel: 'Thao', text: 'Happens to all of us. Let us stay objective and check why Tuesday spiked—maybe it was payday!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question check.' },
      ],
      voicePromptEn: 'To avoid confirmation bias, let us look at the full monthly trend instead of cherry-picking one good day.',
      voicePromptVi: 'Để tránh thiên kiến xác nhận, hãy xem xu hướng cả tháng thay vì chỉ nhặt một ngày đẹp.',
      nextDayTeaser: { vi: 'Ngày 5: Nói bài 1 phút bảo vệ quyết định kết hợp dữ liệu & trực giác!', en: 'Day 5: 1-minute talk defending a data-informed decision!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w220d4-q1',
            question: { vi: 'Thảo chỉ ra Nick đang mắc lỗi gì khi nhìn biểu đồ?', en: 'What mistake does Thao point out in Nick’s reading?' },
            options: ['Using outdated currency', 'Cherry-picking a single day while weekly revenue is flat', 'Forgetting to run ads'],
            correctIndex: 1,
            explanation: { vi: 'Nick chỉ nhìn cú tăng ngày thứ Ba trong khi doanh thu cả tuần đi ngang.', en: 'Cherry-picking Tuesday when weekly revenue is flat.' },
          },
          {
            id: 'w220d4-q2',
            question: { vi: 'Thảo gợi ý lý do khác nào có thể khiến thứ Ba tăng đột biến?', en: 'What alternative explanation does Thao suggest for Tuesday’s spike?' },
            options: ['Payday', 'A website bug', 'A holiday'],
            correctIndex: 0,
            explanation: { vi: 'Có thể trùng ngày trả lương (payday).', en: 'Maybe it was payday.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'data-informed-decision-talk',
      title: { vi: 'Tổng hợp: Bảo vệ quyết định Data-Informed 1 phút', en: 'Synthesis: 1-Minute Data-Informed Case' },
      subtitle: { vi: 'Kết hợp số liệu + bối cảnh + kiểm chứng', en: 'Unite evidence, context, and next steps' },
      goal: {
        vi: 'Trình bày mạch lạc một quyết định kinh doanh kết hợp giữa dữ liệu định lượng, bối cảnh định tính và thử nghiệm kiểm chứng.',
        en: 'Present a cohesive business decision combining quantitative data, qualitative context, and controlled testing.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện nói một đoạn 1 phút chuẩn phong cách quản lý hiện đại: tôn trọng số liệu nhưng không mù quáng.',
        en: 'Today you deliver a 1-minute modern leadership case: evidence-backed without ignoring human context.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn để so sánh', example: 'Last quarter’s conversion rate serves as our benchmark.', exampleVi: 'Tỷ lệ chuyển đổi quý trước là mốc chuẩn để chúng ta so sánh.' },
      ],
      patterns: [
        {
          en: 'Rather than relying on gut feeling alone—or cherry-picking one metric—we tested [idea] against our benchmark.',
          vi: 'Thay vì chỉ dựa vào trực giác—hay chọn lọc một chỉ số—ta đã kiểm chứng [ý tưởng] so với mốc chuẩn.',
        },
      ],
      pronunciation: [
        {
          sound: 'benchmark /ˈbentʃ.mɑːrk/',
          ipa: '/ˈbentʃ.mɑːrk/',
          tip: { vi: 'Nhấn âm đầu BENCH, đọc rõ âm /tʃ/: BENCH-mark.', en: 'Stress BENCH with clear /tʃ/: BENCH-mark.' },
          example: 'benchmark · conclusive · objective',
        },
      ],
      audioLines: [
        'Last month, our gut feeling suggested extending customer support hours into the evening.',
        'Instead of guessing, we checked ticket timestamps and found a clear correlation with late-afternoon orders.',
        'To stay objective and avoid confirmation bias, we ran a two-week pilot with a control group.',
        'Now we have conclusive evidence to expand evening shifts where demand is real.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài mẫu 4 câu.', en: 'Listen and shadow the 4-line model.' },
        { vi: 'Thu âm 1 phút kể một quyết định dựa trên dữ liệu bạn từng thấy hoặc muốn làm.', en: 'Record a 1-minute data-informed decision case.' },
      ],
      voicePromptEn: 'Rather than relying on gut feeling alone, we tested the idea against a control group for conclusive evidence.',
      voicePromptVi: 'Thay vì chỉ dựa vào trực giác, chúng tôi thử nghiệm ý tưởng với nhóm đối chứng để có bằng chứng chắc chắn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản biện số liệu gây hiểu nhầm!', en: 'Day 6: Speed Drill challenging misleading numbers!' },
    },
    {
      dayNumber: 6,
      slug: 'data-literacy-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ đọc vị số liệu', en: 'Speed Drill: Spotting Data Traps' },
      subtitle: { vi: '5 tình huống bắt lỗi suy diễn số liệu trong 5–6 giây', en: 'Challenge 5 common data fallacies fast' },
      goal: {
        vi: 'Phản xạ chỉ ra lỗi tương quan–nhân quả, cỡ mẫu nhỏ, giá trị ngoại lai và thiên kiến xác nhận.',
        en: 'Call out correlation traps, small samples, outliers, and cherry-picking in 5–6 seconds.',
      },
      intro: {
        vi: 'Số liệu rất dễ bị dùng để thuyết phục sai. Hãy luyện phản xạ hỏi lại thật sắc sảo nhưng vẫn lịch sự!',
        en: 'Numbers can easily mislead. Practice questioning weak data claims sharply yet politely!',
      },
      vocab: [
        { en: 'distort', ipa: '/dɪˈstɔːrt/', vi: 'làm méo mó, sai lệch', example: 'Extreme outliers can distort an average.', exampleVi: 'Các giá trị ngoại lai cực đoan có thể làm méo mó số trung bình.' },
      ],
      patterns: [
        {
          en: 'Before acting on that average, could an outlier be distorting the picture?',
          vi: 'Trước khi hành động theo mức trung bình đó, liệu có giá trị ngoại lai nào đang làm sai lệch bức tranh không?',
        },
      ],
      pronunciation: [
        {
          sound: 'distort /dɪˈstɔːrt/',
          ipa: '/dɪˈstɔːrt/',
          tip: { vi: 'Nhấn âm hai STORT: di-STORT.', en: 'Stress STORT: di-STORT.' },
          example: 'distort · outlier · causation',
        },
      ],
      audioLines: [
        'One outlier can distort the average, so let us check the median too.',
        'Correlation is a helpful clue, yet we still need a controlled test for causation.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Before acting on that average, let us check whether a single outlier is distorting the numbers.',
      voicePromptVi: 'Trước khi hành động theo mức trung bình đó, hãy kiểm tra xem có giá trị ngoại lai nào đang làm méo số liệu không.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chốt chiến lược giữa Dữ liệu & Trực giác!', en: 'Day 7: Role-play debating a launch decision!' },
      speedDrill: [
        {
          id: 'w220-sd1',
          promptEn: 'Someone claims two rising metrics prove one caused the other.',
          promptVi: 'Ai đó nói hai chỉ số cùng tăng chứng tỏ cái này gây ra cái kia.',
          sampleAnswerEn: 'While there is a strong correlation, correlation alone does not prove causation.',
          sampleAnswerVi: 'Dùng "correlation" và "causation".',
          targetSeconds: 5,
        },
        {
          id: 'w220-sd2',
          promptEn: 'A colleague wants to launch after testing only 30 users.',
          promptVi: 'Đồng nghiệp muốn triển khai ngay sau khi thử trên chỉ 30 người.',
          sampleAnswerEn: 'The early trend looks nice, yet our sample size is too small to be conclusive.',
          sampleAnswerVi: 'Dùng "sample size" và "conclusive".',
          targetSeconds: 5,
        },
        {
          id: 'w220-sd3',
          promptEn: 'Average order value jumped because of one huge corporate purchase.',
          promptVi: 'Giá trị đơn trung bình tăng vọt nhờ một đơn hàng doanh nghiệp cực lớn.',
          sampleAnswerEn: 'That single deal is an outlier distorting our average—let us check the median.',
          sampleAnswerVi: 'Dùng "outlier" và "distorting".',
          targetSeconds: 6,
        },
        {
          id: 'w220-sd4',
          promptEn: 'A presenter highlights one great day while ignoring the monthly drop.',
          promptVi: 'Người thuyết trình chỉ khoe một ngày đẹp mà lờ đi mức giảm cả tháng.',
          sampleAnswerEn: 'To stay objective, let us avoid cherry-picking and look at the full monthly trend.',
          sampleAnswerVi: 'Dùng "objective" và "cherry-picking".',
          targetSeconds: 6,
        },
        {
          id: 'w220-sd5',
          promptEn: 'Explain why user interviews still matter when you have dashboards.',
          promptVi: 'Giải thích vì sao phỏng vấn người dùng vẫn cần dù đã có bảng số liệu.',
          sampleAnswerEn: 'Quantitative data shows what happened, whereas qualitative interviews explain the real context.',
          sampleAnswerVi: 'Dùng "quantitative", "qualitative", "context".',
          targetSeconds: 6,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'data-vs-intuition-roleplay',
      title: { vi: 'Nhập vai: Họp quyết định chiến dịch Marketing', en: 'Role-Play: Data vs. Intuition Debate' },
      subtitle: { vi: '8 lượt tranh luận cân bằng số liệu & kinh nghiệm thị trường', en: '8-turn strategic decision dialogue' },
      goal: {
        vi: 'Thảo luận thuyết phục để dung hòa trực giác thị trường của sếp với bằng chứng thử nghiệm có kiểm soát.',
        en: 'Bridge a leader’s market intuition with controlled testing and objective metrics.',
      },
      intro: {
        vi: 'Giám đốc Kinh doanh David tin chắc giảm giá sâu cuối tuần sẽ kéo khách mới, nhưng dữ liệu gần đây lại chưa ủng hộ. Hãy cùng anh ấy tìm phương án kiểm chứng thông minh.',
        en: 'Sales Director David’s gut feeling says a weekend flash sale will bring new buyers, though recent data is mixed. Design a smart test together.',
      },
      vocab: [
        { en: 'middle ground', ipa: '/ˌmɪd.əl ˈɡraʊnd/', vi: 'điểm dung hòa, phương án trung dung', example: 'A regional pilot is a practical middle ground.', exampleVi: 'Thử nghiệm theo khu vực là một phương án dung hòa thực tế.' },
      ],
      patterns: [
        {
          en: 'A practical middle ground would be testing your hypothesis on a small region with a control group.',
          vi: 'Phương án dung hòa thực tế là thử giả thuyết của anh trên một khu vực nhỏ có nhóm đối chứng.',
        },
      ],
      pronunciation: [
        {
          sound: 'middle ground /ˌmɪd.əl ˈɡraʊnd/',
          ipa: '/ˌmɪd.əl ˈɡraʊnd/',
          tip: { vi: 'Nhấn đều MID và GROUND: MID-əl GRAUND.', en: 'Stress MID and GROUND: MID-uhl GROWND.' },
          example: 'middle ground · control group · gut feeling',
        },
      ],
      audioLines: [
        'Respecting a seasoned gut feeling does not mean skipping objective validation.',
        'A focused regional test gives us conclusive data without risking the whole budget.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt tranh luận chiến lược với David.', en: 'Complete the 8-turn strategy debate with David.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 220.', en: 'Self-assess with the Week 220 rubric.' },
      ],
      voicePromptEn: 'A practical middle ground is testing your gut feeling in one city with a control group for conclusive data.',
      voicePromptVi: 'Phương án dung hòa thực tế là thử trực giác của anh ở một thành phố có nhóm đối chứng để lấy dữ liệu chắc chắn.',
      nextDayTeaser: { vi: 'Tuần 221: Tự động hóa & Tương lai nghề nghiệp!', en: 'Week 221: Automation & the Future of Work!' },
      rolePlay: {
        scenario: { vi: 'Họp quyết định có nên tung đợt giảm giá toàn quốc dựa trên trực giác của Giám đốc Kinh doanh David.', en: 'Debating a nationwide discount campaign with Sales Director David.' },
        partnerName: 'David',
        learnerRole: 'Growth Analyst',
        lines: [
          { speaker: 'partner', en: 'My gut feeling says a 30% flash sale across every city will bring thousands of new loyal buyers this month.', vi: 'Trực giác của anh nói giảm giá 30% toàn quốc tháng này sẽ kéo hàng ngàn khách mới trung thành đấy.' },
          { speaker: 'learner', en: 'I respect your market instinct, David. Still, last quarter’s data showed high churn right after big discounts.', vi: 'Em rất tôn trọng trực giác thị trường của anh, David. Tuy vậy, dữ liệu quý trước cho thấy tỷ lệ rời bỏ rất cao ngay sau đợt giảm giá lớn.', hint: { vi: 'Công nhận trực giác nhưng đưa dữ liệu quá khứ ra khéo léo.', en: 'Respect his gut feeling while citing past churn data.' } },
          { speaker: 'partner', en: 'Wait—didn’t our May discount weekend double revenue in two days?', vi: 'Khoan đã—chẳng phải cuối tuần giảm giá tháng Năm doanh thu tăng gấp đôi trong 2 ngày sao?' },
          { speaker: 'learner', en: 'It did, yet that weekend was an outlier because of a national holiday—we should avoid cherry-picking that spike.', vi: 'Đúng ạ, nhưng cuối tuần đó là giá trị ngoại lai vì trùng lễ lớn—ta nên tránh chọn lọc riêng cú tăng đó.', hint: { vi: 'Dùng "outlier" và "cherry-picking".', en: 'Explain the holiday outlier and avoid cherry-picking.' } },
          { speaker: 'partner', en: 'Fair point. So are you saying we should rely purely on spreadsheets and never trust experience?', vi: 'Có lý đấy. Vậy ý em là mình chỉ tin bảng tính chứ đừng bao giờ tin kinh nghiệm à?' },
          { speaker: 'learner', en: 'Not at all—we want to be data-informed. What if we find a middle ground and test a 15% offer in two cities first?', vi: 'Không hề ạ—ta muốn ra quyết định có tham khảo dữ liệu. Hay mình chọn phương án dung hòa là thử mức 15% ở hai thành phố trước nhé?', hint: { vi: 'Dùng "data-informed" và "middle ground".', en: 'Propose being data-informed and offer a middle ground.' } },
          { speaker: 'partner', en: 'Two cities with a control group? That actually limits the risk while testing my idea.', vi: 'Hai thành phố kèm nhóm đối chứng à? Cách đó giảm rủi ro mà vẫn kiểm chứng được ý tưởng của anh đấy.' },
          { speaker: 'learner', en: 'Exactly—in two weeks we will have a large enough sample size for a conclusive, objective decision.', vi: 'Chuẩn ạ—sau hai tuần ta sẽ có cỡ mẫu đủ lớn để ra quyết định khách quan và chắc chắn.', hint: { vi: 'Chốt bằng "sample size", "conclusive", "objective".', en: 'Close with sample size, conclusive, and objective.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w220-r1',
          label: { vi: 'Tư duy phản biện dữ liệu B2', en: 'B2 Data Literacy' },
          description: { vi: 'Biết dùng outlier, cherry-picking, sample size và conclusive đúng ngữ cảnh.', en: 'Accurately applies outlier, cherry-picking, sample size, and conclusive.' },
          maxPoints: 5,
        },
        {
          id: 'w220-r2',
          label: { vi: 'Dung hòa dữ liệu & trực giác', en: 'Balancing Data & Intuition' },
          description: { vi: 'Giữ thái độ tôn trọng kinh nghiệm đồng thời đề xuất thử nghiệm kiểm chứng hợp lý.', en: 'Respects experience while proposing controlled, objective validation.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_221 = buildWeekLessons({
  weekNumber: 221,
  level: 'Level B1→B2',
  weekTitleVi: 'Tự động hóa & Tương lai nghề nghiệp',
  weekTitleEn: 'Automation & the Future of Work',
  days: [
    {
      dayNumber: 1,
      slug: 'augmentation-vs-replacement',
      title: { vi: 'Hỗ trợ con người (Augmentation) vs. Thay thế', en: 'Augmentation vs. Replacement' },
      subtitle: { vi: 'augment, repetitive, upskill, workflow', en: 'How automation reshapes roles rather than erasing all jobs' },
      goal: {
        vi: 'Phân biệt được tự động hóa thay thế toàn bộ công việc với tự động hóa nâng cao năng lực con người (augmentation).',
        en: 'Distinguish full job replacement from human-AI augmentation in workplace discussions.',
      },
      intro: {
        vi: 'Nói về tương lai việc làm không chỉ là nỗi lo mất việc, mà là cách tái thiết kế quy trình và nâng cấp kỹ năng (upskilling). Tuần 221 trang bị vốn từ B2 sắc bén cho chủ đề này.',
        en: 'The future of work is less about overnight replacement and more about redesigned workflows and upskilling. Week 221 builds your B2 toolkit for this topic.',
      },
      vocab: [
        { en: 'augment', ipa: '/ɑːɡˈment/', vi: 'bổ trợ, nâng cao năng lực', example: 'Smart tools augment human judgment instead of replacing it.', exampleVi: 'Công cụ thông minh bổ trợ cho phán đoán của con người thay vì thay thế hoàn toàn.' },
        { en: 'repetitive', ipa: '/rɪˈpet̬.ə.t̬ɪv/', vi: 'lặp đi lặp lại, đơn điệu', example: 'Automating repetitive data entry frees staff for creative work.', exampleVi: 'Tự động hóa việc nhập liệu lặp lại giúp nhân viên rảnh tay làm việc sáng tạo.' },
        { en: 'upskill', ipa: '/ˈʌp.skɪl/', vi: 'nâng cấp kỹ năng mới', example: 'Companies should invest to upskill employees alongside new software.', exampleVi: 'Doanh nghiệp nên đầu tư nâng cấp kỹ năng cho nhân viên song song với phần mềm mới.' },
        { en: 'workflow', ipa: '/ˈwɜːrk.floʊ/', vi: 'luồng quy trình công việc', example: 'We redesigned the approval workflow to save four hours a week.', exampleVi: 'Chúng tôi thiết kế lại luồng duyệt việc để tiết kiệm bốn giờ mỗi tuần.' },
      ],
      patterns: [
        {
          en: 'Rather than replacing entire roles, automation tends to absorb repetitive tasks and augment human strengths.',
          vi: 'Thay vì thay thế toàn bộ vị trí, tự động hóa thường đảm nhận các tác vụ lặp lại và bổ trợ thế mạnh con người.',
        },
      ],
      pronunciation: [
        {
          sound: 'augment /ɑːɡˈment/',
          ipa: '/ɑːɡˈment/',
          tip: { vi: 'Khi là động từ, nhấn âm hai MENT: awg-MENT.', en: 'As a verb, stress MENT: awg-MENT.' },
          example: 'augment · repetitive · upskill',
        },
      ],
      audioLines: [
        'History shows that new tools rarely eliminate work overnight; instead, they reshape daily workflows.',
        'By taking over repetitive scheduling and sorting, automation frees people for higher-value problem solving.',
        'The real competitive edge belongs to teams that continuously upskill and learn how to collaborate with software.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo trọng âm động từ "augment".', en: 'Listen and shadow the verb stress on "augment".' },
      ],
      voicePromptEn: 'Rather than replacing entire roles, automation absorbs repetitive tasks and augments human strengths.',
      voicePromptVi: 'Thay vì thay thế toàn bộ vai trò, tự động hóa đảm nhận tác vụ lặp lại và bổ trợ thế mạnh con người.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về chuyển đổi nghề nghiệp & kỹ năng mềm!', en: 'Day 2: Listening to a talk on reskilling and human-centric skills!' },
    },
    {
      dayNumber: 2,
      slug: 'reskilling-and-human-skills',
      title: { vi: 'Tái đào tạo & Giá trị của kỹ năng con người', en: 'Reskilling & Irreplaceable Human Skills' },
      subtitle: { vi: 'reskill, adaptability, critical thinking, transition', en: 'Why adaptability outlasts any single tool' },
      goal: {
        vi: 'Nghe hiểu các kỹ năng khó tự động hóa (tư duy phản biện, thích nghi, giao tiếp) và chiến lược chuyển đổi nghề nghiệp.',
        en: 'Understand which human skills resist automation and how workers transition.',
      },
      intro: {
        vi: 'Khi công cụ thay đổi mỗi năm, khả năng thích nghi (adaptability) và tư duy phản biện trở thành tài sản quý nhất. Hãy nghe hai chuyên gia nhân sự bàn về chủ đề này.',
        en: 'As tools evolve yearly, adaptability and critical thinking become top assets. Hear two HR specialists discuss reskilling.',
      },
      vocab: [
        { en: 'reskill', ipa: '/ˌriːˈskɪl/', vi: 'đào tạo lại kỹ năng cho vai trò mới', example: 'Many print designers reskilled into UX research.', exampleVi: 'Nhiều nhà thiết kế in ấn đã đào tạo lại sang nghiên cứu trải nghiệm người dùng.' },
        { en: 'adaptability', ipa: '/əˌdæp.təˈbɪl.ə.t̬i/', vi: 'khả năng thích nghi', example: 'Adaptability matters more than knowing one specific app.', exampleVi: 'Khả năng thích nghi quan trọng hơn việc chỉ biết một phần mềm cụ thể.' },
        { en: 'critical thinking', ipa: '/ˌkrɪt̬.ɪ.kəl ˈθɪŋ.kɪŋ/', vi: 'tư duy phản biện', example: 'Critical thinking helps workers spot flaws in automated drafts.', exampleVi: 'Tư duy phản biện giúp nhân sự phát hiện lỗ hổng trong bản nháp tự động.' },
      ],
      patterns: [
        {
          en: 'As tools evolve, adaptability and critical thinking remain our most durable career assets.',
          vi: 'Khi công cụ thay đổi, khả năng thích nghi và tư duy phản biện vẫn là tài sản nghề nghiệp bền vững nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'adaptability /əˌdæp.təˈbɪl.ə.t̬i/',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: ə-dap-tə-BIL-ə-tee.', en: 'Main stress on BIL: uh-dap-tuh-BIL-uh-tee.' },
          example: 'adaptability · reskill · transition',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Owen', text: 'Our support team worries that automated ticket routing will shrink their department.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'That is a common fear, yet we are using the saved hours to reskill agents into customer success advisors.' },
        { speaker: 'A', speakerLabel: 'Owen', text: 'So instead of cutting headcount, they focus on complex relationship building?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Exactly. Adaptability and critical thinking are what clients actually pay for.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Instead of cutting headcount, we are reskilling staff to focus on critical thinking and client relationships.',
      voicePromptVi: 'Thay vì cắt giảm nhân sự, chúng tôi đào tạo lại để nhân viên tập trung vào tư duy phản biện và quan hệ khách hàng.',
      nextDayTeaser: { vi: 'Ngày 3: Làm việc từ xa, không đồng bộ & năng suất bền vững!', en: 'Day 3: Asynchronous work & sustainable productivity!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Owen và Mai rồi chọn đáp án đúng.', en: 'Listen to Owen and Mai and choose the right answer.' },
        items: [
          {
            id: 'w221d2-q1',
            question: { vi: 'Công ty của Mai dùng thời gian tiết kiệm từ tự động hóa để làm gì?', en: 'How is Mai’s company using the hours saved by automation?' },
            options: ['Cutting the support budget', 'Reskilling agents into customer success advisors', 'Adding more night shifts'],
            correctIndex: 1,
            explanation: { vi: 'Đào tạo lại nhân viên hỗ trợ thành chuyên viên chăm sóc thành công khách hàng.', en: 'Reskilling agents into customer success advisors.' },
          },
          {
            id: 'w221d2-q2',
            question: { vi: 'Hai kỹ năng nào được Mai nhấn mạnh là khách hàng thực sự trả tiền để có?', en: 'Which skills does Mai say clients actually pay for?' },
            options: ['Fast typing and data entry', 'Adaptability and critical thinking', 'Working late hours'],
            correctIndex: 1,
            explanation: { vi: 'Khả năng thích nghi và tư duy phản biện.', en: 'Adaptability and critical thinking.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'asynchronous-workflows-and-burnout',
      title: { vi: 'Quy trình không đồng bộ & Cân bằng nhịp làm việc', en: 'Async Workflows & Sustainable Pace' },
      subtitle: { vi: 'asynchronous, streamline, cognitive load, burnout', en: 'Use automation to reduce meetings, not add pressure' },
      goal: {
        vi: 'Thảo luận được cách tự động hóa giúp tinh gọn quy trình làm việc từ xa mà không làm nhân viên quá tải.',
        en: 'Discuss how automation streamlines remote async work without increasing cognitive overload.',
      },
      intro: {
        vi: 'Tự động hóa tốt giúp giảm họp hành vô bổ; tự động hóa tệ lại tạo ra thêm thông báo dồn dập. Hãy học cách nói về làm việc không đồng bộ (async) thông minh.',
        en: 'Good automation cuts pointless meetings; bad automation creates notification overload. Learn to discuss smart async workflows.',
      },
      vocab: [
        { en: 'asynchronous', ipa: '/eɪˈsɪŋ.krə.nəs/', vi: 'không đồng bộ (không cần họp trực tiếp cùng lúc)', example: 'Asynchronous updates let global teams work without midnight calls.', exampleVi: 'Cập nhật không đồng bộ giúp nhóm toàn cầu làm việc không cần gọi nửa đêm.' },
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, làm mượt quy trình', example: 'Automated summaries streamline Monday morning standups.', exampleVi: 'Bản tóm tắt tự động giúp tinh gọn buổi họp đầu tuần sáng thứ Hai.' },
        { en: 'cognitive load', ipa: '/ˈkɑːɡ.nə.t̬ɪv loʊd/', vi: 'tải nhận thức (sự quá tải đầu óc)', example: 'Constant Slack pings raise cognitive load and hurt deep focus.', exampleVi: 'Tin nhắn Slack liên tục làm tăng tải nhận thức và hại sự tập trung sâu.' },
      ],
      patterns: [
        {
          en: 'Automation should streamline our workflow and lower cognitive load, not expect instant replies 24/7.',
          vi: 'Tự động hóa nên tinh gọn quy trình và giảm tải đầu óc, chứ không phải đòi phản hồi 24/7.',
        },
      ],
      pronunciation: [
        {
          sound: 'asynchronous /eɪˈsɪŋ.krə.nəs/',
          ipa: '/eɪˈsɪŋ.krə.nəs/',
          tip: { vi: 'Nhấn âm hai SING: ei-SING-krə-nəs.', en: 'Stress SING: ay-SING-kruh-nuhs.' },
          example: 'asynchronous · streamline · cognitive load',
        },
      ],
      audioLines: [
        'Remote teams thrive when asynchronous updates replace unnecessary status meetings.',
        'Well-designed bots streamline routine check-ins and lower everyone’s cognitive load.',
        'Still, leaders must protect quiet focus hours so speed never turns into burnout.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện phát âm từ "asynchronous".', en: 'Listen and practice pronouncing "asynchronous".' },
      ],
      voicePromptEn: 'Well-designed automation streamlines asynchronous updates and lowers cognitive load for remote teams.',
      voicePromptVi: 'Tự động hóa thiết kế tốt giúp tinh gọn cập nhật không đồng bộ và giảm tải đầu óc cho nhóm làm từ xa.',
      nextDayTeaser: { vi: 'Ngày 4: Chia sẻ lợi ích công bằng & Chính sách chuyển đổi việc làm!', en: 'Day 4: Fair productivity gains & workforce transition!' },
    },
    {
      dayNumber: 4,
      slug: 'productivity-gains-and-fairness',
      title: { vi: 'Năng suất tăng & Sự công bằng tại nơi làm việc', en: 'Productivity Gains & Workplace Fairness' },
      subtitle: { vi: 'displacement, safety net, productivity gain, equitable', en: 'Who benefits when software does more?' },
      goal: {
        vi: 'Trình bày được quan điểm B2 về mặt xã hội của tự động hóa: đào tạo lại và chia sẻ thành quả năng suất.',
        en: 'Articulate B2 views on the social side of automation: reskilling and equitable productivity gains.',
      },
      intro: {
        vi: 'Nếu tự động hóa giúp công ty tăng 30% năng suất, thành quả đó có giúp nhân viên bớt áp lực và được học kỹ năng mới không? Hãy nghe đoạn thảo luận sau.',
        en: 'If automation boosts output by 30%, should workers also see better balance and training? Listen to this discussion.',
      },
      vocab: [
        { en: 'displacement', ipa: '/dɪsˈpleɪs.mənt/', vi: 'sự dịch chuyển / mất chỗ làm việc', example: 'Early training cushions workers against sudden job displacement.', exampleVi: 'Đào tạo sớm giúp người lao động tránh cú sốc mất việc đột ngột.' },
        { en: 'equitable', ipa: '/ˈek.wɪ.t̬ə.bəl/', vi: 'công bằng, hợp lý cho các bên', example: 'An equitable transition shares productivity gains with staff.', exampleVi: 'Quá trình chuyển đổi công bằng sẽ chia sẻ thành quả năng suất với nhân viên.' },
        { en: 'safety net', ipa: '/ˈseɪf.ti net/', vi: 'mạng lưới an sinh / hỗ trợ dự phòng', example: 'Paid learning stipends act as a career safety net.', exampleVi: 'Trợ cấp học tập có lương đóng vai trò mạng lưới an toàn nghề nghiệp.' },
      ],
      patterns: [
        {
          en: 'For automation to feel equitable, productivity gains should fund reskilling and reasonable hours.',
          vi: 'Để tự động hóa công bằng, thành quả năng suất nên được dùng tài trợ đào tạo lại và giờ làm hợp lý.',
        },
      ],
      pronunciation: [
        {
          sound: 'equitable /ˈek.wɪ.t̬ə.bəl/',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          tip: { vi: 'Nhấn âm đầu EK: EK-wi-tə-bəl.', en: 'Stress EK: EK-wuh-tuh-buhl.' },
          example: 'equitable · displacement · safety net',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'When companies automate half of a team’s admin work, shouldn’t employees benefit too?' },
        { speaker: 'B', speakerLabel: 'Jordan', text: 'Absolutely. If productivity gains only raise targets, workers feel squeezed instead of supported.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Right—investing part of those savings into paid reskilling creates an equitable transition.' },
        { speaker: 'B', speakerLabel: 'Jordan', text: 'And it prevents sudden displacement when industry tools shift again.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'For automation to feel equitable, productivity gains should fund paid reskilling and prevent sudden displacement.',
      voicePromptVi: 'Để tự động hóa công bằng, thành quả năng suất nên tài trợ đào tạo lại có lương và ngăn mất việc đột ngột.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về cách bạn chuẩn bị cho tương lai nghề nghiệp!', en: 'Day 5: 1-minute talk on future-proofing your career!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w221d4-q1',
            question: { vi: 'Jordan cảnh báo điều gì nếu thành quả năng suất chỉ dùng để tăng chỉ tiêu?', en: 'What does Jordan warn happens if productivity gains only raise targets?' },
            options: ['Software stops working', 'Workers feel squeezed instead of supported', 'Clients leave immediately'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên sẽ thấy bị vắt kiệt thay vì được hỗ trợ.', en: 'Workers feel squeezed instead of supported.' },
          },
          {
            id: 'w221d4-q2',
            question: { vi: 'Linh đề xuất dùng một phần tiết kiệm để làm gì?', en: 'What does Linh propose funding with part of the savings?' },
            options: ['Paid reskilling', 'Larger office desks', 'Extra overtime pay'],
            correctIndex: 0,
            explanation: { vi: 'Đầu tư vào đào tạo lại có lương.', en: 'Paid reskilling for an equitable transition.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'future-proofing-career-talk',
      title: { vi: 'Tổng hợp: Chiến lược thích nghi nghề nghiệp 1 phút', en: 'Synthesis: 1-Minute Future-of-Work Talk' },
      subtitle: { vi: 'Từ nỗi lo tự động hóa đến hành động nâng cấp kỹ năng', en: 'Turn automation anxiety into a clear action plan' },
      goal: {
        vi: 'Trình bày trôi chảy trong 1 phút cách một chuyên gia hiện đại tận dụng tự động hóa và rèn kỹ năng khó thay thế.',
        en: 'Deliver a fluent 1-minute talk on leveraging automation while strengthening uniquely human skills.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp toàn bộ chủ đề Tuần 221 thành một bài nói tự tin, tích cực và thực tế.',
        en: 'Day 5 brings Week 221 together into a confident, realistic 1-minute perspective.',
      },
      vocab: [
        { en: 'future-proof', ipa: '/ˈfjuː.tʃər.pruːf/', vi: 'chuẩn bị vững vàng trước thay đổi tương lai', example: 'Learning to ask sharp questions helps future-proof your career.', exampleVi: 'Học cách đặt câu hỏi sắc bén giúp sự nghiệp vững vàng trước tương lai.' },
      ],
      patterns: [
        {
          en: 'To future-proof my career, I let software handle [repetitive work] while I invest in [human skill].',
          vi: 'Để vững vàng trước tương lai, tôi để phần mềm xử lý [việc lặp lại] còn mình đầu tư vào [kỹ năng con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'future-proof /ˈfjuː.tʃər.pruːf/',
          ipa: '/ˈfjuː.tʃər.pruːf/',
          tip: { vi: 'Nhấn âm đầu FYOO: FYOO-chər-proof.', en: 'Stress FYOO: FYOO-chuhr-proof.' },
          example: 'future-proof · augment · adaptability',
        },
      ],
      audioLines: [
        'Automation is reshaping almost every office role, yet it works best when it augments human judgment.',
        'By streamlining repetitive reporting and asynchronous updates, software gives us back hours of focus.',
        'To future-proof my career, I keep upskilling in critical thinking, empathy, and clear communication.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài nói 3 câu.', en: 'Listen and shadow the 3-line talk.' },
        { vi: 'Thu âm 1 phút nói về kỹ năng bạn muốn nâng cấp trong năm nay.', en: 'Record 1 minute on the skills you are upgrading this year.' },
      ],
      voicePromptEn: 'To future-proof my career, I let automation streamline repetitive tasks while I invest in critical thinking.',
      voicePromptVi: 'Để vững vàng trước tương lai, tôi để tự động hóa tinh gọn việc lặp lại còn mình đầu tư vào tư duy phản biện.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill thảo luận về tự động hóa & việc làm!', en: 'Day 6: Speed Drill on automation & the future of work!' },
    },
    {
      dayNumber: 6,
      slug: 'future-of-work-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ chủ đề Tự động hóa', en: 'Speed Drill: Automation & Career Shifts' },
      subtitle: { vi: '5 câu hỏi phỏng vấn & thảo luận B2 trong 5–6 giây', en: 'Answer 5 B2 future-of-work prompts quickly' },
      goal: {
        vi: 'Phản hồi nhanh và cân bằng trước các câu hỏi về mất việc, đào tạo lại và làm việc không đồng bộ.',
        en: 'Give balanced, fluent answers on job shifts, reskilling, and async workflows in 5–6 seconds.',
      },
      intro: {
        vi: 'Chủ đề tương lai nghề nghiệp rất hay xuất hiện trong phỏng vấn B2 và họp chiến lược. Hãy bật câu thật gọn và tự nhiên!',
        en: 'Future-of-work questions pop up constantly in B2 interviews and strategy chats. Keep your answers crisp!',
      },
      vocab: [
        { en: 'reallocate', ipa: '/ˌriːˈæl.ə.keɪt/', vi: 'phân bổ lại (thời gian / nguồn lực)', example: 'Teams can reallocate saved hours to customer research.', exampleVi: 'Các nhóm có thể phân bổ lại số giờ tiết kiệm cho nghiên cứu khách hàng.' },
      ],
      patterns: [
        {
          en: 'Instead of cutting roles, we can reallocate saved time toward [higher-value work].',
          vi: 'Thay vì cắt giảm vị trí, ta có thể phân bổ lại thời gian tiết kiệm cho [việc giá trị cao hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'reallocate /ˌriːˈæl.ə.keɪt/',
          ipa: '/ˌriːˈæl.ə.keɪt/',
          tip: { vi: 'Nhấn âm hai AL: ree-AL-ə-keit.', en: 'Stress AL: ree-AL-uh-kate.' },
          example: 'reallocate · reskill · equitable',
        },
      ],
      audioLines: [
        'Automating routine scheduling lets teams reallocate time to creative problem solving.',
        'Adaptability and upskilling remain our strongest career safety net.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Instead of cutting roles, companies can reallocate saved hours to reskilling and creative problem solving.',
      voicePromptVi: 'Thay vì cắt giảm nhân sự, công ty có thể phân bổ lại số giờ tiết kiệm cho đào tạo lại và giải quyết vấn đề sáng tạo.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp đề xuất kế hoạch tự động hóa quy trình!', en: 'Day 7: Role-play pitching a fair automation plan!' },
      speedDrill: [
        {
          id: 'w221-sd1',
          promptEn: 'A coworker fears AI will replace everyone in five years. Respond calmly.',
          promptVi: 'Đồng nghiệp lo AI sẽ thay thế tất cả mọi người trong 5 năm. Hãy trấn an có lý lẽ.',
          sampleAnswerEn: 'Rather than replacing entire roles, automation usually absorbs repetitive tasks and augments human strengths.',
          sampleAnswerVi: 'Dùng "repetitive tasks" và "augments".',
          targetSeconds: 6,
        },
        {
          id: 'w221-sd2',
          promptEn: 'Name two human skills that stay valuable even as tools change.',
          promptVi: 'Nêu hai kỹ năng con người vẫn giữ giá trị cao dù công cụ thay đổi.',
          sampleAnswerEn: 'Adaptability and critical thinking remain our most durable assets as software evolves.',
          sampleAnswerVi: 'Nêu "adaptability" và "critical thinking".',
          targetSeconds: 5,
        },
        {
          id: 'w221-sd3',
          promptEn: 'Explain how async updates help global remote teams.',
          promptVi: 'Giải thích cập nhật không đồng bộ giúp nhóm toàn cầu thế nào.',
          sampleAnswerEn: 'Asynchronous updates streamline check-ins and lower cognitive load without late-night meetings.',
          sampleAnswerVi: 'Dùng "asynchronous", "streamline", "cognitive load".',
          targetSeconds: 6,
        },
        {
          id: 'w221-sd4',
          promptEn: 'Explain what makes an automation transition fair for employees.',
          promptVi: 'Giải thích điều gì giúp quá trình chuyển đổi tự động hóa công bằng cho nhân viên.',
          sampleAnswerEn: 'For an equitable transition, productivity gains should fund paid reskilling.',
          sampleAnswerVi: 'Dùng "equitable" và "reskilling".',
          targetSeconds: 5,
        },
        {
          id: 'w221-sd5',
          promptEn: 'State how you personally future-proof your career.',
          promptVi: 'Nêu cách cá nhân bạn chuẩn bị vững vàng cho tương lai nghề nghiệp.',
          sampleAnswerEn: 'To future-proof my career, I automate routine admin and keep upskilling in communication.',
          sampleAnswerVi: 'Dùng "future-proof" và "upskilling".',
          targetSeconds: 6,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'automation-transition-roleplay',
      title: { vi: 'Nhập vai: Đề xuất lộ trình tự động hóa công bằng', en: 'Role-Play: Designing a Fair Automation Plan' },
      subtitle: { vi: '8 lượt trao đổi giữa Quản lý vận hành & Đại diện nhân sự', en: '8-turn workflow & reskilling dialogue' },
      goal: {
        vi: 'Thảo luận và thống nhất được kế hoạch tự động hóa vừa tăng hiệu suất vừa bảo vệ tinh thần và kỹ năng cho đội ngũ.',
        en: 'Align on an automation rollout that boosts efficiency while protecting team morale and growth.',
      },
      intro: {
        vi: 'Bạn đang họp với Giám đốc Vận hành Victor để bàn việc tự động hóa báo cáo tuần. Nhân viên đang lo bị cắt giảm—hãy đề xuất hướng đi công bằng và bền vững.',
        en: 'You are meeting Operations Director Victor about automating weekly reporting. Staff worry about job cuts—propose an equitable path.',
      },
      vocab: [
        { en: 'morale', ipa: '/məˈræl/', vi: 'tinh thần làm việc của tập thể', example: 'Transparent reskilling plans protect team morale during change.', exampleVi: 'Kế hoạch đào tạo lại minh bạch giúp bảo vệ tinh thần tập thể khi thay đổi.' },
      ],
      patterns: [
        {
          en: 'To protect team morale, let us pair automation with a clear reskilling path.',
          vi: 'Để bảo vệ tinh thần đội ngũ, hãy gắn tự động hóa với lộ trình đào tạo lại rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'morale /məˈræl/',
          ipa: '/məˈræl/',
          tip: { vi: 'Nhấn âm hai RAL: mə-RAL.', en: 'Stress RAL: muh-RAL.' },
          example: 'morale · augment · equitable',
        },
      ],
      audioLines: [
        'Clear communication protects team morale whenever new automation arrives.',
        'Reallocating saved hours to upskilling turns anxiety into momentum.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt đối thoại với Victor.', en: 'Complete the 8-turn dialogue with Victor.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 221.', en: 'Self-assess with the Week 221 rubric.' },
      ],
      voicePromptEn: 'To protect team morale, let us reallocate saved hours toward paid upskilling and higher-value client work.',
      voicePromptVi: 'Để bảo vệ tinh thần tập thể, hãy phân bổ lại số giờ tiết kiệm cho việc nâng cấp kỹ năng và chăm sóc khách hàng giá trị cao.',
      nextDayTeaser: { vi: 'Tuần 222: An ninh mạng & Nhận diện rủi ro số!', en: 'Week 222: Cybersecurity & Incident Awareness!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp lên kế hoạch tự động hóa báo cáo tuần sao cho vừa tinh gọn vừa giữ vững tinh thần nhân viên.', en: 'Planning weekly report automation with Operations Director Victor without hurting team morale.' },
        partnerName: 'Victor',
        learnerRole: 'People & Operations Lead',
        lines: [
          { speaker: 'partner', en: 'Our new script will automate eighty percent of weekly reporting. Frankly, I am thinking of freezing hiring and trimming two admin roles.', vi: 'Kịch bản mới sẽ tự động hóa 80% báo cáo tuần. Thẳng thắn mà nói, anh đang tính đóng băng tuyển dụng và cắt hai vị trí hành chính.' },
          { speaker: 'learner', en: 'Cutting roles immediately could hurt team morale. Instead, why not let the tool augment our staff by absorbing repetitive formatting?', vi: 'Cắt vị trí ngay có thể làm giảm tinh thần cả nhóm. Thay vào đó, sao mình không để công cụ bổ trợ nhân viên bằng cách gánh phần định dạng lặp lại?', hint: { vi: 'Dùng "morale", "augment" và "repetitive".', en: 'Mention morale and letting the tool augment repetitive tasks.' } },
          { speaker: 'partner', en: 'Okay, if we keep those two people, what would they actually do with the extra ten hours a week?', vi: 'Được rồi, nếu giữ hai bạn đó lại, họ sẽ làm gì với 10 tiếng dư ra mỗi tuần?' },
          { speaker: 'learner', en: 'We can reallocate those hours to upskill them in client onboarding and data QA—tasks that need critical thinking.', vi: 'Ta có thể phân bổ lại số giờ đó để nâng cấp kỹ năng cho họ sang hỗ trợ khách mới và kiểm tra chất lượng dữ liệu—những việc cần tư duy phản biện.', hint: { vi: 'Dùng "reallocate", "upskill" và "critical thinking".', en: 'Propose reallocating hours to upskill in critical-thinking work.' } },
          { speaker: 'partner', en: 'That actually solves a bottleneck we have in client onboarding. Will it also cut down our Monday status calls?', vi: 'Cách đó lại giải quyết đúng nút thắt ở khâu tiếp nhận khách mới đấy. Nó có giúp giảm họp thứ Hai không?' },
          { speaker: 'learner', en: 'Yes—automated summaries will streamline asynchronous updates and lower cognitive load for everyone.', vi: 'Có chứ—tóm tắt tự động sẽ tinh gọn cập nhật không đồng bộ và giảm tải đầu óc cho mọi người.', hint: { vi: 'Dùng "streamline", "asynchronous" và "cognitive load".', en: 'Connect automation to async updates and lower cognitive load.' } },
          { speaker: 'partner', en: 'I like that framing. How should we announce this so nobody fears sudden displacement?', vi: 'Anh thích cách đặt vấn đề này. Mình nên thông báo thế nào để không ai sợ mất việc đột ngột?' },
          { speaker: 'learner', en: 'Let us share an equitable transition plan upfront, highlighting paid training and clear new growth paths.', vi: 'Hãy chia sẻ kế hoạch chuyển đổi công bằng ngay từ đầu, nhấn mạnh vào đào tạo có lương và lộ trình phát triển mới.', hint: { vi: 'Chốt bằng "equitable" và "displacement".', en: 'Close with an equitable transition plan.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w221-r1',
          label: { vi: 'Từ vựng tương lai nghề nghiệp B2', en: 'B2 Future-of-Work Vocabulary' },
          description: { vi: 'Sử dụng chính xác augment, repetitive, upskill, reallocate, asynchronous và equitable.', en: 'Accurately uses augment, repetitive, upskill, reallocate, asynchronous, and equitable.' },
          maxPoints: 5,
        },
        {
          id: 'w221-r2',
          label: { vi: 'Đề xuất chuyển đổi bền vững', en: 'Sustainable Transition Framing' },
          description: { vi: 'Biết bảo vệ tinh thần đội ngũ và biến thời gian tiết kiệm thành cơ hội nâng cấp kỹ năng.', en: 'Protects team morale and turns saved time into upskilling opportunities.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_217_TO_221: LessonDay[] = [
  ...WEEK_217,
  ...WEEK_218,
  ...WEEK_219,
  ...WEEK_220,
  ...WEEK_221,
];
