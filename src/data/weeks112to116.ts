import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_112 = buildWeekLessons({
  weekNumber: 112,
  level: 'Level A2→B1',
  weekTitleVi: 'Thuyết trình ngắn 3 phút',
  weekTitleEn: 'Delivering a 3-Minute Mini-Presentation',
  days: [
    {
      dayNumber: 1,
      slug: 'presentation-hook-roadmap',
      title: { vi: 'Mở đầu Thu hút & Lộ trình Bài nói (Hook & Roadmap)', en: 'Hooking Your Audience & Giving a Roadmap' },
      subtitle: { vi: 'hook, roadmap, walk you through, key takeaway', en: 'Grab attention in the first 20 seconds' },
      goal: {
        vi: 'Mở đầu bài thuyết trình ngắn 3 phút bằng một câu hook ấn tượng và nêu rõ 3 phần chính.',
        en: 'Open a 3-minute talk with a strong hook and a clear 3-part roadmap.',
      },
      intro: {
        vi: 'Trong bài thuyết trình 3 phút, 20 giây đầu quyết định người nghe có tập trung không. Đừng mở bằng "Today I will talk about..."—hãy mở bằng một con số hoặc câu hỏi!',
        en: 'In a 3-minute talk, the first 20 seconds set the tone. Hook listeners with a question or key stat, then give a 3-part roadmap.',
      },
      vocab: [
        { en: 'hook', ipa: '/hʊk/', vi: 'câu mở đầu thu hút sự chú ý', example: 'Start with a surprising stat as your hook.', exampleVi: 'Hãy mở đầu bằng một số liệu bất ngờ làm câu dẫn thu hút.' },
        { en: 'roadmap', ipa: '/ˈroʊd.mæp/', vi: 'lộ trình bài nói', example: 'A quick roadmap helps listeners follow your structure.', exampleVi: 'Một lộ trình ngắn giúp người nghe theo dõi mạch bài dễ hơn.' },
        { en: 'walk through', ipa: '/wɔːk θruː/', vi: 'trình bày qua, dẫn giải từng bước', example: 'Today I will walk you through three quick wins.', exampleVi: 'Hôm nay tôi sẽ trình bày qua ba kết quả nhanh.' },
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'thông điệp chính đọng lại', example: 'The main takeaway is that onboarding takes half the time now.', exampleVi: 'Thông điệp chính là quy trình nhập môn giờ chỉ tốn một nửa thời gian.' },
      ],
      patterns: [
        {
          en: 'Did you know [40% of support tickets come from step two]? Today I will walk you through [the problem, our fix, and the results].',
          vi: 'Bạn có biết [40% yêu cầu hỗ trợ đến từ bước hai] không? Hôm nay tôi sẽ trình bày [vấn đề, giải pháp và kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'takeaway /ˈteɪk.ə.weɪ/',
          ipa: '/ˈteɪk.ə.weɪ/',
          tip: { vi: 'Nhấn âm đầu: TAYK-ə-way.', en: 'Stress the first syllable: TAYK-uh-way.' },
          example: 'takeaway · roadmap · walk through',
        },
      ],
      audioLines: [
        'Did you know our users spend four minutes just resetting a password?',
        'In the next three minutes, I will walk you through why that happens and how we fixed it.',
        'First, I will share the drop-off data; second, our new one-click flow; and third, the early results.',
        'My key takeaway today is simple: small UX fixes drive big retention.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu bài thuyết trình và chú ý ngữ điệu nhấn ở câu hỏi mở.', en: 'Listen to the 4 opening lines and notice rising intonation on the hook question.' },
        { vi: 'Tự thu âm phần mở đầu 20 giây cho một chủ đề công việc của bạn.', en: 'Record a 20-second hook and roadmap for a topic from your work.' },
      ],
      voicePromptEn: 'In the next three minutes, I will walk you through the problem, our fix, and the key takeaway.',
      voicePromptVi: 'Trong ba phút tới, tôi sẽ trình bày vấn đề, giải pháp của chúng tôi và thông điệp chính.',
      nextDayTeaser: { vi: 'Ngày 2: Dẫn dắt số liệu & biểu đồ (Signposting & Visuals)!', en: 'Day 2: Signposting & describing visuals clearly!' },
    },
    {
      dayNumber: 2,
      slug: 'signposting-describing-visuals',
      title: { vi: 'Dẫn dắt Biểu đồ & Chuyển ý (Signposting)', en: 'Signposting & Highlighting Visuals' },
      subtitle: { vi: 'as you can see, draw your attention to, spike, steady', en: 'Guide listeners through your slides effortlessly' },
      goal: {
        vi: 'Nghe hiểu và sử dụng các cụm từ chỉ dẫn người xem nhìn đúng vào số liệu quan trọng trên slide.',
        en: 'Direct the audience’s eyes to key chart trends using natural signposting.',
      },
      intro: {
        vi: 'Đừng đọc nguyên văn mọi con số trên slide. Hãy dùng cụm từ chỉ dẫn như "As you can see on this chart..." để nhấn mạnh xu hướng chính.',
        en: 'Never read every number on a slide. Use signposting like "As you can see..." to spotlight the trend that matters.',
      },
      vocab: [
        { en: 'signpost', ipa: '/ˈsaɪn.poʊst/', vi: 'từ/cụm dẫn hướng cho người nghe', example: 'Clear signposting keeps your audience from getting lost.', exampleVi: 'Từ dẫn hướng rõ ràng giúp người nghe không bị mất dấu.' },
        { en: 'draw your attention to', ipa: '/drɔː jʊr əˈten.ʃən tuː/', vi: 'mời mọi người chú ý tới', example: 'I would like to draw your attention to the blue line.', exampleVi: 'Tôi muốn mời mọi người chú ý tới đường màu xanh.' },
        { en: 'spike', ipa: '/spaɪk/', vi: 'tăng vọt đột ngột', example: 'We saw a sharp spike in sign-ups in April.', exampleVi: 'Chúng ta thấy lượng đăng ký tăng vọt vào tháng Tư.' },
        { en: 'steady', ipa: '/ˈsted.i/', vi: 'ổn định, đều đặn', example: 'Retention remained steady at eighty-five percent.', exampleVi: 'Tỷ lệ giữ chân duy trì ổn định ở mức 85%.' },
      ],
      patterns: [
        {
          en: 'As you can see on [this chart], there was a sharp [spike / drop] in [May].',
          vi: 'Như mọi người thấy trên [biểu đồ này], có một mức [tăng vọt / giảm mạnh] vào [tháng Năm].',
        },
        {
          en: "I'd like to draw your attention to [the bottom right figure].",
          vi: 'Tôi muốn mời mọi người chú ý vào [con số ở góc dưới bên phải].',
        },
      ],
      pronunciation: [
        {
          sound: 'attention /əˈten.ʃən/',
          ipa: '/əˈten.ʃən/',
          tip: { vi: 'Nhấn âm hai: ə-TEN-shən.', en: 'Stress the second syllable: uh-TEN-shuhn.' },
          example: 'attention · steady · spike',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Presenter', text: 'Let us look at our Q2 user growth on slide two.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'I would like to draw your attention to the green bar in May.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'As you can see, we had a 35 percent spike right after launching the referral program.' },
        { speaker: 'B', speakerLabel: 'Listener', text: 'That is impressive—did it stay steady in June as well?' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'Yes, it stayed steady at around four thousand new users a week.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn thuyết trình biểu đồ và làm bài kiểm tra 3 câu.', en: 'Listen to the chart walkthrough and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'I would like to draw your attention to May: as you can see, we had a sharp spike in sign-ups.',
      voicePromptVi: 'Tôi muốn mời mọi người chú ý vào tháng Năm: như các bạn thấy, lượt đăng ký đã tăng vọt.',
      nextDayTeaser: { vi: 'Ngày 3: Nhấn mạnh ý chính & Kể chuyện ngắn (Pausing & Emphasis)!', en: 'Day 3: Using pauses and emphasis to sound persuasive!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w112d2-q1',
            question: { vi: 'Người thuyết trình mời mọi người chú ý vào thanh nào?', en: 'Which bar does the presenter draw attention to?' },
            options: ['The blue bar in April', 'The green bar in May', 'The red bar in June'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "the green bar in May".', en: 'The green bar in May.' },
          },
          {
            id: 'w112d2-q2',
            question: { vi: 'Điều gì tạo ra mức tăng vọt 35% vào tháng Năm?', en: 'What caused the 35% spike in May?' },
            options: ['A price cut', 'Launching the referral program', 'A TV ad'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "right after launching the referral program".', en: 'Launching the referral program.' },
          },
          {
            id: 'w112d2-q3',
            question: { vi: 'Số người dùng mới mỗi tuần trong tháng Sáu ổn định ở mức nào?', en: 'Where did weekly new users stay steady in June?' },
            options: ['Around 4,000', 'Around 1,000', 'Around 10,000'],
            correctIndex: 0,
            explanation: { vi: 'Presenter nói: "around four thousand new users a week".', en: 'Around 4,000 new users a week.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'emphasis-pausing-persuasion',
      title: { vi: 'Ngắt nghỉ & Nhấn mạnh để Thuyết phục', en: 'Using Pauses & Emphasis to Persuade' },
      subtitle: { vi: 'the key point here, what this means for us, in short', en: 'Make your core message memorable' },
      goal: {
        vi: 'Sử dụng cụm từ nhấn mạnh và khoảng dừng 1–2 giây để người nghe nhớ thông điệp cốt lõi.',
        en: 'Use emphasis phrases and short pauses to highlight why your point matters.',
      },
      intro: {
        vi: 'Nói nhanh liên tục khiến người nghe mệt và quên hết. Khi sắp nói ý quan trọng nhất, hãy dừng 1 giây rồi dùng "What this means for us is...".',
        en: 'Speaking nonstop blurs your message. Pause for one second before your key point, then say "What this means for us is...".',
      },
      vocab: [
        { en: 'what this means for us', ipa: '/wʌt ðɪs miːnz fɔːr ʌs/', vi: 'điều này có ý nghĩa gì với chúng ta', example: 'What this means for us is a 20% faster checkout.', exampleVi: 'Điều này có nghĩa là quy trình thanh toán nhanh hơn 20%.' },
        { en: 'in short', ipa: '/ɪn ʃɔːrt/', vi: 'nói ngắn gọn là', example: 'In short, automation saves ten hours a week.', exampleVi: 'Nói ngắn gọn là tự động hóa tiết kiệm 10 giờ mỗi tuần.' },
        { en: 'impact', ipa: '/ˈɪm.pækt/', vi: 'tác động, ảnh hưởng', example: 'This change had a huge impact on customer satisfaction.', exampleVi: 'Thay đổi này có tác động lớn đến mức độ hài lòng của khách hàng.' },
      ],
      patterns: [
        {
          en: 'What this means for [our team] is [less manual work and fewer errors].',
          vi: 'Điều này có ý nghĩa với [nhóm mình] là [ít việc thủ công hơn và ít lỗi hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'impact /ˈɪm.pækt/',
          ipa: '/ˈɪm.pækt/',
          tip: { vi: 'Khi là danh từ, nhấn âm đầu: IM-pakt.', en: 'As a noun, stress the first syllable: IM-pakt.' },
          example: 'impact · in short · takeaway',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Presenter', text: 'So we reduced page load time from four seconds down to one point two.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'Now, what does this mean for our business?' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'In short, mobile conversions jumped eighteen percent—our biggest impact this quarter.' },
        { speaker: 'B', speakerLabel: 'Director', text: 'That is a crystal-clear connection between speed and revenue.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách người nói tạo điểm nhấn và làm bài kiểm tra 3 câu.', en: 'Listen to the emphasis technique and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'What this means for our team is faster delivery. In short, it is our biggest impact this quarter.',
      voicePromptVi: 'Điều này có nghĩa với nhóm ta là giao hàng nhanh hơn. Nói ngắn gọn, đây là tác động lớn nhất quý này.',
      nextDayTeaser: { vi: 'Ngày 4: Kết bài mạnh mẽ & Kêu gọi hành động (Call to Action)!', en: 'Day 4: Strong endings & Calls to Action!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w112d3-q1',
            question: { vi: 'Thời gian tải trang đã giảm xuống còn bao nhiêu giây?', en: 'What did page load time drop to?' },
            options: ['4 seconds', '1.2 seconds', '2.5 seconds'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "down to one point two".', en: 'It dropped to 1.2 seconds.' },
          },
          {
            id: 'w112d3-q2',
            question: { vi: 'Tỷ lệ chuyển đổi trên di động tăng bao nhiêu?', en: 'How much did mobile conversions jump?' },
            options: ['18%', '8%', '35%'],
            correctIndex: 0,
            explanation: { vi: 'Presenter nói: "mobile conversions jumped eighteen percent".', en: 'Mobile conversions jumped 18%.' },
          },
          {
            id: 'w112d3-q3',
            question: { vi: 'Giám đốc khen bài nói ở điểm nào?', en: 'What did the director praise?' },
            options: ['Slide animations', 'Clear connection between speed and revenue', 'Short length'],
            correctIndex: 1,
            explanation: { vi: 'Director nói: "crystal-clear connection between speed and revenue".', en: 'The clear connection between speed and revenue.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'strong-closing-call-to-action',
      title: { vi: 'Kết bài Ấn tượng & Kêu gọi Hành động (CTA)', en: 'Closing Strong & Call to Action' },
      subtitle: { vi: 'to sum up, call to action, open the floor, questions', en: 'End with a clear ask instead of "That’s all"' },
      goal: {
        vi: 'Kết thúc bài thuyết trình bằng tóm tắt 1 câu, đề xuất hành động cụ thể và mời Q&A chuyên nghiệp.',
        en: 'Close with a 1-sentence summary, a clear call to action, and an invitation for Q&A.',
      },
      intro: {
        vi: 'Đừng bao giờ kết bài bằng "That’s it, thank you" yếu ớt. Hãy tóm lại thông điệp chính, nêu bước tiếp theo và mở phần hỏi đáp.',
        en: 'Never end weakly with "That’s it." Summarize your takeaway, state the next step, and open the floor for questions.',
      },
      vocab: [
        { en: 'to sum up', ipa: '/tuː sʌm ʌp/', vi: 'tóm lại là', example: 'To sum up, phase one is ready for pilot testing.', exampleVi: 'Tóm lại, giai đoạn một đã sẵn sàng để thử nghiệm.' },
        { en: 'call to action', ipa: '/kɔːl tuː ˈæk.ʃən/', vi: 'lời kêu gọi hành động / đề nghị cụ thể', example: 'End every pitch with a clear call to action.', exampleVi: 'Hãy kết thúc mọi bài thuyết trình bằng một đề nghị hành động rõ ràng.' },
        { en: 'open the floor', ipa: '/ˈoʊ.pən ðə flɔːr/', vi: 'mời mọi người đặt câu hỏi / phát biểu', example: 'I would now like to open the floor to any questions.', exampleVi: 'Bây giờ tôi xin mời mọi người đặt câu hỏi.' },
      ],
      patterns: [
        {
          en: 'To sum up, [our pilot cuts costs by 15%]. I ask that we [approve phase two today]. With that, I will open the floor to questions.',
          vi: 'Tóm lại, [thử nghiệm giảm 15% chi phí]. Tôi đề nghị chúng ta [duyệt giai đoạn hai hôm nay]. Xin mời mọi người đặt câu hỏi.',
        },
      ],
      pronunciation: [
        {
          sound: 'open the floor /ˈoʊ.pən ðə flɔːr/',
          ipa: '/ˈoʊ.pən ðə flɔːr/',
          tip: { vi: 'Đọc rõ "open" /ˈoʊ.pən/ và "floor" /flɔːr/.', en: 'Clear /oʊ/ in "open" and /ɔːr/ in "floor".' },
          example: 'open the floor · to sum up · call to action',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Presenter', text: 'To sum up, our new onboarding checklist saves forty minutes per customer.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'My call to action today is simple: let us roll it out to all regional teams next Monday.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'Thank you for your attention—I would now love to open the floor to your questions.' },
        { speaker: 'B', speakerLabel: 'Host', text: 'Great talk! Who has the first question?' },
      ],
      missionSteps: [
        { vi: 'Nghe phần kết bài và làm bài kiểm tra 3 câu.', en: 'Listen to the closing and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'To sum up, this saves forty minutes per user. Let us roll it out Monday, and now I will open the floor to questions.',
      voicePromptVi: 'Tóm lại, việc này tiết kiệm 40 phút mỗi người dùng. Hãy triển khai vào thứ Hai, và giờ xin mời mọi người đặt câu hỏi.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép trọn bài thuyết trình 3 phút hoàn chỉnh!', en: 'Day 5: Putting together a complete 3-minute mini-talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w112d4-q1',
            question: { vi: 'Checklist mới tiết kiệm được bao nhiêu thời gian mỗi khách hàng?', en: 'How much time does the new checklist save per customer?' },
            options: ['15 minutes', '40 minutes', '2 hours'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "saves forty minutes per customer".', en: 'It saves 40 minutes per customer.' },
          },
          {
            id: 'w112d4-q2',
            question: { vi: 'Lời kêu gọi hành động (CTA) là gì?', en: 'What is the call to action?' },
            options: ['Roll it out next Monday', 'Hire more staff', 'Cancel the old tool'],
            correctIndex: 0,
            explanation: { vi: 'Presenter đề nghị: "roll it out to all regional teams next Monday".', en: 'Roll it out next Monday.' },
          },
          {
            id: 'w112d4-q3',
            question: { vi: 'Cụm nào dùng để mời khán giả đặt câu hỏi?', en: 'Which phrase invites the audience to ask questions?' },
            options: ['Kick off', 'Open the floor', 'Take it offline'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "open the floor to your questions".', en: '"Open the floor" invites questions.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'three-minute-talk-full-arc',
      title: { vi: 'Bài Thuyết trình Mẫu Hoàn chỉnh (Hook → Data → CTA)', en: 'Full Mini-Presentation Arc' },
      subtitle: { vi: 'Nối mạch trôi chảy từ mở đầu đến Q&A', en: 'Connect hook, roadmap, visuals, emphasis, and close' },
      goal: {
        vi: 'Trình bày liền mạch một bài nói ngắn đủ 4 phần: Hook, Roadmap, Visual/Impact và CTA.',
        en: 'Deliver a cohesive mini-talk covering Hook, Roadmap, Data/Impact, and CTA.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện nói theo một bài thuyết trình mini hoàn chỉnh chỉ với 5 câu đắt giá.',
        en: 'Today you shadow a complete mini-presentation condensed into 5 high-impact sentences.',
      },
      vocab: [
        { en: 'roll out', ipa: '/roʊl aʊt/', vi: 'triển khai đồng loạt', example: 'We plan to roll out the feature next week.', exampleVi: 'Chúng tôi dự kiến triển khai tính năng này vào tuần tới.' },
      ],
      patterns: [
        { en: 'Hook → Roadmap → As you can see → What this means → To sum up', vi: 'Mở thu hút → Lộ trình → Chỉ dẫn số liệu → Ý nghĩa → Kết & CTA' },
      ],
      pronunciation: [
        {
          sound: 'roll out /roʊl aʊt/',
          ipa: '/roʊl aʊt/',
          tip: { vi: 'Nối âm /l/ sang /aʊ/: roh-LAUT.', en: 'Link /l/ to /aʊ/: roh-LOUT.' },
          example: 'roll out · to sum up · open the floor',
        },
      ],
      audioLines: [
        'Did you know half of our new users quit during step two of setup?',
        'Today I will walk you through why that happens, our fix, and the impact.',
        'As you can see on slide two, completion spiked thirty percent after we simplified the form.',
        'What this means for us is faster activation and fewer support tickets.',
        'To sum up, let us roll this out to all markets Friday—I will now open the floor to questions.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo trọn vẹn 5 câu bài thuyết trình mẫu.', en: 'Listen and shadow all 5 lines of the mini-presentation.' },
      ],
      voicePromptEn: 'As you can see on slide two, completion spiked thirty percent. To sum up, let us roll this out on Friday.',
      voicePromptVi: 'Như mọi người thấy trên slide hai, tỷ lệ hoàn tất tăng vọt 30%. Tóm lại, hãy triển khai vào thứ Sáu nhé.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ thuyết trình ngắn!', en: 'Day 6: Speed Drill on mini-presentations!' },
    },
    {
      dayNumber: 6,
      slug: 'mini-presentation-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thuyết trình Ngắn', en: 'Speed Drill: Mini-Presentations' },
      subtitle: { vi: 'Chuyển ý và dẫn số liệu trong 5 giây', en: 'Deliver hooks, signposts, and CTAs in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh các câu chuyển phần, chỉ dẫn biểu đồ và kết bài thuyết trình.',
        en: 'Produce hooks, visual signposts, and closings fluently under time pressure.',
      },
      intro: {
        vi: 'Luyện 4 tình huống thuyết trình nhanh để không bao giờ bị "đứng hình" trước slide!',
        en: 'Practice 4 presentation moments so you never freeze in front of your slides!',
      },
      vocab: [
        { en: 'smooth transition', ipa: '/smuːð trænˈzɪʃ.ən/', vi: 'chuyển ý mượt mà', example: 'Use signposts for a smooth transition.', exampleVi: 'Dùng từ dẫn hướng để chuyển ý mượt mà.' },
      ],
      patterns: [
        { en: 'I would like to draw your attention to... / What this means for us is...', vi: 'Tôi muốn mời chú ý tới... / Điều này có nghĩa là...' },
      ],
      pronunciation: [
        {
          sound: 'transition /trænˈzɪʃ.ən/',
          ipa: '/trænˈzɪʃ.ən/',
          tip: { vi: 'Nhấn âm hai: tran-ZISH-ən.', en: 'Stress the second syllable: tran-ZISH-uhn.' },
          example: 'transition · takeaway · roadmap',
        },
      ],
      audioLines: ['Respond to each presentation cue within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ thuyết trình.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'Today I will walk you through three updates. First, our Q2 numbers; second, our roadmap; and third, our next steps.',
      voicePromptVi: 'Hôm nay tôi sẽ trình bày ba cập nhật: thứ nhất số liệu Q2, thứ hai lộ trình, và thứ ba các bước tiếp theo.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết trình 3 phút cho quản lý!', en: 'Day 7: Role-play pitching your 3-minute update!' },
      speedDrill: [
        {
          id: 'w112-sd1',
          questionEn: 'You are starting a 3-minute talk. Give a quick roadmap with three parts.',
          questionVi: 'Bạn bắt đầu bài nói 3 phút. Hãy nêu lộ trình 3 phần nhanh gọn.',
          responseSeconds: 5,
          modelAnswerEn: 'In the next three minutes, I will walk you through the problem, our solution, and the early results.',
          hintVi: 'Dùng "walk you through".',
        },
        {
          id: 'w112-sd2',
          questionEn: 'Point the audience to a sharp increase on slide two.',
          questionVi: 'Hướng sự chú ý của người nghe vào mức tăng mạnh trên slide hai.',
          responseSeconds: 5,
          modelAnswerEn: 'I would like to draw your attention to slide two—as you can see, sign-ups spiked in May.',
          hintVi: 'Dùng "draw your attention to" và "spiked".',
        },
        {
          id: 'w112-sd3',
          questionEn: 'Explain why a 20% faster checkout matters to the team.',
          questionVi: 'Giải thích ý nghĩa của việc thanh toán nhanh hơn 20%.',
          responseSeconds: 5,
          modelAnswerEn: 'What this means for us is higher conversion and fewer support tickets—our biggest impact this quarter.',
          hintVi: 'Dùng "What this means for us is..." và "impact".',
        },
        {
          id: 'w112-sd4',
          questionEn: 'Close your presentation with a summary, CTA, and invite questions.',
          questionVi: 'Kết bài với tóm tắt, đề nghị hành động và mời đặt câu hỏi.',
          responseSeconds: 5,
          modelAnswerEn: 'To sum up, let us roll this out Monday. Thank you, and I will now open the floor to questions.',
          hintVi: 'Dùng "To sum up" và "open the floor".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-mini-presentation-pitch',
      title: { vi: 'Nhập vai: Thuyết trình 3 Phút trước Giám đốc', en: 'Role-Play: 3-Minute Update to Your Director' },
      subtitle: { vi: 'Trình bày kết quả thử nghiệm với Giám đốc Jordan', en: 'Present pilot results smoothly to Director Jordan' },
      goal: {
        vi: 'Trình bày trọn vẹn bài nói ngắn có hook, roadmap, dẫn giải biểu đồ và CTA rõ ràng.',
        en: 'Deliver a crisp mini-presentation with hook, roadmap, visual signposting, and CTA.',
      },
      intro: {
        vi: 'Giám đốc Jordan chỉ có vài phút trước cuộc họp kế tiếp. Hãy trình bày thật gọn, sắc nét và thuyết phục!',
        en: 'Director Jordan has a few minutes before her next call. Deliver a sharp, persuasive mini-presentation!',
      },
      vocab: [
        { en: 'pilot', ipa: '/ˈpaɪ.lət/', vi: 'chương trình chạy thử nghiệm', example: 'Our two-week pilot exceeded expectations.', exampleVi: 'Đợt chạy thử nghiệm hai tuần đã vượt kỳ vọng.' },
      ],
      patterns: [
        { en: 'Did you know...? / As you can see... / To sum up...', vi: 'Bạn có biết...? / Như bạn thấy... / Tóm lại...' },
      ],
      pronunciation: [
        {
          sound: 'pilot /ˈpaɪ.lət/',
          ipa: '/ˈpaɪ.lət/',
          tip: { vi: 'Nhấn âm đầu: PAI-lət.', en: 'Stress the first syllable: PY-luht.' },
          example: 'pilot · spike · takeaway',
        },
      ],
      audioLines: ['Role-play ready: present your 3-minute pilot update to Jordan.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trình bày với Giám đốc Jordan.', en: 'Complete all 4 presentation turns with Jordan.' },
      ],
      voicePromptEn: 'To sum up, our pilot increased activation by 25 percent, and I recommend rolling it out next Monday.',
      voicePromptVi: 'Tóm lại, thử nghiệm đã tăng tỷ lệ kích hoạt 25%, và tôi đề xuất triển khai rộng rãi vào thứ Hai tới.',
      nextDayTeaser: { vi: 'Tuần 113: Xử lý câu hỏi khó sau thuyết trình (Q&A)!', en: 'Week 113: Handling Q&A After a Presentation!' },
      rolePlay: {
        scenario: { vi: 'Bạn đang trình bày kết quả thử nghiệm 3 phút cho Giám đốc Jordan.', en: 'You are delivering a 3-minute pilot update to Director Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Presenter (Người thuyết trình)',
        lines: [
          { speaker: 'partner', en: 'Hey, I have five minutes before my next call. Walk me through your onboarding pilot!', vi: 'Chào bạn, mình có 5 phút trước cuộc họp tới. Trình bày nhanh về thử nghiệm onboarding đi!' },
          { speaker: 'learner', en: 'Sure! Did you know 40% of new users used to drop off at step two? Today I will walk you through our fix, the data, and next steps.', vi: 'Vâng! Chị có biết trước đây 40% người dùng mới bỏ cuộc ở bước hai không? Hôm nay em sẽ trình bày giải pháp, số liệu và bước tiếp theo.', hint: { vi: 'Mở bằng hook + roadmap ("walk you through").', en: 'Open with a hook and a 3-part roadmap.' } },
          { speaker: 'partner', en: 'Great hook. Show me what changed in the numbers.', vi: 'Mở đầu hay đấy. Cho mình xem số liệu thay đổi thế nào.' },
          { speaker: 'learner', en: 'I would like to draw your attention to slide two—as you can see, completion spiked 25% while support tickets stayed steady.', vi: 'Em mời chị chú ý vào slide hai—như chị thấy, tỷ lệ hoàn tất tăng vọt 25% trong khi số ticket hỗ trợ vẫn ổn định.', hint: { vi: 'Dùng "draw your attention to", "spiked", "steady".', en: 'Signpost the chart clearly.' } },
          { speaker: 'partner', en: 'Nice jump! So what does that mean for our Q3 targets?', vi: 'Tăng đẹp đấy! Vậy điều đó có ý nghĩa gì với mục tiêu Quý 3?' },
          { speaker: 'learner', en: 'What this means for us is faster user activation and ten fewer support hours a week—in short, a big impact on retention.', vi: 'Điều này có nghĩa là người dùng kích hoạt nhanh hơn và giảm 10 giờ hỗ trợ mỗi tuần—nói ngắn gọn là tác động lớn lên tỷ lệ giữ chân.', hint: { vi: 'Dùng "What this means for us is..." và "in short".', en: 'Connect data to business impact.' } },
          { speaker: 'partner', en: 'Convincing! How would you like to wrap this up?', vi: 'Thuyết phục đấy! Bạn muốn chốt lại thế nào?' },
          { speaker: 'learner', en: 'To sum up, the pilot worked—my call to action is to roll it out to all users next Monday. I will now open the floor to any questions!', vi: 'Tóm lại, thử nghiệm đã thành công—đề xuất của em là triển khai cho toàn bộ người dùng từ thứ Hai tới. Em xin mời chị đặt câu hỏi ạ!', hint: { vi: 'Dùng "To sum up", "call to action", "open the floor".', en: 'Close with summary, CTA, and Q&A invite.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w112-c1', label: { vi: 'Mở đầu có Hook & Roadmap 3 phần', en: 'Strong hook & 3-part roadmap' }, description: { vi: 'Thu hút sự chú ý và nêu rõ cấu trúc bài nói.', en: 'Opened with a hook and outlined the talk.' }, maxPoints: 5 },
        { id: 'w112-c2', label: { vi: 'Dẫn giải biểu đồ & Ý nghĩa thực tế', en: 'Clear visual signposting & impact' }, description: { vi: 'Dùng "draw your attention to", "spiked", "what this means for us".', en: 'Connected chart trends to business impact.' }, maxPoints: 5 },
        { id: 'w112-c3', label: { vi: 'Kết bài có CTA rõ ràng & Mời Q&A', en: 'Clear CTA & Q&A invitation' }, description: { vi: 'Dùng "To sum up", "roll it out", "open the floor".', en: 'Ended with a concrete ask and invited questions.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_113 = buildWeekLessons({
  weekNumber: 113,
  level: 'Level A2→B1',
  weekTitleVi: 'Xử lý câu hỏi khó sau thuyết trình',
  weekTitleEn: 'Handling Q&A After a Presentation',
  days: [
    {
      dayNumber: 1,
      slug: 'buying-time-clarifying-questions',
      title: { vi: 'Câu giờ Khéo léo & Hỏi lại cho Rõ (Clarifying)', en: 'Buying Time & Clarifying Questions' },
      subtitle: { vi: 'great question, let me make sure I understood, clarify', en: 'Never panic when you hear a tough question' },
      goal: {
        vi: 'Dùng các cụm câu giờ tự nhiên và xác nhận lại câu hỏi của khán giả trước khi trả lời.',
        en: 'Buy thinking time naturally and clarify unclear audience questions.',
      },
      intro: {
        vi: 'Phần Q&A đáng sợ nhất là khi bạn chưa kịp nghĩ hoặc chưa nghe rõ câu hỏi. Hãy nhớ: bạn luôn có quyền dừng 2 giây và hỏi lại cho rõ!',
        en: 'The scariest part of Q&A is freezing or misunderstanding a question. Remember: you can always pause, thank the asker, and clarify!',
      },
      vocab: [
        { en: 'buy time', ipa: '/baɪ taɪm/', vi: 'tranh thủ thêm vài giây suy nghĩ', example: 'Validating the question helps you buy time to think.', exampleVi: 'Khen câu hỏi hay giúp bạn có thêm vài giây suy nghĩ.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ lại', example: 'Could you clarify whether you mean Q3 or full-year revenue?', exampleVi: 'Bạn có thể làm rõ là ý bạn hỏi doanh thu Quý 3 hay cả năm không?' },
        { en: 'rephrase', ipa: '/ˌriːˈfreɪz/', vi: 'diễn đạt lại theo cách khác', example: 'Let me rephrase your question to make sure I got it right.', exampleVi: 'Để tôi diễn đạt lại câu hỏi cho chắc mình hiểu đúng.' },
      ],
      patterns: [
        {
          en: "That's a great question. Just to make sure I understood, are you asking about [X]?",
          vi: 'Câu hỏi rất hay. Để chắc chắn tôi hiểu đúng, ý bạn đang hỏi về [X] phải không?',
        },
      ],
      pronunciation: [
        {
          sound: 'rephrase /ˌriːˈfreɪz/',
          ipa: '/ˌriːˈfreɪz/',
          tip: { vi: 'Nhấn âm hai: ree-FRAYZ.', en: 'Stress the second syllable: ree-FRAZE.' },
          example: 'rephrase · clarify · great question',
        },
      ],
      audioLines: [
        'That is a really thoughtful question—thanks for bringing it up.',
        'Just to make sure I understood correctly, are you asking about our Europe rollout or Asia?',
        'Let me rephrase that to be sure: you want to know how we handle offline mode, right?',
        'Great, here is how our team approached that.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu trả lời Q&A và nhẩm theo.', en: 'Listen to the 4 Q&A opening lines and shadow them.' },
      ],
      voicePromptEn: 'That is a great question. Just to make sure I understood, are you asking about the Q3 timeline?',
      voicePromptVi: 'Câu hỏi rất hay. Để chắc chắn tôi hiểu đúng, bạn đang hỏi về tiến độ Quý 3 phải không?',
      nextDayTeaser: { vi: 'Ngày 2: Cách trả lời khi bạn KHÔNG BIẾT câu trả lời!', en: 'Day 2: What to say when you do NOT know the answer!' },
    },
    {
      dayNumber: 2,
      slug: 'admitting-you-dont-know',
      title: { vi: 'Trả lời Trung thực khi Chưa có Số liệu', en: 'Saying "I Don’t Know" Professionally' },
      subtitle: { vi: 'off the top of my head, verify, get back to you', en: 'Stay credible when you do not have an exact figure' },
      goal: {
        vi: 'Từ chối đoán mò và cam kết kiểm tra lại thông tin một cách chuyên nghiệp.',
        en: 'Avoid guessing in Q&A and promise a specific follow-up instead.',
      },
      intro: {
        vi: 'Đoán bừa số liệu trong Q&A sẽ làm mất uy tín ngay lập tức. Người chuyên nghiệp nói: "Tôi không nhớ chính xác ngay lúc này, tôi sẽ kiểm tra và gửi lại bạn trước cuối ngày."',
        en: 'Guessing numbers destroys credibility. Pros say: "I do not have that figure off the top of my head, so I will verify and follow up."',
      },
      vocab: [
        { en: 'off the top of my head', ipa: '/ɔːf ðə tɑːp əv maɪ hed/', vi: 'nhớ ngay trong đầu (không cần tra)', example: 'I do not have the exact cost off the top of my head.', exampleVi: 'Tôi không nhớ chính xác chi phí ngay trong đầu lúc này.' },
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'kiểm chứng, xác minh lại', example: 'Let me verify that with our finance team.', exampleVi: 'Để tôi xác minh lại việc đó với đội tài chính.' },
        { en: 'get back to you', ipa: '/ɡet bæk tuː juː/', vi: 'phản hồi lại cho bạn sau', example: 'I will get back to you by 5 p.m. today.', exampleVi: 'Tôi sẽ phản hồi lại cho bạn trước 5 giờ chiều nay.' },
      ],
      patterns: [
        {
          en: "I don't have [that exact number] off the top of my head, but I'll verify it and get back to you [by EOD].",
          vi: 'Tôi không nhớ [con số chính xác đó] ngay lúc này, nhưng tôi sẽ xác minh và báo lại bạn [trước cuối ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'verify /ˈver.ə.faɪ/',
          ipa: '/ˈver.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu: VER-ə-fai.', en: 'Stress the first syllable: VER-uh-fy.' },
          example: 'verify · off the top of my head · get back to you',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Audience', text: 'What was the exact server cost per user in Japan last quarter?' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Great question. I do not have the exact Japan figure off the top of my head.' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Rather than guess, let me verify it with our ops lead and get back to you by four today.' },
        { speaker: 'A', speakerLabel: 'Audience', text: 'Sounds good, thanks for checking!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại Q&A và hoàn thành bài kiểm tra 3 câu.', en: 'Listen to the Q&A exchange and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'I do not have that exact number off the top of my head, so let me verify it and get back to you today.',
      voicePromptVi: 'Tôi không nhớ con số chính xác đó ngay lúc này, để tôi xác minh và báo lại bạn trong hôm nay.',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý câu hỏi phản biện hoặc câu hỏi ngoài lề!', en: 'Day 3: Handling pushback and off-scope questions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w113d2-q1',
            question: { vi: 'Khán giả hỏi về số liệu gì?', en: 'What figure did the audience member ask about?' },
            options: ['Japan server cost per user', 'Total marketing budget', 'Staff headcount'],
            correctIndex: 0,
            explanation: { vi: 'Khán giả hỏi về "exact server cost per user in Japan".', en: 'They asked about the Japan server cost per user.' },
          },
          {
            id: 'w113d2-q2',
            question: { vi: 'Tại sao diễn giả không trả lời ngay con số?', en: 'Why did the speaker not give a number immediately?' },
            options: ['It is confidential', 'They did not want to guess', 'Slide two was broken'],
            correctIndex: 1,
            explanation: { vi: 'Diễn giả nói: "Rather than guess, let me verify it".', en: 'They preferred to verify rather than guess.' },
          },
          {
            id: 'w113d2-q3',
            question: { vi: 'Diễn giả hẹn phản hồi lại lúc mấy giờ?', en: 'By when will the speaker get back to them?' },
            options: ['Four o’clock today', 'Next Monday', 'Tomorrow noon'],
            correctIndex: 0,
            explanation: { vi: 'Diễn giả hẹn: "by four today".', en: 'By four today.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'handling-pushback-tough-questions',
      title: { vi: 'Xử lý Câu hỏi Phản biện & Ngoài phạm vi', en: 'Handling Pushback & Out-of-Scope Questions' },
      subtitle: { vi: 'acknowledge, valid concern, outside the scope, bridge back', en: 'Stay calm when challenged by tough listeners' },
      goal: {
        vi: 'Ghi nhận lo ngại của người hỏi một cách lịch sự và khéo léo đưa cuộc trao đổi về đúng phạm vi.',
        en: 'Acknowledge pushback calmly and bridge out-of-scope questions back to your topic.',
      },
      intro: {
        vi: 'Khi bị chất vấn gay gắt, phản xạ tự nhiên là phòng thủ. Thay vào đó, hãy dùng "I hear your concern..." rồi trả lời bằng dữ liệu hoặc hẹn bàn riêng.',
        en: 'When challenged, stay calm: validate the concern first ("I hear your concern"), then answer with facts or park out-of-scope items.',
      },
      vocab: [
        { en: 'valid concern', ipa: '/ˈvæl.ɪd kənˈsɜːrn/', vi: 'mối lo ngại hợp lý', example: 'Budget overruns are a very valid concern.', exampleVi: 'Việc vượt ngân sách là một mối lo ngại rất hợp lý.' },
        { en: 'outside the scope', ipa: '/ˌaʊtˈsaɪd ðə skoʊp/', vi: 'nằm ngoài phạm vi (dự án/bài nói)', example: 'Hardware pricing is outside the scope of today’s talk.', exampleVi: 'Giá phần cứng nằm ngoài phạm vi buổi nói chuyện hôm nay.' },
        { en: 'bridge back', ipa: '/brɪdʒ bæk/', vi: 'kết nối quay trở lại chủ đề chính', example: 'Let me bridge back to what we can control this quarter.', exampleVi: 'Hãy để tôi nối lại về những gì ta có thể kiểm soát trong quý này.' },
      ],
      patterns: [
        {
          en: 'That is a valid concern. While [X] is outside today’s scope, we can [address Y right now].',
          vi: 'Đó là mối lo ngại hợp lý. Dù [X] nằm ngoài phạm vi hôm nay, chúng ta có thể [xử lý Y ngay lúc này].',
        },
      ],
      pronunciation: [
        {
          sound: 'concern /kənˈsɜːrn/',
          ipa: '/kənˈsɜːrn/',
          tip: { vi: 'Nhấn âm hai: kən-SURN.', en: 'Stress the second syllable: kuhn-SURN.' },
          example: 'concern · scope · bridge back',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Skeptic', text: 'Why are we spending time on onboarding when our enterprise pricing is still too high?' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'I hear you—enterprise pricing is a valid concern.' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Pricing strategy is outside the scope of this pilot, though we can discuss it separately with sales.' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Bridging back to onboarding, our fix already raised trial conversions by 25 percent.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách diễn giả xử lý câu hỏi khó và làm bài kiểm tra 3 câu.', en: 'Listen to how the speaker handles pushback and complete the quiz.' },
      ],
      voicePromptEn: 'That is a valid concern. Pricing is outside today’s scope, so bridging back to onboarding, conversions rose 25 percent.',
      voicePromptVi: 'Đó là mối lo ngại hợp lý. Giá cả nằm ngoài phạm vi hôm nay; quay lại onboarding, tỷ lệ chuyển đổi đã tăng 25%.',
      nextDayTeaser: { vi: 'Ngày 4: Kiểm tra xem người hỏi đã hài lòng với câu trả lời chưa!', en: 'Day 4: Confirming satisfaction & wrapping up Q&A!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w113d3-q1',
            question: { vi: 'Người nghe chất vấn về vấn đề gì?', en: 'What did the skeptical listener challenge?' },
            options: ['Enterprise pricing', 'Slide design', 'Team size'],
            correctIndex: 0,
            explanation: { vi: 'Người hỏi nhắc đến "enterprise pricing is still too high".', en: 'They challenged enterprise pricing.' },
          },
          {
            id: 'w113d3-q2',
            question: { vi: 'Diễn giả xử lý chủ đề giá cả thế nào?', en: 'How did the speaker handle the pricing topic?' },
            options: ['Debated it for 10 minutes', 'Noted it is outside today’s scope', 'Ignored the question'],
            correctIndex: 1,
            explanation: { vi: 'Diễn giả nói: "Pricing strategy is outside the scope of this pilot".', en: 'They noted it is outside today’s scope.' },
          },
          {
            id: 'w113d3-q3',
            question: { vi: 'Diễn giả nối lại chủ đề chính bằng kết quả nào?', en: 'What result did the speaker bridge back to?' },
            options: ['25% higher trial conversions', '50% lower costs', 'New office space'],
            correctIndex: 0,
            explanation: { vi: 'Diễn giả nhắc lại: "raised trial conversions by 25 percent".', en: 'Trial conversions rose 25%.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'confirming-qa-wrapping-up',
      title: { vi: 'Kiểm tra Mức độ Hài lòng & Kết thúc Q&A', en: 'Checking In & Closing Q&A Cleanly' },
      subtitle: { vi: 'does that answer your question, one last question, wrap up', en: 'End Q&A on a confident, positive note' },
      goal: {
        vi: 'Hỏi xác nhận sau khi trả lời và khép lại phần Q&A đúng giờ.',
        en: 'Confirm the asker is satisfied and close the Q&A session smoothly.',
      },
      intro: {
        vi: 'Sau mỗi câu trả lời, một câu hỏi ngắn như "Does that answer your question?" thể hiện sự tôn trọng và giúp bạn kiểm soát nhịp buổi nói.',
        en: 'Checking "Does that answer your question?" shows respect and helps you transition cleanly to the next question or close.',
      },
      vocab: [
        { en: 'hit the mark', ipa: '/hɪt ðə mɑːrk/', vi: 'đúng trọng tâm, giải đáp thỏa đáng', example: 'Let me know if that hits the mark.', exampleVi: 'Cho tôi biết nếu câu trả lời đã đúng ý bạn nhé.' },
        { en: 'time for one last question', ipa: '/taɪm fɔːr wʌn læst ˈkwes.tʃən/', vi: 'còn thời gian cho một câu hỏi cuối', example: 'We have time for one last question before lunch.', exampleVi: 'Chúng ta còn thời gian cho một câu hỏi cuối trước giờ trưa.' },
      ],
      patterns: [
        {
          en: 'Does that answer your question? Great—we have time for one last question.',
          vi: 'Câu trả lời đó đã giải đáp thắc mắc của bạn chưa? Tuyệt—ta còn thời gian cho một câu hỏi cuối.',
        },
      ],
      pronunciation: [
        {
          sound: 'answer /ˈæn.sɚ/',
          ipa: '/ˈæn.sɚ/',
          tip: { vi: 'Chữ "w" câm hoàn toàn: AN-sər.', en: 'The "w" is silent: AN-ser.' },
          example: 'answer · hit the mark · wrap up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Speaker', text: 'So in short, we kept the API backward-compatible. Does that answer your question?' },
        { speaker: 'B', speakerLabel: 'Asker', text: 'Yes, completely—thank you!' },
        { speaker: 'A', speakerLabel: 'Speaker', text: 'Awesome. We have time for one last question before we wrap up.' },
        { speaker: 'A', speakerLabel: 'Speaker', text: 'If anything else comes up, feel free to ping me on Slack. Thanks, everyone!' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn kết Q&A và trả lời 3 câu hỏi.', en: 'Listen to the Q&A closing and answer 3 questions.' },
      ],
      voicePromptEn: 'Does that answer your question? Great—we have time for one last question before we wrap up.',
      voicePromptVi: 'Điều đó đã giải đáp câu hỏi của bạn chưa? Tuyệt—chúng ta còn thời gian cho một câu hỏi cuối trước khi kết thúc.',
      nextDayTeaser: { vi: 'Ngày 5: Quy trình 4 bước xử lý mọi câu hỏi Q&A!', en: 'Day 5: The 4-step Q&A response loop!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w113d4-q1',
            question: { vi: 'Diễn giả xác nhận điều gì sau khi trả lời?', en: 'What did the speaker check after answering?' },
            options: ['If the slides were visible', 'If that answered the question', 'If lunch arrived'],
            correctIndex: 1,
            explanation: { vi: 'Diễn giả hỏi: "Does that answer your question?"', en: 'They asked if it answered the question.' },
          },
          {
            id: 'w113d4-q2',
            question: { vi: 'Họ còn thời gian cho bao nhiêu câu hỏi nữa?', en: 'How many more questions do they have time for?' },
            options: ['One last question', 'Three more', 'None'],
            correctIndex: 0,
            explanation: { vi: 'Diễn giả nói: "time for one last question".', en: 'Time for one last question.' },
          },
          {
            id: 'w113d4-q3',
            question: { vi: 'Khán giả có thể liên hệ thêm qua đâu?', en: 'Where can listeners reach out afterward?' },
            options: ['By fax', 'On Slack', 'At reception'],
            correctIndex: 1,
            explanation: { vi: 'Diễn giả nói: "feel free to ping me on Slack".', en: 'On Slack.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'qa-four-step-loop',
      title: { vi: 'Chu trình 4 Bước Xử lý Mọi Câu hỏi Khó', en: 'The 4-Step Q&A Loop' },
      subtitle: { vi: 'Pause/Validate → Clarify → Answer or Defer → Confirm', en: 'Stay poised under any question' },
      goal: {
        vi: 'Áp dụng chu trình 4 bước để trả lời điềm tĩnh mọi câu hỏi bất ngờ.',
        en: 'Apply the 4-step Q&A loop to answer unexpected questions calmly.',
      },
      intro: {
        vi: 'Gặp câu hỏi hóc búa, chỉ cần nhớ 4 bước: 1) Khen/Ghi nhận, 2) Làm rõ nếu cần, 3) Trả lời hoặc Hẹn xác minh, 4) Hỏi xác nhận.',
        en: 'For any tough question, follow 4 steps: 1) Validate, 2) Clarify, 3) Answer or Defer, 4) Confirm.',
      },
      vocab: [
        { en: 'poised', ipa: '/pɔɪzd/', vi: 'điềm tĩnh, tự tin', example: 'Staying poised during Q&A builds executive presence.', exampleVi: 'Giữ bình tĩnh khi Q&A tạo phong thái chuyên nghiệp.' },
      ],
      patterns: [
        { en: 'That is a valid concern. Just to clarify... / Does that answer your question?', vi: 'Đó là lo ngại hợp lý. Để làm rõ... / Điều đó đã giải đáp chưa?' },
      ],
      pronunciation: [
        {
          sound: 'poised /pɔɪzd/',
          ipa: '/pɔɪzd/',
          tip: { vi: 'Âm /ɔɪ/ tròn, kết thúc bằng /zd/.', en: 'Clear /ɔɪ/ ending with voiced /zd/.' },
          example: 'poised · verify · clarify',
        },
      ],
      audioLines: [
        'That is a very fair question—thanks for raising it.',
        'Just to clarify, are you asking about initial launch cost or ongoing maintenance?',
        'I do not have the exact maintenance number off the top of my head, so let me verify and get back to you today.',
        'Does that plan work for you? Great—let us take one last question.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc theo trọn vẹn 4 bước xử lý Q&A.', en: 'Listen and shadow the full 4-step Q&A loop.' },
      ],
      voicePromptEn: 'That is a fair question. Just to clarify, are you asking about launch cost? I will verify and get back to you today.',
      voicePromptVi: 'Câu hỏi rất xác đáng. Để làm rõ, bạn hỏi về chi phí ra mắt phải không? Tôi sẽ xác minh và báo lại bạn hôm nay.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ trả lời Q&A!', en: 'Day 6: Speed Drill on handling Q&A!' },
    },
    {
      dayNumber: 6,
      slug: 'qa-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý Q&A', en: 'Speed Drill: Handling Q&A' },
      subtitle: { vi: 'Ứng biến trong 5 giây không bối rối', en: 'Respond smoothly in 5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì khi gặp câu hỏi mơ hồ, thiếu số liệu hoặc phản biện gay gắt.',
        en: 'Handle vague, data-heavy, or challenging questions within 5 seconds.',
      },
      intro: {
        vi: 'Thử thách 4 tình huống Q&A kinh điển sau thuyết trình!',
        en: 'Practice 4 classic post-presentation Q&A moments!',
      },
      vocab: [
        { en: 'follow-up', ipa: '/ˈfɑː.loʊ.ʌp/', vi: 'phần trao đổi tiếp theo', example: 'I will send a quick follow-up email.', exampleVi: 'Tôi sẽ gửi một email trao đổi thêm.' },
      ],
      patterns: [
        { en: 'Could you clarify...? / I do not have that off the top of my head...', vi: 'Bạn làm rõ... được không? / Tôi không nhớ ngay lúc này...' },
      ],
      pronunciation: [
        {
          sound: 'question /ˈkwes.tʃən/',
          ipa: '/ˈkwes.tʃən/',
          tip: { vi: 'Âm giữa là /tʃ/: KWES-chən.', en: 'Pronounce as KWES-chuhn.' },
          example: 'question · clarify · rephrase',
        },
      ],
      audioLines: ['Respond to each Q&A challenge within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ Q&A.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'That is a valid concern. Let me verify that detail and get back to you by five.',
      voicePromptVi: 'Đó là mối lo ngại hợp lý. Để tôi xác minh chi tiết đó và báo lại bạn trước 5 giờ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phiên Hỏi Đáp sau bài thuyết trình!', en: 'Day 7: Role-play a live Q&A session!' },
      speedDrill: [
        {
          id: 'w113-sd1',
          questionEn: 'Someone asks an unclear question about "the timeline". Buy time and clarify.',
          questionVi: 'Có người hỏi mơ hồ về "tiến độ". Hãy câu giờ khéo và hỏi lại cho rõ.',
          responseSeconds: 5,
          modelAnswerEn: 'That is a great question. Just to clarify, are you asking about the Q3 pilot or the full launch?',
          hintVi: 'Dùng "great question" và "Just to clarify...".',
        },
        {
          id: 'w113-sd2',
          questionEn: 'You are asked for an exact budget figure you do not remember. Respond.',
          questionVi: 'Bạn bị hỏi một con số ngân sách chính xác mà bạn không nhớ. Trả lời thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I do not have that exact figure off the top of my head, so I will verify it and get back to you today.',
          hintVi: 'Dùng "off the top of my head" và "verify".',
        },
        {
          id: 'w113-sd3',
          questionEn: 'A listener brings up an out-of-scope topic. Acknowledge and bridge back.',
          questionVi: 'Người nghe hỏi một vấn đề ngoài phạm vi bài nói. Ghi nhận và kéo về trọng tâm.',
          responseSeconds: 5,
          modelAnswerEn: 'That is a valid concern, though it is outside today’s scope. Bridging back to our pilot, results are up 20%.',
          hintVi: 'Dùng "valid concern", "outside today’s scope", "bridging back".',
        },
        {
          id: 'w113-sd4',
          questionEn: 'You finished answering and have 2 minutes left. Check in and invite one more question.',
          questionVi: 'Bạn vừa trả lời xong và còn 2 phút. Xác nhận và mời câu hỏi cuối.',
          responseSeconds: 5,
          modelAnswerEn: 'Does that answer your question? Great—we have time for one last question before we wrap up.',
          hintVi: 'Dùng "Does that answer your question?" và "one last question".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-live-qa-session',
      title: { vi: 'Nhập vai: Phiên Hỏi Đáp Trực Tiếp', en: 'Role-Play: Live Presentation Q&A' },
      subtitle: { vi: 'Ứng biến câu hỏi hóc búa từ khán giả Marcus', en: 'Handle tough questions from Marcus with poise' },
      goal: {
        vi: 'Trả lời điềm tĩnh, trung thực và kiểm soát thời gian trong phiên Q&A thực tế.',
        en: 'Stay poised, clarify, defer unknown figures, and close Q&A on time.',
      },
      intro: {
        vi: 'Bạn vừa thuyết trình xong và khán giả Marcus giơ tay đặt hàng loạt câu hỏi khó. Hãy xử lý thật bản lĩnh!',
        en: 'You just finished your talk and Marcus raises his hand with tough follow-ups. Handle them like a pro!',
      },
      vocab: [
        { en: 'thoughtful', ipa: '/ˈθɔːt.fəl/', vi: 'sâu sắc, đáng suy nghĩ', example: 'Thank you for that thoughtful question.', exampleVi: 'Cảm ơn câu hỏi sâu sắc đó.' },
      ],
      patterns: [
        { en: 'Just to clarify... / Off the top of my head... / Outside the scope...', vi: 'Để làm rõ... / Nhớ ngay trong đầu... / Ngoài phạm vi...' },
      ],
      pronunciation: [
        {
          sound: 'thoughtful /ˈθɔːt.fəl/',
          ipa: '/ˈθɔːt.fəl/',
          tip: { vi: 'Bắt đầu bằng âm /θ/ đặt lưỡi giữa hai răng: THAWT-fəl.', en: 'Start with voiceless /θ/: THAWT-fuhl.' },
          example: 'thoughtful · verify · clarify',
        },
      ],
      audioLines: ['Role-play ready: handle Marcus’s tough Q&A questions.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hỏi đáp với Marcus.', en: 'Complete all 4 Q&A turns with Marcus.' },
      ],
      voicePromptEn: 'Thank you for that thoughtful question, Marcus. Let me clarify what you mean first.',
      voicePromptVi: 'Cảm ơn câu hỏi sâu sắc đó, Marcus. Để tôi làm rõ ý bạn trước nhé.',
      nextDayTeaser: { vi: 'Tuần 114: Làm việc nhóm xuyên múi giờ (Remote Collaboration)!', en: 'Week 114: Remote & Cross-Timezone Collaboration!' },
      rolePlay: {
        scenario: { vi: 'Bạn vừa kết thúc bài thuyết trình và đang điều phối phần Q&A với Marcus.', en: 'You just finished presenting and are taking tough Q&A questions from Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Presenter (Diễn giả)',
        lines: [
          { speaker: 'partner', en: 'Thanks for the talk! Quick question: how long will the rollout take?', vi: 'Cảm ơn bài nói! Hỏi nhanh nhé: việc triển khai sẽ mất bao lâu?' },
          { speaker: 'learner', en: 'That is a great question, Marcus. Just to clarify, are you asking about our pilot team or the entire company?', vi: 'Câu hỏi rất hay, Marcus. Để làm rõ, bạn đang hỏi về nhóm thử nghiệm hay toàn công ty?', hint: { vi: 'Dùng "great question" và "Just to clarify...".', en: 'Buy time and clarify the scope.' } },
          { speaker: 'partner', en: 'The entire company. Also, what is the exact licensing cost per seat in Singapore?', vi: 'Toàn công ty ấy. Với lại chi phí bản quyền chính xác mỗi tài khoản ở Singapore là bao nhiêu?' },
          { speaker: 'learner', en: 'The full rollout takes three weeks. I do not have the exact Singapore seat cost off the top of my head, so let me verify and get back to you today.', vi: 'Triển khai toàn công ty mất 3 tuần. Tôi không nhớ chính xác giá mỗi tài khoản ở Singapore ngay lúc này, để tôi xác minh và báo lại bạn hôm nay.', hint: { vi: 'Dùng "off the top of my head", "verify", "get back to you".', en: 'Answer what you know and defer the unknown figure.' } },
          { speaker: 'partner', en: 'Fair enough. One more thing—should we also replace our accounting software at the same time?', vi: 'Hợp lý đấy. Thêm một ý nữa—chúng ta có nên thay luôn phần mềm kế toán cùng lúc không?' },
          { speaker: 'learner', en: 'That is a valid concern, though accounting software is outside the scope of this project. Bridging back, keeping scope focused keeps our launch on time.', vi: 'Đó là lo ngại hợp lý, dù phần mềm kế toán nằm ngoài phạm vi dự án này. Quay lại trọng tâm, giữ phạm vi gọn giúp ta ra mắt đúng hạn.', hint: { vi: 'Dùng "valid concern", "outside the scope", "bridging back".', en: 'Acknowledge and bridge back.' } },
          { speaker: 'partner', en: 'Makes total sense. Thanks for explaining!', vi: 'Hoàn toàn hợp lý. Cảm ơn bạn đã giải thích!' },
          { speaker: 'learner', en: 'Glad that answered your question! We have time for one last question before we wrap up.', vi: 'Rất vui vì đã giải đáp được thắc mắc của bạn! Ta còn thời gian cho một câu hỏi cuối trước khi kết thúc.', hint: { vi: 'Dùng "answered your question" và "one last question".', en: 'Confirm satisfaction and manage closing time.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w113-c1', label: { vi: 'Câu giờ tự nhiên & hỏi lại làm rõ', en: 'Poised clarification' }, description: { vi: 'Dùng "Just to clarify" trước khi trả lời.', en: 'Clarified ambiguous scope calmly.' }, maxPoints: 5 },
        { id: 'w113-c2', label: { vi: 'Trung thực khi chưa có số liệu', en: 'Credible deferral of unknown figures' }, description: { vi: 'Dùng "off the top of my head", "verify", "get back to you".', en: 'Avoided guessing and promised follow-up.' }, maxPoints: 5 },
        { id: 'w113-c3', label: { vi: 'Xử lý phản biện & khép lại Q&A gọn gàng', en: 'Pushback handling & clean close' }, description: { vi: 'Dùng "outside the scope", "bridging back", "one last question".', en: 'Bridged back and closed smoothly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_114 = buildWeekLessons({
  weekNumber: 114,
  level: 'Level A2→B1',
  weekTitleVi: 'Làm việc nhóm xuyên múi giờ',
  weekTitleEn: 'Remote & Cross-Timezone Collaboration',
  days: [
    {
      dayNumber: 1,
      slug: 'async-communication-timezones',
      title: { vi: 'Làm việc Bất đồng bộ (Async) & Múi giờ', en: 'Async Communication & Timezone Etiquette' },
      subtitle: { vi: 'asynchronous, overlap, my end, your time', en: 'Collaborate smoothly without 2 a.m. calls' },
      goal: {
        vi: 'Sắp xếp lịch họp có khung giờ giao nhau (overlap) và viết/nói rõ múi giờ của cả hai bên.',
        en: 'Coordinate overlapping hours and state times clearly across timezones.',
      },
      intro: {
        vi: 'Làm việc với team ở Mỹ, châu Âu hay Singapore đòi hỏi bạn luôn nói rõ "giờ bên bạn" hay "giờ bên tôi" (your time vs. my time) và tận dụng giao tiếp bất đồng bộ (async).',
        en: 'Cross-timezone teamwork runs on clear timezone labels ("your time" vs. "my time") and strong asynchronous updates.',
      },
      vocab: [
        { en: 'asynchronous (async)', ipa: '/eɪˈsɪŋ.krə.nəs/', vi: 'bất đồng bộ (không cần họp trực tiếp cùng lúc)', example: 'Let us handle daily updates asynchronously in Slack.', exampleVi: 'Hãy cập nhật tiến độ hằng ngày theo hình thức bất đồng bộ trên Slack.' },
        { en: 'overlap', ipa: '/ˈoʊ.vɚ.læp/', vi: 'khoảng thời gian làm việc trùng nhau', example: 'Our teams only have a two-hour overlap each morning.', exampleVi: 'Hai nhóm chỉ có hai tiếng làm việc trùng nhau mỗi sáng.' },
        { en: 'on my end', ipa: '/ɑːn maɪ end/', vi: 'ở phía tôi / bên tôi', example: 'It is 9 a.m. on my end—what time is it for you?', exampleVi: 'Bên tôi đang là 9 giờ sáng—bên bạn mấy giờ rồi?' },
        { en: 'EOD (end of day)', ipa: '/ˌiː.oʊˈdiː/', vi: 'cuối ngày làm việc', example: 'Please clarify if you mean EOD Vietnam time or EST.', exampleVi: 'Vui lòng nói rõ ý bạn là cuối ngày giờ Việt Nam hay giờ EST.' },
      ],
      patterns: [
        {
          en: 'Our best overlap window is [8 to 10 a.m. your time], which is [7 to 9 p.m. my time].',
          vi: 'Khung giờ trùng tốt nhất của hai bên là [8–10 giờ sáng giờ bạn], tức [7–9 giờ tối giờ tôi].',
        },
      ],
      pronunciation: [
        {
          sound: 'overlap /ˈoʊ.vɚ.læp/',
          ipa: '/ˈoʊ.vɚ.læp/',
          tip: { vi: 'Nhấn âm đầu khi là danh từ: OH-vər-lap.', en: 'Stress the first syllable as a noun: OH-ver-lap.' },
          example: 'overlap · asynchronous · EOD',
        },
      ],
      audioLines: [
        'Since our team is split between Ho Chi Minh City and London, we rely on async updates.',
        'We have a two-hour overlap every afternoon my time, which is morning on your end.',
        'Whenever I share a deadline, I always specify the timezone, like five p.m. GMT.',
        'That way nobody stays up late by mistake!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu về múi giờ và tập nói câu đối chiếu giờ hai bên.', en: 'Listen to the 4 timezone lines and practice stating both local times.' },
      ],
      voicePromptEn: 'Our best overlap is 8 a.m. your time, which is 7 p.m. on my end. Let us handle daily updates asynchronously.',
      voicePromptVi: 'Khung giờ trùng tốt nhất là 8 giờ sáng giờ bạn, tức 7 giờ tối bên tôi. Hãy cập nhật hằng ngày bất đồng bộ nhé.',
      nextDayTeaser: { vi: 'Ngày 2: Bàn giao công việc cuối ngày (Handoff Notes)!', en: 'Day 2: Writing clear end-of-day handoff notes!' },
    },
    {
      dayNumber: 2,
      slug: 'cross-timezone-handoffs',
      title: { vi: 'Bàn giao Công việc Xuyên Múi giờ (Handoff)', en: 'Smooth End-of-Day Handoffs' },
      subtitle: { vi: 'handoff, pick up where I left off, context, wrap up my day', en: 'Pass work cleanly to teammates waking up' },
      goal: {
        vi: 'Nghe hiểu và tóm tắt đủ ngữ cảnh để đồng nghiệp ở múi giờ khác bắt tay vào làm ngay khi họ thức dậy.',
        en: 'Give complete handoff context so remote teammates can pick up work without waiting.',
      },
      intro: {
        vi: 'Khi bạn sắp tắt máy đi ngủ cũng là lúc đồng nghiệp ở múi giờ khác mới bắt đầu ngày làm việc. Một bản "handoff" rõ ràng giúp dự án chạy liên tục 24 giờ!',
        en: 'When you log off, another timezone logs on. A crisp handoff lets your team keep moving without back-and-forth delays.',
      },
      vocab: [
        { en: 'handoff', ipa: '/ˈhænd.ɔːf/', vi: 'sự bàn giao công việc giữa các ca/nhóm', example: 'A clear handoff note saves hours of Slack tag.', exampleVi: 'Ghi chú bàn giao rõ ràng tiết kiệm hàng giờ nhắn tin qua lại.' },
        { en: 'pick up where I left off', ipa: '/pɪk ʌp wer aɪ left ɔːf/', vi: 'làm tiếp từ chỗ tôi dừng lại', example: 'Here is the link so you can pick up where I left off.', exampleVi: 'Đây là đường link để bạn làm tiếp từ chỗ tôi dừng.' },
        { en: 'context', ipa: '/ˈkɑːn.tekst/', vi: 'ngữ cảnh, thông tin nền', example: 'Always include enough context for async decisions.', exampleVi: 'Luôn cung cấp đủ ngữ cảnh để đồng nghiệp tự quyết định bất đồng bộ.' },
      ],
      patterns: [
        {
          en: 'Before I wrap up my day, here is a quick handoff so you can pick up where I left off.',
          vi: 'Trước khi kết thúc ngày làm việc, đây là bàn giao nhanh để bạn làm tiếp từ chỗ tôi dừng.',
        },
      ],
      pronunciation: [
        {
          sound: 'context /ˈkɑːn.tekst/',
          ipa: '/ˈkɑːn.tekst/',
          tip: { vi: 'Nhấn âm đầu: KON-tekst, đọc rõ cụm âm cuối /kst/.', en: 'Stress the first syllable: KON-tekst.' },
          example: 'context · handoff · pick up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh (HCMC)', text: 'Hey Leo, I am wrapping up my day here. Quick handoff on the mobile bug.' },
        { speaker: 'B', speakerLabel: 'Leo (Berlin)', text: 'Morning Linh! Thanks—what is the status on your end?' },
        { speaker: 'A', speakerLabel: 'Linh (HCMC)', text: 'I fixed the login crash and pushed the code. You can pick up where I left off on the payment screen.' },
        { speaker: 'B', speakerLabel: 'Leo (Berlin)', text: 'Got it, having full context makes my morning so much faster!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại bàn giao giữa TP.HCM và Berlin và làm bài kiểm tra.', en: 'Listen to the HCMC–Berlin handoff and complete the quiz.' },
      ],
      voicePromptEn: 'I am wrapping up my day—here is a quick handoff so you can pick up where I left off on the payment screen.',
      voicePromptVi: 'Mình sắp hết ngày làm việc—đây là bàn giao nhanh để bạn làm tiếp phần màn hình thanh toán từ chỗ mình dừng.',
      nextDayTeaser: { vi: 'Ngày 3: Xin phép quay video ngắn (Loom) thay cho họp!', en: 'Day 3: Using short async videos instead of meetings!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w114d2-q1',
            question: { vi: 'Linh đã xử lý xong phần nào trước khi nghỉ?', en: 'What did Linh finish before logging off?' },
            options: ['The payment screen', 'The login crash', 'The user guide'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "I fixed the login crash and pushed the code."', en: 'Linh fixed the login crash.' },
          },
          {
            id: 'w114d2-q2',
            question: { vi: 'Leo ở Berlin sẽ làm tiếp phần nào?', en: 'What will Leo pick up in Berlin?' },
            options: ['The payment screen', 'The login screen', 'The logo'],
            correctIndex: 0,
            explanation: { vi: 'Linh nói: "pick up where I left off on the payment screen".', en: 'The payment screen.' },
          },
          {
            id: 'w114d2-q3',
            question: { vi: 'Điều gì giúp buổi sáng của Leo nhanh hơn?', en: 'What makes Leo’s morning faster?' },
            options: ['A two-hour call', 'Having full context', 'Working overtime'],
            correctIndex: 1,
            explanation: { vi: 'Leo nói: "having full context makes my morning so much faster!"', en: 'Having full context.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'avoiding-unnecessary-meetings',
      title: { vi: 'Đề xuất Trao đổi Async thay vì Họp Múi giờ Trái ngược', en: 'Suggesting Async Updates Over Late Calls' },
      subtitle: { vi: 'async-first, record a quick walkthrough, thread, save a call', en: 'Protect your sleep and deep-work hours' },
      goal: {
        vi: 'Đề xuất quay video ngắn hoặc trao đổi trên thread thay cho một cuộc họp muộn không cần thiết.',
        en: 'Politely propose a Loom/video walkthrough or thread instead of an unnecessary live call.',
      },
      intro: {
        vi: 'Không phải việc gì cũng cần họp live lúc 10 giờ đêm. Hãy học cách nói "Tôi quay video 3 phút giải thích nhé, nếu còn thắc mắc ta mới họp!"',
        en: 'Not everything needs a 10 p.m. Zoom call. Offer a 3-minute screen recording or structured thread first!',
      },
      vocab: [
        { en: 'walkthrough', ipa: '/ˈwɔːk.θruː/', vi: 'video/bài hướng dẫn chi tiết từng bước', example: 'I recorded a two-minute screen walkthrough for you.', exampleVi: 'Tôi đã quay một video hướng dẫn màn hình dài 2 phút cho bạn.' },
        { en: 'thread', ipa: '/θred/', vi: 'chuỗi tin nhắn trả lời theo chủ đề', example: 'Let us keep all feedback in this Slack thread.', exampleVi: 'Hãy gom mọi góp ý vào trong chuỗi tin nhắn Slack này nhé.' },
        { en: 'deep work', ipa: '/diːp wɜːrk/', vi: 'thời gian làm việc tập trung cao độ', example: 'Async updates protect everyone’s deep-work blocks.', exampleVi: 'Cập nhật bất đồng bộ giúp bảo vệ giờ làm việc tập trung của mọi người.' },
      ],
      patterns: [
        {
          en: 'To save everyone a late call, I can record a quick walkthrough and share it in this thread.',
          vi: 'Để đỡ cho mọi người một cuộc họp muộn, tôi có thể quay nhanh video hướng dẫn và gửi vào thread này.',
        },
      ],
      pronunciation: [
        {
          sound: 'thread /θred/',
          ipa: '/θred/',
          tip: { vi: 'Âm đầu /θ/ + /r/: thred (không đọc là tred).', en: 'Voiceless /θ/ into /r/: thred.' },
          example: 'thread · walkthrough · deep work',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam (NY)', text: 'Should we schedule a live call at 9 a.m. EST to review the prototype?' },
        { speaker: 'B', speakerLabel: 'You (VN)', text: 'That is 9 p.m. on my end—could we try an async review first to save a late call?' },
        { speaker: 'A', speakerLabel: 'Sam (NY)', text: 'Sure! How would that work?' },
        { speaker: 'B', speakerLabel: 'You (VN)', text: 'I will record a three-minute walkthrough now, and you can drop questions in the thread.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại đề xuất làm việc async và trả lời 3 câu hỏi.', en: 'Listen to the async proposal and answer 3 questions.' },
      ],
      voicePromptEn: 'To save everyone a late call, I will record a three-minute walkthrough and share it in the thread.',
      voicePromptVi: 'Để mọi người khỏi phải họp muộn, tôi sẽ quay video hướng dẫn 3 phút và gửi vào chuỗi tin nhắn.',
      nextDayTeaser: { vi: 'Ngày 4: Xử lý sự cố kỹ thuật khi họp online (Mất tiếng, giật lag)!', en: 'Day 4: Handling remote audio & connection glitches!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w114d3-q1',
            question: { vi: '9 giờ sáng EST tương ứng mấy giờ bên Việt Nam?', en: 'What time is 9 a.m. EST on the speaker’s end?' },
            options: ['9 a.m.', '9 p.m.', 'Noon'],
            correctIndex: 1,
            explanation: { vi: 'Người nói: "That is 9 p.m. on my end".', en: 'It is 9 p.m. on their end.' },
          },
          {
            id: 'w114d3-q2',
            question: { vi: 'Người nói đề xuất thay cuộc họp bằng gì?', en: 'What does the speaker propose instead of a live call?' },
            options: ['A three-minute walkthrough', 'A five-page PDF', 'A phone call'],
            correctIndex: 0,
            explanation: { vi: 'Người nói: "record a three-minute walkthrough".', en: 'A three-minute walkthrough.' },
          },
          {
            id: 'w114d3-q3',
            question: { vi: 'Sam sẽ đặt câu hỏi ở đâu?', en: 'Where will Sam drop questions?' },
            options: ['In the thread', 'By courier', 'Next month'],
            correctIndex: 0,
            explanation: { vi: 'Người nói: "drop questions in the thread".', en: 'In the thread.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'remote-call-tech-glitches',
      title: { vi: 'Xử lý Trục trặc Kỹ thuật khi Họp Online', en: 'Handling Remote Call Glitches Smoothly' },
      subtitle: { vi: 'breaking up, muted, share screen, drop off', en: 'Fix mic, video, and lag issues without awkwardness' },
      goal: {
        vi: 'Báo lỗi âm thanh, mạng lag hoặc xin chia sẻ lại màn hình một cách tự nhiên trong cuộc họp từ xa.',
        en: 'Handle mute, audio breakup, and screen-sharing glitches calmly on video calls.',
      },
      intro: {
        vi: 'Họp xuyên quốc gia không tránh khỏi lúc mạng chập chờn hay quên bật mic. Thuộc lòng vài cụm chuẩn giúp bạn xử lý gọn trong 3 giây.',
        en: 'Remote calls inevitably hit audio lag or mute mishaps. These quick phrases fix them in 3 seconds.',
      },
      vocab: [
        { en: 'breaking up', ipa: '/ˈbreɪ.kɪŋ ʌp/', vi: 'tiếng bị rè, chập chờn đứt quãng', example: 'Sorry, you are breaking up a little—could you repeat that?', exampleVi: 'Xin lỗi, tiếng bạn hơi bị đứt quãng—bạn nhắc lại giúp mình nhé?' },
        { en: 'on mute', ipa: '/ɑːn mjuːt/', vi: 'đang tắt mic', example: 'Hey, I think you are still on mute!', exampleVi: 'Này, hình như bạn vẫn đang tắt mic đấy!' },
        { en: 'drop off', ipa: '/drɑːp ɔːf/', vi: 'rời cuộc họp (hoặc bị rớt mạng)', example: 'I have to drop off at ten for another call.', exampleVi: 'Tôi phải rời cuộc họp lúc 10 giờ để vào cuộc gọi khác.' },
      ],
      patterns: [
        {
          en: 'Sorry, you are breaking up a bit—could you repeat the last sentence?',
          vi: 'Xin lỗi, tiếng bạn hơi chập chờn—bạn nhắc lại câu vừa rồi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'mute /mjuːt/',
          ipa: '/mjuːt/',
          tip: { vi: 'Đọc rõ âm /mj/: myoot.', en: 'Clear /mj/ cluster: myoot.' },
          example: 'on mute · breaking up · drop off',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: 'Hey, can everyone see my screen now?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'We see your screen, though I think you were on mute for the first ten seconds!' },
        { speaker: 'A', speakerLabel: 'Host', text: 'Oops, classic! Also, your voice is breaking up slightly—maybe turn off HD video?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'Good idea, let me switch my camera off so the audio stays clear.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại xử lý lỗi họp online và làm bài kiểm tra.', en: 'Listen to the call glitch dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'I think you are on mute, and your audio is breaking up a bit—could you repeat that last point?',
      voicePromptVi: 'Hình như bạn đang tắt mic, và tiếng bạn hơi chập chờn—bạn nhắc lại ý cuối được không?',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu tin nhắn phối hợp xuyên múi giờ!', en: 'Day 5: Complete cross-timezone coordination flow!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w114d4-q1',
            question: { vi: 'Lỗi đầu tiên của Host là gì?', en: 'What was the host’s first glitch?' },
            options: ['Wrong screen', 'On mute for ten seconds', 'Wrong link'],
            correctIndex: 1,
            explanation: { vi: 'Guest nói: "you were on mute for the first ten seconds!"', en: 'The host was on mute.' },
          },
          {
            id: 'w114d4-q2',
            question: { vi: 'Giọng của Guest bị làm sao?', en: 'What happened to the guest’s audio?' },
            options: ['Too loud', 'Breaking up slightly', 'Echoing'],
            correctIndex: 1,
            explanation: { vi: 'Host nói: "your voice is breaking up slightly".', en: 'It was breaking up slightly.' },
          },
          {
            id: 'w114d4-q3',
            question: { vi: 'Guest làm gì để âm thanh rõ hơn?', en: 'What did the guest do to fix the audio?' },
            options: ['Hung up', 'Turned off the camera', 'Restarted the router'],
            correctIndex: 1,
            explanation: { vi: 'Guest nói: "let me switch my camera off".', en: 'Switched the camera off.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'remote-collab-best-practices',
      title: { vi: 'Chuỗi Phối hợp Remote Hiệu quả', en: 'Cross-Timezone Collaboration Flow' },
      subtitle: { vi: 'Timezone clarity + Async walkthrough + Clean handoff', en: 'Work globally without burnout' },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn cách hẹn giờ, làm việc async và bàn giao cuối ngày.',
        en: 'Combine timezone clarity, async walkthroughs, and clean handoffs.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện 5 câu tóm tắt thói quen làm việc xuyên múi giờ chuẩn mực.',
        en: 'Today you shadow 5 core lines of high-trust cross-timezone teamwork.',
      },
      vocab: [
        { en: 'aligned', ipa: '/əˈlaɪnd/', vi: 'đồng bộ, thống nhất', example: 'Good handoffs keep distributed teams aligned.', exampleVi: 'Bàn giao tốt giúp các nhóm làm việc từ xa luôn đồng bộ.' },
      ],
      patterns: [
        { en: 'At [9 a.m. your time], I will... / Before I wrap up, here is my handoff...', vi: 'Lúc [9 giờ sáng giờ bạn], tôi sẽ... / Trước khi nghỉ, đây là bàn giao...' },
      ],
      pronunciation: [
        {
          sound: 'aligned /əˈlaɪnd/',
          ipa: '/əˈlaɪnd/',
          tip: { vi: 'Nhấn âm hai: ə-LAIND.', en: 'Stress the second syllable: uh-LINED.' },
          example: 'aligned · overlap · handoff',
        },
      ],
      audioLines: [
        'Our overlap window is eight to ten a.m. your time, which is seven to nine p.m. on my end.',
        'To protect deep work, let us handle routine updates asynchronously in this thread.',
        'I recorded a quick walkthrough so we can save a late-night call.',
        'Before I wrap up my day, here is full context so you can pick up where I left off.',
        'If anything is urgent, ping me before five p.m. Vietnam time!',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo 5 câu phối hợp remote.', en: 'Listen and shadow all 5 remote collaboration lines.' },
      ],
      voicePromptEn: 'Before I wrap up my day, here is full context in the thread so you can pick up where I left off.',
      voicePromptVi: 'Trước khi hết ngày, đây là đầy đủ ngữ cảnh trong thread để bạn làm tiếp từ chỗ mình dừng.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ làm việc xuyên múi giờ!', en: 'Day 6: Speed Drill on remote collaboration!' },
    },
    {
      dayNumber: 6,
      slug: 'remote-collab-speed-drill',
      title: { vi: 'Phản xạ nhanh: Làm việc Xuyên Múi giờ', en: 'Speed Drill: Remote & Timezones' },
      subtitle: { vi: 'Hẹn giờ, bàn giao và xử lý lỗi mạng trong 5 giây', en: 'Respond smoothly in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi hẹn giờ xuyên múi giờ, đề xuất async và xử lý sự cố cuộc gọi.',
        en: 'Handle timezone scheduling, async proposals, and call glitches in 5 seconds.',
      },
      intro: {
        vi: 'Luyện 4 tình huống làm việc từ xa quen thuộc nhất!',
        en: 'Practice the 4 most common remote-work moments!',
      },
      vocab: [
        { en: 'distributed team', ipa: '/dɪˈstrɪb.juː.tɪd tiːm/', vi: 'đội ngũ làm việc phân tán nhiều nơi', example: 'We are a distributed team across three continents.', exampleVi: 'Chúng tôi là đội ngũ phân tán ở ba châu lục.' },
      ],
      patterns: [
        { en: 'Your time / My end / Pick up where I left off', vi: 'Giờ bên bạn / Phía tôi / Tiếp nối chỗ tôi dừng' },
      ],
      pronunciation: [
        {
          sound: 'distributed /dɪˈstrɪb.juː.tɪd/',
          ipa: '/dɪˈstrɪb.juː.tɪd/',
          tip: { vi: 'Nhấn âm hai: dis-TRIB-yoo-təd.', en: 'Stress the second syllable: dis-TRIB-yoo-tid.' },
          example: 'distributed · overlap · breaking up',
        },
      ],
      audioLines: ['Respond to each remote-work prompt within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ nhanh.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'You are breaking up slightly—could you turn off HD video so the audio stays clear?',
      voicePromptVi: 'Tiếng bạn hơi chập chờn—bạn tắt video HD để âm thanh rõ hơn nhé?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai điều phối nhóm xuyên múi giờ cùng đồng nghiệp tại London!', en: 'Day 7: Role-play coordinating across timezones with London!' },
      speedDrill: [
        {
          id: 'w114-sd1',
          questionEn: 'Propose a meeting slot that works for both New York and Vietnam.',
          questionVi: 'Đề xuất khung giờ trùng phù hợp cho cả New York và Việt Nam.',
          responseSeconds: 5,
          modelAnswerEn: 'Our best overlap is 8 a.m. your time, which is 7 p.m. on my end.',
          hintVi: 'Dùng "overlap", "your time", "on my end".',
        },
        {
          id: 'w114-sd2',
          questionEn: 'A teammate wants a 10 p.m. call for a quick design review. Suggest async instead.',
          questionVi: 'Đồng nghiệp muốn họp lúc 10 giờ tối để xem thiết kế. Đề xuất làm async.',
          responseSeconds: 5,
          modelAnswerEn: 'To save a late call, I can record a quick walkthrough and share it in the thread.',
          hintVi: 'Dùng "save a late call", "walkthrough", "thread".',
        },
        {
          id: 'w114-sd3',
          questionEn: 'You are logging off while your teammate in Berlin is starting. Give a handoff.',
          questionVi: 'Bạn sắp nghỉ còn đồng nghiệp ở Berlin mới bắt đầu. Bàn giao nhanh thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I am wrapping up my day—here is full context so you can pick up where I left off.',
          hintVi: 'Dùng "wrapping up my day" và "pick up where I left off".',
        },
        {
          id: 'w114-sd4',
          questionEn: 'Your teammate’s voice is choppy on Zoom and they forgot to unmute earlier.',
          questionVi: 'Tiếng đồng nghiệp bị chập chờn trên Zoom. Bạn nhắc khéo thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry, you are breaking up a little—could you repeat that last sentence?',
          hintVi: 'Dùng "breaking up".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-cross-timezone-sync',
      title: { vi: 'Nhập vai: Phối hợp Nhóm Xuyên Múi giờ', en: 'Role-Play: Cross-Timezone Sync with London' },
      subtitle: { vi: 'Chốt lịch, làm async và bàn giao với Oliver ở London', en: 'Coordinate overlap, async updates, and handoff with Oliver' },
      goal: {
        vi: 'Phối hợp nhịp nhàng với đồng nghiệp ở múi giờ khác mà không làm kiệt sức cả hai bên.',
        en: 'Coordinate overlap hours, async walkthroughs, and handoffs smoothly with a remote peer.',
      },
      intro: {
        vi: 'Bạn làm việc ở Việt Nam, còn Oliver làm việc tại London (cách nhau 6–7 tiếng). Hãy trao đổi cách phối hợp thông minh nhất!',
        en: 'You are in Vietnam and Oliver is in London. Align on a smart cross-timezone workflow!',
      },
      vocab: [
        { en: 'timezone-friendly', ipa: '/ˈtaɪm.zoʊn ˈfrend.li/', vi: 'thân thiện với nhiều múi giờ', example: 'Let us make our process more timezone-friendly.', exampleVi: 'Hãy làm quy trình của chúng ta thân thiện hơn với các múi giờ.' },
      ],
      patterns: [
        { en: 'On my end... / Save a late call... / Pick up where I left off...', vi: 'Bên tôi... / Đỡ họp muộn... / Tiếp nối từ chỗ tôi dừng...' },
      ],
      pronunciation: [
        {
          sound: 'friendly /ˈfrend.li/',
          ipa: '/ˈfrend.li/',
          tip: { vi: 'Đọc là FREND-li, không đọc chữ "i".', en: 'Pronounce as FREND-lee.' },
          example: 'timezone-friendly · overlap · handoff',
        },
      ],
      audioLines: ['Role-play ready: align on cross-timezone teamwork with Oliver.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trao đổi với Oliver.', en: 'Complete all 4 turns with Oliver.' },
      ],
      voicePromptEn: 'Our best overlap is 9 a.m. your time, which is 3 p.m. on my end.',
      voicePromptVi: 'Khung giờ trùng tốt nhất là 9 giờ sáng giờ bạn, tức 3 giờ chiều bên tôi.',
      nextDayTeaser: { vi: 'Tuần 115: Đàm phán deadline & Phạm vi công việc!', en: 'Week 115: Negotiating Deadlines & Scope!' },
      rolePlay: {
        scenario: { vi: 'Bạn ở Việt Nam đang trao đổi cách phối hợp dự án với Oliver ở London.', en: 'You in Vietnam are aligning on a remote workflow with Oliver in London.' },
        partnerName: 'Oliver',
        learnerRole: 'Remote Teammate (Thành viên làm việc từ xa)',
        lines: [
          { speaker: 'partner', en: 'Hey! Before we kick off the sprint, can you hear me okay? My internet has been acting up.', vi: 'Chào bạn! Trước khi bắt đầu sprint, bạn nghe mình rõ không? Mạng mình hơi chập chờn.' },
          { speaker: 'learner', en: 'You were breaking up slightly at first, but you are clear now! Let us align on our overlap window.', vi: 'Lúc đầu tiếng bạn hơi chập chờn một chút, nhưng giờ rõ rồi! Hãy thống nhất khung giờ trùng nhé.', hint: { vi: 'Dùng "breaking up" và "overlap".', en: 'Address the audio and mention overlap.' } },
          { speaker: 'partner', en: 'Good call. What hours work best for a quick sync between London and Ho Chi Minh City?', vi: 'Chuẩn đấy. Khung giờ nào tiện nhất để họp nhanh giữa London và TP.HCM?' },
          { speaker: 'learner', en: 'Our best overlap is 9 to 11 a.m. your time, which is 3 to 5 p.m. on my end.', vi: 'Khung giờ trùng tốt nhất là 9–11 giờ sáng giờ bạn, tức 3–5 giờ chiều bên tôi.', hint: { vi: 'Nêu rõ "your time" và "on my end".', en: 'State both timezones clearly.' } },
          { speaker: 'partner', en: 'Perfect. Should we also have a daily 30-minute call to review design tweaks?', vi: 'Tuyệt. Ta có nên họp 30 phút mỗi ngày để xem các chỉnh sửa thiết kế không?' },
          { speaker: 'learner', en: 'To protect deep work, let us handle daily tweaks asynchronously—I can record a quick walkthrough and share it in our Slack thread.', vi: 'Để bảo vệ giờ tập trung, hãy xử lý chỉnh sửa hằng ngày bất đồng bộ—mình sẽ quay nhanh video hướng dẫn và gửi vào thread Slack.', hint: { vi: 'Dùng "deep work", "asynchronously", "walkthrough", "thread".', en: 'Propose an async walkthrough.' } },
          { speaker: 'partner', en: 'Love that! And how should we pass tasks back and forth at the end of the day?', vi: 'Ý hay đấy! Thế cuối ngày mình bàn giao việc qua lại thế nào?' },
          { speaker: 'learner', en: 'Before I wrap up my day at five p.m. Vietnam time, I will post a short handoff with full context so you can pick up where I left off.', vi: 'Trước khi mình nghỉ lúc 5 giờ chiều giờ Việt Nam, mình sẽ đăng bàn giao ngắn đủ ngữ cảnh để bạn làm tiếp từ chỗ mình dừng.', hint: { vi: 'Dùng "handoff", "context", "pick up where I left off".', en: 'Describe your EOD handoff.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w114-c1', label: { vi: 'Xử lý lỗi âm thanh & nêu rõ hai múi giờ', en: 'Audio check & dual-timezone clarity' }, description: { vi: 'Dùng "breaking up", "overlap", "your time / my end".', en: 'Checked audio and stated both local times.' }, maxPoints: 5 },
        { id: 'w114-c2', label: { vi: 'Đề xuất giao tiếp Async hợp lý', en: 'Async-first proposal' }, description: { vi: 'Dùng "asynchronously", "walkthrough", "thread".', en: 'Proposed walkthroughs/threads over extra calls.' }, maxPoints: 5 },
        { id: 'w114-c3', label: { vi: 'Quy trình bàn giao cuối ngày rõ ràng', en: 'Clear EOD handoff plan' }, description: { vi: 'Dùng "handoff", "context", "pick up where I left off".', en: 'Committed to clear context handoffs.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_115 = buildWeekLessons({
  weekNumber: 115,
  level: 'Level A2→B1',
  weekTitleVi: 'Đàm phán deadline & Phạm vi công việc',
  weekTitleEn: 'Negotiating Deadlines & Scope',
  days: [
    {
      dayNumber: 1,
      slug: 'pushing-back-realistic-timelines',
      title: { vi: 'Từ chối Khéo & Đàm phán Deadline Khả thi', en: 'Pushing Back on Unrealistic Deadlines' },
      subtitle: { vi: 'push back, bandwidth, trade-off, realistic', en: 'Say no to impossible timelines without sounding lazy' },
      goal: {
        vi: 'Thương lượng lùi hạn chót hoặc giảm tải công việc bằng lập luận dựa trên năng lực thực tế (bandwidth).',
        en: 'Negotiate realistic deadlines by explaining capacity and trade-offs.',
      },
      intro: {
        vi: 'Nhận bừa mọi deadline rồi trễ hẹn sẽ làm hỏng uy tín. Thay vì nói "No, impossible!", hãy nói về "bandwidth" (quỹ thời gian/nguồn lực) và "trade-off" (sự đánh đổi).',
        en: 'Accepting impossible deadlines hurts everyone. Instead of flatly saying no, frame the conversation around bandwidth and trade-offs.',
      },
      vocab: [
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian / sức chứa công việc hiện có', example: 'I do not have the bandwidth to take on another rush task.', exampleVi: 'Tôi không còn đủ quỹ thời gian để nhận thêm việc gấp nữa.' },
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'phản hồi lại, thương lượng lùi/giảm yêu cầu', example: 'We need to push back gently on Friday’s deadline.', exampleVi: 'Chúng ta cần khéo léo thương lượng lùi hạn thứ Sáu.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi (chọn cái này thì bớt cái kia)', example: 'Shipping tomorrow means a trade-off on automated tests.', exampleVi: 'Giao hàng ngày mai đồng nghĩa phải đánh đổi phần kiểm thử tự động.' },
        { en: 'feasible', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi, làm được', example: 'Next Wednesday is much more feasible for the team.', exampleVi: 'Thứ Tư tuần sau khả thi hơn nhiều cho cả nhóm.' },
      ],
      patterns: [
        {
          en: 'Given my current bandwidth, [Friday] is not feasible without a trade-off on [quality].',
          vi: 'Với quỹ thời gian hiện tại của tôi, [thứ Sáu] chưa khả thi nếu không đánh đổi về [chất lượng].',
        },
        {
          en: 'Would [next Tuesday] work instead, or should we reprioritize [Task B]?',
          vi: '[Thứ Ba tuần sau] có được không, hay ta nên sắp xếp lại ưu tiên [Việc B]?',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/',
          ipa: '/ˈfiː.zə.bəl/',
          tip: { vi: 'Nhấn âm đầu: FEE-zə-bəl.', en: 'Stress the first syllable: FEE-zuh-buhl.' },
          example: 'feasible · bandwidth · trade-off',
        },
      ],
      audioLines: [
        'I want to make sure we deliver high-quality work on the Q4 report.',
        'Given our current bandwidth, finishing everything by tomorrow is not feasible.',
        'There is a clear trade-off: we can rush the charts, or take two extra days to verify the numbers.',
        'Next Tuesday is much more realistic—would that timeline work for you?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu đàm phán deadline và chú ý cách nêu sự đánh đổi (trade-off).', en: 'Listen to the 4 negotiation lines and note how trade-offs are framed.' },
      ],
      voicePromptEn: 'Given our current bandwidth, Friday is not feasible without a trade-off. Would next Tuesday work instead?',
      voicePromptVi: 'Với quỹ thời gian hiện tại, thứ Sáu chưa khả thi nếu không đánh đổi. Thứ Ba tuần sau có được không?',
      nextDayTeaser: { vi: 'Ngày 2: Kiểm soát "phát sinh ngoài phạm vi" (Scope Creep)!', en: 'Day 2: Handling scope creep politely!' },
    },
    {
      dayNumber: 2,
      slug: 'handling-scope-creep',
      title: { vi: 'Kiểm soát Phát sinh (Scope Creep)', en: 'Managing Scope Creep Tactfully' },
      subtitle: { vi: 'scope creep, out of scope, phase two, add-on', en: 'Keep projects from ballooning mid-sprint' },
      goal: {
        vi: 'Nghe nhận diện yêu cầu phát sinh (scope creep) và khéo léo chuyển sang giai đoạn 2.',
        en: 'Spot scope creep and defer extra requests to Phase 2.',
      },
      intro: {
        vi: 'Khách hàng hay sếp thường nói thêm: "À, thêm giúp anh tính năng nhỏ này nữa nhé!" Đó chính là "scope creep". Học cách nói "Yes, in Phase 2!" cực kỳ khéo léo.',
        en: '"Can we also squeeze in one tiny feature?" That is scope creep. Learn to say "Yes, let us put that in Phase 2!"',
      },
      vocab: [
        { en: 'scope creep', ipa: '/skoʊp kriːp/', vi: 'tình trạng phình phạm vi công việc ngoài kế hoạch', example: 'Unchecked scope creep always delays the launch.', exampleVi: 'Việc phình phạm vi không kiểm soát luôn làm trễ ngày ra mắt.' },
        { en: 'phase two', ipa: '/feɪz tuː/', vi: 'giai đoạn hai (làm sau đợt đầu)', example: 'Let us save dark mode for phase two.', exampleVi: 'Hãy để chế độ tối sang giai đoạn hai nhé.' },
        { en: 'squeeze in', ipa: '/skwiːz ɪn/', vi: 'nhét thêm vào lịch/phạm vi', example: 'We cannot squeeze in three new pages before Friday.', exampleVi: 'Chúng ta không thể nhét thêm ba trang mới trước thứ Sáu.' },
      ],
      patterns: [
        {
          en: 'That is a great idea, though it is outside our current scope. Can we include it in phase two?',
          vi: 'Ý tưởng rất hay, nhưng nó nằm ngoài phạm vi hiện tại. Ta đưa vào giai đoạn hai được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'squeeze in /skwiːz ɪn/',
          ipa: '/skwiːz ɪn/',
          tip: { vi: 'Đọc rõ cụm /skw/ ở đầu và nối /z/ sang /ɪ/: skwee-ZIN.', en: 'Clear /skw/ start and link /z/ to /ɪ/.' },
          example: 'squeeze in · scope creep · phase two',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'By the way, could we squeeze in a live chat widget before Monday’s launch?' },
        { speaker: 'B', speakerLabel: 'PM', text: 'I love that idea—live chat would definitely help support.' },
        { speaker: 'B', speakerLabel: 'PM', text: 'However, adding it now would cause scope creep and push Monday’s launch back by a week.' },
        { speaker: 'B', speakerLabel: 'PM', text: 'How about we launch on time Monday and build live chat in phase two?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại xử lý scope creep và làm bài kiểm tra 3 câu.', en: 'Listen to the scope creep dialogue and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Adding that now is outside our current scope and would delay launch. Can we schedule it for phase two?',
      voicePromptVi: 'Thêm phần đó bây giờ nằm ngoài phạm vi hiện tại và sẽ làm trễ ra mắt. Ta xếp vào giai đoạn hai nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Đề xuất phương án "Nếu... thì..." (Option A vs. Option B)!', en: 'Day 3: Offering clear Option A vs. Option B trade-offs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w115d2-q1',
            question: { vi: 'Khách hàng muốn nhét thêm tính năng gì trước thứ Hai?', en: 'What did the client want to squeeze in before Monday?' },
            options: ['Dark mode', 'A live chat widget', 'A blog page'],
            correctIndex: 1,
            explanation: { vi: 'Client hỏi: "squeeze in a live chat widget".', en: 'A live chat widget.' },
          },
          {
            id: 'w115d2-q2',
            question: { vi: 'Nếu thêm ngay bây giờ thì ngày ra mắt bị lùi bao lâu?', en: 'How much would adding it now delay Monday’s launch?' },
            options: ['By one day', 'By a week', 'By a month'],
            correctIndex: 1,
            explanation: { vi: 'PM nói: "push Monday’s launch back by a week".', en: 'By a week.' },
          },
          {
            id: 'w115d2-q3',
            question: { vi: 'PM đề xuất giải pháp nào?', en: 'What solution does the PM propose?' },
            options: ['Launch Monday and build chat in phase two', 'Cancel the project', 'Double the price'],
            correctIndex: 0,
            explanation: { vi: 'PM đề xuất: "launch on time Monday and build live chat in phase two".', en: 'Launch on time and build live chat in phase two.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'negotiating-with-options',
      title: { vi: 'Đàm phán bằng Phương án A vs. Phương án B', en: 'Negotiating with Option A vs. Option B' },
      subtitle: { vi: 'reprioritize, meet halfway, either... or, mutually', en: 'Give decision-makers clear choices instead of dead ends' },
      goal: {
        vi: 'Đưa ra 2 lựa chọn cụ thể (giữ deadline nhưng giảm phạm vi, hoặc giữ phạm vi nhưng lùi deadline).',
        en: 'Present two concrete options—adjust scope or adjust timeline—so stakeholders can decide fast.',
      },
      intro: {
        vi: 'Tam giác dự án gồm: Thời gian – Phạm vi – Nguồn lực. Khi đàm phán, hãy đưa ra Phương án A (giữ ngày, giảm việc) hoặc Phương án B (đủ việc, lùi ngày).',
        en: 'Every project balances Time, Scope, and Resources. Offer Option A (keep date, trim scope) or Option B (keep scope, shift date).',
      },
      vocab: [
        { en: 'reprioritize', ipa: '/ˌriː.praɪˈɔːr.ə.taɪz/', vi: 'sắp xếp lại thứ tự ưu tiên', example: 'We can reprioritize the dashboard and pause the newsletter.', exampleVi: 'Ta có thể ưu tiên dashboard và tạm hoãn bản tin.' },
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'nhượng bộ đôi bên để đi đến thỏa hiệp', example: 'Let us meet halfway: deliver the core pages Friday and extras Monday.', exampleVi: 'Hãy thỏa hiệp nhé: giao các trang chính thứ Sáu và phần thêm vào thứ Hai.' },
      ],
      patterns: [
        {
          en: 'We have two options: Option A is to [keep Friday by cutting X]; Option B is to [deliver everything Tuesday]. Which do you prefer?',
          vi: 'Chúng ta có hai phương án: Phương án A là [giữ thứ Sáu nhưng cắt X]; Phương án B là [giao đủ vào thứ Ba]. Bạn chọn cách nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'reprioritize /ˌriː.praɪˈɔːr.ə.taɪz/',
          ipa: '/ˌriː.praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn âm chính vào "OR": ree-prai-OR-ə-taiz.', en: 'Main stress on OR: ree-pry-OR-uh-tyze.' },
          example: 'reprioritize · meet halfway · feasible',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead', text: 'I know you need both the audit report and the client deck this week.' },
        { speaker: 'B', speakerLabel: 'Manager', text: 'Yes, both are important—can you handle both by Thursday?' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'We have two options: Option A, I deliver the client deck Thursday and reprioritize the audit to Monday.' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'Option B, we bring in another analyst so both land Thursday. Which works better?' },
      ],
      missionSteps: [
        { vi: 'Nghe cách đưa ra Option A / Option B và làm bài kiểm tra 3 câu.', en: 'Listen to the two-option negotiation and complete the quiz.' },
      ],
      voicePromptEn: 'We have two options: Option A is to deliver the deck Thursday and move the audit to Monday. Which works better?',
      voicePromptVi: 'Ta có hai phương án: Phương án A là giao bộ slide thứ Năm và dời báo cáo kiểm toán sang thứ Hai. Cách nào tốt hơn?',
      nextDayTeaser: { vi: 'Ngày 4: Chốt thỏa thuận bằng văn bản (Confirming Agreements)!', en: 'Day 4: Locking in negotiated agreements in writing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w115d3-q1',
            question: { vi: 'Hai đầu việc cần làm trong tuần là gì?', en: 'Which two deliverables are needed this week?' },
            options: ['Audit report and client deck', 'Invoice and contract', 'Blog and video'],
            correctIndex: 0,
            explanation: { vi: 'Lead nhắc tới "both the audit report and the client deck".', en: 'The audit report and the client deck.' },
          },
          {
            id: 'w115d3-q2',
            question: { vi: 'Trong Option A, việc nào được dời sang thứ Hai?', en: 'In Option A, which task moves to Monday?' },
            options: ['Client deck', 'Audit report', 'Both'],
            correctIndex: 1,
            explanation: { vi: 'Lead nói: "reprioritize the audit to Monday".', en: 'The audit report moves to Monday.' },
          },
          {
            id: 'w115d3-q3',
            question: { vi: 'Trong Option B, làm thế nào để cả hai xong thứ Năm?', en: 'In Option B, how can both finish by Thursday?' },
            options: ['Skip testing', 'Bring in another analyst', 'Work Sunday'],
            correctIndex: 1,
            explanation: { vi: 'Lead nói: "bring in another analyst".', en: 'By bringing in another analyst.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'locking-in-negotiated-scope',
      title: { vi: 'Chốt Thỏa thuận & Xác nhận lại Phạm vi', en: 'Confirming Agreed Deadlines & Scope' },
      subtitle: { vi: 'agreed upon, documented, mutual, lock in', en: 'Make sure nobody forgets the new compromise' },
      goal: {
        vi: 'Tóm tắt lại thỏa hiệp vừa đạt được và xác nhận bằng văn bản để tránh hiểu lầm về sau.',
        en: 'Summarize negotiated terms clearly and confirm them in writing.',
      },
      intro: {
        vi: 'Đàm phán xong mà không chốt lại rõ ràng rất dễ dẫn đến tranh cãi sau này. Hãy dùng "Just to lock in what we agreed upon...".',
        en: 'A negotiation only sticks when you confirm the exact terms aloud and in writing.',
      },
      vocab: [
        { en: 'lock in', ipa: '/lɑːk ɪn/', vi: 'chốt cứng, xác nhận chắc chắn', example: 'Let us lock in Tuesday at noon as the new deadline.', exampleVi: 'Hãy chốt trưa thứ Ba làm hạn chót mới nhé.' },
        { en: 'agreed upon', ipa: '/əˈɡriːd əˈpɑːn/', vi: 'đã được hai bên thống nhất', example: 'I will email a summary of the scope we agreed upon.', exampleVi: 'Tôi sẽ gửi email tóm tắt phạm vi mà hai bên đã thống nhất.' },
      ],
      patterns: [
        {
          en: 'Just to lock in what we agreed upon: [core pages due Friday, live chat in phase two].',
          vi: 'Để chốt lại những gì ta đã thống nhất: [các trang chính hạn thứ Sáu, live chat sang giai đoạn hai].',
        },
      ],
      pronunciation: [
        {
          sound: 'agreed upon /əˈɡriːd əˈpɑːn/',
          ipa: '/əˈɡriːd əˈpɑːn/',
          tip: { vi: 'Nối /d/ sang /ə/: ə-gree-də-PON.', en: 'Link /d/ to /ə/: uh-gree-duh-PON.' },
          example: 'agreed upon · lock in · phase two',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'PM', text: 'Great, I am glad we could meet halfway on the launch plan.' },
        { speaker: 'B', speakerLabel: 'Client', text: 'Me too—having the core pages live Friday is what matters most.' },
        { speaker: 'A', speakerLabel: 'PM', text: 'Just to lock in what we agreed upon: core pages launch Friday, and the chat widget moves to phase two next week.' },
        { speaker: 'A', speakerLabel: 'PM', text: 'I will send a quick confirmation email right after this call.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chốt thỏa thuận và làm bài kiểm tra 3 câu.', en: 'Listen to the agreement wrap-up and complete the quiz.' },
      ],
      voicePromptEn: 'Just to lock in what we agreed upon, core pages launch Friday and the chat widget moves to phase two.',
      voicePromptVi: 'Để chốt lại những gì đã thống nhất, các trang chính ra mắt thứ Sáu và chat widget chuyển sang giai đoạn hai.',
      nextDayTeaser: { vi: 'Ngày 5: Chuỗi đàm phán 4 bước hoàn chỉnh!', en: 'Day 5: Complete 4-step negotiation flow!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w115d4-q1',
            question: { vi: 'Điều gì quan trọng nhất với khách hàng?', en: 'What matters most to the client?' },
            options: ['Having the core pages live Friday', 'Adding a chat widget immediately', 'Changing colors'],
            correctIndex: 0,
            explanation: { vi: 'Client nói: "having the core pages live Friday is what matters most".', en: 'Having the core pages live Friday.' },
          },
          {
            id: 'w115d4-q2',
            question: { vi: 'Chat widget được dời sang khi nào?', en: 'When does the chat widget move to?' },
            options: ['Phase two next week', 'Next year', 'Never'],
            correctIndex: 0,
            explanation: { vi: 'PM nói: "moves to phase two next week".', en: 'Phase two next week.' },
          },
          {
            id: 'w115d4-q3',
            question: { vi: 'PM sẽ làm gì ngay sau cuộc gọi?', en: 'What will the PM do right after the call?' },
            options: ['Send a confirmation email', 'Start coding', 'Book a flight'],
            correctIndex: 0,
            explanation: { vi: 'PM nói: "send a quick confirmation email right after this call".', en: 'Send a confirmation email.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'negotiation-four-step-arc',
      title: { vi: 'Chuỗi Đàm phán 4 Bước: Bandwidth → Scope → Options → Lock In', en: 'Full Deadline & Scope Negotiation Flow' },
      subtitle: { vi: 'Cứng rắn về chất lượng, mềm dẻo về giải pháp', en: 'Protect quality while staying collaborative' },
      goal: {
        vi: 'Nói trôi chảy cả 4 bước đàm phán deadline và phạm vi công việc.',
        en: 'Deliver a full 4-step deadline and scope negotiation smoothly.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện 5 câu nối mạch từ lúc nhận yêu cầu gấp cho tới khi chốt thỏa hiệp hai bên cùng thắng.',
        en: 'Today you shadow 5 lines moving from pushback to a win-win agreement.',
      },
      vocab: [
        { en: 'win-win', ipa: '/ˌwɪnˈwɪn/', vi: 'đôi bên cùng có lợi', example: 'Phase two is a win-win for both teams.', exampleVi: 'Giai đoạn hai là giải pháp đôi bên cùng có lợi.' },
      ],
      patterns: [
        { en: 'Given my bandwidth... / Option A vs. Option B / Just to lock in...', vi: 'Với quỹ thời gian... / Phương án A vs. B / Để chốt lại...' },
      ],
      pronunciation: [
        {
          sound: 'win-win /ˌwɪnˈwɪn/',
          ipa: '/ˌwɪnˈwɪn/',
          tip: { vi: 'Đọc rõ âm /w/ tròn môi ở cả hai từ.', en: 'Round lips for /w/ in both words.' },
          example: 'win-win · trade-off · lock in',
        },
      ],
      audioLines: [
        'I want to make sure this launch meets our quality bar.',
        'Given our current bandwidth, squeezing in three extra pages by Friday is not feasible.',
        'We have two options: Option A, launch the core pages Friday and add the extras in phase two.',
        'Option B, we keep everything together and move launch to next Tuesday.',
        'Great—just to lock in what we agreed upon, we will launch Friday and do extras in phase two.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo 5 câu đàm phán hoàn chỉnh.', en: 'Listen and shadow all 5 negotiation lines.' },
      ],
      voicePromptEn: 'Given our bandwidth, squeezing in extras is not feasible. Let us launch core pages Friday and add extras in phase two.',
      voicePromptVi: 'Với quỹ thời gian hiện tại, nhét thêm phần phụ là chưa khả thi. Hãy ra mắt phần chính thứ Sáu và thêm phần phụ ở giai đoạn hai.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ đàm phán deadline & scope!', en: 'Day 6: Speed Drill on negotiating deadlines & scope!' },
    },
    {
      dayNumber: 6,
      slug: 'negotiation-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đàm phán Deadline & Scope', en: 'Speed Drill: Deadlines & Scope' },
      subtitle: { vi: 'Đưa phương án A/B trong 5 giây', en: 'Offer trade-offs calmly in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi cần thương lượng lùi hạn hoặc tách phạm vi sang giai đoạn 2.',
        en: 'Push back on rush requests and propose Option A/B within 5 seconds.',
      },
      intro: {
        vi: 'Đừng bao giờ lúng túng khi bị ép deadline! Luyện ngay 4 tình huống đàm phán tốc độ cao.',
        en: 'Never freeze when pressured on a deadline! Practice these 4 fast negotiation prompts.',
      },
      vocab: [
        { en: 'rush request', ipa: '/rʌʃ rɪˈkwest/', vi: 'yêu cầu gấp ngoài kế hoạch', example: 'We received two rush requests this morning.', exampleVi: 'Sáng nay chúng tôi nhận được hai yêu cầu gấp.' },
      ],
      patterns: [
        { en: 'Not feasible without a trade-off / Phase two / Option A or B', vi: 'Chưa khả thi nếu không đánh đổi / Giai đoạn hai / Phương án A hoặc B' },
      ],
      pronunciation: [
        {
          sound: 'rush request /rʌʃ rɪˈkwest/',
          ipa: '/rʌʃ rɪˈkwest/',
          tip: { vi: 'Âm /ʃ/ ở "rush" rồi bật rõ /r/ ở "request".', en: 'Finish "rush" with /ʃ/ before /r/ in "request".' },
          example: 'rush request · bandwidth · feasible',
        },
      ],
      audioLines: ['Respond to each deadline or scope prompt within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ đàm phán.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'Let us meet halfway: we can deliver the core pages Friday and move the rest to phase two.',
      voicePromptVi: 'Hãy thỏa hiệp đôi bên: ta giao các trang chính thứ Sáu và chuyển phần còn lại sang giai đoạn hai.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đàm phán deadline với Quản lý sản phẩm!', en: 'Day 7: Role-play negotiating scope with your PM!' },
      speedDrill: [
        {
          id: 'w115-sd1',
          questionEn: 'Your manager asks for a huge report by tomorrow, but you are overloaded. Push back.',
          questionVi: 'Sếp yêu cầu nộp báo cáo lớn vào ngày mai nhưng bạn đang quá tải. Phản hồi khéo thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Given my current bandwidth, tomorrow is not feasible without a trade-off on accuracy. Would Thursday work instead?',
          hintVi: 'Dùng "bandwidth", "feasible", "trade-off".',
        },
        {
          id: 'w115-sd2',
          questionEn: 'A client tries to squeeze in a new feature two days before launch.',
          questionVi: 'Khách hàng đòi nhét thêm tính năng mới hai ngày trước khi ra mắt.',
          responseSeconds: 5,
          modelAnswerEn: 'That is a great idea, though adding it now causes scope creep. Can we build it in phase two?',
          hintVi: 'Dùng "scope creep" và "phase two".',
        },
        {
          id: 'w115-sd3',
          questionEn: 'Offer Option A (keep Friday, cut extras) vs. Option B (keep all, move to Tuesday).',
          questionVi: 'Đưa ra Phương án A (giữ thứ Sáu, cắt phần phụ) vs. Phương án B (đủ hết, sang thứ Ba).',
          responseSeconds: 5,
          modelAnswerEn: 'Option A is to launch core features Friday; Option B is to deliver everything Tuesday. Which do you prefer?',
          hintVi: 'Dùng "Option A... Option B...".',
        },
        {
          id: 'w115-sd4',
          questionEn: 'Lock in the final compromise you just reached.',
          questionVi: 'Chốt lại thỏa thuận vừa đạt được trước khi kết thúc cuộc họp.',
          responseSeconds: 5,
          modelAnswerEn: 'Just to lock in what we agreed upon: core features launch Friday, and extras move to phase two.',
          hintVi: 'Dùng "Just to lock in what we agreed upon".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-negotiating-deadline-scope',
      title: { vi: 'Nhập vai: Đàm phán Deadline & Phạm vi với PM', en: 'Role-Play: Negotiating Scope with PM Nora' },
      subtitle: { vi: 'Thương lượng giữ chất lượng với PM Nora', en: 'Negotiate realistic scope and timelines with Nora' },
      goal: {
        vi: 'Đàm phán thành công một yêu cầu gấp bằng bandwidth, trade-off, Option A/B và chốt thỏa thuận.',
        en: 'Successfully negotiate a rush request using bandwidth, trade-offs, options, and lock-in.',
      },
      intro: {
        vi: 'PM Nora vừa nhận yêu cầu từ ban giám đốc muốn ra mắt thêm hai tính năng ngay thứ Sáu này. Hãy đàm phán thật khéo léo!',
        en: 'PM Nora just got a rush request to add two extra features by this Friday. Negotiate a realistic plan!',
      },
      vocab: [
        { en: 'quality bar', ipa: '/ˈkwɑː.lə.ti bɑːr/', vi: 'tiêu chuẩn chất lượng', example: 'We never want to lower our quality bar.', exampleVi: 'Chúng ta không bao giờ muốn hạ tiêu chuẩn chất lượng.' },
      ],
      patterns: [
        { en: 'Given our bandwidth... / Option A vs. Option B / Lock in what we agreed upon...', vi: 'Với quỹ thời gian... / Phương án A vs. B / Chốt lại những gì đã thống nhất...' },
      ],
      pronunciation: [
        {
          sound: 'quality /ˈkwɑː.lə.ti/',
          ipa: '/ˈkwɑː.lə.ti/',
          tip: { vi: 'Nhấn âm đầu: KWAH-lə-ti.', en: 'Stress the first syllable: KWAH-luh-tee.' },
          example: 'quality bar · trade-off · phase two',
        },
      ],
      audioLines: ['Role-play ready: negotiate Friday’s scope with PM Nora.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đàm phán với PM Nora.', en: 'Complete all 4 negotiation turns with Nora.' },
      ],
      voicePromptEn: 'Given our current bandwidth, squeezing in both extra features by Friday is not feasible without a trade-off.',
      voicePromptVi: 'Với quỹ thời gian hiện tại, nhét cả hai tính năng phụ vào thứ Sáu là chưa khả thi nếu không đánh đổi.',
      nextDayTeaser: { vi: 'Tuần 116: Checkpoint 10 — Tổng ôn tập Tuần 107–115!', en: 'Week 116: Checkpoint 10 · Weeks 107–115 Review!' },
      rolePlay: {
        scenario: { vi: 'Bạn đang đàm phán lại deadline và phạm vi phát hành thứ Sáu với PM Nora.', en: 'You are negotiating Friday’s release deadline and scope with PM Nora.' },
        partnerName: 'Nora',
        learnerRole: 'Tech Lead (Trưởng nhóm kỹ thuật)',
        lines: [
          { speaker: 'partner', en: 'Hey! Leadership just asked if we can squeeze in export-to-PDF and custom themes before Friday’s launch.', vi: 'Chào bạn! Ban giám đốc vừa hỏi mình có thể nhét thêm xuất PDF và giao diện tùy chỉnh trước đợt ra mắt thứ Sáu không.' },
          { speaker: 'learner', en: 'I want to meet our quality bar, Nora, though given our current bandwidth, squeezing both in by Friday is not feasible without a trade-off on testing.', vi: 'Mình muốn đảm bảo tiêu chuẩn chất lượng, Nora ạ, nhưng với quỹ thời gian hiện tại, nhét cả hai vào thứ Sáu là chưa khả thi nếu không đánh đổi phần kiểm thử.', hint: { vi: 'Dùng "bandwidth", "feasible", "trade-off".', en: 'Explain capacity and testing trade-off.' } },
          { speaker: 'partner', en: 'Fair point—we definitely cannot skip testing. What options do we have?', vi: 'Hợp lý—chắc chắn không thể bỏ kiểm thử được. Ta có những phương án nào?' },
          { speaker: 'learner', en: 'Option A is to launch the core product Friday and move those two extras to phase two next week. Option B is to keep everything and move launch to Wednesday.', vi: 'Phương án A là ra mắt sản phẩm lõi thứ Sáu và chuyển hai phần phụ sang giai đoạn hai tuần sau. Phương án B là giữ đủ hết và dời ra mắt sang thứ Tư.', hint: { vi: 'Đưa ra rõ "Option A" và "Option B".', en: 'Present Option A vs. Option B.' } },
          { speaker: 'partner', en: 'Option A sounds like a great way to meet halfway—Friday’s core launch is critical.', vi: 'Phương án A nghe rất hợp lý để thỏa hiệp—đợt ra mắt phần lõi thứ Sáu rất quan trọng.' },
          { speaker: 'learner', en: 'Agreed—this avoids scope creep while keeping Friday’s date safe.', vi: 'Đồng ý—cách này tránh phình phạm vi mà vẫn giữ an toàn cho ngày thứ Sáu.', hint: { vi: 'Dùng "scope creep".', en: 'Mention avoiding scope creep.' } },
          { speaker: 'partner', en: 'Awesome. Anything else before I update leadership?', vi: 'Tuyệt. Còn gì nữa trước khi mình báo lại ban giám đốc không?' },
          { speaker: 'learner', en: 'Just to lock in what we agreed upon: core features launch Friday, and export plus themes are scheduled for phase two. I will confirm in our Slack thread!', vi: 'Để chốt lại những gì ta đã thống nhất: tính năng lõi ra mắt thứ Sáu, còn xuất file và giao diện xếp sang giai đoạn hai. Mình sẽ xác nhận trong thread Slack nhé!', hint: { vi: 'Dùng "lock in what we agreed upon".', en: 'Summarize and confirm in writing.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w115-c1', label: { vi: 'Từ chối khéo dựa trên Bandwidth & Trade-off', en: 'Capacity-based pushback' }, description: { vi: 'Dùng "bandwidth", "feasible", "trade-off".', en: 'Explained capacity and quality trade-offs.' }, maxPoints: 5 },
        { id: 'w115-c2', label: { vi: 'Đưa ra Option A / Option B rõ ràng', en: 'Clear Option A vs. Option B' }, description: { vi: 'Cho người đối diện lựa chọn cụ thể về thời gian vs. phạm vi.', en: 'Presented two actionable compromises.' }, maxPoints: 5 },
        { id: 'w115-c3', label: { vi: 'Kiểm soát Scope Creep & Chốt thỏa thuận', en: 'Scope control & written lock-in' }, description: { vi: 'Dùng "scope creep", "phase two", "lock in".', en: 'Locked in the agreement clearly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_116 = buildWeekLessons({
  weekNumber: 116,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 10 · Ôn tập Tuần 107–115',
  weekTitleEn: 'Checkpoint 10 · Weeks 107–115 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint10-meetings-progress',
      title: { vi: 'Ôn tập 1: Điều phối Họp & Báo cáo Tiến độ', en: 'Review 1: Meetings & Project Progress' },
      subtitle: { vi: 'Tuần 107–108: kick off, take offline, bottleneck, workaround', en: 'Consolidate meeting moderation and status updates' },
      goal: {
        vi: 'Ôn lại toàn bộ cụm từ điều phối cuộc họp (Tuần 107) và báo cáo tiến độ/điểm nghẽn (Tuần 108).',
        en: 'Review meeting moderation (Week 107) and progress/bottleneck updates (Week 108).',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 10! Tuần 116 tổng ôn toàn bộ Module 3 (Tuần 107–115) để bạn sẵn sàng cho các tình huống công sở B1 thực chiến.',
        en: 'Welcome to Checkpoint 10! Week 116 reviews all of Module 3 (Weeks 107–115) so you own every workplace scenario.',
      },
      vocab: [
        { en: 'kick off', ipa: '/kɪk ɔːf/', vi: 'bắt đầu cuộc họp', example: 'Let us kick off with today’s agenda.', exampleVi: 'Hãy bắt đầu với chương trình họp hôm nay.' },
        { en: 'take it offline', ipa: '/teɪk ɪt ˈɔːf.laɪn/', vi: 'bàn riêng sau cuộc họp', example: 'Let us take that detail offline.', exampleVi: 'Hãy bàn riêng chi tiết đó sau cuộc họp nhé.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'điểm nghẽn dự án', example: 'Legal review is our main bottleneck.', exampleVi: 'Duyệt pháp lý là điểm nghẽn chính của chúng ta.' },
        { en: 'workaround', ipa: '/ˈwɜːr.kə.raʊnd/', vi: 'giải pháp tạm thời', example: 'We found a clean workaround for the demo.', exampleVi: 'Chúng tôi đã tìm ra giải pháp tạm thời gọn gàng cho buổi demo.' },
      ],
      patterns: [
        {
          en: "To stay on track, let's take that offline. / Our main bottleneck is [X], and our workaround is [Y].",
          vi: 'Để bám sát tiến độ, hãy bàn riêng việc đó. / Điểm nghẽn chính là [X], và giải pháp tạm là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck /ˈbɑː.təl.nek/',
          ipa: '/ˈbɑː.təl.nek/',
          tip: { vi: 'Nhấn âm đầu: BOT-təl-nek.', en: 'Stress the first syllable: BOT-uhl-nek.' },
          example: 'bottleneck · agenda · workaround',
        },
      ],
      audioLines: [
        "Thanks for joining—let's kick off our status sync.",
        'Frontend is ahead of schedule, while legal review is our main bottleneck.',
        'To mitigate any delay, we are using a temporary workaround.',
        "Let's take the poster discussion offline so we stay on track.",
        'To recap, Mia owns the final checklist due Thursday.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm lại 5 câu tổng ôn Tuần 107–108.', en: 'Listen and shadow the 5 review lines from Weeks 107–108.' },
      ],
      voicePromptEn: "Let's kick off. Our main bottleneck is legal review, and our workaround keeps us on schedule.",
      voicePromptVi: 'Hãy bắt đầu nào. Điểm nghẽn chính là duyệt pháp lý, và giải pháp tạm giúp ta giữ đúng tiến độ.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Phản hồi Xây dựng & Xin lỗi Chuyên nghiệp (Tuần 109–110)!', en: 'Day 2: Reviewing Feedback & Apologies (Weeks 109–110)!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint10-feedback-apologies',
      title: { vi: 'Ôn tập 2: Phản hồi & Xin lỗi Chuyên nghiệp', en: 'Review 2: Constructive Feedback & Apologies' },
      subtitle: { vi: 'Tuần 109–110: valid point, take on board, oversight, safeguard', en: 'Review diplomatic feedback and 3R recovery' },
      goal: {
        vi: 'Nghe nhận diện chính xác cách góp ý khéo léo và lời xin lỗi nhận trách nhiệm.',
        en: 'Review diplomatic softeners, I-statements, and 3R service recovery.',
      },
      intro: {
        vi: 'Ngày 2 tổng ôn hai kỹ năng mềm quan trọng nhất: góp ý không làm mất lòng và xin lỗi có giải pháp phòng ngừa.',
        en: 'Day 2 reviews two high-EQ skills: giving kind, specific feedback and apologizing with accountability.',
      },
      vocab: [
        { en: 'have you considered', ipa: '/hæv juː kənˈsɪd.ɚd/', vi: 'bạn đã cân nhắc thử... chưa', example: 'Have you considered shortening slide two?', exampleVi: 'Bạn đã cân nhắc rút ngắn slide hai chưa?' },
        { en: 'take on board', ipa: '/teɪk ɑːn bɔːrd/', vi: 'tiếp thu để cải thiện', example: 'That is a valid point—I will take it on board.', exampleVi: 'Đó là ý xác đáng—tôi sẽ tiếp thu.' },
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sự sơ suất', example: 'I apologize for the oversight on the invoice.', exampleVi: 'Tôi xin lỗi vì sự sơ suất trên hóa đơn.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp phòng ngừa', example: 'We put an automated safeguard in place.', exampleVi: 'Chúng tôi đã thiết lập biện pháp phòng ngừa tự động.' },
      ],
      patterns: [
        {
          en: 'Have you considered [X]? / I take full responsibility for [Y] and put a safeguard in place.',
          vi: 'Bạn đã cân nhắc [X] chưa? / Tôi nhận hoàn toàn trách nhiệm về [Y] và đã đặt biện pháp phòng ngừa.',
        },
      ],
      pronunciation: [
        {
          sound: 'oversight /ˈoʊ.vɚ.saɪt/',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          tip: { vi: 'Nhấn âm đầu: OH-vər-sait.', en: 'Stress the first syllable: OH-ver-syte.' },
          example: 'oversight · safeguard · valid point',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'Your client deck is strong. Have you considered trimming slide four a bit?' },
        { speaker: 'B', speakerLabel: 'You', text: 'That is a valid point—I will definitely take that on board.' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Also, the wrong pricing PDF went out earlier.' },
        { speaker: 'B', speakerLabel: 'You', text: 'I sincerely apologize for that oversight. I sent the correct file and put a checklist safeguard in place.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng ôn Tuần 109–110 và làm bài kiểm tra 3 câu.', en: 'Listen to the Weeks 109–110 review dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'I sincerely apologize for the oversight. I sent the correct file and put a safeguard in place.',
      voicePromptVi: 'Tôi chân thành xin lỗi vì sự sơ suất. Tôi đã gửi tệp đúng và thiết lập biện pháp phòng ngừa.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Email, Thuyết trình & Q&A (Tuần 111–113)!', en: 'Day 3: Reviewing Emails, Presentations & Q&A (Weeks 111–113)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w116d2-q1',
            question: { vi: 'Quản lý gợi ý chỉnh sửa slide nào?', en: 'Which slide did the manager suggest trimming?' },
            options: ['Slide two', 'Slide four', 'Slide six'],
            correctIndex: 1,
            explanation: { vi: 'Manager hỏi: "trimming slide four a bit?"', en: 'Slide four.' },
          },
          {
            id: 'w116d2-q2',
            question: { vi: 'Sự cố nào vừa xảy ra?', en: 'What mistake happened earlier?' },
            options: ['Wrong pricing PDF went out', 'Meeting was canceled', 'Laptop broke'],
            correctIndex: 0,
            explanation: { vi: 'Manager nói: "the wrong pricing PDF went out earlier".', en: 'The wrong pricing PDF went out.' },
          },
          {
            id: 'w116d2-q3',
            question: { vi: 'Người nói đã thiết lập biện pháp gì?', en: 'What safeguard did the speaker put in place?' },
            options: ['A checklist safeguard', 'A new server', 'A weekly call'],
            correctIndex: 0,
            explanation: { vi: 'Người nói: "put a checklist safeguard in place".', en: 'A checklist safeguard.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint10-emails-presentations-qa',
      title: { vi: 'Ôn tập 3: Email, Thuyết trình & Xử lý Q&A', en: 'Review 3: Emails, Presentations & Q&A' },
      subtitle: { vi: 'Tuần 111–113: regarding, draw attention to, verify', en: 'Consolidate written register, presenting, and Q&A' },
      goal: {
        vi: 'Ôn tập cách chuyển đổi giọng văn email, dẫn dắt slide thuyết trình và trả lời câu hỏi Q&A.',
        en: 'Review email register, presentation signposting, and Q&A deferral.',
      },
      intro: {
        vi: 'Ngày 3 tổng hợp 3 tuần giữa Module: viết email chuẩn mực (Tuần 111), thuyết trình ngắn 3 phút (Tuần 112) và ứng biến Q&A (Tuần 113).',
        en: 'Day 3 consolidates formal vs. casual emails (Week 111), 3-minute talks (Week 112), and Q&A poise (Week 113).',
      },
      vocab: [
        { en: 'regarding', ipa: '/rɪˈɡɑːr.dɪŋ/', vi: 'liên quan đến (email trang trọng)', example: 'I am writing regarding the Q4 proposal.', exampleVi: 'Tôi viết thư liên quan đến đề xuất Quý 4.' },
        { en: 'draw your attention to', ipa: '/drɔː jʊr əˈten.ʃən tuː/', vi: 'mời chú ý tới (biểu đồ/slide)', example: 'Let me draw your attention to slide three.', exampleVi: 'Tôi xin mời mọi người chú ý tới slide ba.' },
        { en: 'off the top of my head', ipa: '/ɔːf ðə tɑːp əv maɪ hed/', vi: 'nhớ ngay trong đầu', example: 'I do not have that figure off the top of my head.', exampleVi: 'Tôi không nhớ con số đó ngay trong đầu lúc này.' },
      ],
      patterns: [
        {
          en: 'As you can see, [X spiked]. / I will verify that and get back to you today.',
          vi: 'Như bạn thấy, [X tăng vọt]. / Tôi sẽ xác minh và báo lại bạn hôm nay.',
        },
      ],
      pronunciation: [
        {
          sound: 'verify /ˈver.ə.faɪ/',
          ipa: '/ˈver.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu: VER-ə-fai.', en: 'Stress the first syllable: VER-uh-fy.' },
          example: 'verify · regarding · clarify',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Presenter', text: 'I would like to draw your attention to slide two—sign-ups spiked 25 percent.' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'To sum up, let us roll this out Monday. I will now open the floor to questions.' },
        { speaker: 'B', speakerLabel: 'Listener', text: 'What is the exact support cost per ticket in Europe?' },
        { speaker: 'A', speakerLabel: 'Presenter', text: 'Great question—I do not have that figure off the top of my head, so I will verify it and follow up by email.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng ôn Tuần 111–113 và làm bài kiểm tra 3 câu.', en: 'Listen to the Weeks 111–113 review and complete the quiz.' },
      ],
      voicePromptEn: 'I would like to draw your attention to slide two. I will verify that figure and follow up by email.',
      voicePromptVi: 'Tôi mời mọi người chú ý vào slide hai. Tôi sẽ xác minh con số đó và trao đổi lại qua email.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Làm việc Xuyên Múi giờ & Đàm phán Scope (Tuần 114–115)!', en: 'Day 4: Reviewing Remote Collaboration & Scope Negotiation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w116d3-q1',
            question: { vi: 'Lượt đăng ký trên slide hai tăng bao nhiêu phần trăm?', en: 'By what percent did sign-ups spike on slide two?' },
            options: ['15%', '25%', '40%'],
            correctIndex: 1,
            explanation: { vi: 'Presenter nói: "sign-ups spiked 25 percent".', en: 'Sign-ups spiked 25%.' },
          },
          {
            id: 'w116d3-q2',
            question: { vi: 'Người nghe hỏi về con số nào?', en: 'What figure did the listener ask about?' },
            options: ['Support cost per ticket in Europe', 'US ad spend', 'Team headcount'],
            correctIndex: 0,
            explanation: { vi: 'Listener hỏi: "exact support cost per ticket in Europe".', en: 'Support cost per ticket in Europe.' },
          },
          {
            id: 'w116d3-q3',
            question: { vi: 'Diễn giả sẽ phản hồi lại con số đó qua kênh nào?', en: 'How will the presenter follow up with the figure?' },
            options: ['By email', 'By phone', 'In person'],
            correctIndex: 0,
            explanation: { vi: 'Presenter nói: "follow up by email".', en: 'By email.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint10-remote-negotiation',
      title: { vi: 'Ôn tập 4: Xuyên Múi giờ & Đàm phán Deadline', en: 'Review 4: Timezones & Deadline Negotiation' },
      subtitle: { vi: 'Tuần 114–115: overlap, handoff, bandwidth, phase two', en: 'Review async teamwork and scope negotiation' },
      goal: {
        vi: 'Ôn lại cách phối hợp xuyên múi giờ (Tuần 114) và đàm phán deadline/phạm vi (Tuần 115).',
        en: 'Review cross-timezone coordination (Week 114) and scope negotiation (Week 115).',
      },
      intro: {
        vi: 'Ngày 4 tổng ôn hai tuần cuối Module: làm việc thông minh xuyên múi giờ và đàm phán deadline thực tế.',
        en: 'Day 4 reviews cross-timezone handoffs (Week 114) and realistic deadline/scope negotiation (Week 115).',
      },
      vocab: [
        { en: 'overlap', ipa: '/ˈoʊ.vɚ.læp/', vi: 'khung giờ trùng nhau', example: 'Our overlap is 9 to 11 a.m. your time.', exampleVi: 'Khung giờ trùng là 9–11 giờ sáng giờ bạn.' },
        { en: 'handoff', ipa: '/ˈhænd.ɔːf/', vi: 'bàn giao cuối ngày', example: 'I posted a handoff note in the thread.', exampleVi: 'Tôi đã đăng ghi chú bàn giao trong thread.' },
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'quỹ thời gian/nguồn lực', example: 'Given our bandwidth, Friday is tight.', exampleVi: 'Với quỹ thời gian hiện tại, thứ Sáu hơi gấp.' },
        { en: 'phase two', ipa: '/feɪz tuː/', vi: 'giai đoạn hai', example: 'Let us move the extra pages to phase two.', exampleVi: 'Hãy chuyển các trang thêm sang giai đoạn hai.' },
      ],
      patterns: [
        {
          en: 'Given our bandwidth, let us launch core features Friday and move extras to phase two.',
          vi: 'Với quỹ thời gian hiện tại, hãy ra mắt phần lõi thứ Sáu và chuyển phần phụ sang giai đoạn hai.',
        },
      ],
      pronunciation: [
        {
          sound: 'bandwidth /ˈbænd.wɪdθ/',
          ipa: '/ˈbænd.wɪdθ/',
          tip: { vi: 'Nhấn âm đầu: BAND-width.', en: 'Stress the first syllable: BAND-width.' },
          example: 'bandwidth · overlap · phase two',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Remote PM', text: 'Can your team squeeze in two extra reports before Friday?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Given our current bandwidth, both extras by Friday are not feasible without a trade-off.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Option A is to ship the core report Friday and move the extras to phase two next week.' },
        { speaker: 'A', speakerLabel: 'Remote PM', text: 'Option A works! Send a handoff in our thread before you wrap up your day.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng ôn Tuần 114–115 và làm bài kiểm tra 3 câu.', en: 'Listen to the Weeks 114–115 review and complete the quiz.' },
      ],
      voicePromptEn: 'Given our bandwidth, let us ship the core report Friday, move extras to phase two, and post a handoff in the thread.',
      voicePromptVi: 'Với quỹ thời gian hiện tại, hãy giao báo cáo lõi thứ Sáu, chuyển phần phụ sang giai đoạn hai và đăng bàn giao vào thread.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp 9 kỹ năng công sở B1 trong 1 ngày làm việc!', en: 'Day 5: All 9 workplace skills in one integrated workday!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w116d4-q1',
            question: { vi: 'Remote PM muốn nhét thêm gì trước thứ Sáu?', en: 'What did the remote PM want to squeeze in before Friday?' },
            options: ['Two extra reports', 'A new website', 'A team party'],
            correctIndex: 0,
            explanation: { vi: 'PM hỏi: "squeeze in two extra reports".', en: 'Two extra reports.' },
          },
          {
            id: 'w116d4-q2',
            question: { vi: 'Hai bên thống nhất phương án nào?', en: 'Which option did they agree on?' },
            options: ['Option A: core Friday, extras phase two', 'Cancel Friday', 'Work all weekend'],
            correctIndex: 0,
            explanation: { vi: 'PM nói: "Option A works!"', en: 'Option A: core Friday, extras in phase two.' },
          },
          {
            id: 'w116d4-q3',
            question: { vi: 'PM dặn gửi gì trước khi hết ngày?', en: 'What did the PM ask for before wrap-up?' },
            options: ['A handoff in the thread', 'A printed letter', 'A phone call'],
            correctIndex: 0,
            explanation: { vi: 'PM dặn: "Send a handoff in our thread before you wrap up your day."', en: 'A handoff in the thread.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint10-integrated-workday',
      title: { vi: 'Một Ngày Công sở B1 Toàn diện', en: 'Integrated B1 Workday Walkthrough' },
      subtitle: { vi: 'Họp → Tiến độ → Góp ý → Đàm phán → Bàn giao', en: 'Connect all Module 3 skills seamlessly' },
      goal: {
        vi: 'Nối mạch trôi chảy các câu giao tiếp công sở tiêu biểu từ sáng đến cuối ngày.',
        en: 'Deliver key workplace lines from morning sync to evening handoff smoothly.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép toàn bộ bức tranh Module 3: một ngày làm việc chuyên nghiệp hoàn chỉnh bằng tiếng Anh B1.',
        en: 'Today you connect the entire Module 3 toolkit into one seamless B1 workday.',
      },
      vocab: [
        { en: 'executive presence', ipa: '/ɪɡˈzek.jə.tɪv ˈprez.əns/', vi: 'phong thái chuyên nghiệp, bản lĩnh công sở', example: 'Clear communication builds strong executive presence.', exampleVi: 'Giao tiếp rõ ràng xây dựng phong thái chuyên nghiệp vững vàng.' },
      ],
      patterns: [
        { en: 'Kick off → Bottleneck → Valid point → Bandwidth → Handoff', vi: 'Mở họp → Điểm nghẽn → Ý xác đáng → Quỹ thời gian → Bàn giao' },
      ],
      pronunciation: [
        {
          sound: 'executive /ɪɡˈzek.jə.tɪv/',
          ipa: '/ɪɡˈzek.jə.tɪv/',
          tip: { vi: 'Nhấn âm hai: ig-ZEK-yuh-tiv.', en: 'Stress the second syllable: ig-ZEK-yuh-tiv.' },
          example: 'executive · presence · safeguard',
        },
      ],
      audioLines: [
        'Morning sync: Let us kick off and align on our Q4 launch checklist.',
        'Status check: Waiting on assets is our bottleneck, so we are using a temporary workaround.',
        'Peer review: Great chart—have you considered making the takeaway stand out more?',
        'Scope check: Given our bandwidth, let us move extras to phase two and lock it in.',
        'End of day: Here is a quick handoff in the thread so London can pick up where I left off.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc theo 5 câu tổng kết trọn vẹn Module 3.', en: 'Listen and shadow all 5 integrated Module 3 lines.' },
      ],
      voicePromptEn: 'Let us kick off. Given our bandwidth, we will move extras to phase two and post a handoff before wrapping up.',
      voicePromptVi: 'Hãy bắt đầu. Với quỹ thời gian hiện có, ta chuyển phần phụ sang giai đoạn hai và đăng bàn giao trước khi nghỉ.',
      nextDayTeaser: { vi: 'Ngày 6: Thử thách Phản xạ Tổng hợp Checkpoint 10!', en: 'Day 6: Checkpoint 10 Mixed Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint10-speed-drill',
      title: { vi: 'Phản xạ Tổng hợp: Checkpoint 10', en: 'Speed Drill: Checkpoint 10' },
      subtitle: { vi: '5 tình huống ngẫu nhiên từ Tuần 107–115', en: '5 mixed workplace prompts in 5 seconds each' },
      goal: {
        vi: 'Kiểm tra tốc độ phản xạ trên toàn bộ 9 chủ đề công sở vừa học.',
        en: 'Test your 5-second fluency across all 9 Module 3 workplace topics.',
      },
      intro: {
        vi: 'Không biết trước câu hỏi tiếp theo thuộc tuần nào—đây chính là bài kiểm tra phản xạ thật như đi làm!',
        en: 'Mixed prompts across all 9 weeks—just like a real workday!',
      },
      vocab: [
        { en: 'versatile', ipa: '/ˈvɜːr.sə.təl/', vi: 'linh hoạt, đa năng', example: 'A versatile communicator adapts to every room.', exampleVi: 'Người giao tiếp linh hoạt thích nghi với mọi cuộc họp.' },
      ],
      patterns: [
        { en: 'Take offline / Workaround / Valid point / Off the top of my head / Phase two', vi: 'Bàn riêng / Giải pháp tạm / Ý xác đáng / Không nhớ ngay / Giai đoạn hai' },
      ],
      pronunciation: [
        {
          sound: 'versatile /ˈvɜːr.sə.təl/',
          ipa: '/ˈvɜːr.sə.təl/',
          tip: { vi: 'Nhấn âm đầu: VUR-sə-təl.', en: 'Stress the first syllable: VUR-suh-tuhl.' },
          example: 'versatile · bandwidth · oversight',
        },
      ],
      audioLines: ['Answer each mixed Module 3 prompt within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu hỏi phản xạ tổng hợp.', en: 'Complete all 5 mixed speed drill prompts.' },
      ],
      voicePromptEn: 'That is a valid point. Let us take the details offline and lock in our phase two plan.',
      voicePromptVi: 'Đó là ý xác đáng. Hãy bàn riêng chi tiết và chốt kế hoạch giai đoạn hai nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Tổng hợp Checkpoint 10 — Phỏng vấn/Họp Ban Giám Đốc!', en: 'Day 7: Checkpoint 10 Capstone Role-Play!' },
      speedDrill: [
        {
          id: 'w116-sd1',
          questionEn: 'Two teammates go off-topic during a meeting you are chairing. Redirect them.',
          questionVi: 'Hai đồng nghiệp nói lạc đề khi bạn đang chủ trì họp. Kéo về trọng tâm.',
          responseSeconds: 5,
          modelAnswerEn: 'Great points, but to stay on track, let us table that and take it offline after this call.',
          hintVi: 'Dùng "stay on track" và "take it offline".',
        },
        {
          id: 'w116-sd2',
          questionEn: 'Report a bottleneck and immediately offer a workaround.',
          questionVi: 'Báo cáo một điểm nghẽn và nêu ngay giải pháp tạm thời.',
          responseSeconds: 5,
          modelAnswerEn: 'Waiting on client assets is our main bottleneck, so we are using mock data as a workaround.',
          hintVi: 'Dùng "bottleneck" và "workaround".',
        },
        {
          id: 'w116-sd3',
          questionEn: 'Apologize to a client for sending the wrong file and name your safeguard.',
          questionVi: 'Xin lỗi khách hàng vì gửi nhầm tệp và nêu biện pháp phòng ngừa.',
          responseSeconds: 5,
          modelAnswerEn: 'I sincerely apologize for the oversight—I sent the right file and put a checklist safeguard in place.',
          hintVi: 'Dùng "oversight" và "safeguard in place".',
        },
        {
          id: 'w116-sd4',
          questionEn: 'During Q&A, you do not remember an exact number. Respond credibly.',
          questionVi: 'Trong Q&A, bạn không nhớ một con số chính xác. Trả lời chuyên nghiệp.',
          responseSeconds: 5,
          modelAnswerEn: 'I do not have that figure off the top of my head, so I will verify it and get back to you today.',
          hintVi: 'Dùng "off the top of my head" và "verify".',
        },
        {
          id: 'w116-sd5',
          questionEn: 'Push back on a rush feature and suggest Phase 2.',
          questionVi: 'Từ chối khéo tính năng gấp và đề xuất chuyển sang Giai đoạn 2.',
          responseSeconds: 5,
          modelAnswerEn: 'Given our bandwidth, squeezing that in now causes scope creep—can we move it to phase two?',
          hintVi: 'Dùng "bandwidth", "scope creep", "phase two".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint10-capstone-roleplay',
      title: { vi: 'Checkpoint 10: Nhập vai Họp Điều hành Dự án Toàn cầu', en: 'Capstone Role-Play: Global Project Sync' },
      subtitle: { vi: 'Vận dụng trọn vẹn Tuần 107–115 cùng Giám đốc Elena', en: 'Demonstrate all Module 3 skills with Director Elena' },
      goal: {
        vi: 'Hoàn thành xuất sắc buổi họp cấp cao: báo cáo tiến độ, nhận lỗi, xử lý câu hỏi khó và đàm phán phạm vi.',
        en: 'Lead a high-stakes sync covering status, recovery, Q&A, and scope negotiation.',
      },
      intro: {
        vi: 'Bài kiểm tra tốt nghiệp Module 3! Bạn đang họp 1-1 với Giám đốc Elena tại London để xử lý dự án đang chạy.',
        en: 'Your Module 3 capstone! You are in a global sync with Director Elena in London.',
      },
      vocab: [
        { en: 'capstone', ipa: '/ˈkæp.stoʊn/', vi: 'bài tổng kết hoàn chỉnh cuối chặng', example: 'You are ready for the Module 3 capstone.', exampleVi: 'Bạn đã sẵn sàng cho bài tổng kết Module 3.' },
      ],
      patterns: [
        { en: 'Kick off / Bottleneck / Oversight / Off the top of my head / Phase two / Handoff', vi: 'Mở họp / Điểm nghẽn / Sơ suất / Không nhớ ngay / Giai đoạn 2 / Bàn giao' },
      ],
      pronunciation: [
        {
          sound: 'capstone /ˈkæp.stoʊn/',
          ipa: '/ˈkæp.stoʊn/',
          tip: { vi: 'Nhấn âm đầu: KAP-stohn.', en: 'Stress the first syllable: KAP-stohn.' },
          example: 'capstone · executive · workaround',
        },
      ],
      audioLines: ['Capstone ready: lead the global project sync with Director Elena.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại tổng hợp với Elena và tự đánh giá theo 3 tiêu chí.', en: 'Complete all 4 capstone turns with Elena and self-check against the rubric.' },
      ],
      voicePromptEn: 'Thanks for joining, Elena. Let us kick off with our status update, blockers, and scope options.',
      voicePromptVi: 'Cảm ơn Elena đã tham gia. Hãy bắt đầu với cập nhật tiến độ, điểm nghẽn và các phương án phạm vi.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn thành Checkpoint 10 & Module 3!', en: 'Congrats on completing Checkpoint 10 & Module 3!' },
      rolePlay: {
        scenario: { vi: 'Bạn đang chủ trì buổi họp tổng kết dự án xuyên múi giờ với Giám đốc Elena tại London.', en: 'You are leading a cross-timezone project sync with Director Elena in London.' },
        partnerName: 'Elena',
        learnerRole: 'Project Lead (Trưởng nhóm dự án)',
        lines: [
          { speaker: 'partner', en: 'Morning from London! Let us hear your quick update—are we on schedule for Friday?', vi: 'Chào buổi sáng từ London! Nghe cập nhật nhanh nào—thứ Sáu có đúng tiến độ không?' },
          { speaker: 'learner', en: 'Thanks for joining, Elena! Let us kick off: backend is ahead of schedule, while legal sign-off is our main bottleneck—we are using mock data as a workaround.', vi: 'Cảm ơn Elena đã tham gia! Hãy bắt đầu nhé: backend đang vượt tiến độ, còn duyệt pháp lý là điểm nghẽn chính—chúng mình đang dùng dữ liệu giả lập làm giải pháp tạm.', hint: { vi: 'Dùng "kick off", "ahead of schedule", "bottleneck", "workaround".', en: 'Open and report status + workaround.' } },
          { speaker: 'partner', en: 'Good workaround. By the way, I heard an outdated slide deck went to the client yesterday—what happened?', vi: 'Giải pháp hay đấy. À, mình nghe nói hôm qua có bộ slide cũ bị gửi nhầm cho khách hàng—chuyện gì thế?' },
          { speaker: 'learner', en: 'I sincerely apologize for that oversight and take full responsibility. I sent the updated deck and put a checklist safeguard in place.', vi: 'Mình chân thành xin lỗi về sự sơ suất đó và nhận hoàn toàn trách nhiệm. Mình đã gửi bộ slide mới và đặt quy trình kiểm tra phòng ngừa rồi.', hint: { vi: 'Dùng "oversight", "take full responsibility", "safeguard in place".', en: 'Own the mistake and state the safeguard.' } },
          { speaker: 'partner', en: 'Appreciate the ownership. Quick Q&A: what is the exact server cost in Singapore, and can we squeeze in custom themes by Friday?', vi: 'Đánh giá cao việc bạn nhận trách nhiệm. Hỏi nhanh nhé: chi phí server chính xác ở Singapore là bao nhiêu, và mình nhét thêm giao diện tùy chỉnh trước thứ Sáu được không?' },
          { speaker: 'learner', en: 'I do not have the Singapore cost off the top of my head, so I will verify and email you today. On custom themes, given our bandwidth, let us move them to phase two so Friday’s launch stays safe.', vi: 'Mình không nhớ chính xác chi phí Singapore ngay lúc này, để mình xác minh và gửi email hôm nay. Về giao diện tùy chỉnh, với quỹ thời gian hiện có, hãy chuyển sang giai đoạn hai để ngày ra mắt thứ Sáu an toàn nhé.', hint: { vi: 'Dùng "off the top of my head", "verify", "bandwidth", "phase two".', en: 'Defer the unknown figure and negotiate scope.' } },
          { speaker: 'partner', en: 'Deal! How should we stay aligned before I log off today?', vi: 'Chốt nhé! Mình giữ đồng bộ thế nào trước khi mình nghỉ hôm nay?' },
          { speaker: 'learner', en: 'Just to lock in what we agreed upon, core launch stays Friday and themes move to phase two. I will post a handoff in our Slack thread before I wrap up my day!', vi: 'Để chốt lại những gì đã thống nhất, phần lõi vẫn ra mắt thứ Sáu còn giao diện chuyển sang giai đoạn hai. Mình sẽ đăng bàn giao vào thread Slack trước khi hết ngày!', hint: { vi: 'Dùng "lock in", "handoff", "thread".', en: 'Lock in the agreement and commit to an async handoff.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w116-c1', label: { vi: 'Điều phối họp, báo cáo tiến độ & điểm nghẽn', en: 'Meeting lead & status clarity' }, description: { vi: 'Dùng "kick off", "bottleneck", "workaround".', en: 'Framed progress and workaround crisply.' }, maxPoints: 5 },
        { id: 'w116-c2', label: { vi: 'Xin lỗi nhận trách nhiệm & ứng biến Q&A', en: 'Accountable recovery & Q&A poise' }, description: { vi: 'Dùng "oversight", "safeguard", "off the top of my head", "verify".', en: 'Owned mistakes and deferred unknown data.' }, maxPoints: 5 },
        { id: 'w116-c3', label: { vi: 'Đàm phán phạm vi & bàn giao xuyên múi giờ', en: 'Scope negotiation & async handoff' }, description: { vi: 'Dùng "bandwidth", "phase two", "lock in", "handoff".', en: 'Negotiated phase two and committed to handoff.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_112_TO_116: LessonDay[] = [
  ...WEEK_112,
  ...WEEK_113,
  ...WEEK_114,
  ...WEEK_115,
  ...WEEK_116,
];
