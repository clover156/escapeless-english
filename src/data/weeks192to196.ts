import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_192 = buildWeekLessons({
  weekNumber: 192,
  level: 'Level B1→B2',
  weekTitleVi: 'Làm chủ phần Hỏi–Đáp khó',
  weekTitleEn: 'Managing Difficult Q&A Sessions',
  days: [
    {
      dayNumber: 1,
      slug: 'w192-buying-time-and-clarifying',
      title: { vi: 'Câu giờ chuyên nghiệp & Làm rõ câu hỏi mơ hồ', en: 'Buying Time & Clarifying Vague Questions' },
      subtitle: { vi: 'reframe, unpack, pinpoint, off the top of my head, verify', en: 'Stay composed before answering tough questions' },
      goal: {
        vi: 'Tránh trả lời vội vàng khi gặp câu hỏi hóc búa bằng cách xác nhận lại ý, tách nhỏ câu hỏi và mua thêm vài giây suy nghĩ.',
        en: 'Avoid rushed answers to tough questions by paraphrasing, unpacking multi-part asks, and buying thinking time.',
      },
      intro: {
        vi: 'Phần Q&A mới là lúc bản lĩnh B2 tỏa sáng. Khi gặp câu hỏi dài, đa nghĩa hoặc hơi gắt, đừng vội phản ứng—hãy bình tĩnh làm rõ phạm vi câu hỏi trước.',
        en: 'The Q&A is where executive presence is tested. When hit with a loaded or vague question, pause, clarify what the speaker really means, and buy yourself thinking time.',
      },
      vocab: [
        { en: 'unpack', ipa: '/ʌnˈpæk/', vi: 'bóc tách từng phần của một câu hỏi/vấn đề', example: 'There are two pieces to that question—let me unpack them one by one.', exampleVi: 'Câu hỏi đó có hai vế—hãy để tôi bóc tách từng phần một.' },
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'diễn đạt lại theo góc nhìn rõ/tích cực hơn', example: 'Let me reframe that to make sure I address your core concern.', exampleVi: 'Hãy để tôi diễn đạt lại để chắc chắn mình trả lời đúng mối bận tâm cốt lõi.' },
        { en: 'pinpoint', ipa: '/ˈpɪn.pɔɪnt/', vi: 'xác định chính xác điểm trọng tâm', example: 'Are you asking to pinpoint the timeline risk or the vendor cost?', exampleVi: 'Anh đang muốn xác định chính xác rủi ro tiến độ hay chi phí nhà cung cấp ạ?' },
        { en: 'off the top of my head', ipa: '/ɔːf ðə tɑːp əv maɪ hed/', vi: 'nhớ ngay trong đầu lúc này (chưa tra lại số liệu)', example: 'Off the top of my head, the renewal rate is ninety-two percent, though I will verify.', exampleVi: 'Theo tôi nhớ ngay lúc này thì tỷ lệ gia hạn là 92%, nhưng tôi sẽ kiểm tra lại.' },
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'xác minh lại cho chắc chắn', example: 'I would rather verify that exact figure than guess in the room.', exampleVi: 'Tôi thà xác minh lại con số chính xác còn hơn đoán mò tại phòng họp.' },
      ],
      patterns: [
        {
          en: 'Just to make sure I [address your core concern], are you asking about [X] or [Y]?',
          vi: 'Để chắc chắn tôi [giải đáp đúng mối bận tâm của anh], anh đang hỏi về [X] hay [Y] ạ?',
          note: { vi: 'Câu hỏi ngược lại lịch sự giúp thu hẹp câu hỏi mơ hồ thành một điểm trả lời được ngay.', en: 'A polite clarifying question narrows a vague ask into an answerable one.' },
        },
        {
          en: 'There are [two parts] to that—let me [unpack] [the budget] first, then [the timeline].',
          vi: 'Câu hỏi có [hai phần]—để tôi [bóc tách] [ngân sách] trước, rồi tới [tiến độ].',
        },
      ],
      pronunciation: [
        {
          sound: 'verify /ˈver.ə.faɪ/',
          ipa: '/ˈver.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu VER: VER-ờ-fai.', en: 'Stress VER: VER-uh-fy.' },
          example: 'verify · unpack · pinpoint',
        },
      ],
      audioLines: [
        'That is a very fair question, and there are two parts to it.',
        'Just to make sure I pinpoint your core concern, are you mainly worried about Q4 staffing or vendor fees?',
        'Let me unpack the staffing piece first, and then I will address the fees.',
        'Off the top of my head, training takes three days per cohort, though I will verify the exact hours after this call.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu xử lý mở đầu Q&A và chú ý giọng điềm tĩnh.', en: 'Listen to the 4 Q&A opening lines, noting the calm tone.' },
        { vi: 'Thu âm 2 câu tách ý và làm rõ một câu hỏi dài.', en: 'Record 2 sentences unpacking and clarifying a multi-part question.' },
      ],
      voicePromptEn: 'There are two parts to that question—let me unpack the timeline first, then address the budget.',
      voicePromptVi: 'Câu hỏi đó có hai phần—hãy để tôi bóc tách phần tiến độ trước, rồi giải đáp phần ngân sách.',
      nextDayTeaser: { vi: 'Ngày 2: Xử lý câu hỏi thách thức/phản biện mà không phòng thủ!', en: 'Day 2: Handling skeptical pushback without getting defensive!' },
    },
    {
      dayNumber: 2,
      slug: 'w192-handling-pushback-calmly',
      title: { vi: 'Ứng phó phản biện gay gắt mà không phòng thủ', en: 'Handling Skeptical Pushback Without Defensiveness' },
      subtitle: { vi: 'acknowledge, valid point, defensive, bridge back, evidence', en: 'Acknowledge concerns and pivot back to facts' },
      goal: {
        vi: 'Công nhận phần hợp lý trong lời phản biện, giữ thái độ cầu thị và đưa cuộc trao đổi trở lại bằng chứng thực tế.',
        en: 'Validate the legitimate part of a tough challenge and bridge smoothly back to evidence.',
      },
      intro: {
        vi: 'Khi bị chất vấn "Why did this fail last time?", phản xạ tự nhiên là cãi lại hoặc bối rối. Kỹ thuật B2 là: Công nhận sự thật (Acknowledge) → Bổ sung bối cảnh (Clarify) → Chuyển về giải pháp (Bridge).',
        en: 'When challenged with "Why didn’t this work last year?", defensiveness hurts credibility. Use the B2 formula: Acknowledge → Clarify context → Bridge to evidence.',
      },
      vocab: [
        { en: 'valid point', ipa: '/ˈvæl.ɪd pɔɪnt/', vi: 'ý kiến xác đáng, có lý', example: 'That is a valid point—last year’s rollout lacked local training.', exampleVi: 'Đó là một điểm rất xác đáng—đợt triển khai năm ngoái thiếu đào tạo tại chỗ.' },
        { en: 'acknowledge', ipa: '/əkˈnɑː.lɪdʒ/', vi: 'ghi nhận, công nhận (khó khăn/góp ý)', example: 'First, let me acknowledge that Q1 delivery times were unacceptable.', exampleVi: 'Trước hết, tôi xin ghi nhận thời gian giao hàng quý 1 là chưa đạt yêu cầu.' },
        { en: 'bridge back to', ipa: '/brɪdʒ bæk tuː/', vi: 'bắc cầu quay trở lại (trọng tâm)', example: 'Acknowledge the objection, then bridge back to the pilot data.', exampleVi: 'Ghi nhận phản đối đó, rồi bắc cầu quay lại dữ liệu thử nghiệm.' },
        { en: 'defensive', ipa: '/dɪˈfen.sɪv/', vi: 'mang tâm thế phòng thủ, cãi lại', example: 'Getting defensive in Q&A makes the audience doubt your numbers.', exampleVi: 'Phản ứng phòng thủ trong phần Hỏi–Đáp khiến khán giả nghi ngờ số liệu của bạn.' },
        { en: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'We fixed the root cause rather than just patching the symptom.', exampleVi: 'Chúng tôi đã xử lý nguyên nhân gốc rễ thay vì chỉ vá tạm triệu chứng.' },
      ],
      patterns: [
        {
          en: 'You raise a [valid point] about [past delays]. The [root cause] was [X], which is why we now [safeguard].',
          vi: 'Anh nêu một [điểm rất xác đáng] về [sự chậm trễ trước đây]. [Nguyên nhân gốc rễ] là [X], đó là lý do nay chúng tôi [chốt chặn].',
        },
      ],
      pronunciation: [
        {
          sound: 'acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/əkˈnɑː.lɪdʒ/',
          tip: { vi: 'Âm "k" đầu nối nhẹ, nhấn NOL: ờk-NÓL-ij.', en: 'Stress NOL: uhk-NOL-ij.' },
          example: 'acknowledge · valid point · root cause',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We tried a similar vendor tool two years ago and it flopped. Why should this be any different?' },
        { speaker: 'B', text: 'You raise a valid point. Let me acknowledge that the 2024 rollout failed because teams received zero onboarding.' },
        { speaker: 'A', text: 'Right, nobody used it after week two.' },
        { speaker: 'B', text: 'Exactly—that was the root cause. Bridging back to today’s plan, we have built live coaching into week one.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen to the pushback exchange and complete the 2-question quiz.' },
        { vi: 'Luyện nói mẫu câu công nhận điểm hợp lý rồi chỉ ra nguyên nhân gốc rễ.', en: 'Practice acknowledging a valid point and explaining the root cause fix.' },
      ],
      voicePromptEn: 'You raise a valid point about last year. The root cause was missing training, which our new plan directly fixes.',
      voicePromptVi: 'Anh nêu một điểm rất xác đáng về năm ngoái. Nguyên nhân gốc rễ là thiếu đào tạo, điều mà kế hoạch mới xử lý trực tiếp.',
      nextDayTeaser: { vi: 'Ngày 3: Nói "Tôi chưa có số liệu ngay" mà vẫn giữ uy tín!', en: 'Day 3: Saying "I don’t have that number yet" with credibility!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w192d2-q1',
            question: { vi: 'Theo người B, nguyên nhân gốc rễ khiến đợt triển khai 2024 thất bại là gì?', en: 'According to Speaker B, what was the root cause of the 2024 failure?' },
            options: ['Teams received zero onboarding', 'The software was too fast', 'The budget was too large'],
            correctIndex: 0,
            explanation: { vi: 'Các nhóm không được hướng dẫn hội nhập (zero onboarding).', en: 'Teams received zero onboarding.' },
          },
          {
            id: 'w192d2-q2',
            question: { vi: 'Kế hoạch hôm nay khắc phục điểm đó thế nào?', en: 'How does today’s plan fix that issue?' },
            options: ['By hiding the tool', 'By building live coaching into week one', 'By cutting staff'],
            correctIndex: 1,
            explanation: { vi: 'Đưa hướng dẫn trực tiếp vào ngay tuần đầu tiên.', en: 'They built live coaching into week one.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w192-not-knowing-and-parking-questions',
      title: { vi: 'Xử lý khi chưa có số liệu & Gác câu hỏi lạc đề', en: 'Handling Unknowns & Parking Off-Topic Questions' },
      subtitle: { vi: 'circle back, take offline, parking lot, speculate, follow-up', en: 'Protect your credibility when you do not know an answer' },
      goal: {
        vi: 'Từ chối đoán mò khi chưa có dữ liệu chính xác và khéo léo đưa câu hỏi lạc đề ra "parking lot" để trao đổi riêng.',
        en: 'Decline to guess when data is missing and gracefully park off-topic questions for offline follow-up.',
      },
      intro: {
        vi: 'Bịa số liệu trong phòng họp là cách nhanh nhất đánh mất uy tín. Người thuyết trình B2 biết nói "Tôi không muốn đoán mò—tôi sẽ xác minh và gửi lại trước 3 giờ chiều" hoặc "Mình đưa ý này vào parking lot để trao đổi riêng nhé".',
        en: 'Guessing a number in front of executives destroys trust. B2 presenters say "I don’t want to speculate—I will verify by 3 p.m." or park off-topic asks smoothly.',
      },
      vocab: [
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'suy đoán thiếu căn cứ', example: 'I do not want to speculate on Q4 pricing before finance signs off.', exampleVi: 'Tôi không muốn suy đoán về giá quý 4 trước khi tài chính ký duyệt.' },
        { en: 'take offline', ipa: '/teɪk ˈɔːf.laɪn/', vi: 'đưa ra trao đổi riêng sau cuộc họp', example: 'Since that only affects two teams, let us take it offline right after this call.', exampleVi: 'Vì việc đó chỉ ảnh hưởng hai nhóm, mình trao đổi riêng ngay sau cuộc gọi này nhé.' },
        { en: 'parking lot', ipa: '/ˈpɑːr.kɪŋ lɑːt/', vi: 'danh sách ghi nhận các ý cần bàn sau (để giữ đúng mạch họp)', example: 'I will put that legal question in our parking lot so we finish on time.', exampleVi: 'Tôi xin ghi nhận câu hỏi pháp lý đó vào danh sách bàn sau để kịp giờ.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'phản hồi bổ sung sau buổi họp', example: 'I will follow up with the exact breakdown by 4 p.m. today.', exampleVi: 'Tôi sẽ gửi bổ sung bảng phân rã chính xác trước 4 giờ chiều nay.' },
      ],
      patterns: [
        {
          en: 'I do not want to [speculate] without the exact file—let me [verify] and [follow up] by [4 p.m.].',
          vi: 'Tôi không muốn [suy đoán] khi chưa có file chính xác—để tôi [xác minh] và [gửi lại] trước [4 giờ chiều].',
        },
        {
          en: 'That is worth unpacking, though to stay on schedule, let us [take it offline] right after this session.',
          vi: 'Ý đó rất đáng mổ xẻ, nhưng để kịp tiến độ, mình [trao đổi riêng] ngay sau phiên họp nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/',
          ipa: '/ˈspek.jə.leɪt/',
          tip: { vi: 'Nhấn âm đầu SPEK: SPEK-yờ-layt.', en: 'Stress SPEK: SPEK-yuh-layt.' },
          example: 'speculate · take offline · follow up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you happen to know the exact tax rate for the Singapore branch?' },
        { speaker: 'B', text: 'I do not want to speculate without checking with legal—let me verify and follow up by four o’clock today.' },
        { speaker: 'A', text: 'Fair enough. Also, can we redesign the employee bonus policy right now?' },
        { speaker: 'B', text: 'That is an important topic, though to respect everyone’s time, let us put it in the parking lot and take it offline.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu từ chối đoán mò và hẹn giờ gửi lại chính xác.', en: 'Practice declining to speculate while committing to a follow-up time.' },
      ],
      voicePromptEn: 'I do not want to speculate without checking the file—let me verify and follow up by four o’clock today.',
      voicePromptVi: 'Tôi không muốn suy đoán khi chưa kiểm tra tài liệu—để tôi xác minh và phản hồi lại trước bốn giờ chiều nay.',
      nextDayTeaser: { vi: 'Ngày 4: Khép lại phần Q&A với quyền kiểm soát và thông điệp đọng lại!', en: 'Day 4: Closing Q&A with authority and a final takeaway!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w192d3-q1',
            question: { vi: 'Người B làm gì khi được hỏi về thuế suất chi nhánh Singapore?', en: 'How does Speaker B handle the Singapore tax rate question?' },
            options: ['Guesses a random number', 'Refuses to speculate and promises to follow up by 4 p.m.', 'Changes the subject'],
            correctIndex: 1,
            explanation: { vi: 'Không suy đoán mò và hẹn xác minh, gửi lại trước 4 giờ chiều.', en: 'Refuses to speculate and commits to following up by 4 p.m.' },
          },
          {
            id: 'w192d3-q2',
            question: { vi: 'Câu hỏi về chính sách thưởng nhân viên được xử lý thế nào?', en: 'How is the employee bonus policy question handled?' },
            options: ['Put in the parking lot to take offline', 'Debated for twenty minutes', 'Approved immediately'],
            correctIndex: 0,
            explanation: { vi: 'Đưa vào parking lot để trao đổi riêng sau buổi họp.', en: 'Put in the parking lot to take offline.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w192-closing-qa-with-authority',
      title: { vi: 'Kết thúc phần Hỏi–Đáp & Chốt lại thông điệp cuối', en: 'Closing Q&A with Authority' },
      subtitle: { vi: 'last question, leave you with, reiterate, recap, wrap up', en: 'Never let a tough Q&A end on a flat or negative note' },
      goal: {
        vi: 'Kiểm soát thời lượng câu hỏi cuối và luôn chốt lại bằng một thông điệp tích cực, rõ hành động trước khi rời bục.',
        en: 'Signal the final question cleanly and always end Q&A with a crisp closing takeaway.',
      },
      intro: {
        vi: 'Sai lầm phổ biến nhất là kết thúc bài nói bằng một câu hỏi khó rồi nói "Okay, thank you". Người nói B2 luôn giành lại quyền chốt cuối: tóm lại thông điệp chính sau khi trả lời câu hỏi cuối cùng.',
        en: 'Never let a tough question be the final impression of your talk. Reclaim the floor after the last question and reiterate your core takeaway.',
      },
      vocab: [
        { en: 'reiterate', ipa: '/riˈɪt̬.ə.reɪt/', vi: 'nhấn mạnh lại, nhắc lại cho rõ', example: 'Before we close, let me reiterate our main goal for Q3.', exampleVi: 'Trước khi kết thúc, hãy để tôi nhấn mạnh lại mục tiêu chính cho quý 3.' },
        { en: 'leave you with', ipa: '/liːv juː wɪð/', vi: 'gửi lại cho anh chị (một thông điệp cuối)', example: 'I want to leave you with one final number: thirty percent faster delivery.', exampleVi: 'Tôi muốn gửi lại anh chị một con số cuối: giao hàng nhanh hơn 30%.' },
        { en: 'time-check', ipa: '/ˈtaɪm tʃek/', vi: 'kiểm tra thời gian còn lại', example: 'Doing a quick time-check, we have room for one last question.', exampleVi: 'Kiểm tra nhanh thời gian thì chúng ta còn đủ chỗ cho một câu hỏi cuối.' },
      ],
      patterns: [
        {
          en: 'We have time for [one last question], and then I will [reiterate] [our core takeaway].',
          vi: 'Chúng ta còn thời gian cho [một câu hỏi cuối], sau đó tôi sẽ [nhấn mạnh lại] [thông điệp cốt lõi].',
        },
      ],
      pronunciation: [
        {
          sound: 'reiterate /riˈɪt̬.ə.reɪt/',
          ipa: '/riˈɪt̬.ə.reɪt/',
          tip: { vi: 'Nhấn âm 2 IT: ree-IT-ờ-rayt.', en: 'Stress IT: ree-IT-uh-rayt.' },
          example: 'reiterate · leave you with · time-check',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Doing a quick time-check, we have room for one final question.' },
        { speaker: 'A', text: 'Thanks for those thoughtful questions. Before we wrap up, let me reiterate our core takeaway.' },
        { speaker: 'A', text: 'I want to leave you with this: a four-week pilot gives us hard proof with minimal risk.' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu chốt phần Q&A và luyện đọc với giọng dứt khoát.', en: 'Listen to the 3 Q&A closing lines and practice with a decisive tone.' },
      ],
      voicePromptEn: 'Doing a quick time-check, we have room for one last question before I reiterate our core takeaway.',
      voicePromptVi: 'Kiểm tra nhanh thời gian, chúng ta còn đủ cho một câu hỏi cuối trước khi tôi nhấn mạnh lại thông điệp cốt lõi.',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành phản hồi chuỗi 3 câu hỏi Q&A liên tiếp!', en: 'Day 5: Handling a 3-question Q&A sequence smoothly!' },
    },
    {
      dayNumber: 5,
      slug: 'w192-qa-sequence-review',
      title: { vi: 'Tổng hợp: Làm chủ chuỗi Hỏi–Đáp 90 giây', en: 'Review: 90-Second Q&A Mastery' },
      subtitle: { vi: 'Tách ý → Công nhận phản biện → Hẹn xác minh → Chốt lại', en: 'Unpack → Acknowledge → Park/Verify → Reiterate' },
      goal: {
        vi: 'Xâu chuỗi toàn bộ kỹ thuật Q&A Tuần 192 để xử lý trôi chảy mọi dạng câu hỏi từ dễ đến khó.',
        en: 'Combine all Week 192 Q&A techniques into a poised, authoritative response flow.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện tập liền mạch 4 phản xạ vàng trong Q&A: làm rõ câu hỏi đa nghĩa, hóa giải phản biện, từ chối đoán mò và chốt lại thông điệp cuối.',
        en: 'Today you synthesize all four Q&A moves: unpacking multi-part questions, defusing pushback, declining to speculate, and closing with authority.',
      },
      vocab: [
        { en: 'poised', ipa: '/pɔɪzd/', vi: 'bình tĩnh, đĩnh đạc, làm chủ tình huống', example: 'Staying poised during tough Q&A builds executive trust.', exampleVi: 'Giữ phong thái đĩnh đạc trong phần Hỏi–Đáp khó giúp xây dựng niềm tin lãnh đạo.' },
      ],
      patterns: [
        {
          en: 'You raise a [valid point]. The [root cause] was [X]. As for [exact tax], I will [verify] and [follow up] by [4 p.m.].',
          vi: 'Anh nêu một [điểm xác đáng]. [Nguyên nhân gốc] là [X]. Còn về [thuế chính xác], tôi sẽ [xác minh] và [gửi lại] trước [4 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'poised · speculate · reiterate',
          ipa: '/pɔɪzd · ˈspek.jə.leɪt · riˈɪt̬.ə.reɪt/',
          tip: { vi: 'Giữ âm cuối /zd/ của "poised" rõ ràng.', en: 'Release the /zd/ ending on "poised".' },
          example: 'poised · speculate · reiterate',
        },
      ],
      audioLines: [
        'That is a fair question, and there are two parts to it—let me unpack them one by one.',
        'First, you raise a valid point about last year’s delay; the root cause was missing training, which we have now fixed.',
        'Second, I do not want to speculate on the exact legal fee without checking, so I will verify and follow up by four o’clock.',
        'For the unrelated HR policy question, let us put that in the parking lot and take it offline.',
        'Doing a quick time-check, let me reiterate our core takeaway before we wrap up.',
        'I want to leave you with one thought: our pilot delivers measurable savings with minimal risk.',
      ],
      missionSteps: [
        { vi: 'Nghe chuỗi phản hồi Q&A mẫu 2 lần.', en: 'Listen to the model Q&A response sequence twice.' },
        { vi: 'Tự nói lại 4 bước xử lý Q&A mà không nhìn chữ.', en: 'Deliver your own 4-step Q&A response unscripted.' },
      ],
      voicePromptEn: 'You raise a valid point. I will not speculate on that fee—let me verify and follow up by four o’clock.',
      voicePromptVi: 'Anh nêu điểm rất xác đáng. Tôi xin không suy đoán mức phí đó—để tôi xác minh và phản hồi trước bốn giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng biến Q&A trong 5 giây!', en: 'Day 6: Speed Drill on tough Q&A responses!' },
    },
    {
      dayNumber: 6,
      slug: 'w192-speed-drill',
      title: { vi: 'Phản xạ nhanh: Làm chủ Hỏi–Đáp khó', en: 'Speed Drill: Difficult Q&A' },
      subtitle: { vi: 'Hóa giải câu hỏi hóc búa trong 5 giây', en: 'Defuse tough questions within 5 seconds' },
      goal: {
        vi: 'Phản xạ bình tĩnh trước câu hỏi mơ hồ, câu hỏi gắt, số liệu chưa biết và câu hỏi lạc đề.',
        en: 'Respond calmly to vague, skeptical, unknown-data, and off-topic questions.',
      },
      intro: {
        vi: 'Không có thời gian suy nghĩ lâu khi micro đang hướng về bạn. Hãy bật ngay các mẫu câu B2 giữ thế chủ động!',
        en: 'When all eyes turn to you, stay calm and fire off poised B2 Q&A responses!',
      },
      vocab: [
        { en: 'put on the spot', ipa: '/pʊt ɑːn ðə spɑːt/', vi: 'bị đặt vào thế khó bất ngờ', example: 'Even when put on the spot, she never lost her composure.', exampleVi: 'Ngay cả khi bị hỏi xoáy bất ngờ, cô ấy vẫn không mất bình tĩnh.' },
      ],
      patterns: [
        {
          en: 'Just to [pinpoint] your concern, are you asking about [A] or [B]?',
          vi: 'Để [xác định đúng] mối bận tâm của anh, anh đang hỏi về [A] hay [B] ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'acknowledge · verify · offline',
          ipa: '/əkˈnɑː.lɪdʒ · ˈver.ə.faɪ · ˈɔːf.laɪn/',
          tip: { vi: 'Giữ tông giọng trầm, ổn định—không lên giọng cao vì hồi hộp.', en: 'Keep a steady, grounded pitch rather than rushing.' },
          example: 'acknowledge · verify · offline',
        },
      ],
      audioLines: [
        'That is a valid point; let me unpack it step by step before bridging back to the data.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill Q&A đúng thời gian.', en: 'Complete all 5 Q&A Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Even when put on the spot, I prefer to verify exact numbers rather than speculate.',
      voicePromptVi: 'Ngay cả khi bị hỏi bất ngờ, tôi vẫn chọn xác minh số liệu chính xác thay vì suy đoán.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phiên Hỏi–Đáp căng thẳng với Thành viên HĐQT Victor!', en: 'Day 7: Role-play a high-stakes board Q&A with Victor!' },
      speedDrill: [
        {
          id: 'w192-sd1',
          questionEn: 'How do you handle a long, two-part question without getting lost?',
          questionVi: 'Bạn xử lý câu hỏi dài có hai vế thế nào để không bị rối?',
          responseSeconds: 5,
          modelAnswerEn: 'There are two parts to that—let me unpack the timeline first, then address the budget.',
          hintVi: 'Dùng "unpack".',
        },
        {
          id: 'w192-sd2',
          questionEn: 'What do you say when someone challenges your plan because a past project failed?',
          questionVi: 'Bạn nói sao khi ai đó nghi ngờ kế hoạch vì một dự án cũ từng thất bại?',
          responseSeconds: 5,
          modelAnswerEn: 'You raise a valid point. The root cause was missing training, which our new plan fixes.',
          hintVi: 'Dùng "valid point" và "root cause".',
        },
        {
          id: 'w192-sd3',
          questionEn: 'How do you respond if you do not know an exact percentage in the room?',
          questionVi: 'Bạn trả lời sao nếu không nhớ chính xác một con số phần trăm ngay tại phòng họp?',
          responseSeconds: 5,
          modelAnswerEn: 'I do not want to speculate—let me verify that exact figure and follow up by four today.',
          hintVi: 'Dùng "speculate", "verify" và "follow up".',
        },
        {
          id: 'w192-sd4',
          questionEn: 'How do you defer an off-topic question politely?',
          questionVi: 'Bạn gác lại một câu hỏi lạc đề một cách lịch sự thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'To stay on schedule, let us put that in the parking lot and take it offline after this call.',
          hintVi: 'Dùng "parking lot" và "take it offline".',
        },
        {
          id: 'w192-sd5',
          questionEn: 'How do you end Q&A on a strong, memorable note?',
          questionVi: 'Bạn khép lại phần Hỏi–Đáp bằng thông điệp mạnh mẽ thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Before we wrap up, let me reiterate our core takeaway: low risk with measurable savings.',
          hintVi: 'Dùng "reiterate" và "core takeaway".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w192-roleplay',
      title: { vi: 'Nhập vai: Phiên Hỏi–Đáp trước Hội đồng', en: 'Role-Play: High-Stakes Board Q&A' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Thành viên HĐQT Victor', en: '8-turn tough Q&A session with Board Member Victor' },
      goal: {
        vi: 'Làm chủ phiên Hỏi–Đáp căng thẳng với câu hỏi đa vế, phản biện gay gắt, số liệu chưa có sẵn và câu hỏi lạc đề.',
        en: 'Navigate a challenging Q&A with Victor by unpacking questions, defusing skepticism, avoiding speculation, and closing strong.',
      },
      intro: {
        vi: 'Thành viên Hội đồng quản trị Victor nổi tiếng hỏi thẳng và xoáy sâu vào điểm yếu. Hãy giữ phong thái điềm tĩnh, công nhận hợp lý và chốt lại vững vàng!',
        en: 'Board Member Victor is known for blunt, probing questions. Stay poised, acknowledge valid concerns, and close with authority.',
      },
      vocab: [
        { en: 'probing', ipa: '/ˈproʊ.bɪŋ/', vi: 'đào sâu, chất vấn kỹ lưỡng', example: 'Expect probing questions on margins and timelines.', exampleVi: 'Hãy chuẩn bị tinh thần cho những câu hỏi đào sâu về biên lợi nhuận và tiến độ.' },
      ],
      patterns: [
        {
          en: 'To [pinpoint] your concern, [clarification]. As for [the exact figure], I will [verify and follow up].',
          vi: 'Để [trả lời trúng] mối bận tâm của anh, [làm rõ]. Còn về [con số chính xác], tôi sẽ [xác minh và gửi lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'probing · valid point · speculate',
          ipa: '/ˈproʊ.bɪŋ · ˈvæl.ɪd pɔɪnt · ˈspek.jə.leɪt/',
          tip: { vi: 'Dừng 1 nhịp ngắn trước khi trả lời câu hỏi khó để giữ uy lực.', en: 'Pause one beat before answering tough challenges.' },
          example: 'probing · valid point · speculate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why should we trust this rollout when last year’s software project went over budget?' },
        { speaker: 'B', text: 'You raise a valid point. The root cause last year was unclear ownership, which we fixed with weekly milestones.' },
        { speaker: 'A', text: 'And what is the exact legal fee for the European entity?' },
        { speaker: 'B', text: 'I do not want to speculate without the legal quote—I will verify and follow up by five today.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai Hỏi–Đáp với Victor.', en: 'Complete the 8-turn board Q&A role-play with Victor.' },
      ],
      voicePromptEn: 'Before we wrap up, let me reiterate our core takeaway: a four-week pilot gives us proof with minimal risk.',
      voicePromptVi: 'Trước khi kết thúc, tôi xin nhấn mạnh lại thông điệp cốt lõi: thử nghiệm bốn tuần cho ta bằng chứng rõ với rủi ro tối thiểu.',
      nextDayTeaser: { vi: 'Tuần 193: Đón tiếp khách hàng mới & Chốt kỳ vọng!', en: 'Week 193: Client Onboarding & Expectations!' },
      rolePlay: {
        scenario: { vi: 'Phiên Hỏi–Đáp hóc búa sau buổi thuyết trình với Thành viên HĐQT Victor.', en: 'Managing a tough board Q&A session with Victor.' },
        partnerName: 'Victor',
        learnerRole: 'Người trình bày dự án (Project Presenter)',
        lines: [
          { speaker: 'partner', en: 'Thanks for the presentation. I have two concerns at once: why is the timeline so aggressive, and why did last year’s rollout flop?', vi: 'Cảm ơn bài trình bày. Tôi có hai băn khoăn cùng lúc: tại sao tiến độ lại gấp thế, và sao đợt triển khai năm ngoái lại thất bại?' },
          { speaker: 'learner', en: 'Thank you, Victor—there are two parts to that, so let me unpack last year’s rollout first and then address our timeline.', vi: 'Cảm ơn anh Victor—câu hỏi có hai vế, vậy để em bóc tách đợt triển khai năm ngoái trước rồi giải đáp tiến độ nhé.', hint: { vi: 'Dùng "two parts" và "unpack".', en: 'Use "two parts" and "unpack".' } },
          { speaker: 'partner', en: 'Go ahead. Last year’s tool cost us fifty thousand and nobody used it.', vi: 'Nói đi. Công cụ năm ngoái tốn 50.000 đô mà chẳng ai dùng.' },
          { speaker: 'learner', en: 'You raise a valid point. Let me acknowledge the root cause was zero staff training; bridging back to today’s plan, live coaching is built into week one.', vi: 'Anh nêu điểm rất xác đáng. Em xin ghi nhận nguyên nhân gốc là thiếu đào tạo; quay lại kế hoạch hôm nay, hướng dẫn trực tiếp được đưa vào ngay tuần đầu.', hint: { vi: 'Dùng "valid point", "acknowledge", "root cause" và "bridging back".', en: 'Use "valid point", "acknowledge", "root cause", and "bridging back".' } },
          { speaker: 'partner', en: 'Good. Now, what is the exact vendor penalty if we cancel in month two?', vi: 'Được. Vậy mức phạt chính xác nếu hủy hợp đồng ở tháng thứ hai là bao nhiêu?' },
          { speaker: 'learner', en: 'I do not want to speculate without the final contract clause—let me verify with legal and follow up by four o’clock today.', vi: 'Em không muốn suy đoán khi chưa xem điều khoản hợp đồng cuối—để em xác minh với pháp chế và phản hồi trước 4 giờ chiều nay.', hint: { vi: 'Dùng "speculate", "verify" và "follow up".', en: 'Use "speculate", "verify", and "follow up".' } },
          { speaker: 'partner', en: 'Appreciate the honesty. Also, can we debate the regional office lease while we are here?', vi: 'Đánh giá cao sự thẳng thắn. À nhân tiện đây mình bàn luôn hợp đồng thuê văn phòng khu vực được không?' },
          { speaker: 'learner', en: 'Let us put the lease in the parking lot and take it offline right after this call. Before we wrap up, let me reiterate our takeaway: low risk, measurable savings.', vi: 'Mình xin ghi nhận hợp đồng thuê vào danh sách bàn sau để trao đổi riêng nhé. Trước khi khép lại, em xin nhấn mạnh lại điểm cốt lõi: rủi ro thấp, tiết kiệm đo lường được.', hint: { vi: 'Dùng "parking lot", "take it offline" và "reiterate".', en: 'Use "parking lot", "take it offline", and "reiterate".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w192-c1', label: { vi: 'Bóc tách câu hỏi & Hóa giải phản biện bình tĩnh', en: 'Unpacked questions & defused pushback calmly' }, description: { vi: 'Dùng chuẩn "unpack", "valid point", "acknowledge", "root cause".', en: 'Handled multi-part and skeptical questions without defensiveness.' }, maxPoints: 5 },
        { id: 'w192-c2', label: { vi: 'Không đoán mò & Kiểm soát phạm vi phòng họp', en: 'Avoided speculation & protected meeting scope' }, description: { vi: 'Dùng được "speculate", "verify", "parking lot", "reiterate".', en: 'Committed to follow-up, parked off-topic asks, and closed strong.' }, maxPoints: 5 },
        { id: 'w192-c3', label: { vi: 'Phong thái đĩnh đạc & phát âm chuẩn B2', en: 'Poised delivery & B2 pronunciation' }, description: { vi: 'Phát âm rõ "acknowledge", "speculate", "reiterate", "verify".', en: 'Calm pace and accurate stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_193 = buildWeekLessons({
  weekNumber: 193,
  level: 'Level B1→B2',
  weekTitleVi: 'Đón tiếp khách hàng mới & Chốt kỳ vọng',
  weekTitleEn: 'Client Onboarding & Expectations',
  days: [
    {
      dayNumber: 1,
      slug: 'w193-kickoff-call-alignment',
      title: { vi: 'Cuộc họp Kickoff: Tạo niềm tin & Chốt mục tiêu chung', en: 'The Kickoff Call: Building Trust & Alignment' },
      subtitle: { vi: 'onboard, kickoff, milestone, point of contact, cadence', en: 'Set a clear, reassuring tone on day one with new clients' },
      goal: {
        vi: 'Dẫn dắt buổi kickoff đón khách hàng mới chuyên nghiệp: giới thiệu đầu mối liên hệ, nhịp cập nhật và các cột mốc chính.',
        en: 'Lead a client kickoff call covering point of contact, communication cadence, and key milestones.',
      },
      intro: {
        vi: 'Ấn tượng đầu tiên sau khi ký hợp đồng quyết định khách hàng có gia hạn với bạn năm sau hay không. Một buổi onboarding bài bản giúp xóa tan lo lắng ngay từ ngày đầu.',
        en: 'How you onboard a client right after signing sets the tone for the entire partnership. Clear roles and cadence eliminate early anxiety.',
      },
      vocab: [
        { en: 'onboard', ipa: '/ˈɑːn.bɔːrd/', vi: 'đón tiếp, hướng dẫn khách hàng mới bắt đầu sử dụng', example: 'Our goal is to onboard your team smoothly within two weeks.', exampleVi: 'Mục tiêu của chúng tôi là giúp đội ngũ của anh chị bắt nhịp mượt mà trong hai tuần.' },
        { en: 'point of contact', ipa: '/pɔɪnt əv ˈkɑːn.tækt/', vi: 'đầu mối liên hệ chính', example: 'I will be your primary point of contact throughout onboarding.', exampleVi: 'Tôi sẽ là đầu mối liên hệ chính của anh chị suốt giai đoạn khởi đầu.' },
        { en: 'cadence', ipa: '/ˈkeɪ.dəns/', vi: 'nhịp độ, tần suất (họp/báo cáo định kỳ)', example: 'Let us agree on a weekly check-in cadence every Tuesday.', exampleVi: 'Hãy thống nhất nhịp độ cập nhật hằng tuần vào mỗi thứ Ba.' },
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng của dự án', example: 'Our first major milestone is completing data migration by May 10.', exampleVi: 'Cột mốc lớn đầu tiên là hoàn tất chuyển dữ liệu trước ngày 10 tháng 5.' },
        { en: 'success criteria', ipa: '/səkˈses kraɪˈtɪr.i.ə/', vi: 'tiêu chí đánh giá thành công', example: 'Let us define clear success criteria for the first ninety days.', exampleVi: 'Hãy xác định tiêu chí thành công rõ ràng cho chín mươi ngày đầu tiên.' },
      ],
      patterns: [
        {
          en: 'To ensure a smooth [onboarding], I will serve as your [point of contact] with a [weekly check-in cadence].',
          vi: 'Để đảm bảo [quá trình bắt nhịp] suôn sẻ, tôi sẽ là [đầu mối liên hệ] với [nhịp cập nhật hằng tuần].',
        },
        {
          en: 'By [day thirty], our shared [milestone] is [launching your first campaign].',
          vi: 'Đến [ngày thứ ba mươi], [cột mốc] chung của chúng ta là [khởi chạy chiến dịch đầu tiên].',
        },
      ],
      pronunciation: [
        {
          sound: 'cadence /ˈkeɪ.dəns/',
          ipa: '/ˈkeɪ.dəns/',
          tip: { vi: 'Nhấn âm đầu KAY: KAY-đờns.', en: 'Stress KAY: KAY-duhns.' },
          example: 'cadence · milestone · onboard',
        },
      ],
      audioLines: [
        'Welcome aboard! We are thrilled to kick off this partnership with your team.',
        'To make onboarding effortless, I will be your primary point of contact for the next ninety days.',
        'We suggest a weekly check-in cadence every Tuesday morning, plus a shared Slack channel for quick questions.',
        'Our first milestone is data setup by week two, and we will measure success by cutting your manual reporting time in half.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu buổi kickoff khách hàng mới.', en: 'Listen to the 4 client kickoff lines.' },
        { vi: 'Thu âm 2 câu giới thiệu đầu mối liên hệ, nhịp họp và cột mốc đầu tiên.', en: 'Record 2 sentences introducing point of contact, cadence, and milestone.' },
      ],
      voicePromptEn: 'I will be your primary point of contact with a weekly check-in cadence, and our first milestone is setup by week two.',
      voicePromptVi: 'Tôi sẽ là đầu mối liên hệ chính với nhịp cập nhật hằng tuần, và cột mốc đầu tiên là hoàn tất thiết lập vào tuần thứ hai.',
      nextDayTeaser: { vi: 'Ngày 2: Chốt ranh giới phạm vi & Tránh phát sinh ngoài hợp đồng!', en: 'Day 2: Setting scope boundaries & preventing scope creep!' },
    },
    {
      dayNumber: 2,
      slug: 'w193-setting-boundaries-and-scope',
      title: { vi: 'Chốt ranh giới phạm vi & Phòng ngừa phát sinh (Scope Creep)', en: 'Setting Scope Boundaries & Preventing Scope Creep' },
      subtitle: { vi: 'scope creep, out of scope, turnaround time, change request, SLA', en: 'Define what is included—and what requires a change order' },
      goal: {
        vi: 'Giải thích rõ thời gian phản hồi, phạm vi hợp đồng và cách xử lý yêu cầu phát sinh một cách lịch sự nhưng dứt khoát.',
        en: 'Communicate response times, deliverables, and change-request rules politely and firmly.',
      },
      intro: {
        vi: 'Khách hàng mới thường hỏi "Tiện tay làm thêm giúp anh phần này nhé?". Nếu không chốt ranh giới từ tuần đầu, đội ngũ của bạn sẽ ngập trong việc không tính phí (scope creep).',
        en: 'New clients often ask for "one quick extra favor." Without clear boundaries on day one, your team falls victim to scope creep.',
      },
      vocab: [
        { en: 'scope creep', ipa: '/skoʊp kriːp/', vi: 'tình trạng phình phạm vi việc ngoài hợp đồng', example: 'Clear documentation on day one prevents costly scope creep later.', exampleVi: 'Tài liệu rõ ràng ngay ngày đầu giúp ngăn ngừa phình phạm vi tốn kém về sau.' },
        { en: 'turnaround time', ipa: '/ˈtɝː.nə.raʊnd taɪm/', vi: 'thời gian xử lý và trả kết quả', example: 'Our standard turnaround time for design edits is two business days.', exampleVi: 'Thời gian xử lý tiêu chuẩn cho chỉnh sửa thiết kế là hai ngày làm việc.' },
        { en: 'change request', ipa: '/tʃeɪndʒ rɪˈkwest/', vi: 'yêu cầu thay đổi/bổ sung phạm vi', example: 'Anything beyond the core package is handled through a quick change request.', exampleVi: 'Mọi hạng mục ngoài gói cơ bản được xử lý qua một yêu cầu thay đổi nhanh.' },
        { en: 'mutual', ipa: '/ˈmjuː.tʃu.əl/', vi: 'song phương, hai chiều từ cả hai phía', example: 'On-time launch depends on mutual accountability from both teams.', exampleVi: 'Ra mắt đúng hạn phụ thuộc vào trách nhiệm song phương từ cả hai đội.' },
      ],
      patterns: [
        {
          en: 'Our standard [turnaround time] is [48 hours], whereas [custom additions] require a [change request].',
          vi: '[Thời gian xử lý] tiêu chuẩn là [48 giờ], trong khi [hạng mục tùy chỉnh thêm] sẽ cần [yêu cầu thay đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'mutual /ˈmjuː.tʃu.əl/',
          ipa: '/ˈmjuː.tʃu.əl/',
          tip: { vi: 'Nhấn âm đầu MYOO: MYOO-choo-ờl.', en: 'Stress MYOO: MYOO-choo-uhl.' },
          example: 'mutual · turnaround · scope creep',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If we ask for custom API reports next month, is that included in our starter package?' },
        { speaker: 'B', text: 'Great question—let us clarify that upfront to avoid any surprises. Standard dashboards are included with a forty-eight-hour turnaround time.' },
        { speaker: 'B', text: 'Custom API integrations are out of scope, though we can add them anytime via a simple change request.' },
        { speaker: 'A', text: 'That makes total sense. Thanks for spelling that out clearly.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chốt phạm vi và trả lời quiz 2 câu.', en: 'Listen to the scope conversation and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu phân biệt hạng mục trong gói và yêu cầu thay đổi.', en: 'Practice distinguishing included deliverables from a change request.' },
      ],
      voicePromptEn: 'Standard dashboards carry a forty-eight-hour turnaround time, while custom additions are handled via a change request.',
      voicePromptVi: 'Bảng điều khiển tiêu chuẩn có thời gian xử lý 48 giờ, còn các bổ sung tùy chỉnh sẽ xử lý qua yêu cầu thay đổi.',
      nextDayTeaser: { vi: 'Ngày 3: Quản lý kỳ vọng khi khách hàng muốn kết quả "ngay lập tức"!', en: 'Day 3: Managing unrealistic timelines & under-promising!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w193d2-q1',
            question: { vi: 'Thời gian xử lý tiêu chuẩn cho bảng điều khiển cơ bản là bao lâu?', en: 'What is the standard turnaround time for included dashboards?' },
            options: ['24 hours', '48 hours', 'Two weeks'],
            correctIndex: 1,
            explanation: { vi: 'Thời gian xử lý tiêu chuẩn là 48 giờ.', en: 'A forty-eight-hour turnaround time.' },
          },
          {
            id: 'w193d2-q2',
            question: { vi: 'Tích hợp API tùy chỉnh được xử lý thế nào?', en: 'How are custom API integrations handled?' },
            options: ['Included for free', 'Handled via a simple change request', 'Strictly forbidden'],
            correctIndex: 1,
            explanation: { vi: 'Nằm ngoài phạm vi gói cơ bản nhưng có thể thêm qua yêu cầu thay đổi (change request).', en: 'They can be added via a simple change request.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w193-managing-unrealistic-timelines',
      title: { vi: 'Điều chỉnh kỳ vọng khi khách hàng đòi tiến độ gấp', en: 'Resetting Unrealistic Client Timelines' },
      subtitle: { vi: 'under-promise, realistic buffer, dependency, compromise, phased', en: 'Say no to impossible dates while protecting quality' },
      goal: {
        vi: 'Khéo léo từ chối mốc thời gian phi thực tế của khách hàng và đề xuất lộ trình chia pha (phased) đảm bảo chất lượng.',
        en: 'Push back diplomatically on unrealistic client deadlines and propose a quality-first phased rollout.',
      },
      intro: {
        vi: 'Đồng ý bừa với một deadline không tưởng chỉ để làm khách vui lúc đầu là cái bẫy lớn nhất. Ở trình độ B2, bạn giải thích rõ các bước phụ thuộc (dependencies) và đề xuất triển khai theo từng pha.',
        en: 'Agreeing to an impossible deadline just to please a client on day one always backfires. B2 account leads explain dependencies clearly and offer a phased alternative.',
      },
      vocab: [
        { en: 'dependency', ipa: '/dɪˈpen.dən.si/', vi: 'khâu phụ thuộc (việc B chỉ chạy khi việc A xong)', example: 'Testing has a hard dependency on receiving your brand assets first.', exampleVi: 'Khâu kiểm thử phụ thuộc vào việc nhận tài nguyên thương hiệu của anh chị trước.' },
        { en: 'buffer', ipa: '/ˈbʌf.ɚ/', vi: 'khoảng thời gian dự phòng an toàn', example: 'We build a three-day buffer into every launch for quality checks.', exampleVi: 'Chúng tôi luôn chừa ba ngày dự phòng cho mỗi đợt ra mắt để kiểm tra chất lượng.' },
        { en: 'phased rollout', ipa: '/feɪzd ˈroʊl.aʊt/', vi: 'triển khai chia theo từng giai đoạn', example: 'A phased rollout lets your core team go live this month without rushing.', exampleVi: 'Triển khai theo từng pha giúp nhóm nòng cốt chạy ngay tháng này mà không bị vội.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'làm tổn hại, đánh đổi (chất lượng/bảo mật)', example: 'Skipping user testing would compromise launch reliability.', exampleVi: 'Bỏ qua kiểm thử người dùng sẽ làm ảnh hưởng độ ổn định khi ra mắt.' },
      ],
      patterns: [
        {
          en: 'To avoid [compromising quality], we recommend a [phased rollout] with a [three-day buffer] for review.',
          vi: 'Để tránh [ảnh hưởng chất lượng], chúng tôi khuyến nghị [triển khai theo pha] kèm [ba ngày dự phòng] để rà soát.',
        },
      ],
      pronunciation: [
        {
          sound: 'dependency /dɪˈpen.dən.si/',
          ipa: '/dɪˈpen.dən.si/',
          tip: { vi: 'Nhấn âm 2 PEN: đi-PEN-đờn-si.', en: 'Stress PEN: di-PEN-duhn-see.' },
          example: 'dependency · buffer · compromise',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Can we launch all five regional portals by next Friday?' },
        { speaker: 'B', text: 'I love the ambition, though launching all five in eight days would compromise security testing.' },
        { speaker: 'A', text: 'What is a realistic alternative?' },
        { speaker: 'B', text: 'We recommend a phased rollout: launch your flagship portal next Friday, with a three-day buffer before the other four.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 2 câu.', en: 'Listen to the timeline negotiation and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu từ chối khéo deadline gấp bằng phương án chia pha.', en: 'Practice pushing back on a rushed deadline with a phased rollout.' },
      ],
      voicePromptEn: 'Rushing all five portals would compromise quality, so we recommend a phased rollout starting with your flagship site.',
      voicePromptVi: 'Làm gấp cả năm cổng thông tin sẽ ảnh hưởng chất lượng, nên chúng tôi khuyến nghị triển khai theo pha bắt đầu từ trang chủ lực.',
      nextDayTeaser: { vi: 'Ngày 4: Gửi tóm tắt sau cuộc họp & Khóa cam kết hai chiều!', en: 'Day 4: Sending post-call recaps & locking in mutual action items!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w193d3-q1',
            question: { vi: 'Tại sao người B không đồng ý ra mắt cả 5 cổng vào thứ Sáu tới?', en: 'Why does Speaker B advise against launching all five portals next Friday?' },
            options: ['It would compromise security testing', 'The staff is on holiday', 'The client did not pay'],
            correctIndex: 0,
            explanation: { vi: 'Làm gấp trong 8 ngày sẽ ảnh hưởng khâu kiểm thử bảo mật.', en: 'It would compromise security testing.' },
          },
          {
            id: 'w193d3-q2',
            question: { vi: 'Giải pháp thay thế được đề xuất là gì?', en: 'What alternative does Speaker B recommend?' },
            options: ['Canceling the project', 'A phased rollout starting with the flagship portal', 'Waiting six months'],
            correctIndex: 1,
            explanation: { vi: 'Triển khai theo từng pha, ra mắt cổng chủ lực trước.', en: 'A phased rollout starting with the flagship portal.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w193-recap-and-mutual-action-plan',
      title: { vi: 'Khóa cam kết hai chiều sau buổi Kickoff', en: 'Locking In a Mutual Action Plan' },
      subtitle: { vi: 'action item, recap email, deliverable, sign-off, blocker', en: 'Confirm who owes what before hanging up' },
      goal: {
        vi: 'Chốt danh sách việc cần làm từ cả phía công ty và phía khách hàng trước khi kết thúc cuộc họp.',
        en: 'Close an onboarding call by confirming mutual action items, owners, and due dates.',
      },
      intro: {
        vi: 'Khách hàng thường quên rằng thành công của dự án cũng cần dữ liệu và phê duyệt từ chính phía họ. Khóa "Mutual Action Plan" trước khi cúp máy giúp dự án không bị kẹt.',
        en: 'Clients often forget that onboarding is a two-way street. Confirming a Mutual Action Plan before hanging up prevents silent bottlenecks.',
      },
      vocab: [
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.t̬əm/', vi: 'đầu việc cụ thể cần thực hiện', example: 'Let us review our action items for this week before we wrap up.', exampleVi: 'Hãy rà soát các đầu việc tuần này trước khi kết thúc buổi họp.' },
        { en: 'blocker', ipa: '/ˈblɑː.kɚ/', vi: 'rào cản làm tắc nghẽn tiến độ', example: 'Missing admin access is our only blocker right now.', exampleVi: 'Chưa có quyền quản trị là rào cản duy nhất lúc này.' },
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'bản tóm tắt chốt lại sau cuộc họp', example: 'I will send a crisp recap email within an hour.', exampleVi: 'Tôi sẽ gửi email tóm tắt súc tích trong vòng một giờ nữa.' },
      ],
      patterns: [
        {
          en: 'On our side, we will [deliver X by Wednesday]; on your side, we need [Y by Thursday] to avoid any [blocker].',
          vi: 'Về phía chúng tôi, chúng tôi sẽ [giao X trước thứ Tư]; về phía anh chị, chúng tôi cần [Y trước thứ Năm] để tránh [tắc nghẽn].',
        },
      ],
      pronunciation: [
        {
          sound: 'blocker · action item · recap',
          ipa: '/ˈblɑː.kɚ · ˈæk.ʃən ˈaɪ.t̬əm · ˈriː.kæp/',
          tip: { vi: 'Nhấn âm đầu trên cả ba từ khóa.', en: 'Stress the first syllable on all three terms.' },
          example: 'blocker · action item · recap',
        },
      ],
      audioLines: [
        'Before we wrap up, let us confirm our mutual action items for week one.',
        'On our side, we will configure your workspace and send login invites by Wednesday.',
        'On your side, we need your brand kit by Thursday so there is no blocker for Friday’s review.',
        'I will send a written recap within the hour, and we will reconnect next Tuesday at ten.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu chốt kế hoạch hành động hai chiều.', en: 'Listen to the 4 mutual action plan lines.' },
        { vi: 'Nói to một cặp cam kết "On our side... / On your side...".', en: 'Practice one "On our side... / On your side..." commitment pair.' },
      ],
      voicePromptEn: 'On our side, we will configure your workspace by Wednesday; on your side, we need your brand kit by Thursday.',
      voicePromptVi: 'Về phía chúng tôi, chúng tôi sẽ thiết lập không gian làm việc trước thứ Tư; về phía anh chị, chúng tôi cần bộ nhận diện trước thứ Năm.',
      nextDayTeaser: { vi: 'Ngày 5: Dẫn dắt trọn vẹn phần tổng kết buổi Onboarding 90 giây!', en: 'Day 5: Delivering a complete 90-second onboarding wrap-up!' },
    },
    {
      dayNumber: 5,
      slug: 'w193-onboarding-monologue',
      title: { vi: 'Tổng hợp: Chốt kỳ vọng Onboarding 90 giây', en: 'Review: 90-Second Onboarding Alignment' },
      subtitle: { vi: 'Đầu mối + Nhịp họp + Ranh giới + Chia pha + Hành động 2 bên', en: 'Contact + Cadence + Scope + Phased rollout + Mutual plan' },
      goal: {
        vi: 'Trình bày mạch lạc toàn bộ khung kỳ vọng cho khách hàng mới trong 60–90 giây.',
        en: 'Deliver a confident 60–90 second onboarding expectations summary for a new client.',
      },
      intro: {
        vi: 'Hôm nay bạn tổng hợp toàn bộ Tuần 193 thành bài nói mượt mà giúp khách hàng mới vừa thấy yên tâm vừa hiểu rõ ranh giới hợp tác.',
        en: 'Synthesize Week 193 into one reassuring yet firm onboarding summary covering contact, cadence, scope, phased launch, and mutual next steps.',
      },
      vocab: [
        { en: 'transparent', ipa: '/trænˈsper.ənt/', vi: 'minh bạch, rõ ràng', example: 'Transparent expectations early on build lasting client trust.', exampleVi: 'Kỳ vọng minh bạch ngay từ đầu giúp xây dựng niềm tin bền vững với khách hàng.' },
      ],
      patterns: [
        {
          en: 'To keep things [transparent], here is our [cadence], [turnaround time], [phased rollout], and [mutual action items].',
          vi: 'Để mọi thứ [minh bạch], đây là [nhịp họp], [thời gian xử lý], [lộ trình chia pha] và [đầu việc hai bên].',
        },
      ],
      pronunciation: [
        {
          sound: 'transparent /trænˈsper.ənt/',
          ipa: '/trænˈsper.ənt/',
          tip: { vi: 'Nhấn âm 2 SPER: tran-SPÉR-ờnt.', en: 'Stress SPER: tran-SPER-uhnt.' },
          example: 'transparent · dependency · cadence',
        },
      ],
      audioLines: [
        'Welcome aboard! To keep our onboarding transparent from day one, here is how we will work together.',
        'I will be your primary point of contact, with a weekly check-in cadence every Tuesday morning.',
        'Standard dashboard updates carry a forty-eight-hour turnaround time, while custom requests are handled via a quick change request.',
        'To protect quality and respect dependencies, we recommend a phased rollout starting with your flagship portal next month.',
        'On our side, we will deliver your staging link by Wednesday; on your side, we need your brand assets by Thursday.',
        'I will send a written recap right after this call so we stay aligned.',
      ],
      missionSteps: [
        { vi: 'Nghe bài chốt kỳ vọng mẫu 2 lần.', en: 'Listen to the model onboarding summary twice.' },
        { vi: 'Tự trình bày 60–90 giây chốt kỳ vọng cho một khách hàng giả định.', en: 'Deliver your own 60–90 second onboarding summary unscripted.' },
      ],
      voicePromptEn: 'To keep onboarding transparent, we set a weekly cadence, clear turnaround times, and mutual action items.',
      voicePromptVi: 'Để quá trình bắt nhịp minh bạch, chúng tôi thiết lập nhịp họp hằng tuần, thời gian xử lý rõ ràng và đầu việc song phương.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý yêu cầu khách hàng trong 5 giây!', en: 'Day 6: Speed Drill on client onboarding & expectations!' },
    },
    {
      dayNumber: 6,
      slug: 'w193-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đón tiếp khách hàng & Chốt kỳ vọng', en: 'Speed Drill: Client Onboarding' },
      subtitle: { vi: 'Giữ ranh giới khéo léo trong 5 giây', en: 'Handle client asks diplomatically in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi khách hàng hỏi đầu mối, đòi thêm việc ngoài gói hoặc ép tiến độ quá gấp.',
        en: 'Respond tactfully to questions about contacts, scope creep, rushed timelines, and next steps.',
      },
      intro: {
        vi: 'Khách hàng mới luôn thử ranh giới của bạn trong tuần đầu. Hãy trả lời vừa thân thiện vừa chuyên nghiệp trong 5 giây!',
        en: 'New clients always test boundaries in week one. Respond warmly yet firmly within 5 seconds!',
      },
      vocab: [
        { en: 'set the tone', ipa: '/set ðə toʊn/', vi: 'định hình không khí/tiêu chuẩn hợp tác', example: 'A structured kickoff sets the tone for the whole year.', exampleVi: 'Một buổi khởi động bài bản định hình chuẩn mực hợp tác cho cả năm.' },
      ],
      patterns: [
        {
          en: 'To [set the tone] clearly, [policy/cadence], whereas [extra item] goes through [change request].',
          vi: 'Để [định hình chuẩn] rõ ràng, [chính sách/nhịp độ], còn [hạng mục thêm] sẽ qua [yêu cầu thay đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'cadence · mutual · compromise',
          ipa: '/ˈkeɪ.dəns · ˈmjuː.tʃu.əl · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Phát âm rõ âm cuối /z/ ở "compromise".', en: 'End "compromise" with a clear /z/.' },
          example: 'cadence · mutual · compromise',
        },
      ],
      audioLines: [
        'We would love to help—custom additions are handled through a quick change request so timelines stay clear!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill khách hàng mới.', en: 'Complete all 5 client onboarding Speed Drill prompts.' },
      ],
      voicePromptEn: 'A structured kickoff call sets the tone for mutual accountability all year.',
      voicePromptVi: 'Một buổi khởi động bài bản sẽ định hình chuẩn mực trách nhiệm song phương suốt cả năm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai buổi Kickoff với khách hàng doanh nghiệp Hannah!', en: 'Day 7: Role-play a client kickoff call with Hannah!' },
      speedDrill: [
        {
          id: 'w193-sd1',
          questionEn: 'How do you introduce yourself as the main contact and set a meeting rhythm?',
          questionVi: 'Bạn tự giới thiệu là đầu mối chính và chốt nhịp họp định kỳ thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I will be your primary point of contact, and we will hold a weekly check-in cadence every Tuesday.',
          hintVi: 'Dùng "point of contact" và "weekly check-in cadence".',
        },
        {
          id: 'w193-sd2',
          questionEn: 'What do you say when a client asks for extra custom work for free?',
          questionVi: 'Bạn nói sao khi khách hàng nhờ làm thêm phần tùy chỉnh ngoài gói miễn phí?',
          responseSeconds: 5,
          modelAnswerEn: 'Standard updates are included, whereas custom additions are handled via a quick change request.',
          hintVi: 'Dùng "change request".',
        },
        {
          id: 'w193-sd3',
          questionEn: 'How do you push back on an unrealistic five-day launch demand?',
          questionVi: 'Bạn từ chối khéo yêu cầu ra mắt phi thực tế trong 5 ngày thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Rushing in five days would compromise quality, so we recommend a phased rollout instead.',
          hintVi: 'Dùng "compromise quality" và "phased rollout".',
        },
        {
          id: 'w193-sd4',
          questionEn: 'How do you explain why you need the client’s brand files before testing?',
          questionVi: 'Bạn giải thích sao về việc cần file thương hiệu của khách trước khi kiểm thử?',
          responseSeconds: 5,
          modelAnswerEn: 'Testing has a hard dependency on your brand assets, so we need them by Thursday to avoid a blocker.',
          hintVi: 'Dùng "dependency" và "blocker".',
        },
        {
          id: 'w193-sd5',
          questionEn: 'How do you close the kickoff call with clear two-way commitments?',
          questionVi: 'Bạn khép lại buổi kickoff với cam kết hai chiều rõ ràng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'On our side, we deliver setup Wednesday; on your side, we need assets Thursday, and I will send a recap.',
          hintVi: 'Dùng "On our side / On your side" và "recap".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w193-roleplay',
      title: { vi: 'Nhập vai: Buổi Kickoff đón khách hàng mới', en: 'Role-Play: Enterprise Client Kickoff' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc vận hành phía khách hàng Hannah', en: '8-turn onboarding kickoff with client Hannah' },
      goal: {
        vi: 'Dẫn dắt buổi kickoff tự tin, chốt nhịp cập nhật, ngăn scope creep, điều chỉnh deadline gấp và khóa hành động hai chiều.',
        en: 'Lead a client kickoff call covering cadence, scope boundaries, phased timelines, and mutual action items.',
      },
      intro: {
        vi: 'Khách hàng mới Hannah rất hào hứng nhưng muốn làm mọi thứ thật nhanh và hỏi thêm vài tính năng ngoài gói. Hãy vừa giữ thiện cảm vừa chốt kỳ vọng chuẩn B2!',
        en: 'New client Hannah is eager to move fast and asks for a few extras outside her package. Stay warm, transparent, and firm on expectations.',
      },
      vocab: [
        { en: 'alignment', ipa: '/əˈlaɪn.mənt/', vi: 'sự thống nhất, đồng bộ kỳ vọng', example: 'Early alignment prevents ninety percent of client friction.', exampleVi: 'Sự thống nhất sớm giúp ngăn ngừa 90% va chạm với khách hàng.' },
      ],
      patterns: [
        {
          en: 'To keep [alignment] strong, [standard SLA], whereas [custom work] goes through a [change request].',
          vi: 'Để giữ [sự thống nhất] vững chắc, [cam kết tiêu chuẩn], còn [phần tùy chỉnh] sẽ qua [yêu cầu thay đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'alignment · dependency · turnaround',
          ipa: '/əˈlaɪn.mənt · dɪˈpen.dən.si · ˈtɝː.nə.raʊnd/',
          tip: { vi: 'Giữ giọng ấm áp, hợp tác nhưng dứt khoát khi nêu quy trình.', en: 'Keep a warm yet firm tone when stating boundaries.' },
          example: 'alignment · dependency · turnaround',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We are excited to start! Who do we message if we have questions, and how often will we meet?' },
        { speaker: 'B', text: 'I will be your primary point of contact, and we recommend a weekly check-in cadence every Tuesday.' },
        { speaker: 'A', text: 'Can we launch all three regions by next Friday?' },
        { speaker: 'B', text: 'Launching all three in a week would compromise testing, so we recommend a phased rollout starting with Region One.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai Kickoff cùng khách hàng Hannah.', en: 'Complete the 8-turn kickoff role-play with Hannah.' },
      ],
      voicePromptEn: 'I will send a written recap within the hour confirming our weekly cadence and Thursday’s brand asset deadline.',
      voicePromptVi: 'Tôi sẽ gửi bản tóm tắt bằng văn bản trong vòng một giờ tới để xác nhận nhịp họp hằng tuần và hạn gửi tài nguyên vào thứ Năm.',
      nextDayTeaser: { vi: 'Tuần 194: Phối hợp liên phòng ban hiệu quả!', en: 'Week 194: Cross-Department Alignment!' },
      rolePlay: {
        scenario: { vi: 'Dẫn dắt buổi Kickoff đón khách hàng mới Hannah và chốt các kỳ vọng hợp tác.', en: 'Leading an onboarding kickoff call with new client Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Quản lý Khách hàng (Account Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi! We just signed yesterday and are eager to get moving. How will communication work day to day?', vi: 'Chào bạn! Bên mình vừa ký hợp đồng hôm qua và rất háo hức bắt đầu. Trao đổi hằng ngày sẽ vận hành thế nào nhỉ?' },
          { speaker: 'learner', en: 'Welcome aboard, Hannah! I will be your primary point of contact, and we recommend a weekly check-in cadence every Tuesday morning.', vi: 'Chào mừng chị Hannah! Em sẽ là đầu mối liên hệ chính của bên mình, và tụi em đề xuất nhịp cập nhật hằng tuần vào sáng thứ Ba.', hint: { vi: 'Dùng "point of contact" và "weekly check-in cadence".', en: 'Use "point of contact" and "weekly check-in cadence".' } },
          { speaker: 'partner', en: 'Tuesdays work great. Also, can your team build us two custom billing integrations on the side next week?', vi: 'Thứ Ba ổn lắm. À tuần tới đội bạn làm thêm giúp bên mình hai tích hợp thanh toán tùy chỉnh bên lề nhé?' },
          { speaker: 'learner', en: 'Standard dashboards are included with a forty-eight-hour turnaround time, whereas custom integrations are out of scope—we can add them anytime via a quick change request.', vi: 'Bảng điều khiển tiêu chuẩn đã gồm sẵn với thời gian xử lý 48 giờ, còn tích hợp tùy chỉnh nằm ngoài phạm vi—mình có thể thêm bất cứ lúc nào qua yêu cầu thay đổi ạ.', hint: { vi: 'Dùng "turnaround time", "out of scope" và "change request".', en: 'Use "turnaround time", "out of scope", and "change request".' } },
          { speaker: 'partner', en: 'Got it, fair enough. Still, can we launch all three regional portals by next Friday?', vi: 'Hiểu rồi, hợp lý đấy. Dù vậy mình ra mắt cả ba cổng khu vực vào thứ Sáu tới được không?' },
          { speaker: 'learner', en: 'Launching all three in eight days would compromise quality testing. To protect your launch, we recommend a phased rollout starting with your flagship portal.', vi: 'Ra mắt cả ba trong 8 ngày sẽ ảnh hưởng kiểm thử chất lượng. Để bảo vệ đợt ra mắt, tụi em khuyến nghị triển khai theo pha bắt đầu từ cổng chủ lực.', hint: { vi: 'Dùng "compromise quality" và "phased rollout".', en: 'Use "compromise quality" and "phased rollout".' } },
          { speaker: 'partner', en: 'Makes sense. What do you need from my team this week so we do not slow you down?', vi: 'Hợp lý. Vậy tuần này bên mình cần gửi gì để không làm chậm tiến độ của bạn?' },
          { speaker: 'learner', en: 'On our side, we will configure your workspace by Wednesday; on your side, we need your brand assets by Thursday to avoid any blocker. I will send a recap right after this call!', vi: 'Về phía tụi em sẽ thiết lập không gian làm việc trước thứ Tư; về phía chị tụi em cần tài nguyên thương hiệu trước thứ Năm để tránh tắc nghẽn. Em sẽ gửi bản tóm tắt ngay sau cuộc gọi này!', hint: { vi: 'Chốt "On our side / On your side", "blocker" và "recap".', en: 'Confirm mutual actions, "blocker", and "recap".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w193-c1', label: { vi: 'Thiết lập đầu mối, nhịp họp & ranh giới phạm vi', en: 'Clear contact, cadence & scope boundaries' }, description: { vi: 'Dùng chuẩn "point of contact", "cadence", "turnaround time", "change request".', en: 'Prevented scope creep politely and clearly.' }, maxPoints: 5 },
        { id: 'w193-c2', label: { vi: 'Điều chỉnh tiến độ thực tế & Khóa cam kết 2 bên', en: 'Realistic phased timeline & mutual action plan' }, description: { vi: 'Dùng được "compromise", "phased rollout", "blocker", "recap".', en: 'Proposed phased launch and confirmed two-way deliverables.' }, maxPoints: 5 },
        { id: 'w193-c3', label: { vi: 'Giọng điệu thân thiện, minh bạch & chuẩn B2', en: 'Warm, transparent & professional delivery' }, description: { vi: 'Phát âm rõ "cadence", "mutual", "alignment", "dependency".', en: 'Balanced warmth with firm expectations.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_194 = buildWeekLessons({
  weekNumber: 194,
  level: 'Level B1→B2',
  weekTitleVi: 'Phối hợp liên phòng ban hiệu quả',
  weekTitleEn: 'Cross-Department Alignment',
  days: [
    {
      dayNumber: 1,
      slug: 'w194-breaking-down-silos',
      title: { vi: 'Phá vỡ ốc đảo phòng ban & Tìm mục tiêu chung', en: 'Breaking Silos & Finding Shared Goals' },
      subtitle: { vi: 'cross-functional, silo, shared priority, friction, incentivize', en: 'Speak across Engineering, Sales, and Ops without friction' },
      goal: {
        vi: 'Nhận diện xung đột ưu tiên giữa các phòng ban và mở đầu cuộc họp liên phòng ban bằng mục tiêu chung.',
        en: 'Identify competing departmental priorities and anchor cross-functional meetings around a shared goal.',
      },
      intro: {
        vi: 'Sales muốn giao nhanh, Kỹ thuật muốn hệ thống ổn định, Pháp chế muốn an toàn tuyệt đối. Khi các phòng ban làm việc kiểu "ốc đảo" (silo), dự án sẽ kẹt. Tuần 194 giúp bạn nói ngôn ngữ kết nối liên phòng ban.',
        en: 'Sales wants speed, Engineering wants stability, and Legal wants zero risk. When teams operate in silos, projects stall. Learn the B2 language of cross-functional alignment.',
      },
      vocab: [
        { en: 'cross-functional', ipa: '/ˌkrɔːsˈfʌŋk.ʃən.əl/', vi: 'liên phòng ban, đa chức năng', example: 'Our cross-functional squad includes product, sales, and support leads.', exampleVi: 'Nhóm liên phòng ban của chúng tôi gồm trưởng nhóm sản phẩm, kinh doanh và hỗ trợ.' },
        { en: 'silo', ipa: '/ˈsaɪ.loʊ/', vi: 'tình trạng làm việc khép kín, tách biệt giữa các phòng ban', example: 'Weekly syncs help break down silos between marketing and product.', exampleVi: 'Họp đồng bộ hằng tuần giúp phá vỡ sự tách biệt giữa tiếp thị và sản phẩm.' },
        { en: 'friction', ipa: '/ˈfrɪk.ʃən/', vi: 'sự va chạm, ma sát trong phối hợp', example: 'Unclear handoffs create unnecessary friction between teams.', exampleVi: 'Bàn giao thiếu rõ ràng tạo ra ma sát không đáng có giữa các nhóm.' },
        { en: 'shared priority', ipa: '/ʃerd praɪˈɔːr.ə.t̬i/', vi: 'ưu tiên chung cùng hướng tới', example: 'Start by naming one shared priority: keeping enterprise renewals high.', exampleVi: 'Hãy bắt đầu bằng việc gọi tên một ưu tiên chung: giữ tỷ lệ gia hạn khách lớn ở mức cao.' },
        { en: 'incentivize', ipa: '/ɪnˈsen.t̬ə.vaɪz/', vi: 'tạo động lực, khuyến khích (theo KPI)', example: 'Teams clash when they are incentivized by opposite metrics.', exampleVi: 'Các nhóm hay va chạm khi được đo lường bởi những chỉ số trái ngược nhau.' },
      ],
      patterns: [
        {
          en: 'Even though [our teams have different KPIs], we share one [priority]: [delivering a reliable Q3 launch].',
          vi: 'Dù [hai nhóm có KPI khác nhau], chúng ta cùng chung một [ưu tiên]: [ra mắt quý 3 ổn định].',
        },
      ],
      pronunciation: [
        {
          sound: 'silo /ˈsaɪ.loʊ/',
          ipa: '/ˈsaɪ.loʊ/',
          tip: { vi: 'Nhấn âm đầu SAI: SAI-lou.', en: 'Stress SY: SY-loh.' },
          example: 'silo · friction · cross-functional',
        },
      ],
      audioLines: [
        'In any cross-functional project, friction happens when teams work in silos.',
        'Sales is incentivized to close deals fast, whereas Engineering is measured on system stability.',
        'Before debating tasks, let us anchor around our shared priority: retaining our top clients.',
        'When we align on the outcome first, finding a middle ground becomes much easier.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu phối hợp liên phòng ban.', en: 'Listen to the 4 cross-functional alignment lines.' },
        { vi: 'Thu âm 2 câu gọi tên ưu tiên chung giữa hai phòng ban.', en: 'Record 2 sentences naming a shared priority across two teams.' },
      ],
      voicePromptEn: 'Even though our teams track different metrics, we share one priority: a reliable launch for our clients.',
      voicePromptVi: 'Dù hai nhóm theo dõi các chỉ số khác nhau, chúng ta cùng chung một ưu tiên: một đợt ra mắt ổn định cho khách hàng.',
      nextDayTeaser: { vi: 'Ngày 2: Thương lượng đánh đổi nguồn lực giữa hai phòng ban!', en: 'Day 2: Negotiating trade-offs and capacity across departments!' },
    },
    {
      dayNumber: 2,
      slug: 'w194-negotiating-interteam-tradeoffs',
      title: { vi: 'Thương lượng đánh đổi & Năng lực giữa các nhóm', en: 'Negotiating Trade-Offs & Team Capacity' },
      subtitle: { vi: 'bandwidth, meet halfway, bottleneck, deprioritize, feasible', en: 'Find workable compromises when two teams clash' },
      goal: {
        vi: 'Thương lượng giải pháp đôi bên cùng chấp nhận được (meet halfway) khi hai phòng ban xung đột về nguồn lực và tiến độ.',
        en: 'Negotiate a feasible compromise when two departments disagree on capacity or timing.',
      },
      intro: {
        vi: 'Thay vì nói "Team anh đòi hỏi vô lý quá", người điều phối B2 hỏi: "Nếu ta giảm bớt phạm vi này để kịp nguồn lực của nhóm kỹ thuật thì có khả thi không?".',
        en: 'Instead of blaming another department, B2 collaborators surface bandwidth limits and propose ways to meet halfway.',
      },
      vocab: [
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian và nhân lực sẵn có', example: 'Design does not have the bandwidth to rebuild all ten pages this sprint.', exampleVi: 'Nhóm thiết kế không đủ nhân lực để làm lại cả mười trang trong sprint này.' },
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'nhượng bộ một nửa, tìm điểm chung giữa hai bên', example: 'Let us meet halfway: we launch three templates now and seven next month.', exampleVi: 'Hãy gặp nhau ở điểm giữa: ra mắt ba mẫu ngay bây giờ và bảy mẫu tháng sau.' },
        { en: 'deprioritize', ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/', vi: 'tạm hạ mức ưu tiên xuống sau', example: 'To hit Friday’s date, we need to deprioritize custom animations.', exampleVi: 'Để kịp ngày thứ Sáu, ta cần tạm gác các hiệu ứng tùy chỉnh.' },
        { en: 'feasible', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi về mặt thực thi', example: 'Shipping the core flow by Tuesday is feasible if QA starts early.', exampleVi: 'Giao luồng chính trước thứ Ba là khả thi nếu kiểm thử bắt đầu sớm.' },
      ],
      patterns: [
        {
          en: 'Given [Design’s current bandwidth], [full scope] is not [feasible]—could we [meet halfway] by [deprioritizing X]?',
          vi: 'Với [quỹ nhân lực hiện tại của Thiết kế], [toàn bộ phạm vi] chưa [khả thi]—mình có thể [gặp nhau ở điểm giữa] bằng cách [tạm gác X] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/',
          ipa: '/ˈfiː.zə.bəl/',
          tip: { vi: 'Nhấn âm đầu FEE: FEE-zờ-bồl.', en: 'Stress FEE: FEE-zuh-buhl.' },
          example: 'feasible · bandwidth · deprioritize',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Marketing needs all ten landing pages live before Monday’s ad campaign.' },
        { speaker: 'B', text: 'I hear the urgency, though given Design’s bandwidth right now, all ten pages are not feasible by Monday.' },
        { speaker: 'A', text: 'We already booked the ad spend—what can we do?' },
        { speaker: 'B', text: 'Let us meet halfway: if we deprioritize the custom graphics, we can ship your top three pages by Friday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại thương lượng và làm bài quiz 2 câu.', en: 'Listen to the negotiation and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu đề xuất "meet halfway" bằng cách tạm gác một hạng mục.', en: 'Practice proposing a "meet halfway" compromise by deprioritizing one item.' },
      ],
      voicePromptEn: 'Given our current bandwidth, full scope is not feasible, so let us meet halfway by shipping the top three pages first.',
      voicePromptVi: 'Với quỹ nhân lực hiện tại, toàn bộ phạm vi chưa khả thi, vậy hãy gặp nhau ở điểm giữa bằng cách giao ba trang quan trọng nhất trước.',
      nextDayTeaser: { vi: 'Ngày 3: Chốt RACI—Ai làm, Ai duyệt, Ai chịu trách nhiệm!', en: 'Day 3: Clarifying ownership & handoffs across teams!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w194d2-q1',
            question: { vi: 'Tại sao không thể giao cả 10 trang đích trước thứ Hai?', en: 'Why cannot all ten landing pages ship before Monday?' },
            options: ['Design lacks the bandwidth right now', 'Marketing cancelled the ads', 'The website is down'],
            correctIndex: 0,
            explanation: { vi: 'Nhóm thiết kế không đủ quỹ nhân lực (bandwidth) lúc này.', en: 'Design does not have the bandwidth right now.' },
          },
          {
            id: 'w194d2-q2',
            question: { vi: 'Giải pháp "meet halfway" được đề xuất là gì?', en: 'What "meet halfway" compromise is proposed?' },
            options: ['Shipping the top three pages by Friday without custom graphics', 'Delaying for two months', 'Hiring ten freelancers'],
            correctIndex: 0,
            explanation: { vi: 'Tạm gác đồ họa tùy chỉnh để giao 3 trang quan trọng nhất trước thứ Sáu.', en: 'Deprioritizing custom graphics to ship the top three pages by Friday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w194-clarifying-ownership-and-handoffs',
      title: { vi: 'Làm rõ trách nhiệm & Điểm bàn giao giữa các nhóm', en: 'Clarifying Ownership & Cross-Team Handoffs' },
      subtitle: { vi: 'handoff, bottleneck, accountable, sign-off, escalate', en: 'Prevent tasks from falling through the cracks' },
      goal: {
        vi: 'Phân định rõ ai chịu trách nhiệm chính (accountable), quy trình bàn giao và ngưỡng cần báo cáo lên trên (escalate).',
        en: 'Define clear ownership, handoff criteria, and escalation paths across departments.',
      },
      intro: {
        vi: 'Câu nói gây thiệt hại nhất trong công ty là "I thought your team was handling that." Hôm nay bạn học cách chốt rành mạch điểm bàn giao và quy tắc báo cáo khi kẹt.',
        en: '"I thought your team was doing that" is the costliest sentence in business. Learn to lock in handoffs and escalation paths cleanly.',
      },
      vocab: [
        { en: 'handoff', ipa: '/ˈhænd.ɔːf/', vi: 'khâu bàn giao công việc giữa hai nhóm', example: 'Most delays happen during the handoff from Sales to Implementation.', exampleVi: 'Phần lớn chậm trễ xảy ra ở khâu bàn giao từ Kinh doanh sang Triển khai.' },
        { en: 'accountable', ipa: '/əˈkaʊn.t̬ə.bəl/', vi: 'chịu trách nhiệm giải trình cuối cùng', example: 'One person—not a whole committee—should be accountable for launch readiness.', exampleVi: 'Chỉ nên có một người—chứ không phải cả hội đồng—chịu trách nhiệm cuối cùng cho việc sẵn sàng ra mắt.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'báo cáo lên cấp trên để tháo gỡ kịp thời', example: 'If legal review stalls past forty-eight hours, escalate it to me immediately.', exampleVi: 'Nếu khâu rà soát pháp lý kẹt quá 48 giờ, hãy báo lên cho tôi ngay lập tức.' },
        { en: 'fall through the cracks', ipa: '/fɔːl θruː ðə kræks/', vi: 'bị bỏ sót, rơi vào khoảng trống trách nhiệm', example: 'A shared tracker ensures no client request falls through the cracks.', exampleVi: 'Bảng theo dõi chung đảm bảo không yêu cầu nào bị bỏ sót.' },
      ],
      patterns: [
        {
          en: 'To ensure nothing [falls through the cracks], [Team A] owns [the handoff], and if it stalls, we [escalate] within [24 hours].',
          vi: 'Để đảm bảo không có gì [bị bỏ sót], [Nhóm A] phụ trách [bàn giao], và nếu kẹt, ta sẽ [báo cáo lên trên] trong [24 giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'escalate /ˈes.kə.leɪt/',
          ipa: '/ˈes.kə.leɪt/',
          tip: { vi: 'Nhấn âm đầu ES: ES-kờ-layt.', en: 'Stress ES: ES-kuh-layt.' },
          example: 'escalate · accountable · handoff',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Last month, two client requests fell through the cracks between Sales and Support.' },
        { speaker: 'B', text: 'Let us tighten the handoff. Sales will log every requirement before closing, and Support is accountable for kickoff within two days.' },
        { speaker: 'A', text: 'What if billing approval gets stuck?' },
        { speaker: 'B', text: 'If billing takes more than twenty-four hours, escalate it straight to the finance lead.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz 2 câu.', en: 'Listen to the handoff discussion and complete the 2-question quiz.' },
        { vi: 'Nói to câu chốt người chịu trách nhiệm và quy tắc báo cáo khi kẹt.', en: 'Practice stating accountability and an escalation rule.' },
      ],
      voicePromptEn: 'To ensure nothing falls through the cracks, Support owns kickoff and we escalate billing delays after twenty-four hours.',
      voicePromptVi: 'Để không việc nào bị bỏ sót, Hỗ trợ phụ trách khởi động và ta báo cáo lên trên nếu thanh toán kẹt quá hai mươi bốn giờ.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng kết cuộc họp liên phòng ban & Giải quyết bất đồng!', en: 'Day 4: Summarizing cross-team decisions & resolving deadlocks!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w194d3-q1',
            question: { vi: 'Nhóm Hỗ trợ (Support) chịu trách nhiệm gì?', en: 'What is Support accountable for?' },
            options: ['Kickoff within two days', 'Signing sales contracts', 'Writing legal terms'],
            correctIndex: 0,
            explanation: { vi: 'Chịu trách nhiệm tổ chức kickoff trong vòng hai ngày.', en: 'Support is accountable for kickoff within two days.' },
          },
          {
            id: 'w194d3-q2',
            question: { vi: 'Khi nào cần báo cáo lên trưởng bộ phận tài chính (escalate)?', en: 'When should billing delays be escalated?' },
            options: ['After 24 hours', 'After two weeks', 'Never'],
            correctIndex: 0,
            explanation: { vi: 'Nếu khâu thanh toán mất hơn 24 giờ.', en: 'If billing takes more than twenty-four hours.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w194-resolving-deadlocks-and-aligning',
      title: { vi: 'Gỡ thế bế tắc & Chốt đồng thuận liên phòng ban', en: 'Breaking Deadlocks & Confirming Alignment' },
      subtitle: { vi: 'deadlock, consensus, disagree and commit, pilot, unblock', en: 'Move stalled cross-team debates into decisive action' },
      goal: {
        vi: 'Đề xuất cơ chế tháo gỡ bế tắc (như thử nghiệm nhỏ hoặc nguyên tắc "disagree and commit") để cuộc họp không kết thúc trong tranh cãi.',
        en: 'Resolve cross-team deadlocks with small experiments or "disagree and commit" alignment.',
      },
      intro: {
        vi: 'Khi hai trưởng phòng tranh luận bất phân thắng bại, cuộc họp dễ rơi vào bế tắc (deadlock). Người điều phối B2 biết cách đề xuất một phép thử ngắn hạn để lấy dữ liệu thực tế thay vì cãi lý.',
        en: 'When two department heads hit a deadlock, endless debate wastes time. B2 leaders unblock the room with a short data-gathering test or "disagree and commit."',
      },
      vocab: [
        { en: 'deadlock', ipa: '/ˈded.lɑːk/', vi: 'thế bế tắc, không bên nào chịu nhượng bộ', example: 'Instead of staying in a deadlock, let us test both headlines for one week.', exampleVi: 'Thay vì giữ thế bế tắc, hãy thử nghiệm cả hai tiêu đề trong một tuần.' },
        { en: 'unblock', ipa: '/ʌnˈblɑːk/', vi: 'tháo gỡ điểm nghẽn để tiếp tục chạy', example: 'One fifteen-minute call can unblock three waiting teams.', exampleVi: 'Một cuộc gọi 15 phút có thể tháo gỡ cho cả ba nhóm đang chờ.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận chung', example: 'We reached consensus on the launch checklist before noon.', exampleVi: 'Chúng tôi đã đạt đồng thuận về danh sách kiểm tra ra mắt trước trưa.' },
      ],
      patterns: [
        {
          en: 'Rather than staying in a [deadlock], let us [unblock] the team with a [one-week test] and review the data.',
          vi: 'Thay vì mắc kẹt trong [thế bế tắc], hãy [tháo gỡ] cho đội ngũ bằng [bài test một tuần] rồi xem dữ liệu.',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/',
          ipa: '/kənˈsen.səs/',
          tip: { vi: 'Nhấn âm 2 SEN: kờn-SEN-sờs.', en: 'Stress SEN: kuhn-SEN-suhs.' },
          example: 'consensus · deadlock · unblock',
        },
      ],
      audioLines: [
        'We have heard strong arguments from both Product and Sales, and I want to avoid a deadlock.',
        'Rather than debating opinions all afternoon, let us unblock the launch with a seven-day A/B test.',
        'Once we have real conversion data next Monday, we can reach consensus quickly.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tháo gỡ bế tắc và luyện đọc to.', en: 'Listen to the 3 deadlock-breaking lines and read aloud.' },
      ],
      voicePromptEn: 'Rather than staying in a deadlock, let us unblock the launch with a seven-day test and review real data.',
      voicePromptVi: 'Thay vì mắc kẹt trong thế bế tắc, hãy tháo gỡ đợt ra mắt bằng bài thử nghiệm bảy ngày rồi xem dữ liệu thật.',
      nextDayTeaser: { vi: 'Ngày 5: Điều phối đồng thuận liên phòng ban trong 90 giây!', en: 'Day 5: 90-second cross-department alignment summary!' },
    },
    {
      dayNumber: 5,
      slug: 'w194-alignment-monologue',
      title: { vi: 'Tổng hợp: Điều phối liên phòng ban 90 giây', en: 'Review: 90-Second Cross-Team Alignment' },
      subtitle: { vi: 'Mục tiêu chung → Đánh đổi → Bàn giao → Tháo gỡ bế tắc', en: 'Shared goal → Trade-off → Handoff → Unblock' },
      goal: {
        vi: 'Trình bày tóm tắt điều phối giữa nhiều phòng ban trong 60–90 giây mạch lạc, công bằng và hướng tới hành động.',
        en: 'Deliver a balanced 60–90 second cross-functional alignment summary.',
      },
      intro: {
        vi: 'Hôm nay bạn đóng vai người điều phối dự án liên phòng ban: gọi tên mục tiêu chung, chốt nhượng bộ hai chiều, phân công bàn giao và đặt ngưỡng báo cáo.',
        en: 'Step into the cross-functional lead role today: anchor on a shared goal, lock in a trade-off, clarify handoffs, and unblock next steps.',
      },
      vocab: [
        { en: 'sync', ipa: '/sɪŋk/', vi: 'buổi họp đồng bộ thông tin ngắn', example: 'A ten-minute Friday sync keeps all four departments aligned.', exampleVi: 'Buổi đồng bộ 10 phút chiều thứ Sáu giữ cả bốn phòng ban đi cùng hướng.' },
      ],
      patterns: [
        {
          en: 'To break down [silos], we aligned on [shared priority], agreed to [meet halfway], and clarified [handoff + escalation].',
          vi: 'Để phá vỡ [sự tách biệt], ta thống nhất [ưu tiên chung], đồng ý [gặp nhau ở điểm giữa], và làm rõ [bàn giao + báo cáo].',
        },
      ],
      pronunciation: [
        {
          sound: 'cross-functional · consensus · feasible',
          ipa: '/ˌkrɔːsˈfʌŋk.ʃən.əl · kənˈsen.səs · ˈfiː.zə.bəl/',
          tip: { vi: 'Giữ nhịp nhấn đều, tránh nuốt âm giữa của "feasible".', en: 'Keep steady stress and pronounce every syllable of "feasible".' },
          example: 'cross-functional · consensus · feasible',
        },
      ],
      audioLines: [
        'Thanks everyone for joining this cross-functional sync to break down silos before launch.',
        'Even though Sales and Design have different KPIs, our shared priority is hitting Friday’s campaign date.',
        'Given Design’s bandwidth, shipping all ten pages is not feasible, so we agreed to meet halfway with three core pages first.',
        'To ensure nothing falls through the cracks, Marketing owns final copy handoff by Wednesday, and Design is accountable for Thursday delivery.',
        'If any review stalls past twenty-four hours, we will escalate immediately to unblock the team.',
        'That gives us full consensus on next steps without any friction.',
      ],
      missionSteps: [
        { vi: 'Nghe bài điều phối mẫu 2 lần.', en: 'Listen to the model alignment summary twice.' },
        { vi: 'Tự nói 60–90 giây tóm tắt phương án phối hợp hai phòng ban.', en: 'Deliver your own 60–90 second cross-team alignment summary.' },
      ],
      voicePromptEn: 'To break down silos, we met halfway on scope, clarified handoff ownership, and agreed on a twenty-four-hour escalation rule.',
      voicePromptVi: 'Để phá vỡ sự tách biệt, chúng tôi gặp nhau ở điểm giữa về phạm vi, làm rõ trách nhiệm bàn giao và thống nhất quy tắc báo cáo 24 giờ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phối hợp liên phòng ban trong 5 giây!', en: 'Day 6: Speed Drill on cross-department alignment!' },
    },
    {
      dayNumber: 6,
      slug: 'w194-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phối hợp liên phòng ban', en: 'Speed Drill: Cross-Department Alignment' },
      subtitle: { vi: 'Gỡ ma sát và chốt bàn giao trong 5 giây', en: 'Resolve inter-team friction within 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi cần tìm mục tiêu chung, thương lượng nguồn lực, chốt trách nhiệm và phá thế bế tắc.',
        en: 'Respond swiftly to cross-team conflicts, bandwidth limits, handoff gaps, and deadlocks.',
      },
      intro: {
        vi: 'Trong họp liên phòng ban, giữ hòa khí mà vẫn ra quyết định là nghệ thuật. Luyện ngay 5 phản xạ chuẩn B2!',
        en: 'Keep harmony while driving decisions in cross-team meetings. Practice 5 B2 reflexes!',
      },
      vocab: [
        { en: 'middle ground', ipa: '/ˈmɪd.əl ɡraʊnd/', vi: 'điểm dung hòa giữa hai quan điểm', example: 'Both leads worked hard to find a practical middle ground.', exampleVi: 'Cả hai trưởng nhóm đều nỗ lực tìm điểm dung hòa thực tế.' },
      ],
      patterns: [
        {
          en: 'Let us find a [middle ground] so neither [team] hits a [bottleneck].',
          vi: 'Hãy tìm một [điểm dung hòa] để không [nhóm] nào gặp [nút thắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'silo · bandwidth · escalate',
          ipa: '/ˈsaɪ.loʊ · ˈbænd.wɪdθ · ˈes.kə.leɪt/',
          tip: { vi: 'Bật rõ âm /θ/ nhẹ ở cuối "bandwidth".', en: 'Articulate the final /θ/ in "bandwidth".' },
          example: 'silo · bandwidth · escalate',
        },
      ],
      audioLines: [
        'Let us anchor on our shared priority first, then find a practical middle ground on timing!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill liên phòng ban.', en: 'Complete all 5 cross-team Speed Drill prompts.' },
      ],
      voicePromptEn: 'Let us find a practical middle ground so neither team hits a bottleneck before launch.',
      voicePromptVi: 'Hãy tìm điểm dung hòa thực tế để không nhóm nào gặp nút thắt trước ngày ra mắt.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gỡ mâu thuẫn tiến độ với Trưởng phòng Kỹ thuật Leo!', en: 'Day 7: Role-play resolving a launch conflict with Engineering Lead Leo!' },
      speedDrill: [
        {
          id: 'w194-sd1',
          questionEn: 'How do you open a tense meeting between two departments with opposing KPIs?',
          questionVi: 'Bạn mở đầu cuộc họp căng thẳng giữa hai phòng ban có KPI trái ngược thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Even though our KPIs differ, let us anchor on our shared priority: retaining top clients.',
          hintVi: 'Dùng "shared priority".',
        },
        {
          id: 'w194-sd2',
          questionEn: 'How do you say a request is impossible right now and propose a compromise?',
          questionVi: 'Bạn nói yêu cầu hiện chưa khả thi và đề xuất nhượng bộ thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Given our current bandwidth, full scope is not feasible—let us meet halfway with three core pages.',
          hintVi: 'Dùng "bandwidth", "feasible" và "meet halfway".',
        },
        {
          id: 'w194-sd3',
          questionEn: 'How do you prevent tasks from getting lost between Sales and Support?',
          questionVi: 'Bạn ngăn đầu việc bị bỏ sót giữa Kinh doanh và Hỗ trợ thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'To ensure nothing falls through the cracks, Sales owns logging notes and Support owns kickoff.',
          hintVi: 'Dùng "falls through the cracks" và "owns".',
        },
        {
          id: 'w194-sd4',
          questionEn: 'What rule do you set if a legal review gets stuck?',
          questionVi: 'Bạn đặt quy tắc gì nếu khâu rà soát pháp lý bị kẹt?',
          responseSeconds: 4,
          modelAnswerEn: 'If legal review stalls past twenty-four hours, escalate it to me immediately.',
          hintVi: 'Dùng "escalate".',
        },
        {
          id: 'w194-sd5',
          questionEn: 'How do you break a deadlock when two leads cannot agree on a headline?',
          questionVi: 'Bạn phá thế bế tắc khi hai trưởng nhóm không thống nhất được tiêu đề thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Instead of staying in a deadlock, let us unblock the team with a one-week A/B test.',
          hintVi: 'Dùng "deadlock" và "unblock".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w194-roleplay',
      title: { vi: 'Nhập vai: Đồng bộ liên phòng ban trước giờ G', en: 'Role-Play: Cross-Team Launch Sync' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Trưởng phòng Kỹ thuật Leo', en: '8-turn launch alignment with Engineering Lead Leo' },
      goal: {
        vi: 'Thương lượng phạm vi ra mắt giữa Kinh doanh và Kỹ thuật, chốt bàn giao rõ ràng và quy tắc báo cáo khi kẹt.',
        en: 'Align Sales and Engineering on launch scope, handoffs, escalation rules, and deadlock resolution.',
      },
      intro: {
        vi: 'Trưởng phòng Kỹ thuật Leo đang quá tải và phản đối yêu cầu ra mắt gấp từ bên Kinh doanh. Hãy đóng vai người điều phối để hai bên tìm thấy điểm chung!',
        en: 'Engineering Lead Leo is overloaded and pushing back on Sales’s launch request. Step in to align both teams around a workable plan.',
      },
      vocab: [
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'giải pháp dung hòa hai bên', example: 'A smart compromise protects system stability without missing the trade show.', exampleVi: 'Một giải pháp dung hòa thông minh bảo vệ độ ổn định hệ thống mà không lỡ hội chợ.' },
      ],
      patterns: [
        {
          en: 'I hear [your concern about bandwidth], so let us [meet halfway] and clarify [who is accountable].',
          vi: 'Tôi hiểu [nỗi lo về nhân lực của anh], vậy hãy [gặp nhau ở điểm giữa] và làm rõ [ai chịu trách nhiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountable · consensus · feasible',
          ipa: '/əˈkaʊn.t̬ə.bəl · kənˈsen.səs · ˈfiː.zə.bəl/',
          tip: { vi: 'Giữ giọng khách quan, không đứng về một phe nào.', en: 'Maintain an objective, unifying tone.' },
          example: 'accountable · consensus · feasible',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Sales promised five new dashboard widgets by Friday, and my engineers do not have the bandwidth.' },
        { speaker: 'B', text: 'I hear you, Leo. Our shared priority is a stable demo—could we meet halfway by shipping the top two widgets first?' },
        { speaker: 'A', text: 'Two widgets is feasible if Product finalizes copy today.' },
        { speaker: 'B', text: 'Great—Product owns copy by five, and if QA hits any blocker, we escalate within four hours.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai điều phối với Trưởng phòng Kỹ thuật Leo.', en: 'Complete the 8-turn cross-team sync role-play with Leo.' },
      ],
      voicePromptEn: 'Two widgets are feasible if Product owns copy today, and we escalate any QA blocker within four hours.',
      voicePromptVi: 'Hai tiện ích là khả thi nếu Sản phẩm chốt nội dung hôm nay, và ta báo cáo ngay mọi rào cản kiểm thử trong bốn giờ.',
      nextDayTeaser: { vi: 'Tuần 195: Trình bày bài nói 5 phút chuẩn B2 (Keynote)!', en: 'Week 195: Delivering a 5-Minute Keynote!' },
      rolePlay: {
        scenario: { vi: 'Điều phối mâu thuẫn tiến độ giữa Kinh doanh và Kỹ thuật cùng Trưởng phòng Leo.', en: 'Resolving a launch scope clash between Sales and Engineering with Leo.' },
        partnerName: 'Leo',
        learnerRole: 'Điều phối viên Dự án (Cross-Functional Lead)',
        lines: [
          { speaker: 'partner', en: 'Honestly, there is real friction right now—Sales promised five custom features by Friday, and my team has zero bandwidth.', vi: 'Thật lòng đang có ma sát lớn—Kinh doanh hứa 5 tính năng tùy chỉnh trước thứ Sáu mà đội mình không còn chút nhân lực nào.' },
          { speaker: 'learner', en: 'I hear your frustration, Leo. Even though Sales and Engineering track different KPIs, our shared priority is a stable client demo on Friday.', vi: 'Mình hiểu sự bức xúc của Leo. Dù Kinh doanh và Kỹ thuật theo dõi KPI khác nhau, ưu tiên chung của ta là buổi demo ổn định vào thứ Sáu.', hint: { vi: 'Dùng "shared priority" để hạ nhiệt và kết nối hai nhóm.', en: 'Use "shared priority" to defuse friction.' } },
          { speaker: 'partner', en: 'Sure, stability matters—but all five features in four days is simply not feasible.', vi: 'Tất nhiên ổn định rất quan trọng—nhưng cả 5 tính năng trong 4 ngày thì không khả thi.' },
          { speaker: 'learner', en: 'Agreed. Let us meet halfway: if we deprioritize the three secondary charts, is shipping the top two core features feasible by Friday?', vi: 'Đồng ý. Mình gặp nhau ở điểm giữa nhé: nếu tạm gác ba biểu đồ phụ, việc giao hai tính năng cốt lõi trước thứ Sáu có khả thi không?', hint: { vi: 'Dùng "meet halfway", "deprioritize" và "feasible".', en: 'Use "meet halfway", "deprioritize", and "feasible".' } },
          { speaker: 'partner', en: 'Two core features are feasible, as long as Product does not change the requirements mid-week.', vi: 'Hai tính năng cốt lõi thì khả thi, miễn là bên Sản phẩm không đổi yêu cầu giữa tuần.' },
          { speaker: 'learner', en: 'To ensure nothing falls through the cracks, Product is accountable for locking specs by 5 p.m. today, and any handoff delay gets escalated immediately.', vi: 'Để không việc nào bị bỏ sót, Sản phẩm chịu trách nhiệm chốt đặc tả trước 5 giờ chiều nay, và mọi chậm trễ bàn giao sẽ báo cáo lên ngay.', hint: { vi: 'Dùng "falls through the cracks", "accountable" và "escalated".', en: 'Use "falls through the cracks", "accountable", and "escalated".' } },
          { speaker: 'partner', en: 'What if Sales still insists on adding a third widget before the demo?', vi: 'Thế nếu Kinh doanh vẫn khăng khăng đòi thêm tiện ích thứ ba trước buổi demo thì sao?' },
          { speaker: 'learner', en: 'Rather than hitting a deadlock, we will unblock the demo with these two features and test the third next sprint—do we have consensus?', vi: 'Thay vì rơi vào thế bế tắc, tụi mình sẽ tháo gỡ buổi demo bằng hai tính năng này và thử cái thứ ba ở sprint tới—mình thống nhất thế nhé?', hint: { vi: 'Dùng "deadlock", "unblock" và "consensus".', en: 'Use "deadlock", "unblock", and "consensus".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w194-c1', label: { vi: 'Kết nối mục tiêu chung & Thương lượng điểm giữa', en: 'Shared priority & middle-ground negotiation' }, description: { vi: 'Dùng chuẩn "shared priority", "bandwidth", "meet halfway", "deprioritize".', en: 'Balanced Sales urgency with Engineering capacity.' }, maxPoints: 5 },
        { id: 'w194-c2', label: { vi: 'Chốt trách nhiệm bàn giao & Tháo gỡ bế tắc', en: 'Clear handoffs, escalation & deadlock break' }, description: { vi: 'Dùng được "accountable", "escalate", "deadlock", "consensus".', en: 'Locked in accountability and reached consensus.' }, maxPoints: 5 },
        { id: 'w194-c3', label: { vi: 'Thái độ trung lập, xây dựng & phát âm chuẩn B2', en: 'Objective, constructive tone & B2 clarity' }, description: { vi: 'Phát âm rõ "feasible", "consensus", "escalate", "silo".', en: 'Kept a calm, unifying tone throughout.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_195 = buildWeekLessons({
  weekNumber: 195,
  level: 'Level B1→B2',
  weekTitleVi: 'Trình bày bài nói 5 phút chuẩn B2',
  weekTitleEn: 'Delivering a 5-Minute Keynote',
  days: [
    {
      dayNumber: 1,
      slug: 'w195-keynote-three-act-arc',
      title: { vi: 'Cấu trúc 3 hồi cho bài Keynote 5 phút', en: 'The 3-Act Arc for a 5-Minute Keynote' },
      subtitle: { vi: 'keynote, narrative arc, tension, turning point, call to action', en: 'Structure a 5-minute talk that inspires and informs' },
      goal: {
        vi: 'Thiết kế khung bài nói 5 phút theo cấu trúc 3 hồi: Thực trạng & Căng thẳng → Bước ngoặt & Bằng chứng → Tầm nhìn & Hành động.',
        en: 'Structure a 5-minute keynote around a 3-act narrative arc: Tension → Turning Point → Vision & Action.',
      },
      intro: {
        vi: 'Một bài nói 5 phút (khoảng 650–700 từ) nghe tưởng ngắn nhưng rất dễ lan man nếu thiếu khung xương. Tuần 195 giúp bạn làm chủ sân khấu trong đúng 5 phút chuẩn B2.',
        en: 'Five minutes—about 650 words—flies by fast. Without a tight three-act arc, speakers either rush through slides or run out of time. Master the 5-minute B2 keynote this week.',
      },
      vocab: [
        { en: 'narrative arc', ipa: '/ˈner.ə.t̬ɪv ɑːrk/', vi: 'mạch dẫn chuyện (mở – cao trào – kết)', example: 'A clear narrative arc keeps listeners hooked from minute one to five.', exampleVi: 'Mạch dẫn chuyện rõ ràng giữ người nghe cuốn hút từ phút đầu đến phút thứ năm.' },
        { en: 'turning point', ipa: '/ˈtɝː.nɪŋ pɔɪnt/', vi: 'bước ngoặt chuyển biến', example: 'Our turning point came when we listened to frontline support staff.', exampleVi: 'Bước ngoặt đến khi chúng tôi lắng nghe nhân viên hỗ trợ tuyến đầu.' },
        { en: 'rule of three', ipa: '/ruːl əv θriː/', vi: 'quy tắc bộ ba (3 ý dễ nhớ nhất)', example: 'Use the rule of three so your audience remembers your core pillars.', exampleVi: 'Dùng quy tắc bộ ba để khán giả nhớ ba trụ cột chính của bạn.' },
        { en: 'pacing', ipa: '/ˈpeɪ.sɪŋ/', vi: 'nhịp độ nhanh chậm khi nói', example: 'Good pacing means spending one minute on the hook and three on the core.', exampleVi: 'Nhịp độ tốt nghĩa là dành một phút cho mở đầu và ba phút cho phần lõi.' },
      ],
      patterns: [
        {
          en: 'For years, [old belief]. The [turning point] came when [insight], proving three things: [1, 2, and 3].',
          vi: 'Nhiều năm qua, [niềm tin cũ]. [Bước ngoặt] đến khi [nhận thức mới], chứng minh ba điều: [1, 2, và 3].',
        },
      ],
      pronunciation: [
        {
          sound: 'narrative /ˈner.ə.t̬ɪv/',
          ipa: '/ˈner.ə.t̬ɪv/',
          tip: { vi: 'Nhấn âm đầu NER: NER-ờ-tiv.', en: 'Stress NER: NER-uh-tiv.' },
          example: 'narrative · turning point · pacing',
        },
      ],
      audioLines: [
        'Five minutes is plenty of time to inspire action if you follow a three-act narrative arc.',
        'Spend minute one framing the tension—what is broken and why it matters right now.',
        'Spend minutes two to four on the turning point and three concrete proof points, using the rule of three.',
        'Save your final minute for a memorable vision and one clear call to action.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 nguyên tắc bố cục Keynote 5 phút.', en: 'Listen to the 4 principles of a 5-minute keynote arc.' },
        { vi: 'Phác thảo miệng 3 hồi cho chủ đề Keynote của riêng bạn.', en: 'Speak a quick 3-act outline for your own keynote topic.' },
      ],
      voicePromptEn: 'Our turning point came when we listened to frontline teams, proving three things: speed, clarity, and trust.',
      voicePromptVi: 'Bước ngoặt đến khi chúng tôi lắng nghe đội ngũ tuyến đầu, chứng minh ba điều: tốc độ, sự rõ ràng và niềm tin.',
      nextDayTeaser: { vi: 'Ngày 2: Kỹ thuật nhấn giọng, ngắt nghỉ (Pauses) & Nhịp điệu sân khấu!', en: 'Day 2: Vocal emphasis, strategic pauses & stage rhythm!' },
    },
    {
      dayNumber: 2,
      slug: 'w195-vocal-delivery-and-pauses',
      title: { vi: 'Nghệ thuật ngắt nghỉ & Nhấn trọng âm sân khấu', en: 'Strategic Pauses & Vocal Emphasis' },
      subtitle: { vi: 'strategic pause, cadence, emphasize, monotone, project your voice', en: 'Use silence and pitch variation to sound authoritative' },
      goal: {
        vi: 'Sử dụng khoảng lặng 1–2 giây (strategic pause) và nhấn âm rõ ràng để thông điệp Keynote có sức nặng.',
        en: 'Use strategic pauses and vocal emphasis to give key ideas weight without rushing.',
      },
      intro: {
        vi: 'Khi hồi hộp, người nói thường nói nhanh liên tục không nghỉ để cho mau hết bài—và điều đó làm mất hết uy lực. Một khoảng lặng 2 giây trước hoặc sau câu chốt có sức mạnh hơn cả chục tính từ.',
        en: 'Nervous speakers rush to finish, flattening their message into a monotone. A two-second strategic pause before or after a key claim commands far more attention.',
      },
      vocab: [
        { en: 'strategic pause', ipa: '/strəˈtiː.dʒɪk pɔːz/', vi: 'khoảng ngắt nghỉ có chủ đích', example: 'A two-second strategic pause lets a bold statistic sink in.', exampleVi: 'Khoảng ngắt nghỉ có chủ đích hai giây giúp con số ấn tượng thấm vào người nghe.' },
        { en: 'monotone', ipa: '/ˈmɑː.nə.toʊn/', vi: 'giọng đều đều, thiếu lên xuống', example: 'Vary your pitch on key verbs to avoid sounding monotone.', exampleVi: 'Thay đổi cao độ ở các động từ chính để tránh giọng đều đều.' },
        { en: 'sink in', ipa: '/sɪŋk ɪn/', vi: 'thấm thía, ngấm vào tâm trí người nghe', example: 'Pause after your closing line so the message can sink in.', exampleVi: 'Hãy dừng lại sau câu kết để thông điệp kịp ngấm vào người nghe.' },
        { en: 'underscore', ipa: '/ˌʌn.dɚˈskɔːr/', vi: 'nhấn mạnh, làm nổi bật tầm quan trọng', example: 'Slowing down on the final three words underscores your commitment.', exampleVi: 'Nói chậm lại ở ba từ cuối giúp nhấn mạnh cam kết của bạn.' },
      ],
      patterns: [
        {
          en: 'Wait two seconds after [bold claim] to let it [sink in], then [underscore] [the human impact].',
          vi: 'Đợi hai giây sau [tuyên bố mạnh] để ý đó [kịp ngấm], rồi [nhấn mạnh] [tác động tới con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'underscore /ˌʌn.dɚˈskɔːr/',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          tip: { vi: 'Nhấn âm 3 SKOR: un-đờr-SKOR.', en: 'Stress SKOR: uhn-der-SKOR.' },
          example: 'underscore · monotone · sink in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel like my five-minute talk sounds rushed when I practice it.' },
        { speaker: 'B', text: 'Try adding a two-second strategic pause right after your opening question so it can sink in.' },
        { speaker: 'A', text: 'Won’t two seconds of silence feel awkward?' },
        { speaker: 'B', text: 'To you, maybe—to the audience, it sounds confident and underscores your main point instead of a fast monotone.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 2 câu.', en: 'Listen to the coaching tip and complete the 2-question quiz.' },
        { vi: 'Đọc câu mẫu và thử dừng đúng 2 giây trước vế cuối.', en: 'Read the voice prompt and pause a full 2 seconds before the final clause.' },
      ],
      voicePromptEn: 'Forty percent of projects stall before launch—and yet, fixing just one handoff changes everything.',
      voicePromptVi: 'Bốn mươi phần trăm dự án chững lại trước khi ra mắt—nhưng chỉ cần sửa một điểm bàn giao sẽ thay đổi tất cả.',
      nextDayTeaser: { vi: 'Ngày 3: Dùng phép ẩn dụ & Câu chốt truyền cảm hứng!', en: 'Day 3: Memorable metaphors & inspiring closing lines!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w195d2-q1',
            question: { vi: 'Khoảng ngắt nghỉ 2 giây sau câu hỏi mở đầu có tác dụng gì?', en: 'What does a 2-second strategic pause after the opening question do?' },
            options: ['Lets the point sink in and sounds confident', 'Makes the audience leave', 'Shortens the talk'],
            correctIndex: 0,
            explanation: { vi: 'Giúp ý kịp ngấm vào người nghe và tạo cảm giác tự tin.', en: 'It lets the point sink in and sounds confident.' },
          },
          {
            id: 'w195d2-q2',
            question: { vi: 'Nói nhanh đều đều dễ mắc lỗi gì?', en: 'What problem does rushing create?' },
            options: ['Sounding monotone', 'Speaking too loudly', 'Forgetting slides'],
            correctIndex: 0,
            explanation: { vi: 'Dễ bị giọng đều đều (monotone) thiếu điểm nhấn.', en: 'It creates a fast monotone.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w195-metaphors-and-memorable-closings',
      title: { vi: 'Hình ảnh ẩn dụ & Câu kết đọng lại sâu sắc', en: 'Vivid Metaphors & Memorable Closings' },
      subtitle: { vi: 'analogy, resonate, echo, rallying cry, memorable', en: 'Craft closing lines your audience quotes afterward' },
      goal: {
        vi: 'Dùng một phép so sánh/ẩn dụ đơn giản để giải thích ý phức tạp và kết bài Keynote bằng câu chốt vòng lại ý mở đầu.',
        en: 'Use a vivid analogy for complex ideas and close your keynote by echoing your opening hook.',
      },
      intro: {
        vi: 'Khán giả quên 80% chi tiết sau 24 giờ, nhưng họ nhớ rất lâu một hình ảnh ẩn dụ hay và một câu kết vòng lại (bookend) câu mở đầu.',
        en: 'Audiences forget 80% of details within 24 hours, yet they remember a crisp analogy and a closing line that echoes your opening hook.',
      },
      vocab: [
        { en: 'analogy', ipa: '/əˈnæl.ə.dʒi/', vi: 'phép so sánh tương đồng (giúp dễ hiểu)', example: 'Think of onboarding like a relay race—winning depends on clean baton passes.', exampleVi: 'Hãy nghĩ về đón tiếp khách như chạy tiếp sức—chiến thắng nằm ở pha trao gậy mượt.' },
        { en: 'bookend', ipa: '/ˈbʊk.end/', vi: 'kỹ thuật kết bài vòng lại ý mở đầu', example: 'Bookending your keynote by answering your opening question creates closure.', exampleVi: 'Vòng lại bài nói bằng cách trả lời câu hỏi mở đầu tạo cảm giác trọn vẹn.' },
        { en: 'rallying cry', ipa: '/ˈræl.i.ɪŋ kraɪ/', vi: 'khẩu hiệu truyền cảm hứng hành động', example: 'End with a short rallying cry rather than a generic "thank you".', exampleVi: 'Hãy kết bằng một thông điệp truyền cảm hứng ngắn thay vì chỉ nói "cảm ơn".' },
      ],
      patterns: [
        {
          en: 'Think of [process] like [analogy]: when [one part slows down], [the whole system stalls].',
          vi: 'Hãy hình dung [quy trình] giống như [phép so sánh]: khi [một phần chậm lại], [cả hệ thống sẽ chững lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'analogy /əˈnæl.ə.dʒi/',
          ipa: '/əˈnæl.ə.dʒi/',
          tip: { vi: 'Nhấn âm 2 NAL: ờ-NÁL-ờ-ji.', en: 'Stress NAL: uh-NAL-uh-jee.' },
          example: 'analogy · bookend · rallying cry',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Think of cross-team alignment like a relay race: even the fastest runner loses if the baton drops at the handoff.' },
        { speaker: 'B', text: 'I love that analogy—it makes handoff friction visual right away.' },
        { speaker: 'A', text: 'And to bookend the talk, I close by answering my opening question: we do not need more hours—we need cleaner handoffs.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Luyện nói một phép so sánh "Think of X like..." cho công việc của bạn.', en: 'Practice a "Think of X like..." analogy for your own work.' },
      ],
      voicePromptEn: 'Think of alignment like a relay race: speed means nothing if we drop the baton at the handoff.',
      voicePromptVi: 'Hãy nghĩ về sự phối hợp như chạy tiếp sức: tốc độ chẳng nghĩa lý gì nếu ta làm rơi gậy ở khâu bàn giao.',
      nextDayTeaser: { vi: 'Ngày 4: Xử lý sự cố sân khấu (quên ý, lỗi slide) như diễn giả chuyên nghiệp!', en: 'Day 4: Recovering gracefully from stage glitches!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w195d3-q1',
            question: { vi: 'Phép so sánh chạy tiếp sức dùng để minh họa điều gì?', en: 'What does the relay race analogy illustrate?' },
            options: ['Handoff friction between teams', 'Marathon training', 'Hiring athletes'],
            correctIndex: 0,
            explanation: { vi: 'Minh họa sự cố ở khâu bàn giao giữa các phòng ban.', en: 'It illustrates handoff friction between teams.' },
          },
          {
            id: 'w195d3-q2',
            question: { vi: 'Kỹ thuật "bookend" ở cuối bài nói làm gì?', en: 'What does bookending the talk do?' },
            options: ['Answers the opening question at the end', 'Reads the table of contents', 'Skips the conclusion'],
            correctIndex: 0,
            explanation: { vi: 'Trả lời lại câu hỏi đã đặt ra ở phần mở đầu.', en: 'It answers the opening question at the close.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w195-recovering-from-glitches',
      title: { vi: 'Xử lý sự cố kỹ thuật & Quên ý trên sân khấu', en: 'Recovering Gracefully from Glitches & Blanks' },
      subtitle: { vi: 'glitch, lose my train of thought, improvise, poise, unfazed', en: 'Stay calm when slides freeze or your mind goes blank' },
      goal: {
        vi: 'Giữ bình tĩnh và tiếp tục bài nói mượt mà khi màn hình tắt, mất kết nối hoặc lỡ quên ý giữa chừng.',
        en: 'Recover smoothly without apologizing excessively when slides fail or you briefly lose your train of thought.',
      },
      intro: {
        vi: 'Slide bị đứng hay bỗng nhiên quên ý xảy ra với cả những diễn giả giỏi nhất. Bí quyết B2: không hoảng loạn, không xin lỗi rối rít—nói tiếp câu chuyện mà không cần slide.',
        en: 'Slides freeze and minds go blank—even for seasoned speakers. Never panic or over-apologize; pivot smoothly to the core story.',
      },
      vocab: [
        { en: 'lose my train of thought', ipa: '/luːz maɪ treɪn əv θɔːt/', vi: 'bỗng quên mất mạch đang định nói', example: 'If you lose your train of thought, take a sip of water and glance at your three pillars.', exampleVi: 'Nếu lỡ quên mạch nói, hãy nhấp ngụm nước và liếc nhanh ba trụ cột chính.' },
        { en: 'unfazed', ipa: '/ʌnˈfeɪzd/', vi: 'không hề nao núng, vẫn điềm tĩnh', example: 'When the projector died, she continued unfazed without her slides.', exampleVi: 'Khi máy chiếu tắt, cô ấy vẫn điềm tĩnh nói tiếp không cần slide.' },
        { en: 'glitch', ipa: '/ɡlɪtʃ/', vi: 'trục trặc kỹ thuật nhỏ', example: 'While we sort out that screen glitch, let me share the headline story.', exampleVi: 'Trong lúc xử lý trục trặc màn hình, hãy để tôi chia sẻ câu chuyện chính.' },
      ],
      patterns: [
        {
          en: 'While [IT sorts out that screen glitch], let me [walk you through] [the core takeaway] without the slide.',
          vi: 'Trong lúc [kỹ thuật xử lý trục trặc màn hình], hãy để tôi [trình bày] [thông điệp chính] mà không cần slide.',
        },
      ],
      pronunciation: [
        {
          sound: 'unfazed /ʌnˈfeɪzd/',
          ipa: '/ʌnˈfeɪzd/',
          tip: { vi: 'Nhấn âm 2 FAYZD: un-FAYZD.', en: 'Stress FAYZD: uhn-FAYZD.' },
          example: 'unfazed · glitch · train of thought',
        },
      ],
      audioLines: [
        'While we wait for the slide deck to reload, let me paint the picture directly.',
        'The core takeaway does not live on the screen—it lives in how we cut approval delays in half.',
        'And there we go—thank you! Picking right back up on pillar two...',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu xử lý sự cố và tập nói với giọng bình thản, tự tin.', en: 'Listen to the 3 recovery lines and practice with a calm, unfazed tone.' },
      ],
      voicePromptEn: 'While we sort out that screen glitch, let me share the core takeaway directly without the slide.',
      voicePromptVi: 'Trong lúc xử lý trục trặc màn hình, hãy để tôi chia sẻ trực tiếp thông điệp cốt lõi mà không cần slide.',
      nextDayTeaser: { vi: 'Ngày 5: Trình bày trọn vẹn bài Keynote mẫu chuẩn B2!', en: 'Day 5: Delivering a complete B2 keynote model!' },
    },
    {
      dayNumber: 5,
      slug: 'w195-full-keynote-delivery',
      title: { vi: 'Tổng hợp: Trình bày bài Keynote chuẩn B2', en: 'Review: Complete B2 Keynote Delivery' },
      subtitle: { vi: '3 hồi + Quy tắc bộ ba + Ẩn dụ + Ngắt nghỉ + Kết vòng lại', en: '3 acts + Rule of Three + Analogy + Pauses + Bookend' },
      goal: {
        vi: 'Trình bày một bài Keynote hoàn chỉnh kết hợp mở đầu ấn tượng, phép ẩn dụ, quy tắc bộ ba và câu kết truyền cảm hứng.',
        en: 'Deliver a polished keynote combining a compelling hook, analogy, rule of three, and bookend closing.',
      },
      intro: {
        vi: 'Ngày 5 là sân khấu của riêng bạn! Hãy nghe bài Keynote mẫu, cảm nhận nhịp ngắt nghỉ 2 giây và tự trình bày lại theo phong cách tự nhiên nhất.',
        en: 'Today is your stage! Listen to the model keynote, feel the strategic pauses, and deliver your own version.',
      },
      vocab: [
        { en: 'inspire action', ipa: '/ɪnˈspaɪr ˈæk.ʃən/', vi: 'truyền cảm hứng hành động', example: 'Great keynotes inform the mind and inspire action.', exampleVi: 'Bài nói hay vừa cung cấp thông tin vừa truyền cảm hứng hành động.' },
      ],
      patterns: [
        {
          en: '[Hook]. Think of it like [analogy]. Our turning point rests on three pillars: [1, 2, 3]. [Bookend closing].',
          vi: '[Mở đầu]. Hãy nghĩ về nó như [ẩn dụ]. Bước ngoặt dựa trên ba trụ cột: [1, 2, 3]. [Kết vòng lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'narrative · analogy · inspire',
          ipa: '/ˈner.ə.t̬ɪv · əˈnæl.ə.dʒi · ɪnˈspaɪr/',
          tip: { vi: 'Giữ nhịp chậm rãi ở câu mở và câu kết.', en: 'Slow down slightly on the opening hook and final rallying cry.' },
          example: 'narrative · analogy · inspire',
        },
      ],
      audioLines: [
        'Good morning. Have you ever noticed how fast teams still feel slow?',
        'Think of our company like a relay team: individual speed means nothing if we drop the baton at the handoff.',
        'Our turning point came when we stopped adding more meetings and started fixing three core habits.',
        'First, clear ownership on every handoff; second, a forty-eight-hour turnaround standard; and third, transparent weekly syncs.',
        'Within one quarter, project delays dropped by thirty-five percent.',
        'So I leave you with this: we do not need more hours in the day—we just need cleaner baton passes. Thank you.',
      ],
      missionSteps: [
        { vi: 'Nghe bài Keynote mẫu 2 lần, để ý khoảng dừng giữa các phần.', en: 'Listen to the model keynote twice, noting pauses between acts.' },
        { vi: 'Tự trình bày bài nói 2–5 phút chuẩn B2.', en: 'Deliver your own 2–5 minute B2 keynote.' },
      ],
      voicePromptEn: 'We do not need more hours in the day—we just need cleaner baton passes between teams.',
      voicePromptVi: 'Chúng ta không cần thêm giờ trong ngày—chúng ta chỉ cần những pha trao gậy mượt hơn giữa các đội ngũ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng biến diễn giả trong 5 giây!', en: 'Day 6: Speed Drill on keynote delivery & stage presence!' },
    },
    {
      dayNumber: 6,
      slug: 'w195-speed-drill',
      title: { vi: 'Phản xạ nhanh: Trình bày Keynote', en: 'Speed Drill: Keynote Delivery' },
      subtitle: { vi: 'Cấu trúc, ẩn dụ và xử lý sự cố trong 5 giây', en: 'Handle keynote structure and stage glitches in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về bố cục 3 hồi, phép ẩn dụ, ngắt nghỉ sân khấu và xử lý trục trặc kỹ thuật.',
        en: 'Respond smoothly on keynote pacing, analogies, strategic pauses, and glitch recovery.',
      },
      intro: {
        vi: 'Sẵn sàng bước lên sân khấu! Luyện 5 tình huống phản xạ nhanh của một diễn giả B2 tự tin.',
        en: 'Step onto the stage! Practice 5 quick B2 speaker reflexes.',
      },
      vocab: [
        { en: 'stage presence', ipa: '/steɪdʒ ˈprez.əns/', vi: 'phong thái làm chủ sân khấu', example: 'Calm pacing and eye contact build instant stage presence.', exampleVi: 'Nhịp nói bình tĩnh và giao tiếp ánh mắt tạo phong thái sân khấu tức thì.' },
      ],
      patterns: [
        {
          en: 'To build [stage presence], slow down for a [strategic pause] and use a [vivid analogy].',
          vi: 'Để tạo [phong thái sân khấu], hãy chậm lại cho một [khoảng nghỉ chủ đích] và dùng [phép ẩn dụ sinh động].',
        },
      ],
      pronunciation: [
        {
          sound: 'presence · analogy · glitch',
          ipa: '/ˈprez.əns · əˈnæl.ə.dʒi · ɡlɪtʃ/',
          tip: { vi: 'Phát âm rõ âm cuối /tʃ/ ở "glitch".', en: 'Release the final /tʃ/ in "glitch".' },
          example: 'presence · analogy · glitch',
        },
      ],
      audioLines: [
        'A two-second pause right before your closing line builds instant stage presence!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill diễn giả.', en: 'Complete all 5 keynote Speed Drill prompts.' },
      ],
      voicePromptEn: 'Calm pacing and strategic pauses build instant stage presence.',
      voicePromptVi: 'Nhịp nói bình tĩnh và khoảng nghỉ có chủ đích tạo nên phong thái sân khấu tức thì.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng duyệt Keynote trước Hội nghị cùng Giám đốc sự kiện Maya!', en: 'Day 7: Role-play a keynote dress rehearsal with Event Director Maya!' },
      speedDrill: [
        {
          id: 'w195-sd1',
          questionEn: 'How do you structure a 5-minute keynote so it never rambles?',
          questionVi: 'Bạn bố cục bài Keynote 5 phút thế nào để không bị lan man?',
          responseSeconds: 5,
          modelAnswerEn: 'Follow a three-act narrative arc: tension in minute one, three proof points, and a strong closing.',
          hintVi: 'Dùng "narrative arc" và "rule of three".',
        },
        {
          id: 'w195-sd2',
          questionEn: 'What should you do right after stating a bold statistic?',
          questionVi: 'Bạn nên làm gì ngay sau khi nêu một con số gây ấn tượng mạnh?',
          responseSeconds: 4,
          modelAnswerEn: 'Add a two-second strategic pause so the number can sink in.',
          hintVi: 'Dùng "strategic pause" và "sink in".',
        },
        {
          id: 'w195-sd3',
          questionEn: 'How can you make a dry process easy to picture?',
          questionVi: 'Bạn làm thế nào để một quy trình khô khan trở nên dễ hình dung?',
          responseSeconds: 5,
          modelAnswerEn: 'Use a simple analogy—think of cross-team alignment like passing a baton in a relay race.',
          hintVi: 'Dùng "analogy".',
        },
        {
          id: 'w195-sd4',
          questionEn: 'What do you say if your slide projector freezes mid-talk?',
          questionVi: 'Bạn nói gì nếu máy chiếu bỗng dưng đứng hình giữa bài nói?',
          responseSeconds: 5,
          modelAnswerEn: 'While we sort out that screen glitch, let me share the core takeaway directly.',
          hintVi: 'Dùng "glitch" và giữ bình tĩnh.',
        },
        {
          id: 'w195-sd5',
          questionEn: 'How do you make your closing line unforgettable?',
          questionVi: 'Bạn làm thế nào để câu kết đọng lại sâu sắc nhất?',
          responseSeconds: 5,
          modelAnswerEn: 'Bookend the talk by echoing your opening question with a clear rallying cry.',
          hintVi: 'Dùng "bookend" và "rallying cry".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w195-roleplay',
      title: { vi: 'Nhập vai: Tổng duyệt Keynote trước Hội nghị', en: 'Role-Play: Keynote Dress Rehearsal' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc sự kiện Maya', en: '8-turn keynote coaching & rehearsal with Maya' },
      goal: {
        vi: 'Trình bày ý tưởng Keynote 5 phút, tinh chỉnh nhịp độ, xử lý thử tình huống mất slide và chốt câu kết truyền cảm hứng.',
        en: 'Refine your 5-minute keynote arc, vocal pacing, glitch recovery, and bookend closing with Maya.',
      },
      intro: {
        vi: 'Ngày mai là hội nghị khách hàng lớn. Giám đốc sự kiện Maya đang tổng duyệt bài Keynote 5 phút cùng bạn—hãy thể hiện phong thái diễn giả chuẩn B2!',
        en: 'Tomorrow is the annual summit. Event Director Maya is running your 5-minute keynote dress rehearsal—show calm stage presence!',
      },
      vocab: [
        { en: 'rehearsal', ipa: '/rɪˈhɝː.səl/', vi: 'buổi tập dượt, tổng duyệt', example: 'One focused rehearsal catches ninety percent of pacing issues.', exampleVi: 'Một buổi tổng duyệt tập trung giúp phát hiện 90% lỗi nhịp độ.' },
      ],
      patterns: [
        {
          en: 'I open with [tension], use [analogy] to frame [three pillars], and [bookend] with [rallying cry].',
          vi: 'Tôi mở đầu bằng [sự căng thẳng], dùng [ẩn dụ] để đóng khung [ba trụ cột], và [kết vòng lại] bằng [thông điệp truyền cảm hứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'rehearsal · strategic · unfazed',
          ipa: '/rɪˈhɝː.səl · strəˈtiː.dʒɪk · ʌnˈfeɪzd/',
          tip: { vi: 'Nhấn âm 2 HER trong "rehearsal": ri-HER-sồl.', en: 'Stress HER in "rehearsal".' },
          example: 'rehearsal · strategic · unfazed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let us run a quick dress rehearsal for tomorrow’s five-minute keynote. How are you pacing the three acts?' },
        { speaker: 'B', text: 'One minute on the hook, three minutes on our turning point and three pillars, and one minute to bookend the close.' },
        { speaker: 'A', text: 'What if the clicker freezes on slide three?' },
        { speaker: 'B', text: 'I stay unfazed—while IT fixes the glitch, I share our relay-race analogy directly.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng duyệt Keynote với Maya.', en: 'Complete the 8-turn keynote rehearsal role-play with Maya.' },
      ],
      voicePromptEn: 'I bookend the keynote by echoing my opening question, then pause two seconds so the rallying cry sinks in.',
      voicePromptVi: 'Tôi kết vòng lại bài nói bằng cách nhắc lại câu hỏi mở đầu, rồi dừng hai giây để thông điệp truyền cảm hứng kịp ngấm.',
      nextDayTeaser: { vi: 'Tuần 196: Checkpoint 17 · Ôn tập tổng hợp Tuần 187–195!', en: 'Week 196: Checkpoint 17 · Weeks 187–195 Review!' },
      rolePlay: {
        scenario: { vi: 'Tổng duyệt bài Keynote 5 phút trước hội nghị cùng Giám đốc sự kiện Maya.', en: 'Running a 5-minute keynote dress rehearsal with Event Director Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Diễn giả chính (Keynote Speaker)',
        lines: [
          { speaker: 'partner', en: 'Welcome to the stage! Before we time your five-minute rehearsal, walk me through your narrative arc.', vi: 'Chào mừng lên sân khấu! Trước khi bấm giờ tổng duyệt 5 phút, bạn tóm tắt mạch dẫn chuyện giúp mình nhé.' },
          { speaker: 'learner', en: 'Sure, Maya. I use a three-act narrative arc: minute one frames the tension, minutes two to four cover our turning point and rule of three, and minute five closes.', vi: 'Được chứ Maya. Mình dùng mạch 3 hồi: phút đầu đặt bối cảnh căng thẳng, phút 2 đến 4 nêu bước ngoặt và quy tắc bộ ba, phút 5 chốt bài.', hint: { vi: 'Dùng "narrative arc", "turning point" và "rule of three".', en: 'Use "narrative arc", "turning point", and "rule of three".' } },
          { speaker: 'partner', en: 'Tight structure. How will you keep the middle section from feeling like a dry list of processes?', vi: 'Bố cục chặt đấy. Bạn làm sao để phần giữa không giống một danh sách quy trình khô khan?' },
          { speaker: 'learner', en: 'I use a simple analogy: think of cross-team alignment like a relay race—speed means nothing if we drop the baton at the handoff.', vi: 'Mình dùng phép so sánh đơn giản: hãy nghĩ về phối hợp liên phòng ban như chạy tiếp sức—tốc độ vô nghĩa nếu làm rơi gậy lúc bàn giao.', hint: { vi: 'Dùng "analogy" và hình ảnh chạy tiếp sức.', en: 'Use "analogy" and the relay race image.' } },
          { speaker: 'partner', en: 'Love that image. Just a note—last time you spoke a bit fast on your key metric.', vi: 'Thích hình ảnh đó đấy. Góp ý nhỏ—lần trước bạn đọc hơi nhanh ở con số chính.' },
          { speaker: 'learner', en: 'Good catch. Right after stating our thirty-five percent improvement, I will add a two-second strategic pause so it can sink in instead of rushing a monotone.', vi: 'Góp ý chuẩn quá. Ngay sau khi nêu mức cải thiện 35%, mình sẽ ngắt nghỉ 2 giây có chủ đích để ý kịp ngấm thay vì nói nhanh đều đều.', hint: { vi: 'Dùng "strategic pause", "sink in" và "monotone".', en: 'Use "strategic pause", "sink in", and "monotone".' } },
          { speaker: 'partner', en: 'Smart. What if the screen glitches during your live talk tomorrow?', vi: 'Thông minh đấy. Thế lỡ màn hình trục trặc ngay lúc bạn đang nói trực tiếp ngày mai thì sao?' },
          { speaker: 'learner', en: 'I will stay unfazed: while tech sorts out the glitch, I will share the story directly and bookend with my rallying cry: cleaner baton passes.', vi: 'Mình sẽ giữ điềm tĩnh: trong lúc kỹ thuật xử lý trục trặc, mình kể trực tiếp câu chuyện và kết vòng lại bằng thông điệp: những pha trao gậy mượt hơn.', hint: { vi: 'Dùng "unfazed", "glitch", "bookend" và "rallying cry".', en: 'Use "unfazed", "glitch", "bookend", and "rallying cry".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w195-c1', label: { vi: 'Bố cục 3 hồi & Phép ẩn dụ sinh động', en: 'Clear 3-act arc & vivid analogy' }, description: { vi: 'Dùng chuẩn "narrative arc", "turning point", "rule of three", "analogy".', en: 'Structured 5-minute pacing and made complex ideas visual.' }, maxPoints: 5 },
        { id: 'w195-c2', label: { vi: 'Kiểm soát nhịp nghỉ & Ứng phó sự cố sân khấu', en: 'Strategic pausing & glitch recovery' }, description: { vi: 'Dùng được "strategic pause", "sink in", "unfazed", "bookend".', en: 'Avoided monotone and handled hypothetical screen failure.' }, maxPoints: 5 },
        { id: 'w195-c3', label: { vi: 'Phong thái sân khấu & phát âm chuẩn B2', en: 'Stage presence & B2 pronunciation' }, description: { vi: 'Phát âm rõ "narrative", "analogy", "rehearsal", "monotone".', en: 'Confident cadence and clear articulation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_196 = buildWeekLessons({
  weekNumber: 196,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 17 · Ôn tập Tuần 187–195',
  weekTitleEn: 'Checkpoint 17 · Weeks 187–195 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'w196-review-openings-and-signposting',
      title: { vi: 'Ôn tập 1: Mở đầu ấn tượng & Chuyển ý mượt (W187–188)', en: 'Review 1: Openings & Signposting (W187–188)' },
      subtitle: { vi: 'compelling hook, upfront, walk through, having said that, circle back', en: 'Revisit high-impact openings and smooth slide transitions' },
      goal: {
        vi: 'Hệ thống lại kỹ năng mở đầu bài nói trong 30 giây và chuyển mạch tự nhiên giữa các phần trình bày.',
        en: 'Consolidate 30-second executive openings and cohesive section transitions.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 17! Tuần 196 tổng hợp toàn bộ Module 2 (Tuần 187–195) về Giao tiếp Điều hành & Thuyết trình. Ngày 1 ôn lại cách mở màn cuốn hút và dẫn dắt người nghe.',
        en: 'Welcome to Checkpoint 17! Week 196 consolidates Module 2 (Weeks 187–195). Day 1 revisits commanding openings and seamless signposting.',
      },
      vocab: [
        { en: 'at stake', ipa: '/æt steɪk/', vi: 'đang bị đặt cược, có nguy cơ ảnh hưởng', example: 'With Q4 renewals at stake, we need a crisp opening.', exampleVi: 'Với việc gia hạn quý 4 đang bị ảnh hưởng, ta cần một mở đầu sắc nét.' },
        { en: 'walk through', ipa: '/wɔːk θruː/', vi: 'dẫn dắt đi qua từng phần', example: 'I will walk you through three areas in under ten minutes.', exampleVi: 'Tôi sẽ dẫn dắt anh chị qua ba phần trong dưới mười phút.' },
        { en: 'having said that', ipa: '/ˈhæv.ɪŋ sed ðæt/', vi: 'tuy nhiên, nói đi cũng phải nói lại', example: 'Traffic surged; having said that, conversion needs work.', exampleVi: 'Lưu lượng tăng vọt; tuy nhiên, tỷ lệ chuyển đổi vẫn cần cải thiện.' },
        { en: 'circle back to', ipa: '/ˈsɝː.kəl bæk tuː/', vi: 'quay lại vấn đề đó sau', example: 'Let me circle back to staffing on slide six.', exampleVi: 'Hãy để tôi quay lại phần nhân sự ở slide sáu.' },
      ],
      patterns: [
        {
          en: 'To [respect your time], here is [the bottom line] upfront, and I will [walk you through] [three parts].',
          vi: 'Để [tôn trọng thời gian của anh chị], đây là [điểm cốt lõi] ngay từ đầu, và tôi sẽ [đi qua] [ba phần].',
        },
      ],
      pronunciation: [
        {
          sound: 'rhetorical · transition · whereas',
          ipa: '/rɪˈtɔːr.ɪ.kəl · trænˈzɪʃ.ən · ˌwerˈæz/',
          tip: { vi: 'Nhấn âm 2 ở cả ba từ để tạo nhịp nói tự nhiên.', en: 'Stress the second syllable on all three words.' },
          example: 'rhetorical · transition · whereas',
        },
      ],
      audioLines: [
        'To respect your time, let me give you the headline upfront: simplifying approvals saves twelve hours a week.',
        'I will walk you through the bottleneck, our pilot results, and the budget.',
        'That wraps up the bottleneck, which brings us to the pilot—having said that, there is one caveat on training.',
        'Hold that thought on hiring; I will circle back to staffing right after this chart.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu ôn tập Tuần 187–188 và đọc nhại theo đúng ngữ điệu.', en: 'Listen to the W187–188 review lines and shadow the intonation.' },
        { vi: 'Thu âm phần mở đầu kèm 1 câu chuyển ý sang phần dữ liệu.', en: 'Record an opening plus one transition into data.' },
      ],
      voicePromptEn: 'To respect your time, here is the headline upfront. That wraps up context, which brings us to our pilot.',
      voicePromptVi: 'Để tiết kiệm thời gian của anh chị, đây là ý chính ngay từ đầu. Phần đó khép lại bối cảnh, dẫn chúng ta sang thử nghiệm.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Biểu đồ, Pitch dự án & Tóm tắt điều hành (W189–191)!', en: 'Day 2: Reviewing Charts, Pitching & Executive Summaries (W189–191)!' },
    },
    {
      dayNumber: 2,
      slug: 'w196-review-charts-pitch-summaries',
      title: { vi: 'Ôn tập 2: Biểu đồ, Pitch & Tóm tắt (W189–191)', en: 'Review 2: Charts, Pitches & Summaries (W189–191)' },
      subtitle: { vi: 'plateau, outlier, break even, mitigate, concise', en: 'Consolidate data storytelling, ROI pitching, and BLUF writing' },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn mô tả xu hướng, chứng minh ROI dự án và tóm tắt điều hành theo nguyên tắc BLUF.',
        en: 'Blend trend narration, ROI justification, and concise BLUF summaries.',
      },
      intro: {
        vi: 'Ngày 2 gom trọn bộ công cụ phân tích và thuyết phục: đọc biến động biểu đồ, giải thích ROI hòa vốn, đề xuất pilot ít rủi ro và tóm tắt súc tích.',
        en: 'Day 2 unites data storytelling, business-case pitching, and executive summaries into one sharp skill set.',
      },
      vocab: [
        { en: 'plateau', ipa: '/plæˈtoʊ/', vi: 'chững lại, đi ngang', example: 'After surging in Q1, growth plateaued briefly in April.', exampleVi: 'Sau khi tăng vọt quý 1, tăng trưởng chững lại nhẹ vào tháng Tư.' },
        { en: 'break even', ipa: '/breɪk ˈiː.vən/', vi: 'hòa vốn', example: 'With monthly savings of $4,000, the tool breaks even in three months.', exampleVi: 'Với mức tiết kiệm 4.000 đô/tháng, công cụ hòa vốn trong ba tháng.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu (rủi ro)', example: 'A four-week pilot mitigates adoption risk before we roll out.', exampleVi: 'Thử nghiệm bốn tuần giảm thiểu rủi ro tiếp nhận trước khi triển khai rộng.' },
        { en: 'quantify', ipa: '/ˈkwɑːn.t̬ə.faɪ/', vi: 'định lượng bằng con số', example: 'Quantify your executive summary so leaders can decide fast.', exampleVi: 'Hãy định lượng bản tóm tắt điều hành để lãnh đạo quyết định nhanh.' },
      ],
      patterns: [
        {
          en: 'Bottom line: [initiative] [breaks even] in [3 months], and a [pilot] [mitigates] [rollout risk].',
          vi: 'Điểm cốt lõi: [sáng kiến] [hòa vốn] trong [3 tháng], và [thử nghiệm] giúp [giảm thiểu] [rủi ro triển khai].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau · viable · implication',
          ipa: '/plæˈtoʊ · ˈvaɪ.ə.bəl · ˌɪm.pləˈkeɪ.ʃən/',
          tip: { vi: 'Kiểm tra lại trọng âm của ba từ khóa B2 hay bị đọc nhầm.', en: 'Double-check stress on these three B2 words.' },
          example: 'plateau · viable · implication',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Give me the sixty-second executive summary of the automation pitch.' },
        { speaker: 'B', text: 'Bottom line: maintaining the status quo costs ten hours a week, and our pilot breaks even in four months.' },
        { speaker: 'A', text: 'And what about that spike on slide five?' },
        { speaker: 'B', text: 'That spike was a one-time outlier; excluding it, growth climbed steadily after plateauing in spring.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và làm bài quiz 2 câu.', en: 'Listen to the review dialogue and complete the 2-question quiz.' },
        { vi: 'Nói to 1 câu kết hợp xu hướng biểu đồ và hiệu quả hoàn vốn.', en: 'Practice one sentence combining a chart trend with break-even ROI.' },
      ],
      voicePromptEn: 'Maintaining the status quo is no longer viable; our four-week pilot mitigates risk and breaks even in three months.',
      voicePromptVi: 'Duy trì hiện trạng không còn khả thi; thử nghiệm bốn tuần giảm thiểu rủi ro và hòa vốn trong ba tháng.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Q&A khó & Đón khách hàng mới (W192–193)!', en: 'Day 3: Reviewing Difficult Q&A & Client Onboarding (W192–193)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w196d2-q1',
            question: { vi: 'Dự án thử nghiệm mất bao lâu để hòa vốn?', en: 'How long does the pilot take to break even?' },
            options: ['Four months', 'Two years', 'One week'],
            correctIndex: 0,
            explanation: { vi: 'Hòa vốn trong vòng bốn tháng.', en: 'It breaks even in four months.' },
          },
          {
            id: 'w196d2-q2',
            question: { vi: 'Đỉnh nhọn trên slide 5 được giải thích là gì?', en: 'How is the spike on slide five explained?' },
            options: ['A one-time outlier', 'A permanent doubling', 'A typing error'],
            correctIndex: 0,
            explanation: { vi: 'Đó chỉ là điểm ngoại lệ một lần (one-time outlier).', en: 'It was a one-time outlier.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w196-review-qa-and-onboarding',
      title: { vi: 'Ôn tập 3: Làm chủ Q&A & Đón khách mới (W192–193)', en: 'Review 3: Difficult Q&A & Client Onboarding (W192–193)' },
      subtitle: { vi: 'unpack, valid point, speculate, change request, phased rollout', en: 'Handle tough pushback and set firm client expectations' },
      goal: {
        vi: 'Ôn lại cách ứng phó phản biện không phòng thủ, từ chối đoán mò và chốt kỳ vọng phạm vi với khách hàng.',
        en: 'Review non-defensive Q&A handling and transparent client boundary setting.',
      },
      intro: {
        vi: 'Ngày 3 tập trung vào giao tiếp hai chiều áp lực cao: vừa bảo vệ uy tín trong phần Q&A, vừa giữ ranh giới hợp đồng khi đón tiếp khách hàng mới.',
        en: 'Day 3 sharpens your high-pressure two-way skills: staying poised in Q&A and setting clear expectations during client onboarding.',
      },
      vocab: [
        { en: 'valid point', ipa: '/ˈvæl.ɪd pɔɪnt/', vi: 'điểm xác đáng, có lý', example: 'Acknowledge a valid point before bridging back to your fix.', exampleVi: 'Hãy công nhận điểm xác đáng trước khi bắc cầu về giải pháp của bạn.' },
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'suy đoán thiếu căn cứ', example: 'Never speculate on exact legal fees—verify and follow up.', exampleVi: 'Đừng bao giờ suy đoán phí pháp lý—hãy xác minh và phản hồi sau.' },
        { en: 'change request', ipa: '/tʃeɪndʒ rɪˈkwest/', vi: 'yêu cầu thay đổi phạm vi', example: 'Custom additions are handled smoothly via a change request.', exampleVi: 'Các phần tùy chỉnh thêm được xử lý mượt qua yêu cầu thay đổi.' },
        { en: 'phased rollout', ipa: '/feɪzd ˈroʊl.aʊt/', vi: 'triển khai chia pha', example: 'A phased rollout protects quality when timelines are tight.', exampleVi: 'Triển khai chia pha bảo vệ chất lượng khi tiến độ gấp.' },
      ],
      patterns: [
        {
          en: 'You raise a [valid point]; I will not [speculate]—let me [verify] and [follow up] by [4 p.m.].',
          vi: 'Anh nêu một [điểm xác đáng]; tôi xin không [suy đoán]—để tôi [xác minh] và [phản hồi] trước [4 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'acknowledge · speculate · cadence',
          ipa: '/əkˈnɑː.lɪdʒ · ˈspek.jə.leɪt · ˈkeɪ.dəns/',
          tip: { vi: 'Giữ giọng bình tĩnh, không vội vã khi trả lời phản biện.', en: 'Maintain a calm, unhurried pace during pushback.' },
          example: 'acknowledge · speculate · cadence',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Can your team add custom integrations by Friday without extra fees?' },
        { speaker: 'B', text: 'You raise a valid point about speed; standard dashboards have a forty-eight-hour turnaround, whereas custom work requires a change request.' },
        { speaker: 'A', text: 'And what is the exact fee for that?' },
        { speaker: 'B', text: 'I do not want to speculate—let me verify with finance and follow up by three o’clock.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời quiz 2 câu.', en: 'Listen to the review exchange and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu công nhận ý kiến và từ chối đoán mò số liệu.', en: 'Practice acknowledging a point and declining to speculate.' },
      ],
      voicePromptEn: 'I do not want to speculate on exact fees, so let me verify with finance and send a written recap by three.',
      voicePromptVi: 'Tôi không muốn suy đoán mức phí chính xác, vậy để tôi xác minh với tài chính và gửi bản tóm tắt trước ba giờ.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Phối hợp liên phòng ban & Keynote 5 phút (W194–195)!', en: 'Day 4: Reviewing Cross-Team Alignment & Keynotes (W194–195)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w196d3-q1',
            question: { vi: 'Tích hợp tùy chỉnh được xử lý thế nào?', en: 'How are custom integrations handled?' },
            options: ['Via a change request', 'Included free by Friday', 'Ignored'],
            correctIndex: 0,
            explanation: { vi: 'Cần thực hiện qua yêu cầu thay đổi (change request).', en: 'They require a change request.' },
          },
          {
            id: 'w196d3-q2',
            question: { vi: 'Người B làm gì khi được hỏi mức phí chính xác?', en: 'What does Speaker B do when asked for the exact fee?' },
            options: ['Refuses to speculate and promises to follow up by 3 p.m.', 'Guesses $1,000', 'Ends the partnership'],
            correctIndex: 0,
            explanation: { vi: 'Không suy đoán và hẹn xác minh với tài chính rồi báo lại trước 3 giờ.', en: 'Refuses to speculate and commits to following up by three o’clock.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w196-review-alignment-and-keynote',
      title: { vi: 'Ôn tập 4: Liên phòng ban & Keynote 5 phút (W194–195)', en: 'Review 4: Cross-Team Alignment & Keynotes (W194–195)' },
      subtitle: { vi: 'shared priority, meet halfway, escalate, strategic pause, analogy', en: 'Unify departments and command the stage' },
      goal: {
        vi: 'Ôn tập cách điều phối xung đột phòng ban và kỹ thuật trình bày Keynote 3 hồi có ẩn dụ và ngắt nghỉ.',
        en: 'Review cross-department negotiation and 3-act keynote storytelling.',
      },
      intro: {
        vi: 'Ngày 4 khép lại vòng ôn tập kiến thức nền bằng hai kỹ năng đỉnh cao của Module 2: gỡ ma sát liên phòng ban và truyền cảm hứng qua bài nói Keynote.',
        en: 'Day 4 completes the module review with your two capstone skills: resolving cross-team friction and delivering inspiring keynotes.',
      },
      vocab: [
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'gặp nhau ở điểm giữa, nhượng bộ hợp lý', example: 'Both departments met halfway to hit the trade show deadline.', exampleVi: 'Cả hai phòng ban đã gặp nhau ở điểm giữa để kịp hạn hội chợ.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'báo cáo lên cấp trên để tháo gỡ', example: 'Escalate any handoff blocker within twenty-four hours.', exampleVi: 'Hãy báo cáo lên trên mọi rào cản bàn giao trong vòng 24 giờ.' },
        { en: 'strategic pause', ipa: '/strəˈtiː.dʒɪk pɔːz/', vi: 'khoảng ngắt nghỉ có chủ đích', example: 'A strategic pause underscores your closing rallying cry.', exampleVi: 'Khoảng nghỉ có chủ đích nhấn mạnh thông điệp kết thúc của bạn.' },
        { en: 'analogy', ipa: '/əˈnæl.ə.dʒi/', vi: 'phép so sánh tương đồng', example: 'The relay-race analogy made handoff delays crystal clear.', exampleVi: 'Phép so sánh chạy tiếp sức làm rõ ngay sự chậm trễ ở khâu bàn giao.' },
      ],
      patterns: [
        {
          en: 'Think of [cross-team alignment] like [a relay race]: [meet halfway], [escalate blockers], and [pass the baton cleanly].',
          vi: 'Hãy nghĩ về [phối hợp liên phòng ban] như [chạy tiếp sức]: [gặp nhau ở điểm giữa], [báo cáo khi kẹt], và [trao gậy mượt mà].',
        },
      ],
      pronunciation: [
        {
          sound: 'escalate · analogy · consensus',
          ipa: '/ˈes.kə.leɪt · əˈnæl.ə.dʒi · kənˈsen.səs/',
          tip: { vi: 'Chú ý nhấn đúng trọng âm từng từ trước khi vào bài tổng hợp ngày 5.', en: 'Lock in word stress before Day 5’s full synthesis.' },
          example: 'escalate · analogy · consensus',
        },
      ],
      audioLines: [
        'In our cross-functional sync, we anchored on one shared priority and met halfway on scope.',
        'Product owns specs today, and any QA blocker gets escalated within four hours.',
        'Think of it like a relay race—speed means nothing without clean baton passes.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu ôn tập Tuần 194–195 và đọc to rõ.', en: 'Listen to the 3 W194–195 review lines and read aloud.' },
      ],
      voicePromptEn: 'We anchored on our shared priority, met halfway on scope, and agreed to escalate blockers within four hours.',
      voicePromptVi: 'Chúng tôi bám sát ưu tiên chung, gặp nhau ở điểm giữa về phạm vi và thống nhất báo cáo rào cản trong bốn giờ.',
      nextDayTeaser: { vi: 'Ngày 5: Bài trình bày tổng hợp 2 phút kết nối toàn bộ Module 2!', en: 'Day 5: 2-minute capstone talk combining all of Module 2!' },
    },
    {
      dayNumber: 5,
      slug: 'w196-capstone-monologue',
      title: { vi: 'Tổng hợp Checkpoint 17: Bài trình bày B2 hoàn chỉnh', en: 'Checkpoint 17 Capstone: 2-Minute Executive Talk' },
      subtitle: { vi: 'Hook → Biểu đồ → Pitch ROI → Kế hoạch phối hợp → Kết vòng lại', en: 'Hook → Data → ROI Pitch → Alignment → Bookend Close' },
      goal: {
        vi: 'Trình bày liền mạch một bài nói điều hành 90–120 giây vận dụng trọn vẹn từ vựng và cấu trúc Tuần 187–195.',
        en: 'Deliver a cohesive 90–120 second executive presentation integrating Weeks 187–195.',
      },
      intro: {
        vi: 'Đây là bài thi nói tổng hợp của Checkpoint 17! Bạn sẽ kết hợp Hook mở màn, chuyển ý mượt mà, mô tả xu hướng, pitch ROI và chốt phối hợp liên phòng ban.',
        en: 'Welcome to your Checkpoint 17 capstone monologue! Combine an executive hook, signposting, chart insight, ROI pitch, and cross-team alignment.',
      },
      vocab: [
        { en: 'capstone', ipa: '/ˈkæp.stoʊn/', vi: 'bài tổng kết đánh dấu hoàn thành chặng', example: 'This capstone talk brings together nine weeks of executive English.', exampleVi: 'Bài nói tổng kết này hội tụ chín tuần tiếng Anh điều hành.' },
      ],
      patterns: [
        {
          en: '[Hook]. Bottom line: [BLUF]. That brings us to [data + driver]. To mitigate risk, we propose [pilot + ROI]. [Bookend close].',
          vi: '[Mở đầu]. Điểm cốt lõi: [BLUF]. Điều đó dẫn tới [dữ liệu + nguyên nhân]. Để giảm rủi ro, đề xuất [thử nghiệm + ROI]. [Kết vòng lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'credibility · trajectory · consensus',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i · trəˈdʒek.tɚ.i · kənˈsen.səs/',
          tip: { vi: 'Giữ nhịp nói điềm tĩnh, ngắt nghỉ đúng chỗ giữa các phần.', en: 'Keep a poised cadence with clean pauses between sections.' },
          example: 'credibility · trajectory · consensus',
        },
      ],
      audioLines: [
        'Have you ever wondered why fast teams still miss launch dates? Think of it like a relay race: speed means nothing if we drop the baton.',
        'Bottom line: consolidating our handoff tracker cuts approval delays by thirty-five percent and breaks even in three months.',
        'That brings us to the data: after plateauing in spring, support tickets surged twenty-eight percent—largely driven by unclear ownership.',
        'Having said that, a full rollout feels risky, so we propose a four-week pilot across Sales and Engineering to mitigate risk.',
        'On our side, Product owns specs by Wednesday; on Engineering’s side, we escalate any blocker within twenty-four hours.',
        'We do not need more hours in the day—we just need cleaner baton passes. I welcome your questions.',
      ],
      missionSteps: [
        { vi: 'Nghe bài tổng hợp mẫu 2 lần và ghi chú bố cục 6 câu.', en: 'Listen to the capstone model twice and note the 6-step flow.' },
        { vi: 'Tự trình bày 90–120 giây không nhìn chữ.', en: 'Deliver your own 90–120 second capstone talk unscripted.' },
      ],
      voicePromptEn: 'Bottom line: our four-week pilot breaks even in three months, and clean handoffs cut approval delays by thirty-five percent.',
      voicePromptVi: 'Điểm cốt lõi: thử nghiệm bốn tuần hòa vốn trong ba tháng, và bàn giao gọn giúp giảm ba mươi lăm phần trăm độ trễ phê duyệt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn Checkpoint 17 trong 5 giây!', en: 'Day 6: Checkpoint 17 Speed Drill across Weeks 187–195!' },
    },
    {
      dayNumber: 6,
      slug: 'w196-checkpoint-speed-drill',
      title: { vi: 'Phản xạ nhanh: Checkpoint 17 (W187–195)', en: 'Checkpoint 17 Speed Drill (W187–195)' },
      subtitle: { vi: 'Tổng hợp 5 tình huống điều hành cốt lõi trong 5 giây', en: '5 core executive scenarios under 5 seconds' },
      goal: {
        vi: 'Kiểm tra phản xạ toàn diện từ mở bài, đọc biểu đồ, pitch dự án, xử lý Q&A đến điều phối liên phòng ban.',
        en: 'Test rapid recall across openings, charts, pitching, Q&A, and cross-team alignment.',
      },
      intro: {
        vi: '5 câu hỏi—5 kỹ năng vàng của Module 2! Hãy trả lời dứt khoát trước khi hết giờ.',
        en: 'Five prompts covering all five core pillars of Module 2. Fire off crisp B2 answers!',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn để đối chiếu năng lực', example: 'Checkpoint 17 is your B2 benchmark for executive speaking.', exampleVi: 'Checkpoint 17 là mốc chuẩn B2 cho kỹ năng nói điều hành của bạn.' },
      ],
      patterns: [
        {
          en: 'To [respect your time], [BLUF], [mitigate risk], and [follow up] if needed.',
          vi: 'Để [tôn trọng thời gian], [nêu kết luận đầu], [giảm rủi ro], và [phản hồi bổ sung] nếu cần.',
        },
      ],
      pronunciation: [
        {
          sound: 'upfront · plateau · escalate',
          ipa: '/ˌʌpˈfrʌnt · plæˈtoʊ · ˈes.kə.leɪt/',
          tip: { vi: 'Phát âm gọn, dứt khoát và giữ âm cuối rõ.', en: 'Articulate cleanly and keep final consonants crisp.' },
          example: 'upfront · plateau · escalate',
        },
      ],
      audioLines: [
        'Checkpoint 17 ready—sharp openings, clear data, calm Q&A, and unified teams!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tổng ôn Checkpoint 17.', en: 'Complete all 5 Checkpoint 17 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Checkpoint seventeen is our B2 benchmark for sharp openings, clear data, and poised Q&A.',
      voicePromptVi: 'Checkpoint mười bảy là mốc chuẩn B2 cho mở đầu sắc nét, dữ liệu rõ ràng và Hỏi–Đáp đĩnh đạc.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp trước Hội đồng Lãnh đạo!', en: 'Day 7: Final Checkpoint 17 Executive Panel Role-Play!' },
      speedDrill: [
        {
          id: 'w196-sd1',
          questionEn: 'Your 15-minute slot was just cut to 5 minutes. How do you open?',
          questionVi: 'Thời lượng 15 phút vừa bị cắt còn 5 phút. Bạn mở đầu thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'To respect your time, I will condense the context and share the headline recommendation upfront.',
          hintVi: 'Dùng "respect your time", "condense" và "upfront".',
        },
        {
          id: 'w196-sd2',
          questionEn: 'How do you describe a chart that grew fast, stopped, and recovered because of referrals?',
          questionVi: 'Bạn mô tả biểu đồ tăng nhanh, chững lại rồi hồi phục nhờ kênh giới thiệu thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'After surging in Q1, growth plateaued briefly before rebounding, driven by partner referrals.',
          hintVi: 'Dùng "surge", "plateau", "rebound" và "driven by".',
        },
        {
          id: 'w196-sd3',
          questionEn: 'How do you make a $10,000 initiative feel safe to approve?',
          questionVi: 'Bạn làm sao để đề xuất 10.000 đô trở nên an toàn, dễ duyệt?',
          responseSeconds: 5,
          modelAnswerEn: 'To mitigate risk, we propose a four-week pilot that breaks even in three months.',
          hintVi: 'Dùng "mitigate risk", "pilot" và "break even".',
        },
        {
          id: 'w196-sd4',
          questionEn: 'What do you say when a board member asks for an exact tax figure you do not have?',
          questionVi: 'Bạn nói sao khi HĐQT hỏi con số thuế chính xác mà bạn chưa có trong tay?',
          responseSeconds: 5,
          modelAnswerEn: 'I do not want to speculate—let me verify with legal and follow up by four today.',
          hintVi: 'Dùng "speculate", "verify" và "follow up".',
        },
        {
          id: 'w196-sd5',
          questionEn: 'How do you resolve a scope clash between Sales and Engineering?',
          questionVi: 'Bạn giải quyết xung đột phạm vi giữa Kinh doanh và Kỹ thuật thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Let us anchor on our shared priority, meet halfway on scope, and escalate blockers within four hours.',
          hintVi: 'Dùng "shared priority", "meet halfway" và "escalate".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w196-checkpoint-roleplay',
      title: { vi: 'Nhập vai Checkpoint 17: Phiên họp Hội đồng Điều hành', en: 'Checkpoint 17 Role-Play: Executive Panel Review' },
      subtitle: { vi: 'Hội thoại 8 lượt tổng hợp cùng Giám đốc Điều hành Rachel', en: '8-turn comprehensive review with COO Rachel' },
      goal: {
        vi: 'Vận dụng tổng hợp toàn bộ kỹ năng Tuần 187–195: mở bài BLUF, giải trình số liệu, pitch ROI, ứng phó Q&A và chốt phối hợp liên phòng ban.',
        en: 'Demonstrate full B2 mastery across BLUF opening, data trends, ROI pitch, Q&A poise, and cross-team alignment with COO Rachel.',
      },
      intro: {
        vi: 'Chào mừng đến bài kiểm tra thực chiến cuối Module 2! Giám đốc Điều hành Rachel sẽ thử thách bạn đủ mọi tình huống từ rút giờ, hỏi xoáy biểu đồ, chất vấn ngân sách đến xung đột phòng ban. Tự tin lên nhé!',
        en: 'Welcome to the Module 2 capstone simulation! COO Rachel will test your BLUF opening, chart literacy, ROI pitch, Q&A composure, and cross-team alignment.',
      },
      vocab: [
        { en: 'executive presence', ipa: '/ɪɡˈzek.jə.t̬ɪv ˈprez.əns/', vi: 'bản lĩnh và phong thái lãnh đạo', example: 'Calm clarity under questioning is the hallmark of executive presence.', exampleVi: 'Sự rõ ràng điềm tĩnh khi bị chất vấn là dấu ấn của bản lĩnh lãnh đạo.' },
      ],
      patterns: [
        {
          en: 'To [respect your time], [BLUF]. That [mitigates risk], and [on our side / on your side] keeps [consensus] clear.',
          vi: 'Để [tiết kiệm thời gian], [kết luận đầu]. Điều đó [giảm rủi ro], và [cam kết hai bên] giúp giữ [đồng thuận] rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'executive · consensus · viable',
          ipa: '/ɪɡˈzek.jə.t̬ɪv · kənˈsen.səs · ˈvaɪ.ə.bəl/',
          tip: { vi: 'Giữ nhịp nói đĩnh đạc, ngắt 1 giây trước khi trả lời câu hỏi khó.', en: 'Keep a poised cadence and pause a beat before tough answers.' },
          example: 'executive · consensus · viable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You have five minutes for this briefing. Give me the bottom line and why the status quo cannot stay.' },
        { speaker: 'B', text: 'To respect your time, here is the headline upfront: manual handoffs cost us twelve hours a week, which is no longer viable.' },
        { speaker: 'A', text: 'And what about that April dip on your chart?' },
        { speaker: 'B', text: 'April dipped marginally during ad pauses, then rebounded in June—and our pilot mitigates risk while breaking even in three months.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng hợp Checkpoint 17 với COO Rachel.', en: 'Complete the 8-turn Checkpoint 17 role-play with COO Rachel.' },
      ],
      voicePromptEn: 'I will not speculate on exact legal fees—let me verify today, and we have consensus to kick off the pilot Monday.',
      voicePromptVi: 'Tôi xin không suy đoán phí pháp lý chính xác—để tôi xác minh hôm nay, và chúng ta đã thống nhất khởi động thử nghiệm vào thứ Hai.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 2! Sẵn sàng cho Module 3 (Tuần 197): Đàm phán & Giải quyết xung đột chuyên sâu!', en: 'Congrats on finishing Module 2! Next up: Module 3 on Advanced Negotiation & Conflict Resolution!' },
      rolePlay: {
        scenario: { vi: 'Phiên họp tổng hợp cuối Module 2 với Giám đốc Điều hành Rachel.', en: 'Module 2 capstone executive briefing and Q&A with COO Rachel.' },
        partnerName: 'Rachel',
        learnerRole: 'Trưởng dự án Chiến lược (Strategy Lead)',
        lines: [
          { speaker: 'partner', en: 'Thanks for coming in—we only have five minutes before my flight. Give me your opening and bottom line.', vi: 'Cảm ơn bạn đã tới—mình chỉ có 5 phút trước chuyến bay. Cho mình phần mở đầu và điểm cốt lõi nhé.' },
          { speaker: 'learner', en: 'To respect your time, Rachel, I will condense the context and share the headline upfront: manual handoffs put Q4 renewals at stake, so maintaining the status quo is no longer viable.', vi: 'Để tiết kiệm thời gian cho chị Rachel, em xin cô đọng bối cảnh và nêu ý chính ngay: bàn giao thủ công đang ảnh hưởng gia hạn quý 4, nên giữ hiện trạng không còn khả thi.', hint: { vi: 'Dùng "respect your time", "upfront", "at stake" và "status quo".', en: 'Use "respect your time", "upfront", "at stake", and "status quo".' } },
          { speaker: 'partner', en: 'Sharp opening. Looking at your chart, why did ticket volume spike in May and plateau in June?', vi: 'Mở đầu sắc nét đấy. Nhìn biểu đồ thì sao lượng phiếu tăng vọt tháng Năm rồi đi ngang tháng Sáu?' },
          { speaker: 'learner', en: 'The May spike was a one-time outlier driven by a product launch; having said that, our baseline climbed steadily and subscriptions now account for sixty percent of revenue.', vi: 'Đỉnh tháng Năm là ngoại lệ một lần do đợt ra mắt sản phẩm; tuy nhiên, mức nền vẫn tăng đều và thuê bao hiện chiếm 60% doanh thu.', hint: { vi: 'Dùng "outlier", "having said that" và "account for".', en: 'Use "outlier", "having said that", and "account for".' } },
          { speaker: 'partner', en: 'Fair. Still, last year’s tool failed—why approve a new six-thousand-dollar initiative now?', vi: 'Hợp lý. Dù vậy công cụ năm ngoái từng thất bại—sao giờ lại duyệt sáng kiến mới 6.000 đô?' },
          { speaker: 'learner', en: 'You raise a valid point. The root cause last year was zero training; today, we break even in three months and propose a four-week pilot to mitigate risk.', vi: 'Chị nêu điểm rất xác đáng. Nguyên nhân gốc năm ngoái là thiếu đào tạo; hôm nay, ta hòa vốn trong 3 tháng và đề xuất thử nghiệm 4 tuần để giảm rủi ro.', hint: { vi: 'Dùng "valid point", "root cause", "break even" và "mitigate risk".', en: 'Use "valid point", "root cause", "break even", and "mitigate risk".' } },
          { speaker: 'partner', en: 'What is the exact vendor cancellation fee, and how will Sales and Engineering align without friction?', vi: 'Phí hủy hợp đồng chính xác là bao nhiêu, và Kinh doanh với Kỹ thuật phối hợp sao để không ma sát?' },
          { speaker: 'learner', en: 'I will not speculate on the fee—let me verify and follow up by four today. For alignment, both teams met halfway on scope, and any blocker escalates in four hours. Can we get your greenlight to kick off Monday?', vi: 'Em xin không suy đoán mức phí—để em xác minh và báo lại trước 4 giờ chiều nay. Về phối hợp, hai nhóm đã gặp nhau ở điểm giữa về phạm vi, và mọi rào cản báo cáo trong 4 giờ. Chị bật đèn xanh để tụi em khởi động thứ Hai nhé?', hint: { vi: 'Dùng "speculate", "verify", "meet halfway", "escalate" và "greenlight".', en: 'Use "speculate", "verify", "meet halfway", "escalate", and "greenlight".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w196-c1', label: { vi: 'Mở đầu BLUF, Đọc dữ liệu & Pitch ROI thuyết phục', en: 'BLUF opening, chart literacy & ROI pitch' }, description: { vi: 'Vận dụng mượt các cụm W187–191: upfront, outlier, break even, mitigate.', en: 'Integrated Modules 187–191 seamlessly under time pressure.' }, maxPoints: 5 },
        { id: 'w196-c2', label: { vi: 'Bản lĩnh Q&A & Điều phối liên phòng ban', en: 'Q&A composure & cross-team alignment' }, description: { vi: 'Dùng chuẩn "valid point", "speculate", "meet halfway", "escalate", "greenlight".', en: 'Handled pushback, unknown fees, and team alignment cleanly.' }, maxPoints: 5 },
        { id: 'w196-c3', label: { vi: 'Phong thái lãnh đạo B2 & phát âm chuẩn xác', en: 'B2 executive presence & clear pronunciation' }, description: { vi: 'Nhịp nói điềm tĩnh, ngắt nghỉ đúng chỗ và trọng âm chuẩn.', en: 'Poised pacing, strategic pauses, and accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_192_TO_196: LessonDay[] = [
  ...WEEK_192,
  ...WEEK_193,
  ...WEEK_194,
  ...WEEK_195,
  ...WEEK_196,
];
