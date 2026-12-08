import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_102 = buildWeekLessons({
  weekNumber: 102,
  level: 'Level A2→B1',
  weekTitleVi: 'Câu điều kiện loại 2: If I had…, I would…',
  weekTitleEn: 'Second Conditional: Hypothetical Situations',
  days: [
    {
      dayNumber: 1,
      slug: 'second-conditional-core-form',
      title: { vi: 'Câu điều kiện loại 2: Giả định khác thực tế hiện tại', en: 'Second Conditional Core: If + Past, Would + Verb' },
      subtitle: { vi: 'If I had more time, I would… / If we lived closer…', en: 'Talk about imaginary or unlikely present/future situations' },
      goal: {
        vi: 'Nói trôi chảy tình huống giả định hiện tại bằng cấu trúc "If + quá khứ đơn, would + V".',
        en: 'Express hypothetical present/future situations using "If + past simple, would + base verb".',
      },
      intro: {
        vi: 'Tuần 102 mở ra một công cụ cực kỳ hữu ích ở trình độ B1: Câu điều kiện loại 2! Dù dùng thì quá khứ sau "If", ý nghĩa của nó lại nói về hiện tại hoặc tương lai không có thật ("Nếu bây giờ tôi có…, tôi sẽ…").',
        en: 'Week 102 unlocks a core B1 structure: the Second Conditional! Even though the "If" clause uses a past verb, it describes an imaginary present or unlikely future.',
      },
      vocab: [
        { en: 'hypothetical', ipa: '/ˌhaɪ.pəˈθet̬.ɪ.kəl/', vi: 'mang tính giả định', example: 'Let us look at a hypothetical situation for a moment.', exampleVi: 'Hãy cùng xem xét một tình huống giả định nhé.' },
        { en: 'spare time', ipa: '/sper taɪm/', vi: 'thời gian rảnh', example: 'If I had more spare time, I would learn pottery.', exampleVi: 'Nếu tôi có thêm thời gian rảnh, tôi sẽ học làm gốm.' },
        { en: 'afford', ipa: '/əˈfɔːrd/', vi: 'đủ khả năng chi trả', example: 'If I earned more, I could afford a bigger balcony.', exampleVi: 'Nếu tôi kiếm nhiều hơn, tôi có thể mua căn có ban công rộng hơn.' },
        { en: 'relocate', ipa: '/ˌriːˈloʊ.keɪt/', vi: 'chuyển chỗ ở / chuyển địa điểm', example: 'Would you relocate if your company opened a coastal office?', exampleVi: 'Bạn có chuyển chỗ ở nếu công ty mở văn phòng ven biển không?' },
        { en: 'invest in', ipa: '/ɪnˈvest ɪn/', vi: 'đầu tư vào', example: 'If we had extra budget, we would invest in better audio.', exampleVi: 'Nếu có thêm ngân sách, chúng tôi sẽ đầu tư vào âm thanh tốt hơn.' },
      ],
      patterns: [
        {
          en: 'If I [had / knew / lived]…, I would [base verb]…',
          vi: 'Nếu tôi [có / biết / sống]…, tôi sẽ [làm gì]…',
          note: { vi: 'Không dùng "would" ở mệnh đề có "If"! Trong văn nói, "I would" rút gọn thành "I’d".', en: 'Never put "would" inside the "If" clause! In speech, "I would" contracts to "I’d".' },
        },
        {
          en: 'If we didn’t [have to commute], we’d [save ten hours a week].',
          vi: 'Nếu chúng ta không phải [đi lại], chúng ta sẽ [tiết kiệm 10 tiếng mỗi tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d /aɪd/',
          ipa: '/aɪd/',
          tip: { vi: 'Rút gọn "I would" thành /aɪd/ với âm /d/ nhẹ ở cuối, không nuốt mất.', en: 'Contract "I would" to /aɪd/ and tap the final /d/ lightly.' },
          example: 'I’d learn · we’d save · spare time',
        },
        {
          sound: 'hypothetical /ˌhaɪ.pəˈθet̬.ɪ.kəl/',
          ipa: '/ˌhaɪ.pəˈθet̬.ɪ.kəl/',
          tip: { vi: 'Nhấn chính vào "-THET-", âm /t/ giữa lướt nhẹ /t̬/.', en: 'Stress "-THET-" and flap the /t/ lightly.' },
          example: 'hypothetical · relocate',
        },
      ],
      audioLines: [
        'If I had two extra hours every day, I would cook healthy meals from scratch.',
        'If our office moved closer to the park, I’d walk to work.',
        'If I didn’t have a morning meeting, I would sleep until eight.',
        'We’d invest in a new espresso machine if we had extra budget.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu giả định và chú ý cách rút gọn "I’d / we’d".', en: 'Listen to the 4 hypothetical lines and notice the contractions "I’d / we’d".' },
        { vi: 'Thu âm 2 câu giả định về việc bạn sẽ làm nếu có thêm 1 tháng nghỉ phép.', en: 'Record 2 sentences about what you would do if you had an extra month off.' },
      ],
      voicePromptEn: 'If I had an extra month off, I would travel by train and read five books.',
      voicePromptVi: 'Nếu tôi có thêm một tháng nghỉ, tôi sẽ đi du lịch bằng tàu hỏa và đọc năm cuốn sách.',
      nextDayTeaser: { vi: 'Ngày 2: Khuyên nhủ cực tự nhiên với "If I were you, I’d…"!', en: 'Day 2: Giving natural advice with "If I were you, I’d…"!' },
    },
    {
      dayNumber: 2,
      slug: 'if-i-were-you-advice',
      title: { vi: 'Đưa lời khuyên khéo léo: If I were you…', en: 'Giving Advice: If I Were You…' },
      subtitle: { vi: 'If I were you, I’d…, If I were in your shoes…', en: 'Give friendly advice without sounding bossy' },
      goal: {
        vi: 'Nghe bắt được lời khuyên giả định và dùng "If I were you" để góp ý nhẹ nhàng.',
        en: 'Catch hypothetical advice in speech and use "If I were you" naturally.',
      },
      intro: {
        vi: 'Thay vì ra lệnh "You should…", người bản xứ rất thích nói "If I were you, I’d…" (Nếu tôi là bạn, tôi sẽ…). Chú ý: với "If I", dùng "were" nghe chuẩn và tự nhiên nhất!',
        en: 'Instead of a blunt "You should…", native speakers love "If I were you, I’d…". Notice that "were" is the classic, natural form after "If I".',
      },
      vocab: [
        { en: 'in your shoes', ipa: '/ɪn jʊr ʃuːz/', vi: 'ở vị trí của bạn', example: 'If I were in your shoes, I would ask for written feedback.', exampleVi: 'Nếu ở vị trí của bạn, tôi sẽ xin phản hồi bằng văn bản.' },
        { en: 'negotiate', ipa: '/nɪˈɡoʊ.ʃi.eɪt/', vi: 'thương lượng', example: 'If I were you, I would negotiate a higher starting salary.', exampleVi: 'Nếu là bạn, tôi sẽ thương lượng mức lương khởi điểm cao hơn.' },
        { en: 'back up', ipa: '/bæk ʌp/', vi: 'sao lưu (dữ liệu)', example: 'I would back up those files before updating.', exampleVi: 'Tôi sẽ sao lưu các tệp đó trước khi cập nhật.' },
        { en: 'sleep on it', ipa: '/sliːp ɑːn ɪt/', vi: 'ngủ một giấc rồi quyết định', example: 'If I were you, I’d sleep on it before replying.', exampleVi: 'Nếu là bạn, tôi sẽ suy nghĩ qua đêm trước khi trả lời.' },
        { en: 'reach out', ipa: '/riːtʃ aʊt/', vi: 'chủ động liên hệ', example: 'I’d reach out to the organizer directly.', exampleVi: 'Tôi sẽ chủ động liên hệ trực tiếp với người tổ chức.' },
      ],
      patterns: [
        {
          en: 'If I were you, I’d [action] before [event].',
          vi: 'Nếu tôi là bạn, tôi sẽ [hành động] trước [sự kiện].',
        },
        {
          en: 'If I were in your shoes, I wouldn’t [action] yet.',
          vi: 'Nếu ở vị trí của bạn, tôi sẽ chưa [làm gì] vội.',
        },
      ],
      pronunciation: [
        {
          sound: 'If I were you /ɪf aɪ wɝː juː/',
          ipa: '/ɪf aɪ wɝː juː/',
          tip: { vi: 'Nối "If-I" (/ɪ.faɪ/) và đọc rõ âm /ɝː/ trong "were".', en: 'Link "If-I" smoothly and keep the /ɝː/ vowel clear in "were".' },
          example: 'If I were you · in your shoes',
        },
        {
          sound: 'negotiate /nɪˈɡoʊ.ʃi.eɪt/',
          ipa: '/nɪˈɡoʊ.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm hai "-GO-", âm "ti" đọc thành /ʃi/.', en: 'Stress "-GO-" and pronounce "ti" as /ʃi/.' },
          example: 'negotiate · reach out',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'I got a job offer today, but the start date is only five days away!' },
        { speaker: 'B', speakerLabel: 'Alex', text: 'Congrats! Though five days is really fast. If I were you, I’d ask for one more week to wrap up your current projects.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Will they say no?' },
        { speaker: 'B', speakerLabel: 'Alex', text: 'Probably not! If I were in your shoes, I’d sleep on it tonight and reach out politely tomorrow morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe hai lời khuyên của Alex dành cho Linh.', en: 'Listen to Alex’s two pieces of advice for Linh.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'If I were you, I’d sleep on it tonight and reach out to them tomorrow morning.',
      voicePromptVi: 'Nếu tôi là bạn, tôi sẽ suy nghĩ qua đêm nay rồi liên hệ lại với họ vào sáng mai.',
      nextDayTeaser: { vi: 'Ngày 3: Dùng "could" & "might" để nói về khả năng giả định!', en: 'Day 3: Using "could" and "might" in second conditional results!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w102d2-q1',
            question: { vi: 'Linh vừa nhận được đề nghị công việc với điểm gì hơi gấp?', en: 'What is tight about Linh’s new job offer?' },
            options: ['The salary', 'The start date is five days away', 'The office location'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "the start date is only five days away!"', en: 'The start date is only five days away.' },
          },
          {
            id: 'w102d2-q2',
            question: { vi: 'Alex khuyên Linh xin thêm bao lâu?', en: 'How much extra time does Alex advise asking for?' },
            options: ['Two days', 'One more week', 'One month'],
            correctIndex: 1,
            explanation: { vi: 'Alex nói: "If I were you, I’d ask for one more week".', en: 'One more week.' },
          },
          {
            id: 'w102d2-q3',
            question: { vi: 'Alex khuyên Linh làm gì vào tối nay?', en: 'What does Alex suggest Linh do tonight?' },
            options: ['Sign immediately', 'Sleep on it', 'Call the manager tonight'],
            correctIndex: 1,
            explanation: { vi: 'Alex nói: "I’d sleep on it tonight and reach out politely tomorrow morning."', en: 'Sleep on it tonight.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'could-and-might-in-conditionals',
      title: { vi: 'Khả năng giả định với Could & Might', en: 'Using Could & Might in Result Clauses' },
      subtitle: { vi: 'If we had…, we could… / It might even…', en: 'Express ability or possibility instead of 100% certainty' },
      goal: {
        vi: 'Phân biệt được "would" (sẽ làm), "could" (có thể làm) và "might" (có lẽ sẽ) trong câu điều kiện loại 2.',
        en: 'Distinguish "would" (certain result), "could" (ability), and "might" (possibility) in second conditionals.',
      },
      intro: {
        vi: 'Không phải kết quả giả định nào cũng chắc chắn 100%. Khi muốn nói "có thể làm được" hãy dùng "could", còn khi nói "biết đâu sẽ..." hãy dùng "might".',
        en: 'Not every hypothetical result is guaranteed. Use "could" for ability or opportunity, and "might" when something is simply possible.',
      },
      vocab: [
        { en: 'expand', ipa: '/ɪkˈspænd/', vi: 'mở rộng', example: 'If we hired one more designer, we could expand faster.', exampleVi: 'Nếu tuyển thêm một nhà thiết kế, chúng ta có thể mở rộng nhanh hơn.' },
        { en: 'potential', ipa: '/pəˈten.ʃəl/', vi: 'tiềm năng', example: 'That neighborhood might have huge potential.', exampleVi: 'Khu vực đó có lẽ có tiềm năng lớn.' },
        { en: 'freelance', ipa: '/ˈfriː.læns/', vi: 'làm việc tự do', example: 'If I worked freelance, I could set my own mornings.', exampleVi: 'Nếu làm tự do, tôi có thể tự sắp xếp buổi sáng của mình.' },
        { en: 'experiment', ipa: '/ɪkˈsper.ə.mənt/', vi: 'thử nghiệm', example: 'If we had a test account, we might experiment more freely.', exampleVi: 'Nếu có tài khoản thử nghiệm, chúng ta có lẽ sẽ thử thoải mái hơn.' },
      ],
      patterns: [
        {
          en: 'If we [past simple], we could [verb] and even [verb].',
          vi: 'Nếu chúng ta [làm gì], chúng ta có thể [làm gì] và thậm chí [làm gì].',
        },
        {
          en: 'If [clause], it might [verb / be + adj].',
          vi: 'Nếu [mệnh đề], điều đó có lẽ sẽ [làm gì / như thế nào].',
        },
      ],
      pronunciation: [
        {
          sound: 'could /kʊd/ · might /maɪt/',
          ipa: '/kʊd/ · /maɪt/',
          tip: { vi: 'Chữ "l" trong "could" câm: /kʊd/, không đọc là "cu-đờ".', en: 'The "l" in "could" is silent (/kʊd/).' },
          example: 'we could expand · it might help',
        },
        {
          sound: 'potential /pəˈten.ʃəl/',
          ipa: '/pəˈten.ʃəl/',
          tip: { vi: 'Nhấn âm "-TEN-", âm "ti" đọc thành /ʃ/.', en: 'Stress "-TEN-" and pronounce "ti" as /ʃ/.' },
          example: 'potential · experiment',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'What if our team had a quiet Friday policy with no meetings?' },
        { speaker: 'B', speakerLabel: 'Dan', text: 'If we skipped Friday calls, we could finish all our weekly reports by noon.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'True! And people might feel much less burned out on Mondays.' },
        { speaker: 'B', speakerLabel: 'Dan', text: 'Plus, we could use the afternoon to experiment with new ideas.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Hannah và Dan dùng "could" và "might" để bàn về giả định.', en: 'Listen to Hannah and Dan using "could" and "might" for hypotheticals.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'If we had no meetings on Fridays, we could finish reports early and people might feel more rested.',
      voicePromptVi: 'Nếu không có cuộc họp nào vào thứ Sáu, chúng ta có thể xong báo cáo sớm và mọi người có lẽ sẽ thấy đỡ mệt hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Đặt & trả lời câu hỏi giả định "What would you do if…?"!', en: 'Day 4: Asking & answering "What would you do if…?"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w102d3-q1',
            question: { vi: 'Hannah gợi ý chính sách gì cho ngày thứ Sáu?', en: 'What Friday policy does Hannah ask about?' },
            options: ['Half-day Fridays', 'No meetings on Fridays', 'Working from a café'],
            correctIndex: 1,
            explanation: { vi: 'Hannah hỏi: "What if our team had a quiet Friday policy with no meetings?"', en: 'A quiet Friday policy with no meetings.' },
          },
          {
            id: 'w102d3-q2',
            question: { vi: 'Dan nói nhóm có thể làm xong gì trước trưa nếu bỏ họp thứ Sáu?', en: 'What could the team finish by noon?' },
            options: ['All weekly reports', 'Client billing', 'Next month’s budget'],
            correctIndex: 0,
            explanation: { vi: 'Dan nói: "we could finish all our weekly reports by noon."', en: 'All their weekly reports.' },
          },
          {
            id: 'w102d3-q3',
            question: { vi: 'Dan gợi ý có thể dùng buổi chiều thứ Sáu để làm gì?', en: 'What does Dan say they could do on Friday afternoon?' },
            options: ['Leave early', 'Experiment with new ideas', 'Clean the office'],
            correctIndex: 1,
            explanation: { vi: 'Dan nói: "we could use the afternoon to experiment with new ideas."', en: 'Experiment with new ideas.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'what-would-you-do-scenarios',
      title: { vi: 'Tình huống giả định: What would you do if…?', en: 'Hypothetical Scenarios: What Would You Do If…?' },
      subtitle: { vi: 'Hỏi đáp nhanh về tình huống bất ngờ hoặc lựa chọn sự nghiệp', en: 'Ask and answer "What would you do if…?" smoothly' },
      goal: {
        vi: 'Nghe hiểu và trả lời trọn vẹn câu hỏi giả định trong phỏng vấn hoặc trò chuyện.',
        en: 'Understand and answer hypothetical questions in interviews or casual chats.',
      },
      intro: {
        vi: 'Câu hỏi "What would you do if…?" xuất hiện rất nhiều trong phỏng vấn xin việc và trò chuyện bạn bè. Hãy chú ý đảo "would you" lên trước khi đặt câu hỏi!',
        en: '"What would you do if…?" is a favorite in job interviews and friendly chats. Remember to invert "would you" in the question!',
      },
      vocab: [
        { en: 'handle', ipa: '/ˈhæn.dəl/', vi: 'xử lý, xoay xở', example: 'How would you handle an angry customer?', exampleVi: 'Bạn sẽ xử lý một khách hàng đang giận dữ như thế nào?' },
        { en: 'lottery', ipa: '/ˈlɑː.t̬ɚ.i/', vi: 'xổ số', example: 'If I won the lottery, I would still keep a creative job.', exampleVi: 'Nếu trúng số, tôi vẫn sẽ giữ một công việc sáng tạo.' },
        { en: 'unexpectedly', ipa: '/ˌʌn.ɪkˈspek.tɪd.li/', vi: 'bất ngờ, ngoài dự kiến', example: 'What would you do if a flight got canceled unexpectedly?', exampleVi: 'Bạn sẽ làm gì nếu chuyến bay bị hủy bất ngờ?' },
        { en: 'remain calm', ipa: '/rɪˈmeɪn kɑːm/', vi: 'giữ bình tĩnh', example: 'First, I would remain calm and check the next options.', exampleVi: 'Đầu tiên, tôi sẽ giữ bình tĩnh và kiểm tra các lựa chọn tiếp theo.' },
      ],
      patterns: [
        {
          en: 'What would you do if [past simple situation]?',
          vi: 'Bạn sẽ làm gì nếu [tình huống quá khứ giả định]?',
        },
        {
          en: 'If that happened, I would first [step 1], and then [step 2].',
          vi: 'Nếu chuyện đó xảy ra, trước tiên tôi sẽ [bước 1], rồi sau đó [bước 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'would you /wʊdʒuː/',
          ipa: '/wʊdʒuː/',
          tip: { vi: 'Trong giọng Mỹ tự nhiên, "would you" hay nối thành /wʊdʒə/ hoặc /wʊdʒuː/.', en: 'In natural US speech, "would you" blends smoothly into /wʊdʒə/.' },
          example: 'What would you do · handle',
        },
        {
          sound: 'calm /kɑːm/',
          ipa: '/kɑːm/',
          tip: { vi: 'Chữ "l" trong "calm" câm hoàn toàn: /kɑːm/.', en: 'The "l" in "calm" is silent: /kɑːm/.' },
          example: 'remain calm · unexpectedly',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'What would you do if a teammate missed an important deadline right before a client call?' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'If that happened, I would first remain calm and check what parts were already finished.' },
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'And if a key slide was still missing?' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'I would quickly pull together a clean summary slide and let the client know the full version would follow.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Trang trả lời câu hỏi phỏng vấn giả định.', en: 'Listen to how Trang answers a hypothetical interview question.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'If a teammate missed a deadline, I would first remain calm and see what parts were already ready.',
      voicePromptVi: 'Nếu đồng đội trễ hạn, trước tiên tôi sẽ giữ bình tĩnh và xem những phần nào đã sẵn sàng rồi.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về dự án mơ ước hoặc thay đổi sự nghiệp giả định!', en: 'Day 5: Talking about dream projects and career hypotheticals!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn phỏng vấn và chọn đáp án đúng.', en: 'Listen to the interview clip and choose the correct answers.' },
        items: [
          {
            id: 'w102d4-q1',
            question: { vi: 'Tình huống giả định người phỏng vấn đặt ra là gì?', en: 'What hypothetical situation does the interviewer ask about?' },
            options: ['A teammate missed a deadline before a client call', 'A client canceled a contract', 'The internet went down'],
            correctIndex: 0,
            explanation: { vi: 'Người phỏng vấn hỏi nếu một đồng đội trễ hạn ngay trước cuộc gọi với khách hàng.', en: 'A teammate missing a deadline right before a client call.' },
          },
          {
            id: 'w102d4-q2',
            question: { vi: 'Bước đầu tiên Trang sẽ làm là gì?', en: 'What is Trang’s first step?' },
            options: ['Reschedule the call', 'Remain calm and check finished parts', 'Report the teammate'],
            correctIndex: 1,
            explanation: { vi: 'Trang nói: "I would first remain calm and check what parts were already finished."', en: 'Remain calm and check what parts were already finished.' },
          },
          {
            id: 'w102d4-q3',
            question: { vi: 'Nếu thiếu một slide quan trọng, Trang sẽ xử lý thế nào?', en: 'What would she do if a key slide were missing?' },
            options: ['Cancel the meeting', 'Make a clean summary slide and send the full version later', 'Skip that topic'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy sẽ làm nhanh một slide tóm tắt gọn gàng và báo sẽ gửi bản đầy đủ sau.', en: 'Make a clean summary slide and follow up with the full version.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'dream-project-hypotheticals',
      title: { vi: 'Dự án mơ ước & Kịch bản giả định', en: 'Dream Projects & Career Hypotheticals' },
      subtitle: { vi: 'Kết hợp If I had…, I would…, I could…, If I were you…', en: 'Tell a cohesive hypothetical story' },
      goal: {
        vi: 'Kể một kịch bản giả định dài 3–4 câu liền mạch về dự án hoặc lối sống mơ ước.',
        en: 'Tell a cohesive 3–4 sentence hypothetical story about a dream project or lifestyle.',
      },
      intro: {
        vi: 'Hôm nay hãy thử tưởng tượng một chút: nếu bạn có một năm tự do tài chính hoặc một khoản quỹ nhỏ để mở dự án riêng, bạn sẽ làm gì?',
        en: 'Today, let your imagination run: if you had a free year or a small grant to launch a personal project, what would you build?',
      },
      vocab: [
        { en: 'sabbatical', ipa: '/səˈbæt̬.ɪ.kəl/', vi: 'kỳ nghỉ phép dài hạn để học/nghỉ ngơi', example: 'If I took a sabbatical, I would spend three months in Japan.', exampleVi: 'Nếu có kỳ nghỉ phép dài, tôi sẽ ở Nhật ba tháng.' },
        { en: 'mentor', ipa: '/ˈmen.tɔːr/', vi: 'người cố vấn', example: 'I would invite experienced designers to mentor students.', exampleVi: 'Tôi sẽ mời các nhà thiết kế giàu kinh nghiệm hướng dẫn sinh viên.' },
        { en: 'community', ipa: '/kəˈmjuː.nə.t̬i/', vi: 'cộng đồng', example: 'It would create a supportive community for learners.', exampleVi: 'Nó sẽ tạo ra một cộng đồng hỗ trợ người học.' },
      ],
      patterns: [
        {
          en: 'If I had [resource], I would [main goal]. I could also [extra idea], which might [benefit].',
          vi: 'Nếu tôi có [nguồn lực], tôi sẽ [mục tiêu chính]. Tôi cũng có thể [ý tưởng thêm], điều này có lẽ sẽ [lợi ích].',
        },
      ],
      pronunciation: [
        {
          sound: 'community /kəˈmjuː.nə.t̬i/',
          ipa: '/kəˈmjuː.nə.t̬i/',
          tip: { vi: 'Nhấn âm "-MYOO-", âm /t/ cuối thành flap /t̬/.', en: 'Stress "-MYOO-" and flap the final /t/.' },
          example: 'community · mentor · sabbatical',
        },
      ],
      audioLines: [
        'If I had a small grant to start a community project, I would open a weekend reading café.',
        'People could borrow books for free and join English conversation tables.',
        'If it grew popular, I might invite local mentors to host career talks.',
        'I’d keep the space cozy so everyone felt welcome.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chia sẻ 4 câu và chú ý sự phối hợp giữa would, could, might.', en: 'Listen to the 4-line story blending would, could, and might.' },
        { vi: 'Thu âm 3 câu về dự án mơ ước của chính bạn.', en: 'Record 3 sentences about your own dream project.' },
      ],
      voicePromptEn: 'If I had a free year, I would build a small language club where learners could practice speaking every evening.',
      voicePromptVi: 'Nếu có một năm rảnh, tôi sẽ xây dựng một câu lạc bộ ngôn ngữ nhỏ nơi người học có thể luyện nói mỗi tối.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao với câu điều kiện loại 2!', en: 'Day 6: Speed Drill on Second Conditionals!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-second-conditional',
      title: { vi: 'Phản xạ nhanh: Câu điều kiện loại 2', en: 'Speed Drill: Second Conditional' },
      subtitle: { vi: 'If I had…, If I were you…, What would you do if…', en: 'Form hypotheticals in 5–6 seconds without slipping to "will"' },
      goal: {
        vi: 'Phản xạ đúng cặp thì "If + quá khứ, would/could + V" ngay lập tức.',
        en: 'Trigger accurate "If + past, would/could + verb" under time pressure.',
      },
      intro: {
        vi: 'Lỗi hay gặp nhất khi nói nhanh là quên chia quá khứ sau "If" hoặc dùng nhầm "will". Hãy luyện 5 câu phản xạ hôm nay để khóa chặt phản xạ chuẩn nhé!',
        en: 'The most common slip under pressure is using present tense or "will" in the wrong spot. Drill 5 quick prompts today to lock in the pattern!',
      },
      vocab: [
        { en: 'skip', ipa: '/skɪp/', vi: 'bỏ qua', example: 'If I skipped breakfast, I would be starving by ten.', exampleVi: 'Nếu bỏ bữa sáng, tôi sẽ đói cồn cào lúc 10 giờ.' },
        { en: 'switch', ipa: '/swɪtʃ/', vi: 'chuyển đổi', example: 'Would you switch careers if you had the chance?', exampleVi: 'Bạn có chuyển ngành nếu có cơ hội không?' },
      ],
      patterns: [
        {
          en: 'If I [past verb], I’d [base verb].',
          vi: 'Nếu tôi [động từ quá khứ], tôi sẽ [động từ nguyên mẫu].',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d switch /aɪd swɪtʃ/',
          ipa: '/aɪd swɪtʃ/',
          tip: { vi: 'Giữ rõ âm /d/ ở "I’d" trước khi bật sang "switch".', en: 'Keep the /d/ in "I’d" clear before "switch".' },
          example: 'I’d switch · I’d skip',
        },
      ],
      audioLines: [
        'If I lived by the beach, I would go swimming before work.',
        'If I were you, I would ask for a trial week first.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu hỏi phản xạ câu điều kiện loại 2.', en: 'Complete all 5 second-conditional speed drills.' },
        { vi: 'Kiểm tra mình có dùng đúng thì quá khứ sau "If" không.', en: 'Check that you used past simple after "If".' },
      ],
      voicePromptEn: 'If I lived closer to work, I’d ride my bike every morning.',
      voicePromptVi: 'Nếu sống gần chỗ làm hơn, tôi sẽ đạp xe mỗi sáng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tư vấn ngã rẽ sự nghiệp cho bạn thân Leo!', en: 'Day 7: Role-play career advice with Leo!' },
      speedDrill: [
        {
          id: 'w102-sd1',
          questionEn: 'What would you do if you had an extra day off every week?',
          questionVi: 'Bạn sẽ làm gì nếu có thêm một ngày nghỉ mỗi tuần?',
          responseSeconds: 5,
          modelAnswerEn: 'If I had an extra day off, I would take a cooking class and rest more.',
          hintVi: 'Dùng "If I had…, I would…".',
        },
        {
          id: 'w102-sd2',
          questionEn: 'Give advice to a friend who is afraid to speak English at work.',
          questionVi: 'Khuyên một người bạn đang ngại nói tiếng Anh ở chỗ làm.',
          responseSeconds: 5,
          modelAnswerEn: 'If I were you, I’d start by speaking in small one-on-one chats.',
          hintVi: 'Dùng "If I were you, I’d…".',
        },
        {
          id: 'w102-sd3',
          questionEn: 'What could you do if you lived within walking distance of your office?',
          questionVi: 'Bạn có thể làm gì nếu sống cách văn phòng trong tầm đi bộ?',
          responseSeconds: 5,
          modelAnswerEn: 'If I lived within walking distance, I could save an hour of commuting daily.',
          hintVi: 'Dùng "If I lived…, I could…".',
        },
        {
          id: 'w102-sd4',
          questionEn: 'What would you do if your laptop crashed right before a presentation?',
          questionVi: 'Bạn sẽ làm gì nếu laptop hỏng ngay trước buổi thuyết trình?',
          responseSeconds: 6,
          modelAnswerEn: 'If that happened, I would remain calm and use my phone or a coworker’s laptop.',
          hintVi: 'Dùng "If that happened, I would…".',
        },
        {
          id: 'w102-sd5',
          questionEn: 'Would you move to another city if you got your dream job there?',
          questionVi: 'Bạn có chuyển sang thành phố khác nếu nhận được công việc mơ ước ở đó không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, if I got my dream job there, I would definitely relocate for a few years.',
          hintVi: 'Dùng "If I got…, I would…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-career-advice-with-leo',
      title: { vi: 'Nhập vai: Tư vấn lựa chọn sự nghiệp cùng Leo', en: 'Role-Play: Hypothetical Career Advice with Leo' },
      subtitle: { vi: 'Leo đang cân nhắc chuyển việc hoặc học thêm kỹ năng mới', en: 'Use second conditionals to advise Leo on a career crossroads' },
      goal: {
        vi: 'Sử dụng linh hoạt "If I were you", "If you took…", "would / could / might" trong hội thoại.',
        en: 'Use "If I were you", "If you took…", and "would / could / might" smoothly in conversation.',
      },
      intro: {
        vi: 'Bạn thân Leo đang phân vân giữa việc nhận một công việc lương cao hơn nhưng phải đi công tác nhiều, hay ở lại công ty cũ để học thêm kỹ năng. Hãy tư vấn cho Leo nhé!',
        en: 'Your friend Leo is torn between a higher-paying job with heavy travel and staying at his current company to learn new skills. Help him think through the possibilities!',
      },
      vocab: [
        { en: 'crossroads', ipa: '/ˈkrɔːs.roʊdz/', vi: 'ngã rẽ, bước ngoặt', example: 'He is at a career crossroads right now.', exampleVi: 'Anh ấy đang đứng trước ngã rẽ sự nghiệp.' },
        { en: 'burnout', ipa: '/ˈbɝːn.aʊt/', vi: 'sự kiệt sức', example: 'Constant travel might lead to burnout.', exampleVi: 'Đi công tác liên tục có thể dẫn đến kiệt sức.' },
      ],
      patterns: [
        {
          en: 'If I were in your shoes, I’d [advice]. If you [past simple], you could [result].',
          vi: 'Nếu ở vị trí của bạn, tôi sẽ [lời khuyên]. Nếu bạn [làm gì], bạn có thể [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'crossroads /ˈkrɔːs.roʊdz/',
          ipa: '/ˈkrɔːs.roʊdz/',
          tip: { vi: 'Nhấn âm đầu "KROSS-", đọc rõ âm /dz/ ở cuối.', en: 'Stress "KROSS-" and finish with /dz/.' },
          example: 'crossroads · burnout',
        },
      ],
      audioLines: [
        'If I were you, I would compare the daily routine, not just the salary.',
        'If you took the travel job, you might feel burnout after six months.',
        'If you stayed, you could build new skills without losing your evenings.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt tư vấn cùng Leo.', en: 'Complete all 4 advising turns with Leo.' },
        { vi: 'Kiểm tra lại tiêu chí đánh giá B1.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'If I were in your shoes, I would ask about remote days before deciding.',
      voicePromptVi: 'Nếu ở vị trí của bạn, tôi sẽ hỏi về số ngày làm việc từ xa trước khi quyết định.',
      nextDayTeaser: { vi: 'Tuần 103: Bày tỏ ước muốn & tiếc nuối nhẹ với "I wish I had / could…"!', en: 'Week 103: Expressing wishes with "I wish I had / could…"!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện cùng bạn thân Leo về hai lựa chọn công việc: lương cao đi nhiều hay ổn định để học thêm.', en: 'Chatting with friend Leo about two job paths: higher pay with travel vs. staying to grow skills.' },
        partnerName: 'Leo',
        learnerRole: 'Bạn thân cố vấn (Supportive Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey, I am at a career crossroads. I got an offer that pays 20% more, but it requires traveling three weeks a month. What would you do if you were me?', vi: 'Này, mình đang đứng trước ngã rẽ sự nghiệp. Mình nhận được lời mời lương cao hơn 20%, nhưng phải đi công tác 3 tuần mỗi tháng. Nếu là mình, bạn sẽ làm gì?' },
          { speaker: 'learner', en: 'If I were you, I’d think carefully about your energy. If you traveled three weeks a month, you might feel burnout pretty fast.', vi: 'Nếu là bạn, mình sẽ nghĩ kỹ về năng lượng của bạn. Nếu đi công tác 3 tuần mỗi tháng, bạn có lẽ sẽ thấy kiệt sức khá nhanh đấy.', hint: { vi: 'Dùng "If I were you, I’d…" và "If you…, you might…".', en: 'Use "If I were you, I’d…" and "If you…, you might…".' } },
          { speaker: 'partner', en: 'That is my worry too. On the other hand, if I stayed at my current job, I wouldn’t get that big raise.', vi: 'Mình cũng lo thế. Mặt khác, nếu ở lại chỗ cũ, mình sẽ không có mức tăng lương lớn đó.' },
          { speaker: 'learner', en: 'True, though if you stayed for one more year, you could finish your certification and negotiate a raise right where you are.', vi: 'Đúng vậy, nhưng nếu ở lại thêm một năm, bạn có thể học xong chứng chỉ và thương lượng tăng lương ngay tại chỗ hiện tại.', hint: { vi: 'Dùng "if you stayed…, you could…".', en: 'Use "if you stayed…, you could…".' } },
          { speaker: 'partner', en: 'Interesting! What if the new company let me travel only one week a month instead?', vi: 'Thú vị đấy! Thế nhỡ công ty mới cho mình đi công tác 1 tuần mỗi tháng thôi thì sao?' },
          { speaker: 'learner', en: 'If they agreed to one week a month, I would definitely take the offer! You’d get both higher pay and a balanced schedule.', vi: 'Nếu họ đồng ý một tuần mỗi tháng, mình chắc chắn sẽ nhận lời! Bạn vừa có lương cao hơn vừa giữ được lịch cân bằng.', hint: { vi: 'Dùng "If they agreed…, I would…".', en: 'Use "If they agreed…, I would…".' } },
          { speaker: 'partner', en: 'Good point! So I should ask them before saying no.', vi: 'Ý hay đấy! Vậy mình nên hỏi họ trước khi từ chối.' },
          { speaker: 'learner', en: 'Yes! If I were in your shoes, I’d sleep on it tonight and email the recruiter tomorrow morning.', vi: 'Đúng rồi! Nếu ở vị trí của bạn, mình sẽ suy nghĩ qua đêm nay rồi gửi email cho nhà tuyển dụng sáng mai.', hint: { vi: 'Dùng "If I were in your shoes, I’d…".', en: 'Use "If I were in your shoes, I’d…".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w102-c1', label: { vi: 'Chia đúng cấu trúc Điều kiện loại 2', en: 'Accurate Second Conditional form' }, description: { vi: 'Dùng đúng thì quá khứ sau "If" và would/could/might ở vế kết quả.', en: 'Used past simple after "If" and would/could/might in the result clause.' }, maxPoints: 5 },
        { id: 'w102-c2', label: { vi: 'Dùng tự nhiên "If I were you / in your shoes"', en: 'Natural advice framing' }, description: { vi: 'Đưa lời khuyên nhẹ nhàng qua "If I were you…".', en: 'Gave tactful advice with "If I were you / in your shoes".' }, maxPoints: 5 },
        { id: 'w102-c3', label: { vi: 'Rút gọn I’d / you’d mượt mà', en: 'Natural contractions' }, description: { vi: 'Nói trôi chảy "I’d", "you’d" với âm /d/ cuối rõ.', en: 'Used smooth "I’d" and "you’d" contractions.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_103 = buildWeekLessons({
  weekNumber: 103,
  level: 'Level A2→B1',
  weekTitleVi: 'Ước muốn & Tiếc nuối nhẹ: I wish I had / could…',
  weekTitleEn: 'Expressing Wishes: I Wish I Had / Could…',
  days: [
    {
      dayNumber: 1,
      slug: 'present-wishes-wish-past',
      title: { vi: 'Ước muốn ở hiện tại: I wish I had / knew / lived…', en: 'Present Wishes: I Wish + Past Simple' },
      subtitle: { vi: 'I wish I had more time, I wish I lived closer', en: 'Talk about things you want to be different right now' },
      goal: {
        vi: 'Diễn đạt mong muốn hiện tại khác với thực tế bằng "I wish + quá khứ đơn".',
        en: 'Express wishes about the present using "I wish + past simple".',
      },
      intro: {
        vi: 'Giống như câu điều kiện loại 2, khi nói "I wish…" về điều bạn ước ở hiện tại, động từ phía sau phải lùi về thì quá khứ đơn: "I wish I had…" (Ước gì giờ mình có…).',
        en: 'Just like the Second Conditional, wishes about the present shift the verb to past simple: "I wish I had…" or "I wish I knew…".',
      },
      vocab: [
        { en: 'wish', ipa: '/wɪʃ/', vi: 'ước gì', example: 'I wish I had a quieter desk at home.', exampleVi: 'Ước gì ở nhà tôi có một bàn làm việc yên tĩnh hơn.' },
        { en: 'fluent', ipa: '/ˈfluː.ənt/', vi: 'lưu loát, trôi chảy', example: 'I wish I were more fluent in Spanish.', exampleVi: 'Ước gì tôi nói tiếng Tây Ban Nha trôi chảy hơn.' },
        { en: 'closer', ipa: '/ˈkloʊ.sɚ/', vi: 'gần hơn', example: 'She wishes she lived closer to her parents.', exampleVi: 'Cô ấy ước mình sống gần bố mẹ hơn.' },
        { en: 'patience', ipa: '/ˈpeɪ.ʃəns/', vi: 'sự kiên nhẫn', example: 'I wish I had more patience in heavy traffic.', exampleVi: 'Ước gì tôi kiên nhẫn hơn khi kẹt xe.' },
        { en: 'more hours', ipa: '/mɔːr ˈaʊ.ɚz/', vi: 'nhiều giờ hơn', example: 'Sometimes I wish a day had twenty-six hours.', exampleVi: 'Đôi khi tôi ước một ngày có 26 tiếng.' },
      ],
      patterns: [
        {
          en: 'I wish I [had / knew / lived / were]…',
          vi: 'Ước gì tôi [có / biết / sống / là]…',
          note: { vi: 'Không nói "I wish I have"! Hãy dùng "had / knew / lived / were".', en: 'Do not say "I wish I have"! Always shift to "had / knew / lived / were".' },
        },
      ],
      pronunciation: [
        {
          sound: 'wish /wɪʃ/',
          ipa: '/wɪʃ/',
          tip: { vi: 'Tròn môi nhẹ cho /w/ và kết thúc bằng âm /ʃ/ rõ.', en: 'Round your lips lightly for /w/ and end cleanly with /ʃ/.' },
          example: 'I wish I had · patience',
        },
        {
          sound: 'fluent /ˈfluː.ənt/',
          ipa: '/ˈfluː.ənt/',
          tip: { vi: 'Nhấn âm đầu "FLOO-", không nuốt âm cuối /t/.', en: 'Stress "FLOO-" and keep the final /t/.' },
          example: 'fluent · closer',
        },
      ],
      audioLines: [
        'I wish I lived closer to the train station.',
        'I wish I had a balcony with room for herbs and tomatoes.',
        'Honestly, I wish I knew how to cook Thai food well.',
        'I wish Mondays weren’t always so busy.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu ước muốn và chú ý động từ quá khứ sau "I wish".', en: 'Listen to the 4 wish sentences and note the past simple verbs.' },
        { vi: 'Thu âm 2 điều bạn ước khác đi trong cuộc sống hiện tại.', en: 'Record 2 things you wish were different in your current routine.' },
      ],
      voicePromptEn: 'I wish I had a bigger kitchen, and I wish I lived closer to a park.',
      voicePromptVi: 'Ước gì tôi có căn bếp rộng hơn, và ước gì tôi sống gần công viên hơn.',
      nextDayTeaser: { vi: 'Ngày 2: Ước có khả năng làm gì với "I wish I could…"!', en: 'Day 2: Wishing for abilities with "I wish I could…"!' },
    },
    {
      dayNumber: 2,
      slug: 'ability-wishes-wish-could',
      title: { vi: 'Ước về khả năng: I wish I could…', en: 'Ability Wishes: I Wish I Could…' },
      subtitle: { vi: 'I wish I could speak / swim / play / join…', en: 'Talk about abilities or opportunities you currently lack' },
      goal: {
        vi: 'Nghe hiểu và tự nói điều mình ước có thể làm được bằng "I wish I could + V".',
        en: 'Understand and express wishes about abilities or opportunities with "I wish I could + verb".',
      },
      intro: {
        vi: 'Khi muốn nói "Ước gì mình có thể…" (về một kỹ năng bạn chưa có hoặc một việc bạn không thể tham gia lúc này), hãy dùng "I wish I could + động từ nguyên mẫu".',
        en: 'When you want a skill you do not have yet or want to join something you cannot attend, use "I wish I could + base verb".',
      },
      vocab: [
        { en: 'play an instrument', ipa: '/pleɪ ən ˈɪn.strə.mənt/', vi: 'chơi một nhạc cụ', example: 'I wish I could play the piano.', exampleVi: 'Ước gì tôi biết chơi đàn piano.' },
        { en: 'make it', ipa: '/meɪk ɪt/', vi: 'tham dự được, đến kịp được', example: 'I wish I could make it to your dinner party.', exampleVi: 'Ước gì tôi có thể đến dự bữa tối của bạn.' },
        { en: 'focus', ipa: '/ˈfoʊ.kəs/', vi: 'tập trung', example: 'I wish I could focus without checking my phone.', exampleVi: 'Ước gì tôi có thể tập trung mà không kiểm tra điện thoại.' },
        { en: 'remember names', ipa: '/rɪˈmem.bɚ neɪmz/', vi: 'nhớ tên người khác', example: 'I wish I could remember names after meeting once.', exampleVi: 'Ước gì tôi nhớ được tên người khác chỉ sau một lần gặp.' },
      ],
      patterns: [
        {
          en: 'I wish I could [base verb], but [current reality].',
          vi: 'Ước gì tôi có thể [làm gì], nhưng [thực tế hiện tại].',
        },
      ],
      pronunciation: [
        {
          sound: 'I wish I could /aɪ wɪʃ aɪ kʊd/',
          ipa: '/aɪ wɪʃ aɪ kʊd/',
          tip: { vi: 'Nối "wish-I" (/wɪ.ʃaɪ/) và đọc "could" là /kʊd/.', en: 'Link "wish-I" smoothly and pronounce "could" as /kʊd/.' },
          example: 'I wish I could make it · focus',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Maya', text: 'Are you coming to Sam’s farewell picnic on Saturday?' },
        { speaker: 'B', speakerLabel: 'Huy', text: 'I wish I could make it, but I have to fly out for a family wedding.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'Oh, too bad! We will miss you.' },
        { speaker: 'B', speakerLabel: 'Huy', text: 'I know! I wish I could be in two places at once. Please take lots of photos for me.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Huy từ chối khéo bằng "I wish I could make it, but…".', en: 'Listen to how Huy declines politely using "I wish I could make it, but…".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'I wish I could make it to the workshop, but I have a client call at the same time.',
      voicePromptVi: 'Ước gì tôi có thể tham dự buổi hội thảo, nhưng tôi lại có cuộc gọi với khách hàng đúng giờ đó.',
      nextDayTeaser: { vi: 'Ngày 3: Bày tỏ sự khó chịu nhẹ nhàng với "I wish people wouldn’t…"!', en: 'Day 3: Polite annoyances with "I wish people wouldn’t…"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w103d2-q1',
            question: { vi: 'Sự kiện nào diễn ra vào thứ Bảy?', en: 'What event is happening on Saturday?' },
            options: ['A team meeting', 'Sam’s farewell picnic', 'A music concert'],
            correctIndex: 1,
            explanation: { vi: 'Maya hỏi về "Sam’s farewell picnic on Saturday".', en: 'Sam’s farewell picnic.' },
          },
          {
            id: 'w103d2-q2',
            question: { vi: 'Vì sao Huy không thể tham dự?', en: 'Why can’t Huy make it?' },
            options: ['He is sick', 'He has to fly out for a family wedding', 'He has to work'],
            correctIndex: 1,
            explanation: { vi: 'Huy nói: "I have to fly out for a family wedding."', en: 'He has to fly out for a family wedding.' },
          },
          {
            id: 'w103d2-q3',
            question: { vi: 'Huy nhờ Maya làm gì giúp mình?', en: 'What does Huy ask Maya to do?' },
            options: ['Bring a gift', 'Take lots of photos', 'Call him later'],
            correctIndex: 1,
            explanation: { vi: 'Huy nhờ: "Please take lots of photos for me."', en: 'Take lots of photos.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'polite-annoyances-wish-wouldnt',
      title: { vi: 'Phàn nàn nhẹ nhàng: I wish people wouldn’t…', en: 'Polite Annoyances: I Wish People Wouldn’t…' },
      subtitle: { vi: 'I wish he would…, I wish people wouldn’t…', en: 'Express mild frustration about habits or situations' },
      goal: {
        vi: 'Dùng "I wish + someone + would/wouldn’t" để bày tỏ mong muốn ai đó thay đổi thói quen gây phiền.',
        en: 'Use "I wish + someone + would/wouldn’t" to express mild annoyance politely.',
      },
      intro: {
        vi: 'Khi bạn mong một người khác (hoặc thời tiết, hệ thống) thay đổi hành vi gây khó chịu, ta dùng "I wish + S + would/wouldn’t + V" (Lưu ý: không dùng với chính mình "I wish I would").',
        en: 'When you want someone else (or the weather) to change an annoying habit, use "I wish + subject + would/wouldn’t + verb" (never with "I" as the subject).',
      },
      vocab: [
        { en: 'interrupt', ipa: '/ˌɪn.t̬əˈrʌpt/', vi: 'ngắt lời', example: 'I wish people wouldn’t interrupt during meetings.', exampleVi: 'Ước gì mọi người đừng ngắt lời trong cuộc họp.' },
        { en: 'reply', ipa: '/rɪˈplaɪ/', vi: 'trả lời, phản hồi', example: 'I wish he would reply to messages faster.', exampleVi: 'Ước gì anh ấy trả lời tin nhắn nhanh hơn.' },
        { en: 'stop raining', ipa: '/stɑːp ˈreɪ.nɪŋ/', vi: 'tạnh mưa', example: 'I wish it would stop raining before five.', exampleVi: 'Ước gì trời tạnh mưa trước năm giờ.' },
        { en: 'loudly', ipa: '/ˈlaʊd.li/', vi: 'ầm ĩ, to tiếng', example: 'I wish commuters wouldn’t play videos loudly on the train.', exampleVi: 'Ước gì người đi tàu đừng mở video to tiếng.' },
      ],
      patterns: [
        {
          en: 'I wish [people / my neighbor] wouldn’t [annoying action].',
          vi: 'Ước gì [mọi người / hàng xóm] đừng [làm hành động gây phiền].',
        },
        {
          en: 'I wish [it / they] would [desired change].',
          vi: 'Ước gì [trời / họ] sẽ [thay đổi mong muốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'wouldn’t /ˈwʊd.ənt/',
          ipa: '/ˈwʊd.ənt/',
          tip: { vi: 'Đọc 2 âm tiết nhẹ: WOO-dnt, âm /t/ cuối chặn nhẹ.', en: 'Two light syllables: WOO-dnt, with a soft final /t/.' },
          example: 'wouldn’t interrupt · wouldn’t play',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nina', text: 'Working in the shared lounge is great, except for one thing.' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Let me guess—people taking loud phone calls without headphones?' },
        { speaker: 'A', speakerLabel: 'Nina', text: 'Yes! I wish people wouldn’t use speakerphone in quiet areas.' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Same here. I also wish the café would turn the air conditioning up a little.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Nina và Ben phàn nàn rất nhẹ nhàng bằng "I wish… would/wouldn’t".', en: 'Listen to Nina and Ben’s polite complaints using "I wish… would/wouldn’t".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'I wish people wouldn’t use speakerphone on the train, and I wish it would stop raining.',
      voicePromptVi: 'Ước gì mọi người đừng bật loa ngoài trên tàu, và ước gì trời tạnh mưa đi.',
      nextDayTeaser: { vi: 'Ngày 4: Nhấn mạnh cảm xúc với "If only…"!', en: 'Day 4: Stronger wishes with "If only…"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w103d3-q1',
            question: { vi: 'Điều gì làm Nina khó chịu ở phòng sinh hoạt chung?', en: 'What annoys Nina in the shared lounge?' },
            options: ['Slow Wi-Fi', 'People using speakerphone in quiet areas', 'Hard chairs'],
            correctIndex: 1,
            explanation: { vi: 'Nina nói: "I wish people wouldn’t use speakerphone in quiet areas."', en: 'People using speakerphone in quiet areas.' },
          },
          {
            id: 'w103d3-q2',
            question: { vi: 'Ben ước quán cà phê thay đổi điều gì?', en: 'What does Ben wish the café would do?' },
            options: ['Serve hotter coffee', 'Turn the air conditioning up a little', 'Open earlier'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "I also wish the café would turn the air conditioning up a little."', en: 'Turn the air conditioning up a little.' },
          },
          {
            id: 'w103d3-q3',
            question: { vi: 'Câu nào sau đây dùng đúng ngữ pháp?', en: 'Which sentence is grammatically natural?' },
            options: ['I wish I would be taller', 'I wish he would reply faster', 'I wish I have a car'],
            correctIndex: 1,
            explanation: { vi: 'Dùng "would" cho người khác ("he would reply"), không dùng với "I".', en: 'Use "would" for other people/things, not with "I".' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'if-only-stronger-wishes',
      title: { vi: 'Nhấn mạnh mong ước với "If only…"', en: 'Stronger Wishes: If Only…' },
      subtitle: { vi: 'If only I had…, If only we could…', en: 'Add emotional emphasis to your wishes' },
      goal: {
        vi: 'Dùng "If only…" để diễn đạt mong ước hoặc tiếc nuối nhẹ giàu cảm xúc hơn "I wish".',
        en: 'Use "If only…" to express stronger emotion or mild regret than "I wish".',
      },
      intro: {
        vi: '"If only…" (Giá mà…) có cấu trúc y hệt "I wish…", nhưng sắc thái cảm xúc mạnh hơn và rất hay dùng khi trò chuyện thân mật.',
        en: '"If only…" follows the exact same grammar as "I wish…", but carries stronger feeling and warmth in conversation.',
      },
      vocab: [
        { en: 'if only', ipa: '/ɪf ˈoʊn.li/', vi: 'giá mà', example: 'If only I had a few more days to prepare.', exampleVi: 'Giá mà tôi có thêm vài ngày để chuẩn bị.' },
        { en: 'regret', ipa: '/rɪˈɡret/', vi: 'tiếc nuối', example: 'I have no regrets, though I wish I had started earlier.', exampleVi: 'Tôi không hối tiếc, dù ước gì mình đã bắt đầu sớm hơn.' },
        { en: 'miss out on', ipa: '/mɪs aʊt ɑːn/', vi: 'bỏ lỡ', example: 'If only we hadn’t missed out on the early-bird tickets.', exampleVi: 'Giá mà chúng ta không bỏ lỡ vé ưu đãi sớm.' },
        { en: 'book in advance', ipa: '/bʊk ɪn ədˈvæns/', vi: 'đặt trước', example: 'Next time, let us book seats in advance.', exampleVi: 'Lần sau hãy đặt chỗ trước nhé.' },
      ],
      patterns: [
        {
          en: 'If only I [had / knew / could]…!',
          vi: 'Giá mà tôi [có / biết / có thể]…!',
        },
      ],
      pronunciation: [
        {
          sound: 'if only /ɪf ˈoʊn.li/',
          ipa: '/ɪf ˈoʊn.li/',
          tip: { vi: 'Nối "if-only" (/ɪ.ˈfoʊn.li/), nhấn mạnh vào "only".', en: 'Link "if-only" smoothly and stress "only".' },
          example: 'if only · book in advance',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chris', text: 'Look at the line outside this restaurant—it is at least a forty-minute wait!' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'Oh no! If only we had booked a table in advance.' },
        { speaker: 'A', speakerLabel: 'Chris', text: 'I know, I wish I’d checked their website earlier.' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'If only we weren’t so hungry right now! Let us grab a quick snack nearby instead.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Chris và Lan dùng "If only…" khi đứng chờ bàn.', en: 'Listen to Chris and Lan using "If only…" while waiting for a table.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'If only we had booked tickets in advance! Next time I will set a reminder.',
      voicePromptVi: 'Giá mà chúng ta đặt vé trước! Lần sau tôi sẽ đặt lời nhắc.',
      nextDayTeaser: { vi: 'Ngày 5: Biến điều ước thành hành động thực tế ("I wish…, so I’m going to…")!', en: 'Day 5: Turning wishes into realistic action plans!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w103d4-q1',
            question: { vi: 'Họ phải chờ bàn khoảng bao lâu ở nhà hàng?', en: 'How long is the wait at the restaurant?' },
            options: ['15 minutes', 'At least 40 minutes', 'Over two hours'],
            correctIndex: 1,
            explanation: { vi: 'Chris nói: "it is at least a forty-minute wait!"', en: 'At least a forty-minute wait.' },
          },
          {
            id: 'w103d4-q2',
            question: { vi: 'Lan ước điều gì với "If only…"?', en: 'What does Lan wish with "If only…"?'},
            options: ['They had eaten at home', 'They had booked a table in advance', 'The restaurant were bigger'],
            correctIndex: 1,
            explanation: { vi: 'Lan nói: "If only we had booked a table in advance."', en: 'If only they had booked a table in advance.' },
          },
          {
            id: 'w103d4-q3',
            question: { vi: 'Cuối cùng họ quyết định làm gì?', en: 'What do they decide to do instead?' },
            options: ['Wait in line', 'Grab a quick snack nearby', 'Order delivery'],
            correctIndex: 1,
            explanation: { vi: 'Lan gợi ý: "Let us grab a quick snack nearby instead."', en: 'Grab a quick snack nearby.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'wishes-to-action-plans',
      title: { vi: 'Từ ước muốn đến hành động thực tế', en: 'Turning Wishes into Action Plans' },
      subtitle: { vi: 'I wish I…, so starting next week I’m going to…', en: 'Connect wishes to realistic next steps' },
      goal: {
        vi: 'Kết nối câu ước muốn với một hành động nhỏ thực tế để cuộc trò chuyện tích cực hơn.',
        en: 'Pair a wish with a realistic next step to keep conversations constructive.',
      },
      intro: {
        vi: 'Thay vì chỉ dừng ở "Ước gì…", hãy nối thêm một bước nhỏ bạn có thể làm ngay tuần này: "I wish I could…, so I’m going to…".',
        en: 'Instead of stopping at a wish, pair it with a realistic step: "I wish I could…, so I’m going to…".',
      },
      vocab: [
        { en: 'realistic step', ipa: '/ˌriː.əˈlɪs.tɪk step/', vi: 'bước đi thực tế', example: 'Practicing ten minutes a day is a realistic step.', exampleVi: 'Luyện 10 phút mỗi ngày là một bước đi thực tế.' },
        { en: 'set aside', ipa: '/set əˈsaɪd/', vi: 'dành riêng ra (thời gian/tiền)', example: 'I am going to set aside twenty minutes every morning.', exampleVi: 'Tôi sẽ dành riêng 20 phút mỗi sáng.' },
      ],
      patterns: [
        {
          en: 'I wish I [had / could]…, so starting this week I am going to [action].',
          vi: 'Ước gì tôi [có / có thể]…, nên từ tuần này tôi sẽ [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'set aside /set əˈsaɪd/',
          ipa: '/set əˈsaɪd/',
          tip: { vi: 'Nối "set-aside" thành /se.tə.saɪd/, nhấn vào "-SIDE".', en: 'Link "set-aside" smoothly and stress "-SIDE".' },
          example: 'set aside · realistic step',
        },
      ],
      audioLines: [
        'I wish I had more energy after work, so starting this week I am going to set aside twenty minutes for a walk.',
        'I wish I could speak English faster, so I am going to record one voice note every morning.',
        'If only I lived closer to the gym! Since I don’t, I’ll keep weights at home.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu chuyển từ ước muốn sang hành động.', en: 'Listen to the 3 lines turning wishes into action.' },
        { vi: 'Thu âm 2 câu về một điều bạn ước và bước nhỏ bạn sẽ làm tuần này.', en: 'Record 2 sentences about a wish and one small action you will take.' },
      ],
      voicePromptEn: 'I wish I had more free time, so starting tomorrow I am going to set aside thirty minutes for reading.',
      voicePromptVi: 'Ước gì tôi có nhiều thời gian rảnh hơn, nên từ ngày mai tôi sẽ dành riêng 30 phút để đọc sách.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao với "I wish" & "If only"!', en: 'Day 6: Speed Drill on wishes and mild regrets!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-wishes',
      title: { vi: 'Phản xạ nhanh: Ước muốn với I wish & If only', en: 'Speed Drill: Expressing Wishes' },
      subtitle: { vi: 'I wish I had / knew / could / wouldn’t', en: 'Shift tenses smoothly under time pressure' },
      goal: {
        vi: 'Phản xạ chuẩn thì quá khứ đơn / could / wouldn’t sau "I wish" và "If only".',
        en: 'Produce accurate past simple, "could", and "wouldn’t" clauses after "I wish" and "If only".',
      },
      intro: {
        vi: 'Hãy kiểm tra phản xạ chia động từ sau "I wish" trong 5 giây: nhớ lùi thì cho hiện tại ("had / knew"), dùng "could" cho khả năng và "wouldn’t" cho thói quen của người khác!',
        en: 'Test your 5-second reflex: shift to past simple for present states ("had / knew"), "could" for abilities, and "wouldn’t" for others’ habits!',
      },
      vocab: [
        { en: 'crowded', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc', example: 'I wish the subway weren’t so crowded at eight.', exampleVi: 'Ước gì tàu điện ngầm đừng đông thế lúc 8 giờ.' },
        { en: 'be better at', ipa: '/bi ˈbet̬.ɚ æt/', vi: 'giỏi hơn về', example: 'I wish I were better at remembering birthdays.', exampleVi: 'Ước gì tôi nhớ ngày sinh nhật giỏi hơn.' },
      ],
      patterns: [
        {
          en: 'I wish I [were / had / could]…',
          vi: 'Ước gì tôi [là / có / có thể]…',
        },
      ],
      pronunciation: [
        {
          sound: 'better at /ˈbet̬.ɚ æt/',
          ipa: '/ˈbet̬.ɚ æt/',
          tip: { vi: 'Chữ "tt" đọc thành flap /t̬/ nhẹ, nối mượt sang "at".', en: 'Use a light flap /t̬/ in "better" and link into "at".' },
          example: 'better at · crowded',
        },
      ],
      audioLines: [
        'I wish I had a shorter commute.',
        'I wish I could speak three languages fluently.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ ước muốn.', en: 'Complete all 5 wish speed drills.' },
        { vi: 'Chú ý không dùng thì hiện tại sau "I wish".', en: 'Avoid present simple after "I wish".' },
      ],
      voicePromptEn: 'I wish I were better at cooking, and I wish I could wake up earlier.',
      voicePromptVi: 'Ước gì tôi nấu ăn giỏi hơn, và ước gì tôi có thể dậy sớm hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cà phê cuối tuần cùng bạn thân Maya!', en: 'Day 7: Weekend coffee catch-up role-play with Maya!' },
      speedDrill: [
        {
          id: 'w103-sd1',
          questionEn: 'Express a wish about having more space in your home.',
          questionVi: 'Nói một điều ước về việc có thêm không gian ở nhà.',
          responseSeconds: 5,
          modelAnswerEn: 'I wish I had a bigger desk and a quiet corner for reading.',
          hintVi: 'Dùng "I wish I had…".',
        },
        {
          id: 'w103-sd2',
          questionEn: 'Express a wish about a skill you want to learn.',
          questionVi: 'Nói điều ước về một kỹ năng bạn muốn làm được.',
          responseSeconds: 5,
          modelAnswerEn: 'I wish I could play the guitar and sing at family gatherings.',
          hintVi: 'Dùng "I wish I could…".',
        },
        {
          id: 'w103-sd3',
          questionEn: 'Politely wish that coworkers wouldn’t schedule late Friday meetings.',
          questionVi: 'Ước nhẹ nhàng rằng đồng nghiệp đừng đặt lịch họp muộn chiều thứ Sáu.',
          responseSeconds: 5,
          modelAnswerEn: 'I wish people wouldn’t schedule long meetings on Friday afternoons.',
          hintVi: 'Dùng "I wish people wouldn’t…".',
        },
        {
          id: 'w103-sd4',
          questionEn: 'Use "If only…" because you forgot to bring an umbrella in the rain.',
          questionVi: 'Dùng "If only…" vì bạn quên mang ô khi trời mưa.',
          responseSeconds: 5,
          modelAnswerEn: 'If only I had checked the weather forecast before leaving home!',
          hintVi: 'Dùng "If only I had…".',
        },
        {
          id: 'w103-sd5',
          questionEn: 'Turn a wish about free time into one realistic action step.',
          questionVi: 'Biến điều ước về thời gian rảnh thành một hành động thực tế.',
          responseSeconds: 6,
          modelAnswerEn: 'I wish I had more free time, so starting Monday I am going to block off an hour every evening.',
          hintVi: 'Dùng "I wish I had…, so…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-coffee-catchup-wishes',
      title: { vi: 'Nhập vai: Trò chuyện cuối tuần cùng Maya', en: 'Role-Play: Weekend Coffee Catch-Up with Maya' },
      subtitle: { vi: 'Chia sẻ điều ước, tiếc nuối nhẹ và kế hoạch thay đổi', en: 'Share wishes, mild regrets, and positive next steps' },
      goal: {
        vi: 'Dùng tự nhiên "I wish I had / could / wouldn’t" và "If only" trong cuộc trò chuyện thân mật.',
        en: 'Naturally weave "I wish I had / could / wouldn’t" and "If only" into a friendly chat.',
      },
      intro: {
        vi: 'Cuối tuần ngồi cà phê cùng Maya, hai bạn tâm sự về công việc, thói quen sống và những điều ước nhỏ để cân bằng hơn. Hãy chia sẻ thật tự nhiên nhé!',
        en: 'Over weekend coffee with Maya, you are catching up on work, daily habits, and small wishes for better balance. Keep it warm and natural!',
      },
      vocab: [
        { en: 'work-life balance', ipa: '/ˌwɝːk.laɪf ˈbæl.əns/', vi: 'cân bằng công việc - cuộc sống', example: 'I am trying to improve my work-life balance.', exampleVi: 'Tôi đang cố cải thiện sự cân bằng giữa công việc và cuộc sống.' },
        { en: 'unplug', ipa: '/ˌʌnˈplʌɡ/', vi: 'tạm ngắt kết nối (điện thoại/công việc)', example: 'I need to unplug after seven p.m.', exampleVi: 'Tôi cần ngắt kết nối công việc sau 7 giờ tối.' },
      ],
      patterns: [
        {
          en: 'I wish I [had / could]…, so I am going to [realistic step].',
          vi: 'Ước gì mình [có / có thể]…, nên mình sẽ [bước thực tế].',
        },
      ],
      pronunciation: [
        {
          sound: 'balance /ˈbæl.əns/',
          ipa: '/ˈbæl.əns/',
          tip: { vi: 'Nhấn âm đầu "BAL-", giữ âm /s/ cuối rõ.', en: 'Stress "BAL-" and finish with a clear /s/.' },
          example: 'work-life balance · unplug',
        },
      ],
      audioLines: [
        'I wish I had more quiet evenings without checking work messages.',
        'I wish people wouldn’t send non-urgent emails at nine p.m.',
        'I wish I could join your Saturday morning run, so I’ll start going to bed earlier.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trò chuyện cùng Maya.', en: 'Complete all 4 conversation turns with Maya.' },
        { vi: 'Tự đánh giá theo 3 tiêu chí B1.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'I wish I had more time to unplug, so starting this week I am turning off notifications after seven.',
      voicePromptVi: 'Ước gì mình có thêm thời gian ngắt kết nối, nên từ tuần này mình sẽ tắt thông báo sau 7 giờ tối.',
      nextDayTeaser: { vi: 'Tuần 104: Suy đoán hiện tại cực tự nhiên với "must be, might be, can’t be"!', en: 'Week 104: Modals of deduction — must be, might be, can’t be!' },
      rolePlay: {
        scenario: { vi: 'Ngồi uống cà phê cuối tuần với Maya và tâm sự về nhịp sống hiện tại.', en: 'Weekend coffee catch-up with Maya talking about daily routines and work-life balance.' },
        partnerName: 'Maya',
        learnerRole: 'Bạn thân (Close Friend)',
        lines: [
          { speaker: 'partner', en: 'It feels so good to finally sit down for coffee! How has your week been?', vi: 'Cuối cùng cũng được ngồi uống cà phê thật thích! Tuần vừa rồi của bạn thế nào?' },
          { speaker: 'learner', en: 'Busy! Honestly, I wish I had a better work-life balance right now. I feel like I am always rushing.', vi: 'Bận rộn lắm! Thật lòng là ước gì mình cân bằng công việc và cuộc sống tốt hơn lúc này. Mình cứ thấy lúc nào cũng vội.', hint: { vi: 'Dùng "I wish I had…".', en: 'Use "I wish I had…".' } },
          { speaker: 'partner', en: 'I hear you! Are you still getting messages late at night?', vi: 'Mình hiểu mà! Bạn vẫn nhận tin nhắn muộn buổi tối à?' },
          { speaker: 'learner', en: 'Yes! I wish clients wouldn’t send non-urgent requests at nine p.m. If only I had muted my notifications earlier!', vi: 'Ừ! Ước gì khách hàng đừng gửi yêu cầu không khẩn cấp lúc 9 giờ tối. Giá mà mình tắt thông báo sớm hơn!', hint: { vi: 'Dùng "I wish… wouldn’t…" và "If only…".', en: 'Use "I wish… wouldn’t…" and "If only…".' } },
          { speaker: 'partner', en: 'Totally fair. Hey, are you joining our Saturday morning run next week?', vi: 'Hoàn toàn thông cảm. Này, tuần tới bạn có tham gia chạy bộ sáng thứ Bảy cùng nhóm không?' },
          { speaker: 'learner', en: 'I wish I could join every week, though I am usually exhausted on Saturday mornings.', vi: 'Ước gì mình có thể tham gia mỗi tuần, dù sáng thứ Bảy mình thường mệt rũ.', hint: { vi: 'Dùng "I wish I could…".', en: 'Use "I wish I could…".' } },
          { speaker: 'partner', en: 'Maybe just try once a month first! What small change would help most?', vi: 'Hay thử mỗi tháng một lần trước đi! Thay đổi nhỏ nào sẽ giúp nhiều nhất?' },
          { speaker: 'learner', en: 'I wish I could unplug earlier, so starting Monday I am going to set aside thirty minutes each evening to read instead of checking my phone.', vi: 'Ước gì mình ngắt kết nối sớm hơn, nên từ thứ Hai mình sẽ dành 30 phút mỗi tối đọc sách thay vì lướt điện thoại.', hint: { vi: 'Nối điều ước với một hành động thực tế ("set aside…").', en: 'Connect your wish to a realistic action step.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w103-c1', label: { vi: 'Dùng chuẩn I wish + quá khứ đơn / could', en: 'Accurate I wish + past / could' }, description: { vi: 'Chia đúng thì quá khứ và "could" sau "I wish".', en: 'Used past simple and "could" accurately after "I wish".' }, maxPoints: 5 },
        { id: 'w103-c2', label: { vi: 'Dùng đúng I wish… wouldn’t & If only', en: 'Used wouldn’t & If only' }, description: { vi: 'Bày tỏ sự khó chịu nhẹ và cảm xúc tự nhiên.', en: 'Expressed mild annoyance and emphasis naturally.' }, maxPoints: 5 },
        { id: 'w103-c3', label: { vi: 'Nối được ước muốn với hành động thực tế', en: 'Connected wish to action' }, description: { vi: 'Kết thúc tích cực bằng kế hoạch cụ thể.', en: 'Closed constructively with a realistic step.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_104 = buildWeekLessons({
  weekNumber: 104,
  level: 'Level A2→B1',
  weekTitleVi: 'Suy đoán hiện tại: must be, might be, can’t be',
  weekTitleEn: 'Modals of Deduction: Present Certainty & Possibility',
  days: [
    {
      dayNumber: 1,
      slug: 'strong-deduction-must-cant',
      title: { vi: 'Suy đoán chắc chắn: Must be vs. Can’t be', en: 'Strong Deduction: Must Be vs. Can’t Be' },
      subtitle: { vi: 'She must be tired / That can’t be right', en: 'Make confident guesses based on clear clues' },
      goal: {
        vi: 'Dùng "must be" (chắc hẳn là) và "can’t be" (không thể nào là) khi có bằng chứng rõ ràng.',
        en: 'Use "must be" (almost certain) and "can’t be" (impossible) based on evidence.',
      },
      intro: {
        vi: 'Trong tiếng Anh, muốn nói "Chắc chắn là..." dựa vào dấu hiệu trước mắt, ta KHÔNG dùng "mustn’t be" để phủ định! Cặp đối lập chuẩn B1 là: "must be" (chắc hẳn là) và "can’t be" (không thể nào là).',
        en: 'When guessing from clues, the opposite of "must be" (almost certain) is NOT "mustn’t be"—it is "can’t be" (impossible)!',
      },
      vocab: [
        { en: 'must be', ipa: '/mʌst biː/', vi: 'chắc hẳn là (95% chắc chắn)', example: 'All the lights are off; everyone must be out.', exampleVi: 'Đèn tắt hết rồi; chắc hẳn mọi người đã ra ngoài.' },
        { en: 'can’t be', ipa: '/kænt biː/', vi: 'không thể nào là (chắc chắn không phải)', example: 'That can’t be the final bill—we only ordered two coffees!', exampleVi: 'Đó không thể là hóa đơn đúng được—chúng ta chỉ gọi hai ly cà phê thôi mà!' },
        { en: 'clue', ipa: '/kluː/', vi: 'manh mối, dấu hiệu', example: 'The wet umbrella by the door is a clear clue.', exampleVi: 'Chiếc ô ướt cạnh cửa là một dấu hiệu rõ ràng.' },
        { en: 'exhausted', ipa: '/ɪɡˈzɔː.stɪd/', vi: 'kiệt sức, mệt nhoài', example: 'You have been driving for six hours; you must be exhausted.', exampleVi: 'Bạn lái xe suốt 6 tiếng rồi; chắc hẳn bạn mệt nhoài rồi.' },
        { en: 'mistake', ipa: '/mɪˈsteɪk/', vi: 'nhầm lẫn, sai sót', example: 'There must be a mistake on this schedule.', exampleVi: 'Chắc hẳn có sự nhầm lẫn nào đó trên lịch này.' },
      ],
      patterns: [
        {
          en: '[Evidence], so [subject] must be [adjective / noun].',
          vi: '[Bằng chứng], nên [chủ ngữ] chắc hẳn là [tính từ / danh từ].',
        },
        {
          en: 'That can’t be [right / true] because [reason].',
          vi: 'Điều đó không thể nào [đúng / thật] được vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'must be /mʌs biː/ · can’t be /kænt biː/',
          ipa: '/mʌs biː/ · /kænt biː/',
          tip: { vi: 'Trong "must be", âm /t/ thường rụng nhẹ (/mʌs biː/). Còn "can’t be" giữ nguyên âm /æ/ căng và chặn /t/ nhẹ.', en: 'In "must be", /t/ often drops softly (/mʌs biː/). In "can’t be", keep /æ/ clear.' },
          example: 'must be exhausted · can’t be right',
        },
      ],
      audioLines: [
        'All the chairs are stacked up, so the café must be closed.',
        'That can’t be Minh’s car—he drives a silver hatchback, not a red SUV.',
        'You have been in back-to-back calls since nine; you must be exhausted.',
        'Wait, fifty dollars for two sandwiches? There must be a mistake.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu suy đoán dựa trên dấu hiệu thực tế.', en: 'Listen to the 4 clue-based deductions.' },
        { vi: 'Thu âm 2 câu dùng "must be" và "can’t be" cho tình huống quanh bạn.', en: 'Record 2 sentences using "must be" and "can’t be".' },
      ],
      voicePromptEn: 'The lights are off and the door is locked, so they must be out. That can’t be our delivery yet.',
      voicePromptVi: 'Đèn tắt và cửa khóa rồi, nên chắc hẳn họ đã ra ngoài. Đó không thể nào là đơn giao hàng của mình được.',
      nextDayTeaser: { vi: 'Ngày 2: Suy đoán chưa chắc chắn với "might be / could be / may not be"!', en: 'Day 2: Uncertain guesses with "might be / could be / may not be"!' },
    },
    {
      dayNumber: 2,
      slug: 'possibility-might-could-may-not',
      title: { vi: 'Suy đoán có thể: Might be / Could be / May not be', en: 'Uncertain Deduction: Might, Could, May Not' },
      subtitle: { vi: 'He might be stuck in traffic / She may not be home', en: 'Express 30–50% possibility when clues are incomplete' },
      goal: {
        vi: 'Nghe phân biệt được mức độ chắc chắn (must/can’t vs. might/could) trong hội thoại.',
        en: 'Distinguish certainty levels (must/can’t vs. might/could) in listening and speech.',
      },
      intro: {
        vi: 'Khi manh mối chưa đủ rõ (50/50), đừng vội kết luận bằng "must be". Hãy dùng "might be" hoặc "could be" (có thể là), và "might not be / may not be" cho phủ định.',
        en: 'When clues are incomplete, avoid jumping to "must be". Use "might be" or "could be" for 50/50 guesses, and "may not be" for negative possibilities.',
      },
      vocab: [
        { en: 'stuck in traffic', ipa: '/stʌk ɪn ˈtræf.ɪk/', vi: 'bị kẹt xe', example: 'He isn’t here yet; he might be stuck in traffic.', exampleVi: 'Anh ấy chưa tới; có thể anh ấy bị kẹt xe.' },
        { en: 'silent mode', ipa: '/ˈsaɪ.lənt moʊd/', vi: 'chế độ im lặng', example: 'Her phone could be on silent mode.', exampleVi: 'Điện thoại của cô ấy có thể đang để chế độ im lặng.' },
        { en: 'available', ipa: '/əˈveɪ.lə.bəl/', vi: 'rảnh, có mặt', example: 'They may not be available until three.', exampleVi: 'Họ có lẽ chưa rảnh cho đến 3 giờ.' },
        { en: 'perhaps', ipa: '/pɚˈhæps/', vi: 'có lẽ', example: 'Perhaps the link expired yesterday.', exampleVi: 'Có lẽ đường link đã hết hạn hôm qua.' },
      ],
      patterns: [
        {
          en: '[Subject] [might / could] be [reason], or [subject] [may not] be [status].',
          vi: '[Chủ ngữ] có thể đang [lý do], hoặc có lẽ chưa [trạng thái].',
        },
      ],
      pronunciation: [
        {
          sound: 'might be /maɪt biː/ · could be /kʊd biː/',
          ipa: '/maɪt biː/ · /kʊd biː/',
          tip: { vi: 'Đọc nhẹ "might" và "could", nhấn vào từ khóa phía sau.', en: 'Keep "might" and "could" light and stress the main idea after them.' },
          example: 'might be stuck · could be on silent',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Anna', text: 'Have you seen David? Our meeting started ten minutes ago.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'His bag is on his desk, so he can’t be at home. He might be in the upstairs conference room.' },
        { speaker: 'A', speakerLabel: 'Anna', text: 'I texted him, but there is no reply.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'His phone could be on silent mode, or he may not have Wi-Fi in the elevator.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Tuấn kết hợp "can’t be", "might be", "could be" và "may not".', en: 'Listen to how Tuan combines "can’t be", "might be", "could be", and "may not".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'She isn’t answering, so her phone might be on silent mode or she could be in a meeting.',
      voicePromptVi: 'Cô ấy không nghe máy, nên có thể điện thoại đang để im lặng hoặc cô ấy đang họp.',
      nextDayTeaser: { vi: 'Ngày 3: Suy đoán hành động đang diễn ra: "must be + V-ing"!', en: 'Day 3: Deducing ongoing actions: "must be + V-ing"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w104d2-q1',
            question: { vi: 'Vì sao Tuấn chắc chắn David không ở nhà?', en: 'Why is Tuan sure David can’t be at home?' },
            options: ['His car is downstairs', 'His bag is on his desk', 'He just sent an email'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nói: "His bag is on his desk, so he can’t be at home."', en: 'His bag is on his desk.' },
          },
          {
            id: 'w104d2-q2',
            question: { vi: 'Tuấn đoán David có thể đang ở đâu?', en: 'Where does Tuan guess David might be?' },
            options: ['At a nearby café', 'In the upstairs conference room', 'At lunch'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn đoán: "He might be in the upstairs conference room."', en: 'In the upstairs conference room.' },
          },
          {
            id: 'w104d2-q3',
            question: { vi: 'Vì sao David chưa trả lời tin nhắn?', en: 'Why might David not have replied to the text?' },
            options: ['His battery is dead', 'His phone could be on silent mode', 'He deleted the app'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nói: "His phone could be on silent mode".', en: 'His phone could be on silent mode.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'deducing-ongoing-actions',
      title: { vi: 'Suy đoán việc đang diễn ra: Must be / Might be + V-ing', en: 'Ongoing Deduction: Must Be / Might Be + V-ing' },
      subtitle: { vi: 'She must be working late / They might be waiting outside', en: 'Guess what someone is doing right now' },
      goal: {
        vi: 'Dùng "must be / might be / can’t be + V-ing" để đoán hành động đang xảy ra ngay lúc nói.',
        en: 'Use "must be / might be / can’t be + V-ing" to guess actions happening right now.',
      },
      intro: {
        vi: 'Không chỉ đoán tính từ ("must be tired"), bạn còn có thể đoán hành động đang diễn ra bằng cách thêm V-ing phía sau: "She must be working late" (Chắc hẳn cô ấy đang làm muộn).',
        en: 'Beyond adjectives ("must be tired"), you can deduce actions happening right now by adding "-ing": "She must be working late."',
      },
      vocab: [
        { en: 'working late', ipa: '/ˈwɝː.kɪŋ leɪt/', vi: 'đang làm việc muộn', example: 'Her desk lamp is still on; she must be working late.', exampleVi: 'Đèn bàn cô ấy vẫn sáng; chắc hẳn cô ấy đang làm muộn.' },
        { en: 'joking', ipa: '/ˈdʒoʊ.kɪŋ/', vi: 'đang nói đùa', example: 'You must be joking—we just finished that report!', exampleVi: 'Bạn đùa đấy à—chúng ta vừa làm xong báo cáo đó mà!' },
        { en: 'celebrating', ipa: '/ˈsel.ə.breɪ.t̬ɪŋ/', vi: 'đang ăn mừng', example: 'Hear that laughter? They must be celebrating good news.', exampleVi: 'Nghe tiếng cười không? Chắc hẳn họ đang ăn mừng tin vui.' },
        { en: 'expecting', ipa: '/ɪkˈspek.tɪŋ/', vi: 'đang mong đợi', example: 'He might be expecting an important call.', exampleVi: 'Có thể anh ấy đang chờ một cuộc gọi quan trọng.' },
      ],
      patterns: [
        {
          en: '[Clue], so [subject] [must / might] be [verb-ing].',
          vi: '[Dấu hiệu], nên [chủ ngữ] [chắc hẳn / có thể] đang [làm gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'celebrating /ˈsel.ə.breɪ.t̬ɪŋ/',
          ipa: '/ˈsel.ə.breɪ.t̬ɪŋ/',
          tip: { vi: 'Nhấn âm đầu "SEL-", âm /t/ trước "-ing" đọc lướt nhẹ /t̬/.', en: 'Stress "SEL-" and flap the /t/ lightly before "-ing".' },
          example: 'celebrating · working late · joking',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Noah', text: 'Why is everyone cheering in the kitchen?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'They must be celebrating Leo’s birthday! I saw a cake box earlier.' },
        { speaker: 'A', speakerLabel: 'Noah', text: 'Oh, right! Where is Sam? He isn’t in there.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'He might be finishing a client call at his desk, or he could be grabbing coffee.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Mai dùng "must be celebrating", "might be finishing", "could be grabbing".', en: 'Listen to Mai using continuous deduction forms.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Hear that cheering? They must be celebrating good news, and Sam might be finishing a call.',
      voicePromptVi: 'Nghe tiếng reo hò không? Chắc hẳn họ đang ăn mừng tin vui, còn Sam có thể đang kết thúc cuộc gọi.',
      nextDayTeaser: { vi: 'Ngày 4: Dẫn chứng manh mối tự nhiên với "Judging by…" & "That explains why…"!', en: 'Day 4: Backing up guesses with "Judging by…" & "That explains why…"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w104d3-q1',
            question: { vi: 'Mai đoán mọi người đang ăn mừng dịp gì?', en: 'What does Mai guess everyone is celebrating?' },
            options: ['A new client', 'Leo’s birthday', 'Friday afternoon'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "They must be celebrating Leo’s birthday!"', en: 'Leo’s birthday.' },
          },
          {
            id: 'w104d3-q2',
            question: { vi: 'Mai dựa vào manh mối nào?', en: 'What clue did Mai see earlier?' },
            options: ['Balloons', 'A cake box', 'Birthday cards'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "I saw a cake box earlier."', en: 'A cake box.' },
          },
          {
            id: 'w104d3-q3',
            question: { vi: 'Mai đoán Sam có thể đang làm gì?', en: 'What does Mai guess Sam might be doing?' },
            options: ['Going home early', 'Finishing a client call or grabbing coffee', 'Waiting for the elevator'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy nói Sam có thể đang kết thúc cuộc gọi hoặc đi lấy cà phê.', en: 'Finishing a client call or grabbing coffee.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'backing-up-guesses-with-clues',
      title: { vi: 'Nêu manh mối: Judging by… / That explains why…', en: 'Backing Up Guesses: Judging By…' },
      subtitle: { vi: 'Judging by…, Looking at…, That explains why…', en: 'Connect evidence to your deduction smoothly' },
      goal: {
        vi: 'Giải thích rõ "vì sao mình đoán như vậy" bằng các cụm dẫn chứng tự nhiên.',
        en: 'Explain why you are making a guess using natural evidence-linking phrases.',
      },
      intro: {
        vi: 'Để câu suy đoán nghe thông minh và thuyết phục, hãy mở đầu bằng manh mối: "Judging by the crowd…" (Nhìn đám đông kia thì…) hoặc chốt bằng "That explains why…" (Hèn gì…).',
        en: 'To sound perceptive, lead with your clue: "Judging by the crowd…" or connect it with "That explains why…".',
      },
      vocab: [
        { en: 'judging by', ipa: '/ˈdʒʌdʒ.ɪŋ baɪ/', vi: 'nhìn vào / xét theo', example: 'Judging by the long line, the bakery must be famous.', exampleVi: 'Nhìn hàng dài kia thì tiệm bánh này chắc hẳn rất nổi tiếng.' },
        { en: 'that explains why', ipa: '/ðæt ɪkˈspleɪnz waɪ/', vi: 'hèn gì, thảo nào', example: 'Oh, there’s a street festival! That explains why traffic is blocked.', exampleVi: 'Ồ, có lễ hội đường phố! Thảo nào đường bị chặn.' },
        { en: 'packed', ipa: '/pækt/', vi: 'chật kín, đông nghịt', example: 'The café is packed today.', exampleVi: 'Hôm nay quán cà phê đông nghịt.' },
        { en: 'notice', ipa: '/ˈnoʊ.t̬ɪs/', vi: 'nhận thấy, để ý thấy', example: 'Did you notice the sign on the window?', exampleVi: 'Bạn có để ý tấm biển trên cửa sổ không?' },
      ],
      patterns: [
        {
          en: 'Judging by [clue], [subject] [must / might] be [guess].',
          vi: 'Xét theo [dấu hiệu], [chủ ngữ] [chắc hẳn / có thể] là [suy đoán].',
        },
        {
          en: 'Oh, [fact]! That explains why [observation].',
          vi: 'Ồ, [sự thật]! Thảo nào [điều quan sát được].',
        },
      ],
      pronunciation: [
        {
          sound: 'judging by /ˈdʒʌdʒ.ɪŋ baɪ/',
          ipa: '/ˈdʒʌdʒ.ɪŋ baɪ/',
          tip: { vi: 'Nhấn âm đầu "JUJ-", giữ rõ âm /dʒ/ ở đầu và giữa.', en: 'Stress "JUJ-" and keep both /dʒ/ sounds clear.' },
          example: 'judging by · packed',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Emma', text: 'Why are so many people wearing green jerseys on the subway?' },
        { speaker: 'B', speakerLabel: 'Kevin', text: 'Judging by the scarves and hats, there must be a big soccer match downtown tonight.' },
        { speaker: 'A', speakerLabel: 'Emma', text: 'Oh! Look at the station screen—the stadium stop is packed.' },
        { speaker: 'B', speakerLabel: 'Kevin', text: 'That explains why the train is so full at five o’clock!' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Kevin dùng "Judging by…" và "That explains why…".', en: 'Listen to Kevin using "Judging by…" and "That explains why…".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Judging by all the umbrellas outside, it must be pouring. That explains why everyone is waiting inside.',
      voicePromptVi: 'Nhìn đống ô bên ngoài thì chắc hẳn trời đang mưa như trút. Thảo nào mọi người đang đứng chờ hết bên trong.',
      nextDayTeaser: { vi: 'Ngày 5: Giải mã các tình huống bí ẩn đời thường bằng suy đoán B1!', en: 'Day 5: Everyday mystery-solving stories!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w104d4-q1',
            question: { vi: 'Emma thấy điều gì lạ trên tàu điện ngầm?', en: 'What does Emma notice on the subway?' },
            options: ['A broken door', 'Many people wearing green jerseys', 'A delayed train'],
            correctIndex: 1,
            explanation: { vi: 'Emma hỏi vì sao nhiều người mặc áo đấu màu xanh lá.', en: 'Many people wearing green jerseys.' },
          },
          {
            id: 'w104d4-q2',
            question: { vi: 'Kevin suy đoán tối nay có sự kiện gì?', en: 'What does Kevin deduce is happening tonight?' },
            options: ['A concert', 'A big soccer match downtown', 'A marathon'],
            correctIndex: 1,
            explanation: { vi: 'Kevin nói: "there must be a big soccer match downtown tonight."', en: 'A big soccer match downtown.' },
          },
          {
            id: 'w104d4-q3',
            question: { vi: 'Điều đó giải thích cho việc gì lúc 5 giờ?', en: 'What does that explain at five o’clock?' },
            options: ['Why the train is so full', 'Why tickets are expensive', 'Why shops closed early'],
            correctIndex: 0,
            explanation: { vi: 'Kevin nói: "That explains why the train is so full at five o’clock!"', en: 'Why the train is so full.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'everyday-mystery-solving',
      title: { vi: 'Suy đoán đời thường: Ghép manh mối & kết luận', en: 'Everyday Deduction: Putting Clues Together' },
      subtitle: { vi: 'Kết hợp Judging by…, must be, might be, can’t be', en: 'Narrate logical guesses naturally' },
      goal: {
        vi: 'Kể hoặc phân tích một tình huống chưa rõ thông tin bằng chuỗi suy đoán hợp lý.',
        en: 'Analyze an unclear situation using a logical sequence of deductions.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép toàn bộ Tuần 104 để suy luận từ các dấu hiệu nhỏ quanh mình — một kỹ năng cực hay dùng khi đi du lịch, làm việc nhóm hoặc đọc tình huống.',
        en: 'Today you will combine all Week 104 tools to piece clues together—a great skill for travel, teamwork, and everyday problem-solving.',
      },
      vocab: [
        { en: 'unusual', ipa: '/ʌnˈjuː.ʒu.əl/', vi: 'khác thường, lạ', example: 'The lobby is unusually quiet this morning.', exampleVi: 'Sảnh sáng nay yên tĩnh một cách khác thường.' },
        { en: 'maintenance', ipa: '/ˈmeɪn.tən.əns/', vi: 'bảo trì', example: 'The elevator might be closed for maintenance.', exampleVi: 'Thang máy có thể đang đóng để bảo trì.' },
      ],
      patterns: [
        {
          en: 'Judging by [clue 1], it can’t be [impossible guess]. It might be [guess A], or it must be [likely guess B].',
          vi: 'Xét theo [dấu hiệu 1], không thể là [đoán sai]. Có thể là [đoán A], hoặc chắc hẳn là [đoán B].',
        },
      ],
      pronunciation: [
        {
          sound: 'maintenance /ˈmeɪn.tən.əns/',
          ipa: '/ˈmeɪn.tən.əns/',
          tip: { vi: 'Nhấn âm đầu "MAIN-", đọc gọn: MAIN-tuh-nuhns.', en: 'Stress "MAIN-": MAIN-tuh-nuhns.' },
          example: 'maintenance · unusual',
        },
      ],
      audioLines: [
        'The office lobby is unusually quiet at nine a.m.',
        'It can’t be a holiday because the coffee shop downstairs is open.',
        'Judging by the empty desks, everyone might be in the all-hands meeting upstairs.',
        'Wait—I hear applause! They must be announcing the quarterly results.',
      ],
      missionSteps: [
        { vi: 'Nghe chuỗi suy luận 4 bước từ dấu hiệu đến kết luận.', en: 'Listen to the 4-step deduction from clues to conclusion.' },
        { vi: 'Thu âm 2–3 câu suy đoán về một căn phòng đóng cửa hoặc một người bạn đến muộn.', en: 'Record 2–3 deduction lines about a locked room or a late friend.' },
      ],
      voicePromptEn: 'The street is unusually quiet. It can’t be Sunday, so there might be a marathon or road maintenance.',
      voicePromptVi: 'Con phố yên tĩnh khác thường. Không thể là Chủ Nhật được, nên có thể đang có giải chạy bộ hoặc sửa đường.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao đoán manh mối trong 5 giây!', en: 'Day 6: Speed Drill on present deduction!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-deduction',
      title: { vi: 'Phản xạ nhanh: Suy đoán hiện tại', en: 'Speed Drill: Modals of Deduction' },
      subtitle: { vi: 'Bật nhanh must be, can’t be, might be, + V-ing', en: 'Pick the right certainty level in 5 seconds' },
      goal: {
        vi: 'Phản xạ đúng "must be / can’t be / might be" theo mức độ bằng chứng được cho.',
        en: 'Choose "must be / can’t be / might be" accurately based on the clue given.',
      },
      intro: {
        vi: 'Hãy đọc nhanh manh mối và bật ngay câu suy đoán đúng mức độ chắc chắn trong 5 giây nhé!',
        en: 'Read each clue quickly and fire back a deduction with the right certainty level in 5 seconds!',
      },
      vocab: [
        { en: 'asleep', ipa: '/əˈsliːp/', vi: 'đang ngủ', example: 'No one is answering; they must be asleep.', exampleVi: 'Không ai trả lời; chắc hẳn họ đang ngủ.' },
        { en: 'wrong number', ipa: '/rɔːŋ ˈnʌm.bɚ/', vi: 'nhầm số', example: 'This can’t be the clinic—it might be a wrong number.', exampleVi: 'Đây không thể là phòng khám—có lẽ là nhầm số rồi.' },
      ],
      patterns: [
        {
          en: '[Clue], so [subject] [must / can’t / might] be…',
          vi: '[Dấu hiệu], nên [chủ ngữ] [chắc hẳn / không thể / có thể] là…',
        },
      ],
      pronunciation: [
        {
          sound: 'wrong number /rɔːŋ ˈnʌm.bɚ/',
          ipa: '/rɔːŋ ˈnʌm.bɚ/',
          tip: { vi: 'Chữ "w" trong "wrong" câm hoàn toàn: /rɔːŋ/.', en: 'The "w" in "wrong" is silent: /rɔːŋ/.' },
          example: 'wrong number · asleep',
        },
      ],
      audioLines: [
        'He is wearing a heavy coat indoors—he must be freezing!',
        'She just ran a marathon, so she can’t be ready for another race today.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ suy đoán.', en: 'Complete all 5 deduction speed drills.' },
        { vi: 'Chú ý không dùng "mustn’t be" cho suy đoán phủ định.', en: 'Use "can’t be", never "mustn’t be", for negative certainty.' },
      ],
      voicePromptEn: 'No one is answering the doorbell, so they must be out or asleep.',
      voicePromptVi: 'Không ai ra mở cửa, nên chắc hẳn họ đã ra ngoài hoặc đang ngủ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giải mã "bí ẩn văn phòng" cùng đồng nghiệp Ben!', en: 'Day 7: Role-play solving an office mystery with Ben!' },
      speedDrill: [
        {
          id: 'w104-sd1',
          questionEn: 'Your friend just worked a 12-hour shift. Deduce how they feel.',
          questionVi: 'Bạn của bạn vừa làm ca 12 tiếng. Suy đoán xem họ cảm thấy thế nào.',
          responseSeconds: 5,
          modelAnswerEn: 'They just worked twelve hours, so they must be exhausted.',
          hintVi: 'Dùng "must be…".',
        },
        {
          id: 'w104-sd2',
          questionEn: 'Someone says a 5-dollar bill is a 50-dollar bill. Disagree with certainty.',
          questionVi: 'Ai đó nói tờ 5 đô là tờ 50 đô. Phủ định chắc chắn.',
          responseSeconds: 5,
          modelAnswerEn: 'That can’t be a fifty-dollar bill—look at the number in the corner.',
          hintVi: 'Dùng "can’t be…".',
        },
        {
          id: 'w104-sd3',
          questionEn: 'Your coworker is 15 minutes late and hasn’t texted. Give a 50/50 guess.',
          questionVi: 'Đồng nghiệp trễ 15 phút chưa nhắn tin. Đoán khả năng 50/50.',
          responseSeconds: 5,
          modelAnswerEn: 'She might be stuck in traffic, or her phone could be on silent.',
          hintVi: 'Dùng "might be…" hoặc "could be…".',
        },
        {
          id: 'w104-sd4',
          questionEn: 'You hear loud music and laughter from the room next door. Guess what they are doing.',
          questionVi: 'Nghe tiếng nhạc và tiếng cười phòng bên. Đoán họ đang làm gì.',
          responseSeconds: 5,
          modelAnswerEn: 'Judging by the laughter, they must be celebrating someone’s birthday.',
          hintVi: 'Dùng "must be + V-ing".',
        },
        {
          id: 'w104-sd5',
          questionEn: 'You see wet coats and umbrellas in the lobby. React with "That explains why…".',
          questionVi: 'Thấy áo mưa và ô ướt ở sảnh. Phản hồi với "That explains why…".',
          responseSeconds: 5,
          modelAnswerEn: 'It must be raining outside! That explains why the lobby is packed.',
          hintVi: 'Dùng "must be + V-ing" và "That explains why…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-office-mystery-ben',
      title: { vi: 'Nhập vai: Giải mã tình huống văn phòng cùng Ben', en: 'Role-Play: Solving an Office Mystery with Ben' },
      subtitle: { vi: 'Tìm hiểu vì sao phòng họp khóa cửa và máy chiếu không có ở đó', en: 'Piece clues together using must be, might be, can’t be' },
      goal: {
        vi: 'Phối hợp nhuần nhuyễn must be, can’t be, might be (+ V-ing) và Judging by trong hội thoại.',
        en: 'Use must be, can’t be, might be (+ V-ing), and Judging by smoothly in conversation.',
      },
      intro: {
        vi: 'Bạn và Ben vừa lên phòng họp tầng 3 nhưng thấy cửa khóa, đèn tắt, và chiếc máy chiếu mới biến mất. Hãy cùng Ben suy luận từ các manh mối xung quanh nhé!',
        en: 'You and Ben just arrived at the 3rd-floor meeting room, but the door is locked, lights are off, and the new projector is gone. Use the clues to figure out what happened!',
      },
      vocab: [
        { en: 'projector', ipa: '/prəˈdʒek.tɚ/', vi: 'máy chiếu', example: 'Someone moved the projector to Room B.', exampleVi: 'Ai đó đã chuyển máy chiếu sang phòng B.' },
        { en: 'relocated', ipa: '/ˌriːˈloʊ.keɪ.t̬ɪd/', vi: 'được chuyển chỗ', example: 'The workshop was relocated downstairs.', exampleVi: 'Buổi hội thảo đã được chuyển xuống tầng dưới.' },
      ],
      patterns: [
        {
          en: 'Judging by [clue], it can’t be [X]—they must be [V-ing]…',
          vi: 'Xét theo [manh mối], không thể là [X]—chắc hẳn họ đang [làm gì]…',
        },
      ],
      pronunciation: [
        {
          sound: 'projector /prəˈdʒek.tɚ/',
          ipa: '/prəˈdʒek.tɚ/',
          tip: { vi: 'Nhấn âm hai "-JEK-", đọc nhẹ âm đầu /prə/.', en: 'Stress "-JEK-" and keep /prə/ light.' },
          example: 'projector · relocated',
        },
      ],
      audioLines: [
        'The door is locked, so our meeting can’t be in Room 3A today.',
        'Judging by the sticky note, they must be setting up downstairs.',
        'Ben might be right—let us check Room 1B.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt suy đoán cùng Ben.', en: 'Complete all 4 deduction turns with Ben.' },
        { vi: 'Đối chiếu với 3 tiêu chí đánh giá B1.', en: 'Check your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'The lights are off, so the meeting can’t be here. Judging by the note, they must be setting up downstairs.',
      voicePromptVi: 'Đèn tắt rồi, nên cuộc họp không thể ở đây được. Nhìn tờ giấy nhắn thì chắc hẳn họ đang chuẩn bị ở tầng dưới.',
      nextDayTeaser: { vi: 'Tuần 105: Hỏi lại, Diễn đạt lại & Xác nhận thông tin chuẩn xác!', en: 'Week 105: Clarifying & paraphrasing!' },
      rolePlay: {
        scenario: { vi: 'Đứng trước phòng họp khóa cửa cùng đồng nghiệp Ben và suy đoán chuyện gì đang xảy ra.', en: 'Standing outside a locked meeting room with coworker Ben, figuring out where the meeting moved.' },
        partnerName: 'Ben',
        learnerRole: 'Đồng nghiệp (Coworker)',
        lines: [
          { speaker: 'partner', en: 'Wait—the door to Room 3A is locked and the lights are off! Is our 10 a.m. workshop canceled?', vi: 'Khoan đã—cửa phòng 3A khóa và đèn tắt hết rồi! Buổi workshop lúc 10 giờ bị hủy à?' },
          { speaker: 'learner', en: 'It can’t be canceled because I saw the guest speaker in the lobby five minutes ago. They might be setting up in another room.', vi: 'Không thể nào bị hủy được vì năm phút trước mình mới thấy diễn giả khách mời ở sảnh. Có thể họ đang chuẩn bị ở phòng khác.', hint: { vi: 'Dùng "can’t be…" và "might be + V-ing".', en: 'Use "can’t be…" and "might be + V-ing".' } },
          { speaker: 'partner', en: 'Look! The new projector is missing from the cart too.', vi: 'Nhìn kìa! Máy chiếu mới cũng không có trên xe đẩy nữa.' },
          { speaker: 'learner', en: 'Judging by the missing projector, IT must be moving the equipment somewhere bigger.', vi: 'Nhìn việc máy chiếu không còn ở đây thì chắc hẳn bộ phận IT đang chuyển thiết bị sang phòng nào đó lớn hơn rồi.', hint: { vi: 'Dùng "Judging by…" và "must be + V-ing".', en: 'Use "Judging by…" and "must be + V-ing".' } },
          { speaker: 'partner', en: 'Oh, there is a small sticky note on the glass: "Moved to 1B due to AC repair."', vi: 'À, có tờ giấy nhớ nhỏ trên cửa kính: "Chuyển sang phòng 1B do sửa điều hòa."' },
          { speaker: 'learner', en: 'Aha! That explains why the hallway feels so warm! Everyone must be waiting in Room 1B right now.', vi: 'À há! Thảo nào hành lang nóng thế! Chắc hẳn mọi người đang đợi ở phòng 1B ngay lúc này rồi.', hint: { vi: 'Dùng "That explains why…" và "must be + V-ing".', en: 'Use "That explains why…" and "must be + V-ing".' } },
          { speaker: 'partner', en: 'Let’s hurry downstairs! Do you think they started without us?', vi: 'Xuống tầng dưới nhanh thôi! Bạn nghĩ họ bắt đầu chưa?' },
          { speaker: 'learner', en: 'It is only 9:58, so they can’t be presenting yet—they might still be testing the projector.', vi: 'Mới 9 giờ 58 thôi, nên họ chưa thể thuyết trình ngay được—có thể họ vẫn đang thử máy chiếu.', hint: { vi: 'Dùng "can’t be + V-ing" và "might… be + V-ing".', en: 'Use "can’t be + V-ing" and "might… be + V-ing".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w104-c1', label: { vi: 'Phân biệt chuẩn must be / can’t be / might be', en: 'Accurate certainty levels' }, description: { vi: 'Chọn đúng modal theo mức độ bằng chứng.', en: 'Matched must be, can’t be, and might be to the clues.' }, maxPoints: 5 },
        { id: 'w104-c2', label: { vi: 'Dùng được dạng tiếp diễn (must/might be + V-ing)', en: 'Used continuous deduction' }, description: { vi: 'Suy đoán hành động đang diễn ra tự nhiên.', en: 'Used + V-ing naturally for ongoing actions.' }, maxPoints: 5 },
        { id: 'w104-c3', label: { vi: 'Nối manh mối với Judging by / That explains why', en: 'Linked clues clearly' }, description: { vi: 'Giải thích được căn cứ của suy đoán.', en: 'Connected observations to conclusions cleanly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_105 = buildWeekLessons({
  weekNumber: 105,
  level: 'Level A2→B1',
  weekTitleVi: 'Hỏi lại, Diễn đạt lại & Xác nhận thông tin',
  weekTitleEn: 'Clarifying, Paraphrasing & Confirming',
  days: [
    {
      dayNumber: 1,
      slug: 'polite-clarification-requests',
      title: { vi: 'Hỏi lại lịch sự khi chưa rõ ý', en: 'Polite Clarification Requests' },
      subtitle: { vi: 'Could you clarify what you mean by…? / Did you say…?', en: 'Ask for clarity without saying "What?"' },
      goal: {
        vi: 'Nâng cấp từ "Sorry? / What?" lên các câu hỏi lại chuyên nghiệp, chỉ rõ phần cần làm rõ.',
        en: 'Replace basic "What?" with polite, specific clarification questions.',
      },
      intro: {
        vi: 'Trong cuộc họp hoặc khi nói chuyện với người bản xứ, không nghe kịp hay chưa hiểu rõ là chuyện bình thường. Điểm khác biệt của người nói B1 là hỏi lại đúng trọng tâm một cách lịch sự.',
        en: 'Missing a detail in a fast call is normal. At B1, you ask politely for the exact piece you need instead of just saying "What?".',
      },
      vocab: [
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Could you clarify what you mean by "phase two"?', exampleVi: 'Bạn có thể làm rõ ý bạn về "giai đoạn hai" không?' },
        { en: 'catch that', ipa: '/kætʃ ðæt/', vi: 'nghe kịp câu đó', example: 'Sorry, I didn’t quite catch the last number.', exampleVi: 'Xin lỗi, tôi chưa nghe kịp con số cuối.' },
        { en: 'elaborate', ipa: '/ɪˈlæb.ə.reɪt/', vi: 'nói rõ thêm, giải thích thêm', example: 'Could you elaborate on the delivery timeline?', exampleVi: 'Bạn có thể nói rõ thêm về mốc thời gian giao hàng không?' },
        { en: 'break up', ipa: '/breɪk ʌp/', vi: 'bị ngắt quãng, chập chờn (sóng/âm thanh)', example: 'You are breaking up a little—could you repeat that?', exampleVi: 'Tiếng của bạn hơi chập chờn—bạn nhắc lại giúp mình nhé?' },
        { en: 'specific', ipa: '/spəˈsɪf.ɪk/', vi: 'cụ thể', example: 'Could you give a specific example?', exampleVi: 'Bạn có thể cho một ví dụ cụ thể không?' },
      ],
      patterns: [
        {
          en: 'Sorry, I didn’t quite catch [detail]. Could you repeat that?',
          vi: 'Xin lỗi, tôi chưa nghe rõ [chi tiết]. Bạn nhắc lại giúp tôi được không?',
        },
        {
          en: 'Could you clarify what you mean by [term / phrase]?',
          vi: 'Bạn có thể làm rõ ý bạn khi nói [thuật ngữ / cụm từ] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'elaborate /ɪˈlæb.ə.reɪt/',
          ipa: '/ɪˈlæb.ə.reɪt/',
          tip: { vi: 'Nhấn âm "-LAB-", đuôi động từ đọc là /-reɪt/.', en: 'Stress "-LAB-" and pronounce the verb ending as /-reɪt/.' },
          example: 'elaborate · clarify · catch that',
        },
      ],
      audioLines: [
        'Sorry, you broke up for a second—I didn’t quite catch the room number.',
        'Could you clarify what you mean by "soft launch"?',
        'Could you elaborate on how the new fee works?',
        'Just one quick question—did you say Tuesday the twelfth or the twentieth?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu hỏi lại lịch sự và chú ý ngữ điệu đi lên nhẹ ở cuối câu.', en: 'Listen to the 4 polite clarification questions.' },
        { vi: 'Thu âm 2 câu hỏi lại khi đường truyền bị chập chờn hoặc thuật ngữ chưa rõ.', en: 'Record 2 clarification questions for a bad connection or unclear term.' },
      ],
      voicePromptEn: 'Sorry, I didn’t quite catch the last part. Could you clarify what you mean by "priority items"?',
      voicePromptVi: 'Xin lỗi, tôi chưa nghe kịp phần cuối. Bạn có thể làm rõ ý bạn về "các hạng mục ưu tiên" không?',
      nextDayTeaser: { vi: 'Ngày 2: Diễn đạt lại lời người khác để xác nhận hiểu đúng!', en: 'Day 2: Paraphrasing to confirm you understood!' },
    },
    {
      dayNumber: 2,
      slug: 'paraphrasing-to-confirm',
      title: { vi: 'Diễn đạt lại để xác nhận: So what you’re saying is…', en: 'Paraphrasing to Confirm Understanding' },
      subtitle: { vi: 'So what you’re saying is…, In other words…, If I understand correctly…', en: 'Echo the key message in your own words' },
      goal: {
        vi: 'Nghe nhận diện và tự dùng kỹ thuật diễn đạt lại (paraphrase) để tránh hiểu lầm.',
        en: 'Recognize and use paraphrasing phrases to prevent misunderstandings.',
      },
      intro: {
        vi: 'Cách chắc chắn nhất để không hiểu nhầm trong công việc là tóm tắt lại ý đối phương bằng lời của chính bạn: "So what you’re saying is…" hoặc "If I understand correctly…".',
        en: 'The safest way to avoid miscommunication is echoing the other person’s point in your own words: "So what you’re saying is…" or "If I understand correctly…".',
      },
      vocab: [
        { en: 'in other words', ipa: '/ɪn ˈʌð.ɚ wɝːdz/', vi: 'nói cách khác là', example: 'In other words, we need two more days before launch.', exampleVi: 'Nói cách khác, chúng ta cần thêm hai ngày trước khi ra mắt.' },
        { en: 'if I understand correctly', ipa: '/ɪf aɪ ˌʌn.dɚˈstænd kəˈrekt.li/', vi: 'nếu tôi hiểu đúng thì', example: 'If I understand correctly, the fee covers training too.', exampleVi: 'Nếu tôi hiểu đúng thì mức phí đã bao gồm cả đào tạo.' },
        { en: 'sounds like', ipa: '/saʊndz laɪk/', vi: 'nghe có vẻ như', example: 'It sounds like our main goal is speed this month.', exampleVi: 'Nghe có vẻ mục tiêu chính của chúng ta tháng này là tốc độ.' },
        { en: 'misunderstanding', ipa: '/ˌmɪs.ʌn.dɚˈstæn.dɪŋ/', vi: 'sự hiểu lầm', example: 'Paraphrasing prevents costly misunderstandings.', exampleVi: 'Diễn đạt lại giúp tránh những hiểu lầm tốn kém.' },
      ],
      patterns: [
        {
          en: 'So what you’re saying is [paraphrase], right?',
          vi: 'Vậy ý bạn là [diễn đạt lại], đúng không?',
        },
        {
          en: 'If I understand correctly, [summary]. Is that accurate?',
          vi: 'Nếu tôi hiểu đúng thì [tóm tắt]. Điều đó có chính xác không?',
        },
      ],
      pronunciation: [
        {
          sound: 'in other words /ɪn ˈʌð.ɚ wɝːdz/',
          ipa: '/ɪn ˈʌð.ɚ wɝːdz/',
          tip: { vi: 'Nối "in-other", giữ rõ âm /ð/ và âm cuối /dz/ ở "words".', en: 'Link "in-other" and keep /ð/ and the final /dz/ in "words".' },
          example: 'in other words · misunderstanding',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'We want the homepage to feel calmer, with fewer pop-ups and larger text on mobile.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Got it. So what you’re saying is you’d like a cleaner layout with better mobile readability, right?' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Yes, exactly! And we also need the contact form at the top.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'If I understand correctly, the form should appear before the reviews section. Is that accurate?' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Linh tóm tắt lại yêu cầu thiết kế của khách hàng.', en: 'Listen to how Linh paraphrases the client’s design requests.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'If I understand correctly, you want a cleaner layout with the contact form near the top. Is that right?',
      voicePromptVi: 'Nếu tôi hiểu đúng thì bạn muốn bố cục gọn hơn với biểu mẫu liên hệ ở gần đầu trang. Đúng vậy không?',
      nextDayTeaser: { vi: 'Ngày 3: Tự sửa & diễn đạt lại ý của chính mình khi thấy người nghe chưa hiểu!', en: 'Day 3: Self-correcting & rephrasing your own point!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w105d2-q1',
            question: { vi: 'Khách hàng muốn trang chủ trông thế nào?', en: 'How does the client want the homepage to feel?' },
            options: ['More colorful', 'Calmer with fewer pop-ups and larger mobile text', 'Shorter with no images'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng muốn trang chủ dịu mắt hơn, ít pop-up và chữ lớn hơn trên điện thoại.', en: 'Calmer, with fewer pop-ups and larger text on mobile.' },
          },
          {
            id: 'w105d2-q2',
            question: { vi: 'Linh diễn đạt lại yêu cầu đó bằng cụm từ nào?', en: 'Which phrase does Linh use to paraphrase?' },
            options: ['Let me put it another way', 'So what you’re saying is…', 'By contrast…'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "So what you’re saying is you’d like a cleaner layout…"', en: 'She uses "So what you’re saying is…".' },
          },
          {
            id: 'w105d2-q3',
            question: { vi: 'Khách hàng muốn đặt biểu mẫu liên hệ ở đâu?', en: 'Where does the client want the contact form?' },
            options: ['In the footer', 'At the top (before the reviews section)', 'On a separate page'],
            correctIndex: 1,
            explanation: { vi: 'Linh xác nhận: "the form should appear before the reviews section."', en: 'At the top, before the reviews section.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'self-correcting-and-rephrasing',
      title: { vi: 'Tự diễn đạt lại ý mình: Let me put it another way', en: 'Rephrasing Yourself: Let Me Put It Another Way' },
      subtitle: { vi: 'Let me put it another way, What I mean is…, Actually…', en: 'Explain your point more clearly when someone looks puzzled' },
      goal: {
        vi: 'Biết cách tự sửa câu nói hoặc đổi cách diễn đạt đơn giản hơn khi thấy người nghe hơi bối rối.',
        en: 'Smoothly rephrase or self-correct when your listener looks confused.',
      },
      intro: {
        vi: 'Đôi khi chính bạn nhận ra mình vừa diễn đạt hơi vòng vo. Thay vì im lặng, hãy mỉm cười và nói: "Let me put it another way" (Để tôi nói cách khác dễ hiểu hơn) hoặc "What I mean is…".',
        en: 'Sometimes you realize you explained something awkwardly. Instead of freezing, smile and say "Let me put it another way" or "What I mean is…".',
      },
      vocab: [
        { en: 'put it another way', ipa: '/pʊt ɪt əˈnʌð.ɚ weɪ/', vi: 'nói theo cách khác', example: 'Let me put it another way: we need fewer steps.', exampleVi: 'Để tôi nói theo cách khác: chúng ta cần ít bước hơn.' },
        { en: 'what I mean is', ipa: '/wʌt aɪ miːn ɪz/', vi: 'ý tôi là', example: 'What I mean is we should test with five users first.', exampleVi: 'Ý tôi là chúng ta nên thử với năm người dùng trước.' },
        { en: 'misspeak', ipa: '/ˌmɪsˈspiːk/', vi: 'nói nhầm, lỡ lời', example: 'Sorry, I misspoke—the meeting is at three, not two.', exampleVi: 'Xin lỗi, tôi nói nhầm—cuộc họp lúc 3 giờ, không phải 2 giờ.' },
        { en: 'simpler terms', ipa: '/ˈsɪm.plɚ tɝːmz/', vi: 'cách nói đơn giản hơn', example: 'In simpler terms, the plan saves twenty percent.', exampleVi: 'Nói đơn giản hơn thì kế hoạch này tiết kiệm 20 phần trăm.' },
      ],
      patterns: [
        {
          en: 'Let me put it another way: [simpler sentence].',
          vi: 'Để tôi diễn đạt theo cách khác: [câu đơn giản hơn].',
        },
        {
          en: 'Sorry, I misspoke—what I meant was [correction].',
          vi: 'Xin lỗi, tôi nói nhầm—ý tôi là [sửa lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'put it another way /pʊt ɪt əˈnʌð.ɚ weɪ/',
          ipa: '/pʊt ɪt əˈnʌð.ɚ weɪ/',
          tip: { vi: 'Nối mượt "put-it-another" với âm /t̬/ lướt nhẹ.', en: 'Link "put-it-another" smoothly with light flapped /t̬/ sounds.' },
          example: 'put it another way · simpler terms',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'You mentioned optimizing our funnel before Q3. That sounds broad.' },
        { speaker: 'B', speakerLabel: 'Huy', text: 'Good catch—let me put it another way. What I mean is we should shorten our signup form from six fields to three.' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Ah, now that is crystal clear! And when would we start?' },
        { speaker: 'B', speakerLabel: 'Huy', text: 'On May 12th—oh, sorry, I misspoke! May 19th, the Monday after.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Huy đổi từ cách nói trừu tượng sang câu cụ thể dễ hiểu.', en: 'Listen to how Huy shifts from vague wording to a concrete example.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Let me put it another way: what I mean is we should shorten the signup form to three fields.',
      voicePromptVi: 'Để tôi nói theo cách khác: ý tôi là chúng ta nên rút gọn biểu mẫu đăng ký xuống còn ba mục.',
      nextDayTeaser: { vi: 'Ngày 4: Chốt & kiểm tra chéo thông tin trước khi cúp máy: "Just to double-check…"', en: 'Day 4: Confirming action items: "Just to double-check…"' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w105d3-q1',
            question: { vi: 'Vì sao quản lý thấy cụm "optimizing our funnel" hơi chung chung?', en: 'Why does the manager ask Huy to clarify?' },
            options: ['It sounds too broad', 'It is too expensive', 'It is too late'],
            correctIndex: 0,
            explanation: { vi: 'Quản lý nói: "That sounds broad."', en: 'It sounds broad.' },
          },
          {
            id: 'w105d3-q2',
            question: { vi: 'Khi diễn đạt lại, Huy muốn làm cụ thể điều gì?', en: 'When rephrasing, what specific action does Huy mean?' },
            options: ['Change the button color', 'Shorten the signup form from 6 fields to 3', 'Add a video'],
            correctIndex: 1,
            explanation: { vi: 'Huy nói: "we should shorten our signup form from six fields to three."', en: 'Shorten the signup form from six fields to three.' },
          },
          {
            id: 'w105d3-q3',
            question: { vi: 'Huy tự sửa ngày bắt đầu từ 12/5 sang ngày nào?', en: 'What date does Huy self-correct to?' },
            options: ['May 15th', 'May 19th', 'May 22nd'],
            correctIndex: 1,
            explanation: { vi: 'Huy sửa lại: "sorry, I misspoke! May 19th, the Monday after."', en: 'May 19th.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'confirming-action-items-details',
      title: { vi: 'Xác nhận lại chi tiết & đầu việc: Just to double-check', en: 'Confirming Action Items & Details' },
      subtitle: { vi: 'Just to double-check…, To make sure I got that right…', en: 'Verify dates, numbers, and next steps before ending' },
      goal: {
        vi: 'Tạo thói quen kiểm tra lại ngày giờ, con số và người phụ trách trước khi kết thúc cuộc gọi.',
        en: 'Verify dates, numbers, and ownership cleanly before ending a call.',
      },
      intro: {
        vi: '30 giây cuối cuộc họp là lúc quan trọng nhất để chốt lại ai làm gì và khi nào. Hãy dùng "Just to double-check…" và "To make sure I got that right…" nhé!',
        en: 'The last 30 seconds of a call lock in who does what and when. Use "Just to double-check…" and "To make sure I got that right…".',
      },
      vocab: [
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại cho chắc', example: 'Just to double-check, are we meeting at Room 204?', exampleVi: 'Kiểm tra lại cho chắc nhé, mình họp ở phòng 204 đúng không?' },
        { en: 'action item', ipa: '/ˈæk.ʃən ˌaɪ.t̬əm/', vi: 'đầu việc cần làm', example: 'Let us review the three action items from today.', exampleVi: 'Hãy rà soát lại ba đầu việc cần làm hôm nay.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'theo dõi tiếp, gửi cập nhật sau', example: 'I will follow up with a short summary email.', exampleVi: 'Tôi sẽ gửi một email tóm tắt ngắn ngay sau đây.' },
        { en: 'lock in', ipa: '/lɑːk ɪn/', vi: 'chốt cứng (lịch/giá)', example: 'Let us lock in Thursday at ten a.m.', exampleVi: 'Hãy chốt cứng lịch thứ Năm lúc 10 giờ sáng nhé.' },
      ],
      patterns: [
        {
          en: 'Just to double-check, [date / time / detail], right?',
          vi: 'Kiểm tra lại cho chắc nhé, [ngày / giờ / chi tiết], đúng không?',
        },
        {
          en: 'To make sure I got that right, I’ll [task 1] and you’ll [task 2].',
          vi: 'Để chắc chắn tôi hiểu đúng thì tôi sẽ [việc 1] còn bạn sẽ [việc 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'double-check /ˌdʌb.əlˈtʃek/',
          ipa: '/ˌdʌb.əlˈtʃek/',
          tip: { vi: 'Nhấn mạnh vào "-CHECK", đọc nhanh gọn "double".', en: 'Stress "-CHECK" and keep "double" quick.' },
          example: 'double-check · lock in · follow up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sara', text: 'Great talk today! Before we hang up, let us lock in the next steps.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Sure. To make sure I got that right, I will send the updated budget by Wednesday noon, and you will share it with finance.' },
        { speaker: 'A', speakerLabel: 'Sara', text: 'Yes! And just to double-check, is our next sync on Friday at 2 p.m.?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Correct—Friday at 2 p.m. I will follow up with a calendar invite right now.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Sara và Minh chốt đầu việc cuối cuộc gọi.', en: 'Listen to Sara and Minh confirming next steps at the end of a call.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Just to double-check, I will send the draft on Wednesday, and we will lock in Friday at two for our next call.',
      voicePromptVi: 'Kiểm tra lại cho chắc nhé, tôi sẽ gửi bản nháp vào thứ Tư, và mình chốt thứ Sáu lúc 2 giờ cho cuộc gọi tiếp theo.',
      nextDayTeaser: { vi: 'Ngày 5: Xử lý trọn vẹn một cuộc gọi nói nhanh hoặc thiếu thông tin!', en: 'Day 5: Handling fast or unclear calls smoothly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w105d4-q1',
            question: { vi: 'Minh sẽ gửi bảng ngân sách cập nhật khi nào?', en: 'When will Minh send the updated budget?' },
            options: ['Tuesday morning', 'Wednesday noon', 'Friday at 2 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "I will send the updated budget by Wednesday noon".', en: 'By Wednesday noon.' },
          },
          {
            id: 'w105d4-q2',
            question: { vi: 'Sara sẽ làm gì với bảng ngân sách đó?', en: 'What will Sara do with it?' },
            options: ['Share it with finance', 'Print it out', 'Send it to the client'],
            correctIndex: 0,
            explanation: { vi: 'Minh xác nhận: "and you will share it with finance."', en: 'Share it with finance.' },
          },
          {
            id: 'w105d4-q3',
            question: { vi: 'Cuộc họp tiếp theo được chốt vào lúc nào?', en: 'When is their next sync locked in?' },
            options: ['Thursday at 2 p.m.', 'Friday at 2 p.m.', 'Monday at 10 a.m.'],
            correctIndex: 1,
            explanation: { vi: 'Họ chốt: "Friday at 2 p.m."', en: 'Friday at 2 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'handling-fast-unclear-calls',
      title: { vi: 'Xử lý cuộc gọi nhanh: Hỏi lại → Diễn đạt lại → Chốt', en: 'Handling Fast Calls: Ask → Paraphrase → Confirm' },
      subtitle: { vi: 'Quy trình 3 bước để không bao giờ bỏ sót thông tin quan trọng', en: 'A 3-step safety net for fast conversations' },
      goal: {
        vi: 'Phối hợp nhịp nhàng cả 3 bước: hỏi lại phần chưa rõ, diễn đạt lại để xác nhận và chốt đầu việc.',
        en: 'Combine clarifying, paraphrasing, and confirming action items in one smooth flow.',
      },
      intro: {
        vi: 'Dù người nói bên kia có nói nhanh hay dùng nhiều từ chuyên ngành, chỉ cần nhớ 3 bước hôm nay là bạn luôn làm chủ được cuộc gọi.',
        en: 'Even when someone speaks fast or uses jargon, these 3 steps keep you in full control of the call.',
      },
      vocab: [
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'tóm tắt nhanh lại', example: 'Let me do a quick recap before we finish.', exampleVi: 'Để tôi tóm tắt nhanh lại trước khi kết thúc nhé.' },
        { en: 'spell that', ipa: '/spel ðæt/', vi: 'đánh vần từ đó', example: 'Could you spell that street name for me?', exampleVi: 'Bạn đánh vần tên đường đó giúp tôi được không?' },
      ],
      patterns: [
        {
          en: 'Could you clarify [term]? … So what you’re saying is [paraphrase]. … Just to double-check, [next step].',
          vi: 'Bạn làm rõ [thuật ngữ] được không? … Vậy ý bạn là [diễn đạt lại]. … Kiểm tra lại cho chắc, [bước tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'recap /ˈriː.kæp/',
          ipa: '/ˈriː.kæp/',
          tip: { vi: 'Nhấn âm đầu "REE-", giữ rõ âm /p/ cuối.', en: 'Stress "REE-" and finish cleanly on /p/.' },
          example: 'quick recap · spell that',
        },
      ],
      audioLines: [
        'Sorry, I didn’t quite catch the confirmation code—could you repeat the last three digits?',
        'Got it! Let me put it another way to be sure: you want delivery on Thursday morning, not afternoon.',
        'Just to double-check, I will email a quick recap right after this call.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu cho 3 bước xử lý cuộc gọi nhanh.', en: 'Listen to the 3 lines covering the 3-step call safety net.' },
        { vi: 'Thu âm một đoạn tóm tắt ngắn xác nhận lịch hẹn bác sĩ hoặc giao hàng.', en: 'Record a short recap confirming an appointment or delivery.' },
      ],
      voicePromptEn: 'Let me do a quick recap. If I understand correctly, delivery is Thursday morning, and I will double-check the address by email.',
      voicePromptVi: 'Để tôi tóm tắt nhanh nhé. Nếu tôi hiểu đúng thì giao hàng vào sáng thứ Năm, và tôi sẽ kiểm tra lại địa chỉ qua email.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao hỏi lại & diễn đạt lại!', en: 'Day 6: Speed Drill on clarifying & paraphrasing!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-clarifying',
      title: { vi: 'Phản xạ nhanh: Hỏi lại & Xác nhận thông tin', en: 'Speed Drill: Clarifying & Paraphrasing' },
      subtitle: { vi: 'Could you clarify…, So what you’re saying is…, Just to double-check…', en: 'Respond smoothly when you miss a detail' },
      goal: {
        vi: 'Phản xạ tự nhiên để làm rõ, tóm tắt hoặc tự sửa lời nói trong 5 giây.',
        en: 'React naturally in 5 seconds to clarify, paraphrase, or self-correct.',
      },
      intro: {
        vi: 'Đừng ngại ngùng khi chưa nghe rõ! Hãy luyện 5 tình huống tốc độ cao dưới đây để bật ngay câu hỏi lịch sự.',
        en: 'Never freeze when you miss a detail! Drill these 5 quick prompts so polite clarification becomes second nature.',
      },
      vocab: [
        { en: 'slow down', ipa: '/sloʊ daʊn/', vi: 'nói chậm lại một chút', example: 'Could you slow down just a bit? I am taking notes.', exampleVi: 'Bạn nói chậm lại chút được không? Tôi đang ghi chú.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'hiểu thống nhất với nhau', example: 'Great, now we are on the same page.', exampleVi: 'Tuyệt, giờ chúng ta đã hiểu thống nhất rồi.' },
      ],
      patterns: [
        {
          en: 'Could you slow down a bit? Just to double-check, [detail].',
          vi: 'Bạn nói chậm lại chút được không? Kiểm tra lại cho chắc, [chi tiết].',
        },
      ],
      pronunciation: [
        {
          sound: 'slow down /sloʊ daʊn/',
          ipa: '/sloʊ daʊn/',
          tip: { vi: 'Giữ nguyên âm đôi /oʊ/ ở "slow" và /aʊ/ ở "down".', en: 'Keep both diphthongs clear: /oʊ/ in "slow" and /aʊ/ in "down".' },
          example: 'slow down · quick recap',
        },
      ],
      audioLines: [
        'Sorry, I didn’t quite catch that—could you repeat the email address?',
        'In other words, we are keeping the original budget.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ làm rõ & xác nhận.', en: 'Complete all 5 clarifying speed drills.' },
        { vi: 'Giữ giọng điệu bình tĩnh, thân thiện.', en: 'Keep your tone calm and friendly.' },
      ],
      voicePromptEn: 'Sorry, could you slow down a bit? Just to double-check, is the code 4-8-2?',
      voicePromptVi: 'Xin lỗi, bạn nói chậm lại chút được không? Kiểm tra lại cho chắc, mã số là 4-8-2 đúng không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai cuộc gọi thống nhất yêu cầu với khách hàng Clara!', en: 'Day 7: Role-play an alignment call with Clara!' },
      speedDrill: [
        {
          id: 'w105-sd1',
          questionEn: 'The audio broke up and you missed the meeting room number. Ask politely.',
          questionVi: 'Âm thanh chập chờn và bạn lỡ mất số phòng họp. Hỏi lại lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry, you broke up for a second—I didn’t quite catch the room number.',
          hintVi: 'Dùng "Sorry, you broke up…" hoặc "I didn’t quite catch…".',
        },
        {
          id: 'w105-sd2',
          questionEn: 'Someone used the phrase "quick turnaround." Ask what they mean.',
          questionVi: 'Ai đó dùng cụm "quick turnaround". Hỏi lại cho rõ ý.',
          responseSeconds: 5,
          modelAnswerEn: 'Could you clarify what you mean by "quick turnaround"—two days or next week?',
          hintVi: 'Dùng "Could you clarify what you mean by…?".',
        },
        {
          id: 'w105-sd3',
          questionEn: 'Confirm you understood: "We need fewer slides and bigger fonts."',
          questionVi: 'Diễn đạt lại để xác nhận: "Cần ít slide hơn và chữ to hơn."',
          responseSeconds: 5,
          modelAnswerEn: 'So what you’re saying is you want a shorter deck that is easier to read, right?',
          hintVi: 'Dùng "So what you’re saying is…".',
        },
        {
          id: 'w105-sd4',
          questionEn: 'You accidentally said "Tuesday" instead of "Thursday." Self-correct.',
          questionVi: 'Bạn lỡ nói nhầm "thứ Ba" thay vì "thứ Năm". Tự sửa lại.',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry, I misspoke—what I meant was Thursday afternoon, not Tuesday.',
          hintVi: 'Dùng "Sorry, I misspoke—what I meant was…".',
        },
        {
          id: 'w105-sd5',
          questionEn: 'End a call by confirming the final deadline.',
          questionVi: 'Kết thúc cuộc gọi bằng cách xác nhận lại hạn chót cuối cùng.',
          responseSeconds: 5,
          modelAnswerEn: 'Just to double-check, I’ll send the final version by Friday at five p.m., right?',
          hintVi: 'Dùng "Just to double-check…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-alignment-call-clara',
      title: { vi: 'Nhập vai: Cuộc gọi xác nhận yêu cầu cùng Clara', en: 'Role-Play: Client Alignment Call with Clara' },
      subtitle: { vi: 'Hỏi lại chi tiết mơ hồ, diễn đạt lại và chốt đầu việc', en: 'Clarify vague requests, paraphrase, and confirm next steps' },
      goal: {
        vi: 'Áp dụng trọn vẹn kỹ năng hỏi lại, diễn đạt lại, tự sửa và xác nhận thông tin trong một cuộc gọi.',
        en: 'Use clarifying, paraphrasing, self-correcting, and confirming smoothly in a live call.',
      },
      intro: {
        vi: 'Khách hàng Clara gọi điện rất nhanh để dặn vài thay đổi cho buổi sự kiện tuần sau, nhưng có chỗ hơi mơ hồ và âm thanh hơi nhỏ. Hãy hỏi lại thật khéo và chốt mọi chi tiết chuẩn xác!',
        en: 'Client Clara calls in a hurry with event updates, but a couple of details are vague. Clarify politely, paraphrase her requests, and lock in the action items!',
      },
      vocab: [
        { en: 'venue', ipa: '/ˈven.juː/', vi: 'địa điểm tổ chức', example: 'Let us confirm the venue address.', exampleVi: 'Hãy xác nhận lại địa chỉ địa điểm tổ chức.' },
        { en: 'headcount', ipa: '/ˈhed.kaʊnt/', vi: 'số lượng người tham dự', example: 'What is the final headcount for catering?', exampleVi: 'Số lượng người tham dự cuối cùng để đặt tiệc là bao nhiêu?' },
      ],
      patterns: [
        {
          en: 'Could you clarify [detail]? … If I understand correctly, [summary]. … Just to double-check, [action].',
          vi: 'Bạn làm rõ [chi tiết] được không? … Nếu tôi hiểu đúng thì [tóm tắt]. … Kiểm tra lại cho chắc, [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'venue /ˈven.juː/',
          ipa: '/ˈven.juː/',
          tip: { vi: 'Nhấn âm đầu "VEN-", đọc rõ âm /juː/ phía sau.', en: 'Stress "VEN-" and pronounce /juː/ clearly.' },
          example: 'venue · headcount',
        },
      ],
      audioLines: [
        'Sorry, I didn’t quite catch the updated headcount.',
        'So what you’re saying is we need extra seating near the entrance.',
        'Just to double-check, I will send a quick recap email right after this call.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hỏi lại và xác nhận cùng Clara.', en: 'Complete all 4 alignment turns with Clara.' },
        { vi: 'Kiểm tra kết quả với 3 tiêu chí B1.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'If I understand correctly, the final headcount is sixty, and I will send a quick recap email.',
      voicePromptVi: 'Nếu tôi hiểu đúng thì số lượng người tham dự cuối cùng là 60, và tôi sẽ gửi email tóm tắt nhanh.',
      nextDayTeaser: { vi: 'Tuần 106: Checkpoint 9 — Tổng ôn toàn bộ Tuần 97–105!', en: 'Week 106: Checkpoint 9 — Comprehensive Review of Weeks 97–105!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi nhanh với khách hàng Clara để thống nhất thông tin sự kiện tuần sau.', en: 'Fast alignment call with client Clara to confirm next week’s event details.' },
        partnerName: 'Clara',
        learnerRole: 'Điều phối viên (Event Coordinator)',
        lines: [
          { speaker: 'partner', en: 'Hi! Quick update for Tuesday’s event—we need a "lighter setup" at the venue, and our headcount jumped to around sixty-five.', vi: 'Chào bạn! Cập nhật nhanh cho sự kiện thứ Ba—bên mình cần "bố trí gọn nhẹ hơn" ở địa điểm, và số lượng người tăng lên khoảng 65.' },
          { speaker: 'learner', en: 'Got it! Could you clarify what you mean by a "lighter setup"? Also, sorry, I didn’t quite catch the exact headcount—was it fifty-five or sixty-five?', vi: 'Rõ rồi! Bạn có thể làm rõ ý bạn về "bố trí gọn nhẹ hơn" không? À xin lỗi, mình chưa nghe rõ số người—là 55 hay 65 vậy?', hint: { vi: 'Dùng "Could you clarify…" và "didn’t quite catch…".', en: 'Use "Could you clarify…" and "didn’t quite catch…".' } },
          { speaker: 'partner', en: 'Sixty-five! And by lighter setup, I mean no stage—just a standing mic and extra chairs near the entrance.', vi: '65 nhé! Còn bố trí gọn nhẹ là không cần sân khấu—chỉ cần micro đứng và thêm ghế gần lối vào.' },
          { speaker: 'learner', en: 'Ah, thank you! So what you’re saying is we should skip the stage and focus on open seating for sixty-five guests, right?', vi: 'À, cảm ơn bạn! Vậy ý bạn là mình bỏ sân khấu và tập trung vào chỗ ngồi mở cho 65 khách, đúng không?', hint: { vi: 'Dùng "So what you’re saying is…".', en: 'Use "So what you’re saying is…".' } },
          { speaker: 'partner', en: 'Exactly. Oh, and please send the floor plan by Monday—wait, I mean tomorrow afternoon so my team can check it.', vi: 'Chính xác. À, gửi sơ đồ mặt bằng trước thứ Hai—à không, chiều mai nhé để nhóm mình kiểm tra.' },
          { speaker: 'learner', en: 'If I understand correctly, you need the updated floor plan by tomorrow afternoon. Let me put it another way: I’ll send a simple one-page sketch by 4 p.m. tomorrow.', vi: 'Nếu mình hiểu đúng thì bạn cần sơ đồ cập nhật trước chiều mai. Để mình nói rõ hơn: mình sẽ gửi bản phác thảo một trang gọn gàng trước 4 giờ chiều mai.', hint: { vi: 'Dùng "If I understand correctly…" và "Let me put it another way".', en: 'Use "If I understand correctly…" and "Let me put it another way".' } },
          { speaker: 'partner', en: '4 p.m. tomorrow is perfect! Thanks for making that so easy.', vi: '4 giờ chiều mai hoàn hảo luôn! Cảm ơn bạn đã làm việc rất gọn nhé.' },
          { speaker: 'learner', en: 'Just to double-check, we are locked in for Tuesday at 9 a.m. I’ll follow up with a quick recap email right now.', vi: 'Kiểm tra lại cho chắc nhé, mình chốt thứ Ba lúc 9 giờ sáng. Mình sẽ gửi email tóm tắt nhanh ngay bây giờ.', hint: { vi: 'Dùng "Just to double-check…" và "recap / follow up".', en: 'Use "Just to double-check…" and "recap / follow up".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w105-c1', label: { vi: 'Hỏi lại đúng trọng tâm một cách lịch sự', en: 'Polite, targeted clarification' }, description: { vi: 'Dùng được "Could you clarify…" và "didn’t quite catch…".', en: 'Used "Could you clarify…" and "didn’t quite catch…".' }, maxPoints: 5 },
        { id: 'w105-c2', label: { vi: 'Diễn đạt lại để xác nhận hiểu đúng', en: 'Accurate paraphrasing' }, description: { vi: 'Dùng tự nhiên "So what you’re saying is…" / "If I understand correctly…".', en: 'Used "So what you’re saying is…" and "If I understand correctly…".' }, maxPoints: 5 },
        { id: 'w105-c3', label: { vi: 'Chốt chi tiết & đầu việc rõ ràng', en: 'Clear action-item confirmation' }, description: { vi: 'Kết thúc bằng "Just to double-check…" và "recap".', en: 'Closed with "Just to double-check…" and "recap".' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_106 = buildWeekLessons({
  weekNumber: 106,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 9 · Ôn tập Tuần 97–105',
  weekTitleEn: 'Checkpoint 9 · Weeks 97–105 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint9-opinions-and-counterarguments',
      title: { vi: 'Ôn tập 1: Trình bày quan điểm & Phản biện lịch sự', en: 'Review 1: Structured Opinions & Polite Pushback' },
      subtitle: { vi: 'Tuần 97–98: First of all, Furthermore, I see your point, While it’s true…', en: 'Combine structured stances with respectful counterarguments' },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn kỹ năng nêu quan điểm 4 bước và phản biện lịch sự.',
        en: 'Blend 4-step structured opinions with polite partial agreement and pushback.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 9! Hôm nay chúng ta ôn lại bộ đôi Tuần 97–98: trình bày quan điểm có cấu trúc và phản biện lịch sự mà vẫn giữ hòa khí.',
        en: 'Welcome to Checkpoint 9! Today we review Weeks 97–98: structuring clear opinions and pushing back politely without friction.',
      },
      vocab: [
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn', example: 'From my perspective, smaller classes help students speak more.', exampleVi: 'Theo góc nhìn của tôi, lớp nhỏ giúp học viên nói nhiều hơn.' },
        { en: 'to some extent', ipa: '/tuː sʌm ɪkˈstent/', vi: 'ở một mức độ nào đó', example: 'I agree to some extent, however cost still matters.', exampleVi: 'Tôi đồng ý ở một mức độ nào đó, tuy nhiên chi phí vẫn quan trọng.' },
        { en: 'furthermore', ipa: '/ˌfɝː.ðɚˈmɔːr/', vi: 'hơn nữa', example: 'Furthermore, teachers can give personal feedback.', exampleVi: 'Hơn nữa, giáo viên có thể góp ý riêng cho từng người.' },
        { en: 'all in all', ipa: '/ˌɔːl ɪn ˈɔːl/', vi: 'xét về mọi mặt', example: 'All in all, quality beats speed here.', exampleVi: 'Xét về mọi mặt, chất lượng quan trọng hơn tốc độ ở đây.' },
      ],
      patterns: [
        {
          en: 'From my perspective, [stance]. First of all, [point 1]. Furthermore, [point 2].',
          vi: 'Theo góc nhìn của tôi, [lập trường]. Trước hết, [ý 1]. Hơn nữa, [ý 2].',
        },
        {
          en: 'While it is true that [concession], have we considered [counterpoint]?',
          vi: 'Mặc dù đúng là [nhượng bộ], chúng ta đã cân nhắc [ý phản biện] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective · furthermore',
          ipa: '/pɚˈspek.tɪv/ · /ˌfɝː.ðɚˈmɔːr/',
          tip: { vi: 'Nhấn đúng trọng âm "-SPEK-" và "-MORE", ngắt nhẹ sau từ nối.', en: 'Stress "-SPEK-" and "-MORE" cleanly with a brief pause after linkers.' },
          example: 'From my perspective · Furthermore',
        },
      ],
      audioLines: [
        'From my perspective, shorter daily study sessions work best. First of all, they fit busy schedules. Furthermore, your brain remembers more.',
        'I see your point about intensive weekend classes; however, have we considered burnout?',
        'All in all, steady daily practice is far more sustainable.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn tổng ôn Tuần 97–98 và chú ý nhịp ngắt câu.', en: 'Listen to the Week 97–98 review lines and note phrasing.' },
        { vi: 'Thu âm 2 câu: 1 câu nêu quan điểm có từ nối, 1 câu phản biện lịch sự.', en: 'Record 2 sentences: one structured opinion and one polite counterargument.' },
      ],
      voicePromptEn: 'I see your point about weekend workshops; however, short daily practice is far more sustainable overall.',
      voicePromptVi: 'Tôi hiểu ý bạn về các buổi học cuối tuần; tuy nhiên, nhìn chung luyện tập ngắn hằng ngày bền vững hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập so sánh ưu nhược điểm, đề xuất giải pháp & đàm phán (Tuần 99–101)!', en: 'Day 2: Reviewing comparisons, solutions, and negotiation (Weeks 99–101)!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint9-comparisons-solutions-negotiation',
      title: { vi: 'Ôn tập 2: So sánh, Giải pháp & Đàm phán (Tuần 99–101)', en: 'Review 2: Comparisons, Solutions & Negotiation' },
      subtitle: { vi: 'whereas, trade-off, root cause, one solution, meet halfway', en: 'Evaluate options, pitch fixes, and negotiate win-win terms' },
      goal: {
        vi: 'Nghe hiểu cuộc thảo luận tổng hợp cả so sánh, đề xuất giải pháp và thương lượng nhẹ nhàng.',
        en: 'Follow a workplace discussion combining comparisons, solutions, and negotiation.',
      },
      intro: {
        vi: 'Hôm nay chúng ta nối 3 tuần giữa chặng lại với nhau: đánh giá ưu nhược điểm (Tuần 99), đề xuất giải pháp (Tuần 100) và thương lượng đôi bên cùng có lợi (Tuần 101).',
        en: 'Today connects Weeks 99–101: weighing trade-offs, pitching practical fixes, and negotiating a win-win compromise.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'There is a trade-off between speed and cost.', exampleVi: 'Có sự đánh đổi giữa tốc độ và chi phí.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'điểm nghẽn', example: 'Manual data entry is our main bottleneck.', exampleVi: 'Nhập liệu thủ công là điểm nghẽn chính của chúng ta.' },
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'gặp nhau ở điểm giữa', example: 'Could we meet halfway on the timeline?', exampleVi: 'Mình có thể gặp nhau ở điểm giữa về thời hạn không?' },
      ],
      patterns: [
        {
          en: 'Compared to [A], [B] is [far/slightly] [adj]. One solution would be to [fix], so could we meet halfway?',
          vi: 'So với [A], [B] [hơn nhiều/hơi] [tính từ]. Một giải pháp là [cách sửa], vậy mình gặp nhau ở điểm giữa nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck · halfway',
          ipa: '/ˈbɑː.t̬əl.nek/ · /ˌhæfˈweɪ/',
          tip: { vi: 'Nhớ âm /l/ câm trong "halfway" và âm /t̬/ lướt trong "bottleneck".', en: 'Keep "l" silent in "halfway" and flap the /t/ lightly in "bottleneck".' },
          example: 'bottleneck · meet halfway · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Our vendor raised their rush-delivery fee, whereas the standard plan takes five days.' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'There is a clear trade-off there. One solution would be to place orders two days earlier to avoid the bottleneck.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Good idea! And what if we ask the vendor to meet halfway on urgent orders?' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'Yes! Think of it this way: steady early orders guarantee them business in exchange for a fair rush rate.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng hợp kỹ năng Tuần 99–101.', en: 'Listen to the dialogue blending Weeks 99–101.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Compared to rush shipping, ordering two days earlier is far cheaper. One solution would be to automate weekly reminders.',
      voicePromptVi: 'So với giao hàng hỏa tốc, đặt sớm hai ngày rẻ hơn nhiều. Một giải pháp là tự động hóa lời nhắc hằng tuần.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Điều kiện loại 2 & Ước muốn (Tuần 102–103)!', en: 'Day 3: Reviewing Second Conditional & Wishes (Weeks 102–103)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w106d2-q1',
            question: { vi: 'Gói giao hàng tiêu chuẩn mất bao lâu?', en: 'How long does the standard delivery plan take?' },
            options: ['Two days', 'Five days', 'One week'],
            correctIndex: 1,
            explanation: { vi: 'David nói: "whereas the standard plan takes five days."', en: 'Five days.' },
          },
          {
            id: 'w106d2-q2',
            question: { vi: 'Lan đề xuất giải pháp gì để tránh điểm nghẽn?', en: 'What solution does Lan propose to avoid the bottleneck?' },
            options: ['Switch vendors', 'Place orders two days earlier', 'Pay the rush fee'],
            correctIndex: 1,
            explanation: { vi: 'Lan gợi ý: "One solution would be to place orders two days earlier".', en: 'Place orders two days earlier.' },
          },
          {
            id: 'w106d2-q3',
            question: { vi: 'Họ muốn đề nghị nhà cung cấp điều gì cho các đơn gấp?', en: 'What do they want to ask the vendor for urgent orders?' },
            options: ['Free shipping', 'A fair rush rate by meeting halfway', 'Weekend delivery'],
            correctIndex: 1,
            explanation: { vi: 'Họ muốn thương lượng gặp nhau ở điểm giữa để có mức phí hỏa tốc hợp lý.', en: 'Meet halfway for a fair rush rate.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint9-conditionals-and-wishes',
      title: { vi: 'Ôn tập 3: Điều kiện loại 2 & Ước muốn (Tuần 102–103)', en: 'Review 3: Second Conditional & Wishes' },
      subtitle: { vi: 'If I had…, I would… / If I were you… / I wish I could…', en: 'Use hypothetical and wish grammar accurately' },
      goal: {
        vi: 'Không bị nhầm thì khi nói về giả định và điều ước trong cùng một đoạn hội thoại.',
        en: 'Use accurate past-shift grammar for both hypotheticals and wishes in conversation.',
      },
      intro: {
        vi: 'Điểm chung của Tuần 102 và 103 là đều dùng động từ lùi thì (quá khứ đơn / were / could) để nói về điều không có thật ở hiện tại. Hãy cùng ôn lại qua đoạn hội thoại ngắn nhé!',
        en: 'Both Week 102 and Week 103 shift verbs back (past simple / were / could) to talk about unreal present situations. Let’s review them together!',
      },
      vocab: [
        { en: 'if I were you', ipa: '/ɪf aɪ wɝː juː/', vi: 'nếu tôi là bạn', example: 'If I were you, I’d take the morning flight.', exampleVi: 'Nếu là bạn, tôi sẽ đi chuyến bay sáng.' },
        { en: 'in your shoes', ipa: '/ɪn jʊr ʃuːz/', vi: 'ở vị trí của bạn', example: 'If I were in your shoes, I’d ask for help.', exampleVi: 'Nếu ở vị trí của bạn, tôi sẽ nhờ hỗ trợ.' },
        { en: 'if only', ipa: '/ɪf ˈoʊn.li/', vi: 'giá mà', example: 'If only I had a few more hours!', exampleVi: 'Giá mà tôi có thêm vài tiếng nữa!' },
      ],
      patterns: [
        {
          en: 'I wish I [had / could]…, because if I [past simple], I would [result].',
          vi: 'Ước gì tôi [có / có thể]…, vì nếu tôi [làm gì], tôi sẽ [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d /aɪd/ · could /kʊd/',
          ipa: '/aɪd/ · /kʊd/',
          tip: { vi: 'Giữ rõ âm /d/ cuối ở "I’d" và "could".', en: 'Keep the final /d/ clear in "I’d" and "could".' },
          example: 'I’d take · I wish I could',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'I wish I lived closer to the beach! If I had a place near the coast, I would go swimming every morning.' },
        { speaker: 'B', speakerLabel: 'Emma', text: 'That sounds lovely. I wish I could work remotely full-time so I could travel more.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'If I were you, I’d ask your manager for just two remote weeks in the summer.' },
        { speaker: 'B', speakerLabel: 'Emma', text: 'You know what? If only I had thought of that earlier—I’ll ask next Monday!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại kết hợp điều kiện loại 2 và câu ước.', en: 'Listen to the dialogue blending Second Conditionals and wishes.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'I wish I could travel more. If I had two remote weeks, I would work from the coast.',
      voicePromptVi: 'Ước gì tôi có thể đi du lịch nhiều hơn. Nếu có hai tuần làm từ xa, tôi sẽ làm việc ở vùng biển.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Suy đoán & Xác nhận thông tin (Tuần 104–105)!', en: 'Day 4: Reviewing Deduction & Clarification (Weeks 104–105)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w106d3-q1',
            question: { vi: 'Minh sẽ làm gì nếu sống gần biển?', en: 'What would Minh do if he lived near the coast?' },
            options: ['Go surfing on weekends', 'Go swimming every morning', 'Open a café'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "I would go swimming every morning."', en: 'Go swimming every morning.' },
          },
          {
            id: 'w106d3-q2',
            question: { vi: 'Emma ước mình có thể làm gì?', en: 'What does Emma wish she could do?' },
            options: ['Retire early', 'Work remotely full-time', 'Buy a boat'],
            correctIndex: 1,
            explanation: { vi: 'Emma nói: "I wish I could work remotely full-time".', en: 'Work remotely full-time.' },
          },
          {
            id: 'w106d3-q3',
            question: { vi: 'Minh khuyên Emma xin điều gì?', en: 'What does Minh advise Emma to ask for?' },
            options: ['A raise', 'Two remote weeks in the summer', 'Fridays off'],
            correctIndex: 1,
            explanation: { vi: 'Minh khuyên: "ask your manager for just two remote weeks in the summer."', en: 'Two remote weeks in the summer.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint9-deduction-and-clarifying',
      title: { vi: 'Ôn tập 4: Suy đoán & Xác nhận thông tin (Tuần 104–105)', en: 'Review 4: Deduction & Clarification' },
      subtitle: { vi: 'must be, might be, can’t be, Could you clarify…, So what you’re saying is…', en: 'Verify clues and confirm details without misunderstandings' },
      goal: {
        vi: 'Phối hợp suy đoán logic với kỹ năng hỏi lại và diễn đạt lại để xác nhận thông tin.',
        en: 'Combine logical deductions with clarifying and paraphrasing to confirm details.',
      },
      intro: {
        vi: 'Hôm nay là mảnh ghép ôn tập cuối cùng trước bài tổng hợp: suy đoán dựa trên dấu hiệu (Tuần 104) và hỏi lại/xác nhận rõ ràng (Tuần 105).',
        en: 'Today covers the final review pair: clue-based deduction (Week 104) and clear confirmation (Week 105).',
      },
      vocab: [
        { en: 'judging by', ipa: '/ˈdʒʌdʒ.ɪŋ baɪ/', vi: 'nhìn vào, xét theo', example: 'Judging by the note, they must be upstairs.', exampleVi: 'Nhìn tờ giấy nhắn thì chắc hẳn họ đang ở tầng trên.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Could you clarify which room we are using?', exampleVi: 'Bạn làm rõ giúp mình dùng phòng nào không?' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại cho chắc', example: 'Just to double-check, is the call at three?', exampleVi: 'Kiểm tra lại cho chắc nhé, cuộc gọi lúc 3 giờ đúng không?' },
      ],
      patterns: [
        {
          en: 'Judging by [clue], [guess]. Just to double-check, [confirmation question]?',
          vi: 'Xét theo [dấu hiệu], [suy đoán]. Kiểm tra lại cho chắc, [câu hỏi xác nhận]?',
        },
      ],
      pronunciation: [
        {
          sound: 'judging by · double-check',
          ipa: '/ˈdʒʌdʒ.ɪŋ baɪ/ · /ˌdʌb.əlˈtʃek/',
          tip: { vi: 'Giữ rõ âm /dʒ/ trong "judging" và nhấn "-CHECK" trong "double-check".', en: 'Keep /dʒ/ crisp in "judging" and stress "-CHECK" in "double-check".' },
          example: 'judging by · double-check',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Noah', text: 'The main entrance is blocked off today! Our client can’t be coming through that door.' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'Judging by the orange cones, they must be repaving the driveway. She might be waiting at the side gate.' },
        { speaker: 'A', speakerLabel: 'Noah', text: 'I’ll call her. Sorry, the street noise is loud—did you say the east side gate or the west one?' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'The east gate! So what you’re telling her is to walk past the café to the blue door. Just to double-check, do you have her number?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại kết hợp suy đoán và xác nhận thông tin.', en: 'Listen to the dialogue blending deduction and clarification.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Judging by the cones, they must be repaving the road. Just to double-check, should we meet at the east gate?',
      voicePromptVi: 'Nhìn mấy cọc tiêu thì chắc hẳn họ đang trải lại mặt đường. Kiểm tra lại cho chắc nhé, mình gặp nhau ở cổng đông đúng không?',
      nextDayTeaser: { vi: 'Ngày 5: Thử thách nói B1 tổng hợp — Ghép 4+ kỹ năng trong một lượt!', en: 'Day 5: Integrated B1 Speaking Challenge!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w106d4-q1',
            question: { vi: 'Trang đoán người ta đang làm gì ở lối vào chính?', en: 'What does Trang deduce is happening at the main entrance?' },
            options: ['A street market', 'They must be repaving the driveway', 'A delivery truck broke down'],
            correctIndex: 1,
            explanation: { vi: 'Trang nói: "they must be repaving the driveway."', en: 'They must be repaving the driveway.' },
          },
          {
            id: 'w106d4-q2',
            question: { vi: 'Trang đoán khách hàng có thể đang đợi ở đâu?', en: 'Where does Trang guess the client might be waiting?' },
            options: ['At the east side gate', 'In the parking garage', 'Across the street'],
            correctIndex: 0,
            explanation: { vi: 'Trang xác nhận: "The east gate!"', en: 'At the east side gate.' },
          },
          {
            id: 'w106d4-q3',
            question: { vi: 'Noah cần làm rõ điều gì vì tiếng ồn ngoài đường?', en: 'What does Noah ask Trang to clarify?' },
            options: ['The client’s name', 'Whether it is the east or west side gate', 'The meeting time'],
            correctIndex: 1,
            explanation: { vi: 'Noah hỏi: "did you say the east side gate or the west one?"', en: 'East or west side gate.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint9-integrated-speaking',
      title: { vi: 'Thử thách tổng hợp B1: Nói liền mạch 60 giây', en: 'Integrated B1 Challenge: 60-Second Flow' },
      subtitle: { vi: 'Quan điểm + So sánh + Giải pháp + Giả định', en: 'Weave multiple Module 2 skills into one smooth response' },
      goal: {
        vi: 'Trình bày một câu trả lời dài 45–60 giây kết hợp ít nhất 4 kỹ năng của Module 2.',
        en: 'Deliver a 45–60 second response weaving together at least 4 Module 2 skills.',
      },
      intro: {
        vi: 'Đã đến lúc kiểm tra sức bền nói tiếng Anh B1 của bạn! Hãy nghe bài mẫu 5 câu dưới đây kết hợp quan điểm, so sánh, giải pháp và giả định, rồi tự thu âm phiên bản của bạn.',
        en: 'Time to test your B1 speaking stamina! Listen to the 5-line model combining opinion, comparison, solution, and hypothetical, then record your own version.',
      },
      vocab: [
        { en: 'on balance', ipa: '/ɑːn ˈbæl.əns/', vi: 'cân nhắc mọi mặt thì', example: 'On balance, hybrid learning fits working adults best.', exampleVi: 'Cân nhắc mọi mặt thì học kết hợp phù hợp nhất với người đi làm.' },
        { en: 'realistic', ipa: '/ˌriː.əˈlɪs.tɪk/', vi: 'thực tế', example: 'Two live sessions a week is a realistic target.', exampleVi: 'Hai buổi trực tiếp mỗi tuần là mục tiêu thực tế.' },
      ],
      patterns: [
        {
          en: 'From my perspective, [stance]. Compared to [A], [B] is [far more…]. One solution would be to [fix]. If we [past], we could [result].',
          vi: 'Theo góc nhìn của tôi, [lập trường]. So với [A], [B] [hơn nhiều…]. Một giải pháp là [cách sửa]. Nếu chúng ta [làm gì], chúng ta có thể [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'on balance /ɑːn ˈbæl.əns/',
          ipa: '/ɑːn ˈbæl.əns/',
          tip: { vi: 'Nhấn vào "BAL-", giữ âm /s/ cuối rõ.', en: 'Stress "BAL-" and finish cleanly on /s/.' },
          example: 'on balance · realistic',
        },
      ],
      audioLines: [
        'From my perspective, a four-day workweek is worth testing for creative teams.',
        'While it is true that some tasks take five days, focused four-day sprints are far more productive.',
        'One bottleneck is too many status meetings, so one solution would be to switch to written updates.',
        'If we tried a one-month pilot, we could measure output without taking big risks.',
        'On balance, I think the long-term benefits would outweigh the adjustment.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 60 giây và đếm các kỹ năng Tuần 97–105 được sử dụng.', en: 'Listen to the 60-second model and spot the Module 2 skills used.' },
        { vi: 'Thu âm bài nói của bạn về chủ đề cải thiện giao thông hoặc học ngoại ngữ.', en: 'Record your own 45–60 second talk on improving transit or language learning.' },
      ],
      voicePromptEn: 'From my perspective, daily speaking practice works best. While it is true that grammar matters, real conversation builds confidence far faster.',
      voicePromptVi: 'Theo góc nhìn của tôi, luyện nói hằng ngày hiệu quả nhất. Mặc dù đúng là ngữ pháp quan trọng, giao tiếp thực tế xây dựng sự tự tin nhanh hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint 9 Speed Drill — Tổng kiểm tra phản xạ 6 giây!', en: 'Day 6: Checkpoint 9 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint9-speed-drill',
      title: { vi: 'Checkpoint 9 · Phản xạ tổng hợp Module 2', en: 'Checkpoint 9 · Module 2 Speed Drill' },
      subtitle: { vi: '6 câu hỏi quét sạch toàn bộ Tuần 97–105', en: 'Rapid-fire check across all 9 weeks of Module 2' },
      goal: {
        vi: 'Phản xạ trôi chảy mọi cấu trúc trọng tâm của Module 2 trong 5–6 giây.',
        en: 'Respond fluently across all core Module 2 structures in 5–6 seconds.',
      },
      intro: {
        vi: 'Bài luyện tốc độ hôm nay sẽ nhảy qua từng kỹ năng từ Tuần 97 đến Tuần 105. Giữ hơi thở đều, tự tin và bật ngay mẫu câu chuẩn!',
        en: 'Today’s drill jumps across Weeks 97–105. Stay calm, breathe steady, and fire off each pattern cleanly!',
      },
      vocab: [
        { en: 'summarize', ipa: '/ˈsʌm.ə.raɪz/', vi: 'tóm tắt', example: 'Let me summarize our main agreement.', exampleVi: 'Hãy để tôi tóm tắt thỏa thuận chính của chúng ta.' },
      ],
      patterns: [
        {
          en: 'From my perspective… / While it’s true… / If I were you… / Must be… / Just to double-check…',
          vi: 'Theo góc nhìn của tôi… / Mặc dù đúng là… / Nếu là bạn… / Chắc hẳn là… / Kiểm tra lại cho chắc…',
        },
      ],
      pronunciation: [
        {
          sound: 'summarize /ˈsʌm.ə.raɪz/',
          ipa: '/ˈsʌm.ə.raɪz/',
          tip: { vi: 'Nhấn âm đầu "SUM-", kết thúc bằng /-raɪz/.', en: 'Stress "SUM-" and finish on /-raɪz/.' },
          example: 'summarize · perspective',
        },
      ],
      audioLines: [
        'From my perspective, clear habits beat motivation.',
        'Just to double-check, are we meeting at three p.m.?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 6 câu phản xạ tổng ôn Module 2.', en: 'Complete all 6 Module 2 review speed drills.' },
        { vi: 'Ghi chú lại mẫu câu nào bạn còn ngập ngừng để ôn thêm.', en: 'Note any pattern where you hesitated for quick review.' },
      ],
      voicePromptEn: 'While it is true that mistakes happen, paraphrasing helps prevent misunderstandings.',
      voicePromptVi: 'Mặc dù đúng là sai sót có thể xảy ra, việc diễn đạt lại giúp tránh hiểu lầm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng kết Checkpoint 9 cùng quản lý Maya!', en: 'Day 7: Checkpoint 9 Capstone Role-Play with Maya!' },
      speedDrill: [
        {
          id: 'w106-sd1',
          questionEn: '(W97) State an opinion with "From my perspective" and "First of all".',
          questionVi: '(W97) Nêu quan điểm với "From my perspective" và "First of all".',
          responseSeconds: 6,
          modelAnswerEn: 'From my perspective, reading daily helps a lot. First of all, it builds natural vocabulary.',
          hintVi: 'Mở đầu bằng "From my perspective…" + "First of all…".',
        },
        {
          id: 'w106-sd2',
          questionEn: '(W98) Push back politely on "Longer meetings always produce better ideas."',
          questionVi: '(W98) Phản biện lịch sự câu "Họp càng dài ý tưởng càng hay."',
          responseSeconds: 6,
          modelAnswerEn: 'I see your point; however, shorter focused meetings are often far more productive.',
          hintVi: 'Dùng "I see your point; however…".',
        },
        {
          id: 'w106-sd3',
          questionEn: '(W99–100) Compare two tools and propose a fix for a slow workflow.',
          questionVi: '(W99–100) So sánh hai công cụ và đề xuất giải pháp cho quy trình chậm.',
          responseSeconds: 6,
          modelAnswerEn: 'Tool A is slightly pricier, whereas Tool B is slow. One solution would be to pilot Tool A.',
          hintVi: 'Dùng "whereas" và "One solution would be to…".',
        },
        {
          id: 'w106-sd4',
          questionEn: '(W101) Ask to adjust a Friday deadline politely.',
          questionVi: '(W101) Thương lượng dời hạn thứ Sáu một cách lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Would you be open to meeting halfway—partial draft Friday and final files Monday?',
          hintVi: 'Dùng "Would you be open to…" hoặc "meet halfway".',
        },
        {
          id: 'w106-sd5',
          questionEn: '(W102–103) Give advice with "If I were you" or share a wish with "I wish I could".',
          questionVi: '(W102–103) Khuyên với "If I were you" hoặc ước với "I wish I could".',
          responseSeconds: 5,
          modelAnswerEn: 'If I were you, I’d negotiate a trial month first.',
          hintVi: 'Dùng thì quá khứ sau "If / wish".',
        },
        {
          id: 'w106-sd6',
          questionEn: '(W104–105) Deduce why a coworker isn’t answering, then confirm a time.',
          questionVi: '(W104–105) Đoán vì sao đồng nghiệp chưa trả lời, rồi xác nhận giờ hẹn.',
          responseSeconds: 6,
          modelAnswerEn: 'She might be in a call. Just to double-check, is our sync still at four?',
          hintVi: 'Dùng "might be…" và "Just to double-check…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint9-capstone-roleplay',
      title: { vi: 'Checkpoint 9 · Nhập vai tổng kết cùng Maya', en: 'Checkpoint 9 · Capstone Role-Play with Maya' },
      subtitle: { vi: 'Họp giải quyết vấn đề dự án, thương lượng lịch & xác nhận lại', en: 'Navigate a full B1 project meeting from opinion to confirmation' },
      goal: {
        vi: 'Vượt qua bài kiểm tra thực chiến cuối Module 2: kết hợp quan điểm, phản biện, giải pháp, giả định và xác nhận thông tin.',
        en: 'Pass the Module 2 capstone conversation combining opinion, pushback, solution, hypothetical, and confirmation.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi đến ngày cuối của Checkpoint 9! Trong cuộc họp với quản lý Maya hôm nay, bạn sẽ cần vận dụng linh hoạt toàn bộ kỹ năng Tuần 97–105 để xử lý sự cố trễ tiến độ và chốt kế hoạch mới.',
        en: 'Congratulations on reaching the Checkpoint 9 capstone! In this meeting with manager Maya, blend your Weeks 97–105 skills to address a schedule delay and lock in a smart plan.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'We can hit the first milestone by Wednesday.', exampleVi: 'Chúng ta có thể đạt cột mốc đầu tiên trước thứ Tư.' },
        { en: 'aligned', ipa: '/əˈlaɪnd/', vi: 'thống nhất, đồng bộ', example: 'Great, now the whole team is aligned.', exampleVi: 'Tuyệt, giờ cả nhóm đã thống nhất rồi.' },
      ],
      patterns: [
        {
          en: 'From my perspective… / While it’s true… / One solution would be to… / If we…, we could… / Just to double-check…',
          vi: 'Theo góc nhìn của tôi… / Mặc dù đúng là… / Một giải pháp là… / Nếu chúng ta…, chúng ta có thể… / Kiểm tra lại cho chắc…',
        },
      ],
      pronunciation: [
        {
          sound: 'milestone /ˈmaɪl.stoʊn/',
          ipa: '/ˈmaɪl.stoʊn/',
          tip: { vi: 'Nhấn âm đầu "MILE-", giữ rõ âm /l/ và /st/.', en: 'Stress "MILE-" and pronounce /l/ and /st/ clearly.' },
          example: 'milestone · aligned',
        },
      ],
      audioLines: [
        'From my perspective, skipping testing would hurt quality.',
        'One solution would be to automate the checklist.',
        'Just to double-check, we are aligned on Wednesday noon for the first milestone.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt đối thoại tổng kết cùng Maya.', en: 'Complete all 4 capstone turns with Maya.' },
        { vi: 'Đánh giá tổng thể theo 3 tiêu chí B1 của Checkpoint 9.', en: 'Evaluate your performance against the 3 Checkpoint 9 criteria.' },
      ],
      voicePromptEn: 'While it is true that time is tight, if we ran a quick pilot first, we could avoid bigger delays. Just to double-check, are we aligned on Wednesday?',
      voicePromptVi: 'Mặc dù đúng là thời gian gấp, nếu chạy thử nhanh trước, chúng ta có thể tránh trễ lớn hơn. Kiểm tra lại cho chắc, mình thống nhất thứ Tư nhé?',
      nextDayTeaser: { vi: 'Hoàn thành Module 2! Sẵn sàng bước vào Module 3 của chặng A2→B1!', en: 'Module 2 complete! Ready for Module 3 of Level A2→B1!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp tổng hợp với quản lý Maya để xử lý điểm nghẽn dự án và chốt kế hoạch mới.', en: 'Capstone project meeting with manager Maya to solve a bottleneck and lock in a new timeline.' },
        partnerName: 'Maya',
        learnerRole: 'Trưởng nhóm dự án (Project Coordinator)',
        lines: [
          { speaker: 'partner', en: 'Hey! Sam isn’t online yet—he might be stuck in traffic. Meanwhile, I want your opinion: should we skip user testing to hit Friday’s launch?', vi: 'Chào bạn! Sam chưa online—có thể bạn ấy đang kẹt xe. Trong lúc chờ, mình muốn nghe ý kiến bạn: mình có nên bỏ bước thử nghiệm người dùng để kịp ra mắt thứ Sáu không?' },
          { speaker: 'learner', en: 'From my perspective, skipping testing is risky. While it is true that we want to launch on time, bugs could hurt customer trust in the long run.', vi: 'Theo góc nhìn của mình, bỏ bước thử nghiệm khá rủi ro. Mặc dù đúng là mình muốn ra mắt đúng hạn, lỗi phát sinh có thể làm giảm uy tín với khách hàng về lâu dài.', hint: { vi: 'Dùng "From my perspective…" + "While it is true that…" + "in the long run".', en: 'Combine opinion opener, concession, and long-term impact.' } },
          { speaker: 'partner', en: 'Fair enough. So what is causing the delay right now, and how would you fix it?', vi: 'Nghe cũng có lý. Vậy nguyên nhân gây chậm hiện tại là gì và bạn sẽ sửa thế nào?' },
          { speaker: 'learner', en: 'The root cause seems to be manual review steps. One solution would be to use a shared checklist. If we split the test into two parts, we could still hit our main milestone.', vi: 'Nguyên nhân gốc có vẻ là các bước duyệt thủ công. Một giải pháp là dùng danh sách kiểm tra chung. Nếu chia bài thử làm hai phần, mình vẫn có thể đạt cột mốc chính.', hint: { vi: 'Dùng "root cause", "One solution would be to…" và Điều kiện loại 2.', en: 'Use "root cause", "One solution would be to…", and Second Conditional.' } },
          { speaker: 'partner', en: 'I like that! Would you be open to sending a partial version on Friday and the bonus features on Tuesday?', vi: 'Mình thích cách đó! Bạn có cởi mở với việc gửi bản một phần vào thứ Sáu và các tính năng phụ vào thứ Ba không?' },
          { speaker: 'learner', en: 'Yes, meeting halfway like that is a great compromise! Wait—just to clarify, by "bonus features," do you mean the dark mode and export button?', vi: 'Có chứ, gặp nhau ở điểm giữa như vậy là phương án dung hòa rất hay! Khoan—cho mình hỏi rõ chút, "tính năng phụ" là chế độ tối và nút xuất tệp đúng không?', hint: { vi: 'Dùng "meeting halfway" và "clarify".', en: 'Use "meeting halfway" and "clarify".' } },
          { speaker: 'partner', en: 'Exactly those two! Anything else before we wrap up?', vi: 'Đúng hai cái đó luôn! Còn gì nữa trước khi mình kết thúc không?' },
          { speaker: 'learner', en: 'So what you’re saying is we launch the core pages Friday and add those two features Tuesday. Just to double-check, I’ll follow up with a recap email so everyone is aligned!', vi: 'Vậy ý bạn là mình ra mắt các trang chính vào thứ Sáu và thêm hai tính năng đó vào thứ Ba. Kiểm tra lại cho chắc, mình sẽ gửi email tóm tắt để cả nhóm thống nhất nhé!', hint: { vi: 'Dùng "So what you’re saying is…", "Just to double-check…", "recap".', en: 'Paraphrase and confirm action items.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w106-c1', label: { vi: 'Nêu quan điểm & phản biện lịch sự (W97–98)', en: 'Opinions & polite pushback (W97–98)' }, description: { vi: 'Kết hợp mượt mà From my perspective và While it is true that….', en: 'Combined opinion framing and polite concession.' }, maxPoints: 5 },
        { id: 'w106-c2', label: { vi: 'Đề xuất giải pháp, giả định & thương lượng (W99–103)', en: 'Solutions, hypotheticals & negotiation (W99–103)' }, description: { vi: 'Dùng được root cause, One solution, If we…, meeting halfway.', en: 'Used root cause, solution, second conditional, and compromise.' }, maxPoints: 5 },
        { id: 'w106-c3', label: { vi: 'Làm rõ, diễn đạt lại & chốt thông tin (W104–105)', en: 'Clarifying & confirming (W104–105)' }, description: { vi: 'Hỏi lại, tóm tắt ý và chốt đầu việc rõ ràng.', en: 'Clarified, paraphrased, and confirmed next steps cleanly.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_102_TO_106: LessonDay[] = [
  ...WEEK_102,
  ...WEEK_103,
  ...WEEK_104,
  ...WEEK_105,
  ...WEEK_106,
];
