import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_107 = buildWeekLessons({
  weekNumber: 107,
  level: 'Level A2→B1',
  weekTitleVi: 'Điều phối cuộc họp & Chuyển chủ đề',
  weekTitleEn: 'Running Meetings & Moving the Agenda',
  days: [
    {
      dayNumber: 1,
      slug: 'opening-meetings-agenda',
      title: { vi: 'Mở đầu cuộc họp & Nêu chương trình', en: 'Opening Meetings & Setting the Agenda' },
      subtitle: { vi: 'kick off, agenda, stay on track, wrap up', en: 'Start meetings clearly and keep everyone aligned' },
      goal: {
        vi: 'Mở đầu cuộc họp chuyên nghiệp, nêu rõ mục tiêu và thời lượng dự kiến bằng tiếng Anh B1.',
        en: 'Open a workplace meeting clearly, state the goal, and outline the agenda.',
      },
      intro: {
        vi: 'Bước vào Module 3 (Công sở chuyên nghiệp)! Tuần 107 giúp bạn làm chủ vai trò người điều phối (chairperson): mở họp gọn gàng, kiểm soát thời gian và chuyển mục mượt mà.',
        en: 'Welcome to Module 3! Week 107 equips you to chair meetings smoothly, manage time, and transition between agenda items.',
      },
      vocab: [
        { en: 'kick off', ipa: '/kɪk ɔːf/', vi: 'bắt đầu (cuộc họp, dự án)', example: "Let's kick off today's meeting right on time.", exampleVi: 'Hãy bắt đầu cuộc họp hôm nay đúng giờ nhé.' },
        { en: 'agenda', ipa: '/əˈdʒen.də/', vi: 'chương trình cuộc họp', example: 'We have three main items on the agenda.', exampleVi: 'Chúng ta có ba mục chính trong chương trình họp.' },
        { en: 'stay on track', ipa: '/steɪ ɑːn træk/', vi: 'đi đúng hướng, bám sát kế hoạch', example: 'To stay on track, let us keep updates under two minutes.', exampleVi: 'Để bám sát tiến độ, mỗi người cập nhật dưới 2 phút nhé.' },
        { en: 'objective', ipa: '/əbˈdʒek.tɪv/', vi: 'mục tiêu', example: 'Our main objective today is to finalize the Q3 budget.', exampleVi: 'Mục tiêu chính hôm nay là chốt ngân sách Quý 3.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'kết thúc, tổng kết', example: 'We aim to wrap up by 10:30 sharp.', exampleVi: 'Chúng ta dự kiến kết thúc đúng 10:30.' },
      ],
      patterns: [
        {
          en: "Thanks everyone for joining. Today's objective is to [finalize the timeline].",
          vi: 'Cảm ơn mọi người đã tham gia. Mục tiêu hôm nay là [chốt tiến độ].',
          note: { vi: 'Câu mở đầu chuẩn cho cả họp trực tiếp lẫn họp online.', en: 'Works for both in-person and remote meetings.' },
        },
        {
          en: 'First on the agenda is [the budget], followed by [staffing].',
          vi: 'Mục đầu tiên trong chương trình là [ngân sách], tiếp theo là [nhân sự].',
        },
        {
          en: "To make sure we stay on track, let's [spend ten minutes on each topic].",
          vi: 'Để đảm bảo đúng tiến độ, chúng ta hãy [dành 10 phút cho mỗi chủ đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'agenda /əˈdʒen.də/',
          ipa: '/əˈdʒen.də/',
          tip: { vi: 'Trọng âm rơi vào âm tiết thứ hai: ờ-JEN-đờ, không đọc là a-gen-đa.', en: 'Stress the second syllable: uh-JEN-duh.' },
          example: 'agenda · objective · schedule',
        },
        {
          sound: 'kick off /kɪk ɔːf/',
          ipa: '/kɪk ɔːf/',
          tip: { vi: 'Nối âm /k/ sang /ɔː/: ki-KÓF, tránh nuốt âm cuối /f/.', en: 'Link /k/ to /ɔː/ smoothly and release the final /f/.' },
          example: 'kick off · wrap up · stay on track',
        },
      ],
      audioLines: [
        'Good morning, everyone, and thanks for joining on time.',
        "Let's kick off our weekly sync by reviewing today's agenda.",
        'Our main objective is to agree on the launch checklist before noon.',
        'First on the agenda is the design update, followed by QA testing.',
        'To stay on track, we will wrap up by ten thirty sharp.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mở đầu cuộc họp và chú ý nhịp nhấn ở "agenda", "objective".', en: 'Listen to the 5 opening lines and note stress on "agenda" and "objective".' },
        { vi: 'Tự thu âm phần mở họp 3 câu cho một buổi họp nhóm giả định.', en: 'Record a 3-sentence meeting opening for a sample team sync.' },
      ],
      voicePromptEn: "Thanks everyone for joining. Let's kick off with the first item on our agenda so we stay on track.",
      voicePromptVi: 'Cảm ơn mọi người đã tham gia. Hãy bắt đầu với mục đầu tiên trong chương trình để bám sát tiến độ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại điều phối & cụm chuyển chủ đề mượt mà!', en: 'Day 2: Listening to transitions & moving between topics!' },
    },
    {
      dayNumber: 2,
      slug: 'transitioning-agenda-items',
      title: { vi: 'Chuyển chủ đề & Mời người phát biểu', en: 'Transitioning & Inviting Input' },
      subtitle: { vi: 'move on to, hand over to, chime in, touch on', en: 'Guide discussion from one speaker to the next' },
      goal: {
        vi: 'Nghe hiểu cách người điều phối chuyển mục họp và mời đồng nghiệp phát biểu.',
        en: 'Recognize how moderators transition between topics and invite speakers.',
      },
      intro: {
        vi: 'Một cuộc họp hay không bị chết lặng hay lan man nhờ các cụm chuyển tiếp như "Let\'s move on to..." và "I\'ll hand it over to...".',
        en: 'Great meetings flow smoothly thanks to transition phrases like "Let\'s move on to..." and "I\'ll hand it over to...".',
      },
      vocab: [
        { en: 'move on to', ipa: '/muːv ɑːn tuː/', vi: 'chuyển sang (mục tiếp theo)', example: "If there are no more questions, let's move on to item two.", exampleVi: 'Nếu không còn câu hỏi nào, hãy chuyển sang mục hai.' },
        { en: 'hand over to', ipa: '/hænd ˈoʊ.vɚ tuː/', vi: 'nhường lời / bàn giao cho', example: "I'll hand it over to Minh to share the sales numbers.", exampleVi: 'Tôi xin nhường lời cho Minh chia sẻ số liệu bán hàng.' },
        { en: 'chime in', ipa: '/tʃaɪm ɪn/', vi: 'góp ý thêm vào cuộc thảo luận', example: 'Feel free to chime in if you spot any risks.', exampleVi: 'Cứ thoải mái góp ý nếu bạn thấy rủi ro nào nhé.' },
        { en: 'touch on', ipa: '/tʌtʃ ɑːn/', vi: 'đề cập ngắn gọn', example: 'We will briefly touch on the hiring plan at the end.', exampleVi: 'Chúng ta sẽ đề cập ngắn gọn về kế hoạch tuyển dụng ở cuối buổi.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung cách hiểu, đồng thuận', example: 'Just to make sure we are on the same page, the deadline is Friday.', exampleVi: 'Để chắc chắn chúng ta hiểu giống nhau, hạn chót là thứ Sáu.' },
      ],
      patterns: [
        {
          en: "Let's move on to the next item, which is [marketing].",
          vi: 'Hãy chuyển sang mục tiếp theo, đó là [marketing].',
        },
        {
          en: "I'd like to hand it over to [Lan] to walk us through [the report].",
          vi: 'Tôi xin nhường lời cho [Lan] trình bày qua về [báo cáo].',
        },
        {
          en: 'Before we move on, does anyone want to chime in?',
          vi: 'Trước khi chuyển mục, có ai muốn góp ý thêm không?',
        },
      ],
      pronunciation: [
        {
          sound: 'move on to /muːv ɑːn tuː/',
          ipa: '/muːv ɑːn tuː/',
          tip: { vi: 'Nối /v/ sang /ɑː/: moo-VON-tə (chữ "to" đọc lướt nhẹ /tə/).', en: 'Link /v/ into /ɑː/ and reduce "to" to /tə/.' },
          example: 'move on to · hand over to · touch on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: "Thanks for that update, Sam. Before we move on, does anyone want to chime in?" },
        { speaker: 'B', speakerLabel: 'Sam', text: "Nothing else from me, just making sure we are on the same page about Friday's launch." },
        { speaker: 'A', speakerLabel: 'Host', text: "Got it, Friday is confirmed. Now let's move on to the customer feedback section." },
        { speaker: 'A', speakerLabel: 'Host', text: "I'll hand it over to Maya to walk us through the survey results, and then we'll touch on next steps." },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn hội thoại điều phối và làm bài kiểm tra nghe 3 câu.', en: 'Listen to the moderation dialogue and complete the 3-question quiz.' },
        { vi: 'Luyện nói to cụm "Before we move on, does anyone want to chime in?".', en: 'Practice saying the transition question aloud.' },
      ],
      voicePromptEn: "Before we move on to the next item, does anyone want to chime in? If not, I'll hand it over to Maya.",
      voicePromptVi: 'Trước khi chuyển sang mục tiếp theo, có ai muốn góp ý thêm không? Nếu không, tôi xin nhường lời cho Maya.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm soát người nói lạc đề & "Park it for later"!', en: 'Day 3: Parking off-topic discussions politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w107d2-q1',
            question: { vi: 'Cả nhóm thống nhất điều gì trước khi chuyển mục?', en: 'What did the team confirm before moving on?' },
            options: ['Monday launch', 'Friday launch', 'Budget cut'],
            correctIndex: 1,
            explanation: { vi: 'Sam nhắc để chắc chắn mọi người thống nhất về buổi ra mắt thứ Sáu.', en: 'Sam confirmed everyone is on the same page about Friday launch.' },
          },
          {
            id: 'w107d2-q2',
            question: { vi: 'Người điều phối nhường lời cho Maya để làm gì?', en: 'What will Maya walk the team through?' },
            options: ['Survey results', 'Hiring plan', 'Sales numbers'],
            correctIndex: 0,
            explanation: { vi: 'Host nói: "walk us through the survey results".', en: 'The host asked Maya to walk through the survey results.' },
          },
          {
            id: 'w107d2-q3',
            question: { vi: 'Họ sẽ đề cập ngắn gọn điều gì sau đó?', en: 'What will they touch on afterward?' },
            options: ['Office relocation', 'Next steps', 'Holiday schedule'],
            correctIndex: 1,
            explanation: { vi: 'Host nói: "and then we\'ll touch on next steps."', en: 'They will touch on next steps afterward.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'parking-off-topic-discussions',
      title: { vi: 'Kéo cuộc họp về đúng trọng tâm', en: 'Handling Tangents & Parking Topics' },
      subtitle: { vi: 'sidetracked, table a topic, take it offline, time-check', en: 'Redirect off-topic chats politely without offending anyone' },
      goal: {
        vi: 'Ngắt lời lịch sự khi thảo luận đi lạc hướng và hẹn bàn riêng (take it offline) để tiết kiệm thời gian.',
        en: 'Politely redirect off-topic discussions and table items for follow-up.',
      },
      intro: {
        vi: 'Trong công sở quốc tế, biết cách nói "chủ đề này hay nhưng hãy bàn riêng sau" là kỹ năng cực kỳ giá trị để cuộc họp không kéo dài vô tận.',
        en: 'Knowing how to politely park an off-topic point keeps meetings focused without hurting team morale.',
      },
      vocab: [
        { en: 'get sidetracked', ipa: '/ɡet ˈsaɪd.trækt/', vi: 'bị lạc đề, đi chệch hướng', example: "Let's be careful not to get sidetracked by minor details.", exampleVi: 'Hãy cẩn thận kẻo bị lạc đề bởi mấy chi tiết nhỏ.' },
        { en: 'take it offline', ipa: '/teɪk ɪt ˈɔːf.laɪn/', vi: 'bàn riêng sau cuộc họp', example: 'That is a great point—can we take it offline after this call?', exampleVi: 'Ý kiến rất hay—chúng ta bàn riêng sau cuộc gọi này được không?' },
        { en: 'table a topic', ipa: '/ˈteɪ.bəl ə ˈtɑː.pɪk/', vi: 'tạm gác lại một chủ đề để bàn sau', example: 'Let us table the pricing question until next Tuesday.', exampleVi: 'Hãy tạm gác câu hỏi về giá đến thứ Ba tuần sau nhé.' },
        { en: 'time-conscious', ipa: '/ˈtaɪmˌkɑːn.ʃəs/', vi: 'ý thức về thời gian', example: 'I want to be time-conscious since we only have ten minutes left.', exampleVi: 'Tôi muốn chú ý thời gian vì chúng ta chỉ còn 10 phút.' },
        { en: 'circle back', ipa: '/ˈsɜːr.kəl bæk/', vi: 'quay lại trao đổi sau', example: 'I will circle back with you on that via Slack.', exampleVi: 'Tôi sẽ quay lại trao đổi với bạn về việc đó qua Slack.' },
      ],
      patterns: [
        {
          en: "That's an important point, but to stay on track, let's take it offline.",
          vi: 'Đó là điểm rất quan trọng, nhưng để bám sát tiến độ, hãy bàn riêng sau nhé.',
        },
        {
          en: 'Being mindful of the time, could we table [this topic] for now?',
          vi: 'Vì thời gian có hạn, chúng ta có thể tạm gác [chủ đề này] lại lúc này được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'sidetracked /ˈsaɪd.trækt/',
          ipa: '/ˈsaɪd.trækt/',
          tip: { vi: 'Âm cuối -ed sau /k/ phát âm là /t/: side-trakt.', en: 'Pronounce the -ed ending as /t/ after /k/.' },
          example: 'sidetracked · table · circle back',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Wait, should we also redesign the whole footer color scheme right now?' },
        { speaker: 'B', speakerLabel: 'Chair', text: "That's a fair point, Linh, though I don't want us to get sidetracked from the checkout bug." },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Right, sorry—we only have eight minutes left.' },
        { speaker: 'B', speakerLabel: 'Chair', text: 'No worries at all. Let us table the footer redesign and take it offline after this meeting. I will circle back with you on Slack.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách người điều phối từ chối khéo mà vẫn tôn trọng ý kiến đồng nghiệp.', en: 'Listen to how the chair acknowledges the point before parking it.' },
        { vi: 'Hoàn thành bài nghe 3 câu bên dưới.', en: 'Complete the 3-question listening check.' },
      ],
      voicePromptEn: "That's a great point, but being mindful of the time, let's take it offline and circle back later.",
      voicePromptVi: 'Ý kiến rất hay, nhưng vì thời gian có hạn, hãy bàn riêng sau và trao đổi lại nhé.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng kết hành động (Action Items) & Chốt người phụ trách!', en: 'Day 4: Assigning Action Items & Closing Strong!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn phương án chính xác.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w107d3-q1',
            question: { vi: 'Nhóm đang tập trung giải quyết vấn đề gì?', en: 'What issue is the team supposed to focus on?' },
            options: ['Footer color scheme', 'Checkout bug', 'Slack setup'],
            correctIndex: 1,
            explanation: { vi: 'Chair nói không muốn bị lạc đề khỏi "the checkout bug".', en: 'The chair mentions staying focused on the checkout bug.' },
          },
          {
            id: 'w107d3-q2',
            question: { vi: 'Cuộc họp còn bao nhiêu thời gian?', en: 'How much time is left in the meeting?' },
            options: ['Eight minutes', 'Fifteen minutes', 'Half an hour'],
            correctIndex: 0,
            explanation: { vi: 'Linh nói: "we only have eight minutes left".', en: 'Linh says only eight minutes are left.' },
          },
          {
            id: 'w107d3-q3',
            question: { vi: 'Họ sẽ trao đổi lại về thiết kế footer qua kênh nào?', en: 'How will the chair follow up on the footer redesign?' },
            options: ['In next month meeting', 'On Slack', 'By phone'],
            correctIndex: 1,
            explanation: { vi: 'Chair nói: "I will circle back with you on Slack."', en: 'The chair will circle back on Slack.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'action-items-closing',
      title: { vi: 'Chốt Action Items & Kết thúc cuộc họp', en: 'Assigning Action Items & Closing' },
      subtitle: { vi: 'action item, owner, follow up, recap', en: 'End every meeting with clear owners and deadlines' },
      goal: {
        vi: 'Tóm tắt quyết định quan trọng, giao việc rõ người – rõ hạn và kết thúc đúng giờ.',
        en: 'Summarize key decisions, assign clear action items, and close on time.',
      },
      intro: {
        vi: 'Cuộc họp chỉ thực sự hiệu quả khi kết thúc bằng "ai làm gì, khi nào xong". Hôm nay bạn sẽ học cách tóm tắt nhanh gọn trong 30 giây cuối.',
        en: 'A meeting only succeeds if everyone leaves knowing who owns what and by when.',
      },
      vocab: [
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.təm/', vi: 'đầu việc cần làm sau họp', example: 'Let us review our action items before we log off.', exampleVi: 'Hãy rà soát các đầu việc cần làm trước khi thoát cuộc họp.' },
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'tóm tắt lại', example: 'To recap, David will send the draft by Wednesday.', exampleVi: 'Tóm lại, David sẽ gửi bản nháp trước thứ Tư.' },
        { en: 'owner', ipa: '/ˈoʊ.nɚ/', vi: 'người chịu trách nhiệm chính', example: 'Every task needs a clear owner and a due date.', exampleVi: 'Mỗi nhiệm vụ cần có người phụ trách rõ ràng và hạn chót.' },
        { en: 'minutes', ipa: '/ˈmɪn.ɪts/', vi: 'biên bản cuộc họp', example: 'I will share the meeting minutes in our channel shortly.', exampleVi: 'Tôi sẽ gửi biên bản cuộc họp lên kênh chung ngay.' },
        { en: 'give back time', ipa: '/ɡɪv bæk taɪm/', vi: 'kết thúc sớm để trả lại thời gian cho mọi người', example: 'We are done early, so I will give you back five minutes.', exampleVi: 'Chúng ta xong sớm nên tôi trả lại mọi người 5 phút nhé.' },
      ],
      patterns: [
        {
          en: 'Just to recap, [Alex] owns [the client deck] due [Thursday].',
          vi: 'Tóm tắt lại nhé, [Alex] phụ trách [bộ slide khách hàng], hạn [thứ Năm].',
        },
        {
          en: "I'll send out the meeting minutes right after this call.",
          vi: 'Tôi sẽ gửi biên bản cuộc họp ngay sau cuộc gọi này.',
        },
      ],
      pronunciation: [
        {
          sound: 'recap /ˈriː.kæp/',
          ipa: '/ˈriː.kæp/',
          tip: { vi: 'Nhấn âm đầu REE-kap khi là danh từ hoặc động từ tóm tắt nhanh.', en: 'Stress the first syllable: REE-kap.' },
          example: 'recap · action item · minutes',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chair', text: 'We have three minutes left, so let me do a quick recap of our action items.' },
        { speaker: 'A', speakerLabel: 'Chair', text: 'First, Mia is the owner for the updated timeline, due tomorrow at five.' },
        { speaker: 'B', speakerLabel: 'Mia', text: 'Confirmed, I will drop it in the shared folder tomorrow afternoon.' },
        { speaker: 'A', speakerLabel: 'Chair', text: 'Great. I will send out the meeting minutes shortly. Thanks everyone—I will give you back two minutes!' },
      ],
      missionSteps: [
        { vi: 'Nghe phần tổng kết cuối cuộc họp và trả lời 3 câu hỏi.', en: 'Listen to the meeting wrap-up and answer 3 questions.' },
        { vi: 'Tập nói câu giao việc rõ người và hạn chót.', en: 'Practice assigning an owner and due date aloud.' },
      ],
      voicePromptEn: 'Just to recap, Mia owns the updated timeline due tomorrow, and I will send the meeting minutes shortly.',
      voicePromptVi: 'Tóm tắt lại nhé, Mia phụ trách bảng tiến độ mới hạn ngày mai, và tôi sẽ gửi biên bản cuộc họp ngay sau đây.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép trọn quy trình điều phối cuộc họp 60 giây!', en: 'Day 5: Full 60-second meeting moderation flow!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng về action items.', en: 'Listen and select the accurate action item details.' },
        items: [
          {
            id: 'w107d4-q1',
            question: { vi: 'Mia phụ trách đầu việc gì?', en: 'What action item does Mia own?' },
            options: ['Meeting minutes', 'Updated timeline', 'Client invoice'],
            correctIndex: 1,
            explanation: { vi: 'Mia phụ trách "the updated timeline".', en: 'Mia is the owner for the updated timeline.' },
          },
          {
            id: 'w107d4-q2',
            question: { vi: 'Hạn chót của Mia là khi nào?', en: 'When is Mia due?' },
            options: ['Tomorrow at 5 p.m.', 'Friday morning', 'Next Monday'],
            correctIndex: 0,
            explanation: { vi: 'Chair nói: "due tomorrow at five".', en: 'The deadline is tomorrow at five.' },
          },
          {
            id: 'w107d4-q3',
            question: { vi: 'Cuộc họp kết thúc sớm bao nhiêu phút?', en: 'How much time does the chair give back?' },
            options: ['Five minutes', 'Two minutes', 'Ten minutes'],
            correctIndex: 1,
            explanation: { vi: 'Chair nói: "I will give you back two minutes!"', en: 'The chair gives back two minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-meeting-facilitation',
      title: { vi: 'Ghép trọn chuỗi điều phối chuyên nghiệp', en: 'Full Meeting Facilitation Flow' },
      subtitle: { vi: 'Open → Transition → Park → Recap', en: 'Combine all four meeting skills smoothly' },
      goal: {
        vi: 'Kết hợp mượt mà 4 bước: mở họp, chuyển mục, kéo về trọng tâm và chốt action items.',
        en: 'Combine opening, transitioning, parking tangents, and recapping in one cohesive flow.',
      },
      intro: {
        vi: 'Hôm nay chúng ta nối toàn bộ các kỹ năng Tuần 107 thành một kịch bản điều phối hoàn chỉnh.',
        en: 'Today we connect all four Week 107 skills into one seamless facilitation flow.',
      },
      vocab: [
        { en: 'facilitate', ipa: '/fəˈsɪl.ɪ.teɪt/', vi: 'điều phối, dẫn dắt', example: 'I will facilitate Friday’s retrospective.', exampleVi: 'Tôi sẽ điều phối buổi tổng kết thứ Sáu.' },
        { en: 'align on', ipa: '/əˈlaɪn ɑːn/', vi: 'thống nhất về', example: 'We need to align on priorities before Q4.', exampleVi: 'Chúng ta cần thống nhất thứ tự ưu tiên trước Quý 4.' },
        { en: 'keep things moving', ipa: '/kiːp θɪŋz ˈmuː.vɪŋ/', vi: 'giữ nhịp cuộc họp trôi chảy', example: 'To keep things moving, let us focus on blockers.', exampleVi: 'Để giữ nhịp cuộc họp, hãy tập trung vào các điểm nghẽn.' },
      ],
      patterns: [
        {
          en: "To keep things moving, let's [table that] and [align on the next steps].",
          vi: 'Để giữ nhịp cuộc họp, hãy [tạm gác việc đó] và [thống nhất các bước tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'facilitate /fəˈsɪl.ɪ.teɪt/',
          ipa: '/fəˈsɪl.ɪ.teɪt/',
          tip: { vi: 'Nhấn âm thứ hai: fờ-SI-lờ-tết.', en: 'Stress the second syllable: fuh-SIL-uh-tate.' },
          example: 'facilitate · align on · keep things moving',
        },
      ],
      audioLines: [
        "Thanks for joining, team. Let's kick off and align on our release plan.",
        "First on the agenda is QA status—I'll hand it over to Ken.",
        'Great update. Before we move on, any quick questions?',
        "Good point, let's take that design debate offline so we stay on track.",
        'To recap, Ken owns the bug list due Thursday. Thanks, everyone!',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo 5 câu nối mạch từ đầu đến cuối cuộc họp.', en: 'Listen and shadow all 5 lines from opening to recap.' },
        { vi: 'Tự thu âm lại đoạn tóm tắt điều phối của bạn.', en: 'Record your own full facilitation summary.' },
      ],
      voicePromptEn: "Let's kick off and align on our plan. To keep things moving, let's take that offline and recap our action items.",
      voicePromptVi: 'Hãy bắt đầu và thống nhất kế hoạch. Để giữ nhịp cuộc họp, hãy bàn riêng việc đó và tổng kết các đầu việc cần làm.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ điều phối cuộc họp!', en: 'Day 6: Speed Drill on meeting moderation!' },
    },
    {
      dayNumber: 6,
      slug: 'meeting-moderation-speed-drill',
      title: { vi: 'Phản xạ nhanh: Điều phối cuộc họp', en: 'Speed Drill: Running Meetings' },
      subtitle: { vi: 'Trả lời trong 4–5 giây không ngập ngừng', en: 'Respond smoothly in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì khi cần mở họp, chuyển chủ đề, ngắt lạc đề và chốt việc.',
        en: 'React instantly in English when moderating a live meeting.',
      },
      intro: {
        vi: 'Trong cuộc họp thật, bạn chỉ có vài giây để dẫn dắt. Hãy bật phản xạ với 4 tình huống tốc độ cao dưới đây!',
        en: 'In real meetings you only have seconds to steer the room. Train your reflexes with these 4 prompts!',
      },
      vocab: [
        { en: 'stay on schedule', ipa: '/steɪ ɑːn ˈskedʒ.uːl/', vi: 'đúng lịch trình', example: 'Let us stay on schedule and start now.', exampleVi: 'Hãy giữ đúng lịch và bắt đầu ngay nhé.' },
      ],
      patterns: [
        { en: "Let's [kick off / move on / wrap up].", vi: 'Hãy [bắt đầu / chuyển mục / kết thúc] nào.' },
      ],
      pronunciation: [
        {
          sound: 'schedule /ˈskedʒ.uːl/',
          ipa: '/ˈskedʒ.uːl/',
          tip: { vi: 'Giọng Mỹ đọc là SKED-jool (âm /sk/).', en: 'US pronunciation starts with /sk/: SKED-jool.' },
          example: 'schedule · agenda · recap',
        },
      ],
      audioLines: [
        'Respond within four to five seconds to each meeting prompt.',
      ],
      missionSteps: [
        { vi: 'Bấm chạy từng câu hỏi tốc độ và nói to trước khi hết giờ.', en: 'Run each speed prompt and answer aloud before the timer ends.' },
      ],
      voicePromptEn: 'Thanks everyone for joining. Let us kick off with item one on the agenda.',
      voicePromptVi: 'Cảm ơn mọi người đã tham gia. Hãy bắt đầu với mục một trong chương trình.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chủ trì cuộc họp tuần cùng team!', en: 'Day 7: Role-play chairing a weekly team sync!' },
      speedDrill: [
        {
          id: 'w107-sd1',
          questionEn: 'Everyone just joined the Zoom call. How do you kick off the meeting?',
          questionVi: 'Mọi người vừa vào Zoom. Bạn mở đầu cuộc họp thế nào?',
          responseSeconds: 5,
          modelAnswerEn: "Thanks everyone for joining on time. Let's kick off by reviewing today's agenda.",
          hintVi: 'Dùng "kick off" và "agenda".',
        },
        {
          id: 'w107-sd2',
          questionEn: 'Item one is finished. How do you pass the mic to Sarah?',
          questionVi: 'Mục một đã xong. Bạn nhường lời cho Sarah thế nào?',
          responseSeconds: 5,
          modelAnswerEn: "Let's move on to item two. I'll hand it over to Sarah for the marketing update.",
          hintVi: 'Dùng "move on to" và "hand it over to".',
        },
        {
          id: 'w107-sd3',
          questionEn: 'Two teammates are debating a minor topic for too long. How do you stop it politely?',
          questionVi: 'Hai đồng nghiệp đang tranh luận quá lâu về một chi tiết nhỏ. Bạn ngắt khéo thế nào?',
          responseSeconds: 5,
          modelAnswerEn: "Those are great points, but to stay on track, let's take this offline after the call.",
          hintVi: 'Dùng "stay on track" và "take this offline".',
        },
        {
          id: 'w107-sd4',
          questionEn: 'Only two minutes remain. How do you close the meeting?',
          questionVi: 'Chỉ còn 2 phút. Bạn chốt cuộc họp thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'To recap, Alex owns the draft due Friday. I will send the minutes shortly—thanks everyone!',
          hintVi: 'Dùng "To recap" + người phụ trách + "minutes".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-weekly-sync',
      title: { vi: 'Nhập vai: Chủ trì cuộc họp tuần', en: 'Role-Play: Chairing a Weekly Sync' },
      subtitle: { vi: 'Thực hành trọn vẹn với đồng nghiệp Alex', en: 'Lead a full 4-turn sync with Alex' },
      goal: {
        vi: 'Tự tin điều phối một buổi họp nhóm hoàn chỉnh từ mở đầu đến chốt action items.',
        en: 'Confidently chair a complete team sync from opening to action-item recap.',
      },
      intro: {
        vi: 'Đã đến lúc thực hành! Bạn đóng vai Trưởng nhóm điều phối buổi họp tuần với đồng nghiệp Alex.',
        en: 'Time to put it all together! You are the team lead chairing a weekly sync with Alex.',
      },
      vocab: [
        { en: 'sync up', ipa: '/sɪŋk ʌp/', vi: 'họp đồng bộ thông tin nhanh', example: 'Let us sync up for fifteen minutes.', exampleVi: 'Hãy họp nhanh 15 phút để đồng bộ thông tin.' },
      ],
      patterns: [
        { en: "Let's kick off... / Let's take that offline... / Just to recap...", vi: 'Hãy bắt đầu... / Hãy bàn riêng sau... / Tóm tắt lại...' },
      ],
      pronunciation: [
        {
          sound: 'sync up /sɪŋk ʌp/',
          ipa: '/sɪŋk ʌp/',
          tip: { vi: 'Nối âm /k/ sang /ʌ/: sin-KUP.', en: 'Link /k/ to /ʌ/: sin-KUP.' },
          example: 'sync up · wrap up · circle back',
        },
      ],
      audioLines: [
        'Role-play ready: you are chairing the weekly product sync.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Alex và tự chấm theo bảng tiêu chí.', en: 'Complete all 4 turns with Alex and self-check against the rubric.' },
      ],
      voicePromptEn: "Thanks for joining, Alex. Today's objective is to finalize the launch checklist.",
      voicePromptVi: 'Cảm ơn Alex đã tham gia. Mục tiêu hôm nay là chốt danh sách kiểm tra trước khi ra mắt.',
      nextDayTeaser: { vi: 'Tuần 108: Báo cáo tiến độ & Điểm nghẽn dự án!', en: 'Week 108: Project Progress & Bottlenecks!' },
      rolePlay: {
        scenario: { vi: 'Bạn là Trưởng nhóm đang chủ trì cuộc họp tuần 15 phút với Alex.', en: 'You are the team lead chairing a 15-minute weekly sync with Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Team Lead (Người chủ trì cuộc họp)',
        lines: [
          { speaker: 'partner', en: 'Morning! Everyone is on the call now. Are we ready to start?', vi: 'Chào bạn! Mọi người đã vào đủ rồi. Mình bắt đầu được chưa?' },
          { speaker: 'learner', en: "Yes, thanks everyone for joining. Let's kick off—our main objective today is to finalize Friday's launch checklist.", vi: 'Rồi, cảm ơn mọi người đã tham gia. Hãy bắt đầu—mục tiêu chính hôm nay là chốt checklist ra mắt thứ Sáu.', hint: { vi: 'Dùng "kick off" và "objective".', en: 'Use "kick off" and "objective".' } },
          { speaker: 'partner', en: 'Got it. Before we check the bugs, I also wanted to ask about redesigning our office posters—should we discuss that now?', vi: 'Rõ rồi. Trước khi xem lỗi, mình cũng muốn hỏi về việc thiết kế lại poster văn phòng—mình bàn luôn bây giờ nhé?' },
          { speaker: 'learner', en: "That's a good point, Alex, but to stay on track, let's table the posters and take it offline after this call.", vi: 'Ý hay đấy Alex, nhưng để bám sát tiến độ, hãy tạm gác vụ poster lại và bàn riêng sau cuộc họp nhé.', hint: { vi: 'Dùng "stay on track" và "take it offline".', en: 'Use "stay on track" and "take it offline".' } },
          { speaker: 'partner', en: 'Makes sense. My QA update is done—who should go next?', vi: 'Hợp lý đấy. Phần cập nhật QA của mình xong rồi—ai nói tiếp theo nhỉ?' },
          { speaker: 'learner', en: "Let's move on to the marketing item. I'll hand it over to you to touch on the email campaign.", vi: 'Hãy chuyển sang mục marketing. Mình nhường lời cho bạn nói ngắn gọn về chiến dịch email nhé.', hint: { vi: 'Dùng "move on to" và "hand it over to".', en: 'Use "move on to" and "hand it over to".' } },
          { speaker: 'partner', en: 'The email campaign is ready to send Thursday afternoon. Anything else before we close?', vi: 'Chiến dịch email sẵn sàng gửi chiều thứ Năm. Còn gì nữa trước khi kết thúc không?' },
          { speaker: 'learner', en: "Just to recap, Alex owns the email launch due Thursday, and I'll send the meeting minutes shortly. Thanks, everyone!", vi: 'Tóm tắt lại nhé, Alex phụ trách gửi email hạn thứ Năm, còn mình sẽ gửi biên bản họp ngay sau đây. Cảm ơn mọi người!', hint: { vi: 'Dùng "Just to recap", "owns", và "meeting minutes".', en: 'Use "Just to recap", "owns", and "meeting minutes".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w107-c1', label: { vi: 'Mở đầu rõ mục tiêu & chương trình', en: 'Clear opening & agenda' }, description: { vi: 'Dùng tự nhiên "kick off", "agenda", "objective".', en: 'Used "kick off", "agenda", or "objective" naturally.' }, maxPoints: 5 },
        { id: 'w107-c2', label: { vi: 'Chuyển mục & xử lý lạc đề khéo léo', en: 'Smooth transitions & tangent handling' }, description: { vi: 'Dùng "move on to", "take it offline", "stay on track".', en: 'Used "move on to" and "take it offline" politely.' }, maxPoints: 5 },
        { id: 'w107-c3', label: { vi: 'Chốt rõ Action Items & người phụ trách', en: 'Clear action-item recap' }, description: { vi: 'Nêu rõ ai làm gì, hạn chót khi nào trước khi kết thúc.', en: 'Named owner and due date before closing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_108 = buildWeekLessons({
  weekNumber: 108,
  level: 'Level A2→B1',
  weekTitleVi: 'Báo cáo tiến độ & Điểm nghẽn dự án',
  weekTitleEn: 'Project Progress & Bottlenecks',
  days: [
    {
      dayNumber: 1,
      slug: 'status-updates-on-track',
      title: { vi: 'Báo cáo tiến độ: Đúng hạn hay Chậm trễ', en: 'Reporting Status: On Track vs. Behind' },
      subtitle: { vi: 'on schedule, ahead of schedule, behind schedule, milestone', en: 'Give crisp, honest project status updates' },
      goal: {
        vi: 'Báo cáo ngắn gọn tiến độ công việc: đang đúng hạn, vượt tiến độ hay bị chậm.',
        en: 'Report whether a project is on, ahead of, or behind schedule clearly.',
      },
      intro: {
        vi: 'Trong buổi stand-up hay báo cáo tuần, sếp chỉ cần nghe 3 điều: đang ở đâu, có đúng hạn không, và có vướng mắc gì không.',
        en: 'In weekly stand-ups, managers want three things: where you are, if you are on schedule, and whether anything is blocking you.',
      },
      vocab: [
        { en: 'on schedule', ipa: '/ɑːn ˈskedʒ.uːl/', vi: 'đúng tiến độ', example: 'The mobile redesign is currently on schedule.', exampleVi: 'Phần thiết kế lại di động hiện đang đúng tiến độ.' },
        { en: 'ahead of schedule', ipa: '/əˈhed əv ˈskedʒ.uːl/', vi: 'vượt tiến độ, sớm hơn dự kiến', example: 'We finished testing two days ahead of schedule.', exampleVi: 'Chúng tôi hoàn thành kiểm thử sớm hơn dự kiến hai ngày.' },
        { en: 'behind schedule', ipa: '/bɪˈhaɪnd ˈskedʒ.uːl/', vi: 'chậm tiến độ', example: 'Data migration is slightly behind schedule.', exampleVi: 'Việc chuyển dữ liệu đang hơi chậm tiến độ một chút.' },
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'We hit our first major milestone yesterday.', exampleVi: 'Chúng tôi đã đạt cột mốc lớn đầu tiên vào hôm qua.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'hoàn tất nốt', example: 'We are wrapping up the final QA checks today.', exampleVi: 'Hôm nay chúng tôi đang hoàn tất các bước kiểm tra QA cuối cùng.' },
      ],
      patterns: [
        {
          en: 'We are currently [on schedule / slightly behind schedule] for [the Q2 launch].',
          vi: 'Hiện tại chúng tôi đang [đúng tiến độ / hơi chậm tiến độ] cho [đợt ra mắt Quý 2].',
        },
        {
          en: 'We hit [the beta milestone] [two days ahead of schedule].',
          vi: 'Chúng tôi đã đạt [cột mốc beta] [sớm hơn dự kiến hai ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'milestone /ˈmaɪl.stoʊn/',
          ipa: '/ˈmaɪl.stoʊn/',
          tip: { vi: 'Âm /aɪ/ dài ở "mile", nối gọn sang /st/: MAIL-stohn.', en: 'Clear /aɪ/ in "mile" followed by /stoʊn/.' },
          example: 'milestone · on schedule · behind schedule',
        },
      ],
      audioLines: [
        'Here is a quick status update on the website launch.',
        'Design and copywriting are both on schedule for Friday.',
        'In fact, our content team finished two days ahead of schedule.',
        'However, the payment integration is slightly behind schedule.',
        'We expect to hit our next milestone by Wednesday afternoon.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu báo cáo tiến độ và chú ý cặp từ "ahead of / behind schedule".', en: 'Listen to the 5 status lines and note "ahead of / behind schedule".' },
        { vi: 'Thu âm 2 câu cập nhật tiến độ một dự án bạn đang làm.', en: 'Record a 2-sentence status update for a current task.' },
      ],
      voicePromptEn: 'Overall we are on schedule, though the payment integration is slightly behind schedule.',
      voicePromptVi: 'Nhìn chung chúng tôi đang đúng tiến độ, tuy nhiên phần tích hợp thanh toán hơi chậm một chút.',
      nextDayTeaser: { vi: 'Ngày 2: Gọi tên "điểm nghẽn" (bottleneck & blocker)!', en: 'Day 2: Naming bottlenecks and blockers!' },
    },
    {
      dayNumber: 2,
      slug: 'identifying-bottlenecks-blockers',
      title: { vi: 'Nêu rõ Điểm nghẽn & Nguyên nhân', en: 'Identifying Bottlenecks & Blockers' },
      subtitle: { vi: 'bottleneck, blocker, hold up, depend on', en: 'Explain what is slowing the project down' },
      goal: {
        vi: 'Nghe hiểu và diễn đạt chính xác điểm nghẽn đang làm chậm tiến độ dự án.',
        en: 'Identify and explain project bottlenecks and dependencies clearly.',
      },
      intro: {
        vi: 'Thay vì chỉ nói "chúng tôi bị chậm", tiếng Anh công sở dùng từ "bottleneck" (nút thắt cổ chai) hoặc "blocker" (điểm nghẽn) để chỉ đúng khâu đang bị kẹt.',
        en: 'Instead of just saying "we are late", workplace English uses "bottleneck" and "blocker" to pinpoint where work is stuck.',
      },
      vocab: [
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'điểm nghẽn (nút thắt cổ chai)', example: 'Legal review has become our biggest bottleneck.', exampleVi: 'Khâu duyệt pháp lý đã trở thành điểm nghẽn lớn nhất.' },
        { en: 'blocker', ipa: '/ˈblɑː.kɚ/', vi: 'trở ngại làm tắc công việc', example: 'Do you have any blockers before tomorrow’s release?', exampleVi: 'Bạn có trở ngại nào trước buổi phát hành ngày mai không?' },
        { en: 'hold up', ipa: '/hoʊld ʌp/', vi: 'làm đình trệ, kéo chậm', example: 'Missing client assets are holding up the build.', exampleVi: 'Việc thiếu tài liệu từ khách hàng đang làm chậm quá trình dựng.' },
        { en: 'dependency', ipa: '/dɪˈpen.dən.si/', vi: 'sự phụ thuộc giữa các khâu', example: 'There is a key dependency on the backend API.', exampleVi: 'Có một điểm phụ thuộc quan trọng vào API của backend.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'báo cáo lên cấp trên để xử lý', example: 'If we do not hear back today, I will escalate it.', exampleVi: 'Nếu hôm nay chưa có phản hồi, tôi sẽ báo cáo lên cấp trên.' },
      ],
      patterns: [
        {
          en: 'The main bottleneck right now is [waiting for vendor approval].',
          vi: 'Điểm nghẽn chính lúc này là [đang chờ nhà cung cấp phê duyệt].',
        },
        {
          en: '[Missing API access] is holding up [our testing phase].',
          vi: '[Việc thiếu quyền truy cập API] đang làm chậm [giai đoạn kiểm thử].',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck /ˈbɑː.təl.nek/',
          ipa: '/ˈbɑː.təl.nek/',
          tip: { vi: 'Nhấn âm đầu: BOT-təl-nek (từ ghép bottle + neck).', en: 'Stress the first syllable: BOT-uhl-nek.' },
          example: 'bottleneck · blocker · escalate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'PM', text: 'Hey Tuan, how is the client portal looking for Friday?' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Frontend is done, but we have a blocker on the security sign-off.' },
        { speaker: 'A', speakerLabel: 'PM', text: 'Got it—is that holding up deployment?' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Yes, it is our main bottleneck right now. If they do not approve it by noon, we should escalate it.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn trao đổi về điểm nghẽn và làm bài kiểm tra 3 câu.', en: 'Listen to the blocker discussion and answer 3 questions.' },
      ],
      voicePromptEn: 'Waiting for security sign-off is our main bottleneck, and it is holding up deployment.',
      voicePromptVi: 'Việc chờ phê duyệt bảo mật là điểm nghẽn chính và đang làm chậm quá trình triển khai.',
      nextDayTeaser: { vi: 'Ngày 3: Đề xuất giải pháp gỡ nghẽn (Workaround & Mitigation)!', en: 'Day 3: Proposing workarounds and solutions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w108d2-q1',
            question: { vi: 'Phần nào của dự án đã hoàn thành?', en: 'Which part of the project is already done?' },
            options: ['Security sign-off', 'Frontend', 'Deployment'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nói: "Frontend is done".', en: 'Tuan says the frontend is done.' },
          },
          {
            id: 'w108d2-q2',
            question: { vi: 'Điểm nghẽn chính hiện tại là gì?', en: 'What is the main bottleneck right now?' },
            options: ['Security sign-off', 'Missing budget', 'Server crash'],
            correctIndex: 0,
            explanation: { vi: 'Họ đang bị kẹt ở khâu "security sign-off".', en: 'The team is blocked on security sign-off.' },
          },
          {
            id: 'w108d2-q3',
            question: { vi: 'Nếu đến trưa chưa được duyệt thì họ sẽ làm gì?', en: 'What will they do if it is not approved by noon?' },
            options: ['Cancel the launch', 'Escalate it', 'Work overtime'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn đề xuất: "we should escalate it".', en: 'Tuan suggests escalating it.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'proposing-workarounds-mitigation',
      title: { vi: 'Đề xuất Giải pháp & Phương án dự phòng', en: 'Proposing Workarounds & Next Steps' },
      subtitle: { vi: 'workaround, unblock, mitigate, in the meantime', en: 'Always pair a blocker with a practical next step' },
      goal: {
        vi: 'Biết cách đề xuất giải pháp tạm thời (workaround) thay vì chỉ báo cáo vấn đề.',
        en: 'Pair every blocker report with a clear workaround or mitigation step.',
      },
      intro: {
        vi: 'Nguyên tắc vàng khi báo cáo điểm nghẽn: đừng chỉ mang vấn đề đến—hãy mang kèm một phương án xử lý hoặc giải pháp tạm thời.',
        en: 'Golden rule of status updates: never bring a problem without a proposed workaround or next step.',
      },
      vocab: [
        { en: 'workaround', ipa: '/ˈwɜːr.kə.raʊnd/', vi: 'giải pháp tạm thời để đi vòng qua lỗi', example: 'We found a temporary workaround using manual export.', exampleVi: 'Chúng tôi đã tìm ra cách xử lý tạm thời bằng cách xuất dữ liệu thủ công.' },
        { en: 'unblock', ipa: '/ʌnˈblɑːk/', vi: 'gỡ nghẽn, tháo gỡ vướng mắc', example: 'Can you help unblock the QA environment today?', exampleVi: 'Hôm nay bạn giúp tháo gỡ vướng mắc ở môi trường QA được không?' },
        { en: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', vi: 'giảm thiểu (rủi ro)', example: 'To mitigate the delay, we can split the release into two phases.', exampleVi: 'Để giảm thiểu chậm trễ, ta có thể chia đợt phát hành làm hai giai đoạn.' },
        { en: 'in the meantime', ipa: '/ɪn ðə ˈmiːn.taɪm/', vi: 'trong thời gian chờ đợi', example: 'In the meantime, our team will draft the user guide.', exampleVi: 'Trong lúc chờ đợi, nhóm sẽ soạn tài liệu hướng dẫn.' },
      ],
      patterns: [
        {
          en: 'To unblock this, we propose [using a temporary workaround].',
          vi: 'Để gỡ nghẽn việc này, chúng tôi đề xuất [dùng giải pháp tạm thời].',
        },
        {
          en: 'In the meantime, we can [keep testing the other modules].',
          vi: 'Trong thời gian chờ, chúng ta có thể [tiếp tục kiểm thử các mô-đun khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt.ɪ.ɡeɪt/',
          ipa: '/ˈmɪt.ɪ.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu: MI-tờ-gết.', en: 'Stress the first syllable: MIT-ih-gate.' },
          example: 'mitigate · workaround · unblock',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead', text: 'Since the vendor API is delayed, how can we mitigate the impact on Friday?' },
        { speaker: 'B', speakerLabel: 'Dev', text: 'We have a clean workaround: we can use cached data for the demo.' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'Smart. And what do you need to unblock the live version?' },
        { speaker: 'B', speakerLabel: 'Dev', text: 'Just an updated key from their support team. In the meantime, we will finish all UI tests.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại về giải pháp tạm thời và trả lời 3 câu hỏi.', en: 'Listen to the workaround discussion and answer 3 questions.' },
      ],
      voicePromptEn: 'To mitigate the delay, we have a temporary workaround, and in the meantime we will finish UI testing.',
      voicePromptVi: 'Để giảm thiểu chậm trễ, chúng tôi có giải pháp tạm thời và trong lúc chờ sẽ hoàn tất kiểm thử giao diện.',
      nextDayTeaser: { vi: 'Ngày 4: Báo cáo rủi ro & Điều chỉnh kỳ vọng (Risk & Buffer)!', en: 'Day 4: Flagging risks early & managing expectations!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án chính xác.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w108d3-q1',
            question: { vi: 'Giải pháp tạm thời cho buổi demo là gì?', en: 'What is the workaround for the demo?' },
            options: ['Postpone the demo', 'Use cached data', 'Build a new API'],
            correctIndex: 1,
            explanation: { vi: 'Dev đề xuất: "we can use cached data for the demo".', en: 'The developer proposes using cached data.' },
          },
          {
            id: 'w108d3-q2',
            question: { vi: 'Họ cần gì để gỡ nghẽn phiên bản thật?', en: 'What do they need to unblock the live version?' },
            options: ['An updated key from support', 'More designers', 'A bigger server'],
            correctIndex: 0,
            explanation: { vi: 'Dev nói: "Just an updated key from their support team."', en: 'They need an updated key from vendor support.' },
          },
          {
            id: 'w108d3-q3',
            question: { vi: 'Trong thời gian chờ đợi, nhóm sẽ làm gì?', en: 'What will the team do in the meantime?' },
            options: ['Take the day off', 'Finish all UI tests', 'Rewrite the backend'],
            correctIndex: 1,
            explanation: { vi: 'Dev nói: "In the meantime, we will finish all UI tests."', en: 'They will finish all UI tests.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'flagging-risks-early',
      title: { vi: 'Cảnh báo Rủi ro sớm & Xin thêm Buffer', en: 'Flagging Risks Early & Managing Expectations' },
      subtitle: { vi: 'flag a risk, buffer, realistic, slip', en: 'Warn stakeholders before a deadline slips' },
      goal: {
        vi: 'Cảnh báo sớm rủi ro trễ hạn một cách chuyên nghiệp để không gây bất ngờ cho sếp và khách hàng.',
        en: 'Flag timeline risks early and propose a realistic buffer.',
      },
      intro: {
        vi: 'Không ai thích bất ngờ phút chót. Học cách "flag a risk early" giúp bạn giữ uy tín và có thêm thời gian đệm (buffer) hợp lý.',
        en: 'Nobody likes last-minute surprises. Flagging a risk early protects your credibility and earns realistic buffer time.',
      },
      vocab: [
        { en: 'flag a risk', ipa: '/flæɡ ə rɪsk/', vi: 'cảnh báo sớm một rủi ro', example: 'I want to flag a risk regarding next week’s deadline.', exampleVi: 'Tôi muốn cảnh báo sớm một rủi ro liên quan đến hạn chót tuần tới.' },
        { en: 'buffer', ipa: '/ˈbʌf.ɚ/', vi: 'thời gian đệm dự phòng', example: 'We built a two-day buffer into the schedule.', exampleVi: 'Chúng tôi đã chừa 2 ngày dự phòng trong lịch trình.' },
        { en: 'slip', ipa: '/slɪp/', vi: 'bị trượt (deadline)', example: 'Without extra QA support, the launch date could slip.', exampleVi: 'Nếu không có thêm hỗ trợ QA, ngày ra mắt có thể bị trượt.' },
        { en: 'realistic', ipa: '/ˌrɪəˈlɪs.tɪk/', vi: 'thực tế, khả thi', example: 'Wednesday is a much more realistic target.', exampleVi: 'Thứ Tư là mốc mục tiêu thực tế hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'I want to flag a potential risk early so we have time to adjust.',
          vi: 'Tôi muốn cảnh báo sớm một rủi ro tiềm ẩn để ta kịp điều chỉnh.',
        },
        {
          en: 'To be realistic, we need a [two-day buffer] so the quality does not suffer.',
          vi: 'Thực tế mà nói, ta cần [2 ngày dự phòng] để chất lượng không bị ảnh hưởng.',
        },
      ],
      pronunciation: [
        {
          sound: 'realistic /ˌrɪəˈlɪs.tɪk/',
          ipa: '/ˌrɪəˈlɪs.tɪk/',
          tip: { vi: 'Nhấn âm thứ ba: ree-uh-LIS-tik.', en: 'Stress the third syllable: ree-uh-LIS-tik.' },
          example: 'realistic · buffer · flag a risk',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hana', text: 'Hi Dan, I want to flag a risk early about the Q3 report.' },
        { speaker: 'B', speakerLabel: 'Dan', text: 'Thanks for the heads-up. What is going on?' },
        { speaker: 'A', speakerLabel: 'Hana', text: 'Two regional teams sent incomplete data, so Friday might slip.' },
        { speaker: 'B', speakerLabel: 'Dan', text: 'Okay, what is a realistic target? Would a two-day buffer to Tuesday work?' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Hana cảnh báo rủi ro sớm cho Dan và làm bài kiểm tra.', en: 'Listen to how Hana flags a risk early and complete the quiz.' },
      ],
      voicePromptEn: 'I want to flag a risk early: without a two-day buffer, Friday’s deadline might slip.',
      voicePromptVi: 'Tôi muốn cảnh báo sớm một rủi ro: nếu không có 2 ngày dự phòng, hạn thứ Sáu có thể bị trượt.',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu báo cáo 30 giây chuẩn công sở!', en: 'Day 5: The 30-second executive status update!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w108d4-q1',
            question: { vi: 'Nguyên nhân khiến báo cáo Q3 có nguy cơ trễ là gì?', en: 'Why might the Q3 report slip?' },
            options: ['Hana is on vacation', 'Two teams sent incomplete data', 'The software crashed'],
            correctIndex: 1,
            explanation: { vi: 'Hana nói: "Two regional teams sent incomplete data".', en: 'Two regional teams sent incomplete data.' },
          },
          {
            id: 'w108d4-q2',
            question: { vi: 'Hạn chót ban đầu có nguy cơ bị trượt là ngày nào?', en: 'Which original deadline might slip?' },
            options: ['Tuesday', 'Wednesday', 'Friday'],
            correctIndex: 2,
            explanation: { vi: 'Hana nói: "so Friday might slip".', en: 'Friday might slip.' },
          },
          {
            id: 'w108d4-q3',
            question: { vi: 'Dan đề xuất thêm bao nhiêu ngày dự phòng?', en: 'How much buffer does Dan suggest?' },
            options: ['Two-day buffer', 'One-week buffer', 'No buffer'],
            correctIndex: 0,
            explanation: { vi: 'Dan hỏi: "Would a two-day buffer to Tuesday work?"', en: 'Dan suggests a two-day buffer.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'executive-status-summary',
      title: { vi: 'Báo cáo Tiến độ 30 Giây Chuẩn Sếp Nghe', en: '30-Second Executive Status Summary' },
      subtitle: { vi: 'Status → Blocker → Action → ETA', en: 'Structure updates so leadership gets it fast' },
      goal: {
        vi: 'Trình bày bản cập nhật dự án súc tích theo khung 4 ý: Tiến độ – Điểm nghẽn – Giải pháp – Dự kiến xong.',
        en: 'Deliver a concise update using Status, Blocker, Action, and ETA.',
      },
      intro: {
        vi: 'Khi báo cáo cho quản lý bận rộn, hãy đi thẳng vào 4 ý: Status (đang ở đâu), Blocker (kẹt gì), Action (đang làm gì), ETA (khi nào xong).',
        en: 'Busy leaders love the 4-part structure: Status, Blocker, Action, and ETA.',
      },
      vocab: [
        { en: 'ETA (estimated time of arrival)', ipa: '/ˌiː.tiːˈeɪ/', vi: 'thời gian dự kiến hoàn thành', example: 'Our ETA for the bug fix is 4 p.m. today.', exampleVi: 'Thời gian dự kiến xong bản vá lỗi là 4 giờ chiều nay.' },
        { en: 'bottom line', ipa: '/ˈbɑː.təm laɪn/', vi: 'điểm mấu chốt, tóm lại', example: 'The bottom line is we need one more day for QA.', exampleVi: 'Tóm lại là chúng ta cần thêm một ngày cho QA.' },
      ],
      patterns: [
        {
          en: 'Status is [on track], the only blocker is [X], and our ETA is [Thursday].',
          vi: 'Tiến độ đang [đúng hạn], điểm nghẽn duy nhất là [X], và dự kiến xong vào [thứ Năm].',
        },
      ],
      pronunciation: [
        {
          sound: 'ETA /ˌiː.tiːˈeɪ/',
          ipa: '/ˌiː.tiːˈeɪ/',
          tip: { vi: 'Đọc rõ từng chữ cái, nhấn nhẹ ở chữ A cuối: ee-tee-AY.', en: 'Pronounce each letter with slight stress on A: ee-tee-AY.' },
          example: 'ETA · bottom line · on track',
        },
      ],
      audioLines: [
        'Quick 30-second update on the billing upgrade.',
        'Overall we are on schedule, with 80 percent of tests passed.',
        'Our only bottleneck is waiting on bank sandbox credentials.',
        'To mitigate this, we are testing with mock data in the meantime.',
        'Our ETA for full sign-off is Thursday at noon.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc theo bản cập nhật 30 giây theo cấu trúc 4 ý.', en: 'Listen and shadow the 4-part 30-second update.' },
        { vi: 'Tự thu âm một bản cập nhật cho công việc tuần này của bạn.', en: 'Record a 30-second update for your own week.' },
      ],
      voicePromptEn: 'Overall we are on schedule. Our only bottleneck is sandbox access, and our ETA for sign-off is Thursday.',
      voicePromptVi: 'Nhìn chung chúng tôi đúng tiến độ. Điểm nghẽn duy nhất là quyền truy cập sandbox, dự kiến hoàn tất thứ Năm.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ báo cáo tiến độ & điểm nghẽn!', en: 'Day 6: Speed Drill on progress & bottlenecks!' },
    },
    {
      dayNumber: 6,
      slug: 'progress-bottlenecks-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tiến độ & Điểm nghẽn', en: 'Speed Drill: Progress & Bottlenecks' },
      subtitle: { vi: 'Trả lời sếp trong 5 giây', en: 'Answer status questions in 5 seconds' },
      goal: {
        vi: 'Trả lời nhanh, trung thực và có giải pháp khi được hỏi về tiến độ dự án.',
        en: 'Respond quickly and solution-first when asked about project status.',
      },
      intro: {
        vi: 'Hãy tưởng tượng sếp vừa hỏi bạn trong buổi stand-up sáng. Trả lời ngay trong 5 giây!',
        en: 'Imagine your manager just asked you during morning stand-up. Answer within 5 seconds!',
      },
      vocab: [
        { en: 'stand-up', ipa: '/ˈstænd.ʌp/', vi: 'cuộc họp đứng cập nhật nhanh hằng ngày', example: 'Let us keep stand-up under ten minutes.', exampleVi: 'Hãy giữ buổi stand-up dưới 10 phút nhé.' },
      ],
      patterns: [
        { en: 'We are [on/behind] schedule because of [X].', vi: 'Chúng tôi đang [đúng/chậm] tiến độ vì [X].' },
      ],
      pronunciation: [
        {
          sound: 'behind /bɪˈhaɪnd/',
          ipa: '/bɪˈhaɪnd/',
          tip: { vi: 'Nhấn âm hai: bih-HAIND, nhớ bật nhẹ âm /d/ cuối.', en: 'Stress the second syllable: bih-HAIND.' },
          example: 'behind schedule · ahead of schedule',
        },
      ],
      audioLines: ['Answer each stand-up prompt before the timer runs out.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu hỏi phản xạ tốc độ cao.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'We hit our beta milestone ahead of schedule, and our next ETA is Monday.',
      voicePromptVi: 'Chúng tôi đạt cột mốc beta sớm hơn dự kiến, và mốc tiếp theo dự kiến xong vào thứ Hai.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp Stand-up báo cáo tiến độ với PM!', en: 'Day 7: Role-play a project stand-up with your PM!' },
      speedDrill: [
        {
          id: 'w108-sd1',
          questionEn: 'How is the Q3 design project going? Are we on track?',
          questionVi: 'Dự án thiết kế Quý 3 sao rồi? Có đúng tiến độ không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, we are currently on schedule, and we expect to hit our next milestone by Friday.',
          hintVi: 'Dùng "on schedule" và "milestone".',
        },
        {
          id: 'w108-sd2',
          questionEn: 'What is holding up the mobile release right now?',
          questionVi: 'Điều gì đang làm chậm bản phát hành di động lúc này?',
          responseSeconds: 5,
          modelAnswerEn: 'Our main bottleneck is waiting for legal approval, which is holding up final deployment.',
          hintVi: 'Dùng "bottleneck" và "holding up".',
        },
        {
          id: 'w108-sd3',
          questionEn: 'Do you have a workaround while we wait for the vendor?',
          questionVi: 'Bạn có giải pháp tạm thời trong lúc chờ nhà cung cấp không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, we can use mock data as a workaround, and in the meantime we will finish UI testing.',
          hintVi: 'Dùng "workaround" và "in the meantime".',
        },
        {
          id: 'w108-sd4',
          questionEn: 'Is Friday still realistic, or do we need a buffer?',
          questionVi: 'Thứ Sáu còn khả thi không, hay ta cần thêm thời gian đệm?',
          responseSeconds: 5,
          modelAnswerEn: 'I want to flag a risk early: to be realistic, we need a two-day buffer so quality does not slip.',
          hintVi: 'Dùng "flag a risk", "realistic", và "buffer".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-project-standup',
      title: { vi: 'Nhập vai: Họp Stand-up & Gỡ Điểm nghẽn', en: 'Role-Play: Project Stand-up & Blockers' },
      subtitle: { vi: 'Báo cáo tiến độ và đề xuất giải pháp với PM Rachel', en: 'Report status and propose a workaround with Rachel' },
      goal: {
        vi: 'Báo cáo trung thực tiến độ, nêu rõ điểm nghẽn và thương lượng thời gian đệm hợp lý.',
        en: 'Deliver an honest status update, name the blocker, and propose a realistic workaround.',
      },
      intro: {
        vi: 'Trong buổi họp 1-1 với Quản lý dự án Rachel, bạn cần báo cáo tình trạng thực tế và đề xuất phương án xử lý điểm nghẽn.',
        en: 'In a 1-on-1 check-in with PM Rachel, report your real status and propose a path forward.',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɔːf/', vi: 'sự phê duyệt chính thức', example: 'We need client sign-off before publishing.', exampleVi: 'Chúng ta cần khách hàng phê duyệt chính thức trước khi đăng.' },
      ],
      patterns: [
        { en: 'The main bottleneck is... / To mitigate this, we can...', vi: 'Điểm nghẽn chính là... / Để giảm thiểu, ta có thể...' },
      ],
      pronunciation: [
        {
          sound: 'sign-off /ˈsaɪn.ɔːf/',
          ipa: '/ˈsaɪn.ɔːf/',
          tip: { vi: 'Nhấn âm đầu: SAIN-off, âm g câm trong "sign".', en: 'Silent "g" in sign: SAIN-off.' },
          example: 'sign-off · ETA · workaround',
        },
      ],
      audioLines: ['Role-play ready: update PM Rachel on your project status.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trao đổi với Rachel.', en: 'Complete all 4 turns with Rachel.' },
      ],
      voicePromptEn: 'Backend is ahead of schedule, but waiting on client assets is holding up the frontend.',
      voicePromptVi: 'Backend đang vượt tiến độ, nhưng việc chờ tài liệu từ khách hàng đang làm chậm frontend.',
      nextDayTeaser: { vi: 'Tuần 109: Phản hồi công việc mang tính xây dựng!', en: 'Week 109: Giving Constructive Feedback!' },
      rolePlay: {
        scenario: { vi: 'Bạn đang họp cập nhật tiến độ với Quản lý dự án Rachel.', en: 'You are in a project check-in with PM Rachel.' },
        partnerName: 'Rachel',
        learnerRole: 'Project Member (Thành viên dự án)',
        lines: [
          { speaker: 'partner', en: 'Hey! Give me a quick update on the client dashboard. Are we on schedule for Friday?', vi: 'Chào bạn! Cập nhật nhanh cho mình về dashboard khách hàng nhé. Thứ Sáu có đúng tiến độ không?' },
          { speaker: 'learner', en: 'Backend is actually two days ahead of schedule, but the frontend is slightly behind schedule right now.', vi: 'Thực ra backend đang vượt tiến độ 2 ngày, nhưng frontend hiện hơi chậm một chút.', hint: { vi: 'Dùng "ahead of schedule" và "behind schedule".', en: 'Use "ahead of schedule" and "behind schedule".' } },
          { speaker: 'partner', en: 'Oh, what is causing the delay on the frontend? Any blockers?', vi: 'Ồ, điều gì làm frontend bị chậm thế? Có điểm nghẽn nào à?' },
          { speaker: 'learner', en: 'Yes, waiting for the client’s brand icons is our main bottleneck—it is holding up the final layout.', vi: 'Có, việc chờ bộ icon thương hiệu của khách hàng là điểm nghẽn chính—nó đang làm chậm bố cục cuối.', hint: { vi: 'Dùng "bottleneck" và "holding up".', en: 'Use "bottleneck" and "holding up".' } },
          { speaker: 'partner', en: 'Got it. Do you have a workaround so we do not lose the whole week?', vi: 'Hiểu rồi. Bạn có giải pháp tạm thời nào để khỏi mất cả tuần không?' },
          { speaker: 'learner', en: 'Yes, we can use placeholder icons as a workaround, and in the meantime we will finish all responsive tests.', vi: 'Có, chúng mình có thể dùng icon tạm để xử lý, và trong lúc chờ sẽ hoàn tất kiểm thử giao diện.', hint: { vi: 'Dùng "workaround" và "in the meantime".', en: 'Use "workaround" and "in the meantime".' } },
          { speaker: 'partner', en: 'Smart plan. Should I flag a risk to the client or keep Friday as our ETA?', vi: 'Kế hoạch hay đấy. Mình có nên cảnh báo rủi ro cho khách hàng hay vẫn giữ thứ Sáu?' },
          { speaker: 'learner', en: 'I would flag a risk early just in case—with a one-day buffer, Monday morning is a very realistic ETA.', vi: 'Mình nghĩ nên cảnh báo sớm phòng hờ—thêm một ngày dự phòng thì sáng thứ Hai là mốc rất thực tế.', hint: { vi: 'Dùng "flag a risk", "buffer", và "realistic ETA".', en: 'Use "flag a risk", "buffer", and "realistic ETA".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w108-c1', label: { vi: 'Phân biệt rõ ahead / on / behind schedule', en: 'Clear schedule status' }, description: { vi: 'Báo cáo chính xác phần nào sớm, phần nào trễ.', en: 'Clearly contrasted what is ahead vs. behind.' }, maxPoints: 5 },
        { id: 'w108-c2', label: { vi: 'Gọi đúng điểm nghẽn & giải pháp tạm thời', en: 'Named bottleneck & workaround' }, description: { vi: 'Dùng được "bottleneck", "holding up", "workaround".', en: 'Used "bottleneck", "holding up", and "workaround".' }, maxPoints: 5 },
        { id: 'w108-c3', label: { vi: 'Cảnh báo rủi ro sớm & chốt ETA thực tế', en: 'Proactive risk flag & realistic ETA' }, description: { vi: 'Đề xuất "buffer" và "ETA" rõ ràng.', en: 'Proposed a realistic buffer and ETA.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_109 = buildWeekLessons({
  weekNumber: 109,
  level: 'Level A2→B1',
  weekTitleVi: 'Phản hồi công việc mang tính xây dựng',
  weekTitleEn: 'Giving Constructive Feedback',
  days: [
    {
      dayNumber: 1,
      slug: 'constructive-feedback-mindset',
      title: { vi: 'Nguyên tắc Phản hồi Xây dựng (SBI)', en: 'Constructive Feedback Basics' },
      subtitle: { vi: 'constructive, specific, actionable, focus on the work', en: 'Critique the work, never the person' },
      goal: {
        vi: 'Phân biệt phản hồi mang tính xây dựng với chỉ trích cá nhân bằng ngôn ngữ khách quan.',
        en: 'Give objective, work-focused feedback instead of personal criticism.',
      },
      intro: {
        vi: 'Góp ý cho đồng nghiệp bằng tiếng Anh dễ gây hiểu lầm nếu nói quá thẳng. Tuần 109 dạy bạn cách góp ý vừa rõ ràng, vừa giữ hòa khí.',
        en: 'Giving feedback in a second language can sound harsh by accident. Week 109 teaches you how to be clear, kind, and actionable.',
      },
      vocab: [
        { en: 'constructive', ipa: '/kənˈstrʌk.tɪv/', vi: 'mang tính xây dựng', example: 'I appreciate your constructive feedback on my slides.', exampleVi: 'Tôi rất trân trọng góp ý mang tính xây dựng của bạn về bộ slide.' },
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'cụ thể, có thể hành động ngay', example: 'Good feedback should be specific and actionable.', exampleVi: 'Phản hồi tốt nên cụ thể và có thể áp dụng ngay.' },
        { en: 'strength', ipa: '/streŋθ/', vi: 'điểm mạnh', example: 'Your data storytelling is a real strength.', exampleVi: 'Cách bạn kể chuyện bằng dữ liệu là một điểm mạnh thực sự.' },
        { en: 'room for improvement', ipa: '/ruːm fɔːr ɪmˈpruːv.mənt/', vi: 'chỗ còn có thể cải thiện', example: 'The pacing was great, with a little room for improvement on the ending.', exampleVi: 'Nhịp độ rất tốt, chỉ có một chút chỗ có thể cải thiện ở phần kết.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn', example: 'From a user perspective, the button is hard to notice.', exampleVi: 'Từ góc nhìn người dùng, nút bấm đó hơi khó thấy.' },
      ],
      patterns: [
        {
          en: 'I really liked [how clear the intro was]. One area for improvement is [the font size].',
          vi: 'Tôi rất thích [phần mở đầu rõ ràng]. Một điểm có thể cải thiện là [cỡ chữ].',
        },
        {
          en: 'From a [client/user] perspective, [the summary] might be [a bit too dense].',
          vi: 'Từ góc nhìn [khách hàng/người dùng], [phần tóm tắt] có thể hơi [dày chữ một chút].',
        },
      ],
      pronunciation: [
        {
          sound: 'strength /streŋθ/',
          ipa: '/streŋθ/',
          tip: { vi: 'Kết thúc bằng âm /ŋθ/: streŋth, không bỏ âm /θ/ cuối.', en: 'End cleanly with /ŋθ/, keeping the final "th".' },
          example: 'strength · constructive · perspective',
        },
      ],
      audioLines: [
        'Thanks for sharing your draft report with me.',
        'Your executive summary is a real strength—very clear and concise.',
        'From a client perspective, there is a little room for improvement on page three.',
        'Adding two bullet points there would make the recommendation more actionable.',
        'Overall, this is in great shape!',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu góp ý mẫu và chú ý cách khen trước – góp ý sau.', en: 'Listen to the 5 feedback lines and notice the positive-then-actionable order.' },
        { vi: 'Thu âm 2 câu góp ý cho một bản thiết kế hoặc bài thuyết trình.', en: 'Record 2 constructive feedback sentences for a sample presentation.' },
      ],
      voicePromptEn: 'Your summary is very clear. From a user perspective, there is room for improvement on the chart labels.',
      voicePromptVi: 'Phần tóm tắt của bạn rất rõ ràng. Từ góc nhìn người dùng, nhãn biểu đồ còn có thể cải thiện thêm.',
      nextDayTeaser: { vi: 'Ngày 2: Làm mềm lời góp ý với "softeners"!', en: 'Day 2: Softening feedback without losing clarity!' },
    },
    {
      dayNumber: 2,
      slug: 'softening-feedback-diplomatically',
      title: { vi: 'Làm mềm lời góp ý (Diplomatic Softeners)', en: 'Softening Feedback Diplomatically' },
      subtitle: { vi: 'a bit, might want to, have you considered, what if', en: 'Sound supportive instead of bossy' },
      goal: {
        vi: 'Nghe nhận ra các từ làm mềm câu (softeners) giúp lời góp ý lịch sự mà vẫn rõ ý.',
        en: 'Use diplomatic softeners so feedback sounds collaborative, not harsh.',
      },
      intro: {
        vi: 'Thay vì nói "Change this title" (nghe như ra lệnh), người bản xứ nói "You might want to shorten this title a bit" hoặc "Have you considered...?".',
        en: 'Instead of "Change this title", native speakers say "You might want to..." or "Have you considered...?".',
      },
      vocab: [
        { en: 'have you considered', ipa: '/hæv juː kənˈsɪd.ɚd/', vi: 'bạn đã cân nhắc thử... chưa', example: 'Have you considered moving the chart to slide two?', exampleVi: 'Bạn đã cân nhắc chuyển biểu đồ sang slide hai chưa?' },
        { en: 'might want to', ipa: '/maɪt wɑːnt tuː/', vi: 'có lẽ nên', example: 'We might want to double-check those Q1 figures.', exampleVi: 'Chúng ta có lẽ nên kiểm tra lại số liệu Quý 1 đó.' },
        { en: 'a bit / slightly', ipa: '/ə bɪt/', vi: 'một chút, hơi', example: 'The tone feels a bit too casual for this client.', exampleVi: 'Giọng văn nghe hơi thân mật quá so với khách hàng này.' },
        { en: 'polish', ipa: '/ˈpɑː.lɪʃ/', vi: 'trau chuốt, hoàn thiện thêm', example: 'The content is solid; it just needs a quick polish.', exampleVi: 'Nội dung chắc rồi; chỉ cần trau chuốt lại một chút thôi.' },
      ],
      patterns: [
        {
          en: 'Have you considered [splitting this into two slides]?',
          vi: 'Bạn đã cân nhắc [tách phần này thành hai slide] chưa?',
        },
        {
          en: 'You might want to [trim the intro a bit] so [the main point stands out].',
          vi: 'Bạn có lẽ nên [cắt gọn phần mở đầu một chút] để [ý chính nổi bật hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'considered /kənˈsɪd.ɚd/',
          ipa: '/kənˈsɪd.ɚd/',
          tip: { vi: 'Nhấn âm hai: kən-SI-đərd.', en: 'Stress the second syllable: kuhn-SID-erd.' },
          example: 'considered · slightly · polish',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'Hey Sarah, did you get a chance to review my client proposal?' },
        { speaker: 'B', speakerLabel: 'Sarah', text: 'Yes! The pricing section is super clear. You might want to polish the intro a bit, though.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'Sure—what felt off about it?' },
        { speaker: 'B', speakerLabel: 'Sarah', text: 'It is slightly long for busy executives. Have you considered leading with the ROI summary instead?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'The content is solid. Have you considered shortening the intro a bit so the main point stands out?',
      voicePromptVi: 'Nội dung chắc chắn rồi. Bạn đã cân nhắc rút ngắn phần mở đầu một chút để ý chính nổi bật hơn chưa?',
      nextDayTeaser: { vi: 'Ngày 3: Phản hồi theo mô hình I-Statements (Không đổ lỗi)!', en: 'Day 3: Using "I" statements instead of "You always..."!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w109d2-q1',
            question: { vi: 'Sarah khen phần nào trong bản đề xuất của Minh?', en: 'Which part of Minh’s proposal did Sarah praise?' },
            options: ['The intro', 'The pricing section', 'The appendix'],
            correctIndex: 1,
            explanation: { vi: 'Sarah nói: "The pricing section is super clear."', en: 'Sarah praised the pricing section.' },
          },
          {
            id: 'w109d2-q2',
            question: { vi: 'Phần mở đầu có nhược điểm gì?', en: 'What is the issue with the intro?' },
            options: ['Too short', 'Slightly long for busy executives', 'Missing numbers'],
            correctIndex: 1,
            explanation: { vi: 'Sarah nói: "It is slightly long for busy executives."', en: 'It is slightly long for busy executives.' },
          },
          {
            id: 'w109d2-q3',
            question: { vi: 'Sarah gợi ý Minh mở đầu bằng phần nào?', en: 'What does Sarah suggest leading with instead?' },
            options: ['Team bios', 'The ROI summary', 'A case study'],
            correctIndex: 1,
            explanation: { vi: 'Sarah hỏi: "Have you considered leading with the ROI summary instead?"', en: 'She suggests leading with the ROI summary.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'i-statements-not-blame',
      title: { vi: 'Dùng "I / We" thay vì đổ lỗi "You"', en: 'Using "I / We" Statements Without Blame' },
      subtitle: { vi: 'I noticed, I felt, it helps me when, next time could we', en: 'Keep conversations calm when something goes wrong' },
      goal: {
        vi: 'Góp ý về thói quen làm việc nhóm bằng cấu trúc "I noticed..." thay vì chỉ trích "You always...".',
        en: 'Address workplace friction using "I noticed..." rather than blaming "You...".',
      },
      intro: {
        vi: 'Khi đồng nghiệp hay gửi file trễ, nói "You are always late" sẽ khiến họ phòng thủ. Thay bằng "I noticed..." hoặc "It helps me when..." sẽ hiệu quả hơn nhiều.',
        en: '"You always..." puts people on the defensive. Switching to "I noticed..." keeps the focus on solving the workflow.',
      },
      vocab: [
        { en: 'defensive', ipa: '/dɪˈfen.sɪv/', vi: 'phòng thủ, tự ái', example: 'Harsh wording can make teammates feel defensive.', exampleVi: 'Từ ngữ gay gắt có thể khiến đồng nghiệp cảm thấy phòng thủ.' },
        { en: 'expectation', ipa: '/ˌek.spekˈteɪ.ʃən/', vi: 'kỳ vọng, yêu cầu chung', example: 'Let us set clear expectations on response times.', exampleVi: 'Hãy đặt kỳ vọng rõ ràng về thời gian phản hồi.' },
        { en: 'going forward', ipa: '/ˈɡoʊ.ɪŋ ˈfɔːr.wɚd/', vi: 'từ nay trở đi, về sau', example: 'Going forward, let us share drafts 24 hours ahead.', exampleVi: 'Từ nay về sau, hãy chia sẻ bản nháp trước 24 giờ nhé.' },
      ],
      patterns: [
        {
          en: 'I noticed [the deck arrived an hour before the call], which made it hard for me to [review it].',
          vi: 'Tôi thấy [bộ slide được gửi trước cuộc họp một tiếng], khiến tôi khó [xem kịp].',
        },
        {
          en: 'Going forward, it would really help if we could [share drafts the day before].',
          vi: 'Từ nay về sau, sẽ rất hữu ích nếu chúng ta [gửi bản nháp trước một ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'going forward /ˈɡoʊ.ɪŋ ˈfɔːr.wɚd/',
          ipa: '/ˈɡoʊ.ɪŋ ˈfɔːr.wɚd/',
          tip: { vi: 'Đọc rõ âm /r/ ở "for-ward", không nuốt âm cuối /d/.', en: 'Keep the /r/ in "forward" and release the final /d/.' },
          example: 'going forward · expectation · defensive',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Hey Tom, do you have a quick minute to chat about our client handoff?' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Sure, what is up?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'I noticed the briefing notes came in right before the meeting, so I did not have time to prepare.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Ah, my bad—I was rushing yesterday. Going forward, I will send them the afternoon before.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Linh góp ý nhẹ nhàng cho Tom và làm bài kiểm tra.', en: 'Listen to how Linh uses an I-statement with Tom and take the quiz.' },
      ],
      voicePromptEn: 'I noticed the notes arrived late, which made it hard to prepare. Going forward, could we share them a day ahead?',
      voicePromptVi: 'Mình thấy ghi chú được gửi hơi muộn nên khó chuẩn bị kịp. Từ nay về sau, mình gửi trước một ngày nhé?',
      nextDayTeaser: { vi: 'Ngày 4: Cách đón nhận lời góp ý chuyên nghiệp!', en: 'Day 4: Receiving feedback gracefully!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w109d3-q1',
            question: { vi: 'Vấn đề Linh gặp phải là gì?', en: 'What issue did Linh bring up?' },
            options: ['Tom missed the meeting', 'Briefing notes arrived right before the meeting', 'The client was unhappy'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "the briefing notes came in right before the meeting".', en: 'The briefing notes arrived right before the meeting.' },
          },
          {
            id: 'w109d3-q2',
            question: { vi: 'Điều đó ảnh hưởng gì tới Linh?', en: 'How did it affect Linh?' },
            options: ['She had no time to prepare', 'She forgot the link', 'She left early'],
            correctIndex: 0,
            explanation: { vi: 'Linh nói: "so I did not have time to prepare".', en: 'She did not have time to prepare.' },
          },
          {
            id: 'w109d3-q3',
            question: { vi: 'Tom cam kết làm gì từ nay về sau?', en: 'What does Tom promise going forward?' },
            options: ['Send notes the afternoon before', 'Cancel the handoff', 'Record a video instead'],
            correctIndex: 0,
            explanation: { vi: 'Tom nói: "Going forward, I will send them the afternoon before."', en: 'He will send them the afternoon before.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'receiving-feedback-gracefully',
      title: { vi: 'Đón nhận Phản hồi Chuyên nghiệp', en: 'Receiving Feedback Gracefully' },
      subtitle: { vi: 'take that on board, clarify, appreciate, follow through', en: 'Listen, clarify, and thank without getting defensive' },
      goal: {
        vi: 'Phản hồi tích cực khi nhận góp ý từ sếp hoặc đồng nghiệp và hỏi lại cho rõ nếu cần.',
        en: 'Respond calmly to feedback, ask clarifying questions, and commit to action.',
      },
      intro: {
        vi: 'Biết cho góp ý là một nửa; biết nhận góp ý mà vẫn giữ phong thái chuyên nghiệp là nửa còn lại giúp bạn thăng tiến.',
        en: 'Giving feedback is half the skill; receiving it calmly and clarifying next steps shows real maturity.',
      },
      vocab: [
        { en: 'take on board', ipa: '/teɪk ɑːn bɔːrd/', vi: 'tiếp thu, ghi nhận để cải thiện', example: 'Thanks for pointing that out—I will take it on board.', exampleVi: 'Cảm ơn bạn đã chỉ ra—tôi sẽ tiếp thu điều đó.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ thêm', example: 'Just to clarify, would you prefer a shorter chart or a table?', exampleVi: 'Để làm rõ thêm, bạn thích biểu đồ ngắn hơn hay bảng số liệu?' },
        { en: 'valid point', ipa: '/ˈvæl.ɪd pɔɪnt/', vi: 'ý kiến xác đáng, hợp lý', example: 'That is a very valid point about the mobile layout.', exampleVi: 'Đó là một ý kiến rất xác đáng về bố cục di động.' },
      ],
      patterns: [
        {
          en: "That's a valid point—I'll definitely take that on board for the next version.",
          vi: 'Đó là ý rất xác đáng—tôi chắc chắn sẽ tiếp thu cho phiên bản tới.',
        },
        {
          en: 'Just to make sure I understood correctly, do you mean [X]?',
          vi: 'Để chắc chắn tôi hiểu đúng ý, ý bạn là [X] phải không?',
        },
      ],
      pronunciation: [
        {
          sound: 'clarify /ˈkler.ə.faɪ/',
          ipa: '/ˈkler.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu: KLER-ə-fai.', en: 'Stress the first syllable: KLER-uh-fy.' },
          example: 'clarify · valid point · take on board',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'Your presentation was engaging, though the Q&A answers felt a bit rushed.' },
        { speaker: 'B', speakerLabel: 'You', text: "Thank you, that's a valid point. I definitely felt pressed for time at the end." },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Next time, try pausing for two seconds before answering.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Got it, I will take that on board and practice pausing before my next talk.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách tiếp thu góp ý bình tĩnh và trả lời 3 câu hỏi.', en: 'Listen to the calm response to feedback and complete the quiz.' },
      ],
      voicePromptEn: "That's a valid point—thanks for sharing it. I'll take that on board for my next presentation.",
      voicePromptVi: 'Đó là ý kiến rất xác đáng—cảm ơn bạn đã chia sẻ. Tôi sẽ tiếp thu cho bài thuyết trình tới.',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu góp ý 3 bước Khen – Góp ý – Hành động!', en: 'Day 5: The 3-step Praise–Suggest–Align framework!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w109d4-q1',
            question: { vi: 'Quản lý khen điểm nào của bài thuyết trình?', en: 'What did the manager praise?' },
            options: ['The slide colors', 'It was engaging', 'The Q&A speed'],
            correctIndex: 1,
            explanation: { vi: 'Manager nói: "Your presentation was engaging".', en: 'The manager said the presentation was engaging.' },
          },
          {
            id: 'w109d4-q2',
            question: { vi: 'Phần nào bị nhận xét là hơi vội?', en: 'Which part felt a bit rushed?' },
            options: ['The opening', 'The Q&A answers', 'The demo'],
            correctIndex: 1,
            explanation: { vi: 'Manager nói: "the Q&A answers felt a bit rushed".', en: 'The Q&A answers felt a bit rushed.' },
          },
          {
            id: 'w109d4-q3',
            question: { vi: 'Quản lý khuyên lần sau nên làm gì trước khi trả lời?', en: 'What does the manager suggest doing before answering next time?' },
            options: ['Speaking louder', 'Pausing for two seconds', 'Skipping hard questions'],
            correctIndex: 1,
            explanation: { vi: 'Manager khuyên: "try pausing for two seconds before answering".', en: 'Pausing for two seconds before answering.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'feedback-framework-practice',
      title: { vi: 'Khung Phản hồi 3 Bước: Khen – Góp ý – Thống nhất', en: '3-Step Feedback: Praise, Suggest, Align' },
      subtitle: { vi: 'Strength → Specific suggestion → Next step', en: 'Deliver balanced, encouraging feedback' },
      goal: {
        vi: 'Áp dụng trọn vẹn khung 3 bước khi góp ý thiết kế, tài liệu hoặc quy trình làm việc.',
        en: 'Apply the Praise–Suggest–Align framework to documents, designs, or workflows.',
      },
      intro: {
        vi: 'Gộp toàn bộ kỹ năng Tuần 109 vào 3 bước gọn gàng: 1) Điểm mạnh, 2) Gợi ý cụ thể + làm mềm, 3) Thống nhất bước tiếp theo.',
        en: 'Combine Week 109 into 3 crisp steps: 1) Strength, 2) Softened specific suggestion, 3) Align on next step.',
      },
      vocab: [
        { en: 'stand out', ipa: '/stænd aʊt/', vi: 'nổi bật lên', example: 'Bold headings help key numbers stand out.', exampleVi: 'Tiêu đề in đậm giúp các con số chính nổi bật lên.' },
      ],
      patterns: [
        { en: 'I liked [X]. You might want to [Y] so [benefit]. Going forward, let us [Z].', vi: 'Tôi thích [X]. Bạn có lẽ nên [Y] để [lợi ích]. Về sau, hãy [Z].' },
      ],
      pronunciation: [
        {
          sound: 'stand out /stænd aʊt/',
          ipa: '/stænd aʊt/',
          tip: { vi: 'Nối /d/ sang /aʊ/: stan-DAUT.', en: 'Link /d/ to /aʊ/: stan-DAUT.' },
          example: 'stand out · take on board · going forward',
        },
      ],
      audioLines: [
        'Thanks for sending over the draft landing page.',
        'The layout is clean, and the customer quotes are a real strength.',
        'From a visitor perspective, the call-to-action button is a bit small.',
        'Have you considered making it larger so it stands out above the fold?',
        'If you can update that today, we will be ready to review tomorrow.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo 5 câu phản hồi hoàn chỉnh.', en: 'Listen and shadow the 5-line feedback model.' },
      ],
      voicePromptEn: 'The layout is clean. Have you considered making the button larger so it stands out more?',
      voicePromptVi: 'Bố cục gọn gàng rồi. Bạn đã cân nhắc làm nút bấm lớn hơn để nổi bật hơn chưa?',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ góp ý & đón nhận góp ý!', en: 'Day 6: Speed Drill on giving and receiving feedback!' },
    },
    {
      dayNumber: 6,
      slug: 'feedback-speed-drill',
      title: { vi: 'Phản xạ nhanh: Góp ý & Tiếp thu', en: 'Speed Drill: Constructive Feedback' },
      subtitle: { vi: 'Nói khéo trong 5 giây', en: 'Respond tactfully in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với các câu góp ý mềm mỏng và lời tiếp thu chuyên nghiệp.',
        en: 'Produce diplomatic feedback and calm responses under time pressure.',
      },
      intro: {
        vi: 'Luyện phản xạ 4 tình huống thực tế về review bài thuyết trình, email và đón nhận góp ý.',
        en: 'Practice 4 real-world feedback scenarios at conversational speed.',
      },
      vocab: [
        { en: 'tactful', ipa: '/ˈtækt.fəl/', vi: 'khéo léo, tế nhị', example: 'Being tactful builds trust across teams.', exampleVi: 'Sự khéo léo giúp xây dựng lòng tin giữa các nhóm.' },
      ],
      patterns: [
        { en: 'Have you considered [X]? / Thanks, I will take that on board.', vi: 'Bạn đã cân nhắc [X] chưa? / Cảm ơn, tôi sẽ tiếp thu.' },
      ],
      pronunciation: [
        {
          sound: 'tactful /ˈtækt.fəl/',
          ipa: '/ˈtækt.fəl/',
          tip: { vi: 'Nhấn âm đầu: TAKT-fəl.', en: 'Stress the first syllable: TAKT-fuhl.' },
          example: 'tactful · constructive · actionable',
        },
      ],
      audioLines: ['Respond to each feedback prompt within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống phản xạ nhanh.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'That is a valid point. I will take it on board and update the slides today.',
      voicePromptVi: 'Đó là ý rất xác đáng. Tôi sẽ tiếp thu và cập nhật slide ngay hôm nay.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai buổi review bài thuyết trình với đồng nghiệp!', en: 'Day 7: Role-play a slide review session!' },
      speedDrill: [
        {
          id: 'w109-sd1',
          questionEn: 'A teammate’s slide has too much text. How do you give constructive feedback?',
          questionVi: 'Slide của đồng nghiệp có quá nhiều chữ. Bạn góp ý khéo thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Your data is great, though the slide feels a bit dense. Have you considered using three short bullets?',
          hintVi: 'Khen trước + dùng "a bit" + "Have you considered...".',
        },
        {
          id: 'w109-sd2',
          questionEn: 'A coworker sent meeting notes too late for you to read. Use an I-statement.',
          questionVi: 'Đồng nghiệp gửi tài liệu quá sát giờ họp. Hãy góp ý không đổ lỗi.',
          responseSeconds: 5,
          modelAnswerEn: 'I noticed the notes arrived right before the call, so I could not review them. Going forward, could we share them a day ahead?',
          hintVi: 'Dùng "I noticed..." và "Going forward...".',
        },
        {
          id: 'w109-sd3',
          questionEn: 'Your manager says your email sounded too blunt. How do you respond?',
          questionVi: 'Sếp nói email của bạn hơi thẳng quá. Bạn đáp lại thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Thanks for pointing that out—that is a valid point, and I will take it on board next time.',
          hintVi: 'Dùng "valid point" và "take it on board".',
        },
        {
          id: 'w109-sd4',
          questionEn: 'You want to check if you understood your manager’s feedback correctly.',
          questionVi: 'Bạn muốn hỏi lại cho chắc mình hiểu đúng góp ý của sếp.',
          responseSeconds: 5,
          modelAnswerEn: 'Just to clarify, would you like me to shorten the intro or add more data?',
          hintVi: 'Dùng "Just to clarify...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-peer-feedback-review',
      title: { vi: 'Nhập vai: Review Bài Thuyết Trình 1-1', en: 'Role-Play: 1-on-1 Deck Review' },
      subtitle: { vi: 'Góp ý và trao đổi hai chiều với đồng nghiệp Emma', en: 'Exchange constructive feedback with Emma' },
      goal: {
        vi: 'Vận dụng mượt mà lời khen, softeners, I-statements và cách tiếp thu phản hồi trong hội thoại thực tế.',
        en: 'Use praise, softeners, I-statements, and graceful responses in a realistic peer review.',
      },
      intro: {
        vi: 'Bạn và Emma đang review bài thuyết trình chuẩn bị gửi khách hàng vào ngày mai.',
        en: 'You and Emma are reviewing a client presentation deck ahead of tomorrow’s pitch.',
      },
      vocab: [
        { en: 'pitch deck', ipa: '/pɪtʃ dek/', vi: 'bộ slide thuyết trình đề xuất', example: 'Let us do a final check on the pitch deck.', exampleVi: 'Hãy kiểm tra lần cuối bộ slide đề xuất nhé.' },
      ],
      patterns: [
        { en: 'Your [X] is a real strength. / Have you considered [Y]? / I will take that on board.', vi: '[X] của bạn là điểm mạnh. / Bạn cân nhắc [Y] chưa? / Tôi sẽ tiếp thu.' },
      ],
      pronunciation: [
        {
          sound: 'pitch deck /pɪtʃ dek/',
          ipa: '/pɪtʃ dek/',
          tip: { vi: 'Bật rõ âm /tʃ/ ở "pitch" và /k/ ở "deck".', en: 'Release /tʃ/ in "pitch" and /k/ in "deck".' },
          example: 'pitch deck · valid point · polish',
        },
      ],
      audioLines: ['Role-play ready: review the client pitch deck with Emma.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Emma.', en: 'Complete all 4 turns with Emma.' },
      ],
      voicePromptEn: 'Your visuals are a real strength. Have you considered trimming slide four a bit?',
      voicePromptVi: 'Phần hình ảnh của bạn là điểm mạnh thực sự. Bạn đã cân nhắc rút gọn slide bốn một chút chưa?',
      nextDayTeaser: { vi: 'Tuần 110: Xin lỗi chuyên nghiệp & Khắc phục sự cố!', en: 'Week 110: Professional Apologies & Recovery!' },
      rolePlay: {
        scenario: { vi: 'Bạn và đồng nghiệp Emma đang góp ý cho bộ slide thuyết trình khách hàng.', en: 'You and Emma are reviewing each other’s slides for tomorrow’s client pitch.' },
        partnerName: 'Emma',
        learnerRole: 'Colleague (Đồng nghiệp cùng dự án)',
        lines: [
          { speaker: 'partner', en: 'Thanks for reviewing my pitch slides! Be honest—what do you think so far?', vi: 'Cảm ơn đã xem giúp slide của mình! Cứ góp ý thật nhé—bạn thấy sao?' },
          { speaker: 'learner', en: 'Your visuals are a real strength—the charts look super clean. One area for improvement is slide three, which feels a bit dense.', vi: 'Phần hình ảnh của bạn là điểm mạnh thực sự—biểu đồ rất gọn. Một điểm có thể cải thiện là slide ba hơi nhiều chữ một chút.', hint: { vi: 'Khen trước rồi dùng "room/area for improvement" và "a bit".', en: 'Praise first, then use "a bit" to soften.' } },
          { speaker: 'partner', en: 'Good catch! How would you suggest fixing slide three?', vi: 'Bắt lỗi chuẩn đấy! Bạn gợi ý sửa slide ba thế nào?' },
          { speaker: 'learner', en: 'Have you considered splitting it into three short bullet points so the main takeaway stands out?', vi: 'Bạn đã cân nhắc tách thành ba gạch đầu dòng ngắn để ý chính nổi bật hơn chưa?', hint: { vi: 'Dùng "Have you considered...?".', en: 'Use "Have you considered...?".' } },
          { speaker: 'partner', en: 'Love that idea. Also, on your pricing slide, the font looked slightly small from a client perspective.', vi: 'Ý hay đấy. À, ở slide báo giá của bạn, cỡ chữ trông hơi nhỏ dưới góc nhìn khách hàng.' },
          { speaker: 'learner', en: "That's a very valid point—thanks for flagging it. I will take that on board and bump up the font size.", vi: 'Ý kiến rất xác đáng—cảm ơn bạn đã nhắc. Mình sẽ tiếp thu và tăng cỡ chữ lên.', hint: { vi: 'Dùng "valid point" và "take that on board".', en: 'Use "valid point" and "take that on board".' } },
          { speaker: 'partner', en: 'Awesome. One last thing: I noticed the updated numbers came in right before our review today.', vi: 'Tuyệt. Một việc cuối: mình thấy số liệu mới được gửi ngay sát giờ review hôm nay.' },
          { speaker: 'learner', en: 'You are right, sorry about that. Going forward, I will share updated figures the afternoon before.', vi: 'Bạn nói đúng, xin lỗi nhé. Từ nay về sau mình sẽ gửi số liệu mới từ chiều hôm trước.', hint: { vi: 'Dùng "Going forward...".', en: 'Use "Going forward...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w109-c1', label: { vi: 'Cân bằng giữa khen và góp ý cụ thể', en: 'Balanced praise & specific suggestion' }, description: { vi: 'Nêu điểm mạnh trước khi góp ý chỉnh sửa.', en: 'Highlighted a strength before suggesting an edit.' }, maxPoints: 5 },
        { id: 'w109-c2', label: { vi: 'Dùng từ làm mềm câu lịch sự', en: 'Used diplomatic softeners' }, description: { vi: 'Dùng "a bit", "Have you considered", "might want to".', en: 'Softened feedback naturally.' }, maxPoints: 5 },
        { id: 'w109-c3', label: { vi: 'Đón nhận góp ý tích cực, không phòng thủ', en: 'Graceful reception of feedback' }, description: { vi: 'Dùng "valid point", "take on board", "going forward".', en: 'Used "valid point" and committed to next steps.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_110 = buildWeekLessons({
  weekNumber: 110,
  level: 'Level A2→B1',
  weekTitleVi: 'Xin lỗi chuyên nghiệp & Khắc phục sự cố',
  weekTitleEn: 'Professional Apologies & Recovery',
  days: [
    {
      dayNumber: 1,
      slug: 'owning-mistakes-professionally',
      title: { vi: 'Xin lỗi Chuyên nghiệp: Nhận trách nhiệm, Không bào chữa', en: 'Owning Mistakes Without Making Excuses' },
      subtitle: { vi: 'take responsibility, oversight, sincere apology, rectify', en: 'Apologize with dignity and build trust back' },
      goal: {
        vi: 'Nói lời xin lỗi công sở trang trọng, nhận trách nhiệm rõ ràng mà không đổ lỗi hay bào chữa dài dòng.',
        en: 'Deliver a clear, accountable workplace apology without sounding defensive or making excuses.',
      },
      intro: {
        vi: 'Trong môi trường chuyên nghiệp, một lời xin lỗi tốt không phải là "sorry" suông hay đổ tại hoàn cảnh—mà là nhận trách nhiệm và sửa ngay.',
        en: 'A strong professional apology skips excuses, owns the mistake directly, and moves straight into fixing it.',
      },
      vocab: [
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sơ suất, sự bỏ sót', example: 'I apologize for the oversight in the attached invoice.', exampleVi: 'Tôi xin lỗi vì sự sơ suất trong hóa đơn đính kèm.' },
        { en: 'take responsibility', ipa: '/teɪk rɪˌspɑːn.səˈbɪl.ə.ti/', vi: 'nhận trách nhiệm', example: 'I take full responsibility for the delayed report.', exampleVi: 'Tôi xin chịu hoàn toàn trách nhiệm về việc báo cáo bị trễ.' },
        { en: 'inconvenience', ipa: '/ˌɪn.kənˈviːn.jəns/', vi: 'sự bất tiện', example: 'We sincerely apologize for any inconvenience caused.', exampleVi: 'Chúng tôi chân thành xin lỗi vì bất kỳ sự bất tiện nào đã gây ra.' },
        { en: 'rectify', ipa: '/ˈrek.tə.faɪ/', vi: 'khắc phục, sửa chữa lại cho đúng', example: 'We are taking immediate steps to rectify the error.', exampleVi: 'Chúng tôi đang thực hiện các bước ngay lập tức để khắc phục lỗi.' },
      ],
      patterns: [
        {
          en: 'I sincerely apologize for [the oversight on my part].',
          vi: 'Tôi chân thành xin lỗi vì [sự sơ suất từ phía tôi].',
        },
        {
          en: 'I take full responsibility for [the delay], and I am working to rectify it right away.',
          vi: 'Tôi xin nhận hoàn toàn trách nhiệm về [sự chậm trễ] và đang khắc phục ngay lập tức.',
        },
      ],
      pronunciation: [
        {
          sound: 'inconvenience /ˌɪn.kənˈviːn.jəns/',
          ipa: '/ˌɪn.kənˈviːn.jəns/',
          tip: { vi: 'Nhấn âm thứ ba: in-kən-VEEN-yənss.', en: 'Stress the third syllable: in-kuhn-VEEN-yuhns.' },
          example: 'inconvenience · oversight · rectify',
        },
      ],
      audioLines: [
        'I sincerely apologize for the oversight in yesterday’s client email.',
        'I sent the draft pricing sheet instead of the approved version.',
        'I take full responsibility for this mistake and any inconvenience caused.',
        'I have already sent the corrected file and confirmed receipt with the client.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu xin lỗi chuẩn mực và chú ý trọng âm của "inconvenience", "oversight".', en: 'Listen to the 4 apology lines and note stress on "inconvenience".' },
        { vi: 'Thu âm lời xin lỗi ngắn gọn khi gửi nhầm tệp đính kèm.', en: 'Record a short apology for sending the wrong attachment.' },
      ],
      voicePromptEn: 'I sincerely apologize for the oversight and any inconvenience caused. I have already rectified the file.',
      voicePromptVi: 'Tôi chân thành xin lỗi vì sự sơ suất và bất tiện đã gây ra. Tôi đã khắc phục lại tệp rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Khắc phục sự cố với khách hàng & phương án đền bù!', en: 'Day 2: Service recovery & making it right for clients!' },
    },
    {
      dayNumber: 2,
      slug: 'service-recovery-solutions',
      title: { vi: 'Khắc phục Sự cố & Giữ chân Khách hàng', en: 'Service Recovery & Making It Right' },
      subtitle: { vi: 'make it right, priority, compensate, prevent', en: 'Turn a mistake into renewed customer trust' },
      goal: {
        vi: 'Nghe hiểu cách xử lý khiếu nại và đưa ra phương án khắc phục cụ thể cho khách hàng.',
        en: 'Understand and deliver solution-focused service recovery to clients.',
      },
      intro: {
        vi: 'Khách hàng ít giận vì lỗi xảy ra bằng việc bạn xử lý lỗi đó chậm trễ. Cụm "make it right" và "top priority" thể hiện sự tận tâm ngay lập tức.',
        en: 'Clients care most about how fast and seriously you fix an issue. Phrases like "make it right" and "top priority" rebuild trust.',
      },
      vocab: [
        { en: 'make it right', ipa: '/meɪk ɪt raɪt/', vi: 'sửa sai, bù đắp cho thỏa đáng', example: 'We want to make this right for your team today.', exampleVi: 'Chúng tôi muốn xử lý thỏa đáng cho đội ngũ của bạn ngay hôm nay.' },
        { en: 'top priority', ipa: '/tɑːp praɪˈɔːr.ə.ti/', vi: 'ưu tiên hàng đầu', example: 'Resolving your shipment issue is our top priority.', exampleVi: 'Giải quyết vấn đề đơn hàng của bạn là ưu tiên hàng đầu của chúng tôi.' },
        { en: 'waive', ipa: '/weɪv/', vi: 'miễn (phí, khoản phạt)', example: 'We will waive the rush fee on your next order.', exampleVi: 'Chúng tôi sẽ miễn phí giao nhanh cho đơn hàng tiếp theo của bạn.' },
        { en: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Our engineers have identified the root cause.', exampleVi: 'Các kỹ sư của chúng tôi đã xác định được nguyên nhân gốc rễ.' },
      ],
      patterns: [
        {
          en: 'Resolving this is our top priority, and we want to make it right by [waiving the fee].',
          vi: 'Giải quyết việc này là ưu tiên hàng đầu, và chúng tôi muốn bù đắp bằng cách [miễn phí].',
        },
      ],
      pronunciation: [
        {
          sound: 'priority /praɪˈɔːr.ə.ti/',
          ipa: '/praɪˈɔːr.ə.ti/',
          tip: { vi: 'Nhấn âm hai: prai-OR-ə-ti.', en: 'Stress the second syllable: pry-OR-uh-tee.' },
          example: 'priority · root cause · waive',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'Our team still cannot access the billing dashboard, and we have a board meeting at three.' },
        { speaker: 'B', speakerLabel: 'Support', text: 'I am so sorry about that, Mark. Fixing this is our top priority right now.' },
        { speaker: 'A', speakerLabel: 'Client', text: 'How soon can you get it back up?' },
        { speaker: 'B', speakerLabel: 'Support', text: 'Our engineers found the root cause and will restore access within twenty minutes. To make it right, we are also waiving this month’s service fee.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc gọi xử lý sự cố và trả lời 3 câu hỏi.', en: 'Listen to the service recovery call and answer 3 questions.' },
      ],
      voicePromptEn: 'Fixing this is our top priority. We found the root cause, and to make it right we will waive this month’s fee.',
      voicePromptVi: 'Sửa lỗi này là ưu tiên hàng đầu của chúng tôi. Chúng tôi đã tìm ra nguyên nhân gốc rễ và sẽ miễn phí tháng này để bù đắp.',
      nextDayTeaser: { vi: 'Ngày 3: Cam kết phòng ngừa tái diễn (Preventing Recurrence)!', en: 'Day 3: Explaining how you will prevent it next time!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w110d2-q1',
            question: { vi: 'Khách hàng gặp sự cố gì?', en: 'What issue is the client facing?' },
            options: ['Wrong invoice amount', 'Cannot access billing dashboard', 'Late shipment'],
            correctIndex: 1,
            explanation: { vi: 'Mark nói: "Our team still cannot access the billing dashboard".', en: 'They cannot access the billing dashboard.' },
          },
          {
            id: 'w110d2-q2',
            question: { vi: 'Kỹ sư sẽ khôi phục quyền truy cập trong bao lâu?', en: 'How soon will access be restored?' },
            options: ['Within twenty minutes', 'By tomorrow morning', 'At three o’clock'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên hỗ trợ hứa: "within twenty minutes".', en: 'Access will be restored within twenty minutes.' },
          },
          {
            id: 'w110d2-q3',
            question: { vi: 'Họ bù đắp cho khách hàng bằng cách nào?', en: 'How do they make it right for the client?' },
            options: ['Sending a gift card', 'Waiving this month’s service fee', 'Offering a free upgrade'],
            correctIndex: 1,
            explanation: { vi: 'Họ nói: "we are also waiving this month’s service fee".', en: 'They are waiving this month’s service fee.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'preventing-future-mistakes',
      title: { vi: 'Cam kết Ngăn ngừa Tái diễn', en: 'Preventing Recurrence & Moving Forward' },
      subtitle: { vi: 'safeguard, double-check, put in place, appreciate patience', en: 'Show what changed so the error will not repeat' },
      goal: {
        vi: 'Giải thích biện pháp phòng ngừa đã thiết lập và cảm ơn sự kiên nhẫn của đối tác.',
        en: 'Explain the safeguard put in place and thank the other party for their patience.',
      },
      intro: {
        vi: 'Lời xin lỗi sẽ thuyết phục hơn gấp đôi khi bạn nói rõ: "Chúng tôi đã thêm bước kiểm tra mới để chuyện này không lặp lại."',
        en: 'An apology is twice as convincing when you explain the safeguard you put in place so it never happens again.',
      },
      vocab: [
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp bảo vệ / phòng ngừa', example: 'We added an automated safeguard to catch duplicate charges.', exampleVi: 'Chúng tôi đã thêm bước kiểm tra tự động để tránh tính phí trùng.' },
        { en: 'put in place', ipa: '/pʊt ɪn pleɪs/', vi: 'thiết lập, áp dụng', example: 'We have put a new review checklist in place.', exampleVi: 'Chúng tôi đã áp dụng danh sách kiểm tra mới.' },
        { en: 'appreciate your patience', ipa: '/əˈpriː.ʃi.eɪt jʊr ˈpeɪ.ʃəns/', vi: 'trân trọng sự kiên nhẫn của bạn', example: 'We truly appreciate your patience while we sorted this out.', exampleVi: 'Chúng tôi thực sự cảm ơn sự kiên nhẫn của bạn trong lúc xử lý việc này.' },
      ],
      patterns: [
        {
          en: 'To prevent this from happening again, we have put [a two-step check] in place.',
          vi: 'Để ngăn việc này lặp lại, chúng tôi đã thiết lập [quy trình kiểm tra hai bước].',
        },
        {
          en: 'Thank you for your patience and understanding.',
          vi: 'Cảm ơn sự kiên nhẫn và thông cảm của bạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'patience /ˈpeɪ.ʃəns/',
          ipa: '/ˈpeɪ.ʃəns/',
          tip: { vi: 'Âm giữa là /ʃ/: PAY-shənss (khác với "patients" có âm /ts/ cuối).', en: 'Pronounce as PAY-shuhns.' },
          example: 'patience · safeguard · put in place',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'You', text: 'Hi Elena, thank you again for your patience while we fixed the export bug.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'No problem, glad it is working now. How can we make sure it does not happen before the audit?' },
        { speaker: 'A', speakerLabel: 'You', text: 'We have put an automated safeguard in place that flags any missing rows before export.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'That is very reassuring—thanks for the quick turnaround.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen to the follow-up dialogue and answer 3 questions.' },
      ],
      voicePromptEn: 'To prevent this from happening again, we put a safeguard in place. Thank you for your patience.',
      voicePromptVi: 'Để ngăn việc này lặp lại, chúng tôi đã thiết lập biện pháp phòng ngừa. Cảm ơn sự kiên nhẫn của bạn.',
      nextDayTeaser: { vi: 'Ngày 4: Xin lỗi nội bộ & Nhận lỗi khi trễ hẹn với đồng nghiệp!', en: 'Day 4: Internal apologies for missed deadlines!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w110d3-q1',
            question: { vi: 'Lỗi nào vừa được khắc phục?', en: 'Which bug was just fixed?' },
            options: ['Login bug', 'Export bug', 'Payment bug'],
            correctIndex: 1,
            explanation: { vi: 'Nhân vật nói: "while we fixed the export bug".', en: 'They fixed the export bug.' },
          },
          {
            id: 'w110d3-q2',
            question: { vi: 'Sự kiện sắp tới khiến Elena lo lắng là gì?', en: 'What upcoming event is Elena concerned about?' },
            options: ['The audit', 'A holiday', 'A webinar'],
            correctIndex: 0,
            explanation: { vi: 'Elena hỏi: "make sure it does not happen before the audit?"', en: 'She is concerned about the upcoming audit.' },
          },
          {
            id: 'w110d3-q3',
            question: { vi: 'Biện pháp phòng ngừa được áp dụng là gì?', en: 'What safeguard was put in place?' },
            options: ['Manual review by interns', 'Automated safeguard flagging missing rows', 'Weekly meetings'],
            correctIndex: 1,
            explanation: { vi: 'Họ đặt "an automated safeguard... that flags any missing rows".', en: 'An automated safeguard flagging missing rows.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'internal-missed-deadline-apology',
      title: { vi: 'Xin lỗi Đồng nghiệp khi Trễ hẹn hoặc Nhầm lẫn', en: 'Internal Apologies: Late Replies & Missed Deadlines' },
      subtitle: { vi: 'dropped the ball, slipped my mind, catch up, right away', en: 'Own internal slip-ups quickly and warmly' },
      goal: {
        vi: 'Xin lỗi tự nhiên với đồng nghiệp khi lỡ quên việc hoặc trả lời trễ mà vẫn giữ sự chuyên nghiệp.',
        en: 'Apologize naturally to teammates for late replies or missed handoffs.',
      },
      intro: {
        vi: 'Với đồng nghiệp thân thiết, bạn không cần quá cứng nhắc như với khách hàng—nhưng vẫn cần rõ trách nhiệm và thời điểm bù việc.',
        en: 'With teammates, your tone can be warmer, yet still accountable and clear on when you will deliver.',
      },
      vocab: [
        { en: 'drop the ball', ipa: '/drɑːp ðə bɔːl/', vi: 'làm lỡ việc, sơ suất quên trách nhiệm', example: 'I dropped the ball on sending the agenda yesterday.', exampleVi: 'Hôm qua tôi đã sơ suất quên gửi chương trình họp.' },
        { en: 'slip my mind', ipa: '/slɪp maɪ maɪnd/', vi: 'tuột khỏi trí nhớ, lỡ quên mất', example: 'Sorry, updating that row completely slipped my mind.', exampleVi: 'Xin lỗi, tôi lỡ quên mất việc cập nhật dòng đó.' },
        { en: 'get right on it', ipa: '/ɡet raɪt ɑːn ɪt/', vi: 'làm ngay lập tức', example: 'I am getting right on it and will ping you in ten minutes.', exampleVi: 'Tôi làm ngay đây và sẽ nhắn bạn sau 10 phút.' },
      ],
      patterns: [
        {
          en: 'Sorry I dropped the ball on [the slides]—I am getting right on it now.',
          vi: 'Xin lỗi tôi đã lỡ quên [bộ slide]—tôi đang làm ngay bây giờ đây.',
        },
      ],
      pronunciation: [
        {
          sound: 'dropped the ball /drɑːpt ðə bɔːl/',
          ipa: '/drɑːpt ðə bɔːl/',
          tip: { vi: 'Âm -ed đọc là /t/: dropt-thə-bawl.', en: 'Pronounce -ed as /t/: dropt-thuh-ball.' },
          example: 'dropped the ball · slipped my mind',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'Hey, did you get a chance to approve my expense form?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Oh no, I completely dropped the ball on that—it slipped my mind yesterday.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'No worries, finance just needs it by four today.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Got it, I am getting right on it and will approve it in five minutes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại nội bộ và làm bài kiểm tra 3 câu.', en: 'Listen to the internal apology and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Sorry I dropped the ball on that form—it slipped my mind. I am getting right on it now.',
      voicePromptVi: 'Xin lỗi tôi đã lỡ quên tờ đơn đó—tôi lỡ quên mất. Tôi làm ngay bây giờ đây.',
      nextDayTeaser: { vi: 'Ngày 5: Công thức 3R xin lỗi & khắc phục sự cố!', en: 'Day 5: The 3R Apology & Recovery formula!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w110d4-q1',
            question: { vi: 'Người nói đã lỡ quên việc gì?', en: 'What did the speaker drop the ball on?' },
            options: ['Booking a room', 'Approving an expense form', 'Sending an invoice'],
            correctIndex: 1,
            explanation: { vi: 'Ben hỏi về "my expense form".', en: 'Ben asked about his expense form.' },
          },
          {
            id: 'w110d4-q2',
            question: { vi: 'Phòng tài chính cần đơn đó trước mấy giờ?', en: 'When does finance need it by?' },
            options: ['Four o’clock today', 'Noon tomorrow', 'Friday morning'],
            correctIndex: 0,
            explanation: { vi: 'Ben nói: "finance just needs it by four today".', en: 'Finance needs it by four today.' },
          },
          {
            id: 'w110d4-q3',
            question: { vi: 'Người nói hứa sẽ duyệt trong bao lâu?', en: 'How soon will the speaker approve it?' },
            options: ['In an hour', 'In five minutes', 'Tomorrow'],
            correctIndex: 1,
            explanation: { vi: 'Người nói: "will approve it in five minutes".', en: 'They will approve it in five minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'three-r-apology-formula',
      title: { vi: 'Công thức 3R: Recognize – Rectify – Reassure', en: 'The 3R Recovery Formula' },
      subtitle: { vi: 'Nhận lỗi → Khắc phục → Trấn an phòng ngừa', en: 'Recognize, Rectify, and Reassure in 30 seconds' },
      goal: {
        vi: 'Nói trôi chảy lời xin lỗi và khắc phục trọn vẹn theo cấu trúc 3R.',
        en: 'Deliver a complete 3R recovery statement smoothly.',
      },
      intro: {
        vi: 'Bất cứ sự cố nào cũng có thể xử lý gọn trong 3 bước: Recognize (Nhận lỗi), Rectify (Sửa ngay), Reassure (Trấn an không lặp lại).',
        en: 'Handle any mistake cleanly with 3Rs: Recognize, Rectify, and Reassure.',
      },
      vocab: [
        { en: 'reassure', ipa: '/ˌriː.əˈʃʊr/', vi: 'trấn an, làm yên tâm', example: 'Let me reassure you that your data is completely safe.', exampleVi: 'Tôi xin trấn an bạn rằng dữ liệu của bạn hoàn toàn an toàn.' },
      ],
      patterns: [
        { en: 'I apologize for [X]. We have [rectified Y], and put [Z] in place to prevent it.', vi: 'Tôi xin lỗi về [X]. Chúng tôi đã [sửa Y] và thiết lập [Z] để phòng ngừa.' },
      ],
      pronunciation: [
        {
          sound: 'reassure /ˌriː.əˈʃʊr/',
          ipa: '/ˌriː.əˈʃʊr/',
          tip: { vi: 'Âm /ʃ/ ở cuối: ree-ə-SHOOR.', en: 'Stress the final syllable: ree-uh-SHOOR.' },
          example: 'reassure · rectify · responsibility',
        },
      ],
      audioLines: [
        'I sincerely apologize for the shipping delay on order 402.',
        'I take full responsibility for the warehouse scheduling oversight.',
        'We have upgraded your shipment to express at no extra cost.',
        'To prevent this going forward, we added a daily cutoff alert.',
        'We truly appreciate your patience and partnership.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhẩm theo 5 câu công thức 3R.', en: 'Listen and shadow the 5-line 3R recovery.' },
      ],
      voicePromptEn: 'I apologize for the oversight. We have rectified the file and put a safeguard in place to prevent it.',
      voicePromptVi: 'Tôi xin lỗi vì sự sơ suất. Chúng tôi đã sửa lại tệp và thiết lập biện pháp phòng ngừa.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ xin lỗi & xử lý sự cố!', en: 'Day 6: Speed Drill on apologies & recovery!' },
    },
    {
      dayNumber: 6,
      slug: 'apology-recovery-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xin lỗi & Khắc phục', en: 'Speed Drill: Apologies & Recovery' },
      subtitle: { vi: 'Giữ bình tĩnh trong 5 giây', en: 'Respond calmly within 5 seconds' },
      goal: {
        vi: 'Phản xạ xin lỗi không bào chữa và nêu ngay hướng giải quyết.',
        en: 'Apologize without excuses and state the fix immediately.',
      },
      intro: {
        vi: 'Khi có sự cố xảy ra, tốc độ và sự điềm tĩnh quyết định tất cả. Luyện ngay 4 tình huống dưới đây!',
        en: 'When something goes wrong, calm speed matters. Practice these 4 prompts!',
      },
      vocab: [
        { en: 'turnaround', ipa: '/ˈtɜːrn.ə.raʊnd/', vi: 'thời gian xử lý hoàn tất', example: 'Thank you for the fast turnaround.', exampleVi: 'Cảm ơn vì đã xử lý nhanh chóng.' },
      ],
      patterns: [
        { en: 'I apologize for [X] and am working to [Y].', vi: 'Tôi xin lỗi vì [X] và đang xử lý [Y].' },
      ],
      pronunciation: [
        {
          sound: 'turnaround /ˈtɜːrn.ə.raʊnd/',
          ipa: '/ˈtɜːrn.ə.raʊnd/',
          tip: { vi: 'Nhấn âm đầu: TURN-ə-raund.', en: 'Stress the first syllable: TURN-uh-round.' },
          example: 'turnaround · oversight · rectify',
        },
      ],
      audioLines: ['Respond to each apology scenario within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ tốc độ cao.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'I take full responsibility for the delay and am getting right on it now.',
      voicePromptVi: 'Tôi xin nhận hoàn toàn trách nhiệm về sự chậm trễ và đang xử lý ngay đây.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý sự cố với khách hàng!', en: 'Day 7: Role-play a client recovery call!' },
      speedDrill: [
        {
          id: 'w110-sd1',
          questionEn: 'You sent the wrong PDF to a client. What do you say first?',
          questionVi: 'Bạn gửi nhầm file PDF cho khách hàng. Bạn mở lời xin lỗi thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I sincerely apologize for the oversight—I have attached the correct file and appreciate your patience.',
          hintVi: 'Dùng "sincerely apologize", "oversight".',
        },
        {
          id: 'w110-sd2',
          questionEn: 'A client is upset about a two-hour system outage. Reassure them.',
          questionVi: 'Khách hàng đang bực vì hệ thống lỗi 2 tiếng. Bạn trấn an và bù đắp thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Fixing this is our top priority. We found the root cause, and to make it right we will waive this week’s fee.',
          hintVi: 'Dùng "top priority", "root cause", "make it right".',
        },
        {
          id: 'w110-sd3',
          questionEn: 'The client asks how you will stop this bug from happening again.',
          questionVi: 'Khách hàng hỏi làm sao để lỗi này không lặp lại.',
          responseSeconds: 5,
          modelAnswerEn: 'To prevent this going forward, we have put an automated safeguard in place.',
          hintVi: 'Dùng "safeguard" và "put ... in place".',
        },
        {
          id: 'w110-sd4',
          questionEn: 'You forgot to review your teammate’s request yesterday. Reply warmly.',
          questionVi: 'Hôm qua bạn lỡ quên duyệt yêu cầu của đồng nghiệp. Bạn trả lời thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry I dropped the ball on that—it slipped my mind. I am getting right on it now.',
          hintVi: 'Dùng "dropped the ball" và "getting right on it".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-client-recovery-call',
      title: { vi: 'Nhập vai: Cuộc gọi Khắc phục Sự cố Khách hàng', en: 'Role-Play: Client Recovery Call' },
      subtitle: { vi: 'Xử lý phàn nàn của khách hàng David bằng công thức 3R', en: 'Handle David’s complaint using the 3R formula' },
      goal: {
        vi: 'Xin lỗi chân thành, nhận trách nhiệm, đưa giải pháp bù đắp và cam kết phòng ngừa.',
        en: 'Apologize sincerely, take ownership, offer recovery, and commit to prevention.',
      },
      intro: {
        vi: 'Khách hàng David vừa phát hiện hóa đơn tháng này bị tính phí nhầm. Hãy gọi điện xử lý khéo léo và chuyên nghiệp!',
        en: 'Client David noticed a billing error on this month’s invoice. Handle the call professionally!',
      },
      vocab: [
        { en: 'credit memo', ipa: '/ˈkred.ɪt ˈmem.oʊ/', vi: 'phiếu điều chỉnh giảm / hoàn tiền', example: 'We have issued a credit memo for the difference.', exampleVi: 'Chúng tôi đã xuất phiếu hoàn tiền cho phần chênh lệch.' },
      ],
      patterns: [
        { en: 'I take full responsibility... / To make it right... / We put a safeguard in place...', vi: 'Tôi nhận hoàn toàn trách nhiệm... / Để bù đắp... / Chúng tôi đã đặt biện pháp phòng ngừa...' },
      ],
      pronunciation: [
        {
          sound: 'credit memo /ˈkred.ɪt ˈmem.oʊ/',
          ipa: '/ˈkred.ɪt ˈmem.oʊ/',
          tip: { vi: 'Nhấn âm đầu mỗi từ: KRED-it MEM-oh.', en: 'Stress the first syllable of each word.' },
          example: 'credit memo · rectify · patience',
        },
      ],
      audioLines: ['Role-play ready: resolve David’s billing mistake calmly.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại xử lý sự cố với David.', en: 'Complete all 4 recovery turns with David.' },
      ],
      voicePromptEn: 'I sincerely apologize for the billing oversight, David. Resolving this is our top priority.',
      voicePromptVi: 'Tôi chân thành xin lỗi về sự sơ suất hóa đơn, David. Giải quyết việc này là ưu tiên hàng đầu của chúng tôi.',
      nextDayTeaser: { vi: 'Tuần 111: Viết Email Trang trọng vs. Thân mật!', en: 'Week 111: Formal vs. Informal Business Emails!' },
      rolePlay: {
        scenario: { vi: 'Khách hàng David gọi điện phàn nàn vì hóa đơn tháng này bị tính trùng một khoản phí.', en: 'Client David calls because his monthly invoice was charged twice.' },
        partnerName: 'David',
        learnerRole: 'Account Manager (Quản lý tài khoản)',
        lines: [
          { speaker: 'partner', en: 'Hi, I just checked our statement and noticed we were billed twice for May. What happened?', vi: 'Chào bạn, tôi vừa kiểm tra sao kê và thấy bên tôi bị tính tiền hai lần cho tháng Năm. Chuyện gì xảy ra vậy?' },
          { speaker: 'learner', en: 'I sincerely apologize for that oversight, David. I take full responsibility and am making this our top priority right now.', vi: 'Tôi chân thành xin lỗi về sự sơ suất đó, David. Tôi xin nhận hoàn toàn trách nhiệm và đang đặt việc này làm ưu tiên hàng đầu ngay lúc này.', hint: { vi: 'Dùng "sincerely apologize", "oversight", "take full responsibility".', en: 'Own the mistake without excuses.' } },
          { speaker: 'partner', en: 'Okay, I appreciate that. How fast can you rectify the duplicate charge?', vi: 'Được rồi, tôi ghi nhận điều đó. Bên bạn khắc phục khoản thu trùng nhanh cỡ nào?' },
          { speaker: 'learner', en: 'We have already found the root cause and issued a full refund today. To make it right, we are also waiving next month’s platform fee.', vi: 'Chúng tôi đã tìm ra nguyên nhân gốc rễ và hoàn tiền đầy đủ hôm nay. Để bù đắp thỏa đáng, chúng tôi cũng miễn phí nền tảng tháng tới.', hint: { vi: 'Dùng "root cause" và "make it right".', en: 'State the fix and recovery offer.' } },
          { speaker: 'partner', en: 'That is fair. How do I know this will not happen again next quarter?', vi: 'Như vậy hợp lý. Làm sao tôi biết việc này không lặp lại vào quý sau?' },
          { speaker: 'learner', en: 'To prevent this going forward, we have put an automated safeguard in place to block duplicate invoices.', vi: 'Để ngăn việc này về sau, chúng tôi đã thiết lập hệ thống kiểm tra tự động chặn hóa đơn trùng.', hint: { vi: 'Dùng "going forward" và "safeguard in place".', en: 'Explain the safeguard.' } },
          { speaker: 'partner', en: 'Great, thank you for handling it so quickly.', vi: 'Tuyệt, cảm ơn bạn đã xử lý nhanh như vậy.' },
          { speaker: 'learner', en: 'Thank you for your patience and partnership, David. Let me know if you need anything else!', vi: 'Cảm ơn sự kiên nhẫn và đồng hành của bạn, David. Hãy báo tôi nếu bạn cần thêm gì nhé!', hint: { vi: 'Dùng "appreciate/thank you for your patience".', en: 'Thank David for his patience.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w110-c1', label: { vi: 'Nhận lỗi trực tiếp, không bào chữa', en: 'Direct ownership without excuses' }, description: { vi: 'Dùng "oversight", "take full responsibility".', en: 'Used accountable apology language.' }, maxPoints: 5 },
        { id: 'w110-c2', label: { vi: 'Đưa giải pháp khắc phục & bù đắp rõ ràng', en: 'Clear fix & service recovery' }, description: { vi: 'Nêu rõ đã sửa gì và "make it right".', en: 'Stated the immediate fix and recovery offer.' }, maxPoints: 5 },
        { id: 'w110-c3', label: { vi: 'Cam kết biện pháp phòng ngừa tương lai', en: 'Prevention commitment' }, description: { vi: 'Dùng "safeguard in place" và cảm ơn kiên nhẫn.', en: 'Explained the safeguard and thanked the client.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_111 = buildWeekLessons({
  weekNumber: 111,
  level: 'Level A2→B1',
  weekTitleVi: 'Viết email trang trọng vs. thân mật',
  weekTitleEn: 'Formal vs. Informal Business Emails',
  days: [
    {
      dayNumber: 1,
      slug: 'email-register-greetings-closings',
      title: { vi: 'Chọn Giọng văn Email: Trang trọng vs. Thân mật', en: 'Matching Email Tone: Greetings & Sign-Offs' },
      subtitle: { vi: 'Dear Ms. Chen vs. Hi Alex, Sincerely vs. Best', en: 'Choose the right register for clients vs. teammates' },
      goal: {
        vi: 'Phân biệt chính xác lời chào, câu mở đầu và kết email theo mức độ trang trọng.',
        en: 'Select the right greeting, opening, and sign-off for external vs. internal emails.',
      },
      intro: {
        vi: 'Gửi email cho sếp mới hay đối tác lớn mà viết "Hey!" thì quá suồng sã; còn nhắn cho đồng nghiệp thân mà viết "Dear Sir or Madam" lại quá cứng. Tuần 111 giúp bạn cân bằng chuẩn xác!',
        en: 'Writing "Hey!" to a new client feels sloppy, while "Dear Sir" to a teammate feels robotic. Week 111 helps you nail the exact register.',
      },
      vocab: [
        { en: 'register', ipa: '/ˈredʒ.ɪ.stɚ/', vi: 'mức độ trang trọng của ngôn ngữ', example: 'Always match your email register to your audience.', exampleVi: 'Luôn điều chỉnh mức độ trang trọng của email theo người nhận.' },
        { en: 'regarding', ipa: '/rɪˈɡɑːr.dɪŋ/', vi: 'về việc, liên quan đến (trang trọng)', example: 'I am writing regarding our upcoming contract renewal.', exampleVi: 'Tôi viết thư này liên quan đến việc gia hạn hợp đồng sắp tới.' },
        { en: 'best regards', ipa: '/best rɪˈɡɑːrdz/', vi: 'trân trọng (kết email lịch sự)', example: 'End client emails with "Best regards," or "Sincerely,".', exampleVi: 'Kết thúc email khách hàng bằng "Best regards," hoặc "Sincerely,".' },
        { en: 'touch base', ipa: '/tʌtʃ beɪs/', vi: 'liên lạc nhanh, hỏi thăm tiến độ (thân mật)', example: 'Just wanted to touch base on the design mockup.', exampleVi: 'Chỉ muốn liên lạc nhanh hỏi về bản thiết kế mẫu.' },
      ],
      patterns: [
        {
          en: '[Formal] Dear [Ms. Nguyen], I am writing regarding [the Q4 proposal].',
          vi: '[Trang trọng] Kính gửi [cô Nguyễn], tôi viết thư này về [bản đề xuất Quý 4].',
        },
        {
          en: '[Informal] Hi [Alex], just touching base on [the slides]!',
          vi: '[Thân mật] Chào [Alex], nhắn nhanh hỏi thăm về [bộ slide] nhé!',
        },
      ],
      pronunciation: [
        {
          sound: 'regarding /rɪˈɡɑːr.dɪŋ/',
          ipa: '/rɪˈɡɑːr.dɪŋ/',
          tip: { vi: 'Nhấn âm hai: rih-GAR-ding.', en: 'Stress the second syllable: rih-GAR-ding.' },
          example: 'regarding · register · regards',
        },
      ],
      audioLines: [
        'Formal opening: Dear Mr. Park, I am writing regarding our Q3 partnership.',
        'Formal closing: Thank you for your time and consideration. Best regards, Linh.',
        'Informal opening: Hi Sam, hope your week is going well! Just touching base on the draft.',
        'Informal closing: Thanks a bunch! Talk soon, Linh.',
      ],
      missionSteps: [
        { vi: 'Nghe và so sánh nhịp điệu giữa 2 cặp mở–kết email trang trọng và thân mật.', en: 'Listen and contrast the formal vs. informal email openings and closings.' },
      ],
      voicePromptEn: 'Dear Ms. Chen, I am writing regarding our upcoming meeting. Best regards.',
      voicePromptVi: 'Kính gửi cô Chen, tôi viết thư này liên quan đến cuộc họp sắp tới. Trân trọng.',
      nextDayTeaser: { vi: 'Ngày 2: Viết câu nhờ vả & yêu cầu lịch sự (Could you please vs. Would you mind)!', en: 'Day 2: Polite requests in formal vs. casual emails!' },
    },
    {
      dayNumber: 2,
      slug: 'polite-requests-formal-informal',
      title: { vi: 'Nhờ vả & Đề nghị trong Email', en: 'Making Requests: Formal vs. Casual' },
      subtitle: { vi: 'Would you mind + V-ing, Could you please, Can you send', en: 'Ask for files or approvals without sounding demanding' },
      goal: {
        vi: 'Nghe và chuyển đổi linh hoạt câu nhờ vả từ thân mật sang trang trọng.',
        en: 'Switch smoothly between casual teammate requests and formal client requests.',
      },
      intro: {
        vi: 'Cùng một yêu cầu gửi file, nhưng nói với đồng nghiệp khác với nói với khách hàng. Hãy chú ý cấu trúc "Would you mind..." và "I would appreciate it if...".',
        en: 'Asking for a file sounds different with a teammate versus a client. Master "Would you mind..." and "I would appreciate it if...".',
      },
      vocab: [
        { en: 'at your earliest convenience', ipa: '/æt jʊr ˈɜːr.li.ɪst kənˈviːn.jəns/', vi: 'khi nào bạn thuận tiện nhất (trang trọng)', example: 'Please sign and return the form at your earliest convenience.', exampleVi: 'Vui lòng ký và gửi lại biểu mẫu khi bạn thuận tiện nhất.' },
        { en: 'attached', ipa: '/əˈtætʃt/', vi: 'được đính kèm', example: 'Please find the updated quote attached.', exampleVi: 'Vui lòng xem báo giá cập nhật được đính kèm.' },
        { en: 'when you get a sec', ipa: '/wen juː ɡet ə sek/', vi: 'khi nào bạn rảnh một chút (thân mật)', example: 'Can you share that link when you get a sec?', exampleVi: 'Khi nào rảnh một chút gửi mình link đó nhé?' },
      ],
      patterns: [
        {
          en: '[Formal] I would appreciate it if you could [send the signed contract by Friday].',
          vi: '[Trang trọng] Tôi rất cảm kích nếu bạn có thể [gửi hợp đồng đã ký trước thứ Sáu].',
        },
        {
          en: '[Informal] Could you [send over that link] when you get a sec?',
          vi: '[Thân mật] Bạn [gửi qua giúp mình đường link đó] khi rảnh một chút được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'convenience /kənˈviːn.jəns/',
          ipa: '/kənˈviːn.jəns/',
          tip: { vi: 'Nhấn âm hai: kən-VEEN-yənss.', en: 'Stress the second syllable: kuhn-VEEN-yuhns.' },
          example: 'convenience · attached · appreciate',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Coach', text: 'Let us compare two ways to ask for a contract signature.' },
        { speaker: 'B', speakerLabel: 'Formal', text: 'I would appreciate it if you could return the signed contract at your earliest convenience.' },
        { speaker: 'A', speakerLabel: 'Coach', text: 'Now here is the casual version for a teammate on Slack or email.' },
        { speaker: 'B', speakerLabel: 'Informal', text: 'Hey! Could you shoot over the signed PDF when you get a sec? Thanks!' },
      ],
      missionSteps: [
        { vi: 'Nghe đối chiếu hai giọng văn và làm bài kiểm tra 3 câu.', en: 'Listen to both registers and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Please find the quote attached. I would appreciate it if you could review it at your earliest convenience.',
      voicePromptVi: 'Vui lòng xem báo giá đính kèm. Tôi rất cảm kích nếu bạn có thể xem qua khi thuận tiện nhất.',
      nextDayTeaser: { vi: 'Ngày 3: Nhắc việc khéo léo (Following up without sounding pushy)!', en: 'Day 3: Polite follow-ups and gentle reminders!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w111d2-q1',
            question: { vi: 'Cụm nào dùng cho email trang trọng?', en: 'Which phrase belongs in a formal email?' },
            options: ['Shoot over the PDF', 'When you get a sec', 'At your earliest convenience'],
            correctIndex: 2,
            explanation: { vi: '"At your earliest convenience" là cụm trang trọng.', en: '"At your earliest convenience" is formal.' },
          },
          {
            id: 'w111d2-q2',
            question: { vi: 'Phiên bản thân mật dùng để nhắn cho ai?', en: 'Who is the casual version meant for?' },
            options: ['A new client', 'A teammate', 'A bank'],
            correctIndex: 1,
            explanation: { vi: 'Coach nói: "the casual version for a teammate".', en: 'It is meant for a teammate.' },
          },
          {
            id: 'w111d2-q3',
            question: { vi: 'Trong ví dụ trang trọng, người gửi cần nhận lại gì?', en: 'What does the formal sender want returned?' },
            options: ['The signed contract', 'A meeting link', 'An expense form'],
            correctIndex: 0,
            explanation: { vi: 'Bản trang trọng nhắc đến "the signed contract".', en: 'They asked for the signed contract.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'polite-follow-up-reminders',
      title: { vi: 'Nhắc việc Khéo léo (Gentle Follow-Ups)', en: 'Polite Follow-Ups & Gentle Reminders' },
      subtitle: { vi: 'following up on, gentle reminder, bump this up, loop in', en: 'Nudge people for replies without sounding impatient' },
      goal: {
        vi: 'Viết câu nhắc việc lịch sự khi đối tác hoặc đồng nghiệp chưa phản hồi email.',
        en: 'Write polite follow-up lines when someone has not replied yet.',
      },
      intro: {
        vi: 'Tránh viết "Why haven\'t you replied?". Thay vào đó, hãy dùng "I am following up on..." hoặc "Just bumping this up in your inbox".',
        en: 'Never write "Why haven\'t you replied?". Use "Just following up on..." or "Bumping this up in your inbox".',
      },
      vocab: [
        { en: 'follow up on', ipa: '/ˈfɑː.loʊ ʌp ɑːn/', vi: 'nhắc lại / theo sát một việc trước đó', example: 'I am writing to follow up on my email from Tuesday.', exampleVi: 'Tôi viết thư để nhắc lại email từ hôm thứ Ba.' },
        { en: 'gentle reminder', ipa: '/ˈdʒen.təl rɪˈmaɪn.dɚ/', vi: 'lời nhắc nhẹ nhàng', example: 'Just a gentle reminder that feedback is due tomorrow.', exampleVi: 'Chỉ xin nhắc nhẹ rằng hạn góp ý là ngày mai.' },
        { en: 'loop in', ipa: '/luːp ɪn/', vi: 'thêm ai đó vào chuỗi email / cuộc trao đổi', example: 'I am looping in Maya from finance to assist.', exampleVi: 'Tôi xin thêm Maya bên tài chính vào chuỗi email để hỗ trợ.' },
      ],
      patterns: [
        {
          en: '[Formal] I am writing to follow up on [the proposal sent on Monday].',
          vi: '[Trang trọng] Tôi viết thư để hỏi thăm tiến độ [bản đề xuất gửi hôm thứ Hai].',
        },
        {
          en: '[Informal] Just bumping this up—let me know your thoughts when you can!',
          vi: '[Thân mật] Đẩy lại tin nhắn này lên—khi nào tiện cho mình biết ý kiến nhé!',
        },
      ],
      pronunciation: [
        {
          sound: 'gentle reminder /ˈdʒen.təl rɪˈmaɪn.dɚ/',
          ipa: '/ˈdʒen.təl rɪˈmaɪn.dɚ/',
          tip: { vi: 'Nhấn âm đầu ở "GEN-təl" và âm hai ở "ri-MAIN-dər".', en: 'Stress GEN-tuhl and ri-MAIN-der.' },
          example: 'gentle reminder · follow up · loop in',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Formal', text: 'Dear Mr. Lee, I am writing to kindly follow up on the agreement sent last week.' },
        { speaker: 'A', speakerLabel: 'Formal', text: 'I have looped in our legal lead in case you have any questions.' },
        { speaker: 'B', speakerLabel: 'Informal', text: 'Hey Kate, just a gentle reminder—we need your slides by 3 p.m. today!' },
        { speaker: 'B', speakerLabel: 'Informal', text: 'Just bumping this up in case it got buried in your inbox.' },
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu nhắc việc và hoàn thành bài kiểm tra.', en: 'Listen to the 4 follow-up lines and complete the quiz.' },
      ],
      voicePromptEn: 'I am writing to kindly follow up on the agreement sent last week, and I have looped in our legal lead.',
      voicePromptVi: 'Tôi viết thư để hỏi thăm về bản thỏa thuận gửi tuần trước, và đã thêm trưởng nhóm pháp lý vào trao đổi.',
      nextDayTeaser: { vi: 'Ngày 4: Từ chối khéo & Trì hoãn lịch sự qua Email!', en: 'Day 4: Saying no & rescheduling politely by email!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w111d3-q1',
            question: { vi: 'Trong email trang trọng, ai được thêm vào chuỗi email?', en: 'Who was looped into the formal email?' },
            options: ['The CEO', 'The legal lead', 'A designer'],
            correctIndex: 1,
            explanation: { vi: 'Người nói: "I have looped in our legal lead".', en: 'The legal lead was looped in.' },
          },
          {
            id: 'w111d3-q2',
            question: { vi: 'Trong tin nhắn thân mật, Kate cần gửi slide trước mấy giờ?', en: 'In the casual message, when are Kate’s slides due?' },
            options: ['3 p.m. today', '9 a.m. tomorrow', 'Friday noon'],
            correctIndex: 0,
            explanation: { vi: 'Người nói: "we need your slides by 3 p.m. today!"', en: 'By 3 p.m. today.' },
          },
          {
            id: 'w111d3-q3',
            question: { vi: 'Cụm "bumping this up" dùng trong ngữ cảnh nào?', en: 'Where is "bumping this up" best used?' },
            options: ['Formal legal notices', 'Informal teammate follow-ups', 'Job rejection letters'],
            correctIndex: 1,
            explanation: { vi: '"Bumping this up" là cách nói thân mật với đồng nghiệp.', en: 'It is an informal follow-up phrase.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'subject-lines-clarity',
      title: { vi: 'Tiêu đề Email (Subject Line) Rõ ràng & Chuyên nghiệp', en: 'Writing Clear, Actionable Subject Lines' },
      subtitle: { vi: '[Action Required], [FYI], [Follow-up], concise', en: 'Get your emails opened and answered faster' },
      goal: {
        vi: 'Đặt tiêu đề email ngắn gọn, nêu rõ mục đích (cần duyệt, chỉ để biết, hay nhắc việc).',
        en: 'Write concise subject lines that signal urgency and action clearly.',
      },
      intro: {
        vi: 'Người bận rộn quyết định mở email dựa vào Subject Line. Dùng thẻ như [Action Required] hoặc [FYI] giúp email của bạn nổi bật ngay.',
        en: 'Busy people scan subject lines first. Tags like [Action Required] or [FYI] help your email get read immediately.',
      },
      vocab: [
        { en: 'FYI (For Your Information)', ipa: '/ˌef.waɪˈaɪ/', vi: 'để bạn nắm thông tin (không cần trả lời)', example: 'FYI: The Friday meeting moved to Room 4B.', exampleVi: 'Gửi bạn nắm thông tin: Cuộc họp thứ Sáu chuyển sang Phòng 4B.' },
        { en: 'action required', ipa: '/ˈæk.ʃən rɪˈkwaɪɚd/', vi: 'cần bạn xử lý / phản hồi', example: '[Action Required] Approve Q3 Budget by Thursday', exampleVi: '[Cần xử lý] Duyệt ngân sách Quý 3 trước thứ Năm' },
        { en: 'concise', ipa: '/kənˈsaɪs/', vi: 'súc tích, ngắn gọn', example: 'Keep your subject line concise—under eight words.', exampleVi: 'Giữ tiêu đề súc tích—dưới tám từ thôi.' },
      ],
      patterns: [
        {
          en: '[Action Required] [Sign-off needed]: [Q3 Launch Plan] by [Thursday]',
          vi: '[Cần xử lý] [Cần phê duyệt]: [Kế hoạch ra mắt Q3] trước [thứ Năm]',
        },
      ],
      pronunciation: [
        {
          sound: 'concise /kənˈsaɪs/',
          ipa: '/kənˈsaɪs/',
          tip: { vi: 'Nhấn âm hai: kən-SAIS.', en: 'Stress the second syllable: kuhn-SYSE.' },
          example: 'concise · FYI · action required',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Editor', text: 'Never send an email with a vague subject like "Quick question" or "Update".' },
        { speaker: 'B', speakerLabel: 'Writer', text: 'What should I write instead when I need my manager to approve a budget?' },
        { speaker: 'A', speakerLabel: 'Editor', text: 'Try: Action Required — Q3 Marketing Budget Approval by Thursday.' },
        { speaker: 'B', speakerLabel: 'Writer', text: 'And if no reply is needed, I can just start with FYI, right?' },
        { speaker: 'A', speakerLabel: 'Editor', text: 'Exactly! Concise subject lines save everyone time.' },
      ],
      missionSteps: [
        { vi: 'Nghe hướng dẫn đặt tiêu đề email và làm bài kiểm tra 3 câu.', en: 'Listen to the subject line tips and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Action Required: Q3 Marketing Budget approval by Thursday. Keep subject lines concise.',
      voicePromptVi: 'Cần xử lý: Phê duyệt ngân sách Marketing Quý 3 trước thứ Năm. Hãy giữ tiêu đề súc tích.',
      nextDayTeaser: { vi: 'Ngày 5: Soạn trọn vẹn 1 email trang trọng vs. 1 tin nhắn thân mật!', en: 'Day 5: Full formal email vs. casual message!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w111d4-q1',
            question: { vi: 'Tiêu đề nào bị khuyên là quá mơ hồ?', en: 'Which subject line is too vague?' },
            options: ['Action Required: Budget', 'Quick question', 'FYI: Room Change'],
            correctIndex: 1,
            explanation: { vi: 'Editor nói không nên dùng "Quick question" hoặc "Update".', en: '"Quick question" is too vague.' },
          },
          {
            id: 'w111d4-q2',
            question: { vi: 'Khi không cần người nhận trả lời, nên dùng nhãn gì?', en: 'Which tag is used when no reply is needed?' },
            options: ['Action Required', 'FYI', 'Urgent'],
            correctIndex: 1,
            explanation: { vi: 'Writer hỏi: "if no reply is needed, I can just start with FYI, right?"', en: 'FYI is used when no reply is needed.' },
          },
          {
            id: 'w111d4-q3',
            question: { vi: 'Trong ví dụ, ngân sách cần duyệt trước ngày nào?', en: 'In the example, when is budget approval due?' },
            options: ['Monday', 'Thursday', 'Friday'],
            correctIndex: 1,
            explanation: { vi: 'Tiêu đề ghi rõ: "by Thursday".', en: 'It is due by Thursday.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-email-comparison',
      title: { vi: 'Đọc & Nói Trọn vẹn 2 Mẫu Email Chuẩn', en: 'Full Formal vs. Informal Email Walkthrough' },
      subtitle: { vi: 'Client proposal vs. Teammate check-in', en: 'Compare structure, vocabulary, and tone side by side' },
      goal: {
        vi: 'Nắm vững cấu trúc 4 phần của một email hoàn chỉnh ở cả hai sắc thái trang trọng và thân mật.',
        en: 'Master the 4-part email structure in both formal and informal registers.',
      },
      intro: {
        vi: 'Hôm nay bạn nghe trọn vẹn hai bức email cùng một nội dung (xin phản hồi tài liệu) nhưng viết cho hai đối tượng khác nhau.',
        en: 'Today we compare two complete messages with the same goal—requesting document feedback—written for two different audiences.',
      },
      vocab: [
        { en: 'look forward to', ipa: '/lʊk ˈfɔːr.wɚd tuː/', vi: 'mong chờ (trang trọng)', example: 'I look forward to hearing your thoughts.', exampleVi: 'Tôi rất mong được nghe ý kiến của bạn.' },
      ],
      patterns: [
        { en: 'I look forward to [hearing from you / your feedback].', vi: 'Tôi rất mong nhận được [phản hồi từ bạn].' },
      ],
      pronunciation: [
        {
          sound: 'forward /ˈfɔːr.wɚd/',
          ipa: '/ˈfɔːr.wɚd/',
          tip: { vi: 'Nhấn âm đầu: FOR-wərd.', en: 'Stress the first syllable: FOR-werd.' },
          example: 'look forward to · best regards · attached',
        },
      ],
      audioLines: [
        'Formal version: Dear Ms. Carter, I am writing regarding the Q4 proposal attached.',
        'I would appreciate it if you could share any feedback by Thursday at your earliest convenience.',
        'I look forward to hearing from you. Best regards, Minh.',
        'Informal version: Hi Sam, just touching base on the Q4 slides I shared!',
        'Could you take a quick look by Thursday when you get a sec? Thanks!',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc to cả hai phiên bản để cảm nhận sự khác biệt về giọng văn.', en: 'Listen and read both versions aloud to feel the register shift.' },
      ],
      voicePromptEn: 'I would appreciate it if you could share your feedback by Thursday. I look forward to hearing from you.',
      voicePromptVi: 'Tôi rất cảm kích nếu bạn có thể gửi góp ý trước thứ Năm. Rất mong nhận được phản hồi từ bạn.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ chuyển đổi giọng văn Email!', en: 'Day 6: Speed Drill on formal vs. informal emails!' },
    },
    {
      dayNumber: 6,
      slug: 'email-register-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chuyển đổi Giọng văn Email', en: 'Speed Drill: Email Registers' },
      subtitle: { vi: 'Chọn đúng câu trang trọng hoặc thân mật trong 5 giây', en: 'Switch registers in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh câu mở đầu, câu nhờ vả và câu nhắc việc đúng với từng người nhận.',
        en: 'Instantly produce the right email phrasing for clients vs. teammates.',
      },
      intro: {
        vi: 'Thử thách 4 tình huống viết email nhanh: bạn sẽ nói to câu phù hợp nhất trong 5 giây!',
        en: 'Test your email instincts across 4 quick prompts in 5 seconds each!',
      },
      vocab: [
        { en: 'recipient', ipa: '/rɪˈsɪp.i.ənt/', vi: 'người nhận (email)', example: 'Always check the recipient before hitting send.', exampleVi: 'Luôn kiểm tra kỹ người nhận trước khi bấm gửi.' },
      ],
      patterns: [
        { en: 'I am writing regarding... / Just touching base on...', vi: 'Tôi viết về việc... / Nhắn nhanh hỏi về...' },
      ],
      pronunciation: [
        {
          sound: 'recipient /rɪˈsɪp.i.ənt/',
          ipa: '/rɪˈsɪp.i.ənt/',
          tip: { vi: 'Nhấn âm hai: rih-SIP-ee-ənt.', en: 'Stress the second syllable: rih-SIP-ee-uhnt.' },
          example: 'recipient · regarding · convenience',
        },
      ],
      audioLines: ['Produce the right formal or casual email line within five seconds.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ nhanh.', en: 'Complete all 4 speed drill prompts.' },
      ],
      voicePromptEn: 'I am writing to kindly follow up on the proposal sent last Tuesday. Best regards.',
      voicePromptVi: 'Tôi viết thư để hỏi thăm nhẹ về bản đề xuất đã gửi thứ Ba tuần trước. Trân trọng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi về cách viết email cho khách hàng VIP!', en: 'Day 7: Role-play drafting a VIP client email!' },
      speedDrill: [
        {
          id: 'w111-sd1',
          questionEn: 'You are emailing a new VIP client about a contract. Give a formal opening line.',
          questionVi: 'Bạn đang viết email cho khách hàng VIP mới về hợp đồng. Mở đầu trang trọng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Dear Ms. Lin, I am writing regarding the upcoming service contract attached.',
          hintVi: 'Dùng "Dear..." và "I am writing regarding...".',
        },
        {
          id: 'w111-sd2',
          questionEn: 'Ask the VIP client politely to sign the contract.',
          questionVi: 'Nhờ khách hàng VIP ký hợp đồng một cách trang trọng.',
          responseSeconds: 5,
          modelAnswerEn: 'I would appreciate it if you could sign and return it at your earliest convenience.',
          hintVi: 'Dùng "I would appreciate it if..." và "at your earliest convenience".',
        },
        {
          id: 'w111-sd3',
          questionEn: 'Now ask your close teammate Sam for a design link casually.',
          questionVi: 'Bây giờ hỏi xin đồng nghiệp thân Sam đường link thiết kế một cách thân mật.',
          responseSeconds: 5,
          modelAnswerEn: 'Hi Sam, just touching base—could you send over that design link when you get a sec?',
          hintVi: 'Dùng "touching base" và "when you get a sec".',
        },
        {
          id: 'w111-sd4',
          questionEn: 'Follow up politely with a partner who has not replied since Monday.',
          questionVi: 'Nhắc khéo đối tác chưa trả lời email từ hôm thứ Hai.',
          responseSeconds: 5,
          modelAnswerEn: 'I am writing to kindly follow up on my email from Monday. I look forward to hearing from you.',
          hintVi: 'Dùng "follow up on" và "look forward to".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-email-drafting-review',
      title: { vi: 'Nhập vai: Soạn & Chỉnh giọng văn Email với Sếp', en: 'Role-Play: Drafting a Client Email with Your Lead' },
      subtitle: { vi: 'Nâng cấp email từ quá thân mật sang chuẩn mực khách hàng', en: 'Upgrade a casual draft into a polished client email' },
      goal: {
        vi: 'Thảo luận và chỉnh sửa ngôn ngữ email cho đúng đối tượng khách hàng và đồng nghiệp.',
        en: 'Collaborate with your manager to choose the right subject line, tone, and closing.',
      },
      intro: {
        vi: 'Trưởng nhóm Claire đang cùng bạn rà soát email sắp gửi cho đối tác lớn. Hãy chọn đúng cụm từ chuẩn mực!',
        en: 'Team lead Claire is reviewing an email draft with you before it goes out to a key partner.',
      },
      vocab: [
        { en: 'polished', ipa: '/ˈpɑː.lɪʃt/', vi: 'chỉn chu, trau chuốt', example: 'This final draft looks very polished.', exampleVi: 'Bản nháp cuối này trông rất chỉn chu.' },
      ],
      patterns: [
        { en: 'Instead of [casual phrase], we can write [formal phrase].', vi: 'Thay vì [cụm thân mật], ta có thể viết [cụm trang trọng].' },
      ],
      pronunciation: [
        {
          sound: 'polished /ˈpɑː.lɪʃt/',
          ipa: '/ˈpɑː.lɪʃt/',
          tip: { vi: 'Âm -ed đọc là /t/: PAH-lisht.', en: 'Pronounce -ed as /t/: PAH-lisht.' },
          example: 'polished · regarding · convenience',
        },
      ],
      audioLines: ['Role-play ready: polish a client email draft with Claire.'],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trao đổi cùng Claire.', en: 'Complete all 4 turns with Claire.' },
      ],
      voicePromptEn: 'Instead of "Quick question", let us use "Action Required: Q4 Contract Review".',
      voicePromptVi: 'Thay vì "Quick question", hãy dùng tiêu đề "Action Required: Q4 Contract Review".',
      nextDayTeaser: { vi: 'Tuần 112: Thuyết trình ngắn 3 phút cực kỳ thu hút!', en: 'Week 112: Delivering a 3-Minute Mini-Presentation!' },
      rolePlay: {
        scenario: { vi: 'Bạn và Trưởng nhóm Claire đang cùng chỉnh sửa bản nháp email gửi khách hàng lớn.', en: 'You and Team Lead Claire are polishing an email draft for a major client.' },
        partnerName: 'Claire',
        learnerRole: 'Team Member (Thành viên nhóm)',
        lines: [
          { speaker: 'partner', en: 'Hey, I looked at your email draft for Mr. Tanaka. Right now the subject says "Update"—should we make it clearer?', vi: 'Chào bạn, mình xem qua bản nháp gửi ông Tanaka rồi. Hiện tiêu đề đang ghi "Update"—mình làm rõ hơn nhé?' },
          { speaker: 'learner', en: 'Yes, good idea! Let us change it to "[Action Required] Q4 Partnership Proposal Review by Friday" so it is concise and clear.', vi: 'Vâng, ý hay đấy! Hãy đổi thành "[Action Required] Q4 Partnership Proposal Review by Friday" cho súc tích và rõ ràng.', hint: { vi: 'Dùng thẻ "[Action Required]" và "concise".', en: 'Use an actionable tag like [Action Required].' } },
          { speaker: 'partner', en: 'Much better. Also, your opening says "Hey Tanaka, just touching base". Is that too casual?', vi: 'Tốt hơn hẳn. À, mở đầu bạn đang viết "Hey Tanaka, just touching base". Thế có thân mật quá không?' },
          { speaker: 'learner', en: 'You are right, the register is too casual. Let us write: "Dear Mr. Tanaka, I am writing regarding the attached Q4 proposal."', vi: 'Chị nói đúng, giọng văn đó hơi thân mật quá. Mình sửa thành: "Dear Mr. Tanaka, I am writing regarding the attached Q4 proposal."', hint: { vi: 'Dùng "register", "Dear Mr.", và "regarding".', en: 'Switch to a formal opening with "regarding".' } },
          { speaker: 'partner', en: 'Nice! How should we ask him to reply by Friday without sounding pushy?', vi: 'Hay đấy! Mình nhờ ông ấy trả lời trước thứ Sáu thế nào để không bị gắt?' },
          { speaker: 'learner', en: 'We can say: "I would appreciate it if you could share your feedback by Friday at your earliest convenience."', vi: 'Mình có thể viết: "I would appreciate it if you could share your feedback by Friday at your earliest convenience."', hint: { vi: 'Dùng "I would appreciate it if..." và "at your earliest convenience".', en: 'Use a polite formal request.' } },
          { speaker: 'partner', en: 'Perfect. And if he does not reply by Monday, what is our follow-up plan?', vi: 'Hoàn hảo. Còn nếu thứ Hai ông ấy chưa trả lời thì mình nhắc lại thế nào?' },
          { speaker: 'learner', en: 'I will send a polite follow-up email and loop you in, ending with "I look forward to hearing from you. Best regards."', vi: 'Em sẽ gửi email nhắc khéo và thêm chị vào chuỗi email, kết bằng "I look forward to hearing from you. Best regards."', hint: { vi: 'Dùng "follow-up", "loop you in", và "Best regards".', en: 'Mention looping Claire in and using a formal closing.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w111-c1', label: { vi: 'Đặt Subject Line rõ hành động & thời hạn', en: 'Actionable subject line' }, description: { vi: 'Dùng được thẻ [Action Required] hoặc [FYI].', en: 'Used clear tags and concise wording.' }, maxPoints: 5 },
        { id: 'w111-c2', label: { vi: 'Chỉnh đúng giọng văn trang trọng', en: 'Accurate formal register' }, description: { vi: 'Dùng "Dear...", "regarding", "at your earliest convenience".', en: 'Replaced casual phrasing with formal equivalents.' }, maxPoints: 5 },
        { id: 'w111-c3', label: { vi: 'Kết email & kế hoạch nhắc việc chuyên nghiệp', en: 'Professional closing & follow-up' }, description: { vi: 'Dùng "loop in", "look forward to", "Best regards".', en: 'Included polite follow-up and formal sign-off.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_107_TO_111: LessonDay[] = [
  ...WEEK_107,
  ...WEEK_108,
  ...WEEK_109,
  ...WEEK_110,
  ...WEEK_111,
];
