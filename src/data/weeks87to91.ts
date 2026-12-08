import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_87 = buildWeekLessons({
  weekNumber: 87,
  level: 'Level A2→B1',
  weekTitleVi: 'Cân bằng công việc & Thói quen hiện đại',
  weekTitleEn: 'Work-Life Balance & Modern Habits',
  days: [
    {
      dayNumber: 1,
      slug: 'digital-boundaries-unplugging',
      title: { vi: 'Ranh giới công việc & Thời gian ngắt kết nối', en: 'Setting Boundaries & Unplugging' },
      subtitle: { vi: 'work-life balance, unplug, burn out, set boundaries, commute', en: 'Talk about protecting personal time in a busy schedule' },
      goal: {
        vi: 'Diễn đạt được áp lực công việc hiện đại và cách bạn đặt ranh giới để bảo vệ thời gian cá nhân.',
        en: 'Describe modern work pressures and how you set boundaries to protect personal time.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Level A2→B1! Tuần 87 mở đầu bằng chủ đề rất thực tế: làm sao để không bị kiệt sức (burn out) khi điện thoại và email công việc luôn bám theo mình cả buổi tối.',
        en: 'Welcome to Level A2→B1! Week 87 begins with a modern challenge: how to avoid burnout when work messages follow you home.',
      },
      vocab: [
        { en: 'work-life balance', ipa: '/ˌwɝːk.laɪf ˈbæl.əns/', vi: 'sự cân bằng giữa công việc và cuộc sống', example: 'Remote work makes work-life balance harder if you never close your laptop.', exampleVi: 'Làm việc từ xa khiến việc cân bằng công việc và cuộc sống khó hơn nếu bạn không bao giờ gập máy tính.' },
        { en: 'burn out', ipa: '/ˈbɝːn aʊt/', vi: 'kiệt sức vì làm việc quá tải', example: 'If you keep working twelve hours a day, you will burn out.', exampleVi: 'Nếu bạn cứ làm 12 tiếng mỗi ngày, bạn sẽ kiệt sức đấy.' },
        { en: 'set boundaries', ipa: '/set ˈbaʊn.dɚ.iz/', vi: 'đặt ra ranh giới', example: 'I had to set clear boundaries about answering messages after seven.', exampleVi: 'Tôi đã phải đặt ra ranh giới rõ ràng về việc trả lời tin nhắn sau 7 giờ tối.' },
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'ngắt kết nối khỏi thiết bị điện tử', example: 'I try to unplug from screens for at least an hour before bed.', exampleVi: 'Tôi cố gắng ngắt kết nối khỏi màn hình ít nhất một tiếng trước khi ngủ.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'quãng đường / việc đi lại giữa nhà và chỗ làm', example: 'My daily commute takes forty minutes each way.', exampleVi: 'Việc đi lại hằng ngày của tôi mất 40 phút mỗi chiều.' },
        { en: 'recharge', ipa: '/ˌriːˈtʃɑːrdʒ/', vi: 'nạp lại năng lượng', example: 'A quiet walk in the park helps me recharge after a stressful week.', exampleVi: 'Một buổi đi bộ yên tĩnh ở công viên giúp tôi nạp lại năng lượng sau tuần căng thẳng.' },
      ],
      patterns: [
        {
          en: 'To avoid [burning out], I try to [set boundaries] around [work emails].',
          vi: 'Để tránh [kiệt sức], tôi cố gắng [đặt ranh giới] với [email công việc].',
          note: { vi: 'Sau "avoid" luôn dùng động từ đuôi -ing (gerund).', en: 'Use a gerund (-ing) after "avoid".' },
        },
        {
          en: 'It helps me [recharge] when I [unplug] after [7 p.m.].',
          vi: 'Việc [ngắt kết nối] sau [7 giờ tối] giúp tôi [nạp lại năng lượng].',
        },
        {
          en: 'Working from home saves [commute time], yet it can blur [personal boundaries].',
          vi: 'Làm ở nhà tiết kiệm [thời gian đi lại], nhưng lại dễ làm mờ [ranh giới cá nhân].',
        },
      ],
      pronunciation: [
        {
          sound: 'boundaries /ˈbaʊn.dɚ.iz/',
          ipa: '/ˈbaʊn.dɚ.iz/',
          tip: { vi: 'Nhấn âm đầu BOUN: BAUN-đờ-riz (3 âm tiết, không nuốt âm giữa).', en: 'Stress the first syllable: BOUN-duh-reez.' },
          example: 'boundaries · unplug · recharge',
        },
        {
          sound: 'commute /kəˈmjuːt/',
          ipa: '/kəˈmjuːt/',
          tip: { vi: 'Nhấn âm 2 MUTE với âm /juː/: kờ-MYOOT.', en: 'Stress MUTE with the /juː/ glide: kuh-MYOOT.' },
          example: 'commute · burn out',
        },
      ],
      audioLines: [
        'Lately, I have realized that good work-life balance does not happen by accident.',
        'Working from home saves me an hour of commute time, yet it is easy to keep checking emails at night.',
        'Last year, I nearly burned out because I never turned off my notifications.',
        'Now I set clear boundaries and stop answering work messages after seven.',
        'Putting my phone in another room helps me unplug and truly recharge.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách nối ý với "yet" và cấu trúc "avoid + V-ing".', en: 'Listen to the 5 lines, noting "yet" and "avoid + V-ing".' },
        { vi: 'Thu âm 3 câu nói về cách bạn giữ ranh giới giữa công việc/học tập và nghỉ ngơi.', en: 'Record 3 sentences about how you protect your personal time.' },
      ],
      voicePromptEn: 'To avoid burning out, I set clear boundaries after seven and unplug from screens to recharge.',
      voicePromptVi: 'Để tránh kiệt sức, tôi đặt ranh giới rõ ràng sau 7 giờ và ngắt kết nối màn hình để nạp lại năng lượng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về thói quen số (screen time, doomscrolling & focus)!', en: 'Day 2: Listening to a conversation about screen time and focus!' },
    },
    {
      dayNumber: 2,
      slug: 'screen-time-focus-habits',
      title: { vi: 'Thói quen dùng thiết bị & Sự tập trung', en: 'Screen Time & Staying Focused' },
      subtitle: { vi: 'screen time, notification, distracted, deep focus, productive', en: 'Discuss digital distractions and focus strategies' },
      goal: {
        vi: 'Nghe hiểu các chiến lược giảm thời gian nhìn màn hình và nói về sự tập trung.',
        en: 'Understand strategies for reducing screen time and talk about staying focused.',
      },
      intro: {
        vi: 'Thông báo điện thoại liên tục làm đứt mạch tập trung. Hôm nay bạn sẽ nghe cách hai đồng nghiệp chia sẻ mẹo giảm screen time để làm việc hiệu quả hơn.',
        en: 'Constant notifications break our focus. Today you will hear two coworkers share practical ways to cut down on screen time.',
      },
      vocab: [
        { en: 'screen time', ipa: '/ˈskriːn taɪm/', vi: 'thời gian sử dụng màn hình', example: 'My weekly screen time report shocked me on Sunday.', exampleVi: 'Báo cáo thời gian dùng màn hình tuần vừa rồi làm tôi giật mình.' },
        { en: 'notification', ipa: '/ˌnoʊ.t̬ə.fəˈkeɪ.ʃən/', vi: 'thông báo (trên điện thoại/máy tính)', example: 'I muted group chat notifications during work hours.', exampleVi: 'Tôi đã tắt tiếng thông báo nhóm chat trong giờ làm.' },
        { en: 'distracted', ipa: '/dɪˈstræk.tɪd/', vi: 'bị xao nhãng, mất tập trung', example: 'I get distracted every time my phone lights up.', exampleVi: 'Tôi bị xao nhãng mỗi khi điện thoại sáng màn hình.' },
        { en: 'productive', ipa: '/prəˈdʌk.tɪv/', vi: 'năng suất, hiệu quả', example: 'I am most productive between nine and eleven in the morning.', exampleVi: 'Tôi làm việc năng suất nhất từ 9 đến 11 giờ sáng.' },
        { en: 'take a break', ipa: '/teɪk ə breɪk/', vi: 'nghỉ giải lao ngắn', example: 'Taking a ten-minute break helps me reset my focus.', exampleVi: 'Nghỉ giải lao 10 phút giúp tôi lấy lại sự tập trung.' },
      ],
      patterns: [
        {
          en: 'I get [distracted] whenever [my phone buzzes], so I [mute notifications].',
          vi: 'Tôi hay bị [xao nhãng] mỗi khi [điện thoại rung], nên tôi [tắt thông báo].',
          note: { vi: '"Whenever" = bất cứ khi nào, rất hay dùng khi nói về thói quen.', en: '"Whenever" means every time that.' },
        },
        {
          en: 'I feel much more [productive] when I [focus on one task at a time].',
          vi: 'Tôi thấy [năng suất] hơn hẳn khi [tập trung từng việc một].',
        },
      ],
      pronunciation: [
        {
          sound: 'productive /prəˈdʌk.tɪv/',
          ipa: '/prəˈdʌk.tɪv/',
          tip: { vi: 'Nhấn âm 2 DUC: prờ-DẮK-tiv, âm cuối /v/ khép nhẹ môi trên răng dưới.', en: 'Stress DUC: pruh-DUK-tiv, with a soft /v/ ending.' },
          example: 'productive · distracted · notification',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you checked your phone screen time lately? Mine was almost five hours a day.' },
        { speaker: 'B', text: 'I know that feeling. I used to get distracted whenever a notification popped up.' },
        { speaker: 'A', text: 'What helped you cut it down?' },
        { speaker: 'B', text: 'I turned off all non-essential alerts and put my phone in Do Not Disturb mode until noon.' },
        { speaker: 'A', text: 'That sounds smart. Did it make your mornings more productive?' },
        { speaker: 'B', text: 'Definitely! Now I finish my hardest tasks before lunch and still have energy left.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu bên dưới.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói to 2 câu về khoảng thời gian bạn làm việc/học tập hiệu quả nhất.', en: 'Say 2 sentences about when you are most productive.' },
      ],
      voicePromptEn: 'I get distracted whenever notifications pop up, so I mute my phone to stay productive.',
      voicePromptVi: 'Tôi bị xao nhãng mỗi khi có thông báo, nên tôi tắt tiếng điện thoại để giữ năng suất.',
      nextDayTeaser: { vi: 'Ngày 3: Ngủ đủ, thể dục & Chăm sóc sức khỏe tinh thần!', en: 'Day 3: Sleep, movement, and mental wellness!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w87d2-q1',
            question: { vi: 'Thời gian dùng màn hình của người A gần đây là bao nhiêu?', en: 'What was Speaker A’s daily screen time?' },
            options: ['About two hours', 'Almost five hours', 'Seven hours'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "Mine was almost five hours a day."', en: 'Speaker A says it was almost five hours a day.' },
          },
          {
            id: 'w87d2-q2',
            question: { vi: 'Người B đã làm gì để giảm xao nhãng vào buổi sáng?', en: 'How did Speaker B reduce distractions in the morning?' },
            options: ['Deleted all apps', 'Turned off non-essential alerts until noon', 'Left the phone at work'],
            correctIndex: 1,
            explanation: { vi: 'Người B tắt thông báo không cần thiết và bật chế độ Không làm phiền đến trưa.', en: 'Speaker B turned off non-essential alerts and used Do Not Disturb until noon.' },
          },
          {
            id: 'w87d2-q3',
            question: { vi: 'Kết quả của việc đó là gì?', en: 'What was the result?' },
            options: ['Finishing the hardest tasks before lunch', 'Working later at night', 'Checking emails more often'],
            correctIndex: 0,
            explanation: { vi: 'Người B hoàn thành những việc khó nhất trước bữa trưa.', en: 'Speaker B finishes the hardest tasks before lunch.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sleep-exercise-mental-recharge',
      title: { vi: 'Giấc ngủ, Vận động & Sức khỏe tinh thần', en: 'Sleep, Movement & Mental Recharge' },
      subtitle: { vi: 'prioritize, sleep schedule, wind down, overwhelming, energy level', en: 'Talk about sustainable wellness habits' },
      goal: {
        vi: 'Trình bày được thói quen giữ sức khỏe thể chất và tinh thần trong nhịp sống bận rộn.',
        en: 'Explain how you maintain physical and mental energy in a busy week.',
      },
      intro: {
        vi: 'Cân bằng cuộc sống không chỉ là bớt làm việc, mà còn là biết ưu tiên (prioritize) giấc ngủ và vận động để không bị quá tải.',
        en: 'Work-life balance is not just about working less—it is also about prioritizing sleep and movement.',
      },
      vocab: [
        { en: 'prioritize', ipa: '/praɪˈɔːr.ə.taɪz/', vi: 'ưu tiên', example: 'I am learning to prioritize sleep over late-night TV.', exampleVi: 'Tôi đang học cách ưu tiên giấc ngủ hơn việc xem TV khuya.' },
        { en: 'sleep schedule', ipa: '/sliːp ˈskedʒ.uːl/', vi: 'lịch ngủ nghỉ', example: 'Keeping a regular sleep schedule improves my mood.', exampleVi: 'Giữ lịch ngủ đều đặn giúp tâm trạng tôi tốt hơn.' },
        { en: 'wind down', ipa: '/waɪnd daʊn/', vi: 'thư giãn dần (trước khi ngủ)', example: 'I wind down with herbal tea and a paperback book.', exampleVi: 'Tôi thư giãn cuối ngày với trà thảo mộc và một cuốn sách giấy.' },
        { en: 'overwhelming', ipa: '/ˌoʊ.vɚˈwel.mɪŋ/', vi: 'choáng ngợp, quá tải', example: 'My to-do list felt overwhelming on Monday morning.', exampleVi: 'Danh sách việc cần làm sáng thứ Hai khiến tôi thấy quá tải.' },
        { en: 'energy level', ipa: '/ˈen.ɚ.dʒi ˈlev.əl/', vi: 'mức năng lượng', example: 'A brisk twenty-minute walk boosts my energy level.', exampleVi: 'Đi bộ nhanh 20 phút giúp tăng mức năng lượng của tôi.' },
      ],
      patterns: [
        {
          en: 'When my week feels [overwhelming], I [prioritize] [sleep and short walks].',
          vi: 'Khi tuần làm việc trở nên [quá tải], tôi [ưu tiên] [giấc ngủ và đi bộ ngắn].',
        },
        {
          en: 'Instead of [scrolling in bed], I [wind down by reading].',
          vi: 'Thay vì [lướt điện thoại trên giường], tôi [thư giãn bằng cách đọc sách].',
          note: { vi: 'Cấu trúc "Instead of + V-ing" rất tự nhiên ở trình độ B1 để so sánh lựa chọn.', en: 'Use "Instead of + V-ing" to contrast habits smoothly.' },
        },
      ],
      pronunciation: [
        {
          sound: 'prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn âm 2 OR: prai-ÓR-ờ-taiz.', en: 'Stress OR: pry-OR-uh-tize.' },
          example: 'prioritize · overwhelming · schedule',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You seem much calmer this month even though your project is huge.' },
        { speaker: 'B', text: 'Thanks! When things feel overwhelming, I try to protect my sleep schedule first.' },
        { speaker: 'A', text: 'Do you do anything special before bed?' },
        { speaker: 'B', text: 'Instead of scrolling in bed, I wind down by stretching for ten minutes and reading.' },
        { speaker: 'A', text: 'Has that actually changed your energy level?' },
        { speaker: 'B', text: 'Huge difference! I wake up clearer and rarely need a third cup of coffee.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đúng ý trong phần quiz.', en: 'Listen and answer the quiz questions.' },
        { vi: 'Luyện nói câu có "Instead of + V-ing" về thói quen buổi tối của bạn.', en: 'Practice saying an "Instead of + V-ing" sentence about your evening.' },
      ],
      voicePromptEn: 'Instead of scrolling in bed, I wind down by reading to protect my sleep schedule.',
      voicePromptVi: 'Thay vì lướt điện thoại trên giường, tôi thư giãn bằng cách đọc sách để giữ lịch ngủ.',
      nextDayTeaser: { vi: 'Ngày 4: Nói "không" lịch sự & sắp xếp lại deadline!', en: 'Day 4: Saying no politely & renegotiating deadlines!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn thông tin đúng với đoạn hội thoại.', en: 'Select the accurate details from the audio.' },
        items: [
          {
            id: 'w87d3-q1',
            question: { vi: 'Khi mọi thứ quá tải, người B ưu tiên điều gì đầu tiên?', en: 'What does Speaker B protect first when things feel overwhelming?' },
            options: ['Weekend overtime', 'Sleep schedule', 'Social media time'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I try to protect my sleep schedule first."', en: 'Speaker B protects their sleep schedule first.' },
          },
          {
            id: 'w87d3-q2',
            question: { vi: 'Người B làm gì trước khi ngủ thay vì lướt điện thoại?', en: 'What does Speaker B do before bed instead of scrolling?' },
            options: ['Stretches and reads', 'Drinks coffee', 'Answers emails'],
            correctIndex: 0,
            explanation: { vi: 'Người B giãn cơ 10 phút và đọc sách.', en: 'Speaker B stretches for ten minutes and reads.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'saying-no-politely-at-work',
      title: { vi: 'Từ chối khéo & Thương lượng khối lượng việc', en: 'Saying No Politely & Managing Workload' },
      subtitle: { vi: 'at full capacity, push back, deadline, delegate, realistic', en: 'Communicate workload limits professionally' },
      goal: {
        vi: 'Từ chối thêm việc một cách chuyên nghiệp và đề xuất giải pháp thay thế thực tế.',
        en: 'Turn down extra tasks professionally and propose realistic alternatives.',
      },
      intro: {
        vi: 'Muốn giữ cân bằng công việc, bạn cần biết cách nói "không" mà vẫn giữ thiện cảm. Thay vì nói "No, I cannot", người bản xứ thường nói "I am at full capacity right now, so..."',
        en: 'True work-life balance requires knowing how to say no tactfully while offering a constructive alternative.',
      },
      vocab: [
        { en: 'at full capacity', ipa: '/æt fʊl kəˈpæs.ə.t̬i/', vi: 'đang kín tải, hết công suất', example: 'I would love to help, but I am at full capacity this week.', exampleVi: 'Tôi rất muốn giúp, nhưng tuần này tôi đang kín tải rồi.' },
        { en: 'realistic', ipa: '/ˌriː.əˈlɪs.tɪk/', vi: 'thực tế, khả thi', example: 'Let us set a realistic deadline so the quality stays high.', exampleVi: 'Hãy đặt hạn chót thực tế để chất lượng vẫn đảm bảo.' },
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'lùi lại (lịch, hạn chót)', example: 'Can we push back the review meeting to Thursday?', exampleVi: 'Mình lùi buổi họp rà soát sang thứ Năm được không?' },
        { en: 'delegate', ipa: '/ˈdel.ə.ɡeɪt/', vi: 'giao bớt, phân công việc', example: 'Good managers know when to delegate routine tasks.', exampleVi: 'Quản lý giỏi biết khi nào nên giao bớt việc lặp lại.' },
        { en: 'overcommit', ipa: '/ˌoʊ.vɚ.kəˈmɪt/', vi: 'nhận lời quá sức', example: 'I used to overcommit and regret it every Friday.', exampleVi: 'Trước đây tôi hay nhận lời quá sức rồi thứ Sáu nào cũng hối hận.' },
      ],
      patterns: [
        {
          en: 'I would love to help, but I am [at full capacity] until [Wednesday].',
          vi: 'Tôi rất sẵn lòng hỗ trợ, nhưng tôi đang [kín tải] cho đến [thứ Tư].',
        },
        {
          en: 'Could we [push back the deadline] or [delegate part of it]?',
          vi: 'Mình có thể [lùi hạn chót] hoặc [chia bớt một phần việc] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'capacity /kəˈpæs.ə.t̬i/',
          ipa: '/kəˈpæs.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 PAS: kờ-PÁS-ờ-đi.', en: 'Stress PAS: kuh-PAS-uh-tee.' },
          example: 'capacity · realistic · delegate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, could you take on one more client report before Friday?' },
        { speaker: 'B', text: 'I would love to help, but I am at full capacity until Thursday afternoon.' },
        { speaker: 'A', text: 'Oh, I see. Is there any way we can still hit Friday?' },
        { speaker: 'B', text: 'If we delegate the data charts to Sam, a Friday delivery is realistic. Otherwise, Monday morning works best.' },
        { speaker: 'A', text: 'Delegating the charts makes sense. Thanks for being upfront about your workload.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Đọc to mẫu câu từ chối khéo với giọng bình tĩnh, hợp tác.', en: 'Practice saying the polite refusal with a calm, collaborative tone.' },
      ],
      voicePromptEn: 'I would love to help, but I am at full capacity until Thursday. Could we push back the deadline?',
      voicePromptVi: 'Tôi rất muốn hỗ trợ, nhưng tôi kín tải đến thứ Năm. Mình lùi hạn chót được không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1–2 phút về Cân bằng công việc & Thói quen!', en: 'Day 5: 1–2 minute unscripted monologue on work-life balance!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w87d4-q1',
            question: { vi: 'Tại sao người B chưa thể nhận thêm báo cáo ngay?', en: 'Why cannot Speaker B take on the extra report immediately?' },
            options: ['They are on vacation', 'They are at full capacity until Thursday afternoon', 'They lost the client file'],
            correctIndex: 1,
            explanation: { vi: 'Người B đang kín tải đến chiều thứ Năm.', en: 'Speaker B is at full capacity until Thursday afternoon.' },
          },
          {
            id: 'w87d4-q2',
            question: { vi: 'Người B đề xuất giải pháp nào để kịp thứ Sáu?', en: 'What solution does Speaker B propose to meet Friday?' },
            options: ['Working all night', 'Delegating the data charts to Sam', 'Skipping the review'],
            correctIndex: 1,
            explanation: { vi: 'Giao phần biểu đồ dữ liệu cho Sam làm phụ.', en: 'Delegating the data charts to Sam.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week87-monologue-review',
      title: { vi: 'Tổng hợp: Nói 1–2 phút về Cân bằng cuộc sống', en: 'Review: 1–2 Minute Work-Life Balance Talk' },
      subtitle: { vi: 'Kết nối ranh giới, thói quen số và chăm sóc bản thân', en: 'Unscripted monologue combining Week 87 vocabulary' },
      goal: {
        vi: 'Trình bày mạch lạc trong 1–2 phút về thói quen hiện đại và cách bạn tránh kiệt sức.',
        en: 'Deliver a cohesive 1–2 minute talk on modern habits and avoiding burnout.',
      },
      intro: {
        vi: 'Ngày 5 là lúc bạn xâu chuỗi toàn bộ ý từ Ngày 1–4 thành một bài nói B1 hoàn chỉnh: vấn đề hiện tại → ranh giới đặt ra → kết quả thay đổi.',
        en: 'Combine Days 1–4 into a structured B1 monologue: the challenge, the boundaries you set, and the result.',
      },
      vocab: [
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, duy trì lâu dài được', example: 'I want a sustainable pace instead of sprinting every week.', exampleVi: 'Tôi muốn một nhịp độ bền vững thay vì chạy nước rút mỗi tuần.' },
        { en: 'in the long run', ipa: '/ɪn ðə ˈlɔːŋ rʌn/', vi: 'về lâu dài', example: 'Resting properly makes us sharper in the long run.', exampleVi: 'Nghỉ ngơi đúng cách giúp ta minh mẫn hơn về lâu dài.' },
      ],
      patterns: [
        {
          en: 'In the past, I used to [overcommit], but now I [set boundaries] because [in the long run]...',
          vi: 'Trước đây tôi hay [nhận việc quá sức], nhưng giờ tôi [đặt ranh giới] vì [về lâu dài]...',
        },
      ],
      pronunciation: [
        {
          sound: 'sustainable /səˈsteɪ.nə.bəl/',
          ipa: '/səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nhấn âm 2 STAY: sờ-STAY-nờ-bồl.', en: 'Stress STAY: suh-STAY-nuh-buhl.' },
          example: 'sustainable · in the long run · boundaries',
        },
      ],
      audioLines: [
        'Keeping a healthy work-life balance has become one of my top priorities this year.',
        'In the past, I used to check work messages late at night and nearly burned out.',
        'Now I set clear boundaries by muting notifications after seven and putting my phone away.',
        'Instead of scrolling in bed, I wind down with a book and protect my sleep schedule.',
        'I also try to say no politely when I am at full capacity.',
        'In the long run, a sustainable pace keeps my energy level steady and my work much sharper.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm bố cục 3 phần (Quá khứ → Thay đổi → Kết quả).', en: 'Listen to the model twice to notice the 3-part flow.' },
        { vi: 'Tự nói 60–90 giây không nhìn chữ về thói quen cân bằng cuộc sống của bạn.', en: 'Speak for 60–90 seconds unscripted about your own balance habits.' },
      ],
      voicePromptEn: 'I set clear boundaries after seven, unplug before bed, and keep a sustainable pace in the long run.',
      voicePromptVi: 'Tôi đặt ranh giới rõ ràng sau 7 giờ, ngắt kết nối trước khi ngủ và giữ nhịp độ bền vững về lâu dài.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về thói quen & ranh giới!', en: 'Day 6: Speed Drill on habits & boundaries!' },
    },
    {
      dayNumber: 6,
      slug: 'week87-speed-drill',
      title: { vi: 'Phản xạ nhanh: Work-Life Balance', en: 'Speed Drill: Work-Life Balance' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây ở cấp độ B1', en: 'Respond smoothly within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên khi được hỏi về áp lực công việc, màn hình và ranh giới cá nhân.',
        en: 'Respond naturally to questions about workload, screen time, and boundaries.',
      },
      intro: {
        vi: 'Bật đồng hồ! Mỗi câu trả lời nên có 1 ý chính + 1 lý do hoặc ví dụ ngắn.',
        en: 'Beat the clock! Aim for one clear point plus a brief reason or example.',
      },
      vocab: [
        { en: 'draw the line', ipa: '/drɔː ðə laɪn/', vi: 'vạch ra giới hạn', example: 'I draw the line at working on Sundays.', exampleVi: 'Tôi vạch giới hạn là không làm việc vào Chủ Nhật.' },
      ],
      patterns: [
        {
          en: 'To avoid [burning out], I [draw the line at...] / [make sure to...].',
          vi: 'Để tránh [kiệt sức], tôi [vạch giới hạn ở...] / [đảm bảo rằng...].',
        },
      ],
      pronunciation: [
        {
          sound: 'unplug · burn out · draw the line',
          ipa: '/ʌnˈplʌɡ · ˈbɝːn aʊt · drɔː ðə laɪn/',
          tip: { vi: 'Nối mượt "burn out" (/bɝːn_aʊt/).', en: 'Link "burn out" smoothly.' },
          example: 'unplug · burn out · draw the line',
        },
      ],
      audioLines: [
        'How do you unplug after work? I leave my laptop in my bag and go for a walk!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I draw the line at checking emails in bed so I can recharge properly.',
      voicePromptVi: 'Tôi vạch giới hạn không kiểm tra email trên giường để có thể nạp lại năng lượng đúng nghĩa.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi với quản lý/đồng nghiệp về khối lượng việc!', en: 'Day 7: Role-play negotiating workload and boundaries!' },
      speedDrill: [
        {
          id: 'w87-sd1',
          questionEn: 'How do you usually unplug after a long workday?',
          questionVi: 'Bạn thường ngắt kết nối thế nào sau một ngày làm việc dài?',
          responseSeconds: 5,
          modelAnswerEn: 'I mute my notifications after seven and go for a quick walk to recharge.',
          hintVi: 'Dùng "mute notifications" hoặc "unplug".',
        },
        {
          id: 'w87-sd2',
          questionEn: 'What distracts you most when you need deep focus?',
          questionVi: 'Điều gì làm bạn xao nhãng nhất khi cần tập trung sâu?',
          responseSeconds: 4,
          modelAnswerEn: 'I get distracted whenever group chats buzz, so I turn on Do Not Disturb.',
          hintVi: 'Dùng "I get distracted whenever...".',
        },
        {
          id: 'w87-sd3',
          questionEn: 'How do you wind down before going to sleep?',
          questionVi: 'Bạn thư giãn thế nào trước khi đi ngủ?',
          responseSeconds: 5,
          modelAnswerEn: 'Instead of scrolling in bed, I drink herbal tea and read for twenty minutes.',
          hintVi: 'Dùng "Instead of + V-ing, I wind down by...".',
        },
        {
          id: 'w87-sd4',
          questionEn: 'What do you say when someone gives you extra work at full capacity?',
          questionVi: 'Bạn nói sao khi được giao thêm việc lúc đang kín tải?',
          responseSeconds: 5,
          modelAnswerEn: 'I would love to help, but I am at full capacity until Thursday. Can we push back the deadline?',
          hintVi: 'Dùng "at full capacity" và "push back".',
        },
        {
          id: 'w87-sd5',
          questionEn: 'Why is work-life balance important in the long run?',
          questionVi: 'Tại sao cân bằng công việc và cuộc sống lại quan trọng về lâu dài?',
          responseSeconds: 5,
          modelAnswerEn: 'Because it prevents burnout and keeps our energy level sustainable.',
          hintVi: 'Dùng "burnout" hoặc "sustainable".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week87-roleplay',
      title: { vi: 'Nhập vai: Thương lượng khối lượng việc & Giờ nghỉ', en: 'Role-Play: Workload & Boundaries Check-In' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng trưởng nhóm Alex', en: '8-turn check-in with team lead Alex' },
      goal: {
        vi: 'Trao đổi thẳng thắn, lịch sự với trưởng nhóm về tải công việc và ranh giới ngoài giờ.',
        en: 'Discuss workload, realistic deadlines, and after-hours boundaries constructively.',
      },
      intro: {
        vi: 'Trong buổi trao đổi nhanh, trưởng nhóm Alex hỏi thăm tiến độ và muốn giao thêm việc. Hãy giữ thái độ hợp tác nhưng bảo vệ ranh giới hợp lý nhé!',
        en: 'During a quick check-in, your team lead Alex asks about your workload and mentions an urgent request.',
      },
      vocab: [
        { en: 'check-in', ipa: '/ˈtʃek.ɪn/', vi: 'buổi trao đổi nhanh cập nhật tiến độ', example: 'Our weekly check-in only takes fifteen minutes.', exampleVi: 'Buổi cập nhật tiến độ hằng tuần chỉ mất 15 phút.' },
      ],
      patterns: [
        {
          en: 'Right now I am [at full capacity], so a [realistic] option would be...',
          vi: 'Hiện tại tôi đang [kín tải], nên phương án [khả thi] sẽ là...',
        },
      ],
      pronunciation: [
        {
          sound: 'realistic · capacity · boundaries',
          ipa: '/ˌriː.əˈlɪs.tɪk · kəˈpæs.ə.t̬i · ˈbaʊn.dɚ.iz/',
          tip: { vi: 'Giữ giọng bình tĩnh, nhấn rõ các từ khóa giải pháp.', en: 'Keep a calm tone and stress key solution words.' },
          example: 'realistic · capacity · boundaries',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, thanks for hopping on this quick check-in. How is your workload looking this week?' },
        { speaker: 'B', text: 'Pretty full, honestly. I am wrapping up two client decks, so I am at full capacity until Thursday.' },
        { speaker: 'A', text: 'Got it. Could we push the extra summary to Friday afternoon instead?' },
        { speaker: 'B', text: 'Friday afternoon is realistic, especially if we keep after-hours messages only for true emergencies.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Alex và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'I am at full capacity until Thursday, so Friday afternoon is a realistic deadline.',
      voicePromptVi: 'Tôi đang kín tải đến thứ Năm, nên chiều thứ Sáu là hạn chót khả thi.',
      nextDayTeaser: { vi: 'Tuần 88: Giới thiệu bản thân & Nền tảng chuyên sâu (A2→B1)!', en: 'Week 88: In-Depth Self-Introduction & Background!' },
      rolePlay: {
        scenario: { vi: 'Buổi check-in với trưởng nhóm Alex về khối lượng việc và ranh giới ngoài giờ.', en: 'Workload and boundaries check-in with team lead Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for making time for a quick check-in. How are you feeling about your workload this week?', vi: 'Chào bạn! Cảm ơn đã dành thời gian trao đổi nhanh. Tuần này bạn thấy khối lượng công việc thế nào?' },
          { speaker: 'learner', en: 'Thanks, Alex. Honestly, I am at full capacity until Thursday because of the two client reports.', vi: 'Cảm ơn Alex. Thật lòng là mình đang kín tải đến thứ Năm vì hai báo cáo khách hàng.', hint: { vi: 'Dùng "at full capacity" và nêu lý do cụ thể.', en: 'Use "at full capacity" with a clear reason.' } },
          { speaker: 'partner', en: 'Good to know. Someone asked if you could also draft a new proposal by tomorrow evening.', vi: 'May quá bạn báo sớm. Có người hỏi bạn có soạn thêm bản đề xuất mới trước tối mai được không.' },
          { speaker: 'learner', en: 'I would love to help, but tomorrow is not realistic. Could we push back the deadline to Friday or delegate part of it?', vi: 'Mình rất muốn hỗ trợ, nhưng ngày mai thì không khả thi. Mình lùi hạn sang thứ Sáu hoặc chia bớt một phần được không?', hint: { vi: 'Từ chối khéo + đề xuất "push back" hoặc "delegate".', en: 'Politely decline and suggest pushing back or delegating.' } },
          { speaker: 'partner', en: 'Friday works. Also, I noticed you were replying to chats at 10 p.m. yesterday—everything okay?', vi: 'Thứ Sáu ổn nhé. À hôm qua mình thấy bạn vẫn trả lời chat lúc 10 giờ tối—mọi thứ ổn chứ?' },
          { speaker: 'learner', en: 'I realized I was getting distracted and close to burning out, so I am setting stricter boundaries after seven.', vi: 'Mình nhận ra mình hơi quá tải và dễ kiệt sức, nên mình đang đặt ranh giới chặt hơn sau 7 giờ tối.', hint: { vi: 'Dùng "burn out" và "set boundaries".', en: 'Use "burn out" and "set boundaries".' } },
          { speaker: 'partner', en: 'I totally support that. How are you planning to recharge outside of work?', vi: 'Mình hoàn toàn ủng hộ. Ngoài giờ làm bạn định nạp lại năng lượng thế nào?' },
          { speaker: 'learner', en: 'I am muting notifications at night and winding down with a book instead of scrolling in bed.', vi: 'Mình tắt thông báo buổi tối và thư giãn bằng sách thay vì lướt điện thoại trên giường.', hint: { vi: 'Dùng "mute notifications" và "wind down".', en: 'Use "mute notifications" and "wind down".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w87-c1', label: { vi: 'Từ chối khéo & đề xuất giải pháp thực tế', en: 'Polite refusal & realistic alternative' }, description: { vi: 'Dùng được "at full capacity", "realistic", "push back" hoặc "delegate".', en: 'Used capacity/deadline negotiation phrases naturally.' }, maxPoints: 5 },
        { id: 'w87-c2', label: { vi: 'Diễn đạt rõ ranh giới & thói quen phục hồi', en: 'Clear boundaries & recharge habits' }, description: { vi: 'Nêu được cách ngắt kết nối và giữ nhịp độ bền vững.', en: 'Explained unplugging and wind-down habits clearly.' }, maxPoints: 5 },
        { id: 'w87-c3', label: { vi: 'Ngữ điệu bình tĩnh, hợp tác & phát âm rõ', en: 'Calm, collaborative tone & clear pronunciation' }, description: { vi: 'Phát âm chuẩn "boundaries", "capacity", "realistic".', en: 'Accurate stress and natural delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_88 = buildWeekLessons({
  weekNumber: 88,
  level: 'Level A2→B1',
  weekTitleVi: 'Giới thiệu bản thân & Nền tảng chuyên sâu',
  weekTitleEn: 'In-Depth Self-Introduction & Background',
  days: [
    {
      dayNumber: 1,
      slug: 'personal-story-background-intro',
      title: { vi: 'Giới thiệu nền tảng & Hành trình cá nhân', en: 'Sharing Your Background & Journey' },
      subtitle: { vi: 'originally from, raise, background, specialize in, currently', en: 'Go beyond basic name-and-job introductions' },
      goal: {
        vi: 'Giới thiệu bản thân có chiều sâu: quê quán, quá trình trưởng thành, chuyên môn và định hướng hiện tại.',
        en: 'Introduce yourself with depth: origin, upbringing, expertise, and current focus.',
      },
      intro: {
        vi: 'Ở trình độ B1, câu giới thiệu không chỉ dừng ở "My name is... I am a...". Bạn sẽ kể được câu chuyện ngắn về nơi mình lớn lên và con đường dẫn tới công việc hiện tại.',
        en: 'At B1, introductions go beyond your name and job title—you connect where you come from with what you do today.',
      },
      vocab: [
        { en: 'originally from', ipa: '/əˈrɪdʒ.ən.əl.i frʌm/', vi: 'quê gốc ở, ban đầu đến từ', example: 'I am originally from Da Nang, though I live in Ho Chi Minh City now.', exampleVi: 'Tôi quê gốc ở Đà Nẵng, dù hiện tại sống ở TP.HCM.' },
        { en: 'background', ipa: '/ˈbæk.ɡraʊnd/', vi: 'nền tảng (học vấn, gia đình, kinh nghiệm)', example: 'I have a background in graphic design and marketing.', exampleVi: 'Tôi có nền tảng về thiết kế đồ họa và tiếp thị.' },
        { en: 'specialize in', ipa: '/ˈspeʃ.əl.aɪz ɪn/', vi: 'chuyên sâu về', example: 'I specialize in helping small brands build their websites.', exampleVi: 'Tôi chuyên sâu giúp các thương hiệu nhỏ xây dựng website.' },
        { en: 'currently', ipa: '/ˈkɝː.ənt.li/', vi: 'hiện tại, hiện nay', example: 'Currently, I am leading a small team of four.', exampleVi: 'Hiện tại tôi đang dẫn dắt một nhóm nhỏ bốn người.' },
        { en: 'raise', ipa: '/reɪz/', vi: 'nuôi nấng, lớn lên (be raised)', example: 'I was raised in a coastal town by my grandparents.', exampleVi: 'Tôi lớn lên ở một thị trấn ven biển cùng ông bà.' },
        { en: 'transition', ipa: '/trænˈzɪʃ.ən/', vi: 'sự chuyển hướng, chuyển tiếp', example: 'My transition from teaching to tech took two years.', exampleVi: 'Quá trình chuyển hướng từ dạy học sang công nghệ của tôi mất hai năm.' },
      ],
      patterns: [
        {
          en: 'I am [originally from] [city], and I have a [background] in [field].',
          vi: 'Tôi [quê gốc ở] [thành phố], và tôi có [nền tảng] về [lĩnh vực].',
        },
        {
          en: 'Currently, I [specialize in] [area], which I really enjoy because...',
          vi: 'Hiện tại tôi [chuyên sâu về] [mảng], việc này tôi rất thích vì...',
          note: { vi: 'Dùng "which" để mở rộng lý do giúp câu giới thiệu nghe mượt và đạt chuẩn B1.', en: 'Using "which" to add a reason elevates your sentence to B1.' },
        },
      ],
      pronunciation: [
        {
          sound: 'originally /əˈrɪdʒ.ən.əl.i/',
          ipa: '/əˈrɪdʒ.ən.əl.i/',
          tip: { vi: 'Nhấn âm 2 RI: ờ-RÍJ-ờ-nờ-li.', en: 'Stress RI: uh-RIJ-uh-nuh-lee.' },
          example: 'originally · background · specialize',
        },
        {
          sound: 'currently /ˈkɝː.ənt.li/',
          ipa: '/ˈkɝː.ənt.li/',
          tip: { vi: 'Âm đầu /kɝː/ cong lưỡi rõ: KỚR-rầnt-li.', en: 'Keep the /ɝː/ r-colored vowel clear: KUR-uhnt-lee.' },
          example: 'currently · transition',
        },
      ],
      audioLines: [
        'Hi everyone, I am Minh, and I am originally from Hue.',
        'I was raised in a family of teachers, which shaped how I communicate today.',
        'I have a background in business, though I made a transition into product design three years ago.',
        'Currently, I work at a mid-sized studio and specialize in mobile apps.',
        'Outside of work, I love photography and weekend cycling.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách nối "quê quán → nền tảng → hiện tại".', en: 'Listen to the 5 lines, noting the origin → background → current flow.' },
        { vi: 'Thu âm 3–4 câu giới thiệu nền tảng của chính bạn.', en: 'Record a 3–4 sentence introduction about your own background.' },
      ],
      voicePromptEn: 'I am originally from Hue, I have a background in business, and currently I specialize in mobile apps.',
      voicePromptVi: 'Tôi quê gốc ở Huế, có nền tảng kinh doanh và hiện tại chuyên sâu về ứng dụng di động.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phỏng vấn về kinh nghiệm & điểm mạnh bản thân!', en: 'Day 2: Listening to a talk about strengths and career path!' },
    },
    {
      dayNumber: 2,
      slug: 'strengths-values-passions',
      title: { vi: 'Điểm mạnh, Giá trị & Điều truyền cảm hứng', en: 'Strengths, Values & What Drives You' },
      subtitle: { vi: 'passionate about, detail-oriented, collaborate, motivate, strength', en: 'Articulate your strengths naturally without sounding scripted' },
      goal: {
        vi: 'Nghe hiểu và diễn đạt được điểm mạnh cá nhân kèm dẫn chứng thực tế.',
        en: 'Understand and express personal strengths backed by real examples.',
      },
      intro: {
        vi: 'Khi đi phỏng vấn hoặc kết nối chuyên môn, nói "I am hardworking" hơi chung chung. Người bản xứ thường ghép một tính từ cụ thể với một ví dụ ngắn.',
        en: 'In networking or interviews, pairing a specific strength with a short example sounds far more convincing than generic adjectives.',
      },
      vocab: [
        { en: 'passionate about', ipa: '/ˈpæʃ.ən.ət əˈbaʊt/', vi: 'đam mê, tâm huyết về', example: 'I am passionate about making complex tools simple for users.', exampleVi: 'Tôi tâm huyết với việc làm cho công cụ phức tạp trở nên đơn giản với người dùng.' },
        { en: 'detail-oriented', ipa: '/ˈdiː.teɪl ˌɔːr.i.en.tɪd/', vi: 'tỉ mỉ, chú trọng chi tiết', example: 'Being detail-oriented helps me catch small errors early.', exampleVi: 'Sự tỉ mỉ giúp tôi phát hiện lỗi nhỏ từ sớm.' },
        { en: 'collaborate', ipa: '/kəˈlæb.ə.reɪt/', vi: 'phối hợp, cộng tác', example: 'I enjoy collaborating with people from different departments.', exampleVi: 'Tôi thích cộng tác với mọi người từ nhiều phòng ban khác nhau.' },
        { en: 'motivate', ipa: '/ˈmoʊ.t̬ə.veɪt/', vi: 'tạo động lực', example: 'Seeing real customer feedback motivates me every day.', exampleVi: 'Thấy phản hồi thật từ khách hàng tạo động lực cho tôi mỗi ngày.' },
        { en: 'adaptable', ipa: '/əˈdæp.tə.bəl/', vi: 'dễ thích nghi, linh hoạt', example: 'Moving cities taught me to be adaptable under pressure.', exampleVi: 'Việc chuyển thành phố dạy tôi cách thích nghi dưới áp lực.' },
      ],
      patterns: [
        {
          en: 'One of my biggest strengths is being [detail-oriented], which helps me [catch mistakes early].',
          vi: 'Một trong những điểm mạnh nhất của tôi là [tỉ mỉ], điều này giúp tôi [bắt lỗi từ sớm].',
        },
        {
          en: 'What [motivates] me most is [collaborating on meaningful projects].',
          vi: 'Điều [tạo động lực] cho tôi nhất là [cộng tác trong những dự án có ý nghĩa].',
        },
      ],
      pronunciation: [
        {
          sound: 'collaborate /kəˈlæb.ə.reɪt/',
          ipa: '/kəˈlæb.ə.reɪt/',
          tip: { vi: 'Nhấn âm 2 LAB: kờ-LÁB-ờ-reit.', en: 'Stress LAB: kuh-LAB-uh-rayt.' },
          example: 'collaborate · adaptable · passionate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, what would you say is your biggest strength at work?' },
        { speaker: 'B', text: 'I would say I am quite adaptable and calm when plans change at the last minute.' },
        { speaker: 'A', text: 'Can you share a quick example?' },
        { speaker: 'B', text: 'Sure! Last month our venue canceled two days before an event, and I helped collaborate with three vendors to relocate everything smoothly.' },
        { speaker: 'A', text: 'Impressive! What motivates you most in your role?' },
        { speaker: 'B', text: 'I am really passionate about solving practical problems with a supportive team.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz items.' },
        { vi: 'Nói to 2 câu về điểm mạnh của bạn kèm 1 ví dụ ngắn.', en: 'Say 2 sentences about one strength with a brief example.' },
      ],
      voicePromptEn: 'One of my strengths is being adaptable, and I am passionate about collaborating with a great team.',
      voicePromptVi: 'Một trong những điểm mạnh của tôi là sự linh hoạt, và tôi đam mê cộng tác với một đội ngũ tuyệt vời.',
      nextDayTeaser: { vi: 'Ngày 3: Kể về mục tiêu tương lai & kỹ năng đang trau dồi!', en: 'Day 3: Talking about future goals and skills you are building!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w88d2-q1',
            question: { vi: 'Điểm mạnh người B tự nhận là gì?', en: 'What strength does Speaker B mention?' },
            options: ['Working alone silently', 'Being adaptable and calm', 'Memorizing numbers'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói mình khá linh hoạt (adaptable) và bình tĩnh khi kế hoạch đổi phút chót.', en: 'Speaker B says they are adaptable and calm when plans change.' },
          },
          {
            id: 'w88d2-q2',
            question: { vi: 'Sự cố tháng trước là gì?', en: 'What happened last month?' },
            options: ['A venue canceled two days before an event', 'A flight was delayed', 'The office lost power'],
            correctIndex: 0,
            explanation: { vi: 'Địa điểm tổ chức hủy trước sự kiện 2 ngày.', en: 'The venue canceled two days before an event.' },
          },
          {
            id: 'w88d2-q3',
            question: { vi: 'Điều gì tạo động lực cho người B?', en: 'What motivates Speaker B?' },
            options: ['Traveling every week', 'Solving practical problems with a supportive team', 'Working overtime'],
            correctIndex: 1,
            explanation: { vi: 'Giải quyết vấn đề thực tế cùng một đội ngũ hỗ trợ nhau.', en: 'Solving practical problems with a supportive team.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'future-goals-personal-growth',
      title: { vi: 'Mục tiêu sắp tới & Định hướng phát triển', en: 'Future Goals & Personal Growth' },
      subtitle: { vi: 'aim to, broaden, step out of my comfort zone, long-term, mentor', en: 'Share where you are heading next' },
      goal: {
        vi: 'Trình bày được mục tiêu ngắn hạn, dài hạn và kỹ năng bạn đang chủ động học thêm.',
        en: 'Describe your short-term and long-term goals and skills you are actively building.',
      },
      intro: {
        vi: 'Một bài giới thiệu hay luôn kết thúc bằng hướng đi tương lai. Hôm nay bạn học các cụm tự nhiên như "aim to" hay "step out of my comfort zone".',
        en: 'A strong introduction ends with where you are heading next. Today covers natural phrases like "aim to" and "step out of my comfort zone".',
      },
      vocab: [
        { en: 'aim to', ipa: '/eɪm tuː/', vi: 'đặt mục tiêu, hướng tới', example: 'I aim to lead a regional project within the next year.', exampleVi: 'Tôi đặt mục tiêu dẫn dắt một dự án khu vực trong năm tới.' },
        { en: 'broaden', ipa: '/ˈbrɔː.dən/', vi: 'mở rộng (tầm nhìn, kỹ năng)', example: 'Reading widely helps me broaden my perspective.', exampleVi: 'Đọc rộng giúp tôi mở rộng góc nhìn.' },
        { en: 'comfort zone', ipa: '/ˈkʌm.fɚt zoʊn/', vi: 'vùng an toàn', example: 'Speaking English at meetups pushed me out of my comfort zone.', exampleVi: 'Nói tiếng Anh ở các buổi giao lưu đã đẩy tôi ra khỏi vùng an toàn.' },
        { en: 'long-term', ipa: '/ˌlɔːŋˈtɝːm/', vi: 'dài hạn', example: 'My long-term goal is to start my own small consultancy.', exampleVi: 'Mục tiêu dài hạn của tôi là mở công ty tư vấn nhỏ của riêng mình.' },
        { en: 'take on', ipa: '/teɪk ɑːn/', vi: 'đảm nhận (trách nhiệm, thử thách)', example: 'I am ready to take on more responsibility this quarter.', exampleVi: 'Tôi sẵn sàng đảm nhận thêm trách nhiệm trong quý này.' },
      ],
      patterns: [
        {
          en: 'In the near future, I [aim to] [improve my public speaking] and [broaden] my skills.',
          vi: 'Trong tương lai gần, tôi [đặt mục tiêu] [cải thiện khả năng nói trước đám đông] và [mở rộng] kỹ năng.',
        },
        {
          en: 'I want to [step out of my comfort zone] by [taking on] [international clients].',
          vi: 'Tôi muốn [bước ra khỏi vùng an toàn] bằng cách [đảm nhận] [khách hàng quốc tế].',
        },
      ],
      pronunciation: [
        {
          sound: 'broaden /ˈbrɔː.dən/',
          ipa: '/ˈbrɔː.dən/',
          tip: { vi: 'Âm /ɔː/ tròn miệng: BRÓ-đần (2 âm tiết).', en: 'Open rounded vowel: BRAW-duhn.' },
          example: 'broaden · comfort zone · long-term',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Where do you see yourself growing over the next couple of years?' },
        { speaker: 'B', text: 'In the near future, I aim to broaden my management skills and take on bigger projects.' },
        { speaker: 'A', text: 'That sounds ambitious! Anything outside of work?' },
        { speaker: 'B', text: 'Yes, I want to step out of my comfort zone by speaking at local community workshops.' },
        { speaker: 'A', text: 'What is your long-term vision?' },
        { speaker: 'B', text: 'Long-term, I hope to mentor younger designers and build a creative studio.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen to the conversation and complete the quiz.' },
        { vi: 'Thu âm 2 câu về mục tiêu 1–2 năm tới của bạn.', en: 'Record 2 sentences about your goals for the next year or two.' },
      ],
      voicePromptEn: 'I aim to broaden my skills and step out of my comfort zone by taking on bigger projects.',
      voicePromptVi: 'Tôi đặt mục tiêu mở rộng kỹ năng và bước ra khỏi vùng an toàn bằng cách nhận những dự án lớn hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Bắt chuyện & Giới thiệu tự nhiên ở sự kiện networking!', en: 'Day 4: Natural small talk and intros at networking events!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the accurate details.' },
        items: [
          {
            id: 'w88d3-q1',
            question: { vi: 'Mục tiêu gần của người B trong công việc là gì?', en: 'What is Speaker B’s near-future work goal?' },
            options: ['Changing careers completely', 'Broadening management skills and taking on bigger projects', 'Retiring early'],
            correctIndex: 1,
            explanation: { vi: 'Người B muốn mở rộng kỹ năng quản lý và nhận dự án lớn hơn.', en: 'Broadening management skills and taking on bigger projects.' },
          },
          {
            id: 'w88d3-q2',
            question: { vi: 'Về dài hạn, người B hy vọng làm gì?', en: 'What is Speaker B’s long-term vision?' },
            options: ['Mentoring younger designers and building a studio', 'Moving abroad permanently', 'Teaching math'],
            correctIndex: 0,
            explanation: { vi: 'Dẫn dắt các nhà thiết kế trẻ và xây dựng một studio sáng tạo.', en: 'Mentoring younger designers and building a creative studio.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'networking-elevator-pitch',
      title: { vi: 'Giới thiệu nhanh tại sự kiện Networking', en: 'Natural Elevator Pitch & Networking' },
      subtitle: { vi: 'in a nutshell, cross paths, connect, based in, looking into', en: 'Deliver a warm 30-second introduction' },
      goal: {
        vi: 'Tóm gọn câu chuyện bản thân trong 30 giây một cách thân thiện, tự nhiên và mở đường cho câu hỏi tiếp theo.',
        en: 'Deliver a friendly 30-second intro that invites natural conversation.',
      },
      intro: {
        vi: 'Tại hội thảo hay buổi gặp mặt, người nghe không cần nghe CV dài dòng. Họ thích một bản tóm tắt gọn gàng ("in a nutshell") kèm một câu hỏi gợi mở.',
        en: 'At meetups or conferences, people love a concise summary ("in a nutshell") followed by a friendly question.',
      },
      vocab: [
        { en: 'in a nutshell', ipa: '/ɪn ə ˈnʌt.ʃel/', vi: 'nói tóm lại, ngắn gọn là', example: 'In a nutshell, I help cafés tell their story online.', exampleVi: 'Nói ngắn gọn là tôi giúp các quán cà phê kể câu chuyện của họ trên mạng.' },
        { en: 'based in', ipa: '/beɪst ɪn/', vi: 'đặt trụ sở / sinh sống làm việc tại', example: 'I am based in Hanoi, though I travel to Saigon often.', exampleVi: 'Tôi làm việc tại Hà Nội, dù hay vào Sài Gòn công tác.' },
        { en: 'looking into', ipa: '/ˈlʊk.ɪŋ ˈɪn.tuː/', vi: 'đang tìm hiểu về', example: 'Right now I am looking into AI tools for education.', exampleVi: 'Hiện tại tôi đang tìm hiểu về công cụ AI cho giáo dục.' },
        { en: 'cross paths', ipa: '/krɔːs pæðz/', vi: 'tình cờ gặp gỡ / có dịp làm việc cùng', example: 'I am glad we finally crossed paths at this workshop!', exampleVi: 'Rất vui vì cuối cùng mình cũng có dịp gặp nhau ở buổi workshop này!' },
        { en: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/', vi: 'giữ liên lạc', example: 'Let us keep in touch on LinkedIn after today.', exampleVi: 'Sau hôm nay mình giữ liên lạc qua LinkedIn nhé.' },
      ],
      patterns: [
        {
          en: 'I am [based in] [city], and [in a nutshell], I [help teams...].',
          vi: 'Tôi hiện [làm việc tại] [thành phố], và [nói ngắn gọn là] tôi [hỗ trợ các nhóm...].',
        },
        {
          en: 'Lately I have been [looking into] [new field]. What brings you here today?',
          vi: 'Dạo này tôi đang [tìm hiểu về] [lĩnh vực mới]. Điều gì đưa bạn tới đây hôm nay thế?',
        },
      ],
      pronunciation: [
        {
          sound: 'in a nutshell /ɪn ə ˈnʌt.ʃel/',
          ipa: '/ɪn ə ˈnʌt.ʃel/',
          tip: { vi: 'Nối "in a" thành /ɪnə/, nhấn mạnh NUT: in-ờ-NẮT-shel.', en: 'Link "in a" smoothly and stress NUT.' },
          example: 'in a nutshell · based in · keep in touch',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi there! I am Claire. What brings you to this design meetup?' },
        { speaker: 'B', text: 'Nice to meet you, Claire! I am Linh. I am based in Ho Chi Minh City.' },
        { speaker: 'A', text: 'Oh, cool! What kind of work do you do?' },
        { speaker: 'B', text: 'In a nutshell, I design learning apps for kids, and lately I have been looking into voice features.' },
        { speaker: 'A', text: 'That sounds fascinating! I am glad our paths crossed today.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Nói bản giới thiệu 30 giây dùng "based in" và "in a nutshell".', en: 'Practice a 30-second intro using "based in" and "in a nutshell".' },
      ],
      voicePromptEn: 'I am based in Ho Chi Minh City, and in a nutshell, I help small businesses grow online.',
      voicePromptVi: 'Tôi sống và làm việc ở TP.HCM, nói ngắn gọn là tôi giúp các doanh nghiệp nhỏ phát triển trực tuyến.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1–2 phút giới thiệu bản thân chuyên sâu!', en: 'Day 5: 1–2 minute in-depth self-introduction monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w88d4-q1',
            question: { vi: 'Linh hiện đang sống và làm việc ở đâu?', en: 'Where is Linh based?' },
            options: ['Da Nang', 'Ho Chi Minh City', 'Hanoi'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "I am based in Ho Chi Minh City."', en: 'Linh is based in Ho Chi Minh City.' },
          },
          {
            id: 'w88d4-q2',
            question: { vi: 'Gần đây Linh đang tìm hiểu thêm về mảng nào?', en: 'What has Linh been looking into lately?' },
            options: ['Voice features for learning apps', 'Coffee roasting', 'Real estate'],
            correctIndex: 0,
            explanation: { vi: 'Linh đang tìm hiểu tính năng giọng nói cho ứng dụng học tập.', en: 'Voice features for kids’ learning apps.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week88-monologue-review',
      title: { vi: 'Tổng hợp: Giới thiệu bản thân 90 giây', en: 'Review: 90-Second In-Depth Introduction' },
      subtitle: { vi: 'Quê quán → Nền tảng → Điểm mạnh → Mục tiêu', en: 'Origin → Background → Strengths → Future Goals' },
      goal: {
        vi: 'Tự tin giới thiệu bản thân 1–2 phút liền mạch cho buổi phỏng vấn hoặc gặp mặt đối tác.',
        en: 'Deliver a confident 1–2 minute self-introduction for interviews or networking.',
      },
      intro: {
        vi: 'Ghép 4 mảnh ghép của Tuần 88 thành một bài giới thiệu hoàn chỉnh. Nghe bài mẫu trước rồi tự kể câu chuyện của bạn nhé!',
        en: 'Combine all four pieces of Week 88 into one cohesive introduction. Listen to the model, then tell your own story.',
      },
      vocab: [
        { en: 'along the way', ipa: '/əˈlɔːŋ ðə weɪ/', vi: 'trong suốt chặng đường đó', example: 'I learned a lot about teamwork along the way.', exampleVi: 'Tôi đã học được rất nhiều về làm việc nhóm trong chặng đường đó.' },
      ],
      patterns: [
        {
          en: 'I am originally from..., I have a background in..., one of my strengths is..., and right now I aim to...',
          vi: 'Tôi quê gốc ở..., có nền tảng về..., một điểm mạnh của tôi là..., và hiện tại tôi hướng tới...',
        },
      ],
      pronunciation: [
        {
          sound: 'originally · background · adaptable · aim to',
          ipa: '/əˈrɪdʒ.ən.əl.i · ˈbæk.ɡraʊnd · əˈdæp.tə.bəl · eɪm tuː/',
          tip: { vi: 'Ngắt nhịp nhẹ ở dấu phẩy để người nghe kịp tiếp nhận thông tin.', en: 'Pause briefly at commas so listeners absorb each part.' },
          example: 'originally · background · adaptable · aim to',
        },
      ],
      audioLines: [
        'Hi, I am Nam. I am originally from Hai Phong, though I have been based in Hanoi for six years.',
        'I have a background in finance, and along the way I transitioned into data analysis.',
        'In a nutshell, I turn messy numbers into clear stories that help teams make better decisions.',
        'One of my biggest strengths is being detail-oriented while staying calm under tight deadlines.',
        'Currently, I am looking into automation tools to broaden my technical skills.',
        'In the long run, I aim to lead an analytics team and mentor junior colleagues.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú 4 ý chính của riêng bạn.', en: 'Listen twice and jot down 4 bullet points for your own story.' },
        { vi: 'Thu âm bài giới thiệu 60–90 giây không đọc kịch bản.', en: 'Record your 60–90 second unscripted introduction.' },
      ],
      voicePromptEn: 'I am originally from Hai Phong, I have a background in finance, and I aim to broaden my skills.',
      voicePromptVi: 'Tôi quê gốc ở Hải Phòng, có nền tảng tài chính và đặt mục tiêu mở rộng kỹ năng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill trả lời nhanh câu hỏi giới thiệu bản thân!', en: 'Day 6: Speed Drill on self-introduction questions!' },
    },
    {
      dayNumber: 6,
      slug: 'week88-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giới thiệu & Nền tảng', en: 'Speed Drill: Background & Goals' },
      subtitle: { vi: 'Trả lời gọn, sắc nét trong 4–5 giây', en: 'Crisp 4–5 second responses' },
      goal: {
        vi: 'Phản xạ trôi chảy với các câu hỏi mở đầu quen thuộc khi gặp người mới hoặc phỏng vấn.',
        en: 'Respond smoothly to common opening and background questions.',
      },
      intro: {
        vi: 'Trả lời thẳng vào trọng tâm, dùng từ vựng B1 như "originally from", "specialize in", "in a nutshell"!',
        en: 'Answer directly using B1 phrases like "originally from", "specialize in", and "in a nutshell"!',
      },
      vocab: [
        { en: 'hands-on', ipa: '/ˌhændzˈɑːn/', vi: 'thực hành trực tiếp, thực chiến', example: 'I prefer hands-on learning over pure theory.', exampleVi: 'Tôi thích học thực chiến hơn là lý thuyết suông.' },
      ],
      patterns: [
        {
          en: 'In a nutshell, I [specialize in...] and [aim to...].',
          vi: 'Nói ngắn gọn là tôi [chuyên về...] và [hướng tới...].',
        },
      ],
      pronunciation: [
        {
          sound: 'hands-on · specialize · originally',
          ipa: '/ˌhændzˈɑːn · ˈspeʃ.əl.aɪz · əˈrɪdʒ.ən.əl.i/',
          tip: { vi: 'Nối mượt "hands-on" (/hændzɑːn/).', en: 'Link "hands-on" cleanly.' },
          example: 'hands-on · specialize · originally',
        },
      ],
      audioLines: [
        'Where are you originally from? I am originally from Da Nang, though I am based in Saigon now!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng nhịp.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'In a nutshell, I have a background in marketing and I am passionate about digital storytelling.',
      voicePromptVi: 'Nói ngắn gọn là tôi có nền tảng marketing và đam mê kể chuyện số.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện làm quen chuyên sâu tại hội thảo!', en: 'Day 7: Role-play an in-depth networking chat!' },
      speedDrill: [
        {
          id: 'w88-sd1',
          questionEn: 'Where are you originally from, and where are you based now?',
          questionVi: 'Quê gốc bạn ở đâu và hiện tại bạn sống làm việc tại đâu?',
          responseSeconds: 5,
          modelAnswerEn: 'I am originally from Hue, though I have been based in Ho Chi Minh City for four years.',
          hintVi: 'Dùng "originally from" và "based in".',
        },
        {
          id: 'w88-sd2',
          questionEn: 'In a nutshell, what do you specialize in?',
          questionVi: 'Nói ngắn gọn, bạn chuyên sâu về mảng gì?',
          responseSeconds: 4,
          modelAnswerEn: 'In a nutshell, I specialize in customer experience and team training.',
          hintVi: 'Dùng "In a nutshell, I specialize in...".',
        },
        {
          id: 'w88-sd3',
          questionEn: 'What is one strength that helps you at work or school?',
          questionVi: 'Một điểm mạnh giúp ích cho bạn trong công việc hoặc học tập là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I am very detail-oriented, which helps me catch small mistakes before a deadline.',
          hintVi: 'Nêu tính từ + mệnh đề ", which helps me...".',
        },
        {
          id: 'w88-sd4',
          questionEn: 'What new skill are you looking into right now?',
          questionVi: 'Hiện tại bạn đang tìm hiểu kỹ năng mới nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Right now I am looking into data visualization to broaden my background.',
          hintVi: 'Dùng "looking into" và "broaden".',
        },
        {
          id: 'w88-sd5',
          questionEn: 'What is your long-term goal for the next few years?',
          questionVi: 'Mục tiêu dài hạn của bạn trong vài năm tới là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I aim to step out of my comfort zone and lead an international project.',
          hintVi: 'Dùng "aim to" hoặc "step out of my comfort zone".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week88-roleplay',
      title: { vi: 'Nhập vai: Kết nối & Giới thiệu chuyên sâu', en: 'Role-Play: In-Depth Networking Intro' },
      subtitle: { vi: 'Hội thoại 8 lượt với khách mời quốc tế Jordan', en: '8-turn networking conversation with Jordan' },
      goal: {
        vi: 'Giới thiệu trọn vẹn nền tảng, điểm mạnh và định hướng của bạn một cách tự nhiên.',
        en: 'Share your background, strengths, and goals smoothly in a networking chat.',
      },
      intro: {
        vi: 'Tại buổi giao lưu nghề nghiệp, Jordan (một khách mời từ Singapore) bắt chuyện với bạn. Hãy chia sẻ câu chuyện của bạn thật tự tin nhé!',
        en: 'At a professional mixer, Jordan from Singapore strikes up a conversation with you.',
      },
      vocab: [
        { en: 'career path', ipa: '/kəˈrɪr pæθ/', vi: 'lộ trình nghề nghiệp', example: 'Everyone here has such an interesting career path.', exampleVi: 'Mỗi người ở đây đều có một lộ trình nghề nghiệp rất thú vị.' },
      ],
      patterns: [
        {
          en: 'I started out in [field], and along the way I transitioned into [new field].',
          vi: 'Tôi bắt đầu từ [lĩnh vực], rồi dần chuyển hướng sang [lĩnh vực mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'career path · transition · collaborate',
          ipa: '/kəˈrɪr pæθ · trænˈzɪʃ.ən · kəˈlæb.ə.reɪt/',
          tip: { vi: 'Nhấn rõ âm 2 của "career" (/kəˈrɪr/) và "collaborate".', en: 'Stress the second syllable of "career" and "collaborate".' },
          example: 'career path · transition · collaborate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! I am Jordan from Singapore. Great workshop today, isn’t it?' },
        { speaker: 'B', text: 'Definitely! I am glad we crossed paths. Where are you based?' },
        { speaker: 'A', text: 'I am based in Singapore, and I have a background in product strategy.' },
        { speaker: 'B', text: 'Nice! Let us keep in touch—I would love to hear more about your career path.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Jordan và tự chấm điểm.', en: 'Complete the 8-turn role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'I am glad we crossed paths! I have a background in marketing and currently specialize in content.',
      voicePromptVi: 'Rất vui được gặp bạn! Tôi có nền tảng marketing và hiện chuyên về nội dung.',
      nextDayTeaser: { vi: 'Tuần 89: Kể chuyện kết hợp 3 thì quá khứ (Simple, Continuous & Perfect)!', en: 'Week 89: Narrative Tenses: Past Simple, Continuous & Perfect!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện làm quen tại hội thảo nghề nghiệp với Jordan.', en: 'Networking conversation at a professional workshop with Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi there! I am Jordan. What did you think of the opening talk?', vi: 'Chào bạn! Mình là Jordan. Bạn thấy bài chia sẻ mở đầu vừa rồi thế nào?' },
          { speaker: 'learner', en: 'It was inspiring! Nice to meet you, Jordan—I am glad we crossed paths today.', vi: 'Rất truyền cảm hứng! Rất vui được gặp Jordan—may quá hôm nay mình có dịp trò chuyện.', hint: { vi: 'Chào lại và dùng "cross paths".', en: 'Greet back and use "cross paths".' } },
          { speaker: 'partner', en: 'Same here! Are you local, or did you travel in for the event?', vi: 'Mình cũng vậy! Bạn ở đây luôn hay từ nơi khác tới dự sự kiện?' },
          { speaker: 'learner', en: 'I am originally from a smaller city, though I have been based here for a few years now.', vi: 'Mình quê gốc ở một thành phố nhỏ hơn, nhưng đã sống và làm việc ở đây vài năm rồi.', hint: { vi: 'Dùng "originally from" và "based here".', en: 'Use "originally from" and "based here".' } },
          { speaker: 'partner', en: 'Got it! And in a nutshell, what kind of work do you do?', vi: 'Ra thế! Nói ngắn gọn thì bạn đang làm công việc gì?' },
          { speaker: 'learner', en: 'In a nutshell, I have a background in operations, and currently I specialize in helping teams collaborate better.', vi: 'Nói ngắn gọn là mình có nền tảng vận hành, và hiện tại chuyên giúp các nhóm phối hợp tốt hơn.', hint: { vi: 'Dùng "In a nutshell", "background in", "specialize in".', en: 'Use "In a nutshell", "background in", and "specialize in".' } },
          { speaker: 'partner', en: 'That is awesome. What goals are you focusing on this year?', vi: 'Hay quá. Năm nay bạn đang tập trung vào mục tiêu nào?' },
          { speaker: 'learner', en: 'I aim to step out of my comfort zone and broaden my leadership skills. Let us keep in touch!', vi: 'Mình đặt mục tiêu bước ra khỏi vùng an toàn và mở rộng kỹ năng lãnh đạo. Mình giữ liên lạc nhé!', hint: { vi: 'Dùng "aim to", "comfort zone", "keep in touch".', en: 'Use "aim to", "comfort zone", and "keep in touch".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w88-c1', label: { vi: 'Kết nối mượt quê quán, nền tảng & chuyên môn', en: 'Connected origin, background & specialty' }, description: { vi: 'Dùng đúng "originally from", "based in", "specialize in".', en: 'Used core background phrases naturally.' }, maxPoints: 5 },
        { id: 'w88-c2', label: { vi: 'Nêu được điểm mạnh hoặc mục tiêu tương lai rõ ràng', en: 'Clear strength or future goal' }, description: { vi: 'Dùng được "aim to", "broaden", "comfort zone".', en: 'Articulated future growth clearly.' }, maxPoints: 5 },
        { id: 'w88-c3', label: { vi: 'Giọng tự nhiên, thân thiện & ngắt nghỉ hợp lý', en: 'Warm tone & natural pacing' }, description: { vi: 'Không nói đều đều như đọc thuộc lòng.', en: 'Conversational pacing rather than robotic delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_89 = buildWeekLessons({
  weekNumber: 89,
  level: 'Level A2→B1',
  weekTitleVi: 'Kể chuyện kết hợp 3 thì quá khứ',
  weekTitleEn: 'Narrative Tenses: Past Simple, Continuous & Perfect',
  days: [
    {
      dayNumber: 1,
      slug: 'setting-scene-past-continuous-simple',
      title: { vi: 'Dựng bối cảnh & Sự việc chen ngang', en: 'Setting the Scene: Past Continuous + Simple' },
      subtitle: { vi: 'was/were + V-ing, while, when, all of a sudden, realize', en: 'Paint the background before the main action hits' },
      goal: {
        vi: 'Phân biệt và kết hợp mượt mà Past Continuous (nền cảnh đang diễn ra) với Past Simple (hành động bất ngờ chen vào).',
        en: 'Combine Past Continuous for background scenes with Past Simple for sudden events.',
      },
      intro: {
        vi: 'Kể chuyện hay ở trình độ B1 bắt đầu từ việc dựng khung cảnh: "Trời đang mưa và tôi đang đi bộ về nhà thì bất ngờ..."',
        en: 'Great B1 storytelling sets the scene first: "It was raining and I was walking home when suddenly..."',
      },
      vocab: [
        { en: 'all of a sudden', ipa: '/ɔːl əv ə ˈsʌd.ən/', vi: 'bất thình lình, đột nhiên', example: 'We were chatting calmly when, all of a sudden, the lights went out.', exampleVi: 'Chúng tôi đang trò chuyện bình thường thì đột nhiên mất điện.' },
        { en: 'realize', ipa: '/ˈriː.ə.laɪz/', vi: 'nhận ra', example: 'I was boarding the train when I realized my wallet was missing.', exampleVi: 'Tôi đang bước lên tàu thì nhận ra ví mình bị mất.' },
        { en: 'rush', ipa: '/rʌʃ/', vi: 'vội vã, lao đi', example: 'Everyone was rushing to catch the last ferry.', exampleVi: 'Mọi người đều đang vội vã để kịp chuyến phà cuối.' },
        { en: 'notice', ipa: '/ˈnoʊ.t̬ɪs/', vi: 'để ý thấy', example: 'While I was waiting in line, I noticed an old friend.', exampleVi: 'Trong lúc đang xếp hàng, tôi để ý thấy một người bạn cũ.' },
        { en: 'pour', ipa: '/pɔːr/', vi: 'mưa như trút nước', example: 'It was pouring outside when the concert ended.', exampleVi: 'Bên ngoài trời đang mưa như trút khi buổi hòa nhạc kết thúc.' },
      ],
      patterns: [
        {
          en: 'I was [walking home] when, [all of a sudden], [my phone died].',
          vi: 'Tôi đang [đi bộ về nhà] thì [đột nhiên] [điện thoại sập nguồn].',
          note: { vi: 'Hành động đang kéo dài dùng "was/were + V-ing"; hành động ngắn cắt ngang dùng V-ed/V2.', en: 'Ongoing background = was/were + V-ing; interrupting action = Past Simple.' },
        },
        {
          en: 'While we were [waiting for the bus], we [noticed]...',
          vi: 'Trong lúc chúng tôi đang [đợi xe buýt], chúng tôi [để ý thấy]...',
        },
      ],
      pronunciation: [
        {
          sound: 'all of a sudden /ɔːl əv ə ˈsʌd.ən/',
          ipa: '/ɔːl əv ə ˈsʌd.ən/',
          tip: { vi: 'Đọc lướt nhẹ "of a" thành /əvə/, nhấn rõ SUD: ó-lờ-vờ-SẮ-đần.', en: 'Reduce "of a" to /əvə/ and stress SUD.' },
          example: 'all of a sudden · realize · notice',
        },
      ],
      audioLines: [
        'Last Friday evening, it was pouring outside and traffic was barely moving.',
        'I was rushing to meet my sister at a café near the station.',
        'While I was crossing the street, I noticed a puppy sitting alone by a bakery.',
        'All of a sudden, the shop owner came out with a towel and a bowl of water.',
        'I realized the puppy belonged to her neighbor, so everything ended happily!',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý sự chuyển đổi giữa "was + V-ing" và động từ quá khứ đơn.', en: 'Listen to the 5 lines, noting the shift between Past Continuous and Past Simple.' },
        { vi: 'Kể 2 câu về một tình huống bất ngờ bạn từng gặp trên đường.', en: 'Record 2 sentences about an unexpected moment you had on the street.' },
      ],
      voicePromptEn: 'I was rushing to the station when, all of a sudden, it started pouring.',
      voicePromptVi: 'Tôi đang vội vã ra ga thì đột nhiên trời đổ mưa như trút.',
      nextDayTeaser: { vi: 'Ngày 2: Quá khứ hoàn thành (had + V3) cho sự việc xảy ra trước đó!', en: 'Day 2: Past Perfect (had + V3) for flashbacks!' },
    },
    {
      dayNumber: 2,
      slug: 'flashbacks-past-perfect',
      title: { vi: 'Hồi tưởng sự việc xảy ra trước: Past Perfect', en: 'Flashbacks with Past Perfect (had + V3)' },
      subtitle: { vi: 'had already, had forgotten, by the time, turn out, relieve', en: 'Show which past event happened first' },
      goal: {
        vi: 'Dùng chuẩn "had + V3" để giải thích nguyên nhân hoặc sự việc đã xảy ra trước một mốc quá khứ.',
        en: 'Use Past Perfect (had + past participle) to explain what had happened earlier.',
      },
      intro: {
        vi: 'Khi bạn kể: "Tôi đến rạp lúc 8 giờ, nhưng phim đã bắt đầu rồi", hành động "bắt đầu" xảy ra TRƯỚC lúc bạn đến → dùng "had already started".',
        en: 'When you arrived at 8 p.m., the movie had already started. Past Perfect marks the earlier past action clearly.',
      },
      vocab: [
        { en: 'by the time', ipa: '/baɪ ðə taɪm/', vi: 'vào lúc mà', example: 'By the time we arrived, the café had already closed.', exampleVi: 'Vào lúc chúng tôi tới nơi, quán cà phê đã đóng cửa mất rồi.' },
        { en: 'already', ipa: '/ɔːlˈred.i/', vi: 'đã... rồi', example: 'She had already booked the tickets before I called.', exampleVi: 'Cô ấy đã đặt vé xong rồi trước khi tôi gọi.' },
        { en: 'leave behind', ipa: '/liːv bɪˈhaɪnd/', vi: 'bỏ quên lại', example: 'I panicked because I had left my passport behind.', exampleVi: 'Tôi hoảng hốt vì đã bỏ quên hộ chiếu ở nhà.' },
        { en: 'turn out', ipa: '/tɝːn aʊt/', vi: 'hóa ra là', example: 'It turned out that my neighbor had found my keys.', exampleVi: 'Hóa ra là hàng xóm đã nhặt được chìa khóa của tôi.' },
        { en: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm', example: 'I felt so relieved when I saw the message.', exampleVi: 'Tôi thấy nhẹ cả người khi đọc tin nhắn đó.' },
      ],
      patterns: [
        {
          en: 'By the time I [got there], they [had already left].',
          vi: 'Vào lúc tôi [tới đó], họ [đã rời đi rồi].',
          note: { vi: 'Việc xảy ra trước = had + V3; việc xảy ra sau = V2/V-ed.', en: 'Earlier action = had + V3; later action = Past Simple.' },
        },
        {
          en: 'I [panicked] because I [had forgotten / had left] [my bag] at home.',
          vi: 'Tôi [hoảng lên] vì đã [quên / để lại] [túi] ở nhà.',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d /aɪd/ · we’d /wiːd/',
          ipa: '/aɪd · wiːd/',
          tip: { vi: 'Trong văn nói, "I had" thường rút gọn thành "I’d" (/aɪd/) nối nhẹ sang V3.', en: 'In speech, "I had" contracts to "I’d" before the past participle.' },
          example: 'I’d forgotten · we’d already left · relieved',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why were you so stressed before the presentation yesterday?' },
        { speaker: 'B', text: 'Because by the time I got to the office, I realized I had left my charger at home!' },
        { speaker: 'A', text: 'Oh no! Did your laptop die?' },
        { speaker: 'B', text: 'Almost! Luckily, it turned out that my teammate had brought an extra one.' },
        { speaker: 'A', text: 'You must have felt so relieved!' },
        { speaker: 'B', text: 'Totally. I had never been so happy to see a spare cable in my life.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu dùng "By the time..." và "had already...".', en: 'Say 2 sentences using "By the time..." and "had already...".' },
      ],
      voicePromptEn: 'By the time I got to the office, I realized I had left my charger at home.',
      voicePromptVi: 'Vào lúc tôi tới văn phòng, tôi nhận ra mình đã để quên sạc ở nhà.',
      nextDayTeaser: { vi: 'Ngày 3: Ghép cả 3 thì quá khứ trong một câu chuyện hoàn chỉnh!', en: 'Day 3: Blending all three past tenses in one story!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời chính xác.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w89d2-q1',
            question: { vi: 'Người B nhận ra mình đã quên gì ở nhà?', en: 'What did Speaker B realize they had left at home?' },
            options: ['Presentation notes', 'Laptop charger', 'Office keycard'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I realized I had left my charger at home!"', en: 'Speaker B had left their charger at home.' },
          },
          {
            id: 'w89d2-q2',
            question: { vi: 'Ai đã cứu nguy cho người B?', en: 'Who saved the situation?' },
            options: ['A teammate who had brought an extra charger', 'The receptionist', 'A neighbor'],
            correctIndex: 0,
            explanation: { vi: 'Đồng nghiệp đã mang theo một chiếc sạc dự phòng.', en: 'A teammate had brought an extra charger.' },
          },
          {
            id: 'w89d2-q3',
            question: { vi: 'Cảm xúc của người B sau đó thế nào?', en: 'How did Speaker B feel afterward?' },
            options: ['Annoyed', 'Relieved', 'Confused'],
            correctIndex: 1,
            explanation: { vi: 'Người B thấy rất nhẹ nhõm (relieved).', en: 'Speaker B felt totally relieved.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'blending-all-three-past-tenses',
      title: { vi: 'Kết hợp 3 thì quá khứ kể chuyện lôi cuốn', en: 'Blending All Three Past Tenses' },
      subtitle: { vi: 'meanwhile, eventually, thankfully, figure out, miss out', en: 'Weave scene, flashback, and action together' },
      goal: {
        vi: 'Kể được một sự cố nhỏ hoặc kỷ niệm đáng nhớ kết hợp đủ 3 thì: Simple, Continuous và Perfect.',
        en: 'Tell a memorable story combining Past Simple, Past Continuous, and Past Perfect smoothly.',
      },
      intro: {
        vi: 'Hôm nay ta ghép cả 3 thì vào một câu chuyện thật: nền cảnh đang diễn ra (was/were V-ing) + chuyện đã xảy ra trước đó (had V3) + diễn biến chính (V2/V-ed).',
        en: 'Today we weave all three tenses together: background action, earlier flashback, and main plot.',
      },
      vocab: [
        { en: 'eventually', ipa: '/ɪˈven.tʃu.ə.li/', vi: 'cuối cùng thì, rốt cuộc', example: 'Eventually, we found a taxi and made it to the dinner.', exampleVi: 'Cuối cùng thì chúng tôi cũng bắt được taxi và kịp bữa tối.' },
        { en: 'meanwhile', ipa: '/ˈmiːn.waɪl/', vi: 'trong lúc đó', example: 'I was calling the airline; meanwhile, my friend checked nearby hotels.', exampleVi: 'Tôi đang gọi cho hãng bay; trong lúc đó bạn tôi kiểm tra các khách sạn gần đây.' },
        { en: 'figure out', ipa: '/ˈfɪɡ.jɚ aʊt/', vi: 'tìm ra cách giải quyết, hiểu ra', example: 'We finally figured out where the noise was coming from.', exampleVi: 'Cuối cùng chúng tôi cũng tìm ra tiếng ồn phát ra từ đâu.' },
        { en: 'thankfully', ipa: '/ˈθæŋk.fəl.i/', vi: 'may mắn thay', example: 'Thankfully, nobody had been hurt in the minor fender bender.', exampleVi: 'May mắn thay, không ai bị thương trong vụ va quẹt nhẹ đó.' },
        { en: 'laugh it off', ipa: '/læf ɪt ɑːf/', vi: 'cười trừ cho qua', example: 'At first I was embarrassed, but we laughed it off later.', exampleVi: 'Lúc đầu tôi hơi ngại, nhưng sau đó cả bọn cười trừ cho qua.' },
      ],
      patterns: [
        {
          en: 'We were [driving to the coast] when we [realized] we [had taken] the wrong exit.',
          vi: 'Chúng tôi đang [lái xe ra biển] thì [nhận ra] mình [đã đi nhầm] lối ra.',
        },
        {
          en: '[Eventually], we [figured out] a solution and [laughed it off].',
          vi: '[Cuối cùng thì] chúng tôi [tìm ra] cách giải quyết và [cười xòa cho qua].',
        },
      ],
      pronunciation: [
        {
          sound: 'eventually /ɪˈven.tʃu.ə.li/',
          ipa: '/ɪˈven.tʃu.ə.li/',
          tip: { vi: 'Nhấn âm 2 VEN: i-VEN-chu-ờ-li.', en: 'Stress VEN: ih-VEN-choo-uh-lee.' },
          example: 'eventually · meanwhile · thankfully',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did I tell you about our chaotic weekend trip last month?' },
        { speaker: 'B', text: 'No! What happened?' },
        { speaker: 'A', text: 'Well, we were driving up to the mountains when the GPS suddenly lost signal.' },
        { speaker: 'B', text: 'Oh no! Had you downloaded an offline map?' },
        { speaker: 'A', text: 'That was the problem—we had forgotten to download it! Eventually, a local baker drew us a map on a napkin, and we laughed it off over hot soup.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và xác định từng thì quá khứ trong phần quiz.', en: 'Listen and complete the quiz on the story details.' },
        { vi: 'Tập nói lại câu chuyện ngắn trên bằng lời của bạn.', en: 'Retell the mini-story in your own words.' },
      ],
      voicePromptEn: 'We were driving up to the mountains when we realized we had forgotten to download the offline map.',
      voicePromptVi: 'Chúng tôi đang lái xe lên núi thì nhận ra mình đã quên tải bản đồ ngoại tuyến.',
      nextDayTeaser: { vi: 'Ngày 4: Cách phản hồi cảm xúc khi nghe bạn bè kể chuyện!', en: 'Day 4: Reacting naturally as an active listener!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w89d3-q1',
            question: { vi: 'Chuyện gì xảy ra khi họ đang lái xe lên núi?', en: 'What happened while they were driving up to the mountains?' },
            options: ['They ran out of gas', 'The GPS suddenly lost signal', 'It started snowing'],
            correctIndex: 1,
            explanation: { vi: 'GPS bất ngờ mất sóng khi họ đang lái xe.', en: 'The GPS suddenly lost signal.' },
          },
          {
            id: 'w89d3-q2',
            question: { vi: 'Họ đã quên làm gì trước chuyến đi?', en: 'What had they forgotten to do beforehand?' },
            options: ['Book a hotel', 'Download an offline map', 'Bring warm jackets'],
            correctIndex: 1,
            explanation: { vi: 'Họ đã quên tải bản đồ ngoại tuyến (offline map).', en: 'They had forgotten to download an offline map.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'active-listening-story-reactions',
      title: { vi: 'Phản hồi tự nhiên khi nghe kể chuyện', en: 'Reacting Naturally to Stories' },
      subtitle: { vi: 'No way!, What a relief!, I bet you were..., How did you handle it?', en: 'Keep conversations alive when someone tells a story' },
      goal: {
        vi: 'Biết cách đáp lời đồng cảm, ngạc nhiên và đặt câu hỏi nối tiếp khi người khác kể chuyện quá khứ.',
        en: 'React with empathy and curiosity while someone tells a past story.',
      },
      intro: {
        vi: 'Kể chuyện là giao tiếp hai chiều. Khi người nghe phản ứng đúng nhịp ("No way!", "What a relief!"), cuộc trò chuyện trở nên sống động hẳn.',
        en: 'Storytelling is a two-way street. Natural listener reactions keep the speaker engaged.',
      },
      vocab: [
        { en: 'what a relief', ipa: '/wʌt ə rɪˈliːf/', vi: 'thật nhẹ cả người!', example: 'You found your passport under the seat? What a relief!', exampleVi: 'Bạn tìm thấy hộ chiếu dưới gầm ghế à? Thật nhẹ cả người!' },
        { en: 'I bet', ipa: '/aɪ bet/', vi: 'tôi cá là / chắc hẳn là', example: 'I bet you were panicking when the alarm went off.', exampleVi: 'Tôi cá là lúc chuông reo bạn cuống lắm.' },
        { en: 'no wonder', ipa: '/noʊ ˈwʌn.dɚ/', vi: 'thảo nào, hèn gì', example: 'You had skipped breakfast? No wonder you felt dizzy!', exampleVi: 'Bạn bỏ bữa sáng à? Thảo nào thấy chóng mặt!' },
        { en: 'handle', ipa: '/ˈhæn.dəl/', vi: 'xử lý, xoay xở', example: 'How did you handle it without speaking the language?', exampleVi: 'Bạn xoay xở thế nào khi không nói được ngôn ngữ đó?' },
        { en: 'memorable', ipa: '/ˈmem.ɚ.ə.bəl/', vi: 'đáng nhớ', example: 'It was stressful then, but it made a memorable story.', exampleVi: 'Lúc đó căng thẳng thật, nhưng lại thành một kỷ niệm đáng nhớ.' },
      ],
      patterns: [
        {
          en: 'No way! I bet you were [shocked] when [that happened].',
          vi: 'Thật không đấy! Tôi cá là bạn [sốc lắm] khi [chuyện đó xảy ra].',
        },
        {
          en: 'No wonder you [felt relieved]—how did you [handle it]?',
          vi: 'Thảo nào bạn [thấy nhẹ nhõm]—bạn đã [xử lý việc đó] thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'memorable /ˈmem.ɚ.ə.bəl/',
          ipa: '/ˈmem.ɚ.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu MEM: MÉM-ơ-rờ-bồl.', en: 'Stress MEM: MEM-uh-ruh-buhl.' },
          example: 'memorable · relief · no wonder',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I got locked out of my apartment in my pajamas last night!' },
        { speaker: 'B', text: 'No way! I bet you were freezing. Had you left your phone inside too?' },
        { speaker: 'A', text: 'Thankfully, no—I was holding it! But my spare key was with a friend across town.' },
        { speaker: 'B', text: 'How did you handle it?' },
        { speaker: 'A', text: 'I waited at a 24-hour diner until she drove over. What a relief when the door finally opened!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đúng ý trong phần quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Luyện đọc các câu phản hồi với ngữ điệu ngạc nhiên, đồng cảm.', en: 'Practice the listener reactions with expressive intonation.' },
      ],
      voicePromptEn: 'No way! I bet you were panicking. How did you handle it?',
      voicePromptVi: 'Thật không đấy! Tôi cá là bạn cuống lắm. Bạn đã xử lý thế nào?',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một câu chuyện đáng nhớ trong 1–2 phút!', en: 'Day 5: 1–2 minute memorable story monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w89d4-q1',
            question: { vi: 'Người A gặp rắc rối gì tối qua?', en: 'What happened to Speaker A last night?' },
            options: ['Lost their phone', 'Got locked out in pajamas', 'Missed the last bus'],
            correctIndex: 1,
            explanation: { vi: 'Người A bị khóa ngoài cửa khi đang mặc đồ ngủ.', en: 'Speaker A got locked out in their pajamas.' },
          },
          {
            id: 'w89d4-q2',
            question: { vi: 'Người A đã xoay xở thế nào?', en: 'How did Speaker A handle it?' },
            options: ['Slept in the hallway', 'Waited at a 24-hour diner for a friend with a spare key', 'Broke a window'],
            correctIndex: 1,
            explanation: { vi: 'Ngồi đợi ở quán ăn mở 24/24 cho đến khi bạn mang chìa dự phòng qua.', en: 'Waited at a 24-hour diner until a friend brought the spare key.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week89-monologue-review',
      title: { vi: 'Tổng hợp: Kể chuyện 1–2 phút với 3 thì quá khứ', en: 'Review: 1–2 Minute Narrative Monologue' },
      subtitle: { vi: 'Bối cảnh → Hồi tưởng → Diễn biến → Kết thúc', en: 'Scene → Flashback → Action → Resolution' },
      goal: {
        vi: 'Kể trọn vẹn một câu chuyện có thật (trễ chuyến, lạc đường, sự cố hài hước) dùng đủ 3 thì quá khứ.',
        en: 'Tell a complete real-life story using Past Continuous, Past Perfect, and Past Simple.',
      },
      intro: {
        vi: 'Một câu chuyện hay chỉ cần 4 bước rõ ràng: dựng cảnh (was V-ing) → chi tiết trước đó (had V3) → cao trào (all of a sudden + V2) → kết quả (eventually / thankfully).',
        en: 'A great story needs four clear beats: scene, flashback, turning point, and resolution.',
      },
      vocab: [
        { en: 'in hindsight', ipa: '/ɪn ˈhaɪnd.saɪt/', vi: 'nghĩ lại thì, nhìn lại mới thấy', example: 'In hindsight, it was a funny lesson.', exampleVi: 'Nghĩ lại thì đó là một bài học khá buồn cười.' },
      ],
      patterns: [
        {
          en: 'I was [V-ing] when I realized I had [V3]. All of a sudden, ... Eventually, ...',
          vi: 'Tôi đang [làm gì] thì nhận ra mình đã [làm gì trước đó]. Đột nhiên, ... Cuối cùng thì, ...',
        },
      ],
      pronunciation: [
        {
          sound: 'in hindsight · eventually · relieved',
          ipa: '/ɪn ˈhaɪnd.saɪt · ɪˈven.tʃu.ə.li · rɪˈliːvd/',
          tip: { vi: 'Đọc rõ âm cuối /d/ của "relieved" và "realized".', en: 'Pronounce the final /d/ clearly on "relieved" and "realized".' },
          example: 'in hindsight · eventually · relieved',
        },
      ],
      audioLines: [
        'One of my most memorable travel stories happened two summers ago in Hoi An.',
        'I was biking back to my homestay at sunset when, all of a sudden, the chain broke.',
        'Earlier that afternoon, I had ridden through a muddy path and had not noticed the damage.',
        'Thankfully, an elderly carpenter saw me pushing the bike and invited me into his yard.',
        'He fixed the chain in five minutes, and we chatted over iced tea.',
        'In hindsight, that tiny breakdown turned into my favorite memory of the whole trip.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, để ý 3 thì quá khứ được dùng xen kẽ.', en: 'Listen twice and spot all three past tenses.' },
        { vi: 'Thu âm câu chuyện 60–90 giây của chính bạn.', en: 'Record your own 60–90 second story.' },
      ],
      voicePromptEn: 'I was biking back when the chain broke because I had ridden through a muddy path earlier.',
      voicePromptVi: 'Tôi đang đạp xe về thì đứt xích vì trước đó đã đi qua một đoạn đường bùn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ kể chuyện & ghép thì quá khứ!', en: 'Day 6: Speed Drill on narrative tenses!' },
    },
    {
      dayNumber: 6,
      slug: 'week89-speed-drill',
      title: { vi: 'Phản xạ nhanh: 3 thì quá khứ', en: 'Speed Drill: Narrative Tenses' },
      subtitle: { vi: 'Chọn đúng thì trong 4–5 giây', en: 'Pick the right past tense in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh giữa hành động đang diễn ra, hành động xảy ra trước và kết quả.',
        en: 'Switch accurately between ongoing background, earlier past, and main events.',
      },
      intro: {
        vi: 'Chú ý tín hiệu thời gian: "when" (đang làm gì thì...), "by the time" (đã xong trước đó rồi), "eventually" (kết quả).',
        en: 'Watch the time cues: "when", "by the time", and "eventually".',
      },
      vocab: [
        { en: 'miss out on', ipa: '/mɪs aʊt ɑːn/', vi: 'bỏ lỡ cơ hội', example: 'I thought I had missed out on the concert.', exampleVi: 'Tôi cứ tưởng mình đã lỡ mất buổi hòa nhạc rồi.' },
      ],
      patterns: [
        {
          en: 'I was [V-ing] when... / By the time I arrived, ... had already [V3].',
          vi: 'Tôi đang [làm gì] thì... / Lúc tôi tới nơi thì... đã [xong rồi].',
        },
      ],
      pronunciation: [
        {
          sound: 'had already · all of a sudden',
          ipa: '/hæd ɔːlˈred.i · ɔːl əv ə ˈsʌd.ən/',
          tip: { vi: 'Nhấn nhẹ "had" khi muốn làm rõ sự việc xảy ra trước.', en: 'Lightly stress "had" when emphasizing what happened earlier.' },
          example: 'had already · all of a sudden',
        },
      ],
      audioLines: [
        'What were you doing when the rain started? I was walking home without an umbrella!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thì quá khứ.', en: 'Complete all 5 Speed Drill prompts with accurate tenses.' },
      ],
      voicePromptEn: 'By the time we reached the café, it had already closed, so we laughed it off.',
      voicePromptVi: 'Vào lúc chúng tôi tới quán cà phê, quán đã đóng cửa rồi nên cả bọn cười xòa cho qua.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kể lại một sự cố nhớ đời với bạn thân!', en: 'Day 7: Role-play sharing a wild story with a friend!' },
      speedDrill: [
        {
          id: 'w89-sd1',
          questionEn: 'What were you doing when your phone rang this morning?',
          questionVi: 'Sáng nay lúc điện thoại reo bạn đang làm gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I was making breakfast when my phone rang.',
          hintVi: 'Dùng "I was + V-ing when...".',
        },
        {
          id: 'w89-sd2',
          questionEn: 'Why were you late? What had happened before you left?',
          questionVi: 'Sao bạn tới trễ thế? Trước khi đi đã có chuyện gì xảy ra?',
          responseSeconds: 5,
          modelAnswerEn: 'I was late because I had left my keys inside and had to look for them.',
          hintVi: 'Dùng "because I had + V3".',
        },
        {
          id: 'w89-sd3',
          questionEn: 'By the time you arrived at the restaurant, had your friends ordered?',
          questionVi: 'Lúc bạn tới nhà hàng thì bạn bè đã gọi món chưa?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, by the time I arrived, they had already ordered appetizers.',
          hintVi: 'Dùng "by the time... had already...".',
        },
        {
          id: 'w89-sd4',
          questionEn: 'How did you feel when you finally found your lost item?',
          questionVi: 'Bạn thấy thế nào khi cuối cùng tìm lại được món đồ bị mất?',
          responseSeconds: 4,
          modelAnswerEn: 'I felt so relieved and laughed it off afterward.',
          hintVi: 'Dùng "relieved" hoặc "laugh it off".',
        },
        {
          id: 'w89-sd5',
          questionEn: 'How do you react when a friend tells you a crazy travel story?',
          questionVi: 'Bạn phản ứng thế nào khi bạn kể một chuyện du lịch khó tin?',
          responseSeconds: 4,
          modelAnswerEn: 'No way! I bet you were shocked—how did you handle it?',
          hintVi: 'Dùng "No way!", "I bet..." hoặc "How did you handle it?".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week89-roleplay',
      title: { vi: 'Nhập vai: Kể lại một sự cố đáng nhớ', en: 'Role-Play: Sharing a Memorable Mishap' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Mia', en: '8-turn storytelling chat with Mia' },
      goal: {
        vi: 'Kể trôi chảy một câu chuyện có mở đầu, cao trào, hồi tưởng và kết thúc cùng Mia.',
        en: 'Narrate a mishap with scene-setting, flashback, and resolution with Mia.',
      },
      intro: {
        vi: 'Bạn hẹn cà phê với Mia và kể lại sự cố vừa gặp cuối tuần qua. Hãy dùng cả 3 thì quá khứ và các từ nối tự nhiên nhé!',
        en: 'Over coffee, your friend Mia asks why your weekend trip was so eventful.',
      },
      vocab: [
        { en: 'eventful', ipa: '/ɪˈvent.fəl/', vi: 'đầy biến cố, nhiều chuyện xảy ra', example: 'It was a surprisingly eventful Sunday.', exampleVi: 'Đó là một ngày Chủ Nhật đầy biến cố bất ngờ.' },
      ],
      patterns: [
        {
          en: 'We were [heading back] when [all of a sudden]... It turned out that we had [V3]...',
          vi: 'Bọn mình đang [quay về] thì [đột nhiên]... Hóa ra là trước đó bọn mình đã [V3]...',
        },
      ],
      pronunciation: [
        {
          sound: 'eventful · turned out · thankfully',
          ipa: '/ɪˈvent.fəl · tɝːnd aʊt · ˈθæŋk.fəl.i/',
          tip: { vi: 'Nối "turned out" (/tɝːnd_aʊt/).', en: 'Link "turned out" smoothly.' },
          example: 'eventful · turned out · thankfully',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You said your Sunday was super eventful! What happened?' },
        { speaker: 'B', text: 'Well, we were driving back from the beach when all of a sudden the car started making a weird noise.' },
        { speaker: 'A', text: 'No way! Had you checked the tires before leaving?' },
        { speaker: 'B', text: 'Thankfully, a mechanic nearby figured it out in ten minutes, and we made it home safely.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai kể chuyện cùng Mia và tự chấm điểm.', en: 'Complete the 8-turn story role-play with Mia and self-rate.' },
      ],
      voicePromptEn: 'We were heading home when we realized we had taken the wrong road, but thankfully everything worked out.',
      voicePromptVi: 'Bọn mình đang trên đường về thì nhận ra đã đi nhầm đường, nhưng may mắn mọi chuyện đều ổn.',
      nextDayTeaser: { vi: 'Tuần 90: Thay đổi & Thích nghi với used to / be used to / get used to!', en: 'Week 90: Adapting to Change: used to / be used to / get used to!' },
      rolePlay: {
        scenario: { vi: 'Kể lại sự cố cuối tuần cho bạn thân Mia nghe trong quán cà phê.', en: 'Telling your friend Mia about an eventful weekend over coffee.' },
        partnerName: 'Mia',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! You texted me that your Sunday was super eventful. What happened?', vi: 'Này! Hôm qua bạn nhắn Chủ Nhật vừa rồi nhiều biến cố lắm. Có chuyện gì thế?' },
          { speaker: 'learner', en: 'Oh, it was wild! I was heading to the train station when, all of a sudden, it started pouring.', vi: 'Ôi ly kỳ lắm! Mình đang đi ra ga tàu thì đột nhiên trời mưa như trút.', hint: { vi: 'Dựng bối cảnh bằng "was + V-ing when, all of a sudden...".', en: 'Set the scene with Past Continuous + "all of a sudden".' } },
          { speaker: 'partner', en: 'No way! Did you at least have an umbrella with you?', vi: 'Thật á! Ít nhất bạn có mang theo ô không?' },
          { speaker: 'learner', en: 'Not at all—I realized I had left my umbrella at a café earlier that morning!', vi: 'Không hề—mình nhận ra sáng sớm hôm đó mình đã bỏ quên ô ở quán cà phê rồi!', hint: { vi: 'Dùng Past Perfect "had left" cho việc xảy ra trước.', en: 'Use Past Perfect "had left" for the earlier event.' } },
          { speaker: 'partner', en: 'I bet you were soaked! By the time you got to the station, had the train left?', vi: 'Cá là ướt như chuột lột! Lúc tới ga thì tàu chạy chưa?' },
          { speaker: 'learner', en: 'Thankfully, no! It turned out the train had been delayed by fifteen minutes because of the storm.', vi: 'May quá chưa! Hóa ra tàu bị hoãn 15 phút vì cơn bão.', hint: { vi: 'Dùng "Thankfully" và "turned out".', en: 'Use "Thankfully" and "turned out".' } },
          { speaker: 'partner', en: 'What a relief! How did the rest of your trip go?', vi: 'Nhẹ cả người! Phần còn lại của chuyến đi thế nào?' },
          { speaker: 'learner', en: 'Eventually I dried off, met my family, and we laughed it off over hot dinner.', vi: 'Cuối cùng mình cũng lau khô người, gặp gia đình và cả nhà cười xòa bên bữa tối nóng hổi.', hint: { vi: 'Dùng "Eventually" và "laughed it off".', en: 'Use "Eventually" and "laughed it off".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w89-c1', label: { vi: 'Phân biệt & dùng đúng 3 thì quá khứ', en: 'Accurate mix of all 3 past tenses' }, description: { vi: 'Past Continuous (nền), Past Perfect (trước đó), Past Simple (chính).', en: 'Used background, flashback, and main action tenses properly.' }, maxPoints: 5 },
        { id: 'w89-c2', label: { vi: 'Dùng từ nối kể chuyện tự nhiên', en: 'Natural storytelling connectors' }, description: { vi: 'Dùng được "all of a sudden", "turned out", "thankfully", "eventually".', en: 'Used narrative markers smoothly.' }, maxPoints: 5 },
        { id: 'w89-c3', label: { vi: 'Ngữ điệu có cao trào & cảm xúc', en: 'Expressive storytelling intonation' }, description: { vi: 'Giọng kể có nhấn nhá, không đều đều.', en: 'Varied pitch and pacing for dramatic effect.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_90 = buildWeekLessons({
  weekNumber: 90,
  level: 'Level A2→B1',
  weekTitleVi: 'Thay đổi & Thích nghi: used to / be used to / get used to',
  weekTitleEn: 'Adapting to Change: used to / be used to / get used to',
  days: [
    {
      dayNumber: 1,
      slug: 'used-to-past-vs-now',
      title: { vi: 'Thói quen xưa nay đã bỏ: used to + V', en: 'Past Habits That Changed: used to + V' },
      subtitle: { vi: 'used to + V, didn’t use to, anymore, back then, shift', en: 'Contrast who you were before with who you are now' },
      goal: {
        vi: 'Dùng chuẩn "used to + động từ nguyên mẫu" để nói về thói quen hoặc trạng thái trong quá khứ nay không còn nữa.',
        en: 'Use "used to + base verb" accurately for past habits and states that no longer exist.',
      },
      intro: {
        vi: 'Tuần 90 giải quyết bộ ba dễ nhầm nhất ở trình độ B1: used to / be used to / get used to. Ngày 1 bắt đầu với "used to + V" (đã từng làm gì trước đây, giờ không còn nữa).',
        en: 'Week 90 tackles one of the most useful B1 trios: used to, be used to, and get used to. Day 1 starts with past habits.',
      },
      vocab: [
        { en: 'used to', ipa: '/ˈjuːst tuː/', vi: 'đã từng (giờ không còn nữa)', example: 'I used to drink three cups of iced coffee a day.', exampleVi: 'Trước đây tôi từng uống 3 ly cà phê đá mỗi ngày.' },
        { en: 'anymore', ipa: '/ˌen.iˈmɔːr/', vi: 'nữa (trong câu phủ định)', example: 'I do not stay up until 2 a.m. anymore.', exampleVi: 'Tôi không thức đến 2 giờ sáng nữa.' },
        { en: 'back then', ipa: '/bæk ðen/', vi: 'hồi đó, thời đó', example: 'Back then, everything felt much slower.', exampleVi: 'Hồi đó mọi thứ có vẻ chậm rãi hơn nhiều.' },
        { en: 'shift', ipa: '/ʃɪft/', vi: 'sự thay đổi, chuyển dịch', example: 'There has been a huge shift in how I spend my weekends.', exampleVi: 'Đã có một sự thay đổi lớn trong cách tôi dùng cuối tuần.' },
        { en: 'give up', ipa: '/ɡɪv ʌp/', vi: 'từ bỏ (một thói quen)', example: 'I used to smoke, but I gave it up three years ago.', exampleVi: 'Tôi từng hút thuốc, nhưng đã bỏ ba năm trước.' },
      ],
      patterns: [
        {
          en: 'I [used to] [live in a noisy area], but I [don’t anymore].',
          vi: 'Trước đây tôi [từng sống ở khu ồn ào], nhưng giờ [không còn nữa].',
          note: { vi: 'Câu phủ định là "didn’t use to + V" (bỏ chữ d ở "use").', en: 'In negatives/questions, drop the -d: "didn’t use to".' },
        },
        {
          en: '[Back then], I [didn’t use to] [cook], whereas now I [make dinner every night].',
          vi: '[Hồi đó] tôi [chưa từng/không hay] [nấu ăn], trong khi bây giờ tôi [nấu mỗi tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'used to /ˈjuːs.tə/',
          ipa: '/ˈjuːs.tə/',
          tip: { vi: 'Đọc liền thành YÚS-tờ (âm /s/ vô thanh, không đọc âm /d/).', en: 'Pronounce it as YOOS-tuh with an /s/ sound and a silent d.' },
          example: 'used to · back then · anymore',
        },
      ],
      audioLines: [
        'My lifestyle has changed a lot over the past five years.',
        'Back then, I used to eat fast food four times a week and skip breakfast.',
        'I also didn’t use to exercise at all because I felt too busy.',
        'After moving to a quieter neighborhood, I made a big shift in my routine.',
        'Now I don’t buy late-night snacks anymore, and I cook simple meals at home.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách phát âm "used to" (/ˈjuːs.tə/).', en: 'Listen to the 5 lines, noting the /ˈjuːs.tə/ pronunciation.' },
        { vi: 'Thu âm 3 câu so sánh thói quen xưa và nay của bạn.', en: 'Record 3 sentences contrasting your past and present habits.' },
      ],
      voicePromptEn: 'Back then, I used to eat fast food often, but I don’t do that anymore.',
      voicePromptVi: 'Hồi đó tôi từng ăn đồ ăn nhanh suốt, nhưng giờ tôi không làm thế nữa.',
      nextDayTeaser: { vi: 'Ngày 2: Đã quen với cái mới: be used to + V-ing / Noun!', en: 'Day 2: Already comfortable with something: be used to + V-ing!' },
    },
    {
      dayNumber: 2,
      slug: 'be-used-to-comfort-with-new',
      title: { vi: 'Đã quen với điều gì: be used to + V-ing / Noun', en: 'Already Familiar: be used to + V-ing / Noun' },
      subtitle: { vi: 'be used to + V-ing, second nature, adjust, traffic, climate', en: 'Express what feels normal or unfamiliar to you now' },
      goal: {
        vi: 'Phân biệt được "used to + V" (đã từng) với "am/is/are used to + V-ing/danh từ" (đã quen với).',
        en: 'Distinguish "used to + V" from "be used to + V-ing/noun" for current familiarity.',
      },
      intro: {
        vi: 'Điểm mấu chốt: sau "be used to", chữ "to" là giới từ nên đi với DANH TỪ hoặc V-ING! Ví dụ: "I am used to waking up early" (Tôi quen dậy sớm rồi).',
        en: 'Key rule: in "be used to", "to" is a preposition—always follow it with a noun or V-ing!',
      },
      vocab: [
        { en: 'be used to', ipa: '/biː ˈjuːst tuː/', vi: 'đã quen với (chuyện gì)', example: 'I am used to working in an open office now.', exampleVi: 'Giờ tôi đã quen làm việc trong văn phòng mở rồi.' },
        { en: 'second nature', ipa: '/ˌsek.ənd ˈneɪ.tʃɚ/', vi: 'thành bản năng, quen quá rồi', example: 'Driving on narrow streets is second nature to her.', exampleVi: 'Lái xe ở đường hẹp đã thành phản xạ tự nhiên với cô ấy rồi.' },
        { en: 'humid', ipa: '/ˈhjuː.mɪd/', vi: 'ẩm ướt (thời tiết)', example: 'It took time, but I am used to the humid weather.', exampleVi: 'Mất một thời gian, nhưng giờ tôi quen với thời tiết ẩm rồi.' },
        { en: 'pace', ipa: '/peɪs/', vi: 'nhịp độ', example: 'Are you used to the fast pace of city life yet?', exampleVi: 'Bạn đã quen với nhịp sống nhanh ở thành phố chưa?' },
        { en: 'unfamiliar', ipa: '/ˌʌn.fəˈmɪl.i.ɚ/', vi: 'xa lạ, chưa quen', example: 'At first, the subway map looked completely unfamiliar.', exampleVi: 'Lúc đầu bản đồ tàu điện ngầm trông hoàn toàn xa lạ.' },
      ],
      patterns: [
        {
          en: 'I am [used to] [waking up early / the city noise] now.',
          vi: 'Giờ tôi [đã quen với] [việc dậy sớm / tiếng ồn thành phố] rồi.',
          note: { vi: 'Luôn dùng V-ing hoặc danh từ sau "be used to". Tuyệt đối không dùng "am used to wake".', en: 'Always use V-ing or a noun after "be used to", never a bare verb.' },
        },
        {
          en: 'I am not [used to] [driving in heavy snow] yet.',
          vi: 'Tôi vẫn chưa [quen với] [việc lái xe trong tuyết dày].',
        },
      ],
      pronunciation: [
        {
          sound: 'humid /ˈhjuː.mɪd/',
          ipa: '/ˈhjuː.mɪd/',
          tip: { vi: 'Bật hơi /hj/ ở đầu: HYOO-mid, không đọc là hu-mit.', en: 'Start with a clear /hj/ glide: HYOO-mid.' },
          example: 'humid · unfamiliar · second nature',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You moved to Saigon six months ago, right? How are you finding it?' },
        { speaker: 'B', text: 'I love it now! At first, the traffic felt overwhelming, though I am used to crossing busy streets now.' },
        { speaker: 'A', text: 'What about the heat and rain?' },
        { speaker: 'B', text: 'I am pretty used to the humid weather, and carrying a raincoat is second nature to me.' },
        { speaker: 'A', text: 'Is there anything you are still not used to?' },
        { speaker: 'B', text: 'Honestly, I am still not used to drinking iced coffee every single morning!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz phân biệt cấu trúc.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về điều bạn đã quen và điều bạn vẫn chưa quen.', en: 'Say 2 sentences about something you are used to and something you are not.' },
      ],
      voicePromptEn: 'I am used to the fast pace of the city now, though I am still not used to the humid weather.',
      voicePromptVi: 'Giờ tôi đã quen với nhịp sống nhanh của thành phố, dù vẫn chưa quen hẳn thời tiết ẩm.',
      nextDayTeaser: { vi: 'Ngày 3: Quá trình đang dần thích nghi: get used to + V-ing!', en: 'Day 3: The process of adapting: get used to + V-ing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w90d2-q1',
            question: { vi: 'Người B đã quen với điều gì sau 6 tháng chuyển tới Sài Gòn?', en: 'What is Speaker B used to now?' },
            options: ['Crossing busy streets and humid weather', 'Drinking hot tea at noon', 'Driving in snow'],
            correctIndex: 0,
            explanation: { vi: 'Người B đã quen sang đường đông và thời tiết ẩm.', en: 'Speaker B is used to crossing busy streets and the humid weather.' },
          },
          {
            id: 'w90d2-q2',
            question: { vi: 'Điều gì người B vẫn chưa quen?', en: 'What is Speaker B still NOT used to?' },
            options: ['Using a raincoat', 'Drinking iced coffee every morning', 'Living in a studio'],
            correctIndex: 1,
            explanation: { vi: 'Người B vẫn chưa quen việc sáng nào cũng uống cà phê sữa đá.', en: 'Drinking iced coffee every single morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'get-used-to-process-of-adapting',
      title: { vi: 'Đang dần làm quen: get used to + V-ing', en: 'Getting Used to Change: get used to + V-ing' },
      subtitle: { vi: 'get used to, gradually, settle in, homesick, adapt', en: 'Describe the transition process of adapting to something new' },
      goal: {
        vi: 'Dùng "get used to + V-ing/Noun" để diễn tả quá trình đang tập làm quen hoặc đã mất bao lâu để thích nghi.',
        en: 'Use "get used to + V-ing/noun" to describe the process of adapting.',
      },
      intro: {
        vi: 'Nếu "be used to" là trạng thái (đã quen rồi), thì "get used to" là quá trình (đang dần quen / mất thời gian để quen).',
        en: 'While "be used to" describes a state, "get used to" describes the process of becoming comfortable.',
      },
      vocab: [
        { en: 'get used to', ipa: '/ɡet ˈjuːst tuː/', vi: 'dần quen với, tập thích nghi với', example: 'It takes a few weeks to get used to a new time zone.', exampleVi: 'Phải mất vài tuần mới quen được múi giờ mới.' },
        { en: 'gradually', ipa: '/ˈɡrædʒ.u.ə.li/', vi: 'dần dần, từng bước một', example: 'Gradually, the new software started making sense.', exampleVi: 'Dần dần phần mềm mới cũng trở nên dễ hiểu.' },
        { en: 'settle in', ipa: '/ˈset.əl ɪn/', vi: 'ổn định chỗ ở / công việc mới', example: 'How are you settling in at your new company?', exampleVi: 'Bạn ổn định ở công ty mới thế nào rồi?' },
        { en: 'homesick', ipa: '/ˈhoʊm.sɪk/', vi: 'nhớ nhà', example: 'I felt homesick at first, but my roommates were really welcoming.', exampleVi: 'Lúc đầu tôi thấy nhớ nhà, nhưng bạn cùng phòng rất thân thiện.' },
        { en: 'take time', ipa: '/teɪk taɪm/', vi: 'cần thời gian', example: 'Adapting to a new culture takes time and patience.', exampleVi: 'Thích nghi với văn hóa mới cần thời gian và sự kiên nhẫn.' },
      ],
      patterns: [
        {
          en: 'It took me [a month] to [get used to] [working night shifts].',
          vi: 'Tôi mất [một tháng] để [làm quen với] [việc làm ca đêm].',
        },
        {
          en: 'I am still [getting used to] [living on my own], though I am [settling in].',
          vi: 'Tôi vẫn đang [tập làm quen với] [việc sống tự lập], nhưng mọi thứ đang [dần ổn định].',
        },
      ],
      pronunciation: [
        {
          sound: 'gradually /ˈɡrædʒ.u.ə.li/',
          ipa: '/ˈɡrædʒ.u.ə.li/',
          tip: { vi: 'Nhấn âm đầu GRAD: GRÁJ-u-ờ-li (chú ý âm /dʒ/).', en: 'Stress GRAD with a /dʒ/ sound: GRAJ-oo-uh-lee.' },
          example: 'gradually · settle in · homesick',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How are you settling in at your new job in Tokyo?' },
        { speaker: 'B', text: 'Much better than last month! I am still getting used to the quiet trains and early mornings.' },
        { speaker: 'A', text: 'Did you feel homesick at all?' },
        { speaker: 'B', text: 'A little during the first two weeks, yet gradually I made friends at a running club.' },
        { speaker: 'A', text: 'That is a great way to adapt. It always takes time.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu dùng "I am getting used to + V-ing" hoặc "It took me... to get used to...".', en: 'Say 2 sentences using "get used to + V-ing".' },
      ],
      voicePromptEn: 'I am still getting used to waking up early, though I am gradually settling in.',
      voicePromptVi: 'Tôi vẫn đang tập làm quen với việc dậy sớm, nhưng dần dần mọi thứ cũng ổn định.',
      nextDayTeaser: { vi: 'Ngày 4: Khuyên bạn bè cách thích nghi khi chuyển môi trường mới!', en: 'Day 4: Giving advice on adapting to a new environment!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w90d3-q1',
            question: { vi: 'Người B vẫn đang tập làm quen với điều gì ở Tokyo?', en: 'What is Speaker B still getting used to in Tokyo?' },
            options: ['Spicy food', 'Quiet trains and early mornings', 'Working from home'],
            correctIndex: 1,
            explanation: { vi: 'Tàu điện yên tĩnh và việc dậy sớm.', en: 'Quiet trains and early mornings.' },
          },
          {
            id: 'w90d3-q2',
            question: { vi: 'Điều gì giúp người B bớt nhớ nhà?', en: 'What helped Speaker B feel less homesick?' },
            options: ['Making friends at a running club', 'Flying home every weekend', 'Changing jobs'],
            correctIndex: 0,
            explanation: { vi: 'Kết bạn ở một câu lạc bộ chạy bộ.', en: 'Making friends at a running club.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'giving-advice-on-transitions',
      title: { vi: 'Khuyên nhủ & Chia sẻ kinh nghiệm thích nghi', en: 'Encouraging Others Through Change' },
      subtitle: { vi: 'hang in there, give yourself grace, open-minded, routine, before you know it', en: 'Offer warm, practical advice for life transitions' },
      goal: {
        vi: 'Động viên người đang trải qua thay đổi lớn bằng lời khuyên thực tế và cấu trúc bộ ba used to.',
        en: 'Support someone going through a big life change with practical advice.',
      },
      intro: {
        vi: 'Khi bạn bè chuyển việc, sang thành phố mới hay mới đổi thói quen, một lời động viên đúng lúc rất có giá trị.',
        en: 'When a friend starts a new job or moves cities, thoughtful encouragement goes a long way.',
      },
      vocab: [
        { en: 'hang in there', ipa: '/hæŋ ɪn ðer/', vi: 'cố lên nhé, kiên trì thêm chút nữa', example: 'The first month is tough, so hang in there!', exampleVi: 'Tháng đầu tiên hơi vất vả đấy, cố lên nhé!' },
        { en: 'open-minded', ipa: '/ˌoʊ.pənˈmaɪn.dɪd/', vi: 'cởi mở, sẵn sàng đón nhận cái mới', example: 'Staying open-minded makes every transition smoother.', exampleVi: 'Giữ tâm thế cởi mở giúp mọi sự chuyển đổi êm ả hơn.' },
        { en: 'before you know it', ipa: '/bɪˈfɔːr juː noʊ ɪt/', vi: 'thoắt cái là, chẳng mấy chốc', example: 'Before you know it, this place will feel like home.', exampleVi: 'Chẳng mấy chốc nơi này sẽ thân thuộc như nhà thôi.' },
        { en: 'stick to', ipa: '/stɪk tuː/', vi: 'kiên trì bám sát (thói quen, kế hoạch)', example: 'Try to stick to one small morning habit.', exampleVi: 'Hãy cố gắng duy trì một thói quen nhỏ buổi sáng.' },
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'bị choáng ngợp', example: 'It is normal to feel overwhelmed in week one.', exampleVi: 'Tuần đầu thấy choáng ngợp là chuyện bình thường thôi.' },
      ],
      patterns: [
        {
          en: 'It is normal to feel [overwhelmed] before you [get used to] [a new city].',
          vi: 'Thấy [choáng ngợp] trước khi [quen với] [một thành phố mới] là chuyện bình thường.',
        },
        {
          en: '[Before you know it], it will feel like [second nature].',
          vi: '[Chẳng mấy chốc], việc đó sẽ trở nên [tự nhiên như bản năng].',
        },
      ],
      pronunciation: [
        {
          sound: 'open-minded · hang in there',
          ipa: '/ˌoʊ.pənˈmaɪn.dɪd · hæŋ ɪn ðer/',
          tip: { vi: 'Nối "hang in" (/hæŋ_ɪn/) và giữ âm /ð/ ở "there".', en: 'Link "hang in" and keep /ð/ clear in "there".' },
          example: 'open-minded · hang in there · stick to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Honestly, I feel a bit overwhelmed at my new school. Everything is so fast.' },
        { speaker: 'B', text: 'Hang in there! Remember, I used to feel the exact same way during my first semester.' },
        { speaker: 'A', text: 'Really? How long did it take you to get used to it?' },
        { speaker: 'B', text: 'About three weeks. Stick to a simple routine, stay open-minded, and before you know it, you will be totally used to it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu động viên một người bạn mới chuyển chỗ ở/công việc.', en: 'Record 2 encouraging sentences for a friend starting somewhere new.' },
      ],
      voicePromptEn: 'Hang in there! Stay open-minded, and before you know it, you will be completely used to it.',
      voicePromptVi: 'Cố lên nhé! Cứ giữ tâm thế cởi mở, chẳng mấy chốc bạn sẽ hoàn toàn quen thôi.',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về một thay đổi lớn bạn đã thích nghi!', en: 'Day 5: 1–2 minute talk on a big change you adapted to!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w90d4-q1',
            question: { vi: 'Người A đang cảm thấy thế nào ở trường mới?', en: 'How is Speaker A feeling at the new school?' },
            options: ['Bored', 'A bit overwhelmed', 'Completely relaxed'],
            correctIndex: 1,
            explanation: { vi: 'Người A thấy hơi choáng ngợp vì mọi thứ quá nhanh.', en: 'Speaker A feels a bit overwhelmed.' },
          },
          {
            id: 'w90d4-q2',
            question: { vi: 'Người B mất bao lâu để quen với kỳ học đầu tiên?', en: 'How long did it take Speaker B to get used to it?' },
            options: ['About three weeks', 'Six months', 'One year'],
            correctIndex: 0,
            explanation: { vi: 'Khoảng ba tuần.', en: 'About three weeks.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week90-monologue-review',
      title: { vi: 'Tổng hợp: Hành trình thích nghi trong 90 giây', en: 'Review: 90-Second Adaptation Story' },
      subtitle: { vi: 'used to (xưa) → get used to (quá trình) → be used to (nay)', en: 'Use all three structures in one personal talk' },
      goal: {
        vi: 'Kể liền mạch một thay đổi lớn trong cuộc sống bằng cả 3 cấu trúc: used to, get used to và be used to.',
        en: 'Describe a major life change using used to, get used to, and be used to accurately.',
      },
      intro: {
        vi: 'Bài nói Ngày 5 là bài kiểm tra vàng cho Tuần 90: bạn sẽ dùng đủ cả 3 cấu trúc trong một mạch chuyện tự nhiên.',
        en: 'Today’s monologue puts all three forms into one natural story: how things used to be, how you got used to the change, and what you are used to now.',
      },
      vocab: [
        { en: 'looking back', ipa: '/ˈlʊk.ɪŋ bæk/', vi: 'nhìn lại quãng thời gian đó', example: 'Looking back, that change made me much more independent.', exampleVi: 'Nhìn lại thì sự thay đổi đó giúp tôi tự lập hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'I used to [V]..., so it took time to get used to [V-ing]..., but now I am used to [V-ing]...',
          vi: 'Trước đây tôi từng..., nên mất thời gian để quen với..., nhưng giờ tôi đã quen với...',
        },
      ],
      pronunciation: [
        {
          sound: 'used to + V vs be/get used to + V-ing',
          ipa: '/ˈjuːs.tə/',
          tip: { vi: 'Cả 3 cụm đều đọc phần "used to" gần giống /ˈjuːs.tə/, khác nhau ở từ đứng trước và dạng động từ phía sau.', en: 'Keep "used to" smooth as /ˈjuːs.tə/ in all three structures.' },
          example: 'used to live · getting used to living · am used to living',
        },
      ],
      audioLines: [
        'Moving from a small town to a big city was the biggest change in my life.',
        'Back then, I used to walk everywhere and know most of my neighbors by name.',
        'When I arrived in the city, I felt overwhelmed by the noise and fast pace.',
        'It took me almost three months to get used to commuting on crowded buses every morning.',
        'Gradually, I stuck to a morning routine and stayed open-minded.',
        'Looking back, I am proud of how I adapted—now I am completely used to city life!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và gạch chân 3 cấu trúc used to / get used to / be used to.', en: 'Listen twice and notice all three "used to" structures.' },
        { vi: 'Thu âm bài nói 60–90 giây về một thay đổi của chính bạn.', en: 'Record your own 60–90 second adaptation story.' },
      ],
      voicePromptEn: 'I used to live in a quiet town, so it took time to get used to city traffic, but now I am used to it.',
      voicePromptVi: 'Trước đây tôi từng sống ở thị trấn yên tĩnh, nên mất thời gian để quen với giao thông thành phố, nhưng giờ tôi quen rồi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phân biệt nhanh used to / be used to / get used to!', en: 'Day 6: Speed Drill on used to / be used to / get used to!' },
    },
    {
      dayNumber: 6,
      slug: 'week90-speed-drill',
      title: { vi: 'Phản xạ nhanh: Used to / Be used to / Get used to', en: 'Speed Drill: Adapting to Change' },
      subtitle: { vi: 'Bật đúng V nguyên mẫu hoặc V-ing trong 4–5 giây', en: 'Trigger V vs V-ing accurately in 4–5 seconds' },
      goal: {
        vi: 'Không còn khựng lại khi chọn giữa "used to + V" và "be/get used to + V-ing".',
        en: 'Switch effortlessly between "used to + V" and "be/get used to + V-ing".',
      },
      intro: {
        vi: 'Mẹo nhớ nhanh: Không có "be/get" → V nguyên mẫu. Có "be/get" → V-ing hoặc Danh từ!',
        en: 'Quick cue: No "be/get" → base verb. With "be/get" → V-ing or noun!',
      },
      vocab: [
        { en: 'night owl', ipa: '/ˈnaɪt aʊl/', vi: 'cú đêm (người hay thức khuya)', example: 'I used to be a night owl.', exampleVi: 'Trước đây tôi từng là cú đêm.' },
      ],
      patterns: [
        {
          en: 'I used to [be a night owl], but I got used to [waking up early].',
          vi: 'Tôi từng [là cú đêm], nhưng đã quen dần với [việc dậy sớm].',
        },
      ],
      pronunciation: [
        {
          sound: 'night owl · waking up · used to',
          ipa: '/ˈnaɪt aʊl · ˈweɪ.kɪŋ ʌp · ˈjuːs.tə/',
          tip: { vi: 'Nối "night owl" (/naɪt_aʊl/).', en: 'Link "night owl" smoothly.' },
          example: 'night owl · waking up · used to',
        },
      ],
      audioLines: [
        'Did you use to stay up late? Yes, I used to be a night owl, but now I am used to sleeping early!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill chuẩn ngữ pháp.', en: 'Complete all 5 Speed Drill prompts accurately.' },
      ],
      voicePromptEn: 'I used to hate mornings, but I got used to waking up at six.',
      voicePromptVi: 'Trước đây tôi từng ghét buổi sáng, nhưng tôi đã quen dần với việc dậy lúc 6 giờ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hỏi thăm bạn mới chuyển môi trường sống!', en: 'Day 7: Role-play catching up with a friend who just moved!' },
      speedDrill: [
        {
          id: 'w90-sd1',
          questionEn: 'What did you use to do on weekends when you were a kid?',
          questionVi: 'Hồi nhỏ cuối tuần bạn từng hay làm gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I used to ride my bike around the neighborhood with my cousins.',
          hintVi: 'Dùng "I used to + V nguyên mẫu".',
        },
        {
          id: 'w90-sd2',
          questionEn: 'Are you used to speaking English for several minutes now?',
          questionVi: 'Giờ bạn đã quen với việc nói tiếng Anh liền vài phút chưa?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, I am getting used to speaking in longer sentences without translating.',
          hintVi: 'Dùng "am used to / am getting used to + V-ing".',
        },
        {
          id: 'w90-sd3',
          questionEn: 'What took you the longest to get used to in a new job or school?',
          questionVi: 'Điều gì khiến bạn mất nhiều thời gian nhất để làm quen ở chỗ làm/trường mới?',
          responseSeconds: 5,
          modelAnswerEn: 'It took me a month to get used to the early schedule and fast pace.',
          hintVi: 'Dùng "It took me... to get used to...".',
        },
        {
          id: 'w90-sd4',
          questionEn: 'Is there a habit you don’t do anymore?',
          questionVi: 'Có thói quen nào bạn không làm nữa không?',
          responseSeconds: 4,
          modelAnswerEn: 'I used to drink soda every day, but I don’t buy it anymore.',
          hintVi: 'Dùng "used to... don’t ... anymore".',
        },
        {
          id: 'w90-sd5',
          questionEn: 'What would you say to a friend who feels homesick?',
          questionVi: 'Bạn sẽ nói gì với một người bạn đang nhớ nhà?',
          responseSeconds: 5,
          modelAnswerEn: 'Hang in there! Before you know it, you will settle in and feel at home.',
          hintVi: 'Dùng "Hang in there" và "before you know it".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week90-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ chuyện thích nghi môi trường mới', en: 'Role-Play: Settling Into a New Place' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn cũ Sam', en: '8-turn catch-up with old friend Sam' },
      goal: {
        vi: 'Trò chuyện tự nhiên về sự thay đổi cuộc sống, những gì đã quen và chưa quen.',
        en: 'Catch up naturally about past habits, settling in, and adapting to change.',
      },
      intro: {
        vi: 'Sau vài tháng bạn chuyển đến thành phố mới làm việc, người bạn cũ Sam gọi điện hỏi thăm. Hãy chia sẻ thật chân thực nhé!',
        en: 'A few months after moving to a new city, your old friend Sam calls to check how you are settling in.',
      },
      vocab: [
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên, cập nhật tình hình', example: 'It is so good to catch up after three months!', exampleVi: 'Thật vui khi được hàn huyên sau ba tháng!' },
      ],
      patterns: [
        {
          en: 'I am [used to] [the commute] now, though I am still [getting used to] [living alone].',
          vi: 'Giờ mình [quen với] [việc đi làm xa] rồi, dù vẫn đang [tập quen với] [việc sống một mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'catch up · settle in · get used to',
          ipa: '/kætʃ ʌp · ˈset.əl ɪn · ɡet ˈjuːs.tə/',
          tip: { vi: 'Nối "catch up" (/kætʃ_ʌp/) và "settle in" (/ˈset.əl_ɪn/).', en: 'Link "catch up" and "settle in" smoothly.' },
          example: 'catch up · settle in · get used to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! It is so good to catch up. How are you settling in?' },
        { speaker: 'B', text: 'Much better now! At first I felt homesick, but gradually I got used to the fast pace.' },
        { speaker: 'A', text: 'Remember how you used to hate cooking? Do you cook now?' },
        { speaker: 'B', text: 'Haha, yes! Now I am totally used to making my own dinner on weekdays.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'I am settling in well! I used to hate commuting, but now I am used to taking the train.',
      voicePromptVi: 'Mình đang ổn định tốt! Trước đây mình từng ghét đi làm xa, nhưng giờ quen đi tàu rồi.',
      nextDayTeaser: { vi: 'Tuần 91: Thuê nhà, Hợp đồng & Tiện ích (Renting & Leases)!', en: 'Week 91: Renting an Apartment & Leases!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện hàn huyên với bạn cũ Sam về việc thích nghi ở thành phố mới.', en: 'Phone catch-up with old friend Sam about adapting to a new city.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! It has been way too long—so good to catch up! How are you settling in?', vi: 'Chào bạn! Lâu quá rồi mới nói chuyện—vui ghê! Bạn ổn định chỗ mới thế nào rồi?' },
          { speaker: 'learner', en: 'So good to hear your voice, Sam! I am settling in much better now, though week one felt overwhelming.', vi: 'Nghe giọng bạn vui quá Sam! Giờ mình ổn định hơn nhiều rồi, dù tuần đầu hơi choáng ngợp.', hint: { vi: 'Dùng "settling in" và "overwhelming".', en: 'Use "settling in" and "overwhelming".' } },
          { speaker: 'partner', en: 'I bet! You used to live five minutes from your office—how is the new commute?', vi: 'Chắc chắn rồi! Trước đây bạn từng ở cách công ty có 5 phút—giờ đi làm xa thế nào?' },
          { speaker: 'learner', en: 'It took me a month to get used to taking the subway, but now I am completely used to it.', vi: 'Mình mất một tháng để tập quen đi tàu điện ngầm, nhưng giờ quen hẳn rồi.', hint: { vi: 'Dùng cả "get used to + V-ing" và "be used to".', en: 'Use both "get used to + V-ing" and "be used to".' } },
          { speaker: 'partner', en: 'Nice! What about cooking? You didn’t use to cook at all back then!', vi: 'Đỉnh đấy! Thế còn nấu ăn thì sao? Hồi đó bạn có bao giờ nấu đâu!' },
          { speaker: 'learner', en: 'Haha, I don’t order takeout every night anymore! Cooking on weekdays is almost second nature now.', vi: 'Haha, mình không gọi đồ ăn ngoài mỗi tối nữa đâu! Nấu ăn ngày thường giờ gần như thành thói quen tự nhiên rồi.', hint: { vi: 'Dùng "anymore" và "second nature".', en: 'Use "anymore" and "second nature".' } },
          { speaker: 'partner', en: 'Look at you! Is there anything you are still getting used to?', vi: 'Giỏi quá! Còn điều gì bạn vẫn đang tập làm quen không?' },
          { speaker: 'learner', en: 'I am still getting used to the humid weather, and I feel a little homesick sometimes, but I am staying open-minded.', vi: 'Mình vẫn đang tập quen với thời tiết ẩm, thỉnh thoảng hơi nhớ nhà chút nhưng vẫn giữ tâm thế cởi mở.', hint: { vi: 'Dùng "getting used to", "homesick", "open-minded".', en: 'Use "getting used to", "homesick", and "open-minded".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w90-c1', label: { vi: 'Dùng chính xác bộ ba used to / be used to / get used to', en: 'Accurate used to / be used to / get used to' }, description: { vi: 'Không nhầm lẫn giữa V nguyên mẫu và V-ing/Noun.', en: 'Correctly paired V vs V-ing/noun.' }, maxPoints: 5 },
        { id: 'w90-c2', label: { vi: 'Diễn đạt tự nhiên quá trình thích nghi', en: 'Natural adaptation vocabulary' }, description: { vi: 'Dùng được "settle in", "gradually", "second nature", "open-minded".', en: 'Used transition expressions smoothly.' }, maxPoints: 5 },
        { id: 'w90-c3', label: { vi: 'Phát âm chuẩn /ˈjuːs.tə/ & ngữ điệu thân thiện', en: 'Clear /ˈjuːs.tə/ & friendly tone' }, description: { vi: 'Nối âm mượt và nói tự nhiên.', en: 'Smooth linking and conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_91 = buildWeekLessons({
  weekNumber: 91,
  level: 'Level A2→B1',
  weekTitleVi: 'Thuê nhà, Hợp đồng & Tiện ích',
  weekTitleEn: 'Renting an Apartment & Leases',
  days: [
    {
      dayNumber: 1,
      slug: 'apartment-viewing-utilities',
      title: { vi: 'Xem căn hộ & Hỏi về Tiện ích đi kèm', en: 'Viewing an Apartment & Utilities' },
      subtitle: { vi: 'furnished, utilities, security deposit, landlord, neighborhood', en: 'Ask smart questions when touring a rental place' },
      goal: {
        vi: 'Hỏi rõ nội thất, các khoản phí tiện ích (điện, nước, internet) và tiền đặt cọc khi đi xem nhà thuê.',
        en: 'Ask clear questions about furnishings, utilities, and security deposits during an apartment viewing.',
      },
      intro: {
        vi: 'Đi thuê nhà ở nước ngoài hoặc làm việc với chủ nhà quốc tế đòi hỏi bạn nắm chắc các từ khóa hợp đồng. Ngày 1 bắt đầu bằng buổi đi xem căn hộ trực tiếp.',
        en: 'Renting an apartment in English requires knowing key terms for utilities, deposits, and furnishings.',
      },
      vocab: [
        { en: 'furnished', ipa: '/ˈfɝː.nɪʃt/', vi: 'đã có sẵn nội thất', example: 'Is the apartment fully furnished or unfurnished?', exampleVi: 'Căn hộ này có đầy đủ nội thất sẵn chưa hay nhà trống?' },
        { en: 'utilities', ipa: '/juːˈtɪl.ə.t̬iz/', vi: 'tiện ích (điện, nước, gas, internet)', example: 'Are utilities included in the monthly rent?', exampleVi: 'Tiền thuê hằng tháng đã bao gồm điện nước chưa?' },
        { en: 'security deposit', ipa: '/sɪˈkjʊr.ə.t̬i dɪˈpɑː.zɪt/', vi: 'tiền đặt cọc bảo đảm', example: 'The landlord asked for a one-month security deposit.', exampleVi: 'Chủ nhà yêu cầu đặt cọc một tháng tiền nhà.' },
        { en: 'landlord', ipa: '/ˈlænd.lɔːrd/', vi: 'chủ nhà (cho thuê)', example: 'Our landlord responds quickly whenever something breaks.', exampleVi: 'Chủ nhà của chúng tôi phản hồi rất nhanh mỗi khi có đồ hỏng.' },
        { en: 'neighborhood', ipa: '/ˈneɪ.bɚ.hʊd/', vi: 'khu phố, khu dân cư xung quanh', example: 'The neighborhood is quiet and close to a grocery store.', exampleVi: 'Khu phố này yên tĩnh và gần cửa hàng tạp hóa.' },
        { en: 'maintenance', ipa: '/ˈmeɪn.tən.əns/', vi: 'bảo trì, sửa chữa', example: 'Does the building charge an extra maintenance fee?', exampleVi: 'Tòa nhà có thu thêm phí bảo trì không?' },
      ],
      patterns: [
        {
          en: 'Are [utilities] such as [water and internet] included in the rent?',
          vi: 'Các khoản [tiện ích] như [nước và internet] đã tính trong tiền thuê chưa?',
        },
        {
          en: 'How much is the [security deposit], and when is it [refundable]?',
          vi: '[Tiền đặt cọc] là bao nhiêu, và khi nào thì được [hoàn lại]?',
        },
      ],
      pronunciation: [
        {
          sound: 'utilities /juːˈtɪl.ə.t̬iz/',
          ipa: '/juːˈtɪl.ə.t̬iz/',
          tip: { vi: 'Nhấn âm 2 TIL: yoo-TÍL-ờ-điz.', en: 'Stress TIL: yoo-TIL-uh-teez.' },
          example: 'utilities · furnished · maintenance',
        },
      ],
      audioLines: [
        'Welcome! Feel free to look around this one-bedroom apartment.',
        'It comes fully furnished with a sofa, a queen bed, and a washing machine.',
        'Water and building maintenance are included in the rent, while electricity and internet are billed separately.',
        'We require a one-month security deposit, which is fully refundable at move-out.',
        'The neighborhood is very safe and only a five-minute walk from the metro.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu giới thiệu căn hộ và chú ý các khoản phí tách riêng.', en: 'Listen to the 5 lines, noting what is included vs billed separately.' },
        { vi: 'Đặt to 2 câu hỏi như khi bạn đang đi xem nhà.', en: 'Ask 2 viewing questions aloud as if touring the apartment.' },
      ],
      voicePromptEn: 'Is the apartment fully furnished, and are utilities included in the monthly rent?',
      voicePromptVi: 'Căn hộ có sẵn đầy đủ nội thất chưa, và các tiện ích đã bao gồm trong tiền thuê tháng chưa?',
      nextDayTeaser: { vi: 'Ngày 2: Đọc hiểu & hỏi rõ điều khoản hợp đồng thuê nhà (Lease)!', en: 'Day 2: Understanding lease terms and conditions!' },
    },
    {
      dayNumber: 2,
      slug: 'understanding-lease-terms',
      title: { vi: 'Điều khoản Hợp đồng thuê nhà (Lease)', en: 'Understanding Lease Terms' },
      subtitle: { vi: 'lease, renew, notice period, sublet, penalty', en: 'Clarify contract length, renewal, and moving-out rules' },
      goal: {
        vi: 'Nghe hiểu các điều khoản quan trọng trong hợp đồng thuê nhà: thời hạn, báo trước khi dọn đi và gia hạn.',
        en: 'Understand key lease terms: duration, notice period, renewal, and early termination.',
      },
      intro: {
        vi: 'Trước khi ký hợp đồng (sign the lease), bạn cần kiểm tra kỹ thời hạn báo trước (notice period) và điều khoản hủy sớm để tránh mất tiền cọc oan.',
        en: 'Before signing a lease, always clarify the notice period and early termination rules.',
      },
      vocab: [
        { en: 'lease', ipa: '/liːs/', vi: 'hợp đồng thuê nhà', example: 'We signed a twelve-month lease starting in May.', exampleVi: 'Chúng tôi đã ký hợp đồng thuê 12 tháng bắt đầu từ tháng Năm.' },
        { en: 'notice period', ipa: '/ˈnoʊ.t̬ɪs ˈpɪr.i.əd/', vi: 'thời gian phải báo trước', example: 'There is a thirty-day notice period before moving out.', exampleVi: 'Có quy định phải báo trước 30 ngày trước khi chuyển đi.' },
        { en: 'renew', ipa: '/rɪˈnuː/', vi: 'gia hạn (hợp đồng)', example: 'You can renew the lease for another year at the same rate.', exampleVi: 'Bạn có thể gia hạn hợp đồng thêm một năm với mức giá cũ.' },
        { en: 'sublet', ipa: '/ˈsʌb.let/', vi: 'cho thuê lại', example: 'Check if the lease allows you to sublet while traveling.', exampleVi: 'Hãy kiểm tra xem hợp đồng có cho phép cho thuê lại khi bạn đi xa không.' },
        { en: 'penalty', ipa: '/ˈpen.əl.t̬i/', vi: 'phí phạt (vi phạm/hủy sớm)', example: 'Breaking the lease early carries a one-month penalty.', exampleVi: 'Hủy hợp đồng sớm sẽ chịu mức phạt một tháng tiền nhà.' },
      ],
      patterns: [
        {
          en: 'What is the [notice period] if I decide not to [renew the lease]?',
          vi: '[Thời gian báo trước] là bao lâu nếu tôi quyết định không [gia hạn hợp đồng]?',
        },
        {
          en: 'Is there a [penalty] if I have to [move out early]?',
          vi: 'Có bị [phí phạt] không nếu tôi phải [chuyển đi sớm]?',
        },
      ],
      pronunciation: [
        {
          sound: 'lease /liːs/ · renew /rɪˈnuː/',
          ipa: '/liːs · rɪˈnuː/',
          tip: { vi: '"lease" đọc âm /iː/ kéo dài và /s/ cuối rõ: LEES.', en: 'Keep the long /iː/ and crisp /s/ in "lease".' },
          example: 'lease · renew · penalty',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I really like the place. Before I sign the lease, could we go over a few terms?' },
        { speaker: 'B', text: 'Of course! It is a standard twelve-month lease.' },
        { speaker: 'A', text: 'What is the notice period if I decide not to renew next year?' },
        { speaker: 'B', text: 'Just give us thirty days’ written notice before the end date.' },
        { speaker: 'A', text: 'And what if my company transfers me early—is subletting allowed?' },
        { speaker: 'B', text: 'Subletting is allowed with landlord approval, so you wouldn’t have to pay an early-break penalty.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Đọc to 2 câu hỏi về thời hạn báo trước và gia hạn.', en: 'Practice asking the 2 lease questions aloud.' },
      ],
      voicePromptEn: 'What is the notice period if I do not renew the lease, and is subletting allowed?',
      voicePromptVi: 'Thời gian báo trước là bao lâu nếu tôi không gia hạn hợp đồng, và có được cho thuê lại không?',
      nextDayTeaser: { vi: 'Ngày 3: Báo hỏng thiết bị & Yêu cầu sửa chữa lịch sự!', en: 'Day 3: Reporting maintenance issues politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w91d2-q1',
            question: { vi: 'Hợp đồng thuê kéo dài bao lâu?', en: 'How long is the standard lease?' },
            options: ['Six months', 'Twelve months', 'Twenty-four months'],
            correctIndex: 1,
            explanation: { vi: 'Hợp đồng tiêu chuẩn 12 tháng.', en: 'A standard twelve-month lease.' },
          },
          {
            id: 'w91d2-q2',
            question: { vi: 'Cần báo trước bao nhiêu ngày nếu không gia hạn?', en: 'What is the notice period?' },
            options: ['Fifteen days', 'Thirty days', 'Sixty days'],
            correctIndex: 1,
            explanation: { vi: 'Báo trước bằng văn bản 30 ngày.', en: 'Thirty days’ written notice.' },
          },
          {
            id: 'w91d2-q3',
            question: { vi: 'Người thuê có được cho thuê lại (sublet) nếu chuyển công tác sớm không?', en: 'Is subletting allowed if transferred early?' },
            options: ['No, never', 'Yes, with landlord approval', 'Only for two weeks'],
            correctIndex: 1,
            explanation: { vi: 'Được phép nếu có sự đồng ý của chủ nhà.', en: 'Yes, with landlord approval.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reporting-apartment-repairs',
      title: { vi: 'Báo sự cố & Yêu cầu sửa chữa trong nhà', en: 'Reporting Maintenance & Repairs' },
      subtitle: { vi: 'leak, clogged, air conditioner, technician, urgent', en: 'Describe household issues clearly to your landlord' },
      goal: {
        vi: 'Mô tả chính xác sự cố trong căn hộ (rò nước, tắc bồn rửa, hỏng điều hòa) và hẹn thợ sửa.',
        en: 'Describe apartment issues accurately and schedule a technician visit.',
      },
      intro: {
        vi: 'Ở nhà thuê không tránh khỏi lúc vòi nước rỉ hay điều hòa không mát. Biết cách mô tả gọn gàng giúp chủ nhà cử thợ tới nhanh hơn.',
        en: 'Every renter faces a leaky sink or broken AC sooner or later. Clear descriptions help get repairs done faster.',
      },
      vocab: [
        { en: 'leak', ipa: '/liːk/', vi: 'rò rỉ (nước)', example: 'There is a small leak under the kitchen sink.', exampleVi: 'Có một chỗ rò nước nhỏ dưới bồn rửa chén.' },
        { en: 'clogged', ipa: '/klɑːɡd/', vi: 'bị tắc, nghẹt', example: 'The bathroom drain is completely clogged.', exampleVi: 'Ống thoát nước phòng tắm bị tắc hoàn toàn rồi.' },
        { en: 'technician', ipa: '/tekˈnɪʃ.ən/', vi: 'kỹ thuật viên, thợ sửa', example: 'Can a technician come by tomorrow morning?', exampleVi: 'Ngày mai kỹ thuật viên ghé qua vào buổi sáng được không?' },
        { en: 'appliance', ipa: '/əˈplaɪ.əns/', vi: 'thiết bị gia dụng', example: 'All kitchen appliances are covered by the building.', exampleVi: 'Mọi thiết bị nhà bếp đều do tòa nhà bảo hành sửa chữa.' },
        { en: 'urgent', ipa: '/ˈɝː.dʒənt/', vi: 'khẩn cấp, cần xử lý ngay', example: 'It is urgent because water is dripping onto the floor.', exampleVi: 'Việc này khẩn cấp vì nước đang nhỏ xuống sàn.' },
      ],
      patterns: [
        {
          en: 'I wanted to let you know that [the sink is leaking / the AC is not cooling].',
          vi: 'Tôi muốn báo để anh/chị biết là [bồn rửa đang bị rò nước / điều hòa không mát].',
        },
        {
          en: 'Would it be possible to send a [technician] [tomorrow afternoon]?',
          vi: 'Có thể cử [thợ kỹ thuật] qua vào [chiều mai] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'technician /tekˈnɪʃ.ən/',
          ipa: '/tekˈnɪʃ.ən/',
          tip: { vi: 'Nhấn âm 2 NISH: tek-NÍSH-ần (âm /ʃ/ như "sh").', en: 'Stress NISH: tek-NISH-uhn.' },
          example: 'technician · clogged · urgent',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, Ms. Lan! Sorry to bother you, I wanted to report a maintenance issue in 4B.' },
        { speaker: 'B', text: 'No problem at all. What is going on?' },
        { speaker: 'A', text: 'There is a steady leak under the kitchen sink, and the drain is starting to get clogged.' },
        { speaker: 'B', text: 'Thanks for telling me right away. I will send a technician tomorrow at ten—does that work?' },
        { speaker: 'A', text: 'Ten works great! I will be home to let him in.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Thu âm 2 câu báo hỏng một thiết bị trong nhà và hẹn giờ thợ tới.', en: 'Record 2 sentences reporting an issue and confirming a repair time.' },
      ],
      voicePromptEn: 'There is a leak under the kitchen sink. Could you send a technician tomorrow morning?',
      voicePromptVi: 'Dưới bồn rửa chén có chỗ rò nước. Anh/chị cử thợ qua vào sáng mai được không?',
      nextDayTeaser: { vi: 'Ngày 4: Thương lượng giá thuê & Trao đổi khi trả nhà!', en: 'Day 4: Negotiating rent and handling move-out!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w91d3-q1',
            question: { vi: 'Căn hộ 4B đang gặp sự cố gì?', en: 'What is the issue in apartment 4B?' },
            options: ['A broken window', 'A leak under the kitchen sink and a clogged drain', 'No hot water'],
            correctIndex: 1,
            explanation: { vi: 'Rò nước dưới bồn rửa chén và ống thoát bắt đầu tắc.', en: 'A leak under the kitchen sink and a drain starting to clog.' },
          },
          {
            id: 'w91d3-q2',
            question: { vi: 'Kỹ thuật viên sẽ tới lúc mấy giờ?', en: 'When will the technician arrive?' },
            options: ['Tonight at 8 p.m.', 'Tomorrow at 10 a.m.', 'Next Monday'],
            correctIndex: 1,
            explanation: { vi: 'Ngày mai lúc 10 giờ sáng.', en: 'Tomorrow at ten.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'negotiating-rent-move-out',
      title: { vi: 'Thương lượng giá thuê & Thủ tục trả nhà', en: 'Negotiating Rent & Move-Out Walkthrough' },
      subtitle: { vi: 'negotiate, budget, walkthrough, wear and tear, deduct', en: 'Discuss rent fairly and protect your deposit at move-out' },
      goal: {
        vi: 'Thương lượng giá thuê hợp lý và trao đổi rõ ràng khi kiểm tra nhà lúc trả phòng.',
        en: 'Negotiate rent politely and handle a move-out inspection smoothly.',
      },
      intro: {
        vi: 'Khi thuê dài hạn hoặc gia hạn hợp đồng, bạn hoàn toàn có thể thương lượng nhẹ nhàng. Và lúc trả nhà, biết từ "wear and tear" (hao mòn tự nhiên) giúp bạn bảo vệ tiền cọc!',
        en: 'When signing or renewing a longer lease, polite negotiation is normal. Knowing "wear and tear" also protects your deposit at move-out.',
      },
      vocab: [
        { en: 'negotiate', ipa: '/nɪˈɡoʊ.ʃi.eɪt/', vi: 'thương lượng, đàm phán', example: 'We negotiated a slightly lower rent for a two-year lease.', exampleVi: 'Chúng tôi đã thương lượng được giá thuê thấp hơn một chút cho hợp đồng hai năm.' },
        { en: 'walkthrough', ipa: '/ˈwɔːk.θruː/', vi: 'buổi kiểm tra hiện trạng nhà', example: 'Let us schedule a final walkthrough before I hand over the keys.', exampleVi: 'Mình hẹn buổi kiểm tra nhà lần cuối trước khi tôi bàn giao chìa khóa nhé.' },
        { en: 'wear and tear', ipa: '/wer ænd ter/', vi: 'hao mòn tự nhiên (theo thời gian)', example: 'Small scuffs on the wall are normal wear and tear.', exampleVi: 'Vài vết xước nhỏ trên tường là hao mòn tự nhiên bình thường.' },
        { en: 'deduct', ipa: '/dɪˈdʌkt/', vi: 'khấu trừ, trừ tiền', example: 'Will anything be deducted from the security deposit?', exampleVi: 'Có khoản nào bị trừ vào tiền đặt cọc không?' },
        { en: 'within budget', ipa: '/wɪˈðɪn ˈbʌdʒ.ɪt/', vi: 'nằm trong ngân sách', example: 'If you can include parking, it fits within my budget.', exampleVi: 'Nếu anh/chị bao gồm cả chỗ để xe thì sẽ vừa ngân sách của tôi.' },
      ],
      patterns: [
        {
          en: 'If I sign a [two-year lease], would you be open to [a slight discount / including parking]?',
          vi: 'Nếu tôi ký [hợp đồng hai năm], anh/chị có sẵn lòng [giảm nhẹ một chút / bao gồm chỗ đỗ xe] không?',
        },
        {
          en: 'Everything looks clean apart from normal [wear and tear].',
          vi: 'Mọi thứ đều sạch sẽ ngoại trừ [hao mòn tự nhiên] bình thường.',
        },
      ],
      pronunciation: [
        {
          sound: 'negotiate /nɪˈɡoʊ.ʃi.eɪt/',
          ipa: '/nɪˈɡoʊ.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm 2 GO: ni-GỐU-shi-eit.', en: 'Stress GO: nih-GOH-shee-ayt.' },
          example: 'negotiate · walkthrough · deduct',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for showing me the unit. I love the layout, though the rent is slightly above my budget.' },
        { speaker: 'B', text: 'I understand. Were you thinking of staying long-term?' },
        { speaker: 'A', text: 'Yes! If I commit to a twenty-four-month lease, would you be open to including the parking spot?' },
        { speaker: 'B', text: 'If you sign for two years, I can definitely include parking at the same monthly price.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Luyện nói câu đề xuất thương lượng với giọng lịch sự, thiện chí.', en: 'Practice the polite negotiation line aloud.' },
      ],
      voicePromptEn: 'If I commit to a two-year lease, would you be open to including utilities or parking?',
      voicePromptVi: 'Nếu tôi cam kết hợp đồng hai năm, anh/chị có thể bao gồm tiện ích hoặc chỗ đỗ xe không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về kinh nghiệm thuê nhà & điều kiện lý tưởng!', en: 'Day 5: 1–2 minute monologue on renting and ideal home setup!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w91d4-q1',
            question: { vi: 'Người thuê đề nghị điều kiện gì để được bao gồm chỗ đỗ xe?', en: 'What did the renter offer in exchange for included parking?' },
            options: ['Paying six months upfront', 'Signing a 24-month lease', 'Painting the walls'],
            correctIndex: 1,
            explanation: { vi: 'Cam kết hợp đồng 24 tháng (2 năm).', en: 'Committing to a 24-month lease.' },
          },
          {
            id: 'w91d4-q2',
            question: { vi: 'Chủ nhà phản hồi thế nào?', en: 'How did the landlord respond?' },
            options: ['Refused immediately', 'Agreed to include parking at the same monthly price', 'Raised the deposit'],
            correctIndex: 1,
            explanation: { vi: 'Đồng ý bao gồm chỗ đỗ xe với cùng mức giá thuê tháng.', en: 'Agreed to include parking at the same monthly price.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week91-monologue-review',
      title: { vi: 'Tổng hợp: Kinh nghiệm & Tiêu chí thuê nhà', en: 'Review: 90-Second Renting Guide Talk' },
      subtitle: { vi: 'Kể về chỗ ở hiện tại hoặc kinh nghiệm đi thuê nhà', en: 'Unscripted monologue on renting, leases, and utilities' },
      goal: {
        vi: 'Trình bày 1–2 phút về những tiêu chí quan trọng nhất khi thuê nhà và cách đọc hợp đồng.',
        en: 'Speak for 1–2 minutes on what matters most when renting an apartment.',
      },
      intro: {
        vi: 'Tổng hợp toàn bộ từ vựng Tuần 91 thành một bài chia sẻ thực tế về chỗ ở của bạn hoặc lời khuyên cho người lần đầu đi thuê nhà.',
        en: 'Combine Week 91 vocabulary into a practical talk about your current place or tips for first-time renters.',
      },
      vocab: [
        { en: 'dealbreaker', ipa: '/ˈdiːlˌbreɪ.kɚ/', vi: 'điều kiện tiên quyết (không có là bỏ)', example: 'Poor natural light is a dealbreaker for me.', exampleVi: 'Thiếu ánh sáng tự nhiên là điểm khiến tôi không thuê.' },
      ],
      patterns: [
        {
          en: 'When renting a place, I always check whether [utilities] are included and read the [notice period]...',
          vi: 'Khi đi thuê nhà, tôi luôn kiểm tra xem [tiện ích] đã tính chưa và đọc kỹ [thời gian báo trước]...',
        },
      ],
      pronunciation: [
        {
          sound: 'utilities · deposit · neighborhood · lease',
          ipa: '/juːˈtɪl.ə.t̬iz · dɪˈpɑː.zɪt · ˈneɪ.bɚ.hʊd · liːs/',
          tip: { vi: 'Nhấn đúng trọng âm từng từ khóa thuê nhà.', en: 'Keep word stress crisp on key housing terms.' },
          example: 'utilities · deposit · neighborhood · lease',
        },
      ],
      audioLines: [
        'Finding the right apartment takes more than just liking the furniture.',
        'When I tour a place, I first check the neighborhood to make sure it is quiet and safe.',
        'Next, I ask whether utilities and building maintenance are included in the monthly rent.',
        'Before signing the lease, I always clarify the security deposit and the thirty-day notice period.',
        'Once I move in, having a responsive landlord who sends a technician quickly makes a huge difference.',
        'For me, a good balance of location, clear lease terms, and fair utilities is worth every penny.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model twice.' },
        { vi: 'Thu âm 60–90 giây chia sẻ tiêu chí thuê nhà của chính bạn.', en: 'Record 60–90 seconds about your own renting priorities.' },
      ],
      voicePromptEn: 'Before signing a lease, I always check utilities, the security deposit, and the notice period.',
      voicePromptVi: 'Trước khi ký hợp đồng thuê, tôi luôn kiểm tra tiện ích, tiền đặt cọc và thời gian báo trước.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill hỏi đáp nhanh về thuê nhà & hợp đồng!', en: 'Day 6: Speed Drill on renting & leases!' },
    },
    {
      dayNumber: 6,
      slug: 'week91-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thuê nhà & Hợp đồng', en: 'Speed Drill: Renting & Leases' },
      subtitle: { vi: 'Hỏi đáp gọn gàng trong 4–5 giây', en: 'Quick, clear housing Q&A in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với các câu hỏi thường gặp khi đi xem nhà, ký hợp đồng và báo sửa chữa.',
        en: 'Respond instantly to common viewing, lease, and maintenance questions.',
      },
      intro: {
        vi: 'Hãy trả lời dứt khoát và dùng đúng thuật ngữ thuê nhà vừa học!',
        en: 'Answer clearly using the exact housing terms from this week!',
      },
      vocab: [
        { en: 'move-in ready', ipa: '/ˌmuːv.ɪn ˈred.i/', vi: 'sẵn sàng dọn vào ở ngay', example: 'The studio is clean and move-in ready.', exampleVi: 'Căn studio sạch sẽ và dọn vào ở được ngay.' },
      ],
      patterns: [
        {
          en: 'Could you clarify whether [utilities] are included and what the [notice period] is?',
          vi: 'Anh/chị làm rõ giúp xem [tiện ích] đã bao gồm chưa và [thời gian báo trước] là bao lâu?',
        },
      ],
      pronunciation: [
        {
          sound: 'move-in ready · security deposit',
          ipa: '/ˌmuːv.ɪn ˈred.i · sɪˈkjʊr.ə.t̬i dɪˈpɑː.zɪt/',
          tip: { vi: 'Nối "move-in" (/muːv_ɪn/).', en: 'Link "move-in" smoothly.' },
          example: 'move-in ready · security deposit',
        },
      ],
      audioLines: [
        'Are utilities included? Water is included, while electricity and internet are billed separately!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng nhịp.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I am looking for a furnished apartment with utilities included and a quiet neighborhood.',
      voicePromptVi: 'Tôi đang tìm căn hộ có sẵn nội thất, bao gồm tiện ích và ở khu phố yên tĩnh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đi xem nhà & chốt điều khoản thuê với chủ nhà!', en: 'Day 7: Role-play touring an apartment and discussing lease terms!' },
      speedDrill: [
        {
          id: 'w91-sd1',
          questionEn: 'What do you ask first about monthly bills when viewing an apartment?',
          questionVi: 'Khi đi xem căn hộ, bạn hỏi gì đầu tiên về các hóa đơn hằng tháng?',
          responseSeconds: 4,
          modelAnswerEn: 'Are utilities like water, electricity, and internet included in the rent?',
          hintVi: 'Dùng "utilities" và "included in the rent".',
        },
        {
          id: 'w91-sd2',
          questionEn: 'How do you ask about the deposit before signing?',
          questionVi: 'Bạn hỏi về tiền đặt cọc thế nào trước khi ký?',
          responseSeconds: 5,
          modelAnswerEn: 'How much is the security deposit, and is it fully refundable at move-out?',
          hintVi: 'Dùng "security deposit" và "refundable".',
        },
        {
          id: 'w91-sd3',
          questionEn: 'What do you say if the sink starts leaking?',
          questionVi: 'Bạn báo thế nào nếu bồn rửa bắt đầu rò nước?',
          responseSeconds: 5,
          modelAnswerEn: 'There is a leak under the sink—could you send a technician tomorrow morning?',
          hintVi: 'Dùng "leak" và "technician".',
        },
        {
          id: 'w91-sd4',
          questionEn: 'How can you negotiate slightly better terms with a landlord?',
          questionVi: 'Bạn thương lượng điều khoản tốt hơn với chủ nhà bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'If I sign a two-year lease, would you be open to including parking?',
          hintVi: 'Dùng "If I sign a two-year lease, would you be open to...".',
        },
        {
          id: 'w91-sd5',
          questionEn: 'What should you check during a move-out walkthrough?',
          questionVi: 'Bạn nên kiểm tra gì trong buổi bàn giao trả nhà?',
          responseSeconds: 5,
          modelAnswerEn: 'Make sure normal wear and tear is not deducted from your security deposit.',
          hintVi: 'Dùng "wear and tear" và "deducted".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week91-roleplay',
      title: { vi: 'Nhập vai: Xem căn hộ & Hỏi hợp đồng với chủ nhà', en: 'Role-Play: Apartment Viewing & Lease Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng chủ nhà Elena', en: '8-turn apartment viewing with landlord Elena' },
      goal: {
        vi: 'Hỏi đầy đủ thông tin về nội thất, tiện ích, tiền cọc, điều khoản báo trước và thương lượng nhẹ nhàng.',
        en: 'Ask about furnishings, utilities, deposit, notice period, and negotiate politely with Elena.',
      },
      intro: {
        vi: 'Bạn đang đi xem một căn hộ sáng sủa cùng chủ nhà Elena. Hãy hỏi kỹ mọi thứ trước khi quyết định ký hợp đồng nhé!',
        en: 'You are touring a bright one-bedroom apartment with landlord Elena. Ask all the right questions before signing.',
      },
      vocab: [
        { en: 'bright', ipa: '/braɪt/', vi: 'sáng sủa, nhiều ánh sáng tự nhiên', example: 'The living room is really bright in the morning.', exampleVi: 'Phòng khách rất sáng sủa vào buổi sáng.' },
      ],
      patterns: [
        {
          en: 'Before I sign the lease, could you clarify [the notice period] and [whether utilities are included]?',
          vi: 'Trước khi ký hợp đồng, chị làm rõ giúp em [thời gian báo trước] và [tiện ích đã gồm chưa] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'furnished · utilities · notice period',
          ipa: '/ˈfɝː.nɪʃt · juːˈtɪl.ə.t̬iz · ˈnoʊ.t̬ɪs ˈpɪr.i.əd/',
          tip: { vi: 'Giữ giọng lịch sự, rõ ràng khi hỏi các con số.', en: 'Use polite, clear rising intonation for questions.' },
          example: 'furnished · utilities · notice period',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! This is unit 6A. As you can see, it is bright and move-in ready.' },
        { speaker: 'B', text: 'I love the natural light! Is it fully furnished, and are utilities included?' },
        { speaker: 'A', text: 'Yes, it is furnished. Water is included, while electricity and Wi-Fi are separate.' },
        { speaker: 'B', text: 'Got it. And what is the security deposit and notice period?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự chấm điểm.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'I love the neighborhood! If I sign a two-year lease, could parking be included?',
      voicePromptVi: 'Em rất thích khu phố này! Nếu em ký hợp đồng hai năm thì có bao gồm chỗ đỗ xe được không ạ?',
      nextDayTeaser: { vi: 'Tuần 92: Hàng xóm & Đời sống cộng đồng (Neighbors & Community)!', en: 'Week 92: Neighbors & Community Life!' },
      rolePlay: {
        scenario: { vi: 'Đi xem căn hộ cho thuê và hỏi rõ hợp đồng với chủ nhà Elena.', en: 'Touring an apartment and clarifying lease terms with landlord Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Welcome! Come on in. This is apartment 6A—pretty bright, isn’t it?', vi: 'Chào bạn! Mời vào xem nhé. Đây là căn 6A—rất sáng sủa đúng không?' },
          { speaker: 'learner', en: 'Yes, I love the natural light and the quiet neighborhood! Is it fully furnished as shown?', vi: 'Dạ đúng rồi, em thích ánh sáng tự nhiên và khu phố yên tĩnh này! Căn hộ có đầy đủ nội thất như hiện tại luôn ạ?', hint: { vi: 'Khen ngắn gọn + hỏi "fully furnished".', en: 'Compliment briefly and ask if it is "fully furnished".' } },
          { speaker: 'partner', en: 'Everything you see stays. Any questions about the monthly rent or bills?', vi: 'Mọi đồ bạn thấy đều giữ lại hết. Bạn có thắc mắc gì về tiền thuê hay hóa đơn không?' },
          { speaker: 'learner', en: 'Are utilities like water and internet included, or are they billed separately?', vi: 'Các tiện ích như nước và internet đã bao gồm trong tiền thuê chưa, hay tính riêng ạ?', hint: { vi: 'Dùng "utilities" và "included".', en: 'Use "utilities" and "included".' } },
          { speaker: 'partner', en: 'Water and building maintenance are included; electricity and Wi-Fi are billed separately.', vi: 'Nước và phí bảo trì tòa nhà đã gồm rồi; điện và Wi-Fi tính riêng theo hóa đơn.' },
          { speaker: 'learner', en: 'Got it. Also, how much is the security deposit, and what is the notice period if I move out?', vi: 'Em rõ rồi. À cho em hỏi tiền cọc là bao nhiêu và thời gian báo trước khi dọn đi là mấy ngày ạ?', hint: { vi: 'Hỏi "security deposit" và "notice period".', en: 'Ask about "security deposit" and "notice period".' } },
          { speaker: 'partner', en: 'One month’s deposit, and thirty days’ notice before the end of the twelve-month lease.', vi: 'Cọc một tháng, và báo trước 30 ngày trước khi hết hạn hợp đồng 12 tháng.' },
          { speaker: 'learner', en: 'That sounds fair! If I sign a two-year lease, would you be open to including a parking spot?', vi: 'Nghe hợp lý quá ạ! Nếu em ký hợp đồng hai năm, chị có thể bao gồm thêm một chỗ để xe được không ạ?', hint: { vi: 'Thử thương lượng nhẹ bằng "would you be open to...".', en: 'Negotiate politely using "would you be open to...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w91-c1', label: { vi: 'Hỏi đủ thông tin tiện ích, nội thất & tiền cọc', en: 'Covered utilities, furnishings & deposit' }, description: { vi: 'Dùng chuẩn "furnished", "utilities", "security deposit".', en: 'Asked clearly about all key rental costs.' }, maxPoints: 5 },
        { id: 'w91-c2', label: { vi: 'Kiểm tra điều khoản hợp đồng & thương lượng khéo', en: 'Clarified lease terms & negotiated politely' }, description: { vi: 'Hỏi "notice period" và đề xuất điều kiện trao đổi hợp lý.', en: 'Checked notice period and made a polite offer.' }, maxPoints: 5 },
        { id: 'w91-c3', label: { vi: 'Phát âm rõ ràng, ngữ điệu lịch sự', en: 'Clear pronunciation & polite tone' }, description: { vi: 'Nhấn đúng trọng âm "utilities", "maintenance", "deposit".', en: 'Accurate stress and courteous delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_87_TO_91: LessonDay[] = [
  ...WEEK_87,
  ...WEEK_88,
  ...WEEK_89,
  ...WEEK_90,
  ...WEEK_91,
];
