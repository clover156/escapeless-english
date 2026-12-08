import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_13 = buildWeekLessons({
  weekNumber: 13,
  level: 'Level A1 Daily',
  weekTitleVi: 'Gia đình & Bạn bè',
  weekTitleEn: 'Family & Friends',
  days: [
    {
      dayNumber: 1,
      idOverride: 'a1-w13-d1',
      slug: 'my-family',
      title: { vi: 'Gia đình của tôi', en: 'My Family' },
      subtitle: { vi: '11 từ gia đình cốt lõi, âm /ð/ & nghe nhận diện không nhìn chữ', en: '11 core family words, /ð/ sound & blind listening recognition' },
      goal: {
        vi: 'Nghe nhận ra và nói trôi chảy 11 từ về gia đình cùng mẫu câu This is my… / I have…',
        en: 'Recognize and speak 11 family words with This is my… / I have…',
      },
      intro: {
        vi: 'Chào mừng bạn bước sang giai đoạn Level A1 Daily (Tuần 13–36)! Từ tuần này mình học theo nhịp mới cực hiệu quả: nghe trước khi nhìn chữ, mỗi file nghe ít nhất 3 lần, nói to và tự thu âm mỗi ngày 30 phút. Cuối tuần bạn sẽ tự tin giới thiệu 2 người trong 1 phút mà không cần đọc script!',
        en: 'Welcome to Level A1 Daily! Starting this week: listen before reading, replay each track 3x, speak out loud, and introduce 2 people in 1 minute unscripted by Day 7!',
      },
      vocab: [
        { en: 'family', ipa: '/ˈfæm.əl.i/', vi: 'gia đình', example: 'I have a small family.' },
        { en: 'father / mother', ipa: '/ˈfɑː.ðɚ/ · /ˈmʌð.ɚ/', vi: 'bố / mẹ', example: 'This is my father and my mother.' },
        { en: 'parents', ipa: '/ˈper.ənts/', vi: 'bố mẹ', example: 'My parents live in Da Nang.' },
        { en: 'brother / sister', ipa: '/ˈbrʌð.ɚ/ · /ˈsɪs.tɚ/', vi: 'anh em trai / chị em gái', example: 'I have one brother and one sister.' },
        { en: 'husband / wife', ipa: '/ˈhʌz.bənd/ · /waɪf/', vi: 'chồng / vợ', example: 'This is my husband, Nam.' },
        { en: 'son / daughter', ipa: '/sʌn/ · /ˈdɑː.t̬ɚ/', vi: 'con trai / con gái', example: 'They have a son and a daughter.' },
        { en: 'friend', ipa: '/frend/', vi: 'bạn bè', example: 'This is my close friend, Lan.' },
      ],
      patterns: [
        {
          en: 'This is my [family member / friend], [Name].',
          vi: 'Đây là [người thân / bạn] của mình, [Tên].',
          note: { vi: 'Giới thiệu trực tiếp hoặc khi cho xem ảnh.', en: 'Natural when introducing someone or showing a photo.' },
        },
        {
          en: 'I have [one brother / two sisters].',
          vi: 'Mình có [một anh trai / hai em gái].',
          note: { vi: 'Nhớ bật âm /z/ ở cuối khi số nhiều (two sisters, two brothers).', en: 'Add clear plural -s for two or more.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Âm /ð/ (father, mother, brother)',
          tip: {
            vi: 'Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi rung cổ họng tạo âm /ð/ — không đọc thành "d" tiếng Việt nhé!',
            en: 'Place your tongue tip gently between your teeth and voice /ð/ in father, mother, brother.',
          },
          example: 'father · mother · brother · this',
        },
      ],
      audioLines: [
        'This is my father. His name is Minh.',
        'My mother is very kind and cooks great food.',
        'I have one older brother in Ho Chi Minh City.',
        'My sister is a university student.',
        'That is my husband—he works at a bank.',
        'His wife is a teacher at a local school.',
        'They have a five-year-old son.',
        'Their daughter loves music and painting.',
      ],
      missionSteps: [
        { vi: 'Lần 1: nghe toàn bộ 8 câu KHÔNG nhìn chữ, chỉ bắt các từ gia đình bạn nghe được.', en: 'Round 1: listen blindly to all 8 lines and spot family words.' },
        { vi: 'Lần 2: làm bài kiểm tra nghe nhận diện bên dưới rồi bấm nhại lại từng câu 2 vòng.', en: 'Round 2: complete the listening check below, then shadow 2 rounds.' },
        { vi: 'Thu âm 3 câu thật về gia đình bạn dùng "I have…" và "This is my…".', en: 'Record 3 true sentences about your own family.' },
      ],
      voicePromptEn: 'I have a small family. This is my father and my mother. I have one older brother and a close friend named Lan.',
      voicePromptVi: 'Mình có một gia đình nhỏ. Đây là bố và mẹ mình. Mình có một anh trai và một người bạn thân tên Lan.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe bài kể về gia đình của Mai (tên, tuổi, nghề, nơi ở, sở thích) & chép chính tả 5 câu!',
        en: 'Day 2: Listen to Mai’s family story + 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 8 câu audio trên (không nhìn script) và trả lời nhanh:', en: 'Listen blindly to the 8 sentences and answer:' },
        items: [
          {
            id: 'w13d1-q1',
            question: { vi: 'Người anh trai (older brother) trong câu 3 đang sống ở đâu?', en: 'Where does the older brother live?' },
            options: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "I have one older brother in Ho Chi Minh City."', en: 'Line 3 says Ho Chi Minh City.' },
          },
          {
            id: 'w13d1-q2',
            question: { vi: 'Người vợ (wife) trong câu 6 làm nghề gì?', en: 'What is the wife’s job in sentence 6?' },
            options: ['Nhân viên ngân hàng', 'Giáo viên', 'Y tá'],
            correctIndex: 1,
            explanation: { vi: 'Câu 6 nói: "His wife is a teacher at a local school."', en: 'She is a teacher.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'mais-family-listening',
      title: { vi: 'Gia đình của Mai (Nghe sâu & Chép chính tả)', en: "Mai's Family (Deep Listening & Dictation)" },
      subtitle: { vi: 'Nghe lấy tên, tuổi, nghề, nơi ở, sở thích & kể lại 6 câu', en: 'Catch names, ages, jobs, cities & likes, then retell' },
      goal: {
        vi: 'Nghe hiểu ý chính và chi tiết về 3 thành viên gia đình Mai, chép đúng 5 câu chính tả và tự kể lại.',
        en: 'Catch main ideas and specific details about Mai’s family, dictate 5 lines, and retell.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ luyện tai nghe thực sự theo chuẩn A1! Trước tiên xem 4 từ khóa (driver, nurse, engineer, football), sau đó nghe đoạn Mai kể về bố Nam, mẹ Hoa và anh Long — nhớ nghe lần 1 không nhìn chữ nhé!',
        en: 'Real A1 ear training today! Preview 4 keywords, listen to Mai’s story without peeking first, then retell it in your own words.',
      },
      vocab: [
        { en: 'driver', ipa: '/ˈdraɪ.vɚ/', vi: 'tài xế', example: 'Her father is a driver.' },
        { en: 'nurse', ipa: '/nɝːs/', vi: 'y tá', example: 'Her mother works as a nurse.' },
        { en: 'engineer', ipa: '/ˌen.dʒɪˈnɪr/', vi: 'kỹ sư', example: 'Her brother is an engineer.' },
        { en: 'football', ipa: '/ˈfʊt.bɑːl/', vi: 'bóng đá', example: 'Long loves football.' },
        { en: 'cooking', ipa: '/ˈkʊk.ɪŋ/', vi: 'nấu ăn', example: 'Hoa enjoys cooking for her family.' },
      ],
      patterns: [
        {
          en: 'My [father] is [58] years old. He is a [driver] and lives in [Da Nang].',
          vi: '[Bố] mình [58] tuổi. Bố làm [tài xế] và sống ở [Đà Nẵng].',
          note: { vi: 'Chú ý động từ chia cho He/She: is, lives, likes!', en: 'Notice he/she verbs: is, lives, likes!' },
        },
      ],
      pronunciation: [
        {
          sound: 'engineer /ˌen.dʒɪˈnɪr/',
          tip: {
            vi: 'Nhấn mạnh âm cuối NIR: en-ji-NIA, có cong lưỡi nhẹ ở cuối.',
            en: 'Stress the final syllable: en-ji-NEER.',
          },
          example: 'driver · nurse · engineer',
        },
      ],
      audioLines: [
        'Hi! I am Mai, and I want to tell you about my family.',
        'First, my father is Nam. He is fifty-eight years old. He is a driver in Da Nang, and he likes drinking tea.',
        'My mother is Hoa. She is fifty-four years old. She is a nurse in Da Nang, and she loves cooking.',
        'I also have one brother named Long. He is twenty-four years old.',
        'Long is an engineer. He lives in Ho Chi Minh City, and he plays football on weekends.',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và trả lời câu hỏi ý chính + chi tiết bên dưới.', en: 'Listen once blindly and answer the comprehension quiz below.' },
        { vi: 'Chép chính tả: bấm nghe lại từng câu từ 1 đến 5 và tự viết ra giấy, sau đó mở script dò lỗi.', en: 'Dictation: replay lines 1–5 one by one, write them down, then check.' },
        { vi: 'Thu âm kể lại gia đình của Mai bằng 5–6 câu của riêng bạn (không đọc chữ).', en: 'Record yourself retelling Mai’s family in 5–6 sentences.' },
      ],
      voicePromptEn: 'Mai has three people in her family. Her father Nam is 58 and is a driver in Da Nang. Her mother Hoa is 54 and is a nurse. Her brother Long is 24 and is an engineer in Ho Chi Minh City.',
      voicePromptVi: 'Gia đình Mai có 3 người nữa. Bố Nam 58 tuổi làm tài xế ở Đà Nẵng. Mẹ Hoa 54 tuổi làm y tá. Anh Long 24 tuổi làm kỹ sư ở TP.HCM.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phân biệt cực nét He/She và động từ thêm -s (lives, works, has, goes)!',
        en: 'Day 3: Mastering He/She & third-person -s verbs!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra ý chính & chi tiết sau khi nghe câu chuyện của Mai:', en: 'Check main ideas and details from Mai’s story:' },
        items: [
          {
            id: 'w13d2-q1',
            question: { vi: 'Ngoài Mai ra, Mai nhắc đến mấy người trong gia đình?', en: 'How many family members besides Mai does she mention?' },
            options: ['2 người', '3 người (bố Nam, mẹ Hoa, anh Long)', '4 người'],
            correctIndex: 1,
            explanation: { vi: 'Mai kể về 3 người: bố Nam, mẹ Hoa và anh Long.', en: 'She introduces 3 people: father Nam, mother Hoa, brother Long.' },
          },
          {
            id: 'w13d2-q2',
            question: { vi: 'Mẹ Hoa làm nghề gì và thích gì?', en: 'What is Mother Hoa’s job and hobby?' },
            options: ['Tài xế · thích uống trà', 'Y tá · thích nấu ăn', 'Kỹ sư · thích đá bóng'],
            correctIndex: 1,
            explanation: { vi: 'Mẹ Hoa 54 tuổi, là y tá (nurse) và thích nấu ăn (cooking).', en: 'Mother Hoa is a nurse and loves cooking.' },
          },
          {
            id: 'w13d2-q3',
            question: { vi: 'Anh Long 24 tuổi sống ở đâu và làm nghề gì?', en: 'Where does Long live and what does he do?' },
            options: ['Đà Nẵng · tài xế', 'Hà Nội · giáo viên', 'TP. Hồ Chí Minh · kỹ sư'],
            correctIndex: 2,
            explanation: { vi: 'Long là kỹ sư (engineer) sống tại TP. Hồ Chí Minh.', en: 'Long is an engineer living in Ho Chi Minh City.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'he-she-verb-s',
      title: { vi: 'He / She và Động từ thêm -s', en: 'He / She & Third-Person -s Verbs' },
      subtitle: { vi: 'Phân biệt I live vs He lives, have→has, go→goes, watch→watches', en: 'I live vs He lives, have→has, go→goes, watch→watches' },
      goal: {
        vi: 'Nghe nhận ra âm /s/, /z/, /ɪz/ ở động từ ngôi thứ 3 và đổi mượt câu từ "I" sang "He/She".',
        en: 'Hear and speak third-person -s accurately when switching from "I" to "He/She".',
      },
      intro: {
        vi: 'Đây là lỗi kinh điển nhất của người học tiếng Anh: cứ nói "She live in Hanoi" mà quên đuôi -s! Hôm nay mình không học lý thuyết khô khan — mình nghe phân biệt rồi bật miệng đổi câu từ I sang He/She cho tới khi quen tai luôn!',
        en: 'Dropping the -s on he/she verbs is the #1 learner habit. Today we fix it through ear training and rapid spoken swaps!',
      },
      vocab: [
        { en: 'lives / works', ipa: '/lɪvz/ · /wɝːks/', vi: 'sống / làm việc (he/she)', example: 'She lives in Thu Duc and works at a bank.' },
        { en: 'has', ipa: '/hæz/', vi: 'có (từ have)', example: 'He has one brother.' },
        { en: 'goes', ipa: '/ɡoʊz/', vi: 'đi (từ go)', example: 'She goes to work by motorbike.' },
        { en: 'studies', ipa: '/ˈstʌd.iz/', vi: 'học (từ study)', example: 'He studies English every evening.' },
        { en: 'watches', ipa: '/ˈwɑː.tʃɪz/', vi: 'xem (từ watch)', example: 'She watches TV at night.' },
      ],
      patterns: [
        {
          en: 'I live / work / have → He lives / works / has.',
          vi: 'Đổi chủ ngữ sang He / She là động từ luôn gắn đuôi -s/-es (hoặc has).',
          note: { vi: 'Tương tự: My name → His name / Her name.', en: 'Also swap My → His / Her.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Đuôi -s /s/ · /z/ · /ɪz/',
          tip: {
            vi: 'works (/s/ gió nhẹ) · lives/goes/has (/z/ rung nhẹ) · watches (/ɪz/ thêm 1 nhịp: OÁT-chiz).',
            en: 'works (/s/), lives/goes/has (/z/), watches (/ɪz/).',
          },
          example: 'works · lives · watches',
        },
      ],
      audioLines: [
        'I live in Ho Chi Minh City. → He lives in Ho Chi Minh City.',
        'I work in an office. → She works in an office.',
        'I get up at six. → He gets up at six.',
        'I like coffee. → She likes coffee.',
        'I have one brother. → He has one brother.',
        'I watch TV at night. → She watches TV at night.',
      ],
      missionSteps: [
        { vi: 'Nghe kỹ audio và làm bài nghe phân biệt He/She bên dưới.', en: 'Listen closely and complete the he/she verb check below.' },
        { vi: 'Tập đổi nhanh 6 câu từ "I…" sang "He…" hoặc "She…" thật to, chú ý bật rõ âm cuối -s!', en: 'Transform all 6 "I…" sentences into "He/She…" out loud.' },
        { vi: 'Thu âm 4 câu kể về một người bạn hoặc người thân dùng đúng lives, works, has, likes.', en: 'Record 4 sentences about a friend using lives, works, has, and likes.' },
      ],
      voicePromptEn: 'He lives in Ho Chi Minh City. She works in an office. He has one brother. She watches TV at night.',
      voicePromptVi: 'Anh ấy sống ở TP.HCM. Cô ấy làm việc ở văn phòng. Anh ấy có một anh trai. Cô ấy xem TV buổi tối.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi & đáp tự nhiên về một người qua hội thoại có khoảng trống 6 giây!',
        en: 'Day 4: Asking & answering about someone with 6-second spoken pauses!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu đúng ngữ pháp ngôi thứ 3 số ít (He / She):', en: 'Pick the grammatically correct he/she sentence:' },
        items: [
          {
            id: 'w13d3-q1',
            question: { vi: 'Đổi "I have one brother and I watch TV at night" sang "She":', en: 'Convert "I have one brother and I watch TV at night" to "She":' },
            options: [
              'She have one brother and watch TV at night.',
              'She has one brother and watches TV at night.',
              'She haves one brother and watchs TV at night.',
            ],
            correctIndex: 1,
            explanation: { vi: 'Have → has, watch → watches (/ˈwɑː.tʃɪz/).', en: 'Have becomes has; watch becomes watches.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'qa-about-someone',
      title: { vi: 'Hỏi & Đáp về một người (Khoảng trống 6 giây)', en: 'Asking & Answering About Someone' },
      subtitle: { vi: 'Who is this? What does he do? Where does he live? Does he like coffee?', en: '6 key questions about a person with 6s response pauses' },
      goal: {
        vi: 'Nghe hiểu và trả lời mượt 6 câu hỏi phổ biến nhất khi ai đó xem ảnh người thân/bạn bè của bạn.',
        en: 'Ask and answer 6 natural questions when introducing someone.',
      },
      intro: {
        vi: 'Khi bạn đưa ảnh người thân hay bạn thân cho đồng nghiệp nước ngoài xem, họ gần như chắc chắn sẽ hỏi đúng 6 câu hôm nay! Nghe hội thoại về anh Minh trước rồi tập trả lời vào khoảng trống 6 giây nhé.',
        en: 'Show a photo to an English-speaking friend and they’ll ask these exact 6 questions! Practice answering in the 6-second pauses.',
      },
      vocab: [
        { en: 'Who is this?', ipa: '/huː ɪz ðɪs/', vi: 'Đây là ai thế?', example: 'Who is this in the photo?' },
        { en: 'What does he do?', ipa: '/wʌt dʌz hiː duː/', vi: 'Anh ấy làm nghề gì?', example: 'What does he do? — He is a designer.' },
        { en: 'Where does he live?', ipa: '/wer dʌz hiː lɪv/', vi: 'Anh ấy sống ở đâu?', example: 'He lives in Da Nang.' },
        { en: 'Does he like…?', ipa: '/dʌz hiː laɪk/', vi: 'Anh ấy có thích… không?', example: 'Does he like coffee? — Yes, he does.' },
      ],
      patterns: [
        {
          en: 'Does [he / she] like coffee? — Yes, [he/she] does. / No, [he/she] doesn’t.',
          vi: '[Anh/Chị ấy] có thích cà phê không? — Có / Không.',
          note: { vi: 'Đã có "does" trong câu hỏi thì động từ chính "like" KHÔNG thêm s nhé!', en: 'With "does", the main verb "like" stays base form!' },
        },
      ],
      pronunciation: [
        {
          sound: 'What does he → /wʌt dʌz iː/',
          tip: {
            vi: 'Khi nói tự nhiên, âm /h/ trong "he" lướt rất nhẹ: "what does-ee do?"',
            en: 'In natural speech, the /h/ in "he" softens: "what does-(h)e do?"',
          },
          example: 'What does he do? · Where does he live?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Bạn A', text: 'Who is this in your photo?', pauseAfterSec: 4 },
        { speaker: 'B', speakerLabel: 'Bạn B', text: 'This is my friend Minh.', pauseAfterSec: 2 },
        { speaker: 'A', speakerLabel: 'Bạn A', text: 'How old is he, and what does he do?', pauseAfterSec: 5 },
        { speaker: 'B', speakerLabel: 'Bạn B', text: 'He is twenty-nine years old. He is an office worker.', pauseAfterSec: 2 },
        { speaker: 'A', speakerLabel: 'Bạn A', text: 'Where does he live? Does he like coffee?', pauseAfterSec: 5 },
        { speaker: 'B', speakerLabel: 'Bạn B', text: 'He lives in Ho Chi Minh City. Yes, he loves iced coffee!', pauseAfterSec: 2 },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại về Minh 2 lần, sau đó tự đóng vai trả lời vào khoảng nghỉ sau mỗi câu hỏi của Bạn A.', en: 'Listen twice, then answer Speaker A’s questions out loud during the pauses.' },
        { vi: 'Thu âm 1 đoạn hỏi–đáp ngắn về 1 người thân thật của bạn.', en: 'Record a short Q&A about one real person in your life.' },
      ],
      voicePromptEn: 'This is my friend Minh. He is 29 years old. He works in an office and lives in Ho Chi Minh City. Yes, he likes coffee!',
      voicePromptVi: 'Đây là bạn mình, Minh. Anh ấy 29 tuổi, làm văn phòng ở TP.HCM. Đúng rồi, anh ấy thích cà phê!',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói mẫu 1 phút giới thiệu bạn Lan (tốc độ chậm & thường) — chuẩn bị cho đầu ra cuối tuần!',
        en: 'Day 5: 1-minute model talk about Lan at 2 speeds!',
      },
    },
    {
      dayNumber: 5,
      slug: 'introduce-someone-1-min',
      title: { vi: 'Giới thiệu 1 người trong 1 phút (2 tốc độ)', en: 'Introduce Someone in 1 Minute' },
      subtitle: { vi: 'Bài mẫu về Lan & khung từ khóa 7 bước không đọc script', en: 'Model story about Lan & 7-keyword unscripted frame' },
      goal: {
        vi: 'Nhại theo trọn bài mẫu về Lan rồi tự thu âm 45–60 giây giới thiệu một người thân/bạn bè của bạn mà không nhìn chữ.',
        en: 'Shadow Lan’s model and record a 45–60s unscripted talk about someone you know.',
      },
      intro: {
        vi: 'Đây là ngày bạn ghép mọi thứ thành một bài nói 1 phút hoàn chỉnh! Mình dùng khung 7 từ khóa cực dễ nhớ: Ai → Tuổi → Nghề → Nơi ở → Giờ thức dậy → Sở thích / Không thích → Lần gặp gần nhất. Bạn có thể bấm nút giảm tốc 0.8x trước rồi tăng lên 1.0x nhé!',
        en: 'Assemble your full 1-minute talk today using 7 simple keywords: Who → Age → Job → City → Morning → Likes/Dislikes → Last weekend.',
      },
      vocab: [
        { en: 'in her free time', ipa: '/ɪn hɚ friː taɪm/', vi: 'vào thời gian rảnh của cô ấy', example: 'In her free time, she reads books.' },
        { en: "doesn't like", ipa: '/ˈdʌz.ənt laɪk/', vi: 'không thích (he/she)', example: "She likes coffee, but she doesn't like beer." },
        { en: 'read books', ipa: '/riːd bʊks/', vi: 'đọc sách', example: 'She reads books every evening.' },
      ],
      patterns: [
        {
          en: "She likes [A], but she doesn't like [B].",
          vi: 'Cô ấy thích [A], nhưng không thích [B].',
          note: { vi: 'Dùng "but" để tạo câu ghép tự nhiên, nâng hẳn trình nói lên A1!', en: 'Combining with "but" immediately upgrades your A1 fluency!' },
        },
      ],
      pronunciation: [
        {
          sound: 'reads /riːdz/ & gets up /ɡets ʌp/',
          tip: {
            vi: 'Nối mượt "gets up" thành "ghét-sắp" và giữ âm /z/ ở reads.',
            en: 'Link "gets up" smoothly and keep voiced /z/ in reads.',
          },
          example: 'She gets up at 5:30. · She reads books.',
        },
      ],
      audioLines: [
        'This is my friend Lan. She is twenty-seven years old.',
        'She is a nurse, and she lives in Thu Duc.',
        'Every day, she gets up at five-thirty in the morning.',
        'In her free time, she reads books and listens to music.',
        "She likes coffee, but she doesn't like beer.",
        'Last weekend, I saw her at a café and we talked for two hours.',
      ],
      missionSteps: [
        { vi: 'Bật tốc độ 0.85x nghe & nhại từng câu bài mẫu về Lan, sau đó nâng lên 1.0x đọc nối cả bài.', en: 'Shadow at 0.85x first, then shadow the whole talk at 1.0x.' },
        { vi: 'Ghi nhanh 7 từ khóa về một người thân/bạn của bạn (không viết cả câu).', en: 'Jot down 7 keywords about someone in your life.' },
        { vi: 'Thu âm 45–60 giây giới thiệu người đó không nhìn chữ, rồi nghe lại kiểm tra xem đủ đuôi -s chưa nhé!', en: 'Record a 45–60s unscripted talk and check your -s endings!' },
      ],
      voicePromptEn: "This is my friend Lan. She is 27 years old and works as a nurse in Thu Duc. She gets up at 5:30. In her free time, she reads books. She likes coffee, but she doesn't like beer.",
      voicePromptVi: 'Đây là bạn mình Lan, 27 tuổi, làm y tá ở Thủ Đức. Cô ấy dậy lúc 5:30, rảnh hay đọc sách. Cô ấy thích cà phê nhưng không thích bia.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh He/She & V-s + Chính tả ngắn!',
        en: 'Day 6: He/She & V-s Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'family-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Gia đình & He/She + V-s', en: 'Speed Drill: Family & He/She + V-s' },
      subtitle: { vi: 'Đổi chủ ngữ nhanh & trả lời 6 câu hỏi về người thân trong 5 giây', en: 'Rapid he/she verb shifts & 6 family Q&A prompts' },
      goal: {
        vi: 'Bật đúng he/she, his/her và động từ thêm -s dưới áp lực thời gian mà không bị trượt ngữ pháp.',
        en: 'Nail he/she, his/her, and -s endings rapidly under time pressure.',
      },
      intro: {
        vi: 'Hôm nay mình kiểm tra độ nhạy của miệng với he/she + V-s! Đừng suy nghĩ quá lâu — nghe câu hỏi ở Speed Drill là bật ngay câu trả lời đủ chủ ngữ và đuôi -s nhé.',
        en: 'Test your reflex with he/she + V-s! Answer every Speed Drill prompt aloud with crisp endings.',
      },
      vocab: [
        { en: 'close friend', ipa: '/kloʊs frend/', vi: 'bạn thân', example: 'Lan is my close friend.' },
        { en: 'older / younger', ipa: '/ˈoʊl.dɚ/ · /ˈjʌŋ.ɡɚ/', vi: 'lớn hơn (anh/chị) / nhỏ hơn (em)', example: 'I have one younger sister.' },
      ],
      patterns: [
        {
          en: 'He/She lives in… and works as a…',
          vi: 'Anh/Chị ấy sống ở… và làm nghề…',
          note: { vi: 'Cặp đôi "lives + works" luôn song hành với đuôi -s!', en: 'Pair "lives + works" automatically!' },
        },
      ],
      pronunciation: [
        {
          sound: 'close /kloʊs/ (tính từ "thân")',
          tip: {
            vi: 'Close friend đọc âm cuối /s/ (cờ-lâu-s), khác với động từ đóng cửa close (/z/).',
            en: '"Close friend" ends in /s/, unlike the verb "close" (/z/).',
          },
          example: 'close friend · older brother · younger sister',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'How many people are in your family?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What is your mother’s name, and what does she do?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Where does your father live?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Does your best friend like coffee?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What does your brother or sister do in their free time?', pauseAfterSec: 5 },
      ],
      missionSteps: [
        { vi: 'Chạy 2 vòng Speed Q&A Drill bên dưới, chú ý kiểm tra mỗi câu trả lời đều có đuôi -s đúng.', en: 'Run 2 full rounds of the Speed Drill, checking every -s ending.' },
        { vi: 'Thu âm trả lời nối tiếp 3 câu hỏi về gia đình bạn.', en: 'Record 3 consecutive answers about your family.' },
      ],
      voicePromptEn: 'There are four people in my family. My mother is a teacher. She lives in Da Nang and loves cooking.',
      voicePromptVi: 'Gia đình mình có 4 người. Mẹ mình là giáo viên, sống ở Đà Nẵng và thích nấu ăn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai giới thiệu 2 người trong 1 phút không nhìn script & Chấm điểm Tuần 13!',
        en: 'Day 7: Role-Play introducing 2 people in 1 minute & Week 13 rubric!',
      },
      speedDrill: [
        {
          id: 'w13-sd-1',
          promptEn: 'How many people are in your family?',
          promptVi: 'Gia đình bạn có mấy người?',
          sampleAnswerEn: 'There are four people: my parents, my brother, and me.',
          sampleAnswerVi: 'Có 4 người: bố mẹ, anh trai và mình.',
          targetSeconds: 4,
        },
        {
          id: 'w13-sd-2',
          promptEn: 'What does your father do?',
          promptVi: 'Bố bạn làm nghề gì?',
          sampleAnswerEn: 'He is a driver. He works in Da Nang.',
          sampleAnswerVi: 'Bố mình là tài xế, làm việc ở Đà Nẵng.',
          targetSeconds: 4,
        },
        {
          id: 'w13-sd-3',
          promptEn: 'What does your mother like doing in her free time?',
          promptVi: 'Mẹ bạn thích làm gì khi rảnh?',
          sampleAnswerEn: 'She loves cooking and watching TV.',
          sampleAnswerVi: 'Mẹ thích nấu ăn và xem TV.',
          targetSeconds: 4,
        },
        {
          id: 'w13-sd-4',
          promptEn: 'Does your close friend like coffee?',
          promptVi: 'Bạn thân của bạn có thích cà phê không?',
          sampleAnswerEn: "Yes, she does! She likes coffee, but she doesn't like beer.",
          sampleAnswerVi: 'Có chứ! Cô ấy thích cà phê nhưng không thích bia.',
          targetSeconds: 5,
        },
        {
          id: 'w13-sd-5',
          promptEn: 'When did you last see your close friend?',
          promptVi: 'Lần gần nhất bạn gặp bạn thân là khi nào?',
          sampleAnswerEn: 'Last weekend, I saw her at a café.',
          sampleAnswerVi: 'Cuối tuần trước mình gặp cô ấy ở quán cà phê.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'introduce-two-people-roleplay',
      title: { vi: 'Đóng vai: Giới thiệu 2 người trong 1 phút', en: 'Role-Play: Introduce 2 People in 1 Minute' },
      subtitle: { vi: 'Xem ảnh trò chuyện cùng bạn ngoại quốc Alex & chốt đầu ra Tuần 13', en: 'Photo chat with Alex & 1-minute unscripted milestone' },
      goal: {
        vi: 'Đạt trọn đầu ra Tuần 13: giới thiệu 2 người (1 người thân + 1 người bạn) trong 1 phút không đọc script.',
        en: 'Hit the Week 13 goal: introduce 2 people in 1 minute without reading a script.',
      },
      intro: {
        vi: 'Ngày chốt Tuần 13 rồi! Bạn đang ngồi uống cà phê với người bạn mới Alex và mở điện thoại cho Alex xem 2 bức ảnh (một người thân và một người bạn thân). Nhập vai trò chuyện tự nhiên rồi thu bài 1 phút chốt tuần nhé!',
        en: 'Week 13 finale! Over coffee, you show your new friend Alex photos of a family member and a close friend.',
      },
      vocab: [
        { en: 'photo', ipa: '/ˈfoʊ.t̬oʊ/', vi: 'bức ảnh', example: 'Look at this photo!' },
        { en: 'kind / funny', ipa: '/kaɪnd/ · /ˈfʌn.i/', vi: 'tốt bụng / vui tính', example: 'He is very kind and funny.' },
      ],
      patterns: [
        {
          en: 'And in this photo, this is my [friend / brother]…',
          vi: 'Còn trong tấm ảnh này, đây là [bạn / anh trai] của mình…',
          note: { vi: 'Câu chuyển mượt mà từ người thứ 1 sang người thứ 2.', en: 'Smooth transition from person #1 to person #2.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Kiểm tra âm /ð/ & đuôi -s',
          tip: {
            vi: 'Giữ rõ âm /ð/ ở father, mother, brother và âm -s ở lives, works, likes suốt 1 phút nói nhé!',
            en: 'Keep crisp /ð/ and -s endings all through your 1-minute talk!',
          },
          example: 'My mother lives… · My friend works…',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Alex', text: 'Oh, nice photo! Who is this?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'This is my brother Long. He is 24 and he is an engineer in Ho Chi Minh City.' },
        { speaker: 'A', speakerLabel: 'Alex', text: 'Cool! What does he like doing? And who is the person next to him?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'He loves football. And this is my close friend Lan—she is a nurse in Thu Duc and loves reading books!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng Alex.', en: 'Complete the Interactive Role-Play with Alex.' },
        { vi: 'Bật máy thu âm nói liền mạch 1 phút giới thiệu 2 người (không nhìn script) rồi tự chấm bảng 10 điểm!', en: 'Record your 1-minute unscripted introduction of 2 people and score the rubric!' },
      ],
      voicePromptEn: 'First, this is my brother Long. He is 24, works as an engineer in Ho Chi Minh City, and loves football. Second, this is my close friend Lan. She is 27, works as a nurse, and reads books in her free time.',
      voicePromptVi: 'Đầu tiên là anh Long 24 tuổi, kỹ sư ở TP.HCM, thích đá bóng. Thứ hai là bạn thân Lan 27 tuổi, y tá, rảnh hay đọc sách.',
      nextDayTeaser: {
        vi: 'Tuần 14: Thói quen hằng ngày nâng cao với do/does, don\'t/doesn\'t & câu hỏi Yes/No!',
        en: 'Week 14: Daily Routines with do/does & Yes/No questions!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn đang trò chuyện tại quán cà phê với Alex và mở ảnh giới thiệu 2 người quan trọng với mình.',
          en: 'At a café, you show Alex two photos and introduce a family member and a close friend.',
        },
        partnerName: 'Alex',
        lines: [
          {
            speaker: 'partner',
            en: 'Oh, lovely photo! Who is this smiling next to you?',
            vi: 'Ồ, ảnh đẹp quá! Ai đang cười đứng cạnh bạn thế?',
          },
          {
            speaker: 'learner',
            en: 'This is my brother Long. He is twenty-four years old and he is an engineer.',
            vi: 'Đây là anh trai mình, Long. Anh ấy 24 tuổi và là kỹ sư.',
            hint: { vi: 'Giới thiệu người 1: tên + tuổi + nghề', en: 'Person 1: name + age + job' },
          },
          {
            speaker: 'partner',
            en: 'Nice! Where does he live, and what does he do in his free time?',
            vi: 'Tuyệt! Anh ấy sống ở đâu và khi rảnh hay làm gì?',
          },
          {
            speaker: 'learner',
            en: 'He lives in Ho Chi Minh City. In his free time, he plays football.',
            vi: 'Anh ấy sống ở TP.HCM. Khi rảnh anh ấy hay chơi bóng đá.',
            hint: { vi: 'Nhớ thêm -s cho lives, plays!', en: 'Remember -s on lives and plays!' },
          },
          {
            speaker: 'partner',
            en: 'And who is in this second photo?',
            vi: 'Còn ai trong tấm ảnh thứ hai này vậy?',
          },
          {
            speaker: 'learner',
            en: "This is my close friend Lan. She is a nurse in Thu Duc. She loves coffee and reads books, but she doesn't like beer.",
            vi: 'Đây là bạn thân mình, Lan. Cô ấy là y tá ở Thủ Đức, thích cà phê và đọc sách nhưng không thích bia.',
            hint: { vi: 'Giới thiệu người 2: nghề + nơi ở + thích/không thích', en: 'Person 2: job + city + likes/dislikes' },
          },
          {
            speaker: 'partner',
            en: 'They both sound wonderful! Thanks for telling me about them!',
            vi: 'Cả hai người nghe thật tuyệt! Cảm ơn bạn đã kể về họ nhé!',
          },
          {
            speaker: 'learner',
            en: "You're welcome! I'd love to hear about your family too.",
            vi: 'Không có gì đâu! Mình cũng rất muốn nghe về gia đình bạn nữa.',
          },
        ],
      },
    },
  ],
});

const WEEK_14 = buildWeekLessons({
  weekNumber: 14,
  level: 'Level A1 Daily',
  weekTitleVi: 'Thói quen hằng ngày (Do / Does)',
  weekTitleEn: 'Daily Routines (Do / Does)',
  days: [
    {
      dayNumber: 1,
      slug: 'daily-routine-verbs',
      title: { vi: 'Nhịp sinh hoạt cả ngày (Nghe nhận diện)', en: 'Full Daily Routine (Blind Listening)' },
      subtitle: { vi: 'Get up, have breakfast, go to work, start, finish, go home', en: 'Core daily routine verbs & 8-sentence blind listening' },
      goal: {
        vi: 'Nghe nhận diện nhanh các động từ thói quen ở cả ngôi I và He/She rồi nhại đúng nhịp.',
        en: 'Recognize daily routine actions across I and he/she and shadow cleanly.',
      },
      intro: {
        vi: 'Ở Level A0 bạn đã gặp chủ đề thói quen, nhưng sang Tuần 14 (Level A1) mình sẽ nâng cấp toàn diện: câu dài hơn, tốc độ nghe thật hơn và làm chủ trọn vẹn do/does, don\'t/doesn\'t để cuối tuần kể 1 ngày trọn vẹn trong 1 phút!',
        en: 'Week 14 upgrades your daily routine talk to true A1 speed, adding full do/does questions and negatives.',
      },
      vocab: [
        { en: 'get up', ipa: '/ɡet ʌp/', vi: 'thức dậy (ra khỏi giường)', example: 'I get up at 6:15 every morning.' },
        { en: 'have breakfast', ipa: '/hæv ˈbrek.fəst/', vi: 'ăn sáng', example: 'She has breakfast at 7:00.' },
        { en: 'go to work', ipa: '/ɡoʊ tuː wɝːk/', vi: 'đi làm', example: 'I go to work by motorbike.' },
        { en: 'start / finish work', ipa: '/stɑːrt/ · /ˈfɪn.ɪʃ/', vi: 'bắt đầu / tan làm', example: 'He starts work at 8:30 and finishes at 5:30.' },
        { en: 'go home', ipa: '/ɡoʊ hoʊm/', vi: 'về nhà (không có "to")', example: 'I go home at 6:00 PM.' },
        { en: 'go to bed', ipa: '/ɡoʊ tuː bed/', vi: 'đi ngủ', example: 'I usually go to bed at 10:30.' },
      ],
      patterns: [
        {
          en: 'I [start work] at [8:30] and [finish] at [5:30].',
          vi: 'Mình [bắt đầu làm] lúc [8:30] và [tan làm] lúc [5:30].',
          note: { vi: 'Lưu ý: "go home" KHÔNG có "to" (khác với go to work / go to bed).', en: 'Say "go home" without "to"!' },
        },
      ],
      pronunciation: [
        {
          sound: 'breakfast /ˈbrek.fəst/',
          tip: {
            vi: 'Đọc là BREK-fơst (không đọc là "brếch-phát" nhé!).',
            en: 'Pronounced BREK-fust, with a short /e/ and soft /fəst/.',
          },
          example: 'have breakfast · get up · go home',
        },
      ],
      audioLines: [
        'I get up at six-fifteen every weekday.',
        'I brush my teeth and have breakfast at home.',
        'At seven-thirty, I go to work by motorbike.',
        'I start work at eight-thirty and check my emails.',
        'At noon, I have lunch with my coworkers.',
        'I finish work at five-thirty and go home.',
        'In the evening, I cook dinner and practice English.',
        'I go to bed around ten-thirty.',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và trả lời 2 câu kiểm tra bên dưới.', en: 'Listen blindly first and answer the 2 quick questions.' },
        { vi: 'Nhại theo cả 8 câu 2 vòng rồi thu âm 4 câu kể sáng & chiều của bạn.', en: 'Shadow 2 rounds and record 4 sentences about your real day.' },
      ],
      voicePromptEn: 'I get up at 6:30 and have breakfast at 7:00. I start work at 8:30, finish at 5:30, and go home at 6:00.',
      voicePromptVi: 'Mình dậy lúc 6:30, ăn sáng lúc 7:00. Mình bắt đầu làm lúc 8:30, tan làm lúc 5:30 và về nhà lúc 6:00.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe lịch sinh hoạt một ngày của anh Tâm & chép chính tả 5 câu!',
        en: 'Day 2: Tam’s daily timetable listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 8 câu trên và bắt đúng khung giờ:', en: 'Catch the right times from the audio:' },
        items: [
          {
            id: 'w14d1-q1',
            question: { vi: 'Người nói đi làm bằng phương tiện gì lúc 7:30?', en: 'How does the speaker commute at 7:30?' },
            options: ['Xe buýt', 'Xe máy (motorbike)', 'Đi bộ'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "At seven-thirty, I go to work by motorbike."', en: 'By motorbike.' },
          },
          {
            id: 'w14d1-q2',
            question: { vi: 'Người nói tan làm lúc mấy giờ?', en: 'What time does the speaker finish work?' },
            options: ['5:00 chiều', '5:30 chiều', '6:30 tối'],
            correctIndex: 1,
            explanation: { vi: 'Câu 6 nói: "I finish work at five-thirty and go home."', en: 'At 5:30.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'tams-daily-timetable',
      title: { vi: 'Một ngày của Tâm (Nghe chi tiết & Chép chính tả)', en: "Tam's Daily Schedule (Listening & Dictation)" },
      subtitle: { vi: 'Nghe bắt lịch trình từ sáng tới tối của Tâm & chép 5 câu chuẩn', en: 'Track Tam’s day from morning to night + 5-line dictation' },
      goal: {
        vi: 'Nghe lấy chính xác giờ giấc và hoạt động của người thứ 3 (anh Tâm), chép chính tả và kể lại.',
        en: 'Extract exact schedule details about Tam, complete dictation, and retell.',
      },
      intro: {
        vi: 'Hôm nay mình theo chân anh Tâm — một nhân viên thiết kế ở Đà Nẵng — xem một ngày bình thường của anh ấy diễn ra thế nào nhé. Nhớ quy tắc A1: nghe lần 1 không nhìn chữ!',
        en: 'Follow Tam, a designer in Da Nang, through a typical workday. Rule #1: listen first without peeking!',
      },
      vocab: [
        { en: 'take a shower', ipa: '/teɪk ə ˈʃaʊ.ɚ/', vi: 'tắm vòi sen', example: 'He takes a shower at 6:30.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'đi lại (từ nhà tới chỗ làm)', example: 'His commute takes 20 minutes.' },
        { en: 'take a nap', ipa: '/teɪk ə næp/', vi: 'ngủ trưa ngắn', example: 'He takes a short nap at noon.' },
        { en: 'exercise', ipa: '/ˈek.sɚ.saɪz/', vi: 'tập thể dục', example: 'He exercises after work.' },
      ],
      patterns: [
        {
          en: 'After work, he [exercises] and then [cooks dinner].',
          vi: 'Sau giờ làm, anh ấy [tập thể dục] rồi [nấu bữa tối].',
          note: { vi: 'Dùng "and then" để nối chuỗi hoạt động cực mượt.', en: '"And then" links routines naturally.' },
        },
      ],
      pronunciation: [
        {
          sound: 'exercises /ˈek.sɚ.saɪ.zɪz/',
          tip: {
            vi: 'Đọc rõ 4 nhịp nhẹ: ÉK-sơ-sai-ziz (thêm /ɪz/ ở ngôi He/She).',
            en: 'Add /ɪz/ for he/she: EK-ser-sy-ziz.',
          },
          example: 'takes a shower · exercises · finishes',
        },
      ],
      audioLines: [
        'Tam is a graphic designer in Da Nang. He gets up at six o’clock.',
        'He takes a shower and drinks a cup of black coffee—he does not eat a big breakfast.',
        'He leaves home at seven-forty and starts work at eight.',
        'At twelve, he eats lunch with his team and takes a twenty-minute nap.',
        'He finishes work at five-thirty, exercises at the park, and goes to bed at eleven.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lượt không nhìn chữ và trả lời câu hỏi về lịch của anh Tâm.', en: 'Listen twice blindly and answer the Tam quiz below.' },
        { vi: 'Bấm nghe từng câu 1–5 chép chính tả vào sổ tay rồi mở script kiểm tra từng chữ.', en: 'Dictate lines 1–5 into a notebook, then check against the script.' },
        { vi: 'Thu âm kể lại 1 ngày của anh Tâm trong 5 câu không nhìn chữ.', en: 'Record a 5-sentence retell of Tam’s day.' },
      ],
      voicePromptEn: "Tam gets up at 6, drinks black coffee, and starts work at 8. At noon he eats lunch and takes a nap. After work, he exercises at the park.",
      voicePromptVi: 'Tâm dậy lúc 6 giờ, uống cà phê đen và bắt đầu làm lúc 8 giờ. Buổi trưa anh ấy ăn cơm và ngủ trưa. Tan làm anh ấy tập thể dục ở công viên.',
      nextDayTeaser: {
        vi: 'Ngày 3: Làm chủ câu phủ định don\'t / doesn\'t & câu hỏi Do you / Does he!',
        en: 'Day 3: Mastering don\'t / doesn\'t & Do you / Does he!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết ngày làm việc của anh Tâm:', en: 'Check the details of Tam’s schedule:' },
        items: [
          {
            id: 'w14d2-q1',
            question: { vi: 'Buổi sáng anh Tâm ăn uống thế nào?', en: 'What does Tam have in the morning?' },
            options: ['Ăn sáng rất no', 'Uống cà phê đen, không ăn sáng nhiều', 'Không uống gì cả'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "He drinks a cup of black coffee—he does not eat a big breakfast."', en: 'He drinks black coffee and doesn’t eat a big breakfast.' },
          },
          {
            id: 'w14d2-q2',
            question: { vi: 'Sau khi tan làm lúc 5:30, anh Tâm làm gì?', en: 'What does Tam do after finishing work at 5:30?' },
            options: ['Đi siêu thị', 'Tập thể dục ở công viên', 'Đi uống cà phê với bạn'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "He finishes work at five-thirty, exercises at the park..."', en: 'He exercises at the park.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'do-does-negatives',
      title: { vi: "Do / Does & Phủ định Don't / Doesn't", en: "Do / Does & Don't / Doesn't" },
      subtitle: { vi: 'I work vs He works · Do you work? vs Does he work? · Don\'t vs Doesn\'t', en: 'Switching smoothly between affirmative, negative & questions' },
      goal: {
        vi: 'Phân biệt rạch ròi do/don\'t (cho I/you/we/they) và does/doesn\'t (cho he/she/it) trong giao tiếp thực tế.',
        en: 'Use do/don\'t and does/doesn\'t accurately in spoken routines.',
      },
      intro: {
        vi: 'Một mẹo cực dễ nhớ cho Tuần 14: khi "does" hoặc "doesn\'t" xuất hiện, nó đã gánh luôn chữ -s hộ động từ rồi! Nên ta nói "He works", nhưng sang phủ định và câu hỏi thì "He doesn\'t work" và "Does he work?" nhé!',
        en: 'Easy rule: once "does" or "doesn\'t" shows up, the main verb drops its -s ("He works" → "He doesn\'t work" / "Does he work?").',
      },
      vocab: [
        { en: "don't", ipa: '/doʊnt/', vi: 'không (I/you/we/they)', example: "I don't drink coffee at night." },
        { en: "doesn't", ipa: '/ˈdʌz.ənt/', vi: 'không (he/she/it)', example: "She doesn't work on Saturdays." },
        { en: 'weekday', ipa: '/ˈwiːk.deɪ/', vi: 'ngày trong tuần (T2–T6)', example: 'Do you cook on weekdays?' },
        { en: 'stay up late', ipa: '/steɪ ʌp leɪt/', vi: 'thức khuya', example: "He doesn't stay up late." },
      ],
      patterns: [
        {
          en: "I don't [verb], and he doesn't [verb].",
          vi: 'Mình không [làm], và anh ấy cũng không [làm].',
          note: { vi: 'Kiểm tra nhanh: sau don\'t và doesn\'t động từ luôn nguyên mẫu!', en: 'Always use the base verb after don\'t / doesn\'t.' },
        },
      ],
      pronunciation: [
        {
          sound: "don't /doʊnt/ vs doesn't /ˈdʌz.ənt/",
          tip: {
            vi: 'don\'t 1 nhịp tròn miệng; doesn\'t 2 nhịp rõ âm /z/ "ĐƠ-zầnt".',
            en: 'don’t is one beat (/doʊnt/); doesn’t is two beats with /z/ (/ˈdʌz.ənt/).',
          },
          example: "I don't cook. · She doesn't cook.",
        },
      ],
      audioLines: [
        "I work on weekdays, but I don't work on Sundays.",
        "He works at a bank, and he doesn't work from home.",
        'Do you drink coffee in the morning? — Yes, I do.',
        "Does she eat breakfast at home? — No, she doesn't.",
        "Do they stay up late? — No, they don't.",
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu kiểm tra phân biệt don\'t / doesn\'t bên dưới.', en: 'Listen and complete the don’t/doesn’t check below.' },
        { vi: 'Thu âm 2 việc bạn KHÔNG làm hằng ngày ("I don\'t…") và 2 việc người thân KHÔNG làm ("He/She doesn\'t…").', en: 'Record 2 things you don’t do and 2 things someone else doesn’t do.' },
      ],
      voicePromptEn: "I don't drink coffee at night, and I don't work on Sundays. My brother doesn't cook, and he doesn't stay up late.",
      voicePromptVi: 'Mình không uống cà phê buổi tối và không làm việc Chủ nhật. Anh mình không nấu ăn và cũng không thức khuya.',
      nextDayTeaser: {
        vi: 'Ngày 4: Luyện phản xạ 6 giây hỏi–đáp Yes/No với Do you…? & Does she…?!',
        en: 'Day 4: 6-second pause Yes/No Q&A with Do you…? & Does she…?!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu hỏi và câu trả lời đúng cặp do / does:', en: 'Pick the accurate do/does pair:' },
        items: [
          {
            id: 'w14d3-q1',
            question: { vi: 'Muốn hỏi "Chị ấy có làm việc vào thứ Bảy không?" và trả lời "Không":', en: 'How do you ask "Does she work on Saturday?" and answer "No"?' },
            options: [
              "Do she works on Saturday? — No, she don't.",
              "Does she work on Saturday? — No, she doesn't.",
              "Does she works on Saturday? — No, she doesn't.",
            ],
            correctIndex: 1,
            explanation: { vi: 'Dùng Does + she + work (nguyên mẫu) → No, she doesn\'t.', en: 'Does + she + base verb work → No, she doesn’t.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'yes-no-routine-qa',
      title: { vi: 'Hỏi–Đáp Yes/No có khoảng nghỉ 6 giây', en: 'Yes/No Routine Q&A (6s Pauses)' },
      subtitle: { vi: 'Do you…? — Yes, I do / No, I don\'t · Does he…? — Yes, he does', en: 'Fast natural answers plus 1 extra detail' },
      goal: {
        vi: 'Trả lời tự nhiên câu hỏi Yes/No kèm thêm 1 chi tiết nhỏ thay vì chỉ nói cộc lốc "Yes/No".',
        en: 'Answer Yes/No questions smoothly and add one natural follow-up detail.',
      },
      intro: {
        vi: 'Mẹo giao tiếp cực hay để nói chuyện cuốn hút hơn: khi ai đó hỏi "Do you cook dinner?", đừng chỉ trả lời "Yes, I do" rồi im lặng! Hãy cộng thêm 1 vế nhỏ: "Yes, I do. I usually cook simple food." Tập ngay với khoảng nghỉ 6 giây hôm nay nhé!',
        en: 'Upgrade your Yes/No answers: always add one tiny detail ("Yes, I do—I usually cook simple meals").',
      },
      vocab: [
        { en: 'cook at home', ipa: '/kʊk æt hoʊm/', vi: 'nấu ăn ở nhà', example: 'Yes, I do. I cook at home every evening.' },
        { en: 'eat out', ipa: '/iːt aʊt/', vi: 'đi ăn ngoài hàng', example: 'We eat out on Fridays.' },
        { en: 'walk to work', ipa: '/wɑːk tuː wɝːk/', vi: 'đi bộ đi làm', example: "No, I don't walk to work." },
      ],
      patterns: [
        {
          en: "Yes, I do. I [extra detail]. / No, I don't. I [alternative].",
          vi: 'Có chứ, mình [chi tiết thêm]. / Không, mình [làm cách khác].',
          note: { vi: 'Công thức 2 nhịp giúp bạn nói tự nhiên như người bản xứ!', en: 'The 2-beat reply keeps any chat flowing.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Do you → /də juː/ hoặc /dʒuː/',
          tip: {
            vi: 'Trong câu hỏi nhanh, "Do you" đọc lướt nhẹ "đơ-du", nhấn mạnh vào động từ phía sau (COOK, WORK, DRIVE).',
            en: 'Reduce "do you" lightly and stress the action verb (COOK, DRIVE, EXERCISE).',
          },
          example: 'Do you COOK dinner? · Does she DRIVE to work?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Câu hỏi 1', text: 'Do you get up early on weekdays?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 2', text: 'Do you drink coffee every morning?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 3', text: 'Do you cook dinner at home, or do you eat out?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 4', text: 'Does your best friend work in an office?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 5', text: 'Do you practice English every day?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Bấm phát audio và tận dụng trọn 6 giây khoảng nghỉ sau mỗi câu để trả lời to theo công thức 2 nhịp.', en: 'Use each 6-second pause to speak a 2-beat answer out loud.' },
        { vi: 'Thu âm trả lời đủ 5 câu hỏi trên bằng thông tin thật của bạn.', en: 'Record your real answers to all 5 prompts.' },
      ],
      voicePromptEn: "Yes, I do—I get up at 6:30. Yes, I drink coffee every morning. I usually cook dinner at home, and I practice English every evening.",
      voicePromptVi: 'Có chứ, mình dậy lúc 6:30. Mình uống cà phê mỗi sáng, thường nấu tối ở nhà và luyện tiếng Anh mỗi tối.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài mẫu 1 phút kể một ngày bình thường (tốc độ chậm & thường)!',
        en: 'Day 5: 1-minute "My Typical Day" model at 2 speeds!',
      },
    },
    {
      dayNumber: 5,
      slug: 'typical-day-1-min',
      title: { vi: 'Kể 1 ngày bình thường trong 1 phút', en: 'Describe a Typical Day in 1 Minute' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Sáng → Công việc → Trưa → Tối + điều không làm', en: '2-speed model covering morning, work, evening & negatives' },
      goal: {
        vi: 'Kể mạch lạc một ngày bình thường của chính bạn trong 1 phút có cả câu khẳng định và phủ định.',
        en: 'Tell your full daily routine in 1 unscripted minute using both positives and negatives.',
      },
      intro: {
        vi: 'Hôm nay mình ghép toàn bộ Tuần 14 thành một bài kể 1 phút hoàn chỉnh về 1 ngày làm việc điển hình! Có thêm câu phủ định ("I don\'t eat out much") nghe cực kỳ tự nhiên và có chiều sâu.',
        en: 'Assemble your complete 1-minute routine today—mixing positives and negatives makes you sound authentically A1!',
      },
      vocab: [
        { en: 'a normal weekday', ipa: '/ə ˈnɔːr.məl ˈwiːk.deɪ/', vi: 'một ngày thường bình thường', example: 'On a normal weekday, I get up at 6:30.' },
        { en: 'after work', ipa: '/ˈæf.tɚ wɝːk/', vi: 'sau giờ tan làm', example: 'After work, I go to the gym.' },
        { en: 'before bed', ipa: '/bɪˈfɔːr bed/', vi: 'trước khi đi ngủ', example: 'Before bed, I read for 15 minutes.' },
      ],
      patterns: [
        {
          en: 'On a normal weekday, I… After work, I… Before bed, I…',
          vi: 'Vào ngày thường, mình… Sau giờ làm, mình… Trước khi ngủ, mình…',
          note: { vi: '3 mốc thời gian này tự động sắp xếp bài nói gọn gàng từ đầu tới cuối!', en: 'These 3 anchors structure your 1-minute talk effortlessly.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp 0.85x → 1.0x',
          tip: {
            vi: 'Hãy nhại 1 vòng ở tốc độ chậm 0.85x cho chắc từng âm đuôi, sau đó nâng lên 1.0x cho mượt nhịp.',
            en: 'Shadow at 0.85x for clean endings, then at 1.0x for smooth rhythm.',
          },
          example: 'On a normal weekday, // I get up at 6:30...',
        },
      ],
      audioLines: [
        'On a normal weekday, I get up at six-thirty and take a quick shower.',
        "I have a light breakfast and coffee at home—I don't buy breakfast outside.",
        'I leave home at seven-forty and go to work by motorbike.',
        'I start work at eight-thirty, check emails, and have lunch at noon.',
        'I finish work at five-thirty and go home to cook dinner.',
        "In the evening, I study English for thirty minutes and relax. I don't stay up late—I go to bed at ten-thirty.",
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Listen and shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài nói 1 phút kể một ngày thật của chính bạn không nhìn chữ!', en: 'Record your own 1-minute daily routine without reading!' },
      ],
      voicePromptEn: "On a normal weekday, I get up at 6:30 and have breakfast at home. I start work at 8:30 and finish at 5:30. After work, I cook dinner and study English. I don't stay up late.",
      voicePromptVi: 'Vào ngày thường, mình dậy lúc 6:30, ăn sáng ở nhà, làm việc từ 8:30 đến 5:30. Tan làm mình nấu tối, học tiếng Anh và không thức khuya.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh Do / Does & Don\'t / Doesn\'t!',
        en: 'Day 6: Do / Does Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'do-does-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Thói quen & Do/Does', en: 'Speed Drill: Daily Routine & Do/Does' },
      subtitle: { vi: 'Phản hồi nhanh 6 câu hỏi đan xen cả "Do you…?" và "Does he/she…?"', en: 'Rapid answers mixing Do you…? and Does he/she…?' },
      goal: {
        vi: 'Chuyển mượt giữa do/don\'t và does/doesn\'t ngay trong cuộc trò chuyện tốc độ thật.',
        en: 'Switch effortlessly between do/don’t and does/doesn’t at real speed.',
      },
      intro: {
        vi: 'Thử thách "đổi ngôi thần tốc": câu 1 hỏi bạn (Do you…), câu 2 bất ngờ hỏi về người thân (Does your mom/brother…)! Bấm chạy Speed Drill để rèn phản xạ siêu sắc bén nhé.',
        en: 'Rapid subject-switch challenge! Questions jump between "Do you…?" and "Does he/she…?"—stay sharp!',
      },
      vocab: [
        { en: 'early bird', ipa: '/ˈɝː.li bɝːd/', vi: 'người hay dậy sớm', example: "I'm an early bird." },
        { en: 'night owl', ipa: '/naɪt aʊl/', vi: 'cú đêm (thức khuya)', example: 'My brother is a night owl.' },
      ],
      patterns: [
        {
          en: "I'm an early bird, so I get up at 6.",
          vi: 'Mình là kiểu người dậy sớm nên 6 giờ đã thức rồi.',
          note: { vi: 'Thành ngữ tiếng Anh siêu tự nhiên, ai nghe cũng thích!', en: 'Super natural idiom native speakers love!' },
        },
      ],
      pronunciation: [
        {
          sound: 'early /ˈɝː.li/ · owl /aʊl/',
          tip: {
            vi: 'Đọc early cong lưỡi nhẹ "Ơ-li" và owl là "ao-ơl".',
            en: 'Curl tongue for ER-ly; glide smoothly in owl (/aʊl/).',
          },
          example: 'early bird · night owl',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Are you an early bird or a night owl?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Do you eat breakfast before work?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Does your mother or father drink coffee?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What time do you finish work?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Does your best friend exercise after work?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill below.' },
        { vi: 'Thu âm 3 câu trả lời có cả "Yes, I do" và "No, he/she doesn\'t".', en: 'Record 3 replies mixing "Yes, I do" and "No, he/she doesn’t".' },
      ],
      voicePromptEn: "I'm an early bird, so I get up at 6:30. Yes, I eat breakfast every morning. My father drinks tea—he doesn't drink coffee.",
      voicePromptVi: 'Mình là người dậy sớm, 6:30 đã dậy. Có, mình ăn sáng mỗi ngày. Bố mình uống trà, không uống cà phê.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai trò chuyện với đồng nghiệp mới về lịch sinh hoạt hằng ngày!',
        en: 'Day 7: New Colleague Routine Chat Role-Play!',
      },
      speedDrill: [
        {
          id: 'w14-sd-1',
          promptEn: 'Do you get up early on weekdays?',
          promptVi: 'Ngày thường bạn có dậy sớm không?',
          sampleAnswerEn: 'Yes, I do. I usually get up at 6:30.',
          sampleAnswerVi: 'Có chứ, mình thường dậy lúc 6:30.',
          targetSeconds: 4,
        },
        {
          id: 'w14-sd-2',
          promptEn: 'Do you drive a car to work?',
          promptVi: 'Bạn có lái ô tô đi làm không?',
          sampleAnswerEn: "No, I don't. I go to work by motorbike.",
          sampleAnswerVi: 'Không, mình đi làm bằng xe máy.',
          targetSeconds: 4,
        },
        {
          id: 'w14-sd-3',
          promptEn: 'Does your sister or brother work in an office?',
          promptVi: 'Anh/chị/em bạn có làm văn phòng không?',
          sampleAnswerEn: 'Yes, he does. He works as an engineer.',
          sampleAnswerVi: 'Có ạ. Anh ấy làm kỹ sư.',
          targetSeconds: 4,
        },
        {
          id: 'w14-sd-4',
          promptEn: 'Does your friend cook dinner every night?',
          promptVi: 'Bạn của bạn có nấu bữa tối mỗi đêm không?',
          sampleAnswerEn: "No, she doesn't. She often eats out.",
          sampleAnswerVi: 'Không, cô ấy hay đi ăn ngoài.',
          targetSeconds: 4,
        },
        {
          id: 'w14-sd-5',
          promptEn: 'Do you stay up late on weekdays?',
          promptVi: 'Ngày thường bạn có thức khuya không?',
          sampleAnswerEn: "No, I don't. I go to bed around 10:30.",
          sampleAnswerVi: 'Không, mình đi ngủ tầm 10:30.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'colleague-routine-roleplay',
      title: { vi: 'Đóng vai: Hỏi thăm nếp sống đồng nghiệp mới', en: 'Role-Play: Routine Chat with a New Colleague' },
      subtitle: { vi: 'Trao đổi thói quen hằng ngày với Vy & tự chấm điểm Tuần 14', en: 'Compare workdays with Vy & Week 14 rubric' },
      goal: {
        vi: 'Trò chuyện tự nhiên về lịch sinh hoạt và nói bài 1 phút kể một ngày của bạn không nhìn chữ.',
        en: 'Chat naturally about daily routines and deliver a 1-minute unscripted talk.',
      },
      intro: {
        vi: 'Vy mới chuyển vào team của bạn! Hai người cùng ăn trưa và trò chuyện về nếp sinh hoạt hằng ngày. Chạy Role-Play với Vy rồi chốt điểm Tuần 14 thật xuất sắc nhé!',
        en: 'Vy just joined your team! Chat over lunch about your workdays and wrap up Week 14.',
      },
      vocab: [
        { en: 'same here', ipa: '/seɪm hɪr/', vi: 'mình cũng vậy luôn', example: 'Oh, same here!' },
      ],
      patterns: [
        {
          en: 'Same here! What time do you usually [action]?',
          vi: 'Mình cũng thế! Bạn thường [làm gì] lúc mấy giờ?',
          note: { vi: 'Cách tạo đồng cảm siêu tự nhiên khi tám chuyện với đồng nghiệp.', en: 'Instant rapport-builder in everyday conversation.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn từ đối lập',
          tip: {
            vi: 'Khi so sánh, nhấn nhẹ vào từ khác biệt: "I drink COFFEE, but my sister drinks TEA."',
            en: 'Stress contrasting words: "I drink COFFEE, she drinks TEA."',
          },
          example: 'Same here! · What time do you finish?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Vy', text: 'Hey! What time do you usually get up for work?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'I get up at 6:30 and have a quick breakfast at home. How about you?' },
        { speaker: 'A', speakerLabel: 'Vy', text: "Same here! Do you cook dinner after work?" },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Yes, I do! I finish work at 5:30, cook dinner, and study English. I don't stay up late." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng đồng nghiệp Vy.', en: 'Complete the Interactive Role-Play with Vy.' },
        { vi: 'Tự chấm điểm Tuần 14 trên thang 10 trước khi sang Tuần 15!', en: 'Complete the Week 14 rubric!' },
      ],
      voicePromptEn: "I get up at 6:30, start work at 8:30, and finish at 5:30. After work, I cook dinner and practice English. I don't stay up late!",
      voicePromptVi: 'Mình dậy lúc 6:30, làm từ 8:30 tới 5:30. Tan làm mình nấu tối, luyện tiếng Anh và không thức khuya!',
      nextDayTeaser: {
        vi: 'Tuần 15: Giờ giấc, Thứ trong tuần (at/on/in) & Tần suất (always/usually/sometimes/never)!',
        en: 'Week 15: Telling Time, at/on/in & Frequency Adverbs!',
      },
      rolePlay: {
        scenario: {
          vi: 'Giờ nghỉ trưa ở công ty, bạn và đồng nghiệp mới Vy trò chuyện về thói quen đi làm hằng ngày.',
          en: 'Over lunch at work, you and new colleague Vy chat about your daily routines.',
        },
        partnerName: 'Vy',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! Do you live far from our office? What time do you get up?',
            vi: 'Chào bạn! Nhà bạn có xa công ty không? Bạn dậy lúc mấy giờ?',
          },
          {
            speaker: 'learner',
            en: 'Not too far! I get up at 6:30 and go to work by motorbike.',
            vi: 'Không xa lắm đâu! Mình dậy lúc 6:30 và đi làm bằng xe máy.',
            hint: { vi: 'Nói giờ thức dậy + phương tiện đi làm', en: 'Share wake-up time + commute' },
          },
          {
            speaker: 'partner',
            en: 'Nice! Do you eat breakfast at home or buy it on the way?',
            vi: 'Tuyệt! Bạn ăn sáng ở nhà hay mua trên đường đi?',
          },
          {
            speaker: 'learner',
            en: "I usually have breakfast at home—I don't eat out much on weekdays.",
            vi: 'Mình thường ăn sáng ở nhà—ngày thường mình không hay ăn ngoài.',
            hint: { vi: 'Trả lời có dùng cả khẳng định và phủ định don\'t', en: 'Include both positive and don’t' },
          },
          {
            speaker: 'partner',
            en: 'That’s super healthy! What do you do after you finish work at 5:30?',
            vi: 'Lành mạnh quá! Tan làm lúc 5:30 xong bạn hay làm gì?',
          },
          {
            speaker: 'learner',
            en: 'I go home, cook dinner, and study English for thirty minutes. How about you?',
            vi: 'Mình về nhà nấu tối và học tiếng Anh 30 phút. Còn bạn thì sao?',
            hint: { vi: 'Kể 2–3 việc buổi tối + hỏi lại Vy', en: 'Share evening routine + ask back' },
          },
          {
            speaker: 'partner',
            en: 'Same here! I exercise a bit and go to bed early.',
            vi: 'Mình cũng gần giống vậy! Tập thể dục chút rồi đi ngủ sớm.',
          },
          {
            speaker: 'learner',
            en: "Awesome! Let's grab coffee together tomorrow morning!",
            vi: 'Tuyệt quá! Sáng mai mình rủ nhau uống cà phê nhé!',
          },
        ],
      },
    },
  ],
});

const WEEK_15 = buildWeekLessons({
  weekNumber: 15,
  level: 'Level A1 Daily',
  weekTitleVi: 'Giờ giấc, Giới từ at/on/in & Tần suất',
  weekTitleEn: 'Time, at/on/in & Frequency',
  days: [
    {
      dayNumber: 1,
      slug: 'telling-time-and-days',
      title: { vi: 'Đọc giờ tự nhiên & Thứ trong tuần', en: 'Natural Time & Days of the Week' },
      subtitle: { vi: 'Quarter past, half past, 7:15, 8:30 & nghe bắt giờ chính xác', en: 'Quarter past, half past & crisp time listening' },
      goal: {
        vi: 'Nghe hiểu ngay cả hai cách nói giờ (seven-fifteen & a quarter past seven) và phát âm chuẩn 7 thứ.',
        en: 'Understand both digital and quarter/half-past times plus all 7 days cleanly.',
      },
      intro: {
        vi: 'Tuần 15 giúp bạn kể lịch trình cả tuần thật rành mạch! Ngoài cách đọc số trực tiếp (7:15 = seven-fifteen), người bản xứ cũng hay nói "quarter past seven" (7 giờ 15) và "half past eight" (8 giờ rưỡi). Mình nghe quen tai luôn nhé!',
        en: 'Week 15 builds your weekly schedule fluency—including quarter past, half past, and crisp weekday pronunciation.',
      },
      vocab: [
        { en: 'a quarter past seven', ipa: '/ə ˈkwɔːr.t̬ɚ pæst ˈsev.ən/', vi: '7 giờ 15 phút', example: 'The bus comes at a quarter past seven.' },
        { en: 'half past eight', ipa: '/hæf pæst eɪt/', vi: '8 giờ 30 phút', example: 'We start at half past eight.' },
        { en: 'a quarter to six', ipa: '/ə ˈkwɔːr.t̬ɚ tuː sɪks/', vi: '6 giờ kém 15 (5:45)', example: 'I leave at a quarter to six.' },
        { en: 'Tuesday / Thursday', ipa: '/ˈtuːz.deɪ/ · /ˈθɝːz.deɪ/', vi: 'Thứ Ba / Thứ Năm', example: 'I have class on Tuesday and Thursday.' },
        { en: 'Wednesday', ipa: '/ˈwenz.deɪ/', vi: 'Thứ Tư (chữ d câm!)', example: 'We meet on Wednesday.' },
      ],
      patterns: [
        {
          en: 'The meeting is at [half past eight / 8:30].',
          vi: 'Cuộc họp diễn ra lúc [8 giờ 30].',
          note: { vi: 'Bạn hoàn toàn có thể nói "eight-thirty" cho nhanh, nhưng cần nghe hiểu được "half past eight" khi người khác nói!', en: 'Say "eight-thirty" anytime—just train your ear to recognize "half past eight"!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Wednesday /ˈwenz.deɪ/ & Thursday /ˈθɝːz.deɪ/',
          tip: {
            vi: 'Wednesday chỉ đọc 2 âm tiết là WENZ-đây (chữ d ở giữa câm!). Thursday bắt đầu bằng /θ/ đặt lưỡi giữa hai răng.',
            en: 'Wednesday has 2 beats (WENZ-day); Thursday starts with /θ/.',
          },
          example: 'Tuesday · Wednesday · Thursday',
        },
      ],
      audioLines: [
        'On Monday, I wake up at a quarter past six.',
        'On Tuesday, our team meeting starts at half past eight.',
        'On Wednesday, I have lunch with clients at twelve-fifteen.',
        'On Thursday, I finish work at a quarter to six.',
        'On Friday evening, I meet my friends at seven-thirty.',
        'On weekends, I sleep in until nine o’clock!',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm bài kiểm tra bắt giờ bên dưới.', en: 'Listen blindly and complete the time-catching quiz below.' },
        { vi: 'Luyện đọc rõ 3 thứ dễ nhầm nhất: Tuesday, Wednesday, Thursday rồi thu âm 3 mốc giờ trong tuần của bạn.', en: 'Practice Tuesday, Wednesday, Thursday and record 3 real times from your week.' },
      ],
      voicePromptEn: 'On Tuesday, my meeting starts at half past eight. On Wednesday, I have lunch at twelve-fifteen. On Thursday, I finish work at five-forty-five.',
      voicePromptVi: 'Thứ Ba họp lúc 8:30. Thứ Tư mình ăn trưa lúc 12:15. Thứ Năm mình tan làm lúc 5:45.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe lịch cả tuần của chị Hoa & chép chính tả các mốc thời gian!',
        en: 'Day 2: Hoa’s weekly schedule listening & time dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại audio và chọn đúng con số giờ:', en: 'Convert the spoken times you heard:' },
        items: [
          {
            id: 'w15d1-q1',
            question: { vi: 'Cuộc họp thứ Ba bắt đầu lúc "half past eight" là mấy giờ?', en: 'What time is "half past eight"?' },
            options: ['8:15', '8:30', '7:30'],
            correctIndex: 1,
            explanation: { vi: 'Half past eight = 8:30 (8 giờ rưỡi).', en: 'Half past eight means 8:30.' },
          },
          {
            id: 'w15d1-q2',
            question: { vi: 'Thứ Năm người nói tan làm lúc "a quarter to six" là mấy giờ?', en: 'What time is "a quarter to six"?' },
            options: ['6:15', '5:45', '5:15'],
            correctIndex: 1,
            explanation: { vi: 'A quarter to six = 6 giờ kém 15 = 5:45.', en: 'A quarter to six means 5:45.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'hoas-weekly-schedule',
      title: { vi: 'Lịch tuần của Hoa (Nghe chi tiết & Chép chính tả)', en: "Hoa's Weekly Schedule (Listening & Dictation)" },
      subtitle: { vi: 'Nghe bắt lịch làm việc, lớp yoga, học tiếng Anh & cuối tuần của Hoa', en: 'Catch Hoa’s weekly timetable + 5-line dictation' },
      goal: {
        vi: 'Nghe nắm trọn lịch 7 ngày của chị Hoa, chép đúng 5 câu có giờ và thứ, sau đó kể lại.',
        en: 'Catch Hoa’s full weekly plan, dictate 5 time sentences, and retell.',
      },
      intro: {
        vi: 'Chị Hoa là một người quản lý thời gian siêu đỉnh: vừa đi làm, vừa tập yoga, vừa học tiếng Anh mà cuối tuần vẫn thư giãn! Cùng nghe xem lịch tuần của chị ấy sắp xếp thế nào nhé.',
        en: 'Hoa balances work, yoga, English study, and family time smoothly. Listen blindly first to map out her week!',
      },
      vocab: [
        { en: 'yoga class', ipa: '/ˈjoʊ.ɡə klæs/', vi: 'lớp tập yoga', example: 'She has yoga class on Monday evenings.' },
        { en: 'grocery shopping', ipa: '/ˈɡroʊ.sɚ.i ˈʃɑː.pɪŋ/', vi: 'đi chợ / siêu thị mua đồ ăn', example: 'She does grocery shopping on Saturday.' },
        { en: 'busy / free', ipa: '/ˈbɪz.i/ · /friː/', vi: 'bận rộn / rảnh rỗi', example: 'Thursday is her busiest day.' },
      ],
      patterns: [
        {
          en: 'On [Monday and Wednesday evenings], she goes to [yoga class].',
          vi: 'Vào [tối thứ Hai và thứ Tư], chị ấy đi [tập yoga].',
          note: { vi: 'Khi có thứ đi kèm buổi (Monday evenings), luôn dùng giới từ ON!', en: 'Whenever a day is named (Monday evenings), always use ON!' },
        },
      ],
      pronunciation: [
        {
          sound: 'grocery /ˈɡroʊ.sɚ.i/',
          tip: {
            vi: 'Đọc mượt "GRÂU-sơ-ri", nhấn âm đầu.',
            en: 'Stress the first syllable: GROH-ser-ee.',
          },
          example: 'grocery shopping · yoga class',
        },
      ],
      audioLines: [
        'Hoa has a very clear weekly schedule.',
        'She works at her office from Monday to Friday, at eight-thirty in the morning.',
        'On Monday and Wednesday evenings, she goes to a yoga class at six-thirty.',
        'On Tuesday and Thursday nights, she practices English online for one hour.',
        'On Saturday morning, she does grocery shopping, and on Sunday she always visits her parents.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và hoàn thành bài kiểm tra lịch của Hoa bên dưới.', en: 'Listen twice blindly and complete the quiz below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi mở script tự sửa lỗi giờ và thứ.', en: 'Dictate lines 1–5 and check every day and time.' },
        { vi: 'Thu âm tóm tắt lại lịch tuần của Hoa trong 4–5 câu.', en: 'Record a 4–5 sentence summary of Hoa’s week.' },
      ],
      voicePromptEn: 'Hoa works from Monday to Friday. On Monday and Wednesday evenings, she goes to yoga at 6:30. On Tuesday and Thursday, she studies English. On Sunday, she visits her parents.',
      voicePromptVi: 'Hoa làm từ thứ Hai đến thứ Sáu. Tối thứ Hai và thứ Tư chị đi tập yoga lúc 6:30. Thứ Ba và thứ Năm học tiếng Anh. Chủ nhật thăm bố mẹ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bí kíp nhớ vĩnh viễn giới từ at / on / in & vị trí của always, usually, sometimes, never!',
        en: 'Day 3: Never mix up at/on/in or frequency adverbs again!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lịch tuần của chị Hoa:', en: 'Check Hoa’s weekly timetable:' },
        items: [
          {
            id: 'w15d2-q1',
            question: { vi: 'Hoa đi tập yoga vào những tối nào?', en: 'Which evenings does Hoa go to yoga?' },
            options: ['Thứ Ba và Thứ Năm', 'Thứ Hai và Thứ Tư', 'Thứ Sáu và Thứ Bảy'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "On Monday and Wednesday evenings, she goes to a yoga class at six-thirty."', en: 'Monday and Wednesday evenings.' },
          },
          {
            id: 'w15d2-q2',
            question: { vi: 'Chủ nhật nào Hoa cũng làm gì?', en: 'What does Hoa always do on Sundays?' },
            options: ['Đi siêu thị', 'Thăm bố mẹ', 'Tập yoga'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "on Sunday she always visits her parents."', en: 'She always visits her parents.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'at-on-in-frequency',
      title: { vi: 'Giới từ at/on/in & Trạng từ tần suất', en: 'at/on/in & Frequency Adverbs' },
      subtitle: { vi: 'At 7, on Monday, in the morning + always / usually / sometimes / never', en: 'At/on/in triangle + always, usually, sometimes, never' },
      goal: {
        vi: 'Đặt đúng giới từ thời gian (at/on/in) và đặt đúng vị trí trạng từ tần suất trong câu.',
        en: 'Use at/on/in accurately and place frequency adverbs in the right spot.',
      },
      intro: {
        vi: 'Nhớ mẹo "Kim tự tháp nhỏ → lớn": AT cho giờ cụ thể (at 7:00, at night), ON cho ngày/thứ (on Monday), IN cho buổi/tháng/năm (in the morning). Còn always/usually/sometimes/never thì đứng TRƯỚC động từ thường ("I always drink coffee") và SAU "be" ("I am always on time")!',
        en: 'Remember the size pyramid: AT (exact time), ON (days), IN (parts of day/months). Frequency adverbs go BEFORE main verbs and AFTER "be"!',
      },
      vocab: [
        { en: 'always (100%)', ipa: '/ˈɑːl.weɪz/', vi: 'luôn luôn', example: 'I always drink water in the morning.' },
        { en: 'usually (80%)', ipa: '/ˈjuː.ʒu.ə.li/', vi: 'thường xuyên', example: 'I usually cook dinner at 6:30.' },
        { en: 'sometimes (50%)', ipa: '/ˈsʌm.taɪmz/', vi: 'thỉnh thoảng', example: 'I sometimes work from home on Friday.' },
        { en: 'rarely / never (0%)', ipa: '/ˈrer.li/ · /ˈnev.ɚ/', vi: 'hiếm khi / không bao giờ', example: 'I never drink coffee at night.' },
      ],
      patterns: [
        {
          en: 'I [always / usually / sometimes / never] [verb] [at / on / in] [time].',
          vi: 'Mình [luôn / thường / thỉnh thoảng / không bao giờ] [làm gì] vào [thời điểm].',
          note: { vi: 'Ví dụ chuẩn: "I usually go to the gym on Tuesday evenings."', en: 'Example: "I usually go to the gym on Tuesday evenings."' },
        },
      ],
      pronunciation: [
        {
          sound: 'usually /ˈjuː.ʒu.ə.li/',
          tip: {
            vi: 'Đọc nhẹ nhàng 3 nhịp "YUU-zhơ-li" (âm /ʒ/ rung nhẹ giống chữ gi mềm).',
            en: 'Smooth 3-beat flow: YOO-zhuh-lee.',
          },
          example: 'always · usually · sometimes · never',
        },
      ],
      audioLines: [
        'I always wake up at six-thirty in the morning.',
        'I usually have team meetings on Monday mornings.',
        'I sometimes eat out with coworkers on Fridays.',
        'I never drink coffee at night because I want to sleep well.',
        'I am always on time for work!',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu kiểm tra at/on/in bên dưới.', en: 'Listen and complete the at/on/in quiz below.' },
        { vi: 'Thu âm 4 câu thật về bản thân dùng đủ 4 mức: always, usually, sometimes, never!', en: 'Record 4 real sentences using always, usually, sometimes, and never!' },
      ],
      voicePromptEn: 'I always wake up at 6:30 in the morning. I usually work on weekdays. I sometimes eat out on Friday, and I never drink coffee at night.',
      voicePromptVi: 'Mình luôn dậy lúc 6:30 sáng. Mình thường làm việc ngày thường, thỉnh thoảng ăn ngoài thứ Sáu và không bao giờ uống cà phê ban đêm.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp nhịp 6 giây với "What time do you…?" và "How often do you…?"!',
        en: 'Day 4: 6-second Q&A with "What time…?" and "How often…?"!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu dùng đúng cả giới từ (at/on/in) lẫn vị trí trạng từ tần suất:', en: 'Pick the sentence with correct prepositions & adverb order:' },
        items: [
          {
            id: 'w15d3-q1',
            question: { vi: 'Câu nào hoàn toàn chuẩn tiếng Anh?', en: 'Which sentence is completely natural and accurate?' },
            options: [
              'I go always to yoga in Monday at the evening.',
              'I always go to yoga on Monday evenings at 6:30.',
              'I always go to yoga at Monday in 6:30.',
            ],
            correctIndex: 1,
            explanation: { vi: 'Always đứng trước "go", ON cho thứ (Monday evenings), AT cho giờ (6:30).', en: 'Always before verb, ON for days, AT for clock time.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'how-often-qa',
      title: { vi: 'Hỏi–Đáp "What time…?" & "How often…?"', en: 'Asking "What time…?" & "How often…?"' },
      subtitle: { vi: 'Once a week, twice a week, three times a week & khoảng nghỉ 6 giây', en: 'Once / twice / three times a week with 6s pauses' },
      goal: {
        vi: 'Trả lời mượt các câu hỏi về tần suất ("How often do you…?") bằng once/twice a week hoặc trạng từ tần suất.',
        en: 'Answer "How often…?" smoothly with once/twice a week or frequency adverbs.',
      },
      intro: {
        vi: 'Ngoài always/sometimes, khi ai đó hỏi "How often do you exercise?" (Bạn tập thể dục bao lâu một lần?), câu trả lời gọn nhất là "Twice a week" (2 lần/tuần) hoặc "Three times a week" (3 lần/tuần). Tập phản xạ trong 6 giây ngay nhé!',
        en: 'Pair "How often do you…?" with crisp answers like "once a week", "twice a week", or "every day".',
      },
      vocab: [
        { en: 'How often…?', ipa: '/haʊ ˈɑːf.ən/', vi: 'Bao lâu một lần?', example: 'How often do you go to the gym?' },
        { en: 'once a week', ipa: '/wʌns ə wiːk/', vi: '1 lần một tuần', example: 'I visit my parents once a week.' },
        { en: 'twice a week', ipa: '/twaɪs ə wiːk/', vi: '2 lần một tuần', example: 'I go to yoga twice a week.' },
        { en: 'three times a week', ipa: '/θriː taɪmz ə wiːk/', vi: '3 lần một tuần', example: 'I run three times a week.' },
      ],
      patterns: [
        {
          en: 'How often do you [verb]? — I [verb] [twice a week / every day].',
          vi: 'Bạn [làm gì] có thường xuyên không? — Mình [làm] [2 lần/tuần / mỗi ngày].',
          note: { vi: 'Chú ý: KHÔNG nói "one time / two times" — hãy dùng "once / twice"!', en: 'Use "once" and "twice" instead of "one time / two times".' },
        },
      ],
      pronunciation: [
        {
          sound: 'once /wʌns/ · twice /twaɪs/',
          tip: {
            vi: 'Đọc rõ âm /s/ cuối ở once ("oăn-s") và twice ("toai-s").',
            en: 'Keep the final /s/ sharp in once and twice.',
          },
          example: 'once a week · twice a week · three times a week',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Câu hỏi 1', text: 'What time do you usually start work?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 2', text: 'How often do you exercise?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 3', text: 'How often do you cook dinner at home?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 4', text: 'How often do you visit your parents or friends?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 5', text: 'What do you usually do on Sunday afternoons?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây, cố gắng dùng once/twice/every day và at/on/in thật chuẩn.', en: 'Speak into every 6s pause using once/twice/every day and at/on/in.' },
        { vi: 'Thu âm 4 câu trả lời về tần suất sinh hoạt thật của bạn.', en: 'Record 4 real frequency answers about your own week.' },
      ],
      voicePromptEn: 'I usually start work at 8:30. I exercise three times a week. I cook dinner almost every evening, and I visit my parents once a week on Sunday.',
      voicePromptVi: 'Mình thường bắt đầu làm lúc 8:30. Mình tập thể dục 3 lần một tuần, nấu tối gần như mỗi ngày và thăm bố mẹ 1 lần vào Chủ nhật.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài mẫu 1 phút kể trọn lịch 1 tuần của bản thân (2 tốc độ)!',
        en: 'Day 5: 1-minute "My Weekly Schedule" talk at 2 speeds!',
      },
    },
    {
      dayNumber: 5,
      slug: 'weekly-schedule-1-min',
      title: { vi: 'Kể lịch cả tuần của mình (1 phút)', en: 'My Weekly Schedule (1-Minute Talk)' },
      subtitle: { vi: 'Ghép giờ giấc + thứ trong tuần + tần suất thành bài nói liền mạch', en: 'Weave times, days & frequency into a smooth 1-minute talk' },
      goal: {
        vi: 'Nói liền mạch 1 phút kể lịch trình từ Thứ Hai tới Chủ nhật không nhìn chữ.',
        en: 'Describe your entire week smoothly in 1 minute without reading.',
      },
      intro: {
        vi: 'Hôm nay bạn tổng hợp cả Tuần 15 thành một bài kể 1 phút về lịch tuần của chính mình! Cứ chia làm 3 nhịp nhẹ nhàng: Ngày làm việc (Mon–Fri) → Buổi tối các thứ → Cuối tuần (Sat–Sun).',
        en: 'Structure your 1-minute weekly schedule into 3 clean beats: Workdays → Weekday Evenings → Weekends.',
      },
      vocab: [
        { en: 'from Monday to Friday', ipa: '/frʌm ˈmʌn.deɪ tuː ˈfraɪ.deɪ/', vi: 'từ thứ Hai đến thứ Sáu', example: 'I work from Monday to Friday.' },
        { en: 'on weekends', ipa: '/ɑːn ˈwiːk.endz/', vi: 'vào các dịp cuối tuần', example: 'On weekends, I like to sleep in.' },
        { en: 'sleep in', ipa: '/sliːp ɪn/', vi: 'ngủ nướng', example: 'I always sleep in on Sunday mornings.' },
      ],
      patterns: [
        {
          en: 'From Monday to Friday, I… Twice a week, I… On weekends, I always…',
          vi: 'Từ thứ Hai đến thứ Sáu, mình… Hai lần một tuần, mình… Cuối tuần mình luôn…',
          note: { vi: 'Bài nói vừa giàu từ vựng vừa chắc ngữ pháp at/on/in!', en: 'Rich, organized, and packed with accurate at/on/in!' },
        },
      ],
      pronunciation: [
        {
          sound: 'sleep in → /sliː-pɪn/',
          tip: {
            vi: 'Nối mượt âm /p/ sang "in" thành "xli-pin".',
            en: 'Link smoothly: slee-pin.',
          },
          example: 'On weekends, I sleep in until 8:30.',
        },
      ],
      audioLines: [
        'Let me tell you about my weekly schedule.',
        'From Monday to Friday, I always work at my office from eight-thirty to five-thirty.',
        'I usually have a big team meeting on Monday morning at nine.',
        'Twice a week, on Tuesday and Thursday evenings, I exercise for forty-five minutes.',
        'Every night at nine, I study English for thirty minutes—I never skip it!',
        'On Saturday morning, I sometimes go to a café with friends, and on Sunday I always visit my family.',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Listen and shadow at 0.85x and 1.0x.' },
        { vi: 'Ghi nhanh 4 từ khóa (Mon–Fri · Twice a week · Every night · Weekend) rồi thu âm bài nói 1 phút của riêng bạn!', en: 'Use 4 keywords only to record your own 1-minute weekly schedule!' },
      ],
      voicePromptEn: 'From Monday to Friday, I work from 8:30 to 5:30. Twice a week, I exercise in the evening. Every night I study English, and on Sundays I always relax with my family.',
      voicePromptVi: 'Từ thứ Hai đến thứ Sáu mình làm từ 8:30 đến 5:30. Hai lần một tuần mình tập thể dục buổi tối. Mỗi tối mình học tiếng Anh và Chủ nhật luôn nghỉ ngơi cùng gia đình.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh Giờ giấc, at/on/in & Tần suất!',
        en: 'Day 6: Time & Frequency Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'time-frequency-drill',
      title: { vi: 'Luyện phản xạ nhanh: Giờ giấc & Tần suất', en: 'Speed Drill: Time & Frequency' },
      subtitle: { vi: 'Phản hồi nhanh 5 câu hỏi có at/on/in và once/twice/always', en: 'Answer 5 rapid schedule & frequency questions' },
      goal: {
        vi: 'Bật đúng giới từ at/on/in và từ chỉ tần suất trong 4 giây mà không cần ngừng lại suy nghĩ.',
        en: 'Nail at/on/in and frequency expressions within 4 seconds.',
      },
      intro: {
        vi: 'Tốc độ thật, không dừng dịch! Chạy Speed Q&A Drill hôm nay để kiểm tra xem não bạn đã tự động gắn đúng AT (giờ), ON (thứ), IN (buổi) chưa nhé.',
        en: 'Real-speed check! See how automatically your brain picks AT, ON, and IN under a 4-second timer.',
      },
      vocab: [
        { en: 'every other day', ipa: '/ˈev.ri ˈʌð.ɚ deɪ/', vi: 'cách ngày (2 ngày 1 lần)', example: 'I run every other day.' },
      ],
      patterns: [
        {
          en: 'About [twice a week / every other day].',
          vi: 'Khoảng [2 lần một tuần / cách ngày].',
          note: { vi: 'Thêm "About..." khi ước lượng nhẹ nhàng.', en: 'Use "About..." for natural estimates.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn mạnh tần suất & giờ',
          tip: {
            vi: 'Đặt trọng âm rõ vào ONCE, TWICE, ALWAYS, MONDAY, 6:30.',
            en: 'Stress the key frequency and time words clearly.',
          },
          example: 'TWICE a week, on TUESDAY and THURSDAY.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What time do you usually wake up on weekdays?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'How often do you study English?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'When do you usually do grocery shopping?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Do you ever drink coffee at night?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What do you always do on Sunday mornings?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Complete 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm trả lời 3 câu dùng đầy đủ at, on và in.', en: 'Record 3 answers featuring at, on, and in.' },
      ],
      voicePromptEn: 'I usually wake up at 6:30 in the morning. I study English every day, and I always visit my parents on Sunday.',
      voicePromptVi: 'Mình thường dậy lúc 6:30 sáng. Mình học tiếng Anh mỗi ngày và luôn thăm bố mẹ vào Chủ nhật.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai hẹn lịch cà phê cuối tuần cùng bạn Alex & chấm điểm Tuần 15!',
        en: 'Day 7: Scheduling a Weekend Catch-Up Role-Play & Week 15 rubric!',
      },
      speedDrill: [
        {
          id: 'w15-sd-1',
          promptEn: 'What time do you usually start work?',
          promptVi: 'Bạn thường bắt đầu làm lúc mấy giờ?',
          sampleAnswerEn: 'I always start work at half past eight in the morning.',
          sampleAnswerVi: 'Mình luôn bắt đầu làm lúc 8:30 sáng.',
          targetSeconds: 4,
        },
        {
          id: 'w15-sd-2',
          promptEn: 'How often do you exercise?',
          promptVi: 'Bạn tập thể dục bao lâu một lần?',
          sampleAnswerEn: 'About three times a week, usually on Monday, Wednesday, and Friday.',
          sampleAnswerVi: 'Khoảng 3 lần một tuần, thường là thứ Hai, Tư, Sáu.',
          targetSeconds: 5,
        },
        {
          id: 'w15-sd-3',
          promptEn: 'Do you ever drink coffee at night?',
          promptVi: 'Bạn có bao giờ uống cà phê ban đêm không?',
          sampleAnswerEn: 'No, I never drink coffee at night!',
          sampleAnswerVi: 'Không, mình không bao giờ uống cà phê ban đêm!',
          targetSeconds: 3,
        },
        {
          id: 'w15-sd-4',
          promptEn: 'When do you usually do grocery shopping?',
          promptVi: 'Bạn thường đi chợ / siêu thị vào lúc nào?',
          sampleAnswerEn: 'I usually go on Saturday mornings at nine.',
          sampleAnswerVi: 'Mình thường đi vào sáng thứ Bảy lúc 9 giờ.',
          targetSeconds: 4,
        },
        {
          id: 'w15-sd-5',
          promptEn: 'How often do you eat out with friends?',
          promptVi: 'Bạn có hay đi ăn ngoài với bạn bè không?',
          sampleAnswerEn: 'About once a week, usually on Friday evenings.',
          sampleAnswerVi: 'Khoảng 1 lần một tuần, thường vào tối thứ Sáu.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'weekend-catchup-roleplay',
      title: { vi: 'Đóng vai: So lịch tuần & Hẹn cà phê', en: 'Role-Play: Comparing Weekly Schedules' },
      subtitle: { vi: 'Tìm khung giờ rảnh trong tuần để gặp Alex & chấm điểm Tuần 15', en: 'Find a free time slot with Alex & Week 15 rubric' },
      goal: {
        vi: 'Kể lịch tuần của mình thật tự nhiên để tìm ra khung giờ rảnh gặp bạn cuối tuần.',
        en: 'Share your weekly schedule naturally to pick a free catch-up time.',
      },
      intro: {
        vi: 'Người bạn Alex muốn rủ bạn đi uống cà phê tuần này nhưng cả hai đều có lịch khá kín! Nhập vai so lịch từng tối với Alex rồi chốt điểm Tuần 15 thật đẹp nhé.',
        en: 'Alex wants to grab coffee this week, so compare your busy weekly schedules to find a free slot!',
      },
      vocab: [
        { en: 'grab coffee', ipa: '/ɡræb ˈkɑː.fi/', vi: 'đi uống cà phê nhanh / ngồi cà phê', example: "Let's grab coffee this week!" },
      ],
      patterns: [
        {
          en: 'I’m usually busy on [Tuesday], but I’m free on [Saturday morning].',
          vi: 'Thứ [Ba] mình thường bận, nhưng [sáng thứ Bảy] mình rảnh đấy.',
          note: { vi: 'Câu nối cực tự nhiên khi hẹn hò bạn bè!', en: 'Natural way to find an open time with friends!' },
        },
      ],
      pronunciation: [
        {
          sound: 'grab coffee',
          tip: {
            vi: 'Đọc rõ cụm phụ âm /gr/ ở grab và nhấn âm đầu COF-fee.',
            en: 'Clear /gr/ in grab and stress COF-fee.',
          },
          example: "Let's grab coffee at half past nine!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Alex', text: "Hey! Let's grab coffee this week. Are you free on Wednesday evening?" },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Sorry, I always go to yoga on Wednesday evenings at 6:30." },
        { speaker: 'A', speakerLabel: 'Alex', text: 'How about Thursday night or Saturday morning?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "On Thursday I study English, so Saturday morning at half past nine works great!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play so lịch cùng Alex.', en: 'Finish the Interactive Role-Play with Alex.' },
        { vi: 'Tự chấm điểm Tuần 15 trước khi sang chủ đề siêu vui Tuần 16: Ăn uống & Gọi món!', en: 'Complete the Week 15 rubric!' },
      ],
      voicePromptEn: 'I always go to yoga on Wednesday evenings and study English on Thursday. How about Saturday morning at half past nine?',
      voicePromptVi: 'Tối thứ Tư mình luôn đi tập yoga, thứ Năm học tiếng Anh. Sáng thứ Bảy lúc 9:30 thì sao?',
      nextDayTeaser: {
        vi: 'Tuần 16: Ăn uống & Gọi món ở nhà hàng (some/any, a/an, I\'d like)!',
        en: 'Week 16: Food, Drinks & Ordering at a Restaurant!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn và Alex đều bận rộn trong tuần. Hai người đang đối chiếu lịch tuần để chốt một buổi cà phê.',
          en: 'You and Alex compare your weekly routines to lock in a coffee date.',
        },
        partnerName: 'Alex',
        lines: [
          {
            speaker: 'partner',
            en: "Hey! It's been a while. Let's grab coffee this week! Are you free on Monday or Wednesday evening?",
            vi: 'Này! Lâu rồi chưa gặp. Tuần này đi cà phê nhé! Tối thứ Hai hay thứ Tư bạn có rảnh không?',
          },
          {
            speaker: 'learner',
            en: 'Sorry, I always have yoga class on Monday and Wednesday evenings at 6:30.',
            vi: 'Tiếc quá, tối thứ Hai và thứ Tư lúc 6:30 mình luôn có lớp yoga.',
            hint: { vi: 'Dùng always + on + ngày + at + giờ', en: 'Use always + on + days + at + time' },
          },
          {
            speaker: 'partner',
            en: 'Oh nice, twice a week! What about Tuesday or Thursday night?',
            vi: 'Ồ hay thế, 2 lần một tuần à! Vậy tối thứ Ba hay thứ Năm thì sao?',
          },
          {
            speaker: 'learner',
            en: 'I usually study English on Tuesday and Thursday nights. How about the weekend?',
            vi: 'Mình thường học tiếng Anh vào tối thứ Ba và thứ Năm. Cuối tuần thì sao?',
            hint: { vi: 'Nêu lịch học tối + gợi ý cuối tuần', en: 'Mention study nights + suggest the weekend' },
          },
          {
            speaker: 'partner',
            en: 'Weekend sounds great! Are you free on Saturday morning at half past nine?',
            vi: 'Cuối tuần tuyệt đấy! Sáng thứ Bảy lúc 9 giờ rưỡi bạn có rảnh không?',
          },
          {
            speaker: 'learner',
            en: 'Yes! Saturday at nine-thirty works perfectly for me. On Sunday I always visit my parents.',
            vi: 'Được luôn! 9:30 sáng thứ Bảy quá hợp lý. Chủ nhật thì mình luôn về thăm bố mẹ.',
            hint: { vi: 'Chốt lịch sáng thứ Bảy + kể thêm lịch Chủ nhật', en: 'Confirm Saturday 9:30 + add Sunday habit' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! See you at nine-thirty on Saturday!',
            vi: 'Tuyệt vời! Hẹn gặp bạn lúc 9:30 sáng thứ Bảy nhé!',
          },
          {
            speaker: 'learner',
            en: 'See you then, Alex!',
            vi: 'Hẹn gặp bạn lúc đó nhé, Alex!',
          },
        ],
      },
    },
  ],
});

export const WEEKS_13_TO_15: LessonDay[] = [...WEEK_13, ...WEEK_14, ...WEEK_15];
