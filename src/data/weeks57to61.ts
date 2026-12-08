import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_57 = buildWeekLessons({
  weekNumber: 57,
  level: 'Level A1→A2',
  weekTitleVi: 'Văn phòng & Dụng cụ làm việc',
  weekTitleEn: 'Office Tools, Deadlines & Colleagues',
  days: [
    {
      dayNumber: 1,
      slug: 'office-tools-vocabulary',
      title: { vi: 'Dụng cụ văn phòng & Bàn làm việc', en: 'Office Tools & Desk Essentials' },
      subtitle: { vi: 'printer, stapler, charger, folder, sticky note', en: 'Name everyday office supplies clearly' },
      goal: {
        vi: 'Gọi tên và hỏi mượn các dụng cụ văn phòng quen thuộc bằng tiếng Anh tự nhiên.',
        en: 'Name and borrow common office tools naturally.',
      },
      intro: {
        vi: 'Tuần 57 mở đầu chặng Công việc & Dịch vụ (A1→A2)! Hôm nay bạn sẽ làm quen với các vật dụng trên bàn làm việc và cách hỏi mượn đồng nghiệp.',
        en: 'Welcome to Module 3! Today you will learn essential desk items and how to ask coworkers for them.',
      },
      vocab: [
        { en: 'printer', ipa: '/ˈprɪn.tɚ/', vi: 'máy in', example: 'The printer on the second floor is out of paper.' },
        { en: 'stapler', ipa: '/ˈsteɪ.plɚ/', vi: 'cái dập ghim', example: 'Do you have a stapler I can borrow?' },
        { en: 'charger', ipa: '/ˈtʃɑːr.dʒɚ/', vi: 'cục sạc', example: 'I forgot my laptop charger at home.' },
        { en: 'folder', ipa: '/ˈfoʊl.dɚ/', vi: 'bìa hồ sơ / thư mục', example: 'Put the signed contracts in the blue folder.' },
        { en: 'sticky note', ipa: '/ˈstɪk.i noʊt/', vi: 'giấy ghi chú dán', example: 'I left a sticky note on your monitor.' },
      ],
      patterns: [
        {
          en: 'Do you have a [stapler] I could borrow for a second?',
          vi: 'Bạn có [cái dập ghim] cho mình mượn một lát được không?',
        },
        {
          en: 'Where is the [printer] in this office?',
          vi: '[Máy in] ở văn phòng này đặt ở đâu vậy?',
        },
      ],
      pronunciation: [
        {
          sound: 'printer /ˈprɪn.tɚ/ · stapler /ˈsteɪ.plɚ/',
          tip: {
            vi: 'Đuôi -er đọc cong lưỡi nhẹ /ɚ/ (tiếng Anh Mỹ). Chữ "stapler" đọc là STÂY-plờ, không đọc là "sờ-táp-lơ".',
            en: 'Use a light r-colored schwa /ɚ/ for -er endings; stress STAY in STAY-pler.',
          },
          example: 'printer · stapler · charger · folder',
        },
      ],
      audioLines: [
        'Excuse me, do you have a stapler I could borrow for a second?',
        'Sure! It is right next to the sticky notes on my desk.',
        'Thanks! Also, where is the color printer? I need to print this report.',
        'It is down the hall, across from the meeting room.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý trọng âm của từ vựng.', en: 'Listen to the 4 lines and notice word stress.' },
        { vi: 'Thu âm câu hỏi mượn đồ dùng văn phòng.', en: 'Record yourself asking to borrow an office item.' },
      ],
      voicePromptEn: 'Excuse me, do you have a stapler I could borrow? Also, where is the printer?',
      voicePromptVi: 'Xin lỗi, bạn có cái dập ghim cho mình mượn không? Với lại máy in ở đâu vậy?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hiểu về deadline & phân công việc!', en: 'Day 2: Listening about deadlines & tasks!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn vị trí của máy in.', en: 'Listen and choose where the printer is.' },
        items: [
          {
            id: 'w57d1-q1',
            question: { vi: 'Máy in màu nằm ở đâu?', en: 'Where is the color printer?' },
            options: ['Trên bàn của đồng nghiệp', 'Cuối hành lang, đối diện phòng họp', 'Ngay cạnh giá để tài liệu'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "It is down the hall, across from the meeting room."', en: 'Down the hall, across from the meeting room.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'deadlines-listening',
      title: { vi: 'Nghe sâu: Hạn chót & Tiến độ công việc', en: 'Deep Listening: Deadlines & Progress' },
      subtitle: { vi: 'deadline, due, submit, on track, behind schedule', en: 'Catch dates, due times & task status' },
      goal: {
        vi: 'Nghe bắt chính xác thời hạn (deadline) và trạng thái công việc của đồng nghiệp.',
        en: 'Catch exact deadlines and work progress updates by ear.',
      },
      intro: {
        vi: 'Trong công việc, nghe nhầm "Friday" thành "Thursday" hay "5 p.m." thành "3 p.m." rất dễ gây trễ hẹn. Cùng luyện nghe bắt deadline nhé!',
        en: 'Missing a deadline detail causes delays. Practice catching exact due dates and times today!',
      },
      vocab: [
        { en: 'deadline', ipa: '/ˈded.laɪn/', vi: 'hạn chót', example: 'The deadline for the report is Friday at 4 p.m.' },
        { en: 'due', ipa: '/duː/', vi: 'đến hạn nộp', example: 'When is the budget sheet due?' },
        { en: 'submit', ipa: '/səbˈmɪt/', vi: 'nộp / gửi lên', example: 'Please submit your slides before noon.' },
        { en: 'on track', ipa: '/ɑːn træk/', vi: 'đúng tiến độ', example: 'Everything is on track for tomorrow.' },
      ],
      patterns: [
        {
          en: 'The [report] is due on [Thursday] by [5 p.m.].',
          vi: '[Báo cáo] đến hạn nộp vào [thứ Năm] trước [5 giờ chiều].',
        },
        {
          en: 'Are we still on track for the [Friday] deadline?',
          vi: 'Chúng ta vẫn đúng tiến độ cho hạn chót [thứ Sáu] chứ?',
        },
      ],
      pronunciation: [
        {
          sound: 'submit /səbˈmɪt/ · deadline /ˈded.laɪn/',
          tip: {
            vi: 'Submit nhấn âm 2 MIT (sờb-MIT). Deadline nhấn âm 1 DED (ĐÉT-lai).',
            en: 'Stress MIT in sub-MIT and DEAD in DEAD-line.',
          },
          example: 'deadline · due · submit · on track',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi Linh, are we still on track for the client presentation?' },
        { speaker: 'B', text: 'Almost! I am finishing the final slides this afternoon.' },
        { speaker: 'A', text: 'Great. Just remember the deadline is Thursday at 3 p.m., not Friday.' },
        { speaker: 'B', text: 'Got it! I will submit the deck before noon on Thursday.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và trả lời 2 câu hỏi kiểm tra.', en: 'Listen twice without text and answer the quiz.' },
        { vi: 'Nhại theo đoạn hội thoại về hạn nộp slide.', en: 'Shadow the dialogue about the slide deadline.' },
      ],
      voicePromptEn: 'The deadline is Thursday at 3 p.m. Everything is on track, and I will submit it before noon.',
      voicePromptVi: 'Hạn chót là thứ Năm lúc 3 giờ chiều. Mọi thứ đang đúng tiến độ và tôi sẽ nộp trước trưa.',
      nextDayTeaser: { vi: 'Ngày 3: Giới thiệu đồng nghiệp & phòng ban!', en: 'Day 3: Talking about colleagues & departments!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại giữa hai đồng nghiệp và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answers.' },
        items: [
          {
            id: 'w57d2-q1',
            question: { vi: 'Hạn chót thực sự của bài thuyết trình là khi nào?', en: 'When is the actual deadline for the presentation?' },
            options: ['Thứ Năm lúc 3 giờ chiều', 'Thứ Sáu lúc 3 giờ chiều', 'Chiều nay trước 5 giờ'],
            correctIndex: 0,
            explanation: { vi: 'Người A nhắc: "the deadline is Thursday at 3 p.m., not Friday."', en: 'Thursday at 3 p.m., not Friday.' },
          },
          {
            id: 'w57d2-q2',
            question: { vi: 'Linh dự định nộp bài lúc nào?', en: 'When will Linh submit the deck?' },
            options: ['Chiều thứ Năm', 'Trước 12 giờ trưa thứ Năm', 'Sáng thứ Sáu'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "I will submit the deck before noon on Thursday."', en: 'Before noon on Thursday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'colleagues-departments',
      title: { vi: 'Đồng nghiệp & Các phòng ban', en: 'Colleagues & Departments' },
      subtitle: { vi: 'colleague, supervisor, HR, marketing, in charge of', en: 'Describe roles and teams at work' },
      goal: {
        vi: 'Nói được ai làm ở phòng nào và phụ trách công việc gì.',
        en: 'Explain who works in which department and what they handle.',
      },
      intro: {
        vi: 'Khi đi làm ở môi trường quốc tế, bạn sẽ thường xuyên giới thiệu đồng nghiệp hoặc hỏi xem ai phụ trách việc gì. Cùng học các cụm từ chuẩn nhé!',
        en: 'Learn how to introduce coworkers and ask who is in charge of a task.',
      },
      vocab: [
        { en: 'colleague', ipa: '/ˈkɑː.liːɡ/', vi: 'đồng nghiệp', example: 'He is my colleague from the design team.' },
        { en: 'supervisor', ipa: '/ˈsuː.pɚ.vaɪ.zɚ/', vi: 'người quản lý trực tiếp', example: 'Let me check with my supervisor first.' },
        { en: 'in charge of', ipa: '/ɪn tʃɑːrdʒ əv/', vi: 'phụ trách', example: 'Minh is in charge of social media.' },
        { en: 'department', ipa: '/dɪˈpɑːrt.mənt/', vi: 'phòng ban', example: 'She works in the finance department.' },
      ],
      patterns: [
        {
          en: '[Lan] is in charge of [customer support].',
          vi: '[Lan] phụ trách mảng [chăm sóc khách hàng].',
        },
        {
          en: 'Who should I talk to about [the invoice]?',
          vi: 'Tôi nên nói chuyện với ai về [hóa đơn] ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'colleague /ˈkɑː.liːɡ/ · supervisor /ˈsuː.pɚ.vaɪ.zɚ/',
          tip: {
            vi: 'Colleague chỉ có 2 âm tiết: CÁ-liig (không đọc thành "co-li-giu"). Supervisor nhấn âm 1 SU.',
            en: 'Colleague has two syllables: KAH-leeg; stress SU in SU-per-vi-sor.',
          },
          example: 'colleague · supervisor · department · in charge of',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Who is in charge of office supplies in this department?' },
        { speaker: 'B', text: 'That is Hoa. She sits next to the HR supervisor.' },
        { speaker: 'A', text: 'Thanks! And is Nam in the marketing team?' },
        { speaker: 'B', text: 'Yes, he is my colleague on the marketing team.' },
      ],
      missionSteps: [
        { vi: 'Nghe phân biệt các phòng ban và vai trò trong audio.', en: 'Listen and identify the roles in the audio.' },
        { vi: 'Thu âm giới thiệu 1 đồng nghiệp và công việc họ phụ trách.', en: 'Record introducing a colleague and their role.' },
      ],
      voicePromptEn: 'Hoa is in charge of office supplies, and Nam is my colleague on the marketing team.',
      voicePromptVi: 'Hoa phụ trách văn phòng phẩm, còn Nam là đồng nghiệp của tôi ở nhóm marketing.',
      nextDayTeaser: { vi: 'Ngày 4: Chia sẻ tình trạng công việc (bận, xong, cần hỗ trợ)!', en: 'Day 4: Sharing work status & asking for help!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn người phụ trách đúng.', en: 'Listen and choose the person in charge.' },
        items: [
          {
            id: 'w57d3-q1',
            question: { vi: 'Ai là người phụ trách văn phòng phẩm?', en: 'Who is in charge of office supplies?' },
            options: ['Nam', 'Hoa', 'Người quản lý nhân sự (HR supervisor)'],
            correctIndex: 1,
            explanation: { vi: 'Người B trả lời: "That is Hoa. She sits next to the HR supervisor."', en: 'Hoa is in charge of office supplies.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'work-status-updates',
      title: { vi: 'Cập nhật tiến độ & Nhờ đồng nghiệp hỗ trợ', en: 'Status Updates & Asking for a Hand' },
      subtitle: { vi: 'Swamped / Caught up / Give me a hand / Take a look', en: 'Share workload status clearly' },
      goal: {
        vi: 'Báo được tình trạng đang bận, đã xong hay cần người xem giúp một tay.',
        en: 'Report whether you are busy, caught up, or need a quick hand.',
      },
      intro: {
        vi: 'Không cần câu dài phức tạp: chỉ cần vài cụm tự nhiên như "I am swamped" hay "Could you take a look?" là đồng nghiệp hiểu ngay!',
        en: 'Short natural phrases like "I am swamped" or "take a look" keep teamwork smooth.',
      },
      vocab: [
        { en: 'swamped', ipa: '/swɑːmpt/', vi: 'ngập đầu việc / rất bận', example: 'Sorry, I am swamped with emails this morning.' },
        { en: 'give me a hand', ipa: '/ɡɪv miː ə hænd/', vi: 'giúp tôi một tay', example: 'Could you give me a hand with these boxes?' },
        { en: 'take a look', ipa: '/teɪk ə lʊk/', vi: 'xem qua giúp', example: 'Can you take a look at this draft?' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'hoàn tất / gói gọn', example: 'I will wrap up the report by 4 p.m.' },
      ],
      patterns: [
        {
          en: 'I am a bit swamped right now. Can I [get back to you at 2 p.m.]?',
          vi: 'Hiện tại mình hơi ngập việc một chút. Mình [phản hồi bạn lúc 2 giờ chiều] được không?',
        },
        {
          en: 'Could you take a look at [this file] when you have a minute?',
          vi: 'Khi nào rảnh bạn xem qua giúp mình [tệp này] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'swamped /swɑːmpt/ · wrap up /ræp ʌp/',
          tip: {
            vi: 'Swamped kết thúc bằng cụm phụ âm /mpt/, đọc gọn âm cuối /t/. "Wrap up" nối âm thành RĂP-pắp.',
            en: 'Keep the /mpt/ ending crisp in swamped; link wrap‿up smoothly.',
          },
          example: 'swamped · wrap up · take a look · give me a hand',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Tuan, how is the monthly report going?' },
        { speaker: 'B', text: 'I am a bit swamped today, so I am wrapping it up now.' },
        { speaker: 'A', text: 'Do you want me to give you a hand with the charts?' },
        { speaker: 'B', text: 'That would be great! Could you take a look at page three?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi hiểu bài.', en: 'Listen to the dialogue and answer the comprehension check.' },
        { vi: 'Thu âm câu xin đồng nghiệp xem qua tài liệu giúp mình.', en: 'Record asking a coworker to take a look at a file.' },
      ],
      voicePromptEn: 'I am a bit swamped right now, but I will wrap this up soon. Could you take a look at page three?',
      voicePromptVi: 'Hiện tại mình hơi bận một chút, nhưng mình sẽ xong sớm. Bạn xem qua trang ba giúp mình được không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói trọn 1 phút về ngày làm việc của bạn!', en: 'Day 5: 1-minute talk about your workday!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn việc người A đề nghị giúp.', en: 'Listen and choose what Speaker A offers to help with.' },
        items: [
          {
            id: 'w57d4-q1',
            question: { vi: 'Người A đề nghị giúp Tuấn việc gì?', en: 'What does Speaker A offer to help Tuan with?' },
            options: ['Gửi email cho khách hàng', 'Làm phần biểu đồ (charts)', 'In báo cáo ở phòng họp'],
            correctIndex: 1,
            explanation: { vi: 'Người A hỏi: "Do you want me to give you a hand with the charts?"', en: 'Helping with the charts.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'describing-workday',
      title: { vi: 'Nối câu: Kể về công việc & deadline hôm nay', en: 'Connected Speech: Your Workday & Deadlines' },
      subtitle: { vi: 'Mở đầu → Dụng cụ/Nhiệm vụ → Deadline → Nhờ hỗ trợ', en: '4-part workday update' },
      goal: {
        vi: 'Tự tin nói liền mạch 4–5 câu về việc bạn đang làm và hạn hoàn thành.',
        en: 'Deliver a smooth 4–5 sentence update about your current tasks and deadlines.',
      },
      intro: {
        vi: 'Ghép toàn bộ từ vựng tuần 57 thành một đoạn cập nhật công việc ngắn gọn để dùng trong buổi check-in buổi sáng!',
        en: 'Combine this week’s vocabulary into a crisp morning check-in update!',
      },
      vocab: [
        { en: 'priority', ipa: '/praɪˈɔːr.ə.ti/', vi: 'việc ưu tiên', example: 'Finishing the client deck is my top priority.' },
        { en: 'check-in', ipa: '/ˈtʃek.ɪn/', vi: 'buổi cập nhật nhanh', example: 'We have a quick morning check-in at 9.' },
      ],
      patterns: [
        {
          en: 'Today my top priority is […]. It is due […], and everything is on track.',
          vi: 'Hôm nay ưu tiên hàng đầu của tôi là […]. Hạn nộp là […], và mọi thứ đang đúng tiến độ.',
        },
      ],
      pronunciation: [
        {
          sound: 'priority /praɪˈɔːr.ə.ti/',
          tip: {
            vi: 'Priority nhấn âm 2 OR: prai-O-rơ-ti.',
            en: 'Stress OR in pri-OR-i-ty.',
          },
          example: 'priority · deadline · on track · wrap up',
        },
      ],
      audioLines: [
        'Good morning everyone! Today my top priority is the budget folder.',
        'The deadline is 4 p.m., and so far everything is on track.',
        'I just need to print two copies once the printer is free.',
        'If anyone has a spare charger, please let me know!',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu 2 lần rồi nhại theo từng câu.', en: 'Listen twice and shadow sentence by sentence.' },
        { vi: 'Thu âm đoạn cập nhật công việc dài 30–45 giây.', en: 'Record your 30–45 second workday update.' },
      ],
      voicePromptEn: 'Today my top priority is the monthly report. The deadline is 4 p.m., and everything is on track.',
      voicePromptVi: 'Hôm nay ưu tiên hàng đầu của tôi là báo cáo tháng. Hạn chót là 4 giờ chiều và mọi thứ đang đúng tiến độ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ văn phòng!', en: 'Day 6: Office Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week57-drill',
      title: { vi: 'Phản xạ nhanh Tình huống Văn phòng', en: 'Speed Drill: Office & Deadlines' },
      subtitle: { vi: 'Bật câu hỏi mượn đồ, báo deadline & xin hỗ trợ trong 4–5 giây', en: '4-second office reflexes' },
      goal: {
        vi: 'Phản xạ tức thì khi đồng nghiệp hỏi tiến độ hoặc cần mượn đồ.',
        en: 'Respond immediately to common office and deadline questions.',
      },
      intro: {
        vi: '4 tình huống văn phòng thực tế — trả lời nhanh trước khi hết giờ!',
        en: '4 real office prompts—answer fast before the timer runs out!',
      },
      vocab: [
        { en: 'spare', ipa: '/sper/', vi: 'dư / dự phòng', example: 'Do you have a spare USB cable?' },
      ],
      patterns: [
        {
          en: 'It is due on [Friday], and we are on track.',
          vi: 'Hạn nộp là [thứ Sáu], và chúng ta đang đúng tiến độ.',
        },
      ],
      pronunciation: [
        {
          sound: 'spare /sper/ · due /duː/',
          tip: {
            vi: 'Đọc rõ phụ âm đầu sp- trong spare, không thêm âm "ờ" thành "sờ-pe".',
            en: 'Start cleanly with /sp/ in spare without adding an extra vowel.',
          },
          example: 'spare · stapler · due · on track',
        },
      ],
      audioLines: [
        'Do you have a spare charger? Yes, it is on my desk.',
        'When is the report due? It is due tomorrow at noon.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'The report is due on Friday at 3 p.m., and we are on track.',
      voicePromptVi: 'Báo cáo đến hạn vào thứ Sáu lúc 3 giờ chiều, và chúng ta đang đúng tiến độ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi công việc với đồng nghiệp!', en: 'Day 7: Office Colleague Role-Play!' },
      speedDrill: [
        { id: 'w57-sd1', promptEn: 'Ask a colleague to borrow a stapler.', promptVi: 'Hỏi mượn đồng nghiệp cái dập ghim.', sampleAnswerEn: 'Do you have a stapler I could borrow?', sampleAnswerVi: 'Bạn có cái dập ghim cho mình mượn không?', targetSeconds: 4 },
        { id: 'w57-sd2', promptEn: 'When is the presentation due?', promptVi: 'Đồng nghiệp hỏi: Khi nào đến hạn nộp bài thuyết trình?', sampleAnswerEn: 'The deadline is Thursday at 3 p.m.', sampleAnswerVi: 'Hạn chót là thứ Năm lúc 3 giờ chiều.', targetSeconds: 4 },
        { id: 'w57-sd3', promptEn: 'Tell your teammate you are very busy right now.', promptVi: 'Nói với đồng đội là bạn đang rất ngập việc lúc này.', sampleAnswerEn: 'Sorry, I am a bit swamped right now.', sampleAnswerVi: 'Xin lỗi, hiện tại mình hơi ngập việc một chút.', targetSeconds: 4 },
        { id: 'w57-sd4', promptEn: 'Ask your colleague to check your draft.', promptVi: 'Nhờ đồng nghiệp xem qua bản nháp giúp bạn.', sampleAnswerEn: 'Could you take a look at this draft?', sampleAnswerVi: 'Bạn xem qua bản nháp này giúp mình được không?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week57-roleplay',
      title: { vi: 'Nhập vai: Trao đổi deadline & dụng cụ tại văn phòng', en: 'Role-Play: Office Desk & Deadline Check-In' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng đồng nghiệp Maya', en: '4-turn office dialogue with Maya' },
      goal: {
        vi: 'Hỏi mượn đồ, báo tiến độ deadline và nhờ đồng nghiệp xem giúp tài liệu.',
        en: 'Borrow an office item, report a deadline, and ask for a quick review.',
      },
      intro: {
        vi: 'Cùng đồng nghiệp Maya kiểm tra tiến độ báo cáo buổi sáng và chuẩn bị in tài liệu nhé!',
        en: 'Check in with your coworker Maya about today’s report and printing!',
      },
      vocab: [
        { en: 'ready to print', ipa: '/ˈred.i tə prɪnt/', vi: 'sẵn sàng để in', example: 'The final file is ready to print.' },
      ],
      patterns: [
        {
          en: 'We are on track for the [4 p.m.] deadline. Could you take a look?',
          vi: 'Chúng ta đang đúng tiến độ cho hạn [4 giờ chiều]. Bạn xem qua giúp mình nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'ready to print',
          tip: {
            vi: 'Đọc lướt "to" thành /tə/: RE-đi tơ PRINT.',
            en: 'Reduce "to" to /tə/ in ready to print.',
          },
          example: 'ready to print · on track · sticky note',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Morning! Are we on track for the 4 p.m. client deadline?' },
        { speaker: 'B', text: 'Yes, I am wrapping up the folder now. Could you take a look at page two?' },
        { speaker: 'A', text: 'Sure! Do you need the stapler or sticky notes after you print?' },
        { speaker: 'B', text: 'Yes please, I will borrow your stapler in five minutes.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Maya và tự chấm điểm.', en: 'Finish the role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'Yes, we are on track for 4 p.m. Could you take a look at page two?',
      voicePromptVi: 'Vâng, chúng ta đang đúng tiến độ cho 4 giờ chiều. Bạn xem qua trang hai giúp mình nhé?',
      nextDayTeaser: { vi: 'Tuần 58: Xin phép & Nhờ vả khéo léo (Would you mind…?)!', en: 'Week 58: Polite Requests!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi nhanh tại bàn làm việc với đồng nghiệp Maya.', en: 'Quick desk check-in with your colleague Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! How is the report going? Are we on track for 4 p.m.?', vi: 'Chào bạn! Báo cáo sao rồi? Mình vẫn kịp hạn 4 giờ chiều chứ?' },
          { speaker: 'learner', en: 'Yes, everything is on track. Could you take a look at my draft?', vi: 'Ừ, mọi thứ vẫn đúng tiến độ. Bạn xem qua bản nháp giúp mình được không?' },
          { speaker: 'partner', en: 'Looks great! By the way, do you need the stapler or a folder?', vi: 'Ổn lắm đó! À, bạn có cần cái dập ghim hay bìa hồ sơ không?' },
          { speaker: 'learner', en: 'Yes, do you have a stapler I could borrow for a second? Thanks!', vi: 'Có, bạn cho mình mượn cái dập ghim một lát nhé? Cảm ơn bạn!' },
        ],
      },
      rubricCriteria: [
        { id: 'w57-c1', label: { vi: 'Báo đúng tiến độ & deadline bằng on track / due', en: 'Reported progress clearly using on track / due' }, description: { vi: 'Tự đánh giá mức độ rõ ràng và tự nhiên khi nói.', en: 'Self-assess clarity and naturalness.' }, maxPoints: 5 },
        { id: 'w57-c2', label: { vi: 'Hỏi mượn đồ & nhờ xem giúp tự nhiên', en: 'Asked to borrow tools and requested a review politely' }, description: { vi: 'Tự đánh giá mức độ rõ ràng và tự nhiên khi nói.', en: 'Self-assess clarity and naturalness.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_58 = buildWeekLessons({
  weekNumber: 58,
  level: 'Level A1→A2',
  weekTitleVi: 'Xin phép & Nhờ vả khéo léo',
  weekTitleEn: 'Polite Requests: Would you mind…? / Could I…?',
  days: [
    {
      dayNumber: 1,
      slug: 'could-i-polite-requests',
      title: { vi: 'Xin phép lịch sự với Could I / May I', en: 'Polite Permission: Could I / May I…?' },
      subtitle: { vi: 'Could I…? / May I…? / Is it okay if…?', en: 'Ask permission politely at work' },
      goal: {
        vi: 'Xin phép sếp hoặc đồng nghiệp (về sớm, đổi ca, mượn phòng) một cách lịch sự.',
        en: 'Ask supervisors or coworkers for permission politely.',
      },
      intro: {
        vi: 'Ở trình độ A1→A2, thay vì nói "I want to leave early", dùng "Could I…" hoặc "Is it okay if I…" sẽ giúp bạn chuyên nghiệp và dễ được đồng ý hơn hẳn!',
        en: 'Upgrade from "I want…" to "Could I…" and "Is it okay if I…" for polite workplace requests.',
      },
      vocab: [
        { en: 'leave early', ipa: '/liːv ˈɝː.li/', vi: 'về sớm', example: 'Could I leave 30 minutes early today?' },
        { en: 'step out', ipa: '/step aʊt/', vi: 'ra ngoài một lát', example: 'May I step out to take a quick call?' },
        { en: 'switch shifts', ipa: '/swɪtʃ ʃɪfts/', vi: 'đổi ca làm', example: 'Is it okay if we switch shifts on Friday?' },
        { en: 'day off', ipa: '/deɪ ɔːf/', vi: 'ngày nghỉ phép', example: 'Could I take a day off next Monday?' },
      ],
      patterns: [
        {
          en: 'Could I [leave a bit early today] if I finish my tasks?',
          vi: 'Nếu tôi làm xong việc thì tôi có thể [về sớm một chút hôm nay] không?',
        },
        {
          en: 'Is it okay if I [use this meeting room for 15 minutes]?',
          vi: 'Tôi [dùng phòng họp này 15 phút] có tiện không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'Could I /kʊd aɪ/ · switch shifts /swɪtʃ ʃɪfts/',
          tip: {
            vi: 'Nối mượt Could‿I thành CÚ-đai. Chú ý giữ âm /tʃ/ ở switch trước âm /ʃ/ ở shifts.',
            en: 'Link Could‿I smoothly; keep /tʃ/ distinct before /ʃ/ in switch shifts.',
          },
          example: 'Could I · May I · switch shifts · day off',
        },
      ],
      audioLines: [
        'Excuse me, could I step out for five minutes to take a phone call?',
        'Of course, go right ahead.',
        'Also, is it okay if I leave 20 minutes early today? My report is already done.',
        'Sure, no problem at all. See you tomorrow!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu xin phép và chú ý ngữ điệu lên nhẹ ở cuối câu hỏi.', en: 'Listen to the 4 lines and notice the polite rising tone.' },
        { vi: 'Thu âm câu xin phép về sớm hoặc ra ngoài nghe điện thoại.', en: 'Record a polite permission request.' },
      ],
      voicePromptEn: 'Excuse me, could I step out for five minutes? Is it okay if I leave a bit early today?',
      voicePromptVi: 'Xin lỗi, tôi ra ngoài năm phút được không? Hôm nay tôi về sớm một chút có tiện không ạ?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hiểu cấu trúc Would you mind…?', en: 'Day 2: Listening to "Would you mind…?"' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn lý do người nói xin về sớm.', en: 'Listen and choose why the speaker asks to leave early.' },
        items: [
          {
            id: 'w58d1-q1',
            question: { vi: 'Tại sao người nói xin về sớm 20 phút?', en: 'Why does the speaker ask to leave 20 minutes early?' },
            options: ['Vì bị ốm', 'Vì đã hoàn thành xong báo cáo', 'Vì phải đi đón con'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "My report is already done."', en: 'Their report is already done.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'would-you-mind-listening',
      title: { vi: 'Nghe sâu: Nhờ vả khéo với Would you mind…?', en: 'Deep Listening: "Would you mind…?"' },
      subtitle: { vi: 'Would you mind + V-ing? / Not at all!', en: 'Understand polite requests and "Not at all"' },
      goal: {
        vi: 'Hiểu đúng câu trả lời của "Would you mind…?" (No / Not at all = Đồng ý!).',
        en: 'Understand that "Not at all" or "No problem" means YES to "Would you mind…?"',
      },
      intro: {
        vi: 'Rất nhiều bạn nhầm khi nghe "Would you mind closing the door?" rồi đáp "Yes" (tức là "Có, tôi phiền đấy!"). Hôm nay ta luyện nghe và đáp chuẩn: "Not at all!" (Không phiền chút nào!).',
        en: 'Careful! Saying "Not at all!" means you are happy to help with "Would you mind…?"',
      },
      vocab: [
        { en: 'Would you mind…?', ipa: '/wʊd juː maɪnd/', vi: 'Bạn có phiền… không?', example: 'Would you mind turning down the AC?' },
        { en: 'Not at all', ipa: '/nɑːt æt ɔːl/', vi: 'Không phiền chút nào', example: 'Would you mind waiting? — Not at all!' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần nữa', example: 'Would you mind double-checking these numbers?' },
        { en: 'forward', ipa: '/ˈfɔːr.wɚd/', vi: 'chuyển tiếp (email/tin nhắn)', example: 'Would you mind forwarding that email to me?' },
      ],
      patterns: [
        {
          en: 'Would you mind [sending me the link]?',
          vi: 'Bạn có phiền [gửi cho mình đường link] không?',
        },
        {
          en: 'Not at all! I will [do it right now].',
          vi: 'Không phiền chút nào! Mình sẽ [làm ngay đây].',
        },
      ],
      pronunciation: [
        {
          sound: 'Would you /ˈwʊdʒ.uː/ · Not at all /nɑːt æt ɔːl/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ tự nhiên, "Would you" nối thành WÚ-giu. "Not at all" nối âm thành NÁ-đờ-đồl.',
            en: 'Blend "Would you" into /ˈwʊdʒ.uː/ and link "Not at all" smoothly.',
          },
          example: 'Would you mind · Not at all · double-check · forward',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Minh, would you mind turning down the music a little?' },
        { speaker: 'B', text: 'Not at all! Is this volume better?' },
        { speaker: 'A', text: 'Much better, thanks. Also, would you mind forwarding me the client email?' },
        { speaker: 'B', text: 'Sure, no problem. I will send it right away.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi bẫy về "Not at all".', en: 'Listen and answer the quiz on "Not at all".' },
        { vi: 'Nhại theo cách nối âm "Would you mind" và "Not at all".', en: 'Shadow "Would you mind" and "Not at all".' },
      ],
      voicePromptEn: 'Would you mind forwarding me the client email? — Not at all, I will send it right away!',
      voicePromptVi: 'Bạn có phiền chuyển tiếp email khách hàng cho mình không? — Không phiền chút nào, mình gửi ngay đây!',
      nextDayTeaser: { vi: 'Ngày 3: Xin phép sếp nghỉ phép hoặc làm từ xa!', en: 'Day 3: Requesting time off or WFH!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn ý đúng.', en: 'Listen to the conversation and choose the right answers.' },
        items: [
          {
            id: 'w58d2-q1',
            question: { vi: 'Khi Minh nói "Not at all!", ý của Minh là gì?', en: 'What does Minh mean by "Not at all!"?' },
            options: ['Minh từ chối vặn nhỏ nhạc', 'Minh đồng ý vui vẻ, không thấy phiền', 'Minh không nghe rõ câu hỏi'],
            correctIndex: 1,
            explanation: { vi: '"Not at all!" nghĩa là "Không phiền chút nào" = đồng ý làm giúp.', en: '"Not at all!" means happy to help.' },
          },
          {
            id: 'w58d2-q2',
            question: { vi: 'Người A nhờ Minh làm thêm việc gì?', en: 'What else does Speaker A ask Minh to do?' },
            options: ['Kiểm tra lại số liệu', 'Chuyển tiếp email của khách hàng', 'Gọi điện cho khách hàng'],
            correctIndex: 1,
            explanation: { vi: 'Người A nhờ: "would you mind forwarding me the client email?"', en: 'Forwarding the client email.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'requesting-wfh-leave',
      title: { vi: 'Xin làm từ xa & Xin nghỉ phép', en: 'Requesting Remote Work or Time Off' },
      subtitle: { vi: 'work from home, doctor’s appointment, cover for me', en: 'Explain reasons politely and offer a solution' },
      goal: {
        vi: 'Biết cách xin làm việc tại nhà hoặc xin nghỉ kèm phương án bàn giao rõ ràng.',
        en: 'Ask for WFH or time off while offering a clear backup plan.',
      },
      intro: {
        vi: 'Mẹo giao tiếp chuyên nghiệp: khi xin nghỉ hoặc làm từ xa, hãy nói rõ lý do ngắn gọn + ai sẽ hỗ trợ thay bạn.',
        en: 'Pro tip: pair your request with a brief reason and a clear coverage plan.',
      },
      vocab: [
        { en: 'work from home', ipa: '/wɝːk frəm hoʊm/', vi: 'làm việc tại nhà', example: 'Could I work from home this Friday?' },
        { en: 'cover for me', ipa: '/ˈkʌv.ɚ fɔːr miː/', vi: 'làm thay / trực hộ tôi', example: 'Lan agreed to cover for me during lunch.' },
        { en: 'reachable', ipa: '/ˈriː.tʃə.bəl/', vi: 'có thể liên lạc được', example: 'I will be reachable on Slack all day.' },
      ],
      patterns: [
        {
          en: 'Would it be possible for me to [work from home tomorrow]?',
          vi: 'Liệu tôi có thể [làm việc tại nhà vào ngày mai] được không?',
        },
        {
          en: '[Nam] can cover for me, and I will be reachable by phone.',
          vi: '[Nam] có thể hỗ trợ thay tôi, và tôi vẫn liên lạc được qua điện thoại.',
        },
      ],
      pronunciation: [
        {
          sound: 'possible /ˈpɑː.sə.bəl/ · reachable /ˈriː.tʃə.bəl/',
          tip: {
            vi: 'Possible nhấn âm 1 PÓS: PÁ-sơ-bồ. Reachable đọc âm /iː/ dài ở RII-chơ-bồ.',
            en: 'Stress POS in POS-si-ble; keep /iː/ long in REACH-a-ble.',
          },
          example: 'possible · reachable · cover for me · work from home',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi David, would it be possible for me to work from home tomorrow?' },
        { speaker: 'B', text: 'Sure, is everything okay?' },
        { speaker: 'A', text: 'Yes, I have a morning technician visit at my apartment. I will be reachable on Slack all day.' },
        { speaker: 'B', text: 'That works. Thanks for letting me know early!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the comprehension question.' },
        { vi: 'Thu âm câu xin làm từ xa hoặc nghỉ phép kèm lý do.', en: 'Record a WFH or leave request with a brief reason.' },
      ],
      voicePromptEn: 'Would it be possible for me to work from home tomorrow? I will be reachable on Slack all day.',
      voicePromptVi: 'Ngày mai tôi làm việc tại nhà được không ạ? Tôi sẽ online trên Slack cả ngày.',
      nextDayTeaser: { vi: 'Ngày 4: Từ chối khéo khi mình không thể giúp ngay!', en: 'Day 4: Saying no politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn lý do người A xin làm từ xa.', en: 'Listen and choose why Speaker A wants to work from home.' },
        items: [
          {
            id: 'w58d3-q1',
            question: { vi: 'Tại sao người A xin làm việc tại nhà vào ngày mai?', en: 'Why does Speaker A ask to work from home tomorrow?' },
            options: ['Có thợ kỹ thuật đến căn hộ vào buổi sáng', 'Có lịch khám răng buổi chiều', 'Bị hỏng xe máy'],
            correctIndex: 0,
            explanation: { vi: 'Audio nói: "I have a morning technician visit at my apartment."', en: 'A morning technician visit at their apartment.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'polite-refusals',
      title: { vi: 'Từ chối khéo & Hẹn thời gian khác', en: 'Polite Refusals & Offering Alternatives' },
      subtitle: { vi: 'I’d love to, but… / I’m afraid… / How about after lunch?', en: 'Decline politely without sounding rude' },
      goal: {
        vi: 'Biết cách từ chối một lời nhờ khi đang quá bận mà vẫn giữ thiện cảm.',
        en: 'Turn down a request politely and suggest an alternative time.',
      },
      intro: {
        vi: 'Thay vì nói thẳng "No, I can’t", người bản xứ thường dùng "I’m afraid I can’t right now, but how about…?" để nghe mềm mại hơn rất nhiều.',
        en: 'Soften refusals with "I’m afraid…" plus an alternative time.',
      },
      vocab: [
        { en: "I'm afraid", ipa: '/aɪm əˈfreɪd/', vi: 'tôi e rằng (cách nói lịch sự)', example: "I'm afraid I am in a meeting until 3." },
        { en: 'tied up', ipa: '/taɪd ʌp/', vi: 'đang bận / kẹt việc', example: 'I am tied up right now. Can I call you back?' },
        { en: 'after lunch', ipa: '/ˈæf.tɚ lʌntʃ/', vi: 'sau giờ ăn trưa', example: 'How about after lunch at 1:30?' },
      ],
      patterns: [
        {
          en: "I'd love to help, but I'm tied up right now. How about [at 2 p.m.]?",
          vi: 'Mình rất muốn giúp, nhưng giờ mình đang kẹt việc. [2 giờ chiều] thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: "I'm afraid /aɪm əˈfreɪd/ · tied up /taɪd ʌp/",
          tip: {
            vi: 'Afraid nhấn âm 2 FREID: ơ-FRÊID. "Tied up" nối âm thành TAI-đắp.',
            en: 'Stress FRAID in a-FRAID; link tied‿up smoothly.',
          },
          example: "I'm afraid · tied up · after lunch · how about",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, could you help me translate this page right now?' },
        { speaker: 'B', text: "I'd love to help, but I'm tied up with a client call until 2." },
        { speaker: 'A', text: 'No worries! Is 2:30 okay?' },
        { speaker: 'B', text: 'Yes, 2:30 works great. See you then!' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn hội thoại và chọn giờ hai người hẹn làm việc.', en: 'Listen and choose the time they agree on.' },
        { vi: 'Thu âm câu từ chối khéo kèm giờ hẹn lại.', en: 'Record a polite refusal with an alternative time.' },
      ],
      voicePromptEn: "I'd love to help, but I'm tied up right now. How about after lunch at 2:30?",
      voicePromptVi: 'Mình rất muốn giúp, nhưng giờ mình đang kẹt việc. Sau bữa trưa lúc 2:30 được không?',
      nextDayTeaser: { vi: 'Ngày 5: Ghép chuỗi nhờ vả & phản hồi chuyên nghiệp!', en: 'Day 5: Full polite request practice!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thời gian người B có thể hỗ trợ.', en: 'Listen and choose when Speaker B can help.' },
        items: [
          {
            id: 'w58d4-q1',
            question: { vi: 'Hai người chốt hỗ trợ nhau vào lúc mấy giờ?', en: 'What time do they agree to meet?' },
            options: ['Ngay bây giờ', '2:00 chiều', '2:30 chiều'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "Yes, 2:30 works great."', en: '2:30 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'polite-request-flow',
      title: { vi: 'Nối câu: Nhờ vả khéo & Cảm ơn chân thành', en: 'Connected Speech: Polite Requests & Thanks' },
      subtitle: { vi: 'Mở lời → Nhờ khéo → Lý do ngắn → Cảm ơn', en: '4-step polite request flow' },
      goal: {
        vi: 'Nói trọn vẹn một lời nhờ vả lịch sự trong công việc mà không bị ngập ngừng.',
        en: 'Deliver a complete, polite workplace request smoothly.',
      },
      intro: {
        vi: 'Ghép 4 bước nhờ vả lịch sự thành một đoạn nói tự nhiên để áp dụng ngay với sếp hoặc đồng nghiệp.',
        en: 'Combine the 4 steps of a polite request into one natural speech block.',
      },
      vocab: [
        { en: 'appreciate it', ipa: '/əˈpriː.ʃi.eɪt ɪt/', vi: 'rất trân trọng / cảm kích', example: 'I really appreciate your help!' },
      ],
      patterns: [
        {
          en: 'Excuse me, would you mind [checking this]? I want to [make sure it is accurate]. I really appreciate it!',
          vi: 'Xin lỗi, bạn có phiền [kiểm tra giúp mình cái này] không? Mình muốn [chắc chắn nó chính xác]. Cảm ơn bạn nhiều!',
        },
      ],
      pronunciation: [
        {
          sound: 'appreciate /əˈpriː.ʃi.eɪt/',
          tip: {
            vi: 'Appreciate nhấn âm 2 PRI: ơ-PRII-si-êit.',
            en: 'Stress PRE in ap-PRE-ci-ate.',
          },
          example: 'appreciate it · would you mind · could I',
        },
      ],
      audioLines: [
        'Hi Sarah, do you have a quick minute?',
        'Would you mind double-checking these numbers before I send them?',
        'I want to make sure everything matches the invoice.',
        'Thanks so much, I really appreciate it!',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và nhại theo đúng ngữ điệu nhẹ nhàng.', en: 'Listen and shadow the gentle, polite tone.' },
        { vi: 'Thu âm lời nhờ vả hoàn chỉnh 4 câu.', en: 'Record your complete 4-sentence polite request.' },
      ],
      voicePromptEn: 'Hi Sarah, would you mind double-checking these numbers? I really appreciate it!',
      voicePromptVi: 'Chào Sarah, bạn có phiền kiểm tra lại các con số này giúp mình không? Mình rất cảm kích!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xin phép & nhờ vả!', en: 'Day 6: Polite Requests Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week58-drill',
      title: { vi: 'Phản xạ nhanh Xin phép & Nhờ vả', en: 'Speed Drill: Polite Requests' },
      subtitle: { vi: 'Bật câu Could I / Would you mind / Not at all trong 4–5 giây', en: '4-second polite request reflexes' },
      goal: {
        vi: 'Chuyển ý định nhờ vả tiếng Việt sang câu tiếng Anh lịch sự ngay lập tức.',
        en: 'Produce polite English requests and responses without hesitation.',
      },
      intro: {
        vi: '4 tình huống nhờ vả và từ chối khéo — bật phản xạ ngay!',
        en: '4 quick request and refusal prompts—respond right away!',
      },
      vocab: [
        { en: 'go right ahead', ipa: '/ɡoʊ raɪt əˈhed/', vi: 'cứ tự nhiên nhé', example: 'May I sit here? — Go right ahead!' },
      ],
      patterns: [
        {
          en: 'Would you mind [V-ing]? — Not at all!',
          vi: 'Bạn có phiền […] không? — Không phiền chút nào!',
        },
      ],
      pronunciation: [
        {
          sound: 'go right ahead',
          tip: {
            vi: 'Nối mượt right‿ahead thành RAI-đờ-hét.',
            en: 'Link right‿ahead smoothly.',
          },
          example: 'go right ahead · not at all · would you mind',
        },
      ],
      audioLines: [
        'Would you mind opening the window? — Not at all!',
        'Could I step out for a minute? — Go right ahead!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Would you mind forwarding that email? — Not at all, I will do it right now!',
      voicePromptVi: 'Bạn có phiền chuyển tiếp email đó không? — Không phiền chút nào, mình làm ngay đây!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xin phép & nhờ đồng nghiệp hỗ trợ!', en: 'Day 7: Polite Requests Role-Play!' },
      speedDrill: [
        { id: 'w58-sd1', promptEn: 'Ask to leave 15 minutes early today.', promptVi: 'Xin phép sếp hôm nay về sớm 15 phút.', sampleAnswerEn: 'Could I leave 15 minutes early today?', sampleAnswerVi: 'Hôm nay tôi xin về sớm 15 phút được không ạ?', targetSeconds: 4 },
        { id: 'w58-sd2', promptEn: 'Politely ask a coworker to forward an email.', promptVi: 'Nhờ khéo đồng nghiệp chuyển tiếp một email.', sampleAnswerEn: 'Would you mind forwarding me that email?', sampleAnswerVi: 'Bạn có phiền chuyển tiếp email đó cho mình không?', targetSeconds: 5 },
        { id: 'w58-sd3', promptEn: 'Would you mind waiting two minutes?', promptVi: 'Đồng nghiệp hỏi: Bạn có phiền đợi 2 phút không? (Trả lời đồng ý)', sampleAnswerEn: 'Not at all! Take your time.', sampleAnswerVi: 'Không phiền chút nào! Cứ từ từ nhé.', targetSeconds: 4 },
        { id: 'w58-sd4', promptEn: 'Politely say you are busy now and suggest 3 p.m.', promptVi: 'Từ chối khéo vì đang bận và hẹn 3 giờ chiều.', sampleAnswerEn: "I'm tied up right now. How about 3 p.m.?", sampleAnswerVi: 'Giờ mình đang kẹt việc. 3 giờ chiều được không?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week58-roleplay',
      title: { vi: 'Nhập vai: Nhờ đồng nghiệp & Xin phép quản lý', en: 'Role-Play: Polite Requests at Work' },
      subtitle: { vi: 'Hội thoại 4 lượt với quản lý Alex', en: '4-turn dialogue with manager Alex' },
      goal: {
        vi: 'Xin phép làm từ xa hoặc về sớm và nhờ kiểm tra tài liệu thật khéo léo.',
        en: 'Ask for WFH/early leave and request a quick review politely.',
      },
      intro: {
        vi: 'Đóng vai trao đổi với quản lý Alex để xin làm từ xa sáng mai và nhờ Alex xem qua tài liệu nhé!',
        en: 'Talk to your manager Alex to request WFH tomorrow morning and ask for a quick check!',
      },
      vocab: [
        { en: 'thanks in advance', ipa: '/θæŋks ɪn ədˈvæns/', vi: 'cảm ơn trước nhé', example: 'Thanks in advance for your help!' },
      ],
      patterns: [
        {
          en: 'Would it be possible to […]? And would you mind […]?',
          vi: 'Liệu tôi có thể […] không? Và bạn có phiền […] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'thanks in advance',
          tip: {
            vi: 'Advance nhấn âm 2 VANCE: ờd-VÉNS. Nối in‿advance.',
            en: 'Stress VANCE in ad-VANCE and link in‿advance.',
          },
          example: 'thanks in advance · would you mind · not at all',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Do you have a quick question before we wrap up?' },
        { speaker: 'B', text: 'Yes, Alex. Would it be possible for me to work from home tomorrow morning?' },
        { speaker: 'A', text: 'Sure, as long as you are reachable on Slack. Anything else?' },
        { speaker: 'B', text: 'Would you mind double-checking my slides when you have time? Thanks in advance!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại 4 lượt với Alex và tự đánh giá.', en: 'Complete the 4-turn role-play and self-rate.' },
      ],
      voicePromptEn: 'Would it be possible to work from home tomorrow morning? I will be reachable on Slack.',
      voicePromptVi: 'Sáng mai tôi làm việc tại nhà được không ạ? Tôi sẽ online trên Slack.',
      nextDayTeaser: { vi: 'Tuần 59: Viết & Đọc email/tin nhắn công việc!', en: 'Week 59: Work Emails & Quick Messages!' },
      rolePlay: {
        scenario: { vi: 'Xin phép quản lý Alex làm từ xa sáng mai và nhờ xem giúp slide.', en: 'Asking manager Alex for WFH tomorrow morning and a slide check.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Do you need anything before the end of the day?', vi: 'Chào bạn! Trước khi hết giờ bạn có cần trao đổi gì không?' },
          { speaker: 'learner', en: 'Hi Alex. Would it be possible for me to work from home tomorrow morning?', vi: 'Chào Alex. Sáng mai mình làm việc tại nhà được không?' },
          { speaker: 'partner', en: 'No problem, just stay reachable on chat. Anything else?', vi: 'Không vấn đề gì, cứ giữ liên lạc trên chat nhé. Còn gì nữa không?' },
          { speaker: 'learner', en: 'Would you mind taking a quick look at my slides? Thanks in advance!', vi: 'Bạn có phiền xem nhanh giúp mình bộ slide không? Cảm ơn bạn trước nhé!' },
        ],
      },
      rubricCriteria: [
        { id: 'w58-c1', label: { vi: 'Dùng lịch sự Would it be possible / Could I', en: 'Used Would it be possible / Could I politely' }, description: { vi: 'Tự đánh giá sự tự nhiên và lịch sự.', en: 'Self-assess politeness and fluency.' }, maxPoints: 5 },
        { id: 'w58-c2', label: { vi: 'Dùng đúng cấu trúc Would you mind + V-ing', en: 'Used Would you mind + V-ing accurately' }, description: { vi: 'Tự đánh giá sự tự nhiên và lịch sự.', en: 'Self-assess politeness and fluency.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_59 = buildWeekLessons({
  weekNumber: 59,
  level: 'Level A1→A2',
  weekTitleVi: 'Viết & Đọc email/tin nhắn công việc',
  weekTitleEn: 'Work Emails & Quick Messages',
  days: [
    {
      dayNumber: 1,
      slug: 'email-openings-subjects',
      title: { vi: 'Tiêu đề & Mở đầu email công việc chuẩn', en: 'Clear Email Subjects & Openings' },
      subtitle: { vi: 'subject line, attached, regarding, follow up', en: 'Start work emails clearly and professionally' },
      goal: {
        vi: 'Đọc hiểu và viết được tiêu đề + câu mở đầu email công việc ngắn gọn.',
        en: 'Read and write crisp work email subject lines and opening sentences.',
      },
      intro: {
        vi: 'Email công việc tốt không cần văn hoa dài dòng: tiêu đề rõ, mở đầu nêu ngay mục đích là người nhận đọc xong muốn trả lời liền!',
        en: 'Great work emails are short and clear: state your purpose in the very first line.',
      },
      vocab: [
        { en: 'subject line', ipa: '/ˈsʌb.dʒekt laɪn/', vi: 'dòng tiêu đề email', example: 'Keep the subject line short and clear.' },
        { en: 'attached', ipa: '/əˈtætʃt/', vi: 'được đính kèm', example: 'Please find the invoice attached.' },
        { en: 'regarding', ipa: '/rɪˈɡɑːr.dɪŋ/', vi: 'về việc / liên quan đến', example: 'I am writing regarding tomorrow’s meeting.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'theo dõi / nhắc lại tiến độ', example: 'I am writing to follow up on my last email.' },
      ],
      patterns: [
        {
          en: 'I am writing regarding [the weekly report]. Please find the file attached.',
          vi: 'Tôi viết email này về [báo cáo tuần]. Vui lòng xem tệp đính kèm nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'attached /əˈtætʃt/ · regarding /rɪˈɡɑːr.dɪŋ/',
          tip: {
            vi: 'Attached kết thúc bằng âm /tʃt/ (ơ-TÁTCHT). Regarding nhấn âm 2 GAR.',
            en: 'End attached with crisp /tʃt/; stress GAR in re-GARD-ing.',
          },
          example: 'subject line · attached · regarding · follow up',
        },
      ],
      audioLines: [
        'Hi Team, I am writing regarding the May schedule.',
        'Please find the updated calendar attached to this email.',
        'Let me know if anything looks wrong.',
        'I will follow up with everyone on Friday morning.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu email mẫu và để ý cách dùng attached / regarding.', en: 'Listen to the 4 email lines and notice attached / regarding.' },
        { vi: 'Đọc to và thu âm câu mở đầu email kèm đính kèm tệp.', en: 'Read aloud and record an email opening with attachment.' },
      ],
      voicePromptEn: 'Hi Team, I am writing regarding the May schedule. Please find the file attached.',
      voicePromptVi: 'Chào cả nhóm, tôi viết email này về lịch tháng Năm. Vui lòng xem tệp đính kèm nhé.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe đọc nội dung email & tin nhắn Slack/Teams!', en: 'Day 2: Listening to work emails & chat messages!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn đọc email và chọn tệp được đính kèm.', en: 'Listen and choose what is attached to the email.' },
        items: [
          {
            id: 'w59d1-q1',
            question: { vi: 'Tệp nào được đính kèm trong email?', en: 'What is attached to the email?' },
            options: ['Bảng lương tháng Năm', 'Lịch tháng Năm đã cập nhật', 'Hợp đồng khách hàng'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Please find the updated calendar attached to this email."', en: 'The updated calendar.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'slack-teams-messages',
      title: { vi: 'Nghe sâu: Tin nhắn nhanh trên Slack / Teams', en: 'Deep Listening: Quick Work Chat Messages' },
      subtitle: { vi: 'FYI, ASAP, ping me, loop in', en: 'Decode common workplace chat shorthand' },
      goal: {
        vi: 'Hiểu và dùng đúng các cụm viết tắt quen thuộc trong chat công việc như FYI, ASAP, ping me.',
        en: 'Understand and use common work chat phrases like FYI, ASAP, and ping me.',
      },
      intro: {
        vi: 'Trên Slack hay Teams, đồng nghiệp thường nhắn rất ngắn gọn. Biết mấy cụm như FYI hay ASAP giúp bạn bắt nhịp công việc ngay!',
        en: 'Work chat is fast and short. Mastering FYI, ASAP, and ping me keeps you in the loop!',
      },
      vocab: [
        { en: 'FYI (For your information)', ipa: '/ˌef.waɪˈaɪ/', vi: 'thông tin để bạn nắm', example: 'FYI, the client moved the call to 3 p.m.' },
        { en: 'ASAP (As soon as possible)', ipa: '/ˌeɪ.es.eɪˈpiː/', vi: 'càng sớm càng tốt', example: 'Please send me the link ASAP.' },
        { en: 'ping me', ipa: '/pɪŋ miː/', vi: 'nhắn cho tôi nhé', example: 'Ping me when you are ready to review.' },
        { en: 'loop in', ipa: '/luːp ɪn/', vi: 'thêm ai đó vào chuỗi tin nhắn/email', example: 'Let’s loop in Anna on this thread.' },
      ],
      patterns: [
        {
          en: 'FYI, [the meeting room changed to 4B]. Ping me if you have questions!',
          vi: 'Thông tin để bạn biết nhé: [phòng họp đổi sang 4B]. Nhắn mình nếu có câu hỏi nha!',
        },
      ],
      pronunciation: [
        {
          sound: 'FYI /ˌef.waɪˈaɪ/ · ASAP /ˌeɪ.es.eɪˈpiː/',
          tip: {
            vi: 'Đọc từng chữ cái rõ ràng: F-Y-I (ép-oai-ai), A-S-A-P (ây-ét-ây-pi).',
            en: 'Spell out the letters clearly for FYI and ASAP.',
          },
          example: 'FYI · ASAP · ping me · loop in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, FYI, the client wants the updated price list ASAP.' },
        { speaker: 'B', text: 'Got it! Should I loop in the finance team on the email?' },
        { speaker: 'A', text: 'Yes, please loop in Tom. Ping me once you hit send.' },
        { speaker: 'B', text: 'Will do! I will message you in ten minutes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi hiểu bài.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'FYI, the client needs the file ASAP. Should I loop in Tom and ping you after?',
      voicePromptVi: 'Thông tin để bạn nắm: khách cần tệp càng sớm càng tốt. Mình thêm Tom vào chuỗi email rồi nhắn bạn sau nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Viết câu nhờ xử lý & hẹn phản hồi qua email!', en: 'Day 3: Action items & clear closing lines!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn đáp án đúng.', en: 'Listen to the chat check-in and choose the correct answers.' },
        items: [
          {
            id: 'w59d2-q1',
            question: { vi: 'Khách hàng đang cần gì gấp?', en: 'What does the client need ASAP?' },
            options: ['Lịch họp mới', 'Bảng giá đã cập nhật', 'Bản hợp đồng gốc'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "the client wants the updated price list ASAP."', en: 'The updated price list.' },
          },
          {
            id: 'w59d2-q2',
            question: { vi: 'Người B cần thêm ai vào email?', en: 'Who should Speaker B loop in on the email?' },
            options: ['Tom ở phòng tài chính', 'Quản lý Alex', 'Toàn bộ công ty'],
            correctIndex: 0,
            explanation: { vi: 'Người A nói: "Yes, please loop in Tom."', en: 'Tom from finance.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'email-action-closings',
      title: { vi: 'Câu chốt hành động & Kết thúc email', en: 'Action Lines & Email Closings' },
      subtitle: { vi: 'Let me know / Looking forward to / Best regards', en: 'End emails clearly with next steps' },
      goal: {
        vi: 'Biết cách viết câu kêu gọi phản hồi và lời chào kết email chuyên nghiệp.',
        en: 'Write clear call-to-action lines and polite email sign-offs.',
      },
      intro: {
        vi: 'Một email hay luôn kết thúc bằng 1 hành động rõ ràng: bạn muốn người đọc làm gì tiếp theo và đến khi nào.',
        en: 'Always end an email by making the next step crystal clear.',
      },
      vocab: [
        { en: 'let me know', ipa: '/let miː noʊ/', vi: 'báo cho tôi biết nhé', example: 'Please let me know by Thursday.' },
        { en: 'looking forward to', ipa: '/ˈlʊk.ɪŋ ˈfɔːr.wɚd tuː/', vi: 'mong chờ', example: 'Looking forward to your reply.' },
        { en: 'Best regards', ipa: '/best rɪˈɡɑːrdz/', vi: 'Trân trọng', example: 'Best regards, Minh.' },
      ],
      patterns: [
        {
          en: 'Please let me know if [this time works for you]. Best regards, [Your Name].',
          vi: 'Vui lòng báo cho tôi biết nếu [giờ này phù hợp với bạn]. Trân trọng, [Tên bạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'regards /rɪˈɡɑːrdz/ · forward /ˈfɔːr.wɚd/',
          tip: {
            vi: 'Regards nhấn âm 2 GARDS, có âm /z/ ở cuối: ri-GÁRDZ.',
            en: 'Stress GARDS and voice the final /z/ in re-GARDS.',
          },
          example: 'let me know · looking forward to · best regards',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How should I end this email to the partner?' },
        { speaker: 'B', text: 'Keep it simple: Please let me know your thoughts by Friday.' },
        { speaker: 'A', text: 'And then "Looking forward to hearing from you, Best regards"?' },
        { speaker: 'B', text: 'Perfect! Clear, polite, and easy to read.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Thu âm câu kết email kèm thời hạn phản hồi.', en: 'Record an email closing with a response deadline.' },
      ],
      voicePromptEn: 'Please let me know your thoughts by Friday. Looking forward to hearing from you. Best regards!',
      voicePromptVi: 'Vui lòng cho tôi biết ý kiến của bạn trước thứ Sáu nhé. Mong sớm nhận được phản hồi. Trân trọng!',
      nextDayTeaser: { vi: 'Ngày 4: Trả lời nhanh email xác nhận & xin lỗi vì phản hồi muộn!', en: 'Day 4: Quick replies & late-reply apologies!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn hạn phản hồi được gợi ý trong email.', en: 'Listen and choose the suggested reply deadline.' },
        items: [
          {
            id: 'w59d3-q1',
            question: { vi: 'Người B khuyên hẹn khách phản hồi trước hôm nào?', en: 'By when does Speaker B suggest asking for thoughts?' },
            options: ['Thứ Tư', 'Thứ Sáu', 'Cuối tháng'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Please let me know your thoughts by Friday."', en: 'By Friday.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'quick-email-replies',
      title: { vi: 'Trả lời email xác nhận & Xin lỗi rep muộn', en: 'Confirming Receipt & Late Replies' },
      subtitle: { vi: 'Received with thanks / Sorry for the late reply / Will get back to you', en: 'Reply promptly and politely' },
      goal: {
        vi: 'Phản hồi ngắn gọn để xác nhận đã nhận email hoặc xin lỗi khéo khi trả lời chậm.',
        en: 'Confirm you received an email or apologize smoothly for a delayed reply.',
      },
      intro: {
        vi: 'Chưa xử lý xong ngay cũng đừng im lặng! Một câu "Thanks for sending this over, I will get back to you tomorrow" tạo uy tín cực lớn.',
        en: 'Never leave an email hanging—send a quick acknowledgment and set a clear time to reply.',
      },
      vocab: [
        { en: 'get back to you', ipa: '/ɡet bæk tuː juː/', vi: 'phản hồi lại bạn', example: 'I will get back to you by 4 p.m.' },
        { en: 'late reply', ipa: '/leɪt rɪˈplaɪ/', vi: 'việc trả lời muộn', example: 'Sorry for the late reply!' },
        { en: 'received', ipa: '/rɪˈsiːvd/', vi: 'đã nhận được', example: 'Received with thanks!' },
      ],
      patterns: [
        {
          en: 'Sorry for the late reply. Thanks for sending this over—I will get back to you [tomorrow morning].',
          vi: 'Xin lỗi vì trả lời muộn nhé. Cảm ơn bạn đã gửi—mình sẽ phản hồi bạn vào [sáng mai].',
        },
      ],
      pronunciation: [
        {
          sound: 'received /rɪˈsiːvd/ · reply /rɪˈplaɪ/',
          tip: {
            vi: 'Cả hai từ đều nhấn âm 2: ri-SIIVD và ri-PLAI.',
            en: 'Stress the second syllable in both re-CEIVED and re-PLY.',
          },
          example: 'received · reply · get back to you',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see the email from the vendor this morning?' },
        { speaker: 'B', text: 'Yes, I just replied: Received with thanks, I will get back to you tomorrow.' },
        { speaker: 'A', text: 'Good idea. What about the email from last Tuesday?' },
        { speaker: 'B', text: 'I started with "Sorry for the late reply" and answered all three questions.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the comprehension check.' },
      ],
      voicePromptEn: 'Sorry for the late reply. Received with thanks, and I will get back to you tomorrow morning.',
      voicePromptVi: 'Xin lỗi vì trả lời muộn. Mình đã nhận được và cảm ơn bạn, mình sẽ phản hồi vào sáng mai nhé.',
      nextDayTeaser: { vi: 'Ngày 5: Đọc to trọn vẹn 1 email công việc ngắn!', en: 'Day 5: Reading & speaking a complete short work email!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thời điểm người B hẹn trả lời nhà cung cấp.', en: 'Listen and choose when Speaker B promises to reply.' },
        items: [
          {
            id: 'w59d4-q1',
            question: { vi: 'Người B hẹn phản hồi lại nhà cung cấp khi nào?', en: 'When will Speaker B get back to the vendor?' },
            options: ['Chiều nay', 'Ngày mai', 'Tuần sau'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I will get back to you tomorrow."', en: 'Tomorrow.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-work-email',
      title: { vi: 'Nối câu: Đọc & Diễn đạt trọn 1 email công việc', en: 'Full Short Work Email Practice' },
      subtitle: { vi: 'Chào → Lý do + Đính kèm → Hành động → Chào kết', en: '4-part complete email flow' },
      goal: {
        vi: 'Tự tin soạn và đọc trôi chảy một email công việc ngắn 4 câu.',
        en: 'Compose and read a crisp 4-sentence work email smoothly.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang gửi bản báo cáo cho quản lý: ghép 4 phần mở đầu, đính kèm, hẹn phản hồi và chào kết thành một mạch liền!',
        en: 'Imagine emailing a report to your manager: combine greeting, attachment, next step, and sign-off!',
      },
      vocab: [
        { en: 'summary', ipa: '/ˈsʌm.ɚ.i/', vi: 'bản tóm tắt', example: 'Here is a quick summary of today’s call.' },
      ],
      patterns: [
        {
          en: 'Hi [Name], I am writing regarding […]. Please find [the summary] attached. Let me know if you have any questions. Best regards!',
          vi: 'Chào [Tên], tôi viết về […]. Vui lòng xem [bản tóm tắt] đính kèm. Cho tôi biết nếu bạn có câu hỏi nhé. Trân trọng!',
        },
      ],
      pronunciation: [
        {
          sound: 'summary /ˈsʌm.ɚ.i/',
          tip: {
            vi: 'Summary nhấn âm 1 SUM: SÁ-mơ-ri.',
            en: 'Stress SUM in SUM-ma-ry.',
          },
          example: 'summary · attached · regarding · best regards',
        },
      ],
      audioLines: [
        'Subject: Weekly Sales Summary.',
        'Hi David, I am writing regarding our sales numbers this week.',
        'Please find the summary attached. Let me know if you need any changes by Friday.',
        'Best regards, Linh.',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm đọc trọn email như đang gửi cho đồng nghiệp.', en: 'Listen and record reading the complete email.' },
      ],
      voicePromptEn: 'Hi David, I am writing regarding our weekly summary. Please find the file attached. Best regards!',
      voicePromptVi: 'Chào David, tôi viết về bản tóm tắt tuần. Vui lòng xem tệp đính kèm. Trân trọng!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill email & tin nhắn công việc!', en: 'Day 6: Work Email & Chat Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week59-drill',
      title: { vi: 'Phản xạ nhanh Email & Tin nhắn công việc', en: 'Speed Drill: Work Emails & Chat' },
      subtitle: { vi: 'Bật câu attached, FYI, ASAP, late reply trong 4–5 giây', en: '4-second email & chat reflexes' },
      goal: {
        vi: 'Phản xạ nhanh các mẫu câu viết email và nhắn tin Slack/Teams.',
        en: 'Produce standard work email and chat phrases rapidly.',
      },
      intro: {
        vi: '4 tình huống email và chat nhanh — trả lời ngay không cần suy nghĩ lâu!',
        en: '4 quick email and chat prompts—answer right away!',
      },
      vocab: [
        { en: 'thread', ipa: '/θred/', vi: 'chuỗi email / tin nhắn', example: 'Please reply on the same thread.' },
      ],
      patterns: [
        {
          en: 'Please find [the file] attached.',
          vi: 'Vui lòng xem [tệp] đính kèm.',
        },
      ],
      pronunciation: [
        {
          sound: 'thread /θred/',
          tip: {
            vi: 'Đặt đầu lưỡi giữa hai răng cho âm /θ/ trong thread.',
            en: 'Place tongue between teeth for /θ/ in thread.',
          },
          example: 'thread · attached · ASAP · FYI',
        },
      ],
      audioLines: [
        'Please find the report attached. Let me know if you have questions!',
        'FYI, the deadline moved to 5 p.m.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Sorry for the late reply! Please find the updated file attached.',
      voicePromptVi: 'Xin lỗi vì trả lời muộn! Vui lòng xem tệp cập nhật đính kèm nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi & xác nhận email công việc!', en: 'Day 7: Work Email & Chat Role-Play!' },
      speedDrill: [
        { id: 'w59-sd1', promptEn: 'Say you attached the invoice to the email.', promptVi: 'Nói rằng bạn đã đính kèm hóa đơn trong email.', sampleAnswerEn: 'Please find the invoice attached.', sampleAnswerVi: 'Vui lòng xem hóa đơn đính kèm.', targetSeconds: 4 },
        { id: 'w59-sd2', promptEn: 'Apologize for replying late and promise an answer tomorrow.', promptVi: 'Xin lỗi trả lời muộn và hẹn mai phản hồi.', sampleAnswerEn: 'Sorry for the late reply. I will get back to you tomorrow.', sampleAnswerVi: 'Xin lỗi vì trả lời muộn. Mai mình sẽ phản hồi bạn.', targetSeconds: 5 },
        { id: 'w59-sd3', promptEn: 'Ask a coworker to message you when ready.', promptVi: 'Nhắn đồng nghiệp nhắn cho bạn khi nào xong.', sampleAnswerEn: 'Ping me when you are ready!', sampleAnswerVi: 'Nhắn cho mình khi nào bạn sẵn sàng nhé!', targetSeconds: 4 },
        { id: 'w59-sd4', promptEn: 'Ask to add Anna to the email thread.', promptVi: 'Đề nghị thêm Anna vào chuỗi email.', sampleAnswerEn: 'Let’s loop in Anna on this thread.', sampleAnswerVi: 'Mình thêm Anna vào chuỗi email này nhé.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week59-roleplay',
      title: { vi: 'Nhập vai: Gửi & Xác nhận email công việc', en: 'Role-Play: Following Up on a Work Email' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng đồng nghiệp Ken', en: '4-turn dialogue with colleague Ken' },
      goal: {
        vi: 'Nhắc lại một email đã gửi, xác nhận tệp đính kèm và thêm người liên quan.',
        en: 'Follow up on an email, confirm attachments, and loop in a teammate.',
      },
      intro: {
        vi: 'Cùng đồng nghiệp Ken rà soát nhanh email gửi khách hàng trước khi chốt cuối ngày nhé!',
        en: 'Review a client email thread with your coworker Ken before sending!',
      },
      vocab: [
        { en: 'hit send', ipa: '/hɪt send/', vi: 'bấm gửi', example: 'Double-check the attachment before you hit send.' },
      ],
      patterns: [
        {
          en: 'I just wanted to follow up on […]. Should I loop in [Ken]?',
          vi: 'Mình chỉ muốn hỏi lại về […]. Mình có nên thêm [Ken] vào không?',
        },
      ],
      pronunciation: [
        {
          sound: 'hit send · follow up',
          tip: {
            vi: 'Đọc rõ âm cuối /d/ ở send và nối follow‿up mượt mà.',
            en: 'Keep final /d/ clear in send and link follow‿up.',
          },
          example: 'hit send · follow up · attached',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, did you get my email regarding the client price list?' },
        { speaker: 'B', text: 'Sorry for the late reply! Yes, received with thanks.' },
        { speaker: 'A', text: 'Great. Should I loop in Anna before I hit send to the client?' },
        { speaker: 'B', text: 'Yes, loop her in and ping me once it goes out!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Ken và tự chấm điểm.', en: 'Complete the role-play with Ken and self-rate.' },
      ],
      voicePromptEn: 'Sorry for the late reply! Received with thanks. Please loop in Anna and ping me after.',
      voicePromptVi: 'Xin lỗi vì trả lời muộn! Mình đã nhận được rồi. Bạn thêm Anna vào rồi nhắn mình sau nhé.',
      nextDayTeaser: { vi: 'Tuần 60: Họp nhóm ngắn & Ghi chú!', en: 'Week 60: Short Team Meetings & Notes!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi nhanh trên chat/bàn làm việc với Ken về email gửi khách.', en: 'Quick follow-up with colleague Ken about a client email.' },
        partnerName: 'Ken',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Just following up—did you see my email with the new price list?', vi: 'Chào bạn! Mình hỏi lại chút—bạn thấy email bảng giá mới của mình chưa?' },
          { speaker: 'learner', en: 'Sorry for the late reply! Yes, received with thanks. I am checking it now.', vi: 'Xin lỗi vì trả lời muộn! Mình nhận được rồi, cảm ơn bạn. Mình đang xem đây.' },
          { speaker: 'partner', en: 'Awesome. Should I loop in Anna on this thread before sending?', vi: 'Tuyệt. Trước khi gửi mình có nên thêm Anna vào chuỗi email này không?' },
          { speaker: 'learner', en: 'Yes, please loop her in, and ping me once you hit send!', vi: 'Có, bạn thêm chị ấy vào nhé, rồi nhắn mình khi nào bạn bấm gửi!' },
        ],
      },
      rubricCriteria: [
        { id: 'w59-c1', label: { vi: 'Xác nhận đã nhận & xin lỗi rep muộn tự nhiên', en: 'Acknowledged receipt & apologized for late reply naturally' }, description: { vi: 'Tự đánh giá độ trôi chảy khi hội thoại.', en: 'Self-assess conversational fluency.' }, maxPoints: 5 },
        { id: 'w59-c2', label: { vi: 'Dùng đúng cụm loop in / ping me / hit send', en: 'Used loop in / ping me / hit send accurately' }, description: { vi: 'Tự đánh giá độ trôi chảy khi hội thoại.', en: 'Self-assess conversational fluency.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_60 = buildWeekLessons({
  weekNumber: 60,
  level: 'Level A1→A2',
  weekTitleVi: 'Họp nhóm ngắn & Ghi chú',
  weekTitleEn: 'Short Team Meetings & Notes',
  days: [
    {
      dayNumber: 1,
      slug: 'meeting-agenda-basics',
      title: { vi: 'Mở đầu cuộc họp & Nêu chương trình họp', en: 'Starting a Meeting & Sharing the Agenda' },
      subtitle: { vi: 'agenda, kick off, goal, take notes', en: 'Open short team meetings clearly' },
      goal: {
        vi: 'Biết cách mở đầu một cuộc họp ngắn 15 phút và nêu rõ mục tiêu buổi họp.',
        en: 'Open a short team meeting and state the agenda clearly.',
      },
      intro: {
        vi: 'Họp ngắn mỗi sáng hay họp dự án không cần bài phát biểu dài: chỉ cần chào, nêu 2–3 gạch đầu dòng agenda và bắt đầu thôi!',
        en: 'Short team syncs only need a warm start and 2–3 clear agenda points.',
      },
      vocab: [
        { en: 'agenda', ipa: '/əˈdʒen.də/', vi: 'chương trình họp / các mục cần bàn', example: 'We have three items on today’s agenda.' },
        { en: 'kick off', ipa: '/kɪk ɔːf/', vi: 'bắt đầu (cuộc họp/dự án)', example: 'Let’s kick off the meeting on time.' },
        { en: 'take notes', ipa: '/teɪk noʊts/', vi: 'ghi chú', example: 'Who is taking notes today?' },
        { en: 'sync', ipa: '/sɪŋk/', vi: 'họp đồng bộ nhanh', example: 'Let’s have a 10-minute sync at 9 a.m.' },
      ],
      patterns: [
        {
          en: 'Thanks for joining! Let’s kick off—today’s agenda has [two items].',
          vi: 'Cảm ơn mọi người đã tham gia! Mình bắt đầu nhé—chương trình hôm nay có [hai mục].',
        },
      ],
      pronunciation: [
        {
          sound: 'agenda /əˈdʒen.də/ · sync /sɪŋk/',
          tip: {
            vi: 'Agenda nhấn âm 2 JEN: ơ-GEN-đờ. Sync đọc gọn /sɪŋk/ (như "sing" thêm âm /k/).',
            en: 'Stress GEN in a-GEN-da; end sync with /ŋk/.',
          },
          example: 'agenda · kick off · take notes · sync',
        },
      ],
      audioLines: [
        'Good morning everyone, thanks for joining our quick sync.',
        'Let’s kick off! Today’s agenda has two main topics.',
        'First, the launch timeline. Second, our budget update.',
        'Minh, could you take notes for the team today?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu cuộc họp và để ý các từ khóa.', en: 'Listen to the 4 meeting opening lines.' },
        { vi: 'Thu âm câu mở đầu cuộc họp ngắn 2 mục.', en: 'Record opening a short 2-item meeting.' },
      ],
      voicePromptEn: 'Thanks for joining! Let’s kick off. Today’s agenda has two items: timeline and budget.',
      voicePromptVi: 'Cảm ơn mọi người đã tham gia! Mình bắt đầu nhé. Chương trình hôm nay có hai mục: tiến độ và ngân sách.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hiểu các ý kiến & quyết định trong cuộc họp!', en: 'Day 2: Listening to meeting decisions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe phần mở đầu cuộc họp và chọn đáp án đúng.', en: 'Listen to the meeting opening and choose the right answer.' },
        items: [
          {
            id: 'w60d1-q1',
            question: { vi: 'Ai được nhờ ghi chú cho buổi họp hôm nay?', en: 'Who is asked to take notes today?' },
            options: ['Cả nhóm', 'Minh', 'Người chủ trì cuộc họp'],
            correctIndex: 1,
            explanation: { vi: 'Audio hỏi: "Minh, could you take notes for the team today?"', en: 'Minh is asked to take notes.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'meeting-listening-decisions',
      title: { vi: 'Nghe sâu: Ý kiến & Chốt hành động trong họp', en: 'Deep Listening: Opinions & Action Items' },
      subtitle: { vi: 'agree, point, action item, next step', en: 'Catch who does what after a meeting' },
      goal: {
        vi: 'Nghe bắt được ai đồng ý, ai đề xuất gì và việc cần làm sau cuộc họp (action items).',
        en: 'Catch agreements, suggestions, and post-meeting action items.',
      },
      intro: {
        vi: 'Đi họp quan trọng nhất là nghe ra "Ai làm gì và khi nào xong". Cùng luyện nghe 1 đoạn họp nhóm 4 câu cực thực tế!',
        en: 'The key to any meeting is catching who will do what by when.',
      },
      vocab: [
        { en: 'good point', ipa: '/ɡʊd pɔɪnt/', vi: 'ý kiến hay / điểm hợp lý', example: 'That is a good point, let’s do that.' },
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.təm/', vi: 'đầu việc cần làm sau họp', example: 'Let’s review our action items before ending.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'hiểu thống nhất cùng một ý', example: 'Are we all on the same page?' },
      ],
      patterns: [
        {
          en: 'That’s a good point. Let’s make [updating the slides] an action item for [Friday].',
          vi: 'Ý kiến hay đấy. Mình chốt [cập nhật slide] thành đầu việc cho [thứ Sáu] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'action item /ˈæk.ʃən ˈaɪ.təm/',
          tip: {
            vi: 'Action đọc ÉK-shần (không đọc "ác-sần"). Item đọc AI-tờm.',
            en: 'Use /æ/ in AC-tion and /aɪ/ in I-tem.',
          },
          example: 'good point · action item · on the same page',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I think we should test the new page with five users first.' },
        { speaker: 'B', text: 'That is a good point! It will save us time later.' },
        { speaker: 'A', text: 'Great, so our action item is to run the test by Wednesday.' },
        { speaker: 'B', text: 'Sounds good. I will send out the meeting notes after this call.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'That is a good point! Our action item is to run the test by Wednesday.',
      voicePromptVi: 'Ý kiến hay đấy! Đầu việc của chúng ta là chạy thử nghiệm trước thứ Tư.',
      nextDayTeaser: { vi: 'Ngày 3: Đưa ra ý kiến nhẹ nhàng trong cuộc họp!', en: 'Day 3: Sharing opinions politely in meetings!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn họp nhóm và chọn đáp án đúng.', en: 'Listen to the team meeting and choose the correct answers.' },
        items: [
          {
            id: 'w60d2-q1',
            question: { vi: 'Nhóm thống nhất sẽ thử nghiệm trang mới với bao nhiêu người dùng trước?', en: 'How many users will they test the new page with first?' },
            options: ['3 người', '5 người', '10 người'],
            correctIndex: 1,
            explanation: { vi: 'Người A đề xuất: "test the new page with five users first."', en: 'Five users first.' },
          },
          {
            id: 'w60d2-q2',
            question: { vi: 'Đầu việc (action item) cần hoàn thành trước hôm nào?', en: 'By when must the action item be completed?' },
            options: ['Thứ Ba', 'Thứ Tư', 'Thứ Sáu'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "run the test by Wednesday."', en: 'By Wednesday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sharing-opinions-meetings',
      title: { vi: 'Nêu ý kiến & Xin phép phát biểu khi họp', en: 'Sharing Opinions & Jumping In Politely' },
      subtitle: { vi: 'In my opinion / Can I add something? / What do you think?', en: 'Speak up politely in team meetings' },
      goal: {
        vi: 'Biết cách xin phép nói thêm ý và nêu quan điểm ngắn gọn trong cuộc họp.',
        en: 'Jump into a discussion politely and share a short opinion.',
      },
      intro: {
        vi: 'Muốn đóng góp ý kiến trong cuộc họp tiếng Anh mà không sợ cắt ngang lời người khác? Dùng ngay "Can I add one quick thing?" nhé!',
        en: 'Want to speak up without interrupting rudely? Start with "Can I add one quick thing?"',
      },
      vocab: [
        { en: 'in my opinion', ipa: '/ɪn maɪ əˈpɪn.jən/', vi: 'theo ý kiến của tôi', example: 'In my opinion, the blue design looks cleaner.' },
        { en: 'add something', ipa: '/æd ˈsʌm.θɪŋ/', vi: 'nói thêm một ý', example: 'Can I add something here?' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ lại', example: 'Could you clarify that last point?' },
      ],
      patterns: [
        {
          en: 'Can I add one quick thing? In my opinion, [we should keep it simple].',
          vi: 'Tôi nói thêm một ý nhanh được không? Theo tôi thì [chúng ta nên giữ cho đơn giản].',
        },
      ],
      pronunciation: [
        {
          sound: 'opinion /əˈpɪn.jən/ · clarify /ˈkler.ə.faɪ/',
          tip: {
            vi: 'Opinion nhấn âm 2 PIN: ơ-PIN-yần. Clarify nhấn âm 1 CLA: KLE-rơ-fai.',
            en: 'Stress PIN in o-PIN-ion and CLAR in CLAR-i-fy.',
          },
          example: 'in my opinion · add something · clarify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Can I add one quick thing about the delivery fee?' },
        { speaker: 'B', text: 'Yes, go ahead!' },
        { speaker: 'A', text: 'In my opinion, free shipping over 50 dollars will bring more orders.' },
        { speaker: 'B', text: 'Good idea. Let’s note that down for the team.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Thu âm câu xin phát biểu và nêu ý kiến của bạn.', en: 'Record jumping in and sharing an opinion.' },
      ],
      voicePromptEn: 'Can I add one quick thing? In my opinion, we should keep the design simple.',
      voicePromptVi: 'Tôi nói thêm một ý nhanh được không? Theo tôi, chúng ta nên giữ thiết kế đơn giản.',
      nextDayTeaser: { vi: 'Ngày 4: Tóm tắt & Ghi chú sau cuộc họp!', en: 'Day 4: Summarizing & wrapping up meetings!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đề xuất của người A.', en: 'Listen and choose Speaker A’s suggestion.' },
        items: [
          {
            id: 'w60d3-q1',
            question: { vi: 'Người A đề xuất chính sách gì?', en: 'What does Speaker A suggest?' },
            options: ['Giảm giá 50% toàn bộ sản phẩm', 'Miễn phí giao hàng cho đơn trên 50 đô', 'Đóng cửa hàng sớm hơn'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "free shipping over 50 dollars will bring more orders."', en: 'Free shipping over 50 dollars.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'meeting-recap-notes',
      title: { vi: 'Tóm tắt lại ý chính & Chốt cuộc họp', en: 'Recapping Notes & Wrapping Up' },
      subtitle: { vi: 'to recap, summarize, send out notes, wrap up', en: 'Confirm decisions before ending a meeting' },
      goal: {
        vi: 'Biết cách tóm tắt nhanh 2–3 quyết định cuối buổi họp để cả nhóm cùng nắm.',
        en: 'Recap key decisions clearly before ending a meeting.',
      },
      intro: {
        vi: 'Trước khi tắt Zoom hay rời phòng họp, một câu tóm tắt "Just to recap…" giúp không ai quên việc mình cần làm!',
        en: 'A quick "Just to recap…" before ending ensures nobody forgets their next step.',
      },
      vocab: [
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'tóm tắt lại', example: 'Just to recap, Lan will call the client.' },
        { en: 'send out', ipa: '/send aʊt/', vi: 'gửi đi (cho nhiều người)', example: 'I will send out the notes this afternoon.' },
        { en: 'follow-up', ipa: '/ˈfɑː.loʊ.ʌp/', vi: 'buổi/tin nhắn tiếp theo', example: 'Let’s book a follow-up meeting next week.' },
      ],
      patterns: [
        {
          en: 'Just to recap, [Alex handles the slides] and [I will send out the notes].',
          vi: 'Tóm tắt lại nhé: [Alex phụ trách slide] còn [tôi sẽ gửi biên bản họp].',
        },
      ],
      pronunciation: [
        {
          sound: 'recap /ˈriː.kæp/',
          tip: {
            vi: 'Đọc rõ âm /æ/ ở CAP: RII-kép.',
            en: 'Keep /æ/ crisp in RE-cap.',
          },
          example: 'recap · send out · follow-up · wrap up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We are almost out of time. Let’s wrap up!' },
        { speaker: 'B', text: 'Just to recap, I am updating the budget and Ken is emailing the client.' },
        { speaker: 'A', text: 'Right! And I will send out the meeting notes by 3 p.m.' },
        { speaker: 'B', text: 'Thanks everyone, talk soon!' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn kết cuộc họp và trả lời câu hỏi.', en: 'Listen to the meeting wrap-up and answer the quiz.' },
      ],
      voicePromptEn: 'Just to recap, Ken is emailing the client, and I will send out the notes by 3 p.m.',
      voicePromptVi: 'Tóm tắt lại nhé, Ken sẽ gửi email cho khách hàng, còn tôi sẽ gửi ghi chú cuộc họp trước 3 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 5: Nối trọn 1 phút tóm tắt cuộc họp!', en: 'Day 5: 1-minute meeting recap talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn việc người A sẽ làm sau cuộc họp.', en: 'Listen and choose what Speaker A will do after the meeting.' },
        items: [
          {
            id: 'w60d4-q1',
            question: { vi: 'Người A sẽ làm gì trước 3 giờ chiều?', en: 'What will Speaker A do by 3 p.m.?' },
            options: ['Cập nhật ngân sách', 'Gửi ghi chú cuộc họp cho mọi người', 'Gọi điện cho khách hàng'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I will send out the meeting notes by 3 p.m."', en: 'Send out the meeting notes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-meeting-recap',
      title: { vi: 'Nối câu: Tóm tắt trọn 1 buổi họp ngắn', en: 'Full Short Meeting Recap' },
      subtitle: { vi: 'Mở đầu → Quyết định → Đầu việc → Kết thúc', en: '4-step meeting summary' },
      goal: {
        vi: 'Tự nói liền mạch bản tóm tắt một buổi họp nhóm ngắn trong 30–45 giây.',
        en: 'Deliver a 30–45 second summary of a short team meeting.',
      },
      intro: {
        vi: 'Ghép toàn bộ từ vựng tuần 60 để báo cáo lại kết quả buổi họp cho sếp hoặc đồng nghiệp vắng mặt!',
        en: 'Combine this week’s phrases to brief a teammate who missed the meeting!',
      },
      vocab: [
        { en: 'decision', ipa: '/dɪˈsɪʒ.ən/', vi: 'quyết định', example: 'We made two key decisions today.' },
      ],
      patterns: [
        {
          en: 'In today’s sync, we covered [two items]. Our main action item is […].',
          vi: 'Trong buổi họp nhanh hôm nay, chúng ta bàn [hai mục]. Đầu việc chính là […].',
        },
      ],
      pronunciation: [
        {
          sound: 'decision /dɪˈsɪʒ.ən/',
          tip: {
            vi: 'Decision nhấn âm 2 SI với âm /ʒ/ rung nhẹ: đi-SI-zhần.',
            en: 'Stress SI with voiced /ʒ/ in de-CI-sion.',
          },
          example: 'decision · recap · agenda · action item',
        },
      ],
      audioLines: [
        'In today’s 15-minute sync, we covered two items on the agenda.',
        'First, we agreed to test the new page with five users by Wednesday.',
        'Second, Ken will email the client with the updated price list.',
        'Just to recap, I will send out the notes by 3 p.m. Thanks everyone!',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm phần tóm tắt cuộc họp 4 câu.', en: 'Listen and record your 4-sentence meeting recap.' },
      ],
      voicePromptEn: 'In today’s sync, we covered two items. Just to recap, I will send out the notes by 3 p.m.',
      voicePromptVi: 'Trong buổi họp hôm nay, chúng ta bàn hai mục. Tóm tắt lại, tôi sẽ gửi ghi chú trước 3 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill họp nhóm & ghi chú!', en: 'Day 6: Team Meetings Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week60-drill',
      title: { vi: 'Phản xạ nhanh Họp nhóm & Ghi chú', en: 'Speed Drill: Team Meetings' },
      subtitle: { vi: 'Bật câu kick off, good point, recap trong 4–5 giây', en: '4-second meeting reflexes' },
      goal: {
        vi: 'Phản xạ nhanh các câu điều phối, phát biểu và tóm tắt khi họp.',
        en: 'Respond rapidly with key meeting phrases.',
      },
      intro: {
        vi: '4 tình huống họp nhóm thực tế — bật câu trả lời ngay!',
        en: '4 real team meeting prompts—respond right away!',
      },
      vocab: [
        { en: 'out of time', ipa: '/aʊt əv taɪm/', vi: 'hết giờ', example: 'We are almost out of time.' },
      ],
      patterns: [
        {
          en: 'Just to recap, […].',
          vi: 'Tóm tắt lại nhé, […].',
        },
      ],
      pronunciation: [
        {
          sound: 'out of time',
          tip: {
            vi: 'Nối out‿of thành AU-đờv trước time.',
            en: 'Link out‿of smoothly before time.',
          },
          example: 'out of time · kick off · good point',
        },
      ],
      audioLines: [
        'Let’s kick off today’s sync! Who is taking notes?',
        'Just to recap, I will send out the notes this afternoon.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Can I add one quick thing? That is a good point, and let’s recap the action items.',
      voicePromptVi: 'Tôi thêm một ý nhanh nhé? Đó là ý kiến hay, mình tóm tắt lại các đầu việc nha.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp nhóm 15 phút!', en: 'Day 7: 15-Minute Team Sync Role-Play!' },
      speedDrill: [
        { id: 'w60-sd1', promptEn: 'Start the meeting and mention two agenda items.', promptVi: 'Mở đầu cuộc họp và nói hôm nay có 2 mục.', sampleAnswerEn: 'Let’s kick off! Today’s agenda has two items.', sampleAnswerVi: 'Mình bắt đầu nhé! Chương trình hôm nay có hai mục.', targetSeconds: 4 },
        { id: 'w60-sd2', promptEn: 'Ask to add a quick comment in the meeting.', promptVi: 'Xin phép nói thêm một ý nhanh trong cuộc họp.', sampleAnswerEn: 'Can I add one quick thing?', sampleAnswerVi: 'Mình nói thêm một ý nhanh được không?', targetSeconds: 4 },
        { id: 'w60-sd3', promptEn: 'Agree with a teammate’s idea.', promptVi: 'Khen ý kiến của đồng đội là một điểm hay.', sampleAnswerEn: 'That is a good point! Let’s do that.', sampleAnswerVi: 'Ý kiến hay đấy! Mình làm vậy nhé.', targetSeconds: 4 },
        { id: 'w60-sd4', promptEn: 'Promise to send out the meeting notes.', promptVi: 'Nói bạn sẽ gửi ghi chú cuộc họp sau buổi họp.', sampleAnswerEn: 'I will send out the meeting notes right after this.', sampleAnswerVi: 'Mình sẽ gửi ghi chú cuộc họp ngay sau buổi này.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week60-roleplay',
      title: { vi: 'Nhập vai: Họp đồng bộ nhanh đầu tuần', en: 'Role-Play: Quick Team Sync' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng trưởng nhóm Hannah', en: '4-turn sync dialogue with Hannah' },
      goal: {
        vi: 'Đóng góp ý kiến, chốt action item và tóm tắt ghi chú trong cuộc họp.',
        en: 'Share an opinion, confirm an action item, and recap notes in a sync.',
      },
      intro: {
        vi: 'Tham gia buổi họp nhanh 15 phút cùng trưởng nhóm Hannah để chốt đầu việc tuần này nhé!',
        en: 'Join a 15-minute team sync with team lead Hannah to lock in this week’s action items!',
      },
      vocab: [
        { en: 'wrap this up', ipa: '/ræp ðɪs ʌp/', vi: 'kết thúc buổi họp này', example: 'Let’s wrap this up on time.' },
      ],
      patterns: [
        {
          en: 'In my opinion, […]. Just to recap, I will […].',
          vi: 'Theo tôi thì […]. Tóm tắt lại, tôi sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'wrap this up',
          tip: {
            vi: 'Giữ âm /ð/ ở this trước khi nối sang up.',
            en: 'Keep /ð/ clear in this before linking to up.',
          },
          example: 'wrap this up · on the same page · action item',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let’s kick off our quick sync! First item: the product demo.' },
        { speaker: 'B', text: 'Can I add one quick thing? In my opinion, we should test the slides today.' },
        { speaker: 'A', text: 'Good point! Let’s make that our main action item before 4 p.m.' },
        { speaker: 'B', text: 'Just to recap, I will test the slides and send out the notes!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Hannah và tự đánh giá.', en: 'Finish the role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'Can I add one quick thing? In my opinion, we should test the slides today.',
      voicePromptVi: 'Mình thêm một ý nhanh được không? Theo mình, hôm nay ta nên thử trước bộ slide.',
      nextDayTeaser: { vi: 'Tuần 61: Công nghệ & Lỗi thường gặp!', en: 'Week 61: Tech Issues & Troubleshooting!' },
      rolePlay: {
        scenario: { vi: 'Họp đồng bộ nhanh đầu tuần cùng trưởng nhóm Hannah.', en: 'Weekly quick sync with team lead Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Morning! Let’s kick off our quick sync. Any thoughts on today’s demo?', vi: 'Chào buổi sáng! Mình bắt đầu họp nhanh nhé. Bạn có ý kiến gì cho buổi demo hôm nay không?' },
          { speaker: 'learner', en: 'Can I add one quick thing? In my opinion, we should test the slides early.', vi: 'Mình thêm một ý nhanh được không? Theo mình, ta nên chạy thử slide sớm.' },
          { speaker: 'partner', en: 'That is a good point! Are we all on the same page for the 3 p.m. deadline?', vi: 'Ý kiến hay đấy! Mọi người thống nhất hạn 3 giờ chiều chứ?' },
          { speaker: 'learner', en: 'Yes! Just to recap, I will test the slides and send out the meeting notes.', vi: 'Vâng! Tóm tắt lại, mình sẽ thử slide và gửi ghi chú cuộc họp nhé.' },
        ],
      },
      rubricCriteria: [
        { id: 'w60-c1', label: { vi: 'Xin phát biểu & nêu ý kiến lịch sự (Can I add / In my opinion)', en: 'Jumped in and shared opinion politely' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi họp.', en: 'Self-assess clarity in meetings.' }, maxPoints: 5 },
        { id: 'w60-c2', label: { vi: 'Chốt & tóm tắt lại đúng đầu việc bằng Just to recap', en: 'Recapped action items clearly using Just to recap' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi họp.', en: 'Self-assess clarity in meetings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_61 = buildWeekLessons({
  weekNumber: 61,
  level: 'Level A1→A2',
  weekTitleVi: 'Công nghệ & Lỗi thường gặp',
  weekTitleEn: 'Tech Issues & Troubleshooting',
  days: [
    {
      dayNumber: 1,
      slug: 'common-tech-problems',
      title: { vi: 'Mô tả lỗi Wi-Fi, màn hình & âm thanh', en: 'Describing Wi-Fi, Screen & Audio Issues' },
      subtitle: { vi: 'frozen, disconnected, muted, lagging, restart', en: 'Report common tech glitches clearly' },
      goal: {
        vi: 'Nói ngay được lỗi đang gặp (mạng rớt, màn hình đơ, mic tắt) khi làm việc hoặc họp online.',
        en: 'Report common tech glitches like frozen screens or dropped Wi-Fi immediately.',
      },
      intro: {
        vi: 'Đang họp online mà màn hình đứng hình hoặc mất tiếng thì nói sao cho nhanh? Học 5 từ "cứu nguy" công nghệ hôm nay nhé!',
        en: 'Learn 5 lifesaver tech words for frozen screens, muted mics, and Wi-Fi drops!',
      },
      vocab: [
        { en: 'frozen', ipa: '/ˈfroʊ.zən/', vi: 'bị đơ / đứng hình', example: 'My screen is completely frozen.' },
        { en: 'disconnected', ipa: '/ˌdɪs.kəˈnek.tɪd/', vi: 'bị mất kết nối', example: 'The Wi-Fi got disconnected again.' },
        { en: 'muted', ipa: '/ˈmjuː.tɪd/', vi: 'đang bị tắt tiếng', example: 'Sorry, you are still muted!' },
        { en: 'lagging', ipa: '/ˈlæɡ.ɪŋ/', vi: 'bị giật / chậm', example: 'My video is lagging because of weak Wi-Fi.' },
        { en: 'restart', ipa: '/ˌriːˈstɑːrt/', vi: 'khởi động lại', example: 'Let me restart my laptop and rejoin.' },
      ],
      patterns: [
        {
          en: 'Sorry, my [screen is frozen]. Let me [restart and rejoin in two minutes].',
          vi: 'Xin lỗi, [màn hình của tôi bị đơ]. Để tôi [khởi động lại và vào lại sau 2 phút].',
        },
      ],
      pronunciation: [
        {
          sound: 'frozen /ˈfroʊ.zən/ · muted /ˈmjuː.tɪd/',
          tip: {
            vi: 'Frozen nhấn âm 1 FROU: FRÂU-zần. Muted đọc MIU-tịt (có âm /j/ sau /m/).',
            en: 'Stress FRO in FRO-zen; pronounce /juː/ clearly in MU-ted.',
          },
          example: 'frozen · disconnected · muted · lagging · restart',
        },
      ],
      audioLines: [
        'Hi everyone, can you hear me okay?',
        'Wait—you are muted! Click the microphone icon.',
        'Oh, sorry about that! Also, my screen is lagging a bit.',
        'No worries, just turn off your camera or restart if needed.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách báo lỗi nhanh.', en: 'Listen to the 4 lines and notice how issues are reported.' },
        { vi: 'Thu âm câu báo lỗi mic/màn hình khi họp online.', en: 'Record reporting a mic or screen issue.' },
      ],
      voicePromptEn: 'Sorry, my screen is frozen and the Wi-Fi is lagging. Let me restart and rejoin!',
      voicePromptVi: 'Xin lỗi, màn hình mình bị đơ và Wi-Fi hơi giật. Để mình khởi động lại rồi vào lại nhé!',
      nextDayTeaser: { vi: 'Ngày 2: Nghe nhân viên IT hướng dẫn sửa lỗi!', en: 'Day 2: Listening to IT troubleshooting steps!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn lỗi đầu tiên xảy ra trong cuộc gọi.', en: 'Listen and choose the first issue that happens.' },
        items: [
          {
            id: 'w61d1-q1',
            question: { vi: 'Ban đầu người nói gặp vấn đề gì?', en: 'What is the first issue?' },
            options: ['Bị tắt mic (muted)', 'Hết pin laptop', 'Mất kết nối Wi-Fi hoàn toàn'],
            correctIndex: 0,
            explanation: { vi: 'Audio nhắc: "Wait—you are muted! Click the microphone icon."', en: 'The speaker is muted.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'it-helpdesk-listening',
      title: { vi: 'Nghe sâu: Nhân viên IT hướng dẫn xử lý lỗi', en: 'Deep Listening: IT Helpdesk Instructions' },
      subtitle: { vi: 'plug in, refresh, clear cache, error message', en: 'Follow step-by-step tech troubleshooting' },
      goal: {
        vi: 'Nghe hiểu các bước hướng dẫn xử lý lỗi máy tính/mạng từ bộ phận IT.',
        en: 'Follow basic troubleshooting instructions from IT support.',
      },
      intro: {
        vi: 'Khi gọi bộ phận IT, bạn sẽ nghe các động từ chỉ thao tác rất quen thuộc như "refresh", "plug in" hay "reboot". Cùng luyện nghe bắt đúng từng bước nhé!',
        en: 'IT support uses clear action verbs like refresh, plug in, and reboot. Practice catching each step!',
      },
      vocab: [
        { en: 'plug in', ipa: '/plʌɡ ɪn/', vi: 'cắm dây vào', example: 'Make sure the cable is plugged in tightly.' },
        { en: 'refresh', ipa: '/rɪˈfreʃ/', vi: 'tải lại trang', example: 'Try refreshing the browser page.' },
        { en: 'error message', ipa: '/ˈer.ɚ ˈmes.ɪdʒ/', vi: 'thông báo lỗi', example: 'Take a screenshot of the error message.' },
        { en: 'update', ipa: '/ʌpˈdeɪt/', vi: 'cập nhật', example: 'You need to update the app first.' },
      ],
      patterns: [
        {
          en: 'Have you tried [restarting] or [refreshing the page]?',
          vi: 'Bạn đã thử [khởi động lại] hoặc [tải lại trang] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'refresh /rɪˈfreʃ/ · plug in /plʌɡ ɪn/',
          tip: {
            vi: 'Refresh nhấn âm 2 FRESH: ri-FRÉSH. "Plug in" nối âm thành PLẮ-gin.',
            en: 'Stress FRESH in re-FRESH; link plug‿in smoothly.',
          },
          example: 'plug in · refresh · error message · update',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'IT Support, this is Sam. What seems to be the problem?' },
        { speaker: 'B', text: 'Hi Sam, I cannot log in to the company portal. I keep getting an error message.' },
        { speaker: 'A', text: 'Have you tried refreshing the page and checking your password?' },
        { speaker: 'B', text: 'Yes, I did both, and it still says "Network error."' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi hiểu bài.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'I keep getting an error message on the portal. I already tried refreshing the page.',
      voicePromptVi: 'Tôi cứ bị hiện thông báo lỗi trên cổng thông tin. Tôi đã thử tải lại trang rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Xin hỗ trợ kỹ thuật & gửi ảnh chụp màn hình!', en: 'Day 3: Asking IT for help & sending screenshots!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi hỗ trợ IT và chọn đáp án đúng.', en: 'Listen to the IT call and choose the right answers.' },
        items: [
          {
            id: 'w61d2-q1',
            question: { vi: 'Người gọi đang gặp lỗi gì?', en: 'What problem is the caller having?' },
            options: ['Không bật được màn hình', 'Không đăng nhập được vào cổng công ty', 'Máy in bị kẹt giấy'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I cannot log in to the company portal."', en: 'Cannot log in to the company portal.' },
          },
          {
            id: 'w61d2-q2',
            question: { vi: 'Người gọi đã thử làm gì trước đó?', en: 'What has the caller already tried?' },
            options: ['Đổi máy tính khác', 'Tải lại trang và kiểm tra mật khẩu', 'Cắm lại dây mạng'],
            correctIndex: 1,
            explanation: { vi: 'Người B trả lời: "Yes, I did both" (refreshing & checking password).', en: 'Refreshing the page and checking the password.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sending-screenshots-tickets',
      title: { vi: 'Gửi ảnh chụp lỗi & Mô tả chi tiết cho IT', en: 'Sending Screenshots & Reporting Bugs' },
      subtitle: { vi: 'screenshot, crash, keep + V-ing, work properly', en: 'Give clear details when asking tech support' },
      goal: {
        vi: 'Mô tả được lỗi lặp đi lặp lại ("keep crashing") và gửi ảnh chụp màn hình cho IT.',
        en: 'Describe recurring bugs and send screenshots clearly to IT.',
      },
      intro: {
        vi: 'Một câu "The app keeps crashing" kèm ảnh chụp màn hình giúp IT sửa lỗi cho bạn nhanh gấp đôi!',
        en: 'Saying "The app keeps crashing" plus a screenshot helps IT fix your issue twice as fast!',
      },
      vocab: [
        { en: 'screenshot', ipa: '/ˈskriːn.ʃɑːt/', vi: 'ảnh chụp màn hình', example: 'I will send you a screenshot of the bug.' },
        { en: 'crash', ipa: '/kræʃ/', vi: 'bị sập / tự thoát ứng dụng', example: 'The app keeps crashing when I export PDF.' },
        { en: 'properly', ipa: '/ˈprɑː.pɚ.li/', vi: 'đúng cách / bình thường', example: 'My microphone is not working properly.' },
      ],
      patterns: [
        {
          en: 'The [app] keeps [crashing] when I [open this file]. I will send you a screenshot.',
          vi: '[Ứng dụng] cứ bị [sập] mỗi khi tôi [mở tệp này]. Tôi sẽ gửi bạn ảnh chụp màn hình.',
        },
      ],
      pronunciation: [
        {
          sound: 'screenshot /ˈskriːn.ʃɑːt/ · crash /kræʃ/',
          tip: {
            vi: 'Screenshot nhấn âm 1 SCREEN: SKRIIN-shót. Crash kết thúc bằng âm /ʃ/.',
            en: 'Stress SCREEN in SCREEN-shot; end crash with /ʃ/.',
          },
          example: 'screenshot · crash · properly · keep crashing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Could you send me a screenshot of that error?' },
        { speaker: 'B', text: 'Sure, I just sent it on Slack. The app keeps crashing when I save.' },
        { speaker: 'A', text: 'Got it! Let me reset your account and check if it works properly.' },
        { speaker: 'B', text: 'Thanks so much!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Thu âm câu mô tả lỗi phần mềm và hẹn gửi ảnh chụp màn hình.', en: 'Record describing an app bug and sending a screenshot.' },
      ],
      voicePromptEn: 'The app keeps crashing when I save my file. I will send you a screenshot on Slack.',
      voicePromptVi: 'Ứng dụng cứ bị sập mỗi khi tôi lưu tệp. Tôi sẽ gửi bạn ảnh chụp màn hình trên Slack.',
      nextDayTeaser: { vi: 'Ngày 4: Chia sẻ màn hình & kiểm tra âm thanh trong cuộc họp!', en: 'Day 4: Screen sharing & audio checks!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thời điểm ứng dụng bị sập.', en: 'Listen and choose when the app crashes.' },
        items: [
          {
            id: 'w61d3-q1',
            question: { vi: 'Ứng dụng bị sập khi người B làm thao tác nào?', en: 'When does the app keep crashing?' },
            options: ['Khi đăng nhập', 'Khi lưu tệp (save)', 'Khi chia sẻ màn hình'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "The app keeps crashing when I save."', en: 'When saving.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'screen-share-audio-check',
      title: { vi: 'Kiểm tra loa, mic & Chia sẻ màn hình', en: 'Screen Sharing & Audio Checks' },
      subtitle: { vi: 'share my screen, hear me, cutting out, echo', en: 'Handle online meeting tech checks smoothly' },
      goal: {
        vi: 'Biết hỏi "Mọi người thấy màn hình của tôi chưa?" và báo khi tiếng bị rè hoặc mất đoạn.',
        en: 'Ask if people can see your screen and report audio cutting out.',
      },
      intro: {
        vi: 'Trước khi thuyết trình online, chỉ cần 2 câu kiểm tra mic và màn hình là bạn yên tâm nói trôi chảy!',
        en: 'Two quick check questions before presenting online save everyone’s time!',
      },
      vocab: [
        { en: 'share my screen', ipa: '/ʃer maɪ skriːn/', vi: 'chia sẻ màn hình của tôi', example: 'Let me share my screen now.' },
        { en: 'cutting out', ipa: '/ˈkʌt.ɪŋ aʊt/', vi: 'bị ngắt quãng / chập chờn (tiếng)', example: 'Sorry, your voice is cutting out.' },
        { en: 'echo', ipa: '/ˈek.oʊ/', vi: 'tiếng vang', example: 'There is a slight echo on the call.' },
      ],
      patterns: [
        {
          en: 'Can everyone see my screen? — Yes, loud and clear!',
          vi: 'Mọi người thấy màn hình của mình chưa? — Thấy rồi, rõ nét luôn!',
        },
      ],
      pronunciation: [
        {
          sound: 'cutting out /ˈkʌt.ɪŋ aʊt/ · echo /ˈek.oʊ/',
          tip: {
            vi: 'Echo đọc là É-kôu (chữ ch đọc là /k/). "Cutting out" nối âm mượt.',
            en: 'Pronounce ch as /k/ in ECH-o; link cutting‿out smoothly.',
          },
          example: 'share my screen · cutting out · echo',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let me share my screen. Can everyone see the slides?' },
        { speaker: 'B', text: 'Yes, we can see them, but your audio is cutting out a little.' },
        { speaker: 'A', text: 'Oh, let me switch to my headset. Is this better?' },
        { speaker: 'B', text: 'Much better! Loud and clear now.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'Let me share my screen. Can everyone see the slides and hear me clearly?',
      voicePromptVi: 'Để mình chia sẻ màn hình nhé. Mọi người thấy slide và nghe mình rõ không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói trọn 1 đoạn báo lỗi & xử lý sự cố!', en: 'Day 5: Complete tech issue report!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn cách người A khắc phục lỗi âm thanh.', en: 'Listen and choose how Speaker A fixes the audio.' },
        items: [
          {
            id: 'w61d4-q1',
            question: { vi: 'Người A đã làm gì để hết bị chập chờn tiếng?', en: 'How does Speaker A fix the audio?' },
            options: ['Tắt camera', 'Đổi sang tai nghe (headset)', 'Khởi động lại máy tính'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "let me switch to my headset."', en: 'Switching to a headset.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-tech-report',
      title: { vi: 'Nối câu: Báo cáo sự cố kỹ thuật rõ ràng', en: 'Connected Speech: Reporting a Tech Issue' },
      subtitle: { vi: 'Lỗi gì → Đã thử gì → Cần hỗ trợ gì', en: '3-step tech issue report' },
      goal: {
        vi: 'Trình bày rõ ràng lỗi công nghệ mình đang gặp và những bước đã thử.',
        en: 'Explain a tech issue clearly along with what you already tried.',
      },
      intro: {
        vi: 'Khi báo lỗi cho IT, nói đủ 3 ý: bị gì + đã thử làm gì + đã chụp màn hình gửi kèm là chuẩn chỉnh nhất!',
        en: 'Report tech issues in 3 clear steps: the problem, what you tried, and your screenshot.',
      },
      vocab: [
        { en: 'rejoin', ipa: '/ˌriːˈdʒɔɪn/', vi: 'tham gia lại', example: 'I will leave and rejoin the call.' },
      ],
      patterns: [
        {
          en: 'My [laptop] is [not connecting to Wi-Fi]. I already tried [restarting], and I can send a screenshot.',
          vi: '[Laptop] của tôi [không vào được Wi-Fi]. Tôi đã thử [khởi động lại] rồi, và tôi có thể gửi ảnh chụp màn hình.',
        },
      ],
      pronunciation: [
        {
          sound: 'rejoin /ˌriːˈdʒɔɪn/',
          tip: {
            vi: 'Rejoin nhấn âm 2 JOIN: ri-JÓIN.',
            en: 'Stress JOIN in re-JOIN.',
          },
          example: 'rejoin · restart · screenshot · frozen',
        },
      ],
      audioLines: [
        'Hi IT team, my laptop keeps disconnecting from the office Wi-Fi.',
        'I already tried restarting my computer and refreshing the browser.',
        'I still get an error message, so I took a screenshot for you.',
        'Could someone take a look when you have a minute?',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm đoạn báo lỗi kỹ thuật 4 câu.', en: 'Listen and record your 4-sentence tech report.' },
      ],
      voicePromptEn: 'My app keeps crashing. I already tried restarting, and I sent you a screenshot.',
      voicePromptVi: 'Ứng dụng của tôi cứ bị sập. Tôi đã thử khởi động lại và gửi bạn ảnh chụp màn hình rồi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý sự cố công nghệ!', en: 'Day 6: Tech Troubleshooting Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week61-drill',
      title: { vi: 'Phản xạ nhanh Lỗi công nghệ & Họp online', en: 'Speed Drill: Tech Issues' },
      subtitle: { vi: 'Bật câu muted, frozen, cutting out, screenshot trong 4–5 giây', en: '4-second tech troubleshooting reflexes' },
      goal: {
        vi: 'Phản xạ tức thì khi gặp sự cố mic, màn hình hoặc mạng lúc họp.',
        en: 'Respond immediately to common online meeting and tech glitches.',
      },
      intro: {
        vi: '4 tình huống lỗi công nghệ hay gặp nhất — bật câu xử lý ngay!',
        en: '4 common tech glitch prompts—respond right away!',
      },
      vocab: [
        { en: 'low battery', ipa: '/loʊ ˈbæt̬.ɚ.i/', vi: 'pin yếu', example: 'My laptop is on low battery.' },
      ],
      patterns: [
        {
          en: 'Sorry, you are muted / Your voice is cutting out.',
          vi: 'Xin lỗi, bạn đang tắt mic / Tiếng của bạn bị chập chờn.',
        },
      ],
      pronunciation: [
        {
          sound: 'battery /ˈbæt̬.ɚ.i/',
          tip: {
            vi: 'Battery đọc gọn 3 âm: BÁ-đơ-ri.',
            en: 'Keep battery crisp with 3 syllables: BAT-ter-y.',
          },
          example: 'battery · muted · frozen · screenshot',
        },
      ],
      audioLines: [
        'Can you see my screen? — Yes, loud and clear!',
        'Sorry, my laptop is on low battery. Let me plug in my charger.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Sorry, you are muted! Also, my screen is frozen, so let me restart.',
      voicePromptVi: 'Xin lỗi, bạn đang tắt mic! Với màn hình mình bị đơ rồi, để mình khởi động lại.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi bộ phận IT xử lý lỗi!', en: 'Day 7: IT Helpdesk Role-Play!' },
      speedDrill: [
        { id: 'w61-sd1', promptEn: 'Tell a teammate their microphone is off.', promptVi: 'Nhắc đồng đội là họ đang quên bật mic.', sampleAnswerEn: 'Sorry, you are muted!', sampleAnswerVi: 'Xin lỗi, bạn đang tắt mic kìa!', targetSeconds: 3 },
        { id: 'w61-sd2', promptEn: 'Say your screen is not moving and you will restart.', promptVi: 'Nói màn hình bị đơ và bạn sẽ khởi động lại.', sampleAnswerEn: 'My screen is frozen. Let me restart!', sampleAnswerVi: 'Màn hình mình bị đơ rồi. Để mình khởi động lại!', targetSeconds: 4 },
        { id: 'w61-sd3', promptEn: 'Tell a speaker their audio is breaking up.', promptVi: 'Báo cho người nói biết tiếng của họ đang bị chập chờn.', sampleAnswerEn: 'Sorry, your voice is cutting out a bit.', sampleAnswerVi: 'Xin lỗi, tiếng của bạn hơi bị chập chờn một chút.', targetSeconds: 4 },
        { id: 'w61-sd4', promptEn: 'Ask if everyone can see your shared screen.', promptVi: 'Hỏi xem mọi người thấy màn hình bạn chia sẻ chưa.', sampleAnswerEn: 'Can everyone see my screen?', sampleAnswerVi: 'Mọi người thấy màn hình của mình chưa?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week61-roleplay',
      title: { vi: 'Nhập vai: Gọi nhân viên IT xử lý lỗi máy tính', en: 'Role-Play: Calling IT Support' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng nhân viên IT Sam', en: '4-turn IT support call with Sam' },
      goal: {
        vi: 'Mô tả được lỗi ứng dụng, trả lời bước đã thử và gửi ảnh chụp màn hình.',
        en: 'Explain an app issue, confirm troubleshooting steps, and send a screenshot.',
      },
      intro: {
        vi: 'Máy tính bỗng dưng báo lỗi không mở được tệp báo cáo! Gọi ngay cho Sam ở phòng IT để xử lý nhé.',
        en: 'Your laptop throws an error right before a deadline—call IT support Sam to fix it!',
      },
      vocab: [
        { en: 'back to normal', ipa: '/bæk tə ˈnɔːr.məl/', vi: 'hoạt động bình thường trở lại', example: 'Everything is back to normal now!' },
      ],
      patterns: [
        {
          en: 'It keeps [crashing]. I already tried [restarting], and I can send a screenshot.',
          vi: 'Nó cứ bị [sập]. Tôi đã thử [khởi động lại] rồi, và tôi có thể gửi ảnh chụp màn hình.',
        },
      ],
      pronunciation: [
        {
          sound: 'back to normal',
          tip: {
            vi: 'Normal nhấn âm 1 NOR: NOR-mồ.',
            en: 'Stress NOR in NOR-mal.',
          },
          example: 'back to normal · screenshot · error message',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'IT Support, Sam speaking. How can I help?' },
        { speaker: 'B', text: 'Hi Sam, my report app keeps crashing and showing an error message.' },
        { speaker: 'A', text: 'Have you tried restarting your laptop? Can you send me a screenshot?' },
        { speaker: 'B', text: 'I already tried restarting. I will send you the screenshot on Slack now!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Sam và tự đánh giá.', en: 'Complete the role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'My app keeps crashing. I already tried restarting, and I will send you a screenshot now.',
      voicePromptVi: 'Ứng dụng của mình cứ bị sập. Mình đã thử khởi động lại rồi, giờ mình gửi ảnh chụp màn hình nhé.',
      nextDayTeaser: { vi: 'Tuần 62: Ngân hàng & Tiền bạc!', en: 'Week 62: Banking, Payments & ATMs!' },
      rolePlay: {
        scenario: { vi: 'Gọi nhân viên IT Sam nhờ xử lý lỗi ứng dụng bị sập.', en: 'Calling IT support Sam about a crashing app.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'IT Helpdesk, Sam speaking! What issue are you having?', vi: 'Bộ phận IT, Sam nghe ạ! Bạn đang gặp lỗi gì thế?' },
          { speaker: 'learner', en: 'Hi Sam, the portal keeps crashing and showing an error message.', vi: 'Chào Sam, cổng thông tin cứ bị sập và hiện thông báo lỗi.' },
          { speaker: 'partner', en: 'Got it. Have you tried refreshing or restarting? Also, could you send a screenshot?', vi: 'Mình hiểu rồi. Bạn đã thử tải lại trang hay khởi động lại chưa? Gửi mình ảnh chụp màn hình nhé?' },
          { speaker: 'learner', en: 'I already tried restarting. I will send you the screenshot on Slack right now!', vi: 'Mình đã thử khởi động lại rồi. Mình gửi bạn ảnh chụp màn hình trên Slack ngay đây!' },
        ],
      },
      rubricCriteria: [
        { id: 'w61-c1', label: { vi: 'Mô tả rõ lỗi bằng keeps crashing / error message', en: 'Described the issue clearly using keeps crashing / error message' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi báo lỗi.', en: 'Self-assess clarity when reporting bugs.' }, maxPoints: 5 },
        { id: 'w61-c2', label: { vi: 'Nêu được bước đã thử & gửi ảnh chụp màn hình', en: 'Mentioned troubleshooting steps tried & screenshot' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi báo lỗi.', en: 'Self-assess clarity when reporting bugs.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_57_TO_61: LessonDay[] = [
  ...WEEK_57,
  ...WEEK_58,
  ...WEEK_59,
  ...WEEK_60,
  ...WEEK_61,
];
