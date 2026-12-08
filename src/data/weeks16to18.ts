import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_16 = buildWeekLessons({
  weekNumber: 16,
  level: 'Level A1 Daily',
  weekTitleVi: 'Ăn uống & Gọi món ở nhà hàng',
  weekTitleEn: 'Food, Drinks & Restaurant Ordering',
  days: [
    {
      dayNumber: 1,
      slug: 'food-countable-uncountable',
      title: { vi: 'Đồ ăn, Đồ uống & Đếm được / Không đếm được', en: 'Food, Drinks & Countable vs Uncountable' },
      subtitle: { vi: 'Từ vựng quán ăn & nghe nhận diện món ăn không nhìn chữ', en: 'Menu essentials & blind listening recognition' },
      goal: {
        vi: 'Phân biệt nhanh món đếm được (a sandwich, two eggs) và không đếm được (some water, some rice, some soup).',
        en: 'Distinguish countable vs uncountable food items naturally when ordering.',
      },
      intro: {
        vi: 'Chào bạn sang Tuần 16 — chủ đề cực kỳ hấp dẫn: Ăn uống & Gọi món! Ở Level A1, bạn sẽ không chỉ nói tên món mà còn biết gọi món chuẩn lịch sự ("I\'d like…"), hỏi thêm nước chấm, ít đá/ít đường và dùng đúng some/any/a/an nhé!',
        en: 'Welcome to Week 16! Level up your ordering skills with countable/uncountable nouns, polite "I\'d like…", and custom requests.',
      },
      vocab: [
        { en: 'menu / dish', ipa: '/ˈmen.juː/ · /dɪʃ/', vi: 'thực đơn / món ăn', example: 'Can I see the menu, please?' },
        { en: 'noodles / rice', ipa: '/ˈnuː.dəlz/ · /raɪs/', vi: 'mì, bún, phở / cơm', example: 'I would like some beef noodles.' },
        { en: 'salad / soup', ipa: '/ˈsæl.əd/ · /suːp/', vi: 'salad / súp, canh', example: 'We ordered some chicken soup.' },
        { en: 'chili sauce / ice', ipa: '/ˈtʃɪl.i sɑːs/ · /aɪs/', vi: 'tương ớt / đá viên', example: 'Could I have some chili sauce?' },
        { en: 'a glass of water', ipa: '/ə ɡlæs əv ˈwɑː.t̬ɚ/', vi: 'một ly nước lọc', example: 'Can I have a glass of water?' },
        { en: 'less sugar / no ice', ipa: '/les ˈʃʊɡ.ɚ/ · /noʊ aɪs/', vi: 'ít đường / không đá', example: 'Iced tea with less sugar, please.' },
      ],
      patterns: [
        {
          en: "I'd like a [sandwich] and some [soup / water], please.",
          vi: 'Cho mình một [bánh mì kẹp] và một ít [súp / nước] nhé.',
          note: { vi: 'Không đếm được (rice, soup, water, coffee, sugar) dùng "some" hoặc đơn vị "a bowl of / a cup of".', en: 'Uncountable items pair with "some" or containers like "a bowl of / a cup of".' },
        },
      ],
      pronunciation: [
        {
          sound: 'menu /ˈmen.juː/ · soup /suːp/',
          tip: {
            vi: 'Đọc menu là MEN-yu (có âm /j/ nhẹ), và soup là /suːp/ kéo dài tròn môi.',
            en: 'Say MEN-yoo for menu and hold the long /uː/ in soup.',
          },
          example: 'menu · soup · noodles · salad',
        },
      ],
      audioLines: [
        "Hi! I'd like a bowl of chicken noodles, please.",
        'Can I also have a small salad and some chili sauce?',
        'For drinks, I want a glass of orange juice with no ice.',
        'My friend would like some rice and grilled fish.',
        'She also wants an iced coffee with less sugar.',
        'Could we have some water for the table, please?',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và trả lời 2 câu kiểm tra gọi món bên dưới.', en: 'Listen blindly and complete the 2 order questions below.' },
        { vi: 'Nhại theo 6 câu 2 vòng rồi thu âm gọi 1 món ăn + 1 đồ uống yêu thích của bạn.', en: 'Shadow 2 rounds and record your favorite meal + drink order.' },
      ],
      voicePromptEn: "I'd like a bowl of beef noodles and a small salad. For drinks, an iced tea with less sugar, please.",
      voicePromptVi: 'Cho mình một tô phở bò và một đĩa salad nhỏ. Đồ uống thì một trà đá ít đường nhé.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hội thoại gọi món 2 người tại quán (món, số lượng, giá tiền) & chép chính tả!',
        en: 'Day 2: Restaurant ordering dialogue listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio gọi món trên và bắt đúng yêu cầu của khách:', en: 'Catch the exact food and drink requests:' },
        items: [
          {
            id: 'w16d1-q1',
            question: { vi: 'Người nói gọi nước cam thế nào?', en: 'How did the speaker order orange juice?' },
            options: ['Nhiều đá', 'Không đá (no ice)', 'Ít đường'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "a glass of orange juice with no ice."', en: 'With no ice.' },
          },
          {
            id: 'w16d1-q2',
            question: { vi: 'Người bạn đi cùng gọi đồ uống gì?', en: 'What drink did the friend want?' },
            options: ['Nước lọc', 'Trà nóng', 'Cà phê đá ít đường'],
            correctIndex: 2,
            explanation: { vi: 'Câu 5 nói: "an iced coffee with less sugar."', en: 'An iced coffee with less sugar.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'restaurant-order-listening',
      title: { vi: 'Gọi món ở nhà hàng (Nghe chi tiết & Chép chính tả)', en: 'Ordering at a Restaurant (Listening & Dictation)' },
      subtitle: { vi: 'Nghe bắt món, số lượng, tổng tiền & chép 5 câu chuẩn', en: 'Catch dishes, quantities & bill total + dictation' },
      goal: {
        vi: 'Nghe trọn hội thoại gọi món thực tế giữa phục vụ và 2 thực khách, bắt đúng số lượng và giá tiền.',
        en: 'Catch every dish, quantity, and price from a restaurant dialogue.',
      },
      intro: {
        vi: 'Hôm nay bạn nghe một cuộc hội thoại thực tế khi hai người bạn vào quán ăn trưa. Lần 1 nghe không nhìn chữ để ghi nhớ họ gọi mấy món và hóa đơn bao nhiêu tiền nhé!',
        en: 'Listen to two friends ordering lunch today. Catch their dishes, drinks, and final bill on your first blind listen!',
      },
      vocab: [
        { en: 'ready to order', ipa: '/ˈred.i tuː ˈɔːr.dɚ/', vi: 'sẵn sàng gọi món chưa', example: 'Are you ready to order?' },
        { en: 'still / sparkling water', ipa: '/stɪl/ · /ˈspɑːr.klɪŋ/', vi: 'nước lọc thường / nước có ga', example: 'Still water, please.' },
        { en: 'for here or to go', ipa: '/fɔːr hɪr ɔːr tuː ɡoʊ/', vi: 'ăn tại chỗ hay mang về', example: 'For here, please.' },
        { en: 'the bill / check', ipa: '/bɪl/ · /tʃek/', vi: 'hóa đơn thanh toán', example: 'Could we have the check, please?' },
      ],
      patterns: [
        {
          en: 'Could we have the check, please?',
          vi: 'Cho tụi mình xin hóa đơn tính tiền nhé?',
          note: { vi: 'Ở Mỹ rất hay dùng "the check", ở Anh và quốc tế dùng "the bill" — cả hai đều chuẩn!', en: 'Both "the check" (US) and "the bill" work everywhere.' },
        },
      ],
      pronunciation: [
        {
          sound: 'order /ˈɔːr.dɚ/',
          tip: {
            vi: 'Đọc rõ 2 âm r cong lưỡi nhẹ: O-đơ.',
            en: 'Gentle US /r/ on both beats: OR-der.',
          },
          example: 'ready to order · for here or to go',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Good afternoon! Are you ready to order?' },
        { speaker: 'B', speakerLabel: 'Khách', text: "Yes! We'd like two bowls of beef noodles and one plate of spring rolls." },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Great choice! Anything to drink?' },
        { speaker: 'B', speakerLabel: 'Khách', text: 'One iced tea with less sugar, and one glass of still water, please.' },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Sure! Your total is twenty-four dollars. It will be ready in ten minutes.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và làm bài kiểm tra chi tiết bên dưới.', en: 'Listen twice blindly and complete the quiz below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi mở script so sánh.', en: 'Dictate lines 1–5 and check against the script.' },
        { vi: 'Thu âm đóng vai Khách gọi lại đúng đơn hàng đó thật tự nhiên.', en: 'Record yourself ordering that exact meal smoothly.' },
      ],
      voicePromptEn: "Yes, we're ready to order! We'd like two bowls of beef noodles, one plate of spring rolls, and an iced tea with less sugar.",
      voicePromptVi: 'Vâng tụi mình sẵn sàng gọi món! Cho 2 tô phở bò, 1 đĩa chả giò và 1 trà đá ít đường nhé.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phân biệt rõ some / any / a / an & cách dùng I\'d like cực lịch sự!',
        en: 'Day 3: Mastering some / any / a / an & polite "I\'d like"!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết đơn gọi món bạn vừa nghe:', en: 'Verify the restaurant order details:' },
        items: [
          {
            id: 'w16d2-q1',
            question: { vi: 'Hai vị khách gọi tổng cộng mấy tô phở bò (beef noodles)?', en: 'How many bowls of beef noodles did they order?' },
            options: ['1 tô', '2 tô', '3 tô'],
            correctIndex: 1,
            explanation: { vi: 'Khách gọi: "two bowls of beef noodles and one plate of spring rolls."', en: 'Two bowls of beef noodles.' },
          },
          {
            id: 'w16d2-q2',
            question: { vi: 'Tổng hóa đơn là bao nhiêu tiền?', en: 'What is the total bill?' },
            options: ['$14', '$24', '$34'],
            correctIndex: 1,
            explanation: { vi: 'Phục vụ báo: "Your total is twenty-four dollars."', en: '$24 (twenty-four dollars).' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'some-any-id-like',
      title: { vi: "Some / Any / A / An & Mẫu câu I'd like…", en: "Some / Any / A / An & Polite I'd like…" },
      subtitle: { vi: 'Dùng "some" cho câu khẳng định & lời mời, "any" cho phủ định & câu hỏi', en: 'Clear rules for some, any, a, an in real dining' },
      goal: {
        vi: 'Chọn đúng ngay a/an, some và any khi gọi món, hỏi quán có món gì không và từ chối món không ăn được.',
        en: 'Use a/an, some, and any effortlessly when ordering and asking questions.',
      },
      intro: {
        vi: 'Mẹo gọn cho some và any: câu khẳng định hoặc lời xin lịch sự ("Can I have some water?") dùng SOME; câu phủ định ("We don\'t have any soup left") và câu hỏi kiểm tra ("Do you have any vegetarian dishes?") dùng ANY!',
        en: 'Quick rule: SOME for positives & polite requests ("Can I have some water?"); ANY for negatives & availability questions ("Do you have any…?")!',
      },
      vocab: [
        { en: "I'd like…", ipa: '/aɪd laɪk/', vi: 'mình muốn gọi… (lịch sự)', example: "I'd like a cup of green tea." },
        { en: 'vegetarian', ipa: '/ˌvedʒ.əˈter.i.ən/', vi: 'đồ chay / người ăn chay', example: 'Do you have any vegetarian dishes?' },
        { en: 'spicy', ipa: '/ˈspaɪ.si/', vi: 'cay', example: "I don't want any spicy food." },
        { en: 'napkin', ipa: '/ˈnæp.kɪn/', vi: 'khăn giấy ăn', example: 'Can I have some napkins, please?' },
      ],
      patterns: [
        {
          en: 'Do you have any [vegetarian dishes]?',
          vi: 'Quán có [món chay] nào không ạ?',
          note: { vi: 'Dùng "any" để hỏi xem quán có hay không.', en: 'Use "any" when checking availability.' },
        },
        {
          en: "Can I have some [extra napkins / water], please?",
          vi: 'Cho mình xin thêm chút [khăn giấy / nước] được không?',
          note: { vi: 'Khi xin thứ gì mình biết quán có, dùng "some" nghe rất tự nhiên!', en: 'Polite requests use "some"!' },
        },
      ],
      pronunciation: [
        {
          sound: "I'd like /aɪd laɪk/",
          tip: {
            vi: 'Đọc nhẹ chữ d ở I\'d rồi nối sang like: "ai-đơ-lai-k" (rất êm, lịch sự hơn nhiều so với "I want").',
            en: 'Keep the /d/ gentle in "I\'d like"—much politer than "I want".',
          },
          example: "I'd like a sandwich and some soup.",
        },
      ],
      audioLines: [
        "Hi! Do you have any vegetarian dishes today?",
        "Yes, we have a tofu salad and some vegetable soup.",
        "Great! I'd like an apple juice and some vegetable soup.",
        "Please don't put any chili in it—I don't eat spicy food.",
        'Also, can I have some extra napkins, please?',
      ],
      missionSteps: [
        { vi: 'Nghe audio và hoàn thành bài kiểm tra chọn some/any/a/an bên dưới.', en: 'Listen and finish the some/any/a/an check below.' },
        { vi: 'Thu âm 3 câu: hỏi quán có món gì không (any), gọi món (I\'d like a/some) và dặn không ăn cay.', en: 'Record 3 lines: checking availability, ordering, and customizing.' },
      ],
      voicePromptEn: "Do you have any vegetarian dishes? I'd like some vegetable soup and an orange juice. Can I have some napkins, please?",
      voicePromptVi: 'Quán có món chay nào không ạ? Cho mình một ít súp rau và một nước cam. Cho mình xin ít khăn giấy nhé.',
      nextDayTeaser: {
        vi: 'Ngày 4: Luyện phản xạ 6 giây trả lời các câu hỏi của nhân viên phục vụ!',
        en: 'Day 4: 6-second waiter questions Q&A drill!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu điền đúng a / an / some / any:', en: 'Pick the sentence using some/any/a/an accurately:' },
        items: [
          {
            id: 'w16d3-q1',
            question: { vi: 'Câu nào hoàn toàn chuẩn xác khi đi ăn?', en: 'Which dining sentence is completely correct?' },
            options: [
              "Do you have some spicy soup? I don't want some rice.",
              "Do you have any vegetarian food? I'd like a salad and some water.",
              "I'd like an rice and any coffee.",
            ],
            correctIndex: 1,
            explanation: { vi: 'Câu hỏi kiểm tra dùng "any"; "a salad" đếm được; "some water" không đếm được.', en: '"any" for checking availability, "a salad" countable, "some water" uncountable.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'waiter-qa-6s',
      title: { vi: 'Phản xạ 6 giây với Phục vụ bàn', en: 'Waiter Questions (6s Pause Drill)' },
      subtitle: { vi: 'Table for how many? · For here or to go? · Cash or card?', en: 'Answer real server questions smoothly in 6 seconds' },
      goal: {
        vi: 'Nghe hiểu và phản hồi tự nhiên 5 câu hỏi kinh điển từ lúc bước vào quán đến lúc tính tiền.',
        en: 'Respond automatically to 5 classic server questions from seating to checkout.',
      },
      intro: {
        vi: 'Đi du lịch hay đi ăn với đối tác nước ngoài, phục vụ thường hỏi khá nhanh: "For here or to go?", "Anything else?", "How would you like your coffee?". Hôm nay mình luyện tai và bật câu trả lời trong khoảng trống 6 giây nhé!',
        en: 'Waiters often speak fast! Train your ears and reflexes on 5 classic server questions with 6-second pauses.',
      },
      vocab: [
        { en: 'a table for two', ipa: '/ə ˈteɪ.bəl fɔːr tuː/', vi: 'một bàn cho 2 người', example: 'Hi, a table for two, please.' },
        { en: 'delicious', ipa: '/dɪˈlɪʃ.əs/', vi: 'rất ngon', example: 'Everything was delicious!' },
        { en: 'keep the change', ipa: '/kiːp ðə tʃeɪndʒ/', vi: 'không cần thối tiền lẻ đâu', example: 'Here you go, keep the change.' },
      ],
      patterns: [
        {
          en: 'A table for [two], please. / Everything was delicious!',
          vi: 'Cho mình một bàn cho [2 người] nhé. / Đồ ăn rất ngon ạ!',
          note: { vi: 'Câu khen "Everything was delicious!" luôn làm nhân viên quán cực kỳ vui.', en: '"Everything was delicious!" always brightens a server’s day.' },
        },
      ],
      pronunciation: [
        {
          sound: 'delicious /dɪˈlɪʃ.əs/',
          tip: {
            vi: 'Nhấn âm giữa LI: đi-LI-shơs (âm /ʃ/ mềm).',
            en: 'Stress the middle beat: di-LISH-us.',
          },
          example: 'The food was delicious!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Welcome! A table for how many people?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Are you ready to order, or do you need a few more minutes?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Would you like anything to drink with your meal?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Is this order for here or to go?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'How was everything today? Would you like the check?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Bấm phát và nói to câu trả lời thật của bạn vào mỗi khoảng nghỉ 6 giây.', en: 'Answer aloud during every 6-second pause.' },
        { vi: 'Thu âm nối liền 4 câu phản hồi cho phục vụ.', en: 'Record 4 smooth server responses.' },
      ],
      voicePromptEn: "A table for two, please. Yes, I'm ready to order—I'd like some beef noodles and iced tea. For here, please. Everything was delicious!",
      voicePromptVi: 'Cho một bàn 2 người nhé. Vâng mình gọi luôn—cho phở bò và trà đá. Ăn tại chỗ nhé. Đồ ăn ngon lắm!',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói mẫu 1 phút về bữa ăn hoặc quán quen yêu thích của bạn!',
        en: 'Day 5: 1-minute model talk about your favorite meal & spot!',
      },
    },
    {
      dayNumber: 5,
      slug: 'favorite-meal-1-min',
      title: { vi: 'Kể về món ăn & quán yêu thích (1 phút)', en: 'My Favorite Meal & Spot (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Quán quen → Món hay gọi → Hương vị → Giá cả', en: '2-speed model: Spot → Usual order → Taste → Price' },
      goal: {
        vi: 'Giới thiệu quán ăn hoặc món khoái khẩu của bạn trong 1 phút thật lôi cuốn không cần đọc chữ.',
        en: 'Describe your favorite meal and restaurant in 1 unscripted minute.',
      },
      intro: {
        vi: 'Nếu một người bạn nước ngoài hỏi "Where should I eat near here?" (Gần đây ăn ở đâu ngon?), bài nói 1 phút hôm nay sẽ giúp bạn giới thiệu ngay món Việt hoặc quán quen siêu hấp dẫn!',
        en: 'Next time an international friend asks where to eat, this 1-minute talk lets you recommend your favorite local spot effortlessly!',
      },
      vocab: [
        { en: 'local restaurant', ipa: '/ˈloʊ.kəl ˈres.tə.rɑːnt/', vi: 'quán ăn địa phương', example: 'My favorite spot is a small local restaurant.' },
        { en: 'fresh / tasty', ipa: '/freʃ/ · /ˈteɪ.sti/', vi: 'tươi ngon / đậm đà', example: 'The herbs are always fresh and tasty.' },
        { en: 'reasonable price', ipa: '/ˈriː.zən.ə.bəl praɪs/', vi: 'giá cả hợp lý', example: 'It has a very reasonable price.' },
      ],
      patterns: [
        {
          en: "My favorite meal is [dish]. I usually order it with [drink], and it's very [fresh and tasty].",
          vi: 'Món yêu thích của mình là [món]. Mình thường gọi kèm [đồ uống], rất [tươi ngon].',
          note: { vi: 'Ghép thêm tần suất Tuần 15 ("once a week") giúp bài nói cực tự nhiên!', en: 'Recycle Week 15 frequency ("once a week") naturally!' },
        },
      ],
      pronunciation: [
        {
          sound: 'restaurant /ˈres.tə.rɑːnt/',
          tip: {
            vi: 'Đọc gọn 2–3 nhịp "RES-tơ-rơnt", nhấn mạnh âm đầu RES.',
            en: 'Stress the first beat: RES-tuh-rant.',
          },
          example: 'local restaurant · fresh · delicious',
        },
      ],
      audioLines: [
        'My favorite place to eat is a small local restaurant near my office.',
        'I usually go there twice a week for lunch with my coworkers.',
        'My favorite dish is a hot bowl of beef noodles with lots of fresh herbs.',
        "I also ask for some lime and a little chili, but I don't like it too spicy.",
        'With my meal, I always order an iced tea with less sugar.',
        'Everything is super tasty, the staff are friendly, and the price is very reasonable!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài nói 1 phút giới thiệu món ăn & quán quen thật của chính bạn!', en: 'Record a 1-minute talk about your own favorite meal and local spot!' },
      ],
      voicePromptEn: 'My favorite place to eat is a small local restaurant near my home. I usually order beef noodles and an iced tea with less sugar. Everything is fresh and the price is reasonable.',
      voicePromptVi: 'Quán ruột của mình là một quán nhỏ gần nhà. Mình thường gọi phở bò và trà đá ít đường. Đồ ăn tươi ngon mà giá rất hợp lý.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh gọi món theo thực đơn!',
        en: 'Day 6: Restaurant Menu Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'menu-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Gọi món theo thực đơn', en: 'Speed Drill: Ordering from the Menu' },
      subtitle: { vi: 'Phản xạ nhanh 5 tình huống gọi món, tùy chỉnh & xin hóa đơn', en: 'Rapid ordering, customizing & asking for the bill' },
      goal: {
        vi: 'Dùng chuẩn I\'d like, some/any và cách tùy chỉnh món ngay trong 4 giây.',
        en: 'Order, customize, and ask for the check smoothly within 4 seconds.',
      },
      intro: {
        vi: 'Giờ cao điểm ở nhà hàng, phục vụ đang cầm sổ ghi order chờ bạn! Chạy ngay Speed Drill 5 câu để luyện phản xạ gọi món chuẩn Mỹ nhé.',
        en: 'Lunch rush at the café—answer the server smoothly in under 4 seconds!',
      },
      vocab: [
        { en: 'on the side', ipa: '/ɑːn ðə saɪd/', vi: 'để riêng ra ngoài (nước sốt, ớt...)', example: 'Chili sauce on the side, please.' },
      ],
      patterns: [
        {
          en: 'Can I have the sauce on the side?',
          vi: 'Cho mình để nước sốt riêng ra ngoài nhé?',
          note: { vi: 'Cụm cực xịn khi đi ăn nhà hàng nước ngoài!', en: 'Super handy restaurant phrase abroad!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp gọi món rõ ràng',
          tip: {
            vi: 'Đọc rõ số lượng (ONE, TWO) và từ khóa (NO ice, LESS sugar).',
            en: 'Highlight quantities and customizations clearly (NO ice, LESS sugar).',
          },
          example: 'ONE iced tea with LESS sugar, please.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Hi! Are you ready to order?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Would you like any soup or salad to start?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'How would you like your iced coffee?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Do you want any spicy chili sauce?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phục vụ', text: 'Can I get you anything else, or would you like the check?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill below.' },
        { vi: 'Thu âm 3 câu gọi món có đầy đủ I\'d like, some và less sugar/no ice.', en: 'Record 3 ordering lines with I\'d like, some, and customizations.' },
      ],
      voicePromptEn: "Yes, I'd like a bowl of chicken noodles and some salad. Iced coffee with less sugar, please. Could we have the check?",
      voicePromptVi: 'Vâng, cho mình một tô phở gà và ít salad. Cà phê đá ít đường nhé. Cho tụi mình xin hóa đơn ạ!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai đi ăn nhà hàng trọn gói 3 lượt (đặt bàn → gọi món → tính tiền)!',
        en: 'Day 7: 3-Turn Full Restaurant Role-Play!',
      },
      speedDrill: [
        {
          id: 'w16-sd-1',
          promptEn: 'Welcome! A table for how many?',
          promptVi: 'Chào mừng! Bàn cho mấy người ạ?',
          sampleAnswerEn: 'A table for two, please.',
          sampleAnswerVi: 'Một bàn cho 2 người nhé.',
          targetSeconds: 3,
        },
        {
          id: 'w16-sd-2',
          promptEn: 'What would you like for your main dish?',
          promptVi: 'Món chính bạn muốn dùng gì ạ?',
          sampleAnswerEn: "I'd like a bowl of beef noodles and some rice.",
          sampleAnswerVi: 'Cho mình một tô phở bò và một phần cơm.',
          targetSeconds: 4,
        },
        {
          id: 'w16-sd-3',
          promptEn: 'Anything to drink?',
          promptVi: 'Bạn có gọi đồ uống gì không ạ?',
          sampleAnswerEn: 'Yes, an orange juice with no ice, please.',
          sampleAnswerVi: 'Có, cho một nước cam không đá nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w16-sd-4',
          promptEn: 'Do you eat spicy food?',
          promptVi: 'Bạn có ăn cay được không ạ?',
          sampleAnswerEn: "Not much—please put any chili sauce on the side.",
          sampleAnswerVi: 'Không ăn cay lắm—cho tương ớt để riêng giúp mình nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w16-sd-5',
          promptEn: 'Can I bring you anything else?',
          promptVi: 'Mình mang thêm gì cho bạn nữa không?',
          sampleAnswerEn: 'No, everything was delicious! Could we have the check, please?',
          sampleAnswerVi: 'Không, đồ ăn rất ngon! Cho tụi mình xin hóa đơn nhé.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'restaurant-roleplay',
      title: { vi: 'Đóng vai: Gọi món trọn gói tại nhà hàng', en: 'Role-Play: Full Restaurant Experience' },
      subtitle: { vi: 'Xin bàn → Hỏi món chay & gọi đồ uống → Xin hóa đơn cùng phục vụ Leo', en: 'Table → Order & customize → Check with server Leo' },
      goal: {
        vi: 'Tự tin xử lý trọn vẹn một bữa ăn ở nhà hàng nói tiếng Anh từ đầu đến cuối.',
        en: 'Navigate a complete English restaurant visit effortlessly.',
      },
      intro: {
        vi: 'Chốt Tuần 16 bằng một bữa tối ấm cúng! Bạn cùng một người bạn bước vào nhà hàng và gọi món với phục vụ Leo. Hãy dùng mượt I\'d like, some/any và tự chấm điểm Tuần 16 nhé!',
        en: 'Wrap up Week 16 at a cozy restaurant with server Leo—from requesting a table to paying the check!',
      },
      vocab: [
        { en: 'split the bill', ipa: '/splɪt ðə bɪl/', vi: 'chia đôi hóa đơn', example: 'Can we pay by card?' },
      ],
      patterns: [
        {
          en: 'Everything was delicious. Could we have the check, please?',
          vi: 'Mọi món đều rất ngon. Cho tụi mình xin hóa đơn nhé?',
          note: { vi: 'Khép lại bữa ăn thật văn minh và tự nhiên.', en: 'Polite, warm way to close any restaurant meal.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngữ điệu lịch sự ở quán',
          tip: {
            vi: 'Đừng quên "please" và nụ cười trong giọng nói ở mỗi câu gọi món!',
            en: 'Add a warm "please" and friendly tone to every request.',
          },
          example: "I'd like some water, please.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Leo', text: 'Good evening! Welcome! A table for two?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Yes, please! Do you have any vegetarian dishes?' },
        { speaker: 'A', speakerLabel: 'Leo', text: 'Yes, our tofu salad and vegetable soup are very popular!' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Great! I'd like some vegetable soup, a bowl of beef noodles, and iced tea with less sugar." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng phục vụ Leo.', en: 'Finish the Interactive Role-Play with Leo.' },
        { vi: 'Tự chấm điểm Tuần 16 trên thang 10 để bước sang Tuần 17: Mua sắm & Số đến 1000!', en: 'Score Week 16 to move on to Week 17!' },
      ],
      voicePromptEn: "A table for two, please. Do you have any vegetarian dishes? I'd like some soup, beef noodles, and iced tea with less sugar. Could we have the check?",
      voicePromptVi: 'Một bàn 2 người nhé. Quán có món chay không? Cho mình súp, phở bò và trà đá ít đường. Cho mình xin hóa đơn nhé!',
      nextDayTeaser: {
        vi: 'Tuần 17: Mua sắm nâng cao — Số đến 1000, How much is/are & this/that/these/those!',
        en: 'Week 17: Shopping & Prices up to 1000 with this/that/these/those!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn và một người bạn ăn tối tại nhà hàng. Leo là nhân viên phục vụ bàn của bạn.',
          en: 'You and a friend are dining out. Leo is your friendly server.',
        },
        partnerName: 'Leo',
        lines: [
          {
            speaker: 'partner',
            en: 'Good evening! Welcome to Green Kitchen. A table for how many?',
            vi: 'Chào buổi tối! Chào mừng đến Green Kitchen. Bàn cho mấy người ạ?',
          },
          {
            speaker: 'learner',
            en: 'Hi! A table for two, please. Could we see the menu?',
            vi: 'Chào bạn! Một bàn cho 2 người nhé. Cho tụi mình xem thực đơn với.',
            hint: { vi: 'Xin bàn cho 2 người + xem menu', en: 'Ask for a table for two + menu' },
          },
          {
            speaker: 'partner',
            en: 'Of course! Here you are. Are you ready to order?',
            vi: 'Tất nhiên rồi! Thực đơn đây ạ. Bạn sẵn sàng gọi món chưa?',
          },
          {
            speaker: 'learner',
            en: "Yes! Do you have any vegetarian dishes? I'd like some vegetable soup and a bowl of beef noodles.",
            vi: 'Vâng! Quán có món chay nào không? Cho mình ít súp rau và một tô phở bò nhé.',
            hint: { vi: 'Dùng any (hỏi có không) + I\'d like some/a...', en: 'Use any + I\'d like some/a...' },
          },
          {
            speaker: 'partner',
            en: 'Great choice! What would you like to drink?',
            vi: 'Chọn hay lắm! Bạn muốn gọi đồ uống gì ạ?',
          },
          {
            speaker: 'learner',
            en: 'One iced tea with less sugar and a glass of still water, please.',
            vi: 'Một trà đá ít đường và một ly nước lọc thường nhé.',
            hint: { vi: 'Gọi 2 đồ uống kèm yêu cầu ít đường/không đá', en: 'Order 2 drinks with custom preference' },
          },
          {
            speaker: 'partner',
            en: 'Got it! And after your meal—how was everything today?',
            vi: 'Đã ghi nhận! (Sau bữa ăn) Hôm nay đồ ăn thế nào ạ?',
          },
          {
            speaker: 'learner',
            en: 'Everything was delicious! Could we have the check, please?',
            vi: 'Mọi món đều rất ngon! Cho tụi mình xin hóa đơn nhé?',
            hint: { vi: 'Khen ngon + xin hóa đơn', en: 'Compliment the food + ask for the check' },
          },
        ],
      },
    },
  ],
});

const WEEK_17 = buildWeekLessons({
  weekNumber: 17,
  level: 'Level A1 Daily',
  weekTitleVi: 'Mua sắm, Giá cả & Số đến 1000',
  weekTitleEn: 'Shopping, Prices & Numbers to 1000',
  days: [
    {
      dayNumber: 1,
      slug: 'numbers-up-to-1000',
      title: { vi: 'Nghe phân biệt số 20–1000 (13/30, 15/50, trăm)', en: 'Numbers 20–1000 & Tricky Pairs' },
      subtitle: { vi: 'Nghe nhận diện chính xác giá tiền lớn & cặp số dễ nhầm', en: 'Catching tricky -teen/-ty pairs and prices up to 1000' },
      goal: {
        vi: 'Nghe bắt chuẩn 100% con số từ 13 đến 1000 mà không nhầm 14/40, 16/60 hay hàng trăm.',
        en: 'Hear and speak numbers from 13 to 1000 cleanly without confusing -teen/-ty.',
      },
      intro: {
        vi: 'Tuần 17 nâng cấp kỹ năng mua sắm lên Level A1: không chỉ mấy món nhỏ 20–30 đô mà bạn sẽ nghe hiểu giá hàng trăm đô (điện thoại, giày dép, vé máy bay), hỏi giá số nhiều và mặc cả nhẹ nhàng cực duyên!',
        en: 'Week 17 upgrades shopping to A1: handle prices up to 1000, plural items, and friendly bargaining!',
      },
      vocab: [
        { en: 'thirteen / thirty', ipa: '/ˌθɝːˈtiːn/ · /ˈθɝː.t̬i/', vi: '13 / 30', example: 'Is it thirteen or thirty dollars?' },
        { en: 'two hundred fifty', ipa: '/tuː ˈhʌn.drəd ˈfɪf.ti/', vi: '250', example: 'This jacket is two hundred fifty dollars.' },
        { en: 'five hundred', ipa: '/faɪv ˈhʌn.drəd/', vi: '500', example: 'The phone costs five hundred dollars.' },
        { en: 'one thousand', ipa: '/wʌn ˈθaʊ.zənd/', vi: '1000', example: 'The laptop is one thousand dollars.' },
        { en: 'on sale', ipa: '/ɑːn seɪl/', vi: 'đang giảm giá', example: 'These shoes are on sale today!' },
      ],
      patterns: [
        {
          en: 'It costs [two hundred and fifty] dollars.',
          vi: 'Nó có giá [250] đô.',
          note: { vi: 'Trong tiếng Anh Mỹ hay bỏ chữ "and" đọc gọn là "two hundred fifty" — cực nhanh!', en: 'US speakers often say "two hundred fifty" directly.' },
        },
      ],
      pronunciation: [
        {
          sound: 'thousand /ˈθaʊ.zənd/',
          tip: {
            vi: 'Đặt đầu lưỡi giữa hai răng cho âm /θ/ ở thousand và giữ âm /z/ giữa từ: THAO-zầnd.',
            en: 'Start with /θ/ and keep /z/ in the middle: THOW-zund.',
          },
          example: 'one hundred · five hundred · one thousand',
        },
      ],
      audioLines: [
        'This cotton T-shirt is nineteen dollars.',
        'That leather wallet is ninety dollars.',
        'These running shoes are one hundred twenty dollars.',
        'This winter jacket is on sale for two hundred forty dollars.',
        'That smart watch costs three hundred fifty dollars.',
        'The new laptop is nine hundred eighty dollars—almost one thousand!',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm bài kiểm tra bắt đúng giá tiền bên dưới.', en: 'Listen blindly and pick the exact prices below.' },
        { vi: 'Đọc to 6 mức giá trên, chú ý nhấn rõ âm tiết trong 19/90 và hàng trăm.', en: 'Read all 6 prices aloud with clear stress.' },
      ],
      voicePromptEn: 'This T-shirt is nineteen dollars. These running shoes are one hundred twenty dollars, and that watch is three hundred fifty dollars.',
      voicePromptVi: 'Áo thun này 19 đô. Đôi giày chạy này 120 đô, còn chiếc đồng hồ kia 350 đô.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe nhân viên báo giá tại cửa hàng đồ thể thao & chép chính tả con số!',
        en: 'Day 2: Store price listening & number dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ audio trên và chọn đúng giá tiền:', en: 'Match the exact prices you heard:' },
        items: [
          {
            id: 'w17d1-q1',
            question: { vi: 'Chiếc ví da (leather wallet) có giá bao nhiêu?', en: 'How much is the leather wallet?' },
            options: ['$19 (nineteen)', '$90 (ninety)', '$120'],
            correctIndex: 1,
            explanation: { vi: 'Câu 2 nói: "That leather wallet is ninety dollars." ($90).', en: 'Ninety dollars ($90).' },
          },
          {
            id: 'w17d1-q2',
            question: { vi: 'Chiếc áo khoác mùa đông đang giảm giá còn bao nhiêu?', en: 'What is the sale price of the winter jacket?' },
            options: ['$214', '$240', '$350'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "on sale for two hundred forty dollars." ($240).', en: '$240.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'store-price-dictation',
      title: { vi: 'Nghe báo giá tại cửa hàng & Chép chính tả', en: 'Store Price Listening & Dictation' },
      subtitle: { vi: 'Nghe chương trình giảm giá, tính tổng hóa đơn & chép 5 câu chuẩn', en: 'Catch sale prices, discounts & dictate 5 lines' },
      goal: {
        vi: 'Nghe hiểu thông báo giảm giá và hội thoại hỏi giá nhiều món đồ cùng lúc.',
        en: 'Catch multi-item store prices and percentage discounts accurately.',
      },
      intro: {
        vi: 'Hôm nay bạn ghé một cửa hàng đang có đợt giảm giá cuối tuần! Nghe kỹ giá gốc, mức giảm phần trăm và tổng số tiền cần trả nhé.',
        en: 'Step into a weekend sale! Listen closely for original prices, discounts, and totals.',
      },
      vocab: [
        { en: 'twenty percent off', ipa: '/ˈtwen.t̬i pɚˈsent ɑːf/', vi: 'giảm giá 20%', example: 'All jackets are twenty percent off.' },
        { en: 'backpack', ipa: '/ˈbæk.pæk/', vi: 'ba lô', example: 'This backpack is light and strong.' },
        { en: 'sneakers', ipa: '/ˈsniː.kɚz/', vi: 'giày thể thao', example: 'How much are these sneakers?' },
        { en: 'bargain', ipa: '/ˈbɑːr.ɡɪn/', vi: 'món hời / giá quá tốt', example: 'Fifty dollars? What a bargain!' },
      ],
      patterns: [
        {
          en: 'All [jackets] are [20 percent] off today!',
          vi: 'Tất cả [áo khoác] đều đang giảm [20%] hôm nay!',
          note: { vi: 'Nhớ cụm cố định: số + percent + off.', en: 'Fixed chunk: number + percent + off.' },
        },
      ],
      pronunciation: [
        {
          sound: 'percent /pɚˈsent/',
          tip: {
            vi: 'Nhấn âm thứ 2: pơ-XÉNT, nhớ bật nhẹ âm /t/ cuối.',
            en: 'Stress the second beat: per-SENT.',
          },
          example: 'twenty percent off · sneakers · backpack',
        },
      ],
      audioLines: [
        'Welcome to City Style! Today, all backpacks and sneakers are twenty percent off.',
        'This black backpack is normally eighty dollars, so today it is sixty-four dollars.',
        'Those white sneakers are one hundred ten dollars.',
        'If you buy both items together, the total is one hundred seventy-four dollars.',
        'We accept both cash and credit cards at the front counter.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và làm bài kiểm tra giá bên dưới.', en: 'Listen twice blindly and finish the price quiz below.' },
        { vi: 'Chép chính tả 5 câu trên rồi mở script dò từng con số.', en: 'Dictate all 5 lines and double-check every number.' },
      ],
      voicePromptEn: 'Today all backpacks are twenty percent off. This black backpack is sixty-four dollars, and those white sneakers are one hundred ten dollars.',
      voicePromptVi: 'Hôm nay ba lô giảm 20%. Ba lô đen này 64 đô, đôi giày thể thao trắng kia 110 đô.',
      nextDayTeaser: {
        vi: 'Ngày 3: Dùng cực chuẩn this / that / these / those với How much is / are…!',
        en: 'Day 3: Mastering this/that/these/those & How much is/are…!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra các con số trong thông báo giảm giá:', en: 'Verify the sale prices you heard:' },
        items: [
          {
            id: 'w17d2-q1',
            question: { vi: 'Chiếc ba lô đen hôm nay sau khi giảm 20% còn bao nhiêu tiền?', en: 'What is the sale price of the black backpack today?' },
            options: ['$80', '$64', '$110'],
            correctIndex: 1,
            explanation: { vi: 'Giá gốc $80, hôm nay giảm còn $64 ("sixty-four dollars").', en: '$64 after 20% off.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'this-that-these-those',
      title: { vi: 'This / That / These / Those & How much is/are', en: 'This / That / These / Those & How much is/are' },
      subtitle: { vi: 'Chỉ đồ ở gần / ở xa, số ít / số nhiều chuẩn không cần chỉnh', en: 'Point to near/far singular and plural items effortlessly' },
      goal: {
        vi: 'Ghép đúng 4 từ chỉ định (this/that/these/those) với is/are khi chỉ đồ trong cửa hàng.',
        en: 'Pair this/that with is and these/those with are accurately.',
      },
      intro: {
        vi: 'Rất đơn giản để không bao giờ nhầm: Gần tay mình → THIS (1 cái) / THESE (nhiều cái). Xa trên kệ kia → THAT (1 cái) / THOSE (nhiều cái). Và nhớ: quần dài (pants), kính (glasses), giày (shoes) luôn tính là SỐ NHIỀU nên dùng these/those + are nhé!',
        en: 'Near you: THIS (1) / THESE (2+). Far away: THAT (1) / THOSE (2+). Shoes, sneakers, pants, and glasses are always plural (these/those + are)!',
      },
      vocab: [
        { en: 'this / that', ipa: '/ðɪs/ · /ðæt/', vi: 'cái này (gần) / cái kia (xa)', example: 'How much is this bag? How much is that hat?' },
        { en: 'these / those', ipa: '/ðiːz/ · /ðoʊz/', vi: 'những cái này (gần) / kia (xa)', example: 'How much are these shoes? How much are those jeans?' },
        { en: 'jeans / pants', ipa: '/dʒiːnz/ · /pænts/', vi: 'quần bò / quần dài', example: 'I like those blue jeans.' },
        { en: 'sunglasses', ipa: '/ˈsʌn.ɡlæs.ɪz/', vi: 'kính râm', example: 'Are these sunglasses on sale?' },
      ],
      patterns: [
        {
          en: 'How much is [this / that] [shirt]? · How much are [these / those] [shoes]?',
          vi: '[Cái áo này/kia] bao nhiêu tiền? · [Đôi giày này/kia] bao nhiêu tiền?',
          note: { vi: 'Mắt thấy số nhiều (có -s như shoes, jeans, sunglasses) là bật ngay "are" + "these/those"!', en: 'Plural items always trigger "are" + "these/those"!' },
        },
      ],
      pronunciation: [
        {
          sound: 'this /ðɪs/ vs these /ðiːz/',
          tip: {
            vi: 'THIS đọc ngắn gọn kết thúc bằng /s/; THESE kéo dài âm /iː/ và rung âm /z/ cuối!',
            en: 'THIS is short with /s/; THESE is long /iː/ with voiced /z/!',
          },
          example: 'this shirt · these shirts',
        },
      ],
      audioLines: [
        'How much is this blue shirt right here?',
        'And how much is that brown jacket on the shelf?',
        'How much are these white sneakers?',
        'How much are those sunglasses over there?',
        'I like these jeans—they are very comfortable!',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm bài phân biệt this/that/these/those bên dưới.', en: 'Listen and complete the this/that/these/those check below.' },
        { vi: 'Chạm vào 2 vật gần bạn và chỉ 2 vật ở xa rồi tự hỏi giá bằng đủ 4 từ this, that, these, those.', en: 'Point to 2 near and 2 far items and ask their prices using all 4 words.' },
      ],
      voicePromptEn: 'How much is this backpack? How much is that jacket over there? How much are these sneakers and those jeans?',
      voicePromptVi: 'Ba lô này bao nhiêu tiền? Áo khoác đằng kia bao nhiêu? Đôi giày này và chiếc quần bò kia bao nhiêu?',
      nextDayTeaser: {
        vi: 'Ngày 4: Phản xạ 6 giây hỏi size, hỏi màu và mặc cả nhẹ nhàng cực duyên!',
        en: 'Day 4: 6-second Q&A on sizes, availability & polite bargaining!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu hỏi giá đúng hoàn toàn cho đồ số nhiều ở xa:', en: 'Pick the accurate question for plural items across the shop:' },
        items: [
          {
            id: 'w17d3-q1',
            question: { vi: 'Muốn hỏi giá "đôi giày thể thao đằng kia" (xa mình):', en: 'How do you ask the price of sneakers on a far shelf?' },
            options: [
              'How much is that sneakers?',
              'How much are those sneakers?',
              'How much are this sneakers?',
            ],
            correctIndex: 1,
            explanation: { vi: 'Sneakers là số nhiều, ở xa nên dùng "are those sneakers".', en: 'Plural + far = "are those sneakers".' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'shopping-bargain-qa',
      title: { vi: 'Hỏi Size, Thử đồ & Mặc cả lịch sự (6 giây)', en: 'Sizes & Polite Bargaining (6s Pauses)' },
      subtitle: { vi: "What size? Do you have a bigger one? Can you give me a small discount?", en: 'Asking sizes, alternatives & polite discounts' },
      goal: {
        vi: 'Hỏi đổi size lớn/nhỏ hơn và khéo léo hỏi giảm giá ở chợ hoặc cửa hàng nhỏ.',
        en: 'Ask for another size and negotiate a friendly discount politely.',
      },
      intro: {
        vi: 'Đi chợ đêm hay mua quà lưu niệm khi du lịch nước ngoài, bạn hoàn toàn có thể hỏi giảm giá nhẹ nhàng bằng câu "Could you give me a small discount?" hoặc "How about 40 dollars?" — luôn cười tươi nhé!',
        en: 'At markets or boutique shops, polite bargaining is easy: "Could you give me a small discount?" with a warm smile!',
      },
      vocab: [
        { en: 'bigger / smaller size', ipa: '/ˈbɪɡ.ɚ/ · /ˈsmɑːl.ɚ/', vi: 'cỡ lớn hơn / nhỏ hơn', example: 'Do you have a bigger size?' },
        { en: 'too tight / too loose', ipa: '/tuː taɪt/ · /tuː luːs/', vi: 'hơi chật / hơi rộng', example: 'This shirt is a bit too tight.' },
        { en: 'best price', ipa: '/best praɪs/', vi: 'giá tốt nhất', example: 'What is your best price?' },
      ],
      patterns: [
        {
          en: 'If I buy two, can you give me a small discount?',
          vi: 'Nếu mình mua 2 cái, bạn giảm giá chút cho mình được không?',
          note: { vi: 'Cách mặc cả siêu lịch sự và tỉ lệ thành công cực cao!', en: 'Friendly, win-win bargaining phrase!' },
        },
      ],
      pronunciation: [
        {
          sound: 'tight /taɪt/ vs loose /luːs/',
          tip: {
            vi: 'Đọc loose kết thúc bằng âm /s/ (lu-s), không đọc thành /z/ (lose = làm mất).',
            en: 'Loose ends in /s/ (/luːs/), distinct from lose (/luːz/).',
          },
          example: 'too tight · too loose · best price',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'How do those jeans fit?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'What color would you like to try?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'That bag is fifty dollars. Would you like to take it?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'If you buy two shirts, I can give you ten percent off!', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây như đang đứng trong cửa hàng thật.', en: 'Speak into every 6s pause like a real store visit.' },
        { vi: 'Thu âm câu báo đồ hơi chật, xin size lớn hơn và hỏi giảm giá nếu mua 2 món.', en: 'Record saying an item is tight, asking for a bigger size, and asking for a discount.' },
      ],
      voicePromptEn: "It's a bit too tight. Do you have a bigger size? If I buy two, can you give me a small discount?",
      voicePromptVi: 'Cái này hơi chật một chút. Có cỡ lớn hơn không? Nếu mình mua 2 cái thì giảm giá chút được không?',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài kể 1 phút về một món đồ bạn mới mua gần đây!',
        en: 'Day 5: 1-minute story about something you bought recently!',
      },
    },
    {
      dayNumber: 5,
      slug: 'shopping-story-1-min',
      title: { vi: 'Kể chuyện đi mua sắm gần đây (1 phút)', en: 'My Recent Shopping Story (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Đi đâu → Mua gì → Giá bao nhiêu → Cảm nhận', en: '2-speed model: Store → Item → Price → Why you love it' },
      goal: {
        vi: 'Kể liền mạch trong 1 phút về một lần đi mua sắm gần đây kết hợp cả giá tiền và thì quá khứ.',
        en: 'Tell a 1-minute story about a recent purchase smoothly without reading.',
      },
      intro: {
        vi: 'Hôm nay mình ôn kết hợp thì quá khứ (bought, went, paid) cùng từ vựng mua sắm Tuần 17 để kể 1 câu chuyện 1 phút cực tự nhiên về món đồ mới mua của bạn nhé!',
        en: 'Combine past verbs (went, tried on, bought) with Week 17 price phrases for a natural 1-minute story!',
      },
      vocab: [
        { en: 'shopping mall', ipa: '/ˈʃɑː.pɪŋ mɑːl/', vi: 'trung tâm thương mại', example: 'I went to the shopping mall last Sunday.' },
        { en: 'comfortable', ipa: '/ˈkʌmf.tɚ.bəl/', vi: 'thoải mái, êm ái', example: 'These sneakers are super comfortable.' },
      ],
      patterns: [
        {
          en: 'Last weekend, I bought [item] at [store]. It was on sale for [price]!',
          vi: 'Cuối tuần trước mình mua [món đồ] ở [tiệm]. Nó đang giảm giá còn [giá]!',
          note: { vi: 'Một câu chuyện ngắn ai cũng dễ bắt chuyện theo!', en: 'Easy, relatable conversation starter!' },
        },
      ],
      pronunciation: [
        {
          sound: 'comfortable /ˈkʌmf.tɚ.bəl/',
          tip: {
            vi: 'Chú ý! Người Mỹ đọc gọn 3 nhịp là KÂMF-tơ-bồ, không đọc thành 4 âm "com-fo-tây-bồ" nhé!',
            en: 'Say it in 3 smooth beats: KUMF-ter-bul!',
          },
          example: 'comfortable · shopping mall · bargain',
        },
      ],
      audioLines: [
        'Last Saturday, I went to a shopping mall near my home because I needed new running shoes.',
        'At the sports store, I tried on two pairs of sneakers—a black pair and a white pair.',
        'The first pair was a bit too tight, so I asked for a bigger size.',
        'The white sneakers fit perfectly and felt super comfortable.',
        'Normally they cost one hundred forty dollars, but they were twenty percent off!',
        'I paid one hundred twelve dollars by card, and I am really happy with them.',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x), để ý cách đọc gọn "comfortable".', en: 'Shadow at 0.85x and 1.0x, nailing "comfortable".' },
        { vi: 'Thu âm bài nói 1 phút kể về món đồ gần nhất bạn mua (quần áo, giày, sách hay đồ công nghệ).', en: 'Record a 1-minute story about something you bought recently!' },
      ],
      voicePromptEn: 'Last weekend, I bought a new pair of white sneakers at the mall. Normally they cost one hundred dollars, but they were on sale for eighty dollars. They are super comfortable!',
      voicePromptVi: 'Cuối tuần trước mình mua đôi giày thể thao trắng ở trung tâm thương mại. Bình thường 100 đô nhưng giảm còn 80 đô. Mang cực êm!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh hỏi giá & mặc cả gọn gàng!',
        en: 'Day 6: Prices & Bargaining Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'prices-bargaining-drill',
      title: { vi: 'Luyện phản xạ nhanh: Giá cả & Mặc cả', en: 'Speed Drill: Prices & Simple Bargaining' },
      subtitle: { vi: 'Phản xạ nhanh 5 tình huống this/these/those, đổi size và hỏi giảm giá', en: '5 rapid prompts on prices, sizes & polite discounts' },
      goal: {
        vi: 'Phản xạ trơn tru khi nghe báo giá lớn, chọn số ít/số nhiều chuẩn và chốt mua trong 4 giây.',
        en: 'React smoothly to prices, sizes, and deals within 4 seconds.',
      },
      intro: {
        vi: 'Hôm nay mình thử độ nhanh nhạy với giá tiền, đổi cỡ và mặc cả nhé! Chạy Speed Drill 2 vòng để mọi câu mua sắm bật ra thật tự nhiên.',
        en: 'Sharpen your shopping reflexes with 2 fast rounds of prices, sizes, and discounts!',
      },
      vocab: [
        { en: 'deal', ipa: '/diːl/', vi: 'chốt luôn / thỏa thuận thành công', example: 'Forty-five dollars? Deal!' },
      ],
      patterns: [
        {
          en: 'How about [price]? — Deal!',
          vi: '[Giá này] thì sao? — Chốt luôn!',
          note: { vi: 'Ngắn gọn, vui vẻ và cực chuẩn khi mua đồ ở chợ hoặc cửa hàng nhỏ.', en: 'Short, friendly, and effective at markets.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn mạnh con số & this/these',
          tip: {
            vi: 'Đọc rõ THESE (kéo dài /iːz/) cho đồ số nhiều và rõ trọng âm ở con số.',
            en: 'Keep THESE long (/ðiːz/) and pronounce price numbers clearly.',
          },
          example: 'How much are THESE shoes?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'These sneakers are one hundred twenty dollars.', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'How does that jacket fit?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'This backpack is seventy dollars. What do you think?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'Okay, for you, sixty dollars—best price!', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Chủ shop', text: 'Would you like a bag and a receipt?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Complete 2 rounds of the Speed Drill below.' },
        { vi: 'Thu âm lại 3 câu phản hồi tự tin nhất của bạn.', en: 'Record your 3 most confident shopping responses.' },
      ],
      voicePromptEn: "They're a bit tight—do you have a bigger size? Can you give me a small discount? Sixty dollars? Deal, I'll take it!",
      voicePromptVi: 'Hơi chật một chút—có cỡ lớn hơn không? Giảm giá chút được không bạn? 60 đô à? Chốt luôn, mình lấy!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai mua sắm & mặc cả nhẹ ở shop quần áo cùng Emma!',
        en: 'Day 7: Boutique Clothing Store Role-Play with Emma!',
      },
      speedDrill: [
        {
          id: 'w17-sd-1',
          promptEn: 'How does that blue jacket fit?',
          promptVi: 'Chiếc áo khoác xanh đó mặc vừa không bạn?',
          sampleAnswerEn: "It's a bit too tight. Do you have a bigger size?",
          sampleAnswerVi: 'Hơi chật một chút. Bên bạn có cỡ lớn hơn không?',
          targetSeconds: 4,
        },
        {
          id: 'w17-sd-2',
          promptEn: 'These white sneakers are one hundred fifty dollars.',
          promptVi: 'Đôi giày thể thao trắng này 150 đô ạ.',
          sampleAnswerEn: "Hmm, that's a bit expensive. Are they on sale?",
          sampleAnswerVi: 'Hơi đắt một chút. Đôi này có đang giảm giá không ạ?',
          targetSeconds: 4,
        },
        {
          id: 'w17-sd-3',
          promptEn: 'This leather bag is ninety dollars.',
          promptVi: 'Túi da này 90 đô nhé.',
          sampleAnswerEn: 'If I buy two, can you give me a small discount?',
          sampleAnswerVi: 'Nếu mình mua 2 cái, bạn giảm giá chút được không?',
          targetSeconds: 4,
        },
        {
          id: 'w17-sd-4',
          promptEn: 'Okay, I can do seventy-five dollars for you!',
          promptVi: 'Ok, mình để giá 75 đô cho bạn nhé!',
          sampleAnswerEn: "Deal! I'll take it. Can I pay by card?",
          sampleAnswerVi: 'Chốt luôn! Mình lấy nhé. Trả thẻ được không?',
          targetSeconds: 4,
        },
        {
          id: 'w17-sd-5',
          promptEn: 'Would you like a receipt with that?',
          promptVi: 'Bạn có lấy hóa đơn không ạ?',
          sampleAnswerEn: 'Yes, please. Thank you so much!',
          sampleAnswerVi: 'Có ạ. Cảm ơn bạn nhiều!',
          targetSeconds: 3,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'clothing-store-roleplay',
      title: { vi: 'Đóng vai: Mua sắm & Hỏi giảm giá tại shop', en: 'Role-Play: Boutique Shopping & Bargaining' },
      subtitle: { vi: 'Hỏi giá nhiều món, đổi cỡ áo và thương lượng giá tốt cùng Emma', en: 'Ask prices, swap sizes & negotiate warmly with Emma' },
      goal: {
        vi: 'Hoàn thành mượt mà cuộc mua sắm ở shop quần áo dùng chuẩn this/that/these/those và số tiền lớn.',
        en: 'Shop confidently using this/that/these/those, size checks, and friendly negotiation.',
      },
      intro: {
        vi: 'Bạn ghé shop thời trang cuối tuần tìm mua áo khoác và một đôi giày mới. Nhập vai trò chuyện cùng chủ shop Emma, thử đồ, hỏi giảm giá nhẹ và chấm điểm Tuần 17 nhé!',
        en: 'Browse a weekend boutique with shop owner Emma for a jacket and sneakers—negotiate politely and score Week 17!',
      },
      vocab: [
        { en: 'cash discount', ipa: '/kæʃ ˈdɪs.kaʊnt/', vi: 'giảm giá khi trả tiền mặt', example: 'Do you offer a discount for cash?' },
      ],
      patterns: [
        {
          en: "That's a great deal! I'll take both.",
          vi: 'Giá hời quá! Mình lấy cả hai món luôn.',
          note: { vi: 'Câu chốt đơn cực tự nhiên khi mua 2 món.', en: 'Super natural when buying two items together.' },
        },
      ],
      pronunciation: [
        {
          sound: 'both /boʊθ/',
          tip: {
            vi: 'Kết thúc bằng âm /θ/ đặt lưỡi nhẹ giữa hai răng: bâu-th.',
            en: 'Finish "both" cleanly with /θ/.',
          },
          example: "I'll take both! · What a great deal!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Emma', text: 'Hi! Welcome! Let me know if you see anything you like.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Thanks! How much is that jacket on the shelf, and how much are these sneakers?' },
        { speaker: 'A', speakerLabel: 'Emma', text: 'The jacket is one hundred twenty dollars, and those sneakers are ninety.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'If I buy both together, can you give me a small discount?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play mua sắm cùng Emma.', en: 'Complete the Interactive Role-Play with Emma.' },
        { vi: 'Tự chấm điểm Tuần 17 để mở sang Tuần 18: Nhà cửa & Vị trí đồ vật!', en: 'Complete the Week 17 rubric!' },
      ],
      voicePromptEn: "How much is that jacket, and how much are these sneakers? If I buy both, can you give me a small discount? Great deal, I'll take them!",
      voicePromptVi: 'Áo khoác kia bao nhiêu và đôi giày này bao nhiêu? Nếu mua cả hai thì giảm giá chút được không? Giá tốt quá, mình lấy nhé!',
      nextDayTeaser: {
        vi: 'Tuần 18: Nhà cửa & Nơi chốn (there is/are & giới từ vị trí in, on, under, next to, between)!',
        en: 'Week 18: Home & Places (there is/are & prepositions of place)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn vào một shop thời trang nhỏ, hỏi giá áo khoác (ở xa) và đôi giày (ở gần), đổi size rồi hỏi giảm giá nhẹ với Emma.',
          en: 'At a local boutique, you ask about a jacket and sneakers, swap sizes, and negotiate a small bundle deal with Emma.',
        },
        partnerName: 'Emma',
        lines: [
          {
            speaker: 'partner',
            en: 'Hello! Welcome to my boutique! Are you looking for anything special today?',
            vi: 'Xin chào! Chào mừng đến shop mình! Hôm nay bạn đang tìm món gì đặc biệt không?',
          },
          {
            speaker: 'learner',
            en: 'Hi! How much is that brown jacket over there, and how much are these white sneakers?',
            vi: 'Chào bạn! Chiếc áo khoác nâu đằng kia bao nhiêu, còn đôi giày trắng này bao nhiêu ạ?',
            hint: { vi: 'Dùng "is that..." (số ít xa) và "are these..." (số nhiều gần)', en: 'Use "is that..." and "are these..."' },
          },
          {
            speaker: 'partner',
            en: 'The jacket is one hundred twenty dollars, and these sneakers are ninety dollars.',
            vi: 'Áo khoác 120 đô, còn đôi giày này 90 đô ạ.',
          },
          {
            speaker: 'learner',
            en: 'Can I try on the jacket? Hmm, it is a bit too tight—do you have a bigger size?',
            vi: 'Mình mặc thử áo khoác nhé? Hơi chật một chút—bạn có cỡ lớn hơn không?',
            hint: { vi: 'Thử đồ + báo hơi chật + xin cỡ lớn hơn', en: 'Try it on + ask for a bigger size' },
          },
          {
            speaker: 'partner',
            en: 'Yes, here is a size large! How does it feel now?',
            vi: 'Có ạ, cỡ L đây! Giờ bạn thấy sao?',
          },
          {
            speaker: 'learner',
            en: 'It fits perfectly! If I buy both the jacket and the sneakers, can you give me a small discount?',
            vi: 'Vừa in luôn! Nếu mình mua cả áo khoác và giày, bạn giảm giá chút được không?',
            hint: { vi: 'Khen vừa vặn + hỏi giảm giá khi mua 2 món', en: 'Say it fits + ask for a small discount' },
          },
          {
            speaker: 'partner',
            en: 'Sure! Instead of two hundred ten, I can do one hundred eighty-five dollars for both.',
            vi: 'Được chứ! Thay vì 210 đô, mình để 185 đô cho cả hai món nhé.',
          },
          {
            speaker: 'learner',
            en: "That's a great deal! I'll take both. Can I pay by card?",
            vi: 'Giá hời quá! Mình lấy cả hai luôn. Mình trả thẻ được không?',
            hint: { vi: 'Chốt mua cả hai + hỏi thanh toán', en: 'Accept the deal + ask to pay' },
          },
        ],
      },
    },
  ],
});

const WEEK_18 = buildWeekLessons({
  weekNumber: 18,
  level: 'Level A1 Daily',
  weekTitleVi: 'Nhà cửa & Nơi chốn (There is / There are)',
  weekTitleEn: 'Home & Places (There is / There are)',
  days: [
    {
      dayNumber: 1,
      slug: 'rooms-and-furniture',
      title: { vi: 'Các phòng & Nội thất trong nhà', en: 'Rooms & Furniture Around the Home' },
      subtitle: { vi: 'Living room, bedroom, kitchen, sofa, table, shelf & nghe nhận diện', en: 'Home vocabulary & blind listening recognition' },
      goal: {
        vi: 'Nghe nhận diện và nói đúng tên các phòng và đồ nội thất quen thuộc nhất trong nhà.',
        en: 'Recognize and speak common room and furniture words effortlessly.',
      },
      intro: {
        vi: 'Chào bạn sang Tuần 18 — tuần cuối trước Checkpoint 1! Hôm nay mình làm quen không gian sống: phòng khách, phòng ngủ, bếp, ban công và những món đồ quanh nhà để cuối tuần bạn tả căn phòng của mình thật sống động trong 1 phút!',
        en: 'Welcome to Week 18! Master rooms and furniture today so by Day 7 you can give a vivid 1-minute home tour!',
      },
      vocab: [
        { en: 'living room', ipa: '/ˈlɪv.ɪŋ ruːm/', vi: 'phòng khách', example: 'There is a sofa in the living room.' },
        { en: 'bedroom / kitchen', ipa: '/ˈbed.ruːm/ · /ˈkɪtʃ.ən/', vi: 'phòng ngủ / nhà bếp', example: 'My apartment has one bedroom and a kitchen.' },
        { en: 'balcony', ipa: '/ˈbæl.kə.ni/', vi: 'ban công', example: 'I drink coffee on the balcony.' },
        { en: 'sofa / armchair', ipa: '/ˈsoʊ.fə/ · /ˈɑːrm.tʃer/', vi: 'ghế sofa / ghế bành', example: 'The sofa is very soft.' },
        { en: 'bookshelf / desk', ipa: '/ˈbʊk.ʃelf/ · /desk/', vi: 'kệ sách / bàn làm việc', example: 'My books are on the bookshelf.' },
        { en: 'lamp / plant', ipa: '/læmp/ · /plænt/', vi: 'đèn bàn / cây xanh', example: 'There is a small lamp on the desk.' },
      ],
      patterns: [
        {
          en: 'My apartment has [a living room, a kitchen, and a small balcony].',
          vi: 'Căn hộ của mình có [một phòng khách, bếp và ban công nhỏ].',
          note: { vi: 'Câu mở đầu cực tự nhiên khi giới thiệu chỗ ở của bạn.', en: 'Great opening sentence for describing where you live.' },
        },
      ],
      pronunciation: [
        {
          sound: 'balcony /ˈbæl.kə.ni/ · kitchen /ˈkɪtʃ.ən/',
          tip: {
            vi: 'Đọc rõ âm đầu BAL trong balcony và âm /tʃ/ ở giữa kitchen (KÍT-chần, không đọc "kít-tần").',
            en: 'Stress BAL in balcony; crisp /tʃ/ in KITCH-en.',
          },
          example: 'balcony · kitchen · bookshelf',
        },
      ],
      audioLines: [
        'I live in a bright apartment on the fifth floor.',
        'It has a living room, one bedroom, a kitchen, and a small balcony.',
        'In the living room, there is a gray sofa and a wooden coffee table.',
        'In my bedroom, there is a big bed and a desk near the window.',
        'There is a white lamp on my desk for studying at night.',
        'On the balcony, I keep five green plants.',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm bài kiểm tra chi tiết căn hộ bên dưới.', en: 'Listen blindly and answer the apartment questions below.' },
        { vi: 'Nhìn quanh căn phòng của bạn và gọi tên to 5 món đồ bằng tiếng Anh.', en: 'Look around your room and name 5 items aloud in English.' },
      ],
      voicePromptEn: 'I live in a small apartment. In my room, there is a bed, a desk near the window, a white lamp, and a bookshelf.',
      voicePromptVi: 'Mình sống trong một căn hộ nhỏ. Trong phòng có một cái giường, bàn làm việc gần cửa sổ, đèn bàn trắng và kệ sách.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe bài tả căn phòng làm việc & chép chính tả 5 câu!',
        en: 'Day 2: Cozy Room Description listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe mô tả căn hộ trên và chọn chi tiết đúng:', en: 'Match the apartment details you heard:' },
        items: [
          {
            id: 'w18d1-q1',
            question: { vi: 'Chiếc đèn trắng (white lamp) đặt ở đâu?', en: 'Where is the white lamp?' },
            options: ['Trên ban công', 'Trên bàn làm việc (on the desk)', 'Trong nhà bếp'],
            correctIndex: 1,
            explanation: { vi: 'Câu 5 nói: "There is a white lamp on my desk."', en: 'On the desk.' },
          },
          {
            id: 'w18d1-q2',
            question: { vi: 'Trên ban công có gì?', en: 'What is on the balcony?' },
            options: ['Một chiếc sofa', 'Năm chậu cây xanh', 'Kệ sách lớn'],
            correctIndex: 1,
            explanation: { vi: 'Câu 6 nói: "On the balcony, I keep five green plants."', en: 'Five green plants.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'room-description-listening',
      title: { vi: 'Nghe tả căn phòng ấm cúng & Chép chính tả', en: 'Cozy Room Tour (Listening & Dictation)' },
      subtitle: { vi: 'Nghe vẽ lại sơ đồ phòng trong đầu & chép đúng 5 câu vị trí', en: 'Picture the room from audio + 5-line dictation' },
      goal: {
        vi: 'Nghe hiểu vị trí từng đồ vật trong phòng, chép chính tả chuẩn và tả lại bằng lời của bạn.',
        en: 'Visualize room layouts from listening, complete dictation, and retell.',
      },
      intro: {
        vi: 'Khi nghe hôm nay, bạn hãy nhắm mắt lại và tưởng tượng từng món đồ đặt chỗ nào trong căn phòng của Minh nhé! Luyện hình dung bằng tai giúp bạn nhớ giới từ vị trí siêu nhanh.',
        en: 'Close your eyes as you listen and picture where every object sits in Minh’s studio!',
      },
      vocab: [
        { en: 'cozy', ipa: '/ˈkoʊ.zi/', vi: 'ấm cúng, dễ chịu', example: 'His studio is small but very cozy.' },
        { en: 'rug / carpet', ipa: '/rʌɡ/ · /ˈkɑːr.pɪt/', vi: 'thảm trải sàn', example: 'There is a soft rug under the table.' },
        { en: 'picture / painting', ipa: '/ˈpɪk.tʃɚ/ · /ˈpeɪn.t̬ɪŋ/', vi: 'bức tranh / bức ảnh', example: 'There is a painting on the wall.' },
        { en: 'quiet', ipa: '/ˈkwaɪ.ət/', vi: 'yên tĩnh', example: 'The neighborhood is very quiet.' },
      ],
      patterns: [
        {
          en: 'My room is small, but it is very [bright and cozy].',
          vi: 'Phòng mình nhỏ thôi, nhưng rất [sáng sủa và ấm cúng].',
          note: { vi: 'Tính từ "cozy" dùng tả nhà cửa và quán cà phê cực kỳ tự nhiên!', en: '"Cozy" is a favorite word for homes and cafés!' },
        },
      ],
      pronunciation: [
        {
          sound: 'quiet /ˈkwaɪ.ət/',
          tip: {
            vi: 'Đọc 2 nhịp rõ "QUAI-ợt" (khác với quite = 1 nhịp /kwaɪt/).',
            en: 'Two clear beats: KWY-ut (distinct from 1-beat "quite").',
          },
          example: 'cozy · quiet · bright',
        },
      ],
      audioLines: [
        'Minh lives in a small but cozy studio near a quiet park.',
        'When you walk in, there is a comfortable sofa next to the door.',
        'In front of the sofa, there is a low table with a soft rug under it.',
        'His study desk is between the bed and the big window.',
        'On the wall above his desk, there are two colorful paintings.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và trả lời câu hỏi vị trí đồ vật bên dưới.', en: 'Listen twice blindly and answer the placement check below.' },
        { vi: 'Chép chính tả 5 câu trên rồi mở script tự kiểm tra giới từ.', en: 'Dictate lines 1–5 and check every preposition.' },
      ],
      voicePromptEn: 'Minh lives in a cozy studio. There is a sofa next to the door, a rug under the table, and his desk is between the bed and the window.',
      voicePromptVi: 'Minh ở căn hộ studio ấm cúng. Có ghế sofa cạnh cửa, tấm thảm dưới bàn, còn bàn học nằm giữa giường và cửa sổ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Làm chủ There is / There are & bộ 6 giới từ vị trí cực chuẩn!',
        en: 'Day 3: Mastering There is/are & 6 Prepositions of Place!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra vị trí đồ vật trong căn phòng của Minh:', en: 'Check where items are in Minh’s studio:' },
        items: [
          {
            id: 'w18d2-q1',
            question: { vi: 'Bàn học (study desk) của Minh đặt ở đâu?', en: 'Where is Minh’s study desk?' },
            options: ['Ngay cạnh cửa ra vào', 'Giữa giường và cửa sổ lớn', 'Đối diện nhà bếp'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "His study desk is between the bed and the big window."', en: 'Between the bed and the big window.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'there-is-are-prepositions',
      title: { vi: 'There is / There are & 6 Giới từ vị trí', en: 'There is/are & 6 Prepositions of Place' },
      subtitle: { vi: 'In, on, under, next to, between, in front of + số ít/số nhiều', en: 'Pinpointing objects with there is/are & 6 prepositions' },
      goal: {
        vi: 'Không bao giờ nói nhầm "In my room have..." nữa — bật ngay "There is (1) / There are (2+)" kèm đúng giới từ!',
        en: 'Always use "There is / There are" (never "Have...") paired with all 6 prepositions.',
      },
      intro: {
        vi: 'Lỗi người Việt hay gặp nhất là dịch từng chữ "Trong phòng tôi có..." thành "In my room have..." — sai nhé! Trong tiếng Anh, cứ tả "Ở đâu có cái gì" thì luôn dùng THERE IS (1 cái) hoặc THERE ARE (2 cái trở lên)!',
        en: 'Never translate "has/have" for "there is"! One item → "There is a…"; two or more → "There are…".',
      },
      vocab: [
        { en: 'in / on / under', ipa: '/ɪn/ · /ɑːn/ · /ˈʌn.dɚ/', vi: 'ở trong / ở trên / ở dưới', example: 'The keys are on the table; my shoes are under the bed.' },
        { en: 'next to', ipa: '/nekst tuː/', vi: 'bên cạnh', example: 'The lamp is next to the laptop.' },
        { en: 'between [A] and [B]', ipa: '/bɪˈtwiːn/', vi: 'ở giữa A và B', example: 'The desk is between the bed and the window.' },
        { en: 'in front of / behind', ipa: '/ɪn frʌnt əv/ · /bɪˈhaɪnd/', vi: 'ở phía trước / ở phía sau', example: 'There is a small park in front of my house.' },
      ],
      patterns: [
        {
          en: 'There is a [singular] [preposition]… · There are [plural] [preposition]…',
          vi: 'Có một [vật] ở [vị trí]… · Có nhiều [vật] ở [vị trí]…',
          note: { vi: 'Phủ định: "There isn\'t a TV" / "There aren\'t any chairs."', en: 'Negatives: "There isn\'t a…" / "There aren\'t any…"' },
        },
      ],
      pronunciation: [
        {
          sound: "There's /ðerz/ & There are /ðer ɑːr/",
          tip: {
            vi: 'Đọc nối mượt "There is" → "There\'s" (/ðerz/) rất tự nhiên trong văn nói.',
            en: 'Contract "There is" to "There\'s" (/ðerz/) in natural speech.',
          },
          example: "There's a lamp on the desk. · There are two chairs.",
        },
      ],
      audioLines: [
        "There's a big window next to my bed.",
        'There are two chairs in front of the table.',
        'My laptop is on the desk, between the notebook and the coffee cup.',
        'There is a pair of slippers under the bed.',
        "There isn't a TV in my bedroom, because I prefer reading.",
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu kiểm tra There is / There are bên dưới.', en: 'Listen and complete the there is/are quiz below.' },
        { vi: 'Thu âm tả 4 đồ vật đang có trước mắt bạn ngay lúc này bằng There is / There are!', en: 'Record 4 sentences describing real objects around you right now!' },
      ],
      voicePromptEn: "There is a desk next to the window. On my desk, there's a laptop between my notebook and a lamp. There are two chairs in the room.",
      voicePromptVi: 'Có một cái bàn cạnh cửa sổ. Trên bàn có laptop nằm giữa quyển sổ và đèn bàn. Trong phòng có 2 cái ghế.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp nhịp 6 giây "Is there…? Are there…? Where is…?"!',
        en: 'Day 4: 6-second Q&A with "Is there…? Are there…? Where is…?"!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu tả phòng hoàn toàn chuẩn ngữ pháp:', en: 'Pick the grammatically accurate room description:' },
        items: [
          {
            id: 'w18d3-q1',
            question: { vi: 'Muốn nói "Có một cái bàn và hai cái ghế trong phòng mình":', en: 'How do you say "There is a table and two chairs in my room"?' },
            options: [
              'In my room have a table and two chairs.',
              'There is a table and two chairs in my room.',
              'There are a table and two chair in my room.',
            ],
            correctIndex: 1,
            explanation: { vi: 'Dùng "There is a table..." (theo danh từ đầu tiên số ít) + "two chairs" số nhiều.', en: '"There is a table and two chairs in my room."' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'is-there-are-there-qa',
      title: { vi: 'Hỏi–Đáp "Is there…? / Are there…?" (6 giây)', en: 'Asking "Is there…? / Are there…?" (6s Pauses)' },
      subtitle: { vi: 'Hỏi tiện ích khi thuê nhà hoặc tìm đồ trong phòng', en: 'Checking apartment amenities & finding things around the house' },
      goal: {
        vi: 'Hỏi và trả lời mượt về tiện ích quanh khu nhà (siêu thị, quán cà phê, chỗ gửi xe) và vị trí đồ vật.',
        en: 'Ask and answer smoothly about home amenities and neighborhood spots.',
      },
      intro: {
        vi: 'Khi đi thuê nhà, đặt phòng khách sạn hay hỏi thăm khu phố nhà bạn bè, cặp câu "Is there a… near here?" và "Are there any…?" xuất hiện liên tục! Luyện trả lời nhanh trong khoảng nghỉ 6 giây hôm nay nhé.',
        en: 'Renting an apartment or booking a room? "Is there a…?" and "Are there any…?" are essential!',
      },
      vocab: [
        { en: 'neighborhood', ipa: '/ˈneɪ.bɚ.hʊd/', vi: 'khu phố / khu dân cư', example: 'My neighborhood is very safe.' },
        { en: 'parking', ipa: '/ˈpɑːr.kɪŋ/', vi: 'chỗ đỗ xe / gửi xe', example: 'Is there free parking downstairs?' },
        { en: 'convenience store', ipa: '/kənˈviːn.jəns stɔːr/', vi: 'cửa hàng tiện lợi', example: 'There is a convenience store next door.' },
      ],
      patterns: [
        {
          en: 'Is there a [park] near your house? — Yes, there is! / No, there isn’t.',
          vi: 'Gần nhà bạn có [công viên] không? — Có chứ! / Không có đâu.',
          note: { vi: 'Số nhiều: "Are there any cafés nearby? — Yes, there are!"', en: 'Plural: "Are there any cafés nearby? — Yes, there are!"' },
        },
      ],
      pronunciation: [
        {
          sound: 'neighborhood /ˈneɪ.bɚ.hʊd/',
          tip: {
            vi: 'Đọc là NÂY-bơ-hút (chữ gh câm hoàn toàn).',
            en: 'Silent "gh": NAY-ber-hood.',
          },
          example: 'neighborhood · convenience store',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Câu hỏi 1', text: 'Do you live in a house or an apartment?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 2', text: 'Is there a balcony or a window in your bedroom?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 3', text: 'Are there any nice cafés near your home?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 4', text: 'Is there a park or a convenience store in your neighborhood?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Câu hỏi 5', text: 'Where do you usually put your phone or keys at home?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây dùng chuẩn "Yes, there is / Yes, there are".', en: 'Speak into every 6s pause with "Yes, there is / Yes, there are".' },
        { vi: 'Thu âm 4 câu kể về khu phố xung quanh nơi bạn ở.', en: 'Record 4 sentences about your real neighborhood.' },
      ],
      voicePromptEn: 'I live in an apartment. Yes, there is a small balcony. There are many cafés and a convenience store near my home.',
      voicePromptVi: 'Mình sống ở căn hộ. Có ban công nhỏ. Gần nhà mình có nhiều quán cà phê và một cửa hàng tiện lợi.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài mẫu 1 phút tả trọn căn nhà hoặc căn phòng yêu thích của bạn!',
        en: 'Day 5: 1-minute Home & Room Tour talk!',
      },
    },
    {
      dayNumber: 5,
      slug: 'home-tour-1-min',
      title: { vi: 'Tả căn phòng / ngôi nhà của mình (1 phút)', en: 'My Home & Room Tour (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Loại nhà → Các phòng → Góc yêu thích → Khu phố quanh nhà', en: '2-speed model: Home type → Rooms → Favorite corner → Neighborhood' },
      goal: {
        vi: 'Thực hiện bài "home tour" 1 phút tả căn phòng hoặc nhà bạn thật mạch lạc không cần đọc chữ.',
        en: 'Give a smooth 1-minute home tour without reading notes.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang dẫn một người bạn nước ngoài tham quan góc sống của mình! Đi theo đúng 4 bước: Nhà/căn hộ → Đồ đạc chính (there is/are) → Góc bạn thích nhất → Khu phố xung quanh.',
        en: 'Give a virtual home tour in 4 simple beats: Home type → Furniture (there is/are) → Favorite spot → Neighborhood.',
      },
      vocab: [
        { en: 'favorite corner', ipa: '/ˈfeɪ.vər.ɪt ˈkɔːr.nɚ/', vi: 'góc yêu thích nhất', example: 'My favorite corner is next to the window.' },
        { en: 'plenty of light', ipa: '/ˈplen.t̬i əv laɪt/', vi: 'nhiều ánh sáng tự nhiên', example: 'My room gets plenty of light.' },
      ],
      patterns: [
        {
          en: 'My favorite spot in my home is [place], because [reason].',
          vi: 'Góc mình thích nhất trong nhà là [chỗ này], vì [lý do].',
          note: { vi: 'Thêm lý do ngắn với "because" giúp bài nói có cảm xúc và rất tự nhiên!', en: 'Adding "because..." adds warmth and depth!' },
        },
      ],
      pronunciation: [
        {
          sound: 'plenty of → /ˈplen.t̬i əv/',
          tip: {
            vi: 'Giọng Mỹ đọc lướt chữ t thành "plen-ni-ơv".',
            en: 'US casual pronunciation softens the t: PLEN-ee-uv.',
          },
          example: 'plenty of light · favorite corner',
        },
      ],
      audioLines: [
        'I live in a cozy one-bedroom apartment in Ho Chi Minh City.',
        'It has a living room, a small kitchen, a bedroom, and a sunny balcony.',
        'In my bedroom, there is a big bed next to the window and a study desk with a white lamp.',
        'There are also two shelves full of my favorite books.',
        'My favorite corner is the balcony, because there are green plants and plenty of morning light.',
        'My neighborhood is quiet, and there is a convenience store and a nice café right downstairs!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài Home Tour 1 phút về chính căn phòng hoặc ngôi nhà hiện tại của bạn!', en: 'Record your own 1-minute Home Tour without reading!' },
      ],
      voicePromptEn: 'I live in a cozy apartment. In my room, there is a bed, a desk next to the window, and a bookshelf. My favorite spot is my desk because there is plenty of light.',
      voicePromptVi: 'Mình sống ở một căn hộ ấm cúng. Trong phòng có giường, bàn cạnh cửa sổ và kệ sách. Góc mình thích nhất là bàn học vì có nhiều ánh sáng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh There is/are & 6 giới từ vị trí!',
        en: 'Day 6: Prepositions & There is/are Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'prepositions-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Nhà cửa & Giới từ vị trí', en: 'Speed Drill: Home & Prepositions' },
      subtitle: { vi: 'Bật ngay There is/are & in/on/under/next to/between trong 4 giây', en: 'Rapid room & neighborhood answers in 4 seconds' },
      goal: {
        vi: 'Phản xạ đúng there is/are (không bao giờ trượt sang "have") và chọn đúng giới từ vị trí.',
        en: 'Use there is/are and all 6 prepositions automatically under time pressure.',
      },
      intro: {
        vi: 'Chạy 2 vòng Speed Q&A Drill hôm nay để khóa chặt phản xạ "There is / There are" trước khi bước vào tuần Checkpoint 1 nhé!',
        en: 'Lock in "There is / There are" with 2 brisk rounds before next week’s Checkpoint 1!',
      },
      vocab: [
        { en: 'downstairs / upstairs', ipa: '/ˌdaʊnˈsterz/ · /ˌʌpˈsterz/', vi: 'ở tầng dưới / ở tầng trên', example: 'The kitchen is downstairs.' },
      ],
      patterns: [
        {
          en: "It's right [on / next to / under] the [object].",
          vi: 'Nó ở ngay [trên / cạnh / dưới] cái [vật].',
          note: { vi: 'Cụm chỉ chỗ đồ vật siêu nhanh cho đời sống hằng ngày.', en: 'Fastest way to point out where something is.' },
        },
      ],
      pronunciation: [
        {
          sound: 'between /bɪˈtwiːn/',
          tip: {
            vi: 'Nhấn âm 2 kéo dài: bi-TUYÊN.',
            en: 'Stress the second syllable: bi-TWEEN.',
          },
          example: 'between the bed and the window',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What is in your bedroom?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Where is your desk or table?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Is there a TV in your bedroom?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'Are there any nice cafés near your home?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Hỏi nhanh', text: 'What is your favorite spot at home?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm 3 câu trả lời có đầy đủ There is, There are và between / next to.', en: 'Record 3 answers featuring There is, There are, and next to / between.' },
      ],
      voicePromptEn: "There is a bed and a desk next to the window. No, there isn't a TV, but there are lots of books on my shelf.",
      voicePromptVi: 'Có một cái giường và bàn làm việc cạnh cửa sổ. Không có TV nhưng có nhiều sách trên kệ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai giới thiệu căn hộ mới thuê cho bạn Alex nghe & chấm điểm Tuần 18!',
        en: 'Day 7: Describe Your Apartment Role-Play with Alex!',
      },
      speedDrill: [
        {
          id: 'w18-sd-1',
          promptEn: 'What furniture is in your bedroom?',
          promptVi: 'Trong phòng ngủ của bạn có đồ nội thất gì?',
          sampleAnswerEn: 'There is a bed, a study desk, and a small bookshelf.',
          sampleAnswerVi: 'Có một cái giường, bàn học và một kệ sách nhỏ.',
          targetSeconds: 4,
        },
        {
          id: 'w18-sd-2',
          promptEn: 'Where is your desk?',
          promptVi: 'Bàn làm việc của bạn đặt ở đâu?',
          sampleAnswerEn: 'It is between my bed and the window.',
          sampleAnswerVi: 'Nó nằm giữa giường và cửa sổ.',
          targetSeconds: 4,
        },
        {
          id: 'w18-sd-3',
          promptEn: 'Is there a TV in your bedroom?',
          promptVi: 'Trong phòng ngủ bạn có TV không?',
          sampleAnswerEn: "No, there isn't, because I like a quiet room.",
          sampleAnswerVi: 'Không có, vì mình thích phòng yên tĩnh.',
          targetSeconds: 4,
        },
        {
          id: 'w18-sd-4',
          promptEn: 'Are there any convenience stores near your home?',
          promptVi: 'Gần nhà bạn có cửa hàng tiện lợi nào không?',
          sampleAnswerEn: 'Yes, there are two right downstairs!',
          sampleAnswerVi: 'Có chứ, có 2 tiệm ngay dưới nhà luôn!',
          targetSeconds: 4,
        },
        {
          id: 'w18-sd-5',
          promptEn: 'What is your favorite corner at home?',
          promptVi: 'Góc yêu thích nhất ở nhà bạn là chỗ nào?',
          sampleAnswerEn: 'My balcony, because there are green plants and morning sunlight.',
          sampleAnswerVi: 'Ban công của mình, vì có cây xanh và nắng sáng.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'describe-your-room-roleplay',
      title: { vi: 'Đóng vai: Kể về căn hộ mới của bạn', en: 'Role-Play: Describing Your New Place' },
      subtitle: { vi: 'Tả nhà, góc yêu thích và khu phố quanh nhà cho bạn Alex nghe', en: 'Give Alex a vivid tour of your home & neighborhood' },
      goal: {
        vi: 'Tả sống động căn phòng hoặc ngôi nhà của bạn trong hội thoại và hoàn thành bài nói 1 phút Tuần 18.',
        en: 'Describe your home naturally in conversation and ace the Week 18 rubric.',
      },
      intro: {
        vi: 'Bạn vừa dọn vào một căn hộ rất ưng ý và bạn Alex tò mò hỏi thăm đủ thứ về căn phòng lẫn khu phố mới! Nhập vai kể cho Alex nghe rồi chấm điểm Tuần 18 để chuẩn bị cho Checkpoint 1 (Tuần 19) nhé!',
        en: 'You just moved into a cozy new place, and Alex wants to hear all about it! Ace the role-play before Checkpoint 1 next week!',
      },
      vocab: [
        { en: 'come over', ipa: '/kʌm ˈoʊ.vɚ/', vi: 'ghé qua nhà chơi', example: 'You should come over for coffee sometime!' },
      ],
      patterns: [
        {
          en: 'You should come over for coffee this weekend!',
          vi: 'Cuối tuần này bạn ghé nhà mình uống cà phê chơi nhé!',
          note: { vi: 'Lời mời sang nhà cực ấm áp và tự nhiên.', en: 'Warm, natural invitation to visit.' },
        },
      ],
      pronunciation: [
        {
          sound: 'come over → /kʌ-moʊ.vɚ/',
          tip: {
            vi: 'Nối âm /m/ sang over thành "căm-âu-vơ".',
            en: 'Link smoothly: cu-MOH-ver.',
          },
          example: 'Come over for coffee sometime!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Alex', text: 'Hey! I heard you moved into a new apartment. What is it like?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "It's small but very cozy! There is a living room, one bedroom, and a sunny balcony." },
        { speaker: 'A', speakerLabel: 'Alex', text: 'Sounds lovely! Is there a nice café near your place?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Yes, there is a great café right downstairs! You should come over this weekend.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng Alex.', en: 'Finish the Interactive Role-Play with Alex.' },
        { vi: 'Tự chấm điểm Tuần 18 — tuần sau là Checkpoint 1 tổng ôn 6 tuần A1 đầu tiên (Tuần 13–18)!', en: 'Complete the Week 18 rubric—Checkpoint 1 is up next!' },
      ],
      voicePromptEn: "My new apartment is small but cozy. In my bedroom, there is a big bed and a desk next to the window. There's a nice café right downstairs—come over sometime!",
      voicePromptVi: 'Căn hộ mới nhỏ nhưng rất ấm cúng. Phòng ngủ có giường lớn và bàn cạnh cửa sổ. Có quán cà phê ngon ngay dưới nhà—hôm nào ghé chơi nhé!',
      nextDayTeaser: {
        vi: 'Tuần 19: CHECKPOINT 1 — Ôn sâu Tuần 13–18 kèm bài kiểm tra Nghe – Nói – Ngữ pháp!',
        en: 'Week 19: CHECKPOINT 1 — Full Weeks 13–18 Review & Progress Test!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn vừa chuyển tới chỗ ở mới. Alex hỏi thăm về các phòng, đồ đạc và khu phố xung quanh.',
          en: 'You just moved into a new place. Alex asks about your rooms, favorite corner, and neighborhood.',
        },
        partnerName: 'Alex',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! Congrats on your new place! Do you live in a house or an apartment?',
            vi: 'Này! Chúc mừng chỗ ở mới nhé! Bạn ở nhà riêng hay căn hộ thế?',
          },
          {
            speaker: 'learner',
            en: 'Thanks, Alex! I live in a cozy one-bedroom apartment on the fifth floor.',
            vi: 'Cảm ơn Alex! Mình ở căn hộ 1 phòng ngủ ấm cúng trên tầng 5.',
            hint: { vi: 'Giới thiệu loại nhà và tầng', en: 'Mention house/apartment + cozy details' },
          },
          {
            speaker: 'partner',
            en: 'Nice! What is in your bedroom or living room?',
            vi: 'Tuyệt! Trong phòng ngủ hay phòng khách có những gì?',
          },
          {
            speaker: 'learner',
            en: 'In my bedroom, there is a bed, a study desk next to the window, and two bookshelves.',
            vi: 'Trong phòng ngủ có giường, bàn học cạnh cửa sổ và 2 kệ sách.',
            hint: { vi: 'Dùng There is / There are + giới từ vị trí', en: 'Use There is / There are + prepositions' },
          },
          {
            speaker: 'partner',
            en: 'Sounds super comfortable! Are there any good cafés or parks in your neighborhood?',
            vi: 'Nghe thích quá! Quanh khu nhà bạn có quán cà phê hay công viên nào đẹp không?',
          },
          {
            speaker: 'learner',
            en: 'Yes, there is a quiet park across the street and a nice café right downstairs!',
            vi: 'Có chứ, có một công viên yên tĩnh bên kia đường và quán cà phê xinh ngay dưới nhà!',
            hint: { vi: 'Trả lời Yes, there is/are + tả quanh nhà', en: 'Answer with There is/are + neighborhood spots' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! I would love to see it someday.',
            vi: 'Tuyệt vời! Hôm nào mình muốn ghé xem thử quá.',
          },
          {
            speaker: 'learner',
            en: 'You should come over for coffee this Saturday!',
            vi: 'Thứ Bảy này bạn ghé nhà mình uống cà phê chơi nhé!',
          },
        ],
      },
    },
  ],
});

export const WEEKS_16_TO_18: LessonDay[] = [...WEEK_16, ...WEEK_17, ...WEEK_18];
