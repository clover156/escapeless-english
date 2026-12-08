import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_132 = buildWeekLessons({
  weekNumber: 132,
  level: 'Level A2→B1',
  weekTitleVi: 'Podcast, Video & Học tập trực tuyến',
  weekTitleEn: 'Podcasts, Videos & Online Learning',
  days: [
    {
      dayNumber: 1,
      slug: 'podcasts-and-audio-learning',
      title: { vi: 'Nghe Podcast & Tận dụng thời gian di chuyển', en: 'Podcasts & Audio Learning on the Go' },
      subtitle: { vi: 'episode, host, subscribe, playback speed, transcript', en: 'Talk about learning from podcasts and audio shows' },
      goal: {
        vi: 'Giới thiệu được podcast yêu thích, tốc độ nghe phù hợp và cách bạn ghi nhớ kiến thức từ âm thanh.',
        en: 'Describe your favorite podcasts, playback speed, and how you retain audio content.',
      },
      intro: {
        vi: 'Tuần 132 tập trung vào việc tự học qua podcast, video và khóa học online. Hôm nay bạn học các cụm từ quen thuộc khi nghe và bàn về podcast bằng tiếng Anh.',
        en: 'Week 132 focuses on self-learning through podcasts, videos, and online courses. Today we start with podcast listening habits.',
      },
      vocab: [
        { en: 'episode', ipa: '/ˈep.ɪ.soʊd/', vi: 'tập (podcast / chương trình)', example: 'I listened to a great twenty-minute episode on sleep habits.', exampleVi: 'Tôi đã nghe một tập dài 20 phút rất hay về thói quen ngủ.' },
        { en: 'host', ipa: '/hoʊst/', vi: 'người dẫn chương trình', example: 'The host asks thoughtful questions and speaks clearly.', exampleVi: 'Người dẫn chương trình đặt câu hỏi sâu sắc và nói rất rõ.' },
        { en: 'playback speed', ipa: '/ˈpleɪ.bæk spiːd/', vi: 'tốc độ phát', example: 'I adjust the playback speed to 0.9x when the speaker talks fast.', exampleVi: 'Tôi chỉnh tốc độ phát về 0.9x khi diễn giả nói nhanh.' },
        { en: 'transcript', ipa: '/ˈtræn.skrɪpt/', vi: 'bản chép lời (văn bản của audio)', example: 'Reading the transcript helps me catch new vocabulary.', exampleVi: 'Đọc bản chép lời giúp tôi bắt được từ vựng mới.' },
        { en: 'subscribe', ipa: '/səbˈskraɪb/', vi: 'đăng ký theo dõi kênh', example: 'I subscribed to three English learning podcasts this month.', exampleVi: 'Tháng này tôi đã đăng ký theo dõi ba kênh podcast học tiếng Anh.' },
      ],
      patterns: [
        {
          en: 'I usually listen to [tech podcasts] while [commuting / doing chores].',
          vi: 'Tôi thường nghe [podcast công nghệ] trong lúc [đi làm / làm việc nhà].',
        },
        {
          en: 'Whenever [an episode is too fast], I [slow down the playback speed or check the transcript].',
          vi: 'Mỗi khi [một tập nói hơi nhanh], tôi [giảm tốc độ phát hoặc xem bản chép lời].',
        },
      ],
      pronunciation: [
        {
          sound: 'episode /ˈep.ɪ.soʊd/ · subscribe /səbˈskraɪb/',
          ipa: '/ˈep.ɪ.soʊd · səbˈskraɪb/',
          tip: { vi: '"episode" nhấn âm 1 É-pơ-sôud; "subscribe" nhấn âm 2 sờb-SKRÁIB.', en: 'Stress EP-uh-sohd on syllable 1 and suhb-SKRYB on syllable 2.' },
          example: 'episode · subscribe · transcript',
        },
      ],
      audioLines: [
        'Listening to podcasts has become my favorite way to practice English during my morning commute.',
        'I recently subscribed to a daily tech show because each episode is only fifteen minutes long.',
        'The host speaks naturally, and whenever I miss a phrase, I check the transcript afterward.',
        'Sometimes I slow the playback speed down slightly so I can hear how words link together.',
        'Turning dead commute time into active listening makes learning feel effortless.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "playback speed" và "transcript".', en: 'Listen to the 5 lines, noting "playback speed" and "transcript".' },
        { vi: 'Nói 3 câu về một kênh podcast hoặc video bạn hay nghe.', en: 'Speak 3 sentences about a podcast or channel you enjoy.' },
      ],
      voicePromptEn: 'I listen to short podcast episodes while commuting, and I check the transcript whenever I miss a new phrase.',
      voicePromptVi: 'Tôi nghe các tập podcast ngắn khi đi làm và xem bản chép lời mỗi khi nghe sót cụm từ mới.',
      nextDayTeaser: { vi: 'Ngày 2: Học qua Video hướng dẫn & Khóa học trực tuyến!', en: 'Day 2: Video tutorials & self-paced online courses!' },
    },
    {
      dayNumber: 2,
      slug: 'video-tutorials-and-online-courses',
      title: { vi: 'Video hướng dẫn & Khóa học trực tuyến', en: 'Video Tutorials & Self-Paced Courses' },
      subtitle: { vi: 'tutorial, subtitles, self-paced, hands-on, bookmark', en: 'Describe how you learn new skills through online videos' },
      goal: {
        vi: 'Nghe hiểu cách chọn khóa học online phù hợp và kết hợp xem video với thực hành.',
        en: 'Understand how learners choose online courses and combine videos with practice.',
      },
      intro: {
        vi: 'Học qua video rất trực quan, nhưng nếu chỉ xem mà không làm theo thì rất dễ quên. Hãy học cách nói về phương pháp học chủ động qua video.',
        en: 'Video tutorials are visual and convenient, yet passive watching fades fast. Let’s talk about active, hands-on video learning.',
      },
      vocab: [
        { en: 'tutorial', ipa: '/tuːˈtɔːr.i.əl/', vi: 'video/bài hướng dẫn từng bước', example: 'I followed a short video tutorial to fix my spreadsheet.', exampleVi: 'Tôi làm theo một video hướng dẫn ngắn để sửa bảng tính.' },
        { en: 'self-paced', ipa: '/ˌselfˈpeɪst/', vi: 'tự học theo nhịp độ cá nhân', example: 'I prefer self-paced courses because my work schedule changes.', exampleVi: 'Tôi thích khóa học tự điều chỉnh tốc độ vì lịch làm việc hay thay đổi.' },
        { en: 'hands-on', ipa: '/ˌhændzˈɑːn/', vi: 'thực hành trực tiếp', example: 'A hands-on project teaches you much faster than slides.', exampleVi: 'Một dự án thực hành trực tiếp giúp bạn học nhanh hơn nhiều so với chỉ xem slide.' },
        { en: 'subtitles', ipa: '/ˈsʌb.taɪ.t̬əlz/', vi: 'phụ đề', example: 'I turn on English subtitles instead of Vietnamese ones.', exampleVi: 'Tôi bật phụ đề tiếng Anh thay vì phụ đề tiếng Việt.' },
      ],
      patterns: [
        {
          en: 'I learn best from [self-paced courses] that include [hands-on exercises].',
          vi: 'Tôi học tốt nhất qua [các khóa tự điều chỉnh tốc độ] có kèm [bài tập thực hành].',
        },
        {
          en: 'Watching with [English subtitles] helps me [connect spelling and pronunciation].',
          vi: 'Xem kèm [phụ đề tiếng Anh] giúp tôi [gắn kết mặt chữ và cách phát âm].',
        },
      ],
      pronunciation: [
        {
          sound: 'tutorial /tuːˈtɔːr.i.əl/ · subtitles /ˈsʌb.taɪ.t̬əlz/',
          ipa: '/tuːˈtɔːr.i.əl · ˈsʌb.taɪ.t̬əlz/',
          tip: { vi: '"tutorial" nhấn âm 2 too-TÓR-i-ồu; "subtitles" nhấn âm 1 SẮB-tai-tồlz.', en: 'Stress too-TOR-ee-uhl on syllable 2 and SUB-tai-tuhlz on syllable 1.' },
          example: 'tutorial · self-paced · subtitles',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you taking an online class for data design right now?' },
        { speaker: 'B', text: 'Yes! I signed up for a self-paced course so I can study after dinner.' },
        { speaker: 'A', text: 'Do you find it hard to stay motivated without a live teacher?' },
        { speaker: 'B', text: 'A little, so I pick courses with hands-on mini projects instead of just long lectures.' },
        { speaker: 'A', text: 'Smart! Do you watch the tutorials with subtitles on?' },
        { speaker: 'B', text: 'Always English subtitles—it keeps me focused and improves my listening at the same time.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về cách bạn học qua video hoặc khóa học online.', en: 'Speak 2 sentences about how you learn from online videos or courses.' },
      ],
      voicePromptEn: 'I prefer self-paced courses with hands-on projects, and I always turn on English subtitles when watching tutorials.',
      voicePromptVi: 'Tôi thích khóa học tự điều chỉnh tốc độ có dự án thực hành, và luôn bật phụ đề tiếng Anh khi xem video hướng dẫn.',
      nextDayTeaser: { vi: 'Ngày 3: Ghi chú hiệu quả & Tránh bẫy "xem thụ động"!', en: 'Day 3: Active note-taking & avoiding passive watching!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w132d2-q1',
            question: { vi: 'Tại sao người B chọn khóa học self-paced?', en: 'Why did Speaker B choose a self-paced course?' },
            options: ['It is free', 'To study after dinner on a flexible schedule', 'It has no homework'],
            correctIndex: 1,
            explanation: { vi: 'Để có thể học sau bữa tối theo lịch riêng.', en: 'To study after dinner.' },
          },
          {
            id: 'w132d2-q2',
            question: { vi: 'Người B thích loại bài học nào để giữ động lực?', en: 'What kind of lessons help Speaker B stay motivated?' },
            options: ['Hands-on mini projects', 'Three-hour lectures', 'Audio-only slides'],
            correctIndex: 0,
            explanation: { vi: 'Các dự án nhỏ thực hành trực tiếp ("hands-on mini projects").', en: 'Hands-on mini projects.' },
          },
          {
            id: 'w132d2-q3',
            question: { vi: 'Người B bật phụ đề gì khi xem hướng dẫn?', en: 'Which subtitles does Speaker B use?' },
            options: ['No subtitles', 'English subtitles', 'Vietnamese subtitles'],
            correctIndex: 1,
            explanation: { vi: 'Luôn bật phụ đề tiếng Anh để tập trung và luyện nghe.', en: 'Always English subtitles.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'active-learning-and-note-taking',
      title: { vi: 'Học chủ động: Ghi chú & Áp dụng ngay', en: 'Active Learning: Note-Taking & Applying' },
      subtitle: { vi: 'take notes, pause and practice, retain, takeaway, passive', en: 'Turn watching videos into real skill retention' },
      goal: {
        vi: 'Nghe hiểu sự khác biệt giữa xem thụ động và học chủ động, cùng mẹo ghi chú ngắn gọn.',
        en: 'Understand the difference between passive watching and active note-taking.',
      },
      intro: {
        vi: 'Xem 5 video liên tiếp mà không dừng lại thực hành gọi là học thụ động ("passive"). Hãy học cách nói về bí quyết ghi nhớ lâu.',
        en: 'Watching five videos in a row without pausing is passive learning. Today we talk about habits that actually stick.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điểm rút ra cốt lõi', example: 'I write down three key takeaways after every video.', exampleVi: 'Tôi viết ra ba điểm rút ra chính sau mỗi video.' },
        { en: 'retain', ipa: '/rɪˈteɪn/', vi: 'ghi nhớ, giữ lại kiến thức', example: 'You retain much more when you summarize in your own words.', exampleVi: 'Bạn nhớ lâu hơn nhiều khi tóm tắt bằng lời của chính mình.' },
        { en: 'passive', ipa: '/ˈpæs.ɪv/', vi: 'thụ động', example: 'Just watching clips without practicing is too passive.', exampleVi: 'Chỉ xem clip mà không thực hành thì quá thụ động.' },
        { en: 'apply', ipa: '/əˈplaɪ/', vi: 'áp dụng', example: 'Try to apply one new tip within twenty-four hours.', exampleVi: 'Hãy thử áp dụng một mẹo mới trong vòng 24 giờ.' },
      ],
      patterns: [
        {
          en: 'Instead of [binge-watching ten lessons], I [pause after each section to take notes].',
          vi: 'Thay vì [xem liền 10 bài], tôi [tạm dừng sau mỗi phần để ghi chú].',
        },
        {
          en: 'The best way to retain what you learn is to [apply it right away].',
          vi: 'Cách tốt nhất để nhớ điều đã học là [áp dụng ngay lập tức].',
        },
      ],
      pronunciation: [
        {
          sound: 'retain /rɪˈteɪn/ · takeaway /ˈteɪk.ə.weɪ/',
          ipa: '/rɪˈteɪn · ˈteɪk.ə.weɪ/',
          tip: { vi: '"retain" nhấn âm 2 ri-TÊN; "takeaway" nhấn âm 1 TẾIK-ơ-wây.', en: 'Stress re-TAYN on syllable 2 and TAYK-uh-way on syllable 1.' },
          example: 'retain · takeaway · apply',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I watched ten Python videos last weekend, yet I still froze when I opened a blank file.' },
        { speaker: 'B', text: 'That happens to everyone! Watching without pausing feels productive, but it is actually pretty passive.' },
        { speaker: 'A', text: 'So how do you actually retain what you watch?' },
        { speaker: 'B', text: 'I pause every five minutes, write down two takeaways in my own words, and test the code myself.' },
        { speaker: 'A', text: 'That makes sense—slowing down helps you apply it right away.' },
        { speaker: 'B', text: 'Exactly. One practiced lesson beats ten watched ones.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về cách bạn ghi chú và áp dụng kiến thức từ video.', en: 'Speak 2 sentences about how you take notes and apply video lessons.' },
      ],
      voicePromptEn: 'Instead of watching ten lessons passively, I pause to write key takeaways in my own words and apply them right away.',
      voicePromptVi: 'Thay vì xem 10 bài thụ động, tôi tạm dừng để viết các ý chính bằng lời mình và áp dụng ngay.',
      nextDayTeaser: { vi: 'Ngày 4: Lớp học trực tuyến tương tác & Thảo luận nhóm online!', en: 'Day 4: Live online classes & interactive workshops!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w132d3-q1',
            question: { vi: 'Vấn đề của người A sau khi xem 10 video là gì?', en: 'What happened after Speaker A watched ten videos?' },
            options: ['Forgot everything when opening a blank file', 'Finished a full app', 'Got bored of coding'],
            correctIndex: 0,
            explanation: { vi: 'Vẫn bị đơ ("froze") khi mở file trống để tự làm.', en: 'Speaker A froze when opening a blank file.' },
          },
          {
            id: 'w132d3-q2',
            question: { vi: 'Người B làm gì mỗi 5 phút khi xem video học?', en: 'What does Speaker B do every five minutes?' },
            options: ['Skips to the end', 'Pauses, writes takeaways, and tests it', 'Switches to music'],
            correctIndex: 1,
            explanation: { vi: 'Tạm dừng, viết ý chính bằng lời mình và tự thử nghiệm.', en: 'Pauses, writes takeaways, and tests it.' },
          },
          {
            id: 'w132d3-q3',
            question: { vi: 'Câu kết của người B có ý gì?', en: 'What does Speaker B mean at the end?' },
            options: ['Watch faster at 2x speed', 'One practiced lesson beats ten watched ones', 'Never watch tutorials'],
            correctIndex: 1,
            explanation: { vi: 'Một bài có thực hành hơn hẳn mười bài chỉ xem.', en: 'One practiced lesson beats ten watched ones.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'live-webinars-and-online-communities',
      title: { vi: 'Lớp học trực tiếp, Webinar & Cộng đồng học tập', en: 'Live Workshops, Webinars & Study Communities' },
      subtitle: { vi: 'webinar, Q&A, breakout room, accountability, replay', en: 'Compare live sessions with recorded courses' },
      goal: {
        vi: 'Nghe hiểu ưu điểm của lớp học trực tiếp (hỏi đáp, nhóm thảo luận) và cách tận dụng bản ghi lại (replay).',
        en: 'Understand the benefits of live sessions, Q&A, and community accountability.',
      },
      intro: {
        vi: 'Ngoài video quay sẵn, các buổi webinar trực tiếp và phòng thảo luận nhỏ ("breakout rooms") giúp bạn hỏi đáp và giữ động lực.',
        en: 'Beyond recorded videos, live webinars and breakout rooms let you ask questions and stay accountable.',
      },
      vocab: [
        { en: 'webinar', ipa: '/ˈweb.ɪ.nɑːr/', vi: 'hội thảo trực tuyến', example: 'I joined a free webinar on remote interview skills.', exampleVi: 'Tôi tham gia một hội thảo trực tuyến miễn phí về kỹ năng phỏng vấn từ xa.' },
        { en: 'Q&A', ipa: '/ˌkjuː.ənˈeɪ/', vi: 'phần hỏi – đáp', example: 'Save your questions for the live Q&A at the end.', exampleVi: 'Hãy để dành câu hỏi cho phần hỏi đáp trực tiếp cuối buổi nhé.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'tính kỷ luật / có người đồng hành nhắc nhở', example: 'A weekly study group gives me great accountability.', exampleVi: 'Nhóm học hằng tuần giúp tôi giữ kỷ luật rất tốt.' },
        { en: 'replay', ipa: '/ˈriː.pleɪ/', vi: 'bản phát lại / video ghi hình lại', example: 'If you miss the live session, you can watch the replay.', exampleVi: 'Nếu lỡ buổi trực tiếp, bạn có thể xem lại bản ghi hình.' },
      ],
      patterns: [
        {
          en: 'The best part of [live workshops] is [asking questions during Q&A].',
          vi: 'Điểm hay nhất của [buổi học trực tiếp] là [được đặt câu hỏi trong phần hỏi đáp].',
        },
        {
          en: 'Even if I miss the live session, having [the replay] keeps me on track.',
          vi: 'Kể cả khi lỡ buổi trực tiếp, việc có [bản ghi lại] vẫn giúp tôi theo kịp.',
        },
      ],
      pronunciation: [
        {
          sound: 'webinar /ˈweb.ɪ.nɑːr/ · accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/ˈweb.ɪ.nɑːr · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: '"webinar" nhấn âm 1 WÉ-bi-nar; "accountability" nhấn âm -BÍ-lơ-ti.', en: 'Stress WE-bi-nar on syllable 1 and uh-kown-tuh-BI-luh-tee on BI.' },
          example: 'webinar · Q&A · accountability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you join the live design webinar yesterday evening?' },
        { speaker: 'B', text: 'I caught the second half and stayed for the Q&A—it was super practical.' },
        { speaker: 'A', text: 'Oh, I had to work late! Is there a replay available?' },
        { speaker: 'B', text: 'Yes, they emailed the replay link this morning, plus the slides.' },
        { speaker: 'A', text: 'Awesome. Do you prefer live workshops or recorded courses?' },
        { speaker: 'B', text: 'Live ones! Discussing ideas in breakout rooms gives me way more accountability.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu so sánh giữa lớp trực tiếp và video quay sẵn.', en: 'Speak 2 sentences comparing live workshops and recorded videos.' },
      ],
      voicePromptEn: 'I enjoy live webinars because of the Q&A and breakout rooms, though watching the replay is also super convenient.',
      voicePromptVi: 'Tôi thích hội thảo trực tuyến vì có phần hỏi đáp và phòng thảo luận nhỏ, dù xem lại bản ghi hình cũng rất tiện.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về thói quen tự học online của bạn!', en: 'Day 5: 60-second talk on your online learning routine!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w132d4-q1',
            question: { vi: 'Người B đã kịp tham gia phần nào của buổi webinar?', en: 'Which part of the webinar did Speaker B catch?' },
            options: ['Only the intro', 'The second half and Q&A', 'None of it'],
            correctIndex: 1,
            explanation: { vi: 'Tham gia nửa sau và ở lại phần hỏi đáp Q&A.', en: 'The second half and the Q&A.' },
          },
          {
            id: 'w132d4-q2',
            question: { vi: 'Người A có thể xem lại buổi học bằng cách nào?', en: 'How can Speaker A catch up on the session?' },
            options: ['Watch the emailed replay link', 'Wait until next year', 'Read a textbook'],
            correctIndex: 0,
            explanation: { vi: 'Ban tổ chức đã gửi link bản ghi lại ("replay link") kèm slide.', en: 'Watch the emailed replay link.' },
          },
          {
            id: 'w132d4-q3',
            question: { vi: 'Tại sao người B thích lớp trực tiếp hơn?', en: 'Why does Speaker B prefer live workshops?' },
            options: ['They are shorter', 'Breakout rooms give more accountability', 'No internet needed'],
            correctIndex: 1,
            explanation: { vi: 'Thảo luận trong breakout rooms giúp có kỷ luật đồng hành ("accountability").', en: 'Breakout rooms give more accountability.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'online-learning-monologue',
      title: { vi: 'Bài nói 60 giây: Cách tôi tự học qua mạng', en: '60-Second Talk: How I Learn Online' },
      subtitle: { vi: 'Tổng hợp podcast, tutorial, ghi chú chủ động và cộng đồng', en: 'Present your personal online learning system' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây thói quen nghe podcast, xem video học và cách ghi nhớ.',
        en: 'Present your podcast, video, and active note-taking routine in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn kể một mạch tự nhiên về hệ thống tự học số của riêng mình.',
        en: 'Day 5 brings Week 132 together into a smooth description of your personal learning system.',
      },
      vocab: [
        { en: 'stay consistent', ipa: '/steɪ kənˈsɪs.tənt/', vi: 'duy trì đều đặn', example: 'Short daily episodes help me stay consistent.', exampleVi: 'Các tập ngắn hằng ngày giúp tôi duy trì đều đặn.' },
      ],
      patterns: [
        {
          en: 'To stay consistent with learning, I combine [short podcasts], [hands-on tutorials], and [active notes].',
          vi: 'Để duy trì việc học đều đặn, tôi kết hợp [podcast ngắn], [video thực hành] và [ghi chú chủ động].',
        },
      ],
      pronunciation: [
        {
          sound: 'transcript · tutorial · takeaway',
          ipa: '/ˈtræn.skrɪpt · tuːˈtɔːr.i.əl · ˈteɪk.ə.weɪ/',
          tip: { vi: 'Đọc rõ phụ âm cuối để câu nói nghe sắc nét ở tốc độ tự nhiên.', en: 'Keep final consonants crisp at natural speaking speed.' },
          example: 'transcript · tutorial · takeaway',
        },
      ],
      audioLines: [
        'Online learning works best for me when I keep it simple and consistent.',
        'During my morning commute, I listen to short podcast episodes and check the transcript for new phrases.',
        'In the evening, I prefer self-paced video tutorials with English subtitles and hands-on exercises.',
        'Instead of watching passively, I pause to write three key takeaways in my own words.',
        'Joining a live webinar once a week also gives me great accountability and a chance to ask questions.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nắm bố cục Sáng – Tối – Cuối tuần.', en: 'Listen twice and note the Morning – Evening – Weekly structure.' },
        { vi: 'Tự nói 45–60 giây về cách bạn tự học trực tuyến.', en: 'Record a 45–60 second talk on your online learning routine.' },
      ],
      voicePromptEn: 'I listen to short podcasts while commuting, watch self-paced tutorials with subtitles, and write key takeaways to retain what I learn.',
      voicePromptVi: 'Tôi nghe podcast ngắn khi đi làm, xem video hướng dẫn có phụ đề và viết ý chính để nhớ lâu những gì đã học.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Podcast & Học trực tuyến!', en: 'Day 6: Speed Drill on Podcasts & Online Learning!' },
    },
    {
      dayNumber: 6,
      slug: 'week132-speed-drill',
      title: { vi: 'Phản xạ nhanh: Podcast & Học tập trực tuyến', en: 'Speed Drill: Online Learning' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi được hỏi về podcast, phụ đề, ghi chú và học trực tiếp vs quay sẵn.',
        en: 'Answer questions on podcasts, subtitles, note-taking, and live classes swiftly.',
      },
      intro: {
        vi: 'Trả lời thành câu đầy đủ, có giải thích ngắn gọn.',
        en: 'Give complete-sentence answers with a brief explanation.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điểm rút ra chính', example: 'Write down your main takeaways.', exampleVi: 'Hãy viết ra các điểm rút ra chính.' },
      ],
      patterns: [
        {
          en: 'I prefer [X] because it helps me [retain / practice]...',
          vi: 'Tôi thích [X] hơn vì nó giúp tôi [ghi nhớ / thực hành]...',
        },
      ],
      pronunciation: [
        {
          sound: 'episode · self-paced · retain',
          ipa: '/ˈep.ɪ.soʊd · ˌselfˈpeɪst · rɪˈteɪn/',
          tip: { vi: 'Giữ trọng âm rõ ở "EP-isode", "self-PACED", "re-TAIN".', en: 'Keep clear stress on EP-isode, self-PACED, and re-TAIN.' },
          example: 'episode · self-paced · retain',
        },
      ],
      audioLines: [
        'How do you remember what you watch in tutorials? Pause often, write takeaways, and practice right away!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Self-paced courses give me flexibility, while live Q&A sessions and study groups give me accountability.',
      voicePromptVi: 'Khóa học tự điều chỉnh tốc độ cho tôi sự linh hoạt, còn phần hỏi đáp trực tiếp và nhóm học giúp tôi giữ kỷ luật.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi mẹo học qua podcast & video với bạn!', en: 'Day 7: Role-play swapping online learning tips with a friend!' },
      speedDrill: [
        {
          id: 'w132-sd1',
          questionEn: 'When do you usually listen to podcasts?',
          questionVi: 'Bạn thường nghe podcast vào lúc nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I usually listen to short episodes during my commute or while doing chores.',
          hintVi: 'Dùng "episodes" và "commute".',
        },
        {
          id: 'w132-sd2',
          questionEn: 'What helps if a podcast host speaks too fast?',
          questionVi: 'Điều gì giúp ích nếu người dẫn podcast nói quá nhanh?',
          responseSeconds: 5,
          modelAnswerEn: 'I slow down the playback speed slightly or read the transcript afterward.',
          hintVi: 'Dùng "playback speed" và "transcript".',
        },
        {
          id: 'w132-sd3',
          questionEn: 'Why are English subtitles useful when watching tutorials?',
          questionVi: 'Tại sao phụ đề tiếng Anh lại hữu ích khi xem video hướng dẫn?',
          responseSeconds: 5,
          modelAnswerEn: 'They help you catch new vocabulary and connect spelling with pronunciation.',
          hintVi: 'Nhắc "subtitles" và "vocabulary" hoặc "pronunciation".',
        },
        {
          id: 'w132-sd4',
          questionEn: 'How do you avoid passive watching?',
          questionVi: 'Làm sao để tránh xem video một cách thụ động?',
          responseSeconds: 5,
          modelAnswerEn: 'I pause every few minutes, write key takeaways, and practice hands-on.',
          hintVi: 'Dùng "takeaways" và "hands-on".',
        },
        {
          id: 'w132-sd5',
          questionEn: 'What is the advantage of a live webinar over a recorded video?',
          questionVi: 'Ưu điểm của hội thảo trực tiếp so với video quay sẵn là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'You can ask questions during the Q&A and stay accountable with other learners.',
          hintVi: 'Dùng "Q&A" và "accountability".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week132-roleplay-learning-tips',
      title: { vi: 'Nhập vai: Chia sẻ bí quyết học qua Podcast & Video', en: 'Role-Play: Swapping Online Learning Tips' },
      subtitle: { vi: '8 lượt hội thoại cùng bạn học Sophie', en: '8-turn conversation with study buddy Sophie' },
      goal: {
        vi: 'Gợi ý cách nghe podcast hiệu quả, dùng phụ đề hợp lý và chuyển từ xem thụ động sang thực hành chủ động.',
        en: 'Recommend podcast strategies, smart subtitle use, and active note-taking.',
      },
      intro: {
        vi: 'Sophie muốn luyện nghe và học kỹ năng mới qua mạng nhưng hay bị nản hoặc xem xong quên hết. Hãy chia sẻ kinh nghiệm thực tế của bạn nhé.',
        en: 'Sophie wants to learn through podcasts and online videos but keeps forgetting what she watches. Share your practical routine.',
      },
      vocab: [
        { en: 'binge-watch', ipa: '/ˈbɪndʒ.wɑːtʃ/', vi: 'xem liên tục không nghỉ', example: 'Do not binge-watch ten tutorials in one night.', exampleVi: 'Đừng xem liền tù tì 10 video hướng dẫn trong một tối.' },
      ],
      patterns: [
        {
          en: 'Try [slowing down the playback speed] and [writing three takeaways] after each lesson.',
          vi: 'Thử [giảm tốc độ phát] và [viết 3 ý chính] sau mỗi bài học xem.',
        },
      ],
      pronunciation: [
        {
          sound: 'episode · tutorial · accountability',
          ipa: '/ˈep.ɪ.soʊd · tuːˈtɔːr.i.əl · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ âm điệu hào hứng, thân thiện như đang chia sẻ với bạn.', en: 'Keep an encouraging, friendly tone.' },
          example: 'episode · tutorial · accountability',
        },
      ],
      audioLines: [
        'Try picking shorter episodes, using the transcript, and pausing to practice hands-on.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sophie và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sophie and self-rate.' },
      ],
      voicePromptEn: 'Pick short podcast episodes, use English subtitles on tutorials, and pause to write takeaways so your learning stays active.',
      voicePromptVi: 'Hãy chọn tập podcast ngắn, bật phụ đề tiếng Anh khi xem hướng dẫn và tạm dừng viết ý chính để việc học luôn chủ động.',
      nextDayTeaser: { vi: 'Tuần 133: Giao tiếp qua video call chuyên nghiệp!', en: 'Week 133: Video Call Etiquette & Audio Issues!' },
      rolePlay: {
        scenario: { vi: 'Cà phê cuối tuần với bạn học Sophie bàn về cách nghe podcast và học video online hiệu quả.', en: 'Weekend coffee chat with friend Sophie about getting more out of podcasts and online courses.' },
        partnerName: 'Sophie',
        learnerRole: 'Chính bạn (Study Buddy)',
        lines: [
          { speaker: 'partner', en: 'I really want to learn from English podcasts during my commute, but the hosts always seem to talk so fast!', vi: 'Mình rất muốn học qua podcast tiếng Anh lúc đi làm, nhưng người dẫn lúc nào cũng nói nhanh quá!' },
          { speaker: 'learner', en: 'I felt the same at first! Try picking shorter episodes, adjusting the playback speed slightly, and checking the transcript.', vi: 'Ban đầu mình cũng thấy vậy! Bạn thử chọn tập ngắn hơn, chỉnh tốc độ phát chậm lại chút và xem bản chép lời nhé.', hint: { vi: 'Gợi ý "episodes", "playback speed" và "transcript".', en: 'Suggest episodes, playback speed, and transcripts.' } },
          { speaker: 'partner', en: 'Oh, slowing the playback speed a tiny bit is smart. What about online video courses—do you use subtitles?', vi: 'Ồ, giảm tốc độ phát một chút hay đấy. Còn khóa học video online thì sao—bạn có bật phụ đề không?' },
          { speaker: 'learner', en: 'Yes, I turn on English subtitles on self-paced tutorials so I can connect spelling with pronunciation.', vi: 'Có chứ, mình bật phụ đề tiếng Anh trên các bài hướng dẫn tự học để nối mặt chữ với cách phát âm.', hint: { vi: 'Nhắc "English subtitles" và "self-paced".', en: 'Mention English subtitles and self-paced courses.' } },
          { speaker: 'partner', en: 'My biggest problem is watching five tutorials in a row and forgetting everything the next day.', vi: 'Vấn đề lớn nhất của mình là xem liền 5 bài hướng dẫn rồi hôm sau quên sạch.' },
          { speaker: 'learner', en: 'That is because binge-watching is too passive. Pause every few minutes, write key takeaways, and do a hands-on exercise.', vi: 'Tại vì xem liền tù tì quá thụ động đấy. Hãy dừng mỗi vài phút, viết ý chính và làm bài thực hành trực tiếp.', hint: { vi: 'Dùng "passive", "takeaways" và "hands-on".', en: 'Use "passive", "takeaways", and "hands-on".' } },
          { speaker: 'partner', en: 'Got it! Do you ever join live webinars too, or only recorded lessons?', vi: 'Hiểu rồi! Bạn có bao giờ tham gia hội thảo trực tiếp không hay chỉ học video quay sẵn?' },
          { speaker: 'learner', en: 'Both! Live workshops give me great accountability and Q&A time, and if I miss one I just watch the replay.', vi: 'Cả hai luôn! Lớp trực tiếp cho mình kỷ luật đồng hành và phần hỏi đáp, còn lỡ buổi nào thì mình xem lại bản ghi.', hint: { vi: 'Dùng "accountability", "Q&A" và "replay".', en: 'Use "accountability", "Q&A", and "replay".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w132-c1', label: { vi: 'Dùng chuẩn từ vựng học tập số (episode, transcript, subtitles, takeaway)', en: 'Accurate online-learning vocabulary' }, description: { vi: 'Dùng tự nhiên ít nhất 4 từ/cụm của tuần.', en: 'Used at least 4 target terms naturally.' }, maxPoints: 5 },
        { id: 'w132-c2', label: { vi: 'Đưa giải pháp thiết thực cho từng vấn đề của người nghe', en: 'Practical solutions for each challenge' }, description: { vi: 'Giải quyết được vấn đề tốc độ nói, xem thụ động và giữ kỷ luật.', en: 'Addressed speed, passive watching, and consistency.' }, maxPoints: 5 },
        { id: 'w132-c3', label: { vi: 'Phát âm rõ episode, tutorial, accountability', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm và âm cuối rõ ràng.', en: 'Clear stress and endings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_133 = buildWeekLessons({
  weekNumber: 133,
  level: 'Level A2→B1',
  weekTitleVi: 'Giao tiếp qua video call chuyên nghiệp',
  weekTitleEn: 'Video Call Etiquette & Audio Issues',
  days: [
    {
      dayNumber: 1,
      slug: 'troubleshooting-audio-and-video',
      title: { vi: 'Xử lý sự cố Âm thanh & Đường truyền khi Video Call', en: 'Troubleshooting Audio & Connection Glitches' },
      subtitle: { vi: 'frozen, lagging, echo, muted, choppy', en: 'Report and fix call glitches smoothly and politely' },
      goal: {
        vi: 'Nói được ngay các câu lịch sự khi mic bị tắt, tiếng bị vang, hình bị đứng hoặc mạng giật.',
        en: 'Politely flag muted mics, echo, frozen screens, and choppy audio during calls.',
      },
      intro: {
        vi: 'Tuần 133 giúp bạn làm chủ mọi cuộc họp video call bằng tiếng Anh: từ báo lỗi âm thanh lịch sự, chia sẻ màn hình mượt mà đến phép lịch sự khi họp online.',
        en: 'Week 133 prepares you for smooth video calls: handling audio glitches, sharing screens, and practicing professional etiquette.',
      },
      vocab: [
        { en: 'you are on mute', ipa: '/jʊr ɑːn mjuːt/', vi: 'bạn đang tắt mic kìa', example: 'Sorry to interrupt—I think you are on mute.', exampleVi: 'Xin lỗi đã ngắt lời—hình như bạn đang tắt mic ạ.' },
        { en: 'choppy', ipa: '/ˈtʃɑː.pi/', vi: 'bị giật, đứt quãng (âm thanh)', example: 'Your audio is a bit choppy—could you repeat that?', exampleVi: 'Tiếng của bạn hơi bị giật—bạn nhắc lại giúp mình được không?' },
        { en: 'echo', ipa: '/ˈek.oʊ/', vi: 'tiếng vang / vọng lại', example: 'There is a strong echo; could everyone else mute their mics?', exampleVi: 'Đang bị vọng tiếng khá rõ; mọi người tắt mic giúp nhé?' },
        { en: 'frozen', ipa: '/ˈfroʊ.zən/', vi: 'bị đứng hình, đơ màn hình', example: 'Your video looks frozen, though I can still hear you.', exampleVi: 'Hình của bạn đang bị đứng, nhưng mình vẫn nghe thấy tiếng.' },
        { en: 'rejoin', ipa: '/ˌriːˈdʒɔɪn/', vi: 'vào lại cuộc gọi', example: 'Let me leave and rejoin the call to fix my mic.', exampleVi: 'Để mình thoát ra rồi vào lại cuộc gọi để sửa mic.' },
      ],
      patterns: [
        {
          en: 'Sorry to interrupt, but [your audio is cutting out / you are on mute].',
          vi: 'Xin lỗi đã ngắt lời, nhưng [tiếng của bạn đang bị đứt / bạn đang tắt mic].',
        },
        {
          en: 'Let me [turn off my camera / rejoin the call] to improve the connection.',
          vi: 'Để tôi [tắt camera / vào lại cuộc gọi] cho đường truyền ổn định hơn nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'echo /ˈek.oʊ/ · choppy /ˈtʃɑː.pi/',
          ipa: '/ˈek.oʊ · ˈtʃɑː.pi/',
          tip: { vi: '"echo" đọc là ÉK-ôu (âm /k/, không đọc "ê-chô"); "choppy" đọc là CHÓ-pi.', en: 'Pronounce "echo" with /k/ (EK-oh), and "choppy" as CHAW-pee.' },
          example: 'echo · choppy · frozen · on mute',
        },
      ],
      audioLines: [
        'Before we start, let me do a quick mic check—can everyone hear me clearly?',
        'Oh, Mark, sorry to interrupt, I think you are on mute.',
        'Thanks! Actually, your audio is a bit choppy right now, and your video looks frozen.',
        'There is also a slight echo, so wearing headphones usually helps.',
        'If the connection drops again, I will leave and rejoin right away.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý giọng điệu lịch sự khi báo lỗi.', en: 'Listen to the 5 lines, noting the polite tone for reporting glitches.' },
        { vi: 'Nói 3 câu báo mic tắt, tiếng bị giật và đề nghị tắt camera cho mượt.', en: 'Speak 3 sentences flagging a muted mic, choppy audio, and turning off video.' },
      ],
      voicePromptEn: 'Sorry to interrupt, your audio is a bit choppy and your screen is frozen—try turning off your camera or rejoining.',
      voicePromptVi: 'Xin lỗi đã ngắt lời, tiếng của bạn hơi bị giật và màn hình bị đứng—bạn thử tắt camera hoặc vào lại xem sao.',
      nextDayTeaser: { vi: 'Ngày 2: Chia sẻ màn hình & Trình bày slide qua Zoom/Meet!', en: 'Day 2: Screen sharing & presenting slides smoothly!' },
    },
    {
      dayNumber: 2,
      slug: 'screen-sharing-and-presenting',
      title: { vi: 'Chia sẻ màn hình & Điều phối phần trình bày', en: 'Screen Sharing & Presenting Smoothly' },
      subtitle: { vi: 'share my screen, slide deck, zoom in, cursor, chat box', en: 'Guide listeners clearly while sharing your screen' },
      goal: {
        vi: 'Nghe hiểu và sử dụng thành thạo các câu điều phối khi chia sẻ màn hình và trình chiếu slide.',
        en: 'Manage screen sharing, zooming in, and chat links smoothly on video calls.',
      },
      intro: {
        vi: 'Chia sẻ nhầm cửa sổ hay quên phóng to chữ nhỏ là chuyện rất hay gặp. Học ngay các cụm từ xử lý chuyên nghiệp.',
        en: 'Sharing the wrong window or tiny text happens to everyone. Let’s practice smooth screen-sharing phrases.',
      },
      vocab: [
        { en: 'share my screen', ipa: '/ʃer maɪ skriːn/', vi: 'chia sẻ màn hình', example: 'Let me share my screen—can you see the slide deck now?', exampleVi: 'Để mình chia sẻ màn hình nhé—mọi người thấy slide chưa ạ?' },
        { en: 'zoom in', ipa: '/zuːm ɪn/', vi: 'phóng to vào', example: 'Could you zoom in a bit? The numbers are hard to read.', exampleVi: 'Bạn phóng to lên chút được không? Số hơi khó đọc.' },
        { en: 'full screen', ipa: '/fʊl skriːn/', vi: 'toàn màn hình', example: 'Let me switch to full screen so it is easier to see.', exampleVi: 'Để mình chuyển sang chế độ toàn màn hình cho dễ nhìn.' },
        { en: 'drop in the chat', ipa: '/drɑːp ɪn ðə tʃæt/', vi: 'gửi vào khung chat', example: 'I will drop the document link in the chat right now.', exampleVi: 'Mình sẽ gửi đường link tài liệu vào khung chat ngay bây giờ.' },
      ],
      patterns: [
        {
          en: 'Can everyone see [my screen] okay, or should I [zoom in a little]?',
          vi: 'Mọi người nhìn [màn hình của mình] rõ không, hay mình nên [phóng to thêm chút]?',
        },
        {
          en: 'I will [drop the link in the chat] so you can [follow along].',
          vi: 'Mình sẽ [gửi link vào khung chat] để mọi người [theo dõi cùng].',
        },
      ],
      pronunciation: [
        {
          sound: 'share my screen · zoom in',
          ipa: '/ʃer maɪ skriːn · zuːm ɪn/',
          tip: { vi: 'Đọc rõ /ʃ/ ở "share" và nối /m/ sang /ɪ/ trong "zoom in".', en: 'Keep /ʃ/ clear in "share" and link /m/ into /ɪ/ in "zoom in".' },
          example: 'share my screen · zoom in · full screen',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am ready to walk through the monthly numbers. Let me share my screen.' },
        { speaker: 'B', text: 'We can see your spreadsheet, though the font is pretty small.' },
        { speaker: 'A', text: 'Oh, thanks for telling me! Let me zoom in and switch to full screen.' },
        { speaker: 'B', text: 'Much better! Could you also drop the link in the chat?' },
        { speaker: 'A', text: 'Done—just posted it in the chat box. Can you see the chart on tab two?' },
        { speaker: 'B', text: 'Yes, crystal clear now. Go ahead!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu kiểm tra xem người nghe đã thấy màn hình và phóng to chưa.', en: 'Speak 2 sentences checking screen visibility and zooming in.' },
      ],
      voicePromptEn: 'Let me share my screen and zoom in a bit—I also dropped the file link in the chat so you can follow along.',
      voicePromptVi: 'Để mình chia sẻ màn hình và phóng to lên chút—mình cũng đã gửi link file vào khung chat để mọi người theo dõi cùng.',
      nextDayTeaser: { vi: 'Ngày 3: Phép lịch sự khi họp Video Call (Camera, Nền ảo & Ngắt lời)!', en: 'Day 3: Video call etiquette—camera, background & turn-taking!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w133d2-q1',
            question: { vi: 'Ban đầu người B gặp khó khăn gì khi xem màn hình?', en: 'What issue did Speaker B notice at first?' },
            options: ['Wrong file', 'The font was too small', 'Audio was muted'],
            correctIndex: 1,
            explanation: { vi: 'Cỡ chữ trên bảng tính khá nhỏ ("the font is pretty small").', en: 'The font was pretty small.' },
          },
          {
            id: 'w133d2-q2',
            question: { vi: 'Người A đã làm gì để dễ nhìn hơn?', en: 'What did Speaker A do to fix it?' },
            options: ['Zoomed in and switched to full screen', 'Sent an email instead', 'Closed the spreadsheet'],
            correctIndex: 0,
            explanation: { vi: 'Phóng to ("zoom in") và chuyển sang toàn màn hình ("full screen").', en: 'Zoomed in and switched to full screen.' },
          },
          {
            id: 'w133d2-q3',
            question: { vi: 'Người A còn làm thêm gì theo yêu cầu của người B?', en: 'What else did Speaker A do?' },
            options: ['Dropped the link in the chat', 'Muted everyone', 'Recorded the call'],
            correctIndex: 0,
            explanation: { vi: 'Gửi đường link vào khung chat.', en: 'Dropped the link in the chat.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'video-call-etiquette-and-turn-taking',
      title: { vi: 'Phép lịch sự khi họp Online: Camera, Nền & Lượt nói', en: 'Call Etiquette: Camera, Lighting & Turn-Taking' },
      subtitle: { vi: 'background, lighting, raise hand, step away, wrap up', en: 'Sound polite and professional on every video call' },
      goal: {
        vi: 'Nghe hiểu và dùng được các mẫu câu lịch sự khi xin phép tắt camera, giơ tay phát biểu và kết thúc cuộc họp.',
        en: 'Use polite phrases for camera etiquette, turn-taking, and wrapping up calls.',
      },
      intro: {
        vi: 'Họp online dễ bị nói đè lên nhau hoặc mất tự nhiên nếu không biết cách xin phép. Hôm nay bạn học các câu lịch sự chuẩn quốc tế.',
        en: 'Video calls can feel awkward when people talk over each other. Learn polite phrases for smooth turn-taking and etiquette.',
      },
      vocab: [
        { en: 'background noise', ipa: '/ˈbæk.ɡraʊnd nɔɪz/', vi: 'tiếng ồn xung quanh / tạp âm', example: 'Please mute when not speaking to cut down background noise.', exampleVi: 'Vui lòng tắt mic khi không nói để giảm tiếng ồn xung quanh.' },
        { en: 'talk over each other', ipa: '/tɔːk ˈoʊ.vɚ iːtʃ ˈʌð.ɚ/', vi: 'nói đè lên nhau', example: 'Use the raise-hand button so we do not talk over each other.', exampleVi: 'Hãy dùng nút giơ tay để chúng ta không nói đè lên nhau.' },
        { en: 'step away', ipa: '/step əˈweɪ/', vi: 'rời chỗ một lát', example: 'Excuse me, I need to step away for two minutes.', exampleVi: 'Xin phép, tôi cần rời chỗ hai phút ạ.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'tóm lại, kết thúc (cuộc họp)', example: 'Let us wrap up with our action items for Friday.', exampleVi: 'Hãy chốt lại các đầu việc cần làm cho thứ Sáu nhé.' },
      ],
      patterns: [
        {
          en: 'I am going to [keep my camera off] for a moment because [my connection is unstable].',
          vi: 'Tôi xin phép [tắt camera] một lát vì [mạng hơi chập chờn].',
        },
        {
          en: 'Sorry, go ahead—I did not mean to [talk over you].',
          vi: 'Xin lỗi, bạn nói tiếp đi—tôi không cố ý [nói đè lên bạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'background noise · wrap up',
          ipa: '/ˈbæk.ɡraʊnd nɔɪz · ræp ʌp/',
          tip: { vi: 'Trong "wrap up", chữ "w" câm, đọc là RÁP-ắp và nối âm /p/ sang /ʌ/.', en: 'The "w" in "wrap" is silent: link /p/ smoothly into "up" (RAP-up).' },
          example: 'background noise · step away · wrap up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey everyone, thanks for joining on time! Could everyone mute when not speaking to avoid background noise?' },
        { speaker: 'B', text: 'Sure thing! Also, I will keep my camera off for a bit because my Wi-Fi is unstable today.' },
        { speaker: 'A', text: 'Totally fine. Oh, sorry—go ahead, Sam, I did not mean to talk over you.' },
        { speaker: 'B', text: 'No worries! I just wanted to ask one quick question before I step away for a delivery.' },
        { speaker: 'A', text: 'Of course, ask away! Then we will wrap up in five minutes.' },
        { speaker: 'B', text: 'Great, I will drop my notes in the chat right after.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu xin phép tắt camera hoặc nhường lượt nói lịch sự.', en: 'Speak 2 sentences politely explaining camera-off or yielding a turn.' },
      ],
      voicePromptEn: 'Sorry, go ahead—I did not mean to talk over you. Also, I will keep my camera off briefly because my Wi-Fi is unstable.',
      voicePromptVi: 'Xin lỗi, bạn nói tiếp đi—mình không cố ý nói đè đâu. À mình xin tắt camera một lát vì Wi-Fi hơi chập chờn.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết bị & Mẹo họp Online sắc nét (Tai nghe, Ánh sáng)!', en: 'Day 4: Simple gear & lighting tips for clearer calls!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w133d3-q1',
            question: { vi: 'Tại sao người B xin tắt camera một lát?', en: 'Why does Speaker B keep the camera off briefly?' },
            options: ['Bad lighting', 'Unstable Wi-Fi', 'Eating lunch'],
            correctIndex: 1,
            explanation: { vi: 'Do mạng Wi-Fi hôm nay hơi chập chờn ("Wi-Fi is unstable").', en: 'Because the Wi-Fi is unstable.' },
          },
          {
            id: 'w133d3-q2',
            question: { vi: 'Người A yêu cầu mọi người làm gì để tránh tạp âm?', en: 'What does Speaker A ask everyone to do to avoid background noise?' },
            options: ['Turn off screens', 'Mute when not speaking', 'Use the chat only'],
            correctIndex: 1,
            explanation: { vi: 'Tắt mic khi không phát biểu.', en: 'Mute when not speaking.' },
          },
          {
            id: 'w133d3-q3',
            question: { vi: 'Người B cần rời chỗ một lát để làm gì?', en: 'Why does Speaker B need to step away briefly?' },
            options: ['To answer a delivery', 'To reboot the router', 'To make coffee'],
            correctIndex: 0,
            explanation: { vi: 'Ra nhận hàng giao ("for a delivery").', en: 'For a delivery.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'improving-call-quality-setup',
      title: { vi: 'Cải thiện chất lượng cuộc gọi: Tai nghe, Mic & Ánh sáng', en: 'Upgrading Call Quality: Audio & Lighting' },
      subtitle: { vi: 'headset, built-in mic, eye level, backlight, bandwidth', en: 'Explain simple setup fixes for clearer meetings' },
      goal: {
        vi: 'Nghe hiểu các mẹo đơn giản giúp hình ảnh và âm thanh cuộc gọi rõ nét hơn mà không tốn kém.',
        en: 'Understand simple, practical tips for better audio, lighting, and camera angle.',
      },
      intro: {
        vi: 'Không cần thiết bị đắt tiền—chỉ cần ngồi đối diện ánh sáng, nâng laptop ngang tầm mắt và dùng tai nghe là cuộc họp chuyên nghiệp hơn hẳn.',
        en: 'You do not need expensive gear—good lighting, eye-level framing, and earbuds make a huge difference.',
      },
      vocab: [
        { en: 'built-in mic', ipa: '/ˌbɪltˈɪn maɪk/', vi: 'micro tích hợp sẵn trên máy', example: 'The laptop’s built-in mic picks up too much keyboard noise.', exampleVi: 'Mic tích hợp trên laptop thu quá nhiều tiếng gõ phím.' },
        { en: 'eye level', ipa: '/aɪ ˈlev.əl/', vi: 'ngang tầm mắt', example: 'Stack two books under your laptop so the camera is at eye level.', exampleVi: 'Kê hai cuốn sách dưới laptop để camera ngang tầm mắt.' },
        { en: 'headset', ipa: '/ˈhed.set/', vi: 'tai nghe có micro', example: 'Using a wired headset instantly stops the echo.', exampleVi: 'Dùng tai nghe có dây kèm mic giúp hết vang tiếng ngay lập tức.' },
        { en: 'bandwidth', ipa: '/ˈbænd.wɪdθ/', vi: 'băng thông mạng', example: 'Closing video streams frees up bandwidth.', exampleVi: 'Tắt các luồng video nặng giúp giải phóng băng thông.' },
      ],
      patterns: [
        {
          en: 'Facing a window instead of sitting with your back to it avoids [dark shadows].',
          vi: 'Ngồi quay mặt về phía cửa sổ thay vì quay lưng lại sẽ tránh được [bóng tối ngược sáng].',
        },
        {
          en: 'Switching from [the built-in mic] to [a headset] makes your voice much clearer.',
          vi: 'Chuyển từ [mic tích hợp] sang [tai nghe có mic] giúp giọng bạn rõ hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'bandwidth /ˈbænd.wɪdθ/ · headset /ˈhed.set/',
          ipa: '/ˈbænd.wɪdθ · ˈhed.set/',
          tip: { vi: '"bandwidth" kết thúc bằng /dθ/ nhẹ; "headset" đọc gọn HÉD-sẹt.', en: 'Finish "bandwidth" cleanly and stress the first syllable of HEAD-set.' },
          example: 'bandwidth · headset · eye level',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your video and audio look super crisp on this call! Did you buy a fancy webcam?' },
        { speaker: 'B', text: 'Not at all—I just changed three small things in my setup.' },
        { speaker: 'A', text: 'Tell me! My image always looks dark and grainy.' },
        { speaker: 'B', text: 'First, sit facing a window instead of having the window behind you. Second, prop your laptop up to eye level.' },
        { speaker: 'A', text: 'And what about the sound?' },
        { speaker: 'B', text: 'Just use a simple headset instead of your built-in mic—zero echo and way less background noise.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu gợi ý cải thiện âm thanh hoặc góc camera.', en: 'Speak 2 sentences suggesting audio or camera setup improvements.' },
      ],
      voicePromptEn: 'To improve call quality without fancy gear, sit facing a window, raise your camera to eye level, and use a headset instead of a built-in mic.',
      voicePromptVi: 'Để cải thiện chất lượng cuộc gọi mà không cần đồ đắt tiền, hãy ngồi đối diện cửa sổ, nâng camera ngang tầm mắt và dùng tai nghe thay cho mic tích hợp.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về thói quen họp Video Call chuyên nghiệp!', en: 'Day 5: 60-second talk on professional video call habits!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w133d4-q1',
            question: { vi: 'Người B có mua webcam đắt tiền không?', en: 'Did Speaker B buy a fancy webcam?' },
            options: ['Yes, a 4K camera', 'No, just changed three setup habits', 'Borrowed one from work'],
            correctIndex: 1,
            explanation: { vi: 'Không, chỉ thay đổi 3 thói quen bố trí góc ngồi.', en: 'No, just changed three small setup things.' },
          },
          {
            id: 'w133d4-q2',
            question: { vi: 'Ánh sáng tốt nhất khi họp là ngồi thế nào?', en: 'How should you sit for better lighting?' },
            options: ['With your back to the window', 'Facing a window', 'In complete darkness'],
            correctIndex: 1,
            explanation: { vi: 'Ngồi quay mặt về phía cửa sổ ("facing a window").', en: 'Sit facing a window.' },
          },
          {
            id: 'w133d4-q3',
            question: { vi: 'Tại sao nên dùng tai nghe thay cho mic tích hợp?', en: 'Why use a headset instead of a built-in mic?' },
            options: ['Zero echo and less background noise', 'Longer battery life', 'Faster typing'],
            correctIndex: 0,
            explanation: { vi: 'Không bị vang tiếng và ít tạp âm hơn hẳn.', en: 'Zero echo and way less background noise.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'video-call-etiquette-monologue',
      title: { vi: 'Bài nói 60 giây: Bí quyết họp Video Call mượt mà', en: '60-Second Talk: Smooth Video Calls' },
      subtitle: { vi: 'Tổng hợp xử lý lỗi, chia sẻ màn hình và phép lịch sự', en: 'Summarize professional video-call habits' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây các thói quen giúp cuộc gọi video chuyên nghiệp và ít sự cố.',
        en: 'Explain how to run smooth, polite video calls in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 ghép toàn bộ từ vựng Tuần 133 thành một bài hướng dẫn ngắn gọn, thực tế.',
        en: 'Day 5 brings Week 133 vocabulary together into a practical 1-minute guide.',
      },
      vocab: [
        { en: 'run smoothly', ipa: '/rʌn ˈsmuːð.li/', vi: 'diễn ra suôn sẻ', example: 'A quick mic check helps the meeting run smoothly.', exampleVi: 'Kiểm tra mic nhanh giúp cuộc họp diễn ra suôn sẻ.' },
      ],
      patterns: [
        {
          en: 'To keep video calls running smoothly, I always check [my audio], [my lighting], and [screen-sharing clarity].',
          vi: 'Để cuộc gọi video diễn ra suôn sẻ, tôi luôn kiểm tra [âm thanh], [ánh sáng] và [độ rõ khi chia sẻ màn hình].',
        },
      ],
      pronunciation: [
        {
          sound: 'choppy · echo · bandwidth',
          ipa: '/ˈtʃɑː.pi · ˈek.oʊ · ˈbænd.wɪdθ/',
          tip: { vi: 'Giữ âm điệu điềm tĩnh, rõ ràng đúng phong thái họp công sở.', en: 'Keep a calm, clear meeting tone.' },
          example: 'choppy · echo · bandwidth',
        },
      ],
      audioLines: [
        'Good video call etiquette saves everyone time and prevents awkward pauses.',
        'Before joining, I put on a headset to avoid echo and sit facing a window at eye level.',
        'During the call, I mute myself when listening so background noise does not distract the speaker.',
        'If someone’s audio gets choppy or they are on mute, I politely let them know right away.',
        'Finally, when sharing my screen, I zoom in on small text and drop key links in the chat before we wrap up.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nắm thứ tự Trước – Trong – Khi chia sẻ màn hình.', en: 'Listen twice and note the Before – During – Screen-sharing flow.' },
        { vi: 'Tự nói 45–60 giây về thói quen họp video call của bạn.', en: 'Record a 45–60 second talk on your video call habits.' },
      ],
      voicePromptEn: 'Before a call, I put on a headset to avoid echo; during the call, I mute background noise and zoom in when sharing my screen.',
      voicePromptVi: 'Trước cuộc gọi tôi đeo tai nghe để tránh vang; trong cuộc gọi tôi tắt mic tránh tạp âm và phóng to khi chia sẻ màn hình.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Video Call!', en: 'Day 6: Speed Drill on Video Call Etiquette!' },
    },
    {
      dayNumber: 6,
      slug: 'week133-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giao tiếp qua Video Call', en: 'Speed Drill: Video Calls' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì trong các tình huống họp online: mic tắt, mạng giật, chia sẻ màn hình, xin rời chỗ.',
        en: 'React instantly to common video call situations in natural English.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang ở trong cuộc họp thật và phản hồi lịch sự, ngắn gọn.',
        en: 'Imagine you are in a live meeting and respond politely and concisely.',
      },
      vocab: [
        { en: 'on mute', ipa: '/ɑːn mjuːt/', vi: 'đang tắt mic', example: 'You are on mute.', exampleVi: 'Bạn đang tắt mic.' },
      ],
      patterns: [
        {
          en: 'Sorry to interrupt—[problem]—could you [solution]?',
          vi: 'Xin lỗi đã ngắt lời—[vấn đề]—bạn có thể [giải pháp] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'rejoin · zoom in · wrap up',
          ipa: '/ˌriːˈdʒɔɪn · zuːm ɪn · ræp ʌp/',
          tip: { vi: 'Nối âm tự nhiên ở "zoom in" và "wrap up".', en: 'Link "zoom in" and "wrap up" smoothly.' },
          example: 'rejoin · zoom in · wrap up',
        },
      ],
      audioLines: [
        'What do you say when someone starts talking with their mic off? Sorry to interrupt—I think you are on mute!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Sorry to interrupt, your audio is choppy—let me drop the link in the chat while you rejoin.',
      voicePromptVi: 'Xin lỗi đã ngắt lời, tiếng bạn bị giật—để mình gửi link vào chat trong lúc bạn vào lại nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai điều phối cuộc họp online có sự cố kỹ thuật!', en: 'Day 7: Role-play hosting a video call with minor tech hiccups!' },
      speedDrill: [
        {
          id: 'w133-sd1',
          questionEn: 'What do you say politely when a teammate forgets to unmute?',
          questionVi: 'Bạn nói thế nào lịch sự khi đồng nghiệp quên bật mic?',
          responseSeconds: 4,
          modelAnswerEn: 'Sorry to interrupt, I think you are on mute.',
          hintVi: 'Dùng "Sorry to interrupt, you are on mute."',
        },
        {
          id: 'w133-sd2',
          questionEn: 'What do you say when someone’s sound is breaking up?',
          questionVi: 'Bạn nói thế nào khi tiếng của ai đó bị đứt quãng?',
          responseSeconds: 5,
          modelAnswerEn: 'Your audio is a bit choppy—could you repeat that or turn off your video?',
          hintVi: 'Dùng "choppy" và đề xuất tắt video/nhắc lại.',
        },
        {
          id: 'w133-sd3',
          questionEn: 'How do you ask someone to make shared text larger?',
          questionVi: 'Bạn nhờ người chia sẻ màn hình phóng to chữ thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Could you zoom in a little bit? The text is a bit small.',
          hintVi: 'Dùng "zoom in".',
        },
        {
          id: 'w133-sd4',
          questionEn: 'How do you stop echo during a group call?',
          questionVi: 'Làm sao để hết tiếng vang trong cuộc gọi nhóm?',
          responseSeconds: 5,
          modelAnswerEn: 'Ask everyone not speaking to mute and wear a headset instead of using a built-in mic.',
          hintVi: 'Nhắc "mute" và "headset".',
        },
        {
          id: 'w133-sd5',
          questionEn: 'How do you politely excuse yourself for two minutes?',
          questionVi: 'Bạn xin phép rời chỗ hai phút thế nào cho lịch sự?',
          responseSeconds: 4,
          modelAnswerEn: 'Excuse me, I need to step away for two minutes—I will be right back.',
          hintVi: 'Dùng "step away".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week133-roleplay-hosting-video-call',
      title: { vi: 'Nhập vai: Họp Online & Xử lý sự cố âm thanh, màn hình', en: 'Role-Play: Handling Glitches on a Client Call' },
      subtitle: { vi: '8 lượt hội thoại chuyên nghiệp cùng đối tác Daniel', en: '8-turn professional video call with Daniel' },
      goal: {
        vi: 'Xử lý mượt mà các sự cố quen thuộc (tắt mic, tiếng vang, chữ nhỏ, mạng yếu) với thái độ chuyên nghiệp.',
        en: 'Handle muted mics, echo, small screen text, and unstable Wi-Fi professionally.',
      },
      intro: {
        vi: 'Bạn đang họp online với đối tác Daniel để trình bày kế hoạch. Vài trục trặc kỹ thuật nhỏ xảy ra—hãy bình tĩnh xử lý như dân chuyên nhé.',
        en: 'You are on a video call with partner Daniel to walk through a plan. Handle a few minor tech hiccups smoothly and professionally.',
      },
      vocab: [
        { en: 'crystal clear', ipa: '/ˈkrɪs.təl klɪr/', vi: 'rõ nét tuyệt đối', example: 'Now your voice is crystal clear!', exampleVi: 'Giờ giọng bạn rõ nét tuyệt đối rồi!' },
      ],
      patterns: [
        {
          en: 'No problem at all—let me [zoom in / drop the link in the chat] so we can [wrap up on time].',
          vi: 'Không vấn đề gì đâu—để mình [phóng to / gửi link vào chat] để tụi mình [kết thúc đúng giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'on mute · zoom in · wrap up',
          ipa: '/ɑːn mjuːt · zuːm ɪn · ræp ʌp/',
          tip: { vi: 'Giữ giọng nói bình tĩnh, thân thiện và tự tin.', en: 'Keep a calm, friendly, confident tone.' },
          example: 'on mute · choppy · zoom in · wrap up',
        },
      ],
      audioLines: [
        'No worries at all—let me zoom in on the slide and drop the link in the chat.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Daniel và tự chấm điểm.', en: 'Complete the 8-turn role-play with Daniel and self-rate.' },
      ],
      voicePromptEn: 'Sorry to interrupt, you are on mute—also let me zoom in on the slides and drop the link in the chat before we wrap up.',
      voicePromptVi: 'Xin lỗi đã ngắt lời, bạn đang tắt mic ạ—để mình phóng to slide và gửi link vào khung chat trước khi mình kết thúc nhé.',
      nextDayTeaser: { vi: 'Tuần 134: Mua thiết bị công nghệ & So sánh thông số!', en: 'Week 134: Comparing Tech Gadgets & Specs!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi video công việc với đối tác Daniel; cùng xử lý vài lỗi mic, hình ảnh và chia sẻ slide.', en: 'A work video call with partner Daniel involving minor mic, audio, and screen-sharing fixes.' },
        partnerName: 'Daniel',
        learnerRole: 'Chính bạn (Presenter)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for hopping on. Wait—you are speaking, right? I cannot hear anything yet.', vi: 'Chào bạn! Cảm ơn đã vào họp. Khoan—bạn đang nói phải không? Mình chưa nghe thấy gì cả.' },
          { speaker: 'learner', en: 'Oh, sorry! I was on mute—can you hear me clearly now?', vi: 'Ồ, xin lỗi bạn! Mình bị tắt mic—giờ bạn nghe rõ chưa ạ?', hint: { vi: 'Xin lỗi và nói "I was on mute".', en: 'Apologize and say you were on mute.' } },
          { speaker: 'partner', en: 'Yes, loud and clear! Wait, there is a slight echo when I speak—do you hear it too?', vi: 'Rồi, to và rõ lắm! Khoan, lúc mình nói có hơi bị vang—bạn có nghe thấy không?' },
          { speaker: 'learner', en: 'A little bit! Let me put on my headset instead of using my built-in mic—that usually stops the echo.', vi: 'Có hơi chút ạ! Để mình đeo tai nghe vào thay cho mic tích hợp—cách đó thường hết vang ngay.', hint: { vi: 'Đề xuất dùng "headset" thay cho "built-in mic".', en: 'Switch to a headset instead of the built-in mic.' } },
          { speaker: 'partner', en: 'Much better, crystal clear! Ready to show the project timeline?', vi: 'Đỡ hơn hẳn, rõ nét rồi! Sẵn sàng xem tiến độ dự án chưa?' },
          { speaker: 'learner', en: 'Sure! Let me share my screen and switch to full screen. Can you read it okay, or should I zoom in?', vi: 'Sẵn sàng! Để mình chia sẻ màn hình và bật toàn màn hình. Bạn đọc rõ không hay mình phóng to thêm?', hint: { vi: 'Dùng "share my screen", "full screen" và hỏi "zoom in".', en: 'Use "share my screen", "full screen", and ask about zooming in.' } },
          { speaker: 'partner', en: 'Zooming in helped a lot! Oh, my Wi-Fi just got choppy—I might turn off my camera for a minute.', vi: 'Phóng to lên dễ nhìn hơn hẳn! À Wi-Fi bên mình hơi giật—mình tắt camera một phút nhé.' },
          { speaker: 'learner', en: 'No problem at all! I will drop the document link in the chat so we can review the last item and wrap up on time.', vi: 'Không sao đâu ạ! Mình sẽ gửi link tài liệu vào khung chat để tụi mình xem nốt mục cuối và kết thúc đúng giờ.', hint: { vi: 'Dùng "drop the link in the chat" và "wrap up".', en: 'Use "drop the link in the chat" and "wrap up".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w133-c1', label: { vi: 'Dùng chuẩn cụm từ video call (on mute, echo, headset, zoom in, wrap up)', en: 'Accurate video-call vocabulary' }, description: { vi: 'Sử dụng tự nhiên ít nhất 4 cụm của tuần.', en: 'Used at least 4 target phrases naturally.' }, maxPoints: 5 },
        { id: 'w133-c2', label: { vi: 'Thái độ bình tĩnh, lịch sự khi xử lý sự cố', en: 'Calm, polite troubleshooting' }, description: { vi: 'Biết xin lỗi nhẹ nhàng, kiểm tra rõ ràng và giữ nhịp họp.', en: 'Apologized smoothly, checked visibility, and kept pace.' }, maxPoints: 5 },
        { id: 'w133-c3', label: { vi: 'Phát âm rõ echo, choppy, built-in mic, wrap up', en: 'Clear pronunciation' }, description: { vi: 'Phát âm chuẩn và nối âm mượt.', en: 'Accurate sounds and smooth linking.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_134 = buildWeekLessons({
  weekNumber: 134,
  level: 'Level A2→B1',
  weekTitleVi: 'Mua thiết bị công nghệ & So sánh thông số',
  weekTitleEn: 'Comparing Tech Gadgets & Specs',
  days: [
    {
      dayNumber: 1,
      slug: 'laptop-and-phone-specs',
      title: { vi: 'Đọc thông số Laptop & Điện thoại (Specs)', en: 'Understanding Laptop & Phone Specs' },
      subtitle: { vi: 'specs, storage, battery life, lightweight, display, processor', en: 'Describe what matters most when choosing a device' },
      goal: {
        vi: 'Nói rõ nhu cầu sử dụng và giải thích các thông số cơ bản (pin, bộ nhớ, trọng lượng, màn hình) bằng tiếng Anh.',
        en: 'Explain your device needs using key spec terms like storage, battery life, and portability.',
      },
      intro: {
        vi: 'Khi đi mua laptop, điện thoại hay đọc đánh giá công nghệ bằng tiếng Anh, bạn sẽ gặp hàng loạt từ chỉ thông số ("specs"). Tuần 134 giúp bạn so sánh tự nhiên như người sành công nghệ.',
        en: 'Shopping for a laptop or phone means comparing specs. Week 134 gives you natural B1 language for evaluating devices and value.',
      },
      vocab: [
        { en: 'specs', ipa: '/speks/', vi: 'thông số kỹ thuật', example: 'Let us compare the specs of these two laptops.', exampleVi: 'Hãy so sánh thông số kỹ thuật của hai chiếc laptop này nhé.' },
        { en: 'storage', ipa: '/ˈstɔːr.ɪdʒ/', vi: 'dung lượng lưu trữ', example: '256 GB of storage fills up fast if you shoot 4K video.', exampleVi: 'Bộ nhớ 256 GB đầy rất nhanh nếu bạn quay video 4K.' },
        { en: 'battery life', ipa: '/ˈbæt̬.ɚ.i laɪf/', vi: 'thời lượng pin', example: 'Long battery life matters more to me than a huge screen.', exampleVi: 'Thời lượng pin dài quan trọng với tôi hơn là màn hình khổng lồ.' },
        { en: 'lightweight', ipa: '/ˈlaɪt.weɪt/', vi: 'nhẹ, dễ mang theo', example: 'I travel a lot, so I need a lightweight laptop.', exampleVi: 'Tôi đi lại nhiều nên cần một chiếc laptop nhẹ.' },
        { en: 'display', ipa: '/dɪˈspleɪ/', vi: 'màn hình hiển thị', example: 'The matte display reduces glare in bright cafés.', exampleVi: 'Màn hình nhám giúp giảm chói khi ngồi quán cà phê sáng.' },
      ],
      patterns: [
        {
          en: 'Since I [work from cafés], [battery life and weight] matter more to me than [gaming graphics].',
          vi: 'Vì tôi [hay làm việc ở quán cà phê], [thời lượng pin và trọng lượng] quan trọng với tôi hơn [đồ họa chơi game].',
        },
        {
          en: 'I need at least [512 GB of storage] so I do not run out of space.',
          vi: 'Tôi cần ít nhất [512 GB bộ nhớ] để không bị hết dung lượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'storage /ˈstɔːr.ɪdʒ/ · lightweight /ˈlaɪt.weɪt/',
          ipa: '/ˈstɔːr.ɪdʒ · ˈlaɪt.weɪt/',
          tip: { vi: '"storage" đọc là STÓR-ịj (/dʒ/ cuối); "lightweight" là LÁIT-wêit.', en: 'Finish "storage" with /dʒ/ (STOR-ij); pronounce "lightweight" as LYT-wayt.' },
          example: 'specs · storage · lightweight · display',
        },
      ],
      audioLines: [
        'I am planning to upgrade my laptop next month, so I have been comparing specs online.',
        'Since I commute every day, I definitely want something lightweight that fits in a small backpack.',
        'Battery life is my top priority—I hate hunting for power outlets at cafés.',
        'I also need at least 512 gigabytes of storage for my photos and work files.',
        'A bright, anti-glare display is a big bonus when working near windows.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý "specs", "storage", "battery life", "lightweight".', en: 'Listen to the 5 lines, noting key spec terms.' },
        { vi: 'Nói 3 câu về 3 tiêu chí quan trọng nhất khi bạn chọn điện thoại hoặc laptop.', en: 'Speak 3 sentences about your top 3 priorities when buying a phone or laptop.' },
      ],
      voicePromptEn: 'Since I carry my laptop daily, lightweight design and all-day battery life matter more to me than maximum storage.',
      voicePromptVi: 'Vì tôi mang laptop đi mỗi ngày, thiết kế nhẹ và pin dùng cả ngày quan trọng với tôi hơn dung lượng tối đa.',
      nextDayTeaser: { vi: 'Ngày 2: So sánh hai mẫu máy & Cân nhắc hiệu năng / giá tiền!', en: 'Day 2: Comparing two models & value for money!' },
    },
    {
      dayNumber: 2,
      slug: 'comparing-models-and-value',
      title: { vi: 'So sánh hai mẫu máy & Đáng tiền (Value for Money)', en: 'Comparing Two Models & Value for Money' },
      subtitle: { vi: 'value for money, overkill, upgrade, outlast, budget', en: 'Compare features, trade-offs, and price smartly' },
      goal: {
        vi: 'Nghe hiểu cách so sánh hai thiết bị có cấu trúc rõ ràng và đánh giá xem có đáng nâng cấp không.',
        en: 'Understand structured device comparisons and judge whether an upgrade is worth the price.',
      },
      intro: {
        vi: 'Máy đắt nhất chưa chắc đã hợp nhất—đôi khi cấu hình cao quá mức cần thiết gọi là "overkill". Hãy học cách so sánh thông minh.',
        en: 'The priciest model is not always the smartest buy—sometimes top specs are overkill. Learn to weigh value for money.',
      },
      vocab: [
        { en: 'value for money', ipa: '/ˈvæl.juː fɚ ˈmʌn.i/', vi: 'đáng đồng tiền bát gạo', example: 'The mid-range model offers much better value for money.', exampleVi: 'Mẫu tầm trung đáng tiền hơn nhiều.' },
        { en: 'overkill', ipa: '/ˈoʊ.vɚ.kɪl/', vi: 'dư thừa quá mức cần thiết', example: 'A pro gaming chip is overkill if you only browse and write.', exampleVi: 'Chip chơi game cao cấp là quá dư thừa nếu bạn chỉ lướt web và viết lách.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɑːf/', vi: 'sự đánh đổi (được cái này mất cái kia)', example: 'The main trade-off is a smaller screen for a lighter body.', exampleVi: 'Sự đánh đổi chính là màn hình nhỏ hơn để đổi lấy thân máy nhẹ hơn.' },
        { en: 'worth the upgrade', ipa: '/wɝːθ ði ˈʌp.ɡreɪd/', vi: 'đáng để nâng cấp', example: 'If your phone still holds a charge, the new model is not worth the upgrade.', exampleVi: 'Nếu điện thoại bạn vẫn giữ pin tốt thì mẫu mới chưa đáng nâng cấp.' },
      ],
      patterns: [
        {
          en: 'Model A is [faster], whereas Model B offers [better battery life for the price].',
          vi: 'Mẫu A [nhanh hơn], trong khi Mẫu B mang lại [thời lượng pin tốt hơn so với tầm giá].',
        },
        {
          en: 'For my daily needs, the Pro version would honestly be [overkill].',
          vi: 'Với nhu cầu hằng ngày của tôi, bản Pro thực sự sẽ bị [dư thừa].',
        },
      ],
      pronunciation: [
        {
          sound: 'whereas /werˈæz/ · overkill /ˈoʊ.vɚ.kɪl/',
          ipa: '/werˈæz · ˈoʊ.vɚ.kɪl/',
          tip: { vi: '"whereas" nhấn âm 2 wer-ÁZ; "overkill" nhấn âm 1 ÔU-vờ-kil.', en: 'Stress wer-AZ on syllable 2 and OH-ver-kil on syllable 1.' },
          example: 'whereas · overkill · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am torn between the standard laptop and the Pro version. Which one would you pick?' },
        { speaker: 'B', text: 'Well, what do you mainly use it for?' },
        { speaker: 'A', text: 'Mostly spreadsheets, video calls, and some light photo editing.' },
        { speaker: 'B', text: 'Then the Pro version is honestly overkill. The standard model gives you much better value for money.' },
        { speaker: 'A', text: 'What is the main trade-off between the two?' },
        { speaker: 'B', text: 'The Pro has a brighter display, whereas the standard one is lighter and saves you four hundred dollars.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu so sánh hai món đồ dùng "whereas" và "value for money".', en: 'Speak 2 sentences comparing two devices using "whereas" and "value for money".' },
      ],
      voicePromptEn: 'The Pro model has a brighter display, whereas the standard version is lighter and offers better value for money.',
      voicePromptVi: 'Bản Pro có màn hình sáng hơn, trong khi bản tiêu chuẩn nhẹ hơn và đáng tiền hơn.',
      nextDayTeaser: { vi: 'Ngày 3: Đọc đánh giá công nghệ & Kiểm tra bảo hành / cổng kết nối!', en: 'Day 3: Reading tech reviews, ports & warranty!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w134d2-q1',
            question: { vi: 'Người A chủ yếu dùng laptop để làm gì?', en: 'What does Speaker A mainly use the laptop for?' },
            options: ['3D gaming', 'Spreadsheets, calls, and light photo editing', 'Music production'],
            correctIndex: 1,
            explanation: { vi: 'Bảng tính, gọi video và chỉnh ảnh nhẹ.', en: 'Spreadsheets, video calls, and light photo editing.' },
          },
          {
            id: 'w134d2-q2',
            question: { vi: 'Tại sao người B khuyên không nên mua bản Pro?', en: 'Why does Speaker B advise against the Pro version?' },
            options: ['It has poor battery', 'It is overkill for Speaker A’s needs', 'It is out of stock'],
            correctIndex: 1,
            explanation: { vi: 'Nó bị dư thừa ("overkill") so với nhu cầu của người A.', en: 'It is overkill for Speaker A’s needs.' },
          },
          {
            id: 'w134d2-q3',
            question: { vi: 'Sự đánh đổi giữa hai mẫu là gì?', en: 'What is the trade-off between the two models?' },
            options: ['Brighter display vs lighter body & $400 savings', 'Color vs keyboard', 'Wi-Fi vs Bluetooth'],
            correctIndex: 0,
            explanation: { vi: 'Bản Pro màn hình sáng hơn, bản thường nhẹ hơn và tiết kiệm 400 đô.', en: 'Brighter display vs lighter weight and $400 savings.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reviews-ports-and-warranty',
      title: { vi: 'Đọc Review công nghệ, Cổng kết nối & Bảo hành', en: 'Tech Reviews, Ports & Warranty Checks' },
      subtitle: { vi: 'adapter, compatible, fast charging, warranty, refurbished', en: 'Ask smart questions before buying electronics' },
      goal: {
        vi: 'Nghe hiểu cách kiểm tra cổng kết nối, khả năng tương thích, chính sách bảo hành và hàng tân trang (refurbished).',
        en: 'Understand discussions on ports, compatibility, warranty coverage, and refurbished gear.',
      },
      intro: {
        vi: 'Trước khi rút ví mua đồ công nghệ, kiểm tra cổng kết nối, sạc nhanh và bảo hành giúp bạn tránh mua nhầm hoặc tốn thêm tiền mua phụ kiện.',
        en: 'Before buying electronics, checking ports, charging, and warranty saves you from surprise adapter costs later.',
      },
      vocab: [
        { en: 'compatible', ipa: '/kəmˈpæt̬.ə.bəl/', vi: 'tương thích với', example: 'Make sure the charger is compatible with your tablet.', exampleVi: 'Hãy chắc chắn củ sạc tương thích với máy tính bảng của bạn.' },
        { en: 'warranty', ipa: '/ˈwɔːr.ən.t̬i/', vi: 'bảo hành', example: 'Does the laptop come with a two-year international warranty?', exampleVi: 'Laptop này có đi kèm bảo hành quốc tế hai năm không?' },
        { en: 'refurbished', ipa: '/ˌriːˈfɝː.bɪʃt/', vi: 'hàng tân trang (chính hãng kiểm tra lại và bán giá tốt)', example: 'Buying certified refurbished gear can save thirty percent.', exampleVi: 'Mua hàng tân trang có chứng nhận có thể tiết kiệm 30%.' },
        { en: 'fast charging', ipa: '/fæst ˈtʃɑːr.dʒɪŋ/', vi: 'sạc nhanh', example: 'Fast charging gives you fifty percent battery in twenty minutes.', exampleVi: 'Sạc nhanh cho bạn 50% pin chỉ trong 20 phút.' },
      ],
      patterns: [
        {
          en: 'Before buying, I always check whether [it supports fast charging] and [what ports are included].',
          vi: 'Trước khi mua, tôi luôn kiểm tra xem [nó có hỗ trợ sạc nhanh không] và [có những cổng kết nối nào].',
        },
        {
          en: 'Does this [refurbished model] include [a full one-year warranty]?',
          vi: 'Mẫu [hàng tân trang này] có đi kèm [bảo hành đủ một năm] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'compatible /kəmˈpæt̬.ə.bəl/ · warranty /ˈwɔːr.ən.t̬i/',
          ipa: '/kəmˈpæt̬.ə.bəl · ˈwɔːr.ən.t̬i/',
          tip: { vi: '"compatible" nhấn âm 2 kờm-PÁ-tơ-bồu; "warranty" nhấn âm 1 WÓR-ần-ti.', en: 'Stress kuhm-PA-tuh-buhl on syllable 2 and WOR-uhn-tee on syllable 1.' },
          example: 'compatible · warranty · refurbished',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Before I order this ultrabook, let me check the review on ports and charging.' },
        { speaker: 'B', text: 'Good idea! Does it only have USB-C ports, or can you plug in a regular HDMI cable?' },
        { speaker: 'A', text: 'Only USB-C, so I would need a small adapter for projectors.' },
        { speaker: 'B', text: 'At least it supports fast charging. By the way, have you looked at certified refurbished units?' },
        { speaker: 'A', text: 'I saw one, and it is three hundred dollars cheaper—do they still come with a warranty?' },
        { speaker: 'B', text: 'Yes, official refurbished stores usually include a full one-year warranty.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu hỏi người bán về bảo hành và khả năng tương thích.', en: 'Speak 2 sentences asking a seller about warranty and compatibility.' },
      ],
      voicePromptEn: 'Does this certified refurbished laptop come with a full one-year warranty and support fast charging?',
      voicePromptVi: 'Chiếc laptop tân trang có chứng nhận này có kèm bảo hành đủ một năm và hỗ trợ sạc nhanh không ạ?',
      nextDayTeaser: { vi: 'Ngày 4: Kéo dài tuổi thọ thiết bị & Sửa chữa thay vì vứt bỏ!', en: 'Day 4: Extending device lifespan & repairability!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w134d3-q1',
            question: { vi: 'Tại sao người A sẽ cần thêm đầu chuyển (adapter)?', en: 'Why will Speaker A need an adapter?' },
            options: ['The battery is small', 'It only has USB-C ports, no HDMI', 'It has no Wi-Fi'],
            correctIndex: 1,
            explanation: { vi: 'Máy chỉ có cổng USB-C nên cần đầu chuyển cho máy chiếu HDMI.', en: 'It only has USB-C ports.' },
          },
          {
            id: 'w134d3-q2',
            question: { vi: 'Mẫu máy tân trang (refurbished) rẻ hơn bao nhiêu?', en: 'How much cheaper is the refurbished unit?' },
            options: ['$100', '$300', '$500'],
            correctIndex: 1,
            explanation: { vi: 'Rẻ hơn 300 đô la ("three hundred dollars cheaper").', en: '$300 cheaper.' },
          },
          {
            id: 'w134d3-q3',
            question: { vi: 'Hàng tân trang chính hãng thường có bảo hành bao lâu?', en: 'What warranty do official refurbished stores usually include?' },
            options: ['None', '30 days', 'A full one-year warranty'],
            correctIndex: 2,
            explanation: { vi: 'Thường đi kèm bảo hành đủ 1 năm.', en: 'A full one-year warranty.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'repairability-and-device-lifespan',
      title: { vi: 'Kéo dài tuổi thọ thiết bị & Sửa chữa thông minh', en: 'Device Lifespan, Repairs & E-Waste' },
      subtitle: { vi: 'wear and tear, replace the battery, e-waste, durable, slow down', en: 'Decide when to repair vs replace a gadget' },
      goal: {
        vi: 'Nghe hiểu và thảo luận về việc thay pin/sửa chữa để dùng thiết bị bền hơn, giảm rác thải điện tử.',
        en: 'Discuss repairing vs replacing devices to save money and reduce e-waste.',
      },
      intro: {
        vi: 'Nhiều khi điện thoại chỉ bị chai pin chứ chưa hề hỏng. Thay pin vừa tiết kiệm tiền vừa giảm rác thải điện tử ("e-waste").',
        en: 'Often an older phone only needs a fresh battery rather than a full replacement. Let’s discuss repairability and durability.',
      },
      vocab: [
        { en: 'durable', ipa: '/ˈdʊr.ə.bəl/', vi: 'bền bỉ', example: 'I prefer a durable aluminum body over glossy plastic.', exampleVi: 'Tôi thích vỏ nhôm bền bỉ hơn nhựa bóng.' },
        { en: 'replace the battery', ipa: '/rɪˈpleɪs ðə ˈbæt̬.ɚ.i/', vi: 'thay pin', example: 'Replacing the battery gave my three-year-old phone new life.', exampleVi: 'Thay pin đã giúp chiếc điện thoại 3 năm tuổi của tôi chạy khỏe lại.' },
        { en: 'e-waste', ipa: '/ˈiː.weɪst/', vi: 'rác thải điện tử', example: 'Repairing electronics helps cut down global e-waste.', exampleVi: 'Sửa chữa đồ điện tử giúp giảm rác thải điện tử toàn cầu.' },
        { en: 'slow down', ipa: '/sloʊ daʊn/', vi: 'chạy chậm lại', example: 'Clearing old files stopped my laptop from slowing down.', exampleVi: 'Dọn bớt file cũ giúp laptop tôi hết bị chậm.' },
      ],
      patterns: [
        {
          en: 'Instead of [buying a brand-new phone], I decided to [replace the battery] and keep it for two more years.',
          vi: 'Thay vì [mua điện thoại mới tinh], tôi quyết định [thay pin] và dùng thêm hai năm nữa.',
        },
        {
          en: 'If a device is [durable and easy to repair], it saves both [money and e-waste].',
          vi: 'Nếu một thiết bị [bền và dễ sửa], nó tiết kiệm cả [tiền bạc lẫn rác thải điện tử].',
        },
      ],
      pronunciation: [
        {
          sound: 'durable /ˈdʊr.ə.bəl/ · e-waste /ˈiː.weɪst/',
          ipa: '/ˈdʊr.ə.bəl · ˈiː.weɪst/',
          tip: { vi: '"durable" đọc là ĐÚR-ơ-bồu; "e-waste" nhấn âm 1 Í-wêist.', en: 'Pronounce "durable" as DOOR-uh-buhl and "e-waste" as EE-wayst.' },
          example: 'durable · e-waste · replace the battery',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your phone is three years old, right? Are you upgrading this year?' },
        { speaker: 'B', text: 'Actually, no! The screen is fine and it has not slowed down, so I just replaced the battery.' },
        { speaker: 'A', text: 'Did that really make a big difference?' },
        { speaker: 'B', text: 'Huge! It easily lasts all day again, and it cost a fraction of a new phone.' },
        { speaker: 'A', text: 'Plus, keeping durable gear longer cuts down on e-waste.' },
        { speaker: 'B', text: 'Exactly. I only upgrade when a device truly stops meeting my needs.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về lý do bạn chọn sửa chữa hoặc nâng cấp thiết bị.', en: 'Speak 2 sentences about why you choose to repair or upgrade a gadget.' },
      ],
      voicePromptEn: 'Instead of buying a new phone every year, I replaced the battery on my durable model to save money and reduce e-waste.',
      voicePromptVi: 'Thay vì mua điện thoại mới mỗi năm, tôi thay pin cho chiếc máy bền của mình để tiết kiệm tiền và giảm rác thải điện tử.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây so sánh & chọn mua thiết bị công nghệ!', en: 'Day 5: 60-second talk on choosing your next tech gadget!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w134d4-q1',
            question: { vi: 'Người B đã làm gì thay vì mua điện thoại mới?', en: 'What did Speaker B do instead of buying a new phone?' },
            options: ['Bought a tablet', 'Replaced the battery', 'Reset the password'],
            correctIndex: 1,
            explanation: { vi: 'Thay pin mới cho chiếc điện thoại 3 năm tuổi.', en: 'Replaced the battery.' },
          },
          {
            id: 'w134d4-q2',
            question: { vi: 'Kết quả sau khi thay pin thế nào?', en: 'What was the result of replacing the battery?' },
            options: ['It lasted all day again', 'It got slower', 'The screen cracked'],
            correctIndex: 0,
            explanation: { vi: 'Pin lại dùng thoải mái cả ngày ("easily lasts all day again").', en: 'It easily lasts all day again.' },
          },
          {
            id: 'w134d4-q3',
            question: { vi: 'Lợi ích môi trường được nhắc tới là gì?', en: 'What environmental benefit was mentioned?' },
            options: ['Less noise', 'Cuts down on e-waste', 'Uses less Wi-Fi'],
            correctIndex: 1,
            explanation: { vi: 'Giảm rác thải điện tử ("cuts down on e-waste").', en: 'Cuts down on e-waste.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'comparing-gadgets-monologue',
      title: { vi: 'Bài nói 60 giây: Cách tôi chọn mua thiết bị công nghệ', en: '60-Second Talk: How I Pick Tech Gear' },
      subtitle: { vi: 'Tổng hợp specs, value for money, warranty và tuổi thọ máy', en: 'Present your smart gadget-buying checklist' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây các tiêu chí so sánh thông số và chọn mua thiết bị phù hợp ngân sách.',
        en: 'Explain how you compare specs, weigh trade-offs, and pick durable gear in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 ghép toàn bộ từ vựng Tuần 134 thành một bài đánh giá lựa chọn thiết bị rất thực tế.',
        en: 'Day 5 brings Week 134 vocabulary together into a practical gadget-buying checklist.',
      },
      vocab: [
        { en: 'sweet spot', ipa: '/ˈswiːt spɑːt/', vi: 'điểm cân bằng lý tưởng (giữa giá và chất lượng)', example: 'The mid-range model hits the sweet spot for most users.', exampleVi: 'Mẫu tầm trung đạt điểm cân bằng lý tưởng cho phần lớn người dùng.' },
      ],
      patterns: [
        {
          en: 'When comparing gadgets, I look for the sweet spot between [battery life], [lightweight design], and [value for money].',
          vi: 'Khi so sánh thiết bị, tôi tìm điểm cân bằng lý tưởng giữa [thời lượng pin], [thiết kế nhẹ] và [đáng đồng tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'specs · storage · compatible · warranty',
          ipa: '/speks · ˈstɔːr.ɪdʒ · kəmˈpæt̬.ə.bəl · ˈwɔːr.ən.t̬i/',
          tip: { vi: 'Đọc chắc chắn các thuật ngữ thông số để nghe tự tin như người đánh giá công nghệ.', en: 'Pronounce spec terms crisply like a confident reviewer.' },
          example: 'specs · storage · compatible · warranty',
        },
      ],
      audioLines: [
        'Whenever I shop for a new laptop or phone, I try not to get distracted by marketing hype.',
        'First, I match the specs to my actual routine—for me, a lightweight body and long battery life matter most.',
        'I avoid top-tier models that are overkill and aim for the mid-range sweet spot with solid value for money.',
        'I also check port compatibility, fast charging, and whether a certified refurbished option includes a full warranty.',
        'Finally, choosing durable gear that is easy to repair helps me keep it longer and reduce e-waste.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi nhớ cấu trúc 3 bước chọn máy.', en: 'Listen twice and note the 3-step buying checklist.' },
        { vi: 'Tự nói 45–60 giây về cách bạn so sánh và chọn thiết bị công nghệ.', en: 'Record a 45–60 second talk on how you compare and choose tech gear.' },
      ],
      voicePromptEn: 'I match specs to my real routine, look for mid-range value for money, and check warranty and durability before buying.',
      voicePromptVi: 'Tôi đối chiếu thông số với nhu cầu thật, tìm mẫu tầm trung đáng tiền và kiểm tra bảo hành cùng độ bền trước khi mua.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Thông số & Thiết bị!', en: 'Day 6: Speed Drill on Tech Gadgets & Specs!' },
    },
    {
      dayNumber: 6,
      slug: 'week134-speed-drill',
      title: { vi: 'Phản xạ nhanh: So sánh Thiết bị & Thông số', en: 'Speed Drill: Tech Specs & Gear' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi so sánh laptop/điện thoại, giải thích nhu cầu và hỏi thông tin mua hàng.',
        en: 'Answer gadget comparison and buying questions swiftly.',
      },
      intro: {
        vi: 'Dùng các từ nối so sánh như "whereas", "trade-off", "overkill" để câu trả lời đạt chất lượng B1.',
        en: 'Use comparison connectors like "whereas", "trade-off", and "overkill" for B1-level answers.',
      },
      vocab: [
        { en: 'overkill', ipa: '/ˈoʊ.vɚ.kɪl/', vi: 'dư thừa quá mức', example: 'That chip is overkill for emails.', exampleVi: 'Con chip đó quá dư thừa cho việc check email.' },
      ],
      patterns: [
        {
          en: 'Model A is [X], whereas Model B offers [Y].',
          vi: 'Mẫu A thì [X], trong khi Mẫu B mang lại [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'battery life · refurbished · durable',
          ipa: '/ˈbæt̬.ɚ.i laɪf · ˌriːˈfɝː.bɪʃt · ˈdʊr.ə.bəl/',
          tip: { vi: 'Nhấn âm -FUR- trong "re-FUR-bished" và DOOR- trong "DUR-able".', en: 'Stress re-FUR-bished and DOOR-uh-buhl cleanly.' },
          example: 'battery life · refurbished · durable',
        },
      ],
      audioLines: [
        'Which spec matters most to you on a laptop? Long battery life and a lightweight design for commuting!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'A lightweight laptop with strong battery life offers better value for money than a heavy pro model that is overkill.',
      voicePromptVi: 'Một chiếc laptop nhẹ pin trâu đáng tiền hơn nhiều so với mẫu pro nặng nề và dư thừa cấu hình.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hỏi nhân viên cửa hàng công nghệ để chọn laptop phù hợp!', en: 'Day 7: Role-play comparing laptops with a tech store specialist!' },
      speedDrill: [
        {
          id: 'w134-sd1',
          questionEn: 'Which laptop specs matter most if you work from cafés?',
          questionVi: 'Thông số nào quan trọng nhất nếu bạn hay làm việc ở quán cà phê?',
          responseSeconds: 5,
          modelAnswerEn: 'Long battery life, a lightweight body, and a bright anti-glare display.',
          hintVi: 'Nêu "battery life", "lightweight" và "display".',
        },
        {
          id: 'w134-sd2',
          questionEn: 'When is a high-end Pro device considered overkill?',
          questionVi: 'Khi nào một thiết bị Pro cao cấp bị xem là dư thừa (overkill)?',
          responseSeconds: 5,
          modelAnswerEn: 'When you mostly browse, write documents, and join video calls.',
          hintVi: 'Nêu các tác vụ nhẹ hằng ngày.',
        },
        {
          id: 'w134-sd3',
          questionEn: 'What should you check about ports before buying a slim laptop?',
          questionVi: 'Bạn nên kiểm tra gì về cổng kết nối trước khi mua laptop mỏng?',
          responseSeconds: 5,
          modelAnswerEn: 'Check if you need adapters for HDMI or regular USB cables.',
          hintVi: 'Nhắc "ports" và "adapter".',
        },
        {
          id: 'w134-sd4',
          questionEn: 'Why do some people buy certified refurbished electronics?',
          questionVi: 'Tại sao nhiều người mua đồ điện tử tân trang có chứng nhận?',
          responseSeconds: 5,
          modelAnswerEn: 'It offers great value for money and still includes a full warranty.',
          hintVi: 'Dùng "value for money" và "warranty".',
        },
        {
          id: 'w134-sd5',
          questionEn: 'How can you extend your current phone’s lifespan?',
          questionVi: 'Bạn có thể kéo dài tuổi thọ chiếc điện thoại hiện tại bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Replace the battery instead of buying a new one, which also reduces e-waste.',
          hintVi: 'Dùng "replace the battery" và "e-waste".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week134-roleplay-tech-store',
      title: { vi: 'Nhập vai: Tư vấn chọn mua Laptop tại cửa hàng công nghệ', en: 'Role-Play: Comparing Laptops at a Tech Store' },
      subtitle: { vi: '8 lượt hội thoại thực tế cùng nhân viên tư vấn Leo', en: '8-turn realistic store consultation with Leo' },
      goal: {
        vi: 'Trình bày nhu cầu, hỏi về bộ nhớ/pin/bảo hành và so sánh hai mẫu máy để chốt lựa chọn đáng tiền nhất.',
        en: 'State your needs, ask about storage, battery, and warranty, and compare two models clearly.',
      },
      intro: {
        vi: 'Bạn đang ghé cửa hàng công nghệ để chọn laptop mới. Nhân viên Leo sẽ hỏi nhu cầu và đưa ra hai lựa chọn—hãy hỏi kỹ thông số và so sánh nhé.',
        en: 'You are at a tech store shopping for a new laptop. Specialist Leo presents two options—ask smart questions and compare specs.',
      },
      vocab: [
        { en: 'in stock', ipa: '/ɪn stɑːk/', vi: 'có sẵn hàng', example: 'Do you have the 512 GB version in stock?', exampleVi: 'Bên mình có sẵn bản 512 GB không ạ?' },
      ],
      patterns: [
        {
          en: 'What is the trade-off between [these two models], and does it include [a full warranty]?',
          vi: 'Sự đánh đổi giữa [hai mẫu này] là gì, và máy có kèm [bảo hành đầy đủ] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'specs · storage · compatible · warranty',
          ipa: '/speks · ˈstɔːr.ɪdʒ · kəmˈpæt̬.ə.bəl · ˈwɔːr.ən.t̬i/',
          tip: { vi: 'Đọc rõ các con số (256, 512) và từ khóa thông số.', en: 'Articulate numbers and spec terms clearly.' },
          example: 'storage · battery life · value for money',
        },
      ],
      audioLines: [
        'I need a lightweight laptop with long battery life and at least 512 GB of storage.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Leo và tự chấm điểm.', en: 'Complete the 8-turn role-play with Leo and self-rate.' },
      ],
      voicePromptEn: 'The Pro model seems overkill for my work, whereas the mid-range laptop offers better value for money and great battery life.',
      voicePromptVi: 'Bản Pro có vẻ hơi dư thừa với công việc của mình, trong khi mẫu tầm trung đáng tiền hơn và pin rất tốt.',
      nextDayTeaser: { vi: 'Tuần 135: Ngắt kết nối & Sức khỏe tinh thần số!', en: 'Week 135: Digital Detox & Mental Wellbeing!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi với nhân viên tư vấn Leo tại cửa hàng công nghệ để so sánh hai mẫu laptop.', en: 'Talking with store specialist Leo to compare two laptop models for your daily work.' },
        partnerName: 'Leo',
        learnerRole: 'Chính bạn (Customer)',
        lines: [
          { speaker: 'partner', en: 'Welcome in! Looking for a new laptop today? Tell me a bit about how you will use it.', vi: 'Chào bạn! Hôm nay bạn tìm mua laptop mới ạ? Chia sẻ chút về nhu cầu sử dụng của bạn nhé.' },
          { speaker: 'learner', en: 'Hi! I travel a lot for work, so I need something lightweight with long battery life and a bright display.', vi: 'Chào bạn! Mình hay di chuyển để làm việc, nên cần máy nhẹ, pin lâu và màn hình sáng rõ.', hint: { vi: 'Nêu "lightweight", "battery life" và "display".', en: 'Mention lightweight, battery life, and display.' } },
          { speaker: 'partner', en: 'Got it. We have the Pro 16-inch with massive graphics power, or this sleek 14-inch Air model. Interested in the Pro?', vi: 'Hiểu rồi ạ. Bên mình có bản Pro 16 inch đồ họa cực mạnh, hoặc mẫu Air 14 inch gọn nhẹ này. Bạn thích bản Pro không?' },
          { speaker: 'learner', en: 'Honestly, the Pro sounds like overkill for spreadsheets and video calls. What is the main trade-off with the 14-inch model?', vi: 'Thật lòng thì bản Pro hơi dư thừa cho bảng tính và gọi video. Sự đánh đổi chính ở mẫu 14 inch là gì vậy?', hint: { vi: 'Dùng "overkill" và hỏi "trade-off".', en: 'Use "overkill" and ask about the trade-off.' } },
          { speaker: 'partner', en: 'The 14-inch has a smaller screen and fewer ports, whereas it lasts fourteen hours on battery and costs much less.', vi: 'Mẫu 14 inch màn hình nhỏ hơn và ít cổng hơn, bù lại pin trụ tới 14 tiếng và giá mềm hơn nhiều.' },
          { speaker: 'learner', en: 'That sounds like much better value for money! Does it have 512 GB of storage and support fast charging?', vi: 'Nghe đáng tiền hơn hẳn đấy! Máy có bộ nhớ 512 GB và hỗ trợ sạc nhanh không?', hint: { vi: 'Dùng "value for money", "storage" và "fast charging".', en: 'Use "value for money", "storage", and "fast charging".' } },
          { speaker: 'partner', en: 'Yes, 512 GB is in stock, and it fast-charges over USB-C. We also have a certified refurbished unit for $250 less.', vi: 'Có ạ, bản 512 GB đang sẵn hàng và sạc nhanh qua USB-C. Bên mình còn có máy tân trang chính hãng rẻ hơn 250 đô nữa.' },
          { speaker: 'learner', en: 'Oh, nice! If the refurbished unit is durable and includes a full one-year warranty, I will definitely consider it.', vi: 'Ồ, hay quá! Nếu máy tân trang bền và đi kèm bảo hành đủ một năm thì mình chắc chắn sẽ cân nhắc.', hint: { vi: 'Nhắc "refurbished", "durable" và "warranty".', en: 'Mention refurbished, durable, and warranty.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w134-c1', label: { vi: 'Dùng chuẩn từ vựng thông số (lightweight, battery life, storage, overkill, warranty)', en: 'Accurate tech-spec vocabulary' }, description: { vi: 'Sử dụng đúng ít nhất 4 thuật ngữ của tuần.', en: 'Used at least 4 target terms accurately.' }, maxPoints: 5 },
        { id: 'w134-c2', label: { vi: 'So sánh cân đối giữa tính năng, đánh đổi và giá trị', en: 'Balanced comparison of features and value' }, description: { vi: 'Biết hỏi rõ trade-off và tránh mua cấu hình dư thừa.', en: 'Asked about trade-offs and avoided overkill specs.' }, maxPoints: 5 },
        { id: 'w134-c3', label: { vi: 'Phát âm rõ storage, whereas, refurbished, warranty', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm và âm cuối chính xác.', en: 'Accurate stress and final sounds.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_135 = buildWeekLessons({
  weekNumber: 135,
  level: 'Level A2→B1',
  weekTitleVi: 'Ngắt kết nối & Sức khỏe tinh thần số',
  weekTitleEn: 'Digital Detox & Mental Wellbeing',
  days: [
    {
      dayNumber: 1,
      slug: 'signs-of-digital-fatigue',
      title: { vi: 'Dấu hiệu mệt mỏi số & Áp lực phải luôn trực tuyến', en: 'Digital Fatigue & Always-On Pressure' },
      subtitle: { vi: 'digital detox, unplug, eye strain, overwhelmed, recharge', en: 'Recognize when screens drain your energy and focus' },
      goal: {
        vi: 'Mô tả được các dấu hiệu mệt mỏi vì màn hình (mỏi mắt, quá tải, khó ngủ) và nhu cầu ngắt kết nối.',
        en: 'Describe signs of screen fatigue and why you need time to unplug and recharge.',
      },
      intro: {
        vi: 'Tuần 135 bàn về sức khỏe tinh thần trong thế giới kết nối 24/7: nhận biết lúc nào mình cần tạm ngắt mạng ("digital detox") và thiết lập thói quen nghỉ ngơi lành mạnh.',
        en: 'Week 135 explores mental wellbeing in a 24/7 connected world: spotting digital fatigue and building healthy offline habits.',
      },
      vocab: [
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'ngắt kết nối (tạm rời xa màn hình/mạng)', example: 'I try to unplug completely on Sunday mornings.', exampleVi: 'Tôi cố gắng ngắt kết nối hoàn toàn vào sáng Chủ Nhật.' },
        { en: 'digital detox', ipa: '/ˈdɪdʒ.ə.t̬əl ˈdiː.tɑːks/', vi: 'cai nghiện thiết bị số / tạm ngưng dùng mạng', example: 'A weekend digital detox helped me feel much calmer.', exampleVi: 'Một cuối tuần tạm ngưng dùng mạng giúp tôi thấy bình tĩnh hơn hẳn.' },
        { en: 'eye strain', ipa: '/aɪ streɪn/', vi: 'mỏi mắt (do nhìn màn hình lâu)', example: 'Staring at spreadsheets all day gives me serious eye strain.', exampleVi: 'Nhìn bảng tính cả ngày làm tôi bị mỏi mắt nặng.' },
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'choáng ngợp, quá tải tinh thần', example: 'Constant messages leave me feeling mentally overwhelmed.', exampleVi: 'Tin nhắn liên tục khiến tôi thấy quá tải tinh thần.' },
        { en: 'recharge', ipa: '/ˌriːˈtʃɑːrdʒ/', vi: 'nạp lại năng lượng', example: 'Walking outside without my phone helps me recharge.', exampleVi: 'Đi dạo ngoài trời không mang điện thoại giúp tôi nạp lại năng lượng.' },
      ],
      patterns: [
        {
          en: 'After staring at screens all week, I feel [mentally drained / overwhelmed] and need to [unplug].',
          vi: 'Sau cả tuần nhìn màn hình, tôi thấy [kiệt sức tinh thần / quá tải] và cần [ngắt kết nối].',
        },
        {
          en: 'Taking a short [digital detox] helps me [sleep better and recharge].',
          vi: 'Thực hiện một đợt [tạm ngưng thiết bị số] ngắn giúp tôi [ngủ ngon và nạp lại năng lượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'overwhelmed /ˌoʊ.vɚˈwelmd/ · recharge /ˌriːˈtʃɑːrdʒ/',
          ipa: '/ˌoʊ.vɚˈwelmd · ˌriːˈtʃɑːrdʒ/',
          tip: { vi: '"overwhelmed" nhấn âm 3 (-WELMD), chữ "h" câm; "recharge" nhấn âm 2 ri-CHÁRJ.', en: 'In "overwhelmed" the "h" is silent (oh-ver-WELMD); stress re-CHARJ on syllable 2.' },
          example: 'unplug · digital detox · overwhelmed · recharge',
        },
      ],
      audioLines: [
        'By Friday afternoon, staring at a laptop and phone all week often leaves me with eye strain.',
        'More than that, feeling pressured to reply instantly makes me mentally overwhelmed.',
        'Last month, I tried a twenty-four-hour digital detox over the weekend.',
        'At first it felt strange not to reach for my phone, yet by evening I felt deeply relaxed.',
        'Unplugging for even one morning helps me recharge and focus better on Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý "unplug", "eye strain", "overwhelmed".', en: 'Listen to the 5 lines, noting "unplug", "eye strain", and "overwhelmed".' },
        { vi: 'Nói 3 câu về dấu hiệu mệt mỏi khi dùng màn hình lâu và cách bạn nạp lại năng lượng.', en: 'Speak 3 sentences about screen fatigue and how you recharge offline.' },
      ],
      voicePromptEn: 'When screens leave me with eye strain and feeling overwhelmed, I unplug for a few hours to recharge.',
      voicePromptVi: 'Khi màn hình làm tôi mỏi mắt và thấy quá tải, tôi ngắt kết nối vài tiếng để nạp lại năng lượng.',
      nextDayTeaser: { vi: 'Ngày 2: Vùng không điện thoại & Giấc ngủ ngon hơn!', en: 'Day 2: Phone-free zones & better sleep!' },
    },
    {
      dayNumber: 2,
      slug: 'phone-free-zones-and-sleep',
      title: { vi: 'Không gian không điện thoại & Giấc ngủ chất lượng', en: 'Phone-Free Zones & Better Sleep' },
      subtitle: { vi: 'phone-free, wind down, blue light, bedside, charging station', en: 'Build simple offline boundaries at meals and bedtime' },
      goal: {
        vi: 'Nghe hiểu cách thiết lập khu vực không điện thoại (bàn ăn, phòng ngủ) để cải thiện giấc ngủ.',
        en: 'Understand how phone-free zones at meals and bedtime improve sleep and focus.',
      },
      intro: {
        vi: 'Ánh sáng xanh và thói quen cầm điện thoại trên giường là kẻ thù của giấc ngủ. Hãy học cách nói về những thay đổi nhỏ như để sạc điện thoại ngoài phòng ngủ.',
        en: 'Blue light and scrolling in bed hurt sleep quality. Learn to talk about small boundaries like charging your phone outside the bedroom.',
      },
      vocab: [
        { en: 'phone-free', ipa: '/foʊn friː/', vi: 'không có điện thoại', example: 'We keep our dinner table strictly phone-free.', exampleVi: 'Chúng tôi giữ bàn ăn hoàn toàn không có điện thoại.' },
        { en: 'wind down', ipa: '/waɪnd daʊn/', vi: 'thư giãn dần trước khi ngủ', example: 'Reading a paperback helps me wind down before bed.', exampleVi: 'Đọc sách giấy giúp tôi thư giãn trước khi ngủ.' },
        { en: 'blue light', ipa: '/bluː laɪt/', vi: 'ánh sáng xanh (từ màn hình)', example: 'Blue light from screens tricks your brain into staying awake.', exampleVi: 'Ánh sáng xanh từ màn hình đánh lừa não bộ tiếp tục tỉnh táo.' },
        { en: 'alarm clock', ipa: '/əˈlɑːrm klɑːk/', vi: 'đồng hồ báo thức', example: 'I bought a cheap alarm clock so my phone stays in the living room.', exampleVi: 'Tôi mua đồng hồ báo thức rẻ tiền để điện thoại ở ngoài phòng khách.' },
      ],
      patterns: [
        {
          en: 'I leave my phone [charging in the living room] so I can [wind down without blue light].',
          vi: 'Tôi để điện thoại [sạc ngoài phòng khách] để có thể [thư giãn mà không bị ánh sáng xanh].',
        },
        {
          en: 'Making [dinner time] phone-free helped us [talk and connect much more].',
          vi: 'Biến [bữa tối] thành giờ không điện thoại giúp chúng tôi [trò chuyện và kết nối nhiều hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'wind down /waɪnd daʊn/ · alarm /əˈlɑːrm/',
          ipa: '/waɪnd daʊn · əˈlɑːrm/',
          tip: { vi: '"wind" (thư giãn) đọc là WÁIND (/aɪ/), khác với "wind" (gió /wɪnd/).', en: 'Pronounce "wind down" with /aɪ/ (WYND down), not like "wind" (air).' },
          example: 'wind down · phone-free · blue light',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You look so well-rested lately! Did you change your sleep routine?' },
        { speaker: 'B', text: 'Yes! I finally made my bedroom a phone-free zone.' },
        { speaker: 'A', text: 'Wait—how do you wake up without your phone alarm?' },
        { speaker: 'B', text: 'I bought a ten-dollar alarm clock and started charging my phone in the kitchen.' },
        { speaker: 'A', text: 'Did that help you fall asleep faster?' },
        { speaker: 'B', text: 'Way faster. Avoiding blue light for thirty minutes lets my brain wind down naturally.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về thói quen thư giãn trước khi ngủ không dùng màn hình.', en: 'Speak 2 sentences about your screen-free bedtime wind-down.' },
      ],
      voicePromptEn: 'Making my bedroom phone-free and avoiding blue light for thirty minutes helps me wind down and sleep much better.',
      voicePromptVi: 'Giữ phòng ngủ không điện thoại và tránh ánh sáng xanh 30 phút giúp tôi thư giãn và ngủ ngon hơn hẳn.',
      nextDayTeaser: { vi: 'Ngày 3: Hoạt động ngoại tuyến (Offline hobbies) & Chánh niệm!', en: 'Day 3: Offline hobbies, nature & being present!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w135d2-q1',
            question: { vi: 'Người B đã thay đổi gì ở phòng ngủ?', en: 'What change did Speaker B make in the bedroom?' },
            options: ['Bought a bigger TV', 'Made it a phone-free zone', 'Painted the walls'],
            correctIndex: 1,
            explanation: { vi: 'Biến phòng ngủ thành khu vực không điện thoại.', en: 'Made the bedroom a phone-free zone.' },
          },
          {
            id: 'w135d2-q2',
            question: { vi: 'Người B dùng gì để báo thức thay điện thoại?', en: 'What does Speaker B use to wake up now?' },
            options: ['A smart watch', 'A $10 alarm clock', 'A neighbor’s call'],
            correctIndex: 1,
            explanation: { vi: 'Mua một chiếc đồng hồ báo thức 10 đô.', en: 'A ten-dollar alarm clock.' },
          },
          {
            id: 'w135d2-q3',
            question: { vi: 'Tránh ánh sáng xanh 30 phút giúp ích gì?', en: 'How does avoiding blue light for 30 minutes help?' },
            options: ['Lets the brain wind down naturally', 'Saves electricity', 'Makes mornings longer'],
            correctIndex: 0,
            explanation: { vi: 'Giúp não bộ thư giãn tự nhiên và ngủ nhanh hơn.', en: 'Lets the brain wind down naturally.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'offline-hobbies-and-being-present',
      title: { vi: 'Sở thích ngoại tuyến & Hiện diện trọn vẹn', en: 'Offline Hobbies & Being Present' },
      subtitle: { vi: 'be present, offline hobby, grayscale, boredom, fresh air', en: 'Replace mindless scrolling with real-world activities' },
      goal: {
        vi: 'Nghe hiểu cách thay thế thói quen lướt mạng vô thức bằng sở thích ngoại tuyến và mẹo màn hình đen trắng.',
        en: 'Understand how offline hobbies and grayscale mode replace mindless scrolling.',
      },
      intro: {
        vi: 'Ngắt kết nối không phải là ngồi chán—mà là thay bằng hoạt động thật ngoài đời như nấu ăn, đi bộ hay đọc sách.',
        en: 'Unplugging works best when you replace scrolling with real-world hobbies like cooking, walking, or reading.',
      },
      vocab: [
        { en: 'be present', ipa: '/biː ˈprez.ənt/', vi: 'hiện diện trọn vẹn (tập trung vào hiện tại)', example: 'Leaving my phone in my bag helps me be present with friends.', exampleVi: 'Để điện thoại trong túi giúp tôi hiện diện trọn vẹn bên bạn bè.' },
        { en: 'mindless scrolling', ipa: '/ˈmaɪnd.ləs ˈskroʊ.lɪŋ/', vi: 'lướt mạng vô thức', example: 'Painting replaced an hour of mindless scrolling.', exampleVi: 'Vẽ tranh đã thay thế một tiếng lướt mạng vô thức của tôi.' },
        { en: 'grayscale', ipa: '/ˈɡreɪ.skeɪl/', vi: 'chế độ màn hình đen trắng', example: 'Switching my screen to grayscale made apps look way less tempting.', exampleVi: 'Chuyển màn hình sang đen trắng làm các ứng dụng bớt hấp dẫn hẳn.' },
        { en: 'get some fresh air', ipa: '/ɡet sʌm freʃ er/', vi: 'ra ngoài hít thở không khí trong lành', example: 'I take a fifteen-minute walk to get some fresh air at lunch.', exampleVi: 'Tôi đi bộ 15 phút hít thở không khí trong lành vào giờ trưa.' },
      ],
      patterns: [
        {
          en: 'Instead of [mindless scrolling], I have been trying to [pick up an offline hobby like cooking].',
          vi: 'Thay vì [lướt mạng vô thức], tôi đang cố [tập một sở thích ngoại tuyến như nấu ăn].',
        },
        {
          en: 'Switching to [grayscale mode] makes my phone feel [like a simple tool again].',
          vi: 'Chuyển sang [chế độ đen trắng] khiến điện thoại [trở lại thành một công cụ đơn giản].',
        },
      ],
      pronunciation: [
        {
          sound: 'grayscale /ˈɡreɪ.skeɪl/ · mindless /ˈmaɪnd.ləs/',
          ipa: '/ˈɡreɪ.skeɪl · ˈmaɪnd.ləs/',
          tip: { vi: '"grayscale" giữ rõ /gr/ và /sk/; "mindless" nhấn âm 1 MÁIND-lớt.', en: 'Keep /gr/ and /sk/ clear in "grayscale"; stress MIND-luhs on syllable 1.' },
          example: 'grayscale · mindless scrolling · be present',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Every time I try to unplug, I get bored after ten minutes and grab my phone again.' },
        { speaker: 'B', text: 'That is super normal—you have to replace mindless scrolling with something hands-on.' },
        { speaker: 'A', text: 'Like what?' },
        { speaker: 'B', text: 'I started cooking new recipes, reading paper books, and taking walks to get some fresh air.' },
        { speaker: 'A', text: 'Any phone trick that helps in the meantime?' },
        { speaker: 'B', text: 'Try grayscale mode! Without bright colors, your phone feels boring in a good way, so you can be present.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về một sở thích ngoại tuyến giúp bạn rời xa màn hình.', en: 'Speak 2 sentences about an offline hobby that keeps you away from screens.' },
      ],
      voicePromptEn: 'Switching my phone to grayscale and picking up offline hobbies like cooking helped me stop mindless scrolling and be more present.',
      voicePromptVi: 'Chuyển điện thoại sang chế độ đen trắng và tập sở thích ngoại tuyến như nấu ăn giúp tôi ngừng lướt vô thức và hiện diện trọn vẹn hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết lập kỳ vọng trả lời tin nhắn & Ranh giới công việc!', en: 'Day 4: Setting healthy reply expectations & boundaries!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w135d3-q1',
            question: { vi: 'Tại sao người A hay cầm lại điện thoại sau 10 phút?', en: 'Why does Speaker A grab the phone again after ten minutes?' },
            options: ['Needs it for work', 'Gets bored', 'Battery is full'],
            correctIndex: 1,
            explanation: { vi: 'Thấy chán ("get bored") khi không có việc thay thế.', en: 'Speaker A gets bored.' },
          },
          {
            id: 'w135d3-q2',
            question: { vi: 'Người B dùng hoạt động ngoại tuyến nào thay cho lướt mạng?', en: 'Which offline hobbies did Speaker B pick up?' },
            options: ['Video games', 'Cooking, paper books, and walks', 'Online shopping'],
            correctIndex: 1,
            explanation: { vi: 'Nấu món mới, đọc sách giấy và đi bộ hít thở không khí.', en: 'Cooking, reading paper books, and taking walks.' },
          },
          {
            id: 'w135d3-q3',
            question: { vi: 'Chế độ màn hình đen trắng (grayscale) có tác dụng gì?', en: 'What does grayscale mode do?' },
            options: ['Speeds up Wi-Fi', 'Makes the phone less tempting without bright colors', 'Takes better photos'],
            correctIndex: 1,
            explanation: { vi: 'Không còn màu sắc rực rỡ nên điện thoại bớt hấp dẫn hơn.', en: 'Makes the phone feel less tempting.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'healthy-reply-boundaries',
      title: { vi: 'Ranh giới trả lời tin nhắn & Kỳ vọng lành mạnh', en: 'Healthy Reply Expectations & Boundaries' },
      subtitle: { vi: 'urgent, boundary, auto-reply, disconnect, guilt-free', en: 'Communicate availability clearly without guilt' },
      goal: {
        vi: 'Nghe hiểu cách đặt ranh giới trả lời tin nhắn công việc/bạn bè một cách lịch sự, không áy náy.',
        en: 'Understand how to set polite reply boundaries and disconnect guilt-free.',
      },
      intro: {
        vi: 'Nhiều người mệt mỏi vì thấy áy náy nếu không trả lời tin nhắn ngay lập tức. Hãy học cách nói về ranh giới lành mạnh.',
        en: 'Many people feel guilty if they do not reply within five minutes. Today you will practice setting clear, polite expectations.',
      },
      vocab: [
        { en: 'guilt-free', ipa: '/ˈɡɪlt.friː/', vi: 'không cảm thấy áy náy / tội lỗi', example: 'Setting an out-of-office message lets me rest guilt-free.', exampleVi: 'Đặt tin nhắn tự động vắng mặt giúp tôi nghỉ ngơi không áy náy.' },
        { en: 'expectation', ipa: '/ˌek.spekˈteɪ.ʃən/', vi: 'sự kỳ vọng, mong đợi', example: 'Set clear expectations about when you check evening emails.', exampleVi: 'Hãy đặt kỳ vọng rõ về thời điểm bạn kiểm tra email buổi tối.' },
        { en: 'urgent', ipa: '/ˈɝː.dʒənt/', vi: 'khẩn cấp', example: 'If something is truly urgent, people can call me directly.', exampleVi: 'Nếu có việc thực sự khẩn cấp, mọi người có thể gọi thẳng cho tôi.' },
        { en: 'disconnect', ipa: '/ˌdɪs.kəˈnekt/', vi: 'ngắt kết nối', example: 'Everyone needs time to disconnect after work hours.', exampleVi: 'Ai cũng cần thời gian ngắt kết nối sau giờ làm việc.' },
      ],
      patterns: [
        {
          en: 'I no longer check [work messages] after seven p.m., though people can [call me if it is urgent].',
          vi: 'Tôi không còn kiểm tra [tin nhắn công việc] sau 7 giờ tối nữa, nhưng mọi người có thể [gọi tôi nếu khẩn cấp].',
        },
        {
          en: 'Communicating your [boundaries] early helps you [disconnect guilt-free].',
          vi: 'Nói rõ [ranh giới] từ sớm giúp bạn [ngắt kết nối mà không thấy áy náy].',
        },
      ],
      pronunciation: [
        {
          sound: 'urgent /ˈɝː.dʒənt/ · guilt-free /ˈɡɪlt.friː/',
          ipa: '/ˈɝː.dʒənt · ˈɡɪlt.friː/',
          tip: { vi: '"urgent" đọc là Ớ-jầnt (âm /ɝː/ + /dʒ/); "guilt" đọc là GÍLT (chữ "u" câm).', en: 'Say ER-juhnt for "urgent", and remember "u" is silent in "guilt" (GILT).' },
          example: 'urgent · guilt-free · disconnect',
        },
      ],
      audioLines: [
        'A: Do you ever feel guilty when you take a few hours to reply to messages?',
        'B: I used to! Now I set clear expectations with both coworkers and friends.',
        'A: How do you explain that without sounding rude?',
        'B: I tell my team I disconnect after seven p.m., and they can call if anything is truly urgent.',
        'A: That is super reasonable. Nobody actually expects instant replies at ten at night.',
        'B: Exactly—once you set that boundary, resting feels completely guilt-free.',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu đặt ranh giới trả lời tin nhắn buổi tối một cách lịch sự.', en: 'Speak 2 sentences politely setting evening reply boundaries.' },
      ],
      voicePromptEn: 'I disconnect from work chat after seven p.m. so I can rest guilt-free, though teammates can always call if it is urgent.',
      voicePromptVi: 'Tôi ngắt kết nối khỏi nhóm chat công việc sau 7 giờ tối để nghỉ ngơi thoải mái, nhưng đồng nghiệp luôn có thể gọi nếu khẩn cấp.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về cân bằng số & sức khỏe tinh thần!', en: 'Day 5: 60-second talk on digital wellbeing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w135d4-q1',
            question: { vi: 'Người B làm gì để không thấy áy náy khi trả lời chậm?', en: 'How did Speaker B stop feeling guilty about slow replies?' },
            options: ['Deleted all chat apps', 'Set clear expectations with coworkers and friends', 'Turned off the phone forever'],
            correctIndex: 1,
            explanation: { vi: 'Đặt kỳ vọng rõ ràng với cả đồng nghiệp lẫn bạn bè.', en: 'Set clear expectations with coworkers and friends.' },
          },
          {
            id: 'w135d4-q2',
            question: { vi: 'Nếu có việc thực sự khẩn cấp sau 7 giờ tối thì làm sao?', en: 'What if something is truly urgent after 7 p.m.?' },
            options: ['Wait three days', 'Call Speaker B directly', 'Send ten emails'],
            correctIndex: 1,
            explanation: { vi: 'Đồng nghiệp có thể gọi điện trực tiếp.', en: 'They can call directly.' },
          },
          {
            id: 'w135d4-q3',
            question: { vi: 'Kết quả khi đặt được ranh giới rõ ràng là gì?', en: 'What is the result of setting that boundary?' },
            options: ['Resting feels guilt-free', 'More meetings', 'Slower Wi-Fi'],
            correctIndex: 0,
            explanation: { vi: 'Nghỉ ngơi hoàn toàn không còn cảm giác áy náy ("guilt-free").', en: 'Resting feels guilt-free.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'digital-detox-monologue',
      title: { vi: 'Bài nói 60 giây: Giữ sức khỏe tinh thần thời đại số', en: '60-Second Talk: Protecting Mental Wellbeing' },
      subtitle: { vi: 'Tổng hợp unplug, phone-free zones, sở thích ngoại tuyến và ranh giới', en: 'Present your personal digital-wellbeing plan' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây kế hoạch ngắt kết nối và chăm sóc sức khỏe tinh thần số.',
        en: 'Present your digital detox and mental wellbeing habits fluently in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 ghép toàn bộ từ vựng Tuần 135 thành một bài chia sẻ sâu sắc, tự nhiên ở trình độ B1.',
        en: 'Day 5 brings Week 135 vocabulary together into a thoughtful B1 talk on digital wellbeing.',
      },
      vocab: [
        { en: 'in balance', ipa: '/ɪn ˈbæl.əns/', vi: 'ở trạng thái cân bằng', example: 'Small boundaries keep my tech use in balance.', exampleVi: 'Những ranh giới nhỏ giúp việc dùng công nghệ của tôi luôn cân bằng.' },
      ],
      patterns: [
        {
          en: 'To protect my mental wellbeing, I [keep my bedroom phone-free], [take regular offline breaks], and [set clear reply boundaries].',
          vi: 'Để bảo vệ sức khỏe tinh thần, tôi [giữ phòng ngủ không điện thoại], [nghỉ ngoại tuyến đều đặn] và [đặt ranh giới trả lời rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'overwhelmed · wind down · guilt-free',
          ipa: '/ˌoʊ.vɚˈwelmd · waɪnd daʊn · ˈɡɪlt.friː/',
          tip: { vi: 'Nói chậm rãi, thư thái đúng tinh thần chăm sóc sức khỏe tinh thần.', en: 'Speak at a calm, unhurried pace.' },
          example: 'overwhelmed · wind down · guilt-free',
        },
      ],
      audioLines: [
        'Technology makes life convenient, yet being connected twenty-four seven can leave us feeling overwhelmed.',
        'To avoid eye strain and burnout, I make time to unplug every evening and Sunday morning.',
        'My biggest win was making my bedroom a phone-free zone so my brain can wind down without blue light.',
        'During the day, switching my screen to grayscale and taking walks for fresh air help me stay present.',
        'Finally, setting clear reply expectations after seven p.m. lets me recharge completely guilt-free.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nắm các ý chính.', en: 'Listen twice and note the key wellbeing habits.' },
        { vi: 'Tự nói 45–60 giây về cách bạn ngắt kết nối và giữ cân bằng số.', en: 'Record a 45–60 second talk on your digital wellbeing habits.' },
      ],
      voicePromptEn: 'Making my bedroom phone-free, taking offline walks, and disconnecting after seven p.m. let me recharge guilt-free.',
      voicePromptVi: 'Giữ phòng ngủ không điện thoại, đi bộ ngoại tuyến và ngắt kết nối sau 7 giờ tối giúp tôi nạp lại năng lượng mà không áy náy.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Ngắt kết nối & Sức khỏe số!', en: 'Day 6: Speed Drill on Digital Detox & Wellbeing!' },
    },
    {
      dayNumber: 6,
      slug: 'week135-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ngắt kết nối & Sức khỏe số', en: 'Speed Drill: Digital Wellbeing' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên khi trả lời về dấu hiệu quá tải, giấc ngủ, sở thích ngoại tuyến và ranh giới tin nhắn.',
        en: 'Answer questions on digital fatigue, sleep, offline hobbies, and boundaries swiftly.',
      },
      intro: {
        vi: 'Trả lời rõ ràng, tự tin, lồng ghép từ vựng B1 của tuần.',
        en: 'Respond clearly and naturally using the week’s B1 vocabulary.',
      },
      vocab: [
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'ngắt kết nối', example: 'Unplug on Sunday mornings.', exampleVi: 'Hãy ngắt kết nối vào sáng Chủ Nhật.' },
      ],
      patterns: [
        {
          en: 'It helps me [wind down / recharge / be present]...',
          vi: 'Nó giúp tôi [thư giãn / nạp năng lượng / hiện diện trọn vẹn]...',
        },
      ],
      pronunciation: [
        {
          sound: 'digital detox · eye strain · grayscale',
          ipa: '/ˈdɪdʒ.ə.t̬əl ˈdiː.tɑːks · aɪ streɪn · ˈɡreɪ.skeɪl/',
          tip: { vi: 'Giữ rõ âm /dʒ/ trong "digital" và /st/ trong "eye strain".', en: 'Keep /dʒ/ in "digital" and /st/ in "eye strain" crisp.' },
          example: 'digital detox · eye strain · grayscale',
        },
      ],
      audioLines: [
        'How do you recharge after a heavy week on screens? I unplug on Sunday morning, walk outside, and enjoy an offline hobby!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'A short digital detox with offline hobbies and a phone-free bedroom helps me sleep better and feel less overwhelmed.',
      voicePromptVi: 'Một đợt ngắt kết nối ngắn cùng sở thích ngoại tuyến và phòng ngủ không điện thoại giúp tôi ngủ ngon và bớt quá tải.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cùng bạn về kế hoạch "Cuối tuần không màn hình"!', en: 'Day 7: Role-play planning a weekend digital detox with a friend!' },
      speedDrill: [
        {
          id: 'w135-sd1',
          questionEn: 'What are two signs that you need a digital detox?',
          questionVi: 'Hai dấu hiệu cho thấy bạn cần ngắt kết nối thiết bị số là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Getting eye strain from screens and feeling mentally overwhelmed by constant messages.',
          hintVi: 'Dùng "eye strain" và "overwhelmed".',
        },
        {
          id: 'w135-sd2',
          questionEn: 'Why is keeping your phone out of the bedroom helpful?',
          questionVi: 'Tại sao để điện thoại ngoài phòng ngủ lại có ích?',
          responseSeconds: 5,
          modelAnswerEn: 'Avoiding blue light lets your brain wind down naturally and improves sleep.',
          hintVi: 'Dùng "blue light" và "wind down".',
        },
        {
          id: 'w135-sd3',
          questionEn: 'How can grayscale mode reduce mindless scrolling?',
          questionVi: 'Chế độ đen trắng giúp giảm lướt mạng vô thức thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Without bright colors, apps look less tempting so you put the phone down sooner.',
          hintVi: 'Nhắc "less tempting" hoặc "bright colors".',
        },
        {
          id: 'w135-sd4',
          questionEn: 'What offline activity helps you recharge?',
          questionVi: 'Hoạt động ngoại tuyến nào giúp bạn nạp lại năng lượng?',
          responseSeconds: 5,
          modelAnswerEn: 'Going for a walk to get fresh air or cooking a meal without checking my phone.',
          hintVi: 'Dùng "fresh air" hoặc "offline hobby".',
        },
        {
          id: 'w135-sd5',
          questionEn: 'How do you disconnect after work without feeling guilty?',
          questionVi: 'Làm sao bạn ngắt kết nối sau giờ làm mà không thấy áy náy?',
          responseSeconds: 5,
          modelAnswerEn: 'Set clear reply expectations with teammates and let them call if anything is urgent.',
          hintVi: 'Dùng "expectations" và "urgent".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week135-roleplay-digital-detox',
      title: { vi: 'Nhập vai: Lên kế hoạch cuối tuần Ngắt kết nối cùng bạn', en: 'Role-Play: Planning a Weekend Digital Detox' },
      subtitle: { vi: '8 lượt hội thoại cùng bạn thân Hannah', en: '8-turn realistic conversation with Hannah' },
      goal: {
        vi: 'Chia sẻ cảm giác quá tải số, gợi ý vùng không điện thoại, sở thích ngoại tuyến và cách đặt ranh giới tin nhắn.',
        en: 'Share digital-fatigue experiences and propose practical unplugging habits.',
      },
      intro: {
        vi: 'Cô bạn Hannah dạo này ngủ không ngon vì cứ lướt điện thoại khuya và thấy mệt mỏi với công việc. Hãy rủ cô ấy thử vài thói quen ngắt kết nối nhé.',
        en: 'Your friend Hannah has been sleeping poorly from late-night scrolling and feels drained. Suggest a gentle digital detox plan.',
      },
      vocab: [
        { en: 'screen-free', ipa: '/skriːn friː/', vi: 'không màn hình', example: 'Let us do a screen-free Sunday morning hike.', exampleVi: 'Cuối tuần này đi leo núi sáng Chủ Nhật không màn hình nhé.' },
      ],
      patterns: [
        {
          en: 'Why don’t we [unplug for Sunday morning] and [do something offline] to recharge?',
          vi: 'Sao tụi mình không [ngắt kết nối sáng Chủ Nhật] và [làm gì đó ngoại tuyến] để nạp lại năng lượng nhỉ?',
        },
      ],
      pronunciation: [
        {
          sound: 'unplug · wind down · guilt-free',
          ipa: '/ʌnˈplʌɡ · waɪnd daʊn · ˈɡɪlt.friː/',
          tip: { vi: 'Giữ giọng điệu đồng cảm, khích lệ nhẹ nhàng.', en: 'Keep an empathetic, encouraging tone.' },
          example: 'unplug · wind down · guilt-free',
        },
      ],
      audioLines: [
        'Let us try a screen-free Sunday morning—just fresh air, coffee, and being present.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Hannah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'Start small by making your bedroom phone-free, switching to grayscale, and unplugging for a walk to recharge.',
      voicePromptVi: 'Hãy bắt đầu nhỏ bằng cách giữ phòng ngủ không điện thoại, bật màn hình đen trắng và ngắt kết nối đi dạo để nạp năng lượng.',
      nextDayTeaser: { vi: 'Tuần 136: Checkpoint 12 · Ôn tập tổng hợp Tuần 127–135!', en: 'Week 136: Checkpoint 12 · Weeks 127–135 Review!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện với bạn thân Hannah về việc giảm mệt mỏi số và rủ nhau thử ngắt kết nối cuối tuần.', en: 'Chatting with friend Hannah about digital fatigue and planning a refreshing offline weekend.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Friend)',
        lines: [
          { speaker: 'partner', en: 'I am exhausted lately. My eyes hurt from screens all day, and I still end up scrolling in bed until midnight.', vi: 'Dạo này mình kiệt sức quá. Mắt đau vì nhìn màn hình cả ngày, vậy mà tối vẫn lướt điện thoại trên giường tới nửa đêm.' },
          { speaker: 'learner', en: 'That sounds like classic eye strain and digital fatigue! Maybe it is time for a small digital detox.', vi: 'Nghe đúng kiểu mỏi mắt và kiệt sức số đấy! Có lẽ đã tới lúc làm một đợt ngắt kết nối ngắn rồi.', hint: { vi: 'Nhắc "eye strain" và "digital detox".', en: 'Mention eye strain and a digital detox.' } },
          { speaker: 'partner', en: 'I want to, but I always worry I will miss an important message or feel bored.', vi: 'Mình cũng muốn lắm, nhưng cứ lo lỡ tin nhắn quan trọng hoặc thấy chán.' },
          { speaker: 'learner', en: 'Start with a phone-free bedroom—buy a simple alarm clock so you can wind down without blue light.', vi: 'Hãy bắt đầu bằng phòng ngủ không điện thoại—mua một chiếc đồng hồ báo thức đơn giản để thư giãn không ánh sáng xanh nhé.', hint: { vi: 'Gợi ý "phone-free", "alarm clock" và "blue light".', en: 'Suggest a phone-free bedroom, alarm clock, and avoiding blue light.' } },
          { speaker: 'partner', en: 'Oh, keeping the phone out of the bedroom actually sounds doable! What about during the day?', vi: 'Ồ, để điện thoại ngoài phòng ngủ nghe khả thi đấy! Còn ban ngày thì sao?' },
          { speaker: 'learner', en: 'Try switching your screen to grayscale so mindless scrolling feels less tempting, and pick up an offline hobby.', vi: 'Thử chuyển màn hình sang đen trắng để bớt bị cuốn lướt vô thức, và tập thêm một sở thích ngoại tuyến xem.', hint: { vi: 'Dùng "grayscale", "mindless scrolling" và "offline hobby".', en: 'Use "grayscale", "mindless scrolling", and "offline hobby".' } },
          { speaker: 'partner', en: 'Good idea! Still, how do you stop feeling guilty when people message you in the evening?', vi: 'Ý hay đấy! Nhưng làm sao hết thấy áy náy khi mọi người nhắn tin buổi tối?' },
          { speaker: 'learner', en: 'Set clear expectations that you disconnect after seven and they can call if it is urgent—then we can go get fresh air guilt-free this Sunday!', vi: 'Đặt kỳ vọng rõ là bạn ngắt kết nối sau 7 giờ và họ có thể gọi nếu gấp—rồi Chủ Nhật này tụi mình đi hít thở không khí trong lành thoải mái nhé!', hint: { vi: 'Dùng "expectations", "urgent", "guilt-free" và "fresh air".', en: 'Use expectations, urgent, guilt-free, and fresh air.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w135-c1', label: { vi: 'Dùng chuẩn từ vựng sức khỏe số (digital detox, wind down, grayscale, guilt-free)', en: 'Accurate digital-wellbeing vocabulary' }, description: { vi: 'Sử dụng tự nhiên ít nhất 4 từ/cụm của tuần.', en: 'Used at least 4 target terms naturally.' }, maxPoints: 5 },
        { id: 'w135-c2', label: { vi: 'Đưa lời khuyên từng bước thực tế, dễ áp dụng', en: 'Practical, encouraging advice' }, description: { vi: 'Giải quyết được cả chuyện ngủ, chán khi rời máy và áp lực trả lời.', en: 'Addressed sleep, boredom, and reply guilt.' }, maxPoints: 5 },
        { id: 'w135-c3', label: { vi: 'Phát âm rõ overwhelmed, wind down, guilt-free', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm và âm cuối chính xác.', en: 'Accurate stress and endings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_136 = buildWeekLessons({
  weekNumber: 136,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 12 · Ôn tập Tuần 127–135',
  weekTitleEn: 'Checkpoint 12 · Weeks 127–135 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint-12-habits-and-security-review',
      title: { vi: 'Ôn tập 1: Thói quen số & An toàn mạng', en: 'Review 1: Digital Habits & Cybersecurity' },
      subtitle: { vi: 'screen time, algorithm, phishing, 2FA, password manager', en: 'Consolidate Weeks 127–128 core language' },
      goal: {
        vi: 'Ôn và kết hợp mượt mà từ vựng về thói quen lướt mạng, quản lý thông báo và bảo vệ tài khoản.',
        en: 'Review and combine vocabulary on screen time, notifications, phishing, and 2FA.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 12! Tuần 136 tổng hợp toàn bộ Module 5 (Tuần 127–135) qua các bài ôn tập, nghe hiểu tổng hợp, speed drill và nhập vai đánh giá.',
        en: 'Welcome to Checkpoint 12! Week 136 consolidates all of Module 5 (Weeks 127–135) across habits, security, remote work, AI, news, learning, calls, specs, and wellbeing.',
      },
      vocab: [
        { en: 'mindful', ipa: '/ˈmaɪnd.fəl/', vi: 'tỉnh táo, có ý thức', example: 'Being mindful online protects both your time and your privacy.', exampleVi: 'Tỉnh táo khi lên mạng bảo vệ cả thời gian lẫn quyền riêng tư của bạn.' },
        { en: 'two-factor authentication', ipa: '/ˌtuː ˈfæk.tɚ ɔːˌθen.təˈkeɪ.ʃən/', vi: 'xác thực hai lớp', example: 'Two-factor authentication blocks most unauthorized logins.', exampleVi: 'Xác thực hai lớp chặn được phần lớn các lượt đăng nhập trái phép.' },
        { en: 'phishing', ipa: '/ˈfɪʃ.ɪŋ/', vi: 'lừa đảo giả mạo', example: 'Always verify urgent links directly in the official app to avoid phishing.', exampleVi: 'Luôn kiểm tra đường link khẩn cấp trực tiếp trong app chính thức để tránh lừa đảo.' },
        { en: 'screen time', ipa: '/ˈskriːn taɪm/', vi: 'thời gian nhìn màn hình', example: 'Muting group chats cut my screen time in half.', exampleVi: 'Tắt thông báo nhóm chat giúp giảm một nửa thời gian nhìn màn hình.' },
      ],
      patterns: [
        {
          en: 'On the one hand, [digital tools keep us connected]; on the other hand, we need [strong privacy and time limits].',
          vi: 'Một mặt, [công cụ số giúp ta kết nối]; mặt khác, ta cần [bảo mật chặt và giới hạn thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithm · privacy · phishing · authentication',
          ipa: '/ˈæl.ɡə.rɪ.ðəm · ˈpraɪ.və.si · ˈfɪʃ.ɪŋ · ɔːˌθen.təˈkeɪ.ʃən/',
          tip: { vi: 'Kiểm tra lại trọng âm 4 từ khóa hay gặp nhất của Tuần 127–128.', en: 'Review word stress on the four flagship terms from Weeks 127–128.' },
          example: 'algorithm · privacy · phishing · authentication',
        },
      ],
      audioLines: [
        'Being smart online starts with controlling both your attention and your security.',
        'To manage screen time, I mute noisy group chats and curate my feed instead of letting the algorithm decide.',
        'For cybersecurity, I use a password manager and enable two-factor authentication on every key account.',
        'Whenever a suspicious text pops up, I look for red flags and verify it in the official app.',
        'Those two habits alone prevent most distractions and phishing scams.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu tổng hợp Tuần 127–128.', en: 'Listen to the 5-line synthesis of Weeks 127–128.' },
        { vi: 'Tự nói 3 câu kết hợp chủ đề kiểm soát màn hình và bảo mật.', en: 'Speak 3 sentences combining screen-time control and account security.' },
      ],
      voicePromptEn: 'I curate my feed to cut down screen time, use a password manager, and verify suspicious links to avoid phishing.',
      voicePromptVi: 'Tôi chọn lọc bảng tin để giảm thời gian màn hình, dùng trình quản lý mật khẩu và xác minh link đáng ngờ để tránh lừa đảo.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập 2 — Làm việc từ xa, AI & Kiểm chứng tin tức!', en: 'Day 2: Review 2 — Remote Work, AI & Media Literacy!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint-12-work-ai-news-review',
      title: { vi: 'Ôn tập 2: Làm việc từ xa, AI & Kiểm chứng tin', en: 'Review 2: Remote Work, AI & Media Literacy' },
      subtitle: { vi: 'hybrid, async, prompt, double-check, credible source', en: 'Review Weeks 129–131 workplace and critical-thinking skills' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi kết hợp quy trình làm việc từ xa, dùng AI có kiểm chứng và đánh giá nguồn tin.',
        en: 'Understand a conversation combining remote work, AI verification, and fact-checking.',
      },
      intro: {
        vi: 'Hôm nay ta ghép kỹ năng công sở số (Tuần 129), AI (Tuần 130) và kiểm chứng thông tin (Tuần 131) vào một tình huống thực tế.',
        en: 'Today we connect digital workplace habits (Week 129), AI prompting (Week 130), and fact-checking (Week 131).',
      },
      vocab: [
        { en: 'async', ipa: '/ˈeɪ.sɪŋk/', vi: 'bất đồng bộ', example: 'Async updates in threads keep hybrid teams focused.', exampleVi: 'Cập nhật bất đồng bộ trong thread giúp nhóm hybrid tập trung.' },
        { en: 'prompt', ipa: '/prɑːmpt/', vi: 'câu lệnh cho AI', example: 'A clear prompt saves time when drafting summaries.', exampleVi: 'Câu lệnh rõ giúp tiết kiệm thời gian khi soạn bản tóm tắt.' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại', example: 'Always double-check AI stats against credible sources.', exampleVi: 'Luôn kiểm tra lại số liệu AI bằng các nguồn uy tín.' },
        { en: 'credible', ipa: '/ˈkred.ə.bəl/', vi: 'đáng tin cậy', example: 'Cross-check surprising claims on two credible outlets.', exampleVi: 'Kiểm tra chéo các tuyên bố gây sốc trên hai nguồn uy tín.' },
      ],
      patterns: [
        {
          en: 'I use AI to [draft async updates], then I [double-check every fact] against [credible sources].',
          vi: 'Tôi dùng AI để [soạn nháp cập nhật bất đồng bộ], rồi [kiểm tra lại mọi thông tin] qua [nguồn uy tín].',
        },
      ],
      pronunciation: [
        {
          sound: 'hybrid · summarize · exaggerate',
          ipa: '/ˈhaɪ.brɪd · ˈsʌm.ə.raɪz · ɪɡˈzædʒ.ə.reɪt/',
          tip: { vi: 'Giữ rõ trọng âm ở HAI-brịd, SÁM-ơ-raiz và ig-ZÁ-jơ-rết.', en: 'Keep stress crisp on HY-brid, SUM-uh-ryz, and ig-ZA-juh-rayt.' },
          example: 'hybrid · summarize · exaggerate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Working hybrid has been great, though our team still gets bogged down in long reports.' },
        { speaker: 'B', text: 'Same! I use AI with a clear prompt to summarize meeting notes before posting async updates.' },
        { speaker: 'A', text: 'Nice! Do you ever worry about AI making numbers up?' },
        { speaker: 'B', text: 'Definitely, so I always double-check data against our shared folder and credible sources.' },
        { speaker: 'A', text: 'That is just like reading the news—never trust a dramatic clickbait headline without checking evidence.' },
        { speaker: 'B', text: 'Exactly. Critical thinking matters more than ever in a digital workplace.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm tổng hợp.', en: 'Listen and complete the 3 review quiz items.' },
        { vi: 'Nói 2 câu kết nối làm việc từ xa, AI và kiểm chứng thông tin.', en: 'Speak 2 sentences connecting remote work, AI, and fact-checking.' },
      ],
      voicePromptEn: 'I use a clear prompt to summarize notes for async updates, then double-check every number against credible sources.',
      voicePromptVi: 'Tôi dùng câu lệnh rõ để tóm tắt ghi chú cho cập nhật bất đồng bộ, rồi kiểm tra lại mọi con số với nguồn uy tín.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập 3 — Học online & Giao tiếp Video Call!', en: 'Day 3: Review 3 — Online Learning & Video Call Etiquette!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w136d2-q1',
            question: { vi: 'Người B dùng AI để làm gì trước khi đăng cập nhật bất đồng bộ?', en: 'What does Speaker B use AI for before posting async updates?' },
            options: ['To schedule calls', 'To summarize meeting notes', 'To edit videos'],
            correctIndex: 1,
            explanation: { vi: 'Dùng câu lệnh rõ để tóm tắt ghi chú cuộc họp.', en: 'To summarize meeting notes.' },
          },
          {
            id: 'w136d2-q2',
            question: { vi: 'Người B xử lý rủi ro AI bịa số liệu thế nào?', en: 'How does Speaker B handle AI making up numbers?' },
            options: ['Ignores the numbers', 'Double-checks against shared folders & credible sources', 'Stops using AI completely'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm tra lại bằng thư mục chung và các nguồn đáng tin cậy.', en: 'Double-checks against shared folders and credible sources.' },
          },
          {
            id: 'w136d2-q3',
            question: { vi: 'Cả hai đồng ý kỹ năng nào quan trọng hơn bao giờ hết?', en: 'Which skill do both speakers agree matters more than ever?' },
            options: ['Fast typing', 'Critical thinking', 'Graphic design'],
            correctIndex: 1,
            explanation: { vi: 'Tư duy phản biện ("critical thinking").', en: 'Critical thinking.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint-12-learning-and-calls-review',
      title: { vi: 'Ôn tập 3: Tự học Online & Họp Video Call', en: 'Review 3: Online Learning & Video Calls' },
      subtitle: { vi: 'takeaway, hands-on, on mute, zoom in, headset', en: 'Review Weeks 132–133 communication skills' },
      goal: {
        vi: 'Nghe hiểu và phản hồi tự tin trong tình huống hội thảo học tập trực tuyến kèm xử lý lỗi âm thanh, màn hình.',
        en: 'Understand and navigate online workshops alongside audio and screen-sharing fixes.',
      },
      intro: {
        vi: 'Ngày 3 ôn lại Tuần 132 (Học online) và Tuần 133 (Video call) trong bối cảnh một buổi workshop trực tuyến.',
        en: 'Day 3 combines Week 132 (Online Learning) and Week 133 (Video Calls) in a live workshop scenario.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điểm rút ra cốt lõi', example: 'Sharing one takeaway in the chat keeps workshops interactive.', exampleVi: 'Chia sẻ một điểm rút ra vào khung chat giúp buổi học tương tác hơn.' },
        { en: 'choppy', ipa: '/ˈtʃɑː.pi/', vi: 'bị giật, đứt quãng', example: 'Turn off extra tabs if your audio gets choppy.', exampleVi: 'Hãy tắt bớt thẻ trình duyệt nếu tiếng bị giật.' },
        { en: 'zoom in', ipa: '/zuːm ɪn/', vi: 'phóng to', example: 'Zoom in on the slide so everyone can read the chart.', exampleVi: 'Phóng to slide lên để mọi người đọc được biểu đồ nhé.' },
        { en: 'replay', ipa: '/ˈriː.pleɪ/', vi: 'bản ghi hình lại', example: 'The replay includes English subtitles and the transcript.', exampleVi: 'Bản ghi lại có kèm phụ đề tiếng Anh và bản chép lời.' },
      ],
      patterns: [
        {
          en: 'Before we wrap up the webinar, could you [zoom in on the slide] and [drop the replay link in the chat]?',
          vi: 'Trước khi kết thúc hội thảo, bạn có thể [phóng to slide] và [gửi link bản ghi vào khung chat] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'tutorial · echo · headset',
          ipa: '/tuːˈtɔːr.i.əl · ˈek.oʊ · ˈhed.set/',
          tip: { vi: 'Ôn lại cách đọc chuẩn /k/ trong "echo" và trọng âm "tu-TOR-ial".', en: 'Review /k/ in "echo" and stress in "tu-TOR-ial".' },
          example: 'tutorial · echo · headset',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to tonight’s live hands-on workshop! Can everyone hear me without any echo?' },
        { speaker: 'B', text: 'Loud and clear! Could you zoom in a bit on your code editor before we start?' },
        { speaker: 'A', text: 'Good catch—switching to full screen now. Oh, and Sam, I think you are on mute.' },
        { speaker: 'B', text: 'Oops, thanks! I just wanted to ask if the replay will have English subtitles.' },
        { speaker: 'A', text: 'Yes, we will email the replay and transcript tomorrow so you can review your takeaways.' },
        { speaker: 'B', text: 'Awesome, let us dive in!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu vừa hướng dẫn kỹ thuật gọi vừa hỏi về bản ghi bài học.', en: 'Speak 2 sentences handling a call fix and asking about a lesson replay.' },
      ],
      voicePromptEn: 'Could you zoom in on the slide? Also, will the replay include English subtitles and a transcript so we can review our takeaways?',
      voicePromptVi: 'Bạn phóng to slide chút được không? À bản ghi lại có kèm phụ đề tiếng Anh và bản chép lời để tụi mình xem lại ý chính không?',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập 4 — Chọn thiết bị công nghệ & Ngắt kết nối lành mạnh!', en: 'Day 4: Review 4 — Tech Specs & Digital Wellbeing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w136d3-q1',
            question: { vi: 'Người B nhờ người dẫn làm gì trước khi bắt đầu?', en: 'What did Speaker B ask the host to do?' },
            options: ['Speak slower', 'Zoom in on the code editor', 'Turn off the camera'],
            correctIndex: 1,
            explanation: { vi: 'Nhờ phóng to ("zoom in") trình soạn thảo code.', en: 'Zoom in on the code editor.' },
          },
          {
            id: 'w136d3-q2',
            question: { vi: 'Sam gặp lỗi gì khi định đặt câu hỏi?', en: 'What glitch happened to Sam?' },
            options: ['Was on mute', 'Lost internet', 'Wrong link'],
            correctIndex: 0,
            explanation: { vi: 'Sam đang bị tắt mic ("on mute").', en: 'Sam was on mute.' },
          },
          {
            id: 'w136d3-q3',
            question: { vi: 'Ngày mai học viên sẽ nhận được gì qua email?', en: 'What will learners receive by email tomorrow?' },
            options: ['A new headset', 'The replay and transcript', 'A paper book'],
            correctIndex: 1,
            explanation: { vi: 'Bản ghi lại ("replay") và bản chép lời ("transcript").', en: 'The replay and transcript.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint-12-gadgets-and-wellbeing-review',
      title: { vi: 'Ôn tập 4: Thiết bị công nghệ & Sức khỏe số', en: 'Review 4: Tech Gadgets & Digital Wellbeing' },
      subtitle: { vi: 'specs, value for money, unplug, phone-free, recharge', en: 'Review Weeks 134–135 buying smart and resting well' },
      goal: {
        vi: 'Nghe hiểu cách cân bằng giữa việc chọn công cụ công nghệ tốt và giữ ranh giới ngắt kết nối để bảo vệ sức khỏe.',
        en: 'Understand how to balance smart tech choices with healthy offline boundaries.',
      },
      intro: {
        vi: 'Công nghệ tốt giúp bạn làm việc hiệu quả hơn, nhưng chỉ khi bạn biết chọn đúng thứ cần thiết và biết lúc nào nên đặt máy xuống.',
        en: 'Great tech supports your life only when you buy what you actually need and know when to unplug.',
      },
      vocab: [
        { en: 'value for money', ipa: '/ˈvæl.juː fɚ ˈmʌn.i/', vi: 'đáng đồng tiền', example: 'Replacing a battery is often better value for money than upgrading.', exampleVi: 'Thay pin thường đáng tiền hơn là nâng cấp máy mới.' },
        { en: 'overkill', ipa: '/ˈoʊ.vɚ.kɪl/', vi: 'dư thừa quá mức', example: 'Buying the newest flagship phone every year is overkill.', exampleVi: 'Năm nào cũng mua điện thoại cao cấp nhất là quá dư thừa.' },
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'ngắt kết nối', example: 'Unplugging at night protects your sleep from blue light.', exampleVi: 'Ngắt kết nối ban đêm bảo vệ giấc ngủ khỏi ánh sáng xanh.' },
        { en: 'guilt-free', ipa: '/ˈɡɪlt.friː/', vi: 'không áy náy', example: 'Enjoy your offline hobbies completely guilt-free.', exampleVi: 'Hãy tận hưởng sở thích ngoại tuyến mà không hề áy náy.' },
      ],
      patterns: [
        {
          en: 'A lightweight laptop with great battery life helps me finish work faster so I can [unplug guilt-free].',
          vi: 'Một chiếc laptop nhẹ pin lâu giúp tôi làm xong việc nhanh hơn để [ngắt kết nối thoải mái].',
        },
      ],
      pronunciation: [
        {
          sound: 'refurbished · durable · overwhelmed',
          ipa: '/ˌriːˈfɝː.bɪʃt · ˈdʊr.ə.bəl · ˌoʊ.vɚˈwelmd/',
          tip: { vi: 'Nhấn đúng trọng âm khi nói các tính từ mô tả thiết bị và cảm xúc.', en: 'Keep stress accurate on gadget and wellbeing adjectives.' },
          example: 'refurbished · durable · overwhelmed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I finally picked up that lightweight 14-inch laptop—way better value for money than the Pro.' },
        { speaker: 'B', text: 'Nice! How is the battery life and display so far?' },
        { speaker: 'A', text: 'Awesome! Because it runs so smoothly, I finish my work by six and unplug guilt-free.' },
        { speaker: 'B', text: 'Love that. Are you still keeping your bedroom phone-free?' },
        { speaker: 'A', text: 'Yes, avoiding blue light and taking offline walks for fresh air really keeps eye strain away.' },
        { speaker: 'B', text: 'Smart tech plus healthy boundaries—that is the best combo.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu kết nối giữa thiết bị phù hợp và thói quen nghỉ ngơi số.', en: 'Speak 2 sentences linking right-sized tech with offline rest.' },
      ],
      voicePromptEn: 'Choosing a lightweight laptop with good value for money helps me finish on time and unplug guilt-free in the evening.',
      voicePromptVi: 'Chọn một chiếc laptop nhẹ đáng tiền giúp tôi xong việc đúng giờ và ngắt kết nối thoải mái vào buổi tối.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 90 giây toàn bộ Module 5!', en: 'Day 5: 90-second capstone talk covering Module 5!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w136d4-q1',
            question: { vi: 'Người A nhận xét chiếc laptop 14 inch thế nào?', en: 'How does Speaker A describe the 14-inch laptop?' },
            options: ['Too heavy', 'Better value for money than the Pro', 'Weak battery'],
            correctIndex: 1,
            explanation: { vi: 'Nhẹ và đáng tiền hơn bản Pro ("way better value for money").', en: 'Lightweight and better value for money.' },
          },
          {
            id: 'w136d4-q2',
            question: { vi: 'Nhờ máy chạy mượt, người A làm được gì lúc 6 giờ?', en: 'What can Speaker A do by 6 p.m.?' },
            options: ['Work overtime', 'Finish work and unplug guilt-free', 'Play games all night'],
            correctIndex: 1,
            explanation: { vi: 'Xong việc lúc 6 giờ và ngắt kết nối thoải mái không áy náy.', en: 'Finish work and unplug guilt-free.' },
          },
          {
            id: 'w136d4-q3',
            question: { vi: 'Thói quen nào giúp người A tránh mỏi mắt?', en: 'What habits keep eye strain away?' },
            options: ['Phone-free bedroom, no blue light & offline walks', 'Brighter screen at midnight', 'Dual monitors'],
            correctIndex: 0,
            explanation: { vi: 'Phòng ngủ không điện thoại, tránh ánh sáng xanh và đi bộ ngoài trời.', en: 'Phone-free bedroom, avoiding blue light, and offline walks.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint-12-capstone-monologue',
      title: { vi: 'Bài nói tổng hợp: Cuộc sống số thông minh & cân bằng', en: 'Capstone Talk: Smart & Balanced Digital Life' },
      subtitle: { vi: 'Tổng hợp toàn bộ Module 5 (Tuần 127–135)', en: 'Synthesize Module 5 in a confident B1 monologue' },
      goal: {
        vi: 'Trình bày bài nói hoàn chỉnh 60–90 giây về cách bạn làm chủ công nghệ từ bảo mật, làm việc, học tập đến sức khỏe tinh thần.',
        en: 'Deliver a cohesive 60–90 second talk on mastering digital tools, security, learning, and wellbeing.',
      },
      intro: {
        vi: 'Ngày 5 là bài tổng kết nói liên tục của Module 5. Hãy nghe bài mẫu để thấy cách kết nối mượt mà nhiều chủ đề công nghệ vào một câu chuyện cá nhân.',
        en: 'Day 5 is your Module 5 speaking capstone. Listen to how the speaker weaves habits, security, AI, learning, and wellbeing into one clear story.',
      },
      vocab: [
        { en: 'in control', ipa: '/ɪn kənˈtroʊl/', vi: 'làm chủ, kiểm soát được', example: 'Simple digital habits keep you in control of your day.', exampleVi: 'Những thói quen số đơn giản giúp bạn làm chủ ngày của mình.' },
      ],
      patterns: [
        {
          en: 'Technology works best when we [stay secure], [keep learning actively], and [know when to unplug].',
          vi: 'Công nghệ phát huy tốt nhất khi ta [giữ an toàn], [học tập chủ động] và [biết lúc nào nên ngắt kết nối].',
        },
      ],
      pronunciation: [
        {
          sound: 'Connected B1 fluency',
          ipa: '/ˈæl.ɡə.rɪ.ðəm · ˌtuː ˈfæk.tɚ · ˈkred.ə.bəl · ʌnˈplʌɡ/',
          tip: { vi: 'Giữ nhịp nói tự nhiên, ngắt hơi rõ ràng giữa các ý chính.', en: 'Keep a natural pace and pause cleanly between main points.' },
          example: 'algorithm · two-factor · credible · unplug',
        },
      ],
      audioLines: [
        'Living in a digital world means making smart choices every day so technology serves us, not the other way around.',
        'I stay mindful of my screen time by muting noisy chats and protecting my accounts with a password manager and two-factor authentication.',
        'In remote work and online learning, I use async threads, clear AI prompts, and hands-on note-taking—while always double-checking credible sources.',
        'When choosing gear or hopping on video calls, I value battery life, reliable audio, and clear communication.',
        'Above all, keeping phone-free zones and unplugging guilt-free keeps my mind clear, present, and in control.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú 4 trụ cột: Thói quen – Bảo mật – Công việc/Học – Sức khỏe.', en: 'Listen twice and note the 4 pillars: Habits – Security – Work/Study – Wellbeing.' },
        { vi: 'Tự thu âm bài nói tổng kết 60–90 giây của riêng bạn.', en: 'Record your own 60–90 second Module 5 capstone talk.' },
      ],
      voicePromptEn: 'I protect my accounts with two-factor authentication, double-check AI and news on credible sources, and unplug guilt-free in the evening.',
      voicePromptVi: 'Tôi bảo vệ tài khoản bằng xác thực hai lớp, kiểm tra lại AI và tin tức trên nguồn uy tín, và ngắt kết nối thoải mái vào buổi tối.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint Speed Drill — Phản xạ toàn bộ Module 5!', en: 'Day 6: Checkpoint Speed Drill — All of Module 5!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint-12-speed-drill',
      title: { vi: 'Checkpoint Speed Drill: Toàn bộ Module 5', en: 'Checkpoint Speed Drill: Module 5' },
      subtitle: { vi: '5 câu hỏi tổng hợp trải đều Tuần 127–135', en: '5 rapid-fire B1 prompts across Module 5' },
      goal: {
        vi: 'Phản xạ trôi chảy trong 5 giây trước các câu hỏi ngẫu nhiên thuộc 9 tuần của Module 5.',
        en: 'Respond fluently within 5 seconds to questions spanning all 9 weeks of Module 5.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp! Mỗi câu hỏi kiểm tra một mảng kỹ năng số khác nhau.',
        en: 'Full-module rapid-fire check! Each prompt tests a different digital-life skill.',
      },
      vocab: [
        { en: 'credible', ipa: '/ˈkred.ə.bəl/', vi: 'đáng tin cậy', example: 'Check credible sources.', exampleVi: 'Kiểm tra nguồn uy tín.' },
      ],
      patterns: [
        {
          en: 'I [action] because [reason / result].',
          vi: 'Tôi [hành động] vì [lý do / kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'phishing · async · summarize · battery life · unplug',
          ipa: '/ˈfɪʃ.ɪŋ · ˈeɪ.sɪŋk · ˈsʌm.ə.raɪz · ˈbæt̬.ɚ.i laɪf · ʌnˈplʌɡ/',
          tip: { vi: 'Phát âm rõ ràng, tự tin từng từ khóa khi chuyển chủ đề nhanh.', en: 'Articulate each keyword cleanly as topics shift.' },
          example: 'phishing · async · summarize · unplug',
        },
      ],
      audioLines: [
        'Ready for your Module 5 checkpoint? Answer each digital-life question in one crisp B1 sentence!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp đúng thời gian.', en: 'Complete all 5 Checkpoint Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Use a password manager, double-check AI facts, zoom in on shared screens, and keep your bedroom phone-free.',
      voicePromptVi: 'Hãy dùng trình quản lý mật khẩu, kiểm tra lại thông tin AI, phóng to màn hình chia sẻ và giữ phòng ngủ không điện thoại.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Checkpoint 12 — Tư vấn nâng cấp cuộc sống số toàn diện!', en: 'Day 7: Checkpoint Role-Play — Comprehensive Digital Life Check-in!' },
      speedDrill: [
        {
          id: 'w136-sd1',
          questionEn: 'What are two smart ways to protect your online accounts?',
          questionVi: 'Hai cách thông minh để bảo vệ tài khoản trực tuyến là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Use a password manager for unique passwords and turn on two-factor authentication.',
          hintVi: 'Nhắc "password manager" và "two-factor authentication".',
        },
        {
          id: 'w136-sd2',
          questionEn: 'How can remote teams reduce unnecessary status meetings?',
          questionVi: 'Nhóm làm việc từ xa giảm họp báo cáo thừa bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Post async updates in daily threads and keep a shared task board updated.',
          hintVi: 'Dùng "async updates" và "thread".',
        },
        {
          id: 'w136-sd3',
          questionEn: 'What should you do after AI gives you facts or numbers?',
          questionVi: 'Bạn nên làm gì sau khi AI đưa ra số liệu hoặc thông tin?',
          responseSeconds: 5,
          modelAnswerEn: 'Always double-check them against credible original sources because AI can make things up.',
          hintVi: 'Dùng "double-check" và "credible".',
        },
        {
          id: 'w136-sd4',
          questionEn: 'What do you say when someone’s audio echoes and their screen text is tiny?',
          questionVi: 'Bạn nói thế nào khi tiếng ai đó bị vang và chữ trên màn hình quá nhỏ?',
          responseSeconds: 5,
          modelAnswerEn: 'Ask everyone to mute or wear a headset, and ask the presenter to zoom in.',
          hintVi: 'Dùng "mute", "headset" và "zoom in".',
        },
        {
          id: 'w136-sd5',
          questionEn: 'What is one easy habit for better digital wellbeing at night?',
          questionVi: 'Một thói quen dễ làm để bảo vệ sức khỏe số vào buổi tối là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Make your bedroom phone-free so you can wind down without blue light.',
          hintVi: 'Dùng "phone-free", "wind down" và "blue light".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint-12-roleplay-assessment',
      title: { vi: 'Checkpoint 12: Nhập vai Đánh giá Kỹ năng Số toàn diện', en: 'Checkpoint 12 Role-Play: Digital Life Coaching' },
      subtitle: { vi: '8 lượt hội thoại tổng hợp cùng mentor Olivia', en: '8-turn Module 5 assessment chat with mentor Olivia' },
      goal: {
        vi: 'Vận dụng linh hoạt từ vựng và cấu trúc B1 của Module 5 để giải quyết các câu hỏi về bảo mật, AI, học online, video call và ngắt kết nối.',
        en: 'Apply Module 5 B1 vocabulary flexibly across security, AI, learning, video calls, and wellbeing.',
      },
      intro: {
        vi: 'Bài kiểm tra tổng kết Module 5! Mentor Olivia sẽ hỏi thăm về công việc từ xa, bảo mật, AI, cách học và cân bằng số của bạn. Tự tin thể hiện nhé!',
        en: 'Final check-in for Module 5! Mentor Olivia will chat with you about remote work, security, AI, learning, and digital wellbeing.',
      },
      vocab: [
        { en: 'in balance', ipa: '/ɪn ˈbæl.əns/', vi: 'ở trạng thái cân bằng', example: 'My digital habits are finally in balance.', exampleVi: 'Thói quen số của tôi cuối cùng đã cân bằng.' },
      ],
      patterns: [
        {
          en: 'For [security / learning / wellbeing], I focus on [practical habit] so that [positive result].',
          vi: 'Về [bảo mật / học tập / sức khỏe số], tôi tập trung vào [thói quen thực tế] để [kết quả tích cực].',
        },
      ],
      pronunciation: [
        {
          sound: 'Module 5 Capstone Fluency',
          ipa: '/ˈtuː ˈfæk.tɚ · ˈsʌm.ə.raɪz · ˈkred.ə.bəl · ʌnˈplʌɡ/',
          tip: { vi: 'Nói tự nhiên, rõ trọng âm và nối ý mượt mà như trò chuyện thật.', en: 'Speak naturally with clear stress and smooth transitions.' },
          example: 'two-factor · summarize · credible · unplug',
        },
      ],
      audioLines: [
        'Congratulations on reaching Checkpoint 12—let us put all your Module 5 skills into action!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Olivia và tự chấm điểm.', en: 'Complete the 8-turn Checkpoint role-play with Olivia and self-rate.' },
      ],
      voicePromptEn: 'I protect accounts with two-factor authentication, double-check AI and news on credible sources, and keep my bedroom phone-free to recharge.',
      voicePromptVi: 'Tôi bảo vệ tài khoản bằng xác thực hai lớp, kiểm tra lại AI và tin tức trên nguồn uy tín, và giữ phòng ngủ không điện thoại để nạp năng lượng.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn thành Module 5! Sẵn sàng bước vào Module 6!', en: 'Congrats on finishing Module 5! Ready for Module 6!' },
      rolePlay: {
        scenario: { vi: 'Buổi trò chuyện tổng kết kỹ năng số với mentor Olivia trải đều các chủ đề Tuần 127–135.', en: 'Module 5 capstone check-in with mentor Olivia covering digital habits, security, AI, learning, and wellbeing.' },
        partnerName: 'Olivia',
        learnerRole: 'Chính bạn (Learner)',
        lines: [
          { speaker: 'partner', en: 'Congrats on finishing Module 5! First off, how have you improved your screen time and online security lately?', vi: 'Chúc mừng bạn đã hoàn thành Module 5! Đầu tiên, dạo này bạn đã cải thiện thời gian màn hình và bảo mật thế nào rồi?' },
          { speaker: 'learner', en: 'Thanks! I muted noisy group chats to cut screen time, and I now use a password manager with two-factor authentication.', vi: 'Cảm ơn chị! Mình đã tắt thông báo nhóm ồn ào để giảm thời gian màn hình, và giờ dùng trình quản lý mật khẩu kèm xác thực hai lớp.', hint: { vi: 'Nhắc "mute", "screen time", "password manager" và "2FA".', en: 'Mention muting, screen time, password manager, and 2FA.' } },
          { speaker: 'partner', en: 'Solid! How about work and AI—are you using AI tools in your remote workflow?', vi: 'Chuẩn luôn! Còn công việc và AI thì sao—bạn có dùng công cụ AI trong quy trình làm việc từ xa không?' },
          { speaker: 'learner', en: 'Yes, I use clear prompts to summarize notes for async updates, but I always double-check facts against credible sources.', vi: 'Có ạ, mình dùng câu lệnh rõ để tóm tắt ghi chú cho cập nhật bất đồng bộ, nhưng luôn kiểm tra lại thông tin với nguồn uy tín.', hint: { vi: 'Dùng "prompts", "summarize", "async", "double-check" và "credible".', en: 'Use prompts, summarize, async, double-check, and credible.' } },
          { speaker: 'partner', en: 'Smart habit—that helps with media literacy too. And how do you keep learning effectively online?', vi: 'Thói quen khôn ngoan đấy—nó cũng giúp ích cho kỹ năng đọc tin tức. Thế bạn giữ việc học online hiệu quả bằng cách nào?' },
          { speaker: 'learner', en: 'I listen to podcast episodes while commuting, watch tutorials with English subtitles, and write key takeaways to practice hands-on.', vi: 'Mình nghe các tập podcast lúc đi làm, xem video hướng dẫn có phụ đề tiếng Anh và viết ý chính để thực hành trực tiếp.', hint: { vi: 'Dùng "episodes", "subtitles", "takeaways" và "hands-on".', en: 'Use episodes, subtitles, takeaways, and hands-on.' } },
          { speaker: 'partner', en: 'Love it! Finally, with all those screens for work and calls, how do you protect your mental wellbeing?', vi: 'Tuyệt quá! Cuối cùng, với ngần ấy màn hình cho công việc và gọi video, bạn bảo vệ sức khỏe tinh thần thế nào?' },
          { speaker: 'learner', en: 'I chose a lightweight laptop with great battery life so I finish on time, keep my bedroom phone-free, and unplug guilt-free on weekends.', vi: 'Mình chọn laptop nhẹ pin lâu để xong việc đúng giờ, giữ phòng ngủ không điện thoại và ngắt kết nối thoải mái vào cuối tuần.', hint: { vi: 'Kết hợp "lightweight", "battery life", "phone-free" và "unplug guilt-free".', en: 'Combine lightweight, battery life, phone-free, and unplug guilt-free.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w136-c1', label: { vi: 'Vận dụng tổng hợp từ vựng Module 5 (Tuần 127–135)', en: 'Comprehensive Module 5 vocabulary' }, description: { vi: 'Kết hợp mượt mà từ khóa thuộc ít nhất 5 chủ đề trong Module 5.', en: 'Fluently combined keywords from at least 5 Module 5 topics.' }, maxPoints: 5 },
        { id: 'w136-c2', label: { vi: 'Trả lời mạch lạc, có cấu trúc nguyên nhân – giải pháp ở mức B1', en: 'Cohesive B1 cause-and-solution responses' }, description: { vi: 'Diễn đạt tự nhiên với các từ nối cân bằng và lập luận rõ.', en: 'Natural B1 connectors and clear reasoning.' }, maxPoints: 5 },
        { id: 'w136-c3', label: { vi: 'Phát âm chuẩn xác, ngữ điệu tự tin', en: 'Accurate pronunciation and confident delivery' }, description: { vi: 'Trọng âm, âm cuối và nối âm rõ ràng.', en: 'Clear word stress, endings, and linking.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_132_TO_136: LessonDay[] = [
  ...WEEK_132,
  ...WEEK_133,
  ...WEEK_134,
  ...WEEK_135,
  ...WEEK_136,
];
