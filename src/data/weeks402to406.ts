import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_402 = buildWeekLessons({
  weekNumber: 402,
  level: 'Level B2→C1',
  weekTitleVi: 'Luyện đề Đọc & Use of English C1 (Word Formation & Key Word)',
  weekTitleEn: 'C1 Reading & Use of English Precision',
  days: [
    {
      dayNumber: 1,
      slug: 'cae-part1-collocational-precision',
      title: {
        vi: 'Part 1 Multiple-Choice Cloze: Bắt trúng kết hợp từ C1',
        en: 'Multiple-Choice Cloze: Collocational Precision at C1',
      },
      subtitle: {
        vi: 'utterly, starkly, warrant, yield',
        en: 'Spot why only one near-synonym fits the exact collocation',
      },
      goal: {
        vi: 'Chọn đúng đáp án ở dạng bài điền từ Part 1 dựa trên kết hợp từ tự nhiên (collocation) và sắc thái nghĩa thay vì dịch từng từ.',
        en: 'Solve C1 Multiple-Choice Cloze gaps by checking fixed collocations and semantic compatibility rather than rough translation.',
      },
      intro: {
        vi: 'Ở đề C1 (CAE Part 1), cả bốn lựa chọn A–D thường có nghĩa tiếng Việt gần giống nhau. Điểm phân thắng bại nằm ở kết hợp từ chuẩn xác: trạng từ nào đi với tính từ cực đoan, động từ nào mở ra hệ quả hay bằng chứng.',
        en: 'In C1 Multiple-Choice Cloze tasks, all four options often look close in meaning. The decisive clue is collocation—which intensifier pairs with an extreme adjective or which verb naturally takes a specific object.',
      },
      vocab: [
        {
          en: 'utterly',
          ipa: '/ˈʌt̬.ɚ.li/',
          vi: 'hoàn toàn, tuyệt đối (thường kết hợp với tính từ cực đoan hoặc mang nghĩa bất ngờ/tiêu cực)',
          example: 'Without clear contextual anchors, the paragraph proved utterly baffling to first-time readers.',
          exampleVi: 'Nếu thiếu các điểm tựa ngữ cảnh rõ ràng, đoạn văn trở nên hoàn toàn khó hiểu với người đọc lần đầu.',
        },
        {
          en: 'starkly',
          ipa: '/ˈstɑːrk.li/',
          vi: 'một cách rõ rệt, phơi bày tương phản gay gắt',
          example: 'Urban transit speeds contrast starkly with the bottlenecks still facing outer suburbs.',
          exampleVi: 'Tốc độ giao thông nội đô tương phản rõ rệt với tình trạng ùn tắc vẫn bủa vây vùng ngoại ô.',
        },
        {
          en: 'warrant',
          ipa: '/ˈwɔːr.ənt/',
          vi: 'xứng đáng với, đòi hỏi phải có (một phản ứng, điều tra hoặc đầu tư)',
          example: 'An anomaly that size clearly warrants a thorough audit before publication.',
          exampleVi: 'Một sai lệch cỡ đó rõ ràng đòi hỏi phải kiểm toán kỹ lưỡng trước khi công bố.',
        },
        {
          en: 'yield',
          ipa: '/jiːld/',
          vi: 'mang lại (kết quả, dữ liệu, lợi ích); hoặc nhượng bộ trước áp lực',
          example: 'Cross-checking collocations around the blank usually yields the single idiomatic answer.',
          exampleVi: 'Kiểm tra chéo các cụm kết hợp quanh chỗ trống thường mang lại đáp án tự nhiên duy nhất.',
        },
      ],
      patterns: [
        {
          en: 'When four synonyms seem plausible, test which option [yields] a natural collocation—especially adverbs like [utterly] or [starkly] that [warrant] closer inspection.',
          vi: 'Khi bốn từ đồng nghĩa đều có vẻ hợp lý, hãy thử xem từ nào [tạo ra] kết hợp tự nhiên—nhất là trạng từ như [utterly] hay [starkly] vốn [đòi hỏi] sự soi kỹ.',
          note: {
            vi: 'Đừng chỉ đọc chữ đứng trước chỗ trống; hãy đọc cả giới từ và danh từ đứng sau.',
            en: 'Always inspect both the preceding modifier and the preposition or noun following the gap.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'utterly /ˈʌt̬.ɚ.li/ · starkly /ˈstɑːrk.li/',
          ipa: '/ˈʌt̬.ɚ.li · ˈstɑːrk.li/',
          tip: {
            vi: 'Nhấn âm đầu UT trong "utterly" với âm /t̬/ lướt nhẹ; giữ rõ cụm /rk/ trong "starkly".',
            en: 'Stress UT in "utterly" with a light flapped /t̬/, and keep the /-rk-/ cluster crisp in "starkly".',
          },
          example: 'utterly · starkly · warrant · yield',
        },
      ],
      audioLines: [
        'In C1 Use of English Part 1, dictionary definitions rarely separate the four choices on their own.',
        'Instead, examiners test whether you recognize collocations like utterly convinced or starkly different.',
        'Checking the verb object is equally vital—only certain flaws warrant intervention or yield reliable metrics.',
        'Read two words to the left and two words to the right before locking in your final choice.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đặt 2 câu dùng cụm "starkly contrast" và "warrant immediate attention".',
          en: 'Listen to the 4 lines, then record two original exam-style sentences using "starkly contrast" and "warrant immediate attention."',
        },
      ],
      voicePromptEn: 'Small clues around a gap often yield the exact collocation, whereas rushing leaves candidates utterly misled.',
      voicePromptVi: 'Những manh mối nhỏ quanh chỗ trống thường mang lại đúng kết hợp từ, còn làm vội dễ khiến thí sinh lạc hướng hoàn toàn.',
      nextDayTeaser: {
        vi: 'Ngày 2: Open Cloze (Part 2) & Bài kiểm tra nghe về các từ nối cấu trúc câu C1!',
        en: 'Day 2: Open Cloze structural glue—plus a listening quiz on C1 grammatical cohesion!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cae-part2-open-cloze-cohesion',
      title: {
        vi: 'Part 2 Open Cloze: Bắt mạch cấu trúc & Từ nối không cho sẵn',
        en: 'Open Cloze Mastery: Grammatical Glue & Cohesion',
      },
      subtitle: {
        vi: 'notwithstanding, whereby, insofar as, albeit',
        en: 'Predict the missing structural word from syntax and clause logic',
      },
      goal: {
        vi: 'Xác định loại từ còn thiếu trong bài Open Cloze dựa trên cấu trúc mệnh đề, giới từ cố định và quan hệ nhượng bộ – nguyên nhân.',
        en: 'Identify missing structural words in Open Cloze passages using clause syntax, fixed prepositions, and concession logic.',
      },
      intro: {
        vi: 'Ở Part 2, bạn không có phương án A–D mà phải tự điền đúng một từ. Bí quyết là phân tích chức năng ngữ pháp của chỗ trống: thiếu đại từ quan hệ, từ nối nhượng bộ hay tiểu từ trong cụm cố định.',
        en: 'In Open Cloze, there is no word bank—you supply the single missing word. Success hinges on diagnosing syntax: whether the sentence needs a relative connector, a concession marker, or a fixed particle.',
      },
      vocab: [
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ/',
          vi: 'mặc dù, bất chấp (trang trọng, dùng trước hoặc sau cụm danh từ)',
          example: 'Budget constraints notwithstanding, the research unit delivered the prototype ahead of schedule.',
          exampleVi: 'Bất chấp những hạn chế về ngân sách, đơn vị nghiên cứu vẫn bàn giao nguyên mẫu trước thời hạn.',
        },
        {
          en: 'whereby',
          ipa: '/werˈbaɪ/',
          vi: 'nhờ đó mà, theo cách mà (nối quy trình hoặc cơ chế ở C1)',
          example: 'The board introduced a blind review system whereby every proposal is judged anonymously.',
          exampleVi: 'Hội đồng đã áp dụng cơ chế thẩm định mù, theo đó mọi đề xuất đều được chấm ẩn danh.',
        },
        {
          en: 'insofar as',
          ipa: '/ˌɪn.soʊˈfɑːr æz/',
          vi: 'xét ở mức độ mà, trong chừng mực mà',
          example: 'Mock tests are predictive insofar as candidates replicate genuine timing and exam pressure.',
          exampleVi: 'Đề thi thử có giá trị dự báo trong chừng mực thí sinh mô phỏng đúng thời gian và áp lực thi thật.',
        },
        {
          en: 'albeit',
          ipa: '/ˌɔːlˈbiː.ɪt/',
          vi: 'mặc dù, dẫu là (theo sau bởi tính từ, trạng từ hoặc cụm giới từ—không cần động từ chia thì)',
          example: 'Productivity rose steadily over the quarter, albeit at a slightly slower pace than projected.',
          exampleVi: 'Năng suất tăng đều trong quý, dẫu với tốc độ chậm hơn đôi chút so với dự báo.',
        },
      ],
      patterns: [
        {
          en: 'The reform creates a mechanism [whereby] errors drop sharply, [albeit] slowly at first—valid [insofar as] staff follow the checklist.',
          vi: 'Cải cách này tạo ra cơ chế [mà qua đó] lỗi giảm mạnh, [dẫu] ban đầu hơi chậm—có hiệu lực [trong chừng mực] nhân sự tuân thủ bảng kiểm.',
        },
      ],
      pronunciation: [
        {
          sound: 'albeit /ˌɔːlˈbiː.ɪt/ · whereby /werˈbaɪ/',
          ipa: '/ˌɔːlˈbiː.ɪt · werˈbaɪ/',
          tip: {
            vi: 'Đọc "albeit" thành 3 âm tiết rõ: all-BEE-it; tránh nuốt âm /ɪ/ ở cuối.',
            en: 'Pronounce "albeit" with three distinct syllables: all-BEE-it.',
          },
          example: 'notwithstanding · whereby · insofar as · albeit',
        },
      ],
      audioLines: [
        'Open Cloze items reward writers who read the whole sentence structure before guessing a word.',
        'Notice how albeit introduces a short qualifier without needing a full subject and verb.',
        'By contrast, whereby explains the exact process through which an outcome happens.',
        'Mastering these high-utility connectors turns blank-filling into predictable logic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn giải thích về bài Open Cloze và làm bài trắc nghiệm phân tích cấu trúc.',
          en: 'Listen to the three Open Cloze audio clips and complete the structural comprehension quiz.',
        },
      ],
      voicePromptEn: 'The new protocol outlines a workflow whereby revisions occur early, albeit under tight time limits.',
      voicePromptVi: 'Quy trình mới phác thảo cách làm việc mà qua đó việc chỉnh sửa diễn ra sớm, dẫu trong giới hạn thời gian chặt chẽ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Word Formation (Part 3) — Biến đổi tiền tố kép và gốc từ học thuật!',
        en: 'Day 3: Word Formation (Part 3)—double affixes, negative prefixes, and root shifts!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các mẹo giải đề Open Cloze C1 và chọn đáp án chính xác nhất.',
          en: 'Listen to each C1 Open Cloze strategy clip and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w402-d2-q1',
            audioText: 'When a blank follows a noun like "system" or "arrangement" and introduces how it functions, "whereby" often fits better than a plain "which."',
            question: {
              vi: 'Theo đoạn nghe, từ "whereby" thường phù hợp nhất trong tình huống nào?',
              en: 'According to the clip, when is "whereby" typically the best fit?',
            },
            options: [
              'When expressing a sudden emotional surprise',
              'After a process or system noun to explain how it works',
              'Immediately before a plural countable subject',
              'As a substitute for every conditional "if" clause',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đoạn nghe giải thích "whereby" đi sau danh từ chỉ hệ thống/cơ chế để giới thiệu cách nó vận hành.',
              en: 'The clip notes "whereby" follows nouns like "system" or "arrangement" to explain how they function.',
            },
          },
          {
            id: 'w402-d2-q2',
            audioText: 'Candidates frequently write "although" before a bare adjective phrase like "promising in theory," forgetting that "albeit" is specifically built for verb-less concessions.',
            question: {
              vi: 'Lỗi phổ biến nào của thí sinh được nhắc đến khi dùng "although"?',
              en: 'What common candidate error with "although" does the speaker highlight?',
            },
            options: [
              'Using "although" before a verb-less adjective phrase where "albeit" fits',
              'Placing "although" at the very start of a sentence',
              'Spelling "although" with an extra vowel',
              'Avoiding concession clauses in academic essays',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thí sinh hay dùng "although" trước cụm tính từ không có động từ, trong khi "albeit" được thiết kế cho cấu trúc rút gọn này.',
              en: 'The speaker points out that "albeit" fits verb-less concessions like "albeit promising in theory."',
            },
          },
          {
            id: 'w402-d2-q3',
            audioText: 'Remember that Open Cloze spaces never accept contractions or hyphenated compounds—each gap requires exactly one standard word.',
            question: {
              vi: 'Quy tắc hình thức nào cần nhớ trong bài Open Cloze?',
              en: 'Which formatting rule for Open Cloze gaps is emphasized?',
            },
            options: [
              'Two-word phrasal verbs count as one item',
              'Hyphenated words earn bonus partial credit',
              'Each gap requires a single uncontracted word',
              'Abbreviations are preferred over full prepositions',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Mỗi chỗ trống Open Cloze chỉ chấp nhận đúng một từ đơn chuẩn, không viết tắt hay ghép gạch nối.',
              en: 'Each Open Cloze gap takes exactly one standard word without contractions or hyphens.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cae-part3-word-formation-affixes',
      title: {
        vi: 'Part 3 Word Formation: Tiền tố phủ định & Biến đổi đa tầng',
        en: 'Word Formation: Negative Prefixes & Multi-Step Affixation',
      },
      subtitle: {
        vi: 'irrespective, unforeseen, disproportionate, counterproductive',
        en: 'Check part of speech, polarity, and pluralization before writing',
      },
      goal: {
        vi: 'Biến đổi chính xác gốc từ cho trước sang đúng từ loại, sắc thái khẳng định/phủ định và số ít/nhiều trong bài Word Formation.',
        en: 'Transform prompt stems accurately across word class, negative polarity, and number in C1 Word Formation tasks.',
      },
      intro: {
        vi: 'Sai lầm lớn nhất ở Part 3 không phải là không biết từ, mà là biến đổi mới một nửa—quên dấu phủ định hoặc quên đổi sang trạng từ! Hãy luyện quy trình 3 bước: Từ loại → Sắc thái nghĩa → Chính tả.',
        en: 'The top trap in Word Formation is stopping halfway—getting the noun right while missing a negative prefix or plural ending. Lock in a three-step check: grammar class, polarity, and spelling.',
      },
      vocab: [
        {
          en: 'irrespective',
          ipa: '/ˌɪr.ɪˈspek.tɪv/',
          vi: 'bất kể, không phân biệt (thường đi với giới từ "of")',
          example: 'Exam grading standards apply equally to all applicants, irrespective of background.',
          exampleVi: 'Tiêu chuẩn chấm thi được áp dụng bình đẳng cho mọi thí sinh, bất kể xuất thân.',
        },
        {
          en: 'unforeseen',
          ipa: '/ˌʌn.fɔːrˈsiːn/',
          vi: 'không lường trước được, bất ngờ phát sinh',
          example: 'Contingency reserves protect complex builds against unforeseen supply disruptions.',
          exampleVi: 'Quỹ dự phòng bảo vệ các công trình phức tạp trước những gián đoạn nguồn cung không lường trước.',
        },
        {
          en: 'disproportionate',
          ipa: '/ˌdɪs.prəˈpɔːr.ʃən.ət/',
          vi: 'mất cân đối, không tương xứng',
          example: 'Fixing minor typos took a disproportionate share of the editor’s afternoon.',
          exampleVi: 'Việc sửa mấy lỗi đánh máy nhỏ lại chiếm một phần thời gian mất cân đối trong buổi chiều của biên tập viên.',
        },
        {
          en: 'counterproductive',
          ipa: '/ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/',
          vi: 'phản tác dụng, đi ngược lại mục tiêu ban đầu',
          example: 'Cramming overnight before a C1 exam often proves counterproductive for reading focus.',
          exampleVi: 'Học nhồi xuyên đêm trước kỳ thi C1 thường phản tác dụng đối với độ tập trung khi đọc.',
        },
      ],
      patterns: [
        {
          en: 'From stem to context: check whether the sentence needs a negative shift like [unforeseen] or [counterproductive], or a scalar prefix like [disproportionate].',
          vi: 'Từ gốc từ đến ngữ cảnh: kiểm tra xem câu cần đảo nghĩa như [unforeseen] hay [counterproductive], hay tiền tố mức độ như [disproportionate].',
        },
      ],
      pronunciation: [
        {
          sound: 'irrespective /ˌɪr.ɪˈspek.tɪv/ · disproportionate /ˌdɪs.prəˈpɔːr.ʃən.ət/',
          ipa: '/ˌɪr.ɪˈspek.tɪv · ˌdɪs.prəˈpɔːr.ʃən.ət/',
          tip: {
            vi: 'Nhấn âm SPEK trong "irrespective" và âm POR trong "disproportionate"; đọc nhẹ âm /-ət/ cuối.',
            en: 'Stress SPEK in "irrespective" and POR in "disproportionate", keeping the final /-ət/ unstressed.',
          },
          example: 'irrespective · unforeseen · disproportionate · counterproductive',
        },
      ],
      audioLines: [
        'In Part 3 Word Formation, changing the base word’s grammar class is only the first hurdle.',
        'Always reread the full sentence to test whether context demands a negative prefix like un-, ir-, or dis-.',
        'Words like disproportionate and counterproductive require two deliberate steps from the root prompt.',
        'Double-check double letters and silent vowels—a single spelling slip costs the whole point.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự đọc to các cặp biến đổi: respect → irrespective, foresee → unforeseen, proportion → disproportionate.',
          en: 'Listen and speak aloud the transformation chains: respect → irrespective, foresee → unforeseen, proportion → disproportionate.',
        },
      ],
      voicePromptEn: 'Irrespective of how familiar the root looks, check for prefixes like unforeseen or counterproductive before finalizing.',
      voicePromptVi: 'Bất kể gốc từ trông quen đến đâu, hãy kiểm tra các tiền tố như unforeseen hay counterproductive trước khi chốt đáp án.',
      nextDayTeaser: {
        vi: 'Ngày 4: Key Word Transformation (Part 4) — Chuyển đổi câu giữ nguyên nghĩa với từ khóa cố định!',
        en: 'Day 4: Key Word Transformation (Part 4)—lock in inversion, clefts, and passive structures!',
      },
    },
    {
      dayNumber: 4,
      slug: 'cae-part4-key-word-transformations',
      title: {
        vi: 'Part 4 Key Word Transformation: Chuyển đổi cấu trúc giữ trọn nghĩa',
        en: 'Key Word Transformation: Structural & Idiomatic Equivalence',
      },
      subtitle: {
        vi: 'had it not been for, on no account, little did, be inclined to',
        en: 'Protect tense, polarity, and the 3–6 word limit',
      },
      goal: {
        vi: 'Viết lại câu tương đương chính xác về thì, nghĩa và số từ giới hạn (3–6 từ) mà không làm biến đổi từ khóa cho sẵn.',
        en: 'Paraphrase target sentences accurately within 3–6 words without altering the given key word.',
      },
      intro: {
        vi: 'Part 4 là phần ăn điểm kép (mỗi câu 2 điểm) nhưng dễ mất điểm oan vì thừa từ, thiếu giới từ hoặc chia sai thì. Hôm nay bạn luyện bốn cấu trúc C1 xuất hiện dày đặc nhất.',
        en: 'Part 4 carries two points per item, yet candidates lose half-marks on tense shifts or missing prepositions. Today you drill four high-yield C1 transformation frames.',
      },
      vocab: [
        {
          en: 'had it not been for',
          ipa: '/hæd ɪt nɑːt bɪn fɔːr/',
          vi: 'nếu không nhờ có (đảo ngữ điều kiện loại 3 cực hay gặp trong Part 4)',
          example: 'Had it not been for her swift intervention, the archive would have been overwritten.',
          exampleVi: 'Nếu không nhờ sự can thiệp kịp thời của cô ấy, kho lưu trữ đã bị ghi đè mất rồi.',
        },
        {
          en: 'on no account',
          ipa: '/ɑːn noʊ əˈkaʊnt/',
          vi: 'dù bất cứ giá nào cũng không (kéo theo đảo ngữ ở mệnh đề chính)',
          example: 'On no account must candidates open the booklet before the invigilator’s signal.',
          exampleVi: 'Dù bất cứ giá nào thí sinh cũng không được mở đề trước hiệu lệnh của giám thị.',
        },
        {
          en: 'little did',
          ipa: '/ˈlɪt̬.əl dɪd/',
          vi: 'hầu như không hề biết/ngờ rằng (đảo ngữ nhấn mạnh sự bất ngờ trong quá khứ)',
          example: 'Little did the committee realize how rapidly regional demand would rebound.',
          exampleVi: 'Ủy ban hầu như không ngờ nhu cầu khu vực lại phục hồi nhanh đến vậy.',
        },
        {
          en: 'be inclined to',
          ipa: '/bi ɪnˈklaɪnd tuː/',
          vi: 'có khuynh hướng, nghiêng về việc (làm gì hoặc tin điều gì)',
          example: 'Seasoned examiners are inclined to reward concise precision over decorative jargon.',
          exampleVi: 'Giám khảo dày dạn kinh nghiệm có khuynh hướng đánh giá cao sự súc tích chuẩn xác hơn thuật ngữ rườm rà.',
        },
      ],
      patterns: [
        {
          en: '[Had it not been for] that final check, we might have missed the rule—[on no account] should you alter the key word.',
          vi: '[Nếu không nhờ có] lần kiểm tra cuối đó, ta đã có thể bỏ sót quy tắc—[dù thế nào cũng không] được phép biến đổi từ khóa.',
          note: {
            vi: 'Đếm kỹ số từ (viết tắt như "didn’t" thường tính là 2 từ trong đề Cambridge).',
            en: 'Count words carefully—contractions like "didn’t" count as two words in Cambridge exams.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'inclined /ɪnˈklaɪnd/ · account /əˈkaʊnt/',
          ipa: '/ɪnˈklaɪnd · əˈkaʊnt/',
          tip: {
            vi: 'Giữ rõ âm /nd/ cuối "inclined" và âm /nt/ cuối "account" để không bị nuốt âm khi nói nhanh.',
            en: 'Articulate the final /-nd/ in "inclined" and /-nt/ in "account" cleanly.',
          },
          example: 'had it not been for · on no account · little did · inclined',
        },
      ],
      audioLines: [
        'In Key Word Transformation, never alter the bold prompt word—not even by adding an -s or -ed.',
        'Negative fronting expressions like on no account and little did immediately trigger subject-auxiliary inversion.',
        'Third-conditional inversion—had it not been for—compresses "if it hadn’t been for" into crisp C1 syntax.',
        'Count every word twice so your rewrite lands cleanly inside the three-to-six-word window.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu rồi chuyển nhanh câu "If Maya hadn’t checked the time, we would have failed" dùng "had it not been for".',
          en: 'Listen and transform "If Maya hadn’t checked the time, we would have failed" aloud using "had it not been for."',
        },
      ],
      voicePromptEn: 'Had it not been for strict word-count discipline, many candidates would drop easy Part 4 marks.',
      voicePromptVi: 'Nếu không nhờ kỷ luật đếm số từ chặt chẽ, nhiều thí sinh đã đánh rơi điểm dễ ở Part 4.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đọc hiểu C1 (Parts 6–7) — Đối chiếu quan điểm tác giả & Mạch nối đoạn văn!',
        en: 'Day 5: C1 Reading Parts 6 & 7—cross-text stance matching and gapped-text cohesion!',
      },
    },
    {
      dayNumber: 5,
      slug: 'cae-reading-cross-text-gapped-cohesion',
      title: {
        vi: 'Đọc hiểu C1 (Parts 6–7): Đối chiếu quan điểm & Ghép đoạn văn',
        en: 'C1 Reading Parts 6 & 7: Stance Comparison & Gapped Text',
      },
      subtitle: {
        vi: 'corroborate, diverge, subsequent, allude to',
        en: 'Track reference chains and authorial agreement across dense texts',
      },
      goal: {
        vi: 'Lần theo đại từ thay thế, mạch thời gian và thái độ tác giả để ghép đúng đoạn văn bị lược bỏ và đối chiếu bốn bài bình luận.',
        en: 'Track anaphoric pronouns, chronology, and authorial stance to solve Gapped Text and Cross-Text Matching efficiently.',
      },
      intro: {
        vi: 'Đề Đọc C1 không kiểm tra việc bạn hiểu từng từ lạ, mà kiểm tra khả năng đọc mạch liên kết giữa các đoạn. Một đại từ như "This approach" hay cụm "such reservations" chính là chiếc móc khóa nối đoạn trước với đoạn sau.',
        en: 'C1 Reading tasks test discourse tracking more than isolated vocabulary. Phrases like "this approach" or "such reservations" act as structural hooks binding adjacent paragraphs together.',
      },
      vocab: [
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố, xác thực thêm (bằng chứng hoặc nhận định của người khác)',
          example: 'Reviewer B corroborates Reviewer A’s claim that rural access lags behind urban broadband.',
          exampleVi: 'Người bình luận B củng cố nhận định của A rằng khả năng tiếp cận ở nông thôn tụt hậu so với băng thông đô thị.',
        },
        {
          en: 'diverge',
          ipa: '/daɪˈvɜːrdʒ/',
          vi: 'rẽ hướng khác, bất đồng quan điểm (so với ai/cái gì)',
          example: 'The two critics diverge sharply on whether public subsidies spur genuine innovation.',
          exampleVi: 'Hai nhà phê bình bất đồng rõ rệt về việc trợ cấp công có kích thích đổi mới thực chất hay không.',
        },
        {
          en: 'subsequent',
          ipa: '/ˈsʌb.sɪ.kwənt/',
          vi: 'xảy ra ngay sau đó, tiếp theo sau',
          example: 'Subsequent paragraphs unpack the financial fallout hinted at in the opening anecdote.',
          exampleVi: 'Các đoạn tiếp theo phân tích hệ lụy tài chính đã được gợi mở trong câu chuyện mở đầu.',
        },
        {
          en: 'allude to',
          ipa: '/əˈluːd tuː/',
          vi: 'ám chỉ, nhắc khéo tới (không nói thẳng tên)',
          example: 'The pronoun "those setbacks" alludes to the stalled trials described two paragraphs earlier.',
          exampleVi: 'Cụm đại từ "những bước lùi đó" ám chỉ các thử nghiệm bị đình trệ được mô tả hai đoạn trước.',
        },
      ],
      patterns: [
        {
          en: 'While Critic C [corroborates] Critic A on the root cause, their [subsequent] remedies [diverge] from what the opening study [alludes to].',
          vi: 'Trong khi nhà phê bình C [đồng tình củng cố] quan điểm của A về nguyên nhân gốc, giải pháp [tiếp theo] của họ lại [khác hướng] với điều nghiên cứu mở đầu [ám chỉ].',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · diverge /daɪˈvɜːrdʒ/',
          ipa: '/kəˈrɑː.bə.reɪt · daɪˈvɜːrdʒ/',
          tip: {
            vi: 'Nhấn âm ROB trong "corroborate" và âm VERGE trong "diverge" (/dʒ/ rõ cuối từ).',
            en: 'Stress ROB in "corroborate" and VERGE in "diverge" with a crisp final /dʒ/.',
          },
          example: 'corroborate · diverge · subsequent · allude to',
        },
      ],
      audioLines: [
        'In Cross-Text Matching, summarize each writer’s stance in five words before looking at the questions.',
        'Notice where two authors corroborate the same premise yet diverge on its long-term solution.',
        'For Gapped Text items, circle every pronoun, time marker, and backward reference at the edges of each gap.',
        'If a paragraph alludes to a "subsequent setback," make sure an earlier trial actually appeared above it.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt thành lời 3 bước rà mạch liên kết trước khi chọn đoạn văn ghép.',
          en: 'Listen and verbally summarize the three cohesion-check steps before slotting a missing paragraph.',
        },
      ],
      voicePromptEn: 'Tracking how subsequent paragraphs corroborate or diverge from earlier claims solves C1 reading gaps rapidly.',
      voicePromptVi: 'Theo dõi cách các đoạn tiếp theo củng cố hay rẽ hướng khỏi nhận định trước đó giúp giải nhanh bài đọc C1.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Biến đổi từ loại & Viết lại câu Key Word trong 8 giây!',
        en: 'Day 6: Speed Drill—rapid word formation and key-word paraphrases in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week402-use-of-english-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Use of English C1 dưới áp lực thời gian',
        en: 'Speed Drill: Rapid C1 Word Formation & Paraphrase',
      },
      subtitle: {
        vi: 'syntactic, unsubstantiated, reconcile, idiomatic',
        en: 'Lock in accurate transformations within 8 seconds',
      },
      goal: {
        vi: 'Bật nhanh đúng biến thể từ loại, đảo ngữ và cụm từ tương đương chuẩn C1 chỉ trong 8 giây cho mỗi đề bài.',
        en: 'Produce exact word-formation forms and C1 key-word transformations aloud within 8 seconds.',
      },
      intro: {
        vi: 'Trong phòng thi C1, phần Use of English đòi hỏi tốc độ lẫn độ chuẩn xác tuyệt đối. Hãy chạy 3 tình huống phản xạ 8 giây để rèn phản xạ ngữ pháp không cần nháp.',
        en: 'Under exam timing, Use of English demands instant accuracy without second-guessing. Run through three 8-second transformation prompts to build automatic syntactic reflexes.',
      },
      vocab: [
        {
          en: 'syntactic',
          ipa: '/sɪnˈtæk.tɪk/',
          vi: 'thuộc về cú pháp, trật tự cấu trúc câu',
          example: 'Spotting syntactic boundaries prevents you from forcing an adjective into an adverb slot.',
          exampleVi: 'Nhận diện ranh giới cú pháp giúp bạn không ép nhầm tính từ vào vị trí trạng từ.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'chưa được kiểm chứng, thiếu bằng chứng xác thực',
          example: 'The editorial dismissed the leaked timeline as unsubstantiated speculation.',
          exampleVi: 'Bài xã luận bác bỏ mốc thời gian bị rò rỉ vì cho là suy đoán chưa được kiểm chứng.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, đối chiếu làm khớp (hai số liệu hoặc quan điểm trái chiều)',
          example: 'Cross-text questions ask you to reconcile where two critics overlap and where they split.',
          exampleVi: 'Câu hỏi đối chiếu văn bản yêu cầu bạn phân tách chỗ hai tác giả gặp nhau và chỗ họ khác biệt.',
        },
        {
          en: 'idiomatic',
          ipa: '/ˌɪd.i.əˈmæt̬.ɪk/',
          vi: 'tự nhiên đúng chất bản ngữ, mang tính thành ngữ',
          example: 'An idiomatic collocation beats a literal word-for-word translation every time.',
          exampleVi: 'Một cụm kết hợp tự nhiên luôn thắng thế so với cách dịch từng chữ một.',
        },
      ],
      patterns: [
        {
          en: 'Check [syntactic] fit first, confirm whether claims are [unsubstantiated], and favor the most [idiomatic] rewrite.',
          vi: 'Kiểm tra độ khớp [cú pháp] trước, xác nhận xem nhận định có [thiếu căn cứ] không, và ưu tiên cách viết lại [tự nhiên] nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'unsubstantiated /ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/ · reconcile /ˈrek.ən.saɪl/',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd · ˈrek.ən.saɪl/',
          tip: {
            vi: 'Nhấn âm STAN trong "unsubstantiated" và âm đầu REK trong "reconcile".',
            en: 'Stress STAN in "unsubstantiated" and REK in "reconcile".',
          },
          example: 'syntactic · unsubstantiated · reconcile · idiomatic',
        },
      ],
      audioLines: [
        'Speed in Use of English comes from recognizing patterns on sight rather than translating.',
        'When a stem like "substance" needs a negative academic adjective, unsubstantiated should surface automatically.',
        'Likewise, syntactic inversions like "little did" or "on no account" save precious seconds in Part 4.',
        'Speak each transformation out loud in today’s drill within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu, giữ nguyên từ khóa và đúng giới hạn 3–6 từ.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each while keeping key words untouched.',
        },
      ],
      voicePromptEn: 'Syntactic awareness and idiomatic collocations eliminate guesswork when exam time runs tight.',
      voicePromptVi: 'Nhạy bén cú pháp và nắm chắc kết hợp từ tự nhiên giúp loại bỏ sự đoán mò khi thời gian thi cạn dần.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai rà soát lỗi Use of English & Đọc hiểu C1 cùng Huấn luyện viên Elena!',
        en: 'Day 7: Role-play a C1 Reading & Use of English diagnostic debrief with Coach Elena!',
      },
      speedDrill: [
        {
          id: 'w402-sd1',
          promptEn: 'Word Formation: The report relies on [SUBSTANCE] rumors rather than verified data. Give the correct negative adjective.',
          promptVi: 'Word Formation: Báo cáo dựa vào các tin đồn [SUBSTANCE] thay vì dữ liệu xác thực. Đọc đúng tính từ phủ định.',
          sampleAnswerEn: 'The missing adjective is "unsubstantiated"—meaning lacking solid proof or verification.',
          sampleAnswerVi: 'Tính từ cần điền là "unsubstantiated"—nghĩa là chưa có bằng chứng xác thực.',
          targetSeconds: 8,
        },
        {
          id: 'w402-sd2',
          promptEn: 'Key Word Transformation: Rewrite "We only succeeded because Nora noticed the missing preposition" using HAD (3–6 words).',
          promptVi: 'Key Word Transformation: Viết lại "We only succeeded because Nora noticed the missing preposition" dùng từ HAD (3–6 từ).',
          sampleAnswerEn: 'Had it not been for Nora noticing the missing preposition, we would not have succeeded.',
          sampleAnswerVi: 'Had it not been for Nora noticing the missing preposition, we would not have succeeded.',
          targetSeconds: 8,
        },
        {
          id: 'w402-sd3',
          promptEn: 'Open Cloze: Supply the single verb-less concession word in "The test was fair, _____ slightly longer than expected."',
          promptVi: 'Open Cloze: Điền một từ nhượng bộ rút gọn vào câu "The test was fair, _____ slightly longer than expected."',
          sampleAnswerEn: 'The exact single word is "albeit," because it introduces an adjective phrase without a verb.',
          sampleAnswerVi: 'Từ duy nhất chính xác là "albeit", vì nó mở đầu cụm tính từ không cần động từ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week402-exam-debrief-roleplay',
      title: {
        vi: 'Nhập vai: Rà soát bài thi thử Đọc & Use of English C1',
        en: 'Role-Play: C1 Reading & Use of English Diagnostic Review',
      },
      subtitle: {
        vi: 'oversight, pinpoint, distractors, rectify',
        en: '6-turn exam-coaching debrief with Coach Elena',
      },
      goal: {
        vi: 'Giải thích mạch lạc nguyên nhân mất điểm ở các phần Use of English & Reading và đề xuất cách khắc phục cụ thể bằng tiếng Anh C1.',
        en: 'Diagnose Use of English and Reading errors clearly and articulate concrete fixes with Exam Coach Elena.',
      },
      intro: {
        vi: 'Bạn vừa làm xong một đề Reading & Use of English thử và ngồi trao đổi 1-1 với Huấn luyện viên Elena để bóc tách các bẫy từ vựng, tiền tố kép và cấu trúc đảo ngữ. Hãy phân tích thật sắc bén!',
        en: 'You have just finished a timed C1 Reading & Use of English paper and are meeting Coach Elena for a diagnostic review. Explain your error patterns and how you will fix them.',
      },
      vocab: [
        {
          en: 'oversight',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          vi: 'sự sơ suất bỏ sót; hoặc sự giám sát quản lý',
          example: 'Forgetting the plural -s on a Part 3 noun was a costly oversight rather than a vocabulary gap.',
          exampleVi: 'Quên chữ -s số nhiều ở danh từ Part 3 là một sơ suất đắt giá chứ không phải do hổng từ vựng.',
        },
        {
          en: 'pinpoint',
          ipa: '/ˈpɪn.pɔɪnt/',
          vi: 'xác định chính xác vị trí hoặc nguyên nhân cốt lõi',
          example: 'Error logs help candidates pinpoint whether they misread syntax or miss collocations.',
          exampleVi: 'Nhật ký lỗi giúp thí sinh xác định chính xác mình đọc sai cú pháp hay thiếu kết hợp từ.',
        },
        {
          en: 'distractor',
          ipa: '/dɪˈstræk.tɚ/',
          vi: 'phương án nhiễu (cài bẫy gần giống đáp án đúng trong đề thi)',
          example: 'Lookalikes in Part 1 act as distractors for anyone who stops reading at the comma.',
          exampleVi: 'Các từ nhìn na ná nhau ở Part 1 đóng vai trò phương án nhiễu cho ai dừng đọc ngay dấu phẩy.',
        },
        {
          en: 'rectify',
          ipa: '/ˈrek.tə.faɪ/',
          vi: 'khắc phục, sửa chữa cho đúng chuẩn',
          example: 'Spending two minutes verifying prefixes can rectify most Part 3 slips.',
          exampleVi: 'Dành hai phút kiểm tra lại tiền tố có thể khắc phục hầu hết lỗi trượt ở Part 3.',
        },
      ],
      patterns: [
        {
          en: 'Once I [pinpoint] whether a slip came from a [distractor] or a simple [oversight], I can [rectify] it systematically.',
          vi: 'Một khi tôi [xác định chính xác] lỗi sai do [phương án nhiễu] hay [sơ suất] đơn thuần, tôi có thể [khắc phục] nó một cách có hệ thống.',
        },
      ],
      pronunciation: [
        {
          sound: 'pinpoint /ˈpɪn.pɔɪnt/ · rectify /ˈrek.tə.faɪ/',
          ipa: '/ˈpɪn.pɔɪnt · ˈrek.tə.faɪ/',
          tip: {
            vi: 'Đọc rõ âm /t/ cuối "pinpoint" và giữ âm /-faɪ/ vang rõ trong "rectify".',
            en: 'Release the final /t/ in "pinpoint" and keep /-faɪ/ clear in "rectify".',
          },
          example: 'oversight · pinpoint · distractor · rectify',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Looking at your mock paper, Part 1 and Part 2 were sharp, yet Part 3 cost you three points. What happened?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Mostly careless oversights—I spotted the right root words, then missed a negative prefix like unforeseen and forgot a plural ending.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Classic trap. What about that Part 4 transformation with "on no account"?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I recalled the meaning, albeit without inverting the auxiliary verb—so I can rectify that by drilling negative fronting daily.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'And how did you handle the distractors in Cross-Text Matching?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Pinpointing where Reviewer C corroborated Reviewer A first kept me from falling for superficial keyword matches.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại phân tích lỗi cùng Huấn luyện viên Elena và tự thu âm kế hoạch sửa lỗi tuần 402.',
          en: 'Complete all 6 diagnostic debrief turns with Coach Elena and record your Week 402 error-fix plan.',
        },
      ],
      voicePromptEn: 'Pinpointing distractors and rectifying prefix oversights turns borderline B2 scores into confident C1 marks.',
      voicePromptVi: 'Bắt đúng phương án nhiễu và khắc phục sơ suất tiền tố giúp chuyển điểm B2 sát nút thành điểm C1 vững vàng.',
      nextDayTeaser: {
        vi: 'Tuần 403: Luyện đề Nói C1 — So sánh hình ảnh (Long Turn) & Thảo luận hợp tác!',
        en: 'Week 403: C1 Speaking Drill—Long Turn Picture Comparison & Collaborative Task!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi chữa bài 1-1 cùng Huấn luyện viên Elena: phân tích lỗi Part 1–4 và Reading Parts 6–7.',
          en: 'One-on-one diagnostic debrief with Exam Coach Elena after a timed C1 Reading & Use of English paper.',
        },
        partnerName: 'Elena',
        learnerRole: 'Thí sinh C1 (C1 Exam Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s review your timed Use of English paper. Your Part 1 collocations were strong, so where did those three Part 3 points slip away?',
            vi: 'Cùng xem lại bài Use of English bấm giờ của bạn nhé. Phần kết hợp từ Part 1 rất tốt, vậy ba điểm ở Part 3 bị rơi ở đâu?',
          },
          {
            speaker: 'learner',
            en: 'They were pure oversights—I identified the right stem, yet failed to check negative polarity like disproportionate and counterproductive.',
            vi: 'Đều là sơ suất cả—mình nhận ra đúng gốc từ nhưng lại quên kiểm tra tiền tố phủ định như disproportionate và counterproductive.',
            hint: {
              vi: 'Dùng "oversights", "disproportionate" và "counterproductive".',
              en: 'Use "oversights", "disproportionate", and "counterproductive".',
            },
          },
          {
            speaker: 'partner',
            en: 'Easy to rectify with a final two-minute scan. Next, how can we sharpen your Part 4 key-word rewrites when inversion is tested?',
            vi: 'Dễ khắc phục thôi nếu quét lại hai phút cuối. Tiếp theo, làm sao mài sắc phần viết lại câu Part 4 khi gặp đảo ngữ?',
          },
          {
            speaker: 'learner',
            en: 'I need to pinpoint triggers like "had it not been for" and "on no account" on sight so the inverted auxiliary becomes automatic within the six-word limit.',
            vi: 'Mình cần nhận diện ngay các dấu hiệu như "had it not been for" và "on no account" để đảo trợ động từ thành phản xạ tự động trong giới hạn sáu từ.',
            hint: {
              vi: 'Dùng "pinpoint", "had it not been for" và "on no account".',
              en: 'Use "pinpoint", "had it not been for", and "on no account".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good plan. Finally, in Reading Part 6, what stopped the distractors from pulling you off track?',
            vi: 'Kế hoạch hay đấy. Cuối cùng, ở Reading Part 6, điều gì giúp bạn không bị các phương án nhiễu kéo lệch hướng?',
          },
          {
            speaker: 'learner',
            en: 'Summarizing where writers corroborate or diverge before checking options—that yielded the right stance without relying on unsubstantiated keyword guesses.',
            vi: 'Tóm tắt chỗ các tác giả củng cố hay rẽ hướng trước khi nhìn đáp án—cách đó mang lại đúng lập trường mà không dựa vào đoán từ khóa thiếu căn cứ.',
            hint: {
              vi: 'Dùng "corroborate", "diverge", "yielded" và "unsubstantiated".',
              en: 'Use "corroborate", "diverge", "yielded", and "unsubstantiated".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_403 = buildWeekLessons({
  weekNumber: 403,
  level: 'Level B2→C1',
  weekTitleVi: 'Luyện đề Nói C1: So sánh hình ảnh & Thảo luận hợp tác',
  weekTitleEn: 'C1 Speaking Drill: Long Turn & Collaboration',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-speaking-part2-comparing-contrasting',
      title: {
        vi: 'Speaking Part 2 (Long Turn): So sánh hình ảnh vượt xa mô tả thuần túy',
        en: 'Speaking Part 2: Comparing Images Beyond Literal Description',
      },
      subtitle: {
        vi: 'juxtapose, stark contrast, common denominator, evoke',
        en: 'Compare two of three photos in 60 seconds with analytical focus',
      },
      goal: {
        vi: 'Tránh sa đà vào việc tả từng chi tiết trong ảnh; biết so sánh trực tiếp điểm chung – khác biệt và trả lời ngay câu hỏi đề bài trong 60 giây.',
        en: 'Skip literal inventorying and deliver an integrated 60-second comparison directly answering both prompt questions.',
      },
      intro: {
        vi: 'Lỗi kinh điển khiến thí sinh dừng ở B2 trong Part 2 là dành 40 giây chỉ để tả ảnh A rồi 15 giây cho ảnh B mà quên so sánh! Ở C1, bạn chọn ngay 2 trong 3 bức ảnh và đặt chúng cạnh nhau ngay từ câu đầu tiên.',
        en: 'The fastest way to cap a Part 2 score at B2 is describing Photo A for 40 seconds and Photo B for 15 without comparing them. At C1, you select two of the three images and link them from your very first sentence.',
      },
      vocab: [
        {
          en: 'juxtapose',
          ipa: '/ˌdʒʌk.stəˈpoʊz/',
          vi: 'đặt cạnh nhau để làm nổi bật sự tương đồng hoặc đối lập',
          example: 'If we juxtapose the quiet library with the bustling coworking hub, two very different styles of focus emerge.',
          exampleVi: 'Nếu đặt thư viện yên tĩnh cạnh không gian làm việc chung nhộn nhịp, hai phong cách tập trung rất khác nhau hiện ra ngay.',
        },
        {
          en: 'stark contrast',
          ipa: '/stɑːrk ˈkɑːn.træst/',
          vi: 'sự tương phản rõ rệt, nổi bật',
          example: 'There is a stark contrast between the solitary craftsman and the automated assembly line.',
          exampleVi: 'Có một sự tương phản rõ rệt giữa người thợ thủ công đơn độc và dây chuyền lắp ráp tự động.',
        },
        {
          en: 'common denominator',
          ipa: '/ˌkɑː.mən dɪˈnɑː.mə.neɪ.t̬ɚ/',
          vi: 'mẫu số chung, điểm giao thoa cốt lõi',
          example: 'Despite their differing settings, the common denominator in both scenes is sustained concentration.',
          exampleVi: 'Dù bối cảnh khác nhau, mẫu số chung ở cả hai khung hình là sự tập trung bền bỉ.',
        },
        {
          en: 'evoke',
          ipa: '/ɪˈvoʊk/',
          vi: 'gợi lên (cảm giác, bầu không khí hoặc ký ức)',
          example: 'Warm natural lighting evokes a far calmer atmosphere than harsh fluorescent screens.',
          exampleVi: 'Ánh sáng tự nhiên ấm áp gợi lên bầu không khí êm dịu hơn hẳn so với màn hình đèn huỳnh quang gắt.',
        },
      ],
      patterns: [
        {
          en: 'Looking at the first two images, they share a [common denominator] in effort, yet stand in [stark contrast]—[juxtaposing] them [evokes] very different pressures.',
          vi: 'Nhìn hai bức ảnh đầu, chúng có [mẫu số chung] là sự nỗ lực, nhưng lại tạo [tương phản rõ rệt]—đặt chúng [cạnh nhau] [gợi lên] những áp lực rất khác.',
        },
      ],
      pronunciation: [
        {
          sound: 'juxtapose /ˌdʒʌk.stəˈpoʊz/ · evoke /ɪˈvoʊk/',
          ipa: '/ˌdʒʌk.stəˈpoʊz · ɪˈvoʊk/',
          tip: {
            vi: 'Nhấn âm POSE trong "juxtapose" (/z/ cuối rõ) và âm VOKE trong "evoke".',
            en: 'Stress POSE in "juxtapose" with a voiced /z/, and stress VOKE in "evoke".',
          },
          example: 'juxtapose · stark contrast · common denominator · evoke',
        },
      ],
      audioLines: [
        'In C1 Speaking Part 2, you are given three photographs and asked to compare two of them in one minute.',
        'Never waste twenty seconds listing clothing colors or background furniture.',
        'Instead, name the common denominator immediately, then highlight a stark contrast tied to the prompt.',
        'When you juxtapose how both environments evoke stress or calm, you score high on discourse management.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử nói mở đầu 20 giây so sánh việc học một mình ở thư viện với học nhóm ở quán cà phê.',
          en: 'Listen and record a 20-second comparative opener contrasting solo library study with a busy café team session.',
        },
      ],
      voicePromptEn: 'Juxtaposing these two scenes reveals a shared denominator of dedication, yet they evoke starkly different atmospheres.',
      voicePromptVi: 'Đặt hai khung hình này cạnh nhau cho thấy mẫu số chung là sự tận tụy, nhưng chúng gợi lên bầu không khí tương phản rõ rệt.',
      nextDayTeaser: {
        vi: 'Ngày 2: Suy đoán có căn cứ (Speculating) trong Part 2 & Bài nghe nhận diện sắc thái!',
        en: 'Day 2: Speculating & deducing intent in Part 2—plus a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-speaking-part2-speculating-deducing',
      title: {
        vi: 'Part 2 Speculation: Suy đoán tinh tế thay vì khẳng định cứng nhắc',
        en: 'Speculating & Deducing Intent in C1 Long Turns',
      },
      subtitle: {
        vi: 'plausible, presumably, give the impression, could well be',
        en: 'Use modal hedging to explore why people act as they do',
      },
      goal: {
        vi: 'Dùng nhuần nhuyễn các cấu trúc suy đoán C1 để bàn về động cơ, cảm xúc hoặc hệ quả đằng sau bức ảnh mà không khẳng định võ đoán.',
        en: 'Deploy C1 modal hedging and speculative adverbs to interpret motives and outcomes behind visual prompts.',
      },
      intro: {
        vi: 'Giám khảo C1 muốn nghe bạn suy luận ("có lẽ họ đang...", "rất có khả năng là...") chứ không phải khẳng định chắc nịch như thể bạn có mặt ở đó. Hôm nay bạn luyện ngữ pháp suy đoán vừa tự nhiên vừa giàu điểm từ vựng.',
        en: 'C1 examiners reward thoughtful speculation over rigid certainty—you cannot prove what someone in a photo is thinking. Today you train natural hedging phrases and modals of deduction.',
      },
      vocab: [
        {
          en: 'plausible',
          ipa: '/ˈplɔː.zə.bəl/',
          vi: 'hợp lý, có khả năng xảy ra cao (nghe thuyết phục)',
          example: 'A plausible explanation for her tense posture is an approaching deadline.',
          exampleVi: 'Một lời giải thích hợp lý cho tư thế căng thẳng của cô ấy là hạn chót đang cận kề.',
        },
        {
          en: 'presumably',
          ipa: '/prɪˈzuː.mə.bli/',
          vi: 'có lẽ là, theo suy đoán hợp lý thì',
          example: 'Presumably, the participants volunteered for the workshop to sharpen practical skills.',
          exampleVi: 'Có lẽ những người tham gia đã tự nguyện đăng ký hội thảo để trau dồi kỹ năng thực hành.',
        },
        {
          en: 'give the impression',
          ipa: '/ɡɪv ði ɪmˈpreʃ.ən/',
          vi: 'tạo cảm giác như thể, khiến người xem có ấn tượng rằng',
          example: 'The cluttered desk gives the impression that several urgent tasks are colliding at once.',
          exampleVi: 'Chiếc bàn bừa bộn tạo cảm giác như thể nhiều việc gấp đang dồn dập cùng một lúc.',
        },
        {
          en: 'could well be',
          ipa: '/kʊd wel biː/',
          vi: 'rất có thể là (mức suy đoán mạnh vừa phải, tự nhiên chuẩn C1)',
          example: 'He could well be rehearsing a high-stakes pitch rather than merely chatting.',
          exampleVi: 'Anh ấy rất có thể đang tập dượt một bài thuyết trình quan trọng chứ không chỉ trò chuyện suông.',
        },
      ],
      patterns: [
        {
          en: 'Although the scene [gives the impression] of chaos, they [could well be] brainstorming—[presumably] the most [plausible] reading.',
          vi: 'Dù khung cảnh [tạo cảm giác] hỗn loạn, họ [rất có thể đang] động não ý tưởng—[có lẽ] đó là cách hiểu [hợp lý] nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɔː.zə.bəl/ · presumably /prɪˈzuː.mə.bli/',
          ipa: '/ˈplɔː.zə.bəl · prɪˈzuː.mə.bli/',
          tip: {
            vi: 'Nhấn âm PLAW trong "plausible" và âm ZOO trong "presumably".',
            en: 'Stress PLAW in "plausible" and ZOO in "presumably".',
          },
          example: 'plausible · presumably · give the impression · could well be',
        },
      ],
      audioLines: [
        'Every C1 Part 2 prompt asks at least one speculative question—such as how the people might be feeling.',
        'Avoid saying "He is definitely angry"; instead, say he gives the impression of growing impatient.',
        'Modals like could well be and adverbs like presumably signal flexible C1 control.',
        'Offering two plausible interpretations shows depth of thought within your sixty-second window.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn nhận xét Part 2 và chọn phương án đánh giá chuẩn C1 trong bài trắc nghiệm.',
          en: 'Listen to the three Part 2 clips and complete the speculative-language comprehension quiz.',
        },
      ],
      voicePromptEn: 'Judging by their focus, they could well be troubleshooting a launch glitch—presumably the most plausible scenario.',
      voicePromptVi: 'Nhìn độ tập trung của họ, rất có thể họ đang xử lý sự cố ra mắt—có lẽ đó là kịch bản hợp lý nhất.',
      nextDayTeaser: {
        vi: 'Ngày 3: Speaking Part 3 (Collaborative Task) — Trao lời, đón ý & Phát triển ý đồng đội!',
        en: 'Day 3: Speaking Part 3—natural turn-taking and building directly on a partner’s point!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe phần trình bày và nhận xét của giám khảo về Part 2 rồi chọn đáp án đúng.',
          en: 'Listen to each Part 2 sample and examiner commentary, then select the best option.',
        },
        items: [
          {
            id: 'w403-d2-q1',
            audioText: 'Candidate A said, "Both women are very happy because they just got promoted." Unfortunately, treating an assumption as an established fact misses the speculative register required here.',
            question: {
              vi: 'Giám khảo chỉ ra hạn chế nào ở câu trả lời của Thí sinh A?',
              en: 'What flaw does the examiner identify in Candidate A’s response?',
            },
            options: [
              'Speaking too slowly during the opening ten seconds',
              'Stating an unverified assumption as an absolute fact',
              'Using overly complex modal verbs',
              'Ignoring the third photograph completely',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thí sinh A khẳng định chắc nịch họ vừa được thăng chức thay vì dùng ngôn ngữ suy đoán phù hợp.',
              en: 'Candidate A treated a guess as a confirmed fact instead of using speculative hedging.',
            },
          },
          {
            id: 'w403-d2-q2',
            audioText: 'By contrast, Candidate B noted: "Judging by the blueprints spread across the table, they could well be redesigning a tight deadline rather than celebrating."',
            question: {
              vi: 'Vì sao câu của Thí sinh B được đánh giá cao hơn?',
              en: 'Why does Candidate B’s phrasing score higher?',
            },
            options: [
              'It pairs visual evidence with measured modal speculation ("could well be")',
              'It avoids mentioning any objects visible in the picture',
              'It lists every color visible on the table',
              'It uses informal slang to sound dramatic',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Thí sinh B gắn chi tiết quan sát (bản vẽ trên bàn) với cụm suy đoán tinh tế "could well be".',
              en: 'Candidate B links a visual cue (blueprints) to balanced deduction using "could well be."',
            },
          },
          {
            id: 'w403-d2-q3',
            audioText: 'If you run short at forty-five seconds, add a second plausible motive or reflect on how the mood might shift an hour later.',
            question: {
              vi: 'Khi mới nói được 45 giây mà sắp hết ý, giám khảo khuyên làm gì?',
              en: 'What does the speaker advise if you run short of ideas at 45 seconds?',
            },
            options: [
              'Stop early and nod at your partner',
              'Repeat your first comparison sentence word for word',
              'Add an alternative plausible motive or project forward in time',
              'Start describing the border of the prompt card',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Nên bổ sung một giả thuyết hợp lý thứ hai hoặc suy đoán diễn biến ngay sau thời điểm trong ảnh.',
              en: 'Adding a second plausible motive or projecting forward fills the remaining 15 seconds naturally.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-speaking-part3-turn-taking-collaboration',
      title: {
        vi: 'Speaking Part 3: Đón ý bạn thi & Giữ nhịp thảo luận hợp tác',
        en: 'Collaborative Task: Turn-Taking & Building on Ideas',
      },
      subtitle: {
        vi: 'bounce off, piggyback on, steer back, consensus',
        en: 'Turn two monologues into an authentic C1 interaction',
      },
      goal: {
        vi: 'Tạo đối thoại hai chiều thực sự ở Part 3 bằng cách nối tiếp ý của bạn đồng hành, chia thời lượng cân bằng và kéo mạch câu chuyện về đúng đề.',
        en: 'Maintain genuine two-way interaction in Part 3 by echoing, extending, and gracefully redirecting your partner’s ideas.',
      },
      intro: {
        vi: 'Điểm "Interactive Communication" trong Part 3 tụt rất nhanh nếu hai bạn thi thay phiên nhau đọc độc thoại 30 giây mà chẳng ai phản hồi câu của người kia. Hôm nay bạn luyện cách bắt nhịp, mở rộng và dẫn dắt cuộc trò chuyện.',
        en: 'Interactive Communication marks drop fast when two candidates deliver alternating 30-second monologues without acknowledging each other. Today you practice reacting, extending, and steering smoothly.',
      },
      vocab: [
        {
          en: 'bounce off',
          ipa: '/baʊns ɔːf/',
          vi: 'tung hứng ý tưởng qua lại để phát triển thêm với người khác',
          example: 'Let’s bounce a couple of quick ideas off each other before narrowing down the list.',
          exampleVi: 'Mình cùng tung hứng nhanh vài ý tưởng với nhau trước khi thu hẹp danh sách nhé.',
        },
        {
          en: 'piggyback on',
          ipa: '/ˈpɪɡ.i.bæk ɑːn/',
          vi: 'bám tiếp, phát triển nối dài từ ý vừa rồi của ai đó',
          example: 'If I can piggyback on your point about transit, flexible hours would ease rush-hour crowding too.',
          exampleVi: 'Nếu được nối tiếp ý của bạn về giao thông công cộng, giờ làm linh hoạt cũng sẽ giảm ùn tắc giờ cao điểm đấy.',
        },
        {
          en: 'steer back',
          ipa: '/stɪr bæk/',
          vi: 'lái câu chuyện quay trở lại trọng tâm đề bài',
          example: 'That is a fascinating side issue, though let’s steer back to the budget prompt before time runs out.',
          exampleVi: 'Đó là một nhánh phụ thú vị, nhưng mình lái lại về đề bài ngân sách trước khi hết giờ nhé.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung sau thảo luận',
          example: 'Reaching genuine consensus matters less than showing you actively weighed each option together.',
          exampleVi: 'Việc đạt được đồng thuận tuyệt đối không quan trọng bằng việc chứng tỏ hai bạn cùng cân nhắc kỹ từng lựa chọn.',
        },
      ],
      patterns: [
        {
          en: 'To [piggyback on] what you just raised, that also affects cost—let’s [steer back] to the other two prompts so we reach a clear [consensus].',
          vi: 'Để [nối tiếp] điều bạn vừa nêu, yếu tố đó cũng tác động tới chi phí—mình [quay lại] hai gợi ý còn lại để chốt [đồng thuận] rõ ràng nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · piggyback /ˈpɪɡ.i.bæk/',
          ipa: '/kənˈsen.səs · ˈpɪɡ.i.bæk/',
          tip: {
            vi: 'Nhấn âm SEN trong "consensus" và âm đầu PIG trong "piggyback".',
            en: 'Stress SEN in "consensus" and PIG in "piggyback".',
          },
          example: 'bounce off · piggyback on · steer back · consensus',
        },
      ],
      audioLines: [
        'In Part 3, examiners judge how sensitively you respond to what your partner actually said.',
        'Rather than waiting silently for your turn, piggyback on their example with a fresh angle or counterpoint.',
        'If either speaker drifts too far from the spidergram, politely steer the discussion back toward unexamined prompts.',
        'Short, lively exchanges of two or three sentences per turn feel far more natural than rigid speeches.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự thu âm 1 lượt đáp lời bạn thi nối tiếp ý "đào tạo nhân viên" sang yếu tố "chi phí dài hạn".',
          en: 'Listen and record a short collaborative response linking your partner’s point on staff training to long-term retention.',
        },
      ],
      voicePromptEn: 'If I can piggyback on your point, bouncing ideas back and forth helps us reach a sharper consensus.',
      voicePromptVi: 'Nếu được nối tiếp ý của bạn, việc tung hứng ý tưởng qua lại giúp tụi mình đạt được sự đồng thuận sắc nét hơn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Part 3 Giai đoạn chốt quyết định — Cân đo lợi-hại & Nhượng bộ khéo léo!',
        en: 'Day 4: Part 3 Decision Phase—weighing trade-offs and conceding points gracefully!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-speaking-part3-decision-tradeoffs',
      title: {
        vi: 'Part 3 Decision Phase: Cân đo ưu – nhược & Nhượng bộ chiến lược',
        en: 'Decision Phase: Negotiating Priorities & Trade-Offs',
      },
      subtitle: {
        vi: 'outweigh, viability, pivotal, concede',
        en: 'Compare options critically in the final one-minute decision',
      },
      goal: {
        vi: 'Đưa ra quyết định chung trong 1 phút cuối của Part 3 bằng cách so sánh tính khả thi, cân bằng lợi hại và nhượng bộ hợp lý.',
        en: 'Navigate the one-minute decision phase by evaluating viability, weighing trade-offs, and conceding selectively.',
      },
      intro: {
        vi: 'Ở phút quyết định của Part 3 ("Which two factors are most important?"), nhiều thí sinh chỉ lặp lại ý cũ. Ở trình độ C1, bạn phải loại trừ có lý do, chỉ ra yếu tố then chốt và sẵn sàng nhượng bộ một phần để chốt phương án tối ưu.',
        en: 'In the final one-minute decision phase, weaker candidates merely repeat earlier points. At C1, you actively eliminate weaker options, justify what is pivotal, and negotiate a reasoned verdict.',
      },
      vocab: [
        {
          en: 'outweigh',
          ipa: '/ˌaʊtˈweɪ/',
          vi: 'nặng ký hơn, vượt trội hơn (về lợi ích hoặc rủi ro so với phương án khác)',
          example: 'Long-term mentoring benefits easily outweigh the minor upfront scheduling cost.',
          exampleVi: 'Lợi ích cố vấn dài hạn dễ dàng vượt trội so với chi phí sắp xếp lịch nhỏ ban đầu.',
        },
        {
          en: 'viability',
          ipa: '/ˌvaɪ.əˈbɪl.ə.t̬i/',
          vi: 'tính khả thi (có thể vận hành bền vững trong thực tế không)',
          example: 'While appealing in theory, free rooftop gardens raise serious questions about financial viability.',
          exampleVi: 'Dù hấp dẫn về lý thuyết, vườn mái miễn phí đặt ra nhiều câu hỏi về tính khả thi tài chính.',
        },
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.t̬əl/',
          vi: 'mang tính then chốt, xoay chuyển cục diện',
          example: 'Transparent communication plays a pivotal role whenever remote teams scale quickly.',
          exampleVi: 'Giao tiếp minh bạch đóng vai trò then chốt mỗi khi các đội ngũ làm việc từ xa mở rộng nhanh.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'nhượng bộ, công nhận phần đúng trong lập luận của đối phương',
          example: 'I concede that subsidies help initially, yet skills training creates lasting independence.',
          exampleVi: 'Tôi công nhận trợ cấp giúp ích lúc đầu, nhưng đào tạo kỹ năng mới tạo ra sự tự chủ bền vững.',
        },
      ],
      patterns: [
        {
          en: 'I [concede] Option A scores well on speed, yet Option B’s long-term [viability] is [pivotal] and clearly [outweighs] short-term convenience.',
          vi: 'Tôi [công nhận] Phương án A ghi điểm về tốc độ, nhưng [tính khả thi] dài hạn của Phương án B mang tính [then chốt] và rõ ràng [vượt trội] sự tiện lợi ngắn hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'viability /ˌvaɪ.əˈbɪl.ə.t̬i/ · pivotal /ˈpɪv.ə.t̬əl/',
          ipa: '/ˌvaɪ.əˈbɪl.ə.t̬i · ˈpɪv.ə.t̬əl/',
          tip: {
            vi: 'Nhấn âm BIL trong "viability" và âm đầu PIV trong "pivotal".',
            en: 'Stress BIL in "viability" and PIV in "pivotal".',
          },
          example: 'outweigh · viability · pivotal · concede',
        },
      ],
      audioLines: [
        'When the examiner asks you to decide together, shift immediately from listing ideas to ranking them.',
        'You do not have to agree on everything—disagreeing constructively and conceding one detail sounds remarkably authentic.',
        'Explain why one option’s real-world viability outweighs a flashier alternative on the diagram.',
        'Closing cleanly within sixty seconds leaves a crisp final impression of C1 control.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 2 câu cân đo hai phương án: "tăng lương ngắn hạn" vs "đào tạo kỹ năng dài hạn".',
          en: 'Listen and record a two-sentence decision trade-off comparing short-term bonuses with long-term upskilling.',
        },
      ],
      voicePromptEn: 'I concede bonuses motivate quickly, yet upskilling’s long-term viability outweighs short-term perks and remains pivotal.',
      voicePromptVi: 'Tôi công nhận thưởng thúc đẩy nhanh, nhưng tính khả thi dài hạn của đào tạo vượt trội đãi ngộ ngắn hạn và giữ vai trò then chốt.',
      nextDayTeaser: {
        vi: 'Ngày 5: Speaking Part 4 — Trả lời câu hỏi trừu tượng có chiều sâu mà không bị hụt hơi!',
        en: 'Day 5: Speaking Part 4—sustaining nuanced, abstract responses under follow-up probing!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-speaking-part4-abstract-depth',
      title: {
        vi: 'Speaking Part 4: Đào sâu câu hỏi trừu tượng chuẩn C1',
        en: 'Speaking Part 4: Sustaining Abstract & Nuanced Arguments',
      },
      subtitle: {
        vi: 'multifaceted, unintended consequence, systemic, reconcile',
        en: 'Move from personal anecdotes to societal and systemic analysis',
      },
      goal: {
        vi: 'Nâng cấp câu trả lời Part 4 từ ví dụ cá nhân sang phân tích đa chiều, nhìn thấy hệ quả ngoài ý muốn và nguyên nhân mang tính hệ thống.',
        en: 'Elevate Part 4 answers beyond personal anecdotes into multifaceted, systemic analysis with measured nuance.',
      },
      intro: {
        vi: 'Ở Part 4, giám khảo hỏi các câu rộng và trừu tượng ("Liệu công nghệ có làm yếu đi gắn kết cộng đồng?"). Nếu chỉ trả lời "Yes, because my friends use phones", bạn chưa chạm trần C1. Hãy dùng khung 3 lớp: Bối cảnh đa chiều → Hệ quả ngoài ý muốn → Giải pháp dung hòa.',
        en: 'In Part 4, examiners ask broad societal questions. Answering solely with personal stories keeps your response grounded at B2. Use a C1 three-tier frame: multifaceted reality, unintended consequences, and balanced reconciliation.',
      },
      vocab: [
        {
          en: 'multifaceted',
          ipa: '/ˌmʌl.tiˈfæs.ə.t̬ɪd/',
          vi: 'đa diện, có nhiều khía cạnh phức tạp đan xen',
          example: 'Work-life balance is a multifaceted challenge shaped by housing costs as much as company culture.',
          exampleVi: 'Cân bằng công việc – cuộc sống là thách thức đa diện chịu tác động từ giá nhà ở không kém gì văn hóa công ty.',
        },
        {
          en: 'unintended consequence',
          ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɑːn.sə.kwəns/',
          vi: 'hệ quả ngoài ý muốn, tác dụng phụ không lường trước',
          example: 'Strict remote-monitoring software often triggers an unintended consequence: lower trust and higher turnover.',
          exampleVi: 'Phần mềm giám sát làm việc từ xa quá chặt thường gây ra hệ quả ngoài ý muốn là sụt giảm niềm tin và tăng nghỉ việc.',
        },
        {
          en: 'systemic',
          ipa: '/sɪˈstem.ɪk/',
          vi: 'mang tính hệ thống, ăn sâu vào cấu trúc tổng thể',
          example: 'Individual willpower rarely fixes a systemic bottleneck in public transport.',
          exampleVi: 'Nỗ lực cá nhân hiếm khi giải quyết được một nút thắt mang tính hệ thống của giao thông công cộng.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, kết hợp hài hòa hai nhu cầu tưởng chừng đối lập',
          example: 'Cities must reconcile rapid economic growth with affordable neighborhood spaces.',
          exampleVi: 'Các đô thị cần dung hòa tăng trưởng kinh tế nhanh với không gian sống vừa túi tiền.',
        },
      ],
      patterns: [
        {
          en: 'Because this issue is [multifaceted] and rooted in [systemic] pressures, hasty fixes risk [unintended consequences]—we have to [reconcile] both sides.',
          vi: 'Vì vấn đề này [đa diện] và bắt nguồn từ áp lực [hệ thống], các giải pháp vội vàng dễ gây [hệ quả ngoài ý muốn]—ta phải [dung hòa] cả hai phía.',
        },
      ],
      pronunciation: [
        {
          sound: 'multifaceted /ˌmʌl.tiˈfæs.ə.t̬ɪd/ · systemic /sɪˈstem.ɪk/',
          ipa: '/ˌmʌl.tiˈfæs.ə.t̬ɪd · sɪˈstem.ɪk/',
          tip: {
            vi: 'Nhấn âm FAS trong "multifaceted" và âm STEM trong "systemic".',
            en: 'Stress FAS in "multifaceted" and STEM in "systemic".',
          },
          example: 'multifaceted · unintended consequence · systemic · reconcile',
        },
      ],
      audioLines: [
        'Part 4 extends the Part 3 theme into wider social, ethical, and policy territory.',
        'Opening with "It is a multifaceted question" buys natural thinking time while signaling depth.',
        'Pointing out a systemic cause or an unintended consequence immediately lifts your answer above clichés.',
        'Wrap up by showing how two competing priorities can be reconciled in practice.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trả lời trong 35 giây câu hỏi: "Should governments subsidize electric cars or public transit first?"',
          en: 'Listen and record a 35-second Part 4 answer to: "Should cities prioritize public transit or electric-car subsidies?"',
        },
      ],
      voicePromptEn: 'Urban mobility is a multifaceted systemic issue, so policies must reconcile convenience with unintended equity consequences.',
      voicePromptVi: 'Giao thông đô thị là vấn đề hệ thống đa diện, nên chính sách phải dung hòa sự tiện lợi với các hệ quả ngoài ý muốn về công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Phản xạ nhanh so sánh ảnh, nối ý Part 3 & phản biện Part 4!',
        en: 'Day 6: Speed Drill—8-second Part 2, Part 3, and Part 4 speaking reflexes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week403-speaking-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Long Turn, Thảo luận & Lập luận Part 4',
        en: 'Speed Drill: Rapid Part 2, 3 & 4 Speaking Reflexes',
      },
      subtitle: {
        vi: 'pivot smoothly, nuanced angle, succinct, weigh up',
        en: 'Deliver sharp C1 speaking moves within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh các bước chuyển ý then chốt trong bài thi Nói C1: mở đầu so sánh ảnh, đón ý bạn thi và đưa nhận định trừu tượng.',
        en: 'Execute core C1 speaking moves—image comparison, partner handoffs, and abstract weighing—within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill của Tuần 403! Bạn sẽ có 8 giây cho mỗi tình huống thi Nói để bật ngay câu mở đầu so sánh, câu nối ý bạn thi hoặc câu chốt quyết định chuẩn C1.',
        en: 'Welcome to Week 403’s Speed Drill! You have 8 seconds per prompt to fire off crisp C1 openers, collaborative pivots, and balanced Part 4 claims.',
      },
      vocab: [
        {
          en: 'pivot smoothly',
          ipa: '/ˈpɪv.ət ˈsmuːð.li/',
          vi: 'xoay chuyển hướng nói một cách mượt mà',
          example: 'Learning to pivot smoothly keeps a Part 3 pair discussion flowing without awkward pauses.',
          exampleVi: 'Biết xoay chuyển hướng nói mượt mà giúp thảo luận cặp Part 3 trôi chảy không bị khựng.',
        },
        {
          en: 'nuanced angle',
          ipa: '/ˈnuː.ɑːnst ˈæŋ.ɡəl/',
          vi: 'góc nhìn tinh tế, nhiều sắc thái',
          example: 'Adding a nuanced angle turns a simple yes-or-no reply into a memorable C1 answer.',
          exampleVi: 'Thêm một góc nhìn tinh tế biến câu trả lời có-không đơn giản thành phần thể hiện C1 ấn tượng.',
        },
        {
          en: 'succinct',
          ipa: '/səkˈsɪŋkt/',
          vi: 'ngắn gọn súc tích, đúng trọng tâm',
          example: 'Keep Part 3 turns succinct so your partner has equal room to contribute.',
          exampleVi: 'Giữ lượt nói Part 3 ngắn gọn súc tích để bạn thi cũng có không gian đóng góp ngang bằng.',
        },
        {
          en: 'weigh up',
          ipa: '/weɪ ʌp/',
          vi: 'cân nhắc kỹ mặt được và mặt mất',
          example: 'Both candidates paused to weigh up short-term cost against lasting community value.',
          exampleVi: 'Cả hai thí sinh dừng lại cân nhắc giữa chi phí ngắn hạn và giá trị cộng đồng lâu dài.',
        },
      ],
      patterns: [
        {
          en: 'Staying [succinct] lets us [weigh up] each [nuanced angle] and [pivot smoothly] back to our partner.',
          vi: 'Giữ lời nói [súc tích] giúp ta [cân nhắc kỹ] từng [góc nhìn tinh tế] và [chuyển lượt mượt mà] lại cho bạn đồng hành.',
        },
      ],
      pronunciation: [
        {
          sound: 'succinct /səkˈsɪŋkt/ · nuanced /ˈnuː.ɑːnst/',
          ipa: '/səkˈsɪŋkt · ˈnuː.ɑːnst/',
          tip: {
            vi: 'Đọc rõ cụm /-ŋkt/ cuối "succinct" (suk-SINGKT) và giữ âm /-st/ cuối "nuanced".',
            en: 'Release the /-ŋkt/ cluster in "succinct" and keep the /-st/ ending in "nuanced".',
          },
          example: 'pivot smoothly · nuanced angle · succinct · weigh up',
        },
      ],
      audioLines: [
        'In paired speaking tests, long rambling speeches crowd out interaction and dilute your best vocabulary.',
        'Aim for succinct turns that open space for your partner while weaving in one nuanced angle.',
        'When time is short, weigh up two contrasting criteria aloud and pivot smoothly to invite agreement.',
        'Test those exact reflexes across today’s three eight-second drills.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu với âm đuôi rõ ràng và ngữ điệu tự nhiên.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each with crisp endings and natural rhythm.',
        },
      ],
      voicePromptEn: 'Keeping each turn succinct while weighing up a nuanced angle lets you pivot smoothly in Part 3.',
      voicePromptVi: 'Giữ mỗi lượt nói súc tích khi cân nhắc góc nhìn tinh tế giúp bạn chuyển nhịp mượt mà ở Part 3.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai mô phỏng Speaking Parts 3 & 4 cùng bạn thi Liam!',
        en: 'Day 7: Role-play a live CAE Speaking Parts 3 & 4 interaction with partner Liam!',
      },
      speedDrill: [
        {
          id: 'w403-sd1',
          promptEn: 'Part 2 Opener: Compare a solo hiker and a crowded marathon runner in one succinct comparative sentence.',
          promptVi: 'Mở đầu Part 2: So sánh người leo núi một mình và người chạy marathon đông đúc trong một câu súc tích.',
          sampleAnswerEn: 'Juxtaposing both scenes reveals a common denominator of endurance, yet they stand in stark contrast in social energy.',
          sampleAnswerVi: 'Đặt hai khung hình cạnh nhau cho thấy mẫu số chung là sức bền, nhưng chúng tương phản rõ rệt về năng lượng kết nối.',
          targetSeconds: 8,
        },
        {
          id: 'w403-sd2',
          promptEn: 'Part 3 Handoff: Your partner praised free coworking hubs; piggyback on that point and bring up cost viability.',
          promptVi: 'Nối ý Part 3: Bạn thi vừa khen mô hình không gian làm việc miễn phí; hãy nối ý và đưa vào câu hỏi về tính khả thi tài chính.',
          sampleAnswerEn: 'If I can piggyback on your point, free hubs foster community, though we should weigh up their financial viability too—what do you think?',
          sampleAnswerVi: 'Nếu được nối tiếp ý bạn, không gian miễn phí giúp gắn kết cộng đồng, nhưng mình cũng nên cân nhắc tính khả thi tài chính—bạn nghĩ sao?',
          targetSeconds: 8,
        },
        {
          id: 'w403-sd3',
          promptEn: 'Part 4 Depth: Someone claims four-day workweeks always boost output. Offer a nuanced systemic caveat.',
          promptVi: 'Chiều sâu Part 4: Có ý kiến cho rằng tuần làm việc 4 ngày luôn tăng năng suất. Đưa ra một lưu ý tinh tế mang tính hệ thống.',
          sampleAnswerEn: 'It is a multifaceted shift—compression could well backfire with burnout as an unintended consequence unless workloads are reconciled.',
          sampleAnswerVi: 'Đó là thay đổi đa diện—nén lịch có thể phản tác dụng gây kiệt sức như hệ quả ngoài ý muốn nếu khối lượng việc không được điều chỉnh.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week403-speaking-simulation-roleplay',
      title: {
        vi: 'Nhập vai: Mô phỏng thi Nói C1 (Parts 3 & 4) cùng Liam',
        en: 'Role-Play: Live C1 Speaking Parts 3 & 4 Simulation',
      },
      subtitle: {
        vi: 'strike a balance, compelling case, common ground, wrap up',
        en: '6-turn interactive paired speaking simulation with Liam',
      },
      goal: {
        vi: 'Thực hành trọn vẹn phần thảo luận hợp tác và trả lời nối tiếp Part 4 cùng bạn thi Liam với nhịp tương tác tự nhiên chuẩn C1.',
        en: 'Execute a complete Part 3 negotiation and Part 4 follow-up exchange with fellow candidate Liam at C1 pace.',
      },
      intro: {
        vi: 'Bạn và bạn thi Liam đang bước vào phòng thi Nói C1. Đề bài Part 3 yêu cầu thảo luận các giải pháp cải thiện sức khỏe tinh thần tại đô thị, sau đó chuyển sang câu hỏi trừu tượng Part 4. Hãy phối hợp thật ăn ý!',
        en: 'You and fellow candidate Liam are in the C1 Speaking exam room tackling urban well-being initiatives in Part 3 before pivoting to a Part 4 follow-up. Keep the interaction balanced and sharp.',
      },
      vocab: [
        {
          en: 'strike a balance',
          ipa: '/straɪk ə ˈbæl.əns/',
          vi: 'tìm ra điểm cân bằng hợp lý giữa hai yếu tố đối lập',
          example: 'Municipal budgets must strike a balance between visible parks and quiet mental-health clinics.',
          exampleVi: 'Ngân sách thành phố cần cân bằng giữa công viên dễ thấy và các phòng khám sức khỏe tâm thần thầm lặng.',
        },
        {
          en: 'compelling case',
          ipa: '/kəmˈpel.ɪŋ keɪs/',
          vi: 'lập luận thuyết phục, có sức nặng',
          example: 'Liam made a compelling case for subsidizing neighborhood sports centers first.',
          exampleVi: 'Liam đã đưa ra lập luận thuyết phục cho việc ưu tiên trợ cấp trung tâm thể thao khu dân cư.',
        },
        {
          en: 'common ground',
          ipa: '/ˌkɑː.mən ˈɡraʊnd/',
          vi: 'điểm chung, tiếng nói chung',
          example: 'Even when priorities differ, finding common ground early speeds up the decision phase.',
          exampleVi: 'Ngay cả khi ưu tiên khác nhau, tìm được điểm chung sớm sẽ giúp chốt quyết định nhanh hơn.',
        },
        {
          en: 'wrap up',
          ipa: '/ræp ʌp/',
          vi: 'khép lại, chốt gọn cuộc thảo luận',
          example: 'To wrap up cleanly, summarize the single option both partners endorsed.',
          exampleVi: 'Để khép lại gọn gàng, hãy tóm lược phương án duy nhất mà cả hai cùng đồng ý.',
        },
      ],
      patterns: [
        {
          en: 'You make a [compelling case], and we share [common ground] on access—let’s [strike a balance] to [wrap up] our choice.',
          vi: 'Bạn đưa ra [lập luận rất thuyết phục], và tụi mình có [điểm chung] về khả năng tiếp cận—hãy [cân bằng] để [chốt lại] lựa chọn nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'compelling /kəmˈpel.ɪŋ/ · common ground /ˌkɑː.mən ˈɡraʊnd/',
          ipa: '/kəmˈpel.ɪŋ · ˌkɑː.mən ˈɡraʊnd/',
          tip: {
            vi: 'Nhấn âm PEL trong "compelling" và giữ rõ âm /nd/ cuối "ground".',
            en: 'Stress PEL in "compelling" and release the final /-nd/ in "ground".',
          },
          example: 'strike a balance · compelling case · common ground · wrap up',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Liam',
          text: 'Shall we start with car-free Sundays? They clearly evoke community spirit without huge permanent infrastructure costs.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'You make a compelling case—and to piggyback on that, low cost boosts long-term viability, though commuters might face delays.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Liam',
          text: 'Fair caveat. What about funding free community gyms instead? Would that outweigh temporary street closures?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I concede gyms offer year-round access, yet green spaces reach every age group—perhaps we can strike a balance between both.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Liam',
          text: 'Agreed, that gives us solid common ground. Ready to wrap up with green walkways and subsidized classes?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Absolutely—paired together, they address a multifaceted systemic need without unintended financial strain.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tương tác Parts 3 & 4 cùng Liam và tự thu âm một câu chốt quyết định 20 giây.',
          en: 'Complete all 6 Parts 3 & 4 turns with Liam and record a 20-second final decision summary.',
        },
      ],
      voicePromptEn: 'Finding common ground early lets partners strike a balance and wrap up with a compelling case.',
      voicePromptVi: 'Tìm được điểm chung sớm giúp hai bạn thi cân bằng quan điểm và khép lại bằng một lập luận thuyết phục.',
      nextDayTeaser: {
        vi: 'Tuần 404: Luyện đề Viết C1 — Viết Bài luận (Essay) & Báo cáo (Report) trong giới hạn giờ!',
        en: 'Week 404: C1 Timed Writing—Essay & Executive Report Sprint!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phòng thi Nói C1 (Parts 3 & 4) cùng bạn thi Liam: thảo luận giải pháp nâng cao sức khỏe tinh thần đô thị và chốt phương án tối ưu.',
          en: 'Live C1 Speaking Parts 3 & 4 simulation with co-candidate Liam on urban well-being priorities.',
        },
        partnerName: 'Liam',
        learnerRole: 'Thí sinh đối thoại (Co-Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s bounce ideas off each other on urban well-being. I think expanding neighborhood parks is pivotal because green space reduces stress immediately. How do you see it?',
            vi: 'Mình cùng tung hứng ý tưởng về sức khỏe tinh thần đô thị nhé. Mình thấy mở rộng công viên khu dân cư là then chốt vì không gian xanh giảm căng thẳng ngay. Bạn thấy sao?',
          },
          {
            speaker: 'learner',
            en: 'You make a compelling case—and if I can piggyback on that, parks also offer broad viability across ages, though maintenance costs could well strain smaller districts.',
            vi: 'Bạn lập luận thuyết phục đấy—và nối tiếp ý đó, công viên còn có tính khả thi rộng khắp các lứa tuổi, dù chi phí bảo trì rất có thể gây áp lực cho các quận nhỏ.',
            hint: {
              vi: 'Dùng "compelling case", "piggyback on", "viability" và "could well".',
              en: 'Use "compelling case", "piggyback on", "viability", and "could well".',
            },
          },
          {
            speaker: 'partner',
            en: 'True. What about funding free evening counseling hubs instead? Would targeted support outweigh general green zones?',
            vi: 'Đúng vậy. Còn việc tài trợ các trung tâm tư vấn miễn phí buổi tối thì sao? Hỗ trợ chuyên sâu có vượt trội hơn không gian xanh đại trà không?',
          },
          {
            speaker: 'learner',
            en: 'I concede clinics address severe anxiety directly, yet their stigma can be an unintended consequence—so finding common ground by pairing outdoor hubs with discreet clinics makes sense.',
            vi: 'Tôi công nhận phòng khám xử lý trực diện lo âu nặng, nhưng e ngại định kiến có thể là hệ quả ngoài ý muốn—nên tìm điểm chung bằng cách kết hợp không gian mở và tư vấn kín đáo sẽ hợp lý hơn.',
            hint: {
              vi: 'Dùng "concede", "unintended consequence" và "common ground".',
              en: 'Use "concede", "unintended consequence", and "common ground".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart compromise. Now we only have twenty seconds to decide which single priority city hall should fund first—shall we wrap up?',
            vi: 'Thỏa hiệp hay đấy. Giờ tụi mình chỉ còn hai mươi giây để chốt ưu tiên số một cho tòa thị chính—mình khép lại luôn nhé?',
          },
          {
            speaker: 'learner',
            en: 'Let’s steer back to our top two criteria and strike a balance: accessible neighborhood parks first, since their preventive reach outweighs single-purpose clinics.',
            vi: 'Hãy quay lại hai tiêu chí hàng đầu và giữ thế cân bằng: ưu tiên công viên khu dân cư dễ tiếp cận trước, vì tầm phủ phòng ngừa của nó vượt trội phòng khám đơn lẻ.',
            hint: {
              vi: 'Dùng "steer back", "strike a balance" và "outweighs".',
              en: 'Use "steer back", "strike a balance", and "outweighs".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_404 = buildWeekLessons({
  weekNumber: 404,
  level: 'Level B2→C1',
  weekTitleVi: 'Luyện đề Viết C1: Bài luận & Báo cáo trong giới hạn giờ',
  weekTitleEn: 'C1 Timed Writing: Essay & Report Sprint',
  days: [
    {
      dayNumber: 1,
      slug: 'c1-essay-framing-balanced-thesis',
      title: {
        vi: 'C1 Discursive Essay: Dựng luận điểm sắc bén trong 5 phút đầu',
        en: 'C1 Discursive Essay: Framing a Crisp Thesis Under Pressure',
      },
      subtitle: {
        vi: 'contentious, warrant scrutiny, prevailing view, underscore',
        en: 'Move past generic templates and anchor two prompt criteria early',
      },
      goal: {
        vi: 'Lập dàn ý và viết đoạn mở bài luận C1 trong 5 phút đầu mà không sa vào các câu sáo rỗng kiểu "Nowadays, people have different opinions".',
        en: 'Outline and draft a sharp C1 essay introduction within five minutes without relying on hollow B2 clichés.',
      },
      intro: {
        vi: 'Ở đề Viết CAE Part 1 (220–260 từ trong ~45 phút), 5 phút lập dàn ý quyết định mạch lạc cả bài. Thay vì mở đầu chung chung sáo rỗng, hãy định vị ngay tranh luận cốt lõi và nêu rõ hai yếu tố bạn sẽ đánh giá.',
        en: 'In a timed 45-minute C1 Essay, five minutes of outlining prevent structural drift. Skip tired "since the dawn of time" openers—frame why the debate matters and commit clearly to your two chosen criteria.',
      },
      vocab: [
        {
          en: 'contentious',
          ipa: '/kənˈten.ʃəs/',
          vi: 'gây nhiều tranh cãi, dễ làm chia rẽ quan điểm',
          example: 'Whether cities should charge congestion fees on all commuters remains a contentious issue.',
          exampleVi: 'Việc các thành phố có nên thu phí ùn tắc đối với mọi người đi làm hay không vẫn là vấn đề gây nhiều tranh cãi.',
        },
        {
          en: 'warrant scrutiny',
          ipa: '/ˈwɔːr.ənt ˈskruː.t̬ə.ni/',
          vi: 'đáng được soi xét, phân tích kỹ lưỡng',
          example: 'While both funding and regulation warrant scrutiny, public oversight proves decisive.',
          exampleVi: 'Dù cả nguồn vốn lẫn quy định đều đáng được xem xét kỹ, sự giám sát công khai mới mang tính quyết định.',
        },
        {
          en: 'prevailing view',
          ipa: '/prɪˈveɪ.lɪŋ vjuː/',
          vi: 'quan điểm phổ biến, luồng ý kiến chiếm ưu thế hiện nay',
          example: 'The prevailing view assumes technology alone speeds learning, yet coaching quality matters more.',
          exampleVi: 'Quan điểm phổ biến cho rằng riêng công nghệ sẽ đẩy nhanh việc học, nhưng chất lượng hướng dẫn mới quan trọng hơn.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh, làm nổi bật tầm quan trọng',
          example: 'Recent urban audits underscore the urgency of linking transit upgrades with affordable housing.',
          exampleVi: 'Các đợt rà soát đô thị gần đây nhấn mạnh tính cấp bách của việc gắn nâng cấp giao thông với nhà ở vừa túi tiền.',
        },
      ],
      patterns: [
        {
          en: 'Although the [prevailing view] favors quick fixes, this [contentious] debate [underscores] why long-term incentives [warrant scrutiny].',
          vi: 'Dù [quan điểm phổ biến] nghiêng về giải pháp nhanh, cuộc tranh luận [gây tranh cãi] này [nhấn mạnh] lý do các cơ chế khuyến khích dài hạn [đáng được soi xét kỹ].',
        },
      ],
      pronunciation: [
        {
          sound: 'contentious /kənˈten.ʃəs/ · scrutiny /ˈskruː.t̬ə.ni/',
          ipa: '/kənˈten.ʃəs · ˈskruː.t̬ə.ni/',
          tip: {
            vi: 'Nhấn âm TEN trong "contentious" (/ʃəs/ nhẹ cuối) và âm đầu SKROO trong "scrutiny".',
            en: 'Stress TEN in "contentious" and SKROO in "scrutiny".',
          },
          example: 'contentious · warrant scrutiny · prevailing view · underscore',
        },
      ],
      audioLines: [
        'In a timed C1 essay, strong introductions accomplish two moves in under fifty words.',
        'First, acknowledge why the topic is contentious without recycling overused textbook slogans.',
        'Second, state which two prompts warrant scrutiny and signal your overall verdict upfront.',
        'That disciplined opening anchors every body paragraph when the clock speeds up.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói thành lời một câu mở bài 25 giây cho chủ đề "AI grading in universities".',
          en: 'Listen and speak aloud a 25-second C1 essay thesis on "automated AI grading in universities."',
        },
      ],
      voicePromptEn: 'Although the prevailing view highlights convenience, this contentious shift underscores why transparency warrants scrutiny.',
      voicePromptVi: 'Dù quan điểm phổ biến nhấn mạnh sự tiện lợi, thay đổi gây tranh cãi này cho thấy vì sao tính minh bạch đáng được soi xét kỹ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Triển khai đoạn thân bài mạch lạc & Bài nghe kiểm tra liên kết đoạn C1!',
        en: 'Day 2: Cohesive paragraphing & concession without clichés—plus a listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'c1-essay-cohesive-paragraphing-concession',
      title: {
        vi: 'Thân bài luận C1: Nhượng bộ tinh tế & Nối ý không sáo rỗng',
        en: 'Cohesive Body Paragraphs & Concession Without Clichés',
      },
      subtitle: {
        vi: 'granted, conversely, stem from, exacerbate',
        en: 'Replace mechanical linkers with natural lexical cohesion',
      },
      goal: {
        vi: 'Xây dựng đoạn thân bài C1 theo chuỗi: Luận điểm → Giải thích nguyên nhân → Nhượng bộ phản biện → Khẳng định giá trị.',
        en: 'Build tight C1 body paragraphs using causal precision and natural concession rather than mechanical "Firstly / Secondly" openers.',
      },
      intro: {
        vi: 'Giám khảo Viết C1 rất dị ứng với kiểu bài lạm dụng "First of all / On the one hand / Last but not least" ở đầu mỗi đoạn. Thay vào đó, hãy liên kết bằng nghĩa thực của động từ nguyên nhân – hệ quả và cấu trúc nhượng bộ gọn sắc.',
        en: 'C1 writing examiners penalize robotic signposts like "First of all" and "On the other hand" forced onto every paragraph. Real C1 cohesion flows from causal verbs and crisp concessions embedded inside sentences.',
      },
      vocab: [
        {
          en: 'granted',
          ipa: '/ˈɡræn.t̬ɪd/',
          vi: 'công nhận rằng, đành rằng (mở đầu vế nhượng bộ súc tích trước khi phản biện)',
          example: 'Granted, digital textbooks cut printing waste; nevertheless, screen fatigue limits deep reading.',
          exampleVi: 'Đành rằng sách giáo khoa số giảm lãng phí in ấn; tuy vậy, mỏi mắt vì màn hình lại hạn chế khả năng đọc sâu.',
        },
        {
          en: 'conversely',
          ipa: '/kənˈvɜːrs.li/',
          vi: 'ngược lại, ở chiều đối lập hoàn toàn',
          example: 'Underfunded libraries widen gaps; conversely, open neighborhood hubs lift literacy quickly.',
          exampleVi: 'Thư viện thiếu vốn làm rộng thêm khoảng cách; ngược lại, các trung tâm mở khu dân cư nâng cao văn hóa đọc rất nhanh.',
        },
        {
          en: 'stem from',
          ipa: '/stem frʌm/',
          vi: 'bắt nguồn từ, xuất phát từ (nguyên nhân sâu xa)',
          example: 'Many writing errors stem from drafting without mapping topic sentences first.',
          exampleVi: 'Nhiều lỗi viết bài bắt nguồn từ việc đặt bút viết ngay mà chưa phác thảo câu chủ đề trước.',
        },
        {
          en: 'exacerbate',
          ipa: '/ɪɡˈzæs.ɚ.beɪt/',
          vi: 'làm trầm trọng thêm (một vấn đề vốn đã khó)',
          example: 'Padding essays with empty synonyms only exacerbates weak argument structure.',
          exampleVi: 'Nhồi nhét từ đồng nghĩa rỗng chỉ làm trầm trọng thêm cấu trúc lập luận yếu.',
        },
      ],
      patterns: [
        {
          en: '[Granted], rapid expansion cuts unit costs; [conversely], rushing rollout [exacerbates] defects that [stem from] thin training.',
          vi: '[Đành rằng] mở rộng nhanh giúp giảm chi phí đơn vị; [ngược lại], triển khai vội vàng lại [làm trầm trọng thêm] các lỗi [bắt nguồn từ] khâu đào tạo mỏng.',
        },
      ],
      pronunciation: [
        {
          sound: 'conversely /kənˈvɜːrs.li/ · exacerbate /ɪɡˈzæs.ɚ.beɪt/',
          ipa: '/kənˈvɜːrs.li · ɪɡˈzæs.ɚ.beɪt/',
          tip: {
            vi: 'Nhấn âm VERSE trong "conversely" và âm ZAS trong "exacerbate" (ex-ZAS-er-bayt).',
            en: 'Stress VERSE in "conversely" and ZAS in "exacerbate" (ig-ZAS-er-bayt).',
          },
          example: 'granted · conversely · stem from · exacerbate',
        },
      ],
      audioLines: [
        'Examiners recognize C1 writing within two body paragraphs because ideas interlock naturally.',
        'Instead of announcing "On the contrary," open a concession cleanly with "Granted," followed by a sharp counterpoint.',
        'Verbs like stem from and exacerbate carry logical links inside the clause itself.',
        'Check each paragraph’s opening sentence—does it advance the thesis rather than repeat it?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 nhận xét chấm bài Viết C1 và hoàn thành bài trắc nghiệm về liên kết đoạn văn.',
          en: 'Listen to the three C1 Writing examiner notes and answer the paragraph-cohesion quiz.',
        },
      ],
      voicePromptEn: 'Granted, strict word limits feel tight; conversely, padding sentences exacerbates flaws that stem from vague planning.',
      voicePromptVi: 'Đành rằng giới hạn từ nghe hơi gò bó; ngược lại, kéo dài câu sáo rỗng lại làm trầm trọng thêm lỗi bắt nguồn từ lập dàn ý mơ hồ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Cấu trúc Báo cáo (Report) chuẩn học thuật & công sở C1!',
        en: 'Day 3: Executive & Academic Report Structure—headings, objective tone, and clarity!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe tiêu chí chấm Cohesion & Coherence trong bài Viết C1 và chọn đáp án đúng.',
          en: 'Listen to each C1 Writing cohesion critique and choose the best answer.',
        },
        items: [
          {
            id: 'w404-d2-q1',
            audioText: 'Strong C1 essays avoid starting every paragraph with mechanical signposts like "Firstly, Secondly, In conclusion" and instead link ideas through lexical reference.',
            question: {
              vi: 'Theo đoạn nghe, điều gì giúp bài luận C1 đạt điểm liên kết cao hơn các bài B2?',
              en: 'According to the clip, what elevates C1 essay cohesion above B2?',
            },
            options: [
              'Linking ideas via lexical reference rather than mechanical openers',
              'Adding "First and foremost" to every topic sentence',
              'Writing single-sentence paragraphs for dramatic impact',
              'Using exclamation marks to emphasize conclusions',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Bài C1 liên kết ý bằng từ vựng và tham chiếu ngữ nghĩa thay vì các từ nối máy móc đầu đoạn.',
              en: 'C1 essays connect arguments through lexical reference rather than formulaic signposts.',
            },
          },
          {
            id: 'w404-d2-q2',
            audioText: 'When conceding an opposing view with "Granted," keep the concession brief so your own core evaluation still dominates the paragraph.',
            question: {
              vi: 'Giám khảo khuyên gì khi sử dụng cấu trúc nhượng bộ với "Granted"?',
              en: 'What does the speaker advise when using "Granted" for concession?',
            },
            options: [
              'Devote two full paragraphs solely to the opposing side',
              'Keep the concession concise so your main evaluation stays dominant',
              'Place "Granted" only at the end of the conclusion',
              'Avoid supporting examples after a concession',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Giữ vế nhượng bộ ngắn gọn để lập luận đánh giá chính của bạn vẫn làm chủ đoạn văn.',
              en: 'Keep the concession brief so your core evaluation dominates the paragraph.',
            },
          },
          {
            id: 'w404-d2-q3',
            audioText: 'If you realize halfway through paragraph two that your example contradicts your thesis, reframe it as a counterexample rather than erasing four lines.',
            question: {
              vi: 'Khi đang viết dở dưới áp lực giờ mà lỡ nêu ví dụ hơi ngược luận điểm, bạn nên xử lý thế nào?',
              en: 'What is the smartest timed-sprint fix if an example seems to undercut your thesis?',
            },
            options: [
              'Cross out the entire paragraph and restart',
              'Leave it unlinked and move to the conclusion',
              'Pivot with a concession word like "Granted" or "Conversely" to frame it as nuance',
              'Copy the prompt wording again to fill the space',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Chuyển hướng bằng "Granted" hay "Conversely" biến ví dụ đó thành điểm phản biện tinh tế mà không mất thời gian viết lại.',
              en: 'Framing it as a nuance or counterexample via "Granted" or "Conversely" saves time and boosts sophistication.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'c1-report-structure-objective-register',
      title: {
        vi: 'Viết Báo cáo C1 (Report): Tiêu đề sắc gọn & Văn phong khách quan',
        en: 'C1 Report Writing: Headings, Remit & Objective Register',
      },
      subtitle: {
        vi: 'commission, remit, prevailing bottleneck, streamline',
        en: 'Deliver clear findings using crisp section headings and impersonal tone',
      },
      goal: {
        vi: 'Tổ chức một bản Báo cáo C1 đúng bố cục tiêu đề mục, giữ giọng văn khách quan trung lập và tóm tắt hiện trạng sắc bén.',
        en: 'Structure a C1 Report with clear headings, objective impersonal phrasing, and concise findings.',
      },
      intro: {
        vi: 'Khác với Essay dùng để tranh luận, Report trong Part 2 là văn bản thực tế gửi quản lý hoặc ban tổ chức—bắt buộc có tiêu đề từng mục rõ ràng, mục đích mở đầu chuẩn xác ("The purpose of this report is...") và giọng văn trung lập.',
        en: 'Unlike an Essay, a C1 Part 2 Report addresses a specific stakeholder. It demands crisp section headings, a clear statement of remit in the opening, and a measured, impersonal register throughout.',
      },
      vocab: [
        {
          en: 'commission',
          ipa: '/kəˈmɪʃ.ən/',
          vi: 'đặt hàng, giao nhiệm vụ thực hiện (một báo cáo hoặc đánh giá)',
          example: 'This report was commissioned to evaluate onboarding satisfaction across three regional hubs.',
          exampleVi: 'Báo cáo này được giao thực hiện nhằm đánh giá mức độ hài lòng khi hội nhập tại ba trung tâm khu vực.',
        },
        {
          en: 'remit',
          ipa: '/ˈriː.mɪt/',
          vi: 'phạm vi nhiệm vụ, thẩm quyền xử lý của báo cáo hoặc ủy ban',
          example: 'Within its remit, the audit focuses strictly on training access and lab equipment upkeep.',
          exampleVi: 'Trong phạm vi nhiệm vụ, đợt rà soát tập trung chặt vào khả năng tiếp cận đào tạo và bảo trì thiết bị phòng lab.',
        },
        {
          en: 'prevailing bottleneck',
          ipa: '/prɪˈveɪ.lɪŋ ˈbɑːt̬.əl.nek/',
          vi: 'nút thắt cổ chai phổ biến đang cản trở quy trình',
          example: 'Survey respondents cited slow IT ticket turnaround as the prevailing bottleneck.',
          exampleVi: 'Người trả lời khảo sát chỉ ra tốc độ xử lý yêu cầu CNTT chậm là nút thắt phổ biến hiện nay.',
        },
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh gọn hóa, hợp lý hóa cho chạy trơn tru hơn',
          example: 'Consolidating duplicate forms would streamline registration for incoming interns.',
          exampleVi: 'Gộp các biểu mẫu trùng lặp sẽ tinh gọn quy trình đăng ký cho thực tập sinh mới.',
        },
      ],
      patterns: [
        {
          en: 'As [commissioned], the [remit] of this report is to pinpoint [prevailing bottlenecks] and propose measures to [streamline] operations.',
          vi: 'Theo đúng yêu cầu được [giao phó], [phạm vi] của báo cáo này là chỉ rõ các [nút thắt hiện hữu] và đề xuất biện pháp [tinh gọn] vận hành.',
        },
      ],
      pronunciation: [
        {
          sound: 'commission /kəˈmɪʃ.ən/ · remit /ˈriː.mɪt/',
          ipa: '/kəˈmɪʃ.ən · ˈriː.mɪt/',
          tip: {
            vi: 'Nhấn âm MISH trong "commission" và âm đầu REE trong danh từ "remit".',
            en: 'Stress MISH in "commission" and REE in the noun "remit".',
          },
          example: 'commission · remit · prevailing bottleneck · streamline',
        },
      ],
      audioLines: [
        'A C1 Report succeeds on visual scannability as much as vocabulary.',
        'Open under an Introduction heading by stating why the report was commissioned and defining its remit.',
        'Use impersonal findings language—such as "respondents noted a prevailing bottleneck"—rather than emotional complaints.',
        'Close with concrete steps designed to streamline workflows rather than vague wishes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói to đoạn mở đầu 20 giây cho một Báo cáo đánh giá thư viện trường đại học.',
          en: 'Listen and speak aloud a 20-second Report opening evaluating university library facilities.',
        },
      ],
      voicePromptEn: 'Within its remit, this commissioned report identifies the prevailing bottleneck and outlines how to streamline access.',
      voicePromptVi: 'Trong phạm vi nhiệm vụ, báo cáo được giao này chỉ ra nút thắt hiện hữu và phác thảo cách tinh gọn quy trình tiếp cận.',
      nextDayTeaser: {
        vi: 'Ngày 4: Viết Đề xuất & Kiến nghị (Proposal & Recommendations) thuyết phục chuẩn C1!',
        en: 'Day 4: Proposal & Recommendation Register—turning findings into actionable remedies!',
      },
    },
    {
      dayNumber: 4,
      slug: 'c1-proposal-recommendations-register',
      title: {
        vi: 'Viết Đề xuất & Kiến nghị (Proposal): Hành động cụ thể & Thuyết phục',
        en: 'Proposal & Recommendation Register: Actionable Remedies',
      },
      subtitle: {
        vi: 'viable, phased rollout, allocate, mitigate',
        en: 'Frame recommendations with clear feasibility and expected payoff',
      },
      goal: {
        vi: 'Viết mục kiến nghị trong Report và Proposal bằng động từ gợi ý trang trọng, lộ trình triển khai rõ ràng và dự đoán giảm thiểu rủi ro.',
        en: 'Write persuasive C1 recommendations using formal modals, phased implementation, and explicit risk mitigation.',
      },
      intro: {
        vi: 'Phần kết yếu nhất của học viên khi viết Report/Proposal là câu kiểu "I hope the manager will fix this soon." Ở C1, mọi kiến nghị phải trả lời được: Làm gì? Phân bổ nguồn lực ra sao? Triển khai theo giai đoạn nào? Giảm rủi ro gì?',
        en: 'The weakest ending in a Report or Proposal is "I hope the boss fixes this soon." At C1, every recommendation must specify what action to take, how to allocate resources, and which risk it mitigates.',
      },
      vocab: [
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi, có thể áp dụng hiệu quả trong thực tế',
          example: 'Converting the basement into a quiet study lounge offers a financially viable remedy.',
          exampleVi: 'Cải tạo tầng hầm thành phòng tự học yên tĩnh là giải pháp khả thi về mặt tài chính.',
        },
        {
          en: 'phased rollout',
          ipa: '/feɪzd ˈroʊl.aʊt/',
          vi: 'triển khai theo từng giai đoạn (thay vì làm ồ ạt một lúc)',
          example: 'A phased rollout starting with two pilot floors minimizes disruption during exam month.',
          exampleVi: 'Triển khai theo từng giai đoạn bắt đầu từ hai tầng thí điểm giúp giảm thiểu xáo trộn trong tháng thi.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (ngân sách, thời gian, nhân lực)',
          example: 'Management should allocate ten percent of the Q3 surplus to ergonomic seating.',
          exampleVi: 'Ban quản lý nên phân bổ mười phần trăm thặng dư quý 3 cho ghế ngồi công thái học.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm nhẹ, làm dịu bớt tác động tiêu cực',
          example: 'Extended evening hours would mitigate peak overcrowding between four and seven p.m.',
          exampleVi: 'Mở rộng khung giờ buổi tối sẽ giảm nhẹ tình trạng quá tải cao điểm từ bốn đến bảy giờ tối.',
        },
      ],
      patterns: [
        {
          en: 'It is recommended that the committee [allocate] funds for a [phased rollout], a [viable] step to [mitigate] disruption.',
          vi: 'Kiến nghị ủy ban [phân bổ] kinh phí cho một đợt [triển khai theo giai đoạn], một bước đi [khả thi] nhằm [giảm nhẹ] xáo trộn.',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate /ˈæl.ə.keɪt/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈæl.ə.keɪt · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Nhấn âm đầu AL trong "allocate" và MIT trong "mitigate"; giữ âm /-eɪt/ rõ cuối từ.',
            en: 'Stress AL in "allocate" and MIT in "mitigate", finishing cleanly on /-eɪt/.',
          },
          example: 'viable · phased rollout · allocate · mitigate',
        },
      ],
      audioLines: [
        'Proposals differ from reports because they look primarily forward, persuading readers to fund a new initiative.',
        'Replace weak phrases like "we should try" with "it is recommended that leadership allocate targeted resources."',
        'Suggesting a phased rollout signals practical maturity rather than unrealistic idealism.',
        'Always link each recommendation to the exact problem it is designed to mitigate.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói thành lời một kiến nghị 25 giây dùng đủ "allocate", "phased rollout" và "mitigate".',
          en: 'Listen and record a 25-second recommendation integrating "allocate," "phased rollout," and "mitigate."',
        },
      ],
      voicePromptEn: 'Allocating modest seed funds to a phased rollout is a viable way to mitigate commuter congestion.',
      voicePromptVi: 'Phân bổ ngân sách khởi điểm vừa phải cho đợt triển khai theo giai đoạn là cách khả thi để giảm nhẹ ùn tắc đi lại.',
      nextDayTeaser: {
        vi: 'Ngày 5: Biên tập nước rút 5 phút cuối — Cắt chữ thừa & Nâng cấp từ vựng C1!',
        en: 'Day 5: Timed Sprint Editing—cutting redundancy and sharpening C1 precision!',
      },
    },
    {
      dayNumber: 5,
      slug: 'c1-timed-writing-sprint-editing',
      title: {
        vi: 'Biên tập nước rút 5 phút cuối: Cắt chữ thừa & Nâng cấp văn phong',
        en: 'Timed Sprint Editing: Cutting Wordiness & Upgrading Register',
      },
      subtitle: {
        vi: 'concise, redundant, sharpen, overhaul',
        en: 'Turn a rushed 260-word draft into polished C1 prose in five minutes',
      },
      goal: {
        vi: 'Biết cách rà soát bài viết trong 5 phút cuối giờ để loại bỏ cụm từ rườm rà, sửa lỗi hòa hợp chủ–vị và nâng cấp động từ tầm B1 lên C1.',
        en: 'Execute a disciplined five-minute final edit to trim redundant phrasing, fix agreement slips, and upgrade flat verbs.',
      },
      intro: {
        vi: 'Rất nhiều thí sinh viết đến phút thứ 45 mới đặt bút xuống và nộp luôn bản nháp đầy lỗi chính tả hoặc lặp chữ! Dành riêng 5 phút cuối để rà soát có hệ thống có thể nâng điểm Language và Organization lên hẳn một bậc.',
        en: 'Writing right up to the final second leaves careless errors untouched. Reserving five dedicated minutes for targeted editing—checking verb upgrades, register consistency, and wordiness—regularly rescues an entire band score.',
      },
      vocab: [
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'ngắn gọn súc tích, cô đọng đúng ý',
          example: 'Replacing "due to the fact that" with "because" or "since" keeps prose concise.',
          exampleVi: 'Thay "due to the fact that" bằng "because" hay "since" giúp văn phong cô đọng hẳn.',
        },
        {
          en: 'redundant',
          ipa: '/rɪˈdʌn.dənt/',
          vi: 'dư thừa, lặp ý không cần thiết',
          example: 'Delete redundant modifiers like "completely unique" or "past history" during your final scan.',
          exampleVi: 'Hãy xóa các từ bổ nghĩa dư thừa như "completely unique" hay "past history" khi rà lại lần cuối.',
        },
        {
          en: 'sharpen',
          ipa: '/ˈʃɑːr.pən/',
          vi: 'mài sắc, làm rõ nét hơn (lập luận hoặc câu chữ)',
          example: 'Swapping "make the problem bigger" for "exacerbate" immediately sharpens academic tone.',
          exampleVi: 'Đổi "make the problem bigger" thành "exacerbate" lập tức làm sắc bén giọng văn học thuật.',
        },
        {
          en: 'overhaul',
          ipa: '/ˈoʊ.vɚ.hɔːl/',
          vi: 'đại tu, sửa đổi toàn diện (nhưng tránh làm khi chỉ còn 2 phút)',
          example: 'Never attempt a full structural overhaul with three minutes left—focus on targeted sentence fixes.',
          exampleVi: 'Đừng bao giờ cố đại tu toàn bộ bố cục khi chỉ còn ba phút—hãy tập trung sửa câu mục tiêu.',
        },
      ],
      patterns: [
        {
          en: 'With five minutes remaining, skip a full [overhaul]—trim [redundant] fillers to stay [concise] and [sharpen] weak verbs.',
          vi: 'Khi còn năm phút cuối, đừng cố [đại tu] toàn bài—hãy cắt các cụm [dư thừa] để giữ sự [cô đọng] và [mài sắc] các động từ yếu.',
        },
      ],
      pronunciation: [
        {
          sound: 'redundant /rɪˈdʌn.dənt/ · concise /kənˈsaɪs/',
          ipa: '/rɪˈdʌn.dənt · kənˈsaɪs/',
          tip: {
            vi: 'Nhấn âm DUN trong "redundant" và âm SICE trong "concise" (giữ âm /s/ cuối rõ).',
            en: 'Stress DUN in "redundant" and SICE in "concise" with a clear final /s/.',
          },
          example: 'concise · redundant · sharpen · overhaul',
        },
      ],
      audioLines: [
        'Divide a forty-five-minute C1 writing sprint into five minutes planning, thirty-five drafting, and five editing.',
        'During those final five minutes, hunt for redundant padding like "in order to be able to."',
        'Replace flat verbs such as "make better" or "get rid of" with concise C1 choices like streamline or mitigate.',
        'Checking subject-verb agreement and punctuation quietly protects your hard-earned Language marks.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đọc to cách rút gọn câu rườm rà: "Due to the fact that there are very many delays, we need to make the system better."',
          en: 'Listen and verbally tighten this wordy sentence: "Due to the fact that there are very many delays, we need to make the system better."',
        },
      ],
      voicePromptEn: 'Trimming redundant phrases sharpens weak claims into concise C1 prose without requiring a late overhaul.',
      voicePromptVi: 'Cắt bỏ các cụm từ dư thừa giúp mài sắc nhận định yếu thành văn phong C1 cô đọng mà không cần sửa cả bài phút chót.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Nâng cấp câu viết & Chốt kiến nghị Report trong 8 giây!',
        en: 'Day 6: Speed Drill—rapid C1 essay framing and formal report upgrades in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week404-writing-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Mở bài Luận, Nâng cấp Văn phong & Kiến nghị Báo cáo',
        en: 'Speed Drill: Rapid Essay Thesis & Report Register Upgrades',
      },
      subtitle: {
        vi: 'elevate, impersonal, feasible, curb',
        en: 'Upgrade B2 drafts into crisp C1 writing in 8 seconds',
      },
      goal: {
        vi: 'Chuyển đổi tức thì các câu nháp mang văn phong B2 rời rạc sang câu văn chuẩn mực C1 dùng cho Essay và Report.',
        en: 'Convert informal or wordy B2 draft sentences into crisp C1 Essay and Report phrasing within 8 seconds.',
      },
      intro: {
        vi: 'Dù là bài Viết, luyện nâng cấp câu bằng miệng giúp não bộ truy xuất cấu trúc học thuật cực nhanh khi vào phòng thi bấm giờ! Chạy ngay 3 bài tập 8 giây hôm nay.',
        en: 'Rehearsing sentence upgrades aloud trains rapid retrieval during timed writing sprints. Transform three B2 draft lines into C1 prose within 8 seconds each.',
      },
      vocab: [
        {
          en: 'elevate',
          ipa: '/ˈel.ə.veɪt/',
          vi: 'nâng tầm, nâng cấp (chất lượng văn phong hoặc lập luận)',
          example: 'Replacing informal phrasal chatter with precise Latinate verbs elevates report register.',
          exampleVi: 'Thay cách nói suồng sã bằng động từ học thuật chuẩn xác giúp nâng tầm văn phong báo cáo.',
        },
        {
          en: 'impersonal',
          ipa: '/ɪmˈpɜːr.sən.əl/',
          vi: 'khách quan, phi cá nhân (không dùng "I feel / you see" bừa bãi)',
          example: 'Reports rely on impersonal constructions like "Survey data indicates" rather than "I noticed."',
          exampleVi: 'Báo cáo dựa vào cấu trúc khách quan như "Dữ liệu khảo sát chỉ ra" thay vì "Tôi thấy".',
        },
        {
          en: 'feasible',
          ipa: '/ˈfiː.zə.bəl/',
          vi: 'có tính thực tế, làm được với nguồn lực hiện có',
          example: 'Staggered shifts proved the most feasible solution without expanding office square footage.',
          exampleVi: 'Chia ca lệch giờ chứng tỏ là giải pháp khả thi nhất mà không cần mở rộng diện tích văn phòng.',
        },
        {
          en: 'curb',
          ipa: '/kɜːrb/',
          vi: 'kiềm chế, cắt giảm (chi phí, rác thải, tình trạng tiêu cực)',
          example: 'Clearer signage would curb noise complaints along the ground-floor corridor.',
          exampleVi: 'Biển chỉ dẫn rõ hơn sẽ giảm bớt phàn nàn về tiếng ồn dọc hành lang tầng trệt.',
        },
      ],
      patterns: [
        {
          en: 'Using [impersonal] framing and [feasible] action verbs like [curb] immediately [elevates] a rushed draft.',
          vi: 'Dùng lối diễn đạt [khách quan] và động từ hành động [khả thi] như [curb] lập tức [nâng tầm] một bản nháp viết vội.',
        },
      ],
      pronunciation: [
        {
          sound: 'feasible /ˈfiː.zə.bəl/ · impersonal /ɪmˈpɜːr.sən.əl/',
          ipa: '/ˈfiː.zə.bəl · ɪmˈpɜːr.sən.əl/',
          tip: {
            vi: 'Nhấn âm đầu FEE trong "feasible" (/z/ rõ) và âm PER trong "impersonal".',
            en: 'Stress FEE in "feasible" with a voiced /z/, and stress PER in "impersonal".',
          },
          example: 'elevate · impersonal · feasible · curb',
        },
      ],
      audioLines: [
        'Timed writing sprints reward writers who hold ready-made C1 sentence frames in active memory.',
        'Notice how shifting from "I think we can stop waste" to "Targeted audits would curb waste" elevates register instantly.',
        'Keeping tone impersonal in reports while keeping proposals feasible builds reader confidence.',
        'Speak each upgrade clearly within eight seconds in today’s drill.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 lượt nâng cấp câu viết C1 trong 8 giây/câu trước khi bước vào buổi sửa bài với giám khảo.',
          en: 'Complete all 3 C1 sentence-upgrade prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'An impersonal register paired with feasible recommendations to curb bottlenecks elevates every C1 report.',
      voicePromptVi: 'Văn phong khách quan kết hợp kiến nghị khả thi nhằm kiềm chế nút thắt giúp nâng tầm mọi bài báo cáo C1.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp phản hồi bài thi Viết C1 cùng Giám khảo Dr. Nair!',
        en: 'Day 7: Role-play a post-sprint Writing feedback conference with Senior Examiner Dr. Nair!',
      },
      speedDrill: [
        {
          id: 'w404-sd1',
          promptEn: 'Upgrade this B2 Essay opener: "Nowadays, people argue a lot about remote work, and I will talk about cost and loneliness."',
          promptVi: 'Nâng cấp câu mở bài B2 này: "Nowadays, people argue a lot about remote work, and I will talk about cost and loneliness."',
          sampleAnswerEn: 'Remote work remains a contentious shift; while overhead savings warrant scrutiny, social isolation underscores the need for hybrid balance.',
          sampleAnswerVi: 'Làm việc từ xa vẫn là thay đổi gây tranh cãi; dù tiết kiệm chi phí đáng soi xét, sự cô lập xã hội nhấn mạnh nhu cầu cân bằng mô hình kết hợp.',
          targetSeconds: 8,
        },
        {
          id: 'w404-sd2',
          promptEn: 'Upgrade this informal Report line: "I talked to students and they said the booking app is really annoying and slow."',
          promptVi: 'Nâng cấp câu Báo cáo thiếu trang trọng này: "I talked to students and they said the booking app is really annoying and slow."',
          sampleAnswerEn: 'Respondents identified the sluggish booking platform as the prevailing bottleneck and urged management to streamline scheduling.',
          sampleAnswerVi: 'Người khảo sát xác định nền tảng đặt lịch chậm chạp là nút thắt hiện hữu và kiến nghị ban quản lý tinh gọn khâu xếp lịch.',
          targetSeconds: 8,
        },
        {
          id: 'w404-sd3',
          promptEn: 'Upgrade this weak Proposal ending: "Hopefully the city can spend money soon to stop traffic jams."',
          promptVi: 'Nâng cấp câu kết Đề xuất yếu này: "Hopefully the city can spend money soon to stop traffic jams."',
          sampleAnswerEn: 'It is recommended that the council allocate funds toward a phased transit rollout, a feasible step to curb peak congestion.',
          sampleAnswerVi: 'Kiến nghị hội đồng phân bổ ngân sách cho đợt triển khai giao thông theo giai đoạn—bước đi khả thi để kiềm chế ùn tắc cao điểm.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week404-writing-feedback-roleplay',
      title: {
        vi: 'Nhập vai: Buổi góp ý bài Viết nước rút cùng Giám khảo Dr. Nair',
        en: 'Role-Play: Timed Essay & Report Review with Dr. Nair',
      },
      subtitle: {
        vi: 'substantiate, register shift, cohesive thread, executive summary',
        en: '6-turn writing-conference dialogue with Senior Examiner Dr. Nair',
      },
      goal: {
        vi: 'Trao đổi chuyên sâu với Giám khảo Dr. Nair về cách xử lý lỗi lệch văn phong, củng cố lập luận và giữ chuẩn thời gian khi viết Essay và Report.',
        en: 'Discuss register consistency, argument substantiation, and sprint pacing fluently with Senior Examiner Dr. Nair.',
      },
      intro: {
        vi: 'Bạn vừa hoàn thành bài thi thử Viết C1 gồm một Essay và một Report trong 90 phút. Giờ bạn ngồi trao đổi cùng Giám khảo Dr. Nair để tinh chỉnh những điểm cuối cùng trước ngày thi thật!',
        en: 'You have just completed a 90-minute C1 Writing sprint pairing an Essay and a Report. Meet Senior Examiner Dr. Nair to sharpen your final execution habits.',
      },
      vocab: [
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'chứng minh, làm rõ bằng dẫn chứng hoặc lý lẽ cụ thể',
          example: 'Strong topic sentences still need one concrete mechanism to substantiate the claim.',
          exampleVi: 'Câu chủ đề hay vẫn cần một cơ chế hoặc ví dụ cụ thể để chứng minh cho nhận định.',
        },
        {
          en: 'register shift',
          ipa: '/ˈredʒ.ə.stɚ ʃɪft/',
          vi: 'lỗi nhảy lệch văn phong (ví dụ đang trang trọng bỗng chêm khẩu ngữ)',
          example: 'Dropping "loads of kids" into a formal council report creates an abrupt register shift.',
          exampleVi: 'Đưa cụm "loads of kids" vào báo cáo hội đồng trang trọng tạo ra lỗi lệch văn phong đột ngột.',
        },
        {
          en: 'cohesive thread',
          ipa: '/koʊˈhiː.sɪv θred/',
          vi: 'sợi chỉ xuyên suốt gắn kết toàn bộ bài viết',
          example: 'Echoing key criteria from intro to verdict preserves a clear cohesive thread.',
          exampleVi: 'Nhắc lại các tiêu chí cốt lõi từ mở bài đến kết luận giúp giữ sợi chỉ gắn kết rõ ràng.',
        },
        {
          en: 'executive summary',
          ipa: '/ɪɡˈzek.jə.t̬ɪv ˈsʌm.ɚ.i/',
          vi: 'tóm tắt tổng quan đầu báo cáo (nêu mục đích và kết luận chính)',
          example: 'A two-sentence executive summary lets busy decision-makers grasp your remit immediately.',
          exampleVi: 'Phần tóm tắt tổng quan hai câu giúp người ra quyết định bận rộn nắm ngay phạm vi và kết luận.',
        },
      ],
      patterns: [
        {
          en: 'To maintain a [cohesive thread] and avoid any [register shift], every claim must be [substantiated] concisely.',
          vi: 'Để giữ [mạch gắn kết xuyên suốt] và tránh mọi [lỗi lệch văn phong], từng nhận định đều phải được [chứng minh] cô đọng.',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/ · cohesive /koʊˈhiː.sɪv/',
          ipa: '/səbˈstæn.ʃi.eɪt · koʊˈhiː.sɪv/',
          tip: {
            vi: 'Nhấn âm STAN trong "substantiate" và âm HEE trong "cohesive".',
            en: 'Stress STAN in "substantiate" and HEE in "cohesive".',
          },
          example: 'substantiate · register shift · cohesive thread · executive summary',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Nair',
          text: 'Your timed essay stayed focused, yet paragraph three drifted slightly when you introduced a counterargument. Why did that happen?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I rushed past outlining—using "Granted" cleanly and linking back would have preserved a tighter cohesive thread.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Nair',
          text: 'Exact diagnosis. What about your Report on campus transport—did you spot the register shift in section two?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes, "fix stuff fast" slipped in under time pressure instead of a formal phrase like streamline bottlenecks or curb delays.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Nair',
          text: 'Good catch. And how will you strengthen your recommendations next sprint?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'By substantiating each idea with a phased rollout and clear budget allocation rather than vague closing wishes.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt trao đổi sửa bài cùng Dr. Nair và tự thu âm checklist 3 bước trước khi nộp bài Viết C1.',
          en: 'Complete all 6 review turns with Dr. Nair and record your three-step pre-submission C1 Writing checklist.',
        },
      ],
      voicePromptEn: 'Protecting a cohesive thread, substantiating each claim, and eliminating register shifts turns sprint drafts into C1 winners.',
      voicePromptVi: 'Giữ mạch gắn kết xuyên suốt, chứng minh từng luận điểm và loại bỏ lỗi lệch văn phong biến bản viết nước rút thành bài C1 xuất sắc.',
      nextDayTeaser: {
        vi: 'Tuần 405: Chiến lược xử lý đề IELTS 7.5–8.0 & Cambridge C1 thực chiến!',
        en: 'Week 405: IELTS 7.5–8.0 & Cambridge C1 Exam Strategy in Action!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi chữa bài thi thử Viết C1 (Essay & Report) cùng Giám khảo Dr. Nair: tinh chỉnh bố cục, văn phong và phân bổ thời gian.',
          en: 'Post-sprint C1 Writing diagnostic conference with Senior Examiner Dr. Nair covering both Essay and Report tasks.',
        },
        partnerName: 'Dr. Nair',
        learnerRole: 'Thí sinh luyện Viết C1 (C1 Writing Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s inspect your 45-minute essay first. Your introduction framed a contentious issue well, so why did paragraph two feel slightly under-developed?',
            vi: 'Cùng xem bài luận 45 phút của bạn trước nhé. Phần mở bài đặt vấn đề gây tranh cãi rất tốt, vậy vì sao đoạn hai lại hơi mỏng ý?',
          },
          {
            speaker: 'learner',
            en: 'I stated a strong topic claim yet lacked a concrete mechanism to substantiate it—next time I will pair a brief concession like "Granted" with one clear causal example.',
            vi: 'Mình nêu câu chủ đề mạnh nhưng thiếu cơ chế cụ thể để chứng minh—lần tới mình sẽ ghép vế nhượng bộ gọn như "Granted" với một ví dụ nhân quả rõ nét.',
            hint: {
              vi: 'Dùng "substantiate" và "Granted".',
              en: 'Use "substantiate" and "Granted".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart fix. Turning to your Report, the headings and executive summary looked crisp, though I flagged one abrupt register shift near the end.',
            vi: 'Sửa chuẩn đấy. Sang phần Báo cáo, các tiêu đề mục và tóm tắt đầu bài rất gọn, nhưng tôi đánh dấu một lỗi nhảy lệch văn phong gần cuối.',
          },
          {
            speaker: 'learner',
            en: 'Under the final clock rush, an informal phrase slipped in—reserving five minutes to cut redundant words and keep tone impersonal will stop that.',
            vi: 'Dưới áp lực phút cuối, một cụm khẩu ngữ lọt vào—dành riêng năm phút cắt từ thừa và giữ giọng khách quan sẽ chặn được lỗi đó.',
            hint: {
              vi: 'Dùng "redundant" và "impersonal".',
              en: 'Use "redundant" and "impersonal".',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed. Finally, how can your Report recommendations sound more authoritative to a real committee?',
            vi: 'Đồng ý. Cuối cùng, làm thế nào để phần kiến nghị trong Báo cáo nghe có trọng lượng hơn với hội đồng thật?',
          },
          {
            speaker: 'learner',
            en: 'By tying each viable proposal to a phased rollout and budget allocation—showing exactly how it mitigates the prevailing bottleneck preserves a cohesive thread.',
            vi: 'Bằng cách gắn từng đề xuất khả thi với lộ trình triển khai theo giai đoạn và phân bổ ngân sách—chỉ rõ nó giảm nhẹ nút thắt ra sao để giữ mạch gắn kết xuyên suốt.',
            hint: {
              vi: 'Dùng "viable", "phased rollout", "mitigates" và "cohesive thread".',
              en: 'Use "viable", "phased rollout", "mitigates", and "cohesive thread".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_405 = buildWeekLessons({
  weekNumber: 405,
  level: 'Level B2→C1',
  weekTitleVi: 'Chiến lược xử lý đề IELTS 7.5–8.0 / CAE thực chiến',
  weekTitleEn: 'IELTS 7.5–8.0 / Cambridge C1 Strategy',
  days: [
    {
      dayNumber: 1,
      slug: 'ielts-tfng-ynng-precision-traps',
      title: {
        vi: 'IELTS Reading 8.0: Phân biệt rạch ròi False vs. Not Given',
        en: 'IELTS Reading 7.5–8.0: Mastering False vs. Not Given Traps',
      },
      subtitle: {
        vi: 'explicitly, infer, contradict, unsubstantiated',
        en: 'Never confuse an unmentioned detail with a direct contradiction',
      },
      goal: {
        vi: 'Chặn đứng lỗi mất điểm kinh điển giữa False (trái ngược bài đọc) và Not Given (bài không hề đề cập) trong IELTS Reading.',
        en: 'Eliminate confusion between False/No contradictions and Not Given omissions in IELTS Academic Reading.',
      },
      intro: {
        vi: 'Thí sinh nhắm band 7.5–8.0 thường không thua vì thiếu từ vựng mà thua vì tự suy diễn thêm cho câu "Not Given"! Quy tắc vàng: nếu câu hỏi nói A là "duy nhất" hay "hiệu quả hơn B", mà bài đọc chỉ khen A mà không nhắc tới B, đáp án là Not Given—không phải False.',
        en: 'Candidates targeting IELTS 7.5–8.0 rarely fail on vocabulary alone—they fail by importing outside assumptions into Not Given items. Golden rule: absence of a comparison is Not Given, whereas a direct reversal is False.',
      },
      vocab: [
        {
          en: 'explicitly',
          ipa: '/ɪkˈsplɪs.ɪt.li/',
          vi: 'một cách rõ ràng, nói thẳng ra trên văn bản (không phải tự đoán)',
          example: 'Mark True only when the passage explicitly confirms every qualifier in the statement.',
          exampleVi: 'Chỉ chọn True khi bài đọc xác nhận rõ ràng mọi từ hạn định trong phát biểu.',
        },
        {
          en: 'infer',
          ipa: '/ɪnˈfɜːr/',
          vi: 'suy luận ra từ manh mối (cẩn thận không suy diễn quá đà trong TFNG)',
          example: 'Do not infer a comparison between two cities if the author only mentions one.',
          exampleVi: 'Đừng tự suy ra phép so sánh giữa hai thành phố nếu tác giả chỉ nhắc đến một nơi.',
        },
        {
          en: 'contradict',
          ipa: '/ˌkɑːn.trəˈdɪkt/',
          vi: 'mâu thuẫn trực diện, phủ định hoàn toàn điều bài đọc nêu',
          example: 'Choose False only when a specific fact in the text directly contradicts the claim.',
          exampleVi: 'Chỉ chọn False khi một dữ kiện cụ thể trong bài mâu thuẫn trực diện với phát biểu.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'không có cơ sở trong văn bản (dấu hiệu đặc trưng của Not Given)',
          example: 'Any superlative like "the cheapest worldwide" remains Not Given if the text leaves it unsubstantiated.',
          exampleVi: 'Mọi so sánh nhất như "rẻ nhất toàn cầu" vẫn là Not Given nếu văn bản không chứng minh điều đó.',
        },
      ],
      patterns: [
        {
          en: 'Only pick False when the passage [contradicts] the claim [explicitly]; if a comparison is [unsubstantiated], resist the urge to [infer] and mark Not Given.',
          vi: 'Chỉ chọn False khi bài đọc [mâu thuẫn trực diện] một cách [rõ ràng]; nếu phép so sánh [không có căn cứ], đừng tự [suy diễn] mà hãy chọn Not Given.',
        },
      ],
      pronunciation: [
        {
          sound: 'explicitly /ɪkˈsplɪs.ɪt.li/ · contradict /ˌkɑːn.trəˈdɪkt/',
          ipa: '/ɪkˈsplɪs.ɪt.li · ˌkɑːn.trəˈdɪkt/',
          tip: {
            vi: 'Nhấn âm PLIS trong "explicitly" và âm DICT trong "contradict".',
            en: 'Stress PLIS in "explicitly" and DICT in "contradict".',
          },
          example: 'explicitly · infer · contradict · unsubstantiated',
        },
      ],
      audioLines: [
        'True, False, Not Given questions punish readers who rely on real-world knowledge instead of the printed text.',
        'Turn every statement into a targeted yes-or-no question before scanning the paragraph.',
        'If the author explicitly contradicts the qualifier—turning "rarely" into "frequently"—the answer is False.',
        'If the text simply leaves a motive or ranking unsubstantiated, suppress the impulse to infer and pick Not Given.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích thành lời vì sao câu "Solar panels are cheaper than wind turbines" là Not Given nếu bài chỉ nói "Solar costs fell by 40%".',
          en: 'Listen and explain aloud why "Solar is cheaper than wind" is Not Given if the passage only notes "Solar costs fell by 40%."',
        },
      ],
      voicePromptEn: 'Unless the text explicitly contradicts a qualifier, an unsubstantiated comparison must be marked Not Given.',
      voicePromptVi: 'Trừ phi văn bản phủ định rõ ràng một từ hạn định, một phép so sánh không có căn cứ trong bài bắt buộc là Not Given.',
      nextDayTeaser: {
        vi: 'Ngày 2: Listening IELTS & CAE — Bẫy tự sửa thông tin (Distractors) & Bài kiểm tra nghe!',
        en: 'Day 2: IELTS & CAE Listening—catching speaker self-corrections and distractors!',
      },
    },
    {
      dayNumber: 2,
      slug: 'ielts-cae-listening-distractors-caveats',
      title: {
        vi: 'Listening IELTS 8.0 / CAE: Bắt bài người nói tự đổi ý phút chót',
        en: 'Listening Strategy: Distractors & Late Self-Corrections',
      },
      subtitle: {
        vi: 'backtrack, caveat, supersede, erroneous',
        en: 'Wait for the qualifier before locking in numbers, dates, or stances',
      },
      goal: {
        vi: 'Nhận diện các tín hiệu chuyển hướng của người nói ("actually", "mind you", "until last week") để không dính bẫy chọn đáp án đầu tiên.',
        en: 'Spot spoken turnaround signals like "actually" and "mind you" so early distractors never trap your Listening score.',
      },
      intro: {
        vi: 'Ở IELTS Listening Part 3–4 và CAE Part 1–3, người nói rất hay đưa ra một con số hoặc quan điểm mồi trước, rồi 3 giây sau tự đính chính bằng "Actually, we pushed it back to..." hoặc thêm điều kiện ngoại lệ. Hôm nay bạn luyện tai chờ nhịp đính chính.',
        en: 'Across IELTS Listening Parts 3–4 and CAE Parts 1–3, speakers routinely plant a tempting answer early, then backtrack three seconds later with "mind you" or "until recently." Today you train patience for the caveat.',
      },
      vocab: [
        {
          en: 'backtrack',
          ipa: '/ˈbæk.træk/',
          vi: 'quay xe, rút lại hoặc đổi ý kiến vừa nói trước đó',
          example: 'Wait two seconds after hearing a date in Part 1—speakers frequently backtrack on availability.',
          exampleVi: 'Hãy đợi thêm hai giây sau khi nghe một ngày hẹn ở Part 1—người nói rất hay đổi lại lịch trống.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'điều kiện lưu ý, ngoại lệ quan trọng đi kèm',
          example: 'The professor praised the sample size, adding one caveat about regional bias.',
          exampleVi: 'Giáo sư khen quy mô mẫu khảo sát, nhưng thêm một lưu ý quan trọng về thiên lệch vùng miền.',
        },
        {
          en: 'supersede',
          ipa: '/ˌsuː.pɚˈsiːd/',
          vi: 'thay thế hoàn toàn, làm cho thông tin cũ hết hiệu lực',
          example: 'Revised safety guidelines issued in May supersede every timetable printed in January.',
          exampleVi: 'Hướng dẫn an toàn sửa đổi ban hành tháng Năm thay thế toàn bộ lịch trình in hồi tháng Giêng.',
        },
        {
          en: 'erroneous',
          ipa: '/ɪˈroʊ.ni.əs/',
          vi: 'sai lệch, nhầm lẫn',
          example: 'Rushing to shade the first number heard produces erroneous answers when speakers self-correct.',
          exampleVi: 'Vội tô đáp án cho con số đầu tiên nghe thấy dễ dẫn đến đáp án sai khi người nói tự đính chính.',
        },
      ],
      patterns: [
        {
          en: 'Early answers are often [erroneous] baits: listen for a [caveat] where a speaker [backtracks] so new facts [supersede] old ones.',
          vi: 'Đáp án nghe thấy đầu tiên thường là mồi [sai lệch]: hãy canh [điều kiện lưu ý] khi người nói [đổi ý] để dữ kiện mới [thay thế] dữ kiện cũ.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/ · supersede /ˌsuː.pɚˈsiːd/',
          ipa: '/ˈkæv.i.æt · ˌsuː.pɚˈsiːd/',
          tip: {
            vi: 'Nhấn âm đầu KAV trong "caveat" (3 âm tiết: KAV-ee-at) và âm SEED trong "supersede".',
            en: 'Stress KAV in "caveat" (three syllables: KAV-ee-at) and SEED in "supersede".',
          },
          example: 'backtrack · caveat · supersede · erroneous',
        },
      ],
      audioLines: [
        'In C1 Listening tasks, the first matching phrase you hear is rarely the final answer.',
        'Watch for soft turnarounds like "that used to be the rule, mind you" or "to be fair, that changed in June."',
        'Notice how a single caveat can reverse a positive review into a qualified refusal.',
        'Staying tuned until the speaker finishes the thought protects you from erroneous early picks.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn hội thoại gài bẫy tự sửa thông tin và làm bài trắc nghiệm phân biệt đáp án thật.',
          en: 'Listen to the three distractor-rich audio clips and select the true updated answer.',
        },
      ],
      voicePromptEn: 'Listening past the first claim catches any caveat where a speaker backtracks and supersedes erroneous details.',
      voicePromptVi: 'Nghe hết trọn ý sau nhận định đầu tiên giúp bắt được mọi lưu ý khi người nói đổi ý và thay thế chi tiết sai lệch.',
      nextDayTeaser: {
        vi: 'Ngày 3: IELTS Task 1 & Tổng hợp số liệu — Chọn điểm nổi bật & So sánh xu hướng chuẩn C1!',
        en: 'Day 3: IELTS Task 1 & Data Synthesis—spotting key trends, plateaus, and outliers!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các đoạn hội thoại học thuật có yếu tố đính chính và chọn đáp án cuối cùng chính xác.',
          en: 'Listen carefully to each dialogue for self-corrections and caveats, then choose the final valid answer.',
        },
        items: [
          {
            id: 'w405-d2-q1',
            audioText: 'Speaker A: We originally scheduled the workshop for Room 204 on Tuesday. Speaker B: Oh, wait—maintenance moved us to Seminar Hall B, though Tuesday morning still stands.',
            question: {
              vi: 'Hội thảo cuối cùng diễn ra vào lúc nào và ở đâu?',
              en: 'Where and when will the workshop actually take place?',
            },
            options: [
              'Room 204 on Tuesday morning',
              'Seminar Hall B on Tuesday morning',
              'Seminar Hall B on Wednesday afternoon',
              'Room 204 on Thursday morning',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Phòng học đổi sang Seminar Hall B, còn lịch sáng thứ Ba vẫn giữ nguyên.',
              en: 'The venue switched to Seminar Hall B while Tuesday morning remained unchanged.',
            },
          },
          {
            id: 'w405-d2-q2',
            audioText: 'Tutor: Your literature survey covers strong sources; mind you, unless you cut the outdated 2012 census figures, the thesis looks skewed.',
            question: {
              vi: 'Thái độ chính của giảng viên đối với phần tổng quan tài liệu của sinh viên là gì?',
              en: 'What is the tutor’s overall assessment of the student’s literature survey?',
            },
            options: [
              'Completely flawless and ready for submission',
              'Weak in every section and needing a full rewrite',
              'Strong in sources, subject to removing outdated 2012 data',
              'Too short to meet the minimum word count',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Giảng viên khen nguồn tài liệu tốt nhưng kèm điều kiện lưu ý ("mind you") phải bỏ số liệu 2012 lỗi thời.',
              en: 'The tutor praises the sources with the caveat that outdated 2012 data must be removed.',
            },
          },
          {
            id: 'w405-d2-q3',
            audioText: 'Presenter: Many assume battery costs climbed due to shipping delays; in reality, last year’s refinery upgrade superseded earlier bottlenecks and drove prices down.',
            question: {
              vi: 'Điều gì thực sự xảy ra với giá pin theo diễn giả?',
              en: 'According to the presenter, what actually happened to battery prices?',
            },
            options: [
              'They rose sharply because of port delays',
              'They stayed frozen for twelve months',
              'They fell after refinery upgrades resolved older bottlenecks',
              'They doubled due to rare-earth tariffs',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Many assume..." là bẫy nhiễu; thực tế ("in reality") nâng cấp nhà máy đã đẩy giá giảm xuống.',
              en: 'The shipping delay was a distractor; in reality, refinery upgrades drove prices down.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'ielts-task1-data-trends-outliers',
      title: {
        vi: 'IELTS Task 1 & Tổng hợp biểu đồ: Chọn xu hướng chủ đạo & Điểm dị biệt',
        en: 'Data Synthesis (IELTS Task 1): Key Trends, Plateaus & Outliers',
      },
      subtitle: {
        vi: 'plateau, outpace, disparity, fluctuate',
        en: 'Group data analytically instead of listing every single year',
      },
      goal: {
        vi: 'Viết đoạn Overview sắc bén và mô tả số liệu có chọn lọc bằng động từ chỉ xu hướng, chênh lệch và điểm chững chuẩn band 8.0.',
        en: 'Draft a crisp data overview and group figures analytically using band 8.0 trend and disparity vocabulary.',
      },
      intro: {
        vi: 'Lỗi kéo điểm IELTS Task 1 xuống 6.5 là liệt kê máy móc từng năm một như đọc bảng tính! Để chạm 7.5–8.0, bạn phải nhóm số liệu theo xu hướng chung, chỉ ra nhóm nào vượt tốc nhóm nào và đừng quên điểm ngoại lệ rõ nét.',
        en: 'Listing every data point chronologically caps Task 1 at band 6.5. Reaching 7.5–8.0 requires grouping figures by overarching trajectory, noting which category outpaces another, and highlighting sharp disparities.',
      },
      vocab: [
        {
          en: 'plateau',
          ipa: '/plæˈtoʊ/',
          vi: 'đi ngang, chững lại ở mức ổn định sau khi tăng hoặc giảm',
          example: 'Solar adoption surged between 2018 and 2021 before plateauing at roughly thirty percent.',
          exampleVi: 'Tỷ lệ dùng điện mặt trời tăng vọt giai đoạn 2018–2021 trước khi chững lại ở mức xấp xỉ ba mươi phần trăm.',
        },
        {
          en: 'outpace',
          ipa: '/ˌaʊtˈpeɪs/',
          vi: 'tăng nhanh hơn, vượt tốc so với (một nhóm hoặc chỉ số khác)',
          example: 'Digital subscriptions steadily outpaced print circulation across all age brackets.',
          exampleVi: 'Gói thuê bao số liên tục tăng nhanh hơn báo giấy ở mọi nhóm tuổi.',
        },
        {
          en: 'disparity',
          ipa: '/dɪˈsper.ə.t̬i/',
          vi: 'sự chênh lệch rõ rệt, khoảng cách cách biệt',
          example: 'The chart reveals a striking disparity between urban rail investment and rural bus funding.',
          exampleVi: 'Biểu đồ cho thấy sự chênh lệch rõ rệt giữa đầu tư đường sắt đô thị và ngân sách xe buýt nông thôn.',
        },
        {
          en: 'fluctuate',
          ipa: '/ˈflʌk.tʃu.eɪt/',
          vi: 'dao động lên xuống thất thường',
          example: 'Seasonal tourism revenue fluctuated markedly before stabilizing late in the decade.',
          exampleVi: 'Doanh thu du lịch theo mùa dao động mạnh trước khi ổn định vào cuối thập kỷ.',
        },
      ],
      patterns: [
        {
          en: 'Overall, Group A steadily [outpaced] Group B, widening a clear [disparity] even as mid-period figures [fluctuated] and later [plateaued].',
          vi: 'Nhìn chung, Nhóm A liên tục [vượt tốc] Nhóm B, nới rộng [khoảng cách] rõ rệt ngay cả khi số liệu giữa kỳ [dao động] rồi sau đó [chững lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'plateau /plæˈtoʊ/ · disparity /dɪˈsper.ə.t̬i/',
          ipa: '/plæˈtoʊ · dɪˈsper.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TOE trong "plateau" (plat-TOE) và âm SPER trong "disparity".',
            en: 'Stress TOE in "plateau" (plat-TOE) and SPER in "disparity".',
          },
          example: 'plateau · outpace · disparity · fluctuate',
        },
      ],
      audioLines: [
        'A strong Task 1 overview summarizes two or three macro patterns without quoting tiny raw decimals.',
        'Compare trajectories directly—highlighting where mobile access outpaced desktop usage.',
        'Precise verbs like fluctuate and plateau describe curves far more elegantly than "go up and down" or "stay flat."',
        'Always spotlight the widest disparity at the start and end of the period.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nói thành lời một câu Overview 20 giây cho biểu đồ tiêu thụ năng lượng tái tạo vs than đá.',
          en: 'Listen and speak aloud a 20-second Overview contrasting renewable uptake against declining coal use.',
        },
      ],
      voicePromptEn: 'Overall, clean energy output outpaced fossil fuels, widening a visible disparity after coal demand plateaued.',
      voicePromptVi: 'Nhìn chung, sản lượng năng lượng sạch đã vượt tốc nhiên liệu hóa thạch, nới rộng khoảng cách rõ rệt sau khi nhu cầu than chững lại.',
      nextDayTeaser: {
        vi: 'Ngày 4: IELTS Speaking Part 3 & CAE Part 4 — Nói tự nhiên không lộ bài tủ!',
        en: 'Day 4: IELTS Speaking Part 3 & CAE Part 4—escaping memorized templates!',
      },
    },
    {
      dayNumber: 4,
      slug: 'ielts-cae-speaking-escaping-templates',
      title: {
        vi: 'Speaking 8.0: Thoát khỏi "bài tủ" & Phản hồi tự nhiên trước câu hỏi xoáy',
        en: 'IELTS Part 3 & CAE Part 4: Escaping Memorized Templates',
      },
      subtitle: {
        vi: 'spontaneous, nuance, extrapolate, exemplify',
        en: 'Respond directly to the exact angle asked rather than reciting scripts',
      },
      goal: {
        vi: 'Phá bỏ thói quen mở đầu bằng câu tủ rập khuôn, biết trả lời trúng trọng tâm câu hỏi và dùng ví dụ ngắn minh họa tự nhiên.',
        en: 'Drop scripted openers, answer the exact nuance of unexpected follow-ups, and anchor ideas with crisp examples.',
      },
      intro: {
        vi: 'Giám khảo IELTS và Cambridge nhận ra câu học thuộc lòng chỉ trong 3 giây đầu tiên ("That is a very interesting and thought-provoking question..."). Để đạt 7.5–8.0, hãy trả lời thẳng vào ý chính ngay câu đầu, rồi mở rộng bằng lý do và ví dụ thật.',
        en: 'Examiners spot memorized filler in three seconds flat. To earn 7.5–8.0, answer the exact question directly in sentence one, then unpack the nuance and exemplify it naturally.',
      },
      vocab: [
        {
          en: 'spontaneous',
          ipa: '/spɑːnˈteɪ.ni.əs/',
          vi: 'tự nhiên, bộc phát tức thời chứ không gượng gạo học thuộc',
          example: 'Spontaneous pauses to think sound far more authentic than rushed memorized idioms.',
          exampleVi: 'Những khoảng ngừng tự nhiên để suy nghĩ nghe chân thật hơn hẳn các thành ngữ học vẹt nói vội.',
        },
        {
          en: 'nuance',
          ipa: '/ˈnuː.ɑːns/',
          vi: 'sắc thái tinh tế, điểm khác biệt nhỏ nhưng quan trọng',
          example: 'Addressing the exact nuance of the examiner’s "why" question keeps your answer relevant.',
          exampleVi: 'Trả lời trúng đúng sắc thái trong câu hỏi "tại sao" của giám khảo giúp phần nói bám sát trọng tâm.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'suy rộng từ xu hướng hiện tại sang bức tranh lớn hơn',
          example: 'You can extrapolate from remote-work habits to predict how commuter rail demand will shift.',
          exampleVi: 'Bạn có thể suy rộng từ thói quen làm việc từ xa để dự đoán nhu cầu tàu ngoại ô sẽ đổi chiều thế nào.',
        },
        {
          en: 'exemplify',
          ipa: '/ɪɡˈzem.plə.faɪ/',
          vi: 'minh họa cụ thể bằng một trường hợp tiêu biểu',
          example: 'Bike-share stations outside metro exits exemplify how small design tweaks boost ridership.',
          exampleVi: 'Trạm xe đạp công cộng ngay lối ra tàu điện minh họa cách tinh chỉnh thiết kế nhỏ giúp tăng lượng khách.',
        },
      ],
      patterns: [
        {
          en: 'To address that [nuance] directly, a quick local case [exemplifies] the shift—and we can [extrapolate] broader impact without sounding scripted.',
          vi: 'Để trả lời thẳng [sắc thái] đó, một ví dụ thực tế ngắn [minh họa] cho sự dịch chuyển—và ta có thể [suy rộng] tác động lớn hơn mà không bị gượng bài tủ.',
        },
      ],
      pronunciation: [
        {
          sound: 'spontaneous /spɑːnˈteɪ.ni.əs/ · extrapolate /ɪkˈstræp.ə.leɪt/',
          ipa: '/spɑːnˈteɪ.ni.əs · ɪkˈstræp.ə.leɪt/',
          tip: {
            vi: 'Nhấn âm TAY trong "spontaneous" và âm STRAP trong "extrapolate".',
            en: 'Stress TAY in "spontaneous" and STRAP in "extrapolate".',
          },
          example: 'spontaneous · nuance · extrapolate · exemplify',
        },
      ],
      audioLines: [
        'Examiners never grade you down for pausing briefly to organize a genuine thought.',
        'What hurts scores is delivering a rehearsed paragraph that ignores the subtle nuance of the prompt.',
        'Start directly with your stance, exemplify it in one vivid sentence, and extrapolate why it matters long term.',
        'Natural rhythm and responsive word choice beat flashy memorized idioms every single time.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trả lời tự nhiên trong 30 giây câu hỏi: "Do you think libraries will disappear within twenty years?" (không dùng câu mở đầu học thuộc).',
          en: 'Listen and give a spontaneous 30-second answer to "Will public libraries disappear within twenty years?" without scripted filler.',
        },
      ],
      voicePromptEn: 'Spontaneous answers that address the exact nuance and exemplify real habits beat rehearsed templates every time.',
      voicePromptVi: 'Câu trả lời tự nhiên đi thẳng vào sắc thái câu hỏi và có ví dụ thực tế luôn vượt trội bài tủ học thuộc.',
      nextDayTeaser: {
        vi: 'Ngày 5: Chiến thuật phân bổ thời gian & Phục hồi tâm lý giữa phòng thi!',
        en: 'Day 5: Exam Pacing, Triage & Recovery Under Real Test Pressure!',
      },
    },
    {
      dayNumber: 5,
      slug: 'exam-pacing-triage-recovery',
      title: {
        vi: 'Phân bổ giờ thi & Xử lý khủng hoảng khi gặp đoạn đề quá khó',
        en: 'Exam Pacing, Triage & Recovery Under Time Pressure',
      },
      subtitle: {
        vi: 'triage, allocate, composure, salvage',
        en: 'Never sacrifice five easy marks by wrestling one stubborn question',
      },
      goal: {
        vi: 'Áp dụng kỹ thuật phân loại câu hỏi (triage), giữ bình tĩnh khi bị hụt nhịp nghe hoặc gặp đoạn đọc hóc búa và tối đa hóa tổng điểm toàn bài.',
        en: 'Apply question triage and composure resets during tough test passages to protect total exam marks.',
      },
      intro: {
        vi: 'Bí quyết của thí sinh đạt C1/8.0 không phải là không bao giờ gặp câu khó, mà là không để một câu khó phá hỏng 15 phút làm bài tiếp theo! Học cách bỏ qua đúng lúc, đánh dấu quay lại và giữ cái đầu lạnh.',
        en: 'High scorers still hit brutal questions—the difference is they refuse to let one stubborn item wreck the next fifteen minutes. Master strategic triage and rapid mental recovery.',
      },
      vocab: [
        {
          en: 'triage',
          ipa: '/ˈtriː.ɑːʒ/',
          vi: 'phân loại ưu tiên nhanh (làm câu ăn chắc trước, đánh dấu câu hóc búa sau)',
          example: 'Effective exam triage means flagging one stubborn Part 7 gap and banking three clear points first.',
          exampleVi: 'Phân loại ưu tiên hiệu quả nghĩa là đánh dấu lại một chỗ trống khó ở Part 7 để ăn chắc ba điểm dễ trước.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ cố định (số phút cho từng phần thi)',
          example: 'Allocate strict checkpoints per passage so Part 8 never gets squeezed into three rushed minutes.',
          exampleVi: 'Hãy ấn định mốc thời gian chặt cho từng bài đọc để Part 8 không bị ép vào ba phút vội vã cuối giờ.',
        },
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'sự điềm tĩnh, vững vàng tâm lý',
          example: 'Recovering composure in three seconds prevents a missed Listening blank from snowballing.',
          exampleVi: 'Lấy lại bình tĩnh trong ba giây ngăn một chỗ trống Nghe bị lỡ kéo sập cả phần sau.',
        },
        {
          en: 'salvage',
          ipa: '/ˈsæl.vɪdʒ/',
          vi: 'cứu vãn, gỡ gạc tối đa điểm số còn lại',
          example: 'When thirty seconds remain, eliminating two implausible options salvages educated guesses.',
          exampleVi: 'Khi chỉ còn ba mươi giây, loại trừ hai phương án vô lý giúp cứu vãn xác suất chọn đúng.',
        },
      ],
      patterns: [
        {
          en: 'Strict time [allocation] and calm [triage] protect your [composure], helping you [salvage] every achievable mark.',
          vi: '[Phân bổ] thời gian chặt chẽ và [phân loại ưu tiên] điềm tĩnh bảo vệ [tâm lý], giúp bạn [cứu vãn] tối đa mọi điểm số trong tầm tay.',
        },
      ],
      pronunciation: [
        {
          sound: 'triage /ˈtriː.ɑːʒ/ · composure /kəmˈpoʊ.ʒɚ/',
          ipa: '/ˈtriː.ɑːʒ · kəmˈpoʊ.ʒɚ/',
          tip: {
            vi: 'Đọc rõ âm /ʒ/ êm ở cuối "triage" (TREE-ahzh) và giữa "composure" (kum-POH-zher).',
            en: 'Use a smooth /ʒ/ in "triage" (TREE-ahzh) and "composure" (kum-POH-zher).',
          },
          example: 'triage · allocate · composure · salvage',
        },
      ],
      audioLines: [
        'Every question in IELTS Reading and Cambridge Parts 5–8 carries equal weight inside its section.',
        'Spending four minutes on one obscure inference item quietly steals time from four straightforward marks later.',
        'Apply calm triage: flag the puzzle, move forward at your allocated checkpoint, and protect your composure.',
        'Even if a Listening turn slips past, drop it immediately to salvage the remaining questions.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đọc to quy tắc xử lý 3 giây nếu lỡ mất một đáp án trong bài Listening.',
          en: 'Listen and state aloud your three-second recovery rule if a Listening answer slips past.',
        },
      ],
      voicePromptEn: 'Calm triage and strict time allocation preserve composure so you salvage marks even on brutal test days.',
      voicePromptVi: 'Phân loại ưu tiên điềm tĩnh và chia giờ chặt chẽ giúp giữ tâm lý vững vàng để tối đa hóa điểm ngay cả khi gặp đề khó.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill — Bắt bẫy TFNG, Đính chính Listening & Tóm tắt xu hướng biểu đồ trong 8 giây!',
        en: 'Day 6: Speed Drill—spot TFNG traps, listening caveats, and Task 1 trends in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week405-strategy-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giải mã bẫy thi IELTS 8.0 & CAE trong 8 giây',
        en: 'Speed Drill: Spotting Exam Traps & Data Trends in 8 Seconds',
      },
      subtitle: {
        vi: 'pin down, qualifier, disproportionate, recover',
        en: 'Diagnose IELTS/CAE traps and state the exact strategy fast',
      },
      goal: {
        vi: 'Phản xạ nhận diện ngay loại bẫy trong Reading, Listening và Speaking chỉ trong 8 giây và nêu cách xử lý chuẩn xác.',
        en: 'Identify Reading, Listening, and Speaking exam traps instantly and articulate the correct strategy within 8 seconds.',
      },
      intro: {
        vi: 'Khi bước vào phòng thi thật, khả năng nhận ra bẫy ngay lập tức giúp bạn tiết kiệm hàng chục giây quý giá! Hãy thử thách 3 tình huống phản xạ 8 giây của Tuần 405.',
        en: 'In a live exam, spotting a trap on sight saves precious seconds. Run through three 8-second strategy scenarios covering Reading, Listening, and Task 1.',
      },
      vocab: [
        {
          en: 'pin down',
          ipa: '/pɪn daʊn/',
          vi: 'chốt chính xác, khoanh vùng rõ ràng',
          example: 'Scan proper nouns and dates first to pin down the exact paragraph containing the claim.',
          exampleVi: 'Quét danh từ riêng và năm tháng trước để khoanh vùng chính xác đoạn văn chứa nhận định.',
        },
        {
          en: 'qualifier',
          ipa: '/ˈkwɑː.lɪ.faɪ.ɚ/',
          vi: 'từ hạn định mức độ (all, only, rarely, primarily)',
          example: 'One extreme qualifier like "exclusively" often flips a True-looking sentence into False.',
          exampleVi: 'Chỉ một từ hạn định cực đoan như "exclusively" thường lật ngược một câu tưởng True thành False.',
        },
        {
          en: 'unwarranted',
          ipa: '/ʌnˈwɔːr.ən.t̬ɪd/',
          vi: 'không có cơ sở, suy diễn vô căn cứ',
          example: 'Guessing a writer’s hidden motive without textual evidence leads to unwarranted errors.',
          exampleVi: 'Đoán động cơ ẩn của tác giả khi thiếu bằng chứng văn bản dẫn tới sai sót vô căn cứ.',
        },
        {
          en: 'recover',
          ipa: '/rɪˈkʌv.ɚ/',
          vi: 'lấy lại nhịp độ làm bài bình thường',
          example: 'Marking a quick star and moving on lets you recover rhythm within seconds.',
          exampleVi: 'Đánh dấu sao nhanh rồi đi tiếp giúp bạn lấy lại nhịp làm bài chỉ trong vài giây.',
        },
      ],
      patterns: [
        {
          en: '[Pin down] the key [qualifier] first; avoid [unwarranted] guesses and [recover] pace smoothly if a line feels tricky.',
          vi: '[Khoanh vùng] đúng [từ hạn định] trước; tránh suy diễn [vô căn cứ] và [lấy lại nhịp] mượt mà nếu gặp câu hóc búa.',
        },
      ],
      pronunciation: [
        {
          sound: 'qualifier /ˈkwɑː.lɪ.faɪ.ɚ/ · unwarranted /ʌnˈwɔːr.ən.t̬ɪd/',
          ipa: '/ˈkwɑː.lɪ.faɪ.ɚ · ʌnˈwɔːr.ən.t̬ɪd/',
          tip: {
            vi: 'Nhấn âm KWOL trong "qualifier" và âm WOR trong "unwarranted".',
            en: 'Stress KWOL in "qualifier" and WOR in "unwarranted".',
          },
          example: 'pin down · qualifier · unwarranted · recover',
        },
      ],
      audioLines: [
        'Band 8.0 performance relies on recognizing exam mechanics automatically under fatigue.',
        'Always circle qualifiers like "solely" or "partially" before choosing False over Not Given.',
        'In Listening, wait past any backtrack phrase before writing down numbers or decisions.',
        'Apply these reflexes cleanly across today’s three eight-second strategy prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống phản xạ chiến lược thi trong 8 giây/câu.',
          en: 'Complete all 3 strategic exam-trap prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Pinning down extreme qualifiers prevents unwarranted inferences and helps candidates recover speed immediately.',
      voicePromptVi: 'Khoanh vùng chính xác các từ hạn định cực đoan giúp tránh suy diễn vô căn cứ và lấy lại tốc độ làm bài ngay lập tức.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai rà soát chiến thuật trước giờ G cùng Chuyên gia Maya!',
        en: 'Day 7: Role-play a pre-exam tactical audit with Test Strategist Maya!',
      },
      speedDrill: [
        {
          id: 'w405-sd1',
          promptEn: 'TFNG Trap: Text says "Many commuters switched to rail." Statement says "All commuters abandoned cars." False or Not Given—and why?',
          promptVi: 'Bẫy TFNG: Bài viết "Many commuters switched to rail." Đề hỏi "All commuters abandoned cars." Chọn False hay Not Given—vì sao?',
          sampleAnswerEn: 'False—the extreme qualifier "all" directly contradicts the passage’s limited "many."',
          sampleAnswerVi: 'Là False—từ hạn định cực đoan "all" mâu thuẫn trực diện với mức giới hạn "many" trong bài.',
          targetSeconds: 8,
        },
        {
          id: 'w405-sd2',
          promptEn: 'Listening Trap: Speaker says "I loved the pacing—mind you, the final case study felt rushed." Summarize the speaker’s real stance.',
          promptVi: 'Bẫy Listening: Người nói bảo "I loved the pacing—mind you, the final case study felt rushed." Tóm tắt lập trường thật.',
          sampleAnswerEn: 'Generally positive, with a specific caveat criticizing the rushed closing case study.',
          sampleAnswerVi: 'Nhìn chung tích cực, nhưng kèm lưu ý chê phần nghiên cứu tình huống cuối bị vội vàng.',
          targetSeconds: 8,
        },
        {
          id: 'w405-sd3',
          promptEn: 'Task 1 Overview: Tech jobs rose 40%, retail held steady at 20%, farming dipped 10%. Give a one-sentence Overview.',
          promptVi: 'Overview Task 1: Việc làm công nghệ tăng 40%, bán lẻ giữ mức 20%, nông nghiệp giảm 10%. Nói 1 câu Overview chuẩn.',
          sampleAnswerEn: 'Overall, tech employment steadily outpaced stagnant retail and declining farming, widening a marked sector disparity.',
          sampleAnswerVi: 'Nhìn chung, việc làm công nghệ vượt tốc so với bán lẻ chững lại và nông nghiệp suy giảm, nới rộng chênh lệch giữa các ngành.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week405-tactical-audit-roleplay',
      title: {
        vi: 'Nhập vai: Tổng duyệt chiến lược trước ngày thi cùng Chuyên gia Maya',
        en: 'Role-Play: Pre-Exam Tactical Audit with Strategist Maya',
      },
      subtitle: {
        vi: 'game plan, bottleneck, safeguard, peak readiness',
        en: '6-turn pre-exam strategy briefing with Test Strategist Maya',
      },
      goal: {
        vi: 'Trình bày rõ ràng kế hoạch tác chiến cho cả bốn kỹ năng IELTS 8.0 / CAE cùng Chuyên gia Maya trước kỳ sát hạch tổng hợp.',
        en: 'Articulate a clear, calm four-skill exam game plan with Test Strategist Maya ahead of the final simulation.',
      },
      intro: {
        vi: 'Chỉ còn một tuần nữa là tới kỳ Checkpoint mô phỏng thi C1 toàn diện! Bạn ngồi rà soát lại toàn bộ chiến thuật xử lý đề Đọc – Nghe – Nói – Viết với Chuyên gia Maya để đảm bảo không còn lỗ hổng tâm lý hay kỹ thuật.',
        en: 'With next week’s full C1 simulation approaching, meet Test Strategist Maya to verify your Reading, Listening, Speaking, and Writing tactics.',
      },
      vocab: [
        {
          en: 'game plan',
          ipa: '/ˈɡeɪm plæn/',
          vi: 'kế hoạch tác chiến, chiến lược thi đấu cụ thể',
          example: 'Walking into Reading with a strict timing game plan eliminates last-minute panic.',
          exampleVi: 'Bước vào phần Đọc với kế hoạch chia giờ chặt chẽ giúp loại bỏ hoảng loạn phút cuối.',
        },
        {
          en: 'safeguard',
          ipa: '/ˈseɪf.ɡɑːrd/',
          vi: 'bảo vệ, giữ an toàn cho (điểm số hoặc thời gian)',
          example: 'Reserving five editing minutes safeguards both grammar accuracy and register.',
          exampleVi: 'Giữ lại năm phút biên tập giúp bảo vệ cả độ chính xác ngữ pháp lẫn văn phong.',
        },
        {
          en: 'tunnel vision',
          ipa: '/ˈtʌn.əl ˈvɪʒ.ən/',
          vi: 'tầm nhìn đường hầm (cắm đầu vào một câu khó mà quên cả đồng hồ)',
          example: 'Stubborn tunnel vision on Question 14 often costs candidates three easy points on Page 4.',
          exampleVi: 'Bám chấp một cách mù quáng vào Câu 14 thường khiến thí sinh mất ba điểm dễ ở Trang 4.',
        },
        {
          en: 'peak readiness',
          ipa: '/piːk ˈred.i.nəs/',
          vi: 'trạng thái sẵn sàng cao độ nhất',
          example: 'Light active review and solid sleep ensure peak readiness on exam morning.',
          exampleVi: 'Ôn nhẹ có chủ đích và ngủ đủ giấc đảm bảo trạng thái sẵn sàng cao nhất vào sáng thi.',
        },
      ],
      patterns: [
        {
          en: 'My [game plan] relies on triage to avoid [tunnel vision], [safeguarding] timing for [peak readiness] across every paper.',
          vi: '[Kế hoạch tác chiến] của tôi dựa vào phân loại ưu tiên để tránh [mắc kẹt một chỗ], [bảo vệ] thời gian cho [phong độ đỉnh cao] ở mọi bài thi.',
        },
      ],
      pronunciation: [
        {
          sound: 'safeguard /ˈseɪf.ɡɑːrd/ · readiness /ˈred.i.nəs/',
          ipa: '/ˈseɪf.ɡɑːrd · ˈred.i.nəs/',
          tip: {
            vi: 'Đọc rõ âm /d/ cuối "safeguard" và nhấn âm đầu RED trong "readiness".',
            en: 'Release the final /d/ in "safeguard" and stress RED in "readiness".',
          },
          example: 'game plan · safeguard · tunnel vision · peak readiness',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Before next week’s full simulation, walk me through your Reading game plan. What stops tunnel vision on hard passages?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Strict triage—I allocate fixed checkpoints per passage and flag unsubstantiated TFNG puzzles instead of wrestling one line.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'Smart discipline. How will you safeguard Listening marks if a speaker backtracks quickly?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I wait for the caveat before locking in dates or stances—and if one slips past, I reset composure in three seconds to salvage the rest.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Maya',
          text: 'And for Speaking Part 3 and Writing sprints, what keeps your delivery spontaneous yet accurate?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Answering the exact nuance first, using concise examples, and saving five minutes to cut redundant phrasing secures peak readiness.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tổng duyệt chiến lược cùng Maya và sẵn sàng bước vào Tuần Checkpoint 37.',
          en: 'Complete all 6 tactical briefing turns with Maya and prepare for Checkpoint 37 next week.',
        },
      ],
      voicePromptEn: 'Avoiding tunnel vision with a disciplined game plan safeguards both composure and peak readiness on exam day.',
      voicePromptVi: 'Tránh mắc kẹt một chỗ nhờ kế hoạch tác chiến kỷ luật giúp bảo vệ tâm lý vững vàng và phong độ cao nhất trong ngày thi.',
      nextDayTeaser: {
        vi: 'Tuần 406: Checkpoint 37 — Mô phỏng thi C1 tổng hợp Tuần 397–405!',
        en: 'Week 406: Checkpoint 37—Comprehensive C1 Exam Simulation Review (Weeks 397–405)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi tổng duyệt chiến lược thi IELTS 7.5–8.0 / CAE cùng Chuyên gia Maya trước tuần mô phỏng Checkpoint 37.',
          en: 'Pre-exam tactical audit with Test Strategist Maya covering Reading, Listening, Writing, and Speaking safeguards.',
        },
        partnerName: 'Maya',
        learnerRole: 'Thí sinh tổng duyệt chiến lược (Exam Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s stress-test your exam game plan. In Reading, how do you stop tunnel vision when a True/False/Not Given cluster slows you down?',
            vi: 'Hãy kiểm tra độ bền kế hoạch tác chiến của bạn nhé. Ở phần Đọc, bạn ngăn việc mắc kẹt vào một cụm câu True/False/Not Given khó bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'I circle qualifiers immediately, avoid inferring unsubstantiated comparisons, and apply triage—flagging any stubborn item so I safeguard time for later passages.',
            vi: 'Mình khoanh tròn từ hạn định ngay, tránh suy diễn các phép so sánh không căn cứ và áp dụng phân loại ưu tiên—đánh dấu câu khó để bảo vệ thời gian cho các bài sau.',
            hint: {
              vi: 'Dùng "qualifiers", "unsubstantiated", "triage" và "safeguard".',
              en: 'Use "qualifiers", "unsubstantiated", "triage", and "safeguard".',
            },
          },
          {
            speaker: 'partner',
            en: 'Clean triage. Now what about Listening when speakers drop an early distractor and backtrack two sentences later?',
            vi: 'Phân loại rất gọn. Còn phần Nghe khi người nói tung mồi nhiễu sớm rồi hai câu sau mới đổi ý thì sao?',
          },
          {
            speaker: 'learner',
            en: 'I stay patient for any caveat that supersedes the first figure—and if I ever miss one blank, I recover composure immediately to salvage the remaining questions.',
            vi: 'Mình chờ các từ lưu ý thay thế cho con số đầu tiên—và nếu lỡ mất một chỗ trống, mình lấy lại bình tĩnh ngay để cứu vãn các câu còn lại.',
            hint: {
              vi: 'Dùng "caveat", "supersedes", "composure" và "salvage".',
              en: 'Use "caveat", "supersedes", "composure", and "salvage".',
            },
          },
          {
            speaker: 'partner',
            en: 'Solid reset habit. Finally, how do you guarantee peak readiness in Speaking Part 3 and timed Writing?',
            vi: 'Thói quen ổn định tâm lý rất tốt. Cuối cùng, làm sao bạn đảm bảo phong độ cao nhất ở Nói Part 3 và Viết bấm giờ?',
          },
          {
            speaker: 'learner',
            en: 'Keeping speaking answers spontaneous around the exact nuance, and reserving five editing minutes to cut redundant padding guarantees peak readiness.',
            vi: 'Giữ câu trả lời nói tự nhiên bám đúng sắc thái câu hỏi, và dành năm phút biên tập cắt chữ thừa sẽ đảm bảo phong độ cao nhất.',
            hint: {
              vi: 'Dùng "spontaneous", "nuance", "redundant" và "peak readiness".',
              en: 'Use "spontaneous", "nuance", "redundant", and "peak readiness".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_406 = buildWeekLessons({
  weekNumber: 406,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 37 · Mô phỏng thi C1 Tuần 397–405',
  weekTitleEn: 'Checkpoint 37 · C1 Exam Simulation Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint37-reading-use-of-english-audit',
      title: {
        vi: 'Checkpoint 37 (Ngày 1): Rà soát tổng lực Đọc & Use of English C1',
        en: 'Checkpoint 37: Reading & Use of English Diagnostic Audit',
      },
      subtitle: {
        vi: 'diagnose, recurring, collocational, oversight',
        en: 'Audit Weeks 402 & 405 reading accuracy under full simulation',
      },
      goal: {
        vi: 'Tổng kiểm tra kỹ năng Use of English Parts 1–4 và Reading C1/IELTS để khoanh vùng mọi lỗi lặp lại trước khi bước sang chặng kế tiếp.',
        en: 'Audit C1 Use of English and Reading simulation accuracy to isolate any recurring lexical or structural gaps.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 37—tuần tổng kiểm tra từ Tuần 397 đến Tuần 405! Hôm nay bạn rà soát lại phần Đọc & Use of English: phân biệt lỗi do hổng kết hợp từ (collocational) với lỗi sơ suất chính tả hoặc đọc lướt từ hạn định.',
        en: 'Welcome to Checkpoint 37, reviewing Weeks 397–405 under simulated exam conditions! Today you audit Reading and Use of English performance, separating genuine vocabulary gaps from preventable mechanical oversights.',
      },
      vocab: [
        {
          en: 'diagnose',
          ipa: '/ˌdaɪ.əɡˈnoʊs/',
          vi: 'chẩn đoán, phân tích đúng gốc rễ lỗi sai',
          example: 'Mock exams only pay off when you diagnose why each wrong answer tempted you.',
          exampleVi: 'Đề thi thử chỉ sinh lời khi bạn chẩn đoán được vì sao từng đáp án sai đã đánh lừa mình.',
        },
        {
          en: 'recurring',
          ipa: '/rɪˈkɜːr.ɪŋ/',
          vi: 'lặp đi lặp lại nhiều lần',
          example: 'Missing negative prefixes proved the single recurring pattern across two mock papers.',
          exampleVi: 'Bỏ sót tiền tố phủ định là lỗi lặp đi lặp lại nhiều nhất qua hai bài thi thử.',
        },
        {
          en: 'collocational',
          ipa: '/ˌkɑː.ləˈkeɪ.ʃən.əl/',
          vi: 'thuộc về kết hợp từ cố định',
          example: 'Collocational fluency lets you eliminate three awkward options in Part 1 within seconds.',
          exampleVi: 'Độ nhuần nhuyễn kết hợp từ giúp bạn loại ba phương án gượng gạo ở Part 1 chỉ trong vài giây.',
        },
        {
          en: 'oversight',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          vi: 'sự bỏ sót vô ý khi rà bài',
          example: 'Writing five words instead of six or dropping a plural -s is an avoidable oversight.',
          exampleVi: 'Viết sai giới hạn từ hay thiếu chữ -s số nhiều là sơ suất hoàn toàn có thể tránh.',
        },
      ],
      patterns: [
        {
          en: 'Once we [diagnose] whether errors are [collocational] gaps or [recurring] mechanical [oversights], score jumps become predictable.',
          vi: 'Một khi ta [chẩn đoán] được lỗi thuộc về hổng [kết hợp từ] hay [sơ suất] kỹ thuật [lặp đi lặp lại], mức tăng điểm sẽ rất rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'diagnose /ˌdaɪ.əɡˈnoʊs/ · recurring /rɪˈkɜːr.ɪŋ/',
          ipa: '/ˌdaɪ.əɡˈnoʊs · rɪˈkɜːr.ɪŋ/',
          tip: {
            vi: 'Nhấn âm NOSE trong "diagnose" (/s/ cuối rõ) và âm KUR trong "recurring".',
            en: 'Stress NOSE in "diagnose" with a voiceless final /s/, and stress KUR in "recurring".',
          },
          example: 'diagnose · recurring · collocational · oversight',
        },
      ],
      audioLines: [
        'Checkpoint 37 begins with a calm, data-driven audit of your simulated Reading and Use of English paper.',
        'Separate true collocational gaps from recurring oversights like dropped prefixes or uninverted auxiliaries.',
        'Review every True/False/Not Given error to verify whether you misread a qualifier or inferred beyond the text.',
        'Logging three concrete root causes today sets up cleaner precision tomorrow.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đọc to hai lỗi phổ biến nhất bạn hay gặp khi làm bài Đọc & Use of English.',
          en: 'Listen and state aloud the top two recurring patterns you watch for in Reading & Use of English.',
        },
      ],
      voicePromptEn: 'Diagnosing whether a mistake is a collocational gap or a recurring oversight accelerates C1 exam progress.',
      voicePromptVi: 'Chẩn đoán đúng lỗi sai là do hổng kết hợp từ hay sơ suất lặp lại giúp tăng tốc tiến bộ thi C1.',
      nextDayTeaser: {
        vi: 'Ngày 2: Checkpoint Listening — Kiểm tra khả năng bắt hàm ý đa giọng & bẫy đính chính!',
        en: 'Day 2: Checkpoint Listening—multi-speaker nuance & distractor immunity quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint37-listening-synthesis-quiz',
      title: {
        vi: 'Checkpoint 37 (Ngày 2): Nghe hiểu tổng hợp & Miễn nhiễm bẫy nhiễu',
        en: 'Checkpoint 37: Multi-Speaker Listening & Distractor Audit',
      },
      subtitle: {
        vi: 'attuned, implicit, ambiguous, verify',
        en: 'Test your ear for attitude, hedges, and late turnarounds',
      },
      goal: {
        vi: 'Kiểm chứng độ nhạy bén khi nghe sắc thái đồng thuận – phản đối ngầm và sự thay đổi quyết định ở cấp độ C1.',
        en: 'Verify your ability to track implicit attitude, speaker alignment, and mid-turn corrections in C1 audio.',
      },
      intro: {
        vi: 'Trong phần Nghe của bài mô phỏng Checkpoint 37, đáp án không chỉ nằm ở thông tin bề mặt mà còn ở thái độ ngầm (implicit) giữa hai người nói. Hôm nay bạn tổng kiểm tra tai nghe qua 3 câu hỏi mô phỏng sát đề thi thật.',
        en: 'In Checkpoint 37 Listening, answers hinge as much on implicit speaker attitude as on literal facts. Test your distractor immunity across three exam-grade listening items today.',
      },
      vocab: [
        {
          en: 'attuned',
          ipa: '/əˈtuːnd/',
          vi: 'nhạy bén, bắt sóng tinh tế với ngữ điệu và tín hiệu ngữ cảnh',
          example: 'C1 listeners stay attuned to dry hesitation that signals polite disagreement.',
          exampleVi: 'Người nghe trình độ C1 luôn nhạy bén với sự ngập ngừng nhẹ báo hiệu bất đồng lịch sự.',
        },
        {
          en: 'implicit',
          ipa: '/ɪmˈplɪs.ɪt/',
          vi: 'ngầm ẩn, không nói thẳng nhưng thể hiện rõ qua ngữ cảnh',
          example: 'Her praise carried an implicit warning that the timeline remained overly optimistic.',
          exampleVi: 'Lời khen của cô ấy mang theo cảnh báo ngầm rằng tiến độ vẫn quá lạc quan.',
        },
        {
          en: 'ambiguous',
          ipa: '/æmˈbɪɡ.ju.əs/',
          vi: 'mơ hồ, có thể hiểu theo nhiều cách',
          example: 'When an early remark sounds ambiguous, keep listening for the clarifying example that follows.',
          exampleVi: 'Khi câu mở đầu nghe còn mơ hồ, hãy nghe tiếp ví dụ làm rõ ngay sau đó.',
        },
        {
          en: 'verify',
          ipa: '/ˈver.ə.faɪ/',
          vi: 'xác minh lại cho chắc chắn',
          example: 'Second-play listening lets you verify whether both speakers genuinely agreed on the outcome.',
          exampleVi: 'Lần nghe thứ hai giúp bạn xác minh xem cả hai người nói có thực sự đồng thuận về kết quả không.',
        },
      ],
      patterns: [
        {
          en: 'Staying [attuned] to [implicit] hesitation helps you [verify] intent whenever an early comment feels [ambiguous].',
          vi: 'Giữ sự [nhạy bén] với các ngập ngừng [ngầm ẩn] giúp bạn [xác minh] ý đồ mỗi khi câu đầu nghe còn [mơ hồ].',
        },
      ],
      pronunciation: [
        {
          sound: 'implicit /ɪmˈplɪs.ɪt/ · ambiguous /æmˈbɪɡ.ju.əs/',
          ipa: '/ɪmˈplɪs.ɪt · æmˈbɪɡ.ju.əs/',
          tip: {
            vi: 'Nhấn âm PLIS trong "implicit" và âm BIG trong "ambiguous".',
            en: 'Stress PLIS in "implicit" and BIG in "ambiguous".',
          },
          example: 'attuned · implicit · ambiguous · verify',
        },
      ],
      audioLines: [
        'At Checkpoint 37, listening comprehension means catching both explicit corrections and implicit stance.',
        'When a speaker replies, "That is certainly one way to frame it," stay attuned—polite skepticism usually follows.',
        'Never lock in an answer while a point remains ambiguous; wait for the clarifying clause to verify.',
        'Run through today’s three simulation items to benchmark your distractor immunity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ 3 đoạn hội thoại mô phỏng Checkpoint 37 và hoàn thành bài kiểm tra nghe.',
          en: 'Listen to the three Checkpoint 37 simulation clips and complete the quiz.',
        },
      ],
      voicePromptEn: 'Staying attuned to implicit caveats helps you verify genuine agreement even when phrasing sounds ambiguous.',
      voicePromptVi: 'Nhạy bén với các lưu ý ngầm giúp bạn xác minh sự đồng thuận thực sự ngay cả khi câu chữ nghe còn mơ hồ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Checkpoint Speaking — Hiệu chỉnh cân bằng giữa Độ trôi chảy và Độ chuẩn xác!',
        en: 'Day 3: Checkpoint Speaking—calibrating fluency and grammatical precision!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe 3 đoạn mô phỏng C1 (hợp tác & tự đánh giá) rồi chọn đáp án đúng nhất.',
          en: 'Listen to each Checkpoint 37 simulation clip and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w406-d2-q1',
            audioText: 'Woman: I thought the proposed museum redesign looked bold. Man: Bold is certainly one word for it—mind you, cutting half the reading room seating strikes me as counterproductive.',
            question: {
              vi: 'Thái độ thật của người đàn ông về thiết kế lại bảo tàng là gì?',
              en: 'What is the man’s genuine view of the museum redesign?',
            },
            options: [
              'He enthusiastically supports every detail of the bold layout',
              'He is skeptical because reducing reading-room seating undermines its purpose',
              'He wants to close the museum permanently',
              'He agrees bold designs always increase visitor numbers',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Câu "Bold is certainly one word for it" thể hiện sự dè dặt ngầm, tiếp theo là lời chê việc cắt giảm chỗ ngồi là phản tác dụng.',
              en: 'His dry opener plus "mind you, ... strikes me as counterproductive" signals clear skepticism.',
            },
          },
          {
            id: 'w406-d2-q2',
            audioText: 'Advisor: Most candidates assume Part 4 transformations fail on rare idioms; in practice, four out of five lost marks come from dropping prepositions or changing the key word.',
            question: {
              vi: 'Theo cố vấn, nguyên nhân chính làm mất điểm ở Part 4 là gì?',
              en: 'According to the advisor, what causes most lost marks in Part 4?',
            },
            options: [
              'Small structural slips like missing prepositions or altering the prompt word',
              'Lack of obscure literary vocabulary',
              'Handwriting speed on the answer sheet',
              'Using British rather than American spelling',
            ],
            correctIndex: 0,
            explanation: {
              vi: '80% lỗi mất điểm đến từ sơ suất ngữ pháp nhỏ (rơi giới từ, sửa từ khóa) chứ không phải thiếu thành ngữ hiếm.',
              en: 'Four out of five lost marks come from dropped prepositions or altering the key word.',
            },
          },
          {
            id: 'w406-d2-q3',
            audioText: 'Interviewer: Should every city copy Copenhagen’s bike lanes immediately? Planner: Provided local climate and street widths are weighed up first—copying blueprints blindly invites unintended bottlenecks.',
            question: {
              vi: 'Nhà quy hoạch nhấn mạnh điều kiện gì trước khi nhân rộng mô hình làn xe đạp?',
              en: 'What condition does the planner emphasize before copying bike-lane blueprints?',
            },
            options: [
              'Banning all private cars within twenty-four hours',
              'Weighing local climate and street geometry first',
              'Doubling bus fares to fund bike rentals',
              'Waiting ten years until electric bikes become free',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhà quy hoạch lưu ý ("Provided...") phải cân nhắc khí hậu và bề rộng đường địa phương trước để tránh tắc nghẽn ngoài ý muốn.',
              en: 'The planner stresses weighing local climate and street widths first to avoid unintended bottlenecks.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint37-speaking-calibration',
      title: {
        vi: 'Checkpoint 37 (Ngày 3): Hiệu chỉnh bài Nói C1 — Trôi chảy vs. Chuẩn xác',
        en: 'Checkpoint 37: Speaking Calibration — Fluency vs. Accuracy',
      },
      subtitle: {
        vi: 'calibrate, coherence, hesitation, articulate',
        en: 'Balance natural pace with clean C1 grammar across Parts 2–4',
      },
      goal: {
        vi: 'Tự đánh giá và điều chỉnh nhịp nói C1 sao cho vừa mượt mà không ngập ngừng kéo dài, vừa giữ đúng giới từ, thì và âm đuôi.',
        en: 'Calibrate speaking pace to eliminate disruptive hesitation while protecting tense, prepositions, and final consonants.',
      },
      intro: {
        vi: 'Khi thi thử Nói C1, nhiều bạn mắc một trong hai thái cực: nói quá nhanh khiến rơi âm cuối và rối cấu trúc, hoặc nói quá chậm để soi ngữ pháp đến mức mất hết độ trôi chảy. Hôm nay bạn tìm điểm cân bằng vàng.',
        en: 'In mock C1 Speaking exams, learners often swing between two extremes: racing blindly and dropping endings, or over-monitoring grammar into choppy pauses. Today you calibrate the sweet spot.',
      },
      vocab: [
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh, điều chỉnh cho chuẩn độ cân bằng',
          example: 'Recording a 60-second mock turn helps you calibrate speed without sacrificing clarity.',
          exampleVi: 'Thu âm một lượt nói thử 60 giây giúp bạn hiệu chỉnh tốc độ mà không hy sinh độ rõ nét.',
        },
        {
          en: 'coherence',
          ipa: '/koʊˈhɪr.əns/',
          vi: 'tính mạch lạc, logic chặt chẽ giữa các ý khi nói',
          example: 'Discourse markers like "that said" and "consequently" preserve coherence during long turns.',
          exampleVi: 'Các từ nối như "that said" và "consequently" giữ tính mạch lạc trong các lượt nói dài.',
        },
        {
          en: 'hesitation',
          ipa: '/ˌhez.əˈteɪ.ʃən/',
          vi: 'sự ngập ngừng, khựng lại giữa câu',
          example: 'Brief hesitation to weigh an idea is natural; mid-phrase stalling for basic verbs hurts fluency.',
          exampleVi: 'Ngập ngừng nhẹ để cân nhắc ý là tự nhiên; nhưng khựng giữa cụm từ để tìm động từ cơ bản sẽ làm giảm độ trôi chảy.',
        },
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt mạch lạc rõ ý (tính từ); hoặc phát âm/trình bày rành mạch (động từ /-leɪt/)',
          example: 'An articulate Part 4 reply pairs steady pacing with crisp consonants and natural emphasis.',
          exampleVi: 'Một câu trả lời Part 4 rành mạch kết hợp tốc độ ổn định với phụ âm rõ nét và nhấn trọng âm tự nhiên.',
        },
      ],
      patterns: [
        {
          en: 'When you [calibrate] pacing, brief content pauses stay natural while strong [coherence] keeps every point [articulate] without choppy [hesitation].',
          vi: 'Khi bạn [hiệu chỉnh] nhịp nói, khoảng ngừng ngắn để nghĩ ý vẫn tự nhiên còn [tính mạch lạc] giúp mọi ý [rành mạch] không bị [ngập ngừng] đứt quãng.',
        },
      ],
      pronunciation: [
        {
          sound: 'calibrate /ˈkæl.ə.breɪt/ · coherence /koʊˈhɪr.əns/',
          ipa: '/ˈkæl.ə.breɪt · koʊˈhɪr.əns/',
          tip: {
            vi: 'Nhấn âm đầu KAL trong "calibrate" và âm HEAR trong "coherence".',
            en: 'Stress KAL in "calibrate" and HEAR in "coherence".',
          },
          example: 'calibrate · coherence · hesitation · articulate',
        },
      ],
      audioLines: [
        'Content-related pauses—stopping half a second before answering a tough Part 4 prompt—are completely normal at C1.',
        'Language-related hesitation—repeatedly restarting broken grammar mid-clause—is what lowers fluency bands.',
        'Calibrate your speaking speed ten percent slower than panic pace so your coherence and endings stay intact.',
        'Listen back to one recorded turn and check whether every claim sounds articulate and unhurried.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm lại một câu trả lời Part 2 trong 45 giây ở tốc độ vừa phải, không tự ngắt lời sửa vặt quá 1 lần.',
          en: 'Listen and record a 45-second Part 2 comparison at calibrated pace without excessive mid-sentence self-repair.',
        },
      ],
      voicePromptEn: 'Calibrating speaking pace preserves coherence and limits hesitation so complex C1 ideas sound effortlessly articulate.',
      voicePromptVi: 'Hiệu chỉnh tốc độ nói giúp giữ mạch lạc và hạn chế ngập ngừng để các ý tưởng C1 phức tạp nghe rành mạch tự nhiên.',
      nextDayTeaser: {
        vi: 'Ngày 4: Checkpoint Writing — Nâng cấp Task Achievement & Kiểm chứng lập luận!',
        en: 'Day 4: Checkpoint Writing—upgrading Task Achievement & register accuracy!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint37-writing-audit-upgrade',
      title: {
        vi: 'Checkpoint 37 (Ngày 4): Kiểm tra chéo bài Viết — Lập luận & Văn phong',
        en: 'Checkpoint 37: Writing Audit — Task Achievement & Register',
      },
      subtitle: {
        vi: 'cohesive, register, substantiate, remedy',
        en: 'Verify prompt coverage, balanced tone, and actionable conclusions',
      },
      goal: {
        vi: 'Rà soát toàn diện các tiêu chí chấm Viết C1/IELTS: đáp ứng trọn yêu cầu đề bài, nhất quán văn phong và lập luận có dẫn chứng.',
        en: 'Audit timed writing drafts against core C1/IELTS criteria: full prompt coverage, consistent register, and substantiated arguments.',
      },
      intro: {
        vi: 'Trong tuần Checkpoint 37, hãy rà lại bài Viết như một giám khảo: Bạn có trả lời đủ cả hai vế của đề bài chưa? Có bị trượt văn phong ở phần kết không? Và mỗi kiến nghị đã gắn với giải pháp khả thi chưa?',
        en: 'During Checkpoint 37, review your timed writing with an examiner’s eye: did you address every sub-prompt, keep register steady to the last line, and substantiate every claim with a concrete remedy?',
      },
      vocab: [
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'gắn kết chặt chẽ, liền mạch từ đầu tới cuối',
          example: 'Clear topic sentences keep multi-paragraph essays cohesive under tight sprint conditions.',
          exampleVi: 'Các câu chủ đề rõ ràng giúp bài luận nhiều đoạn gắn kết chặt chẽ trong điều kiện viết nước rút.',
        },
        {
          en: 'register',
          ipa: '/ˈredʒ.ə.stɚ/',
          vi: 'mức độ trang trọng của ngôn ngữ phù hợp với đối tượng đọc',
          example: 'Maintaining an even academic or executive register distinguishes C1 scripts from B2 drafts.',
          exampleVi: 'Giữ vững mức độ trang trọng học thuật hoặc công sở phân biệt bài viết C1 với bản nháp B2.',
        },
        {
          en: 'substantiate',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          vi: 'củng cố bằng lý lẽ hoặc cơ chế minh họa cụ thể',
          example: 'Never leave an abstract claim floating—substantiate it with one plausible mechanism.',
          exampleVi: 'Đừng bao giờ để một nhận định trừu tượng trơ trọi—hãy chứng minh nó bằng một cơ chế hợp lý.',
        },
        {
          en: 'remedy',
          ipa: '/ˈrem.ə.di/',
          vi: 'biện pháp khắc phục, phương thuốc sửa lỗi',
          example: 'Replacing vague wishes with a costed phased rollout provides a credible policy remedy.',
          exampleVi: 'Thay lời mong muốn mơ hồ bằng lộ trình triển khai có tính chi phí tạo ra giải pháp chính sách đáng tin cậy.',
        },
      ],
      patterns: [
        {
          en: 'To keep your script [cohesive] and steady in [register], [substantiate] each diagnosis with a concrete [remedy].',
          vi: 'Để bài viết [gắn kết] và vững [văn phong], hãy [chứng minh] từng nhận định kèm một [biện pháp khắc phục] cụ thể.',
        },
      ],
      pronunciation: [
        {
          sound: 'register /ˈredʒ.ə.stɚ/ · remedy /ˈrem.ə.di/',
          ipa: '/ˈredʒ.ə.stɚ · ˈrem.ə.di/',
          tip: {
            vi: 'Nhấn âm đầu REJ trong "register" và REM trong "remedy".',
            en: 'Stress REJ in "register" and REM in "remedy".',
          },
          example: 'cohesive · register · substantiate · remedy',
        },
      ],
      audioLines: [
        'Examiners check Task Achievement first: did you cover both essay prompts or every report heading requested?',
        'Next, scan for register wobbles—make sure contractions and slang never sneak into formal reports.',
        'Check whether each body paragraph substantiates its main point instead of repeating the same idea in fancier synonyms.',
        'Finally, close every report or proposal with a concrete remedy rather than an open-ended hope.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự đọc to 4 câu hỏi kiểm tra nhanh cho bài Viết trước khi hết giờ thi.',
          en: 'Listen and recite aloud your four-question Writing self-audit before time expires.',
        },
      ],
      voicePromptEn: 'A cohesive essay maintains steady register while substantiating every challenge with a practical remedy.',
      voicePromptVi: 'Một bài luận gắn kết luôn giữ vững văn phong đồng thời chứng minh từng thách thức bằng giải pháp thực tế.',
      nextDayTeaser: {
        vi: 'Ngày 5: Diệt tận gốc các lỗi "hóa thạch" từ B2 trước khi bước lên C1+!',
        en: 'Day 5: Eliminating stubborn B2 fossilized errors across grammar and collocation!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint37-eliminating-b2-fossilizations',
      title: {
        vi: 'Checkpoint 37 (Ngày 5): Quét sạch lỗi "hóa thạch" B2 trước ngưỡng C1+',
        en: 'Checkpoint 37: Eliminating Stubborn B2 Fossilized Errors',
      },
      subtitle: {
        vi: 'fossilize, preposition, concord, refine',
        en: 'Fix persistent small slips that hold near-C1 learners back',
      },
      goal: {
        vi: 'Nhận diện và sửa dứt điểm những lỗi nhỏ nhưng dai dẳng (giới từ cố định, hòa hợp số ít/nhiều, danh từ không đếm được) trước khi hoàn thành Checkpoint 37.',
        en: 'Identify and permanently correct stubborn fossilized slips—prepositions, subject-verb concord, and uncountable nouns.',
      },
      intro: {
        vi: 'Nhiều học viên nói và viết ý tưởng rất sâu sắc nhưng vẫn bị kẹt điểm vì vài lỗi nhỏ đã "hóa thạch" (fossilized) từ lâu: viết "informations", dùng sai giới từ "discuss about", hoặc quên hòa hợp chủ ngữ số ít khi có cụm giới từ chen giữa.',
        en: 'Many advanced learners express complex C1 ideas yet lose polish over tiny fossilized habits from B1–B2: saying "discuss about," pluralizing uncountables, or losing subject-verb concord across long noun phrases.',
      },
      vocab: [
        {
          en: 'fossilize',
          ipa: '/ˈfɑː.sə.laɪz/',
          vi: 'hóa thạch, ăn sâu thành thói quen sai khó bỏ trong ngôn ngữ',
          example: 'Unchecked habits like "equipments" or "despite of" can fossilize even in fluent speakers.',
          exampleVi: 'Những thói quen không được sửa như "equipments" hay "despite of" có thể hóa thạch ngay cả ở người nói lưu loát.',
        },
        {
          en: 'preposition',
          ipa: '/ˌprep.əˈzɪʃ.ən/',
          vi: 'giới từ (một trong những điểm dễ mất điểm nhất ở Open Cloze & Writing)',
          example: 'Double-check prepositions after high-frequency C1 verbs: "result in," "comply with," and "stem from."',
          exampleVi: 'Hãy kiểm tra kỹ giới từ đi sau các động từ C1 tần suất cao: "result in", "comply with" và "stem from".',
        },
        {
          en: 'concord',
          ipa: '/ˈkɑːn.kɔːrd/',
          vi: 'sự hòa hợp ngữ pháp (giữa chủ ngữ và động từ trong câu phức)',
          example: 'Maintain strict concord in long subjects: "A shortage of trained auditors warrants action," not "warrant."',
          exampleVi: 'Giữ đúng hòa hợp chủ–vị trong chủ ngữ dài: "A shortage of trained auditors warrants action", không phải "warrant".',
        },
        {
          en: 'refine',
          ipa: '/rɪˈfaɪn/',
          vi: 'tinh chỉnh, gọt giũa cho chuẩn xác hơn',
          example: 'Keeping a personal top-five slip list helps you refine accuracy across all four exam papers.',
          exampleVi: 'Giữ danh sách năm lỗi cá nhân hay gặp giúp bạn tinh chỉnh độ chuẩn xác ở cả bốn kỹ năng thi.',
        },
      ],
      patterns: [
        {
          en: 'To [refine] C1 accuracy, catch [fossilized] slips in [preposition] pairing and long-clause [concord] early.',
          vi: 'Để [tinh chỉnh] độ chuẩn xác C1, hãy bắt sớm các lỗi đã [hóa thạch] về ghép [giới từ] và [hòa hợp] ở mệnh đề dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'fossilize /ˈfɑː.sə.laɪz/ · concord /ˈkɑːn.kɔːrd/',
          ipa: '/ˈfɑː.sə.laɪz · ˈkɑːn.kɔːrd/',
          tip: {
            vi: 'Nhấn âm đầu FOS trong "fossilize" và âm đầu KON trong "concord".',
            en: 'Stress FOS in "fossilize" and KON in "concord".',
          },
          example: 'fossilize · preposition · concord · refine',
        },
      ],
      audioLines: [
        'At B2-to-C1 level, one persistent preposition mistake stands out far more than an ordinary vocabulary choice.',
        'Watch for classic fossilized traps: "despite" never takes "of," and "discuss" never takes "about."',
        'Check subject-verb concord carefully whenever a plural prepositional phrase separates the head noun from its verb.',
        'Refining these three micro-habits elevates both your Use of English score and Writing polish.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và sửa to thành lời 3 lỗi sai kinh điển: "despite of the rain", "discuss about the budget", "the range of options are wide".',
          en: 'Listen and speak the corrected versions of: "despite of the rain," "discuss about the budget," and "the range of options are wide."',
        },
      ],
      voicePromptEn: 'Refining subject-verb concord and fixed prepositions removes fossilized slips that silently cap C1 exam scores.',
      voicePromptVi: 'Tinh chỉnh sự hòa hợp chủ–vị và giới từ cố định giúp xóa bỏ các lỗi hóa thạch âm thầm kìm chân điểm thi C1.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill Checkpoint 37 — Phản xạ tổng hợp Đọc – Nghe – Nói – Viết trong 8 giây!',
        en: 'Day 6: Checkpoint 37 Speed Drill—8-second multi-skill exam reflexes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint37-capstone-speed-drill',
      title: {
        vi: 'Phản xạ nhanh Checkpoint 37: Tổng hợp 4 kỹ năng thi C1',
        en: 'Checkpoint 37 Speed Drill: Multi-Skill C1 Exam Reflexes',
      },
      subtitle: {
        vi: 'benchmark, rectify, concise, decisive',
        en: 'Fire off accurate C1 fixes across all exam papers in 8 seconds',
      },
      goal: {
        vi: 'Kiểm chứng tốc độ phản xạ tổng hợp qua các bài tập nối kết kiến thức từ Tuần 402 đến 405 trong 8 giây/câu.',
        en: 'Verify rapid multi-skill exam reflexes across Use of English, Speaking, Writing, and IELTS/CAE traps in 8 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill chốt hạ của Checkpoint 37! Ba thử thách 8 giây hôm nay tổng hợp trực tiếp kỹ năng sửa lỗi Use of English, điều phối Speaking Part 3 và nâng cấp câu Writing Report.',
        en: 'Checkpoint 37’s final Speed Drill integrates Use of English fixes, Speaking Part 3 collaboration, and formal Writing calibration—all within 8 seconds per prompt.',
      },
      vocab: [
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'cột mốc đối chiếu, chuẩn đánh giá năng lực',
          example: 'Checkpoint 37 serves as a realistic benchmark of your readiness for full C1 certification.',
          exampleVi: 'Checkpoint 37 đóng vai trò cột mốc đối chiếu thực tế cho mức độ sẵn sàng lấy chứng chỉ C1.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'quyết đoán, mang tính định đoạt kết quả',
          example: 'Decisive triage during dense reading sections saves up to six precious minutes.',
          exampleVi: 'Phân loại ưu tiên quyết đoán ở các bài đọc dày đặc tiết kiệm tới sáu phút quý giá.',
        },
        {
          en: 'polished',
          ipa: '/ˈpɑː.lɪʃt/',
          vi: 'mượt mà, được trau chuốt kỹ lưỡng',
          example: 'Five minutes of targeted editing leaves a report looking polished rather than rushed.',
          exampleVi: 'Năm phút biên tập có trọng tâm giúp bản báo cáo trông chỉn chu thay vì viết vội.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'bản lĩnh phục hồi nhanh trước áp lực',
          example: 'Exam resilience means resetting instantly after any tough listening turn.',
          exampleVi: 'Bản lĩnh phòng thi nghĩa là lấy lại nhịp ngay sau bất kỳ lượt nghe khó nào.',
        },
      ],
      patterns: [
        {
          en: 'Using this [benchmark], [decisive] triage and exam [resilience] deliver a truly [polished] C1 performance.',
          vi: 'Dựa trên [cột mốc đối chiếu] này, phân loại [quyết đoán] và [bản lĩnh] phòng thi mang lại màn thể hiện C1 [chỉn chu].',
        },
      ],
      pronunciation: [
        {
          sound: 'decisive /dɪˈsaɪ.sɪv/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/dɪˈsaɪ.sɪv · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Nhấn âm SIGH trong "decisive" và âm ZIL trong "resilience".',
            en: 'Stress SIGH in "decisive" and ZIL in "resilience".',
          },
          example: 'benchmark · decisive · polished · resilience',
        },
      ],
      audioLines: [
        'Every drill in Checkpoint 37 tests how reliably your C1 reflexes hold up under clock pressure.',
        'Decisive grammar fixes, polished report wording, and calm listening recovery all reinforce one another.',
        'Treat today’s speed round as your final warm-up benchmark before tomorrow’s simulation debrief.',
        'Respond clearly, completely, and concisely within eight seconds per prompt.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill tổng hợp Tuần 402–405 trong 8 giây/câu.',
          en: 'Complete all 3 multi-skill Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'This final benchmark shows how decisive triage and resilience yield polished C1 mastery.',
      voicePromptVi: 'Cột mốc tổng hợp này cho thấy phân loại quyết đoán và bản lĩnh phòng thi mang lại năng lực C1 chỉn chu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Phiên sát hạch Checkpoint 37 tổng kết Tuần 397–405 cùng Chánh khảo thí Prof. Bennett!',
        en: 'Day 7: Checkpoint 37 Capstone Exam Debrief with Lead Assessor Prof. Bennett!',
      },
      speedDrill: [
        {
          id: 'w406-sd1',
          promptEn: 'Fix this fossilized B2 error fast: "Despite of the shortage of funds are worrying, we discussed about solutions."',
          promptVi: 'Sửa nhanh lỗi hóa thạch B2 này: "Despite of the shortage of funds are worrying, we discussed about solutions."',
          sampleAnswerEn: 'Despite the shortage of funds being worrying—or although it is worrying—we discussed practical solutions.',
          sampleAnswerVi: 'Bỏ "of" sau "despite", sửa chủ ngữ hòa hợp và bỏ "about" sau "discussed": "Although the shortage of funds is worrying, we discussed practical solutions."',
          targetSeconds: 8,
        },
        {
          id: 'w406-sd2',
          promptEn: 'Speaking Part 2 + Hedging: Two people stare at a blank whiteboard late at night. Compare and speculate in one C1 sentence.',
          promptVi: 'Speaking Part 2 + Suy đoán: Hai người nhìn bảng trắng trống vào đêm muộn. So sánh/suy đoán trong 1 câu C1.',
          sampleAnswerEn: 'They give the impression of hitting a creative bottleneck and could well be weighing up fresh options before a deadline.',
          sampleAnswerVi: 'Họ tạo cảm giác đang vướng nút thắt ý tưởng và rất có thể đang cân nhắc phương án mới trước hạn chót.',
          targetSeconds: 8,
        },
        {
          id: 'w406-sd3',
          promptEn: 'Report Remedy: Turn "We hope the school buys better laptops next year" into crisp C1 proposal phrasing.',
          promptVi: 'Kiến nghị Báo cáo: Đổi "We hope the school buys better laptops next year" thành văn phong đề xuất C1 sắc gọn.',
          sampleAnswerEn: 'It is recommended that leadership allocate capital to a phased laptop upgrade to streamline lab workflows.',
          sampleAnswerVi: 'Kiến nghị ban lãnh đạo phân bổ ngân sách cho đợt nâng cấp máy tính theo giai đoạn nhằm tinh gọn quy trình phòng lab.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint37-capstone-debrief-roleplay',
      title: {
        vi: 'Nhập vai Checkpoint 37: Phiên tổng kết mô phỏng C1 cùng Prof. Bennett',
        en: 'Role-Play: Checkpoint 37 Capstone Simulation Debrief',
      },
      subtitle: {
        vi: 'synthesize, benchmark, readiness, consolidate',
        en: '6-turn capstone exam review with Lead Assessor Prof. Bennett',
      },
      goal: {
        vi: 'Tổng kết toàn diện kết quả mô phỏng thi C1 (Tuần 397–405) cùng Chánh khảo thí Prof. Bennett và xác lập bước tiến lên chặng C1 hoàn chỉnh.',
        en: 'Synthesize Checkpoint 37 simulation outcomes across all four skills with Lead Assessor Prof. Bennett.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Ngày 7 của Checkpoint 37! Trong buổi sát hạch tổng kết với Chánh khảo thí Prof. Bennett, bạn sẽ trình bày cách mình làm chủ Reading & Use of English, Speaking Parts 2–4, Timed Writing và chiến thuật IELTS/CAE để sẵn sàng cho những tuần cuối của chặng B2→C1.',
        en: 'Congratulations on reaching Checkpoint 37 Day 7! Meet Lead Assessor Prof. Bennett to synthesize your Weeks 397–405 exam-simulation mastery across Use of English, Speaking, Writing, and test strategy.',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp, kết nối các mảng kỹ năng thành một hệ thống thống nhất',
          example: 'Checkpoint 37 asks candidates to synthesize lexical precision with calm exam strategy.',
          exampleVi: 'Checkpoint 37 yêu cầu thí sinh tổng hợp độ chính xác từ vựng với chiến lược phòng thi điềm tĩnh.',
        },
        {
          en: 'consolidate',
          ipa: '/kənˈsɑː.lə.deɪt/',
          vi: 'củng cố vững chắc (kiến thức và phong độ đã đạt được)',
          example: 'Two weeks of targeted error-log drills consolidate every gain made since Week 397.',
          exampleVi: 'Hai tuần luyện nhật ký lỗi có trọng tâm giúp củng cố mọi bước tiến đạt được từ Tuần 397.',
        },
        {
          en: 'readiness',
          ipa: '/ˈred.i.nəs/',
          vi: 'mức độ sẵn sàng hoàn chỉnh',
          example: 'Consistent scores above seventy-five percent confirm genuine C1 exam readiness.',
          exampleVi: 'Điểm ổn định trên bảy mươi lăm phần trăm xác nhận mức độ sẵn sàng thi C1 thực chất.',
        },
        {
          en: 'command',
          ipa: '/kəˈmænd/',
          vi: 'khả năng làm chủ, điều khiển ngôn ngữ điêu luyện',
          example: 'Demonstrating steady register and syntactic variety proves authentic C1 command.',
          exampleVi: 'Thể hiện văn phong ổn định và đa dạng cú pháp chứng minh khả năng làm chủ C1 đích thực.',
        },
      ],
      patterns: [
        {
          en: 'Having [synthesized] strategy and precision, I can [consolidate] genuine C1 [command] and verify full exam [readiness].',
          vi: 'Sau khi [tổng hợp] chiến lược và độ chính xác, tôi có thể [củng cố] khả năng [làm chủ] C1 thực chất và xác nhận mức độ [sẵn sàng] thi cử.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · consolidate /kənˈsɑː.lə.deɪt/',
          ipa: '/ˈsɪn.θə.saɪz · kənˈsɑː.lə.deɪt/',
          tip: {
            vi: 'Nhấn âm đầu SIN trong "synthesize" (/θ/ nhẹ không bật hơi mạnh) và âm SOL trong "consolidate".',
            en: 'Stress SIN in "synthesize" and SOL in "consolidate".',
          },
          example: 'synthesize · consolidate · readiness · command',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Prof. Bennett',
          text: 'Welcome to your Checkpoint 37 review. Looking across your full simulation, where did your C1 command improve most sharply?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Synthesizing collocations with syntactic checks—spotting Part 3 prefixes and Part 4 inversions immediately lifted accuracy.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Bennett',
          text: 'And how did your Speaking Part 2 and Part 3 fluency hold up when you slowed down slightly?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Calibrating pace cut mid-clause hesitation, letting me juxtapose photos cleanly and piggyback on my partner with poise.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Bennett',
          text: 'Excellent. What final habit consolidates your timed Writing and IELTS Reading readiness?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Reserving five editing minutes to fix concord or redundant phrasing, while applying triage on TFNG qualifiers.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt sát hạch Checkpoint 37 cùng Prof. Bennett và tự chấm điểm tổng kết Tuần 397–405.',
          en: 'Complete all 6 Checkpoint 37 debrief turns with Prof. Bennett and self-rate your Weeks 397–405 mastery.',
        },
      ],
      voicePromptEn: 'Synthesizing strategic triage with lexical precision consolidates genuine C1 command and full exam readiness.',
      voicePromptVi: 'Tổng hợp chiến lược phân loại ưu tiên với độ chính xác từ vựng giúp củng cố khả năng làm chủ C1 và sự sẵn sàng thi cử toàn diện.',
      nextDayTeaser: {
        vi: 'Tuần 407: Bước vào chặng tinh hoa cuối của B2→C1 — Giao tiếp lãnh đạo, Đàm phán cấp cao & Diễn thuyết C1!',
        en: 'Week 407: Entering the Final B2→C1 Stretch—Executive Leadership, Negotiation & C1 Rhetoric!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên sát hạch tổng kết Checkpoint 37 (Tuần 397–405) cùng Chánh khảo thí Prof. Bennett: đánh giá toàn diện 4 kỹ năng thi C1.',
          en: 'Checkpoint 37 capstone debrief with Lead Assessor Prof. Bennett reviewing Weeks 397–405 C1 exam simulation performance.',
        },
        partnerName: 'Prof. Bennett',
        learnerRole: 'Ứng viên sát hạch C1 (C1 Capstone Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s review your Checkpoint 37 benchmark across all papers. First, how did you eliminate those recurring Use of English and TFNG oversights?',
            vi: 'Cùng rà lại cột mốc Checkpoint 37 của bạn qua các bài thi nhé. Trước hết, bạn đã loại bỏ các lỗi lặp lại ở Use of English và TFNG bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'By diagnosing whether errors were collocational or mechanical—checking negative affixes like disproportionate and refusing to infer unsubstantiated TFNG comparisons.',
            vi: 'Bằng cách chẩn đoán xem lỗi thuộc về kết hợp từ hay kỹ thuật—kiểm tra tiền tố phủ định như disproportionate và kiên quyết không tự suy diễn các phép so sánh thiếu căn cứ ở TFNG.',
            hint: {
              vi: 'Dùng "diagnosing", "collocational", "disproportionate" và "unsubstantiated".',
              en: 'Use "diagnosing", "collocational", "disproportionate", and "unsubstantiated".',
            },
          },
          {
            speaker: 'partner',
            en: 'Very thorough. Turning to Speaking, your Part 2 and Part 3 control sounded far more articulate—what changed in your delivery?',
            vi: 'Rất kỹ lưỡng. Sang phần Nói, khả năng kiểm soát Part 2 và Part 3 của bạn nghe rành mạch hơn hẳn—điều gì đã thay đổi trong cách thể hiện?',
          },
          {
            speaker: 'learner',
            en: 'I calibrated my speed to limit hesitation, juxtaposed two scenes immediately with modal speculation, and stayed succinct so my partner and I could strike a clear balance.',
            vi: 'Mình hiệu chỉnh tốc độ để giảm ngập ngừng, đặt hai khung hình cạnh nhau ngay bằng suy đoán tinh tế và nói súc tích để hai bạn thi cân bằng quan điểm rõ ràng.',
            hint: {
              vi: 'Dùng "calibrated", "hesitation", "juxtaposed" và "succinct".',
              en: 'Use "calibrated", "hesitation", "juxtaposed", and "succinct".',
            },
          },
          {
            speaker: 'partner',
            en: 'Impressive poise. Finally, how will you consolidate your C1 command across timed Writing sprints and high-pressure Listening papers?',
            vi: 'Phong thái rất ấn tượng. Cuối cùng, bạn sẽ củng cố khả năng làm chủ C1 ở các bài Viết nước rút và Nghe áp lực cao ra sao?',
          },
          {
            speaker: 'learner',
            en: 'Synthesizing both habits: waiting past listening caveats to verify facts, while saving five writing minutes to fix concord, refine prepositions, and substantiate every feasible remedy.',
            vi: 'Tổng hợp cả hai thói quen: chờ qua các lưu ý đính chính khi nghe để xác minh dữ kiện, đồng thời giữ năm phút sửa lỗi hòa hợp chủ–vị, tinh chỉnh giới từ và chứng minh từng giải pháp khả thi.',
            hint: {
              vi: 'Dùng "synthesizing", "caveats", "verify", "concord" và "substantiate".',
              en: 'Use "synthesizing", "caveats", "verify", "concord", and "substantiate".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_402_TO_406: LessonDay[] = [
  ...WEEK_402,
  ...WEEK_403,
  ...WEEK_404,
  ...WEEK_405,
  ...WEEK_406,
];
