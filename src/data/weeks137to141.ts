import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_137 = buildWeekLessons({
  weekNumber: 137,
  level: 'Level A2→B1',
  weekTitleVi: 'Quản lý căng thẳng & Áp lực',
  weekTitleEn: 'Stress Management & Burnout',
  days: [
    {
      dayNumber: 1,
      slug: 'recognizing-burnout-signs',
      title: { vi: 'Nhận diện dấu hiệu quá tải & Kiệt sức', en: 'Recognizing Stress & Burnout Signs' },
      subtitle: { vi: 'overwhelmed, burnout, drained, unwind, workload', en: 'Describe mental fatigue and pressure clearly' },
      goal: {
        vi: 'Diễn đạt chính xác mức độ căng thẳng, nguyên nhân quá tải và dấu hiệu kiệt sức bằng tiếng Anh B1.',
        en: 'Describe stress levels, heavy workloads, and early signs of burnout accurately.',
      },
      intro: {
        vi: 'Chào mừng đến với Module 6 (Tuần 137–146)! Mở đầu chặng B1 về Sức khỏe & Cân bằng cuộc sống, chúng ta học cách nói về áp lực công việc và kiệt sức tinh thần một cách tự nhiên thay vì chỉ nói "I am tired".',
        en: 'Welcome to Module 6! This week opens our wellness and life-balance unit by upgrading how you talk about pressure, exhaustion, and burnout beyond "I am tired."',
      },
      vocab: [
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'choáng ngợp, quá tải', example: 'I felt completely overwhelmed by the back-to-back deadlines.', exampleVi: 'Tôi thấy hoàn toàn quá tải vì các hạn chót liên tiếp.' },
        { en: 'burnout', ipa: '/ˈbɝːn.aʊt/', vi: 'kiệt sức (về tinh thần lẫn thể chất)', example: 'Working sixty hours a week eventually leads to burnout.', exampleVi: 'Làm việc 60 tiếng một tuần cuối cùng sẽ dẫn đến kiệt sức.' },
        { en: 'emotionally drained', ipa: '/ɪˈmoʊ.ʃən.əl.i dreɪnd/', vi: 'cạn kiệt năng lượng tinh thần', example: 'After three hours of tough negotiations, I was emotionally drained.', exampleVi: 'Sau ba tiếng đàm phán căng thẳng, tôi cạn sạch năng lượng.' },
        { en: 'workload', ipa: '/ˈwɝːk.loʊd/', vi: 'khối lượng công việc', example: 'My workload has doubled since our team lead went on leave.', exampleVi: 'Khối lượng công việc của tôi tăng gấp đôi từ khi trưởng nhóm nghỉ phép.' },
        { en: 'take a toll on', ipa: '/teɪk ə toʊl ɑːn/', vi: 'gây ảnh hưởng xấu lên', example: 'Chronic stress can take a serious toll on your sleep.', exampleVi: 'Căng thẳng kéo dài có thể ảnh hưởng nghiêm trọng đến giấc ngủ.' },
      ],
      patterns: [
        {
          en: 'I have been feeling [overwhelmed / drained] lately because [my workload has increased].',
          vi: 'Gần đây tôi cảm thấy [quá tải / kiệt sức] vì [khối lượng công việc tăng lên].',
          note: { vi: 'Dùng thì hiện tại hoàn thành tiếp diễn (have been feeling) để nói cảm giác kéo dài từ gần đây đến hiện tại.', en: 'Use present perfect continuous for ongoing feelings.' },
        },
        {
          en: '[Constant pressure] is starting to take a toll on my [focus / mood].',
          vi: '[Áp lực liên tục] đang bắt đầu ảnh hưởng xấu đến [sự tập trung / tâm trạng] của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'overwhelmed /ˌoʊ.vɚˈwelmd/',
          ipa: '/ˌoʊ.vɚˈwelmd/',
          tip: { vi: 'Chữ "h" sau "w" câm, nhấn mạnh vào âm WELMD: ôu-vờ-WELMD, bật nhẹ cụm /md/ cuối.', en: 'The "h" is silent; stress WELMD and release the final /md/ cluster.' },
          example: 'overwhelmed · workload · drained',
        },
        {
          sound: 'burnout /ˈbɝːn.aʊt/',
          ipa: '/ˈbɝːn.aʊt/',
          tip: { vi: 'Uốn lưỡi rõ âm /ɝː/ ở "burn" rồi nối mượt sang "out": BỚRN-aot.', en: 'Keep the r-colored vowel /ɝː/ clear and link smoothly to "out".' },
          example: 'burnout · take a toll on',
        },
      ],
      audioLines: [
        'Lately, I have been feeling pretty overwhelmed with my workload.',
        'Having back-to-back meetings every afternoon leaves me emotionally drained.',
        'At first, I thought I just needed extra coffee to push through.',
        'However, I realized that constant pressure was taking a toll on my focus and patience.',
        'Recognizing those early signs of burnout is the first step to slowing down.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "have been feeling" và "take a toll on".', en: 'Listen to all 5 lines, noting "have been feeling" and "take a toll on".' },
        { vi: 'Thu âm 2–3 câu mô tả một giai đoạn bạn từng thấy áp lực hoặc quá tải.', en: 'Record 2–3 sentences describing a time you felt under pressure.' },
      ],
      voicePromptEn: 'Lately, I have been feeling overwhelmed because my workload increased, and it is taking a toll on my sleep.',
      voicePromptVi: 'Gần đây tôi thấy quá tải vì khối lượng công việc tăng, và điều đó đang ảnh hưởng đến giấc ngủ của tôi.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại cách đặt ranh giới công việc lịch sự!', en: 'Day 2: Listening to setting healthy boundaries at work!' },
    },
    {
      dayNumber: 2,
      slug: 'setting-healthy-boundaries',
      title: { vi: 'Đặt ranh giới & Từ chối khéo khi quá tải', en: 'Setting Boundaries & Saying No Politely' },
      subtitle: { vi: 'set boundaries, unplug, push back, capacity, prioritize', en: 'Protect your time without sounding unhelpful' },
      goal: {
        vi: 'Nghe hiểu cách đồng nghiệp thương lượng deadline và dùng cấu trúc từ chối khéo khi hết sức chứa.',
        en: 'Understand boundary-setting dialogues and politely push back on extra tasks.',
      },
      intro: {
        vi: 'Biết nhận ra stress là bước một, bước hai là biết cách từ chối hoặc dời việc mà vẫn giữ thái độ chuyên nghiệp.',
        en: 'Once you spot burnout, you need polite, professional language to protect your evenings and negotiate priorities.',
      },
      vocab: [
        { en: 'set boundaries', ipa: '/set ˈbaʊn.dɚ.iz/', vi: 'đặt ra ranh giới', example: 'I had to set clear boundaries around after-hours messages.', exampleVi: 'Tôi phải đặt ranh giới rõ ràng cho tin nhắn ngoài giờ làm.' },
        { en: 'at full capacity', ipa: '/æt fʊl kəˈpæs.ə.ti/', vi: 'đã kín lịch, hết công suất', example: 'I would love to help, but I am at full capacity this week.', exampleVi: 'Tôi rất muốn giúp, nhưng tuần này tôi đã kín lịch rồi.' },
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'tạm ngắt kết nối công việc/màn hình', example: 'I try to unplug from work emails after seven p.m.', exampleVi: 'Tôi cố gắng ngắt kết nối email công việc sau 7 giờ tối.' },
        { en: 'prioritize', ipa: '/praɪˈɔːr.ə.taɪz/', vi: 'ưu tiên, sắp xếp thứ tự quan trọng', example: 'Let us prioritize the urgent client fixes first.', exampleVi: 'Hãy ưu tiên các lỗi khẩn cấp của khách hàng trước.' },
      ],
      patterns: [
        {
          en: 'I would love to take that on, but I am currently at full capacity.',
          vi: 'Tôi rất sẵn lòng nhận việc đó, nhưng hiện tại tôi đang kín lịch rồi.',
          note: { vi: 'Mẫu câu "soft no" cực kỳ lịch sự trong môi trường công sở.', en: 'A classic polite "soft no" for workplace requests.' },
        },
        {
          en: 'Which task should I prioritize if we add this to my plate?',
          vi: 'Nếu thêm việc này vào lịch của tôi, tôi nên ưu tiên việc nào trước?',
        },
      ],
      pronunciation: [
        {
          sound: 'capacity /kəˈpæs.ə.ti/',
          ipa: '/kəˈpæs.ə.ti/',
          tip: { vi: 'Nhấn âm 2 PAS: kờ-PÁS-ờ-ti, âm /æ/ mở miệng rộng.', en: 'Stress PAS: kuh-PAS-uh-tee with an open /æ/.' },
          example: 'capacity · boundaries · prioritize',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Minh, could you review the quarterly slides before tomorrow morning?' },
        { speaker: 'B', text: 'I would love to help, Hannah, but I am at full capacity with the client report tonight.' },
        { speaker: 'A', text: 'Oh, I did not realize you were still working on that.' },
        { speaker: 'B', text: 'If the slides are urgent, which task should I prioritize first?' },
        { speaker: 'A', text: 'Finish the client report tonight. We can look at the slides together at ten a.m.' },
        { speaker: 'B', text: 'That works much better. Thanks for understanding!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra nghe hiểu.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Thu âm câu hỏi ngược lại sếp/đồng nghiệp về thứ tự ưu tiên.', en: 'Record yourself asking which task to prioritize.' },
      ],
      voicePromptEn: 'I am at full capacity right now, so which task would you like me to prioritize first?',
      voicePromptVi: 'Hiện tại tôi đang kín lịch, vậy bạn muốn tôi ưu tiên công việc nào trước?',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách xả hơi & phục hồi năng lượng cuối ngày!', en: 'Day 3: Listening to healthy coping & decompression!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w137d2-q1',
            question: { vi: 'Tại sao Minh chưa thể xem slide ngay tối nay?', en: 'Why can Minh not review the slides tonight?' },
            options: ['He is taking the day off', 'He is at full capacity with the client report', 'He forgot his laptop'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "I am at full capacity with the client report tonight."', en: 'Minh is at full capacity with the client report.' },
          },
          {
            id: 'w137d2-q2',
            question: { vi: 'Cuối cùng hai người thống nhất thế nào?', en: 'What do they agree to do?' },
            options: ['Review the slides at 10 a.m. tomorrow', 'Cancel the client report', 'Work late together'],
            correctIndex: 0,
            explanation: { vi: 'Hannah nói: "Finish the client report tonight. We can look at the slides together at ten a.m."', en: 'Finish the report tonight and check slides at 10 a.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'coping-strategies-and-decompression',
      title: { vi: 'Chiến lược giải tỏa & Phục hồi năng lượng', en: 'Decompression & Healthy Coping Strategies' },
      subtitle: { vi: 'unwind, mindfulness, vent, step away, recharge', en: 'Talk about what genuinely helps you reset' },
      goal: {
        vi: 'Nghe hiểu và mô tả được các phương pháp giải tỏa căng thẳng lành mạnh sau giờ làm.',
        en: 'Discuss practical ways to decompress and recharge after stressful days.',
      },
      intro: {
        vi: 'Mỗi người có một cách xả stress khác nhau: đi dạo, hít thở sâu, hay tâm sự với bạn thân ("vent"). Hãy học bộ từ vựng chuẩn B1 cho chủ đề này.',
        en: 'Everyone recharges differently—walking, breathing exercises, or venting to a friend. Let us learn natural expressions for unwinding.',
      },
      vocab: [
        { en: 'unwind', ipa: '/ʌnˈwaɪnd/', vi: 'thư giãn, thả lỏng sau căng thẳng', example: 'I take a warm shower and listen to jazz to unwind.', exampleVi: 'Tôi tắm nước ấm và nghe nhạc jazz để thư giãn.' },
        { en: 'vent', ipa: '/vent/', vi: 'trút bầu tâm sự, xả nỗi bực dọc', example: 'Sometimes you just need to vent to a trusted friend.', exampleVi: 'Đôi khi bạn chỉ cần trút bầu tâm sự với một người bạn tin cậy.' },
        { en: 'step away from', ipa: '/step əˈweɪ frʌm/', vi: 'tạm rời khỏi (màn hình/bàn làm việc)', example: 'Step away from your desk for ten minutes when you feel stuck.', exampleVi: 'Hãy tạm rời bàn làm việc 10 phút khi thấy bế tắc.' },
        { en: 'recharge', ipa: '/ˌriːˈtʃɑːrdʒ/', vi: 'nạp lại năng lượng', example: 'A quiet Sunday morning helps me recharge for the week.', exampleVi: 'Một sáng Chủ Nhật yên tĩnh giúp tôi nạp lại năng lượng cho cả tuần.' },
      ],
      patterns: [
        {
          en: 'Whenever I feel stressed out, I make a point of [stepping away from my screen].',
          vi: 'Mỗi khi thấy căng thẳng, tôi cố tình [tạm rời khỏi màn hình].',
        },
        {
          en: 'It really helps me [unwind / clear my head] when I [go for a brisk walk].',
          vi: 'Việc [đi bộ nhanh] thực sự giúp tôi [thư giãn / đầu óc thông thoáng].',
        },
      ],
      pronunciation: [
        {
          sound: 'unwind /ʌnˈwaɪnd/',
          ipa: '/ʌnˈwaɪnd/',
          tip: { vi: 'Nhấn âm 2 WAIND: ần-WAIND, giữ âm /d/ nhẹ ở cuối.', en: 'Stress WAIND: uhn-WYND with a light final /d/.' },
          example: 'unwind · recharge · step away',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You looked really tense earlier. How do you usually unwind after a rough day?' },
        { speaker: 'B', text: 'First, I step away from my phone for thirty minutes and take a brisk walk outside.' },
        { speaker: 'A', text: 'Does walking really clear your head?' },
        { speaker: 'B', text: 'Definitely. And if I am still frustrated, I call my sister just to vent for five minutes.' },
        { speaker: 'A', text: 'That sounds much healthier than scrolling social media until midnight!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đáp án đúng trong quiz.', en: 'Listen and answer the comprehension questions.' },
        { vi: 'Thu âm 2 câu về cách bạn xả stress hiệu quả nhất.', en: 'Record 2 sentences about your best way to unwind.' },
      ],
      voicePromptEn: 'Whenever I feel stressed out, I step away from my desk and go for a walk to clear my head.',
      voicePromptVi: 'Mỗi khi thấy căng thẳng, tôi tạm rời bàn làm việc và đi dạo để đầu óc thông thoáng.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe podcast ngắn về ranh giới giữa áp lực tốt và kiệt sức!', en: 'Day 4: Listening to good stress vs. burnout!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác nhất.', en: 'Choose the best answer.' },
        items: [
          {
            id: 'w137d3-q1',
            question: { vi: 'Người B làm gì đầu tiên sau một ngày căng thẳng?', en: 'What does Speaker B do first after a rough day?' },
            options: ['Scrolls social media', 'Steps away from the phone and walks outside', 'Takes a nap immediately'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "First, I step away from my phone for thirty minutes and take a brisk walk outside."', en: 'Steps away from the phone and takes a brisk walk.' },
          },
          {
            id: 'w137d3-q2',
            question: { vi: 'Khi vẫn còn bực bội, người B làm gì?', en: 'What does Speaker B do if still frustrated?' },
            options: ['Calls their sister to vent', 'Writes an angry email', 'Drinks extra coffee'],
            correctIndex: 0,
            explanation: { vi: 'Người B gọi cho chị/em gái để trút bầu tâm sự 5 phút.', en: 'Calls their sister to vent for five minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'mental-health-check-in',
      title: { vi: 'Tự kiểm tra sức khỏe tinh thần & Xin hỗ trợ', en: 'Mental Health Check-Ins & Asking for Support' },
      subtitle: { vi: 'cope with, reach out, perspective, mental clarity', en: 'Talk openly about needing support or perspective' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi sâu hơn về việc xin hỗ trợ và điều chỉnh nhịp sống trước khi quá muộn.',
        en: 'Understand discussions on seeking support and adjusting pace before burnout hits.',
      },
      intro: {
        vi: 'Xin giúp đỡ không phải là yếu đuối. Ngày 4 tập trung vào cách diễn đạt khi bạn cần chia sẻ áp lực với quản lý hoặc người thân.',
        en: 'Asking for help is a strength. Day 4 focuses on expressing what you need when stress builds up.',
      },
      vocab: [
        { en: 'cope with', ipa: '/koʊp wɪð/', vi: 'đối phó, xoay xở với', example: 'Talking to a mentor helped me cope with the transition.', exampleVi: 'Nói chuyện với người cố vấn giúp tôi xoay xở với giai đoạn chuyển tiếp.' },
        { en: 'reach out', ipa: '/riːtʃ aʊt/', vi: 'chủ động liên hệ, tìm kiếm sự giúp đỡ', example: 'Do not hesitate to reach out if the deadline feels unrealistic.', exampleVi: 'Đừng ngại lên tiếng nếu hạn chót có vẻ không khả thi.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, cái nhìn toàn cảnh', example: 'Taking a weekend off gave me fresh perspective.', exampleVi: 'Nghỉ một cuối tuần giúp tôi có góc nhìn mới mẻ hơn.' },
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, có thể duy trì lâu dài', example: 'Working twelve hours a day is simply not sustainable.', exampleVi: 'Làm việc 12 tiếng mỗi ngày đơn giản là không thể duy trì lâu dài.' },
      ],
      patterns: [
        {
          en: 'I realized that my current pace is not sustainable, so I decided to [reach out / adjust].',
          vi: 'Tôi nhận ra nhịp độ hiện tại không bền vững, nên tôi quyết định [tìm hỗ trợ / điều chỉnh].',
        },
        {
          en: 'Could we [redistribute / adjust] some of these tasks so I can maintain quality?',
          vi: 'Chúng ta có thể [phân bổ lại / điều chỉnh] vài đầu việc để tôi giữ vững chất lượng không?',
        },
      ],
      pronunciation: [
        {
          sound: 'sustainable /səˈsteɪ.nə.bəl/',
          ipa: '/səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nhấn âm 2 STAY: sờ-STAY-nờ-bồl.', en: 'Stress STAY: suh-STAY-nuh-buhl.' },
          example: 'sustainable · perspective · reach out',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for flagging this early. How have you been coping with the new project?' },
        { speaker: 'B', text: 'Honestly, the first two weeks were exciting, but this pace is not sustainable.' },
        { speaker: 'A', text: 'I appreciate your honesty. What would make the biggest difference right now?' },
        { speaker: 'B', text: 'If someone could take over the weekly data entry, I could focus on the client pitch.' },
        { speaker: 'A', text: 'Fair enough. I am glad you reached out before burning out.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm câu đề xuất giải pháp thực tế khi quá tải.', en: 'Record a constructive solution for a heavy workload.' },
      ],
      voicePromptEn: 'Honestly, this pace is not sustainable, so I wanted to reach out and see if we can adjust the timeline.',
      voicePromptVi: 'Thật lòng thì nhịp độ này không bền vững, nên tôi muốn trao đổi xem chúng ta có thể điều chỉnh lịch trình không.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về cách bạn quản lý căng thẳng!', en: 'Day 5: 90-second monologue on managing stress!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w137d4-q1',
            question: { vi: 'Người B đề nghị hỗ trợ cụ thể gì?', en: 'What specific support does Speaker B ask for?' },
            options: ['Extra vacation days', 'Someone to take over weekly data entry', 'Canceling the client pitch'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "If someone could take over the weekly data entry, I could focus on the client pitch."', en: 'Having someone take over weekly data entry.' },
          },
          {
            id: 'w137d4-q2',
            question: { vi: 'Phản ứng của người A như thế nào?', en: 'How does Speaker A react?' },
            options: ['Annoyed and impatient', 'Appreciative and supportive', 'Confused about the project'],
            correctIndex: 1,
            explanation: { vi: 'Người A cảm ơn sự thẳng thắn và đồng ý điều chỉnh.', en: 'Appreciates the honesty and agrees.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'stress-management-monologue',
      title: { vi: 'Bài nói 90 giây: Vượt qua áp lực & Giữ cân bằng', en: '90-Second Talk: Overcoming Stress & Balance' },
      subtitle: { vi: 'Kết nối nguyên nhân – dấu hiệu – giải pháp mạch lạc', en: 'Connect causes, signs, and solutions smoothly' },
      goal: {
        vi: 'Trình bày một bài nói ngắn 60–90 giây có cấu trúc rõ ràng về cách nhận diện và xử lý stress.',
        en: 'Deliver a structured 60–90 second talk on recognizing and managing stress.',
      },
      intro: {
        vi: 'Ở trình độ B1, câu trả lời cần có mạch kể: Bối cảnh → Dấu hiệu → Hành động thay đổi → Kết quả.',
        en: 'At B1, strong answers follow a clear arc: Situation → Signs → Action → Result.',
      },
      vocab: [
        { en: 'turning point', ipa: '/ˈtɝː.nɪŋ pɔɪnt/', vi: 'bước ngoặt', example: 'Missing my friend’s wedding was a turning point for me.', exampleVi: 'Việc lỡ đám cưới bạn thân là một bước ngoặt với tôi.' },
        { en: 'restore balance', ipa: '/rɪˈstɔːr ˈbæl.əns/', vi: 'khôi phục lại sự cân bằng', example: 'Blocking off evening time helped me restore balance.', exampleVi: 'Khóa lịch buổi tối giúp tôi khôi phục lại sự cân bằng.' },
      ],
      patterns: [
        {
          en: 'Earlier this year, I hit a point where... That was my turning point to...',
          vi: 'Đầu năm nay, tôi từng đến mức mà... Đó là bước ngoặt để tôi...',
        },
      ],
      pronunciation: [
        {
          sound: 'turning point · restore balance',
          ipa: '/ˈtɝː.nɪŋ pɔɪnt · rɪˈstɔːr ˈbæl.əns/',
          tip: { vi: 'Ngắt nhịp nhẹ sau các từ nối "Eventually", "Thankfully", "Since then" để bài nói có trọng lượng.', en: 'Pause briefly after discourse markers like "Eventually" and "Since then".' },
          example: 'turning point · restore balance · unplug',
        },
      ],
      audioLines: [
        'A few months ago, my workload increased sharply, and I felt constantly overwhelmed.',
        'At first, I ignored the signs, even though the pressure was taking a toll on my sleep.',
        'The turning point came when I felt emotionally drained every single morning.',
        'Since then, I started setting clear boundaries and unplugging after seven p.m.',
        'I also make a point of walking outside to unwind, which really helps restore balance.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách chuyển ý bằng "At first", "The turning point", "Since then".', en: 'Listen twice, noticing transition phrases.' },
        { vi: 'Tự thu âm bài nói 60–90 giây về cách bạn vượt qua một giai đoạn căng thẳng.', en: 'Record your own 60–90 second story about managing stress.' },
      ],
      voicePromptEn: 'A few months ago, I felt overwhelmed by my workload. Setting clear boundaries and unplugging after work helped me restore balance.',
      voicePromptVi: 'Vài tháng trước tôi thấy quá tải vì công việc. Việc đặt ranh giới rõ ràng và ngắt kết nối sau giờ làm đã giúp tôi cân bằng lại.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh xử lý tình huống áp lực!', en: 'Day 6: Speed Drill on stress & boundaries!' },
    },
    {
      dayNumber: 6,
      slug: 'week137-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý Áp lực & Ranh giới', en: 'Speed Drill: Stress & Boundaries' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây chuẩn B1', en: 'Respond smoothly in 5–6 seconds at B1 level' },
      goal: {
        vi: 'Phản xạ tự nhiên khi được hỏi về dấu hiệu stress, cách từ chối việc và cách thư giãn.',
        en: 'Respond instantly to questions about stress signs, boundaries, and coping.',
      },
      intro: {
        vi: 'Giữ câu trả lời ngắn gọn nhưng đủ ý: nêu lý do hoặc giải pháp cụ thể ngay trong 5–6 giây.',
        en: 'Keep your answers crisp yet complete—give a clear reason or solution within 5–6 seconds.',
      },
      vocab: [
        { en: 'push through', ipa: '/pʊʃ θruː/', vi: 'cố gồng mình vượt qua', example: 'Do not just push through exhaustion every week.', exampleVi: 'Đừng chỉ cố gồng mình vượt qua sự kiệt sức mỗi tuần.' },
      ],
      patterns: [
        {
          en: 'When I notice [sign], I usually [action] to [benefit].',
          vi: 'Khi nhận thấy [dấu hiệu], tôi thường [hành động] để [lợi ích].',
        },
      ],
      pronunciation: [
        {
          sound: 'boundaries · prioritize',
          ipa: '/ˈbaʊn.dɚ.iz · praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Đọc rõ âm /z/ cuối từ "boundaries" và "prioritize".', en: 'Keep the final /z/ sound clear in both words.' },
          example: 'boundaries · prioritize · unwind',
        },
      ],
      audioLines: [
        'How do you know when you are close to burnout? I usually lose focus and feel irritable!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu hỏi phản xạ trong thời gian giới hạn.', en: 'Complete all 5 Speed Drill prompts before the timer ends.' },
      ],
      voicePromptEn: 'I am at full capacity right now, so I need to prioritize my current tasks first.',
      voicePromptVi: 'Hiện tại tôi đang kín lịch rồi, nên tôi cần ưu tiên các việc hiện có trước.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi với quản lý về khối lượng công việc!', en: 'Day 7: Role-play discussing workload with your manager!' },
      speedDrill: [
        {
          id: 'w137-sd1',
          questionEn: 'What is your first sign that you are getting overwhelmed?',
          questionVi: 'Dấu hiệu đầu tiên cho thấy bạn đang bị quá tải là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'My first sign is that I lose focus easily and have trouble sleeping.',
          hintVi: 'Nêu 1–2 dấu hiệu cụ thể (lose focus, feel drained, trouble sleeping).',
        },
        {
          id: 'w137-sd2',
          questionEn: 'How do you politely decline an extra task at work?',
          questionVi: 'Bạn từ chối khéo một việc phát sinh ở chỗ làm như thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'I would love to help, but I am at full capacity right now.',
          hintVi: 'Dùng "I would love to help, but I am at full capacity...".',
        },
        {
          id: 'w137-sd3',
          questionEn: 'What helps you unwind after a very stressful day?',
          questionVi: 'Điều gì giúp bạn thư giãn sau một ngày cực kỳ căng thẳng?',
          responseSeconds: 5,
          modelAnswerEn: 'I step away from my phone and go for a brisk walk to clear my head.',
          hintVi: 'Dùng "step away from", "unwind" hoặc "clear my head".',
        },
        {
          id: 'w137-sd4',
          questionEn: 'Why is setting boundaries important for mental health?',
          questionVi: 'Tại sao việc đặt ranh giới lại quan trọng cho sức khỏe tinh thần?',
          responseSeconds: 6,
          modelAnswerEn: 'Because without boundaries, chronic stress takes a toll on your energy and leads to burnout.',
          hintVi: 'Dùng "take a toll on" hoặc "lead to burnout".',
        },
        {
          id: 'w137-sd5',
          questionEn: 'What do you do on Sundays to recharge for Monday?',
          questionVi: 'Chủ Nhật bạn làm gì để nạp lại năng lượng cho thứ Hai?',
          responseSeconds: 5,
          modelAnswerEn: 'I unplug from work emails and spend quiet time reading or cooking.',
          hintVi: 'Dùng "unplug from" hoặc "recharge".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week137-roleplay',
      title: { vi: 'Nhập vai: Trao đổi 1-1 với Quản lý về Quá tải', en: 'Role-Play: 1-on-1 Workload Check-In' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng quản lý Claire', en: '8-turn check-in with your manager Claire' },
      goal: {
        vi: 'Trình bày thẳng thắn tình trạng quá tải, đề xuất sắp xếp lại thứ tự ưu tiên và thống nhất ranh giới lành mạnh.',
        en: 'Communicate workload pressure professionally, ask to reprioritize, and agree on sustainable boundaries.',
      },
      intro: {
        vi: 'Trong buổi họp 1-1 hằng tuần, quản lý Claire nhận thấy bạn có vẻ mệt mỏi và hỏi thăm. Hãy chia sẻ chân thành nhưng chuyên nghiệp nhé!',
        en: 'During your weekly 1-on-1, your manager Claire notices you seem tired and checks in. Share honestly and propose a clear plan.',
      },
      vocab: [
        { en: 'reprioritize', ipa: '/ˌriː.praɪˈɔːr.ə.taɪz/', vi: 'sắp xếp lại thứ tự ưu tiên', example: 'Can we reprioritize my deliverables for this Friday?', exampleVi: 'Chúng ta có thể sắp xếp lại thứ tự ưu tiên cho thứ Sáu này không?' },
      ],
      patterns: [
        {
          en: 'I want to maintain high quality, so could we reprioritize [X] and [Y]?',
          vi: 'Tôi muốn giữ chất lượng cao, nên mình có thể sắp xếp lại thứ tự ưu tiên giữa [X] và [Y] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'reprioritize · sustainable',
          ipa: '/ˌriː.praɪˈɔːr.ə.taɪz · səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nói chậm rãi ở các từ khóa chuyên nghiệp để tạo cảm giác điềm tĩnh.', en: 'Slow down slightly on key professional words to sound calm and composed.' },
          example: 'reprioritize · sustainable · capacity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You have been putting in a lot of extra hours lately. How are you holding up?' },
        { speaker: 'B', text: 'Thanks for asking, Claire. Honestly, I have been feeling a bit overwhelmed this week.' },
        { speaker: 'A', text: 'I appreciate you telling me. Which part of your workload feels heaviest?' },
        { speaker: 'B', text: 'The three overlapping deadlines are taking a toll on my focus. Could we reprioritize them?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại 8 lượt với Claire và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Claire and self-rate.' },
      ],
      voicePromptEn: 'Honestly, my current pace is not sustainable. Could we reprioritize these deadlines so I can maintain quality?',
      voicePromptVi: 'Thật lòng nhịp độ này không bền vững. Mình có thể sắp xếp lại các hạn chót để tôi giữ vững chất lượng không?',
      nextDayTeaser: { vi: 'Tuần 138: Giấc ngủ, Dinh dưỡng & Năng lượng mỗi ngày!', en: 'Week 138: Sleep, Nutrition & Daily Energy!' },
      rolePlay: {
        scenario: { vi: 'Họp 1-1 với quản lý Claire để trao đổi về khối lượng công việc và phòng tránh kiệt sức.', en: 'Weekly 1-on-1 with your manager Claire to discuss workload and prevent burnout.' },
        partnerName: 'Claire',
        learnerRole: 'Chính bạn (Team Member)',
        lines: [
          { speaker: 'partner', en: 'Hey, thanks for hopping on. You have seemed pretty stretched thin this week—how are you holding up?', vi: 'Chào bạn, cảm ơn đã vào họp. Tuần này trông bạn hơi căng đấy—bạn ổn chứ?' },
          { speaker: 'learner', en: 'Thanks for checking in, Claire. Honestly, I have been feeling overwhelmed by the overlapping deadlines.', vi: 'Cảm ơn chị đã hỏi thăm, Claire. Thật lòng em đang thấy hơi quá tải vì các hạn chót chồng chéo.', hint: { vi: 'Thừa nhận thẳng thắn dùng "overwhelmed" hoặc "at full capacity".', en: 'Be honest using "overwhelmed" or "at full capacity".' } },
          { speaker: 'partner', en: 'I hear you. We definitely do not want you heading toward burnout. What is taking up most of your time?', vi: 'Chị hiểu. Chắc chắn mình không muốn em bị kiệt sức. Phần nào đang ngốn nhiều thời gian nhất?' },
          { speaker: 'learner', en: 'The client presentation and the weekly audit are both due Friday, and working late is starting to take a toll on my sleep.', vi: 'Bài thuyết trình khách hàng và báo cáo kiểm tra đều hạn thứ Sáu, làm khuya đang ảnh hưởng đến giấc ngủ của em.', hint: { vi: 'Nêu 2 đầu việc và dùng "take a toll on".', en: 'Mention two tasks and use "take a toll on".' } },
          { speaker: 'partner', en: 'Got it. How do you think we should adjust the schedule?', vi: 'Chị nắm rồi. Em nghĩ mình nên điều chỉnh lịch thế nào?' },
          { speaker: 'learner', en: 'If we can push the internal audit to Tuesday, I can focus fully on the client presentation and keep the quality high.', vi: 'Nếu mình dời báo cáo nội bộ sang thứ Ba, em có thể tập trung toàn lực cho bài thuyết trình khách hàng và giữ chất lượng tốt.', hint: { vi: 'Đề xuất dời một việc để ưu tiên việc quan trọng hơn.', en: 'Propose pushing one task back to prioritize the other.' } },
          { speaker: 'partner', en: 'That makes total sense. Also, please make sure you unplug after six tonight and get some rest.', vi: 'Rất hợp lý. Tối nay nhớ ngắt kết nối sau 6 giờ và nghỉ ngơi nhé.' },
          { speaker: 'learner', en: 'Thank you so much, Claire. I will recharge tonight and send you the draft tomorrow afternoon.', vi: 'Em cảm ơn chị nhiều, Claire. Tối nay em sẽ nghỉ ngơi nạp năng lượng và gửi chị bản nháp chiều mai.', hint: { vi: 'Cảm ơn và cam kết thời điểm gửi kết quả.', en: 'Thank her and confirm next steps.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w137-c1', label: { vi: 'Diễn đạt rõ dấu hiệu quá tải & tác động', en: 'Expressed stress signs & impact clearly' }, description: { vi: 'Dùng tự nhiên các từ như overwhelmed, burnout, take a toll on.', en: 'Used overwhelmed, burnout, or take a toll on naturally.' }, maxPoints: 5 },
        { id: 'w137-c2', label: { vi: 'Thương lượng thứ tự ưu tiên khéo léo', en: 'Negotiated priorities constructively' }, description: { vi: 'Đề xuất giải pháp cụ thể thay vì chỉ than phiền.', en: 'Proposed a concrete timeline adjustment.' }, maxPoints: 5 },
        { id: 'w137-c3', label: { vi: 'Phát âm & ngữ điệu điềm tĩnh', en: 'Calm tone and clear pronunciation' }, description: { vi: 'Ngắt nghỉ hợp lý, rõ âm cuối các từ khóa.', en: 'Natural pacing and clear final consonants.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_138 = buildWeekLessons({
  weekNumber: 138,
  level: 'Level A2→B1',
  weekTitleVi: 'Giấc ngủ, Dinh dưỡng & Năng lượng',
  weekTitleEn: 'Sleep, Nutrition & Daily Energy',
  days: [
    {
      dayNumber: 1,
      slug: 'sleep-hygiene-and-circadian-rhythm',
      title: { vi: 'Vệ sinh giấc ngủ & Nhịp sinh học', en: 'Sleep Hygiene & Circadian Rhythm' },
      subtitle: { vi: 'sleep deprivation, deep sleep, wind down, groggy, insomniac', en: 'Talk about sleep quality and morning energy' },
      goal: {
        vi: 'Mô tả chính xác chất lượng giấc ngủ, nguyên nhân ngủ không sâu và thói quen trước giờ đi ngủ.',
        en: 'Describe sleep quality, causes of poor rest, and evening habits at B1 level.',
      },
      intro: {
        vi: 'Không chỉ ngủ đủ 8 tiếng, chất lượng giấc ngủ ("sleep quality") mới quyết định năng lượng cả ngày. Tuần 138 giúp bạn nói trôi chảy về giấc ngủ, ăn uống và năng lượng.',
        en: 'Sleep quality matters just as much as hours in bed. This week covers sleep hygiene, balanced nutrition, and steady daily energy.',
      },
      vocab: [
        { en: 'sleep deprivation', ipa: '/sliːp ˌdep.rəˈveɪ.ʃən/', vi: 'tình trạng thiếu ngủ', example: 'Long-term sleep deprivation weakens your immune system.', exampleVi: 'Thiếu ngủ kéo dài làm suy yếu hệ miễn dịch.' },
        { en: 'groggy', ipa: '/ˈɡrɑː.ɡi/', vi: 'lờ đờ, uể oải khi mới dậy', example: 'I always feel groggy if I hit the snooze button twice.', exampleVi: 'Tôi luôn thấy lờ đờ nếu bấm nút báo lại chuông hai lần.' },
        { en: 'toss and turn', ipa: '/tɔːs ænd tɝːn/', vi: 'trằn trọc, lăn lộn khó ngủ', example: 'I tossed and turned for hours because I drank espresso late.', exampleVi: 'Tôi trằn trọc hàng giờ vì lỡ uống espresso muộn.' },
        { en: 'sleep hygiene', ipa: '/sliːp ˈhaɪ.dʒiːn/', vi: 'thói quen vệ sinh giấc ngủ', example: 'Keeping the bedroom cool and dark is basic sleep hygiene.', exampleVi: 'Giữ phòng ngủ mát và tối là vệ sinh giấc ngủ cơ bản.' },
        { en: 'well-rested', ipa: '/ˌwel ˈres.tɪd/', vi: 'ngủ đủ giấc, tỉnh táo khỏe khoắn', example: 'I feel much more well-rested when I sleep before eleven.', exampleVi: 'Tôi thấy tỉnh táo hơn hẳn khi đi ngủ trước 11 giờ.' },
      ],
      patterns: [
        {
          en: 'Whenever I [stay up past midnight], I wake up feeling [groggy / sluggish] the next day.',
          vi: 'Mỗi khi [thức quá nửa đêm], hôm sau tôi dậy thấy [lờ đờ / uể oải].',
        },
        {
          en: 'Improving my sleep hygiene—especially [dimming the lights]—made a huge difference.',
          vi: 'Cải thiện thói quen ngủ—đặc biệt là [giảm ánh sáng]—tạo ra khác biệt rất lớn.',
        },
      ],
      pronunciation: [
        {
          sound: 'hygiene /ˈhaɪ.dʒiːn/',
          ipa: '/ˈhaɪ.dʒiːn/',
          tip: { vi: 'Đọc là HAI-jin, không đọc theo mặt chữ là hy-gi-en.', en: 'Pronounce as HY-jeen, with a clear /dʒ/.' },
          example: 'sleep hygiene · deprivation · groggy',
        },
        {
          sound: 'deprivation /ˌdep.rəˈveɪ.ʃən/',
          ipa: '/ˌdep.rəˈveɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 VAY: đep-rờ-VÂY-shần.', en: 'Stress VAY: dep-ruh-VAY-shuhn.' },
          example: 'sleep deprivation · toss and turn',
        },
      ],
      audioLines: [
        'For years, I thought sleeping five hours a night was enough to get by.',
        'In reality, sleep deprivation made me groggy every morning and irritable by noon.',
        'I used to toss and turn whenever I checked work messages in bed.',
        'Once I improved my sleep hygiene—no screens an hour before bed—I started waking up well-rested.',
        'Now I protect my bedtime just like an important appointment.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách phát âm "hygiene" và "deprivation".', en: 'Listen to the 5 lines, noting "hygiene" and "deprivation".' },
        { vi: 'Thu âm 2 câu kể về thói quen giúp bạn ngủ ngon hơn.', en: 'Record 2 sentences about what helps you sleep better.' },
      ],
      voicePromptEn: 'Improving my sleep hygiene made a huge difference; now I wake up well-rested instead of feeling groggy.',
      voicePromptVi: 'Cải thiện thói quen ngủ tạo ra khác biệt lớn; giờ tôi thức dậy tỉnh táo thay vì lờ đờ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về dinh dưỡng cân bằng & tránh tụt năng lượng!', en: 'Day 2: Listening to balanced nutrition & avoiding energy crashes!' },
    },
    {
      dayNumber: 2,
      slug: 'balanced-nutrition-and-energy-crashes',
      title: { vi: 'Dinh dưỡng cân bằng & Tránh tụt đường huyết', en: 'Balanced Nutrition & Avoiding Energy Crashes' },
      subtitle: { vi: 'nutrient-dense, energy crash, processed food, portion, hydrated', en: 'Explain how food choices affect afternoon focus' },
      goal: {
        vi: 'Nghe hiểu cách lựa chọn bữa ăn để duy trì năng lượng ổn định cả ngày.',
        en: 'Understand how meal choices impact steady energy and focus.',
      },
      intro: {
        vi: 'Tại sao ăn trưa xong hay buồn ngủ? Tiếng Anh gọi đó là "afternoon slump" hoặc "energy crash". Ngày 2 giúp bạn nói rành mạch về dinh dưỡng.',
        en: 'Why do we get sleepy after lunch? That is an "afternoon slump" or "energy crash." Day 2 gives you sharp nutrition vocabulary.',
      },
      vocab: [
        { en: 'energy crash', ipa: '/ˈen.ɚ.dʒi kræʃ/', vi: 'tụt năng lượng đột ngột', example: 'Sugary snacks give a quick boost followed by an energy crash.', exampleVi: 'Đồ ngọt cho năng lượng nhanh nhưng ngay sau đó bị tụt sức.' },
        { en: 'nutrient-dense', ipa: '/ˈnuː.tri.ənt dens/', vi: 'giàu dinh dưỡng', example: 'I try to pack nutrient-dense lunches with greens and protein.', exampleVi: 'Tôi cố gắng chuẩn bị bữa trưa giàu dinh dưỡng với rau xanh và đạm.' },
        { en: 'processed food', ipa: '/ˈprɑː.sest fuːd/', vi: 'thực phẩm chế biến sẵn', example: 'Cutting down on processed food cleared up my afternoon fatigue.', exampleVi: 'Giảm thực phẩm chế biến sẵn giúp tôi hết mệt buổi chiều.' },
        { en: 'stay hydrated', ipa: '/steɪ ˈhaɪ.dreɪ.tɪd/', vi: 'uống đủ nước', example: 'Sometimes a headache just means you forgot to stay hydrated.', exampleVi: 'Đôi khi đau đầu chỉ vì bạn quên uống đủ nước.' },
      ],
      patterns: [
        {
          en: 'Eating [too many refined carbs] usually triggers an afternoon energy crash.',
          vi: 'Ăn [quá nhiều tinh bột tinh chế] thường gây ra tụt năng lượng buổi chiều.',
        },
        {
          en: 'Swapping [soda] for [herbal tea] helps me stay hydrated without the sugar spike.',
          vi: 'Đổi [nước ngọt] sang [trà thảo mộc] giúp tôi đủ nước mà không bị tăng đường huyết.',
        },
      ],
      pronunciation: [
        {
          sound: 'nutrient-dense /ˈnuː.tri.ənt dens/',
          ipa: '/ˈnuː.tri.ənt dens/',
          tip: { vi: 'Đọc là NU-tri-ầnt, tránh đọc sai thành nu-trai-en.', en: 'Say NOO-tree-uhnt, stressing the first syllable.' },
          example: 'nutrient-dense · hydrated · processed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I always hit a wall around two p.m. and need a second iced coffee.' },
        { speaker: 'B', text: 'What do you usually eat for lunch? A heavy carb meal can cause an energy crash.' },
        { speaker: 'A', text: 'Usually fried rice or noodles, and maybe a sweet milk tea.' },
        { speaker: 'B', text: 'That explains the spike and crash! Try a nutrient-dense bowl with grilled chicken and veggies.' },
        { speaker: 'A', text: 'Good point. I should probably stay hydrated with plain water too.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz kiểm tra.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm 2 câu về món ăn giúp bạn giữ năng lượng tốt nhất.', en: 'Record 2 sentences about meals that keep your energy steady.' },
      ],
      voicePromptEn: 'Swapping processed snacks for nutrient-dense meals helps me avoid that afternoon energy crash.',
      voicePromptVi: 'Thay đồ ăn chế biến sẵn bằng bữa ăn giàu dinh dưỡng giúp tôi tránh tụt năng lượng buổi chiều.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách quản lý caffeine & nhịp nghỉ giữa giờ!', en: 'Day 3: Listening to caffeine timing & micro-breaks!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w138d2-q1',
            question: { vi: 'Người A thường bị tụt năng lượng vào lúc nào?', en: 'When does Speaker A usually hit an energy wall?' },
            options: ['Around 9 a.m.', 'Around 2 p.m.', 'Around 8 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I always hit a wall around two p.m."', en: 'Around 2 p.m.' },
          },
          {
            id: 'w138d2-q2',
            question: { vi: 'Người B gợi ý đổi bữa trưa sang món gì?', en: 'What does Speaker B suggest for lunch?' },
            options: ['A nutrient-dense bowl with grilled chicken and veggies', 'Two iced coffees', 'Only fruit juice'],
            correctIndex: 0,
            explanation: { vi: 'Người B gợi ý bát ăn giàu dinh dưỡng với gà nướng và rau củ.', en: 'A nutrient-dense bowl with grilled chicken and veggies.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'caffeine-timing-and-micro-breaks',
      title: { vi: 'Thời điểm uống Caffeine & Nghỉ ngắn phục hồi', en: 'Caffeine Timing & Power Micro-Breaks' },
      subtitle: { vi: 'caffeine cutoff, afternoon slump, brisk walk, sluggish', en: 'Optimize focus without relying on endless coffee' },
      goal: {
        vi: 'Nghe hiểu cách điều chỉnh giờ uống cà phê và tận dụng quãng nghỉ ngắn 10 phút.',
        en: 'Discuss smart caffeine habits and short restorative breaks during the workday.',
      },
      intro: {
        vi: 'Uống cà phê lúc 4 giờ chiều có thể phá hỏng giấc ngủ đêm đó dù bạn vẫn ngủ được. Ngày 3 bàn về "caffeine cutoff" và cách nạp năng lượng tự nhiên.',
        en: 'Afternoon coffee can quietly ruin deep sleep hours later. Day 3 explores caffeine cutoffs and natural energy boosters.',
      },
      vocab: [
        { en: 'caffeine cutoff', ipa: '/kæˈfiːn ˈkʌt.ɔːf/', vi: 'giờ ngưng uống caffeine trong ngày', example: 'My caffeine cutoff is two p.m. so I can sleep soundly.', exampleVi: 'Giờ ngưng uống cà phê của tôi là 2 giờ chiều để ngủ ngon.' },
        { en: 'sluggish', ipa: '/ˈslʌɡ.ɪʃ/', vi: 'chậm chạp, trì trệ, thiếu sức sống', example: 'Sitting all morning makes my brain feel sluggish.', exampleVi: 'Ngồi lì cả sáng khiến đầu óc tôi trì trệ.' },
        { en: 'power nap', ipa: '/ˈpaʊ.ɚ næp/', vi: 'giấc ngủ trưa ngắn (15–20 phút)', example: 'A twenty-minute power nap refreshes me without grogginess.', exampleVi: 'Ngủ trưa ngắn 20 phút giúp tôi tỉnh táo mà không bị lờ đờ.' },
        { en: 'boost circulation', ipa: '/buːst ˌsɝː.kjəˈleɪ.ʃən/', vi: 'tăng tuần hoàn máu', example: 'A quick stretch boosts circulation and wakes you up.', exampleVi: 'Vươn vai nhanh giúp tăng tuần hoàn máu và tỉnh táo hơn.' },
      ],
      patterns: [
        {
          en: 'Setting a [two p.m. caffeine cutoff] helped me fall asleep much faster.',
          vi: 'Đặt [giờ ngưng caffeine lúc 2 giờ chiều] giúp tôi vào giấc nhanh hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'caffeine /kæˈfiːn/',
          ipa: '/kæˈfiːn/',
          tip: { vi: 'Nhấn âm 2 FEEN: kè-FEEN, không nhấn âm 1.', en: 'Stress FEEN: ka-FEEN.' },
          example: 'caffeine · sluggish · circulation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you tried setting a caffeine cutoff? I stopped drinking coffee after two p.m.' },
        { speaker: 'B', text: 'I tried once, but I felt super sluggish at three o’clock.' },
        { speaker: 'A', text: 'Instead of coffee, try a fifteen-minute power nap or stretch to boost circulation.' },
        { speaker: 'B', text: 'A short nap actually sounds great—as long as I do not oversleep!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về thói quen uống cà phê hoặc nghỉ trưa của bạn.', en: 'Record 2 sentences about your coffee or nap habits.' },
      ],
      voicePromptEn: 'My caffeine cutoff is two p.m., and if I feel sluggish later, I take a fifteen-minute power nap.',
      voicePromptVi: 'Giờ ngưng caffeine của tôi là 2 giờ chiều, nếu sau đó thấy uể oải thì tôi chợp mắt 15 phút.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe chia sẻ về việc theo dõi năng lượng & bữa sáng giàu đạm!', en: 'Day 4: Listening to protein-rich breakfasts & tracking energy!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w138d3-q1',
            question: { vi: 'Người A ngưng uống cà phê sau mấy giờ?', en: 'When is Speaker A’s caffeine cutoff?' },
            options: ['12 p.m.', '2 p.m.', '5 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I stopped drinking coffee after two p.m."', en: 'After 2 p.m.' },
          },
          {
            id: 'w138d3-q2',
            question: { vi: 'Người A gợi ý làm gì thay cho cà phê lúc 3 giờ chiều?', en: 'What does Speaker A suggest instead of coffee at 3 p.m.?' },
            options: ['A 15-minute power nap or stretching', 'Eating chocolate', 'Going home early'],
            correctIndex: 0,
            explanation: { vi: 'Người A gợi ý ngủ ngắn 15 phút hoặc vươn vai.', en: 'A 15-minute power nap or stretching.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'morning-fuel-and-steady-stamina',
      title: { vi: 'Nhiên liệu buổi sáng & Sức bền cả ngày', en: 'Morning Fuel & Steady Stamina' },
      subtitle: { vi: 'steady energy, protein-rich, skip breakfast, stamina', en: 'Compare breakfast habits and daily stamina' },
      goal: {
        vi: 'Nghe hiểu cách so sánh thói quen ăn sáng và tác động đến sức bền làm việc.',
        en: 'Understand comparisons between breakfast choices and all-day stamina.',
      },
      intro: {
        vi: 'Bỏ bữa sáng hay chỉ uống cà phê đá lúc bụng đói khiến năng lượng dao động rất mạnh. Ngày 4 giúp bạn nói về chế độ ăn sáng khoa học.',
        en: 'Skipping breakfast or running on black coffee alone spikes stress hormones. Day 4 covers sustainable morning fuel.',
      },
      vocab: [
        { en: 'steady energy', ipa: '/ˈsted.i ˈen.ɚ.dʒi/', vi: 'năng lượng ổn định', example: 'Eggs and oats give me steady energy until lunchtime.', exampleVi: 'Trứng và yến mạch giúp tôi có năng lượng ổn định tới trưa.' },
        { en: 'protein-rich', ipa: '/ˈproʊ.tiːn rɪtʃ/', vi: 'giàu chất đạm', example: 'A protein-rich breakfast keeps cravings away.', exampleVi: 'Bữa sáng giàu đạm giúp hạn chế cảm giác thèm ăn vặt.' },
        { en: 'run on empty', ipa: '/rʌn ɑːn ˈemp.ti/', vi: 'làm việc khi bụng đói / cạn pin', example: 'I used to run on empty until noon and then overeat.', exampleVi: 'Trước đây tôi hay nhịn đói tới trưa rồi ăn quá nhiều.' },
      ],
      patterns: [
        {
          en: 'Rather than [running on empty], I now [eat a protein-rich breakfast] for [steady energy].',
          vi: 'Thay vì [nhịn đói làm việc], giờ tôi [ăn sáng giàu đạm] để có [năng lượng ổn định].',
        },
      ],
      pronunciation: [
        {
          sound: 'protein /ˈproʊ.tiːn/',
          ipa: '/ˈproʊ.tiːn/',
          tip: { vi: 'Đọc 2 âm tiết PRO-teen, âm /oʊ/ tròn môi.', en: 'Two syllables: PRO-teen.' },
          example: 'protein-rich · steady · stamina',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You seem to have steady energy all morning. What do you have for breakfast?' },
        { speaker: 'B', text: 'I used to run on empty with just iced coffee, and I always crashed by eleven.' },
        { speaker: 'A', text: 'Same here! What changed?' },
        { speaker: 'B', text: 'Now I have something protein-rich, like Greek yogurt with nuts or two boiled eggs.' },
        { speaker: 'A', text: 'Simple, fast, and it probably keeps you full until lunch.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu so sánh bữa sáng trước đây và hiện tại của bạn.', en: 'Record 2 sentences comparing your old and current breakfast.' },
      ],
      voicePromptEn: 'Rather than running on empty with just coffee, I eat a protein-rich breakfast for steady energy.',
      voicePromptVi: 'Thay vì nhịn đói chỉ uống cà phê, tôi ăn sáng giàu đạm để có năng lượng ổn định.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về thói quen ngủ & ăn uống của bạn!', en: 'Day 5: 90-second monologue on sleep & nutrition!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w138d4-q1',
            question: { vi: 'Trước đây người B thường làm gì vào buổi sáng?', en: 'What did Speaker B used to do in the morning?' },
            options: ['Cook a huge meal', 'Run on empty with just iced coffee', 'Go for a 5k run'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I used to run on empty with just iced coffee."', en: 'Ran on empty with just iced coffee.' },
          },
          {
            id: 'w138d4-q2',
            question: { vi: 'Bây giờ người B ăn gì để có năng lượng ổn định?', en: 'What does Speaker B eat now for steady energy?' },
            options: ['Pastries and juice', 'Greek yogurt with nuts or boiled eggs', 'Instant noodles'],
            correctIndex: 1,
            explanation: { vi: 'Sữa chua Hy Lạp với hạt hoặc hai quả trứng luộc.', en: 'Greek yogurt with nuts or two boiled eggs.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'energy-audit-monologue',
      title: { vi: 'Bài nói 90 giây: Kiểm toán Năng lượng mỗi ngày', en: '90-Second Talk: My Daily Energy Audit' },
      subtitle: { vi: 'Kết nối giấc ngủ – ăn uống – caffeine thành một kế hoạch', en: 'Connect sleep, nutrition, and caffeine habits' },
      goal: {
        vi: 'Trình bày mạch lạc thói quen ngủ, ăn uống và cách giữ năng lượng ổn định suốt ngày dài.',
        en: 'Present a cohesive 90-second talk on your sleep, nutrition, and daily energy habits.',
      },
      intro: {
        vi: 'Tổng hợp toàn bộ từ vựng Tuần 138 thành một bài chia sẻ ngắn gọn về bí quyết giữ phong độ năng lượng.',
        en: 'Bring together Week 138 vocabulary into a clear personal energy routine talk.',
      },
      vocab: [
        { en: 'energy audit', ipa: '/ˈen.ɚ.dʒi ˈɔː.dɪt/', vi: 'đánh giá lại mức năng lượng', example: 'Doing a quick energy audit showed me why I felt tired.', exampleVi: 'Việc tự kiểm tra lại năng lượng cho tôi thấy vì sao mình hay mệt.' },
      ],
      patterns: [
        {
          en: 'To keep my energy steady, I focus on three things: [sleep hygiene], [protein-rich meals], and [a caffeine cutoff].',
          vi: 'Để giữ năng lượng ổn định, tôi tập trung vào ba điều: [vệ sinh giấc ngủ], [bữa ăn giàu đạm] và [giờ ngưng caffeine].',
        },
      ],
      pronunciation: [
        {
          sound: 'audit /ˈɔː.dɪt/',
          ipa: '/ˈɔː.dɪt/',
          tip: { vi: 'Đọc là Ó-địt, nhấn âm đầu.', en: 'Stress the first syllable: AW-dit.' },
          example: 'energy audit · sleep hygiene · nutrient-dense',
        },
      ],
      audioLines: [
        'To keep my energy steady all day, I focus on three simple habits.',
        'First, I protect my sleep hygiene by turning off screens thirty minutes before bed so I wake up well-rested.',
        'Second, I eat a protein-rich breakfast and nutrient-dense lunches to avoid any afternoon energy crash.',
        'Finally, I set a two p.m. caffeine cutoff and stay hydrated with plenty of water.',
        'These small changes completely eliminated my afternoon sluggishness.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách liệt kê "First... Second... Finally...".', en: 'Listen and note the First / Second / Finally structure.' },
        { vi: 'Thu âm bài nói 60–90 giây về 3 thói quen giúp bạn khỏe khoắn hơn.', en: 'Record your 60–90 second talk on 3 habits for better energy.' },
      ],
      voicePromptEn: 'To keep my energy steady, I protect my sleep hygiene, eat nutrient-dense meals, and set a two p.m. caffeine cutoff.',
      voicePromptVi: 'Để giữ năng lượng ổn định, tôi giữ vệ sinh giấc ngủ, ăn bữa giàu dinh dưỡng và ngưng caffeine lúc 2 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Giấc ngủ & Dinh dưỡng!', en: 'Day 6: Speed Drill on Sleep & Nutrition!' },
    },
    {
      dayNumber: 6,
      slug: 'week138-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giấc ngủ, Ăn uống & Năng lượng', en: 'Speed Drill: Sleep & Daily Energy' },
      subtitle: { vi: 'Trả lời tự tin trong 5–6 giây', en: 'Respond confidently in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi thảo luận về giấc ngủ, đồ ăn vặt, caffeine và năng lượng buổi chiều.',
        en: 'Respond swiftly to questions about sleep quality, diet, and afternoon focus.',
      },
      intro: {
        vi: 'Trả lời thẳng vào vấn đề, lồng ghép từ vựng B1 vừa học trong Tuần 138.',
        en: 'Answer directly using the B1 phrases from Week 138.',
      },
      vocab: [
        { en: 'sleep soundly', ipa: '/sliːp ˈsaʊnd.li/', vi: 'ngủ ngon, ngủ say', example: 'I sleep soundly when the room is cool.', exampleVi: 'Tôi ngủ say khi phòng mát mẻ.' },
      ],
      patterns: [
        {
          en: 'I avoid [X] because it causes [Y]; instead, I [Z].',
          vi: 'Tôi tránh [X] vì nó gây ra [Y]; thay vào đó tôi [Z].',
        },
      ],
      pronunciation: [
        {
          sound: 'soundly · sluggish',
          ipa: '/ˈsaʊnd.li · ˈslʌɡ.ɪʃ/',
          tip: { vi: 'Giữ rõ âm /s/ đầu và âm /ʃ/ cuối ở "sluggish".', en: 'Keep initial /s/ and final /ʃ/ distinct in "sluggish".' },
          example: 'sleep soundly · sluggish · groggy',
        },
      ],
      audioLines: [
        'Why do you avoid sugary snacks at 3 p.m.? Because they always trigger an energy crash!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'I avoid sugary snacks in the afternoon because they trigger an energy crash later.',
      voicePromptVi: 'Tôi tránh đồ ăn vặt nhiều đường vào buổi chiều vì chúng gây tụt năng lượng sau đó.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tư vấn thói quen ngủ & ăn uống cùng huấn luyện viên sức khỏe!', en: 'Day 7: Role-play with a wellness coach!' },
      speedDrill: [
        {
          id: 'w138-sd1',
          questionEn: 'How do you feel when you stay up too late?',
          questionVi: 'Bạn thấy thế nào khi thức quá khuya?',
          responseSeconds: 5,
          modelAnswerEn: 'I feel groggy and sluggish all morning, and my focus drops.',
          hintVi: 'Dùng "groggy" hoặc "sluggish".',
        },
        {
          id: 'w138-sd2',
          questionEn: 'What is one sleep hygiene habit you practice?',
          questionVi: 'Một thói quen vệ sinh giấc ngủ bạn hay áp dụng là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I put my phone away thirty minutes before bed and keep my room dark.',
          hintVi: 'Nêu 1 thói quen trước khi ngủ.',
        },
        {
          id: 'w138-sd3',
          questionEn: 'Why do people experience an energy crash after lunch?',
          questionVi: 'Tại sao mọi người hay bị tụt năng lượng sau bữa trưa?',
          responseSeconds: 6,
          modelAnswerEn: 'Often because they eat heavy processed food or too many refined carbs.',
          hintVi: 'Dùng "processed food" hoặc "heavy carbs".',
        },
        {
          id: 'w138-sd4',
          questionEn: 'Do you have a caffeine cutoff time?',
          questionVi: 'Bạn có đặt giờ ngưng uống cà phê trong ngày không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, my caffeine cutoff is two p.m. so I can sleep soundly at night.',
          hintVi: 'Dùng "caffeine cutoff" và "sleep soundly".',
        },
        {
          id: 'w138-sd5',
          questionEn: 'What gives you steady energy in the morning?',
          questionVi: 'Món gì giúp bạn có năng lượng ổn định vào buổi sáng?',
          responseSeconds: 5,
          modelAnswerEn: 'A protein-rich breakfast like eggs and oats keeps me energized until lunch.',
          hintVi: 'Dùng "protein-rich breakfast" hoặc "steady energy".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week138-roleplay',
      title: { vi: 'Nhập vai: Tư vấn Năng lượng cùng Huấn luyện viên', en: 'Role-Play: Wellness Coach Consultation' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng coach Leo', en: '8-turn wellness check-in with Coach Leo' },
      goal: {
        vi: 'Mô tả thói quen ngủ, ăn uống hiện tại và cùng huấn luyện viên xây dựng kế hoạch điều chỉnh thực tế.',
        en: 'Describe current sleep and eating patterns and build a practical energy plan with Coach Leo.',
      },
      intro: {
        vi: 'Bạn có buổi tư vấn 15 phút với huấn luyện viên sức khỏe Leo vì dạo này hay uể oải buổi chiều. Hãy trao đổi cởi mở nhé!',
        en: 'You are meeting Wellness Coach Leo because you have been feeling drained in the afternoons. Discuss your habits openly.',
      },
      vocab: [
        { en: 'experiment with', ipa: '/ɪkˈsper.ə.mənt wɪð/', vi: 'thử nghiệm với', example: 'I am willing to experiment with an earlier bedtime.', exampleVi: 'Tôi sẵn sàng thử nghiệm đi ngủ sớm hơn.' },
      ],
      patterns: [
        {
          en: 'I think my biggest issue is [X], so I am willing to experiment with [Y].',
          vi: 'Tôi nghĩ vấn đề lớn nhất của mình là [X], nên tôi sẵn sàng thử [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'experiment /ɪkˈsper.ə.mənt/',
          ipa: '/ɪkˈsper.ə.mənt/',
          tip: { vi: 'Nhấn âm 2 SPER: ịch-SPER-ờ-mầnt.', en: 'Stress SPER: ik-SPER-uh-muhnt.' },
          example: 'experiment · hydration · nutrition',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! You mentioned feeling sluggish every afternoon. Tell me about your sleep first.' },
        { speaker: 'B', text: 'I usually sleep around midnight, and I often wake up feeling groggy.' },
        { speaker: 'A', text: 'What about coffee and lunch?' },
        { speaker: 'B', text: 'I drink iced coffee at three p.m. to push through, which probably ruins my sleep.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại 8 lượt với Coach Leo và tự chấm điểm.', en: 'Complete the 8-turn role-play with Coach Leo and self-rate.' },
      ],
      voicePromptEn: 'I think my biggest issue is drinking coffee too late, so I am willing to experiment with a two p.m. caffeine cutoff.',
      voicePromptVi: 'Tôi nghĩ vấn đề lớn nhất là uống cà phê quá muộn, nên tôi sẵn sàng thử ngưng caffeine lúc 2 giờ chiều.',
      nextDayTeaser: { vi: 'Tuần 139: Xây dựng Thói quen tốt & Kỷ luật bản thân!', en: 'Week 139: Building Habits & Self-Discipline!' },
      rolePlay: {
        scenario: { vi: 'Buổi tư vấn ngắn với huấn luyện viên sức khỏe Leo về giấc ngủ và năng lượng.', en: 'Consultation with Wellness Coach Leo about sleep, diet, and afternoon fatigue.' },
        partnerName: 'Leo',
        learnerRole: 'Chính bạn (Client)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for coming in. You mentioned your afternoon energy has been low lately. How are you sleeping?', vi: 'Chào bạn! Bạn có chia sẻ là dạo này buổi chiều hay tụt năng lượng. Giấc ngủ của bạn thế nào?' },
          { speaker: 'learner', en: 'Honestly, I often toss and turn until midnight and wake up feeling groggy.', vi: 'Thật lòng thì tôi hay trằn trọc tới nửa đêm và sáng dậy thấy rất lờ đờ.', hint: { vi: 'Dùng "toss and turn" và "groggy".', en: 'Use "toss and turn" and "groggy".' } },
          { speaker: 'partner', en: 'Got it. Do you drink coffee or tea in the afternoon to stay awake?', vi: 'Tôi hiểu rồi. Buổi chiều bạn có uống cà phê hay trà để tỉnh táo không?' },
          { speaker: 'learner', en: 'Yes, I usually have an iced coffee at three p.m. after a heavy lunch because I hit an energy crash.', vi: 'Có, tôi hay uống cà phê đá lúc 3 giờ chiều sau bữa trưa no vì bị tụt năng lượng.', hint: { vi: 'Dùng "energy crash".', en: 'Mention "energy crash".' } },
          { speaker: 'partner', en: 'That is a classic cycle! Late caffeine hurts deep sleep, and heavy carbs cause the crash. What one change feels doable this week?', vi: 'Vòng lặp kinh điển đấy! Caffeine muộn hại giấc ngủ sâu, còn tinh bột nặng gây tụt sức. Tuần này bạn thấy thay đổi nào khả thi?' },
          { speaker: 'learner', en: 'I can set a two p.m. caffeine cutoff and switch to a nutrient-dense lunch with more protein and greens.', vi: 'Tôi có thể đặt giờ ngưng caffeine lúc 2 giờ chiều và chuyển sang bữa trưa giàu dinh dưỡng hơn với đạm và rau xanh.', hint: { vi: 'Dùng "caffeine cutoff" và "nutrient-dense".', en: 'Use "caffeine cutoff" and "nutrient-dense".' } },
          { speaker: 'partner', en: 'Love that plan. What about your bedtime routine?', vi: 'Kế hoạch hay đấy. Còn thói quen trước giờ ngủ thì sao?' },
          { speaker: 'learner', en: 'I will practice better sleep hygiene by unplugging from my phone thirty minutes before bed.', vi: 'Tôi sẽ vệ sinh giấc ngủ tốt hơn bằng cách rời điện thoại 30 phút trước khi ngủ.', hint: { vi: 'Dùng "sleep hygiene".', en: 'Use "sleep hygiene".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w138-c1', label: { vi: 'Mô tả đúng vấn đề giấc ngủ & tụt năng lượng', en: 'Described sleep and energy issues accurately' }, description: { vi: 'Dùng tự nhiên toss and turn, groggy, energy crash.', en: 'Used toss and turn, groggy, and energy crash.' }, maxPoints: 5 },
        { id: 'w138-c2', label: { vi: 'Đề xuất giải pháp khả thi cho bản thân', en: 'Proposed realistic habit adjustments' }, description: { vi: 'Nêu rõ caffeine cutoff, nutrient-dense lunch, sleep hygiene.', en: 'Specified caffeine cutoff, nutrition, and sleep hygiene.' }, maxPoints: 5 },
        { id: 'w138-c3', label: { vi: 'Phát âm chuẩn từ vựng chủ đề sức khỏe', en: 'Clear health vocabulary pronunciation' }, description: { vi: 'Đọc đúng trọng âm hygiene, nutrient-dense, caffeine.', en: 'Accurate stress on hygiene, nutrient-dense, and caffeine.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_139 = buildWeekLessons({
  weekNumber: 139,
  level: 'Level A2→B1',
  weekTitleVi: 'Thói quen tốt & Kỷ luật bản thân',
  weekTitleEn: 'Building Habits & Self-Discipline',
  days: [
    {
      dayNumber: 1,
      slug: 'atomic-habits-and-cues',
      title: { vi: 'Cơ chế Thói quen: Tín hiệu & Phần thưởng', en: 'How Habits Work: Cues, Routines & Rewards' },
      subtitle: { vi: 'trigger, willpower, stick to, habit loop, friction', en: 'Explain why habits stick or fail' },
      goal: {
        vi: 'Nói về cơ chế hình thành thói quen và lý do chỉ dựa vào ý chí thường không bền.',
        en: 'Explain how habits form and why systems beat pure willpower.',
      },
      intro: {
        vi: 'Tuần 139 đi sâu vào chủ đề phát triển bản thân: cách xây thói quen mới, bỏ thói quen xấu và giữ kỷ luật mà không cần gồng ép.',
        en: 'Week 139 explores habit science: building good routines, breaking bad loops, and staying consistent without relying only on willpower.',
      },
      vocab: [
        { en: 'willpower', ipa: '/ˈwɪl.paʊ.ɚ/', vi: 'ý chí, sự quyết tâm', example: 'Willpower alone runs out when you are tired.', exampleVi: 'Chỉ dựa vào ý chí sẽ cạn kiệt khi bạn mệt mỏi.' },
        { en: 'stick to', ipa: '/stɪk tuː/', vi: 'kiên trì bám sát, duy trì', example: 'It is easier to stick to a habit when it takes five minutes.', exampleVi: 'Dễ duy trì thói quen hơn khi nó chỉ mất 5 phút.' },
        { en: 'trigger', ipa: '/ˈtrɪɡ.ɚ/', vi: 'tác nhân kích hoạt (thói quen)', example: 'Boredom is my biggest trigger for mindless snacking.', exampleVi: 'Sự buồn chán là tác nhân lớn nhất khiến tôi ăn vặt vô thức.' },
        { en: 'reduce friction', ipa: '/rɪˈduːs ˈfrɪk.ʃən/', vi: 'giảm rào cản thực hiện', example: 'Laying out your running shoes reduces friction in the morning.', exampleVi: 'Chuẩn bị sẵn giày chạy giúp giảm rào cản vào buổi sáng.' },
      ],
      patterns: [
        {
          en: 'Instead of relying on willpower, I try to reduce friction by [preparing everything the night before].',
          vi: 'Thay vì chỉ dựa vào ý chí, tôi cố gắng giảm rào cản bằng cách [chuẩn bị mọi thứ từ tối hôm trước].',
        },
        {
          en: 'My biggest trigger for [procrastination] is [checking my phone first thing].',
          vi: 'Tác nhân lớn nhất khiến tôi [trì hoãn] là [xem điện thoại ngay khi mở mắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'friction /ˈfrɪk.ʃən/',
          ipa: '/ˈfrɪk.ʃən/',
          tip: { vi: 'Đọc là FRIK-shần, rõ cụm /fr/ đầu.', en: 'Say FRIK-shuhn with a crisp /fr/ start.' },
          example: 'friction · trigger · willpower',
        },
      ],
      audioLines: [
        'For a long time, I blamed my lack of willpower whenever I quit a new habit.',
        'Then I learned that habits are driven by triggers and environment, not just motivation.',
        'To stick to morning workouts, I reduced friction by putting my gym clothes right next to the bed.',
        'At the same time, I hid my phone charger in another room to remove distractions.',
        'Making good choices effortless is the real secret to self-discipline.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cụm "reduce friction" và "stick to".', en: 'Listen to all 5 lines, noting "reduce friction" and "stick to".' },
        { vi: 'Thu âm 2 câu về cách bạn giảm rào cản cho một thói quen tốt.', en: 'Record 2 sentences on how you reduce friction for a good habit.' },
      ],
      voicePromptEn: 'Instead of relying on willpower, I reduce friction by preparing my running shoes the night before.',
      voicePromptVi: 'Thay vì chỉ dựa vào ý chí, tôi giảm rào cản bằng cách chuẩn bị sẵn giày chạy từ tối hôm trước.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về kỹ thuật "Habit Stacking" (ghép thói quen)!', en: 'Day 2: Listening to Habit Stacking!' },
    },
    {
      dayNumber: 2,
      slug: 'habit-stacking-in-practice',
      title: { vi: 'Ghép thói quen (Habit Stacking) trong đời sống', en: 'Habit Stacking in Daily Life' },
      subtitle: { vi: 'stack, anchor, cue, stay on track, tiny steps', en: 'Attach new habits onto existing routines' },
      goal: {
        vi: 'Nghe hiểu cách gắn một thói quen mới vào ngay sau một thói quen đã có sẵn.',
        en: 'Understand how to anchor a new habit onto an existing daily routine.',
      },
      intro: {
        vi: 'Thay vì cố nhớ tập thêm thói quen mới, hãy gắn nó vào việc bạn vốn làm mỗi ngày—ví dụ: "Sau khi pha cà phê, tôi đọc 2 trang sách."',
        en: 'Instead of trying to remember a brand-new habit from scratch, attach it to something you already do every single day.',
      },
      vocab: [
        { en: 'anchor', ipa: '/ˈæŋ.kɚ/', vi: 'điểm neo (thói quen nền tảng)', example: 'My morning coffee is the anchor for my journaling habit.', exampleVi: 'Ly cà phê sáng là điểm neo cho thói quen viết nhật ký.' },
        { en: 'stay on track', ipa: '/steɪ ɑːn træk/', vi: 'giữ đúng nhịp, không bỏ dở', example: 'A simple checklist helps me stay on track.', exampleVi: 'Một danh sách ngắn giúp tôi giữ đúng nhịp.' },
        { en: 'momentum', ipa: '/moʊˈmen.təm/', vi: 'đà tiến triển', example: 'Doing ten minutes a day builds real momentum.', exampleVi: 'Làm 10 phút mỗi ngày tạo ra đà tiến triển thật sự.' },
      ],
      patterns: [
        {
          en: 'Right after I [brew my morning coffee], I will [review my top three priorities].',
          vi: 'Ngay sau khi tôi [pha cà phê sáng], tôi sẽ [xem lại ba việc ưu tiên nhất].',
        },
      ],
      pronunciation: [
        {
          sound: 'anchor /ˈæŋ.kɚ/',
          ipa: '/ˈæŋ.kɚ/',
          tip: { vi: 'Âm "ch" đọc là /k/, không đọc là /tʃ/: ENG-kờ.', en: 'The "ch" sounds like /k/: ANG-kuhr.' },
          example: 'anchor · momentum · stay on track',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did you manage to read twenty minutes every single day this year?' },
        { speaker: 'B', text: 'I used habit stacking. My anchor is brushing my teeth at night.' },
        { speaker: 'A', text: 'What does that mean?' },
        { speaker: 'B', text: 'Right after I brush my teeth, I pick up my book instead of my phone. It builds momentum.' },
        { speaker: 'A', text: 'Smart! I should stack ten minutes of stretching right after making coffee.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm công thức ghép thói quen của riêng bạn.', en: 'Record your own habit-stacking formula.' },
      ],
      voicePromptEn: 'Right after I make my morning coffee, I will spend ten minutes reviewing English vocabulary.',
      voicePromptVi: 'Ngay sau khi pha cà phê sáng, tôi sẽ dành 10 phút ôn từ vựng tiếng Anh.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách vượt qua sự trì hoãn (Procrastination)!', en: 'Day 3: Listening to beating procrastination!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w139d2-q1',
            question: { vi: 'Điểm neo (anchor) của người B cho việc đọc sách là gì?', en: 'What is Speaker B’s anchor for reading?' },
            options: ['Making morning coffee', 'Brushing teeth at night', 'Commuting to work'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "My anchor is brushing my teeth at night."', en: 'Brushing teeth at night.' },
          },
          {
            id: 'w139d2-q2',
            question: { vi: 'Người A muốn ghép thói quen gì sau khi pha cà phê?', en: 'What habit does Speaker A want to stack after making coffee?' },
            options: ['Ten minutes of stretching', 'Checking social media', 'Reading the news'],
            correctIndex: 0,
            explanation: { vi: 'Người A muốn giãn cơ 10 phút ngay sau khi pha cà phê.', en: 'Ten minutes of stretching.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'beating-procrastination',
      title: { vi: 'Vượt qua sự trì hoãn & Bắt đầu 5 phút', en: 'Beating Procrastination & The 5-Minute Rule' },
      subtitle: { vi: 'procrastinate, put off, break down, perfectionism, dive in', en: 'Start big tasks without waiting for motivation' },
      goal: {
        vi: 'Nghe hiểu nguyên nhân tâm lý gây trì hoãn và cách áp dụng quy tắc 5 phút.',
        en: 'Understand why we procrastinate and how the 5-minute rule helps us start.',
      },
      intro: {
        vi: 'Thường chúng ta trì hoãn không phải vì lười, mà vì sợ làm chưa hoàn hảo ("perfectionism") hoặc thấy việc quá lớn. Hãy học cách nói về điều này.',
        en: 'Procrastination is rarely laziness—it is often perfectionism or overwhelm. Day 3 teaches you how to talk about starting small.',
      },
      vocab: [
        { en: 'procrastinate', ipa: '/proʊˈkræs.tə.neɪt/', vi: 'trì hoãn, lần lữa', example: 'I tend to procrastinate when a task feels too vague.', exampleVi: 'Tôi hay trì hoãn khi một đầu việc có vẻ quá mơ hồ.' },
        { en: 'put off', ipa: '/pʊt ɔːf/', vi: 'dời lại, trì hoãn (cụm động từ)', example: 'Stop putting off that dental appointment.', exampleVi: 'Đừng dời lịch khám răng đó nữa.' },
        { en: 'perfectionism', ipa: '/pɚˈfek.ʃən.ɪ.zəm/', vi: 'chủ nghĩa cầu toàn', example: 'Perfectionism stops many people from even starting.', exampleVi: 'Sự cầu toàn ngăn nhiều người thậm chí chẳng dám bắt đầu.' },
        { en: 'break down', ipa: '/breɪk daʊn/', vi: 'chia nhỏ ra', example: 'Break down the report into three tiny steps.', exampleVi: 'Hãy chia nhỏ bản báo cáo thành ba bước tí hon.' },
      ],
      patterns: [
        {
          en: 'Whenever I catch myself procrastinating, I [use the five-minute rule] and just [start].',
          vi: 'Mỗi khi thấy mình đang trì hoãn, tôi [dùng quy tắc 5 phút] và cứ [bắt đầu] đã.',
        },
      ],
      pronunciation: [
        {
          sound: 'procrastinate /proʊˈkræs.tə.neɪt/',
          ipa: '/proʊˈkræs.tə.neɪt/',
          tip: { vi: 'Nhấn âm 2 CRAS: prờ-KRÁS-tờ-nêit.', en: 'Stress CRAS: proh-KRAS-tuh-nayt.' },
          example: 'procrastinate · perfectionism · put off',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I keep putting off my presentation slides. I just cannot find the motivation.' },
        { speaker: 'B', text: 'Wait—are you lazy, or is perfectionism making the task feel too huge?' },
        { speaker: 'A', text: 'Probably perfectionism. I want the first draft to look amazing.' },
        { speaker: 'B', text: 'Break it down and try the five-minute rule: just write three messy bullet points.' },
        { speaker: 'A', text: 'Okay, five minutes sounds painless. Once I start, I usually keep going.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về cách bạn vượt qua sự trì hoãn.', en: 'Record 2 sentences about how you beat procrastination.' },
      ],
      voicePromptEn: 'Whenever I catch myself procrastinating, I break the task down and work on it for just five minutes.',
      voicePromptVi: 'Mỗi khi thấy mình trì hoãn, tôi chia nhỏ việc ra và chỉ làm thử trong 5 phút.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách quay lại guồng khi lỡ bỏ lỡ một ngày!', en: 'Day 4: Listening to bouncing back after a slip-up!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w139d3-q1',
            question: { vi: 'Lý do thật sự khiến người A trì hoãn làm slide là gì?', en: 'Why is Speaker A putting off the slides?' },
            options: ['Perfectionism about the first draft', 'Broken computer', 'Waiting for data from a client'],
            correctIndex: 0,
            explanation: { vi: 'Người A thừa nhận muốn bản nháp đầu tiên phải thật hoàn hảo.', en: 'Perfectionism about the first draft.' },
          },
          {
            id: 'w139d3-q2',
            question: { vi: 'Người B khuyên làm gì trong 5 phút đầu?', en: 'What does Speaker B suggest doing for five minutes?' },
            options: ['Writing three messy bullet points', 'Watching a motivational video', 'Asking for an extension'],
            correctIndex: 0,
            explanation: { vi: 'Chỉ cần viết 3 gạch đầu dòng nháp trong 5 phút.', en: 'Write three messy bullet points.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'bouncing-back-and-consistency',
      title: { vi: 'Quay lại guồng quay & Không bỏ cuộc', en: 'Bouncing Back After Slip-Ups' },
      subtitle: { vi: 'all-or-nothing, bounce back, slip up, consistency', en: 'Avoid the all-or-nothing mindset' },
      goal: {
        vi: 'Nghe hiểu tư duy linh hoạt khi lỡ đứt chuỗi thói quen ("never miss twice").',
        en: 'Discuss flexible consistency and recovering quickly after missing a day.',
      },
      intro: {
        vi: 'Nhiều người bỏ hẳn tập gym chỉ vì lỡ nghỉ 2 buổi—đó là bẫy "all-or-nothing" (được ăn cả, ngã về không). Ngày 4 giúp bạn nói về sự bền bỉ thông minh.',
        en: 'Many people quit completely after missing two days—the "all-or-nothing" trap. Day 4 focuses on smart consistency.',
      },
      vocab: [
        { en: 'all-or-nothing', ipa: '/ˌɔːl ɔːr ˈnʌθ.ɪŋ/', vi: 'được ăn cả ngã về không (tư duy cực đoan)', example: 'An all-or-nothing mindset makes it hard to sustain habits.', exampleVi: 'Tư duy cực đoan khiến bạn khó duy trì thói quen lâu dài.' },
        { en: 'slip up', ipa: '/slɪp ʌp/', vi: 'lỡ sai sót, lỡ đứt nhịp', example: 'Everyone slips up occasionally; what matters is the next day.', exampleVi: 'Ai cũng có lúc lỡ nhịp; quan trọng là ngày hôm sau.' },
        { en: 'bounce back', ipa: '/baʊns bæk/', vi: 'nhanh chóng lấy lại phong độ', example: 'I missed Monday’s run, but I bounced back on Tuesday.', exampleVi: 'Tôi lỡ buổi chạy thứ Hai, nhưng thứ Ba đã chạy lại ngay.' },
      ],
      patterns: [
        {
          en: 'Even if I slip up once, I follow the rule of never missing twice so I can bounce back.',
          vi: 'Dù có lỡ nhịp một lần, tôi giữ nguyên tắc không bao giờ nghỉ hai lần liên tiếp để quay lại guồng.',
        },
      ],
      pronunciation: [
        {
          sound: 'consistency /kənˈsɪs.tən.si/',
          ipa: '/kənˈsɪs.tən.si/',
          tip: { vi: 'Nhấn âm 2 SIS: kần-SÍS-tần-si.', en: 'Stress SIS: kuhn-SIS-tuhn-see.' },
          example: 'consistency · bounce back · slip up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I missed three workouts during my business trip, and now I feel like quitting.' },
        { speaker: 'B', text: 'Do not fall into that all-or-nothing trap! Travel happens to everyone.' },
        { speaker: 'A', text: 'I guess I feel annoyed that I broke my thirty-day streak.' },
        { speaker: 'B', text: 'Streaks are nice, but consistency is about how fast you bounce back when you slip up.' },
        { speaker: 'A', text: 'True. I will do a quick twenty-minute session tonight to get back on track.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về cách bạn giữ sự đều đặn mà không cầu toàn quá mức.', en: 'Record 2 sentences on staying consistent without perfectionism.' },
      ],
      voicePromptEn: 'Even if I slip up occasionally, I avoid the all-or-nothing mindset and bounce back the next day.',
      voicePromptVi: 'Dù thỉnh thoảng có lỡ nhịp, tôi tránh tư duy cực đoan và quay lại ngay vào ngày hôm sau.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về cách bạn xây dựng kỷ luật bản thân!', en: 'Day 5: 90-second monologue on self-discipline!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w139d4-q1',
            question: { vi: 'Tại sao người A muốn bỏ cuộc?', en: 'Why does Speaker A feel like quitting?' },
            options: ['Injured their knee', 'Missed three workouts during a business trip', 'The gym closed down'],
            correctIndex: 1,
            explanation: { vi: 'Người A lỡ 3 buổi tập khi đi công tác và tiếc chuỗi 30 ngày.', en: 'Missed three workouts during a business trip.' },
          },
          {
            id: 'w139d4-q2',
            question: { vi: 'Theo người B, bản chất của sự kiên trì (consistency) là gì?', en: 'According to Speaker B, what is consistency really about?' },
            options: ['Never missing a single day', 'How fast you bounce back when you slip up', 'Training two hours daily'],
            correctIndex: 1,
            explanation: { vi: 'Là tốc độ bạn quay lại guồng khi lỡ nhịp.', en: 'How fast you bounce back after a slip-up.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'discipline-system-monologue',
      title: { vi: 'Bài nói 90 giây: Hệ thống Kỷ luật của riêng tôi', en: '90-Second Talk: My Personal Habit System' },
      subtitle: { vi: 'Trình bày phương pháp duy trì thói quen bền vững', en: 'Present your personal system for staying disciplined' },
      goal: {
        vi: 'Nói trôi chảy 60–90 giây về một thói quen bạn xây dựng thành công nhờ hệ thống thông minh.',
        en: 'Deliver a 60–90 second talk on a habit you built using smart systems.',
      },
      intro: {
        vi: 'Ghép 4 mảnh ghép Tuần 139: Giảm rào cản → Ghép thói quen → Quy tắc 5 phút → Không nghỉ hai lần liên tiếp.',
        en: 'Combine Week 139’s four pillars: reduce friction, habit stack, 5-minute rule, and bouncing back.',
      },
      vocab: [
        { en: 'long-term payoff', ipa: '/ˌlɔːŋˈtɝːm ˈpeɪ.ɔːf/', vi: 'thành quả dài hạn', example: 'Small daily habits create a massive long-term payoff.', exampleVi: 'Thói quen nhỏ mỗi ngày tạo ra thành quả dài hạn khổng lồ.' },
      ],
      patterns: [
        {
          en: 'Instead of waiting for motivation, I built a system that makes [habit] easy to stick to.',
          vi: 'Thay vì chờ cảm hứng, tôi xây một hệ thống giúp [thói quen] dễ duy trì.',
        },
      ],
      pronunciation: [
        {
          sound: 'long-term payoff',
          ipa: '/ˌlɔːŋˈtɝːm ˈpeɪ.ɔːf/',
          tip: { vi: 'Nhấn nhẹ ở "pay": PÂY-off.', en: 'Stress PAY in "payoff".' },
          example: 'long-term payoff · willpower · momentum',
        },
      ],
      audioLines: [
        'I used to think self-discipline meant forcing myself through pure willpower.',
        'Whenever I got tired, I would procrastinate and eventually quit.',
        'Now I focus on systems: I anchor my English practice right after morning coffee.',
        'On busy days, I use the five-minute rule to reduce friction and keep momentum alive.',
        'Even if I slip up once, I bounce back the next day for the long-term payoff.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về một thói quen bạn đang duy trì.', en: 'Record your 60–90 second talk on a habit you are building.' },
      ],
      voicePromptEn: 'Instead of relying on willpower, I anchor my study habit after coffee and use the five-minute rule on busy days.',
      voicePromptVi: 'Thay vì dựa vào ý chí, tôi neo thói quen học ngay sau ly cà phê và dùng quy tắc 5 phút vào ngày bận.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ về Thói quen & Kỷ luật!', en: 'Day 6: Speed Drill on Habits & Discipline!' },
    },
    {
      dayNumber: 6,
      slug: 'week139-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thói quen & Vượt trì hoãn', en: 'Speed Drill: Habits & Self-Discipline' },
      subtitle: { vi: 'Trả lời gọn gàng trong 5–6 giây', en: 'Respond crisply in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên về triggers, habit stacking, quy tắc 5 phút và cách lấy lại nhịp.',
        en: 'Answer rapidly about habit triggers, stacking, procrastination, and consistency.',
      },
      intro: {
        vi: 'Bấm giờ và trả lời ngay bằng cấu trúc B1 rõ ràng!',
        en: 'Beat the timer using crisp B1 habit structures!',
      },
      vocab: [
        { en: 'stay accountable', ipa: '/steɪ əˈkaʊn.tə.bəl/', vi: 'giữ trách nhiệm với cam kết', example: 'Tracking progress with a friend helps me stay accountable.', exampleVi: 'Theo dõi tiến độ cùng bạn bè giúp tôi giữ cam kết.' },
      ],
      patterns: [
        {
          en: 'To stay accountable, I [track my streak / study with a partner].',
          vi: 'Để giữ cam kết, tôi [theo dõi chuỗi ngày / học cùng bạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountable /əˈkaʊn.tə.bəl/',
          ipa: '/əˈkaʊn.tə.bəl/',
          tip: { vi: 'Nhấn âm 2 COUN: ờ-KAON-tờ-bồl.', en: 'Stress COUN: uh-KOWN-tuh-buhl.' },
          example: 'accountable · friction · procrastinate',
        },
      ],
      audioLines: [
        'How do you avoid procrastinating on big projects? I break them down and start for five minutes!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill items on time.' },
      ],
      voicePromptEn: 'To stay accountable, I track my daily progress and anchor new habits onto my morning routine.',
      voicePromptVi: 'Để giữ cam kết, tôi theo dõi tiến độ mỗi ngày và neo thói quen mới vào lịch buổi sáng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi bí quyết kỷ luật cùng bạn đồng hành!', en: 'Day 7: Role-play with an accountability partner!' },
      speedDrill: [
        {
          id: 'w139-sd1',
          questionEn: 'Why is willpower alone rarely enough to build a habit?',
          questionVi: 'Tại sao chỉ dựa vào ý chí thường không đủ để tạo thói quen?',
          responseSeconds: 6,
          modelAnswerEn: 'Because willpower runs out when you are tired or stressed, so you need a clear system.',
          hintVi: 'Dùng "willpower runs out".',
        },
        {
          id: 'w139-sd2',
          questionEn: 'Give one example of reducing friction for a good habit.',
          questionVi: 'Cho một ví dụ về việc giảm rào cản cho thói quen tốt.',
          responseSeconds: 5,
          modelAnswerEn: 'I put my running shoes by the door the night before so I can head out fast.',
          hintVi: 'Nêu một hành động chuẩn bị sẵn.',
        },
        {
          id: 'w139-sd3',
          questionEn: 'What is your biggest trigger for wasting time?',
          questionVi: 'Tác nhân lớn nhất khiến bạn lãng phí thời gian là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'My biggest trigger is phone notifications while I am trying to focus.',
          hintVi: 'Dùng "My biggest trigger is...".',
        },
        {
          id: 'w139-sd4',
          questionEn: 'How do you beat procrastination when a task feels huge?',
          questionVi: 'Bạn vượt qua trì hoãn thế nào khi thấy việc quá lớn?',
          responseSeconds: 6,
          modelAnswerEn: 'I break it down into tiny steps and use the five-minute rule to get started.',
          hintVi: 'Dùng "break it down" và "five-minute rule".',
        },
        {
          id: 'w139-sd5',
          questionEn: 'What do you do after missing a habit for one day?',
          questionVi: 'Bạn làm gì sau khi lỡ nghỉ một ngày?',
          responseSeconds: 5,
          modelAnswerEn: 'I avoid the all-or-nothing trap and bounce back the very next day.',
          hintVi: 'Dùng "bounce back" hoặc "all-or-nothing".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week139-roleplay',
      title: { vi: 'Nhập vai: Bạn đồng hành Kỷ luật (Accountability)', en: 'Role-Play: Accountability Partner Check-In' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Noah', en: '8-turn habit check-in with Noah' },
      goal: {
        vi: 'Chia sẻ khó khăn khi duy trì thói quen, phân tích nguyên nhân và thống nhất kế hoạch thực tế cùng bạn đồng hành.',
        en: 'Share habit struggles, identify triggers, and set a realistic accountability plan with Noah.',
      },
      intro: {
        vi: 'Bạn và Noah lập nhóm "Accountability Partner" để cùng rèn thói quen đọc sách và tập thể dục. Tuần vừa rồi Noah hơi nản—hãy cùng trao đổi và khích lệ nhau!',
        en: 'You and Noah are accountability partners for reading and fitness. Check in on last week’s progress and refine your strategies.',
      },
      vocab: [
        { en: 'realistic target', ipa: '/ˌriː.əˈlɪs.tɪk ˈtɑːr.ɡɪt/', vi: 'mục tiêu thực tế', example: 'Setting a realistic target keeps you motivated.', exampleVi: 'Đặt mục tiêu thực tế giúp bạn giữ động lực.' },
      ],
      patterns: [
        {
          en: 'Instead of aiming for [an hour a day], what if we set a realistic target of [fifteen minutes]?',
          vi: 'Thay vì đặt mục tiêu [một tiếng mỗi ngày], sao mình không đặt mục tiêu thực tế là [15 phút]?',
        },
      ],
      pronunciation: [
        {
          sound: 'realistic /ˌriː.əˈlɪs.tɪk/',
          ipa: '/ˌriː.əˈlɪs.tɪk/',
          tip: { vi: 'Nhấn âm 3 LIS: ri-ờ-LÍS-tịch.', en: 'Stress LIS: ree-uh-LIS-tik.' },
          example: 'realistic · accountable · momentum',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! How did your habit goal go this week?' },
        { speaker: 'B', text: 'Pretty well! I anchored twenty minutes of reading right after dinner.' },
        { speaker: 'A', text: 'Nice! I slipped up twice and felt like giving up.' },
        { speaker: 'B', text: 'No all-or-nothing thinking—just bounce back tonight with five minutes!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Noah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'Instead of aiming for an hour a day, set a realistic target of ten minutes so you can build momentum.',
      voicePromptVi: 'Thay vì đặt mục tiêu 1 tiếng mỗi ngày, hãy đặt mục tiêu thực tế 10 phút để tạo đà.',
      nextDayTeaser: { vi: 'Tuần 140: Giao tiếp cảm thông & Lắng nghe chủ động!', en: 'Week 140: Active Listening & Empathy!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi tuần với bạn đồng hành Noah về việc duy trì thói quen tốt.', en: 'Weekly accountability check-in with your friend Noah.' },
        partnerName: 'Noah',
        learnerRole: 'Chính bạn (Accountability Partner)',
        lines: [
          { speaker: 'partner', en: 'Hey! Time for our weekly check-in. Honestly, I only worked out once this week and feel pretty frustrated.', vi: 'Chào bạn! Đến giờ kiểm tra tiến độ tuần rồi. Thật lòng tuần này mình chỉ tập đúng 1 buổi và thấy hơi nản.' },
          { speaker: 'learner', en: 'Hey Noah! Do not beat yourself up—avoid that all-or-nothing mindset. What got in the way?', vi: 'Chào Noah! Đừng tự trách mình quá—tránh tư duy cực đoan nhé. Có gì cản trở bạn thế?', hint: { vi: 'An ủi bằng "all-or-nothing" và hỏi nguyên nhân.', en: 'Reassure him using "all-or-nothing" and ask why.' } },
          { speaker: 'partner', en: 'By six p.m., my willpower is completely gone, so I just procrastinate on the couch.', vi: 'Tới 6 giờ tối là ý chí của mình cạn sạch, nên mình toàn nằm trì hoãn trên ghế.' },
          { speaker: 'learner', en: 'That makes sense! Try reducing friction—maybe pack your gym bag the night before and use the five-minute rule.', vi: 'Hợp lý mà! Thử giảm rào cản xem—như chuẩn bị túi đồ tập từ tối hôm trước và dùng quy tắc 5 phút.', hint: { vi: 'Dùng "reducing friction" và "five-minute rule".', en: 'Suggest "reducing friction" and the "five-minute rule".' } },
          { speaker: 'partner', en: 'Good idea. How did your English and reading habit go?', vi: 'Ý hay đấy. Còn thói quen đọc sách và tiếng Anh của bạn tuần này sao?' },
          { speaker: 'learner', en: 'I stayed on track six out of seven days because I anchored it right after my morning coffee.', vi: 'Mình giữ đúng nhịp 6 trên 7 ngày vì đã neo nó ngay sau ly cà phê sáng.', hint: { vi: 'Dùng "stayed on track" và "anchored".', en: 'Use "stayed on track" and "anchored".' } },
          { speaker: 'partner', en: 'Six out of seven is awesome! Should we text each other every evening to stay accountable?', vi: '6/7 ngày đỉnh quá! Mình nhắn tin nhắc nhau mỗi tối để giữ cam kết nhé?' },
          { speaker: 'learner', en: 'Deal! Let us set a realistic target for this week and bounce back stronger.', vi: 'Chốt luôn! Tuần này đặt mục tiêu thực tế và lấy lại phong độ mạnh mẽ hơn nhé.', hint: { vi: 'Dùng "realistic target" và "bounce back".', en: 'Use "realistic target" and "bounce back".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w139-c1', label: { vi: 'Vận dụng từ vựng khoa học thói quen', en: 'Used habit-building vocabulary' }, description: { vi: 'Dùng tự nhiên willpower, friction, anchor, bounce back.', en: 'Used willpower, friction, anchor, or bounce back.' }, maxPoints: 5 },
        { id: 'w139-c2', label: { vi: 'Đưa lời khuyên thiết thực & khích lệ', en: 'Gave practical, encouraging advice' }, description: { vi: 'Đề xuất giải pháp nhỏ, thực tế thay vì lý thuyết suông.', en: 'Suggested concrete, realistic habit steps.' }, maxPoints: 5 },
        { id: 'w139-c3', label: { vi: 'Phát âm rõ ràng, nhịp nói tự nhiên', en: 'Clear pronunciation and natural flow' }, description: { vi: 'Nối âm mượt và nhấn trọng âm chuẩn.', en: 'Smooth linking and accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_140 = buildWeekLessons({
  weekNumber: 140,
  level: 'Level A2→B1',
  weekTitleVi: 'Giao tiếp cảm thông & Lắng nghe chủ động',
  weekTitleEn: 'Active Listening & Empathy',
  days: [
    {
      dayNumber: 1,
      slug: 'empathy-vs-fixing-immediately',
      title: { vi: 'Đồng cảm trước, Góp ý sau', en: 'Empathy Before Fixing' },
      subtitle: { vi: 'validate, put yourself in someone’s shoes, jump to solutions, hear someone out', en: 'Respond with warmth instead of instant advice' },
      goal: {
        vi: 'Phân biệt lắng nghe đồng cảm với vội vàng đưa lời khuyên và dùng được các mẫu câu công nhận cảm xúc.',
        en: 'Use empathetic phrases that validate feelings before offering advice.',
      },
      intro: {
        vi: 'Khi bạn bè hay đồng nghiệp tâm sự chuyện buồn, phản xạ đầu tiên hay là "Bạn nên làm thế này...". Tuần 140 dạy bạn nghệ thuật lắng nghe chủ động ("active listening") và đồng cảm đúng cách.',
        en: 'When someone vents, our instinct is often to fix it immediately. Week 140 teaches active listening and genuine empathy.',
      },
      vocab: [
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'công nhận, thấu hiểu cảm xúc của ai', example: 'Just validating how she felt meant more than any advice.', exampleVi: 'Chỉ cần công nhận cảm xúc của cô ấy đã ý nghĩa hơn mọi lời khuyên.' },
        { en: 'put yourself in someone’s shoes', ipa: '/pʊt jɚˈself ɪn ˈsʌm.wʌnz ʃuːz/', vi: 'đặt mình vào vị trí của người khác', example: 'Try to put yourself in his shoes before judging.', exampleVi: 'Hãy thử đặt mình vào vị trí anh ấy trước khi phán xét.' },
        { en: 'hear someone out', ipa: '/hɪr ˈsʌm.wʌn aʊt/', vi: 'lắng nghe ai đó nói hết câu/hết ý', example: 'Even if you disagree, hear her out first.', exampleVi: 'Dù bạn không đồng tình, hãy nghe cô ấy nói hết đã.' },
        { en: 'jump to solutions', ipa: '/dʒʌmp tuː səˈluː.ʃənz/', vi: 'vội vàng nhảy sang giải pháp', example: 'I used to jump to solutions instead of just listening.', exampleVi: 'Trước đây tôi hay vội đưa giải pháp thay vì chỉ lắng nghe.' },
      ],
      patterns: [
        {
          en: 'That sounds really [frustrating / exhausting]. No wonder you feel [upset].',
          vi: 'Nghe thật sự [bực bội / kiệt sức]. Thảo nào bạn thấy [buồn].',
          note: { vi: 'Mẫu câu công nhận cảm xúc cực kỳ tự nhiên trong tiếng Anh giao tiếp.', en: 'A natural empathy opener that validates the other person.' },
        },
        {
          en: 'Do you want me to just listen right now, or brainstorm solutions together?',
          vi: 'Lúc này bạn muốn mình chỉ lắng nghe thôi, hay cùng nghĩ cách giải quyết?',
        },
      ],
      pronunciation: [
        {
          sound: 'validate /ˈvæl.ə.deɪt/',
          ipa: '/ˈvæl.ə.deɪt/',
          tip: { vi: 'Nhấn âm đầu VAL: VÁ-lờ-đêit, mở rộng miệng ở âm /æ/.', en: 'Stress VAL: VAL-uh-dayt with an open /æ/.' },
          example: 'validate · empathy · hear someone out',
        },
      ],
      audioLines: [
        'One of the biggest communication lessons I learned is not to jump to solutions too fast.',
        'When a friend shares a tough problem, they usually want you to hear them out first.',
        'Validating their feelings—saying "No wonder you feel overwhelmed"—builds instant trust.',
        'If you put yourself in their shoes, you understand why the situation hurts.',
        'Then you can gently ask whether they want advice or just a listening ear.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và ghi nhớ câu hỏi "listen or brainstorm".', en: 'Listen to the 5 lines and note the "listen or brainstorm" question.' },
        { vi: 'Thu âm 2 câu đồng cảm với một người bạn đang buồn.', en: 'Record 2 empathetic responses for a friend having a rough day.' },
      ],
      voicePromptEn: 'That sounds really exhausting. No wonder you feel upset—do you want me to just listen or brainstorm solutions?',
      voicePromptVi: 'Nghe thật sự mệt mỏi đấy. Thảo nào bạn thấy buồn—bạn muốn mình chỉ lắng nghe hay cùng tìm cách?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kỹ thuật phản chiếu ý (Paraphrasing) để xác nhận hiểu đúng!', en: 'Day 2: Listening to paraphrasing & clarifying!' },
    },
    {
      dayNumber: 2,
      slug: 'paraphrasing-and-clarifying',
      title: { vi: 'Phản chiếu lại ý & Xác nhận hiểu đúng', en: 'Paraphrasing & Clarifying Without Interrupting' },
      subtitle: { vi: 'so what you’re saying is, clarify, interrupt, read between the lines', en: 'Confirm you truly understood the other person' },
      goal: {
        vi: 'Nghe hiểu cách tóm tắt lại ý của người đối diện để tránh hiểu lầm trong giao tiếp.',
        en: 'Paraphrase what someone said to confirm understanding and avoid miscommunication.',
      },
      intro: {
        vi: 'Lắng nghe chủ động không phải là im lặng gật đầu, mà là biết phản hồi lại bằng lời của mình: "Ý bạn là..., đúng không?"',
        en: 'Active listening is not silent nodding—it is reflecting back what you heard to make sure you got it right.',
      },
      vocab: [
        { en: 'paraphrase', ipa: '/ˈper.ə.freɪz/', vi: 'diễn đạt lại bằng lời của mình', example: 'Paraphrasing helps prevent misunderstandings in team meetings.', exampleVi: 'Diễn đạt lại ý giúp tránh hiểu lầm trong các cuộc họp nhóm.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Let me clarify what I meant by that comment.', exampleVi: 'Để tôi làm rõ ý tôi vừa nói nhé.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'hiểu nhau, cùng chung quan điểm', example: 'I just want to make sure we are on the same page.', exampleVi: 'Tôi chỉ muốn chắc chắn là chúng ta đang hiểu giống nhau.' },
      ],
      patterns: [
        {
          en: 'So if I am hearing you right, you feel [concerned about...] — is that fair?',
          vi: 'Vậy nếu tôi hiểu đúng ý bạn, bạn đang thấy [lo ngại về...] — đúng vậy không?',
        },
      ],
      pronunciation: [
        {
          sound: 'paraphrase /ˈper.ə.freɪz/',
          ipa: '/ˈper.ə.freɪz/',
          tip: { vi: 'Nhấn âm đầu PER: PE-rờ-frêiz, giữ âm /z/ cuối.', en: 'Stress PER: PAIR-uh-frayz with a clear /z/.' },
          example: 'paraphrase · clarify · same page',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel like nobody reads my project updates, and then I get blamed when dates slip.' },
        { speaker: 'B', text: 'So if I am hearing you right, you feel unsupported because the team skips your emails?' },
        { speaker: 'A', text: 'Exactly! It is not about the extra work—it is feeling invisible.' },
        { speaker: 'B', text: 'Thank you for clarifying that. Let us make sure everyone is on the same page at Monday’s standup.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm câu phản chiếu ý dùng "So if I am hearing you right...".', en: 'Record a paraphrasing check using "So if I am hearing you right...".' },
      ],
      voicePromptEn: 'So if I am hearing you right, you are not upset about the task itself—you just want clearer communication.',
      voicePromptVi: 'Vậy nếu tôi hiểu đúng ý bạn, bạn không bực vì công việc—bạn chỉ muốn trao đổi rõ ràng hơn.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách xử lý bất đồng quan điểm một cách tôn trọng!', en: 'Day 3: Listening to respectful disagreement!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w140d2-q1',
            question: { vi: 'Điều gì thực sự làm người A buồn?', en: 'What actually upsets Speaker A?' },
            options: ['Having too much work', 'Feeling invisible when teammates skip updates', 'Monday standup meetings'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "It is not about the extra work—it is feeling invisible."', en: 'Feeling invisible when updates are ignored.' },
          },
          {
            id: 'w140d2-q2',
            question: { vi: 'Người B đã dùng kỹ thuật gì để giúp người A mở lòng?', en: 'What technique did Speaker B use?' },
            options: ['Paraphrasing what Speaker A said', 'Changing the subject', 'Giving immediate orders'],
            correctIndex: 0,
            explanation: { vi: 'Người B phản chiếu lại ý: "So if I am hearing you right..."', en: 'Paraphrasing what Speaker A said.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'disagreeing-respectfully',
      title: { vi: 'Bất đồng quan điểm nhưng vẫn giữ hòa khí', en: 'Disagreeing Respectfully' },
      subtitle: { vi: 'see where you’re coming from, different angle, constructive, common ground', en: 'Express a different view without sounding defensive' },
      goal: {
        vi: 'Nghe hiểu và sử dụng mẫu câu công nhận góc nhìn của đối phương trước khi nêu ý kiến trái chiều.',
        en: 'Acknowledge another person’s perspective before offering a respectful counterpoint.',
      },
      intro: {
        vi: 'Nói "You are wrong" dễ làm cuộc trò chuyện đóng băng. Người giao tiếp khéo sẽ nói "I see where you are coming from, though from another angle...".',
        en: 'Saying "You are wrong" shuts people down. Skilled speakers acknowledge the other view first before sharing their angle.',
      },
      vocab: [
        { en: 'see where someone is coming from', ipa: '/siː wer ˈsʌm.wʌn ɪz ˈkʌm.ɪŋ frʌm/', vi: 'hiểu xuất phát điểm / góc nhìn của ai', example: 'I see where you are coming from about the budget.', exampleVi: 'Tôi hiểu góc nhìn của bạn về vấn đề ngân sách.' },
        { en: 'common ground', ipa: '/ˈkɑː.mən ɡraʊnd/', vi: 'điểm chung', example: 'Let us find some common ground before deciding.', exampleVi: 'Hãy tìm điểm chung trước khi chốt quyết định.' },
        { en: 'constructive', ipa: '/kənˈstrʌk.tɪv/', vi: 'mang tính xây dựng', example: 'She gave me constructive feedback without hurting my feelings.', exampleVi: 'Cô ấy góp ý mang tính xây dựng mà không làm tôi tự ái.' },
      ],
      patterns: [
        {
          en: 'I see where you are coming from; at the same time, have we considered [this angle]?',
          vi: 'Tôi hiểu góc nhìn của bạn; đồng thời, chúng ta đã cân nhắc [góc độ này] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'constructive /kənˈstrʌk.tɪv/',
          ipa: '/kənˈstrʌk.tɪv/',
          tip: { vi: 'Nhấn âm 2 STRUC: kần-STRẮK-tìv.', en: 'Stress STRUC: kuhn-STRUHK-tiv.' },
          example: 'constructive · common ground · angle',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I think we should launch the app next week, even with a few minor bugs.' },
        { speaker: 'B', text: 'I see where you are coming from—hitting our deadline matters a lot.' },
        { speaker: 'B', text: 'At the same time, first impressions are hard to fix if users hit crashes on day one.' },
        { speaker: 'A', text: 'True. What would be a good compromise?' },
        { speaker: 'B', text: 'Maybe we find common ground: fix the top two bugs and launch to a small beta group first.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm câu phản biện lịch sự dùng "I see where you are coming from".', en: 'Record a polite counterpoint using "I see where you are coming from".' },
      ],
      voicePromptEn: 'I see where you are coming from about launching fast; at the same time, fixing major bugs first protects our reputation.',
      voicePromptVi: 'Tôi hiểu góc nhìn của bạn về việc ra mắt nhanh; đồng thời, sửa lỗi lớn trước sẽ bảo vệ uy tín của mình.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách an ủi & hiện diện bên người thân khi gặp biến cố!', en: 'Day 4: Listening to supporting someone through a tough time!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w140d3-q1',
            question: { vi: 'Người B lo ngại điều gì nếu ra mắt app tuần tới?', en: 'What is Speaker B concerned about if they launch next week?' },
            options: ['Marketing costs', 'Users hitting crashes and getting a bad first impression', 'Team vacation schedules'],
            correctIndex: 1,
            explanation: { vi: 'Người B lo ấn tượng đầu tiên bị xấu nếu người dùng gặp lỗi.', en: 'Bad first impressions from crashes on day one.' },
          },
          {
            id: 'w140d3-q2',
            question: { vi: 'Hai người tìm được điểm chung (compromise) nào?', en: 'What compromise do they reach?' },
            options: ['Cancel the launch', 'Fix top two bugs and launch to a small beta group', 'Launch as-is today'],
            correctIndex: 1,
            explanation: { vi: 'Sửa 2 lỗi lớn nhất rồi ra mắt nhóm beta nhỏ trước.', en: 'Fix top two bugs and launch to a beta group.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'supporting-someone-in-tough-times',
      title: { vi: 'Ở bên cạnh & Động viên tinh tế', en: 'Showing Up for Someone in Tough Times' },
      subtitle: { vi: 'silver lining, toxic positivity, be there for, open up', en: 'Support someone without clichés' },
      goal: {
        vi: 'Nghe hiểu sự khác biệt giữa động viên chân thành và lạc quan độc hại ("toxic positivity").',
        en: 'Understand the difference between genuine support and empty clichés.',
      },
      intro: {
        vi: 'Khi ai đó đang buồn, câu "Everything happens for a reason" đôi khi khiến họ thấy cô đơn hơn. Ngày 4 học cách nói lời chia sẻ chân thành.',
        en: 'Clichés like "Everything happens for a reason" can feel dismissive. Day 4 teaches sincere, grounded support.',
      },
      vocab: [
        { en: 'be there for', ipa: '/biː ðer fɔːr/', vi: 'ở bên cạnh, sẵn sàng hỗ trợ ai', example: 'Thank you for being there for me during my job search.', exampleVi: 'Cảm ơn bạn đã ở bên tôi suốt thời gian tìm việc.' },
        { en: 'open up', ipa: '/ˈoʊ.pən ʌp/', vi: 'mở lòng, chia sẻ thật', example: 'It took him a while to open up about his anxiety.', exampleVi: 'Anh ấy mất một lúc mới mở lòng về nỗi lo âu của mình.' },
        { en: 'brush off', ipa: '/brʌʃ ɔːf/', vi: 'gạt đi, xem nhẹ', example: 'Never brush off a friend’s concerns as "no big deal."', exampleVi: 'Đừng bao giờ gạt đi nỗi lo của bạn bè kiểu "có gì to tát đâu".' },
      ],
      patterns: [
        {
          en: 'I do not have all the answers, but I am right here for you whenever you want to talk.',
          vi: 'Mình không có sẵn mọi câu trả lời, nhưng mình luôn ở đây bất cứ khi nào bạn muốn nói chuyện.',
        },
      ],
      pronunciation: [
        {
          sound: 'open up · brush off',
          ipa: '/ˈoʊ.pən ʌp · brʌʃ ɔːf/',
          tip: { vi: 'Nối âm mượt: "oʊ-pə-nʌp" và "brʌ-ʃɔːf".', en: 'Link smoothly: "oh-puh-nup" and "bruh-shoff".' },
          example: 'open up · brush off · be there for',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for letting me open up about failing that interview. I feel pretty embarrassed.' },
        { speaker: 'B', text: 'Please do not be embarrassed. Anyone would feel disappointed after preparing so hard.' },
        { speaker: 'A', text: 'I appreciate that. Most people just tell me to "stay positive" and brush it off.' },
        { speaker: 'B', text: 'You are allowed to feel sad today. I am right here for you—want to grab tea and just take a walk?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm lời động viên chân thành không sáo rỗng.', en: 'Record a sincere, cliché-free supportive message.' },
      ],
      voicePromptEn: 'You are allowed to feel disappointed today. I am right here for you whenever you want to talk.',
      voicePromptVi: 'Hôm nay bạn có quyền thấy thất vọng mà. Mình luôn ở đây bất cứ khi nào bạn muốn tâm sự.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về giá trị của lắng nghe chủ động!', en: 'Day 5: 90-second monologue on active listening!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w140d4-q1',
            question: { vi: 'Người A cảm thấy thế nào sau buổi phỏng vấn trượt?', en: 'How does Speaker A feel after failing the interview?' },
            options: ['Angry at the interviewer', 'Embarrassed and disappointed', 'Relieved'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói cảm thấy xấu hổ và thất vọng.', en: 'Embarrassed and disappointed.' },
          },
          {
            id: 'w140d4-q2',
            question: { vi: 'Người B đề nghị làm gì cùng người A?', en: 'What does Speaker B offer to do?' },
            options: ['Review interview questions immediately', 'Grab tea and take a walk together', 'Email the company'],
            correctIndex: 1,
            explanation: { vi: 'Rủ đi uống trà và đi dạo cùng nhau.', en: 'Grab tea and take a walk.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'active-listening-monologue',
      title: { vi: 'Bài nói 90 giây: Nghệ thuật Lắng nghe Chủ động', en: '90-Second Talk: The Art of Active Listening' },
      subtitle: { vi: 'Tổng hợp kỹ năng đồng cảm & phản chiếu ý', en: 'Summarize empathy, paraphrasing, and respectful dialogue' },
      goal: {
        vi: 'Trình bày 60–90 giây về lý do lắng nghe chủ động giúp cải thiện cả công việc lẫn tình bạn.',
        en: 'Deliver a 60–90 second talk on how active listening strengthens work and personal relationships.',
      },
      intro: {
        vi: 'Kết nối toàn bộ từ vựng Tuần 140 thành một bài chia sẻ sâu sắc về giao tiếp cảm thông.',
        en: 'Tie together Week 140’s empathy and active-listening toolkit into a polished monologue.',
      },
      vocab: [
        { en: 'active listening', ipa: '/ˈæk.tɪv ˈlɪs.ən.ɪŋ/', vi: 'lắng nghe chủ động', example: 'Active listening builds deeper trust than clever advice.', exampleVi: 'Lắng nghe chủ động xây dựng niềm tin sâu hơn cả lời khuyên khéo.' },
      ],
      patterns: [
        {
          en: 'When we stop [jumping to solutions] and start [hearing people out], relationships become much stronger.',
          vi: 'Khi ta ngừng [vội đưa giải pháp] và bắt đầu [lắng nghe hết ý], các mối quan hệ trở nên gắn kết hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'active listening',
          ipa: '/ˈæk.tɪv ˈlɪs.ən.ɪŋ/',
          tip: { vi: 'Chữ "t" trong "listening" hoàn toàn câm: LÍS-ờ-ning.', en: 'The "t" in "listening" is silent: LIS-uh-ning.' },
          example: 'active listening · validate · common ground',
        },
      ],
      audioLines: [
        'Good communication is less about talking well and more about active listening.',
        'In the past, I used to jump to solutions the moment a friend started venting.',
        'Now I try to put myself in their shoes, hear them out, and validate their feelings first.',
        'In meetings, paraphrasing what someone said helps us stay on the same page and find common ground.',
        'People rarely remember every piece of advice, but they always remember how heard they felt.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý âm câm /t/ trong "listening".', en: 'Listen twice, noting the silent "t" in "listening".' },
        { vi: 'Thu âm bài nói 60–90 giây về một bài học giao tiếp của bạn.', en: 'Record your 60–90 second talk on a communication lesson you learned.' },
      ],
      voicePromptEn: 'When we stop jumping to solutions and start hearing people out, we build real trust and common ground.',
      voicePromptVi: 'Khi ta ngừng vội đưa giải pháp và bắt đầu lắng nghe hết ý, ta xây được niềm tin và điểm chung thật sự.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ đồng cảm & lắng nghe!', en: 'Day 6: Speed Drill on Empathy & Listening!' },
    },
    {
      dayNumber: 6,
      slug: 'week140-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đồng cảm & Phản hồi khéo', en: 'Speed Drill: Empathy & Active Listening' },
      subtitle: { vi: 'Phản hồi ấm áp & đúng trọng tâm trong 5–6 giây', en: 'Respond warmly and clearly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với các tình huống cần đồng cảm, làm rõ ý và phản biện lịch sự.',
        en: 'Respond naturally to moments calling for empathy, clarification, or polite disagreement.',
      },
      intro: {
        vi: 'Thử thách 5 tình huống giao tiếp thực tế—hãy giữ giọng điệu ấm áp và tôn trọng!',
        en: 'Practice 5 real-life communication moments—keep your tone warm and respectful!',
      },
      vocab: [
        { en: 'give someone the floor', ipa: '/ɡɪv ˈsʌm.wʌn ðə flɔːr/', vi: 'nhường lời cho ai nói', example: 'Let us give Mai the floor to share her thoughts.', exampleVi: 'Hãy nhường lời để Mai chia sẻ suy nghĩ nhé.' },
      ],
      patterns: [
        {
          en: 'I hear you, and it makes total sense that you feel [emotion].',
          vi: 'Mình hiểu bạn, và hoàn toàn dễ hiểu khi bạn thấy [cảm xúc].',
        },
      ],
      pronunciation: [
        {
          sound: 'paraphrase · perspective',
          ipa: '/ˈper.ə.freɪz · pɚˈspek.tɪv/',
          tip: { vi: 'Giữ nhịp nói chậm vừa phải khi thể hiện sự đồng cảm.', en: 'Use a slightly slower, steady pace when expressing empathy.' },
          example: 'paraphrase · perspective · validate',
        },
      ],
      audioLines: [
        'Your coworker says, "I am exhausted from rewriting this report three times." That sounds draining—do you want to vent or brainstorm?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I hear you, and it makes total sense that you feel frustrated after working so hard on it.',
      voicePromptVi: 'Mình hiểu bạn, và hoàn toàn dễ hiểu khi bạn thấy bực sau khi đã dốc sức làm việc đó.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lắng nghe & đồng cảm cùng bạn thân!', en: 'Day 7: Role-play supporting a close friend!' },
      speedDrill: [
        {
          id: 'w140-sd1',
          questionEn: 'A friend says: "I worked all weekend and my manager still criticized my work." How do you validate them?',
          questionVi: 'Bạn của bạn nói: "Tớ làm cả cuối tuần mà sếp vẫn chê." Bạn công nhận cảm xúc thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'That sounds so frustrating! No wonder you feel upset after sacrificing your weekend.',
          hintVi: 'Dùng "That sounds..." và "No wonder...".',
        },
        {
          id: 'w140-sd2',
          questionEn: 'How do you ask if a friend wants advice or just wants to vent?',
          questionVi: 'Bạn hỏi thế nào để biết bạn mình muốn lời khuyên hay chỉ muốn trút bầu tâm sự?',
          responseSeconds: 5,
          modelAnswerEn: 'Do you want me to just listen right now, or brainstorm solutions together?',
          hintVi: 'Dùng "just listen or brainstorm solutions".',
        },
        {
          id: 'w140-sd3',
          questionEn: 'How do you paraphrase a teammate’s concern in a meeting?',
          questionVi: 'Bạn phản chiếu lại nỗi lo của đồng nghiệp trong cuộc họp thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'So if I am hearing you right, your main concern is the tight timeline—is that fair?',
          hintVi: 'Dùng "So if I am hearing you right...".',
        },
        {
          id: 'w140-sd4',
          questionEn: 'How do you disagree politely with a coworker’s idea?',
          questionVi: 'Bạn phản biện lịch sự ý kiến của đồng nghiệp thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'I see where you are coming from; at the same time, have we considered the extra cost?',
          hintVi: 'Dùng "I see where you are coming from; at the same time...".',
        },
        {
          id: 'w140-sd5',
          questionEn: 'What can you say to support a friend who failed a big exam?',
          questionVi: 'Bạn nói gì để ở bên cạnh người bạn vừa trượt kỳ thi quan trọng?',
          responseSeconds: 6,
          modelAnswerEn: 'I am really sorry. You are allowed to feel disappointed, and I am right here for you.',
          hintVi: 'Tránh sáo rỗng, dùng "I am right here for you".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week140-roleplay',
      title: { vi: 'Nhập vai: Lắng nghe Bạn thân đang Bế tắc', en: 'Role-Play: Supporting a Friend Through a Dilemma' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Elena', en: '8-turn empathetic conversation with Elena' },
      goal: {
        vi: 'Thực hành lắng nghe chủ động: công nhận cảm xúc, phản chiếu lại ý và hỏi trước khi góp ý.',
        en: 'Practice active listening by validating Elena’s feelings, paraphrasing, and asking before advising.',
      },
      intro: {
        vi: 'Elena vừa có một tuần tệ hại ở công ty và đang phân vân có nên nghỉ việc hay không. Đừng vội khuyên ngay—hãy lắng nghe cô ấy trước!',
        en: 'Your close friend Elena had a rough week at work and is unsure whether to quit. Listen empathetically before offering advice.',
      },
      vocab: [
        { en: 'weigh the pros and cons', ipa: '/weɪ ðə proʊz ænd kɑːnz/', vi: 'cân nhắc mặt lợi và hại', example: 'Let us weigh the pros and cons when you feel calmer.', exampleVi: 'Hãy cân nhắc mặt lợi hại khi bạn bình tĩnh hơn nhé.' },
      ],
      patterns: [
        {
          en: 'Before we weigh the pros and cons, tell me what bothered you the most.',
          vi: 'Trước khi cân nhắc lợi hại, kể mình nghe điều gì làm bạn bực nhất đi.',
        },
      ],
      pronunciation: [
        {
          sound: 'pros and cons /proʊz ænd kɑːnz/',
          ipa: '/proʊz ænd kɑːnz/',
          tip: { vi: 'Đọc rõ âm /z/ ở "pros" và "cons".', en: 'Keep the final /z/ clear in both "pros" and "cons".' },
          example: 'pros and cons · validate · common ground',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am so done with my job. My manager ignored my input again today.' },
        { speaker: 'B', text: 'That sounds exhausting, Elena. No wonder you feel unappreciated.' },
        { speaker: 'A', text: 'Right? I am thinking of quitting tomorrow.' },
        { speaker: 'B', text: 'Hear me out—take a breath first. Do you want to just vent, or weigh the pros and cons?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Elena và tự chấm điểm.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'That sounds really exhausting. Before we weigh the pros and cons, do you want me to just listen or brainstorm?',
      voicePromptVi: 'Nghe thật sự mệt mỏi đấy. Trước khi cân nhắc lợi hại, bạn muốn mình chỉ lắng nghe hay cùng nghĩ cách?',
      nextDayTeaser: { vi: 'Tuần 141: Tình bạn trưởng thành & Kết nối mới!', en: 'Week 141: Adult Friendships & Networking!' },
      rolePlay: {
        scenario: { vi: 'Ngồi quán cà phê lắng nghe bạn thân Elena tâm sự chuyện công việc.', en: 'Coffee chat supporting your friend Elena through a tough week at work.' },
        partnerName: 'Elena',
        learnerRole: 'Chính bạn (Close Friend)',
        lines: [
          { speaker: 'partner', en: 'Ugh, sorry for dumping this on you, but I had the worst week at work. I feel like nobody listens to me.', vi: 'Ôi xin lỗi vì trút lên bạn, nhưng tuần này ở chỗ làm tệ quá. Mình thấy chẳng ai nghe mình nói cả.' },
          { speaker: 'learner', en: 'Please do not apologize! That sounds really frustrating—no wonder you feel exhausted.', vi: 'Đừng xin lỗi chứ! Nghe thật sự bực bội—thảo nào bạn thấy kiệt sức.', hint: { vi: 'Công nhận cảm xúc bằng "That sounds..." và "No wonder...".', en: 'Validate her feelings first.' } },
          { speaker: 'partner', en: 'Thanks. I spent days on a proposal, and my boss brushed it off in two minutes.', vi: 'Cảm ơn bạn. Mình mất mấy ngày làm đề xuất, mà sếp gạt đi trong đúng hai phút.' },
          { speaker: 'learner', en: 'So if I am hearing you right, you are not afraid of hard work—you just feel unappreciated?', vi: 'Vậy nếu mình hiểu đúng ý bạn, bạn không ngại làm việc vất vả—bạn chỉ thấy công sức không được trân trọng?', hint: { vi: 'Dùng kỹ thuật phản chiếu ý (paraphrasing).', en: 'Use paraphrasing to reflect her feeling.' } },
          { speaker: 'partner', en: 'Yes, exactly! Part of me wants to send a resignation email tonight.', vi: 'Đúng y chang! Một phần trong mình muốn gửi đơn nghỉ việc ngay tối nay luôn.' },
          { speaker: 'learner', en: 'I hear you. Do you want me to just listen right now, or should we weigh the pros and cons together?', vi: 'Mình hiểu. Lúc này bạn muốn mình chỉ lắng nghe thôi, hay mình cùng cân nhắc mặt lợi hại?', hint: { vi: 'Hỏi xem cô ấy muốn được lắng nghe hay bàn giải pháp.', en: 'Ask if she wants listening or brainstorming.' } },
          { speaker: 'partner', en: 'Let us wait until tomorrow to decide anything big. Just talking about it already helps.', vi: 'Chắc đợi tới mai hẵng quyết định chuyện lớn. Nói ra được thế này cũng nhẹ người rồi.' },
          { speaker: 'learner', en: 'Smart move. Whenever you need to vent, I am right here for you.', vi: 'Quyết định sáng suốt đấy. Bất cứ khi nào cần trút bầu tâm sự, mình luôn ở đây nhé.', hint: { vi: 'Khẳng định sự đồng hành bằng "I am right here for you".', en: 'Reassure her with "I am right here for you".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w140-c1', label: { vi: 'Công nhận cảm xúc trước khi khuyên', en: 'Validated feelings before advising' }, description: { vi: 'Không vội vàng nhảy vào sửa vấn đề.', en: 'Avoided jumping straight into fixes.' }, maxPoints: 5 },
        { id: 'w140-c2', label: { vi: 'Phản chiếu lại ý (Paraphrasing) chính xác', en: 'Paraphrased accurately' }, description: { vi: 'Dùng mượt mẫu câu "So if I am hearing you right...".', en: 'Used paraphrasing naturally to confirm understanding.' }, maxPoints: 5 },
        { id: 'w140-c3', label: { vi: 'Giọng điệu ấm áp, phát âm rõ ràng', en: 'Warm tone and clear pronunciation' }, description: { vi: 'Ngắt nghỉ tự nhiên, rõ âm cuối.', en: 'Natural pacing and clear endings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_141 = buildWeekLessons({
  weekNumber: 141,
  level: 'Level A2→B1',
  weekTitleVi: 'Tình bạn trưởng thành & Kết nối mới',
  weekTitleEn: 'Adult Friendships & Networking',
  days: [
    {
      dayNumber: 1,
      slug: 'making-friends-as-an-adult',
      title: { vi: 'Kết bạn khi trưởng thành & Giữ liên lạc', en: 'Making & Keeping Friends as an Adult' },
      subtitle: { vi: 'drift apart, catch up, low-maintenance, shared interests, initiate', en: 'Talk about why adult friendships take effort' },
      goal: {
        vi: 'Diễn đạt tự nhiên các thử thách khi kết bạn ở tuổi trưởng thành và cách duy trì tình bạn lâu dài.',
        en: 'Discuss the challenges of adult friendships and how to nurture lasting connections.',
      },
      intro: {
        vi: 'Khi đi làm bận rộn, bạn bè cũ dễ dần xa nhau ("drift apart") và kết bạn mới cũng khó hơn thời đi học. Tuần 141 giúp bạn nói sâu sắc về chủ đề kết nối này.',
        en: 'As work gets busy, old friends can drift apart and making new ones feels harder. Week 141 covers adult friendships and natural networking.',
      },
      vocab: [
        { en: 'drift apart', ipa: '/drɪft əˈpɑːrt/', vi: 'dần xa cách nhau', example: 'We did not fight; we just drifted apart after college.', exampleVi: 'Chúng tôi không cãi nhau; chỉ là dần xa cách sau đại học.' },
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên, cập nhật tình hình của nhau', example: 'Let us grab coffee next week and catch up!', exampleVi: 'Tuần sau đi cà phê hàn huyên nhé!' },
        { en: 'low-maintenance', ipa: '/ˌloʊˈmeɪn.tən.əns/', vi: 'không cầu kỳ, không áp lực (tình bạn)', example: 'I love low-maintenance friendships where months can pass without awkwardness.', exampleVi: 'Tôi thích tình bạn thoải mái, vài tháng mới gặp lại vẫn không gượng gạo.' },
        { en: 'take the initiative', ipa: '/teɪk ði ɪˈnɪʃ.ə.tɪv/', vi: 'chủ động bắt chuyện/rủ trước', example: 'Someone has to take the initiative to plan the meetup.', exampleVi: 'Phải có ai đó chủ động lên lịch hẹn gặp.' },
      ],
      patterns: [
        {
          en: 'Even when life gets busy, I try to [take the initiative] and [reach out] to old friends.',
          vi: 'Dù cuộc sống bận rộn, tôi vẫn cố [chủ động] và [liên hệ] với bạn cũ.',
        },
      ],
      pronunciation: [
        {
          sound: 'initiative /ɪˈnɪʃ.ə.tɪv/',
          ipa: '/ɪˈnɪʃ.ə.tɪv/',
          tip: { vi: 'Nhấn âm 2 NISH: ì-NÍ-shờ-tìv.', en: 'Stress NISH: ih-NISH-uh-tiv.' },
          example: 'initiative · drift apart · low-maintenance',
        },
      ],
      audioLines: [
        'Making friends as an adult takes much more intention than it did in school.',
        'Without shared classes, it is easy for close friends to slowly drift apart.',
        'Fortunately, some of my favorite friendships are low-maintenance—we pick up right where we left off.',
        'Still, I learned that I need to take the initiative instead of waiting for others to text first.',
        'A simple message like "Hey, want to catch up over lunch?" keeps connections alive.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách đọc "initiative".', en: 'Listen to all 5 lines, noting "initiative".' },
        { vi: 'Thu âm 2 câu kể về cách bạn giữ liên lạc với bạn cũ.', en: 'Record 2 sentences on how you stay in touch with old friends.' },
      ],
      voicePromptEn: 'Even when life gets busy, I try to take the initiative and invite friends to catch up over coffee.',
      voicePromptVi: 'Dù cuộc sống bận rộn, tôi vẫn cố chủ động rủ bạn bè đi cà phê hàn huyên.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe cách mở lời tự nhiên tại sự kiện kết nối!', en: 'Day 2: Listening to natural networking icebreakers!' },
    },
    {
      dayNumber: 2,
      slug: 'genuine-networking-without-awkwardness',
      title: { vi: 'Kết nối (Networking) tự nhiên không gượng gạo', en: 'Genuine Networking Without the Awkwardness' },
      subtitle: { vi: 'strike up a conversation, icebreaker, common interest, follow up', en: 'Turn small talk into real professional connections' },
      goal: {
        vi: 'Nghe hiểu cách bắt chuyện tự nhiên tại hội thảo hoặc câu lạc bộ và cách giữ kết nối sau sự kiện.',
        en: 'Understand how to start natural conversations at events and follow up warmly.',
      },
      intro: {
        vi: 'Networking không phải là phát danh thiếp rồi bỏ đi—mà là tò mò chân thành về câu chuyện của người đối diện.',
        en: 'Great networking is not handing out business cards—it is showing genuine curiosity about the person in front of you.',
      },
      vocab: [
        { en: 'strike up a conversation', ipa: '/straɪk ʌp ə ˌkɑːn.vɚˈseɪ.ʃən/', vi: 'bắt chuyện', example: 'Asking about the speaker is an easy way to strike up a conversation.', exampleVi: 'Hỏi về diễn giả là cách dễ dàng để bắt chuyện.' },
        { en: 'break the ice', ipa: '/breɪk ði aɪs/', vi: 'phá tan sự ngại ngùng ban đầu', example: 'A warm smile helps break the ice at any meetup.', exampleVi: 'Nụ cười thân thiện giúp phá tan sự ngại ngùng ở mọi buổi gặp.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'nhắn lại / kết nối tiếp sau cuộc gặp', example: 'Always follow up within a day or two while the chat is fresh.', exampleVi: 'Hãy luôn nhắn lại trong 1–2 ngày khi cuộc trò chuyện còn mới.' },
      ],
      patterns: [
        {
          en: 'What brought you to [this workshop] today? Are you working in [this field]?',
          vi: 'Điều gì đưa bạn đến [buổi workshop này] hôm nay? Bạn đang làm trong [lĩnh vực này] à?',
        },
      ],
      pronunciation: [
        {
          sound: 'strike up · follow up',
          ipa: '/straɪk ʌp · ˈfɑː.loʊ ʌp/',
          tip: { vi: 'Nối phụ âm cuối: "straɪ-kʌp", "fɑː-loʊ-wʌp".', en: 'Link smoothly: "stry-kup" and "fah-loh-wup".' },
          example: 'strike up · follow up · break the ice',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi there! What brought you to this design meetup tonight?' },
        { speaker: 'B', text: 'Hey! I just moved to the city and wanted to meet people in the industry.' },
        { speaker: 'A', text: 'Welcome! That takes courage. Which talk are you most excited about?' },
        { speaker: 'B', text: 'The one on user research. By the way, I am Daniel.' },
        { speaker: 'A', text: 'Nice to meet you, Daniel! Let us connect on LinkedIn so we can follow up next week.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm câu bắt chuyện tự nhiên tại một buổi meetup.', en: 'Record a natural icebreaker for a meetup.' },
      ],
      voicePromptEn: 'Hi! What brought you to this meetup today? I would love to connect and follow up next week.',
      voicePromptVi: 'Chào bạn! Điều gì đưa bạn đến buổi gặp hôm nay thế? Rất vui được kết nối và hẹn tuần sau trò chuyện tiếp.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách kết bạn qua cộng đồng sở thích chung!', en: 'Day 3: Listening to building community through shared hobbies!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w141d2-q1',
            question: { vi: 'Tại sao Daniel tham gia buổi meetup?', en: 'Why did Daniel come to the meetup?' },
            options: ['To promote his own company', 'He just moved to the city and wants to meet people in the industry', 'He was required by his boss'],
            correctIndex: 1,
            explanation: { vi: 'Daniel mới chuyển đến thành phố và muốn gặp gỡ người cùng ngành.', en: 'Just moved to the city and wants to meet industry peers.' },
          },
          {
            id: 'w141d2-q2',
            question: { vi: 'Hai người thống nhất giữ liên lạc qua đâu?', en: 'How do they agree to stay in touch?' },
            options: ['Connect on LinkedIn and follow up next week', 'Exchange home addresses', 'Call tomorrow morning'],
            correctIndex: 0,
            explanation: { vi: 'Kết nối qua LinkedIn và nhắn lại tuần sau.', en: 'Connect on LinkedIn and follow up next week.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'community-and-shared-interests',
      title: { vi: 'Tìm cộng đồng qua Sở thích chung', en: 'Finding Community Through Shared Interests' },
      subtitle: { vi: 'sense of belonging, regular, click with, third place', en: 'Explain how clubs and groups build real friendships' },
      goal: {
        vi: 'Nghe hiểu cách các câu lạc bộ, nhóm chạy bộ hay lớp học giúp người lớn có "nơi thứ ba" (third place) để gắn kết.',
        en: 'Discuss how hobby clubs and recurring groups create a sense of belonging.',
      },
      intro: {
        vi: 'Ngoài nhà và công ty, người trưởng thành cần một "third place" (câu lạc bộ chạy, lớp gốm, nhóm đọc sách) để gặp gỡ bạn mới tự nhiên.',
        en: 'Beyond home and work, adults thrive with a "third place"—like a running club or book group—where friendships form naturally.',
      },
      vocab: [
        { en: 'sense of belonging', ipa: '/sens ʌv bɪˈlɔːŋ.ɪŋ/', vi: 'cảm giác thuộc về một cộng đồng', example: 'Joining a volunteer group gave me a real sense of belonging.', exampleVi: 'Tham gia nhóm tình nguyện cho tôi cảm giác gắn kết thật sự.' },
        { en: 'click with', ipa: '/klɪk wɪð/', vi: 'hợp cạ, bắt sóng ngay với ai', example: 'I immediately clicked with two people in my pottery class.', exampleVi: 'Tôi hợp cạ ngay với hai người trong lớp làm gốm.' },
        { en: 'familiar face', ipa: '/fəˈmɪl.jɚ feɪs/', vi: 'gương mặt quen thuộc', example: 'Seeing familiar faces every Saturday makes it easy to chat.', exampleVi: 'Gặp những gương mặt quen mỗi thứ Bảy khiến việc trò chuyện rất dễ.' },
      ],
      patterns: [
        {
          en: 'Showing up [every week] turns [strangers] into [familiar faces] you can easily click with.',
          vi: 'Việc xuất hiện [đều đặn mỗi tuần] biến [người lạ] thành [gương mặt quen] dễ bắt chuyện.',
        },
      ],
      pronunciation: [
        {
          sound: 'belonging /bɪˈlɔːŋ.ɪŋ/',
          ipa: '/bɪˈlɔːŋ.ɪŋ/',
          tip: { vi: 'Nhấn âm 2 LONG: bì-LO-nging, giữ âm mũi /ŋ/.', en: 'Stress LONG: bih-LAWNG-ing.' },
          example: 'sense of belonging · click with · familiar face',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Where did you meet your new hiking group? You guys seem so close!' },
        { speaker: 'B', text: 'Actually, I joined a Saturday morning running club six months ago.' },
        { speaker: 'A', text: 'Was it awkward showing up alone at first?' },
        { speaker: 'B', text: 'A little! But after three weeks, I saw familiar faces and clicked with a few people.' },
        { speaker: 'A', text: 'That is awesome—having a sense of belonging outside work makes such a difference.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về một cộng đồng hoặc câu lạc bộ bạn muốn tham gia.', en: 'Record 2 sentences about a club or community you would like to join.' },
      ],
      voicePromptEn: 'Showing up to a club every week turns strangers into familiar faces and gives you a real sense of belonging.',
      voicePromptVi: 'Tham gia câu lạc bộ đều đặn mỗi tuần biến người lạ thành gương mặt quen và tạo cảm giác gắn kết.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách đặt ranh giới trong tình bạn & từ chối lịch hẹn khéo!', en: 'Day 4: Listening to healthy boundaries in friendships!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w141d3-q1',
            question: { vi: 'Người B quen nhóm leo núi của mình ở đâu?', en: 'Where did Speaker B meet the hiking group?' },
            options: ['At a work conference', 'At a Saturday morning running club', 'On a dating app'],
            correctIndex: 1,
            explanation: { vi: 'Người B tham gia câu lạc bộ chạy sáng thứ Bảy 6 tháng trước.', en: 'At a Saturday morning running club.' },
          },
          {
            id: 'w141d3-q2',
            question: { vi: 'Điều gì giúp hết ngại ngùng sau vài tuần?', en: 'What made it easier after a few weeks?' },
            options: ['Seeing familiar faces and clicking with a few people', 'Getting a team uniform', 'Bringing a coworker along'],
            correctIndex: 0,
            explanation: { vi: 'Gặp các gương mặt quen và hợp cạ với vài người.', en: 'Seeing familiar faces and clicking with people.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'deepening-connections-and-reciprocity',
      title: { vi: 'Làm sâu sắc tình bạn & Sự qua lại hai chiều', en: 'Deepening Friendships & Reciprocity' },
      subtitle: { vi: 'two-way street, flake on, rain check, quality time', en: 'Maintain mutual respect and healthy social energy' },
      goal: {
        vi: 'Nghe hiểu cách giữ tình bạn hai chiều và xin dời hẹn lịch sự ("take a rain check") khi cần nghỉ ngơi.',
        en: 'Discuss mutual effort in friendships and politely reschedule when your social battery is low.',
      },
      intro: {
        vi: 'Tình bạn bền vững cần sự qua lại từ hai phía ("a two-way street"), nhưng cũng cần sự cảm thông khi một người bận hoặc hết pin giao tiếp.',
        en: 'Strong friendships are a two-way street, balanced with understanding when someone needs to reschedule.',
      },
      vocab: [
        { en: 'two-way street', ipa: '/ˌtuː.weɪ ˈstriːt/', vi: 'mối quan hệ hai chiều (có qua có lại)', example: 'Friendship is a two-way street—both sides need to invest time.', exampleVi: 'Tình bạn là con đường hai chiều—cả hai bên đều cần đầu tư thời gian.' },
        { en: 'take a rain check', ipa: '/teɪk ə reɪn tʃek/', vi: 'xin khất/dời sang dịp khác', example: 'I am wiped out tonight—can I take a rain check on dinner?', exampleVi: 'Tối nay mình đuối quá—cho mình khất bữa tối sang dịp khác nhé?' },
        { en: 'quality time', ipa: '/ˈkwɑː.lə.ti taɪm/', vi: 'thời gian chất lượng bên nhau', example: 'One hour of quality time beats ten rushed text messages.', exampleVi: 'Một tiếng trò chuyện chất lượng hơn hẳn mười tin nhắn vội vã.' },
      ],
      patterns: [
        {
          en: 'I would love to see you, though I am low on energy tonight—can we take a rain check until [Friday]?',
          vi: 'Mình rất muốn gặp bạn, nhưng tối nay hơi đuối—mình dời sang [thứ Sáu] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'rain check /reɪn tʃek/',
          ipa: '/reɪn tʃek/',
          tip: { vi: 'Bật rõ âm /tʃ/ ở "check": RÊN-chẹk.', en: 'Keep the /tʃ/ crisp in "check".' },
          example: 'rain check · two-way street · quality time',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Are we still on for board games tonight at seven?' },
        { speaker: 'B', text: 'I am so sorry—my week was nonstop, and my social battery is at zero. Can I take a rain check?' },
        { speaker: 'A', text: 'Of course! No worries at all. Rest up tonight.' },
        { speaker: 'B', text: 'Thank you for understanding. How about Saturday afternoon for some real quality time?' },
        { speaker: 'A', text: 'Saturday afternoon works great. See you then!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm câu xin dời hẹn lịch sự có kèm lịch mới cụ thể.', en: 'Record a polite rain-check message with a new proposed time.' },
      ],
      voicePromptEn: 'My social battery is really low tonight—can I take a rain check and treat you to coffee on Saturday instead?',
      voicePromptVi: 'Tối nay pin giao tiếp của mình cạn rồi—cho mình khất sang thứ Bảy mình mời bạn cà phê bù nhé?',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về cách bạn nuôi dưỡng tình bạn!', en: 'Day 5: 90-second monologue on nurturing friendships!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w141d4-q1',
            question: { vi: 'Tại sao người B xin dời buổi chơi board game?', en: 'Why does Speaker B ask to reschedule board games?' },
            options: ['Forgot about a work trip', 'Social battery is at zero after a nonstop week', 'Dislikes board games'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói tuần làm việc liên tục và hết pin giao tiếp.', en: 'Had a nonstop week and zero social battery.' },
          },
          {
            id: 'w141d4-q2',
            question: { vi: 'Hai người hẹn lại vào lúc nào?', en: 'When do they reschedule for?' },
            options: ['Tomorrow morning', 'Saturday afternoon', 'Next month'],
            correctIndex: 1,
            explanation: { vi: 'Chiều thứ Bảy.', en: 'Saturday afternoon.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'friendship-and-networking-monologue',
      title: { vi: 'Bài nói 90 giây: Nuôi dưỡng Tình bạn Trưởng thành', en: '90-Second Talk: Nurturing Adult Friendships' },
      subtitle: { vi: 'Kết nối chủ động, cộng đồng & thời gian chất lượng', en: 'Combine initiative, community, and quality time' },
      goal: {
        vi: 'Trình bày 60–90 giây về cách bạn giữ gìn tình bạn cũ và xây dựng kết nối mới khi trưởng thành.',
        en: 'Deliver a 60–90 second talk on maintaining old friendships and building new ones as an adult.',
      },
      intro: {
        vi: 'Tổng hợp từ vựng Tuần 141 thành một bài nói ấm áp, chân thực về các mối quan hệ của bạn.',
        en: 'Weave Week 141 vocabulary into a warm, authentic reflection on your social life.',
      },
      vocab: [
        { en: 'pick up where we left off', ipa: '/pɪk ʌp wer wiː left ɔːf/', vi: 'nối lại câu chuyện tự nhiên như chưa từng xa', example: 'Good friends always pick up where they left off.', exampleVi: 'Bạn thân luôn có thể nói chuyện tự nhiên như chưa từng xa cách.' },
      ],
      patterns: [
        {
          en: 'As we get older, friendship becomes less about [seeing each other daily] and more about [quality time and effort].',
          vi: 'Khi lớn lên, tình bạn ít phụ thuộc vào [gặp nhau mỗi ngày] mà nằm ở [thời gian chất lượng và sự chủ động].',
        },
      ],
      pronunciation: [
        {
          sound: 'pick up where we left off',
          ipa: '/pɪk ʌp wer wiː left ɔːf/',
          tip: { vi: 'Nối mượt "pi-kʌp" và "lef-tɔːf".', en: 'Link "pi-kup" and "lef-toff" smoothly.' },
          example: 'pick up · drift apart · catch up',
        },
      ],
      audioLines: [
        'As we get older, keeping friendships alive takes more effort because everyone is busy.',
        'I have had a few college friends drift apart, which taught me to take the initiative more often.',
        'Even a quick message to catch up over coffee can keep a bond strong.',
        'To meet new people, I joined a local hobby club where familiar faces give me a sense of belonging.',
        'At the end of the day, friendship is a two-way street built on quality time and honesty.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về tình bạn hoặc cách bạn kết bạn mới.', en: 'Record your 60–90 second talk on friendships or networking.' },
      ],
      voicePromptEn: 'Friendship is a two-way street, so I try to take the initiative to catch up with old friends and join hobby groups.',
      voicePromptVi: 'Tình bạn là con đường hai chiều, nên tôi cố chủ động hẹn hàn huyên với bạn cũ và tham gia nhóm sở thích.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ giao tiếp & kết nối!', en: 'Day 6: Speed Drill on Friendships & Networking!' },
    },
    {
      dayNumber: 6,
      slug: 'week141-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tình bạn & Kết nối mới', en: 'Speed Drill: Friendships & Networking' },
      subtitle: { vi: 'Phản xạ tự nhiên trong 5–6 giây', en: 'Respond naturally in 5–6 seconds' },
      goal: {
        vi: 'Trả lời nhanh các câu hỏi về kết bạn mới, mở lời tại sự kiện và giữ liên lạc.',
        en: 'Respond swiftly on making new friends, networking icebreakers, and rescheduling.',
      },
      intro: {
        vi: 'Sẵn sàng cho 5 câu hỏi phản xạ nhanh về tình bạn và giao tiếp xã hội!',
        en: 'Get ready for 5 quick prompts on adult friendships and networking!',
      },
      vocab: [
        { en: 'social circle', ipa: '/ˈsoʊ.ʃəl ˈsɝː.kəl/', vi: 'vòng tròn bạn bè / các mối quan hệ', example: 'Moving cities meant rebuilding my social circle from scratch.', exampleVi: 'Chuyển thành phố đồng nghĩa với việc xây lại vòng bạn bè từ đầu.' },
      ],
      patterns: [
        {
          en: 'To expand my social circle, I [join clubs / attend meetups].',
          vi: 'Để mở rộng vòng bạn bè, tôi [tham gia câu lạc bộ / đi các buổi gặp gỡ].',
        },
      ],
      pronunciation: [
        {
          sound: 'social circle /ˈsoʊ.ʃəl ˈsɝː.kəl/',
          ipa: '/ˈsoʊ.ʃəl ˈsɝː.kəl/',
          tip: { vi: 'Uốn lưỡi âm /ɝː/ trong "circle": SỚR-kồl.', en: 'Keep /ɝː/ clear in "circle": SUR-kuhl.' },
          example: 'social circle · strike up · rain check',
        },
      ],
      audioLines: [
        'How do you strike up a conversation at a networking event? I ask what brought them there!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To expand my social circle, I joined a weekend club where it is easy to strike up conversations.',
      voicePromptVi: 'Để mở rộng vòng bạn bè, tôi tham gia một câu lạc bộ cuối tuần nơi rất dễ bắt chuyện.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai làm quen bạn mới tại sự kiện cộng đồng!', en: 'Day 7: Role-play meeting someone new at a community event!' },
      speedDrill: [
        {
          id: 'w141-sd1',
          questionEn: 'Why do adult friends sometimes drift apart?',
          questionVi: 'Tại sao bạn bè khi trưởng thành đôi khi dần xa cách?',
          responseSeconds: 5,
          modelAnswerEn: 'Because busy schedules and different life stages make it harder to meet regularly.',
          hintVi: 'Nêu lý do lịch trình bận rộn hoặc khác giai đoạn sống.',
        },
        {
          id: 'w141-sd2',
          questionEn: 'What is an easy way to strike up a conversation at a meetup?',
          questionVi: 'Cách dễ nhất để bắt chuyện tại một buổi meetup là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'You can smile and ask what brought them to the event today.',
          hintVi: 'Dùng "ask what brought them...".',
        },
        {
          id: 'w141-sd3',
          questionEn: 'How do you keep a new professional connection warm?',
          questionVi: 'Bạn giữ ấm một kết nối công việc mới quen như thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I follow up within two days with a short message mentioning what we talked about.',
          hintVi: 'Dùng "follow up within...".',
        },
        {
          id: 'w141-sd4',
          questionEn: 'How do you politely cancel plans when your social battery is low?',
          questionVi: 'Bạn xin hoãn hẹn lịch sự thế nào khi hết pin giao tiếp?',
          responseSeconds: 6,
          modelAnswerEn: 'I am exhausted tonight—can I take a rain check and meet you this weekend instead?',
          hintVi: 'Dùng "take a rain check" và đề xuất lịch mới.',
        },
        {
          id: 'w141-sd5',
          questionEn: 'Where is a great place for adults to meet like-minded people?',
          questionVi: 'Nơi nào tuyệt vời để người lớn gặp gỡ những người cùng chí hướng?',
          responseSeconds: 5,
          modelAnswerEn: 'Hobby clubs, volunteer groups, or weekend sports classes give a great sense of belonging.',
          hintVi: 'Nêu hobby clubs / volunteer groups và "sense of belonging".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week141-roleplay',
      title: { vi: 'Nhập vai: Làm quen bạn mới tại Câu lạc bộ', en: 'Role-Play: Making a New Friend at a Club' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng thành viên mới Priya', en: '8-turn friendly chat with Priya' },
      goal: {
        vi: 'Bắt chuyện tự nhiên, tìm điểm chung và hẹn gặp lại để duy trì kết nối mới.',
        en: 'Break the ice naturally, find shared interests, and suggest a casual follow-up meetup.',
      },
      intro: {
        vi: 'Bạn vừa tham gia buổi gặp mặt đầu tiên của câu lạc bộ đọc sách & chạy bộ cuối tuần. Priya đứng cạnh bạn cũng mới đi lần đầu—hãy bắt chuyện nhé!',
        en: 'You are at your first weekend book-and-run club meetup. Priya next to you is also new—strike up a warm conversation!',
      },
      vocab: [
        { en: 'like-minded', ipa: '/ˌlaɪkˈmaɪn.dɪd/', vi: 'cùng chí hướng, hợp suy nghĩ', example: 'It is refreshing to meet like-minded people on weekends.', exampleVi: 'Thật sảng khoái khi gặp những người cùng chí hướng vào cuối tuần.' },
      ],
      patterns: [
        {
          en: 'It was great clicking with you! Want to grab coffee after next Saturday’s session?',
          vi: 'Nói chuyện hợp với bạn thật đấy! Thứ Bảy sau tập xong đi cà phê nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'like-minded /ˌlaɪkˈmaɪn.dɪd/',
          ipa: '/ˌlaɪkˈmaɪn.dɪd/',
          tip: { vi: 'Nhấn đều 2 tiếng: LAIK-MAIN-địd.', en: 'Stress MIND: lyk-MYN-did.' },
          example: 'like-minded · strike up · catch up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Is this your first time at the weekend club too?' },
        { speaker: 'B', text: 'Yes! I just moved here and wanted to meet like-minded people.' },
        { speaker: 'A', text: 'Awesome—what brought you to the city?' },
        { speaker: 'B', text: 'A new job in marketing. Let us grab coffee after the session!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Priya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Priya and self-rate.' },
      ],
      voicePromptEn: 'I just joined to meet like-minded people outside of work. Want to grab coffee after next week’s session?',
      voicePromptVi: 'Mình mới tham gia để gặp những người cùng chí hướng ngoài giờ làm. Tuần sau tập xong đi cà phê nhé?',
      nextDayTeaser: { vi: 'Tuần 142: Thể thao, Hoạt động ngoài trời & Sở thích sâu!', en: 'Week 142: Sports, Outdoors & Deep Hobbies!' },
      rolePlay: {
        scenario: { vi: 'Làm quen thành viên mới Priya tại một câu lạc bộ cuối tuần.', en: 'Meeting fellow newcomer Priya at a weekend community club.' },
        partnerName: 'Priya',
        learnerRole: 'Chính bạn (Club Member)',
        lines: [
          { speaker: 'partner', en: 'Hey! Have you been coming to this weekend club for a while, or is today your first time?', vi: 'Chào bạn! Bạn tham gia câu lạc bộ cuối tuần này lâu chưa, hay hôm nay cũng là lần đầu?' },
          { speaker: 'learner', en: 'Today is actually my first time too! I wanted to find a sense of belonging outside of work.', vi: 'Hôm nay thật ra cũng là lần đầu của mình! Mình muốn tìm một cộng đồng gắn kết ngoài giờ làm.', hint: { vi: 'Dùng "sense of belonging" hoặc "like-minded people".', en: 'Mention "sense of belonging" or "like-minded people".' } },
          { speaker: 'partner', en: 'Same here! Making friends as an adult takes real effort. What do you do during the week?', vi: 'Mình cũng thế! Kết bạn khi trưởng thành cần chủ động thật. Ngày thường bạn làm công việc gì?' },
          { speaker: 'learner', en: 'I work in tech, and my old college friends have mostly drifted apart, so I decided to take the initiative.', vi: 'Mình làm bên công nghệ, bạn đại học cũ thì phần lớn đã xa cách dần, nên mình quyết định chủ động kết nối mới.', hint: { vi: 'Dùng "drifted apart" và "take the initiative".', en: 'Use "drifted apart" and "take the initiative".' } },
          { speaker: 'partner', en: 'Good for you! Besides this club, what kind of hobbies are you into?', vi: 'Hay quá! Ngoài câu lạc bộ này ra, bạn còn thích sở thích nào khác không?' },
          { speaker: 'learner', en: 'I love hiking, photography, and checking out quiet cafés. How about you?', vi: 'Mình thích leo núi, chụp ảnh và khám phá các quán cà phê yên tĩnh. Còn bạn thì sao?', hint: { vi: 'Chia sẻ 2–3 sở thích và hỏi ngược lại.', en: 'Share 2–3 interests and ask her back.' } },
          { speaker: 'partner', en: 'No way—I love hiking and specialty coffee too! I am glad we started talking.', vi: 'Thật á—mình cũng mê leo núi và cà phê ngon lắm! Vui quá vì đã bắt chuyện với bạn.' },
          { speaker: 'learner', en: 'Me too! Let us swap numbers and catch up over coffee after next Saturday’s meetup.', vi: 'Mình cũng vậy! Trao đổi số điện thoại nhé, thứ Bảy tuần sau gặp xong đi cà phê hàn huyên luôn.', hint: { vi: 'Chủ động hẹn gặp lại bằng "catch up".', en: 'Suggest catching up next week.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w141-c1', label: { vi: 'Bắt chuyện tự nhiên & cởi mở', en: 'Broke the ice warmly and naturally' }, description: { vi: 'Trả lời thân thiện và hỏi ngược lại đối phương.', en: 'Responded warmly and asked follow-up questions.' }, maxPoints: 5 },
        { id: 'w141-c2', label: { vi: 'Dùng đúng từ vựng tình bạn trưởng thành', en: 'Used adult-friendship vocabulary' }, description: { vi: 'Dùng tự nhiên sense of belonging, drift apart, take the initiative, catch up.', en: 'Used key phrases naturally.' }, maxPoints: 5 },
        { id: 'w141-c3', label: { vi: 'Chủ động hẹn kết nối tiếp theo', en: 'Initiated a concrete follow-up' }, description: { vi: 'Đề xuất trao đổi liên hệ hoặc hẹn cà phê cụ thể.', en: 'Proposed swapping contacts or meeting again.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_137_TO_141: LessonDay[] = [
  ...WEEK_137,
  ...WEEK_138,
  ...WEEK_139,
  ...WEEK_140,
  ...WEEK_141,
];
