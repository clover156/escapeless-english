import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_242 = buildWeekLessons({
  weekNumber: 242,
  level: 'Level B1→B2',
  weekTitleVi: 'Văn hóa làm việc giữa các quốc gia',
  weekTitleEn: 'Work Culture Across Countries',
  days: [
    {
      dayNumber: 1,
      slug: 'hierarchy-consensus-work-culture',
      title: { vi: 'Thứ bậc quản lý & Văn hóa đồng thuận toàn cầu', en: 'Hierarchy vs. Flat Consensus Across Borders' },
      subtitle: { vi: 'hierarchy, consensus, autonomy, deference, directness', en: 'Compare decision-making norms in international workplaces' },
      goal: {
        vi: 'Phân tích sự khác biệt về thứ bậc, mức độ thẳng thắn và cách ra quyết định giữa các nền văn hóa công sở.',
        en: 'Analyze cross-cultural differences in hierarchy, directness, and decision-making.',
      },
      intro: {
        vi: 'Tuần 242 mở ra nửa sau Module 7 bằng chủ đề văn hóa làm việc xuyên quốc gia: vì sao cùng một lời góp ý lại được xem là thẳng thắn ở nước này nhưng thiếu tế nhị ở nước khác?',
        en: 'Week 242 opens the second half of Module 7 by exploring cross-cultural work norms: why can identical feedback sound refreshingly direct in one country yet blunt in another?',
      },
      vocab: [
        { en: 'hierarchy', ipa: '/ˈhaɪ.ɚ.rɑːr.ki/', vi: 'hệ thống phân cấp, thứ bậc', example: 'In a steep hierarchy, junior staff rarely contradict directors during open meetings.', exampleVi: 'Trong hệ thống thứ bậc cao, nhân viên trẻ hiếm khi phản bác giám đốc trong cuộc họp chung.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận tập thể', example: 'Japanese and Nordic firms often spend extra time building consensus before launching a plan.', exampleVi: 'Các công ty Nhật Bản và Bắc Âu thường dành thêm thời gian xây dựng đồng thuận trước khi triển khai kế hoạch.' },
        { en: 'deference', ipa: '/ˈdef.ɚ.əns/', vi: 'sự kính trọng, nhún nhường cấp trên', example: 'Deference to seniority can preserve harmony, though it sometimes slows urgent criticism.', exampleVi: 'Sự tôn kính người đi trước giúp giữ hòa khí nhưng đôi khi làm chậm góp ý khẩn cấp.' },
        { en: 'directness', ipa: '/dɪˈrekt.nəs/', vi: 'sự thẳng thắn trực diện', example: 'Dutch colleagues often prize directness as a sign of respect rather than rudeness.', exampleVi: 'Đồng nghiệp Hà Lan thường coi sự thẳng thắn là dấu hiệu tôn trọng chứ không phải thô lỗ.' },
        { en: 'adaptability', ipa: '/əˌdæp.təˈbɪl.ə.t̬i/', vi: 'khả năng thích nghi văn hóa', example: 'Cultural adaptability helps global teams interpret tone without taking offense.', exampleVi: 'Khả năng thích nghi văn hóa giúp nhóm toàn cầu hiểu đúng sắc thái mà không tự ái.' },
      ],
      patterns: [
        {
          en: 'What may seem like [bluntness] in [one culture] is often intended as [efficient honesty] in [another].',
          vi: 'Điều có vẻ như [sự thẳng thừng] ở [một nền văn hóa] thường mang ý [trung thực hiệu quả] ở [nền văn hóa khác].',
          note: { vi: 'Mệnh đề danh ngữ "What may seem like..." giúp mô tả hiểu lầm văn hóa rất tinh tế.', en: '"What may seem like..." frames cultural differences objectively.' },
        },
        {
          en: 'Whereas [flat organizations] encourage [open challenge], [hierarchical cultures] favor [private upward feedback].',
          vi: 'Trong khi [tổ chức phẳng] khuyến khích [phản biện công khai], [văn hóa thứ bậc] chuộng [góp ý riêng cho cấp trên].',
        },
      ],
      pronunciation: [
        {
          sound: 'hierarchy · consensus',
          ipa: '/ˈhaɪ.ɚ.rɑːr.ki · kənˈsen.səs/',
          tip: { vi: 'Trong "hierarchy", nhấn âm đầu HAI: HAI-ờ-rar-ki.', en: 'Stress HAI in HAI-er-ar-kee.' },
          example: 'hierarchy · consensus · deference',
        },
      ],
      audioLines: [
        'Working across borders quickly reveals that professionalism is defined differently around the world.',
        'What may seem like bluntness in a high-context culture is often intended as efficient honesty in a direct one.',
        'Whereas flat organizations invite junior staff to challenge ideas openly, hierarchical workplaces favor private feedback.',
        'Similarly, consensus-driven teams take longer to decide, yet execute faster once everyone is aligned.',
        'Understanding these invisible norms prevents minor tone mismatches from turning into lasting distrust.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cấu trúc "What may seem like ... is often intended as ...".', en: 'Listen and practice "What may seem like ... is often intended as ...".' },
        { vi: 'Thu âm 3 câu nhận xét về phong cách làm việc bạn thấy thoải mái nhất.', en: 'Record 3 sentences about the workplace style you thrive in most.' },
      ],
      voicePromptEn: 'What may seem like bluntness in one culture is often intended as efficient honesty in another.',
      voicePromptVi: 'Điều có vẻ là sự thẳng thừng ở nền văn hóa này thường mang ý trung thực hiệu quả ở nền văn hóa khác.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về giờ làm việc, nghỉ phép và luật ngắt kết nối ở châu Âu!', en: 'Day 2: Listening to a dialogue on working hours and the right to disconnect!' },
    },
    {
      dayNumber: 2,
      slug: 'working-hours-right-to-disconnect',
      title: { vi: 'Giờ làm việc & Quyền ngắt kết nối quốc tế', en: 'Working Hours & the Right to Disconnect' },
      subtitle: { vi: 'presenteeism, right to disconnect, output, overtime, burnout', en: 'Compare cultures of long hours versus measured output' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về văn hóa "ngồi lì văn phòng" (presenteeism) và chính sách quyền ngắt kết nối.',
        en: 'Understand arguments contrasting presenteeism with output-based work and the right to disconnect.',
      },
      intro: {
        vi: 'Ở một số quốc gia, ở lại muộn được xem là chăm chỉ; ở nơi khác, làm thêm giờ lại bị coi là quản lý thời gian kém. Hôm nay hai đồng nghiệp quốc tế bàn về điều này.',
        en: 'In some countries, staying late signals dedication; elsewhere, frequent overtime signals poor planning. Listen to two colleagues compare both.',
      },
      vocab: [
        { en: 'presenteeism', ipa: '/ˌprez.ənˈtiː.ɪ.zəm/', vi: 'văn hóa có mặt ở văn phòng dù không hiệu quả', example: 'Presenteeism rewards sitting at a desk late rather than delivering results.', exampleVi: 'Văn hóa presenteeism thưởng cho việc ngồi muộn ở bàn làm việc thay vì kết quả thực tế.' },
        { en: 'right to disconnect', ipa: '/raɪt tuː ˌdɪs.kəˈnekt/', vi: 'quyền được ngắt kết nối ngoài giờ làm', example: 'Several European nations legally protect employees’ right to disconnect after hours.', exampleVi: 'Nhiều quốc gia châu Âu bảo vệ bằng luật quyền ngắt kết nối ngoài giờ của nhân viên.' },
        { en: 'output', ipa: '/ˈaʊt.pʊt/', vi: 'sản lượng, kết quả công việc', example: 'Measuring output rather than hours logged gives remote teams fairer evaluations.', exampleVi: 'Đo lường kết quả thay vì số giờ trực tuyến giúp đánh giá nhóm làm từ xa công bằng hơn.' },
        { en: 'overtime', ipa: '/ˈoʊ.vɚ.taɪm/', vi: 'làm thêm giờ', example: 'Chronic unpaid overtime drives talent away faster than modest salaries.', exampleVi: 'Làm thêm giờ không lương kéo dài khiến nhân tài rời đi nhanh hơn cả mức lương khiêm tốn.' },
      ],
      patterns: [
        {
          en: 'So long as [managers] equate [visibility] with [commitment], [presenteeism] will persist.',
          vi: 'Chừng nào [quản lý] còn đánh đồng [sự có mặt] với [sự tận tâm], [văn hóa ngồi lì văn phòng] vẫn sẽ tồn tại.',
        },
      ],
      pronunciation: [
        {
          sound: 'presenteeism · output',
          ipa: '/ˌprez.ənˈtiː.ɪ.zəm · ˈaʊt.pʊt/',
          tip: { vi: 'Nhấn âm TEE trong pre-zen-TEE-i-zầm.', en: 'Stress TEE in prez-uhn-TEE-iz-uhm.' },
          example: 'presenteeism · right to disconnect · output',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'When I transferred to our Amsterdam office, I was shocked that everyone logged off right at five-thirty.' },
        { speaker: 'B', text: 'Yes! In my previous company, leaving before the boss felt awkward, even if your work was finished.' },
        { speaker: 'A', text: 'That is classic presenteeism—so long as managers equate visibility with commitment, people stay late just to be seen.' },
        { speaker: 'B', text: 'Exactly. Shifting to output-based reviews and respecting the right to disconnect actually improved our focus.' },
        { speaker: 'A', text: 'Did productivity drop at all when overtime stopped?' },
        { speaker: 'B', text: 'Not at all—fewer tired mistakes meant projects wrapped up faster.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi quiz.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu giải thích vì sao đo lường output tốt hơn đo số giờ ngồi bàn.', en: 'Say 2 sentences explaining why measuring output beats measuring desk hours.' },
      ],
      voicePromptEn: 'So long as managers equate desk visibility with commitment, presenteeism will undermine genuine productivity.',
      voicePromptVi: 'Chừng nào quản lý còn đánh đồng việc có mặt tại bàn với sự tận tâm, văn hóa presenteeism vẫn sẽ làm hại năng suất thực sự.',
      nextDayTeaser: { vi: 'Ngày 3: Giao tiếp ngữ cảnh cao vs ngữ cảnh thấp (High vs. Low Context)!', en: 'Day 3: High-context vs. low-context communication!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w242d2-q1',
            question: { vi: 'Điều gì khiến người A ngạc nhiên khi chuyển sang văn phòng Amsterdam?', en: 'What surprised Speaker A at the Amsterdam office?' },
            options: ['Everyone worked on weekends', 'Everyone logged off right at five-thirty', 'Meetings lasted three hours'],
            correctIndex: 1,
            explanation: { vi: 'Mọi người đều đăng xuất đúng 5 giờ 30 chiều.', en: 'Everyone logged off right at five-thirty.' },
          },
          {
            id: 'w242d2-q2',
            question: { vi: 'Theo người A, điều gì khiến presenteeism tiếp tục tồn tại?', en: 'What keeps presenteeism alive according to Speaker A?' },
            options: ['Low internet speed', 'Managers equating visibility with commitment', 'Short lunch breaks'],
            correctIndex: 1,
            explanation: { vi: 'Quản lý đánh đồng việc nhìn thấy nhân viên ngồi ở bàn với sự tận tâm.', en: 'Managers equating visibility with commitment.' },
          },
          {
            id: 'w242d2-q3',
            question: { vi: 'Kết quả khi chuyển sang đánh giá theo output và giảm overtime là gì?', en: 'What happened when output-based reviews replaced overtime?' },
            options: ['Projects wrapped up faster with fewer tired mistakes', 'Client satisfaction dropped', 'Staff asked for longer hours'],
            correctIndex: 0,
            explanation: { vi: 'Ít lỗi do mệt mỏi hơn và dự án hoàn thành nhanh hơn.', en: 'Fewer tired mistakes meant projects wrapped up faster.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'high-vs-low-context-communication',
      title: { vi: 'Giao tiếp ngữ cảnh cao & ngữ cảnh thấp', en: 'High-Context vs. Low-Context Communication' },
      subtitle: { vi: 'high-context, implicit, explicit, read between the lines, misinterpretation', en: 'Decode unspoken cues and explicit expectations in global teams' },
      goal: {
        vi: 'Phân biệt giao tiếp hàm ý (high-context) với giao tiếp trực tiếp rõ lời (low-context) để tránh hiểu nhầm.',
        en: 'Distinguish high-context implicit cues from low-context explicit communication.',
      },
      intro: {
        vi: 'Một câu "We will consider it" có thể nghĩa là "Chúng tôi đang cân nhắc thật" hoặc "Từ chối khéo". Hiểu khái niệm high-context và low-context giúp bạn làm việc quốc tế tự tin hơn.',
        en: '"We will consider it" might mean genuine review—or a polite no. Understanding high- and low-context styles prevents costly misreadings.',
      },
      vocab: [
        { en: 'implicit', ipa: '/ɪmˈplɪs.ɪt/', vi: 'ngầm hiểu, không nói thẳng ra', example: 'In high-context teams, disagreement is often implicit rather than stated outright.', exampleVi: 'Trong nhóm ngữ cảnh cao, sự bất đồng thường ngầm hiểu thay vì nói thẳng.' },
        { en: 'explicit', ipa: '/ɪkˈsplɪs.ɪt/', vi: 'rõ ràng, nói thẳng trực tiếp', example: 'Remote international teams benefit from explicit written agreements after calls.', exampleVi: 'Nhóm quốc tế làm từ xa hưởng lợi từ thỏa thuận văn bản rõ ràng sau cuộc gọi.' },
        { en: 'read between the lines', ipa: '/riːd bɪˈtwiːn ðə laɪnz/', vi: 'đọc hiểu ẩn ý phía sau lời nói', example: 'When a partner hesitates, you sometimes have to read between the lines.', exampleVi: 'Khi đối tác ngập ngừng, đôi lúc bạn phải hiểu ẩn ý đằng sau câu chữ.' },
        { en: 'misinterpretation', ipa: '/ˌmɪs.ɪn.tɝː.prəˈteɪ.ʃən/', vi: 'sự hiểu sai ý', example: 'Summarizing next steps in writing prevents cross-cultural misinterpretation.', exampleVi: 'Tóm tắt các bước tiếp theo bằng văn bản giúp tránh hiểu nhầm xuyên văn hóa.' },
      ],
      patterns: [
        {
          en: 'To avoid [misinterpretation] across [high- and low-context teams], it pays to follow up with [an explicit summary].',
          vi: 'Để tránh [hiểu nhầm] giữa [nhóm ngữ cảnh cao và thấp], nên gửi kèm [bản tóm tắt rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'implicit · explicit',
          ipa: '/ɪmˈplɪs.ɪt · ɪkˈsplɪs.ɪt/',
          tip: { vi: 'Nhấn âm 2 PLIS ở cả hai từ: im-PLIS-it, ik-SPLIS-it.', en: 'Stress PLIS in both: im-PLIS-it, ik-SPLIS-it.' },
          example: 'implicit · explicit · misinterpretation',
        },
      ],
      audioLines: [
        'In low-context cultures, good communication means spelling out expectations explicitly in words.',
        'By contrast, high-context cultures rely heavily on shared background, tone, and implicit cues.',
        'When both styles meet on one project, one side may miss a polite refusal while the other feels overwhelmed by bluntness.',
        'Learning to read between the lines—while still confirming decisions in writing—bridges that gap.',
        'Ultimately, explicit follow-ups protect everyone from avoidable misinterpretation.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và phân biệt cặp từ "implicit" vs "explicit".', en: 'Listen and contrast "implicit" vs "explicit".' },
        { vi: 'Nói 2 câu về cách bạn xác nhận lại thông tin khi làm việc với người khác văn hóa.', en: 'Say 2 sentences on how you confirm expectations across cultures.' },
      ],
      voicePromptEn: 'To prevent cross-cultural misinterpretation, combine sensitivity to implicit cues with explicit written summaries.',
      voicePromptVi: 'Để tránh hiểu nhầm xuyên văn hóa, hãy kết hợp sự tinh tế với ẩn ý cùng bản tóm tắt văn bản rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 4: Tuần làm việc 4 ngày & Thử nghiệm toàn cầu!', en: 'Day 4: The 4-day workweek & global pilot results!' },
    },
    {
      dayNumber: 4,
      slug: 'four-day-workweek-pilots',
      title: { vi: 'Tuần làm việc 4 ngày & Thử nghiệm quốc tế', en: 'The 4-Day Workweek & Global Trials' },
      subtitle: { vi: 'compressed schedule, retention, feasibility, sector, streamline', en: 'Evaluate evidence from 4-day workweek trials across countries' },
      goal: {
        vi: 'Đánh giá tính khả thi của tuần làm việc 4 ngày qua các ngành nghề khác nhau.',
        en: 'Evaluate the feasibility of a 4-day workweek across different industries.',
      },
      intro: {
        vi: 'Nhiều thử nghiệm tại Anh, Iceland và Nhật Bản cho thấy tuần làm việc 4 ngày không làm giảm doanh thu. Nhưng liệu mô hình này có áp dụng được cho bệnh viện hay nhà máy?',
        en: 'Trials in the UK, Iceland, and Japan show 4-day weeks can maintain revenue. Yet how feasible is it in hospitals or factories?',
      },
      vocab: [
        { en: 'feasibility', ipa: '/ˌfiː.zəˈbɪl.ə.t̬i/', vi: 'tính khả thi', example: 'The feasibility of a four-day week varies sharply between software teams and emergency clinics.', exampleVi: 'Tính khả thi của tuần làm việc 4 ngày khác biệt rõ rệt giữa đội phần mềm và phòng cấp cứu.' },
        { en: 'retention', ipa: '/rɪˈten.ʃən/', vi: 'tỷ lệ giữ chân nhân sự', example: 'Firms running four-day pilots reported higher staff retention and fewer sick days.', exampleVi: 'Các công ty thử nghiệm 4 ngày/tuần ghi nhận tỷ lệ giữ chân nhân viên cao hơn và ít ngày nghỉ ốm hơn.' },
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn hóa (quy trình, cuộc họp)', example: 'Teams had to streamline unnecessary meetings to fit deliverables into four days.', exampleVi: 'Các nhóm phải tinh gọn các cuộc họp thừa để hoàn thành công việc trong 4 ngày.' },
      ],
      patterns: [
        {
          en: 'Provided that [companies] [streamline meetings], [a shorter week] can boost [retention] without cutting [output].',
          vi: 'Miễn là [công ty] [tinh gọn các cuộc họp], [tuần làm việc ngắn hơn] có thể tăng [giữ chân nhân sự] mà không giảm [sản lượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'feasibility · streamline',
          ipa: '/ˌfiː.zəˈbɪl.ə.t̬i · ˈstriːm.laɪn/',
          tip: { vi: 'Nhấn BIL trong fee-zə-BIL-i-ty.', en: 'Stress BIL in fee-zuh-BIL-uh-tee.' },
          example: 'feasibility · retention · streamline',
        },
      ],
      audioLines: [
        'Recent four-day workweek trials in Europe and Asia challenged the assumption that longer hours equal higher output.',
        'Provided that teams streamline bloated meetings, many offices maintained revenue while boosting staff retention.',
        'However, feasibility looks very different in shift-based sectors such as nursing, logistics, and hospitality.',
        'For those industries, shortening hours without hiring extra staff could intensify burnout.',
        'Consequently, global work reform is unlikely to follow a single one-size-fits-all template.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và chú ý phân biệt ngành văn phòng vs ngành làm theo ca.', en: 'Listen and note the contrast between office and shift-based sectors.' },
        { vi: 'Nói 2 câu đánh giá tính khả thi của tuần 4 ngày ở ngành của bạn.', en: 'Say 2 sentences assessing 4-day week feasibility in your field.' },
      ],
      voicePromptEn: 'Provided that teams streamline meetings, a four-day week boosts retention, though feasibility varies by sector.',
      voicePromptVi: 'Miễn là nhóm tinh gọn cuộc họp, tuần 4 ngày giúp tăng giữ chân nhân sự, dù tính khả thi tùy thuộc từng ngành.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về hợp tác công sở đa văn hóa!', en: 'Day 5: 1-minute talk on thriving in global work cultures!' },
    },
    {
      dayNumber: 5,
      slug: 'global-work-culture-monologue',
      title: { vi: 'Bài nói 1 phút: Hòa nhập văn hóa công sở toàn cầu', en: '1-Minute Talk: Navigating Global Work Cultures' },
      subtitle: { vi: 'at first glance, in practice, similarly, above all', en: 'Deliver a 1-minute B2 talk on cross-cultural collaboration' },
      goal: {
        vi: 'Trình bày bài nói 1 phút tổng hợp thứ bậc, giao tiếp hàm ý/trực tiếp và đo lường hiệu quả.',
        en: 'Deliver a 1-minute talk integrating hierarchy, context styles, and output-based work.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp các khái niệm Tuần 242 thành bài nói 1 phút mạch lạc chuẩn B2.',
        en: 'Day 5 pulls Week 242 together into a cohesive 1-minute B2 talk.',
      },
      vocab: [
        { en: 'psychological safety', ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/', vi: 'sự an toàn tâm lý khi nêu ý kiến', example: 'Psychological safety allows colleagues from any background to raise concerns early.', exampleVi: 'Sự an toàn tâm lý cho phép đồng nghiệp mọi nền văn hóa nêu vấn đề từ sớm.' },
      ],
      patterns: [
        {
          en: 'Above all, [effective global teams] build [psychological safety] alongside [explicit expectations].',
          vi: 'Trên hết, [các nhóm toàn cầu hiệu quả] xây dựng [sự an toàn tâm lý] song song với [kỳ vọng rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'psychological · above all',
          ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl · əˈbʌv ɑːl/',
          tip: { vi: 'Chữ "p" đầu từ "psychological" câm: sai-kờ-LO-ji-kồl.', en: 'The "p" is silent in sy-kuh-LAH-ji-kuhl.' },
          example: 'psychological safety · explicit · consensus',
        },
      ],
      audioLines: [
        'As remote collaboration connects offices across continents, understanding work culture has become an essential professional skill.',
        'At first glance, differences in hierarchy, directness, or consensus-building can feel frustrating.',
        'In practice, what seems like bluntness in one country or hesitation in another usually reflects different norms of respect.',
        'Similarly, moving away from presenteeism toward output-based trust—and respecting the right to disconnect—improves retention worldwide.',
        'Above all, thriving global teams pair explicit written clarity with psychological safety so every voice is heard.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý các từ nối At first glance, In practice, Similarly, Above all.', en: 'Listen and track At first glance, In practice, Similarly, Above all.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'Above all, thriving global teams pair explicit written clarity with psychological safety and cultural adaptability.',
      voicePromptVi: 'Trên hết, các nhóm toàn cầu phát triển mạnh kết hợp sự rõ ràng bằng văn bản với an toàn tâm lý và khả năng thích nghi văn hóa.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 242!', en: 'Day 6: Pronunciation clinic & Week 242 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week242-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Chuẩn hóa phát âm & trả lời nhanh 5 câu hỏi văn hóa công sở', en: 'Polish pronunciation and answer 5 work culture prompts' },
      goal: {
        vi: 'Phát âm chuẩn hierarchy, presenteeism, feasibility và phản xạ 5 câu hỏi B2.',
        en: 'Pronounce hierarchy, presenteeism, and feasibility cleanly and answer 5 B2 prompts.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện các âm dễ nhầm rồi trả lời nhanh 5 câu hỏi về văn hóa làm việc quốc tế.',
        en: 'Today we refine tricky terms before running 5 rapid cross-cultural work questions.',
      },
      vocab: [
        { en: 'alignment', ipa: '/əˈlaɪn.mənt/', vi: 'sự thống nhất, đồng bộ mục tiêu', example: 'Early alignment prevents costly rework across time zones.', exampleVi: 'Sự thống nhất sớm giúp tránh phải làm lại tốn kém giữa các múi giờ.' },
      ],
      patterns: [
        {
          en: 'Rather than assuming [one style is superior], adaptable leaders [clarify norms upfront].',
          vi: 'Thay vì cho rằng [một phong cách vượt trội hơn], lãnh đạo linh hoạt [làm rõ quy ước ngay từ đầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'hierarchy · presenteeism · alignment',
          ipa: '/ˈhaɪ.ɚ.rɑːr.ki · ˌprez.ənˈtiː.ɪ.zəm · əˈlaɪn.mənt/',
          tip: { vi: 'Chữ "g" trong "alignment" câm: ờ-LAIN-mầnt.', en: 'The "g" is silent in alignment: uh-LYNE-muhnt.' },
          example: 'hierarchy · presenteeism · alignment',
        },
      ],
      audioLines: [
        'Consensus takes longer upfront yet speeds up execution.',
        'Measuring output prevents presenteeism and burnout.',
        'Explicit summaries reduce misinterpretation across borders.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với ví dụ cụ thể.', en: 'Complete all 5 Speed Drill questions with concise examples.' },
      ],
      voicePromptEn: 'Rather than assuming one work style is superior, global leaders clarify expectations upfront.',
      voicePromptVi: 'Thay vì cho rằng một phong cách làm việc vượt trội hơn, lãnh đạo toàn cầu làm rõ kỳ vọng ngay từ đầu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hòa giải hiểu nhầm văn hóa cùng Trưởng nhóm Lukas!', en: 'Day 7: Role-play resolving a cross-cultural team clash with Lukas!' },
      speedDrill: [
        {
          id: 'w242-sd1',
          questionEn: 'What is one advantage and one drawback of consensus-based decision-making?',
          questionVi: 'Một ưu điểm và một nhược điểm của việc ra quyết định dựa trên đồng thuận là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'It takes longer upfront, yet once everyone agrees, execution is smoother with less resistance.',
          hintVi: 'Nêu chậm lúc đầu nhưng triển khai mượt hơn.',
        },
        {
          id: 'w242-sd2',
          questionEn: 'Why is presenteeism harmful to company culture?',
          questionVi: 'Tại sao văn hóa presenteeism (ngồi lì văn phòng) lại có hại cho văn hóa công ty?',
          responseSeconds: 6,
          modelAnswerEn: 'Because it rewards visible hours instead of real output, leading to exhaustion and wasted time.',
          hintVi: 'Đối chiếu "visible hours" với "real output".',
        },
        {
          id: 'w242-sd3',
          questionEn: 'How can high-context and low-context colleagues avoid misunderstandings?',
          questionVi: 'Đồng nghiệp ngữ cảnh cao và ngữ cảnh thấp tránh hiểu nhầm bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By respecting tone sensitivity while confirming key decisions in explicit written notes.',
          hintVi: 'Dùng "explicit written notes".',
        },
        {
          id: 'w242-sd4',
          questionEn: 'Why is the four-day workweek harder to implement in some sectors?',
          questionVi: 'Tại sao tuần làm việc 4 ngày khó áp dụng ở một số ngành hơn?',
          responseSeconds: 6,
          modelAnswerEn: 'Shift-based sectors like healthcare or logistics need continuous coverage, so extra staff may be required.',
          hintVi: 'Nhắc đến ngành làm theo ca và nhu cầu trực liên tục.',
        },
        {
          id: 'w242-sd5',
          questionEn: 'How does protecting the right to disconnect benefit employers too?',
          questionVi: 'Bảo vệ quyền ngắt kết nối mang lại lợi ích gì cho chính nhà tuyển dụng?',
          responseSeconds: 6,
          modelAnswerEn: 'Rested employees make fewer mistakes, stay engaged longer, and improve retention.',
          hintVi: 'Dùng "fewer mistakes" và "retention".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week242-roleplay',
      title: { vi: 'Nhập vai: Gỡ rối xung đột văn hóa nhóm quốc tế', en: 'Role-Play: Bridging a Cross-Cultural Team Clash' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Trưởng nhóm Lukas', en: '8-turn team alignment call with Lead Lukas' },
      goal: {
        vi: 'Giải quyết hiểu nhầm giữa phong cách góp ý thẳng thắn và văn hóa giữ hòa khí, đồng thời thống nhất quy tắc làm việc chung.',
        en: 'Resolve friction between direct feedback and harmony-focused norms, and set shared team agreements.',
      },
      intro: {
        vi: 'Nhóm dự án gồm thành viên ở Berlin và Tokyo đang căng thẳng sau một buổi review. Bạn trao đổi với trưởng nhóm Lukas để thiết lập cách phối hợp mới.',
        en: 'Your Berlin and Tokyo teammates felt frustrated after a tense review call. You meet team lead Lukas to design better working norms.',
      },
      vocab: [
        { en: 'working agreement', ipa: '/ˈwɝː.kɪŋ əˈɡriː.mənt/', vi: 'quy ước làm việc chung của nhóm', example: 'A clear working agreement turns unspoken assumptions into shared habits.', exampleVi: 'Một quy ước làm việc rõ ràng biến những giả định ngầm thành thói quen chung.' },
      ],
      patterns: [
        {
          en: 'To bridge [both styles], we can adopt [a working agreement] that pairs [private prep] with [explicit summaries].',
          vi: 'Để nối liền [cả hai phong cách], ta có thể áp dụng [quy ước làm việc] kết hợp [chuẩn bị riêng] với [tóm tắt rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'working agreement · psychological safety',
          ipa: '/ˈwɝː.kɪŋ əˈɡriː.mənt · ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/',
          tip: { vi: 'Giữ giọng điềm tĩnh, trung lập, không phán xét bên nào.', en: 'Keep a neutral, empathetic tone without blaming either side.' },
          example: 'working agreement · psychological safety · consensus',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Yesterday’s review felt tense—our Berlin engineers thought the Tokyo team was too quiet, while Tokyo felt Berlin’s feedback was harsh.' },
        { speaker: 'B', text: 'What looks like harshness or passivity is usually just low-context directness clashing with high-context deference.' },
        { speaker: 'A', text: 'So how do we fix the next review without asking anyone to change their personality?' },
        { speaker: 'B', text: 'Let us create a working agreement: collect written feedback beforehand and confirm decisions with explicit summaries.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Lukas và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Lukas and self-rate.' },
      ],
      voicePromptEn: 'Creating a clear working agreement with explicit summaries and psychological safety helps global teams collaborate smoothly.',
      voicePromptVi: 'Tạo quy ước làm việc rõ ràng với bản tóm tắt minh bạch và sự an toàn tâm lý giúp nhóm toàn cầu phối hợp nhịp nhàng.',
      nextDayTeaser: { vi: 'Tuần 243: Quyền riêng tư vs. Tiện ích đô thị!', en: 'Week 243: Privacy vs. Convenience in Cities!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi điều phối xung đột văn hóa giao tiếp và giờ làm việc với Trưởng nhóm Lukas.', en: 'Resolving cross-cultural team friction with Lead Lukas.' },
        partnerName: 'Lukas',
        learnerRole: 'Điều phối viên dự án toàn cầu (Global Project Coordinator)',
        lines: [
          { speaker: 'partner', en: 'Thanks for hopping on. After yesterday’s review, the Berlin engineers felt Tokyo was overly cautious, while Tokyo felt Berlin’s critique was blunt. What happened?', vi: 'Cảm ơn bạn đã vào họp. Sau buổi review hôm qua, nhóm Berlin thấy Tokyo quá dè dặt, còn Tokyo thấy Berlin góp ý quá thẳng thừng. Chuyện gì đã xảy ra vậy?' },
          { speaker: 'learner', en: 'It is a classic communication clash: what seems like bluntness to a high-context team is often intended as efficient honesty in a low-context one.', vi: 'Đây là va chạm giao tiếp điển hình: điều có vẻ thẳng thừng với nhóm ngữ cảnh cao thường là sự trung thực hiệu quả ở nhóm ngữ cảnh thấp.', hint: { vi: 'Dùng "What seems like...", "high-context", "low-context".', en: 'Use "What seems like...", "high-context", and "low-context".' } },
          { speaker: 'partner', en: 'That makes total sense. Also, the Tokyo team rarely speaks up against senior leads on live calls.', vi: 'Rất hợp lý. Ngoài ra nhóm Tokyo hiếm khi phản bác cấp trên trực tiếp trong cuộc gọi.' },
          { speaker: 'learner', en: 'Whereas flat teams encourage open challenge, deference to hierarchy is common elsewhere—so we should gather anonymous or written input before calls.', vi: 'Trong khi nhóm phẳng khuyến khích phản biện mở, sự tôn trọng thứ bậc phổ biến ở nơi khác—nên ta hãy thu thập ý kiến bằng văn bản trước cuộc gọi.', hint: { vi: 'Dùng "Whereas...", "hierarchy", "deference".', en: 'Use "Whereas...", "hierarchy", and "deference".' } },
          { speaker: 'partner', en: 'Smart idea. One more issue: some folks have been messaging at midnight across time zones, causing stress.', vi: 'Ý hay. Một vấn đề nữa: vài người nhắn tin lúc nửa đêm xuyên múi giờ gây căng thẳng.' },
          { speaker: 'learner', en: 'Let us respect the right to disconnect and measure output rather than desk visibility, so nobody feels pressured by presenteeism.', vi: 'Hãy tôn trọng quyền ngắt kết nối và đo lường kết quả thay vì sự có mặt, để không ai bị áp lực bởi presenteeism.', hint: { vi: 'Dùng "right to disconnect", "output", "presenteeism".', en: 'Mention right to disconnect, output, and presenteeism.' } },
          { speaker: 'partner', en: 'Agreed. How do we make sure both offices stick to these new habits?', vi: 'Đồng ý. Làm sao để cả hai văn phòng giữ đúng các thói quen mới này?' },
          { speaker: 'learner', en: 'We can draft a simple working agreement with explicit written summaries after every meeting and build psychological safety together.', vi: 'Ta có thể soạn một quy ước làm việc đơn giản kèm tóm tắt rõ ràng sau mỗi cuộc họp và cùng xây dựng sự an toàn tâm lý.', hint: { vi: 'Dùng "working agreement", "explicit", "psychological safety".', en: 'Mention working agreement, explicit summaries, and psychological safety.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w242-c1', label: { vi: 'Phân tích văn hóa khách quan chuẩn B2', en: 'Objective B2 cultural analysis' }, description: { vi: 'Dùng chuẩn "What seems like...", "Whereas...", không phán xét thiên vị.', en: 'Used balanced framing without cultural bias.' }, maxPoints: 5 },
        { id: 'w242-c2', label: { vi: 'Từ vựng văn hóa công sở quốc tế', en: 'Global work culture vocabulary' }, description: { vi: 'Vận dụng tự nhiên "high-context", "hierarchy", "presenteeism", "output".', en: 'Applied cross-cultural and workplace terms accurately.' }, maxPoints: 5 },
        { id: 'w242-c3', label: { vi: 'Phát âm & ngữ điệu điều phối', en: 'Pronunciation & mediating tone' }, description: { vi: 'Nhấn chuẩn "hierarchy", "explicit", "psychological".', en: 'Accurate stress and calm, mediating tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_243 = buildWeekLessons({
  weekNumber: 243,
  level: 'Level B1→B2',
  weekTitleVi: 'Quyền riêng tư vs. Tiện ích đô thị',
  weekTitleEn: 'Privacy vs. Convenience in Cities',
  days: [
    {
      dayNumber: 1,
      slug: 'smart-cities-data-tradeoff',
      title: { vi: 'Đô thị thông minh & Sự đánh đổi dữ liệu', en: 'Smart Cities & the Data Trade-Off' },
      subtitle: { vi: 'surveillance, biometric, consent, anonymize, trade-off', en: 'Question what personal data we trade for urban convenience' },
      goal: {
        vi: 'Phân tích sự đánh đổi giữa tiện ích đô thị thông minh (giao thông, thanh toán, an ninh) và quyền riêng tư cá nhân.',
        en: 'Analyze the trade-off between smart-city convenience and personal privacy.',
      },
      intro: {
        vi: 'Tuần 243 bước vào đạo đức công nghệ đô thị: camera thông minh giảm ùn tắc, thẻ một chạm giúp đi tàu nhanh hơn—nhưng dữ liệu di chuyển của bạn thuộc về ai?',
        en: 'Week 243 examines urban tech ethics: smart sensors ease traffic and contactless passes speed up transit—but who owns your movement data?',
      },
      vocab: [
        { en: 'surveillance', ipa: '/sɚˈveɪ.ləns/', vi: 'sự giám sát', example: 'Constant video surveillance may deter street crime yet chill everyday privacy.', exampleVi: 'Giám sát video liên tục có thể răn đe tội phạm đường phố nhưng làm lạnh lẽo quyền riêng tư.' },
        { en: 'biometric', ipa: '/ˌbaɪ.oʊˈmet.rɪk/', vi: 'sinh trắc học (khuôn mặt, vân tay)', example: 'Unlike a password, biometric data cannot be reset if leaked.', exampleVi: 'Khác với mật khẩu, dữ liệu sinh trắc học không thể đặt lại nếu bị rò rỉ.' },
        { en: 'informed consent', ipa: '/ɪnˈfɔːrmd kənˈsent/', vi: 'sự đồng thuận dựa trên thông tin đầy đủ', example: 'True informed consent is impossible when terms are buried in twenty-page legal text.', exampleVi: 'Sự đồng thuận thực chất là bất khả thi khi điều khoản bị chôn vùi trong 20 trang văn bản pháp lý.' },
        { en: 'anonymize', ipa: '/əˈnɑː.nə.maɪz/', vi: 'ẩn danh hóa dữ liệu', example: 'Transit agencies should anonymize commuter tap-in records immediately.', exampleVi: 'Cơ quan giao thông nên ẩn danh hóa dữ liệu quẹt thẻ của hành khách ngay lập tức.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɑːf/', vi: 'sự đánh đổi', example: 'Every smart-city tool involves a trade-off between speed and data exposure.', exampleVi: 'Mọi công cụ đô thị thông minh đều có sự đánh đổi giữa tốc độ và mức độ lộ dữ liệu.' },
      ],
      patterns: [
        {
          en: 'Convenience should not come at the cost of [irreversible biometric exposure].',
          vi: 'Sự tiện lợi không nên đánh đổi bằng [việc lộ dữ liệu sinh trắc học không thể khôi phục].',
        },
        {
          en: 'Only if [urban data] is strictly [anonymized and time-limited] can [public trust] be maintained.',
          vi: 'Chỉ khi [dữ liệu đô thị] được [ẩn danh hóa nghiêm ngặt và giới hạn thời gian] thì [niềm tin công chúng] mới được duy trì.',
          note: { vi: 'Đảo ngữ "Only if ... can ..." nhấn mạnh điều kiện bảo vệ dữ liệu.', en: 'Inversion after "Only if" stresses strict safeguards.' },
        },
      ],
      pronunciation: [
        {
          sound: 'surveillance /sɚˈveɪ.ləns/',
          ipa: '/sɚˈveɪ.ləns/',
          tip: { vi: 'Nhấn âm 2 VAY: sờ-VAY-lầnss.', en: 'Stress VAY: ser-VAY-luhns.' },
          example: 'surveillance · biometric · anonymize',
        },
      ],
      audioLines: [
        'Smart-city sensors can adjust traffic lights in real time and guide ambulances faster through gridlock.',
        'Yet every contactless gate and street camera creates a silent trade-off between convenience and surveillance.',
        'Unlike a stolen credit card, leaked biometric data can never be reissued.',
        'Only if municipal agencies anonymize records immediately and limit retention can public trust survive.',
        'Citizens deserve seamless transit without surrendering their daily movements to permanent tracking.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện phát âm từ "surveillance" và "anonymize".', en: 'Listen and practice pronouncing "surveillance" and "anonymize".' },
        { vi: 'Thu âm 3 câu nêu quan điểm về việc dùng nhận diện khuôn mặt ở ga tàu.', en: 'Record 3 sentences sharing your view on facial recognition in transit.' },
      ],
      voicePromptEn: 'Convenience should not come at the cost of permanent surveillance; urban data must be anonymized immediately.',
      voicePromptVi: 'Sự tiện lợi không nên đánh đổi bằng giám sát vĩnh viễn; dữ liệu đô thị phải được ẩn danh hóa ngay lập tức.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về thanh toán không tiền mặt & quyền ẩn danh!', en: 'Day 2: Listening to a debate on cashless cities and privacy!' },
    },
    {
      dayNumber: 2,
      slug: 'cashless-cities-privacy-debate',
      title: { vi: 'Thành phố không tiền mặt & Quyền riêng tư tài chính', en: 'Cashless Cities & Financial Privacy' },
      subtitle: { vi: 'cashless, digital footprint, exclusion, oversight, opt-out', en: 'Listen to arguments on cashless convenience versus inclusion' },
      goal: {
        vi: 'Nghe hiểu các lập luận về thành phố không tiền mặt: tốc độ giao dịch đối đầu với sự loại trừ và dấu chân số.',
        en: 'Understand arguments weighing cashless speed against financial exclusion and digital footprints.',
      },
      intro: {
        vi: 'Thanh toán QR và ví điện tử cực kỳ tiện lợi, nhưng nếu quán ăn hay xe buýt từ chối tiền mặt hoàn toàn, người cao tuổi và quyền riêng tư chi tiêu sẽ ra sao?',
        en: 'QR codes and mobile wallets are effortless, yet if buses and cafés refuse cash entirely, what happens to seniors and spending privacy?',
      },
      vocab: [
        { en: 'digital footprint', ipa: '/ˈdɪdʒ.ə.t̬əl ˈfʊt.prɪnt/', vi: 'dấu chân dữ liệu số', example: 'A cashless lifestyle leaves a detailed digital footprint of every coffee and trip.', exampleVi: 'Lối sống không tiền mặt để lại dấu chân số chi tiết của từng ly cà phê và chuyến đi.' },
        { en: 'exclusion', ipa: '/ɪkˈskluː.ʒən/', vi: 'sự bị gạt ra ngoài, loại trừ', example: 'Going fully cashless risks financial exclusion for unbanked citizens and seniors.', exampleVi: 'Bỏ tiền mặt hoàn toàn có nguy cơ loại trừ tài chính đối với người chưa có tài khoản và người cao tuổi.' },
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sự giám sát độc lập, kiểm soát', example: 'Data brokers require strict legal oversight so spending histories are not sold.', exampleVi: 'Các đơn vị thu thập dữ liệu cần sự giám sát pháp lý chặt để lịch sử chi tiêu không bị bán.' },
        { en: 'opt-out', ipa: '/ˈɑːpt.aʊt/', vi: 'quyền từ chối tham gia', example: 'Residents should have a clear opt-out option for non-essential smart services.', exampleVi: 'Cư dân nên có lựa chọn từ chối rõ ràng đối với các dịch vụ thông minh không thiết yếu.' },
      ],
      patterns: [
        {
          en: 'Even though [cashless payments] speed up [daily errands], keeping [cash as a backup] prevents [exclusion].',
          vi: 'Dù [thanh toán không tiền mặt] giúp tăng tốc [việc vặt hằng ngày], giữ [tiền mặt làm phương án dự phòng] giúp tránh [sự loại trừ].',
        },
      ],
      pronunciation: [
        {
          sound: 'exclusion · oversight',
          ipa: '/ɪkˈskluː.ʒən · ˈoʊ.vɚ.saɪt/',
          tip: { vi: 'Trong "exclusion", giữ âm /ʒ/ ở cuối: ik-SKLOO-zhần.', en: 'Keep /ʒ/ clear in ik-SKLOO-zhuhn.' },
          example: 'exclusion · oversight · digital footprint',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I barely carry a wallet anymore—paying for metro rides and groceries by phone is so fast.' },
        { speaker: 'B', text: 'It is convenient, though every tap adds to a permanent digital footprint that companies love to profile.' },
        { speaker: 'A', text: 'True, and what happens when the network goes down or someone does not own a smartphone?' },
        { speaker: 'B', text: 'Exactly—going 100 percent cashless risks financial exclusion for seniors and low-income residents.' },
        { speaker: 'A', text: 'So the healthiest city keeps digital speed while protecting cash and strict data oversight?' },
        { speaker: 'B', text: 'Yes—choice and privacy should not disappear just because an app is faster.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi quiz.', en: 'Listen to the conversation and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về lý do nên giữ tiền mặt song song với ví điện tử.', en: 'Say 2 sentences on why cash should remain alongside mobile wallets.' },
      ],
      voicePromptEn: 'Even though cashless apps speed up daily errands, keeping cash as an option prevents exclusion and protects privacy.',
      voicePromptVi: 'Dù ứng dụng không tiền mặt giúp việc vặt nhanh hơn, giữ tiền mặt làm lựa chọn giúp tránh loại trừ và bảo vệ quyền riêng tư.',
      nextDayTeaser: { vi: 'Ngày 3: Camera an ninh, AI nhận diện & Ranh giới pháp lý!', en: 'Day 3: Street cameras, facial recognition & legal limits!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w243d2-q1',
            question: { vi: 'Người B lo ngại điều gì về việc thanh toán hoàn toàn bằng điện thoại?', en: 'What privacy concern does Speaker B raise about phone payments?' },
            options: ['Higher bank fees', 'Every tap adds to a digital footprint used for profiling', 'Slower checkout lines'],
            correctIndex: 1,
            explanation: { vi: 'Mỗi lần chạm đều tạo dấu chân số để doanh nghiệp phân tích hồ sơ.', en: 'Every tap adds to a permanent digital footprint.' },
          },
          {
            id: 'w243d2-q2',
            question: { vi: 'Nhóm nào dễ bị loại trừ nếu thành phố bỏ tiền mặt 100%?', en: 'Who risks financial exclusion in a 100% cashless city?' },
            options: ['Office commuters', 'Seniors and low-income residents without smartphones', 'Tourists with credit cards'],
            correctIndex: 1,
            explanation: { vi: 'Người cao tuổi và cư dân thu nhập thấp không có điện thoại thông minh.', en: 'Seniors and low-income residents.' },
          },
          {
            id: 'w243d2-q3',
            question: { vi: 'Giải pháp cân bằng mà hai người đồng ý là gì?', en: 'What balanced solution do they agree on?' },
            options: ['Banning mobile wallets', 'Keeping digital speed alongside cash and strict data oversight', 'Charging extra for cash'],
            correctIndex: 1,
            explanation: { vi: 'Giữ tốc độ thanh toán số song song với tiền mặt và giám sát dữ liệu chặt chẽ.', en: 'Keeping digital speed while protecting cash and strict data oversight.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'facial-recognition-public-safety',
      title: { vi: 'Nhận diện khuôn mặt & Giới hạn giám sát công cộng', en: 'Facial Recognition & Public Safety Limits' },
      subtitle: { vi: 'facial recognition, false positive, chilling effect, accountability, warrant', en: 'Examine civil liberties risks of automated street tracking' },
      goal: {
        vi: 'Trình bày các rủi ro về sai số thuật toán và hiệu ứng e ngại (chilling effect) của nhận diện khuôn mặt nơi công cộng.',
        en: 'Explain algorithmic error risks and the chilling effect of public facial recognition.',
      },
      intro: {
        vi: 'Công nghệ nhận diện khuôn mặt được quảng bá là giúp tìm người mất tích hoặc tội phạm nhanh hơn. Tuy nhiên, sai số nhận nhầm và cảm giác bị theo dõi liên tục đặt ra câu hỏi đạo đức lớn.',
        en: 'Facial recognition is pitched as a crime-fighting shortcut, yet false positives and constant tracking raise serious civil-liberty questions.',
      },
      vocab: [
        { en: 'false positive', ipa: '/fɑːls ˈpɑː.zə.t̬ɪv/', vi: 'kết quả nhận nhầm (báo dương tính giả)', example: 'A single false positive can lead to an innocent commuter being detained.', exampleVi: 'Chỉ một lần nhận nhầm có thể khiến một hành khách vô tội bị giữ lại thẩm vấn.' },
        { en: 'chilling effect', ipa: '/ˈtʃɪl.ɪŋ ɪˈfekt/', vi: 'hiệu ứng e ngại, tự kiểm duyệt vì sợ bị theo dõi', example: 'Live street tracking creates a chilling effect on peaceful public assembly.', exampleVi: 'Theo dõi trực tiếp trên đường phố tạo hiệu ứng e ngại đối với việc tụ tập ôn hòa.' },
        { en: 'data minimization', ipa: '/ˈdeɪ.t̬ə ˌmɪn.ə.məˈzeɪ.ʃən/', vi: 'nguyên tắc chỉ thu thập dữ liệu tối thiểu cần thiết', example: 'Data minimization requires deleting footage after seventy-two hours if no incident occurs.', exampleVi: 'Nguyên tắc tối thiểu hóa dữ liệu đòi hỏi xóa hình ảnh sau 72 giờ nếu không có sự cố.' },
      ],
      patterns: [
        {
          en: 'Given the risk of [false positives], [automated tracking] should never be used without [human verification and independent oversight].',
          vi: 'Xét nguy cơ [nhận nhầm], [theo dõi tự động] không bao giờ nên dùng mà thiếu [xác minh của con người và giám sát độc lập].',
        },
      ],
      pronunciation: [
        {
          sound: 'minimization · chilling effect',
          ipa: '/ˌmɪn.ə.məˈzeɪ.ʃən · ˈtʃɪl.ɪŋ ɪˈfekt/',
          tip: { vi: 'Nhấn -ZA- trong min-i-mi-ZA-tion.', en: 'Stress -ZA- in min-uh-muh-ZAY-shuhn.' },
          example: 'data minimization · false positive · chilling effect',
        },
      ],
      audioLines: [
        'Proponents argue that facial recognition speeds up security screening in crowded transit hubs.',
        'Yet independent audits show that false positives remain unevenly distributed across age and skin tone.',
        'Beyond technical errors, knowing every plaza is scanned creates a quiet chilling effect on everyday freedom.',
        'That is why privacy advocates call for strict data minimization and judicial warrants before deploying biometric tracking.',
        'Public safety works best when tools earn democratic consent rather than operating in secrecy.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "data minimization" và "chilling effect".', en: 'Listen and practice "data minimization" and "chilling effect".' },
        { vi: 'Nói 2 câu về điều kiện cần có nếu thành phố dùng camera thông minh.', en: 'Say 2 sentences on safeguards needed for smart street cameras.' },
      ],
      voicePromptEn: 'Given the risk of false positives and a chilling effect, biometric tracking requires strict oversight and data minimization.',
      voicePromptVi: 'Xét nguy cơ nhận nhầm và hiệu ứng e ngại, theo dõi sinh trắc học đòi hỏi giám sát chặt và tối thiểu hóa dữ liệu.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết kế công nghệ tôn trọng quyền riêng tư (Privacy by Design)!', en: 'Day 4: Privacy by Design in urban services!' },
    },
    {
      dayNumber: 4,
      slug: 'privacy-by-design-urban-apps',
      title: { vi: 'Bảo mật ngay từ thiết kế (Privacy by Design)', en: 'Privacy by Design in Urban Services' },
      subtitle: { vi: 'privacy by design, encrypt, local processing, transparency, audit', en: 'Explore how cities can innovate without hoarding personal data' },
      goal: {
        vi: 'Trình bày cách công nghệ đô thị có thể vừa tiện lợi vừa bảo vệ dữ liệu nhờ xử lý cục bộ và minh bạch.',
        en: 'Explain how urban tech can deliver convenience while protecting data via local processing and audits.',
      },
      intro: {
        vi: 'Quyền riêng tư và tiện ích không nhất thiết phải loại trừ nhau. Với tư duy "Privacy by Design", thành phố có thể đếm lưu lượng xe mà không cần ghi biển số hay khuôn mặt.',
        en: 'Privacy and convenience need not be opposites. With Privacy by Design, cities can count traffic flow without storing license plates or faces.',
      },
      vocab: [
        { en: 'privacy by design', ipa: '/ˈpraɪ.və.si baɪ dɪˈzaɪn/', vi: 'tích hợp bảo vệ riêng tư ngay từ khâu thiết kế', example: 'Privacy by design builds data protection into software before a single user signs up.', exampleVi: 'Bảo mật ngay từ thiết kế tích hợp lớp bảo vệ dữ liệu vào phần mềm trước khi người dùng đăng ký.' },
        { en: 'encrypt', ipa: '/ɪnˈkrɪpt/', vi: 'mã hóa dữ liệu', example: 'Transit apps must encrypt location logs so third parties cannot reconstruct home addresses.', exampleVi: 'Ứng dụng giao thông phải mã hóa nhật ký vị trí để bên thứ ba không suy ra được địa chỉ nhà.' },
        { en: 'audit', ipa: '/ˈɑː.dɪt/', vi: 'cuộc kiểm tra, đánh giá độc lập', example: 'Annual public audits verify that city vendors actually delete expired data.', exampleVi: 'Các cuộc kiểm toán công khai hằng năm xác minh nhà cung cấp thực sự xóa dữ liệu hết hạn.' },
      ],
      patterns: [
        {
          en: 'It is a false choice to claim we must sacrifice [privacy] for [efficiency], when [privacy by design] delivers both.',
          vi: 'Thật là lựa chọn sai lầm khi cho rằng phải hy sinh [quyền riêng tư] để lấy [hiệu quả], trong khi [bảo mật từ thiết kế] mang lại cả hai.',
        },
      ],
      pronunciation: [
        {
          sound: 'encrypt · audit',
          ipa: '/ɪnˈkrɪpt · ˈɑː.dɪt/',
          tip: { vi: 'Trong "encrypt", nhấn âm 2 KRIPT: in-KRIPT.', en: 'Stress KRIPT in in-KRIPT.' },
          example: 'encrypt · audit · privacy by design',
        },
      ],
      audioLines: [
        'Too often, tech debates present privacy and urban convenience as an unavoidable either-or choice.',
        'In reality, privacy by design proves cities can measure traffic or air quality without identifying individuals.',
        'Sensors can process counts locally, discard raw images instantly, and encrypt any aggregated statistics.',
        'Pairing these technical safeguards with independent annual audits keeps vendors accountable.',
        'When privacy is engineered into the system from day one, citizens do not have to choose between speed and dignity.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "false choice" / "either-or choice".', en: 'Listen and practice "false choice" / "either-or choice".' },
        { vi: 'Nói 2 câu giải thích cách xử lý dữ liệu cục bộ giúp bảo vệ người dân.', en: 'Say 2 sentences explaining how local data processing protects citizens.' },
      ],
      voicePromptEn: 'Claiming we must sacrifice privacy for efficiency is a false choice when privacy by design delivers both.',
      voicePromptVi: 'Cho rằng phải hy sinh quyền riêng tư để lấy hiệu quả là một lựa chọn sai lầm khi bảo mật từ thiết kế mang lại cả hai.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về đạo đức dữ liệu đô thị!', en: 'Day 5: 1-minute talk on urban data ethics!' },
    },
    {
      dayNumber: 5,
      slug: 'urban-privacy-monologue',
      title: { vi: 'Bài nói 1 phút: Thành phố thông minh nhưng an toàn dữ liệu', en: '1-Minute Talk: Smart Without Surveillance' },
      subtitle: { vi: 'at first sight, however, rather than, in conclusion', en: 'Deliver a 1-minute B2 talk on urban privacy safeguards' },
      goal: {
        vi: 'Trình bày bài nói 1 phút về cách xây dựng đô thị thông minh tôn trọng quyền riêng tư và quyền lựa chọn của công dân.',
        en: 'Deliver a 1-minute talk on building smart cities that respect privacy and citizen choice.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ Tuần 243 thành bài nói 1 phút sắc bén, sử dụng cấu trúc đảo ngữ và lập luận phản biện B2.',
        en: 'Day 5 pulls Week 243 into a sharp 1-minute talk using B2 inversion and counter-arguments.',
      },
      vocab: [
        { en: 'accountable', ipa: '/əˈkaʊn.t̬ə.bəl/', vi: 'chịu trách nhiệm giải trình', example: 'Vendors handling municipal data must remain legally accountable to residents.', exampleVi: 'Nhà cung cấp xử lý dữ liệu đô thị phải chịu trách nhiệm pháp lý trước cư dân.' },
      ],
      patterns: [
        {
          en: 'In conclusion, [a truly smart city] uses [technology] to serve [residents], not to turn [public life] into [a database].',
          vi: 'Kết luận lại, [một thành phố thực sự thông minh] dùng [công nghệ] để phục vụ [cư dân], chứ không biến [đời sống công cộng] thành [một kho dữ liệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountable · surveillance',
          ipa: '/əˈkaʊn.t̬ə.bəl · sɚˈveɪ.ləns/',
          tip: { vi: 'Nhấn âm KOUN trong ờ-KOUN-tờ-bồl.', en: 'Stress KOUN in uh-KOUN-tuh-buhl.' },
          example: 'accountable · surveillance · privacy by design',
        },
      ],
      audioLines: [
        'At first sight, smart-city sensors and cashless apps appear to offer effortless urban living.',
        'However, convenience should never come at the cost of permanent surveillance or financial exclusion.',
        'Given the risks of leaked biometric data and false positives, cities must enforce strict data minimization and keep cash options open.',
        'Rather than treating privacy and efficiency as opposites, privacy by design—with local processing, encryption, and public audits—delivers both.',
        'In conclusion, a truly smart city uses technology to serve residents, not to turn daily public life into a permanent database.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý nhịp nhấn ở câu kết.', en: 'Listen to the model talk and note the closing emphasis.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'In conclusion, a truly smart city uses privacy by design to serve residents rather than turning public life into a database.',
      voicePromptVi: 'Kết luận lại, thành phố thực sự thông minh dùng bảo mật từ thiết kế để phục vụ cư dân thay vì biến đời sống công cộng thành kho dữ liệu.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 243!', en: 'Day 6: Pronunciation clinic & Week 243 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week243-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Luyện phát âm & trả lời nhanh 5 câu hỏi về quyền riêng tư', en: 'Polish pronunciation and answer 5 urban privacy prompts' },
      goal: {
        vi: 'Phát âm chuẩn surveillance, biometric, anonymize và phản xạ 5 câu hỏi B2.',
        en: 'Pronounce surveillance, biometric, and anonymize cleanly and answer 5 B2 prompts.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện phát âm chuẩn các từ khóa bảo mật rồi bước vào 5 câu Speed Drill.',
        en: 'Today we polish privacy terminology before running 5 rapid B2 questions.',
      },
      vocab: [
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp bảo vệ', example: 'Legal safeguards must keep pace with new tracking software.', exampleVi: 'Các biện pháp bảo vệ pháp lý phải theo kịp phần mềm theo dõi mới.' },
      ],
      patterns: [
        {
          en: 'Without [clear safeguards], [convenient tools] can easily drift into [routine surveillance].',
          vi: 'Nếu thiếu [biện pháp bảo vệ rõ ràng], [công cụ tiện lợi] dễ trượt sang [giám sát thường xuyên].',
        },
      ],
      pronunciation: [
        {
          sound: 'anonymize · biometric · surveillance',
          ipa: '/əˈnɑː.nə.maɪz · ˌbaɪ.oʊˈmet.rɪk · sɚˈveɪ.ləns/',
          tip: { vi: 'Trong "anonymize", nhấn âm 2 NA: ờ-NA-nờ-maiz.', en: 'Stress NA in uh-NAH-nuh-myz.' },
          example: 'anonymize · biometric · surveillance',
        },
      ],
      audioLines: [
        'Biometric data cannot be reset once leaked.',
        'Data minimization limits how long city footage is stored.',
        'Independent audits keep smart-city vendors accountable.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với lập luận rõ ràng.', en: 'Complete all 5 Speed Drill questions clearly.' },
      ],
      voicePromptEn: 'Without clear safeguards and independent audits, convenient smart-city tools can drift into routine surveillance.',
      voicePromptVi: 'Nếu thiếu biện pháp bảo vệ rõ ràng và kiểm toán độc lập, công cụ tiện ích dễ trượt sang giám sát thường xuyên.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp thẩm định dự án Smart City cùng Giám đốc công nghệ Priya!', en: 'Day 7: Role-play a smart-city privacy review with CTO Priya!' },
      speedDrill: [
        {
          id: 'w243-sd1',
          questionEn: 'Why is leaked biometric data more dangerous than a stolen password?',
          questionVi: 'Tại sao dữ liệu sinh trắc học bị rò rỉ nguy hiểm hơn mật khẩu bị đánh cắp?',
          responseSeconds: 6,
          modelAnswerEn: 'Because unlike a password or credit card, you cannot change or reset your face or fingerprints.',
          hintVi: 'Nhấn mạnh việc không thể đặt lại hay thay đổi đặc điểm sinh học.',
        },
        {
          id: 'w243-sd2',
          questionEn: 'What is one downside of a 100% cashless city?',
          questionVi: 'Một mặt trái của thành phố không tiền mặt 100% là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'It leaves a permanent digital footprint and risks excluding seniors or unbanked residents.',
          hintVi: 'Dùng "digital footprint" và "excluding seniors".',
        },
        {
          id: 'w243-sd3',
          questionEn: 'What does "data minimization" mean in practice?',
          questionVi: '"Tối thiểu hóa dữ liệu" có nghĩa là gì trong thực tế?',
          responseSeconds: 6,
          modelAnswerEn: 'Collecting only what is strictly needed, anonymizing it, and deleting records promptly.',
          hintVi: 'Nêu thu thập tối thiểu, ẩn danh và xóa đúng hạn.',
        },
        {
          id: 'w243-sd4',
          questionEn: 'How does "privacy by design" solve the privacy-versus-convenience dilemma?',
          questionVi: '"Bảo mật từ thiết kế" giải quyết thế khó giữa riêng tư và tiện ích thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By processing counts locally and encrypting data from day one so services work without tracking individuals.',
          hintVi: 'Dùng "local processing" và "encrypting".',
        },
        {
          id: 'w243-sd5',
          questionEn: 'Why do privacy advocates warn against live facial recognition in public plazas?',
          questionVi: 'Tại sao các nhà bảo vệ quyền riêng tư cảnh báo về nhận diện khuôn mặt trực tiếp ở quảng trường?',
          responseSeconds: 6,
          modelAnswerEn: 'Because false positives can harm innocent people and constant scanning creates a chilling effect.',
          hintVi: 'Dùng "false positives" và "chilling effect".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week243-roleplay',
      title: { vi: 'Nhập vai: Thẩm định quyền riêng tư Đô thị thông minh', en: 'Role-Play: Smart-City Privacy Review' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc Công nghệ Priya', en: '8-turn tech ethics review with City CTO Priya' },
      goal: {
        vi: 'Đề xuất các biện pháp bảo vệ dữ liệu sinh trắc học, duy trì lựa chọn tiền mặt và kiểm toán độc lập cho dự án đô thị thông minh.',
        en: 'Negotiate biometric limits, cash backup options, and independent audits for a smart-city rollout.',
      },
      intro: {
        vi: 'Thành phố sắp triển khai hệ thống cổng tàu điện tự động bằng khuôn mặt và ví điện tử. Bạn là thành viên hội đồng đạo đức dữ liệu trao đổi với Giám đốc Công nghệ Priya.',
        en: 'The city plans to launch facial-scan metro gates and cashless transit. You sit on the data ethics board reviewing the plan with CTO Priya.',
      },
      vocab: [
        { en: 'opt-in', ipa: '/ˈɑːpt.ɪn/', vi: 'chỉ áp dụng khi người dùng chủ động đồng ý tham gia', example: 'Biometric gates should strictly be an optional opt-in feature.', exampleVi: 'Cổng sinh trắc học chỉ nên là tính năng tùy chọn khi người dùng chủ động đồng ý.' },
      ],
      patterns: [
        {
          en: 'Only if [biometric scans] remain strictly [opt-in and anonymized] can we avoid [erosion of public trust].',
          vi: 'Chỉ khi [quét sinh trắc học] hoàn toàn [tùy chọn và ẩn danh] thì ta mới tránh được [xói mòn niềm tin công chúng].',
        },
      ],
      pronunciation: [
        {
          sound: 'opt-in · independent audit',
          ipa: '/ˈɑːpt.ɪn · ˌɪn.dɪˈpen.dənt ˈɑː.dɪt/',
          tip: { vi: 'Giữ giọng hợp tác nhưng dứt khoát về ranh giới dữ liệu.', en: 'Keep a constructive yet firm tone on data boundaries.' },
          example: 'opt-in · independent audit · data minimization',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our new facial-scan metro gates cut boarding time in half during pilot tests. Ready to make them standard?' },
        { speaker: 'B', text: 'Convenience should not come at the cost of biometric exposure—we recommend keeping them strictly opt-in alongside regular cards.' },
        { speaker: 'A', text: 'Fair enough. What about our plan to remove cash ticket machines?' },
        { speaker: 'B', text: 'Going 100 percent cashless risks excluding seniors, so keeping a cash option plus annual audits protects everyone.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Priya và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Priya and self-rate.' },
      ],
      voicePromptEn: 'Only if biometric transit remains strictly opt-in, encrypted, and independently audited can public trust be maintained.',
      voicePromptVi: 'Chỉ khi giao thông sinh trắc học hoàn toàn tùy chọn, được mã hóa và kiểm toán độc lập thì niềm tin công chúng mới được duy trì.',
      nextDayTeaser: { vi: 'Tuần 244: Tài trợ nghệ thuật & Bảo tồn di sản!', en: 'Week 244: Arts Funding & Cultural Preservation!' },
      rolePlay: {
        scenario: { vi: 'Thẩm định kế hoạch cổng tàu sinh trắc học và thanh toán không tiền mặt cùng CTO Priya.', en: 'Reviewing smart-city transit gates and cashless plans with CTO Priya.' },
        partnerName: 'Priya',
        learnerRole: 'Thành viên Hội đồng Đạo đức Dữ liệu (Data Ethics Advisor)',
        lines: [
          { speaker: 'partner', en: 'Thanks for reviewing our smart-transit proposal. Our facial-scan gates cut boarding time by forty percent. Should we roll them out citywide?', vi: 'Cảm ơn bạn đã xem đề xuất giao thông thông minh. Cổng quét khuôn mặt giảm 40% thời gian lên tàu. Ta có nên triển khai toàn thành phố không?' },
          { speaker: 'learner', en: 'Speed is helpful, yet convenience should not come at the cost of biometric exposure—leaked facial data can never be reset like a password.', vi: 'Tốc độ rất hữu ích, nhưng tiện lợi không nên đánh đổi bằng lộ dữ liệu sinh trắc học—dữ liệu khuôn mặt bị lộ không thể đặt lại như mật khẩu.', hint: { vi: 'Dùng "convenience should not come at the cost of..." và "biometric".', en: 'Use "convenience should not come at the cost of..." and "biometric".' } },
          { speaker: 'partner', en: 'Good point. Would it help if we made facial scans strictly opt-in alongside standard tap cards?', vi: 'Ý xác đáng. Nếu chúng tôi để quét khuôn mặt hoàn toàn tùy chọn (opt-in) song song với thẻ chạm thông thường thì sao?' },
          { speaker: 'learner', en: 'Yes—only if the system is opt-in, applies data minimization, and anonymizes travel logs immediately can we prevent a surveillance chilling effect.', vi: 'Được—chỉ khi hệ thống là tùy chọn, áp dụng tối thiểu hóa dữ liệu và ẩn danh hóa nhật ký đi lại ngay lập tức thì ta mới tránh được hiệu ứng e ngại.', hint: { vi: 'Dùng "Only if...", "data minimization", "anonymizes", "chilling effect".', en: 'Use "Only if...", "data minimization", "anonymizes", and "chilling effect".' } },
          { speaker: 'partner', en: 'Makes sense. We also hoped to phase out cash ticket booths to save maintenance costs.', vi: 'Hợp lý. Chúng tôi cũng định bỏ dần quầy vé tiền mặt để tiết kiệm chi phí bảo trì.' },
          { speaker: 'learner', en: 'Even though cashless apps are convenient, removing cash completely risks financial exclusion for seniors and leaves an unwanted digital footprint.', vi: 'Dù ứng dụng không tiền mặt tiện lợi, bỏ tiền mặt hoàn toàn có nguy cơ loại trừ người cao tuổi và để lại dấu chân số không mong muốn.', hint: { vi: 'Dùng "Even though...", "financial exclusion", "digital footprint".', en: 'Use "Even though...", "financial exclusion", and "digital footprint".' } },
          { speaker: 'partner', en: 'Alright, we will keep cash kiosks at major hubs. How do we prove to residents that vendors actually delete old data?', vi: 'Được, chúng tôi sẽ giữ ki-ốt tiền mặt ở các ga chính. Làm sao chứng minh với cư dân rằng nhà cung cấp thực sự xóa dữ liệu cũ?' },
          { speaker: 'learner', en: 'By engineering privacy by design from day one, encrypting logs locally, and publishing independent annual audits.', vi: 'Bằng cách tích hợp bảo mật từ thiết kế ngay từ đầu, mã hóa nhật ký cục bộ và công bố các cuộc kiểm toán độc lập hằng năm.', hint: { vi: 'Dùng "privacy by design", "encrypting", "independent annual audits".', en: 'Mention privacy by design, encryption, and annual audits.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w243-c1', label: { vi: 'Cấu trúc điều kiện & nhượng bộ B2', en: 'B2 conditional & concession control' }, description: { vi: 'Dùng chuẩn "Only if ... can we ...", "Even though...", "Given...".', en: 'Used inversion and concession naturally.' }, maxPoints: 5 },
        { id: 'w243-c2', label: { vi: 'Từ vựng quyền riêng tư & công nghệ', en: 'Privacy & smart-city vocabulary' }, description: { vi: 'Vận dụng chính xác "biometric", "anonymize", "data minimization", "privacy by design".', en: 'Applied data ethics terms accurately.' }, maxPoints: 5 },
        { id: 'w243-c3', label: { vi: 'Phát âm & giọng điệu thẩm định', en: 'Pronunciation & advisory tone' }, description: { vi: 'Nhấn chuẩn "surveillance", "biometric", "anonymize".', en: 'Accurate word stress and balanced advisory tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_244 = buildWeekLessons({
  weekNumber: 244,
  level: 'Level B1→B2',
  weekTitleVi: 'Tài trợ nghệ thuật & Bảo tồn di sản',
  weekTitleEn: 'Arts Funding & Cultural Preservation',
  days: [
    {
      dayNumber: 1,
      slug: 'public-arts-funding-debate',
      title: { vi: 'Ngân sách công cho nghệ thuật: Xa xỉ hay Thiết yếu?', en: 'Public Arts Funding: Luxury or Civic Need?' },
      subtitle: { vi: 'subsidize, cultural heritage, intangible, taxpayer, enrich', en: 'Debate whether governments should fund the arts amid tight budgets' },
      goal: {
        vi: 'Trình bày lập luận hai chiều về việc nhà nước tài trợ bảo tàng, nhà hát và nghệ thuật truyền thống.',
        en: 'Present two-sided arguments on public subsidies for museums, theaters, and heritage.',
      },
      intro: {
        vi: 'Tuần 244 bàn về giá trị văn hóa: khi thành phố còn thiếu bệnh viện hay trường học, liệu chi tiền công cho bảo tàng và dàn nhạc có hợp lý không?',
        en: 'Week 244 asks a classic civic question: when cities need clinics and schools, is public money for museums and orchestras justified?',
      },
      vocab: [
        { en: 'cultural heritage', ipa: '/ˈkʌl.tʃɚ.əl ˈher.ɪ.t̬ɪdʒ/', vi: 'di sản văn hóa', example: 'Preserving cultural heritage connects younger generations to local memory.', exampleVi: 'Bảo tồn di sản văn hóa kết nối thế hệ trẻ với ký ức địa phương.' },
        { en: 'intangible', ipa: '/ɪnˈtæn.dʒə.bəl/', vi: 'phi vật thể, khó đo đếm bằng tiền', example: 'Folk music and craft traditions are priceless forms of intangible heritage.', exampleVi: 'Âm nhạc dân gian và nghề thủ công là những dạng di sản phi vật thể vô giá.' },
        { en: 'enrich', ipa: '/ɪnˈrɪtʃ/', vi: 'làm phong phú thêm', example: 'Free community concerts enrich civic life far beyond ticket sales.', exampleVi: 'Các buổi hòa nhạc cộng đồng miễn phí làm phong phú đời sống công dân vượt xa doanh thu vé.' },
        { en: 'elitist', ipa: '/iˈliː.t̬ɪst/', vi: 'mang tính tinh hoa, xa rời số đông', example: 'Critics warn that opera subsidies can feel elitist if tickets remain unaffordable.', exampleVi: 'Người phản biện cảnh báo trợ cấp cho opera có thể mang tính tinh hoa nếu giá vé vẫn quá cao.' },
        { en: 'economic multiplier', ipa: '/ˌek.əˈnɑː.mɪk ˈmʌl.tə.plaɪ.ɚ/', vi: 'hệ số nhân kinh tế (tạo doanh thu lan tỏa)', example: 'Cultural festivals create an economic multiplier for nearby cafés and hotels.', exampleVi: 'Lễ hội văn hóa tạo hiệu ứng lan tỏa kinh tế cho quán xá và khách sạn lân cận.' },
      ],
      patterns: [
        {
          en: 'Critics contend that [arts subsidies] are [a luxury], yet defenders counter that [culture generates both social cohesion and tourism].',
          vi: 'Người phản biện cho rằng [trợ cấp nghệ thuật] là [xa xỉ], nhưng người ủng hộ đáp lại rằng [văn hóa tạo ra cả gắn kết xã hội lẫn du lịch].',
        },
        {
          en: 'Were [public arts] left solely to [market forces], [experimental and traditional forms] might vanish.',
          vi: 'Nếu [nghệ thuật công cộng] bị phó mặc hoàn toàn cho [quy luật thị trường], [các loại hình thử nghiệm và truyền thống] có thể biến mất.',
        },
      ],
      pronunciation: [
        {
          sound: 'heritage · intangible',
          ipa: '/ˈher.ɪ.t̬ɪdʒ · ɪnˈtæn.dʒə.bəl/',
          tip: { vi: 'Trong "intangible", nhấn âm 2 TAN: in-TAN-jờ-bồl.', en: 'Stress TAN in in-TAN-juh-buhl.' },
          example: 'cultural heritage · intangible · elitist',
        },
      ],
      audioLines: [
        'Whenever city budgets tighten, arts grants are often dismissed as an optional luxury.',
        'Critics contend that taxpayers should not subsidize galleries or symphonies when infrastructure needs repair.',
        'Yet defenders counter that cultural festivals act as an economic multiplier for local neighborhoods.',
        'More importantly, were culture left solely to commercial forces, subtle folk crafts and intangible heritage would struggle to survive.',
        'The real challenge is ensuring funded institutions stay welcoming rather than elitist.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cấu trúc đối đáp "Critics contend that..., yet defenders counter that...".', en: 'Listen and practice "Critics contend that..., yet defenders counter that...".' },
        { vi: 'Thu âm 3 câu nêu quan điểm của bạn về việc miễn phí vé bảo tàng cho học sinh.', en: 'Record 3 sentences on free museum admission for students.' },
      ],
      voicePromptEn: 'Were cultural heritage left solely to market forces, many traditional arts would vanish despite enriching civic life.',
      voicePromptVi: 'Nếu di sản văn hóa bị phó mặc hoàn toàn cho thị trường, nhiều loại hình nghệ thuật truyền thống sẽ biến mất dù làm phong phú đời sống.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về bảo tồn phố cổ hay hiện đại hóa!', en: 'Day 2: Listening to a debate on preserving historic districts vs. modernizing!' },
    },
    {
      dayNumber: 2,
      slug: 'preserving-historic-districts',
      title: { vi: 'Bảo tồn phố cổ & Áp lực hiện đại hóa', en: 'Preserving Historic Districts vs. Modernizing' },
      subtitle: { vi: 'landmark, façade, adaptive reuse, authentic, tourist trap', en: 'Listen to how cities balance heritage preservation with housing needs' },
      goal: {
        vi: 'Nghe hiểu khái niệm "adaptive reuse" (tái sử dụng thích ứng) để vừa giữ di sản vừa phục vụ đời sống hiện đại.',
        en: 'Understand adaptive reuse as a middle ground between freezing old buildings and demolishing them.',
      },
      intro: {
        vi: 'Giữ nguyên mọi ngôi nhà cổ khiến chi phí bảo trì đắt đỏ và biến khu phố thành "bảo tàng sống" thiếu người ở. Hôm nay hai diễn giả bàn về giải pháp tái sử dụng thích ứng.',
        en: 'Freezing every old building is costly and can turn neighborhoods into lifeless museums. Listen to two speakers discuss adaptive reuse.',
      },
      vocab: [
        { en: 'adaptive reuse', ipa: '/əˈdæp.tɪv ˌriːˈjuːs/', vi: 'tái sử dụng thích ứng công trình cũ cho mục đích mới', example: 'Adaptive reuse turned the nineteenth-century textile mill into public studios and apartments.', exampleVi: 'Tái sử dụng thích ứng đã biến nhà máy dệt thế kỷ 19 thành xưởng sáng tạo và căn hộ.' },
        { en: 'landmark', ipa: '/ˈlænd.mɑːrk/', vi: 'công trình mang tính biểu tượng lịch sử', example: 'Protecting local landmarks gives each city a recognizable identity.', exampleVi: 'Bảo vệ các công trình biểu tượng mang lại bản sắc riêng dễ nhận diện cho mỗi thành phố.' },
        { en: 'authentic', ipa: '/ɑːˈθen.t̬ɪk/', vi: 'chân thực, nguyên bản', example: 'Residents want authentic neighborhood life rather than staged souvenir shops.', exampleVi: 'Cư dân muốn đời sống khu phố chân thực thay vì những cửa hàng lưu niệm dàn dựng.' },
        { en: 'tourist trap', ipa: '/ˈtʊr.ɪst træp/', vi: 'điểm du lịch thương mại hóa quá mức', example: 'Without local bakeries and clinics, historic streets quickly turn into tourist traps.', exampleVi: 'Nếu thiếu tiệm bánh và phòng khám địa phương, phố cổ nhanh chóng biến thành bẫy du lịch.' },
      ],
      patterns: [
        {
          en: 'Rather than [demolishing landmarks] or [freezing them in time], [adaptive reuse] keeps [heritage] functional.',
          vi: 'Thay vì [phá bỏ công trình biểu tượng] hoặc [đóng băng chúng theo thời gian], [tái sử dụng thích ứng] giúp [di sản] tiếp tục hữu dụng.',
        },
      ],
      pronunciation: [
        {
          sound: 'authentic · adaptive',
          ipa: '/ɑːˈθen.t̬ɪk · əˈdæp.tɪv/',
          tip: { vi: 'Trong "authentic", nhấn âm 2 THEN: o-THEN-tik.', en: 'Stress THEN in aw-THEN-tik.' },
          example: 'authentic · adaptive reuse · landmark',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our old riverfront warehouses are crumbling, yet preservationists oppose tearing them down for modern housing.' },
        { speaker: 'B', text: 'I get both sides. Losing historic landmarks erases local identity, yet freezing buildings as empty museums helps nobody.' },
        { speaker: 'A', text: 'Is there a middle ground between demolition and strict preservation?' },
        { speaker: 'B', text: 'Adaptive reuse—keeping the historic brick façade while upgrading the interior for libraries, workshops, and apartments.' },
        { speaker: 'A', text: 'That avoids turning the district into an artificial tourist trap too.' },
        { speaker: 'B', text: 'Exactly—heritage stays authentic when ordinary residents actually use it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu mô tả một công trình cũ được tái sử dụng sáng tạo mà bạn biết.', en: 'Say 2 sentences describing a creative adaptive reuse example.' },
      ],
      voicePromptEn: 'Rather than demolishing historic landmarks or freezing them, adaptive reuse keeps heritage authentic and useful.',
      voicePromptVi: 'Thay vì phá bỏ hay đóng băng công trình lịch sử, tái sử dụng thích ứng giữ cho di sản vừa chân thực vừa hữu dụng.',
      nextDayTeaser: { vi: 'Ngày 3: Số hóa di sản & Tranh luận hoàn trả hiện vật bảo tàng!', en: 'Day 3: Digitizing heritage & museum repatriation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w244d2-q1',
            question: { vi: 'Cuộc tranh luận ban đầu xoay quanh công trình nào?', en: 'Which buildings are at the center of the debate?' },
            options: ['Modern office towers', 'Crumbling riverfront warehouses', 'Suburban train stations'],
            correctIndex: 1,
            explanation: { vi: 'Các nhà kho cũ ven sông đang xuống cấp.', en: 'Old riverfront warehouses.' },
          },
          {
            id: 'w244d2-q2',
            question: { vi: 'Tái sử dụng thích ứng (adaptive reuse) hoạt động như thế nào?', en: 'How does adaptive reuse work according to Speaker B?' },
            options: ['Keeping the historic façade while upgrading interiors for modern use', 'Building an exact plastic replica', 'Charging tourists to enter empty halls'],
            correctIndex: 0,
            explanation: { vi: 'Giữ mặt tiền gạch lịch sử và nâng cấp bên trong cho thư viện, xưởng và căn hộ.', en: 'Keeping the historic façade while upgrading interiors for libraries, workshops, and apartments.' },
          },
          {
            id: 'w244d2-q3',
            question: { vi: 'Theo người B, khi nào di sản giữ được sự chân thực (authentic)?', en: 'When does heritage stay authentic according to Speaker B?' },
            options: ['When ordinary residents actually use it', 'When cars are banned', 'When souvenirs are sold'],
            correctIndex: 0,
            explanation: { vi: 'Khi cư dân bình thường thực sự sử dụng không gian đó hằng ngày.', en: 'When ordinary residents actually use it.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'digital-archives-repatriation',
      title: { vi: 'Lưu trữ số hóa & Đạo đức bảo tàng', en: 'Digital Archives & Museum Ethics' },
      subtitle: { vi: 'archive, artifact, repatriation, custodian, open-access', en: 'Explore digital preservation and returning cultural artifacts' },
      goal: {
        vi: 'Thảo luận vai trò của lưu trữ số mở và vấn đề đạo đức trong việc hoàn trả hiện vật lịch sử.',
        en: 'Discuss open-access digital archives and the ethics of artifact repatriation.',
      },
      intro: {
        vi: 'Công nghệ quét 3D giúp ai cũng có thể chiêm ngưỡng cổ vật từ xa, nhưng bản sao số có thay thế được việc hoàn trả hiện vật gốc về nơi xuất xứ không?',
        en: '3D scanning lets anyone view ancient artifacts online, yet can digital replicas replace returning originals to their communities of origin?',
      },
      vocab: [
        { en: 'artifact', ipa: '/ˈɑːr.t̬ə.fækt/', vi: 'hiện vật khảo cổ, di vật văn hóa', example: 'Museums are reassessing how nineteenth-century artifacts were acquired.', exampleVi: 'Các bảo tàng đang đánh giá lại cách những hiện vật thế kỷ 19 được thu thập.' },
        { en: 'repatriation', ipa: '/ˌriː.pæ.triˈeɪ.ʃən/', vi: 'sự hoàn trả về nước xuất xứ', example: 'Cultural repatriation restores living heritage to the communities that created it.', exampleVi: 'Việc hoàn trả di sản văn hóa trả lại di sản sống cho cộng đồng đã tạo ra nó.' },
        { en: 'open-access', ipa: '/ˌoʊ.pənˈæk.ses/', vi: 'truy cập mở miễn phí', example: 'Open-access digital archives preserve endangered manuscripts for global researchers.', exampleVi: 'Kho lưu trữ số truy cập mở bảo tồn bản thảo quý hiếm cho nhà nghiên cứu toàn cầu.' },
        { en: 'custodian', ipa: '/kʌsˈtoʊ.di.ən/', vi: 'người trông giữ, bảo quản có trách nhiệm', example: 'Museums increasingly view themselves as temporary custodians rather than permanent owners.', exampleVi: 'Các bảo tàng ngày càng tự xem mình là người trông giữ tạm thời thay vì chủ sở hữu vĩnh viễn.' },
      ],
      patterns: [
        {
          en: 'While [digital archives] democratize [access to fragile manuscripts], they cannot substitute for [ethical repatriation].',
          vi: 'Dù [kho lưu trữ số] dân chủ hóa [quyền tiếp cận bản thảo mong manh], chúng không thể thay thế [việc hoàn trả có đạo đức].',
        },
      ],
      pronunciation: [
        {
          sound: 'artifact · repatriation',
          ipa: '/ˈɑːr.t̬ə.fækt · ˌriː.pæ.triˈeɪ.ʃən/',
          tip: { vi: 'Trong "artifact", nhấn âm đầu AR: AR-tờ-fakt.', en: 'Stress AR in AR-tuh-fakt.' },
          example: 'artifact · repatriation · custodian',
        },
      ],
      audioLines: [
        'High-resolution 3D scanning and open-access archives protect fragile artifacts from physical wear and disasters.',
        'Students anywhere in the world can now study rare textiles or manuscripts online for free.',
        'While digital preservation expands access, it cannot replace honest dialogue about cultural repatriation.',
        'Many institutions are shifting from acting as permanent owners to serving as collaborative custodians.',
        'Sharing both physical heritage and digital knowledge builds deeper respect between cultures.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cặp từ "custodian" và "repatriation".', en: 'Listen and practice "custodian" and "repatriation".' },
        { vi: 'Nói 2 câu về lợi ích của kho lưu trữ số truy cập mở.', en: 'Say 2 sentences on the value of open-access digital archives.' },
      ],
      voicePromptEn: 'While open-access digital archives protect fragile works, museums must also act as ethical custodians.',
      voicePromptVi: 'Dù kho lưu trữ số mở bảo vệ tác phẩm mong manh, bảo tàng cũng phải đóng vai trò người trông giữ có đạo đức.',
      nextDayTeaser: { vi: 'Ngày 4: Nghệ thuật đường phố, Nghệ sĩ địa phương & Tài trợ cộng đồng!', en: 'Day 4: Local artists, street murals & community grants!' },
    },
    {
      dayNumber: 4,
      slug: 'grassroots-arts-accessibility',
      title: { vi: 'Nghệ thuật cộng đồng & Tiếp cận văn hóa bình đẳng', en: 'Grassroots Arts & Cultural Access' },
      subtitle: { vi: 'grassroots, grant, mural, accessibility, patronage', en: 'Compare blockbuster flagship venues with neighborhood arts programs' },
      goal: {
        vi: 'So sánh việc đầu tư vào công trình biểu tượng lớn với tài trợ cho nghệ sĩ cộng đồng và giáo dục nghệ thuật.',
        en: 'Compare flagship cultural venues with grassroots arts grants and youth programs.',
      },
      intro: {
        vi: 'Thay vì dồn toàn bộ ngân sách cho một nhà hát lớn ở trung tâm, nhiều thành phố chia nhỏ quỹ cho các lớp nhạc, tranh tường và sân khấu khu dân cư.',
        en: 'Instead of pouring every grant into one downtown flagship hall, many cities fund neighborhood murals, youth bands, and local stages.',
      },
      vocab: [
        { en: 'grassroots', ipa: '/ˈɡræs.ruːts/', vi: 'từ cơ sở, xuất phát từ cộng đồng', example: 'Grassroots arts collectives often reflect neighborhood voices better than big institutions.', exampleVi: 'Các nhóm nghệ thuật cơ sở thường phản ánh tiếng nói khu phố tốt hơn các tổ chức lớn.' },
        { en: 'grant', ipa: '/ɡrænt/', vi: 'khoản tài trợ không hoàn lại', example: 'Small municipal grants help emerging artists test bold community projects.', exampleVi: 'Các khoản tài trợ nhỏ của thành phố giúp nghệ sĩ trẻ thử nghiệm dự án cộng đồng táo bạo.' },
        { en: 'patronage', ipa: '/ˈpæ.trə.nɪdʒ/', vi: 'sự bảo trợ (nghệ thuật)', example: 'Corporate patronage helps fund exhibitions, provided sponsors do not censor artists.', exampleVi: 'Bảo trợ doanh nghiệp giúp tài trợ triển lãm, miễn là nhà tài trợ không kiểm duyệt nghệ sĩ.' },
      ],
      patterns: [
        {
          en: 'Balanced cultural policy invests not only in [flagship museums], but also in [grassroots community grants].',
          vi: 'Chính sách văn hóa cân bằng đầu tư không chỉ vào [bảo tàng lớn] mà còn vào [các khoản tài trợ cộng đồng cơ sở].',
        },
      ],
      pronunciation: [
        {
          sound: 'grassroots · patronage',
          ipa: '/ˈɡræs.ruːts · ˈpæ.trə.nɪdʒ/',
          tip: { vi: 'Trong "patronage", nhấn âm đầu PA: PA-trờ-nij.', en: 'Stress PA in PA-truh-nij.' },
          example: 'grassroots · patronage · grant',
        },
      ],
      audioLines: [
        'Flagship opera houses draw international headlines, yet everyday creativity often begins on neighborhood streets.',
        'When cities distribute small grants to grassroots collectives, local musicians and muralists can thrive outside expensive downtowns.',
        'Free after-school arts programs also give teenagers constructive outlets and confidence.',
        'Meanwhile, corporate patronage can supplement public budgets, provided artistic freedom remains protected.',
        'Ultimately, culture feels most alive when residents are creators rather than merely ticket buyers.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "grassroots collectives".', en: 'Listen and practice "grassroots collectives".' },
        { vi: 'Nói 2 câu về lợi ích của chương trình nghệ thuật miễn phí cho thanh thiếu niên.', en: 'Say 2 sentences on free community arts programs for youth.' },
      ],
      voicePromptEn: 'Balanced cultural policy supports both flagship landmarks and grassroots community grants.',
      voicePromptVi: 'Chính sách văn hóa cân bằng hỗ trợ cả công trình biểu tượng lẫn các khoản tài trợ cộng đồng cơ sở.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về bảo tồn di sản và đầu tư nghệ thuật!', en: 'Day 5: 1-minute talk on arts funding and heritage!' },
    },
    {
      dayNumber: 5,
      slug: 'arts-heritage-monologue',
      title: { vi: 'Bài nói 1 phút: Đầu tư văn hóa cho tương lai', en: '1-Minute Talk: Why Culture Matters' },
      subtitle: { vi: 'admittedly, nevertheless, equally, in the long run', en: 'Deliver a 1-minute B2 talk on arts funding and preservation' },
      goal: {
        vi: 'Trình bày bài nói 1 phút thuyết phục về tài trợ nghệ thuật, tái sử dụng thích ứng và tiếp cận văn hóa.',
        en: 'Deliver a persuasive 1-minute talk on arts grants, adaptive reuse, and cultural access.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ Tuần 244 thành bài nói 1 phút chuẩn B2.',
        en: 'Day 5 synthesizes Week 244 into a cohesive 1-minute B2 talk.',
      },
      vocab: [
        { en: 'short-sighted', ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/', vi: 'thiển cận, chỉ nhìn lợi ích trước mắt', example: 'Eliminating arts education to save money is often short-sighted.', exampleVi: 'Cắt bỏ giáo dục nghệ thuật để tiết kiệm tiền thường là bước đi thiển cận.' },
      ],
      patterns: [
        {
          en: 'Admittedly, [city budgets] face competing demands; nevertheless, cutting [arts and heritage] is [short-sighted].',
          vi: 'Phải thừa nhận rằng [ngân sách thành phố] có nhiều nhu cầu cạnh tranh; tuy nhiên việc cắt giảm [nghệ thuật và di sản] là [thiển cận].',
        },
      ],
      pronunciation: [
        {
          sound: 'admittedly · short-sighted',
          ipa: '/ədˈmɪt̬.ɪd.li · ˌʃɔːrtˈsaɪ.t̬ɪd/',
          tip: { vi: 'Nhấn âm MIT trong ờd-MIT-id-li.', en: 'Stress MIT in uhd-MIT-id-lee.' },
          example: 'admittedly · short-sighted · adaptive reuse',
        },
      ],
      audioLines: [
        'Admittedly, municipal budgets face urgent demands from healthcare, transit, and housing.',
        'Nevertheless, treating arts funding and cultural preservation as expendable luxuries is short-sighted.',
        'Not only do cultural venues act as an economic multiplier, but adaptive reuse also keeps historic landmarks alive and useful.',
        'Equally important, shifting grants toward grassroots programs and open-access archives prevents culture from feeling elitist.',
        'In the long run, investing in intangible heritage and community creativity enriches social cohesion for every generation.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và luyện cặp từ nối Admittedly ... nevertheless.', en: 'Listen and practice the Admittedly ... nevertheless pair.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'Admittedly, city budgets are tight; nevertheless, cutting arts funding and heritage preservation is short-sighted.',
      voicePromptVi: 'Phải thừa nhận ngân sách thành phố eo hẹp; tuy nhiên cắt giảm tài trợ nghệ thuật và bảo tồn di sản là thiển cận.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 244!', en: 'Day 6: Pronunciation clinic & Week 244 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week244-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Chuẩn hóa phát âm & trả lời nhanh 5 câu hỏi về nghệ thuật', en: 'Polish pronunciation and answer 5 arts & heritage prompts' },
      goal: {
        vi: 'Phát âm rõ intangible, repatriation, patronage và trả lời 5 câu hỏi B2.',
        en: 'Pronounce intangible, repatriation, and patronage cleanly and answer 5 B2 prompts.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện phát âm các từ khóa di sản văn hóa rồi bước vào 5 câu hỏi phản xạ nhanh.',
        en: 'Today we refine heritage vocabulary before running 5 rapid B2 questions.',
      },
      vocab: [
        { en: 'living heritage', ipa: '/ˈlɪv.ɪŋ ˈher.ɪ.t̬ɪdʒ/', vi: 'di sản sống đang được thực hành', example: 'Craft markets keep living heritage active rather than behind glass.', exampleVi: 'Chợ thủ công giữ cho di sản sống tiếp tục vận động thay vì nằm sau tủ kính.' },
      ],
      patterns: [
        {
          en: 'Preservation succeeds best when [historic sites] remain part of [living heritage].',
          vi: 'Bảo tồn thành công nhất khi [di tích lịch sử] vẫn là một phần của [di sản sống].',
        },
      ],
      pronunciation: [
        {
          sound: 'intangible · repatriation · patronage',
          ipa: '/ɪnˈtæn.dʒə.bəl · ˌriː.pæ.triˈeɪ.ʃən · ˈpæ.trə.nɪdʒ/',
          tip: { vi: 'Nhấn đúng trọng âm chính ở mỗi từ.', en: 'Land cleanly on the primary stress of each word.' },
          example: 'intangible · repatriation · patronage',
        },
      ],
      audioLines: [
        'Adaptive reuse turns old landmarks into vibrant community spaces.',
        'Open-access archives preserve fragile cultural manuscripts.',
        'Grassroots grants prevent arts funding from feeling elitist.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với lập luận súc tích.', en: 'Complete all 5 Speed Drill questions concisely.' },
      ],
      voicePromptEn: 'Preservation succeeds best when historic sites remain part of living heritage through adaptive reuse.',
      voicePromptVi: 'Bảo tồn thành công nhất khi di tích lịch sử vẫn là một phần của di sản sống nhờ tái sử dụng thích ứng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp ngân sách văn hóa cùng Giám đốc Sở Văn hóa Clara!', en: 'Day 7: Role-play a city arts budget hearing with Director Clara!' },
      speedDrill: [
        {
          id: 'w244-sd1',
          questionEn: 'Why should governments subsidize the arts when budgets are tight?',
          questionVi: 'Tại sao chính phủ vẫn nên trợ cấp nghệ thuật khi ngân sách eo hẹp?',
          responseSeconds: 6,
          modelAnswerEn: 'Because culture creates an economic multiplier, preserves intangible heritage, and strengthens social cohesion.',
          hintVi: 'Dùng "economic multiplier", "intangible heritage", "social cohesion".',
        },
        {
          id: 'w244-sd2',
          questionEn: 'How can arts funding avoid feeling elitist?',
          questionVi: 'Làm thế nào để tài trợ nghệ thuật không mang cảm giác chỉ phục vụ giới tinh hoa?',
          responseSeconds: 6,
          modelAnswerEn: 'By funding grassroots neighborhood programs, free museum days, and youth arts education.',
          hintVi: 'Nhấn mạnh "grassroots programs" và vé miễn phí.',
        },
        {
          id: 'w244-sd3',
          questionEn: 'What makes adaptive reuse better than freezing an old building?',
          questionVi: 'Điều gì khiến tái sử dụng thích ứng tốt hơn việc đóng băng một tòa nhà cũ?',
          responseSeconds: 6,
          modelAnswerEn: 'It preserves the historic character while keeping the space useful for housing, studios, or libraries.',
          hintVi: 'Kết hợp giữ bản sắc lịch sử với công năng hiện đại.',
        },
        {
          id: 'w244-sd4',
          questionEn: 'Can 3D digital archives replace returning physical artifacts?',
          questionVi: 'Kho lưu trữ số 3D có thể thay thế việc hoàn trả hiện vật gốc không?',
          responseSeconds: 6,
          modelAnswerEn: 'No—digital copies expand access, yet ethical repatriation restores living heritage to its origin community.',
          hintVi: 'Đối chiếu mở rộng tiếp cận số với hoàn trả có đạo đức.',
        },
        {
          id: 'w244-sd5',
          questionEn: 'What condition should apply to corporate sponsorship of museums?',
          questionVi: 'Điều kiện nào nên áp dụng khi doanh nghiệp tài trợ cho bảo tàng?',
          responseSeconds: 6,
          modelAnswerEn: 'Transparent disclosure and zero interference with curatorial or artistic independence.',
          hintVi: 'Nhấn mạnh minh bạch và không can thiệp nội dung.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week244-roleplay',
      title: { vi: 'Nhập vai: Phiên điều trần ngân sách Văn hóa & Di sản', en: 'Role-Play: Arts & Heritage Budget Hearing' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc Sở Văn hóa Clara', en: '8-turn budget hearing with Cultural Director Clara' },
      goal: {
        vi: 'Bảo vệ quỹ tài trợ nghệ thuật cộng đồng và đề xuất tái sử dụng thích ứng cho khu di tích cũ.',
        en: 'Defend grassroots arts grants and propose adaptive reuse for a historic site.',
      },
      intro: {
        vi: 'Thành phố đang cân nhắc cắt 30% quỹ nghệ thuật và bán một nhà máy cổ ven sông. Bạn trao đổi với Giám đốc Sở Văn hóa Clara.',
        en: 'The city proposes cutting arts grants by 30% and selling a historic riverfront factory. You speak with Cultural Director Clara.',
      },
      vocab: [
        { en: 'curatorial', ipa: '/ˌkjʊr.əˈtɔːr.i.əl/', vi: 'thuộc về giám tuyển, chọn lọc nội dung triển lãm', example: 'Curatorial independence ensures exhibitions reflect truth rather than sponsor wishes.', exampleVi: 'Sự độc lập giám tuyển đảm bảo triển lãm phản ánh sự thật thay vì ý muốn nhà tài trợ.' },
      ],
      patterns: [
        {
          en: 'Were we to [sell off the historic mill], we would lose [an irreplaceable landmark] for [a one-time budget fix].',
          vi: 'Nếu chúng ta [bán đi nhà máy cổ], ta sẽ mất [một biểu tượng không thể thay thế] chỉ để đổi lấy [khoản bù ngân sách một lần].',
        },
      ],
      pronunciation: [
        {
          sound: 'curatorial · irreplaceable',
          ipa: '/ˌkjʊr.əˈtɔːr.i.əl · ˌɪr.ɪˈpleɪ.sə.bəl/',
          tip: { vi: 'Nhấn TOR trong kyu-rə-TOR-i-uhl.', en: 'Stress TOR in kyur-uh-TOR-ee-uhl.' },
          example: 'curatorial · irreplaceable · adaptive reuse',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'With road repairs over budget, the finance committee wants to cut arts grants by thirty percent.' },
        { speaker: 'B', text: 'Admittedly, infrastructure matters; nevertheless, cutting grassroots grants is short-sighted given their economic multiplier.' },
        { speaker: 'A', text: 'What about selling the old brick mill to a private mall developer?' },
        { speaker: 'B', text: 'Were we to demolish it, we would lose authentic heritage—adaptive reuse can turn it into studios and affordable flats.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Clara và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Clara and self-rate.' },
      ],
      voicePromptEn: 'Were we to cut grassroots grants and sell historic landmarks, we would trade lasting cultural cohesion for short-term savings.',
      voicePromptVi: 'Nếu ta cắt tài trợ cộng đồng và bán di tích lịch sử, ta sẽ đánh đổi sự gắn kết văn hóa lâu dài lấy khoản tiết kiệm ngắn hạn.',
      nextDayTeaser: { vi: 'Tuần 245: Tranh luận về một chính sách xã hội (Capstone Module 7)!', en: 'Week 245: Debating a Social Policy (Module 7 Capstone)!' },
      rolePlay: {
        scenario: { vi: 'Phiên điều trần ngân sách văn hóa và số phận nhà máy cổ ven sông cùng Giám đốc Clara.', en: 'Arts budget and heritage preservation hearing with Director Clara.' },
        partnerName: 'Clara',
        learnerRole: 'Đại diện Liên minh Nghệ thuật & Di sản (Arts & Heritage Advocate)',
        lines: [
          { speaker: 'partner', en: 'Thanks for testifying today. With transit and clinic costs rising, finance members argue arts grants are a luxury we must trim. How do you respond?', vi: 'Cảm ơn bạn đã phát biểu hôm nay. Khi chi phí giao thông và y tế tăng, ủy ban tài chính cho rằng tài trợ nghệ thuật là xa xỉ cần cắt. Bạn phản hồi thế nào?' },
          { speaker: 'learner', en: 'Admittedly, city budgets face urgent priorities; nevertheless, cutting arts funding is short-sighted because cultural events create a strong economic multiplier.', vi: 'Phải thừa nhận ngân sách thành phố có nhiều ưu tiên gấp; tuy nhiên cắt tài trợ nghệ thuật là thiển cận vì sự kiện văn hóa tạo hiệu ứng lan tỏa kinh tế mạnh.', hint: { vi: 'Dùng "Admittedly..., nevertheless...", "short-sighted", "economic multiplier".', en: 'Use "Admittedly..., nevertheless...", "short-sighted", and "economic multiplier".' } },
          { speaker: 'partner', en: 'Fair point, though some taxpayers feel subsidized opera halls only serve an elitist audience.', vi: 'Ý xác đáng, dù vài người đóng thuế thấy nhà hát opera được trợ cấp chỉ phục vụ khán giả tinh hoa.' },
          { speaker: 'learner', en: 'To avoid feeling elitist, we should shift more grants to grassroots neighborhood workshops, free museum days, and intangible local heritage.', vi: 'Để tránh cảm giác tinh hoa, ta nên chuyển thêm tài trợ sang các xưởng cộng đồng cơ sở, ngày miễn phí bảo tàng và di sản phi vật thể địa phương.', hint: { vi: 'Dùng "elitist", "grassroots", "intangible".', en: 'Use "elitist", "grassroots", and "intangible".' } },
          { speaker: 'partner', en: 'We are also considering selling the nineteenth-century riverfront factory to balance this year’s deficit.', vi: 'Chúng tôi cũng đang cân nhắc bán nhà máy ven sông thế kỷ 19 để bù thâm hụt năm nay.' },
          { speaker: 'learner', en: 'Were we to sell off that landmark for a one-time fix, we would lose authentic heritage; adaptive reuse can turn it into studios and housing instead.', vi: 'Nếu ta bán công trình biểu tượng đó để bù ngân sách một lần, ta sẽ mất di sản chân thực; tái sử dụng thích ứng có thể biến nó thành xưởng sáng tạo và nhà ở.', hint: { vi: 'Dùng "Were we to...", "landmark", "adaptive reuse".', en: 'Use "Were we to...", "landmark", and "adaptive reuse".' } },
          { speaker: 'partner', en: 'If we keep the building, could corporate patronage help cover renovation costs?', vi: 'Nếu giữ lại tòa nhà, liệu bảo trợ doanh nghiệp có thể giúp trang trải chi phí cải tạo không?' },
          { speaker: 'learner', en: 'Corporate patronage is welcome, provided curatorial independence stays protected and open-access archives preserve local history for everyone.', vi: 'Bảo trợ doanh nghiệp rất đáng hoan nghênh, miễn là sự độc lập giám tuyển được bảo vệ và kho lưu trữ mở giữ lịch sử địa phương cho mọi người.', hint: { vi: 'Dùng "patronage", "provided", "curatorial independence", "open-access".', en: 'Mention patronage, curatorial independence, and open-access archives.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w244-c1', label: { vi: 'Cấu trúc phản biện & đảo ngữ B2', en: 'B2 rebuttal & inversion skills' }, description: { vi: 'Dùng chuẩn "Admittedly..., nevertheless...", "Were we to...", "provided...".', en: 'Used concession, inversion, and conditions naturally.' }, maxPoints: 5 },
        { id: 'w244-c2', label: { vi: 'Từ vựng nghệ thuật & di sản', en: 'Arts & heritage vocabulary' }, description: { vi: 'Vận dụng tự nhiên "economic multiplier", "grassroots", "adaptive reuse", "patronage".', en: 'Applied cultural policy terms accurately.' }, maxPoints: 5 },
        { id: 'w244-c3', label: { vi: 'Phát âm & giọng điệu thuyết phục', en: 'Pronunciation & persuasive tone' }, description: { vi: 'Nhấn chuẩn "intangible", "authentic", "curatorial".', en: 'Accurate stress and compelling delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_245 = buildWeekLessons({
  weekNumber: 245,
  level: 'Level B1→B2',
  weekTitleVi: 'Tranh luận về một chính sách xã hội',
  weekTitleEn: 'Debating a Social Policy',
  days: [
    {
      dayNumber: 1,
      slug: 'framing-social-policy-debate',
      title: { vi: 'Đặt khung vấn đề & Phân tích đánh đổi chính sách', en: 'Framing a Policy Debate & Trade-Offs' },
      subtitle: { vi: 'stakeholder, unintended consequence, trade-off, feasibility, mandate', en: 'Structure a B2 policy argument from criteria to evidence' },
      goal: {
        vi: 'Nắm vững khung tranh luận chính sách chuẩn B2: xác định các bên liên quan, tiêu chí đánh giá và hệ quả ngoài ý muốn.',
        en: 'Structure a B2 policy debate around stakeholders, evaluation criteria, and unintended consequences.',
      },
      intro: {
        vi: 'Tuần 245 là tuần tổng hợp kỹ năng tranh luận cho toàn Module 7. Thay vì chỉ nói "Tôi đồng ý" hay "Tôi phản đối", bạn sẽ học cách đặt khung chính sách như một nhà phân tích thực thụ.',
        en: 'Week 245 is Module 7’s debate capstone. Instead of simply saying "I agree" or "I disagree," you will frame policy trade-offs like an analyst.',
      },
      vocab: [
        { en: 'stakeholder', ipa: '/ˈsteɪkˌhoʊl.dɚ/', vi: 'các bên liên quan / chịu tác động', example: 'Good policy consults every stakeholder, from taxpayers to small business owners.', exampleVi: 'Chính sách tốt tham vấn mọi bên liên quan, từ người nộp thuế đến chủ doanh nghiệp nhỏ.' },
        { en: 'unintended consequence', ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɑːn.sə.kwens/', vi: 'hệ quả ngoài ý muốn', example: 'Every subsidy risks unintended consequences if incentives are poorly designed.', exampleVi: 'Mọi khoản trợ cấp đều tiềm ẩn hệ quả ngoài ý muốn nếu cơ chế khuyến khích thiết kế kém.' },
        { en: 'cost-effective', ipa: '/ˌkɑːst.ɪˈfek.tɪv/', vi: 'hiệu quả về mặt chi phí', example: 'Preventive healthcare is far more cost-effective than emergency hospital care.', exampleVi: 'Y tế dự phòng hiệu quả chi phí hơn nhiều so với cấp cứu bệnh viện.' },
        { en: 'pilot program', ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/', vi: 'chương trình thí điểm', example: 'Launching a one-year pilot program lets cities measure results before scaling up.', exampleVi: 'Triển khai chương trình thí điểm một năm giúp thành phố đo lường kết quả trước khi nhân rộng.' },
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'tiêu chí đo lường chuẩn', example: 'Clear benchmarks tell voters whether a policy actually reduced poverty.', exampleVi: 'Tiêu chí rõ ràng cho cử tri biết liệu chính sách có thực sự giảm nghèo hay không.' },
      ],
      patterns: [
        {
          en: 'Before adopting [a universal mandate], policymakers must weigh [its cost-effectiveness] against [potential unintended consequences].',
          vi: 'Trước khi áp dụng [quy định bắt buộc toàn diện], nhà hoạch định phải cân nhắc [hiệu quả chi phí] so với [hệ quả ngoài ý muốn tiềm ẩn].',
        },
        {
          en: 'Rather than rolling out [a permanent law] overnight, starting with [a regional pilot program] minimizes [risk].',
          vi: 'Thay vì ban hành [luật cố định] chỉ sau một đêm, bắt đầu bằng [chương trình thí điểm khu vực] sẽ giảm thiểu [rủi ro].',
        },
      ],
      pronunciation: [
        {
          sound: 'stakeholder · unintended',
          ipa: '/ˈsteɪkˌhoʊl.dɚ · ˌʌn.ɪnˈten.dɪd/',
          tip: { vi: 'Trong "unintended", nhấn âm TEN: ân-in-TEN-đid.', en: 'Stress TEN in un-in-TEN-did.' },
          example: 'stakeholder · unintended consequence · cost-effective',
        },
      ],
      audioLines: [
        'Strong policy debates rarely hinge on good intentions alone; they hinge on evidence and trade-offs.',
        'Before endorsing any proposal, analysts identify every stakeholder affected—both beneficiaries and taxpayers.',
        'They also ask whether a policy is cost-effective and what unintended consequences might emerge.',
        'When evidence is mixed, launching a time-limited pilot program with clear benchmarks reduces risk.',
        'Framing a debate around measurable outcomes keeps discussion constructive even when values collide.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và ghi nhớ 3 bước đặt khung tranh luận: bên liên quan, đánh đổi, thí điểm.', en: 'Listen and note the 3 framing steps: stakeholders, trade-offs, pilots.' },
        { vi: 'Thu âm 3 câu đặt khung cho một chính sách công bạn quan tâm.', en: 'Record 3 sentences framing a public policy you care about.' },
      ],
      voicePromptEn: 'Before scaling a social policy nationwide, testing a pilot program with clear benchmarks helps catch unintended consequences.',
      voicePromptVi: 'Trước khi nhân rộng một chính sách xã hội toàn quốc, thử nghiệm chương trình thí điểm với tiêu chí rõ giúp phát hiện hệ quả ngoài ý muốn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tranh luận về Thu nhập cơ bản phổ quát (UBI) vs Hỗ trợ có mục tiêu!', en: 'Day 2: Listening to a debate on Universal Basic Income vs. targeted aid!' },
    },
    {
      dayNumber: 2,
      slug: 'ubi-vs-targeted-support',
      title: { vi: 'Tranh luận chính sách: Trợ cấp phổ quát hay Có mục tiêu?', en: 'Policy Debate: Universal vs. Targeted Aid' },
      subtitle: { vi: 'universal basic income, means-tested, bureaucracy, safety net, incentive', en: 'Listen to competing arguments on social safety-net design' },
      goal: {
        vi: 'Nghe hiểu lập luận hai chiều giữa trợ cấp phổ quát (UBI) và hỗ trợ có kiểm tra thu nhập (means-tested).',
        en: 'Understand contrasting arguments between universal basic income and means-tested targeted aid.',
      },
      intro: {
        vi: 'Một chính sách kinh điển gây tranh luận gay gắt: nên phát một khoản hỗ trợ cơ bản cho mọi công dân để giảm thủ tục, hay tập trung ngân sách cho đúng nhóm thu nhập thấp?',
        en: 'A classic policy dilemma: should governments provide a universal basic income to cut bureaucracy, or target aid strictly to low-income households?',
      },
      vocab: [
        { en: 'means-tested', ipa: '/ˈmiːnzˌtes.tɪd/', vi: 'xét duyệt dựa trên mức thu nhập/tài sản', example: 'Means-tested grants concentrate funds on the poorest households.', exampleVi: 'Trợ cấp xét theo thu nhập tập trung ngân sách vào các hộ nghèo nhất.' },
        { en: 'bureaucracy', ipa: '/bjʊˈrɑː.krə.si/', vi: 'bộ máy hành chính, thủ tục rườm rà', example: 'Heavy bureaucracy sometimes prevents eligible families from claiming aid.', exampleVi: 'Thủ tục hành chính nặng nề đôi khi ngăn các gia đình đủ điều kiện nhận hỗ trợ.' },
        { en: 'safety net', ipa: '/ˈseɪf.ti net/', vi: 'mạng lưới an sinh xã hội', example: 'A reliable safety net helps laid-off workers retrain without falling into debt.', exampleVi: 'Mạng lưới an sinh đáng tin cậy giúp người mất việc đào tạo lại mà không rơi vào nợ nần.' },
        { en: 'work incentive', ipa: '/wɝːk ɪnˈsen.tɪv/', vi: 'động lực làm việc', example: 'Economists study whether cash transfers affect work incentives.', exampleVi: 'Các nhà kinh tế nghiên cứu liệu trợ cấp tiền mặt có ảnh hưởng đến động lực làm việc không.' },
      ],
      patterns: [
        {
          en: 'Proponents of [universal aid] highlight [lower bureaucracy], whereas critics worry about [fiscal sustainability].',
          vi: 'Người ủng hộ [hỗ trợ phổ quát] nhấn mạnh [ít thủ tục hành chính hơn], trong khi người phản biện lo về [tính bền vững tài khóa].',
        },
      ],
      pronunciation: [
        {
          sound: 'bureaucracy /bjʊˈrɑː.krə.si/',
          ipa: '/bjʊˈrɑː.krə.si/',
          tip: { vi: 'Nhấn âm 2 RA: byoo-RO-krờ-si.', en: 'Stress RA: byoo-RAH-kruh-see.' },
          example: 'bureaucracy · means-tested · safety net',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Proponents of universal basic income argue that giving every citizen a modest floor cuts red tape and stigma.' },
        { speaker: 'B', text: 'Reducing bureaucracy is appealing, yet paying everyone—including wealthy households—is extraordinarily expensive.' },
        { speaker: 'A', text: 'True, though strict means-tested programs often miss vulnerable people who struggle with complex paperwork.' },
        { speaker: 'B', text: 'That is why many analysts prefer streamlined targeted aid—automating enrollment via tax records without taxing the whole budget.' },
        { speaker: 'A', text: 'So keeping the safety net automatic while focusing funds on those who need it most?' },
        { speaker: 'B', text: 'Exactly—combining low bureaucracy with fiscal sustainability.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Nói 2 câu tóm tắt ưu/nhược điểm của hỗ trợ phổ quát và có mục tiêu.', en: 'Say 2 sentences summarizing one pro and one con of universal vs. targeted aid.' },
      ],
      voicePromptEn: 'While universal aid cuts bureaucracy, streamlined means-tested programs protect fiscal sustainability.',
      voicePromptVi: 'Dù hỗ trợ phổ quát giảm thủ tục hành chính, các chương trình xét theo thu nhập tinh gọn giúp bảo vệ tính bền vững tài khóa.',
      nextDayTeaser: { vi: 'Ngày 3: Kỹ thuật phản bác lịch sự & nhượng bộ chiến lược (Strategic Concession)!', en: 'Day 3: Polite rebuttal & strategic concession techniques!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w245d2-q1',
            question: { vi: 'Người A nêu ưu điểm gì của thu nhập cơ bản phổ quát?', en: 'What advantage of universal basic income does Speaker A mention?' },
            options: ['It raises corporate taxes', 'It cuts red tape and stigma', 'It replaces all schools'],
            correctIndex: 1,
            explanation: { vi: 'Giảm thủ tục rườm rà (red tape) và giảm sự kỳ thị.', en: 'It cuts red tape and stigma.' },
          },
          {
            id: 'w245d2-q2',
            question: { vi: 'Điểm yếu của chương trình xét theo thu nhập (means-tested) truyền thống là gì?', en: 'What weakness of traditional means-tested programs does Speaker A point out?' },
            options: ['Complex paperwork causes vulnerable people to miss aid', 'They are always too generous', 'They expire every month'],
            correctIndex: 0,
            explanation: { vi: 'Giấy tờ phức tạp khiến nhiều người dễ tổn thương bị bỏ sót.', en: 'Complex paperwork causes vulnerable people to miss aid.' },
          },
          {
            id: 'w245d2-q3',
            question: { vi: 'Giải pháp dung hòa mà người B đề xuất là gì?', en: 'What compromise does Speaker B suggest?' },
            options: ['Abolishing tax records', 'Streamlined targeted aid with automatic enrollment', 'Paying only retirees'],
            correctIndex: 1,
            explanation: { vi: 'Hỗ trợ có mục tiêu tinh gọn với đăng ký tự động qua dữ liệu thuế.', en: 'Streamlined targeted aid with automatic enrollment via tax records.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'strategic-concession-rebuttal',
      title: { vi: 'Nhượng bộ chiến lược & Phản bác sắc bén', en: 'Strategic Concession & Sharp Rebuttal' },
      subtitle: { vi: 'grant that, nevertheless, miss the broader point, flawed premise, counterargument', en: 'Acknowledge opposing points before pivoting to your stronger claim' },
      goal: {
        vi: 'Sử dụng thuần thục kỹ thuật nhượng bộ (concession) và phản bác không đối đầu gay gắt ở trình độ B2.',
        en: 'Master strategic concession and respectful rebuttal at CEFR B2.',
      },
      intro: {
        vi: 'Trong tranh luận B2, bác bỏ sạch trơn ý kiến đối phương nghe thiếu thuyết phục. Kỹ thuật hay hơn là công nhận phần đúng của họ ("Granted..."), rồi chuyển hướng sang điểm cốt lõi mạnh hơn.',
        en: 'Dismissing an opponent’s point completely sounds weak at B2. Instead, concede what is valid ("Granted...") and pivot to your decisive point.',
      },
      vocab: [
        { en: 'concede', ipa: '/kənˈsiːd/', vi: 'thừa nhận (một phần ý đúng của đối phương)', example: 'I readily concede that implementation costs will be high in year one.', exampleVi: 'Tôi sẵn sàng thừa nhận chi phí triển khai năm đầu sẽ cao.' },
        { en: 'flawed premise', ipa: '/flɑːd ˈprem.ɪs/', vi: 'tiền đề lập luận có lỗ hổng', example: 'That objection rests on the flawed premise that workers never retrain.', exampleVi: 'Lời phản đối đó dựa trên tiền đề sai rằng người lao động không bao giờ học lại nghề.' },
        { en: 'counterargument', ipa: '/ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/', vi: 'lập luận phản bác', example: 'Addressing the strongest counterargument early makes your speech far more credible.', exampleVi: 'Xử lý lập luận phản bác mạnh nhất từ sớm khiến bài nói đáng tin hơn hẳn.' },
      ],
      patterns: [
        {
          en: 'Granted, [short-term costs are real]; even so, [ignoring the problem] will prove far costlier in the long run.',
          vi: 'Phải công nhận rằng [chi phí ngắn hạn là có thật]; dù vậy, [làm ngơ vấn đề] sẽ còn tốn kém hơn nhiều về lâu dài.',
          note: { vi: '"Granted, ...; even so, ..." là công thức nhượng bộ–phản bác cực mượt.', en: '"Granted, ...; even so, ..." is a crisp concession-rebuttal pair.' },
        },
        {
          en: 'While that point holds true in [theory], it overlooks [the practical reality on the ground].',
          vi: 'Dù điểm đó đúng trên [lý thuyết], nó lại bỏ qua [thực tế triển khai tại chỗ].',
        },
      ],
      pronunciation: [
        {
          sound: 'concede · premise',
          ipa: '/kənˈsiːd · ˈprem.ɪs/',
          tip: { vi: 'Trong "premise", nhấn âm đầu PREM: PREM-iss.', en: 'Stress PREM in PREM-is.' },
          example: 'concede · flawed premise · counterargument',
        },
      ],
      audioLines: [
        'Skilled debaters rarely reject an opponent’s entire argument out of hand.',
        'Instead, they concede valid concerns first: "Granted, startup costs are significant; even so, inaction costs more."',
        'When a claim oversimplifies human behavior, you can politely point out its flawed premise.',
        'Anticipating the strongest counterargument before your partner raises it also signals confidence.',
        'Respectful rebuttal persuades undecided listeners far better than aggressive interruption.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện mẫu câu "Granted, ...; even so, ...".', en: 'Listen and practice "Granted, ...; even so, ...".' },
        { vi: 'Nói 2 câu phản bác lịch sự một quan điểm phổ biến bằng cách chỉ ra tiền đề thiếu sót.', en: 'Say 2 sentences politely rebutting a common claim.' },
      ],
      voicePromptEn: 'Granted, startup costs are significant; even so, delaying preventive policy will prove far costlier later.',
      voicePromptVi: 'Phải công nhận chi phí ban đầu đáng kể; dù vậy, trì hoãn chính sách phòng ngừa sẽ còn tốn kém hơn nhiều về sau.',
      nextDayTeaser: { vi: 'Ngày 4: Dẫn chứng định lượng & Ngôn ngữ rào đón (Hedging)!', en: 'Day 4: Evidence, hedging & qualifying claims!' },
    },
    {
      dayNumber: 4,
      slug: 'evidence-hedging-qualifying',
      title: { vi: 'Dùng bằng chứng & Ngôn ngữ rào đón chuẩn B2', en: 'Citing Evidence & Hedging Claims' },
      subtitle: { vi: 'tentative, correlation, empirical, disproportionate, caveat', en: 'Avoid overgeneralizing by qualifying policy claims accurately' },
      goal: {
        vi: 'Tránh tuyệt đối hóa lập luận ("always", "never") bằng ngôn ngữ rào đón và dẫn chứng thực nghiệm.',
        en: 'Avoid sweeping generalizations by using B2 hedging and empirical qualifiers.',
      },
      intro: {
        vi: 'Người nói trình độ B1 hay dùng "everyone knows" hoặc "always". Lên B2, bạn dùng các cụm như "empirical evidence suggests", "disproportionately affects", hoặc "with one key caveat".',
        en: 'At B1, speakers often say "everyone knows" or "always." At B2, you qualify claims with "empirical evidence suggests" and "with one key caveat."',
      },
      vocab: [
        { en: 'empirical', ipa: '/ɪmˈpɪr.ɪ.kəl/', vi: 'dựa trên số liệu, quan sát thực nghiệm', example: 'Empirical studies from three cities show congestion pricing cut delays by twenty percent.', exampleVi: 'Nghiên cứu thực nghiệm từ ba thành phố cho thấy thu phí ùn tắc giảm 20% chậm trễ.' },
        { en: 'disproportionate', ipa: '/ˌdɪs.prəˈpɔːr.ʃən.ət/', vi: 'không cân xứng, tác động nặng hơn lên một nhóm', example: 'Flat sales taxes place a disproportionate burden on lower-income households.', exampleVi: 'Thuế tiêu dùng đồng loạt đặt gánh nặng không cân xứng lên các hộ thu nhập thấp.' },
        { en: 'caveat', ipa: '/ˈkæv.i.ɑːt/', vi: 'điều kiện lưu ý, ngoại lệ quan trọng', example: 'The pilot succeeded, with one important caveat regarding rural transit.', exampleVi: 'Thử nghiệm đã thành công, với một lưu ý quan trọng về giao thông nông thôn.' },
      ],
      patterns: [
        {
          en: 'Empirical evidence suggests that [the policy] works, though with one key caveat: [it relies on reliable enforcement].',
          vi: 'Bằng chứng thực nghiệm cho thấy [chính sách] hiệu quả, dù có một lưu ý then chốt: [nó phụ thuộc vào thực thi đáng tin cậy].',
        },
      ],
      pronunciation: [
        {
          sound: 'empirical · caveat',
          ipa: '/ɪmˈpɪr.ɪ.kəl · ˈkæv.i.ɑːt/',
          tip: { vi: 'Trong "caveat", đọc 3 âm tiết: KAV-ee-aht.', en: 'Pronounce three syllables in KAV-ee-aht.' },
          example: 'empirical · disproportionate · caveat',
        },
      ],
      audioLines: [
        'Sweeping generalizations like "subsidies always fail" rarely survive serious scrutiny.',
        'Empirical evidence suggests that well-targeted programs work—especially when paired with clear benchmarks.',
        'Equally important is noticing who bears a disproportionate share of any new tax or fee.',
        'Adding a thoughtful caveat shows listeners that you understand real-world limits.',
        'Measured, evidence-based language makes your policy stance far harder to dismiss.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "with one key caveat" và "disproportionate".', en: 'Listen and practice "with one key caveat" and "disproportionate".' },
        { vi: 'Nói 2 câu đánh giá một chính sách bằng ngôn ngữ rào đón B2.', en: 'Say 2 sentences evaluating a policy with B2 hedging.' },
      ],
      voicePromptEn: 'Empirical evidence suggests the pilot works, though with one key caveat regarding disproportionate costs on rural commuters.',
      voicePromptVi: 'Bằng chứng thực nghiệm cho thấy thí điểm hiệu quả, dù có một lưu ý then chốt về chi phí không cân xứng với người đi làm từ nông thôn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút trình bày trọn vẹn một đề xuất chính sách!', en: 'Day 5: 1-minute structured policy pitch!' },
    },
    {
      dayNumber: 5,
      slug: 'social-policy-pitch-monologue',
      title: { vi: 'Bài nói 1 phút: Trình bày đề xuất chính sách xã hội', en: '1-Minute Talk: Presenting a Policy Proposal' },
      subtitle: { vi: 'to frame the issue, granted, empirical evidence, in closing', en: 'Deliver a 1-minute B2 policy pitch with concession and evidence' },
      goal: {
        vi: 'Trình bày bài nói 1 phút hoàn chỉnh về một chính sách xã hội (ví dụ: thu phí ùn tắc + miễn phí xe buýt) có đầy đủ khung, nhượng bộ, bằng chứng và giải pháp.',
        en: 'Deliver a 1-minute policy pitch complete with framing, concession, evidence, and safeguards.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ kỹ năng tranh luận Tuần 245 thành một bài phát biểu 1 phút mẫu mực.',
        en: 'Day 5 combines all Week 245 debate tools into a model 1-minute policy pitch.',
      },
      vocab: [
        { en: 'earmark', ipa: '/ˈɪr.mɑːrk/', vi: 'dành riêng (ngân sách) cho mục đích cụ thể', example: 'Earmarking congestion fees directly for electric buses builds public support.', exampleVi: 'Dành riêng khoản thu phí ùn tắc cho xe buýt điện giúp tạo sự ủng hộ của công chúng.' },
      ],
      patterns: [
        {
          en: 'To frame the issue, [our proposal] pairs [congestion pricing] with [earmarked funding for affordable transit].',
          vi: 'Để đặt khung vấn đề, [đề xuất của chúng tôi] kết hợp [thu phí ùn tắc] với [ngân sách dành riêng cho giao thông công cộng giá rẻ].',
        },
      ],
      pronunciation: [
        {
          sound: 'earmark · in closing',
          ipa: '/ˈɪr.mɑːrk · ɪn ˈkloʊ.zɪŋ/',
          tip: { vi: 'Giữ rõ âm /ɪr/ trong EAR-mark.', en: 'Keep /ɪr/ clear in EAR-mark.' },
          example: 'earmark · pilot program · caveat',
        },
      ],
      audioLines: [
        'To frame the issue, downtown gridlock harms both air quality and working commuters’ time.',
        'Our proposal pairs modest peak-hour congestion pricing with earmarked funding for frequent, affordable buses.',
        'Granted, critics warn that flat road fees can place a disproportionate burden on lower-income drivers.',
        'Empirical evidence from other cities shows this caveat can be solved by exempting essential shift workers and launching a one-year pilot program.',
        'In closing, combining clear benchmarks with transparent transit reinvestment turns a controversial fee into a fair, cost-effective policy.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và đánh dấu 4 phần: Đặt khung → Đề xuất → Nhượng bộ → Chốt.', en: 'Listen and track the 4 parts: Frame → Proposal → Concession → Close.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted policy pitch.' },
      ],
      voicePromptEn: 'Granted, congestion fees carry risks; nevertheless, earmarking revenue for buses in a pilot program makes the policy fair.',
      voicePromptVi: 'Phải công nhận phí ùn tắc có rủi ro; tuy nhiên dành riêng nguồn thu cho xe buýt trong chương trình thí điểm giúp chính sách công bằng.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 245!', en: 'Day 6: Pronunciation clinic & Week 245 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week245-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Luyện phát âm & phản xạ 5 câu hỏi tranh luận chính sách', en: 'Polish pronunciation and answer 5 policy debate prompts' },
      goal: {
        vi: 'Phát âm chuẩn bureaucracy, disproportionate, empirical và phản xạ 5 câu hỏi tranh luận.',
        en: 'Pronounce bureaucracy, disproportionate, and empirical cleanly and answer 5 debate prompts.',
      },
      intro: {
        vi: 'Hôm nay bạn kiểm tra phát âm các từ học thuật dài rồi thực hành phản xạ tranh luận 5 câu.',
        en: 'Today we polish long academic terms before running 5 rapid debate prompts.',
      },
      vocab: [
        { en: 'fiscal', ipa: '/ˈfɪs.kəl/', vi: 'thuộc về tài khóa, ngân sách nhà nước', example: 'Fiscal discipline requires measuring whether a subsidy meets its target.', exampleVi: 'Kỷ luật tài khóa đòi hỏi đo lường xem trợ cấp có đạt mục tiêu hay không.' },
      ],
      patterns: [
        {
          en: 'Even if [the goal] is admirable, [a policy] fails if [implementation] ignores [local stakeholders].',
          vi: 'Ngay cả khi [mục tiêu] đáng trân trọng, [chính sách] sẽ thất bại nếu [khâu thực thi] bỏ qua [các bên liên quan tại địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'bureaucracy · disproportionate · empirical',
          ipa: '/bjʊˈrɑː.krə.si · ˌdɪs.prəˈpɔːr.ʃən.ət · ɪmˈpɪr.ɪ.kəl/',
          tip: { vi: 'Nhấn đúng âm tiết trọng tâm: byoo-RAH-kruh-see, dis-pruh-POR-shuh-nuht.', en: 'Hit the main stress cleanly in each multi-syllable word.' },
          example: 'bureaucracy · disproportionate · empirical',
        },
      ],
      audioLines: [
        'Pilot programs test feasibility before national rollouts.',
        'Strategic concessions make rebuttals sound balanced.',
        'Clear benchmarks keep public spending accountable.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với cấu trúc nhượng bộ hoặc bằng chứng.', en: 'Complete all 5 Speed Drill questions with concession or evidence.' },
      ],
      voicePromptEn: 'Even if a policy goal is admirable, it must be tested through pilot programs and clear benchmarks.',
      voicePromptVi: 'Ngay cả khi mục tiêu chính sách đáng trân trọng, nó vẫn phải được kiểm chứng qua thí điểm và tiêu chí rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tranh luận chính sách trực tiếp cùng Nhà phân tích Marcus!', en: 'Day 7: Role-play a live social policy debate with Analyst Marcus!' },
      speedDrill: [
        {
          id: 'w245-sd1',
          questionEn: 'Why should cities run a pilot program before passing a permanent policy?',
          questionVi: 'Tại sao thành phố nên chạy chương trình thí điểm trước khi ban hành chính sách vĩnh viễn?',
          responseSeconds: 6,
          modelAnswerEn: 'Because a pilot lets analysts spot unintended consequences and test cost-effectiveness with lower risk.',
          hintVi: 'Dùng "unintended consequences" và "cost-effectiveness".',
        },
        {
          id: 'w245-sd2',
          questionEn: 'What is one trade-off between universal aid and means-tested programs?',
          questionVi: 'Một sự đánh đổi giữa trợ cấp phổ quát và xét theo thu nhập là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Universal aid cuts bureaucracy yet costs far more, while means-tested aid targets need yet adds paperwork.',
          hintVi: 'Đối chiếu chi phí và thủ tục hành chính.',
        },
        {
          id: 'w245-sd3',
          questionEn: 'Why is strategic concession effective in a formal debate?',
          questionVi: 'Tại sao nhượng bộ chiến lược lại hiệu quả trong tranh luận chính thức?',
          responseSeconds: 6,
          modelAnswerEn: 'Acknowledging valid opposing points builds credibility before you pivot to your stronger evidence.',
          hintVi: 'Nhấn mạnh tạo uy tín trước khi chuyển sang lập luận mạnh hơn.',
        },
        {
          id: 'w245-sd4',
          questionEn: 'How can a flat fee avoid placing a disproportionate burden on low-income residents?',
          questionVi: 'Làm thế nào để một khoản phí đồng loạt tránh gây gánh nặng không cân xứng cho người thu nhập thấp?',
          responseSeconds: 6,
          modelAnswerEn: 'By offering targeted exemptions and earmarking revenue for affordable public alternatives.',
          hintVi: 'Dùng "exemptions" và "earmarking".',
        },
        {
          id: 'w245-sd5',
          questionEn: 'What makes an empirical caveat helpful rather than weak?',
          questionVi: 'Điều gì khiến việc nêu một lưu ý thực nghiệm (caveat) trở nên hữu ích chứ không yếu thế?',
          responseSeconds: 6,
          modelAnswerEn: 'It shows you understand real-world limits and prevents opponents from attacking overgeneralizations.',
          hintVi: 'Nhấn mạnh tránh bị bắt bẻ vì khái quát hóa quá mức.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week245-roleplay',
      title: { vi: 'Nhập vai: Tranh luận chính sách giao thông & an sinh', en: 'Role-Play: Live Social Policy Debate' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Nhà phân tích chính sách Marcus', en: '8-turn structured policy debate with Analyst Marcus' },
      goal: {
        vi: 'Tranh luận mạch lạc về một chính sách xã hội cụ thể, vận dụng nhượng bộ chiến lược, bằng chứng thực nghiệm và đề xuất thí điểm.',
        en: 'Debate a concrete social policy using strategic concessions, empirical caveats, and pilot benchmarks.',
      },
      intro: {
        vi: 'Bạn tham gia phiên tranh luận chính sách về đề xuất thu phí xe cá nhân vào trung tâm để tài trợ xe buýt miễn phí cho sinh viên và người thu nhập thấp. Đối thủ tranh luận của bạn là Marcus.',
        en: 'You are in a live policy debate on charging peak-hour congestion fees to fund free bus passes for students and low-income workers. Your counterpart is Analyst Marcus.',
      },
      vocab: [
        { en: 'reinvestment', ipa: '/ˌriː.ɪnˈvest.mənt/', vi: 'tái đầu tư nguồn thu', example: 'Visible reinvestment in clean buses wins over skeptical commuters.', exampleVi: 'Việc tái đầu tư rõ ràng vào xe buýt sạch thuyết phục được những người đi làm còn hoài nghi.' },
      ],
      patterns: [
        {
          en: 'Granted, [that concern] deserves attention; even so, [empirical evidence] points to [a workable solution].',
          vi: 'Phải công nhận [mối lo đó] đáng chú ý; dù vậy, [bằng chứng thực nghiệm] chỉ ra [một giải pháp khả thi].',
        },
      ],
      pronunciation: [
        {
          sound: 'reinvestment · stakeholder',
          ipa: '/ˌriː.ɪnˈvest.mənt · ˈsteɪkˌhoʊl.dɚ/',
          tip: { vi: 'Giữ nhịp nói chắc chắn, nhấn rõ các từ nối chuyển ý.', en: 'Keep a steady cadence and stress your transition markers.' },
          example: 'reinvestment · stakeholder · empirical',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let us debate the congestion-fee proposal. Critics say a flat entry charge hits working drivers unfairly.' },
        { speaker: 'B', text: 'Granted, flat fees risk a disproportionate burden; even so, exempting shift workers and earmarking funds for buses solves that.' },
        { speaker: 'A', text: 'And what if the system creates heavy bureaucracy?' },
        { speaker: 'B', text: 'Starting with a one-year pilot program and clear benchmarks lets us measure cost-effectiveness before scaling up.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Marcus và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Marcus and self-rate.' },
      ],
      voicePromptEn: 'Granted, flat fees carry risks; even so, a pilot program with exemptions and earmarked bus reinvestment is cost-effective.',
      voicePromptVi: 'Phải công nhận phí đồng loạt có rủi ro; dù vậy, chương trình thí điểm kèm miễn giảm và tái đầu tư xe buýt rất hiệu quả chi phí.',
      nextDayTeaser: { vi: 'Tuần 246: Checkpoint 22 · Ôn tập tổng hợp Tuần 237–245!', en: 'Week 246: Checkpoint 22 · Comprehensive Review of Weeks 237–245!' },
      rolePlay: {
        scenario: { vi: 'Phiên tranh luận chính sách thu phí ùn tắc tái đầu tư xe buýt cùng Nhà phân tích Marcus.', en: 'Live debate on congestion pricing and transit reinvestment with Analyst Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Thành viên Ban Đề xuất Chính sách (Policy Proposer)',
        lines: [
          { speaker: 'partner', en: 'Welcome to the policy debate. Your team proposes a peak-hour congestion fee to fund free bus passes. Opponents say it punishes ordinary commuters. Your opening view?', vi: 'Chào mừng đến phiên tranh luận. Nhóm bạn đề xuất thu phí ùn tắc giờ cao điểm để tài trợ vé xe buýt miễn phí. Phía phản đối nói nó phạt người đi làm bình thường. Quan điểm mở đầu của bạn là gì?' },
          { speaker: 'learner', en: 'To frame the issue, gridlock costs every stakeholder time and health; our proposal pairs modest fees with earmarked reinvestment in reliable buses.', vi: 'Để đặt khung vấn đề, ùn tắc làm mọi bên liên quan tốn thời gian và sức khỏe; đề xuất của chúng tôi kết hợp mức phí vừa phải với tái đầu tư dành riêng cho xe buýt đáng tin cậy.', hint: { vi: 'Dùng "To frame the issue", "stakeholder", "earmarked reinvestment".', en: 'Use "To frame the issue", "stakeholder", and "earmarked reinvestment".' } },
          { speaker: 'partner', en: 'Still, critics argue a flat charge places a heavier burden on low-income drivers who have no train nearby.', vi: 'Dù vậy, người phản biện cho rằng mức phí đồng loạt đặt gánh nặng lớn hơn lên tài xế thu nhập thấp không có tàu gần nhà.' },
          { speaker: 'learner', en: 'Granted, disproportionate costs are a valid concern; even so, targeted exemptions for low-income and shift workers address that caveat directly.', vi: 'Phải công nhận chi phí không cân xứng là mối lo xác đáng; dù vậy, miễn giảm có mục tiêu cho người thu nhập thấp và làm ca xử lý trực tiếp lưu ý đó.', hint: { vi: 'Dùng "Granted..., even so...", "disproportionate", "caveat".', en: 'Use "Granted..., even so...", "disproportionate", and "caveat".' } },
          { speaker: 'partner', en: 'Won’t verifying exemptions create heavy bureaucracy and slow everything down?', vi: 'Việc xác minh miễn giảm chẳng phải sẽ tạo bộ máy hành chính nặng nề và làm chậm mọi thứ sao?' },
          { speaker: 'learner', en: 'Not if we automate enrollment through existing tax records, keeping the safety net simple and cost-effective.', vi: 'Không đâu nếu ta tự động hóa đăng ký qua dữ liệu thuế sẵn có, giữ mạng lưới an sinh đơn giản và hiệu quả chi phí.', hint: { vi: 'Dùng "automate enrollment", "safety net", "cost-effective".', en: 'Mention automated enrollment, safety net, and cost-effective.' } },
          { speaker: 'partner', en: 'Finally, how can voters be sure this won’t trigger unintended consequences for local shops?', vi: 'Cuối cùng, làm sao cử tri chắc chắn việc này không gây hệ quả ngoài ý muốn cho cửa hàng địa phương?' },
          { speaker: 'learner', en: 'Empirical evidence suggests walkable streets boost retail, and launching a one-year pilot program with clear benchmarks minimizes risk.', vi: 'Bằng chứng thực nghiệm cho thấy đường đi bộ thúc đẩy bán lẻ, và chạy thí điểm một năm với tiêu chí rõ giúp giảm thiểu rủi ro.', hint: { vi: 'Dùng "Empirical evidence", "pilot program", "benchmarks".', en: 'Use "Empirical evidence", "pilot program", and "benchmarks".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w245-c1', label: { vi: 'Khung tranh luận & nhượng bộ chiến lược', en: 'Policy framing & strategic concession' }, description: { vi: 'Dùng chuẩn "To frame the issue", "Granted..., even so...", "Not if...".', en: 'Framed stakeholders and conceded/rebutted cleanly.' }, maxPoints: 5 },
        { id: 'w245-c2', label: { vi: 'Từ vựng phân tích chính sách B2', en: 'B2 policy analysis vocabulary' }, description: { vi: 'Vận dụng chính xác "stakeholder", "disproportionate", "bureaucracy", "benchmarks".', en: 'Applied policy evaluation terms accurately.' }, maxPoints: 5 },
        { id: 'w245-c3', label: { vi: 'Phát âm & phong thái tranh luận', en: 'Pronunciation & debate poise' }, description: { vi: 'Nhấn chuẩn "bureaucracy", "empirical", "disproportionate".', en: 'Accurate stress and calm, persuasive poise.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_246 = buildWeekLessons({
  weekNumber: 246,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 22 · Ôn tập Tuần 237–245',
  weekTitleEn: 'Checkpoint 22 · Weeks 237–245 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint22-cities-housing-spaces',
      title: { vi: 'Ôn tập 1: Đô thị, Nhà ở & Không gian công cộng', en: 'Review 1: Cities, Housing & Civic Commons' },
      subtitle: { vi: 'affordability, gentrification, third place, civic commons, livability', en: 'Consolidate Weeks 237 & 241 urban policy language' },
      goal: {
        vi: 'Hệ thống hóa từ vựng và cấu trúc đảo ngữ B2 về đô thị hóa, nhà ở và không gian công cộng.',
        en: 'Consolidate B2 vocabulary and inversion structures on urbanization, housing, and public spaces.',
      },
      intro: {
        vi: 'Chào mừng bạn đến Checkpoint 22! Tuần 246 tổng ôn toàn bộ Module 7 (Tuần 237–245) để bạn tự tin bước sang chặng tiếp theo của B1→B2.',
        en: 'Welcome to Checkpoint 22! Week 246 reviews all of Module 7 (Weeks 237–245) so you consolidate every B2 debate skill.',
      },
      vocab: [
        { en: 'gentrification', ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/', vi: 'tái thiết khu phố làm tăng giá và đẩy cư dân cũ đi', example: 'Without tenant protections, gentrification erodes neighborhood diversity.', exampleVi: 'Nếu thiếu bảo vệ người thuê, gentrification làm xói mòn sự đa dạng khu phố.' },
        { en: 'third place', ipa: '/ˈθɝːd pleɪs/', vi: 'không gian thứ ba miễn phí ngoài nhà và chỗ làm', example: 'Parks and libraries serve as vital third places for social cohesion.', exampleVi: 'Công viên và thư viện là những không gian thứ ba thiết yếu cho gắn kết xã hội.' },
        { en: 'livability', ipa: '/ˌlɪv.əˈbɪl.ə.t̬i/', vi: 'mức độ đáng sống', example: 'Walkable streets and green belts dramatically improve urban livability.', exampleVi: 'Đường phố đi bộ và vành đai xanh nâng cao đáng kể mức độ đáng sống đô thị.' },
        { en: 'stewardship', ipa: '/ˈstuː.ɚd.ʃɪp/', vi: 'tinh thần trông nom, gìn giữ chung', example: 'Community stewardship keeps public plazas cleaner than signs alone.', exampleVi: 'Tinh thần gìn giữ cộng đồng giữ quảng trường sạch hơn là chỉ treo biển.' },
      ],
      patterns: [
        {
          en: 'Not only does [mixed-income housing] ease [the affordability crunch], but [inclusive third places] also strengthen [social cohesion].',
          vi: '[Nhà ở đa thu nhập] không chỉ giảm [áp lực chi trả], mà [không gian thứ ba bao trùm] còn tăng cường [gắn kết xã hội].',
        },
      ],
      pronunciation: [
        {
          sound: 'gentrification · livability · stewardship',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən · ˌlɪv.əˈbɪl.ə.t̬i · ˈstuː.ɚd.ʃɪp/',
          tip: { vi: 'Kiểm tra lại trọng âm trước -tion và -ity.', en: 'Double-check stress right before -tion and -ity.' },
          example: 'gentrification · livability · stewardship',
        },
      ],
      audioLines: [
        'Urbanization brings opportunity, yet unchecked sprawl and speculation threaten housing affordability.',
        'Cities improve livability when they pair high-density transit housing with free, inclusive third places.',
        'Only when municipal regulation protects the civic commons from over-commercialization does community stewardship flourish.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tổng hợp Tuần 237 & 241 và tự nói lại bằng từ của bạn.', en: 'Listen to the 3 synthesis lines and paraphrase them aloud.' },
      ],
      voicePromptEn: 'Not only does mixed-income housing ease affordability, but inclusive third places also strengthen social cohesion.',
      voicePromptVi: 'Nhà ở đa thu nhập không chỉ giảm áp lực chi trả, mà không gian thứ ba bao trùm còn tăng cường gắn kết xã hội.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập 2 – Giáo dục, Báo chí & Nghe hiểu tổng hợp!', en: 'Day 2: Review 2 – Education, Journalism & Synthesis Listening!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint22-education-media-listening',
      title: { vi: 'Ôn tập 2: Giáo dục, Báo chí & Nghe hiểu tổng hợp', en: 'Review 2: Education, Media & Listening Check' },
      subtitle: { vi: 'critical thinking, lifelong learning, echo chamber, confirmation bias, verify', en: 'Review Weeks 238 & 239 through a synthesis dialogue' },
      goal: {
        vi: 'Nghe hiểu đoạn hội thoại kết nối giáo dục phản biện với năng lực đọc hiểu truyền thông.',
        en: 'Understand a synthesis dialogue connecting critical-thinking education with media literacy.',
      },
      intro: {
        vi: 'Ngày 2 kết nối Tuần 238 (Giáo dục) và Tuần 239 (Báo chí): làm sao nhà trường giúp học sinh thoát khỏi phòng vang thông tin và biết kiểm chứng nguồn?',
        en: 'Day 2 connects Week 238 (Education) and Week 239 (Journalism): how can schools equip learners to escape echo chambers?',
      },
      vocab: [
        { en: 'media literacy', ipa: '/ˈmiː.di.ə ˈlɪt̬.ɚ.ə.si/', vi: 'năng lực đọc hiểu và đánh giá truyền thông', example: 'Integrating media literacy into the curriculum builds lifelong critical thinking.', exampleVi: 'Tích hợp năng lực truyền thông vào chương trình học xây dựng tư duy phản biện suốt đời.' },
        { en: 'confirmation bias', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/', vi: 'thiên kiến xác nhận', example: 'Recognizing confirmation bias helps readers pause before sharing clickbait.', exampleVi: 'Nhận diện thiên kiến xác nhận giúp người đọc dừng lại trước khi chia sẻ tin câu view.' },
        { en: 'micro-credential', ipa: '/ˌmaɪ.kroʊ.krəˈden.ʃəl/', vi: 'chứng chỉ kỹ năng ngắn hạn', example: 'Micro-credentials help adults reskill as digital tools evolve.', exampleVi: 'Chứng chỉ ngắn hạn giúp người lớn tái đào tạo khi công cụ số thay đổi.' },
      ],
      patterns: [
        {
          en: 'The more [schools] prioritize [critical thinking and media literacy], the better [citizens] resist [echo chambers].',
          vi: '[Nhà trường] càng ưu tiên [tư duy phản biện và năng lực truyền thông], [công dân] càng kháng cự tốt trước [phòng vang thông tin].',
        },
      ],
      pronunciation: [
        {
          sound: 'curriculum · credibility',
          ipa: '/kəˈrɪk.jə.ləm · ˌkred.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn RIK trong kuh-RIK-yuh-luhm và BIL trong kred-uh-BIL-uh-tee.', en: 'Stress RIK in curriculum and BIL in credibility.' },
          example: 'curriculum · credibility · confirmation bias',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'With misinformation spreading faster than ever, rote memorization clearly no longer prepares students for civic life.' },
        { speaker: 'B', text: 'Agreed. Integrating media literacy into the curriculum teaches young people to check primary sources instead of falling into echo chambers.' },
        { speaker: 'A', text: 'And what about adults who left school decades ago?' },
        { speaker: 'B', text: 'Lifelong learning workshops at public libraries and employer-backed micro-credentials can bridge that gap.' },
        { speaker: 'A', text: 'So critical thinking is really a lifelong habit, not just a school subject.' },
        { speaker: 'B', text: 'Exactly—especially when algorithms reward sensationalism over careful verification.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng hợp và làm quiz 3 câu.', en: 'Listen to the synthesis dialogue and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'The more schools integrate media literacy and critical thinking, the better citizens resist echo chambers.',
      voicePromptVi: 'Nhà trường càng tích hợp năng lực truyền thông và tư duy phản biện, công dân càng kháng cự tốt trước phòng vang thông tin.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập 3 – Già hóa dân số & Văn hóa làm việc toàn cầu!', en: 'Day 3: Review 3 – Aging Societies & Global Work Culture!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w246d2-q1',
            question: { vi: 'Theo người B, dạy media literacy giúp học sinh làm gì?', en: 'What does media literacy teach students according to Speaker B?' },
            options: ['To memorize more dates', 'To check primary sources instead of falling into echo chambers', 'To avoid all news'],
            correctIndex: 1,
            explanation: { vi: 'Biết kiểm tra nguồn gốc ban đầu thay vì rơi vào phòng vang thông tin.', en: 'To check primary sources instead of falling into echo chambers.' },
          },
          {
            id: 'w246d2-q2',
            question: { vi: 'Người trưởng thành có thể cập nhật kỹ năng qua đâu?', en: 'How can adults keep learning after leaving school?' },
            options: ['Library workshops and employer-backed micro-credentials', 'Stopping internet use', 'Taking standardized tests'],
            correctIndex: 0,
            explanation: { vi: 'Hội thảo tại thư viện công cộng và chứng chỉ ngắn hạn do công ty hỗ trợ.', en: 'Library workshops and employer-backed micro-credentials.' },
          },
          {
            id: 'w246d2-q3',
            question: { vi: 'Tại sao tư duy phản biện cần duy trì suốt đời?', en: 'Why must critical thinking remain a lifelong habit?' },
            options: ['Because algorithms often reward sensationalism over verification', 'Because textbooks are too heavy', 'Because libraries close early'],
            correctIndex: 0,
            explanation: { vi: 'Vì thuật toán thường ưu ái sự giật gân hơn là kiểm chứng cẩn trọng.', en: 'Because algorithms reward sensationalism over careful verification.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint22-demographics-work-culture',
      title: { vi: 'Ôn tập 3: Nhân khẩu học & Văn hóa công sở quốc tế', en: 'Review 3: Demographics & Global Work Culture' },
      subtitle: { vi: 'phased retirement, ageism, presenteeism, hierarchy, explicit', en: 'Consolidate Weeks 240 & 242 workplace and aging themes' },
      goal: {
        vi: 'Liên kết bài toán già hóa dân số với chính sách nhân sự linh hoạt và giao tiếp đa văn hóa.',
        en: 'Connect demographic aging with flexible work policies and cross-cultural communication.',
      },
      intro: {
        vi: 'Ngày 3 ôn lại Tuần 240 và 242: làm sao tổ chức toàn cầu vừa giữ chân nhân sự lớn tuổi vừa tránh presenteeism và hiểu nhầm văn hóa?',
        en: 'Day 3 reviews Weeks 240 and 242: how global teams retain older talent while avoiding presenteeism and cultural friction.',
      },
      vocab: [
        { en: 'phased retirement', ipa: '/feɪzd rɪˈtaɪr.mənt/', vi: 'nghỉ hưu từng phần', example: 'Phased retirement supports knowledge transfer without exhausting older staff.', exampleVi: 'Nghỉ hưu từng phần hỗ trợ chuyển giao tri thức mà không làm kiệt sức nhân sự lớn tuổi.' },
        { en: 'presenteeism', ipa: '/ˌprez.ənˈtiː.ɪ.zəm/', vi: 'văn hóa có mặt lấy lệ ở văn phòng', example: 'Measuring output eliminates presenteeism across global offices.', exampleVi: 'Đo lường kết quả giúp xóa bỏ văn hóa có mặt lấy lệ ở các văn phòng toàn cầu.' },
        { en: 'explicit', ipa: '/ɪkˈsplɪs.ɪt/', vi: 'rõ ràng, trực tiếp', example: 'Explicit working agreements bridge high- and low-context communication.', exampleVi: 'Quy ước làm việc rõ ràng nối liền giao tiếp ngữ cảnh cao và thấp.' },
      ],
      patterns: [
        {
          en: 'Rather than [enforcing rigid hours or stereotypes], [adaptable organizations] combine [phased retirement] with [output-based autonomy].',
          vi: 'Thay vì [áp đặt giờ giấc cứng nhắc hay định kiến], [tổ chức linh hoạt] kết hợp [nghỉ hưu từng phần] với [quyền tự chủ theo kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'presenteeism · hierarchy · explicit',
          ipa: '/ˌprez.ənˈtiː.ɪ.zəm · ˈhaɪ.ɚ.rɑːr.ki · ɪkˈsplɪs.ɪt/',
          tip: { vi: 'Giữ rõ trọng âm từng từ khóa.', en: 'Keep primary stress sharp in each keyword.' },
          example: 'presenteeism · hierarchy · explicit',
        },
      ],
      audioLines: [
        'As dependency ratios rise, workplaces can no longer afford ageism or rigid retirement cliffs.',
        'Phased retirement and caregiver leave protect senior dignity while preserving institutional knowledge.',
        'Across borders, replacing presenteeism with output-based autonomy and the right to disconnect boosts retention.',
        'Pairing cultural sensitivity with explicit written agreements keeps multigenerational, global teams aligned.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng hợp và tự nói 2 câu về môi trường làm việc lý tưởng.', en: 'Listen to the 4 lines and say 2 sentences on an ideal workplace.' },
      ],
      voicePromptEn: 'Rather than enforcing rigid hours or age stereotypes, adaptable organizations pair phased retirement with output-based autonomy.',
      voicePromptVi: 'Thay vì áp đặt giờ giấc cứng nhắc hay định kiến tuổi tác, tổ chức linh hoạt kết hợp nghỉ hưu từng phần với tự chủ theo kết quả.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập 4 – Quyền riêng tư, Nghệ thuật & Tranh luận chính sách!', en: 'Day 4: Review 4 – Privacy, Arts & Policy Debate!' },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint22-privacy-arts-policy',
      title: { vi: 'Ôn tập 4: Quyền riêng tư, Nghệ thuật & Chính sách', en: 'Review 4: Privacy, Arts & Policy Framing' },
      subtitle: { vi: 'privacy by design, adaptive reuse, pilot program, caveat, concession', en: 'Consolidate Weeks 243, 244 & 245 ethical frameworks' },
      goal: {
        vi: 'Ôn tập cách lập luận đạo đức công nghệ, bảo tồn di sản và phản biện chính sách.',
        en: 'Review tech-ethics safeguards, heritage preservation, and structured policy rebuttals.',
      },
      intro: {
        vi: 'Ngày 4 tổng ôn Tuần 243–245: bảo mật từ thiết kế, tái sử dụng thích ứng di sản và kỹ thuật nhượng bộ chiến lược.',
        en: 'Day 4 reviews Weeks 243–245: Privacy by Design, adaptive reuse of heritage, and strategic policy concessions.',
      },
      vocab: [
        { en: 'privacy by design', ipa: '/ˈpraɪ.və.si baɪ dɪˈzaɪn/', vi: 'bảo mật ngay từ thiết kế', example: 'Privacy by design proves smart cities need not become surveillance zones.', exampleVi: 'Bảo mật từ thiết kế chứng minh đô thị thông minh không cần biến thành vùng giám sát.' },
        { en: 'adaptive reuse', ipa: '/əˈdæp.tɪv ˌriːˈjuːs/', vi: 'tái sử dụng thích ứng', example: 'Adaptive reuse keeps historic landmarks vibrant without freezing neighborhoods.', exampleVi: 'Tái sử dụng thích ứng giữ công trình lịch sử sống động mà không đóng băng khu phố.' },
        { en: 'caveat', ipa: '/ˈkæv.i.ɑːt/', vi: 'lưu ý, điều kiện ngoại lệ', example: 'Empirical evidence supports the grant, with one caveat on rural access.', exampleVi: 'Bằng chứng thực nghiệm ủng hộ khoản tài trợ, với một lưu ý về tiếp cận ở nông thôn.' },
      ],
      patterns: [
        {
          en: 'Granted, [innovation and budgets] require tough choices; even so, [data minimization] and [cultural preservation] remain non-negotiable.',
          vi: 'Phải công nhận [đổi mới và ngân sách] đòi hỏi lựa chọn khó; dù vậy, [tối thiểu hóa dữ liệu] và [bảo tồn văn hóa] vẫn không thể nhân nhượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat · adaptive reuse · anonymize',
          ipa: '/ˈkæv.i.ɑːt · əˈdæp.tɪv ˌriːˈjuːs · əˈnɑː.nə.maɪz/',
          tip: { vi: 'Phát âm rõ 3 âm tiết trong KAV-ee-aht.', en: 'Articulate all three syllables in KAV-ee-aht.' },
          example: 'caveat · adaptive reuse · anonymize',
        },
      ],
      audioLines: [
        'Convenience should never come at the cost of biometric surveillance or financial exclusion.',
        'Similarly, cutting grassroots arts grants or selling historic landmarks is short-sighted.',
        'Through privacy by design, adaptive reuse, and well-measured pilot programs, cities can innovate responsibly.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện lại mẫu câu nhượng bộ "Granted..., even so...".', en: 'Listen and practice the "Granted..., even so..." concession.' },
      ],
      voicePromptEn: 'Granted, budgets and innovation require tough choices; even so, privacy by design and cultural preservation remain essential.',
      voicePromptVi: 'Phải công nhận ngân sách và đổi mới đòi hỏi lựa chọn khó; dù vậy, bảo mật từ thiết kế và bảo tồn văn hóa vẫn thiết yếu.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng kết Module 7 (1 phút không nhìn chữ)!', en: 'Day 5: Module 7 Capstone 1-Minute Synthesis Talk!' },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint22-capstone-monologue',
      title: { vi: 'Bài nói tổng kết: Xây dựng xã hội công bằng & bền vững', en: 'Capstone Talk: Building a Fair, Resilient Society' },
      subtitle: { vi: 'Tổng hợp cấu trúc đảo ngữ, so sánh kép & nhượng bộ B2', en: 'Deliver a 1-minute B2 synthesis across Module 7 themes' },
      goal: {
        vi: 'Trình bày bài nói 1 phút tổng hợp ít nhất 3 chủ đề trong Module 7 bằng cấu trúc B2 tự nhiên.',
        en: 'Deliver a 1-minute unscripted talk weaving together at least 3 Module 7 themes with natural B2 grammar.',
      },
      intro: {
        vi: 'Ngày 5 là bài kiểm tra nói tự do cấp độ B2: kết nối đô thị, truyền thông, nhân khẩu học và đạo đức chính sách thành một thông điệp mạch lạc.',
        en: 'Day 5 is your B2 speaking benchmark: weave urban policy, media trust, demographics, and ethics into one cohesive talk.',
      },
      vocab: [
        { en: 'civic trust', ipa: '/ˈsɪv.ɪk trʌst/', vi: 'niềm tin công dân', example: 'Transparent policy and fair public spaces steadily rebuild civic trust.', exampleVi: 'Chính sách minh bạch và không gian công cộng công bằng từng bước xây dựng lại niềm tin công dân.' },
      ],
      patterns: [
        {
          en: 'Ultimately, [a resilient society] depends on [transparent institutions], [inclusive spaces], and [informed citizens].',
          vi: 'Cuối cùng, [một xã hội vững vàng] phụ thuộc vào [thể chế minh bạch], [không gian bao trùm] và [công dân hiểu biết].',
        },
      ],
      pronunciation: [
        {
          sound: 'civic trust · resilient',
          ipa: '/ˈsɪv.ɪk trʌst · rɪˈzɪl.jənt/',
          tip: { vi: 'Nhấn âm 2 ZIL trong rờ-ZIL-yầnt.', en: 'Stress ZIL in rih-ZIL-yuhnt.' },
          example: 'civic trust · resilient · accountability',
        },
      ],
      audioLines: [
        'Across housing, education, journalism, and smart-city tech, one theme connects every debate in Module 7: civic trust.',
        'Not only do cities need mixed-income housing and inclusive third places, but they also need privacy by design and accountable institutions.',
        'Meanwhile, lifelong learning and phased retirement help societies adapt to longer lives without leaving workers behind.',
        'Granted, every social policy involves real trade-offs; nevertheless, pilot programs, empirical evidence, and media literacy guide fairer choices.',
        'Ultimately, a resilient society thrives when public spaces, workplaces, and digital tools are built around human dignity.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm bài nói tổng kết 1 phút của riêng bạn.', en: 'Listen to the model and record your own 1-minute capstone talk.' },
      ],
      voicePromptEn: 'Ultimately, a resilient society thrives when public spaces, workplaces, and digital tools are built around human dignity.',
      voicePromptVi: 'Cuối cùng, một xã hội vững vàng phát triển khi không gian công cộng, nơi làm việc và công cụ số được xây dựng quanh phẩm giá con người.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint 22 Speed Drill tổng hợp Tuần 237–245!', en: 'Day 6: Checkpoint 22 Comprehensive Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint22-speed-drill',
      title: { vi: 'Checkpoint 22 · Phản xạ nhanh tổng hợp B2', en: 'Checkpoint 22 · Comprehensive Speed Q&A' },
      subtitle: { vi: '5 câu hỏi phản xạ trải đều 9 tuần (237–245)', en: '5 rapid-fire B2 prompts spanning Weeks 237–245' },
      goal: {
        vi: 'Phản xạ trôi chảy trong 6 giây trên cả 5 mảng chủ đề lớn của Module 7.',
        en: 'Respond fluently within 6 seconds across all major themes of Module 7.',
      },
      intro: {
        vi: 'Bài Speed Drill hôm nay kiểm tra độ nhạy ngôn ngữ B2 của bạn qua 5 câu hỏi đại diện cho Tuần 237 đến 245.',
        en: 'Today’s Speed Drill tests your B2 agility across 5 questions representing Weeks 237 through 245.',
      },
      vocab: [
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình', example: 'Accountability links trustworthy journalism with fair city governance.', exampleVi: 'Trách nhiệm giải trình gắn kết báo chí đáng tin cậy với quản trị đô thị công bằng.' },
      ],
      patterns: [
        {
          en: 'Only when [policy] balances [innovation] with [fairness] does [public support] endure.',
          vi: 'Chỉ khi [chính sách] cân bằng [đổi mới] với [sự công bằng] thì [sự ủng hộ của công chúng] mới bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability · gentrification · surveillance',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i · ˌdʒen.trə.fəˈkeɪ.ʃən · sɚˈveɪ.ləns/',
          tip: { vi: 'Giữ tốc độ vừa phải, không nuốt âm cuối.', en: 'Keep a steady pace without dropping ending consonants.' },
          example: 'accountability · gentrification · surveillance',
        },
      ],
      audioLines: [
        'Mixed-income housing and third places anchor urban livability.',
        'Media literacy and verification counter echo chambers.',
        'Privacy by design and pilot benchmarks protect civic trust.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill questions within the target time.' },
      ],
      voicePromptEn: 'Only when social policy balances innovation with fairness and accountability does public support endure.',
      voicePromptVi: 'Chỉ khi chính sách xã hội cân bằng đổi mới với công bằng và trách nhiệm giải trình thì sự ủng hộ công chúng mới bền vững.',
      nextDayTeaser: { vi: 'Ngày 7: Hội đồng tổng kết Checkpoint 22 cùng Giám khảo Hannah!', en: 'Day 7: Checkpoint 22 Capstone Review with Examiner Hannah!' },
      speedDrill: [
        {
          id: 'w246-sd1',
          questionEn: 'How can cities address housing affordability without triggering gentrification displacement?',
          questionVi: 'Thành phố giải quyết khả năng chi trả nhà ở thế nào để tránh đẩy cư dân cũ đi?',
          responseSeconds: 6,
          modelAnswerEn: 'By pairing mixed-income zoning near transit with targeted subsidies and secure long-term leases.',
          hintVi: 'Kết hợp "mixed-income", "subsidies", "long-term leases".',
        },
        {
          id: 'w246-sd2',
          questionEn: 'Why are media literacy and critical thinking essential in modern schools?',
          questionVi: 'Tại sao năng lực truyền thông và tư duy phản biện thiết yếu trong trường học hiện đại?',
          responseSeconds: 6,
          modelAnswerEn: 'Because they help students check primary sources and resist confirmation bias inside echo chambers.',
          hintVi: 'Dùng "primary sources", "confirmation bias", "echo chambers".',
        },
        {
          id: 'w246-sd3',
          questionEn: 'How can workplaces adapt fairly to both aging populations and global remote teams?',
          questionVi: 'Nơi làm việc thích ứng công bằng thế nào với dân số già hóa và nhóm làm từ xa toàn cầu?',
          responseSeconds: 6,
          modelAnswerEn: 'By offering phased retirement, measuring output instead of presenteeism, and writing explicit agreements.',
          hintVi: 'Dùng "phased retirement", "output", "explicit agreements".',
        },
        {
          id: 'w246-sd4',
          questionEn: 'How can smart cities deliver convenience without sacrificing resident privacy?',
          questionVi: 'Đô thị thông minh mang lại tiện ích thế nào mà không hy sinh quyền riêng tư cư dân?',
          responseSeconds: 6,
          modelAnswerEn: 'Through privacy by design, immediate anonymization, cash backup options, and independent audits.',
          hintVi: 'Dùng "privacy by design", "anonymization", "audits".',
        },
        {
          id: 'w246-sd5',
          questionEn: 'What makes a pilot program valuable when debating a controversial social policy?',
          questionVi: 'Điều gì khiến chương trình thí điểm có giá trị khi tranh luận một chính sách xã hội gây tranh cãi?',
          responseSeconds: 6,
          modelAnswerEn: 'It tests empirical feasibility with clear benchmarks and catches unintended consequences before scaling up.',
          hintVi: 'Dùng "empirical", "benchmarks", "unintended consequences".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint22-roleplay',
      title: { vi: 'Nhập vai: Phỏng vấn tổng kết Checkpoint 22', en: 'Role-Play: Checkpoint 22 Civic Forum' },
      subtitle: { vi: 'Hội thoại 8 lượt tổng hợp Module 7 cùng Giám khảo Hannah', en: '8-turn B2 synthesis interview with Examiner Hannah' },
      goal: {
        vi: 'Thể hiện năng lực B2 toàn diện khi trả lời liên hoàn về đô thị, giáo dục, truyền thông, công sở, quyền riêng tư và chính sách.',
        en: 'Demonstrate full B2 fluency across urbanization, media, work culture, privacy, heritage, and policy debate.',
      },
      intro: {
        vi: 'Đây là buổi phỏng vấn tổng kết Checkpoint 22 với Giám khảo Hannah. Hãy vận dụng tự nhiên các cấu trúc đảo ngữ, nhượng bộ và từ vựng học thuật bạn đã rèn suốt 9 tuần qua!',
        en: 'Welcome to your Checkpoint 22 interview with Examiner Hannah. Draw naturally on the inversions, concessions, and B2 vocabulary you built over the past nine weeks!',
      },
      vocab: [
        { en: 'holistic', ipa: '/hoʊˈlɪs.tɪk/', vi: 'toàn diện, nhìn tổng thể các mối liên hệ', example: 'A holistic city plan links housing, transit, privacy, and green third places.', exampleVi: 'Một quy hoạch đô thị toàn diện kết nối nhà ở, giao thông, quyền riêng tư và không gian thứ ba xanh.' },
      ],
      patterns: [
        {
          en: 'Looking at [the bigger picture], [a holistic approach] connects [civic infrastructure] with [ethical safeguards].',
          vi: 'Nhìn vào [bức tranh tổng thể], [cách tiếp cận toàn diện] kết nối [hạ tầng dân sinh] với [các biện pháp bảo vệ đạo đức].',
        },
      ],
      pronunciation: [
        {
          sound: 'holistic · accountability · resilience',
          ipa: '/hoʊˈlɪs.tɪk · əˌkaʊn.t̬əˈbɪl.ə.t̬i · rɪˈzɪl.jəns/',
          tip: { vi: 'Giữ nhịp nói tự tin, ngắt nghỉ hợp lý giữa các mệnh đề B2.', en: 'Maintain confident pacing and pause cleanly between B2 clauses.' },
          example: 'holistic · accountability · resilience',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Congratulations on reaching Checkpoint 22! Looking at urbanization and public spaces, what makes a city truly livable?' },
        { speaker: 'B', text: 'Not only must cities expand mixed-income housing near transit, but they must also protect free, inclusive third places.' },
        { speaker: 'A', text: 'And how do education and journalism help citizens navigate rapid social change?' },
        { speaker: 'B', text: 'Critical thinking, media literacy, and accountable reporting help people escape echo chambers and evaluate policy with nuance.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Hannah và tự đánh giá theo rubric.', en: 'Complete the 8-turn capstone interview with Hannah and self-rate.' },
      ],
      voicePromptEn: 'A holistic civic vision connects mixed-income housing, media literacy, phased work, and privacy by design.',
      voicePromptVi: 'Một tầm nhìn công dân toàn diện kết nối nhà ở đa thu nhập, năng lực truyền thông, làm việc linh hoạt và bảo mật từ thiết kế.',
      nextDayTeaser: { vi: 'Hoàn thành Module 7! Sẵn sàng cho Module 8 (Tuần 247+)!', en: 'Module 7 complete! Ready for Module 8 (Week 247+)!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn tổng kết Module 7 (Checkpoint 22) cùng Giám khảo Hannah.', en: 'Checkpoint 22 B2 capstone civic forum with Examiner Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Ứng viên B2 tại Diễn đàn Công dân (B2 Civic Forum Candidate)',
        lines: [
          { speaker: 'partner', en: 'Welcome to Checkpoint 22! Looking back at urban challenges, how can fast-growing cities stay affordable without losing community life?', vi: 'Chào mừng đến Checkpoint 22! Nhìn lại các thách thức đô thị, thành phố tăng trưởng nhanh giữ được giá phải chăng mà không mất đời sống cộng đồng bằng cách nào?' },
          { speaker: 'learner', en: 'Not only must cities allow high-density, mixed-income housing near transit, but they must also protect free third places from over-commercialization.', vi: 'Thành phố không chỉ phải cho phép nhà ở mật độ cao, đa thu nhập gần giao thông công cộng, mà còn phải bảo vệ không gian thứ ba miễn phí khỏi thương mại hóa quá mức.', hint: { vi: 'Dùng "Not only must...", "mixed-income", "third places".', en: 'Use "Not only must...", "mixed-income", and "third places".' } },
          { speaker: 'partner', en: 'Strong start. Shifting to schools and news, how do we help citizens avoid polarization online?', vi: 'Mở đầu rất tốt. Chuyển sang trường học và tin tức, ta giúp công dân tránh phân cực trực tuyến thế nào?' },
          { speaker: 'learner', en: 'The more curricula emphasize critical thinking and media literacy, the better readers spot confirmation bias, check primary sources, and escape echo chambers.', vi: 'Chương trình học càng nhấn mạnh tư duy phản biện và năng lực truyền thông, người đọc càng dễ nhận ra thiên kiến xác nhận, kiểm tra nguồn gốc và thoát phòng vang.', hint: { vi: 'Dùng "The more..., the better...", "media literacy", "echo chambers".', en: 'Use "The more..., the better...", "media literacy", and "echo chambers".' } },
          { speaker: 'partner', en: 'That connects well. What about aging workforces and cross-cultural teams—how should modern workplaces adapt?', vi: 'Kết nối rất hay. Còn lực lượng lao động già hóa và nhóm đa văn hóa—công sở hiện đại nên thích nghi ra sao?' },
          { speaker: 'learner', en: 'Rather than tolerating ageism or presenteeism, employers should offer phased retirement, measure output, and use explicit working agreements.', vi: 'Thay vì dung túng kỳ thị tuổi tác hay presenteeism, doanh nghiệp nên cung cấp nghỉ hưu từng phần, đo lường kết quả và dùng quy ước làm việc rõ ràng.', hint: { vi: 'Dùng "Rather than...", "phased retirement", "presenteeism", "explicit".', en: 'Use "Rather than...", "phased retirement", "presenteeism", and "explicit".' } },
          { speaker: 'partner', en: 'Finally, when cities adopt smart-tech or debate cultural budgets, how do we keep policy both innovative and fair?', vi: 'Cuối cùng, khi thành phố áp dụng công nghệ thông minh hay tranh luận ngân sách văn hóa, làm sao để chính sách vừa đổi mới vừa công bằng?' },
          { speaker: 'learner', en: 'Granted, budgets and tech bring tough trade-offs; even so, privacy by design, adaptive reuse of heritage, and empirical pilot programs protect civic trust.', vi: 'Phải công nhận ngân sách và công nghệ mang lại đánh đổi khó; dù vậy, bảo mật từ thiết kế, tái sử dụng thích ứng di sản và thí điểm thực nghiệm bảo vệ niềm tin công dân.', hint: { vi: 'Dùng "Granted..., even so...", "privacy by design", "adaptive reuse", "pilot programs".', en: 'Use "Granted..., even so...", "privacy by design", "adaptive reuse", and "pilot programs".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w246-c1', label: { vi: 'Làm chủ ngữ pháp B2 xuyên suốt 9 tuần', en: 'B2 grammar mastery across 9 weeks' }, description: { vi: 'Kết hợp nhuần nhuyễn đảo ngữ, so sánh kép, câu điều kiện và nhượng bộ.', en: 'Combined inversion, double comparatives, and concessions fluently.' }, maxPoints: 5 },
        { id: 'w246-c2', label: { vi: 'Vốn từ vựng Module 7 chính xác & đa dạng', en: 'Accurate Module 7 vocabulary range' }, description: { vi: 'Vận dụng tự nhiên từ vựng đô thị, giáo dục, truyền thông, công sở, dữ liệu và di sản.', en: 'Applied domain vocabulary accurately across all topics.' }, maxPoints: 5 },
        { id: 'w246-c3', label: { vi: 'Phát âm chuẩn & phong thái diễn đạt tự tin', en: 'Clear pronunciation & confident delivery' }, description: { vi: 'Giữ trọng âm từ học thuật chuẩn xác và nhịp nói mạch lạc.', en: 'Accurate multi-syllable stress and cohesive pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_242_TO_246: LessonDay[] = [
  ...WEEK_242,
  ...WEEK_243,
  ...WEEK_244,
  ...WEEK_245,
  ...WEEK_246,
];
