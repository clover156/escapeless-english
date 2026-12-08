import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_382 = buildWeekLessons({
  weekNumber: 382,
  level: 'Level B2→C1',
  weekTitleVi: 'Shadowing diễn văn TED Talk: Nhịp điệu & Điểm dừng chiến lược',
  weekTitleEn: 'TED-Style Shadowing: Pacing & Strategic Pauses',
  days: [
    {
      dayNumber: 1,
      slug: 'ted-opening-pacing-and-strategic-pauses',
      title: {
        vi: 'Nhịp độ mở đầu & Điểm dừng chiến lược kiểu TED Talk',
        en: 'TED Opening Pacing & The Strategic Beat',
      },
      subtitle: {
        vi: 'cadence, pregnant pause, deliberate, gravitas',
        en: 'Use controlled rhythm and silence to hook listeners in 10 seconds',
      },
      goal: {
        vi: 'Làm chủ nhịp độ nói chậm rãi có chủ đích và điểm dừng chiến lược 1–2 giây ở phần mở đầu diễn văn kiểu TED.',
        en: 'Control opening cadence and hold deliberate 1–2 second pauses so your hook lands with authority.',
      },
      intro: {
        vi: 'Người nói trình độ B2 thường vội vàng lấp đầy mọi khoảng trống vì sợ bị ngắt lời. Ở trình độ C1, diễn giả TED dùng chính sự im lặng (pregnant pause) và nhịp điệu có tính toán (cadence) để tạo sức nặng ngay từ câu đầu tiên.',
        en: 'At B2, speakers often rush to fill every silence out of nervousness. At C1, TED-style presenters use deliberate cadence and well-timed silence to command attention from the very first sentence.',
      },
      vocab: [
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu lên xuống đều đặn và tự nhiên của giọng nói',
          example: 'A steady, unhurried cadence signals confidence before you even reach your main claim.',
          exampleVi: 'Nhịp điệu giọng nói vững vàng, không vội vã thể hiện sự tự tin ngay cả trước khi bạn chạm tới luận điểm chính.',
        },
        {
          en: 'pregnant pause',
          ipa: '/ˌpreɡ.nənt ˈpɔːz/',
          vi: 'khoảng lặng đầy hàm ý khiến người nghe chờ đợi điều sắp nói',
          example: 'She dropped a pregnant pause right after asking how many hours we waste in status meetings.',
          exampleVi: 'Cô ấy chèn một khoảng lặng đầy ẩn ý ngay sau câu hỏi chúng ta lãng phí bao nhiêu giờ trong các cuộc họp điểm danh.',
        },
        {
          en: 'deliberate',
          ipa: '/dɪˈlɪb.ɚ.ət/',
          vi: 'có chủ đích, khoan thai và được tính toán kỹ',
          example: 'Deliberate pacing gives complex ideas room to breathe instead of blurring together.',
          exampleVi: 'Nhịp nói khoan thai có chủ đích giúp các ý tưởng phức tạp có không gian thấm vào người nghe thay vì trôi tuột qua nhau.',
        },
        {
          en: 'gravitas',
          ipa: '/ˈɡræv.ə.tɑːs/',
          vi: 'phong thái điềm đạm, uy tín và sức nặng thuyết phục',
          example: 'Holding two seconds of silence after a key statistic adds unmistakable gravitas.',
          exampleVi: 'Giữ hai giây im lặng sau một số liệu then chốt tạo ra sức nặng uy tín không thể nhầm lẫn.',
        },
      ],
      patterns: [
        {
          en: 'Rather than rushing straight into slide two, hold a [deliberate] [pregnant pause] so your opening [cadence] carries real [gravitas].',
          vi: 'Thay vì lao thẳng sang trang chiếu thứ hai, hãy giữ một [khoảng lặng đầy chủ đích] để [nhịp điệu] mở đầu của bạn mang [sức nặng uy tín] thực sự.',
          note: {
            vi: 'Đếm thầm "one-thousand, two-thousand" ở cuối câu hỏi mở đầu để tránh ngắt nghỉ quá vội.',
            en: 'Silently count "one-thousand, two-thousand" after an opening hook before continuing.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'cadence /ˈkeɪ.dəns/ · gravitas /ˈɡræv.ə.tɑːs/',
          ipa: '/ˈkeɪ.dəns · ˈɡræv.ə.tɑːs/',
          tip: {
            vi: 'Nhấn âm đầu KAY trong "cadence" và âm đầu GRAV trong "gravitas"; giữ nguyên âm /ɑː/ mở rõ ở âm cuối.',
            en: 'Stress KAY in "cadence" and GRAV in "gravitas," keeping the final /-tɑːs/ open and crisp.',
          },
          example: 'cadence · pregnant pause · deliberate · gravitas',
        },
      ],
      audioLines: [
        'Great speakers do not fear two seconds of silence—they use it as punctuation.',
        'When you open a talk with a deliberate cadence, listeners lean in instead of tuning out.',
        'Ask a sharp question, then hold a pregnant pause long enough for curiosity to build.',
        'Controlled pacing gives even a simple observation genuine gravitas.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, sau đó nhại lại câu mở đầu tự chọn và giữ đúng 2 giây im lặng trước khi đọc câu thứ hai.',
          en: 'Listen to the 4 lines, then record a 2-sentence TED-style opening holding a full 2-second beat between sentences.',
        },
      ],
      voicePromptEn: 'A deliberate opening cadence paired with a pregnant pause lends immediate gravitas to your talk.',
      voicePromptVi: 'Nhịp mở đầu khoan thai có chủ đích kết hợp với khoảng lặng đầy ẩn ý mang lại sức nặng uy tín tức thì cho bài nói.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ngắt cụm ý (Thought Groups) khi shadowing diễn văn tốc độ tự nhiên & Bài kiểm tra nghe!',
        en: 'Day 2: Thought-group chunking and breath control in TED shadowing—plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'thought-group-chunking-and-breath-control',
      title: {
        vi: 'Ngắt cụm ý (Thought Groups) & Kiểm soát hơi thở khi shadowing',
        en: 'Thought-Group Chunking & Breath Control',
      },
      subtitle: {
        vi: 'thought group, enunciate, breath control, monotone',
        en: 'Break long C1 clauses into digestible spoken chunks',
      },
      goal: {
        vi: 'Chia các câu dài C1 thành từng cụm ý (thought groups) mạch lạc và giữ hơi thở ổn định để không hụt hơi cuối câu.',
        en: 'Segment complex C1 sentences into crisp thought groups with steady breath support.',
      },
      intro: {
        vi: 'Diễn giả TED nói khá nhanh nhưng người nghe vẫn hiểu từng chữ vì họ nói theo cụm ý (thought groups), không đọc đều đều từng từ một kiểu monotone. Hôm nay bạn luyện tai nghe ranh giới cụm ý và kiểm tra qua bài Listening Quiz.',
        en: 'TED speakers often talk briskly yet remain effortless to follow because they group words into clear thought chunks instead of speaking in a flat monotone. Today you train your ear for chunk boundaries.',
      },
      vocab: [
        {
          en: 'thought group',
          ipa: '/ˈθɔːt ɡruːp/',
          vi: 'cụm từ mang một đơn vị nghĩa hoàn chỉnh được nói liền mạch',
          example: 'Pausing briefly between each thought group keeps a twenty-word sentence crystal clear.',
          exampleVi: 'Ngừng ngắn giữa mỗi cụm ý giúp một câu dài hai mươi từ vẫn sáng rõ từng lớp nghĩa.',
        },
        {
          en: 'enunciate',
          ipa: '/ɪˈnʌn.si.eɪt/',
          vi: 'phát âm tròn vành rõ chữ từng phụ âm đầu và cuối',
          example: 'Even at brisk speed, top presenters enunciate final consonants cleanly.',
          exampleVi: 'Ngay cả khi nói tốc độ nhanh, các diễn giả hàng đầu vẫn phát âm rõ ràng các phụ âm cuối.',
        },
        {
          en: 'breath control',
          ipa: '/ˈbreθ kənˌtroʊl/',
          vi: 'kỹ năng điều tiết hơi thở để giọng không bị hụt ở cuối câu',
          example: 'Solid breath control prevents your voice from trailing off on the final clause.',
          exampleVi: 'Kiểm soát hơi thở vững vàng giúp giọng bạn không bị tụt hơi ở mệnh đề cuối câu.',
        },
        {
          en: 'monotone',
          ipa: '/ˈmɑː.nə.toʊn/',
          vi: 'giọng đều đều một tông thiếu lên xuống cảm xúc',
          example: 'Reading slides word for word almost always traps speakers in a flat monotone.',
          exampleVi: 'Đọc từng chữ trên trang chiếu gần như luôn đẩy người nói vào giọng điệu đều đều đơn điệu.',
        },
      ],
      patterns: [
        {
          en: 'Once you map each [thought group] and maintain steady [breath control], you can [enunciate] clearly without slipping into a [monotone].',
          vi: 'Khi bạn xác định từng [cụm ý] và giữ [hơi thở] ổn định, bạn có thể [phát âm rõ chữ] mà không rơi vào [giọng đều đều đơn điệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'enunciate /ɪˈnʌn.si.eɪt/ · monotone /ˈmɑː.nə.toʊn/',
          ipa: '/ɪˈnʌn.si.eɪt · ˈmɑː.nə.toʊn/',
          tip: {
            vi: 'Nhấn âm 2 NUN trong "enunciate" (/ɪˈnʌn.si.eɪt/) và âm đầu MON trong "monotone".',
            en: 'Stress NUN in "enunciate" and MON in "monotone" with a full /-toʊn/ vowel.',
          },
          example: 'thought group · enunciate · breath control · monotone',
        },
      ],
      audioLines: [
        'Notice how a complex sentence breaks naturally into three short thought groups.',
        'At every boundary, take a silent micro-breath instead of swallowing the ending sound.',
        'When you enunciate cleanly inside each chunk, listeners process abstract ideas effortlessly.',
        'Chunking turns flat monotone reading into vibrant spoken storytelling.',
      ],
      missionSteps: [
        {
          vi: 'Đánh dấu "/" vào các cụm ý trong câu mục tiêu, hoàn thành Listening Quiz 3 câu và thu âm lại theo đúng nhịp ngắt.',
          en: 'Mark chunk boundaries mentally, complete the 3-item Listening Quiz, and record the target sentence with clean pauses.',
        },
      ],
      voicePromptEn: 'Grouping ideas into crisp thought groups with steady breath control eliminates flat monotone delivery.',
      voicePromptVi: 'Gom ý thành các cụm ý rành mạch cùng kiểm soát hơi thở ổn định sẽ loại bỏ lối nói đều đều đơn điệu.',
      nextDayTeaser: {
        vi: 'Ngày 3: Biến thiên tốc độ (Tempo Modulation) khi kể chuyện đến cao trào!',
        en: 'Day 3: Modulating tempo from brisk storytelling to slow-motion takeaways!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn nhận xét về kỹ thuật diễn thuyết TED và chọn đáp án đúng nhất.',
          en: 'Listen to each coaching clip on TED-style delivery and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w382-d2-q1',
            audioText: 'When a speaker runs a twenty-word claim together without pausing at clause boundaries, even insightful research sounds exhausting.',
            question: {
              vi: 'Theo đoạn nghe, điều gì làm một nghiên cứu sâu sắc trở nên mệt mỏi cho người nghe?',
              en: 'According to the clip, what makes even insightful research exhausting to hear?',
            },
            options: [
              'Using too many unfamiliar technical charts',
              'Merging a long claim together without thought-group pauses',
              'Speaking too softly during the Q&A session',
              'Repeating the conclusion more than once',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói giải thích rằng việc nối liền một nhận định dài hai mươi từ mà không ngắt nghỉ ở ranh giới mệnh đề khiến người nghe kiệt sức.',
              en: 'The speaker notes that running a long claim together without boundary pauses exhausts the audience.',
            },
          },
          {
            id: 'w382-d2-q2',
            audioText: 'Strong breath control is less about taking huge gasps and more about refilling quietly at natural thought-group breaks.',
            question: {
              vi: 'Kiểm soát hơi thở tốt chủ yếu dựa vào yếu tố nào?',
              en: 'What is strong breath control mainly about here?',
            },
            options: [
              'Taking the deepest possible gasp before every paragraph',
              'Holding your breath until the slide transition ends',
              'Refilling air quietly at natural thought-group breaks',
              'Speaking faster so you finish before running out of air',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Đoạn nghe nhấn mạnh việc lấy hơi nhẹ nhàng tại các điểm ngắt cụm ý tự nhiên thay vì hít một hơi thật sâu gây ồn.',
              en: 'Good breath control relies on quiet refills at natural thought-group boundaries.',
            },
          },
          {
            id: 'w382-d2-q3',
            audioText: 'If your final syllables drop off in volume, listeners assume you are unsure of your own conclusion.',
            question: {
              vi: 'Hậu quả gì xảy ra nếu âm lượng cuối câu bị tụt xuống?',
              en: 'What happens when final syllables drop in volume?',
            },
            options: [
              'Listeners perceive you as uncertain about your own conclusion',
              'The microphone automatically lowers background noise',
              'The audience focuses harder on the next visual slide',
              'Your speaking pace becomes noticeably smoother',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Âm lượng tụt ở cuối câu khiến khán giả cảm nhận bạn thiếu chắc chắn với chính kết luận của mình.',
              en: 'Trailing off at the end leads listeners to assume you lack confidence in your conclusion.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tempo-modulation-and-narrative-climax',
      title: {
        vi: 'Biến thiên tốc độ: Tăng nhịp dẫn truyện & Giảm nhịp chốt ý',
        en: 'Tempo Modulation: Brisk Builds & Slow Takeaways',
      },
      subtitle: {
        vi: 'modulate, crescendo, underscore, crystallize',
        en: 'Accelerate through vivid detail, then slow down for the core insight',
      },
      goal: {
        vi: 'Điều chỉnh tốc độ nói linh hoạt: hơi nhanh ở phần liệt kê bối cảnh, chậm hẳn lại để khắc sâu thông điệp cốt lõi.',
        en: 'Shift vocal speed intentionally—brisk during narrative buildup and measured at the core takeaway.',
      },
      intro: {
        vi: 'Một bài nói hay không bao giờ chạy ở một tốc độ duy nhất. Các diễn giả bậc thầy đẩy nhịp nhanh dần (crescendo) khi mô tả cao trào thử thách, rồi phanh chậm lại (decelerate) để cô đọng bài học đắt giá nhất.',
        en: 'Compelling talks never cruise at one fixed speed. Skilled speakers build momentum through vivid narrative detail, then deliberately slow down to crystallize their core insight.',
      },
      vocab: [
        {
          en: 'modulate',
          ipa: '/ˈmɑː.dʒə.leɪt/',
          vi: 'điều tiết, thay đổi cường độ hoặc tốc độ giọng nói cho phù hợp',
          example: 'Learning to modulate your pace keeps a twelve-minute talk feeling dynamic.',
          exampleVi: 'Học cách điều tiết nhịp độ giúp bài nói mười hai phút luôn tạo cảm giác sống động.',
        },
        {
          en: 'crescendo',
          ipa: '/krəˈʃen.doʊ/',
          vi: 'nhịp tăng dần về cường độ và cảm xúc trước cao trào',
          example: 'Build a subtle crescendo as you list the obstacles your team faced overnight.',
          exampleVi: 'Hãy tạo nhịp tăng dần tinh tế khi liệt kê những trở ngại đội ngũ bạn đối mặt qua đêm.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh, làm nổi bật tầm quan trọng của một ý',
          example: 'Slowing down by twenty percent helps underscore why that single habit changed everything.',
          exampleVi: 'Giảm tốc độ khoảng hai mươi phần trăm giúp làm nổi bật lý do thói quen đơn lẻ ấy đã thay đổi tất cả.',
        },
        {
          en: 'crystallize',
          ipa: '/ˈkrɪs.tə.laɪz/',
          vi: 'cô đọng, làm sáng rõ thành một thông điệp sắc nét',
          example: 'One unhurried closing line can crystallize ten minutes of complex data.',
          exampleVi: 'Một câu chốt chậm rãi có thể cô đọng mười phút dữ liệu phức tạp thành ý sáng rõ.',
        },
      ],
      patterns: [
        {
          en: 'As the story builds toward a [crescendo], [modulate] your speed downward at the turn to [underscore] and [crystallize] the lesson.',
          vi: 'Khi câu chuyện tiến tới [cao trào tăng dần], hãy [điều tiết] tốc độ chậm lại ở khúc ngoặt để [nhấn mạnh] và [cô đọng] bài học.',
        },
      ],
      pronunciation: [
        {
          sound: 'modulate /ˈmɑː.dʒə.leɪt/ · crescendo /krəˈʃen.doʊ/',
          ipa: '/ˈmɑː.dʒə.leɪt · krəˈʃen.doʊ/',
          tip: {
            vi: 'Trong "crescendo" đọc âm /ʃ/ mềm ở SHEN: crə-SHEN-doʊ; nhấn âm đầu MOD ở "modulate".',
            en: 'Use a soft /ʃ/ in "crescendo" (cruh-SHEN-doh) and stress MOD in "modulate."',
          },
          example: 'modulate · crescendo · underscore · crystallize',
        },
      ],
      audioLines: [
        'We tested three prototypes, missed two deadlines, and nearly scrapped the entire design on Friday night.',
        'Then—we stopped adding features and listened to one frustrated user.',
        'That quiet shift in tempo signals to every listener that the turning point has arrived.',
        'Modulating speed lets you underscore the insight and crystallize what actually matters.',
      ],
      missionSteps: [
        {
          vi: 'Đọc câu 1 với nhịp nhanh gấp gáp rồi dừng 1,5 giây trước khi đọc câu 2 thật chậm, rõ để tạo đối lập tốc độ.',
          en: 'Shadow Line 1 briskly, pause 1.5 seconds, then deliver Line 2 slowly to practice sharp tempo contrast.',
        },
      ],
      voicePromptEn: 'Modulate your pace after a narrative crescendo so you can underscore and crystallize the real takeaway.',
      voicePromptVi: 'Hãy điều tiết nhịp chậm lại sau cao trào kể chuyện để nhấn mạnh và cô đọng thông điệp cốt lõi.',
      nextDayTeaser: {
        vi: 'Ngày 4: Điểm dừng chiến lược trước số liệu, nghịch lý và câu hỏi tu từ!',
        en: 'Day 4: Anticipatory pauses before surprising data and rhetorical turns!',
      },
    },
    {
      dayNumber: 4,
      slug: 'anticipatory-pause-for-paradox-and-data',
      title: {
        vi: 'Điểm dừng đón đầu trước số liệu bất ngờ & nghịch lý',
        en: 'Anticipatory Pauses Before Paradox & Key Data',
      },
      subtitle: {
        vi: 'juxtapose, pivot, counterintuitive, resonate',
        en: 'Frame surprising numbers with split-second anticipation',
      },
      goal: {
        vi: 'Đặt khoảng lặng đón đầu (anticipatory pause) ngay trước một con số bất ngờ hoặc kết luận ngược trực giác để tăng sức thuyết phục.',
        en: 'Insert a split-second anticipatory pause right before counterintuitive data or a sharp rhetorical pivot.',
      },
      intro: {
        vi: 'Nếu bạn đọc lướt một con số gây sốc như "42 percent" liền tù tì trong câu, khán giả sẽ bỏ lỡ. Một khoảng lặng nửa giây ngay trước con số giúp bộ não người nghe bật chế độ tập trung và ghi nhớ sâu hơn.',
        en: 'Burying a striking statistic inside a fast clause makes it vanish. A half-second anticipatory beat right before the number—or right before a counterintuitive twist—primes the listener’s ear to remember it.',
      },
      vocab: [
        {
          en: 'juxtapose',
          ipa: '/ˌdʒʌk.stəˈpoʊz/',
          vi: 'đặt hai hình ảnh hoặc số liệu đối lập cạnh nhau để làm nổi bật tương phản',
          example: 'She paused briefly to juxtapose rising screen hours with falling attention spans.',
          exampleVi: 'Cô ấy ngừng nhẹ để đặt số giờ nhìn màn hình tăng cao cạnh khả năng tập trung sụt giảm.',
        },
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'bước xoay trục, chuyển hướng lập luận sắc bén',
          example: 'A clean vocal pivot separates what everyone assumes from what the data actually shows.',
          exampleVi: 'Một cú xoay trục bằng giọng nói tách bạch điều mọi người vẫn tưởng khỏi điều dữ liệu thực sự cho thấy.',
        },
        {
          en: 'counterintuitive',
          ipa: '/ˌkaʊn.t̬ɚ.ɪnˈtuː.ɪ.t̬ɪv/',
          vi: 'ngược với trực giác thông thường nhưng lại đúng thực tế',
          example: 'Working fewer hours actually raised output—a counterintuitive finding worth pausing for.',
          exampleVi: 'Làm ít giờ hơn thực tế lại nâng sản lượng—một phát hiện ngược trực giác đáng để dừng nhịp nhấn mạnh.',
        },
        {
          en: 'resonate',
          ipa: '/ˈrez.ə.neɪt/',
          vi: 'vang vọng, chạm đúng cảm xúc và suy nghĩ của người nghe',
          example: 'Concrete contrasts resonate far longer than vague adjectives.',
          exampleVi: 'Những phép đối chiếu cụ thể vang vọng lâu hơn nhiều so với các tính từ mơ hồ.',
        },
      ],
      patterns: [
        {
          en: 'Pause a half-beat before the [pivot] when you [juxtapose] conventional wisdom with a [counterintuitive] number—that contrast will [resonate].',
          vi: 'Hãy dừng nửa nhịp trước bước [xoay trục] khi bạn [đặt đối chiếu] quan niệm cũ với một con số [ngược trực giác]—sự tương phản đó sẽ [chạm sâu] tới người nghe.',
        },
      ],
      pronunciation: [
        {
          sound: 'juxtapose /ˌdʒʌk.stəˈpoʊz/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/ˌdʒʌk.stəˈpoʊz · ˈrez.ə.neɪt/',
          tip: {
            vi: 'Nhấn âm POZE trong "juxtapose" và âm đầu REZ trong "resonate" (âm /z/, không phải /s/).',
            en: 'Stress POZE in "juxtapose" and REZ in "resonate" with a voiced /z/.',
          },
          example: 'juxtapose · pivot · counterintuitive · resonate',
        },
      ],
      audioLines: [
        'We expected longer training manuals to cut errors in half.',
        'In reality, errors climbed by—thirty-eight percent.',
        'That tiny beat right before "thirty-eight percent" primes the listener for a counterintuitive pivot.',
        'When you juxtapose expectation against proof with steady timing, the insight resonates.',
      ],
      missionSteps: [
        {
          vi: 'Nghe và nhại lại câu 2 với đúng 0,5 giây ngưng nhẹ trước cụm "thirty-eight percent".',
          en: 'Shadow Line 2, placing a crisp half-second anticipatory beat right before "thirty-eight percent."',
        },
      ],
      voicePromptEn: 'When you juxtapose myth and reality, a beat before a counterintuitive pivot makes the truth resonate.',
      voicePromptVi: 'Khi đối chiếu lầm tưởng với thực tế, một nhịp dừng trước bước xoay trục ngược trực giác khiến sự thật chạm sâu hơn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn bài shadowing TED 90 giây kết hợp hơi thở, nhịp điệu & điểm dừng!',
        en: 'Day 5: Full 90-second TED-style synthesis combining pacing, chunking, and silence!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-ted-style-pacing-synthesis',
      title: {
        vi: 'Tổng hợp Shadowing TED: Nhịp điệu, Điểm dừng & Sức hút sân khấu',
        en: 'Full TED-Style Synthesis: Rhythm, Silence & Presence',
      },
      subtitle: {
        vi: 'command the room, rhetorical, sustained, distill',
        en: 'Deliver a cohesive 60–90 second passage with effortless control',
      },
      goal: {
        vi: 'Thực hiện liền mạch một đoạn diễn thuyết 60–90 giây kết hợp đủ cả 4 kỹ năng: mở bài chậm, ngắt cụm ý, tăng nhịp dẫn chuyện và dừng đúng lúc chốt ý.',
        en: 'Deliver a 60–90 second passage blending opening gravitas, thought-group pacing, tempo shifts, and strategic pauses.',
      },
      intro: {
        vi: 'Hôm nay bạn kết nối mọi mảnh ghép của Tuần 382 thành một màn trình bày trọn vẹn. Đừng cố bắt chước tông giọng cao thấp của người khác; hãy giữ chất giọng tự nhiên của chính bạn nhưng làm chủ hoàn toàn nhịp thời gian.',
        en: 'Today you weave every tool from Week 382 into one seamless performance. Keep your own natural voice, while taking complete command of timing, chunking, and silence.',
      },
      vocab: [
        {
          en: 'command the room',
          ipa: '/kəˈmænd ðə ruːm/',
          vi: 'làm chủ không gian và thu hút trọn sự chú ý của cả khán phòng',
          example: 'You do not need a booming voice to command the room; disciplined pacing does the work.',
          exampleVi: 'Bạn không cần giọng thật to để làm chủ khán phòng; nhịp điệu kỷ luật sẽ làm việc đó thay bạn.',
        },
        {
          en: 'rhetorical',
          ipa: '/rɪˈtɔːr.ɪ.kəl/',
          vi: 'mang tính tu từ, dùng để dẫn dắt và khơi gợi suy ngẫm nơi người nghe',
          example: 'One well-placed rhetorical question invites an entire audience to think alongside you.',
          exampleVi: 'Một câu hỏi tu từ đặt đúng chỗ mời gọi cả khán phòng cùng suy nghĩ song hành với bạn.',
        },
        {
          en: 'sustained',
          ipa: '/səˈsteɪnd/',
          vi: 'được duy trì ổn định, bền bỉ xuyên suốt cả đoạn dài',
          example: 'Sustained eye contact during a two-second pause keeps tension productive.',
          exampleVi: 'Ánh mắt giữ ổn định trong suốt khoảng lặng hai giây giữ cho sự chờ đợi đầy hiệu quả.',
        },
        {
          en: 'distill',
          ipa: '/dɪˈstɪl/',
          vi: 'chưng cất, rút gọn tinh túy từ nhiều ý lớn thành thông điệp súc tích',
          example: 'A great talk can distill years of field research into three unforgettable minutes.',
          exampleVi: 'Một bài nói hay có thể chưng cất nhiều năm nghiên cứu thực địa thành ba phút khó quên.',
        },
      ],
      patterns: [
        {
          en: 'To [command the room], open with a [rhetorical] beat, maintain [sustained] control across each thought group, and slow down to [distill] your core message.',
          vi: 'Để [làm chủ khán phòng], hãy mở đầu bằng một nhịp [tu từ], giữ kiểm soát [ổn định] qua từng cụm ý và chậm lại để [chưng cất] thông điệp cốt lõi.',
        },
      ],
      pronunciation: [
        {
          sound: 'rhetorical /rɪˈtɔːr.ɪ.kəl/ · sustained /səˈsteɪnd/',
          ipa: '/rɪˈtɔːr.ɪ.kəl · səˈsteɪnd/',
          tip: {
            vi: 'Chữ "h" trong "rhetorical" là âm câm (/rɪˈtɔːr.ɪ.kəl/); giữ âm cuối /nd/ gọn rõ trong "sustained".',
            en: 'Keep the "h" silent in "rhetorical" (/rɪˈtɔːr.ɪ.kəl/) and close "sustained" firmly on /-nd/.',
          },
          example: 'command the room · rhetorical · sustained · distill',
        },
      ],
      audioLines: [
        'Picture the last meeting where everyone talked fast and nobody decided anything.',
        'We confuse rapid-fire slides with real clarity—yet speed without rhythm only blurs the point.',
        'When you pause before a rhetorical turn, slow down for the key insight, and breathe between chunks—everything sharpens.',
        'That is how you distill complexity and command the room with calm authority.',
      ],
      missionSteps: [
        {
          vi: 'Nghe trọn 4 câu mẫu hai lượt rồi thu âm bài nói 60 giây của bạn về một bài học nghề nghiệp có đủ điểm dừng mở đầu, tăng nhịp kể và hạ nhịp chốt.',
          en: 'Listen twice, then record a 60-second talk on a work lesson using an opening beat, brisk buildup, and slow takeaway.',
        },
      ],
      voicePromptEn: 'Sustained pacing and an intentional rhetorical pause help you distill complex ideas and command the room.',
      voicePromptVi: 'Nhịp độ duy trì ổn định cùng khoảng lặng tu từ có chủ đích giúp bạn chưng cất ý phức tạp và làm chủ khán phòng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—điều chỉnh nhịp độ & chèn điểm dừng chiến lược chỉ trong 8 giây!',
        en: 'Day 6: Speed Drill—shape pacing and strategic pauses in 8 seconds flat!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week382-pacing-pauses-speed-drill',
      title: {
        vi: 'Speed Drill: Điều tiết nhịp độ & Điểm dừng kiểu TED trong 8 giây',
        en: 'Speed Drill: Pacing & Strategic Pauses Under Pressure',
      },
      subtitle: {
        vi: 'decelerate, linger, inflection, punchline',
        en: 'Shape rhythm, chunk boundaries, and beats in 8 seconds per prompt',
      },
      goal: {
        vi: 'Phản xạ tức thì trong 8 giây: tự sửa câu nói quá gấp, đặt khoảng lặng trước số liệu và hạ nhịp ở câu chốt.',
        en: 'React in 8 seconds to slow down rushed claims, place anticipatory beats, and land punchlines cleanly.',
      },
      intro: {
        vi: 'Đến giờ thử thách phản xạ! Ba tình huống hôm nay ép bạn vừa tư duy ý vừa điều khiển nhịp nói thực tế trong 8 giây—đừng vội đọc liến thoắng cho kịp giờ, hãy dùng chính khoảng lặng có kiểm soát.',
        en: 'Time for rapid delivery control! Today’s three prompts challenge you to manage cadence and strategic silence inside an 8-second window without sounding hurried.',
      },
      vocab: [
        {
          en: 'decelerate',
          ipa: '/ˌdiːˈsel.ə.reɪt/',
          vi: 'giảm tốc độ có chủ đích khi chạm tới thông điệp quan trọng',
          example: 'Decelerate cleanly on the final five words so the message sticks.',
          exampleVi: 'Hãy giảm tốc gọn gàng ở năm từ cuối cùng để thông điệp đọng lại.',
        },
        {
          en: 'linger',
          ipa: '/ˈlɪŋ.ɡɚ/',
          vi: 'nán lại thêm một nhịp trên hình ảnh hoặc ý nghĩa vừa nêu',
          example: 'Let a surprising question linger for two beats before answering it yourself.',
          exampleVi: 'Hãy để một câu hỏi bất ngờ nán lại hai nhịp trước khi chính bạn giải đáp.',
        },
        {
          en: 'inflection',
          ipa: '/ɪnˈflek.ʃən/',
          vi: 'sự biến đổi cao độ nhẹ ở cuối cụm để báo hiệu còn ý tiếp hoặc đã chốt',
          example: 'A slight downward inflection marks closure far better than rushing onward.',
          exampleVi: 'Độ hạ giọng nhẹ ở cuối câu báo hiệu sự khép ý rõ hơn hẳn việc nói lướt sang câu sau.',
        },
        {
          en: 'punchline',
          ipa: '/ˈpʌntʃ.laɪn/',
          vi: 'câu đắt giá hoặc điểm nhấn bất ngờ khép lại một đoạn kể',
          example: 'Never step on your own punchline by skipping the beat right before it.',
          exampleVi: 'Đừng tự làm hỏng câu chốt đắt giá của mình bằng cách bỏ qua nhịp ngừng ngay trước nó.',
        },
      ],
      patterns: [
        {
          en: 'Let the setup [linger] for a beat, [decelerate] into the [punchline], and finish with a steady downward [inflection].',
          vi: 'Hãy để phần dẫn [nán lại] một nhịp, [giảm tốc] khi bước vào [câu chốt đắt giá] và khép lại bằng độ [hạ giọng] vững vàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'decelerate /ˌdiːˈsel.ə.reɪt/ · linger /ˈlɪŋ.ɡɚ/',
          ipa: '/ˌdiːˈsel.ə.reɪt · ˈlɪŋ.ɡɚ/',
          tip: {
            vi: 'Nhấn âm SEL trong "decelerate"; trong "linger" giữ âm /ŋɡ/ nhẹ giữa từ (LING-ger).',
            en: 'Stress SEL in "decelerate" and keep the /ŋɡ/ cluster smooth in "linger."',
          },
          example: 'decelerate · linger · inflection · punchline',
        },
      ],
      audioLines: [
        'Fast thinking does not require fast talking—it requires clean chunking and brave pauses.',
        'When a number or punchline arrives, decelerate and let the idea linger.',
        'Finish your last syllable with a grounded downward inflection.',
        'Now deliver all three 8-second prompts with composed TED-stage timing.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill trong 8 giây/câu, giữ rõ khoảng lặng và không nuốt âm cuối.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each while keeping deliberate pauses and crisp endings.',
        },
      ],
      voicePromptEn: 'Decelerate cleanly into your punchline, let key questions linger, and finish with a grounded inflection.',
      voicePromptVi: 'Giảm tốc gọn gàng khi vào câu chốt, để câu hỏi trọng tâm nán lại và kết thúc bằng giọng hạ vững vàng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai tổng duyệt bài nói TED cùng Huấn luyện viên Coach Maya!',
        en: 'Day 7: Live TED rehearsal Role-Play with Speaking Coach Maya!',
      },
      speedDrill: [
        {
          id: 'w382-sd1',
          promptEn: 'Open a talk about smartphone distraction with a rhetorical question and a deliberate 1.5-second pause before your answer.',
          promptVi: 'Mở đầu bài nói về sự xao nhãng điện thoại bằng một câu hỏi tu từ và khoảng lặng 1,5 giây trước khi trả lời.',
          sampleAnswerEn: 'How many times did you unlock your phone before breakfast today? — Almost twice as often as you remember.',
          sampleAnswerVi: 'Hôm nay bạn đã mở khóa điện thoại bao nhiêu lần trước bữa sáng? — Gần gấp đôi số lần bạn nhớ đấy.',
          targetSeconds: 8,
        },
        {
          id: 'w382-sd2',
          promptEn: 'Deliver this data point with an anticipatory beat before the number: training dropped errors by 64 percent.',
          promptVi: 'Nói số liệu sau với một nhịp dừng đón đầu ngay trước con số: đào tạo giúp giảm lỗi tới 64 phần trăm.',
          sampleAnswerEn: 'After two weeks of structured peer review, customer errors dropped by—sixty-four percent.',
          sampleAnswerVi: 'Sau hai tuần rà soát chéo có cấu trúc, lỗi khách hàng đã giảm—sáu mươi bốn phần trăm.',
          targetSeconds: 8,
        },
        {
          id: 'w382-sd3',
          promptEn: 'Slow down on the final five words to crystallize why rest improves creativity.',
          promptVi: 'Giảm tốc ở năm từ cuối cùng để cô đọng lý do nghỉ ngơi giúp tăng sáng tạo.',
          sampleAnswerEn: 'Great breakthroughs rarely come from nonstop hustle; they emerge when—your mind finally breathes.',
          sampleAnswerVi: 'Đột phá lớn hiếm khi đến từ guồng quay không ngừng; chúng nảy sinh khi—tâm trí bạn thực sự được thở.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week382-ted-rehearsal-roleplay',
      title: {
        vi: 'Role-Play: Tổng duyệt bài nói TED cùng Coach Maya',
        en: 'Role-Play: TED Stage Rehearsal with Coach Maya',
      },
      subtitle: {
        vi: 'rehearsal, overrun, land the point, captivate',
        en: '6-turn coaching session on pacing, chunking & strategic silence',
      },
      goal: {
        vi: 'Ứng dụng toàn bộ kỹ thuật nhịp điệu, ngắt cụm ý và điểm dừng chiến lược trong buổi tổng duyệt trực tiếp cùng huấn luyện viên.',
        en: 'Apply cadence control, thought-group chunking, and strategic pauses in a live rehearsal with Speaking Coach Maya.',
      },
      intro: {
        vi: 'Bạn đang đứng trên sân khấu tổng duyệt trước giờ lên sóng cùng Coach Maya! Cô ấy sẽ góp ý thẳng về những chỗ bạn còn nói gấp hoặc lướt qua số liệu—hãy điều chỉnh ngay bằng kỹ thuật Tuần 382.',
        en: 'You are in final stage rehearsal with Speaking Coach Maya! She will flag spots where your pacing rushes or blurs a takeaway—re-deliver them on the spot using Week 382 skills.',
      },
      vocab: [
        {
          en: 'rehearsal',
          ipa: '/rɪˈhɝː.səl/',
          vi: 'buổi tổng duyệt tập dượt trước khi trình bày chính thức',
          example: 'Marking breath breaks during rehearsal saves you from rushing under stage lights.',
          exampleVi: 'Đánh dấu điểm lấy hơi ngay trong buổi tổng duyệt giúp bạn không nói gấp dưới ánh đèn sân khấu.',
        },
        {
          en: 'overrun',
          ipa: '/ˌoʊ.vɚˈrʌn/',
          vi: 'nói lố thời lượng quy định',
          example: 'Trimming filler words prevents a six-minute talk from overrunning.',
          exampleVi: 'Cắt bớt từ đệm giúp bài nói sáu phút không bị lố giờ.',
        },
        {
          en: 'land the point',
          ipa: '/lænd ðə pɔɪnt/',
          vi: 'đưa thông điệp chạm đích gọn gàng và thuyết phục',
          example: 'Hold your gaze for one extra second after the final line to land the point.',
          exampleVi: 'Giữ ánh mắt thêm một giây sau câu cuối để thông điệp chạm đích trọn vẹn.',
        },
        {
          en: 'captivate',
          ipa: '/ˈkæp.tə.veɪt/',
          vi: 'cuốn hút hoàn toàn sự chú ý của khán giả',
          example: 'A quiet, deliberate contrast can captivate an auditorium faster than shouting.',
          exampleVi: 'Sự tương phản điềm tĩnh và có chủ đích có thể cuốn hút cả hội trường nhanh hơn việc nói to.',
        },
      ],
      patterns: [
        {
          en: 'During [rehearsal], cutting filler prevents an [overrun], while strategic pauses help you [land the point] and [captivate] the audience.',
          vi: 'Trong buổi [tổng duyệt], cắt từ đệm giúp tránh [lố giờ], còn điểm dừng chiến lược giúp bạn [chạm đích thông điệp] và [cuốn hút] khán giả.',
        },
      ],
      pronunciation: [
        {
          sound: 'rehearsal /rɪˈhɝː.səl/ · captivate /ˈkæp.tə.veɪt/',
          ipa: '/rɪˈhɝː.səl · ˈkæp.tə.veɪt/',
          tip: {
            vi: 'Nhấn âm HER trong "rehearsal" (/rɪˈhɝː.səl/) và âm đầu CAP trong "captivate".',
            en: 'Stress HER in "rehearsal" and CAP in "captivate."',
          },
          example: 'rehearsal · overrun · land the point · captivate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Coach Maya',
          text: 'Your opening story had energy, yet you raced past your big question without giving the room a beat to think.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Good catch—let me reset with a slower cadence and hold a full pregnant pause right after the question.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Coach Maya',
          text: 'Much stronger! Now watch that long sentence in minute two—you nearly ran out of air before the statistic.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I will split it into three crisp thought groups and place an anticipatory pause right before forty-two percent.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Coach Maya',
          text: 'And for the ending—will you trim the extra recap so we do not overrun our six-minute slot?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Definitely. I will decelerate on the final takeaway, let it linger, and land the point right on time.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tổng duyệt cùng Coach Maya, thử tự đọc lại bài mở đầu với điểm dừng 2 giây và tự chấm điểm Tuần 382.',
          en: 'Complete all 6 rehearsal turns with Coach Maya, practice your 2-second opening beat, and finish the Week 382 self-assessment.',
        },
      ],
      voicePromptEn: 'In final rehearsal, clean thought groups and brave pauses help me land the point without overrunning.',
      voicePromptVi: 'Trong buổi tổng duyệt cuối, các cụm ý rành mạch và khoảng lặng bản lĩnh giúp tôi chốt ý gọn mà không lố giờ.',
      nextDayTeaser: {
        vi: 'Tuần 383: Ngữ điệu thuyết phục—Trọng âm đối chiếu & Nhấn thông tin mới!',
        en: 'Week 383: Persuasive Intonation—Contrastive Stress & New Information Focus!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tổng duyệt bài nói TED dài 6 phút cùng Huấn luyện viên Coach Maya trước giờ ghi hình.',
          en: 'Final 6-minute TED-style stage rehearsal with Speaking Coach Maya.',
        },
        partnerName: 'Coach Maya',
        learnerRole: 'Diễn giả tổng duyệt (TED Speaker)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to stage rehearsal! Your opener has great ideas, yet you rushed straight past the hook. How will you fix the pacing?',
            vi: 'Chào mừng đến buổi tổng duyệt! Phần mở đầu có ý rất hay, nhưng bạn lại nói lướt qua câu mồi. Bạn sẽ chỉnh nhịp thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I will adopt a more deliberate cadence, ask my opening question, and hold a two-second pregnant pause so it carries gravitas.',
            vi: 'Mình sẽ giữ nhịp điệu khoan thai hơn, đặt câu hỏi mở đầu rồi giữ khoảng lặng đầy ẩn ý hai giây để tạo sức nặng.',
            hint: {
              vi: 'Dùng "deliberate cadence", "pregnant pause", "gravitas".',
              en: 'Use "deliberate cadence," "pregnant pause," and "gravitas."',
            },
          },
          {
            speaker: 'partner',
            en: 'Much better! Next, your data sentence in slide three ran twenty-five words long without a break. How do you avoid running out of breath?',
            vi: 'Tốt hơn hẳn! Tiếp theo, câu số liệu ở trang ba dài hai mươi lăm từ liền tù tì. Làm sao bạn tránh bị hụt hơi?',
          },
          {
            speaker: 'learner',
            en: 'I will break it into three crisp thought groups, refill quietly between chunks, and insert an anticipatory pause right before the counterintuitive figure.',
            vi: 'Mình sẽ tách thành ba cụm ý rõ nét, lấy hơi nhẹ giữa các cụm và chèn một nhịp dừng đón đầu ngay trước con số ngược trực giác.',
            hint: {
              vi: 'Dùng "thought groups" và "counterintuitive".',
              en: 'Use "thought groups" and "counterintuitive."',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart adjustment. One last watch-out: we cannot overrun our six-minute slot—how will you land the final takeaway cleanly?',
            vi: 'Điều chỉnh rất thông minh. Một lưu ý cuối: ta không thể lố khung sáu phút—bạn sẽ chốt thông điệp cuối gọn gàng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'I will cut the extra summary, decelerate on the final line to crystallize the lesson, and let the silence captivate the room.',
            vi: 'Mình sẽ bỏ phần tóm tắt dư, giảm tốc ở câu cuối để cô đọng bài học và để sự im lặng cuốn hút cả khán phòng.',
            hint: {
              vi: 'Dùng "decelerate", "crystallize", "captivate".',
              en: 'Use "decelerate," "crystallize," and "captivate."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_383 = buildWeekLessons({
  weekNumber: 383,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngữ điệu thuyết phục: Trọng âm đối chiếu & Nhấn thông tin mới',
  weekTitleEn: 'Persuasive Intonation & Contrastive Stress',
  days: [
    {
      dayNumber: 1,
      slug: 'contrastive-stress-shifting-sentence-focus',
      title: {
        vi: 'Trọng âm đối chiếu: Đổi vị trí nhấn là đổi hướng lập luận',
        en: 'Contrastive Stress: Steering Meaning with Pitch',
      },
      subtitle: {
        vi: 'contrastive, nuance, implicit, rebut',
        en: 'Use pitch peaks to clarify exact comparisons without extra words',
      },
      goal: {
        vi: 'Đặt trọng âm đối chiếu (contrastive stress) đúng vào từ mang nghĩa tương phản để bác bỏ hiểu nhầm mà không cần giải thích dài dòng.',
        en: 'Place contrastive pitch peaks on key words to clarify comparisons and rebut misconceptions concisely.',
      },
      intro: {
        vi: 'Cùng một câu "We didn’t delay the launch because of budget", nếu bạn nhấn mạnh từ BUDGET, người nghe hiểu lý do là yếu tố khác; nếu bạn nhấn DELAY, nghĩa lại đổi sang hướng khác! Trọng âm đối chiếu là vũ khí sắc bén nhất của diễn giả C1.',
        en: 'Take one sentence: "We didn’t delay the launch because of budget." Stressing BUDGET implies a different reason; stressing DELAY implies the launch actually happened on time. Contrastive stress packs immense persuasive clarity into zero extra words.',
      },
      vocab: [
        {
          en: 'contrastive',
          ipa: '/kənˈtræs.tɪv/',
          vi: 'mang tính đối chiếu, đặt nổi bật điểm khác biệt giữa hai lựa chọn',
          example: 'Contrastive stress tells the listener immediately which option you are ruling out.',
          exampleVi: 'Trọng âm đối chiếu báo ngay cho người nghe biết bạn đang loại trừ phương án nào.',
        },
        {
          en: 'nuance',
          ipa: '/ˈnuː.ɑːns/',
          vi: 'sắc thái tinh tế làm thay đổi ý nghĩa đằng sau câu chữ',
          example: 'Spoken nuance often lives in pitch emphasis rather than vocabulary choice alone.',
          exampleVi: 'Sắc thái trong lời nói thường nằm ở chỗ nhấn cao độ giọng hơn là chỉ ở lựa chọn từ vựng.',
        },
        {
          en: 'implicit',
          ipa: '/ɪmˈplɪs.ɪt/',
          vi: 'hàm ẩn, được ngầm hiểu thông qua ngữ điệu mà không cần nói toạc ra',
          example: 'Stressing "our" creates an implicit contrast with competitor policies.',
          exampleVi: 'Nhấn mạnh từ "our" tạo ra sự đối chiếu hàm ẩn với chính sách của đối thủ.',
        },
        {
          en: 'rebut',
          ipa: '/rɪˈbʌt/',
          vi: 'bác bỏ khéo léo một nhận định sai lệch bằng lý lẽ hoặc trọng âm',
          example: 'A sharp contrastive peak lets you rebut a false assumption in half a sentence.',
          exampleVi: 'Một điểm nhấn đối chiếu sắc bén giúp bạn bác bỏ giả định sai chỉ trong nửa câu.',
        },
      ],
      patterns: [
        {
          en: 'By placing [contrastive] stress on the [implicit] pivot word, you [rebut] the misconception with crisp [nuance] instead of a long disclaimer.',
          vi: 'Khi đặt trọng âm [đối chiếu] vào từ chuyển ý [hàm ẩn], bạn [bác bỏ] hiểu nhầm bằng [sắc thái] gọn sắc thay vì lời giải thích dài dòng.',
        },
      ],
      pronunciation: [
        {
          sound: 'contrastive /kənˈtræs.tɪv/ · implicit /ɪmˈplɪs.ɪt/',
          ipa: '/kənˈtræs.tɪv · ɪmˈplɪs.ɪt/',
          tip: {
            vi: 'Nhấn âm 2 TRAS trong "contrastive" và PLIS trong "implicit"; nâng cao độ rõ rệt ở từ được đối chiếu.',
            en: 'Stress TRAS in "contrastive" and PLIS in "implicit," then pitch-step clearly onto your target word.',
          },
          example: 'contrastive · nuance · implicit · rebut',
        },
      ],
      audioLines: [
        'Listen to how one pitch shift transforms the implicit meaning of a single claim.',
        'We need BETTER onboarding—not necessarily MORE onboarding.',
        'Here, contrastive stress on "better" and "more" lets you rebut bloat without sounding defensive.',
        'Mastering pitch nuance saves minutes of clunky explanation in executive discussions.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to câu "We didn’t cut the feature—we simplified it" hai lần, nhấn rõ đối chiếu vào CUT và SIMPLIFIED.',
          en: 'Record "We didn’t cut the feature—we simplified it" with strong contrastive pitch peaks on CUT and SIMPLIFIED.',
        },
      ],
      voicePromptEn: 'Contrastive stress adds implicit nuance so you can rebut wrong assumptions in a single crisp sentence.',
      voicePromptVi: 'Trọng âm đối chiếu tạo ra sắc thái hàm ẩn giúp bạn bác bỏ giả định sai chỉ trong một câu gọn sắc.',
      nextDayTeaser: {
        vi: 'Ngày 2: Quy luật Thông tin Cũ vs. Thông tin Mới—nhấn đúng từ mang tin mới!',
        en: 'Day 2: Given vs. New Information—never stress old info by accident!',
      },
    },
    {
      dayNumber: 2,
      slug: 'given-vs-new-information-focus',
      title: {
        vi: 'Nhấn thông tin mới (New Info) & Hạ nhẹ thông tin cũ (Given Info)',
        en: 'Foregrounding New Information Over Given Context',
      },
      subtitle: {
        vi: 'foreground, presuppose, de-emphasize, salient',
        en: 'Keep speech natural by gliding over repeated terms and highlighting fresh value',
      },
      goal: {
        vi: 'Nhận diện và hạ giọng nhẹ ở các từ đã lặp lại (given info), đồng thời đẩy nổi bật từ mang thông tin mới (new info).',
        en: 'De-emphasize repeated given terms while foregrounding the salient new information in each clause.',
      },
      intro: {
        vi: 'Một lỗi phổ biến của người học nâng cao là nhấn mạnh mọi danh từ quan trọng trong câu, kể cả từ vừa nhắc ngay ở câu trước! Người bản xứ C1 lướt nhẹ qua thông tin cũ (de-emphasize) để thông tin mới bật sáng ngay lập tức.',
        en: 'Even advanced learners sometimes punch every noun equally, including words just mentioned one sentence earlier. Native-like C1 flow de-emphasizes given context so fresh information immediately stands out.',
      },
      vocab: [
        {
          en: 'foreground',
          ipa: '/ˈfɔːr.ɡraʊnd/',
          vi: 'đẩy lên tiền cảnh, làm nổi bật chi tiết mới hoặc quan trọng nhất',
          example: 'Use higher pitch and slightly longer vowel length to foreground new findings.',
          exampleVi: 'Dùng cao độ cao hơn và độ dài nguyên âm nhỉnh hơn một chút để đẩy các phát hiện mới lên nổi bật.',
        },
        {
          en: 'presuppose',
          ipa: '/ˌpriː.səˈpoʊz/',
          vi: 'giả định trước là người nghe đã biết hoặc đã thống nhất điều này',
          example: 'Unstressed words presuppose shared context so listeners focus on what just changed.',
          exampleVi: 'Những từ không nhấn giả định bối cảnh chung đã biết để người nghe tập trung vào điều vừa thay đổi.',
        },
        {
          en: 'de-emphasize',
          ipa: '/ˌdiːˈem.fə.saɪz/',
          vi: 'giảm độ nhấn, nói lướt nhẹ và thấp hơn vì thông tin đã cũ',
          example: 'Once you introduce "quarterly retention," de-emphasize it in the follow-up sentence.',
          exampleVi: 'Một khi đã nhắc tới "giữ chân theo quý", hãy giảm độ nhấn cụm đó ở câu tiếp theo.',
        },
        {
          en: 'salient',
          ipa: '/ˈseɪ.li.ənt/',
          vi: 'nổi bật, đáng chú ý nhất trong toàn bộ thông điệp',
          example: 'Good intonation guides the listener straight to the most salient takeaway.',
          exampleVi: 'Ngữ điệu tốt dẫn người nghe đi thẳng tới thông điệp đáng chú ý nhất.',
        },
      ],
      patterns: [
        {
          en: 'Because repeated nouns [presuppose] shared context, [de-emphasize] them slightly so you can [foreground] the truly [salient] update.',
          vi: 'Vì các danh từ lặp lại [giả định] bối cảnh đã biết, hãy [giảm nhẹ độ nhấn] chúng để [đẩy nổi bật] thông tin cập nhật [đáng giá] nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'salient /ˈseɪ.li.ənt/ · de-emphasize /ˌdiːˈem.fə.saɪz/',
          ipa: '/ˈseɪ.li.ənt · ˌdiːˈem.fə.saɪz/',
          tip: {
            vi: 'Nhấn âm đầu SAY trong "salient" (/ˈseɪ.li.ənt/) và âm EM trong "de-emphasize".',
            en: 'Stress SAY in "salient" and EM in "de-emphasize."',
          },
          example: 'foreground · presuppose · de-emphasize · salient',
        },
      ],
      audioLines: [
        'Compare how information focus shifts across two connected sentences.',
        'First: We redesigned our onboarding FLOW. Second: Our onboarding flow now takes THREE minutes.',
        'Notice how "onboarding flow" gets de-emphasized the second time because both speakers presuppose it.',
        'Foregrounding "three" makes the salient improvement unmistakable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm cặp câu: "We audited our pricing PAGE. That pricing page confused FORTY percent of visitors." (lướt nhẹ cụm lặp lại ở câu 2).',
          en: 'Record the two-sentence pair, punching PAGE in sentence one, then de-emphasizing "pricing page" and foregrounding FORTY in sentence two.',
        },
      ],
      voicePromptEn: 'De-emphasize shared words that presuppose old context and foreground the single salient piece of new information.',
      voicePromptVi: 'Hãy giảm nhẹ những từ lặp lại mang ngữ cảnh cũ và đẩy nổi bật thông tin mới đáng chú ý nhất.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đường cong cao độ thuyết phục—phân biệt Lên giọng gợi mở và Xuống giọng khẳng định!',
        en: 'Day 3: Pitch contours of conviction vs. accidental hesitation!',
      },
    },
    {
      dayNumber: 3,
      slug: 'pitch-contours-of-conviction-vs-hesitation',
      title: {
        vi: 'Đường cong cao độ: Khẳng định chắc nịch vs. Vô tình lưỡng lự',
        en: 'Pitch Contours: Conviction vs. Accidental Uptalk',
      },
      subtitle: {
        vi: 'conviction, definitive, inflect, tentative',
        en: 'Eliminate unintended rising pitch at the end of persuasive claims',
      },
      goal: {
        vi: 'Loại bỏ thói quen lên giọng ở cuối câu khẳng định (uptalk), sử dụng đường cong xuống giọng dứt khoát để tạo niềm tin.',
        en: 'Replace unintended rising intonation on statements with grounded falling contours that project conviction.',
      },
      intro: {
        vi: 'Khi nói tiếng Anh căng thẳng, nhiều người vô tình vút cao giọng ở cuối câu trần thuật khiến câu đề xuất nghe như câu hỏi xin phép ("We should raise the budget?"). Hôm nay bạn luyện làm chủ đường cong cao độ (pitch contour) chuẩn C1.',
        en: 'Under pressure, speakers sometimes end declarative proposals with a rising pitch—turning confident recommendations into hesitant questions. Today you calibrate falling vs. open contours with precision.',
      },
      vocab: [
        {
          en: 'conviction',
          ipa: '/kənˈvɪk.ʃən/',
          vi: 'sự tin chắc, niềm tin vững vàng truyền qua giọng nói',
          example: 'Speaking with calm conviction requires dropping your pitch on the final stressed word.',
          exampleVi: 'Nói với niềm tin vững vàng đòi hỏi bạn hạ cao độ xuống rõ ràng ở từ mang trọng âm cuối câu.',
        },
        {
          en: 'definitive',
          ipa: '/dɪˈfɪn.ə.t̬ɪv/',
          vi: 'dứt khoát, mang tính chốt hạ cuối cùng không mập mờ',
          example: 'A clean step-down in pitch sounds definitive without sounding aggressive.',
          exampleVi: 'Cú hạ bậc cao độ gọn gàng nghe rất dứt khoát mà không hề gây cảm giác gắt gỏng.',
        },
        {
          en: 'inflect',
          ipa: '/ɪnˈflekt/',
          vi: 'uốn cao độ giọng lên hoặc xuống ở cuối cụm ý',
          example: 'Inflect slightly upward on introductory clauses, then land firmly downward on the verdict.',
          exampleVi: 'Hãy uốn nhẹ giọng lên ở mệnh đề dẫn, rồi đáp xuống dứt khoát ở phần kết luận.',
        },
        {
          en: 'tentative',
          ipa: '/ˈten.tə.t̬ɪv/',
          vi: 'dè dặt, thăm dò, chưa chắc chắn hoàn toàn',
          example: 'Unintended upward pitch makes even strong evidence sound tentative.',
          exampleVi: 'Việc vô tình lên giọng ở cuối câu khiến ngay cả bằng chứng mạnh cũng nghe có vẻ dè dặt.',
        },
      ],
      patterns: [
        {
          en: 'You may [inflect] upward while framing options, yet landing downward turns a [tentative] pitch into a [definitive] statement of [conviction].',
          vi: 'Bạn có thể [uốn giọng] đi lên khi mở các lựa chọn, nhưng đáp xuống dứt khoát sẽ biến giọng [dè dặt] thành tuyên bố [khẳng định] đầy [tin chắc].',
        },
      ],
      pronunciation: [
        {
          sound: 'conviction /kənˈvɪk.ʃən/ · definitive /dɪˈfɪn.ə.t̬ɪv/',
          ipa: '/kənˈvɪk.ʃən · dɪˈfɪn.ə.t̬ɪv/',
          tip: {
            vi: 'Nhấn âm VIK trong "conviction" và âm FIN trong "definitive"; hạ giọng trọn vẹn ở âm tiết cuối.',
            en: 'Stress VIK in "conviction" and FIN in "definitive," stepping down cleanly on the tail.',
          },
          example: 'conviction · definitive · inflect · tentative',
        },
      ],
      audioLines: [
        'Hear the difference between sounding tentative and sounding definitive on the exact same words.',
        'Tentative uptalk: "We can ship the update by Friday?" — That sounds like you are guessing.',
        'Grounded conviction: "We can ship the update by FRIDAY." — Notice the clean downward step.',
        'Inflect upward only when signaling a continuation, never when delivering your core verdict.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm câu đề xuất "Our team will deliver the pilot before Q3" với cao độ đi xuống dứt khoát ở "Q3".',
          en: 'Record "Our team will deliver the pilot before Q3" with a firm downward pitch step on "Q3."',
        },
      ],
      voicePromptEn: 'Only inflect upward when bridging clauses; land downward to turn a tentative idea into definitive conviction.',
      voicePromptVi: 'Chỉ uốn giọng đi lên khi nối mệnh đề; hãy đáp giọng đi xuống để biến ý dè dặt thành khẳng định chắc nịch.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ngữ điệu Bộ Ba Thuyết Phục (Rule of Three) & Bài kiểm tra nghe phân biệt sắc thái!',
        en: 'Day 4: Intonation for Triads & Antithesis—plus a Listening Discrimination Quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'triads-antithesis-and-persuasive-listening-quiz',
      title: {
        vi: 'Ngữ điệu Bộ Ba (Rule of Three) & Cấu trúc Đối xứng thuyết phục',
        en: 'Persuasive Triads, Antithesis & Listening Quiz',
      },
      subtitle: {
        vi: 'triad, antithesis, parallelism, compelling',
        en: 'Use rising-rising-falling melody on three-part rhetorical patterns',
      },
      goal: {
        vi: 'Làm chủ giai điệu lên–lên–xuống của cấu trúc bộ ba (triad) và cặp đối xứng (antithesis), đồng thời nghe phân biệt chính xác trọng âm thuyết phục.',
        en: 'Master the up–up–down contour of rhetorical triads and antithesis, and pass a 3-item contrastive listening check.',
      },
      intro: {
        vi: 'Trong diễn thuyết kinh điển, bộ ba từ hoặc cụm từ ("faster, clearer, and far more humane") tạo nhịp điệu cực kỳ cuốn hút nhờ giai điệu Lên – Lên – Xuống. Hôm nay bạn luyện giai điệu này và làm Listening Quiz 3 câu.',
        en: 'Classic persuasion relies on three-part lists ("faster, clearer, and far more humane") and balanced antithesis. Their signature up–up–down melody feels complete and compelling to the ear.',
      },
      vocab: [
        {
          en: 'triad',
          ipa: '/ˈtraɪ.æd/',
          vi: 'bộ ba ý hoặc tính từ song song giúp câu nói nhịp nhàng, dễ nhớ',
          example: 'A crisp rhetorical triad—speed, clarity, and trust—anchors the audience instantly.',
          exampleVi: 'Một bộ ba tu từ gọn sắc—tốc độ, sự rõ ràng và niềm tin—neo giữ khán giả ngay lập tức.',
        },
        {
          en: 'antithesis',
          ipa: '/ænˈtɪθ.ə.sɪs/',
          vi: 'phép đối xứng tương phản giữa hai vế câu cân bằng nhau',
          example: 'Antithesis works best when both contrasting verbs receive equal vocal weight.',
          exampleVi: 'Phép đối tương phản hiệu quả nhất khi cả hai động từ đối lập nhận trọng lượng giọng ngang nhau.',
        },
        {
          en: 'parallelism',
          ipa: '/ˈper.ə.lel.ɪ.zəm/',
          vi: 'cấu trúc song hành lặp lại cùng khuôn ngữ pháp để tăng nhịp thuyết phục',
          example: 'Vocal parallelism mirrors the grammar: rise on item one, rise on item two, drop on item three.',
          exampleVi: 'Ngữ điệu song hành phản chiếu ngữ pháp: lên ở ý một, lên ở ý hai, hạ xuống ở ý ba.',
        },
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'cuốn hút, giàu sức thuyết phục khiến người nghe khó làm ngơ',
          example: 'Balanced contrast turns a dry policy memo into a compelling spoken pitch.',
          exampleVi: 'Sự tương phản cân bằng biến một bản ghi nhớ chính sách khô khan thành bài thuyết trình đầy sức hút.',
        },
      ],
      patterns: [
        {
          en: 'Pair grammatical [parallelism] with an up-up-down [triad] or balanced [antithesis] to make your case genuinely [compelling].',
          vi: 'Hãy ghép cấu trúc [song hành] với giai điệu lên-lên-xuống của [bộ ba] hoặc [phép đối] cân bằng để lập luận thực sự [thuyết phục].',
        },
      ],
      pronunciation: [
        {
          sound: 'antithesis /ænˈtɪθ.ə.sɪs/ · parallelism /ˈper.ə.lel.ɪ.zəm/',
          ipa: '/ænˈtɪθ.ə.sɪs · ˈper.ə.lel.ɪ.zəm/',
          tip: {
            vi: 'Nhấn âm TITH trong "antithesis" với âm /θ/ không rung; nhấn âm đầu PER trong "parallelism".',
            en: 'Stress TITH in "antithesis" with a voiceless /θ/ and stress PER in "parallelism."',
          },
          example: 'triad · antithesis · parallelism · compelling',
        },
      ],
      audioLines: [
        'Listen to the up-up-down cadence of a persuasive triad: "clearer, leaner, and built to last."',
        'Now hear balanced antithesis: "Do not measure busy hours; measure meaningful outcomes."',
        'Parallelism in grammar only sings when your pitch rises on the setup and lands on the resolution.',
        'Together, triads and contrast turn abstract strategy into compelling speech.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành Listening Quiz 3 câu về trọng âm đối chiếu & thông tin mới, sau đó thu âm một câu bộ ba có ngữ điệu lên–lên–xuống.',
          en: 'Complete the 3-item Listening Quiz, then record one original three-part sentence using the up–up–down contour.',
        },
      ],
      voicePromptEn: 'Combining parallelism in a triad with sharp antithesis makes any executive argument far more compelling.',
      voicePromptVi: 'Kết hợp cấu trúc song hành trong bộ ba cùng phép đối sắc bén khiến mọi lập luận điều hành giàu sức thuyết phục hơn hẳn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp ngữ điệu thuyết phục trong bài trình bày chiến lược 60 giây!',
        en: 'Day 5: Synthesizing contrastive stress, new-info focus, and triads in a 60-second pitch!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích ngữ điệu thuyết phục và chọn cách diễn giải đúng nhất.',
          en: 'Listen to each clip on persuasive intonation and choose the best interpretation.',
        },
        items: [
          {
            id: 'w383-d4-q1',
            audioText: 'We are not asking for a BIGGER team—we are asking for a CLEARER mandate.',
            question: {
              vi: 'Việc đặt trọng âm mạnh vào "BIGGER" và "CLEARER" nhấn mạnh điều gì?',
              en: 'What does stressing "BIGGER" and "CLEARER" achieve here?',
            },
            options: [
              'It contrasts headcount expansion against goal alignment',
              'It reveals uncertainty about whether the team needs help',
              'It emphasizes that the current team is too small to continue',
              'It signals the speaker is wrapping up the entire presentation',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Trọng âm đối chiếu vào "BIGGER" và "CLEARER" tách bạch rõ nhu cầu làm rõ nhiệm vụ khỏi việc xin thêm nhân sự.',
              en: 'Contrastive stress on BIGGER vs. CLEARER separates clarity of mandate from adding headcount.',
            },
          },
          {
            id: 'w383-d4-q2',
            audioText: 'Yesterday we discussed customer churn. Today, the urgent issue is onboarding SPEED.',
            question: {
              vi: 'Vì sao từ "SPEED" ở câu thứ hai lại mang trọng âm cao nhất?',
              en: 'Why does "SPEED" carry the primary pitch peak in the second sentence?',
            },
            options: [
              'Because speakers always stress the longest word in a sentence',
              'Because it introduces the salient new focus compared with earlier churn',
              'Because rising pitch at the end signals a polite question',
              'Because "onboarding" is considered an informal buzzword',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"SPEED" là thông tin mới trọng tâm (new information) đối chiếu với chủ đề cũ là tỷ lệ rời bỏ (churn).',
              en: '"SPEED" carries the salient new information focus, contrasting with yesterday’s topic.',
            },
          },
          {
            id: 'w383-d4-q3',
            audioText: 'When a presenter finishes a bold recommendation with upward uptalk, decision-makers hesitate even if the slide data is solid.',
            question: {
              vi: 'Theo đoạn nghe, hậu quả của việc lên giọng cuối câu đề xuất (uptalk) là gì?',
              en: 'According to the speaker, what happens when a bold recommendation ends in uptalk?',
            },
            options: [
              'Decision-makers hesitate despite strong underlying data',
              'Audiences participate more actively in brainstorming',
              'The triad structure becomes easier to memorize',
              'Listeners skip reading the numbers on the screen',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Kết thúc đề xuất bằng giọng đi lên khiến người ra quyết định do dự ngay cả khi số liệu rất vững.',
              en: 'Ending a proposal with rising uptalk creates hesitation among decision-makers despite solid data.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'persuasive-intonation-full-pitch-synthesis',
      title: {
        vi: 'Tổng hợp Ngữ điệu thuyết phục: Bài trình bày chiến lược 60 giây',
        en: 'Persuasive Intonation Synthesis: 60-Second Strategy Pitch',
      },
      subtitle: {
        vi: 'rally, refrain, anchor, unequivocal',
        en: 'Weave contrastive stress, new-info focus, and triads seamlessly',
      },
      goal: {
        vi: 'Trình bày một đoạn thuyết phục dài 60 giây kết hợp nhuần nhuyễn trọng âm đối chiếu, hạ giọng khẳng định và giai điệu bộ ba.',
        en: 'Deliver a cohesive 60-second persuasive pitch integrating contrastive focus, falling conviction, and rhetorical triads.',
      },
      intro: {
        vi: 'Hôm nay bạn ráp cả bốn công cụ của Tuần 383 vào một bài trình bày chiến lược ngắn. Hãy để ngữ điệu dẫn dắt sự đồng thuận của người nghe trước khi họ kịp mở slide tiếp theo.',
        en: 'Today you integrate all four Week 383 tools into one short strategy pitch. Let intentional pitch movement guide listener alignment from setup to unmistakable close.',
      },
      vocab: [
        {
          en: 'rally',
          ipa: '/ˈræl.i/',
          vi: 'tập hợp, khơi dậy sự đồng lòng hành động của cả đội ngũ',
          example: 'Conviction in your closing refrain helps rally skeptics behind one shared plan.',
          exampleVi: 'Sự tin chắc trong điệp khúc chốt giúp tập hợp cả những người hoài nghi về cùng một kế hoạch chung.',
        },
        {
          en: 'refrain',
          ipa: '/rɪˈfreɪn/',
          vi: 'câu điệp khúc cốt lõi được lặp lại có chủ đích để khắc sâu thông điệp',
          example: 'Repeating a crisp three-word refrain gives listeners an anchor throughout the talk.',
          exampleVi: 'Lặp lại một điệp khúc ba từ gọn sắc mang đến điểm neo xuyên suốt bài nói cho người nghe.',
        },
        {
          en: 'anchor',
          ipa: '/ˈæŋ.kɚ/',
          vi: 'neo giữ trọng tâm, làm điểm tựa vững chắc cho toàn bộ lập luận',
          example: 'Contrastive stress helps anchor your central trade-off in the audience’s memory.',
          exampleVi: 'Trọng âm đối chiếu giúp neo giữ sự đánh đổi cốt lõi trong trí nhớ khán giả.',
        },
        {
          en: 'unequivocal',
          ipa: '/ˌʌn.ɪˈkwɪv.ə.kəl/',
          vi: 'rõ ràng dứt khoát, không để lại bất kỳ sự mơ hồ nào',
          example: 'Drop your pitch cleanly on the final word so your recommendation sounds unequivocal.',
          exampleVi: 'Hạ cao độ gọn gàng ở từ cuối để đề xuất của bạn vang lên dứt khoát không mập mờ.',
        },
      ],
      patterns: [
        {
          en: 'To [rally] stakeholders, [anchor] your talk with one crisp [refrain] and close with an [unequivocal] downward contour.',
          vi: 'Để [tập hợp sự đồng lòng] từ các bên liên quan, hãy [neo] bài nói bằng một [điệp khúc] gọn sắc và khép lại bằng đường cong hạ giọng [dứt khoát].',
        },
      ],
      pronunciation: [
        {
          sound: 'unequivocal /ˌʌn.ɪˈkwɪv.ə.kəl/ · anchor /ˈæŋ.kɚ/',
          ipa: '/ˌʌn.ɪˈkwɪv.ə.kəl · ˈæŋ.kɚ/',
          tip: {
            vi: 'Nhấn âm KWIV trong "unequivocal" (/ˌʌn.ɪˈkwɪv.ə.kəl/); giữ âm /ŋk/ chắc gọn trong "anchor".',
            en: 'Stress KWIV in "unequivocal" and articulate the /-ŋk-/ cluster cleanly in "anchor."',
          },
          example: 'rally · refrain · anchor · unequivocal',
        },
      ],
      audioLines: [
        'We do not have a talent shortage—we have a FOCUS shortage.',
        'Cutting duplicate dashboards frees hours for faster feedback, sharper priorities, and higher morale.',
        'That simple refrain—"less noise, deeper focus"—can anchor our entire Q3 roadmap.',
        'Let us commit today with unequivocal conviction and rally behind what truly moves the needle.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm bài pitch 60 giây của riêng bạn có một cặp đối chiếu ("not X—Y"), một bộ ba và một câu chốt hạ giọng dứt khoát.',
          en: 'Shadow the 4 lines, then record a 60-second pitch featuring one contrast pair, one triad, and an unequivocal falling close.',
        },
      ],
      voicePromptEn: 'A crisp refrain and contrastive focus anchor your pitch so your final recommendation sounds unequivocal.',
      voicePromptVi: 'Một điệp khúc gọn sắc và trọng tâm đối chiếu giúp neo giữ bài trình bày để đề xuất cuối cùng thật dứt khoát.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây—đổi trọng âm đối chiếu & sửa ngữ điệu lưỡng lự tức thì!',
        en: 'Day 6: 8-second Speed Drill on contrastive pivots and falling conviction!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week383-persuasive-stress-speed-drill',
      title: {
        vi: 'Speed Drill: Trọng âm đối chiếu & Khẳng định thuyết phục',
        en: 'Speed Drill: Contrastive Focus & Falling Conviction',
      },
      subtitle: {
        vi: 'pinpoint, counterclaim, realign, emphatic',
        en: 'Deliver sharp pitch contrasts inside 8 seconds per prompt',
      },
      goal: {
        vi: 'Phản xạ bật trọng âm đối chiếu, nhấn thông tin mới và hạ giọng chốt dứt khoát trong vòng 8 giây mỗi tình huống.',
        en: 'Produce immediate contrastive stress, new-info focus, and grounded falling endings within 8 seconds.',
      },
      intro: {
        vi: 'Ba tình huống Speed Drill hôm nay thử thách tai và miệng bạn cùng lúc: nghe ra điểm cần phản bác hoặc nhấn mới, rồi bật câu đáp có cao độ sắc nét ngay trong 8 giây.',
        en: 'Today’s three Speed Drill prompts test rapid pitch precision: spot what needs contrast or fresh emphasis, and deliver a razor-sharp 8-second response.',
      },
      vocab: [
        {
          en: 'pinpoint',
          ipa: '/ˈpɪn.pɔɪnt/',
          vi: 'chỉ đích xác đúng một điểm mấu chốt cần tập trung',
          example: 'Contrastive stress lets you pinpoint the real bottleneck without blaming teammates.',
          exampleVi: 'Trọng âm đối chiếu giúp bạn chỉ đích xác điểm nghẽn thực sự mà không đổ lỗi cho đồng đội.',
        },
        {
          en: 'counterclaim',
          ipa: '/ˈkaʊn.t̬ɚ.kleɪm/',
          vi: 'luận điểm phản bác lại ý kiến vừa được nêu trước đó',
          example: 'Rise lightly on the concession, then land strongly on your counterclaim.',
          exampleVi: 'Lên nhẹ ở phần nhượng bộ rồi đáp mạnh vào luận điểm phản bác của bạn.',
        },
        {
          en: 'realign',
          ipa: '/ˌriː.əˈlaɪn/',
          vi: 'điều chỉnh lại cho thẳng hàng với mục tiêu ưu tiên chung',
          example: 'A sharp vocal pivot can realign a drifting discussion in ten seconds.',
          exampleVi: 'Một cú xoay trục bằng giọng nói có thể kéo cuộc thảo luận đi lạc hướng trở lại mục tiêu chỉ trong mười giây.',
        },
        {
          en: 'emphatic',
          ipa: '/ɪmˈfæt̬.ɪk/',
          vi: 'nhấn mạnh rõ rệt, dứt khoát và đầy sức nặng',
          example: 'Keep your final downward drop calm and emphatic—never rushed.',
          exampleVi: 'Hãy giữ nhịp hạ giọng cuối câu bình tĩnh và đầy sức nặng—tuyệt đối không vội.',
        },
      ],
      patterns: [
        {
          en: 'To [realign] the room, [pinpoint] the new priority with an [emphatic] contrast before introducing your [counterclaim].',
          vi: 'Để [kéo cả phòng về cùng hướng], hãy [chỉ đích xác] ưu tiên mới bằng sự đối chiếu [dứt khoát] trước khi đưa ra [luận điểm phản bác].',
        },
      ],
      pronunciation: [
        {
          sound: 'emphatic /ɪmˈfæt̬.ɪk/ · realign /ˌriː.əˈlaɪn/',
          ipa: '/ɪmˈfæt̬.ɪk · ˌriː.əˈlaɪn/',
          tip: {
            vi: 'Nhấn âm FAT trong "emphatic" (với âm /t̬/ nhẹ) và âm LINE trong "realign".',
            en: 'Stress FAT in "emphatic" and LINE in "realign."',
          },
          example: 'pinpoint · counterclaim · realign · emphatic',
        },
      ],
      audioLines: [
        'In rapid debates, one well-placed stress peak beats three paragraphs of defense.',
        'Pinpoint the exact word carrying your counterclaim and lift its pitch clearly.',
        'Then step downward for an emphatic, unshakeable finish.',
        'Tackle all three 8-second prompts with crisp contrastive clarity.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, làm nổi rõ cặp từ đối chiếu và hạ giọng ở từ cuối.',
          en: 'Complete all 3 Speed Drill items inside 8 seconds each with clear pitch contrast and firm falling closes.',
        },
      ],
      voicePromptEn: 'Pinpoint the real trade-off with an emphatic contrastive peak so your counterclaim realigns the room.',
      voicePromptVi: 'Hãy chỉ đích xác điểm đánh đổi bằng trọng âm đối chiếu dứt khoát để phản biện của bạn kéo cả phòng về đúng hướng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thuyết phục Phó Chủ tịch Elena phê duyệt đề xuất ngân sách!',
        en: 'Day 7: Role-Play persuading VP Elena on a high-stakes budget proposal!',
      },
      speedDrill: [
        {
          id: 'w383-sd1',
          promptEn: 'Someone thinks your team missed the deadline due to skill gaps. Rebut this using contrastive stress on "tools" vs. "talent."',
          promptVi: 'Có người nghĩ nhóm bạn trễ hạn vì thiếu năng lực. Bác bỏ nhanh bằng trọng âm đối chiếu giữa "tools" và "talent".',
          sampleAnswerEn: 'We do not have a TALENT gap—we have an outdated TOOLS bottleneck slowing down approvals.',
          sampleAnswerVi: 'Chúng tôi không thiếu NĂNG LỰC—chúng tôi đang bị điểm nghẽn CÔNG CỤ cũ làm chậm khâu phê duyệt.',
          targetSeconds: 8,
        },
        {
          id: 'w383-sd2',
          promptEn: 'Follow up on "We launched the mobile app in May" by foregrounding the new metric: 80 percent retention.',
          promptVi: 'Nối tiếp câu "We launched the mobile app in May" bằng cách nhấn nổi bật chỉ số mới: tỷ lệ giữ chân 80 phần trăm.',
          sampleAnswerEn: 'That mobile app now holds an EIGHTY-percent thirty-day retention rate.',
          sampleAnswerVi: 'Ứng dụng di động đó hiện đạt tỷ lệ giữ chân ba mươi ngày tới TÁM MƯƠI phần trăm.',
          targetSeconds: 8,
        },
        {
          id: 'w383-sd3',
          promptEn: 'Pitch why your pilot deserves renewal using a compelling triad with up-up-down intonation.',
          promptVi: 'Thuyết phục gia hạn dự án thí điểm bằng bộ ba có ngữ điệu lên–lên–xuống.',
          sampleAnswerEn: 'Renewing this pilot means faster onboarding, fewer support tickets, and measurable savings by Q4.',
          sampleAnswerVi: 'Gia hạn dự án thí điểm này đồng nghĩa với nhập môn nhanh hơn, ít phiếu hỗ trợ hơn và tiết kiệm đo được ngay trong quý 4.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week383-executive-persuasion-roleplay',
      title: {
        vi: 'Role-Play: Thuyết phục Phó Chủ tịch Elena duyệt đề xuất',
        en: 'Role-Play: Persuading VP Elena in a Budget Review',
      },
      subtitle: {
        vi: 'allocate, feasible, win over, decisive',
        en: '6-turn persuasive negotiation using contrastive stress & triads',
      },
      goal: {
        vi: 'Bảo vệ thành công đề xuất nguồn lực trước lãnh đạo cấp cao nhờ trọng âm đối chiếu sắc bén, bộ ba thuyết phục và giọng kết dứt khoát.',
        en: 'Win executive approval from VP Elena using contrastive stress, new-info focus, and falling conviction.',
      },
      intro: {
        vi: 'Bạn đang ngồi trước Phó Chủ tịch Elena trong cuộc họp duyệt ngân sách quý tới. Bà ấy hoài nghi đề xuất tăng đầu tư công cụ sẽ làm phình chi phí—hãy xoay chuyển tình thế bằng ngữ điệu thuyết phục chuẩn C1!',
        en: 'You are in a quarterly budget review with VP Elena, who worries your tooling proposal will bloat costs. Reframe her concerns using Week 383 contrastive stress and steady conviction.',
      },
      vocab: [
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ nguồn lực hoặc ngân sách vào đúng hạng mục trọng tâm',
          example: 'We are asking to reallocate existing spend rather than inflate total overhead.',
          exampleVi: 'Chúng tôi đề xuất tái phân bổ khoản chi sẵn có chứ không làm phình tổng chi phí vận hành.',
        },
        {
          en: 'feasible',
          ipa: '/ˈfiː.zə.bəl/',
          vi: 'khả thi, có thể thực hiện hiệu quả trong giới hạn thực tế',
          example: 'Phasing the rollout makes full automation feasible within a single quarter.',
          exampleVi: 'Triển khai theo từng giai đoạn giúp việc tự động hóa hoàn toàn trở nên khả thi chỉ trong một quý.',
        },
        {
          en: 'win over',
          ipa: '/wɪn ˈoʊ.vɚ/',
          vi: 'thuyết phục thành công người ban đầu còn hoài nghi',
          example: 'Clear trade-offs and grounded tone win over cautious stakeholders far better than hype.',
          exampleVi: 'Sự đánh đổi rõ ràng và giọng điệu vững vàng thuyết phục các bên thận trọng tốt hơn hẳn lời thổi phồng.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'mang tính quyết đoán, tạo bước ngoặt rõ rệt',
          example: 'Deliver your final recommendation with decisive downward pitch.',
          exampleVi: 'Hãy đưa ra khuyến nghị cuối cùng với cao độ hạ xuống thật quyết đoán.',
        },
      ],
      patterns: [
        {
          en: 'To [win over] leadership, show how reallocating funds is [feasible], contrast cost against value, and close on a [decisive] note.',
          vi: 'Để [thuyết phục] ban lãnh đạo, hãy chỉ ra cách tái [phân bổ] là [khả thi], đối chiếu chi phí với giá trị và khép lại bằng tông giọng [quyết đoán].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · feasible /ˈfiː.zə.bəl/',
          ipa: '/ˈæl.ə.keɪt · ˈfiː.zə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu AL trong "allocate" và FEE trong "feasible" (/ˈfiː.zə.bəl/).',
            en: 'Stress AL in "allocate" and FEE in "feasible."',
          },
          example: 'allocate · feasible · win over · decisive',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'VP Elena',
          text: 'Honestly, expanding software spend right now feels risky when the board wants leaner budgets.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I hear that—and we are NOT asking to EXPAND total spend; we are asking to REALLOCATE wasted vendor fees.',
        },
        {
          speaker: 'A',
          speakerLabel: 'VP Elena',
          text: 'Reallocate from where? Our support contractors already run at full capacity.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'From three redundant reporting tools—and consolidating them cuts manual cleanup by FORTY hours weekly.',
        },
        {
          speaker: 'A',
          speakerLabel: 'VP Elena',
          text: 'Forty hours a week is compelling, assuming migration stays feasible before Q4.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It is completely feasible: cleaner data, faster handoffs, and lower overhead by October. Let us approve phase one today.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng VP Elena, giữ rõ trọng âm đối chiếu và hạ giọng dứt khoát ở câu chốt trước khi tự chấm điểm.',
          en: 'Complete all 6 turns with VP Elena, hitting contrastive peaks and a decisive falling close, then complete your rubric.',
        },
      ],
      voicePromptEn: 'By contrasting reallocation against expansion, our feasible triad won over VP Elena with a decisive close.',
      voicePromptVi: 'Nhờ đối chiếu tái phân bổ với mở rộng chi tiêu, bộ ba khả thi của chúng tôi đã thuyết phục VP Elena bằng kết thúc quyết đoán.',
      nextDayTeaser: {
        vi: 'Tuần 384: Nói ứng biến 4 phút có cấu trúc Mở–Thân–Kết thật vững vàng!',
        en: 'Week 384: 4-Minute Structured Impromptu Speaking!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp duyệt ngân sách với Phó Chủ tịch Elena: thuyết phục tái phân bổ nguồn lực bằng ngữ điệu C1.',
          en: 'Quarterly budget review with VP Elena: win approval using persuasive intonation.',
        },
        partnerName: 'VP Elena',
        learnerRole: 'Trưởng nhóm đề xuất (Proposal Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'We are freezing extra spending this quarter, so why are you pitching new tooling right now?',
            vi: 'Quý này chúng ta đang đóng băng chi tiêu phát sinh, vậy sao bạn lại đề xuất công cụ mới ngay lúc này?',
          },
          {
            speaker: 'learner',
            en: 'To clarify, we are not asking for MORE budget—we want to ALLOCATE existing funds away from redundant licenses.',
            vi: 'Xin làm rõ là chúng tôi không xin THÊM ngân sách—chúng tôi muốn PHÂN BỔ LẠI khoản chi sẵn có khỏi các bản quyền trùng lặp.',
            hint: {
              vi: 'Nhấn đối chiếu "MORE" và "ALLOCATE".',
              en: 'Contrast "MORE" vs. "ALLOCATE."',
            },
          },
          {
            speaker: 'partner',
            en: 'That sounds reasonable in theory. What makes the operational payoff salient enough to switch mid-year?',
            vi: 'Nghe hợp lý trên lý thuyết đấy. Điều gì làm lợi ích vận hành đủ nổi bật để chuyển đổi ngay giữa năm?',
          },
          {
            speaker: 'learner',
            en: 'That switch immediately saves FORTY engineering hours a week—hours we currently lose to manual syncing.',
            vi: 'Sự chuyển đổi đó tiết kiệm ngay BỐN MƯƠI giờ kỹ sư mỗi tuần—những giờ ta đang mất vào việc đồng bộ thủ công.',
            hint: {
              vi: 'Nhấn mạnh thông tin mới "FORTY engineering hours" và hạ nhẹ phần lặp.',
              en: 'Foreground "FORTY engineering hours" as the salient new metric.',
            },
          },
          {
            speaker: 'partner',
            en: 'Forty hours is real leverage. Can you convince me the rollout itself stays feasible without disrupting clients?',
            vi: 'Bốn mươi giờ là đòn bẩy thật sự. Bạn có thể thuyết phục tôi rằng quá trình triển khai khả thi và không làm gián đoạn khách hàng không?',
          },
          {
            speaker: 'learner',
            en: 'Our phased rollout is completely feasible: zero downtime, faster reporting, and net savings by October—let us greenlight phase one today.',
            vi: 'Lộ trình theo giai đoạn hoàn toàn khả thi: không gián đoạn, báo cáo nhanh hơn và tiết kiệm ròng vào tháng Mười—hãy bật đèn xanh giai đoạn một ngay hôm nay.',
            hint: {
              vi: 'Dùng bộ ba lên-lên-xuống và câu chốt hạ giọng dứt khoát.',
              en: 'Use an up-up-down triad and a decisive falling close.',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_384 = buildWeekLessons({
  weekNumber: 384,
  level: 'Level B2→C1',
  weekTitleVi: 'Nói ứng biến 4 phút có cấu trúc mở–thân–kết',
  weekTitleEn: '4-Minute Structured Impromptu Speaking',
  days: [
    {
      dayNumber: 1,
      slug: 'impromptu-ten-second-blueprint',
      title: {
        vi: 'Phác thảo khung Mở–Thân–Kết trong 10 giây khi bị gọi nói bất ngờ',
        en: 'The 10-Second Blueprint for Impromptu Speaking',
      },
      subtitle: {
        vi: 'impromptu, off the cuff, roadmap, cohesive',
        en: 'Lock in your thesis and two pillars before speaking a word',
      },
      goal: {
        vi: 'Hình thành phản xạ dựng bộ khung 3 phần (Mở chốt luận điểm – Thân 2–3 trụ cột – Kết vòng lặp) chỉ trong 10 giây trước khi bật mic nói.',
        en: 'Build a clean opening–body–close outline in 10 seconds whenever asked to speak off the cuff.',
      },
      intro: {
        vi: 'Bí quyết để nói ứng biến suốt 4 phút mà không đi lòng vòng nằm ở 10 giây đầu tiên: đừng vội nói ngay câu đầu tiên bật ra, hãy hít một hơi, chọn 1 luận điểm trung tâm và 2–3 trụ cột rồi mới mở lời bằng một câu lộ trình (roadmap).',
        en: 'The secret to speaking for four minutes without rambling happens in the first 10 seconds: pause, lock in one central thesis plus two or three clear pillars, and open with a listener-friendly roadmap.',
      },
      vocab: [
        {
          en: 'impromptu',
          ipa: '/ɪmˈprɑːmp.tuː/',
          vi: 'ứng biến tức thì không có kịch bản soạn sẵn',
          example: 'Even an impromptu four-minute answer sounds rehearsed when you lock two pillars upfront.',
          exampleVi: 'Ngay cả một câu trả lời ứng biến bốn phút cũng nghe chỉn chu như có kịch bản khi bạn chốt sẵn hai trụ cột ngay từ đầu.',
        },
        {
          en: 'off the cuff',
          ipa: '/ˌɔːf ðə ˈkʌf/',
          vi: 'nói ngay tại chỗ không chuẩn bị trước (thành ngữ tự nhiên)',
          example: 'Executives often have to evaluate complex trade-offs off the cuff during town halls.',
          exampleVi: 'Các nhà điều hành thường phải đánh giá những sự đánh đổi phức tạp ngay tại chỗ trong các buổi họp toàn công ty.',
        },
        {
          en: 'roadmap',
          ipa: '/ˈroʊd.mæp/',
          vi: 'câu giới thiệu lộ trình ngắn cho biết bài nói gồm mấy phần',
          example: 'A ten-second spoken roadmap keeps both you and your listeners oriented for four minutes.',
          exampleVi: 'Một câu lộ trình mười giây giúp cả bạn lẫn người nghe giữ đúng hướng suốt bốn phút.',
        },
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'gắn kết chặt chẽ, mạch lạc từ đầu đến cuối',
          example: 'Clear signposts turn spontaneous thoughts into a cohesive argument.',
          exampleVi: 'Các biển chỉ dẫn rõ ràng biến những suy nghĩ bột phát thành một lập luận gắn kết chặt chẽ.',
        },
      ],
      patterns: [
        {
          en: 'Even when speaking [off the cuff], opening an [impromptu] talk with a two-part [roadmap] keeps a four-minute answer [cohesive].',
          vi: 'Ngay cả khi nói [ứng biến không chuẩn bị], việc mở đầu bài nói [tức thì] bằng [lộ trình] hai phần vẫn giữ câu trả lời bốn phút thật [gắn kết mạch lạc].',
        },
      ],
      pronunciation: [
        {
          sound: 'impromptu /ɪmˈprɑːmp.tuː/ · cohesive /koʊˈhiː.sɪv/',
          ipa: '/ɪmˈprɑːmp.tuː · koʊˈhiː.sɪv/',
          tip: {
            vi: 'Nhấn âm PROMP trong "impromptu" (/ɪmˈprɑːmp.tuː/) và HEE trong "cohesive".',
            en: 'Stress PROMP in "impromptu" and HEE in "cohesive."',
          },
          example: 'impromptu · off the cuff · roadmap · cohesive',
        },
      ],
      audioLines: [
        'When someone asks for your view off the cuff, resist the urge to talk before you think.',
        'Take three quiet seconds, pick one clear stance, and choose two supporting angles.',
        'Open by stating your thesis and previewing those two angles as a quick roadmap.',
        'That simple ten-second blueprint makes a four-minute impromptu response feel effortless and cohesive.',
      ],
      missionSteps: [
        {
          vi: 'Chọn chủ đề "Làm việc từ xa toàn thời gian hay kết hợp?", dành 10 giây nhẩm khung và thu âm phần Mở đầu + Lộ trình trong 30 giây.',
          en: 'Take 10 seconds to outline "Full remote vs. hybrid work," then record a crisp 30-second thesis and two-pillar roadmap.',
        },
      ],
      voicePromptEn: 'Even off the cuff, a ten-second mental roadmap keeps an impromptu four-minute talk focused and cohesive.',
      voicePromptVi: 'Ngay cả khi nói không chuẩn bị trước, lộ trình nhẩm mười giây vẫn giữ bài nói ứng biến bốn phút tập trung và mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 2: Hai khung tư duy ứng biến thần tốc (PREP & Quá khứ–Hiện tại–Tương lai) + Listening Quiz!',
        en: 'Day 2: Rapid frameworks—PREP and Past–Present–Future—plus a Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'prep-and-ppf-impromptu-frameworks',
      title: {
        vi: 'Hai khung ứng biến C1: PREP & Quá khứ–Hiện tại–Tương lai',
        en: 'Rapid Impromptu Frameworks: PREP & Time-Arcs',
      },
      subtitle: {
        vi: 'extemporaneous, substantiate, trajectory, illustrative',
        en: 'Expand a single opinion into structured substance without stalling',
      },
      goal: {
        vi: 'Áp dụng linh hoạt khung PREP (Point–Reason–Example–Point) cho câu hỏi quan điểm và khung Quá khứ–Hiện tại–Tương lai cho câu hỏi xu hướng, kèm bài kiểm tra nghe.',
        en: 'Deploy PREP for opinion prompts and Past–Present–Future for trend prompts, verified by a 3-item Listening Quiz.',
      },
      intro: {
        vi: 'Muốn nói đủ 4 phút mà không lặp lại cùng một ý, bạn cần khung xương (scaffold). Khi bị hỏi về quan điểm, dùng PREP; khi bị hỏi về sự thay đổi hoặc xu hướng, dùng dòng thời gian Quá khứ–Hiện tại–Tương lai (trajectory).',
        en: 'To sustain four full minutes without repeating yourself, rely on proven scaffolds: use PREP (Point–Reason–Example–Point) for stance questions, and Past–Present–Future for change and strategy questions.',
      },
      vocab: [
        {
          en: 'extemporaneous',
          ipa: '/ekˌstem.pəˈreɪ.ni.əs/',
          vi: 'ứng tác dựa trên khung ý chính chứ không học thuộc lòng từng chữ',
          example: 'Extemporaneous speaking feels alive because you compose sentences around firm landmarks.',
          exampleVi: 'Cách nói ứng tác theo khung ý chính tạo cảm giác sống động vì bạn tự dựng câu quanh các cột mốc vững.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'củng cố bằng ví dụ cụ thể hoặc dẫn chứng có thật',
          example: 'Always substantiate your main point with one concrete scene or case.',
          exampleVi: 'Luôn củng cố luận điểm chính của bạn bằng một bối cảnh hoặc trường hợp cụ thể.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển từ quá khứ qua hiện tại hướng tới tương lai',
          example: 'Framing an industry shift as a clear trajectory makes four minutes flow naturally.',
          exampleVi: 'Đặt một sự chuyển dịch ngành theo quỹ đạo rõ ràng giúp bốn phút nói trôi chảy tự nhiên.',
        },
        {
          en: 'illustrative',
          ipa: '/ˈɪl.ə.streɪ.t̬ɪv/',
          vi: 'mang tính minh họa rõ nét giúp ý trừu tượng trở nên dễ hình dung',
          example: 'One illustrative story from last quarter beats five abstract generalizations.',
          exampleVi: 'Một câu chuyện minh họa từ quý trước giá trị hơn năm câu khái quát trừu tượng.',
        },
      ],
      patterns: [
        {
          en: 'For strong [extemporaneous] structure, state your stance, [substantiate] it with an [illustrative] case, or trace its [trajectory] across time.',
          vi: 'Để có cấu trúc [ứng tác] vững vàng, hãy nêu lập trường, [củng cố] bằng một ví dụ [minh họa] hoặc lần theo [quỹ đạo] phát triển qua thời gian.',
        },
      ],
      pronunciation: [
        {
          sound: 'extemporaneous /ekˌstem.pəˈreɪ.ni.əs/ · substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/ekˌstem.pəˈreɪ.ni.əs · səbˈstæn.ʃi.eɪt/',
          tip: {
            vi: 'Nhấn âm RAY trong "extemporaneous" và âm STAN trong "substantiate".',
            en: 'Stress RAY in "extemporaneous" and STAN in "substantiate."',
          },
          example: 'extemporaneous · substantiate · trajectory · illustrative',
        },
      ],
      audioLines: [
        'Extemporaneous fluency depends on choosing the right frame within five seconds.',
        'If the prompt asks "Do you agree?", open with your Point, give your Reason, substantiate with an illustrative case, and loop back.',
        'If the prompt asks "How is this evolving?", trace the trajectory from past roots to present reality and future impact.',
        'With a sturdy frame, your mind focuses on rich language rather than panicking about what comes next.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành Listening Quiz 3 câu và luyện nói 45 giây theo khung Quá khứ–Hiện tại–Tương lai về cách AI thay đổi công việc.',
          en: 'Finish the 3-item Listening Quiz, then speak for 45 seconds using Past–Present–Future on how AI is reshaping daily work.',
        },
      ],
      voicePromptEn: 'Extemporaneous speaking shines when you substantiate claims with illustrative stories or trace a clear trajectory.',
      voicePromptVi: 'Khả năng nói ứng tác tỏa sáng khi bạn củng cố luận điểm bằng ví dụ minh họa hoặc vạch rõ quỹ đạo phát triển.',
      nextDayTeaser: {
        vi: 'Ngày 3: Biển chỉ dẫn bằng lời (Signposting) giúp người nghe theo kịp cả bài 4 phút!',
        en: 'Day 3: Spoken signposting so listeners never get lost in a 4-minute talk!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe 3 đoạn trình bày ngắn và xác định khung cấu trúc hoặc chiến lược người nói đang dùng.',
          en: 'Listen to 3 short spoken clips and identify the framework or structural move being used.',
        },
        items: [
          {
            id: 'w384-d2-q1',
            audioText: 'Five years ago, cross-border hiring meant endless relocation paperwork; today, asynchronous tools make remote teams routine; next, time-zone overlap will matter more than zip codes.',
            question: {
              vi: 'Người nói đang triển khai bài theo khung cấu trúc nào?',
              en: 'Which structural framework is the speaker using?',
            },
            options: [
              'Problem–Solution–Budget',
              'Past–Present–Future trajectory',
              'Pros–Cons–Apology',
              'Definition–Etymology–Refutation',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói đi lần lượt từ "Five years ago" (Quá khứ) → "today" (Hiện tại) → "next" (Tương lai).',
              en: 'The speaker steps cleanly through five years ago, today, and next—a Past–Present–Future trajectory.',
            },
          },
          {
            id: 'w384-d2-q2',
            audioText: 'I favor smaller weekly pilots because they catch blind spots early—for instance, last month a 20-user test exposed a billing bug before launch.',
            question: {
              vi: 'Câu chuyện ở phần sau đóng vai trò gì trong khung PREP?',
              en: 'What role does the final story play inside the PREP frame?',
            },
            options: [
              'It acts as an illustrative Example that substantiates the Reason',
              'It concedes the entire argument to the opposing side',
              'It serves as an opening roadmap for three future pillars',
              'It delays the main stance until the final minute',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Ví dụ thử nghiệm 20 người dùng minh họa và chứng thực trực tiếp cho lý do vừa nêu.',
              en: 'The 20-user pilot is an illustrative Example substantiating the Reason.',
            },
          },
          {
            id: 'w384-d2-q3',
            audioText: 'Before diving into details, I will touch on two drivers behind urban heat: first, asphalt density, and second, shrinking tree canopies.',
            question: {
              vi: 'Người nói đang thực hiện bước nào của bài ứng biến?',
              en: 'Which move is the speaker executing here?',
            },
            options: [
              'Closing with a rhetorical loop',
              'Offering a concise opening roadmap',
              'Handling an unexpected interruption',
              'Correcting a slip of the tongue',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Câu "I will touch on two drivers..." là câu vạch lộ trình mở đầu giúp người nghe nắm ngay bố cục hai phần.',
              en: 'Previewing the two drivers upfront functions as a clear spoken roadmap.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'live-signposting-and-anti-ramble-transitions',
      title: {
        vi: 'Biển chỉ dẫn bằng lời (Signposting) & Chống lạc đề khi nói 4 phút',
        en: 'Live Signposting & Smooth Transitions Across 4 Minutes',
      },
      subtitle: {
        vi: 'signpost, digress, transition, recap',
        en: 'Guide listeners through pillars without clunky "Firstly, Secondly" monotony',
      },
      goal: {
        vi: 'Dùng các cụm chỉ dẫn tự nhiên chuẩn C1 để chuyển từ ý một sang ý hai, kéo bản thân về mạch chính nếu lỡ lan man và tóm ý gọn.',
        en: 'Use natural C1 signposts to bridge pillars, catch digressions early, and recap succinctly.',
      },
      intro: {
        vi: 'Khi nói tự do quá 2 phút, kể cả người nói giỏi cũng dễ lạc sang chi tiết phụ (digress). Những cụm chỉ dẫn (signposts) như "Which brings me to the second pillar..." hay "Zooming back out for a moment..." giúp bạn điều hướng như một MC chuyên nghiệp.',
        en: 'Beyond the two-minute mark, anyone can drift into side details. Natural C1 signposts—such as "Which brings me cleanly to..." or "Zooming back out to the core issue..."—keep your four-minute structure unmistakable.',
      },
      vocab: [
        {
          en: 'signpost',
          ipa: '/ˈsaɪn.poʊst/',
          vi: 'cụm từ đánh dấu vị trí hiện tại trong bài nói giúp người nghe theo kịp',
          example: 'Spoken signposts replace visual slide headers during unscripted talks.',
          exampleVi: 'Các cụm chỉ dẫn bằng lời thay thế cho tiêu đề trang chiếu trong những bài nói không kịch bản.',
        },
        {
          en: 'digress',
          ipa: '/daɪˈɡres/',
          vi: 'lạc đề, rẽ sang một nhánh chuyện phụ ngoài mạch chính',
          example: 'If you start to digress, name the detour briefly and step straight back onto the main road.',
          exampleVi: 'Nếu lỡ đi lệch mạch, hãy gọi tên ngắn gọn nhánh rẽ đó rồi quay thẳng về trục chính.',
        },
        {
          en: 'transition',
          ipa: '/trænˈzɪʃ.ən/',
          vi: 'cú chuyển tiếp mượt mà giữa hai ý hoặc hai phần của bài nói',
          example: 'Echoing one keyword from pillar one creates an effortless transition into pillar two.',
          exampleVi: 'Nhắc lại một từ khóa của trụ cột một tạo ra cú chuyển tiếp mượt mà sang trụ cột hai.',
        },
        {
          en: 'recap',
          ipa: '/ˈriː.kæp/',
          vi: 'tóm tắt nhanh lại các ý đã đi qua trước khi sang phần mới hoặc kết bài',
          example: 'A ten-second mid-talk recap reassures listeners before you open the final dimension.',
          exampleVi: 'Một đoạn tóm nhanh mười giây giữa bài giúp người nghe an tâm nắm mạch trước khi mở chiều cạnh cuối.',
        },
      ],
      patterns: [
        {
          en: 'Use a clear [signpost] to anchor each [transition]; if you ever [digress], offer a quick [recap] and rejoin your main thread.',
          vi: 'Hãy dùng [biển chỉ dẫn] rõ ràng cho mỗi cú [chuyển tiếp]; nếu lỡ [lạc đề], hãy [tóm nhanh] lại rồi nối về mạch chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'digress /daɪˈɡres/ · transition /trænˈzɪʃ.ən/',
          ipa: '/daɪˈɡres · trænˈzɪʃ.ən/',
          tip: {
            vi: 'Nhấn âm 2 GRES trong "digress" (/daɪˈɡres/) và ZISH trong "transition".',
            en: 'Stress GRES in "digress" and ZISH in "transition."',
          },
          example: 'signpost · digress · transition · recap',
        },
      ],
      audioLines: [
        'Listeners cannot rewind live speech, so your signposts act as their mental map.',
        'Notice how smooth a transition sounds: "That friction brings me directly to my second point—trust."',
        'And if a side anecdote runs long, never panic: "I digress slightly—let me recap why that example matters."',
        'Clean signposting makes four full minutes feel crisp rather than rambling.',
      ],
      missionSteps: [
        {
          vi: 'Luyện chuyển giữa hai ý tự chọn bằng mẫu câu cầu nối: "...brings me directly to my second point..." và một câu kéo lại mạch chính.',
          en: 'Practice bridging two pillars out loud using a keyword transition and one graceful anti-digression recovery line.',
        },
      ],
      voicePromptEn: 'Thoughtful signposts make every transition seamless, and a brief recap rescues you whenever you start to digress.',
      voicePromptVi: 'Những cụm chỉ dẫn tinh tế giúp mọi cú chuyển ý liền mạch, còn phần tóm nhanh sẽ cứu bạn ngay khi chớm lạc đề.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đào sâu phần Thân bài lên 2,5 phút có chiều sâu bằng phản biện & hệ quả!',
        en: 'Day 4: Deepening your 2.5-minute body with counterpoints and real ramifications!',
      },
    },
    {
      dayNumber: 4,
      slug: 'deepening-the-middle-with-counterpoints',
      title: {
        vi: 'Đào sâu Thân bài 2,5 phút: Đưa phản biện & Hệ quả thực tế',
        en: 'Deepening the 4-Minute Middle: Counterpoints & Nuance',
      },
      subtitle: {
        vi: 'flesh out, caveat, concede, ramification',
        en: 'Avoid running out of ideas at minute two by exploring trade-offs',
      },
      goal: {
        vi: 'Kéo dài phần Thân bài một cách tự nhiên và có chiều sâu C1 bằng cách chủ động nêu ngoại lệ (caveat), nhượng bộ góc nhìn ngược (concede) và phân tích hệ quả (ramification).',
        en: 'Sustain a rich 2.5-minute middle section by addressing caveats, fair counterarguments, and downstream ramifications.',
      },
      intro: {
        vi: 'Nhiều người nói được đúng 90 giây là cạn ý vì chỉ nói một chiều ủng hộ. Ở trình độ C1, chiều sâu nằm ở việc tự đặt câu hỏi phản biện: "Điều này đúng, nhưng ngoại lệ là gì? Nếu áp dụng đại trà thì hệ quả dây chuyền ra sao?"',
        en: 'Most speakers dry up at 90 seconds because they argue in only one direction. At C1, depth comes naturally when you examine caveats, concede valid counterpoints, and trace downstream ramifications.',
      },
      vocab: [
        {
          en: 'flesh out',
          ipa: '/fleʃ aʊt/',
          vi: 'đắp thêm chi tiết cụ thể làm luận điểm đầy đặn và có sức nặng',
          example: 'Adding a real-world trade-off is the fastest way to flesh out a thin second minute.',
          exampleVi: 'Thêm vào một sự đánh đổi thực tế là cách nhanh nhất để làm đầy đặn phút thứ hai còn mỏng ý.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.ɑːt/',
          vi: 'điều kiện rào trước hoặc ngoại lệ quan trọng cần lưu ý',
          example: 'I back four-day sprints, with one major caveat around client-facing support teams.',
          exampleVi: 'Tôi ủng hộ chu kỳ làm việc bốn ngày, kèm một lưu ý lớn đối với các nhóm hỗ trợ khách hàng trực tiếp.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'thừa nhận phần hợp lý trong lập luận đối lập trước khi bảo vệ hướng chính',
          example: 'When you concede a fair objection early, your final stance feels far more credible.',
          exampleVi: 'Khi bạn thừa nhận sớm một phản biện xác đáng, lập trường cuối cùng của bạn trở nên đáng tin cậy hơn hẳn.',
        },
        {
          en: 'ramification',
          ipa: '/ˌræm.ə.fəˈkeɪ.ʃən/',
          vi: 'hệ quả dây chuyền phức tạp nảy sinh về sau',
          example: 'Think beyond immediate convenience to the long-term ramifications for team mentorship.',
          exampleVi: 'Hãy nghĩ xa hơn sự tiện lợi trước mắt để xét tới những hệ quả dây chuyền lâu dài đối với việc kèm cặp trong nhóm.',
        },
      ],
      patterns: [
        {
          en: 'To [flesh out] your middle section, [concede] a valid objection, attach one clear [caveat], and trace the wider [ramifications].',
          vi: 'Để [làm đầy đặn] phần thân bài, hãy [thừa nhận] một phản biện xác đáng, gắn kèm một [lưu ý ngoại lệ] và phân tích các [hệ quả dây chuyền] rộng hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.ɑːt/ · ramification /ˌræm.ə.fəˈkeɪ.ʃən/',
          ipa: '/ˈkæv.i.ɑːt · ˌræm.ə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu KAV trong "caveat" (/ˈkæv.i.ɑːt/) và âm KAY trong "ramification".',
            en: 'Stress KAV in "caveat" and KAY in "ramification."',
          },
          example: 'flesh out · caveat · concede · ramification',
        },
      ],
      audioLines: [
        'Running out of material at minute two usually means you stayed too one-sided.',
        'Flesh out your middle by testing your own claim against one real-world caveat.',
        'You might say: "I concede upfront costs rise—yet consider the long-term ramifications of doing nothing."',
        'Balanced nuance turns a short answer into an authoritative four-minute analysis.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 45 giây mở rộng ý cho chủ đề "Ứng dụng AI tự động hóa chăm sóc khách hàng" có đủ một nhượng bộ (concede) và một hệ quả (ramification).',
          en: 'Record a 45-second body expansion on "AI in customer support" including one concession and one downstream ramification.',
        },
      ],
      voicePromptEn: 'Flesh out your core argument by conceding one fair caveat and exploring its long-term ramifications.',
      voicePromptVi: 'Hãy làm đầy đặn lập luận chính bằng cách thừa nhận một lưu ý hợp lý và phân tích hệ quả dây chuyền dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Chốt hạ bài nói 4 phút đầy dư âm—kỹ thuật Vòng lặp Mở–Kết (Bookending)!',
        en: 'Day 5: Landing a memorable 4-minute close with bookending!',
      },
    },
    {
      dayNumber: 5,
      slug: 'landing-a-memorable-4-minute-close',
      title: {
        vi: 'Kết bài ứng biến 4 phút đầy dư âm: Vòng lặp Mở–Kết (Bookending)',
        en: 'Landing a Memorable Close: Bookending & Synthesis',
      },
      subtitle: {
        vi: 'bookend, takeaway, synthesize, lasting',
        en: 'End on a deliberate loop rather than fizzling out with "So yeah..."',
      },
      goal: {
        vi: 'Chấm dứt thói quen kết bài cụt ngủn bằng "So yeah, that’s all"—biết cách gói ghém hai trụ cột và vòng lại hình ảnh mở đầu (bookend).',
        en: 'Replace weak endings with a clean synthesis and a bookend callback to your opening hook.',
      },
      intro: {
        vi: 'Rất nhiều bài nói ứng biến rất hay ở 3 phút đầu nhưng lại xẹp xuống ở 15 giây cuối bằng câu "So yeah, that’s basically what I think." Một kết bài C1 luôn tổng hợp gọn trong 1 câu (synthesize) rồi vòng lại móc nối với chính hình ảnh mở đầu (bookend).',
        en: 'Many strong impromptu talks fizzle out at the end with "So yeah, that’s basically it." A polished C1 close synthesizes your core pillars in one crisp breath and bookends back to the image you opened with.',
      },
      vocab: [
        {
          en: 'bookend',
          ipa: '/ˈbʊk.end/',
          vi: 'vòng lặp đóng khung (kết bài bằng việc gọi lại hình ảnh hoặc câu hỏi lúc mở bài)',
          example: 'To bookend the talk, return to the noisy morning commute you described at second ten.',
          exampleVi: 'Để đóng khung mở–kết bài nói, hãy quay lại hình ảnh chuyến đi làm ồn ào bạn đã kể ở giây thứ mười.',
        },
        {
          en: 'takeaway',
          ipa: '/ˈteɪk.ə.weɪ/',
          vi: 'thông điệp đúc kết cô đọng nhất để người nghe mang theo',
          example: 'Signal the final thirty seconds clearly so everyone catches your central takeaway.',
          exampleVi: 'Hãy ra tín hiệu rõ cho ba mươi giây cuối để mọi người đều nắm được thông điệp cốt lõi.',
        },
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp kết nối nhiều luận điểm thành một nhận định thống nhất',
          example: 'Never list new sub-points at the finish; synthesize what you already proved.',
          exampleVi: 'Đừng bao giờ liệt kê thêm ý nhỏ mới ở đoạn kết; hãy tổng hợp những gì bạn đã chứng minh.',
        },
        {
          en: 'lasting',
          ipa: '/ˈlæs.tɪŋ/',
          vi: 'bền lâu, đọng lại sâu sắc sau khi bài nói khép lại',
          example: 'A grounded closing cadence leaves a lasting impression long after Q&A starts.',
          exampleVi: 'Nhịp kết bài vững vàng để lại ấn tượng bền lâu ngay cả khi phần hỏi đáp đã bắt đầu.',
        },
      ],
      patterns: [
        {
          en: 'Skip "that’s all"—[synthesize] your pillars into one sharp [takeaway] and [bookend] back to your opening hook for a [lasting] finish.',
          vi: 'Đừng nói "hết rồi"—hãy [tổng hợp] các trụ cột thành một [thông điệp] sắc nét và [đóng khung vòng lặp] về câu mở đầu để tạo dư âm [bền lâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · bookend /ˈbʊk.end/',
          ipa: '/ˈsɪn.θə.saɪz · ˈbʊk.end/',
          tip: {
            vi: 'Nhấn âm đầu SIN trong "synthesize" với âm /θ/ rõ ràng; đọc "bookend" liền mạch với âm /ʊ/ ngắn.',
            en: 'Stress SIN in "synthesize" with a crisp /θ/ and keep "bookend" smooth with a short /ʊ/.',
          },
          example: 'bookend · takeaway · synthesize · lasting',
        },
      ],
      audioLines: [
        'How you end the fourth minute shapes how people remember the entire talk.',
        'Signal closure calmly: "To synthesize both realities, growth requires both speed and guardrails."',
        'Then bookend to your opening image—reminding listeners why that first question mattered.',
        'Deliver your final takeaway slowly, stop on a period, and leave a lasting impression.',
      ],
      missionSteps: [
        {
          vi: 'Thực hành nói trọn vẹn 1 lượt bài ngắn 2–4 phút về một chủ đề bất kỳ (chỉ nhìn 3 từ khóa giấy nháp), đảm bảo đủ Mở lộ trình – Thân 2 ý + phản biện – Kết vòng lặp.',
          en: 'Deliver a 2–4 minute unscripted talk from 3 keyword notes only, covering roadmap, two-pillar body + caveat, and a bookend close.',
        },
      ],
      voicePromptEn: 'Synthesize your two pillars into one crisp takeaway and bookend back to your opening image for a lasting close.',
      voicePromptVi: 'Hãy tổng hợp hai trụ cột thành một thông điệp gọn sắc và vòng lặp lại hình ảnh mở đầu để tạo kết thúc bền lâu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây—bật mở bài, chuyển ý & kết vòng lặp tức thì!',
        en: 'Day 6: 8-second Speed Drill on roadmaps, transitions, and bookend closes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week384-impromptu-structure-speed-drill',
      title: {
        vi: 'Speed Drill: Dựng Mở–Thân–Kết ứng biến trong 8 giây',
        en: 'Speed Drill: Impromptu Framing in 8 Seconds',
      },
      subtitle: {
        vi: 'on the spot, distillation, pivot smoothly, concise',
        en: 'Produce instant roadmaps, caveats, and closes under time pressure',
      },
      goal: {
        vi: 'Phản xạ dựng câu mở lộ trình, câu rào đón chiều sâu và câu kết vòng lặp chỉ trong 8 giây cho mỗi tình huống.',
        en: 'Produce a structured roadmap, balanced caveat, and bookend takeaway inside 8 seconds per prompt.',
      },
      intro: {
        vi: 'Khi bị MC hoặc sếp mời phát biểu bất ngờ, 8 giây đầu quyết định 80% sự tự tin của bạn. Ba tình huống hôm nay rèn đúng 3 bước chuyển then chốt: Mở lộ trình – Chêm phản biện – Chốt kết vòng lặp.',
        en: 'When called on unexpectedly, your opening and pivot lines carry 80% of your poise. Today’s three 8-second prompts drill your roadmap opener, body caveat, and bookend close.',
      },
      vocab: [
        {
          en: 'on the spot',
          ipa: '/ɑːn ðə spɑːt/',
          vi: 'ngay tại chỗ, bất ngờ không kịp báo trước',
          example: 'A reliable mental scaffold keeps you calm when questioned on the spot.',
          exampleVi: 'Một khung tư duy tin cậy giữ bạn bình tĩnh khi bị hỏi ngay tại chỗ.',
        },
        {
          en: 'distillation',
          ipa: '/ˌdɪs.təˈleɪ.ʃən/',
          vi: 'sự chưng cất súc tích cô đọng những ý chính nhất',
          example: 'A crisp one-sentence distillation signals to listeners that you are wrapping up.',
          exampleVi: 'Một câu chưng cất gọn sắc báo hiệu cho người nghe biết bạn đang gói gọn phần kết.',
        },
        {
          en: 'pivot smoothly',
          ipa: '/ˈpɪv.ət ˈsmuːð.li/',
          vi: 'chuyển hướng sang ý mới mượt mà không khựng gãy',
          example: 'Echo a single word from your example to pivot smoothly into your second point.',
          exampleVi: 'Lặp lại một từ khóa từ ví dụ để chuyển hướng mượt mà sang luận điểm thứ hai.',
        },
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'ngắn gọn, súc tích, không dư chữ',
          example: 'Concise signposts earn respect in packed executive meetings.',
          exampleVi: 'Những cụm chỉ dẫn súc tích tạo sự tôn trọng trong các cuộc họp điều hành kín lịch.',
        },
      ],
      patterns: [
        {
          en: 'When put [on the spot], open with a [concise] roadmap, [pivot smoothly] across pillars, and close with a crisp [distillation].',
          vi: 'Khi bị gọi [ngay tại chỗ], hãy mở bằng lộ trình [súc tích], [chuyển ý mượt mà] qua các trụ cột và khép lại bằng phần [chưng cất] gọn sắc.',
        },
      ],
      pronunciation: [
        {
          sound: 'distillation /ˌdɪs.təˈleɪ.ʃən/ · concise /kənˈsaɪs/',
          ipa: '/ˌdɪs.təˈleɪ.ʃən · kənˈsaɪs/',
          tip: {
            vi: 'Nhấn âm LAY trong "distillation" và SICE trong "concise" (/kənˈsaɪs/).',
            en: 'Stress LAY in "distillation" and SICE in "concise."',
          },
          example: 'on the spot · distillation · pivot smoothly · concise',
        },
      ],
      audioLines: [
        'Structure buys you clarity even when you are put on the spot with zero warning.',
        'Open concisely with your thesis and two pillars, pivot smoothly between them, and test one caveat.',
        'End with a clean distillation rather than trailing off.',
        'Hit all three 8-second drills with calm, organized momentum.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill ứng biến trong 8 giây/câu trước khi vào buổi tọa đàm Role-Play Ngày 7.',
          en: 'Complete all 3 impromptu framing prompts within 8 seconds each before tomorrow’s live panel role-play.',
        },
      ],
      voicePromptEn: 'Even when called on the spot, concise roadmaps let me pivot smoothly and end with a crisp distillation.',
      voicePromptVi: 'Ngay cả khi bị gọi phát biểu bất ngờ, lộ trình súc tích vẫn giúp tôi chuyển ý mượt và kết bằng đúc kết gọn sắc.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm trực tiếp cùng Điều phối viên Marcus (ứng biến có cấu trúc)!',
        en: 'Day 7: Live Panel Role-Play with Moderator Marcus on structured impromptu speaking!',
      },
      speedDrill: [
        {
          id: 'w384-sd1',
          promptEn: 'You are asked on the spot: "Should companies ban internal emails after 7 p.m.?" Deliver a 1-sentence stance + 2-pillar roadmap.',
          promptVi: 'Bạn bị hỏi bất ngờ: "Công ty có nên cấm email nội bộ sau 7 giờ tối?" Nói 1 câu chốt quan điểm + lộ trình 2 trụ cột.',
          sampleAnswerEn: 'Yes, clear quiet hours protect long-term output—I see that through two lenses: mental recovery and next-day focus.',
          sampleAnswerVi: 'Có, khung giờ yên tĩnh rõ ràng bảo vệ năng suất dài hạn—tôi nhìn điều đó qua hai lăng kính: phục hồi tinh thần và tập trung ngày hôm sau.',
          targetSeconds: 8,
        },
        {
          id: 'w384-sd2',
          promptEn: 'Transition from your first pillar on burnout to a caveat about global cross-timezone teams.',
          promptVi: 'Chuyển tiếp mượt từ trụ cột một về kiệt sức sang một lưu ý ngoại lệ về các nhóm làm việc đa múi giờ.',
          sampleAnswerEn: 'Reducing burnout matters—with one practical caveat: global teams still need clear emergency handoffs across time zones.',
          sampleAnswerVi: 'Giảm kiệt sức rất quan trọng—kèm một lưu ý thực tế: các nhóm toàn cầu vẫn cần quy trình bàn giao khẩn cấp giữa các múi giờ.',
          targetSeconds: 8,
        },
        {
          id: 'w384-sd3',
          promptEn: 'Close the topic by synthesizing both points and bookending back to sustainable energy.',
          promptVi: 'Kết thúc chủ đề bằng cách tổng hợp hai ý và vòng lặp lại năng lượng bền vững.',
          sampleAnswerEn: 'To synthesize: protecting evenings is not about working less—it is how teams show up energized every morning.',
          sampleAnswerVi: 'Tóm lại: bảo vệ buổi tối không phải là làm ít đi—mà là cách cả đội bước vào mỗi sáng với nguồn năng lượng sung sức.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week384-live-panel-impromptu-roleplay',
      title: {
        vi: 'Role-Play: Tọa đàm trực tiếp cùng Điều phối viên Marcus',
        en: 'Role-Play: Live Panel Discussion with Moderator Marcus',
      },
      subtitle: {
        vi: 'moderator, spotlight, unscripted, articulate',
        en: '6-turn structured impromptu dialogue under live panel spotlights',
      },
      goal: {
        vi: 'Hoàn thành đối thoại tọa đàm trực tiếp: mở bằng lộ trình, triển khai có chiều sâu kèm ngoại lệ và kết bài vòng lặp ấn tượng.',
        en: 'Navigate an unscripted panel with Moderator Marcus using crisp roadmaps, caveats, signposts, and a bookend close.',
      },
      intro: {
        vi: 'Ánh đèn tọa đàm đã bật! Điều phối viên Marcus bất ngờ đặt câu hỏi lớn về tương lai đào tạo nội bộ—hãy giữ cấu trúc Mở–Thân–Kết mạch lạc qua 6 lượt đối đáp.',
        en: 'You are on stage at an industry panel! Moderator Marcus throws an unscripted question about the future of workplace learning—keep your structure tight across all 6 turns.',
      },
      vocab: [
        {
          en: 'moderator',
          ipa: '/ˈmɑː.də.reɪ.t̬ɚ/',
          vi: 'người điều phối tọa đàm dẫn dắt câu hỏi và phân bổ thời lượng',
          example: 'Thanking the moderator briefly buys you three quiet seconds to map your pillars.',
          exampleVi: 'Cảm ơn ngắn gọn người điều phối giúp bạn có thêm ba giây yên tĩnh để sắp xếp các trụ cột.',
        },
        {
          en: 'spotlight',
          ipa: '/ˈspɑːt.laɪt/',
          vi: 'tâm điểm chú ý trực tiếp trên sân khấu hoặc cuộc họp',
          example: 'Even under the spotlight, a clear structure calms adrenaline within ten seconds.',
          exampleVi: 'Ngay cả khi đang ở tâm điểm chú ý, cấu trúc rõ ràng giúp hạ nhịp hồi hộp chỉ trong mười giây.',
        },
        {
          en: 'unscripted',
          ipa: '/ˌʌnˈskrɪp.tɪd/',
          vi: 'không có kịch bản viết sẵn, trả lời hoàn toàn theo tư duy trực tiếp',
          example: 'Audiences trust unscripted speakers who still organize their thoughts clearly.',
          exampleVi: 'Khán giả tin tưởng những diễn giả nói không kịch bản nhưng vẫn tổ chức ý tưởng mạch lạc.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'ăn nói lưu loát, rõ ý và mạch lạc có tổ chức',
          example: 'Signposting your turn keeps an unscripted answer effortlessly articulate.',
          exampleVi: 'Đặt biển chỉ dẫn cho lượt nói giúp câu trả lời không kịch bản vẫn lưu loát mạch lạc tự nhiên.',
        },
      ],
      patterns: [
        {
          en: 'Even when a [moderator] puts you under an [unscripted] [spotlight], structured roadmaps keep your answer unmistakably [articulate].',
          vi: 'Ngay cả khi [điều phối viên] đưa bạn vào [tâm điểm] [không kịch bản], lộ trình có cấu trúc vẫn giữ câu trả lời của bạn thật [mạch lạc rõ ý].',
        },
      ],
      pronunciation: [
        {
          sound: 'moderator /ˈmɑː.də.reɪ.t̬ɚ/ · articulate /ɑːrˈtɪk.jə.lət/',
          ipa: '/ˈmɑː.də.reɪ.t̬ɚ · ɑːrˈtɪk.jə.lət/',
          tip: {
            vi: 'Nhấn âm đầu MOD trong "moderator" và âm TIK trong tính từ "articulate" (đuôi /-lət/, khác với động từ /-leɪt/).',
            en: 'Stress MOD in "moderator" and TIK in the adjective "articulate" (ending in /-lət/).',
          },
          example: 'moderator · spotlight · unscripted · articulate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Welcome to the panel! Unscripted question for you first: are traditional degrees losing value in tech hiring?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Great question, Marcus. I see two big realities here—changing skill signals and the growing weight of proof-of-work.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Walk us into that first pillar—what has shifted in the last five years?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Along that trajectory, hiring moved from static diplomas to live portfolios—substantiated by real shipped projects.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Wait—would you say degrees no longer matter at all, even in foundational research?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I would concede one clear caveat for deep R&D; to bookend cleanly, credentials open doors, yet proven execution builds lasting trust.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối đáp tọa đàm cùng Marcus, giữ cấu trúc Mở–Thân–Kết mạch lạc rồi tự chấm điểm Tuần 384.',
          en: 'Complete all 6 panel turns with Moderator Marcus using clean structure and finish your Week 384 rubric.',
        },
      ],
      voicePromptEn: 'Under an unscripted spotlight, a moderator’s toughest question becomes clear when you stay structured and articulate.',
      voicePromptVi: 'Dưới tâm điểm không kịch bản, câu hỏi hóc búa của điều phối viên vẫn trở nên sáng rõ khi bạn giữ cấu trúc mạch lạc.',
      nextDayTeaser: {
        vi: 'Tuần 385: Tự sửa lỗi nhanh khi đang nói mà không mất mạch (Self-Repair)!',
        en: 'Week 385: Graceful Self-Repair & Fluency Under Pressure!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm trực tiếp trên sân khấu cùng Điều phối viên Marcus về tương lai kỹ năng và bằng cấp.',
          en: 'Live industry panel with Moderator Marcus on unscripted structured speaking.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Khách mời tọa đàm (Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us put you under the spotlight with an unscripted prompt: should companies drop formal training workshops in favor of micro-learning?',
            vi: 'Hãy đưa bạn vào tâm điểm với câu hỏi không kịch bản: các công ty có nên bỏ hội thảo đào tạo truyền thống để chuyển sang học siêu ngắn không?',
          },
          {
            speaker: 'learner',
            en: 'Thank you, Marcus. Rather than an all-or-nothing shift, I would frame this around two pillars: daily agility and deep mentorship.',
            vi: 'Cảm ơn Marcus. Thay vì chuyển đổi cực đoan, tôi sẽ đặt vấn đề quanh hai trụ cột: sự linh hoạt hằng ngày và sự kèm cặp chuyên sâu.',
            hint: {
              vi: 'Mở bằng lộ trình 2 trụ cột rõ ràng.',
              en: 'Open with a concise two-pillar roadmap.',
            },
          },
          {
            speaker: 'partner',
            en: 'Nice roadmap. Flesh out that first pillar—why does daily micro-learning matter now?',
            vi: 'Lộ trình gọn đấy. Bạn hãy làm rõ trụ cột đầu tiên—tại sao học siêu ngắn hằng ngày lại quan trọng lúc này?',
          },
          {
            speaker: 'learner',
            en: 'To substantiate that, workflows change monthly; five-minute lessons inside actual tasks beat forgotten three-day seminars—which brings me to mentorship.',
            vi: 'Để minh chứng, quy trình làm việc thay đổi từng tháng; bài học năm phút ngay trong công việc hiệu quả hơn hội thảo ba ngày rồi quên—điều này dẫn tôi sang phần kèm cặp.',
            hint: {
              vi: 'Dùng "substantiate" và cụm chuyển tiếp mượt sang trụ cột hai.',
              en: 'Use "substantiate" and transition smoothly into pillar two.',
            },
          },
          {
            speaker: 'partner',
            en: 'Hold on—are workshops completely obsolete then, or is there a catch?',
            vi: 'Khoan đã—vậy hội thảo tập trung hoàn toàn lỗi thời sao, hay vẫn có điểm ngoại lệ?',
          },
          {
            speaker: 'learner',
            en: 'I gladly concede one caveat: complex leadership habits need live practice; to synthesize and bookend, micro-learning keeps us agile while workshops deepen shared trust.',
            vi: 'Tôi sẵn sàng công nhận một ngoại lệ: các kỹ năng lãnh đạo phức tạp cần thực hành trực tiếp; tổng hợp và khép lại, học siêu ngắn giữ sự linh hoạt còn hội thảo bồi đắp niềm tin chung.',
            hint: {
              vi: 'Dùng "concede", "caveat", "synthesize", "bookend".',
              en: 'Combine "concede," "caveat," "synthesize," and "bookend."',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_385 = buildWeekLessons({
  weekNumber: 385,
  level: 'Level B2→C1',
  weekTitleVi: 'Tự sửa lỗi nhanh khi đang nói mà không mất mạch (Self-Repair)',
  weekTitleEn: 'Graceful Self-Repair & Fluency Under Pressure',
  days: [
    {
      dayNumber: 1,
      slug: 'micro-corrections-without-apology',
      title: {
        vi: 'Tự sửa từ & thì ngữ pháp ngay trên đà nói mà không xin lỗi rườm rà',
        en: 'Micro-Corrections Without Apologizing or Losing Flow',
      },
      subtitle: {
        vi: 'self-repair, slip of the tongue, seamless, composed',
        en: 'Fix minor slips smoothly in one breath like native speakers do',
      },
      goal: {
        vi: 'Biết cách tự sửa nhanh một lỗi từ vựng, con số hoặc thì ngữ pháp trong 1 giây bằng "or rather / I mean" mà không dừng lại xin lỗi hay mất bình tĩnh.',
        en: 'Correct minor lexical, numerical, or tense slips within one second using clean pivots instead of awkward apologies.',
      },
      intro: {
        vi: 'Ngay cả người bản xứ cũng nói nhịu (slip of the tongue) mỗi ngày! Khác biệt nằm ở chỗ người nói B2 hay khựng lại nói "Oh sorry, my English is bad", còn người nói C1 chỉ gật nhẹ sửa ngay trên đà ("or rather, Q4") và đi tiếp mượt mà.',
        en: 'Even fluent native speakers experience slips of the tongue every day. The C1 difference is never stopping to apologize—you drop a clean one-beat repair ("or rather," "sorry, Q4") and keep your momentum intact.',
      },
      vocab: [
        {
          en: 'self-repair',
          ipa: '/ˌself.rɪˈper/',
          vi: 'kỹ năng tự chỉnh sửa lỗi nói ngay trong lúc đang giao tiếp',
          example: 'Quick self-repair keeps listeners focused on your message instead of your mistake.',
          exampleVi: 'Tự sửa lỗi nhanh giữ cho người nghe tập trung vào thông điệp thay vì soi lỗi sai của bạn.',
        },
        {
          en: 'slip of the tongue',
          ipa: '/ˌslɪp əv ðə ˈtʌŋ/',
          vi: 'lỡ miệng nói nhịu sai một từ hoặc một con số ngoài ý muốn',
          example: 'Treat a minor slip of the tongue casually: "fourteen—sorry, forty percent"—and move right on.',
          exampleVi: 'Hãy xử lý nhẹ nhàng khi lỡ miệng: "mười bốn—ý tôi là bốn mươi phần trăm"—rồi đi tiếp ngay.',
        },
        {
          en: 'seamless',
          ipa: '/ˈsiːm.ləs/',
          vi: 'liền mạch, mượt mà như không hề có vết nối gãy',
          example: 'Using "or rather" turns a word correction into a seamless precision upgrade.',
          exampleVi: 'Dùng "or rather" biến việc sửa từ thành một bước nâng cấp độ chính xác liền mạch.',
        },
        {
          en: 'composed',
          ipa: '/kəmˈpoʊzd/',
          vi: 'điềm tĩnh, làm chủ cảm xúc không hoảng hốt khi gặp sự cố',
          example: 'Staying composed after mispronouncing a name protects your credibility.',
          exampleVi: 'Giữ vẻ điềm tĩnh sau khi đọc nhầm một cái tên giúp bảo vệ uy tín của bạn.',
        },
      ],
      patterns: [
        {
          en: 'Treat a [slip of the tongue] with [composed] [self-repair]—"or rather, the Q4 forecast"—so your delivery stays [seamless].',
          vi: 'Hãy xử lý cú [lỡ miệng] bằng động tác [tự sửa] thật [điềm tĩnh]—"hay chính xác hơn là dự báo quý 4"—để mạch nói vẫn [liền mạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'seamless /ˈsiːm.ləs/ · composed /kəmˈpoʊzd/',
          ipa: '/ˈsiːm.ləs · kəmˈpoʊzd/',
          tip: {
            vi: 'Đọc "seamless" nhẹ nhàng /-ləs/, giữ âm cuối /zd/ trong "composed" gọn gàng không thêm âm thừa.',
            en: 'Keep "-less" light in "seamless" and close "composed" firmly on /-zd/.',
          },
          example: 'self-repair · slip of the tongue · seamless · composed',
        },
      ],
      audioLines: [
        'Polished fluency does not mean zero mistakes; it means zero panic when a word slips.',
        'Watch how clean self-repair sounds: "We doubled revenue in June—or rather, net sign-ups in June."',
        'Notice there was no lengthy apology for a simple slip of the tongue.',
        'Staying composed makes every quick adjustment feel seamless and intentional.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi tự đọc một câu cố ý sửa khéo số liệu ("15—or rather, 50 clients") giữ nguyên tốc độ và tông giọng điềm tĩnh.',
          en: 'Shadow the 4 lines, then record a deliberate smooth number repair ("15—or rather, 50 clients") without dropping poise.',
        },
      ],
      voicePromptEn: 'Composed self-repair turns a harmless slip of the tongue into a seamless clarification.',
      voicePromptVi: 'Khả năng tự sửa lỗi điềm tĩnh biến một cú lỡ miệng vô hại thành lời làm rõ liền mạch.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kỹ thuật diễn giải thay thế (Circumlocution) khi bỗng dưng quên mất một từ!',
        en: 'Day 2: Instant paraphrasing & circumlocution when a word vanishes mid-sentence!',
      },
    },
    {
      dayNumber: 2,
      slug: 'lexical-retrieval-and-smooth-circumlocution',
      title: {
        vi: 'Bỗng dưng quên từ giữa câu: Kỹ thuật Diễn giải thay thế tức thì',
        en: 'When You Draw a Blank: Smooth Circumlocution',
      },
      subtitle: {
        vi: 'draw a blank, circumlocution, approximate, retrieve',
        en: 'Describe the function or contrast without freezing silently',
      },
      goal: {
        vi: 'Vượt qua khoảnh khắc "quên bẵng một từ" (draw a blank) bằng cách mô tả công dụng, nguyên nhân hoặc từ gần nghĩa ngay lập tức để giữ nguyên dòng chảy.',
        en: 'Bypass mid-sentence word blocks instantly by describing function, effect, or a close approximate without stalling.',
      },
      intro: {
        vi: 'Ai nói ngoại ngữ cũng từng gặp cảnh từ cần nói nằm ngay đầu lưỡi mà không bật ra được (tip-of-the-tongue). Người nói C1 không đứng im 5 giây lục trí nhớ—họ dùng diễn giải linh hoạt (circumlocution) bằng công dụng hoặc hình ảnh gần nhất rồi đi tiếp!',
        en: 'Every multilingual speaker occasionally draws a blank on an exact noun. Instead of freezing in silence while trying to retrieve one word, C1 speakers bridge seamlessly through function, analogy, or a clean approximate.',
      },
      vocab: [
        {
          en: 'draw a blank',
          ipa: '/drɔː ə blæŋk/',
          vi: 'bỗng dưng đầu óc trống rỗng, quên mất từ định nói',
          example: 'When you draw a blank on a technical term, describe what it prevents or produces.',
          exampleVi: 'Khi bỗng quên mất một thuật ngữ chuyên môn, hãy mô tả thứ nó ngăn chặn hoặc tạo ra.',
        },
        {
          en: 'circumlocution',
          ipa: '/ˌsɝː.kəm.loʊˈkjuː.ʃən/',
          vi: 'cách nói vòng mô tả bản chất khi chưa nhớ ra từ đơn tương ứng',
          example: 'Brief circumlocution—like "that legal buffer clause"—keeps conversation alive.',
          exampleVi: 'Cách diễn giải vòng ngắn gọn—như "điều khoản đệm pháp lý đó"—giữ cuộc trò chuyện luôn trôi chảy.',
        },
        {
          en: 'approximate',
          ipa: '/əˈprɑːk.sə.mət/',
          vi: 'từ hoặc cách diễn đạt gần đúng, tiệm cận nghĩa gốc',
          example: 'Drop in an approximate phrase like "essentially a safety net" and keep your rhythm.',
          exampleVi: 'Hãy đặt vào một cụm gần nghĩa như "về cơ bản là tấm lưới an toàn" và giữ nguyên nhịp nói.',
        },
        {
          en: 'retrieve',
          ipa: '/rɪˈtriːv/',
          vi: 'truy xuất, nhớ lại được từ vựng từ trí nhớ dài hạn',
          example: 'Often you retrieve the exact word two sentences later—and can weave it back naturally.',
          exampleVi: 'Thường bạn sẽ nhớ lại chính xác từ đó hai câu sau—và có thể lồng lại một cách tự nhiên.',
        },
      ],
      patterns: [
        {
          en: 'If you [draw a blank] and cannot [retrieve] the exact noun, use quick [circumlocution] or an [approximate] analogy to protect your cadence.',
          vi: 'Nếu bạn [quên bẵng] và chưa [nhớ lại] được đúng danh từ, hãy dùng [diễn giải vòng] nhanh hoặc phép so sánh [gần nghĩa] để giữ nguyên nhịp nói.',
        },
      ],
      pronunciation: [
        {
          sound: 'circumlocution /ˌsɝː.kəm.loʊˈkjuː.ʃən/ · retrieve /rɪˈtriːv/',
          ipa: '/ˌsɝː.kəm.loʊˈkjuː.ʃən · rɪˈtriːv/',
          tip: {
            vi: 'Nhấn âm KYOO trong "circumlocution" và TREEV trong "retrieve" (/rɪˈtriːv/).',
            en: 'Stress KYOO in "circumlocution" and TREEV in "retrieve."',
          },
          example: 'draw a blank · circumlocution · approximate · retrieve',
        },
      ],
      audioLines: [
        'Drawing a blank mid-sentence happens even in your native language under bright lights.',
        'Instead of freezing while trying to retrieve "bottleneck," simply say "the narrow step holding everything else up."',
        'Listeners understand crisp circumlocution immediately and often appreciate the vivid picture.',
        'An approximate phrase delivered smoothly beats ten seconds of strained silence.',
      ],
      missionSteps: [
        {
          vi: 'Thử diễn đạt ba từ sau mà không dùng tên gốc của chúng (mỗi từ 1 câu tự nhiên): "procrastination", "inflation", "algorithm".',
          en: 'Practice describing "procrastination," "inflation," and "algorithm" in one smooth sentence each without naming the word.',
        },
      ],
      voicePromptEn: 'Even when I draw a blank and fail to retrieve an exact term, an approximate circumlocution keeps my fluency intact.',
      voicePromptVi: 'Ngay cả khi bỗng quên và chưa nhớ ra đúng thuật ngữ, cách diễn giải gần nghĩa vẫn giữ trọn sự trôi chảy của tôi.',
      nextDayTeaser: {
        vi: 'Ngày 3: Gỡ rối khi câu lỡ đi vào ngõ cụt ngữ pháp ("Let me recast that cleanly")!',
        en: 'Day 3: Escaping tangled syntax mid-sentence without getting flustered!',
      },
    },
    {
      dayNumber: 3,
      slug: 'restarting-tangled-clauses-smoothly',
      title: {
        vi: 'Gỡ rối khi câu lỡ đi vào ngõ cụt ngữ pháp',
        en: 'Untangling Complex Clauses Mid-Sentence',
      },
      subtitle: {
        vi: 'tangled, recast, coherence, flustered',
        en: 'Bail out of clumsy syntax cleanly with "Let me put that more simply"',
      },
      goal: {
        vi: 'Nhận biết sớm khi một câu dài bắt đầu rối cấu trúc (tangled syntax) và chủ động đặt lại mệnh đề mới gọn gàng (recast) mà không bị cuống.',
        en: 'Detect overly tangled clauses early and recast your sentence cleanly without sounding flustered.',
      },
      intro: {
        vi: 'Khi nói ứng biến ở trình độ C1, đôi khi bạn lỡ mở một mệnh đề quan hệ lồng ghép quá sâu ("What the committee that we met before they...") và nhận ra mình sắp kẹt ngữ pháp. Thay vì cố đấm ăn xôi, hãy dùng phanh an toàn: "Let me recast that cleanly—the committee recommends..."',
        en: 'In spontaneous C1 speech, it is easy to launch into a doubly nested clause and realize halfway through that the grammar has nowhere clean to land. Skilled speakers bail out early and recast cleanly in simple subject–verb order.',
      },
      vocab: [
        {
          en: 'tangled',
          ipa: '/ˈtæŋ.ɡəld/',
          vi: 'rối rắm, chồng chéo khiến câu nói khó theo dõi',
          example: 'Never fight your way through a tangled passive clause—reset in active voice.',
          exampleVi: 'Đừng bao giờ cố gồng đi hết một mệnh đề bị động rối rắm—hãy đặt lại ở thể chủ động.',
        },
        {
          en: 'recast',
          ipa: '/ˌriːˈkæst/',
          vi: 'đúc lại, diễn đạt lại cả câu theo cấu trúc sáng sủa hơn',
          example: 'Saying "Actually, let me recast that" gives you instant permission to start fresh.',
          exampleVi: 'Nói "Thực ra, để tôi diễn đạt lại gọn hơn" cho phép bạn khởi động lại câu nói thật tự nhiên.',
        },
        {
          en: 'coherence',
          ipa: '/koʊˈhɪr.əns/',
          vi: 'tính mạch lạc, rõ ràng về mặt logic và cấu trúc',
          example: 'Audience trust rises when you prioritize coherence over showing off complex grammar.',
          exampleVi: 'Niềm tin khán giả tăng lên khi bạn ưu tiên tính mạch lạc thay vì cố phô diễn ngữ pháp rắc rối.',
        },
        {
          en: 'flustered',
          ipa: '/ˈflʌs.tɚd/',
          vi: 'lúng túng, mất bình tĩnh khiến tốc độ nói rối theo',
          example: 'Getting flustered makes small syntax detours spiral; a slow breath restores control.',
          exampleVi: 'Sự lúng túng khiến những đoạn câu hơi chệch trở nên rối tung; một hơi thở chậm lấy lại quyền kiểm soát ngay.',
        },
      ],
      patterns: [
        {
          en: 'The moment syntax feels [tangled], refuse to get [flustered]—pause half a beat and [recast] the idea for total [coherence].',
          vi: 'Ngay khoảnh khắc cấu trúc câu thấy [rối rắm], đừng [lúng túng]—hãy dừng nửa nhịp và [diễn đạt lại] để đạt sự [mạch lạc] tuyệt đối.',
        },
      ],
      pronunciation: [
        {
          sound: 'coherence /koʊˈhɪr.əns/ · flustered /ˈflʌs.tɚd/',
          ipa: '/koʊˈhɪr.əns · ˈflʌs.tɚd/',
          tip: {
            vi: 'Nhấn âm HEER trong "coherence" (/koʊˈhɪr.əns/) và âm FLUS trong "flustered".',
            en: 'Stress HEER in "coherence" and FLUS in "flustered."',
          },
          example: 'tangled · recast · coherence · flustered',
        },
      ],
      audioLines: [
        'Nested clauses work beautifully on paper, yet in fast speech they can quickly get tangled.',
        'If you feel stuck mid-clause, pause briefly instead of piling on extra "which" and "that" bridges.',
        'Say calmly, "Let me recast that more directly—our team cut onboarding time in half."',
        'Choosing coherence over stubborn complexity proves you are never flustered under pressure.',
      ],
      missionSteps: [
        {
          vi: 'Luyện đọc câu dài bị rối giữa chừng rồi cắt gọn bằng "Let me put that more cleanly..." sang câu chủ động ngắn, chắc.',
          en: 'Practice starting an overly nested clause, pausing calmly, and recasting it into one crisp active sentence.',
        },
      ],
      voicePromptEn: 'Rather than getting flustered by a tangled clause, I simply pause and recast the point for clarity and coherence.',
      voicePromptVi: 'Thay vì lúng túng vì một mệnh đề rối rắm, tôi chỉ cần dừng nhẹ và diễn đạt lại cho thật sáng rõ, mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 4: Câu kéo thời gian suy nghĩ chuẩn C1 thay tiếng "uhm/err" + Listening Quiz!',
        en: 'Day 4: Executive stalling phrases that replace "uhm" and "like"—plus Listening Quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'buying-thinking-time-gracefully',
      title: {
        vi: 'Câu kéo thời gian suy nghĩ chuẩn C1 (Thay thế "uhm / err")',
        en: 'Buying Thinking Time Gracefully Under Questioning',
      },
      subtitle: {
        vi: 'stall, unpack, frame, unflappable',
        en: 'Replace filler sounds with smart analytical bridging phrases',
      },
      goal: {
        vi: 'Thay thế thói quen ậm ừ ("uhm, err, you know") bằng các cụm kéo thời gian giàu chất phân tích ("Let’s unpack both angles of that...") và hoàn thành Listening Quiz.',
        en: 'Swap empty fillers for executive bridging phrases that buy 4–6 seconds of thinking time, plus pass a 3-item Listening Quiz.',
      },
      intro: {
        vi: 'Khi bị hỏi một câu bất ngờ cần 5 giây suy nghĩ, nếu bạn nói "Uhm... well... basically..." thì người nghe cảm thấy bạn đang lúng túng. Nếu bạn nói "That touches on two distinct trade-offs—let’s unpack the short-term one first", bạn vừa mua được 5 giây suy nghĩ vừa tạo ấn tượng cực kỳ bản lĩnh (unflappable)!',
        en: 'When a tough question requires five seconds of thought, empty fillers ("uhm, like, basically") leak nervousness. Analytical bridges—such as "That opens two distinct angles; let me address the immediate one first"—buy genuine thinking time while sounding completely unflappable.',
      },
      vocab: [
        {
          en: 'stall',
          ipa: '/stɔːl/',
          vi: 'trì hoãn, câu thêm vài giây để kịp sắp xếp câu trả lời (cần làm thật khéo)',
          example: 'Never stall with repetitive "uhm" sounds; stall productively by reframing the question.',
          exampleVi: 'Đừng bao giờ câu giờ bằng những tiếng "ờm" lặp lại; hãy mua thời gian thông minh bằng cách đóng khung lại câu hỏi.',
        },
        {
          en: 'unpack',
          ipa: '/ʌnˈpæk/',
          vi: 'mổ xẻ, bóc tách từng lớp vấn đề để phân tích rõ ràng',
          example: '"Let me unpack the cost side before addressing timelines" gives your brain room to organize.',
          exampleVi: 'Câu "Để tôi bóc tách khía cạnh chi phí trước khi nói về tiến độ" cho bộ não bạn không gian sắp xếp ý.',
        },
        {
          en: 'frame',
          ipa: '/freɪm/',
          vi: 'đóng khung vấn đề theo một góc nhìn chiến lược có lợi cho phần trả lời',
          example: 'Repeating the key constraint lets you frame your reply thoughtfully.',
          exampleVi: 'Nhắc lại ràng buộc chính giúp bạn đóng khung câu trả lời thật thấu đáo.',
        },
        {
          en: 'unflappable',
          ipa: '/ʌnˈflæp.ə.bəl/',
          vi: 'vững vàng điềm tĩnh trước mọi câu hỏi hóc búa hay áp lực đột ngột',
          example: 'Measured bridging phrases project an unflappable presence in boardroom Q&A.',
          exampleVi: 'Các cụm chuyển nối điềm tĩnh tạo phong thái vững vàng không nao núng trong phần hỏi đáp phòng họp.',
        },
      ],
      patterns: [
        {
          en: 'Instead of sounding like you [stall] with fillers, [frame] the constraint aloud and [unpack] one layer first to stay [unflappable].',
          vi: 'Thay vì tỏ ra [câu giờ] bằng từ đệm vô nghĩa, hãy [đóng khung] điểm mấu chốt thành lời và [bóc tách] từng lớp để giữ phong thái [vững vàng điềm tĩnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'unflappable /ʌnˈflæp.ə.bəl/ · unpack /ʌnˈpæk/',
          ipa: '/ʌnˈflæp.ə.bəl · ʌnˈpæk/',
          tip: {
            vi: 'Nhấn âm FLAP trong "unflappable" và âm PACK trong "unpack".',
            en: 'Stress FLAP in "unflappable" and PACK in "unpack."',
          },
          example: 'stall · unpack · frame · unflappable',
        },
      ],
      audioLines: [
        'Silence of one second feels awkward only if you look panicked; paired with a steady nod, it looks thoughtful.',
        'Next, use a productive bridge: "That raises two linked questions—let me unpack the operational side first."',
        'Notice how framing the question aloud buys five full seconds to organize your real evidence.',
        'Executive listeners perceive thoughtful bridging as calm, unflappable judgment.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành Listening Quiz 3 câu về kỹ thuật tự sửa lỗi và mua thời gian, sau đó thu âm 2 câu chuyển cầu nối không dùng "uhm".',
          en: 'Complete the 3-item Listening Quiz, then record two clean thinking-time bridges without a single "uhm."',
        },
      ],
      voicePromptEn: 'Framing a tough question before I unpack its layers buys valuable thinking time and keeps me unflappable.',
      voicePromptVi: 'Việc đóng khung câu hỏi khó trước khi bóc tách từng lớp giúp tôi mua thời gian suy nghĩ quý giá và luôn điềm tĩnh vững vàng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Giữ vững mạch nói khi bị ngắt lời hoặc hỏi vặn bất ngờ!',
        en: 'Day 5: Keeping your poise when interrupted or challenged mid-flow!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe 3 tình huống phản xạ dưới áp lực và chọn chiến lược xử lý chuẩn C1 nhất.',
          en: 'Listen to 3 high-pressure speaking scenarios and choose the cleanest C1 repair strategy.',
        },
        items: [
          {
            id: 'w385-d4-q1',
            audioText: 'Wait—we lost twelve thousand users in March—or rather, twelve hundred trial sign-ups expired before renewal.',
            question: {
              vi: 'Người nói đã xử lý sai sót số liệu như thế nào?',
              en: 'How did the speaker handle the numerical slip?',
            },
            options: [
              'By stopping for five seconds to apologize repeatedly',
              'By dropping a quick "or rather" self-repair and continuing smoothly',
              'By leaving the wrong number uncorrected until Q&A',
              'By restarting the entire presentation from slide one',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói dùng ngay cụm "or rather" để sửa con số và làm rõ bản chất trong chưa đầy hai giây mà không mất nhịp.',
              en: 'They used a brisk "or rather" pivot to repair both the number and scope seamlessly.',
            },
          },
          {
            id: 'w385-d4-q2',
            audioText: 'When a speaker hits a dead-end relative clause, stubbornly forcing extra verbs onto it creates confusion faster than simply saying "Let me put that cleanly."',
            question: {
              vi: 'Lời khuyên chính khi gặp câu ngữ pháp bị rối giữa chừng là gì?',
              en: 'What is the main advice when hitting a tangled clause mid-sentence?',
            },
            options: [
              'Speak faster until the awkward clause finishes',
              'Translate the phrase literally back into your native language',
              'Reset calmly with a clean recast phrase like "Let me put that cleanly"',
              'Switch immediately to reading bullet points off the slide',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Việc cắt mạch nhẹ nhàng và diễn đạt lại gọn gàng luôn tạo sự sáng rõ hơn là cố gồng đi hết câu rối.',
              en: 'Pausing and recasting cleanly beats forcing broken syntax forward.',
            },
          },
          {
            id: 'w385-d4-q3',
            audioText: 'That is a fair challenge—let me unpack the immediate cost first, and then address long-term risk.',
            question: {
              vi: 'Cụm nói này mang lại lợi ích gì cho người trả lời?',
              en: 'What practical benefit does this phrasing give the speaker?',
            },
            options: [
              'It avoids answering the question altogether',
              'It buys organized thinking time while sounding poised and analytical',
              'It signals that the meeting has run out of time',
              'It corrects a mispronounced technical word',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Câu chuyển chia lớp vấn đề ("unpack the immediate cost first") giúp người nói mua vài giây suy nghĩ với phong thái điềm tĩnh.',
              en: 'Splitting the issue aloud buys structured thinking time with poised authority.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'fluency-under-interruptions-and-rapid-followups',
      title: {
        vi: 'Giữ vững mạch nói khi bị ngắt lời hoặc hỏi vặn bất ngờ',
        en: 'Regaining Flow After Interruptions & Sharp Follow-Ups',
      },
      subtitle: {
        vi: 'interrupt, regain, resilient, poise',
        en: 'Acknowledge interjections cleanly and bridge straight back to your point',
      },
      goal: {
        vi: 'Giữ phong thái điềm tĩnh (poise) khi bị đối tác ngắt lời giữa chừng: phản hồi ngắn gọn phần họ thắc mắc rồi nối lại ngay luận điểm đang nói dở.',
        en: 'Handle sudden interruptions gracefully—address the interjection briefly and regain your original narrative thread.',
      },
      intro: {
        vi: 'Trong các cuộc họp điều hành thực tế, bạn hiếm khi được nói liền một mạch không ai cắt ngang. Người nói C1 biết cách "hấp thụ" cú ngắt lời nhẹ nhàng, chốt một câu xác nhận ngắn, rồi quay lại mạch chính ("Coming back to that timeline...") mà không hề bực dọc hay mất dấu.',
        en: 'Real-world meetings rarely stay quiet for four unbroken minutes. Resilient C1 speakers absorb an interruption smoothly, answer or park the point in one sentence, and step straight back into their thread.',
      },
      vocab: [
        {
          en: 'interrupt',
          ipa: '/ˌɪn.t̬əˈrʌpt/',
          vi: 'ngắt lời, chen ngang khi người khác đang trình bày chưa xong ý',
          example: 'When colleagues interrupt mid-clause, absorb the question before resuming your main point.',
          exampleVi: 'Khi đồng nghiệp ngắt lời giữa câu, hãy tiếp nhận nhanh câu hỏi trước khi nối lại ý chính của bạn.',
        },
        {
          en: 'regain',
          ipa: '/rɪˈɡeɪn/',
          vi: 'lấy lại được nhịp điệu, quyền dẫn dắt hoặc mạch lập luận đang dở',
          example: 'A clean return marker like "Looping back to the budget..." helps you regain the floor.',
          exampleVi: 'Một tín hiệu quay lại gọn gàng như "Quay trở lại phần ngân sách..." giúp bạn lấy lại nhịp dẫn.',
        },
        {
          en: 'resilient',
          ipa: '/rɪˈzɪl.jənt/',
          vi: 'kiên cường, linh hoạt phục hồi nhanh sau khi bị gián đoạn',
          example: 'Resilient fluency means your tone stays steady even when three people chime in at once.',
          exampleVi: 'Sự trôi chảy bền bỉ nghĩa là tông giọng bạn vẫn vững vàng ngay cả khi ba người cùng góp ý một lúc.',
        },
        {
          en: 'poise',
          ipa: '/pɔɪz/',
          vi: 'sự chững chạc, điềm đạm và cân bằng dưới áp lực',
          example: 'Answering an abrupt follow-up in one sentence shows unmistakable executive poise.',
          exampleVi: 'Trả lời một câu hỏi vặn đột ngột chỉ trong một câu thể hiện phong thái điềm đạm cấp điều hành rõ rệt.',
        },
      ],
      patterns: [
        {
          en: 'Even if stakeholders [interrupt] mid-pitch, answer with [poise] and use a crisp callback to [regain] your [resilient] flow.',
          vi: 'Ngay cả khi các bên [ngắt lời] giữa bài trình bày, hãy đáp lại đầy [điềm đạm] và dùng câu dẫn quay lại để [lấy lại] mạch nói [vững vàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilient /rɪˈzɪl.jənt/ · poise /pɔɪz/',
          ipa: '/rɪˈzɪl.jənt · pɔɪz/',
          tip: {
            vi: 'Nhấn âm ZIL trong "resilient" (/rɪˈzɪl.jənt/); đọc "poise" tròn nguyên âm đôi /ɔɪ/ và kết thúc bằng âm /z/ nhẹ.',
            en: 'Stress ZIL in "resilient" and round the /ɔɪ/ diphthong cleanly in "poise."',
          },
          example: 'interrupt · regain · resilient · poise',
        },
      ],
      audioLines: [
        'Interruptions are normal in brisk team debates—never treat them as personal setbacks.',
        'If someone cuts in with a sharp objection, stay calm: "Great question—short answer is yes, in Q3."',
        'Then bridge straight back: "Looping back to my second pillar..." so you regain control immediately.',
        'Resilient fluency and quiet poise shine brightest when conversations get unpredictable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi thu âm kịch bản tự xử lý: đang nói dở ý về chi phí, giả định bị hỏi "Có tính thuế chưa?", trả lời 1 câu rồi nối lại mạch.',
          en: 'Record a simulated recovery: start a budget point, respond briefly to an imaginary interruption ("Does that include tax?"), and regain your original thread.',
        },
      ],
      voicePromptEn: 'When peers interrupt my pitch, I respond with poise and smoothly regain my resilient flow.',
      voicePromptVi: 'Khi đồng nghiệp ngắt lời giữa bài trình bày, tôi phản hồi điềm tĩnh và mượt mà lấy lại mạch nói vững vàng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây—tự sửa lỗi, diễn giải từ quên & giữ bình tĩnh dưới áp lực!',
        en: 'Day 6: 8-second Speed Drill on rapid self-repair and circumlocution!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week385-self-repair-speed-drill',
      title: {
        vi: 'Speed Drill: Tự sửa lỗi & Cứu mạch nói trong 8 giây',
        en: 'Speed Drill: Graceful Self-Repair Under Pressure',
      },
      subtitle: {
        vi: 'salvage, paraphrase, untangle, steady',
        en: 'Fix slips, replace missing words, and bridge interruptions inside 8 seconds',
      },
      goal: {
        vi: 'Xử lý tức thì 3 tình huống sự cố lời nói (lỡ miệng sai số, quên từ khóa, câu rối giữa chừng) trong 8 giây mà vẫn giữ trọn uy tín.',
        en: 'Execute crisp 8-second repairs for numerical slips, missing vocabulary, and tangled syntax without losing poise.',
      },
      intro: {
        vi: 'Ba tình huống Speed Drill hôm nay đưa thẳng bạn vào "ghế nóng": lỡ nói sai thông tin, bỗng quên từ hoặc lỡ mở câu rối—hãy cứu mạch (salvage) thật điềm tĩnh trong 8 giây!',
        en: 'Today’s three Speed Drills drop you straight into live hiccups—a wrong number, a missing word, and a tangled start. Salvage each line cleanly inside 8 seconds.',
      },
      vocab: [
        {
          en: 'salvage',
          ipa: '/ˈsæl.vɪdʒ/',
          vi: 'cứu vãn, khôi phục lại độ rõ ràng và uy tín sau một trục trặc nhỏ',
          example: 'You can salvage an awkward sentence in two seconds by recasting directly.',
          exampleVi: 'Bạn có thể cứu vãn một câu nói lúng túng chỉ trong hai giây bằng cách diễn đạt lại trực diện.',
        },
        {
          en: 'paraphrase',
          ipa: '/ˈper.ə.freɪz/',
          vi: 'diễn đạt lại cùng ý bằng cấu trúc hoặc từ vựng đơn giản, dễ hiểu hơn',
          example: 'When a technical phrase stalls you, paraphrase it in everyday verbs.',
          exampleVi: 'Khi một cụm từ kỹ thuật làm bạn khựng lại, hãy diễn đạt lại bằng các động từ quen thuộc hằng ngày.',
        },
        {
          en: 'untangle',
          ipa: '/ʌnˈtæŋ.ɡəl/',
          vi: 'gỡ rối các vế câu hoặc ý tưởng đang chồng chéo',
          example: 'Pause once to untangle two mixed comparisons into separate short sentences.',
          exampleVi: 'Hãy dừng một nhịp để gỡ rối hai phép so sánh đang lẫn vào nhau thành các câu ngắn tách bạch.',
        },
        {
          en: 'steady',
          ipa: '/ˈsted.i/',
          vi: 'vững vàng, đều đặn không dao động về tốc độ hay cao độ',
          example: 'Keep your vocal tone steady when repairing an error so nobody feels awkward.',
          exampleVi: 'Giữ tông giọng vững vàng khi tự sửa lỗi để không ai trong phòng cảm thấy ngượng ngùng.',
        },
      ],
      patterns: [
        {
          en: 'Keep your tone [steady], [paraphrase] missing words quickly, and [untangle] clumsy syntax to [salvage] total clarity.',
          vi: 'Hãy giữ tông giọng [vững vàng], [diễn giải lại] nhanh các từ bị quên và [gỡ rối] cấu trúc lỡ khựng để [cứu vãn] trọn vẹn sự sáng rõ.',
        },
      ],
      pronunciation: [
        {
          sound: 'salvage /ˈsæl.vɪdʒ/ · paraphrase /ˈper.ə.freɪz/',
          ipa: '/ˈsæl.vɪdʒ · ˈper.ə.freɪz/',
          tip: {
            vi: 'Nhấn âm SAL trong "salvage" (đuôi /-vɪdʒ/ nhẹ) và âm PER trong "paraphrase".',
            en: 'Stress SAL in "salvage" (light /-vɪdʒ/) and PER in "paraphrase."',
          },
          example: 'salvage · paraphrase · untangle · steady',
        },
      ],
      audioLines: [
        'Mistakes only derail a talk when you let embarrassment hijack your speed.',
        'Keep your pitch steady, paraphrase around missing terms, and untangle long starts fast.',
        'Every smooth repair proves you can salvage clarity in real time.',
        'Step into all three 8-second drills with calm, executive composure.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống Speed Drill trong 8 giây/câu mà không nói "sorry" rườm rà hay kéo dài tiếng "uhm".',
          en: 'Complete all 3 Speed Drill repair prompts within 8 seconds each without apologizing or using "uhm."',
        },
      ],
      voicePromptEn: 'Keeping my tone steady lets me paraphrase around blanks, untangle clauses, and salvage clarity in seconds.',
      voicePromptVi: 'Giữ tông giọng vững vàng giúp tôi diễn giải quanh chỗ quên từ, gỡ rối mệnh đề và cứu vãn sự sáng rõ chỉ trong vài giây.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Họp báo áp lực cao cùng Phóng viên Claire!',
        en: 'Day 7: High-pressure Press Briefing Role-Play with Journalist Claire!',
      },
      speedDrill: [
        {
          id: 'w385-sd1',
          promptEn: 'You accidentally say "We need to cut safety checks" instead of "speed up safety checks." Repair it seamlessly right away.',
          promptVi: 'Bạn lỡ nói "Ta cần cắt bỏ kiểm tra an toàn" thay vì "tăng tốc kiểm tra an toàn". Tự sửa liền mạch ngay lập tức.',
          sampleAnswerEn: 'We need to cut safety checks—or rather, streamline them without ever lowering our safety bar.',
          sampleAnswerVi: 'Ta cần cắt bỏ kiểm tra an toàn—hay chính xác hơn là tinh gọn quy trình mà tuyệt đối không hạ chuẩn an toàn.',
          targetSeconds: 8,
        },
        {
          id: 'w385-sd2',
          promptEn: 'You draw a blank on the noun "transparency" mid-sentence. Complete the idea smoothly via circumlocution.',
          promptVi: 'Bạn bỗng quên từ "transparency" giữa câu. Hoàn tất ý trôi chảy bằng cách diễn giải vòng.',
          sampleAnswerEn: 'Team trust depends on keeping decisions open so everyone sees how priorities get chosen.',
          sampleAnswerVi: 'Niềm tin trong nhóm phụ thuộc vào việc giữ cho các quyết định công khai để mọi người thấy rõ cách chọn ưu tiên.',
          targetSeconds: 8,
        },
        {
          id: 'w385-sd3',
          promptEn: 'Your sentence starts tangled: "Because what the clients who signed before May wanted..." Bail out and recast cleanly.',
          promptVi: 'Câu của bạn mở đầu bị rối: "Because what the clients who signed before May wanted..." Hãy cắt gọn và đặt lại câu mới sáng rõ.',
          sampleAnswerEn: 'Because what early clients—let me put that more simply: May subscribers mainly wanted faster billing.',
          sampleAnswerVi: 'Bởi vì điều khách hàng sớm—để tôi nói gọn hơn: các khách hàng tháng Năm chủ yếu muốn thanh toán nhanh hơn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week385-press-briefing-repair-roleplay',
      title: {
        vi: 'Role-Play: Họp báo hỏi đáp áp lực cao cùng Phóng viên Claire',
        en: 'Role-Play: High-Pressure Press Q&A with Journalist Claire',
      },
      subtitle: {
        vi: 'clarify, misstate, on record, composure',
        en: '6-turn press briefing testing self-repair, bridging & poise',
      },
      goal: {
        vi: 'Ứng biến qua buổi họp báo trực tiếp: tự sửa tức thì khi lỡ nói nhầm số liệu, mua thời gian suy nghĩ khéo trước câu hỏi xoáy và giữ vững mạch trả lời khi bị cắt ngang.',
        en: 'Handle a live press Q&A with Journalist Claire—correcting misstatements gracefully, bridging tough follow-ups, and keeping composure.',
      },
      intro: {
        vi: 'Đèn máy quay đang sáng! Phóng viên Claire đặt hàng loạt câu hỏi dồn dập về sự cố gián đoạn dịch vụ vừa qua—hãy giữ bản lĩnh tự sửa chuẩn xác trên sóng (on record) mà không mất phong thái chuyên nghiệp.',
        en: 'Cameras are rolling! Journalist Claire fires rapid follow-ups about a recent service outage—keep your answers accurate on the record using every Week 385 repair tool.',
      },
      vocab: [
        {
          en: 'clarify',
          ipa: '/ˈkler.ə.faɪ/',
          vi: 'làm rõ ngay lập tức để tránh trích dẫn sai hoặc hiểu nhầm',
          example: 'Always clarify a misstated figure before moving to your next sentence.',
          exampleVi: 'Luôn làm rõ ngay một con số vừa lỡ nói nhầm trước khi chuyển sang câu kế tiếp.',
        },
        {
          en: 'misstate',
          ipa: '/ˌmɪsˈsteɪt/',
          vi: 'lỡ phát biểu nhầm về chi tiết, thời gian hoặc số liệu',
          example: 'If you misstate a timeline on air, correct it calmly in the very next breath.',
          exampleVi: 'Nếu lỡ phát biểu nhầm mốc thời gian trên sóng, hãy đính chính điềm tĩnh ngay ở nhịp thở kế tiếp.',
        },
        {
          en: 'on record',
          ipa: '/ɑːn ˈrek.ɚd/',
          vi: 'phát ngôn chính thức được ghi lại và trích dẫn công khai',
          example: 'Precision matters most when every phrasing is on record.',
          exampleVi: 'Độ chính xác quan trọng nhất khi mọi cách diễn đạt của bạn đều được ghi nhận công khai.',
        },
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'sự bình tĩnh tự chủ tuyệt đối trong tình huống căng thẳng',
          example: 'Recovering without defensiveness signals real leadership composure.',
          exampleVi: 'Khắc phục lỗi nói mà không phòng thủ thể hiện sự bình tĩnh tự chủ thực thụ của người dẫn dắt.',
        },
      ],
      patterns: [
        {
          en: 'When speaking [on record], if you [misstate] a detail, [clarify] it immediately with calm [composure] before regaining your main point.',
          vi: 'Khi phát ngôn [chính thức], nếu lỡ [nói nhầm] một chi tiết, hãy [làm rõ] ngay với sự [bình tĩnh tự chủ] trước khi nối lại ý chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'composure /kəmˈpoʊ.ʒɚ/ · clarify /ˈkler.ə.faɪ/',
          ipa: '/kəmˈpoʊ.ʒɚ · ˈkler.ə.faɪ/',
          tip: {
            vi: 'Đọc âm /ʒ/ mềm ở PO-zher trong "composure"; nhấn âm đầu KLER trong "clarify".',
            en: 'Keep the /ʒ/ voiced in "composure" and stress KLER in "clarify."',
          },
          example: 'clarify · misstate · on record · composure',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Did last Tuesday’s outage affect every enterprise customer for a full twelve hours?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes, it hit twelve—or rather, let me clarify on record: twelve percent of enterprise accounts saw a forty-minute slowdown.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Fair enough—what caused that bottleneck? Was it an unreviewed firmware push?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Good question—let me unpack both the trigger and our fix. It came from a routine database rule—that is, the automated traffic router.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire',
          text: 'Wait—you mean human error didn’t play any part in deploying that router rule?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Human sign-off was missing—and looping back to our fix, we have now mandated two-person checks with complete composure and zero downtime since.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt họp báo cùng Phóng viên Claire, xử lý trơn tru cả tự sửa số liệu, diễn giải từ và giữ mạch khi bị hỏi vặn rồi tự chấm điểm Tuần 385.',
          en: 'Complete all 6 press briefing turns with Claire—repairing slips, circumlocuting cleanly, and bridging interruptions—then complete your rubric.',
        },
      ],
      voicePromptEn: 'Even when I misstate a detail on record, clarifying cleanly with composure protects credibility.',
      voicePromptVi: 'Ngay cả khi lỡ nói nhầm một chi tiết trong phát ngôn chính thức, việc làm rõ gọn gàng với sự bình tĩnh giúp bảo vệ uy tín.',
      nextDayTeaser: {
        vi: 'Tuần 386: Checkpoint 35 · Tổng ôn & Sát hạch Nghe–Nói C1 Tuần 377–385!',
        en: 'Week 386: Checkpoint 35 · Full C1 Listening & Speaking Mastery Review (Weeks 377–385)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp báo trực tiếp với Phóng viên Claire: trả lời sắc bén và tự sửa lỗi mượt mà trên sóng.',
          en: 'Live press Q&A with Journalist Claire: handle misstatements, missing words, and interruptions calmly.',
        },
        partnerName: 'Claire',
        learnerRole: 'Người phát ngôn (Company Spokesperson)',
        lines: [
          {
            speaker: 'partner',
            en: 'We are live on record: reports say your Tuesday update locked out thirty thousand subscribers overnight. Is that accurate?',
            vi: 'Ta đang phát biểu chính thức: có tin bản cập nhật thứ Ba đã khóa quyền truy cập của ba mươi nghìn thuê bao qua đêm. Tin đó đúng không?',
          },
          {
            speaker: 'learner',
            en: 'Thirty thousand—or rather, let me clarify immediately: three thousand users experienced a thirty-minute login delay, not a full lockout.',
            vi: 'Ba mươi nghìn—hay chính xác hơn, cho phép tôi làm rõ ngay: ba nghìn người dùng gặp chậm đăng nhập ba mươi phút chứ không bị khóa hoàn toàn.',
            hint: {
              vi: 'Dùng "or rather, let me clarify" để sửa ngay con số.',
              en: 'Use "or rather, let me clarify" to repair the figure seamlessly.',
            },
          },
          {
            speaker: 'partner',
            en: 'Got it. Why did your backup recovery take half an hour to kick in?',
            vi: 'Đã rõ. Tại sao hệ thống dự phòng của các bạn lại mất tới nửa tiếng mới kích hoạt?',
          },
          {
            speaker: 'learner',
            en: 'Let me unpack that cleanly: our automated fail-safe—essentially the backup traffic switch—waited on a manual security approval step.',
            vi: 'Để tôi bóc tách rõ điểm đó: cơ chế an toàn tự động—về cơ bản là bộ chuyển luồng dự phòng—đã phải chờ một bước duyệt bảo mật thủ công.',
            hint: {
              vi: 'Dùng "Let me unpack" để mua thời gian và diễn giải thay thế mượt mà.',
              en: 'Use "Let me unpack" and smooth circumlocution.',
            },
          },
          {
            speaker: 'partner',
            en: 'Hold on—does that mean engineers bypassed your safety protocol during a rush?',
            vi: 'Khoan đã—điều đó có nghĩa kỹ sư đã bỏ qua quy trình an toàn vì vội vàng không?',
          },
          {
            speaker: 'learner',
            en: 'Not bypassed—let me recast that simply: the step worked, it was just slow. Looping back to what changed today, that approval is now instant and fully audited.',
            vi: 'Không hề bỏ qua—để tôi diễn đạt lại ngắn gọn: bước đó vẫn chạy, chỉ là hơi chậm. Quay lại điều đã thay đổi hôm nay, bước duyệt đó giờ tức thì và được kiểm toán đầy đủ.',
            hint: {
              vi: 'Dùng "let me recast that" và "Looping back to..." để lấy lại mạch chính.',
              en: 'Use "let me recast that" and "Looping back to..." with calm composure.',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_386 = buildWeekLessons({
  weekNumber: 386,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 35 · Ôn tập Nghe–Nói C1 Tuần 377–385',
  weekTitleEn: 'Checkpoint 35 · C1 Listening & Speaking Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint35-rhetoric-pacing-listening-synthesis',
      title: {
        vi: 'Checkpoint 35 (1): Nghe thấu lập luận tu từ & Nhịp diễn thuyết C1',
        en: 'Checkpoint 35 (1): Rhetorical Nuance & Pacing Synthesis',
      },
      subtitle: {
        vi: 'rhetorical, implication, cadence, underscored',
        en: 'Decode persuasive framing, strategic pauses, and spoken subtext',
      },
      goal: {
        vi: 'Tổng hợp khả năng nghe nhận diện lập luận thuyết phục (Tuần 377–381) kết hợp nhịp điệu và điểm dừng chiến lược (Tuần 382).',
        en: 'Synthesize C1 listening across persuasive rhetoric, implied nuance, and TED-style pacing and silence.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 35! Năm ngày tới bạn tổng ôn toàn bộ chặng Nghe–Nói C1 từ Tuần 377 đến 385: từ nghệ thuật lập luận thuyết phục, trình bày báo cáo cấp cao cho tới nhịp điệu TED, trọng âm đối chiếu, ứng biến 4 phút và tự sửa lỗi mượt mà.',
        en: 'Welcome to Checkpoint 35! Over the next seven days you consolidate Weeks 377–385—connecting persuasive argumentation and executive delivery with TED pacing, contrastive stress, 4-minute impromptu structure, and graceful self-repair.',
      },
      vocab: [
        {
          en: 'rhetorical',
          ipa: '/rɪˈtɔːr.ɪ.kəl/',
          vi: 'thuộc nghệ thuật tu từ nhằm thuyết phục và dẫn dắt cảm nhận người nghe',
          example: 'Strong rhetorical framing prepares the listener to hear evidence with an open mind.',
          exampleVi: 'Cách đóng khung tu từ vững vàng chuẩn bị cho người nghe tiếp nhận bằng chứng với tâm thế cởi mở.',
        },
        {
          en: 'implication',
          ipa: '/ˌɪm.pləˈkeɪ.ʃən/',
          vi: 'hàm ý hoặc hệ quả gián tiếp ẩn sau điều diễn giả vừa nhấn mạnh',
          example: 'Trained C1 listeners catch the unspoken implication behind a speaker’s pause.',
          exampleVi: 'Người nghe C1 được rèn luyện sẽ bắt ngay hàm ý chưa nói thành lời đằng sau khoảng lặng của diễn giả.',
        },
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu giọng nói có chủ đích giúp bài lập luận vang lên uy tín',
          example: 'Combining crisp evidence with unhurried cadence makes any executive summary persuasive.',
          exampleVi: 'Kết hợp bằng chứng sắc nét với nhịp giọng khoan thai giúp mọi bản tóm tắt điều hành trở nên thuyết phục.',
        },
        {
          en: 'underscored',
          ipa: '/ˌʌn.dɚˈskɔːrd/',
          vi: 'được làm nổi bật, nhấn mạnh tầm quan trọng qua tốc độ hoặc trọng âm',
          example: 'Slowing down on the final clause underscored the urgency of revising the policy.',
          exampleVi: 'Việc chậm lại ở mệnh đề cuối đã làm nổi bật tính cấp thiết của việc sửa đổi chính sách.',
        },
      ],
      patterns: [
        {
          en: 'When a speaker’s [cadence] slows before a [rhetorical] turn, every listener catches the [implication] that was just [underscored].',
          vi: 'Khi [nhịp giọng] của người nói chậm lại trước bước ngoặt [tu từ], mọi người nghe đều nắm bắt được [hàm ý] vừa được [làm nổi bật].',
        },
      ],
      pronunciation: [
        {
          sound: 'implication /ˌɪm.pləˈkeɪ.ʃən/ · rhetorical /rɪˈtɔːr.ɪ.kəl/',
          ipa: '/ˌɪm.pləˈkeɪ.ʃən · rɪˈtɔːr.ɪ.kəl/',
          tip: {
            vi: 'Nhấn âm KAY trong "implication" và TOR trong "rhetorical"; giữ nguyên phụ âm cuối ở "underscored" (/d/).',
            en: 'Stress KAY in "implication" and TOR in "rhetorical," keeping the final /-d/ crisp in "underscored."',
          },
          example: 'rhetorical · implication · cadence · underscored',
        },
      ],
      audioLines: [
        'Across Weeks 377 to 385, you moved from building persuasive arguments to delivering them aloud with precision.',
        'At C1 level, what you say and how you pace it work as one unified rhetorical instrument.',
        'A two-second pause before an uncomfortable implication often persuades harder than an extra slide.',
        'When evidence is underscored by deliberate cadence, listeners remember both the claim and the conviction.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, sau đó ghi âm một đoạn tóm tắt 45 giây về một thay đổi tích cực ở công việc, sử dụng ít nhất một điểm dừng chiến lược.',
          en: 'Shadow the 4 lines, then record a 45-second persuasive observation on a workplace improvement using at least one strategic pause.',
        },
      ],
      voicePromptEn: 'Deliberate cadence and rhetorical framing ensure every strategic implication lands clearly underscored.',
      voicePromptVi: 'Nhịp điệu có chủ đích và cách đóng khung tu từ giúp mọi hàm ý chiến lược chạm đích thật nổi bật.',
      nextDayTeaser: {
        vi: 'Ngày 2: Checkpoint 35 Listening Quiz—Nghe giải mã trọng âm đối chiếu, lập luận & tự sửa lỗi!',
        en: 'Day 2: Checkpoint 35 Listening Quiz—decode stress, persuasion, and self-repair!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint35-listening-mastery-quiz',
      title: {
        vi: 'Checkpoint 35 (2): Kiểm tra Nghe hiểu C1 Tổng hợp (Tuần 377–385)',
        en: 'Checkpoint 35 (2): Integrated C1 Listening Quiz',
      },
      subtitle: {
        vi: 'infer, distinction, recalibrate, nuanced',
        en: 'Test comprehension of implicit claims, contrastive pitch, and repairs',
      },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe hiểu tổng hợp Checkpoint 35: suy luận hàm ý, bắt đúng trọng âm đối chiếu và nhận diện cách tự sửa lỗi trong giao tiếp nhanh.',
        en: 'Pass the Checkpoint 35 Listening Quiz by inferring implied stances, tracking contrastive stress, and spotting real-time repairs.',
      },
      intro: {
        vi: 'Hôm nay là bài kiểm tra tai nghe tổng lực của Checkpoint 35! Ba đoạn nghe mô phỏng bối cảnh thực tế tốc độ C1—hãy chú ý cả nội dung lập luận lẫn tín hiệu cao độ, khoảng lặng và cụm sửa lỗi.',
        en: 'Today puts your C1 listening ear to a full checkpoint test! Listen closely not only to the literal words, but also to pitch emphasis, silent beats, and real-time self-repairs.',
      },
      vocab: [
        {
          en: 'infer',
          ipa: '/ɪnˈfɝː/',
          vi: 'suy luận hợp lý điều không được nói thẳng ra từ manh mối giọng điệu và ngữ cảnh',
          example: 'Listen closely to pitch emphasis so you can infer which objection the speaker is answering.',
          exampleVi: 'Hãy lắng nghe kỹ điểm nhấn cao độ để suy luận xem diễn giả đang đáp trả phản biện nào.',
        },
        {
          en: 'distinction',
          ipa: '/dɪˈstɪŋk.ʃən/',
          vi: 'ranh giới phân biệt rõ ràng giữa hai khái niệm dễ bị đánh đồng',
          example: 'Contrastive stress draws a sharp distinction between cost-cutting and smart reallocation.',
          exampleVi: 'Trọng âm đối chiếu vạch ra ranh giới phân biệt rõ giữa cắt giảm chi phí và tái phân bổ thông minh.',
        },
        {
          en: 'recalibrate',
          ipa: '/ˌriːˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh lại hướng lập luận, tông giọng hoặc thông số cho chính xác hơn',
          example: 'Effective speakers recalibrate quickly whenever an audience signals confusion.',
          exampleVi: 'Người nói hiệu quả biết hiệu chỉnh lại nhanh chóng bất cứ khi nào khán giả có dấu hiệu bối rối.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'giàu sắc thái tinh tế, nhiều tầng nghĩa chứ không đơn giản một chiều',
          example: 'A nuanced reply balances enthusiasm for growth with candid recognition of operational limits.',
          exampleVi: 'Một câu trả lời giàu sắc thái cân bằng giữa nhiệt huyết tăng trưởng và sự nhìn nhận thẳng thắn các giới hạn vận hành.',
        },
      ],
      patterns: [
        {
          en: 'When you [infer] the [distinction] behind a speaker’s stress shift, you catch the [nuanced] way they [recalibrate] their claim.',
          vi: 'Khi bạn [suy luận] được ranh giới [phân biệt] đằng sau sự đổi trọng âm, bạn nắm bắt được cách họ [hiệu chỉnh] lập luận đầy [sắc thái].',
        },
      ],
      pronunciation: [
        {
          sound: 'infer /ɪnˈfɝː/ · recalibrate /ˌriːˈkæl.ə.breɪt/',
          ipa: '/ɪnˈfɝː · ˌriːˈkæl.ə.breɪt/',
          tip: {
            vi: 'Nhấn âm FER trong "infer" và âm KAL trong "recalibrate" (/ˌriːˈkæl.ə.breɪt/).',
            en: 'Stress FER in "infer" and KAL in "recalibrate."',
          },
          example: 'infer · distinction · recalibrate · nuanced',
        },
      ],
      audioLines: [
        'Sharp C1 listening means tracking both explicit facts and vocal signals at full speed.',
        'Can you infer a contrast from stress alone, catch a quick self-repair, and follow a four-minute roadmap?',
        'Notice the distinction between hedging weakly and delivering a nuanced, grounded caveat.',
        'Put your ear to the test in the three Checkpoint 35 listening clips below.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Listening Quiz Checkpoint 35 và tự kiểm tra lại lời giải thích cho từng tín hiệu ngữ điệu.',
          en: 'Complete all 3 Checkpoint 35 Listening Quiz items and review every intonation and discourse cue.',
        },
      ],
      voicePromptEn: 'Catching subtle distinctions lets me infer nuanced intent and recalibrate my spoken reply immediately.',
      voicePromptVi: 'Bắt được những ranh giới phân biệt tinh tế giúp tôi suy luận ý định giàu sắc thái và hiệu chỉnh câu đáp ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 3: Hợp nhất Nhịp điệu TED & Trọng âm đối chiếu để thuyết phục lãnh đạo!',
        en: 'Day 3: Blending TED pacing with contrastive stress for executive persuasion!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe 3 trích đoạn tổng hợp Checkpoint 35 (Tuần 377–385) và chọn đáp án chính xác nhất.',
          en: 'Listen to the 3 Checkpoint 35 synthesis clips (Weeks 377–385) and select the best answer.',
        },
        items: [
          {
            id: 'w386-d2-q1',
            audioText: 'We do not doubt the team’s WORK ethic—we question whether our current APPROVAL loop scales past fifty clients.',
            question: {
              vi: 'Ta có thể suy luận điều gì từ trọng âm đối chiếu trong câu nói này?',
              en: 'What can we infer from the speaker’s contrastive stress?',
            },
            options: [
              'The speaker believes the team needs longer daily working hours',
              'The speaker trusts the team’s effort and isolates workflow design as the problem',
              'The speaker wants to stop signing any new clients this quarter',
              'The speaker is correcting a misstated number from earlier',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhấn đối chiếu "WORK ethic" và "APPROVAL loop" khẳng định năng lực nỗ lực không có lỗi, vấn đề nằm ở quy trình duyệt.',
              en: 'Contrasting WORK ethic with APPROVAL loop separates staff dedication from process bottlenecks.',
            },
          },
          {
            id: 'w386-d2-q2',
            audioText: 'To put it bluntly, adding three dashboards will save us—or rather, let me recalibrate: one shared metric will save far more time than three siloed dashboards.',
            question: {
              vi: 'Người nói đã kết hợp những kỹ năng C1 nào trong đoạn ngắn này?',
              en: 'Which C1 speaking moves did the speaker combine here?',
            },
            options: [
              'An emotional apology followed by a four-minute digression',
              'A seamless "or rather" self-repair paired with an antithesis contrast',
              'Rising uptalk used to signal hesitation to the board',
              'A Past–Present–Future trajectory with three historical examples',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói tự sửa mượt bằng "or rather, let me recalibrate" và đối chiếu "one shared metric" với "three siloed dashboards".',
              en: 'They executed a clean "or rather" self-repair and contrasted one shared metric against three siloed dashboards.',
            },
          },
          {
            id: 'w386-d2-q3',
            audioText: 'Before choosing a pricing tier, I want to frame two realities: first, what wins early adopters, and second—with one caveat on support—what protects renewal margins.',
            question: {
              vi: 'Cụm "first... and second—with one caveat on support..." thể hiện kỹ năng nào?',
              en: 'What does "first... and second—with one caveat on support..." demonstrate?',
            },
            options: [
              'An impromptu two-pillar roadmap paired with a nuanced caveat',
              'Circumlocution used because the speaker forgot the word "pricing"',
              'A bookend conclusion summarizing the end of a talk',
              'An interruption recovery after losing the floor',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đó là câu mở lộ trình 2 trụ cột kết hợp lưu ý ngoại lệ (caveat) tạo chiều sâu cân bằng.',
              en: 'It sets up a clear two-pillar roadmap while previewing a nuanced operational caveat.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint35-persuasive-delivery-synthesis',
      title: {
        vi: 'Checkpoint 35 (3): Hợp nhất Nhịp TED, Trọng âm đối chiếu & Bộ ba thuyết phục',
        en: 'Checkpoint 35 (3): Persuasive Pacing & Contrast Synthesis',
      },
      subtitle: {
        vi: 'persuasive, gravitas, contrastive, resonate',
        en: 'Command executive attention through rhythm, silence, and pitch peaks',
      },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn nhịp độ chậm rãi kiểu TED (Tuần 382), trọng âm đối chiếu và bộ ba thuyết phục (Tuần 383) trong bài nói ngắn 60 giây.',
        en: 'Blend Week 382 strategic pacing with Week 383 contrastive stress and triads in one persuasive 60-second delivery.',
      },
      intro: {
        vi: 'Ở Ngày 3 của Checkpoint 35, chúng ta ghép "thời gian" (nhịp điệu & khoảng lặng) với "cao độ" (trọng âm đối chiếu & xuống giọng chốt). Khi hai trục này hòa quyện, lập luận C1 của bạn vừa có chiều sâu học thuật vừa có sức lay động sân khấu.',
        en: 'Today fuses timing (TED pacing and silence) with pitch (contrastive stress and grounded closes). When timing and pitch move together, C1 arguments gain unmistakable authority.',
      },
      vocab: [
        {
          en: 'persuasive',
          ipa: '/pɚˈsweɪ.sɪv/',
          vi: 'có sức thuyết phục cao nhờ sự kết hợp giữa lý lẽ và ngữ điệu',
          example: 'A persuasive case balances hard data with humane pacing and crisp contrasts.',
          exampleVi: 'Một lập luận thuyết phục cân bằng giữa dữ liệu vững với nhịp nói tinh tế và đối chiếu sắc nét.',
        },
        {
          en: 'gravitas',
          ipa: '/ˈɡræv.ə.tɑːs/',
          vi: 'sức nặng điềm đạm khiến lời nói được lắng nghe nghiêm túc',
          example: 'Dropping your pitch at sentence boundaries reinforces executive gravitas.',
          exampleVi: 'Hạ cao độ ở ranh giới cuối câu củng cố sức nặng uy tín cấp điều hành.',
        },
        {
          en: 'contrastive',
          ipa: '/kənˈtræs.tɪv/',
          vi: 'nhấn nổi bật sự đối lập giữa điều cũ và giải pháp mới',
          example: 'Contrastive peaks prevent audiences from misreading your central trade-off.',
          exampleVi: 'Các điểm nhấn đối chiếu ngăn khán giả hiểu sai sự đánh đổi trọng tâm của bạn.',
        },
        {
          en: 'resonate',
          ipa: '/ˈrez.ə.neɪt/',
          vi: 'đọng lại sâu sắc và tạo đồng cảm nơi người nghe',
          example: 'Triads delivered at measured speed resonate far longer than hurried bullet lists.',
          exampleVi: 'Những bộ ba được đọc ở nhịp độ chừng mực đọng lại lâu hơn nhiều so với danh sách gạch đầu dòng vội vã.',
        },
      ],
      patterns: [
        {
          en: 'Pair [contrastive] clarity with deliberate pauses so a [persuasive] triad carries real [gravitas] and continues to [resonate].',
          vi: 'Hãy ghép sự rõ nét [đối chiếu] với điểm dừng có chủ đích để một bộ ba [thuyết phục] mang [sức nặng uy tín] và tiếp tục [vang vọng].',
        },
      ],
      pronunciation: [
        {
          sound: 'persuasive /pɚˈsweɪ.sɪv/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/pɚˈsweɪ.sɪv · ˈrez.ə.neɪt/',
          tip: {
            vi: 'Nhấn âm SWAY trong "persuasive" (âm /s/ trong "-sive", không đọc /z/) và âm REZ trong "resonate".',
            en: 'Stress SWAY in "persuasive" (ending in /-sɪv/) and REZ in "resonate."',
          },
          example: 'persuasive · gravitas · contrastive · resonate',
        },
      ],
      audioLines: [
        'We do not lack information today—we lack—SHARED attention.',
        'That split-second pause before "shared" turns a routine claim into a persuasive wake-up call.',
        'Focused meetings mean sharper decisions, calmer teams, and measurable follow-through.',
        'When timing and contrastive stress align, your message resonates with quiet gravitas.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 60 giây trình bày một đề xuất cải tiến quy trình, kết hợp ít nhất 1 khoảng lặng trước thông tin mới, 1 cặp đối chiếu và 1 bộ ba hạ giọng chốt.',
          en: 'Record a 60-second process-improvement pitch featuring one anticipatory beat, one contrastive pair, and one up-up-down triad.',
        },
      ],
      voicePromptEn: 'Contrastive focus paired with deliberate silence lends real gravitas so persuasive triads resonate.',
      voicePromptVi: 'Trọng tâm đối chiếu kết hợp khoảng lặng có chủ đích tạo sức nặng uy tín để những bộ ba thuyết phục đọng lại sâu sắc.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nói ứng biến 4 phút có cấu trúc kết hợp tự sửa lỗi nhanh dưới áp lực!',
        en: 'Day 4: 4-minute impromptu speaking integrated with seamless self-repair!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint35-impromptu-and-repair-integration',
      title: {
        vi: 'Checkpoint 35 (4): Ứng biến 4 phút kết hợp Tự sửa lỗi bản lĩnh',
        en: 'Checkpoint 35 (4): Structured Impromptu & Self-Repair',
      },
      subtitle: {
        vi: 'extemporize, signpost, reframe, poise',
        en: 'Stay organized and recover gracefully across unscripted multi-minute turns',
      },
      goal: {
        vi: 'Kết hợp khung ứng biến Mở–Thân–Kết (Tuần 384) với kỹ năng tự sửa lỗi, mua thời gian suy nghĩ và gỡ rối mệnh đề (Tuần 385).',
        en: 'Combine Week 384 impromptu blueprints and signposting with Week 385 self-repair and clause recasting.',
      },
      intro: {
        vi: 'Trong thực tế, bài nói 4 phút không kịch bản gần như chắc chắn sẽ có lúc bạn vấp một từ hoặc mở một vế câu hơi dài. Khi kết hợp khung xương Tuần 384 với phanh tự sửa Tuần 385, bạn vừa giữ nguyên kiến trúc bài nói vừa xử lý mọi trục trặc nhỏ cực kỳ nhẹ nhàng.',
        en: 'In real four-minute unscripted talks, minor stumbles are almost guaranteed. Pairing Week 384 structure with Week 385 self-repair lets you keep the big blueprint intact while fixing small detours effortlessly.',
      },
      vocab: [
        {
          en: 'extemporize',
          ipa: '/ekˈstem.pə.raɪz/',
          vi: 'nói ứng tác linh hoạt dựa trên các cột mốc ý đã định',
          example: 'Learning to extemporize around two firm pillars beats memorizing brittle scripts.',
          exampleVi: 'Học cách nói ứng tác quanh hai trụ cột vững vàng hiệu quả hơn hẳn việc học vẹt kịch bản cứng nhắc.',
        },
        {
          en: 'signpost',
          ipa: '/ˈsaɪn.poʊst/',
          vi: 'đánh dấu chuyển ý rõ ràng giúp người nghe luôn bám sát lộ trình',
          example: 'Signpost your return immediately after any quick clarification or detour.',
          exampleVi: 'Hãy đặt tín hiệu quay lại ngay sau bất kỳ lời làm rõ hay nhánh rẽ ngắn nào.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'đặt lại vấn đề theo lăng kính sáng rõ và xây dựng hơn',
          example: 'If an objection threatens your flow, reframe it as a helpful caveat inside pillar two.',
          exampleVi: 'Nếu một câu phản biện đe dọa mạch nói, hãy đóng khung lại nó như một lưu ý hữu ích ngay trong trụ cột hai.',
        },
        {
          en: 'poise',
          ipa: '/pɔɪz/',
          vi: 'sự chững chạc cân bằng giữa áp lực câu hỏi bất ngờ',
          example: 'Composure during a quick recast signals deeper poise than flawless robot reading.',
          exampleVi: 'Sự điềm tĩnh khi diễn đạt lại nhanh cho thấy bản lĩnh chững chạc sâu hơn cả việc đọc trơn như máy.',
        },
      ],
      patterns: [
        {
          en: 'When you [extemporize], [signpost] your transitions clearly, [reframe] tough caveats with [poise], and recast minor tangles without stopping.',
          vi: 'Khi bạn [nói ứng tác], hãy [chỉ dẫn] các bước chuyển thật rõ, [đóng khung lại] những ngoại lệ khó đầy [bản lĩnh] và gỡ các đoạn câu rối mà không khựng.',
        },
      ],
      pronunciation: [
        {
          sound: 'extemporize /ekˈstem.pə.raɪz/ · reframe /ˌriːˈfreɪm/',
          ipa: '/ekˈstem.pə.raɪz · ˌriːˈfreɪm/',
          tip: {
            vi: 'Nhấn âm TEM trong "extemporize" (đuôi /-raɪz/) và FRAME trong "reframe".',
            en: 'Stress TEM in "extemporize" and FRAME in "reframe."',
          },
          example: 'extemporize · signpost · reframe · poise',
        },
      ],
      audioLines: [
        'Extemporizing for four minutes never means speaking without a safety net.',
        'Lock your two pillars upfront, signpost each transition, and concede one fair caveat in the middle.',
        'If you misstate a word or tangle a clause, recast calmly with poise and reframe straight back to your map.',
        'Structure holds the big picture while self-repair keeps every sentence clean.',
      ],
      missionSteps: [
        {
          vi: 'Luyện nói ứng biến 2 phút chủ đề "Có nên dùng AI chấm điểm ứng viên tuyển dụng?" kèm 1 câu tự sửa chủ động và 1 câu vòng lặp kết.',
          en: 'Speak unscripted for 2 minutes on "Should AI screen job applicants?" including one deliberate self-repair and a bookend close.',
        },
      ],
      voicePromptEn: 'Even when I extemporize under pressure, clear signposts and poised self-repair keep my framing intact.',
      voicePromptVi: 'Ngay cả khi nói ứng tác dưới áp lực, biển chỉ dẫn rõ và khả năng tự sửa điềm tĩnh vẫn giữ nguyên khung lập luận của tôi.',
      nextDayTeaser: {
        vi: 'Ngày 5: Hoàn chỉnh bài diễn thuyết ứng biến 4 phút chuẩn C1 toàn diện!',
        en: 'Day 5: Complete 4-minute C1 monologue integrating every Checkpoint 35 skill!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint35-full-4-minute-c1-monologue',
      title: {
        vi: 'Checkpoint 35 (5): Bài nói C1 hoàn chỉnh 4 phút (Tổng hợp toàn chặng)',
        en: 'Checkpoint 35 (5): Complete 4-Minute C1 Capstone Monologue',
      },
      subtitle: {
        vi: 'cohesive, commanding, articulate, synthesize',
        en: 'Unite rhetoric, pacing, stress, structure, and poise in one extended talk',
      },
      goal: {
        vi: 'Trình bày một bài nói C1 liền mạch dài 3–4 phút hội tụ đủ nghệ thuật thuyết phục, nhịp TED, trọng âm đối chiếu, cấu trúc Mở–Thân–Kết và xử lý trơn tru mọi vấp váp.',
        en: 'Deliver a 3–4 minute C1 monologue uniting persuasive rhetoric, TED pacing, contrastive stress, clear architecture, and poised self-repair.',
      },
      intro: {
        vi: 'Hôm nay là buổi tổng diễn tập trước hai ngày sát hạch cuối của Checkpoint 35! Bạn ghép mọi kỹ năng Nghe–Nói Tuần 377–385 vào một bài nói hoàn chỉnh dài 3–4 phút với tinh thần tự nhiên, điềm tĩnh và thuyết phục.',
        en: 'Today is your dress rehearsal ahead of Checkpoint 35’s final drills! Bring every Listening and Speaking skill from Weeks 377–385 together in one cohesive 3–4 minute talk.',
      },
      vocab: [
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'thống nhất chặt chẽ từ câu mở đầu tới kết bài vòng lặp',
          example: 'Signposting and bookending weave four unscripted minutes into a cohesive narrative.',
          exampleVi: 'Đặt biển chỉ dẫn và đóng khung mở–kết dệt nên bốn phút không kịch bản thành một câu chuyện chặt chẽ.',
        },
        {
          en: 'commanding',
          ipa: '/kəˈmæn.dɪŋ/',
          vi: 'đĩnh đạc, làm chủ trọn vẹn sân khấu và sự chú ý của người nghe',
          example: 'Measured silence before key turns gives your presence a commanding edge.',
          exampleVi: 'Khoảng lặng có chừng mực trước các bước ngoặt tạo cho phong thái bạn nét đĩnh đạc làm chủ.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt sáng rõ, tinh tế và chuẩn xác ở tầm C1',
          example: 'Precision in both vocabulary and pitch makes an argument effortlessly articulate.',
          exampleVi: 'Sự chuẩn xác ở cả từ vựng lẫn cao độ giúp lập luận trở nên mạch lạc đầy tinh tế.',
        },
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'kết tinh, tổng hợp các tầng ý thành thông điệp cuối khó quên',
          example: 'Use your final thirty seconds to synthesize trade-offs rather than introduce fresh data.',
          exampleVi: 'Hãy dùng ba mươi giây cuối để tổng hợp các điểm đánh đổi thay vì nhồi thêm dữ liệu mới.',
        },
      ],
      patterns: [
        {
          en: 'To sound [commanding] and [articulate] across four minutes, build a [cohesive] roadmap, modulate pace with contrast, and [synthesize] cleanly at the close.',
          vi: 'Để vang lên [đĩnh đạc] và [mạch lạc] suốt bốn phút, hãy dựng lộ trình [chặt chẽ], điều tiết nhịp cùng đối chiếu và [tổng hợp] gọn gàng ở đoạn kết.',
        },
      ],
      pronunciation: [
        {
          sound: 'commanding /kəˈmæn.dɪŋ/ · cohesive /koʊˈhiː.sɪv/',
          ipa: '/kəˈmæn.dɪŋ · koʊˈhiː.sɪv/',
          tip: {
            vi: 'Nhấn âm MAN trong "commanding" và HEE trong "cohesive"; đọc dứt khoát âm /-ɪŋ/ và /-sɪv/.',
            en: 'Stress MAN in "commanding" and HEE in "cohesive," keeping endings crisp.',
          },
          example: 'cohesive · commanding · articulate · synthesize',
        },
      ],
      audioLines: [
        'At C1, your voice stops fighting for survival and starts guiding listeners with intention.',
        'Open with a strategic pause, lay out a crisp roadmap, and foreground every new insight through contrastive stress.',
        'Deepen the middle with balanced caveats, and repair any tiny slip smoothly without breaking stride.',
        'Finally, decelerate to synthesize your pillars and bookend cleanly—calm, cohesive, and commanding.',
      ],
      missionSteps: [
        {
          vi: 'Dùng giấy nháp ghi tối đa 5 từ khóa cho chủ đề "Kỹ năng quan trọng nhất trong kỷ nguyên tự động hóa", thu âm trọn bài nói 3–4 phút không nhìn văn bản.',
          en: 'Jot down at most 5 keywords on "The most vital human skill in an automated era," then record a full 3–4 minute unscripted talk.',
        },
      ],
      voicePromptEn: 'A cohesive roadmap, commanding pauses, and articulate contrast let me synthesize four minutes effortlessly.',
      voicePromptVi: 'Lộ trình chặt chẽ, khoảng lặng đĩnh đạc và đối chiếu mạch lạc giúp tôi tổng hợp bài nói bốn phút thật nhẹ nhàng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Checkpoint 35 Speed Drill—phản xạ Nghe–Nói C1 trong 8 giây!',
        en: 'Day 6: Checkpoint 35 Speed Drill—8-second C1 speaking agility!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint35-speed-drill',
      title: {
        vi: 'Checkpoint 35 Speed Drill: Phản xạ Nghe–Nói C1 trong 8 giây',
        en: 'Checkpoint 35 Speed Drill: C1 Speaking Agility',
      },
      subtitle: {
        vi: 'agility, salient, salvage, decisive',
        en: 'Master 8-second prompts across pacing, contrast, structure & repair',
      },
      goal: {
        vi: 'Kiểm chứng phản xạ nói C1 toàn diện trong 8 giây: chèn điểm dừng thuyết phục, đặt trọng âm đối chiếu, mở khung ứng biến và tự sửa lỗi tức thì.',
        en: 'Verify integrated C1 speaking agility inside 8 seconds across strategic pausing, contrastive stress, impromptu framing, and self-repair.',
      },
      intro: {
        vi: 'Vào vòng Speed Drill sát hạch của Checkpoint 35! Ba tình huống hôm nay trộn đều kỹ thuật Tuần 382–385—hãy trả lời ngay trong 8 giây với sự điềm tĩnh, rõ ý và chuẩn nhịp.',
        en: 'Welcome to Checkpoint 35 Speed Drill! Three rapid prompts blend pacing, contrastive stress, structured framing, and graceful repair into 8-second sprints.',
      },
      vocab: [
        {
          en: 'agility',
          ipa: '/əˈdʒɪl.ə.t̬i/',
          vi: 'sự linh hoạt nhạy bén chuyển đổi mượt giữa các kỹ năng khi nói trực tiếp',
          example: 'True C1 agility shows up when you adapt pace, stress, and structure on the fly.',
          exampleVi: 'Sự linh hoạt nhạy bén chuẩn C1 bộc lộ khi bạn điều chỉnh nhịp, trọng âm và cấu trúc ngay trên đà nói.',
        },
        {
          en: 'salient',
          ipa: '/ˈseɪ.li.ənt/',
          vi: 'đắt giá và nổi bật nhất cần người nghe ghi nhớ ngay',
          example: 'Highlight the single most salient point instead of crowding eight seconds with fluff.',
          exampleVi: 'Hãy làm nổi bật đúng một điểm đắt giá nhất thay vì nhồi tám giây bằng những từ dư thừa.',
        },
        {
          en: 'salvage',
          ipa: '/ˈsæl.vɪdʒ/',
          vi: 'khôi phục tức thì sự rõ ràng sau một cú vấp hoặc gián đoạn',
          example: 'One calm pivot word can salvage a shaky opening in real time.',
          exampleVi: 'Chỉ một từ chuyển hướng điềm tĩnh có thể cứu vãn câu mở đầu hơi chệch ngay tức thì.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'dứt khoát, rõ ràng ở điểm hạ giọng kết thúc',
          example: 'Finish every rapid prompt with a decisive downward pitch.',
          exampleVi: 'Hãy khép lại mọi câu phản xạ nhanh bằng cao độ đi xuống thật dứt khoát.',
        },
      ],
      patterns: [
        {
          en: 'With true C1 [agility], foreground the [salient] contrast, [salvage] any slip calmly, and close on a [decisive] beat.',
          vi: 'Với sự [linh hoạt nhạy bén] chuẩn C1, hãy đẩy nổi bật sự đối chiếu [đắt giá], [cứu vãn] mọi cú vấp thật điềm tĩnh và khép bằng nhịp [dứt khoát].',
        },
      ],
      pronunciation: [
        {
          sound: 'agility /əˈdʒɪl.ə.t̬i/ · decisive /dɪˈsaɪ.sɪv/',
          ipa: '/əˈdʒɪl.ə.t̬i · dɪˈsaɪ.sɪv/',
          tip: {
            vi: 'Nhấn âm JIL trong "agility" (âm /t̬/ nhẹ ở cuối) và âm SAI trong "decisive".',
            en: 'Stress JIL in "agility" and SAI in "decisive."',
          },
          example: 'agility · salient · salvage · decisive',
        },
      ],
      audioLines: [
        'Checkpoint 35 Speed Drill tests real-time vocal control under tight eight-second clocks.',
        'Pick out the salient point, shape your pitch contrast, and keep your cadence steady.',
        'If a slip happens mid-sprint, salvage it calmly and finish decisively.',
        'Complete all three drills now before tomorrow’s final C1 capstone.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill Checkpoint 35 đúng 8 giây/câu trước khi bước vào vòng sát hạch Role-Play Ngày 7.',
          en: 'Complete all 3 Checkpoint 35 Speed Drill prompts within 8 seconds each before Day 7’s final evaluation.',
        },
      ],
      voicePromptEn: 'C1 agility means spotlighting the salient contrast, salvaging any slip calmly, and closing decisively.',
      voicePromptVi: 'Sự linh hoạt C1 đồng nghĩa với việc làm nổi bật điểm đối chiếu đắt giá, cứu vãn mọi cú vấp điềm tĩnh và khép lại dứt khoát.',
      nextDayTeaser: {
        vi: 'Ngày 7: Checkpoint 35 Role-Play—Sát hạch Nghe–Nói C1 cùng Giám khảo Julian!',
        en: 'Day 7: Checkpoint 35 Role-Play—Live C1 Listening & Speaking Evaluation with Julian!',
      },
      speedDrill: [
        {
          id: 'w386-sd1',
          promptEn: 'Correct a hasty colleague who says "Remote work hurts culture" using a strategic pause + contrastive stress.',
          promptVi: 'Phản hồi một đồng nghiệp vội kết luận "Làm từ xa làm hỏng văn hóa" bằng một khoảng lặng + trọng âm đối chiếu.',
          sampleAnswerEn: 'Remote work does not break CULTURE—unstructured COMMUNICATION does; let us fix our rituals first.',
          sampleAnswerVi: 'Làm từ xa không phá vỡ VĂN HÓA—chính GIAO TIẾP thiếu cấu trúc mới làm điều đó; hãy sửa quy chuẩn trao đổi trước.',
          targetSeconds: 8,
        },
        {
          id: 'w386-sd2',
          promptEn: 'You are asked impromptu: "What makes feedback stick?" Deliver a concise 2-pillar roadmap.',
          promptVi: 'Bạn bị hỏi ứng biến: "Điều gì khiến góp ý phát huy tác dụng?" Nêu nhanh lộ trình 2 trụ cột.',
          sampleAnswerEn: 'Feedback sticks when it pairs two essentials: specific behavior examples and clear next-step support.',
          sampleAnswerVi: 'Góp ý có tác dụng khi kết hợp hai điều cốt lõi: ví dụ hành vi cụ thể và hỗ trợ rõ ràng ở bước tiếp theo.',
          targetSeconds: 8,
        },
        {
          id: 'w386-sd3',
          promptEn: 'Repair this slip and close decisively: "Our pilot cut costs by nine—actually ninety thousand—delivering..."',
          promptVi: 'Tự sửa cú lỡ miệng và chốt dứt khoát câu sau: "Our pilot cut costs by nine—actually ninety thousand—delivering..."',
          sampleAnswerEn: 'Our pilot saved nine—or rather, ninety thousand dollars, delivering faster audits, cleaner handoffs, and stronger margins.',
          sampleAnswerVi: 'Dự án thí điểm đã tiết kiệm chín—hay chính xác hơn là chín mươi nghìn đô la, mang lại kiểm toán nhanh hơn, bàn giao gọn hơn và biên lợi nhuận vững hơn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint35-c1-listening-speaking-roleplay',
      title: {
        vi: 'Checkpoint 35 Role-Play: Sát hạch Nghe–Nói C1 cùng Giám khảo Julian',
        en: 'Checkpoint 35 Role-Play: C1 Listening & Speaking Capstone',
      },
      subtitle: {
        vi: 'eloquence, composure, substantiate, calibrate',
        en: '6-turn Checkpoint 35 evaluation integrating Weeks 377–385',
      },
      goal: {
        vi: 'Hoàn thành phiên sát hạch Checkpoint 35 cùng Giám khảo Julian: kết hợp nhịp TED, trọng âm đối chiếu, ứng biến có cấu trúc và tự sửa lỗi điềm tĩnh ở trình độ C1.',
        en: 'Pass the Checkpoint 35 evaluation with Assessor Julian by blending persuasive rhetoric, TED pacing, contrastive focus, structured impromptu moves, and poised self-repair.',
      },
      intro: {
        vi: 'Chào mừng đến thử thách khép lại Checkpoint 35 cùng Giám khảo cao cấp Julian! Trong 6 lượt đối thoại sát hạch trực tiếp này, bạn trình bày quan điểm chiến lược, đối chiếu số liệu, ứng biến trước phản biện bất ngờ và giữ trọn phong thái C1 điềm tĩnh.',
        en: 'Welcome to the Checkpoint 35 capstone with Senior Assessor Julian! Across 6 live turns, deliver persuasive pacing, contrastive emphasis, structured impromptu answers, and poised self-repair.',
      },
      vocab: [
        {
          en: 'eloquence',
          ipa: '/ˈel.ə.kwəns/',
          vi: 'khả năng diễn đạt lưu loát, giàu sức thuyết phục và tinh tế tự nhiên',
          example: 'True C1 eloquence unites clear structure, deliberate timing, and authentic warmth.',
          exampleVi: 'Sự hùng biện chuẩn C1 đích thực kết hợp cấu trúc sáng rõ, nhịp thời gian có chủ đích và sự ấm áp chân thành.',
        },
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'sự bình tĩnh làm chủ bản thân dưới mọi câu hỏi sát hạch',
          example: 'Assessor scores reward composure during repairs just as highly as rich vocabulary.',
          exampleVi: 'Thang điểm sát hạch đánh giá cao sự điềm tĩnh khi tự sửa lỗi ngang bằng với vốn từ phong phú.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng thực lập luận bằng ví dụ và dẫn chứng cụ thể',
          example: 'Substantiate your strategic stance quickly before moving into caveats.',
          exampleVi: 'Hãy chứng thực nhanh lập trường chiến lược của bạn trước khi chuyển sang các lưu ý ngoại lệ.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'cân chỉnh chính xác mức độ khẳng định, nhịp độ và trọng âm theo ngữ cảnh',
          example: 'Skilled speakers calibrate both certainty and tempo to match the stakes of the room.',
          exampleVi: 'Người nói thành thạo biết cân chỉnh cả mức độ chắc chắn lẫn tốc độ nói sao cho khớp với tầm quan trọng của cuộc họp.',
        },
      ],
      patterns: [
        {
          en: 'By uniting [eloquence] with calm [composure], you [substantiate] each claim cleanly and [calibrate] your delivery to C1 mastery.',
          vi: 'Khi kết hợp [sức thuyết phục tinh tế] với sự [điềm tĩnh tự chủ], bạn [chứng thực] từng luận điểm gọn gàng và [cân chỉnh] phần trình bày đạt chuẩn C1.',
        },
      ],
      pronunciation: [
        {
          sound: 'eloquence /ˈel.ə.kwəns/ · calibrate /ˈkæl.ə.breɪt/',
          ipa: '/ˈel.ə.kwəns · ˈkæl.ə.breɪt/',
          tip: {
            vi: 'Nhấn âm đầu EL trong "eloquence" và âm đầu KAL trong "calibrate".',
            en: 'Stress EL in "eloquence" and KAL in "calibrate."',
          },
          example: 'eloquence · composure · substantiate · calibrate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Welcome to Checkpoint 35. First, pitch why mentorship still matters in an AI-assisted workplace—watch your pacing.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Thank you, Julian. Why do teams stall even with faster tools? — Because speed without judgment multiplies mistakes.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Strong opening pause! Now make the trade-off unmistakable—are you against AI automation?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Not against AUTOMATION—against neglecting MENTORSHIP. I frame this around two pillars: faster execution and deeper judgment.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Wait—earlier you mentioned cutting training days from twelve to—was it six or two?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Six—or rather, let me clarify cleanly: six structured coaching hours replaced two passive lecture days, leaving lasting clarity, higher trust, and measurable ROI.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt sát hạch Checkpoint 35 cùng Giám khảo Julian và tự đánh giá năng lực Nghe–Nói C1 từ Tuần 377 đến Tuần 385.',
          en: 'Complete all 6 Checkpoint 35 capstone turns with Julian and complete your Weeks 377–385 self-assessment.',
        },
      ],
      voicePromptEn: 'Blending eloquence with composure lets me substantiate arguments and calibrate C1 delivery under real pressure.',
      voicePromptVi: 'Kết hợp sức thuyết phục tinh tế với sự điềm tĩnh giúp tôi chứng thực lập luận và cân chỉnh phần trình bày chuẩn C1 dưới áp lực thực tế.',
      nextDayTeaser: {
        vi: 'Tuần 387: Chặng C1 tiếp theo—Thương lượng chiến lược & Diễn giải tài liệu học thuật phức tạp!',
        en: 'Week 387: Next C1 Block—Strategic Negotiation & Academic Synthesis!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên sát hạch Nghe–Nói C1 Checkpoint 35 cùng Giám khảo Julian: tổng hợp toàn bộ kỹ năng Tuần 377–385.',
          en: 'Checkpoint 35 live C1 Listening & Speaking evaluation with Assessor Julian.',
        },
        partnerName: 'Julian',
        learnerRole: 'Thí sinh sát hạch C1 (C1 Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let us begin Checkpoint 35. Give me a compelling TED-style hook on why silent thinking time makes teams faster.',
            vi: 'Ta bắt đầu Checkpoint 35 nhé. Hãy cho tôi một câu mở đầu kiểu TED đầy sức hút giải thích vì sao khoảng thời gian suy nghĩ tĩnh lặng giúp đội ngũ nhanh hơn.',
          },
          {
            speaker: 'learner',
            en: 'How many decisions did your team rush this week only to redo on Friday? — Silent prep cuts rework by eliminating hasty assumptions.',
            vi: 'Tuần này nhóm bạn đã vội vàng ra bao nhiêu quyết định để rồi phải làm lại vào thứ Sáu? — Sự chuẩn bị tĩnh lặng giảm việc làm lại nhờ loại bỏ những giả định vội vã.',
            hint: {
              vi: 'Đặt câu hỏi mở, dừng 2 giây rồi hạ nhịp giải thích.',
              en: 'Open with a question, hold a 2-second beat, and land calmly.',
            },
          },
          {
            speaker: 'partner',
            en: 'Nice pause. Now someone objects that quiet prep slows urgent product launches—use contrastive stress to frame your roadmap.',
            vi: 'Khoảng lặng tốt đấy. Giờ có người phản biện rằng chuẩn bị tĩnh sẽ làm chậm các đợt ra mắt gấp—hãy dùng trọng âm đối chiếu để vạch lộ trình.',
          },
          {
            speaker: 'learner',
            en: 'We are not trading AWAY speed—we are trading CHAOS for clarity, along two pillars: upfront alignment and clean execution.',
            vi: 'Chúng ta không đánh đổi TỐC ĐỘ—chúng ta đang đổi sự HỖN LOẠN lấy sự rõ ràng, qua hai trụ cột: đồng bộ từ đầu và thực thi gọn gàng.',
            hint: {
              vi: 'Nhấn đối chiếu "SPEED vs. CHAOS" và nêu rõ lộ trình 2 trụ cột.',
              en: 'Contrast "SPEED" vs. "CHAOS" and state your two-pillar roadmap.',
            },
          },
          {
            speaker: 'partner',
            en: 'Good—and to keep you on your toes, substantiate pillar one, watch out for any slip, and land a crisp close.',
            vi: 'Tốt—và để thử phản xạ, bạn hãy chứng thực trụ cột một, lưu ý tự sửa nếu cần và khép lại thật gọn sắc.',
          },
          {
            speaker: 'learner',
            en: 'In our Q2 sprint, a fifteen-minute written brief saved—or rather, let me clarify: saved four hours of circular calls. To bookend cleanly, pausing early means calmer teams, sharper launches, and lasting momentum.',
            vi: 'Ở chặng quý 2, một bản tóm tắt mười lăm phút đã tiết kiệm—hay nói rõ hơn: tiết kiệm bốn giờ họp vòng vo. Để khép lại vòng lặp, dừng sớm một nhịp mang lại đội ngũ điềm tĩnh hơn, màn ra mắt sắc nét hơn và đà tiến bền lâu.',
            hint: {
              vi: 'Kết hợp dẫn chứng cụ thể, "or rather, let me clarify", bộ ba lên-lên-xuống và vòng lặp mở–kết.',
              en: 'Combine concrete proof, "or rather, let me clarify," an up-up-down triad, and a bookend close.',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_382_TO_386: LessonDay[] = [
  ...WEEK_382,
  ...WEEK_383,
  ...WEEK_384,
  ...WEEK_385,
  ...WEEK_386,
];
