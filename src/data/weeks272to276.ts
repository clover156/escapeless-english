import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_272 = buildWeekLessons({
  weekNumber: 272,
  level: 'Level B1→B2',
  weekTitleVi: 'Đảo ngữ nhấn mạnh: Never have I…, Not only did…',
  weekTitleEn: 'Inversion for Emphasis',
  days: [
    {
      dayNumber: 1,
      slug: 'negative-adverbs-never-rarely-seldom',
      title: { vi: 'Đảo ngữ với trạng từ phủ định: Never / Rarely / Seldom', en: 'Negative Adverb Inversion: Never, Rarely & Seldom' },
      subtitle: { vi: 'Never have I seen… / Rarely do we get…', en: 'Add dramatic B2 punch to strong reactions and observations' },
      goal: {
        vi: 'Dùng đảo ngữ với "Never, Rarely, Seldom" đứng đầu câu theo trật tự trợ động từ + chủ ngữ + động từ chính.',
        en: 'Invert auxiliary and subject after "Never", "Rarely", and "Seldom" for dramatic emphasis.',
      },
      intro: {
        vi: 'Khi bạn muốn nhấn mạnh một trải nghiệm chưa từng có hoặc rất hiếm gặp, đưa trạng từ phủ định ra đầu câu rồi đảo trợ động từ lên trước chủ ngữ (giống câu hỏi): "Never have I felt so relieved!"',
        en: 'Placing a negative or restrictive adverb first triggers subject-auxiliary inversion: "Never have I seen such a storm!"',
      },
      vocab: [
        { en: 'breathtaking', ipa: '/ˈbreθˌteɪ.kɪŋ/', vi: 'ngoạn mục, nín thở', example: 'Never have I witnessed a sunrise quite as breathtaking as this.', exampleVi: 'Chưa bao giờ tôi chứng kiến bình minh nào ngoạn mục đến thế.' },
        { en: 'hospitality', ipa: '/ˌhɑː.spɪˈtæl.ə.t̬i/', vi: 'lòng hiếu khách', example: 'Seldom have we experienced such genuine hospitality.', exampleVi: 'Hiếm khi nào chúng tôi được đón tiếp nồng hậu chân thành đến vậy.' },
        { en: 'unanimous', ipa: '/juːˈnæn.ə.məs/', vi: 'nhất trí hoàn toàn', example: 'Rarely do committee members reach a unanimous decision so fast.', exampleVi: 'Hiếm khi các thành viên ủy ban đạt được đồng thuận tuyệt đối nhanh như thế.' },
        { en: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm', example: 'Never had she felt more relieved than when the plane landed.', exampleVi: 'Chưa bao giờ cô ấy thấy nhẹ nhõm hơn lúc máy bay hạ cánh.' },
      ],
      patterns: [
        {
          en: 'Never [have I] [seen] [such a calm response] in a crisis.',
          vi: 'Chưa bao giờ [tôi thấy] [một phản ứng bình tĩnh đến vậy] giữa khủng hoảng.',
          note: { vi: 'Với thì hiện tại đơn hoặc quá khứ đơn không có trợ động từ sẵn, mượn "do/does/did": "Rarely did he complain."', en: 'Supply "do/does/did" for simple present or past verbs.' },
        },
        {
          en: 'Seldom [do we get] [a chance] to [speak directly with the founder].',
          vi: 'Hiếm khi [chúng ta có] [cơ hội] [trò chuyện trực tiếp với người sáng lập].',
        },
      ],
      pronunciation: [
        {
          sound: 'NEVER have I · RARELY do we',
          ipa: '/ˈnev.ɚ hæv aɪ · ˈrer.li duː wiː/',
          tip: { vi: 'Nhấn mạnh vào "Never / Rarely / Seldom" ngay đầu câu để tạo cao độ cảm xúc.', en: 'Put strong initial stress on "Never / Rarely / Seldom" to signal emphasis.' },
          example: 'NEVER have I seen · SELDOM do we hear',
        },
      ],
      audioLines: [
        'Never have I seen a team recover from a setback as quickly as ours did this week.',
        'Rarely do we get an entire afternoon with zero meetings to focus on deep work.',
        'Seldom have I tasted coffee as smooth as the one at that tiny corner roastery.',
        'Once you master this rhythm, your storytelling immediately sounds more expressive.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý trọng âm rơi vào trạng từ đầu câu.', en: 'Listen to the 4 lines, noting initial stress on the adverb.' },
        { vi: 'Thu âm 2 câu dùng "Never have I..." và "Rarely do I...".', en: 'Record 2 sentences using "Never have I..." and "Rarely do I...".' },
      ],
      voicePromptEn: 'Never have I witnessed such genuine hospitality from strangers.',
      voicePromptVi: 'Chưa bao giờ tôi chứng kiến lòng hiếu khách chân thành đến vậy từ những người xa lạ.',
      nextDayTeaser: { vi: 'Ngày 2: Đảo ngữ cặp đôi "Not only... but also" & "No sooner... than"!', en: 'Day 2: Correlative inversion—Not only... but also & No sooner... than!' },
    },
    {
      dayNumber: 2,
      slug: 'not-only-and-no-sooner-inversion',
      title: { vi: 'Đảo ngữ cặp: Not only did… & No sooner had…', en: 'Not only… but also & No sooner… than' },
      subtitle: { vi: 'Nhấn mạnh hai ý nối tiếp hoặc hai hành động sát nút nhau', en: 'Link twin achievements or back-to-back events dramatically' },
      goal: {
        vi: 'Dùng "Not only + trợ động từ + S + V, but... also..." và "No sooner had + S + V3 than..." chuẩn xác.',
        en: 'Invert the first clause after "Not only" and "No sooner" while keeping the second clause normal.',
      },
      intro: {
        vi: 'Lưu ý quan trọng: chỉ ĐẢO NGỮ ở vế đầu tiên ngay sau "Not only" hoặc "No sooner", còn vế sau ("but... also..." hoặc "than...") giữ nguyên trật tự bình thường!',
        en: 'Key rule: invert ONLY the first clause right after "Not only" or "No sooner"; keep normal word order after "but" or "than".',
      },
      vocab: [
        { en: 'under budget', ipa: '/ˌʌn.dɚ ˈbʌdʒ.ɪt/', vi: 'dưới mức ngân sách dự kiến', example: 'Not only did they finish early, but they also came in under budget.', exampleVi: 'Họ không những hoàn thành sớm mà còn tiết kiệm dưới mức ngân sách.' },
        { en: 'downpour', ipa: '/ˈdaʊn.pɔːr/', vi: 'trận mưa như trút nước', example: 'No sooner had we stepped inside than a sudden downpour began.', exampleVi: 'Chúng tôi vừa bước vào nhà thì một trận mưa như trút nước bắt đầu.' },
        { en: 'exceed expectations', ipa: '/ɪkˈsiːd ˌek.spekˈteɪ.ʃənz/', vi: 'vượt ngoài mong đợi', example: 'Not only did the workshop exceed expectations, it sparked three new projects.', exampleVi: 'Hội thảo không chỉ vượt mong đợi mà còn khơi nguồn cho ba dự án mới.' },
        { en: 'barely', ipa: '/ˈber.li/', vi: 'vừa mới, hầu như không', example: 'Hardly had the train pulled out when it started snowing.', exampleVi: 'Tàu vừa mới rời ga thì tuyết bắt đầu rơi.' },
      ],
      patterns: [
        {
          en: 'Not only [did the campaign] [boost sales], but [it] also [built customer trust].',
          vi: 'Chiến dịch không những [tăng doanh số], mà còn [xây dựng niềm tin khách hàng].',
        },
        {
          en: 'No sooner [had I closed] [my laptop] than [an urgent call came in].',
          vi: 'Tôi vừa [gập] [máy tính] xong thì [một cuộc gọi khẩn gọi tới].',
          note: { vi: '"No sooner... than" (dùng than), còn "Hardly/Scarcely... when" (dùng when).', en: 'Pair "No sooner" with "than", and "Hardly/Scarcely" with "when".' },
        },
      ],
      pronunciation: [
        {
          sound: 'Not ONLY did · No SOONER had',
          ipa: '/nɑːt ˈoʊn.li dɪd · noʊ ˈsuː.nɚ hæd/',
          tip: { vi: 'Nhấn ONLY và SOONER, đọc lướt nhẹ "did / had" ngay sau đó.', en: 'Stress ONLY and SOONER while keeping "did / had" brisk.' },
          example: 'Not only did she · No sooner had we',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did the product demo go with the Tokyo clients?' },
        { speaker: 'B', text: 'Amazingly well! Not only did they love the interface, but they also asked for a pilot next month.' },
        { speaker: 'A', text: 'No way! Any hiccups at all?' },
        { speaker: 'B', text: 'Just one funny moment—no sooner had I finished the closing slide than the projector bulb flickered out!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen to the dialogue and complete 2 quiz questions.' },
        { vi: 'Tập nói 1 câu dùng "Not only did... but... also...".', en: 'Practice 1 sentence with "Not only did... but... also...".' },
      ],
      voicePromptEn: 'Not only did the team deliver ahead of schedule, but they also came in under budget.',
      voicePromptVi: 'Nhóm không những bàn giao trước tiến độ mà còn chi tiêu dưới mức ngân sách.',
      nextDayTeaser: { vi: 'Ngày 3: Đảo ngữ với "Only after / Only when / Only by"!', en: 'Day 3: Delayed inversion with "Only after / Only when / Only by"!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w272d2-q1',
            question: { vi: 'Khách hàng Tokyo phản ứng thế nào với bản demo?', en: 'How did the Tokyo clients react to the demo?' },
            options: ['They asked to postpone', 'They loved the interface and asked for a pilot', 'They requested a lower price'],
            correctIndex: 1,
            explanation: { vi: 'Họ không những thích giao diện mà còn đề nghị chạy thử nghiệm tháng tới.', en: 'They loved the interface and asked for a pilot next month.' },
          },
          {
            id: 'w272d2-q2',
            question: { vi: 'Sự cố nhỏ xảy ra vào lúc nào?', en: 'When did the projector bulb flicker out?' },
            options: ['Before the demo started', 'Right after Speaker B finished the closing slide', 'During the Q&A'],
            correctIndex: 1,
            explanation: { vi: 'Ngay khi người B vừa kết thúc slide cuối cùng.', en: 'No sooner had Speaker B finished the closing slide than it flickered out.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'only-after-only-when-only-by',
      title: { vi: 'Đảo ngữ trễ: Only after / Only when / Only by…', en: 'Delayed Inversion: Only after, Only when & Only by' },
      subtitle: { vi: 'Đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau, không đảo ở vế đầu!', en: 'Invert the SECOND (main) clause after "Only..." time or method phrases' },
      goal: {
        vi: 'Nắm vững quy tắc "đảo ngữ ở mệnh đề chính" khi mở đầu bằng "Only after...", "Only when...", "Only by + V-ing...".',
        en: 'Master delayed inversion in the main clause following "Only after", "Only when", and "Only by".',
      },
      intro: {
        vi: 'Đây là điểm ngữ pháp phân biệt rõ B1 và B2: khi mở đầu bằng "Only after / Only when / Only by...", mệnh đề phụ giữ nguyên, còn MỆNH ĐỀ CHÍNH phía sau mới đảo trợ động từ lên trước chủ ngữ!',
        en: 'Unlike "Never", "Only after / when / by" keeps the first phrase normal and inverts the MAIN clause that follows!',
      },
      vocab: [
        { en: 'comprehend', ipa: '/ˌkɑːm.prəˈhend/', vi: 'hiểu thấu đáo', example: 'Only after living abroad did I comprehend how much family matters.', exampleVi: 'Chỉ sau khi sống ở nước ngoài tôi mới hiểu thấu gia đình quan trọng nhường nào.' },
        { en: 'persevere', ipa: '/ˌpɝː.səˈvɪr/', vi: 'kiên trì bền bỉ', example: 'Only by persevering through early setbacks can you master a skill.', exampleVi: 'Chỉ bằng cách kiên trì qua những vấp ngã đầu tiên bạn mới làm chủ được kỹ năng.' },
        { en: 'glimpse', ipa: '/ɡlɪmps/', vi: 'nhìn thoáng qua, cảm nhận thoáng qua', example: 'Only when the fog lifted did we glimpse the valley.', exampleVi: 'Chỉ khi sương tan chúng tôi mới thoáng thấy thung lũng.' },
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững', example: 'Only by cutting waste can cities become truly sustainable.', exampleVi: 'Chỉ bằng cách giảm rác thải, các thành phố mới thực sự bền vững được.' },
      ],
      patterns: [
        {
          en: 'Only after [reading the full report] [did I realize] [the scale of the problem].',
          vi: 'Chỉ sau khi [đọc toàn bộ báo cáo] [tôi mới nhận ra] [mức độ của vấn đề].',
        },
        {
          en: 'Only by [practicing daily] [will you build] [real speaking fluency].',
          vi: 'Chỉ bằng cách [luyện tập hằng ngày] [bạn mới xây được] [sự trôi chảy thật sự].',
        },
      ],
      pronunciation: [
        {
          sound: 'Only BY practicing · did I realize',
          ipa: '/ˈoʊn.li baɪ ˈpræk.tɪs.ɪŋ · dɪd aɪ ˈriː.ə.laɪz/',
          tip: { vi: 'Ngắt nhẹ trước phần đảo ngữ "did I / can we / will you" để câu rõ ràng.', en: 'Pause lightly before the inverted main verb ("did I / will you").' },
          example: 'Only when the fog lifted... did we glimpse the valley.',
        },
      ],
      audioLines: [
        'Speaker A: You look much more confident presenting in English these days!',
        'Speaker B: Thanks! Honestly, only after recording myself every week did I spot my pacing habits.',
        'Speaker A: What was the biggest change?',
        'Speaker B: Only by slowing down between ideas could I give listeners time to absorb my point.',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu về bài học cá nhân dùng "Only after..." hoặc "Only by...".', en: 'Speak 1 personal takeaway using "Only after..." or "Only by...".' },
      ],
      voicePromptEn: 'Only by slowing down between ideas could I give listeners time to follow my argument.',
      voicePromptVi: 'Chỉ bằng cách nói chậm lại giữa các ý, tôi mới giúp người nghe có thời gian theo kịp lập luận của mình.',
      nextDayTeaser: { vi: 'Ngày 4: Đảo ngữ với "Little did I know" & "Under no circumstances"!', en: 'Day 4: Dramatic inversion with "Little did I know" & "Under no circumstances"!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w272d3-q1',
            question: { vi: 'Người B nhận ra thói quen nhịp nói của mình khi nào?', en: 'When did Speaker B spot their pacing habits?' },
            options: ['After taking a written test', 'Only after recording themselves every week', 'During a job interview'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "only after recording myself every week did I spot my pacing habits."', en: 'Only after recording themselves every week.' },
          },
          {
            id: 'w272d3-q2',
            question: { vi: 'Thay đổi nào giúp người nghe tiếp thu ý tốt hơn?', en: 'What change helped listeners absorb Speaker B’s points?' },
            options: ['Speaking louder', 'Slowing down between ideas', 'Using shorter slides'],
            correctIndex: 1,
            explanation: { vi: 'Nói chậm lại giữa các ý.', en: 'Slowing down between ideas.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'little-did-know-and-under-no-circumstances',
      title: { vi: 'Biểu cảm & Quy tắc: Little did I know / Under no circumstances', en: 'Storytelling & Rules: Little did… & Under no circumstances' },
      subtitle: { vi: 'Little did we realize… / Under no circumstances should you…', en: 'Build suspense in stories and state strict rules formally' },
      goal: {
        vi: 'Dùng "Little did + S + know/realize..." để tạo kịch tính khi kể chuyện và "Under no circumstances / At no time..." để nhấn mạnh nguyên tắc.',
        en: 'Use "Little did + S + know..." for suspense and "Under no circumstances..." for firm rules.',
      },
      intro: {
        vi: 'Hai mẫu đảo ngữ cực kỳ thông dụng ở B2: "Little did I know..." (Tôi đâu có ngờ rằng...) giúp câu chuyện cuốn hút hẳn lên; còn "Under no circumstances should you..." (Trong bất kỳ hoàn cảnh nào cũng không được...) dùng để nhấn mạnh nguyên tắc an toàn hoặc đạo đức.',
        en: '"Little did I know..." adds cinematic suspense to stories, while "Under no circumstances should..." sets crystal-clear boundaries.',
      },
      vocab: [
        { en: 'under no circumstances', ipa: '/ˌʌn.dɚ noʊ ˈsɝː.kəm.stæn.sɪz/', vi: 'dù trong bất kỳ hoàn cảnh nào cũng không', example: 'Under no circumstances should staff share passwords.', exampleVi: 'Trong bất kỳ hoàn cảnh nào nhân viên cũng không được chia sẻ mật khẩu.' },
        { en: 'unforeseen', ipa: '/ˌʌn.fɔːrˈsiːn/', vi: 'không lường trước được', example: 'Little did we know what unforeseen twists awaited us.', exampleVi: 'Chúng tôi đâu ngờ những bước ngoặt khó lường nào đang chờ phía trước.' },
        { en: 'at no time', ipa: '/æt noʊ taɪm/', vi: 'chưa từng một lúc nào', example: 'At no time was the passengers’ safety at risk.', exampleVi: 'Chưa một lúc nào sự an toàn của hành khách bị đe dọa.' },
        { en: 'confidential', ipa: '/ˌkɑːn.fəˈden.ʃəl/', vi: 'bảo mật, kín', example: 'On no account must confidential files leave the building.', exampleVi: 'Tuyệt đối không được mang tài liệu mật ra khỏi tòa nhà.' },
      ],
      patterns: [
        {
          en: 'Little [did I know] that [a casual coffee chat] [would turn into a job offer].',
          vi: 'Tôi [đâu có ngờ] rằng [một buổi cà phê tình cờ] [lại biến thành lời mời làm việc].',
        },
        {
          en: 'Under no circumstances [should you] [click on unverified links].',
          vi: 'Dù trong bất kỳ hoàn cảnh nào [bạn cũng không nên] [nhấp vào đường dẫn chưa xác thực].',
        },
      ],
      pronunciation: [
        {
          sound: 'Little did I KNOW · Under NO circumstances',
          ipa: '/ˈlɪt̬.əl dɪd aɪ ˈnoʊ · ˈʌn.dɚ ˈnoʊ ˈsɝː.kəm.stæn.sɪz/',
          tip: { vi: 'Nhấn mạnh "NO" trong "Under NO circumstances" để thể hiện mức độ nghiêm túc.', en: 'Stress "NO" in "Under NO circumstances" for firm authority.' },
          example: 'Little did I know · Under no circumstances should you',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Before we onboard the new interns, what’s the top security rule to emphasize?' },
        { speaker: 'B', text: 'Under no circumstances should anyone download client data onto a personal USB drive.' },
        { speaker: 'A', text: 'Got it. Remember last year when someone emailed a draft to the wrong address?' },
        { speaker: 'B', text: 'Yes—little did we know that one tiny typo would trigger a full compliance review!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Đặt 1 câu kể chuyện mở đầu bằng "Little did I know...".', en: 'Create 1 story sentence starting with "Little did I know...".' },
      ],
      voicePromptEn: 'Little did I know that a five-minute chat at the conference would lead to my dream job.',
      voicePromptVi: 'Tôi đâu ngờ một cuộc trò chuyện năm phút tại hội nghị lại dẫn tới công việc mơ ước của mình.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút đầy sức thuyết phục bằng Đảo ngữ!', en: 'Day 5: 2-minute persuasive talk powered by Inversion!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w272d4-q1',
            question: { vi: 'Quy tắc bảo mật hàng đầu cho thực tập sinh là gì?', en: 'What is the top security rule for the new interns?' },
            options: ['Never work remotely', 'Never download client data onto a personal USB drive', 'Change passwords daily'],
            correctIndex: 1,
            explanation: { vi: 'Trong bất kỳ hoàn cảnh nào cũng không được tải dữ liệu khách hàng vào USB cá nhân.', en: 'Under no circumstances should anyone download client data onto a personal USB drive.' },
          },
          {
            id: 'w272d4-q2',
            question: { vi: 'Một lỗi đánh máy nhỏ năm ngoái đã gây ra chuyện gì?', en: 'What did a tiny typo trigger last year?' },
            options: ['A full compliance review', 'A server crash', 'A client cancellation'],
            correctIndex: 0,
            explanation: { vi: 'Nó đã kích hoạt một đợt rà soát tuân thủ toàn diện.', en: 'It triggered a full compliance review.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week272-monologue-memorable-event',
      title: { vi: 'Tổng hợp: Kể lại một cột mốc đáng nhớ bằng Đảo ngữ', en: 'Review: 2-Minute Emphatic Milestone Story' },
      subtitle: { vi: 'Kết hợp Never, Not only, Only after & Little did I know', en: 'Use inversion sparingly for maximum emotional impact' },
      goal: {
        vi: 'Kể lại một trải nghiệm đáng nhớ trong 90–120 giây, đặt 3–4 câu đảo ngữ đúng điểm cao trào.',
        en: 'Deliver a 90–120 second story placing 3–4 inversions at emotional peaks.',
      },
      intro: {
        vi: 'Đảo ngữ giống như gia vị mạnh: dùng quá nhiều sẽ gượng, nhưng đặt đúng 3–4 chỗ cao trào sẽ khiến bài nói B2 của bạn nổi bật vượt trội.',
        en: 'Inversion is like a strong spice—placed at 3–4 peak moments, it elevates your B2 storytelling immediately.',
      },
      vocab: [
        { en: 'daunting', ipa: '/ˈdɔːn.tɪŋ/', vi: 'đáng nản, khiến chùn bước', example: 'Speaking to three hundred people looked daunting at first.', exampleVi: 'Nói trước 300 người ban đầu trông thật đáng ngại.' },
        { en: 'applause', ipa: '/əˈplɔːz/', vi: 'tiếng vỗ tay', example: 'Hearing the warm applause, all my nerves vanished.', exampleVi: 'Nghe tiếng vỗ tay ấm áp, mọi căng thẳng của tôi tan biến.' },
      ],
      patterns: [
        {
          en: 'Little did I know... / Not only did... / Only after... did I realize...',
          vi: 'Tôi đâu ngờ... / Không những... mà còn... / Chỉ sau khi... tôi mới nhận ra...',
        },
      ],
      pronunciation: [
        {
          sound: 'daunting /ˈdɔːn.tɪŋ/ · applause /əˈplɔːz/',
          ipa: '/ˈdɔːn.tɪŋ · əˈplɔːz/',
          tip: { vi: 'Giữ âm /ɔː/ tròn và dài ở cả daunting và applause.', en: 'Hold the open /ɔː/ vowel clearly in both daunting and applause.' },
          example: 'daunting · applause · breathtaking',
        },
      ],
      audioLines: [
        'Two years ago, I signed up to give a five-minute talk at a local design meetup.',
        'Little did I know that nearly three hundred people would register for that evening.',
        'Sitting backstage, never had I felt my heart beat quite so fast.',
        'No sooner had I stepped up to the microphone than the audience gave a warm round of applause.',
        'Not only did I finish my talk without freezing, but two attendees also invited me to collaborate afterward.',
        'Only after that night did I realize that courage grows the moment you start speaking.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, cảm nhận nhịp cao trào ở các câu đảo ngữ.', en: 'Listen twice to feel the emotional peaks carried by inversion.' },
        { vi: 'Tự kể 90 giây về một lần bạn vượt qua nỗi sợ hoặc trải nghiệm khó quên.', en: 'Speak for 90 seconds about overcoming a fear or an unforgettable moment.' },
      ],
      voicePromptEn: 'Only after stepping onto that stage did I realize how supportive the audience really was.',
      voicePromptVi: 'Chỉ sau khi bước lên sân khấu đó, tôi mới nhận ra khán giả thực sự ủng hộ mình đến nhường nào.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill đảo ngữ trong 5 giây!', en: 'Day 6: 5-second Inversion Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week272-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đảo ngữ nhấn mạnh', en: 'Speed Drill: Inversion' },
      subtitle: { vi: 'Đảo trợ động từ chuẩn xác trong 5 giây', en: 'Invert subjects and auxiliaries cleanly within 5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với Never, Not only, No sooner, Only after và Under no circumstances.',
        en: 'Respond rapidly with accurate inversion across all five trigger patterns.',
      },
      intro: {
        vi: 'Chú ý hai bẫy kinh điển khi nói nhanh: (1) quên mượn do/does/did cho động từ thường, (2) đảo nhầm vế đầu thay vì vế chính sau "Only after / Only when".',
        en: 'Watch two classic traps: forgetting "do/does/did" for simple verbs, and inverting the wrong clause after "Only after/when".',
      },
      vocab: [
        { en: 'flip the order', ipa: '/flɪp ði ˈɔːr.dɚ/', vi: 'đảo ngược trật tự', example: 'Flip the auxiliary and subject right after "Never".', exampleVi: 'Đảo trợ động từ và chủ ngữ ngay sau "Never".' },
      ],
      patterns: [
        {
          en: 'Trigger + Auxiliary + Subject + Main Verb',
          vi: 'Từ kích hoạt + Trợ động từ + Chủ ngữ + Động từ chính',
        },
      ],
      pronunciation: [
        {
          sound: 'Never HAVE I · Not only DID · Only after... DID',
          ipa: '/ˈnev.ɚ hæv aɪ · nɑːt ˈoʊn.li dɪd/',
          tip: { vi: 'Nhấn từ kích hoạt, giữ nhịp đều vào trợ động từ.', en: 'Stress the trigger phrase and flow smoothly into the auxiliary.' },
          example: 'Never have I · Not only did · Under no circumstances',
        },
      ],
      audioLines: [
        'Rarely have I met someone so calm under pressure!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill không sai trật tự từ.', en: 'Complete all 5 Speed Drill prompts with accurate word order.' },
      ],
      voicePromptEn: 'Under no circumstances should you share your verification code with anyone.',
      voicePromptVi: 'Trong bất kỳ hoàn cảnh nào bạn cũng không nên chia sẻ mã xác minh cho bất kỳ ai.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phát biểu bế mạc & bảo vệ nguyên tắc nhóm!', en: 'Day 7: Role-play leading a team wrap-up & policy briefing!' },
      speedDrill: [
        {
          id: 'w272-sd1',
          questionEn: 'Invert for emphasis: "I have never seen such a clear presentation."',
          questionVi: 'Đảo ngữ nhấn mạnh: "I have never seen such a clear presentation."',
          responseSeconds: 4,
          modelAnswerEn: 'Never have I seen such a clear presentation.',
          hintVi: 'Bắt đầu bằng "Never have I...".',
        },
        {
          id: 'w272-sd2',
          questionEn: 'Invert: "She not only led the research, she also trained the new hires."',
          questionVi: 'Đảo ngữ: "She not only led the research, she also trained the new hires."',
          responseSeconds: 5,
          modelAnswerEn: 'Not only did she lead the research, but she also trained the new hires.',
          hintVi: 'Mượn "did" + lead.',
        },
        {
          id: 'w272-sd3',
          questionEn: 'Invert: "We had just sat down when the lights went out." (Use No sooner)',
          questionVi: 'Đảo ngữ với "No sooner": "We had just sat down when the lights went out."',
          responseSeconds: 5,
          modelAnswerEn: 'No sooner had we sat down than the lights went out.',
          hintVi: 'No sooner had we... than...',
        },
        {
          id: 'w272-sd4',
          questionEn: 'Invert: "I understood the rule only after trying the exercise twice."',
          questionVi: 'Đảo ngữ: "I understood the rule only after trying the exercise twice."',
          responseSeconds: 5,
          modelAnswerEn: 'Only after trying the exercise twice did I understand the rule.',
          hintVi: 'Đảo ở vế sau: "did I understand".',
        },
        {
          id: 'w272-sd5',
          questionEn: 'State firmly: "You must never leave the lab door unlocked." (Use Under no circumstances)',
          questionVi: 'Nhấn mạnh nguyên tắc với "Under no circumstances": không được để cửa phòng lab không khóa.',
          responseSeconds: 5,
          modelAnswerEn: 'Under no circumstances should you leave the lab door unlocked.',
          hintVi: 'Under no circumstances should you...',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week272-roleplay',
      title: { vi: 'Nhập vai: Tổng kết chiến dịch & Nhấn mạnh nguyên tắc', en: 'Role-Play: Campaign Wrap-Up & Standards' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc điều hành Priya', en: '8-turn debrief with Director Priya' },
      goal: {
        vi: 'Vinh danh thành quả nhóm và nhấn mạnh nguyên tắc vận hành sắp tới bằng các cấu trúc đảo ngữ B2.',
        en: 'Celebrate team wins and reinforce operating standards using natural B2 inversion.',
      },
      intro: {
        vi: 'Chiến dịch cộng đồng vừa kết thúc thành công rực rỡ. Bạn và Giám đốc Priya cùng điểm lại dấu ấn nổi bật và chốt quy tắc chất lượng cho mùa sau.',
        en: 'Your community campaign just wrapped up with record results. Debrief with Director Priya and set clear standards for next season.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'chuẩn mực, cột mốc so sánh', example: 'This event set a new benchmark for our team.', exampleVi: 'Sự kiện này đã đặt ra một chuẩn mực mới cho đội ngũ chúng ta.' },
      ],
      patterns: [
        {
          en: 'Never have I... / Not only did... / Under no circumstances should...',
          vi: 'Chưa bao giờ tôi... / Không những... / Trong bất kỳ hoàn cảnh nào cũng không...',
        },
      ],
      pronunciation: [
        {
          sound: 'Never have we · Not only did · Only by',
          ipa: '/ˈnev.ɚ hæv wiː · nɑːt ˈoʊn.li dɪd · ˈoʊn.li baɪ/',
          tip: { vi: 'Giữ ngữ điệu truyền cảm hứng ở phần khen ngợi và dứt khoát ở phần nguyên tắc.', en: 'Sound inspiring when praising wins and decisive when stating rules.' },
          example: 'Never have we · Not only did · Under no circumstances',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What a week! Honestly, never have I seen our volunteers pull together so smoothly.' },
        { speaker: 'B', text: 'I couldn’t agree more—not only did we double attendance, but we also stayed under budget.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Priya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Priya and self-rate.' },
      ],
      voicePromptEn: 'Never have I seen our team collaborate so smoothly, and not only did we hit our target, we exceeded it.',
      voicePromptVi: 'Chưa bao giờ tôi thấy nhóm mình phối hợp nhịp nhàng đến vậy, và chúng ta không những đạt mục tiêu mà còn vượt xa.',
      nextDayTeaser: { vi: 'Tuần 273: Should have vs. Needn’t have (Tiếc nuối & Không cần thiết)!', en: 'Week 273: Nuanced Modals—Should Have vs. Needn’t Have!' },
      rolePlay: {
        scenario: { vi: 'Tổng kết chiến dịch thành công và thống nhất quy tắc bảo mật dữ liệu cùng Giám đốc Priya.', en: 'Campaign debrief and quality standards check-in with Director Priya.' },
        partnerName: 'Priya',
        learnerRole: 'Trưởng dự án cộng đồng (Community Lead)',
        lines: [
          { speaker: 'partner', en: 'Congrats on wrapping up the green-city campaign! How are you feeling now that the dust has settled?', vi: 'Chúc mừng bạn đã khép lại chiến dịch thành phố xanh! Giờ mọi thứ lắng xuống rồi bạn thấy thế nào?' },
          { speaker: 'learner', en: 'Honestly, Priya, never have I felt prouder of this team—everyone stepped up when it counted.', vi: 'Thật lòng là Priya ạ, chưa bao giờ tôi thấy tự hào về nhóm mình hơn lúc này—ai cũng xông xáo đúng lúc cần.', hint: { vi: 'Dùng "Never have I...".', en: 'Use "Never have I...".' } },
          { speaker: 'partner', en: 'The numbers look incredible too. Did we stay within the sponsor budget?', vi: 'Số liệu cũng ấn tượng lắm. Mình có giữ đúng ngân sách tài trợ không?' },
          { speaker: 'learner', en: 'Yes! Not only did we finish under budget, but we also signed up forty new partner cafés.', vi: 'Có ạ! Nhóm không những chi tiêu dưới ngân sách mà còn kết nối thêm được 40 quán cà phê đối tác mới.', hint: { vi: 'Dùng "Not only did we..., but we also...".', en: 'Use "Not only did we..., but we also...".' } },
          { speaker: 'partner', en: 'What was the biggest lesson for you personally from running this?', vi: 'Bài học lớn nhất với cá nhân bạn khi điều phối chiến dịch này là gì?' },
          { speaker: 'learner', en: 'Only after delegating the logistics to local captains did I realize how fast we could scale.', vi: 'Chỉ sau khi giao khâu hậu cần cho các trưởng nhóm địa phương, tôi mới nhận ra mình có thể mở rộng nhanh đến thế.', hint: { vi: 'Dùng đảo ngữ trễ "Only after... did I realize...".', en: 'Use delayed inversion "Only after... did I realize...".' } },
          { speaker: 'partner', en: 'Great insight. For next quarter’s sign-up forms, any strict rule we should keep in mind?', vi: 'Nhận xét hay đấy. Với biểu mẫu đăng ký quý tới, có nguyên tắc chặt chẽ nào cần nhớ không?' },
          { speaker: 'learner', en: 'Definitely: under no circumstances should volunteer phone numbers be stored in unencrypted sheets.', vi: 'Chắc chắn rồi: dù trong bất kỳ hoàn cảnh nào cũng không được lưu số điện thoại tình nguyện viên trong bảng tính chưa mã hóa.', hint: { vi: 'Dùng "Under no circumstances should...".', en: 'Use "Under no circumstances should...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w272-c1', label: { vi: 'Đảo ngữ chính xác ở cả 4 mẫu trọng tâm', en: 'Accurate inversion across 4 core patterns' }, description: { vi: 'Dùng đúng Never, Not only, Only after và Under no circumstances.', en: 'Applied all four inversion structures without word-order slips.' }, maxPoints: 5 },
        { id: 'w272-c2', label: { vi: 'Phân biệt đúng vị trí đảo (vế đầu vs. vế chính)', en: 'Inverted the right clause' }, description: { vi: 'Đảo vế sau ở "Only after..." và đảo vế đầu ở "Not only...".', en: 'Correctly inverted main clause after "Only after" and first clause after "Not only".' }, maxPoints: 5 },
        { id: 'w272-c3', label: { vi: 'Nhấn trọng âm biểu cảm & dứt khoát', en: 'Expressive & authoritative stress' }, description: { vi: 'Nhấn rõ từ kích hoạt đầu câu, ngữ điệu tự nhiên.', en: 'Strong initial stress on negative/restrictive triggers.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_273 = buildWeekLessons({
  weekNumber: 273,
  level: 'Level B1→B2',
  weekTitleVi: 'Diễn đạt tiếc nuối & Không cần thiết trong quá khứ',
  weekTitleEn: 'Nuanced Modals: Should Have vs. Needn’t Have',
  days: [
    {
      dayNumber: 1,
      slug: 'should-have-and-shouldnt-have',
      title: { vi: 'Tiếc nuối & Phê bình nhẹ: should have / shouldn’t have', en: 'Regret & Gentle Criticism: should have' },
      subtitle: { vi: 'Đáng lẽ nên làm (nhưng đã không làm) / Đáng lẽ không nên làm', en: 'Express hindsight regret or constructive feedback about past choices' },
      goal: {
        vi: 'Dùng "should have + V3" và "shouldn’t have + V3" để diễn đạt sự hối tiếc hoặc góp ý mang tính xây dựng.',
        en: 'Use "should have + V3" and "shouldn’t have + V3" for hindsight regret and constructive critique.',
      },
      intro: {
        vi: 'Trong tiếng Việt ta hay nói "Đáng lẽ tôi nên..." hoặc "Đáng lẽ bạn không nên...". Tiếng Anh B2 diễn đạt sắc thái này bằng "should have + V3" và "shouldn’t have + V3" (hoặc "ought to have + V3" khi trang trọng hơn).',
        en: '"Should have + V3" means you wish a past action had happened; "shouldn’t have + V3" means a past action was a mistake.',
      },
      vocab: [
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần hai', example: 'I should have double-checked the attachment before hitting send.', exampleVi: 'Đáng lẽ tôi nên kiểm tra lại tệp đính kèm trước khi bấm gửi.' },
        { en: 'rash', ipa: '/ræʃ/', vi: 'vội vàng, hấp tấp', example: 'We shouldn’t have made such a rash decision without data.', exampleVi: 'Đáng lẽ chúng ta không nên ra quyết định vội vàng như vậy khi chưa có dữ liệu.' },
        { en: 'ought to have', ipa: '/ˈɔːt təv/', vi: 'đáng lẽ phải (trang trọng hơn should have)', example: 'The vendor ought to have notified us of the delay.', exampleVi: 'Đáng lẽ nhà cung cấp phải thông báo cho chúng tôi về sự chậm trễ.' },
        { en: 'preventable', ipa: '/prɪˈven.t̬ə.bəl/', vi: 'có thể phòng tránh được', example: 'Looking back, the mix-up was completely preventable.', exampleVi: 'Nhìn lại thì sự nhầm lẫn đó hoàn toàn có thể phòng tránh được.' },
      ],
      patterns: [
        {
          en: 'I [should have] [saved a backup] before [updating the system].',
          vi: 'Đáng lẽ tôi [nên] [lưu bản sao lưu] trước khi [cập nhật hệ thống].',
        },
        {
          en: 'You [shouldn’t have] [rushed into signing] without [reading the fine print].',
          vi: 'Đáng lẽ bạn [không nên] [vội ký] mà chưa [đọc kỹ điều khoản nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'should have /ˈʃʊd.əv/ · shouldn’t have /ˈʃʊd.ən.təv/',
          ipa: '/ˈʃʊd.əv · ˈʃʊd.ən.təv/',
          tip: { vi: 'Đọc lướt "have" thành /əv/, tuyệt đối không viết hay đọc thành "should of" trong văn viết.', en: 'Say /ˈʃʊd.əv/ smoothly in speech, while always writing "should have".' },
          example: 'should’ve checked · shouldn’t’ve rushed',
        },
      ],
      audioLines: [
        'We really should have booked the train tickets earlier—the morning seats are sold out.',
        'I also shouldn’t have packed two heavy coats when the forecast is sunny.',
        'Honestly, the hotel ought to have mentioned the roadwork outside their entrance.',
        'Oh well, next time we’ll double-check everything a week in advance.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý cách nối "should’ve / shouldn’t’ve".', en: 'Listen to the 4 lines, noting "should’ve / shouldn’t’ve" linking.' },
        { vi: 'Thu âm 2 câu nói về một việc nhỏ bạn ước mình đã làm khác đi tuần này.', en: 'Record 2 sentences about something you wish you had done differently this week.' },
      ],
      voicePromptEn: 'I should have double-checked the train schedule instead of rushing to the station.',
      voicePromptVi: 'Đáng lẽ tôi nên kiểm tra lại lịch tàu thay vì vội vàng chạy ra ga.',
      nextDayTeaser: { vi: 'Ngày 2: Phân biệt "didn’t need to" vs. "needn’t have + V3"!', en: 'Day 2: Crucial B2 contrast—didn’t need to vs. needn’t have!' },
    },
    {
      dayNumber: 2,
      slug: 'neednt-have-vs-didnt-need-to',
      title: { vi: 'Sắc thái tinh tế: needn’t have vs. didn’t need to', en: 'Needn’t have done vs. Didn’t need to do' },
      subtitle: { vi: 'Đã làm rồi mới biết thừa vs. Biết trước không cần nên đã không làm', en: 'Distinguish wasted past effort from avoided unnecessary effort' },
      goal: {
        vi: 'Phân biệt chính xác "needn’t have + V3" (đã làm nhưng hóa ra thừa) và "didn’t need to + V" (không cần nên đã không làm).',
        en: 'Contrast "needn’t have + V3" (done unnecessarily) with "didn’t need to + V" (not necessary, usually not done).',
      },
      intro: {
        vi: 'Đây là cặp cấu trúc rất hay kiểm tra ở trình độ B2: "I needn’t have brought an umbrella" = Tôi đã mang ô theo, nhưng rồi trời nắng cả ngày (tốn công!). Còn "I didn’t need to bring an umbrella" = Tôi biết trời nắng nên đã không mang.',
        en: '"Needn’t have + V3" means you DID it, and it turned out unnecessary. "Didn’t need to + V" means it wasn’t necessary, so you skipped it.',
      },
      vocab: [
        { en: 'in vain', ipa: '/ɪn veɪn/', vi: 'uổng công, vô ích', example: 'We needn’t have worried—our effort wasn’t in vain after all.', exampleVi: 'Chúng ta đã chẳng cần phải lo—nỗ lực của mình rút cuộc không hề uổng phí.' },
        { en: 'redundant', ipa: '/rɪˈdʌn.dənt/', vi: 'dư thừa, không cần thiết', example: 'She printed twenty copies, which turned out to be redundant.', exampleVi: 'Cô ấy in 20 bản, hóa ra lại dư thừa.' },
        { en: 'spare oneself', ipa: '/sper wʌnˈself/', vi: 'tránh cho bản thân (sự phiền toái)', example: 'Since the meeting went online, I didn’t need to commute.', exampleVi: 'Vì cuộc họp chuyển sang trực tuyến, tôi đã không cần phải đi lại.' },
        { en: 'overprepare', ipa: '/ˌoʊ.vɚ.prɪˈper/', vi: 'chuẩn bị quá mức cần thiết', example: 'I needn’t have overprepared; it was just a casual coffee chat.', exampleVi: 'Tôi đã chẳng cần chuẩn bị kỹ quá mức thế; đó chỉ là buổi cà phê trò chuyện nhẹ nhàng.' },
      ],
      patterns: [
        {
          en: 'You [needn’t have] [bought] [extra snacks]—[the host already catered lunch].',
          vi: 'Bạn [đã chẳng cần phải] [mua] [thêm đồ ăn vặt đâu]—[chủ nhà đã đặt sẵn bữa trưa rồi].',
        },
        {
          en: 'Because [the fee was waived], [we didn’t need to] [submit a receipt].',
          vi: 'Vì [phí đã được miễn], [chúng tôi đã không cần] [nộp hóa đơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'needn’t have /ˈniː.dən.təv/',
          ipa: '/ˈniː.dən.təv/',
          tip: { vi: 'Nhấn NEED, nuốt nhẹ âm giữa và nối vào /əv/: NEE-đờn-tờv.', en: 'Stress NEED and link smoothly into /əv/: NEE-duhn-tuv.' },
          example: 'needn’t have worried · needn’t have printed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I stayed up until midnight translating the entire brochure into French.' },
        { speaker: 'B', text: 'Oh no—you needn’t have done that! The client’s Paris office already sent us an approved French version yesterday.' },
        { speaker: 'A', text: 'Seriously? Well, at least I didn’t need to format the layout—they only asked for plain text.' },
        { speaker: 'B', text: 'True, and your glossary will still be useful for future updates.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz phân biệt.', en: 'Listen and answer the 2 distinction quiz items.' },
        { vi: 'Nói 1 câu dùng "needn’t have" về lần bạn mang thừa đồ hoặc lo thừa.', en: 'Say 1 "needn’t have" sentence about a time you worried or packed unnecessarily.' },
      ],
      voicePromptEn: 'We needn’t have brought heavy jackets because the conference hall was surprisingly warm.',
      voicePromptVi: 'Chúng ta đã chẳng cần mang áo khoác dày vì hội trường hóa ra lại ấm đến bất ngờ.',
      nextDayTeaser: { vi: 'Ngày 3: "Could have + V3" (Khả năng bỏ lỡ) & "Would have + V3"!', en: 'Day 3: Missed possibilities with "could have" & "would have"!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w273d2-q1',
            question: { vi: 'Vì sao người A không cần phải dịch cuốn brochure sang tiếng Pháp?', en: 'Why did Speaker A needn’t have translated the brochure?' },
            options: ['The client canceled the project', 'The Paris office already sent an approved French version', 'The brochure was only in English'],
            correctIndex: 1,
            explanation: { vi: 'Văn phòng Paris đã gửi sẵn bản tiếng Pháp được duyệt từ hôm qua.', en: 'The Paris office had already sent an approved French version.' },
          },
          {
            id: 'w273d2-q2',
            question: { vi: 'Người A đã KHÔNG làm việc gì vì không cần thiết?', en: 'What did Speaker A NOT have to do?' },
            options: ['Translate the text', 'Format the layout', 'Reply to the client'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I didn’t need to format the layout."', en: 'Speaker A didn’t need to format the layout.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'could-have-and-would-have-nuance',
      title: { vi: 'Khả năng bỏ lỡ & Thiện chí: could have / would have', en: 'Missed Chances & Willingness: could have / would have' },
      subtitle: { vi: 'You could have told me! / I would have helped if…', en: 'Express gentle frustration, missed chances, or past willingness' },
      goal: {
        vi: 'Dùng "could have + V3" để chỉ khả năng đã có nhưng không thực hiện (hoặc trách nhẹ) và "would have + V3" để bày tỏ thiện chí trong quá khứ.',
        en: 'Use "could have + V3" for unfulfilled possibilities or mild reproach, and "would have + V3" for past willingness.',
      },
      intro: {
        vi: 'Ngoài nghĩa suy đoán (Tuần 268), "could have + V3" còn dùng để nói "đáng lẽ bạn có thể làm vậy mà!" (You could have texted me!) hoặc "chút nữa thì..." (I could have missed the flight!).',
        en: 'Beyond deduction, "could have + V3" expresses unfulfilled options ("We could have taken the ferry") or mild reproach ("You could have called!").',
      },
      vocab: [
        { en: 'narrowly', ipa: '/ˈner.oʊ.li/', vi: 'suýt chút nữa, trong gang tấc', example: 'We narrowly avoided a collision—that could have been serious.', exampleVi: 'Chúng tôi suýt chút nữa thì va chạm—chuyện đó có thể đã rất nghiêm trọng.' },
        { en: 'gladly', ipa: '/ˈɡlæd.li/', vi: 'vui lòng, sẵn lòng', example: 'I would have gladly given you a ride if you’d asked.', exampleVi: 'Tôi đã rất sẵn lòng chở bạn nếu bạn hỏi.' },
        { en: 'reproach', ipa: '/rɪˈproʊtʃ/', vi: 'lời trách nhẹ', example: 'There was a hint of reproach in her voice: "You could have told me."', exampleVi: 'Có chút trách nhẹ trong giọng cô ấy: "Đáng lẽ bạn có thể báo tôi một tiếng."' },
        { en: 'dodge', ipa: '/dɑːdʒ/', vi: 'né được, tránh được', example: 'We really dodged a bullet by leaving ten minutes early.', exampleVi: 'Chúng ta thực sự thoát nạn trong gang tấc nhờ rời đi sớm 10 phút.' },
      ],
      patterns: [
        {
          en: 'You [could have] [given me a quick call]—[I was right around the corner]!',
          vi: 'Đáng lẽ bạn [có thể] [gọi cho tôi một tiếng]—[tôi đang ở ngay góc phố mà]!',
        },
        {
          en: 'I [would have] [stayed to help], but [I had to catch the last train].',
          vi: 'Tôi [đã] [ở lại phụ rồi], nhưng [tôi phải bắt chuyến tàu cuối].',
        },
      ],
      pronunciation: [
        {
          sound: 'COULD have /ˈkʊd.əv/ · WOULD have /ˈwʊd.əv/',
          ipa: '/ˈkʊd.əv · ˈwʊd.əv/',
          tip: { vi: 'Khi trách nhẹ, nhấn mạnh vào "COULD": "You COULD have told me!"', en: 'Stress "COULD" when expressing mild frustration: "You COULD have told me!"' },
          example: 'You COULD have texted · I WOULD have helped',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Sorry I’m late—I carried these three heavy boxes up the stairs by myself.' },
        { speaker: 'B', text: 'Oh! You could have texted me from the lobby—I would have come right down to help.' },
        { speaker: 'A', text: 'I didn’t want to pull you away from your call. Plus, I could have waited for the service elevator, I guess.' },
        { speaker: 'B', text: 'Next time, definitely message me. You needn’t have strained your back!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and complete the 2 quiz questions.' },
        { vi: 'Tập nói câu bày tỏ thiện chí: "I would have helped if...".', en: 'Practice expressing past willingness with "I would have helped if...".' },
      ],
      voicePromptEn: 'You could have texted me from the lobby; I would have gladly come down to help.',
      voicePromptVi: 'Đáng lẽ bạn có thể nhắn tôi từ sảnh; tôi đã rất sẵn lòng xuống giúp ngay.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh trọn bộ các modal quá khứ trong ngữ cảnh thực tế!', en: 'Day 4: Comparing all past modals in real-life scenarios!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w273d3-q1',
            question: { vi: 'Người B nói người A đáng lẽ có thể làm gì từ sảnh?', en: 'What does Speaker B say Speaker A could have done from the lobby?' },
            options: ['Taken a cab', 'Texted Speaker B for help', 'Left the boxes downstairs'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "You could have texted me from the lobby."', en: 'Speaker A could have texted Speaker B from the lobby.' },
          },
          {
            id: 'w273d3-q2',
            question: { vi: 'Vì sao người A không nhắn tin?', en: 'Why didn’t Speaker A text?' },
            options: ['Their phone battery died', 'They didn’t want to interrupt Speaker B’s call', 'They forgot the room number'],
            correctIndex: 1,
            explanation: { vi: 'Người A không muốn làm gián đoạn cuộc gọi của người B.', en: 'Speaker A didn’t want to pull Speaker B away from their call.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'choosing-the-right-past-modal',
      title: { vi: 'Chọn đúng sắc thái: Tiếc nuối, Thừa thãi hay Suy đoán?', en: 'Choosing the Exact Past Modal Nuance' },
      subtitle: { vi: 'should have vs. needn’t have vs. must have vs. could have', en: 'Avoid mixing up regret, wasted effort, and deduction' },
      goal: {
        vi: 'Phân biệt rạch ròi giữa ý nghĩa tiếc nuối (should have), làm thừa (needn’t have) và suy đoán (must have) trong cùng một đoạn hội thoại.',
        en: 'Distinguish regret, unnecessary action, and deduction accurately within one conversation.',
      },
      intro: {
        vi: 'Người học B2 hay nhầm "must have" (chắc hẳn đã) với "should have" (đáng lẽ nên), hoặc dùng "didn’t need to" khi thực tế là đã làm rồi ("needn’t have"). Hôm nay ta chốt chắc sự khác biệt này!',
        en: 'Today we lock in the exact contrast: deduction (must have), regret (should have), and wasted effort (needn’t have).',
      },
      vocab: [
        { en: 'hindsight bias', ipa: '/ˈhaɪnd.saɪt ˈbaɪ.əs/', vi: 'thiên kiến nhìn lại (nghĩ mọi thứ vốn dễ đoán)', example: 'Be careful of hindsight bias when judging past choices.', exampleVi: 'Hãy cẩn thận với thiên kiến nhìn lại khi đánh giá các lựa chọn đã qua.' },
        { en: 'uncalled-for', ipa: '/ˌʌnˈkɔːld.fɔːr/', vi: 'không cần thiết, quá đáng', example: 'That sharp comment was completely uncalled-for.', exampleVi: 'Lời bình luận gay gắt đó hoàn toàn không cần thiết.' },
        { en: 'reassure', ipa: '/ˌriː.əˈʃʊr/', vi: 'trấn an', example: 'He reassured us that we needn’t have stressed over the typo.', exampleVi: 'Anh ấy trấn an rằng chúng tôi đã chẳng cần phải căng thẳng vì lỗi đánh máy.' },
        { en: 'take responsibility', ipa: '/teɪk rɪˌspɑːn.səˈbɪl.ə.t̬i/', vi: 'nhận trách nhiệm', example: 'We should have taken responsibility sooner.', exampleVi: 'Đáng lẽ chúng ta nên nhận trách nhiệm sớm hơn.' },
      ],
      patterns: [
        {
          en: 'We [should have] [checked earlier], though we [needn’t have] [rewritten the whole section].',
          vi: 'Đáng lẽ chúng ta [nên] [kiểm tra sớm hơn], dù thực ra [đã chẳng cần phải] [viết lại cả mục đó].',
        },
      ],
      pronunciation: [
        {
          sound: 'reassure /ˌriː.əˈʃʊr/ · hindsight /ˈhaɪnd.saɪt/',
          ipa: '/ˌriː.əˈʃʊr · ˈhaɪnd.saɪt/',
          tip: { vi: 'Nhấn SURE trong reassure: ri-ờ-SHUR.', en: 'Stress SURE in reassure: ree-uh-SHUR.' },
          example: 'reassure · uncalled-for · hindsight bias',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I’m still annoyed with myself—I should have left twenty minutes earlier for the interview.' },
        { speaker: 'B', text: 'Hey, you made it on time! And you needn’t have worn a full suit—the whole team was in smart casual.' },
        { speaker: 'A', text: 'True, though the interviewer seemed rushed. She must have had a tough morning.' },
        { speaker: 'B', text: 'Probably. Either way, you could have asked for a glass of water to catch your breath.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz nhận diện sắc thái.', en: 'Listen and complete the 2 nuance quiz items.' },
        { vi: 'Đặt 1 câu ghép có cả "should have" và "needn’t have".', en: 'Create 1 sentence combining "should have" and "needn’t have".' },
      ],
      voicePromptEn: 'I should have left earlier for the interview, though I needn’t have stressed about the dress code.',
      voicePromptVi: 'Đáng lẽ tôi nên đi phỏng vấn sớm hơn, dù thực ra tôi đã chẳng cần căng thẳng về trang phục.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút rút kinh nghiệm sau một sự kiện!', en: 'Day 5: 2-minute lessons-learned reflection!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w273d4-q1',
            question: { vi: 'Điều gì hóa ra không cần thiết trong buổi phỏng vấn?', en: 'What turned out to be unnecessary at the interview?' },
            options: ['Arriving on time', 'Wearing a full suit', 'Preparing answers'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "you needn’t have worn a full suit—the whole team was in smart casual."', en: 'Wearing a full suit was unnecessary because the team wore smart casual.' },
          },
          {
            id: 'w273d4-q2',
            question: { vi: 'Người A suy đoán gì về người phỏng vấn?', en: 'What does Speaker A deduce about the interviewer?' },
            options: ['She didn’t like the resume', 'She must have had a tough morning', 'She wanted to leave early'],
            correctIndex: 1,
            explanation: { vi: 'Người A suy đoán: "She must have had a tough morning."', en: 'Speaker A deduces she must have had a tough morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week273-monologue-lessons-learned',
      title: { vi: 'Tổng hợp: Chia sẻ bài học kinh nghiệm trong 2 phút', en: 'Review: 2-Minute Lessons-Learned Reflection' },
      subtitle: { vi: 'Kết hợp should have, needn’t have, didn’t need to & could have', en: 'Reflect honestly on what worked, what failed, and what was overkill' },
      goal: {
        vi: 'Trình bày bài chiêm nghiệm 90–120 giây cân bằng giữa điều đáng lẽ nên làm và điều đã lo thừa.',
        en: 'Deliver a 90–120 second reflection balancing regrets, missed options, and unnecessary worries.',
      },
      intro: {
        vi: 'Khi tổng kết một chuyến đi, kỳ thi hay dự án, người nói B2 biết cách tự đánh giá vừa khiêm tốn vừa sáng suốt bằng bộ động từ khiếm khuyết quá khứ.',
        en: 'A thoughtful B2 reflection balances what you should have done differently with what you needn’t have stressed about.',
      },
      vocab: [
        { en: 'overkill', ipa: '/ˈoʊ.vɚ.kɪl/', vi: 'làm quá mức cần thiết', example: 'Printing fifty handouts for ten guests was total overkill.', exampleVi: 'In 50 bản tài liệu cho 10 khách thực sự là làm quá mức cần thiết.' },
        { en: 'silver lining', ipa: '/ˌsɪl.vɚ ˈlaɪ.nɪŋ/', vi: 'điểm tích cực trong tình huống khó khăn', example: 'The silver lining was learning what really matters.', exampleVi: 'Điểm tích cực là học được điều gì thực sự quan trọng.' },
      ],
      patterns: [
        {
          en: 'Looking back, I [should have]... / On the other hand, I [needn’t have]...',
          vi: 'Nhìn lại thì đáng lẽ tôi [nên]... / Mặt khác, tôi [đã chẳng cần phải]...',
        },
      ],
      pronunciation: [
        {
          sound: 'overkill · silver lining',
          ipa: '/ˈoʊ.vɚ.kɪl · ˌsɪl.vɚ ˈlaɪ.nɪŋ/',
          tip: { vi: 'Nhấn âm đầu OVER và LINING.', en: 'Stress OVER in overkill and LIN in lining.' },
          example: 'overkill · silver lining · needn’t have',
        },
      ],
      audioLines: [
        'Organizing my first community workshop taught me a lot about preparation.',
        'Looking back, I should have sent a reminder email the evening before so everyone knew the entrance.',
        'I also could have asked a friend to help greet guests at the door.',
        'On the other hand, I needn’t have spent three hours designing fancy name tags—people just wrote their names on stickers!',
        'Fortunately, the venue provided extra chairs, so we didn’t need to rent any.',
        'Overall, it was a great silver lining: less stress, more connection next time.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, để ý sự cân bằng giữa "should have" và "needn’t have".', en: 'Listen twice to note the balance between regret and wasted effort.' },
        { vi: 'Tự nói 90 giây tổng kết một sự kiện hoặc kỳ thi bạn từng trải qua.', en: 'Speak for 90 seconds reflecting on an event or exam you experienced.' },
      ],
      voicePromptEn: 'Looking back, I should have sent a reminder earlier, though I needn’t have worried about fancy handouts.',
      voicePromptVi: 'Nhìn lại thì đáng lẽ tôi nên gửi thư nhắc sớm hơn, dù tôi đã chẳng cần lo về tài liệu cầu kỳ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chọn nhanh sắc thái modal quá khứ!', en: 'Day 6: Speed Drill—nuanced past modals in 5 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week273-speed-drill',
      title: { vi: 'Phản xạ nhanh: Should Have vs. Needn’t Have', en: 'Speed Drill: Nuanced Past Modals' },
      subtitle: { vi: 'Phản ứng chính xác trong 5 giây theo từng tình huống', en: 'Pick the exact past modal nuance within 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh giữa should have, shouldn’t have, needn’t have, didn’t need to và could have.',
        en: 'Respond rapidly with should have, shouldn’t have, needn’t have, didn’t need to, or could have.',
      },
      intro: {
        vi: 'Đọc kỹ tình huống xem hành động đó: (a) đã không làm và thấy tiếc, (b) đã làm và hóa ra thừa, hay (c) không cần nên đã bỏ qua.',
        en: 'Check whether the action was (a) a missed good choice, (b) done unnecessarily, or (c) skipped because unnecessary.',
      },
      vocab: [
        { en: 'spare effort', ipa: '/sper ˈef.ɚt/', vi: 'đỡ tốn công sức', example: 'A quick call would have spared you the trip.', exampleVi: 'Một cuộc gọi nhanh đã giúp bạn đỡ tốn công đi lại rồi.' },
      ],
      patterns: [
        {
          en: 'should have + V3 / needn’t have + V3 / didn’t need to + V',
          vi: 'đáng lẽ nên / đã chẳng cần làm (nhưng làm rồi) / không cần nên thôi',
        },
      ],
      pronunciation: [
        {
          sound: 'should’ve · needn’t’ve · didn’t need to',
          ipa: '/ˈʃʊd.əv · ˈniː.dən.təv · ˈdɪd.ənt niːd tə/',
          tip: { vi: 'Phát âm rõ phần phủ định "shouldn’t / needn’t / didn’t".', en: 'Keep negative contractions crisp and unmistakable.' },
          example: 'should’ve brought · needn’t’ve worried · didn’t need to pay',
        },
      ],
      audioLines: [
        'I needn’t have cooked dinner—everyone ordered pizza on the way home!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng sắc thái.', en: 'Complete all 5 Speed Drill items with the exact nuance.' },
      ],
      voicePromptEn: 'You needn’t have bought dessert because Mom already baked a cake.',
      voicePromptVi: 'Bạn đã chẳng cần mua đồ tráng miệng đâu vì mẹ đã nướng sẵn một chiếc bánh rồi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện sau chuyến đi hoặc sự kiện!', en: 'Day 7: Role-play a candid post-event catch-up!' },
      speedDrill: [
        {
          id: 'w273-sd1',
          questionEn: 'You forgot to charge your phone, and it died mid-trip. Express regret.',
          questionVi: 'Bạn quên sạc điện thoại và nó sập nguồn giữa chuyến đi. Hãy bày tỏ tiếc nuối.',
          responseSeconds: 4,
          modelAnswerEn: 'I should have charged my phone before leaving home.',
          hintVi: 'Dùng "I should have + V3".',
        },
        {
          id: 'w273-sd2',
          questionEn: 'You carried a heavy tripod all day, but the museum banned tripods. (Wasted effort)',
          questionVi: 'Bạn vác chân máy ảnh nặng cả ngày, nhưng bảo tàng cấm dùng chân máy.',
          responseSeconds: 5,
          modelAnswerEn: 'I needn’t have carried that heavy tripod all day.',
          hintVi: 'Đã làm rồi nhưng thừa → "needn’t have + V3".',
        },
        {
          id: 'w273-sd3',
          questionEn: 'Entry was free on Sundays, so you didn’t buy a ticket.',
          questionVi: 'Chủ Nhật miễn phí vé vào cửa, nên bạn đã không mua vé.',
          responseSeconds: 5,
          modelAnswerEn: 'Entry was free, so I didn’t need to buy a ticket.',
          hintVi: 'Không cần và đã không làm → "didn’t need to + V".',
        },
        {
          id: 'w273-sd4',
          questionEn: 'Your friend waited in the rain for 20 minutes without calling you, even though you live nearby.',
          questionVi: 'Bạn của bạn đứng đợi dưới mưa 20 phút mà không gọi cho bạn, dù nhà bạn ở ngay gần.',
          responseSeconds: 5,
          modelAnswerEn: 'You could have called me—I would have brought you an umbrella!',
          hintVi: 'Dùng "You could have...".',
        },
        {
          id: 'w273-sd5',
          questionEn: 'You ate spicy street food right before a three-hour flight and got a stomachache.',
          questionVi: 'Bạn ăn đồ cay ngay trước chuyến bay 3 tiếng và bị đau bụng.',
          responseSeconds: 4,
          modelAnswerEn: 'I shouldn’t have eaten spicy food right before the flight.',
          hintVi: 'Dùng "I shouldn’t have + V3".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week273-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện rút kinh nghiệm sau chuyến dã ngoại', en: 'Role-Play: Post-Trip Catch-Up & Hindsight' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn thân Ethan', en: '8-turn catch-up with close friend Ethan' },
      goal: {
        vi: 'Thảo luận thoải mái về những điều nên làm, không nên làm và những thứ đã chuẩn bị thừa trong chuyến đi.',
        en: 'Discuss trip regrets, missed options, and unnecessary prep naturally with a friend.',
      },
      intro: {
        vi: 'Bạn và Ethan vừa trở về sau chuyến cắm trại cuối tuần. Hãy cùng nhau ôn lại những chuyện hài hước: mang thừa đồ, quên thứ cần thiết, và bài học cho lần sau.',
        en: 'You and Ethan are back from a weekend camping trip. Laugh over overpacking, small regrets, and tips for next time.',
      },
      vocab: [
        { en: 'overpack', ipa: '/ˌoʊ.vɚˈpæk/', vi: 'mang theo quá nhiều đồ', example: 'We definitely overpacked for a two-day hike.', exampleVi: 'Chúng ta chắc chắn đã mang quá nhiều đồ cho chuyến đi bộ hai ngày.' },
      ],
      patterns: [
        {
          en: 'We [should have]..., though we [needn’t have]... and we [didn’t need to]...',
          vi: 'Đáng lẽ tụi mình [nên]..., dù thực ra [đã chẳng cần]... và cũng [không cần phải]...',
        },
      ],
      pronunciation: [
        {
          sound: 'should’ve · shouldn’t’ve · needn’t’ve',
          ipa: '/ˈʃʊd.əv · ˈʃʊd.ən.təv · ˈniː.dən.təv/',
          tip: { vi: 'Giữ ngữ điệu thân mật, tự nhiên như hai người bạn trò chuyện.', en: 'Keep a warm, conversational rhythm with natural contractions.' },
          example: 'should’ve · shouldn’t’ve · needn’t’ve',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Well, we survived the camping trip! My shoulders are still sore from that giant backpack though.' },
        { speaker: 'B', text: 'Haha, we needn’t have packed three flashlights—the campsite had solar lamps everywhere!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Ethan và tự đánh giá.', en: 'Complete the 8-turn role-play with Ethan and self-rate.' },
      ],
      voicePromptEn: 'We needn’t have packed three flashlights, though we definitely should have brought insect spray.',
      voicePromptVi: 'Tụi mình đã chẳng cần mang ba chiếc đèn pin, nhưng chắc chắn đáng lẽ nên mang thuốc xịt côn trùng.',
      nextDayTeaser: { vi: 'Tuần 274: Cụm từ cố định chuẩn B2 (High-Frequency Collocations)!', en: 'Week 274: High-Frequency B2 Collocations!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện với bạn thân Ethan rút kinh nghiệm sau chuyến cắm trại cuối tuần.', en: 'Post-camping catch-up with friend Ethan.' },
        partnerName: 'Ethan',
        learnerRole: 'Bạn đồng hành (Travel Buddy)',
        lines: [
          { speaker: 'partner', en: 'Made it home! Honestly, unpacking this giant bag makes me laugh—what were we thinking?', vi: 'Về tới nhà rồi! Thật lòng là mở cái ba lô khổng lồ này ra mà buồn cười—lúc đó tụi mình nghĩ gì thế?' },
          { speaker: 'learner', en: 'Right? We needn’t have packed three heavy sweaters—the cabin had a working heater!', vi: 'Công nhận! Tụi mình đã chẳng cần mang ba cái áo len dày cộp—nhà gỗ có máy sưởi chạy ngon lành mà!', hint: { vi: 'Dùng "needn’t have + V3" cho đồ đã mang thừa.', en: 'Use "needn’t have + V3" for something packed unnecessarily.' } },
          { speaker: 'partner', en: 'True! At least the trail pass was included with the cabin, right?', vi: 'Chuẩn! Ít nhất vé đường mòn đã bao gồm trong tiền phòng rồi nhỉ?' },
          { speaker: 'learner', en: 'Yes, so we didn’t need to line up at the ranger station on Saturday morning.', vi: 'Ừ, nên sáng thứ Bảy tụi mình đã không cần phải xếp hàng ở trạm kiểm lâm.', hint: { vi: 'Dùng "didn’t need to + V".', en: 'Use "didn’t need to + V".' } },
          { speaker: 'partner', en: 'Thank goodness! What’s the one thing you wish we had done differently?', vi: 'May quá! Thế có một điều nào bạn ước tụi mình đã làm khác đi không?' },
          { speaker: 'learner', en: 'We should have checked the sunset time—we rushed down the ridge in the dark!', vi: 'Đáng lẽ tụi mình nên kiểm tra giờ mặt trời lặn—lúc xuống sống núi trời tối om phải đi vội!', hint: { vi: 'Dùng "should have + V3".', en: 'Use "should have + V3".' } },
          { speaker: 'partner', en: 'And we shouldn’t have skipped lunch before the steep climb either.', vi: 'Và đáng lẽ tụi mình cũng không nên bỏ bữa trưa trước đoạn leo dốc nữa.', },
          { speaker: 'learner', en: 'Definitely! Also, you could have told me you had extra granola bars in your pocket the whole time!', vi: 'Chắc chắn rồi! Với lại đáng lẽ bạn có thể bảo mình là bạn có sẵn thanh ngũ cốc trong túi suốt cả buổi chứ!', hint: { vi: 'Trách nhẹ vui vẻ bằng "you could have told me...".', en: 'Playfully reproach using "you could have told me...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w273-c1', label: { vi: 'Phân biệt chuẩn needn’t have vs. didn’t need to', en: 'Distinguished needn’t have vs. didn’t need to' }, description: { vi: 'Dùng đúng ngữ cảnh đã làm thừa vs. không cần nên không làm.', en: 'Applied both forms accurately to wasted vs. skipped effort.' }, maxPoints: 5 },
        { id: 'w273-c2', label: { vi: 'Dùng tự nhiên should have & could have', en: 'Natural should have & could have' }, description: { vi: 'Diễn đạt rõ tiếc nuối và lời trách nhẹ thân thiện.', en: 'Expressed regret and playful reproach smoothly.' }, maxPoints: 5 },
        { id: 'w273-c3', label: { vi: 'Rút gọn modal mượt, ngữ điệu tự nhiên', en: 'Smooth contractions & conversational tone' }, description: { vi: 'Đọc tự nhiên "needn’t’ve / should’ve / could’ve".', en: 'Natural reductions and friendly pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_274 = buildWeekLessons({
  weekNumber: 274,
  level: 'Level B1→B2',
  weekTitleVi: 'Cụm từ cố định chuẩn B2 trong nói & viết',
  weekTitleEn: 'High-Frequency B2 Collocations',
  days: [
    {
      dayNumber: 1,
      slug: 'verb-noun-collocations-for-work',
      title: { vi: 'Kết hợp Động từ + Danh từ chuẩn B2', en: 'Power Verb–Noun Collocations' },
      subtitle: { vi: 'reach a compromise, meet a demand, raise awareness, pose a risk', en: 'Sound natural instead of translating word-for-word' },
      goal: {
        vi: 'Thay thế các cách nói dịch từng chữ bằng cụm động từ–danh từ chuẩn bản xứ ở trình độ B2.',
        en: 'Replace word-for-word translations with natural B2 verb–noun collocations.',
      },
      intro: {
        vi: 'Ở B2, sự khác biệt lớn nhất nằm ở *collocation*—từ nào đi với từ nào. Người bản xứ nói "reach a compromise" (chứ không nói "arrive at a compromise"), "pose a risk" (không nói "make a risk").',
        en: 'At B2, naturalness comes from collocations: native speakers "reach a compromise", "meet demand", and "pose a risk"—never "make a risk".',
      },
      vocab: [
        { en: 'reach a compromise', ipa: '/riːtʃ ə ˈkɑːm.prə.maɪz/', vi: 'đạt được thỏa hiệp', example: 'After two hours of debate, both sides reached a fair compromise.', exampleVi: 'Sau hai tiếng tranh luận, hai bên đã đạt được một thỏa hiệp công bằng.' },
        { en: 'pose a risk', ipa: '/poʊz ə rɪsk/', vi: 'tiềm ẩn rủi ro', example: 'Outdated software can pose a serious security risk.', exampleVi: 'Phần mềm lỗi thời có thể tiềm ẩn rủi ro bảo mật nghiêm trọng.' },
        { en: 'raise awareness', ipa: '/reɪz əˈwer.nəs/', vi: 'nâng cao nhận thức', example: 'The documentary aims to raise awareness of ocean plastics.', exampleVi: 'Bộ phim tài liệu nhằm nâng cao nhận thức về rác thải nhựa đại dương.' },
        { en: 'meet demand', ipa: '/miːt dɪˈmænd/', vi: 'đáp ứng nhu cầu', example: 'The factory added a night shift to meet rising demand.', exampleVi: 'Nhà máy bổ sung ca đêm để đáp ứng nhu cầu tăng cao.' },
        { en: 'launch an initiative', ipa: '/lɔːntʃ ən ɪˈnɪʃ.ə.t̬ɪv/', vi: 'khởi xướng một sáng kiến', example: 'Our neighborhood launched a zero-waste initiative.', exampleVi: 'Khu phố chúng tôi đã khởi xướng một sáng kiến không rác thải.' },
      ],
      patterns: [
        {
          en: 'To [meet growing demand] without [posing a risk] to quality, we [need better training].',
          vi: 'Để [đáp ứng nhu cầu tăng cao] mà không [gây rủi ro] cho chất lượng, chúng ta [cần đào tạo tốt hơn].',
        },
        {
          en: 'Both teams [reached a compromise] after [discussing the budget].',
          vi: 'Cả hai nhóm đã [đạt được thỏa hiệp] sau khi [thảo luận ngân sách].',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/ · initiative /ɪˈnɪʃ.ə.t̬ɪv/',
          ipa: '/ˈkɑːm.prə.maɪz · ɪˈnɪʃ.ə.t̬ɪv/',
          tip: { vi: 'Nhấn âm đầu COM trong compromise; nhấn NI trong initiative.', en: 'Stress COM in compromise and NI in initiative.' },
          example: 'reach a compromise · launch an initiative',
        },
      ],
      audioLines: [
        'When two departments disagree, the goal isn’t to win—it’s to reach a workable compromise.',
        'Cutting safety checks to meet holiday demand can pose a major risk to brand trust.',
        'That’s why our company launched an internal initiative to raise awareness around quality standards.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và ghi nhớ cặp động–danh từ đi liền nhau.', en: 'Listen to the 3 lines, locking in each verb–noun pair as a chunk.' },
        { vi: 'Thu âm 2 câu dùng "reach a compromise" và "pose a risk".', en: 'Record 2 sentences using "reach a compromise" and "pose a risk".' },
      ],
      voicePromptEn: 'Both departments reached a compromise that helps us meet demand without posing a risk to quality.',
      voicePromptVi: 'Cả hai bộ phận đã đạt được thỏa hiệp giúp chúng ta đáp ứng nhu cầu mà không gây rủi ro cho chất lượng.',
      nextDayTeaser: { vi: 'Ngày 2: Cụm Tính từ + Danh từ (heavy traffic, fierce competition, viable option)!', en: 'Day 2: Adjective–Noun Collocations (viable option, fierce competition)!' },
    },
    {
      dayNumber: 2,
      slug: 'adjective-noun-collocations',
      title: { vi: 'Kết hợp Tính từ + Danh từ chuẩn xác', en: 'Sharp Adjective–Noun Collocations' },
      subtitle: { vi: 'viable option, fierce competition, vast majority, heavy reliance', en: 'Express degree and evaluation with precise adjectives' },
      goal: {
        vi: 'Dùng đúng tính từ kết hợp tự nhiên như "viable option", "fierce competition", "vast majority", "stark contrast".',
        en: 'Use high-frequency B2 adjective–noun pairs naturally in opinions and comparisons.',
      },
      intro: {
        vi: 'Thay vì dùng mãi "good option" hay "big majority", người nói B2 chọn tính từ chính xác theo ngữ cảnh: "viable option" (lựa chọn khả thi), "vast majority" (đại đa số), "fierce competition" (cạnh tranh khốc liệt).',
        en: 'Upgrade generic "good/big/strong" to precise B2 collocations: "viable option", "vast majority", and "fierce competition".',
      },
      vocab: [
        { en: 'viable option', ipa: '/ˈvaɪ.ə.bəl ˈɑːp.ʃən/', vi: 'lựa chọn khả thi', example: 'Solar panels are now a viable option for small businesses.', exampleVi: 'Điện mặt trời hiện là lựa chọn khả thi cho doanh nghiệp nhỏ.' },
        { en: 'fierce competition', ipa: '/fɪrs ˌkɑːm.pəˈtɪʃ.ən/', vi: 'cạnh tranh gay gắt', example: 'Independent cafés face fierce competition from chains.', exampleVi: 'Các quán cà phê độc lập đối mặt với sự cạnh tranh gay gắt từ các chuỗi lớn.' },
        { en: 'vast majority', ipa: '/væst məˈdʒɔːr.ə.t̬i/', vi: 'đại đa số', example: 'The vast majority of respondents preferred flexible hours.', exampleVi: 'Đại đa số người tham gia khảo sát thích giờ làm linh hoạt.' },
        { en: 'stark contrast', ipa: '/stɑːrk ˈkɑːn.træst/', vi: 'sự tương phản rõ rệt', example: 'There’s a stark contrast between the old station and the new terminal.', exampleVi: 'Có sự tương phản rõ rệt giữa nhà ga cũ và nhà ga mới.' },
      ],
      patterns: [
        {
          en: 'Despite [fierce competition], [offering local service] remains a [viable option].',
          vi: 'Bất chấp [cạnh tranh gay gắt], [cung cấp dịch vụ địa phương] vẫn là một [lựa chọn khả thi].',
        },
        {
          en: 'The [vast majority] of [commuters] noticed a [stark contrast] in [punctuality].',
          vi: '[Đại đa số] [người đi làm] nhận thấy [sự tương phản rõ rệt] về [độ đúng giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/ · fierce /fɪrs/',
          ipa: '/ˈvaɪ.ə.bəl · fɪrs/',
          tip: { vi: 'Đọc "viable" 3 âm tiết: VAI-ờ-bồl; "fierce" giữ âm /ɪr/ gọn.', en: 'Pronounce "viable" in 3 syllables (VY-uh-buhl) and keep "fierce" crisp.' },
          example: 'viable option · fierce competition · stark contrast',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think opening a neighborhood bookstore still makes sense today?' },
        { speaker: 'B', text: 'It’s tough because of fierce competition from online retailers, but curating events makes it a viable option.' },
        { speaker: 'A', text: 'True! The vast majority of readers still enjoy browsing in person.' },
        { speaker: 'B', text: 'And a cozy reading room offers a stark contrast to endless scrolling at home.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Đặt 1 câu nhận xét dùng "vast majority" hoặc "viable option".', en: 'Make 1 observation using "vast majority" or "viable option".' },
      ],
      voicePromptEn: 'Despite fierce competition online, a community-focused bookstore remains a viable option.',
      voicePromptVi: 'Bất chấp cạnh tranh gay gắt trên mạng, một hiệu sách gắn kết cộng đồng vẫn là lựa chọn khả thi.',
      nextDayTeaser: { vi: 'Ngày 3: Cụm Trạng từ + Tính từ (deeply concerned, painfully aware, bitterly disappointed)!', en: 'Day 3: Adverb–Adjective Collocations (deeply concerned, painfully aware)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w274d2-q1',
            question: { vi: 'Theo người B, điều gì giúp hiệu sách địa phương vẫn là lựa chọn khả thi?', en: 'What makes a local bookstore a viable option according to Speaker B?' },
            options: ['Lowering book prices below online stores', 'Curating community events', 'Selling electronics'],
            correctIndex: 1,
            explanation: { vi: 'Tổ chức các sự kiện cộng đồng giúp hiệu sách trụ vững.', en: 'Curating events makes it a viable option.' },
          },
          {
            id: 'w274d2-q2',
            question: { vi: 'Người A nhận xét gì về đại đa số người đọc?', en: 'What does Speaker A say about the vast majority of readers?' },
            options: ['They only buy e-books', 'They still enjoy browsing in person', 'They never visit cafés'],
            correctIndex: 1,
            explanation: { vi: 'Đại đa số người đọc vẫn thích tự tay lật xem sách trực tiếp.', en: 'The vast majority still enjoy browsing in person.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'adverb-adjective-intensifiers',
      title: { vi: 'Trạng từ + Tính từ: Thay thế "very" chuẩn B2', en: 'Adverb–Adjective Collocations Beyond "Very"' },
      subtitle: { vi: 'deeply concerned, painfully aware, bitterly disappointed, highly unlikely', en: 'Express strong emotion and likelihood naturally' },
      goal: {
        vi: 'Thay "very" bằng trạng từ kết hợp tự nhiên như deeply, painfully, bitterly, highly, virtually.',
        en: 'Replace generic "very" with natural intensifiers: deeply, painfully, bitterly, highly, and virtually.',
      },
      intro: {
        vi: 'Người bản xứ hiếm khi nói "very disappointed" hay "very impossible". Họ ghép cặp cố định: "bitterly disappointed" (thất vọng cay đắng), "painfully aware" (nhận thức rõ đến nhói lòng), "highly unlikely" (rất khó xảy ra), "virtually impossible" (gần như bất khả thi).',
        en: 'Upgrade "very" to native pairings: "bitterly disappointed", "painfully aware", "highly unlikely", and "virtually impossible".',
      },
      vocab: [
        { en: 'painfully aware', ipa: '/ˈpeɪn.fəl.i əˈwer/', vi: 'nhận thức quá rõ (điều khó khăn)', example: 'We are painfully aware of how tight the schedule is.', exampleVi: 'Chúng tôi nhận thức quá rõ lịch trình đang gấp gáp thế nào.' },
        { en: 'bitterly disappointed', ipa: '/ˈbɪt̬.ɚ.li ˌdɪs.əˈpɔɪn.t̬ɪd/', vi: 'thất vọng sâu sắc', example: 'Fans were bitterly disappointed when the concert was canceled.', exampleVi: 'Người hâm mộ vô cùng thất vọng khi buổi hòa nhạc bị hủy.' },
        { en: 'highly unlikely', ipa: '/ˈhaɪ.li ʌnˈlaɪk.li/', vi: 'rất khó xảy ra', example: 'It is highly unlikely that prices will drop before December.', exampleVi: 'Rất khó có khả năng giá sẽ giảm trước tháng Mười Hai.' },
        { en: 'virtually impossible', ipa: '/ˈvɝː.tʃu.ə.li ɪmˈpɑː.sə.bəl/', vi: 'gần như bất khả thi', example: 'Without a map, finding that trailhead is virtually impossible.', exampleVi: 'Không có bản đồ thì việc tìm đầu đường mòn đó gần như bất khả thi.' },
      ],
      patterns: [
        {
          en: 'I’m [painfully aware] that [time is short], yet [a full redesign] is [virtually impossible] by Friday.',
          vi: 'Tôi [biết quá rõ] rằng [thời gian rất gấp], nhưng [thiết kế lại toàn bộ] trước thứ Sáu là [gần như bất khả thi].',
        },
      ],
      pronunciation: [
        {
          sound: 'virtually /ˈvɝː.tʃu.ə.li/ · bitterly /ˈbɪt̬.ɚ.li/',
          ipa: '/ˈvɝː.tʃu.ə.li · ˈbɪt̬.ɚ.li/',
          tip: { vi: 'Nhấn mạnh trạng từ đầu cụm để truyền tải cảm xúc: VIR-chù-ờ-li im-POS-sờ-bồl.', en: 'Give the adverb strong stress so the collocation carries real weight.' },
          example: 'virtually impossible · painfully aware · highly unlikely',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we still aiming to launch the mobile update tomorrow?' },
        { speaker: 'B', text: 'Honestly, it’s highly unlikely. Our QA team is painfully aware of three remaining crashes.' },
        { speaker: 'A', text: 'That’s frustrating—users will be bitterly disappointed if we push it back again.' },
        { speaker: 'B', text: 'I know, but shipping a buggy version makes smooth support virtually impossible.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu dùng "highly unlikely" hoặc "virtually impossible".', en: 'Speak 1 sentence using "highly unlikely" or "virtually impossible".' },
      ],
      voicePromptEn: 'I’m painfully aware of the deadline, but finishing a full rewrite tonight is virtually impossible.',
      voicePromptVi: 'Tôi biết quá rõ hạn chót rồi, nhưng viết lại toàn bộ ngay tối nay là gần như bất khả thi.',
      nextDayTeaser: { vi: 'Ngày 4: Cụm giới từ & từ nối B2 (in the wake of, on the verge of, with a view to)!', en: 'Day 4: B2 Prepositional Collocations (in the wake of, on the verge of)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w274d3-q1',
            question: { vi: 'Vì sao khả năng ra mắt bản cập nhật vào ngày mai rất thấp?', en: 'Why is a tomorrow launch highly unlikely?' },
            options: ['The designer is on leave', 'Three crashes still remain', 'Marketing isn’t ready'],
            correctIndex: 1,
            explanation: { vi: 'Nhóm kiểm thử biết rõ vẫn còn ba lỗi sập ứng dụng.', en: 'The QA team is aware of three remaining crashes.' },
          },
          {
            id: 'w274d3-q2',
            question: { vi: 'Điều gì sẽ gần như bất khả thi nếu phát hành bản lỗi?', en: 'What becomes virtually impossible if they ship a buggy version?' },
            options: ['Smooth customer support', 'Updating the logo', 'Raising prices'],
            correctIndex: 0,
            explanation: { vi: 'Hỗ trợ khách hàng trơn tru sẽ gần như bất khả thi.', en: 'Smooth support becomes virtually impossible.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'prepositional-collocations-b2',
      title: { vi: 'Cụm giới từ học thuật & công sở: in the wake of / on the verge of', en: 'Prepositional Collocations for Fluent Linking' },
      subtitle: { vi: 'in the wake of, on the verge of, at the expense of, in light of', en: 'Connect events, timing, and trade-offs concisely' },
      goal: {
        vi: 'Dùng chính xác 4 cụm giới từ B2: "in light of" (xét tới), "in the wake of" (ngay sau sự kiện lớn), "on the verge of" (sắp sửa), "at the expense of" (đánh đổi bằng).',
        en: 'Use "in light of", "in the wake of", "on the verge of", and "at the expense of" accurately.',
      },
      intro: {
        vi: 'Những cụm giới từ 3–4 từ này giúp bạn thay cả một mệnh đề dài dòng, cực kỳ hữu ích trong họp hành, viết email và bài thi nói B2.',
        en: 'These compact prepositional chunks pack an entire clause of meaning into three or four words.',
      },
      vocab: [
        { en: 'in light of', ipa: '/ɪn laɪt əv/', vi: 'xét tới, trước tình hình', example: 'In light of recent feedback, we simplified the signup form.', exampleVi: 'Xét tới phản hồi gần đây, chúng tôi đã đơn giản hóa biểu mẫu đăng ký.' },
        { en: 'in the wake of', ipa: '/ɪn ðə weɪk əv/', vi: 'ngay sau (một biến cố, sự kiện lớn)', example: 'Remote hiring surged in the wake of the 2020 shift.', exampleVi: 'Tuyển dụng từ xa tăng vọt ngay sau làn sóng dịch chuyển năm 2020.' },
        { en: 'on the verge of', ipa: '/ɑːn ðə vɝːdʒ əv/', vi: 'trên bờ vực, sắp sửa', example: 'After months of research, they are on the verge of a breakthrough.', exampleVi: 'Sau nhiều tháng nghiên cứu, họ đang đứng trước ngưỡng cửa một bước đột phá.' },
        { en: 'at the expense of', ipa: '/æt ði ɪkˈspens əv/', vi: 'gây tổn hại đến, đánh đổi bằng', example: 'Don’t chase speed at the expense of accuracy.', exampleVi: 'Đừng chạy theo tốc độ mà đánh đổi sự chính xác.' },
      ],
      patterns: [
        {
          en: 'In light of [new data], we shouldn’t [expand] at the expense of [staff well-being].',
          vi: 'Xét tới [dữ liệu mới], chúng ta không nên [mở rộng] mà đánh đổi [sức khỏe nhân viên].',
        },
      ],
      pronunciation: [
        {
          sound: 'in light of · at the expense of',
          ipa: '/ɪn ˈlaɪt əv · æt ði ɪkˈspens əv/',
          tip: { vi: 'Nhấn LIGHT, WAKE, VERGE, EXPENSE; các từ chức năng (in, the, of) đọc nhẹ.', en: 'Stress the content noun (light, wake, verge, expense) and keep prepositions light.' },
          example: 'in LIGHT of · on the VERGE of · at the exPENSE of',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'In light of last month’s customer survey, are we changing our delivery promise?' },
        { speaker: 'B', text: 'Yes—we realized faster shipping shouldn’t come at the expense of damaged packages.' },
        { speaker: 'A', text: 'Makes sense, especially in the wake of those holiday complaints.' },
        { speaker: 'B', text: 'Exactly. Our logistics partner is on the verge of rolling out sturdier boxes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu dùng "at the expense of" về cân bằng cuộc sống hoặc công việc.', en: 'Say 1 sentence using "at the expense of" about work or study balance.' },
      ],
      voicePromptEn: 'In light of recent feedback, we must not chase speed at the expense of quality.',
      voicePromptVi: 'Xét tới phản hồi gần đây, chúng ta không được chạy theo tốc độ mà đánh đổi chất lượng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp Collocations chuẩn B2!', en: 'Day 5: 2-minute talk packed with natural B2 collocations!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w274d4-q1',
            question: { vi: 'Họ nhận ra giao hàng nhanh không nên đánh đổi bằng điều gì?', en: 'What shouldn’t faster shipping come at the expense of?' },
            options: ['Higher fuel costs', 'Damaged packages', 'Weekend shifts'],
            correctIndex: 1,
            explanation: { vi: 'Không nên đánh đổi bằng những kiện hàng bị hư hỏng.', en: 'Faster shipping shouldn’t come at the expense of damaged packages.' },
          },
          {
            id: 'w274d4-q2',
            question: { vi: 'Đối tác vận chuyển sắp sửa làm gì?', en: 'What is the logistics partner on the verge of doing?' },
            options: ['Rolling out sturdier boxes', 'Raising shipping rates', 'Closing a warehouse'],
            correctIndex: 0,
            explanation: { vi: 'Họ sắp triển khai loại hộp cứng cáp hơn.', en: 'They are on the verge of rolling out sturdier boxes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week274-monologue-collocations',
      title: { vi: 'Tổng hợp: Trình bày quan điểm bằng Collocations B2', en: 'Review: 2-Minute B2 Collocation Talk' },
      subtitle: { vi: 'Thay thế cách diễn đạt rời rạc bằng cụm từ tự nhiên', en: 'Deliver a polished opinion using Week 274 collocations' },
      goal: {
        vi: 'Trình bày một quan điểm 90–120 giây về công việc hoặc đô thị sử dụng ít nhất 6 collocations chuẩn B2.',
        en: 'Deliver a 90–120 second opinion talk featuring at least 6 Week 274 collocations.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ thấy sức mạnh của collocations: cùng một ý tưởng, nhưng khi dùng đúng cụm cố định, bài nói nghe trôi chảy, chuyên nghiệp và giàu sức nặng hơn hẳn.',
        en: 'Notice how collocations transform ordinary ideas into crisp, authoritative B2 speech.',
      },
      vocab: [
        { en: 'bridge the gap', ipa: '/brɪdʒ ðə ɡæp/', vi: 'thu hẹp khoảng cách', example: 'Mentorship programs help bridge the gap between school and work.', exampleVi: 'Các chương trình cố vấn giúp thu hẹp khoảng cách giữa trường học và công việc.' },
      ],
      patterns: [
        {
          en: 'In light of [trend], [topic] poses a risk unless we [reach a compromise] / [bridge the gap].',
          vi: 'Xét tới [xu hướng], [vấn đề] tiềm ẩn rủi ro trừ khi ta [đạt thỏa hiệp] / [thu hẹp khoảng cách].',
        },
      ],
      pronunciation: [
        {
          sound: 'bridge the gap · vast majority',
          ipa: '/brɪdʒ ðə ɡæp · væst məˈdʒɔːr.ə.t̬i/',
          tip: { vi: 'Đọc mỗi collocation liền mạch như một từ dài, không ngắt quãng giữa động từ và danh từ.', en: 'Speak each collocation as one rhythmic chunk without pausing mid-phrase.' },
          example: 'reach a compromise · vast majority · bridge the gap',
        },
      ],
      audioLines: [
        'In light of rising living costs, many young professionals face fierce competition for affordable city apartments.',
        'The vast majority are painfully aware that long commutes can come at the expense of family time.',
        'While building more highways is virtually impossible downtown, expanding reliable rail remains a viable option.',
        'In the wake of recent transit upgrades, several neighborhoods have already launched bike-friendly initiatives.',
        'If city planners and local businesses reach a compromise, we can bridge the gap between work and quality of life.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, gạch chân nhẩm từng cụm collocation.', en: 'Listen twice, noticing how each collocation flows as one unit.' },
        { vi: 'Tự nói 90 giây về một vấn đề xã hội hoặc công việc bạn quan tâm bằng ít nhất 5 collocations.', en: 'Speak for 90 seconds on a workplace or city topic using at least 5 collocations.' },
      ],
      voicePromptEn: 'The vast majority agree that growth shouldn’t come at the expense of community well-being.',
      voicePromptVi: 'Đại đa số đồng ý rằng tăng trưởng không nên đánh đổi bằng sức khỏe cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ghép đúng Collocation trong 4–5 giây!', en: 'Day 6: 5-second Collocation Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week274-speed-drill',
      title: { vi: 'Phản xạ nhanh: Collocations B2', en: 'Speed Drill: High-Frequency Collocations' },
      subtitle: { vi: 'Nói chuẩn từng cụm cố định trong 4–5 giây', en: 'Produce exact B2 collocations in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ đúng động từ, tính từ, trạng từ đi kèm mà không phải ngập ngừng chọn từ.',
        en: 'Retrieve the exact verb, adjective, or adverb partner without hesitation.',
      },
      intro: {
        vi: 'Tránh dịch từng từ tiếng Việt—hãy bật ngay cả cụm collocation!',
        en: 'Skip word-for-word translation—fire the whole collocation chunk!',
      },
      vocab: [
        { en: 'chunking', ipa: '/ˈtʃʌŋ.kɪŋ/', vi: 'học và nói theo cụm từ', example: 'Chunking collocations speeds up your speaking fluency.', exampleVi: 'Nói theo cụm từ giúp tăng tốc độ trôi chảy khi nói.' },
      ],
      patterns: [
        {
          en: 'reach a compromise · pose a risk · viable option · bitterly disappointed',
          vi: 'đạt thỏa hiệp · tiềm ẩn rủi ro · lựa chọn khả thi · thất vọng sâu sắc',
        },
      ],
      pronunciation: [
        {
          sound: 'pose a risk · stark contrast',
          ipa: '/poʊz ə rɪsk · stɑːrk ˈkɑːn.træst/',
          tip: { vi: 'Nối "pose_a" (/poʊ.zə/) mượt mà.', en: 'Link "pose a" smoothly into "risk".' },
          example: 'pose a risk · stark contrast · vast majority',
        },
      ],
      audioLines: [
        'It’s highly unlikely that we’ll finish without reaching a compromise!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill chuẩn xác.', en: 'Complete all 5 Speed Drill collocation prompts.' },
      ],
      voicePromptEn: 'In light of fierce competition, lowering quality would pose a serious risk.',
      voicePromptVi: 'Trước sự cạnh tranh gay gắt, hạ thấp chất lượng sẽ tiềm ẩn rủi ro nghiêm trọng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp đề xuất giải pháp với ban điều hành!', en: 'Day 7: Role-play a strategy proposal meeting!' },
      speedDrill: [
        {
          id: 'w274-sd1',
          questionEn: 'Say "gây ra rủi ro" using the exact B2 verb + risk.',
          questionVi: 'Nói "tiềm ẩn/gây ra rủi ro" bằng đúng động từ B2 đi với "risk".',
          responseSeconds: 4,
          modelAnswerEn: 'Ignoring maintenance can pose a serious risk to safety.',
          hintVi: 'Dùng "pose a risk".',
        },
        {
          id: 'w274-sd2',
          questionEn: 'Replace "very disappointed" with a natural B2 collocation.',
          questionVi: 'Thay "very disappointed" bằng cụm B2 tự nhiên.',
          responseSeconds: 4,
          modelAnswerEn: 'The team was bitterly disappointed when the event was rained out.',
          hintVi: 'Dùng "bitterly disappointed".',
        },
        {
          id: 'w274-sd3',
          questionEn: 'Say that something is a realistic/workable choice (use "option").',
          questionVi: 'Nói rằng một phương án là "lựa chọn khả thi" (dùng "option").',
          responseSeconds: 4,
          modelAnswerEn: 'Hybrid work has become a viable option for most departments.',
          hintVi: 'Dùng "viable option".',
        },
        {
          id: 'w274-sd4',
          questionEn: 'Say "đừng đánh đổi chất lượng để lấy tốc độ" using an idiom/prepositional phrase.',
          questionVi: 'Nói "đừng đánh đổi chất lượng để lấy tốc độ" dùng cụm giới từ đã học.',
          responseSeconds: 5,
          modelAnswerEn: 'We shouldn’t chase speed at the expense of quality.',
          hintVi: 'Dùng "at the expense of".',
        },
        {
          id: 'w274-sd5',
          questionEn: 'Say "xét tới phản hồi mới nhất" in three words.',
          questionVi: 'Nói "xét tới phản hồi mới nhất" bắt đầu bằng 3 từ cố định.',
          responseSeconds: 4,
          modelAnswerEn: 'In light of the latest feedback, we adjusted the schedule.',
          hintVi: 'Dùng "In light of...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week274-roleplay',
      title: { vi: 'Nhập vai: Họp đề xuất chính sách làm việc linh hoạt', en: 'Role-Play: Proposing a Hybrid Work Policy' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc nhân sự Hannah', en: '8-turn policy discussion with HR Director Hannah' },
      goal: {
        vi: 'Trình bày đề xuất chuyên nghiệp, cân bằng lợi ích và rủi ro bằng các collocations B2.',
        en: 'Present a balanced workplace proposal using high-frequency B2 collocations.',
      },
      intro: {
        vi: 'Bạn đại diện cho nhóm nhân viên đề xuất chính sách làm việc kết hợp (hybrid) với Giám đốc nhân sự Hannah. Hãy dùng collocations chuẩn để thuyết phục cô ấy.',
        en: 'You’re proposing a balanced hybrid-work trial to HR Director Hannah. Use crisp B2 collocations to address benefits and risks.',
      },
      vocab: [
        { en: 'trial period', ipa: '/ˈtraɪ.əl ˈpɪr.i.əd/', vi: 'giai đoạn thử nghiệm', example: 'Let’s run a ninety-day trial period first.', exampleVi: 'Hãy chạy giai đoạn thử nghiệm 90 ngày trước.' },
      ],
      patterns: [
        {
          en: 'In light of [survey], the vast majority... / We can [reach a compromise] without [posing a risk].',
          vi: 'Xét tới [khảo sát], đại đa số... / Chúng ta có thể [đạt thỏa hiệp] mà không [gây rủi ro].',
        },
      ],
      pronunciation: [
        {
          sound: 'vast majority · viable option · compromise',
          ipa: '/væst məˈdʒɔːr.ə.t̬i · ˈvaɪ.ə.bəl ˈɑːp.ʃən · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Giữ nhịp nói đĩnh đạc, nhấn vào tính từ và danh từ trọng tâm.', en: 'Keep a composed, persuasive pace and stress key nouns/adjectives.' },
          example: 'vast majority · viable option · reach a compromise',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for putting this proposal together. Why bring up hybrid hours now?' },
        { speaker: 'B', text: 'In light of last month’s staff survey, the vast majority want two remote days a week.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Hannah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'In light of the staff survey, a two-day hybrid trial is a viable option that won’t pose a risk to teamwork.',
      voicePromptVi: 'Xét tới khảo sát nhân viên, thử nghiệm làm việc kết hợp hai ngày là lựa chọn khả thi và không gây rủi ro cho tinh thần nhóm.',
      nextDayTeaser: { vi: 'Tuần 275: Thành ngữ & Ẩn dụ tự nhiên trong giao tiếp (Idioms & Metaphors)!', en: 'Week 275: Natural Idioms & Metaphors in Speech!' },
      rolePlay: {
        scenario: { vi: 'Thảo luận đề xuất thử nghiệm chính sách làm việc kết hợp (hybrid) với Giám đốc nhân sự Hannah.', en: 'Proposing a hybrid-work trial to HR Director Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Đại diện nhóm nhân sự trẻ (Staff Representative)',
        lines: [
          { speaker: 'partner', en: 'Thanks for coming in! I read your memo—why do you think we need to revisit our office policy now?', vi: 'Cảm ơn bạn đã tới trao đổi! Mình đọc bản đề xuất rồi—sao bạn nghĩ lúc này cần xem lại chính sách lên văn phòng?' },
          { speaker: 'learner', en: 'In light of fierce competition for talent, the vast majority of candidates expect some flexibility.', vi: 'Xét tới sự cạnh tranh nhân tài gay gắt hiện nay, đại đa số ứng viên đều kỳ vọng có sự linh hoạt nhất định.', hint: { vi: 'Dùng "In light of", "fierce competition", "vast majority".', en: 'Use "In light of", "fierce competition", and "vast majority".' } },
          { speaker: 'partner', en: 'Fair point, though some managers worry remote days might hurt collaboration.', vi: 'Có lý, nhưng một số quản lý lo ngày làm từ xa có thể ảnh hưởng đến sự phối hợp.' },
          { speaker: 'learner', en: 'I’m painfully aware of that concern—we shouldn’t boost flexibility at the expense of teamwork.', vi: 'Mình hiểu quá rõ nỗi lo đó—tụi mình không nên tăng sự linh hoạt mà đánh đổi tinh thần làm việc nhóm.', hint: { vi: 'Dùng "painfully aware" và "at the expense of".', en: 'Use "painfully aware" and "at the expense of".' } },
          { speaker: 'partner', en: 'Exactly. So what would a realistic middle ground look like?', vi: 'Chuẩn đấy. Vậy điểm cân bằng thực tế sẽ trông như thế nào?' },
          { speaker: 'learner', en: 'We can reach a compromise: three core office days together, with two remote days as a viable option.', vi: 'Mình có thể đạt thỏa hiệp: ba ngày cốt lõi làm chung ở văn phòng, còn hai ngày làm từ xa là lựa chọn khả thi.', hint: { vi: 'Dùng "reach a compromise" và "viable option".', en: 'Use "reach a compromise" and "viable option".' } },
          { speaker: 'partner', en: 'Do you think client response times could slip during a ninety-day trial?', vi: 'Bạn có nghĩ thời gian phản hồi khách hàng sẽ chậm đi trong giai đoạn thử nghiệm 90 ngày không?' },
          { speaker: 'learner', en: 'It’s highly unlikely, because clear response rules ensure remote days won’t pose a risk to service.', vi: 'Rất khó xảy ra chuyện đó, vì quy tắc phản hồi rõ ràng sẽ đảm bảo làm từ xa không gây rủi ro cho dịch vụ.', hint: { vi: 'Dùng "highly unlikely" và "pose a risk".', en: 'Use "highly unlikely" and "pose a risk".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w274-c1', label: { vi: 'Dùng chính xác từ 6 collocations B2 trở lên', en: 'Used 6+ B2 collocations accurately' }, description: { vi: 'Ghép đúng In light of, fierce competition, viable option, pose a risk...', en: 'Combined verb–noun, adj–noun, and prep collocations naturally.' }, maxPoints: 5 },
        { id: 'w274-c2', label: { vi: 'Lập luận cân bằng, thuyết phục', en: 'Balanced, persuasive argument' }, description: { vi: 'Công nhận lo ngại của quản lý trước khi đề xuất giải pháp thỏa hiệp.', en: 'Acknowledged concerns before proposing a compromise.' }, maxPoints: 5 },
        { id: 'w274-c3', label: { vi: 'Đọc liền cụm từ, phát âm chuẩn', en: 'Smooth chunking & clear pronunciation' }, description: { vi: 'Không ngắt rời các collocation, nhấn đúng trọng âm.', en: 'Delivered collocations as smooth rhythmic chunks.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_275 = buildWeekLessons({
  weekNumber: 275,
  level: 'Level B1→B2',
  weekTitleVi: 'Thành ngữ & Ẩn dụ tự nhiên trong giao tiếp',
  weekTitleEn: 'Natural Idioms & Metaphors in Speech',
  days: [
    {
      dayNumber: 1,
      slug: 'everyday-idioms-that-actually-fit',
      title: { vi: 'Thành ngữ đời thực: Nói tự nhiên không sáo rỗng', en: 'Everyday Idioms That Sound Truly Natural' },
      subtitle: { vi: 'on the same page, cut corners, wrap one’s head around, call it a day', en: 'Use idioms native speakers actually say every week' },
      goal: {
        vi: 'Dùng đúng ngữ cảnh 5 thành ngữ tần suất cao trong công việc và đời sống mà không bị gượng.',
        en: 'Use 5 high-frequency workplace and daily idioms naturally without sounding forced.',
      },
      intro: {
        vi: 'Bí quyết dùng thành ngữ ở trình độ B2 là chọn những cụm người bản xứ thực sự nói hằng ngày (như "get on the same page", "cut corners") thay vì thành ngữ sách vở lỗi thời.',
        en: 'Skip outdated textbook idioms—focus on modern phrases native speakers genuinely use every week.',
      },
      vocab: [
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung quan điểm, hiểu thống nhất với nhau', example: 'Let’s have a quick call to make sure we’re on the same page.', exampleVi: 'Hãy gọi nhanh một cuộc để đảm bảo tụi mình hiểu thống nhất với nhau.' },
        { en: 'cut corners', ipa: '/kʌt ˈkɔːr.nɚz/', vi: 'làm ẩu, cắt xén công đoạn cho nhanh/rẻ', example: 'If you cut corners on testing, bugs will show up later.', exampleVi: 'Nếu làm ẩu khâu kiểm thử, lỗi sẽ lộ ra sau này.' },
        { en: 'wrap one’s head around', ipa: '/ræp wʌnz hed əˈraʊnd/', vi: 'hiểu thấu, tiêu hóa được (ý tưởng phức tạp)', example: 'It took me a week to wrap my head around the new tax rules.', exampleVi: 'Tôi mất cả tuần mới hiểu thông suốt các quy định thuế mới.' },
        { en: 'call it a day', ipa: '/kɔːl ɪt ə deɪ/', vi: 'nghỉ tay kết thúc ngày làm việc', example: 'We’ve fixed the main issue—let’s call it a day.', exampleVi: 'Chúng ta đã sửa xong lỗi chính rồi—hôm nay nghỉ tay ở đây thôi.' },
        { en: 'back to square one', ipa: '/bæk tə skwer wʌn/', vi: 'quay lại vạch xuất phát', example: 'When the file corrupted, we were back to square one.', exampleVi: 'Khi tệp tin bị hỏng, chúng tôi lại quay về vạch xuất phát.' },
      ],
      patterns: [
        {
          en: 'Before we [call it a day], let’s make sure everyone is [on the same page].',
          vi: 'Trước khi [nghỉ tay hôm nay], hãy đảm bảo mọi người đều [thống nhất với nhau].',
        },
        {
          en: 'I’m still trying to [wrap my head around] [why they cut corners] on [safety].',
          vi: 'Tôi vẫn đang cố [hiểu xem] [vì sao họ lại làm ẩu] ở khâu [an toàn].',
        },
      ],
      pronunciation: [
        {
          sound: 'cut corners · call it a day',
          ipa: '/kʌt ˈkɔːr.nɚz · kɔːl ɪt ə deɪ/',
          tip: { vi: 'Nối mượt "call_it_a_day": /kɔː.lɪ.t̬əˈdeɪ/.', en: 'Link "call it a day" smoothly across words.' },
          example: 'call it a day · on the same page · back to square one',
        },
      ],
      audioLines: [
        'Good communication keeps a whole team on the same page from day one.',
        'Whenever someone tries to cut corners to save an hour, we usually end up back at square one.',
        'If a concept feels tricky, give yourself time to wrap your head around it—then call it a day and rest.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu, chú ý cách nối âm trong các thành ngữ.', en: 'Listen to the 3 lines, noting smooth linking inside each idiom.' },
        { vi: 'Thu âm 2 câu dùng "on the same page" và "call it a day".', en: 'Record 2 sentences using "on the same page" and "call it a day".' },
      ],
      voicePromptEn: 'Let’s review the timeline so we’re on the same page, and then we can call it a day.',
      voicePromptVi: 'Hãy rà lại lịch trình để mọi người cùng thống nhất, rồi mình nghỉ tay hôm nay nhé.',
      nextDayTeaser: { vi: 'Ngày 2: Ẩn dụ về hành trình & giải quyết vấn đề (iron out, hit a wall, silver lining)!', en: 'Day 2: Problem-solving & journey metaphors!' },
    },
    {
      dayNumber: 2,
      slug: 'problem-solving-and-journey-metaphors',
      title: { vi: 'Ẩn dụ giải quyết vấn đề & tiến độ', en: 'Metaphors for Progress & Obstacles' },
      subtitle: { vi: 'hit a snag, iron out, light at the end of the tunnel, up in the air', en: 'Describe challenges and breakthroughs vividly' },
      goal: {
        vi: 'Dùng các ẩn dụ phổ biến để mô tả trở ngại, sự chưa chắc chắn và tia hy vọng trong công việc hay học tập.',
        en: 'Use vivid metaphors to describe snags, uncertainty, and progress.',
      },
      intro: {
        vi: 'Tiếng Anh giao tiếp tràn ngập ẩn dụ hình ảnh: kế hoạch còn bỏ ngỏ là "up in the air" (lơ lửng trên không), gặp trục trặc nhỏ là "hit a snag" (vướng gai), thấy lối ra là "light at the end of the tunnel".',
        en: 'Everyday English relies on visual metaphors: undecided plans are "up in the air", minor delays "hit a snag", and relief is "light at the end of the tunnel".',
      },
      vocab: [
        { en: 'hit a snag', ipa: '/hɪt ə snæɡ/', vi: 'gặp trục trặc bất ngờ', example: 'Our shipping schedule hit a snag at the port.', exampleVi: 'Lịch giao hàng của chúng tôi gặp một trục trặc ở cảng.' },
        { en: 'up in the air', ipa: '/ʌp ɪn ði er/', vi: 'còn bỏ ngỏ, chưa ngã ngũ', example: 'Our summer travel plans are still up in the air.', exampleVi: 'Kế hoạch du lịch hè của chúng tôi vẫn còn bỏ ngỏ.' },
        { en: 'light at the end of the tunnel', ipa: '/laɪt æt ði end əv ðə ˈtʌn.əl/', vi: 'ánh sáng cuối đường hầm (hy vọng sắp xong)', example: 'After weeks of exams, I finally see light at the end of the tunnel.', exampleVi: 'Sau nhiều tuần thi cử, cuối cùng tôi cũng thấy ánh sáng cuối đường hầm.' },
        { en: 'smooth sailing', ipa: '/smuːð ˈseɪ.lɪŋ/', vi: 'thuận buồm xuôi gió', example: 'Once we passed the audit, it was smooth sailing.', exampleVi: 'Một khi vượt qua đợt kiểm toán, mọi thứ đều thuận buồm xuôi gió.' },
      ],
      patterns: [
        {
          en: 'We [hit a snag] earlier, so [the launch date] is [up in the air] until we [iron out] the bug.',
          vi: 'Lúc nãy tụi mình [gặp chút trục trặc], nên [ngày ra mắt] vẫn [còn bỏ ngỏ] cho tới khi [xử lý êm] lỗi này.',
        },
      ],
      pronunciation: [
        {
          sound: 'up in the air · smooth sailing',
          ipa: '/ʌp ɪn ði er · smuːð ˈseɪ.lɪŋ/',
          tip: { vi: 'Đọc "the" thành /ði/ trước nguyên âm "air": up in /ði/ air.', en: 'Use /ði/ before the vowel in "air": up in /ði/ air.' },
          example: 'up in the air · hit a snag · smooth sailing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, is your apartment renovation finally wrapping up?' },
        { speaker: 'B', text: 'Almost! We hit a snag with the kitchen tiles last week, so the move-in date was up in the air.' },
        { speaker: 'A', text: 'Ugh, renovations always test your patience. Are things better now?' },
        { speaker: 'B', text: 'Yes, the electrician finished yesterday, so I finally see light at the end of the tunnel!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nói 1 câu dùng "up in the air" về một kế hoạch sắp tới.', en: 'Speak 1 sentence using "up in the air" about an upcoming plan.' },
      ],
      voicePromptEn: 'Our weekend trip is still up in the air because work hit a minor snag yesterday.',
      voicePromptVi: 'Chuyến đi cuối tuần vẫn còn bỏ ngỏ vì hôm qua công việc gặp chút trục trặc nhỏ.',
      nextDayTeaser: { vi: 'Ngày 3: Thành ngữ giao tiếp & đọc vị tình huống (read between the lines, bite the bullet)!', en: 'Day 3: Decision & social idioms (read between the lines, bite the bullet)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w275d2-q1',
            question: { vi: 'Việc sửa nhà của người B gặp trục trặc ở khâu nào?', en: 'Where did Speaker B’s renovation hit a snag?' },
            options: ['The bathroom plumbing', 'The kitchen tiles', 'The front door'],
            correctIndex: 1,
            explanation: { vi: 'Họ gặp trục trặc với gạch lát bếp tuần trước.', en: 'They hit a snag with the kitchen tiles.' },
          },
          {
            id: 'w275d2-q2',
            question: { vi: 'Vì sao người B thấy "light at the end of the tunnel"?', en: 'Why does Speaker B see light at the end of the tunnel?' },
            options: ['The electrician finished yesterday', 'They sold the apartment', 'They hired a new painter'],
            correctIndex: 0,
            explanation: { vi: 'Thợ điện đã làm xong hôm qua.', en: 'The electrician finished yesterday.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'decision-and-social-idioms',
      title: { vi: 'Thành ngữ quyết định & tinh tế xã giao', en: 'Decision & Social Nuance Idioms' },
      subtitle: { vi: 'bite the bullet, read between the lines, sit on the fence, break the ice', en: 'Handle tough choices and read social cues naturally' },
      goal: {
        vi: 'Hiểu và sử dụng đúng 4 thành ngữ về ra quyết định và giao tiếp tinh tế.',
        en: 'Use 4 classic idioms about tough decisions and reading social cues accurately.',
      },
      intro: {
        vi: 'Khi buộc phải làm việc khó mình vẫn trì hoãn, người bản xứ nói "bite the bullet" (cắn răng làm cho xong). Khi đọc hiểu ẩn ý đằng sau lời nói lịch sự, ta dùng "read between the lines".',
        en: 'When facing a tough task you’ve put off, you "bite the bullet". When catching unspoken meaning, you "read between the lines".',
      },
      vocab: [
        { en: 'bite the bullet', ipa: '/baɪt ðə ˈbʊl.ɪt/', vi: 'cắn răng làm việc khó/ngại làm', example: 'I finally bit the bullet and cleaned out my inbox.', exampleVi: 'Cuối cùng tôi cũng cắn răng dọn sạch hộp thư đến.' },
        { en: 'read between the lines', ipa: '/riːd bɪˈtwiːn ðə laɪnz/', vi: 'hiểu ẩn ý đằng sau câu chữ', example: 'Reading between the lines, I think they want to renegotiate.', exampleVi: 'Đọc kỹ ẩn ý thì tôi nghĩ họ muốn thương lượng lại.' },
        { en: 'sit on the fence', ipa: '/sɪt ɑːn ðə fens/', vi: 'do dự đứng giữa, không chọn phe', example: 'You can’t sit on the fence forever—we need a vote today.', exampleVi: 'Bạn không thể lưỡng lự mãi được—hôm nay ta cần biểu quyết.' },
        { en: 'break the ice', ipa: '/breɪk ði aɪs/', vi: 'phá tan bầu không khí ngại ngùng ban đầu', example: 'A quick trivia question helped break the ice at the workshop.', exampleVi: 'Một câu đố vui nhanh giúp phá tan sự ngại ngùng đầu buổi hội thảo.' },
      ],
      patterns: [
        {
          en: 'Instead of [sitting on the fence], I decided to [bite the bullet] and [book the exam].',
          vi: 'Thay vì [lưỡng lự đứng giữa], tôi quyết định [cắn răng] [đăng ký thi luôn].',
        },
      ],
      pronunciation: [
        {
          sound: 'bite the bullet · break the ice',
          ipa: '/baɪt ðə ˈbʊl.ɪt · breɪk ði aɪs/',
          tip: { vi: 'Lưu ý "bullet" đọc /ˈbʊl.ɪt/ (âm /ʊ/ ngắn như book, không đọc "bu-lét").', en: 'Pronounce "bullet" with short /ʊ/: BUL-it.' },
          example: 'bite the bullet · sit on the fence · break the ice',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did the partner say yes to our sponsorship proposal?' },
        { speaker: 'B', text: 'Not directly, but reading between the lines, they’re still sitting on the fence about the budget.' },
        { speaker: 'A', text: 'Should we wait, or bite the bullet and offer a smaller starter tier?' },
        { speaker: 'B', text: 'Let’s offer the starter tier—it’ll break the ice and get them on board.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu về việc bạn từng "bite the bullet" làm cho xong.', en: 'Say 1 sentence about a time you bit the bullet and got something done.' },
      ],
      voicePromptEn: 'Instead of sitting on the fence, I bit the bullet and booked my speaking test.',
      voicePromptVi: 'Thay vì lưỡng lự mãi, tôi đã cắn răng đăng ký kỳ thi nói luôn.',
      nextDayTeaser: { vi: 'Ngày 4: Tránh dùng sai thành ngữ & Biết khi nào nên giữ văn phong trang trọng!', en: 'Day 4: Register awareness—when to use idioms and when to skip them!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w275d3-q1',
            question: { vi: 'Khi đọc ẩn ý phản hồi của đối tác, người B nhận ra điều gì?', en: 'Reading between the lines, what does Speaker B think about the partner?' },
            options: ['They rejected the offer completely', 'They are still undecided about the budget', 'They want a larger package'],
            correctIndex: 1,
            explanation: { vi: 'Họ vẫn đang lưỡng lự ("sitting on the fence") về ngân sách.', en: 'They are still sitting on the fence about the budget.' },
          },
          {
            id: 'w275d3-q2',
            question: { vi: 'Họ quyết định làm gì để thu hút đối tác?', en: 'What do they decide to offer?' },
            options: ['A smaller starter tier', 'A free year', 'A formal deadline'],
            correctIndex: 0,
            explanation: { vi: 'Đề xuất gói khởi đầu nhỏ hơn để dễ bắt đầu hợp tác.', en: 'A smaller starter tier to break the ice.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'register-and-idiom-precision',
      title: { vi: 'Đúng văn phong: Khi nào dùng thành ngữ, khi nào tránh?', en: 'Idiom Precision & Register Awareness' },
      subtitle: { vi: 'speak one’s mind, get out of hand, on the ball, see eye to eye', en: 'Match idioms to casual chats vs. professional meetings' },
      goal: {
        vi: 'Chọn đúng thành ngữ phù hợp ngữ cảnh công việc và tránh lạm dụng thành ngữ quá suồng sã trong văn bản trang trọng.',
        en: 'Match idioms to the right register and avoid overusing slang in formal settings.',
      },
      intro: {
        vi: 'Thành ngữ giúp bạn nói chuyện tự nhiên, nhưng dùng sai sắc thái (ví dụ nhồi 5 thành ngữ vào một email xin lỗi trang trọng) lại phản tác dụng. Hôm nay ta luyện 4 cụm vừa lịch sự vừa sắc nét cho môi trường công việc.',
        en: 'Great B2 speakers know register: phrases like "see eye to eye" and "get out of hand" fit meetings well, while heavy slang belongs in casual chats.',
      },
      vocab: [
        { en: 'see eye to eye', ipa: '/siː aɪ tuː aɪ/', vi: 'đồng quan điểm với ai', example: 'We don’t always see eye to eye, but we respect each other.', exampleVi: 'Chúng tôi không phải lúc nào cũng đồng quan điểm, nhưng luôn tôn trọng nhau.' },
        { en: 'get out of hand', ipa: '/ɡet aʊt əv hænd/', vi: 'vượt quá tầm kiểm soát', example: 'Let’s address small delays before costs get out of hand.', exampleVi: 'Hãy xử lý các chậm trễ nhỏ trước khi chi phí vượt tầm kiểm soát.' },
        { en: 'on the ball', ipa: '/ɑːn ðə bɔːl/', vi: 'nhanh nhạy, nắm bắt việc tốt', example: 'Our new coordinator is really on the ball.', exampleVi: 'Điều phối viên mới của chúng tôi thực sự rất nhanh nhạy.' },
        { en: 'speak one’s mind', ipa: '/spiːk wʌnz maɪnd/', vi: 'nói thẳng suy nghĩ của mình', example: 'I appreciate colleagues who speak their mind respectfully.', exampleVi: 'Tôi trân trọng những đồng nghiệp dám nói thẳng một cách tôn trọng.' },
      ],
      patterns: [
        {
          en: 'Even when we don’t [see eye to eye], it’s better to [speak your mind] before things [get out of hand].',
          vi: 'Ngay cả khi không [đồng quan điểm], tốt hơn là [nói thẳng] trước khi mọi thứ [vượt tầm kiểm soát].',
        },
      ],
      pronunciation: [
        {
          sound: 'see eye to eye · out of hand',
          ipa: '/siː aɪ tuː aɪ · aʊt əv hænd/',
          tip: { vi: 'Nhấn đều hai từ "EYE" trong "see EYE to EYE".', en: 'Give both occurrences of "eye" clear stress.' },
          example: 'see eye to eye · on the ball · out of hand',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How do you handle disagreements in a fast-moving project?' },
        { speaker: 'B', text: 'I encourage everyone to speak their mind early, even if we don’t see eye to eye at first.' },
        { speaker: 'A', text: 'That’s smart—better than letting tension get out of hand later.' },
        { speaker: 'B', text: 'Exactly. When the team is on the ball, small friction turns into better ideas.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Đặt 1 câu dùng "see eye to eye" hoặc "get out of hand".', en: 'Make 1 sentence with "see eye to eye" or "get out of hand".' },
      ],
      voicePromptEn: 'Even when we don’t see eye to eye, speaking our mind early keeps things from getting out of hand.',
      voicePromptVi: 'Ngay cả khi chưa đồng quan điểm, nói thẳng sớm sẽ giúp mọi việc không vượt quá tầm kiểm soát.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút kể chuyện tự nhiên kết hợp thành ngữ!', en: 'Day 5: 2-minute natural storytelling with idioms!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w275d4-q1',
            question: { vi: 'Người B khuyến khích mọi người làm gì khi bất đồng?', en: 'What does Speaker B encourage when people disagree?' },
            options: ['Stay quiet until the end', 'Speak their mind early', 'Ask the manager to decide alone'],
            correctIndex: 1,
            explanation: { vi: 'Khuyến khích mọi người nói thẳng suy nghĩ sớm.', en: 'Speak their mind early.' },
          },
          {
            id: 'w275d4-q2',
            question: { vi: 'Điều đó giúp ngăn chặn điều gì?', en: 'What does that prevent?' },
            options: ['Tension getting out of hand', 'Meetings running too short', 'People being on the ball'],
            correctIndex: 0,
            explanation: { vi: 'Ngăn căng thẳng vượt quá tầm kiểm soát.', en: 'It prevents tension from getting out of hand.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week275-monologue-idioms-story',
      title: { vi: 'Tổng hợp: Kể chuyện đời thường tự nhiên bằng Thành ngữ', en: 'Review: 2-Minute Natural Story with Idioms' },
      subtitle: { vi: 'Lồng ghép 4–5 thành ngữ mượt mà như người bản xứ', en: 'Weave 4–5 idioms naturally into a real-life story' },
      goal: {
        vi: 'Kể lại một trải nghiệm nhóm hoặc cá nhân trong 90–120 giây với thành ngữ đặt đúng chỗ, không gượng gạo.',
        en: 'Tell a 90–120 second story integrating 4–5 idioms seamlessly.',
      },
      intro: {
        vi: 'Hãy nghe cách một câu chuyện bình thường trở nên sinh động và gần gũi hơn hẳn khi có thêm 4–5 ẩn dụ đặt đúng nhịp.',
        en: 'Hear how a handful of well-placed idioms brings warmth and vividness to an everyday story.',
      },
      vocab: [
        { en: 'smooth things over', ipa: '/smuːð θɪŋz ˈoʊ.vɚ/', vi: 'làm dịu tình hình, hòa giải', example: 'A sincere apology helped smooth things over.', exampleVi: 'Một lời xin lỗi chân thành đã giúp làm dịu tình hình.' },
      ],
      patterns: [
        {
          en: 'At first we [hit a snag], so we had to [bite the bullet] and get everyone [on the same page].',
          vi: 'Ban đầu tụi mình [gặp trục trặc], nên phải [cắn răng] đưa mọi người [về cùng một hướng].',
        },
      ],
      pronunciation: [
        {
          sound: 'smooth things over · bite the bullet',
          ipa: '/smuːð θɪŋz ˈoʊ.vɚ · baɪt ðə ˈbʊl.ɪt/',
          tip: { vi: 'Nối "things_over" nhẹ nhàng, giữ nhịp kể chuyện tự nhiên.', en: 'Link "things over" lightly and keep a relaxed storytelling flow.' },
          example: 'smooth things over · bite the bullet · smooth sailing',
        },
      ],
      audioLines: [
        'Last semester, our group had to build a short documentary in just ten days.',
        'At first, we didn’t see eye to eye on the topic, and our schedule was totally up in the air.',
        'Before things could get out of hand, our team lead broke the ice with a quick brainstorming game.',
        'We bit the bullet, picked a local street-market theme, and made sure we didn’t cut corners on sound quality.',
        'Even when our camera hit a snag on day six, everyone was on the ball and backed up the footage.',
        'By the final night, we saw light at the end of the tunnel—and after submitting, we happily called it a day.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để cảm nhận sự tự nhiên (không nhồi nhét).', en: 'Listen twice to hear how naturally each idiom fits.' },
        { vi: 'Tự kể 90 giây về một dự án nhóm hoặc thử thách bạn đã vượt qua, dùng ít nhất 4 thành ngữ.', en: 'Speak for 90 seconds about a group project or challenge using at least 4 idioms.' },
      ],
      voicePromptEn: 'We hit a snag halfway through, but everyone stayed on the ball and got back on the same page.',
      voicePromptVi: 'Giữa chừng tụi mình gặp chút trục trặc, nhưng ai cũng nhanh nhạy và nhanh chóng thống nhất lại.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ thành ngữ đúng ngữ cảnh!', en: 'Day 6: 5-second Idiom Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week275-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thành ngữ & Ẩn dụ B2', en: 'Speed Drill: Idioms & Metaphors' },
      subtitle: { vi: 'Bật đúng thành ngữ cho từng tình huống trong 5 giây', en: 'Match the right idiom to each scenario in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với các thành ngữ giao tiếp cốt lõi của Tuần 275.',
        en: 'Retrieve the right Week 275 idiom rapidly for each prompt.',
      },
      intro: {
        vi: 'Đọc tình huống và bật ngay câu trả lời có chứa thành ngữ phù hợp!',
        en: 'Read each situation and respond immediately with the fitting idiom!',
      },
      vocab: [
        { en: 'spot-on', ipa: '/ˌspɑːtˈɑːn/', vi: 'chính xác tuyệt đối', example: 'Your summary of the meeting was spot-on.', exampleVi: 'Bản tóm tắt cuộc họp của bạn chính xác tuyệt đối.' },
      ],
      patterns: [
        {
          en: 'on the same page · cut corners · bite the bullet · up in the air · call it a day',
          vi: 'thống nhất · làm ẩu · cắn răng làm · còn bỏ ngỏ · nghỉ tay',
        },
      ],
      pronunciation: [
        {
          sound: 'spot-on · on the ball · up in the air',
          ipa: '/ˌspɑːtˈɑːn · ɑːn ðə bɔːl · ʌp ɪn ði er/',
          tip: { vi: 'Nhấn mạnh từ khóa cuối mỗi thành ngữ: PAGE, CORNERS, BULLET, AIR, DAY.', en: 'Land the main stress on the final content word of each idiom.' },
          example: 'same PAGE · cut CORNERS · call it a DAY',
        },
      ],
      audioLines: [
        'It’s 7 p.m. and we’ve finished the draft—let’s call it a day!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thành ngữ.', en: 'Complete all 5 Speed Drill prompts with accurate idioms.' },
      ],
      voicePromptEn: 'Let’s not cut corners on the final check, even if we’re eager to call it a day.',
      voicePromptVi: 'Đừng làm ẩu ở bước kiểm tra cuối, dù chúng ta đang rất muốn nghỉ tay.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp nhóm xử lý trục trặc trước ngày ra mắt!', en: 'Day 7: Role-play a pre-launch team huddle!' },
      speedDrill: [
        {
          id: 'w275-sd1',
          questionEn: 'Your teammate wants to skip quality checks to finish faster. Warn them using an idiom.',
          questionVi: 'Đồng đội muốn bỏ qua bước kiểm tra chất lượng cho nhanh. Hãy nhắc khéo bằng thành ngữ.',
          responseSeconds: 4,
          modelAnswerEn: 'Let’s not cut corners on quality checks or we’ll regret it later.',
          hintVi: 'Dùng "cut corners".',
        },
        {
          id: 'w275-sd2',
          questionEn: 'You’ve been putting off a difficult phone call, and now you decide to just do it.',
          questionVi: 'Bạn trì hoãn mãi một cuộc gọi khó, giờ quyết định làm luôn cho xong.',
          responseSeconds: 4,
          modelAnswerEn: 'I’m going to bite the bullet and make that call right now.',
          hintVi: 'Dùng "bite the bullet".',
        },
        {
          id: 'w275-sd3',
          questionEn: 'Your travel dates aren’t confirmed yet. Say this with a metaphor.',
          questionVi: 'Ngày đi du lịch của bạn vẫn chưa chốt. Diễn đạt bằng ẩn dụ.',
          responseSeconds: 4,
          modelAnswerEn: 'Our travel dates are still up in the air.',
          hintVi: 'Dùng "up in the air".',
        },
        {
          id: 'w275-sd4',
          questionEn: 'You want to check that everyone in the meeting shares the same understanding.',
          questionVi: 'Bạn muốn kiểm tra xem mọi người trong cuộc họp đã hiểu thống nhất chưa.',
          responseSeconds: 4,
          modelAnswerEn: 'Let’s recap quickly to make sure we’re all on the same page.',
          hintVi: 'Dùng "on the same page".',
        },
        {
          id: 'w275-sd5',
          questionEn: 'You’ve worked hard all day and want to stop for the evening.',
          questionVi: 'Bạn đã làm việc chăm chỉ cả ngày và muốn dừng lại nghỉ ngơi.',
          responseSeconds: 4,
          modelAnswerEn: 'We’ve made great progress—let’s call it a day.',
          hintVi: 'Dùng "call it a day".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week275-roleplay',
      title: { vi: 'Nhập vai: Họp nhanh gỡ rối trước giờ G', en: 'Role-Play: Pre-Launch Team Huddle' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp Sam', en: '8-turn pre-launch huddle with teammate Sam' },
      goal: {
        vi: 'Trao đổi tự nhiên, động viên đồng đội và chốt giải pháp trước sự kiện bằng các thành ngữ B2.',
        en: 'Align on pre-launch snags, encourage your teammate, and wrap up naturally using B2 idioms.',
      },
      intro: {
        vi: 'Còn 24 giờ trước buổi hội thảo trực tuyến, một vài đầu việc vẫn còn bỏ ngỏ. Hãy họp nhanh với Sam để đưa mọi người về cùng một trang và không làm ẩu ở phút chót.',
        en: 'Twenty-four hours before your webinar, a few details are still unsettled. Huddle with Sam to align and finish strong.',
      },
      vocab: [
        { en: 'huddle', ipa: '/ˈhʌd.əl/', vi: 'cuộc họp nhanh đầu/cuối ngày', example: 'Let’s do a ten-minute huddle before lunch.', exampleVi: 'Mình họp nhanh 10 phút trước bữa trưa nhé.' },
      ],
      patterns: [
        {
          en: 'on the same page · hit a snag · up in the air · cut corners · call it a day',
          vi: 'thống nhất · gặp trục trặc · bỏ ngỏ · làm ẩu · nghỉ tay',
        },
      ],
      pronunciation: [
        {
          sound: 'hit a snag · on the ball · call it a day',
          ipa: '/hɪt ə snæɡ · ɑːn ðə bɔːl · kɔːl ɪt ə deɪ/',
          tip: { vi: 'Giữ nhịp thân mật, tích cực và tự tin.', en: 'Keep an upbeat, collaborative, natural cadence.' },
          example: 'hit a snag · on the ball · call it a day',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Got five minutes for a quick huddle before tomorrow’s webinar?' },
        { speaker: 'B', text: 'Sure! Let’s make sure we’re on the same page about the guest speaker’s slides.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sam và tự đánh giá.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'We hit a snag with the slides, but we won’t cut corners—once that’s fixed, we’ll call it a day.',
      voicePromptVi: 'Tụi mình gặp chút trục trặc với slide, nhưng sẽ không làm ẩu—sửa xong là mình nghỉ tay hôm nay.',
      nextDayTeaser: { vi: 'Tuần 276: Checkpoint 25 · Tổng ôn toàn bộ Tuần 267–275!', en: 'Week 276: Checkpoint 25 · Full Review of Weeks 267–275!' },
      rolePlay: {
        scenario: { vi: 'Họp nhanh với đồng nghiệp Sam trước buổi hội thảo trực tuyến ngày mai.', en: 'Pre-launch webinar huddle with teammate Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Điều phối viên chương trình (Program Coordinator)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for hopping on. Are we all set for tomorrow’s webinar, or is anything still up in the air?', vi: 'Chào bạn! Cảm ơn đã vào họp nhanh. Hội thảo ngày mai ổn hết chưa, hay còn gì vẫn bỏ ngỏ không?' },
          { speaker: 'learner', en: 'Almost set—we just need two minutes to make sure we’re on the same page about the Q&A.', vi: 'Gần xong hết rồi—tụi mình chỉ cần hai phút để thống nhất phần hỏi đáp thôi.', hint: { vi: 'Dùng "on the same page".', en: 'Use "on the same page".' } },
          { speaker: 'partner', en: 'Sounds good. Wait—did the guest speaker send her final slides yet?', vi: 'Ổn áp. Khoan—diễn giả khách mời đã gửi bản slide cuối chưa?' },
          { speaker: 'learner', en: 'She hit a snag exporting the video, so I’m going to bite the bullet and convert the file for her.', vi: 'Chị ấy gặp chút trục trặc khi xuất video, nên mình sẽ cắn răng xử lý chuyển đổi tệp giúp chị ấy luôn.', hint: { vi: 'Dùng "hit a snag" và "bite the bullet".', en: 'Use "hit a snag" and "bite the bullet".' } },
          { speaker: 'partner', en: 'You’re a lifesaver! Should we skip the audio soundcheck to save time tonight?', vi: 'Bạn đúng là cứu tinh! Tối nay mình bỏ qua bước kiểm tra âm thanh cho tiết kiệm thời gian không?' },
          { speaker: 'learner', en: 'Definitely not—if we cut corners on the soundcheck, things could get out of hand tomorrow.', vi: 'Tuyệt đối không nhé—nếu làm ẩu khâu kiểm tra âm thanh, ngày mai mọi thứ dễ vượt tầm kiểm soát lắm.', hint: { vi: 'Dùng "cut corners" và "get out of hand".', en: 'Use "cut corners" and "get out of hand".' } },
          { speaker: 'partner', en: 'Fair enough! Our tech helper Mia is really on the ball, so it’ll only take ten minutes.', vi: 'Chuẩn đấy! Bạn kỹ thuật Mia rất nhanh nhạy nên chắc chỉ mất 10 phút thôi.' },
          { speaker: 'learner', en: 'Awesome—once Mia confirms the mic works, I finally see light at the end of the tunnel and we can call it a day!', vi: 'Tuyệt—khi Mia xác nhận mic ổn là mình thấy ánh sáng cuối đường hầm rồi và tụi mình có thể nghỉ tay hôm nay!', hint: { vi: 'Dùng "light at the end of the tunnel" và "call it a day".', en: 'Use "light at the end of the tunnel" and "call it a day".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w275-c1', label: { vi: 'Dùng tự nhiên từ 5 thành ngữ B2 trở lên', en: 'Used 5+ B2 idioms naturally' }, description: { vi: 'Lồng ghép đúng ngữ cảnh: on the same page, hit a snag, bite the bullet, cut corners, call it a day.', en: 'Integrated idioms smoothly without forcing them.' }, maxPoints: 5 },
        { id: 'w275-c2', label: { vi: 'Giữ đúng sắc thái công việc chuyên nghiệp', en: 'Maintained workplace-appropriate register' }, description: { vi: 'Thành ngữ vừa thân thiện vừa phù hợp bối cảnh họp nhóm.', en: 'Matched idiom register to a collaborative huddle.' }, maxPoints: 5 },
        { id: 'w275-c3', label: { vi: 'Nối âm & nhấn trọng âm thành ngữ chuẩn', en: 'Natural linking & idiom stress' }, description: { vi: 'Đọc mượt các cụm cố định, không ngắt rời.', en: 'Smooth connected speech and accurate final-word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_276 = buildWeekLessons({
  weekNumber: 276,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 25 · Ôn tập Tuần 267–275',
  weekTitleEn: 'Checkpoint 25 · Weeks 267–275 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint25-conditionals-and-deduction',
      title: { vi: 'Ôn tập 1: Điều kiện hỗn hợp & Suy đoán quá khứ', en: 'Review 1: Mixed Conditionals & Past Deduction' },
      subtitle: { vi: 'Tổng hợp Tuần 267–268: nối dòng thời gian & suy luận logic', en: 'Consolidate Weeks 267–268: timelines and logical deduction' },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn câu điều kiện hỗn hợp (3–2, 2–3, But for) với suy đoán quá khứ (must/might/can’t have).',
        en: 'Blend mixed conditionals and past modals of deduction accurately.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 25! Hôm nay ta ôn lại hai mảng ngữ pháp tư duy sâu của Module 10: liên kết quá khứ–hiện tại (Tuần 267) và suy luận từ bằng chứng (Tuần 268).',
        en: 'Welcome to Checkpoint 25! Day 1 brings together mixed conditionals (W267) and past deduction (W268).',
      },
      vocab: [
        { en: 'connect the dots', ipa: '/kəˈnekt ðə dɑːts/', vi: 'xâu chuỗi các dữ kiện lại với nhau', example: 'Once we connected the dots, the cause was obvious.', exampleVi: 'Khi xâu chuỗi các dữ kiện lại, nguyên nhân trở nên rõ ràng.' },
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sự sơ suất, bỏ sót', example: 'The missing signature must have been an honest oversight.', exampleVi: 'Chữ ký bị thiếu chắc hẳn là một sơ suất vô tình.' },
        { en: 'long-term impact', ipa: '/ˌlɔːŋˈtɝːm ˈɪm.pækt/', vi: 'tác động dài hạn', example: 'Had we planned better, the long-term impact wouldn’t be so costly.', exampleVi: 'Nếu lên kế hoạch tốt hơn, tác động dài hạn đã không tốn kém thế.' },
      ],
      patterns: [
        {
          en: 'He [can’t have] [forgotten] on purpose; if [he weren’t] so swamped, [he would have] [replied] yesterday.',
          vi: 'Anh ấy [chắc chắn không thể] [cố tình quên]; nếu [anh ấy không] quá bận, [anh ấy đã] [trả lời] hôm qua rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'would’ve · must’ve · can’t’ve',
          ipa: '/ˈwʊd.əv · ˈmʌs.təv · ˈkæn.təv/',
          tip: { vi: 'Giữ phần rút gọn /əv/ nhẹ và rõ ràng giữa các cụm điều kiện và suy đoán.', en: 'Keep reduced /əv/ smooth across both conditional and deduction clauses.' },
          example: 'would’ve replied · must’ve been · can’t’ve known',
        },
      ],
      audioLines: [
        'In hindsight, if we had tested the backup generator in June, we wouldn’t be scrambling now.',
        'Looking at the outage log, a sudden voltage spike must have tripped the main switch.',
        'Our technician is super thorough, so he can’t have skipped the morning check.',
        'But for his quick response, the data loss could have been far worse.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng hợp và tự kiểm tra độ chắc chắn về thì.', en: 'Listen to the 4 synthesis lines and verify each tense shift.' },
        { vi: 'Thu âm 2 câu: 1 câu điều kiện hỗn hợp và 1 câu suy đoán quá khứ.', en: 'Record 2 sentences: one mixed conditional and one past deduction.' },
      ],
      voicePromptEn: 'If we had tested the backup earlier, we wouldn’t be scrambling now—a surge must have tripped the switch.',
      voicePromptVi: 'Nếu chúng ta kiểm tra nguồn dự phòng sớm hơn, giờ đã không cuống cuồng—chắc hẳn một đợt tăng áp đã làm sập cầu dao.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Câu chẻ, Mệnh đề phân từ & Bị động tường thuật (W269–271)!', en: 'Day 2: Review Clefts, Participles & Passive Reporting (W269–271)!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint25-clefts-participles-reporting',
      title: { vi: 'Ôn tập 2: Câu chẻ, Phân từ & Bị động tường thuật', en: 'Review 2: Clefts, Participles & Reporting' },
      subtitle: { vi: 'Tổng hợp Tuần 269–271: nhấn mạnh, cô đọng & khách quan', en: 'Consolidate Weeks 269–271: focus, conciseness, and objectivity' },
      goal: {
        vi: 'Kết hợp câu chẻ (It was / What), mệnh đề phân từ (Having + V3 / V3 bị động) và bị động tường thuật (is expected to / is thought to have).',
        en: 'Combine clefts, participle clauses, and passive reporting in listening and speaking.',
      },
      intro: {
        vi: 'Ngày 2 ôn tập bộ ba kỹ thuật nâng tầm cấu trúc câu B2: rọi sáng trọng tâm (Tuần 269), rút gọn gọn gàng (Tuần 270) và tường thuật khách quan (Tuần 271).',
        en: 'Day 2 merges three B2 structural upgrades: spotlighting focus (W269), condensing clauses (W270), and neutral reporting (W271).',
      },
      vocab: [
        { en: 'landmark study', ipa: '/ˈlænd.mɑːrk ˈstʌd.i/', vi: 'nghiên cứu mang tính bước ngoặt', example: 'Published last spring, the landmark study is expected to reshape transit policy.', exampleVi: 'Được công bố mùa xuân trước, nghiên cứu bước ngoặt này dự kiến sẽ định hình lại chính sách giao thông.' },
        { en: 'attributed to', ipa: '/əˈtrɪb.juː.t̬ɪd tuː/', vi: 'được quy cho là nhờ/do', example: 'The drop in noise is thought to have been caused by electric buses.', exampleVi: 'Sự giảm tiếng ồn được cho là nhờ đội xe buýt điện.' },
      ],
      patterns: [
        {
          en: '[Built in 1910], [the hall] is [believed to have hosted] [famous musicians], and what [visitors love] is [its acoustics].',
          vi: '[Được xây năm 1910], [hội trường] [được tin là từng đón] [nhiều nhạc sĩ nổi tiếng], và điều [du khách yêu thích] là [âm học tuyệt vời của nó].',
        },
      ],
      pronunciation: [
        {
          sound: 'Published in · believed to have',
          ipa: '/ˈpʌb.lɪʃt ɪn · bɪˈliːvd təv/',
          tip: { vi: 'Ngắt nhẹ sau mệnh đề phân từ đầu câu và lướt gọn "to have".', en: 'Pause cleanly after the opening participle and reduce "to have" to /təv/.' },
          example: 'Published last spring... · believed to have hosted',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Having toured the newly restored train hall, what stood out to you most?' },
        { speaker: 'B', text: 'Honestly, it was the glass ceiling that amazed me. Built in 1912, it’s believed to have survived two storms.' },
        { speaker: 'A', text: 'That’s incredible. Is it open to the public full-time now?' },
        { speaker: 'B', text: 'Almost—the city is expected to open the café wing next month.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz tổng hợp.', en: 'Listen and complete the 2 review quiz questions.' },
        { vi: 'Nói 1 câu mô tả một địa điểm hoặc tin tức có dùng ít nhất 2 trong 3 cấu trúc trên.', en: 'Speak 1 sentence about a place or news item combining at least 2 of the 3 structures.' },
      ],
      voicePromptEn: 'Built in 1912, the hall is believed to have survived two storms, and what visitors love is the glass ceiling.',
      voicePromptVi: 'Được xây năm 1912, hội trường được tin là đã trụ vững qua hai cơn bão, và điều du khách thích nhất là trần kính.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Đảo ngữ & Sắc thái Modal quá khứ (W272–273)!', en: 'Day 3: Review Inversion & Nuanced Past Modals (W272–273)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w276d2-q1',
            question: { vi: 'Điều gì khiến người B ấn tượng nhất ở nhà ga mới trùng tu?', en: 'What amazed Speaker B most about the restored train hall?' },
            options: ['The ticket counter', 'The glass ceiling', 'The café menu'],
            correctIndex: 1,
            explanation: { vi: 'Người B nhấn mạnh bằng câu chẻ: "it was the glass ceiling that amazed me."', en: 'Speaker B says it was the glass ceiling that amazed them.' },
          },
          {
            id: 'w276d2-q2',
            question: { vi: 'Khu quán cà phê dự kiến sẽ mở cửa khi nào?', en: 'When is the café wing expected to open?' },
            options: ['Tomorrow morning', 'Next month', 'Next winter'],
            correctIndex: 1,
            explanation: { vi: 'Thành phố dự kiến mở khu quán cà phê vào tháng tới.', en: 'The city is expected to open the café wing next month.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint25-inversion-and-nuanced-modals',
      title: { vi: 'Ôn tập 3: Đảo ngữ & Should have vs. Needn’t have', en: 'Review 3: Inversion & Nuanced Past Modals' },
      subtitle: { vi: 'Tổng hợp Tuần 272–273: nhấn mạnh cao trào & chiêm nghiệm quá khứ', en: 'Consolidate Weeks 272–273: emphatic inversion and hindsight modals' },
      goal: {
        vi: 'Phối hợp đảo ngữ nhấn mạnh (Never, Not only, Only after) với sắc thái tiếc nuối hoặc làm thừa (should have, needn’t have).',
        en: 'Combine emphatic inversion with hindsight modals (should have, needn’t have) smoothly.',
      },
      intro: {
        vi: 'Ngày 3 kiểm tra sự tỉnh táo về trật tự từ và sắc thái nghĩa: đảo ngữ đúng vế (Tuần 272) và phân biệt rõ việc nên làm với việc đã làm thừa (Tuần 273).',
        en: 'Day 3 sharpens word-order control in inversion (W272) alongside exact modal hindsight (W273).',
      },
      vocab: [
        { en: 'hindsight', ipa: '/ˈhaɪnd.saɪt/', vi: 'sự nhìn lại sau khi việc đã xảy ra', example: 'With hindsight, we needn’t have panicked.', exampleVi: 'Nhìn lại thì chúng ta đã chẳng cần phải hoảng loạn.' },
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'trơn tru, suôn sẻ', example: 'Rarely does a first event run so smoothly.', exampleVi: 'Hiếm khi một sự kiện đầu tiên lại diễn ra suôn sẻ đến thế.' },
      ],
      patterns: [
        {
          en: 'Never [have I felt] so nervous, though [I needn’t have worried]—[not only did] it work, [it thrived].',
          vi: 'Chưa bao giờ [tôi thấy] hồi hộp thế, dù [tôi đã chẳng cần lo]—nó [không những] chạy ổn [mà còn] thành công rực rỡ.',
        },
      ],
      pronunciation: [
        {
          sound: 'Never HAVE I · needn’t HAVE',
          ipa: '/ˈnev.ɚ hæv aɪ · ˈniː.dən.təv/',
          tip: { vi: 'Nhấn mạnh "Never" ở đầu câu và rút gọn "needn’t’ve" tự nhiên.', en: 'Stress initial "Never" and keep "needn’t’ve" light.' },
          example: 'Never have I · Not only did · needn’t have worried',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did your first live Q&A go? You looked stressed yesterday.' },
        { speaker: 'B', text: 'Honestly, never have I felt so nervous before going live, though I needn’t have worried so much.' },
        { speaker: 'A', text: 'Really? Why did it go better than expected?' },
        { speaker: 'B', text: 'Not only did twenty people join, but they also asked thoughtful questions. Still, I should have tested my mic earlier!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen and complete the 2 review quiz questions.' },
        { vi: 'Đặt 1 câu kết hợp "Not only did..." và "should have" hoặc "needn’t have".', en: 'Create 1 sentence combining "Not only did..." with "should have" or "needn’t have".' },
      ],
      voicePromptEn: 'Never have I felt so nervous before a talk, though I needn’t have worried at all.',
      voicePromptVi: 'Chưa bao giờ tôi thấy hồi hộp đến vậy trước một bài nói, dù thực ra tôi đã chẳng cần phải lo chút nào.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Collocations & Thành ngữ B2 (W274–275)!', en: 'Day 4: Review B2 Collocations & Natural Idioms (W274–275)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w276d3-q1',
            question: { vi: 'Người B nhận ra điều gì sau buổi hỏi đáp trực tiếp?', en: 'What did Speaker B realize after the live Q&A?' },
            options: ['They needn’t have worried so much', 'Nobody wanted to ask questions', 'The session was too long'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "I needn’t have worried so much."', en: 'Speaker B realized they needn’t have worried so much.' },
          },
          {
            id: 'w276d3-q2',
            question: { vi: 'Người B vẫn thấy đáng lẽ mình nên làm gì sớm hơn?', en: 'What does Speaker B wish they had done earlier?' },
            options: ['Sent invitations', 'Tested the microphone', 'Prepared longer slides'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I should have tested my mic earlier!"', en: 'Tested their mic earlier.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint25-collocations-and-idioms',
      title: { vi: 'Ôn tập 4: Collocations & Thành ngữ chuẩn B2', en: 'Review 4: B2 Collocations & Idioms' },
      subtitle: { vi: 'Tổng hợp Tuần 274–275: diễn đạt tự nhiên, giàu sắc thái', en: 'Consolidate Weeks 274–275: natural chunking and idiomatic fluency' },
      goal: {
        vi: 'Phối hợp collocations công sở (reach a compromise, viable option, in light of) với thành ngữ giao tiếp (on the same page, hit a snag, cut corners).',
        en: 'Blend B2 collocations and natural idioms effortlessly in discussion.',
      },
      intro: {
        vi: 'Ngày 4 ghép hai yếu tố tạo nên độ tự nhiên của người nói B2: ghép từ chuẩn xác (Tuần 274) và thành ngữ đúng văn phong (Tuần 275).',
        en: 'Day 4 pairs precision collocations (W274) with natural idioms (W275) for authentic B2 fluency.',
      },
      vocab: [
        { en: 'middle ground', ipa: '/ˌmɪd.əl ˈɡraʊnd/', vi: 'điểm dung hòa', example: 'Finding middle ground helps everyone stay on the same page.', exampleVi: 'Tìm điểm dung hòa giúp mọi người giữ chung một hướng.' },
      ],
      patterns: [
        {
          en: 'In light of [constraint], we can’t [cut corners] at the expense of [safety], so let’s [reach a compromise].',
          vi: 'Xét tới [hạn chế], ta không thể [làm ẩu] mà đánh đổi [an toàn], nên hãy [đạt thỏa hiệp].',
        },
      ],
      pronunciation: [
        {
          sound: 'reach a compromise · on the same page',
          ipa: '/riːtʃ ə ˈkɑːm.prə.maɪz · ɑːn ðə seɪm peɪdʒ/',
          tip: { vi: 'Đọc liền từng cụm như một khối âm thanh duy nhất.', en: 'Deliver each collocation and idiom as a single unbroken rhythm unit.' },
          example: 'viable option · hit a snag · on the same page',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'In light of yesterday’s supplier delay, is Friday’s launch still a viable option?' },
        { speaker: 'B', text: 'Honestly, it’s up in the air. We hit a snag with packaging, and we can’t cut corners on durability.' },
        { speaker: 'A', text: 'Agreed—speed shouldn’t come at the expense of quality.' },
        { speaker: 'B', text: 'Let’s get the client on the same page today and reach a compromise on a Monday launch.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and complete the 2 review quiz questions.' },
        { vi: 'Nói 1 câu kết hợp 1 collocation và 1 idiom đã học.', en: 'Speak 1 sentence combining one collocation and one idiom.' },
      ],
      voicePromptEn: 'In light of the packaging snag, let’s reach a compromise rather than cutting corners on quality.',
      voicePromptVi: 'Xét tới trục trặc bao bì, hãy đạt một thỏa hiệp thay vì làm ẩu khâu chất lượng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp Checkpoint 25 (2 phút không nhìn giấy)!', en: 'Day 5: Checkpoint 25—2-minute unscripted synthesis talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w276d4-q1',
            question: { vi: 'Vì sao ngày ra mắt thứ Sáu vẫn còn bỏ ngỏ?', en: 'Why is Friday’s launch still up in the air?' },
            options: ['They hit a snag with packaging', 'The client canceled', 'Staff are on holiday'],
            correctIndex: 0,
            explanation: { vi: 'Họ gặp trục trặc ở khâu bao bì.', en: 'They hit a snag with packaging.' },
          },
          {
            id: 'w276d4-q2',
            question: { vi: 'Họ định thỏa hiệp chuyển ngày ra mắt sang khi nào?', en: 'What compromise launch day do they suggest?' },
            options: ['Saturday', 'Monday', 'Next month'],
            correctIndex: 1,
            explanation: { vi: 'Họ đề xuất thỏa hiệp dời sang thứ Hai.', en: 'A Monday launch.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint25-capstone-monologue',
      title: { vi: 'Tổng hợp Checkpoint 25: Bài nói B2 toàn diện', en: 'Checkpoint 25: 2-Minute B2 Synthesis Talk' },
      subtitle: { vi: 'Vận dụng tự nhiên ít nhất 5 cấu trúc từ Tuần 267–275', en: 'Weave 5+ Module 10 structures into one natural monologue' },
      goal: {
        vi: 'Trình bày bài nói 2 phút mạch lạc về một bước ngoặt hoặc dự án thực tế, kết hợp đa dạng ngữ pháp và thành ngữ B2.',
        en: 'Deliver a fluent 2-minute talk blending Module 10 grammar, collocations, and idioms.',
      },
      intro: {
        vi: 'Đây là bài tổng duyệt trước khi bước vào ngày Speed Drill và Role-play cuối khóa B1→B2. Hãy nghe bài mẫu để thấy mọi cấu trúc hòa quyện tự nhiên thế nào.',
        en: 'This capstone monologue brings every Module 10 skill together naturally before tomorrow’s final drills.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Reaching B2 fluency is a major milestone.', exampleVi: 'Đạt tới sự trôi chảy B2 là một cột mốc lớn.' },
      ],
      patterns: [
        {
          en: 'Having + V3... / If I hadn’t... / What really mattered was... / Never have I...',
          vi: 'Sau khi... / Nếu tôi không... / Điều thực sự quan trọng là... / Chưa bao giờ tôi...',
        },
      ],
      pronunciation: [
        {
          sound: 'milestone · compromise · breathtaking',
          ipa: '/ˈmaɪl.stoʊn · ˈkɑːm.prə.maɪz · ˈbreθˌteɪ.kɪŋ/',
          tip: { vi: 'Giữ nhịp nói ổn định, ngắt nghỉ rõ ràng giữa các ý lớn.', en: 'Maintain a steady, confident pace with clean pauses between ideas.' },
          example: 'milestone · compromise · in hindsight',
        },
      ],
      audioLines: [
        'Looking back on this past year, launching our neighborhood study club was a true turning point.',
        'If I hadn’t bitten the bullet and posted an invite online, I wouldn’t be mentoring twelve learners today.',
        'At first, schedules were up in the air, and I needn’t have printed so many flyers—most people found us through word of mouth.',
        'Having hit a few early snags, what really helped was getting everyone on the same page with a simple weekly routine.',
        'Not only did attendance double, but it is also widely believed that our group sparked two other local clubs.',
        'Never have I felt more grateful for a community that refuses to cut corners on supporting one another.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nhận diện đủ 6 mảng kiến thức từ W267–W275.', en: 'Listen twice and spot features from across Weeks 267–275.' },
        { vi: 'Tự nói 2 phút về hành trình học tập hoặc một dự án đáng nhớ của bạn.', en: 'Speak for 2 minutes about your own learning milestone or memorable project.' },
      ],
      voicePromptEn: 'Having overcome early snags, not only did our group grow, but we also stayed on the same page.',
      voicePromptVi: 'Vượt qua những trục trặc ban đầu, nhóm chúng tôi không những phát triển mà còn giữ được sự đồng lòng.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint Speed Drill—phản xạ tổng hợp W267–W275!', en: 'Day 6: Checkpoint Speed Drill across Weeks 267–275!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint25-speed-drill',
      title: { vi: 'Checkpoint Speed Drill: Phản xạ tổng hợp B2', en: 'Checkpoint Speed Drill: Weeks 267–275' },
      subtitle: { vi: '5 thử thách nhanh bao quát toàn bộ Module 10', en: '5 rapid-fire prompts spanning all Module 10 targets' },
      goal: {
        vi: 'Phản xạ trong 5 giây qua đủ 5 nhóm: điều kiện hỗn hợp, suy đoán quá khứ, câu chẻ/phân từ, đảo ngữ/modal và collocation/idiom.',
        en: 'Respond within 5 seconds across conditionals, deduction, clefts/participles, inversion/modals, and idioms.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ tổng hợp! Mỗi câu hỏi kiểm tra một kỹ năng cốt lõi của Tuần 267–275.',
        en: 'Final speed check! Each prompt targets a core skill from Weeks 267–275.',
      },
      vocab: [
        { en: 'versatile', ipa: '/ˈvɝː.sə.t̬əl/', vi: 'linh hoạt, đa năng', example: 'Regular drills make your grammar versatile under pressure.', exampleVi: 'Luyện phản xạ đều đặn giúp ngữ pháp của bạn linh hoạt dưới áp lực.' },
      ],
      patterns: [
        {
          en: 'Mixed Conditional · Past Deduction · Cleft/Participle · Inversion/Modal · Collocation/Idiom',
          vi: 'Điều kiện hỗn hợp · Suy đoán · Câu chẻ/Phân từ · Đảo ngữ/Modal · Cụm từ/Thành ngữ',
        },
      ],
      pronunciation: [
        {
          sound: 'versatile /ˈvɝː.sə.t̬əl/',
          ipa: '/ˈvɝː.sə.t̬əl/',
          tip: { vi: 'Nhấn âm đầu VER: VƠ-sờ-tồl.', en: 'Stress VER: VUR-suh-tuhl.' },
          example: 'versatile · milestone · compromise',
        },
      ],
      audioLines: [
        'Had I practiced less, I wouldn’t be responding this smoothly today!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng cấu trúc trong 5 giây.', en: 'Complete all 5 Checkpoint Speed Drill prompts within 5 seconds.' },
      ],
      voicePromptEn: 'Not only did we reach a compromise, we also avoided cutting corners.',
      voicePromptVi: 'Chúng ta không những đạt được thỏa hiệp mà còn tránh được việc làm ẩu.',
      nextDayTeaser: { vi: 'Ngày 7: Checkpoint Role-Play tổng kết cùng cố vấn B2!', en: 'Day 7: Checkpoint Role-Play—final B2 review conversation!' },
      speedDrill: [
        {
          id: 'w276-sd1',
          questionEn: 'Mixed conditional: You didn’t bring a jacket this morning, so you’re freezing now.',
          questionVi: 'Điều kiện hỗn hợp: Sáng nay bạn không mang áo khoác, nên giờ bạn đang lạnh cóng.',
          responseSeconds: 5,
          modelAnswerEn: 'If I had brought a jacket this morning, I wouldn’t be freezing now.',
          hintVi: 'If + had V3, ... wouldn’t be V-ing now.',
        },
        {
          id: 'w276-sd2',
          questionEn: 'Past deduction: Your colleague’s desk is spotless and her mug is gone. What do you deduce?',
          questionVi: 'Suy đoán quá khứ: Bàn đồng nghiệp gọn gàng và chiếc cốc của cô ấy không còn đó.',
          responseSeconds: 5,
          modelAnswerEn: 'She must have left for the day already.',
          hintVi: 'Dùng "must have + V3".',
        },
        {
          id: 'w276-sd3',
          questionEn: 'Participle clause: Condense "After he had checked the map, Leo took the shortcut."',
          questionVi: 'Mệnh đề phân từ: Rút gọn "After he had checked the map, Leo took the shortcut."',
          responseSeconds: 5,
          modelAnswerEn: 'Having checked the map, Leo took the shortcut.',
          hintVi: 'Dùng "Having + V3".',
        },
        {
          id: 'w276-sd4',
          questionEn: 'Inversion + Modal: Say "Never have I..." or "needn’t have" about a stress you had.',
          questionVi: 'Đảo ngữ hoặc Modal quá khứ: Nói một câu dùng "Never have I..." hoặc "needn’t have".',
          responseSeconds: 5,
          modelAnswerEn: 'Never have I felt so relieved, and I needn’t have stressed so much.',
          hintVi: 'Dùng "Never have I..." hoặc "needn’t have...".',
        },
        {
          id: 'w276-sd5',
          questionEn: 'Collocation + Idiom: Say you won’t sacrifice quality (at the expense of / cut corners).',
          questionVi: 'Collocation + Thành ngữ: Nói bạn sẽ không làm ẩu hoặc đánh đổi chất lượng.',
          responseSeconds: 5,
          modelAnswerEn: 'We won’t cut corners on testing at the expense of user trust.',
          hintVi: 'Kết hợp "cut corners" và "at the expense of".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint25-roleplay',
      title: { vi: 'Checkpoint Role-Play: Phỏng vấn & Tổng kết năng lực B2', en: 'Checkpoint Role-Play: B2 Capstone Panel Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng cố vấn ngôn ngữ & sự nghiệp Elena', en: '8-turn capstone conversation with advisor Elena' },
      goal: {
        vi: 'Thể hiện trọn vẹn năng lực giao tiếp B1→B2 qua 8 lượt đối đáp tự nhiên, vận dụng đa dạng cấu trúc Tuần 267–275.',
        en: 'Demonstrate full B1→B2 fluency across 8 turns using structures from Weeks 267–275.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Ngày 7 của Checkpoint 25! Trong buổi trò chuyện tổng kết với cố vấn Elena, hãy tự tin vận dụng điều kiện hỗn hợp, suy đoán, câu chẻ, phân từ, đảo ngữ và thành ngữ B2.',
        en: 'Congratulations on reaching the final day of Checkpoint 25! Showcase your full B2 toolkit in this capstone chat with advisor Elena.',
      },
      vocab: [
        { en: 'capstone', ipa: '/ˈkæp.stoʊn/', vi: 'dấu ấn tổng kết cuối chặng', example: 'This conversation is your B2 capstone milestone.', exampleVi: 'Cuộc trò chuyện này là cột mốc tổng kết chặng B2 của bạn.' },
      ],
      patterns: [
        {
          en: 'Had I not... / What helped most was... / Having practiced... / Never have I...',
          vi: 'Nếu tôi không... / Điều giúp ích nhất là... / Sau khi luyện... / Chưa bao giờ tôi...',
        },
      ],
      pronunciation: [
        {
          sound: 'Clear stress · Smooth linking · Confident pace',
          ipa: '/klɪr stres · smuːð ˈlɪŋ.kɪŋ/',
          tip: { vi: 'Thư giãn, giữ nhịp nói tự tin và rõ ràng ở từng cụm ý.', en: 'Relax, keep a poised pace, and articulate each phrase cleanly.' },
          example: 'in hindsight · on the same page · never have I',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to your Checkpoint 25 review! Looking back over the past few months, what stands out most?' },
        { speaker: 'B', text: 'In hindsight, had I not committed to speaking every day, I wouldn’t be expressing complex ideas so naturally today.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Elena và tự đánh giá theo 3 tiêu chí B2.', en: 'Complete the 8-turn capstone role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'Had I not practiced consistently, I wouldn’t be speaking this naturally today—and never have I felt more ready for B2!',
      voicePromptVi: 'Nếu tôi không luyện tập đều đặn, hôm nay tôi đã không nói tự nhiên thế này—và chưa bao giờ tôi thấy sẵn sàng cho B2 hơn lúc này!',
      nextDayTeaser: { vi: 'Hoàn thành Level B1→B2! Sẵn sàng bước vào Level B2→C1!', en: 'Level B1→B2 Complete! Ready to step into Level B2→C1!' },
      rolePlay: {
        scenario: { vi: 'Buổi trò chuyện tổng kết chặng B1→B2 cùng cố vấn ngôn ngữ Elena.', en: 'Capstone B1→B2 review conversation with language advisor Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Học viên tốt nghiệp B1→B2 (Graduating Learner)',
        lines: [
          { speaker: 'partner', en: 'Welcome to your Checkpoint 25 capstone! Looking back at how you started, how would things be different if you hadn’t practiced speaking daily?', vi: 'Chào mừng bạn tới buổi tổng kết Checkpoint 25! Nhìn lại lúc mới bắt đầu, mọi thứ sẽ khác thế nào nếu bạn không luyện nói hằng ngày?' },
          { speaker: 'learner', en: 'In hindsight, if I hadn’t committed to daily practice, I wouldn’t be expressing complex ideas so smoothly today.', vi: 'Ngẫm lại thì nếu tôi không cam kết luyện hằng ngày, hôm nay tôi đã không diễn đạt được các ý phức tạp trôi chảy thế này.', hint: { vi: 'Dùng điều kiện hỗn hợp 3–2 với "In hindsight".', en: 'Use a 3–2 mixed conditional with "In hindsight".' } },
          { speaker: 'partner', en: 'So true! What was the biggest obstacle you had to overcome along the way?', vi: 'Chuẩn luôn! Trở ngại lớn nhất bạn phải vượt qua trên chặng đường đó là gì?' },
          { speaker: 'learner', en: 'Having hit a snag with grammar confidence early on, what really helped was speaking aloud instead of just reading.', vi: 'Sau khi gặp chút khựng về sự tự tin ngữ pháp lúc đầu, điều thực sự giúp ích là nói thành tiếng thay vì chỉ đọc thầm.', hint: { vi: 'Kết hợp mệnh đề phân từ "Having..." và câu chẻ "what really helped was...".', en: 'Combine "Having..." participle with "what really helped was...".' } },
          { speaker: 'partner', en: 'Great strategy. Was there anything you worried about early on that turned out to be unnecessary?', vi: 'Chiến lược hay đấy. Có điều gì lúc đầu bạn lo lắng mà hóa ra lại không cần thiết không?' },
          { speaker: 'learner', en: 'Definitely—I needn’t have stressed over having a slight accent, because clear rhythm is what sets good speakers apart.', vi: 'Chắc chắn rồi—tôi đã chẳng cần phải căng thẳng vì giọng hơi địa phương, vì nhịp điệu rõ ràng mới là thứ tạo nên sự khác biệt.', hint: { vi: 'Dùng "needn’t have" và "sets... apart".', en: 'Use "needn’t have" and "sets... apart".' } },
          { speaker: 'partner', en: 'Spot-on! And how do you plan to keep sharpening your fluency from here?', vi: 'Chuẩn xác! Và từ đây bạn định tiếp tục mài giũa sự trôi chảy thế nào?' },
          { speaker: 'learner', en: 'Never have I felt more motivated—not only will I keep reading widely, but I’m also expected to lead English meetings at work next quarter!', vi: 'Chưa bao giờ tôi thấy có động lực hơn lúc này—tôi không những sẽ tiếp tục đọc rộng, mà quý tới còn dự kiến sẽ dẫn dắt các cuộc họp tiếng Anh ở công ty nữa!', hint: { vi: 'Kết hợp đảo ngữ "Never have I...", "Not only..." và bị động tường thuật "expected to".', en: 'Combine "Never have I...", "Not only...", and "expected to".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w276-c1', label: { vi: 'Tổng hợp linh hoạt ngữ pháp Tuần 267–273', en: 'Synthesized W267–W273 grammar smoothly' }, description: { vi: 'Vận dụng đúng điều kiện hỗn hợp, phân từ, câu chẻ, needn’t have và đảo ngữ.', en: 'Combined conditionals, participles, clefts, modals, and inversion.' }, maxPoints: 5 },
        { id: 'w276-c2', label: { vi: 'Dùng tự nhiên collocations & thành ngữ W274–275', en: 'Natural B2 collocations & idioms' }, description: { vi: 'Đưa được "hit a snag", "sets apart", "spot-on" vào câu trả lời đúng ngữ cảnh.', en: 'Integrated collocations and idioms effortlessly.' }, maxPoints: 5 },
        { id: 'w276-c3', label: { vi: 'Độ trôi chảy, phát âm & tự tin chuẩn B2', en: 'B2 fluency, pronunciation & poise' }, description: { vi: 'Nói liền mạch, nối âm tự nhiên và giữ ngữ điệu tự tin.', en: 'Fluent pacing, connected speech, and confident delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_272_TO_276: LessonDay[] = [
  ...WEEK_272,
  ...WEEK_273,
  ...WEEK_274,
  ...WEEK_275,
  ...WEEK_276,
];
