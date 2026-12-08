import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_127 = buildWeekLessons({
  weekNumber: 127,
  level: 'Level A2→B1',
  weekTitleVi: 'Mạng xã hội & Thói quen dùng điện thoại',
  weekTitleEn: 'Social Media & Digital Habits',
  days: [
    {
      dayNumber: 1,
      slug: 'screen-time-and-scrolling-habits',
      title: { vi: 'Thời gian dùng màn hình & Thói quen lướt mạng', en: 'Screen Time & Scrolling Habits' },
      subtitle: { vi: 'screen time, scroll through, algorithm, notification, binge-watch', en: 'Describe your daily phone and social media habits at B1 level' },
      goal: {
        vi: 'Mô tả chính xác thói quen dùng điện thoại, lý do bị cuốn vào mạng xã hội và mức độ sử dụng.',
        en: 'Describe your phone habits, why feeds hook you, and your daily screen time clearly.',
      },
      intro: {
        vi: 'Bước vào Module 5 (Tuần 127–136): Thế giới số & Công nghệ! Tuần 127 giúp bạn nói tự nhiên về thói quen lướt mạng xã hội, thuật toán gợi ý và cách kiểm soát thông báo.',
        en: 'Welcome to Module 5! In Week 127, you will talk naturally about screen time, social media algorithms, and how notifications shape your daily routine.',
      },
      vocab: [
        { en: 'screen time', ipa: '/ˈskriːn taɪm/', vi: 'thời gian nhìn màn hình', example: 'My weekly report showed four hours of daily screen time.', exampleVi: 'Báo cáo tuần cho thấy tôi nhìn màn hình bốn tiếng mỗi ngày.' },
        { en: 'scroll through', ipa: '/skroʊl θruː/', vi: 'lướt xem (bảng tin)', example: 'I tend to scroll through short videos before falling asleep.', exampleVi: 'Tôi hay lướt xem video ngắn trước khi ngủ.' },
        { en: 'algorithm', ipa: '/ˈæl.ɡə.rɪ.ðəm/', vi: 'thuật toán', example: 'The algorithm keeps recommending cooking clips I never searched for.', exampleVi: 'Thuật toán cứ gợi ý mấy clip nấu ăn tôi chưa từng tìm.' },
        { en: 'notification', ipa: '/ˌnoʊ.t̬ə.fəˈkeɪ.ʃən/', vi: 'thông báo', example: 'Constant notifications make it hard to focus on one task.', exampleVi: 'Thông báo liên tục khiến tôi khó tập trung vào một việc.' },
        { en: 'addictive', ipa: '/əˈdɪk.tɪv/', vi: 'gây nghiện, dễ cuốn', example: 'Short-form feeds are designed to be super addictive.', exampleVi: 'Bảng tin video ngắn được thiết kế để cực kỳ dễ gây nghiện.' },
      ],
      patterns: [
        {
          en: 'I tend to [scroll through feeds] whenever [I feel bored / I take a break].',
          vi: 'Tôi có xu hướng [lướt bảng tin] mỗi khi [thấy chán / nghỉ giải lao].',
          note: { vi: 'Dùng "tend to + V" ở trình độ B1 để nói về thói quen một cách tự nhiên hơn "usually".', en: 'Use "tend to + verb" to express natural tendencies and habits.' },
        },
        {
          en: 'The hardest part is that [the algorithm] keeps [showing me new content].',
          vi: 'Điều khó nhất là [thuật toán] cứ tiếp tục [hiện nội dung mới].',
        },
        {
          en: 'I checked my screen time and realized I spend almost [four hours] a day online.',
          vi: 'Tôi kiểm tra thời gian dùng màn hình và nhận ra mình tốn gần [4 tiếng] mỗi ngày online.',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithm /ˈæl.ɡə.rɪ.ðəm/',
          ipa: '/ˈæl.ɡə.rɪ.ðəm/',
          tip: { vi: 'Nhấn âm đầu ÁL-gơ-ri-dầm; chú ý âm /ð/ ở âm tiết cuối giống "the".', en: 'Stress the first syllable AL-guh-ri-thuhm with a voiced /ð/.' },
          example: 'algorithm · addictive · notification',
        },
        {
          sound: 'scroll /skroʊl/',
          ipa: '/skroʊl/',
          tip: { vi: 'Đọc liền cụm phụ âm /skr/ rồi tròn môi nhẹ ở /oʊl/, không đọc thành "sờ-cờ-rôn".', en: 'Blend /skr/ smoothly into /oʊl/ without adding extra vowels.' },
          example: 'scroll through · screen time',
        },
      ],
      audioLines: [
        'I checked my phone stats this morning and realized my screen time is way too high.',
        'I tend to scroll through social media whenever I wait in line or take a short break.',
        'The hardest part is that the algorithm knows exactly what keeps me watching.',
        'Even when I plan to check one message, I end up watching clips for thirty minutes.',
        'Turning off non-essential notifications has already helped me focus much better.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "tend to" và "end up + V-ing".', en: 'Listen to the 5 lines, noting "tend to" and "end up + V-ing".' },
        { vi: 'Nói 3 câu về thời gian dùng điện thoại và ứng dụng bạn hay lướt nhất.', en: 'Speak 3 sentences about your screen time and most-used app.' },
      ],
      voicePromptEn: 'I tend to scroll through social media during breaks, and the algorithm easily keeps me watching for half an hour.',
      voicePromptVi: 'Tôi hay lướt mạng xã hội lúc nghỉ giải lao, và thuật toán dễ dàng giữ chân tôi xem cả nửa tiếng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về cắt giảm thông báo & chế độ Không làm phiền!', en: 'Day 2: Listening to cutting back on notifications & Do Not Disturb!' },
    },
    {
      dayNumber: 2,
      slug: 'managing-notifications-and-feeds',
      title: { vi: 'Quản lý thông báo & Làm sạch bảng tin', en: 'Managing Notifications & Curating Feeds' },
      subtitle: { vi: 'mute, unfollow, pop up, Do Not Disturb, catch up on', en: 'Talk about controlling what reaches your attention' },
      goal: {
        vi: 'Nghe hiểu cách người khác tùy chỉnh thông báo và lọc nội dung theo dõi trên mạng xã hội.',
        en: 'Understand conversations about muting alerts and curating social feeds.',
      },
      intro: {
        vi: 'Thay vì xóa hẳn tài khoản, nhiều người chọn cách "mute" (tắt tiếng) hoặc "unfollow" (bỏ theo dõi) những trang gây xao nhãng.',
        en: 'Instead of deleting accounts, many people mute noisy chats or unfollow accounts that waste their time.',
      },
      vocab: [
        { en: 'mute', ipa: '/mjuːt/', vi: 'tắt tiếng, tắt thông báo (nhóm/tài khoản)', example: 'I muted our group chat so I could finish my report.', exampleVi: 'Tôi đã tắt thông báo nhóm chat để làm xong báo cáo.' },
        { en: 'unfollow', ipa: '/ʌnˈfɑː.loʊ/', vi: 'bỏ theo dõi', example: 'I unfollowed accounts that made me feel stressed.', exampleVi: 'Tôi bỏ theo dõi những tài khoản khiến mình thấy áp lực.' },
        { en: 'pop up', ipa: '/pɑːp ʌp/', vi: 'bật lên, hiện ra bất ngờ', example: 'Work emails kept popping up during dinner.', exampleVi: 'Email công việc cứ hiện lên suốt bữa tối.' },
        { en: 'curate', ipa: '/ˈkjʊr.eɪt/', vi: 'chọn lọc, sắp xếp nội dung', example: 'I try to curate my feed with educational channels.', exampleVi: 'Tôi cố chọn lọc bảng tin với các kênh học tập.' },
      ],
      patterns: [
        {
          en: 'I decided to [mute / unfollow] [noisy group chats] so that [I could focus].',
          vi: 'Tôi quyết định [tắt thông báo / bỏ theo dõi] [nhóm chat ồn ào] để [tôi có thể tập trung].',
        },
        {
          en: 'Whenever a message pops up, it breaks my concentration.',
          vi: 'Cứ mỗi lần có tin nhắn bật lên là tôi bị đứt mạch tập trung.',
        },
      ],
      pronunciation: [
        {
          sound: 'curate /ˈkjʊr.eɪt/',
          ipa: '/ˈkjʊr.eɪt/',
          tip: { vi: 'Âm đầu có /kj/ như "kyu-rết", nhấn âm đầu.', en: 'Start with /kj/ ("kyoor-ayt") and stress the first syllable.' },
          example: 'curate · mute · unfollow',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You seem way less glued to your phone this week. What changed?' },
        { speaker: 'B', text: 'I finally turned on Do Not Disturb after nine p.m. and muted ten group chats.' },
        { speaker: 'A', text: 'Did you miss anything urgent?' },
        { speaker: 'B', text: 'Not really! Most alerts that pop up can easily wait until morning.' },
        { speaker: 'A', text: 'Good point. I should probably unfollow a few shopping pages too.' },
        { speaker: 'B', text: 'Definitely. Once you curate your feed, social media feels much calmer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 lần và trả lời 3 câu hỏi kiểm tra.', en: 'Listen twice and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về thứ bạn đã tắt thông báo hoặc bỏ theo dõi gần đây.', en: 'Say 2 sentences about something you muted or unfollowed recently.' },
      ],
      voicePromptEn: 'I muted noisy group chats and turned on Do Not Disturb after nine p.m. so messages stop popping up.',
      voicePromptVi: 'Tôi đã tắt thông báo các nhóm chat ồn ào và bật chế độ Không làm phiền sau 9 giờ tối để tin nhắn không bật lên nữa.',
      nextDayTeaser: { vi: 'Ngày 3: Chia sẻ nội dung & Bảo vệ quyền riêng tư khi đăng bài!', en: 'Day 3: Sharing posts & online boundaries!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w127d2-q1',
            question: { vi: 'Người B đã làm gì sau 9 giờ tối?', en: 'What did Speaker B do after 9 p.m.?' },
            options: ['Deleted all social apps', 'Turned on Do Not Disturb', 'Left the phone at work'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I finally turned on Do Not Disturb after nine p.m."', en: 'Speaker B turned on Do Not Disturb after 9 p.m.' },
          },
          {
            id: 'w127d2-q2',
            question: { vi: 'Người B có bỏ lỡ việc gì khẩn cấp không?', en: 'Did Speaker B miss anything urgent?' },
            options: ['Yes, an important client email', 'Yes, a family call', 'Not really, most alerts can wait'],
            correctIndex: 2,
            explanation: { vi: 'Người B bảo: "Not really! Most alerts that pop up can easily wait until morning."', en: 'Most alerts could easily wait until morning.' },
          },
          {
            id: 'w127d2-q3',
            question: { vi: 'Người A định bỏ theo dõi loại trang nào?', en: 'What kind of pages does Speaker A plan to unfollow?' },
            options: ['News channels', 'Shopping pages', 'Cooking blogs'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I should probably unfollow a few shopping pages too."', en: 'Speaker A plans to unfollow shopping pages.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'posting-and-online-boundaries',
      title: { vi: 'Đăng bài, Tương tác & Giới hạn cá nhân', en: 'Posting, Engagement & Online Boundaries' },
      subtitle: { vi: 'post, tag, privacy settings, compare oneself to, FOMO', en: 'Discuss what you share online and how it affects your mood' },
      goal: {
        vi: 'Nghe hiểu quan điểm về việc đăng bài, bị gắn thẻ và tâm lý so sánh trên mạng xã hội.',
        en: 'Understand viewpoints on posting, tagging, and social comparison online.',
      },
      intro: {
        vi: 'Không phải ai cũng thích chia sẻ mọi khoảnh khắc lên mạng. Hôm nay bạn học cách diễn đạt ranh giới cá nhân khi dùng mạng xã hội.',
        en: 'Not everyone wants to share every moment online. Today you will express personal boundaries around posting and engagement.',
      },
      vocab: [
        { en: 'privacy settings', ipa: '/ˈpraɪ.və.si ˈset̬.ɪŋz/', vi: 'cài đặt quyền riêng tư', example: 'Check your privacy settings before posting travel photos.', exampleVi: 'Hãy kiểm tra cài đặt riêng tư trước khi đăng ảnh du lịch.' },
        { en: 'tag', ipa: '/tæɡ/', vi: 'gắn thẻ (ai đó trong bài/ảnh)', example: 'Please ask me before you tag me in group photos.', exampleVi: 'Làm ơn hỏi mình trước khi gắn thẻ mình vào ảnh nhóm nhé.' },
        { en: 'highlight reel', ipa: '/ˈhaɪ.laɪt riːl/', vi: 'những khoảnh khắc đẹp nhất (được chọn lọc)', example: 'Remember that social media is just a highlight reel.', exampleVi: 'Hãy nhớ mạng xã hội chỉ là những khoảnh khắc đẹp nhất được chọn lọc thôi.' },
        { en: 'FOMO', ipa: '/ˈfoʊ.moʊ/', vi: 'hội chứng sợ bỏ lỡ', example: 'Seeing everyone at events gave me serious FOMO.', exampleVi: 'Thấy mọi người đi sự kiện làm tôi bị hội chứng sợ bỏ lỡ.' },
      ],
      patterns: [
        {
          en: 'I prefer not to [post personal updates] because [I value my privacy].',
          vi: 'Tôi thích không [đăng chuyện cá nhân] hơn vì [tôi coi trọng sự riêng tư].',
        },
        {
          en: 'It is easy to [compare yourself to others] when you only see their highlight reel.',
          vi: 'Rất dễ [so sánh bản thân với người khác] khi bạn chỉ thấy mặt hào nhoáng của họ.',
        },
      ],
      pronunciation: [
        {
          sound: 'privacy /ˈpraɪ.və.si/',
          ipa: '/ˈpraɪ.və.si/',
          tip: { vi: 'Giọng Mỹ đọc là PRAI-vơ-si (âm /aɪ/), khác với giọng Anh PRI-vơ-si.', en: 'US English uses /aɪ/: PRAI-vuh-see.' },
          example: 'privacy settings · highlight reel',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I noticed you rarely post photos anymore. Did you quit social media?' },
        { speaker: 'B', text: 'No, I still browse, I just prefer not to share personal updates publicly.' },
        { speaker: 'A', text: 'That makes sense. Do you mind if friends tag you in dinner photos?' },
        { speaker: 'B', text: 'I changed my privacy settings so I have to approve tags first.' },
        { speaker: 'A', text: 'Smart move. Scrolling through everyone else’s highlight reel can definitely trigger FOMO.' },
        { speaker: 'B', text: 'Exactly. Once I stopped comparing myself to others, I felt way more relaxed.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về thói quen đăng bài hoặc cài đặt riêng tư của bạn.', en: 'Speak 2 sentences about your posting habits or privacy settings.' },
      ],
      voicePromptEn: 'I prefer not to post personal updates publicly, and I set my privacy settings to approve tags first.',
      voicePromptVi: 'Tôi thích không đăng chuyện cá nhân công khai và đặt quyền riêng tư để duyệt gắn thẻ trước.',
      nextDayTeaser: { vi: 'Ngày 4: Bắt kịp xu hướng & Phân tích ưu nhược điểm mạng xã hội!', en: 'Day 4: Trends, creators & pros/cons of social media!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ và chọn câu trả lời đúng.', en: 'Listen carefully and select the right option.' },
        items: [
          {
            id: 'w127d3-q1',
            question: { vi: 'Người B có bỏ hẳn mạng xã hội không?', en: 'Did Speaker B quit social media?' },
            options: ['Yes, completely', 'No, still browses but rarely posts', 'Only uses it for work'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "No, I still browse, I just prefer not to share personal updates publicly."', en: 'Speaker B still browses without posting personal updates.' },
          },
          {
            id: 'w127d3-q2',
            question: { vi: 'Người B cài đặt quyền riêng tư thế nào với việc gắn thẻ?', en: 'How did Speaker B set privacy for tags?' },
            options: ['Blocked all friends', 'Must approve tags first', 'Allowed public tagging'],
            correctIndex: 1,
            explanation: { vi: 'Người B phải duyệt ("approve tags first") trước khi hiện thẻ.', en: 'Tags require approval first.' },
          },
          {
            id: 'w127d3-q3',
            question: { vi: 'Điều gì giúp người B thấy thư giãn hơn?', en: 'What helped Speaker B feel more relaxed?' },
            options: ['Stopping comparing to others', 'Posting every day', 'Buying a new phone'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "Once I stopped comparing myself to others, I felt way more relaxed."', en: 'Stopping social comparison.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'social-media-pros-and-cons',
      title: { vi: 'Hai mặt của Mạng xã hội: Kết nối vs Xao nhãng', en: 'Social Media Pros & Cons: Connection vs Distraction' },
      subtitle: { vi: 'stay in touch, viral, influencer, distraction, mindful', en: 'Weigh benefits and drawbacks clearly in English' },
      goal: {
        vi: 'Nghe hiểu và trình bày được cả mặt tích cực lẫn hạn chế của mạng xã hội bằng cấu trúc cân bằng.',
        en: 'Understand and express both benefits and drawbacks of social media using balanced clauses.',
      },
      intro: {
        vi: 'Ở trình độ B1, bạn cần biết nói hai chiều: một mặt giúp kết nối và học hỏi, mặt khác dễ gây xao nhãng nếu không tỉnh táo.',
        en: 'At B1 level, you should balance both sides: staying connected and learning on one hand, vs distraction on the other.',
      },
      vocab: [
        { en: 'stay in touch', ipa: '/steɪ ɪn tʌtʃ/', vi: 'giữ liên lạc', example: 'Social apps help me stay in touch with friends abroad.', exampleVi: 'Ứng dụng mạng xã hội giúp tôi giữ liên lạc với bạn ở nước ngoài.' },
        { en: 'go viral', ipa: '/ɡoʊ ˈvaɪ.rəl/', vi: 'lan truyền mạnh, thành xu hướng', example: 'A simple street-food clip went viral overnight.', exampleVi: 'Một clip đồ ăn đường phố đơn giản đã lan truyền chóng mặt chỉ sau một đêm.' },
        { en: 'distraction', ipa: '/dɪˈstræk.ʃən/', vi: 'sự xao nhãng', example: 'Checking likes every ten minutes is a huge distraction.', exampleVi: 'Cứ 10 phút lại kiểm tra lượt thích là một sự xao nhãng lớn.' },
        { en: 'mindful', ipa: '/ˈmaɪnd.fəl/', vi: 'có ý thức, tỉnh táo', example: 'I try to be mindful about how much time I spend online.', exampleVi: 'Tôi cố gắng tỉnh táo về lượng thời gian mình dành trên mạng.' },
      ],
      patterns: [
        {
          en: 'On the one hand, [social media helps us stay in touch]; on the other hand, [it can be a huge distraction].',
          vi: 'Một mặt thì [mạng xã hội giúp ta giữ liên lạc]; mặt khác, [nó có thể gây xao nhãng lớn].',
        },
        {
          en: 'As long as you [use it mindfully], it can actually [be very inspiring].',
          vi: 'Miễn là bạn [dùng có ý thức], nó thực sự có thể [truyền cảm hứng rất tốt].',
        },
      ],
      pronunciation: [
        {
          sound: 'viral /ˈvaɪ.rəl/',
          ipa: '/ˈvaɪ.rəl/',
          tip: { vi: 'Đọc là VAI-rồu (âm /aɪ/), không đọc là vi-ran.', en: 'Pronounce as VAI-ruhl with /aɪ/, not "vee-ral".' },
          example: 'go viral · distraction · mindful',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think social media has mostly helped or hurt your daily routine?' },
        { speaker: 'B', text: 'Honestly, it is a mix of both.' },
        { speaker: 'A', text: 'How so?' },
        { speaker: 'B', text: 'On the one hand, it helps me stay in touch with college friends and discover useful tips.' },
        { speaker: 'A', text: 'And on the other hand?' },
        { speaker: 'B', text: 'On the other hand, viral videos can easily turn a five-minute break into a massive distraction.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu trắc nghiệm.', en: 'Listen to the dialogue and complete the 3 quiz items.' },
        { vi: 'Tập nói 1 câu dùng "On the one hand... on the other hand...".', en: 'Speak 1 balanced sentence using "On the one hand... on the other hand...".' },
      ],
      voicePromptEn: 'On the one hand, social media helps me stay in touch with friends; on the other hand, it can be a big distraction.',
      voicePromptVi: 'Một mặt mạng xã hội giúp tôi giữ liên lạc với bạn bè; mặt khác nó có thể gây xao nhãng lớn.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liên tục 60 giây về thói quen số của bản thân!', en: 'Day 5: 60-second monologue on your digital habits!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung bạn vừa nghe.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w127d4-q1',
            question: { vi: 'Người B đánh giá tác động của mạng xã hội thế nào?', en: 'How does Speaker B view social media’s impact?' },
            options: ['Completely harmful', 'A mix of both pros and cons', 'Only good for business'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "Honestly, it is a mix of both."', en: 'Speaker B says it is a mix of both.' },
          },
          {
            id: 'w127d4-q2',
            question: { vi: 'Lợi ích nào được người B nhắc tới?', en: 'Which benefit does Speaker B mention?' },
            options: ['Staying in touch & finding tips', 'Getting free products', 'Making money from ads'],
            correctIndex: 0,
            explanation: { vi: 'Người B nhắc đến "stay in touch with college friends and discover useful tips".', en: 'Staying in touch and discovering useful tips.' },
          },
          {
            id: 'w127d4-q3',
            question: { vi: 'Mặt hạn chế được nêu ra là gì?', en: 'What drawback is mentioned?' },
            options: ['High battery drain', 'Viral videos become a distraction', 'Slow internet speed'],
            correctIndex: 1,
            explanation: { vi: 'Video lan truyền dễ biến giờ nghỉ 5 phút thành sự xao nhãng lớn.', en: 'Viral videos turn short breaks into a distraction.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'digital-habits-monologue',
      title: { vi: 'Bài nói 60 giây: Thói quen dùng mạng của tôi', en: '60-Second Talk: My Digital Habits' },
      subtitle: { vi: 'Tổng hợp screen time, algorithm, mute, và cân bằng 2 chiều', en: 'Combine the week’s vocabulary into a fluent monologue' },
      goal: {
        vi: 'Kể trôi chảy trong 45–60 giây về thói quen dùng điện thoại, vấn đề gặp phải và cách bạn cải thiện.',
        en: 'Deliver a 45–60 second talk on your phone habits, challenges, and adjustments.',
      },
      intro: {
        vi: 'Ngày 5 là bước tổng hợp. Hãy nghe bài mẫu, chú ý cách nối ý từ thực trạng → vấn đề → giải pháp cá nhân.',
        en: 'Day 5 brings everything together. Listen to how the speaker moves from current habits to challenges and practical fixes.',
      },
      vocab: [
        { en: 'cut down on', ipa: '/kʌt daʊn ɑːn/', vi: 'cắt giảm', example: 'I am trying to cut down on late-night scrolling.', exampleVi: 'Tôi đang cố cắt giảm việc lướt điện thoại khuya.' },
        { en: 'set a time limit', ipa: '/set ə taɪm ˈlɪm.ɪt/', vi: 'đặt giới hạn thời gian', example: 'I set a thirty-minute time limit on video apps.', exampleVi: 'Tôi đặt giới hạn 30 phút cho các ứng dụng video.' },
      ],
      patterns: [
        {
          en: 'Lately, I have been trying to [cut down on screen time] by [setting a daily limit].',
          vi: 'Gần đây tôi đang cố [cắt giảm thời gian nhìn màn hình] bằng cách [đặt giới hạn hằng ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'cut down on · set a time limit',
          ipa: '/kʌt daʊnɑːn · set̬ə taɪm ˈlɪm.ɪt/',
          tip: { vi: 'Nối "down on" và lướt nhẹ "t" thành flap /t̬/ trong "set a".', en: 'Link "down on" smoothly and tap the /t/ in "set a".' },
          example: 'cut down on · set a time limit',
        },
      ],
      audioLines: [
        'Like most people, I rely on my phone for work, messages, and quick entertainment.',
        'However, I noticed last month that my screen time was creeping up to five hours a day.',
        'The biggest culprit was scrolling through short videos late at night.',
        'To fix that, I muted non-urgent group chats and set a thirty-minute time limit on social apps.',
        'On the one hand, I still enjoy staying in touch with friends; on the other hand, I feel much more mindful now.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm nhịp nối ý.', en: 'Listen to the model twice to catch the flow.' },
        { vi: 'Tự nói 45–60 giây về thói quen dùng điện thoại của bạn.', en: 'Record a 45–60 second unscripted talk about your digital habits.' },
      ],
      voicePromptEn: 'I am trying to cut down on late-night scrolling by muting noisy chats and setting a daily time limit.',
      voicePromptVi: 'Tôi đang cố cắt giảm việc lướt điện thoại khuya bằng cách tắt thông báo nhóm ồn ào và đặt giới hạn thời gian mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về thói quen mạng xã hội!', en: 'Day 6: Speed Drill on social media & digital habits!' },
    },
    {
      dayNumber: 6,
      slug: 'week127-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thói quen số & Mạng xã hội', en: 'Speed Drill: Digital Habits' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây ở mức B1', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi được hỏi về thời gian dùng điện thoại, thông báo và cách cân bằng.',
        en: 'Answer questions about screen time, notifications, and online balance instantly.',
      },
      intro: {
        vi: 'Trả lời thành câu hoàn chỉnh có lý do hoặc ví dụ ngắn thay vì chỉ nói "Yes/No".',
        en: 'Give full-sentence answers with a brief reason or example rather than one-word replies.',
      },
      vocab: [
        { en: 'screen time', ipa: '/ˈskriːn taɪm/', vi: 'thời gian nhìn màn hình', example: 'My screen time dropped this week.', exampleVi: 'Thời gian dùng màn hình của tôi giảm tuần này.' },
      ],
      patterns: [
        {
          en: 'I tend to [verb]..., so I [action]...',
          vi: 'Tôi có xu hướng [làm gì]..., nên tôi [hành động]...',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithm · privacy · distraction',
          ipa: '/ˈæl.ɡə.rɪ.ðəm · ˈpraɪ.və.si · dɪˈstræk.ʃən/',
          tip: { vi: 'Giữ trọng âm chuẩn khi nói nhanh dưới áp lực thời gian.', en: 'Keep word stress clear even when speaking fast.' },
          example: 'algorithm · privacy · distraction',
        },
      ],
      audioLines: [
        'Which app takes up most of your screen time? Probably short videos, because the algorithm is super addictive!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'I muted noisy group chats and set a thirty-minute limit so social media stays a small break, not a distraction.',
      voicePromptVi: 'Tôi tắt thông báo các nhóm ồn ào và đặt giới hạn 30 phút để mạng xã hội chỉ là giờ nghỉ ngắn chứ không gây xao nhãng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cùng bạn về thử thách giảm dùng điện thoại!', en: 'Day 7: Role-play discussing a screen-time challenge with a friend!' },
      speedDrill: [
        {
          id: 'w127-sd1',
          questionEn: 'How much screen time do you usually get per day?',
          questionVi: 'Mỗi ngày bạn thường nhìn màn hình khoảng bao lâu?',
          responseSeconds: 5,
          modelAnswerEn: 'I usually get around three to four hours of screen time, mostly in the evening.',
          hintVi: 'Dùng "around ... hours of screen time".',
        },
        {
          id: 'w127-sd2',
          questionEn: 'What keeps you scrolling longer than you planned?',
          questionVi: 'Điều gì khiến bạn lướt mạng lâu hơn dự định?',
          responseSeconds: 5,
          modelAnswerEn: 'The algorithm keeps recommending interesting clips, so I lose track of time.',
          hintVi: 'Nhắc đến "algorithm" hoặc "short videos".',
        },
        {
          id: 'w127-sd3',
          questionEn: 'How do you stop notifications from distracting you?',
          questionVi: 'Bạn làm cách nào để thông báo không làm mình xao nhãng?',
          responseSeconds: 5,
          modelAnswerEn: 'I mute noisy group chats and turn on Do Not Disturb while working.',
          hintVi: 'Dùng "mute" hoặc "Do Not Disturb".',
        },
        {
          id: 'w127-sd4',
          questionEn: 'Do you prefer posting often or just browsing quietly?',
          questionVi: 'Bạn thích đăng bài thường xuyên hay chỉ lướt xem lặng lẽ?',
          responseSeconds: 5,
          modelAnswerEn: 'I prefer browsing quietly because I value my privacy and rarely post updates.',
          hintVi: 'Dùng "prefer + V-ing" + "privacy".',
        },
        {
          id: 'w127-sd5',
          questionEn: 'What is one good thing and one bad thing about social media?',
          questionVi: 'Một điểm tốt và một điểm chưa tốt của mạng xã hội là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'On the one hand, it helps me stay in touch; on the other hand, it can be a distraction.',
          hintVi: 'Dùng cặp "On the one hand... on the other hand...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week127-roleplay-screen-time-chat',
      title: { vi: 'Nhập vai: Bàn cách kiểm soát thời gian dùng điện thoại', en: 'Role-Play: Talking About Screen Time & Habits' },
      subtitle: { vi: '8 lượt hội thoại tự nhiên với đồng nghiệp Ethan', en: '8-turn realistic conversation with coworker Ethan' },
      goal: {
        vi: 'Trao đổi tự nhiên về thói quen lướt mạng, chia sẻ mẹo tắt thông báo và cân bằng cuộc sống số.',
        en: 'Discuss social media habits, notification control, and balanced usage naturally.',
      },
      intro: {
        vi: 'Đồng nghiệp Ethan vừa kiểm tra báo cáo screen time và thấy hơi choáng. Hãy chia sẻ trải nghiệm và gợi ý vài mẹo thực tế cho anh ấy nhé.',
        en: 'Your coworker Ethan just checked his weekly screen-time report and feels overwhelmed. Share your own habits and practical tips.',
      },
      vocab: [
        { en: 'mindful', ipa: '/ˈmaɪnd.fəl/', vi: 'có ý thức, tỉnh táo', example: 'Be mindful of when you unlock your phone.', exampleVi: 'Hãy để ý mỗi khi bạn mở khóa điện thoại.' },
      ],
      patterns: [
        {
          en: 'What worked for me was [muting group chats] and [setting a time limit].',
          vi: 'Cách hiệu quả với mình là [tắt thông báo nhóm] và [đặt giới hạn thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'On the one hand · On the other hand',
          ipa: '/ɑːn ðə wʌn hænd · ɑːn ði ˈʌð.ɚ hænd/',
          tip: { vi: 'Đọc "the" thành /ði/ trước nguyên âm của "other".', en: 'Pronounce "the" as /ði/ before "other".' },
          example: 'on the other hand · privacy settings',
        },
      ],
      audioLines: [
        'I checked my screen time too, and what worked for me was muting non-urgent chats.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Ethan và tự chấm điểm.', en: 'Complete the 8-turn role-play with Ethan and self-assess.' },
      ],
      voicePromptEn: 'What worked for me was muting noisy group chats and setting a thirty-minute limit on video apps.',
      voicePromptVi: 'Cách hiệu quả với mình là tắt thông báo các nhóm ồn ào và đặt giới hạn 30 phút cho ứng dụng video.',
      nextDayTeaser: { vi: 'Tuần 128: Bảo mật, Mật khẩu & An toàn mạng!', en: 'Week 128: Online Privacy & Cybersecurity Basics!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện giờ nghỉ trưa với đồng nghiệp Ethan về việc kiểm soát thời gian dùng điện thoại.', en: 'Coffee-break chat with coworker Ethan about managing screen time and social media.' },
        partnerName: 'Ethan',
        learnerRole: 'Chính bạn (Coworker)',
        lines: [
          { speaker: 'partner', en: 'Ugh, my phone just told me I averaged five hours of screen time a day this week. How about you?', vi: 'Trời ơi, điện thoại vừa báo tuần này mình dùng trung bình 5 tiếng mỗi ngày. Còn bạn thì sao?' },
          { speaker: 'learner', en: 'Mine used to be around four hours too, especially because I tend to scroll through short videos at night.', vi: 'Trước mình cũng khoảng 4 tiếng đấy, nhất là vì mình hay lướt video ngắn vào buổi tối.', hint: { vi: 'Dùng "screen time" và "tend to scroll through".', en: 'Use "screen time" and "tend to scroll through".' } },
          { speaker: 'partner', en: 'Right? Why is it so hard to put the phone down once you open an app?', vi: 'Đúng không? Sao mở app ra rồi lại khó đặt điện thoại xuống thế nhỉ?' },
          { speaker: 'learner', en: 'The hardest part is that the algorithm keeps feeding you clips that match your interests.', vi: 'Khó nhất là thuật toán cứ liên tục gợi ý đúng mấy clip hợp gu mình.', hint: { vi: 'Nhắc đến "algorithm".', en: 'Mention the "algorithm".' } },
          { speaker: 'partner', en: 'True. Have you found anything that actually helps you cut down on it?', vi: 'Chuẩn luôn. Bạn có tìm được cách nào thực sự giúp cắt giảm không?' },
          { speaker: 'learner', en: 'Yes! I muted noisy group chats, turned on Do Not Disturb at night, and set a thirty-minute app limit.', vi: 'Có chứ! Mình tắt thông báo nhóm ồn ào, bật Không làm phiền ban đêm và đặt giới hạn 30 phút.', hint: { vi: 'Nêu 2 mẹo: "mute", "Do Not Disturb", hoặc "time limit".', en: 'Share two tips such as muting or setting a limit.' } },
          { speaker: 'partner', en: 'Nice. Do you still post much, or mostly just browse?', vi: 'Hay đấy. Bạn còn hay đăng bài không hay chủ yếu chỉ lướt xem?' },
          { speaker: 'learner', en: 'I mostly browse quietly and keep my privacy settings tight. On the one hand I stay in touch, on the other hand I protect my focus.', vi: 'Mình chủ yếu lướt xem lặng lẽ và giữ cài đặt riêng tư chặt. Một mặt vẫn giữ liên lạc, mặt khác bảo vệ sự tập trung.', hint: { vi: 'Dùng "privacy settings" và cấu trúc hai chiều.', en: 'Use "privacy settings" and a balanced contrast.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w127-c1', label: { vi: 'Dùng đúng từ vựng số (screen time, algorithm, mute, privacy settings)', en: 'Accurate digital-habit vocabulary' }, description: { vi: 'Sử dụng tự nhiên ít nhất 4 từ/cụm của tuần.', en: 'Naturally used at least 4 target terms.' }, maxPoints: 5 },
        { id: 'w127-c2', label: { vi: 'Biết trình bày nguyên nhân & giải pháp rõ ràng', en: 'Clear cause and solution framing' }, description: { vi: 'Nêu được lý do cuốn vào mạng và cách khắc phục.', en: 'Explained why feeds hook users and how to limit them.' }, maxPoints: 5 },
        { id: 'w127-c3', label: { vi: 'Phát âm chuẩn algorithm, scroll, privacy', en: 'Clear pronunciation of key terms' }, description: { vi: 'Nhấn đúng trọng âm và nối âm mượt.', en: 'Accurate stress and smooth linking.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_128 = buildWeekLessons({
  weekNumber: 128,
  level: 'Level A2→B1',
  weekTitleVi: 'Bảo mật, Mật khẩu & An toàn mạng',
  weekTitleEn: 'Online Privacy & Cybersecurity Basics',
  days: [
    {
      dayNumber: 1,
      slug: 'passwords-and-two-factor-auth',
      title: { vi: 'Mật khẩu mạnh & Xác thực hai lớp (2FA)', en: 'Strong Passwords & Two-Factor Authentication' },
      subtitle: { vi: 'password manager, two-factor authentication, data breach, hack, encrypt', en: 'Talk about securing your accounts clearly' },
      goal: {
        vi: 'Giải thích được thói quen bảo vệ tài khoản bằng mật khẩu riêng biệt, trình quản lý mật khẩu và 2FA.',
        en: 'Explain how you protect accounts with unique passwords, a password manager, and 2FA.',
      },
      intro: {
        vi: 'Tuần 128 giúp bạn nói tự tin về an toàn mạng: từ đặt mật khẩu mạnh, bật xác thực hai lớp cho tới nhận diện lừa đảo trực tuyến.',
        en: 'Week 128 equips you to discuss cybersecurity basics: strong passwords, two-factor authentication, and spotting scams.',
      },
      vocab: [
        { en: 'password manager', ipa: '/ˈpæs.wɝːd ˈmæn.ɪ.dʒɚ/', vi: 'trình quản lý mật khẩu', example: 'A password manager stores unique passwords for every site.', exampleVi: 'Trình quản lý mật khẩu lưu mật khẩu riêng cho từng trang.' },
        { en: 'two-factor authentication', ipa: '/ˌtuː ˈfæk.tɚ ɔːˌθen.təˈkeɪ.ʃən/', vi: 'xác thực hai yếu tố / hai lớp (2FA)', example: 'Always enable two-factor authentication on your banking app.', exampleVi: 'Luôn bật xác thực hai lớp cho ứng dụng ngân hàng.' },
        { en: 'data breach', ipa: '/ˈdeɪ.t̬ə briːtʃ/', vi: 'vụ rò rỉ dữ liệu', example: 'I changed my password right after hearing about the data breach.', exampleVi: 'Tôi đổi mật khẩu ngay sau khi nghe tin rò rỉ dữ liệu.' },
        { en: 'compromised', ipa: '/ˈkɑːm.prə.maɪzd/', vi: 'bị xâm phạm, bị lộ', example: 'If you reuse passwords, all your accounts can be compromised.', exampleVi: 'Nếu dùng lại mật khẩu, mọi tài khoản của bạn đều có thể bị xâm phạm.' },
        { en: 'backup', ipa: '/ˈbæk.ʌp/', vi: 'bản sao lưu', example: 'Keep an offline backup of your important documents.', exampleVi: 'Hãy giữ một bản sao lưu ngoại tuyến cho tài liệu quan trọng.' },
      ],
      patterns: [
        {
          en: 'It is risky to [reuse the same password] because [one data breach] can [expose everything].',
          vi: 'Rất rủi ro khi [dùng lại cùng một mật khẩu] vì [một vụ rò rỉ dữ liệu] có thể [lộ tất cả].',
        },
        {
          en: 'To stay safe, I make sure to [turn on two-factor authentication] on [important accounts].',
          vi: 'Để an toàn, tôi luôn đảm bảo [bật xác thực hai lớp] cho [các tài khoản quan trọng].',
        },
      ],
      pronunciation: [
        {
          sound: 'authentication /ɔːˌθen.təˈkeɪ.ʃən/',
          ipa: '/ɔːˌθen.təˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn chính vào âm -KÊI- (/ˈkeɪ/): aw-then-tuh-KAY-shuhn, giữ âm /θ/ đầu "then".', en: 'Main stress on KAY: aw-then-tuh-KAY-shuhn with clear /θ/.' },
          example: 'two-factor authentication · data breach',
        },
        {
          sound: 'breach /briːtʃ/',
          ipa: '/briːtʃ/',
          tip: { vi: 'Nguyên âm /iː/ dài và bật rõ /tʃ/ cuối, đừng đọc thành "bờ-rích".', en: 'Hold /iː/ long and finish cleanly with /tʃ/.' },
          example: 'data breach · compromised',
        },
      ],
      audioLines: [
        'Using the same password everywhere is one of the riskiest habits online.',
        'If a single website suffers a data breach, hackers can try that password on your email and bank.',
        'That is why I switched to a password manager that generates long, unique passwords.',
        'I also turned on two-factor authentication for my email, cloud storage, and banking apps.',
        'Even if someone guesses my password, they still cannot log in without the second code.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và luyện đọc cụm "two-factor authentication" cho mượt.', en: 'Listen to the 5 lines and practice saying "two-factor authentication" smoothly.' },
        { vi: 'Nói 3 câu về cách bạn bảo vệ mật khẩu và tài khoản quan trọng.', en: 'Speak 3 sentences about how you protect your passwords and accounts.' },
      ],
      voicePromptEn: 'I use a password manager for unique passwords and turn on two-factor authentication on my banking and email accounts.',
      voicePromptVi: 'Tôi dùng trình quản lý mật khẩu để tạo mật khẩu riêng và bật xác thực hai lớp cho tài khoản ngân hàng và email.',
      nextDayTeaser: { vi: 'Ngày 2: Nhận diện email giả mạo (phishing) & đường link đáng ngờ!', en: 'Day 2: Spotting phishing emails & suspicious links!' },
    },
    {
      dayNumber: 2,
      slug: 'spotting-phishing-and-scams',
      title: { vi: 'Nhận diện Lừa đảo & Email giả mạo (Phishing)', en: 'Spotting Phishing & Online Scams' },
      subtitle: { vi: 'phishing, suspicious link, sender address, verify, scam', en: 'Catch warning signs in fake emails and texts' },
      goal: {
        vi: 'Nghe hiểu các dấu hiệu nhận biết tin nhắn/email lừa đảo và cách kiểm chứng trước khi bấm link.',
        en: 'Understand warning signs of phishing and how to verify messages before clicking.',
      },
      intro: {
        vi: 'Kẻ gian thường tạo cảm giác khẩn cấp giả ("tài khoản sắp bị khóa") để bạn bấm vội vào link. Học cách mô tả các dấu hiệu này bằng tiếng Anh nhé.',
        en: 'Scammers often create false urgency to make you click fast. Let’s learn how to describe those red flags in English.',
      },
      vocab: [
        { en: 'phishing', ipa: '/ˈfɪʃ.ɪŋ/', vi: 'lừa đảo đánh cắp thông tin qua email/tin nhắn giả', example: 'That urgent bank text was clearly a phishing attempt.', exampleVi: 'Tin nhắn ngân hàng khẩn cấp đó rõ ràng là chiêu lừa đảo phishing.' },
        { en: 'suspicious', ipa: '/səˈspɪʃ.əs/', vi: 'đáng ngờ', example: 'Never click on a suspicious link from an unknown sender.', exampleVi: 'Đừng bao giờ bấm vào đường link đáng ngờ từ người gửi lạ.' },
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'xác minh, kiểm chứng', example: 'Call the official number to verify if the message is real.', exampleVi: 'Hãy gọi số chính thức để xác minh xem tin nhắn có thật không.' },
        { en: 'red flag', ipa: '/red flæɡ/', vi: 'dấu hiệu cảnh báo', example: 'Spelling mistakes in a bank email are a major red flag.', exampleVi: 'Lỗi chính tả trong email ngân hàng là một dấu hiệu cảnh báo lớn.' },
      ],
      patterns: [
        {
          en: 'The biggest red flag was that [the sender address looked slightly misspelled].',
          vi: 'Dấu hiệu cảnh báo lớn nhất là [địa chỉ người gửi bị viết sai chính tả nhẹ].',
        },
        {
          en: 'Instead of [clicking the link], I [opened the official app directly] to verify.',
          vi: 'Thay vì [bấm vào đường link], tôi [mở thẳng ứng dụng chính thức] để xác minh.',
        },
      ],
      pronunciation: [
        {
          sound: 'phishing /ˈfɪʃ.ɪŋ/ · suspicious /səˈspɪʃ.əs/',
          ipa: '/ˈfɪʃ.ɪŋ · səˈspɪʃ.əs/',
          tip: { vi: '"phishing" đọc giống hệt "fishing" (FÍ-shing). "suspicious" nhấn âm 2: sờ-SPÍ-shớt.', en: '"Phishing" sounds identical to "fishing". Stress the second syllable of "suspicious".' },
          example: 'phishing · suspicious · verify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I just got a text saying my delivery failed and I need to pay two dollars to reschedule.' },
        { speaker: 'B', text: 'Hold on—did you actually order anything?' },
        { speaker: 'A', text: 'I did order a charger, which is why I almost clicked it!' },
        { speaker: 'B', text: 'Look closely at the URL. That weird domain name is a classic phishing red flag.' },
        { speaker: 'A', text: 'Whoa, you are right. It is not the courier’s official site at all.' },
        { speaker: 'B', text: 'Always open the courier app directly to verify instead of tapping suspicious links.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu cảnh báo bạn bè về một dấu hiệu lừa đảo.', en: 'Speak 2 sentences warning a friend about a scam red flag.' },
      ],
      voicePromptEn: 'That weird URL is a major red flag, so open the official app directly to verify instead of clicking suspicious links.',
      voicePromptVi: 'Đường link lạ đó là dấu hiệu cảnh báo lớn, nên hãy mở thẳng app chính thức để xác minh thay vì bấm link đáng ngờ.',
      nextDayTeaser: { vi: 'Ngày 3: Wi-Fi công cộng, VPN & Quyền truy cập ứng dụng!', en: 'Day 3: Public Wi-Fi, VPNs & app permissions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin đúng.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w128d2-q1',
            question: { vi: 'Tin nhắn giả mạo yêu cầu người A làm gì?', en: 'What did the fake text ask Speaker A to do?' },
            options: ['Reset a password', 'Pay $2 to reschedule delivery', 'Download a PDF'],
            correctIndex: 1,
            explanation: { vi: 'Tin nhắn bảo giao hàng thất bại và cần trả 2 đô để hẹn lại.', en: 'It asked for $2 to reschedule a delivery.' },
          },
          {
            id: 'w128d2-q2',
            question: { vi: 'Dấu hiệu cảnh báo mà người B chỉ ra là gì?', en: 'What red flag did Speaker B point out?' },
            options: ['The weird URL domain', 'The time it arrived', 'The phone battery'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "That weird domain name is a classic phishing red flag."', en: 'The weird domain name in the URL.' },
          },
          {
            id: 'w128d2-q3',
            question: { vi: 'Người B khuyên nên kiểm chứng bằng cách nào?', en: 'How does Speaker B advise verifying?' },
            options: ['Reply to the text', 'Open the courier app directly', 'Click the link in private mode'],
            correctIndex: 1,
            explanation: { vi: 'Mở thẳng ứng dụng chính thức của đơn vị vận chuyển.', en: 'Open the courier app directly.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'public-wifi-and-app-permissions',
      title: { vi: 'Wi-Fi công cộng, VPN & Quyền ứng dụng', en: 'Public Wi-Fi, VPNs & App Permissions' },
      subtitle: { vi: 'public Wi-Fi, VPN, encrypt, app permissions, location tracking', en: 'Protect your data on the go and manage permissions' },
      goal: {
        vi: 'Nghe hiểu lý do cần cẩn trọng với Wi-Fi công cộng và cách kiểm soát quyền truy cập của ứng dụng.',
        en: 'Understand why public Wi-Fi carries risks and how to limit app permissions.',
      },
      intro: {
        vi: 'Khi ngồi quán cà phê hay sân bay, dùng Wi-Fi miễn phí rất tiện nhưng cũng tiềm ẩn rủi ro nếu bạn đăng nhập tài khoản nhạy cảm.',
        en: 'Free Wi-Fi at cafés or airports is convenient, yet logging into sensitive accounts on open networks can expose your data.',
      },
      vocab: [
        { en: 'encrypt', ipa: '/ɪnˈkrɪpt/', vi: 'mã hóa', example: 'A VPN helps encrypt your internet traffic on public Wi-Fi.', exampleVi: 'VPN giúp mã hóa lưu lượng mạng của bạn khi dùng Wi-Fi công cộng.' },
        { en: 'app permissions', ipa: '/æp pɚˈmɪʃ.ənz/', vi: 'quyền truy cập của ứng dụng', example: 'Review app permissions so a flashlight app cannot read your contacts.', exampleVi: 'Kiểm tra quyền ứng dụng để app đèn pin không đọc được danh bạ của bạn.' },
        { en: 'location tracking', ipa: '/loʊˈkeɪ.ʃən ˈtræk.ɪŋ/', vi: 'theo dõi vị trí', example: 'I only allow location tracking while using map apps.', exampleVi: 'Tôi chỉ cho phép theo dõi vị trí khi đang dùng ứng dụng bản đồ.' },
        { en: 'hotspot', ipa: '/ˈhɑːt.spɑːt/', vi: 'điểm phát sóng di động', example: 'I use my phone hotspot when I need to check banking.', exampleVi: 'Tôi dùng điểm phát sóng của điện thoại khi cần kiểm tra ngân hàng.' },
      ],
      patterns: [
        {
          en: 'I avoid [logging into my bank] on [public Wi-Fi] unless [I am using a VPN].',
          vi: 'Tôi tránh [đăng nhập ngân hàng] trên [Wi-Fi công cộng] trừ khi [đang dùng VPN].',
        },
        {
          en: 'There is no reason for [a game app] to have access to [my microphone or contacts].',
          vi: 'Không có lý do gì để [một app trò chơi] có quyền truy cập [micro hay danh bạ của tôi].',
        },
      ],
      pronunciation: [
        {
          sound: 'encrypt /ɪnˈkrɪpt/ · permissions /pɚˈmɪʃ.ənz/',
          ipa: '/ɪnˈkrɪpt · pɚˈmɪʃ.ənz/',
          tip: { vi: '"encrypt" nhấn âm 2 (-KRÍPT); "permissions" nhấn âm 2 (-MÍ-shầnz).', en: 'Stress the second syllable in both "en-CRYPT" and "per-MIS-sions".' },
          example: 'encrypt · permissions · hotspot',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you connecting to the airport Wi-Fi? I need to transfer some money.' },
        { speaker: 'B', text: 'I would avoid doing banking on public Wi-Fi unless you turn on a VPN to encrypt your connection.' },
        { speaker: 'A', text: 'I do not have a VPN on my phone yet.' },
        { speaker: 'B', text: 'Then just switch to your mobile data or personal hotspot for five minutes.' },
        { speaker: 'A', text: 'Good call. Also, why did this photo app just ask for my location and contacts?' },
        { speaker: 'B', text: 'Deny it! Check your app permissions—only grant what the app actually needs.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về thói quen dùng Wi-Fi công cộng và quyền ứng dụng của bạn.', en: 'Speak 2 sentences about your public Wi-Fi and app-permission habits.' },
      ],
      voicePromptEn: 'I avoid banking on public Wi-Fi unless I use a VPN, and I limit location tracking to map apps only.',
      voicePromptVi: 'Tôi tránh giao dịch ngân hàng trên Wi-Fi công cộng trừ khi dùng VPN, và chỉ bật định vị cho ứng dụng bản đồ.',
      nextDayTeaser: { vi: 'Ngày 4: Báo cáo sự cố bảo mật & Xử lý khi nghi bị lộ tài khoản!', en: 'Day 4: Reporting a breach & reacting to suspicious activity!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án chính xác.', en: 'Listen and select the correct option.' },
        items: [
          {
            id: 'w128d3-q1',
            question: { vi: 'Người B khuyên làm gì nếu không có VPN tại sân bay?', en: 'What does Speaker B suggest if Speaker A has no VPN?' },
            options: ['Use airport Wi-Fi anyway', 'Switch to mobile data or hotspot', 'Wait until tomorrow'],
            correctIndex: 1,
            explanation: { vi: 'Người B khuyên dùng dữ liệu di động hoặc hotspot cá nhân.', en: 'Use mobile data or a personal hotspot.' },
          },
          {
            id: 'w128d3-q2',
            question: { vi: 'VPN giúp ích gì khi dùng Wi-Fi công cộng?', en: 'What does a VPN do on public Wi-Fi?' },
            options: ['Makes Wi-Fi free', 'Encrypts your connection', 'Boosts battery life'],
            correctIndex: 1,
            explanation: { vi: 'VPN giúp mã hóa ("encrypt") kết nối của bạn.', en: 'It encrypts your internet connection.' },
          },
          {
            id: 'w128d3-q3',
            question: { vi: 'Người B khuyên gì khi app ảnh đòi quyền vị trí và danh bạ?', en: 'What does Speaker B advise when the photo app asks for location and contacts?' },
            options: ['Allow everything', 'Deny unnecessary permissions', 'Delete the phone'],
            correctIndex: 1,
            explanation: { vi: 'Từ chối và chỉ cấp những quyền ứng dụng thực sự cần.', en: 'Deny it and only grant necessary permissions.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'reacting-to-suspicious-activity',
      title: { vi: 'Xử lý khi nghi ngờ tài khoản bị xâm nhập', en: 'Reacting to Suspicious Account Activity' },
      subtitle: { vi: 'unauthorized login, lock a card, log out of all devices, report', en: 'Take fast, clear action when security alerts appear' },
      goal: {
        vi: 'Nghe hiểu quy trình xử lý khẩn cấp khi thấy đăng nhập lạ hoặc giao dịch bất thường.',
        en: 'Understand emergency steps when you notice an unauthorized login or charge.',
      },
      intro: {
        vi: 'Nếu nhận được cảnh báo đăng nhập từ thiết bị lạ, bạn cần bình tĩnh làm đúng thứ tự: đổi mật khẩu, đăng xuất mọi thiết bị và báo hỗ trợ.',
        en: 'If you get an unfamiliar login alert, calm steps matter: change the password, sign out everywhere, and contact support.',
      },
      vocab: [
        { en: 'unauthorized', ipa: '/ʌnˈɔː.θə.raɪzd/', vi: 'trái phép, không được phép', example: 'I spotted an unauthorized login from another city.', exampleVi: 'Tôi phát hiện một lượt đăng nhập trái phép từ thành phố khác.' },
        { en: 'log out of all devices', ipa: '/lɔːɡ aʊt əv ɔːl dɪˈvaɪ.sɪz/', vi: 'đăng xuất khỏi tất cả thiết bị', example: 'First, log out of all devices and reset your password.', exampleVi: 'Trước tiên, hãy đăng xuất khỏi mọi thiết bị và đặt lại mật khẩu.' },
        { en: 'freeze a card', ipa: '/friːz ə kɑːrd/', vi: 'tạm khóa thẻ', example: 'You can freeze your debit card right inside the banking app.', exampleVi: 'Bạn có thể tạm khóa thẻ ghi nợ ngay trong ứng dụng ngân hàng.' },
        { en: 'fraud department', ipa: '/frɔːd dɪˈpɑːrt.mənt/', vi: 'bộ phận chống gian lận', example: 'I called the fraud department to dispute the charge.', exampleVi: 'Tôi gọi bộ phận chống gian lận để khiếu nại giao dịch đó.' },
      ],
      patterns: [
        {
          en: 'As soon as I noticed [an unauthorized login], I [froze my card / changed my password].',
          vi: 'Ngay khi phát hiện [đăng nhập trái phép], tôi đã [khóa thẻ / đổi mật khẩu].',
        },
        {
          en: 'Could you help me [secure my account] and [check recent activity]?',
          vi: 'Bạn có thể giúp tôi [bảo mật tài khoản] và [kiểm tra hoạt động gần đây] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'unauthorized /ʌnˈɔː.θə.raɪzd/',
          ipa: '/ʌnˈɔː.θə.raɪzd/',
          tip: { vi: 'Nhấn âm 2 (-Ó-): un-AW-thuh-raizd, kết thúc có âm /zd/.', en: 'Stress AW: un-AW-thuh-raizd with /zd/ at the end.' },
          example: 'unauthorized · fraud department',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I just got an email alert about an unauthorized login on my shopping account.' },
        { speaker: 'B', text: 'Did you have your credit card saved on that site?' },
        { speaker: 'A', text: 'Yes! What should I do first?' },
        { speaker: 'B', text: 'Change your password immediately, log out of all devices, and turn on two-factor authentication.' },
        { speaker: 'A', text: 'Done. Should I also freeze my card just in case?' },
        { speaker: 'B', text: 'Definitely. Freeze it in your banking app and call the fraud department if you see any strange charges.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 bước xử lý nhanh khi thấy đăng nhập lạ.', en: 'Speak 2 quick steps to take after an unauthorized login.' },
      ],
      voicePromptEn: 'As soon as I saw an unauthorized login, I logged out of all devices, changed my password, and froze my card.',
      voicePromptVi: 'Ngay khi thấy đăng nhập trái phép, tôi đăng xuất khỏi mọi thiết bị, đổi mật khẩu và tạm khóa thẻ.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp 60 giây quy trình bảo mật cá nhân!', en: 'Day 5: 60-second summary of your personal cybersecurity routine!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w128d4-q1',
            question: { vi: 'Người A nhận được cảnh báo gì?', en: 'What alert did Speaker A receive?' },
            options: ['A package delay', 'An unauthorized login', 'A software update'],
            correctIndex: 1,
            explanation: { vi: 'Email cảnh báo có đăng nhập trái phép trên tài khoản mua sắm.', en: 'An alert about an unauthorized login.' },
          },
          {
            id: 'w128d4-q2',
            question: { vi: 'Bước đầu tiên người B khuyên làm là gì?', en: 'What first steps does Speaker B recommend?' },
            options: ['Delete the email', 'Change password, log out everywhere, enable 2FA', 'Buy a new phone'],
            correctIndex: 1,
            explanation: { vi: 'Đổi mật khẩu ngay, đăng xuất mọi thiết bị và bật 2FA.', en: 'Change password, log out of all devices, and turn on 2FA.' },
          },
          {
            id: 'w128d4-q3',
            question: { vi: 'Nếu thấy giao dịch lạ thì gọi bộ phận nào?', en: 'Who should Speaker A call if strange charges appear?' },
            options: ['Delivery support', 'The fraud department', 'Marketing team'],
            correctIndex: 1,
            explanation: { vi: 'Gọi cho "the fraud department" (bộ phận chống gian lận).', en: 'The fraud department.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cybersecurity-routine-monologue',
      title: { vi: 'Bài nói 60 giây: Thói quen an toàn mạng của tôi', en: '60-Second Talk: My Cybersecurity Routine' },
      subtitle: { vi: 'Tổng hợp mật khẩu, 2FA, chống phishing và Wi-Fi an toàn', en: 'Combine the week’s security habits smoothly' },
      goal: {
        vi: 'Trình bày mạch lạc các nguyên tắc bảo mật cá nhân hằng ngày trong 45–60 giây.',
        en: 'Explain your personal online safety habits clearly in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn ghép toàn bộ từ vựng Tuần 128 thành một lời khuyên hoặc chia sẻ mạch lạc về an toàn mạng.',
        en: 'Today you combine Week 128 vocabulary into a structured overview of how you stay safe online.',
      },
      vocab: [
        { en: 'stay alert', ipa: '/steɪ əˈlɝːt/', vi: 'giữ cảnh giác', example: 'Staying alert helps prevent most online scams.', exampleVi: 'Giữ cảnh giác giúp phòng tránh phần lớn các vụ lừa đảo mạng.' },
        { en: 'outdated', ipa: '/ˌaʊtˈdeɪ.t̬ɪd/', vi: 'lỗi thời, chưa cập nhật', example: 'Outdated software often has security holes.', exampleVi: 'Phần mềm lỗi thời thường có lỗ hổng bảo mật.' },
      ],
      patterns: [
        {
          en: 'To keep my accounts safe, I follow three simple rules: first..., second..., and finally...',
          vi: 'Để giữ tài khoản an toàn, tôi theo ba nguyên tắc đơn giản: thứ nhất..., thứ hai..., và cuối cùng...',
        },
      ],
      pronunciation: [
        {
          sound: 'password manager · two-factor authentication',
          ipa: '/ˈpæs.wɝːd ˈmæn.ɪ.dʒɚ · ˌtuː ˈfæk.tɚ ɔːˌθen.təˈkeɪ.ʃən/',
          tip: { vi: 'Ngắt nhịp nhẹ giữa các cụm danh từ dài để người nghe dễ theo dõi.', en: 'Pause lightly between long noun phrases for clarity.' },
          example: 'password manager · data breach · stay alert',
        },
      ],
      audioLines: [
        'Online security does not have to be complicated if you build a few smart habits.',
        'First, I use a password manager so every account has a strong, unique password.',
        'Second, I enable two-factor authentication on my email and banking apps.',
        'Whenever an urgent text pops up with a strange link, I verify it in the official app instead of clicking.',
        'Finally, I avoid banking on public Wi-Fi and keep my software updated to stay protected.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi nhớ khung "First... Second... Finally...".', en: 'Listen twice and note the "First... Second... Finally..." structure.' },
        { vi: 'Tự nói 45–60 giây về 3 thói quen bảo mật của bạn.', en: 'Record a 45–60 second talk on your 3 security habits.' },
      ],
      voicePromptEn: 'To keep my accounts safe, I use a password manager, enable two-factor authentication, and verify suspicious links directly.',
      voicePromptVi: 'Để giữ tài khoản an toàn, tôi dùng trình quản lý mật khẩu, bật xác thực hai lớp và tự xác minh các đường link đáng ngờ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Bảo mật & An toàn mạng!', en: 'Day 6: Speed Drill on Cybersecurity Basics!' },
    },
    {
      dayNumber: 6,
      slug: 'week128-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bảo mật & Xử lý sự cố', en: 'Speed Drill: Cybersecurity' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond clearly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi được hỏi về mật khẩu, 2FA, phishing và Wi-Fi công cộng.',
        en: 'Answer cybersecurity questions swiftly with accurate terminology.',
      },
      intro: {
        vi: 'Hãy trả lời trực tiếp, rõ ràng và có từ khóa chuyên đề trong từng câu.',
        en: 'Answer directly with clear target vocabulary in each response.',
      },
      vocab: [
        { en: 'password manager', ipa: '/ˈpæs.wɝːd ˈmæn.ɪ.dʒɚ/', vi: 'trình quản lý mật khẩu', example: 'A password manager saves me time.', exampleVi: 'Trình quản lý mật khẩu giúp tôi tiết kiệm thời gian.' },
      ],
      patterns: [
        {
          en: 'I always [action] because [reason].',
          vi: 'Tôi luôn [hành động] vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'phishing · unauthorized · verify',
          ipa: '/ˈfɪʃ.ɪŋ · ʌnˈɔː.θə.raɪzd · ˈver.ə.faɪ/',
          tip: { vi: 'Bật rõ /v/ trong "verify" và /θ/ trong "authentication".', en: 'Keep /v/ clear in "verify" and /θ/ in "authentication".' },
          example: 'phishing · unauthorized · verify',
        },
      ],
      audioLines: [
        'What should you do if you get a suspicious bank text? Never click the link—verify it inside the official app!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Never reuse passwords across sites, and always turn on two-factor authentication for banking and email.',
      voicePromptVi: 'Đừng bao giờ dùng lại mật khẩu giữa các trang và luôn bật xác thực hai lớp cho ngân hàng và email.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hỗ trợ bạn xử lý tin nhắn giả mạo & bảo mật tài khoản!', en: 'Day 7: Role-play helping a friend handle a suspicious alert!' },
      speedDrill: [
        {
          id: 'w128-sd1',
          questionEn: 'Why is reusing the same password dangerous?',
          questionVi: 'Tại sao dùng lại cùng một mật khẩu lại nguy hiểm?',
          responseSeconds: 5,
          modelAnswerEn: 'Because one data breach can expose all of your other accounts.',
          hintVi: 'Dùng "data breach" hoặc "compromised".',
        },
        {
          id: 'w128-sd2',
          questionEn: 'How does two-factor authentication protect you?',
          questionVi: 'Xác thực hai lớp bảo vệ bạn thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Even if someone steals my password, they still need the second code to log in.',
          hintVi: 'Nhấn mạnh việc cần mã thứ hai ("second code").',
        },
        {
          id: 'w128-sd3',
          questionEn: 'What is a red flag in a phishing email?',
          questionVi: 'Dấu hiệu cảnh báo trong một email lừa đảo là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'A weird sender address, spelling mistakes, and urgent requests to click a link.',
          hintVi: 'Nêu 1–2 dấu hiệu như "weird URL" hoặc "urgent request".',
        },
        {
          id: 'w128-sd4',
          questionEn: 'Is it safe to do online banking on café Wi-Fi?',
          questionVi: 'Giao dịch ngân hàng trên Wi-Fi quán cà phê có an toàn không?',
          responseSeconds: 5,
          modelAnswerEn: 'Not really, unless you use a VPN to encrypt your connection or switch to mobile data.',
          hintVi: 'Dùng "encrypt" hoặc "mobile data".',
        },
        {
          id: 'w128-sd5',
          questionEn: 'What should you do right after noticing an unauthorized login?',
          questionVi: 'Bạn nên làm gì ngay sau khi thấy đăng nhập trái phép?',
          responseSeconds: 5,
          modelAnswerEn: 'Log out of all devices, change your password immediately, and enable 2FA.',
          hintVi: 'Dùng "log out of all devices" và "change password".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week128-roleplay-security-help',
      title: { vi: 'Nhập vai: Giúp bạn kiểm tra tin nhắn lừa đảo & khóa thẻ', en: 'Role-Play: Helping a Friend Spot a Phishing Scam' },
      subtitle: { vi: '8 lượt hội thoại thực tế cùng Mia', en: '8-turn practical conversation with Mia' },
      goal: {
        vi: 'Hướng dẫn bạn bè nhận diện phishing, kiểm chứng thông tin và bảo mật tài khoản kịp thời.',
        en: 'Guide a friend to spot a phishing text, verify safely, and lock down their account.',
      },
      intro: {
        vi: 'Cô bạn Mia vừa nhận được tin nhắn lạ báo tài khoản ngân hàng sắp bị khóa và đang định bấm vào đường link. Hãy giúp cô ấy bình tĩnh xử lý nhé!',
        en: 'Your friend Mia just got a text saying her bank account will be locked and is about to click the link. Help her handle it safely!',
      },
      vocab: [
        { en: 'dispute', ipa: '/dɪˈspjuːt/', vi: 'khiếu nại (giao dịch lạ)', example: 'Call the bank to dispute any unauthorized charges.', exampleVi: 'Gọi ngân hàng để khiếu nại bất kỳ khoản phí trái phép nào.' },
      ],
      patterns: [
        {
          en: 'Do not click that link yet—let us [check the sender address] first.',
          vi: 'Đừng bấm vào link đó vội—hãy [kiểm tra địa chỉ người gửi] trước đã.',
        },
      ],
      pronunciation: [
        {
          sound: 'suspicious · phishing · fraud',
          ipa: '/səˈspɪʃ.əs · ˈfɪʃ.ɪŋ · frɔːd/',
          tip: { vi: 'Đọc rõ phụ âm đầu /f/ ở "phishing" và /fr/ ở "fraud".', en: 'Keep /f/ in "phishing" and /fr/ in "fraud" crisp.' },
          example: 'suspicious · phishing · fraud department',
        },
      ],
      audioLines: [
        'Hold on, do not click that link yet—let us verify it directly in your banking app.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Mia và tự chấm điểm.', en: 'Complete the 8-turn role-play with Mia and self-rate.' },
      ],
      voicePromptEn: 'Hold on, do not click that suspicious link. Open your banking app directly and turn on two-factor authentication.',
      voicePromptVi: 'Khoan đã, đừng bấm vào đường link đáng ngờ đó. Hãy mở thẳng app ngân hàng và bật xác thực hai lớp.',
      nextDayTeaser: { vi: 'Tuần 129: Làm việc từ xa & Công cụ số!', en: 'Week 129: Remote Work & Digital Tools!' },
      rolePlay: {
        scenario: { vi: 'Bạn cùng phòng Mia suýt bấm vào tin nhắn giả mạo ngân hàng; bạn giúp cô ấy kiểm tra và bảo vệ tài khoản.', en: 'Roommate Mia almost clicks a fake bank text; you help her verify and secure her accounts.' },
        partnerName: 'Mia',
        learnerRole: 'Chính bạn (Friend)',
        lines: [
          { speaker: 'partner', en: 'Wait, look at this text! It says my bank account will be frozen unless I verify my details in ten minutes!', vi: 'Khoan, nhìn tin nhắn này xem! Nó bảo tài khoản ngân hàng mình sắp bị khóa nếu không xác minh trong 10 phút!' },
          { speaker: 'learner', en: 'Hold on, do not click that link yet! Urgent messages like that are often phishing scams.', vi: 'Khoan đã, đừng bấm vào link đó vội! Mấy tin nhắn giục gấp thế này thường là lừa đảo phishing đấy.', hint: { vi: 'Khuyên dừng lại và nhắc đến "phishing".', en: 'Tell her to pause and mention "phishing".' } },
          { speaker: 'partner', en: 'Really? How can you tell if it is fake?', vi: 'Thật á? Sao bạn biết được nó là giả?' },
          { speaker: 'learner', en: 'Look at the weird URL and spelling errors—those are major red flags. Open your official banking app directly to verify.', vi: 'Nhìn đường link lạ và lỗi chính tả kìa—đó là dấu hiệu cảnh báo lớn. Hãy mở thẳng app ngân hàng chính thức để kiểm tra.', hint: { vi: 'Chỉ ra "red flags" và khuyên mở app chính thức để "verify".', en: 'Point out red flags and advise verifying in the official app.' } },
          { speaker: 'partner', en: 'Phew, nothing is wrong in my app! Actually, I realized I still use the same password on a few shopping sites.', vi: 'Phù, trong app chẳng có vấn đề gì cả! Mà nghĩ lại mình vẫn dùng chung một mật khẩu cho mấy trang mua sắm đấy.' },
          { speaker: 'learner', en: 'You should definitely use a password manager for unique passwords, because one data breach could compromise everything.', vi: 'Bạn nên dùng trình quản lý mật khẩu để tạo mật khẩu riêng đi, vì chỉ một vụ rò rỉ dữ liệu có thể làm lộ tất cả đấy.', hint: { vi: 'Khuyên dùng "password manager" và nhắc "data breach".', en: 'Recommend a password manager and mention data breaches.' } },
          { speaker: 'partner', en: 'Good point. Should I add any extra protection to my email and bank?', vi: 'Chuẩn luôn. Mình có nên thêm lớp bảo vệ nào cho email và ngân hàng không?' },
          { speaker: 'learner', en: 'Yes, turn on two-factor authentication right away, and freeze your card in the app if you ever spot an unauthorized charge.', vi: 'Có chứ, bật xác thực hai lớp ngay đi, và tạm khóa thẻ trong app nếu thấy giao dịch trái phép nào nhé.', hint: { vi: 'Nhắc "two-factor authentication" và "freeze your card".', en: 'Mention two-factor authentication and freezing the card.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w128-c1', label: { vi: 'Dùng chuẩn từ vựng bảo mật (phishing, red flag, password manager, 2FA)', en: 'Accurate cybersecurity vocabulary' }, description: { vi: 'Đưa được ít nhất 4 thuật ngữ bảo mật đúng ngữ cảnh.', en: 'Used at least 4 security terms accurately.' }, maxPoints: 5 },
        { id: 'w128-c2', label: { vi: 'Đưa lời khuyên từng bước rõ ràng, bình tĩnh', en: 'Clear step-by-step guidance' }, description: { vi: 'Khuyên kiểm chứng trước khi bấm và bảo vệ tài khoản lâu dài.', en: 'Advised verifying first and securing accounts long-term.' }, maxPoints: 5 },
        { id: 'w128-c3', label: { vi: 'Phát âm rõ phishing, authentication, unauthorized', en: 'Clear pronunciation of key terms' }, description: { vi: 'Trọng âm và âm cuối rõ ràng.', en: 'Clear stress and final consonants.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_129 = buildWeekLessons({
  weekNumber: 129,
  level: 'Level A2→B1',
  weekTitleVi: 'Làm việc từ xa & Công cụ số',
  weekTitleEn: 'Remote Work & Digital Tools',
  days: [
    {
      dayNumber: 1,
      slug: 'remote-and-hybrid-work-setup',
      title: { vi: 'Làm việc từ xa, Hybrid & Góc làm việc tại nhà', en: 'Remote, Hybrid & Home Workspace' },
      subtitle: { vi: 'remote work, hybrid, commute, work-life balance, home office', en: 'Describe flexible work arrangements and daily structure' },
      goal: {
        vi: 'Trình bày được mô hình làm việc từ xa/hybrid và cách bạn giữ hiệu suất khi làm tại nhà.',
        en: 'Describe remote or hybrid schedules and how you stay productive at home.',
      },
      intro: {
        vi: 'Tuần 129 đưa bạn vào môi trường làm việc hiện đại: trao đổi về làm việc từ xa (remote), kết hợp (hybrid), chia sẻ tài liệu trên mây và phối hợp nhóm qua công cụ số.',
        en: 'Week 129 explores modern digital workplaces: remote and hybrid schedules, cloud collaboration, and async teamwork.',
      },
      vocab: [
        { en: 'hybrid', ipa: '/ˈhaɪ.brɪd/', vi: 'kết hợp (lên văn phòng vài ngày, ở nhà vài ngày)', example: 'Our company follows a hybrid schedule—three days in the office.', exampleVi: 'Công ty tôi theo lịch hybrid—ba ngày ở văn phòng.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'việc đi lại (từ nhà đến chỗ làm)', example: 'Working remotely saves me an hour of daily commute.', exampleVi: 'Làm việc từ xa giúp tôi tiết kiệm một tiếng đi lại mỗi ngày.' },
        { en: 'productive', ipa: '/prəˈdʌk.tɪv/', vi: 'năng suất, hiệu quả', example: 'I feel more productive in a quiet home office.', exampleVi: 'Tôi thấy làm việc năng suất hơn trong góc làm việc yên tĩnh ở nhà.' },
        { en: 'work-life balance', ipa: '/ˈwɝːk laɪf ˈbæl.əns/', vi: 'cân bằng công việc – cuộc sống', example: 'Without a clear stopping time, work-life balance suffers.', exampleVi: 'Không có giờ nghỉ rõ ràng thì cân bằng công việc – cuộc sống sẽ bị ảnh hưởng.' },
        { en: 'burnout', ipa: '/ˈbɝːn.aʊt/', vi: 'kiệt sức vì công việc', example: 'Taking real lunch breaks helps prevent burnout.', exampleVi: 'Nghỉ trưa đúng nghĩa giúp tránh kiệt sức vì công việc.' },
      ],
      patterns: [
        {
          en: 'The biggest perk of [working remotely] is [saving time on the commute].',
          vi: 'Lợi ích lớn nhất của việc [làm việc từ xa] là [tiết kiệm thời gian đi lại].',
        },
        {
          en: 'On the flip side, it can be tough to [separate work from personal life].',
          vi: 'Ngược lại, khá khó để [tách bạch công việc với đời sống cá nhân].',
        },
      ],
      pronunciation: [
        {
          sound: 'hybrid /ˈhaɪ.brɪd/ · commute /kəˈmjuːt/',
          ipa: '/ˈhaɪ.brɪd · kəˈmjuːt/',
          tip: { vi: '"hybrid" đọc là HAI-brịd (/aɪ/); "commute" nhấn âm 2: kờ-MIÚT.', en: 'Say HAI-brid with /aɪ/, and stress the second syllable of kuh-MYOOT.' },
          example: 'hybrid · commute · productive',
        },
      ],
      audioLines: [
        'Our team switched to a hybrid model last year, with two remote days every week.',
        'The biggest perk of working from home is skipping the stressful morning commute.',
        'I also feel much more productive when I need deep focus for writing or coding.',
        'On the flip side, it is easy to stay glued to your laptop past dinner time.',
        'That is why I always shut down my computer at six to protect my work-life balance.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cụm "The biggest perk..." và "On the flip side...".', en: 'Listen to the 5 lines, noting "The biggest perk..." and "On the flip side...".' },
        { vi: 'Nói 3 câu về mô hình làm việc/học tập tại nhà của bạn.', en: 'Speak 3 sentences about your remote work or study setup.' },
      ],
      voicePromptEn: 'The biggest perk of a hybrid schedule is skipping the commute, though you still need clear boundaries for work-life balance.',
      voicePromptVi: 'Lợi ích lớn nhất của lịch hybrid là bỏ qua việc đi lại, dù vẫn cần ranh giới rõ để cân bằng công việc và cuộc sống.',
      nextDayTeaser: { vi: 'Ngày 2: Cộng tác trên mây & Chia sẻ tài liệu nhóm!', en: 'Day 2: Cloud collaboration & shared docs!' },
    },
    {
      dayNumber: 2,
      slug: 'cloud-collaboration-and-docs',
      title: { vi: 'Cộng tác trên mây & Chia sẻ tài liệu', en: 'Cloud Collaboration & Shared Documents' },
      subtitle: { vi: 'cloud storage, shared folder, edit access, version history, sync', en: 'Manage files, permissions, and team edits cleanly' },
      goal: {
        vi: 'Nghe hiểu và trao đổi trôi chảy về cấp quyền tài liệu, đồng bộ file và lịch sử chỉnh sửa.',
        en: 'Understand and discuss file permissions, syncing, and document version history.',
      },
      intro: {
        vi: 'Làm việc nhóm từ xa không thể thiếu Google Drive, Notion hay OneDrive. Hôm nay bạn học các cụm chuẩn công sở để cấp quyền và kiểm tra bản cập nhật.',
        en: 'Remote teamwork relies on cloud drives and shared docs. Today you will master office phrases for access permissions and syncing.',
      },
      vocab: [
        { en: 'edit access', ipa: '/ˈed.ɪt ˈæk.ses/', vi: 'quyền chỉnh sửa', example: 'Could you grant me edit access to the slides?', exampleVi: 'Bạn cấp cho mình quyền chỉnh sửa slide được không?' },
        { en: 'version history', ipa: '/ˈvɝː.ʒən ˈhɪs.tɚ.i/', vi: 'lịch sử phiên bản / chỉnh sửa', example: 'We can restore the deleted section from version history.', exampleVi: 'Chúng ta có thể khôi phục phần bị xóa từ lịch sử phiên bản.' },
        { en: 'sync', ipa: '/sɪŋk/', vi: 'đồng bộ hóa', example: 'Give it a second—the shared folder is still syncing.', exampleVi: 'Chờ chút nhé—thư mục chia sẻ vẫn đang đồng bộ.' },
        { en: 'in real time', ipa: '/ɪn riːl taɪm/', vi: 'theo thời gian thực', example: 'Three teammates can edit the spreadsheet in real time.', exampleVi: 'Ba đồng nghiệp có thể sửa bảng tính theo thời gian thực.' },
      ],
      patterns: [
        {
          en: 'I only have [view-only access]—could you switch me to [edit access]?',
          vi: 'Mình mới có [quyền chỉ xem]—bạn chuyển giúp mình sang [quyền chỉnh sửa] được không?',
        },
        {
          en: 'No worries, we can always check [version history] if anything gets overwritten.',
          vi: 'Không sao đâu, mình luôn có thể kiểm tra [lịch sử phiên bản] nếu có gì bị ghi đè.',
        },
      ],
      pronunciation: [
        {
          sound: 'access /ˈæk.ses/ · sync /sɪŋk/',
          ipa: '/ˈæk.ses · sɪŋk/',
          tip: { vi: '"access" nhấn âm 1 ÁK-sès; "sync" đọc gọn như "sink".', en: 'Stress the first syllable of AK-sess; "sync" rhymes with "sink".' },
          example: 'edit access · version history · sync',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I opened the project brief you shared, but I only have view-only access.' },
        { speaker: 'B', text: 'Oh, sorry! Let me update the permissions and give you edit access right now.' },
        { speaker: 'A', text: 'Got it, thanks! Should I work directly in the shared folder?' },
        { speaker: 'B', text: 'Yes, please. That way everyone sees updates in real time and files stay synced.' },
        { speaker: 'A', text: 'What if two people edit the same table at once?' },
        { speaker: 'B', text: 'If anything gets overwritten, we can easily restore it from version history.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu xin quyền chỉnh sửa và nhắc đến đồng bộ file.', en: 'Speak 2 sentences asking for edit access and mentioning syncing.' },
      ],
      voicePromptEn: 'I only have view-only access to the shared folder—could you grant me edit access so we can update it in real time?',
      voicePromptVi: 'Mình mới có quyền chỉ xem thư mục chia sẻ—bạn cấp quyền chỉnh sửa để tụi mình cập nhật theo thời gian thực nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Giao tiếp bất đồng bộ (async) & Quản lý công việc trên bảng Kanban!', en: 'Day 3: Async communication & task boards!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w129d2-q1',
            question: { vi: 'Ban đầu người A gặp vấn đề gì với tài liệu?', en: 'What problem did Speaker A have at first?' },
            options: ['The file was deleted', 'Only had view-only access', 'Internet was down'],
            correctIndex: 1,
            explanation: { vi: 'Người A chỉ có quyền xem ("view-only access").', en: 'Speaker A only had view-only access.' },
          },
          {
            id: 'w129d2-q2',
            question: { vi: 'Tại sao nên làm trực tiếp trong thư mục chia sẻ?', en: 'Why should Speaker A work in the shared folder?' },
            options: ['Updates appear in real time & stay synced', 'It uses less battery', 'It hides edits from the team'],
            correctIndex: 0,
            explanation: { vi: 'Mọi người thấy cập nhật theo thời gian thực và file luôn đồng bộ.', en: 'Everyone sees updates in real time and files stay synced.' },
          },
          {
            id: 'w129d2-q3',
            question: { vi: 'Nếu nội dung bị ghi đè thì xử lý thế nào?', en: 'How can they fix overwritten content?' },
            options: ['Rewrite from scratch', 'Restore from version history', 'Email IT support'],
            correctIndex: 1,
            explanation: { vi: 'Khôi phục từ lịch sử phiên bản ("version history").', en: 'Restore it from version history.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'async-updates-and-task-boards',
      title: { vi: 'Cập nhật tiến độ bất đồng bộ & Bảng công việc', en: 'Async Updates & Digital Task Boards' },
      subtitle: { vi: 'async, thread, deadline, assign, ping', en: 'Keep remote projects moving without endless meetings' },
      goal: {
        vi: 'Nghe hiểu cách trao đổi gọn gàng qua tin nhắn nhóm, luồng thảo luận (thread) và bảng việc.',
        en: 'Understand how teams coordinate through async updates, threads, and task boards.',
      },
      intro: {
        vi: 'Làm việc từ xa hiệu quả không có nghĩa là họp suốt ngày. Người ta dùng "async updates" (cập nhật bất đồng bộ) để đồng nghiệp đọc lúc rảnh.',
        en: 'Effective remote work avoids endless meetings by using clear async updates and organized message threads.',
      },
      vocab: [
        { en: 'async', ipa: '/ˈeɪ.sɪŋk/', vi: 'bất đồng bộ (không cần trả lời ngay lập tức)', example: 'Let us handle this status update async instead of booking a call.', exampleVi: 'Hãy cập nhật tiến độ bất đồng bộ thay vì đặt lịch gọi nhé.' },
        { en: 'thread', ipa: '/θred/', vi: 'luồng thảo luận (trả lời gom theo chủ đề)', example: 'Please reply in the thread so the main channel stays clean.', exampleVi: 'Vui lòng trả lời trong luồng thảo luận để kênh chính được gọn gàng.' },
        { en: 'assign', ipa: '/əˈsaɪn/', vi: 'giao việc, phân công', example: 'I assigned the design review to Linh on the task board.', exampleVi: 'Tôi đã giao phần duyệt thiết kế cho Linh trên bảng công việc.' },
        { en: 'ping', ipa: '/pɪŋ/', vi: 'nhắn nhanh, gọi nhắc nhẹ', example: 'Ping me on Slack once you finish testing.', exampleVi: 'Nhắn nhẹ cho mình trên Slack khi bạn test xong nhé.' },
      ],
      patterns: [
        {
          en: 'Instead of [having another meeting], let us [post a quick update in the thread].',
          vi: 'Thay vì [họp thêm một buổi nữa], hãy [đăng cập nhật nhanh trong luồng thảo luận].',
        },
        {
          en: 'Feel free to ping me if [anything blocks your task].',
          vi: 'Cứ nhắn mình nếu [có gì làm vướng công việc của bạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'thread /θred/ · assign /əˈsaɪn/',
          ipa: '/θred · əˈsaɪn/',
          tip: { vi: '"thread" có /θr/ đặt lưỡi giữa hai răng rồi kéo vào /r/; "assign" nhấn âm 2 (-SÁIN).', en: 'Start "thread" with voiceless /θr/, and stress "-SIGN" in "assign".' },
          example: 'thread · assign · ping',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do we need a thirty-minute call to check everyone’s progress today?' },
        { speaker: 'B', text: 'Actually, let us do an async check-in so nobody loses focus.' },
        { speaker: 'A', text: 'Sounds great. Where should I drop my update?' },
        { speaker: 'B', text: 'Just reply in the Monday thread and move your card to "Done" on the task board.' },
        { speaker: 'A', text: 'Got it. Who is taking over the final review?' },
        { speaker: 'B', text: 'I already assigned it to David, and you can ping him if you need anything.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz items.' },
        { vi: 'Nói 2 câu hẹn cập nhật trong thread hoặc giao việc trên bảng công việc.', en: 'Speak 2 sentences about replying in a thread or assigning a task.' },
      ],
      voicePromptEn: 'Instead of booking another call, let us post an async update in the thread and ping each other if anything is blocked.',
      voicePromptVi: 'Thay vì đặt thêm cuộc gọi, hãy đăng cập nhật bất đồng bộ trong luồng thảo luận và nhắn nhau nếu có gì vướng.',
      nextDayTeaser: { vi: 'Ngày 4: Chọn công cụ số phù hợp & Tránh quá tải thông báo nhóm!', en: 'Day 4: Choosing the right tool & avoiding tool fatigue!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w129d3-q1',
            question: { vi: 'Tại sao người B đề xuất cập nhật bất đồng bộ (async)?', en: 'Why does Speaker B suggest an async check-in?' },
            options: ['The Wi-Fi is broken', 'So nobody loses focus', 'David is on vacation'],
            correctIndex: 1,
            explanation: { vi: 'Để không ai bị mất tập trung ("so nobody loses focus").', en: 'So nobody loses focus.' },
          },
          {
            id: 'w129d3-q2',
            question: { vi: 'Người A cần làm gì trên bảng công việc?', en: 'What should Speaker A do on the task board?' },
            options: ['Delete the board', 'Move the card to "Done"', 'Create a new channel'],
            correctIndex: 1,
            explanation: { vi: 'Chuyển thẻ công việc sang cột "Done".', en: 'Move the card to "Done".' },
          },
          {
            id: 'w129d3-q3',
            question: { vi: 'Ai được giao phần duyệt cuối cùng?', en: 'Who was assigned the final review?' },
            options: ['David', 'Speaker A', 'Speaker B'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "I already assigned it to David."', en: 'David was assigned the final review.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'tool-fatigue-and-workflow',
      title: { vi: 'Quá tải công cụ số & Tối ưu quy trình làm việc', en: 'Tool Fatigue & Streamlining Your Workflow' },
      subtitle: { vi: 'streamline, overlap, integrate, status, do not disturb', en: 'Discuss simplifying apps and protecting focus time' },
      goal: {
        vi: 'Nghe hiểu cách nhóm làm việc giảm bớt ứng dụng trùng lặp và tối ưu quy trình.',
        en: 'Understand how teams cut overlapping apps and streamline workflows.',
      },
      intro: {
        vi: 'Dùng quá nhiều ứng dụng chat, ghi chú và quản lý việc cùng lúc dễ gây mệt mỏi. Hôm nay bạn học cách bàn về tối ưu hóa công cụ.',
        en: 'Juggling too many chat, note, and project apps causes fatigue. Today you will discuss streamlining digital tools.',
      },
      vocab: [
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, tối ưu hóa', example: 'We streamlined our workflow from five apps down to two.', exampleVi: 'Chúng tôi tinh gọn quy trình từ năm ứng dụng xuống còn hai.' },
        { en: 'overlap', ipa: '/ˌoʊ.vɚˈlæp/', vi: 'chồng chéo, trùng lặp', example: 'Those two project tools overlap too much.', exampleVi: 'Hai công cụ quản lý dự án đó bị chồng chéo quá nhiều.' },
        { en: 'integrate', ipa: '/ˈɪn.t̬ə.ɡreɪt/', vi: 'tích hợp', example: 'Our calendar integrates directly with our chat app.', exampleVi: 'Lịch của chúng tôi tích hợp thẳng với ứng dụng chat.' },
        { en: 'focus block', ipa: '/ˈfoʊ.kəs blɑːk/', vi: 'khung giờ tập trung sâu', example: 'I set a two-hour focus block every morning.', exampleVi: 'Tôi đặt một khung giờ tập trung hai tiếng mỗi sáng.' },
      ],
      patterns: [
        {
          en: 'Having too many tools causes [confusion], so we decided to [streamline them].',
          vi: 'Dùng quá nhiều công cụ gây [rối], nên chúng tôi quyết định [tinh gọn lại].',
        },
        {
          en: 'When my status says ["Focus Time"], teammates know [not to expect an instant reply].',
          vi: 'Khi trạng thái của tôi ghi ["Giờ tập trung"], đồng nghiệp biết [không cần mong trả lời ngay].',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline /ˈstriːm.laɪn/ · integrate /ˈɪn.t̬ə.ɡreɪt/',
          ipa: '/ˈstriːm.laɪn · ˈɪn.t̬ə.ɡreɪt/',
          tip: { vi: 'Nhấn âm 1 ở cả hai từ: STRÍM-lain và ÍN-tơ-grết.', en: 'Stress the first syllable in both STREAM-line and IN-tuh-grayt.' },
          example: 'streamline · overlap · integrate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel like I spend half my morning switching between chat, email, and three different task apps.' },
        { speaker: 'B', text: 'That sounds like classic tool fatigue. Do those apps overlap a lot?' },
        { speaker: 'A', text: 'Yeah! Half our team uses one tracker and the other half uses spreadsheets.' },
        { speaker: 'B', text: 'We had the same issue until we streamlined everything into one workspace that integrates with our calendar.' },
        { speaker: 'A', text: 'Did that actually reduce messages?' },
        { speaker: 'B', text: 'Definitely—and we also respect each other’s focus blocks.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về cách tinh gọn công cụ hoặc đặt khung giờ tập trung.', en: 'Speak 2 sentences about streamlining tools or setting focus blocks.' },
      ],
      voicePromptEn: 'Because our apps overlapped, we streamlined everything into one workspace and protected morning focus blocks.',
      voicePromptVi: 'Vì các ứng dụng bị chồng chéo, chúng tôi tinh gọn về một không gian làm việc và bảo vệ giờ tập trung buổi sáng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về quy trình làm việc từ xa hiệu quả!', en: 'Day 5: 60-second talk on your remote workflow!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w129d4-q1',
            question: { vi: 'Người A đang mệt mỏi vì điều gì?', en: 'What is making Speaker A tired?' },
            options: ['Long commute', 'Switching between too many overlapping apps', 'Broken laptop'],
            correctIndex: 1,
            explanation: { vi: 'Chuyển qua lại giữa chat, email và 3 app công việc.', en: 'Switching between chat, email, and three task apps.' },
          },
          {
            id: 'w129d4-q2',
            question: { vi: 'Nhóm của người B đã giải quyết thế nào?', en: 'How did Speaker B’s team solve it?' },
            options: ['Hired more staff', 'Streamlined into one workspace', 'Stopped using calendars'],
            correctIndex: 1,
            explanation: { vi: 'Tinh gọn mọi thứ vào một không gian làm việc tích hợp lịch.', en: 'Streamlined into one workspace integrated with their calendar.' },
          },
          {
            id: 'w129d4-q3',
            question: { vi: 'Nhóm người B còn tôn trọng điều gì của nhau?', en: 'What else do Speaker B’s teammates respect?' },
            options: ['Focus blocks', 'Weekend parties', 'Free lunches'],
            correctIndex: 0,
            explanation: { vi: 'Họ tôn trọng khung giờ tập trung ("focus blocks") của nhau.', en: 'Each other’s focus blocks.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'remote-workflow-monologue',
      title: { vi: 'Bài nói 60 giây: Quy trình làm việc số của tôi', en: '60-Second Talk: My Remote Workflow' },
      subtitle: { vi: 'Tổng hợp hybrid, cloud docs, async và focus block', en: 'Describe your digital workflow smoothly' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây về cách bạn làm việc từ xa và phối hợp với đồng nghiệp.',
        en: 'Describe your remote workflow and team coordination fluently in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ từ vựng Tuần 129 thành một bài chia sẻ chuyên nghiệp về cách làm việc số.',
        en: 'Day 5 combines Week 129 vocabulary into a polished explanation of how you work digitally.',
      },
      vocab: [
        { en: 'stay on the same page', ipa: '/steɪ ɑːn ðə seɪm peɪdʒ/', vi: 'hiểu thống nhất, nắm cùng thông tin', example: 'Shared docs help everyone stay on the same page.', exampleVi: 'Tài liệu dùng chung giúp mọi người nắm cùng một thông tin.' },
      ],
      patterns: [
        {
          en: 'To stay productive remotely, I rely on [cloud folders], [async updates], and [clear stopping times].',
          vi: 'Để giữ năng suất khi làm từ xa, tôi dựa vào [thư mục đám mây], [cập nhật bất đồng bộ] và [giờ nghỉ rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'productive · version history · streamline',
          ipa: '/prəˈdʌk.tɪv · ˈvɝː.ʒən ˈhɪs.tɚ.i · ˈstriːm.laɪn/',
          tip: { vi: 'Giữ nhịp đều và nhấn đúng trọng âm ở các từ ghép.', en: 'Keep an even pace and clear stress in compound terms.' },
          example: 'productive · version history · streamline',
        },
      ],
      audioLines: [
        'Working on a hybrid schedule has completely changed how I organize my day.',
        'I love saving an hour on the commute, and I get my deepest work done during morning focus blocks.',
        'For teamwork, our group keeps everything in one shared cloud folder so updates sync in real time.',
        'Instead of booking endless meetings, we post quick async updates in a daily thread.',
        'At six o’clock, I close my laptop and mute work chat to protect my work-life balance.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và chú ý cách chuyển ý.', en: 'Listen to the model twice and notice the transitions.' },
        { vi: 'Tự thu âm 45–60 giây về cách bạn phối hợp công việc/học tập online.', en: 'Record a 45–60 second talk about your digital workflow.' },
      ],
      voicePromptEn: 'To stay on the same page remotely, we use shared cloud folders, post async updates in threads, and protect morning focus blocks.',
      voicePromptVi: 'Để nắm cùng thông tin khi làm từ xa, tụi mình dùng thư mục đám mây chung, cập nhật bất đồng bộ trong thread và bảo vệ giờ tập trung buổi sáng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Làm việc từ xa!', en: 'Day 6: Speed Drill on Remote Work & Digital Tools!' },
    },
    {
      dayNumber: 6,
      slug: 'week129-speed-drill',
      title: { vi: 'Phản xạ nhanh: Làm việc từ xa & Công cụ số', en: 'Speed Drill: Remote Work & Tools' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên với các tình huống công sở số: lịch hybrid, quyền file, async và cân bằng giờ giấc.',
        en: 'Answer digital workplace questions swiftly and naturally.',
      },
      intro: {
        vi: 'Hãy trả lời như đang trao đổi trực tiếp với đồng nghiệp hoặc nhà tuyển dụng.',
        en: 'Respond as if chatting directly with a coworker or hiring manager.',
      },
      vocab: [
        { en: 'hybrid', ipa: '/ˈhaɪ.brɪd/', vi: 'làm việc kết hợp', example: 'I prefer a hybrid schedule.', exampleVi: 'Tôi thích lịch làm việc kết hợp.' },
      ],
      patterns: [
        {
          en: 'The biggest perk is..., though on the flip side...',
          vi: 'Lợi ích lớn nhất là..., tuy nhiên ngược lại...',
        },
      ],
      pronunciation: [
        {
          sound: 'commute · async · access',
          ipa: '/kəˈmjuːt · ˈeɪ.sɪŋk · ˈæk.ses/',
          tip: { vi: 'Phát âm gọn "async" (ÂY-sinh-k) và "commute" (kờ-MIÚT).', en: 'Keep "async" (AY-sink) and "commute" (kuh-MYOOT) crisp.' },
          example: 'commute · async · edit access',
        },
      ],
      audioLines: [
        'Do you prefer remote or hybrid work? I prefer hybrid—it saves commute time while keeping team connection!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I prefer a hybrid schedule because it saves commute time, and async threads keep our team productive.',
      voicePromptVi: 'Tôi thích lịch hybrid vì tiết kiệm thời gian đi lại, và các luồng bất đồng bộ giúp nhóm làm việc năng suất.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn giao quy trình làm việc nhóm cùng đồng nghiệp!', en: 'Day 7: Role-play onboarding a teammate to your digital tools!' },
      speedDrill: [
        {
          id: 'w129-sd1',
          questionEn: 'What is the biggest perk of working remotely for you?',
          questionVi: 'Lợi ích lớn nhất của việc làm từ xa đối với bạn là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'The biggest perk is skipping the daily commute and having a quiet focus space.',
          hintVi: 'Dùng "The biggest perk is..." + "commute".',
        },
        {
          id: 'w129-sd2',
          questionEn: 'What do you say when you only have view-only access to a doc?',
          questionVi: 'Bạn nói thế nào khi mới chỉ có quyền xem tài liệu?',
          responseSeconds: 5,
          modelAnswerEn: 'Could you grant me edit access so I can update my section in real time?',
          hintVi: 'Dùng "edit access" và "in real time".',
        },
        {
          id: 'w129-sd3',
          questionEn: 'How can a team avoid having too many status meetings?',
          questionVi: 'Làm sao để nhóm tránh phải họp báo cáo tiến độ quá nhiều?',
          responseSeconds: 5,
          modelAnswerEn: 'We can post async updates in a thread and keep our task board updated.',
          hintVi: 'Dùng "async updates" và "thread".',
        },
        {
          id: 'w129-sd4',
          questionEn: 'What happens if two teams use different overlapping tools?',
          questionVi: 'Chuyện gì xảy ra nếu hai nhóm dùng các công cụ chồng chéo nhau?',
          responseSeconds: 5,
          modelAnswerEn: 'It causes confusion, so it is better to streamline everything into one shared workspace.',
          hintVi: 'Dùng "streamline" và "shared workspace".',
        },
        {
          id: 'w129-sd5',
          questionEn: 'How do you protect your work-life balance when working from home?',
          questionVi: 'Bạn bảo vệ cân bằng công việc – cuộc sống thế nào khi làm ở nhà?',
          responseSeconds: 5,
          modelAnswerEn: 'I shut down my laptop at six and mute work notifications in the evening.',
          hintVi: 'Nêu giờ nghỉ rõ ràng hoặc tắt thông báo.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week129-roleplay-remote-onboarding',
      title: { vi: 'Nhập vai: Hướng dẫn đồng nghiệp mới dùng công cụ nhóm', en: 'Role-Play: Onboarding a Teammate to Remote Tools' },
      subtitle: { vi: '8 lượt hội thoại công sở thực tế với Claire', en: '8-turn realistic workplace chat with Claire' },
      goal: {
        vi: 'Giải thích trôi chảy lịch làm việc hybrid, quyền chia sẻ file, cập nhật async và giờ tập trung cho đồng nghiệp mới.',
        en: 'Explain hybrid schedules, file permissions, async updates, and focus blocks clearly.',
      },
      intro: {
        vi: 'Claire vừa gia nhập nhóm làm việc từ xa của bạn. Hãy hướng dẫn cô ấy cách nhóm phối hợp để không bị ngợp nhé.',
        en: 'Claire just joined your remote-friendly team. Walk her through your tools and habits so she feels right at home.',
      },
      vocab: [
        { en: 'onboarding', ipa: '/ˈɑːn.bɔːr.dɪŋ/', vi: 'hướng dẫn nhân sự mới hòa nhập', example: 'Welcome to the team—let us do a quick tool onboarding.', exampleVi: 'Chào mừng vào nhóm—mình hướng dẫn nhanh bộ công cụ nhé.' },
      ],
      patterns: [
        {
          en: 'To keep things simple, we use [one shared folder] for files and [threads] for daily updates.',
          vi: 'Để đơn giản, tụi mình dùng [một thư mục chung] cho tài liệu và [thread] để cập nhật hằng ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'hybrid · edit access · version history',
          ipa: '/ˈhaɪ.brɪd · ˈed.ɪt ˈæk.ses · ˈvɝː.ʒən ˈhɪs.tɚ.i/',
          tip: { vi: 'Phát âm rõ ràng, chậm vừa phải như đang hướng dẫn đồng nghiệp thật.', en: 'Speak clearly and steadily as if mentoring a real coworker.' },
          example: 'hybrid · edit access · async',
        },
      ],
      audioLines: [
        'Welcome to the team! Let me share how our hybrid workflow and shared folders are set up.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Claire và tự chấm điểm.', en: 'Complete the 8-turn role-play with Claire and self-rate.' },
      ],
      voicePromptEn: 'We work on a hybrid schedule, store files in one shared cloud folder, and post async updates in daily threads.',
      voicePromptVi: 'Tụi mình làm lịch hybrid, lưu file trong một thư mục đám mây chung và đăng cập nhật bất đồng bộ trong thread hằng ngày.',
      nextDayTeaser: { vi: 'Tuần 130: Trí tuệ nhân tạo & Tự động hóa quanh ta!', en: 'Week 130: AI & Automation in Daily Life!' },
      rolePlay: {
        scenario: { vi: 'Hướng dẫn đồng nghiệp mới Claire làm quen với lịch hybrid và các công cụ số của nhóm.', en: 'Helping new teammate Claire get set up with your team’s hybrid schedule and digital tools.' },
        partnerName: 'Claire',
        learnerRole: 'Chính bạn (Teammate)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for hopping on to help me get set up. How does the team’s hybrid schedule work?', vi: 'Chào bạn! Cảm ơn đã hỗ trợ mình làm quen nhé. Lịch hybrid của nhóm mình hoạt động thế nào vậy?' },
          { speaker: 'learner', en: 'Welcome! We come into the office two days a week and work remotely the rest, which saves a lot of commute time.', vi: 'Chào mừng bạn! Tụi mình lên văn phòng hai ngày mỗi tuần và làm từ xa các ngày còn lại, tiết kiệm nhiều thời gian đi lại lắm.', hint: { vi: 'Giải thích lịch "hybrid" và nhắc "commute".', en: 'Explain the hybrid schedule and mention commute.' } },
          { speaker: 'partner', en: 'Nice! I opened the shared folder, but I think I only have view-only access right now.', vi: 'Tuyệt quá! Mình mở thư mục chia sẻ rồi, nhưng hình như hiện tại mình mới chỉ có quyền xem thôi.' },
          { speaker: 'learner', en: 'No problem, I will grant you edit access right now so we can collaborate in real time, and version history keeps everything safe.', vi: 'Không sao, mình cấp quyền chỉnh sửa ngay để tụi mình làm theo thời gian thực nhé, có lịch sử phiên bản nên rất an toàn.', hint: { vi: 'Dùng "edit access", "in real time" và "version history".', en: 'Use "edit access", "in real time", and "version history".' } },
          { speaker: 'partner', en: 'Got it. Do we have daily status meetings, or how do you share updates?', vi: 'Hiểu rồi. Nhóm mình có họp báo cáo hằng ngày không hay chia sẻ tiến độ kiểu nào?' },
          { speaker: 'learner', en: 'We streamline updates by posting async check-ins in a daily thread and updating cards on our task board.', vi: 'Tụi mình tinh gọn bằng cách đăng cập nhật bất đồng bộ trong thread hằng ngày và cập nhật thẻ trên bảng việc.', hint: { vi: 'Dùng "streamline", "async" và "thread".', en: 'Use "streamline", "async", and "thread".' } },
          { speaker: 'partner', en: 'Love that! Any tips for not burning out while working from home?', vi: 'Thích thật! Bạn có mẹo gì để không bị kiệt sức khi làm tại nhà không?' },
          { speaker: 'learner', en: 'Set morning focus blocks when you do not want pings, and shut down your laptop at six to protect your work-life balance.', vi: 'Hãy đặt khung giờ tập trung buổi sáng để tránh bị nhắn, và tắt máy lúc 6 giờ để giữ cân bằng công việc – cuộc sống.', hint: { vi: 'Nhắc "focus blocks" và "work-life balance".', en: 'Mention focus blocks and work-life balance.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w129-c1', label: { vi: 'Dùng chuẩn thuật ngữ công sở số (hybrid, edit access, async, focus block)', en: 'Accurate digital-workplace vocabulary' }, description: { vi: 'Dùng tự nhiên ít nhất 4 cụm của tuần.', en: 'Used at least 4 target phrases naturally.' }, maxPoints: 5 },
        { id: 'w129-c2', label: { vi: 'Hướng dẫn rõ ràng, thân thiện và có cấu trúc', en: 'Clear, helpful guidance' }, description: { vi: 'Giải thích mạch lạc cách dùng file, giao tiếp và giữ cân bằng.', en: 'Explained files, updates, and boundaries clearly.' }, maxPoints: 5 },
        { id: 'w129-c3', label: { vi: 'Phát âm chuẩn hybrid, commute, streamline', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm chuẩn và ngắt nghỉ tự nhiên.', en: 'Accurate stress and natural phrasing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_130 = buildWeekLessons({
  weekNumber: 130,
  level: 'Level A2→B1',
  weekTitleVi: 'Trí tuệ nhân tạo & Tự động hóa quanh ta',
  weekTitleEn: 'AI & Automation in Daily Life',
  days: [
    {
      dayNumber: 1,
      slug: 'everyday-ai-tools-and-prompts',
      title: { vi: 'Công cụ AI hằng ngày & Cách viết câu lệnh (Prompt)', en: 'Everyday AI Tools & Writing Clear Prompts' },
      subtitle: { vi: 'artificial intelligence, prompt, summarize, draft, automate', en: 'Talk about how you use AI assistants practically' },
      goal: {
        vi: 'Mô tả được các tác vụ bạn dùng AI hỗ trợ (tóm tắt, nháp email, lên ý tưởng) và cách đặt câu lệnh rõ ràng.',
        en: 'Describe how you use AI for summarizing, drafting, and brainstorming with clear prompts.',
      },
      intro: {
        vi: 'AI không còn là chuyện tương lai mà đang ở ngay trong điện thoại và công việc mỗi ngày. Tuần 130 giúp bạn nói tự tin về AI và tự động hóa ở trình độ B1.',
        en: 'AI is already part of everyday life and work. Week 130 helps you discuss AI tools, prompts, and automation clearly at B1 level.',
      },
      vocab: [
        { en: 'prompt', ipa: '/prɑːmpt/', vi: 'câu lệnh / yêu cầu nhập cho AI', example: 'A specific prompt gives you much better results.', exampleVi: 'Một câu lệnh cụ thể sẽ cho bạn kết quả tốt hơn nhiều.' },
        { en: 'summarize', ipa: '/ˈsʌm.ə.raɪz/', vi: 'tóm tắt', example: 'I asked the AI assistant to summarize this long article.', exampleVi: 'Tôi nhờ trợ lý AI tóm tắt bài báo dài này.' },
        { en: 'draft', ipa: '/dræft/', vi: 'soạn bản nháp', example: 'AI can draft a polite email in seconds, then I edit it.', exampleVi: 'AI có thể soạn nháp một email lịch sự trong vài giây, rồi tôi sửa lại.' },
        { en: 'automate', ipa: '/ˈɔː.t̬ə.meɪt/', vi: 'tự động hóa', example: 'We automate weekly invoices so nobody enters them by hand.', exampleVi: 'Chúng tôi tự động hóa hóa đơn tuần để không ai phải nhập tay.' },
        { en: 'save time', ipa: '/seɪv taɪm/', vi: 'tiết kiệm thời gian', example: 'Using templates and AI saves me an hour every day.', exampleVi: 'Dùng mẫu sẵn và AI giúp tôi tiết kiệm một tiếng mỗi ngày.' },
      ],
      patterns: [
        {
          en: 'I mainly use AI to [summarize long notes] and [draft quick replies].',
          vi: 'Tôi chủ yếu dùng AI để [tóm tắt ghi chú dài] và [soạn nháp phản hồi nhanh].',
        },
        {
          en: 'The trick is to [give a clear prompt] with [the tone and format you want].',
          vi: 'Bí quyết là [đưa câu lệnh rõ ràng] kèm [giọng văn và định dạng bạn muốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'automate /ˈɔː.t̬ə.meɪt/ · summarize /ˈsʌm.ə.raɪz/',
          ipa: '/ˈɔː.t̬ə.meɪt · ˈsʌm.ə.raɪz/',
          tip: { vi: 'Nhấn âm đầu ở cả hai từ: AW-tuh-mayt và SÁM-ơ-raiz.', en: 'Stress the first syllable in both AW-tuh-mayt and SUM-uh-raiz.' },
          example: 'automate · summarize · prompt',
        },
      ],
      audioLines: [
        'I use AI tools almost every day, mostly as a helpful assistant rather than a replacement.',
        'For example, when I receive a ten-page report, I ask it to summarize the three main takeaways.',
        'It also helps me draft polite emails when I am tired or stuck on wording.',
        'The trick is writing a clear prompt that explains your audience and desired tone.',
        'At work, we also automate repetitive tasks like sorting receipts and sending reminders.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý động từ "summarize", "draft", "automate".', en: 'Listen to the 5 lines, noting "summarize", "draft", and "automate".' },
        { vi: 'Nói 3 câu về cách bạn dùng AI hoặc tự động hóa để tiết kiệm thời gian.', en: 'Speak 3 sentences about how you use AI or automation to save time.' },
      ],
      voicePromptEn: 'I mainly use AI to summarize long notes and draft emails, and the trick is giving a specific prompt with the tone I want.',
      voicePromptVi: 'Tôi chủ yếu dùng AI để tóm tắt ghi chú dài và soạn nháp email, và bí quyết là đưa câu lệnh cụ thể kèm giọng văn mong muốn.',
      nextDayTeaser: { vi: 'Ngày 2: Tự động hóa việc nhà & Lịch trình thông minh!', en: 'Day 2: Smart home routines & everyday automation!' },
    },
    {
      dayNumber: 2,
      slug: 'smart-home-and-daily-automation',
      title: { vi: 'Nhà thông minh & Tự động hóa sinh hoạt', en: 'Smart Home & Daily Automation' },
      subtitle: { vi: 'smart speaker, voice command, schedule, sensor, hands-free', en: 'Talk about automated routines at home and on your phone' },
      goal: {
        vi: 'Nghe hiểu cách mọi người dùng thiết bị thông minh và quy tắc tự động trong sinh hoạt.',
        en: 'Understand conversations about smart devices and automated daily routines.',
      },
      intro: {
        vi: 'Từ bật đèn theo giờ, hẹn giờ điều hòa đến đặt lời nhắc bằng giọng nói—tự động hóa giúp việc vặt nhẹ nhàng hơn nhiều.',
        en: 'From scheduled lights to voice reminders, small automations take the friction out of daily chores.',
      },
      vocab: [
        { en: 'voice command', ipa: '/vɔɪs kəˈmænd/', vi: 'lệnh bằng giọng nói', example: 'I set kitchen timers using a quick voice command.', exampleVi: 'Tôi đặt hẹn giờ bếp bằng một câu lệnh giọng nói nhanh.' },
        { en: 'hands-free', ipa: '/ˌhændzˈfriː/', vi: 'rảnh tay (không cần chạm)', example: 'Voice assistants are super useful when you are driving hands-free.', exampleVi: 'Trợ lý giọng nói cực hữu ích khi bạn lái xe rảnh tay.' },
        { en: 'sensor', ipa: '/ˈsen.sɚ/', vi: 'cảm biến', example: 'The hallway light turns on automatically with a motion sensor.', exampleVi: 'Đèn hành lang tự bật nhờ cảm biến chuyển động.' },
        { en: 'routine', ipa: '/ruːˈtiːn/', vi: 'chuỗi thao tác tự động', example: 'My morning routine turns on the coffee maker at seven.', exampleVi: 'Chuỗi tự động buổi sáng bật máy pha cà phê lúc 7 giờ.' },
      ],
      patterns: [
        {
          en: 'I set up an automation so that [the lights turn off automatically] when [I leave home].',
          vi: 'Tôi cài tự động hóa để [đèn tự tắt] khi [tôi rời khỏi nhà].',
        },
        {
          en: 'It is especially convenient when [my hands are full in the kitchen].',
          vi: 'Nó đặc biệt tiện khi [tay tôi đang bận trong bếp].',
        },
      ],
      pronunciation: [
        {
          sound: 'sensor /ˈsen.sɚ/ · command /kəˈmænd/',
          ipa: '/ˈsen.sɚ · kəˈmænd/',
          tip: { vi: '"sensor" nhấn âm 1 SÉN-sờ; "command" nhấn âm 2 kờ-MÉND.', en: 'Stress SEN-ser on syllable 1 and kuh-MAND on syllable 2.' },
          example: 'motion sensor · voice command · hands-free',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you just turn off the living room lamp without touching a switch?' },
        { speaker: 'B', text: 'Yep! I connected a smart plug and set a voice command on my speaker.' },
        { speaker: 'A', text: 'Cool! Do you use automation for anything else at home?' },
        { speaker: 'B', text: 'I have a bedtime routine that dims the lights at ten, and a motion sensor in the hallway.' },
        { speaker: 'A', text: 'Does it ever misunderstand your voice?' },
        { speaker: 'B', text: 'Sometimes, yeah—but overall it is super handy when I am cooking hands-free.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về một tính năng tự động bạn thích hoặc muốn thử.', en: 'Speak 2 sentences about an automation feature you use or want to try.' },
      ],
      voicePromptEn: 'I set up an automation so the hallway light turns on with a motion sensor, and I use voice commands when cooking hands-free.',
      voicePromptVi: 'Tôi cài tự động để đèn hành lang bật bằng cảm biến chuyển động, và dùng lệnh giọng nói khi nấu ăn rảnh tay.',
      nextDayTeaser: { vi: 'Ngày 3: Giới hạn của AI—Ảo giác (hallucination) & Kiểm tra lại!', en: 'Day 3: AI limits—hallucinations & double-checking!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w130d2-q1',
            question: { vi: 'Người B tắt đèn phòng khách bằng cách nào?', en: 'How did Speaker B turn off the living room lamp?' },
            options: ['Walked to the wall switch', 'Used a voice command on a smart plug', 'Unplugged the TV'],
            correctIndex: 1,
            explanation: { vi: 'Dùng ổ cắm thông minh kết nối lệnh giọng nói.', en: 'A smart plug with a voice command.' },
          },
          {
            id: 'w130d2-q2',
            question: { vi: 'Chuỗi tự động lúc 10 giờ tối làm gì?', en: 'What does the 10 p.m. bedtime routine do?' },
            options: ['Dims the lights', 'Locks the fridge', 'Plays loud music'],
            correctIndex: 0,
            explanation: { vi: 'Làm mờ đèn ("dims the lights") lúc 10 giờ tối.', en: 'It dims the lights at ten.' },
          },
          {
            id: 'w130d2-q3',
            question: { vi: 'Khi nào trợ lý giọng nói tiện nhất với người B?', en: 'When does Speaker B find it handiest?' },
            options: ['When sleeping', 'When cooking hands-free', 'At the movie theater'],
            correctIndex: 1,
            explanation: { vi: 'Khi đang nấu ăn rảnh tay ("cooking hands-free").', en: 'When cooking hands-free.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'ai-limitations-and-double-checking',
      title: { vi: 'Giới hạn của AI: Kiểm chứng thông tin & Thiên kiến', en: 'AI Limits: Double-Checking & Accuracy' },
      subtitle: { vi: 'accurate, double-check, hallucinate, bias, reliable', en: 'Discuss why human judgment still matters' },
      goal: {
        vi: 'Nghe hiểu lý do không nên tin tuyệt đối vào kết quả AI và cách kiểm tra chéo thông tin.',
        en: 'Understand why AI outputs need human review and how to verify facts.',
      },
      intro: {
        vi: 'AI viết rất mượt nhưng đôi khi vẫn bịa số liệu hoặc thông tin sai ("hallucinate"). Ở mức B1, bạn cần biết nói về việc kiểm chứng lại.',
        en: 'AI sounds confident even when it invents wrong facts. At B1 level, you will learn to talk about reviewing and verifying AI outputs.',
      },
      vocab: [
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần nữa', example: 'Always double-check dates and statistics that AI gives you.', exampleVi: 'Luôn kiểm tra lại ngày tháng và số liệu mà AI đưa cho bạn.' },
        { en: 'accurate', ipa: '/ˈæk.jɚ.ət/', vi: 'chính xác', example: 'The summary sounded great, but two numbers were not accurate.', exampleVi: 'Bản tóm tắt nghe rất ổn, nhưng hai con số lại không chính xác.' },
        { en: 'make things up', ipa: '/meɪk θɪŋz ʌp/', vi: 'bịa ra, tự tạo thông tin không có thật', example: 'Sometimes chatbots make things up when they lack real data.', exampleVi: 'Đôi khi chatbot tự bịa thông tin khi thiếu dữ liệu thật.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy', example: 'Check reliable original sources before sharing a quote.', exampleVi: 'Hãy kiểm tra nguồn gốc đáng tin cậy trước khi chia sẻ trích dẫn.' },
      ],
      patterns: [
        {
          en: 'Even though [the answer sounds confident], you still need to [double-check the facts].',
          vi: 'Mặc dù [câu trả lời nghe rất tự tin], bạn vẫn cần [kiểm tra lại sự thật].',
        },
        {
          en: 'I treat AI as [a starting point], not [the final authority].',
          vi: 'Tôi xem AI là [điểm khởi đầu], chứ không phải [chân lý cuối cùng].',
        },
      ],
      pronunciation: [
        {
          sound: 'accurate /ˈæk.jɚ.ət/ · reliable /rɪˈlaɪ.ə.bəl/',
          ipa: '/ˈæk.jɚ.ət · rɪˈlaɪ.ə.bəl/',
          tip: { vi: '"accurate" đọc là ÁK-kyơ-rợt (3 âm tiết); "reliable" nhấn âm 2 ri-LAI-ơ-bồu.', en: 'Say AK-yuh-ruht (3 syllables) and re-LIE-uh-buhl.' },
          example: 'accurate · reliable · double-check',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I asked an AI chatbot to write a short bio for our guest speaker, and it sounded super polished.' },
        { speaker: 'B', text: 'Nice! Did you double-check the career details before sending it to print?' },
        { speaker: 'A', text: 'Oh, wait—I assumed it pulled them from her website.' },
        { speaker: 'B', text: 'Be careful! AI tools sometimes make things up when they are unsure, even if they sound confident.' },
        { speaker: 'A', text: 'Good catch. Let me verify her job title on a reliable source right now.' },
        { speaker: 'B', text: 'Smart move. Treat AI as a fast starting point, not the final word.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về lý do bạn luôn kiểm tra lại thông tin từ AI.', en: 'Speak 2 sentences about why you double-check AI outputs.' },
      ],
      voicePromptEn: 'Even though AI answers sound confident, I treat them as a starting point and always double-check facts on reliable sources.',
      voicePromptVi: 'Mặc dù câu trả lời của AI nghe rất tự tin, tôi xem đó là điểm khởi đầu và luôn kiểm tra lại trên nguồn đáng tin cậy.',
      nextDayTeaser: { vi: 'Ngày 4: Tác động của tự động hóa tới việc làm & Kỹ năng cần thiết!', en: 'Day 4: How automation affects jobs & human skills!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w130d3-q1',
            question: { vi: 'Người A đã nhờ AI viết gì?', en: 'What did Speaker A ask AI to write?' },
            options: ['A job contract', 'A guest speaker bio', 'A product review'],
            correctIndex: 1,
            explanation: { vi: 'Viết tiểu sử ngắn ("short bio") cho diễn giả khách mời.', en: 'A short bio for a guest speaker.' },
          },
          {
            id: 'w130d3-q2',
            question: { vi: 'Người B nhắc nhở rủi ro gì?', en: 'What risk does Speaker B warn about?' },
            options: ['AI sometimes makes things up', 'AI deletes files', 'AI charges extra fees'],
            correctIndex: 0,
            explanation: { vi: 'AI đôi khi tự bịa thông tin dù nghe rất tự tin.', en: 'AI tools sometimes make things up.' },
          },
          {
            id: 'w130d3-q3',
            question: { vi: 'Người B khuyên nên xem AI là gì?', en: 'How should you treat AI according to Speaker B?' },
            options: ['The final authority', 'A fast starting point', 'A replacement for editors'],
            correctIndex: 1,
            explanation: { vi: 'Xem AI là điểm khởi đầu nhanh ("a fast starting point").', en: 'As a fast starting point.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'automation-and-future-skills',
      title: { vi: 'Tự động hóa, Việc làm & Kỹ năng con người', en: 'Automation, Jobs & Human Skills' },
      subtitle: { vi: 'repetitive, replace, adapt, critical thinking, creativity', en: 'Share balanced opinions on AI in the workplace' },
      goal: {
        vi: 'Nghe hiểu và nêu được quan điểm cân bằng về tác động của tự động hóa đến công việc.',
        en: 'Understand and share balanced opinions on how automation changes work.',
      },
      intro: {
        vi: 'Nhiều người lo AI sẽ lấy mất việc, nhưng nhiều công việc lại đang thay đổi theo hướng con người làm phần sáng tạo và giao tiếp còn máy làm phần lặp lại.',
        en: 'People often worry about job loss, yet many roles are shifting toward human creativity while software handles repetitive tasks.',
      },
      vocab: [
        { en: 'repetitive', ipa: '/rɪˈpet̬.ə.tɪv/', vi: 'lặp đi lặp lại', example: 'Software is great at handling repetitive data entry.', exampleVi: 'Phần mềm rất giỏi xử lý việc nhập liệu lặp đi lặp lại.' },
        { en: 'adapt', ipa: '/əˈdæpt/', vi: 'thích nghi', example: 'Workers who adapt to new tools stay in high demand.', exampleVi: 'Người lao động biết thích nghi với công cụ mới luôn được săn đón.' },
        { en: 'critical thinking', ipa: '/ˈkrɪt̬.ɪ.kəl ˈθɪŋ.kɪŋ/', vi: 'tư duy phản biện', example: 'Critical thinking helps you spot flawed arguments.', exampleVi: 'Tư duy phản biện giúp bạn nhận ra lập luận thiếu chặt chẽ.' },
        { en: 'empathy', ipa: '/ˈem.pə.θi/', vi: 'sự thấu cảm', example: 'Customer care still relies heavily on human empathy.', exampleVi: 'Chăm sóc khách hàng vẫn dựa nhiều vào sự thấu cảm của con người.' },
      ],
      patterns: [
        {
          en: 'Rather than [replacing everyone], automation will likely [change how we work].',
          vi: 'Thay vì [thay thế tất cả mọi người], tự động hóa có khả năng sẽ [thay đổi cách chúng ta làm việc].',
        },
        {
          en: 'Skills like [critical thinking and empathy] are hard for machines to copy.',
          vi: 'Những kỹ năng như [tư duy phản biện và thấu cảm] rất khó để máy móc sao chép.',
        },
      ],
      pronunciation: [
        {
          sound: 'repetitive /rɪˈpet̬.ə.tɪv/ · empathy /ˈem.pə.θi/',
          ipa: '/rɪˈpet̬.ə.tɪv · ˈem.pə.θi/',
          tip: { vi: '"repetitive" nhấn âm 2 ri-PÉ-tơ-tìv; "empathy" nhấn âm 1 ÉM-pơ-thi.', en: 'Stress re-PE-tuh-tiv on syllable 2 and EM-puh-thee on syllable 1.' },
          example: 'repetitive · adapt · empathy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you worried that AI and automation might replace jobs in your field?' },
        { speaker: 'B', text: 'A little, honestly—especially for entry-level repetitive tasks.' },
        { speaker: 'A', text: 'So what do you think will matter most over the next five years?' },
        { speaker: 'B', text: 'Rather than competing with software, we need to adapt and learn how to guide these tools.' },
        { speaker: 'A', text: 'What human skills do you think stay irreplaceable?' },
        { speaker: 'B', text: 'Critical thinking, creativity, and real empathy when working with clients.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về kỹ năng con người khó bị thay thế bởi AI.', en: 'Speak 2 sentences about human skills that are hard to automate.' },
      ],
      voicePromptEn: 'Rather than replacing everyone, automation handles repetitive tasks while human empathy and critical thinking stay essential.',
      voicePromptVi: 'Thay vì thay thế tất cả, tự động hóa xử lý việc lặp lại còn sự thấu cảm và tư duy phản biện của con người vẫn thiết yếu.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về AI trong cuộc sống của bạn!', en: 'Day 5: 60-second talk on AI in your daily life!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w130d4-q1',
            question: { vi: 'Loại công việc nào dễ bị tự động hóa nhất theo người B?', en: 'Which tasks are most likely to be automated?' },
            options: ['Client negotiations', 'Repetitive entry-level tasks', 'Creative strategy'],
            correctIndex: 1,
            explanation: { vi: 'Các tác vụ lặp đi lặp lại ("repetitive tasks").', en: 'Entry-level repetitive tasks.' },
          },
          {
            id: 'w130d4-q2',
            question: { vi: 'Người lao động cần làm gì trong 5 năm tới?', en: 'What should workers do over the next five years?' },
            options: ['Avoid all technology', 'Adapt and learn to guide AI tools', 'Quit office work'],
            correctIndex: 1,
            explanation: { vi: 'Thích nghi và học cách điều hướng công cụ mới.', en: 'Adapt and learn how to guide these tools.' },
          },
          {
            id: 'w130d4-q3',
            question: { vi: 'Kỹ năng nào được nhắc là khó thay thế?', en: 'Which human skills are mentioned as irreplaceable?' },
            options: ['Fast typing', 'Critical thinking, creativity & empathy', 'Memorizing phone numbers'],
            correctIndex: 1,
            explanation: { vi: 'Tư duy phản biện, sáng tạo và thấu cảm.', en: 'Critical thinking, creativity, and empathy.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'ai-in-daily-life-monologue',
      title: { vi: 'Bài nói 60 giây: AI & Tự động hóa quanh tôi', en: '60-Second Talk: AI Around Me' },
      subtitle: { vi: 'Tổng hợp prompt, summarize, double-check và kỹ năng tương lai', en: 'Combine Week 130 ideas into a balanced talk' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây về cách bạn dùng AI, lưu ý kiểm chứng và góc nhìn tương lai.',
        en: 'Deliver a balanced 45–60 second talk on how you use AI, verify accuracy, and adapt.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn nói một mạch trôi chảy cả lợi ích thực tế lẫn thái độ tỉnh táo khi dùng AI.',
        en: 'Day 5 helps you combine practical AI benefits with healthy skepticism in one smooth monologue.',
      },
      vocab: [
        { en: 'in the long run', ipa: '/ɪn ðə lɔːŋ rʌn/', vi: 'về lâu dài', example: 'In the long run, learning to use AI well saves hours.', exampleVi: 'Về lâu dài, học cách dùng AI tốt giúp tiết kiệm hàng giờ.' },
      ],
      patterns: [
        {
          en: 'I use AI to [save time on routine work], while keeping in mind that [I must double-check facts].',
          vi: 'Tôi dùng AI để [tiết kiệm thời gian việc quen], đồng thời luôn nhớ rằng [phải kiểm tra lại sự thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'summarize · accurate · critical thinking',
          ipa: '/ˈsʌm.ə.raɪz · ˈæk.jɚ.ət · ˈkrɪt̬.ɪ.kəl ˈθɪŋ.kɪŋ/',
          tip: { vi: 'Giữ rõ âm cuối và chuyển ý mượt với "However", "In addition".', en: 'Keep word endings crisp and connect ideas with "However" and "In addition".' },
          example: 'summarize · accurate · critical thinking',
        },
      ],
      audioLines: [
        'AI and automation have quietly become part of my daily routine.',
        'At work, I use AI tools to summarize long articles and draft initial emails, which saves me a lot of time.',
        'At home, simple voice commands and scheduled routines help me manage small chores hands-free.',
        'However, I treat AI as a starting point and always double-check numbers on reliable sources.',
        'In the long run, adapting to new tools while strengthening critical thinking is the smartest way forward.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và để ý các từ nối ý.', en: 'Listen to the model twice and note the transition phrases.' },
        { vi: 'Tự nói 45–60 giây về trải nghiệm dùng AI của bạn.', en: 'Record a 45–60 second unscripted talk on AI in your life.' },
      ],
      voicePromptEn: 'I use AI to summarize articles and draft emails, but I always double-check facts and focus on critical thinking.',
      voicePromptVi: 'Tôi dùng AI để tóm tắt bài viết và soạn nháp email, nhưng luôn kiểm tra lại sự thật và rèn tư duy phản biện.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về AI & Tự động hóa!', en: 'Day 6: Speed Drill on AI & Automation!' },
    },
    {
      dayNumber: 6,
      slug: 'week130-speed-drill',
      title: { vi: 'Phản xạ nhanh: AI & Tự động hóa', en: 'Speed Drill: AI & Automation' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi trả lời về prompt, giới hạn của AI và kỹ năng con người.',
        en: 'Answer questions on prompts, AI limits, and future skills swiftly.',
      },
      intro: {
        vi: 'Nói rõ ràng, tự tin, dùng ít nhất 1 từ khóa của Tuần 130 trong mỗi câu.',
        en: 'Speak clearly and include at least one Week 130 keyword in every answer.',
      },
      vocab: [
        { en: 'prompt', ipa: '/prɑːmpt/', vi: 'câu lệnh cho AI', example: 'A clear prompt gives better output.', exampleVi: 'Câu lệnh rõ cho ra kết quả tốt hơn.' },
      ],
      patterns: [
        {
          en: 'I use it to [verb], though I always [double-check]...',
          vi: 'Tôi dùng nó để [làm gì], dù tôi luôn [kiểm tra lại]...',
        },
      ],
      pronunciation: [
        {
          sound: 'automate · reliable · repetitive',
          ipa: '/ˈɔː.t̬ə.meɪt · rɪˈlaɪ.ə.bəl · rɪˈpet̬.ə.tɪv/',
          tip: { vi: 'Nhấn đúng trọng âm khi nói tốc độ nhanh.', en: 'Maintain accurate word stress at fast speed.' },
          example: 'automate · reliable · repetitive',
        },
      ],
      audioLines: [
        'How do you get better answers from AI? Give a specific prompt with context and desired tone!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'A specific prompt gives much better results, though I still double-check important numbers on reliable sources.',
      voicePromptVi: 'Câu lệnh cụ thể cho kết quả tốt hơn nhiều, dù tôi vẫn kiểm tra lại các con số quan trọng trên nguồn đáng tin cậy.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thảo luận cùng bạn về việc dùng AI ở chỗ làm!', en: 'Day 7: Role-play discussing AI tools at work!' },
      speedDrill: [
        {
          id: 'w130-sd1',
          questionEn: 'What task do you use AI for most often?',
          questionVi: 'Bạn hay dùng AI cho công việc gì nhất?',
          responseSeconds: 5,
          modelAnswerEn: 'I mostly use it to summarize long articles and draft quick emails.',
          hintVi: 'Dùng "summarize" hoặc "draft".',
        },
        {
          id: 'w130-sd2',
          questionEn: 'How do you write a better AI prompt?',
          questionVi: 'Làm sao để viết câu lệnh AI tốt hơn?',
          responseSeconds: 5,
          modelAnswerEn: 'Be specific about your goal, audience, and the tone you want.',
          hintVi: 'Nhắc "specific", "audience" hoặc "tone".',
        },
        {
          id: 'w130-sd3',
          questionEn: 'Why shouldn’t you copy AI answers without checking?',
          questionVi: 'Tại sao không nên sao chép câu trả lời của AI mà không kiểm tra?',
          responseSeconds: 5,
          modelAnswerEn: 'Because AI can make things up, so you must double-check facts on reliable sources.',
          hintVi: 'Dùng "make things up" và "double-check".',
        },
        {
          id: 'w130-sd4',
          questionEn: 'What is one simple thing you can automate at home?',
          questionVi: 'Một việc đơn giản bạn có thể tự động hóa ở nhà là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I can schedule lights to turn off automatically or set timers with voice commands.',
          hintVi: 'Dùng "voice commands" hoặc "automatically".',
        },
        {
          id: 'w130-sd5',
          questionEn: 'Which human skills stay important in an AI world?',
          questionVi: 'Kỹ năng nào của con người vẫn quan trọng trong thời đại AI?',
          responseSeconds: 5,
          modelAnswerEn: 'Critical thinking, creativity, and empathy remain essential.',
          hintVi: 'Nêu "critical thinking" và "empathy".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week130-roleplay-ai-at-work',
      title: { vi: 'Nhập vai: Thảo luận dùng AI hiệu quả ở công ty', en: 'Role-Play: Discussing AI Tools at Work' },
      subtitle: { vi: '8 lượt hội thoại cùng quản lý hoặc đồng nghiệp Noah', en: '8-turn workplace conversation with Noah' },
      goal: {
        vi: 'Trao đổi cân bằng về cách ứng dụng AI để tiết kiệm thời gian nhưng vẫn đảm bảo độ chính xác và dấu ấn con người.',
        en: 'Discuss using AI to save time while maintaining accuracy and human judgment.',
      },
      intro: {
        vi: 'Đồng nghiệp Noah đang tò mò xem bạn dùng AI vào việc gì và có ngại rủi ro sai sót không. Hãy chia sẻ góc nhìn B1 thực tế của bạn nhé.',
        en: 'Your teammate Noah is curious how you use AI at work and whether you worry about mistakes. Share your practical perspective.',
      },
      vocab: [
        { en: 'workflow', ipa: '/ˈwɝːk.floʊ/', vi: 'quy trình làm việc', example: 'AI fits smoothly into my morning workflow.', exampleVi: 'AI hòa hợp mượt mà vào quy trình làm việc buổi sáng của tôi.' },
      ],
      patterns: [
        {
          en: 'I let AI handle [the first draft], and then I [review the facts and add my own voice].',
          vi: 'Tôi để AI xử lý [bản nháp đầu], rồi tôi [kiểm tra lại thông tin và thêm giọng văn của mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'automate · summarize · accurate',
          ipa: '/ˈɔː.t̬ə.meɪt · ˈsʌm.ə.raɪz · ˈæk.jɚ.ət/',
          tip: { vi: 'Giữ nhịp nói tự nhiên, nhấn vào từ khóa chính.', en: 'Keep a natural pace and emphasize key terms.' },
          example: 'automate · summarize · accurate',
        },
      ],
      audioLines: [
        'I let AI handle the first draft, then I double-check the facts and add my own voice.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Noah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'AI helps me summarize notes and automate repetitive work, but human critical thinking is still essential for accuracy.',
      voicePromptVi: 'AI giúp tôi tóm tắt ghi chú và tự động hóa việc lặp lại, nhưng tư duy phản biện của con người vẫn thiết yếu để đảm bảo chính xác.',
      nextDayTeaser: { vi: 'Tuần 131: Tin giả, Kiểm chứng & Đọc tin tức!', en: 'Week 131: Media Literacy & Fact-Checking News!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện với đồng nghiệp Noah về cách dùng AI hợp lý trong công việc hằng ngày.', en: 'Chatting with coworker Noah about using AI effectively and responsibly at work.' },
        partnerName: 'Noah',
        learnerRole: 'Chính bạn (Coworker)',
        lines: [
          { speaker: 'partner', en: 'Hey! I heard you use AI tools a lot for work. What do they actually help you with?', vi: 'Này! Nghe nói bạn hay dùng công cụ AI cho công việc lắm. Nó thực sự giúp bạn làm gì thế?' },
          { speaker: 'learner', en: 'Mostly to save time—I use it to summarize long reports and draft polite emails when I am busy.', vi: 'Chủ yếu để tiết kiệm thời gian—mình dùng để tóm tắt báo cáo dài và soạn nháp email lịch sự lúc bận.', hint: { vi: 'Dùng "save time", "summarize" và "draft".', en: 'Use "save time", "summarize", and "draft".' } },
          { speaker: 'partner', en: 'Every time I try it, the answers feel super generic. What am I doing wrong?', vi: 'Mỗi lần mình thử, câu trả lời cứ chung chung kiểu gì ấy. Mình làm sai chỗ nào nhỉ?' },
          { speaker: 'learner', en: 'The trick is writing a specific prompt—tell it your audience, format, and the exact tone you want.', vi: 'Bí quyết là viết câu lệnh cụ thể—nói rõ đối tượng đọc, định dạng và giọng văn bạn muốn.', hint: { vi: 'Giải thích cách viết "specific prompt".', en: 'Explain writing a specific prompt.' } },
          { speaker: 'partner', en: 'Aha, that makes sense. Do you ever worry about it giving wrong information?', vi: 'À, hợp lý đấy. Bạn có bao giờ lo nó đưa thông tin sai không?' },
          { speaker: 'learner', en: 'Definitely! AI can make things up, so I treat it as a starting point and always double-check numbers on reliable sources.', vi: 'Có chứ! AI có thể tự bịa đấy, nên mình xem nó là điểm khởi đầu và luôn kiểm tra lại số liệu trên nguồn uy tín.', hint: { vi: 'Dùng "make things up", "double-check" và "reliable".', en: 'Use "make things up", "double-check", and "reliable".' } },
          { speaker: 'partner', en: 'Smart. Do you think automation will replace most of our roles someday?', vi: 'Khôn ngoan đấy. Bạn có nghĩ tự động hóa sẽ thay thế phần lớn công việc của tụi mình một ngày nào đó không?' },
          { speaker: 'learner', en: 'Rather than replacing us, it will automate repetitive tasks while critical thinking, creativity, and empathy remain essential.', vi: 'Thay vì thay thế tụi mình, nó sẽ tự động hóa việc lặp lại còn tư duy phản biện, sáng tạo và thấu cảm vẫn rất thiết yếu.', hint: { vi: 'Dùng "repetitive tasks", "critical thinking" và "empathy".', en: 'Mention repetitive tasks, critical thinking, and empathy.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w130-c1', label: { vi: 'Dùng chuẩn từ vựng AI (prompt, summarize, double-check, automate)', en: 'Accurate AI & automation vocabulary' }, description: { vi: 'Sử dụng đúng ít nhất 4 từ/cụm của tuần.', en: 'Used at least 4 target terms accurately.' }, maxPoints: 5 },
        { id: 'w130-c2', label: { vi: 'Thể hiện quan điểm cân bằng giữa lợi ích và kiểm chứng', en: 'Balanced perspective on benefits and risks' }, description: { vi: 'Nêu được cách tận dụng AI đi kèm kiểm tra thực tế.', en: 'Combined practical use with verification.' }, maxPoints: 5 },
        { id: 'w130-c3', label: { vi: 'Phát âm rõ summarize, accurate, repetitive', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm và âm cuối chính xác.', en: 'Accurate stress and final sounds.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_131 = buildWeekLessons({
  weekNumber: 131,
  level: 'Level A2→B1',
  weekTitleVi: 'Tin giả, Kiểm chứng & Đọc tin tức',
  weekTitleEn: 'Media Literacy & Fact-Checking News',
  days: [
    {
      dayNumber: 1,
      slug: 'headlines-clickbait-and-sources',
      title: { vi: 'Tiêu đề giật gân (Clickbait) & Nguồn tin', en: 'Clickbait Headlines & Credible Sources' },
      subtitle: { vi: 'clickbait, headline, credible source, misinformation, fact-check', en: 'Evaluate online news and spot exaggerated headlines' },
      goal: {
        vi: 'Phân biệt được tiêu đề giật gân với tin tức đáng tin cậy và nói về thói quen đọc tin của bạn.',
        en: 'Distinguish clickbait from credible reporting and describe your news habits.',
      },
      intro: {
        vi: 'Mỗi ngày chúng ta thấy hàng chục tiêu đề gây sốc trên mạng. Tuần 131 giúp bạn nói về kỹ năng đọc hiểu truyền thông (media literacy) và kiểm chứng tin tức ở trình độ B1.',
        en: 'Shocking headlines fill our feeds daily. Week 131 builds your B1 vocabulary for media literacy, fact-checking, and evaluating sources.',
      },
      vocab: [
        { en: 'clickbait', ipa: '/ˈklɪk.beɪt/', vi: 'tiêu đề câu view / giật gân', example: 'That dramatic headline was pure clickbait.', exampleVi: 'Cái tiêu đề giật gân đó hoàn toàn là câu view.' },
        { en: 'credible', ipa: '/ˈkred.ə.bəl/', vi: 'đáng tin cậy, có uy tín', example: 'Always check whether the article comes from a credible outlet.', exampleVi: 'Luôn kiểm tra xem bài viết có đến từ cơ quan báo chí uy tín không.' },
        { en: 'misinformation', ipa: '/ˌmɪs.ɪn.fɚˈmeɪ.ʃən/', vi: 'thông tin sai lệch', example: 'Misinformation spreads fast when people share without reading.', exampleVi: 'Thông tin sai lệch lan rất nhanh khi người ta chia sẻ mà không đọc.' },
        { en: 'fact-check', ipa: '/ˈfækt.tʃek/', vi: 'kiểm chứng sự thật', example: 'I always fact-check surprising claims before forwarding them.', exampleVi: 'Tôi luôn kiểm chứng các tuyên bố gây sốc trước khi chuyển tiếp.' },
        { en: 'exaggerate', ipa: '/ɪɡˈzædʒ.ə.reɪt/', vi: 'phóng đại', example: 'The headline exaggerated what the study actually found.', exampleVi: 'Tiêu đề đã phóng đại những gì nghiên cứu thực sự tìm thấy.' },
      ],
      patterns: [
        {
          en: 'Before I [share a news post], I check whether [it comes from a credible source].',
          vi: 'Trước khi [chia sẻ một tin], tôi kiểm tra xem [nó có đến từ nguồn uy tín không].',
        },
        {
          en: 'The headline [exaggerated the story] just to [get more clicks].',
          vi: 'Tiêu đề [đã phóng đại câu chuyện] chỉ để [câu thêm lượt bấm].',
        },
      ],
      pronunciation: [
        {
          sound: 'exaggerate /ɪɡˈzædʒ.ə.reɪt/ · credible /ˈkred.ə.bəl/',
          ipa: '/ɪɡˈzædʒ.ə.reɪt · ˈkred.ə.bəl/',
          tip: { vi: '"exaggerate" nhấn âm 2 (-ZÁ-jơ-rết); "credible" nhấn âm 1 KRÉ-đơ-bồu.', en: 'Stress ig-ZA-juh-rayt on syllable 2 and KRE-duh-buhl on syllable 1.' },
          example: 'exaggerate · credible · clickbait',
        },
      ],
      audioLines: [
        'I used to read only the headline before sharing an interesting post with friends.',
        'Then I realized how many viral stories are pure clickbait designed to trigger strong emotions.',
        'Often, the headline exaggerates a minor detail that the full article does not even support.',
        'Now, I try to fact-check surprising claims by looking for at least two credible sources.',
        'Stopping for thirty seconds helps prevent misinformation from spreading further.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý "clickbait", "credible", "fact-check".', en: 'Listen to the 5 lines, noting "clickbait", "credible", and "fact-check".' },
        { vi: 'Nói 3 câu về cách bạn kiểm tra một tin tức gây sốc trên mạng.', en: 'Speak 3 sentences about how you check a surprising news story online.' },
      ],
      voicePromptEn: 'Many viral headlines are clickbait that exaggerate the story, so I fact-check claims on credible sources before sharing.',
      voicePromptVi: 'Nhiều tiêu đề lan truyền chỉ là câu view phóng đại câu chuyện, nên tôi kiểm chứng trên nguồn uy tín trước khi chia sẻ.',
      nextDayTeaser: { vi: 'Ngày 2: Phân biệt Sự thật (Fact) vs Quan điểm (Opinion) & Thiên kiến!', en: 'Day 2: Separating Fact vs Opinion & Media Bias!' },
    },
    {
      dayNumber: 2,
      slug: 'fact-vs-opinion-and-bias',
      title: { vi: 'Phân biệt Sự thật, Quan điểm & Thiên kiến', en: 'Fact vs. Opinion & Spotting Bias' },
      subtitle: { vi: 'objective, biased, evidence, one-sided, perspective', en: 'Tell neutral reporting apart from emotional commentary' },
      goal: {
        vi: 'Nghe hiểu cách nhận ra bài viết thiên vị một chiều và phân biệt dữ kiện với ý kiến cá nhân.',
        en: 'Understand how to spot one-sided reporting and separate facts from opinions.',
      },
      intro: {
        vi: 'Không phải bài viết nào cũng nói dối, nhưng nhiều bài chỉ đưa một góc nhìn thiên vị. Học cách nhận diện ngôn ngữ cảm tính và kiểm tra bằng chứng.',
        en: 'Not every article lies outright, yet many present a one-sided angle. Learn to spot emotional language and look for evidence.',
      },
      vocab: [
        { en: 'biased', ipa: '/ˈbaɪ.əst/', vi: 'thiên vị, có thành kiến', example: 'The article sounded biased because it ignored the other side.', exampleVi: 'Bài báo nghe thiên vị vì phớt lờ góc nhìn bên kia.' },
        { en: 'objective', ipa: '/əbˈdʒek.tɪv/', vi: 'khách quan', example: 'Good journalism aims to stay objective and fair.', exampleVi: 'Báo chí tốt hướng tới sự khách quan và công bằng.' },
        { en: 'evidence', ipa: '/ˈev.ə.dəns/', vi: 'bằng chứng, số liệu chứng minh', example: 'Where is the evidence to back up that claim?', exampleVi: 'Bằng chứng để chứng minh cho tuyên bố đó ở đâu?' },
        { en: 'one-sided', ipa: '/ˌwʌnˈsaɪ.dɪd/', vi: 'phiến diện, một chiều', example: 'A one-sided video rarely tells the whole story.', exampleVi: 'Một video phiến diện hiếm khi kể hết toàn bộ câu chuyện.' },
      ],
      patterns: [
        {
          en: 'This report feels [one-sided] because it does not include [any evidence from the other side].',
          vi: 'Bản tin này có vẻ [phiến diện] vì nó không đưa [bằng chứng nào từ phía còn lại].',
        },
        {
          en: 'I prefer reading [objective summaries] rather than [emotional opinion pieces].',
          vi: 'Tôi thích đọc [tóm tắt khách quan] hơn là [bài bình luận cảm tính].',
        },
      ],
      pronunciation: [
        {
          sound: 'biased /ˈbaɪ.əst/ · objective /əbˈdʒek.tɪv/',
          ipa: '/ˈbaɪ.əst · əbˈdʒek.tɪv/',
          tip: { vi: '"biased" đọc 2 âm tiết BAI-ớt; "objective" nhấn âm 2 ờb-JÉK-tìv.', en: '"Biased" has two syllables: BY-uhst. Stress ob-JEK-tiv on syllable 2.' },
          example: 'biased · objective · evidence',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you read this viral post claiming the new transit rule is a total disaster?' },
        { speaker: 'B', text: 'I skimmed it, and honestly it felt pretty one-sided.' },
        { speaker: 'A', text: 'Why do you say that?' },
        { speaker: 'B', text: 'It used super emotional words and offered zero data or evidence—just personal complaints.' },
        { speaker: 'A', text: 'True, it sounded more like a biased opinion piece than news.' },
        { speaker: 'B', text: 'Let us look up a more objective report that interviews both commuters and city planners.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu đánh giá một bài viết có khách quan hay thiên vị.', en: 'Speak 2 sentences evaluating whether a post is objective or biased.' },
      ],
      voicePromptEn: 'That post felt one-sided because it lacked real evidence, so I looked for a more objective report.',
      voicePromptVi: 'Bài đăng đó khá phiến diện vì thiếu bằng chứng thực tế, nên tôi tìm một bản tin khách quan hơn.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm tra ảnh chỉnh sửa, video cắt ghép & Deepfake!', en: 'Day 3: Spotting edited images, out-of-context clips & deepfakes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w131d2-q1',
            question: { vi: 'Người B nhận xét bài đăng lan truyền đó thế nào?', en: 'How did Speaker B describe the viral post?' },
            options: ['Fair and balanced', 'Pretty one-sided', 'Too short to read'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "honestly it felt pretty one-sided."', en: 'Speaker B said it felt pretty one-sided.' },
          },
          {
            id: 'w131d2-q2',
            question: { vi: 'Bài viết đó thiếu yếu tố gì?', en: 'What did the post lack?' },
            options: ['Emotional words', 'Data or evidence', 'Comments'],
            correctIndex: 1,
            explanation: { vi: 'Nó dùng từ cảm tính và không có số liệu hay bằng chứng ("zero data or evidence").', en: 'It offered zero data or evidence.' },
          },
          {
            id: 'w131d2-q3',
            question: { vi: 'Hai người định tìm loại bài nào để đọc?', en: 'What kind of report do they plan to look up?' },
            options: ['A more objective report interviewing both sides', 'Another viral thread', 'A celebrity reaction'],
            correctIndex: 0,
            explanation: { vi: 'Một bản tin khách quan phỏng vấn cả người đi lại lẫn nhà quy hoạch.', en: 'An objective report interviewing both sides.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'out-of-context-clips-and-deepfakes',
      title: { vi: 'Ảnh cắt ghép, Tin sai ngữ cảnh & Deepfake', en: 'Out-of-Context Clips & Deepfakes' },
      subtitle: { vi: 'out of context, manipulated, deepfake, reverse image search, original', en: 'Verify photos and videos before trusting them' },
      goal: {
        vi: 'Nghe hiểu cách kiểm tra nguồn gốc ảnh/video bị cắt ghép hoặc tạo bởi AI.',
        en: 'Understand how to spot out-of-context clips and AI-manipulated media.',
      },
      intro: {
        vi: 'Ngày nay ảnh thật có thể bị gắn vào sự kiện khác, hoặc video giả giọng nói được tạo rất tinh vi. Bạn cần biết nói về cách kiểm tra nguồn gốc.',
        en: 'Real photos get reused for fake events, and AI-generated clips look convincing. Let’s practice talking about visual verification.',
      },
      vocab: [
        { en: 'out of context', ipa: '/ˌaʊt əv ˈkɑːn.tekst/', vi: 'bị tách khỏi ngữ cảnh thật', example: 'That three-second video was taken completely out of context.', exampleVi: 'Đoạn video 3 giây đó đã bị cắt hoàn toàn khỏi ngữ cảnh thật.' },
        { en: 'manipulated', ipa: '/məˈnɪp.jə.leɪ.t̬ɪd/', vi: 'bị chỉnh sửa, thao túng', example: 'The photo looks manipulated around the edges.', exampleVi: 'Bức ảnh trông như đã bị chỉnh sửa ở phần viền.' },
        { en: 'deepfake', ipa: '/ˈdiːp.feɪk/', vi: 'video/âm thanh giả mạo bằng AI', example: 'Scammers sometimes use deepfake audio of a manager’s voice.', exampleVi: 'Kẻ gian đôi khi dùng âm thanh deepfake giả giọng sếp.' },
        { en: 'reverse image search', ipa: '/rɪˈvɝːs ˈɪm.ɪdʒ sɝːtʃ/', vi: 'tìm kiếm ngược bằng hình ảnh', example: 'A reverse image search showed the photo was from five years ago.', exampleVi: 'Tìm kiếm ngược bằng hình ảnh cho thấy bức ảnh đó có từ 5 năm trước.' },
      ],
      patterns: [
        {
          en: 'I ran a [reverse image search] and found out [the photo was actually from 2019].',
          vi: 'Tôi đã [tìm kiếm ngược bằng hình ảnh] và phát hiện [bức ảnh thực ra từ năm 2019].',
        },
        {
          en: 'Short clips can easily be [taken out of context] to [change the meaning].',
          vi: 'Các đoạn clip ngắn rất dễ bị [cắt khỏi ngữ cảnh] để [làm sai lệch ý nghĩa].',
        },
      ],
      pronunciation: [
        {
          sound: 'manipulated /məˈnɪp.jə.leɪ.t̬ɪd/ · context /ˈkɑːn.tekst/',
          ipa: '/məˈnɪp.jə.leɪ.t̬ɪd · ˈkɑːn.tekst/',
          tip: { vi: '"manipulated" nhấn âm 2 mờ-NÍP-yơ-lây-tịd; "context" nhấn âm 1 KÁN-tếkst.', en: 'Stress muh-NIP-yuh-lay-tid on syllable 2 and KON-tekst on syllable 1.' },
          example: 'out of context · manipulated · deepfake',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see this dramatic storm photo? People say it happened downtown this morning!' },
        { speaker: 'B', text: 'Wait, it barely rained here. Did you do a reverse image search?' },
        { speaker: 'A', text: 'No, how does that help?' },
        { speaker: 'B', text: 'Look—I just checked, and this exact photo was posted in another country four years ago.' },
        { speaker: 'A', text: 'Whoa! Someone took an old image out of context just for views.' },
        { speaker: 'B', text: 'Exactly. With AI and manipulated media everywhere, checking the original source is a must.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 2 câu về tìm kiếm ngược hình ảnh hoặc clip bị cắt khỏi ngữ cảnh.', en: 'Speak 2 sentences about reverse image search or out-of-context clips.' },
      ],
      voicePromptEn: 'A quick reverse image search showed the photo was four years old and taken completely out of context.',
      voicePromptVi: 'Tìm kiếm ngược bằng hình ảnh cho thấy bức ảnh đã có từ 4 năm trước và bị tách hoàn toàn khỏi ngữ cảnh.',
      nextDayTeaser: { vi: 'Ngày 4: Xây dựng chế độ đọc tin lành mạnh (Healthy News Diet)!', en: 'Day 4: Building a healthy news diet!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w131d3-q1',
            question: { vi: 'Bức ảnh cơn bão thực chất được đăng từ khi nào?', en: 'When was the storm photo actually posted?' },
            options: ['This morning', 'Four years ago in another country', 'Last month'],
            correctIndex: 1,
            explanation: { vi: 'Bức ảnh đã được đăng ở nước khác từ 4 năm trước.', en: 'Posted in another country four years ago.' },
          },
          {
            id: 'w131d3-q2',
            question: { vi: 'Người B đã dùng cách gì để kiểm chứng bức ảnh?', en: 'How did Speaker B verify the photo?' },
            options: ['Called the weather station', 'Did a reverse image search', 'Asked friends in chat'],
            correctIndex: 1,
            explanation: { vi: 'Dùng tìm kiếm ngược bằng hình ảnh ("reverse image search").', en: 'Did a reverse image search.' },
          },
          {
            id: 'w131d3-q3',
            question: { vi: 'Tại sao người ta đăng lại bức ảnh cũ đó?', en: 'Why did someone repost the old image?' },
            options: ['Just for views', 'For a school project', 'To warn drivers'],
            correctIndex: 0,
            explanation: { vi: 'Lấy ảnh cũ khỏi ngữ cảnh chỉ để câu lượt xem ("just for views").', en: 'Took it out of context just for views.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'healthy-news-diet',
      title: { vi: 'Chế độ đọc tin lành mạnh & Tránh quá tải thông tin', en: 'A Healthy News Diet & Avoiding Info Overload' },
      subtitle: { vi: 'information overload, breaking news, newsletter, cross-check, calm', en: 'Stay informed without feeling anxious all day' },
      goal: {
        vi: 'Nghe hiểu cách chọn lọc kênh tin tức chất lượng và giữ tâm lý vững vàng trước tin nóng.',
        en: 'Understand how to curate quality news sources and avoid information overload.',
      },
      intro: {
        vi: 'Đọc tin liên tục suốt ngày dễ gây lo âu ("information overload"). Hãy học cách nói về việc đọc tin có chọn lọc và đúng giờ.',
        en: 'Following breaking news all day causes anxiety. Today you will discuss curating a calm, reliable news routine.',
      },
      vocab: [
        { en: 'information overload', ipa: '/ˌɪn.fɚˈmeɪ.ʃən ˈoʊ.vɚ.loʊd/', vi: 'quá tải thông tin', example: 'Checking breaking news every hour gives me information overload.', exampleVi: 'Cứ mỗi tiếng lại xem tin nóng khiến tôi bị quá tải thông tin.' },
        { en: 'cross-check', ipa: '/ˈkrɔːs.tʃek/', vi: 'kiểm tra chéo (nhiều nguồn)', example: 'I cross-check major news across two independent outlets.', exampleVi: 'Tôi kiểm tra chéo tin lớn qua hai cơ quan báo chí độc lập.' },
        { en: 'newsletter', ipa: '/ˈnuːzˌlet̬.ɚ/', vi: 'bản tin tóm tắt gửi qua email', example: 'I subscribe to a morning newsletter instead of scrolling news feeds.', exampleVi: 'Tôi đăng ký bản tin sáng thay vì lướt bảng tin tức.' },
        { en: 'panic', ipa: '/ˈpæn.ɪk/', vi: 'hoảng loạn', example: 'Sensational headlines are meant to make readers panic.', exampleVi: 'Tiêu đề giật gân nhằm khiến người đọc hoảng loạn.' },
      ],
      patterns: [
        {
          en: 'Instead of [chasing breaking news all day], I [read one morning newsletter].',
          vi: 'Thay vì [chạy theo tin nóng cả ngày], tôi [đọc một bản tin tóm tắt buổi sáng].',
        },
        {
          en: 'To avoid [information overload], I only check the news [once or twice a day].',
          vi: 'Để tránh [quá tải thông tin], tôi chỉ xem tin tức [một hoặc hai lần mỗi ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'newsletter /ˈnuːzˌlet̬.ɚ/ · overload /ˈoʊ.vɚ.loʊd/',
          ipa: '/ˈnuːzˌlet̬.ɚ · ˈoʊ.vɚ.loʊd/',
          tip: { vi: '"newsletter" nhấn âm 1 NÚZ-le-tờ; "overload" nhấn âm 1 ÔU-vờ-lôud.', en: 'Stress the first syllable in both NEWS-let-ter and O-ver-load.' },
          example: 'newsletter · information overload · cross-check',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You always seem well-informed, yet you never look stressed by the news. How do you manage that?' },
        { speaker: 'B', text: 'I used to get serious information overload from checking breaking news alerts all day.' },
        { speaker: 'A', text: 'Same here! Everything feels like an emergency.' },
        { speaker: 'B', text: 'So I turned off news alerts and subscribed to one trusted morning newsletter instead.' },
        { speaker: 'A', text: 'And if something big happens?' },
        { speaker: 'B', text: 'I cross-check it across two credible outlets in the evening, then move on with my day.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 3 câu trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu về thói quen đọc tin tức lành mạnh của bạn.', en: 'Speak 2 sentences about your healthy news-reading habits.' },
      ],
      voicePromptEn: 'To avoid information overload, I read one morning newsletter and cross-check big stories across two credible outlets.',
      voicePromptVi: 'Để tránh quá tải thông tin, tôi đọc một bản tin buổi sáng và kiểm tra chéo tin lớn qua hai nguồn báo chí uy tín.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về kỹ năng đọc tin và kiểm chứng!', en: 'Day 5: 60-second talk on media literacy and fact-checking!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w131d4-q1',
            question: { vi: 'Trước đây người B gặp vấn đề gì?', en: 'What problem did Speaker B have in the past?' },
            options: ['Never read the news', 'Information overload from all-day alerts', 'Forgot email password'],
            correctIndex: 1,
            explanation: { vi: 'Bị quá tải thông tin vì bật thông báo tin nóng cả ngày.', en: 'Information overload from checking breaking news alerts all day.' },
          },
          {
            id: 'w131d4-q2',
            question: { vi: 'Người B thay thế bằng thói quen nào?', en: 'What habit did Speaker B switch to?' },
            options: ['One trusted morning newsletter', 'Late-night talk shows', 'Social media rumors'],
            correctIndex: 0,
            explanation: { vi: 'Đăng ký một bản tin buổi sáng đáng tin cậy.', en: 'Subscribed to one trusted morning newsletter.' },
          },
          {
            id: 'w131d4-q3',
            question: { vi: 'Khi có sự kiện lớn, người B làm gì vào buổi tối?', en: 'What does Speaker B do in the evening for major news?' },
            options: ['Cross-check across two credible outlets', 'Share immediately', 'Ignore all news forever'],
            correctIndex: 0,
            explanation: { vi: 'Kiểm tra chéo qua hai cơ quan báo chí uy tín.', en: 'Cross-checks across two credible outlets.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'media-literacy-monologue',
      title: { vi: 'Bài nói 60 giây: Đọc tin thông minh thời đại số', en: '60-Second Talk: Smart Media Literacy' },
      subtitle: { vi: 'Tổng hợp clickbait, fact-check, bias và kiểm tra chéo', en: 'Deliver a clear 1-minute guide to reading news' },
      goal: {
        vi: 'Trình bày mạch lạc trong 45–60 giây quy trình kiểm chứng tin tức và thói quen đọc tin lành mạnh.',
        en: 'Explain your fact-checking habits and healthy news routine fluently in 45–60 seconds.',
      },
      intro: {
        vi: 'Ngày 5 ghép toàn bộ từ vựng Tuần 131 thành một bài chia sẻ ngắn gọn, thuyết phục.',
        en: 'Day 5 brings Week 131 vocabulary together into a persuasive 1-minute talk.',
      },
      vocab: [
        { en: 'think twice', ipa: '/θɪŋk twaɪs/', vi: 'suy nghĩ kỹ lại', example: 'Think twice before forwarding an emotional post.', exampleVi: 'Hãy suy nghĩ kỹ trước khi chuyển tiếp một bài đăng đầy cảm xúc.' },
      ],
      patterns: [
        {
          en: 'Whenever I see a shocking headline, I pause to [check the source], [look for evidence], and [cross-check].',
          vi: 'Mỗi khi thấy tiêu đề gây sốc, tôi dừng lại để [xem nguồn], [tìm bằng chứng] và [kiểm tra chéo].',
        },
      ],
      pronunciation: [
        {
          sound: 'misinformation · evidence · objective',
          ipa: '/ˌmɪs.ɪn.fɚˈmeɪ.ʃən · ˈev.ə.dəns · əbˈdʒek.tɪv/',
          tip: { vi: 'Tách rõ các âm tiết của "mis-in-for-MA-tion" để nói không bị dính chữ.', en: 'Articulate each syllable of "mis-in-for-MA-tion" clearly.' },
          example: 'misinformation · evidence · objective',
        },
      ],
      audioLines: [
        'With thousands of posts appearing every minute, media literacy has become an essential life skill.',
        'Whenever I see a dramatic headline, I remind myself not to fall for clickbait.',
        'First, I check whether the story comes from a credible source and includes real evidence instead of one-sided opinions.',
        'For viral photos, a quick reverse image search often reveals if something was taken out of context.',
        'Finally, I stick to one morning newsletter and cross-check big news so I stay informed without information overload.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nắm thứ tự 3 bước kiểm chứng.', en: 'Listen twice and note the 3-step verification flow.' },
        { vi: 'Tự nói 45–60 giây về cách bạn đọc tin và tránh tin giả.', en: 'Record a 45–60 second talk on how you read news critically.' },
      ],
      voicePromptEn: 'Before sharing a shocking headline, I check for a credible source, look for real evidence, and cross-check it.',
      voicePromptVi: 'Trước khi chia sẻ tiêu đề gây sốc, tôi kiểm tra nguồn uy tín, tìm bằng chứng thật và đối chiếu chéo.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Tin giả & Kiểm chứng!', en: 'Day 6: Speed Drill on Media Literacy!' },
    },
    {
      dayNumber: 6,
      slug: 'week131-speed-drill',
      title: { vi: 'Phản xạ nhanh: Kiểm chứng tin tức', en: 'Speed Drill: Media Literacy' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi trả lời về clickbait, thiên kiến, tìm kiếm ảnh ngược và quá tải thông tin.',
        en: 'Answer media literacy questions swiftly with B1 vocabulary.',
      },
      intro: {
        vi: 'Hãy trả lời trực tiếp, súc tích và dùng đúng từ khóa kiểm chứng.',
        en: 'Respond directly and concisely using the week’s fact-checking terms.',
      },
      vocab: [
        { en: 'fact-check', ipa: '/ˈfækt.tʃek/', vi: 'kiểm chứng sự thật', example: 'Fact-check before you share.', exampleVi: 'Hãy kiểm chứng trước khi chia sẻ.' },
      ],
      patterns: [
        {
          en: 'I look for [credible sources] and [real evidence]...',
          vi: 'Tôi tìm [nguồn uy tín] và [bằng chứng thực tế]...',
        },
      ],
      pronunciation: [
        {
          sound: 'clickbait · biased · cross-check',
          ipa: '/ˈklɪk.beɪt · ˈbaɪ.əst · ˈkrɔːs.tʃek/',
          tip: { vi: 'Bật rõ âm cuối /t/ ở "clickbait" và /st/ ở "biased".', en: 'Release final /t/ in "clickbait" and /st/ in "biased".' },
          example: 'clickbait · biased · cross-check',
        },
      ],
      audioLines: [
        'How can you tell if a post is one-sided? Look for emotional language without any real evidence!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Always think twice before sharing dramatic headlines, and cross-check major news across two credible outlets.',
      voicePromptVi: 'Luôn suy nghĩ kỹ trước khi chia sẻ tiêu đề giật gân và kiểm tra chéo tin lớn qua hai nguồn báo chí uy tín.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn luận và kiểm chứng một tin viral cùng bạn!', en: 'Day 7: Role-play fact-checking a viral post with a friend!' },
      speedDrill: [
        {
          id: 'w131-sd1',
          questionEn: 'What is clickbait?',
          questionVi: 'Clickbait (tiêu đề câu view) là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'It is a dramatic or exaggerated headline designed just to get more clicks.',
          hintVi: 'Dùng "exaggerated headline" và "get clicks".',
        },
        {
          id: 'w131-sd2',
          questionEn: 'How can you tell if an article is biased?',
          questionVi: 'Làm sao nhận ra một bài viết bị thiên vị?',
          responseSeconds: 5,
          modelAnswerEn: 'It feels one-sided, uses emotional words, and ignores evidence from the other side.',
          hintVi: 'Dùng "one-sided" và "evidence".',
        },
        {
          id: 'w131-sd3',
          questionEn: 'What tool helps verify an old or fake news photo?',
          questionVi: 'Công cụ nào giúp kiểm tra một bức ảnh tin tức cũ hoặc giả?',
          responseSeconds: 5,
          modelAnswerEn: 'A reverse image search helps you find the original source and date.',
          hintVi: 'Dùng "reverse image search".',
        },
        {
          id: 'w131-sd4',
          questionEn: 'What should you do before forwarding a shocking message?',
          questionVi: 'Bạn nên làm gì trước khi chuyển tiếp một tin nhắn gây sốc?',
          responseSeconds: 5,
          modelAnswerEn: 'Pause and fact-check it on at least two credible news outlets.',
          hintVi: 'Dùng "fact-check" và "credible".',
        },
        {
          id: 'w131-sd5',
          questionEn: 'How do you avoid information overload?',
          questionVi: 'Bạn tránh quá tải thông tin bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I turn off breaking news alerts and read one trusted morning newsletter instead.',
          hintVi: 'Nhắc "morning newsletter" hoặc giới hạn giờ đọc tin.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week131-roleplay-fact-checking',
      title: { vi: 'Nhập vai: Cùng bạn kiểm chứng một tin tức gây sốc', en: 'Role-Play: Fact-Checking a Viral Post' },
      subtitle: { vi: '8 lượt hội thoại cùng bạn thân Lucas', en: '8-turn realistic conversation with Lucas' },
      goal: {
        vi: 'Giải thích cho bạn biết cách nhận diện clickbait, kiểm tra bằng chứng và đối chiếu nguồn uy tín.',
        en: 'Walk a friend through spotting clickbait, checking evidence, and verifying sources.',
      },
      intro: {
        vi: 'Lucas vừa gửi cho bạn một bài đăng gây hoang mang trên nhóm chat và định chia sẻ tiếp. Hãy cùng anh ấy kiểm chứng nhẹ nhàng nhé.',
        en: 'Lucas just forwarded a shocking post in your chat and is about to share it further. Help him fact-check it calmly.',
      },
      vocab: [
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'xác minh', example: 'Let us verify this before anyone panics.', exampleVi: 'Hãy xác minh tin này trước khi mọi người hoảng lên.' },
      ],
      patterns: [
        {
          en: 'Before we share this, let us check [the original source] and see if [credible outlets] reported it.',
          vi: 'Trước khi chia sẻ tin này, hãy kiểm tra [nguồn gốc] và xem [các trang uy tín] có đưa tin không.',
        },
      ],
      pronunciation: [
        {
          sound: 'credible · exaggerate · reverse image search',
          ipa: '/ˈkred.ə.bəl · ɪɡˈzædʒ.ə.reɪt · rɪˈvɝːs ˈɪm.ɪdʒ sɝːtʃ/',
          tip: { vi: 'Nhấn rõ trọng âm khi giải thích lý do để giọng nói thuyết phục hơn.', en: 'Emphasize stressed syllables clearly to sound persuasive.' },
          example: 'credible · exaggerate · fact-check',
        },
      ],
      audioLines: [
        'Hold on, before sharing that post, let us fact-check it on two credible outlets.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Lucas và tự chấm điểm.', en: 'Complete the 8-turn role-play with Lucas and self-rate.' },
      ],
      voicePromptEn: 'That headline looks like clickbait, so let us run a reverse image search and cross-check it on credible sources.',
      voicePromptVi: 'Tiêu đề đó trông giống câu view lắm, nên hãy tìm kiếm ngược hình ảnh và kiểm tra chéo trên các nguồn uy tín.',
      nextDayTeaser: { vi: 'Tuần 132: Podcast, Video & Học tập trực tuyến!', en: 'Week 132: Podcasts, Videos & Online Learning!' },
      rolePlay: {
        scenario: { vi: 'Bạn thân Lucas gửi một bài đăng gây sốc trên mạng xã hội và hỏi bạn có nên chia sẻ cho gia đình không.', en: 'Friend Lucas sends you a shocking viral post and asks if he should share it with his family.' },
        partnerName: 'Lucas',
        learnerRole: 'Chính bạn (Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey, did you see this post saying a popular drink is getting banned tomorrow? Should I send it to our family chat?', vi: 'Này, bạn thấy bài đăng bảo một loại đồ uống phổ biến sắp bị cấm vào ngày mai chưa? Có nên gửi vào nhóm gia đình không?' },
          { speaker: 'learner', en: 'Wait a second—let us fact-check it first! That dramatic headline looks a bit like clickbait.', vi: 'Khoan đã—kiểm chứng trước đã nhé! Cái tiêu đề giật gân đó trông hơi giống câu view đấy.', hint: { vi: 'Dùng "fact-check" và "clickbait".', en: 'Use "fact-check" and "clickbait".' } },
          { speaker: 'partner', en: 'Oh, really? Why do you think it might not be accurate?', vi: 'Ủa thật á? Sao bạn nghĩ nó có thể không chính xác?' },
          { speaker: 'learner', en: 'Well, the post sounds one-sided, cites no credible source, and offers zero real evidence.', vi: 'À, bài đăng nghe khá phiến diện, không trích nguồn uy tín nào và cũng chẳng có bằng chứng thật.', hint: { vi: 'Nêu "one-sided", "credible source" và "evidence".', en: 'Mention "one-sided", "credible source", and "evidence".' } },
          { speaker: 'partner', en: 'True, and look at the photo—it seems weirdly familiar.', vi: 'Đúng thật, mà nhìn bức ảnh kìa—trông quen quen kiểu gì ấy.' },
          { speaker: 'learner', en: 'Let me run a reverse image search... Yep, this photo is from three years ago and was taken out of context!', vi: 'Để mình tìm kiếm ngược hình ảnh xem... Đúng rồi, ảnh này từ 3 năm trước và bị tách khỏi ngữ cảnh!', hint: { vi: 'Dùng "reverse image search" và "out of context".', en: 'Use "reverse image search" and "out of context".' } },
          { speaker: 'partner', en: 'Good thing I asked you before spreading misinformation! Where do you usually get reliable news?', vi: 'May mà mình hỏi bạn trước khi lan truyền tin sai lệch! Bạn thường đọc tin đáng tin ở đâu thế?' },
          { speaker: 'learner', en: 'I read one objective morning newsletter and cross-check big stories across two trusted outlets to avoid information overload.', vi: 'Mình đọc một bản tin sáng khách quan và kiểm tra chéo tin lớn qua hai báo uy tín để tránh quá tải thông tin.', hint: { vi: 'Dùng "objective", "newsletter" và "cross-check".', en: 'Use "objective", "newsletter", and "cross-check".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w131-c1', label: { vi: 'Dùng chuẩn từ vựng kiểm chứng (clickbait, credible, evidence, out of context)', en: 'Accurate media-literacy vocabulary' }, description: { vi: 'Sử dụng đúng ít nhất 4 từ/cụm của tuần.', en: 'Used at least 4 target terms accurately.' }, maxPoints: 5 },
        { id: 'w131-c2', label: { vi: 'Hướng dẫn kiểm chứng hợp lý, thuyết phục', en: 'Logical and persuasive fact-checking' }, description: { vi: 'Chỉ ra được dấu hiệu sai lệch và cách kiểm tra chéo.', en: 'Identified red flags and explained cross-checking.' }, maxPoints: 5 },
        { id: 'w131-c3', label: { vi: 'Phát âm rõ exaggerate, biased, misinformation', en: 'Clear pronunciation' }, description: { vi: 'Trọng âm và âm cuối rõ ràng.', en: 'Clear stress and final sounds.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_127_TO_131: LessonDay[] = [
  ...WEEK_127,
  ...WEEK_128,
  ...WEEK_129,
  ...WEEK_130,
  ...WEEK_131,
];
