import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_337 = buildWeekLessons({
  weekNumber: 337,
  level: 'Level B2→C1',
  weekTitleVi: 'Truyền thông đại chúng, Thuật toán & Phân cực thông tin',
  weekTitleEn: 'Media Ecosystems, Algorithms & Polarization',
  days: [
    {
      dayNumber: 1,
      slug: 'algorithmic-curation-attention-economy',
      title: {
        vi: 'Thuật toán chọn lọc nội dung & Nền kinh tế chú ý',
        en: 'Algorithmic Curation & the Attention Economy',
      },
      subtitle: {
        vi: 'algorithmic curation, attention economy, engagement metrics, amplify',
        en: 'Explain how recommendation feeds decide what billions see daily',
      },
      goal: {
        vi: 'Phân tích cách thuật toán tối ưu hóa thời gian giữ chân người dùng và định hình luồng thông tin đại chúng ở trình độ C1.',
        en: 'Analyze how recommendation algorithms optimize for retention and reshape public information flows at C1 level.',
      },
      intro: {
        vi: 'Mỗi bảng tin bạn lướt qua đều không hề ngẫu nhiên: đằng sau đó là nền kinh tế chú ý, nơi từng giây dừng lại của người dùng được quy đổi thành doanh thu. Tuần 337 mở đầu bằng bộ từ vựng sắc bén để giải mã cơ chế thuật toán.',
        en: 'Nothing on a modern feed appears by accident. Behind every scroll lies the attention economy, where human focus is harvested and monetized. Week 337 begins with precise C1 vocabulary to dissect algorithmic feeds.',
      },
      vocab: [
        {
          en: 'algorithmic curation',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk kjʊˈreɪ.ʃən/',
          vi: 'sự chọn lọc và sắp xếp nội dung bằng thuật toán',
          example: 'Algorithmic curation prioritizes posts that trigger immediate reactions over nuanced reporting.',
          exampleVi: 'Sự chọn lọc bằng thuật toán ưu tiên các bài đăng gây phản ứng tức thì hơn là bài tường thuật giàu sắc thái.',
        },
        {
          en: 'attention economy',
          ipa: '/əˈten.ʃən ɪˈkɑː.nə.mi/',
          vi: 'nền kinh tế chú ý (coi sự tập trung của con người là tài nguyên khan hiếm)',
          example: 'In the attention economy, platforms compete fiercely for every spare second of user focus.',
          exampleVi: 'Trong nền kinh tế chú ý, các nền tảng cạnh tranh quyết liệt cho từng giây tập trung rảnh rỗi của người dùng.',
        },
        {
          en: 'engagement metrics',
          ipa: '/ɪnˈɡeɪdʒ.mənt ˈmet.rɪks/',
          vi: 'chỉ số tương tác (lượt thích, bình luận, chia sẻ, thời gian xem)',
          example: 'Optimizing purely for engagement metrics often rewards provocative content rather than accuracy.',
          exampleVi: 'Việc tối ưu hóa thuần túy cho chỉ số tương tác thường ưu ái nội dung khiêu khích hơn tính chính xác.',
        },
        {
          en: 'amplify',
          ipa: '/ˈæm.plə.faɪ/',
          vi: 'khuếch đại, đẩy mạnh độ phủ sóng của thông điệp',
          example: 'Recommendation engines can amplify fringe claims into mainstream debates within hours.',
          exampleVi: 'Các công cụ gợi ý có thể khuếch đại những tuyên bố bên lề thành cuộc tranh luận chính thống chỉ trong vài giờ.',
        },
      ],
      patterns: [
        {
          en: 'Because the [attention economy] rewards [engagement metrics], [algorithmic curation] tends to [amplify] emotionally charged posts.',
          vi: 'Vì [nền kinh tế chú ý] ưu tiên [chỉ số tương tác], [thuật toán chọn lọc] có xu hướng [khuếch đại] các bài đăng giàu cảm xúc mạnh.',
          note: {
            vi: 'Cấu trúc "Because X rewards Y, Z tends to..." rất hiệu quả khi giải thích động cơ hệ thống.',
            en: 'A crisp systemic cause-and-effect frame for explaining platform incentives.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'algorithmic /ˌæl.ɡəˈrɪð.mɪk/ · curation /kjʊˈreɪ.ʃən/',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk · kjʊˈreɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm RITH trong "algorithmic" với âm /ð/ rung nhẹ, và nhấn RAY trong "curation".',
            en: 'Stress RITH in "algorithmic" with a voiced /ð/, and stress RAY in "curation".',
          },
          example: 'algorithmic · curation · amplify',
        },
      ],
      audioLines: [
        'Modern digital feeds rarely mirror objective importance; instead, they reflect algorithmic curation.',
        'Driven by the attention economy, platforms measure success through relentless engagement metrics.',
        'Whenever a post sparks fierce debate, automated systems amplify it to millions of additional screens.',
        'Understanding these invisible incentives is the first step toward regaining control of our media diet.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, lặp lại rõ trọng âm của "algorithmic" và "curation", rồi thu âm 1 nhận xét về thuật toán gợi ý video bạn thường gặp.',
          en: 'Listen to the 4 lines, match the stress on "algorithmic" and "curation", and record one observation about a video recommendation feed you use.',
        },
      ],
      voicePromptEn: 'In the attention economy, algorithmic curation chases engagement metrics and ends up amplifying divisive voices.',
      voicePromptVi: 'Trong nền kinh tế chú ý, thuật toán chọn lọc chạy theo chỉ số tương tác và vô tình khuếch đại những tiếng nói gây chia rẽ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Buồng vang thông tin (Echo Chambers), Bong bóng lọc & Bài kiểm tra nghe hiểu!',
        en: 'Day 2: Echo chambers, filter bubbles, and a C1 listening comprehension check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'echo-chambers-filter-bubbles',
      title: {
        vi: 'Buồng vang thông tin & Sự phân cực ý thức hệ',
        en: 'Echo Chambers, Filter Bubbles & Polarization',
      },
      subtitle: {
        vi: 'echo chamber, filter bubble, ideological polarization, insulate',
        en: 'Diagnose how personalized feeds isolate audiences from opposing views',
      },
      goal: {
        vi: 'Nghe hiểu và phân biệt rõ cơ chế của buồng vang thông tin với bong bóng lọc thuật toán.',
        en: 'Comprehend and distinguish social echo chambers from algorithmic filter bubbles.',
      },
      intro: {
        vi: 'Khi mọi người chỉ nhìn thấy tin tức củng cố niềm tin sẵn có, khoảng cách đối thoại xã hội ngày càng nới rộng. Hôm nay bạn luyện nghe sâu về phân cực thông tin và làm bài trắc nghiệm 3 câu.',
        en: 'When citizens only encounter viewpoints that mirror their own, democratic dialogue fractures. Today sharpens your C1 listening on polarization with a 3-item comprehension quiz.',
      },
      vocab: [
        {
          en: 'echo chamber',
          ipa: '/ˈek.oʊ ˌtʃeɪm.bɚ/',
          vi: 'buồng vang thông tin (môi trường nơi cùng một quan điểm được lặp lại và củng cố liên tục)',
          example: 'Online forums can turn into echo chambers where dissent is swiftly dismissed.',
          exampleVi: 'Các diễn đàn trực tuyến có thể biến thành buồng vang thông tin, nơi ý kiến trái chiều nhanh chóng bị bác bỏ.',
        },
        {
          en: 'filter bubble',
          ipa: '/ˈfɪl.tɚ ˌbʌb.əl/',
          vi: 'bong bóng lọc (trạng thái chỉ tiếp cận thông tin do thuật toán cá nhân hóa chọn sẵn)',
          example: 'Personalized search results trap readers inside a filter bubble without their realizing it.',
          exampleVi: 'Kết quả tìm kiếm cá nhân hóa giam người đọc trong một bong bóng lọc mà họ không hề hay biết.',
        },
        {
          en: 'ideological polarization',
          ipa: '/ˌaɪ.di.əˈlɑː.dʒɪ.kəl ˌpoʊ.lɚ.əˈzeɪ.ʃən/',
          vi: 'sự phân cực ý thức hệ (các nhóm xã hội bị kéo về hai cực đối lập)',
          example: 'Rising ideological polarization makes compromise on public policy increasingly rare.',
          exampleVi: 'Sự phân cực ý thức hệ gia tăng khiến sự thỏa hiệp về chính sách công ngày càng hiếm hoi.',
        },
        {
          en: 'insulate',
          ipa: '/ˈɪn.sə.leɪt/',
          vi: 'cách ly, bao bọc tách biệt khỏi tác động bên ngoài',
          example: 'Curated timelines insulate subscribers from uncomfortable counterarguments.',
          exampleVi: 'Dòng thời gian được chọn lọc cách ly người theo dõi khỏi những lập luận phản bác khó nghe.',
        },
      ],
      patterns: [
        {
          en: 'Once a [filter bubble] [insulates] users inside an [echo chamber], [ideological polarization] accelerates rapidly.',
          vi: 'Một khi [bong bóng lọc] [cách ly] người dùng bên trong [buồng vang thông tin], [sự phân cực ý thức hệ] sẽ tăng tốc nhanh chóng.',
        },
      ],
      pronunciation: [
        {
          sound: 'ideological /ˌaɪ.di.əˈlɑː.dʒɪ.kəl/ · polarization /ˌpoʊ.lɚ.əˈzeɪ.ʃən/',
          ipa: '/ˌaɪ.di.əˈlɑː.dʒɪ.kəl · ˌpoʊ.lɚ.əˈzeɪ.ʃən/',
          tip: {
            vi: 'Đọc "ideological" nhấn âm LOG (eye-dee-uh-LAH-ji-kuhl), và nhấn ZAY trong "polarization".',
            en: 'Stress LOG in "ideological" (eye-dee-uh-LAH-ji-kuhl) and ZAY in "polarization".',
          },
          example: 'ideological · polarization · insulate',
        },
      ],
      audioLines: [
        'A filter bubble quietly removes unfamiliar perspectives from your search and social feeds.',
        'An echo chamber goes further: social peers actively reinforce shared beliefs and mock outsiders.',
        'Together, these forces insulate citizens from nuance and accelerate ideological polarization.',
        'Stepping outside curated comfort requires deliberate exposure to thoughtful opposing analysis.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi kiểm tra hiểu bài và tóm tắt lại sự khác nhau giữa "filter bubble" và "echo chamber".',
          en: 'Listen carefully, complete the 3-item quiz, and summarize aloud the difference between a filter bubble and an echo chamber.',
        },
      ],
      voicePromptEn: 'Filter bubbles insulate us algorithmically, while echo chambers deepen ideological polarization socially.',
      voicePromptVi: 'Bong bóng lọc cách ly chúng ta bằng thuật toán, còn buồng vang thông tin khoét sâu phân cực ý thức hệ về mặt xã hội.',
      nextDayTeaser: {
        vi: 'Ngày 3: Cơ chế lan truyền phẫn nộ (Moral Outrage) & Bẫy giật tít!',
        en: 'Day 3: Moral outrage, sensationalism, and the mechanics of virality!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ từng nhận định về buồng vang thông tin và chọn đáp án đúng nhất.',
          en: 'Listen closely to each statement on media polarization and choose the best answer.',
        },
        items: [
          {
            id: 'w337-d2-q1',
            audioText: 'Unlike a purely algorithmic filter bubble, an echo chamber relies on social reinforcement among like-minded peers.',
            question: {
              vi: 'Điểm khác biệt chính của "echo chamber" so với "filter bubble" theo đoạn nghe là gì?',
              en: 'According to the clip, what distinguishes an echo chamber from a filter bubble?',
            },
            options: [
              'It blocks all news websites permanently',
              'It depends on social reinforcement among like-minded peers',
              'It only occurs on print newspapers',
              'It removes advertising from social platforms',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe nêu rõ buồng vang thông tin dựa vào sự củng cố lẫn nhau về mặt xã hội giữa những người cùng quan điểm.',
              en: 'The speaker explains that an echo chamber relies on social reinforcement among like-minded peers.',
            },
          },
          {
            id: 'w337-d2-q2',
            audioText: 'When feeds insulate users from counterarguments, mild disagreement quickly hardens into ideological polarization.',
            question: {
              vi: 'Điều gì xảy ra khi bảng tin cách ly người dùng khỏi các lập luận phản bác?',
              en: 'What happens when feeds insulate users from counterarguments?',
            },
            options: [
              'People lose interest in reading online',
              'Mild disagreement hardens into ideological polarization',
              'Algorithms switch to chronological sorting',
              'Users immediately verify every headline',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự bất đồng nhẹ nhanh chóng cứng rắn thành phân cực ý thức hệ khi người dùng bị cách ly khỏi ý kiến phản biện.',
              en: 'Mild disagreement hardens into ideological polarization when counterarguments are filtered out.',
            },
          },
          {
            id: 'w337-d2-q3',
            audioText: 'Seeking out credible critics rather than caricatures is the most practical antidote to living in an echo chamber.',
            question: {
              vi: 'Giải pháp thực tế được nhắc tới để thoát khỏi buồng vang thông tin là gì?',
              en: 'What practical antidote to echo chambers does the speaker recommend?',
            },
            options: [
              'Deleting every digital device at home',
              'Reading only anonymous comment sections',
              'Engaging with credible critics instead of caricatures',
              'Sharing posts without reading the body text',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Người nói khuyên nên chủ động tiếp cận những nhà phê bình đáng tin cậy thay vì các phiên bản bị bóp méo.',
              en: 'The speaker recommends seeking out credible critics rather than caricatures.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'viral-outrage-clickbait-dynamics',
      title: {
        vi: 'Cơ chế lan truyền phẫn nộ & Văn hóa giật tít',
        en: 'Moral Outrage, Sensationalism & Virality',
      },
      subtitle: {
        vi: 'moral outrage, sensationalize, clickbait, virality',
        en: 'Explain why anger travels faster than nuance across social networks',
      },
      goal: {
        vi: 'Phân tích mối liên hệ giữa cảm xúc phẫn nộ đạo đức, lối đưa tin giật gân và tốc độ lan truyền trên mạng.',
        en: 'Analyze why moral outrage and sensationalized headlines drive rapid online virality.',
      },
      intro: {
        vi: 'Nghiên cứu truyền thông cho thấy bài đăng khơi gợi phẫn nộ đạo đức thường được chia sẻ nhanh hơn hẳn tin tức bình ổn. Hôm nay bạn học cách bình luận hiện tượng này bằng ngôn ngữ chuẩn C1.',
        en: 'Media research consistently finds that moral outrage outperforms calm analysis online. Today builds C1 precision for critiquing sensationalism and virality.',
      },
      vocab: [
        {
          en: 'moral outrage',
          ipa: '/ˈmɔːr.əl ˈaʊt.reɪdʒ/',
          vi: 'sự phẫn nộ mang tính đạo đức',
          example: 'Commentators often monetize moral outrage by framing routine disputes as existential crises.',
          exampleVi: 'Các nhà bình luận thường kiếm tiền từ sự phẫn nộ đạo đức bằng cách đóng khung tranh cãi thường nhật thành khủng hoảng sống còn.',
        },
        {
          en: 'sensationalize',
          ipa: '/senˈseɪ.ʃən.ə.laɪz/',
          vi: 'thổi phồng giật gân hóa sự việc để câu khách',
          example: 'Tabloid outlets routinely sensationalize preliminary scientific findings for clicks.',
          exampleVi: 'Các tờ báo lá cải thường xuyên giật gân hóa những kết quả khoa học sơ bộ để câu lượt nhấp.',
        },
        {
          en: 'clickbait',
          ipa: '/ˈklɪk.beɪt/',
          vi: 'nội dung mồi nhử giật tít câu view',
          example: 'Misleading clickbait erodes reader patience even when the underlying article is solid.',
          exampleVi: 'Tiêu đề câu view gây hiểu lầm làm bào mòn sự kiên nhẫn của độc giả ngay cả khi nội dung bên trong khá tốt.',
        },
        {
          en: 'virality',
          ipa: '/vaɪˈræl.ə.t̬i/',
          vi: 'tính lan truyền nhanh chóng trên mạng',
          example: 'Chasing virality can push serious publications toward shallow hot takes.',
          exampleVi: 'Chạy theo tính lan truyền có thể đẩy các ấn phẩm nghiêm túc trượt sang những bình luận nông nổi.',
        },
      ],
      patterns: [
        {
          en: 'Outlets that [sensationalize] headlines rely on [clickbait] and [moral outrage] as shortcuts to [virality].',
          vi: 'Những kênh [giật gân hóa] tiêu đề thường dựa vào [mồi nhử câu view] và [sự phẫn nộ đạo đức] như lối tắt tới [độ lan truyền].',
        },
      ],
      pronunciation: [
        {
          sound: 'sensationalize /senˈseɪ.ʃən.ə.laɪz/ · virality /vaɪˈræl.ə.t̬i/',
          ipa: '/senˈseɪ.ʃən.ə.laɪz · vaɪˈræl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm SAY trong "sensationalize" và RAL trong "virality" (vy-RAL-uh-tee).',
            en: 'Stress SAY in "sensationalize" and RAL in "virality" (vy-RAL-uh-tee).',
          },
          example: 'sensationalize · virality · outrage',
        },
      ],
      audioLines: [
        'Calm context rarely sparks instant shares, whereas moral outrage travels across feeds at breakneck speed.',
        'To capture fleeting clicks, some publishers sensationalize minor quotes into dramatic clickbait headlines.',
        'Once virality becomes the primary goal, nuance is usually the very first casualty.',
        'Discerning readers pause whenever a headline seems engineered purely to provoke anger.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu mẫu giữ nhịp nhấn rõ ở "sensationalize" và "virality", rồi kể lại 1 tiêu đề giật gân bạn từng gặp và cách đặt lại tiêu đề trung thực hơn.',
          en: 'Read the 4 lines emphasizing "sensationalize" and "virality", then reframe one clickbait headline you saw into an accurate title.',
        },
      ],
      voicePromptEn: 'Chasing virality by sensationalizing minor disputes turns clickbait and moral outrage into a business model.',
      voicePromptVi: 'Chạy theo độ lan truyền bằng cách giật gân hóa tranh cãi nhỏ biến tin câu view và phẫn nộ đạo đức thành mô hình kinh doanh.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tin giả có chủ đích (Disinformation) & Truyền thông tổng hợp bằng AI!',
        en: 'Day 4: Disinformation, synthetic media, and how fabricated clips erode trust!',
      },
    },
    {
      dayNumber: 4,
      slug: 'misinformation-disinformation-synthetic-media',
      title: {
        vi: 'Tin giả có chủ đích & Truyền thông tổng hợp (Synthetic Media)',
        en: 'Disinformation, Deepfakes & Eroding Public Trust',
      },
      subtitle: {
        vi: 'disinformation, synthetic media, fabricated, erode trust',
        en: 'Distinguish honest error from coordinated deception in the AI era',
      },
      goal: {
        vi: 'Phân biệt chính xác tin sai lệch vô ý (misinformation) với thông tin sai sự thật có chủ đích (disinformation) và rủi ro truyền thông tổng hợp.',
        en: 'Distinguish accidental error from deliberate disinformation and analyze how synthetic media threatens trust.',
      },
      intro: {
        vi: 'Trong kỷ nguyên AI tạo sinh, ranh giới giữa hình ảnh thật và nội dung dàn dựng ngày càng mờ nhạt. Hôm nay bạn nắm vững bộ thuật ngữ chuẩn xác để thảo luận về khủng hoảng niềm tin truyền thông.',
        en: 'In the age of generative AI, distinguishing authentic footage from manipulated media grows harder every month. Today equips you with exact C1 language for analyzing disinformation.',
      },
      vocab: [
        {
          en: 'disinformation',
          ipa: '/ˌdɪs.ɪn.fɚˈmeɪ.ʃən/',
          vi: 'thông tin sai sự thật được phát tán có chủ đích để đánh lừa',
          example: 'Unlike accidental misinformation, disinformation is deliberately crafted to deceive audiences.',
          exampleVi: 'Khác với tin sai vô ý, thông tin sai có chủ đích được tạo ra một cách tính toán để đánh lừa công chúng.',
        },
        {
          en: 'synthetic media',
          ipa: '/sɪnˈθet̬.ɪk ˈmiː.di.ə/',
          vi: 'truyền thông tổng hợp (âm thanh, hình ảnh, video do AI tạo hoặc chỉnh sửa)',
          example: 'Hyper-realistic synthetic media complicates visual verification during breaking news.',
          exampleVi: 'Truyền thông tổng hợp siêu chân thực khiến việc kiểm chứng hình ảnh trong tin nóng trở nên phức tạp.',
        },
        {
          en: 'fabricated',
          ipa: '/ˈfæb.rə.keɪ.t̬ɪd/',
          vi: 'bị bịa đặt, dàn dựng hoàn toàn không có thật',
          example: 'Fact-checkers exposed the leaked memo as a completely fabricated document.',
          exampleVi: 'Các chuyên gia kiểm chứng sự thật đã vạch trần bản ghi nhớ bị rò rỉ là tài liệu bịa đặt hoàn toàn.',
        },
        {
          en: 'erode trust',
          ipa: '/ɪˈroʊd trʌst/',
          vi: 'làm xói mòn niềm tin',
          example: 'Repeated exposure to manipulated clips can erode trust in even legitimate journalism.',
          exampleVi: 'Việc tiếp xúc lặp đi lặp lại với các đoạn video bị cắt ghép có thể làm xói mòn niềm tin ngay cả vào báo chí chính thống.',
        },
      ],
      patterns: [
        {
          en: 'Coordinated [disinformation] using [fabricated] quotes and [synthetic media] does more than mislead—it steadily [erodes trust] in shared facts.',
          vi: '[Thông tin sai có chủ đích] sử dụng trích dẫn [bịa đặt] và [truyền thông tổng hợp] không chỉ gây hiểu lầm—nó còn dần [xói mòn niềm tin] vào sự thật chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthetic /sɪnˈθet̬.ɪk/ · fabricated /ˈfæb.rə.keɪ.t̬ɪd/',
          ipa: '/sɪnˈθet̬.ɪk · ˈfæb.rə.keɪ.t̬ɪd/',
          tip: {
            vi: 'Đặt nhẹ đầu lưỡi giữa hai răng cho âm /θ/ trong "synthetic" và nhấn âm đầu FAB trong "fabricated".',
            en: 'Place your tongue lightly between your teeth for /θ/ in "synthetic" and stress FAB in "fabricated".',
          },
          example: 'synthetic · fabricated · disinformation',
        },
      ],
      audioLines: [
        'Misinformation happens when someone shares an honest mistake; disinformation is a deliberate campaign.',
        'Advances in synthetic media now allow bad actors to clone voices and stage fabricated events.',
        'The deeper danger is not merely that people believe lies, but that they begin doubting genuine proof.',
        'Over time, cynical doubt can erode trust in institutions that societies rely on to function.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng lời của bạn sự khác biệt giữa "misinformation" và "disinformation".',
          en: 'Listen to the 4 lines and explain in your own words how misinformation differs from disinformation.',
        },
      ],
      voicePromptEn: 'Fabricated stories and convincing synthetic media fuel disinformation campaigns that steadily erode public trust.',
      voicePromptVi: 'Những câu chuyện bịa đặt và truyền thông tổng hợp tinh vi tiếp tay cho chiến dịch sai lệch có chủ đích, làm xói mòn niềm tin công chúng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Năng lực đọc hiểu truyền thông (Media Literacy) & Kỹ thuật đọc ngang (Lateral Reading)!',
        en: 'Day 5: Media literacy, lateral reading, and source provenance!',
      },
    },
    {
      dayNumber: 5,
      slug: 'media-literacy-lateral-reading',
      title: {
        vi: 'Năng lực đọc hiểu truyền thông & Kiểm chứng chéo (Lateral Reading)',
        en: 'Media Literacy & Lateral Reading Strategies',
      },
      subtitle: {
        vi: 'media literacy, lateral reading, provenance, scrutinize',
        en: 'Verify claims across external sources before accepting or sharing',
      },
      goal: {
        vi: 'Trình bày phương pháp đọc ngang (lateral reading) và truy xuất nguồn gốc thông tin một cách thuyết phục ở trình độ C1.',
        en: 'Articulate practical verification habits—including lateral reading and provenance checks—at C1 level.',
      },
      intro: {
        vi: 'Các chuyên gia kiểm chứng không đọc một trang web từ trên xuống dưới quá lâu—họ mở ngay tab mới để đối chiếu chéo (lateral reading). Hôm nay bạn tổng hợp kỹ năng phòng vệ thông tin.',
        en: 'Professional fact-checkers rarely trust a webpage by staring at its layout; they open new tabs immediately to practice lateral reading. Today synthesizes active media literacy.',
      },
      vocab: [
        {
          en: 'media literacy',
          ipa: '/ˈmiː.di.ə ˈlɪt̬.ɚ.ə.si/',
          vi: 'năng lực tiếp nhận, phân tích và đánh giá thông tin truyền thông',
          example: 'Teaching media literacy in high school helps students question slickly packaged propaganda.',
          exampleVi: 'Giảng dạy năng lực đọc hiểu truyền thông ở bậc trung học giúp học sinh biết đặt câu hỏi trước các nội dung tuyên truyền hào nhoáng.',
        },
        {
          en: 'lateral reading',
          ipa: '/ˈlæt̬.ɚ.əl ˈriː.dɪŋ/',
          vi: 'kỹ thuật đọc ngang (mở nguồn khác để kiểm tra độ tin cậy của trang đang xem)',
          example: 'Instead of trusting an unfamiliar site’s About page, practice lateral reading across independent outlets.',
          exampleVi: 'Thay vì tin trang Giới thiệu của một website lạ, hãy thực hành đọc ngang qua các kênh độc lập.',
        },
        {
          en: 'provenance',
          ipa: '/ˈprɑː.və.nəns/',
          vi: 'nguồn gốc xuất xứ và lịch sử lưu truyền của tài liệu/hình ảnh',
          example: 'Before reposting a dramatic photo, journalists trace its provenance back to the original photographer.',
          exampleVi: 'Trước khi đăng lại một bức ảnh gây chấn động, nhà báo truy xuất nguồn gốc về tận nhiếp ảnh gia ban đầu.',
        },
        {
          en: 'scrutinize',
          ipa: '/ˈskruː.tən.aɪz/',
          vi: 'soi xét, kiểm tra kỹ lưỡng từng chi tiết',
          example: 'Informed citizens scrutinize anonymous claims before amplifying them to their networks.',
          exampleVi: 'Công dân hiểu biết soi xét kỹ các tuyên bố ẩn danh trước khi khuếch đại chúng lên mạng lưới của mình.',
        },
      ],
      patterns: [
        {
          en: 'Strong [media literacy] means applying [lateral reading] to check a claim’s [provenance] and [scrutinize] hidden incentives.',
          vi: '[Năng lực truyền thông] vững vàng nghĩa là áp dụng [đọc ngang] để kiểm tra [nguồn gốc] thông tin và [soi xét kỹ] động cơ ẩn phía sau.',
        },
      ],
      pronunciation: [
        {
          sound: 'provenance /ˈprɑː.və.nəns/ · scrutinize /ˈskruː.tən.aɪz/',
          ipa: '/ˈprɑː.və.nəns · ˈskruː.tən.aɪz/',
          tip: {
            vi: 'Nhấn âm đầu PROV trong "provenance" (PRAH-vuh-nuhns) và SKRU trong "scrutinize".',
            en: 'Stress PROV in "provenance" (PRAH-vuh-nuhns) and SKRU in "scrutinize".',
          },
          example: 'provenance · scrutinize · lateral reading',
        },
      ],
      audioLines: [
        'True media literacy is less about memorizing facts and more about knowing how to verify them rapidly.',
        'Through lateral reading, you leave a suspicious page immediately to see what reputable sources say about it.',
        'Checking the provenance of a viral video often reveals that old footage has been recycled out of context.',
        'When readers scrutinize claims before sharing, algorithmic misinformation loses much of its momentum.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm một đoạn nói ngắn 45 giây hướng dẫn bạn bè 3 bước kiểm chứng một tin nóng.',
          en: 'Listen to the 4 lines and record a 45-second tip explaining 3 practical steps to verify breaking news.',
        },
      ],
      voicePromptEn: 'Practicing lateral reading lets us verify provenance, scrutinize shaky claims, and strengthen media literacy.',
      voicePromptVi: 'Thực hành đọc ngang giúp ta kiểm chứng nguồn gốc, soi xét các tuyên bố thiếu cơ sở và nâng cao năng lực truyền thông.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—Phản biện nhanh các tình huống thuật toán & tin sai lệch!',
        en: 'Day 6: Speed Drill—rapid C1 responses on algorithms and polarization!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week337-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Thuật toán, Phân cực & Kiểm chứng tin',
        en: 'Speed Drill: Algorithms, Polarization & Media Literacy',
      },
      subtitle: {
        vi: 'feedback loop, partisan, unverified, algorithmic bias',
        en: 'Diagnose media dynamics aloud within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ mạch lạc trong 8 giây trước các tình huống thảo luận về thiên kiến thuật toán và phân cực xã hội.',
        en: 'Respond incisively within 8 seconds to prompts on algorithmic bias, partisan framing, and verification.',
      },
      intro: {
        vi: 'Đến lúc kiểm tra phản xạ C1 cho Tuần 337! Nghe 3 tình huống truyền thông thực tế và bật ra câu trả lời súc tích trong vòng 8 giây.',
        en: 'Time for Week 337 Speed Drill! Hear 3 real-world media scenarios and deliver crisp, analytical C1 responses within 8 seconds.',
      },
      vocab: [
        {
          en: 'feedback loop',
          ipa: '/ˈfiːd.bæk luːp/',
          vi: 'vòng lặp phản hồi (hệ quả quay lại khuếch đại chính nguyên nhân ban đầu)',
          example: 'Clicks train the recommendation engine, creating a self-reinforcing feedback loop.',
          exampleVi: 'Các cú nhấp chuột huấn luyện công cụ gợi ý, tạo nên một vòng lặp phản hồi tự củng cố.',
        },
        {
          en: 'partisan',
          ipa: '/ˈpɑːr.t̬ə.zən/',
          vi: 'thiên vị phe phái, mang tính đảng phái rõ rệt',
          example: 'Partisan commentary often substitutes tribal loyalty for fair-minded analysis.',
          exampleVi: 'Bình luận thiên vị phe phái thường đặt lòng trung thành phe nhóm lên trên phân tích công tâm.',
        },
        {
          en: 'unverified',
          ipa: '/ʌnˈver.ə.faɪd/',
          vi: 'chưa được kiểm chứng, chưa xác thực',
          example: 'Reputable editors refuse to publish unverified rumors from anonymous accounts.',
          exampleVi: 'Các biên tập viên uy tín từ chối đăng tải tin đồn chưa được kiểm chứng từ tài khoản ẩn danh.',
        },
        {
          en: 'algorithmic bias',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk ˈbaɪ.əs/',
          vi: 'thiên kiến thuật toán (sự thiên lệch hệ thống do dữ liệu hoặc thiết kế mô hình)',
          example: 'Auditors uncovered algorithmic bias that downranked local civic news in favor of outrage clips.',
          exampleVi: 'Các kiểm toán viên phát hiện thiên kiến thuật toán hạ xếp hạng tin cộng đồng để ưu tiên video gây phẫn nộ.',
        },
      ],
      patterns: [
        {
          en: 'When [unverified] claims enter a [partisan] [feedback loop], [algorithmic bias] can turn local rumors into national polarization.',
          vi: 'Khi thông tin [chưa kiểm chứng] lọt vào [vòng lặp phản hồi] [thiên vị phe phái], [thiên kiến thuật toán] có thể biến tin đồn thành phân cực diện rộng.',
        },
      ],
      pronunciation: [
        {
          sound: 'partisan /ˈpɑːr.t̬ə.zən/ · unverified /ʌnˈver.ə.faɪd/',
          ipa: '/ˈpɑːr.t̬ə.zən · ʌnˈver.ə.faɪd/',
          tip: {
            vi: 'Đọc "partisan" là PAR-tuh-zuhn (âm cuối /zən/, không đọc /sæn/).',
            en: 'Pronounce "partisan" as PAR-tuh-zuhn with /zən/ at the end, not /sæn/.',
          },
          example: 'partisan · unverified · feedback loop',
        },
      ],
      audioLines: [
        'Clicking on one angry clip trains your feed into a tighter feedback loop.',
        'Before reacting to partisan outrage, ask whether the underlying claim remains unverified.',
        'Independent audits help expose algorithmic bias hidden inside opaque ranking systems.',
        'Sharp C1 speakers name the mechanism clearly in one focused sentence.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill trong 8 giây/câu; ở lượt thứ hai hãy cố dùng đúng từ khóa gợi ý mà không nhìn đáp án mẫu.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each; on round two, hit the target terms without checking the sample.',
        },
      ],
      voicePromptEn: 'Breaking out of a partisan feedback loop starts with refusing to share unverified, outraged claims.',
      voicePromptVi: 'Thoát khỏi vòng lặp phản hồi phe phái bắt đầu từ việc từ chối chia sẻ những tuyên bố phẫn nộ chưa được kiểm chứng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai tọa đàm—Thảo luận giải pháp minh bạch thuật toán cùng chuyên gia chính sách!',
        en: 'Day 7: Role-play a policy panel on algorithmic transparency and civic discourse!',
      },
      speedDrill: [
        {
          id: 'w337-sd1',
          promptEn: 'A friend wonders why their feed only shows angry posts from one political side. Explain the mechanism concisely.',
          promptVi: 'Một người bạn thắc mắc vì sao bảng tin chỉ toàn bài giận dữ từ một phía. Hãy giải thích cơ chế thật súc tích.',
          sampleAnswerEn: 'Engagement metrics create a feedback loop where algorithmic curation amplifies moral outrage and traps you in an echo chamber.',
          sampleAnswerVi: 'Chỉ số tương tác tạo ra vòng lặp phản hồi, nơi thuật toán khuếch đại phẫn nộ đạo đức và giữ bạn trong buồng vang thông tin.',
          targetSeconds: 8,
        },
        {
          id: 'w337-sd2',
          promptEn: 'Someone forwards a shocking screenshot from an unknown blog and asks if it is true. What habit do you advise?',
          promptVi: 'Ai đó chuyển tiếp ảnh chụp màn hình gây sốc từ blog lạ và hỏi có thật không. Bạn khuyên thói quen gì?',
          sampleAnswerEn: 'Treat it as unverified until you practice lateral reading and trace its provenance across credible independent outlets.',
          sampleAnswerVi: 'Hãy xem đó là tin chưa kiểm chứng cho tới khi bạn đọc ngang và truy xuất nguồn gốc qua các kênh độc lập uy tín.',
          targetSeconds: 8,
        },
        {
          id: 'w337-sd3',
          promptEn: 'Why is coordinated disinformation using synthetic media dangerous even when most viewers realize some clips are fake?',
          promptVi: 'Vì sao chiến dịch tin giả dùng truyền thông tổng hợp vẫn nguy hiểm ngay cả khi nhiều người biết có video giả?',
          sampleAnswerEn: 'Because fabricated clips erode trust in authentic evidence, leaving citizens cynical and vulnerable to partisan narratives.',
          sampleAnswerVi: 'Vì video dàn dựng làm xói mòn niềm tin vào bằng chứng thật, khiến công chúng hoài nghi và dễ bị dẫn dắt bởi diễn ngôn phe phái.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week337-media-panel-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm minh bạch thuật toán & Đối thoại công dân',
        en: 'Role-Play: Platform Transparency & Civic Discourse Panel',
      },
      subtitle: {
        vi: 'transparency, content moderation, de-escalate, civic discourse',
        en: '6-turn policy panel dialogue with Moderator Marcus',
      },
      goal: {
        vi: 'Vận dụng trọn vẹn từ vựng Tuần 337 để đề xuất giải pháp cân bằng giữa tự do biểu đạt, kiểm duyệt nội dung và minh bạch thuật toán.',
        en: 'Synthesize Week 337 concepts in a live policy panel balancing free expression, moderation, and algorithmic transparency.',
      },
      intro: {
        vi: 'Bạn được mời tham gia tọa đàm công nghệ cùng điều phối viên Marcus về chủ đề cải cách thuật toán mạng xã hội. Hãy trình bày lập luận sắc sảo, cân bằng và đầy sức thuyết phục!',
        en: 'You are a panelist joining moderator Marcus to debate social platform reform. Deliver balanced, articulate C1 arguments on polarization and transparency.',
      },
      vocab: [
        {
          en: 'transparency',
          ipa: '/trænsˈper.ən.si/',
          vi: 'tính minh bạch, công khai rõ ràng quy trình',
          example: 'Meaningful transparency requires independent researchers to inspect how ranking algorithms operate.',
          exampleVi: 'Tính minh bạch thực chất đòi hỏi giới nghiên cứu độc lập được kiểm tra cách thuật toán xếp hạng vận hành.',
        },
        {
          en: 'content moderation',
          ipa: '/ˈkɑːn.tent ˌmɑː.dəˈreɪ.ʃən/',
          vi: 'kiểm duyệt nội dung trên nền tảng số',
          example: 'Effective content moderation must distinguish legitimate satire from coordinated disinformation.',
          exampleVi: 'Kiểm duyệt nội dung hiệu quả phải phân biệt được châm biếm hợp lệ với chiến dịch tung tin giả có phối hợp.',
        },
        {
          en: 'de-escalate',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          vi: 'hạ nhiệt, làm dịu mức độ căng thẳng leo thang',
          example: 'Simple design friction, like prompting users to read links first, can de-escalate impulsive sharing.',
          exampleVi: 'Ma sát thiết kế đơn giản như nhắc người dùng đọc bài trước khi chia sẻ có thể hạ nhiệt việc phát tán bốc đồng.',
        },
        {
          en: 'civic discourse',
          ipa: '/ˈsɪv.ɪk ˈdɪs.kɔːrs/',
          vi: 'diễn ngôn công dân, sự trao đổi văn minh về các vấn đề xã hội',
          example: 'Healthy civic discourse depends on citizens disagreeing fiercely without dehumanizing one another.',
          exampleVi: 'Diễn ngôn công dân lành mạnh phụ thuộc vào việc công dân có thể tranh luận gay gắt mà không hạ thấp nhân phẩm nhau.',
        },
      ],
      patterns: [
        {
          en: 'Rather than heavy-handed [content moderation], algorithmic [transparency] and design nudges can [de-escalate] outrage and restore [civic discourse].',
          vi: 'Thay vì [kiểm duyệt nội dung] nặng tay, [tính minh bạch] thuật toán và điều chỉnh thiết kế có thể [hạ nhiệt] phẫn nộ và khôi phục [diễn ngôn công dân].',
        },
      ],
      pronunciation: [
        {
          sound: 'transparency /trænsˈper.ən.si/ · discourse /ˈdɪs.kɔːrs/',
          ipa: '/trænsˈper.ən.si · ˈdɪs.kɔːrs/',
          tip: {
            vi: 'Nhấn âm PER trong "transparency" và âm đầu DIS trong danh từ "discourse".',
            en: 'Stress PER in "transparency" and the first syllable DIS in the noun "discourse".',
          },
          example: 'transparency · de-escalate · civic discourse',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Welcome to the panel. Can social platforms curb polarization without censoring legitimate debate?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—start by changing ranking incentives so algorithmic curation stops rewarding moral outrage.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Critics say engagement metrics merely reflect human nature. Why blame the software?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Human curiosity is real, yet opaque feedback loops actively amplify hostility and trap users in filter bubbles.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'So what concrete reform would protect civic discourse faster than aggressive content moderation?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Mandate algorithmic transparency, label synthetic media clearly, and add friction to de-escalate impulsive reposting.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại tọa đàm cùng Marcus, rồi tự nói 1 phút đề xuất giải pháp cải thiện hệ sinh thái truyền thông.',
          en: 'Complete all 6 panel turns with Marcus, then deliver a 1-minute closing statement on reforming media ecosystems.',
        },
      ],
      voicePromptEn: 'Algorithmic transparency and thoughtful design friction de-escalate outrage far better than heavy-handed censorship.',
      voicePromptVi: 'Tính minh bạch thuật toán và ma sát thiết kế hợp lý giúp hạ nhiệt phẫn nộ hiệu quả hơn hẳn việc kiểm duyệt nặng tay.',
      nextDayTeaser: {
        vi: 'Tuần 338: Báo chí điều tra & Chuẩn mực tự do thông tin!',
        en: 'Week 338: Investigative Journalism & Press Standards!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm công nghệ cùng điều phối viên Marcus bàn về giải pháp giảm phân cực và minh bạch thuật toán.',
          en: 'Live tech-policy panel with moderator Marcus on curbing polarization and boosting transparency.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Chuyên gia truyền thông số (Media Policy Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for joining us. If polarization is driven by human psychology, why hold recommendation algorithms responsible?',
            vi: 'Cảm ơn bạn đã tham gia. Nếu sự phân cực bắt nguồn từ tâm lý con người, vì sao lại quy trách nhiệm cho thuật toán gợi ý?',
          },
          {
            speaker: 'learner',
            en: 'Psychology plays a role, yet algorithmic curation optimizes engagement metrics that actively amplify moral outrage and deepen filter bubbles.',
            vi: 'Tâm lý có góp phần, nhưng thuật toán chọn lọc tối ưu hóa chỉ số tương tác, chủ động khuếch đại phẫn nộ đạo đức và khoét sâu bong bóng lọc.',
            hint: {
              vi: 'Dùng "algorithmic curation", "engagement metrics", "moral outrage" và "filter bubbles".',
              en: 'Use "algorithmic curation", "engagement metrics", "moral outrage", and "filter bubbles".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point. Still, wouldn’t stricter content moderation risk silencing minority opinions or political satire?',
            vi: 'Ý xác đáng. Dù vậy, kiểm duyệt nội dung chặt hơn chẳng phải sẽ có nguy cơ bóp nghẹt ý kiến thiểu số hoặc châm biếm chính trị sao?',
          },
          {
            speaker: 'learner',
            en: 'Heavy-handed takedowns are risky, which is why we should pair targeted disinformation labels with subtle design nudges that de-escalate impulsive sharing.',
            vi: 'Việc gỡ bài mạnh tay rất rủi ro, nên ta cần kết hợp gắn nhãn tin giả có mục tiêu với các gợi nhắc thiết kế tinh tế giúp hạ nhiệt việc chia sẻ bốc đồng.',
            hint: {
              vi: 'Nhắc tới "disinformation" và "de-escalate".',
              en: 'Mention "disinformation" and "de-escalate".',
            },
          },
          {
            speaker: 'partner',
            en: 'What single policy could restore public confidence in online information without weakening free expression?',
            vi: 'Chính sách đơn lẻ nào có thể khôi phục niềm tin công chúng vào thông tin mạng mà không làm suy yếu tự do biểu đạt?',
          },
          {
            speaker: 'learner',
            en: 'Mandate independent audits for algorithmic transparency and invest in lateral reading media literacy so civic discourse can recover.',
            vi: 'Hãy bắt buộc kiểm toán độc lập để đảm bảo minh bạch thuật toán và đầu tư vào năng lực đọc ngang giúp diễn ngôn công dân phục hồi.',
            hint: {
              vi: 'Kết hợp "transparency", "lateral reading", "media literacy" và "civic discourse".',
              en: 'Combine "transparency", "lateral reading", "media literacy", and "civic discourse".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_338 = buildWeekLessons({
  weekNumber: 338,
  level: 'Level B2→C1',
  weekTitleVi: 'Báo chí điều tra & Tự do thông tin',
  weekTitleEn: 'Investigative Journalism & Press Standards',
  days: [
    {
      dayNumber: 1,
      slug: 'editorial-independence-fourth-estate',
      title: {
        vi: 'Độc lập biên tập & Vai trò quyền lực thứ tư',
        en: 'Editorial Independence & the Fourth Estate',
      },
      subtitle: {
        vi: 'editorial independence, fourth estate, watchdog, accountability',
        en: 'Articulate why an autonomous press underpins public accountability',
      },
      goal: {
        vi: 'Trình bày vai trò giám sát quyền lực của báo chí độc lập bằng thuật ngữ chuẩn xác trình độ C1.',
        en: 'Articulate the democratic watchdog role of an independent press using precise C1 terminology.',
      },
      intro: {
        vi: 'Báo chí điều tra không chỉ đưa tin nhanh nhất, mà còn phanh phui những góc khuất ảnh hưởng tới lợi ích chung. Tuần 338 đưa bạn vào hậu trường tòa soạn với các chuẩn mực nghề báo nghiêm ngặt.',
        en: 'Investigative journalism is not about being first to break gossip—it is about holding power to account. Week 338 steps inside the newsroom to explore press standards and ethics.',
      },
      vocab: [
        {
          en: 'editorial independence',
          ipa: '/ˌed.ɪˈtɔːr.i.əl ˌɪn.dɪˈpen.dəns/',
          vi: 'tính độc lập biên tập (tòa soạn tự quyết nội dung không bị chi phối bởi chủ sở hữu hay nhà tài trợ)',
          example: 'Credible newsrooms maintain a strict firewall protecting editorial independence from advertisers.',
          exampleVi: 'Các tòa soạn uy tín duy trì bức tường lửa nghiêm ngặt bảo vệ tính độc lập biên tập khỏi nhà quảng cáo.',
        },
        {
          en: 'fourth estate',
          ipa: '/fɔːrθ ɪˈsteɪt/',
          vi: 'quyền lực thứ tư (chỉ vai trò giám sát xã hội của báo chí độc lập)',
          example: 'As the fourth estate, investigative reporters scrutinize institutions that other branches overlook.',
          exampleVi: 'Với tư cách quyền lực thứ tư, phóng viên điều tra giám sát những thiết chế mà các nhánh quyền lực khác bỏ sót.',
        },
        {
          en: 'watchdog',
          ipa: '/ˈwɑːtʃ.dɔːɡ/',
          vi: 'cơ quan/người giám sát, canh giữ chuẩn mực công cộng',
          example: 'Local newspapers serve as vital watchdogs over municipal budgets and zoning boards.',
          exampleVi: 'Báo chí địa phương đóng vai trò cơ quan giám sát thiết yếu đối với ngân sách đô thị và hội đồng quy hoạch.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình trước công chúng',
          example: 'Without rigorous reporting, financial misconduct often escapes public accountability.',
          exampleVi: 'Thiếu các phóng sự điều tra chặt chẽ, sai phạm tài chính thường thoát khỏi trách nhiệm giải trình trước công chúng.',
        },
      ],
      patterns: [
        {
          en: 'Protecting [editorial independence] enables the [fourth estate] to act as a fearless [watchdog] that enforces public [accountability].',
          vi: 'Bảo vệ [tính độc lập biên tập] giúp [quyền lực thứ tư] đóng vai trò [người giám sát] không ngại va chạm nhằm thực thi [trách nhiệm giải trình].',
        },
      ],
      pronunciation: [
        {
          sound: 'editorial /ˌed.ɪˈtɔːr.i.əl/ · accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/ˌed.ɪˈtɔːr.i.əl · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TOR trong "editorial" và BIL trong "accountability".',
            en: 'Stress TOR in "editorial" and BIL in "accountability".',
          },
          example: 'editorial · watchdog · accountability',
        },
      ],
      audioLines: [
        'In democratic societies, the press is often called the fourth estate because it checks institutional power.',
        'That watchdog function collapses whenever commercial sponsors dictate coverage behind closed doors.',
        'True editorial independence ensures reporters follow evidence even when it embarrasses major advertisers.',
        'At its finest, investigative journalism converts hidden facts into lasting public accountability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm câu trả lời cho câu hỏi: Vì sao tòa soạn cần tách bạch giữa phòng kinh doanh quảng cáo và ban biên tập?',
          en: 'Listen to the 4 lines and record your answer: Why must newsrooms separate advertising sales from editorial decisions?',
        },
      ],
      voicePromptEn: 'Editorial independence allows the fourth estate to serve as a credible watchdog for public accountability.',
      voicePromptVi: 'Tính độc lập biên tập cho phép quyền lực thứ tư đóng vai trò người giám sát đáng tin cậy vì trách nhiệm giải trình công khai.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kiểm chứng nguồn tin (Corroboration), Người tố giác & Bài kiểm tra nghe!',
        en: 'Day 2: Source verification, whistleblowers, and a newsroom listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'source-verification-corroboration',
      title: {
        vi: 'Kiểm chứng nguồn tin & Nguyên tắc đối chiếu đa chiều',
        en: 'Source Verification & Independent Corroboration',
      },
      subtitle: {
        vi: 'corroborate, whistleblower, off the record, attribution',
        en: 'Understand how investigative reporters protect sources without sacrificing rigor',
      },
      goal: {
        vi: 'Nghe hiểu và giải thích quy tắc đối chiếu chéo (corroboration), làm việc với người tố giác và quy ước trích dẫn nguồn.',
        en: 'Comprehend and explain multi-source corroboration, whistleblower protection, and attribution rules.',
      },
      intro: {
        vi: 'Một nguồn tin đơn lẻ—dù có sức nặng đến đâu—hiếm khi đủ để đưa lên trang nhất. Hôm nay bạn luyện nghe quy trình kiểm chứng nguồn tin chuẩn mực và làm bài quiz 3 câu.',
        en: 'A single tip—no matter how explosive—rarely meets publication standards. Today examines corroboration, anonymous attribution, and includes a 3-item listening check.',
      },
      vocab: [
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'chứng thực chéo, củng cố bằng bằng chứng độc lập khác',
          example: 'Editors required two independent documents to corroborate the insider’s testimony.',
          exampleVi: 'Các biên tập viên yêu cầu hai tài liệu độc lập để chứng thực chéo lời khai của người trong cuộc.',
        },
        {
          en: 'whistleblower',
          ipa: '/ˈwɪs.əlˌbloʊ.ɚ/',
          vi: 'người tố giác sai phạm nội bộ',
          example: 'The whistleblower risked her career by exposing unsafe testing shortcuts.',
          exampleVi: 'Người tố giác đã đánh cược sự nghiệp khi phanh phui việc cắt xén quy trình kiểm định an toàn.',
        },
        {
          en: 'off the record',
          ipa: '/ɔːf ðə ˈrek.ɚd/',
          vi: 'trao đổi không được phép trích dẫn công khai',
          example: 'Officials often speak candidly off the record before agreeing to a formal interview.',
          exampleVi: 'Giới chức thường nói thẳng thắn ở chế độ không ghi danh trích dẫn trước khi nhận trả lời phỏng vấn chính thức.',
        },
        {
          en: 'attribution',
          ipa: '/ˌæt.rəˈbjuː.ʃən/',
          vi: 'sự ghi rõ nguồn gốc, trích dẫn đích danh người cung cấp thông tin',
          example: 'Clear attribution lets readers judge the credibility and motive of every quoted claim.',
          exampleVi: 'Sự trích dẫn rõ nguồn giúp độc giả tự đánh giá độ tin cậy và động cơ của mọi phát ngôn được dẫn lại.',
        },
      ],
      patterns: [
        {
          en: 'Even when a [whistleblower] shares leads [off the record], reporters must [corroborate] every detail and provide transparent [attribution].',
          vi: 'Ngay cả khi [người tố giác] cung cấp manh mối [không trích dẫn công khai], phóng viên vẫn phải [chứng thực chéo] mọi chi tiết và [dẫn nguồn] minh bạch.',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · attribution /ˌæt.rəˈbjuː.ʃən/',
          ipa: '/kəˈrɑː.bə.reɪt · ˌæt.rəˈbjuː.ʃən/',
          tip: {
            vi: 'Nhấn âm ROB trong "corroborate" (kuh-RAH-buh-rayt) và BYU trong "attribution".',
            en: 'Stress ROB in "corroborate" (kuh-RAH-buh-rayt) and BYU in "attribution".',
          },
          example: 'corroborate · whistleblower · attribution',
        },
      ],
      audioLines: [
        'Investigative stories often begin with a courageous whistleblower leaking internal concerns.',
        'Yet seasoned reporters treat off-the-record tips strictly as starting maps, never finished proof.',
        'Before going to print, they corroborate assertions using invoices, emails, or separate witnesses.',
        'Transparent attribution then shows readers why each verified fact deserves their confidence.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, làm 3 câu trắc nghiệm hiểu bài và nhắc lại quy tắc "hai nguồn độc lập" bằng tiếng Anh.',
          en: 'Listen, complete the 3-question quiz, and restate the two-source corroboration rule aloud.',
        },
      ],
      voicePromptEn: 'Off-the-record tips from a whistleblower still require independent documents to corroborate facts and clear attribution.',
      voicePromptVi: 'Manh mối không ghi danh từ người tố giác vẫn đòi hỏi tài liệu độc lập để chứng thực chéo và quy tắc dẫn nguồn rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Lợi ích công cộng (Public Interest), Xung đột lợi ích & Ranh giới phỉ báng!',
        en: 'Day 3: Public interest, conflicts of interest, and defamation guardrails!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các trao đổi nghiệp vụ báo chí và chọn phương án đúng nhất.',
          en: 'Listen to the journalism briefings and select the most accurate option.',
        },
        items: [
          {
            id: 'w338-d2-q1',
            audioText: 'An off-the-record tip helps orient an investigation, but it cannot stand alone as publishable evidence.',
            question: {
              vi: 'Thông tin "off the record" có vai trò gì trong quá trình điều tra?',
              en: 'What role does an off-the-record tip play in an investigation?',
            },
            options: [
              'It replaces the need for documents',
              'It helps guide the inquiry, but cannot stand alone in print',
              'It must be published immediately with full names',
              'It legally exempts outlets from fact-checking',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nguồn tin "off the record" chỉ giúp định hướng điều tra chứ không thể đứng một mình làm bằng chứng đăng báo.',
              en: 'It helps orient the investigation, but cannot stand alone as publishable proof.',
            },
          },
          {
            id: 'w338-d2-q2',
            audioText: 'To corroborate a whistleblower’s account, editors demand independent records or separate witnesses with direct knowledge.',
            question: {
              vi: 'Để chứng thực chéo (corroborate) lời kể của người tố giác, ban biên tập yêu cầu điều gì?',
              en: 'What do editors require to corroborate a whistleblower’s account?',
            },
            options: [
              'Social media polls supporting the claim',
              'Independent records or separate knowledgeable witnesses',
              'Permission from the accused company’s PR team',
              'Sensational headlines to attract readers',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Họ đòi hỏi hồ sơ độc lập hoặc nhân chứng riêng biệt có hiểu biết trực tiếp về sự việc.',
              en: 'Editors demand independent records or separate witnesses with direct knowledge.',
            },
          },
          {
            id: 'w338-d2-q3',
            audioText: 'Even when granting anonymity to protect someone’s safety, careful attribution explains what basis the source has to know.',
            question: {
              vi: 'Khi buộc phải giấu danh tính nguồn tin để bảo vệ an toàn, quy tắc dẫn nguồn chuẩn mực làm gì?',
              en: 'When granting anonymity for safety, what does careful attribution still explain?',
            },
            options: [
              'Why the source has a reliable basis to know the facts',
              'How much money the newsroom paid for the leak',
              'Which competing newspaper rejected the story',
              'Whether the reporter personally likes the source',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Cách dẫn nguồn chuẩn mực vẫn giải thích cơ sở vì sao nguồn tin đó nắm được thông tin xác thực.',
              en: 'Careful attribution explains what basis the source has to know the facts.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'public-interest-conflict-of-interest',
      title: {
        vi: 'Lợi ích công cộng, Xung đột lợi ích & Ranh giới pháp lý',
        en: 'Public Interest, Conflicts of Interest & Defamation',
      },
      subtitle: {
        vi: 'public interest, conflict of interest, disclose, defamation',
        en: 'Balance bold reporting against privacy boundaries and libel law',
      },
      goal: {
        vi: 'Phân biệt rõ "điều công chúng tò mò" với "lợi ích công cộng chính đáng", đồng thời nêu cách xử lý xung đột lợi ích.',
        en: 'Distinguish genuine public interest from idle curiosity while explaining disclosure and defamation safeguards.',
      },
      intro: {
        vi: 'Không phải bí mật nào của người nổi tiếng cũng đáng đăng báo: báo chí chuẩn mực đặt câu hỏi liệu thông tin đó có phục vụ lợi ích công cộng (public interest) hay không. Hôm nay ta học ranh giới đạo đức và pháp lý này.',
        en: 'Not every private scandal justifies exposure: ethical newsrooms ask whether publication serves the genuine public interest. Today covers conflicts of interest, disclosure, and defamation boundaries.',
      },
      vocab: [
        {
          en: 'public interest',
          ipa: '/ˈpʌb.lɪk ˈɪn.trəst/',
          vi: 'lợi ích công cộng (lợi ích thiết thực đối với sức khỏe, an toàn và quyền lợi của cộng đồng)',
          example: 'Exposing unsafe drinking water clearly serves the public interest, whereas private gossip does not.',
          exampleVi: 'Phanh phui nguồn nước uống mất an toàn rõ ràng phục vụ lợi ích công cộng, còn chuyện đời tư tầm phào thì không.',
        },
        {
          en: 'conflict of interest',
          ipa: '/ˈkɑːn.flɪkt əv ˈɪn.trəst/',
          vi: 'xung đột lợi ích (quyền lợi cá nhân/tài chính có nguy cơ làm lệch đánh giá khách quan)',
          example: 'A tech columnist holding shares in a startup she reviews faces an obvious conflict of interest.',
          exampleVi: 'Một cây bút công nghệ nắm giữ cổ phần ở công ty khởi nghiệp mà mình đánh giá đang đối mặt với xung đột lợi ích rõ ràng.',
        },
        {
          en: 'disclose',
          ipa: '/dɪˈskloʊz/',
          vi: 'công khai, minh bạch hóa thông tin liên quan',
          example: 'News organizations routinely disclose ownership ties whenever reporting on parent companies.',
          exampleVi: 'Các tổ chức báo chí thường công khai mối liên hệ sở hữu bất cứ khi nào đưa tin về công ty mẹ.',
        },
        {
          en: 'defamation',
          ipa: '/ˌdef.əˈmeɪ.ʃən/',
          vi: 'hành vi phỉ báng, bôi nhọ danh dự bằng thông tin sai sự thật',
          example: 'Thorough pre-publication legal review protects outlets against costly defamation lawsuits.',
          exampleVi: 'Việc rà soát pháp lý kỹ lưỡng trước khi xuất bản giúp tòa soạn tránh những vụ kiện phỉ báng tốn kém.',
        },
      ],
      patterns: [
        {
          en: 'To serve the [public interest] without risking [defamation], journalists must verify claims rigidly and [disclose] any potential [conflict of interest].',
          vi: 'Để phụng sự [lợi ích công cộng] mà không vướng rủi ro [phỉ báng], nhà báo phải kiểm chứng chặt chẽ và [công khai] mọi [xung đột lợi ích] tiềm ẩn.',
        },
      ],
      pronunciation: [
        {
          sound: 'disclose /dɪˈskloʊz/ · defamation /ˌdef.əˈmeɪ.ʃən/',
          ipa: '/dɪˈskloʊz · ˌdef.əˈmeɪ.ʃən/',
          tip: {
            vi: 'Đọc "disclose" kết thúc bằng âm /z/ rung rõ, và nhấn MAY trong "defamation".',
            en: 'End "disclose" with a clear voiced /z/, and stress MAY in "defamation".',
          },
          example: 'disclose · defamation · public interest',
        },
      ],
      audioLines: [
        'Genuine public interest means citizens need the information to protect their health, rights, or resources.',
        'By contrast, invading personal privacy merely to boost traffic crosses an ethical line.',
        'Reporters also recuse themselves or disclose any financial tie that creates a conflict of interest.',
        'Finally, disciplined fact-checking separates hard-hitting truth from reckless defamation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ về tình huống phóng viên cần công khai (disclose) xung đột lợi ích.',
          en: 'Listen to the 4 lines and give one spoken example where a journalist must disclose a conflict of interest.',
        },
      ],
      voicePromptEn: 'Ethical reporting serves the public interest, discloses any conflict of interest, and prevents reckless defamation.',
      voicePromptVi: 'Báo chí chuẩn mực phụng sự lợi ích công cộng, công khai mọi xung đột lợi ích và phòng tránh hành vi phỉ báng liều lĩnh.',
      nextDayTeaser: {
        vi: 'Ngày 4: Quyền tiếp cận thông tin công (FOIA) & Báo chí dữ liệu!',
        en: 'Day 4: Freedom of information laws, paper trails, and data journalism!',
      },
    },
    {
      dayNumber: 4,
      slug: 'foia-data-journalism-leaks',
      title: {
        vi: 'Quyền tiếp cận thông tin công & Báo chí dữ liệu',
        en: 'Freedom of Information & Data Journalism',
      },
      subtitle: {
        vi: 'freedom of information, redacted, paper trail, data journalism',
        en: 'Discuss how reporters uncover systemic patterns in public records',
      },
      goal: {
        vi: 'Mô tả cách nhà báo dùng luật tiếp cận thông tin và phân tích dữ liệu lớn để lần theo dấu vết hồ sơ.',
        en: 'Describe how journalists leverage public-records laws and data analysis to uncover systemic patterns.',
      },
      intro: {
        vi: 'Nhiều phóng sự điều tra chấn động không đến từ nguồn tin mật mà từ hàng nghìn trang hợp đồng công khai và bảng tính dữ liệu. Hôm nay ta học ngôn ngữ của báo chí dữ liệu và hồ sơ công.',
        en: 'Many landmark investigations rely not on dramatic midnight leaks, but on public contracts and spreadsheets. Today explores freedom-of-information requests and data journalism.',
      },
      vocab: [
        {
          en: 'freedom of information',
          ipa: '/ˈfriː.dəm əv ˌɪn.fɚˈmeɪ.ʃən/',
          vi: 'quyền tự do tiếp cận thông tin công (luật cho phép công dân/báo chí yêu cầu hồ sơ nhà nước)',
          example: 'Through freedom of information filings, reporters obtained five years of inspection logs.',
          exampleVi: 'Thông qua yêu cầu theo luật tự do thông tin, phóng viên đã thu thập được năm năm nhật ký thanh tra.',
        },
        {
          en: 'redacted',
          ipa: '/rɪˈdæk.tɪd/',
          vi: 'bị bôi đen, che khuất một phần thông tin trước khi công bố',
          example: 'Key pricing clauses were heavily redacted, prompting legal appeals for fuller disclosure.',
          exampleVi: 'Các điều khoản giá then chốt bị bôi đen dày đặc, buộc tòa soạn khiếu nại pháp lý để được công khai đầy đủ hơn.',
        },
        {
          en: 'paper trail',
          ipa: '/ˈpeɪ.pɚ treɪl/',
          vi: 'dấu vết hồ sơ, chuỗi chứng từ giấy tờ/giao dịch lưu lại',
          example: 'Shell companies tried to obscure ownership, yet tax registries left an unmistakable paper trail.',
          exampleVi: 'Các công ty vỏ bọc cố che giấu quyền sở hữu, nhưng sổ đăng ký thuế vẫn để lại dấu vết hồ sơ không thể chối cãi.',
        },
        {
          en: 'data journalism',
          ipa: '/ˈdeɪ.t̬ə ˈdʒɜːr.nə.lɪ.zəm/',
          vi: 'báo chí dữ liệu (khai thác, phân tích và trực quan hóa dữ liệu để kể câu chuyện báo chí)',
          example: 'Data journalism revealed stark disparities in ambulance response times across neighborhoods.',
          exampleVi: 'Báo chí dữ liệu đã phơi bày sự chênh lệch rõ rệt về thời gian xe cấp cứu tiếp cận giữa các khu dân cư.',
        },
      ],
      patterns: [
        {
          en: 'Combining [freedom of information] requests with [data journalism] turns a scattered [paper trail]—even partially [redacted] files—into clear systemic evidence.',
          vi: 'Kết hợp yêu cầu [tự do thông tin] với [báo chí dữ liệu] biến [dấu vết hồ sơ] rời rạc—kể cả tài liệu bị [bôi đen] một phần—thành bằng chứng hệ thống rõ nét.',
        },
      ],
      pronunciation: [
        {
          sound: 'redacted /rɪˈdæk.tɪd/ · data /ˈdeɪ.t̬ə/',
          ipa: '/rɪˈdæk.tɪd · ˈdeɪ.t̬ə/',
          tip: {
            vi: 'Nhấn âm DACT trong "redacted" (ri-DAK-tid) và đọc rõ âm /t̬/ nhẹ giữa "data" theo giọng Mỹ.',
            en: 'Stress DACT in "redacted" (ri-DAK-tid) and use a light US flap /t̬/ in "data".',
          },
          example: 'redacted · paper trail · data journalism',
        },
      ],
      audioLines: [
        'Public-records laws give citizens and reporters a formal tool to request government documents.',
        'Sometimes agencies release heavily redacted pages, forcing newsrooms to challenge excessive secrecy.',
        'Even then, cross-referencing invoices and permits establishes a reliable paper trail.',
        'Modern data journalism then maps thousands of rows to show whether an incident is isolated or systemic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt bằng 2 câu cách báo chí dữ liệu chứng minh một vấn đề mang tính hệ thống.',
          en: 'Listen to the 4 lines and explain in two spoken sentences how data journalism proves a systemic pattern.',
        },
      ],
      voicePromptEn: 'Even when records arrive partially redacted, data journalism follows the paper trail to uncover systemic flaws.',
      voicePromptVi: 'Ngay cả khi hồ sơ được cung cấp bị bôi đen một phần, báo chí dữ liệu vẫn lần theo dấu vết chứng từ để phơi bày lỗi hệ thống.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đạo đức nghề báo, Quyền hồi đáp & Cải chính minh bạch!',
        en: 'Day 5: Ethical restraint, right of reply, and transparent corrections!',
      },
    },
    {
      dayNumber: 5,
      slug: 'ethical-restraint-corrections-transparency',
      title: {
        vi: 'Chuẩn mực đạo đức báo chí & Văn hóa cải chính minh bạch',
        en: 'Ethical Restraint, Right of Reply & Corrections',
      },
      subtitle: {
        vi: 'retraction, sensationalism, right of reply, credibility',
        en: 'Understand how owning mistakes protects long-term journalistic authority',
      },
      goal: {
        vi: 'Giải thích vì sao cơ chế cho phép bên liên quan phản hồi (right of reply) và cải chính công khai giúp củng cố uy tín tòa soạn.',
        en: 'Explain how fair right-of-reply practices and prompt corrections strengthen long-term press credibility.',
      },
      intro: {
        vi: 'Tòa soạn nào cũng có thể mắc sai sót, nhưng điều làm nên uy tín lâu dài chính là sự thận trọng trước khi đăng và thái độ minh bạch khi đính chính. Hôm nay ta hoàn thiện khung chuẩn mực báo chí C1.',
        en: 'No newsroom is infallible; lasting authority comes from pre-publication fairness and transparent corrections when errors occur. Today completes your C1 press-standards toolkit.',
      },
      vocab: [
        {
          en: 'retraction',
          ipa: '/rɪˈtræk.ʃən/',
          vi: 'lời rút lại bài viết/tuyên bố công khai do sai sót nghiêm trọng',
          example: 'When central evidence proved false, the magazine issued a prominent retraction and apology.',
          exampleVi: 'Khi bằng chứng cốt lõi hóa ra sai sự thật, tạp chí đã đăng thông báo rút bài và xin lỗi ở vị trí nổi bật.',
        },
        {
          en: 'sensationalism',
          ipa: '/senˈseɪ.ʃən.ə.lɪ.zəm/',
          vi: 'lối đưa tin giật gân, phóng đại cảm xúc để thu hút chú ý',
          example: 'Responsible editors resist sensationalism when reporting on sensitive public health emergencies.',
          exampleVi: 'Các biên tập viên có trách nhiệm nói không với lối đưa tin giật gân khi phản ánh các tình huống y tế nhạy cảm.',
        },
        {
          en: 'right of reply',
          ipa: '/raɪt əv rɪˈplaɪ/',
          vi: 'quyền được phản hồi, giải trình của bên bị nêu tên trong bài điều tra',
          example: 'Before publishing accusations, fair journalism grants subjects a meaningful right of reply.',
          exampleVi: 'Trước khi công bố cáo buộc, báo chí công tâm trao cho đối tượng liên quan quyền phản hồi thực chất.',
        },
        {
          en: 'credibility',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          vi: 'uy tín, độ tin cậy được tích lũy lâu dài',
          example: 'Prompt, visible corrections actually strengthen a newsroom’s credibility over time.',
          exampleVi: 'Việc cải chính kịp thời và công khai thực chất lại củng cố uy tín của tòa soạn theo thời gian.',
        },
      ],
      patterns: [
        {
          en: 'Granting a fair [right of reply] and rejecting [sensationalism] preserve [credibility], while prompt [retractions] show respect for truth.',
          vi: 'Trao [quyền phản hồi] công bằng và khước từ [lối đưa tin giật gân] giúp giữ vững [uy tín], còn [sự rút bài/cải chính] kịp thời thể hiện thái độ tôn trọng sự thật.',
        },
      ],
      pronunciation: [
        {
          sound: 'retraction /rɪˈtræk.ʃən/ · credibility /ˌkred.əˈbɪl.ə.t̬i/',
          ipa: '/rɪˈtræk.ʃən · ˌkred.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TRAC trong "retraction" và BIL trong "credibility".',
            en: 'Stress TRAC in "retraction" and BIL in "credibility".',
          },
          example: 'retraction · right of reply · credibility',
        },
      ],
      audioLines: [
        'Speed is tempting in breaking news, yet unchecked sensationalism damages public understanding.',
        'Fair investigative procedure always allows accused parties a timely right of reply before publication.',
        'If a factual mistake slips through anyway, burying a silent edit undermines trust.',
        'Issuing a clear correction or formal retraction signals integrity and protects long-term credibility.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 45 giây lý giải vì sao việc lẳng lặng sửa lỗi bài viết lại gây hại hơn cải chính công khai.',
          en: 'Listen to the 4 lines and record a 45-second explanation of why silent edits hurt credibility more than transparent corrections.',
        },
      ],
      voicePromptEn: 'Fairness requires a genuine right of reply, and owning errors through prompt corrections protects journalistic credibility.',
      voicePromptVi: 'Sự công tâm đòi hỏi quyền phản hồi thực chất, và việc nhận lỗi qua cải chính kịp thời giúp bảo vệ uy tín báo chí.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—Xử lý tình huống đạo đức tòa soạn trong 8 giây!',
        en: 'Day 6: Speed Drill—rapid newsroom ethics decisions in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week338-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Thẩm định nguồn tin & Đạo đức báo chí',
        en: 'Speed Drill: Source Vetting & Press Ethics',
      },
      subtitle: {
        vi: 'anonymous source, verify, impartiality, unsubstantiated',
        en: 'Respond decisively within 8 seconds to newsroom ethics dilemmas',
      },
      goal: {
        vi: 'Bật phản xạ giải quyết tình huống kiểm chứng nguồn tin, tính khách quan và tin đồn chưa đủ căn cứ trong 8 giây.',
        en: 'Respond swiftly within 8 seconds to dilemmas involving anonymous sources, impartiality, and unsubstantiated claims.',
      },
      intro: {
        vi: 'Giờ chạy Speed Drill cho Tuần 338! Bạn đóng vai biên tập viên trực ban, nghe 3 tình huống nhạy cảm và đưa ra quyết định chuẩn mực báo chí trong 8 giây.',
        en: 'Welcome to Week 338 Speed Drill! Imagine you are a duty editor facing 3 delicate publication calls—answer sharply in 8 seconds.',
      },
      vocab: [
        {
          en: 'anonymous source',
          ipa: '/əˈnɑː.nə.məs sɔːrs/',
          vi: 'nguồn tin ẩn danh (giấu tên để bảo vệ an toàn cho người cung cấp)',
          example: 'Editors approve an anonymous source only when the public stakes justify confidentiality.',
          exampleVi: 'Ban biên tập chỉ chấp thuận nguồn tin ẩn danh khi lợi ích công cộng đủ lớn để bảo mật danh tính.',
        },
        {
          en: 'verify',
          ipa: '/ˈver.ə.faɪ/',
          vi: 'xác minh, kiểm tra tính xác thực',
          example: 'Never publish explosive allegations until reporters verify timestamps and metadata.',
          exampleVi: 'Đừng bao giờ đăng cáo buộc chấn động trước khi phóng viên xác minh dấu thời gian và siêu dữ liệu.',
        },
        {
          en: 'impartiality',
          ipa: '/ˌɪm.pɑːr.ʃiˈæl.ə.t̬i/',
          vi: 'tính công tâm, không thiên lệch',
          example: 'Tone and word choice signal impartiality far more than blandly quoting both extremes.',
          exampleVi: 'Giọng văn và cách chọn từ thể hiện tính công tâm rõ hơn nhiều so với việc trích dẫn máy móc hai cực đối lập.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'chưa có căn cứ xác thực, thiếu bằng chứng chứng minh',
          example: 'Repeating unsubstantiated rumors in a headline still spreads falsehood.',
          exampleVi: 'Việc lặp lại tin đồn thiếu căn cứ ngay trên tiêu đề vẫn làm phát tán thông tin sai lệch.',
        },
      ],
      patterns: [
        {
          en: 'To uphold [impartiality], we must [verify] any [anonymous source] independently and withhold [unsubstantiated] claims.',
          vi: 'Để giữ vững [tính công tâm], ta phải [xác minh] độc lập mọi [nguồn tin ẩn danh] và tạm giữ lại các tuyên bố [chưa có căn cứ].',
        },
      ],
      pronunciation: [
        {
          sound: 'anonymous /əˈnɑː.nə.məs/ · impartiality /ˌɪm.pɑːr.ʃiˈæl.ə.t̬i/',
          ipa: '/əˈnɑː.nə.məs · ˌɪm.pɑːr.ʃiˈæl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm NON trong "anonymous" và AL trong "impartiality".',
            en: 'Stress NON in "anonymous" and AL in "impartiality".',
          },
          example: 'anonymous · verify · unsubstantiated',
        },
      ],
      audioLines: [
        'Relying casually on an anonymous source weakens reader trust unless necessity is clear.',
        'Every dramatic leak must be held back until reporters verify supporting records.',
        'True impartiality tests evidence rigorously instead of amplifying unsubstantiated noise.',
        'Hold the line on accuracy even when rival outlets rush to publish.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu với lập luận đạo đức báo chí rõ ràng.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each with crisp editorial reasoning.',
        },
      ],
      voicePromptEn: 'Editorial impartiality means holding back unsubstantiated rumors until we independently verify every anonymous source.',
      voicePromptVi: 'Tính công tâm biên tập nghĩa là giữ lại tin đồn chưa có căn cứ cho tới khi ta xác minh độc lập mọi nguồn tin ẩn danh.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp hội đồng biên tập—Thẩm định phóng sự điều tra trước giờ xuất bản!',
        en: 'Day 7: Role-play an editorial board review vetting an investigative story!',
      },
      speedDrill: [
        {
          id: 'w338-sd1',
          promptEn: 'A junior reporter wants to run an explosive quote from a single anonymous source because a rival blog already tweeted it. What do you say?',
          promptVi: 'Một phóng viên trẻ muốn đăng trích dẫn gây sốc từ một nguồn ẩn danh duy nhất vì một blog đối thủ đã đăng rồi. Bạn nói sao?',
          sampleAnswerEn: 'Hold the story until we independently corroborate the claim—publishing unsubstantiated rumors hurts our credibility.',
          sampleAnswerVi: 'Hãy giữ bài lại cho tới khi ta chứng thực chéo độc lập—đăng tin đồn thiếu căn cứ sẽ làm tổn hại uy tín tòa soạn.',
          targetSeconds: 8,
        },
        {
          id: 'w338-sd2',
          promptEn: 'You discover your lead reporter owns stock in a company investigated in her own draft. How must the newsroom respond?',
          promptVi: 'Bạn phát hiện phóng viên chính sở hữu cổ phiếu ở công ty cô ấy đang điều tra trong bản thảo. Tòa soạn phải xử lý thế nào?',
          sampleAnswerEn: 'Reassign the piece to protect impartiality and transparently disclose any potential conflict of interest.',
          sampleAnswerVi: 'Hãy chuyển bài cho người khác để bảo vệ tính công tâm và công khai minh bạch mọi xung đột lợi ích tiềm ẩn.',
          targetSeconds: 8,
        },
        {
          id: 'w338-sd3',
          promptEn: 'An investigator has proof of municipal waste, yet the city agency has not been asked to comment yet. What step comes next?',
          promptVi: 'Phóng viên đã có bằng chứng lãng phí ngân sách đô thị, nhưng cơ quan thành phố chưa được hỏi ý kiến. Bước tiếp theo là gì?',
          sampleAnswerEn: 'Grant the agency a fair right of reply and complete legal review against defamation before going to press.',
          sampleAnswerVi: 'Hãy trao cho cơ quan đó quyền phản hồi công bằng và hoàn tất rà soát pháp lý về phỉ báng trước khi lên trang.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week338-editorial-pitch-roleplay',
      title: {
        vi: 'Nhập vai: Họp hội đồng biên tập thẩm định phóng sự điều tra',
        en: 'Role-Play: Investigative Editorial Review Meeting',
      },
      subtitle: {
        vi: 'substantiate, vet, legal clearance, public scrutiny',
        en: '6-turn newsroom review dialogue with Chief Editor Clara',
      },
      goal: {
        vi: 'Bảo vệ phương pháp kiểm chứng và tính hợp pháp của một phóng sự điều tra trước Tổng biên tập bằng tiếng Anh C1 sắc sảo.',
        en: 'Defend investigative methodology, source vetting, and legal readiness in a 6-turn review with Chief Editor Clara.',
      },
      intro: {
        vi: 'Bạn là phóng viên điều tra đang trình bản thảo về gian lận đấu thầu hạ tầng lên Tổng biên tập Clara. Hãy chứng minh hồ sơ đủ sức đứng vững trước pháp lý và sự soi xét của công chúng!',
        en: 'You are an investigative reporter pitching a major public-procurement investigation to Chief Editor Clara. Prove your evidence withstands legal and public scrutiny.',
      },
      vocab: [
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'cung cấp bằng chứng vững chắc để chứng minh',
          example: 'Three years of customs invoices substantiate the reporter’s central finding.',
          exampleVi: 'Ba năm hóa đơn hải quan chứng minh vững chắc cho phát hiện cốt lõi của phóng viên.',
        },
        {
          en: 'vet',
          ipa: '/vet/',
          vi: 'thẩm định kỹ lưỡng độ tin cậy, lý lịch và chứng cứ',
          example: 'Senior editors vet every footnote before clearing a sensitive investigation.',
          exampleVi: 'Các biên tập viên kỳ cựu thẩm định từng chú thích nguồn trước khi thông qua một bài điều tra nhạy cảm.',
        },
        {
          en: 'legal clearance',
          ipa: '/ˈliː.ɡəl ˈklɪr.əns/',
          vi: 'sự thông qua về mặt pháp lý trước khi phát hành',
          example: 'The documentary cannot air until counsel grants formal legal clearance.',
          exampleVi: 'Bộ phim tài liệu không thể phát sóng cho tới khi bộ phận pháp lý cấp phê duyệt chính thức.',
        },
        {
          en: 'public scrutiny',
          ipa: '/ˈpʌb.lɪk ˈskruː.tə.ni/',
          vi: 'sự giám sát, soi xét chặt chẽ của dư luận công chúng',
          example: 'Emergency spending should never be shielded from democratic public scrutiny.',
          exampleVi: 'Chi tiêu khẩn cấp không bao giờ nên bị che chắn khỏi sự giám sát của công chúng.',
        },
      ],
      patterns: [
        {
          en: 'Once we [vet] the records to [substantiate] each claim and secure [legal clearance], the report will withstand [public scrutiny].',
          vi: 'Một khi ta [thẩm định] hồ sơ để [chứng minh] từng luận điểm và có [phê duyệt pháp lý], phóng sự sẽ đứng vững trước [sự soi xét của dư luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · scrutiny /ˈskruː.tə.ni/',
          ipa: '/səbˈstæn.ʃi.eɪt · ˈskruː.tə.ni/',
          tip: {
            vi: 'Nhấn âm STAN trong "substantiate" và SKRU trong "scrutiny".',
            en: 'Stress STAN in "substantiate" and SKRU in "scrutiny".',
          },
          example: 'substantiate · vet · legal clearance',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'Your draft alleges bid rigging in city bridge contracts. Can we substantiate this without relying on one whistleblower?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—freedom of information filings gave us a clear paper trail that corroborates every figure.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'What about the redacted pricing tables? Could the contractors sue us for defamation?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We matched audited tax registries against public invoices and stuck strictly to verifiable facts.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'Good. Have we offered the procurement board a fair right of reply yet?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We sent detailed questions five days ago, and once counsel signs legal clearance, the report is ready for public scrutiny.',
        },
      ],
      missionSteps: [
        {
          vi: 'Thực hiện đủ 6 lượt họp tòa soạn với Tổng biên tập Clara và thu âm phần tóm tắt tiêu chuẩn kiểm chứng của tòa soạn.',
          en: 'Complete all 6 editorial review turns with Clara and record a 1-minute summary of press verification standards.',
        },
      ],
      voicePromptEn: 'Once we vet the paper trail, grant a right of reply, and earn legal clearance, our investigation stands up to public scrutiny.',
      voicePromptVi: 'Khi đã thẩm định dấu vết hồ sơ, trao quyền phản hồi và có phê duyệt pháp lý, phóng sự điều tra sẽ đứng vững trước soi xét công luận.',
      nextDayTeaser: {
        vi: 'Tuần 339: Phê bình điện ảnh & Ngôn ngữ kể chuyện hình ảnh!',
        en: 'Week 339: Film Criticism & Visual Storytelling!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp thẩm định trước xuất bản cùng Tổng biên tập Clara cho phóng sự điều tra hợp đồng công.',
          en: 'Pre-publication investigative review with Chief Editor Clara on a public-contracts exposé.',
        },
        partnerName: 'Clara',
        learnerRole: 'Phóng viên điều tra (Investigative Reporter)',
        lines: [
          {
            speaker: 'partner',
            en: 'This bridge-contract draft is explosive, but our credibility is on the line. How solidly can we substantiate the timeline?',
            vi: 'Bản thảo về hợp đồng cầu đường này rất chấn động, nhưng uy tín tòa soạn đang đặt lên bàn cân. Ta chứng minh mốc thời gian vững tới đâu?',
          },
          {
            speaker: 'learner',
            en: 'Beyond our whistleblower’s off-the-record lead, freedom of information filings gave us a paper trail that corroborates every payment.',
            vi: 'Ngoài manh mối không ghi danh từ người tố giác, các hồ sơ theo luật tự do thông tin cho ta dấu vết chứng từ chứng thực chéo từng khoản chi.',
            hint: {
              vi: 'Kết hợp "whistleblower", "freedom of information", "paper trail" và "corroborates".',
              en: 'Include "whistleblower", "freedom of information", "paper trail", and "corroborates".',
            },
          },
          {
            speaker: 'partner',
            en: 'Several invoices came back partially redacted. How carefully did you vet the missing sections before accusing anyone?',
            vi: 'Nhiều hóa đơn trả về bị bôi đen một phần. Bạn đã thẩm định các đoạn thiếu cẩn thận tới mức nào trước khi quy kết?',
          },
          {
            speaker: 'learner',
            en: 'We cross-checked public tax records with data journalism tools and carefully avoided unsubstantiated speculation so there is zero defamation risk.',
            vi: 'Chúng tôi đối chiếu sổ thuế công khai bằng công cụ báo chí dữ liệu và tuyệt đối tránh suy đoán thiếu căn cứ để không có rủi ro phỉ báng.',
            hint: {
              vi: 'Dùng "data journalism", "unsubstantiated" và "defamation".',
              en: 'Use "data journalism", "unsubstantiated", and "defamation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart discipline. Did we grant the ministry and contractor a fair right of reply before tomorrow’s deadline?',
            vi: 'Kỷ luật tốt đấy. Chúng ta đã trao cho bộ chủ quản và nhà thầu quyền phản hồi công bằng trước hạn chót ngày mai chưa?',
          },
          {
            speaker: 'learner',
            en: 'Yes, their written responses are quoted verbatim; once we receive final legal clearance, this public-interest piece is ready for public scrutiny.',
            vi: 'Rồi ạ, phản hồi bằng văn bản của họ được trích nguyên văn; ngay khi có phê duyệt pháp lý cuối cùng, bài báo vì lợi ích công cộng này sẵn sàng đón nhận sự giám sát của dư luận.',
            hint: {
              vi: 'Dùng "legal clearance", "public interest" và "public scrutiny".',
              en: 'Combine "legal clearance", "public interest", and "public scrutiny".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_339 = buildWeekLessons({
  weekNumber: 339,
  level: 'Level B2→C1',
  weekTitleVi: 'Phê bình điện ảnh & Ngôn ngữ kể chuyện hình ảnh',
  weekTitleEn: 'Film Criticism & Visual Storytelling',
  days: [
    {
      dayNumber: 1,
      slug: 'mise-en-scene-visual-grammar',
      title: {
        vi: 'Nghệ thuật dàn cảnh (Mise-en-scène) & Ngữ pháp hình ảnh',
        en: 'Mise-en-scène & Visual Grammar in Cinema',
      },
      subtitle: {
        vi: 'mise-en-scène, framing, composition, juxtaposition',
        en: 'Read meaning from spatial arrangement before a single line is spoken',
      },
      goal: {
        vi: 'Phân tích cách đạo diễn kể chuyện bằng không gian, bố cục khung hình và phép đặt cạnh tương phản ở trình độ C1.',
        en: 'Analyze how directors convey character psychology through spatial arrangement, framing, and visual contrast.',
      },
      intro: {
        vi: 'Điện ảnh vĩ đại hiếm khi chỉ dựa vào lời thoại: vị trí nhân vật trong khung hình, đồ vật trên bàn hay khoảng trống phía sau đều mang nghĩa ngầm. Tuần 339 mở khóa ngôn ngữ phê bình điện ảnh chuẩn C1.',
        en: 'Great cinema rarely relies on dialogue alone: where a character stands, what clutters a room, and how frames collide all carry meaning. Week 339 unlocks sharp C1 film criticism.',
      },
      vocab: [
        {
          en: 'mise-en-scène',
          ipa: '/ˌmiːz.ɑːnˈsen/',
          vi: 'nghệ thuật dàn cảnh (toàn bộ yếu tố thị giác sắp đặt trong khung hình: bối cảnh, đạo cụ, trang phục, diễn xuất)',
          example: 'The cramped mise-en-scène mirrors the protagonist’s suffocating financial pressure.',
          exampleVi: 'Nghệ thuật dàn cảnh chật chội phản chiếu áp lực tài chính ngột ngạt của nhân vật chính.',
        },
        {
          en: 'framing',
          ipa: '/ˈfreɪ.mɪŋ/',
          vi: 'cách đóng khung hình (góc máy, khoảng trống và ranh giới khung ảnh)',
          example: 'Tight framing isolates the detective even inside a crowded train station.',
          exampleVi: 'Cách đóng khung hẹp cô lập viên thám tử ngay cả giữa nhà ga đông đúc.',
        },
        {
          en: 'composition',
          ipa: '/ˌkɑːm.pəˈzɪʃ.ən/',
          vi: 'bố cục thị giác trong một khung hình',
          example: 'Symmetrical composition lends the palace scenes an eerie, artificial stillness.',
          exampleVi: 'Bố cục đối xứng mang lại cho các cảnh cung điện một sự tĩnh lặng kỳ lạ và giả tạo.',
        },
        {
          en: 'juxtaposition',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          vi: 'sự đặt cạnh nhau để tạo đối chiếu hoặc tương phản ý nghĩa',
          example: 'The juxtaposition of luxury banquets with empty alleyways sharpens the film’s social critique.',
          exampleVi: 'Sự đặt cạnh nhau giữa bữa tiệc xa hoa và những con hẻm vắng làm sắc nét hơn thông điệp phê phán xã hội của phim.',
        },
      ],
      patterns: [
        {
          en: 'Through deliberate [framing] and symmetrical [composition], the [mise-en-scène] uses visual [juxtaposition] to reveal unspoken tension.',
          vi: 'Thông qua [cách đóng khung] có chủ đích và [bố cục] đối xứng, [dàn cảnh] sử dụng phép [tương phản đặt cạnh] để bộc lộ căng thẳng không lời.',
        },
      ],
      pronunciation: [
        {
          sound: 'mise-en-scène /ˌmiːz.ɑːnˈsen/ · juxtaposition /ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          ipa: '/ˌmiːz.ɑːnˈsen · ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          tip: {
            vi: 'Đọc "mise-en-scène" mượt như meez-ahn-SEN, và nhấn ZISH trong "juxtaposition".',
            en: 'Pronounce "mise-en-scène" smoothly as meez-ahn-SEN, and stress ZISH in "juxtaposition".',
          },
          example: 'mise-en-scène · composition · juxtaposition',
        },
      ],
      audioLines: [
        'Before an actor speaks, mise-en-scène already signals power, intimacy, or quiet alienation.',
        'Through careful framing, a doorway or window frame can trap a character inside their own choices.',
        'Balanced composition often creates order, while off-center angles heighten psychological unease.',
        'Above all, visual juxtaposition lets filmmakers argue ideas through images rather than speeches.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý cách phát âm "mise-en-scène", rồi mô tả 1 cảnh phim bạn nhớ chỉ bằng bố cục hình ảnh của nó.',
          en: 'Listen to the 4 lines, nail the pronunciation of "mise-en-scène", and describe one memorable film shot using framing and composition.',
        },
      ],
      voicePromptEn: 'Through tight framing and stark visual juxtaposition, the mise-en-scène communicates tension without dialogue.',
      voicePromptVi: 'Qua góc đóng khung hẹp và sự đối chiếu thị giác sắc lạnh, nghệ thuật dàn cảnh truyền tải căng thẳng mà không cần thoại.',
      nextDayTeaser: {
        vi: 'Ngày 2: Quay phim, Ánh sáng Chiaroscuro & Bảng màu cảm xúc!',
        en: 'Day 2: Cinematography, chiaroscuro lighting, and expressive color palettes!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cinematography-lighting-color-palette',
      title: {
        vi: 'Quay phim, Ánh sáng tương phản & Bảng màu cảm xúc',
        en: 'Cinematography, Lighting & Color Palette',
      },
      subtitle: {
        vi: 'cinematography, chiaroscuro, color palette, long take',
        en: 'Analyze how light, shadow, and unbroken camera movement shape mood',
      },
      goal: {
        vi: 'Nhận xét thuyết phục về kỹ thuật quay phim, tương phản sáng tối và bảng màu chủ đạo của một tác phẩm điện ảnh.',
        en: 'Critique cinematography, high-contrast lighting, color choices, and long takes with C1 nuance.',
      },
      intro: {
        vi: 'Ánh sáng và màu sắc trong điện ảnh không chỉ để "đẹp" mà để dẫn dắt cảm xúc khán giả từng giây. Hôm nay bạn bổ sung các thuật ngữ quay phim tinh tế cho bài bình luận phim.',
        en: 'Light and color in cinema do far more than decorate the screen—they sculpt emotion moment by moment. Today equips you with essential cinematography terms.',
      },
      vocab: [
        {
          en: 'cinematography',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          vi: 'nghệ thuật quay phim (ánh sáng, ống kính, chuyển động máy quay)',
          example: 'Handheld cinematography immerses viewers directly inside the chaos of the hospital ward.',
          exampleVi: 'Kỹ thuật quay cầm tay đưa khán giả đắm chìm trực tiếp vào sự hỗn loạn của khoa cấp cứu.',
        },
        {
          en: 'chiaroscuro',
          ipa: '/kiˌɑːr.əˈskjʊr.oʊ/',
          vi: 'kỹ thuật tương phản sáng–tối gắt (thường dùng trong phim noir)',
          example: 'Sharp chiaroscuro shadows cast moral ambiguity across the detective’s face.',
          exampleVi: 'Những mảng bóng tương phản sáng–tối sắc nét phủ lên gương mặt thám tử vẻ mơ hồ về đạo đức.',
        },
        {
          en: 'color palette',
          ipa: '/ˈkʌl.ɚ ˈpæl.ət/',
          vi: 'bảng màu chủ đạo của bộ phim',
          example: 'The film shifts from a desaturated winter color palette to warm golds as trust returns.',
          exampleVi: 'Bộ phim chuyển từ bảng màu mùa đông nhợt nhạt sang sắc vàng ấm áp khi niềm tin trở lại.',
        },
        {
          en: 'long take',
          ipa: '/lɔːŋ teɪk/',
          vi: 'cú máy dài liên tục không cắt cảnh',
          example: 'An unbroken four-minute long take captures the escalating panic in real time.',
          exampleVi: 'Một cú máy dài bốn phút không cắt ghép ghi lại cơn hoảng loạn leo thang theo thời gian thực.',
        },
      ],
      patterns: [
        {
          en: 'Combining moody [chiaroscuro] lighting with a restrained [color palette], the [cinematography] culminates in an unforgettable [long take].',
          vi: 'Kết hợp ánh sáng [tương phản sáng–tối] đầy tâm trạng với [bảng màu] tiết chế, phần [quay phim] đạt đỉnh cao ở một [cú máy dài] khó quên.',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography /ˌsɪn.ə.məˈtɑː.ɡrə.fi/ · chiaroscuro /kiˌɑːr.əˈskjʊr.oʊ/',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi · kiˌɑːr.əˈskjʊr.oʊ/',
          tip: {
            vi: 'Nhấn âm TOG trong "cinematography" và bắt đầu "chiaroscuro" bằng âm /k/ (kee-ah-ruh-SKYUR-oh).',
            en: 'Stress TOG in "cinematography" and start "chiaroscuro" with /k/ (kee-ah-ruh-SKYUR-oh).',
          },
          example: 'cinematography · chiaroscuro · color palette',
        },
      ],
      audioLines: [
        'Expressive cinematography turns light and shadow into silent narrators of inner conflict.',
        'Classic noir films rely on dramatic chiaroscuro to split faces between truth and concealment.',
        'Meanwhile, a disciplined color palette signals emotional shifts long before plot twists arrive.',
        'When a director sustains a continuous long take, viewers feel trapped inside the scene’s real-time pressure.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 30 giây bình luận ánh sáng hoặc bảng màu của một bộ phim bạn yêu thích.',
          en: 'Listen to the 4 lines and record a 30-second commentary on the lighting or color palette of a favorite film.',
        },
      ],
      voicePromptEn: 'Expressive cinematography pairs stark chiaroscuro shadows and a shifting color palette with a tense long take.',
      voicePromptVi: 'Nghệ thuật quay phim giàu biểu cảm kết hợp bóng đổ tương phản sáng–tối và bảng màu chuyển biến cùng cú máy dài căng thẳng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Dựng phim (Editing), Nhịp điệu & Phép dựng phim Montage!',
        en: 'Day 3: Film editing, pacing, continuity, and elliptical montage!',
      },
    },
    {
      dayNumber: 3,
      slug: 'editing-pacing-montage-theory',
      title: {
        vi: 'Dựng phim, Nhịp điệu & Ngôn ngữ Montage',
        en: 'Editing, Pacing & Elliptical Montage',
      },
      subtitle: {
        vi: 'montage, pacing, continuity, elliptical',
        en: 'Explain how cuts sculpt time, suspense, and emotional rhythm',
      },
      goal: {
        vi: 'Phân tích tác động của nhịp cắt dựng, tính liên tục và lối kể tỉnh lược thời gian trong điện ảnh.',
        en: 'Analyze how editing rhythm, continuity, and elliptical cuts compress time and drive emotional momentum.',
      },
      intro: {
        vi: 'Người ta thường nói phim được viết lại lần cuối trong phòng dựng. Một lát cắt sớm hay trễ nửa giây có thể đổi hoàn toàn nhịp thở của cảnh phim. Hôm nay ta khám phá nghệ thuật dựng phim.',
        en: 'Film theorists often say a movie is written three times—last of all in the editing room. Shifting a cut by half a second transforms suspense. Today explores editing and pacing.',
      },
      vocab: [
        {
          en: 'montage',
          ipa: '/mɑːnˈtɑːʒ/',
          vi: 'kỹ thuật dựng ghép chuỗi cảnh ngắn để nén thời gian hoặc tạo ý niệm mới',
          example: 'A brisk three-minute montage compresses a decade of shared marriage into quiet gestures.',
          exampleVi: 'Một đoạn dựng ghép nhanh ba phút nén trọn một thập kỷ hôn nhân vào những cử chỉ lặng lẽ.',
        },
        {
          en: 'pacing',
          ipa: '/ˈpeɪ.sɪŋ/',
          vi: 'nhịp điệu tiến triển nhanh–chậm của câu chuyện',
          example: 'Deliberate pacing in the opening act builds dread before the sudden mid-film escalation.',
          exampleVi: 'Nhịp điệu chậm rãi có chủ đích ở hồi mở đầu bồi đắp cảm giác bất an trước khi cao trào bất ngờ ập tới.',
        },
        {
          en: 'continuity',
          ipa: '/ˌkɑːn.təˈnuː.ə.t̬i/',
          vi: 'tính liên tục, khớp mạch về không gian–thời gian giữa các cảnh quay',
          example: 'Seamless continuity editing keeps audiences absorbed in the story rather than noticing the camera.',
          exampleVi: 'Kỹ thuật dựng nối mạch mượt mà giúp khán giả đắm chìm vào câu chuyện thay vì để ý tới máy quay.',
        },
        {
          en: 'elliptical',
          ipa: '/ɪˈlɪp.tɪ.kəl/',
          vi: 'mang tính tỉnh lược (nhảy cóc qua khoảng thời gian hoặc chi tiết thừa)',
          example: 'Elliptical cuts trust viewers to bridge missing hours through subtle clues.',
          exampleVi: 'Những lát cắt tỉnh lược tin tưởng khán giả tự nối liền khoảng thời gian bỏ qua nhờ các manh mối tinh tế.',
        },
      ],
      patterns: [
        {
          en: 'Rather than rigid [continuity], the editor uses [elliptical] cuts and a crisp [montage] to accelerate the film’s [pacing].',
          vi: 'Thay vì [tính liên tục] cứng nhắc, người dựng phim dùng các lát cắt [tỉnh lược] và đoạn [montage] gọn gàng để đẩy nhanh [nhịp điệu] phim.',
        },
      ],
      pronunciation: [
        {
          sound: 'montage /mɑːnˈtɑːʒ/ · elliptical /ɪˈlɪp.tɪ.kəl/',
          ipa: '/mɑːnˈtɑːʒ · ɪˈlɪp.tɪ.kəl/',
          tip: {
            vi: 'Kết thúc "montage" bằng âm /ʒ/ êm (mahn-TAHZH), và nhấn LIP trong "elliptical".',
            en: 'Finish "montage" with a soft /ʒ/ (mahn-TAHZH), and stress LIP in "elliptical".',
          },
          example: 'montage · pacing · elliptical',
        },
      ],
      audioLines: [
        'Invisible continuity editing guides the eye smoothly from one spatial angle to the next.',
        'Yet directors sometimes break smoothness with elliptical cuts that leap boldly across months.',
        'Well-crafted montage sequences compress transformation while sparking fresh emotional associations.',
        'Ultimately, disciplined pacing determines whether a slow drama feels hypnotic or merely sluggish.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và phân biệt bằng lời sự khác nhau giữa phim có nhịp chậm có chủ đích ("deliberate pacing") và phim lê thê ("sluggish").',
          en: 'Listen to the 4 lines and explain aloud the difference between deliberate pacing and sluggish storytelling.',
        },
      ],
      voicePromptEn: 'Through elliptical cuts and tight montage, skilled editors control pacing without sacrificing emotional continuity.',
      voicePromptVi: 'Nhờ lát cắt tỉnh lược và montage chặt chẽ, người dựng phim làm chủ nhịp điệu mà không đánh mất mạch cảm xúc liên tục.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thiết kế âm thanh (Sound Design), Nhạc chủ đề & Bài kiểm tra nghe!',
        en: 'Day 4: Diegetic sound, leitmotifs, and a C1 film-criticism listening quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'sound-design-diegetic-score',
      title: {
        vi: 'Thiết kế âm thanh, Nhạc chủ đề & Không gian thính giác',
        en: 'Sound Design, Diegetic Audio & Musical Score',
      },
      subtitle: {
        vi: 'diegetic sound, leitmotif, ambience, underscore',
        en: 'Hear how audio layers build dread, memory, and realism off-screen',
      },
      goal: {
        vi: 'Nghe hiểu và phân biệt âm thanh nội tại thế giới phim (diegetic) với nhạc nền dẫn dắt cảm xúc (underscore) ở trình độ C1.',
        en: 'Comprehend and distinguish diegetic soundscapes from non-diegetic musical underscores in film critique.',
      },
      intro: {
        vi: 'Hãy thử tắt tiếng một cảnh kinh dị và bạn sẽ thấy một nửa nỗi sợ biến mất. Âm thanh kiến tạo chiều sâu vô hình ngoài rìa khung hình. Hôm nay bạn luyện nghe chuyên sâu và làm quiz 3 câu.',
        en: 'Mute a suspense scene and half its tension vanishes. Sound builds everything audiences feel beyond the edges of the frame. Today combines audio terminology with a 3-item quiz.',
      },
      vocab: [
        {
          en: 'diegetic sound',
          ipa: '/ˌdaɪ.əˈdʒet̬.ɪk saʊnd/',
          vi: 'âm thanh nội tại (âm thanh xuất phát từ bên trong thế giới phim mà nhân vật cũng nghe thấy)',
          example: 'Replacing music with harsh diegetic sound—like ticking clocks and footsteps—heightens realism.',
          exampleVi: 'Thay nhạc bằng âm thanh nội tại sắc lạnh—như tiếng đồng hồ tích tắc và bước chân—làm tăng mạnh cảm giác chân thực.',
        },
        {
          en: 'leitmotif',
          ipa: '/ˈlaɪt.moʊˌtiːf/',
          vi: 'nét nhạc chủ đề gắn liền với một nhân vật, ký ức hay ý niệm xuyên suốt phim',
          example: 'Whenever the villain nears, a three-note cello leitmotif subtly warns the audience.',
          exampleVi: 'Mỗi khi nhân vật phản diện tới gần, nét nhạc chủ đề ba nốt cello khẽ báo hiệu cho khán giả.',
        },
        {
          en: 'ambience',
          ipa: '/ˈæm.bi.əns/',
          vi: 'âm thanh môi trường nền tạo bầu không khí cho cảnh quay',
          example: 'Distant harbor horns and rain ambience establish isolation before anyone enters the room.',
          exampleVi: 'Tiếng còi tàu cảng từ xa và âm thanh nền mưa rơi tạo cảm giác cô độc trước khi có ai bước vào phòng.',
        },
        {
          en: 'underscore',
          ipa: '/ˈʌn.dɚ.skɔːr/',
          vi: 'nhạc nền dẫn dắt cảm xúc dưới lời thoại',
          example: 'Restrained piano underscores sorrow without dictating how the viewer must weep.',
          exampleVi: 'Tiếng piano tiết chế nâng đỡ nỗi buồn một cách tinh tế mà không ép khán giả phải khóc.',
        },
      ],
      patterns: [
        {
          en: 'By weaving haunting [ambience] and [diegetic sound] beneath a recurring [leitmotif], the score can [underscore] tension subtly.',
          vi: 'Khi đan cài [âm thanh môi trường] ám ảnh và [âm thanh nội tại] bên dưới [nét nhạc chủ đề] lặp lại, phần âm nhạc có thể [nâng đỡ] căng thẳng đầy tinh tế.',
        },
      ],
      pronunciation: [
        {
          sound: 'diegetic /ˌdaɪ.əˈdʒet̬.ɪk/ · leitmotif /ˈlaɪt.moʊˌtiːf/',
          ipa: '/ˌdaɪ.əˈdʒet̬.ɪk · ˈlaɪt.moʊˌtiːf/',
          tip: {
            vi: 'Đọc "diegetic" là dye-uh-JET-ik, và "leitmotif" là LYT-moh-teef.',
            en: 'Pronounce "diegetic" as dye-uh-JET-ik and "leitmotif" as LYT-moh-teef.',
          },
          example: 'diegetic · leitmotif · ambience',
        },
      ],
      audioLines: [
        'Sound designers split cinema audio into diegetic sound inside the story and non-diegetic score.',
        'Natural ambience—from humming neon lights to wind against glass—anchors the viewer inside physical space.',
        'A recurring leitmotif ties melody to memory, echoing differently as a character matures or breaks down.',
        'The strongest composers know when to underscore a scene softly and when total silence hits hardest.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu trắc nghiệm và nhắc lại sự khác nhau giữa "diegetic sound" và "underscore".',
          en: 'Listen, complete the 3-item quiz, and distinguish diegetic sound from musical underscore aloud.',
        },
      ],
      voicePromptEn: 'Combining eerie diegetic sound and subtle ambience with a recurring leitmotif lets music underscore emotion without melodrama.',
      voicePromptVi: 'Kết hợp âm thanh nội tại rờn rợn và âm môi trường tinh tế với nét nhạc chủ đề giúp nhạc nền nâng đỡ cảm xúc mà không bị sến.',
      nextDayTeaser: {
        vi: 'Ngày 5: Thuyết tác giả (Auteur), Hàm ý & Phép ẩn dụ điện ảnh!',
        en: 'Day 5: Auteur theory, cinematic subtext, and visual allegory!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các nhận xét phê bình âm thanh điện ảnh và chọn đáp án đúng.',
          en: 'Listen to the film-sound critiques and choose the correct answer.',
        },
        items: [
          {
            id: 'w339-d4-q1',
            audioText: 'Because the radio playing in the kitchen is audible to the characters themselves, it counts as diegetic sound.',
            question: {
              vi: 'Vì sao tiếng radio phát trong bếp được xếp vào "diegetic sound"?',
              en: 'Why does the kitchen radio qualify as diegetic sound?',
            },
            options: [
              'It was added later by a symphony orchestra',
              'The characters inside the story world can hear it too',
              'It plays louder than the dialogue track',
              'It repeats the main villain’s theme song',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Âm thanh nội tại (diegetic) là âm thanh tồn tại ngay trong thế giới câu chuyện và nhân vật cũng nghe thấy.',
              en: 'Diegetic sound originates inside the story world where the characters can hear it.',
            },
          },
          {
            id: 'w339-d4-q2',
            audioText: 'Overusing lush orchestral music to underscore every tear often feels manipulative rather than moving.',
            question: {
              vi: 'Người nói phê bình điều gì khi lạm dụng nhạc giao hưởng dày đặc dưới mỗi cảnh rơi nước mắt?',
              en: 'What flaw does the speaker criticize in heavy orchestral underscoring?',
            },
            options: [
              'It makes actors forget their lines',
              'It feels manipulative instead of genuinely moving',
              'It obscures background ambience intentionally',
              'It shortens the film’s total runtime',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Việc ép cảm xúc bằng nhạc nền quá đà tạo cảm giác thao túng hơn là xúc động chân thực.',
              en: 'Overusing lush underscoring feels manipulative rather than genuinely moving.',
            },
          },
          {
            id: 'w339-d4-q3',
            audioText: 'As the character’s idealism fades, the composer replays her hopeful leitmotif in a fractured minor key.',
            question: {
              vi: 'Nhà soạn nhạc dùng "leitmotif" theo cách nào để phản ánh sự thay đổi tâm lý nhân vật?',
              en: 'How does the composer adapt the leitmotif to reflect the character’s arc?',
            },
            options: [
              'By deleting the melody completely after act one',
              'By replaying the hopeful theme in a fractured minor key',
              'By replacing instruments with street ambience',
              'By speeding up the credits music',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nét nhạc chủ đề đầy hy vọng ban đầu được biến tấu lại ở giọng thứ đứt gãy khi lý tưởng của nhân vật phai nhạt.',
              en: 'The hopeful leitmotif is replayed in a fractured minor key as idealism fades.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'auteur-theory-subtext-allegory',
      title: {
        vi: 'Thuyết tác giả (Auteur), Hàm ý & Phép ẩn dụ điện ảnh',
        en: 'Auteur Vision, Subtext & Cinematic Allegory',
      },
      subtitle: {
        vi: 'auteur, subtext, allegory, evocative',
        en: 'Connect visual technique to overarching thematic meaning',
      },
      goal: {
        vi: 'Tổng hợp phân tích kỹ thuật quay–dựng–âm thanh thành bài bình luận chủ đề sâu sắc ở trình độ C1.',
        en: 'Synthesize technical film elements into cohesive thematic analysis using C1 critical vocabulary.',
      },
      intro: {
        vi: 'Khen một bộ phim "hay" hoặc "đẹp" mới dừng ở cảm tính; phê bình C1 lý giải được dấu ấn cá nhân của đạo diễn và tầng nghĩa ẩn dụ xuyên suốt tác phẩm. Hôm nay ta kết nối kỹ thuật với tư tưởng.',
        en: 'Calling a film "good" or "beautiful" stays on the surface; C1 criticism connects craft to signature vision and thematic allegory. Today bridges technique and meaning.',
      },
      vocab: [
        {
          en: 'auteur',
          ipa: '/oʊˈtɜːr/',
          vi: 'đạo diễn mang dấu ấn tác giả rõ nét xuyên suốt các tác phẩm',
          example: 'Even when working in sci-fi, the auteur revisits her signature obsession with memory and exile.',
          exampleVi: 'Ngay cả khi làm phim khoa học viễn tưởng, nữ đạo diễn mang dấu ấn tác giả vẫn quay lại nỗi ám ảnh quen thuộc về ký ức và lưu đày.',
        },
        {
          en: 'subtext',
          ipa: '/ˈsʌb.tekst/',
          vi: 'tầng nghĩa ngầm ẩn sau lời thoại và hành động bề mặt',
          example: 'On the surface they argue over a broken kettle, yet the subtext is years of unspoken resentment.',
          exampleVi: 'Bề ngoài họ cãi nhau vì chiếc ấm hỏng, nhưng tầng nghĩa ngầm là nhiều năm oán trách chưa từng nói ra.',
        },
        {
          en: 'allegory',
          ipa: '/ˈæl.ə.ɡɔːr.i/',
          vi: 'tác phẩm/câu chuyện mang tính ngụ ngôn, ẩn dụ xã hội sâu xa',
          example: 'Critics read the monster thriller as a biting allegory for corporate negligence.',
          exampleVi: 'Giới phê bình đọc bộ phim quái vật giật gân đó như một ẩn dụ sắc bén về sự tắc trách của doanh nghiệp.',
        },
        {
          en: 'evocative',
          ipa: '/ɪˈvɑː.kə.t̬ɪv/',
          vi: 'giàu sức gợi cảm, đánh thức ký ức và liên tưởng mạnh mẽ',
          example: 'Its closing shot is hauntingly evocative without spelling out a tidy moral.',
          exampleVi: 'Cảnh kết phim giàu sức gợi đến ám ảnh mà không cần rao giảng một bài học đạo đức gọn lỏn.',
        },
      ],
      patterns: [
        {
          en: 'True to her [auteur] style, the director embeds rich [subtext] inside an [evocative] [allegory] rather than delivering explicit speeches.',
          vi: 'Đúng phong cách [tác giả] của mình, đạo diễn cài cắm [hàm ý] sâu sắc trong một [ẩn dụ] [giàu sức gợi] thay vì diễn thuyết trực diện.',
        },
      ],
      pronunciation: [
        {
          sound: 'auteur /oʊˈtɜːr/ · evocative /ɪˈvɑː.kə.t̬ɪv/',
          ipa: '/oʊˈtɜːr · ɪˈvɑː.kə.t̬ɪv/',
          tip: {
            vi: 'Đọc "auteur" là oh-TUR (nhấn âm 2), và nhấn VOK trong "evocative".',
            en: 'Pronounce "auteur" as oh-TUR (second-syllable stress), and stress VOK in "evocative".',
          },
          example: 'auteur · allegory · evocative',
        },
      ],
      audioLines: [
        'A true auteur stamps every frame with recurring visual motifs and moral questions.',
        'Great screenwriting hides emotional subtext inside ordinary chores, silences, and glances.',
        'Meanwhile, genre cinema often thrives as an allegory examining power or ecological anxiety.',
        'When technique serves meaning seamlessly, the final result feels evocative long after the credits roll.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 45 giây phân tích tầng nghĩa ẩn (subtext) hoặc ẩn dụ (allegory) của một bộ phim bạn từng xem.',
          en: 'Listen to the 4 lines and record a 45-second analysis of the subtext or allegory in a film you know well.',
        },
      ],
      voicePromptEn: 'Rather than lecturing viewers, an auteur trusts evocative subtext and visual allegory to linger in memory.',
      voicePromptVi: 'Thay vì thuyết giảng khán giả, đạo diễn mang dấu ấn tác giả tin tưởng vào hàm ý giàu sức gợi và ẩn dụ hình ảnh.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—Phê bình nhanh kỹ thuật & giá trị nghệ thuật điện ảnh!',
        en: 'Day 6: Speed Drill—rapid C1 film criticism in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week339-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bình luận kỹ thuật & Nghệ thuật điện ảnh',
        en: 'Speed Drill: Rapid Film & Visual Critique',
      },
      subtitle: {
        vi: 'visual metaphor, character arc, cliché, compelling',
        en: 'Deliver sharp film-review takes within 8 seconds',
      },
      goal: {
        vi: 'Đưa ra nhận xét phê bình phim thuyết phục, tránh lời khen chê sáo rỗng, trong giới hạn 8 giây.',
        en: 'Articulate incisive film criticism beyond vague praise within 8 seconds.',
      },
      intro: {
        vi: 'Speed Drill Tuần 339: bạn bước ra khỏi rạp và trả lời phỏng vấn nhanh 8 giây về ẩn dụ thị giác, hành trình nhân vật và điểm trừ rập khuôn của bộ phim!',
        en: 'Week 339 Speed Drill: imagine stepping out of a screening and giving crisp 8-second critic takes on visual metaphors, arcs, and clichés.',
      },
      vocab: [
        {
          en: 'visual metaphor',
          ipa: '/ˈvɪʒ.u.əl ˈmet̬.ə.fɔːr/',
          vi: 'ẩn dụ thị giác (dùng hình ảnh cụ thể để biểu đạt ý niệm trừu tượng)',
          example: 'The leaking ceiling serves as a quiet visual metaphor for the family’s unspoken grief.',
          exampleVi: 'Trần nhà dột nước đóng vai trò ẩn dụ thị giác lặng lẽ cho nỗi đau chưa nói thành lời của gia đình.',
        },
        {
          en: 'character arc',
          ipa: '/ˈker.ək.tɚ ɑːrk/',
          vi: 'vòng cung phát triển tâm lý nhân vật từ đầu đến cuối phim',
          example: 'Without clear motivation in act two, the protagonist’s character arc feels rushed.',
          exampleVi: 'Thiếu động cơ rõ ràng ở hồi hai, vòng cung phát triển nhân vật chính trở nên gượng gạo.',
        },
        {
          en: 'cliché',
          ipa: '/kliːˈʃeɪ/',
          vi: 'chi tiết sáo mòn, mô-típ lặp lại quá nhiều đến nhàm chán',
          example: 'The script avoids courtroom clichés by focusing on tedious procedural delays.',
          exampleVi: 'Kịch bản tránh được các mô-típ sáo mòn chốn tòa án bằng cách tập trung vào sự trì hoãn thủ tục đầy mệt mỏi.',
        },
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'lôi cuốn, thuyết phục mạnh mẽ',
          example: 'Even on a modest budget, the lead’s restraint makes every scene compelling.',
          exampleVi: 'Dù kinh phí khiêm tốn, sự tiết chế của diễn viên chính khiến từng phân cảnh đều đầy lôi cuốn.',
        },
      ],
      patterns: [
        {
          en: 'Although the finale flirts with a [cliché], the [visual metaphor] and earned [character arc] keep the film deeply [compelling].',
          vi: 'Dù đoạn kết hơi chạm tới một [mô-típ sáo mòn], [ẩn dụ thị giác] và [hành trình nhân vật] thuyết phục vẫn giúp phim cực kỳ [lôi cuốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'cliché /kliːˈʃeɪ/ · compelling /kəmˈpel.ɪŋ/',
          ipa: '/kliːˈʃeɪ · kəmˈpel.ɪŋ/',
          tip: {
            vi: 'Nhấn âm SHAY trong "cliché" (klee-SHAY) và PEL trong "compelling".',
            en: 'Stress SHAY in "cliché" (klee-SHAY) and PEL in "compelling".',
          },
          example: 'cliché · compelling · visual metaphor',
        },
      ],
      audioLines: [
        'A sharp visual metaphor replaces three pages of clumsy expository dialogue.',
        'Audiences forgive slow pacing when an honest character arc rewards their patience.',
        'Calling out a predictable cliché is fine—just explain what fresh choice would improve it.',
        'In 8 seconds, pair one specific craft detail with your overall verdict.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, kết hợp ít nhất 1 thuật ngữ kỹ thuật điện ảnh trong mỗi câu trả lời.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, anchoring every take in at least one craft term.',
        },
      ],
      voicePromptEn: 'A fresh visual metaphor and an earned character arc elevate a script above familiar clichés and make it compelling.',
      voicePromptVi: 'Ẩn dụ thị giác mới mẻ và hành trình nhân vật thuyết phục nâng kịch bản vượt lên lối mòn sáo rỗng để trở nên lôi cuốn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai bàn tròn phê bình tại Liên hoan phim!',
        en: 'Day 7: Role-play a film festival critics roundtable!',
      },
      speedDrill: [
        {
          id: 'w339-sd1',
          promptEn: 'Someone says a silent 4-minute opening shot was boring. Defend why the director used it.',
          promptVi: 'Có người chê cú máy mở đầu 4 phút không thoại quá chán. Hãy bảo vệ dụng ý của đạo diễn.',
          sampleAnswerEn: 'That unbroken long take uses tight framing and quiet ambience to immerse us in the character’s isolation before any dialogue.',
          sampleAnswerVi: 'Cú máy dài liền mạch đó dùng cách đóng khung hẹp và âm môi trường tĩnh lặng để đưa ta vào nỗi cô độc của nhân vật trước cả khi có thoại.',
          targetSeconds: 8,
        },
        {
          id: 'w339-sd2',
          promptEn: 'Briefly critique an action blockbuster that looked expensive yet felt hollow emotionally.',
          promptVi: 'Hãy nhận xét ngắn gọn một phim bom tấn hành động trông đắt đỏ nhưng rỗng về cảm xúc.',
          sampleAnswerEn: 'Despite flashy cinematography, predictable clichés and rushed pacing undercut the protagonist’s character arc.',
          sampleAnswerVi: 'Dù quay phim hào nhoáng, các mô-típ sáo mòn dễ đoán và nhịp phim vội vã đã làm hỏng vòng cung phát triển của nhân vật chính.',
          targetSeconds: 8,
        },
        {
          id: 'w339-sd3',
          promptEn: 'Why did the recurring image of a cracked mirror feel so powerful at the end of the drama?',
          promptVi: 'Vì sao hình ảnh chiếc gương nứt lặp đi lặp lại lại tạo sức nặng lớn đến vậy ở cuối bộ phim tâm lý?',
          sampleAnswerEn: 'It worked as an evocative visual metaphor that captured internal subtext without needing a heavy-handed speech.',
          sampleAnswerVi: 'Nó vận hành như một ẩn dụ thị giác giàu sức gợi, nắm bắt tầng nghĩa ngầm nội tâm mà không cần lời thoại rao giảng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week339-film-festival-review-roleplay',
      title: {
        vi: 'Nhập vai: Bàn tròn phê bình tại Liên hoan phim',
        en: 'Role-Play: Film Festival Critics Roundtable',
      },
      subtitle: {
        vi: 'polarizing, tour de force, visceral, thematic resonance',
        en: '6-turn festival critique debate with Critic Nadia',
      },
      goal: {
        vi: 'Tranh luận văn minh và sắc sảo về một bộ phim gây chia rẽ dư luận tại liên hoan phim bằng trọn bộ ngôn ngữ phê bình Tuần 339.',
        en: 'Debate a polarizing festival premiere with nuanced C1 craft vocabulary alongside critic Nadia.',
      },
      intro: {
        vi: 'Bộ phim tranh giải vừa công chiếu khiến giới phê bình chia làm hai phe. Bạn ngồi bàn tròn đối thoại cùng nhà phê bình Nadia—hãy bảo vệ góc nhìn điện ảnh tinh tế của mình!',
        en: 'Last night’s festival premiere split critics straight down the middle. Join critic Nadia at the roundtable and defend your reading of the film’s craft.',
      },
      vocab: [
        {
          en: 'polarizing',
          ipa: '/ˈpoʊ.lə.raɪ.zɪŋ/',
          vi: 'gây chia rẽ ý kiến mạnh mẽ (người khen hết lời, người chê gay gắt)',
          example: 'The director’s abrasive sound design proved deeply polarizing among festival audiences.',
          exampleVi: 'Thiết kế âm thanh chói gắt của đạo diễn đã gây chia rẽ mạnh mẽ trong khán giả liên hoan phim.',
        },
        {
          en: 'tour de force',
          ipa: '/ˌtʊr də ˈfɔːrs/',
          vi: 'màn trình diễn hoặc thành tựu nghệ thuật xuất chúng, đỉnh cao bậc thầy',
          example: 'Her final courtroom monologue is an emotional tour de force.',
          exampleVi: 'Đoạn độc thoại cuối cùng tại tòa án của cô là một màn trình diễn cảm xúc đỉnh cao bậc thầy.',
        },
        {
          en: 'visceral',
          ipa: '/ˈvɪs.ɚ.əl/',
          vi: 'tác động mạnh mẽ trực tiếp vào bản năng và cảm giác cơ thể, không qua lý trí thuần túy',
          example: 'Close-up diegetic breathing gives the rescue sequence a visceral urgency.',
          exampleVi: 'Tiếng thở cận cảnh nội tại mang lại cho trường đoạn giải cứu sự khẩn cấp tác động thẳng vào cảm giác.',
        },
        {
          en: 'thematic resonance',
          ipa: '/θɪˈmæt̬.ɪk ˈrez.ə.nəns/',
          vi: 'độ ngân vang về mặt chủ đề, sức cộng hưởng tư tưởng sâu xa',
          example: 'Beneath the thriller plot, the film achieves genuine thematic resonance about memory.',
          exampleVi: 'Bên dưới cốt truyện giật gân, bộ phim đạt được độ cộng hưởng chủ đề sâu sắc về ký ức.',
        },
      ],
      patterns: [
        {
          en: 'Though [polarizing], its [visceral] soundscape and [tour de force] staging give the allegory lasting [thematic resonance].',
          vi: 'Dù [gây chia rẽ], không gian âm thanh [trực giác mạnh] và dàn cảnh [đỉnh cao] mang lại cho câu chuyện ẩn dụ [độ ngân vang chủ đề] bền lâu.',
        },
      ],
      pronunciation: [
        {
          sound: 'tour de force /ˌtʊr də ˈfɔːrs/ · visceral /ˈvɪs.ɚ.əl/',
          ipa: '/ˌtʊr də ˈfɔːrs · ˈvɪs.ɚ.əl/',
          tip: {
            vi: 'Đọc "visceral" nhấn âm đầu VIS (VIS-er-uhl), và nhấn FORCE ở cuối cụm "tour de force".',
            en: 'Stress VIS in "visceral" (VIS-er-uhl) and FORCE at the end of "tour de force".',
          },
          example: 'tour de force · visceral · thematic resonance',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'That midnight premiere was certainly polarizing. Did the elliptical editing work for you, or did it feel fragmented?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It risked confusion early on, yet the elliptical pacing mirrored the protagonist’s fractured memory brilliantly.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'I admired the chiaroscuro cinematography, though I missed a stronger musical underscore during the climax.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Stripping away music in favor of harsh diegetic sound made that final confrontation far more visceral.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Nadia',
          text: 'And what about the lead’s ten-minute unbroken long take in the warehouse?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'An absolute tour de force—its tight framing gave the whole allegory unforgettable thematic resonance.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Nadia và ghi âm 1 bài review ngắn 1 phút cho bộ phim bạn chọn.',
          en: 'Complete all 6 roundtable turns with Nadia and record a 1-minute C1 film review of your choice.',
        },
      ],
      voicePromptEn: 'Even a polarizing film can become a tour de force when visceral craft aligns with lasting thematic resonance.',
      voicePromptVi: 'Ngay cả một bộ phim gây tranh cãi cũng có thể trở thành kiệt tác khi kỹ thuật chạm tới trực giác hòa cùng độ ngân vang chủ đề.',
      nextDayTeaser: {
        vi: 'Tuần 340: Văn học hiện đại, Biểu tượng & Giọng kể chuyện!',
        en: 'Week 340: Modern Literature, Symbolism & Narrative Voice!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bàn tròn phê bình tại Liên hoan phim cùng nhà phê bình Nadia thảo luận một tác phẩm gây tranh cãi.',
          en: 'Film festival critics roundtable with Nadia debating a bold, polarizing premiere.',
        },
        partnerName: 'Nadia',
        learnerRole: 'Nhà phê bình điện ảnh (Film Critic)',
        lines: [
          {
            speaker: 'partner',
            en: 'Last night’s premiere was fiercely polarizing. Some walked out over the elliptical editing—where did you land?',
            vi: 'Buổi công chiếu tối qua gây chia rẽ dữ dội. Vài người bỏ về vì lối dựng tỉnh lược—quan điểm của bạn thế nào?',
          },
          {
            speaker: 'learner',
            en: 'The elliptical cuts demanded patience, yet paired with tight framing and stark juxtaposition they made the psychological pacing deeply compelling.',
            vi: 'Những lát cắt tỉnh lược đòi hỏi kiên nhẫn, nhưng khi kết hợp với góc đóng khung hẹp và đối chiếu sắc lạnh, chúng khiến nhịp tâm lý vô cùng lôi cuốn.',
            hint: {
              vi: 'Dùng "elliptical", "framing", "juxtaposition", "pacing" và "compelling".',
              en: 'Use "elliptical", "framing", "juxtaposition", "pacing", and "compelling".',
            },
          },
          {
            speaker: 'partner',
            en: 'Interesting take. Personally, I wished a swelling underscore had guided emotion during the harbor scene instead of bare street noise.',
            vi: 'Góc nhìn thú vị đấy. Cá nhân tôi mong có một bản nhạc nền dâng trào dẫn cảm xúc ở cảnh bến cảng thay vì chỉ tiếng ồn đường phố thô mộc.',
          },
          {
            speaker: 'learner',
            en: 'Actually, relying on raw diegetic sound and cold winter ambience created a visceral tension that lush music would have softened into cliché.',
            vi: 'Thực ra việc dựa vào âm thanh nội tại thô mộc và nền không khí mùa đông lạnh lẽo tạo ra căng thẳng trực giác mà nhạc nền mượt mà có thể làm trôi về lối mòn sáo rỗng.',
            hint: {
              vi: 'Dùng "diegetic sound", "ambience", "visceral" và "cliché".',
              en: 'Use "diegetic sound", "ambience", "visceral", and "cliché".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point! Still, do you think the warehouse long take justified its technical difficulty?',
            vi: 'Có lý đấy! Nhưng bạn có nghĩ cú máy dài trong nhà kho có xứng với độ khó kỹ thuật của nó không?',
          },
          {
            speaker: 'learner',
            en: 'Without question—the chiaroscuro lighting and unbroken performance turned that shot into a tour de force with remarkable thematic resonance.',
            vi: 'Chắc chắn rồi—ánh sáng tương phản sáng–tối cùng diễn xuất liền mạch biến cú máy đó thành màn trình diễn đỉnh cao có sức cộng hưởng chủ đề đáng nể.',
            hint: {
              vi: 'Kết hợp "chiaroscuro", "tour de force" và "thematic resonance".',
              en: 'Combine "chiaroscuro", "tour de force", and "thematic resonance".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_340 = buildWeekLessons({
  weekNumber: 340,
  level: 'Level B2→C1',
  weekTitleVi: 'Văn học hiện đại, Biểu tượng & Giọng kể chuyện',
  weekTitleEn: 'Modern Literature, Symbolism & Narrative Voice',
  days: [
    {
      dayNumber: 1,
      slug: 'narrative-voice-unreliable-narrator',
      title: {
        vi: 'Giọng kể chuyện & Người kể chuyện không đáng tin cậy',
        en: 'Narrative Voice & the Unreliable Narrator',
      },
      subtitle: {
        vi: 'narrative voice, unreliable narrator, perspective, interiority',
        en: 'Spot hidden bias and self-deception behind first-person prose',
      },
      goal: {
        vi: 'Phân tích cách nhà văn dùng giọng kể chủ quan và người kể chuyện thiếu tin cậy để buộc độc giả tự đọc giữa các dòng chữ.',
        en: 'Analyze how modern fiction deploys subjective voice, interiority, and unreliable narrators.',
      },
      intro: {
        vi: 'Trong văn học hiện đại, người kể chuyện "tôi" không phải lúc nào cũng nói thật—đôi khi họ tự lừa dối chính mình hoặc giấu đi sự thật đau lòng. Tuần 340 mở đầu bằng nghệ thuật giải mã giọng kể.',
        en: 'In modern literature, a first-person narrator rarely offers neutral truth—they rationalize, omit, or misremember. Week 340 begins by decoding narrative voice and unreliability.',
      },
      vocab: [
        {
          en: 'narrative voice',
          ipa: '/ˈner.ə.t̬ɪv vɔɪs/',
          vi: 'giọng kể chuyện (giọng điệu, vốn từ và thái độ đặc trưng của người kể)',
          example: 'The novel’s wry, clipped narrative voice establishes distance from the tragedy.',
          exampleVi: 'Giọng kể chuyện hóm hỉnh mà gọn sắc của tiểu thuyết tạo nên khoảng cách tinh tế với bi kịch.',
        },
        {
          en: 'unreliable narrator',
          ipa: '/ˌʌn.rɪˈlaɪ.ə.bəl ˈner.eɪ.t̬ɚ/',
          vi: 'người kể chuyện không đáng tin cậy (bóp méo sự thật do thiên kiến, sợ hãi hoặc ảo tưởng)',
          example: 'Small contradictions in dates alert readers that they are following an unreliable narrator.',
          exampleVi: 'Những mâu thuẫn nhỏ về ngày tháng báo hiệu cho độc giả rằng họ đang theo chân một người kể không đáng tin cậy.',
        },
        {
          en: 'perspective',
          ipa: '/pɚˈspek.tɪv/',
          vi: 'điểm nhìn tự sự, lăng kính nhìn nhận sự việc',
          example: 'Shifting perspective between siblings exposes how memory alters shared childhood events.',
          exampleVi: 'Việc chuyển đổi điểm nhìn giữa hai anh em phơi bày cách ký ức bóp méo những biến cố tuổi thơ chung.',
        },
        {
          en: 'interiority',
          ipa: '/ɪnˌtɪr.iˈɔːr.ə.t̬i/',
          vi: 'chiều sâu nội tâm (thế giới suy nghĩ và cảm xúc kín đáo bên trong nhân vật)',
          example: 'Modernist fiction trades sweeping plot twists for startling psychological interiority.',
          exampleVi: 'Văn học hiện đại đánh đổi những cú ngoặt cốt truyện hoành tráng để lấy chiều sâu nội tâm đầy bất ngờ.',
        },
      ],
      patterns: [
        {
          en: 'By plunging readers into fierce [interiority], an [unreliable narrator] forces us to question [perspective] and read beneath the [narrative voice].',
          vi: 'Khi đẩy độc giả vào [chiều sâu nội tâm] mãnh liệt, [người kể chuyện thiếu tin cậy] buộc ta nghi ngờ [điểm nhìn] và đọc xuyên qua [giọng kể].',
        },
      ],
      pronunciation: [
        {
          sound: 'narrative /ˈner.ə.t̬ɪv/ · interiority /ɪnˌtɪr.iˈɔːr.ə.t̬i/',
          ipa: '/ˈner.ə.t̬ɪv · ɪnˌtɪr.iˈɔːr.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm đầu NAR trong "narrative" và âm OR trong "interiority" (in-teer-ee-OR-uh-tee).',
            en: 'Stress NAR in "narrative" and OR in "interiority" (in-teer-ee-OR-uh-tee).',
          },
          example: 'narrative voice · perspective · interiority',
        },
      ],
      audioLines: [
        'Every novel filters reality through a distinctive narrative voice rather than a neutral camera.',
        'When a narrator glosses over cruel acts or blames everyone else, red flags appear quickly.',
        'Recognizing an unreliable narrator transforms reading into an active detective process.',
        'At the same time, deep interiority lets modern writers map quiet contradictions inside the human mind.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 dấu hiệu giúp bạn nhận ra một người kể chuyện không đáng tin cậy trong sách hoặc phim.',
          en: 'Listen to the 4 lines and name aloud one textual clue that exposes an unreliable narrator.',
        },
      ],
      voicePromptEn: 'An unreliable narrator uses intimate interiority and a persuasive narrative voice to conceal flaws in perspective.',
      voicePromptVi: 'Người kể chuyện không đáng tin cậy dùng chiều sâu nội tâm gần gũi và giọng kể thuyết phục để che giấu lỗ hổng trong điểm nhìn.',
      nextDayTeaser: {
        vi: 'Ngày 2: Dòng ý thức (Stream of Consciousness), Cấu trúc phân mảnh & Bài kiểm tra nghe!',
        en: 'Day 2: Stream of consciousness, nonlinear structure, and a literary listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'stream-of-consciousness-fragmentation',
      title: {
        vi: 'Dòng ý thức, Tự sự phi tuyến tính & Khoảnh khắc bừng ngộ',
        en: 'Stream of Consciousness & Nonlinear Structure',
      },
      subtitle: {
        vi: 'stream of consciousness, fragmented, nonlinear, epiphany',
        en: 'Understand why modernist prose abandons tidy chronological chapters',
      },
      goal: {
        vi: 'Nghe hiểu và giải thích kỹ thuật dòng ý thức, cấu trúc phân mảnh và khoảnh khắc nhận thức đột ngột (epiphany) trong văn học hiện đại.',
        en: 'Comprehend and explain modernist experimentation with stream of consciousness, fragmentation, and epiphany.',
      },
      intro: {
        vi: 'Ký ức con người hiếm khi chạy thẳng từ A đến Z: một mùi hương có thể kéo ta ngược về hai mươi năm trước chỉ trong một câu văn. Hôm nay bạn luyện nghe phân tích tiểu thuyết hiện đại kèm quiz 3 câu.',
        en: 'Human thought rarely moves in tidy linear chapters: a scent can jolt memory back twenty years mid-sentence. Today explores modernist form alongside a 3-item quiz.',
      },
      vocab: [
        {
          en: 'stream of consciousness',
          ipa: '/striːm əv ˈkɑːn.ʃəs.nəs/',
          vi: 'kỹ thuật dòng ý thức (mô phỏng dòng suy nghĩ, liên tưởng tự do liên tục trong tâm trí)',
          example: 'Virginia Woolf used stream of consciousness to trace fleeting impressions across a single afternoon.',
          exampleVi: 'Virginia Woolf sử dụng kỹ thuật dòng ý thức để lần theo những ấn tượng thoáng qua suốt một buổi chiều.',
        },
        {
          en: 'fragmented',
          ipa: '/ˈfræɡ.men.tɪd/',
          vi: 'bị phân mảnh, rời rạc thành từng mảnh ghép',
          example: 'The fragmented structure reflects how trauma disrupts coherent storytelling.',
          exampleVi: 'Cấu trúc phân mảnh phản ánh cách sang chấn tâm lý làm đứt gãy mạch kể liền lạc.',
        },
        {
          en: 'nonlinear',
          ipa: '/ˌnɑːnˈlɪn.i.ɚ/',
          vi: 'phi tuyến tính (không tuân theo trình tự thời gian trước–sau thông thường)',
          example: 'Nonlinear timelines place the consequence before the betrayal to deepen suspense.',
          exampleVi: 'Trục thời gian phi tuyến tính đặt hệ quả lên trước sự phản bội để tăng chiều sâu hồi hộp.',
        },
        {
          en: 'epiphany',
          ipa: '/ɪˈpɪf.ə.ni/',
          vi: 'khoảnh khắc bừng ngộ, giác ngộ bất ngờ từ một chi tiết đời thường',
          example: 'A quiet epiphany over dinner alters how the narrator views her aging father.',
          exampleVi: 'Một khoảnh khắc bừng ngộ lặng lẽ trong bữa tối làm thay đổi cách người kể nhìn nhận người cha già.',
        },
      ],
      patterns: [
        {
          en: 'Rather than tidy chapters, [nonlinear] and [fragmented] prose mirrors lived memory through [stream of consciousness] leading to an unexpected [epiphany].',
          vi: 'Thay cho các chương gọn ghẽ, văn xuôi [phi tuyến tính] và [phân mảnh] phản chiếu ký ức sống động qua [dòng ý thức] dẫn tới một [khoảnh khắc bừng ngộ] bất ngờ.',
        },
      ],
      pronunciation: [
        {
          sound: 'consciousness /ˈkɑːn.ʃəs.nəs/ · epiphany /ɪˈpɪf.ə.ni/',
          ipa: '/ˈkɑːn.ʃəs.nəs · ɪˈpɪf.ə.ni/',
          tip: {
            vi: 'Đọc "consciousness" là KON-shuhs-nuhs, và nhấn PIF trong "epiphany" (ih-PIF-uh-nee).',
            en: 'Pronounce "consciousness" as KON-shuhs-nuhs, and stress PIF in "epiphany" (ih-PIF-uh-nee).',
          },
          example: 'stream of consciousness · fragmented · epiphany',
        },
      ],
      audioLines: [
        'Early twentieth-century novelists felt linear plots misrepresented how minds actually experience time.',
        'Through stream of consciousness, sensory triggers leap effortlessly between present streets and childhood regrets.',
        'At first, a fragmented and nonlinear structure can disorient readers used to neat chapter summaries.',
        'Yet that very restlessness makes a quiet final epiphany feel deeply earned and lifelike.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, trả lời 3 câu hỏi phân tích văn học và giải thích bằng lời lý do tác giả dùng cấu trúc phi tuyến tính.',
          en: 'Listen to the passage, complete the 3-item quiz, and explain aloud why authors choose nonlinear structures.',
        },
      ],
      voicePromptEn: 'A fragmented, nonlinear narrative using stream of consciousness mirrors real memory and builds toward a quiet epiphany.',
      voicePromptVi: 'Lối tự sự phân mảnh phi tuyến tính dùng dòng ý thức phản chiếu ký ức thật và dẫn tới khoảnh khắc bừng ngộ lặng lẽ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Biểu tượng (Symbolism), Mô-típ lặp lại & Nghệ thuật trớ trêu văn học!',
        en: 'Day 3: Literary symbolism, recurring motifs, and dramatic irony!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về tiểu thuyết hiện đại và chọn đáp án đúng.',
          en: 'Listen closely to the literary commentary and select the best answer.',
        },
        items: [
          {
            id: 'w340-d2-q1',
            audioText: 'Modernist writers embraced stream of consciousness because tidy chronological prose smoothed away how messy thought really feels.',
            question: {
              vi: 'Vì sao các nhà văn hiện đại chọn kỹ thuật dòng ý thức?',
              en: 'Why did modernist writers adopt stream of consciousness?',
            },
            options: [
              'To make novels shorter for newspaper serialization',
              'Because linear prose smoothed over how messy real thought feels',
              'To eliminate all character emotion from fiction',
              'Because readers disliked descriptions of cities',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Văn xuôi tuyến tính quá trơn tru làm mất đi cảm giác hỗn độn chân thực của dòng suy nghĩ.',
              en: 'Tidy chronological prose smoothed away how messy and associative real thought feels.',
            },
          },
          {
            id: 'w340-d2-q2',
            audioText: 'A fragmented structure mirrors psychological shock far more convincingly than a neat summary ever could.',
            question: {
              vi: 'Cấu trúc phân mảnh thường hiệu quả nhất trong việc khắc họa điều gì?',
              en: 'What does a fragmented narrative structure portray most convincingly?',
            },
            options: [
              'Historical battle maps and dates',
              'Psychological shock and disrupted memory',
              'Strict legal contracts',
              'Predictable mystery clues',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cấu trúc phân mảnh tái hiện cú sốc tâm lý và ký ức đứt gãy thuyết phục hơn lối tóm tắt gọn ghẽ.',
              en: 'It conveys psychological shock and disrupted memory more convincingly than neat summaries.',
            },
          },
          {
            id: 'w340-d2-q3',
            audioText: 'Unlike dramatic action climaxes, a literary epiphany often arises from an ordinary object seen in sudden clarity.',
            question: {
              vi: 'Theo đoạn nghe, "literary epiphany" thường nảy sinh từ đâu?',
              en: 'According to the clip, what typically sparks a literary epiphany?',
            },
            options: [
              'An ordinary moment or object seen with sudden clarity',
              'A courtroom confession in the final chapter',
              'An unexpected change in book narrator',
              'A detailed footnote from the translator',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Khoảnh khắc bừng ngộ văn học thường nảy sinh từ một khoảnh khắc hoặc đồ vật bình dị bỗng trở nên sáng rõ.',
              en: 'It often arises from an ordinary moment or object seen with sudden clarity.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'symbolism-motif-irony',
      title: {
        vi: 'Biểu tượng, Mô-típ lặp lại & Sự mơ hồ giàu chất thơ',
        en: 'Symbolism, Recurring Motifs & Dramatic Irony',
      },
      subtitle: {
        vi: 'symbolism, motif, dramatic irony, ambiguity',
        en: 'Analyze how recurring images accumulate meaning across chapters',
      },
      goal: {
        vi: 'Phân biệt biểu tượng đơn lẻ với mô-típ lặp lại, đồng thời đánh giá vai trò của tính đa nghĩa trong văn chương hiện đại.',
        en: 'Distinguish symbolism from recurring motifs while articulating how irony and ambiguity enrich literary depth.',
      },
      intro: {
        vi: 'Một cơn bão, chiếc đồng hồ ngừng chạy hay màu áo lặp lại ba lần trong tiểu thuyết hiếm khi vô tình. Hôm nay bạn học cách gọi tên chính xác biểu tượng, mô-típ và vẻ đẹp của sự mơ hồ văn học.',
        en: 'A recurring storm, stopped clock, or color in a novel rarely appears by chance. Today gives you C1 precision for analyzing symbolism, motifs, irony, and intentional ambiguity.',
      },
      vocab: [
        {
          en: 'symbolism',
          ipa: '/ˈsɪm.bə.lɪ.zəm/',
          vi: 'nghệ thuật biểu tượng (hình ảnh cụ thể gợi mở ý niệm trừu tượng sâu xa)',
          example: 'Heavy-handed symbolism feels mechanical, whereas organic imagery invites multiple readings.',
          exampleVi: 'Biểu tượng gượng ép tạo cảm giác máy móc, trong khi hình ảnh tự nhiên mở ra nhiều cách đọc.',
        },
        {
          en: 'motif',
          ipa: '/moʊˈtiːf/',
          vi: 'mô-típ (chi tiết, hình ảnh hoặc câu chữ lặp lại có hệ thống để kết nối chủ đề)',
          example: 'Locked doors become a recurring motif tracking the family’s growing secrecy.',
          exampleVi: 'Những cánh cửa khóa trở thành mô-típ lặp lại dõi theo sự bí mật ngày càng tăng trong gia đình.',
        },
        {
          en: 'dramatic irony',
          ipa: '/drəˈmæt̬.ɪk ˈaɪ.rə.ni/',
          vi: 'trớ trêu kịch tính (độc giả biết sự thật quan trọng mà nhân vật chưa hay biết)',
          example: 'Dramatic irony makes the hero’s cheerful toast heartbreaking because readers already know the letter arrived.',
          exampleVi: 'Trớ trêu kịch tính khiến lời nâng ly vui vẻ của nhân vật trở nên xé lòng vì độc giả đã biết lá thư vừa tới.',
        },
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'tính mơ hồ, đa nghĩa có chủ đích cho phép nhiều cách diễn giải',
          example: 'Resisting easy answers, the ending embraces moral ambiguity that lingers for days.',
          exampleVi: 'Khước từ câu trả lời dễ dãi, đoạn kết đón nhận sự mơ hồ đạo đức khiến người đọc trăn trở nhiều ngày.',
        },
      ],
      patterns: [
        {
          en: 'Rather than flattening [symbolism] into one slogan, a subtle [motif] pairs with [dramatic irony] to sustain rich [ambiguity].',
          vi: 'Thay vì ép [biểu tượng] thành một khẩu hiệu đơn giản, [mô-típ] tinh tế kết hợp với [trớ trêu kịch tính] sẽ nuôi dưỡng [tính đa nghĩa] sâu sắc.',
        },
      ],
      pronunciation: [
        {
          sound: 'motif /moʊˈtiːf/ · ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/',
          ipa: '/moʊˈtiːf · ˌæm.bɪˈɡjuː.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TEEF trong "motif" (moh-TEEF) và GYOO trong "ambiguity".',
            en: 'Stress TEEF in "motif" (moh-TEEF) and GYOO in "ambiguity".',
          },
          example: 'motif · symbolism · ambiguity',
        },
      ],
      audioLines: [
        'Effective symbolism never works like a math equation where one object equals one rigid word.',
        'Instead, a recurring motif shifts subtly in tone each time the character returns to it.',
        'Meanwhile, dramatic irony creates silent tension between what characters hope and what readers foresee.',
        'Great modern literature prizes ambiguity because human motives rarely fit neat verdicts.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh vì sao một tác phẩm hay lại giữ lại tính đa nghĩa (ambiguity) ở đoạn kết.',
          en: 'Listen to the 4 lines and explain aloud why strong modern fiction preserves ambiguity at the ending.',
        },
      ],
      voicePromptEn: 'When a recurring motif interacts with dramatic irony, symbolism opens space for resonant ambiguity.',
      voicePromptVi: 'Khi mô-típ lặp lại giao thoa cùng trớ trêu kịch tính, nghệ thuật biểu tượng mở ra khoảng không gian đa nghĩa đầy dư âm.',
      nextDayTeaser: {
        vi: 'Ngày 4: Liên văn bản (Intertextuality) & Nghệ thuật viết lại thần thoại, điển tích!',
        en: 'Day 4: Intertextuality, literary allusions, and subverting classic myths!',
      },
    },
    {
      dayNumber: 4,
      slug: 'intertextuality-literary-allusion',
      title: {
        vi: 'Liên văn bản, Điển cố & Viết lại huyền thoại',
        en: 'Intertextuality, Allusion & Subverting Classics',
      },
      subtitle: {
        vi: 'intertextuality, allusion, reimagine, subvert',
        en: 'Discuss how modern novels converse with older myths and masterpieces',
      },
      goal: {
        vi: 'Giải thích cách văn học đương đại đối thoại, trích dẫn ngầm hoặc lật ngược các tác phẩm kinh điển.',
        en: 'Explain how contemporary authors converse with, allude to, and subvert earlier literary works.',
      },
      intro: {
        vi: 'Không có cuốn sách nào ra đời trong chân không: tiểu thuyết hiện đại thường âm thầm đối thoại hoặc lật ngược góc nhìn của sử thi, cổ tích xưa. Hôm nay ta khám phá khái niệm liên văn bản.',
        en: 'No book is written in a vacuum: contemporary novels constantly echo, answer, or upend classic myths. Today focuses on intertextuality and literary reinvention.',
      },
      vocab: [
        {
          en: 'intertextuality',
          ipa: '/ˌɪn.t̬ɚ.teks.tʃuˈæl.ə.t̬i/',
          vi: 'tính liên văn bản (mạng lưới đối thoại, phản chiếu giữa văn bản này với văn bản khác)',
          example: 'Rich intertextuality connects the immigrant family saga to Homer’s Odyssey.',
          exampleVi: 'Tính liên văn bản đậm nét kết nối trường thiên gia đình nhập cư ấy với sử thi Odyssey của Homer.',
        },
        {
          en: 'allusion',
          ipa: '/əˈluː.ʒən/',
          vi: 'sự ám chỉ, gợi nhắc gián tiếp tới tác phẩm, thần thoại hoặc sự kiện văn hóa khác',
          example: 'The chapter title carries a quiet allusion to Shakespeare’s Tempest.',
          exampleVi: 'Nhan đề chương sách mang một sự gợi nhắc tinh tế tới vở kịch Giông Tố của Shakespeare.',
        },
        {
          en: 'reimagine',
          ipa: '/ˌriː.ɪˈmædʒ.ɪn/',
          vi: 'tái tưởng tượng, kiến tạo lại theo góc nhìn mới mẻ',
          example: 'Contemporary novelists frequently reimagine ancient myths from sidelined women’s perspectives.',
          exampleVi: 'Các tiểu thuyết gia đương đại thường tái tưởng tượng thần thoại cổ đại từ điểm nhìn của những người phụ nữ từng bị đẩy ra rìa.',
        },
        {
          en: 'subvert',
          ipa: '/səbˈvɜːrt/',
          vi: 'lật ngược, đảo lộn kỳ vọng hoặc trật tự quen thuộc',
          example: 'The thriller subverts detective-story conventions by revealing the culprit on page ten.',
          exampleVi: 'Cuốn tiểu thuyết giật gân lật ngược quy ước truyện trinh thám khi tiết lộ thủ phạm ngay ở trang mười.',
        },
      ],
      patterns: [
        {
          en: 'Through clever [intertextuality] and subtle [allusions], the author [reimagines] a classic myth only to [subvert] its original moral.',
          vi: 'Qua [tính liên văn bản] khéo léo và [điển cố] tinh tế, tác giả [tái tưởng tượng] một huyền thoại kinh điển để rồi [lật ngược] thông điệp gốc của nó.',
        },
      ],
      pronunciation: [
        {
          sound: 'allusion /əˈluː.ʒən/ · subvert /səbˈvɜːrt/',
          ipa: '/əˈluː.ʒən · səbˈvɜːrt/',
          tip: {
            vi: 'Đọc "allusion" với âm /ʒ/ êm (uh-LOO-zhuhn), phân biệt nghĩa với "illusion" (ảo ảnh).',
            en: 'Pronounce "allusion" with /ʒ/ (uh-LOO-zhuhn) and distinguish it clearly from "illusion".',
          },
          example: 'allusion · subvert · intertextuality',
        },
      ],
      audioLines: [
        'Writers read greedily, so new novels naturally absorb echoes from older traditions.',
        'Through intertextuality, a single quiet allusion can unlock centuries of shared cultural memory.',
        'Many contemporary authors reimagine familiar folktales by centering voices once left silent.',
        'Best of all, they subvert predictable endings so old stories speak urgently to modern readers.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và kể tên 1 bộ phim hoặc cuốn sách hiện đại đã tái tưởng tượng (reimagine) một câu chuyện cổ tích hoặc thần thoại.',
          en: 'Listen to the 4 lines and name aloud one modern book or film that reimagines or subverts an older myth.',
        },
      ],
      voicePromptEn: 'Through deft allusions and intertextuality, modern writers reimagine classic tales to subvert stale expectations.',
      voicePromptVi: 'Bằng điển cố khéo léo và tính liên văn bản, nhà văn hiện đại tái tưởng tượng truyện xưa để lật ngược những kỳ vọng cũ kỹ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Văn phong (Prose Style), Nhịp điệu câu chữ & Sức mạnh của sự tiết chế!',
        en: 'Day 5: Prose cadence, lyricism, and the power of understated restraint!',
      },
    },
    {
      dayNumber: 5,
      slug: 'prose-style-cadence-restraint',
      title: {
        vi: 'Văn phong, Nhịp điệu câu chữ & Sức mạnh của sự tiết chế',
        en: 'Prose Style, Cadence & Understated Restraint',
      },
      subtitle: {
        vi: 'cadence, sparse, lyricism, understated',
        en: 'Critique sentence music, word economy, and emotional restraint in fiction',
      },
      goal: {
        vi: 'Đánh giá được chất lượng hành văn—từ văn phong tinh giản đến chất thơ và nhịp điệu câu chữ—bằng từ vựng phê bình C1.',
        en: 'Evaluate prose craft—from sparse economy to musical cadence and understated emotion—at C1 level.',
      },
      intro: {
        vi: 'Có nhà văn chinh phục người đọc bằng câu văn giàu chất thơ; người khác lại gây nghẹn ngào chỉ bằng những câu ngắn gọn, khô khốc đến rợn người. Hôm nay ta học cách bình luận văn phong.',
        en: 'Some writers dazzle with lyrical music; others break your heart with two plain words. Today equips you to analyze prose cadence, economy, and emotional restraint.',
      },
      vocab: [
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu, âm hưởng lên xuống tự nhiên của câu văn',
          example: 'Reading the paragraph aloud reveals the hypnotic cadence of her prose.',
          exampleVi: 'Đọc thành tiếng đoạn văn làm lộ rõ nhịp điệu mê hoặc trong văn phong của bà.',
        },
        {
          en: 'sparse',
          ipa: '/spɑːrs/',
          vi: 'tiết chế, tối giản, chắt lọc từng chữ không thừa thãi',
          example: 'His sparse prose leaves wide white space around grief instead of drowning it in adjectives.',
          exampleVi: 'Văn phong tối giản của ông chừa lại khoảng trống mênh mông quanh nỗi đau thay vì nhấn chìm nó trong tính từ.',
        },
        {
          en: 'lyricism',
          ipa: '/ˈlɪr.ɪ.sɪ.zəm/',
          vi: 'chất trữ tình, giàu nhạc tính và cảm xúc thi ca trong văn xuôi',
          example: 'The memoir balances journalistic precision with moments of unexpected lyricism.',
          exampleVi: 'Cuốn hồi ký cân bằng giữa độ chính xác báo chí và những khoảnh khắc giàu chất trữ tình bất ngờ.',
        },
        {
          en: 'understated',
          ipa: '/ˌʌn.dɚˈsteɪ.t̬ɪd/',
          vi: 'kín đáo, tiết chế nhẹ nhàng nhưng thấm thía',
          example: 'An understated farewell at the train platform hits harder than a tearful monologue.',
          exampleVi: 'Lời chia tay tiết chế trên sân ga chạm sâu hơn hẳn một màn độc thoại đẫm nước mắt.',
        },
      ],
      patterns: [
        {
          en: 'What makes her [sparse] prose unforgettable is its rhythmic [cadence]—an [understated] elegance touched by quiet [lyricism].',
          vi: 'Điều làm văn phong [tối giản] của bà khó quên chính là [nhịp điệu] đều đặn—vẻ thanh lịch [tiết chế] điểm xuyết [chất trữ tình] lặng lẽ.',
        },
      ],
      pronunciation: [
        {
          sound: 'cadence /ˈkeɪ.dəns/ · lyricism /ˈlɪr.ɪ.sɪ.zəm/',
          ipa: '/ˈkeɪ.dəns · ˈlɪr.ɪ.sɪ.zəm/',
          tip: {
            vi: 'Nhấn âm đầu KAY trong "cadence" và LIR trong "lyricism" (LEER-uh-siz-uhm).',
            en: 'Stress KAY in "cadence" and LIR in "lyricism" (LEER-uh-siz-uhm).',
          },
          example: 'cadence · sparse · lyricism',
        },
      ],
      audioLines: [
        'Great prose is heard as much as seen: sentence cadence shapes tension long before plot resolves.',
        'Writers with sparse style trim ornate adjectives so every remaining noun carries weight.',
        'Conversely, controlled lyricism lets sensory metaphors sing without sliding into melodrama.',
        'Often, the most understated line on the page is the one readers remember ten years later.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đọc lại câu văn bạn thích nhất trong ngày với nhịp điệu chậm rãi, có khoảng nghỉ tinh tế.',
          en: 'Listen to the 4 lines and record a slow, measured reading emphasizing rhythm and strategic pauses.',
        },
      ],
      voicePromptEn: 'Even sparse prose achieves quiet lyricism when deliberate cadence and understated restraint leave room for the reader.',
      voicePromptVi: 'Ngay cả văn phong tối giản vẫn đạt tới chất trữ tình lặng lẽ khi nhịp điệu tinh tế và sự tiết chế chừa khoảng trống cho người đọc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—Phân tích văn học tức thì trong 8 giây!',
        en: 'Day 6: Speed Drill—instant C1 literary analysis in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week340-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phân tích tác phẩm & Thủ pháp tự sự',
        en: 'Speed Drill: Literary Devices & Narrative Critique',
      },
      subtitle: {
        vi: 'foreshadowing, protagonist, nuanced, resonant',
        en: 'Diagnose narrative choices and prose effects within 8 seconds',
      },
      goal: {
        vi: 'Bật phản xạ bình luận nhân vật chính, thủ pháp báo trước và độ lắng đọng tác phẩm trong 8 giây.',
        en: 'Respond fluidly within 8 seconds on foreshadowing, protagonist complexity, and literary resonance.',
      },
      intro: {
        vi: 'Speed Drill Tuần 340 kiểm tra độ nhạy phê bình văn học: nghe 3 câu hỏi về thủ pháp kể chuyện và trả lời súc tích trong 8 giây!',
        en: 'Week 340 Speed Drill tests your literary agility: hear 3 questions on narrative craft and deliver concise 8-second C1 critiques.',
      },
      vocab: [
        {
          en: 'foreshadowing',
          ipa: '/fɔːrˈʃæd.oʊ.ɪŋ/',
          vi: 'thủ pháp gieo mầm báo trước (cài cắm chi tiết nhỏ báo hiệu biến cố sau này)',
          example: 'On a second reading, the casual remark about winter roads proves chilling foreshadowing.',
          exampleVi: 'Khi đọc lại lần hai, câu nhận xét vu vơ về con đường mùa đông hóa ra là chi tiết báo trước lạnh người.',
        },
        {
          en: 'protagonist',
          ipa: '/proʊˈtæɡ.ə.nɪst/',
          vi: 'nhân vật trung tâm của tác phẩm',
          example: 'Modern novels rarely require a likable protagonist—only a psychologically credible one.',
          exampleVi: 'Tiểu thuyết hiện đại hiếm khi đòi hỏi nhân vật chính phải dễ mến—chỉ cần thuyết phục về mặt tâm lý.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, đa chiều sắc thái, tránh trắng–đen đơn giản',
          example: 'The author offers a nuanced portrait of ambition without turning anyone into a cartoon villain.',
          exampleVi: 'Tác giả phác họa bức chân dung đa sắc thái về tham vọng mà không biến ai thành kẻ phản diện một chiều.',
        },
        {
          en: 'resonant',
          ipa: '/ˈrez.ən.ənt/',
          vi: 'có độ ngân vang, chạm sâu và đọng lại lâu trong tâm trí',
          example: 'Its closing paragraph feels quietly resonant rather than artificially dramatic.',
          exampleVi: 'Đoạn văn kết sách tạo cảm giác ngân vang lặng lẽ chứ không kịch tính giả tạo.',
        },
      ],
      patterns: [
        {
          en: 'Subtle [foreshadowing] and a [nuanced] [protagonist] make the ending deeply [resonant] upon reflection.',
          vi: 'Thủ pháp [báo trước] tinh tế cùng [nhân vật chính] [đa chiều sắc thái] khiến đoạn kết [ngân vang sâu sắc] khi ngẫm lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist /proʊˈtæɡ.ə.nɪst/ · nuanced /ˈnuː.ɑːnst/',
          ipa: '/proʊˈtæɡ.ə.nɪst · ˈnuː.ɑːnst/',
          tip: {
            vi: 'Nhấn âm TAG trong "protagonist" và đọc "nuanced" với âm cuối /st/ rõ gọn.',
            en: 'Stress TAG in "protagonist" and finish "nuanced" cleanly with /st/.',
          },
          example: 'protagonist · foreshadowing · nuanced',
        },
      ],
      audioLines: [
        'Skilled foreshadowing hides in plain sight so plot turns feel surprising yet inevitable.',
        'A flawed protagonist invites deeper empathy than an idealized hero.',
        'Nuanced storytelling trusts readers to weigh competing truths without heavy narration.',
        'That quiet restraint is what makes great books emotionally resonant years afterward.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời trọn vẹn 3 câu Speed Drill trong 8 giây/câu, giữ giọng nói tự tin và rõ âm cuối.',
          en: 'Answer all 3 Speed Drill prompts in 8 seconds each with crisp articulation and confident C1 pacing.',
        },
      ],
      voicePromptEn: 'Rather than tidy morals, subtle foreshadowing and a nuanced protagonist create a truly resonant story.',
      voicePromptVi: 'Thay cho bài học đạo đức gọn lỏn, chi tiết báo trước tinh tế và nhân vật chính đa chiều tạo nên câu chuyện thực sự ngân vang.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai câu lạc bộ sách—Tranh luận tiểu thuyết hiện đại cùng tiến sĩ văn học!',
        en: 'Day 7: Role-play a literary seminar discussing ambiguity and close reading!',
      },
      speedDrill: [
        {
          id: 'w340-sd1',
          promptEn: 'A reader complains the main character is selfish and hard to root for. How do you defend the novel?',
          promptVi: 'Một độc giả phàn nàn nhân vật chính ích kỷ và khó ưa. Bạn bảo vệ cuốn tiểu thuyết ra sao?',
          sampleAnswerEn: 'A nuanced protagonist does not have to be likable—deep interiority makes their contradictions compelling and human.',
          sampleAnswerVi: 'Một nhân vật chính đa sắc thái không nhất thiết phải dễ mến—chiều sâu nội tâm khiến mâu thuẫn của họ rất thuyết phục và chân thực.',
          targetSeconds: 8,
        },
        {
          id: 'w340-sd2',
          promptEn: 'Why did the author scatter jumbled flashbacks instead of telling the tragedy in chronological order?',
          promptVi: 'Vì sao tác giả rải các đoạn hồi tưởng lộn xộn thay vì kể bi kịch theo thứ tự thời gian?',
          sampleAnswerEn: 'The fragmented, nonlinear structure mirrors grief while letting subtle foreshadowing build toward an earned epiphany.',
          sampleAnswerVi: 'Cấu trúc phân mảnh phi tuyến tính phản chiếu nỗi đau mất mát, đồng thời giúp các chi tiết báo trước dẫn tới khoảnh khắc bừng ngộ.',
          targetSeconds: 8,
        },
        {
          id: 'w340-sd3',
          promptEn: 'In one sentence, explain what separates rich literary symbolism from heavy-handed preaching.',
          promptVi: 'Trong một câu, hãy giải thích điều gì phân biệt biểu tượng văn học sâu sắc với lối thuyết giảng nặng nề.',
          sampleAnswerEn: 'True symbolism relies on understated motifs and ambiguity that invite reflection instead of forcing one rigid message.',
          sampleAnswerVi: 'Biểu tượng đích thực dựa vào mô-típ tiết chế và tính đa nghĩa gợi suy ngẫm thay vì áp đặt một thông điệp cứng nhắc.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week340-book-club-seminar-roleplay',
      title: {
        vi: 'Nhập vai: Hội thảo văn học phân tích tiểu thuyết hiện đại',
        en: 'Role-Play: Modern Literature Seminar & Close Reading',
      },
      subtitle: {
        vi: 'open-ended, moral ambiguity, catharsis, close reading',
        en: '6-turn seminar exchange with Professor Julian',
      },
      goal: {
        vi: 'Tham gia thảo luận văn học chuyên sâu, đối chiếu dẫn chứng văn bản (close reading) và bàn về cái kết mở bằng tiếng Anh C1.',
        en: 'Engage in close textual analysis and debate moral ambiguity and catharsis in a 6-turn seminar with Julian.',
      },
      intro: {
        vi: 'Trong buổi seminar văn học cùng Giáo sư Julian, cả nhóm vừa đọc xong một cuốn tiểu thuyết hiện đại có cái kết bỏ ngỏ đầy tranh cãi. Hãy trình bày phần đọc sâu (close reading) của bạn!',
        en: 'In Professor Julian’s literature seminar, your group just finished a modern novel with an unsettling, open-ended finale. Share your close reading fluently.',
      },
      vocab: [
        {
          en: 'open-ended',
          ipa: '/ˌoʊ.pənˈen.dɪd/',
          vi: 'mở ngỏ, không khép lại bằng một câu trả lời dứt điểm duy nhất',
          example: 'The open-ended epilogue invites readers to keep debating the narrator’s innocence.',
          exampleVi: 'Phần vĩ thanh mở ngỏ mời gọi độc giả tiếp tục tranh luận về sự vô tội của người kể chuyện.',
        },
        {
          en: 'moral ambiguity',
          ipa: '/ˈmɔːr.əl ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'sự mơ hồ về mặt đạo đức (không phân định rạch ròi thiện–ác tuyệt đối)',
          example: 'Great wartime fiction confronts moral ambiguity rather than dividing characters into saints and monsters.',
          exampleVi: 'Văn học chiến tranh xuất sắc đối diện trực tiếp với sự mơ hồ đạo đức thay vì chia nhân vật thành thánh nhân và quái vật.',
        },
        {
          en: 'catharsis',
          ipa: '/kəˈθɑːr.sɪs/',
          vi: 'sự thanh lọc tâm hồn, giải tỏa cảm xúc dồn nén sau cao trào nghệ thuật',
          example: 'Instead of melodramatic tears, the final quiet reconciliation delivers genuine catharsis.',
          exampleVi: 'Thay vì nước mắt sướt mướt, cuộc hòa giải lặng lẽ cuối truyện mang lại sự thanh lọc cảm xúc chân thực.',
        },
        {
          en: 'close reading',
          ipa: '/kloʊs ˈriː.dɪŋ/',
          vi: 'phương pháp đọc sâu (phân tích tỉ mỉ từng từ ngữ, cú pháp, hình ảnh trong văn bản)',
          example: 'A close reading of chapter three reveals subtle shifts in pronoun choice.',
          exampleVi: 'Một lượt đọc sâu chương ba cho thấy sự dịch chuyển tinh tế trong cách lựa chọn đại từ nhân xưng.',
        },
      ],
      patterns: [
        {
          en: 'A [close reading] shows that the [open-ended] finale resists tidy [catharsis] precisely to honor the novel’s [moral ambiguity].',
          vi: 'Lượt [đọc sâu] cho thấy cái kết [mở ngỏ] khước từ sự [thanh lọc] gọn ghẽ chính là để tôn trọng [sự mơ hồ đạo đức] của tiểu thuyết.',
        },
      ],
      pronunciation: [
        {
          sound: 'catharsis /kəˈθɑːr.sɪs/ · close reading /kloʊs ˈriː.dɪŋ/',
          ipa: '/kəˈθɑːr.sɪs · kloʊs ˈriː.dɪŋ/',
          tip: {
            vi: 'Đọc "catharsis" nhấn âm THAR với /θ/ nhẹ, và đọc tính từ "close" kết thúc bằng /s/ (không phải /z/ như động từ).',
            en: 'Stress THAR in "catharsis" with /θ/, and end the adjective "close" with /s/ (not /z/).',
          },
          example: 'catharsis · close reading · moral ambiguity',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Did anyone else feel unsettled by that open-ended final chapter? Were we meant to trust the narrator at all?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Close reading of the timeline reveals three quiet contradictions—classic signs of an unreliable narrator.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'True, yet her sparse, understated prose makes her self-deception feel surprisingly tender.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Exactly. That tension creates moral ambiguity where we condemn her choices yet still understand her grief.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'And why avoid a neat confession scene at the end? Did the book still offer catharsis?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—not tidy courtroom catharsis, but a resonant literary epiphany about how memory edits regret.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt seminar cùng Giáo sư Julian và thu âm 1 phút nhận xét cuốn sách ấn tượng nhất bạn từng đọc.',
          en: 'Complete all 6 seminar turns with Julian and record a 1-minute literary critique of a memorable novel.',
        },
      ],
      voicePromptEn: 'Through close reading, an open-ended finale preserves moral ambiguity while still delivering quiet emotional catharsis.',
      voicePromptVi: 'Qua việc đọc sâu, cái kết mở ngỏ giữ trọn sự mơ hồ đạo đức mà vẫn mang lại sự thanh lọc cảm xúc lặng lẽ.',
      nextDayTeaser: {
        vi: 'Tuần 341: Âm nhạc, Mỹ thuật & Công nghiệp sáng tạo!',
        en: 'Week 341: Music, Visual Arts & Creative Industries!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi seminar văn học cùng Giáo sư Julian phân tích người kể chuyện và cái kết mở của tiểu thuyết hiện đại.',
          en: 'Modern literature seminar with Professor Julian unpacking unreliable narration and an open-ended finale.',
        },
        partnerName: 'Julian',
        learnerRole: 'Thành viên thảo luận văn học (Seminar Participant)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s open the floor: were you frustrated by how open-ended the final chapter feels, or did it fit the novel?',
            vi: 'Ta bắt đầu thảo luận nhé: các bạn có hụt hẫng vì chương cuối mở ngỏ quá mức không, hay thấy nó vừa vặn với cuốn tiểu thuyết?',
          },
          {
            speaker: 'learner',
            en: 'It actually fits brilliantly—a close reading of her stream of consciousness exposes an unreliable narrator who cannot face the whole truth.',
            vi: 'Thực ra nó khớp một cách xuất sắc—việc đọc sâu dòng ý thức của cô ấy phơi bày một người kể thiếu tin cậy không dám đối diện trọn vẹn sự thật.',
            hint: {
              vi: 'Dùng "close reading", "stream of consciousness" và "unreliable narrator".',
              en: 'Use "close reading", "stream of consciousness", and "unreliable narrator".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sharp catch. Still, notice how her sparse prose style avoids melodrama. Does that restraint soften our judgment of her?',
            vi: 'Phát hiện sắc bén đấy. Tuy nhiên, hãy để ý văn phong tối giản của cô tránh được lối bi lụy. Sự tiết chế đó có làm ta bớt phán xét cô ấy không?',
          },
          {
            speaker: 'learner',
            en: 'Yes, the understated cadence pulls us into her interiority and deepens the novel’s moral ambiguity rather than painting simple guilt.',
            vi: 'Có chứ, nhịp điệu tiết chế kéo ta vào chiều sâu nội tâm của cô và đào sâu tính mơ hồ đạo đức của tiểu thuyết thay vì vẽ ra tội lỗi đơn giản.',
            hint: {
              vi: 'Kết hợp "understated", "cadence", "interiority" và "moral ambiguity".',
              en: 'Combine "understated", "cadence", "interiority", and "moral ambiguity".',
            },
          },
          {
            speaker: 'partner',
            en: 'What about the recurring image of the untuned piano—decorative background, or something deeper?',
            vi: 'Còn hình ảnh lặp đi lặp lại của cây đàn piano lệch dây thì sao—chỉ là phông nền trang trí, hay mang ý nghĩa sâu hơn?',
          },
          {
            speaker: 'learner',
            en: 'It functions as a resonant motif of unspoken grief, giving the quiet ending genuine catharsis without needing an artificial confession.',
            vi: 'Nó đóng vai trò một mô-típ đầy dư âm về nỗi đau chưa thốt thành lời, mang lại cho cái kết lặng lẽ sự thanh lọc chân thực mà không cần lời thú tội gượng ép.',
            hint: {
              vi: 'Dùng "resonant", "motif" và "catharsis".',
              en: 'Use "resonant", "motif", and "catharsis".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_341 = buildWeekLessons({
  weekNumber: 341,
  level: 'Level B2→C1',
  weekTitleVi: 'Âm nhạc, Mỹ thuật & Công nghiệp sáng tạo',
  weekTitleEn: 'Music, Visual Arts & Creative Industries',
  days: [
    {
      dayNumber: 1,
      slug: 'curatorial-vision-aesthetic-dialogue',
      title: {
        vi: 'Tầm nhìn giám tuyển & Đối thoại thẩm mỹ đương đại',
        en: 'Curatorial Vision & Contemporary Aesthetics',
      },
      subtitle: {
        vi: 'curatorial, avant-garde, minimalism, provocative',
        en: 'Discuss exhibitions and visual art movements with C1 precision',
      },
      goal: {
        vi: 'Bình luận ý đồ sắp đặt triển lãm, các trào lưu tiên phong và chủ nghĩa tối giản bằng ngôn ngữ mỹ thuật chuẩn C1.',
        en: 'Critique exhibition design, avant-garde experimentation, and minimalist aesthetics at C1 level.',
      },
      intro: {
        vi: 'Một triển lãm nghệ thuật xuất sắc không đơn thuần là treo tranh lên tường—đó là cuộc đối thoại do giám tuyển dàn dựng giữa các tác phẩm và người xem. Tuần 341 mở ra thế giới mỹ thuật, âm nhạc và kinh tế sáng tạo.',
        en: 'A memorable exhibition never merely hangs canvases on a wall—it stages a dialogue between works, space, and viewers. Week 341 explores visual arts, music, and the creative economy.',
      },
      vocab: [
        {
          en: 'curatorial',
          ipa: '/ˌkjʊr.əˈtɔːr.i.əl/',
          vi: 'thuộc về giám tuyển, nghệ thuật tuyển chọn và dàn dựng triển lãm',
          example: 'The curatorial statement reframed nineteenth-century landscapes alongside industrial waste photos.',
          exampleVi: 'Tuyên ngôn giám tuyển đã đặt lại tranh phong cảnh thế kỷ mười chín bên cạnh ảnh rác thải công nghiệp.',
        },
        {
          en: 'avant-garde',
          ipa: '/ˌæv.ɑːntˈɡɑːrd/',
          vi: 'tiên phong, phá cách đi trước quy chuẩn truyền thống',
          example: 'What shocked audiences as avant-garde in 1920 now hangs calmly in major museums.',
          exampleVi: 'Những gì từng gây sốc như nghệ thuật tiên phong năm 1920 giờ treo trang trọng trong các bảo tàng lớn.',
        },
        {
          en: 'minimalism',
          ipa: '/ˈmɪn.ə.mə.lɪ.zəm/',
          vi: 'chủ nghĩa tối giản (lược bỏ trang trí dư thừa để tôn vinh hình khối, chất liệu thuần khiết)',
          example: 'Architectural minimalism highlights natural light and raw concrete rather than ornament.',
          exampleVi: 'Chủ nghĩa tối giản kiến trúc tôn vinh ánh sáng tự nhiên và bê tông thô thay vì chi tiết trang trí.',
        },
        {
          en: 'provocative',
          ipa: '/prəˈvɑː.kə.t̬ɪv/',
          vi: 'gợi suy ngẫm mạnh mẽ, khiêu khích tư duy quen thuộc',
          example: 'The installation is deeply provocative without relying on cheap shock value.',
          exampleVi: 'Tác phẩm sắp đặt gây suy ngẫm sâu sắc mà không cần dựa vào chiêu trò gây sốc rẻ tiền.',
        },
      ],
      patterns: [
        {
          en: 'Through sharp [curatorial] juxtaposition, pairing [avant-garde] installations with stark [minimalism] yields a [provocative] exhibition.',
          vi: 'Qua sự đặt cạnh có tính [giám tuyển] sắc sảo, việc ghép sắp đặt [tiên phong] với [chủ nghĩa tối giản] cô đọng tạo nên triển lãm [giàu tính gợi mở tư duy].',
        },
      ],
      pronunciation: [
        {
          sound: 'curatorial /ˌkjʊr.əˈtɔːr.i.əl/ · avant-garde /ˌæv.ɑːntˈɡɑːrd/',
          ipa: '/ˌkjʊr.əˈtɔːr.i.əl · ˌæv.ɑːntˈɡɑːrd/',
          tip: {
            vi: 'Nhấn âm TOR trong "curatorial" và GARD trong "avant-garde" (a-vahnt-GARD).',
            en: 'Stress TOR in "curatorial" and GARD in "avant-garde" (a-vahnt-GARD).',
          },
          example: 'curatorial · avant-garde · provocative',
        },
      ],
      audioLines: [
        'Thoughtful curatorial choices turn separate artworks into a coherent visual argument.',
        'At first glance, stark minimalism may look effortless, yet every proportion is fiercely deliberate.',
        'Historically, avant-garde artists challenged cozy habits before audiences caught up decades later.',
        'The strongest contemporary exhibitions remain provocative precisely because they ask rather than lecture.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và mô tả 1 triển lãm, tòa nhà hoặc tác phẩm tối giản ấn tượng bạn từng thấy.',
          en: 'Listen to the 4 lines and describe aloud one minimalist artwork, building, or exhibition that struck you.',
        },
      ],
      voicePromptEn: 'Bold curatorial vision pairs avant-garde inquiry with disciplined minimalism to spark provocative dialogue.',
      voicePromptVi: 'Tầm nhìn giám tuyển táo bạo kết hợp tinh thần tiên phong với sự tối giản kỷ luật để khơi mở đối thoại giàu suy ngẫm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Âm sắc (Timbre), Nhịp đảo phách & Giao thoa thể loại âm nhạc!',
        en: 'Day 2: Musical timbre, syncopation, and cross-genre fusion!',
      },
    },
    {
      dayNumber: 2,
      slug: 'musical-structure-timbre-genre-fusion',
      title: {
        vi: 'Âm sắc, Nhịp đảo phách & Sự giao thoa thể loại âm nhạc',
        en: 'Timbre, Syncopation & Musical Genre-Blending',
      },
      subtitle: {
        vi: 'timbre, syncopation, genre-blending, acoustic',
        en: 'Describe sonic texture and rhythm beyond "catchy beat"',
      },
      goal: {
        vi: 'Miêu tả sắc thái âm thanh, kết cấu nhịp và xu hướng pha trộn thể loại âm nhạc hiện đại bằng vốn từ C1 tinh tế.',
        en: 'Describe sonic color, rhythmic feel, and cross-genre experimentation with refined C1 vocabulary.',
      },
      intro: {
        vi: 'Cùng một nốt nhạc nhưng tiếng kèn đồng ấm, đàn tranh mộc hay synthesizer điện tử mang lại cảm xúc hoàn toàn khác—đó chính là âm sắc (timbre). Hôm nay bạn nâng cấp vốn từ bình luận âm nhạc.',
        en: 'Play the identical note on brass, acoustic guitar, or an analog synth and the emotion shifts completely—that difference is timbre. Today upgrades your musical vocabulary.',
      },
      vocab: [
        {
          en: 'timbre',
          ipa: '/ˈtæm.bɚ/',
          vi: 'âm sắc (chất màu âm thanh đặc trưng giúp phân biệt nhạc cụ hoặc giọng hát)',
          example: 'The cellist’s warm, woody timbre anchors the entire electronic arrangement.',
          exampleVi: 'Âm sắc trầm ấm mộc mạc của cây đàn cello làm điểm tựa cho cả bản phối điện tử.',
        },
        {
          en: 'syncopation',
          ipa: '/ˌsɪŋ.kəˈpeɪ.ʃən/',
          vi: 'nhịp đảo phách (nhấn vào phách yếu hoặc khoảng nghỉ giữa phách để tạo độ nảy)',
          example: 'Playful syncopation gives jazz and funk grooves their irresistible forward bounce.',
          exampleVi: 'Nhịp đảo phách đầy biến hóa mang lại cho giai điệu jazz và funk độ nảy cuốn hút khó cưỡng.',
        },
        {
          en: 'genre-blending',
          ipa: '/ˈʒɑːn.rə ˈblen.dɪŋ/',
          vi: 'giao thoa đa thể loại âm nhạc',
          example: 'Today’s genre-blending producers weave folk melodies seamlessly into ambient hip-hop.',
          exampleVi: 'Các nhà sản xuất nhạc đa thể loại ngày nay đan cài mượt mà giai điệu dân gian vào hip-hop không gian.',
        },
        {
          en: 'acoustic',
          ipa: '/əˈkuː.stɪk/',
          vi: 'mộc, không khuếch đại điện tử (hoặc thuộc về âm học không gian)',
          example: 'Stripping the track down to one acoustic guitar revealed the strength of the songwriting.',
          exampleVi: 'Tối giản bản thu xuống chỉ còn một cây guitar mộc làm lộ rõ sức nặng của phần sáng tác.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [acoustic] [timbre] with crisp [syncopation], the album achieves fresh [genre-blending] originality.',
          vi: 'Khi ghép [âm sắc] [mộc mạc] cùng [nhịp đảo phách] sắc nét, album đạt tới sự độc đáo của [giao thoa thể loại] đầy mới mẻ.',
        },
      ],
      pronunciation: [
        {
          sound: 'timbre /ˈtæm.bɚ/ · genre /ˈʒɑːn.rə/',
          ipa: '/ˈtæm.bɚ · ˈʒɑːn.rə/',
          tip: {
            vi: 'Trong âm nhạc, "timbre" đọc là TAM-ber (không đọc như "timber" gỗ), và "genre" bắt đầu bằng /ʒ/ êm.',
            en: 'In music, pronounce "timbre" as TAM-ber (distinct from "timber"), and start "genre" with a soft /ʒ/.',
          },
          example: 'timbre · syncopation · genre-blending',
        },
      ],
      audioLines: [
        'Timbre is the sonic fingerprint that separates a breathy flute from a bright brass horn.',
        'When drummers shift emphasis off the steady pulse, syncopation wakes up the listener’s body.',
        'Increasingly, global artists embrace genre-blending rather than staying inside narrow radio categories.',
        'Pairing raw acoustic strings with modern production gives digital tracks lasting human warmth.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý đọc chuẩn "timbre" (/ˈtæm.bɚ/), rồi giới thiệu 1 bài hát bạn thích bằng các từ vừa học.',
          en: 'Listen to the 4 lines, practice saying "timbre" (/ˈtæm.bɚ/), and describe one favorite track using today’s vocabulary.',
        },
      ],
      voicePromptEn: 'Combining warm acoustic timbre with infectious syncopation turns genre-blending experiments into memorable music.',
      voicePromptVi: 'Kết hợp âm sắc mộc ấm áp với nhịp đảo phách lôi cuốn biến những thử nghiệm giao thoa thể loại thành âm nhạc khó quên.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bảo trợ nghệ thuật, Thương mại hóa & Giá trị chân thực!',
        en: 'Day 3: Patronage, commodification, and the tension inside art markets!',
      },
    },
    {
      dayNumber: 3,
      slug: 'patronage-commodification-art-market',
      title: {
        vi: 'Bảo trợ nghệ thuật, Thương mại hóa & Thị trường sáng tạo',
        en: 'Patronage, Commodification & the Art Market',
      },
      subtitle: {
        vi: 'commodification, patronage, authenticity, commercialize',
        en: 'Debate the delicate balance between creative freedom and market survival',
      },
      goal: {
        vi: 'Phân tích căng thẳng giữa lý tưởng sáng tạo thuần túy và áp lực thị trường trong ngành công nghiệp sáng tạo ở trình độ C1.',
        en: 'Analyze the enduring tension between artistic autonomy and market pressures at C1 level.',
      },
      intro: {
        vi: 'Nghệ sĩ vừa cần tự do thử nghiệm, vừa cần tài chính để sống và sáng tác tiếp. Nhưng khi mọi tác phẩm đều bị định giá như hàng hóa đầu tư, điều gì xảy ra với sự chân thực? Hôm nay ta bàn về bài toán này.',
        en: 'Artists need funding to survive, yet turning every expression into a speculative asset carries real risk. Today explores patronage, authenticity, and the commodification of culture.',
      },
      vocab: [
        {
          en: 'commodification',
          ipa: '/kəˌmɑː.də.fəˈkeɪ.ʃən/',
          vi: 'sự hàng hóa hóa (biến giá trị văn hóa, tinh thần thành món hàng mua bán thuần túy)',
          example: 'Critics warn that the commodification of street art strips away its rebellious origins.',
          exampleVi: 'Giới phê bình cảnh báo việc hàng hóa hóa nghệ thuật đường phố làm mất đi nguồn cội phản kháng của nó.',
        },
        {
          en: 'patronage',
          ipa: '/ˈpeɪ.trə.nɪdʒ/',
          vi: 'sự bảo trợ, tài trợ tài chính cho nghệ sĩ và tổ chức văn hóa',
          example: 'Public arts patronage lets experimental theaters stage daring plays without chasing quick box-office hits.',
          exampleVi: 'Quỹ bảo trợ nghệ thuật công giúp các nhà hát thử nghiệm dựng những vở diễn táo bạo mà không phải chạy theo doanh thu phòng vé tức thì.',
        },
        {
          en: 'authenticity',
          ipa: '/ˌɔː.θenˈtɪs.ə.t̬i/',
          vi: 'tính chân thực, nguyên bản xuất phát từ trải nghiệm thật',
          example: 'Audiences quickly sense when a pop campaign fakes authenticity to sell merchandise.',
          exampleVi: 'Khán giả nhanh chóng nhận ra khi một chiến dịch nhạc pop giả vờ chân thực chỉ để bán hàng hóa đi kèm.',
        },
        {
          en: 'commercialize',
          ipa: '/kəˈmɜːr.ʃə.laɪz/',
          vi: 'thương mại hóa, đưa vào khai thác lợi nhuận thị trường',
          example: 'Independent festivals struggle to scale up without commercializing their entire lineup.',
          exampleVi: 'Các lễ hội độc lập chật vật mở rộng quy mô mà không thương mại hóa toàn bộ danh sách nghệ sĩ biểu diễn.',
        },
      ],
      patterns: [
        {
          en: 'Without independent [patronage], pressure to [commercialize] accelerates [commodification] and threatens artistic [authenticity].',
          vi: 'Thiếu [sự bảo trợ] độc lập, áp lực [thương mại hóa] sẽ thúc đẩy [sự hàng hóa hóa] và đe dọa [tính chân thực] nghệ thuật.',
        },
      ],
      pronunciation: [
        {
          sound: 'commodification /kəˌmɑː.də.fəˈkeɪ.ʃən/ · patronage /ˈpeɪ.trə.nɪdʒ/',
          ipa: '/kəˌmɑː.də.fəˈkeɪ.ʃən · ˈpeɪ.trə.nɪdʒ/',
          tip: {
            vi: 'Nhấn âm KAY trong "commodification" và PAY trong "patronage" (PAY-truh-nij).',
            en: 'Stress KAY in "commodification" and PAY in "patronage" (PAY-truh-nij).',
          },
          example: 'commodification · patronage · authenticity',
        },
      ],
      audioLines: [
        'Creative careers have always balanced private passion against economic survival.',
        'Thoughtful patronage—whether civic grants or foundation stipends—buys artists time to take risks.',
        'By contrast, aggressive efforts to commercialize every trend can flatten bold voices into safe products.',
        'Resisting total commodification helps creators protect both originality and audience trust in authenticity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu quan điểm cá nhân trong 30 giây: Nghệ sĩ hợp tác với thương hiệu có làm mất tính chân thực không?',
          en: 'Listen to the 4 lines and give a 30-second opinion: Does brand sponsorship inevitably compromise authenticity?',
        },
      ],
      voicePromptEn: 'Healthy arts patronage shields creators from relentless pressure to commercialize, keeping commodification from eroding authenticity.',
      voicePromptVi: 'Sự bảo trợ nghệ thuật lành mạnh che chắn người sáng tạo khỏi áp lực thương mại hóa không ngừng, ngăn việc hàng hóa hóa làm phai nhạt tính chân thực.',
      nextDayTeaser: {
        vi: 'Ngày 4: Bản quyền, Sampling âm nhạc, Sáng tạo cùng AI & Bài kiểm tra nghe!',
        en: 'Day 4: Copyright, musical sampling, generative AI, and a C1 listening quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'copyright-sampling-ai-creativity',
      title: {
        vi: 'Bản quyền, Lấy mẫu âm thanh (Sampling) & Sáng tạo kỷ nguyên AI',
        en: 'Copyright, Sampling & AI-Era Creativity',
      },
      subtitle: {
        vi: 'intellectual property, sampling, derivative, royalties',
        en: 'Navigate legal and ethical debates over inspiration vs. imitation',
      },
      goal: {
        vi: 'Nghe hiểu và tranh luận sắc bén về ranh giới giữa tiếp nối sáng tạo, bản quyền sở hữu trí tuệ và mô hình AI huấn luyện trên tác phẩm có sẵn.',
        en: 'Comprehend and debate creative borrowing, copyright royalties, and AI training ethics at C1 level.',
      },
      intro: {
        vi: 'Từ hip-hop dùng đoạn trống cắt ghép (sampling) đến AI tạo nhạc học từ hàng triệu bản thu, luật sở hữu trí tuệ đang đứng trước câu hỏi lớn nhất lịch sử. Hôm nay bạn luyện nghe và làm bài quiz 3 câu.',
        en: 'From hip-hop crate-digging to generative audio trained on vast catalogs, copyright law faces historic questions. Today pairs C1 listening with a 3-item quiz.',
      },
      vocab: [
        {
          en: 'intellectual property',
          ipa: '/ˌɪn.t̬əlˈek.tʃu.əl ˈprɑː.pɚ.t̬i/',
          vi: 'tài sản trí tuệ, quyền sở hữu trí tuệ đối với sáng tạo',
          example: 'Clear intellectual property agreements protect songwriters when tracks appear in global films.',
          exampleVi: 'Hợp đồng sở hữu trí tuệ rõ ràng bảo vệ nhạc sĩ khi ca khúc được dùng trong các bộ phim toàn cầu.',
        },
        {
          en: 'sampling',
          ipa: '/ˈsæm.plɪŋ/',
          vi: 'kỹ thuật lấy mẫu (trích một đoạn âm thanh có sẵn để biến tấu thành bản nhạc mới)',
          example: 'Creative sampling transforms a two-second soul horn into an entirely new rhythmic hook.',
          exampleVi: 'Kỹ thuật lấy mẫu sáng tạo biến đoạn kèn soul hai giây thành một câu móc nhịp hoàn toàn mới.',
        },
        {
          en: 'derivative',
          ipa: '/dɪˈrɪv.ə.t̬ɪv/',
          vi: 'mang tính phái sinh, lặp lại hoặc ăn theo bản gốc thiếu đột phá',
          example: 'Algorithms tuned solely for hits risk flooding streaming charts with derivative clones.',
          exampleVi: 'Thuật toán chỉ tinh chỉnh theo bài hit có nguy cơ làm ngập bảng xếp hạng bằng những bản sao ăn theo thiếu đột phá.',
        },
        {
          en: 'royalties',
          ipa: '/ˈrɔɪ.əl.tiz/',
          vi: 'tiền bản quyền trả cho tác giả theo lượt phát hoặc doanh số',
          example: 'Independent musicians argue streaming royalties barely cover studio production costs.',
          exampleVi: 'Các nhạc sĩ độc lập cho rằng tiền bản quyền phát trực tuyến hầu như không đủ bù chi phí phòng thu.',
        },
      ],
      patterns: [
        {
          en: 'While transformative [sampling] respects [intellectual property] and pays fair [royalties], unregulated automation risks churning out [derivative] clones.',
          vi: 'Trong khi [lấy mẫu] có biến đổi sáng tạo vẫn tôn trọng [sở hữu trí tuệ] và trả [tiền bản quyền] công bằng, tự động hóa thiếu kiểm soát có nguy cơ đẻ ra các bản sao [ăn theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'derivative /dɪˈrɪv.ə.t̬ɪv/ · royalties /ˈrɔɪ.əl.tiz/',
          ipa: '/dɪˈrɪv.ə.t̬ɪv · ˈrɔɪ.əl.tiz/',
          tip: {
            vi: 'Nhấn âm RIV trong "derivative" (duh-RIV-uh-tiv) và âm đầu ROY trong "royalties".',
            en: 'Stress RIV in "derivative" (duh-RIV-uh-tiv) and ROY in "royalties".',
          },
          example: 'derivative · royalties · intellectual property',
        },
      ],
      audioLines: [
        'Every artistic generation borrows motifs from ancestors, yet intellectual property laws try to draw fair boundaries.',
        'At its best, musical sampling honors heritage while sharing royalties transparently with original creators.',
        'Today, generative models raise sharper questions when systems train on copyrighted catalogs without consent.',
        'Lawmakers must distinguish genuine human transformation from effortless, derivative imitation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu trắc nghiệm và nêu quan điểm 30 giây về cách trả tiền bản quyền công bằng trong kỷ nguyên AI.',
          en: 'Listen, finish the 3-question quiz, and state a 30-second view on fair royalties in the AI era.',
        },
      ],
      voicePromptEn: 'Transformative sampling honors intellectual property and pays fair royalties, whereas uncredited AI mimicry looks purely derivative.',
      voicePromptVi: 'Việc lấy mẫu có biến đổi sáng tạo tôn trọng sở hữu trí tuệ và trả bản quyền công bằng, còn việc sao chép AI không ghi nhận chỉ là sản phẩm ăn theo.',
      nextDayTeaser: {
        vi: 'Ngày 5: Hạ tầng văn hóa & Sức sống của trải nghiệm biểu diễn trực tiếp!',
        en: 'Day 5: Cultural infrastructure, immersive spaces, and live performance!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các lập luận về bản quyền và sáng tạo công nghệ, rồi chọn đáp án chính xác.',
          en: 'Listen to the arguments on copyright and creative tech, then select the best answer.',
        },
        items: [
          {
            id: 'w341-d4-q1',
            audioText: 'Cleared sampling creates a win-win partnership because the original songwriter earns royalties whenever the new track succeeds.',
            question: {
              vi: 'Vì sao việc lấy mẫu đã xin phép (cleared sampling) được xem là mối quan hệ đôi bên cùng có lợi?',
              en: 'Why does cleared sampling create a win-win partnership?',
            },
            options: [
              'It eliminates the need for recording studios',
              'The original songwriter earns royalties as the new track succeeds',
              'It converts songs into public-domain folk tunes',
              'It guarantees top placement on streaming playlists',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhạc sĩ gốc vẫn nhận được tiền bản quyền khi tác phẩm mới gặt hái thành công.',
              en: 'The original songwriter earns royalties whenever the new track succeeds.',
            },
          },
          {
            id: 'w341-d4-q2',
            audioText: 'Artists worry less about human inspiration than automated tools flooding markets with cheap, derivative lookalikes.',
            question: {
              vi: 'Mối lo ngại lớn nhất của giới nghệ sĩ trước các công cụ tự động là gì?',
              en: 'What worries artists most about automated generation tools?',
            },
            options: [
              'That audiences will stop attending live festivals',
              'That markets will flood with cheap, derivative lookalikes',
              'That museum tickets will double in price',
              'That acoustic instruments will become illegal',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Họ lo thị trường sẽ bị tràn ngập bởi các sản phẩm ăn theo rẻ tiền thiếu giá trị sáng tạo thật.',
              en: 'They worry markets will be flooded with cheap, derivative lookalikes.',
            },
          },
          {
            id: 'w341-d4-q3',
            audioText: 'Modernizing intellectual property rules means requiring transparent licensing and attribution before commercial models train on living artists.',
            question: {
              vi: 'Giải pháp hiện đại hóa luật sở hữu trí tuệ được đề xuất trong đoạn nghe là gì?',
              en: 'What policy update for intellectual property does the speaker propose?',
            },
            options: [
              'Banning digital music software entirely',
              'Requiring transparent licensing and attribution before commercial training',
              'Paying royalties only to major record labels',
              'Removing attribution from online galleries',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đề xuất yêu cầu cấp phép minh bạch và ghi nhận nguồn trước khi mô hình thương mại huấn luyện trên tác phẩm của nghệ sĩ.',
              en: 'Requiring transparent licensing and attribution before commercial models train on living artists.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cultural-infrastructure-live-experience',
      title: {
        vi: 'Hạ tầng văn hóa & Sức hút không thể thay thế của nghệ thuật sống',
        en: 'Cultural Ecosystems & the Irreplaceable Live Experience',
      },
      subtitle: {
        vi: 'cultural ecosystem, ephemeral, immersive, democratize',
        en: 'Explain why live venues and public arts spaces remain vital in a digital age',
      },
      goal: {
        vi: 'Bảo vệ giá trị của không gian biểu diễn trực tiếp, tính tức thời phù du và nỗ lực phổ cập văn hóa ở trình độ C1.',
        en: 'Articulate why physical venues, ephemeral live moments, and accessible cultural infrastructure matter in a streaming era.',
      },
      intro: {
        vi: 'Dù ta có thể nghe mọi bản thu hay xem bảo tàng qua màn hình 4K, người ta vẫn xếp hàng để bước vào phòng hòa nhạc và nhà hát. Vì sao? Hôm nay ta tổng hợp giá trị của hệ sinh thái văn hóa.',
        en: 'Even with lossless streaming and 4K virtual galleries, audiences still line up for concert halls and local theaters. Today synthesizes the value of living cultural ecosystems.',
      },
      vocab: [
        {
          en: 'cultural ecosystem',
          ipa: '/ˈkʌl.tʃɚ.əl ˈiː.koʊˌsɪs.təm/',
          vi: 'hệ sinh thái văn hóa (mạng lưới sân khấu nhỏ, trường nghệ thuật, xưởng sáng tác và khán giả nuôi dưỡng nhau)',
          example: 'Closing neighborhood rehearsal rooms weakens the entire city’s cultural ecosystem.',
          exampleVi: 'Việc đóng cửa các phòng tập nhỏ ở khu phố làm suy yếu toàn bộ hệ sinh thái văn hóa của thành phố.',
        },
        {
          en: 'ephemeral',
          ipa: '/ɪˈfem.ɚ.əl/',
          vi: 'thoáng qua, tức thời không thể lặp lại y hệt lần hai',
          example: 'Live theater’s magic lies in its ephemeral nature—every performance exists only once.',
          exampleVi: 'Phép màu của sân khấu trực tiếp nằm ở tính tức thời không lặp lại—mỗi đêm diễn chỉ tồn tại đúng một lần.',
        },
        {
          en: 'immersive',
          ipa: '/ɪˈmɜːr.sɪv/',
          vi: 'đắm chìm đa giác quan, bao trùm người trải nghiệm',
          example: 'Soundscapes and projection mapping turned the abandoned warehouse into an immersive gallery.',
          exampleVi: 'Không gian âm thanh và trình chiếu ánh sáng biến nhà kho bỏ hoang thành phòng triển lãm đắm chìm.',
        },
        {
          en: 'democratize',
          ipa: '/dɪˈmɑː.krə.taɪz/',
          vi: 'dân chủ hóa, mở rộng cơ hội tiếp cận cho số đông mọi tầng lớp',
          example: 'Pay-what-you-can matinees help democratize classical music beyond wealthy subscribers.',
          exampleVi: 'Các suất diễn ban ngày trả phí tùy tâm giúp phổ cập nhạc cổ điển vượt ra khỏi nhóm khán giả giàu có.',
        },
      ],
      patterns: [
        {
          en: 'Digital archives [democratize] access, yet [ephemeral] and [immersive] live spaces remain the heartbeat of any thriving [cultural ecosystem].',
          vi: 'Kho lưu trữ số giúp [phổ cập] cơ hội tiếp cận, nhưng không gian sống [tức thời] và [đắm chìm] vẫn là nhịp đập của mọi [hệ sinh thái văn hóa] thịnh vượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'ephemeral /ɪˈfem.ɚ.əl/ · democratize /dɪˈmɑː.krə.taɪz/',
          ipa: '/ɪˈfem.ɚ.əl · dɪˈmɑː.krə.taɪz/',
          tip: {
            vi: 'Nhấn âm FEM trong "ephemeral" (ih-FEM-er-uhl) và MOK trong "democratize".',
            en: 'Stress FEM in "ephemeral" (ih-FEM-er-uhl) and MOK in "democratize".',
          },
          example: 'ephemeral · immersive · democratize',
        },
      ],
      audioLines: [
        'Streaming platforms undeniably democratize discovery, letting listeners explore global scenes from home.',
        'Still, superstars rarely emerge without a grassroots cultural ecosystem of small clubs and art schools.',
        'In a concert hall, shared breathing and acoustics make an ephemeral night feel irreproducible.',
        'Whether through live music or immersive installations, physical art reminds strangers that they share one world.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 45 giây kể về một trải nghiệm nghệ thuật trực tiếp (hòa nhạc, kịch, triển lãm) khiến bạn thấy khác hẳn xem qua màn hình.',
          en: 'Listen to the 4 lines and record a 45-second reflection on a live art or music experience that screens could never match.',
        },
      ],
      voicePromptEn: 'While streaming tools democratize access, ephemeral and immersive venues sustain the living cultural ecosystem.',
      voicePromptVi: 'Dù công cụ trực tuyến giúp phổ cập tiếp cận, các không gian biểu diễn tức thời và đắm chìm mới là nơi nuôi dưỡng hệ sinh thái văn hóa sống.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill—Tranh luận nghệ thuật & Công nghiệp sáng tạo trong 8 giây!',
        en: 'Day 6: Speed Drill—rapid C1 debates on art, money, and integrity!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week341-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Nghệ thuật, Bản quyền & Kinh tế sáng tạo',
        en: 'Speed Drill: Art, Copyright & Creative Economy',
      },
      subtitle: {
        vi: 'monetize, accessibility, mainstream, artistic integrity',
        en: 'Deliver crisp creative-industry arguments in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi nhanh trong 8 giây về cân bằng giữa doanh thu, tính đại chúng và bản lĩnh nghệ thuật.',
        en: 'Respond incisively within 8 seconds on monetization, cultural accessibility, and artistic integrity.',
      },
      intro: {
        vi: 'Bài Speed Drill cuối cùng của cụm tuần 337–341! Hãy giữ nhịp bình tĩnh, dùng từ vựng chính xác để trả lời 3 câu hỏi hóc búa về nghệ thuật và tiền bạc trong 8 giây.',
        en: 'Final Speed Drill for Weeks 337–341! Keep a steady C1 cadence and answer 3 sharp questions on art, access, and money within 8 seconds.',
      },
      vocab: [
        {
          en: 'monetize',
          ipa: '/ˈmɑː.nə.taɪz/',
          vi: 'chuyển hóa giá trị sáng tạo thành dòng doanh thu bền vững',
          example: 'Independent illustrators now monetize niche tutorials directly through member communities.',
          exampleVi: 'Các họa sĩ minh họa độc lập hiện chuyển hóa hướng dẫn chuyên sâu thành doanh thu trực tiếp qua cộng đồng thành viên.',
        },
        {
          en: 'accessibility',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i/',
          vi: 'khả năng tiếp cận dễ dàng, bình đẳng về chi phí, ngôn ngữ hay không gian',
          example: 'Free evening museum hours dramatically expand cultural accessibility for working families.',
          exampleVi: 'Khung giờ mở cửa miễn phí buổi tối mở rộng đáng kể khả năng tiếp cận văn hóa cho các gia đình lao động.',
        },
        {
          en: 'mainstream',
          ipa: '/ˈmeɪn.striːm/',
          vi: 'dòng chính, thị hiếu đại chúng phổ biến',
          example: 'Crossover hits bring underground genres into the mainstream without always erasing their roots.',
          exampleVi: 'Những bản hit giao thoa đưa thể loại ngầm ra dòng chính mà không nhất thiết xóa bỏ cội nguồn của chúng.',
        },
        {
          en: 'artistic integrity',
          ipa: '/ɑːrˈtɪs.tɪk ɪnˈteɡ.rə.t̬i/',
          vi: 'liêm chính nghệ thuật (giữ vững tầm nhìn và chuẩn mực sáng tạo không thỏa hiệp rẻ tiền)',
          example: 'Fans respected her refusal to dilute experimental tracks just to chase mainstream radio.',
          exampleVi: 'Người hâm mộ trân trọng việc cô từ chối pha loãng các ca khúc thử nghiệm chỉ để chạy theo đài phát thanh đại chúng.',
        },
      ],
      patterns: [
        {
          en: 'Creators can [monetize] their work sustainably and widen [accessibility] without surrendering [artistic integrity] to [mainstream] formulas.',
          vi: 'Người sáng tạo có thể [tạo doanh thu] bền vững và mở rộng [khả năng tiếp cận] mà không đánh đổi [liêm chính nghệ thuật] lấy công thức [đại chúng].',
        },
      ],
      pronunciation: [
        {
          sound: 'monetize /ˈmɑː.nə.taɪz/ · integrity /ɪnˈteɡ.rə.t̬i/',
          ipa: '/ˈmɑː.nə.taɪz · ɪnˈteɡ.rə.t̬i/',
          tip: {
            vi: 'Nhấn âm đầu MON trong "monetize" (MAH-nuh-tyz) và TEG trong "integrity".',
            en: 'Stress MON in "monetize" (MAH-nuh-tyz) and TEG in "integrity".',
          },
          example: 'monetize · accessibility · artistic integrity',
        },
      ],
      audioLines: [
        'Earning a living from art does not automatically betray artistic integrity.',
        'Smart collectives monetize merchandise and live tickets while keeping music accessible.',
        'Entering the mainstream matters most when diverse creators shape the culture rather than mimicking templates.',
        'Keep your 8-second answers balanced: pair economic reality with cultural value.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, kết hợp nhuần nhuyễn từ vựng kinh tế sáng tạo.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each using creative-economy vocabulary naturally.',
        },
      ],
      voicePromptEn: 'Improving cultural accessibility while helping creators monetize fairly protects both livelihoods and artistic integrity.',
      voicePromptVi: 'Mở rộng khả năng tiếp cận văn hóa đồng thời giúp nghệ sĩ tạo thu nhập công bằng giúp bảo vệ cả sinh kế lẫn liêm chính nghệ thuật.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai hội đồng xét duyệt tài trợ dự án nghệ thuật công cộng!',
        en: 'Day 7: Role-play an arts grant panel reviewing a public cultural initiative!',
      },
      speedDrill: [
        {
          id: 'w341-sd1',
          promptEn: 'Someone argues that government grants for experimental art waste money because mainstream hits sell themselves. Counter this.',
          promptVi: 'Có ý kiến cho rằng trợ cấp nhà nước cho nghệ thuật thử nghiệm là lãng phí vì nhạc đại chúng tự bán được. Hãy phản biện.',
          sampleAnswerEn: 'Public patronage nurtures the cultural ecosystem so avant-garde artists can take risks instead of producing purely derivative commercial hits.',
          sampleAnswerVi: 'Bảo trợ công nuôi dưỡng hệ sinh thái văn hóa để nghệ sĩ tiên phong dám thử nghiệm thay vì chỉ sản xuất sản phẩm thương mại ăn theo.',
          targetSeconds: 8,
        },
        {
          id: 'w341-sd2',
          promptEn: 'How can an indie band partner with ethical sponsors without losing authenticity?',
          promptVi: 'Làm thế nào một ban nhạc độc lập hợp tác với nhà tài trợ mà vẫn giữ được tính chân thực?',
          sampleAnswerEn: 'Keep creative control intact—monetize live tours transparently while protecting the raw acoustic authenticity of the recordings.',
          sampleAnswerVi: 'Hãy giữ quyền kiểm soát sáng tạo—tạo doanh thu lưu diễn minh bạch đồng thời bảo vệ tính chân thực mộc mạc của bản thu.',
          targetSeconds: 8,
        },
        {
          id: 'w341-sd3',
          promptEn: 'Why should city museums invest in free community nights even when ticket revenue drops slightly?',
          promptVi: 'Vì sao bảo tàng thành phố nên đầu tư các buổi tối miễn phí cho cộng đồng dù doanh thu bán vé giảm nhẹ?',
          sampleAnswerEn: 'Free nights democratize cultural accessibility and build lifelong audiences who later sustain the cultural ecosystem.',
          sampleAnswerVi: 'Các buổi tối miễn phí giúp phổ cập tiếp cận văn hóa và nuôi dưỡng lớp khán giả gắn bó lâu dài cho hệ sinh thái văn hóa.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week341-arts-grant-panel-roleplay',
      title: {
        vi: 'Nhập vai: Hội đồng xét duyệt tài trợ dự án nghệ thuật công cộng',
        en: 'Role-Play: Public Arts Grant Selection Panel',
      },
      subtitle: {
        vi: 'interdisciplinary, community engagement, sustainable, catalyst',
        en: '6-turn grant review dialogue with Panel Chair Sofia',
      },
      goal: {
        vi: 'Thuyết phục Chủ tịch hội đồng tài trợ ủng hộ một dự án nghệ thuật liên ngành, bền vững và gắn kết cộng đồng bằng tiếng Anh C1.',
        en: 'Pitch and defend a sustainable, interdisciplinary community arts initiative in a 6-turn review with Sofia.',
      },
      intro: {
        vi: 'Chào mừng tới buổi bảo vệ đề án tài trợ nghệ thuật thành phố! Bạn thuyết trình trước Chủ tịch hội đồng Sofia về một không gian giao thoa âm nhạc–mỹ thuật cộng đồng tại nhà máy cũ. Hãy thể hiện trọn vẹn bản lĩnh C1!',
        en: 'Welcome to the city arts grant hearing! Pitch an interdisciplinary sound-and-visual community project in a former warehouse to Panel Chair Sofia.',
      },
      vocab: [
        {
          en: 'interdisciplinary',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/',
          vi: 'liên ngành (kết hợp nhiều lĩnh vực sáng tạo như âm nhạc, mỹ thuật, công nghệ)',
          example: 'The interdisciplinary residency unites acoustic composers, sculptors, and local historians.',
          exampleVi: 'Chương trình lưu trú sáng tác liên ngành quy tụ nhạc sĩ acoustic, nhà điêu khắc và sử gia địa phương.',
        },
        {
          en: 'community engagement',
          ipa: '/kəˈmjuː.nə.t̬i ɪnˈɡeɪdʒ.mənt/',
          vi: 'sự tham gia và gắn kết thực chất của cộng đồng dân cư',
          example: 'Genuine community engagement means inviting residents to co-create rather than passively watch.',
          exampleVi: 'Sự gắn kết cộng đồng thực chất nghĩa là mời cư dân cùng đồng sáng tạo chứ không chỉ đứng xem thụ động.',
        },
        {
          en: 'sustainable',
          ipa: '/səˈsteɪ.nə.bəl/',
          vi: 'bền vững lâu dài về tài chính, vận hành và tác động xã hội',
          example: 'Sliding-scale workshops offer a sustainable revenue model once seed funding ends.',
          exampleVi: 'Các xưởng thực hành thu phí linh hoạt tạo mô hình doanh thu bền vững sau khi nguồn vốn mồi kết thúc.',
        },
        {
          en: 'catalyst',
          ipa: '/ˈkæt̬.əl.ɪst/',
          vi: 'chất xúc tác thúc đẩy đổi mới và kết nối mạnh mẽ',
          example: 'A neighborhood print studio acted as a catalyst for youth mentorship across the district.',
          exampleVi: 'Xưởng in cộng đồng trong khu phố đã trở thành chất xúc tác cho hoạt động hướng dẫn thanh thiếu niên toàn quận.',
        },
      ],
      patterns: [
        {
          en: 'Our [interdisciplinary] hub serves as a [catalyst] for [community engagement] backed by a [sustainable] hybrid funding model.',
          vi: 'Không gian [liên ngành] của chúng tôi đóng vai trò [chất xúc tác] cho [sự gắn kết cộng đồng], được hậu thuẫn bởi mô hình tài chính kết hợp [bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'interdisciplinary /ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/ · catalyst /ˈkæt̬.əl.ɪst/',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i · ˈkæt̬.əl.ɪst/',
          tip: {
            vi: 'Nhấn âm DIS trong "interdisciplinary" và âm đầu KAT trong "catalyst".',
            en: 'Stress DIS in "interdisciplinary" and KAT in "catalyst".',
          },
          example: 'interdisciplinary · sustainable · catalyst',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'Our board loves the warehouse concept, yet budgets are tight. What makes this project stand out?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It is an interdisciplinary space blending minimalist sculpture with live acoustic timbre so neighborhoods connect directly.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'Will local residents actually walk in, or will it attract only avant-garde insiders?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Free weekend workshops prioritize accessibility and true community engagement instead of intimidating jargon.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia',
          text: 'And how will you stay financially sustainable once our one-year grant expires?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Evening ticketed concerts and rehearsal rentals monetize unused hours, turning the venue into a lasting cultural catalyst.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt bảo vệ dự án với Chủ tịch Sofia và ghi âm bài phát biểu 1 phút tổng kết hành trình văn hóa–truyền thông Tuần 337–341.',
          en: 'Complete all 6 hearing turns with Sofia and record a 1-minute capstone reflection across Weeks 337–341.',
        },
      ],
      voicePromptEn: 'An interdisciplinary cultural hub built on community engagement becomes a sustainable catalyst for civic creativity.',
      voicePromptVi: 'Một không gian văn hóa liên ngành xây dựng trên sự gắn kết cộng đồng sẽ trở thành chất xúc tác bền vững cho sáng tạo công dân.',
      nextDayTeaser: {
        vi: 'Tuần 342: Triết học đạo đức hiện đại & Những bài toán lưỡng nan công nghệ!',
        en: 'Week 342: Modern Ethics & Technological Dilemmas!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên điều trần cấp tài trợ nghệ thuật công cộng cùng Chủ tịch hội đồng Sofia cho không gian sáng tạo cộng đồng.',
          en: 'Public arts grant hearing with Panel Chair Sofia pitching an interdisciplinary community cultural hub.',
        },
        partnerName: 'Sofia',
        learnerRole: 'Giám đốc dự án nghệ thuật (Project Director)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for pitching today. With limited civic funds, why should we back an experimental warehouse gallery over traditional venues?',
            vi: 'Cảm ơn bạn đã trình bày. Với ngân sách thành phố hạn hẹp, vì sao chúng tôi nên tài trợ phòng trưng bày thử nghiệm ở nhà kho thay vì các địa điểm truyền thống?',
          },
          {
            speaker: 'learner',
            en: 'Rather than duplicating existing museums, our interdisciplinary space acts as a catalyst uniting immersive visual art, genre-blending music, and public dialogue.',
            vi: 'Thay vì sao chép bảo tàng sẵn có, không gian liên ngành của chúng tôi đóng vai trò chất xúc tác kết nối mỹ thuật đắm chìm, âm nhạc đa thể loại và đối thoại công cộng.',
            hint: {
              vi: 'Dùng "interdisciplinary", "catalyst", "immersive" và "genre-blending".',
              en: 'Use "interdisciplinary", "catalyst", "immersive", and "genre-blending".',
            },
          },
          {
            speaker: 'partner',
            en: 'That sounds ambitious, though some panel members worry avant-garde programming alienates everyday families.',
            vi: 'Nghe rất tham vọng, nhưng vài thành viên hội đồng lo chương trình tiên phong dễ khiến các gia đình bình thường thấy xa lạ.',
          },
          {
            speaker: 'learner',
            en: 'We designed free afternoon curatorial tours and youth sound labs to democratize accessibility and spark genuine community engagement.',
            vi: 'Chúng tôi thiết kế các tour giám tuyển miễn phí buổi chiều và phòng lab âm thanh cho thanh thiếu niên để phổ cập khả năng tiếp cận và khơi dậy gắn kết cộng đồng thực chất.',
            hint: {
              vi: 'Kết hợp "curatorial", "democratize", "accessibility" và "community engagement".',
              en: 'Combine "curatorial", "democratize", "accessibility", and "community engagement".',
            },
          },
          {
            speaker: 'partner',
            en: 'Encouraging! Still, how will you keep operations sustainable without sacrificing artistic integrity to commercialization?',
            vi: 'Đáng khích lệ đấy! Nhưng làm sao duy trì vận hành bền vững mà không đánh đổi liêm chính nghệ thuật cho việc thương mại hóa?',
          },
          {
            speaker: 'learner',
            en: 'By pairing civic patronage with evening acoustic concerts and fair artist royalties, we monetize off-peak hours sustainably while strengthening the local cultural ecosystem.',
            vi: 'Bằng cách kết hợp bảo trợ công với các đêm nhạc mộc buổi tối và tiền bản quyền công bằng cho nghệ sĩ, chúng tôi tạo thu nhập bền vững vào giờ thấp điểm đồng thời củng cố hệ sinh thái văn hóa địa phương.',
            hint: {
              vi: 'Dùng "patronage", "acoustic", "royalties", "monetize", "sustainable" và "cultural ecosystem".',
              en: 'Include "patronage", "acoustic", "royalties", "monetize", "sustainable", and "cultural ecosystem".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_337_TO_341: LessonDay[] = [
  ...WEEK_337,
  ...WEEK_338,
  ...WEEK_339,
  ...WEEK_340,
  ...WEEK_341,
];
