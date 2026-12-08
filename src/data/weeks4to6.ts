import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_4 = buildWeekLessons({
  weekNumber: 4,
  level: 'Level A0',
  weekTitleVi: 'Nhu cầu, Mua sắm & Giá cả',
  weekTitleEn: 'Needs, Shopping & Prices',
  days: [
    {
      dayNumber: 1,
      slug: 'need-and-want',
      title: { vi: 'Nói điều mình cần và muốn', en: 'Saying What You Need & Want' },
      subtitle: { vi: 'Mẫu câu I need… & I want… ở nơi làm việc và mua sắm', en: 'Using I need… & I want… at work and shops' },
      goal: {
        vi: 'Phân biệt và nói mượt hai mẫu câu I need… (cần) và I want… (muốn) khi mua đồ hoặc ở văn phòng.',
        en: 'Use I need… and I want… naturally for everyday items and work supplies.',
      },
      intro: {
        vi: 'Chào bạn đến với Tuần 4! Trước khi bước vào cửa hàng hỏi giá, bạn chỉ cần thuộc hai động từ siêu quyền lực là need (cần) và want (muốn). Hôm nay mình sẽ tập ghép chúng với những đồ vật quen thuộc nhất nhé.',
        en: 'Welcome to Week 4! Before shopping, two powerhouse verbs carry half the conversation: need and want.',
      },
      vocab: [
        { en: 'need', ipa: '/niːd/', vi: 'cần', example: 'I need a new notebook.' },
        { en: 'want', ipa: '/wɑːnt/', vi: 'muốn', example: 'I want a black pen.' },
        { en: 'notebook', ipa: '/ˈnoʊt.bʊk/', vi: 'quyển sổ tay', example: 'This notebook is nice.' },
        { en: 'bag', ipa: '/bæɡ/', vi: 'cái túi / cặp', example: 'I need a big bag.' },
        { en: 'shirt', ipa: '/ʃɝːt/', vi: 'áo sơ mi / áo thun', example: 'I want a white shirt.' },
        { en: 'shoes', ipa: '/ʃuːz/', vi: 'đôi giày', example: 'I need new shoes.' },
      ],
      patterns: [
        {
          en: 'I need a [item].',
          vi: 'Mình cần một [món đồ].',
          note: { vi: 'Dùng cho thứ cần thiết (sổ, túi, sạc...). Nhớ có a/an trước danh từ số ít.', en: 'Use for essentials; remember a/an before singular nouns.' },
        },
        {
          en: 'I want to buy [item].',
          vi: 'Mình muốn mua [món đồ].',
          note: { vi: 'Nói lịch sự và rõ ý khi bước vào cửa hàng.', en: 'Clear and polite when entering a shop.' },
        },
      ],
      pronunciation: [
        {
          sound: '/ʃ/ vs /s/',
          tip: {
            vi: 'Từ shirt (/ʃɝːt/) và shoes (/ʃuːz/) chu môi nhẹ đẩy hơi gió "sh", không đọc thành "sớt" hay "su".',
            en: 'Round your lips for /ʃ/ in shirt and shoes.',
          },
          example: 'shirt /ʃɝːt/ · shoes /ʃuːz/',
        },
      ],
      audioLines: [
        'Hello! I need a new notebook.',
        'I also need a black pen for work.',
        'I want a white shirt.',
        'I want to buy new shoes this weekend.',
        'Excuse me, I need a small bag.',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhắc lại to từng câu.', en: 'Listen twice and repeat each line aloud.' },
        { vi: 'Nói 2 thứ bạn đang cần (I need…) và 1 thứ bạn muốn mua (I want…).', en: 'Say 2 things you need and 1 thing you want to buy.' },
      ],
      voicePromptEn: 'I need a new notebook and a pen. I want to buy a white shirt.',
      voicePromptVi: 'Mình cần một quyển sổ mới và một cây bút. Mình muốn mua một chiếc áo trắng.',
      nextDayTeaser: {
        vi: 'Ngày 2 mình sẽ học số từ 20 đến 100 và cách hỏi giá tiền cực gọn nhé!',
        en: 'Day 2 covers numbers 20–100 and asking prices cleanly.',
      },
    },
    {
      dayNumber: 2,
      slug: 'numbers-and-prices',
      title: { vi: 'Số đếm 20–100 & Hỏi giá tiền', en: 'Numbers 20–100 & Asking Prices' },
      subtitle: { vi: 'Phân biệt -teen / -ty và mẫu câu How much is this?', en: 'Distinguishing -teen/-ty and How much is this?' },
      goal: {
        vi: 'Nghe phân biệt rõ cặp số dễ nhầm (15/50, 14/40) và hỏi giá thành thạo.',
        en: 'Distinguish -teen vs -ty numbers clearly and ask item prices.',
      },
      intro: {
        vi: 'Khi đi mua đồ, nỗi sợ lớn nhất là nghe nhầm 15 đô thành 50 đô! Bí quyết nằm ở trọng âm: -TEEN nhấn âm cuối, còn -TY nhấn âm đầu. Mình cùng nghe kỹ và tập hỏi giá hôm nay nhé.',
        en: 'Mixing up 15 and 50 is super common! Remember the stress: fif-TEEN stresses the end, FIF-ty stresses the start.',
      },
      vocab: [
        { en: 'twenty / thirty', ipa: '/ˈtwen.t̬i/ · /ˈθɝː.t̬i/', vi: '20 / 30', example: 'It is twenty dollars.' },
        { en: 'forty / fifty', ipa: '/ˈfɔːr.t̬i/ · /ˈfɪf.ti/', vi: '40 / 50', example: 'This bag is fifty dollars.' },
        { en: 'one hundred', ipa: '/wʌn ˈhʌn.drəd/', vi: '100', example: 'The shoes are one hundred dollars.' },
        { en: 'dollar', ipa: '/ˈdɑː.lɚ/', vi: 'đô-la', example: 'It is fifteen dollars.' },
        { en: 'price', ipa: '/praɪs/', vi: 'giá cả', example: 'What is the price?' },
        { en: 'how much', ipa: '/haʊ mʌtʃ/', vi: 'bao nhiêu tiền', example: 'How much is this?' },
      ],
      patterns: [
        {
          en: 'How much is this [item]?',
          vi: 'Cái [món đồ] này giá bao nhiêu ạ?',
          note: { vi: 'Dùng is this cho 1 món đồ số ít.', en: 'Use is this for one singular item.' },
        },
        {
          en: 'It is [number] dollars.',
          vi: 'Nó có giá [số] đô.',
          note: { vi: 'Với số nhiều (shoes), đổi sang They are…', en: 'For plural items like shoes, switch to They are…' },
        },
      ],
      pronunciation: [
        {
          sound: '-teen vs -ty',
          tip: {
            vi: 'fifteen nhấn mạnh âm TEEN kéo dài và có âm /n/; fifty nhấn âm FIF đầu rồi hạ giọng nhẹ ở ty.',
            en: 'Stress the second syllable in fif-TEEN; stress the first syllable in FIF-ty.',
          },
          example: 'fifTEEN (15) · FIFty (50)',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Khách', text: 'Excuse me, how much is this notebook?' },
        { speaker: 'B', speakerLabel: 'Nhân viên', text: 'It is fifteen dollars.' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'And how much is that bag?' },
        { speaker: 'B', speakerLabel: 'Nhân viên', text: 'It is fifty dollars.' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'How much are these shoes?' },
        { speaker: 'B', speakerLabel: 'Nhân viên', text: 'They are eighty dollars.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm nhanh bài kiểm tra chọn đúng số tiền bên dưới.', en: 'Listen and complete the price listening check below.' },
        { vi: 'Tập đọc rõ cặp số 13/30, 14/40, 15/50 rồi tự hỏi giá 2 món đồ quanh bạn.', en: 'Practice 13/30, 14/40, 15/50 and ask the price of 2 items near you.' },
      ],
      voicePromptEn: 'Excuse me, how much is this notebook? It is fifteen dollars. How much is that bag? It is fifty dollars.',
      voicePromptVi: 'Xin lỗi, quyển sổ này bao nhiêu tiền? 15 đô. Cái túi kia bao nhiêu? 50 đô.',
      nextDayTeaser: {
        vi: 'Ngày 3 mình sẽ tập hỏi cỡ áo, màu sắc và xem có hàng không ở shop quần áo!',
        en: 'Day 3 covers sizes, colors, and checking availability in a store.',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ audio trên rồi chọn đúng con số bạn nghe thấy nhé:',
          en: 'Listen carefully to the audio above and pick the right prices:',
        },
        items: [
          {
            id: 'w4d2-q1',
            question: { vi: 'Quyển sổ (notebook) giá bao nhiêu?', en: 'How much is the notebook?' },
            options: ['$15 (fifteen)', '$50 (fifty)', '$40 (forty)'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói "fifteen dollars" (15 đô), nhấn âm cuối.', en: 'The clerk says "fifteen dollars" ($15).' },
          },
          {
            id: 'w4d2-q2',
            question: { vi: 'Chiếc túi (bag) giá bao nhiêu?', en: 'How much is the bag?' },
            options: ['$15 (fifteen)', '$50 (fifty)', '$80 (eighty)'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói "fifty dollars" (50 đô), nhấn âm đầu.', en: 'The clerk says "fifty dollars" ($50).' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sizes-and-colors',
      title: { vi: 'Hỏi kích cỡ & màu sắc', en: 'Asking for Sizes & Colors' },
      subtitle: { vi: 'Do you have this in…? và các cỡ S / M / L', en: 'Do you have this in…? and sizes S / M / L' },
      goal: {
        vi: 'Hỏi được cửa hàng có cỡ áo hoặc màu sắc bạn muốn không.',
        en: 'Ask whether a store has an item in your size or color.',
      },
      intro: {
        vi: 'Thấy một chiếc áo đẹp nhưng hơi chật hoặc không đúng màu yêu thích? Chỉ cần đúng 1 mẫu câu "Do you have this in…?" là bạn xử lý gọn gàng mọi cửa hàng quần áo đấy!',
        en: 'Found a great shirt in the wrong size or color? One pattern — "Do you have this in…?" — solves it every time.',
      },
      vocab: [
        { en: 'size', ipa: '/saɪz/', vi: 'kích cỡ', example: 'What size do you wear?' },
        { en: 'small / medium / large', ipa: '/smɑːl/ · /ˈmiː.di.əm/ · /lɑːrdʒ/', vi: 'cỡ nhỏ / vừa / lớn', example: 'Medium, please.' },
        { en: 'black / white / blue', ipa: '/blæk/ · /waɪt/ · /bluː/', vi: 'đen / trắng / xanh dương', example: 'Do you have this in blue?' },
        { en: 'try on', ipa: '/traɪ ɑːn/', vi: 'mặc thử', example: 'Can I try it on?' },
        { en: 'fit', ipa: '/fɪt/', vi: 'vừa vặn', example: 'It fits well.' },
      ],
      patterns: [
        {
          en: 'Do you have this in [color / size]?',
          vi: 'Bên bạn có cái này màu/cỡ […] không?',
          note: { vi: 'Ví dụ: Do you have this in medium? / in black?', en: 'Example: Do you have this in medium? / in black?' },
        },
        {
          en: 'Can I try it on?',
          vi: 'Mình mặc thử được không?',
          note: { vi: 'Nối âm nhẹ: try-it-on.', en: 'Link smoothly: try-it-on.' },
        },
      ],
      pronunciation: [
        {
          sound: '/z/ trong size',
          tip: {
            vi: 'Đừng quên âm gió rung /z/ cuối từ size (/saɪz/) để không nghe giống "sai".',
            en: 'Keep the voiced /z/ ending on size.',
          },
          example: 'size /saɪz/ · large /lɑːrdʒ/',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Khách', text: 'Excuse me, do you have this shirt in blue?' },
        { speaker: 'B', speakerLabel: 'Nhân viên', text: 'Yes, we do. What size do you need?' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'Size medium, please.' },
        { speaker: 'B', speakerLabel: 'Nhân viên', text: 'Here you are.' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'Thank you. Can I try it on?' },
      ],
      missionSteps: [
        { vi: 'Nghe và đóng vai Khách đọc theo 3 câu hỏi size và màu.', en: 'Shadow the customer lines asking for color and size.' },
        { vi: 'Thu âm hỏi nhân viên cỡ áo và màu sắc yêu thích thật của bạn.', en: 'Record yourself asking for your real shirt size and favorite color.' },
      ],
      voicePromptEn: 'Excuse me, do you have this shirt in black? Size medium, please. Can I try it on?',
      voicePromptVi: 'Xin lỗi, cửa hàng có áo này màu đen không? Cỡ M nhé. Mình mặc thử được không?',
      nextDayTeaser: {
        vi: 'Ngày 4 mình học cách chê đắt, khen rẻ và chốt đơn với "I\'ll take it!" nhé.',
        en: 'Day 4 teaches cheap/expensive reactions and closing the deal with "I\'ll take it!"',
      },
    },
    {
      dayNumber: 4,
      slug: 'cheap-expensive-buy',
      title: { vi: 'Khen rẻ, chê đắt & Chốt mua', en: 'Reacting to Prices & Buying' },
      subtitle: { vi: 'Too expensive, good price & I\'ll take it', en: 'Too expensive, good price & I\'ll take it' },
      goal: {
        vi: 'Biết cách phản hồi khi nghe giá, hỏi giảm giá nhẹ và thanh toán gọn gàng.',
        en: 'React naturally to prices, ask about discounts, and pay politely.',
      },
      intro: {
        vi: 'Nghe xong giá tiền mà im lặng thì hơi ngượng đúng không? Hôm nay bạn sẽ bỏ túi ngay 4 câu phản xạ siêu tự nhiên: thấy đắt nói sao, thấy vừa túi tiền nói sao, và trả thẻ hay tiền mặt.',
        en: 'After hearing a price, four short reactions make you sound completely natural.',
      },
      vocab: [
        { en: 'expensive', ipa: '/ɪkˈspen.sɪv/', vi: 'đắt', example: 'That is too expensive.' },
        { en: 'cheap', ipa: '/tʃiːp/', vi: 'rẻ', example: 'This notebook is very cheap.' },
        { en: 'discount', ipa: '/ˈdɪs.kaʊnt/', vi: 'giảm giá', example: 'Do you have a discount?' },
        { en: 'cash', ipa: '/kæʃ/', vi: 'tiền mặt', example: 'Can I pay by cash?' },
        { en: 'card', ipa: '/kɑːrd/', vi: 'thẻ ngân hàng', example: 'I will pay by card.' },
      ],
      patterns: [
        {
          en: "That's a bit expensive.",
          vi: 'Cái đó hơi đắt một chút ạ.',
          note: { vi: 'Thêm "a bit" giúp câu nói lịch sự, mềm mại hơn rất nhiều.', en: 'Adding "a bit" sounds much softer and politer.' },
        },
        {
          en: "Great, I'll take it.",
          vi: 'Tuyệt, mình lấy cái này nhé.',
          note: { vi: 'Câu chốt đơn tự nhiên nhất trong tiếng Anh.', en: 'The most natural phrase to say you will buy it.' },
        },
      ],
      pronunciation: [
        {
          sound: '/ɪkˈspen.sɪv/',
          tip: {
            vi: 'Từ expensive nhấn mạnh vào âm tiết thứ 2: ik-SPEN-siv, nhớ âm /v/ nhẹ cuối từ.',
            en: 'Stress the middle syllable: ik-SPEN-siv.',
          },
          example: 'expensive · discount · cash',
        },
      ],
      audioLines: [
        'Hmm, eighty dollars? That is a bit expensive.',
        'Do you have a cheaper one?',
        'Oh, thirty dollars is a good price.',
        "Great, I'll take it.",
        'Can I pay by card, please?',
      ],
      missionSteps: [
        { vi: 'Luyện đọc 5 câu phản ứng với giá tiền kèm ngữ điệu ngạc nhiên nhẹ ở câu 1.', en: 'Practice all 5 lines with a slightly surprised tone on line 1.' },
        { vi: 'Thu âm chọn 1 món đồ ưng ý và hỏi thanh toán bằng thẻ hoặc tiền mặt.', en: 'Record yourself deciding to buy an item and asking to pay by card or cash.' },
      ],
      voicePromptEn: "Oh, thirty dollars is a good price. Great, I'll take it. Can I pay by card?",
      voicePromptVi: 'Ồ, 30 đô là giá tốt đấy. Tuyệt, mình lấy cái này. Mình thanh toán bằng thẻ được không?',
      nextDayTeaser: {
        vi: 'Ngày 5 mình ghép trọn bộ 1 lượt đi mua sắm từ đầu đến khi cầm túi ra về nhé!',
        en: 'Day 5 combines everything into one smooth shopping trip.',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-shopping-assembly',
      title: { vi: 'Ghép trọn tình huống đi mua sắm', en: 'Full Shopping Conversation Assembly' },
      subtitle: { vi: 'Từ lúc bước vào shop đến khi thanh toán xong', en: 'From entering the store to paying at checkout' },
      goal: {
        vi: 'Tự tin nói liền mạch 6 câu trong một cuộc mua sắm đầy đủ mà không cần nhìn chữ.',
        en: 'Deliver a complete 6-step shopping interaction without reading notes.',
      },
      intro: {
        vi: 'Hôm nay là ngày gom tất cả những gì bạn đã học từ Ngày 1 đến Ngày 4 lại thành một câu chuyện mua sắm trọn vẹn: tìm đồ → hỏi size/màu → hỏi giá → chốt mua → thanh toán!',
        en: 'Today connects Days 1–4 into one seamless shopping sequence: find → size/color → price → buy → pay!',
      },
      vocab: [
        { en: 'looking for', ipa: '/ˈlʊk.ɪŋ fɔːr/', vi: 'đang tìm kiếm', example: "I'm looking for a white shirt." },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'hóa đơn (âm p câm)', example: 'Here is your receipt.' },
        { en: 'total', ipa: '/ˈtoʊ.t̬əl/', vi: 'tổng cộng', example: 'The total is thirty-five dollars.' },
      ],
      patterns: [
        {
          en: "I'm looking for a [item].",
          vi: 'Mình đang tìm một [món đồ].',
          note: { vi: 'Câu mở lời cực tự nhiên khi nhân viên hỏi "Can I help you?".', en: 'Great reply when staff ask "Can I help you?".' },
        },
      ],
      pronunciation: [
        {
          sound: 'Âm p câm trong receipt',
          tip: {
            vi: 'Từ receipt đọc là /rɪˈsiːt/ (ri-sít), KHÔNG đọc âm p ở giữa nhé!',
            en: 'The "p" in receipt is completely silent: /rɪˈsiːt/.',
          },
          example: 'receipt /rɪˈsiːt/',
        },
      ],
      audioLines: [
        "Hi! I'm looking for a white shirt for work.",
        'Do you have this one in size medium?',
        'Can I try it on? Oh, it fits very well!',
        'How much is it?',
        "Twenty-five dollars? That's a good price. I'll take it.",
        'Can I pay by card, please? Thank you!',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 2 lần, chú ý nhịp ngắt tự nhiên giữa các câu.', en: 'Listen twice and notice the natural pauses.' },
        { vi: 'Đổi "white shirt" thành món đồ bạn thật sự muốn mua rồi thu âm liền mạch 5–6 câu.', en: 'Swap "white shirt" for something you truly want and record all 5–6 sentences.' },
      ],
      voicePromptEn: "Hi! I'm looking for a black bag. Do you have a medium size? How much is it? Great, I'll take it. Can I pay by card?",
      voicePromptVi: 'Chào bạn! Mình đang tìm một chiếc túi màu đen. Có cỡ vừa không? Giá bao nhiêu? Tuyệt, mình lấy nhé. Trả thẻ được không?',
      nextDayTeaser: {
        vi: 'Ngày 6: Luyện phản xạ hỏi đáp siêu nhanh về giá cả và mua sắm!',
        en: 'Day 6: Rapid-fire shopping Q&A speed drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'shopping-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Mua sắm & Giá cả', en: 'Speed Drill: Shopping & Prices' },
      subtitle: { vi: 'Nghe câu hỏi của nhân viên và bật câu trả lời trong 4 giây', en: 'Answer store clerk questions within 4 seconds' },
      goal: {
        vi: 'Phản xạ nhanh 6 câu hỏi thường gặp nhất của nhân viên bán hàng không cần ngập ngừng.',
        en: 'Respond rapidly to the 6 most common shop assistant questions.',
      },
      intro: {
        vi: 'Thử tưởng tượng nhân viên cửa hàng đang đứng trước mặt và hỏi dồn dập! Hôm nay mình tập phản xạ nhanh bằng bài Speed Drill 6 câu nhé — đừng sợ sai, cứ bật miệng nói to!',
        en: 'Imagine standing at the counter with a friendly clerk asking quick questions. Let’s build instant reflexes!',
      },
      vocab: [
        { en: 'anything else', ipa: '/ˈen.i.θɪŋ els/', vi: 'còn gì nữa không', example: 'No, that is all. Thank you.' },
        { en: 'fitting room', ipa: '/ˈfɪt̬.ɪŋ ruːm/', vi: 'phòng thử đồ', example: 'Where is the fitting room?' },
      ],
      patterns: [
        {
          en: "No, that's all. Thank you.",
          vi: 'Không, vậy là đủ rồi. Cảm ơn bạn.',
          note: { vi: 'Dùng khi nhân viên hỏi "Anything else?".', en: 'Perfect answer to "Anything else?".' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp hỏi–đáp tự nhiên',
          tip: {
            vi: 'Trả lời gọn, rõ trọng âm vào thông tin chính (MEDIUM, BLACK, BY CARD) để người nghe bắt ý ngay.',
            en: 'Stress the key info word (MEDIUM, BLACK, CARD) so the clerk catches it immediately.',
          },
          example: "Size MEDIUM, please. · I'll pay by CARD.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'Hi! Can I help you?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'What color do you want?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'What size do you need?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'It is thirty dollars. Do you want to take it?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'Cash or card?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Nhân viên', text: 'Anything else today?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Mở tab Speed Q&A bên dưới và bấm nghe từng câu hỏi, tự trả lời trước khi bấm xem gợi ý.', en: 'Run the Speed Q&A Drill below and answer aloud before revealing hints.' },
        { vi: 'Chạy đủ 2 vòng để giảm thời gian ngập ngừng xuống dưới 3 giây.', en: 'Run 2 full rounds to get your response time under 3 seconds.' },
      ],
      voicePromptEn: "I'm looking for a shirt. Blue, please. Size medium. Great, I'll take it. By card, please. No, that's all!",
      voicePromptVi: 'Mình tìm áo sơ mi. Màu xanh. Cỡ M. Mình lấy nhé. Trả thẻ. Vậy là đủ rồi!',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai đi mua sắm thật với nhân viên cửa hàng và tự chấm điểm Tuần 4!',
        en: 'Day 7: Live Shopping Role-Play and Week 4 self-check!',
      },
      speedDrill: [
        {
          id: 'w4-sd-1',
          promptEn: 'Hi! Can I help you today?',
          promptVi: 'Chào bạn! Mình giúp gì được cho bạn hôm nay?',
          sampleAnswerEn: "Yes, I'm looking for a white shirt.",
          sampleAnswerVi: 'Có ạ, mình đang tìm một chiếc áo sơ mi trắng.',
          targetSeconds: 4,
        },
        {
          id: 'w4-sd-2',
          promptEn: 'What size do you wear?',
          promptVi: 'Bạn mặc cỡ nào ạ?',
          sampleAnswerEn: 'Size medium, please.',
          sampleAnswerVi: 'Cỡ M nhé.',
          targetSeconds: 3,
        },
        {
          id: 'w4-sd-3',
          promptEn: 'Do you want to try it on?',
          promptVi: 'Bạn có muốn mặc thử không?',
          sampleAnswerEn: 'Yes, please. Where is the fitting room?',
          sampleAnswerVi: 'Có ạ. Phòng thử đồ ở đâu vậy?',
          targetSeconds: 4,
        },
        {
          id: 'w4-sd-4',
          promptEn: 'It is thirty-five dollars. How is it?',
          promptVi: 'Chiếc này 35 đô. Bạn thấy sao ạ?',
          sampleAnswerEn: "It fits well. I'll take it!",
          sampleAnswerVi: 'Mặc rất vừa. Mình lấy cái này!',
          targetSeconds: 4,
        },
        {
          id: 'w4-sd-5',
          promptEn: 'Would you like to pay by cash or card?',
          promptVi: 'Bạn thanh toán tiền mặt hay thẻ ạ?',
          sampleAnswerEn: 'By card, please.',
          sampleAnswerVi: 'Thanh toán bằng thẻ nhé.',
          targetSeconds: 3,
        },
        {
          id: 'w4-sd-6',
          promptEn: 'Anything else for you today?',
          promptVi: 'Bạn có cần thêm gì nữa không?',
          sampleAnswerEn: "No, that's all. Thank you!",
          sampleAnswerVi: 'Không, vậy là đủ rồi. Cảm ơn bạn!',
          targetSeconds: 3,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'shopping-roleplay',
      title: { vi: 'Đóng vai: Mua đồ tại cửa hàng', en: 'Role-Play: Shopping at a Store' },
      subtitle: { vi: 'Đối thoại thực tế cùng nhân viên cửa hàng & chấm điểm Tuần 4', en: 'Real-world store role-play & Week 4 rubric' },
      goal: {
        vi: 'Hoàn thành trọn vẹn đoạn hội thoại mua đồ công sở và tự tin thanh toán.',
        en: 'Complete a full shopping dialogue from greeting to receipt.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết Tuần 4! Hôm nay bạn sẽ bước vào một cửa hàng quần áo, nói chuyện trực tiếp với nhân viên Sarah để chọn áo, hỏi giá và thanh toán nhé.',
        en: 'Welcome to Day 7! Step into a clothing store and chat with Sarah to pick an outfit, check the price, and pay.',
      },
      vocab: [
        { en: 'over there', ipa: '/ˌoʊ.vɚ ˈðer/', vi: 'ở đằng kia', example: 'The fitting room is over there.' },
        { en: 'have a nice day', ipa: '/hæv ə naɪs deɪ/', vi: 'chúc một ngày tốt lành', example: 'Thank you, have a nice day!' },
      ],
      patterns: [
        {
          en: 'Here is my card.',
          vi: 'Thẻ của mình đây ạ.',
          note: { vi: 'Dùng khi đưa thẻ hoặc tiền mặt cho thu ngân.', en: 'Use when handing over your card or cash.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngữ điệu thân thiện',
          tip: {
            vi: 'Nâng nhẹ giọng ở cuối "Thank you!" và "Have a nice day!" để tạo cảm giác cởi mở.',
            en: 'Use a warm, upbeat tone on "Thank you!" and "Have a nice day!".',
          },
          example: 'Thank you! Have a nice day!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Hello! Welcome to our store. Can I help you?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Hi! I'm looking for a shirt for work." },
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Sure! What color and size do you need?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Do you have this blue shirt in medium?' },
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Yes, here you are. It is twenty-five dollars.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "That's a good price. I'll take it! Can I pay by card?" },
      ],
      missionSteps: [
        { vi: 'Chạy chế độ Interactive Role-Play cùng Sarah và nói to từng lượt của bạn.', en: 'Complete the Interactive Role-Play with Sarah out loud.' },
        { vi: 'Tự chấm điểm trên thang 10 để chốt sổ Tuần 4 thật đẹp!', en: 'Rate yourself on the 10-point Week 4 rubric.' },
      ],
      voicePromptEn: "Hi! I'm looking for a shirt for work. Do you have this blue shirt in medium? That's a good price. I'll take it!",
      voicePromptVi: 'Chào bạn! Mình tìm áo đi làm. Có áo xanh này cỡ M không? Giá tốt đấy. Mình lấy nhé!',
      nextDayTeaser: {
        vi: 'Tuần 5 chờ bạn với chủ đề siêu thực tế: Vị trí văn phòng & Chỉ đường trong tòa nhà!',
        en: 'Week 5 is next: Office Locations & Giving Directions!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn ghé cửa hàng mua một chiếc áo đi làm. Sarah là nhân viên tư vấn cho bạn.',
          en: 'You are shopping for a work shirt. Sarah is the store assistant helping you.',
        },
        partnerName: 'Sarah',
        lines: [
          {
            speaker: 'partner',
            en: 'Hello! Welcome to our store. Can I help you find anything?',
            vi: 'Xin chào! Chào mừng bạn đến cửa hàng. Mình có thể giúp bạn tìm gì ạ?',
          },
          {
            speaker: 'learner',
            en: "Hi! I'm looking for a shirt for work.",
            vi: 'Chào bạn! Mình đang tìm một chiếc áo đi làm.',
            hint: { vi: 'Dùng "I\'m looking for..." + món đồ bạn muốn', en: 'Use "I\'m looking for..." + item' },
          },
          {
            speaker: 'partner',
            en: 'Sure! What color and size do you need?',
            vi: 'Vâng! Bạn cần màu gì và cỡ nào ạ?',
          },
          {
            speaker: 'learner',
            en: 'Do you have this blue one in size medium?',
            vi: 'Bên bạn có cái màu xanh này cỡ vừa không?',
            hint: { vi: 'Hỏi màu + size bạn muốn', en: 'Ask for your color and size' },
          },
          {
            speaker: 'partner',
            en: 'Yes, we do! Here you are. It is twenty-five dollars.',
            vi: 'Có ạ! Của bạn đây. Chiếc này 25 đô ạ.',
          },
          {
            speaker: 'learner',
            en: "That's a good price. I'll take it! Can I pay by card?",
            vi: 'Giá tốt đấy. Mình lấy cái này! Mình trả thẻ được không?',
            hint: { vi: 'Chốt mua + hỏi trả thẻ/tiền mặt', en: 'Confirm purchase + payment method' },
          },
          {
            speaker: 'partner',
            en: 'Of course! Here is your bag and receipt. Have a nice day!',
            vi: 'Tất nhiên rồi! Túi và hóa đơn của bạn đây. Chúc bạn một ngày tốt lành!',
          },
          {
            speaker: 'learner',
            en: 'Thank you so much. Have a nice day too!',
            vi: 'Cảm ơn bạn nhiều. Chúc bạn ngày tốt lành nhé!',
          },
        ],
      },
    },
  ],
});

const WEEK_5 = buildWeekLessons({
  weekNumber: 5,
  level: 'Level A0',
  weekTitleVi: 'Vị trí Văn phòng & Chỉ đường',
  weekTitleEn: 'Office Locations & Directions',
  days: [
    {
      dayNumber: 1,
      slug: 'office-places',
      title: { vi: 'Các khu vực quen thuộc trong văn phòng', en: 'Key Places Around the Office' },
      subtitle: { vi: 'Meeting room, pantry, restroom, elevator & reception', en: 'Meeting room, pantry, restroom, elevator & reception' },
      goal: {
        vi: 'Gọi đúng tên 6 khu vực phổ biến nhất trong tòa nhà văn phòng và hỏi vị trí với Where is…?',
        en: 'Name 6 essential office locations and ask where they are.',
      },
      intro: {
        vi: 'Sang Tuần 5, bạn sẽ làm chủ không gian quanh công ty! Dù mới đi làm ngày đầu hay đón khách đến văn phòng, chỉ cần biết 6 nơi này và câu "Where is…?" là không bao giờ lúng túng nữa.',
        en: 'In Week 5, you’ll master navigating your office building—both for yourself and when helping visitors.',
      },
      vocab: [
        { en: 'meeting room', ipa: '/ˈmiː.t̬ɪŋ ruːm/', vi: 'phòng họp', example: 'Where is the meeting room?' },
        { en: 'restroom', ipa: '/ˈrest.ruːm/', vi: 'nhà vệ sinh (lịch sự)', example: 'Excuse me, where is the restroom?' },
        { en: 'pantry', ipa: '/ˈpæn.tri/', vi: 'khu pha trà / cà phê', example: 'The coffee is in the pantry.' },
        { en: 'elevator', ipa: '/ˈel.ə.veɪ.t̬ɚ/', vi: 'thang máy', example: 'Take the elevator.' },
        { en: 'reception', ipa: '/rɪˈsep.ʃən/', vi: 'quầy lễ tân', example: 'Wait at the reception.' },
        { en: 'desk', ipa: '/desk/', vi: 'bàn làm việc', example: 'This is my desk.' },
      ],
      patterns: [
        {
          en: 'Excuse me, where is the [place]?',
          vi: 'Xin lỗi, [khu vực] ở đâu vậy ạ?',
          note: { vi: 'Luôn có "the" trước những nơi ai trong tòa nhà cũng biết.', en: 'Always include "the" for shared office spaces.' },
        },
      ],
      pronunciation: [
        {
          sound: '/ˈel.ə.veɪ.t̬ɚ/',
          tip: {
            vi: 'Từ elevator nhấn mạnh âm đầu EL, đọc lướt nhẹ "e-lơ-vây-đơ".',
            en: 'Stress the first syllable: EL-e-va-tor.',
          },
          example: 'elevator · reception · restroom',
        },
      ],
      audioLines: [
        'Excuse me, where is the meeting room?',
        'Where is the restroom, please?',
        'The pantry is very clean.',
        'Let us take the elevator.',
        'Please wait at the reception.',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhại theo rõ ràng 6 từ mới.', en: 'Listen twice and shadow all 6 office places.' },
        { vi: 'Tập hỏi đường đến 3 nơi bất kỳ dùng "Excuse me, where is the…?".', en: 'Ask for 3 places using "Excuse me, where is the…?".' },
      ],
      voicePromptEn: 'Excuse me, where is the meeting room? And where is the restroom, please?',
      voicePromptVi: 'Xin lỗi, phòng họp ở đâu vậy ạ? Và nhà vệ sinh ở đâu ạ?',
      nextDayTeaser: {
        vi: 'Ngày 2 mình học cách nói tầng 1, tầng 2, tầng 3 và "next to" (bên cạnh) nhé!',
        en: 'Day 2 covers floor numbers and "next to"!',
      },
    },
    {
      dayNumber: 2,
      slug: 'floors-and-next-to',
      title: { vi: 'Chỉ số tầng & Vị trí "bên cạnh"', en: 'Floors & Saying "Next To"' },
      subtitle: { vi: 'On the 1st / 2nd / 3rd floor & next to…', en: 'On the 1st / 2nd / 3rd floor & next to…' },
      goal: {
        vi: 'Chỉ rõ một phòng nằm ở tầng mấy và ngay bên cạnh khu vực nào.',
        en: 'Tell someone which floor a room is on and what it is next to.',
      },
      intro: {
        vi: 'Trong tiếng Anh, khi nói ở tầng mấy ta dùng giới từ ON (on the second floor), không dùng in đâu nhé! Hôm nay mình tập chỉ tầng và nối thêm "next to" cho thật chuẩn.',
        en: 'In English, rooms are ON a floor ("on the second floor"). Let’s combine floors with "next to".',
      },
      vocab: [
        { en: 'first floor', ipa: '/fɝːst flɔːr/', vi: 'tầng 1', example: 'Reception is on the first floor.' },
        { en: 'second floor', ipa: '/ˈsek.ənd flɔːr/', vi: 'tầng 2', example: 'My desk is on the second floor.' },
        { en: 'third floor', ipa: '/θɝːd flɔːr/', vi: 'tầng 3', example: 'The meeting room is on the third floor.' },
        { en: 'next to', ipa: '/nekst tuː/', vi: 'bên cạnh', example: 'It is next to the elevator.' },
      ],
      patterns: [
        {
          en: 'It is on the [first / second / third] floor.',
          vi: 'Nó ở trên tầng [1 / 2 / 3].',
          note: { vi: 'Nhớ công thức cố định: ON + the + số thứ tự + floor.', en: 'Fixed chunk: ON + the + ordinal number + floor.' },
        },
        {
          en: 'It is next to the [place].',
          vi: 'Nó ở ngay cạnh [khu vực].',
          note: { vi: 'Giúp người nghe định vị chính xác hơn.', en: 'Helps listeners pinpoint the exact door.' },
        },
      ],
      pronunciation: [
        {
          sound: '/θ/ trong third',
          tip: {
            vi: 'Đặt nhẹ đầu lưỡi giữa hai răng thổi hơi cho âm /θ/ trong third (/θɝːd/), tránh đọc thành "thớt".',
            en: 'Place your tongue lightly between your teeth for /θ/ in third.',
          },
          example: 'first · second · third floor',
        },
      ],
      audioLines: [
        'The reception is on the first floor.',
        'Our office is on the second floor.',
        'The meeting room is on the third floor.',
        'The restroom is next to the elevator.',
        'The pantry is next to the meeting room.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và đọc to lại số tầng kèm giới từ ON.', en: 'Listen and repeat each floor sentence with ON.' },
        { vi: 'Tự tả thật 2 khu vực ở nơi làm việc hoặc nhà của bạn (ở tầng mấy, cạnh cái gì).', en: 'Describe 2 real spots in your office or home.' },
      ],
      voicePromptEn: 'Our office is on the second floor. The pantry is next to the meeting room.',
      voicePromptVi: 'Văn phòng tụi mình ở tầng 2. Khu pha trà ở ngay cạnh phòng họp.',
      nextDayTeaser: {
        vi: 'Ngày 3 thêm 3 từ chỉ vị trí cực hữu ích: đối diện (opposite), gần (near) và bên trái/phải.',
        en: 'Day 3 adds opposite, near, and left/right.',
      },
    },
    {
      dayNumber: 3,
      slug: 'opposite-and-near',
      title: { vi: 'Đối diện, Gần & Bên trái/phải', en: 'Opposite, Near & Left/Right' },
      subtitle: { vi: 'Miêu tả vị trí chính xác chỉ bằng 1 câu ngắn', en: 'Pinpoint exact locations in one short sentence' },
      goal: {
        vi: 'Dùng thành thạo opposite, near, on the left và on the right.',
        en: 'Use opposite, near, on the left, and on the right accurately.',
      },
      intro: {
        vi: 'Ngoài "next to", hôm nay bạn thêm 4 mảnh ghép là opposite (đối diện), near (gần), on the left (bên trái) và on the right (bên phải). Bộ tứ này dùng được cả trong văn phòng lẫn ngoài phố luôn!',
        en: 'Add four location essentials today: opposite, near, on the left, and on the right.',
      },
      vocab: [
        { en: 'opposite', ipa: '/ˈɑː.pə.zɪt/', vi: 'đối diện', example: 'The café is opposite the bank.' },
        { en: 'near', ipa: '/nɪr/', vi: 'gần', example: 'My desk is near the window.' },
        { en: 'on the left', ipa: '/ɑːn ðə left/', vi: 'ở bên trái', example: 'The restroom is on the left.' },
        { en: 'on the right', ipa: '/ɑːn ðə raɪt/', vi: 'ở bên phải', example: 'Room B is on the right.' },
        { en: 'window', ipa: '/ˈwɪn.doʊ/', vi: 'cửa sổ', example: 'I sit near the window.' },
      ],
      patterns: [
        {
          en: 'The [place] is opposite the [landmark].',
          vi: '[Nơi này] ở đối diện [điểm mốc].',
          note: { vi: 'Lưu ý: không thêm "to" sau opposite (nói opposite the elevator).', en: 'No "to" needed after opposite.' },
        },
        {
          en: 'It is on your [left / right].',
          vi: 'Nó ở ngay bên [trái / phải] của bạn.',
          note: { vi: 'Nói "on your left/right" tạo cảm giác rất thân thiện khi chỉ đường.', en: 'Saying "on your left/right" feels friendly and clear.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Âm /t/ cuối left & right',
          tip: {
            vi: 'Đọc rõ âm /ft/ ở left và /t/ ở right để người nghe không bị nhầm.',
            en: 'Articulate /ft/ in left and /t/ in right clearly.',
          },
          example: 'on your left · on your right',
        },
      ],
      audioLines: [
        'My desk is near the window.',
        'The pantry is opposite the elevator.',
        'Meeting Room A is on the left.',
        'The restroom is on your right.',
        'There is a nice café near our office.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm nhanh câu hỏi chọn đúng vị trí.', en: 'Listen and answer the location check below.' },
        { vi: 'Nhìn quanh chỗ bạn ngồi và nói 2 câu dùng near, on the left hoặc on the right.', en: 'Look around and say 2 sentences about things near you.' },
      ],
      voicePromptEn: 'My desk is near the window. The pantry is opposite the elevator, on your left.',
      voicePromptVi: 'Bàn mình ở gần cửa sổ. Khu pha trà ở đối diện thang máy, bên trái bạn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Chỉ đường đi từng bước với Go straight, Turn left & Turn right!',
        en: 'Day 4: Step-by-step directions with Go straight, Turn left & Turn right!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại audio và chọn đáp án khớp thông tin:', en: 'Listen and match the locations:' },
        items: [
          {
            id: 'w5d3-q1',
            question: { vi: 'Khu pha trà (pantry) nằm ở đâu?', en: 'Where is the pantry?' },
            options: ['Bên cạnh cửa sổ', 'Đối diện thang máy', 'Ở tầng 3'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "The pantry is opposite the elevator."', en: 'The audio says: "The pantry is opposite the elevator."' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'turn-left-right',
      title: { vi: 'Chỉ đường đi thẳng, rẽ trái & rẽ phải', en: 'Go Straight, Turn Left & Turn Right' },
      subtitle: { vi: '3 động từ mệnh lệnh chỉ đường ai cũng hiểu ngay', en: '3 simple action phrases everyone understands' },
      goal: {
        vi: 'Chỉ được một tuyến đường ngắn gồm 2–3 bước từ thang máy đến phòng họp.',
        en: 'Give clear 2–3 step directions from the elevator to any room.',
      },
      intro: {
        vi: 'Khi chỉ đường, người bản xứ không nói câu dài dòng đâu — họ dùng câu mệnh lệnh siêu ngắn: Đi thẳng → Rẽ trái → Nó ở bên phải. Dễ nhớ lắm, mình tập ngay nhé!',
        en: 'Native speakers keep directions super short: Go straight → Turn left → It’s on your right.',
      },
      vocab: [
        { en: 'go straight', ipa: '/ɡoʊ streɪt/', vi: 'đi thẳng', example: 'Go straight down the hall.' },
        { en: 'turn left', ipa: '/tɝːn left/', vi: 'rẽ trái', example: 'Turn left at the reception.' },
        { en: 'turn right', ipa: '/tɝːn raɪt/', vi: 'rẽ phải', example: 'Turn right at the corner.' },
        { en: 'corner', ipa: '/ˈkɔːr.nɚ/', vi: 'góc hành lang / góc phố', example: 'Turn left at the corner.' },
        { en: 'hallway', ipa: '/ˈhɑːl.weɪ/', vi: 'hành lang', example: 'Go down the hallway.' },
      ],
      patterns: [
        {
          en: 'Go straight, then turn [left / right].',
          vi: 'Đi thẳng, sau đó rẽ [trái / phải].',
          note: { vi: 'Từ nối "then" giúp hướng dẫn có nhịp rõ ràng từng bước.', en: '"Then" separates steps clearly.' },
        },
      ],
      pronunciation: [
        {
          sound: '/str/ trong straight',
          tip: {
            vi: 'Đọc mượt cụm phụ âm str- ở straight (/streɪt/), không chèn thêm âm "ơ" thành "sờ-trết".',
            en: 'Blend str- smoothly in straight (/streɪt/).',
          },
          example: 'go straight · turn left · turn right',
        },
      ],
      audioLines: [
        'Take the elevator to the third floor.',
        'Go straight down the hallway.',
        'Turn left at the corner.',
        'Walk past the pantry.',
        'Meeting Room B is on your right.',
      ],
      missionSteps: [
        { vi: 'Vừa nói vừa dùng tay ra hiệu đi thẳng / rẽ trái / rẽ phải theo audio — não nhớ nhanh gấp đôi!', en: 'Gesture straight, left, and right while shadowing—it locks in faster!' },
        { vi: 'Thu âm chỉ đường 3 bước từ cửa vào tới chỗ ngồi hoặc phòng yêu thích của bạn.', en: 'Record 3-step directions to your favorite room.' },
      ],
      voicePromptEn: 'Go straight down the hallway. Turn left at the corner. The meeting room is on your right.',
      voicePromptVi: 'Đi thẳng dọc hành lang. Rẽ trái ở góc tường. Phòng họp nằm ở bên phải bạn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn bài dẫn khách tham quan văn phòng cực chuyên nghiệp!',
        en: 'Day 5: Put it all together as a smooth office tour!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-office-map',
      title: { vi: 'Dẫn đường trọn vẹn trong văn phòng', en: 'Complete Office Directions Assembly' },
      subtitle: { vi: 'Ghép số tầng + đi thẳng/rẽ + điểm mốc gần đó', en: 'Combine floor + walking steps + nearby landmark' },
      goal: {
        vi: 'Tự tin hướng dẫn đồng nghiệp mới hoặc khách tìm thấy 2 địa điểm trong tòa nhà.',
        en: 'Guide a visitor or new colleague smoothly to two office spots.',
      },
      intro: {
        vi: 'Hôm nay mình ghép toàn bộ Tuần 5 lại: từ khi khách hỏi ở quầy lễ tân cho tới lúc họ mở đúng cửa phòng họp và biết luôn chỗ lấy cà phê!',
        en: 'Today connects all of Week 5 into one confident visitor guide from reception to the meeting room.',
      },
      vocab: [
        { en: 'follow me', ipa: '/ˈfɑː.loʊ miː/', vi: 'đi theo mình nhé', example: 'Please follow me.' },
        { en: 'visitor', ipa: '/ˈvɪz.ɪ.t̬ɚ/', vi: 'khách đến thăm', example: 'We have a visitor today.' },
        { en: 'walk past', ipa: '/wɑːk pæst/', vi: 'đi ngang qua', example: 'Walk past the reception.' },
      ],
      patterns: [
        {
          en: "Sure! Take the elevator to the [floor], go straight, and it's on your [left/right].",
          vi: 'Được chứ! Đi thang máy lên tầng […], đi thẳng, rồi nó nằm bên [trái/phải] bạn.',
          note: { vi: 'Mẫu chỉ đường 3 nhịp rõ ràng, lịch sự và chuyên nghiệp.', en: 'A crisp 3-beat direction formula.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngắt nhịp theo dấu phẩy',
          tip: {
            vi: 'Khi chỉ đường, đừng nói quá nhanh — nghỉ 1 nhịp nhỏ sau mỗi bước để người nghe kịp hình dung.',
            en: 'Pause briefly after each step so the listener can picture the route.',
          },
          example: 'Go straight, // turn right, // and it is next to the pantry.',
        },
      ],
      audioLines: [
        'Welcome to our office! Let me show you the way.',
        'First, take the elevator to the second floor.',
        'Go straight and walk past the reception.',
        'Turn right at the corner.',
        'Meeting Room A is on your left, opposite the pantry.',
        'If you need coffee, the pantry is right there!',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần rồi nhại theo toàn bộ 6 câu với tốc độ thong thả, rõ ràng.', en: 'Listen twice and shadow all 6 lines at a calm, clear pace.' },
        { vi: 'Thu âm đoạn hướng dẫn dài 4–5 câu như đang tiếp đón một vị khách thật.', en: 'Record a 4–5 sentence guide as if welcoming a real visitor.' },
      ],
      voicePromptEn: 'Welcome! Take the elevator to the second floor. Go straight, turn right, and Meeting Room A is on your left, opposite the pantry.',
      voicePromptVi: 'Chào mừng bạn! Đi thang máy lên tầng 2. Đi thẳng, rẽ phải, Phòng họp A ở bên trái, đối diện khu pha trà.',
      nextDayTeaser: {
        vi: 'Ngày 6: Bài tập phản xạ nhanh chỉ đường quanh tòa nhà!',
        en: 'Day 6: Rapid-fire office directions speed drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'office-directions-drill',
      title: { vi: 'Luyện phản xạ nhanh: Hỏi & Chỉ đường', en: 'Speed Drill: Office Directions' },
      subtitle: { vi: 'Phản hồi nhanh 6 câu hỏi tìm phòng của đồng nghiệp', en: 'Answer 6 quick colleague location questions' },
      goal: {
        vi: 'Nghe tên phòng là bật ngay tầng, hướng rẽ và điểm mốc mà không phải suy nghĩ lâu.',
        en: 'Respond immediately with floor, direction, and landmarks.',
      },
      intro: {
        vi: 'Hôm nay đồng nghiệp mới hỏi liên tục 6 chỗ trong công ty. Bạn hãy bật Speed Q&A và trả lời thật tự tin bằng tiếng Anh trong vòng 4 giây mỗi câu nhé!',
        en: 'A new colleague has 6 quick questions about the building. Answer each in under 4 seconds!',
      },
      vocab: [
        { en: 'down the hall', ipa: '/daʊn ðə hɑːl/', vi: 'dọc cuối hành lang', example: 'It is down the hall on the left.' },
        { en: 'right here', ipa: '/raɪt hɪr/', vi: 'ngay tại đây', example: 'Your desk is right here.' },
      ],
      patterns: [
        {
          en: "It's right next to the [place].",
          vi: 'Nó ở ngay sát cạnh [khu vực].',
          note: { vi: 'Thêm "right" nhấn mạnh nghĩa "ngay sát đó luôn".', en: '"Right" adds emphasis: right next to / right here.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn từ khóa chỉ hướng',
          tip: {
            vi: 'Đọc rõ và cao giọng nhẹ ở các từ khóa: SECOND floor, LEFT, RIGHT, NEXT to.',
            en: 'Highlight key direction words: SECOND floor, LEFT, RIGHT, NEXT to.',
          },
          example: 'Go STRAIGHT and turn LEFT.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Excuse me, where is the restroom?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Which floor is the meeting room on?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Where can I get some coffee?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Is the elevator on the left or on the right?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Where is your desk?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đủ 5 câu trong Speed Q&A Drill bên dưới.', en: 'Finish all 5 prompts in the Speed Q&A Drill.' },
        { vi: 'Thu âm lại câu bạn thấy hay vấp nhất để luyện cho thật trôi chảy.', en: 'Re-record the prompt you hesitated on most.' },
      ],
      voicePromptEn: 'The restroom is on your right. The meeting room is on the third floor, next to the elevator.',
      voicePromptVi: 'Nhà vệ sinh ở bên phải bạn. Phòng họp ở tầng 3, cạnh thang máy.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai đón khách hàng David tham quan văn phòng & chốt điểm Tuần 5!',
        en: 'Day 7: Role-play welcoming client David and Week 5 self-check!',
      },
      speedDrill: [
        {
          id: 'w5-sd-1',
          promptEn: 'Excuse me, where is the restroom?',
          promptVi: 'Xin lỗi, nhà vệ sinh ở đâu vậy bạn?',
          sampleAnswerEn: 'Go straight and turn left. It is next to the elevator.',
          sampleAnswerVi: 'Đi thẳng rồi rẽ trái. Nó ở cạnh thang máy.',
          targetSeconds: 4,
        },
        {
          id: 'w5-sd-2',
          promptEn: 'Which floor is Meeting Room A on?',
          promptVi: 'Phòng họp A ở tầng mấy vậy?',
          sampleAnswerEn: 'It is on the third floor.',
          sampleAnswerVi: 'Nó ở tầng 3 nhé.',
          targetSeconds: 3,
        },
        {
          id: 'w5-sd-3',
          promptEn: 'Where can I get a cup of coffee?',
          promptVi: 'Mình lấy cà phê ở đâu được nhỉ?',
          sampleAnswerEn: 'The pantry is opposite the reception.',
          sampleAnswerVi: 'Khu pha trà đối diện quầy lễ tân nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w5-sd-4',
          promptEn: 'Where is your desk?',
          promptVi: 'Bàn làm việc của bạn ở đâu?',
          sampleAnswerEn: 'My desk is near the window, on the second floor.',
          sampleAnswerVi: 'Bàn mình ở gần cửa sổ, trên tầng 2.',
          targetSeconds: 4,
        },
        {
          id: 'w5-sd-5',
          promptEn: 'Is there a café near our office?',
          promptVi: 'Gần công ty mình có quán cà phê nào không?',
          sampleAnswerEn: 'Yes! Go straight outside and turn right. It is opposite the bank.',
          sampleAnswerVi: 'Có chứ! Ra ngoài đi thẳng rồi rẽ phải, đối diện ngân hàng.',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'showing-client-around',
      title: { vi: 'Đóng vai: Đón khách đến văn phòng', en: 'Role-Play: Showing a Client Around' },
      subtitle: { vi: 'Chào đón David, chỉ phòng họp và khu pha trà', en: 'Welcome David and guide him around the office' },
      goal: {
        vi: 'Tự tin dẫn một vị khách nước ngoài đi từ sảnh lễ tân vào phòng họp.',
        en: 'Confidently guide a visiting client from reception to the meeting room.',
      },
      intro: {
        vi: 'Vị khách David lần đầu ghé công ty bạn để họp. Bạn ra sảnh đón anh ấy, chỉ phòng họp và chỗ nghỉ tay lấy nước nhé. Chạy Role-Play rồi tự chấm điểm Tuần 5 nào!',
        en: 'David is visiting your office for the first time. Greet him at reception and guide him smoothly!',
      },
      vocab: [
        { en: 'have a seat', ipa: '/hæv ə siːt/', vi: 'mời ngồi', example: 'Please have a seat.' },
        { en: 'right this way', ipa: '/raɪt ðɪs weɪ/', vi: 'mời đi lối này', example: 'Right this way, please.' },
      ],
      patterns: [
        {
          en: 'Please follow me. Right this way.',
          vi: 'Mời bạn đi theo mình. Lối này nhé.',
          note: { vi: 'Cụm cực chuyên nghiệp khi tiếp khách ở văn phòng.', en: 'Polished and welcoming when hosting visitors.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giọng chào đón ấm áp',
          tip: {
            vi: 'Nói chậm rãi, rõ chữ ở "Welcome to our office!" và "Please have a seat."',
            en: 'Keep a warm, unhurried pace on "Welcome to our office!" and "Please have a seat."',
          },
          example: 'Welcome! Right this way, please.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Hi! I have a meeting here today. Where is Meeting Room B?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Welcome to our office! It is on the third floor.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Great, thank you. And is there a restroom nearby?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Yes! Go straight past the elevator and turn left.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành trọn vẹn hội thoại Role-Play với David.', en: 'Finish the full Role-Play dialogue with David.' },
        { vi: 'Chấm điểm Tuần 5 để mở khóa Tuần 6 — Kể chuyện quá khứ nhé!', en: 'Score your Week 5 rubric to unlock Week 6!' },
      ],
      voicePromptEn: 'Welcome to our office! Meeting Room B is on the third floor. Please follow me. The restroom is next to the elevator.',
      voicePromptVi: 'Chào mừng đến văn phòng! Phòng họp B ở tầng 3. Mời đi theo mình. Nhà vệ sinh cạnh thang máy.',
      nextDayTeaser: {
        vi: 'Tuần 6: Bắt đầu kể chuyện quá khứ — Hôm qua và Cuối tuần vừa rồi bạn đã làm gì!',
        en: 'Week 6: Talking about the past — Yesterday & Last Weekend!',
      },
      rolePlay: {
        scenario: {
          vi: 'Khách hàng David mới đến quầy lễ tân công ty bạn lần đầu. Bạn tiếp đón và chỉ đường giúp anh ấy.',
          en: 'Client David just arrived at your reception for the first time. Welcome and guide him.',
        },
        partnerName: 'David',
        lines: [
          {
            speaker: 'partner',
            en: 'Hello! I have a meeting with your team today. Where is Meeting Room B?',
            vi: 'Xin chào! Hôm nay tôi có buổi họp với nhóm bạn. Phòng họp B ở đâu vậy?',
          },
          {
            speaker: 'learner',
            en: 'Welcome to our office! Meeting Room B is on the third floor.',
            vi: 'Chào mừng đến văn phòng tụi mình! Phòng họp B ở tầng 3 ạ.',
            hint: { vi: 'Chào mừng + nói số tầng (on the third floor)', en: 'Welcome him + state the floor' },
          },
          {
            speaker: 'partner',
            en: 'Thanks! Can I use the restroom first?',
            vi: 'Cảm ơn nhé! Tôi dùng nhà vệ sinh trước được không?',
          },
          {
            speaker: 'learner',
            en: 'Of course! Go straight and turn left. It is next to the elevator.',
            vi: 'Được chứ ạ! Đi thẳng rồi rẽ trái. Nó nằm ngay cạnh thang máy.',
            hint: { vi: 'Chỉ 2 bước: Go straight + turn left + next to...', en: 'Give 2 steps + landmark' },
          },
          {
            speaker: 'partner',
            en: 'Got it! And where can I grab a glass of water?',
            vi: 'Tôi hiểu rồi! Còn tôi lấy một ly nước ở đâu nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'The pantry is opposite Meeting Room B. Please follow me!',
            vi: 'Khu pha trà ở đối diện Phòng họp B. Mời anh đi theo mình nhé!',
            hint: { vi: 'Chỉ khu pantry + mời đi theo', en: 'Point out the pantry + invite him to follow' },
          },
        ],
      },
    },
  ],
});

const WEEK_6 = buildWeekLessons({
  weekNumber: 6,
  level: 'Level A0',
  weekTitleVi: 'Chuyện Quá Khứ — Hôm qua & Cuối tuần trước',
  weekTitleEn: 'My Past — Yesterday & Last Weekend',
  days: [
    {
      dayNumber: 1,
      slug: 'past-regular-verbs',
      title: { vi: 'Kể việc ở nhà cuối tuần trước (-ed)', en: 'Talking About Home Activities (-ed)' },
      subtitle: { vi: 'Stayed at home, watched TV, cooked dinner, cleaned my room', en: 'Stayed at home, watched TV, cooked dinner, cleaned my room' },
      goal: {
        vi: 'Kể lại 6 hoạt động quen thuộc trong quá khứ bằng động từ thêm -ed cực dễ nhớ.',
        en: 'Describe 6 everyday past activities using regular -ed verbs.',
      },
      intro: {
        vi: 'Chào bạn sang Tuần 6 — cột mốc cực vui vì từ hôm nay bạn sẽ kể được chuyện ĐÃ XẢY RA hôm qua và cuối tuần rồi! Ngày 1 mình làm quen nhóm động từ ngoan nhất: chỉ cần thêm đuôi -ed.',
        en: 'Welcome to Week 6! Starting today, you can talk about yesterday and last weekend using simple -ed past verbs.',
      },
      vocab: [
        { en: 'stayed at home', ipa: '/steɪd æt hoʊm/', vi: 'đã ở nhà', example: 'I stayed at home on Sunday.' },
        { en: 'watched TV', ipa: '/wɑːtʃt ˌtiːˈviː/', vi: 'đã xem TV', example: 'I watched TV last night.' },
        { en: 'cooked dinner', ipa: '/kʊkt ˈdɪn.ɚ/', vi: 'đã nấu bữa tối', example: 'I cooked dinner for my family.' },
        { en: 'cleaned my room', ipa: '/kliːnd maɪ ruːm/', vi: 'đã dọn phòng', example: 'I cleaned my room in the morning.' },
        { en: 'listened to music', ipa: '/ˈlɪs.ənd tuː ˈmjuː.zɪk/', vi: 'đã nghe nhạc', example: 'I listened to music and relaxed.' },
        { en: 'studied English', ipa: '/ˈstʌd.id ˈɪŋ.ɡlɪʃ/', vi: 'đã học tiếng Anh', example: 'I studied English for 20 minutes.' },
      ],
      patterns: [
        {
          en: 'Yesterday, I [verb-ed].',
          vi: 'Hôm qua, mình đã [làm gì đó].',
          note: { vi: 'Cực đơn giản: mọi chủ ngữ (I/you/he/she) đều dùng chung dạng -ed!', en: 'Super easy: every subject uses the exact same -ed form!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Đuôi -ed đọc /t/ hay /d/',
          tip: {
            vi: 'Đừng bao giờ đọc "watched" thành "oắt-chịt"! Watched (/wɑːtʃt/) và cooked (/kʊkt/) chỉ bật âm /t/ gọn ở cuối thôi.',
            en: 'Keep -ed crisp: watched (/wɑːtʃt/) and cooked (/kʊkt/) end in a light /t/, never an extra syllable.',
          },
          example: 'watched /t/ · cooked /t/ · stayed /d/',
        },
      ],
      audioLines: [
        'Yesterday, I stayed at home.',
        'I cleaned my room in the morning.',
        'In the afternoon, I studied English.',
        'I cooked dinner and watched TV.',
        'Before bed, I listened to music.',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lần, để ý âm đuôi -ed gọn nhẹ của watched và cooked.', en: 'Listen twice and notice the crisp /t/ endings on watched and cooked.' },
        { vi: 'Thu âm kể 3 việc bạn thật sự đã làm tối qua hoặc cuối tuần rồi.', en: 'Record 3 real things you did last night or last weekend.' },
      ],
      voicePromptEn: 'Yesterday, I stayed at home. I cooked dinner, watched TV, and studied English.',
      voicePromptVi: 'Hôm qua mình ở nhà. Mình nấu bữa tối, xem TV và học tiếng Anh.',
      nextDayTeaser: {
        vi: 'Ngày 2: 6 cụm động từ đi chơi cực phổ biến trong quá khứ (went, had, saw, bought)!',
        en: 'Day 2: 6 popular going-out past verbs (went, had, saw, bought)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'past-irregular-verbs',
      title: { vi: 'Kể chuyện đi chơi & gặp bạn bè', en: 'Going Out & Meeting Friends (Irregular Past)' },
      subtitle: { vi: 'Went shopping, went to a café, had dinner, saw my friends, bought food', en: 'Went, had, saw, visited & bought' },
      goal: {
        vi: 'Nhớ tự nhiên 5 động từ bất quy tắc hay dùng nhất: went, had, saw, bought và cụm visited my parents.',
        en: 'Use the 5 most frequent irregular past phrases naturally.',
      },
      intro: {
        vi: 'Khi đi ra ngoài chơi, bạn sẽ gặp mấy động từ biến hình quen thuộc: go → went, have → had, see → saw, buy → bought. Đừng học bảng 100 từ vội, chỉ cần thuộc cả cụm như "went to a café" là bật miệng nói được ngay!',
        en: 'Learn irregular verbs in real chunks like "went to a café" and "had dinner" so they roll off your tongue automatically.',
      },
      vocab: [
        { en: 'went shopping', ipa: '/went ˈʃɑː.pɪŋ/', vi: 'đã đi mua sắm', example: 'I went shopping on Saturday.' },
        { en: 'went to a café', ipa: '/went tuː ə kæˈfeɪ/', vi: 'đã đi quán cà phê', example: 'I went to a café with Mai.' },
        { en: 'had dinner with my family', ipa: '/hæd ˈdɪn.ɚ/', vi: 'đã ăn tối với gia đình', example: 'We had dinner together.' },
        { en: 'saw my friends', ipa: '/sɑː maɪ frendz/', vi: 'đã gặp bạn bè', example: 'I saw my old friends.' },
        { en: 'visited my parents', ipa: '/ˈvɪz.ɪ.t̬ɪd/', vi: 'đã thăm bố mẹ', example: 'I visited my parents on Sunday.' },
        { en: 'bought some food', ipa: '/bɑːt sʌm fuːd/', vi: 'đã mua ít đồ ăn', example: 'I bought some food at the market.' },
      ],
      patterns: [
        {
          en: 'On Saturday, I went to [place] and saw [people].',
          vi: 'Thứ Bảy mình đã đi [đâu] và gặp [ai].',
          note: { vi: 'Nối 2 hành động bằng "and" giúp câu kể tự nhiên hơn hẳn.', en: 'Link two past actions with "and" for smooth flow.' },
        },
      ],
      pronunciation: [
        {
          sound: 'visited /ˈvɪz.ɪ.t̬ɪd/',
          tip: {
            vi: 'Vì visit kết thúc bằng âm /t/, nên visited đọc thêm 1 nhịp là VI-zi-tid. Còn bought đọc gọn là /bɑːt/, không đọc gh nhé!',
            en: 'Visited adds a syllable (-tid); bought has silent gh (/bɑːt/).',
          },
          example: 'visited · bought · went · saw',
        },
      ],
      audioLines: [
        'On Saturday, I went shopping with my sister.',
        'We bought some food and went to a café.',
        'In the evening, I saw my friends.',
        'On Sunday, I visited my parents.',
        'We had dinner with my family at home.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm bài kiểm tra nghe hiểu nhỏ bên dưới.', en: 'Listen and complete the comprehension check below.' },
        { vi: 'Thu âm kể 2 nơi bạn đã đi và 1 người bạn đã gặp gần đây.', en: 'Record 2 places you went and 1 person you saw recently.' },
      ],
      voicePromptEn: 'On Saturday, I went to a café and saw my friends. On Sunday, I visited my parents and had dinner with my family.',
      voicePromptVi: 'Thứ Bảy mình đi quán cà phê và gặp bạn bè. Chủ nhật mình thăm bố mẹ và ăn tối cùng gia đình.',
      nextDayTeaser: {
        vi: 'Ngày 3: Gắn mốc thời gian quá khứ (yesterday morning, last night, last weekend)!',
        en: 'Day 3: Add past time markers (yesterday morning, last night, last weekend)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại đoạn trên và kiểm tra xem bạn bắt đúng chi tiết chưa nhé:', en: 'Check what you caught from the audio:' },
        items: [
          {
            id: 'w6d2-q1',
            question: { vi: 'Người nói đã đi đâu vào Chủ nhật?', en: 'What did the speaker do on Sunday?' },
            options: ['Đi mua sắm với bạn', 'Thăm bố mẹ và ăn tối cùng gia đình', 'Ở nhà xem TV cả ngày'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "On Sunday, I visited my parents. We had dinner with my family."', en: 'On Sunday, they visited their parents and had dinner together.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'past-time-markers',
      title: { vi: 'Các mốc thời gian quá khứ', en: 'Past Time Markers' },
      subtitle: { vi: 'Yesterday morning, last night, on Saturday, last weekend', en: 'Yesterday morning, last night, on Saturday, last weekend' },
      goal: {
        vi: 'Đặt đúng mốc thời gian ở đầu hoặc cuối câu để câu chuyện quá khứ thật rõ ràng.',
        en: 'Place past time markers smoothly at the start or end of sentences.',
      },
      intro: {
        vi: 'Người Việt mình hay nhầm "last evening" thay vì "last night", hoặc quên "on" trước các thứ. Hôm nay mình chỉnh gọn 5 cụm thời gian chuẩn Mỹ để bạn kể chuyện cực mượt nhé!',
        en: 'Avoid common mix-ups like "last evening" — master 5 natural US past time markers today.',
      },
      vocab: [
        { en: 'yesterday morning', ipa: '/ˈjes.tɚ.deɪ ˈmɔːr.nɪŋ/', vi: 'sáng hôm qua', example: 'Yesterday morning, I worked at home.' },
        { en: 'last night', ipa: '/læst naɪt/', vi: 'tối hôm qua', example: 'I watched a movie last night.' },
        { en: 'on Saturday', ipa: '/ɑːn ˈsæt̬.ɚ.deɪ/', vi: 'vào thứ Bảy', example: 'On Saturday, I went shopping.' },
        { en: 'on Sunday', ipa: '/ɑːn ˈsʌn.deɪ/', vi: 'vào Chủ nhật', example: 'I rested on Sunday.' },
        { en: 'last weekend', ipa: '/læst ˈwiːk.end/', vi: 'cuối tuần trước', example: 'Last weekend was great!' },
      ],
      patterns: [
        {
          en: 'Last weekend, I [past action].',
          vi: 'Cuối tuần trước, mình đã [làm gì].',
          note: { vi: 'Không dùng "in/on" trước yesterday và last (nói thẳng last night, last weekend).', en: 'Never use in/on before yesterday or last.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nối âm last night',
          tip: {
            vi: 'Khi nói nhanh last night, âm /t/ ở cuối last thả nhẹ đi thành "las-night" cho tự nhiên.',
            en: 'Soften the /t/ in last night so it flows smoothly.',
          },
          example: 'last night · last weekend',
        },
      ],
      audioLines: [
        'Yesterday morning, I had coffee at home.',
        'Last night, I cooked dinner and called my mom.',
        'On Saturday, I went to a café.',
        'On Sunday, I cleaned my room.',
        'Last weekend was really relaxing!',
      ],
      missionSteps: [
        { vi: 'Nhại theo 5 câu, nhớ KHÔNG thêm giới từ trước last night / yesterday.', en: 'Shadow all 5 sentences—no "in/on" before yesterday or last!' },
        { vi: 'Thu âm kể 3 mốc thời gian: last night, on Saturday, on Sunday.', en: 'Record 3 time slots: last night, on Saturday, on Sunday.' },
      ],
      voicePromptEn: 'Last night, I watched TV. On Saturday, I went to a café. On Sunday, I stayed at home.',
      voicePromptVi: 'Tối qua mình xem TV. Thứ Bảy mình đi quán cà phê. Chủ nhật mình ở nhà.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cách hỏi bạn bè cuối tuần vừa rồi đi đâu, làm gì với "What did you do?"!',
        en: 'Day 4: Asking friends about their weekend with "What did you do?"!',
      },
    },
    {
      dayNumber: 4,
      slug: 'past-questions-did',
      title: { vi: 'Hỏi thăm cuối tuần bằng "Did you…?"', en: 'Asking About the Weekend (Did you…?)' },
      subtitle: { vi: 'What did you do? Where did you go? Who did you see? How was your weekend?', en: 'What did you do? Where did you go? How was your weekend?' },
      goal: {
        vi: 'Đặt câu hỏi quá khứ chuẩn ngữ pháp với "did + động từ nguyên mẫu".',
        en: 'Ask natural past questions using did + base verb.',
      },
      intro: {
        vi: 'Mẹo nhỏ để nhớ suốt đời: trong câu hỏi đã có anh trợ lý "did" gánh thì quá khứ rồi, nên động từ chính quay về nguyên mẫu nhé! (What did you DO? Where did you GO?)',
        en: 'One golden rule: once "did" carries the past tense, the main verb stays simple (Where did you GO?).',
      },
      vocab: [
        { en: 'What did you do?', ipa: '/wʌt dɪd juː duː/', vi: 'Bạn đã làm gì thế?', example: 'What did you do last weekend?' },
        { en: 'Where did you go?', ipa: '/wer dɪd juː ɡoʊ/', vi: 'Bạn đã đi đâu thế?', example: 'Where did you go on Saturday?' },
        { en: 'Who did you see?', ipa: '/huː dɪd juː siː/', vi: 'Bạn đã gặp ai?', example: 'Who did you see at the café?' },
        { en: 'How was your weekend?', ipa: '/haʊ wʌz jʊr ˈwiːk.end/', vi: 'Cuối tuần của bạn thế nào?', example: 'It was great!' },
      ],
      patterns: [
        {
          en: 'Did you [base verb]?',
          vi: 'Bạn có [làm gì] không?',
          note: { vi: 'Trả lời gọn: Yes, I did. / No, I didn\'t.', en: 'Short answers: Yes, I did. / No, I didn\'t.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nối âm did you → /ˈdɪdʒu/',
          tip: {
            vi: 'Người Mỹ hay nối "did you" nghe mềm như "đít-du" hoặc "đi-du". Tập nghe quen tai nhé!',
            en: 'In natural US speech, "did you" blends smoothly into /ˈdɪdʒə/.',
          },
          example: 'What did you do? · Where did you go?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Hi! How was your weekend?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'It was great, thanks! How about you?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'What did you do on Saturday?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'I went to a café and saw my friends.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Did you cook dinner on Sunday?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Yes, I did! I cooked for my family.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chú ý cách nối âm "did you".', en: 'Listen to the dialogue and notice how "did you" links together.' },
        { vi: 'Tập hỏi to cả 4 câu hỏi quá khứ, sau đó tự trả lời luôn.', en: 'Ask all 4 past questions aloud and answer them yourself.' },
      ],
      voicePromptEn: 'How was your weekend? What did you do on Saturday? Where did you go? Did you have fun?',
      voicePromptVi: 'Cuối tuần bạn sao? Thứ Bảy bạn làm gì? Bạn đã đi đâu? Có vui không?',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn bài kể chuyện "Cuối tuần vừa rồi của mình" dài 1 phút!',
        en: 'Day 5: Tell your full "My Last Weekend" story!',
      },
    },
    {
      dayNumber: 5,
      slug: 'my-last-weekend-story',
      title: { vi: 'Bài kể chuyện: Cuối tuần vừa rồi của mình', en: 'My Last Weekend Story' },
      subtitle: { vi: 'Ghép Thứ Bảy + Chủ nhật + cảm nhận thành đoạn kể 6 câu', en: 'Combine Saturday, Sunday, and your feeling into one story' },
      goal: {
        vi: 'Kể liền mạch câu chuyện cuối tuần trước trong 45–60 giây không cần nhìn chữ.',
        en: 'Tell a smooth 45–60 second story about your last weekend without notes.',
      },
      intro: {
        vi: 'Tới sáng thứ Hai ở công ty, câu hỏi phổ biến nhất thế giới là "How was your weekend?". Hôm nay mình sẽ ráp cho bạn một bài kể hoàn chỉnh theo công thức: Cảm nhận chung → Thứ Bảy → Chủ nhật → Kết!',
        en: 'Monday’s #1 small-talk question is "How was your weekend?". Today you’ll build your own 4-part story.',
      },
      vocab: [
        { en: 'relaxing', ipa: '/rɪˈlæk.sɪŋ/', vi: 'thư giãn, dễ chịu', example: 'My weekend was very relaxing.' },
        { en: 'busy', ipa: '/ˈbɪz.i/', vi: 'bận rộn', example: 'Saturday was a bit busy.' },
        { en: 'had a great time', ipa: '/hæd ə ɡreɪt taɪm/', vi: 'đã có khoảng thời gian tuyệt vời', example: 'I had a great time with my family.' },
      ],
      patterns: [
        {
          en: 'Last weekend was [great / relaxing]. On Saturday, I… On Sunday, I…',
          vi: 'Cuối tuần trước rất [tuyệt / thư giãn]. Thứ Bảy mình… Chủ nhật mình…',
          note: { vi: 'Khung 3 bước siêu dễ nhớ cho mọi câu chuyện cuối tuần.', en: 'An effortless 3-step storytelling frame.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp kể chuyện tự nhiên',
          tip: {
            vi: 'Đọc hơi nhấn ở các từ nối thời gian (On SATurday… On SUNday…) để người nghe theo mạch cực dễ.',
            en: 'Slightly lift your voice on time transitions: On SATurday… On SUNday…',
          },
          example: 'On Saturday, I went… On Sunday, I stayed…',
        },
      ],
      audioLines: [
        'Last weekend was really relaxing for me.',
        'On Saturday morning, I cleaned my room and studied English.',
        'In the afternoon, I went to a café and saw my friends.',
        'On Sunday, I visited my parents and bought some fresh food.',
        'We cooked dinner together and watched TV at night.',
        'I had a great time and felt ready for Monday!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lượt, rồi nhại theo nối liền cả 6 câu.', en: 'Listen twice, then shadow all 6 sentences smoothly.' },
        { vi: 'Thay bằng lịch trình thật cuối tuần vừa rồi của bạn và thu âm 1 lượt không nhìn chữ!', en: 'Swap in your real weekend details and record in one take without reading!' },
      ],
      voicePromptEn: 'Last weekend was really relaxing. On Saturday, I went to a café and saw my friends. On Sunday, I stayed at home, cooked dinner, and studied English.',
      voicePromptVi: 'Cuối tuần trước thật thư giãn. Thứ Bảy mình đi cà phê gặp bạn. Chủ nhật mình ở nhà nấu tối và học tiếng Anh.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh kể chuyện quá khứ dưới áp lực 4 giây!',
        en: 'Day 6: Past-tense speed drill under 4 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'past-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Kể chuyện quá khứ', en: 'Speed Drill: Yesterday & Last Weekend' },
      subtitle: { vi: 'Chuyển nhanh sang thì quá khứ không quên -ed và went/had/saw', en: 'Switch into past tense instantly without freezing' },
      goal: {
        vi: 'Nghe câu hỏi quá khứ và bật câu trả lời đúng thì trong vòng 4 giây.',
        en: 'Answer 6 past-tense questions accurately within 4 seconds each.',
      },
      intro: {
        vi: 'Lúc học thì nhớ, nhưng lúc bị hỏi thật lại hay quên chuyển "go" thành "went"! Bài Speed Drill hôm nay sẽ giúp miệng bạn bật đúng động từ quá khứ một cách hoàn toàn tự động.',
        en: 'It’s easy to forget "went" when someone asks fast! Today’s Speed Drill makes past verbs automatic.',
      },
      vocab: [
        { en: 'pretty good', ipa: '/ˈprɪt̬.i ɡʊd/', vi: 'khá tốt / khá vui', example: 'It was pretty good!' },
        { en: 'nothing special', ipa: '/ˈnʌθ.ɪŋ ˈspeʃ.əl/', vi: 'không có gì đặc biệt', example: 'Nothing special, I just stayed home.' },
      ],
      patterns: [
        {
          en: 'I just [past verb].',
          vi: 'Mình chỉ [làm gì đó] thôi.',
          note: { vi: 'Dùng rất tự nhiên khi cuối tuần bạn chỉ nghỉ ngơi nhẹ nhàng.', en: 'Super natural for chill weekends.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Phân biệt âm quá khứ',
          tip: {
            vi: 'Đọc rõ went (khác want), had (khác have) và stayed (có /d/ cuối).',
            en: 'Keep went, had, and stayed distinct from present tense.',
          },
          example: 'I went · I had · I stayed',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'How was your weekend?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'What did you do on Saturday?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Did you go anywhere on Sunday?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Who did you have dinner with last night?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Did you watch TV or listen to music?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Chạy 2 vòng Speed Q&A Drill bên dưới, tập trung bật đúng went / had / saw / -ed.', en: 'Run 2 rounds of the Speed Drill, nailing every past verb.' },
        { vi: 'Thu âm trả lời nối tiếp 3 câu hỏi bất kỳ không ngập ngừng.', en: 'Record answers to any 3 prompts back to back.' },
      ],
      voicePromptEn: 'It was pretty good! On Saturday I went shopping. On Sunday I stayed at home and had dinner with my family.',
      voicePromptVi: 'Khá vui đấy! Thứ Bảy mình đi mua sắm. Chủ nhật mình ở nhà ăn tối cùng gia đình.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai trò chuyện sáng thứ Hai ở khu pha cà phê cùng đồng nghiệp!',
        en: 'Day 7: Monday morning coffee chat role-play!',
      },
      speedDrill: [
        {
          id: 'w6-sd-1',
          promptEn: 'Morning! How was your weekend?',
          promptVi: 'Chào buổi sáng! Cuối tuần của bạn thế nào?',
          sampleAnswerEn: 'It was great, thanks! Very relaxing.',
          sampleAnswerVi: 'Rất tuyệt, cảm ơn bạn! Rất thư giãn.',
          targetSeconds: 3,
        },
        {
          id: 'w6-sd-2',
          promptEn: 'What did you do on Saturday?',
          promptVi: 'Thứ Bảy bạn đã làm gì?',
          sampleAnswerEn: 'I went to a café and saw my friends.',
          sampleAnswerVi: 'Mình đi quán cà phê và gặp bạn bè.',
          targetSeconds: 4,
        },
        {
          id: 'w6-sd-3',
          promptEn: 'Did you visit your parents on Sunday?',
          promptVi: 'Chủ nhật bạn có thăm bố mẹ không?',
          sampleAnswerEn: 'Yes, I did. We had dinner together.',
          sampleAnswerVi: 'Có chứ. Tụi mình ăn tối cùng nhau.',
          targetSeconds: 4,
        },
        {
          id: 'w6-sd-4',
          promptEn: 'What did you do last night?',
          promptVi: 'Tối qua bạn đã làm gì?',
          sampleAnswerEn: 'I cooked dinner and studied English.',
          sampleAnswerVi: 'Mình nấu bữa tối và học tiếng Anh.',
          targetSeconds: 4,
        },
        {
          id: 'w6-sd-5',
          promptEn: 'Did you buy anything new?',
          promptVi: 'Bạn có mua gì mới không?',
          sampleAnswerEn: 'Yes, I bought some food and a new notebook.',
          sampleAnswerVi: 'Có, mình mua ít đồ ăn và một quyển sổ mới.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'monday-morning-catchup',
      title: { vi: 'Đóng vai: Trò chuyện sáng Thứ Hai', en: 'Role-Play: Monday Morning Catch-Up' },
      subtitle: { vi: 'Kể chuyện cuối tuần & hỏi thăm ngược lại đồng nghiệp Tom', en: 'Share your weekend & ask Tom about his' },
      goal: {
        vi: 'Trò chuyện tự nhiên sáng thứ Hai: vừa kể chuyện mình, vừa hỏi ngược lại đồng nghiệp.',
        en: 'Hold a natural Monday catch-up chat—both sharing and asking back.',
      },
      intro: {
        vi: 'Sáng thứ Hai gặp đồng nghiệp Tom ở khu pha cà phê! Hôm nay bạn hãy nhập vai hỏi thăm cuối tuần qua lại thật tự nhiên, rồi tự chấm điểm hoàn thành nửa chặng đường Level A0 nhé!',
        en: 'It’s Monday morning by the coffee machine with your colleague Tom. Chat about your weekend and celebrate finishing half of Level A0!',
      },
      vocab: [
        { en: 'sounds nice', ipa: '/saʊndz naɪs/', vi: 'nghe thích quá / nghe hay đấy', example: 'Oh, that sounds nice!' },
        { en: 'how about you', ipa: '/haʊ əˈbaʊt juː/', vi: 'còn bạn thì sao?', example: 'I stayed home. How about you?' },
      ],
      patterns: [
        {
          en: 'That sounds nice! How about you?',
          vi: 'Nghe hay quá! Còn bạn thì sao?',
          note: { vi: 'Câu phản ứng giúp cuộc trò chuyện kéo dài cực tự nhiên.', en: 'Keeps the conversation flowing warmly.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngữ điệu hào hứng',
          tip: {
            vi: 'Đọc "That sounds NICE!" có độ nhấn vui vẻ để người đối diện cảm thấy bạn thật sự lắng nghe.',
            en: 'Give "That sounds NICE!" an upbeat tone to show genuine interest.',
          },
          example: 'Oh, that sounds nice!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tom', text: 'Good morning! How was your weekend?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Morning, Tom! It was really relaxing. How about you?' },
        { speaker: 'A', speakerLabel: 'Tom', text: 'Pretty good! What did you do on Saturday?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'I went to a café and saw my friends. On Sunday, I visited my parents.' },
        { speaker: 'A', speakerLabel: 'Tom', text: 'That sounds nice! Did you cook dinner?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Yes, I did! We had a great time together.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài Interactive Role-Play cùng Tom.', en: 'Finish the Interactive Role-Play with Tom.' },
        { vi: 'Tự chấm điểm Tuần 6 — bạn đã đi được nửa chặng Level A0 rồi đấy!', en: 'Score Week 6 — you are halfway through Level A0!' },
      ],
      voicePromptEn: 'Morning, Tom! My weekend was really relaxing. On Saturday I went to a café. On Sunday I visited my parents. How about you?',
      voicePromptVi: 'Chào buổi sáng Tom! Cuối tuần mình rất thư giãn. Thứ Bảy đi cà phê, Chủ nhật thăm bố mẹ. Còn bạn sao?',
      nextDayTeaser: {
        vi: 'Tuần 7: Nhờ vả lịch sự & Xin phép ở văn phòng (Can you…? / Can I…?)!',
        en: 'Week 7: Polite Office Requests & Permission (Can you…? / Can I…?)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Sáng thứ Hai ở khu pantry văn phòng, bạn và đồng nghiệp Tom vừa pha cà phê vừa hỏi thăm cuối tuần của nhau.',
          en: 'Monday morning in the office pantry—you and colleague Tom chat about your weekend over coffee.',
        },
        partnerName: 'Tom',
        lines: [
          {
            speaker: 'partner',
            en: 'Good morning! How was your weekend?',
            vi: 'Chào buổi sáng! Cuối tuần của bạn thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Morning, Tom! It was really relaxing. How about you?',
            vi: 'Chào Tom! Cuối tuần mình rất thư giãn. Còn bạn thì sao?',
            hint: { vi: 'Trả lời cảm nhận + hỏi lại How about you?', en: 'Share how it was + ask back' },
          },
          {
            speaker: 'partner',
            en: 'Mine was great, I played football on Saturday. What did you do?',
            vi: 'Mình vui lắm, thứ Bảy mình đi đá bóng. Bạn đã làm gì?',
          },
          {
            speaker: 'learner',
            en: 'On Saturday, I went to a café and saw my friends.',
            vi: 'Thứ Bảy mình đi quán cà phê và gặp bạn bè.',
            hint: { vi: 'Kể việc Thứ Bảy dùng thì quá khứ', en: 'Share Saturday using past tense' },
          },
          {
            speaker: 'partner',
            en: 'Nice! And what about Sunday?',
            vi: 'Tuyệt! Thế còn Chủ nhật thì sao?',
          },
          {
            speaker: 'learner',
            en: 'On Sunday, I visited my parents and cooked dinner at home.',
            vi: 'Chủ nhật mình thăm bố mẹ và nấu cơm tối ở nhà.',
            hint: { vi: 'Kể 1–2 việc ngày Chủ nhật', en: 'Share 1–2 Sunday activities' },
          },
          {
            speaker: 'partner',
            en: 'That sounds lovely! Have a great Monday!',
            vi: 'Nghe thật ấm áp! Chúc bạn thứ Hai làm việc tốt nhé!',
          },
          {
            speaker: 'learner',
            en: 'Thanks, Tom! You too!',
            vi: 'Cảm ơn Tom! Bạn cũng vậy nhé!',
          },
        ],
      },
    },
  ],
});

export const WEEKS_4_TO_6: LessonDay[] = [...WEEK_4, ...WEEK_5, ...WEEK_6];
