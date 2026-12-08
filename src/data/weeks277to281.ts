import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_277 = buildWeekLessons({
  weekNumber: 277,
  level: 'Level B1→B2',
  weekTitleVi: 'Nghe podcast & phỏng vấn tốc độ bản xứ',
  weekTitleEn: 'Listening to Rapid Native Podcasts & Interviews',
  days: [
    {
      dayNumber: 1,
      slug: 'connected-speech-rapid-podcasts',
      title: { vi: 'Nhận diện nối âm & nuốt âm trong podcast tốc độ nhanh', en: 'Decoding Connected Speech in Rapid Podcasts' },
      subtitle: { vi: 'elision, assimilation, filler, tangent, gist', en: 'Follow fast native hosts without catching every word' },
      goal: {
        vi: 'Nắm bắt ý chính (gist) và thái độ người nói khi nghe podcast tốc độ tự nhiên có nối âm, nuốt âm.',
        en: 'Capture the gist and speaker attitude in fast-paced podcasts with natural connected speech.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với chặng nước rút cuối cùng của Level B1→B2 (Mod 11)! Ở tuần 277, chúng ta giải mã lý do người bản xứ nói rất nhanh: họ nối âm, rút gọn từ chức năng và hay rẽ nhánh câu chuyện (go off on a tangent).',
        en: 'Welcome to the final stretch of Level B1→B2 (Mod 11)! In Week 277, you will decode why native hosts sound so fast: connected speech, reduced function words, and conversational tangents.',
      },
      vocab: [
        { en: 'elision', ipa: '/ɪˈlɪʒ.ən/', vi: 'hiện tượng nuốt âm khi nói nhanh', example: 'In rapid speech, elision turns "want to" into something closer to "wanna".', exampleVi: 'Trong lời nói nhanh, hiện tượng nuốt âm biến "want to" nghe gần như "wanna".' },
        { en: 'gist', ipa: '/dʒɪst/', vi: 'ý chính, đại ý cốt lõi', example: 'Even at 1.2x speed, I managed to get the gist of the episode.', exampleVi: 'Dù ở tốc độ 1.2x, tôi vẫn nắm được đại ý của tập podcast.' },
        { en: 'go off on a tangent', ipa: '/ɡoʊ ɔːf ɑːn ə ˈtæn.dʒənt/', vi: 'nói lạc đề, rẽ sang chuyện khác', example: 'The host loves to go off on a tangent before answering the main question.', exampleVi: 'Người dẫn rất hay rẽ sang chuyện khác trước khi trả lời câu hỏi chính.' },
        { en: 'filler', ipa: '/ˈfɪl.ɚ/', vi: 'từ đệm (you know, sort of, I mean)', example: 'Native speakers rely on fillers to buy thinking time during interviews.', exampleVi: 'Người bản xứ dùng từ đệm để câu giờ suy nghĩ khi phỏng vấn.' },
        { en: 'catch on', ipa: '/kætʃ ɑːn/', vi: 'bắt kịp, hiểu ra', example: 'Once you catch on to their rhythm, fast podcasts feel far less intimidating.', exampleVi: 'Một khi bạn bắt kịp nhịp nói của họ, podcast nhanh sẽ bớt đáng sợ hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'Even though the host [went off on a tangent], the [gist] was that [remote teams need clearer rituals].',
          vi: 'Dù người dẫn [nói rẽ sang chuyện khác], [ý chính] vẫn là [nhóm từ xa cần nghi thức rõ ràng hơn].',
          note: { vi: 'Dùng "Even though..., the gist was that..." để tóm tắt podcast nhiều chi tiết nhiễu.', en: 'Use "Even though..., the gist was that..." to summarize noisy, fast audio.' },
        },
        {
          en: 'Once you filter out the [fillers], the core argument becomes [crystal clear].',
          vi: 'Một khi lọc bỏ [các từ đệm], lập luận cốt lõi trở nên [rõ như ban ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'elision /ɪˈlɪʒ.ən/ · tangent /ˈtæn.dʒənt/',
          ipa: '/ɪˈlɪʒ.ən · ˈtæn.dʒənt/',
          tip: { vi: 'Trong "elision", âm giữa là /ʒ/ (giống "vision"), không phải /z/.', en: 'Pronounce the middle consonant of "elision" as /ʒ/, like "vision".' },
          example: 'elision · tangent · gist',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        'When you listen to unscripted podcasts, speakers rarely pronounce every syllable cleanly.',
        'Through elision and weak forms, phrases like "kind of" and "going to" blend into the surrounding words.',
        'On top of that, guests frequently go off on a tangent, adding anecdotes and fillers mid-sentence.',
        'The secret is not translating word for word, but tracking stressed content words to grasp the gist.',
        'Once you catch on to that rhythm, rapid native interviews become genuinely enjoyable.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu ở tốc độ 1.05x, gạch chân các từ mang nghĩa chính được nhấn mạnh.', en: 'Listen at 1.05x speed and note the stressed content words.' },
        { vi: 'Thu âm tóm tắt ý chính của đoạn audio bằng 2 câu B2 mạch lạc.', en: 'Record a 2-sentence B2 summary of the audio gist.' },
      ],
      voicePromptEn: 'Even though native hosts use fillers and go off on tangents, tracking stressed words helps me catch the gist.',
      voicePromptVi: 'Dù người dẫn bản xứ dùng từ đệm và hay rẽ nhánh, việc bám vào từ được nhấn giúp tôi nắm ý chính.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe trích đoạn phỏng vấn hai nhà sáng lập công nghệ nói tốc độ cao!', en: 'Day 2: Listening to a rapid interview with two tech founders!' },
    },
    {
      dayNumber: 2,
      slug: 'rapid-podcast-interview-comprehension',
      title: { vi: 'Nghe hiểu phỏng vấn podcast: Ý ẩn & Thái độ', en: 'Podcast Interview: Implicit Meaning & Tone' },
      subtitle: { vi: 'unscripted, push back, play down, candid, takeaway', en: 'Catch subtle disagreement and key takeaways at full speed' },
      goal: {
        vi: 'Nghe hội thoại phỏng vấn tốc độ nhanh để nhận biết sự bất đồng ngầm và thông điệp chính.',
        en: 'Identify subtle disagreement, hedging, and key takeaways in a fast-paced interview.',
      },
      intro: {
        vi: 'Trong phỏng vấn thực tế, khách mời ít khi nói thẳng "I disagree". Họ thường nói giảm (play down) hoặc phản biện khéo (push back). Hôm nay bạn sẽ luyện nghe để bắt được sắc thái đó.',
        en: 'In real interviews, guests rarely say "I disagree" bluntly. Instead, they play down issues or push back tactfully.',
      },
      vocab: [
        { en: 'candid', ipa: '/ˈkæn.dɪd/', vi: 'thẳng thắn, chân thật (không né tránh)', example: 'The founder gave a surprisingly candid account of their early failures.', exampleVi: 'Nhà sáng lập đã chia sẻ thẳng thắn đến bất ngờ về những thất bại ban đầu.' },
        { en: 'play down', ipa: '/pleɪ daʊn/', vi: 'nói giảm, làm nhẹ mức độ nghiêm trọng', example: 'He tried to play down the budget delay, though his tone sounded tense.', exampleVi: 'Anh ấy cố nói nhẹ đi việc trễ ngân sách, dù giọng nghe khá căng.' },
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'phản biện lại, không đồng tình ngay', example: 'The host pushed back on the claim that AI replaces all entry-level roles.', exampleVi: 'Người dẫn đã phản biện lại nhận định rằng AI thay thế mọi vị trí mới vào nghề.' },
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'bài học / điểm rút ra chính', example: 'My biggest takeaway from the interview was to validate ideas early.', exampleVi: 'Điều tôi rút ra lớn nhất từ buổi phỏng vấn là phải kiểm chứng ý tưởng sớm.' },
      ],
      patterns: [
        {
          en: 'While the guest tried to [play down] the setback, the host [pushed back] by asking about [cash flow].',
          vi: 'Trong khi khách mời cố [nói giảm] sự cố, người dẫn [phản biện] bằng cách hỏi về [dòng tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'candid /ˈkæn.dɪd/ · takeaway /ˈteɪk.ə.weɪ/',
          ipa: '/ˈkæn.dɪd · ˈteɪk.ə.weɪ/',
          tip: { vi: 'Nhấn âm 1 ở cả hai từ: CAN-did, TAKE-uh-way.', en: 'Stress the first syllable in both: CAN-did, TAKE-uh-way.' },
          example: 'candid · takeaway · push back',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: 'So, Maya, your team pivoted twice last year. Was that a smooth transition, or did things get rocky?' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'I mean, every startup hits bumps, right? We tried to play down the panic externally, though internally it was intense.' },
        { speaker: 'A', speakerLabel: 'Host', text: 'Let me push back slightly—critics say you burned through capital too fast before testing demand.' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'To be completely candid, they have a point. My biggest takeaway is never scaling before product-market fit.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra ý ẩn.', en: 'Listen to the interview and answer the 3 comprehension questions.' },
        { vi: 'Kể lại quan điểm của Maya bằng 2 câu gián tiếp (reported speech).', en: 'Retell Maya’s admission using 2 reported-speech sentences.' },
      ],
      voicePromptEn: 'To be candid, the guest tried to play down the setback, yet the host pushed back on the spending.',
      voicePromptVi: 'Thẳng thắn mà nói, khách mời cố nói giảm sự cố, nhưng người dẫn vẫn phản biện về việc chi tiêu.',
      nextDayTeaser: { vi: 'Ngày 3: Phản ứng trước câu nói nhanh & xin làm rõ tự nhiên!', en: 'Day 3: Reacting to rapid speech & asking for clarification naturally!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn phỏng vấn giữa Host và Maya rồi chọn đáp án đúng.', en: 'Listen to the interview between the Host and Maya and choose the correct answer.' },
        items: [
          {
            id: 'w277d2-q1',
            question: { vi: 'Maya đã làm gì với sự hoang mang nội bộ khi công ty chuyển hướng?', en: 'How did Maya handle the internal panic externally?' },
            options: ['She announced it publicly right away', 'She tried to play it down', 'She blamed the host'],
            correctIndex: 1,
            explanation: { vi: 'Maya nói: "We tried to play down the panic externally, though internally it was intense."', en: 'Maya says they tried to play down the panic externally.' },
          },
          {
            id: 'w277d2-q2',
            question: { vi: 'Người dẫn (Host) đã phản biện điều gì?', en: 'What did the host push back on?' },
            options: ['Spending capital too fast before testing demand', 'Hiring too few engineers', 'Moving the office overseas'],
            correctIndex: 0,
            explanation: { vi: 'Host hỏi về việc tiêu vốn quá nhanh trước khi kiểm chứng nhu cầu.', en: 'The host notes critics say they burned through capital too fast before testing demand.' },
          },
          {
            id: 'w277d2-q3',
            question: { vi: 'Bài học lớn nhất (takeaway) của Maya là gì?', en: 'What is Maya’s biggest takeaway?' },
            options: ['Avoid pivoting altogether', 'Never scale before product-market fit', 'Stop giving candid interviews'],
            correctIndex: 1,
            explanation: { vi: 'Maya kết luận: "never scaling before product-market fit."', en: 'She concludes never to scale before product-market fit.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'interruptions-turn-taking-signals',
      title: { vi: 'Theo dõi tín hiệu chuyển lượt & chen lời trong talkshow', en: 'Tracking Turn-Taking & Interruptions' },
      subtitle: { vi: 'chime in, cut someone off, circle back, clarify, thread', en: 'Follow multi-speaker debates without losing the thread' },
      goal: {
        vi: 'Nhận diện các cụm từ chuyển lượt nói, cắt lời lịch sự và quay lại mạch chuyện trong talkshow nhiều người.',
        en: 'Recognize turn-taking cues, polite interruptions, and topic-return phrases in multi-speaker shows.',
      },
      intro: {
        vi: 'Podcast có 3–4 người nói cùng lúc rất dễ khiến người nghe mất dấu (lose the thread). Hôm nay bạn học các "biển báo giao thông" giúp bắt kịp ai đang chen vào và ai đang kéo câu chuyện quay lại.',
        en: 'Multi-guest podcasts make it easy to lose the thread. Today you will learn the verbal signposts hosts use to chime in and circle back.',
      },
      vocab: [
        { en: 'lose the thread', ipa: '/luːz ðə θred/', vi: 'mất dấu mạch câu chuyện', example: 'When three guests talk over each other, listeners quickly lose the thread.', exampleVi: 'Khi ba khách mời nói chồng lên nhau, người nghe rất dễ mất dấu mạch chuyện.' },
        { en: 'chime in', ipa: '/tʃaɪm ɪn/', vi: 'góp lời, xen vào đúng lúc', example: 'Feel free to chime in if you have a different perspective.', exampleVi: 'Cứ tự nhiên góp lời nếu bạn có góc nhìn khác nhé.' },
        { en: 'cut someone off', ipa: '/kʌt ˈsʌm.wʌn ɔːf/', vi: 'ngắt lời ai đó', example: 'Sorry to cut you off, but we only have two minutes left.', exampleVi: 'Xin lỗi đã ngắt lời bạn, nhưng chúng ta chỉ còn hai phút thôi.' },
        { en: 'circle back', ipa: '/ˈsɝː.kəl bæk/', vi: 'quay lại (vấn đề đã nhắc trước đó)', example: 'Let me circle back to the point you raised earlier about pricing.', exampleVi: 'Cho phép tôi quay lại ý bạn nêu lúc nãy về định giá.' },
      ],
      patterns: [
        {
          en: 'Sorry to [cut you off], could we [circle back] to [your earlier point] so we don’t [lose the thread]?',
          vi: 'Xin lỗi đã [ngắt lời bạn], mình [quay lại] [ý lúc nãy] để khỏi [mất mạch chuyện] được không?',
        },
        {
          en: 'Just to [chime in] on that, I think the real issue is [execution].',
          vi: 'Xin [góp lời] thêm ý đó một chút, tôi nghĩ vấn đề thật sự nằm ở [khâu thực thi].',
        },
      ],
      pronunciation: [
        {
          sound: 'thread /θred/ · chime in /tʃaɪm ɪn/',
          ipa: '/θred · tʃaɪm ɪn/',
          tip: { vi: 'Âm /θ/ trong "thread" đặt đầu lưỡi nhẹ giữa hai hàm răng, không đọc thành /t/.', en: 'Place the tongue tip gently between teeth for /θ/ in "thread".' },
          example: 'thread · chime in · circle back',
        },
      ],
      audioLines: [
        'If I could just chime in for a second, I think we are overlooking the user experience.',
        'Sorry to cut you off, Dan, but I want to make sure we do not lose the thread here.',
        'Let us circle back to Elena’s point about regulation before wrapping up this segment.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu chuyển lượt nói và nhại lại đúng ngữ điệu lịch sự nhưng dứt khoát.', en: 'Shadow the 3 turn-taking lines with a polite yet firm tone.' },
      ],
      voicePromptEn: 'Sorry to cut you off, but let us circle back to your earlier point so we do not lose the thread.',
      voicePromptVi: 'Xin lỗi đã ngắt lời bạn, nhưng hãy quay lại ý lúc nãy để chúng ta không mất mạch chuyện.',
      nextDayTeaser: { vi: 'Ngày 4: Cách nói giảm, ẩn ý & thái độ hoài nghi trong phỏng vấn!', en: 'Day 4: Detecting hedging & skepticism in interviews!' },
    },
    {
      dayNumber: 4,
      slug: 'hedging-skepticism-native-interviews',
      title: { vi: 'Nghe ra sự hoài nghi & cách nói rào đón', en: 'Spotting Hedging & Skepticism' },
      subtitle: { vi: 'hedging, skeptical, take with a pinch of salt, presumably', en: 'Read between the lines when speakers are cautious or doubtful' },
      goal: {
        vi: 'Phân biệt được khi nào diễn giả khẳng định chắc chắn và khi nào họ đang rào đón hoặc hoài nghi.',
        en: 'Distinguish strong conviction from cautious hedging or polite skepticism.',
      },
      intro: {
        vi: 'Ở trình độ B2, hiểu chữ thôi chưa đủ—bạn cần nghe ra giọng điệu hoài nghi qua các từ như "presumably", "supposedly", hoặc "take it with a pinch of salt".',
        en: 'At B2, literal meaning is not enough—you need to catch skepticism signaled by words like "presumably", "supposedly", or "take it with a pinch of salt".',
      },
      vocab: [
        { en: 'skeptical', ipa: '/ˈskep.tɪ.kəl/', vi: 'hoài nghi, chưa tin hẳn', example: 'Many economists remain skeptical about the short-term forecast.', exampleVi: 'Nhiều nhà kinh tế vẫn hoài nghi về dự báo ngắn hạn.' },
        { en: 'take with a pinch of salt', ipa: '/teɪk wɪð ə pɪntʃ əv sɔːlt/', vi: 'nghe có chọn lọc, đừng tin hoàn toàn', example: 'I take viral productivity hacks with a pinch of salt.', exampleVi: 'Tôi chỉ tin một phần những mẹo năng suất lan truyền trên mạng.' },
        { en: 'presumably', ipa: '/prɪˈzuː.mə.bli/', vi: 'có lẽ là, theo suy đoán hợp lý', example: 'Presumably, the new policy will take effect next quarter.', exampleVi: 'Có lẽ chính sách mới sẽ có hiệu lực vào quý tới.' },
        { en: 'supposedly', ipa: '/səˈpoʊ.zɪd.li/', vi: 'nghe đồn là, được cho là (mang sắc thái nghi ngờ)', example: 'The app supposedly doubles your reading speed, though I doubt it.', exampleVi: 'Ứng dụng đó được quảng cáo là tăng gấp đôi tốc độ đọc, dù tôi hơi nghi.' },
      ],
      patterns: [
        {
          en: 'I remain [skeptical] because the study [supposedly] ignored [long-term costs].',
          vi: 'Tôi vẫn [hoài nghi] vì nghiên cứu đó [nghe đâu] đã bỏ qua [chi phí dài hạn].',
        },
        {
          en: 'While [presumably] well-intentioned, I would [take that claim with a pinch of salt].',
          vi: 'Dù [có lẽ] xuất phát từ ý tốt, tôi vẫn [xem nhận định đó một cách dè dặt].',
        },
      ],
      pronunciation: [
        {
          sound: 'skeptical /ˈskep.tɪ.kəl/ · presumably /prɪˈzuː.mə.bli/',
          ipa: '/ˈskep.tɪ.kəl · prɪˈzuː.mə.bli/',
          tip: { vi: 'Trong "presumably", nhấn âm 2 ZOO: pri-ZOO-mub-lee.', en: 'Stress the second syllable in "presumably": pri-ZOO-mub-lee.' },
          example: 'skeptical · presumably · supposedly',
        },
      ],
      audioLines: [
        'The guest claimed the tool saves ten hours a week, which made the host visibly skeptical.',
        'Supposedly, it works out of the box, though I would take that promise with a pinch of salt.',
        'Presumably, independent data will come out later this year to settle the debate.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và xác định thái độ (tin tưởng hay hoài nghi) của người nói.', en: 'Listen to the 3 lines and identify the speaker’s skeptical stance.' },
      ],
      voicePromptEn: 'I remain skeptical of the forecast and would take those numbers with a pinch of salt.',
      voicePromptVi: 'Tôi vẫn hoài nghi về dự báo đó và sẽ nhìn nhận các con số một cách dè dặt.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt một tập podcast 60 giây chuẩn phong cách B2!', en: 'Day 5: Delivering a crisp 60-second podcast recap!' },
    },
    {
      dayNumber: 5,
      slug: 'delivering-podcast-recap-b2',
      title: { vi: 'Tóm tắt lại podcast & phỏng vấn trong 1 phút', en: 'Delivering a Crisp 60-Second Podcast Recap' },
      subtitle: { vi: 'in a nutshell, compelling, nuance, counterargument, resonate', en: 'Synthesize host questions, guest claims, and your takeaway' },
      goal: {
        vi: 'Trình bày lại nội dung một tập podcast dài thành bản tóm tắt 1 phút có cấu trúc rõ ràng.',
        en: 'Condense a fast-paced podcast episode into a structured 1-minute spoken recap.',
      },
      intro: {
        vi: 'Nghe hiểu giỏi nhất là khi bạn kể lại được cho người khác nghe. Hôm nay bạn ghép nối từ khóa của cả tuần thành một bài tóm tắt podcast mạch lạc.',
        en: 'True listening mastery shows when you can retell what you heard. Today you synthesize this week’s vocabulary into a 1-minute recap.',
      },
      vocab: [
        { en: 'in a nutshell', ipa: '/ɪn ə ˈnʌt.ʃel/', vi: 'tóm lại ngắn gọn là', example: 'In a nutshell, the episode argues for slower, more deliberate hiring.', exampleVi: 'Tóm lại ngắn gọn, tập podcast ủng hộ việc tuyển dụng chậm mà chắc.' },
        { en: 'compelling', ipa: '/kəmˈpel.ɪŋ/', vi: 'thuyết phục, lôi cuốn', example: 'She made a compelling case for four-day workweeks.', exampleVi: 'Cô ấy đưa ra lập luận rất thuyết phục cho tuần làm việc 4 ngày.' },
        { en: 'resonate with', ipa: '/ˈrez.ə.neɪt wɪð/', vi: 'chạm tới cảm xúc, đồng cảm với', example: 'Her candid story really resonated with young professionals.', exampleVi: 'Câu chuyện thẳng thắn của cô ấy thực sự chạm tới nhiều người đi làm trẻ.' },
      ],
      patterns: [
        {
          en: '[In a nutshell], the episode explores [topic], and what [resonated with] me most was [key takeaway].',
          vi: '[Tóm lại ngắn gọn], tập này bàn về [chủ đề], và điều khiến tôi [tâm đắc] nhất là [bài học chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'compelling /kəmˈpel.ɪŋ/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/kəmˈpel.ɪŋ · ˈrez.ə.neɪt/',
          tip: { vi: 'Âm "s" trong "resonate" đọc là /z/: REZ-uh-nate.', en: 'The "s" in "resonate" is voiced /z/: REZ-uh-nate.' },
          example: 'compelling · resonate · in a nutshell',
        },
      ],
      audioLines: [
        'I just finished a rapid-fire podcast interview about burnout in creative industries.',
        'In a nutshell, the guest gave a candid account of how overwork nearly wrecked her health.',
        'Even when the host pushed back on her claims, she made a compelling case for setting hard limits.',
        'What resonated with me most was her takeaway: rest is not a reward, it is part of the job.',
      ],
      missionSteps: [
        { vi: 'Nghe bài tóm tắt mẫu rồi thu âm phiên bản 45–60 giây về một podcast bạn thích.', en: 'Listen to the model recap and record your own 45–60s podcast summary.' },
      ],
      voicePromptEn: 'In a nutshell, the guest made a compelling case, and her candid takeaway really resonated with me.',
      voicePromptVi: 'Tóm lại ngắn gọn, khách mời đã lập luận rất thuyết phục và chia sẻ thẳng thắn của cô ấy khiến tôi rất tâm đắc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về kỹ năng nghe podcast!', en: 'Day 6: Rapid-fire Speed Drill on podcast listening!' },
    },
    {
      dayNumber: 6,
      slug: 'week277-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nghe podcast tốc độ cao', en: 'Speed Drill: Rapid Podcast Comprehension' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây ở cấp độ B2', en: 'Respond smoothly within 5–6 seconds at B2' },
      goal: {
        vi: 'Phản xạ nhanh khi bình luận về podcast, cách nghe hiểu và thái độ người nói.',
        en: 'Respond rapidly when discussing podcast habits, implicit tone, and takeaways.',
      },
      intro: {
        vi: 'Vào bài Speed Drill! Trả lời trọn câu, dùng từ khóa B2 như gist, candid, push back, skeptical.',
        en: 'Time for Speed Drill! Answer in full sentences using B2 vocabulary such as gist, candid, push back, and skeptical.',
      },
      vocab: [
        { en: 'keep up with', ipa: '/kiːp ʌp wɪð/', vi: 'theo kịp', example: 'Shadowing helps me keep up with native hosts.', exampleVi: 'Luyện nhại giúp tôi theo kịp các host bản xứ.' },
      ],
      patterns: [
        {
          en: 'To [keep up with] fast speakers, I focus on [the gist] rather than [every single filler].',
          vi: 'Để [theo kịp] người nói nhanh, tôi tập trung vào [ý chính] thay vì [từng từ đệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'gist · candid · skeptical',
          ipa: '/dʒɪst · ˈkæn.dɪd · ˈskep.tɪ.kəl/',
          tip: { vi: 'Bật rõ âm cuối /st/ trong "gist".', en: 'Release the final /st/ cluster in "gist".' },
          example: 'gist · candid · skeptical',
        },
      ],
      audioLines: [
        'How do you catch the gist of a fast podcast? I track stressed words and ignore the fillers.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'When speakers go off on a tangent, I wait for them to circle back to the main point.',
      voicePromptVi: 'Khi người nói rẽ sang chuyện khác, tôi đợi họ quay lại ý chính.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn luận tập podcast cùng bạn đồng hành!', en: 'Day 7: Role-play dissecting a podcast episode!' },
      speedDrill: [
        {
          id: 'w277-sd1',
          questionEn: 'What do you do when a native podcast host speaks too fast?',
          questionVi: 'Bạn làm gì khi người dẫn podcast bản xứ nói quá nhanh?',
          responseSeconds: 6,
          modelAnswerEn: 'Instead of translating every word, I focus on stressed content words to catch the gist.',
          hintVi: 'Dùng "catch the gist" và "stressed content words".',
        },
        {
          id: 'w277-sd2',
          questionEn: 'Why do speakers use fillers like "you know" or "I mean" in interviews?',
          questionVi: 'Tại sao người nói hay dùng từ đệm trong phỏng vấn?',
          responseSeconds: 5,
          modelAnswerEn: 'They use fillers to buy thinking time while speaking unscripted.',
          hintVi: 'Dùng "buy thinking time" và "unscripted".',
        },
        {
          id: 'w277-sd3',
          questionEn: 'How can you tell when an interviewer disagrees politely?',
          questionVi: 'Làm sao nhận ra người phỏng vấn đang bất đồng một cách lịch sự?',
          responseSeconds: 6,
          modelAnswerEn: 'They often push back gently or ask skeptical follow-up questions.',
          hintVi: 'Dùng "push back" hoặc "skeptical".',
        },
        {
          id: 'w277-sd4',
          questionEn: 'What makes a podcast guest memorable to you?',
          questionVi: 'Điều gì khiến một khách mời podcast trở nên đáng nhớ với bạn?',
          responseSeconds: 6,
          modelAnswerEn: 'A candid story with a compelling takeaway always resonates with me.',
          hintVi: 'Dùng "candid", "compelling", "resonate with".',
        },
        {
          id: 'w277-sd5',
          questionEn: 'How do you react when someone makes an exaggerated claim on a show?',
          questionVi: 'Bạn phản ứng thế nào khi ai đó đưa ra tuyên bố phóng đại trên sóng?',
          responseSeconds: 6,
          modelAnswerEn: 'I stay skeptical and take that claim with a pinch of salt until I see data.',
          hintVi: 'Dùng "take ... with a pinch of salt".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week277-roleplay',
      title: { vi: 'Nhập vai: Bàn luận về tập podcast vừa nghe', en: 'Role-Play: Dissecting a Rapid Podcast Episode' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng đồng nghiệp Sam', en: '8-turn discussion with colleague Sam' },
      goal: {
        vi: 'Trao đổi tự nhiên về ý chính, sắc thái phản biện và bài học rút ra từ một tập podcast.',
        en: 'Discuss the gist, subtle pushback, and personal takeaways from a podcast episode.',
      },
      intro: {
        vi: 'Bạn và Sam vừa nghe chung một tập podcast phỏng vấn tốc độ cao về tương lai làm việc từ xa. Hãy cùng mổ xẻ các chi tiết hay nhất nhé!',
        en: 'You and Sam both listened to a fast-paced podcast episode on the future of remote work. Break down the highlights together!',
      },
      vocab: [
        { en: 'dissect', ipa: '/daɪˈsekt/', vi: 'mổ xẻ, phân tích kỹ', example: 'Let’s dissect the second half of the interview.', exampleVi: 'Hãy cùng phân tích kỹ nửa sau của buổi phỏng vấn.' },
      ],
      patterns: [
        {
          en: 'Did you catch how the host [pushed back] when the guest tried to [play down] [that issue]?',
          vi: 'Bạn có để ý cách người dẫn [phản biện] khi khách mời cố [nói giảm] [vấn đề đó] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'dissect · candid · takeaway',
          ipa: '/daɪˈsekt · ˈkæn.dɪd · ˈteɪk.ə.weɪ/',
          tip: { vi: 'Nhấn âm 2 trong "dissect": dai-SEKT.', en: 'Stress the second syllable in "dissect": dai-SEKT.' },
          example: 'dissect · candid · takeaway',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you finish that podcast episode on remote work yet? They talked so fast!' },
        { speaker: 'B', text: 'I did! Once I filtered out the fillers and tangents, the gist was super clear.' },
        { speaker: 'A', text: 'Right? I loved how the host pushed back when the guest played down team isolation.' },
        { speaker: 'B', text: 'Same here. My biggest takeaway was that async tools only work with explicit rules.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt đối thoại cùng Sam và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'In a nutshell, the host pushed back effectively, and the guest’s candid takeaway resonated with me.',
      voicePromptVi: 'Tóm lại ngắn gọn, người dẫn đã phản biện rất hay và chia sẻ thẳng thắn của khách mời khiến tôi rất tâm đắc.',
      nextDayTeaser: { vi: 'Tuần 278: Viết bài luận nêu quan điểm 250 từ chuẩn B2!', en: 'Week 278: Writing Structured Opinion Essays (250 Words)!' },
      rolePlay: {
        scenario: { vi: 'Thảo luận cùng Sam về một tập podcast tốc độ nhanh vừa nghe.', en: 'Dissecting a fast-paced podcast episode with colleague Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Người nghe cùng chia sẻ cảm nhận (Co-listener)',
        lines: [
          { speaker: 'partner', en: 'Hey! Did you manage to listen to that tech podcast I sent over? The host talks at lightning speed.', vi: 'Này! Bạn đã nghe tập podcast công nghệ mình gửi chưa? Người dẫn nói nhanh như chớp luôn.' },
          { speaker: 'learner', en: 'I did! With all the elision and fillers, it was intense at first, but I caught the gist.', vi: 'Mình nghe rồi! Với bao nhiêu nối âm và từ đệm, lúc đầu hơi căng nhưng mình vẫn nắm được ý chính.', hint: { vi: 'Dùng "elision", "fillers" và "caught the gist".', en: 'Use "elision", "fillers", and "caught the gist".' } },
          { speaker: 'partner', en: 'Nice! Did you lose the thread when the guest went off on that tangent about office snacks?', vi: 'Hay quá! Bạn có bị mất mạch lúc khách mời rẽ sang chuyện đồ ăn vặt văn phòng không?' },
          { speaker: 'learner', en: 'Almost, but luckily the host circled back to productivity metrics right after.', vi: 'Suýt thì mất mạch, nhưng may là ngay sau đó người dẫn đã kéo lại về chỉ số hiệu suất.', hint: { vi: 'Dùng "circled back to".', en: 'Use "circled back to".' } },
          { speaker: 'partner', en: 'True. What did you think when the guest tried to play down the drop in collaboration?', vi: 'Đúng rồi. Bạn nghĩ sao lúc khách mời cố nói giảm chuyện sụt giảm tương tác nhóm?' },
          { speaker: 'learner', en: 'Honestly, I was skeptical. I am glad the host pushed back and asked for candid numbers.', vi: 'Thật lòng mình thấy hơi hoài nghi. Mình mừng là người dẫn đã phản biện và hỏi số liệu thẳng thắn.', hint: { vi: 'Dùng "skeptical", "pushed back" và "candid".', en: 'Use "skeptical", "pushed back", and "candid".' } },
          { speaker: 'partner', en: 'Me too. So, in a nutshell, what was your biggest takeaway from the episode?', vi: 'Mình cũng vậy. Vậy tóm lại ngắn gọn, bài học lớn nhất bạn rút ra từ tập này là gì?' },
          { speaker: 'learner', en: 'In a nutshell, hybrid policies need clear rules—that compelling point really resonated with me.', vi: 'Tóm lại ngắn gọn, mô hình kết hợp cần quy tắc rõ ràng—lập luận thuyết phục đó rất chạm tới mình.', hint: { vi: 'Dùng "In a nutshell", "compelling" và "resonated with".', en: 'Use "In a nutshell", "compelling", and "resonated with".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w277-c1', label: { vi: 'Phân tích mạch nghe & sắc thái', en: 'Flow & tone analysis' }, description: { vi: 'Dùng tự nhiên "gist", "circle back", "play down", "push back".', en: 'Used podcast analysis vocabulary accurately.' }, maxPoints: 5 },
        { id: 'w277-c2', label: { vi: 'Diễn đạt thái độ hoài nghi & bài học rút ra', en: 'Skepticism & takeaway' }, description: { vi: 'Trình bày rõ quan điểm cá nhân với "skeptical", "in a nutshell", "resonate with".', en: 'Expressed critical listening stance clearly.' }, maxPoints: 5 },
        { id: 'w277-c3', label: { vi: 'Nhịp độ & phát âm B2 tự nhiên', en: 'B2 pacing & pronunciation' }, description: { vi: 'Phát âm chuẩn "elision", "candid", "dissect" và giữ nhịp tự tin.', en: 'Clear stress and natural conversational rhythm.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_278 = buildWeekLessons({
  weekNumber: 278,
  level: 'Level B1→B2',
  weekTitleVi: 'Viết bài luận nêu quan điểm 250 từ',
  weekTitleEn: 'Writing Structured Opinion Essays (250 Words)',
  days: [
    {
      dayNumber: 1,
      slug: 'thesis-statement-essay-blueprint',
      title: { vi: 'Mở bài & Câu luận điểm (Thesis Statement) sắc bén', en: 'Crafting a Sharp Hook & Thesis Statement' },
      subtitle: { vi: 'thesis statement, stance, outweigh, contentious, blueprint', en: 'Anchor a 250-word B2 opinion essay from sentence one' },
      goal: {
        vi: 'Viết và nói được câu mở bài dẫn dắt vấn đề gây tranh cãi kèm câu luận điểm (thesis statement) rõ ràng.',
        en: 'Frame a debatable topic and state a clear thesis statement for a 250-word essay.',
      },
      intro: {
        vi: 'Tuần 278 chuyển sang kỹ năng viết học thuật/chuyên nghiệp cốt lõi của B2: bài luận 250 từ. Một mở bài tốt chỉ cần 2–3 câu: dẫn bối cảnh + nêu rõ lập trường (stance) của bạn.',
        en: 'Week 278 tackles a core B2 skill: the 250-word opinion essay. A strong introduction needs just 2–3 sentences: context plus your clear stance.',
      },
      vocab: [
        { en: 'contentious', ipa: '/kənˈten.ʃəs/', vi: 'gây tranh cãi, nhiều ý kiến trái chiều', example: 'Banning smartphones in schools remains a contentious issue.', exampleVi: 'Việc cấm điện thoại thông minh ở trường học vẫn là vấn đề gây tranh cãi.' },
        { en: 'thesis statement', ipa: '/ˈθiː.sɪs ˈsteɪt.mənt/', vi: 'câu luận điểm chính của bài luận', example: 'A crisp thesis statement tells the reader your exact position upfront.', exampleVi: 'Một câu luận điểm sắc gọn cho người đọc biết ngay lập trường của bạn.' },
        { en: 'stance', ipa: '/stæns/', vi: 'lập trường, quan điểm', example: 'You should maintain a consistent stance throughout the essay.', exampleVi: 'Bạn nên giữ lập trường nhất quán xuyên suốt bài luận.' },
        { en: 'outweigh', ipa: '/ˌaʊtˈweɪ/', vi: 'lớn hơn, vượt trội hơn (lợi ích hơn tác hại)', example: 'In my view, the long-term benefits far outweigh the initial costs.', exampleVi: 'Theo quan điểm của tôi, lợi ích dài hạn vượt xa chi phí ban đầu.' },
      ],
      patterns: [
        {
          en: 'Whether [remote work] helps or harms [team culture] is a [contentious] question; however, I firmly believe the benefits [outweigh] the drawbacks.',
          vi: 'Việc [làm từ xa] có lợi hay hại cho [văn hóa nhóm] là câu hỏi [gây tranh cãi]; tuy nhiên, tôi tin chắc lợi ích [vượt trội hơn] hạn chế.',
        },
      ],
      pronunciation: [
        {
          sound: 'contentious /kənˈten.ʃəs/ · thesis /ˈθiː.sɪs/',
          ipa: '/kənˈten.ʃəs · ˈθiː.sɪs/',
          tip: { vi: 'Nhấn âm 2 TEN trong "contentious": kun-TEN-shus.', en: 'Stress TEN in "contentious": kun-TEN-shus.' },
          example: 'contentious · thesis · outweigh',
        },
      ],
      audioLines: [
        'A 250-word B2 essay does not need flowery language; it needs clarity and structure.',
        'Start by introducing a contentious topic in one concise sentence.',
        'Next, deliver a thesis statement that signals your exact stance without hedging.',
        'For example: while the transition carries short-term costs, the long-term gains clearly outweigh them.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thử nói to câu mở bài + thesis statement cho chủ đề "học trực tuyến".', en: 'Listen and speak aloud an intro + thesis statement on online learning.' },
      ],
      voicePromptEn: 'Although AI tools raise contentious questions, I believe their educational benefits outweigh the risks.',
      voicePromptVi: 'Dù công cụ AI đặt ra nhiều câu hỏi gây tranh cãi, tôi tin lợi ích giáo dục vượt trội hơn rủi ro.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân tích cấu trúc đoạn thân bài PEEL (Point–Evidence–Explain–Link)!', en: 'Day 2: Listening to a breakdown of PEEL body paragraphs!' },
    },
    {
      dayNumber: 2,
      slug: 'peel-body-paragraphs-evidence',
      title: { vi: 'Phát triển thân bài theo khung PEEL', en: 'Developing Body Paragraphs with PEEL' },
      subtitle: { vi: 'topic sentence, substantiate, concrete example, coherent', en: 'Turn one main idea into a tight 80-word paragraph' },
      goal: {
        vi: 'Nghe hiểu cách xây dựng đoạn thân bài chặt chẽ gồm câu chủ đề, dẫn chứng cụ thể và câu chốt liên kết.',
        en: 'Understand how to build cohesive body paragraphs with a topic sentence, evidence, and explanation.',
      },
      intro: {
        vi: 'Lỗi phổ biến nhất khi viết bài 250 từ là liệt kê quá nhiều ý nhưng không giải thích sâu. Khung PEEL giúp mỗi đoạn thân bài (~80 từ) chỉ tập trung 1 luận điểm đắt giá.',
        en: 'The most common mistake in 250-word essays is listing too many shallow points. PEEL keeps each 80-word paragraph focused on one strong argument.',
      },
      vocab: [
        { en: 'topic sentence', ipa: '/ˈtɑː.pɪk ˈsen.təns/', vi: 'câu chủ đề (mở đầu đoạn)', example: 'Every body paragraph should open with a clear topic sentence.', exampleVi: 'Mỗi đoạn thân bài nên mở đầu bằng một câu chủ đề rõ ràng.' },
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh, củng cố bằng dẫn chứng', example: 'Always substantiate your claim with a concrete example.', exampleVi: 'Luôn củng cố nhận định của bạn bằng một ví dụ cụ thể.' },
        { en: 'concrete', ipa: '/ˈkɑːn.kriːt/', vi: 'cụ thể, rõ ràng (không mơ hồ)', example: 'Give a concrete scenario rather than vague generalizations.', exampleVi: 'Hãy đưa ra tình huống cụ thể thay vì nói chung chung.' },
        { en: 'coherent', ipa: '/koʊˈhɪr.ənt/', vi: 'mạch lạc, gắn kết', example: 'Linking words keep your argument coherent from start to finish.', exampleVi: 'Từ nối giúp lập luận của bạn mạch lạc từ đầu đến cuối.' },
      ],
      patterns: [
        {
          en: 'First and foremost, [topic sentence]. A [concrete] illustration of this is [example], which [substantiates] the idea that [link].',
          vi: 'Trước hết, [câu chủ đề]. Một minh họa [cụ thể] cho điều này là [ví dụ], qua đó [củng cố] nhận định rằng [liên kết].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · coherent /koʊˈhɪr.ənt/',
          ipa: '/səbˈstæn.ʃi.eɪt · koʊˈhɪr.ənt/',
          tip: { vi: 'Nhấn âm 2 STAN trong "substantiate": sub-STAN-shee-ate.', en: 'Stress STAN in "substantiate": sub-STAN-shee-ate.' },
          example: 'substantiate · concrete · coherent',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Coach', text: 'Your first draft has good ideas, yet the second paragraph feels rushed.' },
        { speaker: 'B', speakerLabel: 'Writer', text: 'I tried to squeeze three separate reasons into eighty words, so none of them sounded convincing.' },
        { speaker: 'A', speakerLabel: 'Coach', text: 'Exactly. Pick one strong point for your topic sentence, then substantiate it with a concrete example.' },
        { speaker: 'B', speakerLabel: 'Writer', text: 'Got it—that will make the whole essay far more coherent and persuasive.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Coach và Writer, sau đó hoàn thành 3 câu hỏi trắc nghiệm.', en: 'Listen to the coaching dialogue and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'Instead of listing three weak points, I will substantiate one topic sentence with a concrete example.',
      voicePromptVi: 'Thay vì liệt kê ba ý yếu, tôi sẽ củng cố một câu chủ đề bằng ví dụ cụ thể.',
      nextDayTeaser: { vi: 'Ngày 3: Nhượng bộ & Phản biện (Concession & Refutation) ghi điểm B2!', en: 'Day 3: Concession & Refutation for top B2 marks!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe trao đổi giữa Coach và Writer và chọn đáp án đúng.', en: 'Listen to the exchange between Coach and Writer and choose the correct answer.' },
        items: [
          {
            id: 'w278d2-q1',
            question: { vi: 'Vì sao đoạn thứ hai trong bản nháp nghe bị vội?', en: 'Why did the second paragraph feel rushed?' },
            options: ['It was over 200 words long', 'It squeezed three separate reasons into 80 words', 'It had no conclusion'],
            correctIndex: 1,
            explanation: { vi: 'Writer nói đã cố nhét 3 lý do riêng biệt vào 80 từ.', en: 'The writer squeezed three separate reasons into eighty words.' },
          },
          {
            id: 'w278d2-q2',
            question: { vi: 'Coach khuyên nên làm gì sau câu chủ đề?', en: 'What does the coach advise doing after the topic sentence?' },
            options: ['Adding two more unrelated claims', 'Substantiating it with a concrete example', 'Deleting the introduction'],
            correctIndex: 1,
            explanation: { vi: 'Coach khuyên chọn 1 ý mạnh và chứng minh bằng ví dụ cụ thể.', en: 'The coach advises picking one strong point and substantiating it with a concrete example.' },
          },
          {
            id: 'w278d2-q3',
            question: { vi: 'Kết quả mong đợi của sự thay đổi này là gì?', en: 'What is the expected result of this change?' },
            options: ['A shorter essay', 'A more coherent and persuasive essay', 'Fewer linking words'],
            correctIndex: 1,
            explanation: { vi: 'Writer nhận ra bài luận sẽ mạch lạc (coherent) và thuyết phục (persuasive) hơn.', en: 'The essay will become far more coherent and persuasive.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'concession-counterargument-b2',
      title: { vi: 'Kỹ thuật nhượng bộ & phản biện (Concession)', en: 'Concession & Counterargument Techniques' },
      subtitle: { vi: 'admittedly, granted, counterargument, refute, short-sighted', en: 'Acknowledge the other side before dismantling it' },
      goal: {
        vi: 'Sử dụng cấu trúc nhượng bộ (Admittedly..., Granted...) để tăng độ khách quan và thuyết phục ở trình độ B2.',
        en: 'Use concession markers to acknowledge opposing views before refuting them convincingly.',
      },
      intro: {
        vi: 'Bài luận B2 điểm cao không bao giờ phiến diện. Bạn thừa nhận ngắn gọn mặt hợp lý của phe đối lập (concession), rồi phản biện lại (refute) để khẳng định quan điểm mình.',
        en: 'High-scoring B2 essays are never one-sided. You briefly concede a valid opposing point, then refute it to strengthen your own thesis.',
      },
      vocab: [
        { en: 'admittedly', ipa: '/ədˈmɪt.ɪd.li/', vi: 'phải thừa nhận rằng', example: 'Admittedly, transitioning to green energy requires heavy upfront investment.', exampleVi: 'Phải thừa nhận rằng chuyển sang năng lượng xanh đòi hỏi đầu tư ban đầu lớn.' },
        { en: 'counterargument', ipa: '/ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/', vi: 'luận điểm phản bác / ý kiến trái chiều', example: 'Addressing a counterargument shows mature critical thinking.', exampleVi: 'Xử lý ý kiến trái chiều cho thấy tư duy phản biện chín chắn.' },
        { en: 'refute', ipa: '/rɪˈfjuːt/', vi: 'bác bỏ (bằng lý lẽ)', example: 'You can refute that objection by pointing to recent productivity data.', exampleVi: 'Bạn có thể bác bỏ phản đối đó bằng cách chỉ ra dữ liệu năng suất gần đây.' },
        { en: 'short-sighted', ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/', vi: 'thiển cận, chỉ nhìn ngắn hạn', example: 'Cutting training budgets to save cash is a short-sighted strategy.', exampleVi: 'Cắt ngân sách đào tạo để tiết kiệm tiền mặt là chiến lược thiển cận.' },
      ],
      patterns: [
        {
          en: '[Admittedly], critics argue that [opposing point]; nevertheless, this view is [short-sighted] because [reason].',
          vi: '[Phải thừa nhận rằng] phe phản đối cho rằng [ý trái chiều]; tuy nhiên, góc nhìn này hơi [thiển cận] vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'admittedly /ədˈmɪt.ɪd.li/ · refute /rɪˈfjuːt/',
          ipa: '/ədˈmɪt.ɪd.li · rɪˈfjuːt/',
          tip: { vi: 'Nhấn âm 2 MIT trong "admittedly" và FYOOT trong "refute".', en: 'Stress MIT in "admittedly" and FYOOT in "refute".' },
          example: 'admittedly · counterargument · refute',
        },
      ],
      audioLines: [
        'Admittedly, critics raise a fair counterargument about the cost of public transit.',
        'Nevertheless, judging the project solely by this year’s budget is somewhat short-sighted.',
        'When we account for reduced traffic and cleaner air, the long-term return easily refutes that concern.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một cặp câu nhượng bộ – phản biện của riêng bạn.', en: 'Listen and record your own concession-and-refutation pair.' },
      ],
      voicePromptEn: 'Admittedly, the transition costs money; nevertheless, ignoring long-term gains is short-sighted.',
      voicePromptVi: 'Phải thừa nhận quá trình chuyển đổi tốn kém; tuy nhiên, bỏ qua lợi ích dài hạn là thiển cận.',
      nextDayTeaser: { vi: 'Ngày 4: Từ nối học thuật & Kết bài đắt giá không lặp chữ!', en: 'Day 4: Academic linking devices & punchy conclusions!' },
    },
    {
      dayNumber: 4,
      slug: 'cohesive-devices-punchy-conclusion',
      title: { vi: 'Từ nối học thuật & Kết bài súc tích', en: 'Cohesive Devices & Punchy Conclusions' },
      subtitle: { vi: 'consequently, conversely, reinforce, take precedence, concise', en: 'Connect ideas smoothly and close with impact' },
      goal: {
        vi: 'Thay thế các từ nối cơ bản (and, but, so) bằng liên từ B2 chính xác và viết kết bài không lặp nguyên văn mở bài.',
        en: 'Upgrade basic connectors to precise B2 cohesive devices and paraphrase your thesis in the conclusion.',
      },
      intro: {
        vi: 'Để bài luận 250 từ đọc mượt mà, bạn cần từ nối chỉ hệ quả (consequently), đối lập (conversely) và một kết bài diễn đạt lại luận điểm (paraphrase) đầy sức nặng.',
        en: 'To make a 250-word essay flow, use precise connectors like "consequently" and "conversely", and close by paraphrasing your thesis.',
      },
      vocab: [
        { en: 'consequently', ipa: '/ˈkɑːn.sə.kwent.li/', vi: 'do đó, kết quả là', example: 'Housing prices surged; consequently, many young families moved to the suburbs.', exampleVi: 'Giá nhà tăng vọt; do đó, nhiều gia đình trẻ chuyển ra ngoại ô.' },
        { en: 'conversely', ipa: '/kənˈvɝːs.li/', vi: 'ngược lại thì', example: 'Rigid schedules drain morale; conversely, flexible hours boost retention.', exampleVi: 'Lịch cứng nhắc làm giảm tinh thần; ngược lại, giờ linh hoạt giúp giữ chân nhân sự.' },
        { en: 'take precedence over', ipa: '/teɪk ˈpres.ə.dəns ˈoʊ.vɚ/', vi: 'được ưu tiên hơn', example: 'Public safety must take precedence over short-term convenience.', exampleVi: 'An toàn công cộng phải được ưu tiên hơn sự tiện lợi ngắn hạn.' },
        { en: 'reinforce', ipa: '/ˌriː.ɪnˈfɔːrs/', vi: 'củng cố thêm', example: 'This trend reinforces the need for lifelong digital literacy.', exampleVi: 'Xu hướng này củng cố thêm nhu cầu học kỹ năng số suốt đời.' },
      ],
      patterns: [
        {
          en: 'In conclusion, [paraphrased stance]; [consequently], [priority] should [take precedence over] [alternative].',
          vi: 'Tóm lại, [lập trường diễn đạt lại]; [do đó], [ưu tiên] nên [được đặt lên trên] [lựa chọn khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'consequently /ˈkɑːn.sə.kwent.li/ · precedence /ˈpres.ə.dəns/',
          ipa: '/ˈkɑːn.sə.kwent.li · ˈpres.ə.dəns/',
          tip: { vi: 'Trong "precedence", nhấn âm 1 PRES: PRES-uh-dens.', en: 'Stress the first syllable in "precedence": PRES-uh-dens.' },
          example: 'consequently · conversely · precedence',
        },
      ],
      audioLines: [
        'Rigid rules often trigger burnout; conversely, autonomy encourages ownership.',
        'Consequently, employee well-being should take precedence over constant availability.',
        'In conclusion, sustainable habits reinforce both individual health and company performance.',
      ],
      missionSteps: [
        { vi: 'Nghe và nói lại 3 câu sử dụng "conversely", "consequently" và "take precedence over".', en: 'Listen and repeat the 3 sentences with B2 cohesive devices.' },
      ],
      voicePromptEn: 'In conclusion, sustainable habits reinforce performance; consequently, well-being must take precedence.',
      voicePromptVi: 'Tóm lại, thói quen bền vững củng cố hiệu suất; do đó, sức khỏe tinh thần phải được ưu tiên hàng đầu.',
      nextDayTeaser: { vi: 'Ngày 5: Lập dàn ý & thuyết trình miệng bài luận 250 từ trong 1 phút!', en: 'Day 5: Outlining & speaking a 250-word essay structure in 1 minute!' },
    },
    {
      dayNumber: 5,
      slug: 'full-250-word-essay-walkthrough',
      title: { vi: 'Tổng hợp cấu trúc bài luận 250 từ hoàn chỉnh', en: 'Full 250-Word Essay Blueprint Walkthrough' },
      subtitle: { vi: '4-paragraph model: Intro → PEEL 1 → Concession + PEEL 2 → Conclusion', en: 'Map out a complete B2 opinion essay from start to finish' },
      goal: {
        vi: 'Nắm trọn khung 4 đoạn của bài luận 250 từ và trình bày lại mạch lập luận bằng lời nói rõ ràng.',
        en: 'Master the 4-paragraph 250-word blueprint and walk through a complete argument aloud.',
      },
      intro: {
        vi: 'Công thức vàng cho 250 từ: Mở bài (45 từ) + Thân bài 1 PEEL (80 từ) + Thân bài 2 Nhượng bộ & Phản biện (85 từ) + Kết bài (40 từ). Hôm nay bạn nghe bản mẫu hoàn chỉnh.',
        en: 'The golden 250-word split: Intro (45w) + Body 1 PEEL (80w) + Body 2 Concession (85w) + Conclusion (40w). Today you walk through a full model.',
      },
      vocab: [
        { en: 'overarching', ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/', vi: 'bao trùm, xuyên suốt', example: 'Keep one overarching thesis linking all four paragraphs.', exampleVi: 'Giữ một luận điểm bao trùm kết nối cả bốn đoạn.' },
        { en: 'word count', ipa: '/ˈwɝːd kaʊnt/', vi: 'số lượng từ', example: 'Respecting the 250-word count forces you to cut fluff.', exampleVi: 'Tuân thủ giới hạn 250 từ buộc bạn phải cắt bỏ chữ thừa.' },
      ],
      patterns: [
        {
          en: 'To stay within the [250-word] limit, my [overarching] argument is structured into [four tight paragraphs].',
          vi: 'Để giữ đúng giới hạn [250 từ], lập luận [xuyên suốt] của tôi được chia thành [bốn đoạn chặt chẽ].',
        },
      ],
      pronunciation: [
        {
          sound: 'overarching /ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          tip: { vi: 'Nhấn âm 3 ARCH: oh-ver-ARCH-ing.', en: 'Stress ARCH: oh-ver-ARCH-ing.' },
          example: 'overarching · word count · thesis',
        },
      ],
      audioLines: [
        'Should cities ban cars from historic centers? That contentious question has divided planners for years, yet I believe pedestrian zones clearly outweigh the inconvenience.',
        'First and foremost, cleaner air and safer streets revitalize local shops, as seen in major European capitals.',
        'Admittedly, delivery drivers face detours; conversely, ignoring urban pollution is short-sighted and harms public health.',
        'In conclusion, livability must take precedence, reinforcing why car-free centers are the smarter choice.',
      ],
      missionSteps: [
        { vi: 'Nghe dàn ý 4 đoạn mẫu và tự nói lại dàn ý 4 đoạn cho chủ đề "Cấm xe cá nhân ở trung tâm".', en: 'Listen and verbally outline the 4-paragraph essay on car-free centers.' },
      ],
      voicePromptEn: 'First, pedestrian zones revitalize shops; admittedly, detours exist, yet livability must take precedence.',
      voicePromptVi: 'Thứ nhất, phố đi bộ hồi sinh cửa hàng; dù có đường vòng, chất lượng sống vẫn phải được ưu tiên.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về lập luận & viết luận B2!', en: 'Day 6: Speed Drill on B2 essay structure & argumentation!' },
    },
    {
      dayNumber: 6,
      slug: 'week278-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tư duy lập luận bài luận 250 từ', en: 'Speed Drill: 250-Word Essay Argumentation' },
      subtitle: { vi: 'Bật ngay luận điểm, dẫn chứng và nhượng bộ trong 5–6 giây', en: 'Produce thesis statements, evidence, and concessions in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi được yêu cầu nêu lập trường, ví dụ cụ thể hoặc câu nhượng bộ cho đề luận B2.',
        en: 'Generate sharp thesis statements, concrete examples, and concessions under time pressure.',
      },
      intro: {
        vi: 'Trước khi đặt bút viết, người viết B2 giỏi có thể nói ra khung lập luận trong vài giây. Hãy thử thách tốc độ cùng 5 câu Speed Drill!',
        en: 'Before writing, strong B2 writers can state their argument orally in seconds. Test your speed with 5 prompts!',
      },
      vocab: [
        { en: 'brainstorm', ipa: '/ˈbreɪn.stɔːrm/', vi: 'động não tìm ý nhanh', example: 'Spend three minutes brainstorming before writing a single line.', exampleVi: 'Dành ba phút tìm ý trước khi viết dòng đầu tiên.' },
      ],
      patterns: [
        {
          en: 'My [thesis] is that [stance], [substantiated] by [concrete example].',
          vi: '[Luận điểm] của tôi là [lập trường], được [chứng minh] bằng [ví dụ cụ thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'thesis · substantiate · consequently',
          ipa: '/ˈθiː.sɪs · səbˈstæn.ʃi.eɪt · ˈkɑːn.sə.kwent.li/',
          tip: { vi: 'Giữ âm /θ/ rõ ở đầu "thesis".', en: 'Keep /θ/ crisp at the start of "thesis".' },
          example: 'thesis · substantiate · consequently',
        },
      ],
      audioLines: [
        'What makes a thesis statement effective? It states a clear stance on a contentious issue in one line.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Admittedly, strict deadlines add pressure; conversely, clear structure prevents wasted effort.',
      voicePromptVi: 'Phải thừa nhận hạn chót tạo áp lực; ngược lại, cấu trúc rõ ràng giúp tránh lãng phí công sức.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi phản biện dàn ý bài luận với giảng viên!', en: 'Day 7: Role-play defending your essay outline with a writing tutor!' },
      speedDrill: [
        {
          id: 'w278-sd1',
          questionEn: 'What should a strong B2 thesis statement do?',
          questionVi: 'Một câu luận điểm (thesis statement) chuẩn B2 cần làm được gì?',
          responseSeconds: 5,
          modelAnswerEn: 'It should state a clear, consistent stance on a contentious issue right in the introduction.',
          hintVi: 'Dùng "clear stance" và "contentious".',
        },
        {
          id: 'w278-sd2',
          questionEn: 'How do you stop a body paragraph from feeling vague?',
          questionVi: 'Làm sao để đoạn thân bài không bị mơ hồ, chung chung?',
          responseSeconds: 5,
          modelAnswerEn: 'I focus on one topic sentence and substantiate it with a concrete example.',
          hintVi: 'Dùng "substantiate" và "concrete example".',
        },
        {
          id: 'w278-sd3',
          questionEn: 'Why include a counterargument in an opinion essay?',
          questionVi: 'Tại sao nên đưa ý kiến trái chiều vào bài luận nêu quan điểm?',
          responseSeconds: 6,
          modelAnswerEn: 'Admitting a fair counterargument before refuting it makes my overall stance far more persuasive.',
          hintVi: 'Dùng "counterargument" và "refute".',
        },
        {
          id: 'w278-sd4',
          questionEn: 'What mistake should you avoid in a 250-word conclusion?',
          questionVi: 'Cần tránh lỗi nào khi viết kết bài 250 từ?',
          responseSeconds: 5,
          modelAnswerEn: 'Avoid introducing brand-new arguments; instead, paraphrase your thesis and reinforce the main takeaway.',
          hintVi: 'Dùng "paraphrase" hoặc "reinforce".',
        },
        {
          id: 'w278-sd5',
          questionEn: 'Give a one-sentence concession on remote work.',
          questionVi: 'Hãy nói một câu nhượng bộ về việc làm việc từ xa.',
          responseSeconds: 6,
          modelAnswerEn: 'Admittedly, remote work can feel isolating; nevertheless, its flexibility outweighs that drawback.',
          hintVi: 'Dùng "Admittedly..., nevertheless... outweighs...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week278-roleplay',
      title: { vi: 'Nhập vai: Bảo vệ dàn ý bài luận 250 từ với gia sư', en: 'Role-Play: Defending Your 250-Word Essay Outline' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng gia sư viết học thuật Claire', en: '8-turn writing tutorial with tutor Claire' },
      goal: {
        vi: 'Trình bày và bảo vệ cấu trúc 4 đoạn, dẫn chứng và lập luận phản biện cho bài luận 250 từ.',
        en: 'Present and defend your 4-paragraph outline, evidence, and refutation in a live tutorial.',
      },
      intro: {
        vi: 'Gia sư Claire đang xem dàn ý bài luận 250 từ của bạn về chủ đề: "Có nên rút ngắn tuần làm việc xuống 4 ngày không?". Hãy bảo vệ lập luận của mình thật thuyết phục!',
        en: 'Writing tutor Claire is reviewing your 250-word essay outline on the four-day workweek. Defend your structure and logic!',
      },
      vocab: [
        { en: 'tutorial', ipa: '/tuːˈtɔːr.i.əl/', vi: 'buổi hướng dẫn 1-1 / nhóm nhỏ', example: 'During the writing tutorial, we tightened the conclusion.', exampleVi: 'Trong buổi hướng dẫn viết, chúng tôi đã làm gọn lại phần kết bài.' },
      ],
      patterns: [
        {
          en: 'To [substantiate] my [thesis], I plan to [use a concrete example] and then [refute] the [counterargument].',
          vi: 'Để [chứng minh] [luận điểm], tôi dự định [dùng ví dụ cụ thể] rồi [bác bỏ] [ý kiến trái chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'tutorial · overarching · substantiate',
          ipa: '/tuːˈtɔːr.i.əl · ˌoʊ.vɚˈɑːr.tʃɪŋ · səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Phát âm rõ 4 âm tiết của "tutorial": too-TOR-ee-ul.', en: 'Pronounce all syllables clearly in "tutorial".' },
          example: 'tutorial · overarching · substantiate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let’s look at your 250-word outline on the four-day workweek. What is your thesis statement?' },
        { speaker: 'B', text: 'My stance is that although it raises staffing questions, higher focus clearly outweighs the shorter hours.' },
        { speaker: 'A', text: 'Solid. How will you substantiate that in body paragraph one?' },
        { speaker: 'B', text: 'I will cite a concrete pilot study where output held steady while burnout dropped sharply.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt bảo vệ dàn ý với Claire và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn tutorial with Claire and self-rate.' },
      ],
      voicePromptEn: 'My overarching thesis is that higher focus outweighs fewer hours, substantiated by a concrete pilot study.',
      voicePromptVi: 'Luận điểm bao trùm của tôi là sự tập trung cao vượt trội hơn số giờ ít đi, được chứng minh bằng thử nghiệm cụ thể.',
      nextDayTeaser: { vi: 'Tuần 279: Chủ trì cuộc gọi với đối tác quốc tế!', en: 'Week 279: Leading an International Stakeholder Call!' },
      rolePlay: {
        scenario: { vi: 'Buổi hướng dẫn viết cùng gia sư Claire về dàn ý bài luận 250 từ.', en: 'Defending a 250-word opinion essay outline with tutor Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Học viên bảo vệ dàn ý (Essay Writer)',
        lines: [
          { speaker: 'partner', en: 'Hi! Ready to review your 250-word essay outline on the four-day workweek? What is your overarching thesis?', vi: 'Chào bạn! Sẵn sàng xem dàn ý bài luận 250 từ về tuần làm việc 4 ngày chưa? Luận điểm bao trùm của bạn là gì?' },
          { speaker: 'learner', en: 'Yes! While it is a contentious idea, my stance is that higher productivity and retention outweigh the shorter schedule.', vi: 'Vâng! Dù đây là ý tưởng gây tranh cãi, lập trường của mình là năng suất và khả năng giữ người vượt trội hơn lịch làm ngắn lại.', hint: { vi: 'Dùng "contentious", "stance" và "outweigh".', en: 'Use "contentious", "stance", and "outweigh".' } },
          { speaker: 'partner', en: 'Clear stance. How do you plan to substantiate that in your first body paragraph without rambling?', vi: 'Lập trường rõ đấy. Bạn định chứng minh ý đó ở đoạn thân bài 1 thế nào để không lan man?' },
          { speaker: 'learner', en: 'I will open with one topic sentence on focus and substantiate it with a concrete company trial.', vi: 'Mình sẽ mở bằng một câu chủ đề về sự tập trung rồi chứng minh bằng một thử nghiệm doanh nghiệp cụ thể.', hint: { vi: 'Dùng "topic sentence", "substantiate" và "concrete".', en: 'Use "topic sentence", "substantiate", and "concrete".' } },
          { speaker: 'partner', en: 'Smart. What about critics who say customer-facing teams cannot afford to close on Fridays?', vi: 'Thông minh đấy. Thế còn ý kiến cho rằng nhóm chăm sóc khách hàng không thể nghỉ thứ Sáu thì sao?' },
          { speaker: 'learner', en: 'Admittedly, coverage is a fair counterargument; however, rotating shifts easily refutes that concern.', vi: 'Phải thừa nhận việc trực hỗ trợ là phản biện hợp lý; tuy nhiên, chia ca xoay vòng dễ dàng giải quyết nỗi lo đó.', hint: { vi: 'Dùng "Admittedly", "counterargument" và "refutes".', en: 'Use "Admittedly", "counterargument", and "refutes".' } },
          { speaker: 'partner', en: 'Nice refutation. How will you wrap up the conclusion within the 250-word count?', vi: 'Phản biện hay lắm. Bạn sẽ chốt kết bài thế nào trong giới hạn 250 từ?' },
          { speaker: 'learner', en: 'I will paraphrase my thesis concisely and stress that sustainable output must take precedence over hours.', vi: 'Mình sẽ diễn đạt lại luận điểm thật súc tích và nhấn mạnh hiệu suất bền vững phải được ưu tiên hơn số giờ.', hint: { vi: 'Dùng "concisely" và "take precedence over".', en: 'Use "concisely" and "take precedence over".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w278-c1', label: { vi: 'Luận điểm & cấu trúc PEEL chặt chẽ', en: 'Clear thesis & PEEL structure' }, description: { vi: 'Nêu được "stance", "topic sentence" và "substantiate" bằng ví dụ cụ thể.', en: 'Articulated thesis and concrete evidence clearly.' }, maxPoints: 5 },
        { id: 'w278-c2', label: { vi: 'Nhượng bộ & phản biện thuyết phục', en: 'Persuasive concession & refutation' }, description: { vi: 'Dùng chính xác "admittedly", "counterargument", "refute", "take precedence".', en: 'Handled opposing views with B2 concession markers.' }, maxPoints: 5 },
        { id: 'w278-c3', label: { vi: 'Diễn đạt mạch lạc & phát âm chuẩn', en: 'Coherent delivery & pronunciation' }, description: { vi: 'Phát âm rõ "contentious", "substantiate", "consequently".', en: 'Accurate stress and smooth academic phrasing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_279 = buildWeekLessons({
  weekNumber: 279,
  level: 'Level B1→B2',
  weekTitleVi: 'Chủ trì cuộc gọi với đối tác quốc tế',
  weekTitleEn: 'Leading an International Stakeholder Call',
  days: [
    {
      dayNumber: 1,
      slug: 'opening-agenda-setting-stakeholder-call',
      title: { vi: 'Mở đầu & Điều phối chương trình họp (Agenda)', en: 'Opening & Setting the Agenda on a Global Call' },
      subtitle: { vi: 'stakeholder, align on, agenda, kickoff, time-zone', en: 'Open an international call with executive presence' },
      goal: {
        vi: 'Mở đầu cuộc gọi đa quốc gia chuyên nghiệp, xác nhận mục tiêu và thống nhất lịch trình (agenda) trong 45 giây.',
        en: 'Open an international call smoothly, welcome time zones, and align stakeholders on the agenda.',
      },
      intro: {
        vi: 'Chủ trì cuộc gọi với đối tác quốc tế ở trình độ B2 đòi hỏi sự ngắn gọn, tôn trọng múi giờ và dẫn dắt rõ ràng ngay từ phút đầu tiên.',
        en: 'Leading a global stakeholder call at B2 requires crisp structure, time-zone awareness, and clear agenda setting from minute one.',
      },
      vocab: [
        { en: 'stakeholder', ipa: '/ˈsteɪkˌhoʊl.dɚ/', vi: 'bên liên quan / đối tác có ảnh hưởng', example: 'We invited key stakeholders from Tokyo, London, and Hanoi.', exampleVi: 'Chúng tôi đã mời các bên liên quan chủ chốt từ Tokyo, London và Hà Nội.' },
        { en: 'align on', ipa: '/əˈlaɪn ɑːn/', vi: 'thống nhất, đồng bộ quan điểm về', example: 'Today’s goal is to align on the Q3 launch timeline.', exampleVi: 'Mục tiêu hôm nay là thống nhất về mốc ra mắt quý 3.' },
        { en: 'agenda', ipa: '/əˈdʒen.də/', vi: 'chương trình nghị sự / nội dung cuộc họp', example: 'Let’s stick to the agenda so everyone can leave on time.', exampleVi: 'Hãy bám sát nội dung họp để mọi người đều kết thúc đúng giờ.' },
        { en: 'kick off', ipa: '/kɪk ɔːf/', vi: 'bắt đầu, khai mạc', example: 'Let’s kick off with a quick status update from engineering.', exampleVi: 'Hãy bắt đầu bằng cập nhật tiến độ nhanh từ nhóm kỹ thuật.' },
      ],
      patterns: [
        {
          en: 'Thanks everyone for joining across [time zones]; today we aim to [align on] [goal] following this [agenda].',
          vi: 'Cảm ơn mọi người đã tham gia từ nhiều [múi giờ]; hôm nay chúng ta hướng tới [thống nhất] [mục tiêu] theo [chương trình] sau.',
        },
      ],
      pronunciation: [
        {
          sound: 'stakeholder /ˈsteɪkˌhoʊl.dɚ/ · align /əˈlaɪn/',
          ipa: '/ˈsteɪkˌhoʊl.dɚ · əˈlaɪn/',
          tip: { vi: 'Âm "g" trong "align" câm hoàn toàn: uh-LINE.', en: 'The "g" in "align" is silent: uh-LINE.' },
          example: 'stakeholder · align · agenda',
        },
      ],
      audioLines: [
        'Good morning in London, and good evening in Singapore—thank you all for making time today.',
        'Our main objective is to align on the rollout schedule before Friday’s board review.',
        'To keep things moving, our agenda covers three items: budget, risks, and next steps.',
        'Let’s kick off with item one—Marco, could you walk us through the latest figures?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu cuộc gọi và thu âm lời mở đầu 30 giây của riêng bạn.', en: 'Listen and record your own 30-second international call opening.' },
      ],
      voicePromptEn: 'Thank you for joining across time zones; let us kick off and align on today’s agenda.',
      voicePromptVi: 'Cảm ơn mọi người đã tham gia từ các múi giờ; hãy bắt đầu và thống nhất chương trình hôm nay.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe điều phối cuộc gọi khi các bên tranh luận trái chiều!', en: 'Day 2: Listening to a facilitator mediate competing priorities!' },
    },
    {
      dayNumber: 2,
      slug: 'mediating-competing-priorities-call',
      title: { vi: 'Điều phối khi các bên có ưu tiên trái ngược', en: 'Mediating Competing Priorities on a Call' },
      subtitle: { vi: 'bottleneck, trade-off, table an issue, consensus, escalate', en: 'Keep global stakeholders constructive under pressure' },
      goal: {
        vi: 'Nghe hiểu cách người chủ trì xử lý bất đồng, ghi nhận điểm nghẽn và đưa cuộc họp về hướng giải pháp.',
        en: 'Understand how a call leader manages tension, spots bottlenecks, and steers toward consensus.',
      },
      intro: {
        vi: 'Khi nhóm sản phẩm muốn ra mắt sớm còn nhóm pháp lý muốn kiểm tra thêm, người chủ trì phải biết "tạm gác" (table) chi tiết phụ hoặc chỉ rõ sự đánh đổi (trade-off).',
        en: 'When Product wants speed and Legal wants caution, a skilled chair names the trade-off and tables minor details.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi (được cái này mất cái kia)', example: 'Every launch date involves a trade-off between speed and scope.', exampleVi: 'Mỗi ngày ra mắt đều có sự đánh đổi giữa tốc độ và phạm vi tính năng.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'nút thắt cổ chai, điểm tắc nghẽn', example: 'Manual approval has become our biggest bottleneck.', exampleVi: 'Khâu duyệt thủ công đã thành điểm tắc nghẽn lớn nhất của chúng ta.' },
        { en: 'table', ipa: '/ˈteɪ.bəl/', vi: 'tạm gác lại (để bàn sau)', example: 'Let’s table the branding debate until next Tuesday’s call.', exampleVi: 'Hãy tạm gác tranh luận về nhận diện thương hiệu sang cuộc gọi thứ Ba tới.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận chung', example: 'We reached consensus on a phased rollout.', exampleVi: 'Chúng tôi đã đạt đồng thuận về việc triển khai theo từng giai đoạn.' },
      ],
      patterns: [
        {
          en: 'To clear this [bottleneck], let’s acknowledge the [trade-off] and [table] [minor topic] for offline review.',
          vi: 'Để gỡ [điểm tắc nghẽn] này, hãy nhìn thẳng vào [sự đánh đổi] và [tạm gác] [chủ đề phụ] để trao đổi riêng.',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/kənˈsen.səs · ˈbɑː.t̬əl.nek/',
          tip: { vi: 'Nhấn âm 2 SEN trong "consensus": kun-SEN-sus.', en: 'Stress SEN in "consensus": kun-SEN-sus.' },
          example: 'consensus · trade-off · bottleneck',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chair (Liam)', text: 'I hear both teams—Sales wants full features on May 1st, while Legal flags compliance risks.' },
        { speaker: 'B', speakerLabel: 'Legal (Priya)', text: 'Our bottleneck is reviewing third-party data contracts. Two weeks is simply too tight.' },
        { speaker: 'A', speakerLabel: 'Chair (Liam)', text: 'Fair point. Here is the trade-off: we launch on May 1st without the data-sharing module, and table that feature for June.' },
        { speaker: 'B', speakerLabel: 'Legal (Priya)', text: 'That removes the compliance blocker. I can get behind that consensus.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm về cách điều phối.', en: 'Listen to the call excerpt and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'To resolve the bottleneck, we accepted a trade-off and reached consensus on a phased launch.',
      voicePromptVi: 'Để giải quyết nút thắt, chúng tôi chấp nhận đánh đổi và đạt đồng thuận triển khai theo giai đoạn.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm soát thời gian & xử lý khi họp bị kéo dài!', en: 'Day 3: Timekeeping & handling overrun politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe trích đoạn cuộc họp giữa Liam và Priya rồi chọn đáp án đúng.', en: 'Listen to the call between Liam and Priya and choose the correct answer.' },
        items: [
          {
            id: 'w279d2-q1',
            question: { vi: 'Điểm tắc nghẽn (bottleneck) mà nhóm Pháp lý gặp phải là gì?', en: 'What bottleneck does Priya mention?' },
            options: ['Hiring new sales reps', 'Reviewing third-party data contracts', 'Translating the user manual'],
            correctIndex: 1,
            explanation: { vi: 'Priya nói nút thắt là rà soát hợp đồng dữ liệu bên thứ ba.', en: 'Priya says reviewing third-party data contracts is the bottleneck.' },
          },
          {
            id: 'w279d2-q2',
            question: { vi: 'Giải pháp đánh đổi (trade-off) mà Liam đề xuất là gì?', en: 'What trade-off does Liam propose?' },
            options: ['Cancel the May 1st launch completely', 'Launch May 1st without the data-sharing module and table it for June', 'Skip legal review altogether'],
            correctIndex: 1,
            explanation: { vi: 'Liam đề xuất ra mắt 1/5 nhưng bỏ mô-đun chia sẻ dữ liệu sang tháng 6.', en: 'Liam proposes launching May 1st without that module and tabling it for June.' },
          },
          {
            id: 'w279d2-q3',
            question: { vi: 'Phản ứng của Priya trước đề xuất đó thế nào?', en: 'How does Priya react to the proposal?' },
            options: ['She rejects it', 'She agrees it removes the blocker and supports the consensus', 'She asks to escalate to the CEO'],
            correctIndex: 1,
            explanation: { vi: 'Priya đồng ý vì giải pháp này gỡ bỏ vướng mắc pháp lý.', en: 'Priya says it removes the compliance blocker and she supports the consensus.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'timekeeping-parking-lot-phrases',
      title: { vi: 'Giữ nhịp thời gian & Đưa vào "Parking Lot"', en: 'Timekeeping & Using a "Parking Lot" Tactfully' },
      subtitle: { vi: 'mindful of the clock, parking lot, offline, stay on track', en: 'Redirect off-topic debates without offending senior guests' },
      goal: {
        vi: 'Ngắt lời lịch sự khi thảo luận đi xa chủ đề và chuyển chi tiết kỹ thuật sang trao đổi riêng (take offline).',
        en: 'Politely redirect tangents and move deep technical debates offline to finish on time.',
      },
      intro: {
        vi: 'Đối tác cấp cao rất ghét họp lố giờ. Hôm nay bạn luyện các cụm từ chuyên nghiệp như "mindful of the clock" và "take this offline" để giữ cuộc họp đúng quỹ đạo.',
        en: 'Senior stakeholders hate overrunning calls. Today you practice phrases like "mindful of the clock" and "take this offline" to stay on track.',
      },
      vocab: [
        { en: 'mindful of the clock', ipa: '/ˈmaɪnd.fəl əv ðə klɑːk/', vi: 'để ý thời gian kẻo trễ giờ', example: 'Being mindful of the clock, let’s move to our final agenda item.', exampleVi: 'Để ý thời gian một chút, chúng ta hãy chuyển sang mục cuối cùng nhé.' },
        { en: 'parking lot', ipa: '/ˈpɑːr.kɪŋ lɑːt/', vi: 'danh sách việc tạm lưu lại để bàn sau', example: 'Let’s put that pricing question in the parking lot for now.', exampleVi: 'Hãy tạm lưu câu hỏi định giá đó vào danh sách bàn sau nhé.' },
        { en: 'take offline', ipa: '/teɪk ˌɔːfˈlaɪn/', vi: 'trao đổi riêng sau cuộc họp', example: 'Could we take the API details offline with the two leads?', exampleVi: 'Mình trao đổi riêng phần chi tiết API với hai trưởng nhóm sau cuộc họp được không?' },
      ],
      patterns: [
        {
          en: 'I am [mindful of the clock], so let’s put this in the [parking lot] and [take it offline] after the call.',
          vi: 'Tôi đang [để ý thời gian], nên hãy tạm đưa việc này vào [danh sách chờ] và [trao đổi riêng] sau cuộc gọi nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'mindful /ˈmaɪnd.fəl/ · offline /ˌɔːfˈlaɪn/',
          ipa: '/ˈmaɪnd.fəl · ˌɔːfˈlaɪn/',
          tip: { vi: 'Đọc rõ âm /d/ nhẹ trước /f/ hoặc nối mượt trong "mindful".', en: 'Keep "mindful" crisp: MIND-ful.' },
          example: 'mindful of the clock · parking lot · take offline',
        },
      ],
      audioLines: [
        'That is an important point, though I am mindful of the clock since we have ten minutes left.',
        'Let’s put the vendor comparison in the parking lot so we stay on track for sign-off.',
        'Elena and I will take the technical specs offline right after we hang up.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu giữ giờ và thu âm lại với giọng điệu lịch sự, dứt khoát.', en: 'Listen and record the 3 timekeeping lines with a courteous, firm tone.' },
      ],
      voicePromptEn: 'I am mindful of the clock, so let us put this in the parking lot and take it offline.',
      voicePromptVi: 'Tôi đang để ý thời gian, nên hãy tạm lưu ý này lại và trao đổi riêng sau cuộc họp.',
      nextDayTeaser: { vi: 'Ngày 4: Chốt việc (Action Items) & Phân công người chịu trách nhiệm!', en: 'Day 4: Locking in Action Items & Clear Ownership!' },
    },
    {
      dayNumber: 4,
      slug: 'action-items-ownership-closing',
      title: { vi: 'Chốt đầu việc (Action Items) & Người chịu trách nhiệm', en: 'Locking In Action Items & Clear Ownership' },
      subtitle: { vi: 'action item, owner, deliverable, recap, follow up', en: 'Close global calls with zero ambiguity' },
      goal: {
        vi: 'Tổng kết rõ ai làm gì, hạn chót khi nào và xác nhận lại bằng văn bản sau cuộc gọi.',
        en: 'Summarize clear owners, deliverables, and deadlines before ending a stakeholder call.',
      },
      intro: {
        vi: 'Cuộc gọi hay đến mấy mà không chốt được người chịu trách nhiệm (owner) và sản phẩm đầu ra (deliverable) thì vẫn thất bại. Hôm nay bạn luyện phần chốt họp chuẩn quản lý.',
        en: 'Even a great discussion fails without clear owners and deliverables. Today you practice crisp executive wrap-ups.',
      },
      vocab: [
        { en: 'deliverable', ipa: '/dɪˈlɪv.ɚ.ə.bəl/', vi: 'sản phẩm / kết quả đầu ra cần bàn giao', example: 'Our key deliverable for Thursday is the signed vendor brief.', exampleVi: 'Đầu ra chính của chúng ta cho thứ Năm là bản tóm tắt nhà cung cấp đã ký.' },
        { en: 'owner', ipa: '/ˈoʊ.nɚ/', vi: 'người chịu trách nhiệm chính cho một đầu việc', example: 'Every action item needs a single owner and a firm date.', exampleVi: 'Mỗi đầu việc đều cần một người chịu trách nhiệm chính và ngày chốt rõ ràng.' },
        { en: 'sign-off', ipa: '/ˈsaɪn ɔːf/', vi: 'sự phê duyệt chính thức', example: 'We still need final sign-off from Finance before Monday.', exampleVi: 'Chúng ta vẫn cần phê duyệt cuối cùng từ phòng Tài chính trước thứ Hai.' },
      ],
      patterns: [
        {
          en: 'To [recap] our [action items]: [Name] is the [owner] for [deliverable] by [day], pending final [sign-off].',
          vi: 'Để [tóm tắt] các [đầu việc]: [Tên] chịu trách nhiệm [đầu ra] trước [ngày], chờ [phê duyệt] cuối cùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'deliverable /dɪˈlɪv.ɚ.ə.bəl/ · sign-off /ˈsaɪn ɔːf/',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl · ˈsaɪn ɔːf/',
          tip: { vi: 'Nhấn âm 2 LIV trong "deliverable": dih-LIV-er-uh-bul.', en: 'Stress LIV in "deliverable": dih-LIV-er-uh-bul.' },
          example: 'deliverable · owner · sign-off',
        },
      ],
      audioLines: [
        'Before we wrap up, let me quickly recap our action items to ensure we are aligned.',
        'First, Kenji is the owner for the revised budget deliverable by Wednesday noon.',
        'Second, I will circulate the summary notes today and follow up on Finance sign-off.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu chốt đầu việc và tự đọc lại một bản recap hoàn chỉnh.', en: 'Listen and deliver a complete 3-sentence action-item recap.' },
      ],
      voicePromptEn: 'To recap our action items, Kenji is the owner for the budget deliverable by Wednesday.',
      voicePromptVi: 'Để tóm tắt đầu việc, Kenji là người chịu trách nhiệm cho bản ngân sách trước thứ Tư.',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành dẫn dắt trọn vẹn một cuộc gọi cập nhật dự án 1 phút!', en: 'Day 5: Leading a full 1-minute stakeholder briefing!' },
    },
    {
      dayNumber: 5,
      slug: 'full-stakeholder-briefing-model',
      title: { vi: 'Dẫn dắt trọn vẹn phần điều phối cuộc gọi quốc tế', en: 'Full Stakeholder Call Facilitation Model' },
      subtitle: { vi: 'Open → Align → Resolve Trade-off → Lock Action Items', en: 'Deliver a confident end-to-end chairing sequence' },
      goal: {
        vi: 'Kết nối trôi chảy 4 bước chủ trì cuộc gọi quốc tế: mở đầu, định hướng, xử lý vướng mắc và chốt đầu việc.',
        en: 'Chain all four chairing phases—opening, aligning, resolving trade-offs, and closing—smoothly.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép toàn bộ kỹ năng tuần 279 thành một mạch nói 1 phút chuẩn phong thái người điều phối quốc tế (facilitator).',
        en: 'Today you combine every Week 279 skill into a cohesive 1-minute international facilitator sequence.',
      },
      vocab: [
        { en: 'facilitate', ipa: '/fəˈsɪl.ə.teɪt/', vi: 'điều phối, dẫn dắt cuộc họp trôi chảy', example: 'Good leaders facilitate discussion rather than dominating it.', exampleVi: 'Lãnh đạo giỏi điều phối cuộc thảo luận thay vì độc chiếm lời nói.' },
      ],
      patterns: [
        {
          en: 'To [facilitate] efficiently: we [align on] the goal, address the [bottleneck], and confirm [deliverables].',
          vi: 'Để [điều phối] hiệu quả: chúng ta [thống nhất] mục tiêu, xử lý [nút thắt] và chốt [đầu ra].',
        },
      ],
      pronunciation: [
        {
          sound: 'facilitate /fəˈsɪl.ə.teɪt/',
          ipa: '/fəˈsɪl.ə.teɪt/',
          tip: { vi: 'Nhấn âm 2 SIL: fuh-SIL-uh-tate.', en: 'Stress SIL: fuh-SIL-uh-tate.' },
          example: 'facilitate · stakeholder · consensus',
        },
      ],
      audioLines: [
        'Welcome everyone from Berlin, Austin, and Ho Chi Minh City—let’s kick off on time.',
        'Our agenda is simple: align on the beta date and clear the localization bottleneck.',
        'Given the trade-off, let’s table secondary languages for July so we reach consensus today.',
        'To recap, Mia owns the QA deliverable by Friday, and I will share the notes right after.',
      ],
      missionSteps: [
        { vi: 'Nghe và thu âm lại đoạn điều phối 4 bước này với giọng điệu tự tin, bình tĩnh.', en: 'Listen and record the 4-step facilitation sequence with calm authority.' },
      ],
      voicePromptEn: 'Let us kick off by aligning on the beta date, tabling minor items, and confirming Friday’s deliverable.',
      voicePromptVi: 'Hãy bắt đầu bằng việc thống nhất ngày beta, tạm gác mục phụ và chốt đầu ra vào thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tình huống họp quốc tế!', en: 'Day 6: Speed Drill for live stakeholder call scenarios!' },
    },
    {
      dayNumber: 6,
      slug: 'week279-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý tình huống họp quốc tế', en: 'Speed Drill: Live Stakeholder Call Moves' },
      subtitle: { vi: 'Phản xạ điều phối chuyên nghiệp trong 5–6 giây', en: 'Handle agenda, tangents, and wrap-ups in 5–6 seconds' },
      goal: {
        vi: 'Ứng biến nhanh bằng tiếng Anh lịch sự, chuyên nghiệp khi cuộc gọi gặp sự cố hoặc trễ giờ.',
        en: 'Respond diplomatically and concisely to common meeting disruptions.',
      },
      intro: {
        vi: 'Khi đang chủ trì cuộc gọi trực tuyến, bạn không có thời gian soạn văn bản. Hãy luyện bật câu ngay với 5 tình huống Speed Drill!',
        en: 'When chairing a live call, you have seconds to steer the room. Practice instant responses with 5 drills!',
      },
      vocab: [
        { en: 'steer', ipa: '/stɪr/', vi: 'lái, dẫn dắt (cuộc thảo luận đi đúng hướng)', example: 'She steered the conversation back to budget priorities.', exampleVi: 'Cô ấy lái cuộc thảo luận quay lại các ưu tiên ngân sách.' },
      ],
      patterns: [
        {
          en: 'Mindful of the clock, let’s [steer] back to [the main deliverable].',
          vi: 'Để ý thời gian một chút, hãy [quay lại] [đầu ra chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'steer · deliverable · consensus',
          ipa: '/stɪr · dɪˈlɪv.ɚ.ə.bəl · kənˈsen.səs/',
          tip: { vi: 'Giữ nguyên âm dài /ɪr/ trong "steer".', en: 'Hold the smooth /ɪr/ glide in "steer".' },
          example: 'steer · deliverable · consensus',
        },
      ],
      audioLines: [
        'How do you stop an off-topic debate politely? Put it in the parking lot and take it offline.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Let us steer back to the agenda so we can lock in owners before the hour ends.',
      voicePromptVi: 'Hãy quay lại chương trình họp để chốt người phụ trách trước khi hết giờ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chủ trì cuộc gọi với đối tác quốc tế!', en: 'Day 7: Role-play chairing a live international stakeholder call!' },
      speedDrill: [
        {
          id: 'w279-sd1',
          questionEn: 'Open a call with colleagues in London and Tokyo and state the goal.',
          questionVi: 'Mở đầu cuộc gọi với đồng nghiệp ở London, Tokyo và nêu mục tiêu.',
          responseSeconds: 6,
          modelAnswerEn: 'Good morning London and good evening Tokyo—today let’s align on our Q3 launch agenda.',
          hintVi: 'Chào múi giờ + dùng "align on".',
        },
        {
          id: 'w279-sd2',
          questionEn: 'Two teams are arguing over a minor detail and you have five minutes left. What do you say?',
          questionVi: 'Hai nhóm đang tranh luận chi tiết nhỏ và chỉ còn 5 phút. Bạn nói gì?',
          responseSeconds: 6,
          modelAnswerEn: 'I am mindful of the clock, so let’s put this in the parking lot and take it offline.',
          hintVi: 'Dùng "mindful of the clock" và "parking lot".',
        },
        {
          id: 'w279-sd3',
          questionEn: 'How do you explain that launching early means cutting one feature?',
          questionVi: 'Bạn giải thích thế nào rằng ra mắt sớm đồng nghĩa phải cắt một tính năng?',
          responseSeconds: 6,
          modelAnswerEn: 'We face a clear trade-off: to hit May 1st, we need to table the extra module.',
          hintVi: 'Dùng "trade-off" và "table".',
        },
        {
          id: 'w279-sd4',
          questionEn: 'Ask a quiet stakeholder for their input before closing.',
          questionVi: 'Mời một đối tác nãy giờ im lặng đóng góp ý kiến trước khi chốt.',
          responseSeconds: 5,
          modelAnswerEn: 'Before we finalize consensus, Priya, do you see any bottlenecks from your side?',
          hintVi: 'Dùng "consensus" và "bottleneck".',
        },
        {
          id: 'w279-sd5',
          questionEn: 'Wrap up by assigning a deliverable and a deadline.',
          questionVi: 'Chốt cuộc họp bằng cách giao đầu ra và hạn chót.',
          responseSeconds: 6,
          modelAnswerEn: 'To recap, Alex is the owner for the final deck deliverable by Thursday afternoon.',
          hintVi: 'Dùng "owner" và "deliverable".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week279-roleplay',
      title: { vi: 'Nhập vai: Chủ trì cuộc gọi với đối tác quốc tế', en: 'Role-Play: Chairing an International Stakeholder Call' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng đối tác vùng APAC – Kenji', en: '8-turn call with regional stakeholder Kenji' },
      goal: {
        vi: 'Chủ trì trọn vẹn cuộc gọi: chào hỏi đa múi giờ, xử lý nút thắt tiến độ, giữ giờ và chốt đầu việc.',
        en: 'Chair an international call: open across time zones, resolve a bottleneck, keep time, and lock action items.',
      },
      intro: {
        vi: 'Bạn là người chủ trì cuộc gọi chốt kế hoạch ra mắt chiến dịch mới. Đối tác Kenji ở Tokyo lo ngại về tiến độ dịch thuật. Hãy điều phối thật chuyên nghiệp!',
        en: 'You are chairing a launch alignment call. Stakeholder Kenji in Tokyo raises a localization bottleneck. Lead the call smoothly!',
      },
      vocab: [
        { en: 'phased rollout', ipa: '/feɪzd ˈroʊl.aʊt/', vi: 'triển khai cuốn chiếu theo từng giai đoạn', example: 'A phased rollout reduces risk across markets.', exampleVi: 'Triển khai theo từng giai đoạn giúp giảm rủi ro giữa các thị trường.' },
      ],
      patterns: [
        {
          en: 'To clear that [bottleneck], could we agree on a [phased rollout] and [table] [market B] for next month?',
          vi: 'Để gỡ [nút thắt] đó, chúng ta thống nhất [triển khai theo giai đoạn] và [tạm gác] [thị trường B] sang tháng sau được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'phased rollout · stakeholder · deliverable',
          ipa: '/feɪzd ˈroʊl.aʊt · ˈsteɪkˌhoʊl.dɚ · dɪˈlɪv.ɚ.ə.bəl/',
          tip: { vi: 'Đọc rõ âm cuối /zd/ trong "phased".', en: 'Release the /zd/ ending in "phased".' },
          example: 'phased rollout · stakeholder · deliverable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good evening in Tokyo, Kenji! Thanks for hopping on—let’s align on our launch agenda.' },
        { speaker: 'B', text: 'Happy to join. Just a heads-up, Japanese localization is still a bottleneck this week.' },
        { speaker: 'A', text: 'Thanks for flagging that. Let’s look at the trade-off and see if a phased rollout works.' },
        { speaker: 'B', text: 'That makes sense—we can launch English first and target Japan two weeks later.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt chủ trì cuộc gọi với Kenji và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn stakeholder call with Kenji and self-rate.' },
      ],
      voicePromptEn: 'Thanks for flagging that bottleneck; let us agree on a phased rollout and confirm Friday’s deliverables.',
      voicePromptVi: 'Cảm ơn đã báo nút thắt đó; hãy thống nhất triển khai theo giai đoạn và chốt đầu ra thứ Sáu.',
      nextDayTeaser: { vi: 'Tuần 280: Nói ứng biến 2–3 phút không chuẩn bị trước!', en: 'Week 280: Spontaneous Impromptu Speaking (2–3 Min)!' },
      rolePlay: {
        scenario: { vi: 'Chủ trì cuộc gọi chốt kế hoạch ra mắt với đối tác Kenji tại Tokyo.', en: 'Chairing a launch alignment call with stakeholder Kenji in Tokyo.' },
        partnerName: 'Kenji',
        learnerRole: 'Người chủ trì cuộc họp (Call Chair)',
        lines: [
          { speaker: 'partner', en: 'Good evening from Tokyo! Thanks for setting this up. What is at the top of our agenda today?', vi: 'Chào buổi tối từ Tokyo! Cảm ơn đã sắp xếp cuộc gọi. Mục đầu tiên trong chương trình hôm nay là gì?', hint: { vi: 'Chào múi giờ + nêu mục tiêu "align on".', en: 'Greet time zones and state the alignment goal.' } },
          { speaker: 'learner', en: 'Thanks for joining, Kenji! Today we want to kick off and align on our regional launch date and deliverables.', vi: 'Cảm ơn Kenji đã tham gia! Hôm nay chúng ta sẽ bắt đầu và thống nhất ngày ra mắt khu vực cùng các đầu ra.', hint: { vi: 'Dùng "kick off", "align on", "deliverables".', en: 'Use "kick off", "align on", and "deliverables".' } },
          { speaker: 'partner', en: 'Got it. Honestly, our Tokyo team has a bottleneck—legal translation will not be ready by May 1st.', vi: 'Rõ rồi. Thật lòng nhóm Tokyo đang gặp nút thắt—bản dịch pháp lý sẽ không kịp trước mùng 1 tháng 5.' },
          { speaker: 'learner', en: 'Thanks for flagging that. Given the trade-off, could we reach consensus on a phased rollout—English on May 1st and Japan two weeks later?', vi: 'Cảm ơn bạn đã báo sớm. Xét sự đánh đổi đó, mình thống nhất triển khai theo giai đoạn—tiếng Anh ngày 1/5 và Nhật sau đó hai tuần được không?', hint: { vi: 'Dùng "trade-off", "consensus", "phased rollout".', en: 'Use "trade-off", "consensus", and "phased rollout".' } },
          { speaker: 'partner', en: 'A phased rollout works for us! By the way, should we also debate the Q4 ad banner colors right now?', vi: 'Triển khai theo giai đoạn ổn với tụi mình! À nhân tiện, mình có nên bàn luôn màu sắc banner quảng cáo quý 4 không?' },
          { speaker: 'learner', en: 'I am mindful of the clock, so let’s put banner colors in the parking lot and take that offline.', vi: 'Mình đang để ý thời gian, nên hãy tạm đưa phần màu banner vào danh sách chờ và trao đổi riêng sau nhé.', hint: { vi: 'Dùng "mindful of the clock", "parking lot", "take that offline".', en: 'Use "mindful of the clock", "parking lot", and "take that offline".' } },
          { speaker: 'partner', en: 'Fair enough! Who is taking the lead on updating the launch calendar after this call?', vi: 'Hợp lý đấy! Ai sẽ phụ trách cập nhật lịch ra mắt sau cuộc gọi này?' },
          { speaker: 'learner', en: 'To recap, you are the owner for the Tokyo timeline by Thursday, and I will circulate the summary for sign-off.', vi: 'Để tóm tắt, bạn phụ trách mốc thời gian Tokyo trước thứ Năm, còn mình sẽ gửi bản tổng kết để phê duyệt.', hint: { vi: 'Dùng "recap", "owner", "sign-off".', en: 'Use "recap", "owner", and "sign-off".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w279-c1', label: { vi: 'Mở đầu & điều phối chương trình họp', en: 'Opening & agenda control' }, description: { vi: 'Dùng tốt "align on", "kick off", "mindful of the clock", "parking lot".', en: 'Controlled agenda and time diplomatically.' }, maxPoints: 5 },
        { id: 'w279-c2', label: { vi: 'Xử lý nút thắt & chốt đầu việc', en: 'Bottleneck resolution & action items' }, description: { vi: 'Đề xuất được "trade-off", "phased rollout", chỉ rõ "owner" và "sign-off".', en: 'Proposed realistic trade-off and locked ownership.' }, maxPoints: 5 },
        { id: 'w279-c3', label: { vi: 'Phong thái tự tin & phát âm chuẩn', en: 'Executive tone & pronunciation' }, description: { vi: 'Phát âm rõ "stakeholder", "consensus", "deliverable".', en: 'Clear stress and calm professional delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_280 = buildWeekLessons({
  weekNumber: 280,
  level: 'Level B1→B2',
  weekTitleVi: 'Nói ứng biến 2–3 phút không chuẩn bị trước',
  weekTitleEn: 'Spontaneous Impromptu Speaking (2–3 Min)',
  days: [
    {
      dayNumber: 1,
      slug: 'impromptu-buying-time-framing',
      title: { vi: 'Câu giờ tự nhiên & Định khung câu trả lời ngay lập tức', en: 'Buying Time & Framing an Impromptu Answer' },
      subtitle: { vi: 'off the top of my head, frame, unpack, spontaneity, pause', en: 'Never freeze when put on the spot' },
      goal: {
        vi: 'Sử dụng cụm câu giờ tự nhiên của người bản xứ để định khung bài nói 2–3 phút chỉ trong 3 giây đầu.',
        en: 'Use natural stalling phrases to frame a structured 2–3 minute answer in the first three seconds.',
      },
      intro: {
        vi: 'Khi bị hỏi bất ngờ ("put on the spot"), sự im lặng kéo dài khiến bạn mất tự tin. Hôm nay bạn học cách mở lời mượt mà và chia khung câu trả lời ngay lập tức.',
        en: 'Being put on the spot can make anyone freeze. Today you learn how to open smoothly and frame a 2–3 minute response on the fly.',
      },
      vocab: [
        { en: 'off the top of my head', ipa: '/ɔːf ðə tɑːp əv maɪ hed/', vi: 'nói ngay không cần tra cứu / suy nghĩ lâu', example: 'Off the top of my head, two major factors stand out.', exampleVi: 'Nghĩ nhanh ngay lúc này thì có hai yếu tố lớn nổi bật lên.' },
        { en: 'put on the spot', ipa: '/pʊt ɑːn ðə spɑːt/', vi: 'bị hỏi bất ngờ / đặt vào thế phải trả lời ngay', example: 'Even when put on the spot, she kept her composure.', exampleVi: 'Ngay cả khi bị hỏi bất ngờ, cô ấy vẫn giữ được bình tĩnh.' },
        { en: 'unpack', ipa: '/ʌnˈpæk/', vi: 'bóc tách, phân tích dần từng lớp ý', example: 'That is a layered question—let me unpack it in two parts.', exampleVi: 'Đó là câu hỏi nhiều lớp—hãy để tôi bóc tách thành hai phần.' },
        { en: 'frame', ipa: '/freɪm/', vi: 'định khung, đóng khung vấn đề', example: 'How you frame the issue shapes the entire answer.', exampleVi: 'Cách bạn định khung vấn đề sẽ quyết định toàn bộ câu trả lời.' },
      ],
      patterns: [
        {
          en: 'That is a great question to be [put on the spot] with; [off the top of my head], let me [unpack] it from two angles.',
          vi: 'Câu hỏi bất ngờ này hay đấy; [nghĩ nhanh ngay lúc này], hãy để tôi [bóc tách] nó từ hai góc độ.',
        },
      ],
      pronunciation: [
        {
          sound: 'spontaneity /ˌspɑːn.təˈneɪ.ə.t̬i/ · unpack /ʌnˈpæk/',
          ipa: '/ˌspɑːn.təˈneɪ.ə.t̬i · ʌnˈpæk/',
          tip: { vi: 'Nhấn âm 3 NAY trong "spontaneity": spon-tuh-NAY-uh-tee.', en: 'Stress NAY in "spontaneity": spon-tuh-NAY-uh-tee.' },
          example: 'spontaneity · unpack · frame',
        },
      ],
      audioLines: [
        'When you are put on the spot, your first three seconds matter most.',
        'Instead of saying "uhh, I don’t know," try: "Off the top of my head, two angles come to mind."',
        'That simple phrase buys thinking time and signals to listeners that your talk has structure.',
        'From there, you can unpack each angle calmly for two full minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thử trả lời mở đầu bất ngờ cho chủ đề: "Thành phố thông minh".', en: 'Listen and practice an impromptu opening on the topic "Smart Cities".' },
      ],
      voicePromptEn: 'Off the top of my head, that is a layered question, so let me unpack it from two angles.',
      voicePromptVi: 'Nghĩ nhanh ngay lúc này, đây là câu hỏi nhiều lớp nên hãy để tôi bóc tách từ hai góc độ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe khung PREP & Past–Present–Future kéo dài bài nói 2–3 phút!', en: 'Day 2: Listening to PREP & Past–Present–Future frameworks!' },
    },
    {
      dayNumber: 2,
      slug: 'impromptu-frameworks-prep-timeline',
      title: { vi: 'Khung PREP & Dòng thời gian để nói dài không cạn ý', en: 'PREP & Timeline Frameworks for 2–3 Min Talks' },
      subtitle: { vi: 'framework, elaborate, trajectory, pivot, sustain', en: 'Stretch an impromptu answer smoothly without rambling' },
      goal: {
        vi: 'Nghe hiểu cách dùng khung PREP (Point–Reason–Example–Point) và Quá khứ–Hiện tại–Tương lai để nói liên tục 2–3 phút.',
        en: 'Understand how PREP and Past–Present–Future frameworks sustain a 2–3 minute impromptu talk.',
      },
      intro: {
        vi: 'Nói ứng biến 30 giây thì dễ, nhưng nói 2–3 phút không lặp ý thì cần bản đồ trong đầu. Hôm nay bạn nghe hai khung tư duy kinh điển giúp không bao giờ "cạn lời".',
        en: 'Speaking for 30 seconds is easy; sustaining 2–3 minutes without repeating yourself requires a mental map. Today you hear two classic frameworks.',
      },
      vocab: [
        { en: 'elaborate', ipa: '/ɪˈlæb.ə.reɪt/', vi: 'triển khai chi tiết thêm', example: 'Let me elaborate on that point with a personal story.', exampleVi: 'Hãy để tôi nói kỹ hơn ý đó bằng một câu chuyện cá nhân.' },
        { en: 'trajectory', ipa: '/trəˈdʒek.tɚ.i/', vi: 'quỹ đạo, đà phát triển theo thời gian', example: 'Looking at the past-to-future trajectory makes the trend obvious.', exampleVi: 'Nhìn vào quỹ đạo từ quá khứ tới tương lai sẽ thấy xu hướng rất rõ.' },
        { en: 'sustain', ipa: '/səˈsteɪn/', vi: 'duy trì liên tục (độ dài / chất lượng)', example: 'A clear framework helps you sustain momentum for three full minutes.', exampleVi: 'Một khung rõ ràng giúp bạn duy trì mạch nói suốt ba phút.' },
      ],
      patterns: [
        {
          en: 'To [elaborate], if we trace the [trajectory] from ten years ago to today, we can see how it will [evolve].',
          vi: 'Để [nói kỹ hơn], nếu lần theo [quỹ đạo] từ mười năm trước đến nay, ta sẽ thấy nó [phát triển] ra sao.',
        },
      ],
      pronunciation: [
        {
          sound: 'elaborate (v) /ɪˈlæb.ə.reɪt/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ɪˈlæb.ə.reɪt · trəˈdʒek.tɚ.i/',
          tip: { vi: 'Động từ "elaborate" kết thúc bằng /-reɪt/, khác tính từ /-rət/.', en: 'Verb "elaborate" ends in /-reɪt/, not /-rət/.' },
          example: 'elaborate · trajectory · sustain',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Trainer', text: 'You always start strong, yet around the 60-second mark you run out of things to say.' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Exactly! I state my opinion, give one reason, and suddenly my mind goes blank.' },
        { speaker: 'A', speakerLabel: 'Trainer', text: 'Next time, after your PREP point, pivot to a timeline: how things looked in the past, now, and next.' },
        { speaker: 'B', speakerLabel: 'Speaker', text: 'Ah—tracing that trajectory easily adds another ninety seconds without repeating myself!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the coaching dialogue and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'To elaborate without running out of ideas, I pivot from PREP to a past-present-future trajectory.',
      voicePromptVi: 'Để triển khai thêm mà không cạn ý, tôi chuyển từ PREP sang quỹ đạo quá khứ–hiện tại–tương lai.',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý khi đang nói bỗng quên từ hoặc lạc ý!', en: 'Day 3: Recovering gracefully when you lose a word mid-speech!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe trao đổi giữa Trainer và Speaker rồi chọn đáp án đúng.', en: 'Listen to the exchange between Trainer and Speaker and choose the correct answer.' },
        items: [
          {
            id: 'w280d2-q1',
            question: { vi: 'Người nói thường gặp khó khăn ở mốc thời gian nào?', en: 'When does the speaker usually run out of things to say?' },
            options: ['At 10 seconds', 'Around the 60-second mark', 'At 5 minutes'],
            correctIndex: 1,
            explanation: { vi: 'Trainer nhận xét người nói thường cạn ý ở khoảng giây thứ 60.', en: 'The trainer notes they run out of things to say around the 60-second mark.' },
          },
          {
            id: 'w280d2-q2',
            question: { vi: 'Trainer gợi ý chuyển sang khung gì sau khi nói xong ý PREP?', en: 'What does the trainer suggest pivoting to after the PREP point?' },
            options: ['A timeline (past, now, and next)', 'Reading from notes', 'Asking the audience a question'],
            correctIndex: 0,
            explanation: { vi: 'Trainer khuyên chuyển sang dòng thời gian quá khứ, hiện tại và tương lai.', en: 'The trainer advises pivoting to a timeline: past, now, and next.' },
          },
          {
            id: 'w280d2-q3',
            question: { vi: 'Lợi ích của cách làm đó là gì?', en: 'What benefit does the speaker see in that approach?' },
            options: ['It cuts the talk in half', 'It adds about 90 seconds without repeating ideas', 'It avoids giving examples'],
            correctIndex: 1,
            explanation: { vi: 'Người nói thấy cách này giúp thêm khoảng 90 giây mà không bị lặp ý.', en: 'It easily adds another ninety seconds without repeating themselves.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'circumlocution-mid-speech-recovery',
      title: { vi: 'Cứu nguy giữa bài nói: Diễn giải vòng (Circumlocution)', en: 'Mid-Speech Recovery & Circumlocution' },
      subtitle: { vi: 'blank out, paraphrase, bridge, regain composure, seamless', en: 'Keep speaking smoothly even when a word slips your mind' },
      goal: {
        vi: 'Vượt qua khoảnh khắc quên từ giữa bài nói bằng kỹ thuật diễn giải vòng và từ nối chuyển ý mượt mà.',
        en: 'Bridge over forgotten words mid-speech using circumlocution and smooth transitions.',
      },
      intro: {
        vi: 'Người bản xứ cũng có lúc quên từ! Sự khác biệt của trình độ B2 là bạn không dừng hẳn lại xin lỗi, mà mô tả ý đó bằng từ khác (circumlocution) và đi tiếp như không có gì xảy ra.',
        en: 'Even native speakers forget words. At B2, instead of apologizing and freezing, you describe the concept in other words and keep flowing.',
      },
      vocab: [
        { en: 'blank out', ipa: '/blæŋk aʊt/', vi: 'đầu óc trống rỗng, quên mất từ', example: 'If you blank out on a term, describe what it does instead.', exampleVi: 'Nếu bạn quên mất một thuật ngữ, hãy mô tả chức năng của nó.' },
        { en: 'paraphrase', ipa: '/ˈper.ə.freɪz/', vi: 'diễn đạt lại bằng từ ngữ khác', example: 'I forgot the exact noun, so I paraphrased it seamlessly.', exampleVi: 'Tôi quên danh từ chính xác nên đã diễn đạt lại bằng cách khác rất mượt.' },
        { en: 'seamless', ipa: '/ˈsiːm.ləs/', vi: 'liền mạch, không lộ vết nối', example: 'With practice, your recovery will sound completely seamless.', exampleVi: 'Luyện nhiều thì cách xử lý của bạn sẽ nghe hoàn toàn liền mạch.' },
      ],
      patterns: [
        {
          en: 'What I mean is [simple description]; to put it another way, [paraphrased idea].',
          vi: 'Ý tôi là [mô tả đơn giản]; nói cách khác thì [ý diễn đạt lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'paraphrase /ˈper.ə.freɪz/ · seamless /ˈsiːm.ləs/',
          ipa: '/ˈper.ə.freɪz · ˈsiːm.ləs/',
          tip: { vi: 'Nhấn âm 1 PER trong "paraphrase": PER-uh-fraze.', en: 'Stress PER in "paraphrase": PER-uh-fraze.' },
          example: 'blank out · paraphrase · seamless',
        },
      ],
      audioLines: [
        'Even if you blank out on a fancy word mid-sentence, never stop to apologize.',
        'Simply bridge with "what I am getting at is..." and paraphrase the idea in plain English.',
        'Listeners rarely notice a missing word when your delivery stays calm and seamless.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thử diễn giải vòng từ "sustainability" mà không dùng đúng từ đó.', en: 'Listen and describe the concept of "sustainability" without saying the word.' },
      ],
      voicePromptEn: 'Even if I blank out on a specific term, I paraphrase the idea so my delivery stays seamless.',
      voicePromptVi: 'Ngay cả khi quên mất một thuật ngữ, tôi vẫn diễn đạt lại ý để bài nói luôn liền mạch.',
      nextDayTeaser: { vi: 'Ngày 4: Cách mở rộng góc nhìn sang cấp độ xã hội & toàn cầu!', en: 'Day 4: Zooming out from personal stories to societal impact!' },
    },
    {
      dayNumber: 4,
      slug: 'zooming-out-personal-to-societal',
      title: { vi: 'Mở rộng tầm nhìn: Từ cá nhân sang xã hội', en: 'Zooming Out: From Personal to Societal Impact' },
      subtitle: { vi: 'zoom out, broader implications, ripple effect, macro-level', en: 'Elevate a 2–3 minute talk to B2 analytical depth' },
      goal: {
        vi: 'Nâng tầm bài nói ứng biến bằng cách chuyển từ trải nghiệm cá nhân sang hệ quả rộng hơn ở cấp độ cộng đồng/xã hội.',
        en: 'Elevate impromptu talks by zooming out from personal anecdotes to broader societal implications.',
      },
      intro: {
        vi: 'Ở B1, bạn kể chuyện cá nhân ("I like..."). Ở B2, bạn biết "zoom out" để nói về tác động dây chuyền (ripple effect) lên cả xã hội hoặc ngành nghề.',
        en: 'At B1, you share personal stories. At B2, you zoom out to discuss the ripple effect on communities or industries.',
      },
      vocab: [
        { en: 'broader implications', ipa: '/ˈbrɔː.dɚ ˌɪm.pləˈkeɪ.ʃənz/', vi: 'những hệ lụy / tác động rộng lớn hơn', example: 'Zooming out, this habit has broader implications for urban traffic.', exampleVi: 'Nhìn rộng ra, thói quen này có tác động lớn hơn tới giao thông đô thị.' },
        { en: 'ripple effect', ipa: '/ˈrɪp.əl ɪˈfekt/', vi: 'hiệu ứng gợn sóng / tác động lan tỏa', example: 'Higher rent creates a ripple effect across local cafes and shops.', exampleVi: 'Tiền thuê mặt bằng tăng tạo hiệu ứng lan tỏa tới các quán xá địa phương.' },
        { en: 'micro-level', ipa: '/ˈmaɪ.kroʊ ˌlev.əl/', vi: 'cấp độ vi mô / cá nhân', example: 'On a micro-level it saves me time, yet on a macro-level it reshapes cities.', exampleVi: 'Ở cấp độ cá nhân nó tiết kiệm thời gian, còn ở tầm vĩ mô nó tái định hình đô thị.' },
      ],
      patterns: [
        {
          en: 'On a [micro-level], this helps individuals; however, [zooming out], the [broader implications] create a [ripple effect] across society.',
          vi: 'Ở [cấp độ cá nhân], việc này giúp từng người; tuy nhiên, [nhìn rộng ra], [tác động lớn hơn] tạo [hiệu ứng lan tỏa] khắp xã hội.',
        },
      ],
      pronunciation: [
        {
          sound: 'implications /ˌɪm.pləˈkeɪ.ʃənz/ · ripple /ˈrɪp.əl/',
          ipa: '/ˌɪm.pləˈkeɪ.ʃənz · ˈrɪp.əl/',
          tip: { vi: 'Nhấn âm 3 CAY trong "implications": im-pli-CAY-shunz.', en: 'Stress CAY in "implications": im-pli-CAY-shunz.' },
          example: 'implications · ripple effect · micro-level',
        },
      ],
      audioLines: [
        'On a micro-level, ordering groceries online simply saves me forty minutes on Sunday.',
        'Yet zooming out, that convenience creates a huge ripple effect on gig workers and packaging waste.',
        'Considering those broader implications turns a casual answer into a genuine B2 analysis.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một cặp câu so sánh cấp độ cá nhân – xã hội về việc dùng xe điện.', en: 'Listen and record a micro-to-macro comparison on electric vehicles.' },
      ],
      voicePromptEn: 'Zooming out from my own routine, the broader implications create a ripple effect across the whole city.',
      voicePromptVi: 'Nhìn rộng ra khỏi thói quen cá nhân, tác động lớn hơn tạo hiệu ứng lan tỏa khắp thành phố.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói ứng biến mẫu hoàn chỉnh 2 phút!', en: 'Day 5: Full 2-minute impromptu speaking model!' },
    },
    {
      dayNumber: 5,
      slug: 'full-impromptu-speaking-model',
      title: { vi: 'Bài nói ứng biến hoàn chỉnh (Khung 4 bước)', en: 'Full Impromptu Talk: 4-Step Delivery' },
      subtitle: { vi: 'Hook/Frame → PREP → Timeline → Zoom Out & Close', en: 'Put all impromptu tools together seamlessly' },
      goal: {
        vi: 'Thực hiện trọn vẹn bài nói ứng biến 2–3 phút theo chu trình: Mở khung → PREP → Dòng thời gian → Mở rộng xã hội & Chốt.',
        en: 'Deliver a cohesive 2–3 minute impromptu talk using Frame → PREP → Timeline → Zoom Out.',
      },
      intro: {
        vi: 'Hôm nay bạn nghe và nhại theo một bài nói ứng biến hoàn chỉnh cho câu hỏi bất ngờ: "Liệu làm việc không giấy tờ có thực sự tốt hơn không?".',
        en: 'Today you practice a full impromptu response to a surprise prompt: "Is a completely paperless workplace truly better?"',
      },
      vocab: [
        { en: 'tie back', ipa: '/taɪ bæk/', vi: 'gắn kết quay lại ý mở đầu', example: 'Tie your final sentence back to your opening thesis.', exampleVi: 'Hãy nối câu cuối quay lại luận điểm mở đầu của bạn.' },
      ],
      patterns: [
        {
          en: 'To [tie it all back], [summary]; ultimately, [final thought].',
          vi: 'Để [kết nối lại toàn bộ], [tóm tắt]; sau cùng thì [suy nghĩ chốt].',
        },
      ],
      pronunciation: [
        {
          sound: 'ultimately /ˈʌl.tɪ.mət.li/',
          ipa: '/ˈʌl.tɪ.mət.li/',
          tip: { vi: 'Nhấn âm 1 UL: UL-ti-mut-lee.', en: 'Stress UL: UL-ti-mut-lee.' },
          example: 'ultimately · tie back · seamlessly',
        },
      ],
      audioLines: [
        'Off the top of my head, going paperless sounds ideal, yet let me unpack both sides.',
        'Under PREP, digital files speed up collaboration across borders, as we saw during remote sprints.',
        'Looking at the trajectory, offices shifted from filing cabinets to cloud drives, though screen fatigue grew.',
        'Zooming out, the broader implication is that we need intentional breaks—ultimately, balance beats pure speed.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và tự bấm giờ nói ứng biến 2 phút cho chủ đề "Học ngoại ngữ qua AI".', en: 'Listen and time yourself for a 2-minute impromptu talk on "Learning languages with AI".' },
      ],
      voicePromptEn: 'To tie it all back, cloud tools boost speed, yet zooming out shows we still need screen-free balance.',
      voicePromptVi: 'Để kết nối lại, công cụ đám mây tăng tốc độ, nhưng nhìn rộng ra ta vẫn cần cân bằng không màn hình.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng biến nhanh dưới áp lực đồng hồ!', en: 'Day 6: Speed Drill under impromptu time pressure!' },
    },
    {
      dayNumber: 6,
      slug: 'week280-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mở khung & Ứng biến tức thì', en: 'Speed Drill: Instant Impromptu Framing' },
      subtitle: { vi: 'Bắt đầu bài nói không ấp úng trong 5–6 giây', en: 'Launch structured answers without hesitation in 5–6 seconds' },
      goal: {
        vi: 'Bật ngay câu mở khung, câu chuyển ý dòng thời gian và câu mở rộng xã hội khi bị hỏi bất ngờ.',
        en: 'Produce instant framing, timeline pivots, and macro-level insights on surprise prompts.',
      },
      intro: {
        vi: 'Không có thời gian chuẩn bị trước! Nghe câu hỏi và bật ngay câu trả lời có khung rõ ràng trong 5–6 giây.',
        en: 'No prep time! Hear the prompt and launch a structured response within 5–6 seconds.',
      },
      vocab: [
        { en: 'think on one’s feet', ipa: '/θɪŋk ɑːn wʌnz fiːt/', vi: 'ứng biến nhanh nhạy tại chỗ', example: 'Impromptu drills train you to think on your feet.', exampleVi: 'Bài tập ứng biến rèn cho bạn khả năng phản ứng nhanh tại chỗ.' },
      ],
      patterns: [
        {
          en: 'To [think on my feet], I [frame two angles] before [elaborating].',
          vi: 'Để [ứng biến nhanh], tôi [định khung hai góc độ] trước khi [triển khai kỹ].',
        },
      ],
      pronunciation: [
        {
          sound: 'spontaneity · elaborate · implications',
          ipa: '/ˌspɑːn.təˈneɪ.ə.t̬i · ɪˈlæb.ə.reɪt · ˌɪm.pləˈkeɪ.ʃənz/',
          tip: { vi: 'Giữ nhịp hơi đều khi chuyển qua các từ dài.', en: 'Keep steady breath pacing across multi-syllable words.' },
          example: 'spontaneity · elaborate · implications',
        },
      ],
      audioLines: [
        'How do you think on your feet? Open with two clear angles and use a timeline to elaborate.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Impromptu practice trains me to think on my feet and unpack complex questions calmly.',
      voicePromptVi: 'Luyện ứng biến rèn cho tôi khả năng phản ứng nhanh và bóc tách câu hỏi phức tạp thật bình tĩnh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn ứng biến trên sóng trực tiếp!', en: 'Day 7: Role-play a live Q&A panel session!' },
      speedDrill: [
        {
          id: 'w280-sd1',
          questionEn: 'Open an impromptu answer on: "Should public libraries stay open until midnight?"',
          questionVi: 'Mở đầu câu trả lời ứng biến cho câu hỏi: "Thư viện công cộng có nên mở tới nửa đêm không?"',
          responseSeconds: 6,
          modelAnswerEn: 'Off the top of my head, that is a great question—let me unpack it from student access and staffing costs.',
          hintVi: 'Dùng "Off the top of my head" và "unpack".',
        },
        {
          id: 'w280-sd2',
          questionEn: 'You blanked out on the word "infrastructure." How do you paraphrase it?',
          questionVi: 'Bạn bỗng quên từ "infrastructure". Bạn diễn giải vòng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'What I mean is the basic systems a city relies on, like roads, bridges, and power grids.',
          hintVi: 'Dùng "What I mean is..." và mô tả cụ thể.',
        },
        {
          id: 'w280-sd3',
          questionEn: 'Use a timeline pivot to talk about how people pay for things.',
          questionVi: 'Dùng điểm chuyển dòng thời gian để nói về cách mọi người thanh toán.',
          responseSeconds: 6,
          modelAnswerEn: 'Tracing the trajectory from cash ten years ago to QR codes today, digital wallets will soon dominate.',
          hintVi: 'Dùng "trajectory" (quá khứ–hiện tại–tương lai).',
        },
        {
          id: 'w280-sd4',
          questionEn: 'Zoom out from "buying a bike" to a societal implication.',
          questionVi: 'Mở rộng từ việc "mua xe đạp" sang tác động cấp độ xã hội.',
          responseSeconds: 6,
          modelAnswerEn: 'Zooming out, cycling creates a ripple effect by cutting emissions and easing urban congestion.',
          hintVi: 'Dùng "Zooming out" và "ripple effect".',
        },
        {
          id: 'w280-sd5',
          questionEn: 'Close a 2-minute talk smoothly without saying "That’s all."',
          questionVi: 'Kết bài nói 2 phút mượt mà mà không nói "That’s all".',
          responseSeconds: 5,
          modelAnswerEn: 'To tie it all back, convenience matters, yet ultimately long-term livability should guide our choices.',
          hintVi: 'Dùng "To tie it all back" và "ultimately".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week280-roleplay',
      title: { vi: 'Nhập vai: Trả lời ứng biến tại tọa đàm (Live Q&A)', en: 'Role-Play: Live Panel Q&A Impromptu' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng người điều phối Jordan', en: '8-turn live Q&A with panel moderator Jordan' },
      goal: {
        vi: 'Ứng biến tự tin trước các câu hỏi bất ngờ của khán giả và điều phối viên bằng cấu trúc B2 mạch lạc.',
        en: 'Handle surprise audience questions with structured, composed B2 impromptu speaking.',
      },
      intro: {
        vi: 'Bạn đang ngồi trên sân khấu tọa đàm về kỹ năng nghề nghiệp tương lai. Điều phối viên Jordan liên tiếp tung ra những câu hỏi không báo trước. Hãy giữ phong thái bình tĩnh!',
        en: 'You are on a panel about future workplace skills. Moderator Jordan throws surprise audience questions your way. Stay composed!',
      },
      vocab: [
        { en: 'moderator', ipa: '/ˈmɑː.də.reɪ.t̬ɚ/', vi: 'người điều phối tọa đàm', example: 'The moderator kept the Q&A lively and on schedule.', exampleVi: 'Người điều phối giữ phần hỏi đáp sôi nổi và đúng giờ.' },
      ],
      patterns: [
        {
          en: 'To [think on my feet] here, let’s [trace the trajectory] and look at the [broader implications].',
          vi: 'Để [ứng biến nhanh] ở đây, hãy [lần theo quỹ đạo] và nhìn vào [những tác động rộng hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'moderator · trajectory · seamlessly',
          ipa: '/ˈmɑː.də.reɪ.t̬ɚ · trəˈdʒek.tɚ.i · ˈsiːm.ləs.li/',
          tip: { vi: 'Nhấn âm 1 MOD trong "moderator": MOD-er-ay-ter.', en: 'Stress MOD in "moderator": MOD-er-ay-ter.' },
          example: 'moderator · trajectory · seamlessly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We have a surprise audience question for you: will degrees still matter in ten years?' },
        { speaker: 'B', text: 'Off the top of my head, let me unpack that from two angles: signaling and deep fundamentals.' },
        { speaker: 'A', text: 'Interesting! Could you elaborate on how that shifts from personal careers to companies?' },
        { speaker: 'B', text: 'Zooming out, it creates a ripple effect where firms test real portfolios alongside diplomas.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hỏi đáp ứng biến cùng Jordan và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn panel Q&A with Jordan and self-rate.' },
      ],
      voicePromptEn: 'Off the top of my head, let me unpack that from two angles and trace the broader implications.',
      voicePromptVi: 'Nghĩ nhanh ngay lúc này, hãy để tôi bóc tách vấn đề từ hai góc độ và xem tác động rộng hơn.',
      nextDayTeaser: { vi: 'Tuần 281: Tổng hợp nhiều nguồn thông tin khi nói!', en: 'Week 281: Synthesizing Multiple Sources in Speech!' },
      rolePlay: {
        scenario: { vi: 'Phiên hỏi đáp trực tiếp tại tọa đàm cùng điều phối viên Jordan.', en: 'Live panel Q&A with moderator Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Diễn giả tọa đàm (Panelist)',
        lines: [
          { speaker: 'partner', en: 'Thanks for joining our panel! Here is a curveball from the audience: should every teenager learn to code?', vi: 'Cảm ơn đã tham gia tọa đàm! Khán giả vừa gửi câu hỏi bất ngờ: mọi thiếu niên có nên học lập trình không?' },
          { speaker: 'learner', en: 'That puts me on the spot! Off the top of my head, let me unpack it from two angles: mindset versus career.', vi: 'Câu này hỏi bất ngờ thật! Nghĩ nhanh ngay lúc này, tôi xin bóc tách từ hai góc độ: tư duy và nghề nghiệp.', hint: { vi: 'Dùng "put me on the spot", "Off the top of my head", "unpack".', en: 'Use "put me on the spot", "Off the top of my head", and "unpack".' } },
          { speaker: 'partner', en: 'Love that framing. Could you elaborate on how that has changed over time?', vi: 'Cách định khung hay đấy. Bạn có thể nói kỹ hơn chuyện đó đã thay đổi theo thời gian thế nào không?' },
          { speaker: 'learner', en: 'Tracing the trajectory from manual syntax ten years ago to AI assistants today, logic matters more than memorizing code.', vi: 'Lần theo quỹ đạo từ gõ cú pháp thủ công mười năm trước đến trợ lý AI hôm nay, tư duy logic quan trọng hơn học vẹt mã lệnh.', hint: { vi: 'Dùng "Tracing the trajectory".', en: 'Use "Tracing the trajectory".' } },
          { speaker: 'partner', en: 'Good point—and what if someone forgets the exact technical term for problem-solving?', vi: 'Ý hay—và giả sử người nói quên mất thuật ngữ kỹ thuật thì sao?' },
          { speaker: 'learner', en: 'Even when you blank out on a term, you can paraphrase it seamlessly as breaking big puzzles into small steps.', vi: 'Ngay cả khi quên thuật ngữ, bạn vẫn có thể diễn giải lại thật mượt là chia bài toán lớn thành các bước nhỏ.', hint: { vi: 'Dùng "blank out", "paraphrase", "seamlessly".', en: 'Use "blank out", "paraphrase", and "seamlessly".' } },
          { speaker: 'partner', en: 'Totally agree. Finally, if we zoom out, what is the societal impact of teaching computational thinking?', vi: 'Hoàn toàn đồng ý. Cuối cùng, nếu nhìn rộng ra thì tác động xã hội của việc dạy tư duy máy tính là gì?' },
          { speaker: 'learner', en: 'Zooming out, the broader implication is a ripple effect of smarter citizens; ultimately, critical thinking wins.', vi: 'Nhìn rộng ra, tác động lớn hơn là hiệu ứng lan tỏa tạo nên công dân sắc bén hơn; sau cùng tư duy phản biện vẫn thắng.', hint: { vi: 'Dùng "Zooming out", "broader implication", "ripple effect", "ultimately".', en: 'Use "Zooming out", "broader implication", "ripple effect", and "ultimately".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w280-c1', label: { vi: 'Mở khung & duy trì mạch nói', en: 'Framing & momentum' }, description: { vi: 'Dùng tự nhiên "off the top of my head", "unpack", "trajectory".', en: 'Framed surprise questions smoothly without stalling.' }, maxPoints: 5 },
        { id: 'w280-c2', label: { vi: 'Diễn giải linh hoạt & mở rộng vĩ mô', en: 'Paraphrasing & zooming out' }, description: { vi: 'Thể hiện được kỹ thuật "paraphrase", "zoom out", "ripple effect".', en: 'Recovered gracefully and elevated to societal level.' }, maxPoints: 5 },
        { id: 'w280-c3', label: { vi: 'Phong thái bình tĩnh & phát âm rõ', en: 'Composed delivery & pronunciation' }, description: { vi: 'Phát âm chuẩn "trajectory", "implications", "ultimately".', en: 'Clear stress and confident speaking pace.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_281 = buildWeekLessons({
  weekNumber: 281,
  level: 'Level B1→B2',
  weekTitleVi: 'Tổng hợp nhiều nguồn thông tin khi nói',
  weekTitleEn: 'Synthesizing Multiple Sources in Speech',
  days: [
    {
      dayNumber: 1,
      slug: 'synthesizing-vs-summarizing-sources',
      title: { vi: 'Tổng hợp (Synthesize) khác gì Tóm tắt đơn thuần?', en: 'Synthesizing vs. Summarizing Multiple Sources' },
      subtitle: { vi: 'synthesize, converge, diverge, corroborate, cross-reference', en: 'Weave two or three sources into one unified spoken point' },
      goal: {
        vi: 'Phân biệt được việc liệt kê từng nguồn rời rạc với việc tổng hợp nơi các nguồn đồng thuận (converge) hoặc mâu thuẫn (diverge).',
        en: 'Move beyond listing sources one by one to highlighting where they converge or diverge.',
      },
      intro: {
        vi: 'Ở B2, khi đọc một bài báo, xem một biểu đồ và nghe một phỏng vấn, bạn không nói "Nguồn A nói X, Nguồn B nói Y". Bạn kết nối chúng lại: "Cả hai nguồn đều đồng thuận ở điểm..., nhưng lại khác biệt ở...".',
        en: 'At B2, instead of listing "Source A says X, Source B says Y," you synthesize: "Both sources converge on..., yet diverge when it comes to..."',
      },
      vocab: [
        { en: 'synthesize', ipa: '/ˈsɪn.θə.saɪz/', vi: 'tổng hợp, kết hợp nhiều nguồn thành một bức tranh chung', example: 'Good presenters synthesize data from reports and customer interviews.', exampleVi: 'Người thuyết trình giỏi tổng hợp dữ liệu từ báo cáo và phỏng vấn khách hàng.' },
        { en: 'converge', ipa: '/kənˈvɝːdʒ/', vi: 'hội tụ, gặp nhau ở cùng một kết luận', example: 'Both studies converge on the same conclusion regarding sleep quality.', exampleVi: 'Cả hai nghiên cứu đều đi đến cùng một kết luận về chất lượng giấc ngủ.' },
        { en: 'diverge', ipa: '/daɪˈvɝːdʒ/', vi: 'phân kỳ, tách nhánh khác biệt', example: 'The two analysts diverge sharply on next year’s inflation rate.', exampleVi: 'Hai nhà phân tích có quan điểm trái chiều rõ rệt về lạm phát năm tới.' },
        { en: 'corroborate', ipa: '/kəˈrɑː.bə.reɪt/', vi: 'xác thực thêm, củng cố chéo', example: 'Field surveys corroborate what the internal dashboard already showed.', exampleVi: 'Khảo sát thực địa xác thực thêm điều bảng số liệu nội bộ đã chỉ ra.' },
      ],
      patterns: [
        {
          en: 'While [Source A] and [Source B] [converge] on [shared finding], they [diverge] on [key cause].',
          vi: 'Trong khi [Nguồn A] và [Nguồn B] [đồng thuận] về [phát hiện chung], chúng lại [khác biệt] về [nguyên nhân chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/ˈsɪn.θə.saɪz · kəˈrɑː.bə.reɪt/',
          tip: { vi: 'Nhấn âm 1 SYN trong "synthesize" và âm 2 ROB trong "corroborate".', en: 'Stress SYN in "synthesize" and ROB in "corroborate".' },
          example: 'synthesize · converge · corroborate',
        },
      ],
      audioLines: [
        'Summarizing lists Source A, then Source B; synthesizing weaves them together by theme.',
        'For instance, you can show how a market report and user interviews converge on rising demand.',
        'At the same time, note where the two sources diverge—such as whether price or speed drives churn.',
        'When qualitative feedback corroborates hard metrics, your spoken argument becomes rock solid.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thử nói 1 câu tổng hợp 2 nguồn bạn tự chọn.', en: 'Listen and speak 1 synthesis sentence combining two hypothetical sources.' },
      ],
      voicePromptEn: 'Both reports converge on rising demand, yet they diverge on whether price or speed drives retention.',
      voicePromptVi: 'Cả hai báo cáo đều đồng thuận về nhu cầu tăng, nhưng khác biệt ở chỗ giá hay tốc độ quyết định giữ chân khách.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe đối chiếu số liệu biểu đồ với ý kiến chuyên gia!', en: 'Day 2: Listening to a briefing that reconciles survey data with expert views!' },
    },
    {
      dayNumber: 2,
      slug: 'reconciling-data-and-expert-opinion',
      title: { vi: 'Đối chiếu số liệu khảo sát với nhận định chuyên gia', en: 'Reconciling Survey Data & Expert Opinions' },
      subtitle: { vi: 'discrepancy, reconcile, anecdotal, caveat, nuance', en: 'Spot gaps between numbers and human stories' },
      goal: {
        vi: 'Nghe hiểu cách diễn giả giải thích sự chênh lệch (discrepancy) giữa số liệu thống kê và câu chuyện thực tế.',
        en: 'Understand how speakers reconcile discrepancies between quantitative data and qualitative stories.',
      },
      intro: {
        vi: 'Đôi khi số liệu nói một đằng, phỏng vấn nhân viên lại nói một nẻo. Hôm nay bạn nghe cách hai chuyên gia giải thích sự khác biệt đó một cách khách quan.',
        en: 'Sometimes survey numbers say one thing while interviews say another. Today you hear two analysts reconcile that gap objectively.',
      },
      vocab: [
        { en: 'discrepancy', ipa: '/dɪˈskrep.ən.si/', vi: 'sự chênh lệch, không khớp nhau', example: 'There is a noticeable discrepancy between user clicks and completed orders.', exampleVi: 'Có sự chênh lệch đáng chú ý giữa lượt nhấp và đơn hàng hoàn tất.' },
        { en: 'reconcile', ipa: '/ˈrek.ən.saɪl/', vi: 'hòa giải, dung hòa / giải thích cho khớp nhau', example: 'How do we reconcile those upbeat numbers with staff complaints?', exampleVi: 'Làm sao giải thích sự khớp nhau giữa số liệu lạc quan đó với phàn nàn của nhân viên?' },
        { en: 'anecdotal', ipa: '/ˌæn.ɪkˈdoʊ.t̬əl/', vi: 'mang tính giai thoại / cá biệt (chưa đủ đại diện)', example: 'Anecdotal stories are vivid, yet they cannot replace large-scale data.', exampleVi: 'Câu chuyện cá biệt rất sinh động, nhưng không thể thay thế dữ liệu quy mô lớn.' },
        { en: 'caveat', ipa: '/ˈkæv.i.ɑːt/', vi: 'lưu ý / điều kiện đi kèm cần cẩn trọng', example: 'The survey is encouraging, with one major caveat: response rates were low.', exampleVi: 'Khảo sát rất khả quan, với một lưu ý lớn: tỷ lệ phản hồi khá thấp.' },
      ],
      patterns: [
        {
          en: 'To [reconcile] this [discrepancy], we must note one [caveat]: the [anecdotal] feedback only reflects [subset].',
          vi: 'Để [dung hòa] [sự chênh lệch] này, cần lưu ý một [điều kiện]: phản hồi [cá biệt] chỉ phản ánh [nhóm nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'discrepancy /dɪˈskrep.ən.si/ · caveat /ˈkæv.i.ɑːt/',
          ipa: '/dɪˈskrep.ən.si · ˈkæv.i.ɑːt/',
          tip: { vi: 'Nhấn âm 2 CREP trong "discrepancy" và âm 1 CAV trong "caveat".', en: 'Stress CREP in "discrepancy" and CAV in "caveat".' },
          example: 'discrepancy · reconcile · caveat',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Analyst', text: 'Look at these two sources: the annual report shows 85% satisfaction, yet forum posts sound frustrated.' },
        { speaker: 'B', speakerLabel: 'Lead', text: 'How do you reconcile that discrepancy? Are the forum complaints mostly anecdotal?' },
        { speaker: 'A', speakerLabel: 'Analyst', text: 'Partly, yes—but there is a caveat: the annual survey only polled paying enterprise admins, not daily users.' },
        { speaker: 'B', speakerLabel: 'Lead', text: 'Aha! Synthesizing both reveals that admins love billing, whereas daily users struggle with speed.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra khả năng tổng hợp nguồn.', en: 'Listen to the briefing and answer the 3 synthesis quiz questions.' },
      ],
      voicePromptEn: 'To reconcile the discrepancy, we noted one caveat: the survey only polled admins rather than daily users.',
      voicePromptVi: 'Để giải thích sự chênh lệch, chúng tôi lưu ý một điều: khảo sát chỉ hỏi quản trị viên chứ không hỏi người dùng hằng ngày.',
      nextDayTeaser: { vi: 'Ngày 3: Trích dẫn & Quy nguồn mượt mà khi nói (Attribution)!', en: 'Day 3: Smooth spoken attribution without sounding robotic!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe trao đổi giữa Analyst và Lead rồi chọn đáp án đúng.', en: 'Listen to the exchange between Analyst and Lead and choose the correct answer.' },
        items: [
          {
            id: 'w281d2-q1',
            question: { vi: 'Sự chênh lệch (discrepancy) giữa hai nguồn thông tin là gì?', en: 'What is the discrepancy between the two sources?' },
            options: ['The report shows 85% satisfaction, while forum posts sound frustrated', 'Both sources show falling revenue', 'Forum posts praise the billing speed'],
            correctIndex: 0,
            explanation: { vi: 'Báo cáo năm đạt 85% hài lòng nhưng bài đăng diễn đàn lại tỏ ra bực bội.', en: 'The annual report shows 85% satisfaction, whereas forum posts sound frustrated.' },
          },
          {
            id: 'w281d2-q2',
            question: { vi: 'Lưu ý (caveat) quan trọng về cuộc khảo sát là gì?', en: 'What important caveat explains the survey result?' },
            options: ['It was conducted ten years ago', 'It only polled enterprise admins, not daily users', 'It had zero responses'],
            correctIndex: 1,
            explanation: { vi: 'Khảo sát chỉ hỏi quản trị viên doanh nghiệp trả phí, bỏ qua người dùng hằng ngày.', en: 'The survey only polled paying enterprise admins, not daily users.' },
          },
          {
            id: 'w281d2-q3',
            question: { vi: 'Tổng hợp cả hai nguồn cho thấy điều gì?', en: 'What does synthesizing both sources reveal?' },
            options: ['Admins love billing, while daily users struggle with speed', 'Daily users prefer manual billing', 'The forum should be shut down'],
            correctIndex: 0,
            explanation: { vi: 'Quản trị viên hài lòng với khâu thanh toán, còn người dùng hằng ngày gặp khó về tốc độ.', en: 'Admins love billing, whereas daily users struggle with speed.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'spoken-attribution-referencing-sources',
      title: { vi: 'Trích dẫn & Quy nguồn tự nhiên khi nói (Attribution)', en: 'Natural Spoken Attribution & Source Referencing' },
      subtitle: { vi: 'according to, point out, echo, contrast with, attribute to', en: 'Cite articles, charts, and speakers fluidly in conversation' },
      goal: {
        vi: 'Đa dạng hóa động từ tường thuật (point out, echo, contrast with) thay vì chỉ lặp lại "Someone says".',
        en: 'Vary reporting verbs like "point out", "echo", and "contrast with" when citing multiple sources.',
      },
      intro: {
        vi: 'Khi tổng hợp 2–3 nguồn, nếu câu nào cũng bắt đầu bằng "According to..." sẽ rất đơn điệu. Hôm nay bạn học các động từ nối nguồn sống động của trình độ B2.',
        en: 'Starting every sentence with "According to..." sounds repetitive. Today you learn dynamic B2 reporting verbs to weave sources together.',
      },
      vocab: [
        { en: 'echo', ipa: '/ˈek.oʊ/', vi: 'lặp lại / đồng tình với quan điểm trước đó', example: 'The podcast guest echoed the exact warning from the UN report.', exampleVi: 'Khách mời podcast nhắc lại đúng lời cảnh báo từ báo cáo Liên Hợp Quốc.' },
        { en: 'contrast sharply with', ipa: '/kənˈtræst ˈʃɑːrp.li wɪð/', vi: 'tương phản gay gắt với', example: 'Their optimistic forecast contrasts sharply with recent retail data.', exampleVi: 'Dự báo lạc quan của họ tương phản rõ rệt với dữ liệu bán lẻ gần đây.' },
        { en: 'attribute to', ipa: '/əˈtrɪb.juːt tuː/', vi: 'quy cho nguyên nhân là do', example: 'Both authors attribute the slowdown to higher borrowing costs.', exampleVi: 'Cả hai tác giả đều quy sự chững lại là do chi phí vay vốn tăng.' },
      ],
      patterns: [
        {
          en: '[Source A] [echoes] the point made in [Source B], though both [contrast sharply with] [Source C].',
          vi: '[Nguồn A] [đồng tình] với ý nêu trong [Nguồn B], dù cả hai [tương phản rõ rệt] với [Nguồn C].',
        },
      ],
      pronunciation: [
        {
          sound: 'echo /ˈek.oʊ/ · attribute (v) /əˈtrɪb.juːt/',
          ipa: '/ˈek.oʊ · əˈtrɪb.juːt/',
          tip: { vi: 'Động từ "attribute" nhấn âm 2 TRIB: uh-TRIB-yoot.', en: 'Stress TRIB in the verb "attribute": uh-TRIB-yoot.' },
          example: 'echo · contrast sharply · attribute to',
        },
      ],
      audioLines: [
        'As the economic brief points out, hiring has cooled slightly in the tech sector.',
        'That finding is echoed by two industry podcasts I listened to this week.',
        'However, it contrasts sharply with healthcare hiring, which analysts attribute to aging demographics.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu quy nguồn và thu âm lại với ngữ điệu nhấn đúng các động từ nối.', en: 'Listen and record the 3 attribution lines, stressing the reporting verbs.' },
      ],
      voicePromptEn: 'The industry podcast echoes that report, yet both contrast sharply with healthcare hiring data.',
      voicePromptVi: 'Podcast ngành đồng tình với báo cáo đó, nhưng cả hai lại tương phản rõ với dữ liệu tuyển dụng y tế.',
      nextDayTeaser: { vi: 'Ngày 4: Kết luận tổng hợp (Takeaway Synthesis) đáng tin cậy!', en: 'Day 4: Drawing balanced, evidence-backed conclusions!' },
    },
    {
      dayNumber: 4,
      slug: 'balanced-conclusion-evidence-weight',
      title: { vi: 'Đánh giá trọng lượng bằng chứng & Kết luận cân bằng', en: 'Weighing Evidence for a Balanced Conclusion' },
      subtitle: { vi: 'on balance, compelling evidence, inconclusive, warrant', en: 'Judge which source carries more weight before concluding' },
      goal: {
        vi: 'Biết cách đánh giá nguồn nào thuyết phục hơn và đưa ra kết luận cân bằng (on balance) thay vì cực đoan.',
        en: 'Evaluate the strength of competing sources and deliver a balanced "on balance" conclusion.',
      },
      intro: {
        vi: 'Không phải nguồn nào cũng có giá trị ngang nhau. Một nghiên cứu lớn có trọng lượng hơn tin đồn cá nhân. Hôm nay bạn học cách cân đo bằng chứng trước khi chốt lời.',
        en: 'Not all sources carry equal weight. A large study outweighs an anecdote. Today you practice weighing evidence before concluding.',
      },
      vocab: [
        { en: 'on balance', ipa: '/ɑːn ˈbæl.əns/', vi: 'cân nhắc tổng thể mọi mặt thì', example: 'On balance, the longitudinal data carries more weight than one small poll.', exampleVi: 'Cân nhắc tổng thể, dữ liệu theo dõi dài hạn có trọng lượng hơn một khảo sát nhỏ.' },
        { en: 'inconclusive', ipa: '/ˌɪn.kənˈkluː.sɪv/', vi: 'chưa đủ kết luận chắc chắn', example: 'Early lab results remain inconclusive, warranting further testing.', exampleVi: 'Kết quả phòng thí nghiệm ban đầu vẫn chưa ngã ngũ, cần kiểm thử thêm.' },
        { en: 'warrant', ipa: '/ˈwɔːr.ənt/', vi: 'đáng để, đòi hỏi phải có', example: 'These conflicting numbers warrant a closer look before we invest.', exampleVi: 'Những con số mâu thuẫn này đòi hỏi phải xem kỹ hơn trước khi đầu tư.' },
      ],
      patterns: [
        {
          en: 'While [Source A] remains [inconclusive], [on balance] the [compelling evidence] from [Source B] [warrants] [action].',
          vi: 'Dù [Nguồn A] vẫn [chưa ngã ngũ], [cân nhắc tổng thể] thì [bằng chứng thuyết phục] từ [Nguồn B] [đòi hỏi] [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'inconclusive /ˌɪn.kənˈkluː.sɪv/ · warrant /ˈwɔːr.ənt/',
          ipa: '/ˌɪn.kənˈkluː.sɪv · ˈwɔːr.ənt/',
          tip: { vi: 'Nhấn âm 3 CLU trong "inconclusive": in-kun-CLOO-siv.', en: 'Stress CLU in "inconclusive": in-kun-CLOO-siv.' },
          example: 'on balance · inconclusive · warrant',
        },
      ],
      audioLines: [
        'One small blog post claims the policy failed, yet its sample size is inconclusive.',
        'By contrast, three national datasets provide compelling evidence of steady improvement.',
        'On balance, the results warrant expanding the program while monitoring regional caveats.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một kết luận cân bằng dùng "on balance" và "warrant".', en: 'Listen and record a balanced conclusion using "on balance" and "warrant".' },
      ],
      voicePromptEn: 'While early polls remain inconclusive, on balance the evidence warrants expanding the pilot.',
      voicePromptVi: 'Dù các khảo sát đầu còn chưa ngã ngũ, cân nhắc tổng thể thì bằng chứng cho thấy đáng mở rộng thử nghiệm.',
      nextDayTeaser: { vi: 'Ngày 5: Thuyết trình tổng hợp 3 nguồn trong 1 phút!', en: 'Day 5: 1-minute spoken synthesis of three sources!' },
    },
    {
      dayNumber: 5,
      slug: 'three-source-spoken-synthesis-model',
      title: { vi: 'Bài nói mẫu tổng hợp 3 nguồn thông tin (1 phút)', en: '1-Minute Spoken Synthesis of Three Sources' },
      subtitle: { vi: 'Converge → Diverge → Reconcile Caveat → On Balance', en: 'Deliver an executive-ready multi-source briefing' },
      goal: {
        vi: 'Trình bày trôi chảy một bản tổng hợp từ 3 nguồn (báo cáo, phỏng vấn, số liệu) trong 60 giây.',
        en: 'Present a crisp 60-second synthesis weaving together a report, an interview, and user data.',
      },
      intro: {
        vi: 'Đây là kỹ năng vàng trong các buổi họp chiến lược và bài thi nói học thuật: tổng hợp 3 nguồn khác nhau thành một bản báo cáo miệng 1 phút cực kỳ gọn ghẽ.',
        en: 'This is a gold-standard skill for strategy meetings and academic speaking: weaving three distinct sources into one crisp 60-second briefing.',
      },
      vocab: [
        { en: 'weave together', ipa: '/wiːv təˈɡeð.ɚ/', vi: 'đan xen, kết nối mượt mà lại với nhau', example: 'She wove together market charts and customer quotes effortlessly.', exampleVi: 'Cô ấy đan xen biểu đồ thị trường và trích dẫn khách hàng rất mượt.' },
      ],
      patterns: [
        {
          en: 'Drawing from [three sources]: [A] and [B] [converge] on [point], [C] adds a [caveat], and [on balance] [conclusion].',
          vi: 'Tổng hợp từ [ba nguồn]: [A] và [B] [đồng thuận] ở [điểm], [C] thêm [lưu ý], và [nhìn chung] [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'weave together /wiːv təˈɡeð.ɚ/',
          ipa: '/wiːv təˈɡeð.ɚ/',
          tip: { vi: 'Giữ nguyên âm dài /iː/ trong "weave" và âm /ð/ trong "together".', en: 'Hold /iː/ in "weave" and voiced /ð/ in "together".' },
          example: 'weave together · converge · on balance',
        },
      ],
      audioLines: [
        'I reviewed three sources on urban co-working: a real-estate report, a founder podcast, and our member survey.',
        'Both the report and the podcast converge on one trend: flexible passes are outpacing long leases.',
        'However, our survey diverges slightly, revealing a caveat around quiet booth availability.',
        'On balance, the combined evidence warrants adding more soundproof pods next quarter.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tổng hợp 3 nguồn và thu âm lại bản của riêng bạn trong 45–60 giây.', en: 'Listen and record your own 45–60s three-source synthesis.' },
      ],
      voicePromptEn: 'Two sources converge on flexible passes, while our survey adds a caveat that warrants quiet pods.',
      voicePromptVi: 'Hai nguồn đồng thuận về thẻ linh hoạt, còn khảo sát của ta thêm lưu ý khiến việc bổ sung buồng yên tĩnh là đáng làm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp nhanh nhiều nguồn!', en: 'Day 6: Speed Drill on rapid multi-source synthesis!' },
    },
    {
      dayNumber: 6,
      slug: 'week281-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tổng hợp & Đối chiếu nguồn tin', en: 'Speed Drill: Rapid Source Synthesis' },
      subtitle: { vi: 'Nối hai nguồn đồng thuận hoặc mâu thuẫn trong 5–6 giây', en: 'Compare, contrast, and reconcile sources in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi cần chỉ ra điểm hội tụ, điểm lệch pha và đánh giá độ tin cậy của nguồn.',
        en: 'Rapidly articulate convergence, divergence, caveats, and balanced conclusions.',
      },
      intro: {
        vi: 'Luyện phản xạ tổng hợp nhanh! Nghe tình huống hai nguồn thông tin và nói ngay câu kết nối chuẩn B2.',
        en: 'Train your synthesis reflexes! Hear two-source scenarios and fire back crisp B2 connections.',
      },
      vocab: [
        { en: 'cross-check', ipa: '/ˈkrɔːs.tʃek/', vi: 'kiểm tra chéo nhiều nguồn', example: 'Always cross-check viral statistics against primary data.', exampleVi: 'Luôn kiểm tra chéo số liệu lan truyền với dữ liệu gốc.' },
      ],
      patterns: [
        {
          en: 'After [cross-checking] both sources, I found they [converge] on [X] yet [diverge] on [Y].',
          vi: 'Sau khi [kiểm tra chéo] cả hai nguồn, tôi thấy chúng [đồng thuận] ở [X] nhưng [khác biệt] ở [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'converge · diverge · discrepancy',
          ipa: '/kənˈvɝːdʒ · daɪˈvɝːdʒ · dɪˈskrep.ən.si/',
          tip: { vi: 'Phân biệt rõ đầu âm /kən-/ và /daɪ-/.', en: 'Keep /kən-/ and /daɪ-/ distinct.' },
          example: 'converge · diverge · discrepancy',
        },
      ],
      audioLines: [
        'Why cross-check sources? Because anecdotal claims often diverge from large-scale data.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Cross-checking anecdotal feedback against hard metrics helps us spot discrepancies early.',
      voicePromptVi: 'Kiểm tra chéo phản hồi cá biệt với số liệu cứng giúp ta phát hiện chênh lệch sớm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trình bày tổng hợp nghiên cứu với sếp!', en: 'Day 7: Role-play briefing your director with synthesized sources!' },
      speedDrill: [
        {
          id: 'w281-sd1',
          questionEn: 'Both a news article and a podcast reach the same conclusion. Express that in B2 style.',
          questionVi: 'Cả bài báo và podcast đều đi tới cùng một kết luận. Hãy diễn đạt theo phong cách B2.',
          responseSeconds: 5,
          modelAnswerEn: 'Both the article and the podcast converge on the exact same conclusion.',
          hintVi: 'Dùng "converge on".',
        },
        {
          id: 'w281-sd2',
          questionEn: 'A chart shows high sales, but store managers report slow traffic. What word describes that gap?',
          questionVi: 'Biểu đồ cho thấy doanh số cao, nhưng quản lý cửa hàng báo lượng khách vắng. Dùng từ gì mô tả sự chênh lệch này?',
          responseSeconds: 6,
          modelAnswerEn: 'There is a clear discrepancy between the sales chart and managers’ reports that we need to reconcile.',
          hintVi: 'Dùng "discrepancy" và "reconcile".',
        },
        {
          id: 'w281-sd3',
          questionEn: 'Mention a limitation of a survey that only asked 20 people.',
          questionVi: 'Nêu hạn chế của một khảo sát chỉ hỏi 20 người.',
          responseSeconds: 6,
          modelAnswerEn: 'With one major caveat, a twenty-person sample is too inconclusive to guide policy.',
          hintVi: 'Dùng "caveat" và "inconclusive".',
        },
        {
          id: 'w281-sd4',
          questionEn: 'Say that Speaker B repeats and supports Speaker A’s point.',
          questionVi: 'Nói rằng Người B lặp lại và ủng hộ ý của Người A.',
          responseSeconds: 5,
          modelAnswerEn: 'Speaker B echoes Speaker A’s concern and corroborates it with fresh data.',
          hintVi: 'Dùng "echoes" và "corroborates".',
        },
        {
          id: 'w281-sd5',
          questionEn: 'Give a balanced recommendation after reviewing mixed evidence.',
          questionVi: 'Đưa ra khuyến nghị cân bằng sau khi xem các bằng chứng trái chiều.',
          responseSeconds: 6,
          modelAnswerEn: 'On balance, the evidence warrants a small pilot before a full commitment.',
          hintVi: 'Dùng "On balance" và "warrants".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week281-roleplay',
      title: { vi: 'Nhập vai: Báo cáo tổng hợp đa nguồn cho Giám đốc', en: 'Role-Play: Briefing Your Director from Multiple Sources' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng Giám đốc Elena', en: '8-turn executive briefing with Director Elena' },
      goal: {
        vi: 'Tổng hợp khéo léo số liệu nội bộ, phỏng vấn khách hàng và báo cáo thị trường thành đề xuất hành động.',
        en: 'Synthesize internal metrics, customer interviews, and market reports into a balanced recommendation.',
      },
      intro: {
        vi: 'Giám đốc Elena cần quyết định có nên nâng cấp gói cước mới không. Bạn vừa đọc báo cáo ngành, xem số liệu dùng thử và nghe phản hồi khách hàng. Hãy tổng hợp cho sếp nghe thật sắc bén!',
        en: 'Director Elena needs to decide on a new pricing tier. You reviewed an industry report, trial metrics, and customer interviews. Brief her sharply!',
      },
      vocab: [
        { en: 'briefing', ipa: '/ˈbriː.fɪŋ/', vi: 'bài báo cáo nhanh, cô đọng', example: 'Give me a two-minute briefing before the board meets.', exampleVi: 'Báo cáo nhanh cho tôi trong hai phút trước khi hội đồng họp nhé.' },
      ],
      patterns: [
        {
          en: 'Synthesizing the [report] and our [metrics], they [converge] on [trend], though [interviews] reveal one [caveat].',
          vi: 'Tổng hợp [báo cáo] và [số liệu], cả hai [đồng thuận] ở [xu hướng], dù [phỏng vấn] hé lộ một [lưu ý].',
        },
      ],
      pronunciation: [
        {
          sound: 'briefing · discrepancy · corroborate',
          ipa: '/ˈbriː.fɪŋ · dɪˈskrep.ən.si · kəˈrɑː.bə.reɪt/',
          tip: { vi: 'Giữ nhịp dứt khoát ở các từ chỉ bằng chứng.', en: 'Keep a crisp, confident rhythm on evidence terms.' },
          example: 'briefing · discrepancy · corroborate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Give me the quick briefing—what do the market report and our trial numbers tell us?' },
        { speaker: 'B', text: 'Both converge on strong demand for annual plans, which corroborates our Q2 forecast.' },
        { speaker: 'A', text: 'Any discrepancies in the customer interviews?' },
        { speaker: 'B', text: 'Yes, one caveat: small teams find the onboarding fee steep, so on balance a phased tier makes sense.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt báo cáo tổng hợp với Elena và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn briefing with Elena and self-rate.' },
      ],
      voicePromptEn: 'Both sources converge on annual demand, yet interviews reveal a caveat that warrants a starter tier.',
      voicePromptVi: 'Cả hai nguồn đồng thuận về nhu cầu gói năm, nhưng phỏng vấn hé lộ lưu ý khiến việc mở gói khởi đầu là hợp lý.',
      nextDayTeaser: { vi: 'Tuần 282: Hiểu sắc thái, nói giảm & khiếu hài hước!', en: 'Week 282: Handling Nuance, Sarcasm & Humor!' },
      rolePlay: {
        scenario: { vi: 'Báo cáo tổng hợp 3 nguồn thông tin cho Giám đốc Elena.', en: 'Briefing Director Elena by synthesizing three sources.' },
        partnerName: 'Elena',
        learnerRole: 'Chuyên viên phân tích (Strategy Analyst)',
        lines: [
          { speaker: 'partner', en: 'I only have three minutes before my next call. Give me your synthesis on the new pricing tier.', vi: 'Tôi chỉ có ba phút trước cuộc gọi tới. Cho tôi bản tổng hợp của bạn về gói giá mới nhé.' },
          { speaker: 'learner', en: 'Sure! Both the industry report and our trial data converge on strong demand for annual billing.', vi: 'Vâng ạ! Cả báo cáo ngành lẫn dữ liệu dùng thử đều đồng thuận rằng nhu cầu trả theo năm rất mạnh.', hint: { vi: 'Dùng "converge on".', en: 'Use "converge on".' } },
          { speaker: 'partner', en: 'Nice—so do the customer interviews corroborate that, or is there a catch?', vi: 'Hay đấy—vậy phỏng vấn khách hàng có xác thực điều đó không, hay có vướng mắc gì?' },
          { speaker: 'learner', en: 'They echo the interest, yet they contrast sharply on upfront fees—there is a clear discrepancy for smaller teams.', vi: 'Khách hàng có đồng tình về sự quan tâm, nhưng lại tương phản rõ về phí trả trước—có sự chênh lệch lớn với nhóm nhỏ.', hint: { vi: 'Dùng "echo", "contrast sharply", "discrepancy".', en: 'Use "echo", "contrast sharply", and "discrepancy".' } },
          { speaker: 'partner', en: 'Interesting. How do we reconcile that gap? Are those complaints just anecdotal?', vi: 'Thú vị đấy. Ta giải thích sự chênh lệch đó thế nào? Liệu phàn nàn đó chỉ là cá biệt thôi sao?' },
          { speaker: 'learner', en: 'Not quite—with one caveat, our trial data skewed toward large firms, leaving small-team data inconclusive.', vi: 'Không hẳn ạ—với một lưu ý là dữ liệu dùng thử nghiêng về công ty lớn, khiến dữ liệu nhóm nhỏ chưa đủ kết luận.', hint: { vi: 'Dùng "caveat" và "inconclusive".', en: 'Use "caveat" and "inconclusive".' } },
          { speaker: 'partner', en: 'Good catch. On balance, what action does the combined evidence warrant?', vi: 'Phát hiện tốt đấy. Cân nhắc tổng thể thì bằng chứng tổng hợp đòi hỏi hành động gì?' },
          { speaker: 'learner', en: 'On balance, the evidence warrants launching the annual tier while testing a monthly option for small teams.', vi: 'Cân nhắc tổng thể, bằng chứng cho thấy nên ra mắt gói năm đồng thời thử nghiệm gói tháng cho nhóm nhỏ.', hint: { vi: 'Dùng "On balance" và "warrants".', en: 'Use "On balance" and "warrants".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w281-c1', label: { vi: 'Kết nối điểm hội tụ & khác biệt', en: 'Convergence & divergence' }, description: { vi: 'Dùng chính xác "converge", "echo", "contrast sharply", "discrepancy".', en: 'Wove multiple sources by theme rather than listing.' }, maxPoints: 5 },
        { id: 'w281-c2', label: { vi: 'Xử lý lưu ý & kết luận cân bằng', en: 'Caveats & balanced synthesis' }, description: { vi: 'Nêu được "caveat", "inconclusive", "on balance", "warrants".', en: 'Weighed evidence objectively and recommended action.' }, maxPoints: 5 },
        { id: 'w281-c3', label: { vi: 'Trình bày cô đọng & phát âm B2', en: 'Executive conciseness & pronunciation' }, description: { vi: 'Phát âm chuẩn "discrepancy", "corroborate", "inconclusive".', en: 'Clear stress and crisp briefing delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_277_TO_281: LessonDay[] = [
  ...WEEK_277,
  ...WEEK_278,
  ...WEEK_279,
  ...WEEK_280,
  ...WEEK_281,
];
