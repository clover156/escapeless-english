import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_262 = buildWeekLessons({
  weekNumber: 262,
  level: 'Level B1→B2',
  weekTitleVi: 'Văn học & Nhân vật đáng nhớ',
  weekTitleEn: 'Literature & Memorable Characters',
  days: [
    {
      dayNumber: 1,
      slug: 'complex-characters-moral-flaws',
      title: { vi: 'Nhân vật đa chiều & Khuyết điểm nội tâm', en: 'Complex Characters & Moral Flaws' },
      subtitle: { vi: 'protagonist, morally gray, flaw, relatable, inner conflict', en: 'Analyze what makes literary characters feel human and memorable' },
      goal: {
        vi: 'Phân tích được chiều sâu tâm lý của nhân vật văn học (nhân vật vùng xám đạo đức, xung đột nội tâm) ở cấp độ B2.',
        en: 'Analyze literary character depth, moral ambiguity, and inner conflict at B2 level.',
      },
      intro: {
        vi: 'Những nhân vật văn học sống mãi trong lòng độc giả hiếm khi hoàn hảo. Tuần 262 giúp bạn phân tích tâm lý nhân vật, giọng kể (narrative voice) và thông điệp văn học bằng tiếng Anh sắc sảo.',
        en: 'Unforgettable literary characters are rarely flawless heroes. Week 262 equips you to discuss character psychology, narrative voice, and thematic depth.',
      },
      vocab: [
        { en: 'protagonist', ipa: '/proʊˈtæɡ.ə.nɪst/', vi: 'nhân vật chính', example: 'The protagonist starts out idealistic before reality tests her beliefs.', exampleVi: 'Nhân vật chính ban đầu rất lý tưởng trước khi thực tế thử thách niềm tin của cô.' },
        { en: 'morally gray', ipa: '/ˈmɔːr.əl.i ɡreɪ/', vi: 'vùng xám đạo đức (không hoàn toàn thiện hay ác)', example: 'Morally gray characters feel far more realistic than pure villains.', exampleVi: 'Những nhân vật vùng xám đạo đức tạo cảm giác chân thực hơn hẳn ác nhân thuần túy.' },
        { en: 'flaw', ipa: '/flɔː/', vi: 'khuyết điểm, điểm yếu tính cách', example: 'His fatal flaw is stubborn pride, which isolates him from allies.', exampleVi: 'Khuyết điểm chí mạng của anh ta là lòng tự ái cố chấp, khiến anh tự cô lập khỏi đồng minh.' },
        { en: 'inner conflict', ipa: '/ˈɪn.ɚ ˈkɑːn.flɪkt/', vi: 'xung đột nội tâm', example: 'The novel’s tension comes from the narrator’s inner conflict between duty and desire.', exampleVi: 'Kịch tính của cuốn tiểu thuyết đến từ xung đột nội tâm của người kể chuyện giữa bổn phận và khát vọng.' },
        { en: 'relatable', ipa: '/rɪˈleɪ.t̬ə.bəl/', vi: 'gần gũi, dễ đồng cảm', example: 'Even in a historical setting, her everyday anxieties feel deeply relatable.', exampleVi: 'Ngay cả trong bối cảnh lịch sử, những lo âu thường nhật của cô ấy vẫn rất dễ đồng cảm.' },
      ],
      patterns: [
        {
          en: 'What makes [the protagonist] so [compelling] is [her inner conflict] rather than [heroic perfection].',
          vi: 'Điều khiến [nhân vật chính] trở nên [cuốn hút] là [xung đột nội tâm] chứ không phải [sự hoàn hảo anh hùng].',
        },
        {
          en: 'Because she is [morally gray], readers [question her choices] yet [still empathize with her].',
          vi: 'Vì cô ấy thuộc [vùng xám đạo đức], độc giả [hoài nghi lựa chọn của cô] nhưng [vẫn đồng cảm được].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist /proʊˈtæɡ.ə.nɪst/',
          ipa: '/proʊˈtæɡ.ə.nɪst/',
          tip: { vi: 'Nhấn âm 2 TAG: prôu-TÁG-ờ-nist.', en: 'Stress TAG: proh-TAG-uh-nist.' },
          example: 'protagonist · morally gray · relatable',
        },
      ],
      audioLines: [
        'When readers talk about a novel years later, they rarely remember every plot detail—they remember the characters.',
        'A truly memorable protagonist is rarely flawless; instead, it is their inner conflict that pulls us into the story.',
        'Morally gray figures force us to ask uncomfortable questions about what we would do in their shoes.',
        'When a character’s flaw feels human and relatable, even quiet domestic chapters become gripping.',
        'That emotional honesty is what separates enduring literature from forgettable page-turners.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý trọng âm từ "protagonist" và "relatable".', en: 'Listen to the 5 lines, noting stress in "protagonist" and "relatable".' },
        { vi: 'Nói 3 câu phân tích một nhân vật sách/truyện bạn nhớ mãi.', en: 'Record 3 sentences analyzing a literary character you still remember.' },
      ],
      voicePromptEn: 'What makes the protagonist unforgettable is her inner conflict and human flaws, which keep her relatable even when she is morally gray.',
      voicePromptVi: 'Điều khiến nhân vật chính khó quên là xung đột nội tâm và khuyết điểm rất con người, giúp cô vẫn dễ đồng cảm dù ở vùng xám đạo đức.',
      nextDayTeaser: { vi: 'Ngày 2: Người kể chuyện không đáng tin & Điểm nhìn văn học!', en: 'Day 2: Unreliable narrators & narrative voice!' },
    },
    {
      dayNumber: 2,
      slug: 'narrative-voice-unreliable-narrator',
      title: { vi: 'Giọng kể & Người kể chuyện không đáng tin', en: 'Narrative Voice & Unreliable Narrators' },
      subtitle: { vi: 'narrative voice, unreliable narrator, perspective, bias, prose', en: 'Discuss how point of view shapes truth in fiction' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi về kỹ thuật "người kể chuyện không đáng tin" (unreliable narrator) và chất văn (prose).',
        en: 'Understand how narrative voice, bias, and unreliable narrators shape a reader’s perception.',
      },
      intro: {
        vi: 'Trong văn học, người kể chuyện ngôi thứ nhất không phải lúc nào cũng nói sự thật trọn vẹn. Hôm nay bạn sẽ nghe hai thành viên câu lạc bộ sách bàn về nghệ thuật dẫn dắt (và đánh lừa) độc giả.',
        en: 'First-person narrators do not always tell the whole truth. Listen to two book club members unpack an unreliable narrator.',
      },
      vocab: [
        { en: 'unreliable narrator', ipa: '/ˌʌn.rɪˈlaɪ.ə.bəl ˈner.eɪ.t̬ɚ/', vi: 'người kể chuyện không đáng tin cậy (có thiên kiến hoặc giấu sự thật)', example: 'Halfway through the chapter, you realize he is an unreliable narrator.', exampleVi: 'Đến giữa chương truyện, bạn nhận ra anh ta là người kể chuyện không đáng tin.' },
        { en: 'prose', ipa: '/proʊz/', vi: 'văn xuôi, chất văn, lối hành văn', example: 'Her spare, poetic prose says a lot in very few words.', exampleVi: 'Lối hành văn cô đọng, giàu chất thơ của bà nói lên rất nhiều điều chỉ qua vài từ.' },
        { en: 'narrative voice', ipa: '/ˈnær.ə.tɪv vɔɪs/', vi: 'giọng kể đặc trưng của tác phẩm', example: 'A witty narrative voice makes even a bleak topic readable.', exampleVi: 'Giọng kể dí dỏm giúp ngay cả một chủ đề u ám cũng dễ đọc hơn.' },
        { en: 'bias', ipa: '/ˈbaɪ.əs/', vi: 'thiên kiến, góc nhìn chủ quan', example: 'Every memory in the diary is colored by the narrator’s personal bias.', exampleVi: 'Mọi ký ức trong nhật ký đều nhuốm màu thiên kiến cá nhân của người kể.' },
      ],
      patterns: [
        {
          en: 'Because the story is told through [an unreliable narrator], readers have to [read between the lines].',
          vi: 'Vì câu chuyện được kể qua [người kể không đáng tin], độc giả phải [đọc hiểu hàm ý ẩn sau câu chữ].',
        },
      ],
      pronunciation: [
        {
          sound: 'prose /proʊz/',
          ipa: '/proʊz/',
          tip: { vi: 'Âm cuối /z/ rung nhẹ (khác với "pros" không rõ).', en: 'Voiced /z/ ending: prohz.' },
          example: 'prose · bias · narrative voice',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you trust the narrator at all in this month’s book club novel?' },
        { speaker: 'B', text: 'Not after chapter three! Once you spot the contradictions, it is obvious she is an unreliable narrator.' },
        { speaker: 'A', text: 'I loved how the author pulled that off. Her prose sounds so polite and calm, which hides her bias at first.' },
        { speaker: 'B', text: 'Exactly! That sharp narrative voice forces you to read between the lines and piece the truth together yourself.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nói 2 câu về lý do bạn thích một giọng kể (narrative voice) cụ thể.', en: 'Say 2 sentences about why a certain narrative voice appeals to you.' },
      ],
      voicePromptEn: 'Because the novel uses an unreliable narrator with polished prose, readers must read between the lines to uncover her bias.',
      voicePromptVi: 'Vì cuốn tiểu thuyết dùng người kể chuyện không đáng tin với lối hành văn trau chuốt, độc giả phải đọc kỹ hàm ý để nhận ra thiên kiến của cô ấy.',
      nextDayTeaser: { vi: 'Ngày 3: Văn học dịch & Giữ trọn sắc thái nguyên tác!', en: 'Day 3: Literary translation & cultural nuance!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w262d2-q1',
            question: { vi: 'Điều gì khiến người B nhận ra nhân vật kể chuyện không đáng tin?', en: 'How did Speaker B recognize the unreliable narrator?' },
            options: ['The book had missing pages', 'Spotting contradictions after chapter three', 'The author wrote it in the title'],
            correctIndex: 1,
            explanation: { vi: 'Nhận ra các chi tiết mâu thuẫn sau chương ba.', en: 'After spotting contradictions past chapter three.' },
          },
          {
            id: 'w262d2-q2',
            question: { vi: 'Chất văn (prose) điềm tĩnh của người kể tạo ra hiệu ứng gì ban đầu?', en: 'What effect does the narrator’s calm prose have at first?' },
            options: ['It hides her personal bias', 'It makes the book boring', 'It spoils the ending'],
            correctIndex: 0,
            explanation: { vi: 'Lối hành văn lịch thiệp, điềm tĩnh giúp che giấu thiên kiến ban đầu.', en: 'Her polite, calm prose hides her bias at first.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'literary-translation-reading-habits',
      title: { vi: 'Văn học dịch & Sắc thái ngôn ngữ', en: 'Literature in Translation & Nuance' },
      subtitle: { vi: 'nuance, lost in translation, tone, idiom, bridge cultures', en: 'Reflect on reading translated fiction across cultures' },
      goal: {
        vi: 'Thảo luận được thách thức của dịch thuật văn học và giá trị của việc đọc tác phẩm từ nhiều nền văn hóa.',
        en: 'Discuss the challenges of literary translation and the value of reading global fiction.',
      },
      intro: {
        vi: 'Đọc văn học dịch giúp ta mở rộng thế giới quan, nhưng làm sao dịch giả giữ được nhịp điệu, thành ngữ và sắc thái (nuance) của nguyên tác?',
        en: 'Translated fiction opens windows into other worlds, yet capturing tone and idiom across languages is a delicate art.',
      },
      vocab: [
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế (về nghĩa hoặc cảm xúc)', example: 'Translating humor requires preserving cultural nuance rather than literal words.', exampleVi: 'Dịch yếu tố hài hước đòi hỏi giữ được sắc thái văn hóa thay vì dịch từng chữ.' },
        { en: 'lost in translation', ipa: '/lɔːst ɪn trænzˈleɪ.ʃən/', vi: 'bị mai một, mất đi ý vị khi chuyển ngữ', example: 'Wordplay is often lost in translation unless the translator gets creative.', exampleVi: 'Lối chơi chữ thường bị mất ý vị khi dịch trừ khi dịch giả thật sự sáng tạo.' },
        { en: 'tone', ipa: '/toʊn/', vi: 'giọng điệu (châm biếm, hoài niệm, trang trọng...)', example: 'A skilled translator captures the author’s wry, ironic tone.', exampleVi: 'Một dịch giả tài năng nắm bắt được giọng điệu châm biếm nhẹ nhàng của tác giả.' },
      ],
      patterns: [
        {
          en: 'Even if some [wordplay is lost in translation], good translated fiction still [bridges cultural divides].',
          vi: 'Dù một số [lối chơi chữ có thể mất đi khi dịch], văn học dịch hay vẫn [bắc nhịp cầu nối các nền văn hóa].',
        },
      ],
      pronunciation: [
        {
          sound: 'nuance /ˈnuː.ɑːns/',
          ipa: '/ˈnuː.ɑːns/',
          tip: { vi: '2 âm tiết rõ ràng: NOO-ans.', en: 'Two clear syllables: NOO-ahns.' },
          example: 'nuance · tone · translation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you ever hesitate to read novels in translation, worrying too much gets lost?' },
        { speaker: 'B', text: 'I used to, though I realized I would miss half the world’s best stories if I waited to learn ten languages!' },
        { speaker: 'A', text: 'Good point. Still, capturing idioms and emotional nuance must be a huge challenge.' },
        { speaker: 'B', text: 'Definitely—great translators recreate the original tone and rhythm so the spirit survives, even when literal phrasing shifts.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một cuốn sách nước ngoài bạn thích đọc bản dịch.', en: 'Say 2 sentences about a translated book you enjoyed.' },
      ],
      voicePromptEn: 'While literal phrasing shifts, a skilled translator preserves the author’s tone and emotional nuance across languages.',
      voicePromptVi: 'Dù cách diễn đạt từng chữ có thể thay đổi, dịch giả giỏi vẫn giữ được giọng điệu và sắc thái cảm xúc của tác giả.',
      nextDayTeaser: { vi: 'Ngày 4: Sách giấy, sách nói & văn hóa đọc thời số!', en: 'Day 4: Print books, audiobooks & modern reading!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w262d3-q1',
            question: { vi: 'Vì sao người B vẫn chọn đọc văn học dịch?', en: 'Why does Speaker B embrace reading literature in translation?' },
            options: ['Otherwise they would miss great stories from other languages', 'Translated books are always shorter', 'Original books have no nuance'],
            correctIndex: 0,
            explanation: { vi: 'Nếu không đọc sách dịch, ta sẽ bỏ lỡ nửa kho tàng văn học thế giới.', en: 'They would miss half the world’s best stories otherwise.' },
          },
          {
            id: 'w262d3-q2',
            question: { vi: 'Theo người B, dịch giả giỏi làm gì để giữ tinh thần nguyên tác?', en: 'What do great translators do to keep the original spirit alive?' },
            options: ['Translate every word literally', 'Recreate the original tone and rhythm', 'Delete all idioms'],
            correctIndex: 1,
            explanation: { vi: 'Tái tạo lại giọng điệu và nhịp điệu của nguyên tác.', en: 'They recreate the original tone and rhythm.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'page-turner-vs-slow-read',
      title: { vi: 'Sách lôi cuốn từng trang & Chiều sâu suy ngẫm', en: 'Page-Turners vs. Reflective Reads' },
      subtitle: { vi: 'page-turner, immersive, empathy, resonate, timeless', en: 'Evaluate different reading experiences and literary impact' },
      goal: {
        vi: 'So sánh được giá trị của sách giải trí cuốn hút (page-turner) và văn học giàu suy ngẫm giúp nuôi dưỡng sự thấu cảm.',
        en: 'Contrast fast-paced page-turners with reflective novels that cultivate empathy.',
      },
      intro: {
        vi: 'Có những cuốn sách khiến bạn thức trắng đêm đọc một mạch (page-turner), lại có những cuốn bắt bạn dừng lại suy ngẫm sau mỗi trang. Cả hai đều có chỗ đứng riêng!',
        en: 'Some books keep you up all night turning pages; others make you pause and reflect after every paragraph. Both have real value.',
      },
      vocab: [
        { en: 'page-turner', ipa: '/ˈpeɪdʒ ˌtɜːr.nɚ/', vi: 'cuốn sách lôi cuốn không đặt xuống được', example: 'Her debut mystery is an absolute page-turner from chapter one.', exampleVi: 'Tiểu thuyết trinh thám đầu tay của cô ấy thực sự cuốn hút từ chương một.' },
        { en: 'empathy', ipa: '/ˈem.pə.θi/', vi: 'sự thấu cảm (đặt mình vào hoàn cảnh người khác)', example: 'Reading fiction builds empathy by letting us inhabit unfamiliar lives.', exampleVi: 'Đọc tiểu thuyết bồi đắp sự thấu cảm khi cho ta bước vào những cuộc đời xa lạ.' },
        { en: 'linger with', ipa: '/ˈlɪŋ.ɡɚ wɪð/', vi: 'đọng lại mãi trong tâm trí', example: 'The quiet final chapter lingered with me for weeks.', exampleVi: 'Chương cuối lặng lẽ đó đọng lại trong tâm trí tôi suốt nhiều tuần.' },
      ],
      patterns: [
        {
          en: 'While a [page-turner] offers [instant escapism], reflective fiction [deepens our empathy] and [lingers with us].',
          vi: 'Trong khi một [cuốn sách lôi cuốn] mang lại [sự giải trí tức thì], văn học suy ngẫm [bồi đắp sự thấu cảm] và [đọng lại rất lâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'empathy /ˈem.pə.θi/',
          ipa: '/ˈem.pə.θi/',
          tip: { vi: 'Nhấn âm đầu EM, âm /θ/ rõ ở cuối: ÉM-pờ-thi.', en: 'Stress EM, clear /θ/: EM-puh-thee.' },
          example: 'empathy · page-turner · linger with',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am torn between starting a gripping detective page-turner or a slower literary novel.' },
        { speaker: 'B', text: 'Why not match it to your mood? A page-turner is great when you want pure momentum, while slower fiction builds empathy and lingers with you longer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một cuốn sách giúp bạn tăng sự thấu cảm.', en: 'Say 2 sentences about a book that deepened your empathy.' },
      ],
      voicePromptEn: 'While a thrilling page-turner gives instant momentum, character-driven literature builds empathy and lingers with me for years.',
      voicePromptVi: 'Trong khi sách trinh thám lôi cuốn mang lại nhịp độ nhanh, văn học sâu sắc bồi đắp sự thấu cảm và đọng lại nhiều năm.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút giới thiệu nhân vật văn học đáng nhớ!', en: 'Day 5: 2-minute talk on an unforgettable literary character!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w262d4-q1',
            question: { vi: 'Người B gợi ý chọn sách theo tiêu chí nào?', en: 'How does Speaker B suggest choosing between the two books?' },
            options: ['Match the book to your mood', 'Always read only detective novels', 'Pick the shortest book'],
            correctIndex: 0,
            explanation: { vi: 'Chọn sách tùy theo tâm trạng: cần nhịp nhanh hay cần chiều sâu đọng lại.', en: 'Match it to your mood—momentum vs. lingering reflection.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week262-literature-monologue',
      title: { vi: 'Tổng hợp: Phân tích một Nhân vật Văn học', en: 'Synthesis: Profiling a Memorable Character' },
      subtitle: { vi: 'Kết hợp khuyết điểm, giọng kể và sức ảnh hưởng lâu dài', en: 'Combine character flaws, narrative voice, and lasting impact' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây phân tích một nhân vật văn học ấn tượng và lý do nhân vật đó thuyết phục người đọc.',
        en: 'Deliver a 90–120 second character profile explaining why a literary figure feels vivid and enduring.',
      },
      intro: {
        vi: 'Hãy ghép toàn bộ từ vựng Tuần 262 thành một bài nói câu lạc bộ sách: giới thiệu nhân vật → khuyết điểm & xung đột nội tâm → giọng kể & bài học thấu cảm.',
        en: 'Combine Week 262 terms into a book-club talk: introduce the protagonist, unpack their inner conflict, and explain why they resonate.',
      },
      vocab: [
        { en: 'character arc', ipa: '/ˈker.ək.tɚ ɑːrk/', vi: 'hành trình chuyển biến tâm lý của nhân vật', example: 'Her quiet character arc from fear to resilience feels completely earned.', exampleVi: 'Hành trình chuyển biến lặng lẽ từ sợ hãi sang kiên cường của cô ấy rất thuyết phục.' },
      ],
      patterns: [
        {
          en: 'By the final page, [the protagonist’s character arc] leaves readers with [a deeper sense of empathy].',
          vi: 'Đến trang cuối cùng, [hành trình tâm lý của nhân vật] để lại cho độc giả [sự thấu cảm sâu sắc hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist · empathy · nuance',
          ipa: '/proʊˈtæɡ.ə.nɪst · ˈem.pə.θi · ˈnuː.ɑːns/',
          tip: { vi: 'Giữ nhịp nói mạch lạc, nhấn vào tính từ đánh giá.', en: 'Keep steady pacing and stress evaluative adjectives.' },
          example: 'protagonist · empathy · nuance',
        },
      ],
      audioLines: [
        'One literary character who has lingered with me for years is the protagonist of a translated family novel I read in college.',
        'At first glance, she seems stubborn and even a little morally gray, making choices that frustrate the people around her.',
        'Yet because the author uses an intimate first-person narrative voice, we gradually understand her inner conflict.',
        'Her biggest flaw—pride—comes from trying to protect her family’s dignity during hard times.',
        'Through spare, poetic prose, the novel builds genuine empathy and turns a flawed figure into someone deeply relatable.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và chú ý mạch lập luận.', en: 'Listen twice and note the logical flow.' },
        { vi: 'Thu âm bài nói 90 giây về một nhân vật văn học bạn ấn tượng.', en: 'Record a 90-second talk profiling a memorable character.' },
      ],
      voicePromptEn: 'Even though the protagonist is morally gray, her inner conflict and honest narrative voice build genuine empathy.',
      voicePromptVi: 'Dù nhân vật chính thuộc vùng xám đạo đức, xung đột nội tâm và giọng kể chân thật vẫn tạo ra sự thấu cảm sâu sắc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về văn học & nhân vật!', en: 'Day 6: Speed Drill on literature & characters!' },
    },
    {
      dayNumber: 6,
      slug: 'week262-speed-drill',
      title: { vi: 'Phản xạ nhanh: Văn học & Nhân vật', en: 'Speed Drill: Literature' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây', en: 'Articulate B2 replies in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh các câu hỏi về nhân vật vùng xám, người kể chuyện, văn học dịch và thói quen đọc.',
        en: 'Respond swiftly on morally gray characters, unreliable narrators, translation, and empathy.',
      },
      intro: {
        vi: 'Dùng ngay các cụm từ B2 vừa học: "morally gray", "unreliable narrator", "lost in translation", "empathy".',
        en: 'Put "morally gray", "unreliable narrator", "lost in translation", and "empathy" to work.',
      },
      vocab: [
        { en: 'read between the lines', ipa: '/riːd bɪˈtwiːn ðə laɪnz/', vi: 'đọc hiểu hàm ý ẩn sau câu chữ', example: 'Good fiction invites readers to read between the lines.', exampleVi: 'Văn học hay mời gọi độc giả đọc hiểu những hàm ý giữa các dòng chữ.' },
      ],
      patterns: [
        {
          en: 'I am drawn to [morally gray characters] because [they mirror real human complexity].',
          vi: 'Tôi bị thu hút bởi [nhân vật vùng xám] vì [họ phản ánh sự phức tạp có thật của con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist · prose · nuance',
          ipa: '/proʊˈtæɡ.ə.nɪst · proʊz · ˈnuː.ɑːns/',
          tip: { vi: 'Phát âm rõ /z/ ở cuối "prose".', en: 'Keep /z/ clear at the end of "prose".' },
          example: 'protagonist · prose · nuance',
        },
      ],
      audioLines: [
        'Why read fiction? Because stepping into a flawed protagonist’s shoes deepens empathy!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Reading translated fiction lets me step into unfamiliar lives and build empathy despite occasional nuances lost in translation.',
      voicePromptVi: 'Đọc văn học dịch giúp tôi bước vào những cuộc đời xa lạ và bồi đắp sự thấu cảm dù đôi khi có vài sắc thái bị rơi rụng khi chuyển ngữ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thảo luận trong câu lạc bộ sách!', en: 'Day 7: Book club discussion role-play!' },
      speedDrill: [
        {
          id: 'w262-sd1',
          questionEn: 'Why are morally gray characters often more interesting than perfect heroes?',
          questionVi: 'Vì sao nhân vật vùng xám đạo đức thường thú vị hơn anh hùng hoàn hảo?',
          responseSeconds: 6,
          modelAnswerEn: 'Because their flaws and inner conflict feel relatable and mirror real human choices.',
          hintVi: 'Dùng "flaws", "inner conflict", "relatable".',
        },
        {
          id: 'w262-sd2',
          questionEn: 'What makes an unreliable narrator fun to read?',
          questionVi: 'Điều gì khiến người kể chuyện không đáng tin trở nên thú vị khi đọc?',
          responseSeconds: 6,
          modelAnswerEn: 'Spotting their bias forces you to read between the lines and question the truth.',
          hintVi: 'Dùng "bias" và "read between the lines".',
        },
        {
          id: 'w262-sd3',
          questionEn: 'What is the hardest part of reading literature in translation?',
          questionVi: 'Phần khó nhất khi đọc văn học dịch là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Cultural idioms and subtle humor can get lost in translation, though good prose preserves the tone.',
          hintVi: 'Dùng "lost in translation" và "tone".',
        },
        {
          id: 'w262-sd4',
          questionEn: 'Do you prefer fast page-turners or slower literary novels?',
          questionVi: 'Bạn thích sách lôi cuốn đọc một mạch hay tiểu thuyết chậm rãi giàu suy ngẫm?',
          responseSeconds: 6,
          modelAnswerEn: 'Page-turners are great for flights, yet reflective novels linger with me much longer.',
          hintVi: 'Dùng "page-turner" và "linger with".',
        },
        {
          id: 'w262-sd5',
          questionEn: 'How does reading fiction benefit us in real life?',
          questionVi: 'Đọc tiểu thuyết mang lại lợi ích gì trong đời thực?',
          responseSeconds: 5,
          modelAnswerEn: 'It cultivates empathy by letting us see the world through another protagonist’s eyes.',
          hintVi: 'Dùng "empathy" và "protagonist".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week262-roleplay',
      title: { vi: 'Nhập vai: Thảo luận tại Câu lạc bộ Sách', en: 'Role-Play: Monthly Book Club Meeting' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng trưởng nhóm câu lạc bộ sách Nadia', en: '8-turn book club discussion with host Nadia' },
      goal: {
        vi: 'Tranh luận văn minh về động cơ nhân vật, độ tin cậy của người kể và chất lượng bản dịch/hành văn.',
        en: 'Debate character motives, narrator reliability, and prose quality naturally.',
      },
      intro: {
        vi: 'Hôm nay câu lạc bộ sách họp bàn về một cuốn tiểu thuyết dịch vừa đọc xong. Nadia rất tò mò muốn nghe nhận xét của bạn về nhân vật chính!',
        en: 'Your book club is meeting to discuss a translated novel. Host Nadia wants your take on the protagonist and narrative voice.',
      },
      vocab: [
        { en: 'interpret', ipa: '/ɪnˈtɜːr.prɪt/', vi: 'diễn giải, hiểu theo góc độ', example: 'Two readers can interpret the same final chapter very differently.', exampleVi: 'Hai độc giả có thể diễn giải cùng một chương cuối theo hai cách rất khác nhau.' },
      ],
      patterns: [
        {
          en: 'At first I judged [the protagonist], yet once you notice [her inner conflict], [her flaw makes sense].',
          vi: 'Ban đầu mình khá khắt khe với [nhân vật chính], nhưng khi nhận ra [xung đột nội tâm], [khuyết điểm của cô ấy lại dễ hiểu].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist · unreliable · empathy',
          ipa: '/proʊˈtæɡ.ə.nɪst · ˌʌn.rɪˈlaɪ.ə.bəl · ˈem.pə.θi/',
          tip: { vi: 'Giữ giọng trao đổi cởi mở, tôn trọng các góc nhìn khác nhau.', en: 'Keep an open, thoughtful book-club tone.' },
          example: 'protagonist · unreliable · empathy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome everyone! Let us jump right in—did you actually like our protagonist this month?' },
        { speaker: 'B', text: 'Honestly, I found her morally gray at first, yet her inner conflict made her deeply relatable by the end.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Nadia và tự chấm điểm.', en: 'Complete the 8-turn role-play with Nadia and self-rate.' },
      ],
      voicePromptEn: 'Despite being an unreliable narrator, her flawed character arc and sharp prose built genuine empathy by the final chapter.',
      voicePromptVi: 'Dù là người kể chuyện không đáng tin, hành trình nhân vật nhiều khuyết điểm và lối hành văn sắc nét vẫn tạo sự thấu cảm ở chương cuối.',
      nextDayTeaser: { vi: 'Tuần 263: Bảo tàng, Giám tuyển & Lịch sử cộng đồng!', en: 'Week 263: Museums, Curation & Public History!' },
      rolePlay: {
        scenario: { vi: 'Thảo luận cuốn tiểu thuyết vừa đọc trong buổi họp câu lạc bộ sách cùng Nadia.', en: 'Monthly book club discussion of a translated novel with host Nadia.' },
        partnerName: 'Nadia',
        learnerRole: 'Thành viên câu lạc bộ sách (Book club member)',
        lines: [
          { speaker: 'partner', en: 'Welcome to book club! Let us start with the big question: did you find the protagonist sympathetic or frustrating?', vi: 'Chào mừng bạn đến câu lạc bộ sách! Bắt đầu với câu hỏi lớn nhé: bạn thấy nhân vật chính đáng thương hay đáng giận?' },
          { speaker: 'learner', en: 'Both, honestly! She is definitely morally gray, yet her inner conflict between family duty and independence felt very relatable.', vi: 'Thật lòng là cả hai! Cô ấy chắc chắn thuộc vùng xám đạo đức, nhưng xung đột nội tâm giữa bổn phận gia đình và sự độc lập lại rất dễ đồng cảm.', hint: { vi: 'Dùng "morally gray", "inner conflict", "relatable".', en: 'Balance both sides with "morally gray" and "inner conflict".' } },
          { speaker: 'partner', en: 'True—though halfway through, I realized we could not trust everything she told us!', vi: 'Đúng thế—dù đến giữa truyện mình nhận ra không thể tin hết mọi điều cô ấy kể!' },
          { speaker: 'learner', en: 'Yes! Once I spotted she was an unreliable narrator, I had to read between the lines to see how her bias shaped each memory.', vi: 'Chuẩn luôn! Khi nhận ra cô ấy là người kể chuyện không đáng tin, mình phải đọc kỹ hàm ý để thấy thiên kiến của cô ấy chi phối ký ức thế nào.', hint: { vi: 'Dùng "unreliable narrator", "read between the lines", "bias".', en: 'Use "unreliable narrator" and "bias".' } },
          { speaker: 'partner', en: 'What did you think of the English translation? Did the writing still feel natural?', vi: 'Bạn nghĩ sao về bản dịch tiếng Anh? Văn phong có còn tự nhiên không?' },
          { speaker: 'learner', en: 'I loved the prose. Even if a few local idioms were lost in translation, the translator preserved the author’s bittersweet tone and nuance.', vi: 'Mình rất thích chất văn. Dù vài thành ngữ địa phương có thể mất đi khi dịch, dịch giả vẫn giữ được giọng điệu bâng khuâng và sắc thái tinh tế.', hint: { vi: 'Dùng "prose", "lost in translation", "tone", "nuance".', en: 'Comment on "prose", "lost in translation", and "nuance".' } },
          { speaker: 'partner', en: 'Totally agree. Would you say it was a fast page-turner, or more of a slow read?', vi: 'Hoàn toàn đồng ý. Bạn thấy cuốn này thuộc kiểu lôi cuốn đọc một mạch hay đọc chậm suy ngẫm?' },
          { speaker: 'learner', en: 'Definitely a reflective read rather than a thriller—her quiet character arc really builds empathy and lingers with you afterward.', vi: 'Chắc chắn là sách đọc chậm suy ngẫm hơn là trinh thám—hành trình chuyển biến lặng lẽ của cô ấy thực sự bồi đắp sự thấu cảm và đọng lại rất lâu.', hint: { vi: 'So sánh với "page-turner" và kết bằng "empathy", "linger with".', en: 'Contrast with "page-turner" and end with "empathy".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w262-c1', label: { vi: 'Dùng chuẩn thuật ngữ phê bình văn học B2', en: 'B2 literary analysis vocabulary' }, description: { vi: 'Vận dụng tự nhiên "protagonist", "morally gray", "unreliable narrator", "prose", "nuance".', en: 'Used target literary terms accurately.' }, maxPoints: 5 },
        { id: 'w262-c2', label: { vi: 'Phân tích đa chiều tâm lý nhân vật & bản dịch', en: 'Nuanced character & translation critique' }, description: { vi: 'Kết nối được xung đột nội tâm với sự thấu cảm của người đọc.', en: 'Connected character flaws and narrative bias to reader empathy.' }, maxPoints: 5 },
        { id: 'w262-c3', label: { vi: 'Phát âm rõ & ngữ điệu thảo luận tự nhiên', en: 'Clear stress & engaging tone' }, description: { vi: 'Nhấn đúng "protagonist", "relatable", "empathy".', en: 'Accurate word stress and thoughtful delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_263 = buildWeekLessons({
  weekNumber: 263,
  level: 'Level B1→B2',
  weekTitleVi: 'Bảo tàng, Giám tuyển & Lịch sử cộng đồng',
  weekTitleEn: 'Museums, Curation & Public History',
  days: [
    {
      dayNumber: 1,
      slug: 'curation-context-telling-history',
      title: { vi: 'Nghệ thuật Giám tuyển & Kể chuyện Lịch sử', en: 'Curation & Contextualizing History' },
      subtitle: { vi: 'curate, artifact, context, exhibit, narrative', en: 'Understand how museums shape the stories we remember' },
      goal: {
        vi: 'Giải thích được vai trò của giám tuyển (curation) và bối cảnh lịch sử trong việc biến hiện vật thành câu chuyện sống động.',
        en: 'Explain how curation and historical context turn isolated artifacts into compelling public narratives.',
      },
      intro: {
        vi: 'Một chiếc bình gốm hay bức thư cũ nằm trong tủ kính sẽ trở nên vô hồn nếu thiếu bối cảnh (context). Tuần 263 đưa bạn vào hậu trường bảo tàng: cách giám tuyển chọn lọc, sắp đặt và kể lịch sử cho công chúng.',
        en: 'An artifact in a glass case means little without context. Week 263 explores how curators select, frame, and tell public history.',
      },
      vocab: [
        { en: 'curate', ipa: '/kjʊˈreɪt/', vi: 'giám tuyển, chọn lọc và sắp đặt triển lãm', example: 'The museum curated a moving collection of letters from ordinary citizens.', exampleVi: 'Bảo tàng đã giám tuyển một bộ sưu tập thư từ xúc động của những người dân bình thường.' },
        { en: 'artifact', ipa: '/ˈɑːr.t̬ə.fækt/', vi: 'hiện vật lịch sử, khảo cổ', example: 'Each fragile artifact is displayed under soft lighting to prevent fading.', exampleVi: 'Mỗi hiện vật mong manh được trưng bày dưới ánh sáng dịu để tránh phai màu.' },
        { en: 'context', ipa: '/ˈkɑːn.tekst/', vi: 'bối cảnh lịch sử, văn hóa', example: 'Without historical context, visitors might misunderstand why the object mattered.', exampleVi: 'Nếu thiếu bối cảnh lịch sử, khách tham quan dễ hiểu nhầm vì sao món đồ đó lại quan trọng.' },
        { en: 'exhibit', ipa: '/ɪɡˈzɪb.ɪt/', vi: 'vật trưng bày / triển lãm chuyên đề', example: 'The interactive exhibit lets guests hear recordings of 1950s street vendors.', exampleVi: 'Khu trưng bày tương tác cho phép khách nghe bản thu âm tiếng rao thập niên 1950.' },
        { en: 'public history', ipa: '/ˈpʌb.lɪk ˈhɪs.tɚ.i/', vi: 'lịch sử cộng đồng (kể lịch sử cho đại chúng ngoài giảng đường)', example: 'Oral interviews are a cornerstone of modern public history.', exampleVi: 'Phỏng vấn truyền miệng là nền tảng của lịch sử cộng đồng hiện đại.' },
      ],
      patterns: [
        {
          en: 'Rather than merely [displaying old objects], good curation [places each artifact in its social context].',
          vi: 'Thay vì chỉ [trưng bày đồ cũ], giám tuyển giỏi [đặt từng hiện vật vào đúng bối cảnh xã hội của nó].',
        },
      ],
      pronunciation: [
        {
          sound: 'curate /kjʊˈreɪt/',
          ipa: '/kjʊˈreɪt/',
          tip: { vi: 'Nhấn âm 2 RATE: kiu-RÁT.', en: 'Stress RATE: kyoo-RAYT.' },
          example: 'curate · artifact · exhibit',
        },
      ],
      audioLines: [
        'A museum is never a neutral warehouse of old things; every room reflects deliberate choices about what to curate and highlight.',
        'An everyday artifact—like a rusted bicycle or a ration card—can carry enormous emotional weight when given the right context.',
        'Modern public history aims to include voices of ordinary workers, women, and minorities, not just kings and generals.',
        'When an exhibit pairs personal stories with clear timelines, history stops feeling distant and comes alive.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý trọng âm "curate" và "exhibit".', en: 'Listen to the 4 lines, noting stress in "curate" and "exhibit".' },
        { vi: 'Nói 3 câu về một bảo tàng hoặc triển lãm bạn thấy được sắp đặt thông minh.', en: 'Speak 3 sentences about a well-curated museum or exhibition you visited.' },
      ],
      voicePromptEn: 'Good curation places each everyday artifact in its social context so public history feels personal and alive.',
      voicePromptVi: 'Giám tuyển giỏi đặt từng hiện vật đời thường vào bối cảnh xã hội để lịch sử cộng đồng trở nên gần gũi và sống động.',
      nextDayTeaser: { vi: 'Ngày 2: Tranh luận về tương tác số trong bảo tàng & hồi hương cổ vật!', en: 'Day 2: Interactive tech in museums & artifact repatriation!' },
    },
    {
      dayNumber: 2,
      slug: 'interactive-museums-repatriation-ethics',
      title: { vi: 'Bảo tàng tương tác & Đạo đức di sản', en: 'Interactive Exhibits & Heritage Ethics' },
      subtitle: { vi: 'hands-on, accessible, repatriation, provenance, respectful', en: 'Debate modern museum technology and artifact ownership' },
      goal: {
        vi: 'Nghe hiểu cuộc thảo luận về công nghệ tương tác trong bảo tàng và vấn đề nguồn gốc, hồi hương cổ vật.',
        en: 'Follow discussions on making museums accessible with tech and ethical questions around provenance.',
      },
      intro: {
        vi: 'Bảo tàng ngày nay đang chuyển mình: từ biển cấm "Không chạm vào hiện vật" sang màn hình tương tác, đồng thời đối mặt với câu hỏi đạo đức về nguồn gốc cổ vật (provenance).',
        en: 'Modern museums are balancing hands-on digital exhibits with serious ethical questions about provenance and repatriation.',
      },
      vocab: [
        { en: 'accessible', ipa: '/əkˈses.ə.bəl/', vi: 'dễ tiếp cận (với nhiều đối tượng khán giả)', example: 'Bilingual audio guides make exhibitions far more accessible to international visitors.', exampleVi: 'Hướng dẫn âm thanh song ngữ giúp triển lãm dễ tiếp cận hơn nhiều với khách quốc tế.' },
        { en: 'provenance', ipa: '/ˈprɑː.və.nəns/', vi: 'nguồn gốc xuất xứ (của tác phẩm nghệ thuật/cổ vật)', example: 'Museums now publish clear provenance records showing how artifacts were acquired.', exampleVi: 'Các bảo tàng hiện công bố hồ sơ xuất xứ rõ ràng về cách tiếp nhận hiện vật.' },
        { en: 'repatriation', ipa: '/ˌriː.pæ.triˈeɪ.ʃən/', vi: 'sự hồi hương (trả cổ vật về nước xuất xứ)', example: 'Debates over the repatriation of looted sculptures are growing worldwide.', exampleVi: 'Các cuộc tranh luận về việc hồi hương tượng cổ bị cướp bóc ngày càng lan rộng toàn cầu.' },
        { en: 'hands-on', ipa: '/ˌhændzˈɑːn/', vi: 'trực quan, cho phép chạm/tương tác trực tiếp', example: 'Hands-on science displays keep younger visitors engaged for hours.', exampleVi: 'Các khu trưng bày khoa học tương tác giữ chân khách nhỏ tuổi hàng giờ liền.' },
      ],
      patterns: [
        {
          en: 'While [digital projections] make history [more accessible], they shouldn’t [overshadow the real artifacts].',
          vi: 'Dù [công nghệ trình chiếu số] giúp lịch sử [dễ tiếp cận hơn], nó không nên [lấn át các hiện vật thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'provenance /ˈprɑː.və.nəns/',
          ipa: '/ˈprɑː.və.nəns/',
          tip: { vi: 'Nhấn âm đầu PROV: PRÓ-vờ-nờns.', en: 'Stress PROV: PROV-uh-nuhns.' },
          example: 'provenance · repatriation · accessible',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you been to the renovated history museum yet? Half the rooms now have VR headsets and hands-on screens.' },
        { speaker: 'B', text: 'I went last weekend! Honestly, making exhibitions more accessible for kids is fantastic, as long as tech doesn’t overshadow the real artifacts.' },
        { speaker: 'A', text: 'I also noticed they added small plaques explaining the provenance of older pieces.' },
        { speaker: 'B', text: 'Good! Transparency about provenance—and honest conversations about repatriation—are overdue.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nêu quan điểm về việc dùng công nghệ VR/AR trong bảo tàng.', en: 'State your view on using VR/AR in museums.' },
      ],
      voicePromptEn: 'While hands-on technology makes exhibits accessible, transparency about artifact provenance is equally essential.',
      voicePromptVi: 'Dù công nghệ tương tác giúp triển lãm dễ tiếp cận, sự minh bạch về nguồn gốc hiện vật cũng thiết yếu không kém.',
      nextDayTeaser: { vi: 'Ngày 3: Lịch sử truyền miệng & Ký ức cộng đồng!', en: 'Day 3: Oral history & community memory!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w263d2-q1',
            question: { vi: 'Người B đặt điều kiện gì khi dùng công nghệ tương tác trong bảo tàng?', en: 'What caveat does Speaker B mention about museum tech?' },
            options: ['It should be banned completely', 'It should not overshadow the real artifacts', 'Only adults should use VR'],
            correctIndex: 1,
            explanation: { vi: 'Công nghệ không nên lấn át các hiện vật thật.', en: 'Tech should not overshadow the real artifacts.' },
          },
          {
            id: 'w263d2-q2',
            question: { vi: 'Các tấm bảng mới trong bảo tàng giải thích điều gì?', en: 'What do the new plaques explain?' },
            options: ['Ticket discounts', 'The provenance of older pieces', 'Cafe opening hours'],
            correctIndex: 1,
            explanation: { vi: 'Giải thích nguồn gốc xuất xứ (provenance) của các hiện vật cũ.', en: 'They explain the provenance of older pieces.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'oral-history-ordinary-voices',
      title: { vi: 'Lịch sử Truyền miệng & Tiếng nói Cộng đồng', en: 'Oral History & Everyday Voices' },
      subtitle: { vi: 'oral history, eyewitness, preserve, overlooked, perspective', en: 'Appreciate how personal memories enrich official history' },
      goal: {
        vi: 'Trình bày được tầm quan trọng của lịch sử truyền miệng trong việc lưu giữ góc nhìn của những người bình thường.',
        en: 'Explain how oral history preserves overlooked perspectives from everyday people.',
      },
      intro: {
        vi: 'Sách giáo khoa thường chỉ ghi lại các mốc sự kiện lớn, còn bảo tàng cộng đồng lại lưu giữ giọng nói của bà bán hàng, người thợ thủ công hay nhân chứng sống (eyewitness).',
        en: 'Textbooks focus on grand timelines, whereas community museums preserve the voices of everyday eyewitnesses.',
      },
      vocab: [
        { en: 'oral history', ipa: '/ˈɔːr.əl ˈhɪs.tɚ.i/', vi: 'lịch sử truyền miệng (ghi âm lời kể nhân chứng)', example: 'Recording grandparents’ stories is a meaningful form of oral history.', exampleVi: 'Ghi âm lại câu chuyện của ông bà là một hình thức lịch sử truyền miệng rất ý nghĩa.' },
        { en: 'eyewitness', ipa: '/ˈaɪˌwɪt.nəs/', vi: 'nhân chứng trực tiếp', example: 'Eyewitness accounts reveal details that official reports often leave out.', exampleVi: 'Lời kể của nhân chứng trực tiếp hé lộ những chi tiết mà báo cáo chính thức thường bỏ qua.' },
        { en: 'overlooked', ipa: '/ˌoʊ.vɚˈlʊkt/', vi: 'bị bỏ sót, ít được chú ý tới', example: 'The exhibition highlights overlooked contributions by local textile workers.', exampleVi: 'Triển lãm tôn vinh những đóng góp ít được nhắc tới của công nhân dệt địa phương.' },
      ],
      patterns: [
        {
          en: 'By collecting [oral histories], community museums rescue [overlooked stories] from being forgotten.',
          vi: 'Bằng cách thu thập [lịch sử truyền miệng], bảo tàng cộng đồng cứu [những câu chuyện bị bỏ quên] khỏi sự lãng quên.',
        },
      ],
      pronunciation: [
        {
          sound: 'eyewitness /ˈaɪˌwɪt.nəs/',
          ipa: '/ˈaɪˌwɪt.nəs/',
          tip: { vi: 'Nhấn âm đầu EYE: AI-wít-nờs.', en: 'Stress EYE: EYE-wit-nuhs.' },
          example: 'eyewitness · oral history · overlooked',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'My favorite part of the neighborhood museum was the listening booth with interviews from retired dockworkers.' },
        { speaker: 'B', text: 'Mine too! Oral history adds warmth that plaques alone never capture.' },
        { speaker: 'A', text: 'Hearing eyewitness memories makes you realize how many ordinary perspectives get overlooked in big textbooks.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một câu chuyện gia đình/cộng đồng đáng được ghi âm lưu giữ.', en: 'Say 2 sentences about a family or community story worth preserving.' },
      ],
      voicePromptEn: 'Oral history and eyewitness accounts bring overlooked everyday perspectives into public memory.',
      voicePromptVi: 'Lịch sử truyền miệng và lời kể nhân chứng đưa những góc nhìn đời thường từng bị bỏ sót vào ký ức cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết kế không gian triển lãm & Trải nghiệm khách tham quan!', en: 'Day 4: Exhibition flow & visitor engagement!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w263d3-q1',
            question: { vi: 'Lịch sử truyền miệng bổ sung điều gì cho sách giáo khoa?', en: 'What does oral history add beyond textbooks?' },
            options: ['Warmth and overlooked eyewitness perspectives', 'Higher ticket prices', 'Longer reading lists'],
            correctIndex: 0,
            explanation: { vi: 'Mang lại sự ấm áp và những góc nhìn nhân chứng thường bị bỏ qua.', en: 'It adds warmth and overlooked eyewitness perspectives.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'exhibition-flow-curatorial-choices',
      title: { vi: 'Dòng chảy Triển lãm & Thông điệp Không gian', en: 'Exhibition Flow & Curatorial Framing' },
      subtitle: { vi: 'pacing, centerpiece, caption, thought-provoking, resonate', en: 'Evaluate how layout and captions guide museum visitors' },
      goal: {
        vi: 'Nhận xét được bố cục phòng trưng bày, hiện vật tâm điểm (centerpiece) và cách viết chú thích (caption) gợi mở.',
        en: 'Critique gallery layout, centerpiece selection, and thought-provoking captions.',
      },
      intro: {
        vi: 'Giống như một bộ phim có nhịp dựng, một triển lãm hay cũng cần dòng chảy không gian hợp lý để khách tham quan không bị "ngộp thông tin" (museum fatigue).',
        en: 'Just like a film needs pacing, an exhibition needs smart spatial flow so visitors avoid museum fatigue.',
      },
      vocab: [
        { en: 'centerpiece', ipa: '/ˈsen.tɚ.piːs/', vi: 'tác phẩm/hiện vật trung tâm nổi bật nhất', example: 'A massive hand-woven tapestry served as the gallery’s centerpiece.', exampleVi: 'Một tấm thảm dệt tay khổng lồ đóng vai trò tâm điểm của phòng trưng bày.' },
        { en: 'caption', ipa: '/ˈkæp.ʃən/', vi: 'chú thích ngắn bên cạnh hiện vật/bức ảnh', example: 'Keep wall captions concise so visitors aren’t overwhelmed by tiny text.', exampleVi: 'Hãy viết chú thích trên tường súc tích để khách không bị ngợp chữ.' },
        { en: 'museum fatigue', ipa: '/mjuːˈziː.əm fəˈtiːɡ/', vi: 'cảm giác mệt mỏi vì xem quá nhiều thông tin trong bảo tàng', example: 'Benches and quiet rooms help prevent museum fatigue.', exampleVi: 'Ghế nghỉ và các phòng tĩnh lặng giúp giảm cảm giác mệt mỏi khi đi bảo tàng.' },
      ],
      patterns: [
        {
          en: 'Instead of crowding the walls with [dense captions], the curator anchored each room around [one striking centerpiece].',
          vi: 'Thay vì nhồi nhét [chú thích dày đặc] lên tường, giám tuyển lấy [một hiện vật tâm điểm ấn tượng] làm neo cho mỗi phòng.',
        },
      ],
      pronunciation: [
        {
          sound: 'centerpiece /ˈsen.tɚ.piːs/',
          ipa: '/ˈsen.tɚ.piːs/',
          tip: { vi: 'Nhấn âm đầu SEN: SÉN-tờr-pees.', en: 'Stress SEN: SEN-tur-pees.' },
          example: 'centerpiece · caption · fatigue',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I usually get museum fatigue after an hour, yet this exhibition felt effortless.' },
        { speaker: 'B', text: 'Same here! Each room had one clear centerpiece, short captions, and space to breathe.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về cách giúp một triển lãm bớt gây mệt mỏi cho người xem.', en: 'Say 2 sentences on how to prevent museum fatigue.' },
      ],
      voicePromptEn: 'Short wall captions and a single striking centerpiece in each room help prevent museum fatigue.',
      voicePromptVi: 'Chú thích ngắn gọn và một hiện vật tâm điểm nổi bật ở mỗi phòng giúp tránh cảm giác mệt mỏi khi tham quan.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút đề xuất một triển lãm lịch sử cộng đồng!', en: 'Day 5: 2-minute pitch for a community history exhibit!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w263d4-q1',
            question: { vi: 'Điều gì giúp cả hai người không bị mệt mỏi khi xem triển lãm?', en: 'What prevented museum fatigue for both speakers?' },
            options: ['One centerpiece per room, short captions, and breathing space', 'Loud background music', 'Mandatory two-hour lectures'],
            correctIndex: 0,
            explanation: { vi: 'Mỗi phòng có một tâm điểm rõ ràng, chú thích ngắn và không gian thoáng.', en: 'Each room had a clear centerpiece, short captions, and space to breathe.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week263-curation-talk',
      title: { vi: 'Tổng hợp: Đề xuất một Triển lãm Cộng đồng', en: 'Synthesis: Pitching a Public History Exhibit' },
      subtitle: { vi: 'Kết hợp hiện vật, lịch sử truyền miệng và không gian dễ tiếp cận', en: 'Combine artifacts, oral history, and accessible design' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây đề xuất ý tưởng một triển lãm lịch sử cộng đồng hấp dẫn.',
        en: 'Deliver a 90–120 second pitch for a community-centered public history exhibition.',
      },
      intro: {
        vi: 'Hãy đóng vai giám tuyển trẻ trình bày ý tưởng triển lãm: chủ đề bị bỏ sót → hiện vật tâm điểm & bối cảnh → cách làm cho triển lãm dễ tiếp cận (accessible).',
        en: 'Step into a curator’s shoes: present an overlooked theme, a centerpiece artifact, and how you will make it accessible.',
      },
      vocab: [
        { en: 'bridge generations', ipa: '/brɪdʒ ˌdʒen.əˈreɪ.ʃənz/', vi: 'kết nối các thế hệ', example: 'Community exhibitions bridge generations through shared memories.', exampleVi: 'Triển lãm cộng đồng kết nối các thế hệ qua những ký ức chung.' },
      ],
      patterns: [
        {
          en: 'Our goal is to [curate an accessible exhibit] that [bridges generations] through [everyday artifacts and oral history].',
          vi: 'Mục tiêu của chúng tôi là [giám tuyển một triển lãm dễ tiếp cận] nhằm [kết nối các thế hệ] qua [hiện vật đời thường và lịch sử truyền miệng].',
        },
      ],
      pronunciation: [
        {
          sound: 'curate · provenance · accessible',
          ipa: '/kjʊˈreɪt · ˈprɑː.və.nəns · əkˈses.ə.bəl/',
          tip: { vi: 'Nhấn âm 2 SES trong "accessible".', en: 'Stress SES in "accessible".' },
          example: 'curate · provenance · accessible',
        },
      ],
      audioLines: [
        'If I could curate a public history exhibition for my city, I would focus on the overlooked story of neighborhood street markets over the past fifty years.',
        'Rather than filling glass cases with dense text, the centerpiece would be a recreated wooden stall surrounded by everyday artifacts—vintage scales, hand-painted signs, and recipe notebooks.',
        'To provide rich context, short bilingual captions would pair with an oral history listening corner featuring voices of longtime vendors.',
        'By keeping the layout hands-on and accessible, the exhibit could bridge generations and remind young visitors that ordinary people shape history too.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú cấu trúc thuyết trình.', en: 'Listen twice and note the pitch structure.' },
        { vi: 'Thu âm bài đề xuất 90 giây cho một triển lãm bạn muốn thực hiện.', en: 'Record a 90-second pitch for an exhibition you would curate.' },
      ],
      voicePromptEn: 'By pairing everyday artifacts with oral history, this accessible exhibit would bridge generations and honor overlooked voices.',
      voicePromptVi: 'Bằng cách kết hợp hiện vật đời thường với lịch sử truyền miệng, triển lãm dễ tiếp cận này sẽ kết nối các thế hệ và tôn vinh những tiếng nói từng bị bỏ quên.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về bảo tàng & giám tuyển!', en: 'Day 6: Speed Drill on museums & curation!' },
    },
    {
      dayNumber: 6,
      slug: 'week263-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bảo tàng & Lịch sử', en: 'Speed Drill: Museums & History' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây', en: 'Crisp B2 answers in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về vai trò giám tuyển, nguồn gốc cổ vật, lịch sử truyền miệng và công nghệ bảo tàng.',
        en: 'Respond rapidly on curation, provenance, oral history, and museum fatigue.',
      },
      intro: {
        vi: 'Trả lời nhanh gọn với các từ khóa B2: "curate", "context", "provenance", "oral history", "accessible".',
        en: 'Keep replies crisp with "curate", "context", "provenance", and "oral history".',
      },
      vocab: [
        { en: 'bring history to life', ipa: '/brɪŋ ˈhɪs.tɚ.i tuː laɪf/', vi: 'làm lịch sử trở nên sống động', example: 'Personal letters bring history to life far better than dates alone.', exampleVi: 'Những bức thư cá nhân làm lịch sử sống động hơn hẳn việc chỉ liệt kê ngày tháng.' },
      ],
      patterns: [
        {
          en: 'What brings [history to life] is [personal context] rather than [memorizing dates].',
          vi: 'Điều làm [lịch sử trở nên sống động] là [bối cảnh con người] chứ không phải [học thuộc ngày tháng].',
        },
      ],
      pronunciation: [
        {
          sound: 'artifact · provenance · repatriation',
          ipa: '/ˈɑːr.t̬ə.fækt · ˈprɑː.və.nəns · ˌriː.pæ.triˈeɪ.ʃən/',
          tip: { vi: 'Nhấn âm A trong "repatriation" (ri-pay-tri-AY-shờn).', en: 'Stress AY in "repatriation".' },
          example: 'artifact · provenance · repatriation',
        },
      ],
      audioLines: [
        'Why do captions matter? Because short, clear context brings an ordinary artifact to life!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Transparent provenance and rich social context bring fragile artifacts to life for modern visitors.',
      voicePromptVi: 'Nguồn gốc minh bạch và bối cảnh xã hội phong phú làm những hiện vật mong manh trở nên sống động với khách tham quan.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi với giám tuyển bảo tàng!', en: 'Day 7: Museum curator Q&A role-play!' },
      speedDrill: [
        {
          id: 'w263-sd1',
          questionEn: 'Why is historical context essential when displaying an artifact?',
          questionVi: 'Vì sao bối cảnh lịch sử lại thiết yếu khi trưng bày hiện vật?',
          responseSeconds: 6,
          modelAnswerEn: 'Without context, an old object looks meaningless; context explains why it mattered to real people.',
          hintVi: 'Dùng "context" và "artifact".',
        },
        {
          id: 'w263-sd2',
          questionEn: 'How can museums stay engaging without causing museum fatigue?',
          questionVi: 'Bảo tàng làm sao để hấp dẫn mà không gây mệt mỏi cho khách?',
          responseSeconds: 6,
          modelAnswerEn: 'By using concise captions, one strong centerpiece per room, and hands-on breaks.',
          hintVi: 'Dùng "captions", "centerpiece", "hands-on".',
        },
        {
          id: 'w263-sd3',
          questionEn: 'Why should museums include oral history recordings?',
          questionVi: 'Vì sao bảo tàng nên đưa vào các bản ghi âm lịch sử truyền miệng?',
          responseSeconds: 6,
          modelAnswerEn: 'Eyewitness voices capture overlooked everyday experiences that official textbooks miss.',
          hintVi: 'Dùng "eyewitness" và "overlooked".',
        },
        {
          id: 'w263-sd4',
          questionEn: 'Why is provenance transparency important today?',
          questionVi: 'Vì sao sự minh bạch về nguồn gốc cổ vật lại quan trọng hiện nay?',
          responseSeconds: 6,
          modelAnswerEn: 'Visitors deserve to know how artifacts were acquired and whether repatriation is appropriate.',
          hintVi: 'Dùng "provenance" và "repatriation".',
        },
        {
          id: 'w263-sd5',
          questionEn: 'What makes a museum truly accessible to everyone?',
          questionVi: 'Điều gì khiến một bảo tàng thực sự dễ tiếp cận với mọi người?',
          responseSeconds: 5,
          modelAnswerEn: 'Clear bilingual guides, welcoming layouts, and stories that bridge generations.',
          hintVi: 'Dùng "accessible" và "bridge generations".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week263-roleplay',
      title: { vi: 'Nhập vai: Góp ý Thiết kế Triển lãm cùng Giám tuyển', en: 'Role-Play: Consulting with a Museum Curator' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng giám tuyển Dr. Lin', en: '8-turn exhibit consultation with curator Dr. Lin' },
      goal: {
        vi: 'Đóng góp ý kiến chuyên môn về bối cảnh hiện vật, lịch sử truyền miệng, thiết kế dễ tiếp cận và minh bạch nguồn gốc.',
        en: 'Give constructive feedback on curatorial context, oral history, accessibility, and provenance.',
      },
      intro: {
        vi: 'Bảo tàng thành phố đang chuẩn bị triển lãm mới về lịch sử đô thị. Giám tuyển Dr. Lin mời bạn xem trước bản phác thảo và góp ý. Hãy chia sẻ góc nhìn sắc sảo nhé!',
        en: 'The city museum is previewing plans for a new urban history exhibit. Curator Dr. Lin asks for your feedback.',
      },
      vocab: [
        { en: 'interactive station', ipa: '/ˌɪn.t̬ɚˈæk.tɪv ˈsteɪ.ʃən/', vi: 'trạm tương tác trải nghiệm', example: 'An interactive station lets visitors compare old maps with modern streets.', exampleVi: 'Một trạm tương tác cho phép khách so sánh bản đồ xưa với đường phố ngày nay.' },
      ],
      patterns: [
        {
          en: 'One way to make [this room] even stronger would be [adding an oral history listening corner].',
          vi: 'Một cách giúp [phòng này] ấn tượng hơn nữa là [thêm góc nghe lịch sử truyền miệng].',
        },
      ],
      pronunciation: [
        {
          sound: 'curate · provenance · accessible',
          ipa: '/kjʊˈreɪt · ˈprɑː.və.nəns · əkˈses.ə.bəl/',
          tip: { vi: 'Giữ giọng điệu chuyên nghiệp, mang tính xây dựng.', en: 'Keep a thoughtful, collaborative tone.' },
          example: 'curate · provenance · accessible',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for previewing our draft gallery layout. What stands out to you so far?' },
        { speaker: 'B', text: 'The centerpiece is striking, though adding oral history recordings would give those everyday artifacts even richer context.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Dr. Lin và tự đánh giá.', en: 'Complete the 8-turn role-play with Dr. Lin and self-rate.' },
      ],
      voicePromptEn: 'Keeping captions concise and adding an oral history station will make the exhibit accessible without causing museum fatigue.',
      voicePromptVi: 'Giữ chú thích súc tích và thêm trạm lịch sử truyền miệng sẽ giúp triển lãm dễ tiếp cận mà không gây mệt mỏi.',
      nextDayTeaser: { vi: 'Tuần 264: Nhiếp ảnh & Kể chuyện bằng hình ảnh (Visual Storytelling)!', en: 'Week 264: Photography & Visual Storytelling!' },
      rolePlay: {
        scenario: { vi: 'Góp ý bản thiết kế triển lãm lịch sử đô thị cùng giám tuyển Dr. Lin.', en: 'Previewing and advising on a new urban history exhibit with curator Dr. Lin.' },
        partnerName: 'Dr. Lin',
        learnerRole: 'Cố vấn cộng đồng (Community advisor)',
        lines: [
          { speaker: 'partner', en: 'Welcome! Before we open the new urban history gallery, I would love your honest feedback on our curatorial plan.', vi: 'Chào bạn! Trước khi mở phòng trưng bày lịch sử đô thị mới, tôi rất muốn nghe góp ý thẳng thắn của bạn về kế hoạch giám tuyển.' },
          { speaker: 'learner', en: 'Thanks, Dr. Lin. I love how you chose a vintage tram car as the centerpiece—it immediately gives the room strong visual context.', vi: 'Cảm ơn Dr. Lin. Tôi rất thích việc chọn toa tàu điện cổ làm tâm điểm—nó lập tức tạo bối cảnh thị giác rất rõ cho cả phòng.', hint: { vi: 'Khen "centerpiece" và "context".', en: 'Praise the "centerpiece" and "context".' } },
          { speaker: 'partner', en: 'Glad that works! We are debating whether to put long historical essays next to every artifact.', vi: 'May quá chi tiết đó hiệu quả! Chúng tôi đang cân nhắc có nên đặt bài viết lịch sử dài cạnh mỗi hiện vật không.' },
          { speaker: 'learner', en: 'I would keep the wall captions concise to prevent museum fatigue, and maybe add a hands-on interactive station for deeper details.', vi: 'Tôi nghĩ nên giữ chú thích tường súc tích để tránh mệt mỏi cho khách, và có thể thêm trạm tương tác cho ai muốn tìm hiểu sâu.', hint: { vi: 'Dùng "captions", "museum fatigue", "hands-on".', en: 'Advise concise "captions" to avoid "museum fatigue".' } },
          { speaker: 'partner', en: 'Smart! Do you feel any community perspectives are missing from our timeline?', vi: 'Rất hợp lý! Bạn có thấy góc nhìn cộng đồng nào đang bị thiếu trong dòng thời gian không?' },
          { speaker: 'learner', en: 'Yes—including oral history interviews from overlooked factory workers and market vendors would really bring public history to life.', vi: 'Có ạ—đưa thêm phỏng vấn lịch sử truyền miệng từ công nhân nhà máy và tiểu thương vốn ít được nhắc tới sẽ làm lịch sử cộng đồng sống động hơn nhiều.', hint: { vi: 'Dùng "oral history", "overlooked", "public history".', en: 'Suggest "oral history" for "overlooked" voices.' } },
          { speaker: 'partner', en: 'Wonderful idea. One last thing: we borrowed several rare items from private collections abroad.', vi: 'Ý tưởng tuyệt vời. Một điều nữa: chúng tôi có mượn vài hiện vật quý từ bộ sưu tập tư nhân nước ngoài.' },
          { speaker: 'learner', en: 'Just be sure to display clear provenance notes so the exhibit stays transparent, ethical, and accessible to all visitors.', vi: 'Chỉ cần đảm bảo ghi rõ xuất xứ (provenance) để triển lãm luôn minh bạch, chuẩn mực đạo đức và dễ tiếp cận với mọi khách tham quan.', hint: { vi: 'Nhắc "provenance" và "accessible".', en: 'Mention "provenance" transparency and "accessible" framing.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w263-c1', label: { vi: 'Dùng chuẩn từ vựng giám tuyển & bảo tàng B2', en: 'B2 museum & curation vocabulary' }, description: { vi: 'Vận dụng tự nhiên "centerpiece", "context", "captions", "oral history", "provenance".', en: 'Used target curatorial terms accurately.' }, maxPoints: 5 },
        { id: 'w263-c2', label: { vi: 'Góp ý thực tế về trải nghiệm người xem & đạo đức', en: 'Practical visitor & ethical insights' }, description: { vi: 'Cân bằng được yếu tố thu hút, tránh mệt mỏi và minh bạch nguồn gốc.', en: 'Addressed museum fatigue, overlooked voices, and provenance ethics.' }, maxPoints: 5 },
        { id: 'w263-c3', label: { vi: 'Phát âm rõ & thái độ cố vấn chuyên nghiệp', en: 'Clear stress & advisory tone' }, description: { vi: 'Nhấn đúng "provenance", "accessible", "exhibit".', en: 'Accurate word stress and constructive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_264 = buildWeekLessons({
  weekNumber: 264,
  level: 'Level B1→B2',
  weekTitleVi: 'Nhiếp ảnh & Kể chuyện bằng hình ảnh',
  weekTitleEn: 'Photography & Visual Storytelling',
  days: [
    {
      dayNumber: 1,
      slug: 'composition-light-decisive-moment',
      title: { vi: 'Bố cục, Ánh sáng & Khoảnh khắc quyết định', en: 'Composition, Light & the Decisive Moment' },
      subtitle: { vi: 'composition, candid, framing, contrast, decisive moment', en: 'Analyze how photographs tell stories without words' },
      goal: {
        vi: 'Phân tích được bố cục, ánh sáng, góc khung hình và tính chân thực tự nhiên (candid) của một bức ảnh.',
        en: 'Analyze composition, lighting, framing, and candid storytelling in photography.',
      },
      intro: {
        vi: 'Một bức ảnh đẹp không chỉ rõ nét—nó biết cắt bỏ chi tiết thừa, tận dụng ánh sáng tương phản và bắt trọn "khoảnh khắc quyết định" (decisive moment). Tuần 264 mở ra ngôn ngữ nhiếp ảnh B2 cho bạn.',
        en: 'A compelling photograph is more than sharp focus—it uses framing, contrast, and timing to tell a story. Week 264 builds your visual storytelling vocabulary.',
      },
      vocab: [
        { en: 'composition', ipa: '/ˌkɑːm.pəˈzɪʃ.ən/', vi: 'bố cục (sắp xếp các yếu tố trong khung hình)', example: 'Clean composition guides the viewer’s eye straight to the subject.', exampleVi: 'Bố cục gọn gàng dẫn mắt người xem đi thẳng tới chủ thể.' },
        { en: 'candid', ipa: '/ˈkæn.dɪd/', vi: 'tự nhiên, chụp khoảnh khắc không dàn dựng', example: 'I prefer candid street portraits over stiff, posed studio shots.', exampleVi: 'Tôi thích ảnh chân dung đường phố tự nhiên hơn ảnh chụp tạo dáng cứng nhắc trong studio.' },
        { en: 'framing', ipa: '/ˈfreɪ.mɪŋ/', vi: 'cách đóng khung chủ thể (qua cửa sổ, vòm cổng...)', example: 'Shooting through the archway created natural framing around the cyclist.', exampleVi: 'Chụp xuyên qua vòm cổng tạo khung hình tự nhiên bao quanh người đi xe đạp.' },
        { en: 'contrast', ipa: '/ˈkɑːn.træst/', vi: 'độ tương phản (sáng tối, màu sắc, ý nghĩa)', example: 'High black-and-white contrast emphasized the textures on the old wall.', exampleVi: 'Độ tương phản đen trắng cao làm nổi bật kết cấu bức tường cũ.' },
        { en: 'decisive moment', ipa: '/dɪˈsaɪ.sɪv ˈmoʊ.mənt/', vi: 'khoảnh khắc quyết định (khi cảm xúc và hình khối đạt đỉnh)', example: 'Street photographers wait patiently for that split-second decisive moment.', exampleVi: 'Nhiếp ảnh gia đường phố kiên nhẫn chờ đợi khoảnh khắc quyết định chỉ trong tích tắc.' },
      ],
      patterns: [
        {
          en: 'What draws me to [this photograph] is [the natural framing] and [the candid emotion on the subject’s face].',
          vi: 'Điều thu hút tôi ở [bức ảnh này] là [cách đóng khung tự nhiên] và [cảm xúc chân thật trên gương mặt nhân vật].',
        },
      ],
      pronunciation: [
        {
          sound: 'composition /ˌkɑːm.pəˈzɪʃ.ən/',
          ipa: '/ˌkɑːm.pəˈzɪʃ.ən/',
          tip: { vi: 'Nhấn âm 3 ZISH: kom-pờ-ZÍ-shờn.', en: 'Stress ZISH: kom-puh-ZISH-uhn.' },
          example: 'composition · candid · decisive',
        },
      ],
      audioLines: [
        'Anyone can press a shutter button, yet visual storytelling requires patience and an eye for composition.',
        'Instead of asking people to smile at the camera, candid photography captures fleeting, unguarded emotion.',
        'Simple choices—like using a doorway for framing or waiting for golden-hour contrast—transform an ordinary street.',
        'At its best, a single decisive moment suggests what happened just before and what might happen next.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý trọng âm "composition" và "decisive".', en: 'Listen to the 4 lines, noting stress in "composition" and "decisive".' },
        { vi: 'Miêu tả một bức ảnh bạn thích bằng ít nhất 2 từ vựng hôm nay.', en: 'Describe a favorite photo using at least two target terms.' },
      ],
      voicePromptEn: 'What makes this candid street shot memorable is its clean framing, dramatic contrast, and the decisive moment it captures.',
      voicePromptVi: 'Điều khiến bức ảnh đường phố tự nhiên này đáng nhớ là khung hình gọn gàng, độ tương phản ấn tượng và khoảnh khắc quyết định mà nó bắt được.',
      nextDayTeaser: { vi: 'Ngày 2: Phóng sự ảnh & Đạo đức khi chụp ảnh con người!', en: 'Day 2: Photojournalism & street photography ethics!' },
    },
    {
      dayNumber: 2,
      slug: 'photojournalism-ethics-consent',
      title: { vi: 'Phóng sự ảnh & Đạo đức chụp ảnh cộng đồng', en: 'Photojournalism & Ethical Boundaries' },
      subtitle: { vi: 'photojournalism, consent, dignity, intrusive, manipulate', en: 'Debate privacy, consent, and authenticity in photography' },
      goal: {
        vi: 'Nghe hiểu cuộc thảo luận về sự đồng thuận (consent), tôn trọng nhân phẩm và giới hạn chỉnh sửa ảnh báo chí.',
        en: 'Discuss consent, subject dignity, and ethical editing limits in photojournalism.',
      },
      intro: {
        vi: 'Khi giơ máy ảnh lên trước một người xa lạ hay một hoàn cảnh khó khăn, ranh giới giữa ghi lại sự thật và xâm phạm đời tư (intrusive) nằm ở đâu?',
        en: 'When raising a camera toward strangers or vulnerable moments, where is the line between documenting truth and being intrusive?',
      },
      vocab: [
        { en: 'consent', ipa: '/kənˈsent/', vi: 'sự đồng thuận, cho phép', example: 'Asking for consent after taking a close-up street portrait shows basic respect.', exampleVi: 'Hỏi xin sự đồng thuận sau khi chụp chân dung cận cảnh ngoài phố thể hiện sự tôn trọng cơ bản.' },
        { en: 'dignity', ipa: '/ˈdɪɡ.nə.t̬i/', vi: 'nhân phẩm, sự tôn nghiêm', example: 'Ethical photojournalism always protects the subject’s dignity.', exampleVi: 'Ảnh báo chí có đạo đức luôn bảo vệ nhân phẩm của nhân vật.' },
        { en: 'intrusive', ipa: '/ɪnˈtruː.sɪv/', vi: 'xâm phạm riêng tư, gây khó chịu', example: 'Shoving a lens into someone’s face during grief feels deeply intrusive.', exampleVi: 'Chĩa ống kính sát mặt ai đó lúc họ đang đau buồn tạo cảm giác xâm phạm nặng nề.' },
        { en: 'manipulate', ipa: '/məˈnɪp.jə.leɪt/', vi: 'can thiệp, chỉnh sửa làm sai lệch sự thật', example: 'News outlets forbid photographers from manipulating key elements in a frame.', exampleVi: 'Các tòa soạn cấm phóng viên ảnh chỉnh sửa làm sai lệch yếu tố cốt lõi trong khung hình.' },
      ],
      patterns: [
        {
          en: 'Documenting [real life] shouldn’t come at the expense of [a person’s dignity and consent].',
          vi: 'Việc ghi lại [đời sống thực] không nên đánh đổi bằng [nhân phẩm và sự đồng thuận của con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'intrusive /ɪnˈtruː.sɪv/',
          ipa: '/ɪnˈtruː.sɪv/',
          tip: { vi: 'Nhấn âm 2 TROO: in-TROO-siv.', en: 'Stress TROO: in-TROO-siv.' },
          example: 'intrusive · consent · dignity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think street photographers should always ask before taking a photo?' },
        { speaker: 'B', text: 'If you ask beforehand, you lose the candid moment—but if you shoot up close, checking in afterward for consent respects their dignity.' },
        { speaker: 'A', text: 'True. And what about heavy editing or AI retouching in travel photos?' },
        { speaker: 'B', text: 'For art, fine; for photojournalism, you cannot manipulate reality without breaking public trust.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nói 2 câu về ranh giới đạo đức khi chụp ảnh người khác.', en: 'Say 2 sentences about ethical boundaries when photographing people.' },
      ],
      voicePromptEn: 'Capturing candid moments should never feel intrusive; respecting consent and dignity preserves public trust.',
      voicePromptVi: 'Bắt khoảnh khắc tự nhiên không bao giờ nên gây xâm phạm; tôn trọng sự đồng thuận và nhân phẩm sẽ giữ được niềm tin công chúng.',
      nextDayTeaser: { vi: 'Ngày 3: Chuỗi ảnh kể chuyện (Photo Essay) & Nhịp điệu thị giác!', en: 'Day 3: Building a visual narrative with photo essays!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w264d2-q1',
            question: { vi: 'Người B gợi ý xử lý thế nào khi chụp chân dung đường phố cận cảnh?', en: 'How does Speaker B balance candid shots with ethics?' },
            options: ['Never photograph people', 'Check in afterward for consent to respect dignity', 'Hide behind trees'],
            correctIndex: 1,
            explanation: { vi: 'Có thể chụp khoảnh khắc tự nhiên rồi hỏi lại sự đồng thuận ngay sau đó.', en: 'Checking in afterward for consent respects the subject’s dignity.' },
          },
          {
            id: 'w264d2-q2',
            question: { vi: 'Vì sao phóng sự ảnh không được chỉnh sửa làm sai lệch khung hình?', en: 'Why must photojournalists not manipulate reality?' },
            options: ['It breaks public trust', 'Cameras forbid it', 'It makes files too large'],
            correctIndex: 0,
            explanation: { vi: 'Làm sai lệch sự thật sẽ phá vỡ niềm tin của công chúng.', en: 'Manipulating reality breaks public trust.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'photo-essay-sequence-mood',
      title: { vi: 'Phóng sự ảnh theo chuỗi & Bầu không khí', en: 'Photo Essays & Visual Sequence' },
      subtitle: { vi: 'photo essay, sequence, atmosphere, detail shot, evoke', en: 'Curate multiple images into a cohesive visual story' },
      goal: {
        vi: 'Giải thích được cách sắp xếp chuỗi ảnh (toàn cảnh – trung cảnh – cận cảnh chi tiết) để tạo nên một câu chuyện trọn vẹn.',
        en: 'Explain how sequencing wide, medium, and detail shots creates a cohesive photo essay.',
      },
      intro: {
        vi: 'Một bức ảnh đơn lẻ có thể gây ấn tượng, nhưng một chuỗi ảnh (photo essay) mới kể được cả hành trình từ sáng đến tối của một nghề thủ công hay một con phố.',
        en: 'A single image sparks curiosity, while a sequenced photo essay tells the full arc of a place or craft.',
      },
      vocab: [
        { en: 'photo essay', ipa: '/ˈfoʊ.t̬oʊ ˈes.eɪ/', vi: 'bài phóng sự ảnh (chuỗi ảnh kể một câu chuyện)', example: 'Her photo essay followed night-shift bakers from midnight until dawn.', exampleVi: 'Bài phóng sự ảnh của cô theo chân những người thợ làm bánh ca đêm từ nửa đêm đến rạng sáng.' },
        { en: 'detail shot', ipa: '/ˈdiː.teɪl ʃɑːt/', vi: 'ảnh chụp cận chi tiết (đôi tay, công cụ, họa tiết)', example: 'A close-up detail shot of flour-dusted hands anchored the whole series.', exampleVi: 'Bức ảnh cận chi tiết đôi bàn tay phủ bột mì làm điểm nhấn cho cả bộ ảnh.' },
        { en: 'atmosphere', ipa: '/ˈæt.mə.sfɪr/', vi: 'bầu không khí, sắc thái cảm xúc chung', example: 'Consistent warm tones unified the atmosphere across all twelve frames.', exampleVi: 'Tông màu ấm đồng nhất kết nối bầu không khí xuyên suốt 12 khung hình.' },
      ],
      patterns: [
        {
          en: 'Combining [wide establishing shots] with [intimate detail shots] gives a [photo essay] both scale and emotion.',
          vi: 'Kết hợp [ảnh toàn cảnh mở đầu] với [ảnh cận chi tiết gần gũi] mang lại cho [phóng sự ảnh] cả tầm vóc lẫn cảm xúc.',
        },
      ],
      pronunciation: [
        {
          sound: 'atmosphere /ˈæt.mə.sfɪr/',
          ipa: '/ˈæt.mə.sfɪr/',
          tip: { vi: 'Nhấn âm đầu AT: ÁT-mờ-sfia.', en: 'Stress AT: AT-muh-sfeer.' },
          example: 'atmosphere · photo essay · sequence',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I took fifty photos at the pottery village, yet the folder feels random.' },
        { speaker: 'B', text: 'Try editing it down into a six-photo essay! Open with a wide shot for atmosphere, add an action portrait, and finish with a detail shot of clay-covered hands.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về trình tự 3 bức ảnh bạn sẽ chụp cho một chủ đề quen thuộc.', en: 'Describe a 3-shot sequence you would capture for a familiar topic.' },
      ],
      voicePromptEn: 'Pairing wide street views with intimate detail shots gives a photo essay a clear sequence and warm atmosphere.',
      voicePromptVi: 'Kết hợp ảnh toàn cảnh đường phố với ảnh cận chi tiết gần gũi tạo cho phóng sự ảnh trình tự rõ ràng và bầu không khí ấm áp.',
      nextDayTeaser: { vi: 'Ngày 4: Bão hòa hình ảnh thời mạng xã hội & Giá trị của ảnh chậm!', en: 'Day 4: Visual overload on social media vs. intentional photography!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w264d3-q1',
            question: { vi: 'Người B khuyên sắp xếp bộ ảnh 6 tấm theo trình tự nào?', en: 'What sequence does Speaker B recommend for the photo essay?' },
            options: ['Wide shot → action portrait → detail shot', 'Six identical selfies', 'Random order'],
            correctIndex: 0,
            explanation: { vi: 'Mở bằng toàn cảnh lấy không khí, tiếp theo là chân dung hành động và kết bằng cận chi tiết.', en: 'Wide shot for atmosphere, action portrait, and a detail shot.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'social-media-visual-overload',
      title: { vi: 'Bão hòa hình ảnh & Nhiếp ảnh có chủ đích', en: 'Visual Overload vs. Intentional Photography' },
      subtitle: { vi: 'curated feed, filter, fleeting, intentional, authentic', en: 'Contrast algorithmic photo feeds with mindful visual storytelling' },
      goal: {
        vi: 'Bàn luận được về việc bộ lọc (filter) và mạng xã hội làm biến đổi cách ta chụp và nhìn nhận du lịch, nghệ thuật.',
        en: 'Discuss how social media filters and endless feeds affect how we photograph and experience places.',
      },
      intro: {
        vi: 'Mỗi ngày hàng tỷ bức ảnh được đăng lên mạng, nhưng mấy tấm thực sự đọng lại? Hôm nay ta nói về việc chụp ảnh có chủ đích (intentional) thay vì chạy theo góc chụp giống hệt nhau trên mạng.',
        en: 'Billions of photos are uploaded daily, yet few linger. Today we contrast copycat social feeds with intentional photography.',
      },
      vocab: [
        { en: 'intentional', ipa: '/ɪnˈten.ʃən.əl/', vi: 'có chủ đích, suy nghĩ kỹ trước khi bấm máy', example: 'Shooting fewer frames forces you to be more intentional.', exampleVi: 'Chụp ít tấm lại buộc bạn phải có chủ đích rõ ràng hơn.' },
        { en: 'fleeting', ipa: '/ˈfliː.t̬ɪŋ/', vi: 'thoáng qua, chóng quên', example: 'Most social media trends are fleeting, while honest portraits endure.', exampleVi: 'Hầu hết trào lưu mạng xã hội đều chóng qua, còn chân dung chân thật thì ở lại lâu.' },
        { en: 'over-processed', ipa: '/ˌoʊ.vɚˈprɑː.sest/', vi: 'chỉnh màu quá tay, mất tự nhiên', example: 'Over-processed skies look fake and distract from the real mood.', exampleVi: 'Bầu trời chỉnh màu quá tay trông giả tạo và làm mất cảm xúc thật.' },
      ],
      patterns: [
        {
          en: 'When we stop chasing [the same viral angle], our photos become [more intentional and personal].',
          vi: 'Khi ta ngừng chạy theo [cùng một góc chụp viral], ảnh của ta trở nên [có chủ đích và mang dấu ấn cá nhân hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'intentional /ɪnˈten.ʃən.əl/',
          ipa: '/ɪnˈten.ʃən.əl/',
          tip: { vi: 'Nhấn âm 2 TEN: in-TÉN-shờ-nồl.', en: 'Stress TEN: in-TEN-shuh-nuhl.' },
          example: 'intentional · fleeting · over-processed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Everyone takes the exact same sunset shot at that viewpoint—and edits it with heavy filters.' },
        { speaker: 'B', text: 'True, over-processed feeds feel fleeting. Stepping ten meters aside for an intentional, unedited frame tells a far truer story.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về thói quen chụp ảnh du lịch của bạn.', en: 'Say 2 sentences about your own travel photography habits.' },
      ],
      voicePromptEn: 'Rather than posting over-processed, copycat angles, intentional photography captures fleeting light with honesty.',
      voicePromptVi: 'Thay vì đăng những góc chụp sao chép chỉnh màu quá tay, nhiếp ảnh có chủ đích bắt trọn ánh sáng thoáng qua một cách chân thật.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút phân tích một bức ảnh hoặc bộ ảnh ấn tượng!', en: 'Day 5: 2-minute visual analysis monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w264d4-q1',
            question: { vi: 'Người B gợi ý làm gì để có bức ảnh chân thực hơn?', en: 'What does Speaker B suggest for a truer photo?' },
            options: ['Use heavier filters', 'Step aside for an intentional, unedited frame', 'Copy the viral angle'],
            correctIndex: 1,
            explanation: { vi: 'Bước sang một bên tìm góc chụp có chủ đích và ít chỉnh sửa.', en: 'Step aside for an intentional, unedited frame.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week264-photography-monologue',
      title: { vi: 'Tổng hợp: Kể chuyện qua Một Bức ảnh', en: 'Synthesis: The Story Behind a Photograph' },
      subtitle: { vi: 'Kết hợp bố cục, ánh sáng, đạo đức và cảm xúc đọng lại', en: 'Combine composition, light, ethics, and narrative impact' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây phân tích một bức ảnh hoặc phóng sự ảnh khiến bạn nhớ mãi.',
        en: 'Deliver a 90–120 second talk analyzing a memorable photograph or photo essay.',
      },
      intro: {
        vi: 'Hãy miêu tả một bức ảnh (hoặc bộ ảnh) theo cấu trúc chuẩn B2: bối cảnh bức ảnh → kỹ thuật bố cục/ánh sáng/framing → câu chuyện con người và sự tôn trọng nhân vật.',
        en: 'Describe a memorable photo using B2 structure: setting, composition/framing/light, and the human story behind it.',
      },
      vocab: [
        { en: 'visual anchor', ipa: '/ˈvɪʒ.u.əl ˈæŋ.kɚ/', vi: 'điểm neo thị giác thu hút ánh nhìn đầu tiên', example: 'The red lantern acts as a visual anchor in the misty alley.', exampleVi: 'Chiếc đèn lồng đỏ đóng vai trò điểm neo thị giác trong con hẻm sương mù.' },
      ],
      patterns: [
        {
          en: 'At first glance, [the frame] looks simple, yet [its composition and candid light] [tell a deeply human story].',
          vi: 'Thoạt nhìn, [khung hình] có vẻ đơn giản, nhưng [bố cục và ánh sáng tự nhiên] lại [kể một câu chuyện rất đỗi con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'composition · candid · dignity',
          ipa: '/ˌkɑːm.pəˈzɪʃ.ən · ˈkæn.dɪd · ˈdɪɡ.nə.t̬i/',
          tip: { vi: 'Nhấn âm đầu DIG trong "dignity".', en: 'Stress DIG in "dignity".' },
          example: 'composition · candid · dignity',
        },
      ],
      audioLines: [
        'One photograph that has stayed with me is a candid black-and-white portrait from a photo essay about night-market florists.',
        'The photographer used a narrow wooden doorway for natural framing, while high contrast highlighted the texture of rain on the pavement.',
        'In the center, an elderly florist pauses between customers—a quiet decisive moment that serves as the visual anchor.',
        'Nothing feels intrusive or over-processed; you can sense that the photo was taken with patience, consent, and deep respect for her dignity.',
        'Even without a long caption, the composition conveys both exhaustion and quiet pride.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và chú ý cách dùng từ nối miêu tả vị trí trong khung hình.', en: 'Listen twice and note spatial framing phrases.' },
        { vi: 'Thu âm bài nói 90 giây kể về một bức ảnh bạn yêu thích.', en: 'Record a 90-second talk describing a photograph you love.' },
      ],
      voicePromptEn: 'Nothing feels intrusive or over-processed; the natural framing and candid light capture a decisive moment with dignity.',
      voicePromptVi: 'Không hề có cảm giác xâm phạm hay chỉnh sửa quá tay; khung hình tự nhiên và ánh sáng chân thật bắt trọn khoảnh khắc quyết định đầy tôn nghiêm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về nhiếp ảnh & kể chuyện hình ảnh!', en: 'Day 6: Speed Drill on photography & visual storytelling!' },
    },
    {
      dayNumber: 6,
      slug: 'week264-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nhiếp ảnh & Hình ảnh', en: 'Speed Drill: Photography' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây', en: 'Crisp B2 replies in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về bố cục, khoảnh khắc quyết định, đạo đức chụp ảnh và phóng sự ảnh.',
        en: 'Respond swiftly on composition, decisive moments, consent, and photo essays.',
      },
      intro: {
        vi: 'Vận dụng ngay "composition", "candid", "framing", "consent", "intentional".',
        en: 'Keep answers sharp with "composition", "candid", "consent", and "intentional".',
      },
      vocab: [
        { en: 'eye-catching', ipa: '/ˈaɪˌkætʃ.ɪŋ/', vi: 'bắt mắt, thu hút ánh nhìn ngay lập tức', example: 'Bold color contrast makes the poster eye-catching.', exampleVi: 'Độ tương phản màu sắc táo bạo khiến tấm áp phích rất bắt mắt.' },
      ],
      patterns: [
        {
          en: 'A photo becomes [eye-catching] when [clean framing] meets [authentic emotion].',
          vi: 'Một bức ảnh trở nên [thu hút ánh nhìn] khi [khung hình gọn gàng] gặp gỡ [cảm xúc chân thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'framing · intrusive · manipulate',
          ipa: '/ˈfreɪ.mɪŋ · ɪnˈtruː.sɪv · məˈnɪp.jə.leɪt/',
          tip: { vi: 'Nhấn âm 2 NIP trong "manipulate".', en: 'Stress NIP in "manipulate".' },
          example: 'framing · intrusive · manipulate',
        },
      ],
      audioLines: [
        'Why shoot candidly? Because unguarded moments carry more truth than posed smiles!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Clean composition and natural framing make a candid portrait far more compelling than over-processed edits.',
      voicePromptVi: 'Bố cục gọn gàng và khung hình tự nhiên giúp bức chân dung đời thường cuốn hút hơn hẳn những tấm chỉnh sửa quá tay.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai nhận xét triển lãm ảnh cùng nhiếp ảnh gia!', en: 'Day 7: Photo exhibition critique role-play!' },
      speedDrill: [
        {
          id: 'w264-sd1',
          questionEn: 'Why do candid portraits often feel stronger than posed ones?',
          questionVi: 'Vì sao ảnh chân dung tự nhiên (candid) thường có sức nặng hơn ảnh tạo dáng?',
          responseSeconds: 6,
          modelAnswerEn: 'Because candid shots capture fleeting, unguarded emotion in a decisive moment.',
          hintVi: 'Dùng "candid", "fleeting", "decisive moment".',
        },
        {
          id: 'w264-sd2',
          questionEn: 'How can photographers respect strangers’ dignity on the street?',
          questionVi: 'Nhiếp ảnh gia có thể tôn trọng nhân phẩm người lạ ngoài phố bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Avoid intrusive close-ups during vulnerable moments and ask for consent afterward.',
          hintVi: 'Dùng "intrusive" và "consent".',
        },
        {
          id: 'w264-sd3',
          questionEn: 'What makes a photo essay feel cohesive rather than random?',
          questionVi: 'Điều gì khiến một bài phóng sự ảnh liền mạch thay vì rời rạc?',
          responseSeconds: 6,
          modelAnswerEn: 'A clear sequence mixing wide atmosphere shots with intimate detail shots.',
          hintVi: 'Dùng "sequence", "atmosphere", "detail shots".',
        },
        {
          id: 'w264-sd4',
          questionEn: 'Why should photojournalists avoid heavy manipulation?',
          questionVi: 'Vì sao phóng viên ảnh nên tránh chỉnh sửa làm sai lệch ảnh?',
          responseSeconds: 5,
          modelAnswerEn: 'Manipulating key elements destroys authenticity and breaks public trust.',
          hintVi: 'Dùng "manipulate" và "trust".',
        },
        {
          id: 'w264-sd5',
          questionEn: 'How can you make your travel photography more intentional?',
          questionVi: 'Bạn có thể làm cho ảnh du lịch của mình có chủ đích hơn bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Wait for good light, use natural framing, and skip copycat viral angles.',
          hintVi: 'Dùng "framing" và "intentional".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week264-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện tại Triển lãm Phóng sự Ảnh', en: 'Role-Play: Gallery Talk with a Photographer' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng nhiếp ảnh gia tài liệu Minh Anh', en: '8-turn gallery conversation with documentary photographer Minh Anh' },
      goal: {
        vi: 'Nhận xét tinh tế về bố cục, chuỗi phóng sự ảnh và hỏi sâu về đạo đức nghề nghiệp của nhiếp ảnh gia.',
        en: 'Discuss composition, photo-essay sequencing, and ethical consent with a photographer.',
      },
      intro: {
        vi: 'Bạn đang tham dự buổi khai mạc triển lãm phóng sự ảnh đường phố của nhiếp ảnh gia Minh Anh. Hãy đặt câu hỏi và chia sẻ cảm nhận sắc sảo nhé!',
        en: 'You are attending the opening night of documentary photographer Minh Anh’s street photo essay. Share your critique and ask thoughtful questions.',
      },
      vocab: [
        { en: 'resonate deeply', ipa: '/ˈrez.ən.eɪt ˈdiːp.li/', vi: 'chạm sâu vào cảm xúc', example: 'The final portrait resonated deeply with everyone in the gallery.', exampleVi: 'Bức chân dung cuối cùng chạm sâu vào cảm xúc của mọi người trong phòng tranh.' },
      ],
      patterns: [
        {
          en: 'I noticed how [your framing] drew attention to [that subtle detail]—how did you [approach your subjects respectfully]?',
          vi: 'Mình để ý cách [bạn đóng khung] hướng mắt vào [chi tiết tinh tế đó]—làm sao bạn [tiếp cận nhân vật một cách tôn trọng vậy]?',
        },
      ],
      pronunciation: [
        {
          sound: 'composition · consent · atmosphere',
          ipa: '/ˌkɑːm.pəˈzɪʃ.ən · kənˈsent · ˈæt.mə.sfɪr/',
          tip: { vi: 'Giữ ngữ điệu tò mò, trân trọng nghệ thuật.', en: 'Keep an appreciative, curious gallery tone.' },
          example: 'composition · consent · atmosphere',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for coming to the opening! Which frame in the series caught your eye first?' },
        { speaker: 'B', text: 'The candid shot of the tea seller framed by the doorway—the contrast and atmosphere are incredible.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Minh Anh và tự đánh giá.', en: 'Complete the 8-turn role-play with Minh Anh and self-rate.' },
      ],
      voicePromptEn: 'The sequence of wide atmospheric frames and intimate detail shots tells an honest story without ever feeling intrusive.',
      voicePromptVi: 'Trình tự từ ảnh toàn cảnh giàu không khí đến ảnh cận chi tiết kể một câu chuyện chân thật mà không hề gây cảm giác xâm phạm.',
      nextDayTeaser: { vi: 'Tuần 265: Đánh giá một trải nghiệm văn hóa (Reviewing a Cultural Experience)!', en: 'Week 265: Reviewing a Cultural Experience!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện tại buổi khai mạc triển lãm phóng sự ảnh cùng nhiếp ảnh gia Minh Anh.', en: 'Opening night gallery conversation with photographer Minh Anh.' },
        partnerName: 'Minh Anh',
        learnerRole: 'Khách tham quan yêu nhiếp ảnh (Gallery visitor)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks so much for coming to my photo essay opening. Which image stood out to you first?', vi: 'Chào bạn! Cảm ơn nhiều vì đã đến buổi khai mạc phóng sự ảnh của mình. Bức nào thu hút bạn đầu tiên?' },
          { speaker: 'learner', en: 'Congratulations on the show! The candid portrait of the night-shift baker—the natural framing through the doorway and the contrast are stunning.', vi: 'Chúc mừng triển lãm nhé! Bức chân dung tự nhiên của người thợ làm bánh ca đêm—cách đóng khung qua khung cửa và độ tương phản thật sự ấn tượng.', hint: { vi: 'Khen "candid", "framing", "contrast".', en: 'Praise "candid" timing, "framing", and "contrast".' } },
          { speaker: 'partner', en: 'Thank you! I waited nearly an hour in the rain for that decisive moment when she looked up.', vi: 'Cảm ơn bạn! Mình đã đợi gần một tiếng dưới mưa để bắt đúng khoảnh khắc quyết định khi cô ấy ngẩng lên.' },
          { speaker: 'learner', en: 'It paid off! I also loved the sequence—moving from wide street atmosphere shots down to that detail shot of her flour-dusted hands.', vi: 'Công sức bỏ ra xứng đáng quá! Mình cũng rất thích trình tự bộ ảnh—từ toàn cảnh không khí phố đêm thu dần vào ảnh cận đôi tay phủ bột mì.', hint: { vi: 'Nhắc "sequence", "atmosphere", "detail shot".', en: 'Comment on the "sequence", "atmosphere", and "detail shot".' } },
          { speaker: 'partner', en: 'Working on the street at 3 a.m. can be tricky. People sometimes worry photographers will be intrusive.', vi: 'Tác nghiệp ngoài phố lúc 3 giờ sáng cũng hơi nhạy cảm. Mọi người đôi khi lo nhiếp ảnh gia sẽ gây xâm phạm.' },
          { speaker: 'learner', en: 'You can tell you didn’t cross that line—nothing feels exploitative, and I imagine you asked for consent and protected everyone’s dignity?', vi: 'Nhìn ảnh là thấy bạn không vượt ranh giới đó—không hề có cảm giác khai thác quá đà, chắc hẳn bạn đã xin sự đồng thuận và giữ trọn nhân phẩm cho nhân vật?', hint: { vi: 'Dùng "consent" và "dignity".', en: 'Ask about "consent" and protecting "dignity".' } },
          { speaker: 'partner', en: 'Always! I chat with them afterward, share prints, and avoid heavy filters so the colors stay honest.', vi: 'Luôn luôn! Mình trò chuyện sau đó, tặng lại ảnh in và tránh chỉnh màu nặng để giữ màu sắc trung thực.' },
          { speaker: 'learner', en: 'That intentional, unmanipulated approach is rare in our over-processed social media era—your work resonates deeply.', vi: 'Cách tiếp cận có chủ đích và không can thiệp sai lệch đó thật hiếm trong thời đại mạng xã hội chỉnh ảnh quá tay—tác phẩm của bạn thực sự chạm cảm xúc.', hint: { vi: 'Chốt bằng "intentional", "over-processed", "resonate deeply".', en: 'Wrap up with "intentional" and "resonate deeply".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w264-c1', label: { vi: 'Dùng chuẩn thuật ngữ nhiếp ảnh B2', en: 'B2 photography vocabulary' }, description: { vi: 'Vận dụng tự nhiên "candid", "framing", "contrast", "sequence", "detail shot".', en: 'Used target visual storytelling terms accurately.' }, maxPoints: 5 },
        { id: 'w264-c2', label: { vi: 'Đề cập sắc nét khía cạnh đạo đức & chân thực', en: 'Addressed ethics & visual honesty' }, description: { vi: 'Bàn luận được về "consent", "dignity", "intrusive" và "over-processed".', en: 'Connected craft with consent, dignity, and unmanipulated truth.' }, maxPoints: 5 },
        { id: 'w264-c3', label: { vi: 'Phát âm rõ & ngữ điệu trân trọng', en: 'Clear stress & appreciative tone' }, description: { vi: 'Nhấn đúng "composition", "intrusive", "intentional".', en: 'Accurate word stress and natural gallery conversation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_265 = buildWeekLessons({
  weekNumber: 265,
  level: 'Level B1→B2',
  weekTitleVi: 'Đánh giá một trải nghiệm văn hóa',
  weekTitleEn: 'Reviewing a Cultural Experience',
  days: [
    {
      dayNumber: 1,
      slug: 'balanced-critical-review-framework',
      title: { vi: 'Khung đánh giá cân bằng chuẩn B2', en: 'The Balanced Critical Review Framework' },
      subtitle: { vi: 'highlight, drawback, live up to the hype, cater to, verdict', en: 'Write and speak balanced cultural reviews with nuance' },
      goal: {
        vi: 'Cấu trúc được một bài đánh giá (review) trải nghiệm văn hóa công bằng: bối cảnh → điểm sáng → hạn chế → đối tượng phù hợp.',
        en: 'Structure a fair cultural review covering context, highlights, drawbacks, and target audience.',
      },
      intro: {
        vi: 'Dù là đánh giá một vở kịch, lễ hội, nhà hàng hay tour bảo tàng, một review thuyết phục ở cấp độ B2 không bao giờ chỉ khen "10/10" hay chê "tệ". Tuần 265 dạy bạn nghệ thuật nhận xét cân bằng.',
        en: 'Whether reviewing a play, festival, or museum tour, a persuasive B2 review avoids extreme "10/10" or "terrible" takes and balances praise with fair caveats.',
      },
      vocab: [
        { en: 'live up to the hype', ipa: '/lɪv ʌp tuː ðə haɪp/', vi: 'xứng đáng với lời đồn / sự kỳ vọng rầm rộ', example: 'Despite the long queue, the lantern festival truly lived up to the hype.', exampleVi: 'Dù xếp hàng dài, lễ hội đèn lồng thực sự xứng đáng với lời đồn.' },
        { en: 'highlight', ipa: '/ˈhaɪ.laɪt/', vi: 'điểm nhấn đáng nhớ nhất', example: 'The acoustic courtyard concert was the undeniable highlight of the evening.', exampleVi: 'Buổi hòa nhạc mộc ngoài sân trong là điểm nhấn không thể chối cãi của buổi tối.' },
        { en: 'drawback', ipa: '/ˈdrɔː.bæk/', vi: 'hạn chế, điểm trừ', example: 'The only minor drawback was the lack of shaded seating.', exampleVi: 'Điểm trừ nhỏ duy nhất là thiếu ghế ngồi có bóng râm.' },
        { en: 'cater to', ipa: '/ˈkeɪ.t̬ɚ tuː/', vi: 'phục vụ, hướng tới (nhóm đối tượng cụ thể)', example: 'The festival caters to families as well as serious art lovers.', exampleVi: 'Lễ hội phục vụ tốt cho cả gia đình lẫn những người yêu nghệ thuật chuyên sâu.' },
        { en: 'verdict', ipa: '/ˈvɜːr.dɪkt/', vi: 'kết luận đánh giá chung', example: 'My final verdict is that it is well worth the ticket price.', exampleVi: 'Đánh giá chung của tôi là trải nghiệm này hoàn toàn xứng đáng với giá vé.' },
      ],
      patterns: [
        {
          en: 'Overall, [the exhibition] [lived up to the hype], with [the interactive room] standing out as [a clear highlight].',
          vi: 'Nhìn chung, [triển lãm] [xứng đáng với kỳ vọng], trong đó [phòng tương tác] nổi bật như [một điểm nhấn rõ rệt].',
        },
        {
          en: 'The only [drawback] is that [it caters mostly to specialists], though [general visitors still enjoy the visuals].',
          vi: '[Điểm trừ] duy nhất là [nó chủ yếu hướng tới người chuyên môn], dù [khách phổ thông vẫn thích phần hình ảnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'verdict /ˈvɜːr.dɪkt/',
          ipa: '/ˈvɜːr.dɪkt/',
          tip: { vi: 'Nhấn âm đầu VER: VỚR-dikt.', en: 'Stress VER: VUR-dikt.' },
          example: 'verdict · drawback · highlight',
        },
      ],
      audioLines: [
        'A genuinely helpful cultural review tells readers not just whether you liked an event, but why—and who it is for.',
        'Start by setting expectations: did the festival or performance live up to the hype?',
        'Next, spotlight one specific highlight alongside any practical drawback, such as acoustics, crowds, or pacing.',
        'Finally, clarify who the experience caters to before delivering a clear, fair verdict.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý cấu trúc 4 bước của một bài review.', en: 'Listen to the 4 lines, noting the 4-step review structure.' },
        { vi: 'Nói 3 câu review một sự kiện văn hóa bạn tham gia gần đây.', en: 'Record a 3-sentence review of a cultural event you attended recently.' },
      ],
      voicePromptEn: 'Overall, the night-market tour lived up to the hype; the only minor drawback was the crowd size, so my verdict is still a solid yes.',
      voicePromptVi: 'Nhìn chung, tour chợ đêm xứng đáng với lời đồn; điểm trừ nhỏ duy nhất là hơi đông, nên kết luận của tôi vẫn là rất đáng thử.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hai người bạn review trái chiều về một lễ hội nghệ thuật!', en: 'Day 2: Contrasting reviews of an arts festival!' },
    },
    {
      dayNumber: 2,
      slug: 'contrasting-reviews-hedging',
      title: { vi: 'Nhận xét tinh tế & Cách giảm nhẹ lời chê (Hedging)', en: 'Nuanced Critique & Polite Hedging' },
      subtitle: { vi: 'overrated, underwhelming, fell short, admittedly, to be fair', en: 'Soften criticism so reviews sound fair and credible' },
      goal: {
        vi: 'Nghe hiểu và sử dụng các cụm giảm nhẹ (hedging) như "admittedly", "to be fair", "fell slightly short" để chê khéo léo.',
        en: 'Use hedging expressions like "admittedly" and "to be fair" to deliver credible, fair criticism.',
      },
      intro: {
        vi: 'Ở cấp độ B2, lời chê càng bình tĩnh và khách quan thì càng có sức nặng. Hôm nay bạn học cách dùng "admittedly", "to be fair" và "fall short of" thay vì nói thẳng "it was awful".',
        en: 'At B2, calm, fair criticism is far more persuasive than harsh exaggeration. Learn to soften critiques with "admittedly" and "to be fair".',
      },
      vocab: [
        { en: 'overrated', ipa: '/ˌoʊ.vɚˈreɪ.t̬ɪd/', vi: 'bị thổi phồng quá mức so với chất lượng thật', example: 'Several reviewers called the overpriced pop-up museum overrated.', exampleVi: 'Nhiều người đánh giá bảo tàng pop-up giá cao đó bị thổi phồng quá mức.' },
        { en: 'underwhelming', ipa: '/ˌʌn.dɚˈwel.mɪŋ/', vi: 'gây hụt hẫng, kém ấn tượng hơn mong đợi', example: 'After such glowing previews, the finale felt slightly underwhelming.', exampleVi: 'Sau những lời giới thiệu rầm rộ, màn kết tạo cảm giác hơi hụt hẫng.' },
        { en: 'fall short of', ipa: '/fɔːl ʃɔːrt ʌv/', vi: 'chưa đạt tới (kỳ vọng, tiêu chuẩn)', example: 'The sound mixing fell short of expectations in the back rows.', exampleVi: 'Phần âm thanh ở các hàng ghế sau chưa đạt tới kỳ vọng.' },
        { en: 'to be fair', ipa: '/tuː biː fer/', vi: 'công bằng mà nói', example: 'To be fair, heavy rain forced the organizers to move indoors last minute.', exampleVi: 'Công bằng mà nói, mưa lớn đã buộc ban tổ chức phải chuyển vào trong nhà vào phút chót.' },
      ],
      patterns: [
        {
          en: 'Admittedly, [the venue was cramped], though [to be fair], [the performers gave it their all].',
          vi: 'Phải thừa nhận là [địa điểm hơi chật], nhưng [công bằng mà nói], [các nghệ sĩ đã diễn hết mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'underwhelming /ˌʌn.dɚˈwel.mɪŋ/',
          ipa: '/ˌʌn.dɚˈwel.mɪŋ/',
          tip: { vi: 'Nhấn âm 3 WELM: un-đờr-WÉL-ming.', en: 'Stress WELM: un-dur-WELM-ing.' },
          example: 'underwhelming · overrated · admittedly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, did the waterfront jazz night live up to the hype?' },
        { speaker: 'B', text: 'Honestly, I found it a bit underwhelming. The ticket was steep, and the sound system fell short of expectations.' },
        { speaker: 'A', text: 'Really? Everyone online was raving about it—maybe it is slightly overrated.' },
        { speaker: 'B', text: 'Admittedly, the opening band was brilliant. To be fair, strong wind off the river probably messed with the microphones.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu hỏi quiz.', en: 'Listen and complete the 2 quiz questions.' },
        { vi: 'Tập nói 1 câu chê nhẹ kết hợp "Admittedly..." và "To be fair...".', en: 'Practice a hedged critique using "Admittedly..." and "To be fair...".' },
      ],
      voicePromptEn: 'Admittedly, the sound quality fell short of expectations, though to be fair, the opening performance was brilliant.',
      voicePromptVi: 'Phải thừa nhận chất lượng âm thanh chưa đạt kỳ vọng, nhưng công bằng mà nói, màn mở đầu rất xuất sắc.',
      nextDayTeaser: { vi: 'Ngày 3: Gợi ý & Khuyên bạn có nên đi trải nghiệm hay không!', en: 'Day 3: Recommending who an experience is—and isn’t—for!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w265d2-q1',
            question: { vi: 'Vì sao người B thấy đêm nhạc jazz hơi hụt hẫng?', en: 'Why did Speaker B find the jazz night underwhelming?' },
            options: ['Expensive ticket and weak sound system', 'It started too early', 'There were no seats at all'],
            correctIndex: 0,
            explanation: { vi: 'Giá vé cao và hệ thống âm thanh chưa đạt kỳ vọng.', en: 'The ticket was steep and the sound system fell short.' },
          },
          {
            id: 'w265d2-q2',
            question: { vi: 'Người B công nhận điểm tích cực hoặc yếu tố khách quan nào?', en: 'What fair concession does Speaker B make?' },
            options: ['The opening band was brilliant despite river wind', 'The food was free', 'The venue was indoors'],
            correctIndex: 0,
            explanation: { vi: 'Ban nhạc mở màn rất hay và gió sông có thể đã ảnh hưởng mic.', en: 'The opening band was brilliant and river wind likely affected the mics.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tailored-recommendations-expectations',
      title: { vi: 'Đưa ra Gợi ý Phù hợp Từng Đối tượng', en: 'Tailoring Recommendations' },
      subtitle: { vi: 'tailored to, worth the splurge, skip, manage expectations', en: 'Advise readers clearly on whether something suits them' },
      goal: {
        vi: 'Biết cách khuyên người khác nên chi tiền (worth the splurge) hay cân nhắc kỹ (manage expectations) tùy sở thích.',
        en: 'Advise others on when something is worth the splurge and how to manage expectations.',
      },
      intro: {
        vi: 'Không có trải nghiệm nào hợp với tất cả mọi người. Một người review giỏi luôn nói rõ: ai sẽ mê mẩn, và ai nên cân nhắc lại!',
        en: 'No cultural event suits everyone. A great reviewer clarifies who will love it and how to manage expectations.',
      },
      vocab: [
        { en: 'worth the splurge', ipa: '/wɜːrθ ðə splɜːrdʒ/', vi: 'đáng đồng tiền bát gạo để chi mạnh tay', example: 'Front-row theater seats are pricey, yet totally worth the splurge for a favorite musical.', exampleVi: 'Ghế hàng đầu nhà hát khá đắt, nhưng hoàn toàn đáng chi cho vở nhạc kịch yêu thích.' },
        { en: 'manage expectations', ipa: '/ˈmæn.ɪdʒ ˌek.spekˈteɪ.ʃənz/', vi: 'giữ kỳ vọng ở mức thực tế', example: 'Go early to manage expectations—the quietest hours are before 9 a.m.', exampleVi: 'Hãy đi sớm để tránh kỳ vọng sai—khung giờ yên tĩnh nhất là trước 9 giờ sáng.' },
        { en: 'tailored to', ipa: '/ˈteɪ.lɚd tuː/', vi: 'được thiết kế riêng phù hợp với', example: 'The workshop is tailored to beginners rather than seasoned painters.', exampleVi: 'Buổi workshop được thiết kế riêng cho người mới hơn là họa sĩ lâu năm.' },
      ],
      patterns: [
        {
          en: 'If you [enjoy interactive storytelling], it is [worth the splurge]; if not, you might want to [skip it].',
          vi: 'Nếu bạn [thích kể chuyện tương tác], nó rất [đáng đồng tiền]; còn không thì bạn có thể [bỏ qua].',
        },
      ],
      pronunciation: [
        {
          sound: 'splurge /splɜːrdʒ/',
          ipa: '/splɜːrdʒ/',
          tip: { vi: 'Cụm phụ âm đầu /spl/ rõ, kết thúc /dʒ/: splớrj.', en: 'Clear /spl/ cluster and /dʒ/ ending: splurj.' },
          example: 'worth the splurge · tailored to · manage expectations',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should I book the VIP backstage pass for the cultural show, or stick to standard seats?' },
        { speaker: 'B', text: 'If you love seeing costume craft up close, it is worth the splurge. Otherwise, standard seats offer a better view of the full stage—just manage expectations about the crowd.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Đưa ra 1 lời khuyên có điều kiện bằng "If you enjoy..., it is worth the splurge".', en: 'Give one conditional recommendation using "worth the splurge".' },
      ],
      voicePromptEn: 'If you appreciate live acoustic music, the intimate venue is worth the splurge; otherwise, manage expectations about the small stage.',
      voicePromptVi: 'Nếu bạn trân trọng nhạc mộc trực tiếp, không gian ấm cúng đó rất đáng chi; nếu không, hãy giữ kỳ vọng thực tế về sân khấu nhỏ.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh hai trải nghiệm văn hóa cùng chủ đề!', en: 'Day 4: Comparing two cultural experiences side by side!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w265d3-q1',
            question: { vi: 'Khi nào vé VIP hậu trường được xem là đáng chi?', en: 'When is the VIP backstage pass worth the splurge?' },
            options: ['If you love seeing costume craft up close', 'If you want a better view of the full stage', 'If you hate crowds'],
            correctIndex: 0,
            explanation: { vi: 'Nếu bạn thích ngắm kỹ nghệ phục trang ở cự ly gần.', en: 'If you love seeing costume craft up close.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'comparing-cultural-experiences',
      title: { vi: 'So sánh Hai Trải nghiệm Văn hóa', en: 'Comparing Cultural Experiences' },
      subtitle: { vi: 'outshine, whereas, comparable, edge out, atmosphere', en: 'Make nuanced side-by-side comparisons at B2 level' },
      goal: {
        vi: 'So sánh hai địa điểm, nhà hàng hoặc sự kiện văn hóa bằng cấu trúc đối chiếu mượt mà ("whereas", "outshine").',
        en: 'Compare two cultural venues or events smoothly using "whereas" and "outshine".',
      },
      intro: {
        vi: 'Khi bạn bè hỏi "Nên đi bảo tàng A hay bảo tàng B?", khả năng so sánh có sắc thái giúp câu trả lời của bạn cực kỳ đáng tin cậy.',
        en: 'When friends ask whether to pick Venue A or Venue B, nuanced side-by-side comparisons make your advice genuinely useful.',
      },
      vocab: [
        { en: 'whereas', ipa: '/ˌwerˈæz/', vi: 'trong khi đó (dùng đối chiếu hai vế)', example: 'The main gallery focuses on royal history, whereas the annex highlights street life.', exampleVi: 'Khu chính tập trung vào lịch sử cung đình, trong khi khu phụ làm nổi bật đời sống phố phường.' },
        { en: 'outshine', ipa: '/ˌaʊtˈʃaɪn/', vi: 'vượt trội, tỏa sáng hơn hẳn', example: 'The small neighborhood café outshone the famous chain on both flavor and warmth.', exampleVi: 'Quán cà phê nhỏ trong hẻm vượt trội hơn hẳn chuỗi nổi tiếng cả về hương vị lẫn sự ấm cúng.' },
        { en: 'comparable', ipa: '/ˈkɑːm.pɚ.ə.bəl/', vi: 'tương đương nhau, có thể sánh ngang', example: 'Both tours are comparable in price, though the evening walk feels more atmospheric.', exampleVi: 'Cả hai tour có mức giá tương đương, dù chuyến đi bộ buổi tối giàu không khí hơn.' },
      ],
      patterns: [
        {
          en: 'While both are [comparable in price], [Option A] [outshines Option B] in terms of [atmosphere], whereas [Option B] [is better for families].',
          vi: 'Dù cả hai [tương đương về giá], [Lựa chọn A] [vượt trội hơn B] về [bầu không khí], trong khi [B] [phù hợp hơn cho gia đình].',
        },
      ],
      pronunciation: [
        {
          sound: 'comparable /ˈkɑːm.pɚ.ə.bəl/',
          ipa: '/ˈkɑːm.pɚ.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu KOM: KÓM-pờ-rờ-bồl.', en: 'Stress KOM: KOM-pur-uh-buhl.' },
          example: 'comparable · whereas · outshine',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should I visit the big national museum or the smaller folk craft center?' },
        { speaker: 'B', text: 'They are comparable in ticket price, yet very different. The national museum outshines the center on rare artifacts, whereas the craft center offers hands-on workshops.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ngắn và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'So sánh 2 địa điểm văn hóa hoặc quán ăn bạn biết bằng "whereas".', en: 'Compare two cultural venues or eateries you know using "whereas".' },
      ],
      voicePromptEn: 'Both venues are comparable in price; the folk center outshines the big museum on hands-on warmth, whereas the museum has rarer artifacts.',
      voicePromptVi: 'Cả hai nơi có giá vé tương đương; trung tâm thủ công vượt trội về sự gần gũi tương tác, trong khi bảo tàng lớn có nhiều hiện vật quý hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút review trọn vẹn một trải nghiệm văn hóa!', en: 'Day 5: 2-minute complete cultural review!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w265d4-q1',
            question: { vi: 'Bảo tàng quốc gia vượt trội hơn trung tâm thủ công ở điểm nào?', en: 'Where does the national museum outshine the folk craft center?' },
            options: ['Rare artifacts', 'Hands-on workshops', 'Cheaper coffee'],
            correctIndex: 0,
            explanation: { vi: 'Vượt trội về các hiện vật quý hiếm.', en: 'It outshines the center on rare artifacts.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week265-cultural-review-monologue',
      title: { vi: 'Tổng hợp: Bài Review Văn hóa 2 Phút', en: 'Synthesis: 2-Minute Cultural Review' },
      subtitle: { vi: 'Kỳ vọng → Điểm nhấn → Điểm trừ khéo léo → Kết luận', en: 'Expectations → Highlight → Hedged Drawback → Verdict' },
      goal: {
        vi: 'Trình bày bài review hoàn chỉnh trong 90–120 giây về một buổi diễn, triển lãm, phim hoặc tour ẩm thực.',
        en: 'Deliver a 90–120 second balanced review of a show, exhibition, film, or food tour.',
      },
      intro: {
        vi: 'Hãy kết hợp toàn bộ cấu trúc Tuần 265 thành một bài review chuyên nghiệp như trên tạp chí văn hóa!',
        en: 'Combine Week 265 tools into a magazine-worthy spoken review!',
      },
      vocab: [
        { en: 'well-paced', ipa: '/ˌwelˈpeɪst/', vi: 'nhịp độ vừa vặn, không bị lê thê hay vội vàng', example: 'The ninety-minute tour felt well-paced from start to finish.', exampleVi: 'Chuyến tham quan 90 phút có nhịp độ rất vừa vặn từ đầu đến cuối.' },
      ],
      patterns: [
        {
          en: 'All in all, [this experience] [lived up to the hype], and my verdict is that [it is well worth the splurge].',
          vi: 'Tựu trung lại, [trải nghiệm này] [xứng đáng với kỳ vọng], và kết luận của tôi là [nó hoàn toàn đáng đồng tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'verdict · underwhelming · comparable',
          ipa: '/ˈvɜːr.dɪkt · ˌʌn.dɚˈwel.mɪŋ · ˈkɑːm.pɚ.ə.bəl/',
          tip: { vi: 'Giữ nhịp nói tự tin, ngắt nghỉ rõ giữa 4 phần review.', en: 'Pause clearly between the 4 review sections.' },
          example: 'verdict · underwhelming · comparable',
        },
      ],
      audioLines: [
        'Last weekend I attended an evening lantern-making workshop and courtyard concert, and overall, it lived up to the hype.',
        'The undeniable highlight was learning traditional bamboo framing from a third-generation artisan before the live folk music began.',
        'Admittedly, the seating area felt a little cramped, and the snack stall fell slightly short of expectations.',
        'To be fair, the organizers kept the two-hour program well-paced and welcoming.',
        'While it caters especially to slow-travel fans and families, anyone curious about local craft will enjoy it—my verdict is that it is well worth the splurge.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nhận diện đủ 4 phần của bài review.', en: 'Listen twice and spot all 4 parts of the review.' },
        { vi: 'Thu âm bài review 90 giây về một trải nghiệm văn hóa bạn từng tham gia.', en: 'Record a 90-second review of a cultural experience you attended.' },
      ],
      voicePromptEn: 'While the seating was a minor drawback, the well-paced workshop lived up to the hype and is well worth the splurge.',
      voicePromptVi: 'Dù chỗ ngồi hơi chật là điểm trừ nhỏ, buổi workshop nhịp độ vừa vặn đã xứng đáng với kỳ vọng và rất đáng chi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về review văn hóa!', en: 'Day 6: Speed Drill on reviewing cultural experiences!' },
    },
    {
      dayNumber: 6,
      slug: 'week265-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đánh giá Trải nghiệm', en: 'Speed Drill: Cultural Reviews' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây', en: 'Balanced B2 replies in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với ngôn ngữ đánh giá cân bằng, giảm nhẹ lời chê và so sánh trải nghiệm.',
        en: 'Respond swiftly using balanced review language, hedging, and comparisons.',
      },
      intro: {
        vi: 'Luyện phản xạ với "live up to the hype", "drawback", "admittedly", "worth the splurge", "whereas".',
        en: 'Drill "live up to the hype", "drawback", "admittedly", "worth the splurge", and "whereas".',
      },
      vocab: [
        { en: 'mixed feelings', ipa: '/mɪkst ˈfiː.lɪŋz/', vi: 'cảm xúc lẫn lộn (vừa thích vừa tiếc)', example: 'I left the play with mixed feelings—great acting, weak ending.', exampleVi: 'Tôi rời rạp kịch với cảm xúc lẫn lộn—diễn xuất hay, cái kết yếu.' },
      ],
      patterns: [
        {
          en: 'I have [mixed feelings] because [the highlight was brilliant], whereas [the pacing dragged].',
          vi: 'Tôi có [cảm xúc lẫn lộn] vì [điểm nhấn rất xuất sắc], trong khi [nhịp độ lại hơi lê thê].',
        },
      ],
      pronunciation: [
        {
          sound: 'overrated · splurge · verdict',
          ipa: '/ˌoʊ.vɚˈreɪ.t̬ɪd · splɜːrdʒ · ˈvɜːr.dɪkt/',
          tip: { vi: 'Phát âm rõ cụm /spl/ ở "splurge".', en: 'Articulate /spl/ cleanly in "splurge".' },
          example: 'overrated · splurge · verdict',
        },
      ],
      audioLines: [
        'Did it live up to the hype? Mostly yes—the live music was a highlight, despite one minor drawback!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Admittedly, I had mixed feelings at first, yet the final acoustic set outshone every minor drawback.',
      voicePromptVi: 'Phải thừa nhận ban đầu tôi hơi lẫn lộn, nhưng phần nhạc mộc cuối cùng đã vượt qua mọi điểm trừ nhỏ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai làm khách mời podcast review văn hóa!', en: 'Day 7: Cultural review podcast guest role-play!' },
      speedDrill: [
        {
          id: 'w265-sd1',
          questionEn: 'Did the famous festival you visited live up to the hype?',
          questionVi: 'Lễ hội nổi tiếng bạn đi có xứng đáng với lời đồn không?',
          responseSeconds: 6,
          modelAnswerEn: 'Yes, the street performances were a real highlight, even though the crowds were a minor drawback.',
          hintVi: 'Dùng "highlight" và "drawback".',
        },
        {
          id: 'w265-sd2',
          questionEn: 'How do you soften criticism in a fair review?',
          questionVi: 'Bạn làm sao để giảm nhẹ lời chê trong một bài đánh giá công bằng?',
          responseSeconds: 6,
          modelAnswerEn: 'Use phrases like "admittedly" or "to be fair" before mentioning what fell short.',
          hintVi: 'Dùng "admittedly", "to be fair", "fell short".',
        },
        {
          id: 'w265-sd3',
          questionEn: 'When is a cultural ticket worth the splurge?',
          questionVi: 'Khi nào một tấm vé trải nghiệm văn hóa đáng để chi mạnh tay?',
          responseSeconds: 5,
          modelAnswerEn: 'When it offers rare access or live artistry that caters directly to your passion.',
          hintVi: 'Dùng "cater to" hoặc "worth the splurge".',
        },
        {
          id: 'w265-sd4',
          questionEn: 'How do you compare a big museum with a small local gallery?',
          questionVi: 'Bạn so sánh một bảo tàng lớn với phòng tranh địa phương nhỏ thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'The big museum has rare artifacts, whereas the small gallery outshines it in intimacy.',
          hintVi: 'Dùng "whereas" và "outshine".',
        },
        {
          id: 'w265-sd5',
          questionEn: 'What makes a cultural review genuinely helpful to readers?',
          questionVi: 'Điều gì khiến một bài review văn hóa thực sự hữu ích cho người đọc?',
          responseSeconds: 5,
          modelAnswerEn: 'Managing expectations clearly and stating who the experience is tailored to.',
          hintVi: 'Dùng "manage expectations" và "tailored to".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week265-roleplay',
      title: { vi: 'Nhập vai: Khách mời Podcast Review Văn hóa', en: 'Role-Play: Cultural Review Podcast Guest' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng host podcast Tasha', en: '8-turn podcast interview with host Tasha' },
      goal: {
        vi: 'Trình bày nhận xét cân bằng về một sự kiện văn hóa vừa tham gia, biết khen – chê khéo và kết luận rõ ràng.',
        en: 'Deliver a balanced, engaging spoken review on a cultural podcast.',
      },
      intro: {
        vi: 'Tasha mời bạn lên podcast cuối tuần để review một lễ hội văn hóa & nghệ thuật bạn vừa trải nghiệm. Hãy nói tự nhiên, khách quan và đầy sức thuyết phục!',
        en: 'Tasha invited you onto her weekend podcast to review a recent arts and food festival. Keep your critique balanced and vivid!',
      },
      vocab: [
        { en: 'standout moment', ipa: '/ˈstænd.aʊt ˈmoʊ.mənt/', vi: 'khoảnh khắc nổi bật nhất', example: 'The puppet show was the standout moment for kids and adults alike.', exampleVi: 'Màn múa rối là khoảnh khắc nổi bật nhất cho cả trẻ em lẫn người lớn.' },
      ],
      patterns: [
        {
          en: 'My final verdict is that [it is well worth the splurge], provided you [manage expectations about the weekend crowds].',
          vi: 'Kết luận của tôi là [nó rất đáng chi], miễn là bạn [giữ kỳ vọng thực tế về lượng khách cuối tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'underwhelming · whereas · verdict',
          ipa: '/ˌʌn.dɚˈwel.mɪŋ · ˌwerˈæz · ˈvɜːr.dɪkt/',
          tip: { vi: 'Giữ giọng nói truyền cảm, tự tin như trên sóng podcast.', en: 'Project a warm, confident podcast-guest voice.' },
          example: 'underwhelming · whereas · verdict',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to Weekend Culture! Tell our listeners—did the riverside arts festival live up to the hype?' },
        { speaker: 'B', text: 'Mostly yes! The lantern courtyard was an undeniable highlight, though the sound quality fell a bit short in the main tent.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Tasha và tự chấm điểm.', en: 'Complete the 8-turn role-play with Tasha and self-rate.' },
      ],
      voicePromptEn: 'Admittedly, the food lines were a drawback, yet the well-paced evening concert outshone everything else—so my verdict is a strong yes.',
      voicePromptVi: 'Phải thừa nhận hàng chờ đồ ăn là điểm trừ, nhưng đêm nhạc nhịp độ vừa vặn đã tỏa sáng hơn tất cả—nên kết luận của tôi là rất đáng đi.',
      nextDayTeaser: { vi: 'Tuần 266: Checkpoint 24 · Ôn tập tổng hợp Tuần 257–265!', en: 'Week 266: Checkpoint 24 · Comprehensive Review of Weeks 257–265!' },
      rolePlay: {
        scenario: { vi: 'Tham gia phỏng vấn trên podcast văn hóa cuối tuần cùng host Tasha.', en: 'Weekend cultural review podcast interview with host Tasha.' },
        partnerName: 'Tasha',
        learnerRole: 'Khách mời phê bình văn hóa (Podcast guest)',
        lines: [
          { speaker: 'partner', en: 'Welcome back to Culture Pulse! You just got back from the Riverside Arts & Food Festival. Did it live up to the hype?', vi: 'Chào mừng trở lại với Culture Pulse! Bạn vừa đi Lễ hội Nghệ thuật & Ẩm thực Bờ Sông về. Nó có xứng đáng với lời đồn không?' },
          { speaker: 'learner', en: 'Thanks, Tasha! Overall, yes—it definitely lived up to the hype, especially the evening folk-fusion concert, which was the undeniable highlight.', vi: 'Cảm ơn Tasha! Nhìn chung là có—lễ hội thực sự xứng đáng với kỳ vọng, nhất là đêm nhạc dân gian đương đại, đúng là điểm nhấn không thể chối cãi.', hint: { vi: 'Dùng "lived up to the hype" và "highlight".', en: 'Use "lived up to the hype" and "highlight".' } },
          { speaker: 'partner', en: 'Awesome! Was there anything that felt underwhelming or fell short of expectations?', vi: 'Tuyệt quá! Có điều gì khiến bạn thấy hơi hụt hẫng hoặc chưa đạt kỳ vọng không?' },
          { speaker: 'learner', en: 'Admittedly, the daytime craft market was a bit cramped, and the sound mixing fell slightly short during the opening speech—though to be fair, it was windy.', vi: 'Phải thừa nhận khu chợ thủ công ban ngày hơi chật, và âm thanh lúc khai mạc chưa đạt kỳ vọng lắm—nhưng công bằng mà nói thì hôm đó trời khá gió.', hint: { vi: 'Dùng "Admittedly", "fell short", "to be fair".', en: 'Hedge fairly using "Admittedly" and "to be fair".' } },
          { speaker: 'partner', en: 'Fair enough! How did it compare to last year’s city museum night?', vi: 'Hợp lý đấy! So với Đêm Bảo tàng thành phố năm ngoái thì thế nào?' },
          { speaker: 'learner', en: 'They are comparable in price, yet the festival outshone the museum night on live energy, whereas the museum night was better tailored to quiet history buffs.', vi: 'Giá vé tương đương nhau, nhưng lễ hội vượt trội về năng lượng trực tiếp, trong khi Đêm Bảo tàng lại hợp hơn với người thích lịch sử yên tĩnh.', hint: { vi: 'Dùng "comparable", "outshone", "whereas", "tailored to".', en: 'Compare both using "comparable", "outshone", and "whereas".' } },
          { speaker: 'partner', en: 'Great distinction. So for listeners thinking of going next year, what is your final verdict?', vi: 'Phân biệt rất hay. Vậy với thính giả đang tính đi vào năm sau, kết luận cuối cùng của bạn là gì?' },
          { speaker: 'learner', en: 'My verdict is that it is well worth the splurge—just go early to manage expectations about the food queues!', vi: 'Kết luận của mình là rất đáng đồng tiền—chỉ cần đi sớm một chút để tránh kỳ vọng sai về hàng chờ đồ ăn thôi!', hint: { vi: 'Chốt bằng "verdict", "worth the splurge", "manage expectations".', en: 'Close with "verdict", "worth the splurge", and "manage expectations".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w265-c1', label: { vi: 'Cấu trúc review cân bằng & dùng từ B2 chuẩn', en: 'Balanced review structure & B2 vocabulary' }, description: { vi: 'Dùng tự nhiên "live up to the hype", "highlight", "drawback", "verdict", "worth the splurge".', en: 'Used target evaluative and hedging phrases accurately.' }, maxPoints: 5 },
        { id: 'w265-c2', label: { vi: 'Giảm nhẹ lời chê & so sánh sắc nét', en: 'Polite hedging & clear comparisons' }, description: { vi: 'Biết dùng "admittedly", "to be fair", "whereas", "outshine".', en: 'Softened criticism fairly and contrasted experiences clearly.' }, maxPoints: 5 },
        { id: 'w265-c3', label: { vi: 'Phát âm rõ & phong thái khách mời tự tin', en: 'Clear stress & confident podcast tone' }, description: { vi: 'Phát âm chuẩn "verdict", "comparable", "splurge".', en: 'Accurate stress and engaging delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_266 = buildWeekLessons({
  weekNumber: 266,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 24 · Ôn tập Tuần 257–265',
  weekTitleEn: 'Checkpoint 24 · Weeks 257–265 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint24-film-lit-photo',
      title: { vi: 'Ôn tập 1: Điện ảnh, Văn học & Nhiếp ảnh', en: 'Review 1: Film, Literature & Photography' },
      subtitle: { vi: 'cinematography, ambiguity, morally gray, candid, decisive moment', en: 'Consolidate storytelling vocabulary across visual and written arts' },
      goal: {
        vi: 'Hệ thống lại các thuật ngữ kể chuyện xuyên suốt điện ảnh, văn học và nhiếp ảnh ở cấp độ B2.',
        en: 'Consolidate storytelling vocabulary across film, fiction, and photography at B2 level.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 24! Tuần 266 tổng hợp toàn bộ Module 9 (Tuần 257–265). Ngày 1 kết nối ba nghệ thuật kể chuyện: Điện ảnh, Văn học và Nhiếp ảnh.',
        en: 'Welcome to Checkpoint 24! Week 266 consolidates Module 9 (Weeks 257–265). Day 1 links three storytelling arts: film, literature, and photography.',
      },
      vocab: [
        { en: 'visual storytelling', ipa: '/ˈvɪʒ.u.əl ˈstɔːr.iˌtel.ɪŋ/', vi: 'nghệ thuật kể chuyện bằng hình ảnh', example: 'Film and photography both rely on visual storytelling to convey subtext.', exampleVi: 'Cả điện ảnh và nhiếp ảnh đều dựa vào kể chuyện bằng hình ảnh để truyền tải hàm ý.' },
        { en: 'subtext', ipa: '/ˈsʌb.tekst/', vi: 'hàm ý ẩn sau lời thoại hoặc hình ảnh', example: 'Whether in prose or cinema, subtext rewards attentive audiences.', exampleVi: 'Dù trong văn xuôi hay điện ảnh, hàm ý ngầm luôn tưởng thưởng cho khán giả tinh ý.' },
        { en: 'ambiguity', ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/', vi: 'tính đa nghĩa, gợi mở', example: 'Leaving room for ambiguity invites readers and viewers to interpret meaning.', exampleVi: 'Chừa khoảng trống cho sự đa nghĩa mời gọi người đọc và người xem tự diễn giải.' },
        { en: 'candid', ipa: '/ˈkæn.dɪd/', vi: 'chân thật, không dàn dựng', example: 'A candid street portrait can carry as much emotion as a whole chapter.', exampleVi: 'Một bức chân dung đường phố tự nhiên có thể chứa đựng nhiều cảm xúc như cả một chương truyện.' },
      ],
      patterns: [
        {
          en: 'Across [film, literature, and photography], what makes a story [resonate] is [honest subtext] rather than [flashy clichés].',
          vi: 'Xuyên suốt [điện ảnh, văn học và nhiếp ảnh], điều khiến câu chuyện [chạm cảm xúc] là [hàm ý chân thật] hơn là [mô-típ sáo mòn].',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography · protagonist · composition',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi · proʊˈtæɡ.ə.nɪst · ˌkɑːm.pəˈzɪʃ.ən/',
          tip: { vi: 'Kiểm tra lại trọng âm ba từ dài chủ chốt của Module 9.', en: 'Verify primary stress on these three key Module 9 terms.' },
          example: 'cinematography · protagonist · composition',
        },
      ],
      audioLines: [
        'Great stories speak across mediums, whether through understated cinematography, sharp literary prose, or a candid photograph.',
        'When a morally gray protagonist or an ambiguous ending refuses easy clichés, we stay engaged long afterward.',
        'Similarly, a single decisive moment in a photo essay can capture the same human empathy as a two-hour drama.',
        'At B2 level, noticing pacing, framing, and subtext lets you explain why art moves you.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng hợp và rà soát lại trọng âm các từ dài.', en: 'Listen to the 4 synthesis lines and check word stress.' },
        { vi: 'Nói 3 câu liên kết một bộ phim, cuốn sách hoặc bức ảnh bạn thích.', en: 'Record 3 sentences connecting a film, book, or photo you admire.' },
      ],
      voicePromptEn: 'Whether through understated cinematography, morally gray prose, or candid framing, great storytelling relies on honest subtext.',
      voicePromptVi: 'Dù qua quay phim tinh tế, văn phong vùng xám hay khung hình tự nhiên, nghệ thuật kể chuyện đỉnh cao đều dựa vào hàm ý chân thật.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Kiến trúc, Bảo tàng & Du lịch chậm!', en: 'Day 2: Architecture, Museums & Slow Travel review!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint24-place-museums-travel',
      title: { vi: 'Ôn tập 2: Không gian, Bảo tàng & Du lịch chậm', en: 'Review 2: Place, Museums & Slow Travel' },
      subtitle: { vi: 'sense of place, adaptive reuse, curate, oral history, off the beaten path', en: 'Connect heritage spaces with mindful travel' },
      goal: {
        vi: 'Nghe hiểu và kết nối chủ đề kiến trúc bản địa, giám tuyển bảo tàng và du lịch chậm có trách nhiệm.',
        en: 'Connect vernacular architecture, museum curation, and responsible slow travel.',
      },
      intro: {
        vi: 'Ngày 2 ôn tập nhóm chủ đề Không gian & Di sản: làm sao để thành phố giữ được hồn cốt, bảo tàng kể lịch sử sống động và du khách đi chậm mà tôn trọng cộng đồng.',
        en: 'Day 2 reviews Space & Heritage: keeping cities authentic, curating living history, and traveling mindfully.',
      },
      vocab: [
        { en: 'sense of place', ipa: '/sens əv pleɪs/', vi: 'bản sắc không gian', example: 'Historic facades and walkable courtyards protect a town’s sense of place.', exampleVi: 'Mặt tiền lịch sử và sân đi bộ bảo vệ bản sắc không gian của thị trấn.' },
        { en: 'adaptive reuse', ipa: '/əˈdæp.tɪv riːˈjuːs/', vi: 'tái sử dụng thích ứng công trình cũ', example: 'Adaptive reuse turns old factories into vibrant community hubs.', exampleVi: 'Tái sử dụng thích ứng biến nhà máy cũ thành không gian cộng đồng sôi động.' },
        { en: 'provenance', ipa: '/ˈprɑː.və.nəns/', vi: 'nguồn gốc xuất xứ hiện vật', example: 'Clear provenance notes build trust in public museums.', exampleVi: 'Ghi chú nguồn gốc rõ ràng tạo niềm tin nơi bảo tàng công lập.' },
        { en: 'cultural immersion', ipa: '/ˈkʌl.tʃɚ.əl ɪˈmɜːr.ʒən/', vi: 'sự hòa nhập sâu vào văn hóa', example: 'Slow travel in the off-season invites genuine cultural immersion.', exampleVi: 'Du lịch chậm vào mùa thấp điểm mở ra sự hòa nhập văn hóa chân thực.' },
      ],
      patterns: [
        {
          en: 'When cities invest in [adaptive reuse] and [accessible public history], both [locals] and [mindful travelers] benefit.',
          vi: 'Khi thành phố đầu tư vào [tái sử dụng thích ứng] và [lịch sử cộng đồng dễ tiếp cận], cả [người dân] lẫn [du khách có ý thức] đều hưởng lợi.',
        },
      ],
      pronunciation: [
        {
          sound: 'facade · provenance · immersion',
          ipa: '/fəˈsɑːd · ˈprɑː.və.nəns · ɪˈmɜːr.ʒən/',
          tip: { vi: 'Ôn chuẩn âm /s/ trong "facade" và /ʒ/ trong "immersion".', en: 'Keep /s/ in "facade" and /ʒ/ in "immersion".' },
          example: 'facade · provenance · immersion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What makes a city memorable when you visit during the off-season?' },
        { speaker: 'B', text: 'For me, it is exploring off the beaten path—seeing adaptive reuse in old neighborhoods and visiting small museums with oral history exhibits.' },
        { speaker: 'A', text: 'Totally! Staying in human-scale districts preserves their sense of place and avoids the strain of overtourism.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và làm bài quiz 3 câu.', en: 'Listen to the review dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu kết nối kiến trúc bảo tồn và du lịch chậm.', en: 'Say 2 sentences linking heritage architecture and slow travel.' },
      ],
      voicePromptEn: 'Adaptive reuse and accessible oral history exhibits preserve a city’s sense of place for locals and slow travelers alike.',
      voicePromptVi: 'Tái sử dụng thích ứng và triển lãm lịch sử truyền miệng dễ tiếp cận giúp bảo tồn bản sắc không gian cho cả người dân lẫn du khách chậm.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Ẩm thực, Âm nhạc & Nghệ thuật Review!', en: 'Day 3: Food Culture, Music & Cultural Reviews!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung ôn tập.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w266d2-q1',
            question: { vi: 'Người B thích trải nghiệm gì khi đi du lịch mùa thấp điểm?', en: 'What does Speaker B enjoy when visiting in the off-season?' },
            options: ['Exploring off the beaten path and small oral-history museums', 'Rushing through crowded malls', 'Taking taxis everywhere'],
            correctIndex: 0,
            explanation: { vi: 'Khám phá nơi ít khách du lịch và bảo tàng nhỏ có lịch sử truyền miệng.', en: 'Exploring off the beaten path and oral history exhibits.' },
          },
          {
            id: 'w266d2-q2',
            question: { vi: 'Lợi ích của việc ở các khu phố tỷ lệ vừa tầm người (human-scale) là gì?', en: 'What is the benefit of staying in human-scale districts?' },
            options: ['It preserves sense of place and avoids overtourism strain', 'It increases traffic', 'It replaces old facades'],
            correctIndex: 0,
            explanation: { vi: 'Bảo vệ bản sắc không gian và giảm áp lực quá tải du lịch.', en: 'It preserves sense of place and avoids overtourism strain.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint24-food-music-reviews',
      title: { vi: 'Ôn tập 3: Ẩm thực, Âm nhạc & Kỹ năng Đánh giá', en: 'Review 3: Food, Music & Critical Reviews' },
      subtitle: { vi: 'culinary heritage, folk tradition, bittersweet, live up to the hype, verdict', en: 'Integrate sensory language and balanced evaluation' },
      goal: {
        vi: 'Kết hợp từ vựng cảm quan (ẩm thực, âm nhạc) với ngôn ngữ đánh giá cân bằng (hedging & verdict).',
        en: 'Blend sensory food/music vocabulary with balanced review and hedging language.',
      },
      intro: {
        vi: 'Ngày 3 ôn tập Ẩm thực, Âm nhạc và cách đưa ra một bài Review thuyết phục: miêu tả giác quan sống động đi kèm nhận xét công bằng.',
        en: 'Day 3 brings together food, music, and review skills—vivid sensory detail paired with fair judgment.',
      },
      vocab: [
        { en: 'culinary heritage', ipa: '/ˈkʌl.ə.ner.i ˈher.ɪ.t̬ɪdʒ/', vi: 'di sản ẩm thực', example: 'Communal street food keeps culinary heritage vibrant.', exampleVi: 'Ẩm thực đường phố quây quần giữ cho di sản ẩm thực luôn sống động.' },
        { en: 'bittersweet', ipa: '/ˌbɪt̬.ɚˈswiːt/', vi: 'vừa ngọt ngào vừa man mác buồn', example: 'The folk-inspired ballad evoked a bittersweet nostalgia.', exampleVi: 'Bản ballad mang âm hưởng dân gian gợi nỗi hoài niệm bâng khuâng.' },
        { en: 'live up to the hype', ipa: '/lɪv ʌp tuː ðə haɪp/', vi: 'xứng đáng với kỳ vọng', example: 'The acoustic concert truly lived up to the hype.', exampleVi: 'Buổi hòa nhạc mộc thực sự xứng đáng với lời đồn.' },
        { en: 'admittedly', ipa: '/ədˈmɪt̬.ɪd.li/', vi: 'phải thừa nhận rằng (dùng khi nhượng bộ)', example: 'Admittedly, the venue was small, yet the sound was crystal clear.', exampleVi: 'Phải thừa nhận địa điểm hơi nhỏ, nhưng âm thanh lại trong vắt.' },
      ],
      patterns: [
        {
          en: 'Admittedly, [the portion was modest], yet [the aromatic broth and tender texture] [outshone everything else].',
          vi: 'Phải thừa nhận [suất ăn hơi ít], nhưng [nước dùng thơm nồng và độ mềm của thịt] [vượt trội hơn tất cả].',
        },
      ],
      pronunciation: [
        {
          sound: 'culinary · poignant · verdict',
          ipa: '/ˈkʌl.ə.ner.i · ˈpɔɪn.jənt · ˈvɜːr.dɪkt/',
          tip: { vi: 'Ôn lại âm /ʌ/ trong "culinary" và g câm trong "poignant".', en: 'Review /ʌ/ in "culinary" and silent g in "poignant".' },
          example: 'culinary · poignant · verdict',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'That folk-fusion dinner theater sounded amazing—did it live up to the hype?' },
        { speaker: 'B', text: 'It did! The aromatic dishes celebrated local culinary heritage, and the live arrangement gave me goosebumps.' },
        { speaker: 'A', text: 'Any drawbacks at all?' },
        { speaker: 'B', text: 'Admittedly, it was pricey, yet my verdict is that the whole evening was worth the splurge.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu review một món ăn hoặc buổi nhạc bạn thích gần đây.', en: 'Give a 2-sentence review of a dish or concert you enjoyed.' },
      ],
      voicePromptEn: 'Admittedly, the evening was pricey, yet the aromatic dishes and poignant folk arrangement made it worth the splurge.',
      voicePromptVi: 'Phải thừa nhận buổi tối đó hơi đắt, nhưng món ăn thơm nồng và bản phối dân gian sâu sắc khiến nó hoàn toàn đáng chi.',
      nextDayTeaser: { vi: 'Ngày 4: Thử thách nối kết đa chủ đề (Cross-Topic Synthesis)!', en: 'Day 4: Cross-topic listening & critical thinking!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w266d3-q1',
            question: { vi: 'Hai điểm sáng của buổi tối ẩm thực – âm nhạc là gì?', en: 'What were the two highlights of the dinner theater?' },
            options: ['Aromatic culinary heritage dishes and goosebump-inducing live music', 'Free parking and short lines', 'Silent dining in the dark'],
            correctIndex: 0,
            explanation: { vi: 'Các món ăn thơm đậm di sản ẩm thực và bản phối nhạc trực tiếp gây nổi da gà.', en: 'Aromatic heritage dishes and the live arrangement.' },
          },
          {
            id: 'w266d3-q2',
            question: { vi: 'Điểm trừ duy nhất được thừa nhận là gì và kết luận ra sao?', en: 'What drawback was admitted and what was the final verdict?' },
            options: ['Pricey, yet still worth the splurge', 'Too noisy and not worth going', 'Cold food and canceled band'],
            correctIndex: 0,
            explanation: { vi: 'Hơi đắt nhưng kết luận vẫn rất đáng đồng tiền.', en: 'Admittedly pricey, yet still worth the splurge.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint24-cross-topic-persuasion',
      title: { vi: 'Ôn tập 4: Kết nối Đa chủ đề & Lập luận B2', en: 'Review 4: Cross-Topic Persuasion' },
      subtitle: { vi: 'Not only..., while..., whereas..., to be fair', en: 'Master B2 connectors across all Module 9 themes' },
      goal: {
        vi: 'Sử dụng nhuần nhuyễn các cấu trúc nối câu B2 (đảo ngữ, nhượng bộ, đối chiếu) để bàn luận mọi chủ đề văn hóa.',
        en: 'Use B2 inversion, concession, and contrast structures fluently across cultural topics.',
      },
      intro: {
        vi: 'Ngày 4 rèn độ mượt của câu: ghép từ vựng từ nhiều tuần khác nhau vào các cấu trúc câu B2 đắt giá.',
        en: 'Day 4 sharpens sentence fluency by pairing vocabulary from multiple weeks with high-value B2 grammar.',
      },
      vocab: [
        { en: 'cultural vitality', ipa: '/ˈkʌl.tʃɚ.əl vaɪˈtæl.ə.t̬i/', vi: 'sức sống văn hóa', example: 'Independent cinemas, street markets, and local bands sustain a city’s cultural vitality.', exampleVi: 'Rạp phim độc lập, chợ đường phố và ban nhạc địa phương nuôi dưỡng sức sống văn hóa đô thị.' },
        { en: 'nuanced', ipa: '/ˈnuː.ɑːnst/', vi: 'tinh tế, có chiều sâu nhiều sắc thái', example: 'A nuanced critique looks beyond surface-level trends.', exampleVi: 'Một bài phê bình có chiều sâu nhìn xa hơn những trào lưu bề nổi.' },
      ],
      patterns: [
        {
          en: 'Not only does [slow travel] support [local livelihoods], but it also [deepens our empathy].',
          vi: '[Du lịch chậm] không chỉ hỗ trợ [sinh kế địa phương], mà còn [bồi đắp sự thấu cảm của chúng ta].',
        },
        {
          en: 'While [algorithms] favor [fleeting trends], [authentic storytelling] endures [in the long run].',
          vi: 'Trong khi [thuật toán] ưu ái [trào lưu chóng qua], [nghệ thuật kể chuyện chân thật] trường tồn [về lâu dài].',
        },
      ],
      pronunciation: [
        {
          sound: 'vitality /vaɪˈtæl.ə.t̬i/',
          ipa: '/vaɪˈtæl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 TAL: vai-TÁL-ờ-đi.', en: 'Stress TAL: vye-TAL-uh-tee.' },
          example: 'vitality · nuanced · whereas',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If you had to explain what keeps a city’s cultural vitality alive, what would you point to?' },
        { speaker: 'B', text: 'It is the mix—human-scale streets, street vendors preserving culinary heritage, and independent artists who value integrity over algorithms.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Tạo 2 câu B2 dùng "Not only does..." và "While...".', en: 'Produce two B2 sentences using "Not only does..." and "While...".' },
      ],
      voicePromptEn: 'Not only does slow travel protect cultural vitality, but it also gives us a nuanced perspective on everyday heritage.',
      voicePromptVi: 'Du lịch chậm không chỉ bảo vệ sức sống văn hóa mà còn mang lại cho ta góc nhìn tinh tế về di sản đời thường.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói Checkpoint 24 dài 2 phút tổng kết Module 9!', en: 'Day 5: 2-minute Checkpoint 24 synthesis talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w266d4-q1',
            question: { vi: 'Theo người B, những yếu tố nào giữ sức sống văn hóa cho thành phố?', en: 'According to Speaker B, what sustains a city’s cultural vitality?' },
            options: ['Human-scale streets, street vendors, and independent artists', 'Identical glass malls', 'Strict curfews'],
            correctIndex: 0,
            explanation: { vi: 'Phố vừa tầm người, hàng quán giữ di sản ẩm thực và nghệ sĩ độc lập.', en: 'Human-scale streets, street vendors, and artists valuing integrity.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint24-final-monologue',
      title: { vi: 'Tổng hợp Checkpoint: Chân dung Một Thành phố Văn hóa', en: 'Checkpoint Synthesis: Portrait of a Cultural City' },
      subtitle: { vi: 'Bài nói 2 phút kết nối cả 9 tuần Module 9', en: '2-minute talk weaving together all 9 weeks of Module 9' },
      goal: {
        vi: 'Trình bày bài nói 2 phút hoàn chỉnh về điều khiến một thành phố hoặc trải nghiệm văn hóa thực sự đáng nhớ.',
        en: 'Deliver a polished 2-minute talk on what makes a city or cultural experience unforgettable.',
      },
      intro: {
        vi: 'Đây là bài kiểm tra nói tổng hợp của Module 9! Hãy tưởng tượng bạn giới thiệu một thành phố giàu bản sắc qua 4 lăng kính: kiến trúc & du lịch chậm, ẩm thực & âm nhạc, bảo tàng/nghệ thuật kể chuyện, và kết luận đánh giá.',
        en: 'Your Module 9 speaking milestone! Paint a 2-minute portrait of a cultural city through architecture, food/music, storytelling arts, and a final verdict.',
      },
      vocab: [
        { en: 'lasting impression', ipa: '/ˈlæs.tɪŋ ɪmˈpreʃ.ən/', vi: 'ấn tượng sâu đậm, khó phai', example: 'The coastal town left a lasting impression on every traveler in our group.', exampleVi: 'Thị trấn ven biển để lại ấn tượng khó phai cho mọi du khách trong nhóm.' },
      ],
      patterns: [
        {
          en: 'All things considered, [a city that honors its vernacular roots, culinary heritage, and local storytellers] always leaves [a lasting impression].',
          vi: 'Xét tổng thể, [một thành phố trân trọng cội nguồn kiến trúc, di sản ẩm thực và những người kể chuyện bản địa] luôn để lại [ấn tượng khó phai].',
        },
      ],
      pronunciation: [
        {
          sound: 'cultural vitality · lasting impression',
          ipa: '/ˈkʌl.tʃɚ.əl vaɪˈtæl.ə.t̬i · ˈlæs.tɪŋ ɪmˈpreʃ.ən/',
          tip: { vi: 'Ngắt nhịp tự nhiên theo từng cụm ý, giữ âm cuối rõ ràng.', en: 'Pause naturally between clauses and articulate final consonants.' },
          example: 'cultural vitality · lasting impression',
        },
      ],
      audioLines: [
        'When I travel slowly, the places that leave a lasting impression are never the ones with the tallest skyscrapers—they are the cities with real cultural vitality.',
        'You feel it first in the architecture: human-scale courtyards and adaptive reuse that protect a distinct sense of place.',
        'You taste it in communal street food, where aromatic recipes passed down for generations balance savory depth with fresh herbs.',
        'In the evening, you hear it in local music that blends folk tradition with modern voices, or see it in a candid photo essay at a neighborhood gallery.',
        'Even the small museums bring overlooked oral histories to life with clear context instead of dry dates.',
        'Admittedly, stepping off the beaten path takes more patience than rushing through tourist traps, yet my verdict is simple: that kind of cultural immersion is always worth the splurge.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú cách xâu chuỗi các chủ đề Tuần 257–265.', en: 'Listen twice and note how Weeks 257–265 weave together.' },
        { vi: 'Thu âm bài nói 2 phút không nhìn giấy về một thành phố hoặc nền văn hóa bạn yêu thích.', en: 'Record an unscripted 2-minute talk on a cultural city you love.' },
      ],
      voicePromptEn: 'Cities that protect their sense of place, culinary heritage, and local storytellers always leave a lasting impression.',
      voicePromptVi: 'Những thành phố biết bảo vệ bản sắc không gian, di sản ẩm thực và những người kể chuyện bản địa luôn để lại ấn tượng khó phai.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp toàn bộ Module 9!', en: 'Day 6: Comprehensive Module 9 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint24-speed-drill',
      title: { vi: 'Phản xạ nhanh Checkpoint 24', en: 'Checkpoint 24 Speed Drill' },
      subtitle: { vi: '6 câu hỏi tổng hợp Tuần 257–265', en: '6 cross-topic rapid-response prompts' },
      goal: {
        vi: 'Phản xạ tự tin, sắc nét ở cấp độ B2 trên toàn bộ 9 chủ đề Văn hóa, Nghệ thuật & Du lịch.',
        en: 'Respond swiftly and articulately across all 9 Culture, Arts & Global Travel topics.',
      },
      intro: {
        vi: 'Thử thách cuối trước buổi nhập vai tổng kết: 6 câu hỏi bao quát từ điện ảnh, kiến trúc, ẩm thực, du lịch, âm nhạc, văn học, bảo tàng đến nhiếp ảnh!',
        en: 'Final rapid-fire test before your capstone role-play: 6 prompts spanning all of Module 9!',
      },
      vocab: [
        { en: 'well-rounded', ipa: '/ˌwelˈraʊn.dɪd/', vi: 'toàn diện, phong phú nhiều góc nhìn', example: 'Exploring arts and travel builds a well-rounded worldview.', exampleVi: 'Khám phá nghệ thuật và du lịch xây dựng thế giới quan toàn diện.' },
      ],
      patterns: [
        {
          en: 'Not only does [X] [enrich our perspective], but it also [connects us across cultures].',
          vi: '[X] không chỉ [làm giàu góc nhìn] mà còn [kết nối chúng ta xuyên văn hóa].',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity · gentrification · provenance',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i · ˌdʒen.trə.fəˈkeɪ.ʃən · ˈprɑː.və.nəns/',
          tip: { vi: 'Kiểm tra lại độ chuẩn trọng âm của các từ B2 dài nhất.', en: 'Double-check stress on Module 9’s longest B2 words.' },
          example: 'ambiguity · gentrification · provenance',
        },
      ],
      audioLines: [
        'Ready for Checkpoint 24? Let us test your B2 reflexes across arts, heritage, and travel!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 6 câu Speed Drill đúng giới hạn thời gian.', en: 'Complete all 6 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Not only does engaging with art and slow travel build empathy, but it also fosters a nuanced, well-rounded worldview.',
      voicePromptVi: 'Tiếp xúc với nghệ thuật và du lịch chậm không chỉ bồi đắp sự thấu cảm mà còn nuôi dưỡng thế giới quan toàn diện, tinh tế.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Hội thảo Văn hóa Quốc tế (Capstone Role-Play)!', en: 'Day 7: International Cultural Panel Capstone Role-Play!' },
      speedDrill: [
        {
          id: 'w266-sd1',
          questionEn: 'What separates a memorable film from a forgettable blockbuster?',
          questionVi: 'Điều gì tách biệt một bộ phim đáng nhớ khỏi bom tấn chóng quên?',
          responseSeconds: 6,
          modelAnswerEn: 'Deliberate pacing, understated cinematography, and subtext that resonates long after the credits.',
          hintVi: 'Dùng "pacing", "cinematography", "subtext".',
        },
        {
          id: 'w266-sd2',
          questionEn: 'Why is adaptive reuse valuable for historic neighborhoods?',
          questionVi: 'Vì sao tái sử dụng thích ứng có giá trị với khu phố lịch sử?',
          responseSeconds: 6,
          modelAnswerEn: 'It protects the street’s sense of place and cuts carbon footprint without soulless towers.',
          hintVi: 'Dùng "sense of place" và "carbon footprint".',
        },
        {
          id: 'w266-sd3',
          questionEn: 'How can travelers experience real cultural immersion?',
          questionVi: 'Du khách có thể trải nghiệm hòa nhập văn hóa thực sự bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Choose slow travel in the off-season, eat locally, and explore off the beaten path.',
          hintVi: 'Dùng "slow travel", "off-season", "off the beaten path".',
        },
        {
          id: 'w266-sd4',
          questionEn: 'Why do flawed, morally gray characters linger in literature?',
          questionVi: 'Vì sao nhân vật nhiều khuyết điểm, vùng xám lại đọng lại lâu trong văn học?',
          responseSeconds: 6,
          modelAnswerEn: 'Their inner conflict feels relatable and builds genuine empathy in readers.',
          hintVi: 'Dùng "inner conflict", "relatable", "empathy".',
        },
        {
          id: 'w266-sd5',
          questionEn: 'What makes a museum or photo essay ethically strong?',
          questionVi: 'Điều gì làm nên giá trị đạo đức vững vàng cho bảo tàng hoặc phóng sự ảnh?',
          responseSeconds: 6,
          modelAnswerEn: 'Clear provenance, oral history from overlooked voices, and respect for consent and dignity.',
          hintVi: 'Dùng "provenance", "consent", "dignity".',
        },
        {
          id: 'w266-sd6',
          questionEn: 'How do you deliver a fair cultural review when something disappoints?',
          questionVi: 'Bạn đưa ra đánh giá văn hóa công bằng thế nào khi có điểm chưa hài lòng?',
          responseSeconds: 6,
          modelAnswerEn: 'Balance any highlight with hedged drawbacks using "admittedly" and "to be fair", then state a clear verdict.',
          hintVi: 'Dùng "highlight", "admittedly", "verdict".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint24-roleplay',
      title: { vi: 'Capstone: Diễn đàn Văn hóa & Du lịch Bền vững', en: 'Capstone Role-Play: Global Culture Panel' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng điều phối viên diễn đàn Marcus', en: '8-turn panel discussion with moderator Marcus' },
      goal: {
        vi: 'Thể hiện trọn vẹn năng lực B2 khi thảo luận đa chiều về nghệ thuật kể chuyện, di sản đô thị, ẩm thực, du lịch chậm và đánh giá văn hóa.',
        en: 'Demonstrate full B2 fluency across arts, heritage, slow travel, and balanced critique in a panel setting.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới chặng cuối Module 9! Hôm nay bạn là khách mời trong diễn đàn "Văn hóa, Nghệ thuật & Du lịch Toàn cầu" do Marcus điều phối. Hãy tự tin tỏa sáng với vốn từ vựng B2 vừa tích lũy!',
        en: 'Congratulations on reaching the Module 9 finale! Join moderator Marcus on a panel about Culture, Arts & Global Travel and showcase your B2 fluency.',
      },
      vocab: [
        { en: 'cultural stewardship', ipa: '/ˈkʌl.tʃɚ.əl ˈstjuː.ɚd.ʃɪp/', vi: 'trách nhiệm gìn giữ và phát huy di sản văn hóa', example: 'Slow travel and oral history are both forms of cultural stewardship.', exampleVi: 'Du lịch chậm và lịch sử truyền miệng đều là những hình thức gìn giữ văn hóa.' },
      ],
      patterns: [
        {
          en: 'Whether we are talking about [cinema, architecture, or street food], [authentic storytelling] is what [keeps culture alive].',
          vi: 'Dù ta đang nói về [điện ảnh, kiến trúc hay ẩm thực đường phố], [nghệ thuật kể chuyện chân thật] chính là thứ [giữ văn hóa sống mãi].',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography · provenance · verdict',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi · ˈprɑː.və.nəns · ˈvɜːr.dɪkt/',
          tip: { vi: 'Giữ phong thái điềm tĩnh, tự tin như một diễn giả quốc tế.', en: 'Deliver with the calm poise of an international panelist.' },
          example: 'cinematography · provenance · verdict',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to our Global Culture Panel! How do arts and slow travel reinforce each other today?' },
        { speaker: 'B', text: 'When we slow down off the beaten path, we notice vernacular architecture, local culinary heritage, and stories that algorithms overlook.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết cùng Marcus và tự chấm điểm Checkpoint 24.', en: 'Complete the 8-turn capstone role-play with Marcus and self-rate.' },
      ],
      voicePromptEn: 'Ultimately, protecting a city’s sense of place, culinary heritage, and honest storytelling creates cultural vitality that outshines fleeting trends.',
      voicePromptVi: 'Sau cùng, việc bảo vệ bản sắc không gian, di sản ẩm thực và nghệ thuật kể chuyện chân thật tạo nên sức sống văn hóa vượt trội hơn mọi trào lưu chóng qua.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 9! Sẵn sàng cho Module 10!', en: 'Module 9 complete! Ready for Module 10!' },
      rolePlay: {
        scenario: { vi: 'Tham gia tọa đàm Văn hóa, Nghệ thuật & Du lịch Toàn cầu cùng điều phối viên Marcus.', en: 'Global Culture, Arts & Travel panel discussion moderated by Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Diễn giả khách mời văn hóa (Cultural panelist)',
        lines: [
          { speaker: 'partner', en: 'Welcome to our Culture & Travel Panel! To kick us off, how can travelers experience a city beyond surface-level tourist traps?', vi: 'Chào mừng bạn đến với Tọa đàm Văn hóa & Du lịch! Để mở đầu, làm sao du khách có thể cảm nhận một thành phố vượt khỏi những bẫy du lịch bề nổi?' },
          { speaker: 'learner', en: 'Thanks, Marcus. Embracing slow travel in the off-season is key—staying off the beaten path lets you linger in human-scale neighborhoods and appreciate their true sense of place.', vi: 'Cảm ơn Marcus. Lựa chọn du lịch chậm vào mùa thấp điểm là chìa khóa—ở những nơi ít khách du lịch giúp bạn nán lại các khu phố vừa tầm người và cảm nhận trọn vẹn bản sắc không gian.', hint: { vi: 'Kết hợp "slow travel", "off-season", "human-scale", "sense of place".', en: 'Blend "slow travel", "off-season", and "sense of place".' } },
          { speaker: 'partner', en: 'Great point. And what role do food and music play in that cultural immersion?', vi: 'Ý rất hay. Vậy ẩm thực và âm nhạc đóng vai trò gì trong sự hòa nhập văn hóa đó?' },
          { speaker: 'learner', en: 'They are the heartbeat! Sharing communal street food connects us to culinary heritage, while live songs blending folk tradition with modern beats transcend language barriers.', vi: 'Chúng là nhịp đập trái tim đấy! Cùng ăn ẩm thực đường phố kết nối ta với di sản ẩm thực, còn những ca khúc kết hợp dân gian và hiện đại lại vượt qua mọi rào cản ngôn ngữ.', hint: { vi: 'Dùng "communal", "culinary heritage", "folk tradition", "transcend".', en: 'Connect "culinary heritage" and "folk tradition".' } },
          { speaker: 'partner', en: 'We also talk a lot about storytelling—in film, books, and photography. What makes cultural stories endure today?', vi: 'Chúng ta cũng bàn nhiều về kể chuyện—trong phim, sách và nhiếp ảnh. Điều gì khiến các câu chuyện văn hóa sống bền lâu hiện nay?' },
          { speaker: 'learner', en: 'Honest subtext and empathy. Whether it is a morally gray protagonist, understated cinematography, or a candid photo essay taken with consent, authenticity always outshines fleeting algorithm trends.', vi: 'Hàm ý chân thật và sự thấu cảm. Dù là nhân vật vùng xám đạo đức, quay phim tiết chế hay phóng sự ảnh tự nhiên có sự đồng thuận, tính chân thực luôn vượt trội hơn trào lưu thuật toán chóng qua.', hint: { vi: 'Kết hợp "subtext", "morally gray", "cinematography", "candid", "consent".', en: 'Weave together film, literature, and photography concepts.' } },
          { speaker: 'partner', en: 'Before we wrap up, how should museums and cultural reviews adapt for future generations?', vi: 'Trước khi kết thúc, bảo tàng và các bài đánh giá văn hóa nên thích ứng thế nào cho thế hệ tương lai?' },
          { speaker: 'learner', en: 'Museums should pair accessible oral history with transparent provenance, and as reviewers, we should balance highlights with fair, hedged drawbacks—my verdict is that thoughtful cultural stewardship is always worth the investment.', vi: 'Bảo tàng nên kết hợp lịch sử truyền miệng dễ tiếp cận với nguồn gốc minh bạch, còn người review nên cân bằng điểm sáng với góp ý khách quan—kết luận của tôi là sự gìn giữ văn hóa có tâm luôn xứng đáng đầu tư.', hint: { vi: 'Chốt bằng "oral history", "provenance", "verdict".', en: 'Close with "oral history", "provenance", and "verdict".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w266-c1', label: { vi: 'Tổng hợp linh hoạt từ vựng B2 cả Module 9', en: 'Cross-module B2 vocabulary mastery' }, description: { vi: 'Kết nối mượt mà thuật ngữ từ kiến trúc, ẩm thực, du lịch, nghệ thuật kể chuyện đến bảo tàng.', en: 'Integrated vocabulary across all 9 weeks naturally.' }, maxPoints: 5 },
        { id: 'w266-c2', label: { vi: 'Lập luận sâu sắc, có dẫn chứng & đánh giá cân bằng', en: 'Cohesive, balanced B2 argumentation' }, description: { vi: 'Sử dụng nhuần nhuyễn cấu trúc nhượng bộ, đối chiếu và kết luận rõ ràng.', en: 'Demonstrated nuanced hedging, contrast, and synthesis.' }, maxPoints: 5 },
        { id: 'w266-c3', label: { vi: 'Phát âm chuẩn & phong thái diễn giả tự tin', en: 'Accurate stress & poised delivery' }, description: { vi: 'Phát âm rõ các từ khóa B2 dài và giữ nhịp nói mạch lạc.', en: 'Clear articulation and confident panelist tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_262_TO_266: LessonDay[] = [
  ...WEEK_262,
  ...WEEK_263,
  ...WEEK_264,
  ...WEEK_265,
  ...WEEK_266,
];
