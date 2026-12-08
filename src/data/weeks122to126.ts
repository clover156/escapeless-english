import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_122 = buildWeekLessons({
  weekNumber: 122,
  level: 'Level A2→B1',
  weekTitleVi: 'Câu bị động trong giao tiếp hằng ngày',
  weekTitleEn: 'Passive Voice in Everyday Contexts',
  days: [
    {
      dayNumber: 1,
      slug: 'passive-voice-present-past',
      title: { vi: 'Câu bị động Hiện tại & Quá khứ (is done / was fixed)', en: 'Everyday Passive: Present & Past' },
      subtitle: { vi: 'is included, was delivered, was built, is made of', en: 'Focus on the action or result, not who did it' },
      goal: {
        vi: 'Dùng thành thạo câu bị động thì hiện tại đơn và quá khứ đơn khi nói về sản phẩm, đơn hàng và thông báo.',
        en: 'Use present and past simple passive naturally for deliveries, products, and notices.',
      },
      intro: {
        vi: 'Trong giao tiếp hằng ngày, ta dùng câu bị động (be + V3/ed) khi không biết hoặc không cần nhắc ai làm: "My package was delivered" hay "Breakfast is included".',
        en: 'In daily life, passive voice (be + past participle) highlights what happened or what is included rather than who did it.',
      },
      vocab: [
        { en: 'be included', ipa: '/biː ɪnˈkluː.dɪd/', vi: 'được bao gồm sẵn', example: 'Tip is not included in the bill.', exampleVi: 'Tiền boa chưa được bao gồm trong hóa đơn.' },
        { en: 'be delivered', ipa: '/biː dɪˈlɪv.ɚd/', vi: 'được giao đến', example: 'The package was delivered this morning.', exampleVi: 'Gói hàng đã được giao đến sáng nay.' },
        { en: 'be repaired', ipa: '/biː rɪˈperd/', vi: 'được sửa chữa', example: 'The elevator was repaired yesterday.', exampleVi: 'Thang máy đã được sửa hôm qua.' },
        { en: 'be made of', ipa: '/biː meɪd ʌv/', vi: 'được làm bằng (chất liệu)', example: 'This bag is made of recycled nylon.', exampleVi: 'Chiếc túi này được làm từ nylon tái chế.' },
        { en: 'be scheduled', ipa: '/biː ˈskedʒ.uːld/', vi: 'được lên lịch', example: 'The meeting was scheduled for 3 p.m.', exampleVi: 'Cuộc họp được lên lịch vào lúc 3 giờ chiều.' },
      ],
      patterns: [
        {
          en: '[The package] was [delivered] to the front desk [an hour ago].',
          vi: '[Gói hàng] đã được [giao] tới quầy lễ tân [một giờ trước].',
          note: { vi: 'Quá khứ bị động: was / were + V3/ed.', en: 'Past passive: was / were + past participle.' },
        },
        {
          en: '[Breakfast / Wi-Fi] is [included] in the room rate.',
          vi: '[Bữa sáng / Wi-Fi] được [bao gồm] trong giá phòng.',
          note: { vi: 'Hiện tại bị động: am / is / are + V3/ed.', en: 'Present passive: am / is / are + past participle.' },
        },
      ],
      pronunciation: [
        {
          sound: 'delivered /dɪˈlɪv.ɚd/',
          ipa: '/dɪˈlɪv.ɚd/',
          tip: { vi: 'Đuôi -ed đọc là /d/ nhẹ, không thêm âm tiết: đì-LÍ-vờrd.', en: 'End with a light /d/, not an extra syllable: dih-LIV-erd.' },
          example: 'delivered · repaired · scheduled',
        },
      ],
      audioLines: [
        'At most hotels, Wi-Fi is included in the nightly rate, though parking is charged separately.',
        'My new desk was delivered yesterday, and it is made of solid oak.',
        'Unfortunately, one leg was scratched during shipping, so a replacement was ordered.',
        'The repair team was called right away, and the issue was resolved quickly.',
        'Passive sentences sound very natural when the result matters more than the person.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và để ý cấu trúc be + V3/ed.', en: 'Listen to the 5 lines and spot be + past participle.' },
        { vi: 'Thu âm 2 câu bị động về đơn hàng hoặc đồ vật của bạn.', en: 'Record 2 passive sentences about a delivery or item.' },
      ],
      voicePromptEn: 'My package was delivered this morning, and the gift box is made of recycled paper.',
      voicePromptVi: 'Gói hàng của tôi đã được giao sáng nay, và hộp quà được làm từ giấy tái chế.',
      nextDayTeaser: { vi: 'Ngày 2: Bị động Hiện tại hoàn thành & Tương lai (has been fixed / will be sent)!', en: 'Day 2: Present perfect & future passive!' },
    },
    {
      dayNumber: 2,
      slug: 'passive-status-updates',
      title: { vi: 'Thông báo trạng thái: Has been / Will be + V3', en: 'Status Updates: Has Been & Will Be' },
      subtitle: { vi: 'has been updated, has been approved, will be shipped, will be notified', en: 'Understand service, shipping, and office updates' },
      goal: {
        vi: 'Nghe hiểu các thông báo cập nhật tiến độ xử lý hồ sơ, giao hàng và bảo trì.',
        en: 'Understand status updates using "has been" and "will be" passive forms.',
      },
      intro: {
        vi: 'Email và tổng đài rất hay dùng "has been approved" (đã được duyệt) hoặc "will be shipped" (sẽ được gửi đi). Nghe quen dạng này giúp bạn nắm tiến độ tức thì.',
        en: 'Support emails and updates rely heavily on "has been + V3" (completed) and "will be + V3" (upcoming).',
      },
      vocab: [
        { en: 'has been approved', ipa: '/hæz bɪn əˈpruːvd/', vi: 'đã được phê duyệt', example: 'Your refund request has been approved.', exampleVi: 'Yêu cầu hoàn tiền của bạn đã được phê duyệt.' },
        { en: 'will be shipped', ipa: '/wɪl biː ʃɪpt/', vi: 'sẽ được gửi đi / vận chuyển', example: 'Your order will be shipped tomorrow morning.', exampleVi: 'Đơn hàng của bạn sẽ được gửi đi sáng mai.' },
        { en: 'be notified', ipa: '/biː ˈnoʊ.t̬ə.faɪd/', vi: 'được thông báo', example: 'You will be notified by email once it is ready.', exampleVi: 'Bạn sẽ được thông báo qua email ngay khi xong.' },
        { en: 'be postponed', ipa: '/biː poʊstˈpoʊnd/', vi: 'bị hoãn lại', example: 'The building inspection has been postponed.', exampleVi: 'Buổi kiểm tra tòa nhà đã bị hoãn lại.' },
      ],
      patterns: [
        {
          en: 'Your [application / order] has been [approved], and [the card] will be [mailed] within [five days].',
          vi: '[Hồ sơ / Đơn hàng] của bạn đã được [duyệt], và [thẻ] sẽ được [gửi] trong vòng [5 ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'approved /əˈpruːvd/',
          ipa: '/əˈpruːvd/',
          tip: { vi: 'Nhấn âm 2 PROOVD: ờ-PRÚVD.', en: 'Stress PROOVD: uh-PROOVD.' },
          example: 'approved · shipped · notified',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, I am calling to check the status of my apartment repair request.' },
        { speaker: 'B', text: 'Let me pull up your ticket. Good news—your request has been approved.' },
        { speaker: 'A', text: 'Awesome! When will the technician arrive?' },
        { speaker: 'B', text: 'The visit has been scheduled for Thursday morning, and you will be notified by text an hour before.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 quiz questions.' },
      ],
      voicePromptEn: 'Your warranty claim has been approved, and the replacement will be shipped tomorrow.',
      voicePromptVi: 'Yêu cầu bảo hành của bạn đã được duyệt, và sản phẩm thay thế sẽ được gửi đi vào ngày mai.',
      nextDayTeaser: { vi: 'Ngày 3: Bị động đang diễn ra ("is being repaired") & Biển báo công cộng!', en: 'Day 3: Continuous passive & public signs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi cập nhật tiến độ và chọn đáp án đúng.', en: 'Listen to the status update and choose the correct answer.' },
        items: [
          {
            id: 'w122d2-q1',
            question: { vi: 'Tình trạng yêu cầu sửa chữa hiện tại ra sao?', en: 'What is the status of the repair request?' },
            options: ['It was canceled', 'It has been approved', 'It is still pending'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên báo: "your request has been approved."', en: 'The request has been approved.' },
          },
          {
            id: 'w122d2-q2',
            question: { vi: 'Lịch thợ đến sửa được xếp vào khi nào?', en: 'When has the technician visit been scheduled?' },
            options: ['Wednesday afternoon', 'Thursday morning', 'Friday evening'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "The visit has been scheduled for Thursday morning".', en: 'Thursday morning.' },
          },
          {
            id: 'w122d2-q3',
            question: { vi: 'Khách hàng sẽ được báo trước bằng cách nào?', en: 'How will the customer be notified?' },
            options: ['By text an hour before', 'By phone call the night before', 'By email two days before'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "you will be notified by text an hour before."', en: 'By text an hour before.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'passive-in-progress-notices',
      title: { vi: 'Đang được xử lý: Is Being Fixed & Biển báo', en: 'In Progress: "Is Being Fixed" & Notices' },
      subtitle: { vi: 'is being repaired, is being updated, are required, is prohibited', en: 'Describe ongoing work and read public signs' },
      goal: {
        vi: 'Diễn tả việc đang được thực hiện ("is being + V3") và hiểu các biển báo dùng câu bị động.',
        en: 'Use continuous passive for ongoing work and understand public notice signs.',
      },
      intro: {
        vi: 'Khi thấy đường đang sửa hoặc hệ thống đang bảo trì, người bản xứ nói "The road is being repaired" hoặc "Our website is being updated."',
        en: 'For work happening right now, English uses "is/are being + past participle" (e.g., "is being repaired").',
      },
      vocab: [
        { en: 'is being repaired', ipa: '/ɪz ˈbiː.ɪŋ rɪˈperd/', vi: 'đang được sửa chữa', example: 'The main bridge is being repaired this week.', exampleVi: 'Cây cầu chính đang được sửa chữa trong tuần này.' },
        { en: 'is being updated', ipa: '/ɪz ˈbiː.ɪŋ ʌpˈdeɪ.tɪd/', vi: 'đang được cập nhật', example: 'Our payment system is being updated right now.', exampleVi: 'Hệ thống thanh toán của chúng tôi đang được cập nhật ngay lúc này.' },
        { en: 'be required', ipa: '/biː rɪˈkwaɪrd/', vi: 'được yêu cầu / bắt buộc', example: 'Helmets are required in this construction zone.', exampleVi: 'Bắt buộc đội mũ bảo hiểm trong khu vực công trường này.' },
        { en: 'be prohibited', ipa: '/biː proʊˈhɪb.ɪ.tɪd/', vi: 'bị nghiêm cấm', example: 'Flash photography is prohibited inside the museum.', exampleVi: 'Nghiêm cấm chụp ảnh có đèn flash trong bảo tàng.' },
      ],
      patterns: [
        {
          en: 'Sorry for the delay—[the elevator] is currently being [repaired].',
          vi: 'Xin lỗi vì sự bất tiện—[thang máy] hiện đang được [sửa chữa].',
        },
      ],
      pronunciation: [
        {
          sound: 'prohibited /proʊˈhɪb.ɪ.tɪd/',
          ipa: '/proʊˈhɪb.ɪ.tɪd/',
          tip: { vi: 'Nhấn âm 2 HIB: prôu-HÍ-bị-tịd.', en: 'Stress HIB: proh-HIB-ih-tid.' },
          example: 'prohibited · required · updated',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, why is the lobby entrance closed today?' },
        { speaker: 'B', text: 'The front doors are being replaced this morning, so please use the side entrance.' },
        { speaker: 'A', text: 'Got it. And is the café on the second floor open?' },
        { speaker: 'B', text: 'Yes, it is open, though only card payments are accepted today while the register is being updated.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'The front doors are being replaced today, and only card payments are accepted.',
      voicePromptVi: 'Cửa chính hôm nay đang được thay thế, và hiện chỉ chấp nhận thanh toán bằng thẻ.',
      nextDayTeaser: { vi: 'Ngày 4: Cấu trúc nhờ vả/thuê dịch vụ "have/get something done"!', en: 'Day 4: "Have / get something done" for services!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thông báo tại sảnh tòa nhà và chọn đáp án đúng.', en: 'Listen to the lobby conversation and choose the correct answer.' },
        items: [
          {
            id: 'w122d3-q1',
            question: { vi: 'Tại sao lối vào sảnh chính bị đóng?', en: 'Why is the lobby entrance closed?' },
            options: ['The floor is being painted', 'The front doors are being replaced', 'There is a fire drill'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "The front doors are being replaced this morning".', en: 'The front doors are being replaced.' },
          },
          {
            id: 'w122d3-q2',
            question: { vi: 'Khách được hướng dẫn đi lối nào?', en: 'Which entrance should the visitor use?' },
            options: ['The back alley', 'The side entrance', 'The garage'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên hướng dẫn: "please use the side entrance."', en: 'The side entrance.' },
          },
          {
            id: 'w122d3-q3',
            question: { vi: 'Quán cà phê tầng 2 hiện chấp nhận hình thức thanh toán nào?', en: 'What payment is accepted at the café today?' },
            options: ['Cash only', 'Card payments only', 'Mobile points only'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên báo: "only card payments are accepted today".', en: 'Only card payments are accepted.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'have-get-something-done',
      title: { vi: 'Nhờ người khác làm hộ: Have / Get Something Done', en: 'Causative Passive: Have / Get Something Done' },
      subtitle: { vi: 'get my car serviced, have my suit tailored, get my hair cut', en: 'Talk about hiring professionals for everyday tasks' },
      goal: {
        vi: 'Dùng cấu trúc "have/get + vật + V3/ed" khi nói về việc mang đồ đi sửa, cắt tóc, hay bảo dưỡng.',
        en: 'Use "have/get + object + past participle" for everyday services.',
      },
      intro: {
        vi: 'Nếu bạn nói "I cut my hair" nghĩa là bạn tự cầm kéo cắt! Để nói mình ra tiệm nhờ thợ cắt, hãy dùng "I got my haircut" hoặc "I had my hair cut."',
        en: 'Saying "I fixed my brakes" means you did it yourself. To say a mechanic did it, use "I had/got my brakes fixed."',
      },
      vocab: [
        { en: 'get something serviced', ipa: '/ɡet ˈsʌm.θɪŋ ˈsɜːr.vɪst/', vi: 'mang đi bảo dưỡng', example: 'I need to get my car serviced before the road trip.', exampleVi: 'Tôi cần mang xe đi bảo dưỡng trước chuyến đi xa.' },
        { en: 'have something tailored', ipa: '/hæv ˈsʌm.θɪŋ ˈteɪ.lɚd/', vi: 'mang đi sửa/bóp đồ cho vừa', example: 'She had her dress tailored for the wedding.', exampleVi: 'Cô ấy đã mang váy đi sửa lại cho vừa vặn để dự đám cưới.' },
        { en: 'get something cleaned', ipa: '/ɡet ˈsʌm.θɪŋ kliːnd/', vi: 'mang đi giặt/vệ sinh', example: 'I got my winter coat dry-cleaned.', exampleVi: 'Tôi đã mang áo khoác mùa đông đi giặt khô.' },
        { en: 'have something installed', ipa: '/hæv ˈsʌm.θɪŋ ɪnˈstɔːld/', vi: 'nhờ lắp đặt cái gì', example: 'We had a new water filter installed.', exampleVi: 'Chúng tôi đã nhờ lắp một máy lọc nước mới.' },
      ],
      patterns: [
        {
          en: 'I need to [get / have] my [laptop / car] [checked / repaired] this week.',
          vi: 'Tuần này tôi cần mang [laptop / xe] đi [kiểm tra / sửa].',
        },
      ],
      pronunciation: [
        {
          sound: 'tailored /ˈteɪ.lɚd/',
          ipa: '/ˈteɪ.lɚd/',
          tip: { vi: 'Nhấn âm đầu TAY: TÊI-lờrd.', en: 'Stress TAY: TAY-lerd.' },
          example: 'tailored · serviced · installed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You look sharp! Is that a new suit?' },
        { speaker: 'B', text: 'Thanks! Actually, it is an old suit, but I finally had it tailored.' },
        { speaker: 'A', text: 'It fits great. Are you free for lunch on Friday?' },
        { speaker: 'B', text: 'I might be late—I have to get my car serviced and my tires rotated in the morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'I had my suit tailored last week, and tomorrow I need to get my car serviced.',
      voicePromptVi: 'Tuần trước tôi đã mang bộ vest đi sửa lại, và ngày mai tôi cần mang xe đi bảo dưỡng.',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một ngày bận rộn dùng câu bị động tự nhiên!', en: 'Day 5: Tell a story using everyday passive voice!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w122d4-q1',
            question: { vi: 'Bộ vest của người B có phải mới mua không?', en: 'Is Speaker B’s suit brand new?' },
            options: ['Yes, bought yesterday', 'No, it is an old suit they had tailored', 'It was borrowed'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "it is an old suit, but I finally had it tailored."', en: 'It is an old suit that they had tailored.' },
          },
          {
            id: 'w122d4-q2',
            question: { vi: 'Sáng thứ Sáu người B phải đi làm gì?', en: 'What does Speaker B have to do Friday morning?' },
            options: ['Buy a new car', 'Get their car serviced and tires rotated', 'Visit a tailor'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "get my car serviced and my tires rotated".', en: 'Get their car serviced and tires rotated.' },
          },
          {
            id: 'w122d4-q3',
            question: { vi: 'Cụm "had it tailored" nghĩa là gì?', en: 'What does "had it tailored" mean?' },
            options: ['Sewed it themselves', 'Paid a professional to adjust the fit', 'Returned it to the store'],
            correctIndex: 1,
            explanation: { vi: 'Nghĩa là mang ra tiệm nhờ thợ may sửa lại cho vừa.', en: 'A professional adjusted the fit.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'passive-voice-story',
      title: { vi: 'Tổng hợp: Dùng Câu bị động trong Câu chuyện', en: 'Putting It Together: Passive in Action' },
      subtitle: { vi: 'Kết hợp was/were, has been, is being và get something done', en: 'Mix passive tenses smoothly in one talk' },
      goal: {
        vi: 'Kể mạch lạc một tình huống chuyển nhà hoặc sửa chữa có dùng đa dạng thì bị động.',
        en: 'Tell a smooth 60-second update mixing past, present perfect, and causative passive.',
      },
      intro: {
        vi: 'Hôm nay bạn kết hợp cả 4 dạng bị động đã học vào một đoạn kể chuyện thực tế.',
        en: 'Combine all four passive patterns from this week into one natural 60-second update.',
      },
      vocab: [
        { en: 'wrapped up', ipa: '/ræpt ʌp/', vi: 'hoàn tất, gói gọn', example: 'Everything was wrapped up by 5 p.m.', exampleVi: 'Mọi thứ đã được hoàn tất trước 5 giờ chiều.' },
      ],
      patterns: [
        {
          en: 'Yesterday [X was delivered], [Y is being installed] today, and [Z will be finished] tomorrow.',
          vi: 'Hôm qua [X đã được giao], hôm nay [Y đang được lắp], và ngày mai [Z sẽ được hoàn thành].',
        },
      ],
      pronunciation: [
        {
          sound: 'wrapped up /ræpt ʌp/',
          ipa: '/ræpt ʌp/',
          tip: { vi: 'Âm "w" câm trong wrapped; nối /t/ sang "up": ráp-tắp.', en: 'Silent "w"; link /t/ into "up": rapt-up.' },
          example: 'wrapped up · delivered · installed',
        },
      ],
      audioLines: [
        'Moving into my new office has been busy, but things are finally getting wrapped up.',
        'Last Monday, the new desks were delivered and the internet router was installed.',
        'Right now, the conference room is being painted, so our meetings are being held online.',
        'My badge application has been approved, and I will be notified when it is ready.',
        'This weekend, I just need to get my car washed and my winter coat cleaned.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 2 lần và tự thu âm 5 câu về công việc/nhà cửa tuần này.', en: 'Listen twice and record 5 passive sentences about your week.' },
      ],
      voicePromptEn: 'The desks were delivered on Monday, the office is being painted today, and my badge has been approved.',
      voicePromptVi: 'Bàn làm việc đã được giao hôm thứ Hai, văn phòng hôm nay đang được sơn, và thẻ ra vào của tôi đã được duyệt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chuyển câu sang Bị động trong 4–5 giây!', en: 'Day 6: Speed Drill on everyday passive!' },
    },
    {
      dayNumber: 6,
      slug: 'week122-speed-drill',
      title: { vi: 'Phản xạ nhanh: Câu bị động hằng ngày', en: 'Speed Drill: Everyday Passive' },
      subtitle: { vi: 'Phản xạ tự nhiên với is/was/has been/is being + V3', en: 'Switch smoothly into passive voice in 4–5 seconds' },
      goal: {
        vi: 'Trả lời tức thì các câu hỏi về đơn hàng, sửa chữa và dịch vụ bằng câu bị động chuẩn.',
        en: 'Respond instantly using accurate passive forms.',
      },
      intro: {
        vi: 'Bật đồng hồ đếm ngược và trả lời bằng cấu trúc bị động tự nhiên!',
        en: 'Beat the timer with natural passive responses!',
      },
      vocab: [
        { en: 'be notified', ipa: '/biː ˈnoʊ.t̬ə.faɪd/', vi: 'được thông báo', example: 'You will be notified by email.', exampleVi: 'Bạn sẽ được thông báo qua email.' },
      ],
      patterns: [
        {
          en: 'It [was delivered / has been approved / is being repaired].',
          vi: 'Nó [đã được giao / đã được duyệt / đang được sửa].',
        },
      ],
      pronunciation: [
        {
          sound: 'repaired /rɪˈperd/',
          ipa: '/rɪˈperd/',
          tip: { vi: 'Nhấn âm 2 PAIRD: rì-PEƠRD.', en: 'Stress PAIRD: rih-PAIRD.' },
          example: 'repaired · delivered · approved',
        },
      ],
      audioLines: [
        'Where is your laptop? It is being repaired right now!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'My request has been approved, and the replacement will be shipped tomorrow.',
      voicePromptVi: 'Yêu cầu của tôi đã được duyệt, và món hàng thay thế sẽ được gửi đi vào ngày mai.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai cập nhật tiến độ sửa chữa & nhận hàng!', en: 'Day 7: Role-play checking delivery & repair updates!' },
      speedDrill: [
        {
          id: 'w122-sd1',
          questionEn: 'Is breakfast included in the hotel price?',
          questionVi: 'Bữa sáng có được bao gồm trong giá phòng không?',
          responseSeconds: 4,
          modelAnswerEn: 'Yes, breakfast and Wi-Fi are both included in the room rate.',
          hintVi: 'Dùng "are included".',
        },
        {
          id: 'w122-sd2',
          questionEn: 'When did your online order arrive?',
          questionVi: 'Đơn hàng online của bạn đến lúc nào?',
          responseSeconds: 4,
          modelAnswerEn: 'It was delivered to my apartment building this morning.',
          hintVi: 'Dùng "was delivered".',
        },
        {
          id: 'w122-sd3',
          questionEn: 'Why is the swimming pool closed right now?',
          questionVi: 'Tại sao hồ bơi hiện tại đang đóng cửa?',
          responseSeconds: 4,
          modelAnswerEn: 'It is being cleaned and inspected today.',
          hintVi: 'Dùng "is being + V3".',
        },
        {
          id: 'w122-sd4',
          questionEn: 'Did the manager approve your refund request?',
          questionVi: 'Quản lý đã duyệt yêu cầu hoàn tiền của bạn chưa?',
          responseSeconds: 4,
          modelAnswerEn: 'Yes, my refund request has been approved.',
          hintVi: 'Dùng "has been approved".',
        },
        {
          id: 'w122-sd5',
          questionEn: 'Did you fix your bike yourself?',
          questionVi: 'Bạn tự sửa xe đạp của mình à?',
          responseSeconds: 4,
          modelAnswerEn: 'No, I had it repaired at the bike shop down the street.',
          hintVi: 'Dùng "had/got it repaired".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week122-roleplay',
      title: { vi: 'Nhập vai: Cập nhật Tiến độ Đơn hàng & Bảo trì', en: 'Role-Play: Service & Delivery Updates' },
      subtitle: { vi: 'Hội thoại 8 lượt với quản lý tòa nhà Jordan', en: '8-turn update chat with building manager Jordan' },
      goal: {
        vi: 'Sử dụng linh hoạt các thì bị động và cấu trúc "get something done" trong hội thoại thực tế.',
        en: 'Use present, past, continuous, and causative passive naturally in conversation.',
      },
      intro: {
        vi: 'Bạn gặp quản lý tòa nhà Jordan ở sảnh để hỏi về gói hàng vừa giao, thang máy đang sửa và lịch lắp đặt khóa thông minh.',
        en: 'You chat with building manager Jordan about a delivered package, an elevator repair, and a smart-lock installation.',
      },
      vocab: [
        { en: 'locked in', ipa: '/lɑːkt ɪn/', vi: 'được chốt lịch chắc chắn', example: 'The appointment is locked in for Friday.', exampleVi: 'Lịch hẹn đã được chốt cho thứ Sáu.' },
      ],
      patterns: [
        {
          en: 'Has [the package] been [delivered] yet, and when will [the lock] be [installed]?',
          vi: '[Gói hàng] đã được [giao] chưa, và khi nào [ổ khóa] sẽ được [lắp đặt]?',
        },
      ],
      pronunciation: [
        {
          sound: 'installed /ɪnˈstɔːld/',
          ipa: '/ɪnˈstɔːld/',
          tip: { vi: 'Nhấn âm 2 STAWLD: in-STÓLD.', en: 'Stress STAWLD: in-STAWLD.' },
          example: 'installed · delivered · approved',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Morning! Just checking—was my package delivered to the front desk?' },
        { speaker: 'B', text: 'Yes, it was signed for an hour ago and stored in the mailroom.' },
        { speaker: 'A', text: 'Thanks! Also, is the main elevator still being repaired?' },
        { speaker: 'B', text: 'It has been fixed! It was tested this morning and is running smoothly now.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Jordan và tự chấm điểm.', en: 'Complete the 8-turn role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'Was my package delivered to the front desk, and is the elevator still being repaired?',
      voicePromptVi: 'Gói hàng của tôi đã được giao tới quầy lễ tân chưa, và thang máy vẫn đang được sửa à?',
      nextDayTeaser: { vi: 'Tuần 123: Tường thuật lại lời người khác (Reported Speech)!', en: 'Week 123: Reported Speech (He said / She asked me to...)!' },
      rolePlay: {
        scenario: { vi: 'Hỏi quản lý tòa nhà Jordan về bưu kiện, thang máy và lịch bảo trì căn hộ.', en: 'Checking package delivery and building maintenance updates with Jordan.' },
        partnerName: 'Jordan (Building Manager)',
        learnerRole: 'Resident checking deliveries and repairs',
        lines: [
          { speaker: 'partner', en: 'Good morning! How can I help you today?', vi: 'Chào buổi sáng! Hôm nay tôi có thể giúp gì cho bạn?' },
          { speaker: 'learner', en: 'Hi Jordan! I wanted to check if my package was delivered this morning.', vi: 'Chào Jordan! Tôi muốn kiểm tra xem gói hàng của tôi đã được giao sáng nay chưa.', hint: { vi: 'Dùng "was delivered".', en: 'Use "was delivered".' } },
          { speaker: 'partner', en: 'Yes, it was delivered at nine a.m. and placed in Locker 4. Anything else?', vi: 'Rồi bạn nhé, nó được giao lúc 9 giờ sáng và đặt ở tủ số 4. Còn gì nữa không?' },
          { speaker: 'learner', en: 'Great! Also, is the main elevator still being repaired today?', vi: 'Tuyệt! À, hôm nay thang máy chính vẫn đang được sửa à?', hint: { vi: 'Dùng "is ... being repaired".', en: 'Use "is ... being repaired".' } },
          { speaker: 'partner', en: 'Actually, it has already been fixed and inspected, so it is back in service.', vi: 'Thực ra nó đã được sửa và kiểm tra xong rồi, nên hoạt động lại bình thường.' },
          { speaker: 'learner', en: 'Awesome. And has my request for a new smart lock been approved yet?', vi: 'Tuyệt quá. Thế yêu cầu lắp khóa thông minh mới của tôi đã được duyệt chưa?', hint: { vi: 'Dùng "has ... been approved".', en: 'Use "has ... been approved".' } },
          { speaker: 'partner', en: 'Yes! It will be installed this Thursday afternoon, and you will be notified by text.', vi: 'Rồi! Nó sẽ được lắp vào chiều thứ Năm tuần này, và bạn sẽ được nhắn tin báo trước.' },
          { speaker: 'learner', en: 'Thanks, Jordan! I also need to get my AC filter cleaned soon—can I submit a request online?', vi: 'Cảm ơn Jordan! Tôi cũng cần vệ sinh lưới lọc điều hòa sớm—tôi nộp yêu cầu online được chứ?', hint: { vi: 'Dùng "get my AC filter cleaned".', en: 'Use "get my ... cleaned".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w122-c1', label: { vi: 'Chia đúng 4 dạng câu bị động', en: 'Accurate passive verb forms' }, description: { vi: 'Dùng chuẩn was delivered, is being repaired, has been approved, get X cleaned.', en: 'Used past, continuous, present perfect, and causative passive accurately.' }, maxPoints: 5 },
        { id: 'w122-c2', label: { vi: 'Giao tiếp tự nhiên, đúng ngữ cảnh', en: 'Natural contextual flow' }, description: { vi: 'Đặt câu hỏi rõ ràng và phản hồi mượt mà với quản lý.', en: 'Asked clear questions and responded smoothly.' }, maxPoints: 5 },
        { id: 'w122-c3', label: { vi: 'Phát âm rõ đuôi -ed của phân từ 2', en: 'Clear past participle endings' }, description: { vi: 'Đọc rõ delivered, repaired, approved, installed, cleaned.', en: 'Clear -ed endings on delivered, repaired, approved, installed.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_123 = buildWeekLessons({
  weekNumber: 123,
  level: 'Level A2→B1',
  weekTitleVi: 'Tường thuật lại lời người khác: He said / She asked me to…',
  weekTitleEn: 'Reported Speech',
  days: [
    {
      dayNumber: 1,
      slug: 'reported-statements-core',
      title: { vi: 'Tường thuật lời kể: He said (that) / She told me…', en: 'Reported Statements: Said vs. Told' },
      subtitle: { vi: 'said (that), told me (that), backshift tenses, mentioned', en: 'Relay what someone said accurately' },
      goal: {
        vi: 'Phân biệt chuẩn "said" và "told me", đồng thời lùi thì tự nhiên khi kể lại lời người khác.',
        en: 'Distinguish "said" vs. "told" and apply tense backshifting naturally.',
      },
      intro: {
        vi: 'Khi kể lại lời đồng nghiệp, bác sĩ hay nhân viên hỗ trợ, bạn dùng Reported Speech. Nhớ quy tắc vàng: "said + (that)..." nhưng "told + NGƯỜI + (that)...".',
        en: 'When relaying messages from coworkers or support agents, remember: "said (that)..." vs. "told someone (that)...".',
      },
      vocab: [
        { en: 'mention', ipa: '/ˈmen.ʃən/', vi: 'nhắc đến, đề cập', example: 'She mentioned that the deadline moved to Friday.', exampleVi: 'Cô ấy có nhắc là hạn chót dời sang thứ Sáu.' },
        { en: 'explain', ipa: '/ɪkˈspleɪn/', vi: 'giải thích rằng', example: 'The clerk explained that refunds take three days.', exampleVi: 'Nhân viên giải thích rằng hoàn tiền mất 3 ngày.' },
        { en: 'promise', ipa: '/ˈprɑː.mɪs/', vi: 'hứa rằng', example: 'He promised he would call back by noon.', exampleVi: 'Anh ấy hứa sẽ gọi lại trước trưa.' },
        { en: 'confirm', ipa: '/kənˈfɜːrm/', vi: 'xác nhận rằng', example: 'They confirmed that our booking was ready.', exampleVi: 'Họ xác nhận đặt chỗ của chúng tôi đã sẵn sàng.' },
      ],
      patterns: [
        {
          en: 'He said (that) [he was running late] and would [arrive at 10].',
          vi: 'Anh ấy nói rằng [anh ấy đang bị trễ] và sẽ [đến lúc 10 giờ].',
          note: { vi: 'Không dùng "He said me"! Phải là "He told me" hoặc "He said to me".', en: 'Never say "He said me"—use "He told me" or "He said (that)...".' },
        },
        {
          en: 'She told me (that) [the office had moved].',
          vi: 'Cô ấy bảo tôi rằng [văn phòng đã chuyển đi rồi].',
        },
      ],
      pronunciation: [
        {
          sound: 'said /sed/',
          ipa: '/sed/',
          tip: { vi: 'Đọc ngắn gọn là /sed/ (giống "red"), KHÔNG đọc là "sết" hay "sai-đ".', en: 'Pronounce /sed/ (rhymes with "bed"), not "sayd".' },
          example: 'said · told · mentioned',
        },
      ],
      audioLines: [
        'I just got off the phone with the delivery driver.',
        'He said that he was stuck in traffic near the bridge.',
        'He told me he would arrive about twenty minutes late.',
        'He also mentioned that he needed a signature at the door.',
        'Luckily, my neighbor confirmed she could sign for it if I stepped out.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách phát âm "said" (/sed/) và "told me".', en: 'Listen to the 5 lines, noting "said" (/sed/) and "told me".' },
        { vi: 'Thu âm 2 câu tường thuật lại tin nhắn của một người bạn.', en: 'Record 2 sentences reporting what a friend told you.' },
      ],
      voicePromptEn: 'He told me he was stuck in traffic, and he promised he would arrive within twenty minutes.',
      voicePromptVi: 'Anh ấy bảo tôi là anh ấy đang bị kẹt xe, và hứa sẽ đến trong vòng 20 phút.',
      nextDayTeaser: { vi: 'Ngày 2: Tường thuật lời nhờ vả & mệnh lệnh ("asked me to / told me to")!', en: 'Day 2: Reporting requests & instructions!' },
    },
    {
      dayNumber: 2,
      slug: 'reported-requests-commands',
      title: { vi: 'Tường thuật lời nhờ vả: Asked me to / Told me to', en: 'Reported Requests & Instructions' },
      subtitle: { vi: 'asked me to, told me not to, reminded me to, advised me to', en: 'Relay instructions from doctors, bosses, and agents' },
      goal: {
        vi: 'Tường thuật chính xác lời yêu cầu, nhắc nhở hoặc khuyên nhủ bằng cấu trúc "Động từ + người + (not) to V".',
        en: 'Report requests, reminders, and advice using "verb + person + (not) to + verb".',
      },
      intro: {
        vi: 'Cấu trúc "She asked me to..." hoặc "The doctor told me not to..." cực kỳ phổ biến và dễ dùng vì động từ sau "to" luôn giữ nguyên mẫu!',
        en: 'Reporting requests is easy: "asked/told/reminded + person + (not) to + base verb".',
      },
      vocab: [
        { en: 'remind', ipa: '/rɪˈmaɪnd/', vi: 'nhắc nhở ai làm gì', example: 'She reminded me to bring my photo ID.', exampleVi: 'Cô ấy nhắc tôi nhớ mang theo giấy tờ tùy thân.' },
        { en: 'advise', ipa: '/ədˈvaɪz/', vi: 'khuyên ai làm gì', example: 'The doctor advised me to rest for two days.', exampleVi: 'Bác sĩ khuyên tôi nên nghỉ ngơi hai ngày.' },
        { en: 'warn', ipa: '/wɔːrn/', vi: 'cảnh báo ai không làm gì', example: 'He warned us not to click unknown links.', exampleVi: 'Anh ấy cảnh báo chúng tôi không bấm vào đường link lạ.' },
        { en: 'ask someone to', ipa: '/æsk ˈsʌm.wʌn tuː/', vi: 'nhờ / yêu cầu ai làm gì', example: 'The manager asked me to send the report early.', exampleVi: 'Quản lý nhờ tôi gửi báo cáo sớm.' },
      ],
      patterns: [
        {
          en: '[The doctor] [told / advised] me to [take this medicine] and not to [lift heavy things].',
          vi: '[Bác sĩ] [bảo / khuyên] tôi [uống thuốc này] và đừng [nhấc đồ nặng].',
        },
      ],
      pronunciation: [
        {
          sound: 'advise /ədˈvaɪz/',
          ipa: '/ədˈvaɪz/',
          tip: { vi: 'Động từ advise kết thúc bằng /z/ rung cổ họng (khác với danh từ advice /s/).', en: 'Verb "advise" ends with voiced /z/ (noun "advice" ends with /s/).' },
          example: 'advise · remind · warned',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did your check-up go this morning?' },
        { speaker: 'B', text: 'It went well! The doctor told me my ankle is just mildly sprained.' },
        { speaker: 'A', text: 'That is a relief. Did she give you any specific instructions?' },
        { speaker: 'B', text: 'Yes, she advised me to ice it twice a day and asked me not to run for two weeks.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'The doctor advised me to rest my ankle and told me not to run for two weeks.',
      voicePromptVi: 'Bác sĩ khuyên tôi cho cổ chân nghỉ ngơi và dặn không chạy bộ trong hai tuần.',
      nextDayTeaser: { vi: 'Ngày 3: Tường thuật câu hỏi ("She asked me if / what...")!', en: 'Day 3: Reporting questions smoothly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại về buổi khám bệnh và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w123d2-q1',
            question: { vi: 'Bác sĩ nói cổ chân của người B bị làm sao?', en: 'What did the doctor say about Speaker B’s ankle?' },
            options: ['It is broken', 'It is mildly sprained', 'It needs surgery'],
            correctIndex: 1,
            explanation: { vi: 'Người B kể: "The doctor told me my ankle is just mildly sprained."', en: 'It is just mildly sprained.' },
          },
          {
            id: 'w123d2-q2',
            question: { vi: 'Bác sĩ khuyên người B làm gì mỗi ngày?', en: 'What did the doctor advise Speaker B to do?' },
            options: ['Ice it twice a day', 'Walk five miles a day', 'Take sleeping pills'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "she advised me to ice it twice a day".', en: 'To ice it twice a day.' },
          },
          {
            id: 'w123d2-q3',
            question: { vi: 'Bác sĩ dặn người B KHÔNG làm gì trong 2 tuần?', en: 'What did the doctor ask Speaker B not to do?' },
            options: ['Not to drive', 'Not to run', 'Not to work'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "asked me not to run for two weeks."', en: 'Not to run for two weeks.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reported-questions',
      title: { vi: 'Tường thuật Câu hỏi: Asked me if / where / when', en: 'Reported Questions' },
      subtitle: { vi: 'asked if / whether, asked where / what time, statement word order', en: 'Report questions without inversion errors' },
      goal: {
        vi: 'Tường thuật lại câu hỏi Yes/No (dùng if/whether) và câu hỏi Wh- theo đúng trật tự câu trần thuật.',
        en: 'Report yes/no and wh- questions using natural statement word order.',
      },
      intro: {
        vi: 'Lỗi hay gặp nhất là giữ nguyên đảo ngữ khi tường thuật! Nhớ: "She asked where IS the station" là SAI; đúng phải là "She asked where the station WAS."',
        en: 'Key rule for reported questions: drop the question inversion! Say "She asked where the bank was," not "where was the bank."',
      },
      vocab: [
        { en: 'whether', ipa: '/ˈweð.ɚ/', vi: 'liệu rằng (có... hay không)', example: 'He asked whether I needed a ride.', exampleVi: 'Anh ấy hỏi liệu tôi có cần đi nhờ xe không.' },
        { en: 'inquire', ipa: '/ɪnˈkwaɪr/', vi: 'hỏi thăm, tìm hiểu thông tin', example: 'A client called to inquire about our rates.', exampleVi: 'Một khách hàng gọi điện hỏi thăm về mức giá của chúng ta.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'hỏi thăm lại / theo sát tiếp', example: 'She followed up to see if the issue was fixed.', exampleVi: 'Cô ấy hỏi lại xem sự cố đã được sửa chưa.' },
      ],
      patterns: [
        {
          en: 'She asked me [if / whether] I [had the receipt].',
          vi: 'Cô ấy hỏi tôi [liệu] tôi [có giữ hóa đơn không].',
        },
        {
          en: 'He asked me [what time] [the meeting started].',
          vi: 'Anh ấy hỏi tôi [mấy giờ] [cuộc họp bắt đầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'whether /ˈweð.ɚ/',
          ipa: '/ˈweð.ɚ/',
          tip: { vi: 'Đọc giống hệt "weather" (thời tiết): /ˈweð.ɚ/.', en: 'Pronounced the exact same as "weather": WETH-er.' },
          example: 'whether · inquire · follow up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did the recruiter call you after the interview?' },
        { speaker: 'B', text: 'Yes, she did! She asked me whether I was available to start next month.' },
        { speaker: 'A', text: 'Nice! What else did she ask?' },
        { speaker: 'B', text: 'She asked what my expected salary was and told me they would decide by Friday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'She asked me whether I could start next month and what my expected salary was.',
      voicePromptVi: 'Cô ấy hỏi tôi liệu tôi có thể bắt đầu vào tháng tới không và mức lương mong muốn của tôi là bao nhiêu.',
      nextDayTeaser: { vi: 'Ngày 4: Truyền đạt lại lời nhắn trong công việc!', en: 'Day 4: Passing along workplace messages!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại về cuộc gọi từ nhà tuyển dụng và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w123d3-q1',
            question: { vi: 'Nhà tuyển dụng hỏi người B điều gì về thời gian bắt đầu?', en: 'What did the recruiter ask about the start date?' },
            options: ['Whether they could start tomorrow', 'Whether they were available to start next month', 'Whether they worked weekends'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "She asked me whether I was available to start next month."', en: 'Whether they were available to start next month.' },
          },
          {
            id: 'w123d3-q2',
            question: { vi: 'Câu hỏi thứ hai của nhà tuyển dụng là gì?', en: 'What was the recruiter’s second question?' },
            options: ['Where they lived', 'What their expected salary was', 'Why they left their last job'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "She asked what my expected salary was".', en: 'What their expected salary was.' },
          },
          {
            id: 'w123d3-q3',
            question: { vi: 'Khi nào công ty sẽ có quyết định?', en: 'When did she say they would decide?' },
            options: ['By Friday', 'Next Monday', 'In two weeks'],
            correctIndex: 0,
            explanation: { vi: 'Người B kể: "told me they would decide by Friday."', en: 'By Friday.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'passing-along-messages',
      title: { vi: 'Chuyển lời nhắn & Tóm tắt cuộc họp', en: 'Passing Along Messages & Updates' },
      subtitle: { vi: 'pass along, let someone know, agreed to, suggested', en: 'Relay messages accurately at work or home' },
      goal: {
        vi: 'Nghe một cuộc hội thoại/tin nhắn thoại và truyền đạt lại đầy đủ ý chính cho người thứ ba.',
        en: 'Listen to a voicemail or update and relay the key points accurately.',
      },
      intro: {
        vi: 'Trong công việc, bạn thường xuyên phải chuyển lời ("pass along a message") từ sếp hoặc khách hàng sang đồng nghiệp. Dùng "suggested", "agreed to" sẽ giúp câu văn chuyên nghiệp hơn hẳn.',
        en: 'Passing along messages at work is smoother when you use reporting verbs like "suggested", "agreed to", and "let me know".',
      },
      vocab: [
        { en: 'pass along', ipa: '/pæs əˈlɔːŋ/', vi: 'chuyển lời, truyền đạt lại', example: 'Could you pass along this message to Mark?', exampleVi: 'Bạn chuyển giúp tôi lời nhắn này cho Mark được không?' },
        { en: 'suggest', ipa: '/səɡˈdʒest/', vi: 'đề xuất, gợi ý', example: 'She suggested moving the call to 2 p.m.', exampleVi: 'Cô ấy gợi ý dời cuộc gọi sang 2 giờ chiều.' },
        { en: 'agree to', ipa: '/əˈɡriː tuː/', vi: 'đồng ý làm gì', example: 'The vendor agreed to waive the rush fee.', exampleVi: 'Nhà cung cấp đã đồng ý miễn phí làm gấp.' },
      ],
      patterns: [
        {
          en: '[Lisa] called earlier and [asked me to let you know] that [the shipment arrived].',
          vi: '[Lisa] vừa gọi lúc nãy và [nhờ tôi báo lại cho bạn] rằng [lô hàng đã về].',
        },
      ],
      pronunciation: [
        {
          sound: 'suggest /səɡˈdʒest/',
          ipa: '/səɡˈdʒest/',
          tip: { vi: 'Nhấn âm 2 JEST: sờg-JÉST (không thêm "to" sau suggest: suggest doing/that).', en: 'Stress JEST: suhg-JEST.' },
          example: 'suggest · pass along · agree to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, did Mia leave any message before she left for the airport?' },
        { speaker: 'B', text: 'Yes, she asked me to pass along that the client approved the new design.' },
        { speaker: 'A', text: 'Awesome! Did she mention anything about tomorrow’s presentation?' },
        { speaker: 'B', text: 'She suggested keeping the slides short and reminded us to test the projector early.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Mia asked me to pass along that the client approved the design, and she suggested keeping the slides short.',
      voicePromptVi: 'Mia nhờ tôi chuyển lời rằng khách hàng đã duyệt thiết kế mới, và cô ấy gợi ý nên giữ các slide ngắn gọn.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt lại một cuộc trao đổi hoặc tin nhắn thoại!', en: 'Day 5: Summarize a conversation using reported speech!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại chuyển lời nhắn và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w123d4-q1',
            question: { vi: 'Mia nhờ chuyển tin vui gì?', en: 'What good news did Mia ask to pass along?' },
            options: ['Her flight was upgraded', 'The client approved the new design', 'Everyone got a bonus'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "she asked me to pass along that the client approved the new design."', en: 'The client approved the new design.' },
          },
          {
            id: 'w123d4-q2',
            question: { vi: 'Mia gợi ý gì về bài thuyết trình ngày mai?', en: 'What did Mia suggest for tomorrow’s presentation?' },
            options: ['Canceling the meeting', 'Keeping the slides short', 'Inviting more guests'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "She suggested keeping the slides short".', en: 'Keeping the slides short.' },
          },
          {
            id: 'w123d4-q3',
            question: { vi: 'Mia nhắc cả nhóm nhớ làm gì sớm?', en: 'What did Mia remind them to do early?' },
            options: ['Test the projector', 'Order coffee', 'Print handouts'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "reminded us to test the projector early."', en: 'To test the projector early.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'reported-speech-summary',
      title: { vi: 'Tổng hợp: Tường thuật Trọn vẹn một Cuộc gọi', en: 'Putting It Together: Reporting a Call' },
      subtitle: { vi: 'Kết hợp said/told, asked me to và asked if trong 1 đoạn nói', en: 'Relay a full update smoothly in 60 seconds' },
      goal: {
        vi: 'Tường thuật lại mạch lạc một cuộc gọi hỗ trợ hoặc trao đổi công việc bằng đầy đủ các mẫu câu Tuần 123.',
        en: 'Report a full conversation using statements, requests, and questions.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện ghép lời kể (told me), lời hỏi (asked if) và lời dặn (reminded me to) vào một báo cáo ngắn.',
        en: 'Combine reported statements, questions, and requests into one clear 60-second update.',
      },
      vocab: [
        { en: 'brief someone', ipa: '/briːf ˈsʌm.wʌn/', vi: 'tóm tắt thông tin nhanh cho ai', example: 'Let me brief you on what the landlord said.', exampleVi: 'Để tôi tóm tắt nhanh cho bạn những gì chủ nhà nói nhé.' },
      ],
      patterns: [
        {
          en: 'First, [she told me that...]. Then, [she asked if...]. Finally, [she reminded me to...].',
          vi: 'Đầu tiên, [cô ấy bảo tôi rằng...]. Sau đó, [cô ấy hỏi liệu...]. Cuối cùng, [cô ấy nhắc tôi...].',
        },
      ],
      pronunciation: [
        {
          sound: 'brief /briːf/',
          ipa: '/briːf/',
          tip: { vi: 'Âm /iː/ kéo nhẹ, kết thúc bằng /f/: bríf.', en: 'Long /iː/ ending with /f/: breef.' },
          example: 'brief · reminded · whether',
        },
      ],
      audioLines: [
        'Let me brief you on my call with our landlord this morning.',
        'He told me that the plumber was coming tomorrow between nine and eleven.',
        'He asked whether someone would be home to let the plumber in.',
        'I confirmed that I was working from home and could open the door.',
        'Before hanging up, he reminded me to clear the space under the kitchen sink.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự tường thuật lại một cuộc gọi gần đây của bạn.', en: 'Listen twice and record a 60-second report of a recent call.' },
      ],
      voicePromptEn: 'He told me the plumber was coming tomorrow, asked whether someone would be home, and reminded me to clear the sink.',
      voicePromptVi: 'Anh ấy bảo tôi là thợ sửa ống nước sẽ đến ngày mai, hỏi xem có ai ở nhà không và nhắc tôi dọn chỗ dưới bồn rửa.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tường thuật câu trong 4–5 giây!', en: 'Day 6: Speed Drill on reported speech!' },
    },
    {
      dayNumber: 6,
      slug: 'week123-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tường thuật lời nói', en: 'Speed Drill: Reported Speech' },
      subtitle: { vi: 'Chuyển câu trực tiếp sang tường thuật trong 4–5 giây', en: 'Report statements, requests, and questions fast' },
      goal: {
        vi: 'Phản xạ nhanh với "told me", "asked me to" và "asked if/what" mà không bị vấp thì hoặc trật tự từ.',
        en: 'Report speech accurately without word-order mistakes in 4–5 seconds.',
      },
      intro: {
        vi: 'Đọc câu gốc và tường thuật lại ngay trong 4–5 giây nhé!',
        en: 'Turn the direct quote into reported speech before the timer ends!',
      },
      vocab: [
        { en: 'quote', ipa: '/kwoʊt/', vi: 'lời trích dẫn / báo giá', example: 'Do not forget what she said.', exampleVi: 'Đừng quên những gì cô ấy đã nói.' },
      ],
      patterns: [
        {
          en: 'She [said that / asked me to / asked if]...',
          vi: 'Cô ấy [nói rằng / nhờ tôi / hỏi liệu]...',
        },
      ],
      pronunciation: [
        {
          sound: 'asked me /æskt miː/',
          ipa: '/æskt miː/',
          tip: { vi: 'Giữ nhẹ cụm /skt/ rồi nối sang "me": ásk-mi.', en: 'Soft /t/ cluster before "me": askt-mee.' },
          example: 'asked me · told me · reminded me',
        },
      ],
      audioLines: [
        'Sarah said: "I am running late." → Sarah told me she was running late!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Sarah told me she was running late and asked me to start the meeting without her.',
      voicePromptVi: 'Sarah bảo tôi là cô ấy đang bị trễ và nhờ tôi bắt đầu cuộc họp trước mà không cần đợi cô ấy.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai truyền đạt thông tin cho đồng nghiệp!', en: 'Day 7: Role-play relaying messages to a coworker!' },
      speedDrill: [
        {
          id: 'w123-sd1',
          questionEn: 'Report this: Tom said, "I will send the file tonight."',
          questionVi: 'Tường thuật lại: Tom nói "Tôi sẽ gửi tệp tối nay."',
          responseSeconds: 4,
          modelAnswerEn: 'Tom said that he would send the file tonight.',
          hintVi: 'Lùi "will" thành "would".',
        },
        {
          id: 'w123-sd2',
          questionEn: 'Report this: The nurse said, "Please wait in Room 3."',
          questionVi: 'Tường thuật lại: Y tá nói "Vui lòng đợi ở Phòng 3."',
          responseSeconds: 4,
          modelAnswerEn: 'The nurse asked me to wait in Room 3.',
          hintVi: 'Dùng "asked me to...".',
        },
        {
          id: 'w123-sd3',
          questionEn: 'Report this: My boss said, "Do not forget the 2 p.m. call."',
          questionVi: 'Tường thuật lại: Sếp tôi nói "Đừng quên cuộc gọi lúc 2 giờ chiều."',
          responseSeconds: 4,
          modelAnswerEn: 'My boss reminded me not to forget the 2 p.m. call.',
          hintVi: 'Dùng "reminded/told me not to...".',
        },
        {
          id: 'w123-sd4',
          questionEn: 'Report this: She asked, "Are you free on Saturday?"',
          questionVi: 'Tường thuật lại: Cô ấy hỏi "Thứ Bảy bạn có rảnh không?"',
          responseSeconds: 4,
          modelAnswerEn: 'She asked me if I was free on Saturday.',
          hintVi: 'Dùng "asked me if/whether...".',
        },
        {
          id: 'w123-sd5',
          questionEn: 'Report this: He asked, "Where is the nearest pharmacy?"',
          questionVi: 'Tường thuật lại: Anh ấy hỏi "Hiệu thuốc gần nhất ở đâu?"',
          responseSeconds: 5,
          modelAnswerEn: 'He asked me where the nearest pharmacy was.',
          hintVi: 'Nhớ đưa "was" ra cuối câu!',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week123-roleplay',
      title: { vi: 'Nhập vai: Chuyển lời nhắn từ Khách hàng & Sếp', en: 'Role-Play: Relaying Client Messages' },
      subtitle: { vi: 'Hội thoại 8 lượt tóm tắt cuộc gọi cho đồng nghiệp Noah', en: '8-turn workplace briefing with Noah' },
      goal: {
        vi: 'Truyền đạt chính xác lời nói, câu hỏi và yêu cầu của khách hàng cho đồng nghiệp.',
        en: 'Relay client statements, questions, and requests accurately to a coworker.',
      },
      intro: {
        vi: 'Bạn vừa nghe điện thoại từ khách hàng VIP và cần báo lại đầy đủ cho đồng nghiệp Noah. Hãy dùng linh hoạt "said", "told me", "asked if" và "asked us to"!',
        en: 'You just spoke with a VIP client and need to brief your coworker Noah using accurate reported speech.',
      },
      vocab: [
        { en: 'keep someone posted', ipa: '/kiːp ˈsʌm.wʌn ˈpoʊ.stɪd/', vi: 'cập nhật thông tin thường xuyên cho ai', example: 'Keep me posted on any schedule changes.', exampleVi: 'Có thay đổi lịch gì thì nhớ cập nhật cho tôi nhé.' },
      ],
      patterns: [
        {
          en: 'She told me [that...], asked whether [we could...], and reminded us to [send the quote].',
          vi: 'Cô ấy bảo tôi [rằng...], hỏi liệu [chúng ta có thể...], và nhắc chúng ta [gửi báo giá].',
        },
      ],
      pronunciation: [
        {
          sound: 'posted /ˈpoʊ.stɪd/',
          ipa: '/ˈpoʊ.stɪd/',
          tip: { vi: 'Đuôi -ed đọc thêm âm tiết /tɪd/: PÔU-stịd.', en: 'Add syllable /tɪd/: POH-stid.' },
          example: 'posted · suggested · reminded',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I saw you were on the phone with Ms. Taylor. What did she say?' },
        { speaker: 'B', text: 'She told me she loved the initial proposal, but she had a few questions.' },
        { speaker: 'A', text: 'Oh, what did she ask?' },
        { speaker: 'B', text: 'She asked whether we could deliver two days earlier and asked us to email an updated quote.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Noah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'Ms. Taylor told me she liked the proposal, asked whether we could deliver earlier, and reminded us to send the quote.',
      voicePromptVi: 'Cô Taylor bảo tôi là cô ấy thích bản đề xuất, hỏi liệu bên mình có giao sớm hơn được không và nhắc gửi báo giá.',
      nextDayTeaser: { vi: 'Tuần 124: Nhờ dịch vụ sửa chữa & Bảo trì tại nhà!', en: 'Week 124: Hiring Repair & Maintenance Services!' },
      rolePlay: {
        scenario: { vi: 'Tóm tắt lại cuộc gọi của khách hàng Ms. Taylor cho đồng nghiệp Noah.', en: 'Briefing coworker Noah on a phone call with client Ms. Taylor.' },
        partnerName: 'Noah (Coworker)',
        learnerRole: 'Colleague relaying a client call',
        lines: [
          { speaker: 'partner', en: 'Hey! I heard Ms. Taylor called while I was in a meeting. What did she say?', vi: 'Này! Mình nghe nói cô Taylor gọi lúc mình đang họp. Cô ấy nói gì thế?' },
          { speaker: 'learner', en: 'Yes, she told me that she loved our proposal, though she needed one small change.', vi: 'Ừ, cô ấy bảo mình là cô ấy rất thích bản đề xuất, nhưng cần chỉnh một chút.', hint: { vi: 'Dùng "told me that...".', en: 'Use "told me that...".' } },
          { speaker: 'partner', en: 'Got it. Did she ask any specific questions about the timeline?', vi: 'Hiểu rồi. Cô ấy có hỏi câu nào cụ thể về tiến độ không?' },
          { speaker: 'learner', en: 'She asked whether we could finish by Thursday instead of Friday, and asked what the extra cost would be.', vi: 'Cô ấy hỏi liệu bên mình có xong kịp thứ Năm thay vì thứ Sáu không, và hỏi chi phí phát sinh là bao nhiêu.', hint: { vi: 'Dùng "asked whether..." và "asked what... would be".', en: 'Use "asked whether..." and "asked what...".' } },
          { speaker: 'partner', en: 'We can do Thursday! Did she ask us to send anything today?', vi: 'Thứ Năm thì làm kịp đấy! Cô ấy có nhờ bên mình gửi gì hôm nay không?' },
          { speaker: 'learner', en: 'Yes, she asked me to pass along that she needs an updated quote before 4 p.m.', vi: 'Có, cô ấy nhờ mình chuyển lời là cần bảng báo giá cập nhật trước 4 giờ chiều.', hint: { vi: 'Dùng "asked me to pass along...".', en: 'Use "asked me to pass along...".' } },
          { speaker: 'partner', en: 'No problem, I will prepare it right now. Anything else she mentioned?', vi: 'Không vấn đề gì, mình làm ngay đây. Cô ấy còn nhắc gì nữa không?' },
          { speaker: 'learner', en: 'She reminded us not to forget the warranty details and asked us to keep her posted.', vi: 'Cô ấy nhắc tụi mình đừng quên ghi chi tiết bảo hành và nhớ cập nhật thường xuyên cho cô ấy.', hint: { vi: 'Dùng "reminded us not to..." và "keep her posted".', en: 'Use "reminded us not to..." and "keep her posted".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w123-c1', label: { vi: 'Dùng chuẩn cấu trúc tường thuật', en: 'Accurate reported speech structures' }, description: { vi: 'Phân biệt đúng told me, asked whether/what, reminded us not to.', en: 'Used told me, asked whether/what, and reminded us not to accurately.' }, maxPoints: 5 },
        { id: 'w123-c2', label: { vi: 'Không mắc lỗi đảo ngữ trong câu hỏi tường thuật', en: 'Correct word order in reported questions' }, description: { vi: 'Giữ trật tự câu trần thuật (what the extra cost would be).', en: 'Maintained statement word order in reported questions.' }, maxPoints: 5 },
        { id: 'w123-c3', label: { vi: 'Phát âm rõ ràng các động từ tường thuật', en: 'Clear pronunciation' }, description: { vi: 'Đọc đúng said (/sed/), whether, reminded, suggested.', en: 'Pronounced said, whether, reminded, and suggested clearly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_124 = buildWeekLessons({
  weekNumber: 124,
  level: 'Level A2→B1',
  weekTitleVi: 'Nhờ dịch vụ sửa chữa & Bảo trì',
  weekTitleEn: 'Hiring Repair & Maintenance Services',
  days: [
    {
      dayNumber: 1,
      slug: 'home-repair-problems',
      title: { vi: 'Mô tả Sự cố trong nhà: Leak, Clogged, Outage', en: 'Describing Home & Appliance Issues' },
      subtitle: { vi: 'leaking, clogged, plumber, electrician, technician', en: 'Explain what broke clearly when calling for help' },
      goal: {
        vi: 'Gọi tên đúng thợ sửa chữa phù hợp và mô tả rõ ràng sự cố nước, điện, máy lạnh trong nhà.',
        en: 'Name the right repair specialist and describe common household issues clearly.',
      },
      intro: {
        vi: 'Khi vòi nước bị rỉ, bồn rửa bị tắc hay điều hòa mất lạnh, bạn cần mô tả chính xác tình trạng để thợ báo giá và mang đúng dụng cụ.',
        en: 'Whether it is a leaking pipe, clogged drain, or faulty AC, describing the symptom clearly speeds up the repair.',
      },
      vocab: [
        { en: 'plumber', ipa: '/ˈplʌm.ɚ/', vi: 'thợ sửa ống nước', example: 'We need a plumber to fix the kitchen sink.', exampleVi: 'Chúng tôi cần thợ sửa ống nước để sửa bồn rửa bếp.' },
        { en: 'electrician', ipa: '/ɪˌlekˈtrɪʃ.ən/', vi: 'thợ điện', example: 'Call an electrician if the breaker keeps tripping.', exampleVi: 'Hãy gọi thợ điện nếu cầu dao cứ bị nhảy liên tục.' },
        { en: 'leaking', ipa: '/ˈliː.kɪŋ/', vi: 'đang bị rò rỉ (nước)', example: 'The pipe under the sink is leaking.', exampleVi: 'Ống nước dưới bồn rửa đang bị rỉ.' },
        { en: 'clogged', ipa: '/klɑːɡd/', vi: 'bị tắc nghẽn', example: 'The bathroom drain is completely clogged.', exampleVi: 'Ống thoát nước phòng tắm bị tắc hoàn toàn rồi.' },
        { en: 'estimate', ipa: '/ˈes.tə.mət/', vi: 'bảng báo giá ước tính', example: 'Could you give me a free estimate before starting?', exampleVi: 'Bạn có thể cho tôi báo giá ước tính miễn phí trước khi làm không?' },
      ],
      patterns: [
        {
          en: 'The [pipe under the sink] is [leaking], and it started [last night].',
          vi: '[Ống nước dưới bồn rửa] đang bị [rỉ], và nó bắt đầu từ [tối qua].',
        },
        {
          en: 'Do you charge a [service call fee], or is the [estimate] free?',
          vi: 'Bên bạn có tính [phí đến kiểm tra] không, hay [báo giá ước tính] miễn phí?',
        },
      ],
      pronunciation: [
        {
          sound: 'plumber /ˈplʌm.ɚ/',
          ipa: '/ˈplʌm.ɚ/',
          tip: { vi: 'Chữ "b" hoàn toàn CÂM: PLẮM-ờ (không đọc "plăm-bờ").', en: 'The "b" is silent: PLUHM-er.' },
          example: 'plumber · clogged · electrician',
        },
      ],
      audioLines: [
        'Hi, I need to hire a plumber because the pipe under my kitchen sink is leaking.',
        'I turned off the shut-off valve, so the floor is dry for now.',
        'Also, the bathroom drain has been draining slowly and feels partly clogged.',
        'Could a technician come by tomorrow morning to take a look?',
        'Before any work begins, I would like a clear written estimate.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý âm "b" câm trong "plumber".', en: 'Listen to the 5 lines, noting silent "b" in "plumber".' },
        { vi: 'Thu âm 2 câu mô tả một sự cố sửa chữa và xin báo giá.', en: 'Record 2 sentences describing a repair issue and asking for an estimate.' },
      ],
      voicePromptEn: 'The pipe under my sink is leaking, and I would like a plumber to give me a written estimate.',
      voicePromptVi: 'Ống nước dưới bồn rửa của tôi đang bị rỉ, và tôi muốn nhờ thợ sửa ống nước báo giá bằng văn bản.',
      nextDayTeaser: { vi: 'Ngày 2: Gọi đặt lịch thợ sửa chữa & hỏi phí kiểm tra!', en: 'Day 2: Calling a repair company & asking about fees!' },
    },
    {
      dayNumber: 2,
      slug: 'scheduling-repair-visit',
      title: { vi: 'Đặt lịch Thợ & Hỏi chi phí Sửa chữa', en: 'Scheduling a Technician & Checking Fees' },
      subtitle: { vi: 'service call fee, labor cost, parts, time window, licensed', en: 'Confirm arrival windows and pricing breakdown' },
      goal: {
        vi: 'Nghe hiểu cách thợ báo khung giờ đến (time window), phí đến kiểm tra và chi phí công + linh kiện.',
        en: 'Understand arrival windows, service call fees, and parts-plus-labor quotes.',
      },
      intro: {
        vi: 'Thợ sửa chữa thường báo khung giờ đến ("time window" 2–3 tiếng) và tách rõ "parts" (linh kiện) với "labor" (tiền công).',
        en: 'Repair companies give a 2–3 hour arrival window and split quotes into parts and labor.',
      },
      vocab: [
        { en: 'service call fee', ipa: '/ˈsɜːr.vɪs kɔːl fiː/', vi: 'phí đến tận nơi kiểm tra', example: 'The $60 service call fee goes toward the repair.', exampleVi: 'Phí kiểm tra 60 đô sẽ được trừ vào tiền sửa chữa.' },
        { en: 'parts and labor', ipa: '/pɑːrts ənd ˈleɪ.bɚ/', vi: 'linh kiện và tiền công', example: 'Does the quote include both parts and labor?', exampleVi: 'Báo giá đã bao gồm cả linh kiện và tiền công chưa?' },
        { en: 'time window', ipa: '/taɪm ˈwɪn.doʊ/', vi: 'khung giờ thợ có mặt', example: 'Our technician has a time window from 1 to 3 p.m.', exampleVi: 'Kỹ thuật viên của chúng tôi có khung giờ từ 1 đến 3 giờ chiều.' },
        { en: 'wear and tear', ipa: '/wer ənd ter/', vi: 'hao mòn tự nhiên theo thời gian', example: 'The seal broke due to normal wear and tear.', exampleVi: 'Gioăng cao su bị hỏng do hao mòn tự nhiên.' },
      ],
      patterns: [
        {
          en: 'Does the [estimate] cover both [parts and labor], and is the [service call fee] waived if I hire you?',
          vi: '[Báo giá] đã gồm cả [linh kiện và tiền công] chưa, và [phí kiểm tra] có được miễn nếu tôi thuê bên bạn sửa luôn không?',
        },
      ],
      pronunciation: [
        {
          sound: 'technician /tekˈnɪʃ.ən/',
          ipa: '/tekˈnɪʃ.ən/',
          tip: { vi: 'Nhấn âm 2 NISH: tek-NÍ-shần.', en: 'Stress NISH: tek-NISH-uhn.' },
          example: 'technician · parts and labor · time window',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Apex Home Repair, how can I help you?' },
        { speaker: 'B', text: 'Hi, my air conditioner is blowing warm air. Can a technician check it tomorrow?' },
        { speaker: 'A', text: 'We have a time window between nine and eleven a.m. There is a fifty-dollar service call fee.' },
        { speaker: 'B', text: 'Got it. Is that fee applied toward the repair if I go ahead with the estimate?' },
        { speaker: 'A', text: 'Yes, it is deducted from your final parts-and-labor bill.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Is the service call fee applied toward the final parts-and-labor bill if I approve the estimate?',
      voicePromptVi: 'Phí đến kiểm tra có được trừ vào hóa đơn linh kiện và tiền công cuối cùng nếu tôi đồng ý báo giá không?',
      nextDayTeaser: { vi: 'Ngày 3: Báo cáo sự cố cho chủ nhà (Landlord / Property Manager)!', en: 'Day 3: Reporting maintenance issues to your landlord!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi đặt thợ sửa điều hòa và chọn đáp án đúng.', en: 'Listen to the repair call and choose the correct answer.' },
        items: [
          {
            id: 'w124d2-q1',
            question: { vi: 'Điều hòa của khách bị vấn đề gì?', en: 'What is wrong with the customer’s AC?' },
            options: ['It will not turn on', 'It is blowing warm air', 'It is leaking water'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "my air conditioner is blowing warm air."', en: 'It is blowing warm air.' },
          },
          {
            id: 'w124d2-q2',
            question: { vi: 'Khung giờ thợ có thể đến là lúc nào?', en: 'What arrival time window is available?' },
            options: ['9:00 to 11:00 a.m.', '1:00 to 3:00 p.m.', '4:00 to 6:00 p.m.'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên báo: "between nine and eleven a.m."', en: 'Between 9:00 and 11:00 a.m.' },
          },
          {
            id: 'w124d2-q3',
            question: { vi: 'Phí kiểm tra $50 sẽ được xử lý thế nào nếu khách đồng ý sửa?', en: 'What happens to the $50 service call fee if they proceed with the repair?' },
            options: ['It is charged extra', 'It is deducted from the final bill', 'It is doubled on weekends'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "it is deducted from your final parts-and-labor bill."', en: 'It is deducted from the final bill.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'landlord-maintenance-request',
      title: { vi: 'Báo Bảo trì cho Chủ nhà / Quản lý Căn hộ', en: 'Requesting Maintenance from a Landlord' },
      subtitle: { vi: 'maintenance request, urgent, water damage, permission to enter', en: 'Report apartment issues clearly and promptly' },
      goal: {
        vi: 'Báo cáo sự cố căn hộ kịp thời cho chủ nhà, nêu mức độ khẩn cấp và thỏa thuận giờ cho thợ vào nhà.',
        en: 'Report maintenance issues promptly and coordinate entry permission.',
      },
      intro: {
        vi: 'Nếu bạn thuê nhà, việc báo sớm các lỗi như thấm nước ("water damage") giúp bạn không bị trừ tiền cọc và được sửa miễn phí theo hợp đồng.',
        en: 'Reporting leaks or broken appliances early prevents water damage and ensures the landlord covers the repair.',
      },
      vocab: [
        { en: 'maintenance request', ipa: '/ˈmeɪn.tən.əns rɪˈkwest/', vi: 'yêu cầu bảo trì', example: 'I submitted a maintenance request online.', exampleVi: 'Tôi đã gửi yêu cầu bảo trì trực tuyến.' },
        { en: 'water damage', ipa: '/ˈwɔː.tɚ ˈdæm.ɪdʒ/', vi: 'hư hại do thấm/rò rỉ nước', example: 'We want to fix the leak before it causes water damage.', exampleVi: 'Chúng tôi muốn sửa chỗ rỉ trước khi nó gây hư hại do nước.' },
        { en: 'permission to enter', ipa: '/pɚˈmɪʃ.ən tuː ˈen.tɚ/', vi: 'sự cho phép vào căn hộ', example: 'You have my permission to enter while I am at work.', exampleVi: 'Bạn được phép vào căn hộ trong lúc tôi đi làm.' },
      ],
      patterns: [
        {
          en: 'I wanted to flag [a leak] right away so it does not cause [water damage].',
          vi: 'Tôi muốn báo ngay [chỗ rò rỉ] để nó không gây [hư hại do nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'maintenance /ˈmeɪn.tən.əns/',
          ipa: '/ˈmeɪn.tən.əns/',
          tip: { vi: 'Nhấn âm đầu MAIN: MÊN-tờ-nầns (không đọc là "men-tên").', en: 'Stress MAIN: MAYN-tuh-nuhns.' },
          example: 'maintenance · water damage · permission',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, this is Jordan from Property Management. I saw your maintenance request.' },
        { speaker: 'B', text: 'Thanks for calling back! The dishwasher is leaking onto the hardwood floor.' },
        { speaker: 'A', text: 'Oh, we definitely want to prevent water damage. Can our technician come tomorrow at ten?' },
        { speaker: 'B', text: 'Yes, I will be at work, but you have my permission to enter with the spare key.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'I submitted a maintenance request because the dishwasher is leaking, and you have my permission to enter tomorrow.',
      voicePromptVi: 'Tôi đã gửi yêu cầu bảo trì vì máy rửa bát bị rỉ nước, và ngày mai bên bạn được phép vào nhà kiểm tra nhé.',
      nextDayTeaser: { vi: 'Ngày 4: Nghiệm thu & Hỏi bảo hành sau khi sửa chữa!', en: 'Day 4: Inspecting completed repairs & asking about warranties!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại với quản lý căn hộ và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w124d3-q1',
            question: { vi: 'Thiết bị nào đang bị rỉ nước?', en: 'Which appliance is leaking?' },
            options: ['The washing machine', 'The dishwasher', 'The refrigerator'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "The dishwasher is leaking onto the hardwood floor."', en: 'The dishwasher is leaking.' },
          },
          {
            id: 'w124d3-q2',
            question: { vi: 'Tại sao quản lý muốn sửa ngay ngày mai?', en: 'Why does the manager want to fix it tomorrow?' },
            options: ['To prevent water damage', 'Because the tenant is moving out', 'Because it is free on Tuesdays'],
            correctIndex: 0,
            explanation: { vi: 'Quản lý nói: "we definitely want to prevent water damage."', en: 'To prevent water damage.' },
          },
          {
            id: 'w124d3-q3',
            question: { vi: 'Người thuê nhà sắp xếp việc vào nhà thế nào?', en: 'How will the technician enter the apartment?' },
            options: ['The tenant will stay home', 'A neighbor will open the door', 'With permission to enter using the spare key'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "you have my permission to enter with the spare key."', en: 'With permission to enter using the spare key.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'post-repair-inspection',
      title: { vi: 'Nghiệm thu & Bảo hành Sửa chữa', en: 'Inspecting Repairs & Workmanship Warranty' },
      subtitle: { vi: 'workmanship warranty, invoice, test it out, follow-up', en: 'Verify the fix and get a proper invoice' },
      goal: {
        vi: 'Kiểm tra lại thiết bị sau khi thợ sửa xong, hỏi bảo hành tay nghề và nhận hóa đơn đầy đủ.',
        en: 'Test the repair, ask about a workmanship warranty, and request an invoice.',
      },
      intro: {
        vi: 'Trước khi thanh toán cho thợ, hãy chạy thử ("test it out"), hỏi thời gian bảo hành sửa chữa ("workmanship warranty") và xin hóa đơn ("invoice").',
        en: 'Before paying, test the repair together, ask about the workmanship warranty, and get a detailed invoice.',
      },
      vocab: [
        { en: 'workmanship warranty', ipa: '/ˈwɜːrk.mən.ʃɪp ˈwɔːr.ən.ti/', vi: 'bảo hành chất lượng sửa chữa', example: 'All repairs include a 90-day workmanship warranty.', exampleVi: 'Mọi dịch vụ sửa chữa đều có bảo hành chất lượng 90 ngày.' },
        { en: 'invoice', ipa: '/ˈɪn.vɔɪs/', vi: 'hóa đơn thanh toán dịch vụ', example: 'Could you email me the final invoice?', exampleVi: 'Bạn gửi email cho tôi hóa đơn thanh toán cuối cùng được không?' },
        { en: 'test it out', ipa: '/test ɪt aʊt/', vi: 'chạy thử, kiểm tra thử', example: 'Let us test it out for a few minutes.', exampleVi: 'Hãy chạy thử nó vài phút xem sao.' },
      ],
      patterns: [
        {
          en: 'Everything looks good! Could you [email me the invoice] and confirm the [warranty on this repair]?',
          vi: 'Mọi thứ trông ổn rồi! Bạn [gửi email hóa đơn] và xác nhận [bảo hành cho lần sửa này] giúp tôi nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'invoice /ˈɪn.vɔɪs/',
          ipa: '/ˈɪn.vɔɪs/',
          tip: { vi: 'Nhấn âm đầu IN: IN-vois.', en: 'Stress IN: IN-voys.' },
          example: 'invoice · workmanship · test it out',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'All done! I replaced the worn valve and tested the pipe for leaks.' },
        { speaker: 'B', text: 'Thanks! Let us run the water for a minute to test it out.' },
        { speaker: 'A', text: 'Sure—completely dry. Here is your invoice for the parts and labor.' },
        { speaker: 'B', text: 'Great. Just to check, does this repair come with a workmanship warranty?' },
        { speaker: 'A', text: 'Yes, ninety days on both the new valve and our labor.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Let us test it out first, and could you confirm the workmanship warranty on the invoice?',
      voicePromptVi: 'Hãy chạy thử trước nhé, và bạn xác nhận giúp tôi thời hạn bảo hành sửa chữa trên hóa đơn được không?',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt quy trình thuê thợ sửa chữa chuyên nghiệp!', en: 'Day 5: Summarize hiring repair services smoothly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại nghiệm thu sửa chữa và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w124d4-q1',
            question: { vi: 'Thợ sửa ống nước đã thay thế bộ phận nào?', en: 'What did the plumber replace?' },
            options: ['The whole sink', 'The worn valve', 'The faucet handle'],
            correctIndex: 1,
            explanation: { vi: 'Thợ nói: "I replaced the worn valve".', en: 'They replaced the worn valve.' },
          },
          {
            id: 'w124d4-q2',
            question: { vi: 'Khách hàng đề nghị làm gì trước khi thanh toán?', en: 'What does the customer suggest doing before paying?' },
            options: ['Running the water to test it out', 'Calling the landlord', 'Checking online reviews'],
            correctIndex: 0,
            explanation: { vi: 'Khách nói: "Let us run the water for a minute to test it out."', en: 'Running the water to test it out.' },
          },
          {
            id: 'w124d4-q3',
            question: { vi: 'Thời hạn bảo hành chất lượng sửa chữa là bao lâu?', en: 'How long is the workmanship warranty?' },
            options: ['30 days', '90 days', '1 year'],
            correctIndex: 1,
            explanation: { vi: 'Thợ xác nhận: "ninety days on both the new valve and our labor."', en: '90 days on both the valve and labor.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'repair-service-summary',
      title: { vi: 'Tổng hợp: Quy trình Gọi thợ & Bảo trì', en: 'Putting It Together: Hiring Repair Help' },
      subtitle: { vi: 'Nói mạch lạc từ lúc phát hiện sự cố đến khi nghiệm thu', en: 'Describe a repair process from start to finish' },
      goal: {
        vi: 'Kể lại trôi chảy một lần gọi thợ sửa chữa trong nhà với đầy đủ từ vựng chuyên dụng.',
        en: 'Narrate a home repair experience from diagnosis to invoice.',
      },
      intro: {
        vi: 'Hãy ghép các bước từ Ngày 1–4 thành một bài nói 60 giây tự nhiên.',
        en: 'Combine Days 1–4 into a clear 60-second repair story.',
      },
      vocab: [
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'suôn sẻ, trơn tru', example: 'The whole repair went very smoothly.', exampleVi: 'Toàn bộ việc sửa chữa diễn ra rất suôn sẻ.' },
      ],
      patterns: [
        {
          en: 'When [X broke], I called [a technician], asked for [an estimate], and confirmed [the warranty].',
          vi: 'Khi [X hỏng], tôi gọi [kỹ thuật viên], xin [báo giá ước tính] và xác nhận [bảo hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'smoothly /ˈsmuːð.li/',
          ipa: '/ˈsmuːð.li/',
          tip: { vi: 'Âm "th" rung /ð/ nhẹ trước "ly": SMÚTH-li.', en: 'Voiced /ð/ before "ly": SMOOTH-lee.' },
          example: 'smoothly · plumber · maintenance',
        },
      ],
      audioLines: [
        'Last month, the pipe under our bathroom sink started leaking.',
        'I called a licensed plumber and asked for a time window and a clear estimate.',
        'He explained that the service call fee would be deducted from the parts-and-labor total.',
        'After he replaced the worn valve, we tested it out together to make sure it stayed dry.',
        'He emailed me the invoice with a ninety-day workmanship warranty, and everything went smoothly.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự thu âm câu chuyện sửa chữa của bạn.', en: 'Listen twice and record your 60-second repair story.' },
      ],
      voicePromptEn: 'I called a licensed plumber, confirmed the estimate included parts and labor, and got a ninety-day warranty.',
      voicePromptVi: 'Tôi đã gọi một thợ sửa ống nước có chứng chỉ, xác nhận báo giá gồm linh kiện và tiền công, và nhận bảo hành 90 ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh khi gọi thợ sửa chữa!', en: 'Day 6: Speed Drill on repair & maintenance calls!' },
    },
    {
      dayNumber: 6,
      slug: 'week124-speed-drill',
      title: { vi: 'Phản xạ nhanh: Sửa chữa & Bảo trì', en: 'Speed Drill: Repairs & Maintenance' },
      subtitle: { vi: 'Trả lời gọn trong 4–5 giây khi báo lỗi & hỏi giá thợ', en: 'Handle repair questions in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi mô tả lỗi điện nước, hỏi phí kiểm tra và yêu cầu báo giá.',
        en: 'Respond quickly when describing leaks, clogs, and repair quotes.',
      },
      intro: {
        vi: 'Bật đồng hồ đếm ngược và trả lời rõ ràng trong 4–5 giây!',
        en: 'Beat the timer with clear repair-call responses!',
      },
      vocab: [
        { en: 'shut-off valve', ipa: '/ˈʃʌt.ɔːf vælv/', vi: 'van khóa nước tổng', example: 'I turned off the shut-off valve.', exampleVi: 'Tôi đã khóa van nước tổng lại rồi.' },
      ],
      patterns: [
        {
          en: 'The [sink / AC] is [clogged / leaking], and I need [a technician] as soon as possible.',
          vi: '[Bồn rửa / Điều hòa] đang bị [tắc / rỉ], và tôi cần [thợ kỹ thuật] càng sớm càng tốt.',
        },
      ],
      pronunciation: [
        {
          sound: 'valve /vælv/',
          ipa: '/vælv/',
          tip: { vi: 'Bật đủ hai âm /v/ đầu và cuối: vælv.', en: 'Clear /v/ at both start and end: valv.' },
          example: 'valve · clogged · plumber',
        },
      ],
      audioLines: [
        'What seems to be the issue? The kitchen sink is clogged and draining very slowly!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'The kitchen drain is clogged, so could a plumber come by tomorrow morning?',
      voicePromptVi: 'Ống thoát nước bếp bị tắc rồi, sáng mai thợ sửa ống nước qua xem giúp tôi được không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi thợ sửa chữa đến kiểm tra nhà!', en: 'Day 7: Role-play hiring a repair technician!' },
      speedDrill: [
        {
          id: 'w124-sd1',
          questionEn: 'Who should you call if the power outlet keeps sparking?',
          questionVi: 'Bạn nên gọi ai nếu ổ cắm điện cứ bị tóe lửa?',
          responseSeconds: 4,
          modelAnswerEn: 'I should call a licensed electrician right away.',
          hintVi: 'Dùng "electrician".',
        },
        {
          id: 'w124-sd2',
          questionEn: 'What is wrong with the bathroom sink?',
          questionVi: 'Bồn rửa phòng tắm bị làm sao vậy?',
          responseSeconds: 4,
          modelAnswerEn: 'The drain is clogged and the pipe underneath is leaking.',
          hintVi: 'Dùng "clogged" hoặc "leaking".',
        },
        {
          id: 'w124-sd3',
          questionEn: 'What should you ask before the technician starts working?',
          questionVi: 'Bạn nên hỏi gì trước khi thợ bắt đầu sửa?',
          responseSeconds: 5,
          modelAnswerEn: 'Could you give me a written estimate covering both parts and labor?',
          hintVi: 'Dùng "estimate" và "parts and labor".',
        },
        {
          id: 'w124-sd4',
          questionEn: 'Will you be home during the 9 to 11 a.m. time window?',
          questionVi: 'Bạn có ở nhà trong khung giờ 9 đến 11 giờ sáng không?',
          responseSeconds: 4,
          modelAnswerEn: 'Yes, I will be home, or I can give you permission to enter.',
          hintVi: 'Dùng "permission to enter".',
        },
        {
          id: 'w124-sd5',
          questionEn: 'What should you confirm after the repair is finished?',
          questionVi: 'Sau khi sửa xong bạn nên xác nhận điều gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Test it out together and ask for the invoice and workmanship warranty.',
          hintVi: 'Dùng "test it out", "invoice", "workmanship warranty".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week124-roleplay',
      title: { vi: 'Nhập vai: Gọi Thợ sửa Ống nước', en: 'Role-Play: Calling a Plumbing Service' },
      subtitle: { vi: 'Hội thoại 8 lượt báo sự cố, hỏi giá và chốt lịch hẹn với thợ Mike', en: '8-turn repair booking call with Mike' },
      goal: {
        vi: 'Mô tả rõ sự cố rò rỉ nước, hỏi phí kiểm tra, báo giá linh kiện/công và chốt khung giờ đến.',
        en: 'Describe a leak, ask about service call fees and estimates, and book a time window.',
      },
      intro: {
        vi: 'Ống nước dưới bồn rửa bếp nhà bạn đang rỉ nước. Bạn gọi cho Mike ở công ty sửa chữa để đặt lịch và hỏi rõ chi phí.',
        en: 'Your kitchen sink pipe is leaking. Call Mike at Rapid Plumbing to describe the issue, check fees, and schedule a visit.',
      },
      vocab: [
        { en: 'underneath', ipa: '/ˌʌn.dɚˈniːθ/', vi: 'ở phía bên dưới', example: 'There is a puddle underneath the sink.', exampleVi: 'Có một vũng nước ở phía dưới bồn rửa.' },
      ],
      patterns: [
        {
          en: 'The pipe underneath my sink is leaking. What is your [service call fee] and earliest [time window]?',
          vi: 'Ống nước dưới bồn rửa bị rỉ. [Phí kiểm tra] và [khung giờ] sớm nhất bên bạn thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'underneath /ˌʌn.dɚˈniːθ/',
          ipa: '/ˌʌn.dɚˈniːθ/',
          tip: { vi: 'Nhấn âm 3 NEETH, bật âm /θ/ cuối: ăn-đờ-NÍTH.', en: 'Stress NEETH with final /θ/: uhn-der-NEETH.' },
          example: 'underneath · plumber · estimate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Rapid Plumbing, this is Mike speaking. How can I help?' },
        { speaker: 'B', text: 'Hi Mike, the pipe underneath my kitchen sink is leaking. I turned off the shut-off valve.' },
        { speaker: 'A', text: 'Smart move! We can send someone tomorrow between ten and noon.' },
        { speaker: 'B', text: 'Great. What is your service call fee, and do you provide a written estimate?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Mike và tự chấm điểm.', en: 'Complete the 8-turn role-play with Mike and self-rate.' },
      ],
      voicePromptEn: 'What is your service call fee, and does the estimate cover both parts and labor?',
      voicePromptVi: 'Phí đến kiểm tra của bên bạn là bao nhiêu, và báo giá đã gồm cả linh kiện lẫn tiền công chưa?',
      nextDayTeaser: { vi: 'Tuần 125: Mua sắm trực tuyến & Đánh giá sản phẩm!', en: 'Week 125: Online Shopping & Product Reviews!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện cho thợ sửa ống nước Mike báo rò rỉ nước và đặt lịch sửa chữa.', en: 'Calling Mike at Rapid Plumbing to book a sink leak repair.' },
        partnerName: 'Mike (Plumber)',
        learnerRole: 'Homeowner hiring a repair service',
        lines: [
          { speaker: 'partner', en: 'Rapid Plumbing, this is Mike. What seems to be the problem?', vi: 'Rapid Plumbing xin nghe, tôi là Mike. Nhà bạn đang gặp sự cố gì vậy?' },
          { speaker: 'learner', en: 'Hi Mike, the pipe underneath my kitchen sink is leaking, and the drain feels clogged too.', vi: 'Chào Mike, ống nước dưới bồn rửa bếp nhà tôi bị rỉ, và ống thoát nước cũng hơi tắc nữa.', hint: { vi: 'Dùng "leaking" và "clogged".', en: 'Use "leaking" and "clogged".' } },
          { speaker: 'partner', en: 'Got it. Did you turn off the shut-off valve under the sink?', vi: 'Tôi hiểu rồi. Bạn đã khóa van nước dưới bồn rửa chưa?' },
          { speaker: 'learner', en: 'Yes, I turned off the shut-off valve to prevent water damage. What is your earliest time window?', vi: 'Rồi, tôi đã khóa van để tránh hư hại do nước. Khung giờ sớm nhất bên bạn có thể qua là lúc nào?', hint: { vi: 'Dùng "shut-off valve", "water damage" và "time window".', en: 'Mention shut-off valve, water damage, and time window.' } },
          { speaker: 'partner', en: 'I have an opening tomorrow from nine to eleven a.m. Our service call fee is $55.', vi: 'Ngày mai tôi trống lịch từ 9 đến 11 giờ sáng. Phí đến kiểm tra là 55 đô.' },
          { speaker: 'learner', en: 'Is that fee applied toward the repair, and will you give me an estimate for parts and labor first?', vi: 'Phí đó có được trừ vào tiền sửa không, và bạn sẽ báo giá linh kiện với tiền công trước cho tôi chứ?', hint: { vi: 'Hỏi về "estimate" và "parts and labor".', en: 'Ask about the estimate and parts and labor.' } },
          { speaker: 'partner', en: 'Yes, we waive the fee if you approve our written estimate, and we include a 90-day workmanship warranty.', vi: 'Có chứ, chúng tôi miễn phí kiểm tra nếu bạn duyệt báo giá bằng văn bản, và có bảo hành chất lượng 90 ngày.' },
          { speaker: 'learner', en: 'That sounds fair! Let us book the nine-to-eleven window, and please send me an invoice afterward.', vi: 'Nghe hợp lý đấy! Chốt lịch 9–11 giờ sáng nhé, và sửa xong nhớ gửi hóa đơn cho tôi.', hint: { vi: 'Chốt khung giờ và xin "invoice".', en: 'Confirm the time window and ask for an invoice.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w124-c1', label: { vi: 'Dùng chuẩn từ vựng sửa chữa & bảo trì', en: 'Accurate repair & maintenance vocabulary' }, description: { vi: 'Dùng đúng leaking, clogged, shut-off valve, time window, estimate, parts and labor, invoice.', en: 'Used leaking, clogged, shut-off valve, time window, estimate, and invoice.' }, maxPoints: 5 },
        { id: 'w124-c2', label: { vi: 'Hỏi rõ chi phí & bảo hành trước khi đặt', en: 'Verified fees and warranty upfront' }, description: { vi: 'Kiểm tra được phí kiểm tra, báo giá và thời hạn bảo hành.', en: 'Confirmed service call fee, written estimate, and warranty.' }, maxPoints: 5 },
        { id: 'w124-c3', label: { vi: 'Phát âm chuẩn các từ dễ sai', en: 'Clear pronunciation' }, description: { vi: 'Âm b câm trong plumber; phát âm rõ clogged, valve, maintenance.', en: 'Silent b in plumber; clear clogged, valve, maintenance.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_125 = buildWeekLessons({
  weekNumber: 125,
  level: 'Level A2→B1',
  weekTitleVi: 'Mua sắm trực tuyến & Đánh giá sản phẩm',
  weekTitleEn: 'Online Shopping & Product Reviews',
  days: [
    {
      dayNumber: 1,
      slug: 'online-shopping-core',
      title: { vi: 'Mua sắm Online: Checkout, Promo Code, Tracking', en: 'Online Shopping: Cart to Delivery' },
      subtitle: { vi: 'add to cart, promo code, shipping fee, tracking number, out of stock', en: 'Shop online and track orders smoothly' },
      goal: {
        vi: 'Sử dụng thành thạo từ vựng mua sắm trực tuyến từ bước chọn hàng, nhập mã giảm giá đến theo dõi vận đơn.',
        en: 'Use core online shopping terms from checkout and promo codes to tracking numbers.',
      },
      intro: {
        vi: 'Tuần 125 giúp bạn mua sắm trực tuyến tự tin: săn mã giảm giá, kiểm tra phí ship, theo dõi đơn hàng và đọc/viết đánh giá sản phẩm chuẩn B1.',
        en: 'Week 125 covers everything from applying promo codes and tracking deliveries to evaluating and writing product reviews.',
      },
      vocab: [
        { en: 'promo code', ipa: '/ˈproʊ.moʊ koʊd/', vi: 'mã giảm giá / khuyến mãi', example: 'Apply the promo code at checkout for 15% off.', exampleVi: 'Áp dụng mã giảm giá lúc thanh toán để được giảm 15%.' },
        { en: 'tracking number', ipa: '/ˈtræk.ɪŋ ˈnʌm.bɚ/', vi: 'mã vận đơn theo dõi hàng', example: 'You will get a tracking number once it ships.', exampleVi: 'Bạn sẽ nhận được mã vận đơn ngay khi hàng được gửi đi.' },
        { en: 'out of stock', ipa: '/aʊt əv stɑːk/', vi: 'hết hàng', example: 'The medium size is currently out of stock.', exampleVi: 'Cỡ vừa hiện tại đang hết hàng.' },
        { en: 'estimated delivery', ipa: '/ˈes.tə.meɪ.t̬ɪd dɪˈlɪv.ɚ.i/', vi: 'thời gian giao hàng dự kiến', example: 'The estimated delivery date is next Tuesday.', exampleVi: 'Ngày giao hàng dự kiến là thứ Ba tuần tới.' },
        { en: 'free shipping', ipa: '/friː ˈʃɪp.ɪŋ/', vi: 'miễn phí vận chuyển', example: 'Orders over $50 qualify for free shipping.', exampleVi: 'Đơn hàng trên 50 đô được miễn phí vận chuyển.' },
      ],
      patterns: [
        {
          en: 'Orders over [$50] qualify for [free shipping], and you can track your parcel with the [tracking number].',
          vi: 'Đơn hàng trên [$50] được [miễn phí vận chuyển], và bạn có thể theo dõi kiện hàng bằng [mã vận đơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'promo /ˈproʊ.moʊ/',
          ipa: '/ˈproʊ.moʊ/',
          tip: { vi: 'Nhấn âm đầu PRO: PRÔU-môu.', en: 'Stress PRO: PROH-moh.' },
          example: 'promo code · tracking number · out of stock',
        },
      ],
      audioLines: [
        'Before checking out online, I always look for a promo code to save a little extra.',
        'If my cart is close to fifty dollars, I add a small item to qualify for free shipping.',
        'Once the order ships, I use the tracking number to check the estimated delivery date.',
        'If a color is out of stock, I usually turn on restock alerts instead of rushing.',
        'Taking two minutes to compare sellers helps avoid shipping headaches.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu về thói quen mua hàng online.', en: 'Listen to the 5 lines on online shopping habits.' },
        { vi: 'Thu âm 2 câu về lần mua hàng online gần nhất của bạn.', en: 'Record 2 sentences about a recent online order.' },
      ],
      voicePromptEn: 'I used a promo code to get free shipping, and the tracking number shows delivery tomorrow.',
      voicePromptVi: 'Tôi đã dùng mã giảm giá để được miễn phí vận chuyển, và mã vận đơn báo ngày mai sẽ giao.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại kiểm tra đơn hàng bị trễ!', en: 'Day 2: Listening to a delayed-package support chat!' },
    },
    {
      dayNumber: 2,
      slug: 'tracking-delayed-order',
      title: { vi: 'Theo dõi Đơn hàng bị trễ / Giao nhầm', en: 'Checking a Delayed or Missing Order' },
      subtitle: { vi: 'in transit, courier, marked as delivered, reship', en: 'Handle shipping delays calmly with support' },
      goal: {
        vi: 'Nghe hiểu trạng thái vận chuyển ("in transit", "marked as delivered") và yêu cầu gửi lại hoặc hoàn tiền.',
        en: 'Understand shipping statuses and request a reshipment or refund for missing parcels.',
      },
      intro: {
        vi: 'Đôi khi hệ thống báo "marked as delivered" (đã giao) nhưng bạn chưa nhận được hàng. Hãy học cách trao đổi với bên vận chuyển hoặc người bán.',
        en: 'When tracking says "marked as delivered" but the box is missing, knowing how to ask for a reshipment solves it fast.',
      },
      vocab: [
        { en: 'in transit', ipa: '/ɪn ˈtræn.zɪt/', vi: 'đang trên đường vận chuyển', example: 'The parcel has been in transit for five days.', exampleVi: 'Kiện hàng đã ở trạng thái đang vận chuyển suốt 5 ngày rồi.' },
        { en: 'marked as delivered', ipa: '/mɑːrkt æz dɪˈlɪv.ɚd/', vi: 'được đánh dấu là đã giao hàng', example: 'Tracking says it was marked as delivered at noon.', exampleVi: 'Hệ thống báo hàng được đánh dấu đã giao lúc trưa.' },
        { en: 'courier', ipa: '/ˈkɜːr.i.ɚ/', vi: 'đơn vị / nhân viên chuyển phát', example: 'We will contact the courier to investigate.', exampleVi: 'Chúng tôi sẽ liên hệ đơn vị chuyển phát để kiểm tra.' },
        { en: 'reship', ipa: '/ˌriːˈʃɪp/', vi: 'gửi lại đơn hàng mới', example: 'We can reship the order at no extra cost.', exampleVi: 'Chúng tôi có thể gửi lại đơn hàng mới hoàn toàn miễn phí.' },
      ],
      patterns: [
        {
          en: 'My order was [marked as delivered] yesterday, but I have not [received it yet].',
          vi: 'Đơn hàng của tôi [được báo là đã giao] hôm qua, nhưng tôi vẫn [chưa nhận được].',
        },
      ],
      pronunciation: [
        {
          sound: 'courier /ˈkɜːr.i.ɚ/',
          ipa: '/ˈkɜːr.i.ɚ/',
          tip: { vi: 'Nhấn âm đầu KUR: KỚ-ri-ờ.', en: 'Stress KUR: KUR-ee-er.' },
          example: 'courier · in transit · reship',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Online Order Support, this is Maya. May I have your order number?' },
        { speaker: 'B', text: 'Sure, it is ORD-552. The tracking number shows it was marked as delivered yesterday, but nothing arrived.' },
        { speaker: 'A', text: 'I am sorry about that! Did you check with your neighbors or building reception?' },
        { speaker: 'B', text: 'Yes, I checked both, and the courier left no photo proof.' },
        { speaker: 'A', text: 'In that case, I will open a claim with the courier and reship your items today.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'My tracking number says marked as delivered, but I checked with neighbors and nothing arrived.',
      voicePromptVi: 'Mã vận đơn báo đã giao hàng, nhưng tôi đã hỏi hàng xóm rồi mà vẫn không thấy hàng đâu.',
      nextDayTeaser: { vi: 'Ngày 3: Đọc & phân tích đánh giá sản phẩm (Product Reviews)!', en: 'Day 3: Reading & evaluating product reviews!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại xử lý đơn hàng thất lạc và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w125d2-q1',
            question: { vi: 'Trạng thái mã vận đơn của khách hiển thị là gì?', en: 'What does the tracking number show?' },
            options: ['Still in transit', 'Marked as delivered yesterday', 'Out of stock'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "it was marked as delivered yesterday".', en: 'It was marked as delivered yesterday.' },
          },
          {
            id: 'w125d2-q2',
            question: { vi: 'Khách hàng đã tự kiểm tra ở đâu rồi?', en: 'Where has the customer already checked?' },
            options: ['At the post office', 'With neighbors and building reception', 'At their workplace'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I checked both" (hàng xóm và lễ tân tòa nhà).', en: 'With neighbors and building reception.' },
          },
          {
            id: 'w125d2-q3',
            question: { vi: 'Nhân viên hỗ trợ giải quyết như thế nào?', en: 'How does Maya resolve the issue?' },
            options: ['Offers a 10% coupon', 'Opens a courier claim and reships the items', 'Tells the customer to wait a week'],
            correctIndex: 1,
            explanation: { vi: 'Maya nói: "open a claim with the courier and reship your items today."', en: 'She opens a claim with the courier and reships the items.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'evaluating-product-reviews',
      title: { vi: 'Đọc & Đánh giá độ tin cậy của Review', en: 'Reading & Evaluating Product Reviews' },
      subtitle: { vi: 'verified purchase, pros and cons, sturdy, flimsy, live up to the hype', en: 'Spot helpful reviews vs. fake hype' },
      goal: {
        vi: 'Phân biệt đánh giá chân thực ("verified purchase") và nhận xét về độ bền, chất lượng sản phẩm.',
        en: 'Evaluate verified reviews and discuss product pros, cons, and build quality.',
      },
      intro: {
        vi: 'Trước khi bấm mua, đọc phần đánh giá 3–4 sao thường cho cái nhìn khách quan nhất về ưu nhược điểm ("pros and cons") của sản phẩm.',
        en: 'Reading 3- and 4-star verified purchase reviews often gives the most balanced look at a product’s pros and cons.',
      },
      vocab: [
        { en: 'verified purchase', ipa: '/ˈver.ə.faɪd ˈpɜːr.tʃəs/', vi: 'đánh giá từ người đã mua thật', example: 'I only trust reviews labeled as verified purchase.', exampleVi: 'Tôi chỉ tin các đánh giá có nhãn đã mua hàng xác thực.' },
        { en: 'pros and cons', ipa: '/proʊz ənd kɑːnz/', vi: 'ưu điểm và nhược điểm', example: 'The review listed clear pros and cons.', exampleVi: 'Bài đánh giá liệt kê rõ ưu và nhược điểm.' },
        { en: 'sturdy', ipa: '/ˈstɜːr.di/', vi: 'chắc chắn, bền bỉ', example: 'The metal stand feels really sturdy.', exampleVi: 'Chân đế kim loại cảm giác rất chắc chắn.' },
        { en: 'flimsy', ipa: '/ˈflɪm.zi/', vi: 'ọp ẹp, mỏng manh dễ gãy', example: 'The plastic handle felt a bit flimsy.', exampleVi: 'Tay cầm bằng nhựa cảm giác hơi ọp ẹp.' },
        { en: 'live up to the hype', ipa: '/lɪv ʌp tə ðə haɪp/', vi: 'xứng đáng với lời quảng cáo', example: 'This blender really lives up to the hype.', exampleVi: 'Chiếc máy xay này thực sự tốt đúng như lời đồn.' },
      ],
      patterns: [
        {
          en: 'On the plus side, [it is very sturdy]; however, [the battery life is shorter than advertised].',
          vi: 'Điểm cộng là [nó rất chắc chắn]; tuy nhiên [thời lượng pin ngắn hơn quảng cáo].',
        },
      ],
      pronunciation: [
        {
          sound: 'verified /ˈver.ə.faɪd/',
          ipa: '/ˈver.ə.faɪd/',
          tip: { vi: 'Nhấn âm đầu VER: VÉ-rờ-fai-đ.', en: 'Stress VER: VER-uh-fyd.' },
          example: 'verified · sturdy · flimsy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you going to buy that standing desk?' },
        { speaker: 'B', text: 'I am checking the verified purchase reviews first. People say the frame is super sturdy.' },
        { speaker: 'A', text: 'Nice! Are there any cons mentioned?' },
        { speaker: 'B', text: 'A few buyers said the cable tray feels flimsy, but overall it lives up to the hype.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'On the plus side, the frame is super sturdy; however, a few verified reviews say the tray feels flimsy.',
      voicePromptVi: 'Điểm cộng là khung bàn rất chắc chắn; tuy nhiên vài đánh giá xác thực nói khay cáp hơi ọp ẹp.',
      nextDayTeaser: { vi: 'Ngày 4: Viết & Nói một bài đánh giá sản phẩm cân bằng!', en: 'Day 4: Giving a balanced product review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại về đánh giá sản phẩm và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w125d3-q1',
            question: { vi: 'Người B ưu tiên đọc loại đánh giá nào?', en: 'Which reviews is Speaker B checking?' },
            options: ['Five-star reviews only', 'Verified purchase reviews', 'Video ads'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "checking the verified purchase reviews first."', en: 'Verified purchase reviews.' },
          },
          {
            id: 'w125d3-q2',
            question: { vi: 'Ưu điểm của chiếc bàn đứng là gì?', en: 'What is a pro of the standing desk?' },
            options: ['The frame is super sturdy', 'It comes in ten colors', 'It is the cheapest model'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "the frame is super sturdy."', en: 'The frame is super sturdy.' },
          },
          {
            id: 'w125d3-q3',
            question: { vi: 'Nhược điểm nhỏ được nhắc đến là gì?', en: 'What minor con is mentioned?' },
            options: ['Noisy motor', 'The cable tray feels flimsy', 'Missing screws'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "the cable tray feels flimsy".', en: 'The cable tray feels flimsy.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'giving-balanced-review',
      title: { vi: 'Đưa ra Đánh giá Sản phẩm Khách quan', en: 'Giving a Balanced Product Review' },
      subtitle: { vi: 'value for money, user-friendly, recommend, minor drawback', en: 'Review items with clear reasons and ratings' },
      goal: {
        vi: 'Nói nhận xét cân bằng gồm ưu điểm, điểm trừ nhỏ, đánh giá đáng tiền (value for money) và lời khuyên.',
        en: 'Give a balanced review covering pros, minor drawbacks, value for money, and recommendation.',
      },
      intro: {
        vi: 'Một bài đánh giá hay luôn có 3 phần: ấn tượng chung, điểm tốt + điểm cần cải thiện ("minor drawback"), và có đáng mua ("value for money") hay không.',
        en: 'A helpful review covers your overall rating, pros and minor drawbacks, and whether it offers good value for money.',
      },
      vocab: [
        { en: 'value for money', ipa: '/ˈvæl.juː fɔːr ˈmʌn.i/', vi: 'đáng đồng tiền bát gạo', example: 'At $40, this kettle is great value for money.', exampleVi: 'Với giá 40 đô, chiếc ấm đun này rất đáng tiền.' },
        { en: 'user-friendly', ipa: '/ˌjuː.zɚˈfrend.li/', vi: 'dễ sử dụng, thân thiện với người dùng', example: 'The app setup is very user-friendly.', exampleVi: 'Cách cài đặt ứng dụng rất dễ sử dụng.' },
        { en: 'minor drawback', ipa: '/ˈmaɪ.nɚ ˈdrɔː.bæk/', vi: 'điểm trừ nhỏ', example: 'The only minor drawback is the short power cord.', exampleVi: 'Điểm trừ nhỏ duy nhất là dây nguồn hơi ngắn.' },
        { en: 'highly recommend', ipa: '/ˈhaɪ.li ˌrek.əˈmend/', vi: 'rất khuyên nên mua/dùng', example: 'I highly recommend it for small apartments.', exampleVi: 'Tôi rất khuyên dùng nó cho các căn hộ nhỏ.' },
      ],
      patterns: [
        {
          en: 'Overall, I give it [4 out of 5 stars]. It is [user-friendly] and great [value for money], with only one [minor drawback].',
          vi: 'Nhìn chung tôi chấm [4 trên 5 sao]. Nó [dễ dùng] và rất [đáng tiền], chỉ có một [điểm trừ nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'recommend /ˌrek.əˈmend/',
          ipa: '/ˌrek.əˈmend/',
          tip: { vi: 'Nhấn âm 3 MEND: re-kờ-MÉND.', en: 'Stress MEND: rek-uh-MEND.' },
          example: 'recommend · drawback · value for money',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How do you like your new air fryer so far?' },
        { speaker: 'B', text: 'I love it! I would give it four and a half out of five stars.' },
        { speaker: 'A', text: 'What makes it stand out?' },
        { speaker: 'B', text: 'It is super user-friendly and great value for money. The only minor drawback is that the basket is a bit small.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'Overall, it is very user-friendly and great value for money, with only one minor drawback.',
      voicePromptVi: 'Nhìn chung nó rất dễ sử dụng và đáng tiền, chỉ có một điểm trừ nhỏ.',
      nextDayTeaser: { vi: 'Ngày 5: Nói một bài đánh giá sản phẩm 60 giây hoàn chỉnh!', en: 'Day 5: Deliver a full 60-second product review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại đánh giá nồi chiên không dầu và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w125d4-q1',
            question: { vi: 'Người B chấm sản phẩm mấy sao?', en: 'What rating does Speaker B give the air fryer?' },
            options: ['3 out of 5 stars', '4.5 out of 5 stars', '5 out of 5 stars'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "four and a half out of five stars."', en: '4.5 out of 5 stars.' },
          },
          {
            id: 'w125d4-q2',
            question: { vi: 'Ưu điểm nổi bật của nó là gì?', en: 'What are its main strengths?' },
            options: ['User-friendly and great value for money', 'Silent and huge', 'Made of glass'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "super user-friendly and great value for money."', en: 'User-friendly and great value for money.' },
          },
          {
            id: 'w125d4-q3',
            question: { vi: 'Điểm trừ nhỏ duy nhất là gì?', en: 'What is the only minor drawback?' },
            options: ['It heats up slowly', 'The basket is a bit small', 'It is hard to clean'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "the basket is a bit small."', en: 'The basket is a bit small.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'product-review-monologue',
      title: { vi: 'Tổng hợp: Bài Đánh giá Sản phẩm 60 giây', en: 'Putting It Together: 60-Second Review' },
      subtitle: { vi: 'Đánh giá đầy đủ từ lúc nhận hàng đến trải nghiệm sử dụng', en: 'Review delivery, quality, pros/cons, and value' },
      goal: {
        vi: 'Trình bày một bài đánh giá sản phẩm tự nhiên, cân bằng và thuyết phục trong 60 giây.',
        en: 'Deliver a persuasive, balanced 60-second product review.',
      },
      intro: {
        vi: 'Hãy chọn một món đồ bạn hay dùng và nói một bài đánh giá chuẩn chỉnh gồm cả ưu điểm, nhược điểm nhỏ và kết luận.',
        en: 'Practice giving a complete 60-second review of an everyday item you own.',
      },
      vocab: [
        { en: 'all in all', ipa: '/ɔːl ɪn ɔːl/', vi: 'tựu trung lại, nhìn chung', example: 'All in all, I am happy with this purchase.', exampleVi: 'Nhìn chung tôi hài lòng với món đồ đã mua này.' },
      ],
      patterns: [
        {
          en: 'I bought [item] online. On the plus side, [pros]. The only minor drawback is [con]. All in all, [rating + recommendation].',
          vi: 'Tôi mua [món đồ] online. Điểm cộng là [ưu điểm]. Điểm trừ nhỏ duy nhất là [nhược điểm]. Nhìn chung, [số sao + lời khuyên].',
        },
      ],
      pronunciation: [
        {
          sound: 'all in all /ɔːl ɪn ɔːl/',
          ipa: '/ɔːl ɪn ɔːl/',
          tip: { vi: 'Nối âm mượt: ó-lìn-ól.', en: 'Link smoothly: aw-lin-awl.' },
          example: 'all in all · value for money · highly recommend',
        },
      ],
      audioLines: [
        'I ordered this portable coffee grinder online last month using a twenty-percent promo code.',
        'It arrived right on the estimated delivery date, well-packed in sturdy boxes.',
        'On the plus side, the stainless-steel body feels solid, and the settings are super user-friendly.',
        'The only minor drawback is that it is slightly heavy for backpacking.',
        'All in all, it is great value for money, and I highly recommend it for daily home use.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự thu âm bài đánh giá sản phẩm 60 giây của bạn.', en: 'Listen twice and record your 60-second product review.' },
      ],
      voicePromptEn: 'On the plus side, it is sturdy and user-friendly. All in all, it is great value for money and I highly recommend it.',
      voicePromptVi: 'Điểm cộng là nó chắc chắn và dễ dùng. Nhìn chung rất đáng tiền và tôi rất khuyên mọi người nên mua.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về mua hàng online & review!', en: 'Day 6: Speed Drill on online shopping & reviews!' },
    },
    {
      dayNumber: 6,
      slug: 'week125-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mua sắm Online & Review', en: 'Speed Drill: Online Shopping & Reviews' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây về đơn hàng & đánh giá', en: 'Answer shopping & review questions in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi hỏi về mã giảm giá, đơn hàng thất lạc và nhận xét ưu nhược điểm.',
        en: 'Respond quickly to questions about promo codes, missing parcels, and product pros/cons.',
      },
      intro: {
        vi: 'Bật đồng hồ đếm ngược và trả lời tự nhiên bằng từ vựng Tuần 125!',
        en: 'Beat the timer using this week’s online shopping and review vocabulary!',
      },
      vocab: [
        { en: 'restock alert', ipa: '/ˈriː.stɑːk əˈlɜːrt/', vi: 'thông báo khi có hàng trở lại', example: 'I signed up for a restock alert.', exampleVi: 'Tôi đã đăng ký nhận thông báo khi có hàng lại.' },
      ],
      patterns: [
        {
          en: 'I give it [4 stars] because [pro], though [minor drawback].',
          vi: 'Tôi chấm [4 sao] vì [ưu điểm], dù [điểm trừ nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'restock /ˈriː.stɑːk/',
          ipa: '/ˈriː.stɑːk/',
          tip: { vi: 'Nhấn âm đầu RE: RÍ-stók.', en: 'Stress RE: REE-stok.' },
          example: 'restock · verified · flimsy',
        },
      ],
      audioLines: [
        'Does it live up to the hype? Yes, it is sturdy and great value for money!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'It is sturdy and user-friendly, so I give it four out of five stars despite one minor drawback.',
      voicePromptVi: 'Nó chắc chắn và dễ sử dụng, nên tôi chấm 4 trên 5 sao dù có một điểm trừ nhỏ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hỏi đơn hàng trễ & trao đổi đánh giá sản phẩm!', en: 'Day 7: Role-play resolving a missing parcel & reviewing an item!' },
      speedDrill: [
        {
          id: 'w125-sd1',
          questionEn: 'How can I get free shipping on this website?',
          questionVi: 'Làm sao để được miễn phí vận chuyển trên trang web này?',
          responseSeconds: 4,
          modelAnswerEn: 'Orders over fifty dollars qualify for free shipping, or you can use a promo code.',
          hintVi: 'Dùng "free shipping" hoặc "promo code".',
        },
        {
          id: 'w125-sd2',
          questionEn: 'My parcel was marked as delivered, but it is not at my door. What should I do?',
          questionVi: 'Kiện hàng báo đã giao nhưng không thấy trước cửa. Tôi nên làm gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Check with your neighbors first, then contact support to open a courier claim or reship it.',
          hintVi: 'Dùng "courier" và "reship".',
        },
        {
          id: 'w125-sd3',
          questionEn: 'Why do you prefer reading verified purchase reviews?',
          questionVi: 'Tại sao bạn thích đọc các đánh giá có nhãn đã mua hàng xác thực?',
          responseSeconds: 4,
          modelAnswerEn: 'Because they show real pros and cons from people who actually bought the item.',
          hintVi: 'Dùng "pros and cons".',
        },
        {
          id: 'w125-sd4',
          questionEn: 'What does it mean if a product feels flimsy?',
          questionVi: 'Một sản phẩm cảm giác "flimsy" nghĩa là sao?',
          responseSeconds: 4,
          modelAnswerEn: 'It means the material feels cheap, weak, and not sturdy at all.',
          hintVi: 'Đối nghĩa với "sturdy".',
        },
        {
          id: 'w125-sd5',
          questionEn: 'Would you recommend your new headphones?',
          questionVi: 'Bạn có khuyên mọi người mua chiếc tai nghe mới của bạn không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, they are great value for money and really live up to the hype.',
          hintVi: 'Dùng "value for money" hoặc "live up to the hype".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week125-roleplay',
      title: { vi: 'Nhập vai: Tư vấn Sản phẩm & Kiểm tra Giao hàng', en: 'Role-Play: Online Order & Product Review' },
      subtitle: { vi: 'Hội thoại 8 lượt trao đổi cùng bạn thân Chloe về món đồ mới mua', en: '8-turn shopping & review chat with Chloe' },
      goal: {
        vi: 'Kể lại trải nghiệm đặt hàng online, xử lý chậm giao hàng và đưa ra đánh giá sản phẩm cân bằng.',
        en: 'Discuss online ordering, delivery tracking, and a balanced product review naturally.',
      },
      intro: {
        vi: 'Bạn thân Chloe đang cân nhắc mua chiếc bàn làm việc mà bạn vừa đặt online tuần trước. Hãy chia sẻ thật lòng về quá trình giao hàng và chất lượng nhé!',
        en: 'Your friend Chloe is thinking of buying the standing desk you ordered online. Share how delivery went and your honest review.',
      },
      vocab: [
        { en: 'worth every penny', ipa: '/wɜːrθ ˈev.ri ˈpen.i/', vi: 'đáng từng xu', example: 'Even at full price, it is worth every penny.', exampleVi: 'Kể cả mua nguyên giá thì cũng đáng từng xu.' },
      ],
      patterns: [
        {
          en: 'Shipping was [a bit delayed], but overall it [lives up to the hype] and is [worth every penny].',
          vi: 'Giao hàng hơi [trễ một chút], nhưng nhìn chung nó [đúng như lời đồn] và [đáng từng xu].',
        },
      ],
      pronunciation: [
        {
          sound: 'worth every penny /wɜːrθ ˈev.ri ˈpen.i/',
          ipa: '/wɜːrθ ˈev.ri ˈpen.i/',
          tip: { vi: 'Đặt lưỡi giữa răng cho âm /θ/ ở cuối "worth": wớrth.', en: 'Clear /θ/ at the end of "worth".' },
          example: 'worth every penny · verified · sturdy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Did that standing desk you ordered online finally arrive?' },
        { speaker: 'B', text: 'Yes! It was stuck in transit for an extra day, but the tracking number kept me updated.' },
        { speaker: 'A', text: 'Nice! Does it live up to the hype?' },
        { speaker: 'B', text: 'Mostly yes—the frame is super sturdy, though the cable tray feels a bit flimsy.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Chloe và tự chấm điểm.', en: 'Complete the 8-turn role-play with Chloe and self-rate.' },
      ],
      voicePromptEn: 'It was stuck in transit for a day, but the frame is super sturdy and definitely worth every penny.',
      voicePromptVi: 'Hàng bị kẹt trên đường giao mất một ngày, nhưng khung bàn cực kỳ chắc chắn và rất đáng từng xu.',
      nextDayTeaser: { vi: 'Tuần 126: Checkpoint 11 · Ôn tập tổng hợp Tuần 117–125!', en: 'Week 126: Checkpoint 11 · Weeks 117–125 Review!' },
      rolePlay: {
        scenario: { vi: 'Chia sẻ với bạn Chloe về trải nghiệm đặt hàng online và đánh giá chiếc bàn mới.', en: 'Sharing an online shopping and product review update with friend Chloe.' },
        partnerName: 'Chloe',
        learnerRole: 'Friend giving an honest product review',
        lines: [
          { speaker: 'partner', en: 'Hey! Did that standing desk you ordered online finally arrive?', vi: 'Này! Chiếc bàn đứng bạn đặt online cuối cùng đã giao tới chưa?' },
          { speaker: 'learner', en: 'Yes! It was in transit for an extra day, but I followed it with the tracking number.', vi: 'Rồi! Nó bị chậm trên đường vận chuyển thêm một ngày, nhưng mình theo dõi qua mã vận đơn suốt.', hint: { vi: 'Dùng "in transit" và "tracking number".', en: 'Use "in transit" and "tracking number".' } },
          { speaker: 'partner', en: 'Good to know! Did you manage to get free shipping or a discount?', vi: 'Hay quá! Bạn có được miễn phí vận chuyển hay giảm giá gì không?' },
          { speaker: 'learner', en: 'Yeah, I found a promo code at checkout and qualified for free shipping.', vi: 'Có chứ, mình tìm được một mã giảm giá lúc thanh toán và đủ điều kiện miễn phí ship.', hint: { vi: 'Dùng "promo code" và "free shipping".', en: 'Mention "promo code" and "free shipping".' } },
          { speaker: 'partner', en: 'Awesome! Now that you have used it, does it live up to the hype?', vi: 'Tuyệt! Giờ dùng rồi thì bạn thấy nó có đúng như lời đồn không?' },
          { speaker: 'learner', en: 'On the plus side, the frame is super sturdy and the controls are user-friendly.', vi: 'Điểm cộng là khung bàn cực kỳ chắc chắn và nút điều khiển rất dễ dùng.', hint: { vi: 'Dùng "sturdy" và "user-friendly".', en: 'Use "sturdy" and "user-friendly".' } },
          { speaker: 'partner', en: 'Nice! Are there any minor drawbacks I should know about before ordering?', vi: 'Thích thật! Có điểm trừ nhỏ nào mình cần biết trước khi đặt không?' },
          { speaker: 'learner', en: 'The only minor drawback is a slightly flimsy cable tray, but all in all it is great value for money!', vi: 'Điểm trừ nhỏ duy nhất là khay dây cáp hơi ọp ẹp một chút, nhưng nhìn chung rất đáng tiền!', hint: { vi: 'Dùng "minor drawback", "flimsy" và "value for money".', en: 'Mention minor drawback, flimsy, and value for money.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w125-c1', label: { vi: 'Dùng chuẩn từ vựng mua sắm & đánh giá', en: 'Accurate shopping & review vocabulary' }, description: { vi: 'Dùng đúng promo code, tracking number, in transit, sturdy, flimsy, value for money.', en: 'Used promo code, tracking number, sturdy, flimsy, and value for money.' }, maxPoints: 5 },
        { id: 'w125-c2', label: { vi: 'Đánh giá cân bằng hai chiều', en: 'Balanced pros and cons' }, description: { vi: 'Nêu được cả ưu điểm lẫn điểm trừ nhỏ khách quan.', en: 'Presented both strengths and a minor drawback clearly.' }, maxPoints: 5 },
        { id: 'w125-c3', label: { vi: 'Phát âm rõ ràng & tự nhiên', en: 'Clear pronunciation' }, description: { vi: 'Đọc chuẩn promo, sturdy, flimsy, recommend.', en: 'Clear stress and sounds on promo, sturdy, flimsy, recommend.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_126 = buildWeekLessons({
  weekNumber: 126,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 11 · Ôn tập Tuần 117–125',
  weekTitleEn: 'Checkpoint 11 · Weeks 117–125 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'cp11-consumer-finance-review',
      title: { vi: 'Ôn tập 1: Đổi trả, Tài chính & Bảo hiểm', en: 'Review 1: Returns, Finance & Insurance' },
      subtitle: { vi: 'Tuần 117–119: receipt, waive, budget, deductible, claim', en: 'Consolidate consumer rights, money, and insurance' },
      goal: {
        vi: 'Ôn lại toàn bộ từ vựng và mẫu câu lịch sự cho đổi trả, lập ngân sách và bảo hiểm y tế.',
        en: 'Review core vocabulary and polite patterns from Weeks 117–119.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 11! Hôm nay chúng ta củng cố lại cụm Tuần 117–119: xử lý hàng lỗi, quản lý ngân sách và gọi bảo hiểm.',
        en: 'Welcome to Checkpoint 11! Today we review Weeks 117–119: returns, personal finance, and insurance claims.',
      },
      vocab: [
        { en: 'waive a fee', ipa: '/weɪv ə fiː/', vi: 'miễn một khoản phí', example: 'Could you waive the restocking fee?', exampleVi: 'Bạn có thể miễn phí nhập kho lại được không?' },
        { en: 'emergency fund', ipa: '/ɪˈmɜːr.dʒən.si fʌnd/', vi: 'quỹ dự phòng khẩn cấp', example: 'I set aside 20% for my emergency fund.', exampleVi: 'Tôi để dành 20% cho quỹ dự phòng khẩn cấp.' },
        { en: 'itemized receipt', ipa: '/ˈaɪ.tə.maɪzd rɪˈsiːt/', vi: 'hóa đơn chi tiết từng khoản', example: 'Keep the itemized receipt to file a claim.', exampleVi: 'Giữ hóa đơn chi tiết để nộp yêu cầu bồi thường.' },
      ],
      patterns: [
        {
          en: 'I understand [your policy], however, [reason]. Could you [waive the fee / check my coverage]?',
          vi: 'Tôi hiểu [chính sách của bạn], tuy nhiên [lý do]. Bạn có thể [miễn phí / kiểm tra quyền lợi] giúp tôi không?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt · deductible · budget',
          ipa: '/rɪˈsiːt · dɪˈdʌk.tə.bəl · ˈbʌdʒ.ɪt/',
          tip: { vi: 'Nhớ âm "p" câm trong receipt và nhấn âm 2 trong deductible.', en: 'Silent "p" in receipt; stress DUK in deductible.' },
          example: 'receipt · deductible · budget',
        },
      ],
      audioLines: [
        'Smart everyday management starts with knowing your consumer and financial rights.',
        'If a new purchase turns out to be defective, bring your receipt and ask politely for a fee waiver.',
        'At home, tracking fixed expenses and building an emergency fund keeps your budget on track.',
        'When traveling or visiting a clinic, always confirm whether a provider is in-network.',
        'Saving itemized receipts ensures you can file a claim and get reimbursed smoothly.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu ôn tập và tự kiểm tra phát âm 3 từ khóa.', en: 'Listen to the 5 review lines and check key pronunciations.' },
        { vi: 'Thu âm 2 câu kết hợp từ vựng Tuần 117–119.', en: 'Record 2 sentences combining Weeks 117–119.' },
      ],
      voicePromptEn: 'I keep itemized receipts in case I need to file a warranty or insurance claim, and I stick to my monthly budget.',
      voicePromptVi: 'Tôi giữ hóa đơn chi tiết phòng khi cần yêu cầu bảo hành hoặc bồi thường bảo hiểm, và luôn bám sát ngân sách tháng.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Hóa đơn, Dịch vụ công & Đọc điều khoản (Tuần 120–121)!', en: 'Day 2: Review Bills, Public Services & Terms (Weeks 120–121)!' },
    },
    {
      dayNumber: 2,
      slug: 'cp11-bills-booking-listening',
      title: { vi: 'Ôn tập 2: Hóa đơn, Dịch vụ công & Điều khoản', en: 'Review 2: Bills, Public Admin & Fine Print' },
      subtitle: { vi: 'Tuần 120–121: autopay, proof of address, cancellation policy, opt out', en: 'Review billing calls and booking fine print' },
      goal: {
        vi: 'Nghe hiểu và xử lý nhanh các thông tin về hóa đơn, giấy tờ chứng minh địa chỉ và điều khoản hủy.',
        en: 'Review listening skills for utility bills, public office documents, and cancellation rules.',
      },
      intro: {
        vi: 'Ngày 2 ôn tập Tuần 120–121: đọc kỹ hóa đơn, cài thanh toán tự động và kiểm tra chữ nhỏ trước khi đặt dịch vụ.',
        en: 'Day 2 reviews Weeks 120–121: checking utility bills, proof of address, and cancellation fine print.',
      },
      vocab: [
        { en: 'proof of address', ipa: '/pruːf əv ˈæd.res/', vi: 'chứng minh địa chỉ', example: 'Bring a utility bill as proof of address.', exampleVi: 'Mang theo hóa đơn tiện ích để chứng minh địa chỉ.' },
        { en: 'automatically renew', ipa: '/ˌɔː.təˈmæt.ɪk.li rɪˈnuː/', vi: 'tự động gia hạn', example: 'Check if the plan will automatically renew.', exampleVi: 'Kiểm tra xem gói dịch vụ có tự động gia hạn không.' },
        { en: 'cancellation policy', ipa: '/ˌkæn.səˈleɪ.ʃən ˈpɑːl.ə.si/', vi: 'chính sách hủy dịch vụ', example: 'Always read the cancellation policy first.', exampleVi: 'Luôn đọc chính sách hủy trước tiên.' },
      ],
      patterns: [
        {
          en: 'Before I confirm, could you clarify [the final total] and whether [the deposit is refundable]?',
          vi: 'Trước khi xác nhận, bạn làm rõ giúp tôi [tổng tiền cuối] và liệu [tiền cọc có được hoàn không] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'cancellation /ˌkæn.səˈleɪ.ʃən/',
          ipa: '/ˌkæn.səˈleɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 LAY: ken-sờ-LÊI-shần.', en: 'Stress LAY: kan-suh-LAY-shuhn.' },
          example: 'cancellation · autopay · prior notice',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, I am calling about two things—my utility bill and my gym membership.' },
        { speaker: 'B', text: 'Sure! First, your electricity bill jumped because your promotional rate ended.' },
        { speaker: 'A', text: 'Got it. Can I turn on autopay to avoid any late fees?' },
        { speaker: 'B', text: 'Yes! And for your gym contract, remember to opt out with 14 days’ prior notice if you do not want it to automatically renew.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 review quiz questions.' },
      ],
      voicePromptEn: 'I turned on autopay for my utility bills and checked the fine print so I can opt out with prior notice.',
      voicePromptVi: 'Tôi đã bật thanh toán tự động cho hóa đơn tiện ích và kiểm tra điều khoản để hủy trước khi tự động gia hạn.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Câu bị động & Tường thuật (Tuần 122–123)!', en: 'Day 3: Review Passive Voice & Reported Speech (Weeks 122–123)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập và chọn đáp án đúng.', en: 'Listen to the review conversation and choose the correct answer.' },
        items: [
          {
            id: 'w126d2-q1',
            question: { vi: 'Tại sao hóa đơn tiền điện tăng lên?', en: 'Why did the electricity bill jump?' },
            options: ['A late fee was charged', 'The promotional rate ended', 'The meter broke'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "your promotional rate ended."', en: 'The promotional rate ended.' },
          },
          {
            id: 'w126d2-q2',
            question: { vi: 'Khách hàng muốn bật tính năng gì để tránh phí trả chậm?', en: 'What does the caller want to turn on to avoid late fees?' },
            options: ['Paperless billing', 'Autopay', 'Store credit'],
            correctIndex: 1,
            explanation: { vi: 'Khách hỏi: "Can I turn on autopay to avoid any late fees?"', en: 'Autopay.' },
          },
          {
            id: 'w126d2-q3',
            question: { vi: 'Khách cần báo trước bao lâu để hủy tự động gia hạn phòng gym?', en: 'How much prior notice is needed to opt out of the gym renewal?' },
            options: ['7 days', '14 days', '30 days'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nhắc: "opt out with 14 days’ prior notice".', en: '14 days’ prior notice.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cp11-grammar-passive-reported',
      title: { vi: 'Ôn tập 3: Câu bị động & Tường thuật', en: 'Review 3: Passive & Reported Speech' },
      subtitle: { vi: 'Tuần 122–123: was delivered, is being fixed, told me, asked if', en: 'Combine passive updates and reported messages' },
      goal: {
        vi: 'Nghe và sử dụng linh hoạt câu bị động cùng câu tường thuật trong tình huống công việc & đời sống.',
        en: 'Combine passive voice and reported speech accurately in realistic updates.',
      },
      intro: {
        vi: 'Ngày 3 kiểm tra hai điểm ngữ pháp trọng tâm của Module 4: Câu bị động (Tuần 122) và Câu tường thuật (Tuần 123).',
        en: 'Day 3 reinforces the two core grammar tools of Module 4: Passive Voice and Reported Speech.',
      },
      vocab: [
        { en: 'has been approved', ipa: '/hæz bɪn əˈpruːvd/', vi: 'đã được phê duyệt', example: 'The budget has been approved.', exampleVi: 'Ngân sách đã được phê duyệt.' },
        { en: 'asked whether', ipa: '/æskt ˈweð.ɚ/', vi: 'hỏi liệu rằng', example: 'He asked whether the package arrived.', exampleVi: 'Anh ấy hỏi liệu gói hàng đã tới chưa.' },
      ],
      patterns: [
        {
          en: 'She told me that [the roof was being repaired] and asked whether [I could work from home].',
          vi: 'Cô ấy bảo tôi rằng [mái nhà đang được sửa] và hỏi liệu [tôi có thể làm việc tại nhà không].',
        },
      ],
      pronunciation: [
        {
          sound: 'said /sed/ · whether /ˈweð.ɚ/',
          ipa: '/sed · ˈweð.ɚ/',
          tip: { vi: 'Nhớ đọc "said" là /sed/ và giữ trật tự câu trần thuật sau "whether".', en: 'Pronounce "said" as /sed/ and keep statement order after "whether".' },
          example: 'said · whether · approved',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did the building manager say anything about the internet outage?' },
        { speaker: 'B', text: 'Yes, he told me that the main cable was damaged during road work.' },
        { speaker: 'A', text: 'Oh no! Is it being fixed right now?' },
        { speaker: 'B', text: 'Yes, it is being repaired as we speak, and he promised we would be notified by text once it is back.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'He told me the cable is being repaired right now and promised we would be notified by text.',
      voicePromptVi: 'Anh ấy bảo tôi là dây cáp đang được sửa ngay lúc này và hứa chúng tôi sẽ được nhắn tin báo khi xong.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Gọi thợ sửa chữa & Mua sắm Online (Tuần 124–125)!', en: 'Day 4: Review Home Repairs & Online Shopping (Weeks 124–125)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập ngữ pháp và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w126d3-q1',
            question: { vi: 'Tại sao mạng internet bị mất?', en: 'Why did the internet go out?' },
            options: ['The router was unplugged', 'The main cable was damaged during road work', 'The bill was unpaid'],
            correctIndex: 1,
            explanation: { vi: 'Người B tường thuật: "he told me that the main cable was damaged during road work."', en: 'The main cable was damaged during road work.' },
          },
          {
            id: 'w126d3-q2',
            question: { vi: 'Tình trạng sửa chữa hiện tại thế nào?', en: 'What is the current repair status?' },
            options: ['Waiting for next week', 'It is being repaired right now', 'Canceled due to rain'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "it is being repaired as we speak".', en: 'It is being repaired right now.' },
          },
          {
            id: 'w126d3-q3',
            question: { vi: 'Quản lý hứa sẽ báo lại bằng cách nào?', en: 'How did the manager promise to notify residents?' },
            options: ['By text', 'By knocking on doors', 'By letter'],
            correctIndex: 0,
            explanation: { vi: 'Người B kể: "he promised we would be notified by text".', en: 'By text.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'cp11-repairs-shopping-listening',
      title: { vi: 'Ôn tập 4: Sửa chữa & Mua sắm Trực tuyến', en: 'Review 4: Repairs & Online Shopping' },
      subtitle: { vi: 'Tuần 124–125: estimate, parts and labor, tracking, sturdy, value', en: 'Review hiring technicians and evaluating products' },
      goal: {
        vi: 'Nghe hiểu và xử lý tình huống đặt thợ sửa đồ gia dụng hoặc đánh giá sản phẩm mua online.',
        en: 'Review repair estimates, technician visits, and balanced product reviews.',
      },
      intro: {
        vi: 'Ngày 4 ôn tập Tuần 124–125: gọi thợ sửa chữa, hỏi báo giá linh kiện/công và đánh giá chất lượng sản phẩm mua trực tuyến.',
        en: 'Day 4 reviews Weeks 124–125: hiring repair services and evaluating online purchases.',
      },
      vocab: [
        { en: 'parts and labor', ipa: '/pɑːrts ənd ˈleɪ.bɚ/', vi: 'linh kiện và tiền công', example: 'The estimate covers both parts and labor.', exampleVi: 'Báo giá đã bao gồm cả linh kiện và tiền công.' },
        { en: 'value for money', ipa: '/ˈvæl.juː fɔːr ˈmʌn.i/', vi: 'đáng tiền', example: 'Overall, it is great value for money.', exampleVi: 'Nhìn chung rất đáng tiền.' },
      ],
      patterns: [
        {
          en: 'Before the technician starts, ask for a [written estimate], and test it out before paying the [invoice].',
          vi: 'Trước khi thợ bắt đầu, hãy xin [báo giá bằng văn bản] và chạy thử trước khi thanh toán [hóa đơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'plumber · invoice · sturdy',
          ipa: '/ˈplʌm.ɚ · ˈɪn.vɔɪs · ˈstɜːr.di/',
          tip: { vi: 'Âm "b" câm trong plumber; nhấn âm đầu trong invoice và sturdy.', en: 'Silent "b" in plumber; stress first syllable in invoice and sturdy.' },
          example: 'plumber · invoice · sturdy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you end up replacing your kitchen faucet or repairing it?' },
        { speaker: 'B', text: 'I ordered a new faucet online after checking the verified purchase reviews.' },
        { speaker: 'A', text: 'Nice! Did you install it yourself?' },
        { speaker: 'B', text: 'No, I hired a licensed plumber. He gave me a fair parts-and-labor estimate and a 90-day warranty.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and complete the 3 quiz questions.' },
      ],
      voicePromptEn: 'I bought a sturdy faucet online and hired a licensed plumber who gave me a fair parts-and-labor estimate.',
      voicePromptVi: 'Tôi đã mua một vòi nước chắc chắn trên mạng và thuê thợ sửa ống nước báo giá linh kiện và tiền công hợp lý.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp kỹ năng B1 Practical Life Skills!', en: 'Day 5: Putting all Module 4 skills together!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w126d4-q1',
            question: { vi: 'Người B đã làm gì với vòi nước bếp?', en: 'What did Speaker B do about the kitchen faucet?' },
            options: ['Painted it', 'Ordered a new one online', 'Left it leaking'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I ordered a new faucet online".', en: 'Ordered a new one online.' },
          },
          {
            id: 'w126d4-q2',
            question: { vi: 'Người B dựa vào đâu để chọn mua vòi nước?', en: 'How did Speaker B choose the faucet?' },
            options: ['TV commercials', 'Verified purchase reviews', 'A friend’s guess'],
            correctIndex: 1,
            explanation: { vi: 'Người B kiểm tra "verified purchase reviews".', en: 'Verified purchase reviews.' },
          },
          {
            id: 'w126d4-q3',
            question: { vi: 'Ai là người lắp đặt vòi nước mới?', en: 'Who installed the new faucet?' },
            options: ['Speaker B', 'A licensed plumber', 'The landlord'],
            correctIndex: 1,
            explanation: { vi: 'Người B thuê "a licensed plumber".', en: 'A licensed plumber.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cp11-integrated-fluency',
      title: { vi: 'Tổng hợp Checkpoint 11: Tự tin Xử lý Mọi Tình huống', en: 'Checkpoint 11 Synthesis: Real-Life Fluency' },
      subtitle: { vi: 'Kết nối đổi trả, hóa đơn, bị động & tường thuật trong 1 bài nói', en: 'Speak smoothly across all Module 4 topics' },
      goal: {
        vi: 'Trình bày một tình huống đời sống phức hợp có dùng câu bị động, tường thuật và từ vựng dịch vụ.',
        en: 'Deliver a 60-second synthesis combining Module 4 grammar and practical vocabulary.',
      },
      intro: {
        vi: 'Hãy ghép mọi kỹ năng từ Tuần 117 đến 125 vào một bài nói 60 giây trôi chảy để chuẩn bị cho Speed Drill và Role-play cuối khóa!',
        en: 'Bring together Weeks 117–125 in a smooth 60-second talk before tomorrow’s final drills.',
      },
      vocab: [
        { en: 'peace of mind', ipa: '/piːs əv maɪnd/', vi: 'sự an tâm', example: 'Reading the fine print gives me peace of mind.', exampleVi: 'Đọc kỹ điều khoản giúp tôi thấy an tâm hơn.' },
      ],
      patterns: [
        {
          en: 'When [problem happened], I [checked terms / called support]. They told me [reported speech], and the issue was [passive].',
          vi: 'Khi [sự cố xảy ra], tôi [kiểm tra điều khoản / gọi hỗ trợ]. Họ bảo tôi [câu tường thuật], và vấn đề đã được [câu bị động].',
        },
      ],
      pronunciation: [
        {
          sound: 'peace of mind /piːs əv maɪnd/',
          ipa: '/piːs əv maɪnd/',
          tip: { vi: 'Nối mượt "peace-of": pí-sờv maind.', en: 'Link smoothly: pee-suhv mynd.' },
          example: 'peace of mind · all in all · value for money',
        },
      ],
      audioLines: [
        'Over the past nine weeks, I have learned how to handle real-life adulting tasks in English.',
        'When a product arrives defective, I politely ask to waive return fees with my receipt.',
        'I manage my budget with autopay, read the fine print before booking, and keep itemized receipts.',
        'I can also relay updates using reported speech and explain what is being repaired in passive voice.',
        'Knowing these practical phrases gives me real confidence and peace of mind.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và tự thu âm bài tổng kết 60 giây của bạn.', en: 'Listen twice and record your 60-second synthesis.' },
      ],
      voicePromptEn: 'Knowing how to check fine print, call support, and use passive voice gives me real peace of mind.',
      voicePromptVi: 'Biết cách kiểm tra điều khoản, gọi tổng đài hỗ trợ và dùng câu bị động giúp tôi thực sự an tâm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp Tuần 117–125!', en: 'Day 6: Checkpoint 11 Rapid-Fire Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week126-speed-drill',
      title: { vi: 'Phản xạ nhanh: Checkpoint 11 Tổng hợp', en: 'Speed Drill: Checkpoint 11 Challenge' },
      subtitle: { vi: '5 câu hỏi phản xạ nhanh quét toàn bộ Tuần 117–125', en: '5 rapid-fire prompts across Weeks 117–125' },
      goal: {
        vi: 'Phản xạ tức thì trong 4–5 giây với mọi chủ đề dịch vụ, tài chính, bị động và tường thuật.',
        en: 'Respond in 4–5 seconds across all Module 4 topics.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp Checkpoint 11! Trả lời dứt khoát và tự nhiên trong 4–5 giây mỗi câu.',
        en: 'Checkpoint 11 Speed Drill! Answer clearly within 4–5 seconds per prompt.',
      },
      vocab: [
        { en: 'sort out', ipa: '/sɔːrt aʊt/', vi: 'giải quyết ổn thỏa', example: 'We sorted out the billing error quickly.', exampleVi: 'Chúng tôi đã giải quyết nhanh sai sót hóa đơn.' },
      ],
      patterns: [
        {
          en: 'I would like to [sort this out] by [action].',
          vi: 'Tôi muốn [giải quyết việc này] bằng cách [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'sort out /sɔːrt aʊt/',
          ipa: '/sɔːrt aʊt/',
          tip: { vi: 'Nối /t/ sang "out": sór-taot.', en: 'Link /t/ into "out": sor-towt.' },
          example: 'sort out · autopay · warranty',
        },
      ],
      audioLines: [
        'How can we sort this out? Could you waive the late fee if I turn on autopay today?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp.', en: 'Complete all 5 Checkpoint 11 Speed Drill prompts.' },
      ],
      voicePromptEn: 'We sorted out the billing issue, and the refund has been approved.',
      voicePromptVi: 'Chúng tôi đã giải quyết xong vấn đề hóa đơn, và khoản hoàn tiền đã được phê duyệt.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Checkpoint 11!', en: 'Day 7: Checkpoint 11 Final Role-Play!' },
      speedDrill: [
        {
          id: 'w126-sd1',
          questionEn: 'Your new headphones are defective, and there is a restocking fee. What do you say?',
          questionVi: 'Tai nghe mới bị lỗi và nhân viên báo có phí nhập kho. Bạn nói sao?',
          responseSeconds: 5,
          modelAnswerEn: 'I understand your policy, however, they were defective out of the box. Could you waive the fee?',
          hintVi: 'Dùng "I understand..., however... waive the fee".',
        },
        {
          id: 'w126-sd2',
          questionEn: 'What documents do you need to file a medical or travel insurance claim?',
          questionVi: 'Bạn cần giấy tờ gì để nộp yêu cầu bồi thường bảo hiểm y tế/du lịch?',
          responseSeconds: 5,
          modelAnswerEn: 'You need itemized receipts, a medical or police report, and your policy number.',
          hintVi: 'Nhắc "itemized receipts" & "policy number".',
        },
        {
          id: 'w126-sd3',
          questionEn: 'Before booking a rental car, what two things should you check in the fine print?',
          questionVi: 'Trước khi thuê xe, bạn nên kiểm tra 2 điều gì trong điều khoản nhỏ?',
          responseSeconds: 5,
          modelAnswerEn: 'Check the security deposit and whether there is a mileage limit or cancellation fee.',
          hintVi: 'Dùng "security deposit", "mileage limit", "cancellation".',
        },
        {
          id: 'w126-sd4',
          questionEn: 'Report this: The plumber said, "I will arrive at 10 a.m."',
          questionVi: 'Tường thuật lại: Thợ sửa ống nước nói "Tôi sẽ đến lúc 10 giờ sáng."',
          responseSeconds: 4,
          modelAnswerEn: 'The plumber told me he would arrive at 10 a.m.',
          hintVi: 'Dùng "told me" và lùi "will" → "would".',
        },
        {
          id: 'w126-sd5',
          questionEn: 'Is your new desk worth buying? Give a quick review.',
          questionVi: 'Chiếc bàn mới của bạn có đáng mua không? Nhận xét nhanh nào.',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, it is super sturdy and great value for money, with only minor drawbacks.',
          hintVi: 'Dùng "sturdy" và "value for money".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week126-roleplay',
      title: { vi: 'Nhập vai Checkpoint 11: Giải quyết Sự cố Toàn diện', en: 'Checkpoint 11 Role-Play: Full Service Scenario' },
      subtitle: { vi: 'Hội thoại 8 lượt tổng hợp kỹ năng Tuần 117–125 cùng quản lý Jordan', en: '8-turn comprehensive role-play with Jordan' },
      goal: {
        vi: 'Vận dụng tổng hợp đổi trả, hóa đơn, bảo trì, bị động và tường thuật trong một tình huống thực tế.',
        en: 'Combine returns, billing, maintenance, passive voice, and reported speech in one conversation.',
      },
      intro: {
        vi: 'Bài kiểm tra thực hành cuối Module 4! Bạn trao đổi với quản lý dịch vụ Jordan để xử lý đồng thời một đơn hàng lỗi, hóa đơn bị tính nhầm và lịch thợ đến sửa.',
        en: 'Your Module 4 finale! Speak with service manager Jordan to resolve a defective delivery, a billing error, and a technician visit.',
      },
      vocab: [
        { en: 'take care of', ipa: '/teɪk ker ʌv/', vi: 'lo liệu, xử lý xong', example: 'Thank you for taking care of everything.', exampleVi: 'Cảm ơn bạn đã lo liệu xử lý mọi việc.' },
      ],
      patterns: [
        {
          en: 'Your agent told me [reported], and I want to confirm [passive] and whether [terms].',
          vi: 'Nhân viên bên bạn bảo tôi [tường thuật], và tôi muốn xác nhận [bị động] và liệu [điều khoản].',
        },
      ],
      pronunciation: [
        {
          sound: 'take care of /teɪk ker ʌv/',
          ipa: '/teɪk ker ʌv/',
          tip: { vi: 'Nối mượt "care-of": keơ-rờv.', en: 'Link smoothly: kair-uhv.' },
          example: 'take care of · approved · waived',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi there! I am Jordan, the service manager. How can I help sort things out today?' },
        { speaker: 'B', text: 'Hi Jordan. Yesterday, your agent told me my replacement order had been approved.' },
        { speaker: 'A', text: 'Let me check—yes, it has been shipped and you have a tracking number.' },
        { speaker: 'B', text: 'Great! Also, I noticed a late fee on my bill, so could you waive it if I enable autopay?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại tổng hợp với Jordan và tự chấm điểm.', en: 'Complete the 8-turn Checkpoint 11 role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'Your agent told me my replacement had been approved, and I would like to set up autopay so the late fee can be waived.',
      voicePromptVi: 'Nhân viên bên bạn bảo tôi đơn hàng thay thế đã được duyệt, và tôi muốn cài thanh toán tự động để được miễn phí trả chậm.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn thành Checkpoint 11! Sẵn sàng bước vào Module 5!', en: 'Congrats on completing Checkpoint 11! Ready for Module 5!' },
      rolePlay: {
        scenario: { vi: 'Làm việc với quản lý dịch vụ Jordan để chốt đơn đổi trả, miễn phí trễ hạn và lịch thợ sửa.', en: 'Comprehensive service call with manager Jordan covering a return, billing, and repair.' },
        partnerName: 'Jordan (Service Manager)',
        learnerRole: 'Customer resolving multiple service requests',
        lines: [
          { speaker: 'partner', en: 'Hello! I am Jordan, the service manager. What can I help you take care of today?', vi: 'Xin chào! Tôi là Jordan, quản lý dịch vụ. Hôm nay tôi có thể giúp bạn xử lý việc gì?' },
          { speaker: 'learner', en: 'Hi Jordan. My smart heater arrived defective, and your agent told me a replacement had been approved.', vi: 'Chào Jordan. Máy sưởi thông minh của tôi giao tới bị lỗi, và nhân viên bên bạn bảo tôi đơn đổi mới đã được duyệt.', hint: { vi: 'Kết hợp "defective", "told me" và "had been approved".', en: 'Combine defective, told me, and had been approved.' } },
          { speaker: 'partner', en: 'Yes, I see that! It has been shipped, and here is your tracking number. Anything else?', vi: 'Đúng rồi, tôi thấy trên hệ thống! Nó đã được gửi đi và đây là mã vận đơn. Còn gì nữa không?' },
          { speaker: 'learner', en: 'Thanks! Also, my monthly bill was higher than usual—could you waive the late fee if I turn on autopay?', vi: 'Cảm ơn! À, hóa đơn tháng của tôi cao hơn bình thường—bạn miễn phí trả chậm nếu tôi bật thanh toán tự động được không?', hint: { vi: 'Dùng "waive the late fee" và "autopay".', en: 'Mention waiving the late fee and autopay.' } },
          { speaker: 'partner', en: 'Sure, I will apply a credit for that fee and enroll you in autopay. Do you also need a technician for your old unit?', vi: 'Được chứ, tôi sẽ trừ lại khoản phí đó và bật autopay cho bạn. Bạn có cần thợ qua kiểm tra máy cũ không?' },
          { speaker: 'learner', en: 'Yes, please! Could you confirm the time window and whether the estimate covers parts and labor?', vi: 'Có ạ! Bạn xác nhận giúp tôi khung giờ thợ đến và liệu báo giá có gồm cả linh kiện lẫn tiền công không nhé?', hint: { vi: 'Dùng "time window", "estimate" và "parts and labor".', en: 'Ask about time window, estimate, and parts and labor.' } },
          { speaker: 'partner', en: 'The technician will come tomorrow between 9 and 11 a.m., and our 90-day workmanship warranty is included.', vi: 'Kỹ thuật viên sẽ đến ngày mai từ 9 đến 11 giờ sáng, và đã bao gồm bảo hành chất lượng 90 ngày.' },
          { speaker: 'learner', en: 'Perfect! Please email me the invoice and confirmation, and thank you for taking care of everything.', vi: 'Hoàn hảo! Vui lòng gửi email hóa đơn và xác nhận cho tôi, cảm ơn bạn đã lo liệu mọi việc.', hint: { vi: 'Xin "invoice", "confirmation" và cảm ơn.', en: 'Ask for the invoice and confirmation.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w126-c1', label: { vi: 'Vận dụng tổng hợp từ vựng Tuần 117–125', en: 'Integrated Module 4 vocabulary' }, description: { vi: 'Dùng trôi chảy defective, tracking number, waive, autopay, time window, parts and labor, invoice.', en: 'Used defective, tracking number, waive, autopay, time window, and invoice.' }, maxPoints: 5 },
        { id: 'w126-c2', label: { vi: 'Dùng chuẩn câu bị động & tường thuật', en: 'Accurate passive and reported speech' }, description: { vi: 'Kết hợp mượt mà told me ... had been approved, has been shipped, is included.', en: 'Combined reported speech and passive forms accurately.' }, maxPoints: 5 },
        { id: 'w126-c3', label: { vi: 'Ngữ điệu lịch sự, tự tin trình độ B1', en: 'Confident, polite B1 delivery' }, description: { vi: 'Trình bày mạch lạc, phát âm rõ từ khóa và giữ thái độ hợp tác.', en: 'Clear pronunciation, polite tone, and smooth conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_122_TO_126: LessonDay[] = [
  ...WEEK_122,
  ...WEEK_123,
  ...WEEK_124,
  ...WEEK_125,
  ...WEEK_126,
];
