import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_22 = buildWeekLessons({
  weekNumber: 22,
  level: 'Level A1 Daily',
  weekTitleVi: 'Sở thích & Thời gian rảnh (V-ing & Because)',
  weekTitleEn: 'Hobbies & Free Time (V-ing & Because)',
  days: [
    {
      dayNumber: 1,
      slug: 'hobby-verbs-listening',
      title: { vi: 'Sở thích đời sống & Nghe nhận diện', en: 'Everyday Hobbies (Blind Listening)' },
      subtitle: { vi: 'Reading, cooking, traveling, watching movies, playing football, taking photos', en: 'Hobby chunks & blind listening recognition' },
      goal: {
        vi: 'Nghe nhận diện nhanh 8 sở thích phổ biến nhất và nói mượt ở dạng V-ing.',
        en: 'Recognize and speak 8 everyday hobbies fluently in V-ing form.',
      },
      intro: {
        vi: 'Tuần 22 là chủ đề giúp bạn kết bạn dễ nhất thế giới: Sở thích & Thời gian rảnh! Từ hôm nay bạn sẽ không chỉ nói "I like books" mà nói tự nhiên hơn hẳn: "I enjoy reading books because it helps me relax!"',
        en: 'Week 22 is the ultimate friendship builder: Hobbies & Free Time! Upgrade from "I like books" to "I enjoy reading books because it helps me relax!"',
      },
      vocab: [
        { en: 'reading books', ipa: '/ˈriː.dɪŋ bʊks/', vi: 'đọc sách', example: 'I enjoy reading books before bed.' },
        { en: 'watching movies', ipa: '/ˈwɑː.tʃɪŋ ˈmuː.viz/', vi: 'xem phim', example: 'We love watching movies on Fridays.' },
        { en: 'traveling', ipa: '/ˈtræv.əl.ɪŋ/', vi: 'đi du lịch', example: 'She loves traveling to new cities.' },
        { en: 'taking photos', ipa: '/ˈteɪ.kɪŋ ˈfoʊ.t̬oʊz/', vi: 'chụp ảnh', example: 'He enjoys taking photos of nature.' },
        { en: 'playing badminton / football', ipa: '/ˈpleɪ.ɪŋ ˈbæd.mɪn.tən/', vi: 'chơi cầu lông / bóng đá', example: 'I like playing badminton with friends.' },
        { en: 'listening to podcasts', ipa: '/ˈlɪs.ən.ɪŋ tuː ˈpɑːd.kæsts/', vi: 'nghe podcast', example: 'I love listening to English podcasts.' },
      ],
      patterns: [
        {
          en: 'In my free time, I love [V-ing].',
          vi: 'Khi rảnh rỗi, mình rất thích [làm gì].',
          note: { vi: 'Nhớ gắn -ing sau love / like / enjoy / hate!', en: 'Always pair love / enjoy / hate with -ing!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Đuôi -ing /ɪŋ/ (không đọc /ɪŋk/)',
          tip: {
            vi: 'Âm /ŋ/ cuối từ đọc nhẹ qua mũi như "ng" tiếng Việt, KHÔNG bật âm /g/ hay /k/ cứng phía sau nhé!',
            en: 'Keep -ing nasal and smooth (/ɪŋ/), never adding a hard /g/.',
          },
          example: 'reading · cooking · traveling · taking photos',
        },
      ],
      audioLines: [
        'In my free time, I love reading books and listening to podcasts.',
        'My sister enjoys cooking healthy meals on weekends.',
        'My brother loves playing football and badminton with his coworkers.',
        'We both enjoy watching movies at home on Friday nights.',
        'My best friend loves traveling and taking photos at the beach.',
        'I hate waiting in long lines or sitting in heavy traffic!',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và trả lời 2 câu kiểm tra sở thích bên dưới.', en: 'Listen blindly and complete the 2 hobby questions below.' },
        { vi: 'Thu âm nói 2 sở thích bạn yêu thích ("I enjoy / love + V-ing") và 1 thứ bạn ghét ("I hate + V-ing").', en: 'Record 2 hobbies you love and 1 thing you hate.' },
      ],
      voicePromptEn: 'In my free time, I enjoy reading books, listening to podcasts, and watching movies. I hate sitting in heavy traffic!',
      voicePromptVi: 'Khi rảnh mình thích đọc sách, nghe podcast và xem phim. Mình ghét nhất ngồi kẹt xe!',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe kể về thời gian rảnh của 3 nhân vật & chép chính tả 5 câu!',
        en: 'Day 2: 3 People’s Free Time listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 6 câu trên và bắt đúng sở thích:', en: 'Match the hobbies you heard:' },
        items: [
          {
            id: 'w22d1-q1',
            question: { vi: 'Người bạn thân (best friend) của người nói thích làm gì?', en: 'What does the speaker’s best friend love doing?' },
            options: ['Nấu ăn lành mạnh', 'Đi du lịch và chụp ảnh ở biển', 'Chơi cầu lông'],
            correctIndex: 1,
            explanation: { vi: 'Câu 5 nói: "loves traveling and taking photos at the beach."', en: 'Traveling and taking photos at the beach.' },
          },
          {
            id: 'w22d1-q2',
            question: { vi: 'Người nói ghét làm việc gì?', en: 'What does the speaker hate doing?' },
            options: ['Đọc sách buổi tối', 'Nấu ăn cuối tuần', 'Xếp hàng lâu hoặc ngồi kẹt xe'],
            correctIndex: 2,
            explanation: { vi: 'Câu 6 nói: "I hate waiting in long lines or sitting in heavy traffic!"', en: 'Waiting in long lines or sitting in heavy traffic.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'three-peoples-hobbies',
      title: { vi: 'Thời gian rảnh của 3 người (Nghe sâu & Chép chính tả)', en: "Three People's Free Time (Listening & Dictation)" },
      subtitle: { vi: 'Nghe bắt sở thích & lý do của Nam, Hoa, David + chép 5 câu chuẩn', en: 'Catch hobbies & reasons across 3 people + dictation' },
      goal: {
        vi: 'Nghe hiểu sở thích và lý do yêu thích ("because…") của 3 nhân vật, chép chính tả và kể lại.',
        en: 'Catch hobbies and "because…" reasons from 3 people, dictate 5 lines, and retell.',
      },
      intro: {
        vi: 'Mỗi người có một cách "sạc pin" khác nhau sau giờ làm: Nam thích chạy bộ, Hoa thích làm bánh, còn David thích đi phượt cuối tuần! Lần 1 nghe không nhìn chữ để xem TẠI SAO họ thích những việc đó nhé.',
        en: 'Everyone recharges differently after work! Listen blindly to find out WHAT Nam, Hoa, and David enjoy—and WHY.',
      },
      vocab: [
        { en: 'baking cakes', ipa: '/ˈbeɪ.kɪŋ keɪks/', vi: 'làm bánh ngọt', example: 'Hoa enjoys baking cakes on Sundays.' },
        { en: 'jogging', ipa: '/ˈdʒɑː.ɡɪŋ/', vi: 'chạy bộ nhẹ', example: 'Nam loves jogging in the park.' },
        { en: 'recharge', ipa: '/ˌriːˈtʃɑːrdʒ/', vi: 'nạp lại năng lượng', example: 'It helps me recharge after work.' },
        { en: 'exciting / peaceful', ipa: '/ɪkˈsaɪ.t̬ɪŋ/ · /ˈpiːs.fəl/', vi: 'thú vị, hào hứng / yên bình', example: 'Traveling is exciting; reading is peaceful.' },
      ],
      patterns: [
        {
          en: 'She enjoys [baking], because [it is peaceful and fun].',
          vi: 'Chị ấy thích [làm bánh], vì [nó rất thư thái và vui].',
          note: { vi: 'Gắn "because…" giúp câu trả lời của bạn lập tức sâu sắc hơn hẳn!', en: 'Adding "because…" immediately elevates your speaking!' },
        },
      ],
      pronunciation: [
        {
          sound: 'peaceful /ˈpiːs.fəl/ · exciting /ɪkˈsaɪ.t̬ɪŋ/',
          tip: {
            vi: 'Đọc rõ âm /s/ trong peaceful (PÍS-fồ) và nhấn âm giữa SAI trong exciting (ik-SAI-đing).',
            en: 'Clear /s/ in PEES-ful; stress SY in ik-SY-ting.',
          },
          example: 'peaceful · exciting · recharge',
        },
      ],
      audioLines: [
        'Three of my coworkers have completely different hobbies on weekends.',
        'Nam loves jogging in the park early in the morning because it keeps him healthy and focused.',
        'Hoa enjoys baking cakes and trying new recipes because she loves sharing food with her family.',
        'David loves traveling to the mountains and taking photos because nature feels peaceful.',
        'However, none of them enjoy staying in the office on Saturdays!',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và làm câu hỏi kiểm tra lý do bên dưới.', en: 'Listen twice blindly and answer the why-questions below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi mở script tự kiểm tra.', en: 'Dictate lines 1–5 and check against the text.' },
      ],
      voicePromptEn: 'Nam loves jogging because it keeps him healthy. Hoa enjoys baking cakes because she loves sharing food, and David loves traveling because nature feels peaceful.',
      voicePromptVi: 'Nam thích chạy bộ vì giữ sức khỏe. Hoa thích làm bánh vì thích chia sẻ với gia đình, còn David thích du lịch vì thiên nhiên yên bình.',
      nextDayTeaser: {
        vi: 'Ngày 3: Làm chủ thang cảm xúc love / enjoy / like / don\'t mind / hate + V-ing & because!',
        en: 'Day 3: Love / Enjoy / Don\'t mind / Hate + V-ing & Because!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra sở thích và lý do của 3 đồng nghiệp:', en: 'Match the hobbies and reasons you heard:' },
        items: [
          {
            id: 'w22d2-q1',
            question: { vi: 'Tại sao Nam thích chạy bộ (jogging) sáng sớm?', en: 'Why does Nam love jogging early in the morning?' },
            options: ['Vì thích chụp ảnh thiên nhiên', 'Vì giúp anh ấy khỏe mạnh và tập trung', 'Vì thích gặp bạn bè'],
            correctIndex: 1,
            explanation: { vi: 'Câu 2 nói: "because it keeps him healthy and focused."', en: 'Because it keeps him healthy and focused.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'like-enjoy-hate-ving',
      title: { vi: 'Thang cảm xúc (Love → Hate) + V-ing & Because', en: 'Love / Enjoy / Hate + V-ing & Because' },
      subtitle: { vi: 'Biểu đạt chính xác 5 mức yêu–ghét và giải thích lý do tự nhiên', en: 'Express 5 levels of preference + natural reasons' },
      goal: {
        vi: 'Dùng chuẩn cấu trúc enjoy/love/like/don\'t mind/hate + V-ing (nhất là enjoy KHÔNG bao giờ đi với "to V")!',
        en: 'Pair enjoy/love/hate with V-ing accurately and explain why using because.',
      },
      intro: {
        vi: 'Một lưu ý cực đắt giá cho người học A1: với "like/love" bạn nói V-ing hay to V đều được, nhưng với ENJOY và DON\'T MIND thì BẮT BUỘC phải là V-ing ("I enjoy cooking", KHÔNG nói "enjoy to cook")! Mình luyện quen miệng hôm nay luôn nhé.',
        en: 'Key rule: "enjoy" and "don\'t mind" ALWAYS take V-ing ("I enjoy cooking", never "enjoy to cook")!',
      },
      vocab: [
        { en: 'really love', ipa: '/ˈrɪə.li lʌv/', vi: 'cực kỳ yêu thích', example: 'I really love traveling.' },
        { en: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'tận hưởng, rất thích', example: 'I enjoy learning new languages.' },
        { en: "don't mind", ipa: '/doʊnt maɪnd/', vi: 'không ngại / cũng bình thường', example: "I don't mind cleaning my room." },
        { en: "can't stand / hate", ipa: '/kænt stænd/ · /heɪt/', vi: 'không chịu nổi / rất ghét', example: 'I hate waking up late.' },
      ],
      patterns: [
        {
          en: 'I enjoy [V-ing] because [it helps me relax / it is fun].',
          vi: 'Mình thích [làm gì] vì [nó giúp mình thư giãn / rất vui].',
          note: { vi: 'Đặt câu hỏi: "Why do you enjoy [V-ing]?"', en: 'Question form: "Why do you enjoy [V-ing]?"' },
        },
      ],
      pronunciation: [
        {
          sound: 'enjoy /ɪnˈdʒɔɪ/ · because /bɪˈkɑːz/',
          tip: {
            vi: 'Cả enjoy và because đều nhấn âm thứ 2: in-JOI và bi-KOZ (âm /z/ cuối).',
            en: 'Stress the second beat on both: in-JOY and bi-KAWZ.',
          },
          example: 'I enjoy cooking because it is fun!',
        },
      ],
      audioLines: [
        'I really love listening to music because it puts me in a good mood.',
        'I enjoy cooking simple dinners because it saves money and feels healthy.',
        "I don't mind washing the dishes while listening to a podcast.",
        "I don't like waking up late because I hate rushing to work.",
        'Why do you enjoy learning English? — Because I want to travel and make friends!',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm bài kiểm tra ngữ pháp V-ing bên dưới.', en: 'Listen and complete the V-ing accuracy check below.' },
        { vi: 'Thu âm 3 câu dùng enjoy + V-ing, don\'t mind + V-ing và hate + V-ing kèm lý do "because…".', en: 'Record 3 lines using enjoy, don’t mind, and hate + V-ing + because.' },
      ],
      voicePromptEn: "I enjoy learning English because I want to travel. I don't mind cooking at home, and I hate sitting in traffic!",
      voicePromptVi: 'Mình thích học tiếng Anh vì muốn đi du lịch. Mình không ngại nấu ăn ở nhà, và ghét nhất ngồi kẹt xe!',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp phản xạ 6 giây "What do you like doing? Why? How often?"!',
        en: 'Day 4: 6-second Hobby Q&A (What? Why? How often?)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu đúng ngữ pháp hoàn toàn với enjoy / don\'t mind:', en: 'Pick the 100% accurate preference sentence:' },
        items: [
          {
            id: 'w22d3-q1',
            question: { vi: 'Câu nào hoàn toàn chuẩn tiếng Anh?', en: 'Which sentence is completely correct?' },
            options: [
              'I enjoy to read books because it relaxing.',
              'I enjoy reading books because it helps me relax.',
              'I enjoying read books because it is fun.',
            ],
            correctIndex: 1,
            explanation: { vi: 'Sau enjoy bắt buộc dùng V-ing (reading) + "it helps me relax" (nhớ -s).', en: 'Enjoy + V-ing (reading) + "it helps me relax".' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'hobby-qa-6s',
      title: { vi: 'Hỏi–Đáp về Sở thích (What · Why · How often)', en: 'Hobby Q&A (What · Why · How often)' },
      subtitle: { vi: 'Chuỗi 3 câu hỏi mở rộng cuộc trò chuyện trong khoảng nghỉ 6 giây', en: 'Keep conversations going with What, Why & How often' },
      goal: {
        vi: 'Trả lời trọn vẹn câu hỏi về sở thích với cả 3 lớp thông tin: Làm gì + Tại sao + Bao lâu 1 lần.',
        en: 'Give rich 3-layer answers: Activity + Reason + Frequency.',
      },
      intro: {
        vi: 'Bí quyết nói chuyện không bao giờ bị "tắt đài": khi ai hỏi bạn thích gì, hãy trả lời theo công thức 3 lớp (Mình thích gì → Tại sao → Bao lâu 1 lần)! Tập bật ra trong khoảng trống 6 giây ngay nhé.',
        en: 'Never let small talk stall! Answer hobby questions in 3 quick layers: What → Why → How often.',
      },
      vocab: [
        { en: 'unwind / relax', ipa: '/ʌnˈwaɪnd/ · /rɪˈlæks/', vi: 'thả lỏng, xả stress', example: 'Watching movies helps me unwind.' },
        { en: 'stay active', ipa: '/steɪ ˈæk.tɪv/', vi: 'giữ cơ thể năng động', example: 'Playing badminton helps me stay active.' },
      ],
      patterns: [
        {
          en: 'I love [V-ing] because [reason]. I usually do it [twice a week].',
          vi: 'Mình thích [làm gì] vì [lý do]. Mình thường làm [2 lần một tuần].',
          note: { vi: 'Chỉ 2 câu ngắn mà nghe cực kỳ trôi chảy và giàu cảm xúc!', en: 'Just 2 short sentences sound impressively fluent!' },
        },
      ],
      pronunciation: [
        {
          sound: 'What do you like doing?',
          tip: {
            vi: 'Đọc nối nhẹ "Whad-də-yə LIKE DO-ing?" với trọng âm vào LIKE và DO-ing.',
            en: 'Smooth flow: Whad-da-ya LIKE DO-ing?',
          },
          example: 'What do you like doing on weekends?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Câu hỏi 1', text: 'What do you like doing in your free time?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 2', text: 'Why do you enjoy that hobby?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 3', text: 'How often do you have time for your hobbies?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 4', text: 'Do you prefer staying indoors or going outdoors on weekends?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 5', text: 'What is one thing you really hate doing?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây, luôn kèm 1 vế "because…".', en: 'Speak into every 6s pause and always include "because…".' },
        { vi: 'Thu âm 3 câu trả lời hay nhất về sở thích thật của bạn.', en: 'Record your 3 best answers about your real hobbies.' },
      ],
      voicePromptEn: 'In my free time, I love reading books and playing badminton because they help me relax and stay active. I usually play twice a week.',
      voicePromptVi: 'Khi rảnh mình thích đọc sách và chơi cầu lông vì giúp thư giãn và năng động. Mình thường chơi 2 lần một tuần.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói mẫu 1 phút về Sở thích & Cách xả stress cuối tuần của bạn!',
        en: 'Day 5: 1-minute "My Hobbies & Free Time" talk!',
      },
    },
    {
      dayNumber: 5,
      slug: 'my-hobbies-1-min',
      title: { vi: 'Bài nói 1 phút: Sở thích & Cách mình thư giãn', en: 'My Hobbies & How I Unwind (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Sở thích 1 (tại sao) → Sở thích 2 (khi nào) → Thứ không thích', en: '2-speed model: Hobby 1 + Why → Hobby 2 + When → Dislike' },
      goal: {
        vi: 'Nói liền mạch 1 phút về sở thích cá nhân và lý do yêu thích mà không cần đọc chữ.',
        en: 'Deliver an engaging 1-minute hobbies talk unscripted.',
      },
      intro: {
        vi: 'Gom trọn bộ công cụ Tuần 22 lại nào! Hôm nay bạn luyện bài mẫu 2 tốc độ rồi thu âm bài nói 1 phút thật tự nhiên về cách bạn tận hưởng thời gian rảnh mỗi tuần.',
        en: 'Put all of Week 22 together! Shadow at two speeds, then record your authentic 1-minute hobbies talk.',
      },
      vocab: [
        { en: 'clear my mind', ipa: '/klɪr maɪ maɪnd/', vi: 'làm nhẹ đầu óc, thư thái tâm trí', example: 'Walking outside helps clear my mind.' },
        { en: 'quality time', ipa: '/ˈkwɑː.lə.t̬i taɪm/', vi: 'thời gian chất lượng (bên người thân/bạn)', example: 'I love spending quality time with friends.' },
      ],
      patterns: [
        {
          en: 'After a busy week, I love [V-ing] because it helps clear my mind.',
          vi: 'Sau một tuần bận rộn, mình rất thích [làm gì] vì giúp đầu óc nhẹ nhõm.',
          note: { vi: 'Cụm "clear my mind" nghe cực kỳ bản xứ và truyền cảm!', en: '"Clear my mind" sounds warm and authentically native!' },
        },
      ],
      pronunciation: [
        {
          sound: 'quality /ˈkwɑː.lə.t̬i/',
          tip: {
            vi: 'Đọc rõ âm đầu KW: KOA-lơ-đi.',
            en: 'Clear /kw/ start: KWAH-luh-tee.',
          },
          example: 'clear my mind · quality time',
        },
      ],
      audioLines: [
        'After a busy workweek, I really enjoy having simple hobbies to recharge.',
        'First, I love reading books and listening to English podcasts before bed because it helps clear my mind.',
        'Second, I enjoy playing badminton twice a week with my coworkers because it is fun and keeps me active.',
        'On weekends, I love going to cozy cafés and spending quality time with my close friends.',
        "I don't mind cooking simple meals at home, because homemade food is fresh and healthy.",
        'The only thing I really hate is sitting in heavy traffic on rainy evenings!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài nói 1 phút về 2 sở thích thật + 1 điều không thích của bạn không nhìn chữ!', en: 'Record your 1-minute unscripted talk on 2 hobbies + 1 dislike!' },
      ],
      voicePromptEn: 'After a busy week, I love reading books because it helps clear my mind. Twice a week, I enjoy playing badminton with friends. I hate sitting in heavy traffic!',
      voicePromptVi: 'Sau tuần bận rộn mình thích đọc sách để nhẹ đầu óc, chơi cầu lông 2 lần một tuần với bạn và ghét nhất kẹt xe!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh Phỏng vấn sở thích (V-ing & because)!',
        en: 'Day 6: Hobby Interview Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'hobby-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Sở thích & Lý do', en: 'Speed Drill: Hobbies & Why' },
      subtitle: { vi: 'Bật ngay V-ing và lý do "because…" trong vòng 4–5 giây', en: '5 rapid hobby questions using V-ing & because' },
      goal: {
        vi: 'Trả lời mượt mọi câu hỏi xã giao về sở thích mà không bao giờ quên đuôi -ing và vế giải thích.',
        en: 'Respond naturally to 5 social hobby questions with V-ing and because.',
      },
      intro: {
        vi: 'Hôm nay mình luyện phản xạ trò chuyện kết bạn! Mỗi câu trả lời ở Speed Drill hãy cố gắng gồm 2 vế: Sở thích (V-ing) + Lý do (because…) nhé.',
        en: 'Small-talk reflex builder! Answer each prompt with V-ing + because in under 5 seconds.',
      },
      vocab: [
        { en: 'be into [V-ing]', ipa: '/biː ˈɪn.tuː/', vi: 'đang mê / rất hứng thú với', example: "Lately, I'm really into cooking!" },
      ],
      patterns: [
        {
          en: "Lately, I'm really into [V-ing]!",
          vi: 'Gần đây mình đang rất mê [làm gì]!',
          note: { vi: 'Cách nói trẻ trung, thân thiện siêu phổ biến ở Mỹ.', en: 'Casual, friendly US expression for a current hobby.' },
        },
      ],
      pronunciation: [
        {
          sound: 'really into → /ˈrɪə.li ˈɪn.tuː/',
          tip: {
            vi: 'Nhấn nhẹ vào REALLY và tên sở thích phía sau.',
            en: 'Stress REALLY and the hobby that follows.',
          },
          example: "I'm really into taking photos!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Bạn mới', text: 'So, what do you enjoy doing on weekends?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Bạn mới', text: 'Why do you like learning English?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Bạn mới', text: 'Do you like cooking at home or eating out?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Bạn mới', text: 'Do you enjoy playing any sports?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Bạn mới', text: 'Is there anything you really hate doing?', pauseAfterSec: 5 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm lại 3 câu bạn thấy tự nhiên nhất.', en: 'Record your 3 most natural answers.' },
      ],
      voicePromptEn: "Lately, I'm really into listening to podcasts and cooking healthy food because it helps me unwind and feel great!",
      voicePromptVi: 'Gần đây mình rất mê nghe podcast và nấu đồ ăn lành mạnh vì giúp xả stress và thấy khỏe khoắn!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai làm quen & trò chuyện 2 phút cùng người bạn mới Chloe!',
        en: 'Day 7: 2-Minute Getting-to-Know-You Role-Play with Chloe!',
      },
      speedDrill: [
        {
          id: 'w22-sd-1',
          promptEn: 'What do you enjoy doing in your free time?',
          promptVi: 'Khi rảnh bạn thích làm gì nhất?',
          sampleAnswerEn: 'I enjoy reading books and watching movies because they help me relax.',
          sampleAnswerVi: 'Mình thích đọc sách và xem phim vì chúng giúp mình thư giãn.',
          targetSeconds: 4,
        },
        {
          id: 'w22-sd-2',
          promptEn: 'Why do you like learning English?',
          promptVi: 'Tại sao bạn thích học tiếng Anh?',
          sampleAnswerEn: 'Because I want to travel and feel confident at work!',
          sampleAnswerVi: 'Vì mình muốn đi du lịch và tự tin hơn trong công việc!',
          targetSeconds: 4,
        },
        {
          id: 'w22-sd-3',
          promptEn: 'Do you enjoy cooking at home?',
          promptVi: 'Bạn có thích nấu ăn ở nhà không?',
          sampleAnswerEn: "I don't mind cooking simple meals because it's fresh and healthy.",
          sampleAnswerVi: 'Mình không ngại nấu món đơn giản vì tươi ngon và lành mạnh.',
          targetSeconds: 4,
        },
        {
          id: 'w22-sd-4',
          promptEn: 'Do you like traveling? Where do you like going?',
          promptVi: 'Bạn có thích đi du lịch không? Bạn thích đi đâu?',
          sampleAnswerEn: 'Yes, I love traveling to the beach and taking photos!',
          sampleAnswerVi: 'Có chứ, mình rất thích đi biển và chụp ảnh!',
          targetSeconds: 4,
        },
        {
          id: 'w22-sd-5',
          promptEn: 'What is one thing you hate doing?',
          promptVi: 'Có việc gì bạn rất ghét làm không?',
          sampleAnswerEn: 'I really hate sitting in heavy traffic during rush hour!',
          sampleAnswerVi: 'Mình ghét nhất ngồi kẹt xe vào giờ cao điểm!',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'getting-to-know-you-roleplay',
      title: { vi: 'Đóng vai: Kết bạn & Trò chuyện sở thích', en: 'Role-Play: Getting to Know a New Friend' },
      subtitle: { vi: 'Trò chuyện thoải mái về sở thích, lý do và hỏi lại Chloe', en: 'Warm 2-minute hobby chat with new friend Chloe' },
      goal: {
        vi: 'Duy trì cuộc trò chuyện làm quen tự nhiên bằng V-ing, because và biết đặt câu hỏi ngược lại.',
        en: 'Sustain a friendly getting-to-know-you chat using V-ing, because, and follow-up questions.',
      },
      intro: {
        vi: 'Bạn gặp Chloe tại một buổi giao lưu cuối tuần! Cả hai trò chuyện xem cuối tuần thích làm gì, có chung sở thích nào không. Nhập vai thật thoải mái rồi chấm điểm Tuần 22 nhé!',
        en: 'You meet Chloe at a weekend meetup! Swap favorite hobbies, discover what you have in common, and score Week 22!',
      },
      vocab: [
        { en: 'have a lot in common', ipa: '/hæv ə lɑːt ɪn ˈkɑː.mən/', vi: 'có nhiều điểm chung', example: 'Wow, we have a lot in common!' },
      ],
      patterns: [
        {
          en: 'Really? Me too! We have a lot in common!',
          vi: 'Thật á? Mình cũng vậy! Tụi mình có nhiều điểm chung quá!',
          note: { vi: 'Câu tạo thiện cảm tuyệt vời khi gặp bạn mới!', en: 'Instant connection-builder with anyone new!' },
        },
      ],
      pronunciation: [
        {
          sound: 'common /ˈkɑː.mən/',
          tip: {
            vi: 'Nhấn âm đầu KO: KO-mần.',
            en: 'Stress the first syllable: KAH-mun.',
          },
          example: 'We have a lot in common!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: "Hi! Nice to meet you! What do you enjoy doing when you're not working?" },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Nice to meet you, Chloe! I love reading books and traveling because they help clear my mind.' },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Oh, me too! I love taking photos whenever I travel.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Wow, we have a lot in common! How often do you travel?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng bạn mới Chloe.', en: 'Finish the Interactive Role-Play with Chloe.' },
        { vi: 'Tự chấm điểm Tuần 22 để sang Tuần 23: Thì Hiện tại tiếp diễn (Đang làm gì ngay lúc này)!', en: 'Score Week 22 to unlock Week 23!' },
      ],
      voicePromptEn: "I love reading books and traveling because they help clear my mind. Twice a week, I enjoy playing badminton. Wow, we have a lot in common!",
      voicePromptVi: 'Mình thích đọc sách và du lịch vì giúp nhẹ đầu óc. Mình chơi cầu lông 2 lần tuần. Ồ tụi mình có nhiều điểm chung quá!',
      nextDayTeaser: {
        vi: 'Tuần 23: Đang làm gì lúc này (Present Continuous: am/is/are + V-ing vs Hiện tại đơn)!',
        en: 'Week 23: Present Continuous (What are you doing right now?)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn gặp một người bạn mới tên Chloe tại buổi giao lưu tiếng Anh cuối tuần. Hai bạn trò chuyện về sở thích.',
          en: 'You meet Chloe at a weekend social meetup and chat about hobbies and free time.',
        },
        partnerName: 'Chloe',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! So nice to meet you! What do you usually like doing in your free time?',
            vi: 'Chào bạn! Rất vui được gặp! Khi rảnh bạn thường thích làm gì?',
          },
          {
            speaker: 'learner',
            en: 'Nice to meet you, Chloe! I love reading books and listening to podcasts because they help me relax.',
            vi: 'Rất vui được gặp Chloe! Mình thích đọc sách và nghe podcast vì giúp mình thư giãn.',
            hint: { vi: 'Nói sở thích (V-ing) + lý do (because...)', en: 'Share hobbies (V-ing) + because...' },
          },
          {
            speaker: 'partner',
            en: 'Oh, I love podcasts too! Do you enjoy playing any sports or exercising?',
            vi: 'Ồ mình cũng mê podcast lắm! Bạn có thích chơi thể thao hay tập luyện gì không?',
          },
          {
            speaker: 'learner',
            en: 'Yes! I enjoy playing badminton twice a week because it keeps me active. How about you?',
            vi: 'Có chứ! Mình thích chơi cầu lông 2 lần tuần vì giúp năng động. Còn bạn thì sao?',
            hint: { vi: 'Dùng enjoy + V-ing + tần suất + hỏi lại Chloe', en: 'Use enjoy + V-ing + frequency + ask back' },
          },
          {
            speaker: 'partner',
            en: 'I love jogging in the park and taking photos whenever I travel!',
            vi: 'Mình thích chạy bộ ở công viên và chụp ảnh mỗi khi đi du lịch!',
          },
          {
            speaker: 'learner',
            en: 'Really? I love traveling too! We have a lot in common!',
            vi: 'Thật á? Mình cũng mê du lịch lắm! Tụi mình có nhiều điểm chung quá!',
            hint: { vi: 'Bày tỏ hào hứng + dùng "We have a lot in common!"', en: 'React warmly + "We have a lot in common!"' },
          },
          {
            speaker: 'partner',
            en: 'Haha, totally! Is there anything you really hate doing on weekends?',
            vi: 'Haha chuẩn luôn! Có việc gì cuối tuần bạn rất ghét làm không?',
          },
          {
            speaker: 'learner',
            en: 'I really hate sitting in heavy traffic! That is why I prefer cozy cafés near home.',
            vi: 'Mình ghét nhất ngồi kẹt xe! Vì thế mình thích các quán cà phê ấm cúng gần nhà hơn.',
          },
        ],
      },
    },
  ],
});

const WEEK_23 = buildWeekLessons({
  weekNumber: 23,
  level: 'Level A1 Daily',
  weekTitleVi: 'Đang làm gì lúc này? (Hiện tại tiếp diễn)',
  weekTitleEn: 'Right Now (Present Continuous)',
  days: [
    {
      dayNumber: 1,
      slug: 'ing-action-verbs',
      title: { vi: 'Hành động đang diễn ra (am/is/are + V-ing)', en: 'Actions Happening Right Now (V-ing)' },
      subtitle: { vi: 'Sitting, working, writing, eating, running, talking & nghe nhận diện', en: 'Action verbs right now & blind listening recognition' },
      goal: {
        vi: 'Tả được ngay hành động đang diễn ra trước mắt bằng "am / is / are + V-ing" mà không bao giờ quên "be"!',
        en: 'Describe live actions accurately using "am/is/are + V-ing".',
      },
      intro: {
        vi: 'Tuần 23 giúp bạn nói sống động về KHOẢNH KHẮC NGAY LÚC NÀY (right now / at the moment) — từ gọi video call cho bạn bè cho tới miêu tả một bức ảnh! Nhớ quy tắc vàng: luôn có 2 phần đi cùng nhau: am/is/are + V-ing!',
        en: 'Week 23 brings your English into the live moment! Golden rule: always include BOTH parts — am/is/are + V-ing!',
      },
      vocab: [
        { en: 'sitting / standing', ipa: '/ˈsɪt̬.ɪŋ/ · /ˈstæn.dɪŋ/', vi: 'đang ngồi / đang đứng', example: "I'm sitting at a café right now." },
        { en: 'writing an email', ipa: '/ˈraɪ.t̬ɪŋ/', vi: 'đang viết email', example: "She's writing an email to a client." },
        { en: 'working on a report', ipa: '/ˈwɝː.kɪŋ/', vi: 'đang làm báo cáo', example: "He's working on the report." },
        { en: 'eating lunch / drinking tea', ipa: '/ˈiː.t̬ɪŋ/ · /ˈdrɪŋ.kɪŋ/', vi: 'đang ăn trưa / đang uống trà', example: "They're eating lunch together." },
        { en: 'running / walking', ipa: '/ˈrʌn.ɪŋ/ · /ˈwɑː.kɪŋ/', vi: 'đang chạy / đang đi bộ', example: 'People are jogging in the park.' },
        { en: 'talking on the phone', ipa: '/ˈtɑː.kɪŋ/', vi: 'đang nói chuyện điện thoại', example: "My manager is talking on the phone." },
      ],
      patterns: [
        {
          en: "I'm [V-ing] right now. / She's [V-ing] at the moment.",
          vi: 'Ngay bây giờ mình đang [làm gì]. / Lúc này cô ấy đang [làm gì].',
          note: { vi: 'Rút gọn siêu tự nhiên: I\'m, He\'s, She\'s, We\'re, They\'re + V-ing!', en: 'Use natural contractions: I’m, He’s, She’s, They’re!' },
        },
      ],
      pronunciation: [
        {
          sound: "I'm /aɪm/ · She's /ʃiːz/ · They're /ðer/",
          tip: {
            vi: 'Nói "I\'m working" nghe mượt hơn rất nhiều so với tách rời "I am working".',
            en: 'Natural contractions ("I\'m working", "They\'re eating") sound instantly fluent.',
          },
          example: "I'm sitting… · She's writing… · They're talking…",
        },
      ],
      audioLines: [
        "Hi! Right now, I'm sitting at my desk and studying English.",
        "My coworker Nam is writing an email next to me.",
        "Sarah is talking on the phone in the hallway.",
        "Two people in the pantry are making coffee and chatting.",
        "Outside the window, a few neighbors are walking their dogs.",
        "Everyone is busy at the moment!",
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và trả lời 2 câu kiểm tra hành động bên dưới.', en: 'Listen blindly and complete the 2 live-action questions below.' },
        { vi: 'Nhìn quanh ngay lúc này và thu âm 3 câu tả bạn và mọi người xung quanh đang làm gì!', en: 'Look around right now and record 3 live sentences!' },
      ],
      voicePromptEn: "Right now, I'm sitting at my desk and practicing English. Outside, people are walking and talking.",
      voicePromptVi: 'Ngay lúc này mình đang ngồi ở bàn luyện tiếng Anh. Ngoài kia mọi người đang đi bộ và trò chuyện.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe tả bức ảnh công viên & văn phòng + chép chính tả 5 câu!',
        en: 'Day 2: Park & Office Photo Description listening & dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 6 câu trên và chọn xem ai đang làm gì:', en: 'Match each person to what they are doing right now:' },
        items: [
          {
            id: 'w23d1-q1',
            question: { vi: 'Sarah đang làm gì ở hành lang?', en: 'What is Sarah doing in the hallway?' },
            options: ['Đang pha cà phê', 'Đang nói chuyện điện thoại', 'Đang viết email'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "Sarah is talking on the phone in the hallway."', en: 'Talking on the phone.' },
          },
          {
            id: 'w23d1-q2',
            question: { vi: 'Hai người trong khu pantry đang làm gì?', en: 'What are the two people in the pantry doing?' },
            options: ['Đang ăn trưa', 'Đang pha cà phê và tán gẫu', 'Đang họp trực tuyến'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "making coffee and chatting."', en: 'Making coffee and chatting.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'photo-description-listening',
      title: { vi: 'Nghe tả bức ảnh công viên & Chép chính tả', en: 'Park Scene Description (Listening & Dictation)' },
      subtitle: { vi: 'Nghe hình dung khung cảnh sáng Chủ nhật ở công viên + chép 5 câu chuẩn', en: 'Picture a lively Sunday park scene + 5-line dictation' },
      goal: {
        vi: 'Nghe hiểu đoạn miêu tả khung cảnh sống động dùng Hiện tại tiếp diễn, chép chính tả và kể lại.',
        en: 'Visualize a lively scene described in Present Continuous, dictate 5 lines, and retell.',
      },
      intro: {
        vi: 'Khi miêu tả một bức ảnh trong tiếng Anh, ta luôn dùng Hiện tại tiếp diễn (is/are + V-ing)! Nhắm mắt nghe khung cảnh sáng Chủ nhật ở công viên trung tâm và thử hình dung từng người đang làm gì nhé.',
        en: 'Describing a photo always uses Present Continuous! Close your eyes and picture this lively Sunday morning park.',
      },
      vocab: [
        { en: 'in the middle / in the background', ipa: '/ɪn ðə ˈmɪd.əl/ · /ˈbæk.ɡraʊnd/', vi: 'ở giữa ảnh / ở phía xa nền sau', example: 'In the background, kids are playing.' },
        { en: 'holding a coffee', ipa: '/ˈhoʊl.dɪŋ/', vi: 'đang cầm ly cà phê', example: 'A woman is holding a coffee cup.' },
        { en: 'smiling / laughing', ipa: '/ˈsmaɪ.lɪŋ/ · /ˈlæf.ɪŋ/', vi: 'đang mỉm cười / đang cười vui vẻ', example: 'Everyone is smiling.' },
        { en: 'bench', ipa: '/bentʃ/', vi: 'ghế đá công viên', example: 'An older man is sitting on a bench.' },
      ],
      patterns: [
        {
          en: 'In this photo, [a couple] is [walking], and in the background, [kids] are [playing].',
          vi: 'Trong bức ảnh này, [một cặp đôi] đang [đi bộ], còn ở phía sau [lũ trẻ] đang [chơi đùa].',
          note: { vi: 'Công thức tả ảnh chuẩn A1–B1 cực dễ ghi điểm!', en: 'Classic photo-description frame used in every speaking exam!' },
        },
      ],
      pronunciation: [
        {
          sound: 'laughing /ˈlæf.ɪŋ/',
          tip: {
            vi: 'Chữ gh trong laugh đọc là /f/: LÁ-fing!',
            en: 'gh sounds like /f/: LAF-ing!',
          },
          example: 'smiling · laughing · holding · sitting',
        },
      ],
      audioLines: [
        'Look at this photo from Sunday morning at the central park.',
        'In the front, a young woman is sitting on a wooden bench and reading a book.',
        'Next to her, a man is holding an iced coffee and smiling at his phone.',
        'In the middle of the park, two children are running and laughing together.',
        'In the background, several people are jogging along the trees and enjoying the fresh air.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và trả lời câu hỏi về bức ảnh bên dưới.', en: 'Listen twice blindly and answer the photo questions below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi đối chiếu script.', en: 'Dictate lines 1–5 and verify against the script.' },
      ],
      voicePromptEn: 'In this park photo, a woman is reading on a bench, a man is holding a coffee, two kids are running, and people in the background are jogging.',
      voicePromptVi: 'Trong ảnh công viên này, một cô gái đang đọc sách trên ghế đá, anh kia đang cầm cà phê, hai bé đang chạy chơi và phía sau mọi người đang chạy bộ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phân biệt cực rõ Hiện tại đơn (Thói quen) vs Hiện tại tiếp diễn (Ngay lúc này)!',
        en: 'Day 3: Present Simple (Usually) vs Present Continuous (Right Now)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết khung cảnh công viên vừa nghe:', en: 'Verify the park photo details:' },
        items: [
          {
            id: 'w23d2-q1',
            question: { vi: 'Người phụ nữ trẻ ở phía trước ảnh đang làm gì?', en: 'What is the young woman in the front doing?' },
            options: ['Đang chạy bộ quanh cây', 'Đang ngồi ghế gỗ đọc sách', 'Đang chụp ảnh'],
            correctIndex: 1,
            explanation: { vi: 'Câu 2 nói: "sitting on a wooden bench and reading a book."', en: 'Sitting on a wooden bench and reading a book.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'simple-vs-continuous',
      title: { vi: 'Hiện tại đơn (Thói quen) vs Tiếp diễn (Ngay lúc này)', en: 'Present Simple vs Present Continuous' },
      subtitle: { vi: 'I work every day (thói quen) vs I\'m working right now (ngay lúc này)', en: 'Everyday habits vs temporary right-now actions' },
      goal: {
        vi: 'Chuyển mượt giữa hai thì trong cùng một câu: "Bình thường mình làm X, nhưng hôm nay mình đang làm Y!"',
        en: 'Contrast habits (Present Simple) with right-now actions (Present Continuous) effortlessly.',
      },
      intro: {
        vi: 'Đây là điểm ngữ pháp phân biệt người mới học và người nói chuẩn A1! Thói quen lặp lại (every day, usually) → Hiện tại đơn ("I work at the office"). Việc đang xảy ra lúc này hoặc tạm thời hôm nay (right now, today) → Hiện tại tiếp diễn ("Today I\'m working from home")!',
        en: 'Habits (every day, usually) use Present Simple; right-now or temporary today actions use Present Continuous!',
      },
      vocab: [
        { en: 'usually / every day', ipa: '/ˈjuː.ʒu.ə.li/', vi: 'thường / mỗi ngày (dấu hiệu Hiện tại đơn)', example: 'I usually wear a white shirt.' },
        { en: 'right now / today', ipa: '/raɪt naʊ/ · /təˈdeɪ/', vi: 'ngay lúc này / hôm nay (dấu hiệu Tiếp diễn)', example: "Today, I'm wearing a blue jacket." },
        { en: 'these days', ipa: '/ðiːz deɪz/', vi: 'dạo gần đây', example: "These days, I'm learning English fast." },
      ],
      patterns: [
        {
          en: "I usually [work at the office], but today I'm [working from home].",
          vi: 'Bình thường mình [làm ở văn phòng], nhưng hôm nay mình đang [làm tại nhà].',
          note: { vi: 'Cặp câu đối chiếu "usually… but today…" giúp bạn nhớ vĩnh viễn sự khác nhau của 2 thì!', en: '"Usually… but today…" makes the contrast crystal clear!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn mạnh từ đối lập',
          tip: {
            vi: 'Đọc nổi bật USUALLY vs TODAY để câu nói có nhịp điệu tự nhiên.',
            en: 'Highlight USUALLY vs TODAY for crisp contrast.',
          },
          example: "I USUALLY drink coffee, but TODAY I'm drinking green tea.",
        },
      ],
      audioLines: [
        "I usually work at the office, but today I'm working from home.",
        "She normally drinks black coffee, but right now she's drinking orange juice.",
        "He usually wears a suit, but today he's wearing jeans and sneakers.",
        "We normally eat lunch at noon, but today we're having a late lunch at one.",
        "These days, I'm reading a really good book before bed.",
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu hỏi phân biệt 2 thì bên dưới.', en: 'Listen and complete the tense-contrast quiz below.' },
        { vi: 'Thu âm 2 câu đối chiếu "I usually…, but today I\'m…" thật về hôm nay của bạn!', en: 'Record 2 real contrast sentences using "I usually…, but today I\'m…".' },
      ],
      voicePromptEn: "I usually drink coffee in the morning, but today I'm drinking tea. I usually work at my office, but right now I'm studying English at home.",
      voicePromptVi: 'Bình thường sáng mình uống cà phê, nhưng hôm nay mình đang uống trà. Bình thường mình làm ở văn phòng nhưng lúc này đang học tiếng Anh ở nhà.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp phản xạ 6 giây "What are you doing? Is he working? Are they…?"!',
        en: 'Day 4: 6-second Live Q&A ("What are you doing? Is he working?")!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu kết hợp ĐÚNG giữa Hiện tại đơn và Hiện tại tiếp diễn:', en: 'Pick the sentence contrasting both tenses accurately:' },
        items: [
          {
            id: 'w23d3-q1',
            question: { vi: 'Câu nào hoàn toàn đúng?', en: 'Which sentence is 100% correct?' },
            options: [
              'I usually working at the office, but today I work from home.',
              "I usually work at the office, but today I'm working from home.",
              'I usually work at the office, but today I working from home.',
            ],
            correctIndex: 1,
            explanation: { vi: 'Usually + work (Hiện tại đơn); today + I\'m working (đủ am + V-ing).', en: 'Usually + work; today + I’m working.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'what-are-you-doing-qa',
      title: { vi: 'Hỏi–Đáp trực tiếp "What are you doing?" (6 giây)', en: 'Live Q&A: "What are you doing?" (6s Pauses)' },
      subtitle: { vi: 'What are you doing? · Is he working? · Are they coming?', en: 'Quick phone/video call questions in 6 seconds' },
      goal: {
        vi: 'Đặt câu hỏi và trả lời nhanh trong các cuộc gọi/nhắn tin hỏi nhau "Đang làm gì đó?".',
        en: 'Ask and answer live "What are you doing?" questions naturally.',
      },
      intro: {
        vi: 'Khi gọi điện cho bạn bè hay người thân, câu mở màn 99% là "Hey! What are you doing right now?" và "Are you busy?". Hôm nay mình tập phản xạ trả lời cực tự nhiên trong khoảng nghỉ 6 giây nhé!',
        en: 'Almost every casual phone call opens with "Hey, what are you doing right now?" Practice fast, natural replies!',
      },
      vocab: [
        { en: 'just relaxing', ipa: '/dʒʌst rɪˈlæk.sɪŋ/', vi: 'chỉ đang nghỉ ngơi chút thôi', example: "I'm just relaxing on the sofa." },
        { en: 'on my way', ipa: '/ɑːn maɪ weɪ/', vi: 'đang trên đường đi tới', example: "I'm on my way to the café!" },
        { en: 'getting ready', ipa: '/ˈɡet̬.ɪŋ ˈred.i/', vi: 'đang chuẩn bị (ra ngoài)', example: "I'm getting ready to leave." },
      ],
      patterns: [
        {
          en: "Is he [working]? — Yes, he is. / No, he isn't—he's [taking a break].",
          vi: 'Anh ấy đang [làm việc] à? — Đúng rồi. / Không, anh ấy đang [nghỉ giải lao].',
          note: { vi: 'Câu hỏi đảo am/is/are lên đầu: "Are you cooking?" / "Is she coming?"', en: 'Invert be to ask: "Are you cooking?" / "Is she coming?"' },
        },
      ],
      pronunciation: [
        {
          sound: 'What are you → /ˈwʌt̬.ɚ.jə/',
          tip: {
            vi: 'Giọng Mỹ đọc nhanh "What are you doing?" nghe mềm như "Oát-đơ-dơ đu-ing?" — tập nghe quen tai nhé!',
            en: 'US casual speech blends "What are you" into "Whad-er-ya doing?"',
          },
          example: 'What are you doing? · Are you getting ready?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Video call', text: 'Hey! What are you doing right now?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Video call', text: 'Are you working, or are you relaxing at home?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Video call', text: 'What are you wearing today?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Video call', text: 'Is your friend or family member nearby? What are they doing?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Video call', text: 'Are you learning anything new these days?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây như đang gọi video call thật!', en: 'Speak into every 6s pause like a real video call!' },
        { vi: 'Thu âm 3 câu trả lời đang diễn ra ngay lúc này dùng "I\'m + V-ing".', en: 'Record 3 live "I\'m + V-ing" replies.' },
      ],
      voicePromptEn: "Hey! Right now I'm sitting at home and studying English. I'm wearing a comfortable T-shirt, and these days I'm improving my listening fast!",
      voicePromptVi: 'Này! Lúc này mình đang ngồi ở nhà học tiếng Anh, mặc áo thun thoải mái và dạo này đang tiến bộ kỹ năng nghe rất nhanh!',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài mẫu 1 phút tả một khung cảnh sống động quanh bạn hoặc trong ảnh!',
        en: 'Day 5: 1-minute Live Scene / Photo Description!',
      },
    },
    {
      dayNumber: 5,
      slug: 'describe-scene-1-min',
      title: { vi: 'Tả một khung cảnh sống động trong 1 phút', en: 'Describe a Lively Scene (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Địa điểm → Mọi người đang làm gì → Không khí xung quanh', en: '2-speed model: Setting → People’s actions → Vibe' },
      goal: {
        vi: 'Tả trọn vẹn khung cảnh một quán cà phê hoặc một bức ảnh gia đình trong 1 phút không nhìn chữ.',
        en: 'Paint a vivid 1-minute picture of a scene or photo unscripted.',
      },
      intro: {
        vi: 'Kỹ năng tả ảnh và tả khung cảnh cực hay vì dùng được cả trong đời sống lẫn mọi bài thi nói quốc tế! Hôm nay mình tập tả một buổi sáng cuối tuần ở quán cà phê nhộn nhịp nhé.',
        en: 'Describing a live scene builds awesome fluency! Today’s 1-minute model paints a cozy weekend café morning.',
      },
      vocab: [
        { en: 'in the corner', ipa: '/ɪn ðə ˈkɔːr.nɚ/', vi: 'ở góc phòng / góc quán', example: 'In the corner, a student is typing.' },
        { en: 'lively / relaxing vibe', ipa: '/ˈlaɪv.li/ · /vaɪb/', vi: 'không khí nhộn nhịp / thư giãn', example: 'The café has a relaxing vibe.' },
      ],
      patterns: [
        {
          en: 'Right now I am at [place]. Next to me,… In the corner,… Everyone is…',
          vi: 'Lúc này mình đang ở [đâu]. Cạnh mình,… Ở góc quán,… Mọi người đang…',
          note: { vi: 'Kết hợp giới từ vị trí (Tuần 18) + Hiện tại tiếp diễn (Tuần 23) = điểm tuyệt đối!', en: 'Combining Week 18 prepositions + Week 23 V-ing sounds effortlessly fluent!' },
        },
      ],
      pronunciation: [
        {
          sound: 'lively /ˈlaɪv.li/',
          tip: {
            vi: 'Đọc là LAI-vli (nguyên âm /aɪ/ như life, không đọc là "líp-li").',
            en: 'Pronounced LYV-lee (with /aɪ/, not /ɪ/).',
          },
          example: 'in the corner · lively vibe · enjoying',
        },
      ],
      audioLines: [
        "Right now, I'm sitting by the window at my favorite neighborhood café.",
        "I'm drinking an iced coffee with less sugar and reviewing my English notes.",
        'Next to me, two coworkers are looking at a laptop and talking quietly about a project.',
        'In the corner, a young student is wearing headphones and writing in a notebook.',
        'Behind the counter, the barista is making fresh drinks and smiling at customers.',
        'Soft music is playing in the background—everyone is relaxing and enjoying their Saturday morning!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Mở 1 bức ảnh bất kỳ trong điện thoại hoặc nhìn quanh bạn và thu âm tả khung cảnh đó trong 1 phút!', en: 'Pick any photo on your phone and describe it for 1 minute unscripted!' },
      ],
      voicePromptEn: "Right now, I'm sitting at a café drinking iced coffee. Next to me, two friends are talking. In the corner, a student is reading, and soft music is playing.",
      voicePromptVi: 'Lúc này mình đang ngồi quán cà phê uống cà phê đá. Cạnh mình hai người bạn đang trò chuyện, góc kia một bạn đang đọc sách và nhạc nhẹ đang phát.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh phân biệt Hiện tại đơn & Hiện tại tiếp diễn!',
        en: 'Day 6: Present Simple vs Continuous Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'simple-continuous-drill',
      title: { vi: 'Luyện phản xạ nhanh: Thói quen vs Ngay lúc này', en: 'Speed Drill: Usually vs Right Now' },
      subtitle: { vi: 'Nghe dấu hiệu thời gian (every day / right now) và bật đúng thì trong 4 giây', en: 'React to time cues & pick the right tense in 4 seconds' },
      goal: {
        vi: 'Phản xạ đúng ngay lập tức giữa "I work" và "I\'m working" khi nghe câu hỏi tốc độ thật.',
        en: 'Switch seamlessly between Present Simple and Present Continuous in 4 seconds.',
      },
      intro: {
        vi: 'Trò chơi tinh tai: câu hỏi nào có "usually / every day" thì trả lời bằng Hiện tại đơn, câu nào có "right now / today / at the moment" thì bật ngay am/is/are + V-ing nhé!',
        en: 'Sharp-ear game: "usually" triggers Present Simple; "right now / today" triggers am/is/are + V-ing!',
      },
      vocab: [
        { en: 'at the moment', ipa: '/æt ðə ˈmoʊ.mənt/', vi: 'ngay vào lúc này', example: "He's resting at the moment." },
      ],
      patterns: [
        {
          en: "At the moment, I'm [V-ing], because [reason].",
          vi: 'Ngay lúc này mình đang [làm gì], vì [lý do].',
          note: { vi: 'Cụm thay thế rất hay cho "right now" để đỡ lặp từ.', en: 'Great natural alternative to "right now".' },
        },
      ],
      pronunciation: [
        {
          sound: 'Đừng nuốt mất "am / is / are"',
          tip: {
            vi: 'Luôn nghe rõ chữ m trong "I\'m", z trong "He\'s/She\'s" và r trong "They\'re"!',
            en: 'Make sure I’m, He’s, She’s, and They’re are clearly audible!',
          },
          example: "I'm working · She's studying · They're eating",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What are you doing right now?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What do you usually do on weekday mornings?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Are you wearing jeans or formal clothes today?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Where do you normally have lunch?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Is it raining or sunny outside at the moment?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm lại 1 cặp câu đối lập (usually vs right now).', en: 'Record one crisp "usually vs right now" pair.' },
      ],
      voicePromptEn: "I usually work at the office, but right now I'm practicing English at home. I'm wearing a T-shirt today.",
      voicePromptVi: 'Bình thường mình làm ở văn phòng nhưng lúc này đang luyện tiếng Anh ở nhà. Hôm nay mình đang mặc áo thun.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai gọi Video Call trực tiếp với bạn Minh & chấm điểm Tuần 23!',
        en: 'Day 7: Live Video Call Role-Play with Minh!',
      },
      speedDrill: [
        {
          id: 'w23-sd-1',
          promptEn: 'Hey! What are you doing right now?',
          promptVi: 'Này! Ngay lúc này bạn đang làm gì thế?',
          sampleAnswerEn: "I'm sitting at my desk and practicing English!",
          sampleAnswerVi: 'Mình đang ngồi ở bàn luyện tiếng Anh!',
          targetSeconds: 4,
        },
        {
          id: 'w23-sd-2',
          promptEn: 'Where do you usually work on weekdays?',
          promptVi: 'Ngày thường bạn thường làm việc ở đâu?',
          sampleAnswerEn: "I usually work at my office, but today I'm working from home.",
          sampleAnswerVi: 'Bình thường mình làm ở công ty, nhưng hôm nay đang làm tại nhà.',
          targetSeconds: 4,
        },
        {
          id: 'w23-sd-3',
          promptEn: 'What are you wearing today?',
          promptVi: 'Hôm nay bạn đang mặc gì thế?',
          sampleAnswerEn: "I'm wearing a comfortable T-shirt and jeans.",
          sampleAnswerVi: 'Mình đang mặc áo thun thoải mái và quần bò.',
          targetSeconds: 4,
        },
        {
          id: 'w23-sd-4',
          promptEn: 'Is your friend coming to the café with us?',
          promptVi: 'Bạn của bạn có đang tới quán cà phê cùng tụi mình không?',
          sampleAnswerEn: "Yes, she is! She's on her way right now.",
          sampleAnswerVi: 'Có đấy! Cô ấy đang trên đường tới rồi.',
          targetSeconds: 4,
        },
        {
          id: 'w23-sd-5',
          promptEn: 'What are you learning these days?',
          promptVi: 'Dạo gần đây bạn đang học gì thế?',
          sampleAnswerEn: "These days, I'm learning how to speak English smoothly!",
          sampleAnswerVi: 'Dạo này mình đang học nói tiếng Anh thật trôi chảy!',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'video-call-roleplay',
      title: { vi: 'Đóng vai: Gọi Video Call & Tả khung cảnh quanh bạn', en: 'Role-Play: Live Video Call Check-In' },
      subtitle: { vi: 'Vừa gọi video cho Minh vừa kể bạn đang ở đâu, làm gì & mọi người xung quanh', en: 'Live video call chat with Minh & Week 23 rubric' },
      goal: {
        vi: 'Trò chuyện tự nhiên qua cuộc gọi trực tiếp dùng chuẩn cả Hiện tại tiếp diễn lẫn Hiện tại đơn.',
        en: 'Hold a lively video-call chat blending Present Continuous and Present Simple.',
      },
      intro: {
        vi: 'Chuông video call reo — người bạn Minh gọi từ một thành phố khác hỏi xem bạn đang làm gì và khung cảnh quanh bạn thế nào! Nhập vai nói chuyện cùng Minh rồi chấm điểm Tuần 23 nhé.',
        en: 'Minh is calling you on video chat! Share what you’re doing right now, what’s happening around you, and score Week 23!',
      },
      vocab: [
        { en: 'catch up later', ipa: '/kætʃ ʌp ˈleɪ.t̬ɚ/', vi: 'nói chuyện tiếp sau nhé', example: "Let's catch up again soon!" },
      ],
      patterns: [
        {
          en: "Look—I'm at [place] right now! Next to me, people are…",
          vi: 'Nhìn nè—lúc này mình đang ở [đây]! Bên cạnh mình mọi người đang…',
          note: { vi: 'Tự nhiên y hệt một cuộc gọi video thật với bạn thân!', en: 'Feels just like a real FaceTime call with a friend!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp trò chuyện sống động',
          tip: {
            vi: 'Đọc đầy năng lượng ở "Hey Minh!" và rõ các động từ -ing!',
            en: 'Keep an upbeat voice and clear -ing endings!',
          },
          example: "Hey Minh! I'm sitting at a café right now!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'Hey! Good to see you on video! Where are you right now?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Hi Minh! I'm sitting at my favorite café and drinking iced coffee." },
        { speaker: 'A', speakerLabel: 'Minh', text: 'Nice! Are you working on a Saturday?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "No, I usually work on weekdays, so today I'm just relaxing and reading a book!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cuộc gọi video cùng Minh.', en: 'Finish the Video Call Role-Play with Minh.' },
        { vi: 'Tự chấm điểm Tuần 23 để mở sang Tuần 24: Thời tiết, Quần áo & because/so!', en: 'Complete the Week 23 rubric!' },
      ],
      voicePromptEn: "Hi Minh! Right now I'm sitting at a cozy café and drinking iced coffee. I usually work on weekdays, so today I'm just relaxing and reading!",
      voicePromptVi: 'Chào Minh! Lúc này mình đang ngồi quán cà phê ấm cúng uống cà phê đá. Ngày thường mình đi làm nên hôm nay chỉ đang thư giãn đọc sách thôi!',
      nextDayTeaser: {
        vi: 'Tuần 24: Thời tiết, Quần áo & Nối câu nguyên nhân–kết quả với because / so!',
        en: 'Week 24: Weather, Clothes & Cause/Effect (because / so)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn đang ngồi ở quán cà phê sáng thứ Bảy thì người bạn Minh gọi video call hỏi thăm.',
          en: 'You are relaxing at a Saturday morning café when your friend Minh video-calls you.',
        },
        partnerName: 'Minh',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! Great to see you! Where are you right now? It looks super cozy!',
            vi: 'Này! Vui quá gặp bạn! Lúc này bạn đang ở đâu mà trông ấm cúng thế?',
          },
          {
            speaker: 'learner',
            en: "Hi Minh! I'm sitting by the window at my favorite café and drinking iced coffee.",
            vi: 'Chào Minh! Mình đang ngồi bên cửa sổ ở quán cà phê ruột và uống cà phê đá.',
            hint: { vi: 'Dùng "I\'m + V-ing" tả việc ngay lúc này', en: 'Use "I\'m + V-ing" for right now' },
          },
          {
            speaker: 'partner',
            en: 'Nice! Are you working on your laptop today?',
            vi: 'Thích thế! Hôm nay bạn có đang làm việc trên laptop không?',
          },
          {
            speaker: 'learner',
            en: "No, I'm not! I usually work from Monday to Friday, so today I'm just reading and relaxing.",
            vi: 'Không đâu! Mình thường làm từ T2–T6, nên hôm nay chỉ đang đọc sách và thư giãn thôi.',
            hint: { vi: 'Đối chiếu "usually work" với "today I\'m..."', en: 'Contrast "usually" with "today I\'m..."' },
          },
          {
            speaker: 'partner',
            en: 'Sounds awesome! Is the café busy? What are other people doing there?',
            vi: 'Nghe đã quá! Quán có đông không? Mọi người xung quanh đang làm gì thế?',
          },
          {
            speaker: 'learner',
            en: 'A little busy! Next to me, two friends are chatting, and in the corner a student is studying.',
            vi: 'Hơi đông chút! Cạnh mình có 2 người bạn đang tán gẫu, còn ở góc quán một bạn sinh viên đang học bài.',
            hint: { vi: 'Tả 2 hành động của người xung quanh bằng is/are + V-ing', en: 'Describe 2 nearby actions with is/are + V-ing' },
          },
          {
            speaker: 'partner',
            en: 'Haha, I love café vibes! Enjoy your Saturday—talk to you soon!',
            vi: 'Haha mình mê không khí quán cà phê lắm! Tận hưởng thứ Bảy nha—nói chuyện sau nhé!',
          },
          {
            speaker: 'learner',
            en: "Thanks, Minh! Let's catch up again soon!",
            vi: 'Cảm ơn Minh! Hôm nào mình nói chuyện tiếp nhé!',
          },
        ],
      },
    },
  ],
});

export const WEEKS_22_TO_23: LessonDay[] = [...WEEK_22, ...WEEK_23];
