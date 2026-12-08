import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_197 = buildWeekLessons({
  weekNumber: 197,
  level: 'Level B1→B2',
  weekTitleVi: 'Phân tích nguyên nhân gốc rễ sự cố',
  weekTitleEn: 'Root Cause Analysis in Meetings',
  days: [
    {
      dayNumber: 1,
      slug: 'w197-rca-core-vocabulary',
      title: { vi: 'Từ vựng cốt lõi: Phân biệt triệu chứng & Nguyên nhân gốc rễ', en: 'Symptoms vs. Root Causes in Technical & Ops Meetings' },
      subtitle: { vi: 'root cause, symptom, bottleneck, contributing factor, single point of failure', en: 'Diagnose systemic issues rather than surface symptoms' },
      goal: {
        vi: 'Phân biệt được triệu chứng bề mặt (symptom) với nguyên nhân gốc rễ (root cause) và trình bày chẩn đoán ban đầu ở mức B2.',
        en: 'Distinguish surface symptoms from underlying root causes and frame initial diagnoses clearly.',
      },
      intro: {
        vi: 'Trong các cuộc họp xử lý sự cố (incident review), phản xạ phổ biến nhất là vá lỗi bề mặt rồi sự cố lại tái diễn. Tuần 197 giúp bạn dùng ngôn ngữ phân tích sắc bén chuẩn B2 để truy tìm nguyên nhân gốc rễ.',
        en: 'In incident reviews, teams often patch surface symptoms only to see the issue return. Week 197 equips you with precise B2 language to uncover true root causes.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ˈruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Restarting the server fixed the symptom, not the root cause.', exampleVi: 'Khởi động lại máy chủ chỉ xử lý triệu chứng chứ không giải quyết nguyên nhân gốc rễ.' },
        { en: 'symptom', ipa: '/ˈsɪmp.təm/', vi: 'triệu chứng, biểu hiện bề mặt', example: 'Slow page loads were merely a symptom of a database lock.', exampleVi: 'Trang tải chậm chỉ là biểu hiện bề mặt của việc khóa cơ sở dữ liệu.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'điểm nghẽn cổ chai', example: 'Manual approval has become our biggest deployment bottleneck.', exampleVi: 'Khâu duyệt thủ công đã trở thành điểm nghẽn lớn nhất khi triển khai.' },
        { en: 'contributing factor', ipa: '/kənˈtrɪb.juː.tɪŋ ˈfæk.tər/', vi: 'yếu tố góp phần gây ra sự cố', example: 'Lack of automated alerts was a major contributing factor.', exampleVi: 'Việc thiếu cảnh báo tự động là một yếu tố góp phần lớn.' },
        { en: 'single point of failure', ipa: '/ˌsɪŋ.ɡəl pɔɪnt əv ˈfeɪl.jər/', vi: 'điểm lỗi đơn lẻ (một mắt xích hỏng là sập toàn hệ thống)', example: 'Relying on one payment gateway created a single point of failure.', exampleVi: 'Phụ thuộc vào một cổng thanh toán duy nhất đã tạo ra điểm lỗi đơn lẻ.' },
      ],
      patterns: [
        {
          en: 'On the surface, it looked like [symptom], but the underlying issue turned out to be [root cause].',
          vi: 'Nhìn bề ngoài thì có vẻ như [triệu chứng], nhưng vấn đề cốt lõi hóa ra lại là [nguyên nhân gốc rễ].',
          note: { vi: 'Cấu trúc đối chiếu rất tự nhiên khi mở đầu phần phân tích sự cố.', en: 'A crisp contrast frame for opening an incident diagnosis.' },
        },
        {
          en: 'While [factor A] was a contributing factor, the primary bottleneck was [factor B].',
          vi: 'Dù [yếu tố A] có góp phần, điểm nghẽn chính vẫn nằm ở [yếu tố B].',
        },
      ],
      pronunciation: [
        {
          sound: 'symptom /ˈsɪmp.təm/',
          ipa: '/ˈsɪmp.təm/',
          tip: { vi: 'Nhấn âm đầu SIMP, âm /p/ bật nhẹ giữa /m/ và /t/: SIMP-təm.', en: 'Stress SIMP and keep a light /p/ transition: SIMP-tuhm.' },
          example: 'symptom · bottleneck · contributing',
        },
        {
          sound: 'underlying /ˌʌn.dərˈlaɪ.ɪŋ/',
          ipa: '/ˌʌn.dərˈlaɪ.ɪŋ/',
          tip: { vi: 'Nhấn mạnh âm ba LIE: un-der-LIE-ing.', en: 'Put primary stress on LIE: un-der-LIE-ing.' },
          example: 'underlying issue · root cause',
        },
      ],
      audioLines: [
        'On the surface, yesterday’s checkout failure looked like a minor network glitch.',
        'However, once we traced the logs, we realized the timeout was merely a symptom.',
        'The underlying root cause was a database connection bottleneck during peak traffic.',
        'Missing retry logic was a contributing factor, and having one cache cluster created a single point of failure.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu phân tích và chú ý cách đối chiếu "symptom" với "root cause".', en: 'Listen to the 4 analysis lines, noting the symptom vs. root cause contrast.' },
        { vi: 'Thu âm 2 câu mô tả một điểm nghẽn trong công việc của bạn.', en: 'Record 2 sentences describing a bottleneck in your own work.' },
      ],
      voicePromptEn: 'On the surface, it looked like a minor delay, but the underlying root cause was an approval bottleneck.',
      voicePromptVi: 'Nhìn bề ngoài có vẻ chỉ là trễ nhẹ, nhưng nguyên nhân gốc rễ lại là điểm nghẽn ở khâu phê duyệt.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe họp kỹ thuật dùng phương pháp 5 Whys truy tìm nguyên nhân!', en: 'Day 2: Listening to a 5-Whys root cause meeting!' },
    },
    {
      dayNumber: 2,
      slug: 'w197-five-whys-meeting',
      title: { vi: 'Nghe hiểu: Phương pháp 5 Whys trong cuộc họp', en: 'Listening: Applying the 5 Whys in a Team Review' },
      subtitle: { vi: 'drill down, trace back to, trigger, chain of events, oversight', en: 'Follow structured questioning to isolate why an issue occurred' },
      goal: {
        vi: 'Nghe hiểu cách một nhóm đặt chuỗi câu hỏi "Tại sao?" để lần ngược từ sự cố đến lỗ hổng quy trình.',
        en: 'Follow how a team uses iterative "Why" questions to trace an outage back to a process gap.',
      },
      intro: {
        vi: 'Thay vì hỏi "Ai làm sai?", các nhóm chuyên nghiệp hỏi "Tại sao quy trình lại cho phép lỗi đó xảy ra?". Hãy nghe cách Priya và Leo phân tích bằng kỹ thuật 5 Whys.',
        en: 'Instead of asking "Who messed up?", strong teams ask "Why did our process allow this?" Listen to Priya and Leo run a 5-Whys review.',
      },
      vocab: [
        { en: 'drill down', ipa: '/drɪl daʊn/', vi: 'đào sâu vào chi tiết', example: 'Let us drill down into why the validation script failed.', exampleVi: 'Hãy đào sâu xem tại sao kịch bản kiểm tra lại thất bại.' },
        { en: 'trace back to', ipa: '/treɪs bæk tuː/', vi: 'truy ngược lại nguồn gốc từ', example: 'We traced the billing error back to an outdated config file.', exampleVi: 'Chúng tôi đã truy ngược lỗi tính tiền về một tệp cấu hình cũ.' },
        { en: 'oversight', ipa: '/ˈoʊ.vər.saɪt/', vi: 'sự sơ suất, bỏ sót', example: 'Skipping the staging check was a process oversight, not bad intent.', exampleVi: 'Bỏ qua bước kiểm tra staging là sơ suất quy trình chứ không phải cố ý.' },
      ],
      patterns: [
        {
          en: 'If we trace it back one step further, why did [event A] happen in the first place?',
          vi: 'Nếu truy ngược thêm một bước nữa, tại sao ngay từ đầu [sự kiện A] lại xảy ra?',
        },
      ],
      pronunciation: [
        {
          sound: 'oversight /ˈoʊ.vər.saɪt/',
          ipa: '/ˈoʊ.vər.saɪt/',
          tip: { vi: 'Nhấn âm đầu OH: OH-vər-sait (phát âm rõ âm /t/ cuối).', en: 'Stress the first syllable: OH-ver-sight.' },
          example: 'oversight · drill down · trace back',
        },
      ],
      audioSpeed: 1.0,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Priya', text: 'Before we jump to solutions, let’s drill down using the Five Whys. First: why did clients receive duplicate invoices?' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'Because the billing job ran twice at midnight.' },
        { speaker: 'A', speakerLabel: 'Priya', text: 'Okay, and why did it run twice? Can we trace it back to a specific trigger?' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'The primary worker timed out after five minutes, so the backup worker started automatically—without checking if the first one had already sent the batch.' },
        { speaker: 'A', speakerLabel: 'Priya', text: 'Got it. So the root cause isn’t the timeout itself—it’s the lack of an idempotency lock to prevent duplicate runs.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Priya và Leo và trả lời 3 câu hỏi kiểm tra hiểu sâu.', en: 'Listen to Priya and Leo and answer the 3 comprehension questions.' },
      ],
      voicePromptEn: 'If we trace the duplicate emails back one step further, why did the backup job trigger without checking the lock?',
      voicePromptVi: 'Nếu truy ngược lỗi gửi trùng email thêm một bước nữa, tại sao tiến trình dự phòng lại chạy mà không kiểm tra khóa?',
      nextDayTeaser: { vi: 'Ngày 3: Phân tích tương quan vs. nguyên nhân thực sự (Correlation vs. Causation)!', en: 'Day 3: Separating correlation from causation in data!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn họp 5 Whys và chọn đáp án chính xác nhất.', en: 'Listen to the 5-Whys dialogue and choose the best answer.' },
        items: [
          {
            id: 'w197d2-q1',
            question: { vi: 'Sự cố ban đầu khách hàng gặp phải là gì?', en: 'What visible problem did clients experience?' },
            options: ['Missing invoices', 'Duplicate invoices', 'Wrong currency'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng nhận được hóa đơn bị gửi trùng ("duplicate invoices").', en: 'Clients received duplicate invoices.' },
          },
          {
            id: 'w197d2-q2',
            question: { vi: 'Tại sao tiến trình dự phòng lại chạy?', en: 'Why did the backup worker start?' },
            options: ['Someone clicked run twice manually', 'The primary worker timed out after five minutes', 'The database crashed'],
            correctIndex: 1,
            explanation: { vi: 'Tiến trình chính bị timeout sau 5 phút nên tiến trình dự phòng tự chạy.', en: 'The primary worker timed out after five minutes.' },
          },
          {
            id: 'w197d2-q3',
            question: { vi: 'Priya kết luận nguyên nhân gốc rễ thực sự là gì?', en: 'What does Priya identify as the true root cause?' },
            options: ['Slow internet', 'Lack of a lock to prevent duplicate runs', 'Too many clients'],
            correctIndex: 1,
            explanation: { vi: 'Thiếu cơ chế khóa (idempotency lock) để ngăn chạy trùng.', en: 'The lack of an idempotency lock to prevent duplicate runs.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w197-correlation-vs-causation',
      title: { vi: 'Tránh bẫy suy đoán: Tương quan vs. Nguyên nhân', en: 'Avoiding False Conclusions: Correlation vs. Causation' },
      subtitle: { vi: 'correlation, coincidence, jump to conclusions, verify, isolate', en: 'Challenge weak assumptions with evidence-based phrasing' },
      goal: {
        vi: 'Biết cách phản biện nhẹ nhàng khi đồng nghiệp vội kết luận nguyên nhân mà chưa có bằng chứng kiểm chứng.',
        en: 'Push back diplomatically when teammates jump to conclusions without verified evidence.',
      },
      intro: {
        vi: 'Hai sự việc xảy ra cùng lúc không có nghĩa cái này gây ra cái kia. Ở trình độ B2, bạn cần biết cách nói "Khoan vội kết luận, hãy cô lập biến số để kiểm chứng".',
        en: 'Two events happening at the same time does not prove one caused the other. At B2, you need diplomatic phrasing to test assumptions.',
      },
      vocab: [
        { en: 'jump to conclusions', ipa: '/dʒʌmp tuː kənˈkluː.ʒənz/', vi: 'vội vàng kết luận', example: 'Let us not jump to conclusions before checking the error logs.', exampleVi: 'Đừng vội kết luận trước khi kiểm tra nhật ký lỗi.' },
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'mối tương quan (xảy ra cùng lúc)', example: 'There is a correlation between the release and the drop, but not proof yet.', exampleVi: 'Có sự tương quan giữa bản phát hành và mức giảm, nhưng chưa phải bằng chứng.' },
        { en: 'isolate', ipa: '/ˈaɪ.sə.leɪt/', vi: 'cô lập, tách riêng (để kiểm tra)', example: 'We need to isolate the caching layer to confirm it is the culprit.', exampleVi: 'Ta cần cô lập lớp bộ nhớ đệm để xác nhận nó có phải thủ phạm không.' },
      ],
      patterns: [
        {
          en: 'Just because [A] happened around the same time as [B] doesn’t necessarily mean [A] caused [B].',
          vi: 'Chỉ vì [A] xảy ra cùng lúc với [B] không nhất thiết có nghĩa là [A] gây ra [B].',
        },
        {
          en: 'Before we jump to conclusions, let’s isolate [variable] and verify the timeline.',
          vi: 'Trước khi vội kết luận, hãy cô lập [biến số] và xác minh lại dòng thời gian.',
        },
      ],
      pronunciation: [
        {
          sound: 'isolate /ˈaɪ.sə.leɪt/',
          ipa: '/ˈaɪ.sə.leɪt/',
          tip: { vi: 'Nhấn âm đầu EYE: AI-sə-leit.', en: 'Stress the first syllable: EYE-suh-late.' },
          example: 'isolate · correlation · verify',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Traffic dropped right after we updated the homepage banner, so the new design must be breaking mobile browsers.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Hold on—let’s not jump to conclusions. Just because they happened around the same time doesn’t necessarily mean the banner caused the drop.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Fair point. What else could explain it?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'A major regional ISP had an outage at two p.m. Let’s isolate mobile traffic by region first so we can verify.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Linh phản biện Marcus mà vẫn giữ thái độ hợp tác.', en: 'Listen to how Linh challenges Marcus constructively.' },
      ],
      voicePromptEn: 'Before we jump to conclusions, let us isolate the regional traffic and verify the exact timeline.',
      voicePromptVi: 'Trước khi vội kết luận, hãy cô lập lưu lượng theo khu vực và xác minh chính xác dòng thời gian.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe báo cáo tổng hợp đa phòng ban về sự cố chuỗi cung ứng!', en: 'Day 4: Cross-team root cause briefing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn ý đúng.', en: 'Listen and select the accurate statement.' },
        items: [
          {
            id: 'w197d3-q1',
            question: { vi: 'Marcus ban đầu nghi ngờ điều gì gây giảm truy cập?', en: 'What did Marcus initially blame for the traffic drop?' },
            options: ['A regional ISP outage', 'The updated homepage banner', 'A database lock'],
            correctIndex: 1,
            explanation: { vi: 'Marcus nghĩ banner trang chủ mới làm lỗi trình duyệt di động.', en: 'He blamed the updated homepage banner.' },
          },
          {
            id: 'w197d3-q2',
            question: { vi: 'Linh đưa ra giả thuyết thay thế nào?', en: 'What alternative explanation does Linh suggest?' },
            options: ['A regional ISP outage at 2 p.m.', 'A holiday weekend', 'Broken analytics tracking'],
            correctIndex: 0,
            explanation: { vi: 'Một nhà mạng khu vực bị gián đoạn lúc 2 giờ chiều.', en: 'A major regional ISP had an outage at 2 p.m.' },
          },
          {
            id: 'w197d3-q3',
            question: { vi: 'Bước tiếp theo hai người sẽ làm là gì?', en: 'What is their next step?' },
            options: ['Roll back the banner immediately', 'Isolate mobile traffic by region to verify', 'Email all customers'],
            correctIndex: 1,
            explanation: { vi: 'Cô lập dữ liệu di động theo khu vực để xác minh.', en: 'Isolate mobile traffic by region to verify.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w197-cross-team-rca-briefing',
      title: { vi: 'Báo cáo nguyên nhân đa phòng ban', en: 'Cross-Functional Root Cause Briefing' },
      subtitle: { vi: 'handoff gap, misaligned expectations, systemic, safeguard', en: 'Synthesize technical and operational causes for leadership' },
      goal: {
        vi: 'Nghe hiểu và tóm tắt nguyên nhân gốc rễ mang tính hệ thống khi nhiều phòng ban phối hợp chưa ăn khớp.',
        en: 'Understand and summarize systemic root causes involving cross-team handoffs.',
      },
      intro: {
        vi: 'Nhiều sự cố lớn không đến từ một dòng code lỗi mà từ khoảng trống bàn giao (handoff gap) giữa các phòng ban. Hãy nghe bản báo cáo ngắn gửi ban giám đốc.',
        en: 'Many major incidents stem not from one bad line of code, but from handoff gaps between teams. Listen to a leadership briefing.',
      },
      vocab: [
        { en: 'handoff gap', ipa: '/ˈhænd.ɔːf ɡæp/', vi: 'khoảng trống khi bàn giao giữa các nhóm', example: 'The missed deadline stemmed from a handoff gap between Design and QA.', exampleVi: 'Việc trễ hạn bắt nguồn từ khoảng trống bàn giao giữa Thiết kế và QA.' },
        { en: 'systemic', ipa: '/sɪˈstem.ɪk/', vi: 'mang tính hệ thống', example: 'Repeated delays point to a systemic issue, not an individual mistake.', exampleVi: 'Việc trễ lặp đi lặp lại cho thấy vấn đề hệ thống chứ không phải lỗi cá nhân.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp phòng ngừa / rào chắn an toàn', example: 'We are adding an automated safeguard to catch missing fields.', exampleVi: 'Chúng tôi đang thêm rào chắn tự động để bắt các trường bị thiếu.' },
      ],
      patterns: [
        {
          en: 'Rather than an isolated error, this points to a systemic [handoff gap] between [Team A] and [Team B].',
          vi: 'Thay vì một lỗi đơn lẻ, điều này cho thấy một [khoảng trống bàn giao] mang tính hệ thống giữa [Nhóm A] và [Nhóm B].',
        },
      ],
      pronunciation: [
        {
          sound: 'systemic /sɪˈstem.ɪk/',
          ipa: '/sɪˈstem.ɪk/',
          tip: { vi: 'Nhấn âm hai STEM: sis-TEM-ik.', en: 'Stress STEM: sis-TEM-ik.' },
          example: 'systemic · safeguard · handoff',
        },
      ],
      audioLines: [
        'To summarize our findings for leadership: the delayed product launch was not caused by a single team.',
        'Rather than an isolated error, it pointed to a systemic handoff gap between Marketing and Engineering.',
        'Requirements changed mid-sprint without updating the shared tracker, which left QA testing outdated specs.',
        'Going forward, we are putting a simple safeguard in place: any scope change requires a sign-off in the shared ticket.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tóm tắt và trả lời 3 câu hỏi kiểm tra ý chính.', en: 'Listen to the briefing and answer the 3 summary questions.' },
      ],
      voicePromptEn: 'Rather than an isolated error, this points to a systemic handoff gap, so we are adding a clear sign-off safeguard.',
      voicePromptVi: 'Thay vì lỗi đơn lẻ, điều này cho thấy khoảng trống bàn giao mang tính hệ thống, nên chúng ta sẽ thêm bước xác nhận rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing trình bày nguyên nhân gốc rễ rõ ràng, thuyết phục!', en: 'Day 5: Shadowing a clear root-cause explanation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe báo cáo và chọn đáp án đúng.', en: 'Listen to the briefing and choose the correct answers.' },
        items: [
          {
            id: 'w197d4-q1',
            question: { vi: 'Nguyên nhân chính khiến ra mắt sản phẩm bị trễ là gì?', en: 'What caused the delayed product launch?' },
            options: ['A server crash', 'A systemic handoff gap between Marketing and Engineering', 'Budget cuts'],
            correctIndex: 1,
            explanation: { vi: 'Khoảng trống bàn giao mang tính hệ thống giữa Marketing và Kỹ thuật.', en: 'A systemic handoff gap between Marketing and Engineering.' },
          },
          {
            id: 'w197d4-q2',
            question: { vi: 'Hậu quả trực tiếp đối với nhóm QA là gì?', en: 'What happened to the QA team as a result?' },
            options: ['They had no test devices', 'They tested outdated specs', 'They canceled the release'],
            correctIndex: 1,
            explanation: { vi: 'QA kiểm thử dựa trên đặc tả đã lỗi thời.', en: 'QA ended up testing outdated specs.' },
          },
          {
            id: 'w197d4-q3',
            question: { vi: 'Biện pháp phòng ngừa mới được đề xuất là gì?', en: 'What safeguard is being put in place?' },
            options: ['Weekly all-hands meetings', 'Requiring sign-off in the shared ticket for any scope change', 'Hiring more QA engineers'],
            correctIndex: 1,
            explanation: { vi: 'Mọi thay đổi phạm vi đều phải có xác nhận trên ticket dùng chung.', en: 'Any scope change requires a sign-off in the shared ticket.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w197-rca-shadowing',
      title: { vi: 'Shadowing: Trình bày chuỗi nguyên nhân mạch lạc', en: 'Shadowing: Presenting a Coherent Root Cause Chain' },
      subtitle: { vi: 'Ngắt nhịp logic khi giải thích nguyên nhân', en: 'Pause and stress causal connectors naturally' },
      goal: {
        vi: 'Nói trôi chảy đoạn giải thích nguyên nhân gốc rễ dài 4 câu với trọng âm rõ vào các từ nối nhân quả.',
        en: 'Deliver a 4-sentence root-cause explanation with clear pauses and stress on causal transitions.',
      },
      intro: {
        vi: 'Khi giải thích nguyên nhân kỹ thuật hay vận hành, người nghe rất dễ bị rối nếu bạn nói quá nhanh. Hãy nhấn mạnh các từ nối như "On the surface", "However", "As a result" để dẫn dắt tai người nghe.',
        en: 'Listeners get lost in technical explanations when you rush. Stress transitions like "On the surface" and "As a result" to guide them.',
      },
      vocab: [
        { en: 'trigger', ipa: '/ˈtrɪɡ.ər/', vi: 'ngòi nổ, tác nhân kích hoạt', example: 'A sudden traffic spike was the immediate trigger, not the root cause.', exampleVi: 'Lưu lượng tăng đột biến là tác nhân kích hoạt tức thời, không phải nguyên nhân gốc.' },
      ],
      patterns: [
        {
          en: 'The immediate trigger was [X], but the underlying vulnerability was [Y].',
          vi: 'Tác nhân kích hoạt tức thời là [X], nhưng lỗ hổng bên dưới là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerability /ˌvʌl.nər.əˈbɪl.ə.ti/',
          ipa: '/ˌvʌl.nər.əˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm BIL: vul-nər-ə-BIL-ə-ti.', en: 'Stress BIL: vul-ner-uh-BIL-uh-tee.' },
          example: 'vulnerability · immediate trigger',
        },
      ],
      audioLines: [
        'The immediate trigger was a sudden spike in API requests at nine a.m.',
        'However, the underlying vulnerability was that our rate limiter was disabled in production.',
        'As a result, one misconfigured client script overwhelmed the entire queue.',
        'To prevent a repeat, we’ve re-enabled rate limiting and added an automated alert.',
      ],
      missionSteps: [
        { vi: 'Nghe chậm rãi rồi đọc đuổi (shadow) theo 4 câu, giữ đúng chỗ ngắt hơi.', en: 'Listen and shadow the 4 lines, keeping the logical pauses.' },
      ],
      voicePromptEn: 'The immediate trigger was a traffic spike, but the underlying vulnerability was a disabled rate limiter.',
      voicePromptVi: 'Tác nhân kích hoạt tức thời là lưu lượng tăng vọt, nhưng lỗ hổng bên dưới là bộ giới hạn tốc độ bị tắt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ chẩn đoán nguyên nhân trong 6 giây!', en: 'Day 6: Speed Drill diagnosing root causes!' },
    },
    {
      dayNumber: 6,
      slug: 'w197-rca-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ đặt câu hỏi & Chẩn đoán sự cố', en: 'Speed Drill: Rapid Root-Cause Questioning' },
      subtitle: { vi: '5 tình huống phân tích nhanh trong cuộc họp', en: '5 timed prompts for incident meetings' },
      goal: {
        vi: 'Phản xạ nhanh trong 5–7 giây để phân biệt triệu chứng, ngăn vội kết luận và đề xuất bước kiểm chứng.',
        en: 'Respond in 5–7 seconds to separate symptoms, prevent premature blame, and propose verification steps.',
      },
      intro: {
        vi: 'Trong cuộc họp sự cố căng thẳng, ai giữ được sự bình tĩnh và đặt câu hỏi đúng trọng tâm sẽ dẫn dắt được cả nhóm. Hãy luyện phản xạ 5 tình huống sau!',
        en: 'In tense incident calls, whoever asks the sharpest diagnostic question leads the room. Practice these 5 prompts!',
      },
      vocab: [
        { en: 'reproduce', ipa: '/ˌriː.prəˈduːs/', vi: 'tái hiện lại (lỗi để kiểm tra)', example: 'Can we reproduce the bug in staging before deploying a fix?', exampleVi: 'Chúng ta có thể tái hiện lỗi trên staging trước khi tung bản vá không?' },
      ],
      patterns: [
        {
          en: 'Before we patch the symptom, have we verified [check]?',
          vi: 'Trước khi vá triệu chứng, chúng ta đã xác minh [kiểm tra] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'reproduce /ˌriː.prəˈduːs/',
          ipa: '/ˌriː.prəˈduːs/',
          tip: { vi: 'Nhấn âm DOOCE: ree-prə-DOOCE.', en: 'Stress DOOCE: ree-pruh-DOOCE.' },
          example: 'reproduce · isolate · verify',
        },
      ],
      audioLines: [
        'That sounds like a symptom—let’s trace it back to the underlying cause.',
        'Before we jump to conclusions, can we reproduce it in staging?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'That sounds like a symptom rather than the root cause—let us trace it back one step further.',
      voicePromptVi: 'Nghe giống triệu chứng hơn là nguyên nhân gốc rễ—hãy truy ngược thêm một bước nữa.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp phân tích sự cố thanh toán cùng Tech Lead!', en: 'Day 7: Root cause review role-play with Tech Lead!' },
      speedDrill: [
        {
          id: 'w197-sd1',
          questionEn: 'A teammate says: "Let’s just restart the server and move on." Push back gently to find the root cause.',
          questionVi: 'Đồng nghiệp nói: "Khởi động lại server rồi cho qua đi." Hãy phản hồi khéo để tìm nguyên nhân gốc.',
          responseSeconds: 6,
          modelAnswerEn: 'Restarting might fix the symptom temporarily, but we still need to identify the root cause so it does not happen again.',
          hintVi: 'Dùng cặp từ "symptom" và "root cause".',
        },
        {
          id: 'w197-sd2',
          questionEn: 'Someone blames the latest marketing campaign for a sudden drop in signups without data. Slow them down.',
          questionVi: 'Có người đổ lỗi cho chiến dịch marketing mới làm giảm lượt đăng ký mà chưa có số liệu. Hãy kìm lại.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us not jump to conclusions—correlation does not prove causation, so let us check the funnel logs first.',
          hintVi: 'Dùng "jump to conclusions" và "correlation".',
        },
        {
          id: 'w197-sd3',
          questionEn: 'Ask a 5-Whys follow-up question after hearing: "The report went out late because the data export failed."',
          questionVi: 'Đặt câu hỏi đào sâu 5-Whys sau khi nghe: "Báo cáo gửi trễ vì xuất dữ liệu bị lỗi."',
          responseSeconds: 6,
          modelAnswerEn: 'If we trace it back one step further, why did the data export fail in the first place?',
          hintVi: 'Dùng "trace it back one step further".',
        },
        {
          id: 'w197-sd4',
          questionEn: 'Explain that relying on one vendor created a major risk.',
          questionVi: 'Giải thích rằng việc phụ thuộc một nhà cung cấp đã tạo ra rủi ro lớn.',
          responseSeconds: 5,
          modelAnswerEn: 'Relying on a single vendor created a single point of failure in our workflow.',
          hintVi: 'Dùng cụm "single point of failure".',
        },
        {
          id: 'w197-sd5',
          questionEn: 'Propose a concrete safeguard to prevent a missed handoff between two teams.',
          questionVi: 'Đề xuất một rào chắn cụ thể để tránh sót việc khi bàn giao giữa hai nhóm.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us put a safeguard in place so every handoff requires a quick sign-off in the shared ticket.',
          hintVi: 'Dùng "put a safeguard in place".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w197-rca-roleplay',
      title: { vi: 'Nhập vai: Họp phân tích nguyên nhân gốc rễ', en: 'Role-Play: Root Cause Analysis Meeting' },
      subtitle: { vi: '6 lượt trao đổi tìm nguyên nhân sự cố gửi nhầm thông báo', en: '6-turn diagnostic meeting with Tech Lead Devon' },
      goal: {
        vi: 'Dẫn dắt hoặc tham gia tích cực vào buổi phân tích sự cố: phân biệt triệu chứng, truy ngược nguyên nhân và chốt rào chắn phòng ngừa.',
        en: 'Participate effectively in an RCA meeting: separate symptoms, trace causes, and agree on safeguards.',
      },
      intro: {
        vi: 'Hệ thống vừa gửi nhầm email khuyến mãi hết hạn tới 5.000 khách hàng. Bạn và Tech Lead Devon cần tìm ra nguyên nhân gốc rễ thay vì chỉ sửa tay dữ liệu.',
        en: 'Your system just sent expired promo emails to 5,000 users. Work with Tech Lead Devon to isolate the root cause and set a safeguard.',
      },
      vocab: [
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.təm/', vi: 'đầu việc hành động cụ thể', example: 'Let us assign an owner to every action item before we wrap up.', exampleVi: 'Hãy gắn người phụ trách cho từng đầu việc trước khi kết thúc.' },
      ],
      patterns: [
        {
          en: 'To prevent a recurrence, our main action item is to [safeguard].',
          vi: 'Để ngăn tái diễn, đầu việc chính của chúng ta là [biện pháp phòng ngừa].',
        },
      ],
      pronunciation: [
        {
          sound: 'recurrence /rɪˈkɜːr.əns/',
          ipa: '/rɪˈkɜːr.əns/',
          tip: { vi: 'Nhấn âm hai KUR: ri-KUR-əns.', en: 'Stress KUR: ri-KUR-uhns.' },
          example: 'recurrence · action item · safeguard',
        },
      ],
      audioLines: [
        'Rather than blaming the intern, let’s trace the workflow gap.',
        'To prevent a recurrence, we will add an automated date check.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại phân tích sự cố với Devon.', en: 'Complete the 6-turn RCA dialogue with Devon.' },
        { vi: 'Tự đánh giá theo thang điểm 5 tiêu chí.', en: 'Complete the 5-criterion self-assessment.' },
      ],
      voicePromptEn: 'To prevent a recurrence, our main action item is adding an automated date validation before any campaign launches.',
      voicePromptVi: 'Để ngăn tái diễn, đầu việc chính của chúng ta là thêm bước kiểm tra ngày tự động trước khi chạy chiến dịch.',
      nextDayTeaser: { vi: 'Tuần 198: Hạ nhiệt cuộc trao đổi căng thẳng (De-escalation)!', en: 'Week 198: De-escalating Tense Conversations!' },
      rolePlay: {
        scenario: { vi: 'Họp tìm nguyên nhân gốc rễ sau sự cố hệ thống gửi email khuyến mãi đã hết hạn cho 5.000 khách hàng.', en: 'RCA meeting after an automated job sent expired promo emails to 5,000 customers.' },
        partnerName: 'Devon',
        learnerRole: 'Product Operations Lead',
        lines: [
          { speaker: 'partner', en: 'Thanks for jumping on. Support is flooded with tickets because 5,000 users got an expired promo email. Should we just pause the email tool for today?', vi: 'Cảm ơn bạn đã vào họp gấp. Bộ phận Hỗ trợ đang quá tải vì 5.000 người nhận nhầm email khuyến mãi hết hạn. Mình tạm tắt công cụ email hôm nay nhé?' },
          { speaker: 'learner', en: 'Pausing stops the bleeding, but it only treats the symptom. Let’s trace it back to the root cause so it doesn’t happen again.', vi: 'Tạm tắt chỉ giúp cầm máu và xử lý triệu chứng thôi. Hãy truy ngược về nguyên nhân gốc rễ để không tái diễn.', hint: { vi: 'Phân biệt giữa "symptom" và "root cause".', en: 'Contrast "symptom" with "root cause".' } },
          { speaker: 'partner', en: 'Good call. Looking at the logs, the campaign was scheduled last month, and a junior marketer didn’t archive the draft.', vi: 'Chuẩn đấy. Xem log thì chiến dịch được hẹn lịch từ tháng trước, và một bạn marketer mới quên lưu trữ bản nháp.' },
          { speaker: 'learner', en: 'Let’s not treat this as an individual mistake—it’s a systemic safeguard gap. Why did the system allow an expired promo code to go out?', vi: 'Đừng coi đây là lỗi cá nhân—đây là lỗ hổng rào chắn hệ thống. Tại sao hệ thống lại cho phép gửi mã khuyến mãi đã hết hạn?', hint: { vi: 'Dùng "systemic" hoặc "safeguard" và hỏi tiếp theo kiểu 5-Whys.', en: 'Frame it as a systemic gap and ask why.' } },
          { speaker: 'partner', en: 'Fair point. Right now, our email scheduler doesn’t check the promo expiry date in the database before sending.', vi: 'Hợp lý. Hiện tại trình hẹn lịch email không kiểm tra ngày hết hạn của mã trong cơ sở dữ liệu trước khi gửi.' },
          { speaker: 'learner', en: 'That’s our root cause. To prevent a recurrence, let’s make adding an automated expiry-date check our top action item.', vi: 'Đó chính là nguyên nhân gốc rễ. Để ngăn tái diễn, hãy đưa việc thêm kiểm tra hạn tự động thành đầu việc ưu tiên số một.', hint: { vi: 'Chốt "root cause" và "action item" phòng ngừa tái diễn.', en: 'Confirm the root cause and preventive action item.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w197-c1', label: { vi: 'Phân biệt triệu chứng & nguyên nhân gốc', en: 'Symptom vs. Root Cause Distinction' }, description: { vi: 'Dùng chính xác "symptom", "root cause", "bottleneck", "systemic".', en: 'Accurately uses "symptom", "root cause", "bottleneck", and "systemic".' }, maxPoints: 5 },
        { id: 'w197-c2', label: { vi: 'Đặt câu hỏi truy ngược (5 Whys)', en: 'Iterative Why Questioning' }, description: { vi: 'Đặt câu hỏi đào sâu quy trình thay vì đổ lỗi cá nhân.', en: 'Probes process gaps rather than blaming individuals.' }, maxPoints: 5 },
        { id: 'w197-c3', label: { vi: 'Tránh vội kết luận', en: 'Evidence-Based Pushback' }, description: { vi: 'Biết yêu cầu cô lập biến số và xác minh dữ liệu trước khi kết luận.', en: 'Requests variable isolation and data verification before concluding.' }, maxPoints: 5 },
        { id: 'w197-c4', label: { vi: 'Chốt rào chắn phòng ngừa', en: 'Preventive Safeguards' }, description: { vi: 'Đề xuất được action item cụ thể để ngăn tái diễn.', en: 'Proposes a concrete action item to prevent recurrence.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_198 = buildWeekLessons({
  weekNumber: 198,
  level: 'Level B1→B2',
  weekTitleVi: 'Hạ nhiệt cuộc trao đổi căng thẳng',
  weekTitleEn: 'De-escalating Tense Conversations',
  days: [
    {
      dayNumber: 1,
      slug: 'w198-deescalation-foundations',
      title: { vi: 'Ngôn ngữ hạ nhiệt: Công nhận cảm xúc trước khi giải thích', en: 'De-escalation Core: Validate Before You Explain' },
      subtitle: { vi: 'acknowledge, validate, heated, take a step back, common ground', en: 'Defuse tension without becoming defensive' },
      goal: {
        vi: 'Nắm nguyên tắc vàng khi đối phương đang bực bội: công nhận cảm xúc trước, tách con người khỏi vấn đề, rồi mới đưa giải pháp.',
        en: 'Acknowledge frustration first, separate people from the problem, and steer toward solutions.',
      },
      intro: {
        vi: 'Khi khách hàng hoặc đồng nghiệp đang bức xúc, việc nhảy thẳng vào thanh minh ("Actually, that’s not our fault") chỉ đổ thêm dầu vào lửa. Tuần 198 dạy bạn bộ cụm từ hạ nhiệt chuẩn B2.',
        en: 'When someone is upset, jumping straight into self-defense pours fuel on the fire. Week 198 gives you calm B2 de-escalation phrases.',
      },
      vocab: [
        { en: 'acknowledge', ipa: '/əkˈnɑː.lɪdʒ/', vi: 'ghi nhận, công nhận', example: 'First, acknowledge their frustration before sharing technical details.', exampleVi: 'Trước hết, hãy ghi nhận sự bức xúc của họ trước khi chia sẻ chi tiết kỹ thuật.' },
        { en: 'defensive', ipa: '/dɪˈfen.sɪv/', vi: 'phòng thủ, cãi lại để tự vệ', example: 'Try not to sound defensive when a client questions the timeline.', exampleVi: 'Đừng tỏ ra phòng thủ khi khách hàng chất vấn về tiến độ.' },
        { en: 'take a step back', ipa: '/teɪk ə step bæk/', vi: 'lùi lại một bước (để nhìn toàn cảnh)', example: 'Let us take a step back and look at what we both want to achieve.', exampleVi: 'Hãy lùi lại một bước và xem cả hai bên đều muốn đạt điều gì.' },
        { en: 'common ground', ipa: '/ˈkɑː.mən ɡraʊnd/', vi: 'điểm chung', example: 'Even in a heated debate, we can usually find common ground.', exampleVi: 'Ngay cả trong tranh luận căng thẳng, ta vẫn thường tìm được điểm chung.' },
        { en: 'heated', ipa: '/ˈhiː.tɪd/', vi: 'nóng nảy, căng thẳng', example: 'The discussion got heated, so we called a five-minute break.', exampleVi: 'Cuộc thảo luận trở nên căng thẳng nên chúng tôi nghỉ 5 phút.' },
      ],
      patterns: [
        {
          en: 'I completely understand why you’re frustrated about [issue]—let’s take a step back and look at how we can fix this.',
          vi: 'Tôi hoàn toàn hiểu vì sao bạn bức xúc về [vấn đề]—hãy lùi lại một bước và xem cách chúng ta giải quyết nhé.',
          note: { vi: 'Thay "but" bằng dấu gạch ngang hoặc "and" để không xóa sạch sự đồng cảm vừa nói.', en: 'Avoid "but" right after validating; use "and" or a pause instead.' },
        },
        {
          en: 'Rather than pointing fingers, let’s focus on our common ground: [shared goal].',
          vi: 'Thay vì chỉ trích qua lại, hãy tập trung vào điểm chung của chúng ta: [mục tiêu chung].',
        },
      ],
      pronunciation: [
        {
          sound: 'acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/əkˈnɑː.lɪdʒ/',
          tip: { vi: 'Chữ "k" đầu câm, nhấn âm hai NAH: ək-NAH-lij.', en: 'Silent "k", stress NAH: uhk-NAH-lij.' },
          example: 'acknowledge · defensive · heated',
        },
      ],
      audioLines: [
        'When a conversation turns heated, jumping straight into excuses only makes people more defensive.',
        'Instead, acknowledge the impact first: I hear how disruptive this delay has been for your launch.',
        'Once the tone softens, invite them to take a step back and focus on common ground.',
        'Our shared priority is getting your team back on track before Friday.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu với tông giọng trầm, chậm và chắc chắn.', en: 'Listen to the 4 lines, noting the calm, steady vocal tone.' },
        { vi: 'Thu âm câu đồng cảm mà không dùng từ "but".', en: 'Record a validation sentence without using "but".' },
      ],
      voicePromptEn: 'I completely understand why you are frustrated about the delay, and my priority is getting your team back on track.',
      voicePromptVi: 'Tôi hoàn toàn hiểu vì sao bạn bức xúc về sự chậm trễ, và ưu tiên của tôi là đưa nhóm bạn trở lại đúng tiến độ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại hạ nhiệt một khách hàng đang rất giận!', en: 'Day 2: Listening to a calm response to an angry client!' },
    },
    {
      dayNumber: 2,
      slug: 'w198-angry-client-call',
      title: { vi: 'Nghe hiểu: Hạ nhiệt cuộc gọi từ khách hàng bức xúc', en: 'Listening: Calming an Upset Client on a Call' },
      subtitle: { vi: 'vent, diffuse, constructive, concrete next step', en: 'Let the speaker vent briefly, then pivot to action' },
      goal: {
        vi: 'Nhận diện các bước hạ nhiệt trong một cuộc gọi thực tế: lắng nghe, tóm tắt lại mối lo và chuyển hướng sang hành động.',
        en: 'Identify the three stages of de-escalation in a live client call: listen, paraphrase, pivot.',
      },
      intro: {
        vi: 'Khi khách hàng gọi điện phàn nàn gay gắt, 30 giây đầu tiên quyết định toàn bộ cuộc gọi. Hãy nghe cách Hannah xử lý cuộc gọi từ ông Patel.',
        en: 'In an angry client call, the first 30 seconds set the tone. Listen to how Hannah handles Mr. Patel.',
      },
      vocab: [
        { en: 'vent', ipa: '/vent/', vi: 'trút bầu tâm sự / xả cơn giận', example: 'Sometimes letting a client vent for thirty seconds lowers the temperature.', exampleVi: 'Đôi khi để khách xả bức xúc 30 giây sẽ giúp hạ nhiệt cuộc nói chuyện.' },
        { en: 'paraphrase', ipa: '/ˈper.ə.freɪz/', vi: 'diễn đạt lại bằng lời của mình để xác nhận đã hiểu', example: 'Paraphrase their main concern so they feel genuinely heard.', exampleVi: 'Hãy diễn đạt lại mối lo chính của họ để họ thấy mình thực sự được lắng nghe.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'chuyển hướng (sang giải pháp)', example: 'Once they calm down, pivot to what we can control right now.', exampleVi: 'Khi họ bình tĩnh lại, hãy chuyển hướng sang những gì ta làm được ngay.' },
      ],
      patterns: [
        {
          en: 'If I’m hearing you right, your main concern is [concern]. Let’s focus on what we can do today.',
          vi: 'Nếu tôi nghe đúng ý bạn, mối lo chính của bạn là [mối lo]. Hãy tập trung vào những gì chúng ta có thể làm hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'paraphrase /ˈper.ə.freɪz/',
          ipa: '/ˈper.ə.freɪz/',
          tip: { vi: 'Nhấn âm đầu PER: PER-ə-freiz.', en: 'Stress PER: PER-uh-fraze.' },
          example: 'paraphrase · pivot · vent',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mr. Patel', text: 'This is unacceptable! Your team promised the report by Monday, and now my board meeting is in two hours!' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'Mr. Patel, I hear you, and I’m genuinely sorry we put you in a tight spot right before your board meeting.' },
        { speaker: 'A', speakerLabel: 'Mr. Patel', text: 'I just can’t walk in there without the Q3 numbers.' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'If I’m hearing you right, the Q3 summary is the piece you need most urgently. Give me twenty minutes, and I will send the executive summary first so you’re covered for the meeting.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi về kỹ thuật hạ nhiệt của Hannah.', en: 'Listen and answer the 3 questions on Hannah’s de-escalation steps.' },
      ],
      voicePromptEn: 'If I am hearing you right, the Q3 summary is what you need most urgently—give me twenty minutes to send that first.',
      voicePromptVi: 'Nếu tôi hiểu đúng ý bạn, bản tóm tắt Q3 là thứ bạn cần gấp nhất—cho tôi 20 phút để gửi phần đó trước.',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý khi bị ngắt lời hoặc bị chỉ trích cá nhân trong cuộc họp!', en: 'Day 3: Handling interruptions and personal attacks calmly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi và chọn đáp án đúng.', en: 'Listen to the call and choose the correct answer.' },
        items: [
          {
            id: 'w198d2-q1',
            question: { vi: 'Tại sao ông Patel lại rất căng thẳng?', en: 'Why is Mr. Patel so upset?' },
            options: ['The invoice was too high', 'His board meeting is in two hours and the report is late', 'He lost his login password'],
            correctIndex: 1,
            explanation: { vi: 'Cuộc họp hội đồng quản trị diễn ra sau 2 tiếng nữa mà báo cáo vẫn trễ.', en: 'His board meeting is in two hours and the report promised for Monday is late.' },
          },
          {
            id: 'w198d2-q2',
            question: { vi: 'Hannah làm gì ngay ở lượt nói đầu tiên?', en: 'What does Hannah do in her first response?' },
            options: ['Blames the data team', 'Acknowledges his stress and apologizes directly', 'Asks him to email support'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy ghi nhận áp lực của ông ấy và xin lỗi thẳng thắn.', en: 'She acknowledges his stress and apologizes directly.' },
          },
          {
            id: 'w198d2-q3',
            question: { vi: 'Giải pháp tức thời Hannah đưa ra là gì?', en: 'What immediate solution does Hannah offer?' },
            options: ['Cancel the board meeting', 'Send the Q3 executive summary within 20 minutes', 'Give a 50% refund'],
            correctIndex: 1,
            explanation: { vi: 'Gửi bản tóm tắt điều hành Q3 trong vòng 20 phút để ông kịp họp.', en: 'Send the Q3 executive summary within twenty minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w198-handling-interruptions',
      title: { vi: 'Giữ bình tĩnh khi bị ngắt lời hoặc công kích', en: 'Staying Composed During Interruptions & Pushback' },
      subtitle: { vi: 'compose oneself, keep it professional, reframe, lower the temperature', en: 'Redirect personal remarks back to facts and goals' },
      goal: {
        vi: 'Biết cách đáp trả lịch sự nhưng vững vàng khi ai đó ngắt lời hoặc dùng giọng điệu công kích trong cuộc họp.',
        en: 'Respond firmly yet calmly when someone interrupts or makes a sharp personal remark.',
      },
      intro: {
        vi: 'Đôi khi đồng nghiệp nói quá gay gắt ("Your team never delivers on time"). Thay vì cãi tay đôi, hãy dùng kỹ thuật "Reframe" (định khung lại) để kéo cuộc nói chuyện về sự thật.',
        en: 'Sometimes a colleague uses sweeping blame ("Your team never delivers"). Use reframing to bring the discussion back to specifics.',
      },
      vocab: [
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'định khung lại vấn đề (theo hướng xây dựng)', example: 'Let me reframe that question so we can solve the scheduling issue.', exampleVi: 'Để tôi diễn đạt lại câu hỏi đó theo hướng giúp ta giải quyết lịch trình.' },
        { en: 'sweeping statement', ipa: '/ˈswiː.pɪŋ ˈsteɪt.mənt/', vi: 'phát ngôn quy chụp, vơ đũa cả nắm', example: 'Words like "always" and "never" are sweeping statements that raise tension.', exampleVi: 'Những từ như "luôn luôn" hay "không bao giờ" là kiểu quy chụp dễ gây căng thẳng.' },
        { en: 'composed', ipa: '/kəmˈpoʊzd/', vi: 'điềm tĩnh, tự chủ', example: 'Staying composed gave her credibility with the entire room.', exampleVi: 'Việc giữ được bình tĩnh giúp cô ấy có uy tín với cả phòng họp.' },
      ],
      patterns: [
        {
          en: 'I’d like to finish my point, and then I’m happy to hear your perspective.',
          vi: 'Tôi muốn nói hết ý của mình trước, rồi tôi rất sẵn lòng nghe góc nhìn của bạn.',
        },
        {
          en: 'Let’s keep this focused on the specific deliverable rather than broad generalizations.',
          vi: 'Hãy giữ cuộc trao đổi tập trung vào hạng mục cụ thể này thay vì nhận xét chung chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'composed /kəmˈpoʊzd/',
          ipa: '/kəmˈpoʊzd/',
          tip: { vi: 'Nhấn âm hai POZD: kəm-POUZD.', en: 'Stress POZD: kuhm-POZD.' },
          example: 'composed · reframe · perspective',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Victor', text: 'Honestly, your department never hits our deadlines. We’re always cleaning up the mess.' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'Victor, I want to address this constructively, so let’s look at the specific handoff this week rather than broad generalizations.' },
        { speaker: 'A', speakerLabel: 'Victor', text: 'Fine—this week the assets arrived two days late.' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'Thank you for naming the exact issue. Let’s agree on a realistic cutoff time so neither team gets stuck.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Maya kéo Victor từ sự quy chụp về vấn đề cụ thể.', en: 'Listen to how Maya redirects Victor from generalizations to specifics.' },
      ],
      voicePromptEn: 'I want to address this constructively, so let us focus on this week’s specific handoff rather than broad generalizations.',
      voicePromptVi: 'Tôi muốn xử lý việc này trên tinh thần xây dựng, nên hãy tập trung vào lần bàn giao cụ thể tuần này thay vì nói chung chung.',
      nextDayTeaser: { vi: 'Ngày 4: Hạ nhiệt qua văn bản & đề nghị gọi nhanh (Take it offline)!', en: 'Day 4: Cooling down tense email/chat threads by taking it offline!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đối thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w198d3-q1',
            question: { vi: 'Victor đã mắc lỗi giao tiếp gì ở câu đầu?', en: 'What unhelpful habit does Victor use at the start?' },
            options: ['Speaking too quietly', 'Using sweeping blame ("never", "always")', 'Asking too many questions'],
            correctIndex: 1,
            explanation: { vi: 'Anh ấy dùng từ quy chụp "never" và "always".', en: 'He uses sweeping blame ("never", "always").' },
          },
          {
            id: 'w198d3-q2',
            question: { vi: 'Maya phản ứng thế nào?', en: 'How does Maya respond?' },
            options: ['She walks out of the room', 'She redirects to the specific handoff this week', 'She blames Victor back'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy đề nghị tập trung vào lần bàn giao cụ thể tuần này.', en: 'She redirects to the specific handoff this week.' },
          },
          {
            id: 'w198d3-q3',
            question: { vi: 'Kết quả cuối cùng của cuộc trao đổi là gì?', en: 'What is the outcome?' },
            options: ['They agree to set a realistic cutoff time', 'They cancel the project', 'They escalate to HR'],
            correctIndex: 0,
            explanation: { vi: 'Họ thống nhất đặt ra mốc thời gian chốt thực tế hơn.', en: 'They agree to set a realistic cutoff time.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w198-take-it-offline',
      title: { vi: 'Hạ nhiệt tranh luận nhóm bằng cách "Take it offline"', en: 'Cooling Group Tension: Taking Debates Offline' },
      subtitle: { vi: 'take it offline, read the tone, align, pause the thread', en: 'Know when to move a tense thread to a 1-on-1 call' },
      goal: {
        vi: 'Biết cách ngắt một chuỗi chat/email căng thẳng đúng lúc và đề xuất trao đổi riêng để bảo vệ hòa khí chung.',
        en: 'Recognize when text threads escalate and propose a brief 1-on-1 call to align.',
      },
      intro: {
        vi: 'Tranh cãi trên Slack hay email có 10 người theo dõi rất dễ leo thang vì ai cũng sợ mất mặt. Giải pháp chuẩn công sở quốc tế là "Let’s take this offline for five minutes".',
        en: 'Debating in a 10-person Slack thread escalates fast because people feel watched. The pro move is taking it offline.',
      },
      vocab: [
        { en: 'take it offline', ipa: '/teɪk ɪt ˈɔːf.laɪn/', vi: 'tạm dừng trên kênh chung để trao đổi riêng', example: 'Since this is getting detailed, let us take it offline after the standup.', exampleVi: 'Vì chuyện này đi vào chi tiết rồi, hãy trao đổi riêng sau buổi họp đứng nhé.' },
        { en: 'lose sight of', ipa: '/luːz saɪt ʌv/', vi: 'đánh mất mục tiêu / quên mất trọng tâm', example: 'Let us not lose sight of our shared goal for the client.', exampleVi: 'Đừng quên mất mục tiêu chung của chúng ta dành cho khách hàng.' },
        { en: 'align', ipa: '/əˈlaɪn/', vi: 'thống nhất quan điểm', example: 'Let us hop on a quick call to align before replying to the vendor.', exampleVi: 'Hãy gọi nhanh để thống nhất trước khi trả lời nhà cung cấp.' },
      ],
      patterns: [
        {
          en: 'Tone is hard to read over chat—could we take this offline for a five-minute call to align?',
          vi: 'Qua tin nhắn rất khó cảm nhận đúng sắc thái—mình trao đổi riêng qua cuộc gọi 5 phút để thống nhất nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'align /əˈlaɪn/',
          ipa: '/əˈlaɪn/',
          tip: { vi: 'Chữ "g" câm, nhấn âm hai LINE: ə-LAIN.', en: 'Silent "g", stress LINE: uh-LINE.' },
          example: 'align · offline · tone',
        },
      ],
      audioLines: [
        'When a group chat thread turns sharp, continuing to type long replies usually makes things worse.',
        'Tone is notoriously hard to read over text, and people start defending their pride in front of the team.',
        'Stepping in with "Let’s take this offline for five minutes" immediately lowers the temperature.',
        'Once two people talk live, they almost always align faster and return to the group with one clear plan.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn giải thích và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the explanation and complete the 3-question check.' },
      ],
      voicePromptEn: 'Tone is hard to read over chat, so let us take this offline for five minutes and align on a plan.',
      voicePromptVi: 'Qua tin nhắn rất khó đọc đúng thái độ, nên hãy trao đổi riêng 5 phút để thống nhất phương án nhé.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing giọng điệu bình tĩnh, hạ nhiệt!', en: 'Day 5: Shadowing a calm, de-escalating tone!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w198d4-q1',
            question: { vi: 'Tại sao tranh luận qua chat nhóm dễ căng thẳng hơn?', en: 'Why do group chat debates escalate easily?' },
            options: ['People type too slowly', 'Tone is hard to read and people defend pride publicly', 'Internet connections drop'],
            correctIndex: 1,
            explanation: { vi: 'Khó đọc đúng sắc thái qua chữ và mọi người ngại mất mặt trước nhóm.', en: 'Tone is hard to read over text and people defend their pride publicly.' },
          },
          {
            id: 'w198d4-q2',
            question: { vi: '"Take it offline" có nghĩa là gì trong công sở?', en: 'What does "take it offline" mean at work?' },
            options: ['Turn off your laptop', 'Move the discussion out of the group thread to a smaller/private call', 'Delete the chat history'],
            correctIndex: 1,
            explanation: { vi: 'Chuyển cuộc thảo luận ra khỏi nhóm lớn để nói chuyện riêng/gọi nhanh.', en: 'Move the debate out of the public thread into a smaller call.' },
          },
          {
            id: 'w198d4-q3',
            question: { vi: 'Kết quả thường thấy sau khi gọi nhanh 1-1 là gì?', en: 'What usually happens after a quick live call?' },
            options: ['People align faster and return with one clear plan', 'The project is delayed by a week', 'HR joins the call'],
            correctIndex: 0,
            explanation: { vi: 'Hai bên thống nhất nhanh hơn và quay lại nhóm với một kế hoạch rõ ràng.', en: 'They align faster and return with one clear plan.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w198-calm-tone-shadowing',
      title: { vi: 'Shadowing: Giữ tông giọng trầm & Tốc độ ổn định', en: 'Shadowing: Steady Pacing & Low-Tension Intonation' },
      subtitle: { vi: 'Nói chậm hơn 10% khi đối phương đang nóng', en: 'Use measured pacing to bring down emotional heat' },
      goal: {
        vi: 'Kiểm soát tốc độ và ngữ điệu đi xuống ở cuối câu để tạo cảm giác vững vàng, đáng tin cậy khi hạ nhiệt.',
        en: 'Control speaking speed and downward intonation to project calm authority during tense moments.',
      },
      intro: {
        vi: 'Khi đối phương nói nhanh và cao giọng, nếu bạn cũng nói nhanh theo thì căng thẳng sẽ nhân đôi. Bí quyết là cố tình nói chậm hơn 10% và ngắt nhẹ sau khi công nhận cảm xúc.',
        en: 'If someone speaks fast and loud, matching their speed doubles the tension. Slow down by 10% and pause after validating.',
      },
      vocab: [
        { en: 'measured', ipa: '/ˈmeʒ.ərd/', vi: 'chừng mực, điềm đạm, có cân nhắc', example: 'Her measured response calmed the entire client call.', exampleVi: 'Phản hồi chừng mực của cô ấy đã làm dịu cả cuộc gọi với khách.' },
      ],
      patterns: [
        {
          en: 'I hear how [frustrating/urgent] this is—let’s walk through our options step by step.',
          vi: 'Tôi nghe rõ mức độ [bức xúc/gấp gáp] của việc này—hãy cùng đi qua từng phương án một nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'measured /ˈmeʒ.ərd/',
          ipa: '/ˈmeʒ.ərd/',
          tip: { vi: 'Âm /ʒ/ giữa giống chữ "zh" mềm: ME-zhərd.', en: 'Soft /ʒ/ in the middle: ME-zherd.' },
          example: 'measured · steady · composure',
        },
      ],
      audioSpeed: 0.95,
      audioLines: [
        'I hear how frustrating this delay has been for your team.',
        'If I’m hearing you right, getting the revised file by three is your top priority.',
        'Rather than going back and forth over email, let’s align on the exact next steps right now.',
        'Here is what I can personally commit to before end of day.',
      ],
      missionSteps: [
        { vi: 'Nghe ở tốc độ 0.95x và nhại theo đúng nhịp thở chậm rãi.', en: 'Listen at 0.95x and shadow with calm, measured breathing.' },
      ],
      voicePromptEn: 'I hear how urgent this is, so let us walk through the exact steps I can commit to before end of day.',
      voicePromptVi: 'Tôi hiểu việc này gấp đến mức nào, nên hãy cùng xem các bước cụ thể tôi có thể cam kết trước cuối ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý các câu nói gay gắt trong 6 giây!', en: 'Day 6: Speed Drill defusing sharp remarks!' },
    },
    {
      dayNumber: 6,
      slug: 'w198-deescalation-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ hạ nhiệt tức thì', en: 'Speed Drill: Instant De-escalation Responses' },
      subtitle: { vi: '5 tình huống đối mặt với sự bực bội', en: '5 high-tension workplace prompts' },
      goal: {
        vi: 'Phản xạ bình tĩnh trong 6 giây trước lời phàn nàn gay gắt, sự ngắt lời hoặc tranh cãi trên nhóm chat.',
        en: 'Respond calmly within 6 seconds to sharp complaints, interruptions, and heated chat threads.',
      },
      intro: {
        vi: 'Không có thời gian suy nghĩ lâu khi cuộc họp đang nóng—hãy luyện phản xạ "Validate → Reframe → Next Step" ngay bây giờ!',
        en: 'In live tension you have seconds to set the tone—drill the Validate → Reframe → Next Step reflex now!',
      },
      vocab: [
        { en: 'back on track', ipa: '/bæk ɑːn træk/', vi: 'quay lại đúng quỹ đạo / tiến độ', example: 'Let us focus on getting this project back on track.', exampleVi: 'Hãy tập trung đưa dự án này trở lại đúng tiến độ.' },
      ],
      patterns: [
        {
          en: 'I appreciate you flagging this—let’s focus on getting things back on track.',
          vi: 'Tôi cảm ơn bạn đã báo việc này—hãy tập trung đưa mọi thứ trở lại đúng quỹ đạo.',
        },
      ],
      pronunciation: [
        {
          sound: 'appreciate /əˈpriː.ʃi.eɪt/',
          ipa: '/əˈpriː.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm hai PREE: ə-PREE-shee-eit.', en: 'Stress PREE: uh-PREE-shee-ate.' },
          example: 'appreciate · back on track',
        },
      ],
      audioLines: [
        'I hear your concern, and I want to get this back on track today.',
        'Let’s take this offline so we can align quickly.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill giữ tông giọng bình tĩnh.', en: 'Complete all 5 Speed Drill prompts with a calm tone.' },
      ],
      voicePromptEn: 'I appreciate you flagging this, and my focus right now is getting your deliverable back on track.',
      voicePromptVi: 'Tôi trân trọng việc bạn đã báo ngay, và trọng tâm của tôi lúc này là đưa hạng mục của bạn trở lại đúng tiến độ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hạ nhiệt cuộc họp căng thẳng với khách hàng!', en: 'Day 7: Tense client call de-escalation role-play!' },
      speedDrill: [
        {
          id: 'w198-sd1',
          questionEn: 'A client says angrily: "We’ve been waiting three days for an answer!" Validate and pivot.',
          questionVi: 'Khách hàng giận dữ: "Chúng tôi đợi câu trả lời 3 ngày rồi!" Hãy công nhận và chuyển hướng.',
          responseSeconds: 6,
          modelAnswerEn: 'I completely understand why waiting three days is frustrating, and I am taking ownership of getting you an answer today.',
          hintVi: 'Công nhận sự chờ đợi khó chịu, tránh nói "but".',
        },
        {
          id: 'w198-sd2',
          questionEn: 'A colleague interrupts you mid-sentence during a tense meeting. Respond firmly and politely.',
          questionVi: 'Đồng nghiệp ngắt lời bạn giữa chừng trong cuộc họp căng thẳng. Hãy đáp lại lịch sự nhưng vững vàng.',
          responseSeconds: 5,
          modelAnswerEn: 'I would like to finish this thought first, and then I am happy to hear your perspective.',
          hintVi: 'Dùng "finish this thought" và "hear your perspective".',
        },
        {
          id: 'w198-sd3',
          questionEn: 'Two teammates are arguing in a 15-person Slack channel. Suggest moving it to a call.',
          questionVi: 'Hai đồng nghiệp đang cãi nhau trong kênh Slack 15 người. Hãy đề xuất gọi riêng.',
          responseSeconds: 6,
          modelAnswerEn: 'Tone is hard to read over chat—why don’t we take this offline for a quick five-minute call to align?',
          hintVi: 'Dùng "take this offline" và "align".',
        },
        {
          id: 'w198-sd4',
          questionEn: 'Someone says: "Your team never checks the specs!" Reframe it to the specific task.',
          questionVi: 'Có người nói: "Nhóm bạn chẳng bao giờ đọc kỹ yêu cầu!" Hãy định khung lại vào việc cụ thể.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us step back from broad generalizations and look at which specific requirement was missed this week.',
          hintVi: 'Dùng "step back" và "specific requirement".',
        },
        {
          id: 'w198-sd5',
          questionEn: 'Summarize a client’s main concern to show you actually listened.',
          questionVi: 'Tóm tắt lại mối lo chính của khách hàng để họ thấy bạn thực sự lắng nghe.',
          responseSeconds: 6,
          modelAnswerEn: 'If I am hearing you right, your main concern is having verified numbers before tomorrow’s presentation.',
          hintVi: 'Dùng "If I am hearing you right,...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w198-deescalation-roleplay',
      title: { vi: 'Nhập vai: Hạ nhiệt đối tác đang đòi hủy hợp đồng', en: 'Role-Play: De-escalating an Upset Account Partner' },
      subtitle: { vi: '6 lượt đối thoại chuyển từ căng thẳng sang hợp tác', en: '6-turn call turning tension into an action plan' },
      goal: {
        vi: 'Ứng dụng trọn vẹn quy trình hạ nhiệt: lắng nghe không phòng thủ, tóm tắt mối lo, đề xuất phương án cụ thể.',
        en: 'Apply the full de-escalation loop: validate without defensiveness, paraphrase concern, and commit to concrete next steps.',
      },
      intro: {
        vi: 'Đối tác Jordan đang rất bực vì tính năng mới bị lỗi đúng ngày khai trương chiến dịch và dọa xem xét lại hợp đồng. Hãy giữ bình tĩnh và giải cứu mối quan hệ!',
        en: 'Partner Jordan is furious because a feature broke on launch day and is threatening to reconsider the contract. Stay composed and rebuild trust.',
      },
      vocab: [
        { en: 'restore confidence', ipa: '/rɪˈstɔːr ˈkɑːn.fɪ.dəns/', vi: 'khôi phục lại niềm tin', example: 'Transparent updates will help us restore confidence quickly.', exampleVi: 'Cập nhật minh bạch sẽ giúp chúng ta nhanh chóng khôi phục niềm tin.' },
      ],
      patterns: [
        {
          en: 'You have every right to expect [standard], and here is how we will restore confidence.',
          vi: 'Bạn hoàn toàn có quyền kỳ vọng [tiêu chuẩn], và đây là cách chúng tôi sẽ khôi phục niềm tin.',
        },
      ],
      pronunciation: [
        {
          sound: 'restore /rɪˈstɔːr/',
          ipa: '/rɪˈstɔːr/',
          tip: { vi: 'Nhấn âm hai STOR: ri-STOR.', en: 'Stress STOR: ri-STOR.' },
          example: 'restore confidence · concrete step',
        },
      ],
      audioLines: [
        'You have every right to expect a smooth launch.',
        'Let’s focus on getting your campaign live within the hour.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại hạ nhiệt với Jordan.', en: 'Complete the 6-turn de-escalation role-play with Jordan.' },
        { vi: 'Tự chấm điểm theo 4 tiêu chí B2.', en: 'Complete the 4-criterion self-assessment.' },
      ],
      voicePromptEn: 'You have every right to expect a smooth launch, and here is the concrete step I am taking right now.',
      voicePromptVi: 'Bạn hoàn toàn có quyền kỳ vọng một ngày ra mắt suôn sẻ, và đây là bước cụ thể tôi đang làm ngay lúc này.',
      nextDayTeaser: { vi: 'Tuần 199: Đàm phán thỏa thuận đôi bên cùng có lợi (Win-Win)!', en: 'Week 199: Negotiating Win-Win Agreements!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi căng thẳng với đối tác Jordan khi tính năng thanh toán gặp lỗi đúng ngày mở bán.', en: 'Tense call with partner Jordan after a checkout bug hit on campaign launch day.' },
        partnerName: 'Jordan',
        learnerRole: 'Client Success Manager',
        lines: [
          { speaker: 'partner', en: 'I’m honestly furious right now. We spent weeks promoting today’s launch, and half our buyers are hitting a checkout error. Why wasn’t this tested properly?', vi: 'Thật sự tôi đang rất giận. Chúng tôi quảng bá cả tuần cho ngày mở bán hôm nay mà nửa số khách hàng gặp lỗi thanh toán. Sao không kiểm tra kỹ?' },
          { speaker: 'learner', en: 'Jordan, I hear how stressful this is on launch day, and you have every right to expect a smooth checkout. Let’s focus first on getting your buyers unblocked right away.', vi: 'Jordan, tôi hiểu hôm nay căng thẳng thế nào, và bạn hoàn toàn có quyền kỳ vọng khâu thanh toán trơn tru. Hãy tập trung gỡ nghẽn cho khách của bạn trước đã.', hint: { vi: 'Công nhận cảm xúc của Jordan trước, không thanh minh.', en: 'Validate Jordan’s frustration without getting defensive.' } },
          { speaker: 'partner', en: 'Unblocked is one thing, but this is damaging our brand reputation. My leadership is already asking if we picked the wrong vendor.', vi: 'Gỡ nghẽn là một chuyện, nhưng chuyện này làm hỏng uy tín thương hiệu của chúng tôi. Sếp tôi đang hỏi có phải chọn nhầm nhà cung cấp rồi không.' },
          { speaker: 'learner', en: 'If I’m hearing you right, your biggest concern is both fixing today’s launch and restoring confidence with your leadership.', vi: 'Nếu tôi nghe đúng ý bạn, mối lo lớn nhất của bạn là vừa sửa lỗi hôm nay vừa khôi phục niềm tin với ban lãnh đạo.', hint: { vi: 'Dùng "If I’m hearing you right..." để tóm tắt đúng trọng tâm.', en: 'Paraphrase Jordan’s two core concerns.' } },
          { speaker: 'partner', en: 'Yes, exactly. I need a real plan, not vague promises.', vi: 'Đúng vậy. Tôi cần kế hoạch thật chứ không phải lời hứa suông.' },
          { speaker: 'learner', en: 'Fair enough. Our engineers are deploying a hotfix in fifteen minutes, and I’ll send you a written root-cause summary by five p.m. to share with your leadership.', vi: 'Hoàn toàn hợp lý. Kỹ sư bên tôi sẽ tung bản vá trong 15 phút nữa, và trước 5 giờ chiều tôi sẽ gửi báo cáo nguyên nhân bằng văn bản để bạn trình lãnh đạo.', hint: { vi: 'Đưa 2 cam kết cụ thể có mốc thời gian rõ ràng.', en: 'Give two concrete commitments with clear timestamps.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w198-c1', label: { vi: 'Công nhận cảm xúc không phòng thủ', en: 'Non-Defensive Validation' }, description: { vi: 'Công nhận sự bức xúc của đối phương trước khi giải thích.', en: 'Validates frustration before offering explanations.' }, maxPoints: 5 },
        { id: 'w198-c2', label: { vi: 'Tóm tắt lại mối lo chính', en: 'Accurate Paraphrasing' }, description: { vi: 'Dùng "If I’m hearing you right..." để chứng tỏ đã lắng nghe.', en: 'Uses paraphrasing to confirm understanding of core concerns.' }, maxPoints: 5 },
        { id: 'w198-c3', label: { vi: 'Chuyển hướng sang giải pháp cụ thể', en: 'Solution Pivot' }, description: { vi: 'Đưa ra bước hành động kèm mốc thời gian rõ ràng.', en: 'Pivots to concrete actions with clear deadlines.' }, maxPoints: 5 },
        { id: 'w198-c4', label: { vi: 'Giữ tông giọng điềm tĩnh', en: 'Composed Tone & Pacing' }, description: { vi: 'Giữ nhịp nói ổn định, không vội vàng hay gay gắt.', en: 'Maintains steady pacing and calm intonation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_199 = buildWeekLessons({
  weekNumber: 199,
  level: 'Level B1→B2',
  weekTitleVi: 'Đàm phán thỏa thuận đôi bên cùng có lợi',
  weekTitleEn: 'Negotiating Win-Win Agreements',
  days: [
    {
      dayNumber: 1,
      slug: 'w199-win-win-vocabulary',
      title: { vi: 'Từ vựng đàm phán: Lợi ích cốt lõi & Đánh đổi', en: 'Negotiation Core: Interests, Trade-offs & Mutual Gain' },
      subtitle: { vi: 'trade-off, concession, leverage, mutually beneficial, non-negotiable', en: 'Move from rigid positions to creative trade-offs' },
      goal: {
        vi: 'Phân biệt lập trường cứng nhắc (position) với lợi ích cốt lõi (interest) và biết cách đề xuất đánh đổi có điều kiện.',
        en: 'Separate rigid positions from underlying interests and propose conditional trade-offs.',
      },
      intro: {
        vi: 'Đàm phán giỏi không phải là ép đối phương thua, mà là tìm ra thứ mình có thể nhượng bộ với chi phí thấp nhưng lại rất giá trị với bên kia. Tuần 199 trang bị bộ ngôn ngữ đàm phán win-win chuẩn B2.',
        en: 'Strong negotiation is not about forcing the other side to lose—it is about trading things that are low-cost to you but high-value to them.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi, cân đối qua lại', example: 'Every schedule change involves a trade-off between speed and scope.', exampleVi: 'Mọi thay đổi tiến độ đều đòi hỏi sự đánh đổi giữa tốc độ và phạm vi.' },
        { en: 'concession', ipa: '/kənˈseʃ.ən/', vi: 'sự nhượng bộ', example: 'Never make a concession without asking for something in return.', exampleVi: 'Đừng bao giờ nhượng bộ mà không đề nghị một điều kiện tương xứng lại.' },
        { en: 'mutually beneficial', ipa: '/ˈmjuː.tʃu.ə.li ˌben.əˈfɪʃ.əl/', vi: 'đôi bên cùng có lợi', example: 'We are looking for a mutually beneficial long-term partnership.', exampleVi: 'Chúng tôi đang tìm kiếm một quan hệ hợp tác dài hạn đôi bên cùng có lợi.' },
        { en: 'non-negotiable', ipa: '/ˌnɑːn.nɪˈɡoʊ.ʃə.bəl/', vi: 'không thể thương lượng (giới hạn cứng)', example: 'Data security standards are non-negotiable on our end.', exampleVi: 'Tiêu chuẩn bảo mật dữ liệu là điều không thể thương lượng về phía chúng tôi.' },
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'nhượng bộ nửa đường, dung hòa đôi bên', example: 'If you can extend the deadline by three days, we can meet you halfway on price.', exampleVi: 'Nếu bạn lùi hạn 3 ngày, chúng tôi có thể dung hòa một nửa về giá.' },
      ],
      patterns: [
        {
          en: 'If you’re able to [concession A], we could [concession B] in return.',
          vi: 'Nếu bên bạn có thể [nhượng bộ A], chúng tôi có thể [nhượng bộ B] tương ứng.',
          note: { vi: 'Quy tắc vàng: luôn gắn "If... then..." khi nhượng bộ.', en: 'Golden rule: always attach conditions with "If... then...".' },
        },
        {
          en: 'While [item X] is non-negotiable, we do have flexibility on [item Y].',
          vi: 'Dù [hạng mục X] không thể thương lượng, chúng tôi vẫn linh hoạt được ở [hạng mục Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'concession /kənˈseʃ.ən/',
          ipa: '/kənˈseʃ.ən/',
          tip: { vi: 'Nhấn âm hai SESH: kən-SESH-ən.', en: 'Stress SESH: kuhn-SESH-uhn.' },
          example: 'concession · beneficial · negotiable',
        },
      ],
      audioLines: [
        'Effective negotiation isn’t about winning an argument; it’s about finding a mutually beneficial deal.',
        'While our core quality standards are non-negotiable, we often have flexibility on delivery phases.',
        'Instead of giving away a free concession, frame it as a clear trade-off.',
        'If you can commit to a twelve-month term, we can waive the onboarding fee in return.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cấu trúc "If you can..., we can...".', en: 'Listen to the 4 lines, noting the conditional trade-off structure.' },
        { vi: 'Thu âm 1 câu đề xuất đánh đổi có điều kiện.', en: 'Record one conditional trade-off sentence.' },
      ],
      voicePromptEn: 'While our security standards are non-negotiable, if you can commit to a twelve-month term, we can waive the setup fee.',
      voicePromptVi: 'Dù tiêu chuẩn bảo mật không thể thương lượng, nếu bạn cam kết gói 12 tháng, chúng tôi có thể miễn phí thiết lập.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe đàm phán phạm vi & thời hạn dự án (Scope vs. Timeline)!', en: 'Day 2: Negotiating scope vs. timeline!' },
    },
    {
      dayNumber: 2,
      slug: 'w199-scope-timeline-negotiation',
      title: { vi: 'Nghe hiểu: Đàm phán phạm vi & Thời hạn dự án', en: 'Listening: Negotiating Scope vs. Timeline' },
      subtitle: { vi: 'phased rollout, prioritize, stretch goal, middle ground', en: 'Protect quality by proposing phased delivery' },
      goal: {
        vi: 'Nghe hiểu cách hai bên tìm điểm dung hòa khi khách hàng muốn thêm tính năng nhưng giữ nguyên ngày ra mắt.',
        en: 'Follow how two sides find middle ground when a client requests extra features without moving the launch date.',
      },
      intro: {
        vi: 'Khách hàng muốn thêm 3 tính năng mới nhưng vẫn muốn ra mắt vào thứ Sáu? Hãy nghe cách Elena đàm phán phương án triển khai theo giai đoạn (phased rollout).',
        en: 'Client wants three extra features by Friday? Listen to how Elena negotiates a phased rollout.',
      },
      vocab: [
        { en: 'phased rollout', ipa: '/feɪzd ˈroʊl.aʊt/', vi: 'triển khai theo từng giai đoạn', example: 'A phased rollout lets us launch on time without burning out the team.', exampleVi: 'Triển khai theo giai đoạn giúp ra mắt đúng hạn mà không vắt kiệt sức nhóm.' },
        { en: 'middle ground', ipa: '/ˈmɪd.əl ɡraʊnd/', vi: 'điểm dung hòa, phương án trung gian', example: 'Let us find a middle ground that protects both your launch date and quality.', exampleVi: 'Hãy tìm điểm dung hòa vừa bảo vệ ngày ra mắt vừa giữ chất lượng.' },
        { en: 'must-have', ipa: '/ˈmʌst.hæv/', vi: 'thứ bắt buộc phải có ngay', example: 'Which of these three items is a true must-have for Friday?', exampleVi: 'Trong ba hạng mục này, cái nào thực sự bắt buộc phải có vào thứ Sáu?' },
      ],
      patterns: [
        {
          en: 'To protect [launch date], would you be open to a phased rollout where we ship [must-have] first?',
          vi: 'Để bảo vệ [ngày ra mắt], bạn có cởi mở với phương án chia giai đoạn, giao [phần thiết yếu] trước không?',
        },
      ],
      pronunciation: [
        {
          sound: 'prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn âm hai OR: prai-OR-ə-taiz.', en: 'Stress OR: pry-OR-uh-tize.' },
          example: 'prioritize · phased rollout · middle ground',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'We really need the analytics dashboard, custom exports, and dark mode all live by Friday.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'I love the ambition, and I want Friday’s launch to succeed. Realistically, fitting all three in four days risks quality.' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Moving Friday isn’t an option—our press release is already scheduled.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'Understood. Here’s a middle ground: if we prioritize the analytics dashboard as Phase 1 for Friday, we can ship custom exports and dark mode in Phase 2 next Wednesday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the negotiation and answer the 3 questions.' },
      ],
      voicePromptEn: 'To protect Friday’s launch date, would you be open to a phased rollout where we ship the core dashboard first?',
      voicePromptVi: 'Để bảo vệ ngày ra mắt thứ Sáu, bạn có cởi mở với phương án chia giai đoạn, giao bảng điều khiển chính trước không?',
      nextDayTeaser: { vi: 'Ngày 3: Thăm dò nhu cầu ẩn sau yêu cầu cứng (Uncovering underlying interests)!', en: 'Day 3: Uncovering hidden interests behind rigid demands!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đàm phán và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w199d2-q1',
            question: { vi: 'Vì sao khách hàng không thể dời ngày ra mắt thứ Sáu?', en: 'Why can’t the client move Friday’s launch date?' },
            options: ['The CEO is on vacation', 'Their press release is already scheduled', 'The contract expires'],
            correctIndex: 1,
            explanation: { vi: 'Thông cáo báo chí đã được lên lịch sẵn.', en: 'Their press release is already scheduled.' },
          },
          {
            id: 'w199d2-q2',
            question: { vi: 'Elena đề xuất đưa gì vào Giai đoạn 1 (Phase 1)?', en: 'What does Elena propose for Phase 1 on Friday?' },
            options: ['Dark mode only', 'The analytics dashboard', 'Custom exports'],
            correctIndex: 1,
            explanation: { vi: 'Ưu tiên bảng điều khiển phân tích (analytics dashboard) cho thứ Sáu.', en: 'Prioritizing the analytics dashboard for Friday.' },
          },
          {
            id: 'w199d2-q3',
            question: { vi: 'Hai tính năng còn lại sẽ được giao khi nào?', en: 'When will the remaining two features ship?' },
            options: ['Next Wednesday', 'In two months', 'Never'],
            correctIndex: 0,
            explanation: { vi: 'Trong Giai đoạn 2 vào thứ Tư tuần sau.', en: 'In Phase 2 next Wednesday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w199-uncovering-interests',
      title: { vi: 'Đặt câu hỏi mở để tìm lợi ích cốt lõi', en: 'Asking Open Questions to Uncover Underlying Interests' },
      subtitle: { vi: 'what’s driving, help me understand, explore options, creative solution', en: 'Discover the real "why" behind a tough demand' },
      goal: {
        vi: 'Biết cách đặt câu hỏi thăm dò nhẹ nhàng để tìm ra lý do thật đằng sau một yêu cầu tưởng như bế tắc.',
        en: 'Ask non-threatening discovery questions to uncover the real need behind a rigid demand.',
      },
      intro: {
        vi: 'Khi đối tác khăng khăng đòi giảm 20% giá, có thể vấn đề không phải là tổng tiền mà là dòng tiền theo quý của họ. Đặt câu hỏi "Điều gì thúc đẩy yêu cầu này?" sẽ mở ra nhiều lối thoát.',
        en: 'When a partner insists on a 20% discount, the real issue might be quarterly cash flow, not total price. Discovery questions unlock creative deals.',
      },
      vocab: [
        { en: 'underlying interest', ipa: '/ˌʌn.dərˈlaɪ.ɪŋ ˈɪn.trəst/', vi: 'lợi ích / nhu cầu cốt lõi bên dưới', example: 'Once we understood their underlying interest, the deal became easy.', exampleVi: 'Khi hiểu được nhu cầu cốt lõi của họ, thỏa thuận trở nên dễ dàng.' },
        { en: 'cash flow', ipa: '/ˈkæʃ floʊ/', vi: 'dòng tiền', example: 'Splitting payments quarterly helped solve their cash flow concern.', exampleVi: 'Chia nhỏ thanh toán theo quý giúp giải quyết nỗi lo dòng tiền của họ.' },
        { en: 'deadlock', ipa: '/ˈded.lɑːk/', vi: 'thế bế tắc', example: 'Creative payment terms broke the deadlock in five minutes.', exampleVi: 'Điều khoản thanh toán linh hoạt đã phá vỡ thế bế tắc trong 5 phút.' },
      ],
      patterns: [
        {
          en: 'Help me understand what’s driving [request]—is it more about [option A] or [option B]?',
          vi: 'Giúp tôi hiểu điều gì thúc đẩy [yêu cầu] này—liệu nó liên quan nhiều hơn đến [lựa chọn A] hay [lựa chọn B]?',
        },
      ],
      pronunciation: [
        {
          sound: 'deadlock /ˈded.lɑːk/',
          ipa: '/ˈded.lɑːk/',
          tip: { vi: 'Nhấn âm đầu DED: DED-lok.', en: 'Stress DED: DED-lahk.' },
          example: 'deadlock · cash flow · creative',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Buyer', text: 'We simply can’t sign unless you knock twenty percent off the annual fee.' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Help me understand what’s driving that target—is it the total budget ceiling, or is it the upfront payment this quarter?' },
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Honestly, our Q2 budget is tight. We have plenty of room in Q3.' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'That helps a lot. If we keep the annual rate as is, could we split billing so seventy percent falls in Q3?' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Sam hỏi thăm dò để phá thế bế tắc mà không cần giảm giá.', en: 'Listen to how Sam breaks the deadlock without discounting the rate.' },
      ],
      voicePromptEn: 'Help me understand what is driving that target—is it the total budget or the upfront timing this quarter?',
      voicePromptVi: 'Giúp tôi hiểu điều gì thúc đẩy mục tiêu đó—là tổng ngân sách hay thời điểm thanh toán ngay quý này?',
      nextDayTeaser: { vi: 'Ngày 4: Chốt thỏa thuận bằng văn bản (Summarizing & Locking in Terms)!', en: 'Day 4: Summarizing and locking in agreement terms!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w199d3-q1',
            question: { vi: 'Nhu cầu thực sự đằng sau yêu cầu giảm giá 20% là gì?', en: 'What is the buyer’s real underlying issue?' },
            options: ['They dislike the product', 'Their Q2 budget is tight, though Q3 has room', 'They want a shorter contract'],
            correctIndex: 1,
            explanation: { vi: 'Ngân sách Q2 bị eo hẹp, trong khi Q3 lại dư dả hơn.', en: 'Their Q2 budget is tight, while Q3 has plenty of room.' },
          },
          {
            id: 'w199d3-q2',
            question: { vi: 'Sam đã đề xuất giải pháp gì?', en: 'What creative solution does Sam propose?' },
            options: ['Cut the price by 20%', 'Keep the annual rate and shift 70% of billing to Q3', 'Pause the service until Q3'],
            correctIndex: 1,
            explanation: { vi: 'Giữ nguyên giá năm nhưng chuyển 70% hóa đơn sang Q3.', en: 'Keep the annual rate and bill 70% in Q3.' },
          },
          {
            id: 'w199d3-q3',
            question: { vi: 'Vì sao giải pháp này là win-win?', en: 'Why is this a win-win?' },
            options: ['Both sides get what they need most', 'Nobody pays anything', 'It delays the project indefinitely'],
            correctIndex: 0,
            explanation: { vi: 'Bên bán giữ được giá trị hợp đồng, bên mua giải quyết được dòng tiền Q2.', en: 'The seller protects the annual rate and the buyer solves Q2 cash flow.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w199-locking-in-terms',
      title: { vi: 'Tóm tắt & Chốt điều khoản thỏa thuận', en: 'Summarizing & Locking In Agreed Terms' },
      subtitle: { vi: 'recap, put it in writing, mutual commitment, sign-off', en: 'Ensure zero ambiguity before ending a negotiation' },
      goal: {
        vi: 'Biết cách tóm tắt rõ ràng những gì hai bên đã thống nhất và xác nhận bước ký kết bằng văn bản.',
        en: 'Recap agreed terms clearly and confirm written follow-up so nothing unravels later.',
      },
      intro: {
        vi: 'Rất nhiều cuộc đàm phán tốt đẹp bị đổ bể sau đó chỉ vì hai bên nhớ nhầm chi tiết. Luôn chốt lại bằng một bản recap 30 giây trước khi rời phòng.',
        en: 'Many good deals unravel because both sides remember different details. Always close with a 30-second recap.',
      },
      vocab: [
        { en: 'put it in writing', ipa: '/pʊt ɪt ɪn ˈraɪ.tɪŋ/', vi: 'ghi thành văn bản rõ ràng', example: 'Let us put these updated terms in writing right after the call.', exampleVi: 'Hãy ghi các điều khoản mới này thành văn bản ngay sau cuộc gọi.' },
        { en: 'ambiguity', ipa: '/ˌæm.bɪˈɡjuː.ə.ti/', vi: 'sự mơ hồ, hiểu hai nghĩa', example: 'A quick recap removes any ambiguity about who owns what.', exampleVi: 'Tóm tắt nhanh giúp loại bỏ mọi sự mơ hồ về trách nhiệm mỗi bên.' },
      ],
      patterns: [
        {
          en: 'Just to recap what we’ve agreed on: [point 1], and in exchange [point 2]. Did I miss anything?',
          vi: 'Tóm tắt nhanh những gì hai bên đã thống nhất: [điểm 1], và đổi lại [điểm 2]. Tôi có sót ý nào không?',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity /ˌæm.bɪˈɡjuː.ə.ti/',
          ipa: '/ˌæm.bɪˈɡjuː.ə.ti/',
          tip: { vi: 'Nhấn âm GYOO: am-bi-GYOO-ə-ti.', en: 'Stress GYOO: am-bi-GYOO-uh-tee.' },
          example: 'ambiguity · recap · mutual',
        },
      ],
      audioLines: [
        'Before we wrap up, let me do a quick recap so we leave with zero ambiguity.',
        'We’ve agreed to keep the standard annual rate, while shifting seventy percent of the billing to Q3.',
        'In exchange, your team will sign the order form by Thursday at five p.m. so we can start onboarding Monday.',
        'I’ll put this in writing within the hour—did I miss anything?',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chốt thỏa thuận và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the closing recap and answer the 3 questions.' },
      ],
      voicePromptEn: 'Just to recap what we agreed on: we keep the annual rate, shift billing to Q3, and I will put it in writing today.',
      voicePromptVi: 'Tóm tắt nhanh điều đã thống nhất: giữ nguyên giá năm, chuyển thanh toán sang Q3, và hôm nay tôi sẽ gửi văn bản.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing giọng điệu hợp tác, tự tin khi đàm phán!', en: 'Day 5: Shadowing collaborative negotiation phrasing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn recap và chọn đáp án đúng.', en: 'Listen to the recap and choose the correct answers.' },
        items: [
          {
            id: 'w199d4-q1',
            question: { vi: 'Mục đích chính của đoạn recap cuối buổi là gì?', en: 'What is the main purpose of the closing recap?' },
            options: ['To introduce new demands', 'To remove any ambiguity about agreed terms', 'To delay the project'],
            correctIndex: 1,
            explanation: { vi: 'Để loại bỏ mọi sự mơ hồ về các điều khoản đã thống nhất.', en: 'To leave with zero ambiguity about agreed terms.' },
          },
          {
            id: 'w199d4-q2',
            question: { vi: 'Bên mua cam kết làm gì trước 5 giờ chiều thứ Năm?', en: 'What does the buyer commit to do by Thursday at 5 p.m.?' },
            options: ['Pay the full invoice', 'Sign the order form', 'Hire a new manager'],
            correctIndex: 1,
            explanation: { vi: 'Ký đơn đặt hàng (order form) trước 5 giờ chiều thứ Năm.', en: 'Sign the order form by Thursday at 5 p.m.' },
          },
          {
            id: 'w199d4-q3',
            question: { vi: 'Người nói sẽ làm gì trong vòng một giờ tới?', en: 'What will the speaker do within the hour?' },
            options: ['Put the agreement in writing', 'Cancel the onboarding', 'Call legal counsel'],
            correctIndex: 0,
            explanation: { vi: 'Gửi xác nhận bằng văn bản trong vòng một tiếng.', en: 'Put the agreement in writing within the hour.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w199-negotiation-shadowing',
      title: { vi: 'Shadowing: Ngữ điệu tự tin & Cởi mở khi thương lượng', en: 'Shadowing: Confident & Collaborative Negotiation' },
      subtitle: { vi: 'Nhấn mạnh điều kiện "If... in return"', en: 'Sound firm on boundaries yet open to solutions' },
      goal: {
        vi: 'Đọc đuổi trôi chảy các câu đề xuất đánh đổi với ngữ điệu bình thản, không cầu xin cũng không áp đặt.',
        en: 'Shadow conditional offers with calm authority—neither apologetic nor aggressive.',
      },
      intro: {
        vi: 'Cách bạn nói "Nếu bạn làm A, chúng tôi sẽ làm B" quyết định vị thế bình đẳng của bạn. Hãy luyện giọng chắc chắn và rõ ràng qua 4 câu sau.',
        en: 'Your delivery determines whether an offer sounds equal or desperate. Practice calm, balanced phrasing in these 4 lines.',
      },
      vocab: [
        { en: 'flexibility', ipa: '/ˌflek.səˈbɪl.ə.ti/', vi: 'sự linh hoạt', example: 'We have some flexibility on timing, though not on total headcount.', exampleVi: 'Chúng tôi có thể linh hoạt về thời gian, dù không đổi được tổng nhân sự.' },
      ],
      patterns: [
        {
          en: 'We do have flexibility on [X], provided we can lock in [Y].',
          vi: 'Chúng tôi có sự linh hoạt ở [X], miễn là chúng ta chốt được [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'flexibility /ˌflek.səˈbɪl.ə.ti/',
          ipa: '/ˌflek.səˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm BIL: flek-sə-BIL-ə-ti.', en: 'Stress BIL: flek-suh-BIL-uh-tee.' },
          example: 'flexibility · provided · exchange',
        },
      ],
      audioLines: [
        'Help me understand what’s driving your timeline so we can explore creative options.',
        'While our core security requirements are non-negotiable, we do have flexibility on rollout phases.',
        'If you can confirm the final specs by Wednesday, we can still hit your Friday launch.',
        'Just to recap, we’ll ship Phase 1 this week and put the Phase 2 schedule in writing today.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu đàm phán, giữ nhịp tự tin.', en: 'Listen and shadow the 4 negotiation lines with steady confidence.' },
      ],
      voicePromptEn: 'We do have flexibility on rollout phases, provided we can lock in the final specs by Wednesday.',
      voicePromptVi: 'Chúng tôi có sự linh hoạt về các giai đoạn triển khai, miễn là chốt được đặc tả cuối cùng trước thứ Tư.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ đàm phán win-win!', en: 'Day 6: Speed Drill on win-win trade-offs!' },
    },
    {
      dayNumber: 6,
      slug: 'w199-negotiation-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ đề xuất đánh đổi có điều kiện', en: 'Speed Drill: Rapid Win-Win Trade-Offs' },
      subtitle: { vi: '5 tình huống thương lượng thực tế', en: '5 timed negotiation prompts' },
      goal: {
        vi: 'Phản xạ trong 6 giây để đặt câu hỏi thăm dò, từ chối nhượng bộ một chiều và đề xuất phương án đôi bên cùng có lợi.',
        en: 'Respond in 6 seconds to probe interests, avoid one-sided concessions, and propose win-win deals.',
      },
      intro: {
        vi: 'Đừng bao giờ gật đầu đồng ý miễn phí trước một yêu cầu phát sinh! Hãy luyện phản xạ đưa ra điều kiện trao đổi tự nhiên.',
        en: 'Never give away a concession for free! Practice framing conditional trade-offs smoothly.',
      },
      vocab: [
        { en: 'in return', ipa: '/ɪn rɪˈtɜːrn/', vi: 'đổi lại', example: 'What can you offer in return if we expedite delivery?', exampleVi: 'Nếu chúng tôi giao gấp, bên bạn có thể đáp lại điều gì?' },
      ],
      patterns: [
        {
          en: 'We can accommodate [request] if you’re able to [condition] in return.',
          vi: 'Chúng tôi có thể đáp ứng [yêu cầu] nếu bên bạn có thể [điều kiện] đổi lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'accommodate /əˈkɑː.mə.deɪt/',
          ipa: '/əˈkɑː.mə.deɪt/',
          tip: { vi: 'Nhấn âm hai KAH: ə-KAH-mə-deit.', en: 'Stress KAH: uh-KAH-muh-date.' },
          example: 'accommodate · in return',
        },
      ],
      audioLines: [
        'If you can extend the contract to twelve months, we can lower the monthly rate.',
        'Let’s meet halfway on the delivery schedule.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian giới hạn.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'We can accommodate an earlier delivery if you are able to finalize the requirements today in return.',
      voicePromptVi: 'Chúng tôi có thể đáp ứng giao sớm hơn nếu đổi lại bạn chốt được yêu cầu ngay hôm nay.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đàm phán gia hạn hợp đồng với đối tác!', en: 'Day 7: Win-win vendor renewal role-play!' },
      speedDrill: [
        {
          id: 'w199-sd1',
          questionEn: 'A client asks for a 15% discount. Probe what is driving the request before saying yes or no.',
          questionVi: 'Khách xin giảm 15%. Hãy hỏi thăm dò lý do thật trước khi đồng ý hay từ chối.',
          responseSeconds: 6,
          modelAnswerEn: 'Help me understand what is driving that target—is it the annual total or this quarter’s cash flow?',
          hintVi: 'Dùng "Help me understand what is driving...".',
        },
        {
          id: 'w199-sd2',
          questionEn: 'Offer faster delivery ONLY if the client signs the approval today.',
          questionVi: 'Đề xuất giao hàng nhanh hơn CHỈ KHI khách ký duyệt ngay hôm nay.',
          responseSeconds: 6,
          modelAnswerEn: 'If you can sign off on the specs today, we can expedite delivery by Friday in return.',
          hintVi: 'Dùng "If you can..., we can... in return".',
        },
        {
          id: 'w199-sd3',
          questionEn: 'State that data privacy is non-negotiable, while pricing structure has flexibility.',
          questionVi: 'Nêu rõ bảo mật dữ liệu không thể thương lượng, nhưng cơ cấu giá thì linh hoạt được.',
          responseSeconds: 6,
          modelAnswerEn: 'While our data privacy standards are non-negotiable, we do have flexibility on the payment schedule.',
          hintVi: 'Dùng "non-negotiable" và "flexibility".',
        },
        {
          id: 'w199-sd4',
          questionEn: 'Propose a phased rollout when a stakeholder wants 4 big features in 1 week.',
          questionVi: 'Đề xuất chia giai đoạn khi sếp/khách muốn làm 4 tính năng lớn trong 1 tuần.',
          responseSeconds: 6,
          modelAnswerEn: 'To protect quality, let us find a middle ground with a phased rollout and ship the top two must-haves first.',
          hintVi: 'Dùng "middle ground" và "phased rollout".',
        },
        {
          id: 'w199-sd5',
          questionEn: 'Close a negotiation by recapping and offering to put it in writing.',
          questionVi: 'Kết thúc đàm phán bằng cách tóm tắt lại và đề nghị gửi văn bản.',
          responseSeconds: 6,
          modelAnswerEn: 'Just to recap, we agreed on a phased launch and quarterly billing—I will put that in writing this afternoon.',
          hintVi: 'Dùng "Just to recap" và "put that in writing".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w199-win-win-roleplay',
      title: { vi: 'Nhập vai: Đàm phán gói dịch vụ & Tiến độ triển khai', en: 'Role-Play: Negotiating a Win-Win Renewal' },
      subtitle: { vi: '6 lượt thương lượng cân bằng giá, phạm vi và thời hạn', en: '6-turn negotiation with Procurement Lead Claire' },
      goal: {
        vi: 'Thực hành trọn vẹn kỹ năng đàm phán B2: hỏi nhu cầu ẩn, giữ giới hạn cứng, đề xuất đánh đổi và chốt văn bản.',
        en: 'Execute a full B2 negotiation: probe interests, hold non-negotiables, propose trade-offs, and recap terms.',
      },
      intro: {
        vi: 'Trưởng phòng Mua hàng Claire muốn giảm 15% phí gia hạn và muốn thêm đào tạo miễn phí cho 50 nhân viên mới. Hãy thương lượng để cả hai bên cùng thắng!',
        en: 'Procurement Lead Claire wants a 15% renewal discount plus free training for 50 new hires. Negotiate a win-win agreement!',
      },
      vocab: [
        { en: 'value-add', ipa: '/ˈvæl.juː.æd/', vi: 'giá trị cộng thêm', example: 'Including two live workshops was a low-cost value-add that closed the deal.', exampleVi: 'Tặng kèm 2 buổi hướng dẫn trực tiếp là giá trị cộng thêm chi phí thấp giúp chốt đơn.' },
      ],
      patterns: [
        {
          en: 'Rather than discounting the core rate, we can include [value-add] if you commit to [term].',
          vi: 'Thay vì giảm giá gốc, chúng tôi có thể tặng kèm [giá trị cộng thêm] nếu bên bạn cam kết [điều khoản].',
        },
      ],
      pronunciation: [
        {
          sound: 'value-add /ˈvæl.juː.æd/',
          ipa: '/ˈvæl.juː.æd/',
          tip: { vi: 'Nhấn âm VAL: VAL-yoo-ad.', en: 'Stress VAL: VAL-yoo-ad.' },
          example: 'value-add · trade-off · commitment',
        },
      ],
      audioLines: [
        'Rather than cutting the base rate, let’s look at a multi-year value-add.',
        'If you commit to two years, we’ll include the training sessions at no extra charge.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đàm phán với Claire.', en: 'Complete the 6-turn negotiation with Claire.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'Rather than discounting the core rate, we can include two live training sessions if you commit to a two-year renewal.',
      voicePromptVi: 'Thay vì giảm giá gốc, chúng tôi có thể tặng kèm hai buổi đào tạo trực tiếp nếu bạn cam kết gia hạn hai năm.',
      nextDayTeaser: { vi: 'Tuần 200: Xử lý gián đoạn dịch vụ & Trễ hạn chuyên nghiệp!', en: 'Week 200: Handling Service Outages & Delays!' },
      rolePlay: {
        scenario: { vi: 'Đàm phán gia hạn hợp đồng năm với Trưởng phòng Mua hàng Claire.', en: 'Annual renewal negotiation with Procurement Lead Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Account Director',
        lines: [
          { speaker: 'partner', en: 'We’re ready to renew, but finance is asking for a fifteen percent discount plus free onboarding for fifty new hires.', vi: 'Chúng tôi sẵn sàng gia hạn, nhưng bên tài chính yêu cầu giảm 15% kèm đào tạo miễn phí cho 50 nhân sự mới.' },
          { speaker: 'learner', en: 'I’m glad you’re renewing! Help me understand what’s driving the fifteen percent target—is it cutting total spend or keeping this year’s cash outlay flat?', vi: 'Rất vui vì bên bạn tiếp tục gia hạn! Giúp tôi hiểu điều gì thúc đẩy mức giảm 15%—là cắt tổng chi phí hay giữ mức chi năm nay không tăng?', hint: { vi: 'Đặt câu hỏi thăm dò lợi ích cốt lõi trước.', en: 'Ask a discovery question before responding to price.' } },
          { speaker: 'partner', en: 'Honestly, our headcount grew, so finance doesn’t want the annual bill to jump above last year’s number.', vi: 'Thật ra nhân sự tăng nên bên tài chính không muốn hóa đơn năm nay vượt quá con số năm ngoái.' },
          { speaker: 'learner', en: 'That makes total sense. While a straight fifteen percent cut isn’t feasible, we can meet halfway: if you commit to a two-year renewal, we’ll lock in last year’s rate and include two live group trainings at no extra cost.', vi: 'Rất dễ hiểu. Dù giảm thẳng 15% không khả thi, chúng ta có thể dung hòa: nếu bạn cam kết gia hạn 2 năm, tôi sẽ giữ nguyên giá năm ngoái và tặng kèm 2 buổi đào tạo nhóm miễn phí.', hint: { vi: 'Đề xuất đánh đổi "If you commit..., we will...".', en: 'Offer a conditional trade-off.' } },
          { speaker: 'partner', en: 'Locking last year’s rate on a two-year term actually works well for finance. Can we split the training into one session this month and one next quarter?', vi: 'Giữ nguyên giá năm ngoái cho gói 2 năm rất hợp ý bên tài chính. Mình chia đào tạo thành 1 buổi tháng này và 1 buổi quý sau được không?' },
          { speaker: 'learner', en: 'Deal! Just to recap: two-year renewal at last year’s rate, plus two split training sessions. I’ll put that in writing right after this call.', vi: 'Chốt nhé! Tóm tắt lại: gia hạn 2 năm giữ giá cũ, kèm 2 buổi đào tạo chia theo đợt. Tôi sẽ gửi văn bản ngay sau cuộc gọi này.', hint: { vi: 'Tóm tắt lại điều khoản và cam kết gửi văn bản.', en: 'Recap terms and commit to putting it in writing.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w199-c1', label: { vi: 'Thăm dò lợi ích ẩn', en: 'Interest Discovery' }, description: { vi: 'Đặt câu hỏi mở tìm hiểu lý do thật trước khi trả giá.', en: 'Uses open questions to uncover underlying budget/timing needs.' }, maxPoints: 5 },
        { id: 'w199-c2', label: { vi: 'Đề xuất đánh đổi có điều kiện', en: 'Conditional Trade-offs' }, description: { vi: 'Luôn gắn "If... then..." khi nhượng bộ.', en: 'Frames concessions conditionally using "If... then...".' }, maxPoints: 5 },
        { id: 'w199-c3', label: { vi: 'Giữ giới hạn cứng khéo léo', en: 'Boundary Clarity' }, description: { vi: 'Từ chối điểm không khả thi mà vẫn giữ không khí hợp tác.', en: 'Holds non-negotiables while staying collaborative.' }, maxPoints: 5 },
        { id: 'w199-c4', label: { vi: 'Tóm tắt & chốt văn bản', en: 'Clear Recap & Close' }, description: { vi: 'Nhắc lại đầy đủ điều khoản và xác nhận gửi văn bản.', en: 'Summarizes agreed points and confirms written follow-up.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_200 = buildWeekLessons({
  weekNumber: 200,
  level: 'Level B1→B2',
  weekTitleVi: 'Xử lý gián đoạn dịch vụ & Trễ hạn',
  weekTitleEn: 'Handling Service Outages & Delays',
  days: [
    {
      dayNumber: 1,
      slug: 'w200-outage-communication-core',
      title: { vi: 'Thông báo sự cố & Trễ hạn minh bạch, kịp thời', en: 'Communicating Outages & Delays Transparently' },
      subtitle: { vi: 'service disruption, ETA, workaround, proactive update, mitigate', en: 'Deliver bad news early with clarity and ownership' },
      goal: {
        vi: 'Biết cách thông báo sự cố gián đoạn dịch vụ hoặc trễ hạn một cách chủ động, minh bạch, kèm giải pháp tạm thời (workaround) và thời gian dự kiến (ETA).',
        en: 'Communicate outages and delays proactively with clear impact, workarounds, and realistic ETAs.',
      },
      intro: {
        vi: 'Khách hàng ghét sự im lặng hơn cả sự cố. Khi hệ thống sập hoặc giao hàng trễ, một thông báo sớm, rõ phạm vi ảnh hưởng và có giải pháp tạm thời sẽ giữ được uy tín của bạn.',
        en: 'Clients hate silence more than outages. A proactive update with clear scope, a workaround, and an honest ETA protects trust.',
      },
      vocab: [
        { en: 'service disruption', ipa: '/ˈsɜːr.vɪs dɪsˈrʌp.ʃən/', vi: 'sự gián đoạn dịch vụ', example: 'We are currently investigating a service disruption affecting logins.', exampleVi: 'Chúng tôi đang điều tra sự cố gián đoạn dịch vụ ảnh hưởng đến đăng nhập.' },
        { en: 'ETA (estimated time of arrival)', ipa: '/ˌiː.tiːˈeɪ/', vi: 'thời gian dự kiến hoàn thành / khắc phục', example: 'Our current ETA for full restoration is two p.m. EST.', exampleVi: 'Thời gian dự kiến khôi phục hoàn toàn hiện là 2 giờ chiều EST.' },
        { en: 'workaround', ipa: '/ˈwɜːrk.ə.raʊnd/', vi: 'giải pháp tạm thời (lách qua lỗi)', example: 'In the meantime, you can use the CSV export as a workaround.', exampleVi: 'Trong lúc chờ đợi, bạn có thể dùng tính năng xuất CSV như giải pháp tạm thời.' },
        { en: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', vi: 'giảm thiểu (tác động/rủi ro)', example: 'We rerouted traffic to mitigate the impact on European users.', exampleVi: 'Chúng tôi đã chuyển hướng lưu lượng để giảm thiểu tác động lên người dùng châu Âu.' },
        { en: 'proactive update', ipa: '/proʊˈæk.tɪv ˈʌp.deɪt/', vi: 'cập nhật chủ động (trước khi bị hỏi)', example: 'Sending a proactive update every hour kept support tickets down.', exampleVi: 'Gửi cập nhật chủ động mỗi giờ giúp giảm hẳn số phiếu hỗ trợ.' },
      ],
      patterns: [
        {
          en: 'We’re currently experiencing [disruption] affecting [scope]; our current ETA for resolution is [time].',
          vi: 'Hiện chúng tôi đang gặp [sự cố] ảnh hưởng đến [phạm vi]; thời gian dự kiến khắc phục là [giờ].',
          note: { vi: 'Luôn nêu rõ phạm vi ảnh hưởng để người không bị ảnh hưởng yên tâm.', en: 'Always specify scope so unaffected users stay calm.' },
        },
        {
          en: 'In the meantime, here is a quick workaround to mitigate the delay: [steps].',
          vi: 'Trong lúc chờ đợi, đây là giải pháp tạm thời để giảm thiểu chậm trễ: [các bước].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt.ɪ.ɡeɪt/',
          ipa: '/ˈmɪt.ɪ.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu MIT: MIT-ə-geit.', en: 'Stress MIT: MIT-uh-gate.' },
          example: 'mitigate · disruption · workaround',
        },
      ],
      audioLines: [
        'We are currently experiencing an intermittent service disruption affecting PDF exports.',
        'Our engineering team is actively mitigating the issue, and our current ETA for full resolution is three p.m.',
        'In the meantime, you can use the direct share link as a workaround.',
        'We will send a proactive update at two p.m., even if the status hasn’t changed.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu thông báo sự cố chuẩn chuyên nghiệp.', en: 'Listen to the 4 incident update lines.' },
        { vi: 'Thu âm 1 thông báo gồm: phạm vi + ETA + giải pháp tạm thời.', en: 'Record an update covering scope + ETA + workaround.' },
      ],
      voicePromptEn: 'We are experiencing a brief disruption on PDF exports; our ETA is three p.m., and you can use the share link as a workaround.',
      voicePromptVi: 'Chúng tôi đang gặp gián đoạn nhẹ ở tính năng xuất PDF; dự kiến khắc phục lúc 3 giờ chiều, và bạn có thể dùng link chia sẻ làm giải pháp tạm thời.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe báo cáo trễ hạn dự án với khách hàng (Flagging delays early)!', en: 'Day 2: Flagging a project delay early!' },
    },
    {
      dayNumber: 2,
      slug: 'w200-flagging-delays-early',
      title: { vi: 'Nghe hiểu: Báo trễ hạn sớm & Đề xuất phương án bù', en: 'Listening: Flagging a Delay Early with Options' },
      subtitle: { vi: 'push back, contingency plan, buffer, revised timeline', en: 'Bring bad news early—alongside realistic recovery options' },
      goal: {
        vi: 'Nghe hiểu cách một quản lý dự án báo trước nguy cơ trễ hạn kèm 2 phương án xử lý rõ ràng.',
        en: 'Understand how a PM flags an upcoming delay early and presents two clear recovery options.',
      },
      intro: {
        vi: 'Báo trễ hạn vào phút chót là thảm họa, nhưng báo trước 3 ngày kèm phương án dự phòng là dấu hiệu của người làm việc chuyên nghiệp. Hãy nghe cuộc trao đổi giữa Minh và Sarah.',
        en: 'Reporting a delay at the last minute breaks trust; flagging it three days early with a contingency plan shows professionalism.',
      },
      vocab: [
        { en: 'contingency plan', ipa: '/kənˈtɪn.dʒən.si plæn/', vi: 'kế hoạch dự phòng', example: 'We activated our contingency plan when the supplier missed shipment.', exampleVi: 'Chúng tôi đã kích hoạt kế hoạch dự phòng khi nhà cung cấp giao trễ.' },
        { en: 'revised timeline', ipa: '/rɪˈvaɪzd ˈtaɪm.laɪn/', vi: 'lịch trình điều chỉnh lại', example: 'Here is a revised timeline with a two-day buffer built in.', exampleVi: 'Đây là lịch trình điều chỉnh có dự trù thêm 2 ngày đệm.' },
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'bắt kịp lại tiến độ', example: 'Adding a second reviewer will help us catch up by Thursday.', exampleVi: 'Thêm một người duyệt thứ hai sẽ giúp chúng ta kịp tiến độ vào thứ Năm.' },
      ],
      patterns: [
        {
          en: 'I’m flagging this early so we have room to adjust: we’re tracking about [time] behind on [task].',
          vi: 'Tôi báo sớm việc này để mình còn dư địa điều chỉnh: chúng ta đang chậm khoảng [thời gian] ở [hạng mục].',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/',
          ipa: '/kənˈtɪn.dʒən.si/',
          tip: { vi: 'Nhấn âm hai TIN: kən-TIN-jən-si.', en: 'Stress TIN: kuhn-TIN-juhn-see.' },
          example: 'contingency · revised · buffer',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'Sarah, I wanted to flag a potential delay early while we still have options. The third-party API audit is taking longer than expected, so we’re tracking two days behind.' },
        { speaker: 'B', speakerLabel: 'Sarah', text: 'Thanks for the heads-up. Does that push our Monday launch?' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'Not necessarily. Option A is to run QA over the weekend to catch up by Monday. Option B is a revised timeline launching Wednesday with a full safety buffer.' },
        { speaker: 'B', speakerLabel: 'Sarah', text: 'Let’s go with Option B—I’d rather have a clean Wednesday launch than rush QA.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'I am flagging this early while we still have options: we are tracking two days behind, so here is a revised timeline.',
      voicePromptVi: 'Tôi báo sớm việc này khi mình vẫn còn lựa chọn: tiến độ đang chậm hai ngày, nên đây là lịch trình điều chỉnh.',
      nextDayTeaser: { vi: 'Ngày 3: Điều phối cuộc gọi khẩn cấp khi hệ thống đang sập (Incident Bridge)!', en: 'Day 3: Running a live incident bridge call!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w200d2-q1',
            question: { vi: 'Nguyên nhân gây chậm tiến độ là gì?', en: 'What is causing the potential delay?' },
            options: ['A server outage', 'The third-party API audit is taking longer than expected', 'A team member resigned'],
            correctIndex: 1,
            explanation: { vi: 'Khâu kiểm toán API bên thứ ba mất nhiều thời gian hơn dự kiến.', en: 'The third-party API audit is taking longer than expected.' },
          },
          {
            id: 'w200d2-q2',
            question: { vi: 'Phương án B Minh đưa ra là gì?', en: 'What is Option B that Minh proposes?' },
            options: ['Skip QA completely', 'Launch Wednesday with a full safety buffer', 'Cancel the feature'],
            correctIndex: 1,
            explanation: { vi: 'Lịch trình điều chỉnh ra mắt vào thứ Tư với đầy đủ thời gian đệm an toàn.', en: 'A revised timeline launching Wednesday with a full safety buffer.' },
          },
          {
            id: 'w200d2-q3',
            question: { vi: 'Sarah chọn phương án nào?', en: 'Which option does Sarah choose?' },
            options: ['Option A (Monday)', 'Option B (Wednesday)', 'Neither'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy chọn Phương án B để không phải làm QA vội vàng.', en: 'Option B, preferring a clean launch over rushed QA.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w200-incident-bridge-call',
      title: { vi: 'Điều phối cuộc gọi khẩn cấp khi xảy ra sự cố', en: 'Coordinating a Live Incident Bridge Call' },
      subtitle: { vi: 'incident commander, status check, rollback, all-hands-on-deck', en: 'Keep emergency calls structured and calm' },
      goal: {
        vi: 'Nghe hiểu cách điều phối một cuộc họp khẩn cấp (incident bridge): phân vai rõ ràng, cập nhật ngắn gọn và ra quyết định rollback.',
        en: 'Understand how an incident commander runs a live bridge: clear roles, tight status checks, and rollback calls.',
      },
      intro: {
        vi: 'Khi hệ thống gặp sự cố nghiêm trọng, 15 người cùng nói trên một cuộc gọi sẽ gây hỗn loạn. Hãy nghe cách người điều phối (Incident Commander) giữ trật tự và ra quyết định.',
        en: 'When production goes down, 15 people talking at once creates chaos. Listen to how an Incident Commander keeps the bridge focused.',
      },
      vocab: [
        { en: 'rollback', ipa: '/ˈroʊl.bæk/', vi: 'quay lui về phiên bản ổn định trước đó', example: 'Let us initiate a rollback to yesterday’s stable release.', exampleVi: 'Hãy thực hiện quay lui về bản phát hành ổn định hôm qua.' },
        { en: 'all-clear', ipa: '/ˌɔːlˈklɪr/', vi: 'thông báo an toàn / sự cố đã chấm dứt', example: 'We will send the all-clear once error rates stay flat for twenty minutes.', exampleVi: 'Chúng tôi sẽ báo an toàn khi tỷ lệ lỗi giữ ổn định trong 20 phút.' },
      ],
      patterns: [
        {
          en: 'To stop the user impact immediately, let’s [rollback] first and investigate in parallel.',
          vi: 'Để chặn ngay ảnh hưởng tới người dùng, hãy [quay lui phiên bản] trước rồi điều tra song song.',
        },
      ],
      pronunciation: [
        {
          sound: 'rollback /ˈroʊl.bæk/',
          ipa: '/ˈroʊl.bæk/',
          tip: { vi: 'Nhấn âm đầu ROLL: ROUL-bak.', en: 'Stress ROLL: ROHL-bak.' },
          example: 'rollback · all-clear · parallel',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Commander', text: 'Quick status check: error rates spiked right after the eleven a.m. deploy. Do we have a fast fix, or should we initiate a rollback?' },
        { speaker: 'B', speakerLabel: 'Engineer', text: 'We’re still hunting the exact bug, so a fix could take forty minutes.' },
        { speaker: 'A', speakerLabel: 'Commander', text: 'Let’s not keep users waiting. Initiate the rollback right now, and communications will post a status update in five minutes.' },
        { speaker: 'B', speakerLabel: 'Engineer', text: 'Copy that—rolling back now, and I’ll confirm once metrics return to normal for the all-clear.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn điều phối sự cố và trả lời 3 câu hỏi.', en: 'Listen to the incident bridge clip and answer the 3 questions.' },
      ],
      voicePromptEn: 'Rather than waiting forty minutes for a patch, let us initiate a rollback immediately and update the status page.',
      voicePromptVi: 'Thay vì đợi 40 phút cho bản vá, hãy quay lui phiên bản ngay lập tức và cập nhật trang trạng thái.',
      nextDayTeaser: { vi: 'Ngày 4: Thông báo khôi phục hoàn toàn & Xin lỗi chuyên nghiệp!', en: 'Day 4: Sending the all-clear and sincere recovery note!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi sự cố và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w200d3-q1',
            question: { vi: 'Sự cố bắt đầu xảy ra vào lúc nào?', en: 'When did the error rates spike?' },
            options: ['Midnight', 'Right after the 11 a.m. deploy', 'During weekend maintenance'],
            correctIndex: 1,
            explanation: { vi: 'Ngay sau đợt triển khai lúc 11 giờ sáng.', en: 'Right after the eleven a.m. deploy.' },
          },
          {
            id: 'w200d3-q2',
            question: { vi: 'Tại sao người điều phối chọn rollback thay vì đợi sửa lỗi?', en: 'Why does the commander choose a rollback?' },
            options: ['Finding a fix could take 40 minutes', 'The engineer went to lunch', 'Rollback is free'],
            correctIndex: 0,
            explanation: { vi: 'Tìm bản vá có thể mất tới 40 phút nên quay lui để không bắt người dùng chờ.', en: 'A fix could take forty minutes, so they rollback to stop user impact.' },
          },
          {
            id: 'w200d3-q3',
            question: { vi: 'Khi nào kỹ sư sẽ báo lại?', en: 'When will the engineer confirm the all-clear?' },
            options: ['Tomorrow morning', 'Once metrics return to normal', 'After lunch'],
            correctIndex: 1,
            explanation: { vi: 'Ngay khi các chỉ số trở lại bình thường.', en: 'Once metrics return to normal.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w200-recovery-all-clear',
      title: { vi: 'Thông báo khôi phục hoàn toàn & Bù đắp hậu sự cố', en: 'Issuing the All-Clear & Recovery Follow-Up' },
      subtitle: { vi: 'full restoration, monitor closely, SLA credit, accountability', en: 'Close the loop with clarity and accountability' },
      goal: {
        vi: 'Biết cách viết hoặc nói thông báo khôi phục dịch vụ (all-clear) ngắn gọn, nhận trách nhiệm và nêu rõ bước theo dõi tiếp theo.',
        en: 'Deliver a crisp all-clear update that confirms stability, owns the impact, and states next steps.',
      },
      intro: {
        vi: 'Khi dịch vụ chạy lại bình thường, đừng chỉ nói "It’s fixed". Hãy xác nhận thời gian gián đoạn, cam kết đang theo dõi sát và nêu rõ chính sách hỗ trợ (nếu có).',
        en: 'Once service recovers, do not just say "It’s fixed." Confirm the outage window, ongoing monitoring, and next steps.',
      },
      vocab: [
        { en: 'full restoration', ipa: '/fʊl ˌres.təˈreɪ.ʃən/', vi: 'sự khôi phục hoàn toàn', example: 'We have confirmed full restoration across all regions.', exampleVi: 'Chúng tôi đã xác nhận khôi phục hoàn toàn trên mọi khu vực.' },
        { en: 'accountability', ipa: '/əˌkaʊn.təˈbɪl.ə.ti/', vi: 'trách nhiệm giải trình / nhận trách nhiệm', example: 'Taking clear accountability builds more trust than making excuses.', exampleVi: 'Nhận trách nhiệm rõ ràng tạo niềm tin tốt hơn là viện cớ.' },
      ],
      patterns: [
        {
          en: 'Services are now fully restored as of [time], and we will continue monitoring closely over the next [window].',
          vi: 'Dịch vụ đã được khôi phục hoàn toàn từ [giờ], và chúng tôi sẽ tiếp tục theo dõi sát trong [khoảng thời gian] tới.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.təˈbɪl.ə.ti/',
          ipa: '/əˌkaʊn.təˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm BIL: ə-kaun-tə-BIL-ə-ti.', en: 'Stress BIL: uh-koun-tuh-BIL-uh-tee.' },
          example: 'accountability · restoration · monitor',
        },
      ],
      audioLines: [
        'We are pleased to confirm full restoration of checkout services as of two-fifteen p.m.',
        'Total downtime lasted thirty-five minutes, and we take full accountability for the disruption.',
        'Our team will continue monitoring error rates closely over the next twenty-four hours.',
        'Affected enterprise accounts will automatically receive an SLA credit on next month’s invoice.',
      ],
      missionSteps: [
        { vi: 'Nghe thông báo all-clear và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the all-clear update and answer the 3 questions.' },
      ],
      voicePromptEn: 'Services are fully restored as of two-fifteen p.m., and we will continue monitoring closely over the next twenty-four hours.',
      voicePromptVi: 'Dịch vụ đã khôi phục hoàn toàn lúc 2:15 chiều, và chúng tôi sẽ tiếp tục theo dõi sát trong 24 giờ tới.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing bản tin cập nhật sự cố mạch lạc!', en: 'Day 5: Shadowing a crisp outage update!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thông báo và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w200d4-q1',
            question: { vi: 'Tổng thời gian gián đoạn kéo dài bao lâu?', en: 'How long did total downtime last?' },
            options: ['15 minutes', '35 minutes', '2 hours'],
            correctIndex: 1,
            explanation: { vi: 'Tổng thời gian gián đoạn là 35 phút.', en: 'Thirty-five minutes.' },
          },
          {
            id: 'w200d4-q2',
            question: { vi: 'Nhóm kỹ thuật sẽ làm gì trong 24 giờ tới?', en: 'What will the team do over the next 24 hours?' },
            options: ['Shut down the server', 'Monitor error rates closely', 'Release a major redesign'],
            correctIndex: 1,
            explanation: { vi: 'Tiếp tục theo dõi sát tỷ lệ lỗi.', en: 'Monitor error rates closely.' },
          },
          {
            id: 'w200d4-q3',
            question: { vi: 'Khách hàng doanh nghiệp bị ảnh hưởng sẽ nhận được gì?', en: 'What will affected enterprise accounts receive?' },
            options: ['An SLA credit on next month’s invoice', 'A free laptop', 'A phone call from the CEO'],
            correctIndex: 0,
            explanation: { vi: 'Tự động nhận khoản khấu trừ cam kết chất lượng (SLA credit) vào hóa đơn tháng sau.', en: 'An automatic SLA credit on next month’s invoice.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w200-outage-shadowing',
      title: { vi: 'Shadowing: Cập nhật sự cố ngắn gọn, đáng tin cậy', en: 'Shadowing: Crisp & Trustworthy Outage Updates' },
      subtitle: { vi: 'Phát âm rõ mốc giờ, con số và giải pháp', en: 'Articulate ETAs, scope, and workarounds clearly' },
      goal: {
        vi: 'Nói trôi chảy bản cập nhật sự cố gồm đầy đủ 4 phần: sự cố, ETA, giải pháp tạm thời và lịch cập nhật tiếp theo.',
        en: 'Shadow a complete 4-part outage update covering scope, ETA, workaround, and next check-in.',
      },
      intro: {
        vi: 'Trong thông báo sự cố, người nghe chú ý nhất vào con số giờ giấc và giải pháp tạm thời. Hãy nhấn rõ các từ này khi đọc đuổi.',
        en: 'During outages, listeners lock onto timestamps and workarounds. Stress those clearly as you shadow.',
      },
      vocab: [
        { en: 'intermittent', ipa: '/ˌɪn.tərˈmɪt.ənt/', vi: 'chập chờn, lúc được lúc không', example: 'Users reported intermittent timeouts on the mobile app.', exampleVi: 'Người dùng báo lỗi quá thời gian chập chờn trên ứng dụng di động.' },
      ],
      patterns: [
        {
          en: 'We are seeing intermittent [issue]; our next update will go out by [time].',
          vi: 'Chúng tôi đang ghi nhận [lỗi] chập chờn; bản cập nhật tiếp theo sẽ gửi trước [giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'intermittent /ˌɪn.tərˈmɪt.ənt/',
          ipa: '/ˌɪn.tərˈmɪt.ənt/',
          tip: { vi: 'Nhấn âm ba MIT: in-tər-MIT-ənt.', en: 'Stress MIT: in-ter-MIT-uhnt.' },
          example: 'intermittent · workaround · restoration',
        },
      ],
      audioLines: [
        'We are currently seeing intermittent delays on automated report exports.',
        'Our engineering team has isolated the bottleneck, and our ETA for full restoration is four p.m.',
        'In the meantime, you can download raw CSV files as a workaround.',
        'I will send our next proactive update in sixty minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi theo 4 câu cập nhật sự cố.', en: 'Listen and shadow the 4 outage update lines.' },
      ],
      voicePromptEn: 'Our engineering team has isolated the bottleneck, and our current ETA for full restoration is four p.m.',
      voicePromptVi: 'Nhóm kỹ thuật đã cô lập được điểm nghẽn, và thời gian dự kiến khôi phục hoàn toàn là 4 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý câu hỏi gấp khi dịch vụ gián đoạn!', en: 'Day 6: Speed Drill on outage & delay updates!' },
    },
    {
      dayNumber: 6,
      slug: 'w200-outage-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ báo trễ & Cập nhật sự cố', en: 'Speed Drill: Rapid Outage & Delay Communication' },
      subtitle: { vi: '5 tình huống khẩn cấp cần trả lời trong 6 giây', en: '5 urgent update prompts' },
      goal: {
        vi: 'Phản xạ nhanh để báo trễ hạn sớm, đưa giải pháp tạm thời, đề nghị rollback và thông báo khôi phục.',
        en: 'Respond swiftly to flag delays early, offer workarounds, call rollbacks, and issue all-clears.',
      },
      intro: {
        vi: 'Khi sự cố nổ ra, không ai có thời gian soạn văn bản dài dòng. Hãy luyện phản xạ nói trúng trọng tâm trong 6 giây!',
        en: 'During live incidents, clarity beats length. Drill crisp 6-second updates now!',
      },
      vocab: [
        { en: 'status page', ipa: '/ˈsteɪ.təs peɪdʒ/', vi: 'trang cập nhật trạng thái hệ thống', example: 'Please check our status page for real-time updates.', exampleVi: 'Vui lòng xem trang trạng thái của chúng tôi để cập nhật theo thời gian thực.' },
      ],
      patterns: [
        {
          en: 'We are tracking [time] behind, so here is our contingency plan: [plan].',
          vi: 'Chúng tôi đang chậm [thời gian], nên đây là kế hoạch dự phòng của chúng tôi: [kế hoạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'status /ˈsteɪ.təs/',
          ipa: '/ˈsteɪ.təs/',
          tip: { vi: 'Giọng Mỹ đọc STAY-təs (nhấn âm đầu).', en: 'US English: STAY-tuhs.' },
          example: 'status page · rollback · ETA',
        },
      ],
      audioLines: [
        'Our current ETA is two p.m., and we’ll update the status page hourly.',
        'I’m flagging this delay early so we can pick the best option.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'We are tracking one day behind on the audit, so I am flagging this early with two recovery options.',
      voicePromptVi: 'Chúng tôi đang chậm một ngày ở khâu kiểm toán, nên tôi báo sớm kèm hai phương án xử lý.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai báo sự cố gián đoạn & chốt phương án cho khách hàng!', en: 'Day 7: Outage & delay briefing role-play!' },
      speedDrill: [
        {
          id: 'w200-sd1',
          questionEn: 'Report an active login disruption with an ETA of 3 p.m.',
          questionVi: 'Thông báo sự cố đăng nhập đang diễn ra với ETA là 3 giờ chiều.',
          responseSeconds: 6,
          modelAnswerEn: 'We are currently experiencing a service disruption affecting logins, and our ETA for full restoration is three p.m.',
          hintVi: 'Dùng "service disruption" và "ETA".',
        },
        {
          id: 'w200-sd2',
          questionEn: 'Offer a workaround while PDF exports are down.',
          questionVi: 'Đưa ra giải pháp tạm thời khi tính năng xuất PDF đang lỗi.',
          responseSeconds: 6,
          modelAnswerEn: 'In the meantime, you can use the raw CSV export as a workaround to mitigate the delay.',
          hintVi: 'Dùng "workaround" và "mitigate".',
        },
        {
          id: 'w200-sd3',
          questionEn: 'Flag a 2-day project delay early to your manager.',
          questionVi: 'Báo trước cho quản lý về nguy cơ trễ dự án 2 ngày.',
          responseSeconds: 6,
          modelAnswerEn: 'I am flagging this early while we still have room to adjust: we are tracking two days behind on the vendor audit.',
          hintVi: 'Dùng "flagging this early" và "tracking two days behind".',
        },
        {
          id: 'w200-sd4',
          questionEn: 'Decide to roll back a buggy release on an emergency call.',
          questionVi: 'Ra quyết định quay lui phiên bản lỗi trong cuộc gọi khẩn.',
          responseSeconds: 5,
          modelAnswerEn: 'To stop user impact immediately, let us initiate a rollback to yesterday’s stable release.',
          hintVi: 'Dùng "initiate a rollback".',
        },
        {
          id: 'w200-sd5',
          questionEn: 'Send a brief all-clear confirming 24-hour monitoring.',
          questionVi: 'Thông báo khôi phục hoàn toàn và cam kết theo dõi 24 giờ.',
          responseSeconds: 6,
          modelAnswerEn: 'Services are fully restored as of two p.m., and we will monitor closely over the next twenty-four hours.',
          hintVi: 'Dùng "fully restored" và "monitor closely".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w200-outage-roleplay',
      title: { vi: 'Nhập vai: Cập nhật sự cố & Điều chỉnh lịch giao hàng', en: 'Role-Play: Briefing a Client on an Outage & Delay' },
      subtitle: { vi: '6 lượt trao đổi giữ vững niềm tin khách hàng', en: '6-turn client briefing with Operations VP Taylor' },
      goal: {
        vi: 'Trình bày rõ ràng sự cố, cung cấp workaround, đưa ra ETA thực tế và cam kết cập nhật chủ động.',
        en: 'Brief a senior client on an outage, provide a workaround, give a realistic ETA, and commit to proactive updates.',
      },
      intro: {
        vi: 'Phó Chủ tịch Vận hành Taylor gọi hỏi vì sao hệ thống đồng bộ đơn hàng bị chậm 2 tiếng. Hãy giải thích minh bạch, đưa giải pháp tạm thời và chốt giờ cập nhật tiếp theo.',
        en: 'Operations VP Taylor is calling about a 2-hour delay in order syncing. Be transparent, offer a workaround, and lock in the next update.',
      },
      vocab: [
        { en: 'backlog', ipa: '/ˈbæk.lɑːɡ/', vi: 'lượng việc / đơn hàng tồn đọng', example: 'Once sync resumes, we will clear the two-hour backlog in twenty minutes.', exampleVi: 'Khi đồng bộ chạy lại, chúng tôi sẽ xử lý hết lượng tồn đọng 2 tiếng trong 20 phút.' },
      ],
      patterns: [
        {
          en: 'Once we restore the queue, clearing the backlog should take roughly [duration].',
          vi: 'Ngay khi khôi phục hàng đợi, việc xử lý hết lượng tồn đọng sẽ mất khoảng [thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'backlog /ˈbæk.lɑːɡ/',
          ipa: '/ˈbæk.lɑːɡ/',
          tip: { vi: 'Nhấn âm đầu BACK: BAK-log.', en: 'Stress BACK: BAK-lahg.' },
          example: 'backlog · workaround · ETA',
        },
      ],
      audioLines: [
        'We have a workaround ready so your warehouse isn’t blocked.',
        'Once restored, clearing the backlog will take twenty minutes.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại cập nhật sự cố với Taylor.', en: 'Complete the 6-turn outage briefing with Taylor.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'We have a manual CSV workaround ready so your warehouse isn’t blocked, and our ETA for full sync is four p.m.',
      voicePromptVi: 'Chúng tôi đã có giải pháp tạm thời xuất CSV thủ công để kho của bạn không bị tắc, và dự kiến đồng bộ lại lúc 4 giờ chiều.',
      nextDayTeaser: { vi: 'Tuần 201: Từ chối khéo léo nhưng dứt khoát (Saying No Tactfully)!', en: 'Week 201: Saying No Tactfully at Work!' },
      rolePlay: {
        scenario: { vi: 'Báo cáo trực tiếp cho Phó Chủ tịch Vận hành Taylor về sự cố chậm đồng bộ đơn hàng.', en: 'Live briefing to Operations VP Taylor on a 2-hour order sync outage.' },
        partnerName: 'Taylor',
        learnerRole: 'Technical Account Manager',
        lines: [
          { speaker: 'partner', en: 'Hey, our warehouse team just noticed orders haven’t synced for two hours. What’s going on?', vi: 'Này, bên kho vừa phát hiện đơn hàng không đồng bộ 2 tiếng nay rồi. Có chuyện gì vậy?' },
          { speaker: 'learner', en: 'Thanks for reaching out, Taylor. We’re currently mitigating a queue bottleneck affecting order sync, and our engineering team is already on it with an ETA of four p.m.', vi: 'Cảm ơn Taylor đã liên hệ. Chúng tôi đang xử lý điểm nghẽn hàng đợi ảnh hưởng đến đồng bộ đơn, nhóm kỹ thuật đang làm gấp với thời gian dự kiến hoàn thành là 4 giờ chiều.', hint: { vi: 'Nêu rõ phạm vi ảnh hưởng và ETA.', en: 'State the scope and current ETA.' } },
          { speaker: 'partner', en: 'Four p.m. is two hours away—our afternoon shipping trucks leave at three-thirty! Can we do anything right now?', vi: '4 giờ chiều là còn 2 tiếng nữa—xe tải giao hàng chiều của chúng tôi chạy lúc 3:30 rồi! Giờ làm được gì không?' },
          { speaker: 'learner', en: 'Yes—to mitigate the delay, we’ve prepared a workaround: you can download the pending orders CSV directly from the admin tab so your warehouse can pack for the three-thirty trucks.', vi: 'Có chứ—để giảm thiểu chậm trễ, chúng tôi đã chuẩn bị giải pháp tạm thời: bạn có thể tải tệp CSV đơn hàng chờ trực tiếp từ mục quản trị để kho kịp đóng gói cho chuyến xe 3:30.', hint: { vi: 'Đưa ra "workaround" cụ thể để giải cứu chuyến xe 3:30.', en: 'Offer the CSV workaround to protect the 3:30 trucks.' } },
          { speaker: 'partner', en: 'Okay, that saves our afternoon shipment. Once sync comes back at four, will the two-hour backlog take forever to clear?', vi: 'Ổn rồi, cách đó cứu được chuyến chiều nay. Khi đồng bộ chạy lại lúc 4 giờ, đống đơn tồn đọng 2 tiếng có mất cả buổi để xử lý không?' },
          { speaker: 'learner', en: 'Not at all—once restored, clearing the backlog should take roughly twenty minutes, and I’ll send you a proactive update at three-thirty and the all-clear once metrics normalize.', vi: 'Không đâu—ngay khi khôi phục, xử lý lượng tồn đọng chỉ mất khoảng 20 phút, và tôi sẽ chủ động cập nhật lúc 3:30 rồi báo an toàn khi mọi thứ ổn định.', hint: { vi: 'Nêu thời gian xử lý backlog và cam kết cập nhật chủ động.', en: 'Estimate backlog recovery and promise proactive updates.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w200-c1', label: { vi: 'Minh bạch phạm vi & ETA', en: 'Clear Scope & ETA' }, description: { vi: 'Nêu rõ phần bị ảnh hưởng và thời gian dự kiến khắc phục.', en: 'States affected scope and a realistic ETA clearly.' }, maxPoints: 5 },
        { id: 'w200-c2', label: { vi: 'Giải pháp tạm thời (Workaround)', en: 'Actionable Workaround' }, description: { vi: 'Đưa ra phương án thay thế giúp khách không bị tắc nghẽn.', en: 'Provides a practical workaround to mitigate impact.' }, maxPoints: 5 },
        { id: 'w200-c3', label: { vi: 'Cập nhật chủ động', en: 'Proactive Follow-Up' }, description: { vi: 'Cam kết mốc giờ cập nhật tiếp theo và thông báo all-clear.', en: 'Commits to proactive check-ins and an all-clear notice.' }, maxPoints: 5 },
        { id: 'w200-c4', label: { vi: 'Giọng điệu bình tĩnh, nhận trách nhiệm', en: 'Calm Accountability' }, description: { vi: 'Giữ phong thái chuyên nghiệp, không đổ lỗi.', en: 'Maintains composure and ownership without excuses.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_201 = buildWeekLessons({
  weekNumber: 201,
  level: 'Level B1→B2',
  weekTitleVi: 'Từ chối khéo léo nhưng dứt khoát',
  weekTitleEn: 'Saying No Tactfully at Work',
  days: [
    {
      dayNumber: 1,
      slug: 'w201-tactful-no-foundations',
      title: { vi: 'Từ chối khéo: Giữ quan hệ mà không nhận việc quá tải', en: 'Tactful Refusal: Protecting Bandwidth Without Burning Bridges' },
      subtitle: { vi: 'bandwidth, at capacity, scope creep, counter-proposal, deprioritize', en: 'Decline extra requests clearly while offering constructive alternatives' },
      goal: {
        vi: 'Biết cách từ chối các yêu cầu phát sinh hoặc quá tải bằng ngôn ngữ chuyên nghiệp, khách quan thay vì "I’m sorry, I can’t" cụt ngủn hoặc gật đầu chịu trận.',
        en: 'Decline unreasonable or low-priority requests professionally using capacity and priority framing.',
      },
      intro: {
        vi: 'Nói "Không" ở công sở quốc tế không có nghĩa là thiếu hợp tác—ngược lại, nhận bừa rồi trễ hạn mới làm mất uy tín. Tuần 201 giúp bạn từ chối khéo léo nhưng dứt khoát chuẩn B2.',
        en: 'Saying no professionally is not uncooperative—overcommitting and missing deadlines is what hurts trust. Week 201 teaches tactful, firm B2 refusal.',
      },
      vocab: [
        { en: 'at capacity', ipa: '/æt kəˈpæs.ə.ti/', vi: 'đã kín lịch / hết công suất', example: 'Our design team is at capacity until next Wednesday.', exampleVi: 'Nhóm thiết kế của chúng tôi đã hết công suất cho đến thứ Tư tuần sau.' },
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian & sức lực khả dụng', example: 'I don’t have the bandwidth to take on another report this week.', exampleVi: 'Tuần này tôi không đủ quỹ thời gian để nhận thêm báo cáo nữa.' },
        { en: 'scope creep', ipa: '/skoʊp kriːp/', vi: 'tình trạng phình phạm vi công việc ngoài kế hoạch', example: 'Unapproved small favors quickly turn into major scope creep.', exampleVi: 'Những việc nhờ vả nhỏ không duyệt trước rất nhanh biến thành phình phạm vi dự án.' },
        { en: 'deprioritize', ipa: '/ˌdiː.praɪˈɔːr.ə.taɪz/', vi: 'hạ mức ưu tiên xuống sau', example: 'If we add this today, which current task should we deprioritize?', exampleVi: 'Nếu thêm việc này hôm nay, ta nên hạ ưu tiên việc nào hiện tại?' },
        { en: 'counter-proposal', ipa: '/ˈkaʊn.tər.prəˌpoʊ.zəl/', vi: 'đề xuất thay thế ngược lại', example: 'Always pair a "no" with a helpful counter-proposal.', exampleVi: 'Hãy luôn kèm theo một đề xuất thay thế hữu ích khi từ chối.' },
      ],
      patterns: [
        {
          en: 'I’d love to help with [request], though I’m currently at capacity with [priority].',
          vi: 'Tôi rất muốn hỗ trợ [yêu cầu], nhưng hiện tại tôi đã kín công suất với [việc ưu tiên].',
          note: { vi: 'Thể hiện thiện chí trước, rồi nêu lý do khách quan về công suất.', en: 'Signal goodwill first, then cite objective capacity.' },
        },
        {
          en: 'If we take this on now, we’ll need to deprioritize [task B]—which one matters more?',
          vi: 'Nếu nhận việc này ngay, chúng ta sẽ phải lùi [việc B]—bạn thấy việc nào quan trọng hơn?',
        },
      ],
      pronunciation: [
        {
          sound: 'bandwidth /ˈbænd.wɪdθ/',
          ipa: '/ˈbænd.wɪdθ/',
          tip: { vi: 'Nhấn âm đầu BAND, giữ âm /θ/ nhẹ ở cuối: BAND-width.', en: 'Stress BAND and finish with a soft /θ/: BAND-width.' },
          example: 'bandwidth · capacity · deprioritize',
        },
      ],
      audioLines: [
        'Saying yes to everything often leads to burnout and missed deadlines.',
        'When your plate is full, explain your bandwidth objectively rather than giving a blunt no.',
        'I’m currently at capacity with the Q4 audit, so I can’t take on a new deck before Friday.',
        'As a counter-proposal, I can either start Monday or share our template so your team can draft it.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng "at capacity" + "counter-proposal".', en: 'Listen to the 4 lines, noting "at capacity" + "counter-proposal".' },
        { vi: 'Thu âm 1 câu từ chối khéo kèm đề xuất thay thế.', en: 'Record one tactful refusal with a counter-proposal.' },
      ],
      voicePromptEn: 'I am currently at capacity with the Q4 audit, so I cannot take this on before Friday, though I can start Monday.',
      voicePromptVi: 'Hiện tôi đã kín công suất với đợt kiểm toán Q4 nên chưa thể nhận trước thứ Sáu, nhưng thứ Hai tôi có thể bắt đầu.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe cách từ chối sếp khéo léo bằng câu hỏi ưu tiên!', en: 'Day 2: Pushing back to your manager using priority trade-offs!' },
    },
    {
      dayNumber: 2,
      slug: 'w201-pushing-back-on-manager',
      title: { vi: 'Nghe hiểu: Từ chối sếp giao thêm việc gấp', en: 'Listening: Pushing Back on Last-Minute Manager Requests' },
      subtitle: { vi: 'trade-off, shift deadlines, realistic, protect quality', en: 'Turn a hard "no" into a shared prioritization decision' },
      goal: {
        vi: 'Nghe hiểu cách trao đổi với cấp trên khi bị giao thêm việc gấp mà không làm mất lòng: đặt sếp vào vị trí chọn mức độ ưu tiên.',
        en: 'Learn how to push back on a manager’s urgent request by asking them to choose between competing priorities.',
      },
      intro: {
        vi: 'Từ chối sếp trực tiếp luôn khó hơn từ chối đồng nghiệp. Bí quyết là đừng nói "Em không làm được", hãy hỏi "Sếp muốn em ưu tiên việc mới này và lùi việc cũ nào?".',
        en: 'Pushing back on a manager feels tricky. Never say "I can’t"; instead ask which existing task should shift.',
      },
      vocab: [
        { en: 'competing priorities', ipa: '/kəmˈpiː.tɪŋ praɪˈɔːr.ə.tiz/', vi: 'các đầu việc ưu tiên cạnh tranh nhau', example: 'We have three competing priorities due at five p.m. today.', exampleVi: 'Chúng ta có ba đầu việc ưu tiên đều đến hạn lúc 5 giờ chiều nay.' },
        { en: 'shift', ipa: '/ʃɪft/', vi: 'dời, chuyển dịch (hạn chót)', example: 'Which deadline can we shift to make room for this?', exampleVi: 'Ta có thể dời hạn chót nào để nhường chỗ cho việc này?' },
      ],
      patterns: [
        {
          en: 'I can definitely prioritize [new task], provided we shift [existing task] to [new date]. Does that work?',
          vi: 'Tôi chắc chắn có thể ưu tiên [việc mới], miễn là mình dời [việc cũ] sang [ngày mới]. Như vậy ổn chứ ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'competing /kəmˈpiː.tɪŋ/',
          ipa: '/kəmˈpiː.tɪŋ/',
          tip: { vi: 'Nhấn âm hai PEET: kəm-PEET-ing.', en: 'Stress PEET: kuhm-PEET-ing.' },
          example: 'competing priorities · shift deadlines',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'Hey, I need you to pull together a competitor pricing deck before five today.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'I can definitely prioritize that, though I’m also finishing the board slides and the client proposal due at five.' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Right, those are important too.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'To keep quality high on all three, would you prefer I shift the client proposal to tomorrow morning so I can focus on the pricing deck now?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and answer the 3 questions.' },
      ],
      voicePromptEn: 'I can definitely prioritize the pricing deck, provided we shift the client proposal to tomorrow morning.',
      voicePromptVi: 'Em chắc chắn có thể ưu tiên bộ slide giá, miễn là mình dời bản đề xuất khách hàng sang sáng mai.',
      nextDayTeaser: { vi: 'Ngày 3: Ngăn chặn "phình phạm vi" (Scope creep) với khách hàng!', en: 'Day 3: Handling scope creep politely with clients!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w201d2-q1',
            question: { vi: 'Sếp yêu cầu Linh làm việc gì trước 5 giờ chiều?', en: 'What does the manager ask Linh to finish before 5 p.m.?' },
            options: ['A hiring plan', 'A competitor pricing deck', 'A budget audit'],
            correctIndex: 1,
            explanation: { vi: 'Làm bộ slide giá đối thủ trước 5 giờ chiều.', en: 'A competitor pricing deck before five today.' },
          },
          {
            id: 'w201d2-q2',
            question: { vi: 'Linh đã nhắc đến hai việc nào đang trùng hạn 5 giờ?', en: 'Which two tasks does Linh mention are also due at 5?' },
            options: ['Board slides and client proposal', 'Emails and payroll', 'Training and hiring'],
            correctIndex: 0,
            explanation: { vi: 'Slide cho hội đồng quản trị và đề xuất khách hàng.', en: 'The board slides and the client proposal.' },
          },
          {
            id: 'w201d2-q3',
            question: { vi: 'Linh đề xuất giải pháp gì để giữ chất lượng?', en: 'What solution does Linh propose?' },
            options: ['Work until midnight', 'Shift the client proposal to tomorrow morning', 'Cancel the board slides'],
            correctIndex: 1,
            explanation: { vi: 'Dời bản đề xuất khách hàng sang sáng hôm sau.', en: 'Shift the client proposal to tomorrow morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w201-preventing-scope-creep',
      title: { vi: 'Ngăn phình phạm vi (Scope Creep) với khách hàng', en: 'Saying No to Scope Creep Without Losing Goodwill' },
      subtitle: { vi: 'out of scope, change order, phase two, original agreement', en: 'Hold project boundaries politely' },
      goal: {
        vi: 'Biết cách từ chối các yêu cầu làm thêm miễn phí ngoài hợp đồng bằng cách dẫn chiếu phạm vi ban đầu và đề xuất Phase 2.',
        en: 'Decline unpaid out-of-scope requests by referencing the original agreement and offering a Phase 2 path.',
      },
      intro: {
        vi: '"Tiện thể sửa giúp anh thêm trang này nhé" — câu nói quen thuộc dễ làm dự án lỗ nặng. Hãy nghe cách từ chối nhẹ nhàng mà vẫn giữ mối quan hệ tốt.',
        en: '"While you’re at it, could you add one more page?" — classic scope creep. Listen to how to hold the boundary warmly.',
      },
      vocab: [
        { en: 'out of scope', ipa: '/aʊt ʌv skoʊp/', vi: 'ngoài phạm vi hợp đồng đã chốt', example: 'Custom video editing is out of scope for this package.', exampleVi: 'Dựng video tùy chỉnh nằm ngoài phạm vi gói dịch vụ này.' },
        { en: 'change order', ipa: '/tʃeɪndʒ ˈɔːr.dər/', vi: 'phụ lục thay đổi / bổ sung phạm vi (có tính phí)', example: 'We can add that feature through a quick change order.', exampleVi: 'Chúng tôi có thể thêm tính năng đó qua một phụ lục bổ sung nhanh.' },
      ],
      patterns: [
        {
          en: 'That’s a great idea, though it falls outside our original scope—we can either log it for Phase 2 or send a quick change order.',
          vi: 'Đó là ý tưởng rất hay, nhưng nó nằm ngoài phạm vi ban đầu—mình có thể ghi nhận cho Giai đoạn 2 hoặc gửi phụ lục bổ sung nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'outside /ˌaʊtˈsaɪd/',
          ipa: '/ˌaʊtˈsaɪd/',
          tip: { vi: 'Phát âm rõ cả /t/ và /s/: aut-SAID.', en: 'Keep both /t/ and /s/ clear: out-SIDE.' },
          example: 'out of scope · change order',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'Since you’re already updating the homepage, could you also redesign our three product pages for free this week?' },
        { speaker: 'B', speakerLabel: 'Ken', text: 'I’m glad you like the new direction! Redesigning three extra pages falls outside our original agreement, so we can’t include it under the current timeline.' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Oh, I thought it wouldn’t take long.' },
        { speaker: 'B', speakerLabel: 'Ken', text: 'To keep Friday’s launch on track, we can log those three pages for Phase 2 next month, or I can send over a quick change order if you need them sooner.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 questions.' },
      ],
      voicePromptEn: 'That is a great idea, though it falls outside our original scope—we can log it for Phase 2 or send a change order.',
      voicePromptVi: 'Ý tưởng đó rất hay, nhưng nằm ngoài phạm vi ban đầu—mình có thể để sang Giai đoạn 2 hoặc làm phụ lục bổ sung.',
      nextDayTeaser: { vi: 'Ngày 4: Từ chối lời mời họp không cần thiết để bảo vệ giờ tập trung!', en: 'Day 4: Declining unnecessary meetings politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w201d3-q1',
            question: { vi: 'Khách hàng muốn làm thêm gì miễn phí?', en: 'What extra work does the client ask for free?' },
            options: ['A logo animation', 'Redesigning three product pages', 'Writing blog posts'],
            correctIndex: 1,
            explanation: { vi: 'Thiết kế lại thêm 3 trang sản phẩm miễn phí.', en: 'Redesigning three extra product pages.' },
          },
          {
            id: 'w201d3-q2',
            question: { vi: 'Ken viện dẫn lý do gì để từ chối?', en: 'What reason does Ken cite?' },
            options: ['He is going on vacation', 'It falls outside their original agreement', 'The designer is sick'],
            correctIndex: 1,
            explanation: { vi: 'Việc đó nằm ngoài thỏa thuận phạm vi ban đầu.', en: 'It falls outside their original agreement.' },
          },
          {
            id: 'w201d3-q3',
            question: { vi: 'Ken đưa ra hai lựa chọn nào cho khách?', en: 'What two options does Ken offer?' },
            options: ['Phase 2 next month or a quick change order', 'Cancel the contract or pay double', 'Do it next year or hire someone else'],
            correctIndex: 0,
            explanation: { vi: 'Chuyển sang Giai đoạn 2 tháng sau hoặc ký phụ lục bổ sung.', en: 'Log it for Phase 2 next month or send a quick change order.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w201-declining-unnecessary-meetings',
      title: { vi: 'Từ chối cuộc họp không cần thiết & Xin họp qua văn bản', en: 'Declining Unnecessary Meetings Gracefully' },
      subtitle: { vi: 'async update, agenda, add value, send notes', en: 'Protect deep-work hours without sounding aloof' },
      goal: {
        vi: 'Biết cách từ chối lịch họp mơ hồ hoặc không đúng vai trò bằng cách đề xuất cập nhật bất đồng bộ (async) hoặc gửi tài liệu đọc trước.',
        en: 'Decline vague or low-value meeting invites politely while offering async participation.',
      },
      intro: {
        vi: 'Lịch họp dày đặc khiến bạn không còn thời gian làm việc thật. Hãy học cách hỏi mục tiêu cuộc họp và đề xuất "Tôi đọc biên bản / góp ý qua doc nhé" thật khéo.',
        en: 'Back-to-back meetings kill deep work. Learn to ask for the agenda and offer async input smoothly.',
      },
      vocab: [
        { en: 'async (asynchronous)', ipa: '/ˌeɪˈsɪŋ.krə.nəs/', vi: 'bất đồng bộ (trao đổi qua văn bản/video không cần họp cùng lúc)', example: 'Could we handle this status check async in the shared doc?', exampleVi: 'Mình xử lý phần cập nhật này bất đồng bộ trên tài liệu chung được không?' },
        { en: 'add value', ipa: '/æd ˈvæl.juː/', vi: 'đóng góp giá trị thực sự', example: 'I want to make sure I only join calls where I can genuinely add value.', exampleVi: 'Tôi muốn đảm bảo chỉ tham gia các cuộc gọi mà mình thực sự đóng góp được giá trị.' },
      ],
      patterns: [
        {
          en: 'I’m protecting a focus block then—could I review the agenda async and leave comments in the doc?',
          vi: 'Lúc đó tôi đang giữ khung giờ tập trung—tôi xem chương trình họp và góp ý trực tiếp trong tài liệu được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'agenda /əˈdʒen.də/',
          ipa: '/əˈdʒen.də/',
          tip: { vi: 'Nhấn âm hai JEN: ə-JEN-də.', en: 'Stress JEN: uh-JEN-duh.' },
          example: 'agenda · async · add value',
        },
      ],
      audioLines: [
        'Thanks for the invite—to make sure I’m protecting my focus block for the release, I’ll need to skip this live sync.',
        'If there’s a specific decision you need from me, feel free to flag me in the shared doc.',
        'I’m happy to review the notes async and leave my comments before end of day.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu từ chối họp và trả lời 3 câu hỏi.', en: 'Listen to the 3 lines and answer the 3 questions.' },
      ],
      voicePromptEn: 'I am protecting a focus block then, so I will review the agenda async and leave comments in the shared doc.',
      voicePromptVi: 'Lúc đó tôi đang giữ khung giờ tập trung, nên tôi sẽ xem chương trình họp bất đồng bộ và góp ý trên tài liệu chung.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing giọng điệu dứt khoát nhưng thân thiện!', en: 'Day 5: Shadowing firm yet warm refusals!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w201d4-q1',
            question: { vi: 'Người nói từ chối cuộc họp vì lý do gì?', en: 'Why is the speaker skipping the live sync?' },
            options: ['They are sick', 'They are protecting a focus block for the release', 'They forgot the link'],
            correctIndex: 1,
            explanation: { vi: 'Để bảo vệ khung giờ tập trung cho đợt phát hành.', en: 'To protect a focus block for the release.' },
          },
          {
            id: 'w201d4-q2',
            question: { vi: 'Họ đề xuất cách phối hợp thay thế nào?', en: 'What alternative collaboration do they offer?' },
            options: ['Async review and comments in the shared doc', 'A two-hour call on Saturday', 'Ignoring the project'],
            correctIndex: 0,
            explanation: { vi: 'Xem biên bản bất đồng bộ và để lại nhận xét trong tài liệu chung.', en: 'Review notes async and leave comments in the shared doc.' },
          },
          {
            id: 'w201d4-q3',
            question: { vi: 'Họ cam kết phản hồi vào lúc nào?', en: 'When do they promise to leave comments?' },
            options: ['Next month', 'Before end of day', 'In five minutes'],
            correctIndex: 1,
            explanation: { vi: 'Trước cuối ngày.', en: 'Before end of day.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w201-tactful-no-shadowing',
      title: { vi: 'Shadowing: Âm điệu dứt khoát mà vẫn giữ thiện chí', en: 'Shadowing: Firm Boundaries with Warm Delivery' },
      subtitle: { vi: 'Tránh ngập ngừng xin lỗi quá mức khi từ chối', en: 'Avoid over-apologizing while sounding helpful' },
      goal: {
        vi: 'Nói trôi chảy 4 câu từ chối khéo mà không dùng quá nhiều "I’m so sorry", giữ âm điệu bình đẳng và chuyên nghiệp.',
        en: 'Deliver 4 tactful refusals smoothly without over-apologizing, maintaining warm equality.',
      },
      intro: {
        vi: 'Nói "I’m so, so sorry" lặp đi lặp lại khiến bạn nghe có vẻ yếu thế và thiếu tự tin. Hãy thay bằng "I’d love to help, though..." với giọng điệu dứt khoát, thân thiện.',
        en: 'Repeating "I’m so, so sorry" undermines your authority. Swap it for "I’d love to help, though..." with warm clarity.',
      },
      vocab: [
        { en: 'overcommit', ipa: '/ˌoʊ.vər.kəˈmɪt/', vi: 'nhận quá sức / hứa quá khả năng', example: 'I don’t want to overcommit and risk missing your deadline.', exampleVi: 'Tôi không muốn nhận quá sức rồi làm trễ hạn của bạn.' },
      ],
      patterns: [
        {
          en: 'I don’t want to overcommit and risk quality, so I’ll have to pass for this week.',
          vi: 'Tôi không muốn nhận quá sức rồi ảnh hưởng chất lượng, nên tuần này tôi đành xin phép không nhận.',
        },
      ],
      pronunciation: [
        {
          sound: 'overcommit /ˌoʊ.vər.kəˈmɪt/',
          ipa: '/ˌoʊ.vər.kəˈmɪt/',
          tip: { vi: 'Nhấn âm MIT: o-vər-kə-MIT.', en: 'Stress MIT: oh-ver-kuh-MIT.' },
          example: 'overcommit · capacity · counter-proposal',
        },
      ],
      audioLines: [
        'I’d love to support that project, though I’m currently at capacity until Thursday.',
        'I don’t want to overcommit and risk missing your deadline.',
        'If we add this today, we’ll need to deprioritize the quarterly report.',
        'As a counter-proposal, I can review the draft async and share notes tomorrow morning.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu từ chối khéo.', en: 'Listen and shadow the 4 tactful refusal lines.' },
      ],
      voicePromptEn: 'I do not want to overcommit and risk missing your deadline, so I will have to pass until Thursday.',
      voicePromptVi: 'Tôi không muốn nhận quá sức rồi làm trễ hạn của bạn, nên tôi xin phép hẹn sau thứ Năm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill từ chối khéo trong 6 giây!', en: 'Day 6: Speed Drill saying no tactfully!' },
    },
    {
      dayNumber: 6,
      slug: 'w201-tactful-no-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ từ chối khéo 5 tình huống', en: 'Speed Drill: Tactful Refusals Under Pressure' },
      subtitle: { vi: '5 tình huống giữ ranh giới công việc', en: '5 timed boundary-setting prompts' },
      goal: {
        vi: 'Phản xạ trong 6 giây để từ chối việc phát sinh, hỏi lại thứ tự ưu tiên hoặc đề xuất giải pháp thay thế.',
        en: 'Respond in 6 seconds to decline extra work, clarify priorities, or offer alternatives.',
      },
      intro: {
        vi: 'Khi bị nhờ bất ngờ ở hành lang hay trên chat, phản xạ đầu tiên rất quan trọng. Hãy luyện 5 tình huống sau!',
        en: 'When ambushed in a hallway or DM, your first sentence sets the boundary. Drill these 5 scenarios!',
      },
      vocab: [
        { en: 'on my plate', ipa: '/ɑːn maɪ pleɪt/', vi: 'đang nằm trong danh sách việc của tôi', example: 'With three launches on my plate, I need to protect this week’s focus.', exampleVi: 'Với ba đợt ra mắt đang ôm, tôi cần giữ sự tập trung cho tuần này.' },
      ],
      patterns: [
        {
          en: 'With [X] already on my plate, I can’t fit [Y] in before [date].',
          vi: 'Với [X] đang sẵn trên bàn, tôi không thể nhét thêm [Y] trước [ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'priority /praɪˈɔːr.ə.ti/',
          ipa: '/praɪˈɔːr.ə.ti/',
          tip: { vi: 'Nhấn âm hai OR: prai-OR-ə-ti.', en: 'Stress OR: pry-OR-uh-tee.' },
          example: 'priority · bandwidth · on my plate',
        },
      ],
      audioLines: [
        'I’m at capacity right now, though I can help next Monday.',
        'Which current task should we deprioritize?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill giữ vững ranh giới.', en: 'Complete all 5 boundary-setting Speed Drill prompts.' },
      ],
      voicePromptEn: 'With three launches already on my plate, I cannot take on another deck before Friday.',
      voicePromptVi: 'Với ba đợt ra mắt đang phụ trách, tôi không thể nhận thêm bộ slide nào trước thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai từ chối khéo yêu cầu gấp từ sếp & khách hàng!', en: 'Day 7: Tactful refusal role-play!' },
      speedDrill: [
        {
          id: 'w201-sd1',
          questionEn: 'A coworker asks you to review a 30-page doc today, and you are swamped. Decline tactfully.',
          questionVi: 'Đồng nghiệp nhờ xem tài liệu 30 trang ngay hôm nay khi bạn đang quá tải. Hãy từ chối khéo.',
          responseSeconds: 6,
          modelAnswerEn: 'I would love to help, though I am at capacity today—could I review it Monday morning instead?',
          hintVi: 'Dùng "at capacity" và hẹn lại thời điểm khác.',
        },
        {
          id: 'w201-sd2',
          questionEn: 'Your manager adds an urgent task on top of two existing deadlines. Ask which to shift.',
          questionVi: 'Sếp giao thêm việc gấp chồng lên 2 hạn chót cũ. Hãy hỏi sếp muốn dời việc nào.',
          responseSeconds: 6,
          modelAnswerEn: 'I can definitely prioritize this new request, provided we shift the client report to tomorrow—does that work?',
          hintVi: 'Dùng "prioritize" và "shift".',
        },
        {
          id: 'w201-sd3',
          questionEn: 'A client asks for a free extra feature outside the contract. Hold the boundary politely.',
          questionVi: 'Khách xin làm thêm miễn phí một tính năng ngoài hợp đồng. Hãy giữ ranh giới lịch sự.',
          responseSeconds: 6,
          modelAnswerEn: 'That is a great idea, though it falls outside our original scope—we can log it for Phase 2 or send a change order.',
          hintVi: 'Dùng "outside our original scope" và "Phase 2".',
        },
        {
          id: 'w201-sd4',
          questionEn: 'Decline a 1-hour status meeting and offer async review.',
          questionVi: 'Từ chối cuộc họp cập nhật 1 tiếng và đề xuất xem bất đồng bộ.',
          responseSeconds: 6,
          modelAnswerEn: 'I am protecting a focus block then—could I review the notes async and leave comments in the doc?',
          hintVi: 'Dùng "focus block" và "async".',
        },
        {
          id: 'w201-sd5',
          questionEn: 'Explain why you cannot say yes to a rushed request without risking quality.',
          questionVi: 'Giải thích vì sao bạn không thể nhận bừa một yêu cầu quá gấp.',
          responseSeconds: 5,
          modelAnswerEn: 'I do not want to overcommit and risk quality, so I will have to pass for this week.',
          hintVi: 'Dùng "overcommit".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w201-tactful-no-roleplay',
      title: { vi: 'Nhập vai: Từ chối khéo yêu cầu ngoài kế hoạch', en: 'Role-Play: Declining an Out-of-Scope Urgent Request' },
      subtitle: { vi: '6 lượt giữ ranh giới với Trưởng nhóm Marketing Alex', en: '6-turn boundary negotiation with Marketing Lead Alex' },
      goal: {
        vi: 'Thực hành từ chối khéo yêu cầu gấp ngoài kế hoạch mà vẫn giữ quan hệ đồng nghiệp tốt đẹp và đưa ra phương án thay thế.',
        en: 'Decline an unplanned urgent request tactfully while preserving rapport and offering a constructive alternative.',
      },
      intro: {
        vi: 'Trưởng nhóm Marketing Alex ghé qua nhờ bạn dựng gấp 5 trang landing page mới trước thứ Năm vì chiến dịch đổi hướng. Hãy từ chối khéo nhưng dứt khoát để bảo vệ kế hoạch sprint của nhóm bạn!',
        en: 'Marketing Lead Alex wants 5 new landing pages built by Thursday. Protect your team’s sprint without sounding unhelpful.',
      },
      vocab: [
        { en: 'meet in the middle', ipa: '/miːt ɪn ðə ˈmɪd.əl/', vi: 'dung hòa ở mức giữa', example: 'We met in the middle with a single reusable template.', exampleVi: 'Chúng tôi đã dung hòa bằng một mẫu thiết kế dùng chung duy nhất.' },
      ],
      patterns: [
        {
          en: 'While we can’t build [big request] by [date], we can offer [smaller alternative] to keep you moving.',
          vi: 'Dù chúng tôi không thể làm [yêu cầu lớn] trước [ngày], chúng tôi có thể hỗ trợ [phương án gọn hơn] để bạn vẫn chạy được việc.',
        },
      ],
      pronunciation: [
        {
          sound: 'reusable /ˌriːˈjuː.zə.bəl/',
          ipa: '/ˌriːˈjuː.zə.bəl/',
          tip: { vi: 'Nhấn âm YOO: ree-YOO-zə-bəl.', en: 'Stress YOO: ree-YOO-zuh-buhl.' },
          example: 'reusable · sprint · alternative',
        },
      ],
      audioLines: [
        'We’re at capacity with the core release, so five new pages aren’t doable by Thursday.',
        'As a counter-proposal, we can clone one reusable template for your top campaign.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại giữ ranh giới với Alex.', en: 'Complete the 6-turn boundary dialogue with Alex.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'While we cannot build five custom pages by Thursday, we can share one reusable template to keep your campaign moving.',
      voicePromptVi: 'Dù chúng tôi không thể dựng 5 trang riêng trước thứ Năm, chúng tôi có thể chia sẻ một mẫu dùng chung để chiến dịch của bạn vẫn chạy kịp.',
      nextDayTeaser: { vi: 'Tuần 202: Báo cáo leo thang vấn đề không đổ lỗi (Escalating Without Blame)!', en: 'Week 202: Escalating Issues Without Blame!' },
      rolePlay: {
        scenario: { vi: 'Đồng nghiệp Alex nhờ làm gấp 5 trang landing page ngoài kế hoạch sprint hiện tại.', en: 'Colleague Alex asks for 5 urgent custom landing pages outside the current sprint.' },
        partnerName: 'Alex',
        learnerRole: 'Product Engineering Lead',
        lines: [
          { speaker: 'partner', en: 'Hey! Huge favor—our campaign pivoted this morning, and we need five custom landing pages built by Thursday afternoon. Can your team squeeze that in?', vi: 'Này! Nhờ gấp chút—chiến dịch sáng nay vừa đổi hướng, tụi mình cần dựng 5 trang landing page riêng trước chiều thứ Năm. Nhóm bạn nhét vào kịp không?' },
          { speaker: 'learner', en: 'I’d love to support the new campaign, Alex, though our team is completely at capacity with Friday’s core release. I don’t want to overcommit and risk quality.', vi: 'Mình rất muốn hỗ trợ chiến dịch mới, Alex ạ, nhưng nhóm mình hiện đã kín hết công suất cho đợt phát hành chính thứ Sáu rồi. Mình không muốn nhận quá sức rồi ảnh hưởng chất lượng.', hint: { vi: 'Thể hiện thiện chí rồi nêu lý do "at capacity" và "overcommit".', en: 'Show goodwill, then cite capacity and quality.' } },
          { speaker: 'partner', en: 'Ugh, I hear you, but without something live by Thursday, our ad spend goes to waste.', vi: 'Chà, mình hiểu, nhưng nếu thứ Năm không có trang nào chạy thì tiền quảng cáo đổ sông mất.' },
          { speaker: 'learner', en: 'That makes sense. While we can’t build five custom pages this week, here’s a counter-proposal: we can clone one existing reusable template for your top priority campaign by Thursday.', vi: 'Mình hiểu áp lực đó. Dù tuần này không thể làm 5 trang riêng, mình đề xuất phương án này: tụi mình có thể nhân bản một mẫu sẵn có cho chiến dịch ưu tiên nhất trước thứ Năm.', hint: { vi: 'Đưa ra "counter-proposal" gọn nhẹ hơn.', en: 'Offer a lighter counter-proposal.' } },
          { speaker: 'partner', en: 'One reusable template for our main campaign would actually cover eighty percent of the traffic! What about the other four pages?', vi: 'Một mẫu dùng chung cho chiến dịch chính thực ra đã gánh được 80% lưu lượng rồi! Thế còn 4 trang kia thì sao?' },
          { speaker: 'learner', en: 'We can queue those four for next week’s sprint once we deprioritize one lower-impact task—let’s confirm the exact priority list in our shared ticket.', vi: 'Tụi mình có thể xếp 4 trang đó vào sprint tuần sau nếu hạ ưu tiên một việc ít tác động hơn—hãy chốt danh sách ưu tiên trên ticket dùng chung nhé.', hint: { vi: 'Chốt lịch tuần sau và nhắc khái niệm "deprioritize".', en: 'Schedule the rest for next sprint and mention deprioritizing.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w201-c1', label: { vi: 'Từ chối dứt khoát nhưng thiện chí', en: 'Firm Yet Warm Refusal' }, description: { vi: 'Từ chối rõ ràng dựa trên công suất mà không cáu gắt hay xin lỗi quá mức.', en: 'Declines clearly based on capacity without sounding harsh or over-apologetic.' }, maxPoints: 5 },
        { id: 'w201-c2', label: { vi: 'Đề xuất phương án thay thế', en: 'Constructive Counter-Proposal' }, description: { vi: 'Luôn kèm theo phương án thay thế khả thi hoặc chia giai đoạn.', en: 'Pairs every refusal with a viable counter-proposal.' }, maxPoints: 5 },
        { id: 'w201-c3', label: { vi: 'Dùng từ vựng ưu tiên chuẩn B2', en: 'B2 Prioritization Language' }, description: { vi: 'Dùng tự nhiên "at capacity", "bandwidth", "overcommit", "deprioritize".', en: 'Naturally uses "at capacity", "bandwidth", "overcommit", and "deprioritize".' }, maxPoints: 5 },
        { id: 'w201-c4', label: { vi: 'Bảo vệ chất lượng & tiến độ', en: 'Scope & Quality Protection' }, description: { vi: 'Giữ vững mục tiêu phát hành chính và chốt rõ trên ticket.', en: 'Protects core commitments and locks decisions in writing.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_197_TO_201: LessonDay[] = [
  ...WEEK_197,
  ...WEEK_198,
  ...WEEK_199,
  ...WEEK_200,
  ...WEEK_201,
];
