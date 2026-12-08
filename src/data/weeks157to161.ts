import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_157 = buildWeekLessons({
  weekNumber: 157,
  level: 'Level A2→B1',
  weekTitleVi: 'Cụm động từ thông dụng (1): take off, give up, look into',
  weekTitleEn: 'Common Phrasal Verbs (1): take off, give up, look into',
  days: [
    {
      dayNumber: 1,
      slug: 'separable-phrasal-verbs-core',
      title: { vi: 'Cụm động từ tách được: take off, give up, pick up', en: 'Separable Phrasal Verbs: take off, give up, pick up' },
      subtitle: { vi: 'Vị trí tân ngữ với đại từ (take it off) & danh từ', en: 'Object placement with pronouns and nouns' },
      goal: {
        vi: 'Sử dụng đúng vị trí tân ngữ với cụm động từ tách được ở trình độ B1.',
        en: 'Place noun and pronoun objects accurately in separable phrasal verbs.',
      },
      intro: {
        vi: 'Ở trình độ B1, người bản xứ dùng cụm động từ (phrasal verbs) thay cho động từ đơn trang trọng. Với cụm tách được như "take off" hay "turn down", nếu tân ngữ là đại từ (it/them), bạn BẮT BUỘC đặt nó ở giữa: "turn it down", không nói "turn down it".',
        en: 'At B1 level, natural speakers prefer phrasal verbs over formal single verbs. With separable phrasal verbs, pronoun objects must go in the middle: "turn it down", never "turn down it".',
      },
      vocab: [
        { en: 'take off', ipa: '/teɪk ɔːf/', vi: 'cởi ra; cất cánh; khởi sắc nhanh', example: 'Please take your shoes off at the door.', exampleVi: 'Vui lòng cởi giày ở cửa nhé.' },
        { en: 'give up', ipa: '/ɡɪv ʌp/', vi: 'từ bỏ, bỏ cuộc', example: 'Do not give up on your English goal.', exampleVi: 'Đừng từ bỏ mục tiêu tiếng Anh của bạn.' },
        { en: 'pick up', ipa: '/pɪk ʌp/', vi: 'đón ai; nhặt lên; học lỏm nhanh', example: 'I will pick you up at the station at six.', exampleVi: 'Mình sẽ đón bạn ở ga lúc 6 giờ.' },
        { en: 'turn down', ipa: '/tɜːrn daʊn/', vi: 'vặn nhỏ xuống; từ chối lời mời/đề nghị', example: 'She turned down the job offer because of the commute.', exampleVi: 'Cô ấy từ chối lời mời làm việc vì quãng đường đi làm xa.' },
        { en: 'put off', ipa: '/pʊt ɔːf/', vi: 'trì hoãn', example: 'Stop putting it off and send the email today.', exampleVi: 'Đừng trì hoãn nữa và gửi email hôm nay đi.' },
      ],
      patterns: [
        {
          en: '[Verb] + [noun] + [particle] / [Verb] + [particle] + [noun]',
          vi: 'Danh từ đứng giữa hoặc sau đều được',
          note: { vi: 'Ví dụ: "turn down the volume" hoặc "turn the volume down".', en: 'Example: "turn down the volume" or "turn the volume down".' },
        },
        {
          en: '[Verb] + [it / them / him / her] + [particle]',
          vi: 'Đại từ bắt buộc đứng giữa động từ và tiểu từ',
          note: { vi: 'Luôn nói "pick it up", "turn it down", "put it off".', en: 'Always say "pick it up", "turn it down", "put it off".' },
        },
      ],
      pronunciation: [
        {
          sound: 'take off /teɪk ɔːf/ · pick up /pɪk ʌp/',
          ipa: '/teɪkɔːf · pɪkʌp/',
          tip: { vi: 'Nối phụ âm cuối sang nguyên âm đầu của tiểu từ và nhấn trọng âm nhẹ ở tiểu từ.', en: 'Link the final consonant into the particle and stress the particle slightly.' },
          example: 'take it off · pick it up · give it up',
        },
      ],
      audioLines: [
        'I almost gave up on learning guitar last year, but I kept practicing.',
        'My flight takes off at seven, so my brother is going to pick me up at five.',
        'The music was too loud, so I asked my roommate to turn it down.',
        'We cannot put this decision off any longer.',
      ],
      missionSteps: [
        { vi: 'Nghe và lặp lại 4 câu mẫu, chú ý nối âm ở "pick me up" và "turn it down".', en: 'Listen and repeat all 4 lines, focusing on linking.' },
        { vi: 'Tự đặt 2 câu dùng đại từ "it" kẹp giữa cụm động từ.', en: 'Create 2 sentences with "it" between verb and particle.' },
      ],
      voicePromptEn: 'I turned down the offer, picked up a new skill, and never gave it up.',
      voicePromptVi: 'Tôi đã từ chối lời đề nghị, học thêm kỹ năng mới và không bao giờ bỏ cuộc.',
      nextDayTeaser: { vi: 'Ngày 2: Cụm động từ giải quyết vấn đề: look into, figure out, sort out!', en: 'Day 2: Problem-solving phrasal verbs!' },
    },
    {
      dayNumber: 2,
      slug: 'problem-solving-phrasal-verbs',
      title: { vi: 'Giải quyết vấn đề: look into, figure out, sort out', en: 'Problem-Solving: look into, figure out, sort out' },
      subtitle: { vi: 'Tìm hiểu nguyên nhân và xử lý sự cố tự nhiên', en: 'Investigate issues and find solutions naturally' },
      goal: {
        vi: 'Nghe hiểu và dùng chuẩn các cụm động từ khi điều tra lỗi, tìm cách giải quyết.',
        en: 'Understand and use phrasal verbs for investigating and resolving issues.',
      },
      intro: {
        vi: 'Khi có trục trặc, thay vì nói "investigate" hay "solve", người bản xứ dùng "look into", "figure out", "find out", và "sort out".',
        en: 'When things go wrong, native speakers naturally reach for "look into", "figure out", "find out", and "sort out".',
      },
      vocab: [
        { en: 'look into', ipa: '/lʊk ˈɪn.tuː/', vi: 'xem xét, điều tra kỹ (không tách)', example: 'Support promised to look into the billing error.', exampleVi: 'Bộ phận hỗ trợ hứa sẽ xem xét lỗi thanh toán.' },
        { en: 'figure out', ipa: '/ˈfɪɡ.jɚ aʊt/', vi: 'tìm ra cách giải quyết, hiểu ra', example: 'We finally figured out why the app crashed.', exampleVi: 'Cuối cùng chúng tôi cũng tìm ra lý do ứng dụng bị sập.' },
        { en: 'find out', ipa: '/faɪnd aʊt/', vi: 'phát hiện ra, biết được thông tin', example: 'I just found out that the train is delayed.', exampleVi: 'Tôi vừa mới biết là chuyến tàu bị trễ.' },
        { en: 'sort out', ipa: '/sɔːrt aʊt/', vi: 'sắp xếp ổn thỏa, giải quyết xong', example: 'Let us sort out the seating plan before noon.', exampleVi: 'Hãy sắp xếp ổn thỏa sơ đồ chỗ ngồi trước trưa nhé.' },
        { en: 'check out', ipa: '/tʃek aʊt/', vi: 'kiểm tra thử; trả phòng khách sạn', example: 'Check out this new café around the corner.', exampleVi: 'Thử ghé quán cà phê mới ở góc phố này xem.' },
      ],
      patterns: [
        {
          en: 'I will look into [the issue] and get back to you.',
          vi: 'Tôi sẽ xem xét [vấn đề] và phản hồi lại bạn.',
        },
        {
          en: 'Did you figure out how to [fix it]?',
          vi: 'Bạn đã tìm ra cách [sửa nó] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'figure out /ˈfɪɡ.jɚ aʊt/ · sort out /sɔːrt aʊt/',
          ipa: '/ˈfɪɡjɚaʊt · sɔːrtaʊt/',
          tip: { vi: 'Âm /r/ ở cuối "figure" nối mượt sang "out"; âm /t/ ở "sort out" thành âm flap nhẹ /ɾ/ trong giọng Mỹ.', en: 'Link /r/ in "figure" into "out"; flap the /t/ in "sort out".' },
          example: 'figure it out · sort it out · find out',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Maya', text: 'Hey Ben, did you find out why our Wi-Fi keeps dropping?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Not yet, I am looking into it right now. The router firmware might be outdated.' },
        { speaker: 'A', speakerLabel: 'Maya', text: 'Let me know once you figure it out. We need to sort it out before the three o clock call.' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Sure thing. I will check out the provider status page too.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa Maya và Ben và làm bài tập Listening Quiz.', en: 'Listen to the dialogue and complete the Listening Quiz.' },
      ],
      voicePromptEn: 'I am looking into the issue and hope to figure it out before the meeting.',
      voicePromptVi: 'Tôi đang xem xét vấn đề và hy vọng sẽ tìm ra cách giải quyết trước cuộc họp.',
      nextDayTeaser: { vi: 'Ngày 3: Cụm động từ giao tiếp xã hội: get along, run into, catch up!', en: 'Day 3: Social phrasal verbs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w157d2-q1',
            question: { vi: 'Họ đang gặp sự cố gì?', en: 'What problem are they dealing with?' },
            options: ['A broken laptop screen', 'The Wi-Fi keeps dropping', 'A missed client call'],
            correctIndex: 1,
            explanation: { vi: 'Maya hỏi: "did you find out why our Wi-Fi keeps dropping?"', en: 'Maya asks why the Wi-Fi keeps dropping.' },
          },
          {
            id: 'w157d2-q2',
            question: { vi: 'Ben nghĩ nguyên nhân có thể là gì?', en: 'What does Ben think the cause might be?' },
            options: ['Outdated router firmware', 'Unpaid internet bill', 'Too many connected devices'],
            correctIndex: 0,
            explanation: { vi: 'Ben nói: "The router firmware might be outdated."', en: 'He mentions outdated router firmware.' },
          },
          {
            id: 'w157d2-q3',
            question: { vi: 'Họ cần giải quyết xong trước lúc mấy giờ?', en: 'By when do they need to sort it out?' },
            options: ['Before noon', 'Before the 3:00 call', 'Tomorrow morning'],
            correctIndex: 1,
            explanation: { vi: 'Maya nói: "before the three o clock call."', en: 'Before the 3 o clock call.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'social-phrasal-verbs',
      title: { vi: 'Giao tiếp & Quan hệ: get along, run into, catch up', en: 'Social Life: get along, run into, catch up' },
      subtitle: { vi: 'Kể chuyện gặp gỡ bạn cũ và hòa hợp với mọi người', en: 'Talk about friendships and unexpected meetings' },
      goal: {
        vi: 'Dùng tự nhiên các cụm động từ về mối quan hệ và gặp gỡ tình cờ.',
        en: 'Describe relationships and chance meetings naturally.',
      },
      intro: {
        vi: 'Muốn kể chuyện bạn bè tự nhiên như người bản xứ, bạn không thể thiếu "run into" (tình cờ gặp), "catch up with" (hàn huyên cập nhật tin tức), và "get along with" (hòa hợp).',
        en: 'For natural storytelling about friends, master "run into", "catch up with", and "get along with".',
      },
      vocab: [
        { en: 'get along with', ipa: '/ɡet əˈlɔːŋ wɪð/', vi: 'hòa hợp, hợp tính với', example: 'I get along really well with my new neighbors.', exampleVi: 'Tôi rất hợp tính với hàng xóm mới.' },
        { en: 'run into', ipa: '/rʌn ˈɪn.tuː/', vi: 'tình cờ gặp lại ai', example: 'Guess who I ran into at the grocery store!', exampleVi: 'Đoán xem tôi vừa tình cờ gặp ai ở siêu thị!' },
        { en: 'catch up with', ipa: '/kætʃ ʌp wɪð/', vi: 'hàn huyên, cập nhật tình hình với ai', example: 'Let us grab coffee soon and catch up.', exampleVi: 'Hôm nào đi cà phê hàn huyên nhé.' },
        { en: 'hang out', ipa: '/hæŋ aʊt/', vi: 'đi chơi, tụ tập thư giãn', example: 'We used to hang out at the park after class.', exampleVi: 'Chúng tôi từng hay tụ tập ở công viên sau giờ học.' },
        { en: 'fall out with', ipa: '/fɔːl aʊt wɪð/', vi: 'cãi nhau, giận dỗi với ai', example: 'They fell out over a small misunderstanding.', exampleVi: 'Họ giận nhau vì một hiểu lầm nhỏ.' },
      ],
      patterns: [
        {
          en: 'I ran into [an old friend] and we decided to catch up over [coffee].',
          vi: 'Tôi tình cờ gặp [một người bạn cũ] và chúng tôi quyết định ngồi hàn huyên bên [ly cà phê].',
        },
        {
          en: 'Do you get along well with [your teammates]?',
          vi: 'Bạn có hòa hợp với [đồng đội của mình] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'catch up /kætʃ ʌp/ · get along /ɡet əˈlɔːŋ/',
          ipa: '/kætʃʌp · ɡeɾəˈlɔːŋ/',
          tip: { vi: 'Nối /tʃ/ sang /ʌ/ trong "catch up"; biến /t/ thành âm vỗ nhẹ /ɾ/ trong "get along".', en: 'Link /tʃ/ into /ʌ/ in "catch up", and flap /t/ in "get along".' },
          example: 'catch up · get along · run into',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'You look happy today! Did something good happen?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Yes! I ran into my college roommate on the subway this morning.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'No way! Have you kept in touch?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Not really, so we are going to hang out this Friday and catch up over dinner.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'I ran into an old classmate yesterday, and we are meeting to catch up this weekend.',
      voicePromptVi: 'Hôm qua tôi tình cờ gặp một bạn học cũ, và cuối tuần này chúng tôi sẽ gặp để hàn huyên.',
      nextDayTeaser: { vi: 'Ngày 4: Sự cố & Hủy kế hoạch: break down, call off, hold up!', en: 'Day 4: Delays and cancellations!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w157d3-q1',
            question: { vi: 'Sam đã tình cờ gặp ai sáng nay?', en: 'Who did Sam run into this morning?' },
            options: ['His former boss', 'His college roommate', 'His neighbor'],
            correctIndex: 1,
            explanation: { vi: 'Sam nói: "I ran into my college roommate on the subway this morning."', en: 'He ran into his college roommate.' },
          },
          {
            id: 'w157d3-q2',
            question: { vi: 'Họ dự định làm gì vào thứ Sáu?', en: 'What are they planning to do this Friday?' },
            options: ['Catch up over dinner', 'Go to a concert', 'Play tennis'],
            correctIndex: 0,
            explanation: { vi: 'Sam nói: "hang out this Friday and catch up over dinner."', en: 'They will catch up over dinner.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'delays-and-cancellations-phrasal-verbs',
      title: { vi: 'Trục trặc & Thay đổi: break down, call off, hold up', en: 'Unexpected Changes: break down, call off, hold up' },
      subtitle: { vi: 'Kể lại tình huống kẹt xe, hỏng máy và hủy hẹn', en: 'Explain delays, breakdowns, and cancellations' },
      goal: {
        vi: 'Nghe và kể lại các tình huống bất ngờ bằng cụm động từ chính xác.',
        en: 'Report unexpected delays and cancellations accurately.',
      },
      intro: {
        vi: 'Cuộc sống luôn có biến cố: xe hỏng (break down), tắc đường làm kẹt (hold up), hay phải hủy sự kiện (call off). Cùng luyện nghe và phản hồi nhé!',
        en: 'Plans change fast: cars break down, traffic holds you up, and events get called off. Let us practice!',
      },
      vocab: [
        { en: 'break down', ipa: '/breɪk daʊn/', vi: 'hỏng hóc (xe cộ, máy móc)', example: 'My car broke down on the highway.', exampleVi: 'Xe của tôi bị hỏng trên đường cao tốc.' },
        { en: 'call off', ipa: '/kɔːl ɔːf/', vi: 'hủy bỏ (sự kiện, cuộc họp)', example: 'They called off the outdoor picnic due to rain.', exampleVi: 'Họ đã hủy buổi dã ngoại ngoài trời vì trời mưa.' },
        { en: 'hold up', ipa: '/hoʊld ʌp/', vi: 'làm chậm trễ, kẹt lại', example: 'Sorry I am late—heavy traffic held me up.', exampleVi: 'Xin lỗi tôi đến muộn—kẹt xe làm tôi bị chậm.' },
        { en: 'show up', ipa: '/ʃoʊ ʌp/', vi: 'xuất hiện, có mặt', example: 'Over fifty guests showed up for the workshop.', exampleVi: 'Hơn 50 khách đã có mặt tại buổi hội thảo.' },
        { en: 'turn out', ipa: '/tɜːrn aʊt/', vi: 'hóa ra là, kết quả là', example: 'The presentation turned out better than expected.', exampleVi: 'Bài thuyết trình hóa ra tốt hơn mong đợi.' },
      ],
      patterns: [
        {
          en: 'Sorry I am late—I got held up by [traffic / a client call].',
          vi: 'Xin lỗi tôi tới muộn—tôi bị kẹt lại vì [tắc đường / cuộc gọi với khách].',
        },
        {
          en: 'Even though [the weather was bad], the trip turned out [great].',
          vi: 'Mặc dù [thời tiết xấu], chuyến đi hóa ra lại [rất tuyệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'called off /kɔːld ɔːf/ · held up /held ʌp/',
          ipa: '/kɔːldɔːf · heldʌp/',
          tip: { vi: 'Nối phụ âm /d/ ở cuối quá khứ "called" và "held" sang nguyên âm của tiểu từ.', en: 'Link final /d/ in "called" and "held" smoothly to the particle.' },
          example: 'called off · held up · turned out',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Noah', text: 'Hey Claire, why did they call off the hiking trip?' },
        { speaker: 'B', speakerLabel: 'Claire', text: 'Two reasons: first, Mark got held up at the airport, and then the rental van broke down.' },
        { speaker: 'A', speakerLabel: 'Noah', text: 'Oh no! So did anyone else show up at the meeting point?' },
        { speaker: 'B', speakerLabel: 'Claire', text: 'Four of us did, and we grabbed brunch nearby instead. It actually turned out really fun!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and answer the quiz.' },
      ],
      voicePromptEn: 'The event was called off because our van broke down, but our backup plan turned out great.',
      voicePromptVi: 'Sự kiện bị hủy vì xe hỏng, nhưng kế hoạch dự phòng hóa ra lại rất tuyệt.',
      nextDayTeaser: { vi: 'Ngày 5: Kể câu chuyện 1 phút ghép ít nhất 6 cụm động từ!', en: 'Day 5: 1-minute story with 6+ phrasal verbs!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w157d4-q1',
            question: { vi: 'Điều gì xảy ra với chiếc xe thuê?', en: 'What happened to the rental van?' },
            options: ['It was stolen', 'It broke down', 'It got a parking ticket'],
            correctIndex: 1,
            explanation: { vi: 'Claire nói: "the rental van broke down."', en: 'The rental van broke down.' },
          },
          {
            id: 'w157d4-q2',
            question: { vi: 'Những người có mặt đã làm gì thay thế?', en: 'What did the people who showed up do instead?' },
            options: ['Went home immediately', 'Rented another van', 'Grabbed brunch nearby'],
            correctIndex: 2,
            explanation: { vi: 'Claire nói: "we grabbed brunch nearby instead."', en: 'They grabbed brunch nearby.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week157-story-consolidation',
      title: { vi: 'Tổng hợp: Kể chuyện 1 phút bằng Cụm động từ', en: 'Review: 1-Minute Phrasal Verb Story' },
      subtitle: { vi: 'Kết hợp cụm tách được & không tách được trôi chảy', en: 'Blend separable and inseparable phrasal verbs' },
      goal: {
        vi: 'Kể liền mạch 1 câu chuyện ngắn về một sự cố và cách giải quyết dùng 6+ cụm động từ.',
        en: 'Tell a cohesive 1-minute story using 6+ phrasal verbs.',
      },
      intro: {
        vi: 'Hôm nay bạn kết nối toàn bộ cụm động từ Tuần 157 thành một bài kể chuyện B1 mạch lạc.',
        en: 'Today you combine Week 157 phrasal verbs into a smooth B1 narrative.',
      },
      vocab: [
        { en: 'end up', ipa: '/end ʌp/', vi: 'cuối cùng lại (làm gì/ở đâu)', example: 'We ended up taking a taxi home.', exampleVi: 'Cuối cùng chúng tôi lại bắt taxi về nhà.' },
        { en: 'cheer up', ipa: '/tʃɪr ʌp/', vi: 'vui lên, cổ vũ ai vui lên', example: 'A hot coffee cheered everyone up.', exampleVi: 'Một ly cà phê nóng giúp mọi người vui lên.' },
      ],
      patterns: [
        {
          en: 'At first, [problem happened], so we had to [look into / sort out]... In the end, it turned out [fine].',
          vi: 'Ban đầu [sự cố xảy ra], nên chúng tôi phải [xem xét / giải quyết]... Cuối cùng mọi chuyện hóa ra [ổn thỏa].',
        },
      ],
      pronunciation: [
        {
          sound: 'end up /end ʌp/ · cheer up /tʃɪr ʌp/',
          ipa: '/endʌp · tʃɪrʌp/',
          tip: { vi: 'Giữ nhịp điệu tự nhiên khi kể chuỗi sự kiện liên tiếp.', en: 'Keep steady rhythm when linking a sequence of phrasal verbs.' },
          example: 'ended up · cheered us up · turned out',
        },
      ],
      audioLines: [
        'Last Saturday, my friends and I planned a beach trip, but things did not go smoothly.',
        'First, I got held up in traffic, and then we found out our car had broken down.',
        'We almost called off the whole day, but I told everyone not to give up.',
        'We looked into train schedules, figured out a quick route, and picked up snacks on the way.',
        'In the end, we showed up an hour late, but the trip turned out amazing!',
      ],
      missionSteps: [
        { vi: 'Nghe bài kể chuyện mẫu 2 lần.', en: 'Listen to the model story twice.' },
        { vi: 'Tự thu âm câu chuyện 60 giây của bạn dùng ít nhất 5 cụm động từ.', en: 'Record your 60-second story with at least 5 phrasal verbs.' },
      ],
      voicePromptEn: 'We got held up in traffic, figured out another route, and the trip turned out amazing.',
      voicePromptVi: 'Chúng tôi bị kẹt xe, tìm ra tuyến đường khác, và chuyến đi hóa ra lại rất tuyệt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ 4–5 giây với cụm động từ!', en: 'Day 6: Phrasal Verb Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week157-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cụm động từ đời sống', en: 'Speed Drill: Everyday Phrasal Verbs' },
      subtitle: { vi: 'Bật ngay cụm động từ đúng trong 4–5 giây', en: 'Respond with natural phrasal verbs in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tự động thay thế động từ đơn bằng cụm động từ tự nhiên.',
        en: 'Replace formal verbs with natural phrasal verbs automatically.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 câu hỏi tình huống, chú ý đặt đại từ "it/them" đúng vị trí!',
        en: 'Answer 5 quick situational prompts, placing pronoun objects accurately!',
      },
      vocab: [
        { en: 'look forward to', ipa: '/lʊk ˈfɔːr.wɚd tuː/', vi: 'mong chờ (cộng V-ing)', example: 'I look forward to seeing you.', exampleVi: 'Tôi rất mong được gặp bạn.' },
      ],
      patterns: [
        {
          en: 'I will [look into it / sort it out / pick you up]...',
          vi: 'Tôi sẽ [xem xét nó / giải quyết nó / đón bạn]...',
        },
      ],
      pronunciation: [
        {
          sound: 'sort it out · turn it down · figure it out',
          ipa: '/sɔːrɾɪɾaʊt/',
          tip: { vi: 'Nối mượt cả 3 từ thành một cụm nhịp nhàng.', en: 'Link all three words smoothly as one rhythm unit.' },
          example: 'sort it out · turn it down · figure it out',
        },
      ],
      audioLines: [
        'Can you investigate this issue? Yes, I will look into it right away!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I will look into it, sort it out quickly, and never give up.',
      voicePromptVi: 'Tôi sẽ xem xét nó, giải quyết nhanh chóng và không bao giờ bỏ cuộc.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý sự cố cuối tuần cùng bạn thân!', en: 'Day 7: Role-play sorting out a weekend mishap!' },
      speedDrill: [
        {
          id: 'w157-sd1',
          questionEn: 'The TV is way too loud. What do you ask your roommate to do?',
          questionVi: 'Ti vi ồn quá. Bạn bảo bạn cùng phòng làm gì? (dùng đại từ "it")',
          responseSeconds: 4,
          modelAnswerEn: 'Could you please turn it down a bit?',
          hintVi: 'Dùng "turn it down".',
        },
        {
          id: 'w157-sd2',
          questionEn: 'A customer reports an error. How do you reassure them?',
          questionVi: 'Khách hàng báo lỗi. Bạn trấn an họ thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I am so sorry—I will look into it right away and sort it out.',
          hintVi: 'Dùng "look into it" hoặc "sort it out".',
        },
        {
          id: 'w157-sd3',
          questionEn: 'Why were you twenty minutes late to dinner?',
          questionVi: 'Tại sao bạn đến ăn tối muộn 20 phút?',
          responseSeconds: 4,
          modelAnswerEn: 'Sorry! Heavy traffic held me up on the bridge.',
          hintVi: 'Dùng "held me up".',
        },
        {
          id: 'w157-sd4',
          questionEn: 'Did you accept that extra part-time job offer?',
          questionVi: 'Bạn có nhận lời mời làm thêm đó không?',
          responseSeconds: 5,
          modelAnswerEn: 'No, I turned it down because I did not want to put off my studies.',
          hintVi: 'Dùng "turned it down" hoặc "put off".',
        },
        {
          id: 'w157-sd5',
          questionEn: 'Who did you unexpectedly see at the mall yesterday?',
          questionVi: 'Hôm qua bạn tình cờ gặp ai ở trung tâm thương mại?',
          responseSeconds: 5,
          modelAnswerEn: 'I ran into my high school friend and we caught up over coffee.',
          hintVi: 'Dùng "ran into" và "caught up".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week157-roleplay',
      title: { vi: 'Nhập vai: Xử lý sự cố chuyến đi cùng Alex', en: 'Role-Play: Sorting Out Trip Hiccups with Alex' },
      subtitle: { vi: 'Ứng dụng linh hoạt cụm động từ trong hội thoại 8 lượt', en: 'Use phrasal verbs naturally in an 8-turn conversation' },
      goal: {
        vi: 'Giao tiếp tự nhiên 8 lượt về kế hoạch bị trễ và cách xoay xở giải quyết.',
        en: 'Complete an 8-turn conversation about handling travel delays.',
      },
      intro: {
        vi: 'Bạn và Alex đang chuẩn bị đón xe đi dã ngoại thì gặp trục trặc. Hãy dùng cụm động từ Tuần 157 để trao đổi và xử lý tình huống!',
        en: 'You and Alex are heading out for a weekend trip when things go sideways. Use Week 157 phrasal verbs to sort it out!',
      },
      vocab: [
        { en: 'backup plan', ipa: '/ˈbæk.ʌp plæn/', vi: 'kế hoạch dự phòng', example: 'Luckily we had a backup plan.', exampleVi: 'May mắn là chúng tôi có kế hoạch dự phòng.' },
      ],
      patterns: [
        {
          en: 'Do not worry, we will [figure it out / sort it out] together.',
          vi: 'Đừng lo, chúng ta sẽ [tìm ra cách / giải quyết ổn thỏa] cùng nhau.',
        },
      ],
      pronunciation: [
        {
          sound: 'Connected phrasal verbs in fast speech',
          ipa: '/ˈfɪɡjɚ ɪt aʊt/',
          tip: { vi: 'Giữ ngữ điệu trấn an, tích cực khi nói chuyện với bạn đồng hành.', en: 'Keep an upbeat, reassuring tone with your travel partner.' },
          example: 'held up · look into it · turned out',
        },
      ],
      audioLines: [
        'We got held up at the station, but we figured out a backup plan and everything turned out fine.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Alex và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'I got held up in traffic, so let us look into the next train and sort this out.',
      voicePromptVi: 'Mình bị kẹt xe rồi, nên hãy xem chuyến tàu tiếp theo và giải quyết chuyện này nhé.',
      nextDayTeaser: { vi: 'Tuần 158: Cụm động từ công sở (2): follow up, carry out, put off!', en: 'Week 158: Workplace Phrasal Verbs!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện cho bạn đồng hành Alex khi chuyến xe buýt bị trễ và cần đổi kế hoạch.', en: 'Phone call with travel buddy Alex when the bus is delayed.' },
        partnerName: 'Alex',
        learnerRole: 'Bạn đồng hành (Travel Buddy)',
        lines: [
          { speaker: 'partner', en: 'Hey! I just showed up at the bus terminal, and they said our 9 a.m. bus broke down.', vi: 'Này! Mình vừa ra bến xe, họ bảo xe buýt 9 giờ bị hỏng rồi.' },
          { speaker: 'learner', en: 'Oh no! Wait—did they call off the route completely, or are they sending another bus?', vi: 'Ôi không! Khoan đã—họ hủy hẳn tuyến đó hay đang điều xe khác tới vậy?', hint: { vi: 'Dùng "call off".', en: 'Use "call off".' } },
          { speaker: 'partner', en: 'They are looking into a replacement, so we might be held up for an hour. Should we give up on the beach?', vi: 'Họ đang tìm xe thay thế, nên có thể bị trễ 1 tiếng. Hay mình bỏ đi biển luôn?' },
          { speaker: 'learner', en: 'Do not give up yet! Let me check out the train schedule and figure out if we can take the express train instead.', vi: 'Đừng bỏ cuộc vội! Để mình xem lịch tàu xem mình có đi tàu nhanh thay thế được không.', hint: { vi: 'Dùng "give up", "check out" và "figure out".', en: 'Use "give up", "check out", and "figure out".' } },
          { speaker: 'partner', en: 'Awesome idea! Also, guess who I just ran into while waiting here—my cousin Mia!', vi: 'Ý hay đó! À đoán xem mình vừa tình cờ gặp ai lúc đứng chờ ở đây—chị họ Mia của mình!' },
          { speaker: 'learner', en: 'No way! Tell her to join us so we can all catch up on the train.', vi: 'Thật á! Rủ chị ấy đi cùng luôn để mọi người hàn huyên trên tàu nhé.', hint: { vi: 'Dùng "catch up".', en: 'Use "catch up".' } },
          { speaker: 'partner', en: 'She is in! By the way, did you pick up the sunscreen and snacks?', vi: 'Chị ấy đồng ý rồi! À mà bạn đã mua kem chống nắng với đồ ăn vặt chưa?' },
          { speaker: 'learner', en: 'Yes, I picked them up this morning! See you at Platform 2—this trip is going to turn out great!', vi: 'Rồi, mình mua hết sáng nay rồi! Hẹn ở sân ga số 2 nhé—chuyến này chắc chắn sẽ rất tuyệt!', hint: { vi: 'Dùng "picked them up" (tách đại từ) và "turn out".', en: 'Use "picked them up" and "turn out".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w157-c1', label: { vi: 'Đặt đúng vị trí đại từ trong cụm tách được', en: 'Accurate pronoun placement in separable verbs' }, description: { vi: 'Nói "picked them up" đúng thay vì "picked up them".', en: 'Said "picked them up" accurately.' }, maxPoints: 5 },
        { id: 'w157-c2', label: { vi: 'Dùng đa dạng cụm động từ Tuần 157', en: 'Used varied Week 157 phrasal verbs' }, description: { vi: 'Dùng tự nhiên call off, give up, figure out, catch up, turn out.', en: 'Naturally integrated target phrasal verbs.' }, maxPoints: 5 },
        { id: 'w157-c3', label: { vi: 'Nối âm mượt mà giữa động từ và tiểu từ', en: 'Smooth linking between verb and particle' }, description: { vi: 'Nối âm tự nhiên và giữ ngữ điệu tự tin.', en: 'Smooth linking and confident intonation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_158 = buildWeekLessons({
  weekNumber: 158,
  level: 'Level A2→B1',
  weekTitleVi: 'Cụm động từ công sở (2): follow up, carry out, put off',
  weekTitleEn: 'Workplace Phrasal Verbs (2): follow up, carry out, put off',
  days: [
    {
      dayNumber: 1,
      slug: 'task-execution-phrasal-verbs',
      title: { vi: 'Thực thi công việc: carry out, wrap up, hand in', en: 'Getting Work Done: carry out, wrap up, hand in' },
      subtitle: { vi: 'Báo cáo tiến độ và hoàn tất đầu việc chuyên nghiệp', en: 'Report progress and wrap up tasks professionally' },
      goal: {
        vi: 'Dùng cụm động từ công sở chuẩn B1 để nói về việc thực hiện, nộp bài và kết thúc dự án.',
        en: 'Use workplace phrasal verbs for executing, submitting, and finishing tasks.',
      },
      intro: {
        vi: 'Trong email và họp nhóm quốc tế, người bản xứ ít nói "execute a survey" mà nói "carry out a survey", ít nói "finish the meeting" mà nói "wrap up the meeting".',
        en: 'In modern workplaces, speakers say "carry out a survey" and "wrap up the meeting" instead of overly stiff textbook verbs.',
      },
      vocab: [
        { en: 'carry out', ipa: '/ˈker.i aʊt/', vi: 'tiến hành, thực hiện (kế hoạch, khảo sát)', example: 'Our team will carry out user interviews next week.', exampleVi: 'Nhóm chúng tôi sẽ tiến hành phỏng vấn người dùng vào tuần tới.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'kết thúc, hoàn tất gọn gàng', example: 'Let us wrap up the meeting five minutes early.', exampleVi: 'Hãy kết thúc cuộc họp sớm 5 phút nhé.' },
        { en: 'hand in', ipa: '/hænd ɪn/', vi: 'nộp (báo cáo, bài tập)', example: 'Please hand in your expense report by Friday.', exampleVi: 'Vui lòng nộp báo cáo chi phí trước thứ Sáu.' },
        { en: 'catch up on', ipa: '/kætʃ ʌp ɑːn/', vi: 'làm bù cho kịp (việc tồn đọng)', example: 'I spent Monday morning catching up on emails.', exampleVi: 'Tôi dành sáng thứ Hai để xử lý bù các email tồn đọng.' },
        { en: 'fall behind', ipa: '/fɔːl bɪˈhaɪnd/', vi: 'bị tụt lại, trễ tiến độ', example: 'If we wait any longer, we will fall behind schedule.', exampleVi: 'Nếu chờ thêm nữa, chúng ta sẽ bị trễ tiến độ.' },
      ],
      patterns: [
        {
          en: 'We need to carry out [a test] before we wrap up [the sprint].',
          vi: 'Chúng ta cần tiến hành [kiểm thử] trước khi kết thúc [giai đoạn này].',
        },
        {
          en: 'I am catching up on [emails] so I do not fall behind.',
          vi: 'Tôi đang làm bù [email] để không bị trễ tiến độ.',
        },
      ],
      pronunciation: [
        {
          sound: 'carry out /ˈker.i aʊt/ · wrap up /ræp ʌp/',
          ipa: '/ˈkeri.aʊt · ræpʌp/',
          tip: { vi: 'Âm "w" trong "wrap" hoàn toàn câm, đọc là /ræp/ và nối /p/ sang /ʌ/ thành /ræpʌp/.', en: 'The "w" in "wrap" is silent; link /p/ smoothly into "up".' },
          example: 'wrap it up · carry it out · hand it in',
        },
      ],
      audioLines: [
        'After my vacation, I needed two hours just to catch up on unread messages.',
        'We carried out a quick customer survey and handed in the summary yesterday.',
        'If we do not fall behind this week, we can wrap up the whole project on Thursday.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và đọc to theo tốc độ tự nhiên.', en: 'Listen to the 3 lines and read aloud naturally.' },
      ],
      voicePromptEn: 'I am catching up on emails today so we can wrap up the report before Friday.',
      voicePromptVi: 'Hôm nay tôi đang xử lý bù email để kịp hoàn tất báo cáo trước thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 2: Họp hành & theo dõi: follow up, bring up, go over!', en: 'Day 2: Meetings and follow-ups!' },
    },
    {
      dayNumber: 2,
      slug: 'meetings-and-followups',
      title: { vi: 'Họp & Trao đổi: follow up, bring up, go over', en: 'Meetings: follow up, bring up, go over' },
      subtitle: { vi: 'Nêu ý kiến, rà soát tài liệu và theo dõi sau họp', en: 'Raise points, review docs, and follow up' },
      goal: {
        vi: 'Nghe hiểu các cụm động từ cốt lõi trong cuộc họp và dùng để dẫn dắt thảo luận.',
        en: 'Understand and use core meeting phrasal verbs.',
      },
      intro: {
        vi: 'Bốn cụm "đinh" cho mọi cuộc họp tiếng Anh: bring up (nêu ra vấn đề), point out (chỉ ra), go over (rà soát lại), và follow up (nhắc/theo dõi sau họp).',
        en: 'Four essential meeting phrasal verbs: bring up, point out, go over, and follow up.',
      },
      vocab: [
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'theo dõi tiếp, nhắc lại sau đó', example: 'I will follow up with the client tomorrow morning.', exampleVi: 'Tôi sẽ liên hệ theo dõi lại với khách hàng sáng mai.' },
        { en: 'bring up', ipa: '/brɪŋ ʌp/', vi: 'đề cập, nêu ra (một chủ đề)', example: 'Thanks for bringing up the budget question.', exampleVi: 'Cảm ơn bạn đã nêu ra câu hỏi về ngân sách.' },
        { en: 'point out', ipa: '/pɔɪnt aʊt/', vi: 'chỉ ra (chi tiết quan trọng)', example: 'She pointed out a typo on slide three.', exampleVi: 'Cô ấy chỉ ra một lỗi đánh máy ở trang chiếu số 3.' },
        { en: 'go over', ipa: '/ɡoʊ ˈoʊ.vɚ/', vi: 'rà soát, xem lại kỹ', example: 'Let us go over the timeline one more time.', exampleVi: 'Hãy rà soát lại mốc thời gian một lần nữa nhé.' },
        { en: 'fill someone in', ipa: '/fɪl ˈsʌm.wʌn ɪn/', vi: 'cập nhật thông tin cho ai (vừa vắng mặt)', example: 'Could you fill me in on what I missed?', exampleVi: 'Bạn cập nhật giúp tôi những gì tôi bỏ lỡ được không?' },
      ],
      patterns: [
        {
          en: 'I would like to bring up [one concern] before we wrap up.',
          vi: 'Tôi muốn nêu ra [một băn khoăn] trước khi chúng ta kết thúc.',
        },
        {
          en: 'Let me follow up with [you] after we go over [the numbers].',
          vi: 'Để tôi theo dõi lại với [bạn] sau khi chúng ta rà soát [các con số].',
        },
      ],
      pronunciation: [
        {
          sound: 'follow up /ˈfɑː.loʊ ʌp/ · go over /ɡoʊ ˈoʊ.vɚ/',
          ipa: '/ˈfɑːloʊʷʌp · ɡoʊʷˈoʊvɚ/',
          tip: { vi: 'Khi từ kết thúc bằng nguyên âm tròn /oʊ/ gặp nguyên âm sau, thêm âm lướt /w/ nhẹ để nối mượt.', en: 'Use a gentle /w/ glide between /oʊ/ and the following vowel.' },
          example: 'follow up · go over · point out',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Liam', text: 'Hey Nadia, sorry I missed the morning sync. Can you fill me in?' },
        { speaker: 'B', speakerLabel: 'Nadia', text: 'Sure! We went over the Q3 launch slides, and Mia pointed out a small pricing error.' },
        { speaker: 'A', speakerLabel: 'Liam', text: 'Good catch. Did anyone bring up the shipping delay?' },
        { speaker: 'B', speakerLabel: 'Nadia', text: 'Yes, David did. He is going to follow up with the warehouse team this afternoon.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and complete the Listening Quiz.' },
      ],
      voicePromptEn: 'Let us go over the plan together, and I will follow up with the vendor later.',
      voicePromptVi: 'Hãy cùng rà soát kế hoạch, và tôi sẽ theo dõi lại với nhà cung cấp sau.',
      nextDayTeaser: { vi: 'Ngày 3: Áp lực & Hỗ trợ: take on, step in, burn out!', en: 'Day 3: Workload and team support!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w158d2-q1',
            question: { vi: 'Mia đã chỉ ra điều gì trong buổi họp?', en: 'What did Mia point out in the meeting?' },
            options: ['A shipping delay', 'A small pricing error', 'A missing slide'],
            correctIndex: 1,
            explanation: { vi: 'Nadia nói: "Mia pointed out a small pricing error."', en: 'Mia pointed out a pricing error.' },
          },
          {
            id: 'w158d2-q2',
            question: { vi: 'Ai sẽ theo dõi lại với đội kho bãi chiều nay?', en: 'Who will follow up with the warehouse team?' },
            options: ['Liam', 'Nadia', 'David'],
            correctIndex: 2,
            explanation: { vi: 'Nadia nói: "David did. He is going to follow up with the warehouse team."', en: 'David will follow up with them.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'workload-and-support',
      title: { vi: 'Khối lượng việc & Hỗ trợ: take on, step in, burn out', en: 'Workload & Support: take on, step in, burn out' },
      subtitle: { vi: 'Nhận thêm việc, hỗ trợ đồng đội và tránh kiệt sức', en: 'Manage tasks, help teammates, and avoid burnout' },
      goal: {
        vi: 'Thảo luận về khối lượng công việc và đề nghị hỗ trợ đồng nghiệp bằng ngôn ngữ tự nhiên.',
        en: 'Discuss workload and offer support using natural phrasal verbs.',
      },
      intro: {
        vi: 'Khi nói về áp lực công việc, "take on too much" (ôm đồm quá nhiều) và "burn out" (kiệt sức) là hai cụm cực kỳ phổ biến ở môi trường B1.',
        en: 'When discussing workload, "take on too much" and "burn out" are essential B1 expressions.',
      },
      vocab: [
        { en: 'take on', ipa: '/teɪk ɑːn/', vi: 'đảm nhận, nhận thêm (trách nhiệm)', example: 'Do not take on more tasks than you can handle.', exampleVi: 'Đừng ôm đồm nhiều việc hơn khả năng xử lý.' },
        { en: 'step in', ipa: '/step ɪn/', vi: 'nhảy vào hỗ trợ, can thiệp kịp lúc', example: 'Thank you for stepping in while I was sick.', exampleVi: 'Cảm ơn bạn đã vào hỗ trợ lúc tôi bị ốm.' },
        { en: 'back up', ipa: '/bæk ʌp/', vi: 'hỗ trợ, sao lưu dữ liệu', example: 'Remember to back up your files before updating.', exampleVi: 'Nhớ sao lưu tệp trước khi cập nhật nhé.' },
        { en: 'burn out', ipa: '/bɜːrn aʊt/', vi: 'kiệt sức vì làm việc quá tải', example: 'Working every weekend will make you burn out.', exampleVi: 'Làm việc mọi cuối tuần sẽ khiến bạn kiệt sức.' },
        { en: 'cut back on', ipa: '/kʌt bæk ɑːn/', vi: 'cắt giảm bớt', example: 'Our department is trying to cut back on unnecessary meetings.', exampleVi: 'Phòng chúng tôi đang cố cắt giảm các cuộc họp không cần thiết.' },
      ],
      patterns: [
        {
          en: 'I can step in and help if you have taken on too much.',
          vi: 'Tôi có thể vào hỗ trợ nếu bạn đang ôm đồm quá nhiều việc.',
        },
        {
          en: 'We should cut back on [overtime] so nobody burns out.',
          vi: 'Chúng ta nên cắt giảm [làm thêm giờ] để không ai bị kiệt sức.',
        },
      ],
      pronunciation: [
        {
          sound: 'step in /step ɪn/ · burn out /bɜːrn aʊt/',
          ipa: '/stepɪn · bɜːrnaʊt/',
          tip: { vi: 'Nối phụ âm cuối /p/ và /n/ sang nguyên âm đầu của tiểu từ.', en: 'Link final /p/ and /n/ into the following vowels.' },
          example: 'step in · burn out · cut back on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'You look exhausted, Leo. Have you taken on too many clients this month?' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'Honestly, yes. I am worried I might burn out if I keep working until nine every night.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Let me step in and take two of your smaller accounts. Also, we can cut back on internal check-ins.' },
        { speaker: 'B', speakerLabel: 'Leo', text: 'That would be a huge relief. Thanks for backing me up!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'I took on too much this week, so I am glad my teammate stepped in to back me up.',
      voicePromptVi: 'Tuần này tôi nhận nhiều việc quá, nên rất vui vì đồng đội đã vào hỗ trợ.',
      nextDayTeaser: { vi: 'Ngày 4: Triển khai dự án: set up, roll out, take over!', en: 'Day 4: Project rollouts and transitions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w158d3-q1',
            question: { vi: 'Tại sao Leo lo lắng mình có thể bị kiệt sức (burn out)?', en: 'Why is Leo worried he might burn out?' },
            options: ['He took on too many clients and works until 9 p.m.', 'His computer crashed without a backup', 'He has too many internal meetings'],
            correctIndex: 0,
            explanation: { vi: 'Leo nhận quá nhiều khách hàng và làm đến 9 giờ tối mỗi ngày.', en: 'He took on too many clients and works until nine.' },
          },
          {
            id: 'w158d3-q2',
            question: { vi: 'Hannah đề nghị giúp bằng cách nào?', en: 'How does Hannah offer to help?' },
            options: ['Taking two of his smaller accounts', 'Hiring a new assistant', 'Canceling all client calls'],
            correctIndex: 0,
            explanation: { vi: 'Hannah nói: "Let me step in and take two of your smaller accounts."', en: 'She offers to take two smaller accounts.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'projects-and-transitions',
      title: { vi: 'Triển khai & Chuyển giao: set up, roll out, take over', en: 'Projects & Transitions: set up, roll out, take over' },
      subtitle: { vi: 'Nói về ra mắt sản phẩm mới và bàn giao vai trò', en: 'Talk about launches, phase-outs, and handovers' },
      goal: {
        vi: 'Hiểu và dùng chính xác các cụm động từ khi ra mắt tính năng hoặc bàn giao công việc.',
        en: 'Use phrasal verbs for launches, phase-outs, and role handovers.',
      },
      intro: {
        vi: 'Trong công ty công nghệ hay kinh doanh, bạn sẽ nghe thường xuyên: "set up" (thiết lập), "roll out" (triển khai rộng rãi), "phase out" (ngừng dần), và "take over" (tiếp quản).',
        en: 'In business and tech, you constantly hear "set up", "roll out", "phase out", and "take over".',
      },
      vocab: [
        { en: 'set up', ipa: '/set ʌp/', vi: 'thiết lập, cài đặt, sắp xếp', example: 'IT helped me set up my new laptop.', exampleVi: 'Bộ phận IT đã giúp tôi cài đặt máy tính mới.' },
        { en: 'roll out', ipa: '/roʊl aʊt/', vi: 'tung ra, triển khai (sản phẩm/chính sách)', example: 'We will roll out the update in three regions.', exampleVi: 'Chúng tôi sẽ triển khai bản cập nhật ở ba khu vực.' },
        { en: 'phase out', ipa: '/feɪz aʊt/', vi: 'loại bỏ dần, ngừng sử dụng dần', example: 'The company is phasing out paper invoices.', exampleVi: 'Công ty đang bỏ dần hóa đơn giấy.' },
        { en: 'take over', ipa: '/teɪk ˈoʊ.vɚ/', vi: 'tiếp quản, đảm nhận thay ai', example: 'Sara will take over the project while Ben is away.', exampleVi: 'Sara sẽ tiếp quản dự án trong lúc Ben đi vắng.' },
        { en: 'stand out', ipa: '/stænd aʊt/', vi: 'nổi bật hẳn lên', example: 'Her design really stood out from the rest.', exampleVi: 'Thiết kế của cô ấy thực sự nổi bật hơn hẳn.' },
      ],
      patterns: [
        {
          en: 'We are rolling out [the new system] and phasing out [the old one].',
          vi: 'Chúng tôi đang triển khai [hệ thống mới] và bỏ dần [hệ thống cũ].',
        },
        {
          en: '[Name] will take over [the role] starting next Monday.',
          vi: '[Tên] sẽ tiếp quản [vai trò] bắt đầu từ thứ Hai tới.',
        },
      ],
      pronunciation: [
        {
          sound: 'phase out /feɪz aʊt/ · roll out /roʊl aʊt/',
          ipa: '/feɪzaʊt · roʊlaʊt/',
          tip: { vi: 'Âm /z/ cuối "phase" rung rõ và nối sang "out".', en: 'Voice the /z/ in "phase" clearly as it links to "out".' },
          example: 'phase it out · roll it out · set it up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Owen', text: 'Are we ready to roll out the new booking portal next week?' },
        { speaker: 'B', speakerLabel: 'Grace', text: 'Almost! Tech support just finished setting up the payment gateway.' },
        { speaker: 'A', speakerLabel: 'Owen', text: 'Great. When are we phasing out the old form?' },
        { speaker: 'B', speakerLabel: 'Grace', text: 'At the end of the month. By the way, I am taking over the training sessions starting Monday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and answer the Listening Quiz.' },
      ],
      voicePromptEn: 'We are rolling out the new portal next week and phasing out the old form.',
      voicePromptVi: 'Chúng tôi sẽ triển khai cổng đặt chỗ mới vào tuần tới và bỏ dần biểu mẫu cũ.',
      nextDayTeaser: { vi: 'Ngày 5: Báo cáo tiến độ công việc 1 phút chuẩn B1!', en: 'Day 5: 1-minute B1 project status update!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w158d4-q1',
            question: { vi: 'Bộ phận kỹ thuật vừa cài đặt xong phần nào?', en: 'What did tech support just finish setting up?' },
            options: ['The training room', 'The payment gateway', 'The old booking form'],
            correctIndex: 1,
            explanation: { vi: 'Grace nói: "finished setting up the payment gateway."', en: 'They set up the payment gateway.' },
          },
          {
            id: 'w158d4-q2',
            question: { vi: 'Khi nào họ sẽ ngừng hẳn biểu mẫu cũ?', en: 'When are they phasing out the old form?' },
            options: ['Next Monday', 'Next week', 'At the end of the month'],
            correctIndex: 2,
            explanation: { vi: 'Grace nói: "At the end of the month."', en: 'At the end of the month.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week158-status-update',
      title: { vi: 'Tổng hợp: Báo cáo tiến độ dự án 1 phút', en: 'Review: 1-Minute Project Status Update' },
      subtitle: { vi: 'Trình bày tiến độ, rủi ro và bước tiếp theo mạch lạc', en: 'Present progress, blockers, and next steps clearly' },
      goal: {
        vi: 'Trình bày báo cáo cập nhật công việc 1 phút dùng cụm động từ công sở Tuần 158.',
        en: 'Deliver a 1-minute project update using Week 158 phrasal verbs.',
      },
      intro: {
        vi: 'Ghép các cụm từ công sở tuần này thành một bản cập nhật nhanh chuyên nghiệp như trong buổi họp đầu tuần.',
        en: 'Combine this week’s workplace phrasal verbs into a crisp stand-up update.',
      },
      vocab: [
        { en: 'on track', ipa: '/ɑːn træk/', vi: 'đúng tiến độ', example: 'Everything is on track for Friday.', exampleVi: 'Mọi thứ đều đúng tiến độ cho thứ Sáu.' },
      ],
      patterns: [
        {
          en: 'This week we carried out..., went over..., and we are ready to roll out... Next, I will follow up with...',
          vi: 'Tuần này chúng tôi đã tiến hành..., rà soát..., và sẵn sàng triển khai... Tiếp theo, tôi sẽ theo dõi lại với...',
        },
      ],
      pronunciation: [
        {
          sound: 'carried out · went over · follow up',
          ipa: '/ˈkerid aʊt · went ˈoʊvɚ/',
          tip: { vi: 'Ngắt nghỉ ngắn sau mỗi cụm ý chính để người nghe dễ nắm bắt số liệu.', en: 'Pause briefly after each key point for executive clarity.' },
          example: 'carried out · went over · follow up',
        },
      ],
      audioLines: [
        'Quick update on the Q3 launch: we carried out all user tests on Tuesday and went over the feedback.',
        'One engineer pointed out a minor login bug, so we stepped in to fix it right away.',
        'We have not fallen behind schedule, and we are ready to roll out the update next Monday.',
        'Today I will wrap up the guide, hand in the final checklist, and follow up with marketing.',
      ],
      missionSteps: [
        { vi: 'Nghe bài báo cáo mẫu và thu âm lại bản cập nhật của riêng bạn.', en: 'Listen to the sample update and record your own.' },
      ],
      voicePromptEn: 'We carried out the tests, went over the feedback, and will roll out the update on Monday.',
      voicePromptVi: 'Chúng tôi đã tiến hành kiểm thử, rà soát phản hồi và sẽ triển khai bản cập nhật vào thứ Hai.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ công sở 4–5 giây!', en: 'Day 6: Workplace Phrasal Verb Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week158-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cụm động từ công sở', en: 'Speed Drill: Workplace Phrasal Verbs' },
      subtitle: { vi: 'Trả lời tình huống họp nhóm & deadline trong 4–5 giây', en: 'Answer meeting and deadline prompts in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi sếp hoặc đồng nghiệp hỏi về tiến độ và phân công việc.',
        en: 'Respond instantly to manager and teammate questions.',
      },
      intro: {
        vi: 'Trả lời dứt khoát 5 tình huống công sở quen thuộc dưới áp lực thời gian!',
        en: 'Respond decisively to 5 realistic workplace prompts!',
      },
      vocab: [
        { en: 'put off', ipa: '/pʊt ɔːf/', vi: 'trì hoãn', example: 'Do not put off the client reply.', exampleVi: 'Đừng trì hoãn việc trả lời khách hàng.' },
      ],
      patterns: [
        {
          en: 'I will [follow up / step in / hand it in]...',
          vi: 'Tôi sẽ [theo dõi lại / vào hỗ trợ / nộp nó]...',
        },
      ],
      pronunciation: [
        {
          sound: 'hand it in · wrap it up',
          ipa: '/hænɾɪɾɪn · ræpɪɾʌp/',
          tip: { vi: 'Nối mượt âm cuối và giữ giọng chuyên nghiệp, chắc chắn.', en: 'Link smoothly with a confident professional tone.' },
          example: 'hand it in · wrap it up · follow up',
        },
      ],
      audioLines: [
        'When will you submit the draft? I will hand it in before five!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I will follow up with the client, wrap up the deck, and hand it in today.',
      voicePromptVi: 'Tôi sẽ theo dõi lại với khách hàng, hoàn tất bộ slide và nộp trong hôm nay.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp tiến độ hàng tuần cùng quản lý Liam!', en: 'Day 7: Weekly project sync role-play with Liam!' },
      speedDrill: [
        {
          id: 'w158-sd1',
          questionEn: 'You missed yesterday’s meeting. How do you ask a coworker for an update?',
          questionVi: 'Bạn vắng buổi họp hôm qua. Bạn nhờ đồng nghiệp cập nhật lại thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Hey, could you fill me in on what I missed yesterday?',
          hintVi: 'Dùng "fill me in".',
        },
        {
          id: 'w158-sd2',
          questionEn: 'The client has not replied to your proposal yet. What will you do?',
          questionVi: 'Khách hàng chưa phản hồi đề xuất. Bạn sẽ làm gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I will follow up with them by email tomorrow morning.',
          hintVi: 'Dùng "follow up with".',
        },
        {
          id: 'w158-sd3',
          questionEn: 'Your teammate is overloaded with tasks. How do you offer help?',
          questionVi: 'Đồng đội đang quá tải việc. Bạn đề nghị giúp thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Do not burn out—I can step in and take over one of your tasks.',
          hintVi: 'Dùng "burn out", "step in" hoặc "take over".',
        },
        {
          id: 'w158-sd4',
          questionEn: 'When is your team launching the new feature?',
          questionVi: 'Khi nào nhóm bạn tung ra tính năng mới?',
          responseSeconds: 4,
          modelAnswerEn: 'We are going to roll it out next Monday morning.',
          hintVi: 'Dùng "roll it out".',
        },
        {
          id: 'w158-sd5',
          questionEn: 'It is 4:55 p.m. and the meeting is running long. What do you suggest?',
          questionVi: 'Đã 4:55 chiều và cuộc họp đang kéo dài. Bạn đề xuất gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Let us wrap up here and go over the rest tomorrow.',
          hintVi: 'Dùng "wrap up" và "go over".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week158-roleplay',
      title: { vi: 'Nhập vai: Họp tiến độ dự án cùng Quản lý Liam', en: 'Role-Play: Weekly Project Sync with Manager Liam' },
      subtitle: { vi: 'Báo cáo tiến độ, đề xuất hỗ trợ và chốt hành động tiếp theo', en: 'Report status, offer support, and align on next steps' },
      goal: {
        vi: 'Thực hành hội thoại công sở 8 lượt dùng trọn bộ cụm động từ Tuần 158.',
        en: 'Complete an 8-turn workplace sync using Week 158 phrasal verbs.',
      },
      intro: {
        vi: 'Bạn đang họp 1-1 với quản lý Liam để báo cáo tiến độ dự án ra mắt sản phẩm mới.',
        en: 'You are in a 1-on-1 check-in with your manager Liam to review the product launch.',
      },
      vocab: [
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.təm/', vi: 'đầu việc cần hành động ngay', example: 'Let us list our action items.', exampleVi: 'Hãy liệt kê các đầu việc cần làm.' },
      ],
      patterns: [
        {
          en: 'Before we wrap up, I would like to bring up...',
          vi: 'Trước khi kết thúc, tôi muốn nêu ra...',
        },
      ],
      pronunciation: [
        {
          sound: 'carry out · follow up · wrap up',
          ipa: '/ˈkeri.aʊt · ˈfɑːloʊʷʌp/',
          tip: { vi: 'Giữ nhịp nói rõ ràng, gãy gọn như đang họp thật.', en: 'Keep a clear, structured pace as in a real sync.' },
          example: 'carried out · pointed out · follow up',
        },
      ],
      audioLines: [
        'We carried out the tests, did not fall behind, and will follow up with the client today.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Liam và tự đánh giá.', en: 'Complete the 8-turn role-play with Liam and self-rate.' },
      ],
      voicePromptEn: 'We carried out the review, and I will follow up with the design team before we wrap up.',
      voicePromptVi: 'Chúng tôi đã thực hiện rà soát, và tôi sẽ theo dõi lại với đội thiết kế trước khi kết thúc.',
      nextDayTeaser: { vi: 'Tuần 159: Giới từ đi kèm tính từ & động từ: interested in, depend on!', en: 'Week 159: Dependent Prepositions!' },
      rolePlay: {
        scenario: { vi: 'Buổi họp 1-1 hàng tuần với quản lý Liam để cập nhật dự án.', en: 'Weekly 1-on-1 project sync with manager Liam.' },
        partnerName: 'Liam',
        learnerRole: 'Trưởng nhóm dự án (Project Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for hopping on. Are we still on track, or did we fall behind anywhere?', vi: 'Chào bạn! Cảm ơn đã vào họp. Mình vẫn đúng tiến độ chứ, hay có bị trễ ở đâu không?' },
          { speaker: 'learner', en: 'We are on track! Yesterday we carried out the final QA check and went over all the results.', vi: 'Mình vẫn đúng tiến độ ạ! Hôm qua nhóm đã tiến hành kiểm tra QA cuối cùng và rà soát hết kết quả.', hint: { vi: 'Dùng "carried out" và "went over".', en: 'Use "carried out" and "went over".' } },
          { speaker: 'partner', en: 'Nice! Did anyone point out any issues with the new dashboard?', vi: 'Tốt quá! Có ai chỉ ra lỗi nào ở bảng điều khiển mới không?' },
          { speaker: 'learner', en: 'Yes, Mia pointed out a small bug, but I stepped in to help and we fixed it right away.', vi: 'Có, Mia chỉ ra một lỗi nhỏ, nhưng mình đã vào hỗ trợ và sửa ngay rồi.', hint: { vi: 'Dùng "pointed out" và "stepped in".', en: 'Use "pointed out" and "stepped in".' } },
          { speaker: 'partner', en: 'Great teamwork. Are we ready to roll out the update next Monday?', vi: 'Phối hợp tốt lắm. Vậy thứ Hai tới mình sẵn sàng triển khai bản cập nhật chưa?' },
          { speaker: 'learner', en: 'Almost—I just need to follow up with marketing and hand in the release notes today.', vi: 'Gần xong rồi—hôm nay mình chỉ cần theo dõi lại với bên marketing và nộp ghi chú phát hành nữa thôi.', hint: { vi: 'Dùng "follow up with" và "hand in".', en: 'Use "follow up with" and "hand in".' } },
          { speaker: 'partner', en: 'Sounds solid. Anything else you want to bring up before we wrap up?', vi: 'Nghe ổn đấy. Bạn còn muốn nêu thêm gì trước khi kết thúc không?' },
          { speaker: 'learner', en: 'Just one thing: let us cut back on extra check-ins this week so the team does not burn out.', vi: 'Chỉ một việc thôi: tuần này mình cắt giảm bớt các buổi họp kiểm tra phụ để cả nhóm đỡ kiệt sức nhé.', hint: { vi: 'Dùng "cut back on" và "burn out".', en: 'Use "cut back on" and "burn out".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w158-c1', label: { vi: 'Dùng chính xác cụm động từ công sở', en: 'Accurate workplace phrasal verbs' }, description: { vi: 'Dùng đúng carry out, go over, follow up, hand in, roll out.', en: 'Used target workplace verbs accurately.' }, maxPoints: 5 },
        { id: 'w158-c2', label: { vi: 'Báo cáo rõ ràng, có cấu trúc', en: 'Clear, structured reporting' }, description: { vi: 'Trả lời đúng trọng tâm câu hỏi của quản lý.', en: 'Addressed manager prompts directly.' }, maxPoints: 5 },
        { id: 'w158-c3', label: { vi: 'Phát âm & nối âm tự nhiên', en: 'Natural linking and delivery' }, description: { vi: 'Nối mượt carry out, step in, wrap up.', en: 'Smooth linking across multi-word verbs.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_159 = buildWeekLessons({
  weekNumber: 159,
  level: 'Level A2→B1',
  weekTitleVi: 'Giới từ đi kèm tính từ & động từ: interested in, depend on',
  weekTitleEn: 'Dependent Prepositions: interested in, depend on',
  days: [
    {
      dayNumber: 1,
      slug: 'adj-prep-feelings-strengths',
      title: { vi: 'Tính từ + Giới từ: Sở thích & Thế mạnh', en: 'Adjective + Preposition: Interests & Strengths' },
      subtitle: { vi: 'interested in, keen on, good at, proud of, fed up with', en: 'Pair adjectives with the right prepositions' },
      goal: {
        vi: 'Nói chính xác giới từ đi kèm tính từ khi mô tả sở thích, năng lực và cảm xúc.',
        en: 'Use accurate prepositions after adjectives for interests and strengths.',
      },
      intro: {
        vi: 'Lỗi phổ biến nhất của người học ở mức A2→B1 là dùng sai giới từ sau tính từ ("good in" thay vì "good at", "depend of" thay vì "depend on"). Nhớ: sau giới từ, động từ luôn ở dạng V-ing!',
        en: 'A classic A2→B1 hurdle is picking the right preposition after adjectives. Remember: any verb right after a preposition takes the -ing form!',
      },
      vocab: [
        { en: 'interested in', ipa: '/ˈɪn.trə.stɪd ɪn/', vi: 'hứng thú, quan tâm đến', example: 'I am really interested in learning data analysis.', exampleVi: 'Tôi rất hứng thú với việc học phân tích dữ liệu.' },
        { en: 'keen on', ipa: '/kiːn ɑːn/', vi: 'say mê, thích thú (rất tự nhiên)', example: 'He is not very keen on working night shifts.', exampleVi: 'Anh ấy không thích làm ca đêm lắm.' },
        { en: 'good at', ipa: '/ɡʊd æt/', vi: 'giỏi về (một kỹ năng)', example: 'She is good at explaining complex ideas simply.', exampleVi: 'Cô ấy giỏi giải thích ý tưởng phức tạp một cách đơn giản.' },
        { en: 'proud of', ipa: '/praʊd ʌv/', vi: 'tự hào về', example: 'We are proud of what our team achieved.', exampleVi: 'Chúng tôi tự hào về những gì nhóm đã đạt được.' },
        { en: 'fed up with', ipa: '/fed ʌp wɪð/', vi: 'chán ngấy với', example: 'I am fed up with sitting in traffic every morning.', exampleVi: 'Tôi chán ngấy cảnh kẹt xe mỗi sáng rồi.' },
      ],
      patterns: [
        {
          en: 'I am [interested in / good at / proud of] + [noun / V-ing].',
          vi: 'Tôi [hứng thú với / giỏi về / tự hào về] + [danh từ / V-ing].',
          note: { vi: 'Luôn dùng V-ing sau giới từ: "good at speaking", không nói "good at speak".', en: 'Always use V-ing after prepositions: "good at speaking".' },
        },
      ],
      pronunciation: [
        {
          sound: 'interested in /ˈɪn.trə.stɪd ɪn/ · proud of /praʊd ʌv/',
          ipa: '/ˈɪntrəstɪdɪn · praʊɾʌv/',
          tip: { vi: '"Interested" thường đọc 3 âm tiết /ˈɪn.trə.stɪd/, không đọc 4 âm tiết.', en: '"Interested" has 3 syllables in natural US speech: IN-truh-stid.' },
          example: 'interested in · good at · proud of',
        },
      ],
      audioLines: [
        'I have always been interested in design and good at solving visual problems.',
        'My sister is very keen on cooking, and she is proud of her bakery.',
        'Honestly, I am fed up with checking emails late at night.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tự đặt 2 câu dùng cấu trúc "good at + V-ing".', en: 'Listen to the 3 lines and make 2 sentences with "good at + V-ing".' },
      ],
      voicePromptEn: 'I am interested in tech, good at teamwork, and proud of my progress.',
      voicePromptVi: 'Tôi hứng thú với công nghệ, giỏi làm việc nhóm và tự hào về sự tiến bộ của mình.',
      nextDayTeaser: { vi: 'Ngày 2: Tính từ + Giới từ về trách nhiệm & lo lắng!', en: 'Day 2: Responsibility and reaction prepositions!' },
    },
    {
      dayNumber: 2,
      slug: 'adj-prep-responsibility-reactions',
      title: { vi: 'Tính từ + Giới từ: Trách nhiệm & Cảm xúc', en: 'Adjectives: responsible for, worried about, familiar with' },
      subtitle: { vi: 'responsible for, capable of, familiar with, afraid of', en: 'Describe duties, skills, and concerns' },
      goal: {
        vi: 'Nghe và sử dụng chuẩn giới từ cho trách nhiệm công việc và mức độ quen thuộc.',
        en: 'Use accurate prepositions for duties, familiarity, and concerns.',
      },
      intro: {
        vi: 'Khi giới thiệu vai trò công việc, bạn sẽ cần "responsible for" (chịu trách nhiệm về) và "familiar with" (quen thuộc với).',
        en: 'When describing your role, "responsible for" and "familiar with" are must-have B1 pairs.',
      },
      vocab: [
        { en: 'responsible for', ipa: '/rɪˈspɑːn.sə.bəl fɔːr/', vi: 'chịu trách nhiệm cho', example: 'I am responsible for managing client accounts.', exampleVi: 'Tôi chịu trách nhiệm quản lý tài khoản khách hàng.' },
        { en: 'familiar with', ipa: '/fəˈmɪl.jɚ wɪð/', vi: 'quen thuộc, nắm rõ về', example: 'Are you familiar with this accounting software?', exampleVi: 'Bạn có quen dùng phần mềm kế toán này không?' },
        { en: 'capable of', ipa: '/ˈkeɪ.pə.bəl ʌv/', vi: 'có khả năng làm gì', example: 'She is capable of leading a ten-person team.', exampleVi: 'Cô ấy có khả năng dẫn dắt một nhóm 10 người.' },
        { en: 'worried about', ipa: '/ˈwɜːr.id əˈbaʊt/', vi: 'lo lắng về', example: 'He was worried about missing the deadline.', exampleVi: 'Anh ấy lo lắng về việc trễ hạn chót.' },
        { en: 'afraid of', ipa: '/əˈfreɪd ʌv/', vi: 'sợ hãi điều gì', example: 'Do not be afraid of making mistakes when speaking.', exampleVi: 'Đừng sợ mắc lỗi khi nói tiếng Anh.' },
      ],
      patterns: [
        {
          en: 'I am responsible for [V-ing] and familiar with [noun].',
          vi: 'Tôi chịu trách nhiệm [làm gì] và quen thuộc với [cái gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'responsible for /rɪˈspɑːn.sə.bəl fɚ/ · capable of /ˈkeɪ.pə.bəl ʌv/',
          ipa: '/rɪˈspɑːnsəbəl fɚ/',
          tip: { vi: 'Giới từ "for" và "of" thường đọc lướt nhẹ (/fɚ/, /əv/) khi nói nhanh.', en: 'Prepositions "for" and "of" reduce to /fɚ/ and /əv/ in connected speech.' },
          example: 'responsible for · capable of · afraid of',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Rachel', text: 'So tell me about your current role. What are you responsible for?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'I am responsible for onboarding new customers and training them on our app.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Are you familiar with CRM tools like HubSpot?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Yes, very familiar with HubSpot! At first I was worried about learning it, but now I am confident.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại phỏng vấn và làm Listening Quiz.', en: 'Listen to the interview clip and complete the Listening Quiz.' },
      ],
      voicePromptEn: 'I am responsible for client onboarding and very familiar with CRM tools.',
      voicePromptVi: 'Tôi chịu trách nhiệm hướng dẫn khách hàng mới và rất quen thuộc với các công cụ CRM.',
      nextDayTeaser: { vi: 'Ngày 3: Động từ + Giới từ: depend on, focus on, apologize for!', en: 'Day 3: Verb + Preposition pairs!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w159d2-q1',
            question: { vi: 'Minh chịu trách nhiệm làm gì ở công việc hiện tại?', en: 'What is Minh responsible for in his current role?' },
            options: ['Writing marketing ads', 'Onboarding and training new customers', 'Managing the IT budget'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "responsible for onboarding new customers and training them."', en: 'Onboarding and training new customers.' },
          },
          {
            id: 'w159d2-q2',
            question: { vi: 'Lúc đầu Minh từng lo lắng về điều gì?', en: 'What was Minh worried about at first?' },
            options: ['Speaking in meetings', 'Learning HubSpot', 'Working overtime'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "At first I was worried about learning it."', en: 'He was worried about learning HubSpot.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'verb-prep-decisions-communication',
      title: { vi: 'Động từ + Giới từ: depend on, focus on, apologize for', en: 'Verb + Preposition: depend on, focus on, apologize for' },
      subtitle: { vi: 'Phụ thuộc vào, tập trung vào và xin lỗi về điều gì', en: 'Express dependencies, focus, and apologies accurately' },
      goal: {
        vi: 'Dùng đúng cặp động từ + giới từ mà không dịch word-by-word từ tiếng Việt.',
        en: 'Use verb + preposition pairs without literal translation errors.',
      },
      intro: {
        vi: 'Tiếng Việt nói "phụ thuộc vào", "xin lỗi vì", "đồng ý với". Tiếng Anh ghép cố định: depend ON, apologize FOR, agree WITH.',
        en: 'English pairs verbs with fixed prepositions: depend ON, rely ON, focus ON, apologize FOR, agree WITH.',
      },
      vocab: [
        { en: 'depend on', ipa: '/dɪˈpend ɑːn/', vi: 'phụ thuộc vào, tùy thuộc vào', example: 'The launch date depends on user testing.', exampleVi: 'Ngày ra mắt phụ thuộc vào kết quả thử nghiệm người dùng.' },
        { en: 'rely on', ipa: '/rɪˈlaɪ ɑːn/', vi: 'tin cậy, dựa vào', example: 'You can always rely on me for help.', exampleVi: 'Bạn luôn có thể tin cậy dựa vào sự giúp đỡ của tôi.' },
        { en: 'focus on', ipa: '/ˈfoʊ.kəs ɑːn/', vi: 'tập trung vào', example: 'Let us focus on the top three priorities.', exampleVi: 'Hãy tập trung vào 3 ưu tiên hàng đầu.' },
        { en: 'apologize for', ipa: '/əˈpɑː.lə.dʒaɪz fɔːr/', vi: 'xin lỗi vì (điều gì)', example: 'I apologize for the late reply.', exampleVi: 'Tôi xin lỗi vì đã phản hồi muộn.' },
        { en: 'agree with', ipa: '/əˈɡriː wɪð/', vi: 'đồng ý với (ai / quan điểm)', example: 'I completely agree with your point.', exampleVi: 'Tôi hoàn toàn đồng ý với quan điểm của bạn.' },
      ],
      patterns: [
        {
          en: 'It depends on [the budget / whether we have time].',
          vi: 'Điều đó tùy thuộc vào [ngân sách / việc chúng ta có thời gian không].',
        },
        {
          en: 'I apologize for [causing any delay].',
          vi: 'Tôi xin lỗi vì [đã gây ra sự chậm trễ].',
        },
      ],
      pronunciation: [
        {
          sound: 'depend on /dɪˈpend ɑːn/ · focus on /ˈfoʊ.kəs ɑːn/',
          ipa: '/dɪˈpendɑːn · ˈfoʊkəsɑːn/',
          tip: { vi: 'Nối phụ âm cuối của động từ sang nguyên âm /ɑː/ của "on".', en: 'Link the final consonant of the verb into "on".' },
          example: 'depend on · rely on · focus on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Kevin', text: 'First, I want to apologize for sending the draft so late.' },
        { speaker: 'B', speakerLabel: 'Tina', text: 'No worries! Did you focus on the pricing section like we planned?' },
        { speaker: 'A', speakerLabel: 'Kevin', text: 'Yes, I did. Final numbers still depend on the supplier quote, though.' },
        { speaker: 'B', speakerLabel: 'Tina', text: 'I agree with keeping that flexible until Friday. We can rely on their email tomorrow.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and complete the Listening Quiz.' },
      ],
      voicePromptEn: 'I apologize for the delay, and now let us focus on what depends on our team.',
      voicePromptVi: 'Tôi xin lỗi vì sự chậm trễ, giờ hãy tập trung vào những gì phụ thuộc vào nhóm mình.',
      nextDayTeaser: { vi: 'Ngày 4: Động từ + Giới từ về mục tiêu & khó khăn: apply for, deal with!', en: 'Day 4: Goals and problem-handling prepositions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w159d3-q1',
            question: { vi: 'Kevin xin lỗi vì điều gì?', en: 'What does Kevin apologize for?' },
            options: ['Missing the meeting', 'Sending the draft late', 'Forgetting the pricing section'],
            correctIndex: 1,
            explanation: { vi: 'Kevin nói: "I want to apologize for sending the draft so late."', en: 'He apologizes for sending the draft late.' },
          },
          {
            id: 'w159d3-q2',
            question: { vi: 'Con số cuối cùng vẫn phụ thuộc vào điều gì?', en: 'What do the final numbers still depend on?' },
            options: ['The supplier quote', 'Tina’s approval', 'Next month’s budget'],
            correctIndex: 0,
            explanation: { vi: 'Kevin nói: "Final numbers still depend on the supplier quote."', en: 'They depend on the supplier quote.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'verb-prep-goals-challenges',
      title: { vi: 'Động từ + Giới từ: apply for, deal with, succeed in', en: 'Verbs: apply for, deal with, succeed in' },
      subtitle: { vi: 'Ứng tuyển, đối mặt vấn đề và đạt thành công', en: 'Talk about applications, challenges, and success' },
      goal: {
        vi: 'Dùng chuẩn giới từ cho các động từ về sự nghiệp và giải quyết vấn đề.',
        en: 'Use accurate prepositions for career and problem-solving verbs.',
      },
      intro: {
        vi: 'Năm cặp động từ + giới từ siêu hữu ích ở B1: apply FOR (ứng tuyển), deal WITH (xử lý), suffer FROM (chịu đựng), succeed IN (thành công trong), insist ON (khăng khăng).',
        en: 'Five high-value B1 pairs: apply FOR, deal WITH, suffer FROM, succeed IN, and insist ON.',
      },
      vocab: [
        { en: 'apply for', ipa: '/əˈplaɪ fɔːr/', vi: 'ứng tuyển, nộp đơn xin', example: 'She applied for a scholarship in Canada.', exampleVi: 'Cô ấy đã nộp đơn xin học bổng ở Canada.' },
        { en: 'deal with', ipa: '/diːl wɪð/', vi: 'xử lý, đối phó với', example: 'Customer service deals with tough questions daily.', exampleVi: 'Chăm sóc khách hàng xử lý các câu hỏi khó hằng ngày.' },
        { en: 'suffer from', ipa: '/ˈsʌf.ɚ frʌm/', vi: 'bị, chịu đựng (bệnh/căng thẳng)', example: 'Many remote workers suffer from eye strain.', exampleVi: 'Nhiều người làm việc từ xa bị mỏi mắt.' },
        { en: 'succeed in', ipa: '/səkˈsiːd ɪn/', vi: 'thành công trong việc gì', example: 'He succeeded in launching his own café.', exampleVi: 'Anh ấy đã thành công trong việc mở quán cà phê riêng.' },
        { en: 'insist on', ipa: '/ɪnˈsɪst ɑːn/', vi: 'khăng khăng đòi, nhất quyết', example: 'My mentor insisted on reviewing my resume twice.', exampleVi: 'Người hướng dẫn của tôi nhất quyết xem lại CV hai lần.' },
      ],
      patterns: [
        {
          en: 'To succeed in [V-ing], you must learn how to deal with [stress / setbacks].',
          vi: 'Để thành công trong [việc gì], bạn phải học cách xử lý [căng thẳng / trở ngại].',
        },
      ],
      pronunciation: [
        {
          sound: 'succeed in /səkˈsiːd ɪn/ · insist on /ɪnˈsɪst ɑːn/',
          ipa: '/səkˈsiːdɪn · ɪnˈsɪstɑːn/',
          tip: { vi: '"Succeed" nhấn âm hai /ˈsiːd/, không đọc là "sắc-sít" ngang bằng.', en: 'Stress the second syllable in "succeed": suhk-SEED.' },
          example: 'succeed in · insist on · deal with',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Paul', text: 'I heard you applied for the regional coordinator position!' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'Yes! I really want to succeed in moving into operations.' },
        { speaker: 'A', speakerLabel: 'Paul', text: 'You are great at dealing with pressure, so you have a strong chance.' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'Thanks! My manager even insisted on writing me a recommendation letter.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'I applied for the role because I enjoy dealing with challenges and want to succeed in leadership.',
      voicePromptVi: 'Tôi ứng tuyển vị trí này vì thích xử lý thử thách và muốn thành công trong vai trò lãnh đạo.',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1 phút về thế mạnh nghề nghiệp & mục tiêu!', en: 'Day 5: 1-minute career strengths monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w159d4-q1',
            question: { vi: 'Elena vừa nộp đơn vào vị trí nào?', en: 'What position did Elena apply for?' },
            options: ['Marketing director', 'Regional coordinator', 'Operations intern'],
            correctIndex: 1,
            explanation: { vi: 'Paul hỏi: "applied for the regional coordinator position."', en: 'Regional coordinator.' },
          },
          {
            id: 'w159d4-q2',
            question: { vi: 'Quản lý của Elena nhất quyết làm gì giúp cô ấy?', en: 'What did Elena’s manager insist on doing?' },
            options: ['Writing a recommendation letter', 'Interviewing her first', 'Giving her a day off'],
            correctIndex: 0,
            explanation: { vi: 'Elena nói: "insisted on writing me a recommendation letter."', en: 'Writing a recommendation letter.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week159-profile-monologue',
      title: { vi: 'Tổng hợp: Giới thiệu năng lực & mục tiêu 1 phút', en: 'Review: 1-Minute Strengths & Goals Pitch' },
      subtitle: { vi: 'Ghép chuẩn tính từ + giới từ & động từ + giới từ', en: 'Combine dependent prepositions smoothly' },
      goal: {
        vi: 'Nói liền mạch 1 phút giới thiệu bản thân, thế mạnh và mục tiêu nghề nghiệp chuẩn giới từ.',
        en: 'Deliver a 1-minute self-introduction with accurate dependent prepositions.',
      },
      intro: {
        vi: 'Bài nói 60 giây hôm nay là mẫu chuẩn để bạn dùng trong phỏng vấn hoặc kết nối đối tác bằng tiếng Anh.',
        en: 'Today’s 60-second talk doubles as a polished networking or interview pitch.',
      },
      vocab: [
        { en: 'passionate about', ipa: '/ˈpæʃ.ən.ət əˈbaʊt/', vi: 'đam mê về', example: 'I am passionate about building helpful tools.', exampleVi: 'Tôi đam mê xây dựng các công cụ hữu ích.' },
      ],
      patterns: [
        {
          en: 'Currently, I am responsible for... I am good at... and keen on...',
          vi: 'Hiện tại tôi chịu trách nhiệm... Tôi giỏi về... và rất thích...',
        },
      ],
      pronunciation: [
        {
          sound: 'responsible for · interested in · succeed in',
          ipa: '/rɪˈspɑːnsəbəl fɚ/',
          tip: { vi: 'Đọc liền mạch cụm từ + giới từ như một khối nghĩa duy nhất.', en: 'Chunk each verb/adjective together with its preposition.' },
          example: 'responsible for · good at · focus on',
        },
      ],
      audioLines: [
        'Currently, I am responsible for coordinating small design projects at my company.',
        'I am very familiar with remote workflows and good at dealing with tight deadlines.',
        'Because I am interested in product strategy, I recently applied for a senior analyst role.',
        'Success depends on continuous learning, so I focus on improving my communication every day.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm phần giới thiệu 60 giây của bạn.', en: 'Listen to the model and record your 60-second pitch.' },
      ],
      voicePromptEn: 'I am responsible for project coordination, good at dealing with deadlines, and interested in strategy.',
      voicePromptVi: 'Tôi chịu trách nhiệm điều phối dự án, giỏi xử lý hạn chót và quan tâm đến chiến lược.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chọn nhanh giới từ trong 4–5 giây!', en: 'Day 6: Dependent Prepositions Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week159-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chọn đúng Giới từ đi kèm', en: 'Speed Drill: Dependent Prepositions' },
      subtitle: { vi: 'Phản xạ đúng in / on / at / for / with / of trong 4–5 giây', en: 'Hit the right preposition in 4–5 seconds' },
      goal: {
        vi: 'Loại bỏ hoàn toàn thói quen khựng lại khi chọn giới từ sau tính từ và động từ.',
        en: 'Eliminate hesitation when choosing dependent prepositions.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 câu hỏi bằng câu hoàn chỉnh, dùng đúng giới từ và dạng V-ing theo sau.',
        en: 'Answer 5 prompts in full sentences with accurate prepositions and -ing verbs.',
      },
      vocab: [
        { en: 'tired of', ipa: '/taɪrd ʌv/', vi: 'mệt mỏi, chán với', example: 'I am tired of waiting.', exampleVi: 'Tôi chán chờ đợi rồi.' },
      ],
      patterns: [
        {
          en: 'It depends on... / I am interested in...',
          vi: 'Điều đó tùy thuộc vào... / Tôi hứng thú với...',
        },
      ],
      pronunciation: [
        {
          sound: 'depend on · apologize for · proud of',
          ipa: '/dɪˈpendɑːn · əˈpɑːlədʒaɪz fɚ/',
          tip: { vi: 'Không ngắt quãng trước giới từ.', en: 'Do not pause before the preposition.' },
          example: 'depend on · apologize for · proud of',
        },
      ],
      audioLines: [
        'What are you good at? I am good at organizing messy schedules!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I am keen on learning, capable of adapting fast, and focused on results.',
      voicePromptVi: 'Tôi ham học hỏi, có khả năng thích nghi nhanh và tập trung vào kết quả.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi về vị trí mới cùng Trưởng bộ phận Rachel!', en: 'Day 7: Role-play team fit interview with Rachel!' },
      speedDrill: [
        {
          id: 'w159-sd1',
          questionEn: 'What skill are you especially good at?',
          questionVi: 'Bạn đặc biệt giỏi kỹ năng nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I am really good at breaking down complex problems for clients.',
          hintVi: 'Dùng "good at + V-ing".',
        },
        {
          id: 'w159-sd2',
          questionEn: 'Will you travel abroad next month?',
          questionVi: 'Tháng sau bạn có đi nước ngoài không?',
          responseSeconds: 4,
          modelAnswerEn: 'It depends on my project schedule and flight prices.',
          hintVi: 'Dùng "depends on".',
        },
        {
          id: 'w159-sd3',
          questionEn: 'You arrived late to a client call. What do you say first?',
          questionVi: 'Bạn vào cuộc họp khách hàng muộn. Bạn nói gì đầu tiên?',
          responseSeconds: 4,
          modelAnswerEn: 'I apologize for keeping you waiting—thanks for your patience.',
          hintVi: 'Dùng "apologize for + V-ing".',
        },
        {
          id: 'w159-sd4',
          questionEn: 'What are you responsible for at work or school?',
          questionVi: 'Ở chỗ làm hoặc trường học, bạn chịu trách nhiệm việc gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I am responsible for organizing weekly reports and supporting new members.',
          hintVi: 'Dùng "responsible for + V-ing".',
        },
        {
          id: 'w159-sd5',
          questionEn: 'What achievement are you most proud of this year?',
          questionVi: 'Năm nay bạn tự hào nhất về thành tích nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I am proud of succeeding in speaking English more confidently.',
          hintVi: 'Dùng "proud of" hoặc "succeeding in".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week159-roleplay',
      title: { vi: 'Nhập vai: Phỏng vấn nội bộ cùng Rachel', en: 'Role-Play: Internal Team Fit Chat with Rachel' },
      subtitle: { vi: 'Trình bày kinh nghiệm, trách nhiệm và định hướng chuẩn giới từ', en: 'Discuss duties, skills, and goals with accurate prepositions' },
      goal: {
        vi: 'Hoàn thành 8 lượt phỏng vấn nhẹ nhàng với Rachel dùng đúng cặp từ + giới từ.',
        en: 'Complete an 8-turn internal interview with accurate dependent prepositions.',
      },
      intro: {
        vi: 'Rachel là trưởng bộ phận mới. Cô ấy muốn tìm hiểu thế mạnh, kinh nghiệm và điều bạn quan tâm để sắp xếp vị trí phù hợp.',
        en: 'Rachel leads a new team and wants to learn about your strengths, experience, and interests.',
      },
      vocab: [
        { en: 'committed to', ipa: '/kəˈmɪt.ɪd tuː/', vi: 'cam kết với', example: 'I am committed to delivering quality work.', exampleVi: 'Tôi cam kết mang lại chất lượng công việc tốt.' },
      ],
      patterns: [
        {
          en: 'I am familiar with... and interested in...',
          vi: 'Tôi quen thuộc với... và hứng thú với...',
        },
      ],
      pronunciation: [
        {
          sound: 'interested in · responsible for · capable of',
          ipa: '/ˈɪntrəstɪdɪn · ˈkeɪpəbəlʌv/',
          tip: { vi: 'Giữ nhịp nói tự tin, không ngập ngừng trước giới từ.', en: 'Speak smoothly without pausing before prepositions.' },
          example: 'interested in · responsible for · depend on',
        },
      ],
      audioLines: [
        'I am familiar with project tools, good at dealing with pressure, and keen on growing here.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Rachel và tự chấm điểm.', en: 'Complete the 8-turn role-play with Rachel and self-rate.' },
      ],
      voicePromptEn: 'I am excited about applying for this role and confident I can succeed in it.',
      voicePromptVi: 'Tôi rất hào hứng ứng tuyển vị trí này và tự tin mình có thể làm tốt.',
      nextDayTeaser: { vi: 'Tuần 160: Mệnh đề quan hệ không xác định với who/which!', en: 'Week 160: Non-Defining Relative Clauses!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi chuyển bộ phận nội bộ với trưởng nhóm Rachel.', en: 'Internal team transfer chat with team lead Rachel.' },
        partnerName: 'Rachel',
        learnerRole: 'Ứng viên nội bộ (Internal Candidate)',
        lines: [
          { speaker: 'partner', en: 'Thanks for coming in! Why are you interested in joining our operations team?', vi: 'Cảm ơn bạn đã tới! Tại sao bạn lại hứng thú gia nhập đội vận hành bên mình?' },
          { speaker: 'learner', en: 'I am really keen on process improvement, and I want to focus on cross-team projects.', vi: 'Mình rất thích cải tiến quy trình và muốn tập trung vào các dự án liên phòng ban.', hint: { vi: 'Dùng "keen on" và "focus on".', en: 'Use "keen on" and "focus on".' } },
          { speaker: 'partner', en: 'Nice! What are you currently responsible for in your department?', vi: 'Hay đấy! Hiện tại ở phòng cũ bạn đang chịu trách nhiệm mảng nào?' },
          { speaker: 'learner', en: 'I am responsible for training new hires and dealing with urgent client requests.', vi: 'Mình chịu trách nhiệm đào tạo nhân sự mới và xử lý các yêu cầu khẩn của khách hàng.', hint: { vi: 'Dùng "responsible for" và "dealing with".', en: 'Use "responsible for" and "dealing with".' } },
          { speaker: 'partner', en: 'That sounds intense. Are you familiar with our weekly reporting tools?', vi: 'Nghe cũng áp lực phết nhỉ. Bạn có quen dùng công cụ báo cáo tuần bên mình không?' },
          { speaker: 'learner', en: 'Yes, I am very familiar with them, and I am confident I am capable of adapting quickly.', vi: 'Có, mình rất quen dùng chúng và tự tin mình có khả năng thích nghi nhanh.', hint: { vi: 'Dùng "familiar with" và "capable of".', en: 'Use "familiar with" and "capable of".' } },
          { speaker: 'partner', en: 'Awesome. One last question: what kind of team culture do you succeed in best?', vi: 'Tuyệt vời. Câu cuối nhé: bạn phát huy tốt nhất trong văn hóa nhóm như thế nào?' },
          { speaker: 'learner', en: 'I succeed in teams where people can rely on each other and agree with open feedback.', vi: 'Mình làm tốt nhất ở những nhóm mà mọi người tin cậy lẫn nhau và ủng hộ góp ý thẳng thắn.', hint: { vi: 'Dùng "succeed in", "rely on" và "agree with".', en: 'Use "succeed in", "rely on", and "agree with".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w159-c1', label: { vi: 'Chọn đúng giới từ đi kèm tính từ & động từ', en: 'Accurate dependent prepositions' }, description: { vi: 'Dùng đúng keen on, responsible for, familiar with, capable of, rely on.', en: 'Used target prepositions without errors.' }, maxPoints: 5 },
        { id: 'w159-c2', label: { vi: 'Dùng đúng dạng V-ing sau giới từ', en: 'Correct V-ing form after prepositions' }, description: { vi: 'Nói "capable of adapting", "responsible for training".', en: 'Used gerunds accurately after prepositions.' }, maxPoints: 5 },
        { id: 'w159-c3', label: { vi: 'Phong thái tự tin, mạch lạc khi trả lời phỏng vấn', en: 'Confident, fluent interview delivery' }, description: { vi: 'Không ngắt quãng trước giới từ.', en: 'Smooth phrasing without hesitation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_160 = buildWeekLessons({
  weekNumber: 160,
  level: 'Level A2→B1',
  weekTitleVi: 'Mệnh đề quan hệ không xác định với who/which',
  weekTitleEn: 'Non-Defining Relative Clauses with who/which',
  days: [
    {
      dayNumber: 1,
      slug: 'non-defining-who-whose',
      title: { vi: 'Thêm thông tin về người với ", who ... ,"', en: 'Extra Info About People: ", who ... ,"' },
      subtitle: { vi: 'Bổ sung chi tiết thú vị giữa hai dấu phẩy', en: 'Add natural background details between commas' },
      goal: {
        vi: 'Dùng mệnh đề quan hệ không xác định với "who" và "whose" để câu nói giàu thông tin hơn.',
        en: 'Use non-defining clauses with "who" and "whose" to enrich descriptions.',
      },
      intro: {
        vi: 'Khi người nghe đã biết bạn đang nhắc tới ai (ví dụ: "my sister", "Mr. Tanaka"), ta dùng cặp dấu phẩy và "who" để chèn thêm thông tin phụ thú vị. Lưu ý: KHÔNG BAO GIỜ dùng "that" sau dấu phẩy!',
        en: 'When the person is already identified (like "my sister" or "Mr. Tanaka"), add bonus details between commas with "who" or "whose". Never use "that" after a comma!',
      },
      vocab: [
        { en: 'colleague', ipa: '/ˈkɑː.liːɡ/', vi: 'đồng nghiệp', example: 'My colleague, who speaks three languages, led the call.', exampleVi: 'Đồng nghiệp của tôi, người nói được 3 thứ tiếng, đã chủ trì cuộc gọi.' },
        { en: 'founder', ipa: '/ˈfaʊn.dɚ/', vi: 'người sáng lập', example: 'The founder, who started at twenty-two, still codes daily.', exampleVi: 'Người sáng lập, bắt đầu từ năm 22 tuổi, vẫn lập trình hằng ngày.' },
        { en: 'fluent', ipa: '/ˈfluː.ənt/', vi: 'trôi chảy, lưu loát', example: 'My cousin, whose wife is Canadian, is fluent in French.', exampleVi: 'Anh họ tôi, có vợ là người Canada, nói tiếng Pháp rất trôi chảy.' },
        { en: 'neighbor', ipa: '/ˈneɪ.bɚ/', vi: 'hàng xóm', example: 'Our neighbor, who lives upstairs, waters our plants.', exampleVi: 'Hàng xóm của chúng tôi, sống ở tầng trên, giúp tưới cây cho nhà tôi.' },
      ],
      patterns: [
        {
          en: '[Person], who [extra info], [main verb...].',
          vi: '[Ai đó], người mà [thông tin thêm], [hành động chính...].',
          note: { vi: 'Nếu bỏ phần giữa hai dấu phẩy, câu chính vẫn đầy đủ nghĩa.', en: 'If you remove the part between commas, the main sentence still makes complete sense.' },
        },
        {
          en: '[Person], whose [noun] is [adj], [main verb...].',
          vi: '[Ai đó], người có [danh từ] là [tính từ], [hành động chính...].',
        },
      ],
      pronunciation: [
        {
          sound: 'Comma pause intonation: My sister, who lives in Tokyo, ...',
          ipa: '/maɪ ˈsɪstɚ | huː lɪvz ɪn ˈtoʊkjoʊ/',
          tip: { vi: 'Ngừng nhẹ ở dấu phẩy và hạ nhẹ tông giọng ở phần thông tin phụ giữa hai dấu phẩy.', en: 'Pause lightly at the commas and lower your pitch slightly for the parenthetical clause.' },
          example: 'My boss, who works remotely, called today.',
        },
      ],
      audioLines: [
        'My older brother, who lives in Seattle, is visiting us next month.',
        'Ms. Chen, whose team won the design award, will give a short talk.',
        'My best friend, who I met in college, just opened a small bookstore.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu, chú ý nhịp ngắt nhẹ ở hai dấu phẩy.', en: 'Listen to the 3 lines, noting the comma pauses.' },
        { vi: 'Tự nói 2 câu giới thiệu người thân hoặc đồng nghiệp bằng ", who ... ,".', en: 'Say 2 sentences describing family or coworkers using ", who ... ,".' },
      ],
      voicePromptEn: 'My coworker, who joined last year, already leads our biggest client project.',
      voicePromptVi: 'Đồng nghiệp của tôi, người mới vào năm ngoái, đã dẫn dắt dự án khách hàng lớn nhất rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Thêm thông tin về vật & địa điểm với ", which ..." và ", where ..."!', en: 'Day 2: Non-defining clauses with which and where!' },
    },
    {
      dayNumber: 2,
      slug: 'non-defining-which-where',
      title: { vi: 'Thêm thông tin về vật & nơi chốn: ", which / where"', en: 'Extra Info About Things & Places: ", which / where"' },
      subtitle: { vi: 'Mô tả địa điểm, sản phẩm và sự kiện chuyên sâu', en: 'Describe places, products, and events with extra detail' },
      goal: {
        vi: 'Nghe và dùng ", which ..." cùng ", where ..." để miêu tả địa danh hoặc sự vật tự nhiên.',
        en: 'Use ", which ..." and ", where ..." for richer descriptions.',
      },
      intro: {
        vi: 'Tương tự "who" cho người, ta dùng ", which ..." cho vật/sự kiện và ", where ..." cho nơi chốn (có hành động xảy ra tại đó).',
        en: 'Just like "who" for people, use ", which ..." for things and ", where ..." for places where something happens.',
      },
      vocab: [
        { en: 'headquarters', ipa: '/ˈhed.kwɔːr.tɚz/', vi: 'trụ sở chính', example: 'Our headquarters, which opened in 2018, is downtown.', exampleVi: 'Trụ sở chính của chúng tôi, mở năm 2018, nằm ở trung tâm.' },
        { en: 'historic', ipa: '/hɪˈstɔːr.ɪk/', vi: 'mang tính lịch sử', example: 'Hoi An, where we spent two nights, is very historic.', exampleVi: 'Hội An, nơi chúng tôi ở 2 đêm, rất cổ kính.' },
        { en: 'cozy', ipa: '/ˈkoʊ.zi/', vi: 'ấm cúng, dễ chịu', example: 'That café, which has great pastries, feels super cozy.', exampleVi: 'Quán cà phê đó, có bánh ngọt rất ngon, tạo cảm giác cực kỳ ấm cúng.' },
        { en: 'affordable', ipa: '/əˈfɔːr.də.bəl/', vi: 'giá cả phải chăng', example: 'This hotel, which includes breakfast, is quite affordable.', exampleVi: 'Khách sạn này, đã bao gồm bữa sáng, có giá khá phải chăng.' },
      ],
      patterns: [
        {
          en: '[Place], where [someone did something], is [adjective].',
          vi: '[Địa điểm], nơi mà [ai đó đã làm gì], thì [tính từ].',
        },
        {
          en: '[Thing], which [extra fact], [main clause].',
          vi: '[Sự vật], thứ mà [thông tin thêm], [mệnh đề chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'historic /hɪˈstɔːr.ɪk/ · which /wɪtʃ/',
          ipa: '/hɪˈstɔːrɪk · wɪtʃ/',
          tip: { vi: 'Bật rõ âm /tʃ/ cuối "which" và nhấn âm hai ở "his-TOR-ic".', en: 'Keep /tʃ/ crisp in "which" and stress the second syllable in "his-TOR-ic".' },
          example: 'which opened · where we met · historic',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Daniel', text: 'Have you visited our Kyoto office yet?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Yes! The office, which is near a quiet river, has the best view in the city.' },
        { speaker: 'A', speakerLabel: 'Daniel', text: 'What about the neighborhood around it?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'We stayed in Gion, where you can still see historic wooden houses everywhere.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and complete the Listening Quiz.' },
      ],
      voicePromptEn: 'Da Nang, where I grew up, has a long beach, which is super clean.',
      voicePromptVi: 'Đà Nẵng, nơi tôi lớn lên, có bãi biển dài rất sạch sẽ.',
      nextDayTeaser: { vi: 'Ngày 3: Bình luận cả câu với ", which means ..."!', en: 'Day 3: Commenting on a whole idea with ", which ..."!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w160d2-q1',
            question: { vi: 'Văn phòng Kyoto nằm ở gần đâu?', en: 'What is the Kyoto office near?' },
            options: ['A busy highway', 'A quiet river', 'A train station'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "The office, which is near a quiet river..."', en: 'It is near a quiet river.' },
          },
          {
            id: 'w160d2-q2',
            question: { vi: 'Có thể thấy gì ở khu Gion?', en: 'What can you see in Gion?' },
            options: ['Modern skyscrapers', 'Historic wooden houses', 'Large shopping malls'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "Gion, where you can still see historic wooden houses."', en: 'Historic wooden houses.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sentence-relative-which',
      title: { vi: 'Bình luận cả mệnh đề với ", which ..."', en: 'Commenting on a Whole Idea: ", which ..."' },
      subtitle: { vi: 'which means, which is why, which surprised everyone', en: 'Connect cause, effect, and reactions smoothly' },
      goal: {
        vi: 'Dùng ", which ..." ở cuối câu để bình luận hoặc nêu kết quả của cả sự việc vừa nói.',
        en: 'Use sentence-level ", which ..." clauses to express results or reactions.',
      },
      intro: {
        vi: 'Đây là cấu trúc cực "xịn" của trình độ B1: thay vì cắt thành 2 câu rời rạc, bạn nối bằng ", which means..." (điều đó có nghĩa là) hoặc ", which made me..." (điều đó khiến tôi...).',
        en: 'A signature B1 move: instead of choppy two-sentence chunks, attach ", which means..." or ", which is why..." to comment on the whole previous clause.',
      },
      vocab: [
        { en: 'which means', ipa: '/wɪtʃ miːnz/', vi: 'điều đó có nghĩa là', example: 'Monday is a holiday, which means we get a long weekend.', exampleVi: 'Thứ Hai là ngày lễ, điều đó có nghĩa là ta được nghỉ dài.' },
        { en: 'which is why', ipa: '/wɪtʃ ɪz waɪ/', vi: 'đó là lý do tại sao', example: 'I forgot my umbrella, which is why I am soaked.', exampleVi: 'Tôi quên mang ô, đó là lý do tôi bị ướt sũng.' },
        { en: 'which reminds me', ipa: '/wɪtʃ rɪˈmaɪndz miː/', vi: 'nhân tiện nhắc tôi nhớ', example: 'The rain stopped, which reminds me to water the garden.', exampleVi: 'Trời tạnh mưa rồi, nhắc tôi nhớ ra tưới vườn.' },
        { en: 'flexible', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', example: 'Our hours are flexible, which helps working parents.', exampleVi: 'Giờ làm việc linh hoạt, điều này giúp ích cho các phụ huynh.' },
      ],
      patterns: [
        {
          en: '[Full sentence], which [means / is why / made everyone happy].',
          vi: '[Cả câu], điều này [có nghĩa là / là lý do tại sao / khiến mọi người vui].',
        },
      ],
      pronunciation: [
        {
          sound: 'which means /wɪtʃ miːnz/ · which is why /wɪtʃ ɪz waɪ/',
          ipa: '/wɪtʃ miːnz · wɪtʃɪz waɪ/',
          tip: { vi: 'Nối "which is" thành /wɪtʃɪz/ để câu bình luận trôi chảy.', en: 'Link "which is" into /wɪtʃɪz/ for smooth flow.' },
          example: 'which means · which is why · which reminds me',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tara', text: 'Our flight got moved up by two hours, which means we have to leave at five.' },
        { speaker: 'B', speakerLabel: 'Nick', text: 'Oof, five a.m. is rough! Did they offer free seat changes?' },
        { speaker: 'A', speakerLabel: 'Tara', text: 'Yes, they upgraded us for free, which made the early wake-up worth it!' },
        { speaker: 'B', speakerLabel: 'Nick', text: 'Nice! Oh, that reminds me—I should check my passport expiry tonight.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Our team finished early, which means we can take Friday afternoon off.',
      voicePromptVi: 'Nhóm chúng tôi làm xong sớm, điều đó có nghĩa là chiều thứ Sáu có thể nghỉ.',
      nextDayTeaser: { vi: 'Ngày 4: Phân biệt mệnh đề xác định và không xác định!', en: 'Day 4: Defining vs Non-Defining contrast!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w160d3-q1',
            question: { vi: 'Việc chuyến bay đẩy sớm 2 tiếng có nghĩa là gì?', en: 'What does the earlier flight mean for them?' },
            options: ['They have to leave at 5 a.m.', 'They miss their hotel check-in', 'They get a refund'],
            correctIndex: 0,
            explanation: { vi: 'Tara nói: "which means we have to leave at five."', en: 'They have to leave at 5 a.m.' },
          },
          {
            id: 'w160d3-q2',
            question: { vi: 'Điều gì khiến việc dậy sớm trở nên xứng đáng?', en: 'What made the early wake-up worth it?' },
            options: ['Free airport lounge access', 'A free seat upgrade', 'Extra baggage allowance'],
            correctIndex: 1,
            explanation: { vi: 'Tara nói: "they upgraded us for free."', en: 'They got a free upgrade.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'defining-vs-non-defining-contrast',
      title: { vi: 'Phân biệt Xác định vs Không xác định', en: 'Defining vs. Non-Defining: Spot the Difference' },
      subtitle: { vi: 'Khi nào cần dấu phẩy, khi nào KHÔNG được dùng "that"', en: 'When commas change meaning and why "that" is blocked' },
      goal: {
        vi: 'Phân biệt rõ nghĩa giữa câu có dấu phẩy và không có dấu phẩy khi nghe và nói.',
        en: 'Distinguish defining and non-defining meanings in speech.',
      },
      intro: {
        vi: 'Hãy so sánh: "My brother who lives in Hue is a chef" (tôi có nhiều anh em, đây là người ở Huế) vs "My brother, who lives in Hue, is a chef" (tôi chỉ có 1 anh trai, và anh ấy ở Huế). Nghe ngữ điệu ngắt nghỉ để phân biệt!',
        en: 'Compare: "My brother who lives in Hue" (implies more than one brother) vs "My brother, who lives in Hue," (only one brother, extra info). Intonation makes the difference!',
      },
      vocab: [
        { en: 'essential', ipa: '/ɪˈsen.ʃəl/', vi: 'thiết yếu, bắt buộc để hiểu nghĩa', example: 'Defining clauses give essential information.', exampleVi: 'Mệnh đề xác định cung cấp thông tin bắt buộc.' },
        { en: 'optional', ipa: '/ˈɑːp.ʃən.əl/', vi: 'tùy chọn, thông tin bổ sung thêm', example: 'The comment between commas is optional.', exampleVi: 'Phần bình luận giữa hai dấu phẩy là thông tin bổ sung.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Let me clarify which report I meant.', exampleVi: 'Để tôi làm rõ tôi đang nói tới báo cáo nào.' },
      ],
      patterns: [
        {
          en: 'Defining (no commas, "that" OK): The laptop that I bought yesterday is fast.',
          vi: 'Xác định (không phẩy, dùng được "that"): Chiếc laptop tôi mua hôm qua chạy nhanh.',
        },
        {
          en: 'Non-defining (commas, NO "that"): My laptop, which I bought yesterday, is fast.',
          vi: 'Không xác định (có phẩy, CẤM dùng "that"): Chiếc laptop của tôi, cái tôi mới mua hôm qua, chạy nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'Pausing vs continuous flow',
          ipa: '/maɪ ˈlɑːptɑːp | wɪtʃ aɪ bɔːt/',
          tip: { vi: 'Không ngắt hơi với mệnh đề xác định; ngắt nhẹ hai đầu với mệnh đề không xác định.', en: 'No pause for defining clauses; light pauses around non-defining clauses.' },
          example: 'My phone, which is three years old, still works great.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mark', text: 'Did you hear that my sister, who works at a hospital, is moving to Berlin?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Oh, you mean your only sister, right?' },
        { speaker: 'A', speakerLabel: 'Mark', text: 'Yes! And the apartment that she rented is right next to a park, which is awesome for her dog.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'That sounds like a dream move!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'My only sister, who works at a hospital, just rented a place that is near a park.',
      voicePromptVi: 'Chị gái duy nhất của tôi, làm việc ở bệnh viện, vừa thuê một căn hộ gần công viên.',
      nextDayTeaser: { vi: 'Ngày 5: Giới thiệu thành phố & đồng nghiệp trong 1 phút!', en: 'Day 5: 1-minute city & team tour!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w160d4-q1',
            question: { vi: 'Mark có bao nhiêu chị/em gái?', en: 'How many sisters does Mark have?' },
            options: ['Only one', 'Two', 'Three'],
            correctIndex: 0,
            explanation: { vi: 'Linh xác nhận "your only sister, right?" và Mark trả lời "Yes!"', en: 'He confirms she is his only sister.' },
          },
          {
            id: 'w160d4-q2',
            question: { vi: 'Tại sao căn hộ mới lại tuyệt cho chú chó của cô ấy?', en: 'Why is the apartment great for her dog?' },
            options: ['It has a large balcony', 'It is right next to a park', 'It is on the ground floor'],
            correctIndex: 1,
            explanation: { vi: 'Mark nói: "right next to a park, which is awesome for her dog."', en: 'It is right next to a park.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week160-descriptive-monologue',
      title: { vi: 'Tổng hợp: Miêu tả thành phố & công việc 1 phút', en: 'Review: 1-Minute Descriptive Tour' },
      subtitle: { vi: 'Chèn thông tin bổ sung mượt mà bằng who, which, where', en: 'Weave in extra details smoothly with who, which, where' },
      goal: {
        vi: 'Nói liền mạch 1 phút giới thiệu nơi ở hoặc nơi làm việc dùng ít nhất 3 mệnh đề không xác định.',
        en: 'Deliver a 1-minute tour using at least 3 non-defining relative clauses.',
      },
      intro: {
        vi: 'Mệnh đề không xác định giúp bài nói của bạn nghe sâu sắc và tự nhiên hơn hẳn ở cấp độ B1.',
        en: 'Non-defining clauses make your B1 descriptions sound polished and informative.',
      },
      vocab: [
        { en: 'lively', ipa: '/ˈlaɪv.li/', vi: 'sôi động, nhiều sức sống', example: 'The neighborhood, which is always lively, has great food.', exampleVi: 'Khu phố luôn sôi động này có đồ ăn rất ngon.' },
      ],
      patterns: [
        {
          en: 'I live in [City], which is famous for... My favorite spot is [Place], where I often...',
          vi: 'Tôi sống ở [Thành phố], nơi nổi tiếng về... Điểm yêu thích của tôi là [Địa điểm], nơi tôi hay...',
        },
      ],
      pronunciation: [
        {
          sound: 'which is famous for · where I often go',
          ipa: '/wɪtʃɪz ˈfeɪməs fɚ/',
          tip: { vi: 'Giữ nhịp ngắt nghỉ nhẹ ở dấu phẩy để người nghe không bị ngợp thông tin.', en: 'Use brief comma pauses so listeners absorb each detail.' },
          example: 'which is famous for · who works with me',
        },
      ],
      audioLines: [
        'I live in Da Nang, which is a coastal city in central Vietnam.',
        'My office, which is only ten minutes from the beach, has a bright open workspace.',
        'My manager, who moved here from Singapore, loves taking the team out for seafood.',
        'Our favorite spot is by the river, where we often grab iced coffee after work, which helps everyone unwind.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm phần giới thiệu 60 giây về nơi bạn sống hoặc làm việc.', en: 'Listen to the model and record your 60-second tour.' },
      ],
      voicePromptEn: 'I work in a bright office, which is near the river, where my team often grabs coffee.',
      voicePromptVi: 'Tôi làm việc ở một văn phòng sáng sủa gần bờ sông, nơi nhóm tôi hay đi uống cà phê.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ghép câu nhanh với who / which / where!', en: 'Day 6: Relative Clause Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week160-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ghép câu với who / which / where', en: 'Speed Drill: Non-Defining Clauses' },
      subtitle: { vi: 'Chèn thông tin phụ trong 4–5 giây không dùng "that"', en: 'Add parenthetical details in 4–5 seconds without "that"' },
      goal: {
        vi: 'Phản xạ nhanh ghép thông tin bổ sung vào câu chính dùng đúng who, which, where.',
        en: 'Combine main and extra details fluently using who, which, and where.',
      },
      intro: {
        vi: 'Nhớ quy tắc vàng: sau dấu phẩy chỉ dùng who / whose / which / where — tuyệt đối không dùng "that"!',
        en: 'Golden rule: after a comma use who / whose / which / where — never "that"!',
      },
      vocab: [
        { en: 'remote', ipa: '/rɪˈmoʊt/', vi: 'từ xa', example: 'My job, which is fully remote, gives me flexibility.', exampleVi: 'Công việc làm từ xa hoàn toàn giúp tôi linh hoạt.' },
      ],
      patterns: [
        {
          en: '[Subject], who/which/where [extra info], [main verb].',
          vi: '[Chủ ngữ], thông tin thêm, [động từ chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'Comma pause + pitch drop',
          ipa: '/ˈkɑːmə pɔːz/',
          tip: { vi: 'Hạ nhẹ giọng ở phần thông tin phụ.', en: 'Drop pitch slightly on the extra clause.' },
          example: 'My boss, who is very supportive, approved it.',
        },
      ],
      audioLines: [
        'My laptop, which I bought last year, still runs super fast!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'My mentor, who lives in Toronto, gave me great advice, which really boosted my confidence.',
      voicePromptVi: 'Người hướng dẫn của tôi ở Toronto đã cho lời khuyên rất hay, điều đó giúp tôi tự tin hơn hẳn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai dẫn đồng nghiệp Daniel tham quan văn phòng & thành phố!', en: 'Day 7: Role-play giving Daniel a city & office tour!' },
      speedDrill: [
        {
          id: 'w160-sd1',
          questionEn: 'Describe your favorite coworker and add one extra fact about them.',
          questionVi: 'Mô tả một đồng nghiệp bạn quý và chèn thêm 1 thông tin phụ bằng ", who ... ,".',
          responseSeconds: 5,
          modelAnswerEn: 'My coworker Lan, who speaks great English, always helps new teammates.',
          hintVi: 'Dùng "[Tên], who ..., [động từ chính]".',
        },
        {
          id: 'w160-sd2',
          questionEn: 'Talk about your phone or laptop and add when you bought it.',
          questionVi: 'Nói về điện thoại hoặc laptop của bạn và thêm thời điểm bạn mua nó.',
          responseSeconds: 5,
          modelAnswerEn: 'My laptop, which I bought two years ago, still works smoothly.',
          hintVi: 'Dùng ", which ... ," (không dùng "that").',
        },
        {
          id: 'w160-sd3',
          questionEn: 'Mention a café or park and say what you usually do there.',
          questionVi: 'Nhắc tới một quán cà phê hoặc công viên và nói bạn hay làm gì ở đó.',
          responseSeconds: 5,
          modelAnswerEn: 'I love Central Park, where I usually go jogging on Sunday mornings.',
          hintVi: 'Dùng ", where ...".',
        },
        {
          id: 'w160-sd4',
          questionEn: 'Friday is a company holiday. Add what that means for you.',
          questionVi: 'Thứ Sáu là ngày nghỉ của công ty. Nói thêm điều đó có nghĩa là gì với bạn.',
          responseSeconds: 5,
          modelAnswerEn: 'Friday is a company holiday, which means we get a three-day weekend!',
          hintVi: 'Dùng ", which means ...".',
        },
        {
          id: 'w160-sd5',
          questionEn: 'Describe a friend whose hobby or job is interesting.',
          questionVi: 'Mô tả một người bạn có sở thích hoặc công việc thú vị (dùng ", whose ... ,").',
          responseSeconds: 5,
          modelAnswerEn: 'My friend Tom, whose sister is a pilot, loves traveling.',
          hintVi: 'Dùng ", whose ... ,".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week160-roleplay',
      title: { vi: 'Nhập vai: Dẫn đồng nghiệp Daniel tham quan thành phố', en: 'Role-Play: City & Office Tour with Daniel' },
      subtitle: { vi: 'Giới thiệu người, địa điểm và câu chuyện bên lề tự nhiên', en: 'Share rich local details using non-defining clauses' },
      goal: {
        vi: 'Hoàn thành hội thoại 8 lượt dẫn khách tham quan, dùng mượt who, which, where.',
        en: 'Complete an 8-turn tour using who, which, and where naturally.',
      },
      intro: {
        vi: 'Daniel từ văn phòng chi nhánh khác mới bay sang công tác. Hãy dẫn anh ấy đi một vòng văn phòng và giới thiệu vài điểm hay quanh khu vực!',
        en: 'Daniel is visiting from another branch. Show him around the office and nearby neighborhood!',
      },
      vocab: [
        { en: 'landmark', ipa: '/ˈlænd.mɑːrk/', vi: 'địa danh nổi tiếng', example: 'That bridge is a local landmark.', exampleVi: 'Cây cầu đó là một địa danh nổi tiếng ở đây.' },
      ],
      patterns: [
        {
          en: 'This is [Name/Place], who/which/where...',
          vi: 'Đây là [Tên/Địa điểm], người/nơi mà...',
        },
      ],
      pronunciation: [
        {
          sound: 'Comma pauses in storytelling',
          ipa: '/ˈkɑːmə pɔːzɪz/',
          tip: { vi: 'Giữ giọng thân thiện, hiếu khách và ngắt nhẹ ở dấu phẩy.', en: 'Keep a warm, welcoming tone with natural comma pauses.' },
          example: 'who leads · which opened · where we eat',
        },
      ],
      audioLines: [
        'Welcome to our office, which opened last year, and let me introduce our lead, who loves coffee.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Daniel và tự đánh giá.', en: 'Complete the 8-turn role-play with Daniel and self-rate.' },
      ],
      voicePromptEn: 'That is our design corner, where the team brainstorms, which gets pretty lively.',
      voicePromptVi: 'Kia là góc thiết kế, nơi cả nhóm hay thảo luận ý tưởng, không khí lúc nào cũng sôi nổi.',
      nextDayTeaser: { vi: 'Tuần 161: Quá khứ hoàn thành cơ bản: had done before…!', en: 'Week 161: Past Perfect Basics!' },
      rolePlay: {
        scenario: { vi: 'Dẫn đồng nghiệp Daniel mới tới công tác đi tham quan văn phòng và khu phố.', en: 'Giving visiting colleague Daniel a tour of the office and neighborhood.' },
        partnerName: 'Daniel',
        learnerRole: 'Đồng nghiệp chủ nhà (Host Colleague)',
        lines: [
          { speaker: 'partner', en: 'Thanks for showing me around! This building looks brand new.', vi: 'Cảm ơn đã dẫn mình đi xem nhé! Tòa nhà này trông mới tinh luôn.' },
          { speaker: 'learner', en: 'Welcome! Yes, our new office, which opened just last year, is on the fifth floor.', vi: 'Chào mừng bạn! Đúng rồi, văn phòng mới của tụi mình, mới mở năm ngoái thôi, nằm ở tầng 5.', hint: { vi: 'Dùng ", which ... ,".', en: 'Use ", which ... ,".' } },
          { speaker: 'partner', en: 'Awesome view! Who is that over by the whiteboard?', vi: 'View đẹp quá! Ai đứng bên bảng trắng kia thế?' },
          { speaker: 'learner', en: 'That is Linh, who leads our product team. She is great to work with!', vi: 'Đó là chị Linh, người dẫn dắt đội sản phẩm bên mình. Làm việc với chị ấy thích lắm!', hint: { vi: 'Dùng ", who ...".', en: 'Use ", who ...".' } },
          { speaker: 'partner', en: 'I will definitely say hi later. Where do you guys usually go for lunch?', vi: 'Chắc chắn lát mình sẽ qua chào. Mọi người hay đi ăn trưa ở đâu thế?' },
          { speaker: 'learner', en: 'We usually walk to Market Street, where there are tons of affordable cafés.', vi: 'Tụi mình hay đi bộ ra phố Market, nơi có rất nhiều quán cà phê giá phải chăng.', hint: { vi: 'Dùng ", where ...".', en: 'Use ", where ...".' } },
          { speaker: 'partner', en: 'Sounds delicious! Do you have a busy afternoon today?', vi: 'Nghe ngon đấy! Chiều nay bạn có bận lắm không?' },
          { speaker: 'learner', en: 'Actually, our afternoon meeting was moved to Friday, which means we can take a longer lunch!', vi: 'Thực ra cuộc họp chiều nay được dời sang thứ Sáu rồi, điều đó có nghĩa là tụi mình ăn trưa thong thả được!', hint: { vi: 'Dùng ", which means ...".', en: 'Use ", which means ...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w160-c1', label: { vi: 'Dùng chính xác who, which, where (không dùng "that")', en: 'Accurate who, which, where (no "that")' }, description: { vi: 'Dùng đúng đại từ quan hệ không xác định cho người, vật, nơi chốn.', en: 'Used correct non-defining pronouns without "that".' }, maxPoints: 5 },
        { id: 'w160-c2', label: { vi: 'Dùng được ", which means..." bình luận cả câu', en: 'Used sentence-level ", which means..."' }, description: { vi: 'Kết nối mượt nguyên nhân/kết quả ở lượt cuối.', en: 'Connected cause/result smoothly.' }, maxPoints: 5 },
        { id: 'w160-c3', label: { vi: 'Ngắt nghỉ dấu phẩy và hạ tông giọng tự nhiên', en: 'Natural comma pauses and intonation' }, description: { vi: 'Tạo nhịp điệu rõ ràng giữa ý chính và ý phụ.', en: 'Clear rhythmic separation of extra info.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_161 = buildWeekLessons({
  weekNumber: 161,
  level: 'Level A2→B1',
  weekTitleVi: 'Quá khứ hoàn thành cơ bản: had done before…',
  weekTitleEn: 'Past Perfect Basics: had done before…',
  days: [
    {
      dayNumber: 1,
      slug: 'past-perfect-timeline-anchor',
      title: { vi: 'Mốc thời gian trước quá khứ: had + V3', en: 'Before Another Past Event: had + V3' },
      subtitle: { vi: 'by the time, before, already + had done', en: 'Show which past action happened first' },
      goal: {
        vi: 'Dùng "had + V3" để chỉ hành động xảy ra TRƯỚC một mốc thời gian hoặc hành động khác trong quá khứ.',
        en: 'Use "had + V3" to show an action happened before another past event.',
      },
      intro: {
        vi: 'Khi kể chuyện quá khứ, nếu hai việc xảy ra ở hai thời điểm khác nhau, việc xảy ra TRƯỚC dùng quá khứ hoàn thành (had + V3), việc xảy ra SAU dùng quá khứ đơn (V2).',
        en: 'When telling a past story with two events, the earlier action uses Past Perfect (had + V3) and the later action uses Past Simple (V2).',
      },
      vocab: [
        { en: 'by the time', ipa: '/baɪ ðə taɪm/', vi: 'vào lúc mà (đã muộn/xong rồi)', example: 'By the time we arrived, the movie had already started.', exampleVi: 'Vào lúc chúng tôi tới, bộ phim đã bắt đầu rồi.' },
        { en: 'already', ipa: '/ɔːlˈred.i/', vi: 'đã ... rồi', example: 'She had already left the office when I called.', exampleVi: 'Cô ấy đã rời văn phòng rồi khi tôi gọi.' },
        { en: 'just', ipa: '/dʒʌst/', vi: 'vừa mới', example: 'I had just fallen asleep when the alarm rang.', exampleVi: 'Tôi vừa mới ngủ thiếp đi thì chuông báo thức reo.' },
        { en: 'check in', ipa: '/tʃek ɪn/', vi: 'làm thủ tục nhận phòng/chuyến bay', example: 'They had checked in online before arriving at the airport.', exampleVi: 'Họ đã làm thủ tục trực tuyến trước khi tới sân bay.' },
      ],
      patterns: [
        {
          en: 'By the time [S + V2], [S + had already + V3].',
          vi: 'Vào lúc [việc sau xảy ra], [việc trước đã xảy ra rồi].',
        },
        {
          en: '[S + had + V3] before [S + V2].',
          vi: '[Ai đó đã làm gì] trước khi [việc khác xảy ra].',
        },
      ],
      pronunciation: [
        {
          sound: 'Contraction: I’d /aɪd/ · we’d /wiːd/ · she’d /ʃiːd/',
          ipa: '/aɪd ˈɔːlredi · wiːd dʒʌst/',
          tip: { vi: 'Trong giao tiếp tự nhiên, "had" thường rút gọn thành "\'d" (I\'d, we\'d, they\'d) hoặc đọc nhẹ /həd/.', en: 'In natural speech, "had" contracts to "\'d" (I\'d, we\'d, she\'d) or reduces to /həd/.' },
          example: 'By the time I got there, they’d already left.',
        },
      ],
      audioLines: [
        'By the time I reached the station, the last train had already left.',
        'We had booked the hotel two weeks before the festival started.',
        'I had just finished cooking dinner when my friends knocked on the door.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập đọc dạng rút gọn "\'d" (they\'d, we\'d, I\'d).', en: 'Listen to the 3 lines and practice "\'d" contractions.' },
      ],
      voicePromptEn: 'By the time I arrived at the café, my friend had already ordered coffee.',
      voicePromptVi: 'Vào lúc tôi tới quán cà phê, bạn tôi đã gọi cà phê sẵn rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Giải thích nguyên nhân trong quá khứ với "because I had..."!', en: 'Day 2: Explaining past causes with had + V3!' },
    },
    {
      dayNumber: 2,
      slug: 'past-perfect-causes-realizations',
      title: { vi: 'Giải thích nguyên nhân quá khứ: realized I had...', en: 'Past Causes & Realizations: realized I had...' },
      subtitle: { vi: 'because I had forgotten, noticed someone had taken', en: 'Explain why something happened in the past' },
      goal: {
        vi: 'Dùng quá khứ hoàn thành sau "realized", "noticed", "because" để giải thích lý do.',
        en: 'Use Past Perfect after "realized", "noticed", and "because" to explain causes.',
      },
      intro: {
        vi: 'Khi bạn nhận ra (realized) một lỗi đã xảy ra trước đó—ví dụ quên mang ví hay quên khóa cửa—hãy dùng "realized I had + V3".',
        en: 'When you realize a mistake happened earlier—like forgetting your wallet—use "realized I had + V3".',
      },
      vocab: [
        { en: 'realize', ipa: '/ˈriː.ə.laɪz/', vi: 'nhận ra', example: 'I realized I had left my keys on the kitchen table.', exampleVi: 'Tôi nhận ra mình đã để quên chìa khóa trên bàn bếp.' },
        { en: 'notice', ipa: '/ˈnoʊ.tɪs/', vi: 'nhận thấy, để ý thấy', example: 'She noticed someone had moved her bike.', exampleVi: 'Cô ấy để ý thấy ai đó đã dắt xe đạp của mình đi.' },
        { en: 'charge', ipa: '/tʃɑːrdʒ/', vi: 'sạc pin; tính phí', example: 'My phone died because I had forgotten to charge it.', exampleVi: 'Điện thoại tôi sập nguồn vì tôi quên sạc.' },
        { en: 'lock', ipa: '/lɑːk/', vi: 'khóa (cửa)', example: 'We worried because we were not sure if we had locked the door.', exampleVi: 'Chúng tôi lo lắng vì không chắc đã khóa cửa chưa.' },
      ],
      patterns: [
        {
          en: 'I [realized / noticed] that I had [forgotten / left / lost]...',
          vi: 'Tôi [nhận ra / để ý thấy] rằng mình đã [quên / bỏ lại / làm mất]...',
        },
        {
          en: '[Past result] because [S + had + V3].',
          vi: '[Kết quả quá khứ] bởi vì [đã làm gì trước đó].',
        },
      ],
      pronunciation: [
        {
          sound: 'realized /ˈriː.ə.laɪzd/ · forgotten /fɚˈɡɑːt.ən/',
          ipa: '/ˈriːəlaɪzd aɪd/',
          tip: { vi: 'Đọc rõ 3 âm tiết "RE-uh-lized" và nối mượt sang "I\'d".', en: 'Pronounce "realized" clearly with 3 syllables: RE-uh-lized.' },
          example: 'realized I’d left · forgotten to charge',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Why did you miss my call at the airport yesterday?' },
        { speaker: 'B', speakerLabel: 'Ethan', text: 'My phone died! I realized on the cab ride that I had forgotten to charge it overnight.' },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Oh no! Did you still make your flight?' },
        { speaker: 'B', speakerLabel: 'Ethan', text: 'Barely! And then at the gate, I noticed I had left my headphones in the taxi.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and answer the Listening Quiz.' },
      ],
      voicePromptEn: 'I was late because I realized I had left my passport at home.',
      voicePromptVi: 'Tôi bị muộn vì nhận ra mình đã để quên hộ chiếu ở nhà.',
      nextDayTeaser: { vi: 'Ngày 3: Trải nghiệm lần đầu tiên: had never seen before...!', en: 'Day 3: First-time experiences with had never!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w161d2-q1',
            question: { vi: 'Tại sao điện thoại của Ethan bị sập nguồn?', en: 'Why did Ethan’s phone die?' },
            options: ['It broke on the plane', 'He had forgotten to charge it overnight', 'He turned it off'],
            correctIndex: 1,
            explanation: { vi: 'Ethan nói: "I had forgotten to charge it overnight."', en: 'He had forgotten to charge it overnight.' },
          },
          {
            id: 'w161d2-q2',
            question: { vi: 'Ethan nhận thấy mình đã bỏ quên thứ gì trên taxi?', en: 'What did Ethan notice he had left in the taxi?' },
            options: ['His passport', 'His charger', 'His headphones'],
            correctIndex: 2,
            explanation: { vi: 'Ethan nói: "I had left my headphones in the taxi."', en: 'He left his headphones in the taxi.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'past-perfect-never-before',
      title: { vi: 'Trải nghiệm đầu tiên: had never + V3 before', en: 'First Times in the Past: had never + V3 before' },
      subtitle: { vi: 'until then, never ... before, by the age of', en: 'Describe milestones and first-time experiences' },
      goal: {
        vi: 'Kể về lần đầu tiên trong quá khứ dùng "had never ... before" và "until then".',
        en: 'Talk about past milestones and first-time experiences accurately.',
      },
      intro: {
        vi: 'Để nhấn mạnh trước một chuyến đi hay sự kiện nào đó bạn chưa từng trải qua điều gì, hãy dùng "I had never + V3 + before".',
        en: 'To emphasize that you had never experienced something before a past trip or milestone, use "I had never + V3 + before".',
      },
      vocab: [
        { en: 'until then', ipa: '/ənˈtɪl ðen/', vi: 'cho đến tận lúc đó', example: 'Until then, I had never seen snow in real life.', exampleVi: 'Cho đến tận lúc đó, tôi chưa bao giờ thấy tuyết ngoài đời thật.' },
        { en: 'scenery', ipa: '/ˈsiː.nɚ.i/', vi: 'phong cảnh', example: 'We had never seen such dramatic mountain scenery.', exampleVi: 'Chúng tôi chưa từng thấy cảnh núi non hùng vĩ như thế.' },
        { en: 'thrilled', ipa: '/θrɪld/', vi: 'vô cùng phấn khích', example: 'I was thrilled because I had never flown abroad before.', exampleVi: 'Tôi vô cùng phấn khích vì trước đó chưa từng bay ra nước ngoài.' },
        { en: 'fluent', ipa: '/ˈfluː.ənt/', vi: 'lưu loát', example: 'By 2022, she had lived in Seoul for five years.', exampleVi: 'Tính đến năm 2022, cô ấy đã sống ở Seoul được 5 năm.' },
      ],
      patterns: [
        {
          en: 'Before [that trip / 2022], I had never [V3] before.',
          vi: 'Trước [chuyến đi đó / năm 2022], tôi chưa bao giờ [làm gì] trước đây.',
        },
      ],
      pronunciation: [
        {
          sound: 'had never /hæd ˈnev.ɚ/ · thrilled /θrɪld/',
          ipa: '/aɪd ˈnevɚ · θrɪld/',
          tip: { vi: 'Thổi nhẹ âm /θ/ trong "thrilled" (đặt đầu lưỡi giữa hai hàm răng).', en: 'Use a gentle voiceless /θ/ at the start of "thrilled".' },
          example: 'I’d never tried · I’d never seen · thrilled',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Jules', text: 'How was your first trip to Hokkaido last winter?' },
        { speaker: 'B', speakerLabel: 'Vy', text: 'Unforgettable! Until then, I had never seen real snow before.' },
        { speaker: 'A', speakerLabel: 'Jules', text: 'Did you try skiing too?' },
        { speaker: 'B', speakerLabel: 'Vy', text: 'Yes! I was nervous because I had never skied in my life, but the instructor was super patient.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Before last winter, I had never seen real snow or tried skiing before.',
      voicePromptVi: 'Trước mùa đông năm ngoái, tôi chưa bao giờ thấy tuyết thật hay thử trượt tuyết bao giờ.',
      nextDayTeaser: { vi: 'Ngày 4: Tường thuật lại lời nói quá khứ với Past Perfect!', en: 'Day 4: Reported speech with Past Perfect!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w161d3-q1',
            question: { vi: 'Trước chuyến đi Hokkaido, Vy chưa từng thấy gì?', en: 'What had Vy never seen before her Hokkaido trip?' },
            options: ['A mountain', 'Real snow', 'A ski resort'],
            correctIndex: 1,
            explanation: { vi: 'Vy nói: "Until then, I had never seen real snow before."', en: 'She had never seen real snow.' },
          },
          {
            id: 'w161d3-q2',
            question: { vi: 'Tại sao Vy thấy hồi hộp khi trượt tuyết?', en: 'Why was Vy nervous about skiing?' },
            options: ['The weather was freezing', 'She had never skied in her life', 'The instructor was strict'],
            correctIndex: 1,
            explanation: { vi: 'Vy nói: "because I had never skied in my life."', en: 'She had never skied before.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'past-perfect-reported-speech',
      title: { vi: 'Kể lại lời nói: She told me she had...', en: 'Reported Events: She told me she had...' },
      subtitle: { vi: 'Lùi thì tự nhiên khi tường thuật lại câu chuyện', en: 'Shift past events back naturally in reported speech' },
      goal: {
        vi: 'Tường thuật lại thông tin người khác đã nói ở quá khứ dùng "told me / said / asked if ... had + V3".',
        en: 'Report what someone said earlier using Past Perfect accurately.',
      },
      intro: {
        vi: 'Khi kể lại lời ai đó đã nói hôm qua (ví dụ: "Tôi đã gửi file rồi"), ta lùi về quá khứ hoàn thành: "She told me she had already sent the file."',
        en: 'When reporting what someone said in the past ("I sent the file"), shift it to Past Perfect: "She told me she had sent the file."',
      },
      vocab: [
        { en: 'confirm', ipa: '/kənˈfɜːrm/', vi: 'xác nhận', example: 'He confirmed that he had received our payment.', exampleVi: 'Anh ấy xác nhận rằng đã nhận được thanh toán của chúng tôi.' },
        { en: 'mention', ipa: '/ˈmen.ʃən/', vi: 'nhắc tới, đề cập', example: 'She mentioned she had visited Rome twice.', exampleVi: 'Cô ấy nhắc tới việc đã thăm Rome hai lần.' },
        { en: 'promise', ipa: '/ˈprɑː.mɪs/', vi: 'hứa', example: 'They thought they had booked the bigger room.', exampleVi: 'Họ tưởng rằng mình đã đặt phòng lớn hơn.' },
      ],
      patterns: [
        {
          en: '[Name] told me (that) [he/she] had already [V3].',
          vi: '[Ai đó] bảo tôi rằng [anh/cô ấy] đã [làm gì] rồi.',
        },
        {
          en: 'I asked if [they] had [V3] yet.',
          vi: 'Tôi hỏi xem [họ] đã [làm gì] chưa.',
        },
      ],
      pronunciation: [
        {
          sound: 'asked if /æskt ɪf/ · told me she’d /toʊld miː ʃiːd/',
          ipa: '/æsktɪf · toʊld miː ʃiːd/',
          tip: { vi: 'Nối /t/ cuối "asked" sang "if" và rút gọn "she had" thành "she\'d".', en: 'Link /t/ in "asked" to "if" and contract "she had" to "she\'d".' },
          example: 'told me he’d sent it · asked if we’d finished',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nora', text: 'Did the hotel fix our reservation?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Yes! The manager apologized and said someone had mixed up our dates.' },
        { speaker: 'A', speakerLabel: 'Nora', text: 'Did you ask if they had kept our ocean-view room?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'I did, and she confirmed they had saved it for us!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'The manager told me someone had mixed up the dates, but confirmed they had saved our room.',
      voicePromptVi: 'Quản lý bảo tôi có người đã nhầm ngày, nhưng xác nhận họ vẫn giữ phòng cho chúng tôi.',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một sự cố nhớ đời trong 1 phút dùng Past Perfect!', en: 'Day 5: 1-minute past story with Past Perfect!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w161d4-q1',
            question: { vi: 'Quản lý khách sạn giải thích chuyện gì đã xảy ra?', en: 'What did the hotel manager say had happened?' },
            options: ['Someone had mixed up their dates', 'The room was under repair', 'Their payment had failed'],
            correctIndex: 0,
            explanation: { vi: 'Sam nói: "someone had mixed up our dates."', en: 'Someone had mixed up their dates.' },
          },
          {
            id: 'w161d4-q2',
            question: { vi: 'Khách sạn có giữ phòng hướng biển cho họ không?', en: 'Had the hotel saved their ocean-view room?' },
            options: ['No, it was sold out', 'Yes, they had saved it', 'Only for one night'],
            correctIndex: 1,
            explanation: { vi: 'Sam nói: "she confirmed they had saved it for us!"', en: 'Yes, they confirmed they had saved it.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week161-past-story',
      title: { vi: 'Tổng hợp: Kể lại một tình huống bất ngờ 1 phút', en: 'Review: 1-Minute Twist Story' },
      subtitle: { vi: 'Sắp xếp thứ tự trước–sau rõ ràng bằng Past Perfect & Past Simple', en: 'Sequence earlier and later past events clearly' },
      goal: {
        vi: 'Kể lại một câu chuyện có tình huống bất ngờ trong 1 phút, phân biệt chuẩn had + V3 và V2.',
        en: 'Tell a 1-minute story with accurate Past Perfect and Past Simple sequencing.',
      },
      intro: {
        vi: 'Bài nói hôm nay giúp bạn kể chuyện quá khứ có chiều sâu: thiết lập bối cảnh bằng "had + V3" trước khi bước vào nút thắt.',
        en: 'Today you set the scene with Past Perfect before delivering the main twist in Past Simple.',
      },
      vocab: [
        { en: 'lock oneself out', ipa: '/lɑːk wʌnˈself aʊt/', vi: 'tự khóa cửa nhốt mình ở ngoài', example: 'I locked myself out of my apartment.', exampleVi: 'Tôi tự khóa nhốt mình ở ngoài căn hộ.' },
      ],
      patterns: [
        {
          en: 'When I got to [place], I realized I had [V3]. Fortunately, [someone] had already [V3].',
          vi: 'Khi tôi tới [nơi], tôi nhận ra mình đã [làm gì]. May mắn là [ai đó] đã [làm gì] sẵn rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d left · I’d forgotten · she’d kept',
          ipa: '/aɪd left · aɪd fɚˈɡɑːtən/',
          tip: { vi: 'Giữ âm /d/ nhẹ ở dạng rút gọn "\'d" trước động từ V3.', en: 'Keep a light /d/ in "\'d" contractions before the past participle.' },
          example: 'I’d left · I’d forgotten · we’d planned',
        },
      ],
      audioLines: [
        'Last month I flew to Da Lat for a weekend wedding.',
        'When I arrived at the hotel, I realized I had left my suit jacket at home.',
        'I panicked because I had never attended a formal wedding without a jacket before.',
        'Thankfully, my friend had packed an extra blazer just in case, which saved the day!',
      ],
      missionSteps: [
        { vi: 'Nghe câu chuyện mẫu và thu âm câu chuyện 60 giây của riêng bạn.', en: 'Listen to the sample story and record your own 60-second story.' },
      ],
      voicePromptEn: 'When I arrived, I realized I had forgotten my jacket, but my friend had packed an extra one.',
      voicePromptVi: 'Khi tới nơi tôi nhận ra mình quên áo vest, nhưng may là bạn tôi đã mang dư một chiếc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chia nhanh had + V3 trong 4–5 giây!', en: 'Day 6: Past Perfect Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week161-speed-drill',
      title: { vi: 'Phản xạ nhanh: Kể việc xảy ra trước quá khứ', en: 'Speed Drill: Past Perfect Sequencing' },
      subtitle: { vi: 'Phản xạ đúng had + V3 trong 4–5 giây', en: 'Sequence past events accurately in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi giải thích lý do hoặc thứ tự sự kiện quá khứ.',
        en: 'Respond quickly with accurate Past Perfect forms.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 câu hỏi tình huống quá khứ, nhớ dùng "had + V3" cho việc xảy ra trước nhé!',
        en: 'Answer 5 past-event prompts using "had + V3" for the earlier action!',
      },
      vocab: [
        { en: 'sell out', ipa: '/sel aʊt/', vi: 'bán hết sạch', example: 'Tickets had sold out.', exampleVi: 'Vé đã bán hết sạch rồi.' },
      ],
      patterns: [
        {
          en: 'By the time..., it had already...',
          vi: 'Vào lúc..., nó đã... rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'had already · had never',
          ipa: '/hæd ɔːlˈredi · hæd ˈnevɚ/',
          tip: { vi: 'Đọc rõ dạng V3 bất quy tắc: left, forgotten, started, eaten.', en: 'Keep irregular past participles crisp: left, forgotten, started, eaten.' },
          example: 'had already started · had never tried',
        },
      ],
      audioLines: [
        'Why did you miss the bus? By the time I got to the stop, it had already left!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'By the time I arrived, the concert had started and tickets had sold out.',
      voicePromptVi: 'Vào lúc tôi tới, buổi hòa nhạc đã bắt đầu và vé đã bán hết sạch rồi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kể lại sự cố du lịch với bạn thân Chloe!', en: 'Day 7: Role-play explaining a travel mix-up to Chloe!' },
      speedDrill: [
        {
          id: 'w161-sd1',
          questionEn: 'You got to the cinema at 7:15, and the movie started at 7:00. What happened?',
          questionVi: 'Bạn tới rạp lúc 7:15, phim chiếu lúc 7:00. Chuyện gì xảy ra?',
          responseSeconds: 4,
          modelAnswerEn: 'By the time I got to the cinema, the movie had already started.',
          hintVi: 'Dùng "By the time..., the movie had already started."',
        },
        {
          id: 'w161-sd2',
          questionEn: 'You reached for your wallet at the café, and it wasn’t in your bag. Why?',
          questionVi: 'Bạn sờ túi lấy ví ở quán cà phê nhưng không thấy. Tại sao?',
          responseSeconds: 4,
          modelAnswerEn: 'I realized I had left my wallet at home.',
          hintVi: 'Dùng "I realized I had left...".',
        },
        {
          id: 'w161-sd3',
          questionEn: 'You visited Japan last year for the very first time. How do you describe it?',
          questionVi: 'Năm ngoái bạn đi Nhật lần đầu tiên trong đời. Bạn kể thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Before last year, I had never visited Japan before.',
          hintVi: 'Dùng "had never visited ... before".',
        },
        {
          id: 'w161-sd4',
          questionEn: 'Why was your friend full when you offered them pizza?',
          questionVi: 'Tại sao bạn của bạn lại no khi bạn mời ăn pizza?',
          responseSeconds: 4,
          modelAnswerEn: 'Because she had already eaten dinner before coming over.',
          hintVi: 'Dùng "had already eaten".',
        },
        {
          id: 'w161-sd5',
          questionEn: 'What did your teammate tell you about the report yesterday?',
          questionVi: 'Hôm qua đồng đội bảo bạn gì về bản báo cáo?',
          responseSeconds: 5,
          modelAnswerEn: 'He told me he had already sent it to the client.',
          hintVi: 'Dùng "told me he had...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week161-roleplay',
      title: { vi: 'Nhập vai: Kể lại sự cố đặt phòng với Chloe', en: 'Role-Play: Explaining a Hotel Mix-Up to Chloe' },
      subtitle: { vi: 'Kể chuỗi sự kiện trước–sau tự nhiên trong 8 lượt', en: 'Sequence past events naturally in an 8-turn chat' },
      goal: {
        vi: 'Kể lại trôi chảy một sự cố du lịch dùng Past Perfect trong hội thoại 8 lượt.',
        en: 'Recount a travel mix-up fluently using Past Perfect across 8 turns.',
      },
      intro: {
        vi: 'Bạn vừa đi du lịch cuối tuần về và đang kể cho Chloe nghe chuyện khách sạn nhầm lịch đặt phòng nhưng cuối cùng lại ổn thỏa.',
        en: 'You just got back from a weekend trip and are telling Chloe about a funny hotel mix-up.',
      },
      vocab: [
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'suôn sẻ, trôi chảy', example: 'Everything went smoothly after that.', exampleVi: 'Sau đó mọi thứ diễn ra suôn sẻ.' },
      ],
      patterns: [
        {
          en: 'When we got there, we realized... Luckily, I had already...',
          vi: 'Khi tới nơi chúng tôi nhận ra... May là trước đó tôi đã...',
        },
      ],
      pronunciation: [
        {
          sound: 'we’d booked · they’d mixed up · I’d saved',
          ipa: '/wiːd bʊkt · ðeɪd mɪkst ʌp/',
          tip: { vi: 'Dùng dạng rút gọn "\'d" tự nhiên khi kể chuyện với bạn bè.', en: 'Use natural "\'d" contractions when chatting with a friend.' },
          example: 'we’d booked · I’d saved · had never stayed',
        },
      ],
      audioLines: [
        'By the time we checked in, they’d mixed up our room, but luckily I’d saved the email.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Chloe và tự chấm điểm.', en: 'Complete the 8-turn role-play with Chloe and self-rate.' },
      ],
      voicePromptEn: 'By the time we arrived, they had given away our room, but luckily I had saved the receipt.',
      voicePromptVi: 'Khi chúng tôi tới, họ đã giao phòng cho người khác, nhưng may là tôi đã lưu lại biên lai.',
      nextDayTeaser: { vi: 'Tuần 162: Tương lai tiếp diễn & Dự định dài hạn!', en: 'Week 162: Future Continuous & Long-Term Plans!' },
      rolePlay: {
        scenario: { vi: 'Kể cho bạn thân Chloe nghe về sự cố đặt phòng ở chuyến đi cuối tuần.', en: 'Telling your friend Chloe about a weekend hotel mix-up.' },
        partnerName: 'Chloe',
        learnerRole: 'Bạn thân vừa đi du lịch về (Returning Traveler)',
        lines: [
          { speaker: 'partner', en: 'Welcome back! How was your weekend trip to the coast?', vi: 'Chào mừng trở về! Chuyến đi biển cuối tuần vừa rồi thế nào?' },
          { speaker: 'learner', en: 'It was great overall, though we had a funny shock when we arrived at the hotel!', vi: 'Nhìn chung rất tuyệt, dù lúc mới tới khách sạn tụi mình hơi sốc một chút!', hint: { vi: 'Mở đầu tự nhiên.', en: 'Open the story naturally.' } },
          { speaker: 'partner', en: 'Oh no, what happened? Did you arrive too late?', vi: 'Ôi sao thế? Các bạn tới muộn quá à?' },
          { speaker: 'learner', en: 'Well, by the time we got there, they had already given our room to another guest!', vi: 'Ừ, vào lúc tụi mình tới nơi, họ đã giao phòng cho khách khác mất rồi!', hint: { vi: 'Dùng "by the time ... had already given".', en: 'Use "by the time ... had already given".' } },
          { speaker: 'partner', en: 'Wait, seriously?! Had you booked it online beforehand?', vi: 'Khoan, thật á?! Trước đó bạn đã đặt qua mạng chưa?' },
          { speaker: 'learner', en: 'Yes! Luckily I had saved the confirmation email, and the manager realized someone had mixed up the dates.', vi: 'Rồi chứ! May là mình đã lưu email xác nhận, và quản lý nhận ra có người đã xếp nhầm ngày.', hint: { vi: 'Dùng "had saved" và "had mixed up".', en: 'Use "had saved" and "had mixed up".' } },
          { speaker: 'partner', en: 'Phew! So where did you end up staying?', vi: 'May quá! Thế cuối cùng các bạn ở phòng nào?' },
          { speaker: 'learner', en: 'They upgraded us to a penthouse suite! Until then, I had never stayed in a suite like that before.', vi: 'Họ nâng hạng lên phòng penthouse cho tụi mình luôn! Trước đó mình chưa bao giờ ở phòng xịn như vậy.', hint: { vi: 'Dùng "Until then, I had never stayed... before".', en: 'Use "Until then, I had never stayed... before".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w161-c1', label: { vi: 'Phân biệt đúng Past Perfect (had + V3) và Past Simple (V2)', en: 'Accurate Past Perfect vs. Past Simple' }, description: { vi: 'Dùng đúng thứ tự sự kiện trước–sau.', en: 'Sequenced earlier and later past actions accurately.' }, maxPoints: 5 },
        { id: 'w161-c2', label: { vi: 'Dùng được từ nối thời gian (by the time, until then, before)', en: 'Used time anchors naturally' }, description: { vi: 'Kết nối mạch lạc câu chuyện.', en: 'Connected the narrative clearly.' }, maxPoints: 5 },
        { id: 'w161-c3', label: { vi: 'Rút gọn "\'d" và phát âm V3 rõ ràng', en: 'Natural "\'d" contractions and clear participles' }, description: { vi: 'Nghe tự nhiên như kể chuyện đời thật.', en: 'Sounded natural in storytelling.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_157_TO_161: LessonDay[] = [
  ...WEEK_157,
  ...WEEK_158,
  ...WEEK_159,
  ...WEEK_160,
  ...WEEK_161,
];
