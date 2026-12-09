import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_24 = buildWeekLessons({
  weekNumber: 24,
  level: 'Level A1 Daily',
  weekTitleVi: 'Thời tiết, Trang phục & Because / So',
  weekTitleEn: 'Weather, Clothes & Because / So',
  days: [
    {
      dayNumber: 1,
      slug: 'weather-and-clothes',
      title: { vi: 'Từ vựng Thời tiết & Trang phục phù hợp', en: 'Weather & Clothes Vocabulary' },
      subtitle: { vi: 'Sunny, rainy, hot, cold, windy, jacket, umbrella, boots & nghe nhận diện', en: 'Weather adjectives, clothing essentials & blind listening' },
      goal: {
        vi: 'Nghe nhận diện nhanh các kiểu thời tiết và chọn trang phục phù hợp nhất theo mùa.',
        en: 'Recognize weather conditions and match them with everyday clothing items.',
      },
      intro: {
        vi: 'Nói chuyện về thời tiết là cách bắt chuyện thân thiện nhất thế giới! Tuần 24 kết hợp từ vựng thời tiết + quần áo + hai từ nối thần kỳ BECAUSE (vì) và SO (nên) để câu tiếng Anh của bạn tự nhiên và logic hơn hẳn.',
        en: 'Weather is the world’s #1 icebreaker! Week 24 pairs weather and clothes with cause-and-effect connectors: BECAUSE and SO.',
      },
      vocab: [
        { en: 'sunny / cloudy / windy', ipa: '/ˈsʌn.i/ · /ˈklaʊ.di/ · /ˈwɪn.di/', vi: 'nắng / nhiều mây / có gió', example: 'It is sunny and windy today.' },
        { en: 'rainy / humid', ipa: '/ˈreɪ.ni/ · /ˈhjuː.mɪd/', vi: 'có mưa / nóng ẩm', example: 'Ho Chi Minh City is rainy in September.' },
        { en: 'hot / cool / cold', ipa: '/hɑːt/ · /kuːl/ · /koʊld/', vi: 'nóng / mát mẻ / lạnh', example: 'Da Lat is cool at night.' },
        { en: 'jacket / sweater', ipa: '/ˈdʒæk.ɪt/ · /ˈswet̬.ɚ/', vi: 'áo khoác / áo len mỏng', example: 'Bring a light jacket.' },
        { en: 'umbrella / raincoat', ipa: '/ʌmˈbrel.ə/ · /ˈreɪn.koʊt/', vi: 'cái ô (dù) / áo mưa', example: 'Take an umbrella with you!' },
        { en: 'boots / sandals', ipa: '/buːts/ · /ˈsæn.dəlz/', vi: 'giày bốt / dép xăng-đan', example: "She's wearing boots because it's cold." },
      ],
      patterns: [
        {
          en: "It's [hot and sunny] today, so I'm wearing [a T-shirt and sunglasses].",
          vi: 'Hôm nay trời [nắng nóng], nên mình đang mặc [áo thun và đeo kính râm].',
          note: { vi: 'Nhớ luôn có chủ ngữ giả "It is" (It\'s) khi tả thời tiết!', en: 'Always start weather sentences with "It\'s…"' },
        },
      ],
      pronunciation: [
        {
          sound: 'umbrella /ʌmˈbrel.ə/ · humid /ˈhjuː.mɪd/',
          tip: {
            vi: 'Umbrella nhấn âm giữa BRE (ăm-BRE-lơ). Humid bắt đầu bằng /hj/: HIU-mịt.',
            en: 'Stress BRE in um-BREL-uh; start humid with /hj/: HYOO-mid.',
          },
          example: 'umbrella · humid · jacket · boots',
        },
      ],
      audioLines: [
        "It's very hot and sunny today, so I'm wearing a cotton T-shirt and sunglasses.",
        "It looks cloudy and windy outside—don't forget a light jacket!",
        "It's rainy this afternoon, so please take an umbrella or a raincoat.",
        "In Hanoi during winter, it gets cold, so people wear sweaters and warm boots.",
        "In Da Lat, the evenings are cool and comfortable.",
        "I love cool, sunny autumn mornings the most!",
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm câu hỏi kiểm tra thời tiết bên dưới.', en: 'Listen blindly and complete the weather check below.' },
        { vi: 'Nhìn ra ngoài cửa sổ ngay bây giờ và thu âm tả thời tiết + trang phục hôm nay của bạn!', en: 'Look outside right now and record today’s weather + your outfit!' },
      ],
      voicePromptEn: "It's warm and sunny today, so I'm wearing a light T-shirt and sneakers. I love cool, sunny mornings!",
      voicePromptVi: 'Hôm nay trời ấm và có nắng nên mình mặc áo thun nhẹ và giày thể thao. Mình thích nhất sáng trời mát có nắng!',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe dự báo thời tiết 3 thành phố (Hà Nội, Đà Nẵng, TP.HCM) & chép chính tả!',
        en: 'Day 2: 3-City Weather Forecast listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 6 câu trên và nối đúng thời tiết với trang phục:', en: 'Match the weather condition to the right item:' },
        items: [
          {
            id: 'w24d1-q1',
            question: { vi: 'Chiều nay trời thế nào và người nói khuyên mang gì?', en: 'What is the weather this afternoon, and what should you bring?' },
            options: ['Trời nắng nóng → mang kính râm', 'Trời mưa → mang ô hoặc áo mưa', 'Trời lạnh → mang áo len'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "It\'s rainy this afternoon, so please take an umbrella or a raincoat."', en: 'Rainy → bring an umbrella or raincoat.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'weather-forecast-listening',
      title: { vi: 'Dự báo thời tiết 3 thành phố (Nghe sâu & Chép chính tả)', en: '3-City Weather Forecast (Listening & Dictation)' },
      subtitle: { vi: 'Nghe bắt nhiệt độ & thời tiết tại Hà Nội, Đà Nẵng, TP.HCM + chép 5 câu', en: 'Catch temperatures & conditions across 3 cities + dictation' },
      goal: {
        vi: 'Nghe hiểu bản tin dự báo thời tiết ngắn gồm nhiệt độ (°C) và lời khuyên trang phục.',
        en: 'Understand a 3-city weather report with temperatures and packing tips.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện nghe như xem bản tin dự báo thời tiết buổi sáng thật! Lần 1 nghe không nhìn chữ để bắt xem Hà Nội, Đà Nẵng và TP.HCM hôm nay bao nhiêu độ và trời thế nào nhé.',
        en: 'Listen to a crisp morning weather broadcast for Hanoi, Da Nang, and Ho Chi Minh City—catch every city’s weather blindly first!',
      },
      vocab: [
        { en: 'degrees (Celsius)', ipa: '/dɪˈɡriːz/', vi: 'độ (C)', example: "It's twenty-eight degrees today." },
        { en: 'heavy rain / light rain', ipa: '/ˈhev.i reɪn/ · /laɪt reɪn/', vi: 'mưa to / mưa nhẹ', example: 'Expect light rain this evening.' },
        { en: 'forecast', ipa: '/ˈfɔːr.kæst/', vi: 'dự báo thời tiết', example: 'Let me check the weather forecast.' },
        { en: 'dry / wet', ipa: '/draɪ/ · /wet/', vi: 'khô ráo / ẩm ướt', example: 'The morning will stay dry.' },
      ],
      patterns: [
        {
          en: "It's going to be [sunny / rainy] and around [28 degrees].",
          vi: 'Trời sẽ [nắng / mưa] và vào khoảng [28 độ].',
          note: { vi: 'Cụm "It\'s going to..." (sắp / sẽ dựa trên dự báo) dùng siêu phổ biến khi nói thời tiết!', en: '"It\'s going to..." is the #1 phrase for weather forecasts!' },
        },
      ],
      pronunciation: [
        {
          sound: 'degrees /dɪˈɡriːz/ · forecast /ˈfɔːr.kæst/',
          tip: {
            vi: 'Degrees nhấn âm 2 (đi-GRÍZ, âm /z/ cuối). Forecast nhấn âm đầu FO-kást.',
            en: 'di-GREEZ (stress 2nd beat); FOR-kast (stress 1st beat).',
          },
          example: 'twenty-five degrees · weather forecast',
        },
      ],
      audioLines: [
        'Good morning! Here is your weekend weather forecast across Vietnam.',
        'In Hanoi, it is going to be cool and cloudy, around nineteen degrees, so bring a warm jacket.',
        'In Da Nang, it will be sunny and breezy at twenty-six degrees—perfect weather for the beach!',
        'In Ho Chi Minh City, it is hot and humid at thirty-three degrees in the morning.',
        'However, expect light rain after four PM, so keep an umbrella in your bag.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và hoàn thành câu hỏi kiểm tra dự báo bên dưới.', en: 'Listen twice blindly and finish the forecast quiz below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi đối chiếu script.', en: 'Dictate lines 1–5 and check against the script.' },
      ],
      voicePromptEn: 'In Hanoi, it is going to be cool around nineteen degrees. In Da Nang, it is sunny at twenty-six degrees. In Ho Chi Minh City, it is hot with light rain in the afternoon.',
      voicePromptVi: 'Hà Nội trời mát khoảng 19 độ. Đà Nẵng nắng đẹp 26 độ. TP.HCM trời nóng và có mưa nhẹ buổi chiều.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nối câu nguyên nhân – kết quả cực chuẩn với BECAUSE và SO!',
        en: 'Day 3: Mastering Cause & Effect with BECAUSE vs SO!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra bản tin dự báo thời tiết 3 thành phố:', en: 'Verify the 3-city forecast details:' },
        items: [
          {
            id: 'w24d2-q1',
            question: { vi: 'Thành phố nào có thời tiết nắng và gió nhẹ 26°C, lý tưởng để đi biển?', en: 'Which city will be sunny and breezy at 26°C?' },
            options: ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "In Da Nang, it will be sunny and breezy at twenty-six degrees."', en: 'Da Nang at 26 degrees.' },
          },
          {
            id: 'w24d2-q2',
            question: { vi: 'Tại TP. Hồ Chí Minh, mưa nhẹ được dự báo vào lúc nào?', en: 'When is light rain expected in Ho Chi Minh City?' },
            options: ['Sáng sớm', 'Giữa trưa', 'Sau 4 giờ chiều'],
            correctIndex: 2,
            explanation: { vi: 'Câu 5 nói: "expect light rain after four PM."', en: 'After 4 PM.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'because-vs-so-going-to',
      title: { vi: 'Nối câu chuẩn Mỹ: Because vs So & Going to', en: 'Cause & Effect: Because vs So & Going to' },
      subtitle: { vi: 'Quy tắc vàng: KHÔNG BAO GIỜ dùng cả "Because" lẫn "So" trong cùng 1 câu!', en: 'Golden rule: Pick EITHER because OR so—never both together!' },
      goal: {
        vi: 'Nối câu nguyên nhân–kết quả tự nhiên bằng because hoặc so mà không bao giờ mắc lỗi "Because... so..." của người Việt.',
        en: 'Connect ideas cleanly with because or so (never "Because…, so…").',
      },
      intro: {
        vi: 'Trong tiếng Việt ta hay nói "VÌ trời mưa NÊN mình ở nhà", nhưng trong tiếng Anh BẮT BUỘC chỉ chọn 1 trong 2 từ thôi nhé! Hoặc "It\'s raining, SO I\'m staying home", hoặc "I\'m staying home BECAUSE it\'s raining" — tuyệt đối không kẹp cả hai!',
        en: 'Vietnamese pairs "vì… nên…", but English uses ONLY ONE! Either "It\'s raining, SO I\'m staying home" OR "I\'m staying home BECAUSE it\'s raining".',
      },
      vocab: [
        { en: 'because', ipa: '/bɪˈkɑːz/', vi: 'bởi vì (đứng trước nguyên nhân)', example: "I'm carrying an umbrella because it's going to rain." },
        { en: 'so', ipa: '/soʊ/', vi: 'nên / vì vậy (đứng trước kết quả)', example: "It's going to rain, so I'm carrying an umbrella." },
        { en: "it's going to rain", ipa: '/ɪts ˈɡoʊ.ɪŋ tuː reɪn/', vi: 'trời sắp mưa rồi', example: "Look at those dark clouds—it's going to rain!" },
      ],
      patterns: [
        {
          template: '[Result] because [reason]. ↔ [Reason], so [result].',
          en: "I'm staying home because it's raining. It's raining, so I'm staying home.",
          vi: 'Mình ở nhà vì trời đang mưa. Trời đang mưa nên mình ở nhà.',
          note: {
            vi: 'Đảo hai cách nói linh hoạt (chỉ chọn BECAUSE hoặc SO, không dùng cả hai chung 1 câu!).',
            en: 'Use either BECAUSE or SO—never both in the same sentence!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'going to → /ˈɡʌn.ə/ (khi nghe)',
          tip: {
            vi: 'Khi nói nhanh, người Mỹ đọc "going to rain" thành "gonna rain" — bạn có thể nói "going to" cho rõ, nhưng hãy tập tai nghe nhận ra "gonna" nhé!',
            en: 'US speakers often say "gonna rain" in casual speech.',
          },
          example: "It's going to rain, so let's stay indoors!",
        },
      ],
      audioLines: [
        "It's cold outside, so I'm wearing a warm sweater.",
        "I'm wearing a warm sweater because it's cold outside.",
        "Look at those dark clouds—it's going to rain, so take an umbrella.",
        "We're staying indoors today because there is heavy rain.",
        "It's sunny and cool this morning, so let's walk to the café!",
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu hỏi kiểm tra because / so bên dưới.', en: 'Listen and finish the because/so check below.' },
        { vi: 'Thu âm nói 1 ý theo cả 2 cách: 1 câu dùng SO và 1 câu dùng BECAUSE!', en: 'Record the same idea twice: once with SO, once with BECAUSE!' },
      ],
      voicePromptEn: "It's going to rain this afternoon, so I'm taking an umbrella. I'm wearing a light jacket because it's windy.",
      voicePromptVi: 'Chiều nay trời sắp mưa nên mình mang theo ô. Mình mặc áo khoác nhẹ vì trời có gió.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp phản xạ 6 giây về thời tiết, trang phục & lý do!',
        en: 'Day 4: 6-second Weather & Outfit Q&A!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu nối nguyên nhân – kết quả ĐÚNG 100% tiếng Anh:', en: 'Pick the 100% accurate cause-and-effect sentence:' },
        items: [
          {
            id: 'w24d3-q1',
            question: { vi: 'Muốn nói "Vì trời lạnh nên mình đang mặc áo khoác ấm":', en: 'How do you naturally say "Because it’s cold, I’m wearing a warm jacket"?' },
            options: [
              "Because it's cold, so I'm wearing a warm jacket.",
              "It's cold, so I'm wearing a warm jacket.",
              "So it's cold, because I'm wearing a warm jacket.",
            ],
            correctIndex: 1,
            explanation: { vi: 'Chỉ dùng 1 từ nối duy nhất: "It\'s cold, so..." hoặc "I\'m wearing... because it\'s cold."', en: 'Never combine "because" and "so" in the same sentence!' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'weather-outfit-qa-6s',
      title: { vi: 'Hỏi–Đáp Thời tiết & Trang phục (6 giây)', en: 'Weather & Outfit Q&A (6s Pauses)' },
      subtitle: { vi: "What's the weather like? · What are you wearing? · Why?", en: 'Natural weather small talk with 6s pauses' },
      goal: {
        vi: 'Phản xạ ngay câu hỏi "What\'s the weather like?" (không nhầm với "like = thích") và trả lời kèm trang phục.',
        en: 'Answer "What\'s the weather like?" smoothly along with clothing choices.',
      },
      intro: {
        vi: 'Lưu ý thú vị: trong câu "What\'s the weather like?", từ "like" KHÔNG có nghĩa là "thích", mà nghĩa là "như thế nào"! Nên đừng trả lời "I like sunny", hãy trả lời "It\'s warm and sunny!" nhé.',
        en: 'Watch out: in "What\'s the weather like?", "like" means "how is it"—answer with "It\'s warm and sunny!"',
      },
      vocab: [
        { en: "What's the weather like?", ipa: '/wʌts ðə ˈweð.ɚ laɪk/', vi: 'Thời tiết thế nào?', example: "What's the weather like in Da Nang today?" },
        { en: 'favorite season', ipa: '/ˈfeɪ.vər.ɪt ˈsiː.zən/', vi: 'mùa yêu thích nhất', example: 'My favorite season is autumn.' },
        { en: 'dry season / rainy season', ipa: '/draɪ/ · /ˈreɪ.ni ˈsiː.zən/', vi: 'mùa khô / mùa mưa', example: 'South Vietnam has two seasons: dry and rainy.' },
      ],
      patterns: [
        {
          en: "What's the weather like today? — It's [warm and breezy].",
          vi: 'Hôm nay thời tiết thế nào? — Trời [ấm và có gió nhẹ].',
          note: { vi: 'Rất tự nhiên khi mở đầu cuộc họp online với đồng nghiệp ở thành phố/quốc gia khác!', en: 'The #1 warm icebreaker on international video calls!' },
        },
      ],
      pronunciation: [
        {
          sound: 'weather /ˈweð.ɚ/ · season /ˈsiː.zən/',
          tip: {
            vi: 'Đọc rõ âm /ð/ trong weather (OE-đơ) và âm /z/ trong season (SI-zần).',
            en: 'Voiced /ð/ in WE-ther; voiced /z/ in SEE-zun.',
          },
          example: "What's the weather like? · rainy season",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Câu hỏi 1', text: "What's the weather like in your city today?", pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 2', text: 'What are you wearing today, and why?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 3', text: 'What is your favorite season or kind of weather?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 4', text: 'What do you usually do when it rains heavily?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 5', text: 'Do you always carry an umbrella or raincoat during the rainy season?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây, nhớ dùng because hoặc so (chỉ chọn 1 từ!).', en: 'Answer every 6s pause using because or so accurately.' },
        { vi: 'Thu âm 3 câu trả lời về thời tiết thành phố bạn và mùa bạn yêu thích nhất.', en: 'Record 3 answers about your city’s weather and favorite season.' },
      ],
      voicePromptEn: "Today it's warm and sunny in my city, so I'm wearing a light shirt. My favorite season is autumn because the air is cool and fresh.",
      voicePromptVi: 'Hôm nay thành phố mình ấm và có nắng nên mình mặc áo nhẹ. Mình thích mùa thu nhất vì không khí mát và trong lành.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói mẫu 1 phút về Thời tiết hôm nay & Trang phục của bạn!',
        en: 'Day 5: 1-minute talk on Today’s Weather, Seasons & Outfit!',
      },
    },
    {
      dayNumber: 5,
      slug: 'weather-outfit-1-min',
      title: { vi: 'Kể về Thời tiết thành phố & Trang phục (1 phút)', en: "My City's Weather & Outfit (1 Minute)" },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Hôm nay → Trang phục → 2 mùa trong năm → Mùa yêu thích', en: '2-speed model: Today → Outfit → Seasons → Favorite weather' },
      goal: {
        vi: 'Nói trôi chảy 1 phút về thời tiết nơi bạn sống, cách chọn trang phục và lý do yêu thích không cần nhìn chữ.',
        en: 'Deliver a smooth 1-minute talk about local weather and outfits unscripted.',
      },
      intro: {
        vi: 'Khi bạn bè quốc tế chuẩn bị sang Việt Nam du lịch, họ luôn hỏi: "Thời tiết bên bạn sao, mình nên mang đồ gì?" Bài nói 1 phút hôm nay giúp bạn tư vấn cực chuẩn luôn!',
        en: 'Next time an overseas friend visits Vietnam, this 1-minute talk lets you tell them exactly what weather to expect and what to pack!',
      },
      vocab: [
        { en: 'pack light clothes', ipa: '/pæk laɪt kloʊðz/', vi: 'mang quần áo mỏng nhẹ', example: 'You should pack light clothes.' },
        { en: 'sudden rain', ipa: '/ˈsʌd.ən reɪn/', vi: 'cơn mưa bất chợt', example: 'Sometimes there is sudden rain in the afternoon.' },
      ],
      patterns: [
        {
          en: 'In my city, it is usually [warm], so you should pack [light clothes and an umbrella].',
          vi: 'Ở thành phố mình trời thường [ấm], nên bạn nên mang [đồ mỏng nhẹ và một chiếc ô].',
          note: { vi: 'Đưa lời khuyên nhẹ nhàng bằng "you should..." cực kỳ thân thiện!', en: '"You should..." gives warm, helpful travel advice!' },
        },
      ],
      pronunciation: [
        {
          sound: 'clothes /kloʊðz/',
          tip: {
            vi: 'Từ clothes chỉ đọc 1 âm tiết gọn là /kloʊz/ (giống "close" đóng cửa), KHÔNG đọc 2 âm "cờ-lâu-địt" nhé!',
            en: 'One smooth syllable: /kloʊz/ (never two syllables!).',
          },
          example: 'light clothes · sudden rain',
        },
      ],
      audioLines: [
        'Today in Ho Chi Minh City, the weather is warm and sunny at around thirty-one degrees.',
        "It feels a little humid, so I'm wearing a cotton T-shirt, light pants, and comfortable sneakers.",
        'Our city has two main seasons: the dry season and the rainy season.',
        'During the rainy season, there is often sudden rain in the afternoon, so I always carry a small umbrella.',
        "My favorite kind of weather is cool, breezy mornings in December because it's great for walking and drinking coffee outside.",
        'If you visit my city, pack light clothes and sunglasses—you will love it!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x), nhớ đọc gọn 1 nhịp từ "clothes"!', en: 'Shadow at 0.85x and 1.0x, keeping "clothes" one crisp syllable!' },
        { vi: 'Thu âm bài nói 1 phút về thời tiết thành phố bạn và lời khuyên mang đồ cho bạn bè!', en: 'Record your 1-minute local weather & packing talk!' },
      ],
      voicePromptEn: "Today it's warm and sunny in my city, so I'm wearing light clothes. My favorite weather is cool mornings because I love walking outside. If you visit, pack light clothes and an umbrella!",
      voicePromptVi: 'Hôm nay trời ấm và nắng nên mình mặc đồ nhẹ. Mình thích nhất sáng mát mẻ vì thích đi bộ. Nếu bạn ghé thăm, nhớ mang đồ nhẹ và ô nhé!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh Thời tiết & Because/So!',
        en: 'Day 6: Weather & Because/So Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'weather-because-so-drill',
      title: { vi: 'Luyện phản xạ nhanh: Thời tiết & Because/So', en: 'Speed Drill: Weather & Because/So' },
      subtitle: { vi: 'Nối câu nguyên nhân–kết quả thật mượt trong vòng 4 giây', en: '5 rapid weather & outfit prompts with because / so' },
      goal: {
        vi: 'Phản xạ đúng ngữ pháp với because hoặc so trong 4 giây — tuyệt đối không nói "because... so..."!',
        en: 'Respond rapidly using because OR so cleanly every time.',
      },
      intro: {
        vi: 'Bài tập "cai nghiện" lỗi Because... so... trong 5 phút! Bấm chạy Speed Drill và trả lời thật mượt bằng đúng 1 từ nối mỗi câu nhé.',
        en: 'Break the "because… so…" habit for good! Answer each prompt smoothly with just ONE connector.',
      },
      vocab: [
        { en: 'stay indoors', ipa: '/steɪ ɪnˈdɔːrz/', vi: 'ở trong nhà', example: "It's pouring, so let's stay indoors." },
      ],
      patterns: [
        {
          en: "It's going to rain, so let's [go to a cozy café].",
          vi: 'Trời sắp mưa rồi, nên mình [vào quán cà phê ấm cúng] đi!',
          note: { vi: 'Chốt kế hoạch linh hoạt theo thời tiết cực tự nhiên!', en: 'Natural way to adapt plans to the weather!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp dừng nhẹ trước "so"',
          tip: {
            vi: 'Nghỉ 1 nhịp ngắn trước "so" để hai vế rõ ràng: "It\'s cold today, // so I\'m wearing a sweater."',
            en: 'Pause lightly before "so" to separate cause and result cleanly.',
          },
          example: "It's raining, // so let's take a taxi.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Bạn bè', text: "What's the weather like outside right now?", pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Bạn bè', text: 'Why are you carrying an umbrella today?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Bạn bè', text: "It's going to rain this afternoon—what should we do?", pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Bạn bè', text: 'What should I pack for a trip to Vietnam?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Bạn bè', text: 'What is your favorite season, and why?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm lại 3 câu sử dụng linh hoạt cả because và so.', en: 'Record 3 lines mixing because and so accurately.' },
      ],
      voicePromptEn: "I'm carrying an umbrella because it's going to rain. It's rainy outside, so let's go to a cozy café indoors!",
      voicePromptVi: 'Mình mang ô vì trời sắp mưa. Ngoài trời đang mưa nên mình vào quán cà phê ấm cúng đi!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai lên kế hoạch cuối tuần theo dự báo thời tiết cùng Chloe!',
        en: 'Day 7: Weather-Based Weekend Planning Role-Play with Chloe!',
      },
      speedDrill: [
        {
          id: 'w24-sd-1',
          promptEn: "What's the weather like today?",
          promptVi: 'Hôm nay thời tiết thế nào?',
          sampleAnswerEn: "It's hot and sunny, so I'm wearing light clothes.",
          sampleAnswerVi: 'Trời nắng nóng nên mình đang mặc đồ mỏng nhẹ.',
          targetSeconds: 4,
        },
        {
          id: 'w24-sd-2',
          promptEn: 'Why are you wearing a jacket today?',
          promptVi: 'Sao hôm nay bạn mặc áo khoác thế?',
          sampleAnswerEn: "Because it's cool and windy outside!",
          sampleAnswerVi: 'Vì bên ngoài trời mát và có gió!',
          targetSeconds: 4,
        },
        {
          id: 'w24-sd-3',
          promptEn: "Look at the sky—it's going to rain! Should we walk or take a taxi?",
          promptVi: 'Nhìn trời kìa—sắp mưa rồi! Mình đi bộ hay đi taxi?',
          sampleAnswerEn: "It's going to rain, so let's take a taxi!",
          sampleAnswerVi: 'Trời sắp mưa rồi nên mình đi taxi đi!',
          targetSeconds: 4,
        },
        {
          id: 'w24-sd-4',
          promptEn: 'What should I pack for a trip to your city?',
          promptVi: 'Đi du lịch thành phố bạn thì mình nên mang đồ gì?',
          sampleAnswerEn: 'Pack light clothes, sunglasses, and a small umbrella because it sometimes rains.',
          sampleAnswerVi: 'Mang đồ mỏng, kính râm và một cái ô nhỏ vì thỉnh thoảng có mưa.',
          targetSeconds: 5,
        },
        {
          id: 'w24-sd-5',
          promptEn: 'What is your favorite season?',
          promptVi: 'Bạn thích mùa nào nhất?',
          sampleAnswerEn: "I love autumn because the weather is cool and comfortable.",
          sampleAnswerVi: 'Mình thích mùa thu vì trời mát mẻ và dễ chịu.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'weekend-weather-roleplay',
      title: { vi: 'Đóng vai: Lên kế hoạch cuối tuần theo thời tiết', en: 'Role-Play: Planning a Weekend by the Weather' },
      subtitle: { vi: 'Xem dự báo mưa/nắng để đổi lịch đi chơi & chuẩn bị đồ cùng Chloe', en: 'Check the forecast & adapt weekend plans with Chloe' },
      goal: {
        vi: 'Bàn kế hoạch cuối tuần linh hoạt dựa trên dự báo thời tiết, dùng chuẩn because/so và từ vựng trang phục.',
        en: 'Adjust weekend plans naturally around the forecast using because/so.',
      },
      intro: {
        vi: 'Bạn và Chloe định cuối tuần này đi dạo công viên chụp ảnh, nhưng dự báo thời tiết chiều thứ Bảy lại có mưa! Hãy nhập vai bàn cách đổi lịch siêu hợp lý với Chloe và chấm điểm Tuần 24 nhé.',
        en: 'You and Chloe planned a park walk, but Saturday afternoon’s forecast calls for rain! Adapt your plans smoothly and score Week 24!',
      },
      vocab: [
        { en: 'plan B', ipa: '/plæn biː/', vi: 'phương án dự phòng (kế hoạch B)', example: 'Good idea—let’s have a plan B!' },
      ],
      patterns: [
        {
          en: "Let's go in the morning because it's sunny, and if it rains, we can [go to a café].",
          vi: 'Mình đi buổi sáng vì trời nắng, còn nếu mưa thì tụi mình [vào quán cà phê].',
          note: { vi: 'Câu đề xuất siêu tinh tế và thực tế!', en: 'Thoughtful, realistic planning sentence!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngữ điệu nhiệt tình lên kế hoạch',
          tip: {
            vi: 'Đọc hào hứng ở "Sounds like a great plan!" và rõ từ khóa SUNNY / RAINY / JACKET.',
            en: 'Keep an upbeat tone on "Sounds like a great plan!"',
          },
          example: 'Sounds like a great plan!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Hey! Did you check the weather forecast for Saturday?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Yes! It's going to be sunny in the morning, but rainy after 3 PM." },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Oh, good thing you checked! What should we do?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Let's walk in the park at 9 AM because it's cool, and bring an umbrella just in case!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play lên kế hoạch cùng Chloe.', en: 'Complete the Weekend Planning Role-Play with Chloe.' },
        { vi: 'Tự chấm điểm Tuần 24 — tuần sau là CHECKPOINT 2 tổng kết toàn bộ 25 tuần đã học!', en: 'Complete the Week 24 rubric—Checkpoint 2 is next!' },
      ],
      voicePromptEn: "Saturday morning is going to be sunny, so let's go to the park early! Bring a light jacket and an umbrella because it might rain in the afternoon.",
      voicePromptVi: 'Sáng thứ Bảy trời sẽ nắng nên mình đi công viên sớm nhé! Nhớ mang áo khoác nhẹ và ô vì chiều có thể mưa.',
      nextDayTeaser: {
        vi: 'Tuần 25: CHECKPOINT 2 — Ôn sâu Tuần 20–24 & Đánh giá bước tiến từ Checkpoint 1!',
        en: 'Week 25: CHECKPOINT 2 — Weeks 20–24 Review & Progress Test!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn và Chloe đang bàn kế hoạch đi chơi thứ Bảy sau khi xem dự báo thời tiết (sáng nắng mát, chiều có mưa).',
          en: 'You and Chloe plan Saturday after checking the forecast (cool sunny morning, rainy afternoon).',
        },
        partnerName: 'Chloe',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! Are you excited for Saturday? Did you check the weather forecast?',
            vi: 'Này! Háo hức cho thứ Bảy chưa? Bạn xem dự báo thời tiết chưa?',
          },
          {
            speaker: 'learner',
            en: "Yes, I did! It's going to be sunny and cool in the morning, but rainy in the afternoon.",
            vi: 'Xem rồi! Sáng trời sẽ nắng và mát, nhưng chiều sẽ có mưa.',
            hint: { vi: 'Báo dự báo sáng + chiều với "It\'s going to be..."', en: 'Report morning + afternoon weather' },
          },
          {
            speaker: 'partner',
            en: 'Oh, good to know! Should we still go to the park to take photos?',
            vi: 'Ồ may quá biết trước! Tụi mình vẫn ra công viên chụp ảnh chứ?',
          },
          {
            speaker: 'learner',
            en: "Yes! Let's go early at 9 AM because the weather is nice, and if it rains later, we can go to a cozy café.",
            vi: 'Đi chứ! Mình đi sớm lúc 9 giờ sáng vì trời đẹp, còn chiều mưa thì vào quán cà phê ấm cúng.',
            hint: { vi: 'Dùng because/so + kế hoạch B', en: 'Use because/so + indoor plan B' },
          },
          {
            speaker: 'partner',
            en: 'Love that plan B! What should I wear and bring?',
            vi: 'Thích kế hoạch B đó quá! Mình nên mặc gì và mang gì theo nhỉ?',
          },
          {
            speaker: 'learner',
            en: "Wear comfortable sneakers and light clothes, and bring a small umbrella because of the afternoon rain.",
            vi: 'Mặc đồ mỏng nhẹ, giày thể thao êm và mang theo một chiếc ô nhỏ phòng mưa chiều nhé.',
            hint: { vi: 'Gợi ý trang phục + ô/áo khoác nhẹ', en: 'Suggest clothes + umbrella/jacket' },
          },
          {
            speaker: 'partner',
            en: 'Sounds like a great plan! See you Saturday at nine!',
            vi: 'Nghe kế hoạch tuyệt quá! Hẹn gặp bạn 9 giờ sáng thứ Bảy nhé!',
          },
          {
            speaker: 'learner',
            en: 'See you then, Chloe!',
            vi: 'Hẹn gặp bạn lúc đó nhé, Chloe!',
          },
        ],
      },
    },
  ],
});

const WEEK_25 = buildWeekLessons({
  weekNumber: 25,
  level: 'Level A1 Daily',
  weekTitleVi: 'Checkpoint 2 — Ôn tập & Kiểm tra Tuần 20–24',
  weekTitleEn: 'Checkpoint 2 — Weeks 20–24 Review & Test',
  days: [
    {
      dayNumber: 1,
      slug: 'cp2-shadow-tricky-audio',
      title: { vi: 'Nghe & Nhại lại 5 mẫu âm hay vấp (Tuần 20–24)', en: 'Re-Listen & Shadow Tricky Sounds (W20–W24)' },
      subtitle: { vi: 'Chốt chuẩn /kən/ vs /kænt/, -ing, clothes (1 nhịp), because/so & chỉ đường', en: 'Polish can/can’t, -ing, clothes, because/so & directions' },
      goal: {
        vi: 'Nhại mượt ở tốc độ tự nhiên 5 câu tổng hợp đặc trưng nhất của Tuần 20–24.',
        en: 'Shadow 5 signature natural-speed sentences spanning Weeks 20–24.',
      },
      intro: {
        vi: 'CHÀO MỪNG BẠN ĐẾN VỚI CHECKPOINT 2 (TUẦN 25)! Bạn đã hoàn thành trọn vẹn 25 tuần học tiếng Anh liên tục — từ con số 0 giờ đã chỉ đường ngoài phố, phỏng vấn năng lực, kể sở thích, gọi video call và bàn chuyện thời tiết cực mượt! Ngày 1 mình cùng đánh bóng phát âm 5 câu đại diện nhé.',
        en: 'Welcome to CHECKPOINT 2 (Week 25)! Let’s polish pronunciation and rhythm across Weeks 20–24 before your progress test!',
      },
      vocab: [
        { en: "can / can't", ipa: '/kən/ · /kænt/', vi: 'có thể (lướt) / không thể (nhấn)', example: "I can use Excel, but I can't drive yet." },
        { en: 'enjoy + V-ing', ipa: '/ɪnˈdʒɔɪ/', vi: 'rất thích làm gì', example: 'I enjoy reading books and traveling.' },
        { en: 'clothes / weather', ipa: '/kloʊðz/ · /ˈweð.ɚ/', vi: 'quần áo (1 nhịp) / thời tiết', example: 'Pack light clothes for warm weather.' },
      ],
      patterns: [
        {
          en: "I can use Excel well, and I enjoy reading books because it helps clear my mind.",
          vi: 'Mình dùng Excel tốt và rất thích đọc sách vì giúp đầu óc nhẹ nhõm.',
          note: {
            vi: 'So sánh bản thu âm hôm nay với Tuần 13 hoặc Tuần 19 — bạn sẽ thấy giọng mình tự nhiên hơn rõ rệt!',
            en: 'Compare today’s recording with Week 13 or Week 19—stay relaxed, clear, and natural!',
          },
        },
      ],
      pronunciation: [
        {
          sound: '5 điểm vàng phát âm W20–W24',
          tip: {
            vi: '1) across from · 2) I kən SWIM vs I KÆNT swim · 3) đuôi -ing nhẹ mũi · 4) I\'m / She\'s / They\'re · 5) clothes = 1 nhịp.',
            en: 'Check: across from, weak/strong can/can’t, smooth -ing, contractions, 1-beat clothes.',
          },
          example: "I can swim · I can't drive · light clothes",
        },
      ],
      audioLines: [
        "Go straight for two blocks, turn left at the bank, and it's across from the park—you can't miss it!",
        "At work I can use Excel and write English emails, and I'm a fast learner.",
        'In my free time, I enjoy reading books and playing badminton because it helps clear my mind.',
        "I usually work at the office, but right now I'm sitting at a café and relaxing.",
        "It's going to rain this afternoon, so I'm wearing a light jacket and carrying an umbrella.",
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 5 câu trên ở tốc độ 1.0x (mỗi câu 2 lượt).', en: 'Shadow all 5 sentences twice at 1.0x speed.' },
        { vi: 'Thu âm đọc trọn 5 câu rồi nghe lại kiểm tra độ mượt.', en: 'Record all 5 lines and listen back to your progress.' },
      ],
      voicePromptEn: "Turn left at the bank—you can't miss it. I can use Excel well. I enjoy reading books because it helps me relax. It's going to rain, so I'm carrying an umbrella.",
      voicePromptVi: 'Rẽ trái ở ngân hàng—dễ thấy lắm. Mình dùng Excel tốt. Mình thích đọc sách vì giúp thư giãn. Trời sắp mưa nên mình mang theo ô.',
      nextDayTeaser: {
        vi: 'Ngày 2: Tổng ôn kho cụm từ vàng Tuần 20–24!',
        en: 'Day 2: Core Vocabulary & Chunks Review (W20–W24)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cp2-vocab-chunk-review',
      title: { vi: 'Tổng ôn Từ vựng & Cụm câu vàng (Tuần 20–24)', en: 'Core Chunks Review (W20–W24)' },
      subtitle: { vi: 'Chỉ đường · Kỹ năng · Sở thích · Ngay lúc này · Thời tiết & Trang phục', en: 'Connect all 5 topics into effortless daily chunks' },
      goal: {
        vi: 'Gợi nhớ chủ động các cụm giao tiếp thực tế nhất từ Tuần 20 đến Tuần 24.',
        en: 'Actively recall and combine high-value chunks across Weeks 20–24.',
      },
      intro: {
        vi: 'Hôm nay mình xâu chuỗi những cụm "đáng tiền" nhất của 5 tuần vừa rồi: "on foot", "It takes about…", "fast learner", "clear my mind", "on my way", "plan B" — nghe là thấy chuẩn tiếng Anh hiện đại!',
        en: 'Refresh the coolest modern expressions from the last 5 weeks—on foot, fast learner, clear my mind, on my way, plan B!',
      },
      vocab: [
        { en: 'on foot / across from', ipa: '/ɑːn fʊt/ · /əˈkrɑːs frʌm/', vi: 'đi bộ / đối diện bên kia đường (W20)', example: 'It takes 8 minutes on foot.' },
        { en: 'fast learner / work in a team', ipa: '/fæst ˈlɝː.nɚ/', vi: 'học nhanh / làm việc nhóm (W21)', example: "I'm a fast learner." },
        { en: 'clear my mind / quality time', ipa: '/klɪr maɪ maɪnd/', vi: 'nhẹ đầu óc / thời gian chất lượng (W22)', example: 'Reading helps clear my mind.' },
        { en: 'on my way / plan B', ipa: '/ɑːn maɪ weɪ/ · /plæn biː/', vi: 'đang trên đường tới / kế hoạch B (W23–24)', example: "I'm on my way! Let's have a plan B." },
      ],
      patterns: [
        {
          en: "It's sunny today, so I'm going to the café on foot to clear my mind.",
          vi: 'Hôm nay trời nắng nên mình đi bộ ra quán cà phê cho nhẹ đầu óc.',
          note: {
            vi: 'Ghép 2 cụm từ 2 tuần khác nhau vào cùng 1 câu để tăng độ linh hoạt — đó chính là dấu hiệu bạn thực sự làm chủ tiếng Anh!',
            en: 'Freely remixing chunks across topics is the true sign of speaking fluency!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp nối cụm mượt mà',
          tip: {
            vi: 'Đọc mỗi cụm trọn hơi: "it-takes-about", "clear-my-mind", "on-my-way".',
            en: 'Say each chunk in one smooth breath group.',
          },
          example: "I'm on my way on foot!",
        },
      ],
      audioLines: [
        "It's a cool, sunny Saturday morning, so I'm walking to the park on foot.",
        'It only takes about ten minutes—just turn left at the corner and walk past the bank.',
        'I love jogging outside because it helps clear my mind after a busy week.',
        "Right now, I'm listening to an English podcast because I want to improve my skills.",
        "If it rains later, my plan B is sitting at a cozy café and reading a good book!",
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhại theo độ kết nối siêu tự nhiên giữa các chủ đề.', en: 'Listen twice and shadow the seamless multi-topic flow.' },
        { vi: 'Tự ghép 3 cụm yêu thích của bạn thành 2 câu thật rồi thu âm nhé!', en: 'Combine 3 favorite chunks into 2 original sentences and record!' },
      ],
      voicePromptEn: "It's sunny today, so I'm walking to the café on foot. I enjoy listening to podcasts because it helps clear my mind!",
      voicePromptVi: 'Hôm nay trời nắng nên mình đi bộ ra quán cà phê. Mình thích nghe podcast vì giúp đầu óc nhẹ nhõm!',
      nextDayTeaser: {
        vi: 'Ngày 3: Bài kiểm tra Nghe hiểu tự chấm Checkpoint 2 (Tuần 20–24)!',
        en: 'Day 3: Checkpoint 2 Self-Graded Listening Test!',
      },
    },
    {
      dayNumber: 3,
      slug: 'cp2-listening-test',
      title: { vi: 'Bài kiểm tra Nghe hiểu Checkpoint 2', en: 'Checkpoint 2: Listening Comprehension Test' },
      subtitle: { vi: 'Nghe trọn đoạn kể cuối tuần của Minh & kiểm tra 4 câu không nhìn chữ', en: 'Full 4-question listening test spanning Weeks 20–24' },
      goal: {
        vi: 'Nghe hiểu trọn vẹn một đoạn nói tốc độ tự nhiên kết hợp 5 chủ đề Tuần 20–24 và đạt ≥ 3/4 câu đúng.',
        en: 'Understand a natural-speed 5-topic audio story and score 3+/4.',
      },
      intro: {
        vi: 'Đến giờ kiểm tra đôi tai ở Checkpoint 2! Hãy nghe tin nhắn thoại của anh Minh kể về chuyến đi cuối tuần tới Đà Nẵng 2 lần KHÔNG nhìn chữ trước, rồi trả lời 4 câu hỏi bên dưới nhé.',
        en: 'Time for your Checkpoint 2 ear test! Listen twice to Minh’s voice message from Da Nang WITHOUT peeking, then answer all 4 questions.',
      },
      vocab: [
        { en: 'voice message', ipa: '/vɔɪs ˈmes.ɪdʒ/', vi: 'tin nhắn thoại', example: 'Listen to Minh’s voice message.' },
      ],
      patterns: [
        {
          en: "Right now I'm relaxing in Da Nang, and the weather is sunny and breezy.",
          vi: 'Ngay lúc này mình đang thư giãn ở Đà Nẵng và trời nắng có gió nhẹ.',
          note: {
            vi: 'Nghe bắt 4 lớp thông tin: Đang ở đâu/làm gì · Đường đi · Khả năng/Sở thích · Thời tiết. Hoàn thành đủ 4 câu hỏi trước khi mở script nhé!',
            en: 'Track 4 layers while listening: current action, directions, skills/hobbies, and weather.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Luyện nghe tốc độ thật 0.95x–1.0x',
          tip: {
            vi: 'Thử giữ tốc độ chuẩn 1.0x ở bài test này để đo đúng năng lực thực tế của bạn!',
            en: 'Keep speed at 1.0x for an accurate real-world listening check!',
          },
          example: 'Checkpoint 2 Listening Check',
        },
      ],
      audioLines: [
        "Hey! Right now I'm sitting on a balcony in Da Nang, drinking iced coffee and watching the sea.",
        "I usually work from Monday to Friday in Ho Chi Minh City, so I'm taking a short weekend break here.",
        'My hotel is super easy to find—just walk straight from the beach for five minutes and turn right at the pharmacy.',
        "Today the weather is sunny and breezy at twenty-six degrees, so I'm wearing shorts and sunglasses.",
        "I love traveling and taking photos because it helps me recharge—I can't surf yet, so this afternoon I'm going to try a beginner surfing class!",
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần ở tốc độ chuẩn KHÔNG nhìn script.', en: 'Listen twice at normal speed without peeking.' },
        { vi: 'Trả lời đủ 4 câu hỏi Checkpoint 2 bên dưới rồi mở script kiểm tra!', en: 'Complete all 4 Checkpoint 2 questions below!' },
      ],
      voicePromptEn: "Minh is relaxing in Da Nang right now. The weather is sunny at 26 degrees. He loves traveling and taking photos, and he can't surf yet.",
      voicePromptVi: 'Minh đang nghỉ ngơi ở Đà Nẵng. Trời nắng 26 độ. Anh ấy thích du lịch, chụp ảnh và chưa biết lướt sóng.',
      nextDayTeaser: {
        vi: 'Ngày 4: Phòng khám Ngữ pháp Checkpoint 2 (mệnh lệnh, can/can\'t, V-ing, tiếp diễn, because/so)!',
        en: 'Day 4: Checkpoint 2 Grammar Fix Clinic!',
      },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe hiểu Checkpoint 2 (4 câu) — chọn đáp án chính xác:', en: 'Checkpoint 2 Listening Test (4 questions):' },
        items: [
          {
            id: 'w25d3-q1',
            question: { vi: '1. Ngay lúc ghi âm, Minh đang làm gì?', en: '1. What is Minh doing right now?' },
            options: ['Đang họp ở văn phòng TP.HCM', 'Đang ngồi ban công ở Đà Nẵng uống cà phê ngắm biển', 'Đang lái xe ra sân bay'],
            correctIndex: 1,
            explanation: { vi: 'Câu 1 nói: "sitting on a balcony in Da Nang, drinking iced coffee and watching the sea."', en: 'Sitting on a balcony in Da Nang drinking iced coffee.' },
          },
          {
            id: 'w25d3-q2',
            question: { vi: '2. Từ bãi biển đi bộ tới khách sạn của Minh mất bao lâu và rẽ ở đâu?', en: '2. How do you walk to Minh’s hotel from the beach?' },
            options: ['Đi thẳng 5 phút, rẽ phải ở nhà thuốc', 'Đi thẳng 15 phút, rẽ trái ở ngân hàng', 'Phải đi qua cầu'],
            correctIndex: 0,
            explanation: { vi: 'Câu 3 nói: "walk straight from the beach for five minutes and turn right at the pharmacy."', en: '5 minutes straight, turn right at the pharmacy.' },
          },
          {
            id: 'w25d3-q3',
            question: { vi: '3. Thời tiết ở Đà Nẵng hôm nay thế nào?', en: '3. What is the weather like in Da Nang today?' },
            options: ['Lạnh và có mưa to', 'Nắng và gió nhẹ 26°C', 'Nóng ẩm 35°C'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "sunny and breezy at twenty-six degrees."', en: 'Sunny and breezy at 26 degrees.' },
          },
          {
            id: 'w25d3-q4',
            question: { vi: '4. Minh CHƯA biết làm gì nên chiều nay định thử?', en: '4. What can’t Minh do yet?' },
            options: ['Chụp ảnh', 'Lái xe máy', 'Lướt sóng (surf)'],
            correctIndex: 2,
            explanation: { vi: 'Câu 5 nói: "I can\'t surf yet, so this afternoon I\'m going to try a beginner surfing class!"', en: 'He can’t surf yet.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'cp2-grammar-clinic',
      title: { vi: 'Phòng khám Ngữ pháp Checkpoint 2', en: 'Checkpoint 2: Grammar Fix Clinic' },
      subtitle: { vi: 'Chốt sạch 5 điểm ngữ pháp Tuần 20–24: Mệnh lệnh · Can · Enjoy V-ing · Tiếp diễn · Because/So', en: 'Verify all 5 core grammar points from Weeks 20–24' },
      goal: {
        vi: 'Phát hiện và tự sửa nhanh mọi lỗi sai phổ biến của 5 cấu trúc Tuần 20–24.',
        en: 'Spot and fix all common slips across Weeks 20–24 grammar.',
      },
      intro: {
        vi: '5 tấm khiên ngữ pháp giúp tiếng Anh A1 của bạn cực kỳ sạch lỗi: 1) Don\'t + V · 2) Can + V (không thêm s/to) · 3) Enjoy + V-ing · 4) Am/Is/Are + V-ing · 5) Chỉ dùng Because HOẶC So (không dùng cả hai)! Kiểm tra nhanh nhé.',
        en: 'Quick 5-point tune-up: imperatives, can + base verb, enjoy + V-ing, be + V-ing, and single connector (because OR so)!',
      },
      vocab: [
        { en: 'She can swim', ipa: '/ʃiː kən swɪm/', vi: 'Không thêm -s sau can', example: 'She can speak English well.' },
        { en: 'enjoy cooking', ipa: '/ɪnˈdʒɔɪ ˈkʊk.ɪŋ/', vi: 'Luôn là V-ing sau enjoy', example: 'I enjoy cooking at home.' },
        { en: 'because / so', ipa: '/bɪˈkɑːz/ · /soʊ/', vi: 'Chỉ chọn 1 trong 2', example: "It's hot, so I'm wearing shorts." },
      ],
      patterns: [
        {
          en: "He can speak English well, and today I'm working from home because it's raining.",
          vi: 'Anh ấy nói tiếng Anh tốt, còn hôm nay mình làm việc ở nhà vì trời đang mưa.',
          note: {
            vi: 'Kiểm tra nhanh 3 câu bẫy trong bài quiz bên dưới và đọc to mỗi câu đúng 2 lần cho quen tai nhé!',
            en: 'Check the 3 quiz traps below and speak the accurate sentences aloud so they stick!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Đọc tự nhiên các câu chuẩn',
          tip: {
            vi: 'Chú ý giữ nhẹ "can" (/kən/), rõ "I\'m" và rõ "enjoy + V-ing".',
            en: 'Keep "can" light, "I\'m" crisp, and "-ing" smooth.',
          },
          example: "He can swim · I enjoy cooking · I'm working now",
        },
      ],
      audioLines: [
        "Don't cross the bridge—go straight on foot for five minutes.",
        'He can use Excel well, and she can speak two languages.',
        'I really enjoy reading books and listening to podcasts on weekends.',
        "I usually work at the office, but today I'm working from home.",
        "It's going to rain this afternoon, so I'm bringing an umbrella.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài kiểm tra sửa lỗi ngữ pháp Checkpoint 2 bên dưới.', en: 'Complete the Checkpoint 2 grammar quiz below.' },
        { vi: 'Thu âm đọc to 5 câu chuẩn trên thật dõng dạc.', en: 'Record all 5 clean model sentences aloud.' },
      ],
      voicePromptEn: "He can speak English well. I enjoy cooking on weekends. Today I'm working from home because it's raining heavily.",
      voicePromptVi: 'Anh ấy nói tiếng Anh tốt. Mình thích nấu ăn cuối tuần. Hôm nay mình làm việc ở nhà vì trời mưa to.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 2 phút Checkpoint 2 (so sánh độ mượt với Checkpoint 1)!',
        en: 'Day 5: 2-Minute Checkpoint 2 Combined Speech!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu ĐÚNG ngữ pháp 100% cho từng tình huống:', en: 'Pick the 100% grammatically accurate sentence:' },
        items: [
          {
            id: 'w25d4-q1',
            question: { vi: '1. Sửa câu: "He cans swims and enjoys to cook."', en: '1. Fix: "He cans swims and enjoys to cook."' },
            options: [
              'He can swim and enjoys cooking.',
              'He can swims and enjoy cooking.',
              'He can to swim and enjoys cooking.',
            ],
            correctIndex: 0,
            explanation: { vi: 'Sau can dùng nguyên mẫu (swim); enjoy chia theo he (enjoys) + V-ing (cooking).', en: 'can + base verb (swim); enjoys + V-ing (cooking).' },
          },
          {
            id: 'w25d4-q2',
            question: { vi: '2. Sửa câu: "Because today raining, so I working from home."', en: '2. Fix: "Because today raining, so I working from home."' },
            options: [
              "Because it's raining today, so I'm working from home.",
              "It's raining today, so I'm working from home.",
              "It's rain today, so I working from home.",
            ],
            correctIndex: 1,
            explanation: { vi: 'Bỏ "because" khi đã dùng "so", và đủ cấu trúc be + V-ing ("It\'s raining" / "I\'m working").', en: 'Use only "so" + complete be + V-ing forms.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cp2-two-min-speech',
      title: { vi: 'Bài nói tổng hợp 2 phút: Hành trình của mình', en: 'Checkpoint 2: 2-Minute Combined Speech' },
      subtitle: { vi: 'Kết hợp Hiện tại đơn · Tiếp diễn · Kỹ năng · Sở thích · Thời tiết & Đường đi', en: 'Weave skills, hobbies, live actions, weather & routes into 2 minutes' },
      goal: {
        vi: 'Nói liền mạch 2 phút không đọc script, tự tin hơn rõ rệt so với bài nói ở Checkpoint 1 (Tuần 19)!',
        en: 'Deliver a poised 2-minute unscripted talk showing clear growth since Checkpoint 1!',
      },
      intro: {
        vi: 'Đã đến lúc nhìn thấy sự lột xác của chính mình sau 25 tuần! Bài nói 2 phút hôm nay nối mượt 5 mảng bạn mới chinh phục: 1) Ngay lúc này đang làm gì · 2) Quãng đường đi làm · 3) Kỹ năng công việc · 4) Sở thích · 5) Thời tiết yêu thích.',
        en: 'Hear how far you’ve come across 25 weeks! Connect 5 live topics into one proud 2-minute unscripted talk.',
      },
      vocab: [
        { en: 'proud of', ipa: '/praʊd əv/', vi: 'tự hào về', example: "I'm really proud of my progress!" },
      ],
      patterns: [
        {
          en: "Right now I'm… At work I can… In my free time I enjoy… Today the weather is…, so…",
          vi: 'Khung 4 nhịp giúp bạn nói liền mạch 2 phút không hề bí ý!',
          note: { vi: 'Chỉ nhìn 4 cụm mở đầu này và nói bằng câu chuyện thật của chính bạn nhé!', en: 'Speak from your real life using just these 4 anchors!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giữ nhịp nói thư thái & tự tin',
          tip: {
            vi: 'Nói chậm rãi như đang kể chuyện cho một người bạn thân nghe — rõ chữ hơn luôn hay hơn nói nhanh!',
            en: 'Aim for calm clarity like chatting with a close friend—clarity beats speed!',
          },
          example: "I'm proud of my progress!",
        },
      ],
      audioLines: [
        "Hi everyone! Right now, I'm sitting at my desk and recording my Checkpoint Two talk.",
        "I usually go to my office by motorbike, and it takes about twenty minutes—I just go straight past the local market and turn left at the bank.",
        "At work, I can use Excel, prepare weekly reports, and communicate with clients in basic English, and I'm improving every day.",
        'In my free time, I love reading books and playing badminton twice a week because they help clear my mind and keep me active.',
        "Today the weather in my city is warm and sunny, so I'm wearing light clothes, though I always keep an umbrella ready for sudden afternoon rain.",
        "After twenty-five weeks of daily practice, I feel so much more confident listening and speaking—I'm really proud of my progress!",
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lượt ở tốc độ tự nhiên.', en: 'Listen twice at natural speed.' },
        { vi: 'Thu âm bài nói 2 phút của riêng bạn không nhìn script — rồi nghe lại và tự khen mình một câu thật to nhé!', en: 'Record your own 2-minute unscripted speech and celebrate your progress!' },
      ],
      voicePromptEn: "Right now I'm recording my Checkpoint 2 talk! At work I can use Excel and speak basic English. In my free time I enjoy reading and exercising because it clears my mind. I'm really proud of my progress!",
      voicePromptVi: 'Lúc này mình đang thu bài nói Checkpoint 2! Ở công ty mình dùng được Excel và giao tiếp tiếng Anh cơ bản. Khi rảnh mình thích đọc sách và tập thể dục. Mình rất tự hào về sự tiến bộ của mình!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh Tổng duyệt Checkpoint 2 (Tuần 20–24)!',
        en: 'Day 6: Checkpoint 2 Rapid Recall Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'cp2-speed-drill',
      title: { vi: 'Tổng duyệt phản xạ: Checkpoint 2 (Tuần 20–24)', en: 'Checkpoint 2: Rapid Recall Speed Drill' },
      subtitle: { vi: '6 câu hỏi tốc độ thật kiểm tra đủ 5 chủ đề & 5 điểm ngữ pháp Tuần 20–24', en: '6 natural-speed prompts covering all of Weeks 20–24' },
      goal: {
        vi: 'Phản hồi tự nhiên, chính xác cả 6 câu hỏi tổng hợp trong 4–5 giây mỗi câu.',
        en: 'Answer all 6 mixed Checkpoint 2 prompts smoothly within 4–5 seconds.',
      },
      intro: {
        vi: 'Vòng tổng duyệt phản xạ tốc độ cao của Checkpoint 2! 6 câu hỏi sẽ thử đồng thời chỉ đường, can/can\'t, sở thích V-ing, Hiện tại tiếp diễn và thời tiết because/so — sẵn sàng chinh phục nhé!',
        en: 'Checkpoint 2 rapid-fire round! Tackle directions, can/can’t, V-ing hobbies, live actions, and weather in one streak!',
      },
      vocab: [
        { en: 'ready for the next stage', ipa: '/ˈred.i fɔːr ðə nekst steɪdʒ/', vi: 'sẵn sàng cho chặng tiếp theo', example: "I'm ready for the next stage!" },
      ],
      patterns: [
        {
          en: 'I enjoy reading on weekends because it helps me recharge after work.',
          vi: 'Mình thích đọc sách vào cuối tuần vì giúp mình nạp lại năng lượng sau giờ làm.',
          note: {
            vi: 'Công thức trả lời vững chắc chuẩn A1: Bật câu đầy đủ + 1 vế mở rộng (because / so / chi tiết phụ), dài khoảng 10–15 từ.',
            en: 'Aim for natural 10–15 word answers: direct sentence + one reason or extra detail.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Phát âm sạch ở tốc độ tự nhiên',
          tip: {
            vi: 'Giữ chắc /kən/ vs /kænt/, âm mũi -ing, và không lặp "because... so..."!',
            en: 'Stay sharp on can/can’t, -ing, and single connectors!',
          },
          example: 'Checkpoint 2 Speed Drill!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: 'How long does it take to get from your home to work?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: 'Tell me one skill you can do well and one you cannot do yet.', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: 'What do you enjoy doing on weekends, and why?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: 'What are you doing right now, and what are you wearing?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: "What's the weather like today? What should someone wear?", pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 2', text: 'Give quick directions from the front door to a nearby café or store.', pauseAfterSec: 5 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill Checkpoint 2 bên dưới.', en: 'Complete 2 rounds of the Checkpoint 2 Speed Drill.' },
        { vi: 'Tự nhận xét điểm mạnh nhất của bạn sau 25 tuần học!', en: 'Notice your strongest skill after 25 weeks!' },
      ],
      voicePromptEn: "It takes twenty minutes by motorbike. I can use Excel well, and I enjoy reading because it helps me relax. Right now I'm practicing English, and it's sunny outside!",
      voicePromptVi: 'Đi xe máy mất 20 phút. Mình dùng Excel tốt, thích đọc sách vì giúp thư giãn. Lúc này mình đang luyện tiếng Anh và ngoài trời đang nắng!',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội thoại Đánh giá Checkpoint 2 & Tổng kết cột mốc 25 tuần!',
        en: 'Day 7: Checkpoint 2 Final Role-Play & 25-Week Celebration!',
      },
      speedDrill: [
        {
          id: 'w25-sd-1',
          promptEn: 'Excuse me, how long does it take to walk to the nearest bank?',
          promptVi: 'Xin lỗi, đi bộ tới ngân hàng gần nhất mất bao lâu?',
          sampleAnswerEn: 'Go straight and turn left at the corner—it takes about five minutes on foot.',
          sampleAnswerVi: 'Đi thẳng rồi rẽ trái ở góc đường—đi bộ mất khoảng 5 phút.',
          targetSeconds: 5,
        },
        {
          id: 'w25-sd-2',
          promptEn: 'What is one skill you can do well at work?',
          promptVi: 'Một kỹ năng công việc bạn làm tốt là gì?',
          sampleAnswerEn: 'I can use Excel well and prepare weekly reports on time.',
          sampleAnswerVi: 'Mình dùng Excel tốt và làm báo cáo tuần đúng hạn.',
          targetSeconds: 4,
        },
        {
          id: 'w25-sd-3',
          promptEn: 'What do you enjoy doing in your free time, and why?',
          promptVi: 'Khi rảnh bạn thích làm gì và tại sao?',
          sampleAnswerEn: 'I enjoy reading books and playing badminton because they help me relax.',
          sampleAnswerVi: 'Mình thích đọc sách và chơi cầu lông vì chúng giúp mình thư giãn.',
          targetSeconds: 5,
        },
        {
          id: 'w25-sd-4',
          promptEn: 'What are you doing right now?',
          promptVi: 'Ngay lúc này bạn đang làm gì thế?',
          sampleAnswerEn: "Right now, I'm finishing my Checkpoint Two English practice!",
          sampleAnswerVi: 'Lúc này mình đang hoàn thành bài luyện Checkpoint 2 tiếng Anh!',
          targetSeconds: 4,
        },
        {
          id: 'w25-sd-5',
          promptEn: "It's going to rain this afternoon—what should we do?",
          promptVi: 'Chiều nay trời sắp mưa—mình nên làm gì nhỉ?',
          sampleAnswerEn: "It's going to rain, so let's bring an umbrella and meet at a cozy café!",
          sampleAnswerVi: 'Trời sắp mưa nên mình mang ô và gặp nhau ở quán cà phê ấm cúng nhé!',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'cp2-speaking-roleplay',
      title: { vi: 'Đóng vai Đánh giá: Checkpoint 2 (Cột mốc 25 tuần!)', en: 'Checkpoint 2: Final Role-Play & 25-Week Milestone' },
      subtitle: { vi: 'Đón người bạn quốc tế Sam ghé thăm thành phố & Bảng điểm so sánh tiến bộ', en: 'Host visitor Sam in your city & Checkpoint 2 Rubric' },
      goal: {
        vi: 'Hoàn thành xuất sắc hội thoại tổng hợp 5 chủ đề và đối chiếu sự tiến bộ vượt bậc so với Checkpoint 1!',
        en: 'Ace a real-life 5-topic conversation and celebrate your 25-week milestone!',
      },
      intro: {
        vi: 'CHÚC MỪNG CỘT MỐC 25 TUẦN (175 BÀI HỌC)! Hôm nay người bạn quốc tế Sam ghé thăm thành phố của bạn và gọi hỏi đường, thời tiết, trang phục, sở thích và chuyện công việc. Hãy trò chuyện thật tự nhiên và tự hào chấm bảng điểm Checkpoint 2 nhé!',
        en: 'CONGRATULATIONS ON 25 FULL WEEKS (175 LESSONS)! Host your international friend Sam—covering live check-in, directions, weather, skills, and hobbies!',
      },
      vocab: [
        { en: 'keep going', ipa: '/kiːp ˈɡoʊ.ɪŋ/', vi: 'tiếp tục tiến bước nhé', example: 'You came so far—keep going!' },
      ],
      patterns: [
        {
          en: "I'm so glad you're visiting! Let me show you around!",
          vi: 'Vui quá bạn ghé thăm! Để mình dẫn bạn đi chơi quanh đây nhé!',
          note: { vi: 'Tự tin đón tiếp bất kỳ vị khách quốc tế nào bằng tiếng Anh!', en: 'Confidently welcome any international friend in English!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Tự tin & Tự nhiên chuẩn A1',
          tip: {
            vi: 'Hãy nói bằng nụ cười và sự thoải mái nhất — sau 25 tuần, tiếng Anh đã thực sự trở thành thói quen hằng ngày của bạn rồi!',
            en: 'Speak with warmth and ease—English is now part of your daily rhythm!',
          },
          example: 'Welcome to my city! Let’s enjoy today!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: "Hey! I just arrived at the hotel! What are you doing right now, and what's the weather like?" },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Welcome! I'm on my way to meet you! It's warm and sunny, so wear light clothes and bring a small umbrella." },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Got it! How do I walk from my hotel to that café you love?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Go straight for two blocks and turn left at the bank—it takes five minutes on foot, across from the park!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play Checkpoint 2 cùng Sam.', en: 'Complete the Checkpoint 2 Role-Play with Sam.' },
        { vi: 'Tự chấm điểm Checkpoint 2 và so sánh với Checkpoint 1 (Tuần 19) — các tuần 26–36 tiếp theo đang chờ đón bạn ở phần Sắp ra mắt!', en: 'Score Checkpoint 2 and compare your growth since Week 19!' },
      ],
      voicePromptEn: "Welcome! I'm on my way now! Today is warm and sunny, so wear light clothes. Go straight for two blocks and turn left at the bank—I can't wait to show you around!",
      voicePromptVi: 'Chào mừng! Mình đang trên đường tới đây! Hôm nay trời ấm nắng nên mặc đồ nhẹ nhé. Đi thẳng 2 dãy nhà rồi rẽ trái ở ngân hàng—mình háo hức dẫn bạn đi chơi quá!',
      nextDayTeaser: {
        vi: 'Bạn đã chinh phục trọn 25 tuần đầu tiên (175 bài học)! Xem lộ trình Tuần 26–36 & các chặng A1→C2 ở mục Lộ trình nhé!',
        en: 'You conquered all 25 published weeks (175 lessons)! Check Weeks 26–36 & the full CEFR Roadmap!',
      },
      rolePlay: {
        scenario: {
          vi: 'Người bạn quốc tế Sam mới đáp xuống thành phố của bạn và gọi điện hỏi thăm tình hình hiện tại, thời tiết, đường đi, sở thích và công việc.',
          en: 'Your international friend Sam just arrived in your city—chat live about right now, weather, directions, skills, and weekend plans.',
        },
        partnerName: 'Sam',
        lines: [
          {
            speaker: 'partner',
            en: "Hey! I just checked into my hotel! What are you doing right now, and what's the weather like outside?",
            vi: 'Này! Mình vừa nhận phòng khách sạn! Lúc này bạn đang làm gì, thời tiết bên ngoài thế nào?',
          },
          {
            speaker: 'learner',
            en: "Welcome! Right now I'm getting ready to meet you. It's warm and sunny, so wear light clothes and bring an umbrella just in case!",
            vi: 'Chào mừng bạn! Lúc này mình đang chuẩn bị ra gặp bạn. Trời ấm và nắng nên mặc đồ nhẹ và mang ô phòng mưa nhé!',
            hint: { vi: 'Dùng "I\'m + V-ing" + thời tiết + lời khuyên trang phục với "so"', en: 'Use "I\'m + V-ing" + weather + "so..."' },
          },
          {
            speaker: 'partner',
            en: 'Awesome, thanks! How do I get to your favorite café from the hotel?',
            vi: 'Tuyệt, cảm ơn nhé! Từ khách sạn đi tới quán cà phê ruột của bạn thế nào?',
          },
          {
            speaker: 'learner',
            en: "It's easy to find! Go straight for two blocks, turn left at the bank, and it's across from the park. It takes five minutes on foot!",
            vi: 'Dễ tìm lắm! Đi thẳng 2 dãy phố, rẽ trái ở ngân hàng, quán đối diện công viên. Đi bộ mất 5 phút thôi!',
            hint: { vi: 'Chỉ đường bằng mệnh lệnh + điểm mốc + "It takes..."', en: 'Give imperative steps + landmarks + time' },
          },
          {
            speaker: 'partner',
            en: 'Sounds super close! By the way, how is work going? Still improving your English skills?',
            vi: 'Gần quá! À công việc dạo này sao rồi? Vẫn đang nâng trình tiếng Anh chứ?',
          },
          {
            speaker: 'learner',
            en: "Yes! I can handle emails, calls, and daily conversations much better now—I'm really proud of my progress!",
            vi: 'Có chứ! Giờ mình xử lý email, điện thoại và trò chuyện hằng ngày tốt hơn nhiều rồi—mình rất tự hào!',
            hint: { vi: 'Nói kỹ năng với "I can..."', en: 'Highlight skills with "I can..."' },
          },
          {
            speaker: 'partner',
            en: 'I can definitely hear the difference! What should we enjoy doing together this afternoon?',
            vi: 'Mình nghe thấy khác hẳn luôn đấy! Chiều nay tụi mình chơi gì cùng nhau nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'I enjoy walking around the city and trying local food because it is fun—and if it rains, our plan B is a cozy coffee shop!',
            vi: 'Mình thích đi dạo phố và ăn đồ địa phương vì rất vui—còn nếu mưa thì kế hoạch B là quán cà phê ấm cúng!',
            hint: { vi: 'Dùng enjoy + V-ing + because + plan B', en: 'Use enjoy + V-ing + because + plan B' },
          },
        ],
      },
    },
  ],
});

export const WEEKS_24_TO_25: LessonDay[] = [...WEEK_24, ...WEEK_25];
