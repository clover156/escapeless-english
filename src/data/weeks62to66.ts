import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_62 = buildWeekLessons({
  weekNumber: 62,
  level: 'Level A1→A2',
  weekTitleVi: 'Ngân hàng & Tiền bạc',
  weekTitleEn: 'Banking, Payments & ATMs',
  days: [
    {
      dayNumber: 1,
      slug: 'bank-account-basics',
      title: { vi: 'Mở tài khoản & Giao dịch tại quầy ngân hàng', en: 'At the Bank Counter & Account Basics' },
      subtitle: { vi: 'account, deposit, withdraw, balance, ID', en: 'Handle basic bank counter requests' },
      goal: {
        vi: 'Nói được nhu cầu gửi tiền, rút tiền, kiểm tra số dư hoặc mở tài khoản tại quầy ngân hàng.',
        en: 'Request deposits, withdrawals, balance checks, or account opening at a bank.',
      },
      intro: {
        vi: 'Ra ngân hàng ở nước ngoài không hề đáng sợ nếu bạn nắm 5 từ khóa cốt lõi hôm nay: account, deposit, withdraw, balance và ID.',
        en: 'Visiting a bank abroad is easy once you know 5 core words: account, deposit, withdraw, balance, and ID.',
      },
      vocab: [
        { en: 'account', ipa: '/əˈkaʊnt/', vi: 'tài khoản', example: 'I would like to open a checking account.' },
        { en: 'deposit', ipa: '/dɪˈpɑː.zɪt/', vi: 'gửi tiền vào', example: 'I want to deposit 200 dollars into my account.' },
        { en: 'withdraw', ipa: '/wɪðˈdrɑː/', vi: 'rút tiền', example: 'Can I withdraw cash at this counter?' },
        { en: 'balance', ipa: '/ˈbæl.əns/', vi: 'số dư tài khoản', example: 'Could I check my account balance?' },
        { en: 'ID', ipa: '/ˌaɪˈdiː/', vi: 'giấy tờ tùy thân (hộ chiếu / CCCD)', example: 'May I see your photo ID, please?' },
      ],
      patterns: [
        {
          en: "I'd like to [deposit this cash] into my [checking account], please.",
          vi: 'Tôi muốn [nộp số tiền mặt này] vào [tài khoản thanh toán] ạ.',
        },
        {
          en: 'Could I check my [account balance]?',
          vi: 'Tôi có thể kiểm tra [số dư tài khoản] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'deposit /dɪˈpɑː.zɪt/ · withdraw /wɪðˈdrɑː/',
          tip: {
            vi: 'Deposit nhấn âm 2 PO: đi-PÁ-zịt. Withdraw nhấn âm 2 DRAW: uýt-DRÓ.',
            en: 'Stress POS in de-POS-it and DRAW in with-DRAW.',
          },
          example: 'account · deposit · withdraw · balance',
        },
      ],
      audioLines: [
        'Good morning! How can I help you at the bank today?',
        "Hi, I'd like to deposit 300 dollars into my checking account.",
        'Sure! May I see your photo ID and bank card, please?',
        'Here you go. Also, could I check my current balance?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu tại quầy giao dịch.', en: 'Listen to the 4 bank counter lines.' },
        { vi: 'Thu âm câu yêu cầu gửi tiền hoặc kiểm tra số dư.', en: 'Record asking to deposit money or check your balance.' },
      ],
      voicePromptEn: "Hi, I'd like to deposit 300 dollars into my account, and could I check my balance?",
      voicePromptVi: 'Chào bạn, tôi muốn nộp 300 đô vào tài khoản, và tôi kiểm tra số dư được không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hướng dẫn rút tiền ở cây ATM & báo lỗi thẻ!', en: 'Day 2: ATM & card issue listening!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại tại quầy ngân hàng và chọn đáp án đúng.', en: 'Listen and choose what the customer wants to do.' },
        items: [
          {
            id: 'w62d1-q1',
            question: { vi: 'Khách hàng muốn nộp bao nhiêu tiền vào tài khoản?', en: 'How much does the customer want to deposit?' },
            options: ['200 đô', '300 đô', '500 đô'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I\'d like to deposit 300 dollars into my checking account."', en: '300 dollars.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'atm-card-issues-listening',
      title: { vi: 'Nghe sâu: Cây ATM & Sự cố thẻ ngân hàng', en: 'Deep Listening: ATMs & Card Problems' },
      subtitle: { vi: 'PIN, receipt, declined, transaction fee', en: 'Understand ATM prompts and card errors' },
      goal: {
        vi: 'Nghe hiểu thông báo ở cây ATM và giải thích khi thẻ bị từ chối hoặc nuốt thẻ.',
        en: 'Understand ATM steps and explain card issues clearly.',
      },
      intro: {
        vi: 'Thẻ bị từ chối (declined) hay quên mã PIN khi đi nước ngoài sẽ xử lý thế nào? Luyện nghe tình huống gọi tổng đài ngân hàng hôm nay nhé!',
        en: 'Practice listening to a bank support call when a card is declined at an ATM.',
      },
      vocab: [
        { en: 'PIN', ipa: '/pɪn/', vi: 'mã PIN thẻ', example: 'Please enter your four-digit PIN.' },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'biên lai / hóa đơn', example: 'Would you like a printed receipt?' },
        { en: 'declined', ipa: '/dɪˈklaɪnd/', vi: 'bị từ chối', example: 'My debit card was declined at the ATM.' },
        { en: 'fee', ipa: '/fiː/', vi: 'phí giao dịch', example: 'Is there an ATM withdrawal fee?' },
      ],
      patterns: [
        {
          en: 'My [card was declined] at the ATM, even though I entered the right PIN.',
          vi: '[Thẻ của tôi bị từ chối] ở cây ATM dù tôi đã nhập đúng mã PIN.',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt /rɪˈsiːt/ · declined /dɪˈklaɪnd/',
          tip: {
            vi: 'Chữ "p" trong receipt hoàn toàn CÂM: đọc là ri-SIIT (không đọc "ri-xíp").',
            en: 'The "p" in receipt is silent: say re-CEIT (/rɪˈsiːt/).',
          },
          example: 'PIN · receipt · declined · fee',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'City Bank support, how can I help you?' },
        { speaker: 'B', text: 'Hi, my debit card was just declined at an ATM near the airport.' },
        { speaker: 'A', text: 'Let me check. Oh, our system blocked it for security because you are traveling.' },
        { speaker: 'B', text: 'I see! Can you unlock it now? I need to withdraw 100 dollars.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi hiểu bài.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'My debit card was declined at the ATM. Could you unlock it so I can withdraw cash?',
      voicePromptVi: 'Thẻ ghi nợ của tôi bị từ chối ở cây ATM. Bạn mở khóa giúp để tôi rút tiền mặt được không?',
      nextDayTeaser: { vi: 'Ngày 3: Chuyển khoản & Thanh toán bằng thẻ/tiền mặt!', en: 'Day 3: Transfers & card/cash payments!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi hỗ trợ thẻ và chọn đáp án đúng.', en: 'Listen to the bank support call and choose the right answers.' },
        items: [
          {
            id: 'w62d2-q1',
            question: { vi: 'Tại sao thẻ của khách hàng bị khóa?', en: 'Why was the customer’s card blocked?' },
            options: ['Nhập sai mã PIN 3 lần', 'Hệ thống khóa bảo mật vì khách đang đi du lịch', 'Tài khoản hết tiền'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "our system blocked it for security because you are traveling."', en: 'Security block while traveling.' },
          },
          {
            id: 'w62d2-q2',
            question: { vi: 'Khách hàng cần rút bao nhiêu tiền?', en: 'How much does the customer need to withdraw?' },
            options: ['50 đô', '100 đô', '300 đô'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I need to withdraw 100 dollars."', en: '100 dollars.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'transfers-and-payments',
      title: { vi: 'Chuyển khoản, Đổi tiền & Thanh toán hóa đơn', en: 'Transfers, Exchange & Bill Payments' },
      subtitle: { vi: 'transfer, exchange rate, tap to pay, split the bill', en: 'Handle everyday payments smoothly' },
      goal: {
        vi: 'Hỏi được tỷ giá đổi tiền, cách chuyển khoản hoặc thanh toán chạm thẻ/tiền mặt.',
        en: 'Ask about exchange rates, bank transfers, and card payments.',
      },
      intro: {
        vi: 'Từ quầy đổi tiền ở sân bay đến quán cà phê chỉ nhận thẻ (cashless), những cụm từ hôm nay giúp bạn thanh toán cực mượt!',
        en: 'From currency exchange counters to tap-to-pay cafés, master everyday payment phrases today!',
      },
      vocab: [
        { en: 'transfer', ipa: '/ˈtræns.fɚ/', vi: 'chuyển khoản', example: 'I will transfer the money to you tonight.' },
        { en: 'exchange rate', ipa: '/ɪksˈtʃeɪndʒ reɪt/', vi: 'tỷ giá hối đoái', example: 'What is today’s exchange rate for US dollars?' },
        { en: 'tap to pay', ipa: '/tæp tə peɪ/', vi: 'chạm thẻ để thanh toán', example: 'You can tap to pay with your phone or card.' },
      ],
      patterns: [
        {
          en: 'What is the [exchange rate] today? Do you charge any [fee]?',
          vi: '[Tỷ giá] hôm nay là bao nhiêu? Bên mình có thu [phí] không?',
        },
        {
          en: 'Can I [tap to pay] by card, or is it cash only?',
          vi: 'Tôi [chạm thẻ thanh toán] được không, hay chỉ nhận tiền mặt?',
        },
      ],
      pronunciation: [
        {
          sound: 'exchange /ɪksˈtʃeɪndʒ/ · transfer /ˈtræns.fɚ/',
          tip: {
            vi: 'Exchange nhấn âm 2 CHANGE: iks-CHÊINJ.',
            en: 'Stress CHANGE in ex-CHANGE.',
          },
          example: 'transfer · exchange rate · tap to pay',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, what is today’s exchange rate from dollars to euros?' },
        { speaker: 'B', text: 'It is 0.92 euros per dollar, with no service fee over 100 dollars.' },
        { speaker: 'A', text: 'Great, I would like to exchange 200 dollars, please.' },
        { speaker: 'B', text: 'Sure, you can tap to pay or use cash.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại đổi tiền và trả lời câu hỏi.', en: 'Listen to the currency exchange dialogue and answer the quiz.' },
        { vi: 'Thu âm câu hỏi tỷ giá và cách thanh toán.', en: 'Record asking for the exchange rate and payment method.' },
      ],
      voicePromptEn: 'What is today’s exchange rate? Can I tap to pay by card, or is it cash only?',
      voicePromptVi: 'Tỷ giá hôm nay là bao nhiêu ạ? Tôi chạm thẻ thanh toán được không, hay chỉ nhận tiền mặt?',
      nextDayTeaser: { vi: 'Ngày 4: Báo mất thẻ & Hỏi giao dịch lạ trong sao kê!', en: 'Day 4: Reporting a lost card & unknown charges!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn điều kiện để được miễn phí dịch vụ đổi tiền.', en: 'Listen and choose when there is no service fee.' },
        items: [
          {
            id: 'w62d3-q1',
            question: { vi: 'Khi nào khách được miễn phí dịch vụ?', en: 'When is there no service fee?' },
            options: ['Khi đổi trên 100 đô', 'Khi trả bằng tiền mặt', 'Khi có thẻ ngân hàng nội địa'],
            correctIndex: 0,
            explanation: { vi: 'Audio nói: "with no service fee over 100 dollars."', en: 'Over 100 dollars.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'lost-card-unknown-charge',
      title: { vi: 'Báo mất thẻ & Kiểm tra giao dịch lạ', en: 'Reporting a Lost Card & Unknown Charges' },
      subtitle: { vi: 'freeze my card, unauthorized charge, replace', en: 'Protect your bank account quickly' },
      goal: {
        vi: 'Biết cách yêu cầu khóa thẻ khẩn cấp và hỏi về một khoản trừ tiền lạ.',
        en: 'Ask to freeze a lost card and report an unrecognized charge.',
      },
      intro: {
        vi: 'Nếu lỡ làm rơi ví hay thấy tin nhắn trừ tiền lạ, biết cách nói "Please freeze my card" ngay lập tức sẽ giúp bạn bảo vệ tài khoản!',
        en: 'If you ever lose your wallet or spot a strange charge, "Please freeze my card" protects you right away.',
      },
      vocab: [
        { en: 'freeze', ipa: '/friːz/', vi: 'tạm khóa (thẻ)', example: 'Please freeze my credit card immediately.' },
        { en: 'replace', ipa: '/rɪˈpleɪs/', vi: 'cấp lại / thay thế', example: 'How long does it take to replace a lost card?' },
        { en: 'charge', ipa: '/tʃɑːrdʒ/', vi: 'khoản tính phí / trừ tiền', example: 'I see a 45-dollar charge I do not recognize.' },
      ],
      patterns: [
        {
          en: 'I lost my [debit card]. Could you please [freeze it] and send a replacement?',
          vi: 'Tôi làm mất [thẻ ghi nợ] rồi. Bạn [khóa thẻ] và cấp lại thẻ mới giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'freeze /friːz/ · replace /rɪˈpleɪs/',
          tip: {
            vi: 'Freeze kết thúc bằng âm /z/ rung: FRIIZ. Replace nhấn âm 2 PLACE: ri-PLÊIS.',
            en: 'Voice the final /z/ in freeze; stress PLACE in re-PLACE.',
          },
          example: 'freeze · replace · charge',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello, I think I lost my credit card this morning.' },
        { speaker: 'B', text: 'I can freeze it right now for you. Did you see any strange charges?' },
        { speaker: 'A', text: 'No, the balance looks normal. How long to replace the card?' },
        { speaker: 'B', text: 'It takes about five business days to arrive by mail.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại báo mất thẻ và trả lời câu hỏi.', en: 'Listen to the lost card call and answer the quiz.' },
      ],
      voicePromptEn: 'I lost my credit card this morning. Could you please freeze it and replace it?',
      voicePromptVi: 'Sáng nay tôi làm mất thẻ tín dụng rồi. Bạn khóa thẻ và cấp lại giúp tôi được không?',
      nextDayTeaser: { vi: 'Ngày 5: Nối câu hoàn chỉnh giao dịch ngân hàng!', en: 'Day 5: Complete banking conversation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thời gian nhận lại thẻ mới.', en: 'Listen and choose how long it takes to get a replacement card.' },
        items: [
          {
            id: 'w62d4-q1',
            question: { vi: 'Mất bao lâu để nhận được thẻ mới qua đường bưu điện?', en: 'How long does the replacement card take to arrive?' },
            options: ['2 ngày làm việc', '5 ngày làm việc', '2 tuần'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "It takes about five business days to arrive by mail."', en: 'About five business days.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-banking-request',
      title: { vi: 'Nối câu: Trình bày yêu cầu ngân hàng mạch lạc', en: 'Connected Speech: Clear Banking Requests' },
      subtitle: { vi: 'Chào → Nêu giao dịch → Hỏi phí/tỷ giá → Xác nhận biên lai', en: '4-step bank visit flow' },
      goal: {
        vi: 'Tự tin thực hiện trọn vẹn một lượt giao dịch ngân hàng bằng tiếng Anh.',
        en: 'Deliver a complete 4-sentence banking request clearly.',
      },
      intro: {
        vi: 'Ghép các câu hỏi số dư, chuyển khoản và biên lai thành một đoạn nói liền mạch!',
        en: 'Combine balance checks, transfers, and receipts into one smooth speech block!',
      },
      vocab: [
        { en: 'checking account', ipa: '/ˈtʃek.ɪŋ əˈkaʊnt/', vi: 'tài khoản thanh toán', example: 'Please take it from my checking account.' },
      ],
      patterns: [
        {
          en: "Hello, I'd like to [withdraw 100 dollars]. Is there any [fee]? Could I get a [receipt], please?",
          vi: 'Xin chào, tôi muốn [rút 100 đô]. Có mất [phí] không ạ? Cho tôi xin [biên lai] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'checking account',
          tip: {
            vi: 'Nối checking‿account nhẹ nhàng, nhấn âm COUNT ở a-COUNT.',
            en: 'Link checking‿account smoothly and stress COUNT.',
          },
          example: 'checking account · receipt · balance',
        },
      ],
      audioLines: [
        "Good morning! I'd like to deposit 250 dollars into my checking account.",
        'Here is my photo ID and my debit card.',
        'Could you also check my current balance for me?',
        'Yes, I would like a printed receipt, please. Thank you!',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm trọn vẹn đoạn giao dịch 4 câu.', en: 'Listen and record your 4-sentence bank request.' },
      ],
      voicePromptEn: "I'd like to deposit 250 dollars into my checking account. Could I get a printed receipt, please?",
      voicePromptVi: 'Tôi muốn nộp 250 đô vào tài khoản thanh toán. Cho tôi xin biên lai in giấy nhé?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ngân hàng & thanh toán!', en: 'Day 6: Banking Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week62-drill',
      title: { vi: 'Phản xạ nhanh Ngân hàng & Tiền bạc', en: 'Speed Drill: Banking & Payments' },
      subtitle: { vi: 'Bật câu deposit, declined, exchange rate, freeze trong 4–5 giây', en: '4-second banking reflexes' },
      goal: {
        vi: 'Phản xạ tức thì trong các tình huống tại quầy ngân hàng, ATM và thanh toán.',
        en: 'Respond rapidly in bank, ATM, and payment situations.',
      },
      intro: {
        vi: '4 tình huống ngân hàng thực tế — bật câu trả lời ngay!',
        en: '4 real banking prompts—answer right away!',
      },
      vocab: [
        { en: 'cash only', ipa: '/kæʃ ˈoʊn.li/', vi: 'chỉ nhận tiền mặt', example: 'Sorry, this booth is cash only.' },
      ],
      patterns: [
        {
          en: "I'd like to [withdraw / deposit / check my balance].",
          vi: 'Tôi muốn [rút tiền / nộp tiền / kiểm tra số dư].',
        },
      ],
      pronunciation: [
        {
          sound: 'cash only /kæʃ ˈoʊn.li/',
          tip: {
            vi: 'Giữ âm /ʃ/ rõ ở cash trước khi nối sang only.',
            en: 'Keep /ʃ/ clear in cash before only.',
          },
          example: 'cash only · receipt · declined · freeze',
        },
      ],
      audioLines: [
        'Would you like a receipt? — Yes, please!',
        'My card was declined. Could you check my account?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'My card was declined at the ATM. Could you check my account balance?',
      voicePromptVi: 'Thẻ của tôi bị từ chối ở cây ATM. Bạn kiểm tra số dư tài khoản giúp tôi được không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giao dịch tại quầy ngân hàng!', en: 'Day 7: Bank Counter Role-Play!' },
      speedDrill: [
        { id: 'w62-sd1', promptEn: 'Tell the teller you want to check your account balance.', promptVi: 'Nói với giao dịch viên là bạn muốn kiểm tra số dư tài khoản.', sampleAnswerEn: 'Could I check my account balance, please?', sampleAnswerVi: 'Cho tôi kiểm tra số dư tài khoản được không ạ?', targetSeconds: 4 },
        { id: 'w62-sd2', promptEn: 'Ask about today’s exchange rate for US dollars.', promptVi: 'Hỏi tỷ giá đô la Mỹ hôm nay là bao nhiêu.', sampleAnswerEn: 'What is today’s exchange rate for US dollars?', sampleAnswerVi: 'Tỷ giá đô la Mỹ hôm nay là bao nhiêu ạ?', targetSeconds: 5 },
        { id: 'w62-sd3', promptEn: 'Report that your card was declined at the ATM.', promptVi: 'Báo thẻ của bạn vừa bị từ chối ở cây ATM.', sampleAnswerEn: 'My card was just declined at the ATM.', sampleAnswerVi: 'Thẻ của tôi vừa bị từ chối ở cây ATM.', targetSeconds: 4 },
        { id: 'w62-sd4', promptEn: 'Ask to freeze your lost credit card.', promptVi: 'Yêu cầu khóa thẻ tín dụng bị mất.', sampleAnswerEn: 'I lost my card. Please freeze it right away!', sampleAnswerVi: 'Tôi bị mất thẻ rồi. Làm ơn khóa thẻ ngay giúp tôi!', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week62-roleplay',
      title: { vi: 'Nhập vai: Giao dịch tại quầy ngân hàng', en: 'Role-Play: At the Bank Counter' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng giao dịch viên Daniel', en: '4-turn dialogue with bank teller Daniel' },
      goal: {
        vi: 'Thực hiện giao dịch nộp/rút tiền, hỏi phí và xin biên lai hoàn chỉnh.',
        en: 'Complete a deposit/withdrawal, ask about fees, and request a receipt.',
      },
      intro: {
        vi: 'Đến quầy giao dịch gặp nhân viên Daniel để nộp tiền vào tài khoản và kiểm tra số dư nhé!',
        en: 'Visit bank teller Daniel to deposit cash and check your balance!',
      },
      vocab: [
        { en: 'all set', ipa: '/ɔːl set/', vi: 'xong xuôi cả rồi', example: 'You are all set! Have a great day.' },
      ],
      patterns: [
        {
          en: "I'd like to [deposit 200 dollars]. Is there any fee? Could I get a receipt?",
          vi: 'Tôi muốn [nộp 200 đô]. Có mất phí không? Cho tôi xin biên lai nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'all set /ɔːl set/',
          tip: {
            vi: 'Đọc rõ âm /l/ ở all và âm /t/ ở set.',
            en: 'Keep /l/ in all and final /t/ in set clear.',
          },
          example: 'all set · deposit · receipt · balance',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning! Welcome to Metro Bank. How can I help you?' },
        { speaker: 'B', text: "Hi, I'd like to deposit 200 dollars into my checking account." },
        { speaker: 'A', text: 'Sure, may I see your photo ID? And would you like a receipt?' },
        { speaker: 'B', text: 'Here is my ID. Yes, please give me a printed receipt and my new balance.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Daniel và tự đánh giá.', en: 'Complete the role-play with Daniel and self-rate.' },
      ],
      voicePromptEn: "I'd like to deposit 200 dollars into my checking account. Could I get a printed receipt?",
      voicePromptVi: 'Tôi muốn nộp 200 đô vào tài khoản thanh toán. Cho tôi xin biên lai in giấy nhé?',
      nextDayTeaser: { vi: 'Tuần 63: Bưu điện & Giao nhận hàng!', en: 'Week 63: Post Office & Package Delivery!' },
      rolePlay: {
        scenario: { vi: 'Nộp tiền và kiểm tra số dư tại quầy ngân hàng với Daniel.', en: 'Depositing cash and checking your balance with teller Daniel.' },
        partnerName: 'Daniel',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Good morning! How can I help you at Metro Bank today?', vi: 'Chào buổi sáng! Hôm nay Metro Bank giúp gì được cho bạn ạ?' },
          { speaker: 'learner', en: "Hi, I'd like to deposit 200 dollars into my checking account.", vi: 'Chào bạn, tôi muốn nộp 200 đô vào tài khoản thanh toán.' },
          { speaker: 'partner', en: 'Of course! May I see your photo ID? Do you need a printed receipt?', vi: 'Vâng ạ! Cho tôi xem giấy tờ tùy thân nhé? Bạn có cần biên lai in giấy không?' },
          { speaker: 'learner', en: 'Here is my ID. Yes, I would like a receipt and my current balance, please.', vi: 'Giấy tờ của tôi đây. Có ạ, cho tôi xin biên lai và số dư hiện tại nhé.' },
        ],
      },
      rubricCriteria: [
        { id: 'w62-c1', label: { vi: 'Nêu rõ giao dịch bằng deposit / checking account', en: 'Stated transaction clearly using deposit / checking account' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi giao dịch.', en: 'Self-assess clarity during the bank transaction.' }, maxPoints: 5 },
        { id: 'w62-c2', label: { vi: 'Hỏi xin biên lai (receipt) & số dư (balance) lịch sự', en: 'Requested receipt & balance politely' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi giao dịch.', en: 'Self-assess clarity during the bank transaction.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_63 = buildWeekLessons({
  weekNumber: 63,
  level: 'Level A1→A2',
  weekTitleVi: 'Bưu điện & Giao nhận hàng',
  weekTitleEn: 'Post Office & Package Delivery',
  days: [
    {
      dayNumber: 1,
      slug: 'sending-packages-post-office',
      title: { vi: 'Gửi bưu kiện & Chọn dịch vụ chuyển phát', en: 'Sending Packages at the Post Office' },
      subtitle: { vi: 'package, shipping, standard, express, fragile', en: 'Ship packages and choose delivery speed' },
      goal: {
        vi: 'Hỏi giá cước gửi hàng, chọn giao thường hay giao nhanh và báo hàng dễ vỡ.',
        en: 'Ask for shipping rates, choose standard or express delivery, and mark fragile items.',
      },
      intro: {
        vi: 'Đi gửi bưu kiện hay gửi đồ cho người thân/khách hàng bằng tiếng Anh chỉ cần 5 từ khóa cực dễ nhớ hôm nay!',
        en: 'Shipping a package at the post office is simple with today’s 5 essential words!',
      },
      vocab: [
        { en: 'package', ipa: '/ˈpæk.ɪdʒ/', vi: 'bưu kiện / gói hàng', example: 'I would like to send this package to Seattle.' },
        { en: 'express', ipa: '/ɪkˈspres/', vi: 'chuyển phát nhanh', example: 'How much is express shipping?' },
        { en: 'standard', ipa: '/ˈstæn.dɚd/', vi: 'giao hàng tiêu chuẩn', example: 'Standard shipping takes three to five days.' },
        { en: 'fragile', ipa: '/ˈfrædʒ.əl/', vi: 'dễ vỡ', example: 'There is glass inside—it is fragile.' },
        { en: 'tracking number', ipa: '/ˈtræk.ɪŋ ˈnʌm.bɚ/', vi: 'mã vận đơn theo dõi', example: 'Does this come with a tracking number?' },
      ],
      patterns: [
        {
          en: "I'd like to send this package to [Chicago]. How much is [express shipping]?",
          vi: 'Tôi muốn gửi gói hàng này đến [Chicago]. [Chuyển phát nhanh] hết bao nhiêu tiền?',
        },
      ],
      pronunciation: [
        {
          sound: 'fragile /ˈfrædʒ.əl/ · package /ˈpæk.ɪdʒ/',
          tip: {
            vi: 'Trong tiếng Anh Mỹ, fragile đọc là FRÁ-giồ (nhấn âm 1). Package đọc PÁ-kịj.',
            en: 'In US English, say FRA-gile (/ˈfrædʒ.əl/) and PACK-age.',
          },
          example: 'package · express · standard · fragile · tracking number',
        },
      ],
      audioLines: [
        "Hi, I'd like to send this package to Boston. It is fragile.",
        'Sure! Would you like standard or express shipping?',
        'How long does standard shipping take?',
        'About four days, and it includes a tracking number.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu tại bưu điện.', en: 'Listen to the 4 post office lines.' },
        { vi: 'Thu âm câu hỏi gửi hàng và chọn gói vận chuyển.', en: 'Record asking to ship a package and choosing delivery speed.' },
      ],
      voicePromptEn: "I'd like to send this package to Boston. Does standard shipping include a tracking number?",
      voicePromptVi: 'Tôi muốn gửi gói hàng này đi Boston. Giao tiêu chuẩn có kèm mã vận đơn theo dõi không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe shipper gọi giao hàng & hẹn giờ nhận!', en: 'Day 2: Delivery driver phone call listening!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại tại bưu điện và chọn thời gian giao hàng tiêu chuẩn.', en: 'Listen and choose how long standard shipping takes.' },
        items: [
          {
            id: 'w63d1-q1',
            question: { vi: 'Giao hàng tiêu chuẩn mất khoảng bao lâu?', en: 'How long does standard shipping take?' },
            options: ['1–2 ngày', 'Khoảng 4 ngày', '10 ngày'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "About four days, and it includes a tracking number."', en: 'About four days.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'delivery-driver-listening',
      title: { vi: 'Nghe sâu: Cuộc gọi giao hàng & Ký nhận', en: 'Deep Listening: Delivery Calls & Drop-Offs' },
      subtitle: { vi: 'out for delivery, front desk, leave it at the door, sign for', en: 'Handle courier calls smoothly' },
      goal: {
        vi: 'Nghe hiểu cuộc gọi từ shipper và dặn chỗ để hàng khi bạn không có ở nhà.',
        en: 'Understand delivery driver calls and give clear drop-off instructions.',
      },
      intro: {
        vi: 'Shipper gọi tới báo đang đứng dưới sảnh mà bạn chưa về kịp thì dặn sao? Luyện nghe cuộc gọi giao hàng thực tế hôm nay nhé!',
        en: 'Practice handling a courier call when you are not home to sign for a package!',
      },
      vocab: [
        { en: 'leave it at the door', ipa: '/liːv ɪt æt ðə dɔːr/', vi: 'để hàng ở trước cửa', example: 'Could you leave it at the door, please?' },
        { en: 'front desk', ipa: '/frʌnt desk/', vi: 'quầy lễ tân / bảo vệ tòa nhà', example: 'Please drop it off at the front desk.' },
        { en: 'sign for', ipa: '/saɪn fɔːr/', vi: 'ký nhận', example: 'Do I need to sign for this parcel?' },
      ],
      patterns: [
        {
          en: 'I am not home right now. Could you [leave it at the front desk]?',
          vi: 'Hiện tại tôi không có ở nhà. Bạn [để hàng ở quầy lễ tân] giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'leave it at the door',
          tip: {
            vi: 'Nối mượt leave‿it‿at thành LII-vị-đẹt.',
            en: 'Link leave‿it‿at smoothly.',
          },
          example: 'leave it at the door · front desk · sign for',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello, I have a delivery for Minh. I am outside your building.' },
        { speaker: 'B', text: 'Oh, I am still at work! Do I need to sign for it?' },
        { speaker: 'A', text: 'No signature needed. Where should I leave the package?' },
        { speaker: 'B', text: 'Please leave it at the front desk with the security guard. Thanks!' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc gọi giao hàng và trả lời 2 câu hỏi kiểm tra.', en: 'Listen to the delivery call and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'I am not home right now. Could you please leave the package at the front desk?',
      voicePromptVi: 'Hiện tại tôi không có ở nhà. Bạn để gói hàng ở quầy lễ tân giúp tôi được không?',
      nextDayTeaser: { vi: 'Ngày 3: Theo dõi đơn hàng & Hỏi khi hàng giao trễ!', en: 'Day 3: Tracking packages & delayed deliveries!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi của shipper và chọn đáp án đúng.', en: 'Listen to the delivery call and choose the right answers.' },
        items: [
          {
            id: 'w63d2-q1',
            question: { vi: 'Gói hàng này có cần ký nhận không?', en: 'Does the package require a signature?' },
            options: ['Có, bắt buộc ký trực tiếp', 'Không cần ký nhận', 'Phải trả thêm tiền mặt'],
            correctIndex: 1,
            explanation: { vi: 'Shipper nói: "No signature needed."', en: 'No signature needed.' },
          },
          {
            id: 'w63d2-q2',
            question: { vi: 'Minh dặn shipper để hàng ở đâu?', en: 'Where does Minh ask the driver to leave the package?' },
            options: ['Trước cửa căn hộ', 'Ở quầy lễ tân với bảo vệ', 'Gửi nhà hàng xóm'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "Please leave it at the front desk with the security guard."', en: 'At the front desk with the security guard.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tracking-delayed-packages',
      title: { vi: 'Tra cứu mã vận đơn & Hỏi hàng giao trễ', en: 'Tracking Orders & Delayed Packages' },
      subtitle: { vi: 'in transit, delayed, estimated delivery, missing', en: 'Check order status and report missing parcels' },
      goal: {
        vi: 'Hỏi được tình trạng đơn hàng đang ở đâu hoặc báo khi hàng giao trễ/thất lạc.',
        en: 'Ask about shipment status or report a delayed or missing package.',
      },
      intro: {
        vi: 'Đặt hàng online mà quá ngày hẹn chưa thấy đâu? Dùng ngay các cụm từ tra cứu mã vận đơn hôm nay để hỏi tổng đài!',
        en: 'Package late or stuck in transit? Use today’s phrases to check your tracking number with support!',
      },
      vocab: [
        { en: 'in transit', ipa: '/ɪn ˈtræn.zɪt/', vi: 'đang trên đường vận chuyển', example: 'Your order is still in transit.' },
        { en: 'delayed', ipa: '/dɪˈleɪd/', vi: 'bị trễ / hoãn', example: 'The delivery was delayed due to rain.' },
        { en: 'missing', ipa: '/ˈmɪs.ɪŋ/', vi: 'bị thất lạc / thiếu', example: 'It says delivered, but my package is missing.' },
      ],
      patterns: [
        {
          en: 'My tracking number is [12345]. It says delivered, but [the box is missing].',
          vi: 'Mã vận đơn của tôi là [12345]. Hệ thống báo đã giao nhưng [tôi chưa nhận được hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'transit /ˈtræn.zɪt/ · delayed /dɪˈleɪd/',
          tip: {
            vi: 'Transit nhấn âm 1 TRAN: TRÉN-zịt. Delayed nhấn âm 2 LAY: đi-LÊID.',
            en: 'Stress TRAN in TRAN-sit and LAY in de-LAYED.',
          },
          example: 'in transit · delayed · missing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, I am calling about my order. My tracking number is 408-92.' },
        { speaker: 'B', text: 'Let me check… It looks like your package was delayed in transit.' },
        { speaker: 'A', text: 'Oh, when is the new estimated delivery date?' },
        { speaker: 'B', text: 'It should arrive by tomorrow afternoon before 5 p.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tra cứu đơn hàng và trả lời câu hỏi.', en: 'Listen and answer the tracking quiz.' },
      ],
      voicePromptEn: 'My tracking number is 408-92. When is the new estimated delivery date?',
      voicePromptVi: 'Mã vận đơn của tôi là 408-92. Ngày giao hàng dự kiến mới là khi nào ạ?',
      nextDayTeaser: { vi: 'Ngày 4: Đổi trả hàng & Báo hàng bị hỏng khi nhận!', en: 'Day 4: Returns & damaged items!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thời điểm đơn hàng dự kiến sẽ tới.', en: 'Listen and choose when the package should arrive.' },
        items: [
          {
            id: 'w63d3-q1',
            question: { vi: 'Đơn hàng dự kiến được giao khi nào?', en: 'When should the package arrive?' },
            options: ['Chiều nay trước 5 giờ', 'Chiều mai trước 5 giờ', 'Cuối tuần này'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "It should arrive by tomorrow afternoon before 5 p.m."', en: 'Tomorrow afternoon before 5 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'returns-damaged-packages',
      title: { vi: 'Đổi trả hàng & Báo hàng bị hư hỏng', en: 'Returning Items & Reporting Damage' },
      subtitle: { vi: 'return label, damaged, refund, exchange', en: 'Request returns or exchanges politely' },
      goal: {
        vi: 'Biết cách xin nhãn hoàn hàng (return label), đổi món mới hoặc hoàn tiền khi hàng bị lỗi.',
        en: 'Ask for a return label, exchange, or refund for damaged deliveries.',
      },
      intro: {
        vi: 'Mở hộp ra thấy hàng bị móp hoặc sai kích cỡ? Hôm nay bạn sẽ học cách nói rõ ràng để được đổi trả nhanh chóng!',
        en: 'Received a damaged or wrong item? Learn how to request a return label or refund clearly!',
      },
      vocab: [
        { en: 'damaged', ipa: '/ˈdæm.ɪdʒd/', vi: 'bị hư hỏng / móp méo', example: 'The mug arrived damaged.' },
        { en: 'return label', ipa: '/rɪˈtɝːn ˈleɪ.bəl/', vi: 'nhãn gửi trả hàng', example: 'Could you email me a free return label?' },
        { en: 'refund', ipa: '/ˈriː.fʌnd/', vi: 'hoàn tiền', example: 'I would like a full refund, please.' },
      ],
      patterns: [
        {
          en: 'The item arrived [damaged]. Could I get a [return label] and a [refund]?',
          vi: 'Món hàng giao tới bị [hư hỏng]. Tôi có thể xin [nhãn hoàn hàng] và [hoàn tiền] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'damaged /ˈdæm.ɪdʒd/ · refund /ˈriː.fʌnd/',
          tip: {
            vi: 'Damaged đọc ĐÉ-mịjd (2 âm tiết). Refund (danh từ) nhấn âm 1 RII-fănd.',
            en: 'Keep damaged to 2 syllables (DAM-aged); stress RE in RE-fund.',
          },
          example: 'damaged · return label · refund',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Customer care, how can I assist you?' },
        { speaker: 'B', text: 'Hi, my lamp arrived damaged this morning. The box was crushed.' },
        { speaker: 'A', text: 'I am so sorry! Would you like a replacement or a full refund?' },
        { speaker: 'B', text: 'A replacement, please. Could you email me a return label?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'My item arrived damaged. Could you send a replacement and email me a return label?',
      voicePromptVi: 'Hàng của tôi giao tới bị hỏng rồi. Bạn gửi cái thay thế và gửi email nhãn hoàn hàng cho tôi nhé?',
      nextDayTeaser: { vi: 'Ngày 5: Nối câu trọn vẹn tình huống gửi & nhận hàng!', en: 'Day 5: Full package & delivery practice!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án khách hàng lựa chọn.', en: 'Listen and choose what the customer wants.' },
        items: [
          {
            id: 'w63d4-q1',
            question: { vi: 'Khách hàng chọn đổi hàng mới hay hoàn tiền?', en: 'Does the customer want a replacement or a refund?' },
            options: ['Hoàn tiền 100%', 'Đổi một sản phẩm thay thế mới', 'Giữ lại và xin giảm giá'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "A replacement, please."', en: 'A replacement.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-post-office-speech',
      title: { vi: 'Nối câu: Gửi bưu kiện & Dặn giao hàng đầy đủ', en: 'Connected Speech: Full Shipping Request' },
      subtitle: { vi: 'Điểm đến → Tính chất hàng → Gói cước → Mã vận đơn', en: '4-step shipping request' },
      goal: {
        vi: 'Nói liền mạch 4 câu khi gửi hàng tại bưu điện hoặc trao đổi với đơn vị vận chuyển.',
        en: 'Deliver a complete 4-sentence shipping request smoothly.',
      },
      intro: {
        vi: 'Ghép toàn bộ từ vựng tuần 63 thành một lượt nói tự tin ở quầy bưu điện!',
        en: 'Combine this week’s vocabulary into one smooth post office request!',
      },
      vocab: [
        { en: 'bubble wrap', ipa: '/ˈbʌb.əl ræp/', vi: 'xốp bọc chống sốc', example: 'Do you sell bubble wrap here?' },
      ],
      patterns: [
        {
          en: "I'd like to send this package to […]. It is fragile. I prefer [standard shipping] with a tracking number.",
          vi: 'Tôi muốn gửi gói hàng này đi […]. Hàng dễ vỡ ạ. Tôi chọn [giao tiêu chuẩn] có mã vận đơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'bubble wrap /ˈbʌb.əl ræp/',
          tip: {
            vi: 'Chữ "w" trong wrap là âm CÂM: đọc RÉP.',
            en: 'The "w" in wrap is silent: say RAP.',
          },
          example: 'bubble wrap · fragile · tracking number',
        },
      ],
      audioLines: [
        "Hi, I'd like to send this package to Austin, Texas.",
        'There are ceramic cups inside, so it is fragile.',
        'I will go with standard shipping as long as it has a tracking number.',
        'Could I also get a printed receipt? Thank you!',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm phần yêu cầu gửi hàng 4 câu.', en: 'Listen and record your 4-sentence shipping request.' },
      ],
      voicePromptEn: "I'd like to send this package to Austin. It is fragile, and I'd like standard shipping with a tracking number.",
      voicePromptVi: 'Tôi muốn gửi gói hàng này đi Austin. Hàng dễ vỡ, tôi chọn giao tiêu chuẩn có mã vận đơn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill bưu điện & giao nhận!', en: 'Day 6: Post Office Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week63-drill',
      title: { vi: 'Phản xạ nhanh Bưu điện & Giao nhận hàng', en: 'Speed Drill: Post Office & Delivery' },
      subtitle: { vi: 'Bật câu tracking number, fragile, front desk, return label trong 4–5 giây', en: '4-second delivery reflexes' },
      goal: {
        vi: 'Phản xạ nhanh khi gửi hàng, dặn shipper hoặc hỏi đơn hàng trễ.',
        en: 'Respond rapidly in shipping, courier, and return situations.',
      },
      intro: {
        vi: '4 tình huống giao nhận hàng hay gặp — bật câu trả lời ngay!',
        en: '4 common shipping and delivery prompts—respond right away!',
      },
      vocab: [
        { en: 'doorbell', ipa: '/ˈdɔːr.bel/', vi: 'chuông cửa', example: 'Please ring the doorbell when you arrive.' },
      ],
      patterns: [
        {
          en: 'Please leave it at the [front desk / door].',
          vi: 'Vui lòng để hàng ở [quầy lễ tân / trước cửa].',
        },
      ],
      pronunciation: [
        {
          sound: 'doorbell /ˈdɔːr.bel/',
          tip: {
            vi: 'Nhấn âm 1 DOOR: ĐÓR-beo.',
            en: 'Stress DOOR in DOOR-bell.',
          },
          example: 'doorbell · fragile · tracking number',
        },
      ],
      audioLines: [
        'Please ring the doorbell and leave it at the door.',
        'Does this include a tracking number?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Please leave the package at the front desk. Does this include a tracking number?',
      voicePromptVi: 'Vui lòng để gói hàng ở quầy lễ tân. Gói này có kèm mã vận đơn không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gửi bưu kiện tại bưu điện!', en: 'Day 7: Post Office Role-Play!' },
      speedDrill: [
        { id: 'w63-sd1', promptEn: 'Tell the clerk your package has glass inside.', promptVi: 'Báo nhân viên bưu điện rằng gói hàng của bạn dễ vỡ.', sampleAnswerEn: 'It is fragile—there is glass inside.', sampleAnswerVi: 'Hàng dễ vỡ đấy ạ—bên trong có thủy tinh.', targetSeconds: 4 },
        { id: 'w63-sd2', promptEn: 'Ask if you get a tracking number.', promptVi: 'Hỏi xem có được cấp mã vận đơn theo dõi không.', sampleAnswerEn: 'Does this come with a tracking number?', sampleAnswerVi: 'Gói này có kèm mã vận đơn theo dõi không?', targetSeconds: 4 },
        { id: 'w63-sd3', promptEn: 'Tell the delivery driver to leave the box at the front desk.', promptVi: 'Dặn shipper để gói hàng ở quầy lễ tân.', sampleAnswerEn: 'Please leave it at the front desk!', sampleAnswerVi: 'Làm ơn để hàng ở quầy lễ tân giúp mình nhé!', targetSeconds: 4 },
        { id: 'w63-sd4', promptEn: 'Ask for a return label for a damaged item.', promptVi: 'Xin nhãn hoàn hàng cho món đồ bị hỏng.', sampleAnswerEn: 'My item arrived damaged. Could I get a return label?', sampleAnswerVi: 'Hàng của tôi bị hỏng rồi. Cho tôi xin nhãn hoàn hàng nhé?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week63-roleplay',
      title: { vi: 'Nhập vai: Gửi bưu kiện tại quầy bưu điện', en: 'Role-Play: At the Post Office' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng nhân viên bưu điện Claire', en: '4-turn dialogue with postal clerk Claire' },
      goal: {
        vi: 'Gửi bưu kiện, chọn tốc độ giao hàng, báo hàng dễ vỡ và hỏi mã vận đơn.',
        en: 'Ship a package, pick delivery speed, mention fragile items, and confirm tracking.',
      },
      intro: {
        vi: 'Mang gói quà thủy tinh ra bưu điện gặp nhân viên Claire để gửi cho bạn ở thành phố khác nhé!',
        en: 'Bring a fragile gift box to postal clerk Claire and ship it smoothly!',
      },
      vocab: [
        { en: 'sticker', ipa: '/ˈstɪk.ɚ/', vi: 'nhãn dán', example: 'I will put a fragile sticker on the box.' },
      ],
      patterns: [
        {
          en: "I'd like to send this package to […]. It is fragile. Does it come with a tracking number?",
          vi: 'Tôi muốn gửi gói hàng này tới […]. Hàng dễ vỡ ạ. Có kèm mã vận đơn không?',
        },
      ],
      pronunciation: [
        {
          sound: 'sticker /ˈstɪk.ɚ/',
          tip: {
            vi: 'Đọc rõ phụ âm đầu st- không thêm "ờ": STÍ-kờ.',
            en: 'Start cleanly with /st/ in STICK-er.',
          },
          example: 'sticker · fragile · express · tracking number',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Next in line! How can I help you today?' },
        { speaker: 'B', text: "Hi, I'd like to send this package to Denver. It is fragile." },
        { speaker: 'A', text: 'Got it, I will add a fragile sticker. Standard or express shipping?' },
        { speaker: 'B', text: 'Standard shipping, please. Does it come with a tracking number?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Claire và tự đánh giá.', en: 'Finish the role-play with Claire and self-rate.' },
      ],
      voicePromptEn: "I'd like to send this package to Denver. It is fragile, and I'd like standard shipping.",
      voicePromptVi: 'Tôi muốn gửi gói hàng này đi Denver. Hàng dễ vỡ, tôi chọn giao tiêu chuẩn ạ.',
      nextDayTeaser: { vi: 'Tuần 64: Lịch hẹn & Thay đổi kế hoạch!', en: 'Week 64: Rescheduling & Canceling Plans!' },
      rolePlay: {
        scenario: { vi: 'Gửi gói hàng dễ vỡ tại quầy bưu điện cùng nhân viên Claire.', en: 'Shipping a fragile package with postal clerk Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hello! How can I help you at the post office today?', vi: 'Xin chào! Hôm nay bưu điện giúp gì được cho bạn?' },
          { speaker: 'learner', en: "Hi, I'd like to send this package to Denver. It is fragile.", vi: 'Chào bạn, tôi muốn gửi gói hàng này đi Denver. Hàng dễ vỡ nhé.' },
          { speaker: 'partner', en: 'No problem, I will put a fragile sticker on it. Standard or express?', vi: 'Không vấn đề gì, tôi sẽ dán nhãn dễ vỡ lên. Bạn gửi thường hay gửi nhanh?' },
          { speaker: 'learner', en: 'Standard shipping, please. Does it come with a tracking number?', vi: 'Gửi thường thôi ạ. Gói này có kèm mã vận đơn theo dõi không?' },
        ],
      },
      rubricCriteria: [
        { id: 'w63-c1', label: { vi: 'Báo rõ điểm đến & hàng dễ vỡ (fragile)', en: 'Stated destination & fragile item clearly' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi giao tiếp.', en: 'Self-assess clarity at the post office.' }, maxPoints: 5 },
        { id: 'w63-c2', label: { vi: 'Chọn đúng gói giao & hỏi mã vận đơn (tracking number)', en: 'Chose shipping speed & asked for tracking number' }, description: { vi: 'Tự đánh giá mức độ rõ ràng khi giao tiếp.', en: 'Self-assess clarity at the post office.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_64 = buildWeekLessons({
  weekNumber: 64,
  level: 'Level A1→A2',
  weekTitleVi: 'Lịch hẹn & Thay đổi kế hoạch',
  weekTitleEn: 'Rescheduling & Canceling Plans',
  days: [
    {
      dayNumber: 1,
      slug: 'rescheduling-politely',
      title: { vi: 'Dời lịch hẹn khéo léo với đồng nghiệp & bạn bè', en: 'Rescheduling Plans Politely' },
      subtitle: { vi: 'push back, move to, rain check, free up', en: 'Move meetings or plans without awkwardness' },
      goal: {
        vi: 'Xin dời lịch họp hoặc hẹn cà phê sang ngày giờ mới thật tự nhiên, lịch sự.',
        en: 'Move a meeting or social plan to a new time smoothly and politely.',
      },
      intro: {
        vi: 'Thay đổi kế hoạch là chuyện bình thường—quan trọng là bạn báo sớm và đề xuất ngay 1–2 khung giờ mới!',
        en: 'Plans change! Always give early notice and offer 1–2 new time options.',
      },
      vocab: [
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'lùi lịch lại sau', example: 'Can we push back our call by 30 minutes?' },
        { en: 'rain check', ipa: '/ˈreɪn tʃek/', vi: 'hẹn dịp khác nhé', example: 'Can I take a rain check on dinner tonight?' },
        { en: 'conflict', ipa: '/ˈkɑːn.flɪkt/', vi: 'trùng lịch / xung đột giờ', example: 'I have a schedule conflict at 2 p.m.' },
        { en: 'open', ipa: '/ˈoʊ.pən/', vi: 'còn trống lịch', example: 'My Thursday afternoon is wide open.' },
      ],
      patterns: [
        {
          en: 'I have a schedule conflict at [2 p.m.]. Could we push it back to [3:30 p.m.]?',
          vi: 'Mình bị trùng lịch lúc [2 giờ chiều]. Mình lùi sang [3:30 chiều] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'conflict /ˈkɑːn.flɪkt/ · rain check /ˈreɪn tʃek/',
          tip: {
            vi: 'Conflict (danh từ) nhấn âm 1 CON: KÁN-flikt.',
            en: 'Stress CON in the noun CON-flict.',
          },
          example: 'push back · rain check · conflict · open',
        },
      ],
      audioLines: [
        'Hey Maya, I have a schedule conflict at 2 p.m. today.',
        'Could we push back our meeting to 3:30 p.m.?',
        'Let me check… 3:30 works! My afternoon is open after 3.',
        'Awesome, I will update the calendar invite right now.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu dời lịch họp.', en: 'Listen to the 4 rescheduling lines.' },
        { vi: 'Thu âm câu xin lùi lịch vì trùng giờ.', en: 'Record asking to push back a meeting due to a conflict.' },
      ],
      voicePromptEn: 'I have a schedule conflict at 2 p.m. Could we push back our meeting to 3:30?',
      voicePromptVi: 'Mình bị trùng lịch lúc 2 giờ chiều. Mình lùi cuộc họp sang 3:30 được không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tin nhắn thoại hủy hẹn & hẹn lại!', en: 'Day 2: Voicemail cancellation listening!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn giờ họp mới được thống nhất.', en: 'Listen and choose the new agreed meeting time.' },
        items: [
          {
            id: 'w64d1-q1',
            question: { vi: 'Hai người lùi cuộc họp sang mấy giờ?', en: 'What time do they push the meeting back to?' },
            options: ['2:30 chiều', '3:00 chiều', '3:30 chiều'],
            correctIndex: 2,
            explanation: { vi: 'Audio nói: "3:30 works! My afternoon is open after 3."', en: '3:30 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'canceling-voicemail-listening',
      title: { vi: 'Nghe sâu: Hủy lịch hẹn & Đề xuất ngày mới', en: 'Deep Listening: Canceling & Rebooking' },
      subtitle: { vi: 'cancel, short notice, make it, next week', en: 'Catch cancellation reasons and new dates' },
      goal: {
        vi: 'Nghe hiểu lý do hủy lịch gấp (short notice) và bắt đúng ngày giờ hẹn bù.',
        en: 'Catch reasons for last-minute cancellations and new proposed slots.',
      },
      intro: {
        vi: 'Khi đối tác hoặc bạn bè gọi hủy hẹn gấp, hãy lắng nghe kỹ 2 thông tin: họ có cần đặt lại lịch không và khi nào họ rảnh!',
        en: 'Listen closely for two things when someone cancels: why, and when they want to rebook!',
      },
      vocab: [
        { en: 'short notice', ipa: '/ʃɔːrt ˈnoʊ.tɪs/', vi: 'báo gấp / sát giờ', example: 'Sorry for the short notice!' },
        { en: 'make it', ipa: '/meɪk ɪt/', vi: 'đến được / tham gia được', example: 'I cannot make it to dinner tonight.' },
        { en: 'cancel', ipa: '/ˈkæn.səl/', vi: 'hủy bỏ', example: 'I need to cancel my Friday booking.' },
      ],
      patterns: [
        {
          en: 'Sorry for the short notice, but I cannot make it [tonight]. Can we do [Saturday] instead?',
          vi: 'Xin lỗi vì báo gấp, nhưng [tối nay] mình không tới được. Mình chuyển sang [thứ Bảy] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'cancel /ˈkæn.səl/ · notice /ˈnoʊ.tɪs/',
          tip: {
            vi: 'Cancel nhấn âm 1 CAN: KÉN-sồ. Notice nhấn âm 1 NO: NÂU-tịs.',
            en: 'Stress CAN in CAN-cel and NO in NO-tice.',
          },
          example: 'short notice · make it · cancel',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi Ben, sorry for the short notice, but I cannot make it to lunch today.' },
        { speaker: 'B', text: 'Oh no, is everything okay?' },
        { speaker: 'A', text: 'Yes, just an urgent client call. Can we take a rain check until Thursday?' },
        { speaker: 'B', text: 'Sure! Thursday at 12:30 works for me.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'Sorry for the short notice, but I cannot make it today. Can we do Thursday at 12:30 instead?',
      voicePromptVi: 'Xin lỗi vì báo gấp, nhưng hôm nay mình không tới được. Mình chuyển sang thứ Năm lúc 12:30 nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Xin lỗi khi đến muộn & báo giờ tới mới!', en: 'Day 3: Running late & sharing your ETA!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại hủy hẹn và chọn đáp án đúng.', en: 'Listen to the cancellation call and choose the right answers.' },
        items: [
          {
            id: 'w64d2-q1',
            question: { vi: 'Tại sao người A không thể đi ăn trưa hôm nay?', en: 'Why can’t Speaker A make it to lunch today?' },
            options: ['Bị cảm nhẹ', 'Có cuộc gọi gấp với khách hàng', 'Bị kẹt xe'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "just an urgent client call."', en: 'An urgent client call.' },
          },
          {
            id: 'w64d2-q2',
            question: { vi: 'Hai người hẹn ăn bù vào lúc nào?', en: 'When do they reschedule lunch for?' },
            options: ['Thứ Tư lúc 12:00', 'Thứ Năm lúc 12:30', 'Thứ Sáu lúc 1:00'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "Thursday at 12:30 works for me."', en: 'Thursday at 12:30.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'running-late-eta',
      title: { vi: 'Báo đến muộn & Hẹn giờ có mặt chính xác', en: 'Running Late & Sharing Your ETA' },
      subtitle: { vi: 'running late, stuck in traffic, on my way, 10 minutes', en: 'Give clear updates when delayed' },
      goal: {
        vi: 'Báo ngay cho người đang đợi biết bạn bị trễ bao lâu và lý do ngắn gọn.',
        en: 'Update someone clearly when you are running late and when you will arrive.',
      },
      intro: {
        vi: 'Đang kẹt xe mà đến trễ 10 phút? Nhắn hoặc gọi ngay 1 câu "I am running 10 minutes late" giúp người chờ đỡ sốt ruột hẳn!',
        en: 'Stuck in traffic? A quick "I am running 10 minutes late" shows respect for the other person’s time.',
      },
      vocab: [
        { en: 'running late', ipa: '/ˈrʌn.ɪŋ leɪt/', vi: 'đang bị trễ giờ', example: 'Sorry, I am running about 10 minutes late.' },
        { en: 'stuck in traffic', ipa: '/stʌk ɪn ˈtræf.ɪk/', vi: 'bị kẹt xe', example: 'I am stuck in traffic on Main Street.' },
        { en: 'on my way', ipa: '/ɑːn maɪ weɪ/', vi: 'đang trên đường tới', example: 'I am on my way now!' },
      ],
      patterns: [
        {
          en: 'So sorry, I am stuck in traffic and running [15 minutes] late. Please start without me!',
          vi: 'Xin lỗi quá, mình đang kẹt xe nên bị trễ [15 phút]. Mọi người cứ bắt đầu trước đi nhé!',
        },
      ],
      pronunciation: [
        {
          sound: 'traffic /ˈtræf.ɪk/ · stuck /stʌk/',
          tip: {
            vi: 'Traffic nhấn âm 1 TRA: TRÉ-fik (không đọc "tra-phít").',
            en: 'Stress TRAF in TRAF-fic.',
          },
          example: 'running late · stuck in traffic · on my way',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, are you close to the café?' },
        { speaker: 'B', text: 'Sorry, I am stuck in traffic! I am running about 10 minutes late.' },
        { speaker: 'A', text: 'No worries! Should I order your iced latte now?' },
        { speaker: 'B', text: 'Yes please, I am on my way and will be there by 10:15.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'Sorry, I am stuck in traffic and running 10 minutes late. I am on my way!',
      voicePromptVi: 'Xin lỗi, mình đang kẹt xe nên trễ 10 phút. Mình đang trên đường tới rồi!',
      nextDayTeaser: { vi: 'Ngày 4: Hủy đặt chỗ nhà hàng/khách sạn không mất phí!', en: 'Day 4: Canceling bookings & reservations!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn giờ người B dự kiến có mặt tại quán cà phê.', en: 'Listen and choose when Speaker B will arrive.' },
        items: [
          {
            id: 'w64d3-q1',
            question: { vi: 'Người B sẽ tới quán lúc mấy giờ?', en: 'What time will Speaker B arrive?' },
            options: ['10:05', '10:15', '10:30'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I will be there by 10:15."', en: 'By 10:15.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'canceling-reservations',
      title: { vi: 'Hủy đặt bàn / đặt phòng & Hỏi chính sách hoàn hủy', en: 'Canceling Bookings & Checking Policies' },
      subtitle: { vi: 'reservation, cancellation fee, full refund, modify', en: 'Cancel or modify bookings politely' },
      goal: {
        vi: 'Gọi điện hủy hoặc đổi ngày đặt bàn, đặt phòng và hỏi rõ phí hủy (nếu có).',
        en: 'Cancel or modify a reservation and ask about cancellation fees.',
      },
      intro: {
        vi: 'Thay đổi lịch du lịch hay hủy bàn ăn tối: biết hỏi "Is there a cancellation fee?" giúp bạn tránh mất tiền oan!',
        en: 'Always check "Is there a cancellation fee?" before canceling a hotel or dinner booking.',
      },
      vocab: [
        { en: 'reservation', ipa: '/ˌrez.ɚˈveɪ.ʃən/', vi: 'đặt chỗ trước', example: 'I have a reservation under the name Minh.' },
        { en: 'cancellation fee', ipa: '/ˌkæn.səlˈeɪ.ʃən fiː/', vi: 'phí hủy lịch', example: 'Is there a cancellation fee if I cancel today?' },
        { en: 'modify', ipa: '/ˈmɑː.dɪ.faɪ/', vi: 'chỉnh sửa / thay đổi', example: 'I would like to modify my check-in date.' },
      ],
      patterns: [
        {
          en: "I'd like to [cancel / modify] my reservation under [Minh]. Is there any cancellation fee?",
          vi: 'Tôi muốn [hủy / đổi] đặt chỗ dưới tên [Minh]. Có mất phí hủy không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'reservation /ˌrez.ɚˈveɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm 3 VAY: re-zờ-VÂY-shần.',
            en: 'Stress VAY in re-ser-VA-tion.',
          },
          example: 'reservation · cancellation fee · modify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Green Garden Hotel, how can I help you?' },
        { speaker: 'B', text: "Hi, I'd like to modify my reservation under Minh Nguyen." },
        { speaker: 'A', text: 'Sure! What dates would you like to change to?' },
        { speaker: 'B', text: 'From Friday to Saturday instead. Is there any fee for modifying?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: "I'd like to modify my reservation under Minh Nguyen from Friday to Saturday.",
      voicePromptVi: 'Tôi muốn đổi đặt phòng dưới tên Minh Nguyen từ thứ Sáu sang thứ Bảy.',
      nextDayTeaser: { vi: 'Ngày 5: Nối câu trọn vẹn khi báo đổi hoặc hủy kế hoạch!', en: 'Day 5: Complete plan change speech!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn yêu cầu của khách hàng với khách sạn.', en: 'Listen and choose what the guest asks the hotel to do.' },
        items: [
          {
            id: 'w64d4-q1',
            question: { vi: 'Khách hàng muốn làm gì với đặt phòng?', en: 'What does the guest want to do with the reservation?' },
            options: ['Hủy hoàn toàn', 'Đổi ngày nhận phòng từ thứ Sáu sang thứ Bảy', 'Đặt thêm một phòng nữa'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "modify my reservation… From Friday to Saturday instead."', en: 'Modify from Friday to Saturday.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-plan-change',
      title: { vi: 'Nối câu: Báo đổi kế hoạch rõ ràng & thiện chí', en: 'Connected Speech: Changing Plans Smoothly' },
      subtitle: { vi: 'Xin lỗi báo gấp → Lý do → Giờ mới → Xác nhận', en: '4-step plan change flow' },
      goal: {
        vi: 'Tự tin nói trọn vẹn 1 đoạn tin nhắn thoại xin dời lịch hẹn thật tự nhiên.',
        en: 'Deliver a polite, complete 4-sentence voice note to reschedule plans.',
      },
      intro: {
        vi: 'Ghép 4 bước đổi lịch thành 1 tin nhắn thoại ngắn gọn mà ai nghe cũng thấy dễ chịu!',
        en: 'Combine the 4 steps of rescheduling into one polite voice message!',
      },
      vocab: [
        { en: 'make up for it', ipa: '/meɪk ʌp fɔːr ɪt/', vi: 'bù đắp lại', example: 'Coffee is on me next time to make up for it!' },
      ],
      patterns: [
        {
          en: 'Sorry for the short notice! [Something came up], so can we push back [our meeting] to [Friday]?',
          vi: 'Xin lỗi vì báo gấp nhé! [Mình có việc đột xuất], nên mình lùi [buổi gặp] sang [thứ Sáu] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'make up for it',
          tip: {
            vi: 'Nối make‿up thành MÂY-kắp.',
            en: 'Link make‿up smoothly.',
          },
          example: 'make up for it · short notice · push back',
        },
      ],
      audioLines: [
        'Hi Sarah, sorry for the short notice!',
        'I have a schedule conflict tomorrow afternoon, so I cannot make it at 2 p.m.',
        'Could we push our coffee chat back to Friday at 10 a.m. instead?',
        'Coffee is on me to make up for it! Let me know if that works.',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm tin nhắn thoại xin đổi lịch 4 câu.', en: 'Listen and record your 4-sentence rescheduling voice note.' },
      ],
      voicePromptEn: 'Sorry for the short notice! I have a conflict at 2 p.m. Could we push it back to Friday at 10 a.m.?',
      voicePromptVi: 'Xin lỗi vì báo gấp! Mình bị trùng lịch lúc 2 giờ chiều. Mình lùi sang thứ Sáu lúc 10 giờ sáng được không?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill đổi lịch & báo trễ!', en: 'Day 6: Rescheduling Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week64-drill',
      title: { vi: 'Phản xạ nhanh Đổi lịch & Hủy kế hoạch', en: 'Speed Drill: Rescheduling & Delays' },
      subtitle: { vi: 'Bật câu push back, short notice, running late, reservation trong 4–5 giây', en: '4-second rescheduling reflexes' },
      goal: {
        vi: 'Phản xạ nhanh khi cần báo trễ, dời lịch hoặc hủy đặt chỗ.',
        en: 'Respond rapidly when plans shift or delays happen.',
      },
      intro: {
        vi: '4 tình huống thay đổi kế hoạch thực tế — bật câu trả lời ngay!',
        en: '4 real plan-change prompts—answer right away!',
      },
      vocab: [
        { en: 'calendar invite', ipa: '/ˈkæl.ən.dɚ ˈɪn.vaɪt/', vi: 'lời mời lịch họp', example: 'I will update the calendar invite.' },
      ],
      patterns: [
        {
          en: 'I am running [10 minutes] late / Could we push it back to [Friday]?',
          vi: 'Tôi bị trễ [10 phút] / Mình lùi sang [thứ Sáu] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'calendar /ˈkæl.ən.dɚ/',
          tip: {
            vi: 'Calendar nhấn âm 1 CAL: KÉ-lần-đờ.',
            en: 'Stress CAL in CAL-en-dar.',
          },
          example: 'calendar invite · push back · running late',
        },
      ],
      audioLines: [
        'I am stuck in traffic and running 10 minutes late!',
        'I will update the calendar invite for Friday.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Sorry for the short notice, I am running 10 minutes late because of traffic.',
      voicePromptVi: 'Xin lỗi vì báo gấp, mình bị trễ 10 phút vì kẹt xe.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi điện dời lịch hẹn!', en: 'Day 7: Rescheduling Role-Play!' },
      speedDrill: [
        { id: 'w64-sd1', promptEn: 'Ask to push a 2 p.m. call back to 3 p.m.', promptVi: 'Xin lùi cuộc gọi lúc 2 giờ chiều sang 3 giờ chiều.', sampleAnswerEn: 'Could we push back our call to 3 p.m.?', sampleAnswerVi: 'Mình lùi cuộc gọi sang 3 giờ chiều được không?', targetSeconds: 4 },
        { id: 'w64-sd2', promptEn: 'Say you cannot make it tonight due to short notice.', promptVi: 'Báo gấp là tối nay bạn không tới được.', sampleAnswerEn: 'Sorry for the short notice, I cannot make it tonight.', sampleAnswerVi: 'Xin lỗi vì báo gấp, tối nay mình không tới được rồi.', targetSeconds: 4 },
        { id: 'w64-sd3', promptEn: 'Tell a friend you are stuck in traffic and 10 minutes late.', promptVi: 'Báo bạn là bạn đang kẹt xe và trễ 10 phút.', sampleAnswerEn: 'I am stuck in traffic and running 10 minutes late!', sampleAnswerVi: 'Mình đang kẹt xe và bị trễ 10 phút!', targetSeconds: 4 },
        { id: 'w64-sd4', promptEn: 'Ask if there is a cancellation fee for your hotel booking.', promptVi: 'Hỏi khách sạn xem hủy phòng có mất phí không.', sampleAnswerEn: 'Is there a cancellation fee for my reservation?', sampleAnswerVi: 'Hủy đặt phòng của tôi có mất phí không ạ?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week64-roleplay',
      title: { vi: 'Nhập vai: Dời lịch hẹn với đối tác / bạn bè', en: 'Role-Play: Rescheduling a Meeting' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng đối tác Olivia', en: '4-turn dialogue with partner Olivia' },
      goal: {
        vi: 'Xin dời lịch vì trùng giờ, thống nhất giờ mới và cập nhật lại lịch mời.',
        en: 'Reschedule due to a conflict, agree on a new time, and update the invite.',
      },
      intro: {
        vi: 'Bạn bất ngờ bị trùng lịch họp chiều nay—gọi ngay cho Olivia để dời sang sáng mai thật khéo nhé!',
        en: 'You have an unexpected conflict this afternoon—call Olivia to move your meeting to tomorrow morning!',
      },
      vocab: [
        { en: 'does that work', ipa: '/dʌz ðæt wɝːk/', vi: 'giờ đó có tiện không', example: '10 a.m. tomorrow—does that work?' },
      ],
      patterns: [
        {
          en: 'Sorry for the short notice, I have a conflict. Could we push it back to [tomorrow at 10]?',
          vi: 'Xin lỗi vì báo gấp, mình bị trùng lịch. Mình lùi sang [10 giờ sáng mai] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'does that work',
          tip: {
            vi: 'Đọc rõ âm /z/ ở does và /ð/ ở that.',
            en: 'Keep /z/ in does and /ð/ in that clear.',
          },
          example: 'does that work · conflict · calendar invite',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Are we still on for our 2 p.m. meeting today?' },
        { speaker: 'B', text: 'Hi Olivia, sorry for the short notice, but I have a schedule conflict at 2.' },
        { speaker: 'A', text: 'No problem at all. When are you open instead?' },
        { speaker: 'B', text: 'Could we push it back to tomorrow at 10 a.m.? I will update the calendar invite!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Olivia và tự đánh giá.', en: 'Complete the role-play with Olivia and self-rate.' },
      ],
      voicePromptEn: 'Sorry for the short notice, I have a schedule conflict. Could we push it back to tomorrow at 10 a.m.?',
      voicePromptVi: 'Xin lỗi vì báo gấp, mình bị trùng lịch. Mình lùi sang 10 giờ sáng mai được không?',
      nextDayTeaser: { vi: 'Tuần 65: Phỏng vấn xin việc cơ bản!', en: 'Week 65: Basic Job Interviews!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện xin dời lịch họp với đối tác Olivia.', en: 'Calling partner Olivia to reschedule a meeting.' },
        partnerName: 'Olivia',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Looking forward to our 2 p.m. call today.', vi: 'Chào bạn! Mình đang chuẩn bị cho cuộc gọi 2 giờ chiều nay đây.' },
          { speaker: 'learner', en: 'Hi Olivia, sorry for the short notice, but I have a schedule conflict at 2.', vi: 'Chào Olivia, xin lỗi vì báo gấp, nhưng lúc 2 giờ mình bị trùng lịch mất rồi.' },
          { speaker: 'partner', en: 'Oh, no worries! What new time works for you?', vi: 'Ồ, không sao đâu! Giờ nào khác tiện cho bạn?' },
          { speaker: 'learner', en: 'Could we push it back to tomorrow at 10 a.m.? I will update the calendar invite.', vi: 'Mình lùi sang 10 giờ sáng mai được không? Mình sẽ cập nhật lại lịch mời nhé.' },
        ],
      },
      rubricCriteria: [
        { id: 'w64-c1', label: { vi: 'Xin lỗi báo gấp & nêu lý do trùng lịch (short notice / conflict)', en: 'Apologized for short notice & explained conflict' }, description: { vi: 'Tự đánh giá mức độ lịch sự và rõ ràng.', en: 'Self-assess politeness and clarity.' }, maxPoints: 5 },
        { id: 'w64-c2', label: { vi: 'Đề xuất giờ mới rõ ràng bằng push back / calendar invite', en: 'Proposed a new time clearly using push back' }, description: { vi: 'Tự đánh giá mức độ lịch sự và rõ ràng.', en: 'Self-assess politeness and clarity.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_65 = buildWeekLessons({
  weekNumber: 65,
  level: 'Level A1→A2',
  weekTitleVi: 'Phỏng vấn xin việc cơ bản',
  weekTitleEn: 'Basic Job Interviews',
  days: [
    {
      dayNumber: 1,
      slug: 'tell-me-about-yourself',
      title: { vi: 'Trả lời câu "Tell me about yourself"', en: 'Answering "Tell Me About Yourself"' },
      subtitle: { vi: 'experience, background, currently, passionate about', en: 'Introduce your work background in 30 seconds' },
      goal: {
        vi: 'Giới thiệu bản thân trong buổi phỏng vấn theo công thức: Hiện tại → Kinh nghiệm → Mục tiêu.',
        en: 'Deliver a crisp 3-part interview self-introduction.',
      },
      intro: {
        vi: 'Câu hỏi mở màn của 99% buổi phỏng vấn là "Tell me about yourself." Chỉ cần 3 câu ngắn gọn theo công thức Hiện tại – Kinh nghiệm – Mong muốn là bạn ghi điểm ngay!',
        en: 'Nail the #1 interview opener using 3 steps: Present role, Past experience, and Future goal.',
      },
      vocab: [
        { en: 'experience', ipa: '/ɪkˈspɪr.i.əns/', vi: 'kinh nghiệm', example: 'I have three years of experience in customer service.' },
        { en: 'background', ipa: '/ˈbæk.ɡraʊnd/', vi: 'nền tảng / quá trình làm việc', example: 'My background is in retail and sales.' },
        { en: 'currently', ipa: '/ˈkɝː.ənt.li/', vi: 'hiện tại', example: 'I am currently working as a team assistant.' },
        { en: 'role', ipa: '/roʊl/', vi: 'vị trí / vai trò', example: 'I am excited to apply for this role.' },
      ],
      patterns: [
        {
          en: 'Currently, I work as a […]. I have [three years] of experience in […], and I am excited about this role.',
          vi: 'Hiện tại tôi làm […]. Tôi có [3 năm] kinh nghiệm trong mảng […], và tôi rất hào hứng với vị trí này.',
        },
      ],
      pronunciation: [
        {
          sound: 'experience /ɪkˈspɪr.i.əns/ · currently /ˈkɝː.ənt.li/',
          tip: {
            vi: 'Experience nhấn âm 2 SPI: ik-SPI-ri-ờns. Currently đọc KỚ-rờnt-li.',
            en: 'Stress SPE in ex-PE-ri-ence; stress CUR in CUR-rent-ly.',
          },
          example: 'experience · background · currently · role',
        },
      ],
      audioLines: [
        'Thanks for having me today! Let me share a bit about my background.',
        'Currently, I work as an office coordinator at a small tech company.',
        'I have three years of experience in scheduling and customer support.',
        'I am excited about this role because I love helping teams stay organized.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu giới thiệu bản thân khi phỏng vấn.', en: 'Listen to the 4 interview intro lines.' },
        { vi: 'Thu âm phần tự giới thiệu 3 câu của chính bạn.', en: 'Record your own 3-sentence interview intro.' },
      ],
      voicePromptEn: 'Currently, I work as an office coordinator. I have three years of experience in customer support.',
      voicePromptVi: 'Hiện tại tôi làm điều phối văn phòng. Tôi có ba năm kinh nghiệm chăm sóc khách hàng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phỏng vấn về điểm mạnh & kỹ năng!', en: 'Day 2: Listening about strengths & skills!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe phần giới thiệu bản thân và chọn số năm kinh nghiệm.', en: 'Listen and choose how many years of experience the candidate has.' },
        items: [
          {
            id: 'w65d1-q1',
            question: { vi: 'Ứng viên có bao nhiêu năm kinh nghiệm hỗ trợ khách hàng?', en: 'How many years of experience does the candidate have?' },
            options: ['2 năm', '3 năm', '5 năm'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I have three years of experience in scheduling and customer support."', en: 'Three years.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'strengths-skills-listening',
      title: { vi: 'Nghe sâu: Điểm mạnh & Kỹ năng nổi bật', en: 'Deep Listening: Strengths & Skills' },
      subtitle: { vi: 'strength, organized, detail-oriented, fast learner', en: 'Describe strengths with real examples' },
      goal: {
        vi: 'Nghe hiểu cách ứng viên nêu điểm mạnh kèm ví dụ thực tế ngắn gọn.',
        en: 'Understand how candidates pair a strength with a concrete example.',
      },
      intro: {
        vi: 'Khi được hỏi "What is your greatest strength?", đừng chỉ liệt kê tính từ—hãy kèm 1 câu ví dụ ngắn như "For example, I always…"!',
        en: 'Never just list adjectives—pair your strength with one short "For example…" sentence!',
      },
      vocab: [
        { en: 'strength', ipa: '/streŋθ/', vi: 'điểm mạnh', example: 'My main strength is time management.' },
        { en: 'organized', ipa: '/ˈɔːr.ɡə.naɪzd/', vi: 'ngăn nắp / có tổ chức', example: 'I am very organized with deadlines.' },
        { en: 'fast learner', ipa: '/fæst ˈlɝː.nɚ/', vi: 'học hỏi nhanh', example: 'I am a fast learner when using new software.' },
        { en: 'team player', ipa: '/tiːm ˈpleɪ.ɚ/', vi: 'người làm việc nhóm tốt', example: 'My manager calls me a great team player.' },
      ],
      patterns: [
        {
          en: 'My biggest strength is that I am [organized]. For example, [I always hit my deadlines].',
          vi: 'Điểm mạnh lớn nhất của tôi là [làm việc có tổ chức]. Ví dụ, [tôi luôn hoàn thành đúng hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'strength /streŋθ/ · organized /ˈɔːr.ɡə.naɪzd/',
          tip: {
            vi: 'Strength kết thúc bằng âm /ŋθ/ (ng + th). Organized nhấn âm 1 OR.',
            en: 'End strength with /ŋθ/; stress OR in OR-ga-nized.',
          },
          example: 'strength · organized · fast learner · team player',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What would you say is your biggest strength?' },
        { speaker: 'B', text: 'I am very organized and a fast learner.' },
        { speaker: 'A', text: 'Can you give me a quick example?' },
        { speaker: 'B', text: 'Sure! Last month I learned our new booking system in two days and trained my team.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn phỏng vấn và trả lời 2 câu hỏi hiểu bài.', en: 'Listen to the interview clip and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'My biggest strength is that I am organized and a fast learner. Last month I learned a new system in two days.',
      voicePromptVi: 'Điểm mạnh lớn nhất của tôi là ngăn nắp và học nhanh. Tháng trước tôi học hệ thống mới chỉ trong hai ngày.',
      nextDayTeaser: { vi: 'Ngày 3: Trả lời câu hỏi "Tại sao bạn muốn làm việc ở đây?"', en: 'Day 3: Answering "Why do you want this job?"' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn phỏng vấn và chọn đáp án đúng.', en: 'Listen to the interview excerpt and choose the right answers.' },
        items: [
          {
            id: 'w65d2-q1',
            question: { vi: 'Ứng viên tự nhận mình có hai điểm mạnh nào?', en: 'What two strengths does the candidate mention?' },
            options: ['Nói tiếng Anh giỏi và sáng tạo', 'Ngăn nắp (organized) và học nhanh (fast learner)', 'Kiên nhẫn và hài hước'],
            correctIndex: 1,
            explanation: { vi: 'Ứng viên nói: "I am very organized and a fast learner."', en: 'Organized and a fast learner.' },
          },
          {
            id: 'w65d2-q2',
            question: { vi: 'Ứng viên mất bao lâu để học hệ thống đặt lịch mới?', en: 'How long did it take the candidate to learn the new booking system?' },
            options: ['2 ngày', '2 tuần', '1 tháng'],
            correctIndex: 0,
            explanation: { vi: 'Audio nói: "I learned our new booking system in two days."', en: 'Two days.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'why-this-company',
      title: { vi: 'Trả lời "Tại sao bạn chọn công ty này?"', en: 'Answering "Why Do You Want This Job?"' },
      subtitle: { vi: 'interested in, grow, contribute, company culture', en: 'Show genuine interest in the company' },
      goal: {
        vi: 'Nêu được lý do ứng tuyển tích cực: thích sản phẩm/môi trường và muốn đóng góp giá trị.',
        en: 'Give a positive reason for applying: interest in the company and desire to contribute.',
      },
      intro: {
        vi: 'Nhà tuyển dụng thích nghe 2 điều: bạn biết gì về công ty họ và bạn có thể đóng góp gì cho nhóm.',
        en: 'Interviewers love hearing two things: what you admire about them and how you can help.',
      },
      vocab: [
        { en: 'contribute', ipa: '/kənˈtrɪb.juːt/', vi: 'đóng góp', example: 'I want to contribute to your support team.' },
        { en: 'grow', ipa: '/ɡroʊ/', vi: 'phát triển / trưởng thành', example: 'I am looking for a place where I can grow.' },
        { en: 'opportunity', ipa: '/ˌɑː.pɚˈtuː.nə.ti/', vi: 'cơ hội', example: 'Thank you for this opportunity.' },
      ],
      patterns: [
        {
          en: 'I admire [your focus on customer care], and I want to contribute with my [sales experience].',
          vi: 'Tôi rất ấn tượng với [sự chú trọng chăm sóc khách hàng của công ty], và muốn đóng góp bằng [kinh nghiệm bán hàng của mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'contribute /kənˈtrɪb.juːt/ · opportunity /ˌɑː.pɚˈtuː.nə.ti/',
          tip: {
            vi: 'Contribute nhấn âm 2 TRIB: kần-TRÍ-biut. Opportunity nhấn âm 3 TU.',
            en: 'Stress TRIB in con-TRIB-ute and TU in op-por-TU-ni-ty.',
          },
          example: 'contribute · grow · opportunity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why are you interested in working with our company?' },
        { speaker: 'B', text: 'I really like your products, and I heard great things about your team culture.' },
        { speaker: 'A', text: 'What makes you a good fit for this position?' },
        { speaker: 'B', text: 'I want to grow my career here and contribute with my customer service skills.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'I really like your products, and I want to contribute with my customer service skills.',
      voicePromptVi: 'Tôi rất thích sản phẩm của công ty, và tôi muốn đóng góp bằng kỹ năng chăm sóc khách hàng của mình.',
      nextDayTeaser: { vi: 'Ngày 4: Đặt câu hỏi ngược lại cho nhà tuyển dụng!', en: 'Day 4: Asking the interviewer smart questions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn kỹ năng ứng viên muốn đóng góp.', en: 'Listen and choose what skills the candidate wants to contribute.' },
        items: [
          {
            id: 'w65d3-q1',
            question: { vi: 'Ứng viên muốn đóng góp bằng kỹ năng gì?', en: 'What skills does the candidate want to contribute?' },
            options: ['Kỹ năng thiết kế đồ họa', 'Kỹ năng chăm sóc khách hàng', 'Kỹ năng lập trình'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "contribute with my customer service skills."', en: 'Customer service skills.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'asking-interviewer-questions',
      title: { vi: 'Đặt câu hỏi thông minh cuối buổi phỏng vấn', en: 'Asking Smart Questions at the End' },
      subtitle: { vi: 'typical day, next steps, training, start date', en: 'Close interviews with thoughtful questions' },
      goal: {
        vi: 'Biết đặt 1–2 câu hỏi hay cho nhà tuyển dụng khi được hỏi "Do you have any questions for us?".',
        en: 'Ask 1–2 thoughtful questions when the interviewer asks if you have any.',
      },
      intro: {
        vi: 'Đừng bao giờ trả lời "No, I have no questions"! Hãy hỏi về một ngày làm việc bình thường hoặc các bước tiếp theo sau phỏng vấn.',
        en: 'Never say "No, I have no questions!" Ask about a typical day or the next steps.',
      },
      vocab: [
        { en: 'typical day', ipa: '/ˈtɪp.ɪ.kəl deɪ/', vi: 'một ngày làm việc bình thường', example: 'What does a typical day in this role look like?' },
        { en: 'next steps', ipa: '/nekst steps/', vi: 'các bước tiếp theo', example: 'What are the next steps in the hiring process?' },
        { en: 'training', ipa: '/ˈtreɪ.nɪŋ/', vi: 'đào tạo / hướng dẫn ban đầu', example: 'Do you provide training during the first month?' },
      ],
      patterns: [
        {
          en: 'What does a typical day in this role look like? / What are the next steps?',
          vi: 'Một ngày làm việc bình thường ở vị trí này như thế nào ạ? / Các bước tiếp theo là gì ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'typical /ˈtɪp.ɪ.kəl/ · training /ˈtreɪ.nɪŋ/',
          tip: {
            vi: 'Typical nhấn âm 1 TIP: TÍ-pi-kồ. Training đọc TRÂY-ning.',
            en: 'Stress TIP in TYP-i-cal and TRAIN in TRAIN-ing.',
          },
          example: 'typical day · next steps · training',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you have any questions for me before we finish?' },
        { speaker: 'B', text: 'Yes! What does a typical day in this role look like?' },
        { speaker: 'A', text: 'You start with a 15-minute team sync, then handle client emails and calls.' },
        { speaker: 'B', text: 'That sounds great! And what are the next steps in the process?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'What does a typical day in this role look like? And what are the next steps in the process?',
      voicePromptVi: 'Một ngày làm việc bình thường ở vị trí này như thế nào ạ? Và các bước tiếp theo là gì ạ?',
      nextDayTeaser: { vi: 'Ngày 5: Nối câu trả lời phỏng vấn 45 giây!', en: 'Day 5: 45-second interview pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn hoạt động đầu tiên trong ngày làm việc bình thường.', en: 'Listen and choose the first activity in a typical day.' },
        items: [
          {
            id: 'w65d4-q1',
            question: { vi: 'Một ngày làm việc bình thường bắt đầu bằng việc gì?', en: 'How does a typical day start?' },
            options: ['Họp đồng bộ nhóm 15 phút', 'Gọi điện cho khách hàng ngay', 'Viết báo cáo cuối ngày'],
            correctIndex: 0,
            explanation: { vi: 'Audio nói: "You start with a 15-minute team sync."', en: 'A 15-minute team sync.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-interview-pitch',
      title: { vi: 'Nối câu: Bài giới thiệu phỏng vấn 45 giây', en: 'Connected Speech: 45-Second Interview Pitch' },
      subtitle: { vi: 'Hiện tại → Kinh nghiệm → Điểm mạnh → Lý do ứng tuyển', en: '4-part interview pitch' },
      goal: {
        vi: 'Nói trôi chảy bài tự giới thiệu bản thân khi đi phỏng vấn trong 30–45 giây.',
        en: 'Deliver a confident 30–45 second interview introduction.',
      },
      intro: {
        vi: 'Ghép 4 mảnh ghép tuần 65 thành bài giới thiệu bản thân hoàn chỉnh để sẵn sàng cho mọi buổi phỏng vấn!',
        en: 'Put all 4 interview building blocks together into one polished pitch!',
      },
      vocab: [
        { en: 'good fit', ipa: '/ɡʊd fɪt/', vi: 'phù hợp', example: 'I believe I am a good fit for this team.' },
      ],
      patterns: [
        {
          en: 'Currently, I […]. I have [X years] of experience in […]. My main strength is […], and I want to contribute to […].',
          vi: 'Hiện tại tôi […]. Tôi có [X năm] kinh nghiệm trong […]. Điểm mạnh chính của tôi là […], và tôi muốn đóng góp cho […].',
        },
      ],
      pronunciation: [
        {
          sound: 'good fit · contribute',
          tip: {
            vi: 'Đọc chắc âm cuối /t/ ở fit, giữ nhịp chậm rãi, tự tin.',
            en: 'Keep /t/ clear in fit and speak at a steady, confident pace.',
          },
          example: 'good fit · experience · strength · contribute',
        },
      ],
      audioLines: [
        'Thanks for having me! Currently, I work as an office coordinator.',
        'I have three years of experience in customer support and scheduling.',
        'My biggest strength is that I am organized and a fast learner.',
        'I love your company culture, and I believe I am a good fit for this role.',
      ],
      missionSteps: [
        { vi: 'Nghe mẫu và thu âm bài giới thiệu phỏng vấn 4 câu của bạn.', en: 'Listen and record your 4-sentence interview pitch.' },
      ],
      voicePromptEn: 'Currently, I work as an office coordinator. My biggest strength is that I am organized and a fast learner.',
      voicePromptVi: 'Hiện tại tôi làm điều phối văn phòng. Điểm mạnh lớn nhất của tôi là ngăn nắp và học hỏi nhanh.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phỏng vấn xin việc!', en: 'Day 6: Job Interview Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week65-drill',
      title: { vi: 'Phản xạ nhanh Phỏng vấn xin việc', en: 'Speed Drill: Job Interviews' },
      subtitle: { vi: 'Bật câu experience, strength, typical day, next steps trong 4–5 giây', en: '4-second interview reflexes' },
      goal: {
        vi: 'Trả lời nhanh các câu hỏi phỏng vấn phổ biến mà không bị đứng hình.',
        en: 'Answer common interview questions smoothly without freezing.',
      },
      intro: {
        vi: '4 câu hỏi phỏng vấn kinh điển — bật câu trả lời ngay trong 4–5 giây!',
        en: '4 classic interview prompts—respond right away!',
      },
      vocab: [
        { en: 'available to start', ipa: '/əˈveɪ.lə.bəl tə stɑːrt/', vi: 'có thể bắt đầu đi làm', example: 'I am available to start next month.' },
      ],
      patterns: [
        {
          en: 'I am available to start [in two weeks].',
          vi: 'Tôi có thể bắt đầu đi làm [sau hai tuần nữa].',
        },
      ],
      pronunciation: [
        {
          sound: 'available to start',
          tip: {
            vi: 'Available nhấn âm 2 VEI: ơ-VÂY-lơ-bồ.',
            en: 'Stress VAIL in a-VAIL-a-ble.',
          },
          example: 'available to start · strength · typical day',
        },
      ],
      audioLines: [
        'I am available to start in two weeks.',
        'What are the next steps in the hiring process?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'My main strength is that I am a fast learner, and I am available to start in two weeks.',
      voicePromptVi: 'Điểm mạnh chính của tôi là học hỏi nhanh, và tôi có thể bắt đầu đi làm sau hai tuần nữa.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn xin việc thực chiến!', en: 'Day 7: Job Interview Role-Play!' },
      speedDrill: [
        { id: 'w65-sd1', promptEn: 'State how many years of experience you have.', promptVi: 'Nói bạn có 3 năm kinh nghiệm chăm sóc khách hàng.', sampleAnswerEn: 'I have three years of experience in customer support.', sampleAnswerVi: 'Tôi có ba năm kinh nghiệm chăm sóc khách hàng.', targetSeconds: 4 },
        { id: 'w65-sd2', promptEn: 'What is your biggest strength?', promptVi: 'Nhà tuyển dụng hỏi: Điểm mạnh lớn nhất của bạn là gì?', sampleAnswerEn: 'I am very organized and a fast learner.', sampleAnswerVi: 'Tôi rất ngăn nắp và học hỏi nhanh.', targetSeconds: 4 },
        { id: 'w65-sd3', promptEn: 'Ask about a typical day in the role.', promptVi: 'Hỏi một ngày làm việc bình thường ở vị trí này như thế nào.', sampleAnswerEn: 'What does a typical day in this role look like?', sampleAnswerVi: 'Một ngày làm việc bình thường ở vị trí này như thế nào ạ?', targetSeconds: 5 },
        { id: 'w65-sd4', promptEn: 'Ask about the next steps in the interview process.', promptVi: 'Hỏi các bước tiếp theo sau buổi phỏng vấn.', sampleAnswerEn: 'What are the next steps in the process?', sampleAnswerVi: 'Các bước tiếp theo trong quy trình là gì ạ?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week65-roleplay',
      title: { vi: 'Nhập vai: Phỏng vấn xin việc với nhà tuyển dụng', en: 'Role-Play: Basic Job Interview' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng nhà tuyển dụng Rachel', en: '4-turn interview with recruiter Rachel' },
      goal: {
        vi: 'Trả lời giới thiệu bản thân, điểm mạnh và đặt câu hỏi ngược lại cho nhà tuyển dụng.',
        en: 'Answer intro and strength questions and ask a smart closing question.',
      },
      intro: {
        vi: 'Bước vào phòng phỏng vấn cùng chị Rachel—tự tin giới thiệu kinh nghiệm, điểm mạnh và hỏi về công việc nhé!',
        en: 'Step into an interview with recruiter Rachel—share your background, strength, and ask a great question!',
      },
      vocab: [
        { en: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/', vi: 'giữ liên lạc', example: 'We will keep in touch this week.' },
      ],
      patterns: [
        {
          en: 'I have [three years] of experience, and my strength is […]. What are the next steps?',
          vi: 'Tôi có [ba năm] kinh nghiệm, và điểm mạnh của tôi là […]. Các bước tiếp theo là gì ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'keep in touch',
          tip: {
            vi: 'Nối mượt keep‿in thành KII-pin.',
            en: 'Link keep‿in smoothly.',
          },
          example: 'keep in touch · experience · organized',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! Thanks for coming in. Could you tell me a little about yourself?' },
        { speaker: 'B', text: 'Thank you! Currently I work as an office coordinator, and I have three years of experience.' },
        { speaker: 'A', text: 'Great! What would you say is your biggest strength?' },
        { speaker: 'B', text: 'I am very organized and a fast learner. By the way, what are the next steps?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai phỏng vấn với Rachel và tự đánh giá.', en: 'Finish the interview role-play with Rachel and self-rate.' },
      ],
      voicePromptEn: 'Currently I work as an office coordinator with three years of experience. My strength is being organized.',
      voicePromptVi: 'Hiện tại tôi làm điều phối văn phòng với ba năm kinh nghiệm. Điểm mạnh của tôi là làm việc có tổ chức.',
      nextDayTeaser: { vi: 'Tuần 66: Checkpoint 6 · Ôn tập Tuần 57–65!', en: 'Week 66: Checkpoint 6 · Work & Services Review!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn xin việc cơ bản với nhà tuyển dụng Rachel.', en: 'Basic job interview with recruiter Rachel.' },
        partnerName: 'Rachel',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for joining us today. Could you tell me a little about yourself?', vi: 'Chào bạn! Cảm ơn bạn đã tham gia hôm nay. Bạn giới thiệu đôi chút về bản thân nhé?' },
          { speaker: 'learner', en: 'Thank you! Currently I work as a coordinator, and I have three years of experience.', vi: 'Cảm ơn chị! Hiện tại em làm điều phối viên và em có ba năm kinh nghiệm.' },
          { speaker: 'partner', en: 'Nice background! What is your biggest strength, and do you have any questions for me?', vi: 'Nền tảng tốt đấy! Điểm mạnh lớn nhất của bạn là gì, và bạn có câu hỏi nào cho mình không?' },
          { speaker: 'learner', en: 'I am very organized and a fast learner. What does a typical day look like, and what are the next steps?', vi: 'Em rất ngăn nắp và học nhanh ạ. Một ngày làm việc bình thường thế nào và các bước tiếp theo là gì ạ?' },
        ],
      },
      rubricCriteria: [
        { id: 'w65-c1', label: { vi: 'Trả lời mạch lạc kinh nghiệm & điểm mạnh', en: 'Shared experience & strength clearly' }, description: { vi: 'Tự đánh giá sự tự tin khi phỏng vấn.', en: 'Self-assess interview confidence.' }, maxPoints: 5 },
        { id: 'w65-c2', label: { vi: 'Đặt được câu hỏi hay cuối buổi (typical day / next steps)', en: 'Asked a thoughtful closing question' }, description: { vi: 'Tự đánh giá sự tự tin khi phỏng vấn.', en: 'Self-assess interview confidence.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_66 = buildWeekLessons({
  weekNumber: 66,
  level: 'Level A1→A2',
  weekTitleVi: 'Checkpoint 6 · Ôn tập Tuần 57–65',
  weekTitleEn: 'Checkpoint 6 · Work & Services Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint6-office-requests',
      title: { vi: 'Ôn tập 1: Văn phòng, Xin phép & Email', en: 'Review 1: Office, Requests & Work Emails' },
      subtitle: { vi: 'deadline, would you mind, attached, follow up', en: 'Consolidate Weeks 57–59' },
      goal: {
        vi: 'Hệ thống lại các mẫu câu văn phòng, xin phép khéo và email công việc.',
        en: 'Review office tools, polite requests, and work email phrases.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 6! Ngày 1 giúp bạn ôn lại toàn bộ tình huống công sở từ Tuần 57–59.',
        en: 'Welcome to Checkpoint 6! Today we review workplace phrases from Weeks 57–59.',
      },
      vocab: [
        { en: 'on track', ipa: '/ɑːn træk/', vi: 'đúng tiến độ', example: 'Everything is on track for Friday.' },
        { en: 'would you mind', ipa: '/wʊd juː maɪnd/', vi: 'bạn có phiền… không', example: 'Would you mind checking this file?' },
        { en: 'attached', ipa: '/əˈtætʃt/', vi: 'được đính kèm', example: 'Please find the summary attached.' },
      ],
      patterns: [
        {
          en: 'Would you mind [taking a look]? Everything is on track for the [4 p.m.] deadline.',
          vi: 'Bạn có phiền [xem qua giúp mình] không? Mọi thứ đang đúng tiến độ cho hạn [4 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'attached /əˈtætʃt/ · deadline /ˈded.laɪn/',
          tip: {
            vi: 'Nhớ bật gọn âm cuối /tʃt/ trong attached và nhấn DED trong deadline.',
            en: 'Keep final /tʃt/ crisp in attached and stress DEAD in deadline.',
          },
          example: 'on track · would you mind · attached',
        },
      ],
      audioLines: [
        'Hi Team, everything is on track for tomorrow’s 4 p.m. deadline.',
        'Please find the updated summary attached.',
        'Would you mind double-checking page two when you have a minute?',
        'Not at all! I will ping you once I finish.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại lại 4 câu ôn tập Tuần 57–59.', en: 'Listen and shadow the 4 review lines from Weeks 57–59.' },
      ],
      voicePromptEn: 'Everything is on track for the 4 p.m. deadline. Please find the summary attached.',
      voicePromptVi: 'Mọi thứ đang đúng tiến độ cho hạn 4 giờ chiều. Vui lòng xem bản tóm tắt đính kèm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tổng hợp Họp nhóm & Sự cố công nghệ!', en: 'Day 2: Meetings & Tech Issues Listening Review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn ôn tập và chọn hạn chót được nhắc tới.', en: 'Listen and choose the deadline mentioned.' },
        items: [
          {
            id: 'w66d1-q1',
            question: { vi: 'Hạn chót hoàn thành là mấy giờ ngày mai?', en: 'What time is tomorrow’s deadline?' },
            options: ['2 giờ chiều', '4 giờ chiều', '5 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "tomorrow’s 4 p.m. deadline."', en: '4 p.m. tomorrow.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint6-meetings-tech',
      title: { vi: 'Ôn tập 2: Họp nhóm & Xử lý lỗi công nghệ', en: 'Review 2: Meetings & Tech Troubleshooting' },
      subtitle: { vi: 'Nghe hiểu kết hợp họp online & báo lỗi kỹ thuật', en: 'Consolidate Weeks 60–61' },
      goal: {
        vi: 'Nghe bắt được thông tin họp nhóm lẫn sự cố mạng/âm thanh trong cùng một cuộc gọi.',
        en: 'Catch both meeting action items and tech troubleshooting details by ear.',
      },
      intro: {
        vi: 'Họp online thường đi kèm sự cố mic hoặc màn hình. Luyện nghe tình huống kết hợp giữa Tuần 60 và 61 nhé!',
        en: 'Online meetings often mix agenda items with tech glitches. Practice both together today!',
      },
      vocab: [
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'tóm tắt lại', example: 'Just to recap, I will send out the notes.' },
        { en: 'cutting out', ipa: '/ˈkʌt.ɪŋ aʊt/', vi: 'tiếng bị chập chờn', example: 'Your audio is cutting out.' },
        { en: 'screenshot', ipa: '/ˈskriːn.ʃɑːt/', vi: 'ảnh chụp màn hình', example: 'I sent you a screenshot on Slack.' },
      ],
      patterns: [
        {
          en: 'Sorry, your voice is cutting out. Just to recap, our action item is […].',
          vi: 'Xin lỗi, tiếng bạn hơi chập chờn. Tóm tắt lại, đầu việc của chúng ta là […].',
        },
      ],
      pronunciation: [
        {
          sound: 'cutting out · recap',
          tip: {
            vi: 'Nối cutting‿out mượt mà; đọc RII-kép cho recap.',
            en: 'Link cutting‿out smoothly; keep /æ/ clear in RE-cap.',
          },
          example: 'recap · cutting out · screenshot',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Can everyone see my screen? Let’s kick off our quick sync.' },
        { speaker: 'B', text: 'Yes, we see it, but your audio is cutting out a little.' },
        { speaker: 'A', text: 'Let me switch to my headset. Is this better? Just to recap, Ken will test the app.' },
        { speaker: 'B', text: 'Loud and clear! If it crashes, Ken will send IT a screenshot.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi ôn tập.', en: 'Listen and answer the 2 review questions.' },
      ],
      voicePromptEn: 'Your audio is cutting out. Just to recap, Ken will test the app and send a screenshot if it crashes.',
      voicePromptVi: 'Tiếng của bạn hơi chập chờn. Tóm tắt lại, Ken sẽ thử ứng dụng và gửi ảnh chụp màn hình nếu bị sập.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Ngân hàng & Bưu điện!', en: 'Day 3: Banking & Post Office Review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn họp online và chọn đáp án đúng.', en: 'Listen to the online sync and choose the right answers.' },
        items: [
          {
            id: 'w66d2-q1',
            question: { vi: 'Người A gặp sự cố gì khi bắt đầu họp?', en: 'What tech issue does Speaker A have at first?' },
            options: ['Màn hình bị đơ', 'Âm thanh bị chập chờn (cutting out)', 'Quên bật camera'],
            correctIndex: 1,
            explanation: { vi: 'Người B báo: "your audio is cutting out a little."', en: 'Audio cutting out.' },
          },
          {
            id: 'w66d2-q2',
            question: { vi: 'Ken sẽ làm gì nếu ứng dụng bị sập?', en: 'What will Ken do if the app crashes?' },
            options: ['Gọi lại sau', 'Gửi ảnh chụp màn hình cho bộ phận IT', 'Khởi động lại máy in'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Ken will send IT a screenshot."', en: 'Send IT a screenshot.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint6-bank-post',
      title: { vi: 'Ôn tập 3: Ngân hàng & Bưu điện', en: 'Review 3: Banking & Post Office' },
      subtitle: { vi: 'deposit, declined, tracking number, front desk', en: 'Consolidate Weeks 62–63' },
      goal: {
        vi: 'Nghe hiểu và phản hồi nhanh các tình huống giao dịch ngân hàng và gửi nhận hàng.',
        en: 'Handle bank counter, card, and package delivery situations smoothly.',
      },
      intro: {
        vi: 'Hôm nay ta ôn lại các tình huống dịch vụ đời sống thiết yếu ở Tuần 62–63: ngân hàng và bưu điện!',
        en: 'Review essential daily services from Weeks 62–63: banking and parcel delivery!',
      },
      vocab: [
        { en: 'deposit', ipa: '/dɪˈpɑː.zɪt/', vi: 'gửi tiền vào', example: 'I want to deposit 150 dollars.' },
        { en: 'tracking number', ipa: '/ˈtræk.ɪŋ ˈnʌm.bɚ/', vi: 'mã vận đơn', example: 'Here is your tracking number.' },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'biên lai', example: 'Could I have a printed receipt?' },
      ],
      patterns: [
        {
          en: "I'd like to [send this fragile package]. Does it come with a [tracking number] and a [receipt]?",
          vi: 'Tôi muốn [gửi gói hàng dễ vỡ này]. Có kèm [mã vận đơn] và [biên lai] không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt /rɪˈsiːt/ · fragile /ˈfrædʒ.əl/',
          tip: {
            vi: 'Nhắc lại: chữ "p" trong receipt CÂM (ri-SIIT), fragile đọc FRÁ-giồ.',
            en: 'Remember: silent "p" in receipt; say FRA-gile.',
          },
          example: 'deposit · tracking number · receipt · fragile',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your package is ready to ship with standard delivery, and here is your tracking number.' },
        { speaker: 'B', text: 'Thanks! Can I tap to pay with my debit card?' },
        { speaker: 'A', text: 'Oops, it looks like your card was declined.' },
        { speaker: 'B', text: 'No worries, I have cash! Could I get a printed receipt, please?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tại bưu điện và trả lời câu hỏi.', en: 'Listen to the post office payment dialogue and answer the quiz.' },
      ],
      voicePromptEn: 'Can I tap to pay by card? If it is declined, I have cash. Could I get a printed receipt?',
      voicePromptVi: 'Tôi chạm thẻ thanh toán được không? Nếu bị từ chối thì tôi có tiền mặt. Cho tôi xin biên lai nhé?',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Đổi lịch & Phỏng vấn xin việc!', en: 'Day 4: Rescheduling & Job Interviews Review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn cách khách hàng thanh toán cuối cùng.', en: 'Listen and choose how the customer pays in the end.' },
        items: [
          {
            id: 'w66d3-q1',
            question: { vi: 'Cuối cùng khách hàng thanh toán bằng gì?', en: 'How does the customer pay in the end?' },
            options: ['Thẻ tín dụng khác', 'Tiền mặt (cash)', 'Chuyển khoản ngân hàng'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "No worries, I have cash!"', en: 'Cash.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint6-reschedule-interview',
      title: { vi: 'Ôn tập 4: Đổi lịch hẹn & Phỏng vấn xin việc', en: 'Review 4: Rescheduling & Job Interviews' },
      subtitle: { vi: 'push back, short notice, experience, strength', en: 'Consolidate Weeks 64–65' },
      goal: {
        vi: 'Nghe hiểu lời xin dời lịch phỏng vấn và cách giới thiệu điểm mạnh ngắn gọn.',
        en: 'Understand interview rescheduling calls and concise candidate answers.',
      },
      intro: {
        vi: 'Nếu nhà tuyển dụng gọi dời giờ phỏng vấn hoặc hỏi nhanh về kinh nghiệm, bạn sẽ nghe và đáp ra sao? Cùng ôn Tuần 64–65 nhé!',
        en: 'Review Weeks 64–65: handling a rescheduled interview and answering core interview questions!',
      },
      vocab: [
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'lùi lịch lại', example: 'Can we push back the interview to 2 p.m.?' },
        { en: 'experience', ipa: '/ɪkˈspɪr.i.əns/', vi: 'kinh nghiệm', example: 'I have three years of experience.' },
        { en: 'next steps', ipa: '/nekst steps/', vi: 'các bước tiếp theo', example: 'What are the next steps?' },
      ],
      patterns: [
        {
          en: 'No problem at all—2 p.m. works for me! I am excited to share my experience.',
          vi: 'Không vấn đề gì đâu—2 giờ chiều phù hợp với tôi! Tôi rất hào hứng chia sẻ kinh nghiệm của mình.',
        },
      ],
      pronunciation: [
        {
          sound: 'experience · schedule',
          tip: {
            vi: 'Schedule trong tiếng Anh Mỹ đọc là SKÉ-juồ.',
            en: 'In US English, say SKED-jool for schedule.',
          },
          example: 'push back · experience · next steps · schedule',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi Minh, sorry for the short notice, could we push back your interview to 2 p.m.?' },
        { speaker: 'B', text: 'Not a problem! 2 p.m. works for me.' },
        { speaker: 'A', text: 'Thanks! And what is your main strength for this coordinator role?' },
        { speaker: 'B', text: 'I am very organized and a fast learner with three years of experience.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the comprehension check.' },
      ],
      voicePromptEn: 'Not a problem, 2 p.m. works for me! I am very organized with three years of experience.',
      voicePromptVi: 'Không vấn đề gì, 2 giờ chiều phù hợp với tôi! Tôi rất ngăn nắp và có ba năm kinh nghiệm.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 1 phút Công việc & Dịch vụ!', en: 'Day 5: 1-Minute Work & Services Summary!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn giờ phỏng vấn mới.', en: 'Listen and choose the new interview time.' },
        items: [
          {
            id: 'w66d4-q1',
            question: { vi: 'Buổi phỏng vấn được lùi sang mấy giờ?', en: 'What time is the interview pushed back to?' },
            options: ['1 giờ chiều', '2 giờ chiều', '3 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "push back your interview to 2 p.m."', en: '2 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint6-1min-talk',
      title: { vi: 'Thử thách 1 phút: Tổng hợp Tuần 57–65', en: '1-Minute Challenge: Work & Services' },
      subtitle: { vi: 'Tự tin nói liền mạch về công việc, giao tiếp và kỹ năng cá nhân', en: 'Speak smoothly for 60 seconds' },
      goal: {
        vi: 'Nói liền mạch 5–6 câu kết hợp giới thiệu công việc, xử lý lịch hẹn và kỹ năng cá nhân.',
        en: 'Deliver a smooth 5–6 sentence talk covering work, scheduling, and strengths.',
      },
      intro: {
        vi: 'Thử thách nói 1 phút không nhìn chữ của Checkpoint 6! Hãy ghép các mẫu câu quen thuộc nhất của bạn từ 9 tuần qua.',
        en: 'Your Checkpoint 6 1-minute unscripted talk! Combine your strongest phrases from the last 9 weeks.',
      },
      vocab: [
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'trôi chảy / suôn sẻ', example: 'Everything went smoothly today.' },
      ],
      patterns: [
        {
          en: 'Currently I work as […]. In my daily job, I […]. When a problem comes up, I […].',
          vi: 'Hiện tại tôi làm […]. Trong công việc hằng ngày, tôi […]. Khi có vấn đề phát sinh, tôi […].',
        },
      ],
      pronunciation: [
        {
          sound: 'smoothly /ˈsmuːð.li/',
          tip: {
            vi: 'Giữ âm /ð/ rung nhẹ ở giữa trước -ly: SMUUĐ-li.',
            en: 'Keep voiced /ð/ before -ly in smooth-ly.',
          },
          example: 'smoothly · organized · on track · recap',
        },
      ],
      audioLines: [
        'Currently, I work as a project coordinator with three years of experience.',
        'Every morning, I kick off a quick team sync and send out meeting notes.',
        'If a schedule conflict comes up, I politely push back the call and update the invite.',
        'I am organized, calm with tech issues, and always keep projects on track!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 1 lần rồi thu âm bài nói 1 phút của riêng bạn.', en: 'Listen once, then record your own 1-minute talk.' },
      ],
      voicePromptEn: 'Currently I work as a coordinator. Every morning I kick off a quick sync and keep projects on track!',
      voicePromptVi: 'Hiện tại tôi làm điều phối viên. Mỗi sáng tôi mở đầu buổi họp nhanh và giữ dự án đúng tiến độ!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp Tuần 57–65!', en: 'Day 6: Checkpoint 6 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week66-drill',
      title: { vi: 'Speed Drill tổng hợp Công việc & Dịch vụ', en: 'Speed Drill: Checkpoint 6 Mix' },
      subtitle: { vi: 'Phản xạ 4 tình huống ngẫu nhiên từ Tuần 57–65 trong 4–5 giây', en: '4-second mixed work & service reflexes' },
      goal: {
        vi: 'Chuyển đổi nhanh giữa các chủ đề văn phòng, ngân hàng, bưu điện và phỏng vấn.',
        en: 'Switch rapidly between office, banking, shipping, and interview prompts.',
      },
      intro: {
        vi: '4 câu hỏi bất ngờ từ 4 tuần khác nhau — kiểm tra độ nhạy phản xạ của bạn!',
        en: '4 surprise prompts from different weeks—test your real-time reflexes!',
      },
      vocab: [
        { en: 'no problem', ipa: '/noʊ ˈprɑː.bləm/', vi: 'không vấn đề gì', example: 'No problem at all!' },
      ],
      patterns: [
        {
          en: 'Could you…? / Would you mind…? / I’d like to…',
          vi: 'Bạn có thể…? / Bạn có phiền…? / Tôi muốn…',
        },
      ],
      pronunciation: [
        {
          sound: 'Would you mind · I’d like to',
          tip: {
            vi: 'Giữ âm nối tự nhiên và ngữ điệu lên nhẹ ở câu hỏi.',
            en: 'Keep linking smooth and use a polite rising tone on requests.',
          },
          example: 'would you mind · attached · declined · push back',
        },
      ],
      audioLines: [
        'Please find the summary attached.',
        'Could we push back the meeting to 3 p.m.?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill tổng hợp.', en: 'Complete all 4 mixed Speed Drill prompts.' },
      ],
      voicePromptEn: 'Please find the invoice attached, and let me know if we need to push back the call.',
      voicePromptVi: 'Vui lòng xem hóa đơn đính kèm, và báo cho tôi biết nếu mình cần lùi cuộc gọi nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Checkpoint 6!', en: 'Day 7: Checkpoint 6 Final Role-Play!' },
      speedDrill: [
        { id: 'w66-sd1', promptEn: 'Politely ask a coworker to check your email draft.', promptVi: 'Nhờ khéo đồng nghiệp xem qua bản nháp email.', sampleAnswerEn: 'Would you mind taking a look at my draft?', sampleAnswerVi: 'Bạn có phiền xem qua bản nháp giúp mình không?', targetSeconds: 4 },
        { id: 'w66-sd2', promptEn: 'Tell IT support your screen is frozen.', promptVi: 'Báo với IT là màn hình máy tính bị đơ.', sampleAnswerEn: 'My screen is frozen. Should I restart?', sampleAnswerVi: 'Màn hình mình bị đơ rồi. Mình khởi động lại nhé?', targetSeconds: 4 },
        { id: 'w66-sd3', promptEn: 'Ask the bank teller for a printed receipt.', promptVi: 'Xin nhân viên ngân hàng biên lai in giấy.', sampleAnswerEn: 'Could I get a printed receipt, please?', sampleAnswerVi: 'Cho tôi xin biên lai in giấy được không ạ?', targetSeconds: 4 },
        { id: 'w66-sd4', promptEn: 'Ask an interviewer about the next steps.', promptVi: 'Hỏi nhà tuyển dụng về các bước tiếp theo.', sampleAnswerEn: 'What are the next steps in the process?', sampleAnswerVi: 'Các bước tiếp theo trong quy trình là gì ạ?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week66-roleplay',
      title: { vi: 'Nhập vai tổng hợp: Ngày làm việc & Dịch vụ trọn vẹn', en: 'Role-Play: Checkpoint 6 Work & Services' },
      subtitle: { vi: 'Hội thoại 4 lượt tổng hợp cùng quản lý Jordan', en: '4-turn final check-in with manager Jordan' },
      goal: {
        vi: 'Vận dụng linh hoạt báo tiến độ, dời lịch vì sự cố và nhờ hỗ trợ trong một hội thoại hoàn chỉnh.',
        en: 'Combine status updates, rescheduling, tech fixes, and polite requests in one dialogue.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết Module 3! Hãy hoàn thành bài nhập vai tổng hợp cùng quản lý Jordan để khép lại Checkpoint 6 nhé.',
        en: 'Congrats on finishing Module 3! Complete this final role-play with manager Jordan to wrap up Checkpoint 6.',
      },
      vocab: [
        { en: 'well done', ipa: '/wel dʌn/', vi: 'làm tốt lắm', example: 'Well done on finishing Module 3!' },
      ],
      patterns: [
        {
          en: 'Everything is on track. Could we push back [the call]? I will send out [the notes] ASAP.',
          vi: 'Mọi thứ đang đúng tiến độ. Mình lùi [cuộc gọi] lại được không? Mình sẽ gửi [ghi chú] sớm nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'well done /wel dʌn/',
          tip: {
            vi: 'Đọc rõ âm /l/ ở well và /n/ ở done.',
            en: 'Keep /l/ in well and /n/ in done crisp.',
          },
          example: 'well done · on track · push back · recap',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Are we on track for the 2 p.m. client call?' },
        { speaker: 'B', text: 'Almost—my Wi-Fi was lagging, so could we push it back 15 minutes?' },
        { speaker: 'A', text: 'Sure, no problem. Did you send the attached summary?' },
        { speaker: 'B', text: 'Yes, sent! And I will send out the meeting notes right after the call.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai tổng hợp Checkpoint 6 và tự đánh giá.', en: 'Finish the Checkpoint 6 role-play and self-rate.' },
      ],
      voicePromptEn: 'Everything is on track! Could we push the call back 15 minutes? I already sent the attached summary.',
      voicePromptVi: 'Mọi thứ đang đúng tiến độ! Mình lùi cuộc gọi 15 phút được không? Mình đã gửi bản tóm tắt đính kèm rồi.',
      nextDayTeaser: { vi: 'Module 4 (Tuần 67): Du lịch, Sân bay & Khách sạn nâng cao!', en: 'Module 4 (Week 67): Travel, Airports & Hotels!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi tổng hợp công việc, sự cố mạng và lịch hẹn với quản lý Jordan.', en: 'Final Module 3 check-in with manager Jordan covering deadlines, tech, and rescheduling.' },
        partnerName: 'Jordan',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Are we still on track for the 2 p.m. client call today?', vi: 'Chào bạn! Hôm nay mình vẫn đúng tiến độ cho cuộc gọi khách hàng lúc 2 giờ chiều chứ?' },
          { speaker: 'learner', en: 'Yes, everything is on track, but my Wi-Fi is lagging. Could we push it back 15 minutes?', vi: 'Vâng, mọi thứ vẫn đúng tiến độ, nhưng Wi-Fi mình hơi giật. Mình lùi lại 15 phút được không?' },
          { speaker: 'partner', en: 'Sure! Would you mind forwarding me the attached summary before we start?', vi: 'Được chứ! Bạn có phiền chuyển tiếp giúp mình bản tóm tắt đính kèm trước khi bắt đầu không?' },
          { speaker: 'learner', en: 'Not at all! I will send it ASAP and send out the meeting notes right after.', vi: 'Không phiền chút nào! Mình gửi ngay đây và sẽ gửi ghi chú cuộc họp ngay sau buổi gọi.' },
        ],
      },
      rubricCriteria: [
        { id: 'w66-c1', label: { vi: 'Kết hợp mượt mà các mẫu câu Công việc & Dịch vụ (Tuần 57–65)', en: 'Combined Work & Services phrases smoothly (Weeks 57–65)' }, description: { vi: 'Tự đánh giá tổng kết Module 3.', en: 'Self-assess Module 3 mastery.' }, maxPoints: 5 },
        { id: 'w66-c2', label: { vi: 'Phản hồi lịch sự, đúng trọng âm & giữ nhịp nói tự nhiên', en: 'Responded politely with clear stress & natural pacing' }, description: { vi: 'Tự đánh giá tổng kết Module 3.', en: 'Self-assess Module 3 mastery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_62_TO_66: LessonDay[] = [
  ...WEEK_62,
  ...WEEK_63,
  ...WEEK_64,
  ...WEEK_65,
  ...WEEK_66,
];
