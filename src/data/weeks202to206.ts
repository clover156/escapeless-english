import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_202 = buildWeekLessons({
  weekNumber: 202,
  level: 'Level B1→B2',
  weekTitleVi: 'Báo cáo leo thang vấn đề không đổ lỗi',
  weekTitleEn: 'Escalating Issues Without Blame',
  days: [
    {
      dayNumber: 1,
      slug: 'w202-blameless-escalation-core',
      title: { vi: 'Nghệ thuật báo cáo leo thang: Trung lập & Hướng giải pháp', en: 'Blameless Escalation: Neutral Facts & Action Requests' },
      subtitle: { vi: 'escalate, blocker, visibility, point fingers, unblock', en: 'Raise risks to leadership without sounding like you are tattling' },
      goal: {
        vi: 'Phân biệt được "mách lẻo/đổ lỗi" với "báo cáo leo thang chuyên nghiệp" (escalate): nêu sự thật trung lập, tác động kinh doanh và điều cần lãnh đạo hỗ trợ.',
        en: 'Escalate blockers upward using neutral facts, business impact, and specific decision requests.',
      },
      intro: {
        vi: 'Nhiều người ngại báo cáo lên cấp trên vì sợ mang tiếng "đổ lỗi đồng nghiệp". Thực tế, giữ im lặng khi có điểm nghẽn mới gây hại cho dự án. Tuần 202 giúp bạn báo cáo leo thang một cách văn minh, khách quan.',
        en: 'Many professionals hesitate to escalate blockers for fear of blaming peers. Staying silent hurts the project—learn neutral, solution-focused escalation.',
      },
      vocab: [
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'báo cáo leo thang lên cấp cao hơn', example: 'If a blocker stalls for more than 24 hours, escalate it for visibility.', exampleVi: 'Nếu điểm nghẽn kéo dài quá 24 giờ, hãy báo cáo lên trên để mọi người nắm được.' },
        { en: 'blocker', ipa: '/ˈblɑː.kər/', vi: 'điểm cản trở làm tắc tiến độ', example: 'Pending legal sign-off is currently our main blocker.', exampleVi: 'Chữ ký duyệt của pháp chế hiện là điểm cản trở chính của chúng tôi.' },
        { en: 'visibility', ipa: '/ˌvɪz.əˈbɪl.ə.ti/', vi: 'tầm nhìn bao quát / sự minh bạch thông tin', example: 'I am looping you in for visibility, not to assign blame.', exampleVi: 'Tôi thêm bạn vào trao đổi để nắm tình hình chứ không nhằm đổ lỗi.' },
        { en: 'unblock', ipa: '/ʌnˈblɑːk/', vi: 'gỡ nghẽn, thông luồng', example: 'We need leadership alignment to unblock the vendor contract.', exampleVi: 'Chúng tôi cần ban lãnh đạo thống nhất để gỡ nghẽn hợp đồng nhà cung cấp.' },
        { en: 'point fingers', ipa: '/pɔɪnt ˈfɪŋ.ɡərz/', vi: 'chỉ trích, đổ lỗi cho nhau', example: 'Pointing fingers slows down recovery; let us focus on what happens next.', exampleVi: 'Đổ lỗi cho nhau chỉ làm chậm quá trình khắc phục; hãy tập trung vào bước tiếp theo.' },
      ],
      patterns: [
        {
          en: 'I’m escalating [blocker] for visibility—it impacts [milestone], and we need [decision] to unblock it.',
          vi: 'Tôi xin báo cáo [điểm nghẽn] để nắm tình hình—việc này ảnh hưởng tới [cột mốc], và chúng tôi cần [quyết định] để gỡ nghẽn.',
          note: { vi: 'Công thức 3 phần: Lý do báo cáo + Tác động + Điều cần hỗ trợ.', en: 'Three-part frame: Visibility + Impact + Specific Ask.' },
        },
      ],
      pronunciation: [
        {
          sound: 'visibility /ˌvɪz.əˈbɪl.ə.ti/',
          ipa: '/ˌvɪz.əˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm BIL: viz-ə-BIL-ə-ti.', en: 'Stress BIL: viz-uh-BIL-uh-tee.' },
          example: 'visibility · escalate · unblock',
        },
      ],
      audioLines: [
        'Escalating an issue early isn’t about pointing fingers—it’s about protecting the timeline.',
        'When raising a blocker to leadership, stick to observable facts and business impact.',
        'I’m escalating the API approval delay for visibility because it puts Friday’s launch at risk.',
        'To unblock the team today, we need a quick decision on whether to proceed with the backup vendor.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng ngôn ngữ trung lập không đổ lỗi.', en: 'Listen to the 4 lines, noting the neutral, blameless phrasing.' },
        { vi: 'Thu âm 1 câu báo cáo điểm nghẽn kèm đề xuất gỡ nghẽn.', en: 'Record one escalation statement with a clear unblock request.' },
      ],
      voicePromptEn: 'I am escalating this blocker for visibility because it impacts Friday’s launch, and we need your sign-off to unblock it.',
      voicePromptVi: 'Tôi xin báo cáo điểm nghẽn này để nắm tình hình vì nó ảnh hưởng lịch ra mắt thứ Sáu, và chúng tôi cần anh/chị duyệt để gỡ nghẽn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe cách thông báo trước cho đồng nghiệp trước khi escalate (No-surprise rule)!', en: 'Day 2: The "No-Surprises" rule before escalating!' },
    },
    {
      dayNumber: 2,
      slug: 'w202-no-surprises-rule',
      title: { vi: 'Nguyên tắc "Không bất ngờ": Báo trước khi báo cáo lên trên', en: 'Listening: The "No-Surprises" Rule Before Escalating' },
      subtitle: { vi: 'heads-up, loop in, aligned front, shared ownership', en: 'Give peers a heads-up before looping in leadership' },
      goal: {
        vi: 'Nghe hiểu nguyên tắc "No surprises": luôn báo trước cho đồng nghiệp liên quan trước khi đưa vấn đề lên cấp trên để giữ sự tôn trọng.',
        en: 'Understand the "no-surprises" principle: inform peers first before looping leadership into a blocker.',
      },
      intro: {
        vi: 'Không ai muốn mở email buổi sáng và thấy sếp lớn bị CC vào một vấn đề mà mình chưa từng được báo trước. Hãy nghe cách Nina trao đổi với Omar trước khi escalate.',
        en: 'Nobody wants to wake up to a leadership CC they never saw coming. Listen to how Nina gives Omar a heads-up first.',
      },
      vocab: [
        { en: 'loop in', ipa: '/luːp ɪn/', vi: 'thêm ai đó vào luồng trao đổi', example: 'I wanted to talk to you first before looping in the VP.', exampleVi: 'Mình muốn trao đổi với bạn trước khi thêm Phó Chủ tịch vào luồng.' },
        { en: 'heads-up', ipa: '/ˈhedz.ʌp/', vi: 'lời báo trước', example: 'Thanks for the heads-up—I appreciate you telling me directly.', exampleVi: 'Cảm ơn đã báo trước—mình rất trân trọng việc bạn nói thẳng với mình.' },
      ],
      patterns: [
        {
          en: 'Before I loop [leader] in for visibility, I wanted to give you a heads-up and align on how we frame it.',
          vi: 'Trước khi thêm [lãnh đạo] vào để nắm tình hình, mình muốn báo trước cho bạn và thống nhất cách trình bày.',
        },
      ],
      pronunciation: [
        {
          sound: 'aligned /əˈlaɪnd/',
          ipa: '/əˈlaɪnd/',
          tip: { vi: 'Âm /d/ nhẹ ở cuối: ə-LAIND.', en: 'Soft /d/ at the end: uh-LINED.' },
          example: 'aligned · loop in · heads-up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nina', text: 'Hey Omar, since the security review is still stuck after three days, I think we need to escalate it to get extra reviewers.' },
        { speaker: 'B', speakerLabel: 'Omar', text: 'I appreciate you coming to me first instead of just CC’ing the director.' },
        { speaker: 'A', speakerLabel: 'Nina', text: 'Of course—no surprises. I’ll frame it around the sudden audit backlog rather than blaming your queue, and ask for temporary backup.' },
        { speaker: 'B', speakerLabel: 'Omar', text: 'That sounds completely fair. Let’s send it together.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and answer the 3 questions.' },
      ],
      voicePromptEn: 'Before looping in the director for visibility, I wanted to give you a heads-up and align on how we frame the blocker.',
      voicePromptVi: 'Trước khi thêm giám đốc vào để nắm tình hình, mình muốn báo trước cho bạn và thống nhất cách trình bày điểm nghẽn.',
      nextDayTeaser: { vi: 'Ngày 3: Viết & nói báo cáo leo thang ngắn gọn cho lãnh đạo (Executive Summary)!', en: 'Day 3: Framing concise executive escalations!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w202d2-q1',
            question: { vi: 'Tại sao Nina cần báo cáo leo thang việc đánh giá bảo mật?', en: 'Why does Nina need to escalate the security review?' },
            options: ['It has been stuck for three days', 'Omar refused to work', 'The project was canceled'],
            correctIndex: 0,
            explanation: { vi: 'Vì khâu đánh giá bảo mật đã bị kẹt suốt 3 ngày.', en: 'It has been stuck for three days.' },
          },
          {
            id: 'w202d2-q2',
            question: { vi: 'Omar đánh giá cao điều gì ở Nina?', en: 'What does Omar appreciate about Nina’s approach?' },
            options: ['She fixed it alone', 'She spoke to him first before CC’ing the director', 'She waited another week'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy nói chuyện với anh trước thay vì âm thầm CC giám đốc.', en: 'She came to him first instead of blindly CC’ing the director.' },
          },
          {
            id: 'w202d2-q3',
            question: { vi: 'Hai người thống nhất trình bày vấn đề theo hướng nào?', en: 'How do they agree to frame the escalation?' },
            options: ['Blame the legal team', 'Focus on the sudden audit backlog and ask for temporary backup', 'Ask to fire someone'],
            correctIndex: 1,
            explanation: { vi: 'Nêu tình trạng tồn đọng kiểm toán đột xuất và xin thêm nhân lực hỗ trợ tạm thời.', en: 'Frame it around the sudden audit backlog and request temporary backup.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w202-executive-escalation-brief',
      title: { vi: 'Trình bày leo thang ngắn gọn cho cấp lãnh đạo', en: 'Delivering a Crisp Executive Escalation' },
      subtitle: { vi: 'bottom line, trade-off, decision needed, neutral tone', en: 'Lead with the decision required, not a 10-minute backstory' },
      goal: {
        vi: 'Nghe hiểu cách trình bày vấn đề lên lãnh đạo theo cấu trúc: Kết luận trước (Bottom Line) → Tác động → 2 lựa chọn để sếp chốt.',
        en: 'Structure upward escalations with Bottom Line Up Front, impact, and two clear options for a decision.',
      },
      intro: {
        vi: 'Khi báo cáo lên cấp Giám đốc hay VP, đừng kể lể dài dòng theo trình tự thời gian. Hãy đưa ra quyết định cần chốt ngay từ câu đầu tiên!',
        en: 'When escalating to VPs, skip the chronological story. Lead with the decision needed right in sentence one!',
      },
      vocab: [
        { en: 'bottom line', ipa: '/ˈbɑː.təm laɪn/', vi: 'điểm mấu chốt cuối cùng', example: 'The bottom line is that we need a budget approval by noon to stay on schedule.', exampleVi: 'Điểm mấu chốt là chúng ta cần duyệt ngân sách trước trưa để giữ đúng tiến độ.' },
        { en: 'decision needed', ipa: '/dɪˈsɪʒ.ən ˈniː.dɪd/', vi: 'quyết định cần được đưa ra', example: 'Always highlight the exact decision needed at the top of your message.', exampleVi: 'Hãy luôn làm nổi bật quyết định cần chốt ngay ở đầu tin nhắn.' },
      ],
      patterns: [
        {
          en: 'Bottom line: [issue] is blocking [goal]. To move forward, we need a decision between [Option A] and [Option B].',
          vi: 'Tóm lại: [vấn đề] đang cản trở [mục tiêu]. Để đi tiếp, chúng ta cần chốt giữa [Phương án A] và [Phương án B].',
        },
      ],
      pronunciation: [
        {
          sound: 'executive /ɪɡˈzek.jə.tɪv/',
          ipa: '/ɪɡˈzek.jə.tɪv/',
          tip: { vi: 'Nhấn âm hai ZEK: ig-ZEK-yə-tiv.', en: 'Stress ZEK: ig-ZEK-yuh-tiv.' },
          example: 'executive · bottom line · decision',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead', text: 'Bottom line: our cloud vendor hasn’t approved the extra server quota yet, which blocks tomorrow’s load test.' },
        { speaker: 'B', speakerLabel: 'VP', text: 'Got it. What do you need from me?' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'We have two options: Option A is using our executive contact to expedite approval today; Option B is postponing the load test to Friday. Which do you prefer?' },
        { speaker: 'B', speakerLabel: 'VP', text: 'I’ll email the vendor’s VP right now to expedite Option A.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn báo cáo súc tích và trả lời 3 câu hỏi.', en: 'Listen to the concise escalation and answer the 3 questions.' },
      ],
      voicePromptEn: 'Bottom line: pending server quota is blocking tomorrow’s load test, so we need a decision between Option A and Option B.',
      voicePromptVi: 'Tóm lại: hạn mức máy chủ chưa được duyệt đang chặn bài kiểm tra tải ngày mai, nên ta cần chốt giữa Phương án A và B.',
      nextDayTeaser: { vi: 'Ngày 4: Cách giải tỏa hiểu lầm khi một nhóm cảm thấy bị "mách sếp"!', en: 'Day 4: Handling pushback when a team feels blamed!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w202d3-q1',
            question: { vi: 'Điểm nghẽn nào đang chặn bài kiểm tra tải ngày mai?', en: 'What is blocking tomorrow’s load test?' },
            options: ['Missing test scripts', 'The cloud vendor hasn’t approved extra server quota', 'A power outage'],
            correctIndex: 1,
            explanation: { vi: 'Nhà cung cấp đám mây chưa duyệt hạn mức máy chủ bổ sung.', en: 'The cloud vendor has not approved the extra server quota.' },
          },
          {
            id: 'w202d3-q2',
            question: { vi: 'Người báo cáo đưa ra mấy lựa chọn cho VP?', en: 'How many options does the lead present to the VP?' },
            options: ['None', 'Two clear options (expedite today or postpone to Friday)', 'Five vague ideas'],
            correctIndex: 1,
            explanation: { vi: 'Hai lựa chọn rõ ràng: nhờ tác động để duyệt ngay hôm nay hoặc dời sang thứ Sáu.', en: 'Two clear options: expedite today or postpone to Friday.' },
          },
          {
            id: 'w202d3-q3',
            question: { vi: 'VP quyết định làm gì?', en: 'What does the VP decide to do?' },
            options: ['Email the vendor’s VP immediately for Option A', 'Cancel the load test', 'Wait until next week'],
            correctIndex: 0,
            explanation: { vi: 'Nhắn ngay cho Phó Chủ tịch bên nhà cung cấp để thúc đẩy Phương án A.', en: 'Email the vendor’s VP right away to expedite Option A.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w202-handling-escalation-pushback',
      title: { vi: 'Xử lý khi đồng nghiệp nghĩ bạn đang "đổ lỗi"', en: 'Diffusing Tension When Peers Feel Blamed by an Escalation' },
      subtitle: { vi: 'systemic constraint, same team, shared goal, neutral framing', en: 'Reassure colleagues that escalation targets the process, not them' },
      goal: {
        vi: 'Biết cách trấn an đồng nghiệp khi họ hiểu nhầm việc báo cáo lên trên là đang chỉ trích cá nhân họ.',
        en: 'Reassure colleagues that escalating a bottleneck is about securing resources, not blaming individuals.',
      },
      intro: {
        vi: 'Đôi khi dù bạn đã cố viết trung lập, đồng nghiệp vẫn nhạy cảm ("Why did you tell the VP we’re slow?"). Hãy nghe cách giải thích nhẹ nhàng để giữ tình đồng đội.',
        en: 'Even with neutral wording, peers sometimes feel exposed ("Why did you tell the VP we’re slow?"). Learn how to reassure them.',
      },
      vocab: [
        { en: 'resource constraint', ipa: '/ˈriː.sɔːrs kənˈstreɪnt/', vi: 'sự giới hạn về nguồn lực', example: 'Escalating highlighted a resource constraint, not poor performance.', exampleVi: 'Việc báo cáo lên trên cho thấy sự thiếu hụt nguồn lực chứ không phải làm việc kém.' },
        { en: 'on the same side', ipa: '/ɑːn ðə seɪm saɪd/', vi: 'cùng một chiến tuyến', example: 'We are on the same side—getting your team extra support helps both of us.', exampleVi: 'Chúng ta cùng một chiến tuyến—xin thêm hỗ trợ cho nhóm bạn sẽ giúp cả hai bên.' },
      ],
      patterns: [
        {
          en: 'I escalated this to highlight the [resource constraint] and get you support—we’re on the same side here.',
          vi: 'Mình báo cáo việc này để làm rõ [giới hạn nguồn lực] và xin thêm hỗ trợ cho bạn—chúng ta cùng một chiến tuyến mà.',
        },
      ],
      pronunciation: [
        {
          sound: 'constraint /kənˈstreɪnt/',
          ipa: '/kənˈstreɪnt/',
          tip: { vi: 'Nhấn âm hai STRAINT: kən-STREINT.', en: 'Stress STRAINT: kuhn-STRAINT.' },
          example: 'constraint · same side · support',
        },
      ],
      audioLines: [
        'I hear why seeing leadership CC’d felt uncomfortable, and I want to be clear: I’m not blaming your team.',
        'You’ve been handling twice the normal ticket volume with the same headcount.',
        'I escalated the resource constraint so leadership can approve temporary backup rather than expecting you to work weekends.',
        'We’re on the same side—let’s use that visibility to get your team the help it needs.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn trấn an đồng nghiệp và trả lời 3 câu hỏi.', en: 'Listen to the reassurance clip and answer the 3 questions.' },
      ],
      voicePromptEn: 'I escalated the resource constraint so leadership can approve backup—we are on the same side here.',
      voicePromptVi: 'Mình báo cáo sự thiếu hụt nguồn lực để lãnh đạo duyệt thêm người hỗ trợ—chúng ta cùng một chiến tuyến mà.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing giọng điệu khách quan, không phán xét!', en: 'Day 5: Shadowing neutral, blameless escalation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w202d4-q1',
            question: { vi: 'Nhóm đồng nghiệp thực tế đang gặp áp lực gì?', en: 'What real pressure is the colleague’s team facing?' },
            options: ['Twice the normal ticket volume with the same headcount', 'Broken laptops', 'Lack of training'],
            correctIndex: 0,
            explanation: { vi: 'Khối lượng công việc tăng gấp đôi trong khi nhân sự giữ nguyên.', en: 'Twice the normal ticket volume with the same headcount.' },
          },
          {
            id: 'w202d4-q2',
            question: { vi: 'Mục đích thật của việc báo cáo lên lãnh đạo là gì?', en: 'What was the true goal of the escalation?' },
            options: ['To criticize the team', 'To get leadership to approve temporary backup', 'To cancel bonuses'],
            correctIndex: 1,
            explanation: { vi: 'Để lãnh đạo duyệt bổ sung nhân lực hỗ trợ tạm thời.', en: 'To get leadership to approve temporary backup.' },
          },
          {
            id: 'w202d4-q3',
            question: { vi: 'Thông điệp gắn kết cuối cùng là gì?', en: 'What is the closing message of solidarity?' },
            options: ['We are on the same side', 'You are on your own', 'Ask HR next time'],
            correctIndex: 0,
            explanation: { vi: 'Chúng ta cùng một chiến tuyến ("We’re on the same side").', en: 'We are on the same side.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w202-escalation-shadowing',
      title: { vi: 'Shadowing: Giọng điệu khách quan & Hướng giải pháp', en: 'Shadowing: Neutral Facts & Actionable Escalation' },
      subtitle: { vi: 'Giữ giọng đều, không cảm xúc tiêu cực', en: 'Keep vocal tone matter-of-fact and constructive' },
      goal: {
        vi: 'Đọc đuổi 4 câu báo cáo leo thang với ngữ điệu điềm tĩnh, khách quan và dứt khoát.',
        en: 'Shadow 4 escalation statements with a matter-of-fact, constructive delivery.',
      },
      intro: {
        vi: 'Khi nói về sự cố hay điểm nghẽn liên phòng ban, giọng điệu than phiền sẽ làm bạn mất điểm chuyên nghiệp. Hãy luyện giọng điệu trung lập, tập trung vào dữ liệu.',
        en: 'A complaining tone weakens your credibility. Practice a crisp, data-driven delivery.',
      },
      vocab: [
        { en: 'matter-of-fact', ipa: '/ˌmæt.ər.əvˈfækt/', vi: 'thực tế, khách quan, không cảm tính', example: 'Keep your tone matter-of-fact when presenting delays.', exampleVi: 'Hãy giữ giọng điệu khách quan, bám sát thực tế khi trình bày về sự chậm trễ.' },
      ],
      patterns: [
        {
          en: 'To keep [milestone] on track, we need [team/leader] to weigh in on [decision].',
          vi: 'Để giữ [cột mốc] đúng tiến độ, chúng tôi cần [nhóm/lãnh đạo] cho ý kiến chốt về [quyết định].',
        },
      ],
      pronunciation: [
        {
          sound: 'weigh in /weɪ ɪn/',
          ipa: '/weɪ ɪn/',
          tip: { vi: 'Đọc nối nhẹ /j/ sang "in": WEI-yin.', en: 'Link smoothly into "in": WAY-in.' },
          example: 'weigh in · matter-of-fact · visibility',
        },
      ],
      audioLines: [
        'I wanted to give you a quick heads-up before looping in the director for visibility.',
        'Bottom line: pending legal review is blocking our Thursday launch.',
        'I’m escalating this to highlight the resource constraint rather than to point fingers.',
        'To unblock the team today, we need leadership to weigh in on Option A or Option B.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu với tông giọng trung lập.', en: 'Listen and shadow the 4 lines with neutral pacing.' },
      ],
      voicePromptEn: 'To keep Thursday’s launch on track, we need leadership to weigh in on Option A or Option B today.',
      voicePromptVi: 'Để giữ lịch ra mắt thứ Năm đúng tiến độ, chúng tôi cần lãnh đạo chốt Phương án A hoặc B ngay hôm nay.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill báo cáo leo thang trong 6 giây!', en: 'Day 6: Speed Drill on blameless escalation!' },
    },
    {
      dayNumber: 6,
      slug: 'w202-escalation-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ báo cáo leo thang chuẩn B2', en: 'Speed Drill: Rapid Blameless Escalation' },
      subtitle: { vi: '5 tình huống gỡ nghẽn công việc', en: '5 timed escalation prompts' },
      goal: {
        vi: 'Phản xạ trong 6 giây để báo trước cho đồng nghiệp, trình bày theo cấu trúc Bottom Line và đề xuất lựa chọn gỡ nghẽn.',
        en: 'Respond in 6 seconds to give peers a heads-up, state the bottom line, and request a specific unblock decision.',
      },
      intro: {
        vi: 'Thực hành biến những câu than phiền thành lời báo cáo leo thang sắc bén, công bằng và có giải pháp!',
        en: 'Turn frustrating blockers into fair, high-impact escalations in 6 seconds!',
      },
      vocab: [
        { en: 'stuck in review', ipa: '/stʌk ɪn rɪˈvjuː/', vi: 'bị kẹt ở khâu xét duyệt', example: 'The contract has been stuck in review since Tuesday.', exampleVi: 'Hợp đồng bị kẹt ở khâu xét duyệt từ thứ Ba đến giờ.' },
      ],
      patterns: [
        {
          en: '[Deliverable] has been stuck in review for [days]; here is what we need to unblock it.',
          vi: '[Hạng mục] đã bị kẹt ở khâu duyệt [số ngày]; đây là điều chúng ta cần để gỡ nghẽn.',
        },
      ],
      pronunciation: [
        {
          sound: 'review /rɪˈvjuː/',
          ipa: '/rɪˈvjuː/',
          tip: { vi: 'Nhấn âm hai VYOO: ri-VYOO.', en: 'Stress VYOO: ri-VYOO.' },
          example: 'stuck in review · unblock · visibility',
        },
      ],
      audioLines: [
        'I’m escalating this for visibility, not to point fingers.',
        'Here are two options to unblock the release today.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'The vendor contract has been stuck in review for three days, and we need legal sign-off today to unblock onboarding.',
      voicePromptVi: 'Hợp đồng nhà cung cấp bị kẹt duyệt 3 ngày rồi, và chúng ta cần pháp chế ký hôm nay để gỡ nghẽn bước tiếp nhận.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai báo cáo điểm nghẽn lên Giám đốc Dự án!', en: 'Day 7: Blameless escalation role-play!' },
      speedDrill: [
        {
          id: 'w202-sd1',
          questionEn: 'Give a peer a heads-up before looping the VP into a delayed task.',
          questionVi: 'Báo trước cho đồng nghiệp trước khi thêm Phó Chủ tịch vào luồng việc bị trễ.',
          responseSeconds: 6,
          modelAnswerEn: 'Before I loop the VP in for visibility, I wanted to give you a heads-up and align on how we frame the delay.',
          hintVi: 'Dùng "loop in", "visibility" và "heads-up".',
        },
        {
          id: 'w202-sd2',
          questionEn: 'Open an escalation to your VP using the Bottom Line structure.',
          questionVi: 'Mở đầu báo cáo leo thang lên VP bằng cấu trúc Bottom Line.',
          responseSeconds: 6,
          modelAnswerEn: 'Bottom line: pending security approval is blocking tomorrow’s launch, and we need a decision between two options.',
          hintVi: 'Dùng "Bottom line:" và nêu tác động.',
        },
        {
          id: 'w202-sd3',
          questionEn: 'Reassure a sensitive colleague that your escalation is not personal blame.',
          questionVi: 'Trấn an đồng nghiệp đang nhạy cảm rằng việc báo cáo lên trên không phải đổ lỗi cá nhân.',
          responseSeconds: 6,
          modelAnswerEn: 'I escalated the resource constraint to get your team backup, not to point fingers—we are on the same side.',
          hintVi: 'Dùng "resource constraint", "point fingers", "same side".',
        },
        {
          id: 'w202-sd4',
          questionEn: 'Ask leadership to choose between expediting approval or moving the deadline.',
          questionVi: 'Đề nghị lãnh đạo chọn giữa việc thúc đẩy duyệt gấp hoặc lùi hạn chót.',
          responseSeconds: 6,
          modelAnswerEn: 'To unblock us today, do you prefer expediting the review or shifting the launch to Monday?',
          hintVi: 'Dùng "unblock" và 2 lựa chọn rõ ràng.',
        },
        {
          id: 'w202-sd5',
          questionEn: 'Explain why you are escalating after 48 hours of no response.',
          questionVi: 'Giải thích lý do bạn báo cáo lên trên sau 48 giờ không có phản hồi.',
          responseSeconds: 5,
          modelAnswerEn: 'Since this has been stuck in review for forty-eight hours, I am escalating it for visibility to protect our milestone.',
          hintVi: 'Dùng "stuck in review" và "protect our milestone".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w202-escalation-roleplay',
      title: { vi: 'Nhập vai: Báo cáo leo thang không đổ lỗi với Giám đốc', en: 'Role-Play: Escalating a Cross-Team Blocker to Leadership' },
      subtitle: { vi: '6 lượt trao đổi giữ hòa khí liên phòng ban', en: '6-turn escalation call with Director Morgan' },
      goal: {
        vi: 'Trình bày điểm nghẽn liên phòng ban cho Giám đốc Morgan một cách trung lập, bảo vệ uy tín nhóm bạn bè và chốt quyết định gỡ nghẽn.',
        en: 'Present a cross-team blocker to Director Morgan neutrally, protect peer relationships, and secure a decision.',
      },
      intro: {
        vi: 'Khâu duyệt pháp lý cho chiến dịch lớn bị kẹt 4 ngày vì nhóm Pháp chế đang quá tải. Hãy báo cáo lên Giám đốc Morgan để xin giải pháp mà không đổ lỗi cho Pháp chế!',
        en: 'Legal sign-off for a major campaign has been stuck for 4 days because Legal is swamped. Escalate to Director Morgan without throwing Legal under the bus!',
      },
      vocab: [
        { en: 'fast-track', ipa: '/ˈfæst.træk/', vi: 'ưu tiên xử lý nhanh theo luồng riêng', example: 'Could we fast-track the standard NDA so marketing can launch?', exampleVi: 'Ta có thể đưa thỏa thuận bảo mật chuẩn vào luồng xử lý nhanh để marketing kịp chạy không?' },
      ],
      patterns: [
        {
          en: 'Rather than a performance issue, it’s a bandwidth bottleneck—could we fast-track [item]?',
          vi: 'Đây không phải vấn đề năng lực mà là điểm nghẽn công suất—chúng ta có thể xử lý nhanh [hạng mục] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'fast-track /ˈfæst.træk/',
          ipa: '/ˈfæst.træk/',
          tip: { vi: 'Nhấn âm đầu FAST: FAST-trak.', en: 'Stress FAST: FAST-trak.' },
          example: 'fast-track · bandwidth · visibility',
        },
      ],
      audioLines: [
        'It’s a bandwidth bottleneck, not a lack of effort from Legal.',
        'Could we fast-track this agreement to keep Monday’s launch intact?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại báo cáo leo thang với Morgan.', en: 'Complete the 6-turn escalation dialogue with Morgan.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'It is a pure bandwidth bottleneck rather than a performance issue, so could we fast-track the standard contract?',
      voicePromptVi: 'Đây thuần túy là điểm nghẽn công suất chứ không phải vấn đề năng lực, nên mình đưa hợp đồng chuẩn vào luồng nhanh được không?',
      nextDayTeaser: { vi: 'Tuần 203: Họp rút kinh nghiệm sau sự cố (Post-Mortems & Lessons Learned)!', en: 'Week 203: Post-Mortems & Lessons Learned!' },
      rolePlay: {
        scenario: { vi: 'Báo cáo điểm nghẽn duyệt hợp đồng lên Giám đốc Morgan mà không đổ lỗi cho nhóm Pháp chế.', en: 'Escalating a 4-day contract review bottleneck to Director Morgan without blaming Legal.' },
        partnerName: 'Morgan',
        learnerRole: 'Campaign Operations Lead',
        lines: [
          { speaker: 'partner', en: 'Thanks for setting up this quick check-in. What’s the urgent blocker on Monday’s campaign?', vi: 'Cảm ơn bạn đã đặt lịch họp nhanh. Điểm nghẽn gấp của chiến dịch thứ Hai là gì vậy?' },
          { speaker: 'learner', en: 'Bottom line: the partner agreement has been stuck in legal review for four days, which blocks us from booking Monday’s media spend. I’m escalating this for visibility so we can unblock it today.', vi: 'Tóm lại: hợp đồng đối tác bị kẹt ở khâu duyệt pháp lý 4 ngày rồi, khiến chúng tôi chưa đặt được ngân sách truyền thông thứ Hai. Tôi báo cáo để anh nắm tình hình và giúp gỡ nghẽn hôm nay.', hint: { vi: 'Mở đầu bằng "Bottom line:", nêu tác động và lý do "visibility".', en: 'Open with "Bottom line:", state impact and visibility.' } },
          { speaker: 'partner', en: 'Four days? Is Legal dropping the ball on our priority?', vi: '4 ngày cơ à? Bên Pháp chế lơ là việc ưu tiên của mình sao?' },
          { speaker: 'learner', en: 'Not at all—I checked in with them first. They’re handling three enterprise renewals this week, so it’s purely a bandwidth constraint, not a lack of effort.', vi: 'Không hề ạ—em đã trao đổi trước với họ rồi. Tuần này họ đang gánh ba hợp đồng doanh nghiệp lớn, nên đây thuần túy là giới hạn công suất chứ không phải thiếu cố gắng.', hint: { vi: 'Bảo vệ đồng nghiệp bằng "bandwidth constraint" và nhắc đã trao đổi trước.', en: 'Defend peers by citing bandwidth constraint and prior check-in.' } },
          { speaker: 'partner', en: 'Got it—glad you clarified. What decision do you need from me right now?', vi: 'Hiểu rồi—may mà bạn làm rõ. Giờ bạn cần tôi quyết định việc gì?' },
          { speaker: 'learner', en: 'We have two options: Option A is fast-tracking this standard template with outside counsel today; Option B is shifting Monday’s media launch to Wednesday. Which would you like us to take?', vi: 'Có hai phương án ạ: Phương án A là nhờ cố vấn ngoài xử lý nhanh mẫu chuẩn này ngay hôm nay; Phương án B là dời lịch chạy truyền thông thứ Hai sang thứ Tư. Anh chọn phương án nào?', hint: { vi: 'Đưa 2 lựa chọn rõ ràng để Morgan chốt.', en: 'Present two clear options for Morgan to decide.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w202-c1', label: { vi: 'Cấu trúc Bottom Line rõ ràng', en: 'Bottom-Line Structure' }, description: { vi: 'Nêu điểm nghẽn và tác động kinh doanh ngay từ đầu.', en: 'States the blocker and business impact upfront.' }, maxPoints: 5 },
        { id: 'w202-c2', label: { vi: 'Ngôn ngữ trung lập không đổ lỗi', en: 'Blameless Framing' }, description: { vi: 'Quy về giới hạn nguồn lực/quy trình thay vì chỉ trích đồng nghiệp.', en: 'Attributes delays to capacity/process rather than blaming peers.' }, maxPoints: 5 },
        { id: 'w202-c3', label: { vi: 'Đưa ra phương án để cấp trên chốt', en: 'Decision-Ready Options' }, description: { vi: 'Trình bày 2 lựa chọn cụ thể để gỡ nghẽn.', en: 'Presents two concrete options to unblock progress.' }, maxPoints: 5 },
        { id: 'w202-c4', label: { vi: 'Giọng điệu chuyên nghiệp, khách quan', en: 'Matter-of-Fact Tone' }, description: { vi: 'Giữ phong thái điềm tĩnh, xây dựng.', en: 'Maintains a calm, constructive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_203 = buildWeekLessons({
  weekNumber: 203,
  level: 'Level B1→B2',
  weekTitleVi: 'Họp rút kinh nghiệm sau sự cố',
  weekTitleEn: 'Post-Mortems & Lessons Learned',
  days: [
    {
      dayNumber: 1,
      slug: 'w203-blameless-postmortem-core',
      title: { vi: 'Văn hóa Post-Mortem không đổ lỗi: Học từ thất bại', en: 'Blameless Post-Mortem Culture: Learning from Failure' },
      subtitle: { vi: 'post-mortem, hindsight, psychological safety, takeaway, preventive', en: 'Turn painful incidents into lasting team improvements' },
      goal: {
        vi: 'Hiểu và sử dụng bộ từ vựng chuẩn B2 cho buổi họp rút kinh nghiệm (post-mortem / retrospective) tập trung vào cải tiến hệ thống.',
        en: 'Use B2 post-mortem vocabulary to lead constructive, system-focused reviews.',
      },
      intro: {
        vi: 'Sau khi dập lửa xong, điều phân biệt đội ngũ xuất sắc với đội ngũ trung bình là buổi họp Post-Mortem. Nếu buổi họp biến thành phiên tòa phán xét, lần sau mọi người sẽ giấu lỗi. Tuần 203 giúp bạn dẫn dắt buổi họp rút kinh nghiệm đầy tính xây dựng.',
        en: 'After putting out a fire, great teams run a blameless post-mortem. If reviews feel like a trial, people hide mistakes next time.',
      },
      vocab: [
        { en: 'post-mortem', ipa: '/ˌpoʊstˈmɔːr.təm/', vi: 'buổi họp mổ xẻ rút kinh nghiệm sau sự cố', example: 'We are holding a blameless post-mortem tomorrow at ten.', exampleVi: 'Sáng mai lúc 10 giờ chúng ta sẽ họp rút kinh nghiệm không đổ lỗi.' },
        { en: 'hindsight', ipa: '/ˈhaɪnd.saɪt/', vi: 'nhìn lại sau khi sự việc đã xảy ra', example: 'In hindsight, we should have run a smaller pilot first.', exampleVi: 'Nhìn lại thì lẽ ra ta nên chạy thử nghiệm nhỏ trước.' },
        { en: 'psychological safety', ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/', vi: 'sự an toàn tâm lý (dám nói thật mà không sợ bị trù dập)', example: 'Psychological safety encourages engineers to flag risks early.', exampleVi: 'Sự an toàn tâm lý khuyến khích kỹ sư báo rủi ro sớm.' },
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'bài học cốt lõi rút ra', example: 'Our biggest takeaway is that manual checklists fail under stress.', exampleVi: 'Bài học lớn nhất là danh sách kiểm tra thủ công dễ sót khi căng thẳng.' },
        { en: 'preventive measure', ipa: '/prɪˈven.tɪv ˈmeʒ.ər/', vi: 'biện pháp phòng ngừa', example: 'We documented three preventive measures with clear owners.', exampleVi: 'Chúng tôi đã ghi nhận ba biện pháp phòng ngừa kèm người phụ trách rõ ràng.' },
      ],
      patterns: [
        {
          en: 'In hindsight, [choice A] left us exposed; our key takeaway is to [preventive measure].',
          vi: 'Nhìn lại thì [lựa chọn A] khiến ta dễ gặp rủi ro; bài học chính là phải [biện pháp phòng ngừa].',
          note: { vi: 'Rất tự nhiên khi chia sẻ bài học mà không tự trách hay đổ lỗi.', en: 'Natural way to frame lessons learned without blame.' },
        },
      ],
      pronunciation: [
        {
          sound: 'hindsight /ˈhaɪnd.saɪt/',
          ipa: '/ˈhaɪnd.saɪt/',
          tip: { vi: 'Nhấn âm đầu HIND: HAIND-sait.', en: 'Stress HIND: HIND-site.' },
          example: 'hindsight · takeaway · preventive',
        },
      ],
      audioLines: [
        'Welcome to our blameless post-mortem—our goal today is learning, not blaming.',
        'We assume everyone made the best decision they could with the information available at the time.',
        'In hindsight, launching without a rollback dry run left us exposed.',
        'Our top takeaway is turning that manual step into an automated preventive measure.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu buổi họp Post-Mortem.', en: 'Listen to the 4 post-mortem opening lines.' },
        { vi: 'Thu âm 1 bài học rút ra dùng "In hindsight" và "takeaway".', en: 'Record a takeaway using "In hindsight" and "takeaway".' },
      ],
      voicePromptEn: 'In hindsight, skipping the dry run left us exposed, so our key takeaway is automating that preventive check.',
      voicePromptVi: 'Nhìn lại thì việc bỏ qua chạy thử khiến ta gặp rủi ro, nên bài học chính là tự động hóa bước kiểm tra phòng ngừa đó.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe buổi họp rút kinh nghiệm phân tích cái gì tốt và cái gì cần sửa!', en: 'Day 2: Listening to a balanced "What went well / What didn’t" review!' },
    },
    {
      dayNumber: 2,
      slug: 'w203-balanced-retrospective',
      title: { vi: 'Nghe hiểu: Cân bằng giữa điểm tốt & điểm cần cải thiện', en: 'Listening: What Went Well vs. Where We Stumbled' },
      subtitle: { vi: 'silver lining, detection time, communication lag, refine', en: 'Capture both strengths and gaps in an incident review' },
      goal: {
        vi: 'Nghe hiểu một buổi họp rút kinh nghiệm cân bằng: ghi nhận những gì nhóm đã phản ứng tốt bên cạnh những lỗ hổng cần vá.',
        en: 'Follow a balanced post-mortem that recognizes fast response wins alongside process gaps.',
      },
      intro: {
        vi: 'Họp rút kinh nghiệm không chỉ toàn chuyện tiêu cực. Ghi nhận những điểm nhóm đã làm tốt (như phát hiện lỗi nhanh, phối hợp nhịp nhàng) giúp giữ tinh thần đồng đội.',
        en: 'Post-mortems should not be 100% negative. Recognizing what worked well keeps morale strong while fixing gaps.',
      },
      vocab: [
        { en: 'detection time', ipa: '/dɪˈtek.ʃən taɪm/', vi: 'thời gian phát hiện sự cố', example: 'Our automated alerts cut detection time down to two minutes.', exampleVi: 'Cảnh báo tự động đã rút ngắn thời gian phát hiện xuống còn 2 phút.' },
        { en: 'silver lining', ipa: '/ˌsɪl.vər ˈlaɪ.nɪŋ/', vi: 'điểm sáng tích cực (trong tình huống xấu)', example: 'The silver lining was how smoothly Support handled user questions.', exampleVi: 'Điểm sáng là bộ phận Hỗ trợ đã trả lời khách hàng rất nhịp nhàng.' },
      ],
      patterns: [
        {
          en: 'On the positive side, [strength]; where we stumbled was [gap].',
          vi: 'Về mặt tích cực, [điểm mạnh]; chỗ chúng ta vấp phải là [lỗ hổng].',
        },
      ],
      pronunciation: [
        {
          sound: 'detection /dɪˈtek.ʃən/',
          ipa: '/dɪˈtek.ʃən/',
          tip: { vi: 'Nhấn âm hai TEK: di-TEK-shən.', en: 'Stress TEK: di-TEK-shuhn.' },
          example: 'detection time · silver lining · refine',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Facilitator', text: 'Let’s start with what went well during Tuesday’s outage. Any bright spots?' },
        { speaker: 'B', speakerLabel: 'Engineer', text: 'On the positive side, our monitoring cut detection time to under three minutes, and the rollback worked cleanly.' },
        { speaker: 'A', speakerLabel: 'Facilitator', text: 'Great. Now, where did we stumble?' },
        { speaker: 'B', speakerLabel: 'Engineer', text: 'There was a twenty-minute communication lag before we updated the public status page—we need to refine who owns that first post.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the review and answer the 3 questions.' },
      ],
      voicePromptEn: 'On the positive side, detection time was under three minutes; where we stumbled was the twenty-minute communication lag.',
      voicePromptVi: 'Về mặt tích cực, thời gian phát hiện dưới 3 phút; chỗ ta vấp là độ trễ truyền thông mất 20 phút.',
      nextDayTeaser: { vi: 'Ngày 3: Tránh "ảo giác biết trước" (Hindsight bias) khi đánh giá quyết định cũ!', en: 'Day 3: Avoiding hindsight bias in post-mortems!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe buổi họp và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w203d2-q1',
            question: { vi: 'Điểm nào nhóm đã làm rất tốt trong sự cố thứ Ba?', en: 'What went well during Tuesday’s outage?' },
            options: ['Detection time was under three minutes and rollback worked cleanly', 'Nobody noticed the outage', 'They skipped testing'],
            correctIndex: 0,
            explanation: { vi: 'Thời gian phát hiện dưới 3 phút và thao tác quay lui chạy mượt.', en: 'Monitoring cut detection time under 3 minutes and rollback worked cleanly.' },
          },
          {
            id: 'w203d2-q2',
            question: { vi: 'Lỗ hổng chính xảy ra ở khâu nào?', en: 'Where did the team stumble?' },
            options: ['Server hardware', 'A 20-minute communication lag updating the status page', 'Customer refunds'],
            correctIndex: 1,
            explanation: { vi: 'Bị trễ 20 phút trước khi cập nhật trang trạng thái công khai.', en: 'A twenty-minute communication lag before updating the public status page.' },
          },
          {
            id: 'w203d2-q3',
            question: { vi: 'Họ cần cải thiện điều gì tiếp theo?', en: 'What do they need to refine?' },
            options: ['Who owns that first public status post', 'Changing cloud providers', 'Hiring ten new engineers'],
            correctIndex: 0,
            explanation: { vi: 'Làm rõ ai là người phụ trách đăng thông báo đầu tiên.', en: 'Clarify who owns that first public post.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w203-avoiding-hindsight-bias',
      title: { vi: 'Tránh phán xét kiểu "Biết thế đã..." (Hindsight Bias)', en: 'Avoiding Hindsight Bias in Post-Incident Reviews' },
      subtitle: { vi: 'context at the time, reasonable call, systemic gap, fair assessment', en: 'Evaluate past decisions fairly based on what was known then' },
      goal: {
        vi: 'Biết cách bảo vệ sự công bằng trong buổi họp bằng cách nhắc mọi người đặt mình vào bối cảnh thông tin tại thời điểm sự cố.',
        en: 'Keep reviews fair by reminding participants to judge decisions using the context available at the time.',
      },
      intro: {
        vi: 'Sau khi mọi chuyện đã rõ, rất dễ nói "Sao lúc đó không thấy?". Đó gọi là Hindsight Bias. Ở trình độ B2, bạn biết cách kéo cả phòng về góc nhìn công bằng.',
        en: 'Once all facts are known, it is easy to say "Why didn’t they see that?" That is hindsight bias. Learn to keep reviews fair.',
      },
      vocab: [
        { en: 'hindsight bias', ipa: '/ˈhaɪnd.saɪt ˈbaɪ.əs/', vi: 'thiên kiến nhận thức muộn (đã biết kết quả rồi mới phán)', example: 'Watch out for hindsight bias when reviewing decisions made under pressure.', exampleVi: 'Hãy cẩn thận với thiên kiến nhận thức muộn khi đánh giá quyết định lúc căng thẳng.' },
        { en: 'reasonable call', ipa: '/ˈriː.zən.ə.bəl kɔːl/', vi: 'quyết định hợp lý (trong hoàn cảnh lúc đó)', example: 'Given the alerts we had at two a.m., waiting ten minutes was a reasonable call.', exampleVi: 'Với cảnh báo lúc 2 giờ sáng khi đó, chờ 10 phút là một quyết định hợp lý.' },
      ],
      patterns: [
        {
          en: 'Given what we knew at the time, [decision] was a reasonable call—the real gap was [missing signal].',
          vi: 'Xét trên những gì ta biết lúc đó, [quyết định] là hợp lý—lỗ hổng thực sự nằm ở [tín hiệu bị thiếu].',
        },
      ],
      pronunciation: [
        {
          sound: 'reasonable /ˈriː.zən.ə.bəl/',
          ipa: '/ˈriː.zən.ə.bəl/',
          tip: { vi: 'Thường đọc gọn 3 âm tiết: REEZ-nə-bəl.', en: 'Often reduced to 3 syllables: REEZ-nuh-buhl.' },
          example: 'reasonable call · hindsight bias',
        },
      ],
      audioLines: [
        'It’s easy to look back now and wonder why the on-call engineer didn’t restart the cache sooner.',
        'But given what she knew at three a.m., waiting to gather logs was a completely reasonable call.',
        'Rather than judging the choice with hindsight bias, let’s ask why the dashboard didn’t show the cache alert clearly.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu phân tích công bằng và trả lời 3 câu hỏi.', en: 'Listen to the 3 lines and answer the 3 questions.' },
      ],
      voicePromptEn: 'Given what we knew at the time, waiting to gather logs was a reasonable call; the real gap was the missing alert.',
      voicePromptVi: 'Xét trên những gì ta biết lúc đó, chờ thu thập log là quyết định hợp lý; lỗ hổng thật sự là thiếu cảnh báo.',
      nextDayTeaser: { vi: 'Ngày 4: Biến bài học thành đầu việc cụ thể có hạn chót (Actionable Follow-ups)!', en: 'Day 4: Turning lessons into concrete action items!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w203d3-q1',
            question: { vi: 'Kỹ sư trực ca lúc 3 giờ sáng đã quyết định làm gì?', en: 'What did the on-call engineer decide to do at 3 a.m.?' },
            options: ['Wait to gather logs before restarting the cache', 'Ignore the alert and sleep', 'Delete the database'],
            correctIndex: 0,
            explanation: { vi: 'Chờ thu thập nhật ký lỗi trước khi khởi động lại bộ nhớ đệm.', en: 'Wait to gather logs before restarting the cache.' },
          },
          {
            id: 'w203d3-q2',
            question: { vi: 'Người nói đánh giá quyết định đó thế nào?', en: 'How does the speaker judge that choice?' },
            options: ['Careless', 'A completely reasonable call given the info at 3 a.m.', 'Unprofessional'],
            correctIndex: 1,
            explanation: { vi: 'Là một quyết định hoàn toàn hợp lý với thông tin lúc 3 giờ sáng.', en: 'A completely reasonable call given what she knew at 3 a.m.' },
          },
          {
            id: 'w203d3-q3',
            question: { vi: 'Câu hỏi đúng nên đặt ra là gì?', en: 'What is the better question to ask instead?' },
            options: ['Why didn’t the dashboard show the cache alert clearly?', 'Who hired the engineer?', 'Why did we launch at all?'],
            correctIndex: 0,
            explanation: { vi: 'Tại sao bảng điều khiển không hiển thị cảnh báo bộ nhớ đệm rõ ràng.', en: 'Why the dashboard didn’t show the cache alert clearly.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w203-actionable-follow-ups',
      title: { vi: 'Chốt đầu việc sau Post-Mortem để lỗi không lặp lại', en: 'Turning Post-Mortem Insights into Owned Action Items' },
      subtitle: { vi: 'owner, due date, track progress, close the loop', en: 'Ensure lessons learned actually get implemented' },
      goal: {
        vi: 'Biết cách kết thúc buổi họp rút kinh nghiệm bằng việc gắn tên người phụ trách, hạn chót và lịch kiểm tra lại cho từng bài học.',
        en: 'Close post-mortems by assigning owners, due dates, and follow-up checks to every preventive measure.',
      },
      intro: {
        vi: 'Một bản tài liệu "Lessons Learned" viết xong rồi cất vào ngăn kéo là vô nghĩa. Hãy học cách chốt trách nhiệm thực thi rõ ràng.',
        en: 'A lessons-learned doc that sits in a folder changes nothing. Learn to lock in owners and due dates.',
      },
      vocab: [
        { en: 'close the loop', ipa: '/kloʊz ðə luːp/', vi: 'khép kín vòng xử lý (kiểm tra lại cho tới khi xong hẳn)', example: 'Let us check back in two weeks to close the loop on these action items.', exampleVi: 'Hai tuần nữa hãy kiểm tra lại để khép kín các đầu việc này nhé.' },
        { en: 'follow-through', ipa: '/ˈfɑː.loʊ.θruː/', vi: 'sự theo đuổi thực hiện đến cùng', example: 'Great post-mortems depend on consistent follow-through.', exampleVi: 'Buổi họp rút kinh nghiệm hiệu quả phụ thuộc vào việc theo sát thực hiện đến cùng.' },
      ],
      patterns: [
        {
          en: 'To make sure this leads to real change, every takeaway needs an owner, a due date, and a check-in to close the loop.',
          vi: 'Để việc này tạo ra thay đổi thật sự, mỗi bài học cần có người phụ trách, hạn chót và lịch kiểm tra lại để khép kín.',
        },
      ],
      pronunciation: [
        {
          sound: 'follow-through /ˈfɑː.loʊ.θruː/',
          ipa: '/ˈfɑː.loʊ.θruː/',
          tip: { vi: 'Nhấn âm đầu FAH, đọc rõ /θ/ ở "through": FAH-lou-throo.', en: 'Stress FAH and articulate /θ/ in "through".' },
          example: 'follow-through · close the loop',
        },
      ],
      audioLines: [
        'We’ve captured great insights today, and now we need strong follow-through.',
        'Action item one: Priya owns automating the status page trigger by next Wednesday.',
        'Action item two: Leo will add the cache alert to our main dashboard by Friday.',
        'Let’s schedule a fifteen-minute check-in in two weeks to close the loop.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chốt đầu việc và trả lời 3 câu hỏi.', en: 'Listen to the closing action items and answer the 3 questions.' },
      ],
      voicePromptEn: 'To ensure strong follow-through, every preventive measure needs a clear owner, a due date, and a check-in to close the loop.',
      voicePromptVi: 'Để đảm bảo thực hiện đến cùng, mỗi biện pháp phòng ngừa cần có người phụ trách rõ, hạn chót và buổi kiểm tra lại.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing dẫn dắt buổi họp rút kinh nghiệm!', en: 'Day 5: Shadowing a post-mortem facilitator!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w203d4-q1',
            question: { vi: 'Priya phụ trách đầu việc gì?', en: 'What action item does Priya own?' },
            options: ['Automating the status page trigger by next Wednesday', 'Adding a cache alert', 'Emailing clients'],
            correctIndex: 0,
            explanation: { vi: 'Tự động hóa kích hoạt trang trạng thái trước thứ Tư tuần sau.', en: 'Automating the status page trigger by next Wednesday.' },
          },
          {
            id: 'w203d4-q2',
            question: { vi: 'Leo cần hoàn thành việc gì trước thứ Sáu?', en: 'What will Leo complete by Friday?' },
            options: ['Writing a blog post', 'Adding the cache alert to the main dashboard', 'Hiring backup staff'],
            correctIndex: 1,
            explanation: { vi: 'Thêm cảnh báo bộ nhớ đệm vào bảng điều khiển chính.', en: 'Adding the cache alert to the main dashboard.' },
          },
          {
            id: 'w203d4-q3',
            question: { vi: 'Khi nào nhóm sẽ họp nhanh 15 phút để "close the loop"?', en: 'When will the team meet to close the loop?' },
            options: ['In two weeks', 'Tomorrow morning', 'Next quarter'],
            correctIndex: 0,
            explanation: { vi: 'Sau hai tuần nữa.', en: 'In two weeks.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w203-postmortem-shadowing',
      title: { vi: 'Shadowing: Dẫn dắt buổi họp rút kinh nghiệm', en: 'Shadowing: Facilitating a Blameless Post-Mortem' },
      subtitle: { vi: 'Giọng điệu cởi mở, khuyến khích an toàn tâm lý', en: 'Project openness and forward-looking focus' },
      goal: {
        vi: 'Đọc đuổi trôi chảy 4 câu dẫn dắt buổi họp post-mortem với ngữ điệu thân thiện, khuyến khích mọi người nói thật.',
        en: 'Shadow 4 facilitator lines with an encouraging, non-judgmental tone.',
      },
      intro: {
        vi: 'Người điều phối buổi họp rút kinh nghiệm cần giọng điệu mở, không phán xét để mọi người thấy an toàn chia sẻ sai sót. Hãy luyện theo 4 câu mẫu sau.',
        en: 'A post-mortem facilitator needs an open, non-judgmental tone so people speak honestly. Shadow these 4 lines.',
      },
      vocab: [
        { en: 'facilitate', ipa: '/fəˈsɪl.ə.teɪt/', vi: 'điều phối, dẫn dắt (cuộc họp)', example: 'Neutral language helps you facilitate tough reviews smoothly.', exampleVi: 'Ngôn ngữ trung lập giúp bạn điều phối các buổi họp khó một cách suôn sẻ.' },
      ],
      patterns: [
        {
          en: 'Rather than asking who missed it, let’s ask how our system can catch it automatically.',
          vi: 'Thay vì hỏi ai đã bỏ sót, hãy hỏi làm sao để hệ thống của mình tự động bắt được lỗi đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'facilitate /fəˈsɪl.ə.teɪt/',
          ipa: '/fəˈsɪl.ə.teɪt/',
          tip: { vi: 'Nhấn âm hai SIL: fə-SIL-ə-teit.', en: 'Stress SIL: fuh-SIL-uh-tate.' },
          example: 'facilitate · hindsight · follow-through',
        },
      ],
      audioLines: [
        'Our goal in this post-mortem is learning from the system, not blaming individuals.',
        'On the positive side, our team detected the issue quickly and mitigated user impact.',
        'Given what we knew at the time, that was a reasonable call—now let’s fix the missing alert.',
        'Let’s assign an owner and due date to each takeaway so we can close the loop in two weeks.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu điều phối buổi họp.', en: 'Listen and shadow the 4 facilitator lines.' },
      ],
      voicePromptEn: 'Rather than asking who missed it, let us ask how our system can catch it automatically next time.',
      voicePromptVi: 'Thay vì hỏi ai đã bỏ sót, hãy hỏi làm sao để hệ thống tự động bắt được lỗi đó vào lần sau.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill dẫn dắt buổi họp rút kinh nghiệm!', en: 'Day 6: Speed Drill on post-mortem facilitation!' },
    },
    {
      dayNumber: 6,
      slug: 'w203-postmortem-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ điều phối Post-Mortem', en: 'Speed Drill: Blameless Post-Mortem Prompts' },
      subtitle: { vi: '5 tình huống giữ buổi họp đi đúng hướng', en: '5 timed facilitation prompts' },
      goal: {
        vi: 'Phản xạ trong 6 giây để thiết lập an toàn tâm lý, chặn thiên kiến nhận thức muộn và chốt đầu việc thực thi.',
        en: 'Respond in 6 seconds to set psychological safety, counter hindsight bias, and lock in action items.',
      },
      intro: {
        vi: 'Khi một thành viên bắt đầu tự trách hoặc đổ lỗi trong buổi họp, bạn cần can thiệp khéo ngay trong vài giây. Luyện ngay 5 tình huống sau!',
        en: 'When someone starts blaming in a review, step in within seconds. Drill these 5 prompts!',
      },
      vocab: [
        { en: 'constructive', ipa: '/kənˈstrʌk.tɪv/', vi: 'mang tính xây dựng', example: 'Let us keep our feedback constructive and focused on the process.', exampleVi: 'Hãy giữ góp ý mang tính xây dựng và tập trung vào quy trình.' },
      ],
      patterns: [
        {
          en: 'Let’s keep this constructive and focus on what preventive measure we can add.',
          vi: 'Hãy giữ trao đổi mang tính xây dựng và tập trung vào biện pháp phòng ngừa ta có thể thêm.',
        },
      ],
      pronunciation: [
        {
          sound: 'constructive /kənˈstrʌk.tɪv/',
          ipa: '/kənˈstrʌk.tɪv/',
          tip: { vi: 'Nhấn âm hai STRUK: kən-STRUK-tiv.', en: 'Stress STRUK: kuhn-STRUK-tiv.' },
          example: 'constructive · preventive · takeaway',
        },
      ],
      audioLines: [
        'In hindsight, we can see the gap—let’s turn it into a preventive measure.',
        'Every takeaway needs an owner and a due date.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Let us keep this constructive and turn our main takeaway into an owned preventive measure.',
      voicePromptVi: 'Hãy giữ trao đổi mang tính xây dựng và biến bài học chính thành biện pháp phòng ngừa có người phụ trách.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chủ trì buổi họp rút kinh nghiệm sau sự cố!', en: 'Day 7: Post-mortem facilitation role-play!' },
      speedDrill: [
        {
          id: 'w203-sd1',
          questionEn: 'Open a post-mortem meeting by setting a blameless tone.',
          questionVi: 'Mở đầu buổi họp rút kinh nghiệm bằng cách thiết lập tinh thần không đổ lỗi.',
          responseSeconds: 6,
          modelAnswerEn: 'Welcome everyone—our goal in this post-mortem is learning from the system, not blaming individuals.',
          hintVi: 'Dùng "post-mortem", "learning", "not blaming".',
        },
        {
          id: 'w203-sd2',
          questionEn: 'Ask the room to share both what went well and where you stumbled.',
          questionVi: 'Mời cả nhóm chia sẻ cả điểm làm tốt lẫn chỗ còn vấp.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us look at both sides: on the positive side what worked well, and where did we stumble?',
          hintVi: 'Dùng "On the positive side" và "where did we stumble".',
        },
        {
          id: 'w203-sd3',
          questionEn: 'Counter hindsight bias when someone says: "Why didn’t he know the server was full?"',
          questionVi: 'Ngăn thiên kiến nhận thức muộn khi có người hỏi: "Sao lúc đó anh ấy không biết server đầy?"',
          responseSeconds: 6,
          modelAnswerEn: 'Given what he knew at the time, that was a reasonable call—let us fix the missing alert instead of using hindsight bias.',
          hintVi: 'Dùng "Given what he knew at the time" và "reasonable call".',
        },
        {
          id: 'w203-sd4',
          questionEn: 'Summarize a takeaway from a missed manual checklist.',
          questionVi: 'Tóm tắt một bài học rút ra từ việc sót danh sách kiểm tra thủ công.',
          responseSeconds: 6,
          modelAnswerEn: 'Our biggest takeaway is that manual checklists fail under stress, so we need an automated safeguard.',
          hintVi: 'Dùng "takeaway" và "automated safeguard".',
        },
        {
          id: 'w203-sd5',
          questionEn: 'Close the meeting by ensuring strong follow-through.',
          questionVi: 'Kết thúc cuộc họp bằng việc chốt người phụ trách và lịch kiểm tra lại.',
          responseSeconds: 6,
          modelAnswerEn: 'To ensure follow-through, every action item now has an owner and due date, and we will check in in two weeks to close the loop.',
          hintVi: 'Dùng "follow-through" và "close the loop".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w203-postmortem-roleplay',
      title: { vi: 'Nhập vai: Chủ trì buổi họp rút kinh nghiệm sau sự cố', en: 'Role-Play: Leading a Blameless Post-Mortem' },
      subtitle: { vi: '6 lượt điều phối nhóm sau sự cố mất dữ liệu tạm thời', en: '6-turn review with Engineer Jamie' },
      goal: {
        vi: 'Điều phối trọn vẹn buổi họp rút kinh nghiệm: tạo an toàn tâm lý, chặn đổ lỗi, ghi nhận điểm sáng và chốt action item có hạn chót.',
        en: 'Facilitate a post-mortem: establish safety, counter hindsight bias, recognize wins, and lock in owned follow-ups.',
      },
      intro: {
        vi: 'Kỹ sư Jamie đang cảm thấy có lỗi vì sự cố cấu hình nhầm hôm qua. Hãy chủ trì buổi họp rút kinh nghiệm sao cho Jamie cảm thấy an toàn chia sẻ và cả nhóm rút ra cải tiến thực chất!',
        en: 'Engineer Jamie feels guilty about yesterday’s misconfiguration. Lead a blameless review that turns guilt into systemic improvement!',
      },
      vocab: [
        { en: 'guardrail', ipa: '/ˈɡɑːrd.reɪl/', vi: 'hàng rào bảo vệ (trong quy trình/hệ thống)', example: 'Adding a config guardrail prevents accidental deletions.', exampleVi: 'Thêm hàng rào bảo vệ cấu hình giúp ngăn việc xóa nhầm.' },
      ],
      patterns: [
        {
          en: 'Instead of relying on memory, let’s build a [guardrail] into the workflow.',
          vi: 'Thay vì dựa vào trí nhớ con người, hãy xây một [hàng rào bảo vệ] ngay trong quy trình.',
        },
      ],
      pronunciation: [
        {
          sound: 'guardrail /ˈɡɑːrd.reɪl/',
          ipa: '/ˈɡɑːrd.reɪl/',
          tip: { vi: 'Nhấn âm đầu GARD: GARD-reil.', en: 'Stress GARD: GARD-rail.' },
          example: 'guardrail · psychological safety · close the loop',
        },
      ],
      audioLines: [
        'Instead of relying on human memory, let’s build a guardrail into the deployment script.',
        'Let’s review these action items in two weeks to close the loop.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt điều phối họp với Jamie.', en: 'Complete the 6-turn post-mortem role-play with Jamie.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'Instead of relying on human memory under pressure, let us build an automated guardrail into the deployment workflow.',
      voicePromptVi: 'Thay vì trông chờ vào trí nhớ con người lúc căng thẳng, hãy xây một hàng rào tự động ngay trong quy trình triển khai.',
      nextDayTeaser: { vi: 'Tuần 204: Trao đổi hợp đồng & Mức giá chuyên nghiệp!', en: 'Week 204: Contract & Pricing Discussions!' },
      rolePlay: {
        scenario: { vi: 'Họp rút kinh nghiệm không đổ lỗi với kỹ sư Jamie sau sự cố cấu hình nhầm làm gián đoạn dịch vụ 20 phút.', en: 'Blameless post-mortem with engineer Jamie after a 20-minute outage caused by a config typo.' },
        partnerName: 'Jamie',
        learnerRole: 'Engineering Manager',
        lines: [
          { speaker: 'partner', en: 'Honestly, I feel awful about yesterday’s outage. I typed the wrong region flag in the deploy script—it’s totally on me.', vi: 'Thật lòng em thấy tệ quá về sự cố hôm qua. Em gõ nhầm cờ khu vực trong kịch bản triển khai—hoàn toàn là lỗi của em.' },
          { speaker: 'learner', en: 'I appreciate your honesty, Jamie, and I want to set a blameless tone here: our goal is learning from the system, not blaming you. Given how fast you were working to ship the patch, a manual typo can happen to anyone.', vi: 'Anh trân trọng sự thẳng thắn của em, Jamie, và anh muốn giữ tinh thần không đổ lỗi: mục tiêu là học từ hệ thống chứ không trách cá nhân em. Khi làm gấp để tung bản vá, lỗi gõ tay ai cũng có thể gặp.', hint: { vi: 'Thiết lập an toàn tâm lý và nhắc mục tiêu học từ hệ thống.', en: 'Set psychological safety and focus on the system.' } },
          { speaker: 'partner', en: 'Thanks for saying that. On the positive side, once the alert fired, we rolled back within four minutes.', vi: 'Cảm ơn anh đã nói vậy. Về mặt tích cực thì khi cảnh báo kêu, tụi em đã quay lui được trong 4 phút.' },
          { speaker: 'learner', en: 'Exactly—that fast recovery is a real silver lining. Now, looking at the system rather than hindsight bias, why didn’t our pipeline catch an invalid region flag before deploying?', vi: 'Đúng vậy—tốc độ khôi phục nhanh là điểm sáng rất đáng ghi nhận. Giờ nhìn vào hệ thống thay vì phán xét muộn, tại sao đường ống triển khai không tự bắt được cờ khu vực sai trước khi chạy?', hint: { vi: 'Ghi nhận điểm sáng rồi hỏi về lỗ hổng hệ thống.', en: 'Acknowledge the silver lining, then ask about the pipeline gap.' } },
          { speaker: 'partner', en: 'Because our deploy script accepts any text string without validating it against approved regions.', vi: 'Vì kịch bản triển khai đang nhận bất kỳ chuỗi chữ nào mà không đối chiếu với danh sách khu vực hợp lệ.' },
          { speaker: 'learner', en: 'There’s our key takeaway: instead of relying on memory, let’s build an automated validation guardrail. Can you own adding that check by Friday so we can close the loop next sprint?', vi: 'Đó chính là bài học cốt lõi: thay vì dựa vào trí nhớ, hãy thêm hàng rào kiểm tra tự động. Em phụ trách thêm bước kiểm tra đó trước thứ Sáu để sprint tới mình khép kín đầu việc này nhé?', hint: { vi: 'Chốt "takeaway", "guardrail", người phụ trách và hạn chót.', en: 'Lock in the takeaway, guardrail, owner, and due date.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w203-c1', label: { vi: 'Thiết lập an toàn tâm lý', en: 'Psychological Safety' }, description: { vi: 'Gỡ bỏ áp lực tự trách/đổ lỗi ngay từ đầu buổi họp.', en: 'Removes individual blame and fosters open discussion.' }, maxPoints: 5 },
        { id: 'w203-c2', label: { vi: 'Cân bằng điểm sáng & lỗ hổng', en: 'Balanced Review' }, description: { vi: 'Ghi nhận điều làm tốt trước khi phân tích điểm yếu hệ thống.', en: 'Recognizes response strengths alongside systemic gaps.' }, maxPoints: 5 },
        { id: 'w203-c3', label: { vi: 'Chuyển hóa thành hàng rào hệ thống', en: 'Systemic Guardrails' }, description: { vi: 'Đề xuất cải tiến quy trình/tự động hóa thay vì nhắc nhở chung chung.', en: 'Focuses on automated guardrails rather than reminding people to be careful.' }, maxPoints: 5 },
        { id: 'w203-c4', label: { vi: 'Chốt đầu việc & hạn chót', en: 'Owned Action Items' }, description: { vi: 'Gắn rõ người phụ trách, hạn chót và lịch kiểm tra lại.', en: 'Assigns clear owner, due date, and follow-up.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_204 = buildWeekLessons({
  weekNumber: 204,
  level: 'Level B1→B2',
  weekTitleVi: 'Trao đổi hợp đồng & Mức giá',
  weekTitleEn: 'Contract & Pricing Discussions',
  days: [
    {
      dayNumber: 1,
      slug: 'w204-pricing-contract-core',
      title: { vi: 'Từ vựng cốt lõi: Bảo vệ giá trị & Điều khoản hợp đồng', en: 'Pricing & Contract Core: Defending Value & Terms' },
      subtitle: { vi: 'pricing tier, payment terms, renewal clause, ROI, upfront', en: 'Discuss rates and contract clauses with confidence' },
      goal: {
        vi: 'Sử dụng thành thạo các thuật ngữ giá cả và hợp đồng phổ biến ở mức B2 để tự tin trình bày giá trị thay vì vội vàng giảm giá.',
        en: 'Use core pricing and contract terms fluently to anchor on value rather than rushing to discount.',
      },
      intro: {
        vi: 'Nói chuyện tiền bạc và hợp đồng bằng tiếng Anh thường khiến nhiều người ngại ngùng. Tuần 204 trang bị cho bạn bộ từ vựng chuẩn xác để thảo luận mức giá, điều khoản thanh toán và gia hạn một cách đĩnh đạc.',
        en: 'Talking money and contracts in English can feel intimidating. Week 204 equips you with crisp B2 vocabulary for pricing, payment terms, and renewals.',
      },
      vocab: [
        { en: 'pricing tier', ipa: '/ˈpraɪ.sɪŋ tɪr/', vi: 'bậc giá / gói dịch vụ', example: 'Our Growth pricing tier includes priority support and five seats.', exampleVi: 'Gói giá Growth của chúng tôi bao gồm hỗ trợ ưu tiên và 5 tài khoản.' },
        { en: 'payment terms', ipa: '/ˈpeɪ.mənt tɜːrmz/', vi: 'điều khoản thanh toán (vd: Net 30)', example: 'Our standard payment terms are Net 30 upon invoice.', exampleVi: 'Điều khoản thanh toán tiêu chuẩn của chúng tôi là trong vòng 30 ngày kể từ ngày xuất hóa đơn.' },
        { en: 'renewal clause', ipa: '/rɪˈnuː.əl klɔːz/', vi: 'điều khoản gia hạn hợp đồng', example: 'Let us review the auto-renewal clause before signing.', exampleVi: 'Hãy xem lại điều khoản tự động gia hạn trước khi ký.' },
        { en: 'ROI (return on investment)', ipa: '/ˌɑːr.oʊˈaɪ/', vi: 'tỷ suất hoàn vốn / hiệu quả đầu tư', example: 'Clients typically see positive ROI within the first ninety days.', exampleVi: 'Khách hàng thường thấy hiệu quả hoàn vốn dương trong 90 ngày đầu.' },
        { en: 'upfront', ipa: '/ˌʌpˈfrʌnt/', vi: 'trả trước / ngay từ đầu', example: 'Annual billing requires an upfront payment but saves fifteen percent.', exampleVi: 'Thanh toán theo năm yêu cầu trả trước nhưng tiết kiệm được 15%.' },
      ],
      patterns: [
        {
          en: 'Our [tier] is priced at [amount] based on [value/ROI], with standard [Net 30] payment terms.',
          vi: 'Gói [tên gói] của chúng tôi có mức giá [số tiền] dựa trên [giá trị/ROI], với điều khoản thanh toán tiêu chuẩn [Net 30].',
        },
        {
          en: 'Before we finalize, I’d like to clarify the [renewal clause] in Section [number].',
          vi: 'Trước khi chốt, tôi muốn làm rõ [điều khoản gia hạn] ở Mục [số].',
        },
      ],
      pronunciation: [
        {
          sound: 'clause /klɔːz/',
          ipa: '/klɔːz/',
          tip: { vi: 'Đọc giống "claws", âm /z/ rung nhẹ ở cuối.', en: 'Pronounced like "claws" with a voiced /z/ ending.' },
          example: 'renewal clause · pricing tier · upfront',
        },
      ],
      audioLines: [
        'Our Enterprise pricing tier is structured around measurable ROI, not just seat count.',
        'Standard payment terms are Net 30, though we offer a discount for annual upfront billing.',
        'Please pay close attention to the renewal clause, which requires thirty days’ written notice.',
        'Overall, the contract aligns both teams on clear deliverables and predictable costs.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu về giá và điều khoản hợp đồng.', en: 'Listen to the 4 pricing and contract lines.' },
        { vi: 'Thu âm 1 câu giới thiệu mức giá gắn với ROI và điều khoản thanh toán.', en: 'Record a pricing statement linking rate to ROI and payment terms.' },
      ],
      voicePromptEn: 'Our Growth pricing tier is built around measurable ROI, with standard Net 30 payment terms.',
      voicePromptVi: 'Gói giá Growth của chúng tôi được xây dựng dựa trên ROI đo lường được, với điều khoản thanh toán chuẩn Net 30.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe trao đổi khi khách hàng chê "Giá cao quá"!', en: 'Day 2: Handling price objections calmly!' },
    },
    {
      dayNumber: 2,
      slug: 'w204-handling-price-objections',
      title: { vi: 'Nghe hiểu: Xử lý khi khách hàng nói "Giá cao quá"', en: 'Listening: Responding to Price Objections Without Folding' },
      subtitle: { vi: 'justify the rate, total cost, scope adjustment, anchor on value', en: 'Reframe price around value or adjust scope fairly' },
      goal: {
        vi: 'Nghe hiểu cách người bán hàng giữ vững mức giá bằng cách nhấn mạnh giá trị (ROI) hoặc điều chỉnh phạm vi thay vì giảm giá vô điều kiện.',
        en: 'Understand how to defend pricing via ROI or adjust scope cleanly rather than slashing rates.',
      },
      intro: {
        vi: 'Khi khách nói "Đối thủ báo giá rẻ hơn 20%", phản xạ yếu nhất là giảm giá ngay lập tức. Hãy nghe cách Daniel phản hồi chuyên nghiệp.',
        en: 'When a buyer says "Your competitor is 20% cheaper," folding immediately destroys credibility. Listen to Daniel’s calm response.',
      },
      vocab: [
        { en: 'apples-to-apples', ipa: '/ˌæp.əlz.tuːˈæp.əlz/', vi: 'so sánh ngang hàng cùng tiêu chuẩn', example: 'Let us make sure we are doing an apples-to-apples comparison.', exampleVi: 'Hãy đảm bảo chúng ta đang so sánh ngang hàng cùng tiêu chuẩn.' },
        { en: 'trim the scope', ipa: '/trɪm ðə skoʊp/', vi: 'cắt gọn phạm vi công việc (để giảm giá tương ứng)', example: 'If budget is fixed, we can trim the scope to fit your target.', exampleVi: 'Nếu ngân sách cố định, ta có thể cắt gọn phạm vi cho vừa mức chi của bạn.' },
      ],
      patterns: [
        {
          en: 'To hit that lower budget, we can either [trim the scope] or [adjust payment schedule], rather than cutting quality.',
          vi: 'Để khớp mức ngân sách thấp hơn đó, ta có thể [cắt gọn phạm vi] hoặc [điều chỉnh lịch thanh toán], thay vì giảm chất lượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'comparison /kəmˈper.ɪ.sən/',
          ipa: '/kəmˈper.ɪ.sən/',
          tip: { vi: 'Nhấn âm hai PER: kəm-PER-ə-sən.', en: 'Stress PER: kuhm-PER-uh-suhn.' },
          example: 'comparison · apples-to-apples · trim the scope',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Your proposal is twenty percent higher than another vendor we’re talking to.' },
        { speaker: 'B', speakerLabel: 'Daniel', text: 'I appreciate you sharing that openly. Let’s check if it’s an apples-to-apples comparison—our rate includes dedicated onboarding and a 99.9% uptime SLA.' },
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Fair, the other quote didn’t include onboarding. Still, our budget ceiling is firm.' },
        { speaker: 'B', speakerLabel: 'Daniel', text: 'Understood. If the budget ceiling is fixed, we can trim the scope to our Core tier for Q1 and add priority support later.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and answer the 3 questions.' },
      ],
      voicePromptEn: 'Let us make sure it is an apples-to-apples comparison; if budget is fixed, we can trim the scope to fit.',
      voicePromptVi: 'Hãy đảm bảo chúng ta đang so sánh ngang hàng; nếu ngân sách cố định, ta có thể cắt gọn phạm vi cho vừa.',
      nextDayTeaser: { vi: 'Ngày 3: Rà soát các điều khoản nhạy cảm trong hợp đồng (Liability & Termination)!', en: 'Day 3: Reviewing key contract clauses cleanly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe trao đổi giá cả và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w204d2-q1',
            question: { vi: 'Báo giá của đối thủ thiếu hạng mục gì so với Daniel?', en: 'What did the competitor’s lower quote leave out?' },
            options: ['Taxes', 'Dedicated onboarding and SLA', 'User logins'],
            correctIndex: 1,
            explanation: { vi: 'Báo giá của đối thủ không bao gồm phần hướng dẫn triển khai riêng (onboarding) và cam kết SLA.', en: 'Dedicated onboarding and the 99.9% uptime SLA.' },
          },
          {
            id: 'w204d2-q2',
            question: { vi: 'Vì sao khách hàng vẫn cần mức giá thấp hơn?', en: 'Why does the buyer still need a lower number?' },
            options: ['Their budget ceiling is firm', 'They want free snacks', 'They dislike onboarding'],
            correctIndex: 0,
            explanation: { vi: 'Trần ngân sách của họ đã cố định cứng.', en: 'Their budget ceiling is firm.' },
          },
          {
            id: 'w204d2-q3',
            question: { vi: 'Daniel đề xuất giải pháp gì?', en: 'What solution does Daniel propose?' },
            options: ['Trim the scope to the Core tier for Q1', 'Give everything for free', 'Walk away'],
            correctIndex: 0,
            explanation: { vi: 'Cắt gọn phạm vi xuống gói Core cho Q1 rồi bổ sung hỗ trợ ưu tiên sau.', en: 'Trim the scope to the Core tier for Q1 and add priority support later.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w204-contract-clauses-review',
      title: { vi: 'Rà soát điều khoản hợp đồng: Gia hạn, Hủy & Trách nhiệm', en: 'Reviewing Contract Clauses: Renewal, Termination & Liability' },
      subtitle: { vi: 'notice period, liability cap, termination for convenience, redline', en: 'Spot and negotiate risky contract language' },
      goal: {
        vi: 'Nghe hiểu và thảo luận tự tin các điều khoản hợp đồng phổ biến như thời hạn báo trước (notice period), giới hạn trách nhiệm (liability cap) và chỉnh sửa điều khoản (redline).',
        en: 'Discuss common contract clauses—notice periods, liability caps, and redlines—clearly and professionally.',
      },
      intro: {
        vi: 'Trước khi đặt bút ký hợp đồng B2B, bạn cần biết nói thế nào khi muốn sửa một điều khoản bất lợi (redline). Hãy nghe cuộc trao đổi giữa hai bên trước khi ký.',
        en: 'Before signing a B2B contract, you need the language to request redlines on risky clauses. Listen to this pre-signature review.',
      },
      vocab: [
        { en: 'redline', ipa: '/ˈred.laɪn/', vi: 'đánh dấu đề xuất sửa điều khoản hợp đồng', example: 'Legal sent back two minor redlines on the indemnity section.', exampleVi: 'Bên pháp chế đã gửi lại hai đề xuất chỉnh sửa nhỏ ở mục bồi thường.' },
        { en: 'notice period', ipa: '/ˈnoʊ.tɪs ˈpɪr.i.əd/', vi: 'thời hạn báo trước (trước khi hủy/gia hạn)', example: 'Can we shorten the cancellation notice period from sixty days to thirty?', exampleVi: 'Mình rút ngắn thời hạn báo trước khi hủy từ 60 ngày xuống 30 ngày được không?' },
        { en: 'liability cap', ipa: '/ˌlaɪ.əˈbɪl.ə.ti kæp/', vi: 'mức trần trách nhiệm bồi thường', example: 'Our standard liability cap equals twelve months of fees paid.', exampleVi: 'Mức trần trách nhiệm tiêu chuẩn của chúng tôi bằng 12 tháng phí đã thanh toán.' },
      ],
      patterns: [
        {
          en: 'We’re comfortable with the pricing, though we’d like to redline the [clause] to [proposed change].',
          vi: 'Chúng tôi đồng ý với mức giá, nhưng muốn đề xuất sửa [điều khoản] thành [thay đổi đề xuất].',
        },
      ],
      pronunciation: [
        {
          sound: 'liability /ˌlaɪ.əˈbɪl.ə.ti/',
          ipa: '/ˌlaɪ.əˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm BIL: lai-ə-BIL-ə-ti.', en: 'Stress BIL: lie-uh-BIL-uh-tee.' },
          example: 'liability cap · notice period · redline',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Counsel', text: 'We’ve reviewed the draft agreement. Pricing looks good, though we have two small redlines.' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'Sure, walk me through them.' },
        { speaker: 'A', speakerLabel: 'Counsel', text: 'First, the auto-renewal requires sixty days’ notice—we’d prefer a thirty-day notice period. Second, we’d like the liability cap tied to twelve months of fees.' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'Both of those match our standard policy, so I can approve those edits today.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc trao đổi điều khoản và trả lời 3 câu hỏi.', en: 'Listen to the contract review and answer the 3 questions.' },
      ],
      voicePromptEn: 'We are comfortable with the pricing, though we would like to redline the notice period from sixty days to thirty.',
      voicePromptVi: 'Chúng tôi đồng ý với mức giá, nhưng muốn sửa thời hạn báo trước từ 60 ngày xuống còn 30 ngày.',
      nextDayTeaser: { vi: 'Ngày 4: Báo tăng giá gia hạn cho khách hàng cũ một cách khéo léo!', en: 'Day 4: Communicating a renewal price increase tactfully!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe rà soát hợp đồng và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w204d3-q1',
            question: { vi: 'Bên mua muốn sửa thời hạn báo trước gia hạn thành bao nhiêu ngày?', en: 'What notice period does the buyer request?' },
            options: ['15 days', '30 days', '90 days'],
            correctIndex: 1,
            explanation: { vi: 'Rút từ 60 ngày xuống còn 30 ngày.', en: 'Thirty days instead of sixty.' },
          },
          {
            id: 'w204d3-q2',
            question: { vi: 'Mức trần trách nhiệm (liability cap) được đề xuất gắn với gì?', en: 'What should the liability cap be tied to?' },
            options: ['Twelve months of fees', 'One million dollars', 'Unlimited liability'],
            correctIndex: 0,
            explanation: { vi: 'Bằng 12 tháng phí dịch vụ.', en: 'Twelve months of fees.' },
          },
          {
            id: 'w204d3-q3',
            question: { vi: 'Maya phản hồi thế nào về 2 đề xuất sửa này?', en: 'How does Maya respond to both redlines?' },
            options: ['She rejects them', 'She can approve them today since they match standard policy', 'She asks for a higher price'],
            correctIndex: 1,
            explanation: { vi: 'Cả hai đều khớp chính sách chuẩn nên cô có thể duyệt ngay hôm nay.', en: 'Both match standard policy, so she can approve them today.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w204-communicating-price-increase',
      title: { vi: 'Thông báo điều chỉnh tăng giá với khách hàng hiện tại', en: 'Communicating a Renewal Price Increase Tactfully' },
      subtitle: { vi: 'rate adjustment, added value, grandfathering, advance notice', en: 'Announce price updates transparently while retaining loyalty' },
      goal: {
        vi: 'Biết cách thông báo tăng giá dịch vụ khi gia hạn một cách minh bạch, gắn với giá trị mới đã bổ sung và đưa ra ưu đãi chuyển tiếp.',
        en: 'Deliver a renewal rate adjustment clearly by highlighting added value and offering a transition option.',
      },
      intro: {
        vi: 'Thông báo tăng giá luôn là cuộc nói chuyện khó. Bí quyết là báo trước đủ sớm, nêu rõ những giá trị mới khách hàng đã nhận được và đề xuất khóa giá cũ nếu ký sớm.',
        en: 'Price increases are delicate. Give advance notice, highlight new value delivered, and offer an early-lock option.',
      },
      vocab: [
        { en: 'rate adjustment', ipa: '/reɪt əˈdʒʌst.mənt/', vi: 'sự điều chỉnh mức giá', example: 'We are announcing a modest five percent rate adjustment for next year.', exampleVi: 'Chúng tôi xin thông báo mức điều chỉnh giá nhẹ 5% cho năm tới.' },
        { en: 'lock in', ipa: '/lɑːk ɪn/', vi: 'chốt cứng (giữ nguyên mức giá hiện tại)', example: 'You can lock in your current rate by renewing before December first.', exampleVi: 'Bạn có thể chốt giữ mức giá hiện tại bằng cách gia hạn trước ngày 1 tháng 12.' },
      ],
      patterns: [
        {
          en: 'Reflecting the [new features] we’ve added this year, our renewal rate will adjust by [percent], though you can lock in your current rate if you renew early.',
          vi: 'Phản ánh [các tính năng mới] đã bổ sung năm nay, mức giá gia hạn sẽ điều chỉnh [phần trăm], nhưng bạn có thể giữ nguyên giá cũ nếu gia hạn sớm.',
        },
      ],
      pronunciation: [
        {
          sound: 'adjustment /əˈdʒʌst.mənt/',
          ipa: '/əˈdʒʌst.mənt/',
          tip: { vi: 'Nhấn âm hai JUST: ə-JUST-mənt.', en: 'Stress JUST: uh-JUST-muhnt.' },
          example: 'rate adjustment · lock in · advance notice',
        },
      ],
      audioLines: [
        'I wanted to give you sixty days’ advance notice ahead of your upcoming renewal.',
        'Over the past year, we added automated reporting and 24/7 support at no extra charge.',
        'To support continued improvements, our standard tier will see a modest six percent rate adjustment.',
        'However, as a valued partner, you can lock in your current rate for two more years if you renew before month-end.',
      ],
      missionSteps: [
        { vi: 'Nghe thông báo điều chỉnh giá và trả lời 3 câu hỏi.', en: 'Listen to the rate adjustment message and answer the 3 questions.' },
      ],
      voicePromptEn: 'Reflecting the new features we added this year, our renewal rate will adjust by six percent, though you can lock in your current rate by renewing early.',
      voicePromptVi: 'Phản ánh các tính năng mới đã bổ sung năm nay, giá gia hạn sẽ điều chỉnh 6%, nhưng bạn có thể giữ giá cũ nếu gia hạn sớm.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing trình bày mức giá & điều khoản tự tin!', en: 'Day 5: Shadowing confident pricing delivery!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w204d4-q1',
            question: { vi: 'Khách hàng được báo trước bao nhiêu ngày?', en: 'How much advance notice is given?' },
            options: ['7 days', '60 days', '1 day'],
            correctIndex: 1,
            explanation: { vi: 'Báo trước 60 ngày.', en: 'Sixty days’ advance notice.' },
          },
          {
            id: 'w204d4-q2',
            question: { vi: 'Mức điều chỉnh giá là bao nhiêu phần trăm?', en: 'What is the size of the rate adjustment?' },
            options: ['6%', '25%', '50%'],
            correctIndex: 0,
            explanation: { vi: 'Điều chỉnh nhẹ 6%.', en: 'A modest six percent rate adjustment.' },
          },
          {
            id: 'w204d4-q3',
            question: { vi: 'Làm thế nào để khách giữ được giá cũ?', en: 'How can the partner lock in their current rate?' },
            options: ['Renew before month-end for two years', 'Cancel support', 'Switch to monthly billing'],
            correctIndex: 0,
            explanation: { vi: 'Gia hạn gói 2 năm trước cuối tháng.', en: 'Renew before month-end for two more years.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w204-pricing-shadowing',
      title: { vi: 'Shadowing: Nói về tiền bạc & điều khoản thật đĩnh đạc', en: 'Shadowing: Confident Pricing & Contract Delivery' },
      subtitle: { vi: 'Không ngập ngừng khi đọc con số', en: 'State rates and terms steadily without apologizing' },
      goal: {
        vi: 'Đọc đuổi trôi chảy các câu báo giá, so sánh giá trị và đề xuất chỉnh sửa hợp đồng với âm điệu vững vàng.',
        en: 'Shadow pricing, ROI, and redline statements without vocal hesitation.',
      },
      intro: {
        vi: 'Khi nói đến giá tiền, nhiều người vô thức hạ giọng nhỏ đi hoặc nói vội. Hãy giữ âm lượng đều, rõ con số và ngắt nhịp tự tin.',
        en: 'People often drop their voice or rush when stating prices. Keep steady volume and clear pauses around numbers.',
      },
      vocab: [
        { en: 'transparent', ipa: '/trænsˈper.ənt/', vi: 'minh bạch, rõ ràng', example: 'We keep our pricing transparent with zero hidden fees.', exampleVi: 'Chúng tôi giữ bảng giá minh bạch, không có phí ẩn.' },
      ],
      patterns: [
        {
          en: 'To keep pricing transparent, everything is included under one predictable annual fee.',
          vi: 'Để giữ giá cả minh bạch, mọi thứ đều được bao gồm trong một mức phí năm cố định.',
        },
      ],
      pronunciation: [
        {
          sound: 'transparent /trænsˈper.ənt/',
          ipa: '/trænsˈper.ənt/',
          tip: { vi: 'Nhấn âm hai PER: trans-PER-ənt.', en: 'Stress PER: trans-PER-uhnt.' },
          example: 'transparent · predictable · Net 30',
        },
      ],
      audioLines: [
        'Our Growth pricing tier is built around measurable ROI, with standard Net 30 payment terms.',
        'Let’s make sure we’re doing an apples-to-apples comparison on support and onboarding.',
        'If your budget ceiling is fixed, we can trim the scope rather than cutting quality.',
        'We’re comfortable with the rate, though we’d like to redline the notice period to thirty days.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu trao đổi giá & hợp đồng.', en: 'Listen and shadow the 4 pricing and contract lines.' },
      ],
      voicePromptEn: 'To keep pricing transparent, everything is included under one predictable fee with Net 30 payment terms.',
      voicePromptVi: 'Để giữ giá cả minh bạch, mọi hạng mục đều nằm trong một mức phí ổn định với điều khoản thanh toán Net 30.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý câu hỏi về giá & hợp đồng!', en: 'Day 6: Speed Drill on pricing & contracts!' },
    },
    {
      dayNumber: 6,
      slug: 'w204-pricing-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ thương lượng giá & hợp đồng', en: 'Speed Drill: Rapid Pricing & Contract Responses' },
      subtitle: { vi: '5 tình huống đàm phán thương mại', en: '5 timed commercial negotiation prompts' },
      goal: {
        vi: 'Phản xạ trong 6 giây để bảo vệ mức giá, đề xuất cắt gọn phạm vi, yêu cầu sửa điều khoản và thông báo điều chỉnh giá.',
        en: 'Respond in 6 seconds to defend rates, trim scope, request redlines, and frame renewals.',
      },
      intro: {
        vi: 'Luyện phản xạ nói về con số và điều khoản hợp đồng thật tự nhiên trong 6 giây!',
        en: 'Drill smooth, confident commercial responses in 6 seconds!',
      },
      vocab: [
        { en: 'budget ceiling', ipa: '/ˈbʌdʒ.ɪt ˈsiː.lɪŋ/', vi: 'trần ngân sách tối đa', example: 'Tell me your budget ceiling so I can tailor the right tier.', exampleVi: 'Hãy cho tôi biết trần ngân sách để tôi thiết kế gói phù hợp.' },
      ],
      patterns: [
        {
          en: 'If [amount] is your budget ceiling, here is how we can tailor the package.',
          vi: 'Nếu [số tiền] là trần ngân sách của bạn, đây là cách chúng tôi tinh chỉnh gói cho phù hợp.',
        },
      ],
      pronunciation: [
        {
          sound: 'ceiling /ˈsiː.lɪŋ/',
          ipa: '/ˈsiː.lɪŋ/',
          tip: { vi: 'Nhấn âm đầu SEE: SEE-ling.', en: 'Stress SEE: SEE-ling.' },
          example: 'budget ceiling · pricing tier',
        },
      ],
      audioLines: [
        'Let’s check if that quote is an apples-to-apples comparison.',
        'We can lock in your current rate if you renew early.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill thương mại.', en: 'Complete all 5 commercial Speed Drill prompts.' },
      ],
      voicePromptEn: 'If twenty thousand is your budget ceiling, we can trim the scope to our Core tier for this quarter.',
      voicePromptVi: 'Nếu 20 nghìn đô là trần ngân sách của bạn, ta có thể cắt gọn phạm vi xuống gói Core cho quý này.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chốt giá và điều khoản hợp đồng cuối năm!', en: 'Day 7: Contract & pricing negotiation role-play!' },
      speedDrill: [
        {
          id: 'w204-sd1',
          questionEn: 'A client says a competitor is 20% cheaper. Ask to check if it is a fair comparison.',
          questionVi: 'Khách nói đối thủ rẻ hơn 20%. Hãy đề nghị kiểm tra xem có đang so sánh ngang hàng không.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us make sure it is an apples-to-apples comparison—does their quote include dedicated onboarding and SLA support?',
          hintVi: 'Dùng "apples-to-apples comparison".',
        },
        {
          id: 'w204-sd2',
          questionEn: 'Offer to adjust scope instead of slashing your rate when a buyer’s budget is tight.',
          questionVi: 'Đề xuất cắt gọn phạm vi thay vì giảm giá khi ngân sách khách hàng eo hẹp.',
          responseSeconds: 6,
          modelAnswerEn: 'If your budget ceiling is fixed, we can trim the scope to our Core tier rather than cutting quality.',
          hintVi: 'Dùng "budget ceiling" và "trim the scope".',
        },
        {
          id: 'w204-sd3',
          questionEn: 'Request a redline shortening the renewal notice period from 60 to 30 days.',
          questionVi: 'Đề nghị sửa điều khoản rút ngắn thời hạn báo trước gia hạn từ 60 xuống 30 ngày.',
          responseSeconds: 6,
          modelAnswerEn: 'We are comfortable with the pricing, though we would like to redline the notice period from sixty days to thirty.',
          hintVi: 'Dùng "redline" và "notice period".',
        },
        {
          id: 'w204-sd4',
          questionEn: 'Offer a multi-year rate lock to soften a 6% renewal price increase.',
          questionVi: 'Đưa ra ưu đãi khóa giá cũ để làm dịu thông báo tăng giá 6%.',
          responseSeconds: 6,
          modelAnswerEn: 'Our standard rate will adjust by six percent, though you can lock in your current rate if you renew before month-end.',
          hintVi: 'Dùng "rate adjustment" hoặc "adjust" và "lock in".',
        },
        {
          id: 'w204-sd5',
          questionEn: 'State your standard payment terms and offer an upfront annual option.',
          questionVi: 'Nêu điều khoản thanh toán chuẩn Net 30 và tùy chọn trả trước cả năm.',
          responseSeconds: 6,
          modelAnswerEn: 'Our standard payment terms are Net 30, and we also offer a discount for annual upfront billing.',
          hintVi: 'Dùng "payment terms", "Net 30" và "upfront".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w204-pricing-roleplay',
      title: { vi: 'Nhập vai: Chốt hợp đồng & Điều khoản thanh toán', en: 'Role-Play: Finalizing Contract & Pricing Terms' },
      subtitle: { vi: '6 lượt trao đổi với Giám đốc Tài chính Casey', en: '6-turn commercial close with CFO Casey' },
      goal: {
        vi: 'Thương lượng thành công mức giá, điều khoản thanh toán và chỉnh sửa hợp đồng với Giám đốc Tài chính Casey.',
        en: 'Navigate price, payment terms, and a contract redline smoothly with CFO Casey.',
      },
      intro: {
        vi: 'Giám đốc Tài chính Casey muốn giảm giá, đòi thanh toán Net 60 và muốn rút ngắn thời hạn báo trước gia hạn. Hãy giữ vững giá trị mà vẫn chốt được hợp đồng!',
        en: 'CFO Casey is pushing for a discount, Net 60 payment terms, and a shorter notice period. Protect your margin and close the deal!',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɔːf/', vi: 'sự ký duyệt chính thức', example: 'Once legal approves the redline, we can get final sign-off tomorrow.', exampleVi: 'Khi pháp chế duyệt bản sửa, ta có thể ký duyệt cuối cùng vào ngày mai.' },
      ],
      patterns: [
        {
          en: 'I can agree to [concession A] if we keep [standard term B] intact.',
          vi: 'Tôi có thể đồng ý [nhượng bộ A] nếu chúng ta giữ nguyên [điều khoản chuẩn B].',
        },
      ],
      pronunciation: [
        {
          sound: 'margin /ˈmɑːr.dʒɪn/',
          ipa: '/ˈmɑːr.dʒɪn/',
          tip: { vi: 'Nhấn âm đầu MAR: MAR-jin.', en: 'Stress MAR: MAR-jin.' },
          example: 'margin · sign-off · Net 30',
        },
      ],
      audioLines: [
        'We can approve the 30-day notice period if we keep Net 30 payment terms.',
        'Once that redline is in, we’re ready for final sign-off.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại chốt hợp đồng với Casey.', en: 'Complete the 6-turn commercial close with Casey.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'I can approve the thirty-day notice period if we keep our standard Net 30 payment terms intact.',
      voicePromptVi: 'Tôi có thể duyệt thời hạn báo trước 30 ngày nếu chúng ta giữ nguyên điều khoản thanh toán chuẩn Net 30.',
      nextDayTeaser: { vi: 'Tuần 205: Mô phỏng xử lý khủng hoảng truyền thông (Crisis Communication)!', en: 'Week 205: Crisis Communication Simulation!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi chốt hợp đồng năm với Giám đốc Tài chính Casey.', en: 'Final contract and pricing call with CFO Casey.' },
        partnerName: 'Casey',
        learnerRole: 'Enterprise Sales Lead',
        lines: [
          { speaker: 'partner', en: 'We’re close to signing, but our finance team wants ten percent off the Enterprise tier and Net 60 payment terms instead of Net 30.', vi: 'Chúng tôi sắp ký rồi, nhưng bên tài chính muốn giảm 10% gói Enterprise và thanh toán Net 60 thay vì Net 30.' },
          { speaker: 'learner', en: 'I’m glad we’re close! Our Enterprise pricing tier is already discounted for annual billing based on strong ROI, so we can’t cut the base rate—though if you pay upfront, we can include an extra team training.', vi: 'Rất vui vì hai bên đã gần chốt! Gói Enterprise đã được chiết khấu cho thanh toán năm dựa trên ROI cao rồi nên mình không giảm giá gốc được—nhưng nếu trả trước, bên mình có thể tặng thêm một buổi đào tạo nhóm.', hint: { vi: 'Giữ vững giá trị dựa trên ROI và đề xuất giá trị cộng thêm khi trả trước.', en: 'Defend rate via ROI and offer value-add for upfront payment.' } },
          { speaker: 'partner', en: 'Okay, we can stick with the base rate and Net 30. One last thing: our legal team wants to redline the renewal notice period from sixty days down to thirty.', vi: 'Được rồi, chúng tôi giữ giá gốc và Net 30. Một điểm cuối: pháp chế muốn sửa thời hạn báo trước gia hạn từ 60 ngày xuống 30 ngày.' },
          { speaker: 'learner', en: 'Thirty days’ notice is completely reasonable—I can approve that redline today so there’s no delay.', vi: 'Báo trước 30 ngày hoàn toàn hợp lý—tôi có thể duyệt chỉnh sửa đó ngay hôm nay để không bị trễ.', hint: { vi: 'Đồng ý dứt khoát với điều khoản hợp lý.', en: 'Approve the reasonable 30-day redline promptly.' } },
          { speaker: 'partner', en: 'Great. Can you send the updated PDF by four p.m. for final sign-off?', vi: 'Tuyệt. Bạn gửi tệp PDF cập nhật trước 4 giờ chiều để ký duyệt cuối cùng được không?' },
          { speaker: 'learner', en: 'You’ll have the clean copy in your inbox by three-thirty, ready for sign-off.', vi: 'Bản sạch sẽ có mặt trong hộp thư của bạn trước 3:30 chiều, sẵn sàng để ký duyệt ạ.', hint: { vi: 'Chốt mốc giờ gửi bản hợp đồng hoàn chỉnh.', en: 'Confirm exact delivery time for final sign-off.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w204-c1', label: { vi: 'Bảo vệ mức giá bằng giá trị ROI', en: 'Value-Based Price Defense' }, description: { vi: 'Không vội giảm giá, biết gắn mức giá với ROI và phạm vi.', en: 'Anchors pricing on ROI and scope rather than folding.' }, maxPoints: 5 },
        { id: 'w204-c2', label: { vi: 'Xử lý điều khoản thanh toán & gia hạn', en: 'Terms & Clause Fluency' }, description: { vi: 'Dùng chuẩn xác "Net 30", "upfront", "redline", "notice period".', en: 'Uses "Net 30", "upfront", "redline", and "notice period" naturally.' }, maxPoints: 5 },
        { id: 'w204-c3', label: { vi: 'Nhượng bộ có chọn lọc', en: 'Selective Concession' }, description: { vi: 'Biết nhượng bộ điểm hợp lý (30-day notice) để chốt đơn nhanh.', en: 'Grants reasonable edits to close smoothly while protecting margin.' }, maxPoints: 5 },
        { id: 'w204-c4', label: { vi: 'Chốt bước ký duyệt rõ ràng', en: 'Crisp Closing' }, description: { vi: 'Xác nhận thời gian gửi bản sạch và bước ký duyệt.', en: 'Confirms exact timing for final sign-off.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_205 = buildWeekLessons({
  weekNumber: 205,
  level: 'Level B1→B2',
  weekTitleVi: 'Mô phỏng xử lý khủng hoảng truyền thông',
  weekTitleEn: 'Crisis Communication Simulation',
  days: [
    {
      dayNumber: 1,
      slug: 'w205-crisis-comms-core',
      title: { vi: 'Nguyên tắc vàng truyền thông khủng hoảng: Nhanh, Thật & Đồng cảm', en: 'Crisis Comms Core: Speed, Accuracy & Empathy' },
      subtitle: { vi: 'holding statement, verify facts, speculate, reputational risk, spokesperson', en: 'Respond to public or stakeholder crises without making them worse' },
      goal: {
        vi: 'Nắm bộ từ vựng và nguyên tắc truyền thông khủng hoảng chuẩn B2: ra thông báo giữ nhịp sớm (holding statement), không suy đoán khi chưa kiểm chứng.',
        en: 'Use B2 crisis communication vocabulary: issue timely holding statements without speculating.',
      },
      intro: {
        vi: 'Khi một sự cố bị lan truyền trên mạng xã hội hoặc báo chí, 1 giờ đầu tiên là "giờ vàng". Im lặng khiến tin đồn bùng phát, nhưng nói bừa khi chưa có số liệu lại tự bắn vào chân mình. Tuần 205 giúp bạn làm chủ tình huống khủng hoảng.',
        en: 'When an incident hits social media or the press, the first hour is critical. Silence breeds rumors, while guessing creates legal risk. Week 205 trains your crisis comms.',
      },
      vocab: [
        { en: 'holding statement', ipa: '/ˈhoʊl.dɪŋ ˈsteɪt.mənt/', vi: 'thông cáo ngắn ban đầu (xác nhận đã biết sự việc và đang điều tra)', example: 'Release a brief holding statement within thirty minutes while we gather facts.', exampleVi: 'Hãy phát đi thông cáo ngắn ban đầu trong 30 phút trong lúc ta thu thập sự thật.' },
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'suy đoán (khi chưa có bằng chứng)', example: 'Never speculate on the cause during a live press inquiry.', exampleVi: 'Đừng bao giờ suy đoán nguyên nhân khi đang trả lời báo chí trực tiếp.' },
        { en: 'reputational risk', ipa: '/ˌrep.jəˈteɪ.ʃən.əl rɪsk/', vi: 'rủi ro uy tín thương hiệu', example: 'Slow or defensive replies create severe reputational risk.', exampleVi: 'Phản hồi chậm chạp hoặc phòng thủ tạo ra rủi ro uy tín nghiêm trọng.' },
        { en: 'spokesperson', ipa: '/ˈspoʊks.pɜːr.sən/', vi: 'người phát ngôn chính thức', example: 'Route all media inquiries through one designated spokesperson.', exampleVi: 'Chuyển mọi câu hỏi truyền thông qua một người phát ngôn được chỉ định.' },
        { en: 'verified facts', ipa: '/ˈver.ə.faɪd fækts/', vi: 'sự thật đã được kiểm chứng', example: 'Stick strictly to verified facts until engineering confirms the full scope.', exampleVi: 'Chỉ bám sát sự thật đã kiểm chứng cho tới khi kỹ thuật xác nhận toàn bộ phạm vi.' },
      ],
      patterns: [
        {
          en: 'We’re aware of [issue], we’re actively investigating with our team, and we will share verified facts as soon as they’re confirmed.',
          vi: 'Chúng tôi đã nắm được [sự việc], đang tích cực điều tra cùng đội ngũ, và sẽ chia sẻ thông tin đã kiểm chứng ngay khi xác nhận.',
        },
        {
          en: 'I don’t want to speculate before the review finishes; what I can confirm right now is [fact].',
          vi: 'Tôi không muốn suy đoán trước khi quá trình rà soát hoàn tất; điều tôi có thể xác nhận ngay lúc này là [sự thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/',
          ipa: '/ˈspek.jə.leɪt/',
          tip: { vi: 'Nhấn âm đầu SPEK: SPEK-yə-leit.', en: 'Stress SPEK: SPEK-yuh-late.' },
          example: 'speculate · spokesperson · reputational',
        },
      ],
      audioLines: [
        'In a public crisis, speed and empathy matter just as much as technical fixes.',
        'A clear holding statement shows accountability without locking you into unverified claims.',
        'We are aware of the customer data concern and are actively investigating it right now.',
        'We will not speculate on the cause, and we’ll share verified facts within the hour.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu truyền thông khủng hoảng.', en: 'Listen to the 4 crisis comms lines.' },
        { vi: 'Thu âm 1 thông báo giữ nhịp (holding statement) chuẩn B2.', en: 'Record a B2 holding statement.' },
      ],
      voicePromptEn: 'We are aware of the issue, we are actively investigating, and we will share verified facts within the hour without speculating.',
      voicePromptVi: 'Chúng tôi đã nắm được sự việc, đang tích cực điều tra và sẽ chia sẻ thông tin kiểm chứng trong vòng một giờ mà không suy đoán.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe họp Ban Ứng phó Khủng hoảng thống nhất thông điệp!', en: 'Day 2: Listening to a Crisis War-Room alignment!' },
    },
    {
      dayNumber: 2,
      slug: 'w205-crisis-war-room',
      title: { vi: 'Nghe hiểu: Họp Ban Ứng phó Khủng hoảng (War Room)', en: 'Listening: Aligning in a Crisis War Room' },
      subtitle: { vi: 'unified message, internal memo, external statement, contain', en: 'Keep internal teams and external messaging aligned' },
      goal: {
        vi: 'Nghe hiểu cách nhóm Truyền thông, Pháp chế và Kỹ thuật thống nhất một thông điệp duy nhất trong phòng họp khủng hoảng.',
        en: 'Follow how Comms, Legal, and Engineering align on one unified external and internal message.',
      },
      intro: {
        vi: 'Trong khủng hoảng, thảm họa lớn nhất là Kỹ thuật nói một đằng, Chăm sóc khách hàng nói một nẻo. Hãy nghe cách nhóm War Room thống nhất thông điệp.',
        en: 'In a crisis, conflicting messages from Support and PR make things worse. Listen to a war-room alignment call.',
      },
      vocab: [
        { en: 'unified message', ipa: '/ˈjuː.nə.faɪd ˈmes.ɪdʒ/', vi: 'thông điệp thống nhất (một tiếng nói chung)', example: 'Every customer-facing team needs the same unified message.', exampleVi: 'Mọi bộ phận tiếp xúc khách hàng cần dùng chung một thông điệp thống nhất.' },
        { en: 'contain', ipa: '/kənˈteɪn/', vi: 'khoanh vùng, kiểm soát không để lan rộng', example: 'Our first priority is to contain the leak before notifying partners.', exampleVi: 'Ưu tiên đầu tiên là khoanh vùng sự cố trước khi thông báo đối tác.' },
      ],
      patterns: [
        {
          en: 'Until we [contain] the issue, let’s align on one unified message for both staff and customers.',
          vi: 'Trong lúc [khoanh vùng] sự cố, hãy thống nhất một thông điệp chung cho cả nhân viên lẫn khách hàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'unified /ˈjuː.nə.faɪd/',
          ipa: '/ˈjuː.nə.faɪd/',
          tip: { vi: 'Nhấn âm đầu YOO: YOO-nə-faid.', en: 'Stress YOO: YOO-nuh-fide.' },
          example: 'unified message · contain · internal memo',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'PR Lead', text: 'A screenshot of the billing glitch is trending online. We need a unified message before noon.' },
        { speaker: 'B', speakerLabel: 'Engineering', text: 'We’ve contained the bug—no payment details were exposed, only display names.' },
        { speaker: 'A', speakerLabel: 'PR Lead', text: 'That’s huge. Let’s state clearly that financial data stayed safe, apologize for the confusion, and send an internal memo so Support uses the exact same wording.' },
        { speaker: 'B', speakerLabel: 'Engineering', text: 'Agreed. Let’s publish the holding statement now and follow up with full details at three.' },
      ],
      missionSteps: [
        { vi: 'Nghe họp War Room và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the war-room call and answer the 3 questions.' },
      ],
      voicePromptEn: 'We have contained the bug—no financial data was exposed—and we are sending an internal memo so everyone shares one unified message.',
      voicePromptVi: 'Chúng tôi đã khoanh vùng lỗi—không lộ dữ liệu tài chính—và đang gửi thông báo nội bộ để mọi người dùng chung một thông điệp.',
      nextDayTeaser: { vi: 'Ngày 3: Trả lời câu hỏi hóc búa từ báo chí & khách hàng lớn (Bridging)!', en: 'Day 3: Answering tough media questions using Bridging!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc họp và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w205d2-q1',
            question: { vi: 'Sự cố nào đang lan truyền trên mạng?', en: 'What issue is trending online?' },
            options: ['A screenshot of a billing glitch', 'An office party', 'A CEO resignation'],
            correctIndex: 0,
            explanation: { vi: 'Ảnh chụp màn hình lỗi hiển thị hóa đơn đang lan truyền trên mạng.', en: 'A screenshot of a billing glitch.' },
          },
          {
            id: 'w205d2-q2',
            question: { vi: 'Kỹ thuật xác nhận điều quan trọng nào?', en: 'What critical fact does Engineering confirm?' },
            options: ['All passwords were lost', 'No payment details were exposed, only display names', 'The site is down for a week'],
            correctIndex: 1,
            explanation: { vi: 'Không có thông tin thanh toán nào bị lộ, chỉ có tên hiển thị.', en: 'No payment details were exposed, only display names.' },
          },
          {
            id: 'w205d2-q3',
            question: { vi: 'Tại sao họ gửi thông báo nội bộ (internal memo)?', en: 'Why are they sending an internal memo?' },
            options: ['So Support uses the exact same unified message', 'To announce a holiday', 'To blame marketing'],
            correctIndex: 0,
            explanation: { vi: 'Để bộ phận Hỗ trợ dùng chính xác cùng một thông điệp thống nhất.', en: 'So Support uses the exact same wording.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w205-bridging-tough-questions',
      title: { vi: 'Kỹ thuật "Bridging": Trả lời câu hỏi gài bẫy từ truyền thông', en: 'Media & Stakeholder Q&A: The Bridging Technique' },
      subtitle: { vi: 'bridge back, stay on message, off the record, key point', en: 'Answer tough questions calmly and steer back to verified facts' },
      goal: {
        vi: 'Biết cách dùng kỹ thuật "Bridging" (bắt cầu) khi đối mặt với câu hỏi gài bẫy hoặc ép suy đoán: trả lời ngắn gọn rồi lái về thông điệp chính.',
        en: 'Use bridging phrases to handle loaded questions and steer back to your core verified message.',
      },
      intro: {
        vi: 'Khi phóng viên hoặc khách hàng lớn hỏi câu gài bẫy ("Có phải hệ thống của bạn bảo mật kém nên mới bị thế không?"), đừng lặp lại từ tiêu cực của họ. Hãy dùng kỹ thuật Bridging!',
        en: 'When asked a loaded question ("Is your security weak?"), never repeat the negative phrase. Use bridging to steer back to facts.',
      },
      vocab: [
        { en: 'loaded question', ipa: '/ˈloʊ.dɪd ˈkwes.tʃən/', vi: 'câu hỏi gài bẫy / mang sẵn định kiến', example: 'Avoid repeating the negative premise inside a loaded question.', exampleVi: 'Tránh lặp lại tiền đề tiêu cực nằm trong một câu hỏi gài bẫy.' },
        { en: 'what matters most', ipa: '/wʌt ˈmæt.ərz moʊst/', vi: 'điều quan trọng nhất lúc này', example: 'What matters most right now is keeping customer accounts secure.', exampleVi: 'Điều quan trọng nhất lúc này là giữ an toàn cho tài khoản khách hàng.' },
      ],
      patterns: [
        {
          en: 'What I can tell you for certain is [fact], and what matters most right now is [action].',
          vi: 'Điều tôi có thể nói chắc chắn với bạn là [sự thật], và điều quan trọng nhất lúc này là [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'certain /ˈsɜːr.tən/',
          ipa: '/ˈsɜːr.tən/',
          tip: { vi: 'Nhấn âm đầu SUR: SUR-tən.', en: 'Stress SUR: SUR-tuhn.' },
          example: 'for certain · what matters most · verified',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Reporter', text: 'Sources say your team ignored security warnings for months. Is that true?' },
        { speaker: 'B', speakerLabel: 'Spokesperson', text: 'I won’t comment on anonymous rumors. What I can tell you for certain is that our security team runs weekly audits, and no payment data was compromised.' },
        { speaker: 'A', speakerLabel: 'Reporter', text: 'Will customers leave over this?' },
        { speaker: 'B', speakerLabel: 'Spokesperson', text: 'What matters most right now is supporting our users transparently—we’ve already notified every affected account directly.' },
      ],
      missionSteps: [
        { vi: 'Nghe phần hỏi đáp và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the Q&A and answer the 3 questions.' },
      ],
      voicePromptEn: 'What I can tell you for certain is that no payment data was compromised, and what matters most is supporting our users transparently.',
      voicePromptVi: 'Điều tôi có thể khẳng định chắc chắn là không có dữ liệu thanh toán nào bị xâm phạm, và điều quan trọng nhất là hỗ trợ người dùng minh bạch.',
      nextDayTeaser: { vi: 'Ngày 4: Khôi phục niềm tin sau khủng hoảng (Post-Crisis Trust Rebuild)!', en: 'Day 4: Rebuilding trust after a crisis!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe phần phỏng vấn và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w205d3-q1',
            question: { vi: 'Người phát ngôn xử lý tin đồn ẩn danh thế nào?', en: 'How does the spokesperson handle the anonymous rumor?' },
            options: ['Gets angry', 'Declines to comment on rumors and states verified audit facts', 'Agrees with the reporter'],
            correctIndex: 1,
            explanation: { vi: 'Từ chối bình luận tin đồn và khẳng định sự thật về kiểm toán hàng tuần.', en: 'Declines to comment on rumors and bridges to verified audit facts.' },
          },
          {
            id: 'w205d3-q2',
            question: { vi: 'Dữ liệu nào được khẳng định vẫn an toàn?', en: 'What data is confirmed to be safe?' },
            options: ['Payment data', 'Public blog posts', 'Marketing flyers'],
            correctIndex: 0,
            explanation: { vi: 'Dữ liệu thanh toán không bị xâm phạm.', en: 'No payment data was compromised.' },
          },
          {
            id: 'w205d3-q3',
            question: { vi: 'Công ty đã làm gì với các tài khoản bị ảnh hưởng?', en: 'What has the company already done for affected accounts?' },
            options: ['Notified every affected account directly', 'Deleted their accounts', 'Ignored them'],
            correctIndex: 0,
            explanation: { vi: 'Đã thông báo trực tiếp tới từng tài khoản bị ảnh hưởng.', en: 'Notified every affected account directly.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w205-post-crisis-trust-rebuild',
      title: { vi: 'Khôi phục uy tín sau khủng hoảng', en: 'Rebuilding Stakeholder Trust After a Crisis' },
      subtitle: { vi: 'transparency report, third-party audit, earn back trust', en: 'Follow up with proof, not just apologies' },
      goal: {
        vi: 'Nghe hiểu cách một tổ chức khôi phục niềm tin sau khủng hoảng bằng báo cáo minh bạch và kiểm toán độc lập.',
        en: 'Understand how organizations rebuild trust post-crisis using transparency reports and independent audits.',
      },
      intro: {
        vi: 'Lời xin lỗi chỉ là bước đầu; hành động chứng minh sự thay đổi mới lấy lại được niềm tin. Hãy nghe thông điệp hậu khủng hoảng gửi đối tác lớn.',
        en: 'Apologies are only step one; verifiable proof earns back trust. Listen to a post-crisis partner update.',
      },
      vocab: [
        { en: 'transparency report', ipa: '/trænsˈper.ən.si rɪˈpɔːrt/', vi: 'báo cáo minh bạch (công khai sự việc & cách khắc phục)', example: 'Publishing a full transparency report helped calm enterprise buyers.', exampleVi: 'Công bố báo cáo minh bạch đầy đủ giúp trấn an các khách hàng doanh nghiệp.' },
        { en: 'earn back trust', ipa: '/ɜːrn bæk trʌst/', vi: 'lấy lại niềm tin', example: 'We know we have to earn back your trust through consistent action.', exampleVi: 'Chúng tôi biết mình phải lấy lại niềm tin của bạn bằng hành động nhất quán.' },
      ],
      patterns: [
        {
          en: 'We know words aren’t enough—to earn back your trust, we’re publishing [report] and bringing in [independent audit].',
          vi: 'Chúng tôi biết lời nói là chưa đủ—để lấy lại niềm tin, chúng tôi sẽ công bố [báo cáo] và mời [kiểm toán độc lập].',
        },
      ],
      pronunciation: [
        {
          sound: 'independent /ˌɪn.dɪˈpen.dənt/',
          ipa: '/ˌɪn.dɪˈpen.dənt/',
          tip: { vi: 'Nhấn âm ba PEN: in-di-PEN-dənt.', en: 'Stress PEN: in-di-PEN-duhnt.' },
          example: 'independent audit · transparency report',
        },
      ],
      audioLines: [
        'We know that earning back your trust takes verified action, not just an apology.',
        'Today we’re publishing our full transparency report detailing the exact timeline and fix.',
        'In addition, we’ve engaged an independent third-party auditor to review our safeguards.',
        'We’ll share the audit summary with all partners next month.',
      ],
      missionSteps: [
        { vi: 'Nghe thông điệp hậu khủng hoảng và trả lời 3 câu hỏi.', en: 'Listen to the post-crisis message and answer the 3 questions.' },
      ],
      voicePromptEn: 'We know earning back your trust takes verified action, so we are publishing a transparency report and bringing in an independent auditor.',
      voicePromptVi: 'Chúng tôi biết lấy lại niềm tin cần hành động kiểm chứng được, nên chúng tôi sẽ công bố báo cáo minh bạch và mời kiểm toán độc lập.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing giọng điệu bản lĩnh trong khủng hoảng!', en: 'Day 5: Shadowing poised crisis communication!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w205d4-q1',
            question: { vi: 'Công ty công bố tài liệu gì hôm nay?', en: 'What is the company publishing today?' },
            options: ['A full transparency report', 'A holiday catalog', 'A price hike'],
            correctIndex: 0,
            explanation: { vi: 'Báo cáo minh bạch đầy đủ nêu rõ dòng thời gian và cách khắc phục.', en: 'A full transparency report detailing the timeline and fix.' },
          },
          {
            id: 'w205d4-q2',
            question: { vi: 'Họ mời ai vào để rà soát các rào chắn an toàn?', en: 'Who have they engaged to review their safeguards?' },
            options: ['An independent third-party auditor', 'A marketing agency', 'An intern'],
            correctIndex: 0,
            explanation: { vi: 'Một đơn vị kiểm toán độc lập bên thứ ba.', en: 'An independent third-party auditor.' },
          },
          {
            id: 'w205d4-q3',
            question: { vi: 'Khi nào các đối tác sẽ nhận được bản tóm tắt kiểm toán?', en: 'When will partners receive the audit summary?' },
            options: ['Next month', 'In two years', 'Never'],
            correctIndex: 0,
            explanation: { vi: 'Vào tháng tới.', en: 'Next month.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w205-crisis-shadowing',
      title: { vi: 'Shadowing: Phát ngôn bản lĩnh, điềm tĩnh trước áp lực', en: 'Shadowing: Poised Crisis Spokesperson Delivery' },
      subtitle: { vi: 'Chắc chắn, rõ ràng, không phòng thủ', en: 'Project authority and empathy simultaneously' },
      goal: {
        vi: 'Nói trôi chảy 4 câu phát ngôn khủng hoảng với nhịp độ chắc chắn, nhấn mạnh các từ khóa sự thật và hành động.',
        en: 'Shadow 4 crisis statements with poised pacing, stressing verified facts and concrete actions.',
      },
      intro: {
        vi: 'Khi đứng trước câu hỏi dồn dập, tốc độ nói ổn định giúp bạn nắm quyền kiểm soát cuộc trao đổi. Hãy đọc đuổi 4 câu phát ngôn chuẩn sau.',
        en: 'Under rapid-fire questions, steady pacing keeps you in control. Shadow these 4 crisp statements.',
      },
      vocab: [
        { en: 'poised', ipa: '/pɔɪzd/', vi: 'điềm tĩnh, chững chạc, làm chủ tình thế', example: 'She remained poised throughout the tough press briefing.', exampleVi: 'Cô ấy giữ được vẻ điềm tĩnh suốt buổi họp báo căng thẳng.' },
      ],
      patterns: [
        {
          en: 'I won’t speculate before the review finishes; what I can confirm is [fact].',
          vi: 'Tôi sẽ không suy đoán trước khi rà soát xong; điều tôi có thể xác nhận là [sự thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'poised /pɔɪzd/',
          ipa: '/pɔɪzd/',
          tip: { vi: 'Một âm tiết, kết thúc bằng /zd/: POIZD.', en: 'One syllable ending in /zd/: POIZD.' },
          example: 'poised · confirmed · transparent',
        },
      ],
      audioLines: [
        'We are aware of the issue and are actively investigating with our engineering team.',
        'I won’t speculate on the root cause until we have verified facts.',
        'What I can tell you for certain is that payment data remained completely secure.',
        'To earn back trust, we’re publishing a full transparency report this week.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi 4 câu phát ngôn khủng hoảng.', en: 'Listen and shadow the 4 crisis spokesperson lines.' },
      ],
      voicePromptEn: 'I will not speculate before the review finishes; what I can tell you for certain is that payment data remained secure.',
      voicePromptVi: 'Tôi sẽ không suy đoán trước khi rà soát xong; điều tôi có thể khẳng định chắc chắn là dữ liệu thanh toán vẫn an toàn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng phó khủng hoảng truyền thông!', en: 'Day 6: Crisis comms Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w205-crisis-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ ứng phó khủng hoảng trong 6 giây', en: 'Speed Drill: Rapid Crisis Communication' },
      subtitle: { vi: '5 tình huống truyền thông khẩn cấp', en: '5 timed crisis-response prompts' },
      goal: {
        vi: 'Phản xạ nhanh để phát thông cáo giữ nhịp, từ chối suy đoán, dùng kỹ thuật bridging và cam kết minh bạch.',
        en: 'Respond in 6 seconds to issue holding statements, refuse speculation, bridge tough questions, and rebuild trust.',
      },
      intro: {
        vi: 'Trong khủng hoảng, một câu nói hớ có thể thành tiêu đề báo chí. Hãy luyện phản xạ an toàn và bản lĩnh ngay bây giờ!',
        en: 'In a crisis, one careless phrase becomes a headline. Drill safe, poised responses now!',
      },
      vocab: [
        { en: 'verified', ipa: '/ˈver.ə.faɪd/', vi: 'đã được kiểm chứng', example: 'Only share verified numbers in external updates.', exampleVi: 'Chỉ chia sẻ các con số đã được kiểm chứng trong thông báo ra ngoài.' },
      ],
      patterns: [
        {
          en: 'We are sharing verified updates every [interval] until this is resolved.',
          vi: 'Chúng tôi sẽ chia sẻ cập nhật đã kiểm chứng mỗi [khoảng thời gian] cho tới khi xử lý xong.',
        },
      ],
      pronunciation: [
        {
          sound: 'verified /ˈver.ə.faɪd/',
          ipa: '/ˈver.ə.faɪd/',
          tip: { vi: 'Nhấn âm đầu VER: VER-ə-faid.', en: 'Stress VER: VER-uh-fide.' },
          example: 'verified · holding statement · bridge',
        },
      ],
      audioLines: [
        'We’re aware of the report and actively investigating.',
        'What matters most right now is protecting our users.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill ứng phó khủng hoảng.', en: 'Complete all 5 crisis Speed Drill prompts.' },
      ],
      voicePromptEn: 'We are sharing verified updates every hour until this issue is fully contained and resolved.',
      voicePromptVi: 'Chúng tôi sẽ chia sẻ cập nhật đã kiểm chứng mỗi giờ cho tới khi sự cố được khoanh vùng và xử lý xong.',
      nextDayTeaser: { vi: 'Ngày 7: Mô phỏng họp báo / chất vấn khủng hoảng trực tiếp!', en: 'Day 7: Live Crisis Communication Simulation!' },
      speedDrill: [
        {
          id: 'w205-sd1',
          questionEn: 'Deliver a 1-sentence holding statement when a rumor breaks online.',
          questionVi: 'Đưa ra thông cáo giữ nhịp 1 câu khi tin đồn vừa nổ ra trên mạng.',
          responseSeconds: 6,
          modelAnswerEn: 'We are aware of the reports, we are actively investigating, and we will share verified facts within the hour.',
          hintVi: 'Dùng "aware of", "actively investigating", "verified facts".',
        },
        {
          id: 'w205-sd2',
          questionEn: 'A journalist presses you to guess why the leak happened. Refuse to speculate.',
          questionVi: 'Phóng viên ép bạn đoán nguyên nhân rò rỉ. Hãy từ chối suy đoán.',
          responseSeconds: 6,
          modelAnswerEn: 'I will not speculate before our engineers finish the review; what I can confirm is that we have contained the issue.',
          hintVi: 'Dùng "speculate" và "contained".',
        },
        {
          id: 'w205-sd3',
          questionEn: 'Bridge away from a loaded question: "Why did you hide this from users?"',
          questionVi: 'Dùng kỹ thuật Bridging thoát khỏi câu hỏi gài bẫy: "Sao các anh giấu người dùng?"',
          responseSeconds: 6,
          modelAnswerEn: 'What matters most right now is transparency—we have already notified affected accounts directly and posted a public update.',
          hintVi: 'Dùng "What matters most right now...".',
        },
        {
          id: 'w205-sd4',
          questionEn: 'Align internal teams so Support and PR say the exact same thing.',
          questionVi: 'Thống nhất nội bộ để bộ phận Hỗ trợ và Truyền thông nói cùng một thông điệp.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us send an internal memo immediately so every team shares one unified message.',
          hintVi: 'Dùng "internal memo" và "unified message".',
        },
        {
          id: 'w205-sd5',
          questionEn: 'State how you will earn back partner trust after the crisis.',
          questionVi: 'Nêu cách bạn sẽ lấy lại niềm tin đối tác sau khủng hoảng.',
          responseSeconds: 6,
          modelAnswerEn: 'To earn back your trust, we are publishing a full transparency report and bringing in an independent auditor.',
          hintVi: 'Dùng "earn back trust", "transparency report", "independent auditor".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w205-crisis-simulation-roleplay',
      title: { vi: 'Nhập vai: Mô phỏng đối thoại xử lý khủng hoảng truyền thông', en: 'Role-Play: Live Crisis Communication Simulation' },
      subtitle: { vi: '6 lượt đối mặt chất vấn từ phóng viên/đối tác lớn', en: '6-turn high-stakes crisis interview with Journalist Dana' },
      goal: {
        vi: 'Ứng dụng toàn bộ kỹ năng tuần 205: đưa thông cáo giữ nhịp, không suy đoán, dùng bridging thoát bẫy và cam kết minh bạch.',
        en: 'Handle a live crisis interview: stay on message, refuse speculation, bridge loaded questions, and commit to verified follow-ups.',
      },
      intro: {
        vi: 'Phóng viên Dana đang gọi hỏi gắt về tin đồn lộ dữ liệu người dùng trên mạng xã hội. Bạn là Người phát ngôn chính thức—hãy giữ bình tĩnh, bảo vệ uy tín và truyền đạt thông điệp chính xác!',
        en: 'Journalist Dana is pressing you live about an online data-leak rumor. As Spokesperson, stay poised, avoid speculation, and bridge to verified facts!',
      },
      vocab: [
        { en: 'stay on message', ipa: '/steɪ ɑːn ˈmes.ɪdʒ/', vi: 'bám sát thông điệp chính đã thống nhất', example: 'Staying on message prevents conflicting headlines.', exampleVi: 'Bám sát thông điệp chính giúp tránh các tiêu đề báo chí trái ngược nhau.' },
      ],
      patterns: [
        {
          en: 'To stay on message, I want to reiterate that [verified fact].',
          vi: 'Để bám sát thông tin chính xác, tôi xin nhắc lại rằng [sự thật đã kiểm chứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'reiterate /riˈɪt.ə.reɪt/',
          ipa: '/riˈɪt.ə.reɪt/',
          tip: { vi: 'Nhấn âm hai IT: ree-IT-ə-reit.', en: 'Stress IT: ree-IT-uh-rate.' },
          example: 'reiterate · stay on message · verified',
        },
      ],
      audioLines: [
        'We have contained the issue and notified every affected user directly.',
        'We’re bringing in an independent auditor to verify our safeguards.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt mô phỏng chất vấn với Dana.', en: 'Complete the 6-turn crisis interview with Dana.' },
        { vi: 'Tự đánh giá theo 4 tiêu chí.', en: 'Complete the 4-criterion rubric.' },
      ],
      voicePromptEn: 'To stay on message, I want to reiterate that no payment data was compromised and we have contained the issue.',
      voicePromptVi: 'Để bám sát thông tin chính xác, tôi xin nhắc lại là không có dữ liệu thanh toán nào bị xâm phạm và chúng tôi đã khoanh vùng sự cố.',
      nextDayTeaser: { vi: 'Tuần 206: Checkpoint 18 — Tổng ôn & Kiểm tra toàn bộ Tuần 197–205!', en: 'Week 206: Checkpoint 18 — Full Module Review (Weeks 197–205)!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn trực tiếp với phóng viên Dana về tin đồn rò rỉ dữ liệu khách hàng.', en: 'Live crisis interview with Journalist Dana regarding an online customer data rumor.' },
        partnerName: 'Dana',
        learnerRole: 'Official Spokesperson',
        lines: [
          { speaker: 'partner', en: 'Users on social media are claiming your app leaked credit card numbers this morning. Can you confirm if you’ve been hacked?', vi: 'Người dùng trên mạng xã hội đang nói ứng dụng của anh chị làm lộ số thẻ tín dụng sáng nay. Anh chị xác nhận có phải bị hack không?' },
          { speaker: 'learner', en: 'We’re aware of the posts and have already contained the technical glitch. What I can tell you for certain is that zero credit card or payment data was exposed—only public display names were briefly visible.', vi: 'Chúng tôi đã nắm được các bài đăng và đã khoanh vùng xong lỗi kỹ thuật. Điều tôi có thể khẳng định chắc chắn là không hề có số thẻ hay dữ liệu thanh toán nào bị lộ—chỉ có tên hiển thị bị hiện nhầm trong chốc lát.', hint: { vi: 'Khẳng định đã khoanh vùng và đưa sự thật đã kiểm chứng.', en: 'Confirm containment and state the verified fact.' } },
          { speaker: 'partner', en: 'So why did this happen? Was it sloppy coding by your team?', vi: 'Vậy tại sao chuyện này lại xảy ra? Có phải do đội ngũ lập trình cẩu thả không?' },
          { speaker: 'learner', en: 'I won’t speculate on the technical root cause until our engineers finish their full review. What matters most right now is that our users are protected and we’ve notified affected accounts directly.', vi: 'Tôi sẽ không suy đoán nguyên nhân kỹ thuật trước khi nhóm kỹ sư hoàn tất rà soát. Điều quan trọng nhất lúc này là người dùng được bảo vệ và chúng tôi đã thông báo trực tiếp tới các tài khoản liên quan.', hint: { vi: 'Từ chối suy đoán và dùng Bridging sang hành động bảo vệ người dùng.', en: 'Refuse to speculate and bridge to user protection.' } },
          { speaker: 'partner', en: 'How can customers trust that this won’t happen again next month?', vi: 'Làm sao khách hàng tin được chuyện này sẽ không lặp lại vào tháng sau?' },
          { speaker: 'learner', en: 'We know we have to earn back trust with action—we’re publishing a full transparency report this week and bringing in an independent third-party auditor to verify our safeguards.', vi: 'Chúng tôi biết mình phải lấy lại niềm tin bằng hành động—tuần này chúng tôi sẽ công bố báo cáo minh bạch đầy đủ và mời kiểm toán độc lập bên thứ ba rà soát hệ thống bảo vệ.', hint: { vi: 'Cam kết công bố báo cáo minh bạch và kiểm toán độc lập.', en: 'Commit to a transparency report and independent audit.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w205-c1', label: { vi: 'Bám sát sự thật đã kiểm chứng', en: 'Verified Facts Only' }, description: { vi: 'Từ chối suy đoán, không lặp lại từ ngữ gài bẫy.', en: 'Refuses speculation and avoids repeating loaded negative premises.' }, maxPoints: 5 },
        { id: 'w205-c2', label: { vi: 'Kỹ thuật Bridging mượt mà', en: 'Effective Bridging' }, description: { vi: 'Chuyển hướng khéo léo từ câu hỏi khó về thông điệp chính.', en: 'Smoothly pivots from tough questions back to key messages.' }, maxPoints: 5 },
        { id: 'w205-c3', label: { vi: 'Thể hiện sự đồng cảm & trách nhiệm', en: 'Empathy & Accountability' }, description: { vi: 'Đặt sự an toàn của người dùng lên hàng đầu và cam kết minh bạch.', en: 'Prioritizes user safety and commits to transparency.' }, maxPoints: 5 },
        { id: 'w205-c4', label: { vi: 'Giữ phong thái điềm tĩnh', en: 'Poised Delivery' }, description: { vi: 'Nói chắc chắn, tốc độ ổn định dưới áp lực.', en: 'Maintains calm, steady pacing under questioning.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_206 = buildWeekLessons({
  weekNumber: 206,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 18 · Ôn tập Tuần 197–205',
  weekTitleEn: 'Checkpoint 18 · Weeks 197–205 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'w206-checkpoint-diagnostic-vocab',
      title: { vi: 'Ôn tập chặng 1: Chẩn đoán sự cố & Hạ nhiệt căng thẳng', en: 'Review Part 1: Root Cause & De-escalation' },
      subtitle: { vi: 'root cause, symptom, acknowledge, take a step back, common ground', en: 'Consolidate Weeks 197–198 diagnostic and calming language' },
      goal: {
        vi: 'Tổng ôn từ vựng và mẫu câu của Tuần 197–198: phân biệt triệu chứng với nguyên nhân gốc và hạ nhiệt đối phương không phòng thủ.',
        en: 'Consolidate Weeks 197–198 skills: separating symptoms from root causes and de-escalating tension calmly.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 18! Tuần này tổng hợp toàn bộ kỹ năng xử lý sự cố, đàm phán và khủng hoảng từ Tuần 197 đến 205. Ngày 1 ôn lại chẩn đoán nguyên nhân và hạ nhiệt căng thẳng.',
        en: 'Welcome to Checkpoint 18! This week integrates everything from Weeks 197–205. Day 1 revisits root cause analysis and de-escalation.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ˈruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Patching the symptom leaves the root cause untouched.', exampleVi: 'Vá triệu chứng thì nguyên nhân gốc rễ vẫn còn nguyên.' },
        { en: 'single point of failure', ipa: '/ˌsɪŋ.ɡəl pɔɪnt əv ˈfeɪl.jər/', vi: 'điểm lỗi đơn lẻ', example: 'Manual approval was a single point of failure.', exampleVi: 'Khâu duyệt thủ công từng là điểm lỗi đơn lẻ.' },
        { en: 'take a step back', ipa: '/teɪk ə step bæk/', vi: 'lùi lại một bước nhìn toàn cảnh', example: 'Let us take a step back and focus on our common ground.', exampleVi: 'Hãy lùi lại một bước và tập trung vào điểm chung.' },
      ],
      patterns: [
        {
          en: 'I hear why this is frustrating, and rather than patching the symptom, let’s trace the root cause together.',
          vi: 'Tôi hiểu vì sao việc này gây bức xúc, và thay vì vá triệu chứng, hãy cùng truy tìm nguyên nhân gốc rễ nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/əkˈnɑː.lɪdʒ/',
          tip: { vi: 'Chữ "k" câm, nhấn âm hai NAH: ək-NAH-lij.', en: 'Silent "k", stress NAH: uhk-NAH-lij.' },
          example: 'acknowledge · symptom · common ground',
        },
      ],
      audioLines: [
        'I hear how disruptive this outage was, and I’m taking ownership of getting you back on track.',
        'On the surface it looked like a network glitch, but the underlying root cause was a missing rate limiter.',
        'Let’s not jump to conclusions—let’s isolate the logs and verify the timeline.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tổng ôn Tuần 197–198 và tự thu âm lại không nhìn chữ.', en: 'Listen to the 3 review lines and record without reading.' },
      ],
      voicePromptEn: 'I hear why this delay is frustrating, and rather than patching the symptom, let us trace it back to the root cause.',
      voicePromptVi: 'Tôi hiểu vì sao sự chậm trễ này gây bức xúc, và thay vì vá triệu chứng, hãy cùng truy ngược về nguyên nhân gốc rễ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tình huống tổng hợp Đàm phán Win-Win & Từ chối khéo!', en: 'Day 2: Listening review on Win-Win Negotiation & Tactful Refusal!' },
    },
    {
      dayNumber: 2,
      slug: 'w206-checkpoint-negotiation-listening',
      title: { vi: 'Ôn tập chặng 2: Đàm phán Win-Win & Từ chối khéo', en: 'Review Listening: Win-Win Trade-Offs & Saying No' },
      subtitle: { vi: 'at capacity, trade-off, phased rollout, counter-proposal', en: 'Integrate Weeks 199 & 201 in a real client dialogue' },
      goal: {
        vi: 'Nghe hiểu đoạn hội thoại kết hợp cả từ chối khéo yêu cầu ngoài phạm vi lẫn đàm phán đánh đổi đôi bên cùng có lợi.',
        en: 'Comprehend a realistic conversation combining scope boundary protection with win-win trade-offs.',
      },
      intro: {
        vi: 'Trong thực tế, từ chối khéo và đàm phán win-win luôn đi cùng nhau. Hãy nghe cách Hannah xử lý yêu cầu gấp ngoài phạm vi của khách hàng.',
        en: 'In real work, tactful refusal and win-win negotiation go hand in hand. Listen to Hannah handle an urgent out-of-scope request.',
      },
      vocab: [
        { en: 'counter-proposal', ipa: '/ˈkaʊn.tər.prəˌpoʊ.zəl/', vi: 'đề xuất thay thế', example: 'Pairing a no with a counter-proposal keeps the deal alive.', exampleVi: 'Kèm theo đề xuất thay thế khi từ chối giúp giữ được thỏa thuận.' },
        { en: 'phased rollout', ipa: '/feɪzd ˈroʊl.aʊt/', vi: 'triển khai theo giai đoạn', example: 'A phased rollout protects quality under tight deadlines.', exampleVi: 'Triển khai theo giai đoạn bảo vệ chất lượng khi hạn chót gấp.' },
      ],
      patterns: [
        {
          en: 'We’re at capacity for [date], though as a counter-proposal we can do a phased rollout if you can [condition].',
          vi: 'Chúng tôi đã kín công suất cho [ngày], nhưng đề xuất thay thế là chia giai đoạn nếu bạn có thể [điều kiện].',
        },
      ],
      pronunciation: [
        {
          sound: 'concession /kənˈseʃ.ən/',
          ipa: '/kənˈseʃ.ən/',
          tip: { vi: 'Nhấn âm hai SESH: kən-SESH-ən.', en: 'Stress SESH: kuhn-SESH-uhn.' },
          example: 'concession · counter-proposal · at capacity',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'Can you add custom analytics and three extra templates before Friday’s launch at no extra cost?' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'I’d love to support your launch, though our team is at capacity and those extras fall outside our original scope.' },
        { speaker: 'A', speakerLabel: 'Client', text: 'We really need at least the analytics for Friday’s board demo.' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'Here’s a middle ground: if you sign a quick change order for the analytics today, we’ll prioritize that for Friday and queue the three templates for Phase 2 next week.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng hợp và trả lời 3 câu hỏi Checkpoint.', en: 'Listen and answer the 3 Checkpoint questions.' },
      ],
      voicePromptEn: 'Our team is at capacity, though as a counter-proposal we can prioritize analytics for Friday if we queue the templates for Phase 2.',
      voicePromptVi: 'Nhóm tôi đã kín công suất, nhưng đề xuất thay thế là ưu tiên phần phân tích cho thứ Sáu nếu xếp các mẫu kia sang Giai đoạn 2.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe tổng hợp Xử lý gián đoạn & Leo thang không đổ lỗi!', en: 'Day 3: Listening review on Outages & Blameless Escalation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w206d2-q1',
            question: { vi: 'Khách hàng yêu cầu thêm gì miễn phí?', en: 'What does the client ask to add for free?' },
            options: ['Custom analytics and three extra templates', 'Free hosting for a year', 'A mobile app'],
            correctIndex: 0,
            explanation: { vi: 'Phân tích tùy chỉnh và 3 mẫu bổ sung.', en: 'Custom analytics and three extra templates.' },
          },
          {
            id: 'w206d2-q2',
            question: { vi: 'Hannah từ chối dựa trên hai lý do nào?', en: 'What two reasons does Hannah cite?' },
            options: ['Team is at capacity and items fall outside original scope', 'Weekend holiday and server crash', 'No designer available'],
            correctIndex: 0,
            explanation: { vi: 'Nhóm đã kín công suất và các hạng mục nằm ngoài phạm vi ban đầu.', en: 'The team is at capacity and the items fall outside original scope.' },
          },
          {
            id: 'w206d2-q3',
            question: { vi: 'Điều kiện đánh đổi trong phương án trung gian là gì?', en: 'What is the trade-off in Hannah’s middle ground?' },
            options: ['Sign a change order today to get analytics Friday, templates in Phase 2', 'Wait until next year', 'Cancel the launch'],
            correctIndex: 0,
            explanation: { vi: 'Ký phụ lục bổ sung hôm nay để lấy phần phân tích vào thứ Sáu, 3 mẫu sang Giai đoạn 2.', en: 'Sign a change order today for analytics on Friday, and queue templates for Phase 2.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w206-checkpoint-outage-escalation-listening',
      title: { vi: 'Ôn tập chặng 3: Sự cố, Leo thang & Post-Mortem', en: 'Review Listening: Outages, Escalation & Post-Mortems' },
      subtitle: { vi: 'ETA, workaround, bottom line, blameless, guardrail', en: 'Integrate Weeks 200, 202, and 203' },
      goal: {
        vi: 'Nghe hiểu chuỗi xử lý sự cố khép kín: báo ETA + giải pháp tạm thời, báo cáo leo thang không đổ lỗi và rút kinh nghiệm hệ thống.',
        en: 'Follow an end-to-end incident flow: ETA + workaround, blameless escalation, and systemic guardrails.',
      },
      intro: {
        vi: 'Một sự cố chuyên nghiệp đi qua 3 nhịp: Ứng phó tức thời (Tuần 200) → Leo thang gỡ nghẽn (Tuần 202) → Rút kinh nghiệm (Tuần 203). Hãy nghe tình huống tổng hợp sau.',
        en: 'Pro incident handling follows three beats: immediate workaround (W200) → blameless escalation (W202) → guardrail post-mortem (W203).',
      },
      vocab: [
        { en: 'workaround', ipa: '/ˈwɜːrk.ə.raʊnd/', vi: 'giải pháp tạm thời', example: 'A fast workaround keeps clients moving while we fix the root cause.', exampleVi: 'Giải pháp tạm thời nhanh giúp khách không bị tắc trong lúc ta sửa gốc rễ.' },
        { en: 'guardrail', ipa: '/ˈɡɑːrd.reɪl/', vi: 'hàng rào bảo vệ hệ thống', example: 'Post-mortems should end with automated guardrails.', exampleVi: 'Buổi họp rút kinh nghiệm nên kết thúc bằng hàng rào bảo vệ tự động.' },
      ],
      patterns: [
        {
          en: 'Our ETA is [time] with [workaround] in place; afterward, we’ll add a [guardrail] in the post-mortem.',
          vi: 'Dự kiến hoàn thành lúc [giờ] kèm [giải pháp tạm thời]; sau đó ta sẽ thêm [hàng rào bảo vệ] trong buổi họp rút kinh nghiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt.ɪ.ɡeɪt/',
          ipa: '/ˈmɪt.ɪ.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu MIT: MIT-ə-geit.', en: 'Stress MIT: MIT-uh-gate.' },
          example: 'mitigate · workaround · guardrail',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'Bottom line: our payment webhook is down, and we need leadership sign-off to fail over to our backup provider.' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Approved—switch over now. What’s the ETA and user workaround?' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Failover takes fifteen minutes, and Support is already sharing a manual invoice link as a workaround.' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Great. Once we issue the all-clear, schedule a blameless post-mortem so we add an automated failover guardrail.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi Checkpoint.', en: 'Listen and answer the 3 Checkpoint questions.' },
      ],
      voicePromptEn: 'Bottom line: we need sign-off to switch to our backup provider; failover takes fifteen minutes and we have a workaround ready.',
      voicePromptVi: 'Tóm lại: chúng tôi cần duyệt chuyển sang nhà cung cấp dự phòng; chuyển đổi mất 15 phút và giải pháp tạm thời đã sẵn sàng.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe tổng hợp Hợp đồng, Giá cả & Khủng hoảng truyền thông!', en: 'Day 4: Listening review on Pricing & Crisis Comms!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w206d3-q1',
            question: { vi: 'Quản lý cần Giám đốc duyệt việc gì?', en: 'What decision does the manager need from the Director?' },
            options: ['Sign-off to fail over to the backup provider', 'Hiring new staff', 'Giving a 50% refund'],
            correctIndex: 0,
            explanation: { vi: 'Duyệt chuyển sang nhà cung cấp dự phòng.', en: 'Sign-off to fail over to the backup provider.' },
          },
          {
            id: 'w206d3-q2',
            question: { vi: 'Giải pháp tạm thời đang được bộ phận Hỗ trợ gửi cho khách là gì?', en: 'What workaround is Support sharing with users?' },
            options: ['A manual invoice link', 'Calling by phone', 'Waiting until tomorrow'],
            correctIndex: 0,
            explanation: { vi: 'Một đường dẫn thanh toán hóa đơn thủ công.', en: 'A manual invoice link.' },
          },
          {
            id: 'w206d3-q3',
            question: { vi: 'Sau khi thông báo all-clear, họ sẽ làm gì?', en: 'What will they do after issuing the all-clear?' },
            options: ['Schedule a blameless post-mortem to add an automated guardrail', 'Forget the incident', 'Cancel the backup provider'],
            correctIndex: 0,
            explanation: { vi: 'Lên lịch họp rút kinh nghiệm không đổ lỗi để thêm hàng rào chuyển đổi tự động.', en: 'Schedule a blameless post-mortem to add an automated failover guardrail.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w206-checkpoint-pricing-crisis-listening',
      title: { vi: 'Ôn tập chặng 4: Hợp đồng, Giá cả & Khủng hoảng', en: 'Review Listening: Contracts, Pricing & Crisis Comms' },
      subtitle: { vi: 'redline, ROI, holding statement, verified facts, transparency', en: 'Integrate Weeks 204 and 205' },
      goal: {
        vi: 'Nghe hiểu bản tổng kết điều hành kết hợp xử lý phản hồi hợp đồng và truyền thông giữ uy tín với đối tác lớn.',
        en: 'Understand an executive update covering contract redlines and transparent crisis follow-up.',
      },
      intro: {
        vi: 'Ngày 4 ôn lại hai kỹ năng cấp cao: thương lượng hợp đồng/giá (Tuần 204) và truyền thông khủng hoảng minh bạch (Tuần 205).',
        en: 'Day 4 integrates high-stakes contract/pricing fluency (W204) with transparent crisis communication (W205).',
      },
      vocab: [
        { en: 'transparency report', ipa: '/trænsˈper.ən.si rɪˈpɔːrt/', vi: 'báo cáo minh bạch', example: 'Sharing the transparency report helped close the renewal.', exampleVi: 'Việc chia sẻ báo cáo minh bạch giúp chốt được hợp đồng gia hạn.' },
        { en: 'redline', ipa: '/ˈred.laɪn/', vi: 'đề xuất chỉnh sửa điều khoản hợp đồng', example: 'Both parties signed off after one minor redline.', exampleVi: 'Cả hai bên đã ký duyệt sau một chỉnh sửa nhỏ.' },
      ],
      patterns: [
        {
          en: 'To earn back confidence, we shared [verified facts] and agreed to [redline] ahead of renewal.',
          vi: 'Để lấy lại niềm tin, chúng tôi đã chia sẻ [sự thật kiểm chứng] và đồng ý [chỉnh sửa điều khoản] trước khi gia hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'transparency /trænsˈper.ən.si/',
          ipa: '/trænsˈper.ən.si/',
          tip: { vi: 'Nhấn âm hai PER: trans-PER-ən-si.', en: 'Stress PER: trans-PER-uhn-see.' },
          example: 'transparency · redline · verified',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Account Lead', text: 'After last week’s billing glitch, our biggest enterprise client paused their renewal.' },
        { speaker: 'B', speakerLabel: 'VP', text: 'How did you handle it?' },
        { speaker: 'A', speakerLabel: 'Account Lead', text: 'We sent a holding statement immediately, shared our transparency report with verified facts, and approved their redline for a thirty-day notice period.' },
        { speaker: 'B', speakerLabel: 'VP', text: 'Smart move—did they keep the original rate?' },
        { speaker: 'A', speakerLabel: 'Account Lead', text: 'Yes! They signed the annual contract with Net 30 terms this morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi Checkpoint.', en: 'Listen and answer the 3 Checkpoint questions.' },
      ],
      voicePromptEn: 'We shared our transparency report with verified facts, approved their thirty-day notice redline, and closed the annual renewal.',
      voicePromptVi: 'Chúng tôi đã chia sẻ báo cáo minh bạch với số liệu kiểm chứng, duyệt sửa thời hạn báo trước 30 ngày và chốt xong gia hạn năm.',
      nextDayTeaser: { vi: 'Ngày 5: Shadowing bài nói tổng hợp 1 phút chuẩn B2!', en: 'Day 5: Shadowing a 1-minute B2 executive summary!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w206d4-q1',
            question: { vi: 'Vì sao khách hàng doanh nghiệp từng tạm dừng gia hạn?', en: 'Why did the enterprise client initially pause renewal?' },
            options: ['After last week’s billing glitch', 'The product had too many features', 'They moved offices'],
            correctIndex: 0,
            explanation: { vi: 'Sau sự cố hiển thị hóa đơn tuần trước.', en: 'After last week’s billing glitch.' },
          },
          {
            id: 'w206d4-q2',
            question: { vi: 'Nhóm đã đồng ý chỉnh sửa điều khoản nào cho khách?', en: 'Which contract redline did the team approve?' },
            options: ['A 30-day notice period', 'Free lifetime service', 'Net 180 terms'],
            correctIndex: 0,
            explanation: { vi: 'Thời hạn báo trước gia hạn 30 ngày.', en: 'A thirty-day notice period.' },
          },
          {
            id: 'w206d4-q3',
            question: { vi: 'Kết quả cuối cùng của hợp đồng là gì?', en: 'What was the final contract outcome?' },
            options: ['They signed the annual contract at the original rate with Net 30', 'They canceled', 'They asked for a 50% discount'],
            correctIndex: 0,
            explanation: { vi: 'Khách đã ký hợp đồng năm giữ nguyên giá gốc với điều khoản Net 30.', en: 'They signed the annual contract at the original rate with Net 30 terms.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w206-checkpoint-shadowing',
      title: { vi: 'Shadowing: Bài phát biểu tổng hợp xử lý sự cố & đàm phán', en: 'Shadowing: Integrated B2 Problem-Solving Summary' },
      subtitle: { vi: 'Nối mượt 4 kỹ năng cốt lõi của Module 3', en: 'Deliver a polished 4-sentence executive update' },
      goal: {
        vi: 'Nói trôi chảy đoạn tóm tắt 4 câu kết hợp cả chẩn đoán gốc rễ, hạ nhiệt, đàm phán điều khoản và phòng ngừa tái diễn.',
        en: 'Shadow a cohesive 4-sentence executive summary uniting RCA, de-escalation, negotiation, and prevention.',
      },
      intro: {
        vi: 'Đây là bài luyện nói tổng hợp của cả Module 3. Hãy nghe và đọc đuổi để cảm nhận độ mượt và uy tín trong giọng nói B2 của bạn!',
        en: 'This is your integrated Module 3 speaking synthesis. Shadow these 4 lines to feel your B2 executive poise!',
      },
      vocab: [
        { en: 'cohesive', ipa: '/koʊˈhiː.sɪv/', vi: 'chặt chẽ, mạch lạc, gắn kết', example: 'A cohesive summary builds instant confidence with stakeholders.', exampleVi: 'Một bản tóm tắt mạch lạc tạo niềm tin ngay lập tức với các bên liên quan.' },
      ],
      patterns: [
        {
          en: 'To close the loop: we isolated the root cause, aligned on a win-win renewal, and added an automated guardrail.',
          vi: 'Để khép kín vấn đề: ta đã cô lập nguyên nhân gốc, thống nhất gia hạn đôi bên cùng có lợi và thêm hàng rào tự động.',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesive /koʊˈhiː.sɪv/',
          ipa: '/koʊˈhiː.sɪv/',
          tip: { vi: 'Nhấn âm hai HEE: kou-HEE-siv.', en: 'Stress HEE: koh-HEE-siv.' },
          example: 'cohesive · root cause · guardrail',
        },
      ],
      audioLines: [
        'We acknowledged the client’s frustration early and shared verified facts without speculating.',
        'In our blameless post-mortem, we traced the symptom back to a handoff gap and added an automated guardrail.',
        'Rather than discounting our core rate, we offered a phased rollout and approved a thirty-day notice redline.',
        'As a result, we restored confidence and closed the annual renewal on Net 30 terms.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi trọn vẹn 4 câu tổng hợp Module 3.', en: 'Listen and shadow all 4 integrated Module 3 lines.' },
      ],
      voicePromptEn: 'We traced the symptom back to a handoff gap, added an automated guardrail, and closed the annual renewal on Net 30 terms.',
      voicePromptVi: 'Chúng tôi đã truy ngược triệu chứng về khoảng trống bàn giao, thêm hàng rào tự động và chốt xong gia hạn năm với điều khoản Net 30.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng kiểm tra phản xạ Tuần 197–205!', en: 'Day 6: Checkpoint 18 Mixed Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w206-checkpoint-speed-drill',
      title: { vi: 'Speed Drill tổng hợp: 5 tình huống B2 liên hoàn', en: 'Checkpoint 18 Speed Drill: Mixed Crisis & Negotiation' },
      subtitle: { vi: 'Mỗi câu kiểm tra một tuần trọng tâm từ 197–205', en: '5 rapid prompts spanning the entire module' },
      goal: {
        vi: 'Phản xạ linh hoạt trong 6 giây qua 5 tình huống khác nhau: chẩn đoán gốc rễ, hạ nhiệt, từ chối khéo, báo leo thang và ứng phó khủng hoảng.',
        en: 'Switch seamlessly in 6 seconds across RCA, de-escalation, tactful refusal, blameless escalation, and crisis comms.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp cuối Module 3! Bạn sẽ phải chuyển trạng thái liên tục giữa 5 tình huống công sở thực tế.',
        en: 'Final Module 3 reflex challenge! Switch gears smoothly across 5 real workplace scenarios.',
      },
      vocab: [
        { en: 'adaptable', ipa: '/əˈdæp.tə.bəl/', vi: 'linh hoạt thích ứng nhanh', example: 'Senior leaders stay adaptable when priorities shift mid-call.', exampleVi: 'Lãnh đạo giỏi luôn thích ứng linh hoạt khi ưu tiên thay đổi ngay giữa cuộc gọi.' },
      ],
      patterns: [
        {
          en: 'Let’s separate the immediate workaround from the long-term preventive measure.',
          vi: 'Hãy tách riêng giải pháp tạm thời tức thời khỏi biện pháp phòng ngừa dài hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'adaptable /əˈdæp.tə.bəl/',
          ipa: '/əˈdæp.tə.bəl/',
          tip: { vi: 'Nhấn âm hai DAP: ə-DAP-tə-bəl.', en: 'Stress DAP: uh-DAP-tuh-buhl.' },
          example: 'adaptable · workaround · preventive',
        },
      ],
      audioLines: [
        'Let’s trace it back to the root cause rather than blaming individuals.',
        'What I can confirm is that our workaround is live right now.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp.', en: 'Complete all 5 integrated Speed Drill prompts.' },
      ],
      voicePromptEn: 'Let us separate the immediate workaround from our long-term preventive guardrail so both teams stay aligned.',
      voicePromptVi: 'Hãy tách giải pháp tạm thời tức thời khỏi hàng rào phòng ngừa dài hạn để hai nhóm luôn thống nhất.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng kết Checkpoint 18 — Xử lý khủng hoảng & Đàm phán gia hạn!', en: 'Day 7: Checkpoint 18 Capstone Simulation!' },
      speedDrill: [
        {
          id: 'w206-sd1',
          questionEn: '[W197] A teammate wants to restart the server and ignore the logs. Push back to find the root cause.',
          questionVi: '[W197] Đồng nghiệp muốn khởi động lại server rồi bỏ qua log. Hãy phản hồi để tìm nguyên nhân gốc.',
          responseSeconds: 6,
          modelAnswerEn: 'Restarting only treats the symptom—let us trace the logs back to the root cause before it recurs.',
          hintVi: 'Dùng "symptom" và "root cause".',
        },
        {
          id: 'w206-sd2',
          questionEn: '[W198] A client is angry about a missed deadline. Validate first without using "but".',
          questionVi: '[W198] Khách hàng đang giận vì trễ hạn. Hãy công nhận cảm xúc trước mà không dùng "but".',
          responseSeconds: 6,
          modelAnswerEn: 'I completely understand why this delay is frustrating, and my top priority is getting your launch back on track today.',
          hintVi: 'Công nhận sự bức xúc và nối bằng "and".',
        },
        {
          id: 'w206-sd3',
          questionEn: '[W199/201] Decline an extra out-of-scope feature for Friday and offer a Phase 2 trade-off.',
          questionVi: '[W199/201] Từ chối thêm tính năng ngoài phạm vi vào thứ Sáu và đề xuất đánh đổi sang Phase 2.',
          responseSeconds: 6,
          modelAnswerEn: 'That falls outside our original scope and we are at capacity, though we can ship it in Phase 2 if we sign a quick change order.',
          hintVi: 'Dùng "outside our original scope", "at capacity", "Phase 2".',
        },
        {
          id: 'w206-sd4',
          questionEn: '[W202/203] Escalate a 3-day blocker to your VP without blaming peers.',
          questionVi: '[W202/203] Báo cáo leo thang điểm nghẽn 3 ngày lên VP mà không đổ lỗi đồng nghiệp.',
          responseSeconds: 6,
          modelAnswerEn: 'Bottom line: a bandwidth constraint in legal review is blocking launch; we need sign-off on Option A or B to unblock it.',
          hintVi: 'Dùng "Bottom line:", "bandwidth constraint", "unblock".',
        },
        {
          id: 'w206-sd5',
          questionEn: '[W204/205] Reassure a partner during a glitch rumor and protect your renewal rate.',
          questionVi: '[W204/205] Trấn an đối tác khi có tin đồn sự cố và giữ vững mức giá gia hạn.',
          responseSeconds: 6,
          modelAnswerEn: 'We have contained the glitch with zero payment exposure, and we are sharing a transparency report so we can finalize renewal on Net 30.',
          hintVi: 'Dùng "contained", "transparency report", "Net 30".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w206-checkpoint-capstone-roleplay',
      title: { vi: 'Capstone Role-Play: Giải cứu hợp đồng giữa khủng hoảng', en: 'Checkpoint 18 Capstone: Crisis Recovery & Renewal' },
      subtitle: { vi: '8 lượt tổng hợp toàn bộ kỹ năng Tuần 197–205', en: '8-turn capstone simulation with VP of Operations Quinn' },
      goal: {
        vi: 'Vượt qua bài kiểm tra tổng hợp Checkpoint 18: hạ nhiệt đối tác lớn sau sự cố, báo cáo nguyên nhân gốc, từ chối giảm giá quá mức bằng giải pháp win-win và chốt gia hạn.',
        en: 'Pass the Checkpoint 18 capstone: de-escalate an upset VP, share verified root cause & guardrails, hold pricing boundaries, and close the renewal.',
      },
      intro: {
        vi: 'Đây là bài thi tốt nghiệp Module 3! Phó Chủ tịch Vận hành Quinn đang vừa bức xúc vì sự cố trễ đồng bộ hôm qua, vừa đòi giảm giá 20% để gia hạn và yêu cầu thêm tính năng gấp. Hãy vận dụng tất cả vũ khí B2 bạn đã học!',
        en: 'Welcome to your Module 3 capstone! VP Quinn is upset about yesterday’s sync outage, demanding a 20% renewal discount, and asking for extra features. Bring all your B2 skills together!',
      },
      vocab: [
        { en: 'partnership', ipa: '/ˈpɑːrt.nər.ʃɪp/', vi: 'quan hệ đối tác hợp tác lâu dài', example: 'We value our long-term partnership and want a solution that works for both sides.', exampleVi: 'Chúng tôi trân trọng quan hệ đối tác lâu dài và muốn giải pháp tốt cho cả hai bên.' },
      ],
      patterns: [
        {
          en: 'To protect our long-term partnership, here is how we will prevent a recurrence and structure a fair renewal.',
          vi: 'Để bảo vệ quan hệ đối tác lâu dài, đây là cách chúng tôi ngăn tái diễn và cơ cấu gói gia hạn công bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'partnership /ˈpɑːrt.nər.ʃɪp/',
          ipa: '/ˈpɑːrt.nər.ʃɪp/',
          tip: { vi: 'Nhấn âm đầu PART: PART-nər-ship.', en: 'Stress PART: PART-ner-ship.' },
          example: 'partnership · guardrail · Net 30',
        },
      ],
      audioLines: [
        'We’ve added an automated guardrail so yesterday’s sync delay cannot recur.',
        'Rather than discounting the base rate, let’s include a live training and close on Net 30.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt đối thoại Capstone Checkpoint 18 với Quinn.', en: 'Complete the 8-turn Checkpoint 18 capstone with Quinn.' },
        { vi: 'Tự đánh giá toàn diện theo 5 tiêu chí B2.', en: 'Complete the 5-criterion B2 assessment.' },
      ],
      voicePromptEn: 'To protect our long-term partnership, we have added an automated guardrail and proposed a fair win-win renewal.',
      voicePromptVi: 'Để bảo vệ quan hệ đối tác lâu dài, chúng tôi đã thêm hàng rào tự động và đề xuất phương án gia hạn đôi bên cùng có lợi.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn thành Module 3! Sẵn sàng cho Module 4: Thuyết trình & Lãnh đạo B2!', en: 'Congrats on completing Module 3! Next up: Module 4 — Presentations & B2 Leadership!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp cấp cao với Phó Chủ tịch Quinn sau sự cố trễ đồng bộ: hạ nhiệt, giải thích nguyên nhân gốc, giữ giá và chốt gia hạn.', en: 'High-stakes call with VP Quinn after an outage: de-escalate, share RCA, hold pricing boundaries, and close renewal.' },
        partnerName: 'Quinn',
        learnerRole: 'Senior Account Director',
        lines: [
          { speaker: 'partner', en: 'I’m going to be blunt: yesterday’s two-hour sync outage hurt our warehouse schedule. Why should we renew unless you slash our annual fee by twenty percent?', vi: 'Tôi nói thẳng nhé: sự cố đồng bộ chậm 2 tiếng hôm qua làm hỏng lịch kho của chúng tôi. Tại sao chúng tôi phải gia hạn nếu bên bạn không giảm 20% phí năm?' },
          { speaker: 'learner', en: 'Quinn, I hear how disruptive yesterday’s delay was for your warehouse, and you have every right to expect reliable sync. Before we talk renewal numbers, let me share the verified facts from our post-mortem.', vi: 'Quinn, tôi hiểu sự chậm trễ hôm qua gây xáo trộn cho kho của bạn thế nào, và bạn hoàn toàn có quyền kỳ vọng đồng bộ ổn định. Trước khi bàn con số gia hạn, cho tôi chia sẻ sự thật kiểm chứng từ buổi họp rút kinh nghiệm.', hint: { vi: 'Hạ nhiệt bằng cách công nhận cảm xúc trước, không phòng thủ.', en: 'De-escalate and validate frustration first.' } },
          { speaker: 'partner', en: 'Alright, I’m listening—what actually caused it, and what stops it from happening again?', vi: 'Được, tôi đang nghe đây—rốt cuộc nguyên nhân là gì, và gì đảm bảo không tái diễn?' },
          { speaker: 'learner', en: 'The outage was a symptom of a missing rate-limit guardrail during peak traffic—not a data breach. We’ve already added an automated alert and failover safeguard so it won’t recur.', vi: 'Sự cố đó là triệu chứng của việc thiếu hàng rào giới hạn lưu lượng lúc cao điểm—không phải lộ dữ liệu. Chúng tôi đã thêm cảnh báo và cơ chế chuyển dự phòng tự động để không tái diễn.', hint: { vi: 'Giải thích triệu chứng vs. gốc rễ và nêu rõ guardrail phòng ngừa.', en: 'Separate symptom from root cause and state the preventive guardrail.' } },
          { speaker: 'partner', en: 'Good, I’m glad you fixed the root cause. Still, finance wants a twenty percent cut, plus custom dashboard exports built by Friday.', vi: 'Tốt, mừng là các bạn đã sửa tận gốc. Nhưng bên tài chính vẫn muốn giảm 20%, cộng thêm làm gấp tính năng xuất bảng điều khiển riêng trước thứ Sáu.' },
          { speaker: 'learner', en: 'I appreciate your candor. Our team is at capacity for Friday and custom exports fall outside our standard scope, and a twenty percent cut isn’t feasible. However, here’s a win-win middle ground: if you lock in a two-year renewal at your current rate on Net 30 terms, we’ll include custom exports in Phase 2 next month at no extra charge.', vi: 'Tôi trân trọng sự thẳng thắn của bạn. Nhóm tôi đã kín công suất cho thứ Sáu, phần xuất dữ liệu riêng nằm ngoài phạm vi chuẩn, và giảm 20% thì không khả thi. Tuy nhiên, đây là phương án đôi bên cùng có lợi: nếu bạn chốt gia hạn 2 năm giữ giá cũ theo điều khoản Net 30, chúng tôi sẽ tặng kèm tính năng xuất riêng ở Giai đoạn 2 tháng sau.', hint: { vi: 'Từ chối khéo yêu cầu quá tải và đưa đề xuất đánh đổi Win-Win.', en: 'Decline tactfully and offer a win-win Phase 2 trade-off.' } },
          { speaker: 'partner', en: 'Locking the current rate and getting custom exports in Phase 2 works for finance—as long as we redline the renewal notice period to thirty days.', vi: 'Giữ giá cũ và có tính năng xuất riêng ở Giai đoạn 2 thì bên tài chính đồng ý—miễn là mình sửa thời hạn báo trước gia hạn xuống 30 ngày.' },
          { speaker: 'learner', en: 'Deal! I can approve that thirty-day notice redline today, and I’ll put the full agreement and transparency summary in writing this afternoon.', vi: 'Chốt nhé! Tôi duyệt sửa điều khoản báo trước 30 ngày ngay hôm nay, và chiều nay tôi sẽ gửi văn bản thỏa thuận kèm báo cáo minh bạch đầy đủ.', hint: { vi: 'Duyệt điều khoản hợp lý và chốt văn bản.', en: 'Approve the 30-day redline and confirm written follow-up.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w206-c1', label: { vi: 'Hạ nhiệt & An toàn tâm lý', en: 'De-escalation & Composure' }, description: { vi: 'Công nhận bức xúc trước, giữ giọng bình tĩnh không phòng thủ.', en: 'Validates frustration first and stays calm under pressure.' }, maxPoints: 5 },
        { id: 'w206-c2', label: { vi: 'Phân tích gốc rễ & Phòng ngừa', en: 'Root Cause & Guardrails' }, description: { vi: 'Phân biệt triệu chứng/gốc rễ và nêu rõ biện pháp phòng ngừa.', en: 'Distinguishes symptoms from root causes and states preventive guardrails.' }, maxPoints: 5 },
        { id: 'w206-c3', label: { vi: 'Từ chối khéo & Đàm phán Win-Win', en: 'Tactful Refusal & Win-Win' }, description: { vi: 'Giữ ranh giới phạm vi/giá và đề xuất đánh đổi có điều kiện.', en: 'Holds scope/rate boundaries while proposing conditional trade-offs.' }, maxPoints: 5 },
        { id: 'w206-c4', label: { vi: 'Ngôn ngữ hợp đồng & Truyền thông', en: 'Contracts & Crisis Fluency' }, description: { vi: 'Dùng chuẩn xác "redline", "Net 30", "verified facts", "transparency".', en: 'Uses "redline", "Net 30", "verified facts", and "transparency" accurately.' }, maxPoints: 5 },
        { id: 'w206-c5', label: { vi: 'Chốt văn bản rõ ràng', en: 'Clear Written Close' }, description: { vi: 'Tóm tắt lại thỏa thuận và cam kết gửi văn bản đúng hạn.', en: 'Recaps terms and confirms timely written follow-up.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_202_TO_206: LessonDay[] = [
  ...WEEK_202,
  ...WEEK_203,
  ...WEEK_204,
  ...WEEK_205,
  ...WEEK_206,
];
