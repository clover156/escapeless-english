import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_282 = buildWeekLessons({
  weekNumber: 282,
  level: 'Level B1→B2',
  weekTitleVi: 'Hiểu sắc thái, nói giảm & khiếu hài hước',
  weekTitleEn: 'Handling Nuance, Sarcasm & Humor',
  days: [
    {
      dayNumber: 1,
      slug: 'understatement-british-subtlety',
      title: { vi: 'Nghệ thuật nói giảm (Understatement) trong giao tiếp', en: 'Decoding Understatement & Subtle Praise' },
      subtitle: { vi: 'understatement, not bad, quite, mildly put, subtext', en: 'Understand when "not ideal" actually means "disaster"' },
      goal: {
        vi: 'Nhận diện đúng mức độ cảm xúc thật đằng sau cách nói giảm (understatement) của người bản xứ.',
        en: 'Decode the real intensity behind polite understatements in English.',
      },
      intro: {
        vi: 'Trong tiếng Anh—đặc biệt ở môi trường công sở quốc tế—khi đồng nghiệp nói "That is a bit unfortunate" hay "Not quite what we hoped", nghĩa thật có thể là một sự cố lớn! Tuần 282 giúp bạn đọc vị sắc thái (nuance).',
        en: 'In international workplaces, phrases like "a bit unfortunate" or "not ideal" often mask major frustration. Week 282 sharpens your ear for nuance and subtext.',
      },
      vocab: [
        { en: 'understatement', ipa: '/ˌʌn.dɚˈsteɪt.mənt/', vi: 'cách nói giảm, nói nhẹ đi so với thực tế', example: 'Calling a three-hour outage "a minor hiccup" is quite an understatement.', exampleVi: 'Gọi sự cố sập mạng ba tiếng là "trục trặc nhỏ" đúng là nói giảm quá mức.' },
        { en: 'subtext', ipa: '/ˈsʌb.tekst/', vi: 'hàm ý ẩn sau câu chữ', example: 'Always pay attention to tone and subtext in feedback.', exampleVi: 'Luôn chú ý ngữ điệu và hàm ý ẩn sau lời góp ý.' },
        { en: 'to put it mildly', ipa: '/tə pʊt ɪt ˈmaɪld.li/', vi: 'nói một cách nhẹ nhàng thì', example: 'The client was disappointed, to put it mildly.', exampleVi: 'Nói một cách nhẹ nhàng thì khách hàng đã rất thất vọng.' },
        { en: 'not ideal', ipa: '/nɑːt aɪˈdiː.əl/', vi: 'không lý tưởng (nghĩa ẩn: khá tệ / có vấn đề)', example: 'Losing the backup file before launch is not ideal.', exampleVi: 'Mất file sao lưu ngay trước giờ ra mắt đúng là không ổn chút nào.' },
      ],
      patterns: [
        {
          en: 'Saying the rollout was "[not ideal]" is an [understatement]—[to put it mildly], stakeholders were furious.',
          vi: 'Nói đợt triển khai "[không lý tưởng]" chỉ là [cách nói giảm]—[nói nhẹ nhàng thì] các đối tác đã rất giận.',
        },
      ],
      pronunciation: [
        {
          sound: 'understatement /ˌʌn.dɚˈsteɪt.mənt/ · subtext /ˈsʌb.tekst/',
          ipa: '/ˌʌn.dɚˈsteɪt.mənt · ˈsʌb.tekst/',
          tip: { vi: 'Nhấn âm 3 STATE trong "understatement": un-der-STATE-ment.', en: 'Stress STATE in "understatement": un-der-STATE-ment.' },
          example: 'understatement · subtext · mildly',
        },
      ],
      audioLines: [
        'In English, what sounds like mild criticism often carries serious subtext.',
        'When a manager says, "This timeline is a bit ambitious," they usually mean it is impossible.',
        'Similarly, "to put it mildly" warns you that the speaker is softening a harsh truth.',
        'Learning to spot understatement keeps you from misreading polite feedback.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thử chuyển câu "The meeting went terribly" thành cách nói giảm lịch sự.', en: 'Listen and soften "The meeting went terribly" into a polite understatement.' },
      ],
      voicePromptEn: 'Calling that delay a minor hiccup is an understatement; to put it mildly, the team was stressed.',
      voicePromptVi: 'Gọi sự chậm trễ đó là trục trặc nhỏ chỉ là nói giảm; nói nhẹ nhàng thì cả nhóm đã rất căng thẳng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân biệt lời khen thật và giọng mỉa mai (Sarcasm)!', en: 'Day 2: Listening to distinguish genuine praise from dry sarcasm!' },
    },
    {
      dayNumber: 2,
      slug: 'detecting-sarcasm-intonation-cues',
      title: { vi: 'Nhận diện giọng mỉa mai (Sarcasm) qua ngữ điệu', en: 'Spotting Sarcasm Through Intonation Cues' },
      subtitle: { vi: 'sarcastic, deadpan, ironic, flat tone, read the room', en: 'Tell when "Oh, brilliant!" means the exact opposite' },
      goal: {
        vi: 'Nghe ra sự mỉa mai (sarcasm) và nói thẳng mặt lạnh (deadpan) dựa vào cao độ giọng và ngữ cảnh.',
        en: 'Detect sarcasm and deadpan humor by tracking pitch drops, elongation, and context.',
      },
      intro: {
        vi: 'Câu "Oh, fantastic!" nghe giống lời khen, nhưng nếu đọc với giọng phẳng (flat tone) khi trời đang mưa tầm tã lúc quên ô, đó là mỉa mai (sarcasm)! Hôm nay bạn luyện tai nghe dấu hiệu ngữ điệu này.',
        en: '"Oh, fantastic!" sounds positive on paper, yet spoken with a flat tone in a downpour it means the opposite. Today you train your ear for sarcastic intonation.',
      },
      vocab: [
        { en: 'sarcastic', ipa: '/sɑːrˈkæs.tɪk/', vi: 'mỉa mai, châm biếm', example: 'His sarcastic "good job" was aimed at the broken printer, not me.', exampleVi: 'Câu "tốt lắm" đầy mỉa mai của anh ấy là nhắm vào cái máy in hỏng, không phải tôi.' },
        { en: 'deadpan', ipa: '/ˈded.pæn/', vi: 'mặt lạnh, giọng tỉnh bơ khi nói đùa', example: 'She delivered the joke in such a deadpan voice that half the room missed it.', exampleVi: 'Cô ấy kể câu đùa với giọng tỉnh bơ đến mức nửa phòng không nhận ra.' },
        { en: 'ironic', ipa: '/aɪˈrɑː.nɪk/', vi: 'trớ trêu, mỉa mai của số phận', example: 'It is ironic that the cybersecurity firm forgot to lock its front door.', exampleVi: 'Thật trớ trêu khi công ty an ninh mạng lại quên khóa cửa chính.' },
        { en: 'read the room', ipa: '/riːd ðə ruːm/', vi: 'quan sát bầu không khí chung để ứng xử khéo', example: 'Before cracking a joke, always read the room first.', exampleVi: 'Trước khi nói đùa, luôn phải quan sát bầu không khí trong phòng trước.' },
      ],
      patterns: [
        {
          en: 'From her [deadpan] delivery and the context, it was clearly [sarcastic] rather than genuine praise.',
          vi: 'Qua giọng [tỉnh bơ] và ngữ cảnh, rõ ràng đó là lời [mỉa mai] chứ không phải lời khen thật.',
        },
      ],
      pronunciation: [
        {
          sound: 'sarcastic /sɑːrˈkæs.tɪk/ · ironic /aɪˈrɑː.nɪk/',
          ipa: '/sɑːrˈkæs.tɪk · aɪˈrɑː.nɪk/',
          tip: { vi: 'Nhấn âm 2 CAS trong "sarcastic" và RON trong "ironic".', en: 'Stress CAS in "sarcastic" and RON in "ironic".' },
          example: 'sarcastic · deadpan · ironic',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Maya', text: 'Did you see? The Wi-Fi crashed right as the CEO started sharing his screen.' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'Oh, brilliant. Nothing says "we are ready for launch" like a spinning loading wheel.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'I love how deadpan you sound! Honestly though, better to read the room and wait before joking with him.' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'Fair point—save the sarcastic commentary until after the call wraps up.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Maya và Leo rồi trả lời 3 câu hỏi nhận diện sắc thái.', en: 'Listen to the dialogue and answer the 3 nuance quiz questions.' },
      ],
      voicePromptEn: 'Even with deadpan humor, it helps to read the room before making a sarcastic remark.',
      voicePromptVi: 'Ngay cả khi đùa giọng tỉnh bơ, vẫn nên quan sát bầu không khí trước khi bình luận mỉa mai.',
      nextDayTeaser: { vi: 'Ngày 3: Khiếu hài hước tự trào (Self-deprecating humor) giúp phá băng!', en: 'Day 3: Self-deprecating humor as a social icebreaker!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại giữa Maya và Leo rồi chọn đáp án đúng.', en: 'Listen to the conversation between Maya and Leo and choose the correct answer.' },
        items: [
          {
            id: 'w282d2-q1',
            question: { vi: 'Câu "Oh, brilliant." của Leo mang sắc thái gì?', en: 'What does Leo mean by "Oh, brilliant."?' },
            options: ['He is genuinely thrilled about the Wi-Fi', 'He is being sarcastic because the Wi-Fi crashed at the worst moment', 'He thinks the CEO’s slides look great'],
            correctIndex: 1,
            explanation: { vi: 'Wi-Fi sập đúng lúc CEO chia sẻ màn hình, nên "Oh, brilliant" là câu mỉa mai.', en: 'The Wi-Fi crashed during the CEO’s demo, making "Oh, brilliant" sarcastic.' },
          },
          {
            id: 'w282d2-q2',
            question: { vi: 'Maya khuyên Leo nên làm gì lúc đó?', en: 'What does Maya advise Leo to do?' },
            options: ['Read the room and wait before joking with the CEO', 'Tell the joke louder on the call', 'Restart the CEO’s laptop'],
            correctIndex: 0,
            explanation: { vi: 'Maya khuyên nên quan sát bầu không khí và đợi trước khi đùa với CEO.', en: 'Maya advises reading the room and waiting before joking with him.' },
          },
          {
            id: 'w282d2-q3',
            question: { vi: 'Leo đồng ý làm gì?', en: 'What does Leo agree to do?' },
            options: ['Leave the meeting', 'Save the sarcastic remarks until after the call', 'Blame IT publicly'],
            correctIndex: 1,
            explanation: { vi: 'Leo đồng ý giữ bình luận mỉa mai lại cho đến khi cuộc gọi kết thúc.', en: 'Leo agrees to save the sarcastic commentary until after the call.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'self-deprecating-humor-icebreakers',
      title: { vi: 'Hài hước tự trào (Self-deprecating) & Phá băng tự nhiên', en: 'Self-Deprecating Humor & Light Icebreakers' },
      subtitle: { vi: 'self-deprecating, tongue-in-cheek, lighten the mood, banter', en: 'Use warm, safe humor without crossing cultural lines' },
      goal: {
        vi: 'Sử dụng khiếu hài hước nhẹ nhàng, tự trào an toàn (cười bản thân chứ không chê người khác) để làm dịu không khí.',
        en: 'Use warm self-deprecating and tongue-in-cheek remarks to lighten the mood safely.',
      },
      intro: {
        vi: 'Trong giao tiếp đa văn hóa, kiểu đùa an toàn nhất là tự trào nhẹ (self-deprecating)—cười vui về thói quen của chính mình (như nghiện cà phê hoặc hay quên sạc pin) để kéo gần khoảng cách.',
        en: 'In cross-cultural settings, the safest humor is self-deprecating—laughing warmly at your own quirks to build instant rapport.',
      },
      vocab: [
        { en: 'self-deprecating', ipa: '/ˌselfˈdep.rə.keɪ.t̬ɪŋ/', vi: 'tự trào, tự giễu mình một cách duyên dáng', example: 'A touch of self-deprecating humor makes speakers far more likable.', exampleVi: 'Một chút hài hước tự trào giúp người nói trở nên dễ mến hơn hẳn.' },
        { en: 'tongue-in-cheek', ipa: '/ˌtʌŋ.ɪnˈtʃiːk/', vi: 'nói đùa nửa thật nửa giả (không ác ý)', example: 'His remark about living on espresso was completely tongue-in-cheek.', exampleVi: 'Câu nói đùa của anh ấy về việc sống nhờ cà phê hoàn toàn chỉ là vui thôi.' },
        { en: 'lighten the mood', ipa: '/ˈlaɪ.tən ðə muːd/', vi: 'làm dịu bầu không khí căng thẳng', example: 'A quick joke helped lighten the mood before the audit.', exampleVi: 'Một câu đùa ngắn giúp làm dịu không khí trước buổi kiểm toán.' },
      ],
      patterns: [
        {
          en: 'Just to [lighten the mood]—speaking [tongue-in-cheek], my [coffee habit] is doing all the heavy lifting today.',
          vi: 'Để [làm dịu không khí] chút—nói [đùa vui] nhé, [thói quen uống cà phê] của tôi đang gánh cả buổi hôm nay đấy.',
        },
      ],
      pronunciation: [
        {
          sound: 'self-deprecating /ˌselfˈdep.rə.keɪ.t̬ɪŋ/',
          ipa: '/ˌselfˈdep.rə.keɪ.t̬ɪŋ/',
          tip: { vi: 'Nhấn âm DEP: self-DEP-ruh-kay-ting.', en: 'Stress DEP: self-DEP-ruh-kay-ting.' },
          example: 'self-deprecating · tongue-in-cheek · banter',
        },
      ],
      audioLines: [
        'If you ever lose your slide clicker during a talk, self-deprecating humor saves you instantly.',
        'A light, tongue-in-cheek comment like "Clearly my laptop wants a coffee break too" relaxes everyone.',
        'Warm banter works wonders—just keep the joke on yourself, never on a teammate.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và nghĩ 1 câu đùa tự trào an toàn khi chia sẻ màn hình bị chậm.', en: 'Listen and craft a safe self-deprecating line for a slow screen share.' },
      ],
      voicePromptEn: 'A touch of tongue-in-cheek, self-deprecating humor can lighten the mood in seconds.',
      voicePromptVi: 'Một chút hài hước tự trào nửa đùa nửa thật có thể làm dịu không khí chỉ trong vài giây.',
      nextDayTeaser: { vi: 'Ngày 4: Phản ứng khéo khi không hiểu câu đùa của người bản xứ!', en: 'Day 4: Handling jokes or cultural references you don’t get!' },
    },
    {
      dayNumber: 4,
      slug: 'navigating-missed-jokes-cultural-references',
      title: { vi: 'Ứng xử duyên dáng khi không bắt kịp câu đùa văn hóa', en: 'Navigating Missed Jokes & Cultural References' },
      subtitle: { vi: 'go over one’s head, play along, clarify playfully, nuance', en: 'Never fake a laugh awkwardly—respond with confidence' },
      goal: {
        vi: 'Phản ứng tự nhiên, tự tin khi một câu đùa hoặc ẩn dụ văn hóa vượt quá ngữ cảnh bạn biết (went over your head).',
        en: 'Respond gracefully when an idiom or cultural joke goes over your head.',
      },
      intro: {
        vi: 'Không ai hiểu 100% câu đùa văn hóa của nước khác. Thay vì cười gượng, người nói B2 biết hỏi lại một cách vui vẻ ("That went right over my head—fill me in!").',
        en: 'Nobody catches 100% of another culture’s inside jokes. Instead of faking an awkward laugh, B2 speakers ask playfully to be let in on it.',
      },
      vocab: [
        { en: 'go over someone’s head', ipa: '/ɡoʊ ˈoʊ.vɚ ˈsʌm.wʌnz hed/', vi: 'vượt quá hiểu biết / không bắt kịp ý (câu đùa)', example: 'That 1990s sitcom reference went completely over my head.', exampleVi: 'Câu nhắc tới bộ phim hài thập niên 90 đó hoàn toàn vượt quá hiểu biết của tôi.' },
        { en: 'in-joke', ipa: '/ˈɪn.dʒoʊk/', vi: 'câu đùa nội bộ (chỉ nhóm quen mới hiểu)', example: 'Teams often bond over harmless in-jokes, though newcomers need context.', exampleVi: 'Các nhóm hay gắn kết qua câu đùa nội bộ, nhưng người mới cần được giải thích.' },
      ],
      patterns: [
        {
          en: 'Haha, I feel like that [reference] [went right over my head]—is it an [in-joke] I should know?',
          vi: 'Haha, hình như [chi tiết] đó [mình chưa bắt kịp]—đó là [câu đùa nội bộ] mình nên biết à?',
        },
      ],
      pronunciation: [
        {
          sound: 'reference /ˈref.ɚ.əns/ · nuance /ˈnuː.ɑːns/',
          ipa: '/ˈref.ɚ.əns · ˈnuː.ɑːns/',
          tip: { vi: '"Nuance" đọc 2 âm tiết: NOO-ahns.', en: '"Nuance" has two syllables: NOO-ahns.' },
          example: 'reference · nuance · in-joke',
        },
      ],
      audioLines: [
        'If a colleague drops a local sports joke that goes over your head, there is zero shame in asking.',
        'Just smile and say, "I missed that reference—is that an in-joke from last quarter?"',
        'People love explaining the nuance, and you instantly learn a new piece of workplace culture.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và thu âm cách hỏi lại tự nhiên khi bạn không hiểu một câu đùa.', en: 'Listen and record a natural response for when a joke goes over your head.' },
      ],
      voicePromptEn: 'That reference went right over my head—could you fill me in on the backstory?',
      voicePromptVi: 'Chi tiết đó mình chưa bắt kịp—bạn kể cho mình nghe bối cảnh phía sau được không?',
      nextDayTeaser: { vi: 'Ngày 5: Phân tích sắc thái giao tiếp đa văn hóa trong 1 phút!', en: 'Day 5: 1-minute reflection on nuance, sarcasm, and humor!' },
    },
    {
      dayNumber: 5,
      slug: 'nuance-humor-synthesis-talk',
      title: { vi: 'Tổng hợp nghệ thuật đọc vị sắc thái & hài hước', en: 'Putting Nuance, Sarcasm & Humor Together' },
      subtitle: { vi: 'tone, subtext, understatement, deadpan, rapport', en: 'Speak with cultural intelligence at B2 level' },
      goal: {
        vi: 'Trình bày mạch lạc cách đọc vị ngữ điệu, nói giảm và dùng hài hước đúng chỗ trong môi trường quốc tế.',
        en: 'Explain how to read subtext, decode sarcasm, and use safe humor in global teams.',
      },
      intro: {
        vi: 'Hôm nay bạn kết nối toàn bộ bài học tuần 282 thành một đoạn chia sẻ 1 phút về trí tuệ văn hóa (cultural intelligence) khi giao tiếp tiếng Anh.',
        en: 'Today you synthesize Week 282 into a 1-minute talk on cultural intelligence in English communication.',
      },
      vocab: [
        { en: 'rapport', ipa: '/ræˈpɔːr/', vi: 'sự ăn ý, gắn kết thiện cảm giữa hai người', example: 'Shared humor builds rapport far faster than formal small talk.', exampleVi: 'Sự hài hước chung xây dựng thiện cảm nhanh hơn nhiều so với xã giao hình thức.' },
      ],
      patterns: [
        {
          en: 'Reading [subtext] and [understatement] builds [rapport], while [self-deprecating] humor [lightens the mood].',
          vi: 'Đọc vị [hàm ý] và [cách nói giảm] giúp tạo [thiện cảm], còn hài hước [tự trào] giúp [dịu không khí].',
        },
      ],
      pronunciation: [
        {
          sound: 'rapport /ræˈpɔːr/',
          ipa: '/ræˈpɔːr/',
          tip: { vi: 'Âm "t" cuối trong "rapport" câm hoàn toàn: ra-POR.', en: 'The final "t" in "rapport" is silent: ra-POR.' },
          example: 'rapport · subtext · understatement',
        },
      ],
      audioLines: [
        'Mastering B2 English means looking beyond dictionary definitions to catch nuance and subtext.',
        'When someone uses understatement, like calling a crisis "not ideal," you hear the urgency underneath.',
        'When a friend delivers deadpan sarcasm, intonation clues keep you from taking it literally.',
        'And when you want to build rapport, warm self-deprecating humor always lightens the mood safely.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu và thu âm lại với ngữ điệu linh hoạt, có nhấn nhá cảm xúc.', en: 'Listen and record the 4-line synthesis with expressive intonation.' },
      ],
      voicePromptEn: 'Catching understatement and deadpan sarcasm builds rapport, while warm humor lightens the mood.',
      voicePromptVi: 'Bắt được cách nói giảm và mỉa mai tỉnh bơ giúp tạo thiện cảm, còn hài hước ấm áp giúp dịu không khí.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nhận diện sắc thái & phản ứng hài hước!', en: 'Day 6: Speed Drill on nuance, sarcasm & humor!' },
    },
    {
      dayNumber: 6,
      slug: 'week282-speed-drill',
      title: { vi: 'Phản xạ nhanh: Sắc thái, Nói giảm & Hài hước', en: 'Speed Drill: Nuance, Sarcasm & Humor' },
      subtitle: { vi: 'Giải mã hàm ý và phản ứng duyên dáng trong 5–6 giây', en: 'Decode subtext and respond wittily in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh trước các câu nói giảm, mỉa mai hoặc đùa nội bộ mà không bị lúng túng.',
        en: 'React smoothly to understatements, sarcasm, and missed jokes within 5–6 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill! Hãy lắng nghe tình huống và trả lời ngay với thái độ tự nhiên, thông minh.',
        en: 'Time for Speed Drill! Hear each nuance scenario and respond naturally within seconds.',
      },
      vocab: [
        { en: 'witty', ipa: '/ˈwɪt̬.i/', vi: 'dí dỏm, thông minh', example: 'A witty one-liner can turn an awkward pause around.', exampleVi: 'Một câu dí dỏm có thể xoay chuyển khoảnh khắc ngượng ngùng.' },
      ],
      patterns: [
        {
          en: 'To put it [mildly], that [understatement] was meant [tongue-in-cheek].',
          vi: 'Nói một cách [nhẹ nhàng], câu [nói giảm] đó mang ý [đùa vui] thôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'witty · sarcastic · rapport',
          ipa: '/ˈwɪt̬.i · sɑːrˈkæs.tɪk · ræˈpɔːr/',
          tip: { vi: 'Giữ âm "t" câm trong "rapport".', en: 'Keep the final "t" silent in "rapport".' },
          example: 'witty · sarcastic · rapport',
        },
      ],
      audioLines: [
        'How do you react when a cultural joke goes over your head? Smile and ask for the backstory!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'A witty, self-deprecating line is the safest way to lighten the mood across cultures.',
      voicePromptVi: 'Một câu tự trào dí dỏm là cách an toàn nhất để làm dịu không khí đa văn hóa.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai cà phê trò chuyện cùng đồng nghiệp người Anh!', en: 'Day 7: Role-play coffee banter with a British colleague!' },
      speedDrill: [
        {
          id: 'w282-sd1',
          questionEn: 'A British colleague says your broken demo is "a bit of a hiccup." What do they really mean?',
          questionVi: 'Đồng nghiệp người Anh gọi bản demo bị lỗi là "một trục trặc nhỏ". Ý thật của họ là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'That is a classic understatement—to put it mildly, they know it is a serious problem.',
          hintVi: 'Dùng "understatement" và "to put it mildly".',
        },
        {
          id: 'w282-sd2',
          questionEn: 'Someone says "Oh, great, another Monday morning!" in a flat voice. How do you read their tone?',
          questionVi: 'Ai đó nói "Ôi tuyệt quá, lại sáng thứ Hai!" bằng giọng phẳng lỳ. Bạn hiểu giọng đó thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They are using deadpan sarcasm to joke about dreading Monday.',
          hintVi: 'Dùng "deadpan sarcasm".',
        },
        {
          id: 'w282-sd3',
          questionEn: 'You accidentally join a call with your mic muted for 30 seconds. Make a safe self-deprecating joke.',
          questionVi: 'Bạn lỡ tắt mic khi nói suốt 30 giây. Hãy đùa tự trào một câu an toàn.',
          responseSeconds: 6,
          modelAnswerEn: 'Clearly my best speeches are the ones nobody can hear—sorry about that!',
          hintVi: 'Cười nhẹ về lỗi của chính mình để làm dịu không khí.',
        },
        {
          id: 'w282-sd4',
          questionEn: 'Everyone laughs at a local TV reference you do not know. What do you say?',
          questionVi: 'Mọi người cười ồ lên vì một câu nhắc phim địa phương mà bạn không biết. Bạn nói sao?',
          responseSeconds: 5,
          modelAnswerEn: 'That went right over my head—fill me in on the in-joke!',
          hintVi: 'Dùng "went right over my head" và "in-joke".',
        },
        {
          id: 'w282-sd5',
          questionEn: 'Why should you read the room before making sarcastic jokes at work?',
          questionVi: 'Tại sao nên quan sát không khí trước khi đùa mỉa mai ở chỗ làm?',
          responseSeconds: 6,
          modelAnswerEn: 'Because sarcasm can hurt rapport if people are stressed or miss the subtext.',
          hintVi: 'Dùng "rapport" và "subtext".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week282-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện cà phê & Bắt sóng hài hước', en: 'Role-Play: Coffee Banter & Subtle Humor' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng đồng nghiệp Oliver', en: '8-turn coffee chat with colleague Oliver' },
      goal: {
        vi: 'Bắt kịp câu nói giảm, giọng mỉa mai tỉnh bơ và đáp trả duyên dáng bằng khiếu hài hước tự trào.',
        en: 'Catch understatements and deadpan sarcasm while responding with warm humor.',
      },
      intro: {
        vi: 'Giờ nghỉ cà phê sau buổi họp căng thẳng với Oliver (đồng nghiệp nổi tiếng hay nói giảm và đùa tỉnh bơ). Hãy trò chuyện thật tự nhiên và dí dỏm!',
        en: 'It’s coffee break after a tense meeting with Oliver, who is famous for British understatement and deadpan humor. Match his vibe smoothly!',
      },
      vocab: [
        { en: 'catch on fast', ipa: '/kætʃ ɑːn fæst/', vi: 'bắt sóng rất nhanh', example: 'You caught on fast to Oliver’s dry humor.', exampleVi: 'Bạn bắt sóng kiểu hài hước khô khan của Oliver nhanh thật đấy.' },
      ],
      patterns: [
        {
          en: 'Haha, [to put it mildly], that was quite an [understatement]—let me [lighten the mood] with a coffee!',
          vi: 'Haha, [nói nhẹ nhàng thì] câu đó đúng là [nói giảm]—để tôi [làm dịu không khí] bằng ly cà phê nhé!',
        },
      ],
      pronunciation: [
        {
          sound: 'understatement · deadpan · rapport',
          ipa: '/ˌʌn.dɚˈsteɪt.mənt · ˈded.pæn · ræˈpɔːr/',
          tip: { vi: 'Thả lỏng ngữ điệu cho tự nhiên như trò chuyện thật.', en: 'Keep intonation relaxed and conversational.' },
          example: 'understatement · deadpan · rapport',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Well, that client review was… not ideal, wouldn’t you say?' },
        { speaker: 'B', text: 'Haha, "not ideal" is quite an understatement! My espresso is working overtime today.' },
        { speaker: 'A', text: 'Wait until you see the follow-up email—it is an absolute masterpiece of passive politeness.' },
        { speaker: 'B', text: 'I will read the subtext carefully—though let’s lighten the mood first before opening it!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt trò chuyện cùng Oliver và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn coffee chat with Oliver and self-rate.' },
      ],
      voicePromptEn: 'Calling that meeting "not ideal" is an understatement, though a little humor builds great rapport.',
      voicePromptVi: 'Gọi buổi họp đó là "chưa lý tưởng" chỉ là nói giảm, nhưng chút hài hước giúp tạo thiện cảm rất tốt.',
      nextDayTeaser: { vi: 'Tuần 283: Thi thử Nói B2: Phỏng vấn & Miêu tả so sánh (Part 1 & 2)!', en: 'Week 283: Mock B2 Speaking Exam: Part 1 & 2!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện giờ nghỉ cà phê cùng đồng nghiệp Oliver sau buổi họp căng thẳng.', en: 'Coffee break banter with colleague Oliver after a tense meeting.' },
        partnerName: 'Oliver',
        learnerRole: 'Đồng nghiệp trò chuyện (Colleague)',
        lines: [
          { speaker: 'partner', en: 'Fancy a coffee? That software demo just now was… well, not ideal.', vi: 'Làm ly cà phê không? Buổi chạy thử phần mềm vừa rồi… ừm, không được lý tưởng lắm nhỉ.' },
          { speaker: 'learner', en: 'To put it mildly! Calling a frozen screen "not ideal" is quite an understatement.', vi: 'Nói nhẹ nhàng đấy! Gọi màn hình bị đơ là "không lý tưởng" đúng là nói giảm quá rồi.', hint: { vi: 'Dùng "To put it mildly" và "understatement".', en: 'Use "To put it mildly" and "understatement".' } },
          { speaker: 'partner', en: 'Oh, brilliant—and now we have three whole hours to fix it before the board arrives. Deadpan enough for you?', vi: 'Ôi tuyệt vời—giờ mình có hẳn ba tiếng để sửa trước khi hội đồng tới. Đủ tỉnh bơ chưa?', hint: { vi: 'Nhận ra giọng "deadpan sarcasm" của Oliver.', en: 'Acknowledge Oliver’s deadpan sarcasm.' } },
          { speaker: 'learner', en: 'Haha, your deadpan sarcasm almost fooled me! Clearly my coffee habit is doing all the heavy lifting today.', vi: 'Haha, giọng mỉa mai tỉnh bơ của bạn suýt lừa được mình! Rõ ràng thói quen uống cà phê của mình phải gánh còng lưng hôm nay rồi.', hint: { vi: 'Dùng "deadpan sarcasm" và một câu tự trào nhẹ.', en: 'Use "deadpan sarcasm" and a light self-deprecating line.' } },
          { speaker: 'partner', en: 'True! At least we avoided that classic "Bob from Accounting" meltdown—wait, did you catch that reference?', vi: 'Đúng thế! Ít nhất mình tránh được màn sụp đổ kiểu "Bob phòng Kế toán"—khoan, bạn có hiểu câu nhắc đó không?' },
          { speaker: 'learner', en: 'Honestly, that went right over my head! Is it an office in-joke I should know?', vi: 'Thật lòng là mình chưa bắt kịp! Đó là câu đùa nội bộ văn phòng mình nên biết à?', hint: { vi: 'Dùng "went right over my head" và "in-joke".', en: 'Use "went right over my head" and "in-joke".' } },
          { speaker: 'partner', en: 'Yes, from last year’s retreat—I’ll tell you later! Glad we can still joke about it.', vi: 'Ừ, từ chuyến nghỉ dưỡng năm ngoái—lát mình kể cho! Mừng là tụi mình vẫn đùa vui được.' },
          { speaker: 'learner', en: 'Same here—a touch of tongue-in-cheek banter really lightens the mood and builds rapport.', vi: 'Mình cũng vậy—một chút đùa vui nhẹ nhàng thực sự làm dịu không khí và tăng gắn kết.', hint: { vi: 'Dùng "tongue-in-cheek", "lightens the mood", "rapport".', en: 'Use "tongue-in-cheek", "lightens the mood", and "rapport".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w282-c1', label: { vi: 'Đọc vị nói giảm & mỉa mai', en: 'Decoding understatement & sarcasm' }, description: { vi: 'Bắt đúng "understatement", "to put it mildly", "deadpan sarcasm".', en: 'Recognized and named subtle tone accurately.' }, maxPoints: 5 },
        { id: 'w282-c2', label: { vi: 'Hài hước tự trào & hỏi lại tự nhiên', en: 'Safe humor & graceful clarification' }, description: { vi: 'Dùng khéo "went over my head", "in-joke", "tongue-in-cheek", "rapport".', en: 'Responded with warm humor and natural curiosity.' }, maxPoints: 5 },
        { id: 'w282-c3', label: { vi: 'Ngữ điệu tự nhiên & biểu cảm', en: 'Expressive, natural intonation' }, description: { vi: 'Giọng nói thoải mái, không cứng nhắc khi chuyển tông vui vẻ.', en: 'Natural pitch variation and conversational ease.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_283 = buildWeekLessons({
  weekNumber: 283,
  level: 'Level B1→B2',
  weekTitleVi: 'Thi thử Nói B2: Phỏng vấn & Miêu tả so sánh',
  weekTitleEn: 'Mock B2 Speaking Exam: Part 1 & 2',
  days: [
    {
      dayNumber: 1,
      slug: 'b2-exam-part1-extended-answers',
      title: { vi: 'Part 1 Thi Nói B2: Trả lời phỏng vấn mở rộng tự nhiên', en: 'B2 Speaking Part 1: Extended Personal Answers' },
      subtitle: { vi: 'examiner, prompt, expand, spontaneity, natural register', en: 'Give 20–25 second answers with reasons and examples' },
      goal: {
        vi: 'Trả lời các câu hỏi khởi động (Part 1) dài 20–25 giây có lý do, ví dụ và từ vựng B2 mà không học thuộc lòng.',
        en: 'Deliver 20–25 second Part 1 answers with natural reasons, examples, and B2 vocabulary.',
      },
      intro: {
        vi: 'Tuần 283 mô phỏng chuẩn kỳ thi Nói CEFR B2 (như Cambridge B2 First)! Ở Part 1 (2 phút), giám khảo hỏi về thói quen, công việc, sở thích. Tránh trả lời 1 câu cụt lủn—hãy mở rộng bằng "because" hoặc "for instance".',
        en: 'Week 283 simulates an official CEFR B2 Speaking Exam! In Part 1, avoid one-line answers—expand naturally to 20–25 seconds with a reason and quick example.',
      },
      vocab: [
        { en: 'examiner', ipa: '/ɪɡˈzæm.ə.nɚ/', vi: 'giám khảo chấm thi', example: 'Make eye contact with the examiner rather than staring at the floor.', exampleVi: 'Hãy giao tiếp ánh mắt với giám khảo thay vì nhìn xuống sàn.' },
        { en: 'gravitate toward', ipa: '/ˈɡræv.ə.teɪt tɔːrd/', vi: 'có xu hướng nghiêng về, bị thu hút bởi', example: 'In my free time, I gravitate toward outdoor photography.', exampleVi: 'Lúc rảnh, tôi có xu hướng thích chụp ảnh ngoài trời.' },
        { en: 'unwinding', ipa: '/ʌnˈwaɪn.dɪŋ/', vi: 'việc thư giãn, xả hơi', example: 'Cooking dinner is my favorite way of unwinding after work.', exampleVi: 'Nấu bữa tối là cách xả hơi yêu thích của tôi sau giờ làm.' },
      ],
      patterns: [
        {
          en: 'Honestly, I tend to [gravitate toward] [activity] because it helps me [unwind]; for instance, [brief example].',
          vi: 'Thật lòng thì tôi hay [nghiêng về] [hoạt động] vì nó giúp tôi [thư giãn]; ví dụ như [ví dụ ngắn].',
        },
      ],
      pronunciation: [
        {
          sound: 'examiner /ɪɡˈzæm.ə.nɚ/ · gravitate /ˈɡræv.ə.teɪt/',
          ipa: '/ɪɡˈzæm.ə.nɚ · ˈɡræv.ə.teɪt/',
          tip: { vi: 'Nhấn âm 2 ZAM trong "examiner": ig-ZAM-uh-ner.', en: 'Stress ZAM in "examiner": ig-ZAM-uh-ner.' },
          example: 'examiner · gravitate · unwinding',
        },
      ],
      audioLines: [
        'In Part 1 of a B2 speaking test, one-word answers cost you fluency marks.',
        'Aim for two to three connected sentences: a direct answer, a reason, and a brief illustration.',
        'For example: "I gravitate toward cycling because it helps me unwind; last Sunday I rode twenty kilometers by the river."',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tự trả lời câu hỏi: "How do you usually spend your weekends?" trong 25 giây.', en: 'Listen and answer "How do you usually spend your weekends?" for 25 seconds.' },
      ],
      voicePromptEn: 'I gravitate toward cycling on weekends because it helps me unwind after a busy week.',
      voicePromptVi: 'Cuối tuần tôi hay đạp xe vì nó giúp tôi thư giãn sau một tuần làm việc bận rộn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bài thi mẫu Part 2 – Miêu tả & So sánh 2 bức ảnh (1 phút)!', en: 'Day 2: Listening to a model Part 2 – Comparing two photos in 1 minute!' },
    },
    {
      dayNumber: 2,
      slug: 'b2-exam-part2-photo-comparison-model',
      title: { vi: 'Part 2 Thi Nói B2: So sánh hai bức ảnh trong 1 phút', en: 'B2 Speaking Part 2: 1-Minute Photo Comparison' },
      subtitle: { vi: 'whereas, both depict, stark contrast, speculate, atmosphere', en: 'Compare, contrast, and answer the follow-up question in 60s' },
      goal: {
        vi: 'Nghe hiểu cách thí sinh B2 so sánh 2 bức ảnh (không kể lể chi tiết vụn) và suy đoán bối cảnh trong đúng 60 giây.',
        en: 'Understand how B2 candidates compare two photos concisely and speculate within 60 seconds.',
      },
      intro: {
        vi: 'Ở Part 2, giám khảo đưa 2 bức ảnh (ví dụ: học trong thư viện yên tĩnh vs. học ở quán cà phê đông đúc) và hỏi: "Những người này có thể cảm thấy thế nào?". Đừng chỉ tả từng ảnh—hãy so sánh song song!',
        en: 'In Part 2, you compare two photos for 60 seconds and answer a question above them. Never describe photo A then photo B separately—compare them side by side!',
      },
      vocab: [
        { en: 'depict', ipa: '/dɪˈpɪkt/', vi: 'miêu tả, khắc họa (trong ảnh/tranh)', example: 'Both photos depict people trying to concentrate in different settings.', exampleVi: 'Cả hai bức ảnh đều khắc họa những người đang cố tập trung ở bối cảnh khác nhau.' },
        { en: 'stark contrast', ipa: '/stɑːrk ˈkɑːn.træst/', vi: 'sự tương phản rõ rệt', example: 'There is a stark contrast between the quiet library and the lively cafe.', exampleVi: 'Có sự tương phản rõ rệt giữa thư viện yên tĩnh và quán cà phê sôi động.' },
        { en: 'whereas', ipa: '/werˈæz/', vi: 'trong khi đó (dùng đối chiếu hai vế)', example: 'The first student looks isolated, whereas the group seems energized.', exampleVi: 'Sinh viên đầu tiên trông hơi cô độc, trong khi nhóm kia lại đầy năng lượng.' },
        { en: 'atmosphere', ipa: '/ˈæt.mə.sfɪr/', vi: 'bầu không khí, không gian', example: 'The warm lighting creates a relaxed atmosphere.', exampleVi: 'Ánh đèn ấm áp tạo nên bầu không khí thư giãn.' },
      ],
      patterns: [
        {
          en: 'Both pictures [depict] [theme]; however, there is a [stark contrast]—photo one shows [A], [whereas] photo two shows [B].',
          vi: 'Cả hai ảnh đều [khắc họa] [chủ đề]; tuy nhiên có [sự tương phản rõ rệt]—ảnh một cho thấy [A], [trong khi] ảnh hai cho thấy [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'depict /dɪˈpɪkt/ · whereas /werˈæz/',
          ipa: '/dɪˈpɪkt · werˈæz/',
          tip: { vi: 'Nhấn âm 2 PICT trong "depict" và AS trong "whereas".', en: 'Stress PICT in "depict" and AS in "whereas".' },
          example: 'depict · stark contrast · whereas',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Examiner', text: 'Here are your two photographs showing people studying in different places. Compare them and say how they might be feeling.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Both photos depict students working hard, yet there is a stark contrast in their atmosphere.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'The first picture shows a quiet library, whereas the second shows friends collaborating in a busy cafe.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'I imagine the library student feels deeply focused, while the cafe group probably feels motivated by social energy.' },
      ],
      missionSteps: [
        { vi: 'Nghe phần thi thử mẫu Part 2 và trả lời 3 câu hỏi đánh giá chiến lược thi.', en: 'Listen to the Part 2 mock and answer the 3 exam strategy questions.' },
      ],
      voicePromptEn: 'Both photos depict students studying, whereas the library offers quiet focus and the cafe sparks energy.',
      voicePromptVi: 'Cả hai ảnh đều khắc họa sinh viên đang học, trong khi thư viện mang lại sự tập trung yên tĩnh còn quán cà phê tạo năng lượng.',
      nextDayTeaser: { vi: 'Ngày 3: Ngôn ngữ suy đoán (Speculation) ghi điểm cao Part 2!', en: 'Day 3: Speculation language for top Part 2 scores!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe phần thi thử Part 2 giữa Examiner và Candidate rồi chọn đáp án đúng.', en: 'Listen to the Part 2 mock between Examiner and Candidate and choose the correct answer.' },
        items: [
          {
            id: 'w283d2-q1',
            question: { vi: 'Thí sinh mở đầu phần so sánh bằng cách nào?', en: 'How does the candidate open the comparison?' },
            options: ['By describing every object in photo one', 'By stating what both photos depict and noting a stark contrast', 'By asking the examiner a question'],
            correctIndex: 1,
            explanation: { vi: 'Thí sinh nêu điểm chung ("Both photos depict...") rồi chỉ ra sự tương phản rõ rệt.', en: 'The candidate notes what both depict and highlights a stark contrast.' },
          },
          {
            id: 'w283d2-q2',
            question: { vi: 'Từ nối nào được dùng để đối chiếu trực tiếp hai bức ảnh?', en: 'Which linker contrasts the two settings directly?' },
            options: ['Whereas', 'Because', 'Meanwhile'],
            correctIndex: 0,
            explanation: { vi: 'Thí sinh dùng "whereas" để đối chiếu thư viện và quán cà phê.', en: 'The candidate uses "whereas" to contrast the library and cafe.' },
          },
          {
            id: 'w283d2-q3',
            question: { vi: 'Thí sinh đã trả lời câu hỏi về cảm xúc của nhân vật thế nào?', en: 'How does the candidate answer the question about feelings?' },
            options: ['By skipping it', 'By speculating that one feels focused while the other feels motivated', 'By stating exact facts'],
            correctIndex: 1,
            explanation: { vi: 'Thí sinh suy đoán ("I imagine...") người ở thư viện tập trung sâu, nhóm ở quán cà phê có động lực.', en: 'The candidate speculates one feels deeply focused and the group feels motivated.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'speculation-modals-part2-b2',
      title: { vi: 'Ngôn ngữ suy đoán (Speculation) cho ảnh Part 2', en: 'Speculation Language for Part 2 Photos' },
      subtitle: { vi: 'must have, might be, Judging by, as though, likelihood', en: 'Never state guesses as facts—use B2 modal speculation' },
      goal: {
        vi: 'Sử dụng thuần thục cấu trúc suy đoán B2 (might be, must have been, Judging by their expression) khi nói về bức ảnh.',
        en: 'Use B2 speculation modals and phrases ("Judging by...", "must have...") accurately.',
      },
      intro: {
        vi: 'Trong ảnh, bạn không biết chắc nhân vật đang nghĩ gì. Nếu nói "He is happy" thì hơi đơn giản ở B1; ở B2 hãy dùng "Judging by his smile, he must be relieved" hoặc "They look as though they have just finished...".',
        en: 'You cannot know for sure what people in a photo are thinking. Upgrade B1 "He is happy" to B2 "Judging by his smile, he must be relieved."',
      },
      vocab: [
        { en: 'judging by', ipa: '/ˈdʒʌdʒ.ɪŋ baɪ/', vi: 'căn cứ vào, nhìn vào (biểu cảm / bối cảnh)', example: 'Judging by their backpacks, they are probably hiking.', exampleVi: 'Nhìn vào ba lô của họ, có lẽ họ đang đi leo núi.' },
        { en: 'as though', ipa: '/æz ðoʊ/', vi: 'như thể là', example: 'She looks as though she has been waiting for hours.', exampleVi: 'Cô ấy trông như thể đã chờ hàng tiếng đồng hồ rồi.' },
        { en: 'must have', ipa: '/mʌst hæv/', vi: 'chắc hẳn là đã (suy đoán có cơ sở ở quá khứ)', example: 'They must have practiced for weeks before this concert.', exampleVi: 'Họ chắc hẳn đã tập luyện nhiều tuần trước buổi hòa nhạc này.' },
      ],
      patterns: [
        {
          en: '[Judging by] their posture, they [look as though] they [must have] just [finished a marathon].',
          vi: '[Nhìn vào] dáng vẻ của họ, trông [như thể] họ [chắc hẳn vừa] [hoàn thành cuộc chạy marathon].',
        },
      ],
      pronunciation: [
        {
          sound: 'judging by /ˈdʒʌdʒ.ɪŋ baɪ/ · as though /æz ðoʊ/',
          ipa: '/ˈdʒʌdʒ.ɪŋ baɪ · æz ðoʊ/',
          tip: { vi: 'Giữ âm /ð/ có rung trong "though": ðoʊ.', en: 'Keep /ð/ voiced in "though": ðoʊ.' },
          example: 'judging by · as though · must have',
        },
      ],
      audioLines: [
        'Judging by the blurred background, the cyclist might be riding at full speed.',
        'The runner at the finish line looks as though she is completely exhausted yet proud.',
        'She must have trained through tough weather to reach this milestone.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu suy đoán và thu âm lại 2 câu suy đoán về một bức ảnh du lịch bạn thích.', en: 'Listen and record 2 speculative sentences about a travel photo.' },
      ],
      voicePromptEn: 'Judging by her expression, she looks as though she must have trained hard for this moment.',
      voicePromptVi: 'Nhìn vào biểu cảm của cô ấy, trông như thể cô ấy chắc hẳn đã tập luyện rất chăm chỉ cho khoảnh khắc này.',
      nextDayTeaser: { vi: 'Ngày 4: Câu hỏi phụ 30 giây từ giám khảo sau khi bạn nói xong!', en: 'Day 4: Handling the examiner’s 30-second follow-up question!' },
    },
    {
      dayNumber: 4,
      slug: 'part2-followup-30sec-precision',
      title: { vi: 'Trả lời câu hỏi phụ 30 giây gọn gàng & sắc bén', en: 'Nailing the 30-Second Follow-Up Question' },
      subtitle: { vi: 'personally, preference, appeal, drawback, concisely', en: 'Respond to the partner-photo follow-up without rambling' },
      goal: {
        vi: 'Trả lời dứt khoát câu hỏi phụ của giám khảo trong 20–30 giây với lựa chọn rõ ràng và lý do thuyết phục.',
        en: 'Answer the examiner’s 30-second follow-up cleanly with a clear preference and reason.',
      },
      intro: {
        vi: 'Ngay sau lượt 1 phút của bạn (hoặc của bạn thi cùng), giám khảo sẽ hỏi một câu ngắn 20–30 giây như: "Which of these two places would you prefer?". Hãy trả lời thẳng vào lựa chọn + 1 lý do đắt giá!',
        en: 'Right after the 1-minute turn, the examiner asks a 30-second follow-up like "Which would you prefer?" State your pick clearly plus one strong reason.',
      },
      vocab: [
        { en: 'appeal to', ipa: '/əˈpiːl tuː/', vi: 'thu hút, hấp dẫn đối với ai', example: 'The mountain cabin appeals to me far more than a crowded resort.', exampleVi: 'Căn nhà gỗ trên núi hấp dẫn tôi hơn hẳn khu nghỉ dưỡng đông đúc.' },
        { en: 'drawback', ipa: '/ˈdrɔː.bæk/', vi: 'nhược điểm, mặt hạn chế', example: 'The only drawback of remote trails is the lack of phone signal.', exampleVi: 'Nhược điểm duy nhất của đường mòn hẻo lánh là mất sóng điện thoại.' },
      ],
      patterns: [
        {
          en: 'Personally, the [first option] [appeals to] me more because [reason], despite the minor [drawback] of [X].',
          vi: 'Cá nhân tôi thấy [lựa chọn thứ nhất] [hấp dẫn] hơn vì [lý do], bất chấp [nhược điểm] nhỏ là [X].',
        },
      ],
      pronunciation: [
        {
          sound: 'appeal /əˈpiːl/ · drawback /ˈdrɔː.bæk/',
          ipa: '/əˈpiːl · ˈdrɔː.bæk/',
          tip: { vi: 'Nhấn âm 2 PEEL trong "appeal" và âm 1 DRAW trong "drawback".', en: 'Stress PEEL in "appeal" and DRAW in "drawback".' },
          example: 'appeal to · drawback · personally',
        },
      ],
      audioLines: [
        'Personally, the quiet library appeals to me far more than the lively cafe.',
        'I get distracted by background chatter, whereas silence lets me finish deep reading twice as fast.',
        'Its only drawback is feeling slightly isolated, yet a quick coffee break solves that.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu trả lời mẫu và thu âm câu trả lời 25 giây của bạn.', en: 'Listen and record your own 25-second preference follow-up.' },
      ],
      voicePromptEn: 'Personally, the quiet library appeals to me more, despite the minor drawback of feeling isolated.',
      voicePromptVi: 'Cá nhân tôi thấy thư viện yên tĩnh hấp dẫn hơn, bất chấp nhược điểm nhỏ là hơi cô độc.',
      nextDayTeaser: { vi: 'Ngày 5: Thi thử trọn vẹn Part 1 + Part 2 theo đồng hồ thật!', en: 'Day 5: Full timed Part 1 + Part 2 simulation!' },
    },
    {
      dayNumber: 5,
      slug: 'full-part1-part2-mock-walkthrough',
      title: { vi: 'Mô phỏng trọn vẹn Part 1 & Part 2 (Đúng nhịp thi)', en: 'Full Part 1 & Part 2 Exam Simulation' },
      subtitle: { vi: '25s Part 1 + 60s Part 2 Compare & Speculate + 25s Follow-up', en: 'Rehearse the exact pacing of an official B2 test' },
      goal: {
        vi: 'Thực hành liền mạch cả phần phỏng vấn cá nhân và phần so sánh ảnh 1 phút đúng thời lượng chuẩn B2.',
        en: 'Chain Part 1 personal answers and Part 2 photo comparison at official exam pacing.',
      },
      intro: {
        vi: 'Hôm nay bạn chạy thử một lượt mô phỏng đầy đủ: trả lời câu hỏi Part 1, chuyển ngay sang so sánh 2 bức ảnh (làm việc nhóm vs. làm việc độc lập) trong 60 giây.',
        en: 'Today you run a complete simulation: a Part 1 answer followed by a 60-second Part 2 comparison of teamwork vs. solo work.',
      },
      vocab: [
        { en: 'pacing', ipa: '/ˈpeɪ.sɪŋ/', vi: 'nhịp độ, tốc độ phân bổ thời gian', example: 'Good pacing ensures you answer the photo question before the buzzer.', exampleVi: 'Phân bổ nhịp độ tốt giúp bạn kịp trả lời câu hỏi chính trước khi hết giờ.' },
      ],
      patterns: [
        {
          en: 'Both scenes [depict] [working]; [whereas] one shows [teamwork], the other shows [solo focus]—[judging by] their faces, both feel [engaged].',
          vi: 'Cả hai cảnh đều [khắc họa] [làm việc]; [trong khi] một bên là [làm nhóm], bên kia là [tập trung một mình]—[nhìn vào] nét mặt, cả hai đều rất [nhập tâm].',
        },
      ],
      pronunciation: [
        {
          sound: 'pacing /ˈpeɪ.sɪŋ/ · engaged /ɪnˈɡeɪdʒd/',
          ipa: '/ˈpeɪ.sɪŋ · ɪnˈɡeɪdʒd/',
          tip: { vi: 'Đọc rõ âm cuối /dʒd/ trong "engaged".', en: 'Release the /dʒd/ ending in "engaged".' },
          example: 'pacing · engaged · whereas',
        },
      ],
      audioLines: [
        'For Part 1: I gravitate toward morning workouts because they clear my head before work starts.',
        'Turning to the two photos, both depict professionals tackling a project, yet there is a stark contrast.',
        'One shows a lively brainstorm around a whiteboard, whereas the other shows an engineer coding alone.',
        'Judging by their posture, both look deeply engaged, though the solo worker probably enjoys fewer interruptions.',
      ],
      missionSteps: [
        { vi: 'Nghe bản mô phỏng và tự bấm giờ 60 giây cho phần so sánh 2 bức ảnh.', en: 'Listen and time yourself for a full 60-second Part 2 comparison.' },
      ],
      voicePromptEn: 'There is a stark contrast between the lively brainstorm and solo coding, yet both workers look engaged.',
      voicePromptVi: 'Có sự tương phản rõ giữa buổi thảo luận sôi nổi và việc lập trình một mình, nhưng cả hai đều trông rất nhập tâm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ thi Nói Part 1 & Part 2!', en: 'Day 6: Speed Drill for Part 1 & Part 2 exam reflexes!' },
    },
    {
      dayNumber: 6,
      slug: 'week283-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thi thử Part 1 & Part 2', en: 'Speed Drill: Part 1 & Part 2 Exam Reflexes' },
      subtitle: { vi: 'Bật câu so sánh, suy đoán và sở thích cá nhân trong 5–6 giây', en: 'Produce instant comparisons and speculations in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với cấu trúc whereas, judging by, appeal to để không bị khựng khi vào phòng thi.',
        en: 'Trigger B2 comparison and speculation structures automatically under exam pressure.',
      },
      intro: {
        vi: 'Vào bài Speed Drill! Hãy trả lời như đang ngồi trước giám khảo thực thụ—rõ ý, có từ nối, không ngập ngừng.',
        en: 'Time for Speed Drill! Answer as if sitting across from a real B2 examiner—crisp, linked, and confident.',
      },
      vocab: [
        { en: 'on the spot', ipa: '/ɑːn ðə spɑːt/', vi: 'ngay tại chỗ', example: 'Practicing drills makes exam questions feel effortless on the spot.', exampleVi: 'Luyện phản xạ giúp câu hỏi thi trở nên nhẹ nhàng ngay tại phòng thi.' },
      ],
      patterns: [
        {
          en: 'Photo A shows [X], [whereas] Photo B shows [Y]; [judging by] that, [speculation].',
          vi: 'Ảnh A cho thấy [X], [trong khi] Ảnh B cho thấy [Y]; [nhìn vào] đó, [suy đoán].',
        },
      ],
      pronunciation: [
        {
          sound: 'whereas · judging by · appeal to',
          ipa: '/werˈæz · ˈdʒʌdʒ.ɪŋ baɪ · əˈpiːl tuː/',
          tip: { vi: 'Nhấn mạnh các từ nối đối chiếu để giám khảo dễ theo dõi.', en: 'Stress contrast markers so the examiner tracks your structure.' },
          example: 'whereas · judging by · appeal to',
        },
      ],
      audioLines: [
        'How do you avoid describing photos one by one? Compare them side by side with "whereas"!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Whereas the first scene feels chaotic, the second radiates calm focus.',
      voicePromptVi: 'Trong khi khung cảnh đầu có vẻ hỗn loạn, khung cảnh thứ hai lại toát lên sự tập trung bình tĩnh.',
      nextDayTeaser: { vi: 'Ngày 7: Thi thử trực tiếp Part 1 & Part 2 cùng Giám khảo!', en: 'Day 7: Live Mock Part 1 & Part 2 with an Examiner!' },
      speedDrill: [
        {
          id: 'w283-sd1',
          questionEn: 'Part 1: What do you enjoy doing to unwind after a busy week?',
          questionVi: 'Part 1: Bạn thích làm gì để thư giãn sau một tuần bận rộn?',
          responseSeconds: 6,
          modelAnswerEn: 'I gravitate toward long evening walks because they help me unwind and clear my mind.',
          hintVi: 'Dùng "gravitate toward" + "because".',
        },
        {
          id: 'w283-sd2',
          questionEn: 'Part 2: Contrast a crowded street market with a quiet supermarket in one sentence.',
          questionVi: 'Part 2: Đối chiếu chợ đường phố đông đúc với siêu thị yên tĩnh trong một câu.',
          responseSeconds: 6,
          modelAnswerEn: 'There is a stark contrast: the market feels lively and chaotic, whereas the supermarket is orderly.',
          hintVi: 'Dùng "stark contrast" và "whereas".',
        },
        {
          id: 'w283-sd3',
          questionEn: 'Speculate about a hiker smiling at the top of a snowy mountain.',
          questionVi: 'Suy đoán về một người leo núi đang mỉm cười trên đỉnh núi tuyết.',
          responseSeconds: 6,
          modelAnswerEn: 'Judging by her huge smile, she must have climbed for hours and feels proud.',
          hintVi: 'Dùng "Judging by" và "must have".',
        },
        {
          id: 'w283-sd4',
          questionEn: 'Follow-up: Which appeals to you more—city breaks or beach holidays?',
          questionVi: 'Câu hỏi phụ: Bạn thấy cái nào hấp dẫn hơn—du lịch thành phố hay nghỉ biển?',
          responseSeconds: 6,
          modelAnswerEn: 'Beach holidays appeal to me more because I can truly unplug, despite the heat.',
          hintVi: 'Dùng "appeal to" và "despite".',
        },
        {
          id: 'w283-sd5',
          questionEn: 'Use "as though" to describe someone staring at a blank laptop screen.',
          questionVi: 'Dùng "as though" để mô tả ai đó đang nhìn chằm chằm vào màn hình máy tính trống trơn.',
          responseSeconds: 5,
          modelAnswerEn: 'He looks as though he has run out of ideas right before a deadline.',
          hintVi: 'Dùng "looks as though...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week283-roleplay',
      title: { vi: 'Nhập vai: Thi thử Nói B2 (Part 1 & Part 2)', en: 'Role-Play: Live B2 Speaking Mock (Part 1 & 2)' },
      subtitle: { vi: 'Thi thử 8 lượt cùng Giám khảo David', en: '8-turn mock exam with Examiner David' },
      goal: {
        vi: 'Hoàn thành trọn vẹn phần thi thử Part 1 (phỏng vấn cá nhân) và Part 2 (so sánh ảnh & câu hỏi phụ) với Giám khảo.',
        en: 'Complete a realistic Part 1 interview and Part 2 photo comparison with an examiner.',
      },
      intro: {
        vi: 'Chào mừng đến phòng thi thử B2! Giám khảo David sẽ hỏi bạn 2 câu Part 1, sau đó đưa ra bộ 2 bức ảnh (Nấu ăn tại nhà cùng gia đình vs. Ăn tối tại nhà hàng sang trọng) cho phần Part 2. Chúc bạn thi tốt!',
        en: 'Welcome to the B2 mock exam room! Examiner David will ask two Part 1 questions, then guide you through Part 2 comparing home cooking vs. dining out.',
      },
      vocab: [
        { en: 'candidate', ipa: '/ˈkæn.dɪ.dət/', vi: 'thí sinh dự thi', example: 'The candidate spoke fluently and maintained natural pacing.', exampleVi: 'Thí sinh nói trôi chảy và giữ nhịp độ tự nhiên.' },
      ],
      patterns: [
        {
          en: 'Both photographs [depict] [sharing a meal]; [however], there is a [stark contrast] in [atmosphere].',
          vi: 'Cả hai bức ảnh đều [khắc họa] [việc dùng bữa]; [tuy nhiên], có [sự tương phản rõ] về [bầu không khí].',
        },
      ],
      pronunciation: [
        {
          sound: 'candidate · examiner · atmosphere',
          ipa: '/ˈkæn.dɪ.dət · ɪɡˈzæm.ə.nɚ · ˈæt.mə.sfɪr/',
          tip: { vi: 'Giữ âm cuối rõ ràng nhưng không lên giọng quá cao ở cuối câu khẳng định.', en: 'Keep endings crisp with natural falling intonation on statements.' },
          example: 'candidate · examiner · atmosphere',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good afternoon! For Part 1, tell me—how do you usually unwind on weekends?' },
        { speaker: 'B', text: 'I gravitate toward cooking for friends, because it lets me unplug while still being social.' },
        { speaker: 'A', text: 'Great. Now for Part 2, compare these two photos of people sharing meals and say why they chose each setting.' },
        { speaker: 'B', text: 'Both depict people enjoying food, whereas the home kitchen feels cozy and the restaurant feels celebratory.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt thi thử Part 1 & 2 cùng Giám khảo David và tự chấm điểm.', en: 'Complete the 8-turn Part 1 & 2 mock exam with David and self-rate.' },
      ],
      voicePromptEn: 'Both photos depict people sharing a meal, whereas the home kitchen feels warm and the restaurant feels formal.',
      voicePromptVi: 'Cả hai ảnh đều khắc họa mọi người dùng bữa cùng nhau, trong khi bếp nhà ấm cúng còn nhà hàng lại trang trọng.',
      nextDayTeaser: { vi: 'Tuần 284: Thi thử Nói B2 Part 3 & 4 – Thảo luận & Đạt đồng thuận!', en: 'Week 284: Mock B2 Speaking Exam: Collaborative Task!' },
      rolePlay: {
        scenario: { vi: 'Phòng thi thử Nói B2 (Part 1 & Part 2) cùng Giám khảo David.', en: 'Live B2 Speaking Mock Exam (Part 1 & 2) with Examiner David.' },
        partnerName: 'David',
        learnerRole: 'Thí sinh thi Nói B2 (B2 Candidate)',
        lines: [
          { speaker: 'partner', en: 'Good morning! Welcome to your B2 speaking mock. First, where do you usually gravitate toward spending your free time?', vi: 'Chào buổi sáng! Chào mừng đến buổi thi thử B2. Trước tiên, bạn thường thích dành thời gian rảnh ở đâu?' },
          { speaker: 'learner', en: 'Good morning! I gravitate toward quiet parks or cozy cafes because they help me unwind after a hectic week.', vi: 'Chào buổi sáng! Tôi hay tìm đến công viên yên tĩnh hoặc quán cà phê ấm cúng vì chúng giúp tôi thư giãn sau tuần bận rộn.', hint: { vi: 'Dùng "gravitate toward" và "unwind".', en: 'Use "gravitate toward" and "unwind".' } },
          { speaker: 'partner', en: 'Nice. Do you prefer learning new skills online or in a physical classroom?', vi: 'Hay đấy. Bạn thích học kỹ năng mới trực tuyến hay tại lớp học trực tiếp hơn?' },
          { speaker: 'learner', en: 'Personally, online courses appeal to me more for flexibility, despite the minor drawback of fewer face-to-face chats.', vi: 'Cá nhân tôi thấy khóa học trực tuyến hấp dẫn hơn nhờ tính linh hoạt, bất chấp nhược điểm nhỏ là ít trò chuyện trực tiếp.', hint: { vi: 'Dùng "appeal to" và "drawback".', en: 'Use "appeal to" and "drawback".' } },
          { speaker: 'partner', en: 'Thank you. Now Part 2: here are two photos—a family cooking together at home, and friends dining at a formal restaurant. Compare them and say why they chose each.', vi: 'Cảm ơn bạn. Giờ sang Part 2: có hai ảnh—gia đình nấu ăn tại nhà và nhóm bạn ăn tại nhà hàng sang trọng. Hãy so sánh và nêu lý do họ chọn bối cảnh đó.' },
          { speaker: 'learner', en: 'Both photos depict people bonding over food, yet there is a stark contrast: the kitchen feels casual, whereas the restaurant looks formal.', vi: 'Cả hai ảnh đều khắc họa mọi người gắn kết bên bữa ăn, nhưng có sự tương phản rõ: căn bếp rất thoải mái, trong khi nhà hàng trông trang trọng.', hint: { vi: 'Dùng "depict", "stark contrast", "whereas".', en: 'Use "depict", "stark contrast", and "whereas".' } },
          { speaker: 'partner', en: 'Good comparison. How do you think the people in the restaurant photo might be feeling?', vi: 'So sánh tốt lắm. Bạn nghĩ những người trong ảnh nhà hàng đang cảm thấy thế nào?' },
          { speaker: 'learner', en: 'Judging by their dressed-up outfits, they look as though they must have gathered to celebrate a special milestone.', vi: 'Nhìn vào trang phục chỉn chu, trông như thể họ chắc hẳn đã tụ họp để ăn mừng một cột mốc đặc biệt.', hint: { vi: 'Dùng "Judging by", "as though", "must have".', en: 'Use "Judging by", "as though", and "must have".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w283-c1', label: { vi: 'Mở rộng câu trả lời Part 1 tự nhiên', en: 'Extended Part 1 fluency' }, description: { vi: 'Trả lời có lý do, ví dụ và dùng "gravitate toward", "appeal to", "drawback".', en: 'Expanded personal answers smoothly with B2 lexis.' }, maxPoints: 5 },
        { id: 'w283-c2', label: { vi: 'So sánh & suy đoán Part 2 chính xác', en: 'Part 2 comparison & speculation' }, description: { vi: 'Dùng song song "whereas", "stark contrast" và suy đoán "Judging by", "must have".', en: 'Compared side by side and speculated naturally.' }, maxPoints: 5 },
        { id: 'w283-c3', label: { vi: 'Nhịp độ 60s & phát âm B2 chuẩn', en: 'Exam pacing & pronunciation' }, description: { vi: 'Kiểm soát thời gian tốt, phát âm rõ "examiner", "atmosphere", "depict".', en: 'Balanced pacing and clear pronunciation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_284 = buildWeekLessons({
  weekNumber: 284,
  level: 'Level B1→B2',
  weekTitleVi: 'Thi thử Nói B2: Thảo luận & Đạt đồng thuận',
  weekTitleEn: 'Mock B2 Speaking Exam: Collaborative Task',
  days: [
    {
      dayNumber: 1,
      slug: 'b2-part3-collaborative-task-turn-taking',
      title: { vi: 'Part 3 Thi Nói B2: Khởi động thảo luận & Mời bạn thi', en: 'B2 Speaking Part 3: Initiating & Inviting Your Partner' },
      subtitle: { vi: 'collaborative, weigh in, bounce ideas, kick things off, turn-taking', en: 'Show interactive communication rather than solo speeches' },
      goal: {
        vi: 'Mở đầu bài thảo luận đôi (Part 3) tự nhiên và mời bạn thi cùng đóng góp ý kiến thay vì độc thoại.',
        en: 'Initiate a B2 collaborative task smoothly and invite your partner into the discussion.',
      },
      intro: {
        vi: 'Ở Part 3 (Collaborative Task), giám khảo đưa một sơ đồ tư duy gồm 5 gợi ý và yêu cầu hai thí sinh thảo luận rồi chọn 2 phương án tốt nhất. Điểm cao nằm ở sự tương tác (interaction)—hãy nhớ mời bạn thi cùng nói!',
        en: 'In Part 3, you and a partner discuss a 5-option mind map and reach a decision. Top marks go to genuine interaction—never hog the floor!',
      },
      vocab: [
        { en: 'collaborative', ipa: '/kəˈlæb.ə.reɪ.t̬ɪv/', vi: 'mang tính hợp tác, cùng thảo luận', example: 'Part 3 rewards collaborative listening, not solo monologues.', exampleVi: 'Phần 3 chấm điểm cao cho sự lắng nghe hợp tác, không phải độc thoại một mình.' },
        { en: 'weigh in on', ipa: '/weɪ ɪn ɑːn/', vi: 'đóng góp ý kiến vào', example: 'Would you like to weigh in on the budget option first?', exampleVi: 'Bạn có muốn góp ý về phương án ngân sách trước không?' },
        { en: 'kick things off', ipa: '/kɪk θɪŋz ɔːf/', vi: 'bắt đầu, khai mào cuộc thảo luận', example: 'Shall I kick things off with the community garden idea?', exampleVi: 'Để mình bắt đầu trước với ý tưởng vườn cộng đồng nhé?' },
        { en: 'hog the floor', ipa: '/hɑːɡ ðə flɔːr/', vi: 'chiếm trọn lượt nói, không để người khác nói', example: 'Good partners never hog the floor during a 2-minute discussion.', exampleVi: 'Bạn thi giỏi không bao giờ độc chiếm lượt nói trong cuộc thảo luận 2 phút.' },
      ],
      patterns: [
        {
          en: 'Shall I [kick things off]? Looking at [Option A], I think [reason]—how do you [weigh in on] that?',
          vi: 'Để mình [bắt đầu] nhé? Nhìn vào [Phương án A], mình thấy [lý do]—bạn [góp ý] thế nào về điều đó?',
        },
      ],
      pronunciation: [
        {
          sound: 'collaborative /kəˈlæb.ə.reɪ.t̬ɪv/',
          ipa: '/kəˈlæb.ə.reɪ.t̬ɪv/',
          tip: { vi: 'Nhấn âm 2 LAB: kuh-LAB-uh-ray-tiv.', en: 'Stress LAB: kuh-LAB-uh-ray-tiv.' },
          example: 'collaborative · weigh in · kick things off',
        },
      ],
      audioLines: [
        'In Part 3, you are graded on how well you build a two-way conversation.',
        'Start by proposing one option briefly in fifteen seconds, then hand the turn over.',
        'Simple prompts like "Would you agree?" or "How do you weigh in on that?" keep the dialogue alive.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một lượt mở đầu 15 giây có kèm câu mời bạn thi.', en: 'Listen and record a 15-second Part 3 opener ending with an invitation.' },
      ],
      voicePromptEn: 'Shall I kick things off? I think the mentorship program helps most—how do you weigh in on that?',
      voicePromptVi: 'Để mình bắt đầu nhé? Mình nghĩ chương trình cố vấn giúp ích nhiều nhất—bạn nghĩ sao về ý đó?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bài thảo luận mẫu Part 3 – Xây dựng ý & Đạt đồng thuận!', en: 'Day 2: Listening to a model Part 3 – Building ideas & reaching agreement!' },
    },
    {
      dayNumber: 2,
      slug: 'part3-building-reaching-consensus-model',
      title: { vi: 'Part 3: Phát triển ý của bạn thi & Chốt đồng thuận', en: 'Part 3: Building on Ideas & Reaching Consensus' },
      subtitle: { vi: 'build on that, narrow down, settle on, compromise, feasible', en: 'Negotiate two winners out of five options in 3 minutes' },
      goal: {
        vi: 'Nghe hiểu cách hai thí sinh nối tiếp ý của nhau (build on) và thu hẹp 5 lựa chọn xuống còn 2 lựa chọn tối ưu.',
        en: 'Understand how candidates build on each other’s points and narrow five options down to two.',
      },
      intro: {
        vi: 'Thảo luận Part 3 không phải cuộc thi tranh cãi ai đúng ai sai—mà là cùng nhau sàng lọc (narrow down) phương án khả thi (feasible) nhất. Hôm nay bạn nghe một màn phối hợp ăn ý.',
        en: 'Part 3 is not a debate to win—it is a teamwork task to narrow down the most feasible options. Hear how two partners cooperate smoothly.',
      },
      vocab: [
        { en: 'narrow down', ipa: '/ˈner.oʊ daʊn/', vi: 'thu hẹp lại (danh sách lựa chọn)', example: 'Let’s narrow down these five ideas to the two most impactful ones.', exampleVi: 'Hãy thu hẹp năm ý tưởng này xuống còn hai ý tác động mạnh nhất.' },
        { en: 'feasible', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi, làm được trong thực tế', example: 'Building a new stadium is exciting, yet scarcely feasible on our budget.', exampleVi: 'Xây sân vận động mới thì hào hứng đấy, nhưng khó khả thi với ngân sách hiện tại.' },
        { en: 'settle on', ipa: '/ˈset̬.əl ɑːn/', vi: 'chốt chọn (sau khi cân nhắc)', example: 'After weighing costs, we settled on two workshops.', exampleVi: 'Sau khi cân nhắc chi phí, chúng tôi đã chốt chọn hai buổi workshop.' },
      ],
      patterns: [
        {
          en: 'To [build on] your point, Option B is far more [feasible]; shall we [narrow it down] and [settle on] A and B?',
          vi: 'Để [phát triển thêm] ý của bạn, Phương án B [khả thi] hơn nhiều; mình [thu hẹp lại] và [chốt] A với B nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/ · compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈfiː.zə.bəl · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Nhấn âm 1 FEE trong "feasible": FEE-zuh-bul.', en: 'Stress FEE in "feasible": FEE-zuh-bul.' },
          example: 'narrow down · feasible · settle on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Partner A', text: 'So we need to pick two ways for our town to attract young professionals. Free Wi-Fi parks seem feasible.' },
        { speaker: 'B', speakerLabel: 'Partner B', text: 'To build on that, affordable co-working hubs would pair well with fast Wi-Fi.' },
        { speaker: 'A', speakerLabel: 'Partner A', text: 'True—whereas building a brand-new metro line isn’t realistic in the short term. Should we rule that out?' },
        { speaker: 'B', speakerLabel: 'Partner B', text: 'Definitely. Let’s narrow it down and settle on co-working hubs plus weekend networking events.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc thảo luận Part 3 mẫu và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen to the Part 3 model and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'To build on your point, co-working hubs are far more feasible, so let us settle on that option.',
      voicePromptVi: 'Để tiếp nối ý của bạn, không gian làm việc chung khả thi hơn nhiều, nên hãy chốt phương án đó nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Bất đồng lịch sự & Thương lượng khi hai bên khác ý!', en: 'Day 3: Polite disagreement & negotiating a compromise!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc thảo luận giữa Partner A và Partner B rồi chọn đáp án đúng.', en: 'Listen to the discussion between Partner A and Partner B and choose the correct answer.' },
        items: [
          {
            id: 'w284d2-q1',
            question: { vi: 'Partner B đã phát triển thêm ý kiến của Partner A như thế nào?', en: 'How does Partner B build on Partner A’s point?' },
            options: ['By rejecting free Wi-Fi', 'By suggesting affordable co-working hubs to pair with Wi-Fi', 'By changing the topic to schools'],
            correctIndex: 1,
            explanation: { vi: 'Partner B đề xuất không gian làm việc chung giá hợp lý kết hợp với Wi-Fi.', en: 'Partner B suggests pairing affordable co-working hubs with fast Wi-Fi.' },
          },
          {
            id: 'w284d2-q2',
            question: { vi: 'Vì sao hai bạn loại phương án xây tuyến metro mới?', en: 'Why do they rule out building a new metro line?' },
            options: ['It is not realistic in the short term', 'Young professionals dislike trains', 'It is too fast to build'],
            correctIndex: 0,
            explanation: { vi: 'Partner A nói việc xây tuyến metro mới không thực tế trong ngắn hạn.', en: 'Partner A notes it is not realistic in the short term.' },
          },
          {
            id: 'w284d2-q3',
            question: { vi: 'Cuối cùng hai bạn chốt (settle on) 2 phương án nào?', en: 'Which two options do they finally settle on?' },
            options: ['Metro line and free rent', 'Co-working hubs and weekend networking events', 'Parks and a new stadium'],
            correctIndex: 1,
            explanation: { vi: 'Họ chốt không gian làm việc chung và sự kiện kết nối cuối tuần.', en: 'They settle on co-working hubs plus weekend networking events.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'polite-disagreement-negotiation-part3',
      title: { vi: 'Bất đồng lịch sự & Thương lượng trong thảo luận đôi', en: 'Polite Disagreement & Reaching a Compromise' },
      subtitle: { vi: 'see where you’re coming from, on the flip side, meet halfway', en: 'Disagree constructively without breaking rapport' },
      goal: {
        vi: 'Thể hiện sự bất đồng khéo léo bằng cách công nhận ý bạn thi trước rồi mới đưa góc nhìn đối lập.',
        en: 'Disagree constructively by validating your partner’s view before offering a counter-angle.',
      },
      intro: {
        vi: 'Nếu bạn và bạn thi đồng ý 100% mọi thứ, cuộc thảo luận sẽ nhạt và ngắn. Bất đồng nhẹ nhàng với "I see where you’re coming from, yet..." giúp bài thi Part 3 sâu sắc hơn hẳn!',
        en: 'Agreeing on everything makes a discussion flat. Tactful disagreement with "I see where you’re coming from, yet..." adds genuine B2 depth!',
      },
      vocab: [
        { en: 'see where someone is coming from', ipa: '/siː wer ˈsʌm.wʌn ɪz ˈkʌm.ɪŋ frʌm/', vi: 'hiểu góc nhìn / lý do của ai đó', example: 'I see where you are coming from, though cost remains an issue.', exampleVi: 'Tôi hiểu góc nhìn của bạn, nhưng chi phí vẫn là một vấn đề.' },
        { en: 'on the flip side', ipa: '/ɑːn ðə flɪp saɪd/', vi: 'ở mặt ngược lại', example: 'On the flip side, free events sometimes attract low commitment.', exampleVi: 'Ở mặt ngược lại, sự kiện miễn phí đôi khi khiến người tham gia ít cam kết.' },
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'nhượng bộ đôi bên để gặp nhau ở điểm chung', example: 'Why don’t we meet halfway and run a smaller pilot?', exampleVi: 'Sao chúng ta không nhượng bộ một nửa và chạy thử nghiệm quy mô nhỏ hơn?' },
      ],
      patterns: [
        {
          en: 'I [see where you’re coming from]; [on the flip side], [concern]—could we [meet halfway] by [compromise]?',
          vi: 'Mình [hiểu góc nhìn của bạn]; [ở mặt ngược lại], [lo ngại]—mình [nhượng bộ một nửa] bằng cách [giải pháp chung] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/ · halfway /ˌhæfˈweɪ/',
          ipa: '/ˈkɑːm.prə.maɪz · ˌhæfˈweɪ/',
          tip: { vi: 'Âm "l" trong "halfway" câm hoàn toàn: haf-WAY.', en: 'The "l" in "halfway" is silent: haf-WAY.' },
          example: 'compromise · on the flip side · meet halfway',
        },
      ],
      audioLines: [
        'I see where you are coming from about hosting weekly workshops.',
        'On the flip side, volunteers might burn out if we schedule them every single Saturday.',
        'Perhaps we could meet halfway and run them twice a month instead.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu thương lượng và thu âm một câu bất đồng lịch sự + đề xuất nhượng bộ.', en: 'Listen and record a polite disagreement plus compromise.' },
      ],
      voicePromptEn: 'I see where you are coming from; on the flip side, could we meet halfway with biweekly sessions?',
      voicePromptVi: 'Mình hiểu góc nhìn của bạn; ở mặt ngược lại, mình thỏa hiệp tổ chức hai tuần một lần được không?',
      nextDayTeaser: { vi: 'Ngày 4: Part 4 Thi Nói B2 – Trả lời câu hỏi thảo luận mở rộng!', en: 'Day 4: Part 4 – Extended abstract discussion with the examiner!' },
    },
    {
      dayNumber: 4,
      slug: 'part4-abstract-discussion-depth',
      title: { vi: 'Part 4 Thi Nói B2: Thảo luận vấn đề trừu tượng', en: 'B2 Speaking Part 4: Abstract Follow-Up Discussion' },
      subtitle: { vi: 'shift from concrete to abstract, societal, long-term', en: 'Handle deeper "Why?" and "What if?" questions after Part 3' },
      goal: {
        vi: 'Chuyển mượt từ bài chọn phương án (Part 3) sang trả lời các câu hỏi mở rộng mang tính xã hội ở Part 4.',
        en: 'Transition from Part 3 practical choices to Part 4 abstract societal questions.',
      },
      intro: {
        vi: 'Part 4 nối tiếp chủ đề của Part 3 nhưng ở tầm rộng hơn (ví dụ: "Liệu chính quyền hay cá nhân chịu trách nhiệm chính cho môi trường đô thị?"). Đây là cơ hội thể hiện tư duy B2 chín chắn.',
        en: 'Part 4 extends Part 3 into broader territory—such as who bears responsibility for urban sustainability. It is your moment to show mature B2 reasoning.',
      },
      vocab: [
        { en: 'bear responsibility', ipa: '/ber rɪˌspɑːn.səˈbɪl.ə.t̬i/', vi: 'chịu trách nhiệm', example: 'Both local councils and residents bear responsibility for clean streets.', exampleVi: 'Cả chính quyền địa phương lẫn cư dân đều chịu trách nhiệm giữ đường phố sạch đẹp.' },
        { en: 'incentivize', ipa: '/ɪnˈsen.tɪ.vaɪz/', vi: 'khuyến khích (bằng động lực / chính sách)', example: 'Tax breaks can incentivize small firms to adopt green packaging.', exampleVi: 'Ưu đãi thuế có thể khuyến khích doanh nghiệp nhỏ dùng bao bì xanh.' },
      ],
      patterns: [
        {
          en: 'At a broader level, both sides [bear responsibility]: governments can [incentivize] change, while citizens [build daily habits].',
          vi: 'Ở tầm rộng hơn, cả hai bên đều [chịu trách nhiệm]: chính phủ có thể [khuyến khích] thay đổi, còn người dân [xây dựng thói quen hằng ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'incentivize /ɪnˈsen.tɪ.vaɪz/ · responsibility /rɪˌspɑːn.səˈbɪl.ə.t̬i/',
          ipa: '/ɪnˈsen.tɪ.vaɪz · rɪˌspɑːn.səˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 SEN trong "incentivize": in-SEN-ti-vize.', en: 'Stress SEN in "incentivize": in-SEN-ti-vize.' },
          example: 'bear responsibility · incentivize',
        },
      ],
      audioLines: [
        'In Part 4, avoid giving tiny personal answers—think at the community or policy level.',
        'For example, both city planners and citizens bear responsibility for reducing traffic.',
        'Councils can incentivize public transit with lower fares, while commuters shift daily routines.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một câu trả lời Part 4 dùng "bear responsibility" và "incentivize".', en: 'Listen and record a Part 4 answer using "bear responsibility" and "incentivize".' },
      ],
      voicePromptEn: 'Both councils and citizens bear responsibility: policy can incentivize green transit while habits shift.',
      voicePromptVi: 'Cả chính quyền và người dân đều chịu trách nhiệm: chính sách khuyến khích giao thông xanh còn thói quen thì dịch chuyển.',
      nextDayTeaser: { vi: 'Ngày 5: Chuỗi thảo luận & đồng thuận Part 3–4 hoàn chỉnh!', en: 'Day 5: Complete Part 3–4 collaborative & abstract sequence!' },
    },
    {
      dayNumber: 5,
      slug: 'full-part3-part4-synthesis',
      title: { vi: 'Tổng hợp trọn vẹn Part 3 & Part 4 Thi Nói B2', en: 'Full Part 3 & Part 4 Collaborative Flow' },
      subtitle: { vi: 'Initiate → Build/Compromise → Settle on 2 → Part 4 Depth', en: 'Master the complete interactive half of the B2 exam' },
      goal: {
        vi: 'Kết nối trôi chảy các bước thảo luận nhóm: khởi xướng, thương lượng, chốt 2 lựa chọn và mở rộng Part 4.',
        en: 'Chain initiation, compromise, narrowing down, and Part 4 abstract reasoning smoothly.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện ghép toàn bộ kỹ năng tuần 284 thành một chu trình hoàn chỉnh để sẵn sàng bước vào buổi thi thử 8 lượt ở Ngày 7.',
        en: 'Today you combine every Week 284 move into one seamless sequence ahead of Day 7’s full mock.',
      },
      vocab: [
        { en: 'consensus-driven', ipa: '/kənˈsen.səs ˈdrɪv.ən/', vi: 'hướng tới sự đồng thuận chung', example: 'A consensus-driven partner listens before proposing a compromise.', exampleVi: 'Một bạn thi hướng tới đồng thuận luôn lắng nghe trước khi đề xuất thỏa hiệp.' },
      ],
      patterns: [
        {
          en: 'After [weighing] all five options, we [met halfway] and [settled on] two [feasible] priorities.',
          vi: 'Sau khi [cân nhắc] cả năm phương án, chúng tôi đã [nhượng bộ đôi bên] và [chốt] hai ưu tiên [khả thi].',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus-driven · feasible · compromise',
          ipa: '/kənˈsen.səs ˈdrɪv.ən · ˈfiː.zə.bəl · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Giữ nhịp nói hợp tác, ấm áp và rõ chữ.', en: 'Keep a collaborative, steady, and articulate pace.' },
          example: 'consensus-driven · feasible · compromise',
        },
      ],
      audioLines: [
        'Shall I kick things off? Option one looks feasible, though I would love to hear how you weigh in.',
        'I see where you are coming from; on the flip side, let us meet halfway on the budget.',
        'So we have narrowed it down and settled on mentorship and practical workshops.',
        'Looking broader in Part 4, companies and schools both bear responsibility for career readiness.',
      ],
      missionSteps: [
        { vi: 'Nghe và thu âm lại 4 câu chuyển giai đoạn chuẩn bị cho bài thi thử Part 3–4.', en: 'Listen and record the 4-stage Part 3–4 transition sequence.' },
      ],
      voicePromptEn: 'We narrowed down the options, met halfway on budget, and settled on two feasible priorities.',
      voicePromptVi: 'Chúng tôi đã thu hẹp lựa chọn, thỏa hiệp về ngân sách và chốt hai ưu tiên khả thi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tương tác Part 3 & 4!', en: 'Day 6: Speed Drill on Part 3 & 4 interactive moves!' },
    },
    {
      dayNumber: 6,
      slug: 'week284-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thảo luận đôi & Đạt đồng thuận', en: 'Speed Drill: Collaborative Task Moves' },
      subtitle: { vi: 'Mời bạn thi, bất đồng khéo và chốt đồng thuận trong 5–6 giây', en: 'Invite, negotiate, and agree within 5–6 seconds' },
      goal: {
        vi: 'Phản xạ tức thì các câu chuyển lượt, thỏa hiệp và trả lời câu hỏi trừu tượng Part 4.',
        en: 'Deliver instant turn-taking, compromise, and Part 4 policy answers.',
      },
      intro: {
        vi: 'Luyện phản xạ cho phần thi tương tác! Nghe tình huống từ bạn thi hoặc giám khảo và bật câu đáp ngay.',
        en: 'Train your interactive reflexes! Hear each partner or examiner cue and respond immediately.',
      },
      vocab: [
        { en: 'give-and-take', ipa: '/ˌɡɪv.ənˈteɪk/', vi: 'sự cho và nhận, nhượng bộ qua lại', example: 'Healthy teamwork depends on fair give-and-take.', exampleVi: 'Làm việc nhóm lành mạnh dựa trên sự nhượng bộ qua lại công bằng.' },
      ],
      patterns: [
        {
          en: 'Through fair [give-and-take], we can [narrow down] and [settle on] [best two].',
          vi: 'Qua sự [nhượng bộ qua lại] công bằng, ta có thể [thu hẹp] và [chốt] [hai phương án tốt nhất].',
        },
      ],
      pronunciation: [
        {
          sound: 'give-and-take · feasible · incentivize',
          ipa: '/ˌɡɪv.ənˈteɪk · ˈfiː.zə.bəl · ɪnˈsen.tɪ.vaɪz/',
          tip: { vi: 'Nối mượt "give-and-take" thành /ˌɡɪv.ənˈteɪk/.', en: 'Link "give-and-take" smoothly.' },
          example: 'give-and-take · feasible · incentivize',
        },
      ],
      audioLines: [
        'What keeps Part 3 alive? Fair give-and-take—speak for 15 seconds, then invite your partner!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Fair give-and-take helps us narrow down five ideas and settle on two feasible winners.',
      voicePromptVi: 'Sự nhượng bộ qua lại công bằng giúp ta thu hẹp năm ý tưởng và chốt hai phương án khả thi nhất.',
      nextDayTeaser: { vi: 'Ngày 7: Thi thử trực tiếp Part 3 & Part 4 cùng bạn thi và Giám khảo!', en: 'Day 7: Live Mock Part 3 & 4 Collaborative Exam!' },
      speedDrill: [
        {
          id: 'w284-sd1',
          questionEn: 'Open a Part 3 discussion politely and invite your partner to share first.',
          questionVi: 'Mở đầu thảo luận Part 3 lịch sự và mời bạn thi chia sẻ trước.',
          responseSeconds: 5,
          modelAnswerEn: 'Shall we kick things off? Would you like to weigh in on the first option?',
          hintVi: 'Dùng "kick things off" và "weigh in on".',
        },
        {
          id: 'w284-sd2',
          questionEn: 'Your partner suggests an expensive idea. Disagree politely.',
          questionVi: 'Bạn thi đề xuất một ý tưởng quá đắt đỏ. Hãy bất đồng một cách lịch sự.',
          responseSeconds: 6,
          modelAnswerEn: 'I see where you are coming from; on the flip side, it might not be feasible on our budget.',
          hintVi: 'Dùng "see where you’re coming from" và "feasible".',
        },
        {
          id: 'w284-sd3',
          questionEn: 'Propose a compromise when you and your partner prefer different options.',
          questionVi: 'Đề xuất thỏa hiệp khi bạn và bạn thi thích hai phương án khác nhau.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us meet halfway and combine your workshop idea with my online resource hub.',
          hintVi: 'Dùng "meet halfway".',
        },
        {
          id: 'w284-sd4',
          questionEn: 'Wrap up Part 3 by confirming the two final choices.',
          questionVi: 'Chốt Part 3 bằng cách xác nhận hai lựa chọn cuối cùng.',
          responseSeconds: 5,
          modelAnswerEn: 'So we have narrowed it down and settled on free mentoring and flexible hours.',
          hintVi: 'Dùng "narrowed it down" và "settled on".',
        },
        {
          id: 'w284-sd5',
          questionEn: 'Part 4: Who should pay for community sports facilities?',
          questionVi: 'Part 4: Ai nên chi trả cho cơ sở thể thao cộng đồng?',
          responseSeconds: 6,
          modelAnswerEn: 'Both local councils and private sponsors bear responsibility to incentivize healthier lifestyles.',
          hintVi: 'Dùng "bear responsibility" và "incentivize".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week284-roleplay',
      title: { vi: 'Nhập vai: Thi thử Part 3 & Part 4 (Thảo luận & Đồng thuận)', en: 'Role-Play: Mock B2 Part 3 & 4 Collaborative Exam' },
      subtitle: { vi: 'Thảo luận 8 lượt cùng bạn thi Sophie', en: '8-turn collaborative task with partner Sophie' },
      goal: {
        vi: 'Phối hợp nhịp nhàng với bạn thi để thảo luận 5 phương án thu hút giới trẻ đọc sách, thương lượng và chốt 2 phương án.',
        en: 'Collaborate with your partner to discuss five reading initiatives, negotiate, and settle on two.',
      },
      intro: {
        vi: 'Trong phần thi thử Part 3 & 4, bạn và bạn thi Sophie cùng thảo luận chủ đề: "Làm sao khuyến khích giới trẻ đọc sách nhiều hơn?" (gồm câu lạc bộ sách, góc đọc quán cà phê, thử thách 30 ngày, sách nói miễn phí, gặp gỡ tác giả). Hãy tương tác và đạt đồng thuận!',
        en: 'In this Part 3 & 4 mock, you and partner Sophie discuss how to encourage young people to read more (book clubs, cafe corners, 30-day challenge, free audiobooks, author talks). Collaborate and reach consensus!',
      },
      vocab: [
        { en: 'rule out', ipa: '/ruːl aʊt/', vi: 'loại bỏ khỏi danh sách cân nhắc', example: 'Let’s rule out the costliest option first.', exampleVi: 'Hãy loại bỏ phương án tốn kém nhất trước.' },
      ],
      patterns: [
        {
          en: 'Shall we [rule out] [expensive option] and [settle on] [two feasible ones]?',
          vi: 'Mình [loại bỏ] [phương án tốn kém] và [chốt] [hai phương án khả thi] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'rule out · settle on · incentivize',
          ipa: '/ruːl aʊt · ˈset̬.əl ɑːn · ɪnˈsen.tɪ.vaɪz/',
          tip: { vi: 'Giữ tông giọng hợp tác, thân thiện khi chuyển lượt.', en: 'Keep an open, collaborative tone when handing turns over.' },
          example: 'rule out · settle on · incentivize',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Shall we kick things off? Free audiobooks look very feasible for busy commuters.' },
        { speaker: 'B', text: 'To build on that, a 30-day reading challenge on social media could pair nicely with audiobooks.' },
        { speaker: 'A', text: 'I see where you’re coming from; on the flip side, challenges sometimes fade after week one.' },
        { speaker: 'B', text: 'Fair point! Let’s meet halfway and settle on free audiobooks plus cozy cafe book clubs.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt thảo luận Part 3 & 4 với Sophie và tự chấm điểm.', en: 'Complete the 8-turn Part 3 & 4 mock with Sophie and self-rate.' },
      ],
      voicePromptEn: 'Let us rule out the costliest option, meet halfway, and settle on two feasible reading initiatives.',
      voicePromptVi: 'Hãy loại bỏ phương án tốn kém nhất, nhượng bộ đôi bên và chốt hai sáng kiến đọc sách khả thi.',
      nextDayTeaser: { vi: 'Tuần 285: Tổng ôn toàn diện 110 tuần B1→B2!', en: 'Week 285: Full B2 110-Week Comprehensive Review!' },
      rolePlay: {
        scenario: { vi: 'Thi thử Nói B2 Part 3 & 4 cùng bạn thi Sophie về chủ đề khuyến khích đọc sách.', en: 'Mock B2 Speaking Part 3 & 4 with partner Sophie on encouraging reading.' },
        partnerName: 'Sophie',
        learnerRole: 'Thí sinh thảo luận đôi (Exam Partner)',
        lines: [
          { speaker: 'partner', en: 'Alright, we have two minutes to discuss how to get young people reading more. Want to start, or should I?', vi: 'Rồi, mình có hai phút thảo luận cách giúp giới trẻ đọc sách nhiều hơn. Bạn mở đầu hay mình nhé?' },
          { speaker: 'learner', en: 'I can kick things off! Free audiobooks seem super feasible for busy commuters—how do you weigh in on that?', vi: 'Để mình mở đầu nhé! Sách nói miễn phí có vẻ rất khả thi cho người đi làm bận rộn—bạn góp ý thế nào?', hint: { vi: 'Dùng "kick things off", "feasible", "weigh in on".', en: 'Use "kick things off", "feasible", and "weigh in on".' } },
          { speaker: 'partner', en: 'To build on that, audiobooks fit easily into daily routines. What about inviting famous authors for live talks?', vi: 'Tiếp nối ý bạn, sách nói rất hợp lịch sinh hoạt hằng ngày. Thế còn mời tác giả nổi tiếng nói chuyện trực tiếp thì sao?' },
          { speaker: 'learner', en: 'I see where you are coming from; on the flip side, big author events are pricey—maybe we should rule that out.', vi: 'Mình hiểu góc nhìn của bạn; ở mặt ngược lại, mời tác giả lớn khá tốn kém—có lẽ nên loại phương án đó.', hint: { vi: 'Dùng "see where you’re coming from", "on the flip side", "rule that out".', en: 'Use "see where you’re coming from", "on the flip side", and "rule that out".' } },
          { speaker: 'partner', en: 'Fair enough! Between cafe reading corners and a 30-day social media challenge, which do you prefer?', vi: 'Hợp lý đấy! Giữa góc đọc ở quán cà phê và thử thách 30 ngày trên mạng xã hội, bạn thích cái nào hơn?' },
          { speaker: 'learner', en: 'Let us meet halfway: cafe book clubs build real community, and we can narrow it down to that plus audiobooks.', vi: 'Mình thỏa hiệp nhé: câu lạc bộ sách ở quán cà phê tạo cộng đồng thật, và mình thu hẹp chọn nó cùng sách nói.', hint: { vi: 'Dùng "meet halfway" và "narrow it down".', en: 'Use "meet halfway" and "narrow it down".' } },
          { speaker: 'partner', en: 'Agreed—let’s settle on those two! Now for Part 4: should schools or families bear more responsibility for reading habits?', vi: 'Đồng ý—chốt hai phương án đó nhé! Giờ sang Part 4: nhà trường hay gia đình nên chịu trách nhiệm nhiều hơn cho thói quen đọc?' },
          { speaker: 'learner', en: 'Both bear responsibility: schools can incentivize curiosity with varied books, while families model daily reading at home.', vi: 'Cả hai đều chịu trách nhiệm: trường học khuyến khích sự tò mò bằng sách đa dạng, còn gia đình làm gương đọc sách mỗi ngày.', hint: { vi: 'Dùng "bear responsibility" và "incentivize".', en: 'Use "bear responsibility" and "incentivize".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w284-c1', label: { vi: 'Khởi xướng & tương tác hai chiều', en: 'Initiation & turn-taking' }, description: { vi: 'Chủ động mời bạn thi bằng "kick things off", "weigh in on", không độc thoại.', en: 'Kept a balanced two-way exchange.' }, maxPoints: 5 },
        { id: 'w284-c2', label: { vi: 'Thương lượng & chốt đồng thuận', en: 'Negotiation & consensus' }, description: { vi: 'Dùng khéo "see where you’re coming from", "meet halfway", "rule out", "settle on".', en: 'Disagreed tactfully and reached clear agreement.' }, maxPoints: 5 },
        { id: 'w284-c3', label: { vi: 'Tư duy Part 4 & phát âm rõ', en: 'Part 4 depth & pronunciation' }, description: { vi: 'Chuyển sang tầm xã hội với "bear responsibility", "incentivize".', en: 'Elevated to societal perspective with clear delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_285 = buildWeekLessons({
  weekNumber: 285,
  level: 'Level B1→B2',
  weekTitleVi: 'Tổng ôn toàn diện 110 tuần B1→B2',
  weekTitleEn: 'Full B2 110-Week Comprehensive Review',
  days: [
    {
      dayNumber: 1,
      slug: 'b2-review-discourse-grammar-precision',
      title: { vi: 'Tổng ôn Ngữ pháp & Từ nối B2: Độ chính xác cao', en: 'Comprehensive Review: B2 Grammar & Cohesion' },
      subtitle: { vi: 'conditionals, inversion, passive reporting, cohesive, accuracy', en: 'Polish high-impact B2 structures across all 11 modules' },
      goal: {
        vi: 'Hệ thống lại các cấu trúc ngữ pháp B2 chủ lực (câu điều kiện hỗn hợp, bị động tường thuật, liên từ nhượng bộ) để nói chuẩn xác.',
        en: 'Consolidate core B2 grammar—mixed conditionals, passive reporting, and concession linkers—for accurate speech.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Tuần 285—tuần tổng ôn toàn diện chặng đường 110 tuần Level B1→B2! Hôm nay chúng ta rà soát lại các cấu trúc ngữ pháp tạo nên sự khác biệt rõ rệt giữa B1 và B2.',
        en: 'Congratulations on reaching Week 285—your comprehensive review of the entire 110-week B1→B2 journey! Today we polish the grammar pillars that define B2 precision.',
      },
      vocab: [
        { en: 'consolidate', ipa: '/kənˈsɑːl.ə.deɪt/', vi: 'củng cố, hệ thống hóa lại kiến thức', example: 'This week helps you consolidate 110 weeks of B2 habits.', exampleVi: 'Tuần này giúp bạn củng cố lại 110 tuần rèn luyện trình độ B2.' },
        { en: 'precision', ipa: '/prɪˈsɪʒ.ən/', vi: 'độ chính xác, sắc nét', example: 'B2 fluency pairs natural speed with grammatical precision.', exampleVi: 'Sự trôi chảy B2 kết hợp tốc độ tự nhiên với độ chính xác ngữ pháp.' },
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Completing Module 11 is a major milestone in your English journey.', exampleVi: 'Hoàn thành Học phần 11 là một cột mốc lớn trong hành trình tiếng Anh của bạn.' },
      ],
      patterns: [
        {
          en: 'Had I not [practiced daily], I [would not feel] this confident today—[consolidating] these structures brings real [precision].',
          vi: 'Nếu trước kia tôi không [luyện hằng ngày], hôm nay tôi [đã không tự tin] thế này—việc [củng cố] các cấu trúc mang lại [độ chính xác] thực thụ.',
        },
      ],
      pronunciation: [
        {
          sound: 'consolidate /kənˈsɑːl.ə.deɪt/ · precision /prɪˈsɪʒ.ən/',
          ipa: '/kənˈsɑːl.ə.deɪt · prɪˈsɪʒ.ən/',
          tip: { vi: 'Âm giữa trong "precision" là /ʒ/ (giống "vision").', en: 'Pronounce the middle consonant in "precision" as /ʒ/.' },
          example: 'consolidate · precision · milestone',
        },
      ],
      audioLines: [
        'Over the past 110 weeks, you moved from simple B1 sentences to nuanced B2 discourse.',
        'You can now use mixed conditionals: "Had we launched earlier, our market share would be stronger today."',
        'You can soften claims objectively: "It is widely believed that lifelong learning sustains career growth."',
        'Consolidating these high-value patterns gives your speaking unmistakable B2 precision.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng ôn và tự nói 1 câu điều kiện đảo ngữ ("Had I...") về hành trình học của bạn.', en: 'Listen and speak 1 inverted conditional ("Had I...") about your learning journey.' },
      ],
      voicePromptEn: 'Had I not practiced consistently, I would not have reached this B2 milestone with such precision.',
      voicePromptVi: 'Nếu không luyện tập đều đặn, tôi đã không chạm tới cột mốc B2 này với độ chính xác như vậy.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe lại bản đối thoại tổng hợp từ vựng công việc & đời sống B2!', en: 'Day 2: Listening to a multi-topic B2 workplace & society review!' },
    },
    {
      dayNumber: 2,
      slug: 'b2-review-listening-multi-topic-recall',
      title: { vi: 'Tổng ôn Nghe hiểu & Từ vựng đa chủ đề B2', en: 'Comprehensive Review: Multi-Topic B2 Listening' },
      subtitle: { vi: 'workplace, media literacy, sustainability, nuance, synthesis', en: 'Track rapid shifts across workplace, tech, and society topics' },
      goal: {
        vi: 'Nghe hiểu đoạn hội thoại tốc độ bản xứ kết hợp nhiều chủ đề đã học (công việc, truyền thông, bền vững, sắc thái).',
        en: 'Follow a fast multi-topic conversation weaving together work, media, sustainability, and nuance.',
      },
      intro: {
        vi: 'Bài nghe hôm nay là một màn kiểm tra tổng hợp: hai người bạn bàn về tin tức công nghệ, áp lực công việc và thói quen xanh trong chưa đầy 1 phút. Hãy nghe kỹ để bắt trọn chi tiết!',
        en: 'Today’s listening blends multiple B2 themes—tech news, workplace boundaries, and green habits—at natural speed. Catch every detail!',
      },
      vocab: [
        { en: 'versatile', ipa: '/ˈvɝː.sə.t̬əl/', vi: 'đa năng, linh hoạt nhiều tình huống', example: 'A versatile speaker switches effortlessly between casual chat and formal briefings.', exampleVi: 'Người nói linh hoạt chuyển đổi mượt mà giữa trò chuyện thân mật và báo cáo trang trọng.' },
        { en: 'retention', ipa: '/rɪˈten.ʃən/', vi: 'khả năng ghi nhớ / giữ lại kiến thức', example: 'Spaced review dramatically improves vocabulary retention.', exampleVi: 'Ôn tập giãn cách cải thiện đáng kể khả năng ghi nhớ từ vựng.' },
      ],
      patterns: [
        {
          en: 'Being [versatile] across topics means connecting [workplace habits] with [broader social trends].',
          vi: '[Linh hoạt] qua nhiều chủ đề nghĩa là kết nối được [thói quen công sở] với [xu hướng xã hội rộng hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'versatile /ˈvɝː.sə.t̬əl/ · retention /rɪˈten.ʃən/',
          ipa: '/ˈvɝː.sə.t̬əl · rɪˈten.ʃən/',
          tip: { vi: 'Nhấn âm 1 VER trong "versatile": VER-suh-tul.', en: 'Stress VER in "versatile": VER-suh-tul.' },
          example: 'versatile · retention · consolidate',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Did you catch that rapid podcast on AI in hiring? The host pushed back hard on automated screening.' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'I did! On balance, the evidence suggests human oversight must take precedence, though—to put it mildly—some vendors play down bias.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'True. Off the top of my head, that is why cross-checking multiple sources matters before signing any contract.' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'Agreed—let’s align on a clear checklist at tomorrow’s stakeholder call.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tổng hợp và trả lời 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the multi-topic dialogue and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'Spaced review boosts retention and makes me a versatile speaker across B2 topics.',
      voicePromptVi: 'Ôn tập giãn cách giúp tăng khả năng ghi nhớ và giúp tôi nói linh hoạt qua nhiều chủ đề B2.',
      nextDayTeaser: { vi: 'Ngày 3: Tổng ôn Giao tiếp Công sở & Thương lượng B2!', en: 'Day 3: Reviewing B2 Workplace Leadership & Negotiation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi giữa Hannah và Marcus rồi chọn đáp án đúng.', en: 'Listen to the exchange between Hannah and Marcus and choose the correct answer.' },
        items: [
          {
            id: 'w285d2-q1',
            question: { vi: 'Người dẫn podcast đã làm gì về chủ đề lọc hồ sơ tự động bằng AI?', en: 'What did the podcast host do regarding automated AI screening?' },
            options: ['Praised it without question', 'Pushed back hard on it', 'Ignored the topic'],
            correctIndex: 1,
            explanation: { vi: 'Hannah nói người dẫn đã phản biện gay gắt ("pushed back hard").', en: 'Hannah says the host pushed back hard on automated screening.' },
          },
          {
            id: 'w285d2-q2',
            question: { vi: 'Marcus nhận xét gì về một số nhà cung cấp phần mềm?', en: 'What does Marcus say some software vendors do?' },
            options: ['They play down bias', 'They offer free audits', 'They ban human oversight'],
            correctIndex: 0,
            explanation: { vi: 'Marcus nói nhẹ nhàng là một số nhà cung cấp nói giảm vấn đề thiên lệch ("play down bias").', en: 'Marcus notes that, to put it mildly, some vendors play down bias.' },
          },
          {
            id: 'w285d2-q3',
            question: { vi: 'Hai người thống nhất sẽ làm gì ở cuộc họp đối tác ngày mai?', en: 'What do they agree to do at tomorrow’s stakeholder call?' },
            options: ['Cancel the podcast', 'Align on a clear checklist', 'Sign the contract immediately'],
            correctIndex: 1,
            explanation: { vi: 'Marcus đề nghị thống nhất một bảng kiểm rõ ràng ("align on a clear checklist").', en: 'Marcus suggests aligning on a clear checklist.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'b2-review-workplace-persuasion-leadership',
      title: { vi: 'Tổng ôn Giao tiếp Công sở, Thuyết phục & Điều phối', en: 'Reviewing Workplace Persuasion & Leadership' },
      subtitle: { vi: 'stakeholder, trade-off, consensus, diplomacy, accountability', en: 'Command meetings, negotiations, and difficult feedback' },
      goal: {
        vi: 'Ôn lại bộ cụm từ lãnh đạo, thương lượng đánh đổi và giải quyết xung đột lịch sự ở môi trường quốc tế.',
        en: 'Refresh diplomatic negotiation, trade-off framing, and meeting facilitation phrases.',
      },
      intro: {
        vi: 'Trong môi trường làm việc toàn cầu, người nói B2 không chỉ truyền đạt thông tin mà còn biết thuyết phục, thương lượng và giữ hòa khí (diplomacy). Hôm nay ta ôn lại những mẫu câu đắt giá nhất.',
        en: 'In global workplaces, B2 speakers persuade, negotiate, and preserve diplomacy. Today we refresh your sharpest leadership expressions.',
      },
      vocab: [
        { en: 'diplomacy', ipa: '/dɪˈploʊ.mə.si/', vi: 'sự khéo léo, ngoại giao trong ứng xử', example: 'Handling tense client feedback requires patience and diplomacy.', exampleVi: 'Xử lý phản hồi căng thẳng từ khách hàng đòi hỏi sự kiên nhẫn và khéo léo.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'tinh thần chịu trách nhiệm rõ ràng', example: 'Clear action items create real accountability across teams.', exampleVi: 'Đầu việc rõ ràng tạo ra tinh thần chịu trách nhiệm thực chất giữa các nhóm.' },
      ],
      patterns: [
        {
          en: 'With a touch of [diplomacy], we can frame the [trade-off] honestly while keeping full [accountability].',
          vi: 'Với một chút [khéo léo], ta có thể nêu [sự đánh đổi] thẳng thắn mà vẫn giữ trọn [trách nhiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'diplomacy /dɪˈploʊ.mə.si/ · accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/dɪˈploʊ.mə.si · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 PLOW trong "diplomacy": dih-PLOW-muh-see.', en: 'Stress PLOW in "diplomacy": dih-PLOW-muh-see.' },
          example: 'diplomacy · accountability · consensus',
        },
      ],
      audioLines: [
        'Strong workplace English blends clarity with diplomacy.',
        'When priorities clash, name the trade-off instead of blaming people.',
        'And when a call ends, lock in accountability by confirming owners and deliverables.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một câu từ chối khéo yêu cầu gấp bằng phong thái B2.', en: 'Listen and record a diplomatic pushback to an urgent request.' },
      ],
      voicePromptEn: 'Balancing diplomacy with clear accountability helps global teams resolve trade-offs smoothly.',
      voicePromptVi: 'Cân bằng giữa sự khéo léo và trách nhiệm rõ ràng giúp các nhóm toàn cầu xử lý đánh đổi trôi chảy.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng ôn Tư duy Phản biện, Tranh luận & Tổng hợp nguồn!', en: 'Day 4: Reviewing Critical Thinking, Debate & Synthesis!' },
    },
    {
      dayNumber: 4,
      slug: 'b2-review-critical-thinking-synthesis',
      title: { vi: 'Tổng ôn Tư duy Phản biện, Luận điểm & Tổng hợp', en: 'Reviewing Critical Thinking, Essays & Synthesis' },
      subtitle: { vi: 'substantiate, concession, converge, caveat, on balance', en: 'Structure persuasive arguments in speech and writing' },
      goal: {
        vi: 'Hệ thống hóa bộ công cụ lập luận B2: nêu luận điểm, chứng minh cụ thể, nhượng bộ–phản biện và tổng hợp đa nguồn.',
        en: 'Consolidate B2 argumentation: thesis framing, concrete evidence, concession, and multi-source synthesis.',
      },
      intro: {
        vi: 'Dù là viết bài luận 250 từ hay nói ứng biến 3 phút, bộ khung tư duy B2 đều giống nhau: Luận điểm rõ → Bằng chứng cụ thể → Nhượng bộ khách quan → Kết luận cân bằng.',
        en: 'Whether writing a 250-word essay or speaking impromptu for 3 minutes, the B2 backbone is identical: Thesis → Evidence → Concession → Balanced Conclusion.',
      },
      vocab: [
        { en: 'well-rounded', ipa: '/ˌwelˈraʊn.dɪd/', vi: 'toàn diện, cân đối mọi mặt', example: 'Acknowledging caveats produces a well-rounded argument.', exampleVi: 'Ghi nhận các lưu ý giúp tạo ra một lập luận toàn diện.' },
      ],
      patterns: [
        {
          en: 'To build a [well-rounded] case, I [substantiate] my [stance], admit a [caveat], and conclude [on balance].',
          vi: 'Để xây dựng lập luận [toàn diện], tôi [chứng minh] [lập trường], thừa nhận một [lưu ý], và kết luận [trên tổng thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'well-rounded · substantiate · on balance',
          ipa: '/ˌwelˈraʊn.dɪd · səbˈstæn.ʃi.eɪt · ɑːn ˈbæl.əns/',
          tip: { vi: 'Giữ nhịp nhấn rõ ở các từ khóa lập luận.', en: 'Stress key argument markers clearly.' },
          example: 'well-rounded · substantiate · on balance',
        },
      ],
      audioLines: [
        'A well-rounded B2 argument never ignores opposing evidence.',
        'You substantiate your stance with concrete facts, note any caveats, and weigh what sources converge on.',
        'On balance, that disciplined structure makes every opinion essay and presentation persuasive.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và nói lại công thức 4 bước lập luận B2 bằng lời của bạn.', en: 'Listen and summarize the 4-step B2 argument formula in your own words.' },
      ],
      voicePromptEn: 'A well-rounded argument substantiates its stance, notes caveats, and concludes on balance.',
      voicePromptVi: 'Một lập luận toàn diện sẽ chứng minh lập trường, nêu lưu ý và kết luận cân bằng trên tổng thể.',
      nextDayTeaser: { vi: 'Ngày 5: Nhìn lại hành trình 110 tuần & Chiến lược giữ phong độ B2!', en: 'Day 5: Reflecting on 110 weeks & sustaining B2 fluency!' },
    },
    {
      dayNumber: 5,
      slug: 'b2-review-110-week-journey-reflection',
      title: { vi: 'Nhìn lại 110 tuần B1→B2: Chuẩn bị bước vào bài thi tốt nghiệp', en: 'Reflecting on 110 Weeks: Ready for Graduation' },
      subtitle: { vi: 'trajectory, fluency, self-correction, readiness, confidence', en: 'Articulate your growth and tackle remaining weak spots' },
      goal: {
        vi: 'Trình bày được chặng đường tiến bộ qua 110 tuần bằng vốn từ B2 giàu sắc thái và nhận diện điểm cần tinh chỉnh cuối.',
        en: 'Articulate your 110-week growth in rich B2 English and pinpoint final polish areas.',
      },
      intro: {
        vi: 'Từ những câu A2–B1 ngắn gọn ngày đầu đến khả năng điều phối họp quốc tế và nói ứng biến 3 phút hôm nay là cả một hành trình bền bỉ. Hãy nghe bài chia sẻ tổng kết trước khi vào Speed Drill và Thi thử!',
        en: 'From early B1 sentences to chairing global calls and 3-minute impromptu talks, you have come a long way. Listen to this reflection before your final drills!',
      },
      vocab: [
        { en: 'self-correction', ipa: '/ˌself.kəˈrek.ʃən/', vi: 'khả năng tự nghe ra và sửa lỗi khi nói', example: 'Quick self-correction without panic is a hallmark of B2 fluency.', exampleVi: 'Tự sửa lỗi nhanh mà không hoảng là dấu ấn của sự trôi chảy B2.' },
      ],
      patterns: [
        {
          en: 'Tracing my [trajectory] over 110 weeks, [self-correction] and [daily speaking] turned hesitation into [confidence].',
          vi: 'Nhìn lại [quỹ đạo] suốt 110 tuần, khả năng [tự sửa lỗi] và [nói mỗi ngày] đã biến sự ngập ngừng thành [tự tin].',
        },
      ],
      pronunciation: [
        {
          sound: 'self-correction /ˌself.kəˈrek.ʃən/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ˌself.kəˈrek.ʃən · trəˈdʒek.tɚ.i/',
          tip: { vi: 'Nhấn âm REK trong "correction": kuh-REK-shun.', en: 'Stress REK in "correction": kuh-REK-shun.' },
          example: 'self-correction · trajectory · confidence',
        },
      ],
      audioLines: [
        'Tracing my trajectory across 110 weeks, the biggest shift has been mental.',
        'Early on, I translated word for word and froze whenever I blanked out on vocabulary.',
        'Now I can think on my feet, catch nuance, synthesize reports, and use quick self-correction seamlessly.',
        'I feel genuinely ready to sit the CEFR B2 graduation assessment.',
      ],
      missionSteps: [
        { vi: 'Nghe và thu âm bài tự sự 45 giây về hành trình B1→B2 của chính bạn.', en: 'Listen and record a 45-second reflection on your own B1→B2 journey.' },
      ],
      voicePromptEn: 'Tracing my 110-week trajectory, steady practice turned hesitation into calm B2 confidence.',
      voicePromptVi: 'Nhìn lại hành trình 110 tuần, việc luyện tập đều đặn đã biến sự ngập ngừng thành sự tự tin B2 điềm tĩnh.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn toàn diện 110 tuần!', en: 'Day 6: Comprehensive 110-week Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week285-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tổng ôn toàn diện B1→B2', en: 'Speed Drill: Comprehensive B2 Recall' },
      subtitle: { vi: 'Chạy nước rút 5 kỹ năng B2 trong 5–6 giây mỗi câu', en: 'Rapid-fire recall across all B2 competencies in 5–6 seconds' },
      goal: {
        vi: 'Kiểm tra tốc độ bật câu qua đủ 5 mảng: podcast, viết luận, họp quốc tế, ứng biến và sắc thái.',
        en: 'Test instant recall across listening, argumentation, leadership, impromptu speaking, and nuance.',
      },
      intro: {
        vi: 'Bài Speed Drill tổng ôn quét qua toàn bộ kỹ năng B2! Hãy trả lời dứt khoát, chính xác.',
        en: 'This review Speed Drill sweeps across every B2 skill! Respond crisply and accurately.',
      },
      vocab: [
        { en: 'sharp', ipa: '/ʃɑːrp/', vi: 'sắc bén, nhạy bén', example: 'Daily drills keep your speaking reflexes sharp.', exampleVi: 'Luyện tập hằng ngày giữ phản xạ nói của bạn luôn sắc bén.' },
      ],
      patterns: [
        {
          en: 'Across [all B2 skills], keeping my reflexes [sharp] comes down to [structured practice].',
          vi: 'Qua [mọi kỹ năng B2], giữ phản xạ [sắc bén] quy về việc [luyện tập có cấu trúc].',
        },
      ],
      pronunciation: [
        {
          sound: 'precision · diplomacy · substantiate',
          ipa: '/prɪˈsɪʒ.ən · dɪˈploʊ.mə.si · səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Giữ trọng âm chuẩn xác ở các từ học thuật dài.', en: 'Maintain accurate word stress on multi-syllable terms.' },
          example: 'precision · diplomacy · substantiate',
        },
      ],
      audioLines: [
        'Ready for a full B2 sweep? Keep your phrasing tight, natural, and confident!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Keeping my B2 reflexes sharp means blending grammatical precision with natural diplomacy.',
      voicePromptVi: 'Giữ phản xạ B2 sắc bén nghĩa là kết hợp độ chính xác ngữ pháp với sự khéo léo tự nhiên.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai buổi rà soát cuối cùng cùng Cố vấn học tập!', en: 'Day 7: Role-play a pre-graduation review with your Academic Coach!' },
      speedDrill: [
        {
          id: 'w285-sd1',
          questionEn: 'How do you catch the gist of a rapid native podcast?',
          questionVi: 'Làm sao nắm ý chính của một podcast bản xứ tốc độ nhanh?',
          responseSeconds: 5,
          modelAnswerEn: 'I focus on stressed content words and ignore fillers and tangents.',
          hintVi: 'Dùng "stressed content words" và "fillers".',
        },
        {
          id: 'w285-sd2',
          questionEn: 'Give a one-sentence concession and refutation on city congestion.',
          questionVi: 'Nói một câu nhượng bộ và phản biện về tắc nghẽn giao thông đô thị.',
          responseSeconds: 6,
          modelAnswerEn: 'Admittedly, congestion fees are unpopular; nevertheless, ignoring urban gridlock is short-sighted.',
          hintVi: 'Dùng "Admittedly..., nevertheless... short-sighted".',
        },
        {
          id: 'w285-sd3',
          questionEn: 'How do you politely move an off-topic debate out of a stakeholder call?',
          questionVi: 'Bạn khéo léo đưa cuộc tranh luận lạc đề ra khỏi cuộc gọi đối tác thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'I am mindful of the clock, so let us put that in the parking lot and take it offline.',
          hintVi: 'Dùng "mindful of the clock", "parking lot", "offline".',
        },
        {
          id: 'w285-sd4',
          questionEn: 'What do you say when two reports support the exact same trend?',
          questionVi: 'Bạn nói sao khi hai báo cáo cùng ủng hộ một xu hướng giống hệt nhau?',
          responseSeconds: 5,
          modelAnswerEn: 'Both reports converge on the same trend and corroborate each other.',
          hintVi: 'Dùng "converge on" và "corroborate".',
        },
        {
          id: 'w285-sd5',
          questionEn: 'Why is self-correction better than panicking when you make a slip?',
          questionVi: 'Tại sao tự sửa lỗi lại tốt hơn hoảng loạn khi lỡ nói nhầm?',
          responseSeconds: 6,
          modelAnswerEn: 'Quick self-correction keeps your pacing seamless and demonstrates real B2 control.',
          hintVi: 'Dùng "self-correction" và "seamless".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week285-roleplay',
      title: { vi: 'Nhập vai: Buổi tổng rà soát trước kỳ thi tốt nghiệp B2', en: 'Role-Play: Pre-Graduation B2 Readiness Check' },
      subtitle: { vi: 'Đối thoại 8 lượt cùng Cố vấn học thuật Rachel', en: '8-turn readiness review with Academic Coach Rachel' },
      goal: {
        vi: 'Thảo luận toàn diện sự sẵn sàng cho bài thi tốt nghiệp B2, điểm mạnh đã đạt và chiến lược giữ bình tĩnh.',
        en: 'Review your 110-week progress, showcase B2 precision, and finalize your exam strategy.',
      },
      intro: {
        vi: 'Cố vấn Rachel hẹn gặp bạn để rà soát lần cuối trước kỳ thi tốt nghiệp CEFR B2 ở Tuần 286. Hãy thể hiện trọn vẹn phong thái tự tin của một học viên B2!',
        en: 'Academic Coach Rachel meets you for a final readiness check before Week 286’s CEFR B2 Graduation Test. Show your B2 confidence!',
      },
      vocab: [
        { en: 'readiness', ipa: '/ˈred.i.nəs/', vi: 'sự sẵn sàng hoàn toàn', example: 'Your calm pacing shows genuine B2 readiness.', exampleVi: 'Nhịp độ bình tĩnh của bạn cho thấy sự sẵn sàng thực sự ở trình độ B2.' },
      ],
      patterns: [
        {
          en: 'Consolidating [110 weeks] has built real [readiness]—I can now balance [precision] with [diplomacy].',
          vi: 'Tổng hợp [110 tuần] đã tạo nên [sự sẵn sàng] thực thụ—giờ tôi có thể cân bằng [độ chính xác] với [sự khéo léo].',
        },
      ],
      pronunciation: [
        {
          sound: 'readiness · consolidate · precision',
          ipa: '/ˈred.i.nəs · kənˈsɑːl.ə.deɪt · prɪˈsɪʒ.ən/',
          tip: { vi: 'Giữ âm đầu /r/ tròn và rõ trong "readiness".', en: 'Keep /r/ crisp at the start of "readiness".' },
          example: 'readiness · consolidate · precision',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You are one week away from the B2 graduation test! How are you feeling about your trajectory?' },
        { speaker: 'B', text: 'Proud and grounded—consolidating 110 weeks of habits gave me real precision.' },
        { speaker: 'A', text: 'Which skill improved the most for you?' },
        { speaker: 'B', text: 'Definitely thinking on my feet: I can now synthesize sources and handle diplomacy on global calls.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt tổng rà soát cùng Rachel và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn readiness review with Rachel and self-rate.' },
      ],
      voicePromptEn: 'Consolidating 110 weeks gave me genuine B2 readiness across precision, diplomacy, and synthesis.',
      voicePromptVi: 'Tổng hợp lại 110 tuần đã mang cho tôi sự sẵn sàng B2 thực thụ từ độ chính xác, sự khéo léo đến tổng hợp thông tin.',
      nextDayTeaser: { vi: 'Tuần 286: Tổng kết & Kiểm tra tốt nghiệp CEFR B2!', en: 'Week 286: Final Review & CEFR B2 Graduation Test!' },
      rolePlay: {
        scenario: { vi: 'Buổi tổng rà soát trước kỳ thi tốt nghiệp B2 cùng Cố vấn Rachel.', en: 'Pre-graduation B2 readiness check with Coach Rachel.' },
        partnerName: 'Rachel',
        learnerRole: 'Học viên chuẩn bị tốt nghiệp B2 (Graduating Learner)',
        lines: [
          { speaker: 'partner', en: 'Welcome to Week 285! Looking back at 110 weeks of B1→B2, what feels like your biggest milestone?', vi: 'Chào mừng đến Tuần 285! Nhìn lại 110 tuần B1→B2, đâu là cột mốc lớn nhất với bạn?' },
          { speaker: 'learner', en: 'Honestly, consolidating my speaking habits so I can speak with precision instead of translating in my head.', vi: 'Thật lòng là củng cố được thói quen nói để có thể diễn đạt chính xác thay vì dịch từng chữ trong đầu.', hint: { vi: 'Dùng "consolidating" và "precision".', en: 'Use "consolidating" and "precision".' } },
          { speaker: 'partner', en: 'That is huge. Had you not practiced daily, do you think your listening would handle fast native podcasts today?', vi: 'Quá tuyệt. Nếu không luyện hằng ngày, bạn có nghĩ hôm nay mình nghe kịp podcast bản xứ nhanh không?' },
          { speaker: 'learner', en: 'Definitely not! Had I skipped daily audio, rapid elision and tangents would still throw me off.', vi: 'Chắc chắn là không rồi! Nếu bỏ nghe hằng ngày, nối âm nhanh và nói lạc đề hẳn vẫn làm mình rối.', hint: { vi: 'Dùng câu điều kiện đảo ngữ "Had I..." và "elision".', en: 'Use inverted conditional "Had I..." and "elision".' } },
          { speaker: 'partner', en: 'Great grammar! Now, how confident are you with workplace diplomacy and collaborative tasks?', vi: 'Ngữ pháp chuẩn đấy! Thế còn sự tự tin với giao tiếp khéo léo nơi công sở và thảo luận đôi thì sao?' },
          { speaker: 'learner', en: 'Very confident—I can mediate trade-offs, build on a partner’s point, and lock in clear accountability.', vi: 'Rất tự tin ạ—mình có thể điều phối đánh đổi, phát triển ý của bạn thi và chốt trách nhiệm rõ ràng.', hint: { vi: 'Dùng "trade-offs", "build on", "accountability".', en: 'Use "trade-offs", "build on", and "accountability".' } },
          { speaker: 'partner', en: 'And what if you blank out on a word during next week’s graduation test?', vi: 'Còn nếu tuần sau vào thi tốt nghiệp mà lỡ quên một từ thì sao?' },
          { speaker: 'learner', en: 'I will paraphrase seamlessly or use calm self-correction—on balance, I feel true B2 readiness.', vi: 'Mình sẽ diễn giải vòng thật mượt hoặc tự sửa bình tĩnh—nhìn chung, mình cảm thấy đã thực sự sẵn sàng cho B2.', hint: { vi: 'Dùng "paraphrase seamlessly", "self-correction", "readiness".', en: 'Use "paraphrase seamlessly", "self-correction", and "readiness".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w285-c1', label: { vi: 'Độ chính xác ngữ pháp B2', en: 'B2 grammatical precision' }, description: { vi: 'Dùng chuẩn câu điều kiện đảo ngữ ("Had I...") và từ nối học thuật.', en: 'Used advanced conditionals and cohesive devices accurately.' }, maxPoints: 5 },
        { id: 'w285-c2', label: { vi: 'Tổng hợp kỹ năng toàn khóa', en: 'Cross-skill synthesis' }, description: { vi: 'Kết nối tự nhiên các kỹ năng nghe nhanh, công sở, ứng biến và tự sửa lỗi.', en: 'Demonstrated mastery across all B2 competencies.' }, maxPoints: 5 },
        { id: 'w285-c3', label: { vi: 'Phong thái tự tin & phát âm chuẩn', en: 'Confidence & pronunciation' }, description: { vi: 'Phát âm rõ "consolidate", "precision", "accountability", "readiness".', en: 'Clear stress and calm, fluent delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_286 = buildWeekLessons({
  weekNumber: 286,
  level: 'Level B1→B2',
  weekTitleVi: 'Tổng kết & Kiểm tra tốt nghiệp CEFR B2',
  weekTitleEn: 'Final Review & CEFR B2 Graduation Test',
  days: [
    {
      dayNumber: 1,
      slug: 'b2-graduation-test-orientation-warm-up',
      title: { vi: 'Khởi động Kiểm tra Tốt nghiệp CEFR B2: Chân dung B2', en: 'CEFR B2 Graduation Warm-Up: The B2 Benchmark' },
      subtitle: { vi: 'independent user, benchmark, articulate, spontaneity, graduation', en: 'Set your calm, confident tone for graduation week' },
      goal: {
        vi: 'Nắm rõ tiêu chí tốt nghiệp CEFR B2 (người dùng độc lập, tương tác tự nhiên, lập luận có hệ thống) và khởi động giọng nói.',
        en: 'Align with the CEFR B2 independent-user benchmark and warm up your speaking voice.',
      },
      intro: {
        vi: 'Chào mừng đến Tuần 286—Tuần Tốt nghiệp chính thức của Level B1→B2! Theo khung CEFR, người đạt B2 là "Independent User": có thể giao tiếp trôi chảy với người bản xứ mà không gây căng thẳng cho cả hai bên. Hãy tự hào bước vào tuần kiểm tra cuối cùng!',
        en: 'Welcome to Week 286—the official CEFR B2 Graduation Week! A CEFR B2 speaker is a true Independent User: able to interact fluently with native speakers without strain for either party.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'chuẩn mực đánh giá', example: 'Clear, unstrained interaction is the true CEFR B2 benchmark.', exampleVi: 'Giao tiếp rõ ràng, không gượng gạo là chuẩn mực thật sự của CEFR B2.' },
        { en: 'articulate', ipa: '/ɑːrˈtɪk.jə.lət/', vi: 'diễn đạt lưu loát, rõ ràng mạch lạc', example: 'You have trained to become an articulate, independent speaker.', exampleVi: 'Bạn đã rèn luyện để trở thành người nói độc lập và diễn đạt mạch lạc.' },
        { en: 'without strain', ipa: '/wɪˈðaʊt streɪn/', vi: 'không gây căng thẳng / gượng gạo', example: 'At B2, native listeners follow your ideas without strain.', exampleVi: 'Ở trình độ B2, người bản xứ nghe hiểu ý bạn mà không thấy nặng nề.' },
      ],
      patterns: [
        {
          en: 'Reaching the [CEFR B2 benchmark] means expressing complex ideas [articulate]ly and interacting [without strain].',
          vi: 'Đạt tới [chuẩn CEFR B2] nghĩa là diễn đạt ý phức tạp một cách [mạch lạc] và tương tác [không gượng gạo].',
        },
      ],
      pronunciation: [
        {
          sound: 'benchmark /ˈbentʃ.mɑːrk/ · articulate (adj) /ɑːrˈtɪk.jə.lət/',
          ipa: '/ˈbentʃ.mɑːrk · ɑːrˈtɪk.jə.lət/',
          tip: { vi: 'Nhấn âm 2 TIK trong "articulate": ar-TIK-yuh-lut.', en: 'Stress TIK in "articulate": ar-TIK-yuh-lut.' },
          example: 'benchmark · articulate · without strain',
        },
      ],
      audioLines: [
        'Welcome to Week 286—your CEFR B2 Graduation Week.',
        'At B2, you are no longer translating basic survival phrases; you are an independent user.',
        'You can defend viewpoints, synthesize conflicting sources, and navigate nuance without strain.',
        'Take a deep breath, trust your 110 weeks of training, and speak like the articulate communicator you are.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu khởi động và thu âm tuyên bố mục tiêu tốt nghiệp của bạn.', en: 'Listen and record your graduation readiness statement.' },
      ],
      voicePromptEn: 'After 110 weeks, I am ready to meet the CEFR B2 benchmark and interact fluently without strain.',
      voicePromptVi: 'Sau 110 tuần, tôi đã sẵn sàng đạt chuẩn CEFR B2 và tương tác trôi chảy không gượng gạo.',
      nextDayTeaser: { vi: 'Ngày 2: Phần thi Nghe hiểu Tốt nghiệp B2 (Podcast + Họp quốc tế)!', en: 'Day 2: Graduation Listening Test (Rapid Audio & Global Call)!' },
    },
    {
      dayNumber: 2,
      slug: 'b2-graduation-listening-assessment',
      title: { vi: 'Kiểm tra Nghe hiểu Tốt nghiệp CEFR B2', en: 'CEFR B2 Graduation Listening Assessment' },
      subtitle: { vi: 'implicit stance, caveat, sarcasm, consensus, full-speed', en: 'Prove you can catch speed, subtext, and synthesis cues' },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe tốc độ bản xứ tổng hợp cả sắc thái nói giảm, phản biện và chốt quyết định.',
        en: 'Pass a full-speed graduation listening check testing subtext, pushback, and synthesis.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe tốt nghiệp hôm nay mô phỏng một đoạn trao đổi tốc độ thật giữa hai lãnh đạo dự án quốc tế—có đủ nói giảm, phản biện và chốt điều kiện. Nghe thật tập trung!',
        en: 'Today’s Graduation Listening Test simulates a real-speed exchange between two global leads—packed with understatement, pushback, and caveats. Focus closely!',
      },
      vocab: [
        { en: 'on the verge of', ipa: '/ɑːn ðə vɝːdʒ əv/', vi: 'ngấp nghé, sắp sửa đạt tới', example: 'We are on the verge of finalizing the regional partnership.', exampleVi: 'Chúng tôi sắp sửa hoàn tất thỏa thuận hợp tác khu vực.' },
        { en: 'veto', ipa: '/ˈviː.t̬oʊ/', vi: 'phủ quyết, bác bỏ thẳng', example: 'Finance did not veto the plan, though they added strict conditions.', exampleVi: 'Tài chính không phủ quyết kế hoạch, nhưng có thêm điều kiện chặt chẽ.' },
      ],
      patterns: [
        {
          en: 'Rather than [veto]ing the idea, they [reconciled] the [caveat] with a [phased] budget.',
          vi: 'Thay vì [phủ quyết] ý tưởng, họ đã [dung hòa] [lưu ý] bằng ngân sách [chia giai đoạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'verge /vɝːdʒ/ · veto /ˈviː.t̬oʊ/',
          ipa: '/vɝːdʒ · ˈviː.t̬oʊ/',
          tip: { vi: 'Nhấn âm 1 VEE trong "veto": VEE-toh.', en: 'Stress VEE in "veto": VEE-toh.' },
          example: 'on the verge of · veto · caveat',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nadia', text: 'So, to put it mildly, yesterday’s board preview was lively. Did Finance veto our expansion?' },
        { speaker: 'B', speakerLabel: 'Tariq', text: 'Surprisingly, no! While the CFO remained skeptical of Q1 projections, both reports converged on strong Q3 demand.' },
        { speaker: 'A', speakerLabel: 'Nadia', text: 'Nice! So what is the caveat—I assume there is a trade-off?' },
        { speaker: 'B', speakerLabel: 'Tariq', text: 'You guessed it: we are on the verge of sign-off, provided we table hiring until June and meet halfway on marketing.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn kiểm tra tốc độ cao và hoàn thành chính xác 3/3 câu hỏi tốt nghiệp.', en: 'Listen to the graduation audio and score 3/3 on the assessment quiz.' },
      ],
      voicePromptEn: 'Finance did not veto the expansion; instead, we are on the verge of sign-off with a phased hiring caveat.',
      voicePromptVi: 'Tài chính không phủ quyết việc mở rộng; thay vào đó chúng ta sắp được duyệt với điều kiện chia giai đoạn tuyển dụng.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm tra Nói Độc thoại Tốt nghiệp (2–3 phút ứng biến)!', en: 'Day 3: Graduation Monologue Check (Impromptu & Photo Synthesis)!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe Tốt nghiệp B2: Nghe trao đổi giữa Nadia và Tariq rồi chọn đáp án đúng.', en: 'B2 Graduation Listening Test: Listen to Nadia and Tariq and choose the correct answer.' },
        items: [
          {
            id: 'w286d2-q1',
            question: { vi: 'Quyết định của bộ phận Tài chính về kế hoạch mở rộng là gì?', en: 'What did Finance decide about the expansion?' },
            options: ['They vetoed it immediately', 'They did not veto it, because reports converged on strong Q3 demand', 'They canceled Q3 altogether'],
            correctIndex: 1,
            explanation: { vi: 'Tariq nói Tài chính không phủ quyết vì hai báo cáo đều đồng thuận về nhu cầu quý 3.', en: 'Tariq says Finance did not veto it because reports converged on strong Q3 demand.' },
          },
          {
            id: 'w286d2-q2',
            question: { vi: 'Thái độ của Giám đốc Tài chính (CFO) với dự báo quý 1 là gì?', en: 'How did the CFO feel about Q1 projections?' },
            options: ['Completely convinced', 'Skeptical', 'Indifferent'],
            correctIndex: 1,
            explanation: { vi: 'CFO vẫn hoài nghi ("remained skeptical") về dự báo quý 1.', en: 'The CFO remained skeptical of Q1 projections.' },
          },
          {
            id: 'w286d2-q3',
            question: { vi: 'Điều kiện (caveat) để được phê duyệt là gì?', en: 'What caveat is required for final sign-off?' },
            options: ['Tabling hiring until June and compromising on marketing', 'Doubling the Q1 budget', 'Firing the marketing team'],
            correctIndex: 0,
            explanation: { vi: 'Họ cần tạm gác tuyển dụng tới tháng 6 và thỏa hiệp chi phí tiếp thị.', en: 'They must table hiring until June and meet halfway on marketing.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'b2-graduation-monologue-synthesis-check',
      title: { vi: 'Kiểm tra Nói Độc thoại Tốt nghiệp: Lập luận & Tổng hợp', en: 'Graduation Speaking Check: Structured Monologue' },
      subtitle: { vi: 'thesis, substantiate, concession, zoom out, conclusion', en: 'Deliver a 2-minute B2 monologue with zero notes' },
      goal: {
        vi: 'Thực hiện bài nói độc thoại 2 phút chuẩn B2: mở khung, chứng minh bằng dẫn chứng, nhượng bộ và mở rộng tầm nhìn xã hội.',
        en: 'Deliver an unscripted 2-minute B2 monologue with thesis, evidence, concession, and macro perspective.',
      },
      intro: {
        vi: 'Hôm nay là bài kiểm tra Nói độc thoại tốt nghiệp! Đề bài: "Liệu làm việc từ xa hoàn toàn có trở thành tiêu chuẩn mặc định trong tương lai không?". Hãy nghe bài mẫu chuẩn B2 rồi thu âm phần trình bày của bạn.',
        en: 'Today is your Graduation Monologue Check! Prompt: "Will fully remote work become the permanent default?" Hear the B2 benchmark model, then record yours.',
      },
      vocab: [
        { en: 'default', ipa: '/dɪˈfɔːlt/', vi: 'mặc định, lựa chọn tiêu chuẩn', example: 'Hybrid schedules have become the default for many tech firms.', exampleVi: 'Lịch làm việc kết hợp đã trở thành mặc định ở nhiều công ty công nghệ.' },
      ],
      patterns: [
        {
          en: 'Whether [remote work] becomes the [default] is [contentious]; [admittedly] it cuts commutes, yet [zooming out] [hybrid] wins [on balance].',
          vi: 'Việc [làm từ xa] có thành [mặc định] hay không vẫn [gây tranh cãi]; [phải thừa nhận] nó giảm thời gian đi lại, nhưng [nhìn rộng ra] mô hình [kết hợp] thắng [trên tổng thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'default /dɪˈfɔːlt/ · contentious /kənˈten.ʃəs/',
          ipa: '/dɪˈfɔːlt · kənˈten.ʃəs/',
          tip: { vi: 'Nhấn âm 2 FAULT trong "default": dih-FAULT.', en: 'Stress FAULT in "default": dih-FAULT.' },
          example: 'default · contentious · on balance',
        },
      ],
      audioLines: [
        'Whether fully remote work will become the permanent default is a contentious question.',
        'Off the top of my head, two forces pull in opposite directions: autonomy versus spontaneous mentorship.',
        'Admittedly, cutting daily commutes boosts focus; conversely, junior staff can feel isolated without in-person banter.',
        'Zooming out, the broader implication is that hybrid models win on balance—combining deep solo work with team rapport.',
      ],
      missionSteps: [
        { vi: 'Nghe bài độc thoại mẫu và tự bấm giờ nói 90–120 giây không nhìn chữ.', en: 'Listen and record an unscripted 90–120 second graduation monologue.' },
      ],
      voicePromptEn: 'Admittedly, remote work boosts autonomy; on balance, however, hybrid models preserve mentorship and rapport.',
      voicePromptVi: 'Phải thừa nhận làm từ xa tăng tính tự chủ; tuy nhiên xét tổng thể, mô hình kết hợp giữ được sự cố vấn và gắn kết.',
      nextDayTeaser: { vi: 'Ngày 4: Kiểm tra Tương tác Tốt nghiệp (Điều phối & Đạt đồng thuận)!', en: 'Day 4: Graduation Interaction Check (Negotiation & Consensus)!' },
    },
    {
      dayNumber: 4,
      slug: 'b2-graduation-interactive-diplomacy-check',
      title: { vi: 'Kiểm tra Tương tác Tốt nghiệp: Khéo léo & Đồng thuận', en: 'Graduation Interaction Check: Diplomacy & Consensus' },
      subtitle: { vi: 'push back, meet halfway, nuance, ownership, wrap up', en: 'Demonstrate agile two-way B2 communication' },
      goal: {
        vi: 'Thể hiện khả năng tương tác hai chiều linh hoạt: phản biện lịch sự, đọc vị sắc thái và chốt giải pháp chung.',
        en: 'Show agile two-way interaction: polite pushback, nuance awareness, and actionable consensus.',
      },
      intro: {
        vi: 'Người đạt chuẩn B2 không chỉ nói một mình hay—họ biết lắng nghe, phản hồi đúng trọng tâm và điều phối người khác. Hôm nay bạn ôn luyện bước cuối cho phần tương tác tốt nghiệp.',
        en: 'A true B2 speaker does not just deliver monologues—they listen actively, respond to nuance, and guide others to agreement.',
      },
      vocab: [
        { en: 'agile', ipa: '/ˈædʒ.əl/', vi: 'nhanh nhạy, linh hoạt ứng biến', example: 'An agile communicator adapts tone instantly to the room.', exampleVi: 'Người giao tiếp linh hoạt điều chỉnh ngữ điệu tức thì theo bầu không khí.' },
      ],
      patterns: [
        {
          en: 'I [see where you’re coming from]; to [meet halfway], let’s [align on] [compromise] and confirm [ownership].',
          vi: 'Mình [hiểu góc nhìn của bạn]; để [nhượng bộ đôi bên], hãy [thống nhất] [giải pháp chung] và chốt [người phụ trách].',
        },
      ],
      pronunciation: [
        {
          sound: 'agile /ˈædʒ.əl/ · diplomacy /dɪˈploʊ.mə.si/',
          ipa: '/ˈædʒ.əl · dɪˈploʊ.mə.si/',
          tip: { vi: 'Nhấn âm 1 AJ trong "agile": AJ-ul.', en: 'Stress AJ in "agile": AJ-ul.' },
          example: 'agile · diplomacy · consensus',
        },
      ],
      audioLines: [
        'In graduation interaction, show that you hear the subtext behind your partner’s point.',
        'Validate their concern, offer a realistic trade-off, and invite them to confirm the final decision.',
        'When both speakers feel heard, consensus happens naturally.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và thu âm một lượt phản hồi tương tác có công nhận + đề xuất thỏa hiệp.', en: 'Listen and record an interactive turn combining validation and compromise.' },
      ],
      voicePromptEn: 'I see where you are coming from; let us meet halfway on the scope and lock in clear ownership.',
      voicePromptVi: 'Mình hiểu góc nhìn của bạn; hãy thỏa hiệp về phạm vi và chốt người chịu trách nhiệm rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài phát biểu Tốt nghiệp B2 & Định hướng bước tiếp theo (B2→C1)!', en: 'Day 5: Your B2 Graduation Speech & Next Horizon (B2→C1)!' },
    },
    {
      dayNumber: 5,
      slug: 'b2-graduation-speech-next-horizon',
      title: { vi: 'Bài phát biểu Tốt nghiệp B2 & Chặng đường phía trước', en: 'Your B2 Graduation Speech & Next Horizon' },
      subtitle: { vi: 'accomplishment, lifelong, threshold, propel, next chapter', en: 'Celebrate 110 weeks of growth and set your C1 horizon' },
      goal: {
        vi: 'Trình bày bài phát biểu tốt nghiệp ngắn gọn, truyền cảm hứng bằng tiếng Anh B2 tự nhiên và định hướng bước tiến lên C1.',
        en: 'Deliver an inspiring B2 graduation speech reflecting on your growth and setting your sights on C1.',
      },
      intro: {
        vi: 'Bạn đã đi trọn 110 tuần của chặng Level B1→B2—từ Tuần 177 đến Tuần 286! Đây là khoảnh khắc nhìn lại thành quả (accomplishment) và mở ra chương mới (next chapter).',
        en: 'You have completed all 110 weeks of Level B1→B2—from Week 177 to Week 286! Celebrate this accomplishment and look toward your next chapter.',
      },
      vocab: [
        { en: 'accomplishment', ipa: '/əˈkɑːm.plɪʃ.mənt/', vi: 'thành tựu đáng tự hào', example: 'Graduating at CEFR B2 is a genuine personal accomplishment.', exampleVi: 'Tốt nghiệp ở trình độ CEFR B2 là một thành tựu cá nhân thực sự đáng tự hào.' },
        { en: 'threshold', ipa: '/ˈθreʃ.hoʊld/', vi: 'ngưỡng cửa (bước sang giai đoạn mới)', example: 'Standing on the threshold of C1 feels both exciting and grounding.', exampleVi: 'Đứng trước ngưỡng cửa C1 vừa hào hứng vừa vững vàng.' },
      ],
      patterns: [
        {
          en: 'Crossing this [B2 threshold] is a proud [accomplishment] that [propels] me into my [next chapter].',
          vi: 'Bước qua [ngưỡng cửa B2] này là một [thành tựu] đáng tự hào, [thúc đẩy] tôi tiến vào [chương tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'accomplishment /əˈkɑːm.plɪʃ.mənt/ · threshold /ˈθreʃ.hoʊld/',
          ipa: '/əˈkɑːm.plɪʃ.mənt · ˈθreʃ.hoʊld/',
          tip: { vi: 'Nhấn âm 2 COM trong "accomplishment" và âm /θ/ đầu từ "threshold".', en: 'Stress COM in "accomplishment" and keep /θ/ crisp in "threshold".' },
          example: 'accomplishment · threshold · next chapter',
        },
      ],
      audioLines: [
        'Completing 110 weeks of consistent practice is an accomplishment worth celebrating.',
        'What once felt intimidating—fast podcasts, live stakeholder calls, impromptu talks—now feels natural.',
        'Standing on the threshold of C1, I carry steady habits, sharper curiosity, and real speaking confidence.',
        'Thank you for showing up every single day—now let’s ace the final drills and graduation test!',
      ],
      missionSteps: [
        { vi: 'Nghe bài phát biểu tốt nghiệp mẫu và thu âm phiên bản của riêng bạn trong 60 giây.', en: 'Listen and record your own 60-second B2 graduation speech.' },
      ],
      voicePromptEn: 'Crossing this B2 threshold is a proud accomplishment that propels me into my next chapter.',
      voicePromptVi: 'Bước qua ngưỡng cửa B2 này là thành tựu đáng tự hào, thúc đẩy tôi tiến vào chương mới.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill Tốt nghiệp – Thử thách tốc độ cuối cùng!', en: 'Day 6: Final Graduation Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week286-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thử thách Tốt nghiệp CEFR B2', en: 'Speed Drill: CEFR B2 Graduation Gauntlet' },
      subtitle: { vi: '5 câu hỏi tổng kiểm tra cuối cùng trong 5–6 giây mỗi câu', en: 'Final 5-prompt B2 graduation gauntlet in 5–6 seconds each' },
      goal: {
        vi: 'Vượt qua 5 câu hỏi phản xạ cuối cùng chứng minh khả năng nghe–hiểu–phản hồi chuẩn B2 không ngập ngừng.',
        en: 'Clear the final 5-prompt speaking gauntlet with confident, unstrained B2 fluency.',
      },
      intro: {
        vi: 'Thử thách Speed Drill cuối cùng của Level B1→B2! Hãy bật hết phong độ tốt nhất của bạn trong 5 câu trả lời sắc nét này.',
        en: 'The final Speed Drill of Level B1→B2! Bring your sharpest B2 phrasing to these 5 graduation prompts.',
      },
      vocab: [
        { en: 'gauntlet', ipa: '/ˈɡɔːnt.lət/', vi: 'chuỗi thử thách cam go liên tiếp', example: 'Passing this five-question gauntlet proves your reflexes are ready.', exampleVi: 'Vượt qua chuỗi năm câu thử thách này chứng minh phản xạ của bạn đã sẵn sàng.' },
      ],
      patterns: [
        {
          en: 'Across every [B2 benchmark], I can now respond [without strain] and [without hesitation].',
          vi: 'Qua mọi [chuẩn mực B2], giờ tôi có thể phản hồi [không gượng gạo] và [không ngập ngừng].',
        },
      ],
      pronunciation: [
        {
          sound: 'benchmark · articulate · accomplishment',
          ipa: '/ˈbentʃ.mɑːrk · ɑːrˈtɪk.jə.lət · əˈkɑːm.plɪʃ.mənt/',
          tip: { vi: 'Giữ hơi đều, nhấn rõ từ khóa và kết thúc câu chắc chắn.', en: 'Breathe steadily, stress key words, and finish sentences firmly.' },
          example: 'benchmark · articulate · accomplishment',
        },
      ],
      audioLines: [
        'Final Speed Drill—trust your instincts and speak like an independent B2 user!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5/5 câu Speed Drill Tốt nghiệp đúng thời gian.', en: 'Complete all 5 Graduation Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I am ready to clear this final gauntlet and speak as an articulate, independent B2 user.',
      voicePromptVi: 'Tôi đã sẵn sàng vượt qua thử thách cuối này và nói như một người dùng B2 mạch lạc, độc lập.',
      nextDayTeaser: { vi: 'Ngày 7: Kỳ thi Tốt nghiệp CEFR B2 chính thức cùng Hội đồng Giám khảo!', en: 'Day 7: Official CEFR B2 Graduation Speaking Exam!' },
      speedDrill: [
        {
          id: 'w286-sd1',
          questionEn: 'What does it mean to reach the CEFR B2 benchmark?',
          questionVi: 'Đạt chuẩn CEFR B2 có ý nghĩa gì?',
          responseSeconds: 6,
          modelAnswerEn: 'It means becoming an independent user who can interact fluently with native speakers without strain.',
          hintVi: 'Dùng "independent user" và "without strain".',
        },
        {
          id: 'w286-sd2',
          questionEn: 'How do you handle a fast speaker who goes off on a tangent?',
          questionVi: 'Bạn xử lý thế nào khi người nói nhanh bỗng rẽ sang chuyện khác?',
          responseSeconds: 5,
          modelAnswerEn: 'I track stressed content words for the gist and wait for them to circle back.',
          hintVi: 'Dùng "gist" và "circle back".',
        },
        {
          id: 'w286-sd3',
          questionEn: 'Summarize how to reconcile two conflicting reports in speech.',
          questionVi: 'Tóm tắt cách dung hòa hai báo cáo mâu thuẫn nhau khi nói.',
          responseSeconds: 6,
          modelAnswerEn: 'Highlight where they converge, note any caveats, and offer an on-balance conclusion.',
          hintVi: 'Dùng "converge", "caveats", "on balance".',
        },
        {
          id: 'w286-sd4',
          questionEn: 'React politely when a colleague’s joke goes over your head.',
          questionVi: 'Phản ứng lịch sự khi một câu đùa của đồng nghiệp vượt quá ngữ cảnh bạn biết.',
          responseSeconds: 5,
          modelAnswerEn: 'Haha, that reference went right over my head—fill me in on the in-joke!',
          hintVi: 'Dùng "went right over my head" và "in-joke".',
        },
        {
          id: 'w286-sd5',
          questionEn: 'Give a one-sentence graduation reflection on your 110-week journey.',
          questionVi: 'Nói một câu tổng kết tốt nghiệp về hành trình 110 tuần của bạn.',
          responseSeconds: 6,
          modelAnswerEn: 'Crossing this B2 threshold is a proud accomplishment that propels me toward C1.',
          hintVi: 'Dùng "threshold", "accomplishment", "propels".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week286-roleplay',
      title: { vi: 'Kiểm tra Tốt nghiệp CEFR B2: Phỏng vấn Hội đồng Giám khảo', en: 'CEFR B2 Graduation Test: Final Examiner Panel' },
      subtitle: { vi: 'Bài thi tổng hợp 8 lượt cùng Giám khảo trưởng Victoria', en: '8-turn graduation assessment with Chief Examiner Victoria' },
      goal: {
        vi: 'Vượt qua bài kiểm tra tốt nghiệp 8 lượt kết hợp đủ 4 trụ cột: quan điểm cá nhân, phân tích đa nguồn, thương lượng và ứng biến sắc thái.',
        en: 'Pass the 8-turn graduation test integrating personal stance, synthesis, negotiation, and nuance.',
      },
      intro: {
        vi: 'Chào mừng đến buổi Kiểm tra Tốt nghiệp CEFR B2 chính thức! Giám khảo trưởng Victoria sẽ đánh giá toàn diện khả năng ứng biến, lập luận, tổng hợp thông tin và sự khéo léo của bạn. Chúc mừng bạn sắp tốt nghiệp Level B1→B2!',
        en: 'Welcome to your official CEFR B2 Graduation Test! Chief Examiner Victoria will assess your impromptu fluency, argumentation, synthesis, and nuance. Show everything you have built!',
      },
      vocab: [
        { en: 'certify', ipa: '/ˈsɝː.t̬ə.faɪ/', vi: 'chứng nhận, công nhận đạt chuẩn', example: 'This final panel certifies your readiness at CEFR B2.', exampleVi: 'Hội đồng cuối cùng này chứng nhận bạn đã đạt chuẩn CEFR B2.' },
      ],
      patterns: [
        {
          en: 'On balance, [synthesizing] these perspectives shows that [balanced conclusion], which [substantiates] my [stance].',
          vi: 'Xét tổng thể, việc [tổng hợp] các góc nhìn này cho thấy [kết luận cân bằng], qua đó [chứng minh] [lập trường] của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'certify · benchmark · articulate',
          ipa: '/ˈsɝː.t̬ə.faɪ · ˈbentʃ.mɑːrk · ɑːrˈtɪk.jə.lət/',
          tip: { vi: 'Giữ giọng bình tĩnh, tự tin và phát âm chuẩn xác từ đầu tới cuối.', en: 'Deliver every turn with calm authority and crisp articulation.' },
          example: 'certify · benchmark · articulate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to your CEFR B2 Graduation Test! Let’s begin—how has your English evolved over 110 weeks?' },
        { speaker: 'B', text: 'Thank you! I moved from translating slowly to speaking fluently without strain across work and life.' },
        { speaker: 'A', text: 'Impressive. Now, imagine two reports diverge on AI in education—how would you synthesize them?' },
        { speaker: 'B', text: 'I would highlight where they converge, note caveats, and conclude on balance that human guidance takes precedence.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt Kiểm tra Tốt nghiệp CEFR B2 cùng Victoria và tự đánh giá kết quả.', en: 'Complete the 8-turn CEFR B2 Graduation Test with Victoria and self-rate.' },
      ],
      voicePromptEn: 'Thank you for this graduation test; crossing the B2 threshold certifies my readiness to interact without strain.',
      voicePromptVi: 'Cảm ơn buổi thi tốt nghiệp này; bước qua ngưỡng cửa B2 chứng nhận tôi đã sẵn sàng giao tiếp không gượng gạo.',
      nextDayTeaser: { vi: 'Chúc mừng tốt nghiệp CEFR B2! Hẹn gặp bạn ở hành trình B2→C1!', en: 'Congratulations on graduating CEFR B2! See you in Level B2→C1!' },
      rolePlay: {
        scenario: { vi: 'Bài kiểm tra tốt nghiệp CEFR B2 tổng hợp 8 lượt cùng Giám khảo trưởng Victoria.', en: 'Official 8-turn CEFR B2 Graduation Test with Chief Examiner Victoria.' },
        partnerName: 'Victoria',
        learnerRole: 'Thí sinh Tốt nghiệp CEFR B2 (B2 Graduate Candidate)',
        lines: [
          { speaker: 'partner', en: 'Good morning, and congratulations on reaching Week 286! To open your graduation test, how would you describe your B2 milestone?', vi: 'Chào buổi sáng, chúc mừng bạn đã tới Tuần 286! Mở đầu bài thi tốt nghiệp, bạn mô tả cột mốc B2 của mình thế nào?' },
          { speaker: 'learner', en: 'Thank you! Reaching the B2 benchmark is a proud accomplishment—I can now express complex ideas articulately and without strain.', vi: 'Cảm ơn cô! Đạt chuẩn B2 là thành tựu đáng tự hào—giờ tôi có thể diễn đạt ý phức tạp mạch lạc và không gượng gạo.', hint: { vi: 'Dùng "benchmark", "accomplishment", "articulately", "without strain".', en: 'Use "benchmark", "accomplishment", "articulately", and "without strain".' } },
          { speaker: 'partner', en: 'Wonderful. First challenge: a client says your proposal is "a bit ambitious" in a flat voice. How do you read that?', vi: 'Tuyệt vời. Thử thách đầu tiên: khách hàng nói đề xuất của bạn "hơi tham vọng" bằng giọng phẳng lỳ. Bạn hiểu sao?' },
          { speaker: 'learner', en: 'That sounds like polite understatement—to put it mildly, they are skeptical it is feasible on the current timeline.', vi: 'Đó giống cách nói giảm lịch sự—nói nhẹ nhàng thì họ đang hoài nghi liệu nó có khả thi với tiến độ hiện tại không.', hint: { vi: 'Dùng "understatement", "to put it mildly", "skeptical", "feasible".', en: 'Use "understatement", "to put it mildly", "skeptical", and "feasible".' } },
          { speaker: 'partner', en: 'Spot on! Next, suppose a market report and a podcast diverge on remote work. How do you synthesize them in thirty seconds?', vi: 'Chính xác! Tiếp theo, giả sử báo cáo thị trường và podcast trái chiều về làm từ xa. Bạn tổng hợp thế nào?' },
          { speaker: 'learner', en: 'I would note where they converge on flexibility, flag any anecdotal caveats, and conclude on balance that hybrid wins.', vi: 'Tôi sẽ nêu điểm đồng thuận về tính linh hoạt, chỉ ra lưu ý mang tính cá biệt, và kết luận tổng thể mô hình kết hợp thắng.', hint: { vi: 'Dùng "converge", "caveats", "on balance".', en: 'Use "converge", "caveats", and "on balance".' } },
          { speaker: 'partner', en: 'Excellent synthesis. Finally, if we disagree on a team budget right now, how do we reach consensus?', vi: 'Tổng hợp xuất sắc. Cuối cùng, nếu ta bất đồng về ngân sách nhóm ngay lúc này, làm sao đạt đồng thuận?' },
          { speaker: 'learner', en: 'I would validate your view, frame the trade-off calmly, meet halfway on scope, and lock in clear accountability.', vi: 'Tôi sẽ công nhận góc nhìn của cô, nêu sự đánh đổi bình tĩnh, thỏa hiệp phạm vi và chốt trách nhiệm rõ ràng.', hint: { vi: 'Dùng "trade-off", "meet halfway", "accountability".', en: 'Use "trade-off", "meet halfway", and "accountability".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w286-c1', label: { vi: 'Độ trôi chảy & chính xác chuẩn B2', en: 'CEFR B2 fluency & precision' }, description: { vi: 'Giao tiếp độc lập, tự nhiên không gượng gạo, dùng chính xác từ vựng học thuật và công sở.', en: 'Spoke articulately without strain using accurate B2 lexis.' }, maxPoints: 5 },
        { id: 'w286-c2', label: { vi: 'Tư duy tổng hợp, phản biện & sắc thái', en: 'Synthesis, argument & nuance' }, description: { vi: 'Xử lý trọn vẹn nói giảm, tổng hợp nguồn, thương lượng đánh đổi và đồng thuận.', en: 'Handled understatement, synthesis, trade-offs, and consensus smoothly.' }, maxPoints: 5 },
        { id: 'w286-c3', label: { vi: 'Phát âm, ngữ điệu & phong thái tốt nghiệp', en: 'Pronunciation & graduation poise' }, description: { vi: 'Phát âm chuẩn xác các từ khóa B2 và giữ phong thái tự tin xuyên suốt.', en: 'Clear stress, natural intonation, and confident composure.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_282_TO_286: LessonDay[] = [
  ...WEEK_282,
  ...WEEK_283,
  ...WEEK_284,
  ...WEEK_285,
  ...WEEK_286,
];
