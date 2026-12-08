import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_67 = buildWeekLessons({
  weekNumber: 67,
  level: 'Level A1→A2',
  weekTitleVi: 'Nêu ý kiến & Đồng ý / Không đồng ý',
  weekTitleEn: 'Sharing Opinions & Agreeing Politely',
  days: [
    {
      dayNumber: 1,
      slug: 'sharing-opinions',
      title: { vi: 'Mở đầu nêu ý kiến tự nhiên (In my opinion…)', en: 'Sharing Opinions Naturally' },
      subtitle: { vi: 'in my opinion, I think, personally, point of view', en: 'Express what you think clearly and politely' },
      goal: {
        vi: 'Nêu quan điểm cá nhân về công việc, thói quen hoặc sở thích bằng 3 mẫu câu tự nhiên.',
        en: 'Express personal opinions on everyday topics using 3 natural starters.',
      },
      intro: {
        vi: 'Bước vào A1→A2: không chỉ nói "Yes/No", tuần 67 giúp bạn nêu ý kiến cá nhân lịch sự và rõ ràng trong mọi cuộc trò chuyện!',
        en: 'Welcome to A1→A2: move beyond simple Yes/No and share your point of view clearly and politely!',
      },
      vocab: [
        { en: 'in my opinion', ipa: '/ɪn maɪ əˈpɪn.jən/', vi: 'theo ý kiến của tôi', example: 'In my opinion, remote work saves time.' },
        { en: 'personally', ipa: '/ˈpɝː.sən.əl.i/', vi: 'cá nhân tôi thì', example: 'Personally, I prefer morning meetings.' },
        { en: 'point of view', ipa: '/pɔɪnt əv vjuː/', vi: 'quan điểm / góc nhìn', example: 'From my point of view, this plan is fair.' },
        { en: 'honestly', ipa: '/ˈɑː.nɪst.li/', vi: 'thật lòng mà nói', example: 'Honestly, I think the new café is too noisy.' },
        { en: 'agree', ipa: '/əˈɡriː/', vi: 'đồng ý', example: 'I completely agree with your idea.' },
      ],
      patterns: [
        {
          en: 'In my opinion, [working from home] is [more productive].',
          vi: 'Theo ý kiến của tôi, [làm việc tại nhà] thì [năng suất hơn].',
        },
        {
          en: 'Personally, I think [we should start earlier].',
          vi: 'Cá nhân tôi nghĩ [chúng ta nên bắt đầu sớm hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'opinion /əˈpɪn.jən/ · honestly /ˈɑː.nɪst.li/',
          tip: { vi: 'Opinion nhấn PIN (ơ-PIN-nhần). Honestly âm H câm: Á-nịt-li.', en: 'Stress PIN in o-PIN-ion. The H in honestly is silent.' },
          example: 'in my opinion · personally · honestly',
        },
      ],
      audioLines: [
        'In my opinion, learning a little every day works best.',
        'Personally, I think morning classes are easier to focus in.',
        'From my point of view, team lunches build better trust.',
        'Honestly, I prefer quiet cafés over loud restaurants.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu nêu ý kiến và chú ý cách nhấn trọng âm.', en: 'Listen to the 4 opinion sentences and notice the stress.' },
        { vi: 'Thu âm 1 câu nêu ý kiến cá nhân của bạn về giờ làm việc hoặc học tập.', en: 'Record one opinion about work or study hours.' },
      ],
      voicePromptEn: 'In my opinion, morning study is better. Personally, I think 30 minutes a day is enough.',
      voicePromptVi: 'Theo ý kiến của tôi, học buổi sáng tốt hơn. Cá nhân tôi nghĩ mỗi ngày 30 phút là đủ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hiểu cách đồng ý nhiệt tình & đồng ý một phần!', en: 'Day 2: Listening to strong & partial agreement!' },
    },
    {
      dayNumber: 2,
      slug: 'agreeing-listening',
      title: { vi: 'Nghe sâu: Đồng ý & Đồng tình một phần', en: 'Deep Listening: Agreeing & Partial Agreement' },
      subtitle: { vi: 'totally agree, good point, I see what you mean', en: 'Catch full vs. partial agreement in conversation' },
      goal: {
        vi: 'Phân biệt được người nói đang đồng ý hoàn toàn hay chỉ đồng ý một phần.',
        en: 'Distinguish between full agreement and partial agreement by ear.',
      },
      intro: {
        vi: 'Nghe hai đồng nghiệp bàn về việc đổi giờ họp sáng thứ Hai nhé!',
        en: 'Listen to two coworkers discussing a change to Monday morning meetings!',
      },
      vocab: [
        { en: 'totally', ipa: '/ˈtoʊ.təl.i/', vi: 'hoàn toàn', example: 'I totally agree with you.' },
        { en: 'good point', ipa: '/ɡʊd pɔɪnt/', vi: 'ý hay đấy / nói đúng đấy', example: "That's a really good point." },
        { en: 'makes sense', ipa: '/meɪks sens/', vi: 'hợp lý đấy', example: 'Yes, that makes a lot of sense.' },
        { en: 'kind of', ipa: '/ˈkaɪnd əv/', vi: 'hơi hơi / phần nào', example: 'I kind of agree, but it takes longer.' },
      ],
      patterns: [
        {
          en: "That's a good point, and I totally agree.",
          vi: 'Đó là một ý rất hay, và tôi hoàn toàn đồng ý.',
        },
        {
          en: 'I see what you mean, [but I need more time].',
          vi: 'Tôi hiểu ý bạn, [nhưng tôi cần thêm thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'totally /ˈtoʊ.təl.i/',
          tip: { vi: 'Nhấn âm đầu TÔU: TÔU-tồ-li.', en: 'Stress TO in TO-tal-ly.' },
          example: 'totally agree · good point · makes sense',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I think we should move our Monday meeting to 10 a.m.' },
        { speaker: 'B', text: 'I totally agree! Nine o’clock is too early for everyone.' },
        { speaker: 'A', text: 'Also, let’s keep it under twenty minutes.' },
        { speaker: 'B', text: 'That makes sense. Short meetings save a lot of energy.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and answer the quiz below.' },
      ],
      voicePromptEn: "I totally agree with you. That's a good point, and it makes a lot of sense.",
      voicePromptVi: 'Tôi hoàn toàn đồng ý với bạn. Ý đó rất hay và nghe rất hợp lý.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách không đồng ý lịch sự mà không gây mất lòng!', en: 'Day 3: Disagreeing politely without sounding rude!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn hội thoại.', en: 'Choose the best answer based on the dialogue.' },
        items: [
          {
            id: 'w67d2-q1',
            question: { vi: 'Người B nghĩ gì về việc dời họp sang 10 giờ sáng?', en: 'How does Speaker B feel about moving the meeting to 10 a.m.?' },
            options: ['Không đồng ý vì quá muộn', 'Đồng ý hoàn toàn vì 9 giờ quá sớm', 'Chỉ đồng ý nếu họp 1 tiếng'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "I totally agree! Nine o’clock is too early for everyone."', en: 'Speaker B totally agrees because 9 a.m. is too early.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'disagreeing-politely',
      title: { vi: 'Nghe sâu: Không đồng ý thật khéo léo', en: 'Deep Listening: Disagreeing Politely' },
      subtitle: { vi: 'I’m not sure about that, I see your point but…', en: 'Soften disagreement in friendly discussions' },
      goal: {
        vi: 'Nhận ra các cụm từ làm mềm lời từ chối hoặc bất đồng quan điểm.',
        en: 'Recognize polite softening phrases when someone disagrees.',
      },
      intro: {
        vi: 'Trong tiếng Anh, nói thẳng "You are wrong" rất dễ gây căng thẳng. Hãy nghe cách người bản xứ từ chối khéo!',
        en: 'Saying "You are wrong" sounds harsh. Listen to how speakers disagree gently!',
      },
      vocab: [
        { en: 'not sure about', ipa: '/nɑːt ʃʊr əˈbaʊt/', vi: 'không chắc lắm về', example: "I'm not sure about that idea." },
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác thì', example: 'On the other hand, it costs more.' },
        { en: 'respectfully', ipa: '/rɪˈspekt.fəl.i/', vi: 'một cách tôn trọng', example: 'I respectfully disagree on this point.' },
        { en: 'depends on', ipa: '/dɪˈpendz ɑːn/', vi: 'tùy thuộc vào', example: 'It depends on our budget.' },
      ],
      patterns: [
        {
          en: "I see your point, but [I'm not sure it will work].",
          vi: 'Tôi hiểu quan điểm của bạn, nhưng [tôi không chắc nó sẽ hiệu quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'sure /ʃʊr/ · other /ˈʌð.ɚ/',
          tip: { vi: 'Sure đọc âm /ʃ/ nặng như "sh": shua. Other có âm /ð/ đặt lưỡi giữa hai răng.', en: 'Use /ʃ/ in sure and voiced /ð/ in other.' },
          example: 'not sure about · on the other hand',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should we open the shop on Sundays too?' },
        { speaker: 'B', text: "I see your point, but I'm not sure about that." },
        { speaker: 'A', text: 'Why? Sundays bring more tourists.' },
        { speaker: 'B', text: 'True, on the other hand, our staff really needs a rest day.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra bên dưới.', en: 'Listen to the dialogue and complete the check.' },
      ],
      voicePromptEn: "I see your point, but I'm not sure about that. On the other hand, we need more time.",
      voicePromptVi: 'Tôi hiểu ý bạn, nhưng tôi không chắc lắm về điều đó. Mặt khác, chúng ta cần thêm thời gian.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe tranh luận nhẹ về chọn nơi ở thành phố hay ngoại ô!', en: 'Day 4: City vs. suburbs mini-debate!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe lý do người B đưa ra.', en: 'Listen for Speaker B’s reason.' },
        items: [
          {
            id: 'w67d3-q1',
            question: { vi: 'Vì sao người B băn khoăn về việc mở cửa Chủ nhật?', en: 'Why is Speaker B unsure about opening on Sundays?' },
            options: ['Không có khách du lịch', 'Nhân viên cần ngày nghỉ', 'Tiền điện quá cao'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "our staff really needs a rest day."', en: 'Speaker B says the staff needs a rest day.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'city-vs-suburbs-debate',
      title: { vi: 'Nghe sâu: Thảo luận hai chiều (Pros & Cons)', en: 'Deep Listening: Weighing Pros & Cons' },
      subtitle: { vi: 'advantage, disadvantage, convenience, peaceful', en: 'Follow a two-sided opinion exchange' },
      goal: {
        vi: 'Nghe hiểu được hai mặt ưu – nhược điểm khi hai người trao đổi ý kiến.',
        en: 'Follow both advantages and disadvantages in a two-person discussion.',
      },
      intro: {
        vi: 'Mai và Tom đang nói về việc sống ở trung tâm thành phố hay vùng ngoại ô.',
        en: 'Mai and Tom are discussing living downtown versus in the suburbs.',
      },
      vocab: [
        { en: 'advantage', ipa: '/ədˈvæn.tɪdʒ/', vi: 'lợi thế / ưu điểm', example: 'One advantage is the short commute.' },
        { en: 'disadvantage', ipa: '/ˌdɪs.ədˈvæn.tɪdʒ/', vi: 'bất lợi / nhược điểm', example: 'A big disadvantage is the high rent.' },
        { en: 'convenient', ipa: '/kənˈviːn.jənt/', vi: 'tiện lợi', example: 'The subway is very convenient.' },
        { en: 'peaceful', ipa: '/ˈpiːs.fəl/', vi: 'yên bình', example: 'The suburbs feel much more peaceful.' },
      ],
      patterns: [
        {
          en: 'One advantage of [the city] is that [it is convenient].',
          vi: 'Một ưu điểm của [thành phố] là [nó rất tiện lợi].',
        },
      ],
      pronunciation: [
        {
          sound: 'advantage /ədˈvæn.tɪdʒ/',
          tip: { vi: 'Nhấn âm VÁN: ợt-VÁN-tịch.', en: 'Stress VAN in ad-VAN-tage.' },
          example: 'advantage · disadvantage · convenient',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'In my opinion, living downtown is the most convenient choice.' },
        { speaker: 'B', text: 'I agree, that’s a big advantage. Still, the rent is crazy!' },
        { speaker: 'A', text: 'True, high rent is a real disadvantage.' },
        { speaker: 'B', text: 'Personally, I prefer a peaceful neighborhood even with a longer ride.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and complete the quiz.' },
      ],
      voicePromptEn: 'One advantage of the city is convenience, but high rent is a disadvantage.',
      voicePromptVi: 'Một ưu điểm của thành phố là sự tiện lợi, nhưng tiền thuê cao là nhược điểm.',
      nextDayTeaser: { vi: 'Ngày 5: Hỏi ý kiến người khác & giữ cuộc trò chuyện tự nhiên!', en: 'Day 5: Asking for someone’s opinion!' },
      listeningQuiz: {
        instruction: { vi: 'Xác định nhược điểm được nhắc đến.', en: 'Identify the disadvantage mentioned.' },
        items: [
          {
            id: 'w67d4-q1',
            question: { vi: 'Nhược điểm của việc sống ở trung tâm là gì?', en: 'What disadvantage of living downtown is mentioned?' },
            options: ['Ít quán ăn', 'Tiền thuê nhà cao', 'Đường quá tối'],
            correctIndex: 1,
            explanation: { vi: 'Cả hai đều nhắc đến "high rent" (tiền thuê cao).', en: 'Both mention high rent as a disadvantage.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'asking-for-opinions',
      title: { vi: 'Hỏi ý kiến người khác thật tự nhiên', en: 'Asking for Opinions Smoothly' },
      subtitle: { vi: 'What do you think?, How do you feel about…?', en: 'Invite others into the conversation' },
      goal: {
        vi: 'Biết cách hỏi ngược lại ý kiến của đối phương để cuộc nói chuyện hai chiều hơn.',
        en: 'Ask for your partner’s opinion naturally to keep dialogue flowing.',
      },
      intro: {
        vi: 'Nói xong ý mình rồi thì hỏi lại bạn đối diện thế nào? Hôm nay bạn luyện 3 câu hỏi mở cực kỳ hay dùng!',
        en: 'After sharing your view, invite the other person in with 3 everyday questions!',
      },
      vocab: [
        { en: 'What do you think?', ipa: '/wʌt duː juː θɪŋk/', vi: 'Bạn nghĩ sao?', example: 'I like the blue design. What do you think?' },
        { en: 'How do you feel about', ipa: '/haʊ duː juː fiːl əˈbaʊt/', vi: 'Bạn cảm thấy thế nào về…', example: 'How do you feel about working Saturdays?' },
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'cũng hợp lý / đồng ý vậy', example: 'Fair enough, let’s try your way.' },
      ],
      patterns: [
        {
          en: 'How do you feel about [trying a new café today]?',
          vi: 'Bạn thấy thế nào về việc [thử một quán cà phê mới hôm nay]?',
        },
        {
          en: 'What do you think about [this plan]?',
          vi: 'Bạn nghĩ sao về [kế hoạch này]?',
        },
      ],
      pronunciation: [
        {
          sound: 'What do you /wʌt dʒə/',
          tip: { vi: 'Khi nói nhanh, "do you" nối nhẹ thành /dʒə/: What-jơ think?', en: 'In fast speech, "do you" links smoothly: What-ja think?' },
          example: 'What do you think? · How do you feel?',
        },
      ],
      audioLines: [
        'I think the afternoon slot is better. What do you think?',
        'How do you feel about taking the train instead of driving?',
        'Fair enough! Let’s go with your suggestion.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu hỏi và phản hồi theo nhịp tự nhiên.', en: 'Read the 3 prompts aloud at a natural pace.' },
      ],
      voicePromptEn: 'I think we should order pizza tonight. What do you think? How do you feel about that?',
      voicePromptVi: 'Mình nghĩ tối nay nên gọi pizza. Bạn nghĩ sao? Bạn thấy thế nào về ý đó?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nêu ý kiến & đồng ý khéo!', en: 'Day 6: Speed Drill on opinions & polite replies!' },
    },
    {
      dayNumber: 6,
      slug: 'opinions-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nêu ý kiến & Đồng ý khéo', en: 'Speed Drill: Opinions & Polite Replies' },
      subtitle: { vi: 'Trả lời trong 4–5 giây với mẫu câu A1→A2', en: 'Respond in 4–5 seconds using opinion frames' },
      goal: {
        vi: 'Phản xạ nhanh khi được hỏi quan điểm, biết đồng ý hoặc phản đối nhẹ nhàng.',
        en: 'React quickly when asked for your opinion, agreeing or softening disagreement.',
      },
      intro: {
        vi: 'Luyện tốc độ 4 tình huống giao tiếp công sở & đời sống!',
        en: 'Practice 4 fast-paced work and daily-life opinion prompts!',
      },
      vocab: [
        { en: 'definitely', ipa: '/ˈdef.ə.nət.li/', vi: 'chắc chắn rồi', example: 'Definitely! That saves us an hour.' },
      ],
      patterns: [
        {
          en: 'I see your point, but personally I think…',
          vi: 'Tôi hiểu ý bạn, nhưng cá nhân tôi nghĩ…',
        },
      ],
      pronunciation: [
        {
          sound: 'definitely /ˈdef.ə.nət.li/',
          tip: { vi: 'Nhấn âm đầu DÉF: DÉF-ơ-nợt-li (không đọc là đì-fai-nai-tờ-li).', en: 'Stress DEF in DEF-i-nite-ly.' },
          example: 'definitely · personally · in my opinion',
        },
      ],
      audioLines: [
        'In my opinion, short meetings are better. I totally agree!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill trong thời gian mục tiêu.', en: 'Complete all 4 Speed Drill prompts within the target time.' },
      ],
      voicePromptEn: "That's a good point, and I totally agree. Personally, I think it makes sense.",
      voicePromptVi: 'Đó là một ý hay và tôi hoàn toàn đồng ý. Cá nhân tôi thấy rất hợp lý.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thảo luận chọn phương án làm việc nhóm!', en: 'Day 7: Role-play discussing team plans!' },
      speedDrill: [
        { id: 'w67-sd1', promptEn: 'Share your opinion about morning workouts.', promptVi: 'Nêu ý kiến của bạn về việc tập thể dục buổi sáng.', sampleAnswerEn: 'In my opinion, morning workouts give me more energy.', sampleAnswerVi: 'Theo tôi, tập buổi sáng giúp tôi có nhiều năng lượng hơn.', targetSeconds: 5 },
        { id: 'w67-sd2', promptEn: 'Agree strongly with a teammate’s idea.', promptVi: 'Đồng ý nhiệt tình với ý kiến của đồng nghiệp.', sampleAnswerEn: "That's a great point! I totally agree with you.", sampleAnswerVi: 'Ý hay quá! Tôi hoàn toàn đồng ý với bạn.', targetSeconds: 4 },
        { id: 'w67-sd3', promptEn: 'Disagree politely about eating fast food every day.', promptVi: 'Không đồng ý khéo về việc ăn đồ ăn nhanh mỗi ngày.', sampleAnswerEn: "I see your point, but I'm not sure that's healthy.", sampleAnswerVi: 'Tôi hiểu ý bạn, nhưng tôi không chắc như vậy tốt cho sức khỏe.', targetSeconds: 5 },
        { id: 'w67-sd4', promptEn: 'Ask your friend what they think about a movie.', promptVi: 'Hỏi bạn mình nghĩ sao về một bộ phim.', sampleAnswerEn: 'I loved the ending. What do you think about it?', sampleAnswerVi: 'Mình rất thích đoạn kết. Bạn nghĩ sao về nó?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week67-roleplay',
      title: { vi: 'Nhập vai: Thảo luận kế hoạch cuối tuần cùng bạn', en: 'Role-Play: Sharing Opinions with a Friend' },
      subtitle: { vi: 'Hội thoại 4 lượt: nêu ý kiến, đồng ý & phản hồi khéo', en: '4-turn opinion & agreement dialogue' },
      goal: {
        vi: 'Trao đổi quan điểm hai chiều với bạn về kế hoạch cuối tuần một cách lịch sự.',
        en: 'Exchange opinions smoothly about weekend plans.',
      },
      intro: {
        vi: 'Cùng bạn thân Alex bàn xem cuối tuần này nên đi leo núi hay ở thành phố đi bảo tàng nhé!',
        en: 'Chat with your friend Alex to decide between hiking or visiting a museum this weekend!',
      },
      vocab: [
        { en: 'sound good', ipa: '/saʊnd ɡʊd/', vi: 'nghe ổn đấy', example: 'That sounds good to me!' },
      ],
      patterns: [
        {
          en: 'In my opinion, [hiking] is great. What do you think?',
          vi: 'Theo mình, [đi leo núi] rất tuyệt. Bạn nghĩ sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'sounds good',
          tip: { vi: 'Nhớ âm /z/ ở cuối "sounds": sao-z gút.', en: 'Keep the /z/ ending on sounds.' },
          example: 'sounds good · fair enough · totally agree',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! What do you think we should do this Sunday?' },
        { speaker: 'B', text: 'In my opinion, a morning hike would be really refreshing.' },
        { speaker: 'A', text: 'I see your point, but the weather might be hot. How about a museum?' },
        { speaker: 'B', text: 'Fair enough! A museum sounds good, and we can grab lunch after.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Alex và tự chấm điểm.', en: 'Complete the 4-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'In my opinion, a morning hike is great. Fair enough, a museum sounds good too!',
      voicePromptVi: 'Theo mình đi leo núi buổi sáng rất tuyệt. Cũng hợp lý đấy, đi bảo tàng nghe cũng ổn!',
      nextDayTeaser: { vi: 'Tuần 68: Đưa ra lời khuyên & Đề xuất (should / why don’t we)!', en: 'Week 68: Giving Advice & Suggestions!' },
      rolePlay: {
        scenario: { vi: 'Thảo luận kế hoạch cuối tuần cùng người bạn Alex.', en: 'Discussing weekend plans with your friend Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I think we should go to the crowded night market on Sunday. What do you think?', vi: 'Này! Mình nghĩ Chủ nhật nên đi chợ đêm đông vui. Bạn nghĩ sao?' },
          { speaker: 'learner', en: "I see your point, but personally I prefer somewhere quieter. In my opinion, a morning hike is better.", vi: 'Mình hiểu ý bạn, nhưng cá nhân mình thích chỗ yên tĩnh hơn. Theo mình đi leo núi sáng tốt hơn.' },
          { speaker: 'partner', en: 'Oh, good point! The night market can be really noisy. How do you feel about a picnic in the park instead?', vi: 'Ồ, ý hay đấy! Chợ đêm đúng là hơi ồn. Bạn thấy đi dã ngoại ở công viên thay thế thì sao?' },
          { speaker: 'learner', en: 'I totally agree! A picnic sounds great and peaceful.', vi: 'Mình hoàn toàn đồng ý! Dã ngoại nghe vừa tuyệt vừa yên bình.' },
        ],
      },
      rubricCriteria: [
        { id: 'w67-c1', label: { vi: 'Nêu ý kiến bằng In my opinion / Personally', en: 'Shared opinion with In my opinion / Personally' }, description: { vi: 'Tự đánh giá độ tự nhiên khi mở đầu ý kiến.', en: 'Self-assess naturalness when stating your view.' }, maxPoints: 5 },
        { id: 'w67-c2', label: { vi: 'Phản hồi khéo bằng I see your point / I totally agree', en: 'Responded politely with I see your point / I totally agree' }, description: { vi: 'Tự đánh giá cách đồng ý hoặc bất đồng lịch sự.', en: 'Self-assess polite agreement and softening.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_68 = buildWeekLessons({
  weekNumber: 68,
  level: 'Level A1→A2',
  weekTitleVi: 'Đưa ra lời khuyên & Đề xuất',
  weekTitleEn: 'Giving Advice & Suggestions',
  days: [
    {
      dayNumber: 1,
      slug: 'should-shouldnt-advice',
      title: { vi: 'Khuyên nhủ nhẹ nhàng với Should & Shouldn’t', en: 'Giving Gentle Advice with Should' },
      subtitle: { vi: 'should, shouldn’t, take a break, get enough sleep', en: 'Give helpful advice without sounding bossy' },
      goal: {
        vi: 'Dùng đúng cấu trúc S + should / shouldn’t + V-nguyên thể để khuyên bạn bè.',
        en: 'Use should / shouldn’t + base verb accurately to advise friends.',
      },
      intro: {
        vi: 'Khi bạn bè mệt mỏi, lo lắng hay phân vân, "should" là trợ thủ đắc lực nhất để bạn đưa ra lời khuyên chân thành.',
        en: 'When a friend feels tired or stuck, "should" helps you give warm, practical advice.',
      },
      vocab: [
        { en: 'should', ipa: '/ʃʊd/', vi: 'nên', example: 'You should drink more water.' },
        { en: "shouldn't", ipa: '/ˈʃʊd.ənt/', vi: 'không nên', example: "You shouldn't skip breakfast." },
        { en: 'take a break', ipa: '/teɪk ə breɪk/', vi: 'nghỉ giải lao một chút', example: 'You should take a ten-minute break.' },
        { en: 'get enough sleep', ipa: '/ɡet ɪˈnʌf sliːp/', vi: 'ngủ đủ giấc', example: 'Everyone should get enough sleep.' },
        { en: 'stress out', ipa: '/stres aʊt/', vi: 'căng thẳng quá mức', example: "Don't stress out before the test." },
      ],
      patterns: [
        {
          en: 'You should [take a short break] and [drink some water].',
          vi: 'Bạn nên [nghỉ ngơi một chút] và [uống thêm nước].',
        },
        {
          en: "You shouldn't [stay up too late] on [weekdays].",
          vi: 'Bạn không nên [thức quá khuya] vào [các ngày trong tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'should /ʃʊd/ · shouldn’t /ˈʃʊd.ənt/',
          tip: { vi: 'Chữ L trong should hoàn toàn câm! Đọc là "shút", không đọc "shun-đờ".', en: 'The L in should is silent: /ʃʊd/.' },
          example: 'should · shouldn’t · take a break',
        },
      ],
      audioLines: [
        'You look tired today. You should go to bed early tonight.',
        "You shouldn't drink coffee after 4 p.m.",
        'Maybe you should take a short break from your screen.',
        'If your back hurts, you should stretch every hour.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 lời khuyên và để ý âm L câm trong "should".', en: 'Listen to the 4 advice lines and notice the silent L in should.' },
        { vi: 'Thu âm 1 lời khuyên cho người hay thức khuya.', en: 'Record one piece of advice for someone staying up late.' },
      ],
      voicePromptEn: "You look tired. You should take a break, and you shouldn't stay up too late tonight.",
      voicePromptVi: 'Trông bạn mệt rồi. Bạn nên nghỉ một chút và tối nay không nên thức quá khuya.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại xin lời khuyên khi mất ngủ & áp lực!', en: 'Day 2: Listening to a friend asking for advice!' },
    },
    {
      dayNumber: 2,
      slug: 'asking-for-advice-listening',
      title: { vi: 'Nghe sâu: Xin lời khuyên khi gặp vấn đề', en: 'Deep Listening: Asking for Advice' },
      subtitle: { vi: 'What should I do?, If I were you…', en: 'Catch problems and advice in natural dialogue' },
      goal: {
        vi: 'Nghe hiểu vấn đề của người nói và lời khuyên được đưa ra.',
        en: 'Understand the speaker’s problem and the recommended solution.',
      },
      intro: {
        vi: 'Nghe Linh tâm sự với đồng nghiệp về việc khó tập trung vào buổi chiều nhé.',
        en: 'Listen to Linh asking a coworker for advice about afternoon fatigue.',
      },
      vocab: [
        { en: 'If I were you', ipa: '/ɪf aɪ wɝː juː/', vi: 'Nếu tôi là bạn thì…', example: 'If I were you, I would take a walk.' },
        { en: 'focus', ipa: '/ˈfoʊ.kəs/', vi: 'tập trung', example: 'I cannot focus after lunch.' },
        { en: 'energy', ipa: '/ˈen.ɚ.dʒi/', vi: 'năng lượng', example: 'A quick walk gives me energy.' },
        { en: 'try', ipa: '/traɪ/', vi: 'thử', example: 'You should try eating a lighter lunch.' },
      ],
      patterns: [
        {
          en: 'What should I do about [feeling sleepy after lunch]?',
          vi: 'Mình nên làm gì về việc [buồn ngủ sau bữa trưa] đây?',
        },
        {
          en: 'If I were you, I would [go for a 10-minute walk].',
          vi: 'Nếu mình là bạn, mình sẽ [đi bộ 10 phút].',
        },
      ],
      pronunciation: [
        {
          sound: 'energy /ˈen.ɚ.dʒi/',
          tip: { vi: 'Nhấn âm đầu ÉN: ÉN-ơ-ji.', en: 'Stress EN in EN-er-gy.' },
          example: 'If I were you · focus · energy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I always feel sleepy at 2 p.m. What should I do?' },
        { speaker: 'B', text: 'If I were you, I would eat a lighter lunch with more veggies.' },
        { speaker: 'A', text: 'That makes sense. Anything else?' },
        { speaker: 'B', text: 'You should also step outside for five minutes of fresh air.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và chọn đáp án đúng.', en: 'Listen twice and answer the check.' },
      ],
      voicePromptEn: 'What should I do? If I were you, I would eat a lighter lunch and get fresh air.',
      voicePromptVi: 'Mình nên làm gì đây? Nếu mình là bạn, mình sẽ ăn trưa nhẹ hơn và ra ngoài hít thở không khí.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách đề xuất kế hoạch với Why don’t we / Let’s!', en: 'Day 3: Making suggestions with Why don’t we & How about!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn 2 lời khuyên được nhắc đến.', en: 'Identify the advice given.' },
        items: [
          {
            id: 'w68d2-q1',
            question: { vi: 'Người B khuyên người A làm gì để đỡ buồn ngủ lúc 2 giờ chiều?', en: 'What does Speaker B suggest for 2 p.m. sleepiness?' },
            options: ['Uống hai ly cà phê', 'Ăn trưa nhẹ hơn và ra ngoài hít thở', 'Ngủ trưa 2 tiếng'],
            correctIndex: 1,
            explanation: { vi: 'B khuyên: "eat a lighter lunch" và "step outside for five minutes of fresh air."', en: 'Speaker B suggests a lighter lunch and 5 minutes of fresh air.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'making-suggestions-listening',
      title: { vi: 'Nghe sâu: Đề xuất ý tưởng (Why don’t we / How about)', en: 'Deep Listening: Making Suggestions' },
      subtitle: { vi: 'Why don’t we…?, How about + V-ing?, Let’s…', en: 'Recognize 3 ways to propose plans' },
      goal: {
        vi: 'Nghe nhận ra các lời đề xuất và cách đồng ý hoặc đổi phương án.',
        en: 'Catch suggestions and whether the other person accepts or adjusts them.',
      },
      intro: {
        vi: 'Cùng nghe hai người bạn lên kế hoạch cho tối thứ Sáu sau giờ làm!',
        en: 'Listen to two friends planning their Friday evening after work!',
      },
      vocab: [
        { en: 'Why don’t we', ipa: '/waɪ doʊnt wiː/', vi: 'Hay là chúng ta…', example: "Why don't we cook dinner together?" },
        { en: 'How about', ipa: '/haʊ əˈbaʊt/', vi: 'Còn việc… thì sao?', example: 'How about watching a comedy?' },
        { en: 'instead of', ipa: '/ɪnˈsted əv/', vi: 'thay vì', example: 'Let’s walk instead of taking a taxi.' },
      ],
      patterns: [
        {
          en: "Why don't we [try that new noodle place]?",
          vi: 'Hay là chúng ta [thử quán mì mới kia] nhé?',
        },
        {
          en: 'How about [going at 6:30] instead?',
          vi: 'Thế [đi lúc 6:30] thay vào đó thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'Why don’t we',
          tip: { vi: 'Nối nhẹ "don’t we": Why-đôn-wi (âm T ở don’t nuốt nhẹ).', en: 'Link "don’t we" smoothly with a soft /t/.' },
          example: 'Why don’t we · How about · instead of',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "It's Friday! Why don't we go out for dinner tonight?" },
        { speaker: 'B', text: 'Great idea! How about trying the Thai restaurant near the park?' },
        { speaker: 'A', text: "I'd love that. Should we meet at 6:00 or 6:30?" },
        { speaker: 'B', text: "Let's meet at 6:30 so we don't have to rush." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz below.' },
      ],
      voicePromptEn: "Why don't we go out tonight? How about trying the Thai place at 6:30?",
      voicePromptVi: 'Hay là tối nay chúng ta đi ăn ngoài nhé? Thử quán Thái lúc 6:30 thì sao?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe lời khuyên hữu ích khi chuẩn bị phỏng vấn / thuyết trình!', en: 'Day 4: Advice for a big presentation!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết giờ hẹn.', en: 'Check the final meeting time.' },
        items: [
          {
            id: 'w68d3-q1',
            question: { vi: 'Hai người chốt gặp nhau lúc mấy giờ để khỏi vội?', en: 'What time do they agree to meet so they don’t rush?' },
            options: ['6:00', '6:30', '7:00'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "Let’s meet at 6:30 so we don’t have to rush."', en: 'They agree on 6:30.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'presentation-advice-listening',
      title: { vi: 'Nghe sâu: Lời khuyên trước buổi thuyết trình', en: 'Deep Listening: Advice Before a Presentation' },
      subtitle: { vi: 'practice out loud, slow down, make eye contact', en: 'Follow practical tips for speaking in public' },
      goal: {
        vi: 'Nghe hiểu chuỗi 3 lời khuyên thực tế giúp nói tự tin hơn trước đám đông.',
        en: 'Catch a sequence of 3 practical tips for confident speaking.',
      },
      intro: {
        vi: 'Nam sắp thuyết trình bằng tiếng Anh lần đầu. Nghe chị mentor khuyên Nam nhé!',
        en: 'Nam is giving his first presentation in English. Listen to his mentor’s tips!',
      },
      vocab: [
        { en: 'out loud', ipa: '/aʊt laʊd/', vi: 'thành tiếng / nói to ra', example: 'Practice your intro out loud.' },
        { en: 'slow down', ipa: '/sloʊ daʊn/', vi: 'nói chậm lại', example: 'Remember to slow down when you feel nervous.' },
        { en: 'nervous', ipa: '/ˈnɝː.vəs/', vi: 'hồi hộp / lo lắng', example: 'It is normal to feel nervous.' },
        { en: 'deep breath', ipa: '/diːp breθ/', vi: 'hít thở sâu', example: 'Take a deep breath before you start.' },
      ],
      patterns: [
        {
          en: 'You might want to [practice out loud] before [the meeting].',
          vi: 'Bạn có thể muốn [tập nói thành tiếng] trước [buổi họp].',
        },
      ],
      pronunciation: [
        {
          sound: 'nervous /ˈnɝː.vəs/ · breath /breθ/',
          tip: { vi: 'Nervous nhấn NƠ: NƠ-vợt. Breath kết thúc bằng âm /θ/ thè nhẹ đầu lưỡi.', en: 'Stress NER in NER-vous; end breath with /θ/.' },
          example: 'nervous · deep breath · slow down',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "I'm really nervous about tomorrow's presentation. Any advice?" },
        { speaker: 'B', text: 'First, you should practice your opening out loud twice tonight.' },
        { speaker: 'A', text: 'Okay, what if I speak too fast?' },
        { speaker: 'B', text: 'Take a deep breath and slow down. People will understand you much better.' },
      ],
      missionSteps: [
        { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
      ],
      voicePromptEn: "Take a deep breath and slow down. You should practice out loud twice tonight.",
      voicePromptVi: 'Hãy hít thở sâu và nói chậm lại. Tối nay bạn nên tập nói thành tiếng hai lần.',
      nextDayTeaser: { vi: 'Ngày 5: Phân biệt lời khuyên mềm (Could / Might want to) vs. lời khuyên mạnh!', en: 'Day 5: Soft vs. strong advice!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lời khuyên của mentor.', en: 'Check the mentor’s advice.' },
        items: [
          {
            id: 'w68d4-q1',
            question: { vi: 'Mentor khuyên Nam làm gì tối nay?', en: 'What does the mentor advise Nam to do tonight?' },
            options: ['Viết lại toàn bộ slide', 'Tập nói phần mở đầu thành tiếng 2 lần', 'Không cần tập trước'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "practice your opening out loud twice tonight."', en: 'Practice his opening out loud twice tonight.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'soft-suggestions-practice',
      title: { vi: 'Đề xuất khéo bằng Could & Might want to', en: 'Polite Suggestions with Could & Might' },
      subtitle: { vi: 'We could…, You might want to…, Have you tried…?', en: 'Sound helpful and polite in any situation' },
      goal: {
        vi: 'Dùng được "We could…" và "Have you tried + V-ing?" để gợi ý lịch sự.',
        en: 'Use "We could…" and "Have you tried + V-ing?" for polite suggestions.',
      },
      intro: {
        vi: 'Ngoài "should", người bản xứ rất thích dùng "We could…" hoặc "Have you tried…?" để gợi ý nhẹ nhàng, không áp đặt.',
        en: 'Beyond "should", native speakers love "We could…" and "Have you tried…?" to sound warm and flexible.',
      },
      vocab: [
        { en: 'Have you tried', ipa: '/hæv juː traɪd/', vi: 'Bạn đã thử… chưa?', example: 'Have you tried turning it off and on?' },
        { en: 'might want to', ipa: '/maɪt wɑːnt tuː/', vi: 'có lẽ nên / có thể muốn', example: 'You might want to bring an umbrella.' },
      ],
      patterns: [
        {
          en: 'Have you tried [using a timer] while [studying]?',
          vi: 'Bạn đã thử [dùng đồng hồ bấm giờ] khi [học] chưa?',
        },
        {
          en: 'We could [share a cab] to [save money].',
          vi: 'Chúng ta có thể [đi chung taxi] để [tiết kiệm tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'could /kʊd/ · might /maɪt/',
          tip: { vi: 'Could cũng có âm L câm giống should: /kʊd/.', en: 'Could has a silent L just like should: /kʊd/.' },
          example: 'We could · might want to · Have you tried',
        },
      ],
      audioLines: [
        'Have you tried setting a 20-minute timer for studying?',
        'You might want to check the weather before leaving.',
        'We could split the bill and share two dishes.',
      ],
      missionSteps: [
        { vi: 'Luyện nói 3 mẫu câu gợi ý nhẹ nhàng.', en: 'Practice the 3 gentle suggestion patterns aloud.' },
      ],
      voicePromptEn: 'Have you tried using a timer? You might want to take notes, and we could review together.',
      voicePromptVi: 'Bạn đã thử dùng đồng hồ bấm giờ chưa? Bạn có thể ghi chú lại, và chúng ta có thể ôn cùng nhau.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill đưa ra lời khuyên trong 4 giây!', en: 'Day 6: 4-second Advice Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'advice-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đưa lời khuyên & Đề xuất', en: 'Speed Drill: Advice & Suggestions' },
      subtitle: { vi: 'Phản xạ ngay với should, Why don’t we, If I were you', en: 'Respond fast with advice and suggestions' },
      goal: {
        vi: 'Phản xạ nhanh 4 tình huống khuyên bạn bè và đề xuất kế hoạch.',
        en: 'Respond smoothly to 4 advice and suggestion prompts.',
      },
      intro: {
        vi: 'Sẵn sàng chưa? Hãy trả lời ngay khi thấy tình huống nhé!',
        en: 'Ready? Give your advice or suggestion right away!',
      },
      vocab: [
        { en: 'definitely', ipa: '/ˈdef.ə.nət.li/', vi: 'chắc chắn rồi', example: 'You should definitely rest today.' },
      ],
      patterns: [
        {
          en: "Why don't we…? / You should…",
          vi: 'Hay là chúng ta…? / Bạn nên…',
        },
      ],
      pronunciation: [
        {
          sound: 'should /ʃʊd/',
          tip: { vi: 'Giữ âm /ʃ/ rõ và không đọc âm L.', en: 'Keep /ʃ/ clear and L silent.' },
          example: 'You should · Why don’t we · How about',
        },
      ],
      audioLines: [
        "You should get some rest. Why don't we finish this tomorrow?",
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "You should take a break. Why don't we grab some tea?",
      voicePromptVi: 'Bạn nên nghỉ một lát đi. Hay là chúng ta đi uống trà nhé?',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai tư vấn cho bạn thân đang bị quá tải công việc!', en: 'Day 7: Role-play advising an overworked friend!' },
      speedDrill: [
        { id: 'w68-sd1', promptEn: 'Your friend has a headache from staring at a screen.', promptVi: 'Bạn của bạn bị đau đầu vì nhìn màn hình quá lâu.', sampleAnswerEn: 'You should take a break and rest your eyes.', sampleAnswerVi: 'Bạn nên nghỉ một lát và cho mắt thư giãn.', targetSeconds: 4 },
        { id: 'w68-sd2', promptEn: 'Advise someone not to drink coffee late at night.', promptVi: 'Khuyên ai đó không nên uống cà phê khuya.', sampleAnswerEn: "You shouldn't drink coffee so late at night.", sampleAnswerVi: 'Bạn không nên uống cà phê muộn như vậy.', targetSeconds: 4 },
        { id: 'w68-sd3', promptEn: 'Suggest cooking dinner at home tonight.', promptVi: 'Đề xuất tối nay tự nấu ăn ở nhà.', sampleAnswerEn: "Why don't we cook dinner at home tonight?", sampleAnswerVi: 'Hay là tối nay chúng ta tự nấu ăn ở nhà nhé?', targetSeconds: 4 },
        { id: 'w68-sd4', promptEn: 'Give advice using "If I were you…" for a job interview.', promptVi: 'Khuyên bằng "If I were you…" cho buổi phỏng vấn.', sampleAnswerEn: 'If I were you, I would arrive ten minutes early.', sampleAnswerVi: 'Nếu mình là bạn, mình sẽ đến sớm 10 phút.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week68-roleplay',
      title: { vi: 'Nhập vai: Khuyên bạn cân bằng công việc & nghỉ ngơi', en: 'Role-Play: Advising a Tired Friend' },
      subtitle: { vi: 'Hội thoại 4 lượt: lắng nghe, khuyên nhủ & đề xuất giải pháp', en: '4-turn advice & suggestion dialogue' },
      goal: {
        vi: 'Đưa ra lời khuyên hợp lý và một lời đề xuất cụ thể để giúp bạn mình.',
        en: 'Offer warm advice and a concrete suggestion to help a friend.',
      },
      intro: {
        vi: 'Bạn của bạn tên Maya đang làm việc quá sức và mất ngủ. Hãy lắng nghe và khuyên Maya nhé!',
        en: 'Your friend Maya is overworked and sleeping poorly. Listen and give her helpful advice!',
      },
      vocab: [
        { en: 'balance', ipa: '/ˈbæl.əns/', vi: 'sự cân bằng', example: 'You need a better work-life balance.' },
      ],
      patterns: [
        {
          en: "You shouldn't [work late every night]. Why don't we [go for a walk]?",
          vi: 'Bạn không nên [làm khuya mỗi tối]. Hay là chúng ta [đi dạo] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'balance /ˈbæl.əns/',
          tip: { vi: 'Nhấn âm đầu BÁ: BÁ-lần-x.', en: 'Stress BAL in BAL-ance.' },
          example: 'balance · should · why don’t we',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "I'm exhausted. I worked until midnight all week." },
        { speaker: 'B', text: "You shouldn't work that late! You really need more sleep." },
        { speaker: 'A', text: 'I know, but I have so much to do.' },
        { speaker: 'B', text: "If I were you, I'd stop at 7 p.m. Why don't we go for a walk tonight?" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Maya và tự đánh giá.', en: 'Complete the 4-turn dialogue with Maya and self-rate.' },
      ],
      voicePromptEn: "You shouldn't work until midnight. If I were you, I'd take a break and go for a walk.",
      voicePromptVi: 'Bạn không nên làm việc đến nửa đêm. Nếu mình là bạn, mình sẽ nghỉ ngơi và đi dạo.',
      nextDayTeaser: { vi: 'Tuần 69: So sánh nhất & Lựa chọn phương án tốt nhất (-est / the most)!', en: 'Week 69: Superlatives & Choosing the Best Option!' },
      rolePlay: {
        scenario: { vi: 'Khuyên bạn thân Maya đang bị mệt mỏi vì làm việc quá sức.', en: 'Advising your friend Maya who is exhausted from overworking.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: "I feel so tired lately. I keep checking work emails at 11 p.m. What should I do?", vi: 'Dạo này mình mệt quá. 11 giờ đêm mình vẫn check email công việc. Mình nên làm gì?' },
          { speaker: 'learner', en: "You shouldn't check emails so late! You should turn off notifications after 8 p.m. and get enough sleep.", vi: 'Bạn không nên check email muộn thế! Bạn nên tắt thông báo sau 8 giờ tối và ngủ đủ giấc.' },
          { speaker: 'partner', en: "You're right. I just feel stressed when I sit at home.", vi: 'Bạn nói đúng. Chỉ là ngồi ở nhà mình hay bị căng thẳng.' },
          { speaker: 'learner', en: "If I were you, I would take a break outside. Why don't we go for a relaxing walk tomorrow evening?", vi: 'Nếu mình là bạn, mình sẽ ra ngoài thư giãn. Hay là tối mai chúng ta đi dạo nhé?' },
        ],
      },
      rubricCriteria: [
        { id: 'w68-c1', label: { vi: 'Dùng đúng should / shouldn’t', en: 'Used should / shouldn’t accurately' }, description: { vi: 'Tự đánh giá ngữ pháp và phát âm âm L câm.', en: 'Self-assess grammar and silent L.' }, maxPoints: 5 },
        { id: 'w68-c2', label: { vi: 'Đưa ra đề xuất bằng Why don’t we / If I were you', en: 'Made a clear suggestion with Why don’t we / If I were you' }, description: { vi: 'Tự đánh giá sự tự nhiên khi gợi ý.', en: 'Self-assess naturalness of your suggestion.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_69 = buildWeekLessons({
  weekNumber: 69,
  level: 'Level A1→A2',
  weekTitleVi: 'So sánh nhất & Lựa chọn',
  weekTitleEn: 'Superlatives & Choosing the Best Option',
  days: [
    {
      dayNumber: 1,
      slug: 'short-long-superlatives',
      title: { vi: 'So sánh nhất: The -est & The most…', en: 'Superlatives: The -est & The most' },
      subtitle: { vi: 'the fastest, the cheapest, the most comfortable, the best', en: 'Compare 3+ options to pick the top choice' },
      goal: {
        vi: 'Dùng đúng "the + tính từ ngắn + -est" và "the most + tính từ dài" để chọn phương án tốt nhất.',
        en: 'Use "the + adj-est" and "the most + adj" to identify the top option.',
      },
      intro: {
        vi: 'Từ so sánh hơn (faster, more expensive), tuần 69 nâng cấp lên so sánh nhất: cái nào rẻ nhất, nhanh nhất, tiện nhất để chốt lựa chọn!',
        en: 'Level up from comparatives to superlatives: pick the fastest, cheapest, or most convenient option!',
      },
      vocab: [
        { en: 'the fastest', ipa: '/ðə ˈfæs.tɪst/', vi: 'nhanh nhất', example: 'The express train is the fastest option.' },
        { en: 'the cheapest', ipa: '/ðə ˈtʃiː.pɪst/', vi: 'rẻ nhất', example: 'The bus is the cheapest way to travel.' },
        { en: 'the most convenient', ipa: '/ðə moʊst kənˈviːn.jənt/', vi: 'tiện lợi nhất', example: 'This hotel is the most convenient.' },
        { en: 'the best', ipa: '/ðə best/', vi: 'tốt nhất', example: 'This is the best coffee in town.' },
        { en: 'the worst', ipa: '/ðə wɝːst/', vi: 'tệ nhất', example: 'Monday traffic is the worst.' },
      ],
      patterns: [
        {
          en: '[The subway] is the [fastest] way to get there.',
          vi: '[Tàu điện ngầm] là cách [nhanh nhất] để đến đó.',
        },
        {
          en: 'This one is the most [comfortable] option of all.',
          vi: 'Cái này là lựa chọn [thoải mái] nhất trong tất cả.',
        },
      ],
      pronunciation: [
        {
          sound: 'the -est /ɪst/ · worst /wɝːst/',
          tip: { vi: 'Đuôi -est đọc nhẹ /ɪst/ (không đọc /ét/). Worst đọc là "uớt-xt" (âm /ɝː/).', en: 'Pronounce -est as /ɪst/. Say /wɝːst/ for worst.' },
          example: 'the fastest · the cheapest · the worst',
        },
      ],
      audioLines: [
        'Taking the train is the fastest way to reach the airport.',
        'The corner café has the best iced latte in the neighborhood.',
        'This backpack is the lightest and most comfortable one here.',
        'Friday at 5 p.m. is the worst time to drive downtown.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu so sánh nhất và đọc to theo mẫu.', en: 'Listen to the 4 superlative sentences and repeat.' },
        { vi: 'Thu âm 1 câu nói về quán ăn hoặc phương tiện tốt nhất với bạn.', en: 'Record 1 sentence about your best restaurant or transport.' },
      ],
      voicePromptEn: 'The subway is the fastest and cheapest option. This seat is the most comfortable.',
      voicePromptVi: 'Tàu điện ngầm là lựa chọn nhanh nhất và rẻ nhất. Ghế này là thoải mái nhất.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe so sánh 3 khách sạn để chọn chỗ ở tốt nhất!', en: 'Day 2: Listening to compare 3 hotels!' },
    },
    {
      dayNumber: 2,
      slug: 'comparing-hotels-listening',
      title: { vi: 'Nghe sâu: So sánh 3 lựa chọn khách sạn', en: 'Deep Listening: Comparing 3 Hotels' },
      subtitle: { vi: 'closest, quietest, most expensive, best value', en: 'Pick the best option from 3 choices' },
      goal: {
        vi: 'Nghe và so sánh được 3 lựa chọn dựa trên giá, vị trí và sự thoải mái.',
        en: 'Compare 3 options by price, location, and comfort by ear.',
      },
      intro: {
        vi: 'Nghe hai đồng nghiệp xem 3 khách sạn cho chuyến công tác và chốt phòng hợp lý nhất!',
        en: 'Listen to two coworkers comparing 3 hotels for a business trip!',
      },
      vocab: [
        { en: 'best value', ipa: '/best ˈvæl.juː/', vi: 'đáng tiền nhất', example: 'Hotel B offers the best value.' },
        { en: 'closest', ipa: '/ˈkloʊ.sɪst/', vi: 'gần nhất', example: 'It is the closest hotel to the station.' },
        { en: 'quietest', ipa: '/ˈkwaɪ.ə.tɪst/', vi: 'yên tĩnh nhất', example: 'Room 402 is the quietest.' },
      ],
      patterns: [
        {
          en: 'Option B is not the cheapest, but it is the best value.',
          vi: 'Phương án B không rẻ nhất, nhưng đáng tiền nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'closest /ˈkloʊ.sɪst/ · quietest /ˈkwaɪ.ə.tɪst/',
          tip: { vi: 'Closest đọc âm /s/ (không đọc /z/). Quietest có 3 âm tiết: KWAI-ơ-tịt.', en: 'Use /s/ in closest; 3 syllables in qui-et-est.' },
          example: 'closest · quietest · best value',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hotel A is the cheapest, at seventy dollars a night.' },
        { speaker: 'B', text: 'True, but it is far from the office. Hotel C is the closest.' },
        { speaker: 'A', text: 'Hotel C is also the most expensive! What about Hotel B?' },
        { speaker: 'B', text: 'Hotel B includes breakfast and free Wi-Fi. It is the best value overall.' },
      ],
      missionSteps: [
        { vi: 'Nghe kỹ đặc điểm từng khách sạn và trả lời câu hỏi.', en: 'Listen carefully to each hotel and answer the quiz.' },
      ],
      voicePromptEn: 'Hotel A is the cheapest, Hotel C is the closest, and Hotel B is the best value.',
      voicePromptVi: 'Khách sạn A rẻ nhất, C gần nhất, còn B là đáng tiền nhất.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe chọn gói cước điện thoại / laptop phù hợp nhất!', en: 'Day 3: Choosing the best phone plan or laptop!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn khách sạn phù hợp nhất theo hội thoại.', en: 'Choose the hotel that offers the best value.' },
        items: [
          {
            id: 'w69d2-q1',
            question: { vi: 'Khách sạn nào được đánh giá là đáng tiền nhất (best value)?', en: 'Which hotel is the best value overall?' },
            options: ['Hotel A', 'Hotel B', 'Hotel C'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "Hotel B includes breakfast and free Wi-Fi. It is the best value overall."', en: 'Hotel B includes breakfast and Wi-Fi, making it the best value.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'choosing-tech-listening',
      title: { vi: 'Nghe sâu: Chọn mua sản phẩm tốt nhất', en: 'Deep Listening: Choosing the Best Product' },
      subtitle: { vi: 'lightest, longest battery, most reliable', en: 'Understand product comparisons in a store' },
      goal: {
        vi: 'Nghe hiểu các tiêu chí so sánh nhất khi mua đồ công nghệ hoặc vật dụng.',
        en: 'Understand superlative product features in a store conversation.',
      },
      intro: {
        vi: 'Nghe nhân viên tư vấn cho khách hàng chọn giữa 3 mẫu laptop nhé!',
        en: 'Listen to a store clerk helping a customer compare 3 laptops!',
      },
      vocab: [
        { en: 'lightest', ipa: '/ˈlaɪ.tɪst/', vi: 'nhẹ nhất', example: 'This model is the lightest in the store.' },
        { en: 'most reliable', ipa: '/moʊst rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy nhất', example: 'It is the most reliable brand.' },
        { en: 'battery life', ipa: '/ˈbæt.ɚ.i laɪf/', vi: 'thời lượng pin', example: 'It has the longest battery life.' },
      ],
      patterns: [
        {
          en: 'This model has the [longest battery life] and is the [lightest].',
          vi: 'Mẫu này có [pin lâu nhất] và [nhẹ nhất].',
        },
      ],
      pronunciation: [
        {
          sound: 'reliable /rɪˈlaɪ.ə.bəl/',
          tip: { vi: 'Nhấn âm LAI: rì-LAI-ơ-bồ.', en: 'Stress LI in re-LI-a-ble.' },
          example: 'lightest · most reliable · longest',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I travel a lot. Which laptop is the lightest?' },
        { speaker: 'B', text: 'The Silver Air is the lightest, under one kilogram.' },
        { speaker: 'A', text: 'Nice! Does it have good battery life too?' },
        { speaker: 'B', text: 'Yes, it has the longest battery life—up to fourteen hours!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: 'The Silver Air is the lightest laptop, and it has the longest battery life.',
      voicePromptVi: 'Silver Air là chiếc laptop nhẹ nhất và có thời lượng pin lâu nhất.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe bạn bè kể về trải nghiệm tuyệt nhất & tệ nhất!', en: 'Day 4: Best & worst travel experiences!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông số sản phẩm.', en: 'Check the laptop details.' },
        items: [
          {
            id: 'w69d3-q1',
            question: { vi: 'Pin của chiếc Silver Air dùng được tối đa bao lâu?', en: 'How long is the Silver Air’s battery life?' },
            options: ['10 tiếng', '12 tiếng', '14 tiếng'],
            correctIndex: 2,
            explanation: { vi: 'Nhân viên nói: "up to fourteen hours!"', en: 'Up to 14 hours.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'best-worst-experiences',
      title: { vi: 'Nghe sâu: Kể về trải nghiệm tuyệt nhất (Ever)', en: 'Deep Listening: The Best I’ve Ever Had' },
      subtitle: { vi: 'the best trip ever, the most memorable, the worst delay', en: 'Catch superlatives about life experiences' },
      goal: {
        vi: 'Nghe hiểu cách nhấn mạnh trải nghiệm "nhất từ trước đến nay" với "ever".',
        en: 'Understand superlative life stories using "ever".',
      },
      intro: {
        vi: 'Nghe hai người bạn kể về chuyến du lịch đáng nhớ nhất và sự cố tệ nhất của họ.',
        en: 'Listen to two friends sharing their best trip and worst travel moment.',
      },
      vocab: [
        { en: 'most memorable', ipa: '/moʊst ˈmem.ɚ.ə.bəl/', vi: 'đáng nhớ nhất', example: 'Da Lat was my most memorable trip.' },
        { en: 'ever', ipa: '/ˈev.ɚ/', vi: 'từng có / từ trước tới nay', example: 'That was the best meal ever!' },
        { en: 'friendly', ipa: '/ˈfrend.li/', vi: 'thân thiện', example: 'The locals were the friendliest people.' },
      ],
      patterns: [
        {
          en: 'That was the [best] [trip] I have ever had.',
          vi: 'Đó là [chuyến đi] [tuyệt nhất] tôi từng có.',
        },
      ],
      pronunciation: [
        {
          sound: 'memorable /ˈmem.ɚ.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu MÉM: MÉM-ơ-rơ-bồ.', en: 'Stress MEM in MEM-o-ra-ble.' },
          example: 'most memorable · best ever · friendliest',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What was the best trip you have ever taken?' },
        { speaker: 'B', text: 'Definitely Hoi An! The food was the most delicious, and people were the friendliest.' },
        { speaker: 'A', text: 'Sounds amazing! What about your worst travel moment?' },
        { speaker: 'B', text: 'Waiting six hours at the airport—that was the longest wait ever!' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi.', en: 'Listen twice and answer the question.' },
      ],
      voicePromptEn: 'Hoi An was the most memorable trip I have ever taken. The food was the best!',
      voicePromptVi: 'Hội An là chuyến đi đáng nhớ nhất tôi từng đi. Đồ ăn ở đó ngon nhất luôn!',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu câu chốt lựa chọn cuối cùng (I’ll go with…)!', en: 'Day 5: Making your final choice!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết trải nghiệm.', en: 'Check the experience details.' },
        items: [
          {
            id: 'w69d4-q1',
            question: { vi: 'Sự cố tệ nhất của người B khi đi du lịch là gì?', en: 'What was Speaker B’s worst travel moment?' },
            options: ['Mất hành lý', 'Chờ 6 tiếng ở sân bay', 'Trời mưa cả tuần'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "Waiting six hours at the airport—that was the longest wait ever!"', en: 'Waiting six hours at the airport.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'making-final-choice',
      title: { vi: 'Chốt lựa chọn cuối cùng thật gọn', en: 'Deciding & Explaining Your Choice' },
      subtitle: { vi: "I'll go with…, I prefer…, because it's the most…", en: 'Pick one option and give a clear reason' },
      goal: {
        vi: 'Nói được lựa chọn cuối cùng kèm lý do dùng so sánh nhất.',
        en: 'State your final decision and justify it with a superlative.',
      },
      intro: {
        vi: 'Sau khi so sánh xong, bạn chốt chọn phương án nào? Hãy dùng "I’ll go with…" cực kỳ tự nhiên!',
        en: 'After comparing options, lock in your choice smoothly with "I’ll go with…"!',
      },
      vocab: [
        { en: "I'll go with", ipa: '/aɪl ɡoʊ wɪð/', vi: 'Tôi sẽ chọn', example: "I'll go with the morning flight." },
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung / tổng thể', example: 'Overall, this plan is the smartest.' },
      ],
      patterns: [
        {
          en: "I'll go with [Option B] because it's the [most practical].",
          vi: 'Tôi sẽ chọn [Phương án B] vì nó [thiết thực nhất].',
        },
      ],
      pronunciation: [
        {
          sound: 'overall /ˌoʊ.vɚˈɑːl/',
          tip: { vi: 'Nhấn âm ÓL ở cuối: ôu-vơ-ÓL.', en: 'Stress ALL in o-ver-ALL.' },
          example: "I'll go with · overall · the most practical",
        },
      ],
      audioLines: [
        "I'll go with the green jacket because it's the warmest.",
        "Overall, the 9 a.m. train is the most convenient for us.",
        "Let's pick the window table—it's the quietest spot.",
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu chốt lựa chọn.', en: 'Read the 3 decision sentences aloud.' },
      ],
      voicePromptEn: "Overall, I'll go with the 9 a.m. train because it's the fastest and most convenient.",
      voicePromptVi: 'Nhìn chung, tôi sẽ chọn chuyến tàu 9 giờ sáng vì nó nhanh nhất và tiện lợi nhất.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill so sánh nhất & chốt lựa chọn!', en: 'Day 6: Superlatives Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'superlatives-speed-drill',
      title: { vi: 'Phản xạ nhanh: So sánh nhất & Chốt lựa chọn', en: 'Speed Drill: Superlatives & Choices' },
      subtitle: { vi: 'Dùng the -est / the most trong 4–5 giây', en: 'Compare and choose in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh các tính từ ngắn, dài và bất quy tắc (best, worst).',
        en: 'Produce short, long, and irregular superlatives rapidly.',
      },
      intro: {
        vi: '4 tình huống chọn lựa thực tế — trả lời gọn và đúng ngữ pháp nhé!',
        en: '4 real-life choice prompts—keep your answers crisp and accurate!',
      },
      vocab: [
        { en: 'the closest', ipa: '/ðə ˈkloʊ.sɪst/', vi: 'gần nhất', example: 'That supermarket is the closest.' },
      ],
      patterns: [
        {
          en: "I'll go with… because it's the…",
          vi: 'Tôi sẽ chọn… vì nó là… nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'the best · the most',
          tip: { vi: 'Nhớ luôn có "the" trước so sánh nhất.', en: 'Always include "the" before superlatives.' },
          example: 'the best · the fastest · the most comfortable',
        },
      ],
      audioLines: [
        "I'll go with the blue shoes because they are the most comfortable.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "This café is the closest, and it has the best iced coffee in town.",
      voicePromptVi: 'Quán cà phê này gần nhất và có cà phê đá ngon nhất khu này.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai cùng bạn chọn quán ăn & chốt bàn!', en: 'Day 7: Role-play choosing the best restaurant!' },
      speedDrill: [
        { id: 'w69-sd1', promptEn: 'Say which transport is the fastest in your city.', promptVi: 'Nói phương tiện nào nhanh nhất ở thành phố bạn.', sampleAnswerEn: 'The motorbike is the fastest way around my city.', sampleAnswerVi: 'Xe máy là cách đi nhanh nhất ở thành phố mình.', targetSeconds: 4 },
        { id: 'w69-sd2', promptEn: 'Choose the most comfortable chair and explain why.', promptVi: 'Chọn chiếc ghế thoải mái nhất và giải thích.', sampleAnswerEn: "I'll go with this chair because it's the most comfortable.", sampleAnswerVi: 'Tôi chọn ghế này vì nó thoải mái nhất.', targetSeconds: 5 },
        { id: 'w69-sd3', promptEn: 'Name the best season to visit your hometown.', promptVi: 'Nêu mùa đẹp nhất để thăm quê bạn.', sampleAnswerEn: 'Autumn is the best season to visit my hometown.', sampleAnswerVi: 'Mùa thu là mùa đẹp nhất để thăm quê mình.', targetSeconds: 4 },
        { id: 'w69-sd4', promptEn: 'Pick the cheapest hotel from 3 options.', promptVi: 'Chọn khách sạn rẻ nhất trong 3 lựa chọn.', sampleAnswerEn: 'Hotel A is the cheapest option, so let’s book it.', sampleAnswerVi: 'Khách sạn A là lựa chọn rẻ nhất, vậy mình đặt nhé.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week69-roleplay',
      title: { vi: 'Nhập vai: Chọn nhà hàng tốt nhất cho buổi tiệc', en: 'Role-Play: Picking the Best Restaurant' },
      subtitle: { vi: 'Hội thoại 4 lượt so sánh giá, vị trí & chốt quán', en: '4-turn superlative comparison dialogue' },
      goal: {
        vi: 'So sánh các lựa chọn và chốt quán ăn hợp lý nhất cùng đồng nghiệp.',
        en: 'Compare options and agree on the best restaurant with a coworker.',
      },
      intro: {
        vi: 'Cùng đồng nghiệp Jordan chọn 1 trong 3 quán ăn cho bữa trưa team tuần này!',
        en: 'Help your coworker Jordan pick 1 of 3 restaurants for this week’s team lunch!',
      },
      vocab: [
        { en: 'everyone’s favorite', ipa: '/ˈev.ri.wʌnz ˈfeɪ.vər.ɪt/', vi: 'được mọi người thích nhất', example: 'Pasta House is everyone’s favorite.' },
      ],
      patterns: [
        {
          en: "It's not the cheapest, but it's the closest and most comfortable.",
          vi: 'Nó không rẻ nhất, nhưng gần nhất và thoải mái nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'comfortable /ˈkʌm.fɚ.tə.bəl/',
          tip: { vi: 'Đọc gọn 3–4 âm: CĂM-fơ-tơ-bồ (không đọc com-for-tay-bồ).', en: 'Say COMF-ter-ble, not com-for-ta-ble.' },
          example: 'comfortable · closest · best value',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We have three choices for team lunch: Taco Spot, Green Bowl, or River Bistro.' },
        { speaker: 'B', text: 'Taco Spot is the cheapest, right?' },
        { speaker: 'A', text: 'Yes, but Green Bowl is the closest to our office.' },
        { speaker: 'B', text: "Let's go with Green Bowl! It's the most convenient and has the best salads." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Jordan.', en: 'Complete the 4-turn role-play with Jordan.' },
      ],
      voicePromptEn: "Let's go with Green Bowl. It's the closest to our office and the most convenient!",
      voicePromptVi: 'Mình chọn Green Bowl đi. Nó gần văn phòng nhất và tiện lợi nhất!',
      nextDayTeaser: { vi: 'Tuần 70: Số lượng & Định lượng (too much/many, enough, a few/little)!', en: 'Week 70: Quantifiers: too much/many, enough, a few/little!' },
      rolePlay: {
        scenario: { vi: 'Chọn nhà hàng cho bữa trưa nhóm cùng đồng nghiệp Jordan.', en: 'Choosing a team lunch spot with coworker Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! For Friday team lunch, should we book Taco Spot, Green Bowl, or River Bistro?', vi: 'Này! Bữa trưa nhóm thứ Sáu mình nên đặt Taco Spot, Green Bowl hay River Bistro?' },
          { speaker: 'learner', en: 'Taco Spot is the cheapest, but Green Bowl is the closest to our office.', vi: 'Taco Spot rẻ nhất, nhưng Green Bowl thì gần văn phòng mình nhất.' },
          { speaker: 'partner', en: 'True! River Bistro is the most expensive anyway. Which one has the best seating for ten people?', vi: 'Đúng rồi! River Bistro đắt nhất rồi. Quán nào có chỗ ngồi tốt nhất cho 10 người?' },
          { speaker: 'learner', en: "Green Bowl is the most comfortable for a big group. I'll go with Green Bowl!", vi: 'Green Bowl thoải mái nhất cho nhóm đông đấy. Mình chọn Green Bowl nhé!' },
        ],
      },
      rubricCriteria: [
        { id: 'w69-c1', label: { vi: 'Dùng đúng the -est & the most', en: 'Used the -est & the most accurately' }, description: { vi: 'Tự đánh giá dạng so sánh nhất ngắn và dài.', en: 'Self-assess short and long superlatives.' }, maxPoints: 5 },
        { id: 'w69-c2', label: { vi: 'Chốt lựa chọn kèm lý do rõ ràng', en: 'Stated final choice with a clear reason' }, description: { vi: 'Tự đánh giá câu chốt lựa chọn.', en: 'Self-assess your final decision.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_70 = buildWeekLessons({
  weekNumber: 70,
  level: 'Level A1→A2',
  weekTitleVi: 'Số lượng & Định lượng',
  weekTitleEn: 'Quantifiers: too much/many, enough, a few/little',
  days: [
    {
      dayNumber: 1,
      slug: 'too-much-too-many-enough',
      title: { vi: 'Quá nhiều & Đủ: Too much / Too many / Enough', en: 'Too Much, Too Many & Enough' },
      subtitle: { vi: 'too much sugar, too many emails, enough time', en: 'Talk about quantities accurately' },
      goal: {
        vi: 'Phân biệt danh từ không đếm được (too much) và đếm được số nhiều (too many), cùng cách dùng "enough".',
        en: 'Distinguish uncountable (too much) vs. plural countable (too many) nouns and use enough.',
      },
      intro: {
        vi: 'Nói về tiền, thời gian, cà phê hay công việc đều cần định lượng chuẩn. Tuần 70 giúp bạn không còn nhầm "much" và "many"!',
        en: 'Talking about time, money, coffee, or tasks requires accurate quantifiers. Master much, many, and enough this week!',
      },
      vocab: [
        { en: 'too much', ipa: '/tuː mʌtʃ/', vi: 'quá nhiều (không đếm được)', example: 'There is too much sugar in this tea.' },
        { en: 'too many', ipa: '/tuː ˈmen.i/', vi: 'quá nhiều (đếm được)', example: 'I have too many unread emails.' },
        { en: 'enough', ipa: '/ɪˈnʌf/', vi: 'đủ', example: 'Do we have enough chairs for everyone?' },
        { en: 'not enough', ipa: '/nɑːt ɪˈnʌf/', vi: 'không đủ', example: "There isn't enough time today." },
        { en: 'plenty of', ipa: '/ˈplen.ti əv/', vi: 'rất nhiều / dư dả', example: 'We have plenty of water.' },
      ],
      patterns: [
        {
          en: 'There is too much [noise], and there are too many [cars].',
          vi: 'Có quá nhiều [tiếng ồn] và quá nhiều [xe cộ].',
        },
        {
          en: 'We have enough [time] / We don’t have enough [cups].',
          vi: 'Chúng ta có đủ [thời gian] / Chúng ta không có đủ [cốc].',
        },
      ],
      pronunciation: [
        {
          sound: 'enough /ɪˈnʌf/',
          tip: { vi: 'Đuôi -gh trong enough đọc thành âm /f/: ì-NẮF.', en: 'The -gh in enough sounds like /f/: e-NOUGH.' },
          example: 'enough · too much · too many',
        },
      ],
      audioLines: [
        'I drank too much coffee this morning.',
        'There are too many meetings on Tuesday.',
        'Do you have enough money for the bus ticket?',
        "Don't worry, we have plenty of time before the train leaves.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý danh từ đếm được / không đếm được.', en: 'Listen to the 4 examples and note countable vs. uncountable nouns.' },
        { vi: 'Thu âm 2 câu dùng too much và too many.', en: 'Record 2 sentences using too much and too many.' },
      ],
      voicePromptEn: "I have too many emails today, and there isn't enough time. Don't add too much sugar.",
      voicePromptVi: 'Hôm nay tôi có quá nhiều email mà không đủ thời gian. Đừng cho quá nhiều đường nhé.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kiểm tra tủ lạnh & danh sách đi chợ!', en: 'Day 2: Listening to a kitchen inventory check!' },
    },
    {
      dayNumber: 2,
      slug: 'kitchen-inventory-listening',
      title: { vi: 'Nghe sâu: Kiểm tra đồ ăn & thiếu gì mua nấy', en: 'Deep Listening: Kitchen Inventory Check' },
      subtitle: { vi: 'a few eggs, a little milk, not enough rice', en: 'Catch exact quantities before shopping' },
      goal: {
        vi: 'Nghe phân biệt món nào còn đủ, món nào chỉ còn một ít (a few / a little) hoặc hết sạch.',
        en: 'Catch what is plenty, what is low (a few / a little), and what is out.',
      },
      intro: {
        vi: 'Nghe hai vợ chồng kiểm tra tủ lạnh trước khi đi siêu thị cuối tuần nhé!',
        en: 'Listen to a couple checking the fridge before their weekend grocery run!',
      },
      vocab: [
        { en: 'a few', ipa: '/ə fjuː/', vi: 'một vài (đếm được)', example: 'We still have a few apples.' },
        { en: 'a little', ipa: '/ə ˈlɪt.əl/', vi: 'một chút (không đếm được)', example: 'There is a little milk left.' },
        { en: 'almost out of', ipa: '/ˈɑːl.moʊst aʊt əv/', vi: 'sắp hết', example: 'We are almost out of cooking oil.' },
      ],
      patterns: [
        {
          en: 'We only have a few [eggs] and a little [butter] left.',
          vi: 'Chúng ta chỉ còn một vài [quả trứng] và một chút [bơ].',
        },
      ],
      pronunciation: [
        {
          sound: 'a few /ə fjuː/ · a little /ə ˈlɪt.əl/',
          tip: { vi: 'A few có âm /f/ nhẹ trước /juː/: ơ fiu.', en: 'Link /f/ into /juː/ in a few.' },
          example: 'a few eggs · a little milk · almost out of',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let’s check the fridge before shopping. Do we have enough eggs?' },
        { speaker: 'B', text: 'Only a few—just three left. We should buy a dozen.' },
        { speaker: 'A', text: 'How about milk and rice?' },
        { speaker: 'B', text: 'There is a little milk, so grab a carton. We still have plenty of rice.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn món không cần mua thêm.', en: 'Listen and identify what they do NOT need to buy.' },
      ],
      voicePromptEn: 'We only have a few eggs and a little milk left, but we have plenty of rice.',
      voicePromptVi: 'Chúng ta chỉ còn vài quả trứng và một chút sữa, nhưng gạo thì vẫn còn nhiều.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe nhắc nhở về thời gian & ngân sách dự án!', en: 'Day 3: Budget & time quantifiers at work!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn món đồ còn nhiều, chưa cần mua.', en: 'Choose the item they still have plenty of.' },
        items: [
          {
            id: 'w70d2-q1',
            question: { vi: 'Món nào trong nhà vẫn còn rất nhiều (plenty of)?', en: 'Which item do they still have plenty of?' },
            options: ['Trứng', 'Sữa', 'Gạo'],
            correctIndex: 2,
            explanation: { vi: 'B nói: "We still have plenty of rice."', en: 'Speaker B says they still have plenty of rice.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'time-budget-listening',
      title: { vi: 'Nghe sâu: Quản lý thời gian & ngân sách', en: 'Deep Listening: Time & Budget Limits' },
      subtitle: { vi: 'too much time, not enough budget, a few changes', en: 'Catch quantity limits in a work update' },
      goal: {
        vi: 'Nghe hiểu các giới hạn về thời gian, nhân lực và chi phí trong công việc.',
        en: 'Catch time, staff, and budget constraints in a short meeting.',
      },
      intro: {
        vi: 'Nghe cuộc trao đổi ngắn giữa quản lý và nhân viên về sự kiện cuối tháng.',
        en: 'Listen to a quick check-in about an upcoming team event.',
      },
      vocab: [
        { en: 'budget', ipa: '/ˈbʌdʒ.ɪt/', vi: 'ngân sách', example: 'Our budget is tight this month.' },
        { en: 'several', ipa: '/ˈsev.ɚ.əl/', vi: 'một vài / nhiều', example: 'We have several ideas to test.' },
        { en: 'hardly any', ipa: '/ˈhɑːrd.li ˈen.i/', vi: 'hầu như không có', example: 'There is hardly any space left.' },
      ],
      patterns: [
        {
          en: 'We spent too much [money] on [decorations].',
          vi: 'Chúng ta đã tiêu quá nhiều [tiền] vào [trang trí].',
        },
      ],
      pronunciation: [
        {
          sound: 'budget /ˈbʌdʒ.ɪt/ · several /ˈsev.ɚ.əl/',
          tip: { vi: 'Budget nhấn BẮT: BẮT-jịt. Several đọc gọn 2–3 âm: SÉV-rồ.', en: 'Stress BUD in BUD-get; say SEV-er-al smoothly.' },
          example: 'budget · several · hardly any',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we ready for Friday’s workshop?' },
        { speaker: 'B', text: 'Almost! We have enough chairs, but too many people signed up for snacks.' },
        { speaker: 'A', text: 'Do we have enough budget to order more fruit?' },
        { speaker: 'B', text: 'Yes, we have a little money left, and it only takes a few minutes to order.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and answer the check.' },
      ],
      voicePromptEn: 'We have enough chairs, a little budget left, and only a few minutes to order.',
      voicePromptVi: 'Chúng ta có đủ ghế, còn một chút ngân sách, và chỉ mất vài phút để đặt thêm.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe thói quen ăn uống & cân bằng dinh dưỡng!', en: 'Day 4: Listening about daily diet quantities!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra tình hình chuẩn bị sự kiện.', en: 'Check the event prep status.' },
        items: [
          {
            id: 'w70d3-q1',
            question: { vi: 'Họ có đủ ngân sách để đặt thêm trái cây không?', en: 'Do they have enough budget to order more fruit?' },
            options: ['Không, hết sạch tiền rồi', 'Có, vẫn còn một chút tiền', 'Phải xin thêm sếp'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "Yes, we have a little money left..."', en: 'Yes, they have a little money left.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'diet-quantifiers-listening',
      title: { vi: 'Nghe sâu: Thói quen ăn uống & Lượng vừa đủ', en: 'Deep Listening: Daily Diet Quantities' },
      subtitle: { vi: 'too much salt, too many snacks, enough water', en: 'Track healthy vs. unhealthy amounts' },
      goal: {
        vi: 'Nghe nhận ra những thứ người nói dùng quá nhiều hoặc chưa đủ.',
        en: 'Identify what the speaker consumes too much of or not enough of.',
      },
      intro: {
        vi: 'Nghe bác sĩ dinh dưỡng hỏi thăm thói quen ăn uống hằng ngày của một bạn trẻ nhé!',
        en: 'Listen to a nutritionist asking about a client’s daily eating habits!',
      },
      vocab: [
        { en: 'snack', ipa: '/snæk/', vi: 'đồ ăn vặt', example: 'Try to eat fewer sweet snacks.' },
        { en: 'cut down on', ipa: '/kʌt daʊn ɑːn/', vi: 'cắt giảm', example: 'I need to cut down on soda.' },
        { en: 'portion', ipa: '/ˈpɔːr.ʃən/', vi: 'khẩu phần ăn', example: 'Keep your dinner portion small.' },
      ],
      patterns: [
        {
          en: 'I eat too many [snacks] and don’t drink enough [water].',
          vi: 'Tôi ăn quá nhiều [đồ ăn vặt] và không uống đủ [nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'portion /ˈpɔːr.ʃən/',
          tip: { vi: 'Nhấn âm PO: PO-shần.', en: 'Stress POR in POR-tion.' },
          example: 'portion · cut down on · snacks',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How much water do you drink every day?' },
        { speaker: 'B', text: 'Honestly, not enough—maybe just two glasses.' },
        { speaker: 'A', text: 'And what about coffee or sweet snacks?' },
        { speaker: 'B', text: 'I drink too much iced coffee and eat too many cookies at work!' },
      ],
      missionSteps: [
        { vi: 'Nghe và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: "I don't drink enough water, and I eat too many sweet snacks at work.",
      voicePromptVi: 'Tôi không uống đủ nước và ăn quá nhiều đồ ngọt vặt ở chỗ làm.',
      nextDayTeaser: { vi: 'Ngày 5: Phân biệt nhanh A few vs. A little & Enough + Danh từ / Tính từ!', en: 'Day 5: A few vs. A little & Enough placement!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thói quen của người B.', en: 'Check Speaker B’s habits.' },
        items: [
          {
            id: 'w70d4-q1',
            question: { vi: 'Người B uống bao nhiêu nước mỗi ngày?', en: 'How much water does Speaker B drink each day?' },
            options: ['Rất nhiều, khoảng 8 ly', 'Chưa đủ, chỉ khoảng 2 ly', 'Không uống nước lọc'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "not enough—maybe just two glasses."', en: 'Not enough—maybe just two glasses.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'a-few-vs-a-little',
      title: { vi: 'Mẹo nhớ nhanh: A few / A little & Vị trí Enough', en: 'Quick Rules: A few / A little & Enough' },
      subtitle: { vi: 'enough + noun vs. adj + enough', en: 'Place enough and quantifiers correctly' },
      goal: {
        vi: 'Dùng chuẩn "enough + danh từ" (enough time) và "tính từ + enough" (warm enough).',
        en: 'Place enough correctly before nouns (enough time) and after adjectives (warm enough).',
      },
      intro: {
        vi: 'Hai lỗi phổ biến nhất ở A1→A2 là đặt sai vị trí "enough" và nhầm "a few / a little". Hôm nay mình chốt gọn trong 3 phút!',
        en: 'Two classic A1→A2 mistakes are misplacing "enough" and mixing up "a few" / "a little". Let’s nail both today!',
      },
      vocab: [
        { en: 'warm enough', ipa: '/wɔːrm ɪˈnʌf/', vi: 'đủ ấm', example: 'Is the soup warm enough for you?' },
        { en: 'big enough', ipa: '/bɪɡ ɪˈnʌf/', vi: 'đủ lớn', example: 'This room is big enough for six people.' },
      ],
      patterns: [
        {
          en: 'We have enough [chairs], and the room is [bright] enough.',
          vi: 'Chúng ta có đủ [ghế], và căn phòng cũng đủ [sáng].',
        },
      ],
      pronunciation: [
        {
          sound: 'warm enough /wɔːrm ɪˈnʌf/',
          tip: { vi: 'Nối âm M sang I: uôm-mì-NẮF.', en: 'Link /m/ into /ɪ/: warm-enough.' },
          example: 'warm enough · big enough · enough time',
        },
      ],
      audioLines: [
        'We have a few minutes left, and I have a little cash.',
        'Is this jacket warm enough for evening weather?',
        "Yes, it's warm enough, and it has enough pockets too.",
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu mẫu để quen vị trí của enough.', en: 'Read the 3 examples aloud to lock in word order.' },
      ],
      voicePromptEn: 'We have a few minutes left. Is the room big enough, and do we have enough chairs?',
      voicePromptVi: 'Chúng ta còn vài phút. Phòng có đủ lớn không, và chúng ta có đủ ghế không?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chọn đúng định lượng trong 4 giây!', en: 'Day 6: Quantifiers Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'quantifiers-speed-drill',
      title: { vi: 'Phản xạ nhanh: Too much / Too many / Enough', en: 'Speed Drill: Quantifiers' },
      subtitle: { vi: 'Phản xạ đúng đếm được & không đếm được', en: 'Switch smoothly between countable and uncountable' },
      goal: {
        vi: 'Phản xạ nhanh 4 câu định lượng mà không cần dừng suy nghĩ ngữ pháp.',
        en: 'Produce 4 quantifier sentences smoothly without pausing.',
      },
      intro: {
        vi: 'Thử thách 4 giây cho mỗi câu — chú ý danh từ có "s" hay không nhé!',
        en: '4-second challenge per prompt—watch for plural vs. uncountable nouns!',
      },
      vocab: [
        { en: 'traffic', ipa: '/ˈtræf.ɪk/', vi: 'giao thông / xe cộ (không đếm được)', example: 'There is too much traffic at 5 p.m.' },
      ],
      patterns: [
        {
          en: 'too much + uncountable / too many + plural',
          vi: 'too much + không đếm được / too many + số nhiều',
        },
      ],
      pronunciation: [
        {
          sound: 'traffic /ˈtræf.ɪk/',
          tip: { vi: 'Nhấn âm đầu TRÁ: TRÁ-fịk (luôn số ít, dùng too much).', en: 'Stress TRAF in TRAF-fic; always uncountable.' },
          example: 'too much traffic · too many cars · enough time',
        },
      ],
      audioLines: [
        'There is too much traffic, and there are too many cars on this street.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'There is too much traffic today, and I only have a few minutes to spare.',
      voicePromptVi: 'Hôm nay kẹt xe quá nhiều, mà tôi chỉ có vài phút rảnh thôi.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai kiểm đồ chuẩn bị tiệc tại nhà cùng bạn!', en: 'Day 7: Role-play prepping a party with a friend!' },
      speedDrill: [
        { id: 'w70-sd1', promptEn: 'Complain about too much traffic on the road.', promptVi: 'Phàn nàn về việc có quá nhiều xe cộ / kẹt xe.', sampleAnswerEn: 'There is too much traffic on the road today.', sampleAnswerVi: 'Hôm nay trên đường kẹt xe quá nhiều.', targetSeconds: 4 },
        { id: 'w70-sd2', promptEn: 'Say you have too many tasks this week.', promptVi: 'Nói bạn có quá nhiều việc tuần này.', sampleAnswerEn: 'I have too many tasks to finish this week.', sampleAnswerVi: 'Tuần này tôi có quá nhiều việc phải làm.', targetSeconds: 4 },
        { id: 'w70-sd3', promptEn: 'Say you have a few apples and a little juice.', promptVi: 'Nói bạn có vài quả táo và một chút nước ép.', sampleAnswerEn: 'I have a few apples and a little juice.', sampleAnswerVi: 'Tôi có vài quả táo và một chút nước ép.', targetSeconds: 4 },
        { id: 'w70-sd4', promptEn: 'Ask if the room is warm enough.', promptVi: 'Hỏi xem phòng có đủ ấm không.', sampleAnswerEn: 'Is the room warm enough for you?', sampleAnswerVi: 'Phòng có đủ ấm cho bạn không?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week70-roleplay',
      title: { vi: 'Nhập vai: Chuẩn bị đồ ăn cho buổi tụ họp', en: 'Role-Play: Prepping Party Snacks' },
      subtitle: { vi: 'Hội thoại 4 lượt kiểm tra số lượng đồ ăn & nước uống', en: '4-turn quantifier check dialogue' },
      goal: {
        vi: 'Trao đổi chính xác số lượng đồ ăn, thức uống còn thừa hay thiếu với bạn.',
        en: 'Check what snacks and drinks you have enough of or need more of.',
      },
      intro: {
        vi: 'Sắp đến giờ bạn bè qua chơi, cùng Sam kiểm tra xem đồ ăn thức uống đã đủ chưa nhé!',
        en: 'Friends are coming over soon—check with Sam if you have enough snacks and drinks!',
      },
      vocab: [
        { en: 'cups and plates', ipa: '/kʌps ænd pleɪts/', vi: 'cốc và đĩa', example: 'Do we have enough cups and plates?' },
      ],
      patterns: [
        {
          en: 'We have plenty of [chips], a few [sodas], and not enough [ice].',
          vi: 'Chúng ta có nhiều [khoai tây chiên], vài lon [nước ngọt], và không đủ [đá].',
        },
      ],
      pronunciation: [
        {
          sound: 'plates /pleɪts/',
          tip: { vi: 'Giữ âm /ts/ ở cuối: plây-ts.', en: 'Pronounce the /ts/ ending clearly.' },
          example: 'cups and plates · plenty of · a little ice',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Ten people are coming! Do we have enough drinks?' },
        { speaker: 'B', text: 'We have plenty of water, but only a few cans of soda.' },
        { speaker: 'A', text: 'Okay, I will buy more soda. How about ice?' },
        { speaker: 'B', text: 'There is only a little ice left, so please grab a bag too!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Sam.', en: 'Complete the 4-turn role-play with Sam.' },
      ],
      voicePromptEn: 'We have plenty of snacks, only a few sodas, and not enough ice.',
      voicePromptVi: 'Chúng ta có nhiều đồ ăn vặt, chỉ còn vài lon nước ngọt và không đủ đá.',
      nextDayTeaser: { vi: 'Tuần 71: Tập luyện & Ăn uống lành mạnh (Fitness & Healthy Habits)!', en: 'Week 71: Fitness & Healthy Habits!' },
      rolePlay: {
        scenario: { vi: 'Kiểm tra số lượng đồ ăn thức uống chuẩn bị cho buổi tụ họp cùng Sam.', en: 'Checking party food and drink quantities with Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Our friends arrive in an hour! Do we have enough snacks and drinks?', vi: 'Một tiếng nữa bạn mình tới rồi! Mình có đủ đồ ăn vặt và nước uống chưa?' },
          { speaker: 'learner', en: 'We have plenty of chips, but we only have a few bottles of juice and not enough ice.', vi: 'Mình có nhiều khoai tây chiên rồi, nhưng chỉ còn vài chai nước ép và không đủ đá.' },
          { speaker: 'partner', en: 'Got it, I can run to the store. Should I buy more pizza too?', vi: 'Rõ rồi, để mình chạy ra tiệm. Có cần mua thêm pizza không?' },
          { speaker: 'learner', en: "No, three boxes are enough! Don't buy too much food, or we will have leftovers.", vi: 'Không cần đâu, 3 hộp là đủ rồi! Đừng mua quá nhiều đồ ăn kẻo thừa đấy.' },
        ],
      },
      rubricCriteria: [
        { id: 'w70-c1', label: { vi: 'Dùng đúng a few / a little / plenty of', en: 'Used a few / a little / plenty of correctly' }, description: { vi: 'Tự đánh giá việc phân biệt danh từ đếm được và không đếm được.', en: 'Self-assess countable vs. uncountable accuracy.' }, maxPoints: 5 },
        { id: 'w70-c2', label: { vi: 'Dùng chuẩn enough & too much', en: 'Used enough & too much accurately' }, description: { vi: 'Tự đánh giá câu nói về số lượng vừa đủ và quá nhiều.', en: 'Self-assess enough and too much usage.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_71 = buildWeekLessons({
  weekNumber: 71,
  level: 'Level A1→A2',
  weekTitleVi: 'Tập luyện & Ăn uống lành mạnh',
  weekTitleEn: 'Fitness & Healthy Habits',
  days: [
    {
      dayNumber: 1,
      slug: 'fitness-routine-vocab',
      title: { vi: 'Nói về thói quen tập luyện hằng ngày', en: 'Talking About Your Fitness Routine' },
      subtitle: { vi: 'work out, stretch, go for a jog, stay in shape', en: 'Describe workouts and healthy routines' },
      goal: {
        vi: 'Kể được lịch tập thể dục và mục tiêu giữ dáng của bản thân bằng 4 cụm từ thông dụng.',
        en: 'Describe your exercise routine and fitness goals with 4 everyday phrases.',
      },
      intro: {
        vi: 'Từ chạy bộ công viên đến tập gym hay giãn cơ ở nhà, tuần 71 giúp bạn nói về sức khỏe thật tự nhiên!',
        en: 'From park jogs to home stretching, talk about fitness and healthy habits naturally this week!',
      },
      vocab: [
        { en: 'work out', ipa: '/wɝːk aʊt/', vi: 'tập thể dục / tập gym', example: 'I work out three times a week.' },
        { en: 'stretch', ipa: '/stretʃ/', vi: 'giãn cơ', example: 'Always stretch before you run.' },
        { en: 'go for a jog', ipa: '/ɡoʊ fɔːr ə dʒɑːɡ/', vi: 'đi chạy bộ nhẹ', example: 'I go for a jog every Sunday morning.' },
        { en: 'stay in shape', ipa: '/steɪ ɪn ʃeɪp/', vi: 'giữ dáng / giữ thể lực', example: 'Swimming helps me stay in shape.' },
        { en: 'balanced diet', ipa: '/ˈbæl.ənst ˈdaɪ.ət/', vi: 'chế độ ăn cân bằng', example: 'A balanced diet keeps you energized.' },
      ],
      patterns: [
        {
          en: 'I try to [work out] [three times a week] to stay in shape.',
          vi: 'Tôi cố gắng [tập thể dục] [3 lần một tuần] để giữ sức khỏe.',
        },
      ],
      pronunciation: [
        {
          sound: 'stretch /stretʃ/ · diet /ˈdaɪ.ət/',
          tip: { vi: 'Stretch bắt đầu bằng cụm /str/ và kết thúc bằng /tʃ/: x-trét-ch. Diet có 2 âm tiết: ĐAI-ợt.', en: 'End stretch with /tʃ/. Diet has two syllables: DI-et.' },
          example: 'stretch · work out · balanced diet',
        },
      ],
      audioLines: [
        'I try to work out three times a week after work.',
        'Every morning, I stretch for ten minutes to wake up my body.',
        'On weekends, I like to go for a jog by the lake.',
        'Eating a balanced diet helps me stay in shape.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và đọc to theo nhịp.', en: 'Listen to the 4 lines and repeat aloud.' },
        { vi: 'Thu âm 1 câu kể thói quen vận động của bạn.', en: 'Record 1 sentence about your own exercise habit.' },
      ],
      voicePromptEn: 'I work out three times a week and stretch every morning to stay in shape.',
      voicePromptVi: 'Tôi tập thể dục ba lần một tuần và giãn cơ mỗi sáng để giữ thể lực.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại đăng ký phòng gym & chọn lớp tập!', en: 'Day 2: Listening to a gym membership chat!' },
    },
    {
      dayNumber: 2,
      slug: 'gym-classes-listening',
      title: { vi: 'Nghe sâu: Hỏi lịch tập & Lớp thể dục', en: 'Deep Listening: Gym Classes & Schedules' },
      subtitle: { vi: 'cardio, yoga, strength training, beginner class', en: 'Understand workout types and class times' },
      goal: {
        vi: 'Nghe phân biệt các loại hình tập luyện (cardio, yoga, nâng tạ) và giờ học phù hợp.',
        en: 'Distinguish workout types and class schedules by ear.',
      },
      intro: {
        vi: 'Nghe một bạn mới đi đăng ký lớp tập ở trung tâm thể thao nhé!',
        en: 'Listen to someone asking about beginner classes at a fitness center!',
      },
      vocab: [
        { en: 'cardio', ipa: '/ˈkɑːr.di.oʊ/', vi: 'bài tập tim mạch', example: 'Cycling is great cardio exercise.' },
        { en: 'beginner', ipa: '/bɪˈɡɪn.ɚ/', vi: 'người mới bắt đầu', example: 'This is a beginner yoga class.' },
        { en: 'twice a week', ipa: '/twaɪs ə wiːk/', vi: 'hai lần một tuần', example: 'I attend yoga twice a week.' },
      ],
      patterns: [
        {
          en: 'I want to build strength and improve my cardio.',
          vi: 'Tôi muốn tăng sức mạnh và cải thiện tim mạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'cardio /ˈkɑːr.di.oʊ/ · beginner /bɪˈɡɪn.ɚ/',
          tip: { vi: 'Cardio nhấn CÁ: CÁ-đi-ôu. Beginner nhấn GIN: bì-GIN-nờ.', en: 'Stress CAR in CAR-di-o and GIN in be-GIN-ner.' },
          example: 'cardio · beginner · twice a week',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Are you looking for cardio or strength classes?' },
        { speaker: 'B', text: "I'm a beginner, so I'd like to start with yoga twice a week." },
        { speaker: 'A', text: 'We have beginner yoga on Tuesdays and Thursdays at 6 p.m.' },
        { speaker: 'B', text: 'Perfect! That fits my schedule right after work.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and complete the check.' },
      ],
      voicePromptEn: "I'm a beginner, so I'd like to join yoga twice a week at 6 p.m.",
      voicePromptVi: 'Tôi là người mới nên muốn tham gia lớp yoga hai lần một tuần lúc 6 giờ tối.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe chia sẻ bí quyết ăn uống lành mạnh dễ làm!', en: 'Day 3: Simple healthy eating tips!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lịch lớp học.', en: 'Check the class schedule.' },
        items: [
          {
            id: 'w71d2-q1',
            question: { vi: 'Lớp yoga cho người mới diễn ra vào thứ mấy?', en: 'Which days is the beginner yoga class?' },
            options: ['Thứ Hai và Thứ Tư', 'Thứ Ba và Thứ Năm', 'Thứ Bảy và Chủ Nhật'],
            correctIndex: 1,
            explanation: { vi: 'A nói: "on Tuesdays and Thursdays at 6 p.m."', en: 'Tuesdays and Thursdays at 6 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'healthy-eating-listening',
      title: { vi: 'Nghe sâu: Mẹo ăn uống lành mạnh mỗi ngày', en: 'Deep Listening: Simple Healthy Eating' },
      subtitle: { vi: 'whole grains, fresh veggies, home-cooked, skip', en: 'Catch daily nutrition habits by ear' },
      goal: {
        vi: 'Nghe hiểu các thói quen ăn uống tốt và thực phẩm được khuyên dùng.',
        en: 'Understand practical healthy eating habits and food choices.',
      },
      intro: {
        vi: 'Nghe Lan kể cách bạn ấy đổi thực đơn bữa trưa để khỏe và tỉnh táo hơn nhé!',
        en: 'Listen to Lan sharing how she upgraded her lunch routine for better energy!',
      },
      vocab: [
        { en: 'home-cooked', ipa: '/ˌhoʊmˈkʊkt/', vi: 'tự nấu ở nhà', example: 'I bring a home-cooked lunch to work.' },
        { en: 'fresh vegetables', ipa: '/freʃ ˈvedʒ.tə.bəlz/', vi: 'rau củ tươi', example: 'Add fresh vegetables to every meal.' },
        { en: 'skip', ipa: '/skɪp/', vi: 'bỏ bữa / bỏ qua', example: 'Try not to skip breakfast.' },
      ],
      patterns: [
        {
          en: 'Instead of [ordering fast food], I bring [a home-cooked meal].',
          vi: 'Thay vì [đặt đồ ăn nhanh], tôi mang [cơm tự nấu].',
        },
      ],
      pronunciation: [
        {
          sound: 'vegetables /ˈvedʒ.tə.bəlz/',
          tip: { vi: 'Đọc gọn 3 âm tiết: VÉJ-tơ-bồz (không đọc ve-gi-tây-bồ).', en: 'Pronounce vegetables in 3 syllables: VEJ-tuh-bulz.' },
          example: 'fresh vegetables · home-cooked · skip',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your lunchbox looks delicious! Do you cook every morning?' },
        { speaker: 'B', text: 'No, I prep my home-cooked lunches on Sunday night.' },
        { speaker: 'A', text: 'Smart! What do you usually put in it?' },
        { speaker: 'B', text: 'Mostly brown rice, grilled chicken, and plenty of fresh vegetables.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'I prep home-cooked lunches on Sunday with brown rice and fresh vegetables.',
      voicePromptVi: 'Mình chuẩn bị cơm trưa tự nấu vào tối Chủ nhật với gạo lứt và rau củ tươi.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách giữ động lực tập luyện khi bận rộn!', en: 'Day 4: Staying consistent when busy!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thói quen chuẩn bị bữa ăn.', en: 'Check the meal prep routine.' },
        items: [
          {
            id: 'w71d3-q1',
            question: { vi: 'Lan thường chuẩn bị hộp cơm trưa vào lúc nào?', en: 'When does Lan prep her lunches?' },
            options: ['Mỗi sáng sớm', 'Tối Chủ nhật', 'Trưa thứ Hai'],
            correctIndex: 1,
            explanation: { vi: 'Lan nói: "I prep my home-cooked lunches on Sunday night."', en: 'She preps them on Sunday night.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'staying-consistent-listening',
      title: { vi: 'Nghe sâu: Giữ thói quen tốt khi bận rộn', en: 'Deep Listening: Staying Consistent' },
      subtitle: { vi: 'habit, goal, take the stairs, step counter', en: 'Catch small daily movement ideas' },
      goal: {
        vi: 'Nghe hiểu các mẹo vận động nhỏ ngay cả khi không có thời gian đi gym.',
        en: 'Understand small movement habits for busy workdays.',
      },
      intro: {
        vi: 'Bận quá không đi gym được thì làm sao? Nghe mẹo của hai đồng nghiệp nhé!',
        en: 'Too busy for the gym? Listen to two coworkers sharing easy daily habits!',
      },
      vocab: [
        { en: 'take the stairs', ipa: '/teɪk ðə sterz/', vi: 'đi thang bộ', example: 'I take the stairs instead of the elevator.' },
        { en: 'habit', ipa: '/ˈhæb.ɪt/', vi: 'thói quen', example: 'Walking after dinner is a great habit.' },
        { en: 'goal', ipa: '/ɡoʊl/', vi: 'mục tiêu', example: 'My goal is 8,000 steps a day.' },
      ],
      patterns: [
        {
          en: 'My daily goal is to [walk 8,000 steps] and [drink 2 liters of water].',
          vi: 'Mục tiêu mỗi ngày của tôi là [đi 8.000 bước] và [uống 2 lít nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'stairs /sterz/ · habit /ˈhæb.ɪt/',
          tip: { vi: 'Habit nhấn HÁ: HÁ-bịt. Stairs đọc âm /eə/ kéo nhẹ sang /z/: x-te-z.', en: 'Stress HAB in HAB-it; end stairs with /z/.' },
          example: 'take the stairs · habit · daily goal',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I barely have time for the gym this month!' },
        { speaker: 'B', text: 'Same here, so I started small habits at the office.' },
        { speaker: 'A', text: 'Like what?' },
        { speaker: 'B', text: 'I always take the stairs and walk for fifteen minutes after lunch. My goal is 7,000 steps.' },
      ],
      missionSteps: [
        { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
      ],
      voicePromptEn: 'I take the stairs at work and walk after lunch. My goal is 7,000 steps a day.',
      voicePromptVi: 'Tôi đi thang bộ ở chỗ làm và đi bộ sau bữa trưa. Mục tiêu của tôi là 7.000 bước mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về tần suất & kế hoạch sống khỏe tuần tới!', en: 'Day 5: Frequency & healthy plans!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra mục tiêu mỗi ngày của người B.', en: 'Check Speaker B’s daily goal.' },
        items: [
          {
            id: 'w71d4-q1',
            question: { vi: 'Mục tiêu số bước chân mỗi ngày của người B là bao nhiêu?', en: 'What is Speaker B’s daily step goal?' },
            options: ['5.000 bước', '7.000 bước', '10.000 bước'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "My goal is 7,000 steps."', en: '7,000 steps.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'healthy-habits-plan',
      title: { vi: 'Kể về thói quen cũ và mục tiêu mới', en: 'Old Habits vs. New Healthy Goals' },
      subtitle: { vi: 'used to, now I try to, feel much better', en: 'Contrast past habits with healthier choices' },
      goal: {
        vi: 'Nói được sự thay đổi tích cực từ thói quen cũ sang thói quen lành mạnh mới.',
        en: 'Contrast an old habit with a new healthy routine.',
      },
      intro: {
        vi: 'Kể về sự thay đổi của bản thân luôn là chủ đề giao tiếp rất hay! Hãy thử mẫu câu "Before… / Now I try to…".',
        en: 'Talking about personal progress makes great conversation! Practice contrasting old vs. new habits.',
      },
      vocab: [
        { en: 'energetic', ipa: '/ˌen.ɚˈdʒet.ɪk/', vi: 'tràn đầy năng lượng', example: 'I feel more energetic in the morning.' },
        { en: 'cut back on', ipa: '/kʌt bæk ɑːn/', vi: 'giảm bớt', example: 'I cut back on sugary drinks.' },
      ],
      patterns: [
        {
          en: 'I used to [drink soda every day], but now I [drink water] and feel [more energetic].',
          vi: 'Trước đây tôi hay [uống nước ngọt mỗi ngày], nhưng giờ tôi [uống nước lọc] và thấy [khỏe khoắn hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'energetic /ˌen.ɚˈdʒet.ɪk/',
          tip: { vi: 'Nhấn âm JÉ: e-nơ-JÉ-tịk.', en: 'Stress GET in en-er-GET-ic.' },
          example: 'energetic · cut back on · used to',
        },
      ],
      audioLines: [
        'I used to skip breakfast, but now I eat oatmeal and fruit.',
        'Since I started jogging, I sleep better and feel more energetic.',
        'I cut back on fried food and cook at home more often.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu chia sẻ sự thay đổi thói quen.', en: 'Read the 3 habit-change sentences aloud.' },
      ],
      voicePromptEn: 'I used to skip breakfast, but now I eat fruit and feel much more energetic.',
      voicePromptVi: 'Trước đây tôi hay bỏ bữa sáng, nhưng giờ tôi ăn trái cây và thấy nhiều năng lượng hơn hẳn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nói về tập luyện & ăn uống lành mạnh!', en: 'Day 6: Fitness & Diet Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'fitness-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tập luyện & Sống khỏe', en: 'Speed Drill: Fitness & Healthy Habits' },
      subtitle: { vi: 'Trả lời trong 4–5 giây về thói quen sức khỏe', en: 'Respond in 4–5 seconds about workouts & diet' },
      goal: {
        vi: 'Trả lời trôi chảy 4 câu hỏi phổ biến về tập thể dục và ăn uống.',
        en: 'Answer 4 common questions about exercise and nutrition smoothly.',
      },
      intro: {
        vi: 'Luyện phản xạ nhanh để sẵn sàng cho phần trò chuyện cuối tuần!',
        en: 'Practice fast replies to get ready for Day 7’s conversation!',
      },
      vocab: [
        { en: 'stay active', ipa: '/steɪ ˈæk.tɪv/', vi: 'duy trì vận động', example: 'I walk daily to stay active.' },
      ],
      patterns: [
        {
          en: 'I work out… / I try to eat…',
          vi: 'Tôi tập luyện… / Tôi cố gắng ăn…',
        },
      ],
      pronunciation: [
        {
          sound: 'active /ˈæk.tɪv/',
          tip: { vi: 'Nhấn âm đầu ÁC: ÁC-tịv.', en: 'Stress AC in AC-tive.' },
          example: 'stay active · work out · balanced diet',
        },
      ],
      audioLines: [
        'I work out three times a week and eat plenty of fresh vegetables.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I stay active by jogging twice a week and eating a balanced diet.',
      voicePromptVi: 'Tôi duy trì vận động bằng cách chạy bộ hai lần một tuần và ăn uống cân bằng.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai chia sẻ bí quyết sống khỏe cùng bạn tập!', en: 'Day 7: Role-play with a workout buddy!' },
      speedDrill: [
        { id: 'w71-sd1', promptEn: 'How often do you work out?', promptVi: 'Bạn tập thể dục bao lâu một lần?', sampleAnswerEn: 'I work out three times a week after work.', sampleAnswerVi: 'Tôi tập thể dục ba lần một tuần sau giờ làm.', targetSeconds: 4 },
        { id: 'w71-sd2', promptEn: 'What do you do before running?', promptVi: 'Bạn làm gì trước khi chạy bộ?', sampleAnswerEn: 'I always stretch for ten minutes before running.', sampleAnswerVi: 'Tôi luôn giãn cơ 10 phút trước khi chạy.', targetSeconds: 4 },
        { id: 'w71-sd3', promptEn: 'Name one healthy eating habit you have.', promptVi: 'Kể một thói quen ăn uống lành mạnh của bạn.', sampleAnswerEn: 'I bring a home-cooked lunch with fresh vegetables.', sampleAnswerVi: 'Tôi mang cơm trưa tự nấu kèm rau củ tươi.', targetSeconds: 5 },
        { id: 'w71-sd4', promptEn: 'How do you stay active on busy days?', promptVi: 'Bạn giữ vận động thế nào vào ngày bận?', sampleAnswerEn: 'I take the stairs and walk after lunch.', sampleAnswerVi: 'Tôi đi thang bộ và đi bộ sau bữa trưa.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week71-roleplay',
      title: { vi: 'Nhập vai: Lập kèo tập luyện cùng bạn', en: 'Role-Play: Teaming Up for a Healthy Routine' },
      subtitle: { vi: 'Hội thoại 4 lượt hỏi thói quen & rủ nhau đi tập', en: '4-turn fitness & healthy habits dialogue' },
      goal: {
        vi: 'Chia sẻ thói quen tập luyện, ăn uống và hẹn lịch đi tập cùng bạn.',
        en: 'Share your workout and diet habits and set a workout plan with a friend.',
      },
      intro: {
        vi: 'Bạn gặp lại Leo ở công viên và hai người cùng chia sẻ thói quen sống khỏe nhé!',
        en: 'You bump into Leo at the park and chat about your fitness and eating routines!',
      },
      vocab: [
        { en: 'workout buddy', ipa: '/ˈwɝː.kaʊt ˈbʌd.i/', vi: 'bạn tập cùng', example: 'Having a workout buddy keeps me motivated.' },
      ],
      patterns: [
        {
          en: 'I usually [go for a jog] and try to eat [a balanced diet].',
          vi: 'Tôi thường [chạy bộ] và cố gắng ăn [chế độ cân bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'buddy /ˈbʌd.i/',
          tip: { vi: 'Đọc là BẮ-đi (âm /ʌ/ ngắn).', en: 'Use short /ʌ/ in BUD-dy.' },
          example: 'workout buddy · go for a jog · stay in shape',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! I see you jogging here often. How many times a week do you work out?' },
        { speaker: 'B', text: 'Usually three times a week! I also stretch every morning.' },
        { speaker: 'A', text: 'Nice! What about your meals?' },
        { speaker: 'B', text: 'I cut back on sugary drinks and bring home-cooked lunches. Want to jog together on Saturday?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Leo.', en: 'Complete the 4-turn role-play with Leo.' },
      ],
      voicePromptEn: 'I work out three times a week and cut back on sugar. Let’s jog together on Saturday!',
      voicePromptVi: 'Mình tập ba lần một tuần và giảm đồ ngọt. Thứ Bảy mình chạy bộ cùng nhau nhé!',
      nextDayTeaser: { vi: 'Tuần 72: Đi khám bác sĩ & Mô tả triệu chứng (Doctor Visits)!', en: 'Week 72: Doctor Visits & Prescriptions!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện về thói quen tập luyện & ăn uống cùng bạn Leo.', en: 'Chatting about fitness and diet habits with Leo.' },
        partnerName: 'Leo',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! You look really energetic lately. How do you stay in shape?', vi: 'Này! Dạo này trông bạn tràn đầy năng lượng thế. Bạn giữ dáng bằng cách nào vậy?' },
          { speaker: 'learner', en: 'Thanks! I work out three times a week and try to go for a jog on weekends.', vi: 'Cảm ơn nhé! Mình tập thể dục 3 lần một tuần và cố gắng chạy bộ cuối tuần.' },
          { speaker: 'partner', en: 'Awesome! Did you change your diet too?', vi: 'Tuyệt quá! Bạn có đổi chế độ ăn uống luôn không?' },
          { speaker: 'learner', en: "Yes, I cut back on snacks and eat a balanced diet with fresh vegetables. Why don't we jog together this Saturday?", vi: 'Có chứ, mình giảm đồ ăn vặt và ăn cân bằng với nhiều rau tươi. Hay thứ Bảy này mình chạy cùng nhau nhé?' },
        ],
      },
      rubricCriteria: [
        { id: 'w71-c1', label: { vi: 'Dùng đúng từ vựng tập luyện & ăn uống', en: 'Used fitness & nutrition vocabulary' }, description: { vi: 'Tự đánh giá việc dùng work out, balanced diet, cut back on.', en: 'Self-assess use of workout and diet phrases.' }, maxPoints: 5 },
        { id: 'w71-c2', label: { vi: 'Trả lời trôi chảy và rủ bạn tự nhiên', en: 'Responded fluently and invited naturally' }, description: { vi: 'Tự đánh giá độ tự nhiên của hội thoại.', en: 'Self-assess conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_67_TO_71: LessonDay[] = [
  ...WEEK_67,
  ...WEEK_68,
  ...WEEK_69,
  ...WEEK_70,
  ...WEEK_71,
];
