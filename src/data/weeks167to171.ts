import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_167 = buildWeekLessons({
  weekNumber: 167,
  level: 'Level A2→B1',
  weekTitleVi: 'Phỏng vấn xin việc chuẩn B1: Kể thành tựu STAR',
  weekTitleEn: 'Job Interviews B1: STAR Storytelling',
  days: [
    {
      dayNumber: 1,
      slug: 'w167-star-framework-core',
      title: { vi: 'Khung STAR: Situation, Task, Action, Result', en: 'The STAR Framework: Situation, Task, Action, Result' },
      subtitle: { vi: 'situation, task, action, result, outcome, measurable', en: 'Structure behavioral interview answers clearly' },
      goal: {
        vi: 'Nắm vững 4 bước STAR để trả lời câu hỏi hành vi trong phỏng vấn xin việc mà không bị lan man.',
        en: 'Master the 4-step STAR structure to answer behavioral interview questions concisely.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 9 (Chặng B1 chuyên sâu)! Khi nhà tuyển dụng hỏi "Tell me about a time you solved a problem", ứng viên B1 không kể chung chung mà dùng khung STAR: Bối cảnh (Situation) → Nhiệm vụ (Task) → Hành động (Action) → Kết quả (Result).',
        en: 'Welcome to Module 9! When interviewers ask behavioral questions, B1 speakers use the STAR method—Situation, Task, Action, Result—to give structured, memorable answers.',
      },
      vocab: [
        { en: 'situation', ipa: '/ˌsɪtʃ.uˈeɪ.ʃən/', vi: 'bối cảnh, tình huống', example: 'In my previous role, we faced a tight deadline situation.', exampleVi: 'Ở vị trí trước, chúng tôi gặp tình huống hạn chót rất gấp.' },
        { en: 'responsibility', ipa: '/rɪˌspɑːn.səˈbɪl.ə.ti/', vi: 'trách nhiệm, nhiệm vụ', example: 'My main responsibility was to coordinate the client launch.', exampleVi: 'Trách nhiệm chính của tôi là điều phối buổi ra mắt cho khách hàng.' },
        { en: 'initiative', ipa: '/ɪˈnɪʃ.ə.tɪv/', vi: 'sáng kiến, sự chủ động', example: 'I took the initiative to reorganize our shared files.', exampleVi: 'Tôi đã chủ động sắp xếp lại các tệp dùng chung.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'có thể đo lường được', example: 'We achieved a measurable improvement in response time.', exampleVi: 'Chúng tôi đạt được sự cải thiện đo lường được về thời gian phản hồi.' },
        { en: 'outcome', ipa: '/ˈaʊt.kʌm/', vi: 'kết quả cuối cùng', example: 'As a result, the final outcome exceeded expectations.', exampleVi: 'Kết quả là thành quả cuối cùng vượt mong đợi.' },
      ],
      patterns: [
        {
          en: 'In my previous role, [situation], and my task was to [task].',
          vi: 'Ở công việc trước, [bối cảnh], và nhiệm vụ của tôi là [nhiệm vụ].',
          note: { vi: 'Mở đầu 2 bước Situation + Task chỉ trong 1–2 câu gọn gàng.', en: 'Combine Situation and Task into one or two crisp opening sentences.' },
        },
        {
          en: 'To address this, I [action], which resulted in [measurable outcome].',
          vi: 'Để xử lý việc này, tôi đã [hành động], dẫn đến [kết quả đo lường được].',
        },
      ],
      pronunciation: [
        {
          sound: 'situation /ˌsɪtʃ.uˈeɪ.ʃən/',
          ipa: '/ˌsɪtʃ.uˈeɪ.ʃən/',
          tip: { vi: 'Âm giữa là /tʃ/ (chờ) chứ không phải /t/: sit-chu-AY-shən, trọng âm rơi vào âm tiết thứ ba.', en: 'Pronounce the middle as /tʃ/: sit-choo-AY-shuhn with stress on the third syllable.' },
          example: 'situation · initiative · measurable',
        },
        {
          sound: 'responsibility /rɪˌspɑːn.səˈbɪl.ə.ti/',
          ipa: '/rɪˌspɑːn.səˈbɪl.ə.ti/',
          tip: { vi: 'Trọng âm chính rơi vào -BIL-: ri-spon-sə-BIL-ə-ti.', en: 'Place primary stress on -BIL-: ri-spon-suh-BIL-uh-tee.' },
          example: 'responsibility · ability · reliability',
        },
      ],
      audioLines: [
        'In my previous role as a customer coordinator, our team received thirty urgent requests in one morning.',
        'My task was to prioritize the tickets so no key client missed their deadline.',
        'I created a quick color-coded tracker and assigned clear owners to each issue.',
        'As a result, we resolved ninety-five percent of the requests before five p.m.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu theo đúng thứ tự S-T-A-R và gạch chân các động từ quá khứ.', en: 'Listen to the 4 STAR lines and note the past-tense action verbs.' },
        { vi: 'Thu âm lại một câu chuyện STAR ngắn về một lần bạn giải quyết việc gấp.', en: 'Record a short STAR story about handling an urgent task.' },
      ],
      voicePromptEn: 'In my previous role, our team faced a tight deadline, so I reorganized our workflow and finished two days early.',
      voicePromptVi: 'Ở công việc trước, nhóm tôi gặp hạn chót gấp nên tôi đã sắp xếp lại quy trình và hoàn thành sớm hai ngày.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe ứng viên trả lời câu hỏi làm việc nhóm & xung đột!', en: 'Day 2: Listening to teamwork & conflict STAR answers!' },
    },
    {
      dayNumber: 2,
      slug: 'w167-teamwork-conflict-star',
      title: { vi: 'Kể chuyện làm việc nhóm & xử lý bất đồng', en: 'STAR Stories: Teamwork & Disagreements' },
      subtitle: { vi: 'collaborate, compromise, perspective, align, resolve', en: 'Talk professionally about teamwork challenges' },
      goal: {
        vi: 'Nghe hiểu cách ứng viên kể lại tình huống bất đồng quan điểm một cách tích cực, không đổ lỗi.',
        en: 'Understand how candidates describe workplace disagreements constructively.',
      },
      intro: {
        vi: 'Trong phỏng vấn, khi nói về mâu thuẫn nhóm, điều tối kỵ là nói xấu đồng nghiệp. Hãy nghe cách người nói dùng "perspective", "compromise" và "align" để thể hiện sự chuyên nghiệp.',
        en: 'In interviews, never blame coworkers. Listen for constructive words like "perspective", "compromise", and "align".',
      },
      vocab: [
        { en: 'collaborate', ipa: '/kəˈlæb.ə.reɪt/', vi: 'hợp tác, phối hợp', example: 'I collaborated closely with the design team.', exampleVi: 'Tôi đã phối hợp chặt chẽ với nhóm thiết kế.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, quan điểm', example: 'I listened to her perspective before proposing a change.', exampleVi: 'Tôi lắng nghe góc nhìn của cô ấy trước khi đề xuất thay đổi.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'thỏa hiệp, phương án dung hòa', example: 'We reached a practical compromise that satisfied both teams.', exampleVi: 'Chúng tôi đạt được thỏa hiệp thực tế làm hài lòng cả hai nhóm.' },
        { en: 'align', ipa: '/əˈlaɪn/', vi: 'đồng thuận, thống nhất hướng đi', example: 'A short meeting helped us align on the top priorities.', exampleVi: 'Một cuộc họp ngắn giúp chúng tôi thống nhất các ưu tiên hàng đầu.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'điểm nghẽn, nút thắt', example: 'We identified the approval step as our main bottleneck.', exampleVi: 'Chúng tôi xác định bước phê duyệt là điểm nghẽn chính.' },
      ],
      patterns: [
        {
          en: 'We had different views on [topic], so I suggested [action] to align the team.',
          vi: 'Chúng tôi có quan điểm khác nhau về [chủ đề], nên tôi đề xuất [hành động] để thống nhất cả nhóm.',
        },
        {
          en: 'By listening to [someone’s] perspective, we found a compromise that [result].',
          vi: 'Nhờ lắng nghe góc nhìn của [ai đó], chúng tôi tìm ra phương án dung hòa giúp [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Âm cuối là /z/ nhẹ: KOM-prə-maiz, không đọc âm cuối thành /s/.', en: 'End with a voiced /z/: KOM-pruh-mize.' },
          example: 'compromise · align · collaborate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'Tell me about a time you disagreed with a teammate.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Last year, a teammate and I disagreed on how to present our quarterly data.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'He wanted a detailed spreadsheet, while I felt clients needed a simple visual summary.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Instead of arguing, I asked about his perspective and saw he worried about missing key numbers.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'We reached a compromise: a one-page visual dashboard with a link to the full table, and the client approved it right away.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn phỏng vấn và làm bài kiểm tra 3 câu bên dưới.', en: 'Listen to the interview clip and complete the 3-question quiz.' },
        { vi: 'Nhắc lại câu chốt kết quả của ứng viên với ngữ điệu tự tin.', en: 'Shadow the candidate’s final result line with confident intonation.' },
      ],
      voicePromptEn: 'We had different views on the report format, so I listened to his perspective and we reached a practical compromise.',
      voicePromptVi: 'Chúng tôi có quan điểm khác nhau về định dạng báo cáo, nên tôi lắng nghe góc nhìn của anh ấy và cả hai đạt được thỏa hiệp thực tế.',
      nextDayTeaser: { vi: 'Ngày 3: Kể về sai lầm & bài học trưởng thành trong phỏng vấn!', en: 'Day 3: Turning mistakes into growth stories!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại phỏng vấn và chọn đáp án đúng.', en: 'Listen to the interview and choose the best answer.' },
        items: [
          {
            id: 'w167d2-q1',
            question: { vi: 'Hai đồng nghiệp bất đồng về điều gì?', en: 'What did the candidate and teammate disagree about?' },
            options: ['The meeting time', 'How to present quarterly data', 'Who should email the client'],
            correctIndex: 1,
            explanation: { vi: 'Ứng viên nói họ bất đồng về cách trình bày dữ liệu quý ("how to present our quarterly data").', en: 'They disagreed on how to present quarterly data.' },
          },
          {
            id: 'w167d2-q2',
            question: { vi: 'Người đồng nghiệp lo lắng điều gì?', en: 'What was the teammate worried about?' },
            options: ['Missing key numbers', 'Spending too much money', 'Finishing too early'],
            correctIndex: 0,
            explanation: { vi: 'Khi lắng nghe góc nhìn của anh ấy, ứng viên biết anh lo bị thiếu số liệu quan trọng.', en: 'He worried about missing key numbers.' },
          },
          {
            id: 'w167d2-q3',
            question: { vi: 'Giải pháp thỏa hiệp của họ là gì?', en: 'What was their compromise?' },
            options: ['Only sending a spreadsheet', 'A one-page visual dashboard linked to the full table', 'Canceling the presentation'],
            correctIndex: 1,
            explanation: { vi: 'Họ làm dashboard 1 trang kèm đường dẫn tới bảng đầy đủ.', en: 'They created a one-page visual dashboard with a link to the full table.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w167-mistake-and-growth',
      title: { vi: 'Kể về sai lầm & bài học cải thiện', en: 'STAR Stories: Mistakes & Lessons Learned' },
      subtitle: { vi: 'oversight, take ownership, prevent, checklist, follow-up', en: 'Show accountability and growth in interviews' },
      goal: {
        vi: 'Biết cách thừa nhận lỗi nhỏ chuyên nghiệp, nêu hành động khắc phục và quy trình phòng tránh tái diễn.',
        en: 'Admit a past mistake professionally and highlight the system you built to prevent it.',
      },
      intro: {
        vi: 'Nhà tuyển dụng hỏi về sai lầm không phải để đánh trượt bạn, mà để xem bạn có "take ownership" (nhận trách nhiệm) và rút ra giải pháp lâu dài hay không.',
        en: 'Interviewers ask about mistakes to see if you take ownership and build habits to prevent repeat errors.',
      },
      vocab: [
        { en: 'take ownership', ipa: '/teɪk ˈoʊ.nɚ.ʃɪp/', vi: 'nhận trách nhiệm', example: 'I immediately took ownership of the scheduling mistake.', exampleVi: 'Tôi lập tức nhận trách nhiệm về lỗi sắp lịch.' },
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sự sơ suất, bỏ sót', example: 'Due to a minor oversight, one attachment was missing.', exampleVi: 'Do một sơ suất nhỏ, một tệp đính kèm bị thiếu.' },
        { en: 'rectify', ipa: '/ˈrek.tə.faɪ/', vi: 'khắc phục, sửa chữa', example: 'I called the client right away to rectify the error.', exampleVi: 'Tôi gọi ngay cho khách hàng để khắc phục lỗi.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp phòng ngừa', example: 'I added a two-step checklist as a safeguard.', exampleVi: 'Tôi thêm danh sách kiểm tra 2 bước làm biện pháp phòng ngừa.' },
      ],
      patterns: [
        {
          en: 'I made an oversight when [mistake], so I immediately took ownership and [fix].',
          vi: 'Tôi đã có sơ suất khi [lỗi], nên tôi lập tức nhận trách nhiệm và [cách sửa].',
        },
        {
          en: 'To make sure it wouldn’t happen again, I implemented [safeguard].',
          vi: 'Để đảm bảo việc đó không lặp lại, tôi đã áp dụng [biện pháp phòng ngừa].',
        },
      ],
      pronunciation: [
        {
          sound: 'ownership /ˈoʊ.nɚ.ʃɪp/',
          ipa: '/ˈoʊ.nɚ.ʃɪp/',
          tip: { vi: 'Đọc rõ nguyên âm đôi /oʊ/ ở đầu: OH-nər-ship.', en: 'Start with a clear /oʊ/: OH-ner-ship.' },
          example: 'ownership · oversight · rectify',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'Can you share a mistake you made at work and what you learned?' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Early in my job, I sent a weekly newsletter with an outdated registration link.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'As soon as I noticed, I took ownership, informed my manager, and sent a quick correction within fifteen minutes.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'To prevent that oversight in the future, I built a pre-send checklist to test every link before publishing.' },
      ],
      missionSteps: [
        { vi: 'Nghe và xác định 3 bước của ứng viên: nhận lỗi, sửa lỗi, phòng ngừa.', en: 'Listen and identify the 3 steps: own, fix, prevent.' },
        { vi: 'Hoàn thành bài trắc nghiệm nghe hiểu.', en: 'Complete the listening comprehension quiz.' },
      ],
      voicePromptEn: 'I took ownership of the oversight right away, fixed the link, and created a checklist to prevent future errors.',
      voicePromptVi: 'Tôi đã nhận trách nhiệm về sơ suất đó ngay lập tức, sửa đường dẫn và tạo danh sách kiểm tra để tránh lỗi sau này.',
      nextDayTeaser: { vi: 'Ngày 4: Nêu thành tựu bằng số liệu & động từ mạnh!', en: 'Day 4: Quantifying achievements with strong action verbs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w167d3-q1',
            question: { vi: 'Ứng viên đã mắc lỗi gì?', en: 'What mistake did the candidate make?' },
            options: ['Deleted a client account', 'Sent a newsletter with an outdated link', 'Missed a team meeting'],
            correctIndex: 1,
            explanation: { vi: 'Ứng viên gửi bản tin tuần với đường dẫn đăng ký cũ.', en: 'They sent a weekly newsletter with an outdated registration link.' },
          },
          {
            id: 'w167d3-q2',
            question: { vi: 'Ứng viên sửa lỗi trong bao lâu?', en: 'How quickly did they send a correction?' },
            options: ['Within 15 minutes', 'The next morning', 'After two days'],
            correctIndex: 0,
            explanation: { vi: 'Ứng viên báo quản lý và gửi bản đính chính trong vòng 15 phút.', en: 'Within fifteen minutes.' },
          },
          {
            id: 'w167d3-q3',
            question: { vi: 'Biện pháp phòng ngừa được tạo ra là gì?', en: 'What safeguard did the candidate create?' },
            options: ['A new email provider', 'A pre-send link checklist', 'A weekly team call'],
            correctIndex: 1,
            explanation: { vi: 'Ứng viên tạo danh sách kiểm tra trước khi gửi để thử mọi đường dẫn.', en: 'A pre-send checklist to test every link.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w167-quantifying-achievements',
      title: { vi: 'Nêu thành tựu bằng con số & động từ mạnh', en: 'Quantifying Achievements & Action Verbs' },
      subtitle: { vi: 'streamline, boost, reduce, cut down, by 20%', en: 'Make your results concrete and impressive' },
      goal: {
        vi: 'Chuyển câu kể chung chung thành thành tựu có số liệu (%, thời gian, chi phí) để thuyết phục nhà tuyển dụng.',
        en: 'Turn vague accomplishments into concrete results with percentages, time saved, or revenue impact.',
      },
      intro: {
        vi: 'Thay vì nói "I helped my team work faster", hãy nói "I streamlined the onboarding guide, which cut training time by 30 percent." Hôm nay bạn luyện nghe và bắt các số liệu thành tựu.',
        en: 'Instead of "I helped my team work faster", say "I streamlined the guide, cutting training time by 30%." Practice catching impact numbers today.',
      },
      vocab: [
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, tối ưu hóa quy trình', example: 'We streamlined the onboarding process for new hires.', exampleVi: 'Chúng tôi đã tinh gọn quy trình hội nhập cho nhân viên mới.' },
        { en: 'boost', ipa: '/buːst/', vi: 'thúc đẩy, tăng cường', example: 'The new campaign boosted customer retention by 15%.', exampleVi: 'Chiến dịch mới giúp tăng tỷ lệ giữ chân khách hàng thêm 15%.' },
        { en: 'cut down on', ipa: '/kʌt daʊn ɑːn/', vi: 'cắt giảm', example: 'Automation helped us cut down on manual data entry.', exampleVi: 'Tự động hóa giúp chúng tôi cắt giảm việc nhập liệu thủ công.' },
        { en: 'retention', ipa: '/rɪˈten.ʃən/', vi: 'sự giữ chân (khách hàng/nhân sự)', example: 'High client retention is a key goal for our team.', exampleVi: 'Tỷ lệ giữ chân khách hàng cao là mục tiêu chính của nhóm.' },
      ],
      patterns: [
        {
          en: 'I streamlined [process], which cut [time/cost] by [number] percent.',
          vi: 'Tôi đã tinh gọn [quy trình], giúp cắt giảm [thời gian/chi phí] tới [số] phần trăm.',
        },
        {
          en: 'That initiative boosted [metric] from [A] to [B].',
          vi: 'Sáng kiến đó đã nâng [chỉ số] từ [A] lên [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline /ˈstriːm.laɪn/',
          ipa: '/ˈstriːm.laɪn/',
          tip: { vi: 'Bắt đầu với cụm phụ âm /str/ rõ ràng và nguyên âm dài /iː/: STREEM-lain.', en: 'Hit the /str/ cluster cleanly and hold the long /iː/: STREEM-line.' },
          example: 'streamline · boost · retention',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'What accomplishment from your last job are you proudest of?' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'I redesigned our weekly reporting template, which was taking everyone three hours every Friday.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'By automating the summary formulas, I cut reporting time down to forty-five minutes.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'That saved the five-person team over ten hours a week and boosted on-time submissions to one hundred percent.' },
      ],
      missionSteps: [
        { vi: 'Nghe kỹ các con số (3 hours, 45 minutes, 10 hours, 100%) và trả lời quiz.', en: 'Catch the exact numbers and answer the quiz.' },
        { vi: 'Thử nói một thành tựu của bạn có chứa ít nhất một con số.', en: 'Practice stating one achievement of yours with at least one number.' },
      ],
      voicePromptEn: 'I streamlined our weekly report template, which cut preparation time down to forty-five minutes and saved ten hours a week.',
      voicePromptVi: 'Tôi đã tinh gọn mẫu báo cáo tuần, giúp giảm thời gian chuẩn bị xuống 45 phút và tiết kiệm 10 giờ mỗi tuần.',
      nextDayTeaser: { vi: 'Ngày 5: Nối mượt 4 bước STAR thành bài trả lời 45 giây!', en: 'Day 5: Linking all 4 STAR steps into a 45-second pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin số liệu chính xác.', en: 'Listen and choose the accurate metric.' },
        items: [
          {
            id: 'w167d4-q1',
            question: { vi: 'Trước đây báo cáo mất bao lâu mỗi thứ Sáu?', en: 'How long did the weekly report originally take?' },
            options: ['45 minutes', 'Three hours', 'Ten hours'],
            correctIndex: 1,
            explanation: { vi: 'Ban đầu báo cáo tốn 3 tiếng mỗi thứ Sáu.', en: 'It was taking three hours every Friday.' },
          },
          {
            id: 'w167d4-q2',
            question: { vi: 'Sau khi tự động hóa, thời gian làm báo cáo giảm còn bao nhiêu?', en: 'How long did it take after automating the formulas?' },
            options: ['15 minutes', '45 minutes', 'Two hours'],
            correctIndex: 1,
            explanation: { vi: 'Thời gian giảm xuống còn 45 phút.', en: 'It was cut down to forty-five minutes.' },
          },
          {
            id: 'w167d4-q3',
            question: { vi: 'Tỷ lệ nộp báo cáo đúng hạn đạt mức nào?', en: 'What did on-time submissions reach?' },
            options: ['90%', '95%', '100%'],
            correctIndex: 2,
            explanation: { vi: 'Tỷ lệ nộp đúng hạn tăng lên 100%.', en: 'On-time submissions reached 100%.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w167-fluent-star-story',
      title: { vi: 'Ghép hoàn chỉnh bài kể STAR 45 giây', en: 'Delivering a Polished 45-Second STAR Story' },
      subtitle: { vi: 'first of all, consequently, looking back, key takeaway', en: 'Connect all four parts with natural transitions' },
      goal: {
        vi: 'Nối trọn vẹn Situation → Task → Action → Result trong 45 giây với từ nối mạch lạc.',
        en: 'Deliver a complete 45-second STAR story using smooth transitions.',
      },
      intro: {
        vi: 'Ứng viên B1 giỏi không chỉ nói đúng ngữ pháp mà còn biết điều tiết nhịp độ: 10 giây cho S+T, 20 giây cho Action, 15 giây cho Result.',
        en: 'Strong B1 candidates pace their answers well: 10s for S+T, 20s for Action, and 15s for Result.',
      },
      vocab: [
        { en: 'consequently', ipa: '/ˈkɑːn.sə.kwent.li/', vi: 'kết quả là, do đó', example: 'Consequently, we delivered the project ahead of schedule.', exampleVi: 'Do đó, chúng tôi bàn giao dự án trước thời hạn.' },
        { en: 'key takeaway', ipa: '/kiː ˈteɪk.ə.weɪ/', vi: 'bài học rút ra chính', example: 'My key takeaway was the value of early communication.', exampleVi: 'Bài học chính của tôi là giá trị của việc trao đổi sớm.' },
        { en: 'tight deadline', ipa: '/taɪt ˈded.laɪn/', vi: 'hạn chót gấp rút', example: 'We stayed calm under a very tight deadline.', exampleVi: 'Chúng tôi giữ bình tĩnh trước hạn chót rất gấp.' },
      ],
      patterns: [
        {
          en: 'My key takeaway from that experience was that [lesson].',
          vi: 'Bài học lớn nhất của tôi từ trải nghiệm đó là [bài học].',
        },
      ],
      pronunciation: [
        {
          sound: 'consequently /ˈkɑːn.sə.kwent.li/',
          ipa: '/ˈkɑːn.sə.kwent.li/',
          tip: { vi: 'Trọng âm rơi vào âm tiết đầu KON-sə-kwent-li, không nuốt âm /kw/.', en: 'Stress the first syllable and keep /kw/ crisp: KON-suh-kwent-lee.' },
          example: 'consequently · takeaway · deadline',
        },
      ],
      audioLines: [
        'In my last role, our main supplier delayed a shipment two days before a major product launch.',
        'My task was to find a backup option without increasing the budget.',
        'I contacted three local vendors, negotiated an express rate, and coordinated pickup with our warehouse.',
        'Consequently, the launch happened on time, and we saved twelve percent on shipping.',
        'My key takeaway was to always maintain a verified backup list.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 5 câu mẫu với đồng hồ bấm giờ, giữ tổng thời lượng dưới 45 giây.', en: 'Shadow the 5 lines with a timer, keeping it under 45 seconds.' },
        { vi: 'Chuẩn bị 1 câu chuyện STAR thật của bạn để dùng cho Speed Drill ngày mai.', en: 'Prepare one real STAR story from your experience for tomorrow’s drill.' },
      ],
      voicePromptEn: 'When our supplier delayed a shipment, I negotiated with a local vendor, kept the launch on time, and saved twelve percent.',
      voicePromptVi: 'Khi nhà cung cấp giao trễ, tôi đã thương lượng với đối tác địa phương, giữ buổi ra mắt đúng hạn và tiết kiệm 12%.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ trả lời phỏng vấn trong 5–7 giây!', en: 'Day 6: Speed Drill for quick interview responses!' },
    },
    {
      dayNumber: 6,
      slug: 'w167-interview-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ phỏng vấn STAR', en: 'Speed Drill: STAR Interview Reflexes' },
      subtitle: { vi: '5 câu hỏi phỏng vấn thực chiến', en: 'Respond smoothly within the countdown' },
      goal: {
        vi: 'Phản xạ mở đầu và tóm gọn câu chuyện STAR ngay khi nghe câu hỏi phỏng vấn.',
        en: 'Launch into structured STAR answers immediately under time pressure.',
      },
      intro: {
        vi: 'Trong phòng phỏng vấn thật, 3 giây đầu tiên quyết định sự tự tin. Hãy bật trả lời ngay khi thấy câu hỏi!',
        en: 'In real interviews, the first three seconds set your confidence. Start speaking right away!',
      },
      vocab: [
        { en: 'under pressure', ipa: '/ˈʌn.dɚ ˈpreʃ.ɚ/', vi: 'dưới áp lực', example: 'I perform well under pressure by breaking tasks into steps.', exampleVi: 'Tôi làm việc tốt dưới áp lực bằng cách chia nhỏ nhiệm vụ.' },
        { en: 'adapt', ipa: '/əˈdæpt/', vi: 'thích nghi', example: 'We adapted quickly when the client changed requirements.', exampleVi: 'Chúng tôi thích nghi nhanh khi khách hàng đổi yêu cầu.' },
      ],
      patterns: [
        {
          en: 'Sure, a good example of that was when [situation]...',
          vi: 'Chắc chắn rồi, một ví dụ rõ nét là khi [tình huống]...',
        },
      ],
      pronunciation: [
        {
          sound: 'pressure /ˈpreʃ.ɚ/',
          ipa: '/ˈpreʃ.ɚ/',
          tip: { vi: 'Âm giữa là /ʃ/ (sờ nặng): PRESH-ər.', en: 'Use /ʃ/ in the middle: PRESH-er.' },
          example: 'pressure · adapt · outcome',
        },
      ],
      audioLines: [
        'Sure, a good example was when our team faced a sudden software outage.',
        'My responsibility was to update clients every thirty minutes until it was fixed.',
        'As a result, we kept ninety-eight percent of clients calm and satisfied.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Sure, a good example was when I streamlined our client tracker and cut response time by thirty percent.',
      voicePromptVi: 'Một ví dụ rõ nét là khi tôi tinh gọn bảng theo dõi khách hàng và giảm 30% thời gian phản hồi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn 1-1 cùng Hiring Manager!', en: 'Day 7: 1-on-1 Interview Role-Play with a Hiring Manager!' },
      speedDrill: [
        {
          id: 'w167-sd1',
          questionEn: 'Tell me about a time you handled a tight deadline.',
          questionVi: 'Hãy kể về một lần bạn xử lý hạn chót rất gấp.',
          responseSeconds: 6,
          modelAnswerEn: 'In my last job, we had to finish a client deck in one day, so I divided the slides and we delivered on time.',
          hintVi: 'Mở đầu bằng "In my last job..." và nêu Action + Result.',
        },
        {
          id: 'w167-sd2',
          questionEn: 'How do you handle a disagreement with a teammate?',
          questionVi: 'Bạn xử lý bất đồng với đồng nghiệp thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'I listen to their perspective first and look for a compromise that supports our shared goal.',
          hintVi: 'Dùng "perspective" và "compromise".',
        },
        {
          id: 'w167-sd3',
          questionEn: 'What is one achievement you are proud of?',
          questionVi: 'Một thành tựu bạn tự hào là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'I streamlined our onboarding checklist, which cut training time by twenty-five percent.',
          hintVi: 'Nêu một con số cụ thể (25%, 10 hours...).',
        },
        {
          id: 'w167-sd4',
          questionEn: 'Tell me about a mistake you made and how you fixed it.',
          questionVi: 'Kể về một lỗi bạn từng mắc và cách bạn sửa nó.',
          responseSeconds: 7,
          modelAnswerEn: 'I once sent an email with an old link, so I took ownership, sent a correction right away, and added a checklist.',
          hintVi: 'Dùng "took ownership" và nêu biện pháp phòng ngừa.',
        },
        {
          id: 'w167-sd5',
          questionEn: 'Why should we hire you for this role?',
          questionVi: 'Tại sao chúng tôi nên tuyển bạn cho vị trí này?',
          responseSeconds: 6,
          modelAnswerEn: 'I bring proven problem-solving skills, strong teamwork, and a track record of measurable results.',
          hintVi: 'Nhấn mạnh kỹ năng + kết quả đo lường được.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w167-interview-roleplay',
      title: { vi: 'Nhập vai: Phỏng vấn STAR cùng Quản lý tuyển dụng', en: 'Role-Play: B1 STAR Job Interview' },
      subtitle: { vi: 'Phỏng vấn 8 lượt với Hiring Manager Daniel', en: '8-turn behavioral interview simulation' },
      goal: {
        vi: 'Thực hành trọn vẹn buổi phỏng vấn B1, trả lời mạch lạc theo khung STAR và đặt câu hỏi ngược lại cho nhà tuyển dụng.',
        en: 'Complete a full B1 behavioral interview using STAR and ask a thoughtful closing question.',
      },
      intro: {
        vi: 'Hôm nay bạn vào vai ứng viên phỏng vấn vị trí Project Coordinator với anh Daniel. Hãy giữ giọng tự tin, rõ ràng và luôn gắn kết quả cụ thể!',
        en: 'Today you interview for a Project Coordinator role with Daniel. Stay confident, structured, and results-focused!',
      },
      vocab: [
        { en: 'track record', ipa: '/ˈtræk ˌrek.ɚd/', vi: 'bề dày thành tích', example: 'I have a strong track record of meeting deadlines.', exampleVi: 'Tôi có bề dày thành tích hoàn thành đúng hạn.' },
        { en: 'onboarding', ipa: '/ˈɑːn.bɔːr.dɪŋ/', vi: 'quá trình hội nhập công việc mới', example: 'What does the first-month onboarding look like?', exampleVi: 'Quá trình hội nhập tháng đầu tiên diễn ra thế nào?' },
      ],
      patterns: [
        {
          en: 'Thank you for asking. In my previous role, [S+T], so I [A], and as a result [R].',
          vi: 'Cảm ơn anh đã hỏi. Ở công việc trước, [S+T], nên tôi đã [A], và kết quả là [R].',
        },
      ],
      pronunciation: [
        {
          sound: 'track record /ˈtræk ˌrek.ɚd/',
          ipa: '/ˈtræk ˌrek.ɚd/',
          tip: { vi: 'Danh từ "record" nhấn âm đầu REK-ərd (khác động từ ri-KORD).', en: 'As a noun, stress the first syllable: REK-erd.' },
          example: 'track record · onboarding · measurable',
        },
      ],
      audioLines: [
        'Thanks for having me today. I am excited to share my experience.',
        'In my previous role, I coordinated weekly client updates and improved our response time by thirty percent.',
        'What are the biggest priorities for this role in the first ninety days?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt phỏng vấn với Daniel và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn interview with Daniel and self-rate with the rubric.' },
      ],
      voicePromptEn: 'Thank you for having me. In my last role, I streamlined client reporting and boosted on-time delivery to one hundred percent.',
      voicePromptVi: 'Cảm ơn anh đã mời phỏng vấn. Ở công việc trước, tôi đã tinh gọn báo cáo khách hàng và nâng tỷ lệ đúng hạn lên 100%.',
      nextDayTeaser: { vi: 'Tuần 168: Tranh luận lịch sự về các chủ đề xã hội thường gặp!', en: 'Week 168: Polite Debates on Everyday Topics!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn vị trí Điều phối dự án (Project Coordinator) với Quản lý tuyển dụng Daniel.', en: 'Job interview for Project Coordinator with Hiring Manager Daniel.' },
        partnerName: 'Daniel',
        learnerRole: 'Ứng viên phỏng vấn (Job Candidate)',
        lines: [
          { speaker: 'partner', en: 'Welcome! Thanks for joining today. To start, could you tell me about a time you solved a tough problem at work?', vi: 'Chào bạn! Cảm ơn bạn đã tham gia hôm nay. Để bắt đầu, bạn kể về một lần bạn giải quyết vấn đề khó ở chỗ làm nhé?' },
          { speaker: 'learner', en: 'Thanks for having me. In my last role, our team fell behind on client updates, so I built a shared tracker that cut delays by thirty percent.', vi: 'Cảm ơn anh. Ở công việc trước, nhóm tôi bị chậm cập nhật cho khách, nên tôi tạo bảng theo dõi chung giúp giảm 30% trễ hạn.', hint: { vi: 'Dùng S-T-A-R và nêu 1 con số kết quả.', en: 'Use STAR and include one measurable result.' } },
          { speaker: 'partner', en: 'Nice! What about teamwork—have you ever disagreed with a colleague on how to do something?', vi: 'Hay đấy! Còn làm việc nhóm thì sao—bạn từng bất đồng với đồng nghiệp về cách làm chưa?' },
          { speaker: 'learner', en: 'Yes, we once disagreed on a report layout. I listened to her perspective, and we reached a compromise that satisfied both of us.', vi: 'Có ạ, chúng tôi từng bất đồng về bố cục báo cáo. Tôi lắng nghe góc nhìn của cô ấy và cả hai đạt được thỏa hiệp hài lòng đôi bên.', hint: { vi: 'Dùng "perspective" và "compromise".', en: 'Use "perspective" and "compromise".' } },
          { speaker: 'partner', en: 'I like that approach. Can you also share a small mistake you made and what you learned from it?', vi: 'Tôi thích cách tiếp cận đó. Bạn chia sẻ thêm một lỗi nhỏ từng mắc và bài học rút ra nhé?' },
          { speaker: 'learner', en: 'Sure. I once sent a schedule with an old date. I took ownership immediately, corrected it within ten minutes, and added a review checklist.', vi: 'Vâng. Tôi từng gửi lịch bị nhầm ngày cũ. Tôi nhận trách nhiệm ngay, sửa trong 10 phút và thêm danh sách kiểm tra trước khi gửi.', hint: { vi: 'Dùng "took ownership" và nêu giải pháp phòng ngừa.', en: 'Use "took ownership" and mention a safeguard.' } },
          { speaker: 'partner', en: 'Great accountability. Before we wrap up, do you have any questions for me about the team?', vi: 'Tinh thần trách nhiệm rất tốt. Trước khi kết thúc, bạn có câu hỏi nào cho tôi về nhóm không?' },
          { speaker: 'learner', en: 'Yes, thank you! What does a successful first ninety days look like for someone in this role?', vi: 'Dạ có, cảm ơn anh! Trong 90 ngày đầu tiên, một người ở vị trí này cần đạt được điều gì để được xem là thành công ạ?', hint: { vi: 'Đặt câu hỏi thông minh về mục tiêu 90 ngày đầu.', en: 'Ask a thoughtful question about the first 90 days.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w167-c1', label: { vi: 'Cấu trúc rõ 4 bước STAR (S-T-A-R)', en: 'Clear 4-part STAR structure' }, description: { vi: 'Nêu đủ bối cảnh, nhiệm vụ, hành động và kết quả đo lường được.', en: 'Covered Situation, Task, Action, and measurable Result.' }, maxPoints: 5 },
        { id: 'w167-c2', label: { vi: 'Từ vựng chuyên nghiệp (ownership, compromise, streamline)', en: 'Professional interview vocabulary' }, description: { vi: 'Dùng đúng ngữ cảnh phỏng vấn, không đổ lỗi cho người khác.', en: 'Used constructive, professional phrasing throughout.' }, maxPoints: 5 },
        { id: 'w167-c3', label: { vi: 'Ngữ điệu tự tin & tốc độ vừa phải', en: 'Confident tone and pacing' }, description: { vi: 'Trả lời mạch lạc, nhấn mạnh được con số thành tựu.', en: 'Clear delivery with emphasis on key outcomes.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_168 = buildWeekLessons({
  weekNumber: 168,
  level: 'Level A2→B1',
  weekTitleVi: 'Tranh luận lịch sự về chủ đề xã hội',
  weekTitleEn: 'Polite Debates on Everyday Topics',
  days: [
    {
      dayNumber: 1,
      slug: 'w168-polite-disagreement',
      title: { vi: 'Đồng tình một phần & Phản biện lịch sự', en: 'Partial Agreement & Polite Disagreement' },
      subtitle: { vi: 'I see your point, however, from my perspective, fair enough', en: 'Disagree without sounding rude or aggressive' },
      goal: {
        vi: 'Biết cách công nhận ý hay của người đối diện trước khi nêu quan điểm trái chiều một cách lịch sự.',
        en: 'Acknowledge the other person’s point before introducing your counterargument politely.',
      },
      intro: {
        vi: 'Ở trình độ B1, tranh luận không phải là nói "You are wrong!". Người bản xứ dùng công thức đệm: Công nhận ("I see your point") + Chuyển ý mềm ("having said that / however") + Quan điểm của mình.',
        en: 'At B1, polite debate avoids blunt phrases like "You are wrong." Use a cushion: acknowledge first, then pivot gently.',
      },
      vocab: [
        { en: 'valid point', ipa: '/ˈvæl.ɪd pɔɪnt/', vi: 'luận điểm hợp lý', example: 'That is a valid point, especially for large families.', exampleVi: 'Đó là một luận điểm hợp lý, nhất là với gia đình đông người.' },
        { en: 'having said that', ipa: '/ˈhæv.ɪŋ sed ðæt/', vi: 'tuy nhiên, nói vậy nhưng', example: 'Remote work saves time. Having said that, it can feel isolating.', exampleVi: 'Làm từ xa tiết kiệm thời gian. Tuy nhiên, nó có thể gây cảm giác cô lập.' },
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác', example: 'On the other hand, public transit reduces traffic.', exampleVi: 'Mặt khác, giao thông công cộng giúp giảm kẹt xe.' },
        { en: 'to some extent', ipa: '/tuː sʌm ɪkˈstent/', vi: 'ở một mức độ nào đó', example: 'I agree with you to some extent.', exampleVi: 'Tôi đồng ý với bạn ở một mức độ nào đó.' },
      ],
      patterns: [
        {
          en: 'I see your point about [A]. Having said that, I think [B].',
          vi: 'Tôi hiểu ý bạn về [A]. Tuy nhiên, tôi nghĩ rằng [B].',
          note: { vi: 'Mẫu câu vàng để phản biện lịch sự trong họp nhóm lẫn đời sống.', en: 'A golden formula for polite disagreement in meetings and daily chats.' },
        },
        {
          en: 'I agree to some extent, though [counterpoint].',
          vi: 'Tôi đồng ý ở một mức độ nào đó, mặc dù [ý phản biện].',
        },
      ],
      pronunciation: [
        {
          sound: 'extent /ɪkˈstent/',
          ipa: '/ɪkˈstent/',
          tip: { vi: 'Nhấn âm hai: ik-STENT, bật rõ âm /t/ cuối.', en: 'Stress the second syllable: ik-STENT.' },
          example: 'extent · valid · perspective',
        },
      ],
      audioLines: [
        'I completely see your point about saving money by cooking at home.',
        'Having said that, ordering food once in a while saves a lot of time on busy weekdays.',
        'I agree to some extent that eating out is pricey, though convenience also matters.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và chú ý cách xuống giọng nhẹ ở "Having said that".', en: 'Listen to the 3 lines and notice the soft pause after "Having said that".' },
        { vi: 'Tập phản biện lịch sự về việc làm việc tại văn phòng hay tại nhà.', en: 'Practice a polite counterpoint on office vs. remote work.' },
      ],
      voicePromptEn: 'I see your point about working in an office. Having said that, remote work gives people better work-life balance.',
      voicePromptVi: 'Tôi hiểu ý bạn về việc làm ở văn phòng. Tuy nhiên, làm từ xa giúp mọi người cân bằng công việc và cuộc sống tốt hơn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tranh luận về Làm việc từ xa vs. Văn phòng!', en: 'Day 2: Listening to a debate on Remote vs. Office work!' },
    },
    {
      dayNumber: 2,
      slug: 'w168-remote-vs-office-debate',
      title: { vi: 'Chủ đề: Làm việc từ xa hay tại văn phòng?', en: 'Topic: Remote Work vs. Office Work' },
      subtitle: { vi: 'commute, collaboration, isolated, flexibility, productivity', en: 'Weigh pros and cons of flexible work' },
      goal: {
        vi: 'Nghe bắt được lập luận của hai phía trong cuộc tranh luận về mô hình làm việc kết hợp (hybrid).',
        en: 'Identify both sides’ arguments in a discussion about remote and office work.',
      },
      intro: {
        vi: 'Làm việc từ xa tiết kiệm thời gian di chuyển, nhưng văn phòng lại giúp kết nối đồng đội. Hãy nghe hai đồng nghiệp trao đổi và trả lời 3 câu hỏi.',
        en: 'Remote work saves commuting time, while offices boost spontaneous teamwork. Listen to two colleagues debate both sides.',
      },
      vocab: [
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'quãng đường / việc đi làm hằng ngày', example: 'Eliminating a one-hour commute saves huge energy.', exampleVi: 'Bỏ được một tiếng đi làm giúp tiết kiệm rất nhiều năng lượng.' },
        { en: 'flexibility', ipa: '/ˌflek.səˈbɪl.ə.ti/', vi: 'sự linh hoạt', example: 'Flexibility helps parents manage school pickups.', exampleVi: 'Sự linh hoạt giúp phụ huynh xoay xở việc đón con.' },
        { en: 'isolated', ipa: '/ˈaɪ.sə.leɪ.tɪd/', vi: 'bị cô lập, lẻ loi', example: 'New hires can feel isolated when working fully remote.', exampleVi: 'Nhân viên mới dễ thấy cô lập khi làm từ xa hoàn toàn.' },
        { en: 'spontaneous', ipa: '/spɑːnˈteɪ.ni.əs/', vi: 'tự phát, ngẫu hứng', example: 'Quick spontaneous chats often spark great ideas.', exampleVi: 'Những cuộc trao đổi ngắn ngẫu hứng thường nảy ra ý tưởng hay.' },
      ],
      patterns: [
        {
          en: 'One major advantage of [A] is [benefit], whereas [B] offers [other benefit].',
          vi: 'Một lợi thế lớn của [A] là [lợi ích], trong khi [B] mang lại [lợi ích khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'flexibility /ˌflek.səˈbɪl.ə.ti/',
          ipa: '/ˌflek.səˈbɪl.ə.ti/',
          tip: { vi: 'Trọng âm chính rơi vào -BIL-: flek-sə-BIL-ə-ti.', en: 'Main stress on -BIL-: flek-suh-BIL-uh-tee.' },
          example: 'flexibility · commute · isolated',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Honestly, I think full-time remote work is the future. Cutting out a daily commute boosts productivity.' },
        { speaker: 'B', speakerLabel: 'Mark', text: 'That is a valid point for experienced staff. Having said that, junior teammates can feel isolated at home.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'True, mentoring over video calls is harder. Maybe a hybrid schedule—two days in the office—gives us the best of both worlds.' },
        { speaker: 'B', speakerLabel: 'Mark', text: 'I completely agree. Two office days keep spontaneous collaboration alive while still protecting flexibility.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài trắc nghiệm 3 câu.', en: 'Listen to the debate and answer the 3-question quiz.' },
      ],
      voicePromptEn: 'Cutting out the daily commute boosts productivity; however, a hybrid schedule keeps team collaboration alive.',
      voicePromptVi: 'Bỏ việc đi lại hằng ngày giúp tăng năng suất; tuy nhiên, lịch làm việc kết hợp giữ được sự phối hợp nhóm.',
      nextDayTeaser: { vi: 'Ngày 3: Tranh luận về AI & công nghệ trong đời sống!', en: 'Day 3: Debating AI & screen time in daily life!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc tranh luận và chọn đáp án đúng.', en: 'Listen to the debate and choose the correct answer.' },
        items: [
          {
            id: 'w168d2-q1',
            question: { vi: 'Theo Linh, lợi ích của làm việc từ xa là gì?', en: 'According to Linh, what is the benefit of remote work?' },
            options: ['Higher salary', 'Cutting out a daily commute', 'Longer lunch breaks'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói bỏ được việc đi lại hằng ngày giúp tăng năng suất.', en: 'Cutting out a daily commute boosts productivity.' },
          },
          {
            id: 'w168d2-q2',
            question: { vi: 'Mark lo ngại điều gì với nhân viên mới?', en: 'What does Mark worry about for junior teammates?' },
            options: ['They may feel isolated at home', 'They will miss deadlines', 'They dislike video calls'],
            correctIndex: 0,
            explanation: { vi: 'Mark cho rằng nhân viên mới có thể cảm thấy cô lập khi ở nhà.', en: 'Junior teammates can feel isolated at home.' },
          },
          {
            id: 'w168d2-q3',
            question: { vi: 'Cả hai thống nhất giải pháp nào?', en: 'What solution do they both agree on?' },
            options: ['Five days in the office', 'Two office days a week (hybrid)', 'Fully remote forever'],
            correctIndex: 1,
            explanation: { vi: 'Họ đồng ý lịch hybrid với 2 ngày lên văn phòng.', en: 'A hybrid schedule with two days in the office.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w168-ai-and-screen-time',
      title: { vi: 'Chủ đề: Công nghệ & AI có làm ta lười suy nghĩ?', en: 'Topic: Does AI Make Us Less Creative?' },
      subtitle: { vi: 'rely on, critical thinking, efficiency, double-check, tool', en: 'Discuss technology pros and cons thoughtfully' },
      goal: {
        vi: 'Nghe hiểu và dùng được từ vựng B1 để bàn về mặt lợi và rủi ro của AI trong học tập, công việc.',
        en: 'Discuss both the efficiency benefits and critical-thinking risks of AI.',
      },
      intro: {
        vi: 'Chủ đề công nghệ xuất hiện rất nhiều trong giao tiếp quốc tế và bài thi B1. Hôm nay bạn luyện cách đưa ví dụ thực tế để bảo vệ quan điểm.',
        en: 'Technology debates are common in B1 speaking. Today you practice backing up your opinion with real examples.',
      },
      vocab: [
        { en: 'rely on', ipa: '/rɪˈlaɪ ɑːn/', vi: 'phụ thuộc vào, dựa vào', example: 'We should not rely on AI for every decision.', exampleVi: 'Chúng ta không nên phụ thuộc vào AI cho mọi quyết định.' },
        { en: 'critical thinking', ipa: '/ˈkrɪt.ɪ.kəl ˈθɪŋ.kɪŋ/', vi: 'tư duy phản biện', example: 'Schools still need to teach strong critical thinking.', exampleVi: 'Trường học vẫn cần dạy tư duy phản biện vững vàng.' },
        { en: 'efficiency', ipa: '/ɪˈfɪʃ.ən.si/', vi: 'hiệu suất, tính hiệu quả', example: 'AI drafts help improve writing efficiency.', exampleVi: 'Bản nháp AI giúp cải thiện hiệu suất viết.' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần hai', example: 'Always double-check facts before sharing a report.', exampleVi: 'Luôn kiểm tra lại thông tin trước khi chia sẻ báo cáo.' },
      ],
      patterns: [
        {
          en: 'As long as we [condition], [technology] can be a helpful tool rather than a crutch.',
          vi: 'Miễn là chúng ta [điều kiện], [công nghệ] sẽ là công cụ hữu ích chứ không phải sự ỷ lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'efficiency /ɪˈfɪʃ.ən.si/',
          ipa: '/ɪˈfɪʃ.ən.si/',
          tip: { vi: 'Âm giữa là /ʃ/: i-FISH-ən-si.', en: 'Pronounce the middle as /ʃ/: ih-FISH-uhn-see.' },
          example: 'efficiency · critical · rely on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nam', text: 'I worry that students rely on AI too much and skip critical thinking.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'I understand that concern. Still, AI is great for brainstorming and saving time on routine tasks.' },
        { speaker: 'A', speakerLabel: 'Nam', text: 'Fair enough, as long as people double-check the output and add their own judgment.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'Exactly—it works best as an assistant, not a replacement for human thinking.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đáp án đúng cho 3 câu hỏi.', en: 'Listen to the conversation and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'AI is great for efficiency, as long as we double-check the facts and keep practicing critical thinking.',
      voicePromptVi: 'AI rất tốt cho hiệu suất, miễn là chúng ta kiểm tra lại thông tin và tiếp tục rèn tư duy phản biện.',
      nextDayTeaser: { vi: 'Ngày 4: Tranh luận về lối sống thành phố vs. nông thôn!', en: 'Day 4: City living vs. quiet towns!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn ý đúng của từng người nói.', en: 'Listen and choose each speaker’s viewpoint.' },
        items: [
          {
            id: 'w168d3-q1',
            question: { vi: 'Nam lo ngại điều gì về học sinh?', en: 'What is Nam worried about regarding students?' },
            options: ['They spend too much money on apps', 'They rely on AI and skip critical thinking', 'They type too slowly'],
            correctIndex: 1,
            explanation: { vi: 'Nam lo học sinh phụ thuộc vào AI và bỏ qua tư duy phản biện.', en: 'He worries they rely on AI too much and skip critical thinking.' },
          },
          {
            id: 'w168d3-q2',
            question: { vi: 'Elena thấy AI hữu ích nhất ở điểm nào?', en: 'What does Elena think AI is great for?' },
            options: ['Replacing teachers', 'Brainstorming and saving time on routine tasks', 'Grading exams automatically'],
            correctIndex: 1,
            explanation: { vi: 'Elena nói AI rất tốt để lên ý tưởng và tiết kiệm thời gian cho việc lặp lại.', en: 'Brainstorming and saving time on routine tasks.' },
          },
          {
            id: 'w168d3-q3',
            question: { vi: 'Hai người đồng ý điều kiện gì để dùng AI hiệu quả?', en: 'What condition do they agree on for using AI?' },
            options: ['Never use it at work', 'Double-check output and add human judgment', 'Only use it on weekends'],
            correctIndex: 1,
            explanation: { vi: 'Cần kiểm tra lại kết quả và thêm đánh giá của con người.', en: 'Double-check the output and add human judgment.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w168-city-vs-countryside',
      title: { vi: 'Chủ đề: Sống ở đô thị lớn hay thành phố nhỏ?', en: 'Topic: Big Cities vs. Smaller Towns' },
      subtitle: { vi: 'cost of living, career opportunities, pace of life, sense of community', en: 'Compare lifestyle trade-offs naturally' },
      goal: {
        vi: 'So sánh hai lựa chọn lối sống bằng cụm từ cân bằng ưu – nhược điểm chuẩn B1.',
        en: 'Compare lifestyle trade-offs using balanced B1 comparison phrases.',
      },
      intro: {
        vi: 'Không có lựa chọn nào hoàn hảo tuyệt đối—đó là lý do tranh luận xã hội luôn xoay quanh "trade-offs" (sự đánh đổi). Hãy nghe cách người nói cân nhắc chi phí sống và cơ hội nghề nghiệp.',
        en: 'No lifestyle is perfect—debates are all about trade-offs. Listen to how speakers weigh living costs against career opportunities.',
      },
      vocab: [
        { en: 'cost of living', ipa: '/kɑːst əv ˈlɪv.ɪŋ/', vi: 'chi phí sinh hoạt', example: 'The cost of living downtown has risen sharply.', exampleVi: 'Chi phí sinh hoạt ở trung tâm đã tăng mạnh.' },
        { en: 'pace of life', ipa: '/peɪs əv laɪf/', vi: 'nhịp sống', example: 'I prefer a slower pace of life near the coast.', exampleVi: 'Tôi thích nhịp sống chậm rãi hơn ở gần biển.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɑːf/', vi: 'sự đánh đổi', example: 'Higher rent is the trade-off for better job options.', exampleVi: 'Tiền thuê nhà cao là sự đánh đổi cho cơ hội việc làm tốt hơn.' },
        { en: 'sense of community', ipa: '/sens əv kəˈmjuː.nə.ti/', vi: 'tình làng nghĩa xóm / sự gắn kết cộng đồng', example: 'Small towns often have a stronger sense of community.', exampleVi: 'Các thị trấn nhỏ thường có sự gắn kết cộng đồng mạnh hơn.' },
      ],
      patterns: [
        {
          en: 'While [big cities] offer [pros], the trade-off is [cons].',
          vi: 'Trong khi [thành phố lớn] mang lại [ưu điểm], sự đánh đổi là [nhược điểm].',
        },
      ],
      pronunciation: [
        {
          sound: 'community /kəˈmjuː.nə.ti/',
          ipa: '/kəˈmjuː.nə.ti/',
          tip: { vi: 'Nhấn âm hai với âm /mjuː/: kə-MYOO-nə-ti.', en: 'Stress the second syllable: kuh-MYOO-nuh-tee.' },
          example: 'community · trade-off · pace of life',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'Big cities give young people way more career opportunities and cultural events.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'True, but the trade-off is a high cost of living and stressful traffic.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'I get that. Still, once you build your career, moving to a quieter town is easier.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'That makes sense—start in the city for growth, then move for a calmer pace of life.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài trắc nghiệm 3 câu.', en: 'Listen and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'While big cities offer great career opportunities, the trade-off is a higher cost of living and faster pace of life.',
      voicePromptVi: 'Trong khi thành phố lớn mang lại cơ hội nghề nghiệp tốt, sự đánh đổi là chi phí sinh hoạt cao và nhịp sống hối hả hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Cấu trúc 3 bước nêu quan điểm (Point – Reason – Example)!', en: 'Day 5: The 3-step Point–Reason–Example structure!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án chính xác.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w168d4-q1',
            question: { vi: 'Theo Minh, thành phố lớn có lợi thế gì cho người trẻ?', en: 'What advantage do big cities offer young people?' },
            options: ['Cheaper housing', 'More career opportunities and cultural events', 'Less traffic'],
            correctIndex: 1,
            explanation: { vi: 'Minh nhắc tới cơ hội nghề nghiệp và sự kiện văn hóa.', en: 'More career opportunities and cultural events.' },
          },
          {
            id: 'w168d4-q2',
            question: { vi: 'Sara nêu ra sự đánh đổi nào?', en: 'What trade-off does Sara mention?' },
            options: ['High cost of living and stressful traffic', 'Fewer restaurants', 'Boring weekends'],
            correctIndex: 0,
            explanation: { vi: 'Sara nhắc tới chi phí sinh hoạt cao và giao thông căng thẳng.', en: 'A high cost of living and stressful traffic.' },
          },
          {
            id: 'w168d4-q3',
            question: { vi: 'Lộ trình hợp lý mà cả hai đồng tình là gì?', en: 'What plan do they agree makes sense?' },
            options: ['Never leave the hometown', 'Start in the city for growth, then move somewhere calmer', 'Work two jobs forever'],
            correctIndex: 1,
            explanation: { vi: 'Bắt đầu ở thành phố để phát triển sự nghiệp, sau đó chuyển về nơi yên bình hơn.', en: 'Start in the city for growth, then move for a calmer pace of life.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w168-point-reason-example',
      title: { vi: 'Công thức P-R-E: Quan điểm – Lý do – Ví dụ', en: 'The P-R-E Formula: Point, Reason, Example' },
      subtitle: { vi: 'firstly, for instance, that is why, in my view', en: 'Build persuasive 30-second arguments' },
      goal: {
        vi: 'Trình bày một quan điểm ngắn gọn trong 30 giây theo đúng 3 bước Point – Reason – Example.',
        en: 'Deliver a persuasive 30-second argument using Point, Reason, and Example.',
      },
      intro: {
        vi: 'Khi được hỏi "Do you think...?", đừng chỉ trả lời "Yes, I think so" rồi im lặng! Hãy dùng P-R-E: Nêu ý chính (Point) → Giải thích vì sao (Reason) → Đưa 1 ví dụ cụ thể (Example).',
        en: 'Never stop at "Yes, I think so." Use P-R-E: state your Point, give a Reason, and support it with an Example.',
      },
      vocab: [
        { en: 'for instance', ipa: '/fɔːr ˈɪn.stəns/', vi: 'ví dụ như', example: 'For instance, bike lanes make short trips much safer.', exampleVi: 'Ví dụ như làn đường cho xe đạp giúp các chuyến đi ngắn an toàn hơn nhiều.' },
        { en: 'in my view', ipa: '/ɪn maɪ vjuː/', vi: 'theo quan điểm của tôi', example: 'In my view, four-day workweeks can boost focus.', exampleVi: 'Theo quan điểm của tôi, tuần làm việc 4 ngày có thể tăng sự tập trung.' },
        { en: 'practical', ipa: '/ˈpræk.tɪ.kəl/', vi: 'thực tế, thiết thực', example: 'That is a practical way to reduce plastic waste.', exampleVi: 'Đó là cách thiết thực để giảm rác thải nhựa.' },
      ],
      patterns: [
        {
          en: 'In my view, [Point]. That is because [Reason]. For instance, [Example].',
          vi: 'Theo quan điểm của tôi, [Quan điểm]. Đó là vì [Lý do]. Ví dụ như [Ví dụ].',
        },
      ],
      pronunciation: [
        {
          sound: 'for instance /fɔːr ˈɪn.stəns/',
          ipa: '/fɔːr ˈɪn.stəns/',
          tip: { vi: 'Nối âm nhẹ giữa "for" và "instance": fə-RIN-stəns.', en: 'Link "for" into "instance": fuh-RIN-stuhns.' },
          example: 'for instance · in my view · practical',
        },
      ],
      audioLines: [
        'In my view, cities should invest more in public parks.',
        'That is because green spaces directly improve mental health and air quality.',
        'For instance, in my neighborhood, a small park turned an empty lot into a lively place where families walk every evening.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu P-R-E và thử tự tạo 1 đoạn P-R-E về chủ đề dùng túi vải thay túi nilon.', en: 'Listen to the P-R-E lines and create one on reusable bags.' },
      ],
      voicePromptEn: 'In my view, reusable bags should be standard because they cut plastic waste. For instance, keeping one in my backpack saves five bags a week.',
      voicePromptVi: 'Theo tôi, túi dùng lại nên trở thành tiêu chuẩn vì giúp giảm rác nhựa. Ví dụ, để sẵn một túi trong ba lô giúp tôi tiết kiệm 5 túi mỗi tuần.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản biện nhanh trong 6 giây!', en: 'Day 6: Speed Drill for quick polite counterpoints!' },
    },
    {
      dayNumber: 6,
      slug: 'w168-debate-speed-drill',
      title: { vi: 'Speed Drill: Phản biện lịch sự tốc độ cao', en: 'Speed Drill: Polite Debate Reflexes' },
      subtitle: { vi: '5 câu hỏi tranh luận đời sống', en: 'Acknowledge + pivot within the timer' },
      goal: {
        vi: 'Phản xạ công nhận ý đối phương và đưa quan điểm của mình trong 6 giây.',
        en: 'Acknowledge a viewpoint and present your counterpoint within 6 seconds.',
      },
      intro: {
        vi: 'Hãy dùng ngay các cụm đệm như "I see your point, however..." hoặc "In my view..." khi đồng hồ đếm ngược bắt đầu.',
        en: 'Reach right for cushions like "I see your point, however..." or "In my view..." as soon as the timer starts.',
      },
      vocab: [
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'nghe cũng hợp lý đấy', example: 'Fair enough, but we still need a backup plan.', exampleVi: 'Nghe cũng hợp lý đấy, nhưng ta vẫn cần kế hoạch dự phòng.' },
        { en: 'drawback', ipa: '/ˈdrɔː.bæk/', vi: 'hạn chế, điểm bất lợi', example: 'One drawback is the higher upfront cost.', exampleVi: 'Một hạn chế là chi phí ban đầu cao hơn.' },
      ],
      patterns: [
        {
          en: 'Fair enough, though one drawback is [issue].',
          vi: 'Cũng hợp lý, mặc dù một điểm bất lợi là [vấn đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'drawback /ˈdrɔː.bæk/',
          ipa: '/ˈdrɔː.bæk/',
          tip: { vi: 'Nhấn âm đầu: DRAW-bæk.', en: 'Stress the first syllable: DRAW-back.' },
          example: 'drawback · fair enough · trade-off',
        },
      ],
      audioLines: [
        'I see your point about electric cars, though charging stations are still limited in some areas.',
        'In my view, learning a second language is worth the effort because it opens global career doors.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill với ngữ điệu lịch sự.', en: 'Complete all 5 Speed Drill prompts with a polite tone.' },
      ],
      voicePromptEn: 'I see your point about cashless payments; having said that, keeping a little cash is still useful during outages.',
      voicePromptVi: 'Tôi hiểu ý bạn về thanh toán không tiền mặt; tuy vậy, giữ một ít tiền mặt vẫn hữu ích khi mất mạng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tranh luận cà phê cuối tuần cùng bạn Clara!', en: 'Day 7: Coffee-shop debate role-play with Clara!' },
      speedDrill: [
        {
          id: 'w168-sd1',
          questionEn: 'Some people say working from home makes people lazy. What do you think?',
          questionVi: 'Có người bảo làm ở nhà khiến người ta lười hơn. Bạn nghĩ sao?',
          responseSeconds: 6,
          modelAnswerEn: 'I see why some worry about that; however, most remote workers are actually more focused without office noise.',
          hintVi: 'Công nhận nhẹ rồi phản biện bằng "however".',
        },
        {
          id: 'w168-sd2',
          questionEn: 'Should smartphones be banned in high school classrooms?',
          questionVi: 'Có nên cấm điện thoại trong lớp học cấp ba không?',
          responseSeconds: 6,
          modelAnswerEn: 'In my view, yes during lectures, because phones distract students. For instance, keeping them in bags helps attention.',
          hintVi: 'Dùng công thức P-R-E (Point – Reason – Example).',
        },
        {
          id: 'w168-sd3',
          questionEn: 'Is it better to rent an apartment or buy a house in a big city?',
          questionVi: 'Ở thành phố lớn thì thuê căn hộ hay mua nhà tốt hơn?',
          responseSeconds: 6,
          modelAnswerEn: 'Renting offers flexibility, whereas buying builds long-term value, so it depends on your career stage.',
          hintVi: 'So sánh 2 vế với "whereas".',
        },
        {
          id: 'w168-sd4',
          questionEn: 'Do you agree that AI will replace most office jobs?',
          questionVi: 'Bạn có đồng ý AI sẽ thay thế hầu hết việc văn phòng không?',
          responseSeconds: 6,
          modelAnswerEn: 'I agree to some extent that routine tasks will change, but human judgment and empathy are still essential.',
          hintVi: 'Dùng "I agree to some extent, but...".',
        },
        {
          id: 'w168-sd5',
          questionEn: 'Is living in a small town boring for young adults?',
          questionVi: 'Sống ở thị trấn nhỏ có nhàm chán với người trẻ không?',
          responseSeconds: 6,
          modelAnswerEn: 'Having said that, small towns have lower living costs and a strong sense of community.',
          hintVi: 'Dùng "Having said that" để nêu mặt tích cực.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w168-debate-roleplay',
      title: { vi: 'Nhập vai: Tranh luận lịch sự cùng Clara', en: 'Role-Play: Polite Debate with Clara' },
      subtitle: { vi: '8 lượt trao đổi về tuần làm việc 4 ngày', en: '8-turn discussion on the 4-day workweek' },
      goal: {
        vi: 'Tranh luận 8 lượt tự nhiên về chủ đề "Tuần làm việc 4 ngày", biết đồng tình một phần và đưa ví dụ thuyết phục.',
        en: 'Hold an 8-turn polite debate on the 4-day workweek using balanced arguments.',
      },
      intro: {
        vi: 'Bạn và đồng nghiệp Clara đang uống cà phê và bàn về tin tức một công ty thử nghiệm tuần làm việc 4 ngày. Hãy giữ tinh thần cởi mở và lịch sự!',
        en: 'You and your coworker Clara are chatting over coffee about a company testing a 4-day workweek. Keep it friendly and balanced!',
      },
      vocab: [
        { en: 'burnout', ipa: '/ˈbɜːrn.aʊt/', vi: 'kiệt sức vì công việc', example: 'Shorter weeks help prevent employee burnout.', exampleVi: 'Tuần làm việc ngắn hơn giúp ngăn ngừa kiệt sức.' },
        { en: 'pilot program', ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/', vi: 'chương trình thí điểm', example: 'A three-month pilot program is a smart way to test it.', exampleVi: 'Chương trình thí điểm 3 tháng là cách thông minh để thử nghiệm.' },
      ],
      patterns: [
        {
          en: 'That is a fair point; on the other hand, [counterpoint].',
          vi: 'Ý đó hợp lý đấy; mặt khác, [ý phản biện].',
        },
      ],
      pronunciation: [
        {
          sound: 'burnout /ˈbɜːrn.aʊt/',
          ipa: '/ˈbɜːrn.aʊt/',
          tip: { vi: 'Nhấn âm đầu: BURN-out.', en: 'Stress the first syllable: BURN-out.' },
          example: 'burnout · pilot program · flexibility',
        },
      ],
      audioLines: [
        'I see your point about customer support coverage.',
        'Having said that, a four-day workweek can reduce burnout and boost focus.',
        'Perhaps a three-month pilot program is the best way to measure results.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt tranh luận với Clara và tự chấm điểm.', en: 'Complete the 8-turn debate with Clara and self-rate.' },
      ],
      voicePromptEn: 'I see your point about client coverage; having said that, a rotating four-day schedule could reduce burnout.',
      voicePromptVi: 'Mình hiểu ý bạn về việc trực hỗ trợ khách hàng; tuy vậy, lịch làm 4 ngày xoay ca có thể giúp giảm kiệt sức.',
      nextDayTeaser: { vi: 'Tuần 169: Xử lý sự cố khẩn cấp khi đi công tác và du lịch!', en: 'Week 169: Handling Travel & Business Emergencies!' },
      rolePlay: {
        scenario: { vi: 'Tranh luận thân thiện giờ giải lao với đồng nghiệp Clara về "Tuần làm việc 4 ngày".', en: 'Friendly break-time debate with coworker Clara on the 4-day workweek.' },
        partnerName: 'Clara',
        learnerRole: 'Đồng nghiệp (Coworker)',
        lines: [
          { speaker: 'partner', en: 'Did you read that article about companies switching to a four-day workweek? Honestly, I doubt it works for every team.', vi: 'Bạn đọc bài báo về mấy công ty chuyển sang làm 4 ngày/tuần chưa? Thật lòng mình nghi ngờ nó hợp với mọi nhóm.' },
          { speaker: 'learner', en: 'I see your point, especially for client-facing teams. Having said that, I think it can boost focus and reduce burnout.', vi: 'Mình hiểu ý bạn, nhất là với nhóm tiếp xúc khách hàng. Tuy nhiên, mình nghĩ nó giúp tăng tập trung và giảm kiệt sức.', hint: { vi: 'Công nhận trước rồi dùng "Having said that".', en: 'Acknowledge first, then use "Having said that".' } },
          { speaker: 'partner', en: 'Maybe, but won’t people just feel more stressed trying to fit five days of work into four?', vi: 'Có thể, nhưng liệu mọi người có bị áp lực hơn khi phải nhồi việc 5 ngày vào 4 ngày không?' },
          { speaker: 'learner', en: 'That is a valid concern. For instance, companies would need to cut unnecessary meetings first so teams actually save time.', vi: 'Đó là lo ngại hợp lý. Ví dụ, công ty cần cắt bớt họp hành không cần thiết trước để nhóm thực sự tiết kiệm thời gian.', hint: { vi: 'Dùng "valid concern" và đưa 1 ví dụ ("For instance").', en: 'Use "valid concern" and give an example.' } },
          { speaker: 'partner', en: 'True! Half of our weekly meetings could easily be a short message. Still, clients expect support on Fridays.', vi: 'Đúng thật! Nửa số cuộc họp tuần của mình chỉ cần nhắn tin là xong. Dù vậy, khách hàng vẫn cần hỗ trợ vào thứ Sáu.' },
          { speaker: 'learner', en: 'I agree to some extent. On the other hand, teams could rotate Fridays off so someone is always available.', vi: 'Mình đồng ý phần nào. Mặt khác, các nhóm có thể xoay ca nghỉ thứ Sáu để luôn có người trực.', hint: { vi: 'Dùng "I agree to some extent" và "On the other hand".', en: 'Use "I agree to some extent" and "On the other hand".' } },
          { speaker: 'partner', en: 'Rotating schedules actually sounds very practical. Would you test it here if management asked?', vi: 'Lịch xoay ca nghe thực tế đấy. Nếu ban giám đốc hỏi, bạn có muốn thử nghiệm ở đây không?' },
          { speaker: 'learner', en: 'Definitely—a three-month pilot program would give us real data on both productivity and customer satisfaction.', vi: 'Chắc chắn rồi—một chương trình thí điểm 3 tháng sẽ cho ta số liệu thực tế về năng suất lẫn sự hài lòng của khách hàng.', hint: { vi: 'Đề xuất "pilot program" để kết thúc tích cực.', en: 'Propose a pilot program for a constructive close.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w168-c1', label: { vi: 'Dùng cụm đệm phản biện lịch sự', en: 'Used polite disagreement cushions' }, description: { vi: 'Biết công nhận ý đối phương trước khi nêu ý ngược lại.', en: 'Acknowledged the other view before pivoting.' }, maxPoints: 5 },
        { id: 'w168-c2', label: { vi: 'Lập luận có lý do & ví dụ (P-R-E)', en: 'Supported points with reasons/examples' }, description: { vi: 'Không chỉ nói đồng ý/không đồng ý suông.', en: 'Gave practical reasons or concrete examples.' }, maxPoints: 5 },
        { id: 'w168-c3', label: { vi: 'Giọng điệu bình tĩnh, hợp tác', en: 'Calm, collaborative tone' }, description: { vi: 'Ngữ điệu tự nhiên, tôn trọng người đối thoại.', en: 'Respectful intonation and natural pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_169 = buildWeekLessons({
  weekNumber: 169,
  level: 'Level A2→B1',
  weekTitleVi: 'Xử lý sự cố khẩn cấp khi đi công tác/du lịch',
  weekTitleEn: 'Handling Travel & Business Emergencies',
  days: [
    {
      dayNumber: 1,
      slug: 'w169-flight-delay-rebooking',
      title: { vi: 'Trễ chuyến, mất kết nối & Đổi vé gấp', en: 'Flight Delays, Missed Connections & Rebooking' },
      subtitle: { vi: 'rebook, connecting flight, itinerary, compensation, standby', en: 'Solve airport disruptions calmly and clearly' },
      goal: {
        vi: 'Trình bày rõ vấn đề bị trễ/lỡ chuyến và yêu cầu nhân viên hãng bay đổi chuyến tiếp theo hoặc hỗ trợ khách sạn.',
        en: 'Explain missed connections clearly and request rebooking or accommodation.',
      },
      intro: {
        vi: 'Khi đi công tác hoặc du lịch quốc tế, sự cố trễ chuyến hay mất hành lý đòi hỏi bạn phải nói vừa lịch sự vừa dứt khoát để được ưu tiên xử lý nhanh.',
        en: 'During travel disruptions, being both polite and firm helps you get rebooked faster.',
      },
      vocab: [
        { en: 'connecting flight', ipa: '/kəˈnek.tɪŋ flaɪt/', vi: 'chuyến bay nối chuyến', example: 'I am going to miss my connecting flight to Singapore.', exampleVi: 'Tôi sắp bị lỡ chuyến bay nối chuyến đi Singapore.' },
        { en: 'rebook', ipa: '/ˌriːˈbʊk/', vi: 'đặt lại vé/chuyến khác', example: 'Could you rebook me on the earliest morning flight?', exampleVi: 'Bạn có thể đặt lại cho tôi chuyến sớm nhất sáng mai không?' },
        { en: 'itinerary', ipa: '/aɪˈtɪn.ə.rer.i/', vi: 'lịch trình chuyến đi', example: 'Here is my confirmation number and itinerary.', exampleVi: 'Đây là mã xác nhận và lịch trình của tôi.' },
        { en: 'voucher', ipa: '/ˈvaʊ.tʃɚ/', vi: 'phiếu hỗ trợ (ăn uống/khách sạn)', example: 'Does the airline provide a hotel voucher for overnight delays?', exampleVi: 'Hãng có cấp phiếu khách sạn khi bị hoãn qua đêm không?' },
      ],
      patterns: [
        {
          en: 'Because my first flight was delayed, I missed my connecting flight. Could you rebook me on [option]?',
          vi: 'Vì chuyến đầu bị trễ nên tôi lỡ chuyến nối. Bạn đổi giúp tôi sang [lựa chọn] được không?',
        },
        {
          en: 'I have an important meeting at [time], so I really appreciate any priority option.',
          vi: 'Tôi có cuộc họp quan trọng lúc [giờ], nên tôi rất cảm kích nếu được ưu tiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'itinerary /aɪˈtɪn.ə.rer.i/',
          ipa: '/aɪˈtɪn.ə.rer.i/',
          tip: { vi: 'Đọc 5 âm tiết: ai-TIN-ə-rer-i, nhấn âm hai.', en: 'Stress the second syllable: eye-TIN-uh-rer-ee.' },
          example: 'itinerary · connecting · voucher',
        },
      ],
      audioLines: [
        'Excuse me, my incoming flight arrived forty minutes late, so I missed my connecting flight.',
        'I have a client presentation at ten a.m. tomorrow.',
        'Could you check if there is an available seat on the next flight tonight, or put me on standby?',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập đọc rõ mã xác nhận, giờ họp quan trọng.', en: 'Listen to the 3 lines and practice stating your urgent schedule.' },
      ],
      voicePromptEn: 'My first flight was delayed, so I missed my connection. Could you rebook me on the next available flight tonight?',
      voicePromptVi: 'Chuyến đầu của tôi bị trễ nên tôi lỡ chuyến nối. Bạn có thể đặt lại cho tôi chuyến sớm nhất tối nay không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại xử lý thất lạc hành lý tại sân bay!', en: 'Day 2: Reporting lost luggage at the airport!' },
    },
    {
      dayNumber: 2,
      slug: 'w169-lost-luggage-claim',
      title: { vi: 'Báo mất hành lý & Mô tả chi tiết', en: 'Lost Luggage Claims & Detailed Descriptions' },
      subtitle: { vi: 'baggage claim, tag number, hard-shell, deliver, reimburse', en: 'File a lost baggage report accurately' },
      goal: {
        vi: 'Nghe hiểu nhân viên sân bay hỏi thông tin hành lý thất lạc và biết cách yêu cầu giao về khách sạn.',
        en: 'Understand baggage-claim questions and arrange hotel delivery.',
      },
      intro: {
        vi: 'Hành lý không ra trên băng chuyền? Đừng hoảng! Bạn chỉ cần giữ cuống vé (baggage tag), mô tả màu sắc/chất liệu vali và ghi rõ địa chỉ khách sạn.',
        en: 'Bag missing from the carousel? Keep your baggage tag, describe the suitcase clearly, and provide your hotel address.',
      },
      vocab: [
        { en: 'baggage claim', ipa: '/ˈbæɡ.ɪdʒ kleɪm/', vi: 'khu vực nhận hành lý', example: 'Please report missing bags at the baggage claim desk.', exampleVi: 'Vui lòng báo mất hành lý tại quầy nhận hành lý.' },
        { en: 'hard-shell', ipa: '/ˈhɑːrd.ʃel/', vi: 'vỏ cứng (vali)', example: 'It is a navy-blue hard-shell suitcase with four wheels.', exampleVi: 'Đó là vali vỏ cứng màu xanh navy có bốn bánh xe.' },
        { en: 'reimburse', ipa: '/ˌriː.ɪmˈbɜːrs/', vi: 'hoàn tiền, bồi hoàn chi phí', example: 'Will the airline reimburse essential toiletries?', exampleVi: 'Hãng bay có hoàn tiền đồ dùng cá nhân thiết yếu không?' },
        { en: 'reference number', ipa: '/ˈref.ɚ.əns ˈnʌm.bɚ/', vi: 'mã hồ sơ theo dõi', example: 'Keep this reference number to track your bag online.', exampleVi: 'Hãy giữ mã hồ sơ này để theo dõi hành lý trực tuyến.' },
      ],
      patterns: [
        {
          en: 'My [color + type] suitcase didn’t arrive. Here is my baggage tag.',
          vi: 'Vali [màu + loại] của tôi chưa tới. Đây là thẻ hành lý của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'reimburse /ˌriː.ɪmˈbɜːrs/',
          ipa: '/ˌriː.ɪmˈbɜːrs/',
          tip: { vi: 'Trọng âm rơi vào âm cuối -BURSE: ree-im-BURS.', en: 'Stress the final syllable: ree-im-BURSE.' },
          example: 'reimburse · baggage · reference',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Traveler', text: 'Excuse me, my suitcase never came out on carousel four. Here is my baggage tag.' },
        { speaker: 'B', speakerLabel: 'Agent', text: 'I am sorry about that. Can you describe the bag and give me your hotel address?' },
        { speaker: 'A', speakerLabel: 'Traveler', text: 'It is a medium dark-gray hard-shell suitcase with a red ribbon on the handle. I am staying at the Harbor Hotel.' },
        { speaker: 'B', speakerLabel: 'Agent', text: 'Got it. Here is your reference number. Once we locate it, we will deliver it to your hotel tomorrow morning, and you can claim up to seventy-five dollars for essentials.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tại quầy hành lý và hoàn thành bài trắc nghiệm.', en: 'Listen to the baggage desk dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'My dark-gray hard-shell suitcase did not arrive. Could you deliver it to my hotel once it is located?',
      voicePromptVi: 'Vali vỏ cứng màu xám đậm của tôi chưa tới. Khi tìm thấy, bên bạn giao về khách sạn giúp tôi nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Sự cố khách sạn, thẻ tín dụng & y tế nhẹ!', en: 'Day 3: Hotel, card & minor medical emergencies!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w169d2-q1',
            question: { vi: 'Vali của hành khách trông như thế nào?', en: 'What does the traveler’s suitcase look like?' },
            options: ['Black soft bag with a yellow tag', 'Dark-gray hard-shell with a red ribbon', 'Large silver trunk'],
            correctIndex: 1,
            explanation: { vi: 'Vali vỏ cứng màu xám đậm, có dải ruy băng đỏ ở tay cầm.', en: 'A dark-gray hard-shell suitcase with a red ribbon on the handle.' },
          },
          {
            id: 'w169d2-q2',
            question: { vi: 'Hãng bay sẽ giao hành lý khi nào?', en: 'When will the airline deliver the bag?' },
            options: ['In one hour', 'Tomorrow morning', 'Next week'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói sẽ giao về khách sạn vào sáng mai.', en: 'Tomorrow morning.' },
          },
          {
            id: 'w169d2-q3',
            question: { vi: 'Hành khách được hoàn tối đa bao nhiêu tiền cho đồ thiết yếu?', en: 'How much can the traveler claim for essentials?' },
            options: ['Up to $50', 'Up to $75', 'Up to $150'],
            correctIndex: 1,
            explanation: { vi: 'Họ được bồi hoàn tối đa 75 đô la cho đồ thiết yếu.', en: 'Up to seventy-five dollars.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w169-hotel-and-card-issues',
      title: { vi: 'Sự cố khách sạn, khóa thẻ & mất kết nối mạng', en: 'Hotel Room Issues, Blocked Cards & Tech Glitches' },
      subtitle: { vi: 'declined, authorize, switch rooms, malfunctioning, receipt', en: 'Resolve urgent business-trip hiccups' },
      goal: {
        vi: 'Nghe hiểu và xử lý nhanh khi thẻ bị từ chối thanh toán hoặc phòng khách sạn gặp trục trặc.',
        en: 'Handle declined cards and hotel room issues smoothly on business trips.',
      },
      intro: {
        vi: 'Đi công tác sợ nhất là thẻ bị khóa đột ngột hoặc điều hòa/Wi-Fi phòng hỏng ngay trước giờ họp online. Hôm nay bạn luyện nghe 2 tình huống này.',
        en: 'A blocked card or broken Wi-Fi right before a client call is stressful. Practice handling these hiccups today.',
      },
      vocab: [
        { en: 'declined', ipa: '/dɪˈklaɪnd/', vi: 'bị từ chối (thẻ thanh toán)', example: 'My corporate card was declined at check-in.', exampleVi: 'Thẻ công ty của tôi bị từ chối khi nhận phòng.' },
        { en: 'malfunctioning', ipa: '/ˌmælˈfʌŋk.ʃən.ɪŋ/', vi: 'bị trục trặc, không hoạt động đúng', example: 'The air conditioning in room 408 is malfunctioning.', exampleVi: 'Điều hòa ở phòng 408 đang bị trục trặc.' },
        { en: 'switch rooms', ipa: '/swɪtʃ ruːmz/', vi: 'đổi phòng', example: 'Would it be possible to switch rooms tonight?', exampleVi: 'Tối nay tôi có thể đổi phòng khác được không?' },
        { en: 'itemized receipt', ipa: '/ˈaɪ.tə.maɪzd rɪˈsiːt/', vi: 'hóa đơn liệt kê chi tiết', example: 'I need an itemized receipt for my expense report.', exampleVi: 'Tôi cần hóa đơn chi tiết để làm báo cáo chi phí.' },
      ],
      patterns: [
        {
          en: 'I apologize for the trouble, but [issue]. Would it be possible to [solution]?',
          vi: 'Xin lỗi làm phiền, nhưng [vấn đề]. Có thể [giải pháp] được không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'itemized /ˈaɪ.tə.maɪzd/',
          ipa: '/ˈaɪ.tə.maɪzd/',
          tip: { vi: 'Âm đầu /aɪ/, âm cuối /zd/: AI-tə-maizd.', en: 'Start with /aɪ/ and end with /zd/: EYE-tuh-mized.' },
          example: 'itemized · declined · malfunctioning',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Guest', text: 'Hi, I have an online client meeting in twenty minutes, and the Wi-Fi in room 512 keeps dropping.' },
        { speaker: 'B', speakerLabel: 'Reception', text: 'I am very sorry about that. Let me move you to a quiet room on the third floor right next to the router.' },
        { speaker: 'A', speakerLabel: 'Guest', text: 'Thank you so much. Also, my company card was declined earlier—could I pay the deposit with my personal card and get an itemized receipt?' },
        { speaker: 'B', speakerLabel: 'Reception', text: 'Of course, we can split the payment and email your itemized receipt right after checkout.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn hội thoại và làm bài trắc nghiệm.', en: 'Listen to the hotel dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'The Wi-Fi in my room keeps dropping before my meeting. Could I switch to a quieter room and get an itemized receipt?',
      voicePromptVi: 'Wi-Fi phòng tôi cứ bị rớt ngay trước cuộc họp. Tôi có thể đổi sang phòng yên tĩnh hơn và lấy hóa đơn chi tiết không?',
      nextDayTeaser: { vi: 'Ngày 4: Báo cáo sự cố khẩn cấp cho sếp & khách hàng!', en: 'Day 4: Updating your manager and client during an emergency!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w169d3-q1',
            question: { vi: 'Vấn đề của vị khách ở phòng 512 là gì?', en: 'What is the guest’s issue in room 512?' },
            options: ['No hot water', 'Wi-Fi keeps dropping before a meeting', 'Loud construction outside'],
            correctIndex: 1,
            explanation: { vi: 'Wi-Fi bị rớt liên tục 20 phút trước cuộc họp khách hàng.', en: 'The Wi-Fi keeps dropping 20 minutes before a client meeting.' },
          },
          {
            id: 'w169d3-q2',
            question: { vi: 'Lễ tân đề xuất giải pháp gì?', en: 'What solution does the receptionist offer?' },
            options: ['Restarting the guest’s laptop', 'Moving to a quiet third-floor room near the router', 'Using a nearby café'],
            correctIndex: 1,
            explanation: { vi: 'Chuyển sang phòng yên tĩnh ở tầng 3 ngay cạnh bộ phát Wi-Fi.', en: 'Moving to a quiet room on the third floor right next to the router.' },
          },
          {
            id: 'w169d3-q3',
            question: { vi: 'Vị khách yêu cầu loại giấy tờ gì khi trả phòng?', en: 'What document does the guest ask for?' },
            options: ['A boarding pass', 'An itemized receipt', 'A hotel brochure'],
            correctIndex: 1,
            explanation: { vi: 'Khách xin hóa đơn liệt kê chi tiết (itemized receipt).', en: 'An itemized receipt.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w169-updating-client-or-boss',
      title: { vi: 'Thông báo sự cố & Đề xuất phương án dự phòng', en: 'Updating Stakeholders with a Backup Plan' },
      subtitle: { vi: 'unexpected delay, backup plan, reschedule, keep posted', en: 'Communicate emergencies professionally at work' },
      goal: {
        vi: 'Biết cách gọi điện hoặc nhắn tin báo trễ chuyên nghiệp kèm sẵn 2 phương án thay thế.',
        en: 'Notify managers or clients of travel delays while offering clear backup options.',
      },
      intro: {
        vi: 'Nguyên tắc vàng khi báo sự cố công tác: Đừng chỉ báo "Tôi bị kẹt ở sân bay", hãy báo luôn "Tôi đã đặt chuyến kế tiếp và đề xuất dời họp sang 2 giờ chiều hoặc họp trực tuyến."',
        en: 'Never report a problem without a solution. Always pair the delay update with one or two clear backup options.',
      },
      vocab: [
        { en: 'unexpected delay', ipa: '/ˌʌn.ɪkˈspek.tɪd dɪˈleɪ/', vi: 'sự chậm trễ ngoài ý muốn', example: 'Due to an unexpected delay, I will land two hours late.', exampleVi: 'Do sự chậm trễ ngoài ý muốn, tôi sẽ hạ cánh muộn 2 tiếng.' },
        { en: 'reschedule', ipa: '/ˌriːˈskedʒ.uːl/', vi: 'dời lịch', example: 'Could we reschedule our in-person meeting to three p.m.?', exampleVi: 'Chúng ta có thể dời cuộc họp trực tiếp sang 3 giờ chiều không?' },
        { en: 'keep posted', ipa: '/kiːp ˈpoʊ.stɪd/', vi: 'cập nhật liên tục cho ai biết', example: 'I will keep you posted as soon as I board.', exampleVi: 'Tôi sẽ cập nhật ngay cho bạn khi tôi lên máy bay.' },
      ],
      patterns: [
        {
          en: 'I am calling to let you know about [delay], so I propose we either [option A] or [option B].',
          vi: 'Tôi gọi để báo về [sự cố trễ], nên tôi đề xuất mình hoặc [phương án A] hoặc [phương án B].',
        },
      ],
      pronunciation: [
        {
          sound: 'reschedule /ˌriːˈskedʒ.uːl/',
          ipa: '/ˌriːˈskedʒ.uːl/',
          tip: { vi: 'Trong tiếng Anh Mỹ đọc là ri-SKEJ-ool.', en: 'In US English, say ree-SKEJ-ool.' },
          example: 'reschedule · unexpected · backup plan',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Traveler', text: 'Hi Rachel, I am calling to give you a quick heads-up—my morning flight was canceled due to weather.' },
        { speaker: 'B', speakerLabel: 'Manager', text: 'Oh no! Thanks for letting me know early. What is our backup plan for the eleven a.m. client pitch?' },
        { speaker: 'A', speakerLabel: 'Traveler', text: 'I am already rebooked on the noon flight. We can either join the eleven a.m. pitch virtually from the airport lounge, or push it to four p.m. in person.' },
        { speaker: 'B', speakerLabel: 'Manager', text: 'Joining virtually at eleven works best. Send me the slides now just in case, and keep me posted.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc gọi và trả lời 3 câu trắc nghiệm.', en: 'Listen to the call and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'My flight was canceled, so I propose we either meet virtually at eleven or reschedule in person to four p.m.',
      voicePromptVi: 'Chuyến bay của tôi bị hủy, nên tôi đề xuất mình họp trực tuyến lúc 11 giờ hoặc dời họp trực tiếp sang 4 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 5: Giữ bình tĩnh & xin hỗ trợ y tế hoặc an ninh khẩn cấp!', en: 'Day 5: Staying calm in medical or urgent safety situations!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi và chọn đáp án đúng.', en: 'Listen to the call and choose the correct answer.' },
        items: [
          {
            id: 'w169d4-q1',
            question: { vi: 'Tại sao chuyến bay buổi sáng bị hủy?', en: 'Why was the morning flight canceled?' },
            options: ['Mechanical problem', 'Weather', 'Overbooking'],
            correctIndex: 1,
            explanation: { vi: 'Chuyến bay bị hủy do thời tiết ("due to weather").', en: 'It was canceled due to weather.' },
          },
          {
            id: 'w169d4-q2',
            question: { vi: 'Hai phương án dự phòng được đưa ra là gì?', en: 'What two backup options are proposed?' },
            options: ['Cancel or send an email', 'Join virtually at 11 a.m. or meet at 4 p.m.', 'Ask another team to pitch'],
            correctIndex: 1,
            explanation: { vi: 'Họp online lúc 11 giờ hoặc dời gặp trực tiếp lúc 4 giờ chiều.', en: 'Join virtually at 11 a.m. or push it to 4 p.m. in person.' },
          },
          {
            id: 'w169d4-q3',
            question: { vi: 'Quản lý Rachel chọn phương án nào?', en: 'Which option does Manager Rachel choose?' },
            options: ['Joining virtually at 11 a.m.', 'Pushing to 4 p.m.', 'Moving it to next week'],
            correctIndex: 0,
            explanation: { vi: 'Rachel chọn họp trực tuyến lúc 11 giờ và dặn gửi trước slide.', en: 'Joining virtually at eleven works best.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w169-urgent-medical-and-police',
      title: { vi: 'Khẩn cấp y tế, mất hộ chiếu & trình báo nhanh', en: 'Urgent Medical Help & Lost Passport Reports' },
      subtitle: { vi: 'allergic reaction, clinic, police report, embassy, urgent', en: 'State emergencies clearly and directly' },
      goal: {
        vi: 'Nói ngắn gọn, chính xác tình trạng khẩn cấp (dị ứng, sốt cao, mất hộ chiếu) để nhận trợ giúp kịp thời.',
        en: 'Communicate medical symptoms or a lost passport clearly for immediate help.',
      },
      intro: {
        vi: 'Trong tình huống khẩn cấp về sức khỏe hoặc giấy tờ, câu nói càng ngắn gọn, rõ từ khóa càng hiệu quả.',
        en: 'In medical or document emergencies, short, clear sentences with exact keywords get you help fastest.',
      },
      vocab: [
        { en: 'allergic reaction', ipa: '/əˈlɜːr.dʒɪk riˈæk.ʃən/', vi: 'phản ứng dị ứng', example: 'I am having a mild allergic reaction to seafood.', exampleVi: 'Tôi đang bị phản ứng dị ứng nhẹ với hải sản.' },
        { en: 'police report', ipa: '/pəˈliːs rɪˈpɔːrt/', vi: 'biên bản trình báo công an', example: 'I need a police report to apply for an emergency passport.', exampleVi: 'Tôi cần biên bản trình báo để xin hộ chiếu khẩn cấp.' },
        { en: 'embassy', ipa: '/ˈem.bə.si/', vi: 'đại sứ quán', example: 'Please help me contact the nearest embassy.', exampleVi: 'Làm ơn giúp tôi liên hệ đại sứ quán gần nhất.' },
      ],
      patterns: [
        {
          en: 'This is urgent. I need [a doctor / a police report] because [reason].',
          vi: 'Việc này rất khẩn cấp. Tôi cần [bác sĩ / biên bản trình báo] vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'allergic /əˈlɜːr.dʒɪk/',
          ipa: '/əˈlɜːr.dʒɪk/',
          tip: { vi: 'Nhấn âm hai: ə-LUR-jik.', en: 'Stress the second syllable: uh-LUR-jik.' },
          example: 'allergic · embassy · urgent',
        },
      ],
      audioLines: [
        'Excuse me, I lost my passport at the train station and need to file a police report.',
        'Could you direct me to the nearest station or help me call my embassy?',
        'Also, my colleague has a high fever—is there a twenty-four-hour clinic nearby?',
      ],
      missionSteps: [
        { vi: 'Đọc rõ 3 câu mẫu khẩn cấp với tốc độ bình tĩnh, không nuốt chữ.', en: 'Practice reading the 3 urgent lines clearly and calmly.' },
      ],
      voicePromptEn: 'This is urgent. I lost my passport and need a police report so I can contact my embassy.',
      voicePromptVi: 'Việc này khẩn cấp. Tôi bị mất hộ chiếu và cần biên bản trình báo để liên hệ đại sứ quán.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý sự cố trong 5–6 giây!', en: 'Day 6: Speed Drill for travel & business emergencies!' },
    },
    {
      dayNumber: 6,
      slug: 'w169-emergency-speed-drill',
      title: { vi: 'Speed Drill: Xử lý sự cố tốc độ cao', en: 'Speed Drill: Travel Emergency Reflexes' },
      subtitle: { vi: '5 tình huống sân bay, khách sạn & công tác', en: 'Respond calmly under time pressure' },
      goal: {
        vi: 'Phản xạ ngay yêu cầu giải pháp khi gặp 5 sự cố phổ biến nhất lúc đi công tác.',
        en: 'Request clear solutions immediately across 5 common travel emergencies.',
      },
      intro: {
        vi: 'Hãy nói thẳng vào vấn đề và giải pháp bạn cần trong vòng 6 giây!',
        en: 'State the problem and the exact solution you need within 6 seconds!',
      },
      vocab: [
        { en: 'priority', ipa: '/praɪˈɔːr.ə.ti/', vi: 'sự ưu tiên', example: 'Could I get priority rebooking for my morning meeting?', exampleVi: 'Tôi có thể được ưu tiên đổi vé cho cuộc họp sáng không?' },
        { en: 'shuttle', ipa: '/ˈʃʌt.əl/', vi: 'xe trung chuyển', example: 'Where can I catch the airport hotel shuttle?', exampleVi: 'Tôi đón xe trung chuyển khách sạn sân bay ở đâu?' },
      ],
      patterns: [
        {
          en: 'My [item/flight] has [problem]. Could you [request]?',
          vi: '[Đồ/chuyến bay] của tôi bị [vấn đề]. Bạn giúp tôi [yêu cầu] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'priority /praɪˈɔːr.ə.ti/',
          ipa: '/praɪˈɔːr.ə.ti/',
          tip: { vi: 'Nhấn âm hai: prai-OR-ə-ti.', en: 'Stress the second syllable: pry-OR-uh-tee.' },
          example: 'priority · shuttle · reimburse',
        },
      ],
      audioLines: [
        'My flight was delayed, so I missed my connection. Please rebook me on the next flight.',
        'My room key stopped working—could you reset it right away?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill xử lý sự cố.', en: 'Complete all 5 emergency Speed Drill prompts.' },
      ],
      voicePromptEn: 'My card was declined at check-in; can I pay with another card and still receive an itemized receipt?',
      voicePromptVi: 'Thẻ của tôi bị từ chối lúc nhận phòng; tôi thanh toán bằng thẻ khác và vẫn lấy hóa đơn chi tiết được chứ?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý sự cố liên hoàn tại sân bay & khách sạn!', en: 'Day 7: Airport & hotel emergency role-play!' },
      speedDrill: [
        {
          id: 'w169-sd1',
          questionEn: 'You just missed your connecting flight because the first plane was late. Speak to the gate agent.',
          questionVi: 'Bạn vừa lỡ chuyến nối vì máy bay đầu trễ. Hãy nói với nhân viên quầy.',
          responseSeconds: 6,
          modelAnswerEn: 'My first flight was delayed and I missed my connection. Could you rebook me on the earliest available flight?',
          hintVi: 'Dùng "delayed", "missed my connection", "rebook".',
        },
        {
          id: 'w169-sd2',
          questionEn: 'Your suitcase did not arrive at baggage claim. Report it.',
          questionVi: 'Vali của bạn không ra ở băng chuyền. Hãy báo nhân viên.',
          responseSeconds: 6,
          modelAnswerEn: 'My black hard-shell suitcase did not arrive. Here is my baggage tag—can you deliver it to my hotel?',
          hintVi: 'Mô tả vali + đưa thẻ hành lý + yêu cầu giao về khách sạn.',
        },
        {
          id: 'w169-sd3',
          questionEn: 'The Wi-Fi in your hotel room keeps dropping right before a client call.',
          questionVi: 'Wi-Fi phòng khách sạn cứ rớt ngay trước cuộc họp khách hàng.',
          responseSeconds: 6,
          modelAnswerEn: 'My room Wi-Fi keeps dropping before an urgent meeting. Would it be possible to switch to a quieter room?',
          hintVi: 'Nêu tính khẩn cấp và xin đổi phòng ("switch rooms").',
        },
        {
          id: 'w169-sd4',
          questionEn: 'Your flight is canceled and you need to update your manager.',
          questionVi: 'Chuyến bay bị hủy và bạn cần báo cho sếp kèm phương án.',
          responseSeconds: 6,
          modelAnswerEn: 'My flight was canceled, so I propose we join the eleven a.m. meeting virtually or reschedule to four p.m.',
          hintVi: 'Báo sự cố + đưa 2 phương án ("either... or...").',
        },
        {
          id: 'w169-sd5',
          questionEn: 'You lost your wallet and passport at a train station.',
          questionVi: 'Bạn làm mất ví và hộ chiếu ở ga tàu.',
          responseSeconds: 6,
          modelAnswerEn: 'This is urgent. I lost my passport and need a police report so I can contact my embassy.',
          hintVi: 'Dùng "This is urgent", "police report", "embassy".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w169-emergency-roleplay',
      title: { vi: 'Nhập vai: Xử lý sự cố chuyến công tác', en: 'Role-Play: Business Trip Emergency Desk' },
      subtitle: { vi: '8 lượt đối thoại cùng nhân viên hỗ trợ Maya', en: '8-turn airport & hotel problem-solving' },
      goal: {
        vi: 'Giải quyết trọn vẹn tình huống lỡ chuyến bay, xin phiếu khách sạn và báo mất hành lý trong 8 lượt.',
        en: 'Resolve a missed connection, hotel voucher, and missing bag across 8 turns.',
      },
      intro: {
        vi: 'Bạn đang quá cảnh trên đường đi công tác thì chuyến bay đầu bị trễ khiến bạn lỡ chuyến nối và thất lạc vali. Hãy làm việc với nhân viên hỗ trợ Maya để giải quyết từng bước!',
        en: 'On a business trip layover, a delay caused you to miss your connection and misplace your bag. Work with agent Maya to sort everything out!',
      },
      vocab: [
        { en: 'overnight layover', ipa: '/ˌoʊ.vɚˈnaɪt ˈleɪ.oʊ.vɚ/', vi: 'quá cảnh qua đêm', example: 'Since it is an overnight layover, I need a hotel voucher.', exampleVi: 'Vì phải quá cảnh qua đêm nên tôi cần phiếu khách sạn.' },
        { en: 'confirmation', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən/', vi: 'sự xác nhận / mã xác nhận', example: 'Could you print my new boarding confirmation?', exampleVi: 'Bạn in giúp tôi xác nhận lên máy bay mới được không?' },
      ],
      patterns: [
        {
          en: 'Thanks for rebooking me. Could you also check on [voucher / baggage]?',
          vi: 'Cảm ơn đã đổi vé giúp tôi. Bạn kiểm tra giúp tôi thêm [phiếu khách sạn / hành lý] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'confirmation /ˌkɑːn.fɚˈmeɪ.ʃən/',
          ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən/',
          tip: { vi: 'Nhấn âm ba: kon-fər-MAY-shən.', en: 'Stress the third syllable: kon-fer-MAY-shuhn.' },
          example: 'confirmation · layover · voucher',
        },
      ],
      audioLines: [
        'I missed my connecting flight because of the earlier delay.',
        'Please rebook me on the seven a.m. flight and issue a hotel voucher for tonight.',
        'My suitcase is missing too—please deliver it to the airport hotel.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt xử lý sự cố với Maya và tự đánh giá.', en: 'Complete the 8-turn emergency role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'Because my first flight was delayed, I missed my connection. Could you rebook me and provide a hotel voucher?',
      voicePromptVi: 'Vì chuyến đầu bị trễ nên tôi lỡ chuyến nối. Bạn đổi vé và cấp phiếu khách sạn giúp tôi nhé?',
      nextDayTeaser: { vi: 'Tuần 170: Đọc hiểu & Tóm tắt bài báo ngắn chuẩn B1!', en: 'Week 170: Reading & Summarizing Short Articles!' },
      rolePlay: {
        scenario: { vi: 'Tại quầy hỗ trợ khách hàng sân bay sau khi lỡ chuyến bay nối chuyến và chưa thấy hành lý.', en: 'At the airport customer service desk after missing a connection and losing luggage.' },
        partnerName: 'Maya',
        learnerRole: 'Khách công tác (Business Traveler)',
        lines: [
          { speaker: 'partner', en: 'Good evening, how can I help you at the transfer desk?', vi: 'Chào buổi tối, tôi có thể giúp gì cho anh/chị tại quầy nối chuyến ạ?' },
          { speaker: 'learner', en: 'Hi, my first flight arrived late, so I missed my connecting flight to Tokyo. Here is my itinerary.', vi: 'Chào bạn, chuyến đầu của tôi đến muộn nên tôi lỡ chuyến nối đi Tokyo. Đây là lịch trình của tôi.', hint: { vi: 'Nêu rõ lý do lỡ chuyến và đưa lịch trình.', en: 'Explain the missed connection and show your itinerary.' } },
          { speaker: 'partner', en: 'I see. The next available flight is tomorrow at seven a.m. Would you like me to rebook you on that one?', vi: 'Tôi thấy rồi. Chuyến còn chỗ sớm nhất là 7 giờ sáng mai. Anh/chị có muốn tôi đặt lại chuyến đó không?' },
          { speaker: 'learner', en: 'Yes, please rebook me. Since it is an overnight delay, does the airline provide a hotel voucher?', vi: 'Có, làm ơn đặt lại giúp tôi. Vì bị hoãn qua đêm, hãng có cấp phiếu khách sạn không ạ?', hint: { vi: 'Xác nhận đổi vé và hỏi về "hotel voucher".', en: 'Confirm rebooking and ask about a hotel voucher.' } },
          { speaker: 'partner', en: 'Yes, I can issue a hotel and meal voucher right here. Is there anything else?', vi: 'Có ạ, tôi có thể xuất phiếu khách sạn và ăn uống ngay đây. Còn việc gì khác không ạ?' },
          { speaker: 'learner', en: 'Actually, yes—my blue hard-shell suitcase did not arrive. Here is my baggage tag.', vi: 'Thực ra có—vali vỏ cứng màu xanh của tôi chưa tới. Đây là thẻ hành lý của tôi.', hint: { vi: 'Mô tả nhanh vali và đưa thẻ hành lý.', en: 'Describe your suitcase and hand over the baggage tag.' } },
          { speaker: 'partner', en: 'Got it. We will track it using this reference number and deliver it to the airport hotel.', vi: 'Tôi nhận được rồi. Chúng tôi sẽ theo dõi theo mã hồ sơ này và giao về khách sạn sân bay.' },
          { speaker: 'learner', en: 'Thank you! Also, could I get an itemized receipt or delay letter for my company expense report?', vi: 'Cảm ơn bạn! À, tôi có thể xin hóa đơn chi tiết hoặc giấy xác nhận trễ chuyến để báo cáo chi phí công ty không?', hint: { vi: 'Xin "itemized receipt" hoặc giấy xác nhận cho công ty.', en: 'Ask for an itemized receipt or delay letter.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w169-c1', label: { vi: 'Trình bày rõ sự cố & yêu cầu cụ thể', en: 'Clear problem & specific requests' }, description: { vi: 'Nêu đủ 3 việc: đổi chuyến, xin voucher và báo mất vali.', en: 'Handled rebooking, hotel voucher, and missing bag.' }, maxPoints: 5 },
        { id: 'w169-c2', label: { vi: 'Dùng đúng từ vựng sân bay/công tác', en: 'Accurate travel emergency vocabulary' }, description: { vi: 'Dùng tự nhiên connecting flight, rebook, voucher, itemized receipt.', en: 'Used key terms accurately under pressure.' }, maxPoints: 5 },
        { id: 'w169-c3', label: { vi: 'Thái độ bình tĩnh, lịch sự nhưng dứt khoát', en: 'Calm, polite, and assertive tone' }, description: { vi: 'Giữ giọng hợp tác để được ưu tiên hỗ trợ.', en: 'Maintained a constructive tone throughout.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_170 = buildWeekLessons({
  weekNumber: 170,
  level: 'Level A2→B1',
  weekTitleVi: 'Đọc hiểu & Tóm tắt bài báo ngắn',
  weekTitleEn: 'Reading & Summarizing Short Articles',
  days: [
    {
      dayNumber: 1,
      slug: 'w170-skimming-and-main-idea',
      title: { vi: 'Đọc lướt (Skimming) & Nắm ý chính bài báo', en: 'Skimming & Finding the Main Idea' },
      subtitle: { vi: 'headline, main idea, key finding, according to, focus on', en: 'Grasp the core message of an article fast' },
      goal: {
        vi: 'Nắm được ý chính của một đoạn tin tức ngắn trong 30 giây nhờ tiêu đề và câu chủ đề.',
        en: 'Identify the main idea of a short article quickly from headlines and topic sentences.',
      },
      intro: {
        vi: 'Ở trình độ B1, bạn không cần dịch từng từ khi đọc báo tiếng Anh! Hãy tìm 3 thứ: Tiêu đề (Headline) + Đối tượng được nói tới + Kết luận chính ("main finding").',
        en: 'At B1, you do not need to translate every word. Focus on the headline, the subject, and the main finding.',
      },
      vocab: [
        { en: 'headline', ipa: '/ˈhed.laɪn/', vi: 'tiêu đề bài báo', example: 'The headline summarizes the new city bike program.', exampleVi: 'Tiêu đề tóm tắt chương trình xe đạp mới của thành phố.' },
        { en: 'according to', ipa: '/əˈkɔːr.dɪŋ tuː/', vi: 'theo như (nguồn nào đó)', example: 'According to the report, evening traffic dropped by 12%.', exampleVi: 'Theo báo cáo, giao thông buổi tối giảm 12%.' },
        { en: 'key finding', ipa: '/kiː ˈfaɪn.dɪŋ/', vi: 'phát hiện chính', example: 'The key finding is that short breaks improve memory.', exampleVi: 'Phát hiện chính là nghỉ giải lao ngắn giúp cải thiện trí nhớ.' },
        { en: 'highlight', ipa: '/ˈhaɪ.laɪt/', vi: 'làm nổi bật, nhấn mạnh', example: 'The article highlights how small cafes use local beans.', exampleVi: 'Bài báo nhấn mạnh cách các quán nhỏ dùng hạt cà phê địa phương.' },
      ],
      patterns: [
        {
          en: 'This article mainly focuses on [topic] and highlights that [main idea].',
          vi: 'Bài báo này chủ yếu tập trung vào [chủ đề] và nhấn mạnh rằng [ý chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'according to /əˈkɔːr.dɪŋ tuː/',
          ipa: '/əˈkɔːr.dɪŋ tuː/',
          tip: { vi: 'Nhấn âm hai: ə-KOR-ding tu.', en: 'Stress the second syllable: uh-KOR-ding too.' },
          example: 'according to · headline · highlight',
        },
      ],
      audioLines: [
        'According to a recent city survey, more commuters are choosing electric bikes for trips under five kilometers.',
        'The article highlights two main reasons: lower fuel costs and faster travel during rush hour.',
        'In short, short-distance cycling is becoming a practical daily habit.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tóm tắt ngắn và thử nhắc lại ý chính bằng 1 câu.', en: 'Listen to the short summary and restate the main idea in one sentence.' },
      ],
      voicePromptEn: 'This article mainly focuses on urban cycling and highlights that e-bikes save time during rush hour.',
      voicePromptVi: 'Bài báo này chủ yếu nói về đi xe đạp ở đô thị và nhấn mạnh rằng xe đạp điện tiết kiệm thời gian vào giờ cao điểm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tóm tắt tin tức công nghệ & đời sống!', en: 'Day 2: Listening to short news summaries!' },
    },
    {
      dayNumber: 2,
      slug: 'w170-summarizing-news-clips',
      title: { vi: 'Nghe & Tóm tắt bản tin ngắn (Ai – Cái gì – Vì sao)', en: 'Summarizing News: Who, What & Why' },
      subtitle: { vi: 'survey, trend, shift, cite, in summary', en: 'Extract core facts from short news reports' },
      goal: {
        vi: 'Nghe một bản tin ngắn 4 câu và rút ra đúng 3 yếu tố: Ai/Cái gì, Thay đổi gì, Lý do vì sao.',
        en: 'Extract who, what changed, and why from a short news report.',
      },
      intro: {
        vi: 'Khi kể lại một bài báo vừa đọc hoặc nghe cho bạn bè, bạn chỉ cần 3 mảnh ghép: Ai làm gì, điều gì thay đổi, và tại sao nó quan trọng.',
        en: 'When retelling an article to a friend, stick to three pieces: who, what changed, and why it matters.',
      },
      vocab: [
        { en: 'trend', ipa: '/trend/', vi: 'xu hướng', example: 'There is a growing trend toward cashless markets.', exampleVi: 'Đang có xu hướng tăng về các khu chợ không tiền mặt.' },
        { en: 'shift', ipa: '/ʃɪft/', vi: 'sự dịch chuyển, thay đổi', example: 'The report notes a clear shift in shopping habits.', exampleVi: 'Báo cáo ghi nhận sự dịch chuyển rõ rệt trong thói quen mua sắm.' },
        { en: 'in summary', ipa: '/ɪn ˈsʌm.ɚ.i/', vi: 'tóm lại là', example: 'In summary, flexible hours helped stores cut waste.', exampleVi: 'Tóm lại, giờ mở cửa linh hoạt giúp cửa hàng giảm lãng phí.' },
      ],
      patterns: [
        {
          en: 'In summary, [who] is seeing a shift toward [what] because [why].',
          vi: 'Tóm lại, [đối tượng] đang chứng kiến sự dịch chuyển sang [cái gì] bởi vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'summary /ˈsʌm.ɚ.i/',
          ipa: '/ˈsʌm.ɚ.i/',
          tip: { vi: 'Nhấn âm đầu: SUM-ər-i.', en: 'Stress the first syllable: SUM-uh-ree.' },
          example: 'summary · survey · trend',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: 'Did you see today’s article on neighborhood libraries?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'Yes! According to the report, local libraries are seeing a twenty percent jump in young adult visitors.' },
        { speaker: 'A', speakerLabel: 'Host', text: 'Really? What is driving that shift?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'They added quiet coworking desks, free Wi-Fi, and evening book clubs, so people treat them like free community hubs.' },
      ],
      missionSteps: [
        { vi: 'Nghe bản tin và trả lời 3 câu hỏi kiểm tra ý chính.', en: 'Listen to the news summary and answer the 3 comprehension questions.' },
      ],
      voicePromptEn: 'In summary, neighborhood libraries are seeing more young visitors because they added coworking desks and free Wi-Fi.',
      voicePromptVi: 'Tóm lại, các thư viện khu phố đang đón nhiều bạn trẻ hơn vì họ bổ sung bàn làm việc chung và Wi-Fi miễn phí.',
      nextDayTeaser: { vi: 'Ngày 3: Phân biệt Sự thật (Fact) & Ý kiến (Opinion) trong bài báo!', en: 'Day 3: Distinguishing Facts from Opinions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng từ bản tin.', en: 'Listen and choose the accurate summary details.' },
        items: [
          {
            id: 'w170d2-q1',
            question: { vi: 'Lượng khách trẻ đến thư viện địa phương tăng bao nhiêu?', en: 'How much did young adult visitors increase at local libraries?' },
            options: ['10%', '20%', '50%'],
            correctIndex: 1,
            explanation: { vi: 'Bài báo ghi nhận mức tăng 20% khách trẻ.', en: 'A twenty percent jump in young adult visitors.' },
          },
          {
            id: 'w170d2-q2',
            question: { vi: 'Thư viện đã bổ sung thêm tiện ích gì?', en: 'What did the libraries add?' },
            options: ['A coffee shop', 'Quiet coworking desks, free Wi-Fi, and book clubs', 'Video game rooms'],
            correctIndex: 1,
            explanation: { vi: 'Họ thêm bàn làm việc yên tĩnh, Wi-Fi miễn phí và câu lạc bộ sách buổi tối.', en: 'Quiet coworking desks, free Wi-Fi, and evening book clubs.' },
          },
          {
            id: 'w170d2-q3',
            question: { vi: 'Mọi người đang xem thư viện như nơi nào?', en: 'How are people treating the libraries now?' },
            options: ['Free community hubs', 'Bookstores', 'Quiet hotels'],
            correctIndex: 0,
            explanation: { vi: 'Họ xem thư viện như những trung tâm cộng đồng miễn phí.', en: 'Like free community hubs.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w170-fact-vs-opinion',
      title: { vi: 'Phân biệt Sự thật (Fact) & Quan điểm (Opinion)', en: 'Separating Facts from Opinions in Articles' },
      subtitle: { vi: 'evidence, claim, statistic, suggest, argue', en: 'Read critically at CEFR B1 level' },
      goal: {
        vi: 'Nhận biết câu nào là số liệu thực tế (fact) và câu nào là nhận định của tác giả (opinion).',
        en: 'Distinguish verifiable statistics from the author’s claims or opinions.',
      },
      intro: {
        vi: 'Khi đọc báo hoặc tóm tắt lại, người học B1 cần biết nói rõ: "Số liệu cho thấy..." (Fact) khác với "Tác giả cho rằng..." (Opinion).',
        en: 'B1 readers separate what the data shows from what the author argues.',
      },
      vocab: [
        { en: 'evidence', ipa: '/ˈev.ɪ.dəns/', vi: 'bằng chứng, chứng cứ', example: 'The study provides clear evidence that sleep helps focus.', exampleVi: 'Nghiên cứu cung cấp bằng chứng rõ ràng rằng giấc ngủ giúp tập trung.' },
        { en: 'claim', ipa: '/kleɪm/', vi: 'khẳng định, cho rằng', example: 'The author claims that paper books will never disappear.', exampleVi: 'Tác giả cho rằng sách giấy sẽ không bao giờ biến mất.' },
        { en: 'statistic', ipa: '/stəˈtɪs.tɪk/', vi: 'số liệu thống kê', example: 'That statistic comes from a national health survey.', exampleVi: 'Số liệu thống kê đó lấy từ khảo sát y tế quốc gia.' },
      ],
      patterns: [
        {
          en: 'The data shows [fact], while the author argues that [opinion].',
          vi: 'Dữ liệu cho thấy [sự thật], trong khi tác giả lập luận rằng [quan điểm].',
        },
      ],
      pronunciation: [
        {
          sound: 'statistic /stəˈtɪs.tɪk/',
          ipa: '/stəˈtɪs.tɪk/',
          tip: { vi: 'Nhấn âm hai: stə-TIS-tik.', en: 'Stress the second syllable: stuh-TIS-tik.' },
          example: 'statistic · evidence · argue',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Reader', text: 'This article about four-day school weeks is interesting.' },
        { speaker: 'B', speakerLabel: 'Friend', text: 'What are the actual facts in it?' },
        { speaker: 'A', speakerLabel: 'Reader', text: 'The statistic shows attendance rose by five percent in rural districts. However, the writer argues it might not work in big cities.' },
        { speaker: 'B', speakerLabel: 'Friend', text: 'Good catch—so the attendance jump is a fact, and the big-city prediction is an opinion.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và phân biệt Fact vs. Opinion trong bài quiz.', en: 'Listen and separate fact from opinion in the quiz.' },
      ],
      voicePromptEn: 'The statistic shows attendance rose by five percent, while the author argues that big cities face different challenges.',
      voicePromptVi: 'Số liệu cho thấy tỷ lệ đi học tăng 5%, trong khi tác giả lập luận rằng các thành phố lớn gặp thách thức khác.',
      nextDayTeaser: { vi: 'Ngày 4: Diễn đạt lại bằng lời của mình (Paraphrasing)!', en: 'Day 4: Paraphrasing ideas in your own words!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w170d3-q1',
            question: { vi: 'Đâu là số liệu thực tế (Fact) được nêu trong bài?', en: 'Which detail is a verifiable fact?' },
            options: ['Big cities will hate the change', 'Attendance rose by 5% in rural districts', 'Students will get bored'],
            correctIndex: 1,
            explanation: { vi: 'Tỷ lệ chuyên cần tăng 5% ở các huyện nông thôn là số liệu thống kê.', en: 'Attendance rose by five percent in rural districts.' },
          },
          {
            id: 'w170d3-q2',
            question: { vi: 'Đâu là quan điểm/dự đoán của tác giả (Opinion)?', en: 'Which detail is the author’s opinion?' },
            options: ['It might not work in big cities', 'Rural districts tested it', 'Attendance was measured'],
            correctIndex: 0,
            explanation: { vi: 'Tác giả cho rằng mô hình có thể không hiệu quả ở thành phố lớn.', en: 'The writer argues it might not work in big cities.' },
          },
          {
            id: 'w170d3-q3',
            question: { vi: 'Hai người đang bàn về bài báo thuộc chủ đề nào?', en: 'What topic is the article about?' },
            options: ['Four-day school weeks', 'School lunch menus', 'Online exams'],
            correctIndex: 0,
            explanation: { vi: 'Bài báo nói về tuần học 4 ngày.', en: 'Four-day school weeks.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w170-paraphrasing-articles',
      title: { vi: 'Diễn đạt lại ý bài báo (Paraphrasing)', en: 'Paraphrasing Ideas in Your Own Words' },
      subtitle: { vi: 'in other words, put simply, cut down, encourage', en: 'Summarize without copying exact sentences' },
      goal: {
        vi: 'Biết cách thay từ đồng nghĩa và đổi cấu trúc câu để tóm tắt bài báo tự nhiên bằng lời của chính mình.',
        en: 'Use synonyms and fresh sentence structures to summarize articles in your own words.',
      },
      intro: {
        vi: 'Tóm tắt hay không phải là đọc nguyên văn từng câu của bài báo. Hãy nghe cách người nói dùng "In other words" và "Put simply" để diễn đạt lại gọn hơn 50%.',
        en: 'Good summarizing is not reading sentences word for word. Use "In other words" and "Put simply" to condense ideas cleanly.',
      },
      vocab: [
        { en: 'in other words', ipa: '/ɪn ˈʌð.ɚ wɜːrdz/', vi: 'nói cách khác', example: 'In other words, small daily habits beat intense weekend cramming.', exampleVi: 'Nói cách khác, thói quen nhỏ mỗi ngày hiệu quả hơn học dồn cuối tuần.' },
        { en: 'put simply', ipa: '/pʊt ˈsɪm.pli/', vi: 'nói một cách đơn giản', example: 'Put simply, the new policy rewards regular commuters.', exampleVi: 'Nói đơn giản, chính sách mới thưởng cho người đi làm thường xuyên.' },
        { en: 'encourage', ipa: '/ɪnˈkɜːr.ɪdʒ/', vi: 'khuyến khích', example: 'Lower fares encourage residents to try the metro.', exampleVi: 'Giá vé thấp hơn khuyến khích cư dân đi thử tàu điện.' },
      ],
      patterns: [
        {
          en: 'Put simply, the article explains that [short paraphrase].',
          vi: 'Nói một cách đơn giản, bài báo giải thích rằng [câu diễn đạt lại ngắn gọn].',
        },
      ],
      pronunciation: [
        {
          sound: 'encourage /ɪnˈkɜːr.ɪdʒ/',
          ipa: '/ɪnˈkɜːr.ɪdʒ/',
          tip: { vi: 'Nhấn âm hai: in-KUR-ij, không đọc âm cuối thành /g/.', en: 'Stress the second syllable and end with /dʒ/: in-KUR-ij.' },
          example: 'encourage · in other words · put simply',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Colleague', text: 'That science article had so many technical terms. What is the takeaway?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Put simply, walking for ten minutes right after a meal helps keep blood sugar steady.' },
        { speaker: 'A', speakerLabel: 'Colleague', text: 'Oh, so we do not need an intense gym session after lunch?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Exactly—in other words, a gentle ten-minute stroll is enough to make a real difference.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài trắc nghiệm.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Put simply, the article shows that a ten-minute walk after meals helps keep energy levels steady.',
      voicePromptVi: 'Nói đơn giản, bài báo cho thấy đi bộ 10 phút sau bữa ăn giúp giữ mức năng lượng ổn định.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt trọn vẹn bài báo ngắn trong 3 câu!', en: 'Day 5: Complete 3-sentence article summaries!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w170d4-q1',
            question: { vi: 'Bài báo khoa học được tóm tắt nói về điều gì?', en: 'What is the science article about?' },
            options: ['Running marathons', 'Walking 10 minutes after a meal', 'Skipping lunch'],
            correctIndex: 1,
            explanation: { vi: 'Đi bộ nhẹ 10 phút ngay sau bữa ăn giúp ổn định đường huyết.', en: 'Walking for ten minutes right after a meal.' },
          },
          {
            id: 'w170d4-q2',
            question: { vi: 'Có cần tập gym nặng sau bữa trưa không?', en: 'Do people need an intense gym session after lunch?' },
            options: ['Yes, for one hour', 'No, a gentle 10-minute stroll is enough', 'Only on Mondays'],
            correctIndex: 1,
            explanation: { vi: 'Chỉ cần đi dạo nhẹ 10 phút là đủ tạo khác biệt.', en: 'A gentle ten-minute stroll is enough.' },
          },
          {
            id: 'w170d4-q3',
            question: { vi: 'Cụm từ nào được dùng để diễn đạt lại đơn giản hơn?', en: 'Which phrase is used to simplify the explanation?' },
            options: ['Put simply', 'By the way', 'At the same time'],
            correctIndex: 0,
            explanation: { vi: 'Người nói dùng "Put simply" và "in other words".', en: '"Put simply" and "in other words".' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w170-three-sentence-summary',
      title: { vi: 'Kỹ thuật tóm tắt bài báo trong 3 câu chuẩn B1', en: 'The 3-Sentence B1 Article Summary' },
      subtitle: { vi: 'Topic + Key Detail + Conclusion/Opinion', en: 'Deliver crisp verbal summaries' },
      goal: {
        vi: 'Tóm tắt bất kỳ bài báo ngắn nào bằng đúng 3 câu: Chủ đề → Chi tiết chính → Kết luận/Nhận xét cá nhân.',
        en: 'Summarize any short article in 3 crisp sentences: Topic, Key Detail, and Conclusion.',
      },
      intro: {
        vi: 'Công thức 3 câu giúp bạn không bao giờ bị lan man khi kể lại tin tức: Câu 1 (Bài báo nói về gì) → Câu 2 (Số liệu/Lý do nổi bật) → Câu 3 (Kết luận hoặc cảm nhận của bạn).',
        en: 'This 3-sentence frame keeps summaries sharp: 1. Main topic, 2. Key fact or reason, 3. Takeaway or personal reaction.',
      },
      vocab: [
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung, tổng thể', example: 'Overall, the new recycling rule has been well received.', exampleVi: 'Nhìn chung, quy định phân loại rác mới được đón nhận tích cực.' },
        { en: 'worth noting', ipa: '/wɜːrθ ˈnoʊ.tɪŋ/', vi: 'đáng chú ý là', example: 'It is worth noting that participation doubled in three months.', exampleVi: 'Đáng chú ý là tỷ lệ tham gia đã tăng gấp đôi trong 3 tháng.' },
      ],
      patterns: [
        {
          en: 'The article focuses on [topic]. It is worth noting that [key detail]. Overall, [takeaway].',
          vi: 'Bài báo tập trung vào [chủ đề]. Đáng chú ý là [chi tiết chính]. Nhìn chung, [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'overall /ˌoʊ.vɚˈɑːl/',
          ipa: '/ˌoʊ.vɚˈɑːl/',
          tip: { vi: 'Nhấn âm cuối: oh-vər-ALL.', en: 'Stress the final syllable: oh-ver-ALL.' },
          example: 'overall · worth noting · takeaway',
        },
      ],
      audioLines: [
        'The article focuses on how local cafés are cutting single-use cup waste.',
        'It is worth noting that shops offering a small discount for reusable mugs saw thirty percent fewer paper cups.',
        'Overall, small financial rewards seem more effective than strict rules.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 3 câu mẫu và chú ý nhịp ngắt giữa 3 câu.', en: 'Shadow the 3-sentence summary with clean pauses.' },
      ],
      voicePromptEn: 'The article focuses on café waste. Worth noting, discounts for reusable mugs cut paper cups by thirty percent. Overall, small rewards work well.',
      voicePromptVi: 'Bài báo nói về rác thải quán cà phê. Đáng chú ý, giảm giá cho ly mang theo giúp giảm 30% ly giấy. Nhìn chung, phần thưởng nhỏ rất hiệu quả.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tóm tắt nhanh ý chính trong 6 giây!', en: 'Day 6: Speed Drill for quick article summaries!' },
    },
    {
      dayNumber: 6,
      slug: 'w170-summary-speed-drill',
      title: { vi: 'Speed Drill: Tóm tắt nhanh & Nêu nhận xét', en: 'Speed Drill: Quick Article Summaries' },
      subtitle: { vi: '5 đề bài tóm tắt thông tin ngắn', en: 'Paraphrase and summarize under time pressure' },
      goal: {
        vi: 'Tóm gọn thông tin vừa đọc/nghe thành 1–2 câu rõ ràng trong vòng 6 giây.',
        en: 'Condense short news facts into 1–2 clear sentences within 6 seconds.',
      },
      intro: {
        vi: 'Hãy dùng ngay "According to...", "Put simply...", hoặc "Overall..." để tóm gọn ý chính!',
        en: 'Use "According to...", "Put simply...", or "Overall..." to summarize fast!',
      },
      vocab: [
        { en: 'cut back', ipa: '/kʌt bæk/', vi: 'cắt giảm', example: 'Many households are cutting back on food waste.', exampleVi: 'Nhiều hộ gia đình đang cắt giảm lãng phí thực phẩm.' },
      ],
      patterns: [
        {
          en: 'Put simply, [main point] because [reason].',
          vi: 'Nói đơn giản, [ý chính] vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'summary /ˈsʌm.ɚ.i/',
          ipa: '/ˈsʌm.ɚ.i/',
          tip: { vi: 'Nhấn âm đầu: SUM-ər-i.', en: 'Stress the first syllable: SUM-uh-ree.' },
          example: 'summary · overall · headline',
        },
      ],
      audioLines: [
        'According to the survey, more commuters are switching to e-bikes.',
        'Put simply, ten-minute walks after meals improve energy.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tóm tắt thông tin.', en: 'Complete all 5 summarizing Speed Drill prompts.' },
      ],
      voicePromptEn: 'Overall, small daily habits like ten-minute walks make a bigger difference than rare intense workouts.',
      voicePromptVi: 'Nhìn chung, thói quen nhỏ hằng ngày như đi bộ 10 phút tạo khác biệt lớn hơn việc tập nặng hiếm hoi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chia sẻ & thảo luận bài báo vừa đọc cùng bạn Ben!', en: 'Day 7: Sharing and discussing an article with Ben!' },
      speedDrill: [
        {
          id: 'w170-sd1',
          questionEn: 'Summarize this headline: "City Libraries See 20% Jump in Young Visitors After Adding Coworking Desks."',
          questionVi: 'Tóm tắt tiêu đề: "Thư viện thành phố tăng 20% khách trẻ sau khi thêm bàn làm việc chung."',
          responseSeconds: 6,
          modelAnswerEn: 'According to the article, local libraries gained twenty percent more young visitors by adding coworking desks.',
          hintVi: 'Dùng "According to the article...".',
        },
        {
          id: 'w170-sd2',
          questionEn: 'Paraphrase simply: "Short ten-minute walks post-meal stabilize blood glucose."',
          questionVi: 'Diễn đạt lại đơn giản: đi bộ 10 phút sau ăn giúp ổn định đường huyết.',
          responseSeconds: 6,
          modelAnswerEn: 'Put simply, a gentle ten-minute walk after eating helps keep your blood sugar steady.',
          hintVi: 'Dùng "Put simply...".',
        },
        {
          id: 'w170-sd3',
          questionEn: 'Separate fact from opinion: "Attendance rose 5%, though the writer doubts big cities will adopt it."',
          questionVi: 'Tách Fact và Opinion: "Tỷ lệ đi học tăng 5%, dù tác giả nghi ngờ thành phố lớn sẽ áp dụng."',
          responseSeconds: 6,
          modelAnswerEn: 'The five-percent attendance rise is a fact, while the prediction about big cities is the writer’s opinion.',
          hintVi: 'Nêu rõ cái nào là fact, cái nào là opinion.',
        },
        {
          id: 'w170-sd4',
          questionEn: 'Explain why cafés giving discounts for reusable mugs cut paper cup waste by 30%.',
          questionVi: 'Giải thích vì sao quán cà phê giảm giá cho ly mang theo lại giảm 30% ly giấy.',
          responseSeconds: 6,
          modelAnswerEn: 'Small financial rewards encouraged customers to bring reusable mugs, cutting paper cup waste by thirty percent.',
          hintVi: 'Dùng "encouraged" và "cutting... by thirty percent".',
        },
        {
          id: 'w170-sd5',
          questionEn: 'Give a one-sentence conclusion about urban e-bike trends.',
          questionVi: 'Đưa 1 câu kết luận về xu hướng xe đạp điện ở đô thị.',
          responseSeconds: 5,
          modelAnswerEn: 'Overall, e-bikes are becoming a practical choice for short commutes because they save time and fuel.',
          hintVi: 'Dùng "Overall...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w170-article-discussion-roleplay',
      title: { vi: 'Nhập vai: Tóm tắt & Bàn luận bài báo với Ben', en: 'Role-Play: Article Briefing with Ben' },
      subtitle: { vi: '8 lượt trao đổi về một bài báo xu hướng đô thị', en: '8-turn discussion summarizing a short article' },
      goal: {
        vi: 'Kể lại trọn vẹn ý chính, số liệu, phần nhận định của tác giả và nêu quan điểm cá nhân về bài báo.',
        en: 'Brief a colleague on an article’s main idea, facts vs. opinions, and your own view.',
      },
      intro: {
        vi: 'Trong cuộc họp giao ban sáng thứ Hai, đồng nghiệp Ben hỏi bạn về bài báo xu hướng "15-minute cities" (đô thị 15 phút) bạn vừa đọc. Hãy tóm tắt thật gọn và rõ!',
        en: 'At Monday’s morning catch-up, Ben asks about an article you read on "15-minute cities." Summarize it cleanly!',
      },
      vocab: [
        { en: 'within walking distance', ipa: '/wɪˈðɪn ˈwɑː.kɪŋ ˈdɪs.təns/', vi: 'trong khoảng cách đi bộ', example: 'Daily needs should be within walking distance.', exampleVi: 'Các nhu cầu hằng ngày nên nằm trong khoảng cách đi bộ.' },
        { en: 'accessible', ipa: '/əkˈses.ə.bəl/', vi: 'dễ tiếp cận', example: 'Making parks accessible improves neighborhood life.', exampleVi: 'Làm công viên dễ tiếp cận giúp cải thiện đời sống khu phố.' },
      ],
      patterns: [
        {
          en: 'Put simply, the article argues that [idea], and the key statistic is [number].',
          vi: 'Nói đơn giản, bài báo lập luận rằng [ý tưởng], và số liệu chính là [con số].',
        },
      ],
      pronunciation: [
        {
          sound: 'accessible /əkˈses.ə.bəl/',
          ipa: '/əkˈses.ə.bəl/',
          tip: { vi: 'Nhấn âm hai: ək-SES-ə-bəl.', en: 'Stress the second syllable: uhk-SES-uh-buhl.' },
          example: 'accessible · walking distance · overall',
        },
      ],
      audioLines: [
        'The article focuses on the 15-minute city trend, where groceries, clinics, and parks are within walking distance.',
        'According to the report, neighborhoods with good sidewalks saw twenty-five percent fewer short car trips.',
        'Overall, I think it is a practical idea, though older suburbs may need better bus routes first.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt tóm tắt & thảo luận bài báo với Ben.', en: 'Complete the 8-turn article briefing with Ben.' },
      ],
      voicePromptEn: 'The article focuses on 15-minute cities. According to the report, walkable neighborhoods cut short car trips by twenty-five percent.',
      voicePromptVi: 'Bài báo nói về đô thị 15 phút. Theo báo cáo, các khu phố dễ đi bộ giảm 25% chuyến đi ô tô ngắn.',
      nextDayTeaser: { vi: 'Tuần 171: Viết đoạn văn nêu quan điểm 150 từ chuẩn B1!', en: 'Week 171: Writing a 150-Word Opinion Paragraph!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi đầu giờ sáng với đồng nghiệp Ben về một bài báo quy hoạch đô thị bạn vừa đọc.', en: 'Morning catch-up with coworker Ben about an urban planning article you read.' },
        partnerName: 'Ben',
        learnerRole: 'Người chia sẻ bài báo (Article Reader)',
        lines: [
          { speaker: 'partner', en: 'Morning! You mentioned an interesting article about "15-minute cities" earlier. What is it mainly about?', vi: 'Chào buổi sáng! Lúc nãy bạn nhắc tới bài báo về "đô thị 15 phút". Nó chủ yếu nói về gì thế?' },
          { speaker: 'learner', en: 'Put simply, it focuses on designing neighborhoods so daily needs like groceries, parks, and clinics are within a fifteen-minute walk or bike ride.', vi: 'Nói đơn giản, bài báo tập trung vào thiết kế khu phố sao cho nhu cầu hằng ngày như chợ, công viên và phòng khám đều nằm trong tầm đi bộ hoặc đạp xe 15 phút.', hint: { vi: 'Dùng "Put simply" để nêu ý chính.', en: 'Use "Put simply" for the main idea.' } },
          { speaker: 'partner', en: 'Sounds convenient! Did the article share any real statistics or evidence?', vi: 'Nghe tiện đấy! Bài báo có nêu số liệu hay bằng chứng thực tế nào không?' },
          { speaker: 'learner', en: 'Yes—according to a city study cited in the article, walkable neighborhoods reduced short car trips by twenty-five percent.', vi: 'Có—theo một nghiên cứu thành phố được trích dẫn, các khu phố dễ đi bộ giảm được 25% chuyến đi ô tô ngắn.', hint: { vi: 'Dùng "According to..." và nêu số liệu 25%.', en: 'Use "According to..." and mention the 25% statistic.' } },
          { speaker: 'partner', en: 'Twenty-five percent is huge! Does the writer think every city can do that easily?', vi: '25% là rất lớn! Tác giả có nghĩ thành phố nào cũng làm được dễ dàng không?' },
          { speaker: 'learner', en: 'Not quite. The author argues that older suburbs may struggle without better public transit first.', vi: 'Không hẳn. Tác giả lập luận rằng các vùng ngoại ô cũ có thể gặp khó nếu chưa có giao thông công cộng tốt hơn trước.', hint: { vi: 'Dùng "The author argues that..." để nêu nhận định.', en: 'Use "The author argues that..." for the opinion.' } },
          { speaker: 'partner', en: 'Good point. Overall, do you personally think it is a practical idea?', vi: 'Ý hay đấy. Nhìn chung, cá nhân bạn có thấy đây là ý tưởng thiết thực không?' },
          { speaker: 'learner', en: 'Overall, yes—even adding safer sidewalks and local bus stops is a realistic first step.', vi: 'Nhìn chung là có—chỉ cần thêm vỉa hè an toàn và trạm xe buýt địa phương đã là bước đầu khả thi rồi.', hint: { vi: 'Kết lại bằng "Overall...".', en: 'Wrap up with "Overall...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w170-c1', label: { vi: 'Tóm tắt đúng ý chính & số liệu bài báo', en: 'Accurate main idea and statistics' }, description: { vi: 'Nêu rõ định nghĩa 15-minute city và số liệu giảm 25% chuyến xe.', en: 'Explained the concept and cited the 25% stat accurately.' }, maxPoints: 5 },
        { id: 'w170-c2', label: { vi: 'Phân biệt được Fact và Opinion của tác giả', en: 'Separated facts from author’s opinion' }, description: { vi: 'Dùng đúng "According to..." và "The author argues...".', en: 'Clearly distinguished study data from author claims.' }, maxPoints: 5 },
        { id: 'w170-c3', label: { vi: 'Diễn đạt lại tự nhiên, không rập khuôn', en: 'Natural paraphrasing and flow' }, description: { vi: 'Dùng "Put simply", "Overall" mượt mà.', en: 'Smooth transitions and concise summary.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_171 = buildWeekLessons({
  weekNumber: 171,
  level: 'Level A2→B1',
  weekTitleVi: 'Viết đoạn văn nêu quan điểm 150 từ',
  weekTitleEn: 'Writing a 150-Word Opinion Paragraph',
  days: [
    {
      dayNumber: 1,
      slug: 'w171-topic-sentence-blueprint',
      title: { vi: 'Khung 150 từ & Câu chủ đề (Topic Sentence)', en: 'The 150-Word Blueprint & Topic Sentences' },
      subtitle: { vi: 'topic sentence, thesis, clearly state, supporting points', en: 'Open an opinion paragraph with clarity' },
      goal: {
        vi: 'Nắm bố cục chuẩn 4 phần của đoạn văn 150 từ B1 và viết được câu chủ đề nêu rõ quan điểm.',
        en: 'Master the 4-part 150-word paragraph structure and write a clear topic sentence.',
      },
      intro: {
        vi: 'Đoạn văn 150 từ chuẩn B1 chỉ cần 6–8 câu gọn ghẽ: Câu chủ đề (Topic Sentence) → Luận điểm 1 + Ví dụ → Luận điểm 2 + Ví dụ → Câu kết (Concluding Sentence). Nói thành tiếng trước khi viết giúp câu văn tự nhiên hơn hẳn!',
        en: 'A B1 150-word paragraph takes 6–8 crisp sentences: Topic Sentence, Point 1 + Example, Point 2 + Example, and Concluding Sentence.',
      },
      vocab: [
        { en: 'topic sentence', ipa: '/ˈtɑː.pɪk ˈsen.təns/', vi: 'câu chủ đề', example: 'Your topic sentence should clearly state your opinion.', exampleVi: 'Câu chủ đề của bạn nên nêu rõ quan điểm.' },
        { en: 'supporting point', ipa: '/səˈpɔːr.tɪŋ pɔɪnt/', vi: 'luận điểm bổ trợ', example: 'Include two strong supporting points in the body.', exampleVi: 'Hãy đưa hai luận điểm bổ trợ vững chắc vào phần thân.' },
        { en: 'concluding sentence', ipa: '/kənˈkluː.dɪŋ ˈsen.təns/', vi: 'câu kết đoạn', example: 'End with a concluding sentence that restates your view.', exampleVi: 'Kết bằng một câu kết nhắc lại quan điểm của bạn.' },
      ],
      patterns: [
        {
          en: 'In my opinion, [topic] brings significant benefits for two main reasons.',
          vi: 'Theo ý kiến của tôi, [chủ đề] mang lại lợi ích đáng kể vì hai lý do chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'concluding /kənˈkluː.dɪŋ/',
          ipa: '/kənˈkluː.dɪŋ/',
          tip: { vi: 'Nhấn âm hai: kən-KLOO-ding.', en: 'Stress the second syllable: kuhn-KLOO-ding.' },
          example: 'concluding · supporting · topic',
        },
      ],
      audioLines: [
        'In my opinion, learning a practical skill outside work brings great benefits for two main reasons.',
        'First, it refreshes your mind and reduces daily stress.',
        'Second, new skills often open unexpected career opportunities.',
        'For these reasons, making time for a weekly hobby is well worth the effort.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu khung sườn và thử đọc to câu chủ đề của riêng bạn.', en: 'Listen to the 4-sentence skeleton and say your own topic sentence aloud.' },
      ],
      voicePromptEn: 'In my opinion, public libraries remain essential today for two main reasons: free learning access and quiet community space.',
      voicePromptVi: 'Theo ý kiến của tôi, thư viện công cộng vẫn rất thiết yếu ngày nay vì hai lý do chính: tiếp cận học tập miễn phí và không gian cộng đồng yên tĩnh.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân tích đoạn văn mẫu 150 từ về học ngoại ngữ!', en: 'Day 2: Analyzing a 150-word model paragraph!' },
    },
    {
      dayNumber: 2,
      slug: 'w171-supporting-reasons-examples',
      title: { vi: 'Phát triển 2 luận điểm & Ví dụ cụ thể', en: 'Developing Two Supporting Reasons & Examples' },
      subtitle: { vi: 'first of all, furthermore, for example, as a result', en: 'Connect body sentences smoothly' },
      goal: {
        vi: 'Nghe hiểu cách triển khai 2 luận điểm có ví dụ đi kèm để đoạn văn đủ độ sâu 150 từ mà không bị lặp ý.',
        en: 'Understand how two distinct reasons and examples give a paragraph B1 depth.',
      },
      intro: {
        vi: 'Nhiều bạn viết bị thiếu chữ vì chỉ nêu ý mà không có ví dụ minh họa. Hôm nay bạn nghe hai người sửa một đoạn văn từ 70 từ lên chuẩn 150 từ.',
        en: 'Paragraphs fall short when they lack concrete examples. Listen to how adding examples turns a short draft into a rich 150-word paragraph.',
      },
      vocab: [
        { en: 'furthermore', ipa: '/ˌfɜːr.ðɚˈmɔːr/', vi: 'hơn thế nữa', example: 'Furthermore, regular reading expands your active vocabulary.', exampleVi: 'Hơn thế nữa, đọc đều đặn giúp mở rộng vốn từ chủ động.' },
        { en: 'concrete example', ipa: '/ˈkɑːn.kriːt ɪɡˈzæm.pəl/', vi: 'ví dụ cụ thể', example: 'Adding a concrete example makes your argument convincing.', exampleVi: 'Thêm một ví dụ cụ thể giúp lập luận thuyết phục hơn.' },
        { en: 'coherent', ipa: '/koʊˈhɪr.ənt/', vi: 'mạch lạc, chặt chẽ', example: 'Linking words keep the paragraph coherent.', exampleVi: 'Các từ nối giúp đoạn văn mạch lạc.' },
      ],
      patterns: [
        {
          en: 'First of all, [reason 1]. For example, [example 1]. Furthermore, [reason 2].',
          vi: 'Trước hết, [lý do 1]. Ví dụ, [ví dụ 1]. Hơn thế nữa, [lý do 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'coherent /koʊˈhɪr.ənt/',
          ipa: '/koʊˈhɪr.ənt/',
          tip: { vi: 'Nhấn âm hai: ko-HIR-ənt.', en: 'Stress the second syllable: koh-HEER-uhnt.' },
          example: 'coherent · furthermore · concrete',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Your draft on learning English is clear, but it is only eighty words. Let us expand it to one hundred fifty.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'How should I add more without repeating myself?' },
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Keep your two reasons—better travel and career growth—and add one concrete example after each. For instance, mention ordering food abroad or leading a meeting.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Got it! Adding one real-life example per reason makes it both longer and much more coherent.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại hướng dẫn viết và trả lời 3 câu trắc nghiệm.', en: 'Listen to the writing coaching dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'First of all, English makes travel easier. For example, you can ask for directions or handle hotel check-in smoothly.',
      voicePromptVi: 'Trước hết, tiếng Anh giúp đi du lịch dễ hơn. Ví dụ, bạn có thể hỏi đường hoặc làm thủ tục khách sạn trôi chảy.',
      nextDayTeaser: { vi: 'Ngày 3: Viết câu nhượng bộ (Although / Even though) để ghi điểm B1!', en: 'Day 3: Adding concession clauses for B1 depth!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w171d2-q1',
            question: { vi: 'Bản nháp đầu tiên của người học dài bao nhiêu từ?', en: 'How long was the learner’s first draft?' },
            options: ['50 words', '80 words', '150 words'],
            correctIndex: 1,
            explanation: { vi: 'Bản nháp ban đầu mới được 80 từ.', en: 'It was only eighty words.' },
          },
          {
            id: 'w171d2-q2',
            question: { vi: 'Gia sư khuyên thêm gì sau mỗi lý do?', en: 'What does the tutor suggest adding after each reason?' },
            options: ['Another topic sentence', 'One concrete example', 'A long quote'],
            correctIndex: 1,
            explanation: { vi: 'Thêm một ví dụ cụ thể sau mỗi lý do.', en: 'Add one concrete example after each reason.' },
          },
          {
            id: 'w171d2-q3',
            question: { vi: 'Ví dụ thực tế nào được gợi ý cho chủ đề du lịch?', en: 'Which real-life example is suggested?' },
            options: ['Ordering food abroad', 'Buying a house', 'Writing a novel'],
            correctIndex: 0,
            explanation: { vi: 'Gia sư gợi ý ví dụ gọi món ăn ở nước ngoài hoặc chủ trì cuộc họp.', en: 'Ordering food abroad or leading a meeting.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w171-concession-and-conclusion',
      title: { vi: 'Thêm ý nhượng bộ & Kết đoạn ấn tượng', en: 'Concession Clauses & Strong Conclusions' },
      subtitle: { vi: 'even though, despite, in conclusion, ultimately', en: 'Show balanced B1 thinking in your writing' },
      goal: {
        vi: 'Dùng được câu nhượng bộ ("Although / Even though") và viết câu kết đoạn súc tích.',
        en: 'Use concession clauses and write strong concluding sentences.',
      },
      intro: {
        vi: 'Một đoạn văn 150 từ đạt điểm B1 cao luôn có 1 câu nhìn nhận mặt trái trước khi chốt quan điểm: "Although it takes time, the long-term benefits are clear."',
        en: 'A strong B1 opinion paragraph includes one concession sentence acknowledging the other side before concluding.',
      },
      vocab: [
        { en: 'even though', ipa: '/ˈiː.vən ðoʊ/', vi: 'mặc dù', example: 'Even though public transit takes longer, it saves money.', exampleVi: 'Mặc dù đi phương tiện công cộng lâu hơn, nó giúp tiết kiệm tiền.' },
        { en: 'despite', ipa: '/dɪˈspaɪt/', vi: 'bất chấp, mặc cho', example: 'Despite the initial cost, solar panels pay off over time.', exampleVi: 'Bất chấp chi phí ban đầu, pin mặt trời có lợi về lâu dài.' },
        { en: 'ultimately', ipa: '/ˈʌl.tɪ.mət.li/', vi: 'cuối cùng thì, xét cho cùng', example: 'Ultimately, consistent effort matters more than talent.', exampleVi: 'Xét cho cùng, nỗ lực đều đặn quan trọng hơn năng khiếu.' },
      ],
      patterns: [
        {
          en: 'Although [counterpoint], [your main point]. Ultimately, [conclusion].',
          vi: 'Mặc dù [ý đối lập], [quan điểm chính của bạn]. Xét cho cùng, [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'ultimately /ˈʌl.tɪ.mət.li/',
          ipa: '/ˈʌl.tɪ.mət.li/',
          tip: { vi: 'Nhấn âm đầu: UL-tə-mət-li.', en: 'Stress the first syllable: UL-tuh-muht-lee.' },
          example: 'ultimately · despite · even though',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Your conclusion feels a bit sudden. Try adding a concession sentence right before it.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Like acknowledging that cycling in hot weather is tiring?' },
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Yes! Say: "Even though summer heat can be tough, shaded bike paths make commuting enjoyable. Ultimately, cycling benefits both health and the city."' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'That sounds much more balanced and persuasive!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài trắc nghiệm.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Even though learning a language takes patience, the career and travel rewards are huge. Ultimately, daily practice pays off.',
      voicePromptVi: 'Mặc dù học ngoại ngữ cần kiên nhẫn, phần thưởng về sự nghiệp và du lịch rất lớn. Xét cho cùng, luyện tập mỗi ngày sẽ đền đáp xứng đáng.',
      nextDayTeaser: { vi: 'Ngày 4: Soát lỗi ngữ pháp & đếm từ để đạt đúng 150 từ!', en: 'Day 4: Self-editing grammar and word count!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w171d3-q1',
            question: { vi: 'Gia sư nhận xét câu kết ban đầu thế nào?', en: 'What does the tutor say about the original conclusion?' },
            options: ['Too long', 'A bit sudden', 'Too informal'],
            correctIndex: 1,
            explanation: { vi: 'Gia sư thấy câu kết hơi đột ngột ("a bit sudden").', en: 'It feels a bit sudden.' },
          },
          {
            id: 'w171d3-q2',
            question: { vi: 'Ý nhượng bộ nào được thêm vào?', en: 'What concession point is added?' },
            options: ['Bikes are expensive', 'Summer heat can be tough', 'Traffic lights are slow'],
            correctIndex: 1,
            explanation: { vi: 'Thừa nhận cái nóng mùa hè có thể hơi vất vả.', en: 'Even though summer heat can be tough.' },
          },
          {
            id: 'w171d3-q3',
            question: { vi: 'Từ nối nào mở đầu câu kết cuối cùng?', en: 'Which word opens the final concluding sentence?' },
            options: ['Ultimately', 'Suddenly', 'However'],
            correctIndex: 0,
            explanation: { vi: 'Câu kết mở đầu bằng "Ultimately".', en: 'Ultimately.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w171-editing-and-word-count',
      title: { vi: 'Biên tập lỗi sai & Cân chỉnh độ dài 150 từ', en: 'Self-Editing Grammar & Word Count' },
      subtitle: { vi: 'proofread, word choice, run-on sentence, concise', en: 'Polish your 150-word draft like a B1 writer' },
      goal: {
        vi: 'Biết 3 lỗi hay gặp khi viết đoạn văn B1 (câu quá dài, lặp từ, sai thì) và cách tự rà soát nhanh.',
        en: 'Spot common B1 writing errors—run-on sentences, repetition, and tense slips—and fix them.',
      },
      intro: {
        vi: 'Viết xong chưa phải là hết—dành 2 phút đọc lại (proofread) giúp bạn nâng chất lượng bài viết lên rõ rệt.',
        en: 'Finishing the first draft is half the job—two minutes of proofreading catches easy mistakes.',
      },
      vocab: [
        { en: 'proofread', ipa: '/ˈpruːf.riːd/', vi: 'đọc soát lỗi', example: 'Always proofread your paragraph for missing articles.', exampleVi: 'Luôn đọc soát lỗi đoạn văn để tìm mạo từ bị thiếu.' },
        { en: 'concise', ipa: '/kənˈsaɪs/', vi: 'súc tích, ngắn gọn', example: 'Keep your concluding sentence concise and clear.', exampleVi: 'Hãy giữ câu kết đoạn súc tích và rõ ràng.' },
        { en: 'repetition', ipa: '/ˌrep.əˈtɪʃ.ən/', vi: 'sự lặp từ', example: 'Replace repetition of "good" with "beneficial" or "valuable".', exampleVi: 'Thay việc lặp từ "good" bằng "beneficial" hoặc "valuable".' },
      ],
      patterns: [
        {
          en: 'Instead of repeating [basic word], you can use [stronger B1 word].',
          vi: 'Thay vì lặp lại [từ cơ bản], bạn có thể dùng [từ B1 hay hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'concise /kənˈsaɪs/',
          ipa: '/kənˈsaɪs/',
          tip: { vi: 'Nhấn âm hai, kết thúc bằng /s/: kən-SAIS.', en: 'Stress the second syllable: kuhn-SISE.' },
          example: 'concise · proofread · repetition',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Before submitting your one-hundred-fifty-word paragraph, do a quick two-minute proofread.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'What should I check first?' },
        { speaker: 'A', speakerLabel: 'Tutor', text: 'Check for three things: split overly long sentences, swap repeated words like "good" or "important", and confirm your word count is between one hundred forty and one hundred sixty.' },
      ],
      missionSteps: [
        { vi: 'Nghe mẹo soát lỗi và làm bài trắc nghiệm 3 câu.', en: 'Listen to the proofreading checklist and complete the quiz.' },
      ],
      voicePromptEn: 'I always proofread my draft to split long sentences, remove repetition, and keep the paragraph concise.',
      voicePromptVi: 'Tôi luôn đọc soát lại bản nháp để tách câu quá dài, bỏ lặp từ và giữ đoạn văn súc tích.',
      nextDayTeaser: { vi: 'Ngày 5: Đọc to hoàn chỉnh một đoạn văn mẫu 150 từ!', en: 'Day 5: Reading a complete 150-word model paragraph aloud!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w171d4-q1',
            question: { vi: 'Nên dành bao lâu để đọc soát lỗi?', en: 'How long should the quick proofread take?' },
            options: ['Two minutes', 'Twenty minutes', 'One hour'],
            correctIndex: 0,
            explanation: { vi: 'Chỉ cần đọc soát nhanh khoảng 2 phút.', en: 'A quick two-minute proofread.' },
          },
          {
            id: 'w171d4-q2',
            question: { vi: 'Khoảng số từ lý tưởng được khuyên là bao nhiêu?', en: 'What target word-count range is recommended?' },
            options: ['100–120 words', '140–160 words', '200–250 words'],
            correctIndex: 1,
            explanation: { vi: 'Khoảng 140 đến 160 từ là vừa đẹp cho bài 150 từ.', en: 'Between 140 and 160 words.' },
          },
          {
            id: 'w171d4-q3',
            question: { vi: 'Nên làm gì với các câu quá dài?', en: 'What should you do with overly long sentences?' },
            options: ['Delete them', 'Split them', 'Add more commas'],
            correctIndex: 1,
            explanation: { vi: 'Tách các câu quá dài thành hai câu rõ ý.', en: 'Split overly long sentences.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w171-model-150-word-paragraph',
      title: { vi: 'Đọc mẫu đoạn văn 150 từ hoàn chỉnh', en: 'Full 150-Word Model Opinion Paragraph' },
      subtitle: { vi: 'Chủ đề: Should cities offer free public Wi-Fi?', en: 'Hear how a full B1 paragraph flows aloud' },
      goal: {
        vi: 'Nghe và đọc theo trọn vẹn một đoạn văn 150 từ chuẩn B1 để thấm nhịp điệu câu chủ đề, liên kết ý và kết đoạn.',
        en: 'Listen to and shadow a complete 150-word B1 paragraph to internalize its flow.',
      },
      intro: {
        vi: 'Khi bạn đọc to một đoạn văn chuẩn, tai và miệng sẽ tự nhận ra chỗ nào câu mượt, chỗ nào bị gãy. Hãy nghe đoạn văn mẫu về Wi-Fi công cộng miễn phí.',
        en: 'Reading a model paragraph aloud trains your ear for natural rhythm and transitions.',
      },
      vocab: [
        { en: 'access', ipa: '/ˈæk.ses/', vi: 'quyền/khả năng tiếp cận', example: 'Free Wi-Fi gives students equal access to study tools.', exampleVi: 'Wi-Fi miễn phí giúp học sinh tiếp cận công cụ học tập bình đẳng.' },
        { en: 'navigate', ipa: '/ˈnæv.ə.ɡeɪt/', vi: 'tìm đường, điều hướng', example: 'Visitors rely on maps to navigate busy stations.', exampleVi: 'Du khách dựa vào bản đồ để tìm đường ở nhà ga đông đúc.' },
      ],
      patterns: [
        {
          en: 'In conclusion, [restated opinion] because [summary of reasons].',
          vi: 'Tóm lại, [nhắc lại quan điểm] bởi vì [tóm tắt lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'navigate /ˈnæv.ə.ɡeɪt/',
          ipa: '/ˈnæv.ə.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu: NAV-ə-geit.', en: 'Stress the first syllable: NAV-uh-gate.' },
          example: 'navigate · access · conclusion',
        },
      ],
      audioLines: [
        'In my opinion, cities should provide free public Wi-Fi in parks and transit hubs for two main reasons.',
        'First of all, reliable internet gives students and job seekers equal access to online courses and applications.',
        'For example, someone without home Wi-Fi can still prepare for an interview at a local park.',
        'Furthermore, free connections help tourists navigate bus routes and support nearby cafés and shops.',
        'Even though maintaining public networks costs money, the social and economic benefits are much greater.',
        'In conclusion, investing in free public Wi-Fi makes a city smarter, fairer, and more welcoming for everyone.',
      ],
      missionSteps: [
        { vi: 'Đọc theo toàn bộ đoạn văn mẫu và chú ý cách dùng First of all, For example, Furthermore, Even though, In conclusion.', en: 'Shadow the full model paragraph, noting all 5 transition markers.' },
      ],
      voicePromptEn: 'In conclusion, investing in free public Wi-Fi makes a city smarter, fairer, and more welcoming for everyone.',
      voicePromptVi: 'Tóm lại, đầu tư Wi-Fi công cộng miễn phí giúp thành phố thông minh hơn, công bằng hơn và thân thiện hơn cho mọi người.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill lắp ghép nhanh từng phần đoạn văn 150 từ!', en: 'Day 6: Speed Drill building paragraph parts fast!' },
    },
    {
      dayNumber: 6,
      slug: 'w171-writing-speed-drill',
      title: { vi: 'Speed Drill: Lắp ghép nhanh đoạn văn 150 từ', en: 'Speed Drill: Opinion Paragraph Building Blocks' },
      subtitle: { vi: '5 câu phản xạ từng phần của đoạn văn', en: 'Generate topic sentences, examples, and conclusions fast' },
      goal: {
        vi: 'Nói thành tiếng ngay câu chủ đề, ví dụ minh họa, câu nhượng bộ và câu kết trong 6 giây.',
        en: 'Speak topic sentences, examples, concessions, and conclusions within 6 seconds.',
      },
      intro: {
        vi: 'Nói trôi chảy từng mảnh ghép chính là bước đệm nhanh nhất để viết đoạn văn 150 từ không bị bí ý!',
        en: 'Speaking each paragraph building block quickly makes writing 150 words effortless!',
      },
      vocab: [
        { en: 'beneficial', ipa: '/ˌben.əˈfɪʃ.əl/', vi: 'có lợi, hữu ích', example: 'Morning exercise is beneficial for concentration.', exampleVi: 'Tập thể dục buổi sáng rất có lợi cho sự tập trung.' },
      ],
      patterns: [
        {
          en: 'For example, [specific real-life situation] shows how [benefit].',
          vi: 'Ví dụ, [tình huống thực tế] cho thấy [lợi ích] như thế nào.',
        },
      ],
      pronunciation: [
        {
          sound: 'beneficial /ˌben.əˈfɪʃ.əl/',
          ipa: '/ˌben.əˈfɪʃ.əl/',
          tip: { vi: 'Trọng âm rơi vào -FI-: ben-ə-FISH-əl.', en: 'Stress -FI-: ben-uh-FISH-uhl.' },
          example: 'beneficial · furthermore · ultimately',
        },
      ],
      audioLines: [
        'In my opinion, cooking at home is beneficial for two main reasons.',
        'Even though it takes extra time, home-cooked meals save money and improve health.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill xây dựng đoạn văn.', en: 'Complete all 5 paragraph-building Speed Drill prompts.' },
      ],
      voicePromptEn: 'In my opinion, daily reading is beneficial for two main reasons: it reduces stress and builds vocabulary.',
      voicePromptVi: 'Theo ý kiến của tôi, đọc sách mỗi ngày rất có lợi vì hai lý do chính: giảm căng thẳng và tăng vốn từ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lên dàn ý & chỉnh sửa đoạn văn 150 từ với gia sư!', en: 'Day 7: Outlining & polishing a 150-word paragraph with a tutor!' },
      speedDrill: [
        {
          id: 'w171-sd1',
          questionEn: 'State a clear topic sentence: Should people exercise 30 minutes every day?',
          questionVi: 'Nêu câu chủ đề rõ ràng: Mọi người có nên tập thể dục 30 phút mỗi ngày không?',
          responseSeconds: 6,
          modelAnswerEn: 'In my opinion, exercising thirty minutes a day is essential for both physical health and mental focus.',
          hintVi: 'Dùng "In my opinion, ... for both X and Y.".',
        },
        {
          id: 'w171-sd2',
          questionEn: 'Give a concrete example for why learning English helps careers.',
          questionVi: 'Đưa một ví dụ cụ thể vì sao học tiếng Anh giúp ích cho sự nghiệp.',
          responseSeconds: 6,
          modelAnswerEn: 'For example, employees who speak English well can join international projects and earn higher promotions.',
          hintVi: 'Dùng "For example,...".',
        },
        {
          id: 'w171-sd3',
          questionEn: 'Add a second supporting reason using "Furthermore".',
          questionVi: 'Thêm lý do bổ trợ thứ hai với "Furthermore".',
          responseSeconds: 6,
          modelAnswerEn: 'Furthermore, regular exercise improves sleep quality and keeps energy steady at work.',
          hintVi: 'Bắt đầu bằng "Furthermore,...".',
        },
        {
          id: 'w171-sd4',
          questionEn: 'Write a concession sentence about using reusable water bottles.',
          questionVi: 'Đặt một câu nhượng bộ về việc dùng bình nước cá nhân.',
          responseSeconds: 6,
          modelAnswerEn: 'Even though carrying a reusable bottle takes a bit of effort, it cuts plastic waste dramatically.',
          hintVi: 'Dùng "Even though...".',
        },
        {
          id: 'w171-sd5',
          questionEn: 'Deliver a strong concluding sentence for an opinion paragraph.',
          questionVi: 'Đưa câu kết đoạn mạnh mẽ cho đoạn văn nêu quan điểm.',
          responseSeconds: 5,
          modelAnswerEn: 'Ultimately, small daily habits create lasting positive results for our health and future.',
          hintVi: 'Dùng "Ultimately..." hoặc "In conclusion...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w171-writing-workshop-roleplay',
      title: { vi: 'Nhập vai: Lên khung & Chỉnh đoạn văn 150 từ cùng Gia sư', en: 'Role-Play: 150-Word Paragraph Workshop' },
      subtitle: { vi: '8 lượt trao đổi viết & sửa bài cùng gia sư Elena', en: '8-turn guided writing workshop with Elena' },
      goal: {
        vi: 'Phác thảo, bổ sung ví dụ, thêm câu nhượng bộ và chốt câu kết cho đoạn văn 150 từ chủ đề "Should employees have flexible working hours?".',
        en: 'Draft, expand with examples, add a concession, and conclude a 150-word paragraph on flexible hours.',
      },
      intro: {
        vi: 'Bạn đang cùng gia sư Elena hoàn thiện đoạn văn 150 từ về giờ làm việc linh hoạt. Hãy trả lời từng bước để tạo thành một đoạn văn chuẩn B1!',
        en: 'Work with tutor Elena step by step to craft a complete B1 opinion paragraph on flexible working hours.',
      },
      vocab: [
        { en: 'commute stress', ipa: '/kəˈmjuːt stres/', vi: 'áp lực kẹt xe đi làm', example: 'Flexible hours reduce morning commute stress.', exampleVi: 'Giờ làm linh hoạt giúp giảm áp lực kẹt xe buổi sáng.' },
        { en: 'core hours', ipa: '/kɔːr ˈaʊ.ɚz/', vi: 'khung giờ làm việc cốt lõi chung', example: 'Teams can still meet during core hours from ten to three.', exampleVi: 'Các nhóm vẫn có thể họp trong khung giờ cốt lõi từ 10 giờ đến 3 giờ.' },
      ],
      patterns: [
        {
          en: 'Even though [concern], [solution] ensures [balance].',
          vi: 'Mặc dù [lo ngại], [giải pháp] vẫn đảm bảo [sự cân bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'core hours /kɔːr ˈaʊ.ɚz/',
          ipa: '/kɔːr ˈaʊ.ɚz/',
          tip: { vi: 'Đọc rõ "hours" là /ˈaʊ.ɚz/ (âm h câm).', en: 'The "h" in "hours" is silent: OW-erz.' },
          example: 'core hours · commute stress · ultimately',
        },
      ],
      audioLines: [
        'In my opinion, flexible working hours benefit both employees and companies for two main reasons.',
        'First, staff can avoid rush-hour traffic and arrive with better focus.',
        'Ultimately, flexible schedules build trust and stronger long-term performance.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt workshop cùng Elena và tự chấm điểm.', en: 'Complete the 8-turn writing workshop with Elena and self-rate.' },
      ],
      voicePromptEn: 'In my opinion, flexible working hours benefit both staff and companies, as long as teams keep shared core hours.',
      voicePromptVi: 'Theo tôi, giờ làm linh hoạt có lợi cho cả nhân viên lẫn công ty, miễn là các nhóm giữ khung giờ cốt lõi chung.',
      nextDayTeaser: { vi: 'Tuần 172: Nghe hiểu tốc độ tự nhiên không phụ đề!', en: 'Week 172: Natural-Pace Listening Without Subtitles!' },
      rolePlay: {
        scenario: { vi: 'Buổi hướng dẫn viết đoạn văn 150 từ chủ đề "Giờ làm việc linh hoạt" cùng gia sư Elena.', en: '150-word opinion paragraph coaching session with tutor Elena on flexible working hours.' },
        partnerName: 'Elena',
        learnerRole: 'Học viên luyện viết (Writing Student)',
        lines: [
          { speaker: 'partner', en: 'Ready to build our 150-word paragraph on flexible working hours? Start by giving me your topic sentence.', vi: 'Sẵn sàng ghép đoạn văn 150 từ về giờ làm linh hoạt chưa? Bắt đầu bằng câu chủ đề của bạn nhé.' },
          { speaker: 'learner', en: 'In my opinion, companies should offer flexible working hours because they improve employee well-being and productivity.', vi: 'Theo ý kiến của tôi, công ty nên cho phép giờ làm linh hoạt vì điều đó cải thiện sức khỏe tinh thần và năng suất của nhân viên.', hint: { vi: 'Nêu rõ quan điểm + 2 lợi ích chính.', en: 'State your clear opinion plus two main benefits.' } },
          { speaker: 'partner', en: 'Great opening! Now give me your first supporting point with a concrete example.', vi: 'Mở bài rất tốt! Giờ hãy nêu luận điểm đầu tiên kèm một ví dụ cụ thể.' },
          { speaker: 'learner', en: 'First of all, flexible start times reduce commute stress. For example, starting at ten a.m. helps workers avoid heavy rush-hour traffic.', vi: 'Trước hết, giờ bắt đầu linh hoạt giúp giảm áp lực đi làm. Ví dụ, bắt đầu lúc 10 giờ giúp nhân viên tránh kẹt xe giờ cao điểm.', hint: { vi: 'Dùng "First of all" và "For example".', en: 'Use "First of all" and "For example".' } },
          { speaker: 'partner', en: 'Nice! What is your second reason, and how can we connect it smoothly?', vi: 'Hay lắm! Lý do thứ hai là gì, và mình nối sang thế nào cho mượt?' },
          { speaker: 'learner', en: 'Furthermore, people work better during their most energetic hours, whether early in the morning or later in the afternoon.', vi: 'Hơn thế nữa, mọi người làm việc tốt hơn vào khung giờ sung sức nhất, dù là sáng sớm hay chiều muộn.', hint: { vi: 'Dùng "Furthermore" để nối ý thứ hai.', en: 'Use "Furthermore" to link the second reason.' } },
          { speaker: 'partner', en: 'Love it. Now add one concession sentence and a strong conclusion to hit our 150-word target.', vi: 'Tuyệt vời. Giờ thêm một câu nhượng bộ và câu kết thật chắc để đạt mốc 150 từ nhé.' },
          { speaker: 'learner', en: 'Even though scheduling meetings takes care, core hours solve that. Ultimately, flexible schedules create happier and more loyal teams.', vi: 'Mặc dù sắp lịch họp cần chú ý, khung giờ cốt lõi giải quyết được điều đó. Xét cho cùng, lịch linh hoạt tạo ra đội ngũ hạnh phúc và gắn bó hơn.', hint: { vi: 'Dùng "Even though" + "Ultimately".', en: 'Use "Even though" and "Ultimately".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w171-c1', label: { vi: 'Đủ cấu trúc 4 phần của đoạn 150 từ', en: 'Complete 4-part paragraph structure' }, description: { vi: 'Có câu chủ đề, 2 luận điểm + ví dụ, câu nhượng bộ và kết đoạn.', en: 'Included topic sentence, 2 points + example, concession, and conclusion.' }, maxPoints: 5 },
        { id: 'w171-c2', label: { vi: 'Dùng đúng từ nối chuyển ý B1', en: 'Accurate B1 transition markers' }, description: { vi: 'Dùng tự nhiên First of all, For example, Furthermore, Even though, Ultimately.', en: 'Used varied linking phrases smoothly.' }, maxPoints: 5 },
        { id: 'w171-c3', label: { vi: 'Ý rõ ràng, không lặp từ cơ bản', en: 'Clear ideas without basic repetition' }, description: { vi: 'Diễn đạt súc tích, thuyết phục.', en: 'Concise and persuasive phrasing.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_167_TO_171: LessonDay[] = [
  ...WEEK_167,
  ...WEEK_168,
  ...WEEK_169,
  ...WEEK_170,
  ...WEEK_171,
];
