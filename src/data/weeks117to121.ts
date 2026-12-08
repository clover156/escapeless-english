import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_117 = buildWeekLessons({
  weekNumber: 117,
  level: 'Level A2→B1',
  weekTitleVi: 'Bảo hành, Đổi trả & Khiếu nại lịch sự',
  weekTitleEn: 'Returns, Warranties & Polite Complaints',
  days: [
    {
      dayNumber: 1,
      slug: 'returns-warranties-core',
      title: { vi: 'Đổi trả & Bảo hành: Core Terms', en: 'Returns & Warranties: Core Vocabulary' },
      subtitle: { vi: 'receipt, warranty, defective, refund, exchange', en: 'Explain product issues clearly at customer service' },
      goal: {
        vi: 'Nắm vững từ vựng cốt lõi về đổi trả, hoàn tiền và bảo hành sản phẩm.',
        en: 'Use core vocabulary for returns, refunds, exchanges, and warranties.',
      },
      intro: {
        vi: 'Bước vào Tuần 117! Khi mua đồ bị lỗi hoặc không vừa ý ở nước ngoài, bạn cần diễn đạt rõ ràng nhưng lịch sự để được hoàn tiền hoặc đổi mới nhanh chóng.',
        en: 'Welcome to Week 117! Knowing how to explain a defective item politely helps you get a smooth refund, exchange, or warranty repair.',
      },
      vocab: [
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'hóa đơn mua hàng', example: 'Do you still have the original receipt?', exampleVi: 'Bạn vẫn còn giữ hóa đơn gốc chứ?' },
        { en: 'warranty', ipa: '/ˈwɔːr.ən.ti/', vi: 'bảo hành', example: 'This laptop comes with a two-year warranty.', exampleVi: 'Chiếc laptop này có bảo hành hai năm.' },
        { en: 'defective', ipa: '/dɪˈfek.tɪv/', vi: 'bị lỗi (từ nhà sản xuất)', example: 'The headphones were defective right out of the box.', exampleVi: 'Tai nghe bị lỗi ngay khi vừa mở hộp.' },
        { en: 'refund', ipa: '/ˈriː.fʌnd/', vi: 'hoàn tiền', example: 'I would like a full refund to my credit card.', exampleVi: 'Tôi muốn được hoàn toàn bộ tiền về thẻ tín dụng.' },
        { en: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', vi: 'đổi sang sản phẩm khác', example: 'Can I exchange this jacket for a larger size?', exampleVi: 'Tôi có thể đổi chiếc áo khoác này sang cỡ lớn hơn không?' },
        { en: 'store credit', ipa: '/stɔːr ˈkred.ɪt/', vi: 'phiếu mua hàng / số dư tại cửa hàng', example: 'Without a receipt, they only offer store credit.', exampleVi: 'Không có hóa đơn thì họ chỉ cấp số dư mua hàng tại tiệm.' },
      ],
      patterns: [
        {
          en: 'I bought this [item] [yesterday], and it turns out to be [defective].',
          vi: 'Tôi mua [món đồ] này [hôm qua], nhưng hóa ra nó bị [lỗi].',
          note: { vi: 'Dùng "turns out to be" để nêu sự việc phát hiện ra sau khi mở/dùng thử rất tự nhiên.', en: '"Turns out to be" naturally introduces a problem discovered after purchase.' },
        },
        {
          en: 'Would it be possible to get a [refund / exchange]?',
          vi: 'Tôi có thể được [hoàn tiền / đổi hàng] không ạ?',
          note: { vi: '"Would it be possible to..." lịch sự hơn hẳn "Can I get...".', en: '"Would it be possible to..." sounds much more polite than "Can I get...".' },
        },
        {
          en: 'Is this [repair] covered under the [warranty]?',
          vi: '[Việc sửa chữa] này có nằm trong diện [bảo hành] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt /rɪˈsiːt/',
          ipa: '/rɪˈsiːt/',
          tip: { vi: 'Chữ "p" hoàn toàn CÂM! Đọc là rì-SÍT, không đọc "rì-síp".', en: 'The "p" is completely silent: rih-SEET.' },
          example: 'receipt · refund · warranty',
        },
        {
          sound: 'defective /dɪˈfek.tɪv/',
          ipa: '/dɪˈfek.tɪv/',
          tip: { vi: 'Nhấn âm 2 FEK: đì-FÉK-tịv, bật nhẹ /v/ cuối.', en: 'Stress FEK: dih-FEK-tiv with a clear final /v/.' },
          example: 'defective · exchange · store credit',
        },
      ],
      audioLines: [
        'Hi there, I bought this coffee maker here three days ago, and I have the receipt.',
        'Unfortunately, it turns out to be defective because the heater will not turn on.',
        'Since it is still under the thirty-day return policy, I would like a full refund.',
        'If a refund is not possible, I would be happy to exchange it for a working unit.',
        'Could you also confirm whether the replacement carries the same one-year warranty?',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách phát âm "receipt" (câm âm p) và "warranty".', en: 'Listen to the 5 lines, noting silent "p" in "receipt".' },
        { vi: 'Thu âm lời đề nghị đổi hoặc hoàn tiền cho một món đồ bị lỗi.', en: 'Record a polite request for a refund or exchange.' },
      ],
      voicePromptEn: 'I bought these headphones yesterday with the receipt, and they are defective. Would it be possible to get a refund?',
      voicePromptVi: 'Tôi mua tai nghe này hôm qua có hóa đơn, nhưng nó bị lỗi. Tôi có thể được hoàn tiền không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại tại quầy dịch vụ khách hàng!', en: 'Day 2: Listening at the customer service desk!' },
    },
    {
      dayNumber: 2,
      slug: 'customer-service-counter',
      title: { vi: 'Tại quầy Dịch vụ Khách hàng', en: 'At the Customer Service Counter' },
      subtitle: { vi: 'return policy, within 30 days, proof of purchase, inspect', en: 'Understand store policies and staff questions' },
      goal: {
        vi: 'Nghe hiểu nhân viên hỏi thông tin đơn hàng và giải thích chính sách đổi trả.',
        en: 'Understand staff questions about receipts, timelines, and store return policies.',
      },
      intro: {
        vi: 'Khi mang hàng ra quầy, nhân viên thường hỏi hóa đơn, lý do trả và tình trạng sản phẩm. Hãy luyện nghe các cụm từ quen thuộc này.',
        en: 'At the counter, staff will check your proof of purchase, inspect the item, and explain your options.',
      },
      vocab: [
        { en: 'return policy', ipa: '/rɪˈtɜːrn ˈpɑːl.ə.si/', vi: 'chính sách đổi trả', example: 'Our return policy allows exchanges within 30 days.', exampleVi: 'Chính sách đổi trả của chúng tôi cho phép đổi trong 30 ngày.' },
        { en: 'proof of purchase', ipa: '/pruːf əv ˈpɜːr.tʃəs/', vi: 'bằng chứng mua hàng', example: 'A bank statement counts as proof of purchase.', exampleVi: 'Sao kê ngân hàng cũng được tính là bằng chứng mua hàng.' },
        { en: 'original packaging', ipa: '/əˈrɪdʒ.ə.nəl ˈpæk.ɪ.dʒɪŋ/', vi: 'bao bì / hộp nguyên bản', example: 'Please bring the item in its original packaging.', exampleVi: 'Vui lòng mang sản phẩm kèm hộp nguyên bản.' },
        { en: 'inspect', ipa: '/ɪnˈspekt/', vi: 'kiểm tra kỹ', example: 'Let me inspect the screen for any scratches.', exampleVi: 'Để tôi kiểm tra màn hình xem có vết xước nào không.' },
        { en: 'in stock', ipa: '/ɪn stɑːk/', vi: 'còn hàng trong kho', example: 'We have that model in stock right now.', exampleVi: 'Hiện tại chúng tôi đang có sẵn mẫu đó trong kho.' },
      ],
      patterns: [
        {
          en: 'As long as it is within [30 days] and in [original packaging], we can [process a refund].',
          vi: 'Miễn là trong vòng [30 ngày] và còn [bao bì gốc], chúng tôi có thể [hoàn tiền].',
        },
        {
          en: 'It takes [three to five business days] for the refund to show up on your card.',
          vi: 'Mất khoảng [3 đến 5 ngày làm việc] để tiền hoàn hiển thị lại trên thẻ của bạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'purchase /ˈpɜːr.tʃəs/',
          ipa: '/ˈpɜːr.tʃəs/',
          tip: { vi: 'Nhấn âm đầu PƠR: PƠR-chợt, âm cuối /s/ nhẹ.', en: 'Stress PUR: PUR-chuhs, not pur-CHASE.' },
          example: 'proof of purchase · return policy · inspect',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good afternoon. How can I help you today?' },
        { speaker: 'B', text: 'Hi, I ordered this blender online last week, but the lid arrived cracked.' },
        { speaker: 'A', text: 'I am sorry to hear that. Do you have your order number or proof of purchase?' },
        { speaker: 'B', text: 'Yes, here is the confirmation email on my phone, and I kept the original packaging.' },
        { speaker: 'A', text: 'Thank you. Let me inspect it quickly. Would you like a replacement or a refund?' },
        { speaker: 'B', text: 'A replacement would be great if you have one in stock.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 lần và trả lời 3 câu hỏi kiểm tra.', en: 'Listen twice and answer the 3 comprehension questions.' },
        { vi: 'Đọc lại 2 câu dùng "proof of purchase" và "original packaging".', en: 'Practice saying "proof of purchase" and "original packaging".' },
      ],
      voicePromptEn: 'I kept the original packaging and my proof of purchase. Would you like to inspect the item?',
      voicePromptVi: 'Tôi vẫn giữ bao bì gốc và bằng chứng mua hàng. Bạn có muốn kiểm tra sản phẩm không?',
      nextDayTeaser: { vi: 'Ngày 3: Khiếu nại lịch sự nhưng kiên quyết bằng Softeners!', en: 'Day 3: Polite yet firm complaints using softeners!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w117d2-q1',
            question: { vi: 'Chiếc máy xay sinh tố của khách bị vấn đề gì?', en: 'What is wrong with the customer’s blender?' },
            options: ['The motor is too loud', 'The lid arrived cracked', 'The wrong color was sent'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "the lid arrived cracked." (nắp bị nứt khi giao đến).', en: 'The customer says the lid arrived cracked.' },
          },
          {
            id: 'w117d2-q2',
            question: { vi: 'Khách dùng gì làm bằng chứng mua hàng?', en: 'What does the customer show as proof of purchase?' },
            options: ['A paper receipt', 'A bank statement', 'A confirmation email on the phone'],
            correctIndex: 2,
            explanation: { vi: 'Khách đưa "the confirmation email on my phone".', en: 'The customer shows the confirmation email on their phone.' },
          },
          {
            id: 'w117d2-q3',
            question: { vi: 'Khách chọn phương án giải quyết nào?', en: 'Which solution does the customer prefer?' },
            options: ['A replacement if in stock', 'Store credit', 'A partial discount'],
            correctIndex: 0,
            explanation: { vi: 'Khách nói: "A replacement would be great if you have one in stock."', en: 'The customer prefers a replacement if it is in stock.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'polite-firm-complaints',
      title: { vi: 'Khiếu nại lịch sự nhưng kiên quyết', en: 'Polite Yet Firm Complaints' },
      subtitle: { vi: 'I understand, however..., I was under the impression that..., escalate', en: 'Stay calm and persuasive when policies feel unfair' },
      goal: {
        vi: 'Dùng cấu trúc làm mềm câu (softeners) để khiếu nại hiệu quả mà không gây căng thẳng.',
        en: 'Use polite softeners and clear facts to resolve difficult customer service issues.',
      },
      intro: {
        vi: 'Nổi nóng thường phản tác dụng. Người bản xứ dùng các cụm như "I appreciate your help, however..." hoặc "I was under the impression that..." để vừa giữ hòa khí vừa bảo vệ quyền lợi.',
        en: 'Staying calm gets better results. Softeners like "I appreciate your help, however..." keep the tone respectful while standing your ground.',
      },
      vocab: [
        { en: 'under the impression', ipa: '/ˈʌn.dɚ ði ɪmˈpreʃ.ən/', vi: 'từng nghĩ rằng / được hiểu là', example: 'I was under the impression that shipping was free.', exampleVi: 'Tôi cứ tưởng là phí giao hàng được miễn phí.' },
        { en: 'overcharge', ipa: '/ˌoʊ.vɚˈtʃɑːrdʒ/', vi: 'tính tiền quá mức / tính sai tăng thêm', example: 'I think I was overcharged on this bill.', exampleVi: 'Tôi nghĩ hóa đơn này đã tính thừa tiền của tôi.' },
        { en: 'supervisor', ipa: '/ˈsuː.pɚ.vaɪ.zɚ/', vi: 'người giám sát / quản lý ca', example: 'Could I speak with a supervisor if needed?', exampleVi: 'Nếu cần thì tôi có thể trao đổi với quản lý ca được không?' },
        { en: 'resolve', ipa: '/rɪˈzɑːlv/', vi: 'giải quyết ổn thỏa', example: 'I would really like to resolve this today.', exampleVi: 'Tôi rất mong vấn đề này được giải quyết ngay hôm nay.' },
        { en: 'waive', ipa: '/weɪv/', vi: 'miễn (phí, tiền phạt)', example: 'Could you waive the restocking fee this time?', exampleVi: 'Lần này bên bạn có thể miễn phí nhập kho lại được không?' },
      ],
      patterns: [
        {
          en: 'I appreciate your help, however, [the product stopped working after two days].',
          vi: 'Tôi rất cảm kích sự hỗ trợ của bạn, tuy nhiên [sản phẩm đã ngừng hoạt động chỉ sau 2 ngày].',
        },
        {
          en: 'I was under the impression that [this service was covered under warranty].',
          vi: 'Tôi được biết / cứ nghĩ rằng [dịch vụ này nằm trong gói bảo hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'supervisor /ˈsuː.pɚ.vaɪ.zɚ/',
          ipa: '/ˈsuː.pɚ.vaɪ.zɚ/',
          tip: { vi: 'Nhấn âm đầu SU: SÚ-pờ-vai-zờ.', en: 'Stress SU: SOO-per-vy-zer.' },
          example: 'supervisor · resolve · waive',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am sorry, sir, but our policy says there is a fifteen percent restocking fee.' },
        { speaker: 'B', text: 'I understand your policy, however, the item was defective when I opened it.' },
        { speaker: 'A', text: 'Let me double-check the system to see if I can adjust that.' },
        { speaker: 'B', text: 'I would really appreciate it if you could waive the fee, as I was under the impression defective items were exempt.' },
        { speaker: 'A', text: 'You are right. Let me ask my supervisor to approve the fee waiver so we can resolve this for you.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách người B dùng "I understand..., however..." để giữ thái độ bình tĩnh.', en: 'Notice how Speaker B uses "I understand..., however..." to stay calm.' },
        { vi: 'Trả lời 3 câu hỏi trắc nghiệm nghe hiểu.', en: 'Complete the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'I appreciate your help, however, the item arrived damaged. Could you waive the return fee?',
      voicePromptVi: 'Tôi rất cảm kích sự hỗ trợ của bạn, tuy nhiên món hàng bị hỏng khi giao đến. Bạn có thể miễn phí đổi trả được không?',
      nextDayTeaser: { vi: 'Ngày 4: Gọi điện hoặc chat khiếu nại đơn hàng giao sai!', en: 'Day 4: Calling or chatting about a wrong delivery!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn đối thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w117d3-q1',
            question: { vi: 'Nhân viên ban đầu nhắc đến khoản phí gì?', en: 'What fee does the staff member initially mention?' },
            options: ['A 15% restocking fee', 'A late return fee', 'A shipping surcharge'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "there is a fifteen percent restocking fee."', en: 'They mention a 15% restocking fee.' },
          },
          {
            id: 'w117d3-q2',
            question: { vi: 'Tại sao khách hàng đề nghị miễn khoản phí đó?', en: 'Why does the customer ask to waive the fee?' },
            options: ['Because they are a VIP member', 'Because the item was defective out of the box', 'Because they lost the receipt'],
            correctIndex: 1,
            explanation: { vi: 'Khách giải thích: "the item was defective when I opened it."', en: 'The item was defective when opened.' },
          },
          {
            id: 'w117d3-q3',
            question: { vi: 'Nhân viên làm gì để giải quyết?', en: 'What does the staff member do to resolve it?' },
            options: ['Refuses the return', 'Asks a supervisor to approve the fee waiver', 'Offers a 5% coupon instead'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói sẽ nhờ "supervisor to approve the fee waiver".', en: 'They ask their supervisor to approve the fee waiver.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'warranty-claim-call',
      title: { vi: 'Gọi điện yêu cầu bảo hành', en: 'Filing a Warranty Claim by Phone' },
      subtitle: { vi: 'serial number, malfunction, repair center, claim number', en: 'Provide device details and track your repair claim' },
      goal: {
        vi: 'Nghe và cung cấp số seri, mô tả lỗi kỹ thuật và ghi nhận mã hồ sơ bảo hành.',
        en: 'Give a serial number, describe a malfunction, and note a warranty claim number.',
      },
      intro: {
        vi: 'Khi đồ điện tử hỏng trong thời gian bảo hành, bạn thường phải gọi tổng đài hỗ trợ kỹ thuật. Hãy luyện nghe quy trình chuẩn này.',
        en: 'When electronics malfunction under warranty, support agents walk you through troubleshooting and a claim number.',
      },
      vocab: [
        { en: 'serial number', ipa: '/ˈsɪr.i.əl ˈnʌm.bɚ/', vi: 'số sê-ri máy', example: 'The serial number is printed on the bottom label.', exampleVi: 'Số sê-ri được in ở nhãn dưới đáy máy.' },
        { en: 'malfunction', ipa: '/ˌmælˈfʌŋk.ʃən/', vi: 'trục trặc kỹ thuật', example: 'The screen started to malfunction after an update.', exampleVi: 'Màn hình bắt đầu trục trặc sau khi cập nhật.' },
        { en: 'troubleshoot', ipa: '/ˈtrʌb.əl.ʃuːt/', vi: 'kiểm tra khắc phục sự cố', example: 'We tried to troubleshoot the issue over the phone.', exampleVi: 'Chúng tôi đã thử khắc phục sự cố qua điện thoại.' },
        { en: 'claim number', ipa: '/kleɪm ˈnʌm.bɚ/', vi: 'mã số yêu cầu bảo hành', example: 'Please keep this claim number for your records.', exampleVi: 'Vui lòng lưu lại mã yêu cầu bảo hành này.' },
        { en: 'authorized repair center', ipa: '/ˈɔː.θə.raɪzd rɪˈper ˈsen.tɚ/', vi: 'trung tâm sửa chữa ủy quyền', example: 'Drop it off at an authorized repair center.', exampleVi: 'Hãy mang máy đến trung tâm sửa chữa ủy quyền.' },
      ],
      patterns: [
        {
          en: 'I have already tried [restarting it], but the [battery] still [drains quickly].',
          vi: 'Tôi đã thử [khởi động lại rồi], nhưng [pin] vẫn [tụt rất nhanh].',
        },
        {
          en: 'Could you email me the [claim number] and the [shipping label]?',
          vi: 'Bạn có thể gửi email cho tôi [mã bảo hành] và [nhãn gửi hàng] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'authorized /ˈɔː.θə.raɪzd/',
          ipa: '/ˈɔː.θə.raɪzd/',
          tip: { vi: 'Đặt lưỡi giữa hai răng cho âm /θ/ ở "th": Ó-thờ-raizd.', en: 'Use a clear /θ/ sound: AW-thuh-ryzd.' },
          example: 'authorized · malfunction · serial number',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Tech Support, this is Jordan. Can I have your serial number, please?' },
        { speaker: 'B', text: 'Sure, it is S-N-4-8-2-9-X. My tablet keeps shutting down randomly.' },
        { speaker: 'A', text: 'Got it. Your warranty is valid until November. Have you tried resetting it?' },
        { speaker: 'B', text: 'Yes, I already tried a factory reset, and it still malfunctions.' },
        { speaker: 'A', text: 'Alright, I am opening a warranty claim. Your claim number is W-904, and you can visit our authorized repair center.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và ghi nhớ thông tin số sê-ri, lỗi và mã bảo hành.', en: 'Listen for the serial number, issue, and claim number.' },
        { vi: 'Trả lời 3 câu hỏi kiểm tra.', en: 'Answer the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'I already tried resetting the device, but it still malfunctions. Could you email me the claim number?',
      voicePromptVi: 'Tôi đã thử đặt lại thiết bị rồi nhưng nó vẫn trục trặc. Bạn có thể gửi email mã bảo hành cho tôi không?',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại trọn vẹn một tình huống đổi trả & bảo hành!', en: 'Day 5: Narrate a full return & warranty experience!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen and choose the correct information.' },
        items: [
          {
            id: 'w117d4-q1',
            question: { vi: 'Chiếc máy tính bảng gặp lỗi gì?', en: 'What problem is the tablet having?' },
            options: ['The speaker has no sound', 'It keeps shutting down randomly', 'The charger is missing'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "My tablet keeps shutting down randomly."', en: 'The tablet keeps shutting down randomly.' },
          },
          {
            id: 'w117d4-q2',
            question: { vi: 'Khách đã tự thử cách nào trước khi gọi?', en: 'What has the customer already tried?' },
            options: ['Replacing the battery', 'A factory reset', 'Updating the browser'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I already tried a factory reset".', en: 'The customer already tried a factory reset.' },
          },
          {
            id: 'w117d4-q3',
            question: { vi: 'Mã hồ sơ bảo hành là gì?', en: 'What is the warranty claim number?' },
            options: ['SN-4829X', 'W-904', 'N-117'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên báo: "Your claim number is W-904".', en: 'The claim number is W-904.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'complaint-summary-story',
      title: { vi: 'Tổng hợp: Trình bày & Giải quyết khiếu nại', en: 'Putting It Together: Resolving a Complaint' },
      subtitle: { vi: 'Nói mạch lạc từ lúc phát hiện lỗi đến khi nhận kết quả', en: 'Explain the issue, policy check, and resolution clearly' },
      goal: {
        vi: 'Trình bày mạch lạc một sự cố mua hàng và cách thương lượng lịch sự.',
        en: 'Present a product issue and negotiate a fair outcome smoothly.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép toàn bộ từ vựng và cấu trúc Tuần 117 thành một đoạn trình bày 5 câu hoàn chỉnh.',
        en: 'Today you combine the week’s vocabulary and polite softeners into a cohesive 5-sentence explanation.',
      },
      vocab: [
        { en: 'reasonable', ipa: '/ˈriː.zən.ə.bəl/', vi: 'hợp lý, phải chăng', example: 'That sounds like a reasonable solution.', exampleVi: 'Nghe có vẻ là một giải pháp hợp lý đấy.' },
        { en: 'confirmation', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən/', vi: 'xác nhận (email/giấy tờ)', example: 'Please send me a written confirmation.', exampleVi: 'Vui lòng gửi cho tôi xác nhận bằng văn bản.' },
      ],
      patterns: [
        {
          en: 'First, [what went wrong]. I understand [policy], however, [reason]. Ideally, I would like [solution].',
          vi: 'Trước hết, [sự cố]. Tôi hiểu [chính sách], tuy nhiên [lý do]. Lý tưởng nhất là tôi muốn [giải pháp].',
        },
      ],
      pronunciation: [
        {
          sound: 'reasonable /ˈriː.zən.ə.bəl/',
          ipa: '/ˈriː.zən.ə.bəl/',
          tip: { vi: 'Đọc gọn 3–4 nhịp: RÍ-zờ-nờ-bồl.', en: 'Stress REE: REE-zuh-nuh-buhl.' },
          example: 'reasonable · confirmation · warranty',
        },
      ],
      audioLines: [
        'Last week, I bought a wireless keyboard that turned out to be defective.',
        'Several keys stopped responding right after I took it out of the original packaging.',
        'I brought the receipt to the store and politely asked for a full refund.',
        'At first, the clerk mentioned a restocking fee, but I explained the issue calmly.',
        'In the end, the supervisor waived the fee and gave me a written confirmation.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 2 lần và chú ý ngữ điệu điềm tĩnh, dứt khoát.', en: 'Listen twice and mirror the calm, clear tone.' },
        { vi: 'Tự kể lại một tình huống đổi trả của bạn trong 45–60 giây.', en: 'Record a 45–60 second summary of a return scenario.' },
      ],
      voicePromptEn: 'The item turned out to be defective, so I brought the receipt and politely asked the supervisor to waive the fee.',
      voicePromptVi: 'Món đồ hóa ra bị lỗi, nên tôi mang hóa đơn đến và lịch sự nhờ quản lý miễn khoản phí đó.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh tại quầy bảo hành!', en: 'Day 6: Speed Drill at the returns desk!' },
    },
    {
      dayNumber: 6,
      slug: 'week117-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đổi trả & Khiếu nại', en: 'Speed Drill: Returns & Complaints' },
      subtitle: { vi: 'Phản xạ trong 4–5 giây khi nhân viên hỏi đáp', en: 'Respond in 4–5 seconds at customer service' },
      goal: {
        vi: 'Trả lời tức thì các câu hỏi thường gặp về hóa đơn, lỗi sản phẩm và yêu cầu hoàn tiền.',
        en: 'Respond immediately to common return-desk questions.',
      },
      intro: {
        vi: 'Bật đồng hồ và trả lời gọn, lịch sự, đúng trọng tâm trong 4–5 giây mỗi câu!',
        en: 'Beat the timer with polite, clear answers in 4–5 seconds each!',
      },
      vocab: [
        { en: 'in good condition', ipa: '/ɪn ɡʊd kənˈdɪʃ.ən/', vi: 'trong tình trạng tốt', example: 'Everything else is still in good condition.', exampleVi: 'Mọi thứ khác vẫn còn trong tình trạng tốt.' },
      ],
      patterns: [
        {
          en: 'Yes, I have [the receipt], and I would like [a refund / an exchange].',
          vi: 'Vâng, tôi có [hóa đơn], và tôi muốn [hoàn tiền / đổi hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'condition /kənˈdɪʃ.ən/',
          ipa: '/kənˈdɪʃ.ən/',
          tip: { vi: 'Nhấn âm 2 DISH: kần-ĐÍ-shần.', en: 'Stress DISH: kuhn-DISH-uhn.' },
          example: 'condition · receipt · refund',
        },
      ],
      audioLines: [
        'Would you like a refund or an exchange? I would prefer a full refund, please.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I have the original receipt, and I would like to exchange this for a working unit.',
      voicePromptVi: 'Tôi có hóa đơn gốc, và tôi muốn đổi cái này lấy một chiếc hoạt động bình thường.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý khiếu nại cùng nhân viên quầy dịch vụ!', en: 'Day 7: Role-play resolving a complaint at the service desk!' },
      speedDrill: [
        {
          id: 'w117-sd1',
          questionEn: 'Do you have your receipt or proof of purchase?',
          questionVi: 'Bạn có hóa đơn hay bằng chứng mua hàng không?',
          responseSeconds: 4,
          modelAnswerEn: 'Yes, I have the original receipt and my confirmation email right here.',
          hintVi: 'Dùng "original receipt" hoặc "proof of purchase".',
        },
        {
          id: 'w117-sd2',
          questionEn: 'What seems to be the problem with the item?',
          questionVi: 'Sản phẩm gặp vấn đề gì vậy ạ?',
          responseSeconds: 5,
          modelAnswerEn: 'It turns out to be defective—the power button does not respond at all.',
          hintVi: 'Dùng "turns out to be defective".',
        },
        {
          id: 'w117-sd3',
          questionEn: 'Would you prefer a refund or an exchange?',
          questionVi: 'Bạn muốn hoàn tiền hay đổi sản phẩm khác?',
          responseSeconds: 4,
          modelAnswerEn: 'I would prefer a full refund to my credit card, please.',
          hintVi: 'Nêu rõ "full refund" hoặc "exchange".',
        },
        {
          id: 'w117-sd4',
          questionEn: 'There is usually a 10% restocking fee. Is that okay?',
          questionVi: 'Thường có phí nhập kho 10%. Bạn thấy ổn chứ?',
          responseSeconds: 5,
          modelAnswerEn: 'I understand your policy, however, the item arrived damaged. Could you waive the fee?',
          hintVi: 'Dùng "I understand..., however... Could you waive...?"',
        },
        {
          id: 'w117-sd5',
          questionEn: 'Have you tried troubleshooting it at home?',
          questionVi: 'Bạn đã thử tự kiểm tra khắc phục ở nhà chưa?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, I already tried restarting it, but it still malfunctions.',
          hintVi: 'Dùng "I already tried..., but it still malfunctions."',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week117-roleplay',
      title: { vi: 'Nhập vai: Thương lượng Đổi trả & Bảo hành', en: 'Role-Play: Negotiating a Return' },
      subtitle: { vi: 'Hội thoại 8 lượt tại quầy dịch vụ khách hàng', en: '8-turn customer service desk role-play' },
      goal: {
        vi: 'Trình bày lỗi sản phẩm, đưa bằng chứng mua hàng và thương lượng miễn phí đổi trả lịch sự.',
        en: 'Explain a defect, show proof of purchase, and politely negotiate a fee waiver.',
      },
      intro: {
        vi: 'Bạn mang một chiếc tai nghe chống ồn mới mua 3 ngày nhưng bị rè một bên ra quầy dịch vụ gặp nhân viên Alex. Hãy giữ thái độ điềm tĩnh và thuyết phục nhé!',
        en: 'You bring back 3-day-old noise-canceling headphones with a buzzing left earcup to Alex at customer service.',
      },
      vocab: [
        { en: 'noise-canceling', ipa: '/ˈnɔɪz ˌkæn.səl.ɪŋ/', vi: 'chống ồn', example: 'The noise-canceling feature stopped working.', exampleVi: 'Tính năng chống ồn đã ngừng hoạt động.' },
      ],
      patterns: [
        {
          en: 'I appreciate your help, however, [the product is defective], so I would like [a replacement / fee waiver].',
          vi: 'Tôi rất cảm kích sự hỗ trợ của bạn, tuy nhiên [sản phẩm bị lỗi], nên tôi muốn [đổi mới / miễn phí].',
        },
      ],
      pronunciation: [
        {
          sound: 'replacement /rɪˈpleɪs.mənt/',
          ipa: '/rɪˈpleɪs.mənt/',
          tip: { vi: 'Nhấn âm 2 PLACE: rì-PLÊI-smầnt.', en: 'Stress PLACE: rih-PLAYS-muhnt.' },
          example: 'replacement · warranty · supervisor',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to Customer Service. How can I help you today?' },
        { speaker: 'B', text: 'Hi Alex, I bought these headphones three days ago, and the left side is defective.' },
        { speaker: 'A', text: 'Do you have your receipt and original packaging?' },
        { speaker: 'B', text: 'Yes, I have both right here. I would like to exchange them if you have a pair in stock.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Alex và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'I understand your policy, however, the headphones were defective out of the box. Could you waive the fee?',
      voicePromptVi: 'Tôi hiểu chính sách của cửa hàng, tuy nhiên tai nghe bị lỗi ngay từ lúc mở hộp. Bạn có thể miễn khoản phí đó không?',
      nextDayTeaser: { vi: 'Tuần 118: Quản lý tài chính cá nhân, lập ngân sách & tiết kiệm!', en: 'Week 118: Personal Finance, Budgeting & Saving!' },
      rolePlay: {
        scenario: { vi: 'Đổi trả tai nghe bị lỗi tại quầy dịch vụ khách hàng với nhân viên Alex.', en: 'Returning defective headphones at customer service with Alex.' },
        partnerName: 'Alex (Customer Service)',
        learnerRole: 'Customer returning a defective item',
        lines: [
          { speaker: 'partner', en: 'Hi there! Welcome to Customer Service. What brings you in today?', vi: 'Chào bạn! Chào mừng đến quầy Dịch vụ Khách hàng. Hôm nay mình có thể giúp gì cho bạn?' },
          { speaker: 'learner', en: 'Hi Alex. I bought these headphones three days ago, and they turned out to be defective.', vi: 'Chào Alex. Tôi mua tai nghe này 3 ngày trước và hóa ra nó bị lỗi.', hint: { vi: 'Nêu rõ thời gian mua và dùng "turned out to be defective".', en: 'State when you bought it and use "turned out to be defective".' } },
          { speaker: 'partner', en: 'I am sorry to hear that. What seems to be the issue, and do you have your receipt?', vi: 'Rất tiếc khi nghe vậy. Nó bị lỗi gì và bạn có mang hóa đơn không?' },
          { speaker: 'learner', en: 'The left earcup makes a loud buzzing sound. Here is my receipt and the original packaging.', vi: 'Bên tai trái bị rè rất to. Đây là hóa đơn và hộp nguyên bản của nó.', hint: { vi: 'Mô tả lỗi cụ thể và đưa hóa đơn + hộp.', en: 'Describe the issue and present receipt + packaging.' } },
          { speaker: 'partner', en: 'Thank you. Normally open-box returns have a 10% restocking fee. Would you like a refund or an exchange?', vi: 'Cảm ơn bạn. Thường hàng đã mở hộp sẽ có phí nhập kho 10%. Bạn muốn hoàn tiền hay đổi cái mới?' },
          { speaker: 'learner', en: 'I understand your policy, however, the headphones are defective. Could you waive the fee and give me an exchange?', vi: 'Tôi hiểu chính sách của bạn, tuy nhiên tai nghe bị lỗi. Bạn có thể miễn phí đó và đổi cái mới giúp tôi không?', hint: { vi: 'Dùng "I understand..., however..." và "waive the fee".', en: 'Use "I understand..., however..." and "waive the fee".' } },
          { speaker: 'partner', en: 'Let me check with my supervisor... Good news, we waived the fee, and we have a new pair in stock!', vi: 'Để tôi hỏi quản lý... Tin vui là bên tôi miễn phí đó và đang có sẵn tai nghe mới trong kho!' },
          { speaker: 'learner', en: 'Thank you so much! Could you confirm if the new pair keeps the full one-year warranty?', vi: 'Cảm ơn bạn rất nhiều! Bạn xác nhận giúp tôi chiếc mới vẫn được bảo hành đủ một năm chứ?', hint: { vi: 'Hỏi xác nhận về thời hạn bảo hành mới.', en: 'Confirm the warranty on the replacement.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w117-c1', label: { vi: 'Dùng chuẩn từ vựng đổi trả & bảo hành', en: 'Accurate return & warranty vocabulary' }, description: { vi: 'Sử dụng đúng receipt, defective, original packaging, waive, warranty.', en: 'Used receipt, defective, original packaging, waive, and warranty naturally.' }, maxPoints: 5 },
        { id: 'w117-c2', label: { vi: 'Thương lượng lịch sự nhưng kiên quyết', en: 'Polite yet firm negotiation' }, description: { vi: 'Dùng softeners (I understand..., however...) mà không gây căng thẳng.', en: 'Used polite softeners to negotiate a fair outcome.' }, maxPoints: 5 },
        { id: 'w117-c3', label: { vi: 'Phát âm chuẩn các từ dễ sai', en: 'Clear pronunciation of key terms' }, description: { vi: 'Không đọc âm p trong receipt; nhấn đúng defective, warranty.', en: 'Silent p in receipt; accurate stress on defective and warranty.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_118 = buildWeekLessons({
  weekNumber: 118,
  level: 'Level A2→B1',
  weekTitleVi: 'Quản lý tài chính cá nhân & Tiết kiệm',
  weekTitleEn: 'Personal Finance, Budgeting & Saving',
  days: [
    {
      dayNumber: 1,
      slug: 'budgeting-saving-core',
      title: { vi: 'Ngân sách & Chi tiêu: Budget, Expenses, Savings', en: 'Budgeting Basics: Income & Expenses' },
      subtitle: { vi: 'budget, fixed expenses, set aside, emergency fund, overspend', en: 'Talk about monthly money habits clearly' },
      goal: {
        vi: 'Mô tả thu nhập, chi phí cố định và mục tiêu tiết kiệm hàng tháng bằng tiếng Anh.',
        en: 'Describe monthly income, fixed expenses, and saving goals naturally.',
      },
      intro: {
        vi: 'Tuần 118 giúp bạn nói chuyện tự tin về tài chính cá nhân: lập ngân sách, cắt giảm chi tiêu không cần thiết và xây dựng quỹ dự phòng.',
        en: 'Week 118 equips you to discuss personal budgets, trim unnecessary spending, and build an emergency fund.',
      },
      vocab: [
        { en: 'budget', ipa: '/ˈbʌdʒ.ɪt/', vi: 'ngân sách (kế hoạch thu chi)', example: 'I stick to a strict monthly budget.', exampleVi: 'Tôi tuân thủ một ngân sách hàng tháng khá chặt chẽ.' },
        { en: 'fixed expenses', ipa: '/fɪkst ɪkˈspen.sɪz/', vi: 'chi phí cố định (tiền nhà, điện nước...)', example: 'Rent and utilities are my main fixed expenses.', exampleVi: 'Tiền thuê nhà và điện nước là các chi phí cố định chính của tôi.' },
        { en: 'set aside', ipa: '/set əˈsaɪd/', vi: 'để dành riêng ra', example: 'I try to set aside 20% of my paycheck.', exampleVi: 'Tôi cố gắng để dành 20% tiền lương.' },
        { en: 'emergency fund', ipa: '/ɪˈmɜːr.dʒən.si fʌnd/', vi: 'quỹ dự phòng khẩn cấp', example: 'An emergency fund covers at least three months of bills.', exampleVi: 'Quỹ dự phòng nên đủ trang trải ít nhất 3 tháng hóa đơn.' },
        { en: 'overspend', ipa: '/ˌoʊ.vɚˈspend/', vi: 'chi tiêu quá tay', example: 'It is easy to overspend on dining out.', exampleVi: 'Rất dễ chi tiêu quá tay vào việc ăn hàng.' },
        { en: 'track', ipa: '/træk/', vi: 'theo dõi, ghi chép lại', example: 'I use an app to track every expense.', exampleVi: 'Tôi dùng một ứng dụng để theo dõi mọi khoản chi.' },
      ],
      patterns: [
        {
          en: 'I try to set aside [15%] of my income for [my emergency fund].',
          vi: 'Tôi cố gắng để dành [15%] thu nhập cho [quỹ dự phòng khẩn cấp].',
        },
        {
          en: 'My fixed expenses take up about [half] of my monthly budget.',
          vi: 'Các chi phí cố định chiếm khoảng [một nửa] ngân sách hàng tháng của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'budget /ˈbʌdʒ.ɪt/',
          ipa: '/ˈbʌdʒ.ɪt/',
          tip: { vi: 'Âm giữa là /dʒ/ (chữ d câm nhẹ): BẤT-jịt.', en: 'The "d" blends into /dʒ/: BUH-jit.' },
          example: 'budget · emergency fund · expenses',
        },
      ],
      audioLines: [
        'At the start of each month, I review my budget and list my fixed expenses.',
        'Rent, groceries, and transportation take up around fifty percent of my income.',
        'I automatically set aside twenty percent into a separate emergency fund.',
        'To avoid overspending, I track my coffee and dining-out habits in an app.',
        'Having a clear plan gives me much more peace of mind.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu về cách chia ngân sách hàng tháng.', en: 'Listen to the 5 lines on monthly budgeting.' },
        { vi: 'Thu âm 2 câu về tỷ lệ chi phí cố định và tiết kiệm của bạn.', en: 'Record 2 sentences about your expenses and savings.' },
      ],
      voicePromptEn: 'I track my fixed expenses in an app and set aside twenty percent of my income for an emergency fund.',
      voicePromptVi: 'Tôi theo dõi các chi phí cố định bằng ứng dụng và để dành 20% thu nhập vào quỹ dự phòng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tư vấn mở tài khoản tiết kiệm & lãi suất!', en: 'Day 2: Listening to a savings account & interest rate chat!' },
    },
    {
      dayNumber: 2,
      slug: 'savings-interest-rates',
      title: { vi: 'Tài khoản Tiết kiệm & Lãi suất', en: 'Savings Accounts & Interest Rates' },
      subtitle: { vi: 'interest rate, automatic transfer, minimum balance, withdraw', en: 'Understand banking terms for saving money' },
      goal: {
        vi: 'Nghe hiểu thông tin về lãi suất, chuyển khoản tự động và điều kiện rút tiền.',
        en: 'Understand interest rates, automatic transfers, and account requirements.',
      },
      intro: {
        vi: 'Khi mở tài khoản tiết kiệm hoặc nghe chuyên viên ngân hàng tư vấn, bạn sẽ gặp các cụm như "high-yield savings", "interest rate" và "minimum balance".',
        en: 'When opening a savings account, bankers explain interest rates, automatic transfers, and minimum balance rules.',
      },
      vocab: [
        { en: 'interest rate', ipa: '/ˈɪn.trəst reɪt/', vi: 'lãi suất', example: 'This account offers a 4.5% annual interest rate.', exampleVi: 'Tài khoản này có lãi suất 4,5% một năm.' },
        { en: 'automatic transfer', ipa: '/ˌɔː.təˈmæt.ɪk ˈtræns.fɚ/', vi: 'chuyển khoản tự động', example: 'Set up an automatic transfer on payday.', exampleVi: 'Hãy cài đặt chuyển khoản tự động vào ngày nhận lương.' },
        { en: 'minimum balance', ipa: '/ˈmɪn.ɪ.məm ˈbæl.əns/', vi: 'số dư tối thiểu', example: 'There is no minimum balance required.', exampleVi: 'Không yêu cầu số dư tối thiểu.' },
        { en: 'withdraw', ipa: '/wɪðˈdrɔː/', vi: 'rút tiền', example: 'You can withdraw funds anytime without a penalty.', exampleVi: 'Bạn có thể rút tiền bất cứ lúc nào mà không bị phạt.' },
        { en: 'checking account', ipa: '/ˈtʃek.ɪŋ əˈkaʊnt/', vi: 'tài khoản thanh toán hằng ngày', example: 'My salary goes straight into my checking account.', exampleVi: 'Lương của tôi chuyển thẳng vào tài khoản thanh toán.' },
      ],
      patterns: [
        {
          en: 'Is there a [minimum balance] to avoid a monthly fee?',
          vi: 'Có yêu cầu [số dư tối thiểu] để tránh phí hàng tháng không?',
        },
        {
          en: 'Can I set up an automatic transfer from my [checking] to my [savings] account?',
          vi: 'Tôi có thể cài chuyển khoản tự động từ [tài khoản thanh toán] sang [tiết kiệm] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'withdraw /wɪðˈdrɔː/',
          ipa: '/wɪðˈdrɔː/',
          tip: { vi: 'Nhấn âm 2 DRAW: uýt-ĐRO.', en: 'Stress DRAW: with-DRAW.' },
          example: 'withdraw · interest rate · balance',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! Are you looking to open a new savings account today?' },
        { speaker: 'B', text: 'Yes, I want to keep my emergency fund separate from my checking account.' },
        { speaker: 'A', text: 'Our high-yield savings account currently offers a four percent interest rate.' },
        { speaker: 'B', text: 'That sounds great. Is there a minimum balance or a penalty if I withdraw money early?' },
        { speaker: 'A', text: 'No minimum balance at all, and you can also set up an automatic transfer every payday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chú ý các điều kiện của tài khoản tiết kiệm.', en: 'Listen to the savings account terms.' },
        { vi: 'Trả lời 3 câu hỏi kiểm tra.', en: 'Answer the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'I want to set up an automatic transfer on payday and make sure there is no minimum balance.',
      voicePromptVi: 'Tôi muốn cài đặt chuyển khoản tự động vào ngày lương và đảm bảo không có yêu cầu số dư tối thiểu.',
      nextDayTeaser: { vi: 'Ngày 3: Mẹo cắt giảm chi tiêu & nói về thói quen mua sắm!', en: 'Day 3: Cutting back on spending & smart shopping habits!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại tại ngân hàng và chọn đáp án đúng.', en: 'Listen to the bank conversation and choose the correct answer.' },
        items: [
          {
            id: 'w118d2-q1',
            question: { vi: 'Tại sao khách muốn mở tài khoản tiết kiệm?', en: 'Why does the customer want a savings account?' },
            options: ['To get a new credit card', 'To keep their emergency fund separate', 'To apply for a car loan'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I want to keep my emergency fund separate from my checking account."', en: 'They want to keep their emergency fund separate.' },
          },
          {
            id: 'w118d2-q2',
            question: { vi: 'Lãi suất hiện tại của tài khoản là bao nhiêu?', en: 'What is the current interest rate?' },
            options: ['2%', '4%', '5.5%'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "currently offers a four percent interest rate."', en: 'It offers a 4% interest rate.' },
          },
          {
            id: 'w118d2-q3',
            question: { vi: 'Tài khoản này có yêu cầu số dư tối thiểu không?', en: 'Does the account require a minimum balance?' },
            options: ['Yes, $500', 'Yes, $1,000', 'No minimum balance at all'],
            correctIndex: 2,
            explanation: { vi: 'Nhân viên xác nhận: "No minimum balance at all".', en: 'No minimum balance is required.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cutting-back-spending',
      title: { vi: 'Cắt giảm chi tiêu & Tránh mua sắm bốc đồng', en: 'Cutting Costs & Impulse Buying' },
      subtitle: { vi: 'cut back on, impulse buy, subscription, pay off debt, worth it', en: 'Discuss smart financial trade-offs' },
      goal: {
        vi: 'Thảo luận về cách cắt giảm chi phí định kỳ và tránh mua sắm bốc đồng.',
        en: 'Discuss canceling unused subscriptions and avoiding impulse purchases.',
      },
      intro: {
        vi: 'Tiết kiệm không chỉ là nhịn tiêu, mà là chi tiền cho thứ thực sự đáng giá ("worth it") và cắt bỏ các gói đăng ký ít dùng ("unused subscriptions").',
        en: 'Smart saving is about cutting unused subscriptions and spending only on what is truly worth it.',
      },
      vocab: [
        { en: 'impulse buy', ipa: '/ˈɪm.pʌls baɪ/', vi: 'món đồ mua theo cảm hứng nhất thời', example: 'Wait 24 hours before making an impulse buy.', exampleVi: 'Hãy đợi 24 giờ trước khi mua một món đồ theo cảm hứng.' },
        { en: 'subscription', ipa: '/səbˈskrɪp.ʃən/', vi: 'gói đăng ký định kỳ hàng tháng', example: 'I canceled three streaming subscriptions I barely use.', exampleVi: 'Tôi đã hủy 3 gói xem phim hàng tháng mà mình hầu như chẳng dùng.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'trả hết (nợ, thẻ tín dụng)', example: 'My top priority is to pay off my credit card.', exampleVi: 'Ưu tiên hàng đầu của tôi là trả hết nợ thẻ tín dụng.' },
        { en: 'cost-effective', ipa: '/ˌkɑːst.ɪˈfek.tɪv/', vi: 'tiết kiệm, hiệu quả về chi phí', example: 'Cooking at home is much more cost-effective.', exampleVi: 'Nấu ăn ở nhà tiết kiệm chi phí hơn nhiều.' },
        { en: 'in the long run', ipa: '/ɪn ðə lɔːŋ rʌn/', vi: 'về lâu dài', example: 'Buying quality shoes saves money in the long run.', exampleVi: 'Mua giày chất lượng giúp tiết kiệm tiền về lâu dài.' },
      ],
      patterns: [
        {
          en: 'Instead of [ordering takeout every night], I started [meal prepping], which saves [a lot in the long run].',
          vi: 'Thay vì [đặt đồ ăn mỗi tối], tôi bắt đầu [chuẩn bị sẵn bữa ăn], giúp tiết kiệm [rất nhiều về lâu dài].',
        },
        {
          en: 'I realized I was wasting money on [unused subscriptions], so I [canceled them].',
          vi: 'Tôi nhận ra mình đang tốn tiền cho [các gói đăng ký không dùng], nên tôi đã [hủy chúng].',
        },
      ],
      pronunciation: [
        {
          sound: 'subscription /səbˈskrɪp.ʃən/',
          ipa: '/səbˈskrɪp.ʃən/',
          tip: { vi: 'Nhấn âm 2 SKRIP: sập-SKRÍP-shần.', en: 'Stress SKRIP: suhb-SKRIP-shuhn.' },
          example: 'subscription · impulse buy · cost-effective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did you manage to save so much for your trip this year?' },
        { speaker: 'B', text: 'Honestly, I audited my bank statement and canceled four subscriptions I forgot I had.' },
        { speaker: 'A', text: 'Those small monthly charges really add up! Anything else?' },
        { speaker: 'B', text: 'Yes, I stopped making impulse buys online and started bringing lunch to work.' },
        { speaker: 'A', text: 'That is super cost-effective. It definitely pays off in the long run.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và ghi nhớ 2 mẹo tiết kiệm của người B.', en: 'Listen for Speaker B’s two saving strategies.' },
        { vi: 'Hoàn thành 3 câu hỏi trắc nghiệm.', en: 'Complete the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'I canceled unused subscriptions and avoided impulse buys, which saved me a lot in the long run.',
      voicePromptVi: 'Tôi đã hủy các gói đăng ký không dùng và tránh mua sắm bốc đồng, điều này giúp tôi tiết kiệm rất nhiều về lâu dài.',
      nextDayTeaser: { vi: 'Ngày 4: Lập kế hoạch mục tiêu tài chính dài hạn!', en: 'Day 4: Planning long-term financial goals!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w118d3-q1',
            question: { vi: 'Người B phát hiện điều gì khi kiểm tra sao kê ngân hàng?', en: 'What did Speaker B discover on their bank statement?' },
            options: ['A bank error', 'Four forgotten subscriptions', 'An unpaid phone bill'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "canceled four subscriptions I forgot I had."', en: 'They found four forgotten subscriptions.' },
          },
          {
            id: 'w118d3-q2',
            question: { vi: 'Người B thay đổi thói quen ăn uống thế nào?', en: 'How did Speaker B change their lunch habit?' },
            options: ['Started bringing lunch to work', 'Skipped lunch completely', 'Only ate at food trucks'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "started bringing lunch to work."', en: 'They started bringing lunch to work.' },
          },
          {
            id: 'w118d3-q3',
            question: { vi: 'Cụm "in the long run" trong bài có nghĩa gì?', en: 'What does "in the long run" mean here?' },
            options: ['During a marathon', 'Over a longer period of time', 'Only for one week'],
            correctIndex: 1,
            explanation: { vi: '"In the long run" nghĩa là về lâu dài.', en: 'It means over an extended period of time.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'financial-goals-advice',
      title: { vi: 'Mục tiêu tài chính & Lời khuyên đầu tư cơ bản', en: 'Financial Goals & Smart Planning' },
      subtitle: { vi: 'short-term goal, down payment, live within your means, diversify', en: 'Discuss saving for major milestones' },
      goal: {
        vi: 'Nghe và nói về mục tiêu tài chính ngắn hạn/dài hạn như đặt cọc mua nhà hoặc nghỉ hưu.',
        en: 'Understand and talk about short-term and long-term financial milestones.',
      },
      intro: {
        vi: 'Từ việc để dành cho chuyến du lịch ngắn hạn đến tiền đặt cọc mua nhà ("down payment"), hãy học cách diễn đạt mục tiêu tài chính ở trình độ B1.',
        en: 'From short-term travel savings to a home down payment, learn how to discuss financial milestones clearly.',
      },
      vocab: [
        { en: 'down payment', ipa: '/ˈdaʊn ˌpeɪ.mənt/', vi: 'tiền trả trước / tiền đặt cọc (mua nhà, xe)', example: 'We are saving for a down payment on an apartment.', exampleVi: 'Chúng tôi đang tiết kiệm tiền trả trước để mua căn hộ.' },
        { en: 'live within one’s means', ipa: '/lɪv wɪˈðɪn wʌnz miːnz/', vi: 'chi tiêu trong khả năng thu nhập', example: 'Living within your means reduces financial stress.', exampleVi: 'Chi tiêu vừa với thu nhập giúp giảm áp lực tài chính.' },
        { en: 'financial goal', ipa: '/faɪˈnæn.ʃəl ɡoʊl/', vi: 'mục tiêu tài chính', example: 'My main financial goal this year is building savings.', exampleVi: 'Mục tiêu tài chính chính năm nay của tôi là gây dựng tiền tiết kiệm.' },
        { en: 'priority', ipa: '/praɪˈɔːr.ə.ti/', vi: 'sự ưu tiên', example: 'Paying off high-interest debt is my top priority.', exampleVi: 'Trả hết nợ lãi suất cao là ưu tiên hàng đầu của tôi.' },
      ],
      patterns: [
        {
          en: 'My [short-term / long-term] financial goal is to save enough for [a down payment].',
          vi: 'Mục tiêu tài chính [ngắn hạn / dài hạn] của tôi là tiết kiệm đủ cho [khoản trả trước].',
        },
      ],
      pronunciation: [
        {
          sound: 'financial /faɪˈnæn.ʃəl/',
          ipa: '/faɪˈnæn.ʃəl/',
          tip: { vi: 'Nhấn âm 2 NAN: phai-NÉN-shồl (hoặc phờ-NÉN-shồl).', en: 'Stress NAN: fy-NAN-shuhl.' },
          example: 'financial · priority · down payment',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you have a specific financial goal for the next two years?' },
        { speaker: 'B', text: 'Yes! First, I want to pay off my student loan, and then save for a down payment.' },
        { speaker: 'A', text: 'That is a solid plan. How do you stay motivated?' },
        { speaker: 'B', text: 'I focus on living within my means and celebrating small milestones along the way.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'My top financial goal is to live within my means and save for a down payment.',
      voicePromptVi: 'Mục tiêu tài chính hàng đầu của tôi là chi tiêu trong khả năng và tiết kiệm tiền đặt cọc mua nhà.',
      nextDayTeaser: { vi: 'Ngày 5: Trình bày kế hoạch tài chính cá nhân 60 giây!', en: 'Day 5: Present your 60-second personal finance plan!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w118d4-q1',
            question: { vi: 'Ưu tiên đầu tiên của người B là gì?', en: 'What is Speaker B’s first step?' },
            options: ['Buy a new car', 'Pay off a student loan', 'Open a business'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "First, I want to pay off my student loan".', en: 'They want to pay off their student loan first.' },
          },
          {
            id: 'w118d4-q2',
            question: { vi: 'Mục tiêu tiếp theo sau đó là gì?', en: 'What do they want to save for next?' },
            options: ['A down payment', 'A luxury watch', 'A stock portfolio'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "and then save for a down payment."', en: 'They plan to save for a down payment.' },
          },
          {
            id: 'w118d4-q3',
            question: { vi: 'Người B giữ động lực bằng cách nào?', en: 'How does Speaker B stay motivated?' },
            options: ['By working three jobs', 'Living within their means and celebrating milestones', 'Borrowing from friends'],
            correctIndex: 1,
            explanation: { vi: 'Người B tập trung sống vừa thu nhập và ăn mừng các cột mốc nhỏ.', en: 'Living within their means and celebrating small milestones.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'my-budget-plan-monologue',
      title: { vi: 'Tổng hợp: Kế hoạch Tài chính Cá nhân', en: 'Putting It Together: My Budget Plan' },
      subtitle: { vi: 'Nói mạch lạc về thu chi, cắt giảm và mục tiêu tiết kiệm', en: 'Summarize your budgeting system in 60 seconds' },
      goal: {
        vi: 'Trình bày mạch lạc thói quen quản lý tiền bạc và mục tiêu tiết kiệm của bản thân.',
        en: 'Deliver a clear 60-second summary of your budgeting habits and saving goals.',
      },
      intro: {
        vi: 'Hãy ghép các mảnh ghép từ Ngày 1–4 thành một bài nói tự nhiên về cách bạn quản lý đồng tiền của mình.',
        en: 'Combine Days 1–4 into a natural 60-second talk about how you manage your money.',
      },
      vocab: [
        { en: 'rule of thumb', ipa: '/ruːl əv θʌm/', vi: 'nguyên tắc chung dễ nhớ', example: 'The 50-30-20 rule is a helpful rule of thumb.', exampleVi: 'Quy tắc 50-30-20 là một nguyên tắc chung rất hữu ích.' },
      ],
      patterns: [
        {
          en: 'I follow the [50-30-20 rule]: [50%] for needs, [30%] for wants, and [20%] for savings.',
          vi: 'Tôi áp dụng [quy tắc 50-30-20]: [50%] cho nhu cầu thiết yếu, [30%] cho mong muốn, và [20%] cho tiết kiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'rule of thumb /ruːl əv θʌm/',
          ipa: '/ruːl əv θʌm/',
          tip: { vi: 'Chữ "b" ở cuối "thumb" hoàn toàn CÂM: /θʌm/.', en: 'The "b" in "thumb" is silent: thuhm.' },
          example: 'rule of thumb · budget · emergency fund',
        },
      ],
      audioLines: [
        'I try to follow a simple rule of thumb to manage my monthly budget.',
        'Around half of my income goes toward fixed expenses like rent and groceries.',
        'To avoid impulse buys, I track my spending and review my subscriptions every month.',
        'On payday, an automatic transfer moves twenty percent into my emergency fund.',
        'My main financial goal this year is to live within my means and stay debt-free.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự thu âm phiên bản của riêng bạn.', en: 'Listen twice and record your own 60-second budget plan.' },
      ],
      voicePromptEn: 'I follow a simple rule of thumb: half goes to fixed expenses, and twenty percent goes automatically to savings.',
      voicePromptVi: 'Tôi áp dụng một nguyên tắc đơn giản: một nửa cho chi phí cố định, và 20% tự động chuyển vào tiết kiệm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về tài chính cá nhân!', en: 'Day 6: Speed Drill on personal finance!' },
    },
    {
      dayNumber: 6,
      slug: 'week118-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tài chính & Tiết kiệm', en: 'Speed Drill: Finance & Saving' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây về ngân sách & thói quen chi tiêu', en: 'Answer budgeting questions in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên khi được hỏi về cách tiết kiệm, chi phí cố định và mục tiêu tài chính.',
        en: 'Respond quickly to questions about saving habits and financial goals.',
      },
      intro: {
        vi: 'Trả lời thành câu hoàn chỉnh trong 4–5 giây, dùng đúng cụm từ tài chính đã học!',
        en: 'Answer in full sentences within 4–5 seconds using this week’s finance vocabulary!',
      },
      vocab: [
        { en: 'paycheck', ipa: '/ˈpeɪ.tʃek/', vi: 'tiền lương mỗi kỳ', example: 'I save part of every paycheck.', exampleVi: 'Tôi tiết kiệm một phần mỗi kỳ lương.' },
      ],
      patterns: [
        {
          en: 'I usually set aside [percentage] of my paycheck for [goal].',
          vi: 'Tôi thường để dành [tỷ lệ] tiền lương cho [mục tiêu].',
        },
      ],
      pronunciation: [
        {
          sound: 'paycheck /ˈpeɪ.tʃek/',
          ipa: '/ˈpeɪ.tʃek/',
          tip: { vi: 'Nhấn âm đầu PAY: PÊI-chék.', en: 'Stress PAY: PAY-chek.' },
          example: 'paycheck · budget · interest rate',
        },
      ],
      audioLines: [
        'How do you avoid overspending? I track every expense in a budgeting app!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I track my fixed expenses and set aside twenty percent of every paycheck.',
      voicePromptVi: 'Tôi theo dõi các chi phí cố định và để dành 20% mỗi kỳ lương.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cùng bạn thân về cách tiết kiệm hiệu quả!', en: 'Day 7: Role-play sharing saving tips with a friend!' },
      speedDrill: [
        {
          id: 'w118-sd1',
          questionEn: 'What are your biggest fixed expenses each month?',
          questionVi: 'Chi phí cố định lớn nhất hàng tháng của bạn là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Rent, utilities, and groceries are my biggest fixed expenses.',
          hintVi: 'Dùng "fixed expenses".',
        },
        {
          id: 'w118-sd2',
          questionEn: 'How do you make sure you save consistently?',
          questionVi: 'Bạn làm sao để đảm bảo tiết kiệm đều đặn?',
          responseSeconds: 5,
          modelAnswerEn: 'I set up an automatic transfer to my savings account on payday.',
          hintVi: 'Dùng "automatic transfer".',
        },
        {
          id: 'w118-sd3',
          questionEn: 'What is one unnecessary expense you recently cut back on?',
          questionVi: 'Gần đây bạn đã cắt giảm khoản chi không cần thiết nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I canceled two unused subscriptions and cut back on food delivery.',
          hintVi: 'Dùng "subscriptions" hoặc "impulse buys".',
        },
        {
          id: 'w118-sd4',
          questionEn: 'Why is an emergency fund important?',
          questionVi: 'Tại sao quỹ dự phòng khẩn cấp lại quan trọng?',
          responseSeconds: 5,
          modelAnswerEn: 'It covers unexpected bills and gives you peace of mind.',
          hintVi: 'Nói về hóa đơn bất ngờ hoặc sự an tâm.',
        },
        {
          id: 'w118-sd5',
          questionEn: 'What is your main financial goal this year?',
          questionVi: 'Mục tiêu tài chính chính năm nay của bạn là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'My main financial goal is to pay off my credit card and build savings.',
          hintVi: 'Dùng "financial goal" + "pay off" / "save for".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week118-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ bí quyết Quản lý Tài chính', en: 'Role-Play: Smart Budgeting Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Liam về kế hoạch tiết kiệm', en: '8-turn budgeting conversation with Liam' },
      goal: {
        vi: 'Trao đổi tự nhiên về thu chi, cắt giảm gói đăng ký thừa và mục tiêu tiết kiệm.',
        en: 'Discuss budgeting habits, cutting costs, and saving goals naturally.',
      },
      intro: {
        vi: 'Bạn và người bạn Liam đang uống cà phê và bàn cách quản lý tiền bạc hiệu quả hơn trong năm nay.',
        en: 'Over coffee, your friend Liam asks how you manage your monthly budget and stay on track with savings.',
      },
      vocab: [
        { en: 'stay on track', ipa: '/steɪ ɑːn træk/', vi: 'đi đúng kế hoạch', example: 'Reviewing weekly helps me stay on track.', exampleVi: 'Xem lại hàng tuần giúp tôi đi đúng kế hoạch.' },
      ],
      patterns: [
        {
          en: 'What works best for me is [automatic transfers], because [reason].',
          vi: 'Cách hiệu quả nhất với tôi là [chuyển khoản tự động], vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'stay on track /steɪ ɑːn træk/',
          ipa: '/steɪ ɑːn træk/',
          tip: { vi: 'Nối mượt "stay-on": /steɪjɑːn/.', en: 'Link smoothly: stay-on track.' },
          example: 'stay on track · budget · financial goal',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel like my money disappears every month. How do you stick to a budget?' },
        { speaker: 'B', text: 'First, I list my fixed expenses and track small purchases in an app.' },
        { speaker: 'A', text: 'That is smart. Do you save whatever is left at the end of the month?' },
        { speaker: 'B', text: 'Actually, I set up an automatic transfer on payday so I save first.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Liam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Liam and self-rate.' },
      ],
      voicePromptEn: 'Instead of saving whatever is left, I set up an automatic transfer on payday to stay on track.',
      voicePromptVi: 'Thay vì tiêu xong còn thừa mới tiết kiệm, tôi cài chuyển khoản tự động vào ngày lương để đi đúng kế hoạch.',
      nextDayTeaser: { vi: 'Tuần 119: Bảo hiểm, Y tế & Thủ tục khẩn cấp!', en: 'Week 119: Insurance & Emergency Procedures!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện cà phê với Liam về cách lập ngân sách và tiết kiệm.', en: 'Coffee chat with friend Liam about budgeting and saving.' },
        partnerName: 'Liam',
        learnerRole: 'Friend sharing practical budgeting advice',
        lines: [
          { speaker: 'partner', en: 'Hey! Lately I feel like my paycheck disappears so fast. How do you manage your budget?', vi: 'Này! Dạo này mình thấy tiền lương bay nhanh quá. Bạn quản lý ngân sách kiểu gì thế?' },
          { speaker: 'learner', en: 'I list my fixed expenses first and use an app to track my daily spending.', vi: 'Mình liệt kê các chi phí cố định trước và dùng app theo dõi chi tiêu hằng ngày.', hint: { vi: 'Dùng "fixed expenses" và "track".', en: 'Mention "fixed expenses" and "track".' } },
          { speaker: 'partner', en: 'Nice! Do you just save whatever is left at the end of the month?', vi: 'Hay đấy! Cuối tháng còn dư bao nhiêu thì bạn cất tiết kiệm à?' },
          { speaker: 'learner', en: 'No, I set up an automatic transfer on payday to move 20% into my emergency fund.', vi: 'Không, mình cài chuyển khoản tự động vào ngày lương để cất 20% vào quỹ dự phòng.', hint: { vi: 'Dùng "automatic transfer" và "emergency fund".', en: 'Use "automatic transfer" and "emergency fund".' } },
          { speaker: 'partner', en: 'Smart! Any tips for cutting down on small daily costs?', vi: 'Thông minh đấy! Có mẹo nào cắt giảm mấy khoản lặt vặt hằng ngày không?' },
          { speaker: 'learner', en: 'Check your bank statement for unused subscriptions and wait 24 hours before any impulse buy.', vi: 'Hãy kiểm tra sao kê xem có gói đăng ký nào không dùng thì hủy, và đợi 24h trước khi mua theo cảm hứng.', hint: { vi: 'Dùng "subscriptions" và "impulse buy".', en: 'Mention "subscriptions" and "impulse buy".' } },
          { speaker: 'partner', en: 'I definitely have a few subscriptions to cancel! What is your biggest financial goal this year?', vi: 'Chắc chắn mình có vài gói cần hủy rồi! Mục tiêu tài chính lớn nhất năm nay của bạn là gì?' },
          { speaker: 'learner', en: 'My top priority is to live within my means and save for a down payment.', vi: 'Ưu tiên hàng đầu của mình là chi tiêu vừa thu nhập và tiết kiệm tiền đặt cọc mua nhà.', hint: { vi: 'Dùng "live within my means" hoặc "down payment".', en: 'Use "live within my means" or "down payment".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w118-c1', label: { vi: 'Dùng chuẩn từ vựng tài chính cá nhân', en: 'Accurate personal finance vocabulary' }, description: { vi: 'Dùng tự nhiên fixed expenses, emergency fund, automatic transfer, impulse buy.', en: 'Used fixed expenses, emergency fund, automatic transfer, and impulse buy.' }, maxPoints: 5 },
        { id: 'w118-c2', label: { vi: 'Giải thích mạch lạc & thuyết phục', en: 'Clear, logical explanations' }, description: { vi: 'Nêu được lý do và lợi ích về lâu dài (in the long run).', en: 'Explained reasons and long-term benefits clearly.' }, maxPoints: 5 },
        { id: 'w118-c3', label: { vi: 'Phát âm rõ ràng & nối âm tự nhiên', en: 'Clear pronunciation and linking' }, description: { vi: 'Đọc đúng budget, financial, withdraw, subscription.', en: 'Accurate stress and sounds on budget, financial, withdraw, subscription.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_119 = buildWeekLessons({
  weekNumber: 119,
  level: 'Level A2→B1',
  weekTitleVi: 'Bảo hiểm, Y tế & Thủ tục khẩn cấp',
  weekTitleEn: 'Insurance & Emergency Procedures',
  days: [
    {
      dayNumber: 1,
      slug: 'insurance-basics-core',
      title: { vi: 'Bảo hiểm cơ bản: Policy, Coverage, Deductible', en: 'Insurance Basics: Coverage & Deductibles' },
      subtitle: { vi: 'insurance policy, coverage, deductible, claim, out-of-pocket', en: 'Understand key health and travel insurance terms' },
      goal: {
        vi: 'Hiểu và sử dụng đúng các thuật ngữ cốt lõi của hợp đồng bảo hiểm y tế/du lịch.',
        en: 'Understand and use core insurance terms like coverage, deductible, and claim.',
      },
      intro: {
        vi: 'Tuần 119 cực kỳ thiết thực khi đi du học, du lịch hoặc sinh sống ở nước ngoài: đọc hiểu quyền lợi bảo hiểm và xử lý tình huống khẩn cấp.',
        en: 'Week 119 covers essential survival English for navigating insurance policies, clinic visits, and emergency procedures.',
      },
      vocab: [
        { en: 'coverage', ipa: '/ˈkʌv.ɚ.ɪdʒ/', vi: 'phạm vi bảo hiểm chi trả', example: 'Does this plan include dental coverage?', exampleVi: 'Gói này có bao gồm chi trả nha khoa không?' },
        { en: 'deductible', ipa: '/dɪˈdʌk.tə.bəl/', vi: 'mức khấu trừ (phần tự trả trước khi bảo hiểm trả)', example: 'My health plan has a $500 annual deductible.', exampleVi: 'Gói bảo hiểm sức khỏe của tôi có mức khấu trừ 500 đô mỗi năm.' },
        { en: 'policy number', ipa: '/ˈpɑːl.ə.si ˈnʌm.bɚ/', vi: 'mã số hợp đồng bảo hiểm', example: 'Keep your insurance policy number in your wallet.', exampleVi: 'Hãy lưu mã hợp đồng bảo hiểm trong ví.' },
        { en: 'file a claim', ipa: '/faɪl ə kleɪm/', vi: 'nộp hồ sơ yêu cầu bồi thường bảo hiểm', example: 'You need itemized receipts to file a claim.', exampleVi: 'Bạn cần hóa đơn chi tiết từng mục để nộp yêu cầu bồi thường.' },
        { en: 'out-of-pocket', ipa: '/ˌaʊt.əvˈpɑː.kɪt/', vi: 'tự bỏ tiền túi chi trả', example: 'How much will I have to pay out-of-pocket?', exampleVi: 'Tôi sẽ phải tự bỏ tiền túi trả bao nhiêu?' },
      ],
      patterns: [
        {
          en: 'Is [emergency care / this medication] covered under my [policy]?',
          vi: '[Cấp cứu / Loại thuốc này] có được bảo hiểm [hợp đồng của tôi] chi trả không?',
        },
        {
          en: 'How much is my [out-of-pocket] cost after the [deductible]?',
          vi: 'Chi phí [tự trả] của tôi sau phần [khấu trừ] là bao nhiêu?',
        },
      ],
      pronunciation: [
        {
          sound: 'deductible /dɪˈdʌk.tə.bəl/',
          ipa: '/dɪˈdʌk.tə.bəl/',
          tip: { vi: 'Nhấn âm 2 DUK: đì-ĐẮK-tờ-bồl.', en: 'Stress DUK: dih-DUHK-tuh-buhl.' },
          example: 'deductible · coverage · out-of-pocket',
        },
      ],
      audioLines: [
        'Before traveling abroad, always check your medical insurance coverage.',
        'Make sure you save your policy number and the twenty-four-hour emergency hotline.',
        'Ask whether you have a deductible or any out-of-pocket fees at the clinic.',
        'If you pay upfront, keep all medical reports and receipts so you can file a claim.',
        'Most insurers require you to submit claims within thirty days.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và phân biệt "coverage", "deductible", "file a claim".', en: 'Listen to the 5 lines and distinguish coverage, deductible, and claim.' },
        { vi: 'Thu âm 2 câu hỏi kiểm tra quyền lợi bảo hiểm.', en: 'Record 2 questions checking insurance coverage.' },
      ],
      voicePromptEn: 'Could you check if urgent care is covered under my policy, and how much my out-of-pocket cost will be?',
      voicePromptVi: 'Bạn kiểm tra giúp tôi xem khám khẩn cấp có được bảo hiểm chi trả không, và tôi phải tự trả bao nhiêu?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại làm thủ tục tại phòng khám / bệnh viện!', en: 'Day 2: Listening at a clinic check-in desk!' },
    },
    {
      dayNumber: 2,
      slug: 'clinic-insurance-checkin',
      title: { vi: 'Làm thủ tục Y tế & Trình thẻ Bảo hiểm', en: 'Clinic Check-In & Insurance Verification' },
      subtitle: { vi: 'co-pay, in-network, photo ID, referral, medical history', en: 'Navigate clinic registration smoothly' },
      goal: {
        vi: 'Nghe hiểu nhân viên lễ tân bệnh viện hỏi thông tin bảo hiểm và chi phí đồng chi trả.',
        en: 'Understand clinic receptionists asking for ID, insurance cards, and co-pays.',
      },
      intro: {
        vi: 'Khi đến phòng khám ở nước ngoài, bạn sẽ nghe những từ như "in-network" (trong mạng lưới liên kết), "co-pay" (khoản đồng chi trả) và "photo ID".',
        en: 'At a clinic, receptionists verify your photo ID, check if they are in-network, and collect your co-pay.',
      },
      vocab: [
        { en: 'in-network', ipa: '/ˌɪnˈnet.wɜːrk/', vi: 'thuộc mạng lưới liên kết bảo hiểm', example: 'Always choose an in-network clinic to save money.', exampleVi: 'Luôn chọn phòng khám thuộc mạng lưới liên kết để tiết kiệm.' },
        { en: 'co-pay', ipa: '/ˈkoʊ.peɪ/', vi: 'khoản phí đồng chi trả mỗi lần khám', example: 'My co-pay for a doctor visit is thirty dollars.', exampleVi: 'Phí đồng chi trả của tôi mỗi lần khám bác sĩ là 30 đô.' },
        { en: 'photo ID', ipa: '/ˈfoʊ.toʊ aɪˈdiː/', vi: 'giấy tờ tùy thân có ảnh (hộ chiếu/bằng lái)', example: 'May I see your insurance card and photo ID?', exampleVi: 'Cho tôi xem thẻ bảo hiểm và giấy tờ tùy thân có ảnh của bạn nhé?' },
        { en: 'intake form', ipa: '/ˈɪn.teɪk fɔːrm/', vi: 'phiếu khai thông tin bệnh nhân', example: 'Please fill out this short intake form.', exampleVi: 'Vui lòng điền vào phiếu thông tin bệnh nhân ngắn này.' },
      ],
      patterns: [
        {
          en: 'Do you accept [this insurance plan], and are you [in-network]?',
          vi: 'Bên mình có nhận [gói bảo hiểm này] và có thuộc [mạng lưới liên kết] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'co-pay /ˈkoʊ.peɪ/',
          ipa: '/ˈkoʊ.peɪ/',
          tip: { vi: 'Nhấn nhẹ âm đầu CO: KÔU-pêi.', en: 'Stress CO: KOH-pay.' },
          example: 'co-pay · in-network · photo ID',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning. May I see your photo ID and insurance card, please?' },
        { speaker: 'B', text: 'Here they are. Could you confirm if this clinic is in-network for my plan?' },
        { speaker: 'A', text: 'Let me check... Yes, you are in-network. There is just a twenty-five-dollar co-pay today.' },
        { speaker: 'B', text: 'Great, I can pay by card. Do I need to fill out an intake form?' },
        { speaker: 'A', text: 'Yes, please complete the medical history section and hand it back to me.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'Here is my photo ID and insurance card. Could you confirm if this clinic is in-network?',
      voicePromptVi: 'Đây là giấy tờ tùy thân và thẻ bảo hiểm của tôi. Bạn xác nhận giúp phòng khám có thuộc mạng lưới liên kết không?',
      nextDayTeaser: { vi: 'Ngày 3: Báo tin khẩn cấp (911 / mất hộ chiếu / tai nạn)!', en: 'Day 3: Reporting emergencies calmly and clearly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại tại quầy lễ tân phòng khám và chọn đáp án đúng.', en: 'Listen to the clinic check-in and choose the correct answer.' },
        items: [
          {
            id: 'w119d2-q1',
            question: { vi: 'Lễ tân yêu cầu bệnh nhân đưa những giấy tờ gì?', en: 'What two things does the receptionist ask to see?' },
            options: ['Passport and cash', 'Photo ID and insurance card', 'Bank statement and receipt'],
            correctIndex: 1,
            explanation: { vi: 'Lễ tân hỏi: "May I see your photo ID and insurance card, please?"', en: 'They ask for a photo ID and insurance card.' },
          },
          {
            id: 'w119d2-q2',
            question: { vi: 'Khoản đồng chi trả (co-pay) hôm nay là bao nhiêu?', en: 'How much is the co-pay today?' },
            options: ['$15', '$25', '$50'],
            correctIndex: 1,
            explanation: { vi: 'Lễ tân báo: "There is just a twenty-five-dollar co-pay today."', en: 'The co-pay is $25.' },
          },
          {
            id: 'w119d2-q3',
            question: { vi: 'Bệnh nhân cần điền phần nào trên phiếu?', en: 'What section must the patient complete?' },
            options: ['The medical history section', 'The billing address only', 'The emergency exit survey'],
            correctIndex: 0,
            explanation: { vi: 'Lễ tân nói: "please complete the medical history section".', en: 'They must complete the medical history section.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'emergency-procedures-calls',
      title: { vi: 'Thủ tục Khẩn cấp & Gọi Cứu hộ / Cảnh sát', en: 'Emergency Procedures & Urgent Calls' },
      subtitle: { vi: 'exact location, dispatcher, conscious, police report, embassy', en: 'Give clear facts fast in an emergency' },
      goal: {
        vi: 'Bình tĩnh cung cấp địa điểm chính xác, tình trạng người bị nạn hoặc trình báo sự cố khẩn cấp.',
        en: 'Stay calm and give exact location, condition, and incident details in emergencies.',
      },
      intro: {
        vi: 'Trong tình huống khẩn cấp (gọi 911/112, tai nạn, hoặc mất hộ chiếu), điều quan trọng nhất là nói rõ ĐỊA ĐIỂM trước tiên, sau đó mới đến sự việc.',
        en: 'In any emergency call, always give your exact location first, followed by what happened and who needs help.',
      },
      vocab: [
        { en: 'dispatcher', ipa: '/dɪˈspætʃ.ɚ/', vi: 'điều phối viên tổng đài khẩn cấp', example: 'Stay on the line with the dispatcher.', exampleVi: 'Hãy giữ máy nói chuyện với điều phối viên.' },
        { en: 'conscious', ipa: '/ˈkɑːn.ʃəs/', vi: 'tỉnh táo (chưa bất tỉnh)', example: 'He is breathing and fully conscious.', exampleVi: 'Anh ấy đang thở và hoàn toàn tỉnh táo.' },
        { en: 'police report', ipa: '/pəˈliːs rɪˈpɔːrt/', vi: 'biên bản trình báo cảnh sát', example: 'You need a police report for travel insurance.', exampleVi: 'Bạn cần biên bản cảnh sát để làm hồ sơ bảo hiểm du lịch.' },
        { en: 'nearest intersection', ipa: '/ˈnɪr.ɪst ˌɪn.tɚˈsek.ʃən/', vi: 'ngã tư gần nhất', example: 'We are near the intersection of 5th and Main.', exampleVi: 'Chúng tôi đang ở gần ngã tư đường 5th và Main.' },
        { en: 'embassy', ipa: '/ˈem.bə.si/', vi: 'đại sứ quán', example: 'Contact your embassy if your passport is stolen.', exampleVi: 'Hãy liên hệ đại sứ quán nếu hộ chiếu bị mất cắp.' },
      ],
      patterns: [
        {
          en: 'I need [an ambulance / the police] at [exact address / nearest intersection].',
          vi: 'Tôi cần [xe cứu thương / cảnh sát] tại [địa chỉ chính xác / ngã tư gần nhất].',
        },
        {
          en: 'The person is [conscious and breathing], and they have [a leg injury / severe pain].',
          vi: 'Nạn nhân [vẫn tỉnh táo và đang thở], và bị [chấn thương chân / đau dữ dội].',
        },
      ],
      pronunciation: [
        {
          sound: 'conscious /ˈkɑːn.ʃəs/',
          ipa: '/ˈkɑːn.ʃəs/',
          tip: { vi: 'Đọc là KÁN-shợt (không đọc "con-sai-ợt").', en: 'Pronounce KAHN-shuhs.' },
          example: 'conscious · dispatcher · embassy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: '911, what is the exact location of your emergency?' },
        { speaker: 'B', text: 'We are at the intersection of Oak Street and Second Avenue, outside the pharmacy.' },
        { speaker: 'A', text: 'Okay, what happened?' },
        { speaker: 'B', text: 'A cyclist fell and hurt his wrist. He is conscious and breathing, but he cannot move his hand.' },
        { speaker: 'A', text: 'An ambulance is on the way. Please stay on the line with me until they arrive.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc gọi khẩn cấp và ghi nhớ thứ tự: Địa điểm → Sự việc → Tình trạng.', en: 'Listen and note the order: Location → Incident → Condition.' },
        { vi: 'Trả lời 3 câu hỏi kiểm tra.', en: 'Answer the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'I need an ambulance at the intersection of Oak Street and Second Avenue. He is conscious and breathing.',
      voicePromptVi: 'Tôi cần xe cứu thương tại ngã tư phố Oak và đại lộ số 2. Anh ấy vẫn tỉnh táo và đang thở.',
      nextDayTeaser: { vi: 'Ngày 4: Thủ tục mất đồ / tai nạn nhẹ & nộp hồ sơ bảo hiểm!', en: 'Day 4: Filing a police report & travel insurance claim!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi khẩn cấp và chọn đáp án đúng.', en: 'Listen to the emergency call and choose the correct answer.' },
        items: [
          {
            id: 'w119d3-q1',
            question: { vi: 'Điều phối viên hỏi thông tin gì đầu tiên?', en: 'What does the dispatcher ask for first?' },
            options: ['The caller’s name', 'The exact location', 'The patient’s age'],
            correctIndex: 1,
            explanation: { vi: 'Điều phối viên hỏi: "what is the exact location of your emergency?"', en: 'They ask for the exact location first.' },
          },
          {
            id: 'w119d3-q2',
            question: { vi: 'Sự cố gì đã xảy ra?', en: 'What happened?' },
            options: ['A car broke down', 'A cyclist fell and hurt his wrist', 'A fire started'],
            correctIndex: 1,
            explanation: { vi: 'Người gọi nói: "A cyclist fell and hurt his wrist."', en: 'A cyclist fell and hurt his wrist.' },
          },
          {
            id: 'w119d3-q3',
            question: { vi: 'Tình trạng của người bị nạn thế nào?', en: 'What is the injured person’s condition?' },
            options: ['Unconscious', 'Conscious and breathing', 'Not breathing'],
            correctIndex: 1,
            explanation: { vi: 'Người gọi báo: "He is conscious and breathing".', en: 'He is conscious and breathing.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'filing-insurance-claim',
      title: { vi: 'Trình báo mất đồ & Nộp hồ sơ bảo hiểm', en: 'Filing a Report & Insurance Claim' },
      subtitle: { vi: 'stolen, itemized receipt, submit, reimburse, reference number', en: 'Follow post-emergency documentation steps' },
      goal: {
        vi: 'Nghe hiểu các bước cần làm sau sự cố: lấy biên bản cảnh sát và nộp chứng từ hoàn tiền bảo hiểm.',
        en: 'Understand the steps to get a police report and be reimbursed by insurance.',
      },
      intro: {
        vi: 'Sau khi xử lý xong tình huống khẩn cấp, bạn cần biết cách xin biên bản ("police report") và nộp chứng từ để được bảo hiểm bồi hoàn ("reimburse").',
        en: 'After an emergency or theft, knowing how to get a police report and submit receipts ensures you get reimbursed.',
      },
      vocab: [
        { en: 'reimburse', ipa: '/ˌriː.ɪmˈbɜːrs/', vi: 'hoàn trả lại tiền đã chi', example: 'The insurer will reimburse you within two weeks.', exampleVi: 'Bên bảo hiểm sẽ hoàn trả tiền cho bạn trong vòng 2 tuần.' },
        { en: 'itemized receipt', ipa: '/ˈaɪ.tə.maɪzd rɪˈsiːt/', vi: 'hóa đơn liệt kê chi tiết từng khoản', example: 'Be sure to request an itemized receipt from the hospital.', exampleVi: 'Nhớ xin hóa đơn chi tiết từng khoản từ bệnh viện.' },
        { en: 'submit', ipa: '/səbˈmɪt/', vi: 'nộp (hồ sơ, giấy tờ)', example: 'You can submit all documents through our mobile app.', exampleVi: 'Bạn có thể nộp toàn bộ giấy tờ qua ứng dụng di động của chúng tôi.' },
        { en: 'reference number', ipa: '/ˈref.ər.əns ˈnʌm.bɚ/', vi: 'mã số hồ sơ tham chiếu', example: 'Write down your police report reference number.', exampleVi: 'Hãy ghi lại mã số hồ sơ biên bản cảnh sát.' },
      ],
      patterns: [
        {
          en: 'To get reimbursed, please submit [the itemized receipt] along with [the police report].',
          vi: 'Để được hoàn tiền, vui lòng nộp [hóa đơn chi tiết] kèm theo [biên bản cảnh sát].',
        },
      ],
      pronunciation: [
        {
          sound: 'reimburse /ˌriː.ɪmˈbɜːrs/',
          ipa: '/ˌriː.ɪmˈbɜːrs/',
          tip: { vi: 'Nhấn âm 3 BURS: ri-ìm-BỚRS.', en: 'Stress BURS: ree-im-BURS.' },
          example: 'reimburse · submit · itemized',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Travel Insurance Claims, how can I help you?' },
        { speaker: 'B', text: 'Hi, my backpack was stolen yesterday, and I need to file a claim.' },
        { speaker: 'A', text: 'I am sorry to hear that. Did you get a police report and a reference number?' },
        { speaker: 'B', text: 'Yes, I went to the local station and I also have itemized receipts for the items.' },
        { speaker: 'A', text: 'Perfect. Upload photos of both in our portal, and we will reimburse you within ten business days.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'I have the police report reference number and itemized receipts ready to submit for reimbursement.',
      voicePromptVi: 'Tôi đã có mã số biên bản cảnh sát và hóa đơn chi tiết sẵn sàng nộp để được bồi hoàn.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt quy trình xử lý khẩn cấp & bảo hiểm!', en: 'Day 5: Summarize emergency & insurance steps!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi bảo hiểm và chọn đáp án đúng.', en: 'Listen to the insurance call and choose the correct answer.' },
        items: [
          {
            id: 'w119d4-q1',
            question: { vi: 'Khách hàng gọi điện để khai báo sự cố gì?', en: 'Why is the customer calling to file a claim?' },
            options: ['A flight delay', 'A stolen backpack', 'A broken phone screen'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "my backpack was stolen yesterday".', en: 'Their backpack was stolen.' },
          },
          {
            id: 'w119d4-q2',
            question: { vi: 'Khách cần tải lên những giấy tờ gì?', en: 'What documents does the customer need to upload?' },
            options: ['Only a passport photo', 'The police report and itemized receipts', 'A bank card'],
            correctIndex: 1,
            explanation: { vi: 'Cần cả "police report" và "itemized receipts".', en: 'Photos of both the police report and itemized receipts.' },
          },
          {
            id: 'w119d4-q3',
            question: { vi: 'Thời gian hoàn tiền dự kiến là bao lâu?', en: 'How long will reimbursement take?' },
            options: ['Within 10 business days', 'Within 24 hours', 'Next month'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên hẹn: "within ten business days."', en: 'Within 10 business days.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'emergency-readiness-summary',
      title: { vi: 'Tổng hợp: Quy trình An toàn & Bảo hiểm', en: 'Putting It Together: Emergency Readiness' },
      subtitle: { vi: 'Trình bày rõ 4 bước từ khi gặp sự cố đến khi nhận bồi thường', en: 'Explain emergency & claim steps in 60 seconds' },
      goal: {
        vi: 'Trình bày mạch lạc các bước cần làm khi gặp sự cố y tế hoặc mất đồ ở nước ngoài.',
        en: 'Outline the clear steps to take during a medical or travel emergency.',
      },
      intro: {
        vi: 'Khi có sự cố bất ngờ, bình tĩnh làm theo đúng 4 bước sẽ giúp bạn an toàn và không mất quyền lợi bảo hiểm.',
        en: 'Following four clear steps keeps you safe and protects your insurance coverage.',
      },
      vocab: [
        { en: 'stay calm', ipa: '/steɪ kɑːm/', vi: 'giữ bình tĩnh', example: 'The most important thing is to stay calm.', exampleVi: 'Điều quan trọng nhất là giữ bình tĩnh.' },
      ],
      patterns: [
        {
          en: 'First, [ensure safety / give exact location]. Next, [show insurance / file report]. Finally, [submit itemized receipts].',
          vi: 'Trước hết, [đảm bảo an toàn / báo địa điểm]. Tiếp theo, [trình bảo hiểm / làm biên bản]. Cuối cùng, [nộp hóa đơn chi tiết].',
        },
      ],
      pronunciation: [
        {
          sound: 'calm /kɑːm/',
          ipa: '/kɑːm/',
          tip: { vi: 'Chữ "l" hoàn toàn CÂM: /kɑːm/.', en: 'The "l" is silent: kahm.' },
          example: 'stay calm · deductible · reimburse',
        },
      ],
      audioLines: [
        'In an emergency abroad, the first rule is to stay calm and get to a safe spot.',
        'If you call emergency services, always give your exact location or nearest intersection first.',
        'At an in-network clinic, present your photo ID and insurance policy number right away.',
        'If anything is stolen, get a police report and a reference number before leaving.',
        'Finally, keep all itemized receipts so you can file a claim and get reimbursed.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự nói lại quy trình 4 bước.', en: 'Listen twice and record the 4-step emergency plan.' },
      ],
      voicePromptEn: 'First, give your exact location. Then present your policy number and keep itemized receipts to file a claim.',
      voicePromptVi: 'Trước hết hãy báo địa điểm chính xác. Sau đó trình mã hợp đồng bảo hiểm và giữ hóa đơn chi tiết để nộp bồi thường.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tình huống khẩn cấp & bảo hiểm!', en: 'Day 6: Speed Drill on emergencies & insurance!' },
    },
    {
      dayNumber: 6,
      slug: 'week119-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bảo hiểm & Khẩn cấp', en: 'Speed Drill: Insurance & Emergencies' },
      subtitle: { vi: 'Phản xạ dứt khoát trong 4–5 giây khi cần hỗ trợ gấp', en: 'Answer urgent questions in 4–5 seconds' },
      goal: {
        vi: 'Trả lời tức thì các câu hỏi của điều phối viên, lễ tân phòng khám và nhân viên bảo hiểm.',
        en: 'Respond instantly to dispatchers, clinic staff, and insurance agents.',
      },
      intro: {
        vi: 'Trong tình huống khẩn cấp, tốc độ và sự rõ ràng là số 1. Hãy trả lời dứt khoát nhé!',
        en: 'Clarity and speed matter most in urgent situations. Answer within the timer!',
      },
      vocab: [
        { en: 'hotline', ipa: '/ˈhɑːt.laɪn/', vi: 'đường dây nóng 24/7', example: 'Call the 24-hour insurance hotline.', exampleVi: 'Hãy gọi đường dây nóng bảo hiểm 24/7.' },
      ],
      patterns: [
        {
          en: 'We are at [location], and [describe condition].',
          vi: 'Chúng tôi đang ở [địa điểm], và [mô tả tình trạng].',
        },
      ],
      pronunciation: [
        {
          sound: 'hotline /ˈhɑːt.laɪn/',
          ipa: '/ˈhɑːt.laɪn/',
          tip: { vi: 'Nhấn âm đầu HOT: HÓT-lai-n.', en: 'Stress HOT: HOT-lyne.' },
          example: 'hotline · conscious · coverage',
        },
      ],
      audioLines: [
        'What is your exact location? We are at 42 Main Street, right across from the bank!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'We are at the intersection of First and Main. He is conscious and needs an ambulance.',
      voicePromptVi: 'Chúng tôi đang ở ngã tư đường First và Main. Anh ấy vẫn tỉnh táo và cần xe cứu thương.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi tổng đài bảo hiểm & xử lý thủ tục!', en: 'Day 7: Role-play calling insurance support!' },
      speedDrill: [
        {
          id: 'w119-sd1',
          questionEn: '911, what is the exact location of your emergency?',
          questionVi: 'Tổng đài 911, địa điểm chính xác của sự cố là ở đâu?',
          responseSeconds: 4,
          modelAnswerEn: 'We are at the intersection of Pine Street and Third Avenue, near the subway.',
          hintVi: 'Nêu tên đường hoặc ngã tư gần nhất.',
        },
        {
          id: 'w119-sd2',
          questionEn: 'Is the injured person conscious and breathing?',
          questionVi: 'Người bị thương có tỉnh táo và còn thở không?',
          responseSeconds: 4,
          modelAnswerEn: 'Yes, she is conscious and breathing, but she has a sharp pain in her ankle.',
          hintVi: 'Dùng "conscious and breathing".',
        },
        {
          id: 'w119-sd3',
          questionEn: 'May I see your photo ID and insurance card?',
          questionVi: 'Cho tôi xem giấy tờ tùy thân và thẻ bảo hiểm của bạn nhé?',
          responseSeconds: 4,
          modelAnswerEn: 'Sure, here they are. Could you check if this clinic is in-network?',
          hintVi: 'Đưa thẻ và hỏi "in-network".',
        },
        {
          id: 'w119-sd4',
          questionEn: 'What documents do you have to file this travel claim?',
          questionVi: 'Bạn có những giấy tờ gì để nộp hồ sơ bảo hiểm du lịch này?',
          responseSeconds: 5,
          modelAnswerEn: 'I have the police report, reference number, and itemized receipts.',
          hintVi: 'Liệt kê police report & itemized receipts.',
        },
        {
          id: 'w119-sd5',
          questionEn: 'How much is your annual deductible?',
          questionVi: 'Mức khấu trừ hàng năm của bạn là bao nhiêu?',
          responseSeconds: 4,
          modelAnswerEn: 'My deductible is five hundred dollars, and I have already paid part of it.',
          hintVi: 'Dùng "deductible".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week119-roleplay',
      title: { vi: 'Nhập vai: Gọi tổng đài Bảo hiểm Y tế', en: 'Role-Play: Calling Your Insurance Hotline' },
      subtitle: { vi: 'Hội thoại 8 lượt kiểm tra quyền lợi & nộp hồ sơ bồi thường', en: '8-turn call with insurance agent Maya' },
      goal: {
        vi: 'Kiểm tra phòng khám liên kết, hỏi chi phí tự trả và xác nhận giấy tờ nộp bồi hoàn.',
        en: 'Verify in-network coverage, out-of-pocket costs, and claim submission steps.',
      },
      intro: {
        vi: 'Bạn bị trẹo cổ chân khi đi công tác và cần gọi cho nhân viên bảo hiểm Maya để kiểm tra phòng khám gần nhất và thủ tục hoàn tiền.',
        en: 'You sprained your ankle on a trip and call insurance agent Maya to check an in-network clinic and claim rules.',
      },
      vocab: [
        { en: 'sprained ankle', ipa: '/spreɪnd ˈæŋ.kəl/', vi: 'trẹo / bong gân cổ chân', example: 'I think I have a sprained ankle.', exampleVi: 'Tôi nghĩ mình bị bong gân cổ chân rồi.' },
      ],
      patterns: [
        {
          en: 'I need to visit [an urgent care clinic], and I want to confirm [coverage / documents needed].',
          vi: 'Tôi cần đi [phòng khám khẩn cấp], và tôi muốn xác nhận [quyền lợi chi trả / giấy tờ cần thiết].',
        },
      ],
      pronunciation: [
        {
          sound: 'ankle /ˈæŋ.kəl/',
          ipa: '/ˈæŋ.kəl/',
          tip: { vi: 'Âm /æ/ mở rộng: ÉNG-kồl.', en: 'Clear /æ/: ANG-kuhl.' },
          example: 'ankle · coverage · itemized',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Global Care Hotline, this is Maya. May I have your policy number?' },
        { speaker: 'B', text: 'Hi Maya, my policy number is GC-7721. I sprained my ankle and need urgent care.' },
        { speaker: 'A', text: 'I can help with that. Are you going to an in-network clinic?' },
        { speaker: 'B', text: 'Yes, City Urgent Care is nearby. Could you confirm my coverage and deductible?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Maya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'My policy number is GC-7721. Could you confirm if City Urgent Care is in-network and what documents I need to submit?',
      voicePromptVi: 'Mã hợp đồng của tôi là GC-7721. Bạn kiểm tra giúp City Urgent Care có thuộc mạng lưới liên kết và tôi cần nộp giấy tờ gì nhé?',
      nextDayTeaser: { vi: 'Tuần 120: Thuế, Hóa đơn điện nước & Dịch vụ công!', en: 'Week 120: Bills, Utilities & Public Services!' },
      rolePlay: {
        scenario: { vi: 'Gọi đường dây nóng bảo hiểm gặp Maya để kiểm tra quyền lợi khám khẩn cấp.', en: 'Calling the insurance hotline with agent Maya for urgent care coverage.' },
        partnerName: 'Maya (Insurance Agent)',
        learnerRole: 'Policyholder needing urgent care',
        lines: [
          { speaker: 'partner', en: 'Global Care 24-hour hotline, this is Maya. How can I assist you?', vi: 'Đường dây nóng 24/7 Global Care, tôi là Maya. Tôi có thể hỗ trợ gì cho bạn?' },
          { speaker: 'learner', en: 'Hi Maya, my policy number is GC-7721. I sprained my ankle and need to visit an urgent care clinic.', vi: 'Chào Maya, mã hợp đồng của tôi là GC-7721. Tôi bị bong gân cổ chân và cần đi khám khẩn cấp.', hint: { vi: 'Đọc mã hợp đồng và nêu lý do cần khám.', en: 'Give your policy number and reason.' } },
          { speaker: 'partner', en: 'Thank you for verifying. Which clinic are you planning to visit?', vi: 'Cảm ơn bạn đã xác minh. Bạn định đến phòng khám nào?' },
          { speaker: 'learner', en: 'City Urgent Care on Main Street. Could you confirm if it is in-network?', vi: 'Phòng khám City Urgent Care trên đường Main. Bạn kiểm tra giúp xem có thuộc mạng lưới liên kết không?', hint: { vi: 'Hỏi xác nhận "in-network".', en: 'Ask if the clinic is in-network.' } },
          { speaker: 'partner', en: 'Yes, City Urgent Care is in-network. You will only have a $30 co-pay since you already met your deductible.', vi: 'Có, nơi đó thuộc mạng lưới liên kết. Bạn chỉ cần đồng chi trả 30 đô vì bạn đã đạt mức khấu trừ rồi.' },
          { speaker: 'learner', en: 'That is a relief! What if I have to pay for X-rays upfront—how do I file a claim?', vi: 'Nhẹ cả người! Nếu tôi phải tự trả tiền chụp X-quang trước thì nộp yêu cầu bồi thường thế nào?', hint: { vi: 'Hỏi cách "file a claim" nếu trả trước.', en: 'Ask how to file a claim if paying upfront.' } },
          { speaker: 'partner', en: 'Just ask the clinic for an itemized receipt and medical report, then submit them in our app.', vi: 'Bạn chỉ cần xin phòng khám hóa đơn chi tiết và hồ sơ bệnh án rồi nộp qua app của bên tôi.' },
          { speaker: 'learner', en: 'Got it, I will keep the itemized receipts. How long does it take to get reimbursed?', vi: 'Rõ rồi, tôi sẽ giữ hóa đơn chi tiết. Mất bao lâu thì tôi được hoàn tiền?', hint: { vi: 'Hỏi thời gian được "reimbursed".', en: 'Ask how long reimbursement takes.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w119-c1', label: { vi: 'Dùng đúng thuật ngữ bảo hiểm', en: 'Accurate insurance terminology' }, description: { vi: 'Dùng chuẩn policy number, in-network, co-pay, deductible, file a claim, itemized receipt.', en: 'Used policy number, in-network, deductible, file a claim, and itemized receipt.' }, maxPoints: 5 },
        { id: 'w119-c2', label: { vi: 'Hỏi rõ quyền lợi & chi phí tự trả', en: 'Clarified coverage and costs' }, description: { vi: 'Xác nhận được mạng lưới liên kết và quy trình hoàn tiền.', en: 'Confirmed network status and reimbursement timeline.' }, maxPoints: 5 },
        { id: 'w119-c3', label: { vi: 'Phát âm rõ & giữ bình tĩnh', en: 'Clear pronunciation and calm tone' }, description: { vi: 'Phát âm chuẩn deductible, reimburse, itemized.', en: 'Clear stress on deductible, reimburse, and itemized.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_120 = buildWeekLessons({
  weekNumber: 120,
  level: 'Level A2→B1',
  weekTitleVi: 'Thuế, Hóa đơn & Dịch vụ công',
  weekTitleEn: 'Bills, Utilities & Public Services',
  days: [
    {
      dayNumber: 1,
      slug: 'bills-utilities-core',
      title: { vi: 'Hóa đơn & Tiện ích: Utilities, Due Date, Autopay', en: 'Bills & Utilities: Core Terms' },
      subtitle: { vi: 'utility bill, due date, autopay, billing cycle, late fee', en: 'Manage electricity, water, internet, and recurring bills' },
      goal: {
        vi: 'Đọc hiểu và trao đổi về hóa đơn điện nước, ngày đến hạn và thanh toán tự động.',
        en: 'Discuss utility bills, billing cycles, due dates, and autopay setup.',
      },
      intro: {
        vi: 'Tuần 120 giúp bạn xử lý gọn gàng các thủ tục sinh hoạt hằng tháng: cài đặt điện nước internet, kiểm tra ngày đến hạn và làm việc với dịch vụ công.',
        en: 'Week 120 covers everyday admin: setting up utilities, checking due dates, avoiding late fees, and using public services.',
      },
      vocab: [
        { en: 'utility bill', ipa: '/juːˈtɪl.ə.ti bɪl/', vi: 'hóa đơn tiện ích (điện, nước, gas)', example: 'Our winter utility bill is usually higher.', exampleVi: 'Hóa đơn điện nước mùa đông của chúng tôi thường cao hơn.' },
        { en: 'due date', ipa: '/ˈduː deɪt/', vi: 'ngày đến hạn thanh toán', example: 'The due date for rent is the first of every month.', exampleVi: 'Ngày đến hạn tiền nhà là mùng 1 hàng tháng.' },
        { en: 'autopay', ipa: '/ˈɔː.toʊ.peɪ/', vi: 'thanh toán tự động', example: 'I enrolled in autopay so I never miss a bill.', exampleVi: 'Tôi đăng ký thanh toán tự động để không bao giờ quên đóng hóa đơn.' },
        { en: 'billing cycle', ipa: '/ˈbɪl.ɪŋ ˈsaɪ.kəl/', vi: 'chu kỳ tính cước', example: 'The new rate starts on your next billing cycle.', exampleVi: 'Mức giá mới sẽ áp dụng từ chu kỳ tính cước tiếp theo.' },
        { en: 'late fee', ipa: '/leɪt fiː/', vi: 'phí trả chậm', example: 'Paying after the due date triggers a $15 late fee.', exampleVi: 'Đóng sau ngày đến hạn sẽ bị tính phí trả chậm 15 đô.' },
      ],
      patterns: [
        {
          en: 'When is the [due date] for this [billing cycle]?',
          vi: '[Ngày đến hạn] của [chu kỳ tính cước] này là khi nào?',
        },
        {
          en: 'I would like to set up [autopay] so I can avoid [late fees].',
          vi: 'Tôi muốn cài đặt [thanh toán tự động] để tránh [phí trả chậm].',
        },
      ],
      pronunciation: [
        {
          sound: 'utility /juːˈtɪl.ə.ti/',
          ipa: '/juːˈtɪl.ə.ti/',
          tip: { vi: 'Nhấn âm 2 TIL: iu-TÍ-lờ-ti.', en: 'Stress TIL: yoo-TIL-uh-tee.' },
          example: 'utility bill · due date · autopay',
        },
      ],
      audioLines: [
        'When you move into a new apartment, you usually need to set up your utility bills.',
        'Electricity, water, and internet each have their own monthly billing cycle.',
        'Always check the due date carefully so you do not get charged a late fee.',
        'Most companies let you turn on autopay from your bank account in two minutes.',
        'That way, every bill is paid on time even when you are traveling.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách nhấn âm từ "utility".', en: 'Listen to the 5 lines, noting stress in "utility".' },
        { vi: 'Thu âm 2 câu về cách bạn thanh toán hóa đơn hàng tháng.', en: 'Record 2 sentences about how you pay monthly bills.' },
      ],
      voicePromptEn: 'I turned on autopay for my utility bills so I never miss the due date or pay a late fee.',
      voicePromptVi: 'Tôi đã bật thanh toán tự động cho các hóa đơn tiện ích để không bao giờ trễ hạn hay bị phạt.',
      nextDayTeaser: { vi: 'Ngày 2: Gọi điện hỏi khi hóa đơn tăng bất thường!', en: 'Day 2: Calling about an unexpectedly high bill!' },
    },
    {
      dayNumber: 2,
      slug: 'disputing-high-bill',
      title: { vi: 'Kiểm tra Hóa đơn tăng bất thường', en: 'Checking an Unexpectedly High Bill' },
      subtitle: { vi: 'breakdown, meter reading, promotional rate, waive the fee', en: 'Ask for a clear bill breakdown' },
      goal: {
        vi: 'Nghe hiểu giải thích về các khoản phí trên hóa đơn và yêu cầu kiểm tra lại chỉ số.',
        en: 'Understand bill breakdowns and ask staff to verify meter readings or expired promos.',
      },
      intro: {
        vi: 'Nếu hóa đơn internet hoặc tiền điện tự nhiên tăng vọt, bạn cần biết cách hỏi bảng kê chi tiết ("breakdown") hoặc kiểm tra xem giá ưu đãi ("promotional rate") đã hết hạn chưa.',
        en: 'When a bill suddenly spikes, ask for an itemized breakdown or check whether a promotional rate expired.',
      },
      vocab: [
        { en: 'breakdown', ipa: '/ˈbreɪk.daʊn/', vi: 'bảng phân tích chi tiết các khoản', example: 'Could you give me a breakdown of these charges?', exampleVi: 'Bạn có thể cho tôi xem chi tiết các khoản phí này không?' },
        { en: 'promotional rate', ipa: '/prəˈmoʊ.ʃən.əl reɪt/', vi: 'mức giá ưu đãi ban đầu', example: 'Your 12-month promotional rate ended last month.', exampleVi: 'Mức giá ưu đãi 12 tháng của bạn đã kết thúc tháng trước.' },
        { en: 'meter reading', ipa: '/ˈmiː.tɚ ˈriː.dɪŋ/', vi: 'chỉ số đồng hồ (điện, nước)', example: 'The bill was estimated, not an actual meter reading.', exampleVi: 'Hóa đơn này là ước tính, không phải chỉ số đồng hồ thực tế.' },
        { en: 'credit', ipa: '/ˈkred.ɪt/', vi: 'khoản tiền trừ lại vào kỳ sau', example: 'We will apply a $20 credit to your next bill.', exampleVi: 'Chúng tôi sẽ trừ lại 20 đô vào hóa đơn kỳ tới của bạn.' },
      ],
      patterns: [
        {
          en: 'My bill is much higher than usual. Could you walk me through the [breakdown]?',
          vi: 'Hóa đơn của tôi cao hơn hẳn bình thường. Bạn giải thích giúp tôi [bảng chi tiết] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'promotional /prəˈmoʊ.ʃən.əl/',
          ipa: '/prəˈmoʊ.ʃən.əl/',
          tip: { vi: 'Nhấn âm 2 MO: prờ-MÔU-shần-nồl.', en: 'Stress MO: pruh-MOH-shuh-nuhl.' },
          example: 'promotional · breakdown · meter reading',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'City Internet Billing, this is Sam. How can I help?' },
        { speaker: 'B', text: 'Hi Sam, my internet bill jumped from fifty to eighty dollars this month. Could you explain why?' },
        { speaker: 'A', text: 'Let me check your account. Your one-year promotional rate expired last billing cycle.' },
        { speaker: 'B', text: 'Oh, I see. Are there any current plans or loyalty discounts I can switch to?' },
        { speaker: 'A', text: 'Yes, I can move you to our $55 plan today and apply a $25 credit to this bill.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'My bill is much higher than usual. Could you give me a breakdown and check if there is a better plan?',
      voicePromptVi: 'Hóa đơn của tôi cao hơn hẳn bình thường. Bạn cho tôi xem chi tiết và kiểm tra xem có gói nào tốt hơn không?',
      nextDayTeaser: { vi: 'Ngày 3: Hiểu về Thuế cơ bản (sales tax, income tax, tax return)!', en: 'Day 3: Everyday tax terms made simple!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi kiểm tra hóa đơn và chọn đáp án đúng.', en: 'Listen to the billing call and choose the correct answer.' },
        items: [
          {
            id: 'w120d2-q1',
            question: { vi: 'Tại sao hóa đơn internet tăng từ $50 lên $80?', en: 'Why did the internet bill jump from $50 to $80?' },
            options: ['A late fee was added', 'The promotional rate expired', 'They upgraded the speed'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên giải thích: "Your one-year promotional rate expired last billing cycle."', en: 'The 1-year promotional rate expired.' },
          },
          {
            id: 'w120d2-q2',
            question: { vi: 'Khách hàng hỏi xin phương án gì?', en: 'What does the customer ask for?' },
            options: ['A new router', 'Current plans or loyalty discounts', 'To cancel immediately'],
            correctIndex: 1,
            explanation: { vi: 'Khách hỏi: "Are there any current plans or loyalty discounts I can switch to?"', en: 'They ask about current plans or loyalty discounts.' },
          },
          {
            id: 'w120d2-q3',
            question: { vi: 'Nhân viên hỗ trợ như thế nào?', en: 'What does the agent offer?' },
            options: ['A $55 plan and a $25 credit', 'A free tablet', 'Nothing at all'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên chuyển sang gói $55 và trừ lại $25 ("apply a $25 credit").', en: 'A $55 plan and a $25 credit.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'taxes-everyday-terms',
      title: { vi: 'Thuế trong đời sống hằng ngày', en: 'Everyday Tax Terms' },
      subtitle: { vi: 'sales tax, income tax, tax return, deduction, deadline', en: 'Understand sales tax vs. annual tax filing' },
      goal: {
        vi: 'Phân biệt thuế bán hàng (sales tax), thuế thu nhập (income tax) và hồ sơ hoàn thuế.',
        en: 'Distinguish sales tax, income tax, deductions, and tax returns.',
      },
      intro: {
        vi: 'Ở nhiều nước như Mỹ, giá niêm yết trên kệ chưa bao gồm thuế bán hàng ("sales tax"). Ngoài ra, hàng năm bạn còn nghe về khai thuế ("file a tax return").',
        en: 'In places like the US, shelf prices exclude sales tax, and residents file an annual tax return before the spring deadline.',
      },
      vocab: [
        { en: 'sales tax', ipa: '/ˈseɪlz tæks/', vi: 'thuế bán hàng (cộng thêm lúc tính tiền)', example: 'Sales tax is added at the checkout register.', exampleVi: 'Thuế bán hàng được cộng thêm tại quầy thu ngân.' },
        { en: 'income tax', ipa: '/ˈɪn.kʌm tæks/', vi: 'thuế thu nhập', example: 'Income tax is deducted from each paycheck.', exampleVi: 'Thuế thu nhập được khấu trừ từ mỗi kỳ lương.' },
        { en: 'tax return', ipa: '/ˈtæks rɪˌtɜːrn/', vi: 'tờ khai quyết toán thuế hàng năm', example: 'Most people file their tax return by April 15.', exampleVi: 'Hầu hết mọi người nộp tờ khai thuế trước ngày 15 tháng 4.' },
        { en: 'tax refund', ipa: '/ˈtæks ˈriː.fʌnd/', vi: 'tiền hoàn thuế (nếu đóng dư)', example: 'I received a small tax refund this spring.', exampleVi: 'Mùa xuân năm nay tôi nhận được một khoản hoàn thuế nhỏ.' },
      ],
      patterns: [
        {
          en: 'Does the listed price include [sales tax], or is it added at checkout?',
          vi: 'Giá niêm yết đã bao gồm [thuế bán hàng] chưa, hay sẽ cộng thêm lúc thanh toán?',
        },
      ],
      pronunciation: [
        {
          sound: 'income /ˈɪn.kʌm/',
          ipa: '/ˈɪn.kʌm/',
          tip: { vi: 'Nhấn âm đầu IN: IN-căm.', en: 'Stress IN: IN-kuhm.' },
          example: 'income tax · sales tax · tax return',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I noticed the coffee was four dollars on the menu, but my receipt says four thirty-two.' },
        { speaker: 'B', text: 'Oh, right! Here, sales tax is not included in the menu price—it gets added at checkout.' },
        { speaker: 'A', text: 'Got it! What about the tax deducted from my salary? Is that income tax?' },
        { speaker: 'B', text: 'Exactly. And next April, you will file a tax return to see if you owe more or get a tax refund.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Sales tax is added at checkout, while income tax is deducted from your paycheck before you file a tax return.',
      voicePromptVi: 'Thuế bán hàng được cộng thêm lúc thanh toán, còn thuế thu nhập được trừ từ tiền lương trước khi bạn quyết toán thuế.',
      nextDayTeaser: { vi: 'Ngày 4: Làm thủ tục tại cơ quan dịch vụ công (DMV / Bưu điện)!', en: 'Day 4: Navigating public services like the DMV & post office!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w120d3-q1',
            question: { vi: 'Tại sao hóa đơn cà phê là $4.32 thay vì $4.00?', en: 'Why was the coffee $4.32 instead of $4.00?' },
            options: ['A tip was added', 'Sales tax was added at checkout', 'The price went up'],
            correctIndex: 1,
            explanation: { vi: 'Người B giải thích: "sales tax is not included in the menu price—it gets added at checkout."', en: 'Sales tax was added at checkout.' },
          },
          {
            id: 'w120d3-q2',
            question: { vi: 'Loại thuế nào bị trừ từ tiền lương?', en: 'Which tax is deducted from a paycheck?' },
            options: ['Sales tax', 'Income tax', 'Property tax'],
            correctIndex: 1,
            explanation: { vi: 'Đó là "income tax" (thuế thu nhập).', en: 'Income tax is deducted from each paycheck.' },
          },
          {
            id: 'w120d3-q3',
            question: { vi: 'Người lao động nộp tờ khai quyết toán thuế vào khi nào?', en: 'When does Speaker B say you file a tax return?' },
            options: ['Every month', 'Next April', 'Only when changing jobs'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "And next April, you will file a tax return".', en: 'Next April.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'public-services-counter',
      title: { vi: 'Tại quầy Dịch vụ Công & Hành chính', en: 'At Public Service Offices & Counters' },
      subtitle: { vi: 'take a number, application form, proof of address, processing time', en: 'Handle IDs, permits, and address verification' },
      goal: {
        vi: 'Nghe hiểu hướng dẫn lấy số thứ tự, chuẩn bị giấy tờ chứng minh địa chỉ và thời gian xử lý hồ sơ.',
        en: 'Understand instructions on queuing, proof of address, and processing times.',
      },
      intro: {
        vi: 'Khi đi làm bằng lái xe, thẻ thư viện hay đăng ký cư trú, bạn thường phải xuất trình "proof of address" (giấy tờ chứng minh địa chỉ như hóa đơn điện nước) và chờ "processing time".',
        en: 'Public offices often ask for proof of address—such as a utility bill—and explain the processing time.',
      },
      vocab: [
        { en: 'proof of address', ipa: '/pruːf əv ˈæd.res/', vi: 'giấy tờ chứng minh địa chỉ cư trú', example: 'A recent utility bill works as proof of address.', exampleVi: 'Hóa đơn điện nước gần đây dùng làm chứng minh địa chỉ được.' },
        { en: 'application form', ipa: '/ˌæp.lɪˈkeɪ.ʃən fɔːrm/', vi: 'mẫu đơn đăng ký', example: 'Fill out the application form in black ink.', exampleVi: 'Hãy điền mẫu đơn đăng ký bằng mực đen.' },
        { en: 'processing time', ipa: '/ˈprɑː.ses.ɪŋ taɪm/', vi: 'thời gian xử lý hồ sơ', example: 'Standard processing time is two to three weeks.', exampleVi: 'Thời gian xử lý tiêu chuẩn là 2 đến 3 tuần.' },
        { en: 'take a number', ipa: '/teɪk ə ˈnʌm.bɚ/', vi: 'lấy số thứ tự', example: 'Please take a number and wait in the lobby.', exampleVi: 'Vui lòng lấy số thứ tự và chờ ở sảnh.' },
      ],
      patterns: [
        {
          en: 'I am here to [renew my ID / register my address]. Here is my [application form] and [proof of address].',
          vi: 'Tôi đến để [gia hạn thẻ / đăng ký địa chỉ]. Đây là [mẫu đơn] và [giấy chứng minh địa chỉ] của tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'application /ˌæp.lɪˈkeɪ.ʃən/',
          ipa: '/ˌæp.lɪˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 KAY: áp-lì-KÊI-shần.', en: 'Stress KAY: ap-lih-KAY-shuhn.' },
          example: 'application · processing time · proof of address',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Next in line! Number forty-two at Window Three.' },
        { speaker: 'B', text: 'Hi, I am here to apply for a resident parking permit. Here is my application form.' },
        { speaker: 'A', text: 'Thanks. Do you have two documents showing proof of address?' },
        { speaker: 'B', text: 'Yes, I brought my signed lease and this month’s electricity utility bill.' },
        { speaker: 'A', text: 'Both look good. Processing time is five business days, and we will mail the permit to you.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'I am here to submit my application form, and I brought a utility bill as proof of address.',
      voicePromptVi: 'Tôi đến để nộp đơn đăng ký, và tôi có mang theo hóa đơn tiện ích để chứng minh địa chỉ.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt cách quản lý hóa đơn & giấy tờ hành chính!', en: 'Day 5: Summarize managing bills & public admin!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại tại quầy dịch vụ công và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w120d4-q1',
            question: { vi: 'Người B đến để làm thủ tục gì?', en: 'What is Speaker B applying for?' },
            options: ['A passport', 'A resident parking permit', 'A library card'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I am here to apply for a resident parking permit."', en: 'They are applying for a resident parking permit.' },
          },
          {
            id: 'w120d4-q2',
            question: { vi: 'Người B dùng giấy tờ gì để chứng minh địa chỉ?', en: 'What does Speaker B show as proof of address?' },
            options: ['A signed lease and an electricity bill', 'A credit card', 'A plane ticket'],
            correctIndex: 0,
            explanation: { vi: 'Họ mang "signed lease and this month’s electricity utility bill."', en: 'A signed lease and an electricity utility bill.' },
          },
          {
            id: 'w120d4-q3',
            question: { vi: 'Thời gian xử lý hồ sơ là bao lâu?', en: 'How long is the processing time?' },
            options: ['Two weeks', 'Five business days', 'Same day'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên báo: "Processing time is five business days".', en: 'Five business days.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'admin-bills-summary',
      title: { vi: 'Tổng hợp: Xử lý Hóa đơn & Thủ tục Hành chính', en: 'Putting It Together: Bills & Admin' },
      subtitle: { vi: 'Nói mạch lạc về hóa đơn, thuế và giấy tờ cần chuẩn bị', en: 'Explain how you handle bills, taxes, and public offices' },
      goal: {
        vi: 'Tóm tắt rõ ràng kinh nghiệm xử lý hóa đơn, kiểm tra cước và làm thủ tục hành chính.',
        en: 'Summarize how to manage bills, check rate changes, and prepare public office documents.',
      },
      intro: {
        vi: 'Hôm nay bạn tổng hợp lại toàn bộ kỹ năng Tuần 120 thành một đoạn chia sẻ mạch lạc.',
        en: 'Combine this week’s billing, tax, and public-service terms into a smooth 60-second summary.',
      },
      vocab: [
        { en: 'keep on file', ipa: '/kiːp ɑːn faɪl/', vi: 'lưu giữ hồ sơ', example: 'Always keep recent utility bills on file.', exampleVi: 'Luôn lưu giữ các hóa đơn tiện ích gần đây trong hồ sơ.' },
      ],
      patterns: [
        {
          en: 'To stay organized with bills, I [use autopay], [check the breakdown], and [keep copies on file].',
          vi: 'Để quản lý hóa đơn gọn gàng, tôi [dùng thanh toán tự động], [kiểm tra bảng chi tiết] và [lưu bản sao].',
        },
      ],
      pronunciation: [
        {
          sound: 'file /faɪl/',
          ipa: '/faɪl/',
          tip: { vi: 'Kéo nhẹ âm /l/ ở cuối: phai-ồl.', en: 'Clear /aɪ/ into dark /l/: fy-uhl.' },
          example: 'keep on file · utility · billing cycle',
        },
      ],
      audioLines: [
        'Setting up utilities in a new place is much easier when you know what to expect.',
        'I always turn on autopay right away so I never miss a due date or pay a late fee.',
        'If a bill jumps suddenly, I call billing support and ask for a breakdown of the charges.',
        'I also keep PDF copies of my utility bills on file because they work great as proof of address.',
        'And every spring, I gather my income documents early so I can file my tax return before the deadline.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và thu âm bài nói 60 giây của bạn.', en: 'Listen twice and record your 60-second summary.' },
      ],
      voicePromptEn: 'I keep utility bills on file as proof of address and use autopay to avoid late fees.',
      voicePromptVi: 'Tôi lưu giữ hóa đơn điện nước làm giấy chứng minh địa chỉ và dùng thanh toán tự động để tránh phí trễ hạn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về hóa đơn & dịch vụ công!', en: 'Day 6: Speed Drill on bills & public services!' },
    },
    {
      dayNumber: 6,
      slug: 'week120-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hóa đơn & Dịch vụ công', en: 'Speed Drill: Bills & Public Services' },
      subtitle: { vi: 'Trả lời gọn trong 4–5 giây về hóa đơn, thuế và thủ tục', en: 'Answer admin questions in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi hỏi về ngày đến hạn, bảng kê chi tiết và giấy tờ chứng minh địa chỉ.',
        en: 'Respond quickly to questions about due dates, bill breakdowns, and required documents.',
      },
      intro: {
        vi: 'Bật đồng hồ đếm ngược và trả lời tự tin bằng các cụm từ Tuần 120!',
        en: 'Beat the timer using this week’s bills and public-services vocabulary!',
      },
      vocab: [
        { en: 'paperless billing', ipa: '/ˈpeɪ.pɚ.ləs ˈbɪl.ɪŋ/', vi: 'hóa đơn điện tử (không giấy)', example: 'I switched to paperless billing.', exampleVi: 'Tôi đã chuyển sang nhận hóa đơn điện tử.' },
      ],
      patterns: [
        {
          en: 'Could you [check my billing cycle / switch me to paperless billing]?',
          vi: 'Bạn có thể [kiểm tra chu kỳ cước / chuyển giúp tôi sang hóa đơn điện tử] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'paperless /ˈpeɪ.pɚ.ləs/',
          ipa: '/ˈpeɪ.pɚ.ləs/',
          tip: { vi: 'Nhấn âm đầu PAY: PÊI-pờ-lợt.', en: 'Stress PAY: PAY-per-luhs.' },
          example: 'paperless · due date · proof of address',
        },
      ],
      audioLines: [
        'Do you have proof of address? Yes, here is my current utility bill!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Could you give me a breakdown of this bill and check when my promotional rate ended?',
      voicePromptVi: 'Bạn có thể cho tôi xem chi tiết hóa đơn này và kiểm tra xem giá ưu đãi kết thúc lúc nào không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi tổng đài hỏi hóa đơn tăng bất thường!', en: 'Day 7: Role-play calling billing support!' },
      speedDrill: [
        {
          id: 'w120-sd1',
          questionEn: 'How do you make sure you never pay a late fee?',
          questionVi: 'Bạn làm sao để không bao giờ bị phạt phí trả chậm?',
          responseSeconds: 4,
          modelAnswerEn: 'I set up autopay so every utility bill is paid before the due date.',
          hintVi: 'Dùng "autopay" và "due date".',
        },
        {
          id: 'w120-sd2',
          questionEn: 'Your bill went up this month. What would you ask the agent?',
          questionVi: 'Hóa đơn tháng này tăng. Bạn sẽ hỏi nhân viên câu gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Could you walk me through the breakdown and check if a promotional rate expired?',
          hintVi: 'Dùng "breakdown" và "promotional rate".',
        },
        {
          id: 'w120-sd3',
          questionEn: 'Why is the checkout total higher than the price tag?',
          questionVi: 'Tại sao tổng tiền lúc tính lại cao hơn giá niêm yết?',
          responseSeconds: 4,
          modelAnswerEn: 'Because sales tax is not included in the listed price.',
          hintVi: 'Dùng "sales tax".',
        },
        {
          id: 'w120-sd4',
          questionEn: 'What document can you bring as proof of address?',
          questionVi: 'Bạn có thể mang giấy tờ gì để chứng minh địa chỉ?',
          responseSeconds: 4,
          modelAnswerEn: 'I can bring a signed lease or a recent utility bill.',
          hintVi: 'Nêu "lease" hoặc "utility bill".',
        },
        {
          id: 'w120-sd5',
          questionEn: 'When do you usually file your annual tax return?',
          questionVi: 'Bạn thường nộp tờ khai quyết toán thuế hàng năm vào lúc nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I usually file my tax return in March before the April deadline.',
          hintVi: 'Dùng "file a tax return".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week120-roleplay',
      title: { vi: 'Nhập vai: Hỏi hóa đơn & Cài đặt Thanh toán Tự động', en: 'Role-Play: Billing Support Call' },
      subtitle: { vi: 'Hội thoại 8 lượt kiểm tra cước phí & đăng ký gói mới', en: '8-turn billing call with agent Sam' },
      goal: {
        vi: 'Hỏi rõ lý do hóa đơn tăng, thương lượng gói cước hợp lý và cài đặt autopay.',
        en: 'Ask for a bill breakdown, switch to a better plan, and enable autopay.',
      },
      intro: {
        vi: 'Hóa đơn điện thoại và internet tháng này của bạn tăng thêm 30 đô. Hãy gọi cho nhân viên Sam để hỏi rõ và xử lý nhé!',
        en: 'Your monthly internet bill jumped by $30. Call Sam at billing support to sort it out and set up autopay.',
      },
      vocab: [
        { en: 'loyalty discount', ipa: '/ˈlɔɪ.əl.ti ˈdɪs.kaʊnt/', vi: 'ưu đãi cho khách hàng lâu năm', example: 'Is there a loyalty discount available?', exampleVi: 'Có ưu đãi cho khách hàng lâu năm không?' },
      ],
      patterns: [
        {
          en: 'I noticed my bill jumped this month. Could you [give me a breakdown] and [check for discounts]?',
          vi: 'Tôi thấy hóa đơn tháng này tăng. Bạn có thể [cho xem chi tiết] và [kiểm tra ưu đãi] giúp tôi không?',
        },
      ],
      pronunciation: [
        {
          sound: 'loyalty /ˈlɔɪ.əl.ti/',
          ipa: '/ˈlɔɪ.əl.ti/',
          tip: { vi: 'Nhấn âm đầu LOY: LÓI-ồl-ti.', en: 'Stress LOY: LOY-uhl-tee.' },
          example: 'loyalty · billing cycle · autopay',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Metro Billing Support, this is Sam. How can I help you today?' },
        { speaker: 'B', text: 'Hi Sam, my bill jumped by thirty dollars this month. Could you give me a breakdown?' },
        { speaker: 'A', text: 'Sure. Your promotional rate ended, and there was also a ten-dollar late fee.' },
        { speaker: 'B', text: 'I see. Could you waive the late fee if I enroll in autopay today?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Sam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'Could you waive the late fee if I turn on autopay today, and check if I qualify for a loyalty discount?',
      voicePromptVi: 'Nếu hôm nay tôi bật thanh toán tự động thì bạn miễn phí trễ hạn và kiểm tra giúp tôi có được giảm giá khách hàng lâu năm không nhé?',
      nextDayTeaser: { vi: 'Tuần 121: Đặt dịch vụ & Đọc điều khoản cơ bản!', en: 'Week 121: Booking Services & Reading Terms!' },
      rolePlay: {
        scenario: { vi: 'Gọi tổng đài cước phí gặp Sam để hỏi hóa đơn tăng và cài autopay.', en: 'Calling Metro Billing Support (Sam) about a bill increase and autopay.' },
        partnerName: 'Sam (Billing Support)',
        learnerRole: 'Customer reviewing a monthly bill',
        lines: [
          { speaker: 'partner', en: 'Metro Billing Support, this is Sam speaking. How can I help you today?', vi: 'Tổng đài Hỗ trợ Cước phí Metro, tôi là Sam. Hôm nay tôi có thể giúp gì cho bạn?' },
          { speaker: 'learner', en: 'Hi Sam, my bill jumped by $30 this billing cycle. Could you walk me through the breakdown?', vi: 'Chào Sam, hóa đơn chu kỳ này của tôi tăng thêm 30 đô. Bạn giải thích giúp tôi bảng chi tiết được không?', hint: { vi: 'Dùng "billing cycle" và "breakdown".', en: 'Use "billing cycle" and "breakdown".' } },
          { speaker: 'partner', en: 'Sure! Your one-year promotional rate expired, and there is a $10 late fee from last month.', vi: 'Chắc chắn rồi! Giá ưu đãi một năm của bạn đã hết hạn, và có thêm phí trả chậm 10 đô từ tháng trước.' },
          { speaker: 'learner', en: 'Oh, I missed the due date while traveling. Could you waive the late fee if I set up autopay today?', vi: 'Ồ, tôi lỡ ngày đến hạn lúc đi công tác. Nếu hôm nay tôi cài thanh toán tự động thì bạn miễn phí trễ hạn được không?', hint: { vi: 'Dùng "due date", "waive the late fee" và "autopay".', en: 'Mention "due date", "waive", and "autopay".' } },
          { speaker: 'partner', en: 'Yes, I can apply a $10 credit for that! Would you also like to look at a new plan?', vi: 'Được, tôi có thể trừ lại 10 đô cho khoản đó! Bạn có muốn xem qua gói cước mới không?' },
          { speaker: 'learner', en: 'Yes, please! Are there any loyalty discounts or more cost-effective plans available?', vi: 'Có chứ! Có ưu đãi khách hàng lâu năm hay gói nào tiết kiệm hơn không?', hint: { vi: 'Hỏi về "loyalty discounts" hoặc gói tiết kiệm hơn.', en: 'Ask about loyalty discounts or better plans.' } },
          { speaker: 'partner', en: 'I can switch you to our $55 plan starting next billing cycle, and enroll you in paperless billing.', vi: 'Tôi có thể chuyển bạn sang gói 55 đô từ chu kỳ tới và đăng ký hóa đơn điện tử.' },
          { speaker: 'learner', en: 'That sounds great! Please turn on autopay and email me the confirmation.', vi: 'Tuyệt quá! Hãy bật thanh toán tự động và gửi email xác nhận cho tôi nhé.', hint: { vi: 'Xác nhận bật "autopay" và xin email xác nhận.', en: 'Confirm autopay and ask for confirmation.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w120-c1', label: { vi: 'Dùng chuẩn từ vựng hóa đơn & thanh toán', en: 'Accurate billing vocabulary' }, description: { vi: 'Dùng đúng billing cycle, breakdown, promotional rate, due date, late fee, autopay.', en: 'Used billing cycle, breakdown, promotional rate, due date, and autopay.' }, maxPoints: 5 },
        { id: 'w120-c2', label: { vi: 'Thương lượng khéo léo & rõ ràng', en: 'Polite and effective negotiation' }, description: { vi: 'Đề nghị miễn phí trễ hạn và hỏi gói ưu đãi hợp lý.', en: 'Requested a fee waiver and loyalty discount politely.' }, maxPoints: 5 },
        { id: 'w120-c3', label: { vi: 'Phát âm rõ ràng các thuật ngữ', en: 'Clear pronunciation' }, description: { vi: 'Nhấn âm chuẩn utility, promotional, loyalty.', en: 'Accurate stress on utility, promotional, and loyalty.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_121 = buildWeekLessons({
  weekNumber: 121,
  level: 'Level A2→B1',
  weekTitleVi: 'Đặt dịch vụ & Đọc điều khoản cơ bản',
  weekTitleEn: 'Booking Services & Reading Terms',
  days: [
    {
      dayNumber: 1,
      slug: 'booking-terms-core',
      title: { vi: 'Đặt dịch vụ & Điều khoản: Deposit, Cancellation, Terms', en: 'Booking Services & Fine Print' },
      subtitle: { vi: 'deposit, non-refundable, cancellation policy, reschedule, fine print', en: 'Check key conditions before you book or sign' },
      goal: {
        vi: 'Hiểu và hỏi rõ các điều khoản đặt cọc, hủy lịch và dời lịch trước khi xác nhận dịch vụ.',
        en: 'Ask about deposits, cancellation policies, and rescheduling terms before booking.',
      },
      intro: {
        vi: 'Trước khi đặt khách sạn, thuê xe, hay đặt lịch dịch vụ, đọc kỹ phần chữ nhỏ ("fine print") giúp bạn tránh mất tiền oan.',
        en: 'Before booking a hotel, rental car, or tour, checking the fine print saves you from surprise fees.',
      },
      vocab: [
        { en: 'deposit', ipa: '/dɪˈpɑː.zɪt/', vi: 'tiền đặt cọc', example: 'A 20% deposit is required to confirm your booking.', exampleVi: 'Cần đặt cọc 20% để xác nhận đặt chỗ.' },
        { en: 'non-refundable', ipa: '/ˌnɑːn.rɪˈfʌn.də.bəl/', vi: 'không được hoàn tiền', example: 'Discounted tickets are usually non-refundable.', exampleVi: 'Vé giảm giá thường không được hoàn tiền.' },
        { en: 'cancellation policy', ipa: '/ˌkæn.səˈleɪ.ʃən ˈpɑːl.ə.si/', vi: 'chính sách hủy dịch vụ', example: 'Check the cancellation policy before you pay.', exampleVi: 'Hãy kiểm tra chính sách hủy trước khi thanh toán.' },
        { en: 'reschedule', ipa: '/ˌriːˈskedʒ.uːl/', vi: 'dời lịch sang ngày khác', example: 'Can I reschedule my appointment without a fee?', exampleVi: 'Tôi có thể dời lịch hẹn mà không mất phí không?' },
        { en: 'fine print', ipa: '/ˈfaɪn prɪnt/', vi: 'điều khoản chữ nhỏ (chi tiết ràng buộc)', example: 'Always read the fine print on rental agreements.', exampleVi: 'Luôn đọc kỹ phần điều khoản nhỏ trên hợp đồng thuê.' },
      ],
      patterns: [
        {
          en: 'What is the [cancellation policy] if I need to [reschedule]?',
          vi: '[Chính sách hủy] thế nào nếu tôi cần [dời lịch]?',
        },
        {
          en: 'Is the [deposit] refundable if I cancel at least [48 hours] in advance?',
          vi: '[Tiền đặt cọc] có được hoàn lại nếu tôi hủy trước ít nhất [48 giờ] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'cancellation /ˌkæn.səˈleɪ.ʃən/',
          ipa: '/ˌkæn.səˈleɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 LAY: ken-sờ-LÊI-shần.', en: 'Stress LAY: kan-suh-LAY-shuhn.' },
          example: 'cancellation · non-refundable · reschedule',
        },
      ],
      audioLines: [
        'Before confirming any booking, I always check the cancellation policy in the fine print.',
        'Some budget rates are non-refundable, meaning you lose the deposit if plans change.',
        'A flexible booking usually lets you cancel or reschedule up to forty-eight hours in advance.',
        'It only takes one minute to ask about hidden fees before you sign.',
        'That habit has saved me hundreds of dollars over the years.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách đọc "cancellation" và "reschedule".', en: 'Listen to the 5 lines, noting cancellation and reschedule.' },
        { vi: 'Thu âm 2 câu hỏi về điều khoản đặt cọc và hủy lịch.', en: 'Record 2 questions about deposits and cancellations.' },
      ],
      voicePromptEn: 'Is the deposit refundable if I need to reschedule at least forty-eight hours in advance?',
      voicePromptVi: 'Tiền đặt cọc có được hoàn lại nếu tôi cần dời lịch trước ít nhất 48 giờ không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tư vấn đặt phòng / thuê xe & phụ phí ẩn!', en: 'Day 2: Listening to car rental terms & hidden fees!' },
    },
    {
      dayNumber: 2,
      slug: 'rental-agreement-terms',
      title: { vi: 'Đọc điều khoản Thuê xe & Đặt chỗ', en: 'Reading Rental & Booking Terms' },
      subtitle: { vi: 'security deposit, mileage limit, fuel policy, hidden fee, signature', en: 'Spot extra charges in rental agreements' },
      goal: {
        vi: 'Nghe hiểu các điều khoản phổ biến như tiền cọc an toàn, giới hạn số km và chính sách xăng xe.',
        en: 'Understand security deposits, mileage limits, and fuel policies when booking.',
      },
      intro: {
        vi: 'Khi thuê xe hoặc thuê căn hộ ngắn ngày, bạn cần kiểm tra "security deposit" (tiền cọc đảm bảo), giới hạn quãng đường và các phụ phí khác.',
        en: 'Rental agreements often include a security deposit, mileage limits, and return conditions.',
      },
      vocab: [
        { en: 'security deposit', ipa: '/sɪˈkjʊr.ə.ti dɪˈpɑː.zɪt/', vi: 'tiền đặt cọc đảm bảo (hoàn lại khi trả đồ nguyên vẹn)', example: 'The security deposit is held on your credit card.', exampleVi: 'Tiền cọc đảm bảo sẽ được tạm giữ trên thẻ tín dụng.' },
        { en: 'mileage limit', ipa: '/ˈmaɪ.lɪdʒ ˈlɪm.ɪt/', vi: 'giới hạn số dặm / km', example: 'Does this rental come with an unlimited mileage limit?', exampleVi: 'Gói thuê này có không giới hạn số dặm chạy không?' },
        { en: 'in advance', ipa: '/ɪn ədˈvæns/', vi: 'trước (thời gian quy định)', example: 'You must notify us 24 hours in advance.', exampleVi: 'Bạn phải báo trước cho chúng tôi 24 giờ.' },
        { en: 'included', ipa: '/ɪnˈkluː.dɪd/', vi: 'đã bao gồm', example: 'Basic insurance is included in the daily rate.', exampleVi: 'Bảo hiểm cơ bản đã được bao gồm trong giá ngày.' },
      ],
      patterns: [
        {
          en: 'Are there any [extra fees] not included in the [quoted price]?',
          vi: 'Có [phụ phí nào] chưa nằm trong [giá báo] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'mileage /ˈmaɪ.lɪdʒ/',
          ipa: '/ˈmaɪ.lɪdʒ/',
          tip: { vi: 'Đọc là MAI-lịj (2 âm tiết, không đọc "mai-lết").', en: 'Pronounce MY-lij.' },
          example: 'mileage · security deposit · included',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Here is your rental agreement. Please review the terms before signing.' },
        { speaker: 'B', text: 'Thanks. Could you clarify if there is a daily mileage limit?' },
        { speaker: 'A', text: 'No, you have unlimited mileage. Just return the car with a full tank of gas.' },
        { speaker: 'B', text: 'Got it. And how much is the security deposit?' },
        { speaker: 'A', text: 'We hold a two-hundred-dollar security deposit, which is released three days after return.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Could you clarify if there is a mileage limit and when the security deposit is released?',
      voicePromptVi: 'Bạn làm rõ giúp tôi xem có giới hạn số dặm không và khi nào tiền cọc đảm bảo được hoàn lại?',
      nextDayTeaser: { vi: 'Ngày 3: Đọc điều khoản & Chính sách hủy khi đặt tour / sự kiện!', en: 'Day 3: Booking tours & checking cancellation rules!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại tại quầy thuê xe và chọn đáp án đúng.', en: 'Listen to the rental desk chat and choose the correct answer.' },
        items: [
          {
            id: 'w121d2-q1',
            question: { vi: 'Gói thuê xe này có giới hạn số dặm chạy không?', en: 'Is there a daily mileage limit?' },
            options: ['Yes, 100 miles per day', 'No, it is unlimited mileage', 'Only on weekends'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "No, you have unlimited mileage."', en: 'It includes unlimited mileage.' },
          },
          {
            id: 'w121d2-q2',
            question: { vi: 'Khách cần làm gì khi trả xe?', en: 'What must the customer do when returning the car?' },
            options: ['Wash the car inside out', 'Return it with a full tank of gas', 'Pay in cash'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên dặn: "Just return the car with a full tank of gas."', en: 'Return it with a full tank of gas.' },
          },
          {
            id: 'w121d2-q3',
            question: { vi: 'Tiền cọc đảm bảo ($200) được hoàn lại khi nào?', en: 'When is the $200 security deposit released?' },
            options: ['Three days after return', 'Two weeks later', 'It is non-refundable'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "released three days after return."', en: 'It is released three days after return.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'booking-appointments-terms',
      title: { vi: 'Đặt lịch dịch vụ & Phí dời/hủy muộn', en: 'Booking Appointments & Late Policies' },
      subtitle: { vi: 'no-show fee, grace period, confirm, availability, flexible', en: 'Avoid no-show fees and confirm appointment slots' },
      goal: {
        vi: 'Đặt lịch dịch vụ (salon, khám bệnh, sửa xe) và hỏi rõ thời gian chờ (grace period) cũng như phí hủy muộn.',
        en: 'Book appointments and check grace periods and no-show policies.',
      },
      intro: {
        vi: 'Nhiều dịch vụ có "grace period" (thời gian gia hạn cho phép đến trễ 10–15 phút) và "no-show fee" (phí phạt nếu không đến mà không báo).',
        en: 'Many service providers have a 10–15 minute grace period and charge a no-show fee for missed appointments.',
      },
      vocab: [
        { en: 'no-show fee', ipa: '/ˈnoʊ.ʃoʊ fiː/', vi: 'phí phạt khi vắng mặt không báo trước', example: 'There is a $25 no-show fee if you do not call.', exampleVi: 'Có phí vắng mặt 25 đô nếu bạn không gọi báo.' },
        { en: 'grace period', ipa: '/ˈɡreɪs ˌpɪr.i.əd/', vi: 'khoảng thời gian gia hạn cho phép', example: 'We offer a ten-minute grace period for late arrivals.', exampleVi: 'Chúng tôi cho phép trễ tối đa 10 phút.' },
        { en: 'availability', ipa: '/əˌveɪ.ləˈbɪl.ə.ti/', vi: 'khung giờ trống còn sẵn', example: 'Do you have any availability on Friday afternoon?', exampleVi: 'Chiều thứ Sáu bên bạn còn giờ trống nào không?' },
        { en: 'subject to', ipa: '/ˈsʌb.dʒekt tuː/', vi: 'tùy thuộc vào / có thể chịu', example: 'Changes are subject to availability.', exampleVi: 'Việc thay đổi tùy thuộc vào lịch trống.' },
      ],
      patterns: [
        {
          en: 'Do you have any [availability] on [Thursday morning]?',
          vi: 'Bạn có [lịch trống] nào vào [sáng thứ Năm] không?',
        },
        {
          en: 'Just to confirm, changes made [24 hours in advance] are not subject to a [cancellation fee].',
          vi: 'Để xác nhận lại, các thay đổi báo [trước 24 giờ] sẽ không bị tính [phí hủy].',
        },
      ],
      pronunciation: [
        {
          sound: 'availability /əˌveɪ.ləˈbɪl.ə.ti/',
          ipa: '/əˌveɪ.ləˈbɪl.ə.ti/',
          tip: { vi: 'Nhấn âm 4 BIL: ờ-vêi-lờ-BÍ-lờ-ti.', en: 'Stress BIL: uh-vay-luh-BIL-uh-tee.' },
          example: 'availability · grace period · subject to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Bright Dental, how can I help you?' },
        { speaker: 'B', text: 'Hi, I would like to book a cleaning. Do you have any availability this Friday?' },
        { speaker: 'A', text: 'We have an opening at two p.m. Does that work for you?' },
        { speaker: 'B', text: 'Two p.m. is perfect. What is your policy if I ever need to reschedule?' },
        { speaker: 'A', text: 'Just let us know twenty-four hours in advance to avoid a thirty-dollar no-show fee.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Do you have any availability on Friday afternoon, and how far in advance should I call to reschedule?',
      voicePromptVi: 'Chiều thứ Sáu bên bạn có giờ trống không, và tôi cần gọi báo trước bao lâu nếu muốn dời lịch?',
      nextDayTeaser: { vi: 'Ngày 4: Đọc & kiểm tra điều khoản hoàn tiền trực tuyến!', en: 'Day 4: Checking online terms & conditions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi đặt lịch nha khoa và chọn đáp án đúng.', en: 'Listen to the appointment call and choose the correct answer.' },
        items: [
          {
            id: 'w121d3-q1',
            question: { vi: 'Khách hàng muốn đặt dịch vụ gì?', en: 'What appointment does the caller want to book?' },
            options: ['A haircut', 'A dental cleaning', 'An eye exam'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I would like to book a cleaning." tại Bright Dental.', en: 'They want to book a dental cleaning.' },
          },
          {
            id: 'w121d3-q2',
            question: { vi: 'Phòng khám còn trống lúc mấy giờ thứ Sáu?', en: 'What time is available on Friday?' },
            options: ['10:00 a.m.', '2:00 p.m.', '4:30 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên báo: "We have an opening at two p.m."', en: 'They have an opening at 2:00 p.m.' },
          },
          {
            id: 'w121d3-q3',
            question: { vi: 'Khách cần báo trước bao lâu để tránh phí phạt $30?', en: 'How far in advance must they reschedule to avoid the $30 fee?' },
            options: ['2 hours', '24 hours', '1 week'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên dặn: "twenty-four hours in advance".', en: '24 hours in advance.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'reading-terms-clauses',
      title: { vi: 'Đọc Điều khoản & Điều kiện cơ bản', en: 'Understanding Terms & Conditions' },
      subtitle: { vi: 'terms and conditions, automatically renew, opt out, binding, prior notice', en: 'Spot auto-renewal and opt-out clauses quickly' },
      goal: {
        vi: 'Nhận biết các cụm từ quan trọng trong điều khoản dịch vụ như tự động gia hạn (auto-renew) và cách hủy (opt out).',
        en: 'Spot auto-renewal, opt-out, and prior-notice clauses in service agreements.',
      },
      intro: {
        vi: 'Rất nhiều ứng dụng và hợp đồng có điều khoản "automatically renew" (tự động gia hạn). Biết từ khóa giúp bạn chủ động hủy trước khi bị trừ tiền.',
        en: 'Many memberships automatically renew unless you opt out with prior notice. Learn the key phrases to spot them fast.',
      },
      vocab: [
        { en: 'automatically renew', ipa: '/ˌɔː.təˈmæt.ɪk.li rɪˈnuː/', vi: 'tự động gia hạn', example: 'The membership will automatically renew every year.', exampleVi: 'Gói hội viên sẽ tự động gia hạn mỗi năm.' },
        { en: 'opt out', ipa: '/ɑːpt aʊt/', vi: 'chọn không tham gia / hủy gia hạn', example: 'You can opt out in your account settings anytime.', exampleVi: 'Bạn có thể hủy gia hạn trong phần cài đặt tài khoản bất cứ lúc nào.' },
        { en: 'prior notice', ipa: '/ˈpraɪ.ɚ ˈnoʊ.tɪs/', vi: 'thông báo trước', example: 'Cancellations require 14 days’ prior notice.', exampleVi: 'Việc hủy hợp đồng yêu cầu báo trước 14 ngày.' },
        { en: 'agree to the terms', ipa: '/əˈɡriː tə ðə tɜːrmz/', vi: 'đồng ý với các điều khoản', example: 'Check the box to agree to the terms and conditions.', exampleVi: 'Đánh dấu vào ô để đồng ý với các điều khoản và điều kiện.' },
      ],
      patterns: [
        {
          en: 'Unless you [opt out] with [14 days’ prior notice], the plan will [automatically renew].',
          vi: 'Trừ khi bạn [chọn hủy] với [thông báo trước 14 ngày], gói dịch vụ sẽ [tự động gia hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'prior /ˈpraɪ.ɚ/',
          ipa: '/ˈpraɪ.ɚ/',
          tip: { vi: 'Đọc là PRAI-ờ.', en: 'Pronounce PRY-er.' },
          example: 'prior notice · opt out · renew',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am thinking of signing up for this gym membership, but the contract is long.' },
        { speaker: 'B', text: 'Let me help you scan the terms and conditions. Look at section four.' },
        { speaker: 'A', text: 'Oh, it says the plan will automatically renew after twelve months!' },
        { speaker: 'B', text: 'Right, and you have to opt out with thirty days’ prior notice in writing.' },
        { speaker: 'A', text: 'Good thing we checked the fine print before I agreed to the terms.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Notice that the membership will automatically renew unless you opt out with thirty days’ prior notice.',
      voicePromptVi: 'Lưu ý rằng gói hội viên sẽ tự động gia hạn trừ khi bạn hủy với thông báo trước 30 ngày.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt 4 điều cần kiểm tra trước khi đặt dịch vụ!', en: 'Day 5: 4-point checklist before booking any service!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại đọc hợp đồng phòng gym và chọn đáp án đúng.', en: 'Listen to the contract review and choose the correct answer.' },
        items: [
          {
            id: 'w121d4-q1',
            question: { vi: 'Điều khoản ở mục 4 nói gì sau 12 tháng?', en: 'What happens after 12 months according to section four?' },
            options: ['The price drops by half', 'The plan automatically renews', 'The contract ends immediately'],
            correctIndex: 1,
            explanation: { vi: 'Điều khoản ghi: "the plan will automatically renew after twelve months".', en: 'The plan automatically renews.' },
          },
          {
            id: 'w121d4-q2',
            question: { vi: 'Khách cần báo trước bao lâu để hủy gia hạn?', en: 'How much prior notice is required to opt out?' },
            options: ['7 days', '14 days', '30 days in writing'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "thirty days’ prior notice in writing."', en: '30 days’ prior notice in writing.' },
          },
          {
            id: 'w121d4-q3',
            question: { vi: 'Tại sao họ thấy may mắn?', en: 'Why are they glad they checked?' },
            options: ['They got a free water bottle', 'They caught the rule before agreeing to the terms', 'The gym is closed'],
            correctIndex: 1,
            explanation: { vi: 'Họ kiểm tra "fine print" trước khi đồng ý điều khoản.', en: 'They checked the fine print before agreeing.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'booking-checklist-summary',
      title: { vi: 'Tổng hợp: Checklist trước khi Đặt dịch vụ', en: 'Putting It Together: Booking Checklist' },
      subtitle: { vi: 'Nói mạch lạc 4 điểm cần hỏi rõ trước khi đặt cọc hoặc ký tên', en: 'Summarize your 4-step booking checklist' },
      goal: {
        vi: 'Trình bày mạch lạc 4 yếu tố cần kiểm tra trước khi đặt dịch vụ: giá cuối, đặt cọc, chính sách hủy và gia hạn.',
        en: 'Present a clear 4-step checklist for booking services and reading terms.',
      },
      intro: {
        vi: 'Hãy ghép toàn bộ kiến thức Tuần 121 thành một danh sách kiểm tra ngắn gọn mà bạn có thể áp dụng mọi lúc.',
        en: 'Combine Week 121 into a practical 4-point checklist before you book or sign anything.',
      },
      vocab: [
        { en: 'final total', ipa: '/ˈfaɪ.nəl ˈtoʊ.təl/', vi: 'tổng số tiền cuối cùng (đã gồm thuế, phí)', example: 'Always confirm the final total before paying.', exampleVi: 'Luôn xác nhận tổng số tiền cuối cùng trước khi thanh toán.' },
      ],
      patterns: [
        {
          en: 'Before I book any service, I always check [four things]: [total cost], [deposit], [cancellation policy], and [auto-renewal].',
          vi: 'Trước khi đặt bất kỳ dịch vụ nào, tôi luôn kiểm tra [4 thứ]: [tổng chi phí], [tiền cọc], [chính sách hủy] và [tự động gia hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'final total /ˈfaɪ.nəl ˈtoʊ.təl/',
          ipa: '/ˈfaɪ.nəl ˈtoʊ.təl/',
          tip: { vi: 'Đọc rõ âm /l/ cuối ở cả hai từ: PHAI-nồl TÔU-tồl.', en: 'Clear final /l/ in both words.' },
          example: 'final total · fine print · cancellation policy',
        },
      ],
      audioLines: [
        'Whenever I book a hotel, rental car, or membership, I follow a quick checklist.',
        'First, I confirm the final total to make sure there are no hidden fees.',
        'Second, I ask whether the deposit is refundable or non-refundable.',
        'Third, I check the cancellation policy and how far in advance I can reschedule.',
        'Finally, I scan the fine print for any automatic renewal clauses so I can opt out on time.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự thu âm checklist 60 giây của bạn.', en: 'Listen twice and record your 60-second checklist.' },
      ],
      voicePromptEn: 'Before booking, I confirm the final total, check if the deposit is refundable, and read the cancellation policy.',
      voicePromptVi: 'Trước khi đặt chỗ, tôi xác nhận tổng tiền cuối, kiểm tra tiền cọc có được hoàn không và đọc chính sách hủy.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh khi đặt dịch vụ!', en: 'Day 6: Speed Drill on booking & terms!' },
    },
    {
      dayNumber: 6,
      slug: 'week121-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đặt dịch vụ & Điều khoản', en: 'Speed Drill: Bookings & Terms' },
      subtitle: { vi: 'Hỏi đáp dứt khoát trong 4–5 giây trước khi xác nhận đặt chỗ', en: 'Ask and answer booking-term questions in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi hỏi về đặt cọc, dời lịch, giới hạn quãng đường và tự động gia hạn.',
        en: 'Respond immediately to booking, deposit, and contract-term questions.',
      },
      intro: {
        vi: 'Trả lời nhanh, rõ ràng trong 4–5 giây như đang đứng tại quầy đặt dịch vụ!',
        en: 'Beat the timer as if you are at a booking counter!',
      },
      vocab: [
        { en: 'flexible rate', ipa: '/ˈflek.sə.bəl reɪt/', vi: 'mức giá linh hoạt (được đổi/hủy)', example: 'I prefer the flexible rate just in case.', exampleVi: 'Tôi thích chọn giá linh hoạt phòng khi có thay đổi.' },
      ],
      patterns: [
        {
          en: 'I would prefer the [flexible rate], even if it costs a little more.',
          vi: 'Tôi muốn chọn [giá linh hoạt], dù có nhỉnh hơn một chút.',
        },
      ],
      pronunciation: [
        {
          sound: 'flexible /ˈflek.sə.bəl/',
          ipa: '/ˈflek.sə.bəl/',
          tip: { vi: 'Nhấn âm đầu FLEK: FLÉK-sờ-bồl.', en: 'Stress FLEK: FLEK-suh-buhl.' },
          example: 'flexible · deposit · reschedule',
        },
      ],
      audioLines: [
        'What is your cancellation policy? Free cancellation up to 48 hours before check-in!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I would prefer the flexible rate so I can reschedule without a cancellation fee.',
      voicePromptVi: 'Tôi muốn chọn mức giá linh hoạt để có thể dời lịch mà không mất phí hủy.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đặt phòng & hỏi rõ điều khoản tại quầy!', en: 'Day 7: Role-play booking & checking fine print!' },
      speedDrill: [
        {
          id: 'w121-sd1',
          questionEn: 'Would you like our cheaper non-refundable rate or the flexible rate?',
          questionVi: 'Bạn muốn chọn giá rẻ không hoàn tiền hay giá linh hoạt?',
          responseSeconds: 4,
          modelAnswerEn: 'I prefer the flexible rate so I can cancel or reschedule if needed.',
          hintVi: 'Dùng "flexible rate" và "reschedule".',
        },
        {
          id: 'w121-sd2',
          questionEn: 'How far in advance do I need to cancel to get my deposit back?',
          questionVi: 'Tôi cần hủy trước bao lâu để được hoàn lại tiền cọc?',
          responseSeconds: 4,
          modelAnswerEn: 'Please cancel at least forty-eight hours in advance for a full refund.',
          hintVi: 'Dùng "in advance".',
        },
        {
          id: 'w121-sd3',
          questionEn: 'What should you check in the fine print of a car rental?',
          questionVi: 'Bạn nên kiểm tra gì trong điều khoản nhỏ khi thuê xe?',
          responseSeconds: 5,
          modelAnswerEn: 'Always check the security deposit, mileage limit, and fuel policy.',
          hintVi: 'Liệt kê security deposit & mileage limit.',
        },
        {
          id: 'w121-sd4',
          questionEn: 'What happens if you miss an appointment without calling?',
          questionVi: 'Chuyện gì xảy ra nếu bạn vắng mặt không gọi báo trước?',
          responseSeconds: 4,
          modelAnswerEn: 'You might be charged a no-show fee after the grace period.',
          hintVi: 'Dùng "no-show fee" hoặc "grace period".',
        },
        {
          id: 'w121-sd5',
          questionEn: 'How do you stop a subscription from automatically renewing?',
          questionVi: 'Bạn làm sao để ngừng gói đăng ký tự động gia hạn?',
          responseSeconds: 5,
          modelAnswerEn: 'You need to opt out with prior notice before the renewal date.',
          hintVi: 'Dùng "opt out" và "prior notice".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week121-roleplay',
      title: { vi: 'Nhập vai: Đặt phòng & Kiểm tra Điều khoản', en: 'Role-Play: Booking & Checking Terms' },
      subtitle: { vi: 'Hội thoại 8 lượt đặt lịch thuê xe/dịch vụ cùng nhân viên Elena', en: '8-turn booking call with Elena' },
      goal: {
        vi: 'Đặt dịch vụ, hỏi rõ tổng giá, tiền cọc, giới hạn quãng đường và chính sách hủy trước khi xác nhận.',
        en: 'Book a service while confirming total cost, deposit, mileage, and cancellation rules.',
      },
      intro: {
        vi: 'Bạn gọi điện cho Elena tại công ty thuê xe du lịch để đặt một chiếc xe cho cuối tuần tới. Hãy hỏi kỹ mọi điều khoản trước khi chốt đơn!',
        en: 'You call Elena at City Car Rentals to book a car for next weekend. Confirm all terms before finalizing.',
      },
      vocab: [
        { en: 'lock in', ipa: '/lɑːk ɪn/', vi: 'chốt (giá/lịch)', example: 'I would like to lock in that weekend rate.', exampleVi: 'Tôi muốn chốt mức giá cuối tuần đó.' },
      ],
      patterns: [
        {
          en: 'Before I lock in the booking, could you confirm [the final total / cancellation policy]?',
          vi: 'Trước khi chốt đặt chỗ, bạn xác nhận giúp tôi [tổng tiền cuối / chính sách hủy] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'lock in /lɑːk ɪn/',
          ipa: '/lɑːk ɪn/',
          tip: { vi: 'Nối âm /k/ sang /ɪ/: lók-kìn.', en: 'Link /k/ to /ɪ/: lok-in.' },
          example: 'lock in · fine print · security deposit',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'City Car Rentals, this is Elena. How can I help you?' },
        { speaker: 'B', text: 'Hi Elena, I would like to book a compact car for next Saturday and Sunday.' },
        { speaker: 'A', text: 'We have availability! Our weekend rate is $45 per day.' },
        { speaker: 'B', text: 'Before I lock it in, could you confirm the final total and mileage limit?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Elena và tự chấm điểm.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'Before I lock in the booking, could you confirm the final total, security deposit, and cancellation policy?',
      voicePromptVi: 'Trước khi chốt đặt xe, bạn xác nhận giúp tôi tổng tiền cuối, tiền cọc đảm bảo và chính sách hủy nhé?',
      nextDayTeaser: { vi: 'Tuần 122: Câu bị động (Passive Voice) trong giao tiếp hằng ngày!', en: 'Week 122: Passive Voice in Everyday Contexts!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện cho Elena đặt thuê xe cuối tuần và kiểm tra kỹ điều khoản.', en: 'Calling Elena at City Car Rentals to book a car and verify terms.' },
        partnerName: 'Elena (Rental Agent)',
        learnerRole: 'Traveler booking a rental car',
        lines: [
          { speaker: 'partner', en: 'City Car Rentals, this is Elena. How can I assist you today?', vi: 'Thuê xe City Car Rentals, tôi là Elena. Hôm nay tôi có thể giúp gì cho bạn?' },
          { speaker: 'learner', en: 'Hi Elena, do you have any availability for a compact car next weekend?', vi: 'Chào Elena, cuối tuần tới bên bạn còn xe cỡ nhỏ nào trống không?', hint: { vi: 'Dùng "availability".', en: 'Ask about "availability".' } },
          { speaker: 'partner', en: 'Yes, we do! Our base rate is $45 a day. Would you like me to reserve it?', vi: 'Có bạn nhé! Giá cơ bản là 45 đô một ngày. Bạn muốn tôi giữ chỗ không?' },
          { speaker: 'learner', en: 'Before I lock it in, could you confirm the final total including sales tax and any extra fees?', vi: 'Trước khi chốt, bạn xác nhận giúp tôi tổng tiền cuối gồm thuế bán hàng và phụ phí nhé?', hint: { vi: 'Hỏi "final total" và "sales tax".', en: 'Confirm final total and sales tax.' } },
          { speaker: 'partner', en: 'With tax and basic insurance included, the final total is $105, plus a $200 refundable security deposit.', vi: 'Gồm thuế và bảo hiểm cơ bản thì tổng là 105 đô, cộng thêm 200 đô cọc đảm bảo sẽ hoàn lại.' },
          { speaker: 'learner', en: 'Great. Is there a mileage limit, and what is your cancellation policy if I need to reschedule?', vi: 'Tuyệt. Có giới hạn số dặm không, và chính sách hủy thế nào nếu tôi cần dời lịch?', hint: { vi: 'Hỏi "mileage limit", "cancellation policy" và "reschedule".', en: 'Ask about mileage limit, cancellation, and rescheduling.' } },
          { speaker: 'partner', en: 'You get unlimited mileage, and you can cancel or reschedule free up to 24 hours in advance.', vi: 'Bạn được chạy không giới hạn số dặm, và có thể hủy hoặc dời lịch miễn phí trước 24 giờ.' },
          { speaker: 'learner', en: 'Perfect! Let us lock in the booking. Please email me the terms and confirmation.', vi: 'Hoàn hảo! Chốt đặt xe nhé. Vui lòng gửi email điều khoản và xác nhận cho tôi.', hint: { vi: 'Chốt lịch ("lock in") và xin email xác nhận.', en: 'Lock in the booking and ask for confirmation.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w121-c1', label: { vi: 'Dùng chuẩn từ vựng đặt dịch vụ & điều khoản', en: 'Accurate booking & terms vocabulary' }, description: { vi: 'Dùng đúng availability, final total, security deposit, mileage limit, cancellation policy.', en: 'Used availability, final total, security deposit, mileage limit, and cancellation policy.' }, maxPoints: 5 },
        { id: 'w121-c2', label: { vi: 'Kiểm tra đủ thông tin trước khi chốt', en: 'Thorough verification before booking' }, description: { vi: 'Hỏi rõ thuế, phụ phí, tiền cọc và hạn hủy trước khi đồng ý.', en: 'Verified taxes, deposits, and deadlines before confirming.' }, maxPoints: 5 },
        { id: 'w121-c3', label: { vi: 'Phát âm rõ ràng các từ khóa', en: 'Clear pronunciation' }, description: { vi: 'Đọc chuẩn availability, mileage, reschedule, cancellation.', en: 'Clear stress and sounds on availability, mileage, reschedule.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_117_TO_121: LessonDay[] = [
  ...WEEK_117,
  ...WEEK_118,
  ...WEEK_119,
  ...WEEK_120,
  ...WEEK_121,
];
