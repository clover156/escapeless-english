import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_362 = buildWeekLessons({
  weekNumber: 362,
  level: 'Level B2→C1',
  weekTitleVi: 'Tỉnh lược & Thay thế (Ellipsis & Substitution) cho mạch nói tự nhiên',
  weekTitleEn: 'Ellipsis & Substitution for Natural Cohesion',
  days: [
    {
      dayNumber: 1,
      slug: 'nominal-substitution-one-ones-same',
      title: {
        vi: 'Thay thế danh từ (one, ones, the same) để tránh lặp thô',
        en: 'Nominal Substitution: One, Ones & The Same',
      },
      subtitle: {
        vi: 'one, ones, the same, nominal substitution',
        en: 'Replace repeated nouns cleanly without losing precision',
      },
      goal: {
        vi: 'Sử dụng nhuần nhuyễn "one", "ones", "the same" và tỉnh lược danh từ sau tính từ/lượng từ trong văn nói C1.',
        en: 'Use nominal substitution and noun-phrase ellipsis effortlessly to eliminate clumsy repetition.',
      },
      intro: {
        vi: 'Người học trình độ trung cấp thường lặp lại nguyên danh từ ("the old policy... the new policy"), khiến câu nói nặng nề. Ở cấp độ C1, thay thế danh từ (nominal substitution) giúp mạch nói gọn, sáng và tự nhiên như người bản xứ.',
        en: 'Repeating full noun phrases makes advanced speech sound mechanical. Nominal substitution with "one", "ones", and "the same" keeps your English crisp, cohesive, and idiomatic.',
      },
      vocab: [
        {
          en: 'redundancy',
          ipa: '/rɪˈdʌn.dən.si/',
          vi: 'sự dư thừa, lặp từ không cần thiết',
          example: 'Skilled speakers eliminate redundancy by substituting previously mentioned nouns.',
          exampleVi: 'Người nói điêu luyện loại bỏ sự dư thừa bằng cách thay thế các danh từ đã nhắc trước đó.',
        },
        {
          en: 'the former',
          ipa: '/ðə ˈfɔːr.mɚ/',
          vi: 'cái/người được nhắc trước (trong hai đối tượng)',
          example: 'We weighed cost against speed and prioritized the former.',
          exampleVi: 'Chúng tôi cân nhắc giữa chi phí và tốc độ, và đã ưu tiên yếu tố đầu tiên.',
        },
        {
          en: 'the latter',
          ipa: '/ðə ˈlæt̬.ɚ/',
          vi: 'cái/người được nhắc sau (trong hai đối tượng)',
          example: 'Between a quick patch and a full redesign, the latter proved more durable.',
          exampleVi: 'Giữa bản vá nhanh và thiết kế lại toàn bộ, phương án sau tỏ ra bền vững hơn.',
        },
        {
          en: 'the same applies',
          ipa: '/ðə seɪm əˈplaɪz/',
          vi: 'điều tương tự cũng đúng/áp dụng cho',
          example: 'Clarity matters in written memos, and the same applies to executive briefings.',
          exampleVi: 'Sự rõ ràng rất quan trọng trong văn bản nội bộ, và điều tương tự cũng đúng với báo cáo điều hành.',
        },
      ],
      patterns: [
        {
          en: 'Rather than adopting the earlier proposal, the committee backed [a more flexible one], and [the same applies] to the timeline.',
          vi: 'Thay vì chọn đề xuất cũ, ủy ban đã ủng hộ [một phương án linh hoạt hơn], và [điều tương tự cũng áp dụng] cho lộ trình.',
          note: {
            vi: 'Không dùng "one" thay cho danh từ không đếm được; với danh từ số nhiều dùng "ones".',
            en: 'Never substitute uncountable nouns with "one"; use "ones" for countable plurals.',
          },
        },
        {
          en: 'We tested two prototypes—[the former] reduced latency, while [the latter] cut power usage.',
          vi: 'Chúng tôi thử nghiệm hai nguyên mẫu—[mẫu đầu] giảm độ trễ, còn [mẫu sau] giảm điện năng tiêu thụ.',
        },
      ],
      pronunciation: [
        {
          sound: 'redundancy /rɪˈdʌn.dən.si/ · latter /ˈlæt̬.ɚ/',
          ipa: '/rɪˈdʌn.dən.si · ˈlæt̬.ɚ/',
          tip: {
            vi: 'Nhấn âm 2 DUN trong "redundancy" và bật âm /t̬/ nhẹ (flap T) trong "latter".',
            en: 'Stress DUN in "redundancy" and use a light alveolar flap /t̬/ in "latter".',
          },
          example: 'redundancy · former · latter',
        },
      ],
      audioLines: [
        'Good speakers avoid repeating a noun phrase twice when "one" or "ones" can carry the reference.',
        'If two options are on the table, you can contrast the former with the latter in seconds.',
        'Notice that "one" works for countable singulars, whereas uncountable nouns require repeating or rephrasing.',
        'Mastering nominal substitution immediately removes verbal redundancy from your explanations.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý cách "one" và "the latter" nối ý, rồi ghi âm 2 câu so sánh hai lựa chọn công việc không lặp danh từ chính.',
          en: 'Listen to the 4 lines, notice how "one" and "the latter" link ideas, and record 2 sentences comparing two work options without repeating the head noun.',
        },
      ],
      voicePromptEn: 'We compared the initial draft with the revised one, and the latter cut out unnecessary redundancy.',
      voicePromptVi: 'Chúng tôi so sánh bản nháp đầu với bản chỉnh sửa, và bản sau đã loại bỏ sự lặp thừa không cần thiết.',
      nextDayTeaser: {
        vi: 'Ngày 2: Thay thế động từ & mệnh đề với "do so", "so", "not" + Bài nghe kiểm tra!',
        en: 'Day 2: Verbal & clausal substitution ("do so", "hope so", "if not") + Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'verbal-clausal-substitution-do-so',
      title: {
        vi: 'Thay thế cụm động từ & cả mệnh đề: do so, so, not',
        en: 'Verbal & Clausal Substitution: Do So, So & Not',
      },
      subtitle: {
        vi: 'do so, presume so, if not, otherwise',
        en: 'Refer back to whole actions and clauses effortlessly',
      },
      goal: {
        vi: 'Nghe hiểu và dùng chính xác "do so" (trang trọng), "do it/that" (cụ thể) và "so/not" sau các động từ nhận thức.',
        en: 'Distinguish formal "do so" from "do that" and use clausal "so" and "not" after stance verbs.',
      },
      intro: {
        vi: 'Khi muốn nhắc lại cả một hành động dài ("expand into regional markets"), người bản xứ không nói lại cả cụm—họ dùng "do so". Và sau các động từ như "suppose, presume, fear", chỉ cần "so" hoặc "not" là đủ.',
        en: 'Instead of repeating an entire verb phrase or clause, C1 speakers compress it with "do so", "so", or "not". Today you sharpen your ear for these high-efficiency substitutes.',
      },
      vocab: [
        {
          en: 'do so',
          ipa: '/duː soʊ/',
          vi: 'làm như vậy (thay thế trang trọng cho cả cụm động từ trước đó)',
          example: 'Anyone wishing to withdraw may do so before Friday without penalty.',
          exampleVi: 'Bất kỳ ai muốn rút lui đều có thể làm như vậy trước thứ Sáu mà không bị phạt.',
        },
        {
          en: 'presume so',
          ipa: '/prɪˈzuːm soʊ/',
          vi: 'cho là vậy, đoán chắc là như thế',
          example: 'Will the board ratify the amendment tonight? I presume so, given yesterday’s consensus.',
          exampleVi: 'Hội đồng có phê chuẩn sửa đổi tối nay không? Tôi cho là có, xét theo sự đồng thuận hôm qua.',
        },
        {
          en: 'if not',
          ipa: '/ɪf nɑːt/',
          vi: 'nếu không thì (thay thế cho cả mệnh đề phủ định)',
          example: 'We need clear metrics by noon; if not, the launch review will be postponed.',
          exampleVi: 'Chúng ta cần số liệu rõ trước trưa; nếu không, buổi rà soát ra mắt sẽ bị hoãn.',
        },
        {
          en: 'cohesive',
          ipa: '/koʊˈhiː.sɪv/',
          vi: 'gắn kết, mạch lạc, liên kết chặt chẽ',
          example: 'Clausal substitution makes complex arguments sound far more cohesive.',
          exampleVi: 'Việc thay thế mệnh đề giúp các lập luận phức tạp nghe gắn kết hơn hẳn.',
        },
      ],
      patterns: [
        {
          en: 'Should stakeholders decide to revise the forecast, they are free to [do so]—and [if not], we proceed as planned.',
          vi: 'Nếu các bên quyết định điều chỉnh dự báo, họ hoàn toàn có thể [làm như vậy]—còn [nếu không], ta vẫn tiến hành theo kế hoạch.',
        },
        {
          en: 'Do we have sufficient bandwidth to absorb another client? I [presume so], though I would double-check.',
          vi: 'Ta có đủ nguồn lực tiếp nhận thêm khách hàng không? Tôi [cho là có], dù tôi vẫn muốn kiểm tra lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'presume /prɪˈzuːm/ · cohesive /koʊˈhiː.sɪv/',
          ipa: '/prɪˈzuːm · koʊˈhiː.sɪv/',
          tip: {
            vi: 'Đọc "presume" với âm /z/ ở giữa (pri-ZOOM) và "cohesive" nhấn âm 2 HEE.',
            en: 'Pronounce "presume" with /z/ (pri-ZOOM) and stress HEE in "cohesive".',
          },
          example: 'presume so · do so · cohesive',
        },
      ],
      audioLines: [
        'In formal briefings, "do so" neatly replaces a previously stated action without sounding abrupt.',
        'For example, saying "We promised to audit the vendor and will do so next week" keeps the cadence tight.',
        'Similarly, responses like "I suppose so" or "I fear not" replace entire dependent clauses cleanly.',
        'Be careful with "think": native speakers usually say "I don’t think so" rather than "I think not" in everyday speech.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu hỏi trắc nghiệm nghe hiểu và đặt 2 câu dùng "do so" và "I fear not".',
          en: 'Listen to the passage, complete the 3-item quiz, and speak 2 original sentences using "do so" and "I fear not".',
        },
      ],
      voicePromptEn: 'If the team wishes to amend the timeline, they may do so today; if not, I presume the current schedule stands.',
      voicePromptVi: 'Nếu nhóm muốn điều chỉnh lộ trình, họ có thể làm vậy hôm nay; nếu không, tôi cho là lịch hiện tại vẫn giữ nguyên.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tỉnh lược trợ động từ (Auxiliary Ellipsis) trong đối đáp nhanh!',
        en: 'Day 3: Auxiliary ellipsis in crisp replies and parallel clauses!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về thay thế động từ và mệnh đề rồi chọn đáp án đúng.',
          en: 'Listen carefully to the explanations on verbal and clausal substitution and pick the best answer.',
        },
        items: [
          {
            id: 'w362-d2-q1',
            audioText: 'In formal briefings, "do so" neatly replaces a previously stated action without sounding abrupt.',
            question: {
              vi: 'Cụm "do so" được dùng tối ưu nhất trong ngữ cảnh nào?',
              en: 'What is "do so" best used for according to the audio?',
            },
            options: [
              'Replacing an adjective in casual slang',
              'Replacing a previously stated action smoothly in formal speech',
              'Introducing a brand-new topic in an argument',
              'Replacing uncountable nouns at the start of a sentence',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Do so" thay thế gọn gàng một hành động đã nêu trước đó trong bối cảnh trang trọng.',
              en: '"Do so" cleanly replaces a previously mentioned action in formal speech.',
            },
          },
          {
            id: 'w362-d2-q2',
            audioText: 'Similarly, responses like "I suppose so" or "I fear not" replace entire dependent clauses cleanly.',
            question: {
              vi: 'Các cụm như "I suppose so" hoặc "I fear not" thực hiện chức năng gì?',
              en: 'What grammatical function do "I suppose so" and "I fear not" perform?',
            },
            options: [
              'They replace an entire dependent clause',
              'They emphasize a past-tense verb',
              'They signal disagreement with a noun phrase',
              'They turn a statement into a tag question',
            ],
            correctIndex: 0,
            explanation: {
              vi: '"So" và "not" sau động từ quan điểm thay thế cho cả một mệnh đề phụ thuộc.',
              en: 'They replace entire dependent clauses cleanly.',
            },
          },
          {
            id: 'w362-d2-q3',
            audioText: 'Be careful with "think": native speakers usually say "I don’t think so" rather than "I think not" in everyday speech.',
            question: {
              vi: 'Với động từ "think", người bản xứ thường nói thế nào trong giao tiếp hằng ngày?',
              en: 'In everyday speech, which negative form with "think" do native speakers prefer?',
            },
            options: [
              'I think no',
              'I think not',
              'I don’t think so',
              'I am not thinking it',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Trong giao tiếp tự nhiên, "I don’t think so" tự nhiên hơn "I think not" (vốn nghe rất trang trọng hoặc kịch tính).',
              en: 'Native speakers normally prefer "I don’t think so" over the stiff "I think not".',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'auxiliary-ellipsis-natural-replies',
      title: {
        vi: 'Tỉnh lược trợ động từ (Auxiliary Ellipsis) trong hồi đáp & song song',
        en: 'Auxiliary Ellipsis in Replies & Parallel Clauses',
      },
      subtitle: {
        vi: 'she has, nor did I, might have, so will they',
        en: 'Leave out repeated verb phrases while keeping grammar airtight',
      },
      goal: {
        vi: 'Cắt gọn phần vị ngữ lặp lại mà vẫn giữ đúng thì và trợ động từ ("I hadn’t", "she might have", "neither could we").',
        en: 'Drop repeated predicates after auxiliaries while matching tense, aspect, and modality accurately.',
      },
      intro: {
        vi: 'Khi ai đó hỏi "Have they signed off on the budget?", câu trả lời C1 tự nhiên là "Not yet, though they really should have" chứ không lặp lại "signed off on the budget". Chìa khóa nằm ở việc giữ đúng trợ động từ cuối câu.',
        en: 'Stranding the right auxiliary lets you skip the rest of the verb phrase without sacrificing precision—like ending on "they really should have".',
      },
      vocab: [
        {
          en: 'strand an auxiliary',
          ipa: '/strænd ən ɔːɡˈzɪl.jɚ.i/',
          vi: 'để trợ động từ đứng cuối mệnh đề khi tỉnh lược phần sau',
          example: 'Stranding an auxiliary such as "might have" prevents tedious repetition in dialogue.',
          exampleVi: 'Việc để trợ động từ như "might have" đứng cuối giúp tránh lặp lại nhàm chán khi đối thoại.',
        },
        {
          en: 'neither did',
          ipa: '/ˈniː.ðɚ dɪd/',
          vi: 'cũng không làm vậy (đồng tình phủ định kèm đảo ngữ)',
          example: 'The first supplier failed to meet the spec, and neither did the backup.',
          exampleVi: 'Nhà cung cấp đầu tiên không đạt chuẩn, và đơn vị dự phòng cũng vậy.',
        },
        {
          en: 'for that matter',
          ipa: '/fɔːr ðæt ˈmæt̬.ɚ/',
          vi: 'và nói rộng ra thì... cũng thế',
          example: 'I haven’t reviewed the appendix—nor, for that matter, has anyone else.',
          exampleVi: 'Tôi chưa xem phần phụ lục—và thực ra cũng chưa ai xem cả.',
        },
        {
          en: 'conciseness',
          ipa: '/kənˈsaɪs.nəs/',
          vi: 'sự súc tích, ngắn gọn nhưng đủ ý',
          example: 'Auxiliary ellipsis lends immediate conciseness to rapid Q&A exchanges.',
          exampleVi: 'Tỉnh lược trợ động từ mang lại sự súc tích tức thì cho các màn hỏi–đáp nhanh.',
        },
      ],
      patterns: [
        {
          en: 'Few expected the merger to close on schedule, yet [it actually did]—and [so did] the regulatory review.',
          vi: 'Ít ai ngờ thương vụ khép lại đúng hạn, vậy mà [nó đã thực sự khép lại]—và cuộc rà soát pháp lý [cũng thế].',
        },
        {
          en: 'He claimed he hadn’t been briefed, though [he clearly had been].',
          vi: 'Anh ấy nói mình chưa được phổ biến, dù [rõ ràng là đã được phổ biến rồi].',
        },
      ],
      pronunciation: [
        {
          sound: 'auxiliary /ɔːɡˈzɪl.jɚ.i/ · conciseness /kənˈsaɪs.nəs/',
          ipa: '/ɔːɡˈzɪl.jɚ.i · kənˈsaɪs.nəs/',
          tip: {
            vi: 'Khi trợ động từ đứng cuối mệnh đề tỉnh lược ("Yes, I HAVE" / "She MIGHT have"), luôn đọc dạng mạnh (strong form), không nuốt âm.',
            en: 'Always pronounce a stranded auxiliary in its strong form ("Yes, I HAVE", "She MIGHT have"), never reduced.',
          },
          example: 'she HAS · they MIGHT have · neither DID I',
        },
      ],
      audioLines: [
        'Notice that a stranded auxiliary carries nuclear stress because the rest of the verb phrase is omitted.',
        'You should never reduce "have" to a weak schwa if it sits at the end of a clause like "I really should have."',
        'In negative parallels, "nor" and "neither" trigger auxiliary inversion, as in "Neither did the audit team."',
        'Getting the auxiliary right signals full command of English tense and aspect.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu mẫu, giữ dạng phát âm mạnh ở các trợ động từ đứng cuối câu như "did" và "have".',
          en: 'Read the 4 lines aloud, stressing stranded auxiliaries like "did" and "have" in their full strong form.',
        },
      ],
      voicePromptEn: 'Nobody thought the prototype would pass stress testing, yet it did—and so did the backup unit.',
      voicePromptVi: 'Không ai nghĩ nguyên mẫu sẽ vượt qua bài kiểm tra áp lực, thế nhưng nó đã vượt qua—và bộ dự phòng cũng vậy.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tỉnh lược động từ nguyên mẫu ("to"-ellipsis) & cấu trúc so sánh!',
        en: 'Day 4: Infinitive "to"-ellipsis and comparative economy!',
      },
    },
    {
      dayNumber: 4,
      slug: 'infinitive-comparative-ellipsis',
      title: {
        vi: 'Tỉnh lược sau "to" (Infinitive Ellipsis) & Trong câu so sánh',
        en: 'Infinitive "To"-Ellipsis & Comparative Compression',
      },
      subtitle: {
        vi: 'meant to, reluctant to, more than anticipated',
        en: 'End cleanly on "to" or omit shared verbs in comparisons',
      },
      goal: {
        vi: 'Dùng thành thạo tỉnh lược sau "to" ("I’d love to", "forced to") và tỉnh lược trong mệnh đề so sánh ("faster than expected").',
        en: 'Use stranded "to" after catenative verbs and adjectives, plus compressed comparative clauses.',
      },
      intro: {
        vi: 'Trong tiếng Anh tự nhiên, ta thường dừng lại đúng ở chữ "to" ("We didn’t want to cut corners, but we were forced to") hoặc cắt gọn vế sau của phép so sánh ("The rollout cost far less than initially projected").',
        en: 'Leaving "to" stranded at the end of an infinitive clause—and trimming repeated verbs after "than" or "as"—is a hallmark of polished C1 phrasing.',
      },
      vocab: [
        {
          en: 'reluctant to',
          ipa: '/rɪˈlʌk.tənt tuː/',
          vi: 'miễn cưỡng, ngần ngại làm gì',
          example: 'The team was reluctant to delay the release, though data forced them to.',
          exampleVi: 'Đội ngũ rất ngần ngại hoãn phát hành, dù dữ liệu buộc họ phải làm vậy.',
        },
        {
          en: 'obliged to',
          ipa: '/əˈblaɪdʒd tuː/',
          vi: 'bị ràng buộc, bắt buộc phải làm gì',
          example: 'We don’t disclose vendor rates unless legally obliged to.',
          exampleVi: 'Chúng tôi không tiết lộ mức phí nhà cung cấp trừ khi pháp luật bắt buộc phải làm vậy.',
        },
        {
          en: 'than anticipated',
          ipa: '/ðæn ænˈtɪs.ə.peɪ.t̬ɪd/',
          vi: 'hơn mức đã dự liệu/dự đoán trước',
          example: 'Customer onboarding wrapped up two weeks sooner than anticipated.',
          exampleVi: 'Quá trình hướng dẫn khách hàng mới hoàn tất sớm hơn hai tuần so với dự kiến.',
        },
        {
          en: 'if anything',
          ipa: '/ɪf ˈen.i.θɪŋ/',
          vi: 'nếu có thì ngược lại còn... hơn',
          example: 'The revision didn’t weaken the thesis; if anything, it sharpened it.',
          exampleVi: 'Bản chỉnh sửa không làm yếu luận điểm; nếu có thì nó còn làm luận điểm sắc bén hơn.',
        },
      ],
      patterns: [
        {
          en: 'They hadn’t planned to restructure the unit, yet market pressure [compelled them to].',
          vi: 'Họ vốn không định tái cấu trúc bộ phận này, nhưng áp lực thị trường đã [buộc họ phải làm thế].',
        },
        {
          en: 'Integration proved [far smoother than initially anticipated], and [if anything], adoption beat targets.',
          vi: 'Việc tích hợp diễn ra [suôn sẻ hơn nhiều so với dự đoán ban đầu], và [thực tế còn] vượt chỉ tiêu tiếp nhận.',
        },
      ],
      pronunciation: [
        {
          sound: 'reluctant /rɪˈlʌk.tənt/ · obliged /əˈblaɪdʒd/',
          ipa: '/rɪˈlʌk.tənt · əˈblaɪdʒd/',
          tip: {
            vi: 'Khi "to" đứng cuối câu ("forced to", "ought to"), đọc rõ /tuː/ chứ không đọc lướt thành /tə/.',
            en: 'When "to" is stranded at clause end, pronounce it /tuː/, never reduced to /tə/.',
          },
          example: 'forced to /tuː/ · reluctant to · obliged to',
        },
      ],
      audioLines: [
        'After verbs like "mean", "refuse", or "be obliged", you can end cleanly on "to" instead of repeating the verb.',
        'Just remember that "to" takes its full vowel /tuː/ at the end of a sentence, as in "I’d really prefer not to."',
        'Comparative clauses also shed redundant subjects and verbs, leaving crisp phrases like "sooner than anticipated."',
        'Combining both strategies makes analytical commentary sound remarkably fluid and effortless.',
      ],
      missionSteps: [
        {
          vi: 'Ghi âm 2 câu: một câu kết thúc bằng "...obliged to" hoặc "...meant to", và một câu dùng "...than anticipated".',
          en: 'Record 2 sentences: one ending with stranded "to" ("obliged to" / "meant to"), and one using "...than anticipated".',
        },
      ],
      voicePromptEn: 'We were reluctant to overhaul the workflow mid-quarter, yet declining metrics obliged us to.',
      voicePromptVi: 'Chúng tôi ngần ngại đại tu quy trình giữa quý, nhưng các chỉ số đi xuống đã buộc chúng tôi phải làm vậy.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp tỉnh lược hội thoại tự nhiên (Conversational Ellipsis)!',
        en: 'Day 5: Conversational ellipsis for rapid, natural dialogue flow!',
      },
    },
    {
      dayNumber: 5,
      slug: 'conversational-ellipsis-spoken-cohesion',
      title: {
        vi: 'Tỉnh lược hội thoại (Situational Ellipsis) & Mạch nói tự nhiên',
        en: 'Conversational Ellipsis & Spoken Cohesion',
      },
      subtitle: {
        vi: 'situational ellipsis, sounds plausible, any luck, worth a shot',
        en: 'Master natural spoken omissions without losing C1 polish',
      },
      goal: {
        vi: 'Phân biệt tỉnh lược hội thoại tự nhiên với lỗi cụt ngữ pháp, biết lúc nào nên rút gọn và lúc nào nên giữ cấu trúc đầy đủ.',
        en: 'Balance situational ellipsis in conversation with full grammatical clarity in formal settings.',
      },
      intro: {
        vi: 'Trong hội thoại trực tiếp, người bản xứ thường lược chủ ngữ và trợ động từ đầu câu khi ngữ cảnh đã quá rõ ("Care to weigh in?", "Any update on the audit?"). Ngày 5 giúp bạn nối toàn bộ kỹ thuật tỉnh lược tuần này thành một mạch nói mượt mà.',
        en: 'Situational ellipsis drops predictable openings like "Do you" or "Is there" when context is clear. Today weaves all Week 362 cohesion tools into one fluent spoken register.',
      },
      vocab: [
        {
          en: 'situational ellipsis',
          ipa: '/ˌsɪtʃ.uˈeɪ.ʃən.əl ɪˈlɪp.sɪs/',
          vi: 'tỉnh lược theo ngữ cảnh (bỏ chủ ngữ/trợ động từ đầu câu khi nói)',
          example: 'Saying "Ready to wrap up?" instead of "Are you ready..." is classic situational ellipsis.',
          exampleVi: 'Nói "Ready to wrap up?" thay cho "Are you ready..." là ví dụ kinh điển của tỉnh lược theo ngữ cảnh.',
        },
        {
          en: 'economy of phrasing',
          ipa: '/ɪˈkɑː.nə.mi əv ˈfreɪ.zɪŋ/',
          vi: 'sự tiết kiệm câu chữ, diễn đạt gọn ghẽ tối đa',
          example: 'Executives value economy of phrasing over long-winded preambles.',
          exampleVi: 'Các lãnh đạo đánh giá cao sự súc tích câu chữ hơn những lời mở đầu dài dòng.',
        },
        {
          en: 'register shift',
          ipa: '/ˈredʒ.ə.stɚ ʃɪft/',
          vi: 'sự chuyển đổi văn phong (từ thân mật sang trang trọng và ngược lại)',
          example: 'Knowing when to drop initial auxiliaries shows sensitivity to register shift.',
          exampleVi: 'Biết lúc nào nên lược bỏ trợ động từ đầu câu thể hiện sự nhạy bén với chuyển đổi văn phong.',
        },
        {
          en: 'seamlessly',
          ipa: '/ˈsiːm.ləs.li/',
          vi: 'liền mạch, trơn tru không gợn',
          example: 'Ellipsis and substitution weave follow-up points together seamlessly.',
          exampleVi: 'Tỉnh lược và thay thế đan kết các ý nối tiếp với nhau một cách liền mạch.',
        },
      ],
      patterns: [
        {
          en: '[Care to weigh in] before we adjourn? If not, we’ll lock in the revised schedule.',
          vi: '[Bạn có muốn góp ý thêm] trước khi kết thúc không? Nếu không, chúng ta sẽ chốt lịch mới.',
        },
      ],
      pronunciation: [
        {
          sound: 'ellipsis /ɪˈlɪp.sɪs/ · seamlessly /ˈsiːm.ləs.li/',
          ipa: '/ɪˈlɪp.sɪs · ˈsiːm.ləs.li/',
          tip: {
            vi: 'Nhấn âm 2 LIP trong "ellipsis" (ih-LIP-sis) và nối mượt phụ âm cuối trong "seamlessly".',
            en: 'Stress LIP in "ellipsis" (ih-LIP-sis) and keep the /m/–/l/ transition smooth in "seamlessly".',
          },
          example: 'ellipsis · economy · seamlessly',
        },
      ],
      audioLines: [
        'True C1 fluency is rarely about longer sentences; it is often about smarter economy of phrasing.',
        'In informal check-ins, situational ellipsis like "Got a minute?" or "Sounds plausible" builds instant warmth.',
        'Yet in formal presentations, full clauses paired with "do so" and "the latter" project authority.',
        'Switching smoothly between those two modes makes your cohesion sound effortless.',
      ],
      missionSteps: [
        {
          vi: 'Nói 1 phút tổng kết một dự án gần đây, kết hợp ít nhất 1 phép thay thế ("one/do so") và 1 phép tỉnh lược ("should have/obliged to").',
          en: 'Speak for 1 minute summarizing a recent project, integrating at least one substitution ("one"/"do so") and one ellipsis ("should have"/"obliged to").',
        },
      ],
      voicePromptEn: 'Economy of phrasing links ideas seamlessly—whether through situational ellipsis in chats or "do so" in formal talks.',
      voicePromptVi: 'Sự súc tích câu chữ kết nối ý tưởng liền mạch—dù qua tỉnh lược ngữ cảnh khi trò chuyện hay "do so" khi phát biểu trang trọng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ rút gọn câu bằng tỉnh lược & thay thế!',
        en: 'Day 6: 8-second Speed Drill compressing clunky sentences!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week362-ellipsis-substitution-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Rút gọn bằng Tỉnh lược & Thay thế',
        en: 'Speed Drill: Cohesive Ellipsis & Substitution',
      },
      subtitle: {
        vi: 'Rút gọn câu lặp thành tiếng Anh C1 mượt mà trong 8 giây',
        en: 'Compress repetitive prompts into crisp C1 speech in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nén câu bị lặp danh từ hoặc động từ thành cấu trúc tỉnh lược/thay thế tự nhiên trong 8 giây.',
        en: 'Transform repetitive prompts into natural elliptical or substituted replies within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 362! Nghe các câu hỏi hoặc câu dài dòng và bật lại ngay phiên bản C1 gọn ghẽ trong 8 giây.',
        en: 'Time for your Week 362 Speed Drill! Hear each prompt and reply concisely using substitution or ellipsis within 8 seconds.',
      },
      vocab: [
        {
          en: 'taut',
          ipa: '/tɔːt/',
          vi: 'chặt chẽ, gọn gàng, không thừa thãi (lối diễn đạt)',
          example: 'Good editors keep dialogue taut by trimming every repeated verb phrase.',
          exampleVi: 'Biên tập viên giỏi giữ hội thoại chặt chẽ bằng cách cắt bỏ mọi cụm động từ lặp lại.',
        },
        {
          en: 'trim the fat',
          ipa: '/trɪm ðə fæt/',
          vi: 'cắt bỏ phần rườm rà thừa thãi',
          example: 'Before presenting to the VP, trim the fat from your opening slides.',
          exampleVi: 'Trước khi trình bày với Phó Chủ tịch, hãy cắt bỏ phần rườm rà khỏi các slide mở đầu.',
        },
        {
          en: 'verbatim',
          ipa: '/vɝːˈbeɪ.t̬ɪm/',
          vi: 'nguyên văn từng chữ một',
          example: 'There is no need to repeat the clause verbatim when "if not" says it all.',
          exampleVi: 'Không cần lặp lại nguyên văn mệnh đề khi chỉ "if not" đã nói hết ý.',
        },
        {
          en: 'snap reply',
          ipa: '/snæp rɪˈplaɪ/',
          vi: 'câu đáp gọn, nhanh và dứt khoát',
          example: 'Stranded auxiliaries enable a natural snap reply in heated Q&A.',
          exampleVi: 'Trợ động từ đứng cuối giúp tạo câu đáp nhanh, dứt khoát trong phần hỏi đáp căng thẳng.',
        },
      ],
      patterns: [
        {
          en: 'Instead of repeating the clause [verbatim], [trim the fat] so your response stays [taut].',
          vi: 'Thay vì lặp lại mệnh đề [nguyên văn], hãy [cắt bỏ phần thừa] để câu đáp luôn [gọn chặt].',
        },
      ],
      pronunciation: [
        {
          sound: 'verbatim /vɝːˈbeɪ.t̬ɪm/ · taut /tɔːt/',
          ipa: '/vɝːˈbeɪ.t̬ɪm · tɔːt/',
          tip: {
            vi: 'Nhấn âm 2 BAY trong "verbatim" (ver-BAY-tim) và giữ nguyên âm /ɔː/ gọn trong "taut".',
            en: 'Stress BAY in "verbatim" and keep the /ɔː/ vowel clean in "taut".',
          },
          example: 'verbatim · taut · trim the fat',
        },
      ],
      audioLines: [
        'In live conversations, repeating a full clause verbatim slows your rhythm down.',
        'A taut snap reply trims the fat with "I hope not," "we might have," or "if so."',
        'Keep your stressed auxiliary audible so the listener catches your exact tense and stance.',
        'Ready? Answer each of the next three prompts in under eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 tình huống Speed Drill trong 8 giây/câu mà không lặp lại cụm từ dài dòng của đề bài.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each without repeating lengthy phrases verbatim.',
        },
      ],
      voicePromptEn: 'Instead of repeating whole questions verbatim, keep your phrasing taut and trim the fat with clean ellipsis.',
      voicePromptVi: 'Thay vì lặp lại nguyên văn cả câu hỏi, hãy giữ câu chữ gọn chặt và cắt phần thừa bằng tỉnh lược tinh tế.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp biên tập & báo cáo súc tích cùng Tổng biên tập Clara!',
        en: 'Day 7: Role-play an executive debrief and editorial review with Clara!',
      },
      speedDrill: [
        {
          id: 'w362-sd1',
          promptEn: 'Someone asks: "Did the client approve the revised contract, or did they reject the revised contract?" Reply concisely using substitution.',
          promptVi: 'Có người hỏi: "Khách hàng đã duyệt hợp đồng sửa đổi hay từ chối hợp đồng sửa đổi?" Hãy trả lời gọn bằng thay thế.',
          sampleAnswerEn: 'They approved the revised one—and if they hadn’t, we would have reopened talks today.',
          sampleAnswerVi: 'Họ đã duyệt bản sửa đổi rồi—và nếu không, hôm nay ta đã mở lại đàm phán.',
          targetSeconds: 8,
        },
        {
          id: 'w362-sd2',
          promptEn: 'A colleague says: "I didn’t submit my travel receipts yet, and I’m guessing you didn’t submit yours yet either." Agree naturally.',
          promptVi: 'Đồng nghiệp nói: "Tôi chưa nộp hóa đơn công tác, và đoán bạn cũng chưa nộp." Hãy đồng tình tự nhiên.',
          sampleAnswerEn: 'No, neither did I—though I really meant to before lunch.',
          sampleAnswerVi: 'Ừ, mình cũng chưa nộp—dù mình thực sự định nộp trước bữa trưa đấy.',
          targetSeconds: 8,
        },
        {
          id: 'w362-sd3',
          promptEn: 'Your manager asks: "Should we publish the Q4 forecast now, or wait until Friday?" Recommend waiting using "do so" or "not to".',
          promptVi: 'Quản lý hỏi: "Ta nên công bố dự báo Q4 ngay hay đợi đến thứ Sáu?" Hãy khuyên đợi bằng "do so" hoặc "not to".',
          sampleAnswerEn: 'I’d advise not to yet—let’s wait until Friday to do so once legal signs off.',
          sampleAnswerVi: 'Tôi khuyên chưa nên công bố vội—hãy đợi đến thứ Sáu mới làm vậy sau khi pháp chế duyệt xong.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week362-concise-debrief-roleplay',
      title: {
        vi: 'Nhập vai: Họp rà soát chiến lược & Báo cáo súc tích',
        en: 'Role-Play: Crisp Editorial & Strategy Debrief',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Biên tập Clara',
        en: '6-turn concise debrief with Editorial Director Clara',
      },
      goal: {
        vi: 'Phối hợp nhịp nhàng phép tỉnh lược và thay thế trong đối thoại công việc tốc độ C1.',
        en: 'Weave nominal, verbal, and infinitive ellipsis smoothly into a fast-paced executive debrief.',
      },
      intro: {
        vi: 'Bạn đang họp nhanh 5 phút cùng Giám đốc Biên tập Clara để chốt ấn phẩm quý mới. Clara rất ghét câu chữ rườm rà—hãy hồi đáp thật gọn, chuẩn xác và tự nhiên!',
        en: 'You have a 5-minute stand-up with Editorial Director Clara before sending the quarterly brief to print. Match her crisp pace using Week 362 ellipsis and substitution.',
      },
      vocab: [
        {
          en: 'sign off on',
          ipa: '/saɪn ɔːf ɑːn/',
          vi: 'phê duyệt chính thức',
          example: 'Legal hasn’t signed off on the cover note yet, though marketing already has.',
          exampleVi: 'Pháp chế chưa phê duyệt lời tựa bìa, dù bộ phận tiếp thị đã duyệt rồi.',
        },
        {
          en: 'cut back on',
          ipa: '/kʌt bæk ɑːn/',
          vi: 'cắt giảm bớt',
          example: 'We wanted to cut back on footnotes and were finally able to.',
          exampleVi: 'Chúng tôi muốn cắt giảm chú thích cuối trang và cuối cùng đã làm được.',
        },
        {
          en: 'stand by',
          ipa: '/stænd baɪ/',
          vi: 'giữ vững, bảo lưu (quan điểm/dự báo)',
          example: 'The lead analyst stands by her figures, and so does the research team.',
          exampleVi: 'Chuyên viên phân tích trưởng giữ vững số liệu của mình, và nhóm nghiên cứu cũng vậy.',
        },
        {
          en: 'wrap up',
          ipa: '/ræp ʌp/',
          vi: 'hoàn tất, khép lại (cuộc họp/công việc)',
          example: 'Ready to wrap up? If so, let’s circulate the final link.',
          exampleVi: 'Sẵn sàng chốt lại chưa? Nếu rồi thì gửi đường dẫn cuối nhé.',
        },
      ],
      patterns: [
        {
          en: 'I checked [the earlier draft] against [the updated one]—the [latter] is cleaner, and Legal already [signed off on] it.',
          vi: 'Tôi đã đối chiếu [bản nháp cũ] với [bản cập nhật]—[bản sau] gọn hơn nhiều, và pháp chế cũng đã [phê duyệt] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'sign off on · stand by · wrap up',
          ipa: '/saɪn ɔːf ɑːn · stænd baɪ · ræp ʌp/',
          tip: {
            vi: 'Nối âm tự nhiên giữa "sign off" (/saɪ.nɔːf/) và "wrap up" (/ræ.pʌp/).',
            en: 'Link smoothly across "sign off" (/saɪ.nɔːf/) and "wrap up" (/ræ.pʌp/).',
          },
          example: 'sign off · stand by · wrap up',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'Got a second? Did print ops lock in the new layout, or are they sticking with the old one?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'They locked in the new one—it was far faster than anticipated.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'Good to hear. And did the guest editor cut back on the foreword like she meant to?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'She did, though she was reluctant to at first.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Clara',
          text: 'Fair enough. Will Legal sign off on our disclaimer before five?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I presume so—and if not, I’ll follow up so we can wrap up tonight.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 6 lượt đối thoại với Clara và ghi âm phần tóm tắt 1 phút không lặp từ thừa.',
          en: 'Complete all 6 role-play turns with Clara and record a 1-minute repetition-free debrief.',
        },
      ],
      voicePromptEn: 'Print ops chose the revised layout over the earlier one, and Legal expects to sign off before five.',
      voicePromptVi: 'Bên in ấn đã chọn bố cục sửa đổi thay cho bản cũ, và pháp chế dự kiến phê duyệt trước năm giờ.',
      nextDayTeaser: {
        vi: 'Tuần 363: Động từ khiếm khuyết sắc thái cao (might as well, would rather, needn’t have)!',
        en: 'Week 363: Nuanced Modals & Stance Expressions!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi rà soát nhanh 5 phút cùng Giám đốc Biên tập Clara trước giờ gửi in ấn phẩm quý.',
          en: 'A crisp 5-minute editorial check-in with Director Clara right before print lock.',
        },
        partnerName: 'Clara',
        learnerRole: 'Biên tập viên điều phối (Managing Editor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Got a quick minute? Are we running the original cover headline or the shorter one?',
            vi: 'Có rảnh một phút không? Ta chạy tiêu đề bìa bản gốc hay bản ngắn hơn?',
          },
          {
            speaker: 'learner',
            en: 'The shorter one—the former felt cramped, whereas the latter reads cleanly at a glance.',
            vi: 'Bản ngắn hơn ạ—bản đầu hơi chật, còn bản sau đọc lướt qua rất thoáng.',
            hint: {
              vi: 'Dùng "the shorter one", "the former", và "the latter".',
              en: 'Use "the shorter one", "the former", and "the latter".',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed. Did the finance desk sign off on our Q4 charts yet?',
            vi: 'Nhất trí. Bộ phận tài chính đã phê duyệt biểu đồ Q4 của mình chưa?',
          },
          {
            speaker: 'learner',
            en: 'Not yet, though they really should have by noon—I asked them to do so before three.',
            vi: 'Chưa ạ, dù đáng lẽ họ phải duyệt từ trưa—tôi đã nhắc họ làm vậy trước ba giờ.',
            hint: {
              vi: 'Dùng "should have" (tỉnh lược) và "do so".',
              en: 'Use stranded "should have" and "do so".',
            },
          },
          {
            speaker: 'partner',
            en: 'Wait—you didn’t have to pull the international section to make room, did you?',
            vi: 'Khoan—bạn không phải rút chuyên mục quốc tế để lấy chỗ đấy chứ?',
          },
          {
            speaker: 'learner',
            en: 'No, we didn’t—we were reluctant to cut back on it, and thankfully we weren’t obliged to.',
            vi: 'Không ạ, chúng tôi rất ngại cắt giảm mục đó, và may mắn là không bắt buộc phải làm vậy.',
            hint: {
              vi: 'Dùng "reluctant to" và kết thúc bằng "obliged to".',
              en: 'Include "reluctant to" and stranded "obliged to".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_363 = buildWeekLessons({
  weekNumber: 363,
  level: 'Level B2→C1',
  weekTitleVi: 'Động từ khiếm khuyết sắc thái cao: might as well, would rather, needn’t have',
  weekTitleEn: 'Nuanced Modals & Stance Expressions',
  days: [
    {
      dayNumber: 1,
      slug: 'pragmatic-modals-might-as-well',
      title: {
        vi: 'Lựa chọn thực tế & chấp nhận nhẹ: might as well / may as well',
        en: 'Pragmatic Choice: Might as Well & May as Well',
      },
      subtitle: {
        vi: 'might as well, may as well, just as soon, pragmatic',
        en: 'Suggest the sensible option when no better alternative exists',
      },
      goal: {
        vi: 'Dùng chính xác "might as well" và "may as well" để diễn đạt quyết định hợp lý hoặc thái độ chấp nhận thực tế ("đằng nào cũng thế, chi bằng...").',
        en: 'Use "might/may as well" and "would just as soon" to convey pragmatic resignation or equal preference.',
      },
      intro: {
        vi: 'Ở trình độ C1, động từ khiếm khuyết không chỉ nói về khả năng hay nghĩa vụ, mà còn bộc lộ thái độ tinh tế của người nói. Cụm "might as well" cực kỳ phổ biến khi bạn muốn nói: "Dù không lý tưởng lắm, nhưng đằng nào cũng vậy thì làm luôn cho rồi."',
        en: 'At C1 level, modal idioms reveal subtle attitude. "Might as well" captures the exact moment you decide a course of action makes sense simply because there is no compelling reason not to.',
      },
      vocab: [
        {
          en: 'might as well',
          ipa: '/maɪt æz wel/',
          vi: 'đằng nào cũng thế, chi bằng cứ làm luôn đi (vì không có lựa chọn tốt hơn)',
          example: 'Since everyone is already online, we might as well kick off the review early.',
          exampleVi: 'Vì mọi người đều đã trực tuyến cả rồi, chi bằng ta bắt đầu buổi rà soát sớm luôn.',
        },
        {
          en: 'would just as soon',
          ipa: '/wʊd dʒʌst æz suːn/',
          vi: 'thà làm gì còn hơn / cũng chẳng ngại làm cách khác',
          example: 'Honestly, I would just as soon walk twenty minutes as sit in gridlock.',
          exampleVi: 'Thật lòng thì tôi thà đi bộ hai mươi phút còn hơn ngồi kẹt xe.',
        },
        {
          en: 'for lack of a better option',
          ipa: '/fɔːr læk əv ə ˈbet̬.ɚ ˈɑːp.ʃən/',
          vi: 'vì thiếu lựa chọn nào khá hơn',
          example: 'For lack of a better option, they opted for a temporary workaround.',
          exampleVi: 'Vì thiếu lựa chọn tốt hơn, họ tạm chọn giải pháp xử lý tình thế.',
        },
        {
          en: 'resigned',
          ipa: '/rɪˈzaɪnd/',
          vi: 'cam chịu, chấp nhận thực tế một cách bình thản',
          example: 'He sounded oddly resigned when admitting they might as well start from scratch.',
          exampleVi: 'Anh ấy nghe bình thản đến lạ khi thừa nhận đằng nào cũng nên làm lại từ đầu.',
        },
      ],
      patterns: [
        {
          en: 'Given that the flight is delayed three hours, we [might as well] grab dinner here—I [would just as soon] eat calmly as rush later.',
          vi: 'Vì chuyến bay bị hoãn ba tiếng, ta [chi bằng] ăn tối ở đây luôn—tôi [thà] ăn thong thả còn hơn lát nữa chạy vội.',
          note: {
            vi: '"Might as well" đôi khi mang nét chấp nhận nhẹ; dùng giọng điềm tĩnh để tránh nghe cáu kỉnh.',
            en: '"Might as well" can carry mild resignation; keep your tone calm so it sounds constructive.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'might as well /maɪt æz wel/ · resigned /rɪˈzaɪnd/',
          ipa: '/maɪt æz wel · rɪˈzaɪnd/',
          tip: {
            vi: 'Nói lướt "as" thành /əz/ và nối mượt: "might-əz-well" (/maɪ.ɾəzˈwel/). Trong "resigned", chữ "s" đọc là /z/.',
            en: 'Link "might as well" smoothly as /maɪ.ɾəzˈwel/ with weak /əz/. Pronounce "resigned" with /z/.',
          },
          example: 'might as well · just as soon · resigned',
        },
      ],
      audioLines: [
        'We use "might as well" when a situation leaves one obvious, practical step—even if it wasn’t Plan A.',
        'For example, if the projector fails, you might as well switch straight to a collaborative whiteboard discussion.',
        'It can also highlight equal outcomes, as in "If we leave this late, we may as well stay overnight."',
        'Meanwhile, "I’d just as soon wait" politely signals you are completely fine with the simpler alternative.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, nhại theo nhịp nối âm "might-əz-well", rồi ghi âm 1 tình huống công việc dùng "might as well".',
          en: 'Listen, shadow the linked rhythm of "might as well", and record one workplace scenario using it naturally.',
        },
      ],
      voicePromptEn: 'Since the afternoon session was canceled, we might as well finalize next week’s agenda now.',
      voicePromptVi: 'Vì phiên họp chiều bị hủy, chi bằng ta chốt luôn chương trình tuần tới ngay bây giờ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phân biệt "needn’t have" và "didn’t need to" — Hai sắc thái quá khứ hoàn toàn khác nhau!',
        en: 'Day 2: "Needn’t have" vs. "Didn’t need to" — Knowing what actually happened!',
      },
    },
    {
      dayNumber: 2,
      slug: 'neednt-have-vs-didnt-need-to',
      title: {
        vi: 'Phân biệt sắc thái quá khứ: needn’t have vs. didn’t need to',
        en: 'Unnecessary Past Effort: Needn’t Have vs. Didn’t Need To',
      },
      subtitle: {
        vi: 'needn’t have done, didn’t need to, redundant effort, hindsight',
        en: 'Distinguish wasted effort that happened from effort wisely skipped',
      },
      goal: {
        vi: 'Phân biệt rạch ròi "needn’t have + V3" (đã làm rồi mới biết thừa) và "didn’t need to + V" (không cần nên đã không làm).',
        en: 'Use "needn’t have done" for effort performed unnecessarily and "didn’t need to" for effort avoided.',
      },
      intro: {
        vi: 'Đây là cặp cấu trúc C1 rất hay bị nhầm: nếu bạn thức khuya in 50 bản tài liệu nhưng sáng ra cuộc họp chuyển sang online, bạn nói "I needn’t have printed them". Còn nếu bạn biết trước họp online nên chẳng in tờ nào, đó là "I didn’t need to print them".',
        en: 'Both phrases describe lack of necessity in the past, yet one means you did the work anyway ("needn’t have") while the other usually means you skipped it ("didn’t need to").',
      },
      vocab: [
        {
          en: 'needn’t have',
          ipa: '/ˈniː.dənt hæv/',
          vi: 'lẽ ra đã không cần phải làm (nhưng thực tế đã lỡ làm mất rồi)',
          example: 'You needn’t have stayed past midnight; the client pushed the deadline back.',
          exampleVi: 'Lẽ ra bạn không cần thức qua nửa đêm đâu; khách hàng vừa dời hạn chót rồi.',
        },
        {
          en: 'in hindsight',
          ipa: '/ɪn ˈhaɪnd.saɪt/',
          vi: 'nhìn lại sau khi sự việc đã qua',
          example: 'In hindsight, we needn’t have rented the larger hall for a virtual-heavy summit.',
          exampleVi: 'Nhìn lại thì lẽ ra ta không cần thuê hội trường lớn cho một hội nghị chủ yếu trực tuyến.',
        },
        {
          en: 'spare oneself',
          ipa: '/sper wʌnˈself/',
          vi: 'tự tránh cho mình (sự vất vả, phiền phức không đáng có)',
          example: 'By checking the portal early, she didn’t need to go and spared herself an extra trip.',
          exampleVi: 'Nhờ kiểm tra cổng thông tin sớm, cô ấy không cần đi và tự tránh được một chuyến đi thừa.',
        },
        {
          en: 'futile',
          ipa: '/ˈfjuː.t̬əl/',
          vi: 'vô ích, công cốc',
          example: 'Manual data entry turned out to be a futile exercise once the API synced.',
          exampleVi: 'Việc nhập liệu thủ công hóa ra là công việc vô ích ngay khi API đồng bộ xong.',
        },
      ],
      patterns: [
        {
          en: 'In [hindsight], we [needn’t have] rewritten the brief—the original scope stayed intact.',
          vi: '[Nhìn lại] thì lẽ ra chúng ta [đã không cần] viết lại bản tóm tắt—phạm vi ban đầu vẫn giữ nguyên.',
        },
        {
          en: 'Because the data updated automatically, I [didn’t need to] rebuild the chart and [spared myself] two hours.',
          vi: 'Nhờ dữ liệu tự cập nhật, tôi [đã không cần] dựng lại biểu đồ và [tiết kiệm cho mình] hai tiếng.',
        },
      ],
      pronunciation: [
        {
          sound: 'needn’t have /ˈniː.dəntəv/ · futile /ˈfjuː.t̬əl/',
          ipa: '/ˈniː.dəntəv · ˈfjuː.t̬əl/',
          tip: {
            vi: 'Trong văn nói tự nhiên, "needn’t have" thường nối thành /ˈniː.dənt.əv/. Trong tiếng Anh Mỹ, "futile" đọc là FYOO-tuhl (/ˈfjuː.t̬əl/).',
            en: 'Contract "needn’t have" smoothly to /ˈniː.dənt.əv/. In US English, "futile" is FYOO-tuhl (/ˈfjuː.t̬əl/).',
          },
          example: 'needn’t have · in hindsight · futile',
        },
      ],
      audioLines: [
        'When someone says, "You needn’t have brought your laptop," it means you already brought it unnecessarily.',
        'By contrast, "I didn’t need to bring my laptop" usually implies you knew in advance and left it behind.',
        'Notice the gentle warmth of "You needn’t have!" when thanking a host or colleague for an unexpected favor.',
        'In project reviews, pairing "in hindsight" with "needn’t have" diagnoses wasted effort clearly without blame.',
      ],
      missionSteps: [
        {
          vi: 'Đặt 1 câu dùng "needn’t have" cho việc bạn đã lỡ làm thừa và 1 câu dùng "didn’t need to" cho việc bạn đã tránh được.',
          en: 'Speak 1 sentence with "needn’t have" for wasted effort and 1 with "didn’t need to" for effort avoided.',
        },
      ],
      voicePromptEn: 'In hindsight, we needn’t have translated all fifty pages before the client finalized the draft.',
      voicePromptVi: 'Nhìn lại thì lẽ ra ta không cần dịch hết năm mươi trang trước khi khách hàng chốt bản nháp.',
      nextDayTeaser: {
        vi: 'Ngày 3: Diễn đạt mong muốn trái thực tế với "would rather" + Quá khứ & Quá khứ hoàn thành!',
        en: 'Day 3: "Would rather" + Past & Past Perfect for subtle preference and regret!',
      },
    },
    {
      dayNumber: 3,
      slug: 'would-rather-counterfactual-preferences',
      title: {
        vi: 'Mong muốn & Góp ý khéo: would rather + S + Past / Past Perfect',
        en: 'Counterfactual Preferences: Would Rather & Would Sooner',
      },
      subtitle: {
        vi: 'would rather you didn’t, would rather have, would sooner',
        en: 'Express boundaries and past regrets with grammatical precision',
      },
      goal: {
        vi: 'Sử dụng đúng thì lùi ("would rather you waited", "would rather you hadn’t") khi nói về mong muốn dành cho người khác hoặc sự việc đã qua.',
        en: 'Shift tenses accurately after "would rather" when expressing preferences about others or past actions.',
      },
      intro: {
        vi: 'Khi cùng một chủ ngữ, ta dùng "I’d rather stay" hoặc "I’d rather have stayed". Nhưng khi bạn muốn *người khác* làm (hoặc đừng làm) điều gì đó, tiếng Anh C1 bắt buộc lùi thì: "I’d rather you didn’t share that yet" hoặc "I’d rather you hadn’t sent that email".',
        en: 'When the subject changes after "would rather", English shifts into the past subjunctive for present/future wishes and the past perfect for past regrets—an essential C1 diplomacy tool.',
      },
      vocab: [
        {
          en: 'would rather',
          ipa: '/wʊd ˈræð.ɚ/',
          vi: 'muốn ... hơn / thà ... còn hơn (thể hiện ưu tiên hoặc góp ý khéo)',
          example: 'I’d rather you held off on the announcement until compliance reviews it.',
          exampleVi: 'Tôi muốn bạn tạm hoãn thông báo lại cho đến khi bộ phận tuân thủ rà soát xong.',
        },
        {
          en: 'hold off on',
          ipa: '/hoʊld ɔːf ɑːn/',
          vi: 'tạm hoãn, chần chờ chưa làm ngay',
          example: 'We’d rather hold off on hiring until Q2 revenue stabilizes.',
          exampleVi: 'Chúng tôi muốn tạm hoãn tuyển dụng đến khi doanh thu Q2 ổn định.',
        },
        {
          en: 'overstep',
          ipa: '/ˌoʊ.vɚˈstep/',
          vi: 'vượt quá giới hạn/thẩm quyền',
          example: 'She’d rather you hadn’t overstepped your remit during the vendor call.',
          exampleVi: 'Cô ấy giá như bạn đã không vượt quá thẩm quyền trong cuộc gọi với nhà cung cấp.',
        },
        {
          en: 'tactful',
          ipa: '/ˈtækt.fəl/',
          vi: 'khéo léo, tế nhị trong giao tiếp',
          example: 'Using "I’d rather we waited" is a tactful way to slow down a hasty decision.',
          exampleVi: 'Dùng "I’d rather we waited" là cách tế nhị để làm chậm một quyết định vội vã.',
        },
      ],
      patterns: [
        {
          en: 'To be [tactful], I’d [rather you held off on] publishing that metric until we verify the baseline.',
          vi: 'Nói một cách [tế nhị], tôi [muốn bạn tạm hoãn] công bố chỉ số đó cho đến khi ta xác minh xong mốc chuẩn.',
          note: {
            vi: 'Chú ý: nói về hiện tại/tương lai cho người khác vẫn chia V2/ed ("held off", "didn’t").',
            en: 'Note: use simple past ("held off", "didn’t") for present or future preferences about someone else.',
          },
        },
        {
          en: 'I’d [rather we hadn’t] committed to that price—now we have no margin left.',
          vi: 'Giá như [chúng ta đã không] chốt mức giá đó—giờ chúng ta chẳng còn biên lợi nhuận nào.',
        },
      ],
      pronunciation: [
        {
          sound: 'would rather /wʊd ˈræð.ɚ/ · tactful /ˈtækt.fəl/',
          ipa: '/wʊd ˈræð.ɚ · ˈtækt.fəl/',
          tip: {
            vi: 'Giữ âm /ð/ rung ở "rather" (RATH-er) và phát âm rõ cụm /kt/ trong "tactful".',
            en: 'Voice /ð/ cleanly in "rather" and articulate the /kt/ cluster in "tactful".',
          },
          example: 'I’d rather · hold off · tactful',
        },
      ],
      audioLines: [
        'Compare "I’d rather wait" with "I’d rather you waited"—the past tense signals a polite boundary right now.',
        'For past regrets involving someone else, shift one step further back: "I’d rather you hadn’t promised that."',
        'If the subject stays the same for a past regret, use "would rather have": "I’d rather have stayed neutral."',
        'Mastering this tense shift makes delicate workplace pushback sound tactful rather than confrontational.',
      ],
      missionSteps: [
        {
          vi: 'Chuyển câu "Please don’t forward that draft yet" thành lời góp ý tế nhị với "I’d rather you..." và thu âm.',
          en: 'Reframe "Please don’t forward that draft yet" tactfully using "I’d rather you..." and record it.',
        },
      ],
      voicePromptEn: 'I’d rather you held off on circulating the memo, and frankly I’d rather we hadn’t rushed yesterday’s vote.',
      voicePromptVi: 'Tôi muốn bạn tạm hoãn gửi bản ghi nhớ, và thẳng thắn là giá như hôm qua ta đã không vội bỏ phiếu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Suy đoán, trách nhẹ & phủ định sắc bén với "should have", "can’t have" + Bài nghe!',
        en: 'Day 4: Deduction, reproach & disbelief ("should have", "can’t have") + Listening Quiz!',
      },
    },
    {
      dayNumber: 4,
      slug: 'modal-deduction-reproach-disbelief',
      title: {
        vi: 'Suy luận, trách nhẹ & hoài nghi: should have, can’t have, might have',
        en: 'Modal Deduction, Reproach & Disbelief',
      },
      subtitle: {
        vi: 'can’t have, couldn’t possibly, might have told me, ought to have',
        en: 'Signal certainty, disbelief, or mild annoyance with precision',
      },
      goal: {
        vi: 'Nghe phân biệt giữa suy đoán logic ("can’t have missed") và lời trách khéo ("you might have warned me!").',
        en: 'Differentiate logical past deduction from ironic reproach ("might have" / "could have") in spoken English.',
      },
      intro: {
        vi: 'Cùng một cụm "You might have told me!", nếu đọc nhấn vào "might" kèm giọng hơi lên xuống, đó không còn là suy đoán khả năng nữa mà là lời trách nhẹ: "Đáng lẽ bạn nên báo tôi một tiếng chứ!" Hôm nay bạn luyện nghe và nắm chắc những sắc thái này.',
        en: 'Modal perfects carry double duty in C1 English: "can’t have" rules out a possibility, while stressed "might have" or "could have" expresses sharp reproach for an omission.',
      },
      vocab: [
        {
          en: 'can’t have',
          ipa: '/kænt hæv/',
          vi: 'chắc chắn không thể nào đã (suy luận logic gần như 100% phủ định)',
          example: 'She can’t have overlooked the clause; she audited the entire contract twice.',
          exampleVi: 'Cô ấy chắc chắn không thể bỏ sót điều khoản đó; cô ấy đã rà kỹ cả hợp đồng hai lần.',
        },
        {
          en: 'might have warned',
          ipa: '/maɪt hæv wɔːrnd/',
          vi: 'đáng lẽ ra đã có thể báo trước (sắc thái trách nhẹ)',
          example: 'You might have warned me the client was joining the call ten minutes early!',
          exampleVi: 'Đáng lẽ bạn nên báo trước cho tôi là khách hàng vào họp sớm mười phút chứ!',
        },
        {
          en: 'ought to have',
          ipa: '/ˈɔːt tə hæv/',
          vi: 'lẽ ra phải nên (nghĩa vụ hoặc kỳ vọng hợp lý đã bị bỏ lỡ)',
          example: 'The vendor ought to have flagged the server outage immediately.',
          exampleVi: 'Nhà cung cấp lẽ ra phải báo ngay sự cố sập máy chủ.',
        },
        {
          en: 'implausible',
          ipa: '/ɪmˈplɔː.zə.bəl/',
          vi: 'khó tin, thiếu tính thuyết phục',
          example: 'It seemed implausible that an experienced lead could have missed that bug.',
          exampleVi: 'Thật khó tin khi một trưởng nhóm dày dạn lại có thể bỏ sót lỗi đó.',
        },
      ],
      patterns: [
        {
          en: 'Given her track record, she [can’t have] missed the warning—it’s simply [implausible].',
          vi: 'Xét bề dày kinh nghiệm của cô ấy, cô ấy [chắc chắn không thể nào] bỏ lỡ cảnh báo đó—điều ấy thật [khó tin].',
        },
        {
          en: 'You [might have] let me know the schedule shifted before I logged in!',
          vi: 'Đáng lẽ bạn [nên] báo cho tôi biết lịch đã đổi trước khi tôi đăng nhập chứ!',
        },
      ],
      pronunciation: [
        {
          sound: 'ought to have /ˈɔːt.tə.əv/ · implausible /ɪmˈplɔː.zə.bəl/',
          ipa: '/ˈɔːt.tə.əv · ɪmˈplɔː.zə.bəl/',
          tip: {
            vi: 'Nhấn âm 2 PLAU trong "implausible" và nối nhẹ "ought-to-have" thành /ˈɔːt.təv/.',
            en: 'Stress PLAU in "implausible" and link "ought to have" naturally as /ˈɔːt.təv/.',
          },
          example: 'can’t have · ought to have · implausible',
        },
      ],
      audioLines: [
        'Use "can’t have" or "couldn’t possibly have" when strong evidence makes a past scenario implausible.',
        'For example: "He can’t have deleted the archive—his access expired last Tuesday."',
        'By contrast, stressing "might" or "could" in "You might have told me" turns it into mild reproach.',
        'Listening for stress placement helps you distinguish neutral guessing from genuine frustration.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu hỏi kiểm tra và luyện đọc câu "You might have told me!" với trọng âm trách nhẹ tự nhiên.',
          en: 'Listen, complete the 3-question quiz, and practice stressing "might" for mild reproach in "You might have told me!"',
        },
      ],
      voicePromptEn: 'He can’t have ignored the email intentionally, though he ought to have confirmed receipt sooner.',
      voicePromptVi: 'Anh ấy chắc chắn không thể cố tình phớt lờ email, dù lẽ ra anh ấy nên xác nhận đã nhận sớm hơn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ngôn ngữ lập trường ngoại giao ("I’d argue", "one might contend")!',
        en: 'Day 5: Diplomatic modality and hedged C1 argumentation!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các phân tích về động từ khiếm khuyết suy luận và sắc thái trách nhẹ rồi chọn đáp án đúng.',
          en: 'Listen carefully to the modal perfect distinctions and choose the correct answer.',
        },
        items: [
          {
            id: 'w363-d4-q1',
            audioText: 'Use "can’t have" or "couldn’t possibly have" when strong evidence makes a past scenario implausible.',
            question: {
              vi: 'Cụm "can’t have + V3" biểu thị điều gì?',
              en: 'What does "can’t have + past participle" express?',
            },
            options: [
              'Polite permission in the past',
              'Strong logical disbelief based on evidence',
              'A regret about an action you chose to take',
              'A tentative recommendation for tomorrow',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Can’t have" diễn đạt sự phủ định suy luận mạnh mẽ khi có bằng chứng khiến giả thuyết trở nên khó tin.',
              en: '"Can’t have" signals strong logical disbelief when evidence rules something out.',
            },
          },
          {
            id: 'w363-d4-q2',
            audioText: 'By contrast, stressing "might" or "could" in "You might have told me" turns it into mild reproach.',
            question: {
              vi: 'Khi nhấn mạnh vào "might" trong "You might have told me", câu nói mang sắc thái gì?',
              en: 'What tone is conveyed when stressing "might" in "You might have told me"?',
            },
            options: [
              'Mild reproach or annoyance for not telling earlier',
              'Neutral uncertainty about whether you told me',
              'Warm gratitude for an unexpected surprise',
              'Formal legal permission',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhấn mạnh "might" hoặc "could" biến câu thành lời trách nhẹ vì người kia đã không báo trước.',
              en: 'Stressing "might" or "could" expresses mild reproach over an omission.',
            },
          },
          {
            id: 'w363-d4-q3',
            audioText: 'Listening for stress placement helps you distinguish neutral guessing from genuine frustration.',
            question: {
              vi: 'Yếu tố nào giúp người nghe phân biệt giữa đoán trung tính và sự bực nhẹ?',
              en: 'What cue helps listeners tell neutral guessing apart from frustration?',
            },
            options: [
              'Speaking at double speed',
              'Dropping the past participle completely',
              'Stress placement on the modal verb',
              'Replacing "have" with "did"',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Vị trí nhấn trọng âm vào động từ khiếm khuyết là chìa khóa phân biệt sắc thái.',
              en: 'Stress placement on the modal reveals whether the speaker is guessing or reproaching.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'diplomatic-modality-hedged-stance',
      title: {
        vi: 'Lập trường ngoại giao & rào đón tinh tế (Hedged Modality)',
        en: 'Diplomatic Modality & Hedged C1 Stance',
      },
      subtitle: {
        vi: 'one might contend, would argue, could arguably, dare say',
        en: 'Sound authoritative without sounding dogmatic in debates',
      },
      goal: {
        vi: 'Sử dụng các cụm rào đón C1 ("one could argue", "I dare say", "would appear to") để trình bày quan điểm thuyết phục và chừng mực.',
        en: 'Deploy diplomatic modal frames like "one might contend" and "could arguably" to assert nuanced arguments.',
      },
      intro: {
        vi: 'Trong tranh luận học thuật và họp cấp cao, khẳng định cực đoan ("This is definitely wrong") dễ làm mất thiện cảm. Người nói C1 dùng động từ khiếm khuyết để giữ sự uyển chuyển mà vẫn sắc bén: "One might contend that...", "It would appear that...".',
        en: 'Sweeping absolutes undermine credibility in executive or academic debate. Hedged modality signals analytical maturity—firm on logic, respectful of complexity.',
      },
      vocab: [
        {
          en: 'one might contend',
          ipa: '/wʌn maɪt kənˈtend/',
          vi: 'có thể lập luận rằng / có ý kiến cho rằng',
          example: 'One might contend that speed mattered more than perfection in the pilot phase.',
          exampleVi: 'Có thể lập luận rằng ở giai đoạn thử nghiệm, tốc độ quan trọng hơn sự hoàn hảo.',
        },
        {
          en: 'could arguably',
          ipa: '/kʊd ˈɑːr.ɡju.ə.bli/',
          vi: 'có cơ sở để cho rằng / hoàn toàn có thể xem là',
          example: 'Remote autonomy could arguably be our strongest retention lever.',
          exampleVi: 'Quyền tự chủ làm việc từ xa hoàn toàn có thể xem là đòn bẩy giữ chân nhân sự mạnh nhất của chúng ta.',
        },
        {
          en: 'dare say',
          ipa: '/der seɪ/',
          vi: 'tôi dám chắc / tôi cho rằng (khá tự tin nhưng lịch sự)',
          example: 'I dare say most engineers share that concern about technical debt.',
          exampleVi: 'Tôi dám chắc phần lớn kỹ sư đều chia sẻ mối lo đó về nợ kỹ thuật.',
        },
        {
          en: 'dogmatic',
          ipa: '/dɑːɡˈmæt̬.ɪk/',
          vi: 'giáo điều, áp đặt quan điểm cứng nhắc',
          example: 'Modals keep expert commentary nuanced rather than overly dogmatic.',
          exampleVi: 'Động từ khiếm khuyết giữ cho bình luận chuyên môn có sắc thái thay vì quá áp đặt.',
        },
      ],
      patterns: [
        {
          en: 'While the headline figure looks promising, [one might contend] that the underlying trend [could arguably] signal fatigue.',
          vi: 'Dù con số bề mặt trông khả quan, [có thể lập luận] rằng xu hướng nền [hoàn toàn có thể] báo hiệu sự hụt hơi.',
        },
      ],
      pronunciation: [
        {
          sound: 'arguably /ˈɑːr.ɡju.ə.bli/ · dogmatic /dɑːɡˈmæt̬.ɪk/',
          ipa: '/ˈɑːr.ɡju.ə.bli · dɑːɡˈmæt̬.ɪk/',
          tip: {
            vi: 'Nhấn âm 1 AR trong "arguably" (AR-gyoo-uh-blee, 4 âm tiết rõ) và âm 2 MAT trong "dogmatic".',
            en: 'Stress AR in "arguably" (4 crisp syllables: AR-gyoo-uh-blee) and MAT in "dogmatic".',
          },
          example: 'arguably · contend · dogmatic',
        },
      ],
      audioLines: [
        'Saying "One might contend that..." invites listeners to weigh an angle without forcing it onto them.',
        'Pairing "could" with "arguably" softens bold claims just enough to withstand tough scrutiny.',
        'In British and international English, "I dare say" adds polite confidence to an informed prediction.',
        'Avoid dogmatic absolutes when hedged modality earns far greater trust around the table.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 1 đoạn nhận xét 45 giây về xu hướng làm việc linh hoạt, dùng "one might contend" và "could arguably".',
          en: 'Record a 45-second commentary on flexible work using both "one might contend" and "could arguably".',
        },
      ],
      voicePromptEn: 'One might contend that stricter rules boost compliance, yet flexibility could arguably drive higher trust.',
      voicePromptVi: 'Có thể lập luận rằng quy định chặt giúp tăng tuân thủ, nhưng sự linh hoạt hoàn toàn có thể thúc đẩy niềm tin cao hơn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây chọn đúng sắc thái khiếm khuyết!',
        en: 'Day 6: 8-second Speed Drill on nuanced modals!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week363-nuanced-modals-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Động từ khiếm khuyết sắc thái cao',
        en: 'Speed Drill: Nuanced Modals & Stance',
      },
      subtitle: {
        vi: 'Phản xạ trong 8 giây với might as well, needn’t have & would rather',
        en: 'Respond in 8 seconds with exact modal nuance',
      },
      goal: {
        vi: 'Chọn và bật đúng cấu trúc khiếm khuyết theo ngữ cảnh (chấp nhận thực tế, lỡ làm thừa, góp ý tế nhị) trong 8 giây.',
        en: 'Select and produce the right nuanced modal structure under an 8-second clock.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 363! Đọc nhanh tình huống và phản hồi bằng câu C1 chính xác từng sắc thái trong 8 giây.',
        en: 'Time for your Week 363 Speed Drill! Hear each workplace dilemma and fire back a precise modal response in 8 seconds.',
      },
      vocab: [
        {
          en: 'second-guess',
          ipa: '/ˌsek.əndˈɡes/',
          vi: 'nghi ngờ lại, phán xét lại quyết định đã qua',
          example: 'There is little point second-guessing choices we couldn’t have foreseen.',
          exampleVi: 'Chẳng ích gì khi cứ dằn vặt lại những lựa chọn mà ta vốn không thể lường trước.',
        },
        {
          en: 'water under the bridge',
          ipa: '/ˈwɔː.t̬ɚ ˈʌn.dɚ ðə brɪdʒ/',
          vi: 'chuyện đã qua rồi (không nên bới lại)',
          example: 'We needn’t have worried about the glitch; it’s water under the bridge now.',
          exampleVi: 'Lẽ ra ta không cần lo về sự cố đó; giờ mọi chuyện cũng qua rồi.',
        },
        {
          en: 'err on the side of',
          ipa: '/ɜːr ɑːn ðə saɪd əv/',
          vi: 'nghiêng về phía an toàn/thận trọng hơn',
          example: 'I’d rather we erred on the side of caution before releasing user data.',
          exampleVi: 'Tôi muốn chúng ta nghiêng về phía thận trọng trước khi công bố dữ liệu người dùng.',
        },
        {
          en: 'diplomacy',
          ipa: '/dɪˈploʊ.mə.si/',
          vi: 'sự khéo léo ngoại giao',
          example: 'Modal framing injects quiet diplomacy into candid project reviews.',
          exampleVi: 'Cách dùng khiếm khuyết đưa sự khéo léo ngoại giao vào các buổi đánh giá dự án thẳng thắn.',
        },
      ],
      patterns: [
        {
          en: 'I’d rather we [erred on the side of] caution—still, what happened is [water under the bridge], so we [might as well] move forward.',
          vi: 'Tôi muốn ta [nghiêng về sự thận trọng]—dù sao chuyện cũ cũng [qua rồi], nên ta [chi bằng] tiến lên phía trước.',
        },
      ],
      pronunciation: [
        {
          sound: 'diplomacy /dɪˈploʊ.mə.si/ · err /ɜːr/',
          ipa: '/dɪˈploʊ.mə.si · ɜːr/',
          tip: {
            vi: 'Động từ "err" đọc là /ɜːr/ (giống "her" không có /h/) và nhấn âm 2 PLO trong "diplomacy".',
            en: 'Pronounce "err" as /ɜːr/ (like "her" without /h/) and stress PLO in "diplomacy".',
          },
          example: 'diplomacy · err · second-guess',
        },
      ],
      audioLines: [
        'In fast meetings, picking "needn’t have" versus "didn’t need to" immediately tells people whether work happened.',
        'Similarly, shifting tense after "would rather" keeps delicate pushback diplomatic.',
        'Use "might as well" when pragmatic momentum beats endless debate.',
        'Answer each of the three prompts cleanly in under eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu với thì và trợ động từ chuẩn xác.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each with exact modal tense accuracy.',
        },
      ],
      voicePromptEn: 'I’d rather we erred on the side of clarity, and since everyone is aligned, we might as well finalize the brief.',
      voicePromptVi: 'Tôi muốn ta nghiêng về sự rõ ràng, và vì mọi người đã đồng thuận, chi bằng ta chốt luôn bản tóm tắt.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp rút kinh nghiệm sau dự án (Post-Mortem) cùng Trưởng dự án Marcus!',
        en: 'Day 7: Role-play a diplomatic project post-mortem with Marcus!',
      },
      speedDrill: [
        {
          id: 'w363-sd1',
          promptEn: 'You spent three hours building slides, only to learn the meeting became an informal chat. Comment using "needn’t have".',
          promptVi: 'Bạn mất ba tiếng làm slide, rồi mới biết buổi họp đổi thành trao đổi thân mật. Hãy nhận xét bằng "needn’t have".',
          sampleAnswerEn: 'Well, in hindsight I needn’t have spent three hours on those slides—we might as well save them for next week.',
          sampleAnswerVi: 'Nhìn lại thì lẽ ra mình không cần tốn ba tiếng làm đống slide đó—thôi chi bằng để dành cho tuần sau vậy.',
          targetSeconds: 8,
        },
        {
          id: 'w363-sd2',
          promptEn: 'A teammate wants to email a harsh complaint right away. Ask them politely to wait using "would rather".',
          promptVi: 'Đồng nghiệp muốn gửi ngay email phàn nàn gay gắt. Hãy khéo léo đề nghị đợi thêm bằng "would rather".',
          sampleAnswerEn: 'Honestly, I’d rather you held off on sending that until we’ve heard their side.',
          sampleAnswerVi: 'Thật lòng thì tôi muốn bạn tạm hoãn gửi email đó cho tới khi ta nghe phía họ giải thích đã.',
          targetSeconds: 8,
        },
        {
          id: 'w363-sd3',
          promptEn: 'Someone blames the intern for losing an encrypted backup she never had access to. Push back with "can’t have".',
          promptVi: 'Có người đổ lỗi cho thực tập sinh làm mất bản sao lưu mã hóa mà cô ấy vốn không có quyền truy cập. Hãy phản bác bằng "can’t have".',
          sampleAnswerEn: 'She can’t have deleted that backup—she never even held permission to open the folder.',
          sampleAnswerVi: 'Cô ấy chắc chắn không thể nào xóa bản sao lưu đó—cô ấy còn chưa từng có quyền mở thư mục ấy.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week363-post-mortem-modals-roleplay',
      title: {
        vi: 'Nhập vai: Họp rút kinh nghiệm sau dự án (Post-Mortem)',
        en: 'Role-Play: Diplomatic Project Post-Mortem',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Trưởng dự án Marcus',
        en: '6-turn post-mortem review with Project Lead Marcus',
      },
      goal: {
        vi: 'Vận dụng toàn bộ cụm khiếm khuyết Tuần 363 để phân tích sự cố thẳng thắn nhưng ôn hòa, không đổ lỗi.',
        en: 'Use Week 363 modals to conduct a candid, blame-free post-mortem review.',
      },
      intro: {
        vi: 'Đợt nâng cấp hệ thống vừa qua bị trễ 2 ngày vì đội ngũ làm trùng việc và vội báo cáo sớm. Hãy cùng Trưởng dự án Marcus rút kinh nghiệm bằng những cấu trúc khiếm khuyết tinh tế nhất!',
        en: 'Your team’s latest migration slipped by two days due to duplicated effort and premature messaging. Review what happened with Project Lead Marcus using nuanced C1 modals.',
      },
      vocab: [
        {
          en: 'post-mortem',
          ipa: '/ˌpoʊstˈmɔːr.t̬əm/',
          vi: 'buổi họp mổ xẻ, rút kinh nghiệm sau dự án/sự cố',
          example: 'A blame-free post-mortem revealed we needn’t have run manual tests twice.',
          exampleVi: 'Buổi họp rút kinh nghiệm không đổ lỗi cho thấy lẽ ra ta không cần chạy kiểm thử thủ công hai lần.',
        },
        {
          en: 'jump the gun',
          ipa: '/dʒʌmp ðə ɡʌn/',
          vi: 'cầm đèn chạy trước ô tô, hành động quá vội trước khi sẵn sàng',
          example: 'We’d rather PR hadn’t jumped the gun on the launch tweet.',
          exampleVi: 'Giá như bên truyền thông đã không vội đăng tin ra mắt sớm như vậy.',
        },
        {
          en: 'salvage',
          ipa: '/ˈsæl.vɪdʒ/',
          vi: 'vớt vát, cứu vãn phần giá trị còn lại',
          example: 'Since the staging data is clean, we might as well salvage it for Q3.',
          exampleVi: 'Vì dữ liệu thử nghiệm vẫn sạch, chi bằng ta tận dụng lại nó cho Q3.',
        },
        {
          en: 'constructive',
          ipa: '/kənˈstrʌk.tɪv/',
          vi: 'mang tính xây dựng',
          example: 'Hedged phrasing kept the post-mortem constructive from start to finish.',
          exampleVi: 'Cách diễn đạt chừng mực giữ cho buổi rút kinh nghiệm mang tính xây dựng từ đầu tới cuối.',
        },
      ],
      patterns: [
        {
          en: 'In [hindsight], we [needn’t have] duplicated the audit, though since the scripts are ready, we [might as well] [salvage] them.',
          vi: '[Nhìn lại] thì lẽ ra ta [không cần] làm trùng khâu kiểm tra, nhưng vì kịch bản đã viết sẵn, ta [chi bằng] [tận dụng lại] luôn.',
        },
      ],
      pronunciation: [
        {
          sound: 'salvage /ˈsæl.vɪdʒ/ · constructive /kənˈstrʌk.tɪv/',
          ipa: '/ˈsæl.vɪdʒ · kənˈstrʌk.tɪv/',
          tip: {
            vi: 'Đọc đuôi "-age" trong "salvage" là /ɪdʒ/ (SAL-vij) và nhấn âm 2 STRUC trong "constructive".',
            en: 'Pronounce "-age" in "salvage" as /ɪdʒ/ (SAL-vij) and stress STRUC in "constructive".',
          },
          example: 'post-mortem · salvage · constructive',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Thanks for joining the post-mortem—first off, marketing sent the update before QA finished.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes, I’d rather they hadn’t jumped the gun, though they might have thought we were already cleared.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'True, we ought to have pinned the live status in Slack. Wait—did your team also rebuild all fifty test accounts?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We did, and in hindsight we needn’t have—the old sandbox migrated cleanly after all.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Ouch. Should we delete those extra accounts now or leave them?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Since they’re already configured, we might as well salvage them for next month’s load test.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Marcus và tự ghi âm bản tổng kết 1 phút đề xuất cải tiến quy trình.',
          en: 'Complete all 6 turns with Marcus and record a 1-minute constructive wrap-up on process fixes.',
        },
      ],
      voicePromptEn: 'We’d rather the announcement hadn’t gone out early, yet since the assets exist, we might as well salvage them.',
      voicePromptVi: 'Giá như thông báo đã không phát sớm, nhưng vì tài nguyên đã có sẵn, chi bằng ta tận dụng lại chúng.',
      nextDayTeaser: {
        vi: 'Tuần 364: Mệnh đề nhượng bộ nâng cao (Albeit, Notwithstanding, Much as)!',
        en: 'Week 364: Advanced Concession: Albeit, Much as, Even so!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi họp rút kinh nghiệm (post-mortem) cùng Trưởng dự án Marcus để phân tích sai sót nhẹ nhàng, xây dựng.',
          en: 'Blame-free project post-mortem with Project Lead Marcus analyzing duplicated work and early comms.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Trưởng nhóm Kỹ thuật (Engineering Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s keep this post-mortem constructive. First, sales announced the release on LinkedIn an hour early.',
            vi: 'Hãy giữ buổi rút kinh nghiệm này mang tính xây dựng nhé. Đầu tiên, bên kinh doanh đã đăng tin ra mắt trên LinkedIn sớm một tiếng.',
          },
          {
            speaker: 'learner',
            en: 'I’d rather they hadn’t jumped the gun, though we ought to have updated the launch tracker sooner.',
            vi: 'Giá như họ đã không vội cầm đèn chạy trước ô tô, dù lẽ ra chính ta cũng nên cập nhật bảng tiến độ sớm hơn.',
            hint: {
              vi: 'Dùng "I’d rather they hadn’t", "jumped the gun" và "ought to have".',
              en: 'Use "I’d rather they hadn’t", "jumped the gun", and "ought to have".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point. Also, someone claimed QA ignored the staging alert—do you think that’s accurate?',
            vi: 'Ý hay đấy. Ngoài ra có người nói QA đã phớt lờ cảnh báo trên staging—bạn có nghĩ vậy không?',
          },
          {
            speaker: 'learner',
            en: 'They can’t have ignored it; one might contend the alert itself lacked clear priority labels.',
            vi: 'Họ chắc chắn không thể phớt lờ nó; có thể lập luận rằng bản thân cảnh báo thiếu nhãn ưu tiên rõ ràng.',
            hint: {
              vi: 'Dùng "can’t have" và "one might contend".',
              en: 'Use "can’t have" and "one might contend".',
            },
          },
          {
            speaker: 'partner',
            en: 'Makes sense. What about the extra stress-test scripts your team wrote overnight?',
            vi: 'Hợp lý đấy. Thế còn bộ kịch bản kiểm thử áp lực mà nhóm bạn viết xuyên đêm thì sao?',
          },
          {
            speaker: 'learner',
            en: 'In hindsight we needn’t have written them for this patch, but we might as well salvage them for next quarter.',
            vi: 'Nhìn lại thì lẽ ra ta không cần viết cho bản vá này, nhưng chi bằng tận dụng lại chúng cho quý tới.',
            hint: {
              vi: 'Dùng "needn’t have", "might as well" và "salvage".',
              en: 'Combine "needn’t have", "might as well", and "salvage".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_364 = buildWeekLessons({
  weekNumber: 364,
  level: 'Level B2→C1',
  weekTitleVi: 'Mệnh đề nhượng bộ nâng cao: Albeit, Notwithstanding, Much as',
  weekTitleEn: 'Advanced Concession: Albeit, Much as, Even so',
  days: [
    {
      dayNumber: 1,
      slug: 'compact-concession-albeit-if-somewhat',
      title: {
        vi: 'Nhượng bộ súc tích trong một nhịp: Albeit & If somewhat',
        en: 'Compact Concession: Albeit & If Somewhat',
      },
      subtitle: {
        vi: 'albeit, if somewhat, albeit briefly, qualifier',
        en: 'Qualify a claim neatly without starting a whole new clause',
      },
      goal: {
        vi: 'Dùng "albeit" và "if + tính từ/trạng từ" để bổ sung ngoại lệ hoặc giới hạn tinh tế ngay trong cùng một câu C1.',
        en: 'Embed concise qualifications into sentences using "albeit" and "if somewhat/a bit" without full finite clauses.',
      },
      intro: {
        vi: 'Thay vì luôn dùng "although it was slow" dài dòng, người nói trình độ C1 chêm gọn một cụm nhượng bộ bằng "albeit": "The economy is recovering, albeit unevenly." Chỉ một từ "albeit" lập tức nâng tầm câu nói lên chuẩn học thuật và điều hành.',
        en: 'Instead of building a heavy "although it was..." clause every time, "albeit" inserts a razor-sharp caveat right inside your phrase—saving words while signaling C1 sophistication.',
      },
      vocab: [
        {
          en: 'albeit',
          ipa: '/ɔːlˈbiː.ɪt/',
          vi: 'mặc dù vậy, dẫu rằng (theo sau bởi cụm tính từ, trạng từ, giới từ hoặc danh từ)',
          example: 'Productivity rose steadily throughout Q3, albeit at a slightly higher burn rate.',
          exampleVi: 'Năng suất tăng đều suốt Q3, dù đi kèm mức đốt chi phí nhỉnh hơn đôi chút.',
        },
        {
          en: 'if somewhat',
          ipa: '/ɪf ˈsʌm.wʌt/',
          vi: 'dù có hơi / mặc dù phần nào đó',
          example: 'Her diagnosis of the bottleneck was accurate, if somewhat blunt.',
          exampleVi: 'Nhận định của cô ấy về nút thắt rất chính xác, dù có hơi thẳng thừng.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'lời dè chừng, điều kiện rào đón kèm theo',
          example: 'Every optimistic forecast deserves an honest caveat about supply risks.',
          exampleVi: 'Mọi dự báo lạc quan đều cần một rào đón trung thực về rủi ro nguồn cung.',
        },
        {
          en: 'unevenly',
          ipa: '/ʌnˈiː.vən.li/',
          vi: 'không đồng đều',
          example: 'Adoption of the new workflow spread across regions, albeit unevenly.',
          exampleVi: 'Việc áp dụng quy trình mới lan rộng qua các khu vực, dù không đồng đều.',
        },
      ],
      patterns: [
        {
          en: 'The rollout achieved its core target, [albeit] [unevenly] and with one key [caveat] regarding rural coverage.',
          vi: 'Đợt triển khai đã đạt mục tiêu cốt lõi, [dẫu rằng] chưa đồng đều và kèm một [lưu ý] về độ phủ vùng nông thôn.',
          note: {
            vi: 'Lưu ý: Sau "albeit" KHÔNG đặt mệnh đề đầy đủ (S + V chia thì); chỉ dùng cụm từ hoặc mệnh đề phân từ.',
            en: 'Rule: Never follow "albeit" with a full finite clause (S + conjugated V); use phrases or participles.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'albeit /ɔːlˈbiː.ɪt/ · caveat /ˈkæv.i.æt/',
          ipa: '/ɔːlˈbiː.ɪt · ˈkæv.i.æt/',
          tip: {
            vi: 'Đọc "albeit" thành 3 âm tiết rõ: all-BEE-it (/ɔːlˈbiː.ɪt/). Đọc "caveat" là KAV-ee-at.',
            en: 'Pronounce "albeit" as 3 distinct syllables: all-BEE-it, and "caveat" as KAV-ee-at.',
          },
          example: 'albeit · caveat · unevenly',
        },
      ],
      audioLines: [
        'One of the cleanest C1 modifiers is "albeit," meaning "even though it be" or "although admittedly."',
        'Notice that you never follow "albeit" with a full subject and finite verb; pair it with an adjective, adverb, or prepositional phrase.',
        'For instance, "The verdict was fair, albeit harsh" packs an entire concession into two words.',
        'Similarly, "if somewhat cautious" offers a crisp caveat without breaking your sentence momentum.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, đọc chuẩn 3 âm tiết của "albeit" (/ɔːlˈbiː.ɪt/), rồi đặt 2 câu nhận xét công việc có dùng "albeit" và "if somewhat".',
          en: 'Listen, articulate all 3 syllables of "albeit", and speak 2 balanced evaluations using "albeit" and "if somewhat".',
        },
      ],
      voicePromptEn: 'The pilot succeeded in cutting onboarding time, albeit unevenly and with an if-somewhat narrow sample.',
      voicePromptVi: 'Chương trình thử nghiệm đã rút ngắn thời gian hòa nhập nhân sự, dù chưa đồng đều và với mẫu khảo sát còn hơi hẹp.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nhượng bộ giàu cảm xúc & lập trường với "Much as" và "Try as I might" + Bài nghe!',
        en: 'Day 2: Emphatic concession with "Much as" & "Try as I might" + Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'emphatic-concession-much-as-try-as',
      title: {
        vi: 'Nhượng bộ nhấn mạnh cảm xúc: Much as & Try as I might',
        en: 'Emphatic Concession: Much As & Try As I Might',
      },
      subtitle: {
        vi: 'much as I admire, try as we might, reluctant admiration',
        en: 'Acknowledge genuine merit before delivering a firm counterpoint',
      },
      goal: {
        vi: 'Nghe hiểu và vận dụng "Much as + S + V" và "Động từ + as + S + may/might" để nhượng bộ có trọng lượng trước khi phản biện.',
        en: 'Use "Much as..." and "Verb + as + subject + may/might" to concede gracefully before countering.',
      },
      intro: {
        vi: 'Khi muốn bày tỏ sự tôn trọng thật lòng với quan điểm của người khác rồi mới phản biện ("Dù tôi rất trân trọng nỗ lực đó, nhưng..."), "Much as I admire..." nghe tự nhiên, trang nhã và có chiều sâu hơn hẳn "Although I admire...".',
        en: '"Much as I admire..." conveys genuine respect before a disagreement, while "Try as we might..." underscores persistent effort that still ran into reality.',
      },
      vocab: [
        {
          en: 'much as',
          ipa: '/mʌtʃ æz/',
          vi: 'dù rất... đi nữa (nhấn mạnh mức độ tình cảm/đánh giá trước vế đối lập)',
          example: 'Much as I appreciate the team’s ambition, the budget simply won’t stretch that far.',
          exampleVi: 'Dù tôi rất trân trọng tham vọng của cả nhóm, ngân sách thực sự không thể giãn rộng đến vậy.',
        },
        {
          en: 'try as one might',
          ipa: '/traɪ æz wʌn maɪt/',
          vi: 'dù có cố gắng hết sức thế nào đi nữa',
          example: 'Try as we might to streamline the form, compliance rules still require three signatures.',
          exampleVi: 'Dù chúng ta cố gắng tinh giản biểu mẫu đến đâu, quy định tuân thủ vẫn đòi hỏi ba chữ ký.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể đứng vững, không thể tiếp tục duy trì được',
          example: 'Much as management hated layoffs, the cost structure had grown untenable.',
          exampleVi: 'Dù ban lãnh đạo rất ghét việc cắt giảm nhân sự, cơ cấu chi phí đã trở nên không thể gánh nổi.',
        },
        {
          en: 'sympathize with',
          ipa: '/ˈsɪm.pə.θaɪz wɪð/',
          vi: 'thông cảm, đồng cảm với',
          example: 'Much as I sympathize with frustrated commuters, bridge repairs cannot be rushed.',
          exampleVi: 'Dù tôi rất đồng cảm với người đi làm bức xúc, việc sửa cầu không thể làm ẩu được.',
        },
      ],
      patterns: [
        {
          en: '[Much as] I [sympathize with] your timeline pressure, releasing an untested build remains [untenable].',
          vi: '[Dù] tôi [rất thông cảm với] áp lực tiến độ của bạn, việc phát hành bản dựng chưa kiểm thử vẫn là điều [không thể chấp nhận].',
        },
        {
          en: '[Try as we might] to automate every step, human review still catches edge cases.',
          vi: '[Dù chúng ta có cố gắng] tự động hóa mọi bước thế nào đi nữa, khâu rà soát của con người vẫn bắt được các ca ngoại lệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'untenable /ʌnˈten.ə.bəl/ · sympathize /ˈsɪm.pə.θaɪz/',
          ipa: '/ʌnˈten.ə.bəl · ˈsɪm.pə.θaɪz/',
          tip: {
            vi: 'Nhấn âm 2 TEN trong "untenable" (un-TEN-uh-buhl) và giữ âm /θ/ vô thanh ở giữa "sympathize".',
            en: 'Stress TEN in "untenable" and keep voiceless /θ/ clean in "sympathize".',
          },
          example: 'much as · untenable · sympathize',
        },
      ],
      audioLines: [
        'Starting a sentence with "Much as" pairs naturally with verbs of feeling or judgment like "admire," "respect," or "regret."',
        'For example, "Much as I’d love to join the panel, my flight lands an hour too late."',
        'Meanwhile, putting the verb first in "Try as they might" emphasizes repeated effort against stubborn obstacles.',
        'Together, these structures let you decline requests or critique plans with uncommon grace.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành bài kiểm tra nghe hiểu 3 câu và đặt 1 câu từ chối khéo dùng "Much as...".',
          en: 'Listen, complete the 3-item quiz, and speak one polite refusal starting with "Much as...".',
        },
      ],
      voicePromptEn: 'Much as I admire the proposal’s creativity, operating two parallel systems remains untenable.',
      voicePromptVi: 'Dù tôi rất ngưỡng mộ tính sáng tạo của đề xuất, việc vận hành hai hệ thống song song vẫn là điều bất khả thi.',
      nextDayTeaser: {
        vi: 'Ngày 3: Nhượng bộ văn phong trang trọng & pháp lý: "Notwithstanding" & "Irrespective of"!',
        en: 'Day 3: Formal & legal-register concession: "Notwithstanding" & "Irrespective of"!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ cách dùng "Much as" và "Try as one might" rồi chọn đáp án đúng.',
          en: 'Listen carefully to the explanations on "Much as" and "Try as one might" and pick the best answer.',
        },
        items: [
          {
            id: 'w364-d2-q1',
            audioText: 'Starting a sentence with "Much as" pairs naturally with verbs of feeling or judgment like "admire," "respect," or "regret."',
            question: {
              vi: 'Nhóm động từ nào kết hợp tự nhiên nhất với "Much as"?',
              en: 'Which type of verbs pairs most naturally with "Much as"?',
            },
            options: [
              'Verbs of physical motion like "sprint" or "jump"',
              'Verbs of feeling, attitude, or judgment like "admire" and "regret"',
              'Linking verbs followed only by dates',
              'Modal auxiliaries in questions',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Much as" đi tự nhiên với động từ chỉ cảm xúc, thái độ hoặc đánh giá như "admire", "respect", "sympathize".',
              en: '"Much as" collocates strongly with attitude and judgment verbs.',
            },
          },
          {
            id: 'w364-d2-q2',
            audioText: 'Meanwhile, putting the verb first in "Try as they might" emphasizes repeated effort against stubborn obstacles.',
            question: {
              vi: 'Cấu trúc "Try as they might" nhấn mạnh điều gì?',
              en: 'What does fronting the verb in "Try as they might" emphasize?',
            },
            options: [
              'Lack of interest in solving a problem',
              'Repeated effort running into stubborn obstacles',
              'Instant success on the very first attempt',
              'A hypothetical future wish',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Đưa động từ lên đầu trong "Try as they might" nhấn mạnh nỗ lực bền bỉ trước trở ngại khó vượt qua.',
              en: 'It highlights persistent effort facing tough obstacles.',
            },
          },
          {
            id: 'w364-d2-q3',
            audioText: 'Together, these structures let you decline requests or critique plans with uncommon grace.',
            question: {
              vi: 'Lợi ích giao tiếp chính của hai cấu trúc này là gì?',
              en: 'What pragmatic benefit do these structures provide?',
            },
            options: [
              'They help speakers decline or critique with grace',
              'They replace all past-tense verbs in reports',
              'They make informal slang sound casual',
              'They eliminate the need for any counterargument',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Chúng giúp người nói từ chối hoặc phản biện một cách lịch thiệp và thuyết phục.',
              en: 'They let speakers decline or critique gracefully.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'formal-concession-notwithstanding-irrespective',
      title: {
        vi: 'Nhượng bộ trang trọng & Điều hành: Notwithstanding & Irrespective of',
        en: 'Formal Concession: Notwithstanding & Irrespective Of',
      },
      subtitle: {
        vi: 'notwithstanding, irrespective of, for all, in light of',
        en: 'Command executive and policy-grade concessive prepositions',
      },
      goal: {
        vi: 'Sử dụng chính xác "notwithstanding" (đứng trước hoặc sau cụm danh từ), "irrespective of" và "for all + N" trong ngữ cảnh trang trọng.',
        en: 'Use "notwithstanding", "irrespective of", and "for all + noun" accurately in formal and analytical speech.',
      },
      intro: {
        vi: 'Khi đọc hợp đồng, nghị quyết hay trình bày trước ban điều hành, bạn sẽ bắt gặp "notwithstanding" ("bất chấp điều đó") và "irrespective of" ("bất kể yếu tố nào"). Hiểu và nói chuẩn các giới từ này giúp bạn tự tin trong mọi cuộc họp cấp cao.',
        en: 'In policy, legal, and boardroom English, "notwithstanding" and "irrespective of" replace everyday "despite" or "regardless of" with crisp institutional authority.',
      },
      vocab: [
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ/',
          vi: 'mặc dù, bất chấp (văn phong trang trọng/pháp lý; có thể đứng trước hoặc sau danh từ)',
          example: 'Their strong track record notwithstanding, the vendor failed this year’s security audit.',
          exampleVi: 'Bất chấp bề dày thành tích tốt, nhà cung cấp vẫn trượt kỳ kiểm toán bảo mật năm nay.',
        },
        {
          en: 'irrespective of',
          ipa: '/ˌɪr.ɪˈspek.tɪv ʌv/',
          vi: 'bất kể, không phân biệt (yếu tố nào)',
          example: 'Safety standards apply uniformly, irrespective of a contractor’s seniority.',
          exampleVi: 'Tiêu chuẩn an toàn được áp dụng đồng nhất, bất kể thâm niên của nhà thầu.',
        },
        {
          en: 'for all',
          ipa: '/fɔːr ɔːl/',
          vi: 'dẫu có nhiều... đi nữa (nhưng kết quả vẫn không như kỳ vọng)',
          example: 'For all its polished branding, the app struggled with basic reliability.',
          exampleVi: 'Dẫu có bộ nhận diện bóng bẩy đến thế, ứng dụng vẫn chật vật với độ ổn định cơ bản.',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'quy định bắt buộc, nhiệm vụ được giao phó',
          example: 'Compliance remains a non-negotiable mandate, quarterly targets notwithstanding.',
          exampleVi: 'Tuân thủ vẫn là nhiệm vụ không thể thương lượng, bất chấp áp lực chỉ tiêu quý.',
        },
      ],
      patterns: [
        {
          en: '[Notwithstanding] the initial friction, the policy applies [irrespective of] department size.',
          vi: '[Bất chấp] những vướng mắc ban đầu, chính sách này được áp dụng [bất kể] quy mô phòng ban.',
        },
        {
          en: '[For all] the hype surrounding the launch, retention fell short of the [mandate].',
          vi: '[Dẫu có] bao nhiêu sự thổi phồng quanh ngày ra mắt, tỷ lệ giữ chân người dùng vẫn chưa đạt [mục tiêu đề ra].',
        },
      ],
      pronunciation: [
        {
          sound: 'notwithstanding /ˌnɑːt.wɪθˈstæn.dɪŋ/ · irrespective /ˌɪr.ɪˈspek.tɪv/',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ · ˌɪr.ɪˈspek.tɪv/',
          tip: {
            vi: 'Nhấn âm chính STAN trong "notwithstanding" và SPEC trong "irrespective".',
            en: 'Place primary stress on STAN in "notwithstanding" and SPEC in "irrespective".',
          },
          example: 'notwithstanding · irrespective · for all',
        },
      ],
      audioLines: [
        'Unlike "although," both "notwithstanding" and "for all" take a noun phrase rather than a full clause.',
        'Interestingly, "notwithstanding" can sit either before the noun or right after it, as in "that objection notwithstanding."',
        '"For all" carries a subtle sense of irony—praising an effort or asset right before exposing its flaw.',
        'Meanwhile, "irrespective of" draws an impartial boundary across all categories.',
      ],
      missionSteps: [
        {
          vi: 'Đặt 1 câu dùng "for all + danh từ" nhận xét một sản phẩm hoặc kế hoạch, và 1 câu dùng "irrespective of".',
          en: 'Speak 1 sentence with "for all + noun" critiquing a product or plan, and 1 sentence with "irrespective of".',
        },
      ],
      voicePromptEn: 'For all the campaign’s early buzz, our refund policy stands irrespective of tier, seasonal spikes notwithstanding.',
      voicePromptVi: 'Dẫu chiến dịch gây tiếng vang sớm, chính sách hoàn tiền của ta vẫn giữ nguyên bất kể hạng khách hàng, bất chấp cao điểm mùa vụ.',
      nextDayTeaser: {
        vi: 'Ngày 4: Liên từ chuyển hướng lập luận: "Even so", "All the same", "Be that as it may"!',
        en: 'Day 4: Discourse pivots ("Even so", "All the same", "Be that as it may")!',
      },
    },
    {
      dayNumber: 4,
      slug: 'discourse-pivots-even-so-be-that-as-it-may',
      title: {
        vi: 'Chuyển mạch lập luận cao cấp: Even so, All the same, Be that as it may',
        en: 'Discourse Pivots: Even So, All the Same & Be That As It May',
      },
      subtitle: {
        vi: 'even so, all the same, be that as it may, granted',
        en: 'Concede an entire opposing point before pivoting decisively',
      },
      goal: {
        vi: 'Kết nối hai câu độc lập bằng các cụm chuyển hướng C1 để thừa nhận một thực tế rồi vẫn bảo vệ kết luận của mình.',
        en: 'Pivot cleanly between conceding an opposing reality and maintaining your stance.',
      },
      intro: {
        vi: 'Khi đối phương vừa đưa ra một lý lẽ rất xác đáng, bạn không cần phủ nhận nó. Hãy gật đầu công nhận bằng "Granted" hoặc "Be that as it may", rồi xoay trục nhẹ nhàng với "even so" hoặc "all the same".',
        en: 'When someone raises a valid objection, dismissing it weakens your ethos. Conceding it with "Be that as it may" or "Granted," then pivoting with "even so," shows poised C1 command.',
      },
      vocab: [
        {
          en: 'even so',
          ipa: '/ˈiː.vən soʊ/',
          vi: 'dẫu vậy, dù thế đi chăng nữa (đứng đầu câu hoặc sau dấu chấm phẩy)',
          example: 'The timeline looks tight on paper; even so, the team has delivered faster before.',
          exampleVi: 'Lộ trình trên giấy có vẻ căng; dẫu vậy, đội ngũ từng bàn giao còn nhanh hơn thế.',
        },
        {
          en: 'be that as it may',
          ipa: '/biː ðæt æz ɪt meɪ/',
          vi: 'cho dù sự thật có là như thế đi nữa (chấp nhận điểm đối phương rồi chuyển ý)',
          example: 'Be that as it may, we still lack signed approval from the regional director.',
          exampleVi: 'Dẫu có đúng như vậy đi nữa, chúng ta vẫn thiếu chữ ký phê duyệt của giám đốc vùng.',
        },
        {
          en: 'all the same',
          ipa: '/ɔːl ðə seɪm/',
          vi: 'tuy nhiên, dù sao đi nữa vẫn...',
          example: 'The delay was understandable; all the same, clients expect proactive notice.',
          exampleVi: 'Sự chậm trễ có thể thông cảm được; dù sao đi nữa, khách hàng vẫn kỳ vọng được báo trước chủ động.',
        },
        {
          en: 'granted',
          ipa: '/ˈɡræn.t̬ɪd/',
          vi: 'công nhận là thế / đúng là như vậy (nhưng...)',
          example: 'Granted, the upfront fee is steep—yet the three-year maintenance savings outweigh it.',
          exampleVi: 'Công nhận là phí ban đầu hơi cao—nhưng khoản tiết kiệm bảo trì ba năm lại vượt xa mức đó.',
        },
      ],
      patterns: [
        {
          en: '[Granted], the market looks volatile this quarter; [even so], cutting R&D now would hurt long-term growth.',
          vi: '[Công nhận là] thị trường quý này biến động; [dẫu vậy], cắt giảm R&D lúc này sẽ làm tổn hại tăng trưởng dài hạn.',
        },
        {
          en: '[Be that as it may], we [all the same] need an audit trail before Friday.',
          vi: '[Cho dù đúng là thế], [dù sao] chúng ta vẫn cần dấu vết kiểm toán trước thứ Sáu.',
        },
      ],
      pronunciation: [
        {
          sound: 'granted /ˈɡræn.t̬ɪd/ · be that as it may',
          ipa: '/ˈɡræn.t̬ɪd · biː ðæt æz ɪt meɪ/',
          tip: {
            vi: 'Nhấn nhẹ sau "Granted," bằng một khoảng ngắt 0.5 giây rồi mới vào vế giải thích.',
            en: 'Pause briefly after "Granted," to let the concession land before pivoting.',
          },
          example: 'granted · even so · be that as it may',
        },
      ],
      audioLines: [
        'Unlike "although," phrases like "even so" and "all the same" join independent sentences rather than subordinating one.',
        '"Be that as it may" is a classic C1 pivot: it acknowledges the previous speaker’s truth without surrendering your conclusion.',
        'Opening with a single-word "Granted," sets up a balanced two-part reply that feels remarkably fair.',
        'Use a brief pause after the pivot phrase so your audience follows the turn effortlessly.',
      ],
      missionSteps: [
        {
          vi: 'Đọc to 4 câu mẫu, nghỉ nửa giây sau "Granted," và "Be that as it may," rồi tự tạo 1 cặp câu phản biện lịch thiệp.',
          en: 'Read the 4 lines pausing cleanly after "Granted," and "Be that as it may," then record a polite two-sentence pivot.',
        },
      ],
      voicePromptEn: 'Granted, the migration demands extra training; even so, staying on legacy software costs far more.',
      voicePromptVi: 'Công nhận là việc chuyển đổi đòi hỏi đào tạo thêm; dẫu vậy, giữ nguyên phần mềm cũ còn tốn kém hơn nhiều.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đảo ngữ nhượng bộ sắc nét ("Compelling though it seems")!',
        en: 'Day 5: Inverted concession ("Compelling though it seems")!',
      },
    },
    {
      dayNumber: 5,
      slug: 'inverted-concession-though-as-synthesis',
      title: {
        vi: 'Đảo ngữ nhượng bộ: Tính từ/Trạng từ + as/though + S + V',
        en: 'Inverted Concession: Adjective/Adverb + Though/As + S + V',
      },
      subtitle: {
        vi: 'tempting though it may be, compelling as that sounds, synthesis',
        en: 'Front the conceded quality for unmistakable C1 rhetorical polish',
      },
      goal: {
        vi: 'Kết hợp cấu trúc đảo ngữ nhượng bộ ("Tempting though it is...") cùng các từ khóa Tuần 364 trong bài nói tổng hợp.',
        en: 'Front adjectives, adverbs, or bare nouns before "though/as" to deliver memorable C1 concessions.',
      },
      intro: {
        vi: 'Đưa tính từ hoặc trạng từ lên ngay đầu câu trước "though" hoặc "as" ("Tempting though it may be to cut corners...") là dấu ấn kinh điển của văn phong C1. Nó dồn toàn bộ sự chú ý vào đặc điểm bạn công nhận trước khi bạn lật ngược tình thế.',
        en: 'Fronting the conceded quality before "though" or "as"—like "Compelling as that argument sounds"—immediately elevates your spoken cadence and spotlights the contrast.',
      },
      vocab: [
        {
          en: 'tempting though it may be',
          ipa: '/ˈtemp.tɪŋ ðoʊ ɪt meɪ biː/',
          vi: 'dù điều đó có hấp dẫn/cám dỗ đến đâu đi nữa',
          example: 'Tempting though it may be to slash prices, doing so erodes brand trust.',
          exampleVi: 'Dù việc giảm giá sâu có hấp dẫn đến đâu, làm vậy sẽ bào mòn niềm tin thương hiệu.',
        },
        {
          en: 'convincing as it sounds',
          ipa: '/kənˈvɪn.sɪŋ æz ɪt saʊndz/',
          vi: 'nghe có vẻ thuyết phục đến thế nhưng...',
          example: 'Convincing as the pitch sounds, the unit economics do not add up yet.',
          exampleVi: 'Nghe bài gọi vốn có vẻ thuyết phục đấy, nhưng kinh tế đơn vị vẫn chưa khớp.',
        },
        {
          en: 'unwarranted',
          ipa: '/ʌnˈwɔːr.ən.t̬ɪd/',
          vi: 'không có cơ sở, không thỏa đáng',
          example: 'Alarming though the dip looked, panic proved largely unwarranted.',
          exampleVi: 'Dù cú sụt giảm trông đáng báo động, sự hoảng loạn hóa ra phần lớn là không có cơ sở.',
        },
        {
          en: 'measured',
          ipa: '/ˈmeʒ.ɚd/',
          vi: 'điềm tĩnh, có chừng mực và cân nhắc',
          example: 'Inverted concessions give your counterarguments a measured, authoritative tone.',
          exampleVi: 'Đảo ngữ nhượng bộ mang lại cho phản biện của bạn giọng điệu điềm tĩnh và có trọng lượng.',
        },
      ],
      patterns: [
        {
          en: '[Tempting though it may be] to react hastily, a [measured] audit shows the concern is [unwarranted].',
          vi: '[Dù có hấp dẫn đến đâu] việc phản ứng vội vàng, một cuộc rà soát [chừng mực] cho thấy nỗi lo đó là [không có cơ sở].',
          note: {
            vi: 'Khi đưa danh từ đếm được số ít lên đầu trước "as/though", lược bỏ mạo từ "a/an": "Genius though he is..." (không dùng "A genius though...").',
            en: 'Drop "a/an" when fronting a singular countable noun: "Expert though she is..." (not "An expert though...").',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'measured /ˈmeʒ.ɚd/ · unwarranted /ʌnˈwɔːr.ən.t̬ɪd/',
          ipa: '/ˈmeʒ.ɚd · ʌnˈwɔːr.ən.t̬ɪd/',
          tip: {
            vi: 'Đọc âm giữa của "measured" là /ʒ/ (giống "vision") và nhấn âm 2 WAR trong "unwarranted".',
            en: 'Use /ʒ/ in "measured" (MEZH-erd) and stress WAR in "unwarranted".',
          },
          example: 'tempting though · measured · unwarranted',
        },
      ],
      audioLines: [
        'Fronting an adjective before "as" or "though"—like "Costly though it was"—spots the exact tension in a sentence.',
        'If you front a singular countable noun, drop the indefinite article: "Veteran though he is, even he paused."',
        'Combining "albeit" inside clauses with "Be that as it may" between sentences builds layered, balanced reasoning.',
        'Keep your tone measured so every concession strengthens, rather than weakens, your main conclusion.',
      ],
      missionSteps: [
        {
          vi: 'Nói 1 phút bình luận về một xu hướng công nghệ (AI hoặc làm việc từ xa), kết hợp ít nhất 2 kiểu nhượng bộ của Tuần 364.',
          en: 'Speak for 1 minute evaluating a tech or workplace trend using at least two Week 364 concessive structures.',
        },
      ],
      voicePromptEn: 'Tempting though it may be to automate everything overnight, a measured rollout avoids unwarranted errors.',
      voicePromptVi: 'Dù việc tự động hóa mọi thứ chỉ sau một đêm hấp dẫn đến đâu, một lộ trình chừng mực sẽ tránh được những sai sót đáng tiếc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây nâng cấp "although/but" lên chuẩn nhượng bộ C1!',
        en: 'Day 6: 8-second Speed Drill upgrading basic "although/but" to C1 concessions!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week364-advanced-concession-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Nhượng bộ nâng cao C1',
        en: 'Speed Drill: Advanced Concession in 8 Seconds',
      },
      subtitle: {
        vi: 'Thay thế "although/but" bằng albeit, much as, even so, inverted though',
        en: 'Upgrade flat contrasts into crisp C1 concessions under pressure',
      },
      goal: {
        vi: 'Chuyển hóa nhanh các ý đối lập thông thường thành cấu trúc nhượng bộ C1 trong vòng 8 giây.',
        en: 'Convert basic "although/but" contrasts into C1 concessive structures within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 364! Đọc tình huống và phản xạ ngay bằng "albeit", "much as", "for all" hoặc đảo ngữ nhượng bộ trong 8 giây.',
        en: 'Time for your Week 364 Speed Drill! Reframe each everyday contrast into sharp C1 English within 8 seconds.',
      },
      vocab: [
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'có sắc thái tinh tế, nhiều tầng ý nghĩa',
          example: 'Concessive phrasing gives policy debates a genuinely nuanced edge.',
          exampleVi: 'Cách diễn đạt nhượng bộ mang lại cho tranh luận chính sách sắc thái tinh tế thực sự.',
        },
        {
          en: 'acknowledge',
          ipa: '/əkˈnɑː.lɪdʒ/',
          vi: 'công nhận, thừa nhận',
          example: 'Always acknowledge valid constraints before defending your recommendation.',
          exampleVi: 'Luôn thừa nhận các ràng buộc hợp lý trước khi bảo vệ đề xuất của bạn.',
        },
        {
          en: 'pushback',
          ipa: '/ˈpʊʃ.bæk/',
          vi: 'sự phản đối, phản hồi ngược chiều',
          example: 'Thoughtful concession disarms unnecessary pushback during Q&A.',
          exampleVi: 'Sự nhượng bộ khéo léo giúp hóa giải phản đối không cần thiết trong phần hỏi đáp.',
        },
        {
          en: 'outweigh',
          ipa: '/ˌaʊtˈweɪ/',
          vi: 'vượt trội hơn, nặng ký hơn (về lợi ích/rủi ro)',
          example: 'Long-term savings outweigh the transition cost, painful though it feels today.',
          exampleVi: 'Khoản tiết kiệm dài hạn vượt xa chi phí chuyển đổi, dù hôm nay cảm thấy hơi đau.',
        },
      ],
      patterns: [
        {
          en: 'When you [acknowledge] the [pushback] upfront, listeners see why the upside [outweighs] the risk.',
          vi: 'Khi bạn [thừa nhận] [phản biện] ngay từ đầu, người nghe sẽ thấy rõ vì sao lợi ích [vượt trội hơn] rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'nuanced /ˈnuː.ɑːnst/ · acknowledge /əkˈnɑː.lɪdʒ/',
          ipa: '/ˈnuː.ɑːnst · əkˈnɑː.lɪdʒ/',
          tip: {
            vi: 'Đọc rõ cụm âm cuối /-nst/ trong "nuanced" và nhấn âm 2 NOL trong "acknowledge".',
            en: 'Articulate the final /-nst/ cluster in "nuanced" and stress NOL in "acknowledge".',
          },
          example: 'nuanced · acknowledge · outweigh',
        },
      ],
      audioLines: [
        'Basic speakers lean on "but" and "however" for every single contrast.',
        'C1 speakers diversify: "albeit" inside phrases, "much as" for emotion, and "even so" across sentences.',
        'Fronting an adjective before "though" grabs attention without raising your voice.',
        'Tackle the next three scenarios in eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống Speed Drill trong 8 giây/câu mà không lặp lại từ "but" hay "although".',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each without relying on "but" or "although".',
        },
      ],
      voicePromptEn: 'Painful though the transition may feel now, the long-term resilience gains outweigh any short-term pushback.',
      voicePromptVi: 'Dù quá trình chuyển đổi lúc này có thể vất vả, lợi ích bền vững dài hạn vượt xa mọi phản ứng trái chiều ngắn hạn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai tranh luận chính sách cấp hội đồng cùng Giám đốc Tài chính Victoria!',
        en: 'Day 7: Role-play a boardroom policy debate with CFO Victoria!',
      },
      speedDrill: [
        {
          id: 'w364-sd1',
          promptEn: 'Upgrade: "Sales grew this quarter, although they grew slowly and only in one region." Use "albeit".',
          promptVi: 'Nâng cấp câu: "Doanh số quý này có tăng, mặc dù tăng chậm và chỉ ở một khu vực." Dùng "albeit".',
          sampleAnswerEn: 'Sales grew this quarter, albeit slowly and within a single region.',
          sampleAnswerVi: 'Doanh số quý này có tăng, dẫu chậm và chỉ gói gọn trong một khu vực.',
          targetSeconds: 8,
        },
        {
          id: 'w364-sd2',
          promptEn: 'You respect a colleague’s hard work on a campaign, yet the budget is over limit. Respond using "Much as...".',
          promptVi: 'Bạn tôn trọng công sức của đồng nghiệp cho chiến dịch, nhưng ngân sách đã vượt trần. Phản hồi bằng "Much as...".',
          sampleAnswerEn: 'Much as I admire your team’s effort, the current spend remains untenable.',
          sampleAnswerVi: 'Dù tôi rất ngưỡng mộ nỗ lực của nhóm bạn, mức chi hiện tại vẫn không thể duy trì.',
          targetSeconds: 8,
        },
        {
          id: 'w364-sd3',
          promptEn: 'Admit the training schedule is inconvenient, then insist everyone must still complete it. Use "Be that as it may" or inverted "though".',
          promptVi: 'Thừa nhận lịch đào tạo hơi bất tiện, rồi khẳng định mọi người vẫn phải hoàn thành. Dùng "Be that as it may" hoặc đảo ngữ "though".',
          sampleAnswerEn: 'Inconvenient though the timing is, compliance applies irrespective of team workload.',
          sampleAnswerVi: 'Dù thời điểm này hơi bất tiện, quy định tuân thủ vẫn áp dụng bất kể khối lượng công việc của nhóm.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week364-boardroom-concession-roleplay',
      title: {
        vi: 'Nhập vai: Tranh luận chính sách cấp Hội đồng',
        en: 'Role-Play: Boardroom Policy Debate with Concession',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Tài chính Victoria',
        en: '6-turn executive debate with CFO Victoria',
      },
      goal: {
        vi: 'Bảo vệ đề xuất đầu tư dài hạn trước CFO bằng các cấu trúc nhượng bộ trang trọng, súc tích và giàu sức thuyết phục.',
        en: 'Defend a strategic proposal before a skeptical CFO using layered C1 concessions.',
      },
      intro: {
        vi: 'Giám đốc Tài chính Victoria muốn đóng băng ngân sách chuyển đổi nền tảng mới để tiết kiệm ngắn hạn. Hãy lắng nghe các lo ngại xác đáng của bà và phản biện khéo léo bằng ngữ pháp nhượng bộ Tuần 364!',
        en: 'CFO Victoria wants to freeze platform modernization to protect short-term margins. Acknowledge her valid fiscal concerns while defending the investment with Week 364 concessions.',
      },
      vocab: [
        {
          en: 'fiscal discipline',
          ipa: '/ˈfɪs.kəl ˈdɪs.ə.plɪn/',
          vi: 'kỷ luật tài chính, kiểm soát chi tiêu chặt chẽ',
          example: 'Fiscal discipline matters, albeit not at the expense of core security.',
          exampleVi: 'Kỷ luật tài chính rất quan trọng, dẫu không thể đánh đổi bằng an ninh cốt lõi.',
        },
        {
          en: 'short-sighted',
          ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/',
          vi: 'thiển cận, chỉ nhìn lợi ích ngắn hạn',
          example: 'Deferring infrastructure upgrades often proves short-sighted in hindsight.',
          exampleVi: 'Trì hoãn nâng cấp hạ tầng nhìn lại thường tỏ ra thiển cận.',
        },
        {
          en: 'compromise',
          ipa: '/ˈkɑːm.prə.maɪz/',
          vi: 'phương án thỏa hiệp; hoặc làm suy yếu (tính bảo mật/chất lượng)',
          example: 'We can phase the spend without compromising system stability.',
          exampleVi: 'Ta có thể chia giai đoạn chi tiêu mà không làm suy yếu độ ổn định hệ thống.',
        },
        {
          en: 'phased rollout',
          ipa: '/feɪzd ˈroʊl.aʊt/',
          vi: 'triển khai theo từng giai đoạn',
          example: 'A phased rollout trims upfront cash burn, albeit stretching the finish line by two months.',
          exampleVi: 'Triển khai theo giai đoạn giảm áp lực tiền mặt ban đầu, dẫu kéo dài đích đến thêm hai tháng.',
        },
      ],
      patterns: [
        {
          en: '[Much as] I support [fiscal discipline], freezing security upgrades—[tempting though it may be]—would leave us exposed.',
          vi: '[Dù] tôi rất ủng hộ [kỷ luật tài chính], việc đóng băng nâng cấp bảo mật—[dù có hấp dẫn đến đâu]—sẽ khiến ta gặp rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'fiscal /ˈfɪs.kəl/ · phased /feɪzd/',
          ipa: '/ˈfɪs.kəl · feɪzd/',
          tip: {
            vi: 'Đọc rõ đuôi /zd/ trong "phased" trước "rollout" và giữ âm /ɪ/ ngắn trong "fiscal".',
            en: 'Articulate /zd/ in "phased" and keep a crisp short /ɪ/ in "fiscal".',
          },
          example: 'fiscal · phased · compromise',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Victoria',
          text: 'Our margins tightened last quarter, so shouldn’t we freeze the platform migration until next year?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Much as I respect your fiscal discipline, freezing it now—tempting though it may be—would be short-sighted.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Victoria',
          text: 'Granted, legacy maintenance isn’t cheap; even so, investors want lower burn right now.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Be that as it may, our outage risks persist irrespective of quarterly investor optics.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Victoria',
          text: 'Fair challenge. Can we cut the upfront cost without compromising reliability?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—a phased rollout achieves full resilience, albeit over two quarters instead of one.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với CFO Victoria và tự chấm điểm mức độ tự nhiên khi dùng các cụm nhượng bộ.',
          en: 'Complete all 6 turns with CFO Victoria and self-assess your poise and concessive range.',
        },
      ],
      voicePromptEn: 'Much as I value fiscal discipline, a phased rollout delivers resilience, albeit over a longer horizon.',
      voicePromptVi: 'Dù tôi rất coi trọng kỷ luật tài chính, việc triển khai theo giai đoạn vẫn mang lại sự bền vững, dẫu trên khung thời gian dài hơn.',
      nextDayTeaser: {
        vi: 'Tuần 365: Ngôn ngữ nhấn mạnh (Fronting, Clefts & Rhetorical Questions)!',
        en: 'Week 365: Fronting, Clefts & Rhetorical Emphasis!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tranh luận ngân sách trước Hội đồng cùng Giám đốc Tài chính Victoria để bảo vệ lộ trình nâng cấp hệ thống.',
          en: 'Boardroom budget debate with CFO Victoria defending a phased platform modernization.',
        },
        partnerName: 'Victoria',
        learnerRole: 'Giám đốc Sản phẩm (VP of Product)',
        lines: [
          {
            speaker: 'partner',
            en: 'With cash flow tighter this quarter, my instinct is to freeze the platform upgrade until January.',
            vi: 'Khi dòng tiền quý này thắt chặt hơn, phản xạ của tôi là đóng băng việc nâng cấp nền tảng tới tháng Giêng.',
          },
          {
            speaker: 'learner',
            en: 'Much as I appreciate your fiscal discipline, pausing now—tempting though it may be—could prove short-sighted.',
            vi: 'Dù tôi rất trân trọng kỷ luật tài chính của chị, việc tạm dừng lúc này—dù có hấp dẫn đến đâu—có thể hóa ra thiển cận.',
            hint: {
              vi: 'Dùng "Much as", "tempting though it may be" và "short-sighted".',
              en: 'Use "Much as", "tempting though it may be", and "short-sighted".',
            },
          },
          {
            speaker: 'partner',
            en: 'For all the engineering urgency, our board still demands sharper cost control this quarter.',
            vi: 'Dẫu phía kỹ thuật có gấp gáp thế nào, hội đồng vẫn đòi hỏi kiểm soát chi phí gắt gao hơn trong quý này.',
          },
          {
            speaker: 'learner',
            en: 'Granted, upfront capital is scarce; even so, outage penalties rise irrespective of our budget freeze.',
            vi: 'Công nhận là vốn ban đầu đang khan hiếm; dẫu vậy, chi phí phạt sự cố vẫn tăng bất kể ta có đóng băng ngân sách hay không.',
            hint: {
              vi: 'Dùng "Granted", "even so" và "irrespective of".',
              en: 'Combine "Granted", "even so", and "irrespective of".',
            },
          },
          {
            speaker: 'partner',
            en: 'Be that as it may, I cannot sign off on the full lump sum all at once.',
            vi: 'Dẫu vậy, tôi không thể phê duyệt chi trọn gói một lần ngay lúc này.',
          },
          {
            speaker: 'learner',
            en: 'Then let’s approve a phased rollout—it protects our margins, albeit extending completion by eight weeks.',
            vi: 'Vậy hãy duyệt lộ trình triển khai theo giai đoạn—nó bảo vệ biên lợi nhuận, dẫu kéo dài thời điểm hoàn tất thêm tám tuần.',
            hint: {
              vi: 'Đề xuất "phased rollout" kết hợp "albeit".',
              en: 'Propose a "phased rollout" qualified with "albeit".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_365 = buildWeekLessons({
  weekNumber: 365,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngôn ngữ nhấn mạnh: Fronting, Clefts & Rhetorical Questions',
  weekTitleEn: 'Fronting, Clefts & Rhetorical Emphasis',
  days: [
    {
      dayNumber: 1,
      slug: 'it-clefts-wh-clefts-focus',
      title: {
        vi: 'Câu chẻ (It-clefts & Wh-clefts) để khóa đúng trọng tâm',
        en: 'It-Clefts & Wh-Clefts for Laser Focus',
      },
      subtitle: {
        vi: 'It was X that..., What matters most is..., spotlight',
        en: 'Isolate the exact cause, agent, or takeaway you want listeners to remember',
      },
      goal: {
        vi: 'Dùng thành thạo câu chẻ "It is/was... that/who..." và "What + S + V + is..." để điều hướng sự chú ý trong diễn thuyết và phản biện.',
        en: 'Use It-clefts and Wh-clefts strategically to highlight causes, corrections, and core priorities.',
      },
      intro: {
        vi: 'Trong tiếng Anh, vị trí đầu và cuối câu mang sức nặng thông tin lớn nhất. Khi bạn chẻ câu ("It wasn’t price that cost us the deal; it was slow onboarding"), người nghe lập tức bắt được thông điệp cốt lõi mà bạn muốn khắc sâu.',
        en: 'Cleft sentences split a single clause into two pieces to put a spotlight on one crucial element—vital when correcting assumptions or anchoring an executive takeaway.',
      },
      vocab: [
        {
          en: 'pinpoint',
          ipa: '/ˈpɪn.pɔɪnt/',
          vi: 'chỉ ra chính xác từng điểm một',
          example: 'It was user interviews—not analytics—that helped us pinpoint the friction.',
          exampleVi: 'Chính phỏng vấn người dùng—chứ không phải số liệu phân tích—đã giúp ta chỉ trúng điểm nghẽn.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai, điểm ách tắc',
          example: 'What slowed approvals down was a single legal bottleneck.',
          exampleVi: 'Điều làm chậm khâu phê duyệt chính là một nút thắt pháp lý duy nhất.',
        },
        {
          en: 'overlook',
          ipa: '/ˌoʊ.vɚˈlʊk/',
          vi: 'bỏ sót, vô tình không để ý tới',
          example: 'What many teams overlook is how tone shapes client trust.',
          exampleVi: 'Điều nhiều nhóm hay bỏ sót chính là cách giọng điệu định hình niềm tin khách hàng.',
        },
        {
          en: 'anchor',
          ipa: '/ˈæŋ.kɚ/',
          vi: 'neo giữ, đặt điểm tựa vững chắc',
          example: 'A crisp Wh-cleft helps anchor your closing recommendation.',
          exampleVi: 'Một câu chẻ Wh gọn gàng giúp neo chắc khuyến nghị kết bài của bạn.',
        },
      ],
      patterns: [
        {
          en: '[It wasn’t] the fee structure [that] stalled talks; [it was] the lack of transparent milestones.',
          vi: '[Không phải] cơ cấu phí đã làm đình trệ đàm phán; [chính] sự thiếu hụt các cột mốc minh bạch mới là nguyên nhân.',
        },
        {
          en: '[What matters most] right now [is] resolving the onboarding [bottleneck] before peak season.',
          vi: '[Điều quan trọng nhất] lúc này [là] giải quyết [nút thắt] tiếp nhận khách hàng trước mùa cao điểm.',
        },
      ],
      pronunciation: [
        {
          sound: 'pinpoint /ˈpɪn.pɔɪnt/ · bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/ˈpɪn.pɔɪnt · ˈbɑː.t̬əl.nek/',
          tip: {
            vi: 'Nhấn mạnh trực tiếp vào phần được chẻ sau "It was..." hoặc sau "is..." để tạo tương phản rõ ràng.',
            en: 'Place clear nuclear stress on the focused element right after "It was" or "is".',
          },
          example: 'It was INTERVIEWS · What matters MOST',
        },
      ],
      audioLines: [
        'An It-cleft spotlights a specific element—often to correct a misconception: "It was timing, not quality, that hurt sales."',
        'A Wh-cleft builds brief suspense with "What we actually need..." before landing the key noun or infinitive phrase.',
        'Notice how clean Wh-clefts are when summarizing meetings: "What I’m proposing is a two-week trial."',
        'Use contrastive intonation on the highlighted word so the focus sounds natural and persuasive.',
      ],
      missionSteps: [
        {
          vi: 'Chuyển câu "Poor communication caused the delay, not bad code" sang câu chẻ "It wasn’t... that..." và thu âm.',
          en: 'Transform "Poor communication caused the delay, not bad code" into an It-cleft and record it aloud.',
        },
      ],
      voicePromptEn: 'It wasn’t budget limits that stalled the launch; what delayed us most was a single approval bottleneck.',
      voicePromptVi: 'Không phải giới hạn ngân sách làm chậm ngày ra mắt; điều khiến ta trễ nhất chính là một nút thắt phê duyệt.',
      nextDayTeaser: {
        vi: 'Ngày 2: Câu chẻ với "All" & Khung giải thích ("The reason why / The thing that") + Bài nghe!',
        en: 'Day 2: All-clefts & Explanatory Framing + Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'all-clefts-explanatory-framing',
      title: {
        vi: 'Câu chẻ với "All" & Khung giải thích (The reason why / The thing that)',
        en: 'All-Clefts & Explanatory Framing',
      },
      subtitle: {
        vi: 'All we ask is, the last thing we need, the reason why',
        en: 'Simplify complex requests and frame root causes with impact',
      },
      goal: {
        vi: 'Sử dụng nhuần nhuyễn "All + S + V + is...", "The only thing that..." và "The reason why..." để cô đọng yêu cầu và giải thích nguyên nhân.',
        en: 'Use All-clefts and noun-head clefts to narrow focus onto one sole requirement or root cause.',
      },
      intro: {
        vi: 'Bên cạnh "What...", cấu trúc "All we need is..." (tất cả những gì chúng ta cần chỉ là...) tạo cảm giác nhẹ nhàng, hợp lý và khó từ chối. Ngược lại, "The last thing we want is..." nhấn mạnh kịch bản cần tránh bằng mọi giá.',
        en: 'All-clefts ("All I’m asking is...") make requests sound minimal and reasonable, while "The last thing we need is..." spotlights the worst-case risk vividly.',
      },
      vocab: [
        {
          en: 'all it takes is',
          ipa: '/ɔːl ɪt teɪks ɪz/',
          vi: 'tất cả những gì cần chỉ là',
          example: 'All it takes is one unclear handoff to derail a week’s sprint.',
          exampleVi: 'Tất cả chỉ cần một lần bàn giao mập mờ là đủ làm chệch hướng cả tuần chạy nước rút.',
        },
        {
          en: 'the last thing we need',
          ipa: '/ðə læst θɪŋ wiː niːd/',
          vi: 'điều cuối cùng chúng ta muốn gặp (tức điều cần tránh nhất)',
          example: 'The last thing we need before a demo is an unscheduled server reboot.',
          exampleVi: 'Điều tối kỵ nhất trước buổi chạy thử là máy chủ tự khởi động lại ngoài lịch.',
        },
        {
          en: 'root cause',
          ipa: '/ruːt kɔːz/',
          vi: 'nguyên nhân gốc rễ',
          example: 'The reason why tickets keep spiking is that we patched symptoms rather than the root cause.',
          exampleVi: 'Lý do phiếu báo lỗi cứ tăng vọt là vì ta chỉ vá triệu chứng chứ chưa xử lý nguyên nhân gốc rễ.',
        },
        {
          en: 'streamline',
          ipa: '/ˈstriːm.laɪn/',
          vi: 'tinh giản, tối ưu hóa cho trơn tru',
          example: 'All the team asked for was permission to streamline the sign-off chain.',
          exampleVi: 'Tất cả những gì cả nhóm đề nghị chỉ là được phép tinh giản chuỗi phê duyệt.',
        },
      ],
      patterns: [
        {
          en: '[All it takes is] one clear checklist to [streamline] handoffs—[the last thing we need] is another manual workaround.',
          vi: '[Tất cả những gì cần chỉ là] một bảng kiểm rõ ràng để [tinh giản] bàn giao—[điều ta muốn tránh nhất] là thêm một cách làm chắp vá thủ công.',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline /ˈstriːm.laɪn/ · root cause /ruːt kɔːz/',
          ipa: '/ˈstriːm.laɪn · ruːt kɔːz/',
          tip: {
            vi: 'Đọc rõ cụm 3 phụ âm đầu /str-/ trong "streamline" và giữ âm /uː/ căng trong "root".',
            en: 'Articulate the initial /str-/ cluster cleanly in "streamline" and hold tense /uː/ in "root".',
          },
          example: 'all it takes · streamline · root cause',
        },
      ],
      audioLines: [
        'Starting with "All we ask is..." frames a request as modest, reasonable, and easy to grant.',
        'Note that in spoken C1 English, you can follow "is" with either a bare infinitive or a "to"-infinitive: "All I did was check."',
        'Using "The last thing we want is..." creates immediate urgency without sounding frantic.',
        'Meanwhile, "The reason why..." followed by "is that..." isolates a root cause cleanly for non-technical listeners.',
      ],
      missionSteps: [
        {
          vi: 'Nghe audio, hoàn thành 3 câu hỏi trắc nghiệm và đặt 1 câu dùng "All we need is..." + 1 câu dùng "The last thing we need is...".',
          en: 'Listen, complete the 3-item quiz, and speak one sentence with "All we need is..." plus one with "The last thing we need is...".',
        },
      ],
      voicePromptEn: 'All we ask is twenty-four hours to address the root cause; the last thing we need is a rushed patch.',
      voicePromptVi: 'Tất cả những gì chúng tôi xin chỉ là hai mươi bốn tiếng để xử lý nguyên nhân gốc rễ; điều tối kỵ nhất là một bản vá vội vàng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đưa tân ngữ & bổ ngữ lên đầu câu (Fronting) để tạo tương phản sắc bén!',
        en: 'Day 3: Fronting objects & complements for sharp rhetorical contrast!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các nhận định về câu chẻ với "All" và khung giải thích rồi chọn đáp án đúng.',
          en: 'Listen carefully to the All-cleft and framing tips and select the best answer.',
        },
        items: [
          {
            id: 'w365-d2-q1',
            audioText: 'Starting with "All we ask is..." frames a request as modest, reasonable, and easy to grant.',
            question: {
              vi: 'Cách mở đầu "All we ask is..." tạo hiệu ứng tâm lý gì?',
              en: 'What rhetorical effect does starting with "All we ask is..." create?',
            },
            options: [
              'It makes a request sound overly aggressive',
              'It frames a request as modest and reasonable',
              'It shifts the blame onto the listener',
              'It turns a question into a formal command',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"All we ask is..." đóng khung đề nghị như một yêu cầu nhỏ, hợp lý và dễ chấp thuận.',
              en: 'It presents the request as minimal and reasonable.',
            },
          },
          {
            id: 'w365-d2-q2',
            audioText: 'Note that in spoken C1 English, you can follow "is" with either a bare infinitive or a "to"-infinitive: "All I did was check."',
            question: {
              vi: 'Trong văn nói C1, sau "All I did was..." có thể dùng dạng động từ nào?',
              en: 'In spoken C1 English, what verb form can follow "All I did was..."?',
            },
            options: [
              'Only a gerund (-ing)',
              'Only a past participle',
              'A bare infinitive or a "to"-infinitive',
              'A modal auxiliary',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Có thể dùng động từ nguyên mẫu không "to" ("check") hoặc có "to" ("to check").',
              en: 'Either a bare infinitive ("check") or a "to"-infinitive ("to check") is natural.',
            },
          },
          {
            id: 'w365-d2-q3',
            audioText: 'Using "The last thing we want is..." creates immediate urgency without sounding frantic.',
            question: {
              vi: 'Cụm "The last thing we want is..." dùng để nhấn mạnh điều gì?',
              en: 'What does "The last thing we want is..." highlight?',
            },
            options: [
              'The final item on a shopping list',
              'An outcome to avoid urgently without sounding panicked',
              'A minor detail that nobody cares about',
              'A past mistake that already succeeded',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nó nhấn mạnh kịch bản cần tránh khẩn cấp mà vẫn giữ phong thái điềm tĩnh.',
              en: 'It creates calm urgency around an outcome to avoid.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'fronting-objects-complements-emphasis',
      title: {
        vi: 'Đảo thành phần lên đầu câu (Fronting) để tạo tương phản đắt giá',
        en: 'Fronting Objects & Complements for Contrast',
      },
      subtitle: {
        vi: 'that risk we cannot take, equally crucial is, fronting',
        en: 'Break standard SVO order deliberately to spotlight contrast',
      },
      goal: {
        vi: 'Đưa tân ngữ ("That kind of risk, we simply cannot afford") hoặc bổ ngữ tính từ ("Equally vital is...") lên đầu câu đúng ngữ pháp và ngữ điệu.',
        en: 'Front objects or adjectival complements purposefully to sharpen contrast and thematic continuity.',
      },
      intro: {
        vi: 'Tiếng Anh thông thường theo trật tự Chủ–Động–Tân (SVO). Nhưng khi muốn kết nối trực tiếp với ý vừa nói hoặc vạch ranh giới dứt khoát, diễn giả C1 đảo tân ngữ hoặc cụm giới từ/tính từ lên đầu: "That kind of compromise, we will not make."',
        en: 'Breaking SVO word order intentionally—by fronting an object or predicate adjective—links directly to what was just said and hits with unmistakable emphasis.',
      },
      vocab: [
        {
          en: 'cannot afford',
          ipa: '/ˈkæn.ɑːt əˈfɔːrd/',
          vi: 'không thể chấp nhận nổi hậu quả/rủi ro của điều gì',
          example: 'That kind of reputational damage, the firm simply cannot afford.',
          exampleVi: 'Kiểu tổn hại uy tín như thế, công ty tuyệt đối không thể để xảy ra.',
        },
        {
          en: 'equally crucial is',
          ipa: '/ˈiː.kwə.li ˈkruː.ʃəl ɪz/',
          vi: 'quan trọng không kém là... (đảo bổ ngữ + động từ to be)',
          example: 'Equally crucial is training frontline staff before the software goes live.',
          exampleVi: 'Quan trọng không kém là đào tạo nhân sự tuyến đầu trước khi phần mềm vận hành chính thức.',
        },
        {
          en: 'non-starter',
          ipa: '/ˌnɑːnˈstɑːr.t̬ɚ/',
          vi: 'phương án bất khả thi ngay từ đầu (không đáng bàn tiếp)',
          example: 'Cutting quality checks is a complete non-starter; on pricing, we have room.',
          exampleVi: 'Cắt bỏ khâu kiểm tra chất lượng là điều không thể bàn tới; riêng về giá, ta vẫn còn dư địa.',
        },
        {
          en: 'thematic link',
          ipa: '/θiˈmæt̬.ɪk lɪŋk/',
          vi: 'mạch liên kết chủ đề giữa câu trước và câu sau',
          example: 'Fronting a previously mentioned noun creates an instant thematic link.',
          exampleVi: 'Đưa một danh từ vừa nhắc lên đầu câu tạo ra mạch liên kết chủ đề tức thì.',
        },
      ],
      patterns: [
        {
          en: 'On pricing, we can flex; [that kind of security shortcut, we simply cannot afford].',
          vi: 'Về giá cả, ta có thể linh hoạt; còn [kiểu đi tắt bỏ qua bảo mật đó, ta tuyệt đối không thể chấp nhận].',
        },
        {
          en: '[Equally crucial is] maintaining clear documentation across shifts.',
          vi: '[Quan trọng không kém là] việc duy trì tài liệu bàn giao rõ ràng giữa các ca.',
        },
      ],
      pronunciation: [
        {
          sound: 'crucial /ˈkruː.ʃəl/ · thematic /θiˈmæt̬.ɪk/',
          ipa: '/ˈkruː.ʃəl · θiˈmæt̬.ɪk/',
          tip: {
            vi: 'Khi đảo tân ngữ lên đầu ("That risk, we cannot afford"), lên giọng nhẹ và ngắt nhịp ngắn sau phần đảo trước khi vào "we".',
            en: 'Use a slight rising pitch and micro-pause after a fronted object before starting the subject.',
          },
          example: 'THAT risk, we... · equally CRUCIAL is',
        },
      ],
      audioLines: [
        'Fronting an object works best when contrasting two choices side by side: "Speed I can admire; recklessness I cannot."',
        'Notice how fronting a predicate adjective triggers subject-verb inversion: "More worrying still is the attrition rate."',
        'Be selective—overusing fronting sounds theatrical, whereas one well-placed fronted line commands the room.',
        'Always pause briefly after a fronted object so listeners process the contrast cleanly.',
      ],
      missionSteps: [
        {
          vi: 'Đặt 1 câu tương phản theo mẫu "X I can accept; Y I cannot" và 1 câu dùng "Equally crucial is...".',
          en: 'Speak 1 contrasting sentence ("X I can accept; Y I cannot") and 1 sentence beginning with "Equally crucial is...".',
        },
      ],
      voicePromptEn: 'Delays we can explain; silent data loss we simply cannot afford—and equally crucial is transparent monitoring.',
      voicePromptVi: 'Chậm trễ ta còn giải thích được; mất dữ liệu âm thầm thì tuyệt đối không thể để xảy ra—và quan trọng không kém là giám sát minh bạch.',
      nextDayTeaser: {
        vi: 'Ngày 4: Câu hỏi tu từ & Tự hỏi–tự đáp (Rhetorical Questions & Hypophora)!',
        en: 'Day 4: Rhetorical Questions & Hypophora in persuasive speech!',
      },
    },
    {
      dayNumber: 4,
      slug: 'rhetorical-questions-hypophora-persuasion',
      title: {
        vi: 'Câu hỏi tu từ & Tự hỏi–tự đáp (Rhetorical Questions & Hypophora)',
        en: 'Rhetorical Questions & Hypophora in Persuasion',
      },
      subtitle: {
        vi: 'rhetorical question, hypophora, who wouldn’t, why does this matter',
        en: 'Engage listeners mentally and steer the narrative seamlessly',
      },
      goal: {
        vi: 'Phân biệt và sử dụng linh hoạt câu hỏi tu từ (đã ngầm chứa câu trả lời) và hypophora (tự đặt câu hỏi rồi trả lời ngay) khi thuyết trình.',
        en: 'Use rhetorical questions and hypophora to hook audiences and transition between key arguments.',
      },
      intro: {
        vi: 'Thay vì độc thoại một mạch, những diễn giả xuất sắc thường gài câu hỏi tu từ ("Who wouldn’t want faster onboarding?") hoặc tự đặt câu hỏi rồi giải đáp ngay lập tức—kỹ thuật gọi là hypophora ("So what changed? Three things.").',
        en: 'Monologues lose rooms quickly. Rhetorical questions invite silent agreement, while hypophora—asking a sharp question and answering it yourself—creates natural curiosity.',
      },
      vocab: [
        {
          en: 'rhetorical question',
          ipa: '/rɪˈtɔːr.ɪ.kəl ˈkwes.tʃən/',
          vi: 'câu hỏi tu từ (hỏi để nhấn mạnh, không chờ người nghe trả lời)',
          example: 'Asking "Who wouldn’t welcome fewer pointless meetings?" is an effective rhetorical question.',
          exampleVi: 'Hỏi "Ai mà chẳng muốn bớt đi những cuộc họp vô nghĩa?" là một câu hỏi tu từ rất hiệu quả.',
        },
        {
          en: 'hypophora',
          ipa: '/haɪˈpɑː.fɚ.ə/',
          vi: 'phép tự hỏi tự đáp để dẫn dắt lập luận',
          example: 'She used hypophora—"Why did retention jump? Because we simplified day one"—to keep slides engaging.',
          exampleVi: 'Cô ấy dùng phép tự hỏi tự đáp—"Vì sao tỷ lệ giữ chân tăng vọt? Vì ta đã tối giản ngày đầu tiên"—để bài thuyết trình cuốn hút.',
        },
        {
          en: 'beg the question',
          ipa: '/beɡ ðə ˈkwes.tʃən/',
          vi: 'làm nảy sinh câu hỏi tiếp theo (nghĩa hiện đại trong diễn thuyết)',
          example: 'That impressive growth begs the question: can our support team scale at the same pace?',
          exampleVi: 'Mức tăng trưởng ấn tượng đó làm nảy sinh câu hỏi: đội ngũ hỗ trợ có mở rộng kịp tốc độ đó không?',
        },
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'cuốn hút, đầy sức thuyết phục',
          example: 'Hypophora turns dry quarterly readouts into a compelling story.',
          exampleVi: 'Phép tự hỏi tự đáp biến các bản báo cáo quý khô khan thành một câu chuyện lôi cuốn.',
        },
      ],
      patterns: [
        {
          en: 'All of which [begs the question]: why invest in tooling now? Because manual reviews no longer scale.',
          vi: 'Tất cả những điều đó [đặt ra câu hỏi]: vì sao phải đầu tư công cụ ngay lúc này? Vì rà soát thủ công không còn mở rộng nổi nữa.',
        },
      ],
      pronunciation: [
        {
          sound: 'rhetorical /rɪˈtɔːr.ɪ.kəl/ · hypophora /haɪˈpɑː.fɚ.ə/',
          ipa: '/rɪˈtɔːr.ɪ.kəl · haɪˈpɑː.fɚ.ə/',
          tip: {
            vi: 'Chữ "h" trong "rhetorical" câm hoàn toàn (rih-TOR-ih-kuhl). Khi hỏi câu hỏi tu từ "Wh-", hạ nhẹ giọng ở cuối câu.',
            en: 'The "h" in "rhetorical" is silent (rih-TOR-ih-kuhl). Wh-rhetorical questions typically fall in pitch at the end.',
          },
          example: 'rhetorical · hypophora · compelling',
        },
      ],
      audioLines: [
        'A true rhetorical question implies an obvious answer: "Isn’t trust the bedrock of every client relationship?"',
        'By contrast, hypophora raises a question whose answer the listener genuinely wants to hear next.',
        'For example: "So what actually moved the needle? Not ad spend—referral clarity."',
        'Pause for a full beat after the question so anticipation builds before you deliver the answer.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm một đoạn mở bài 30 giây về năng suất làm việc, dùng 1 câu hỏi tu từ hoặc 1 màn tự hỏi–tự đáp (hypophora) kèm khoảng ngắt 1 giây.',
          en: 'Record a 30-second opener on productivity using a rhetorical question or hypophora with a crisp 1-second pause.',
        },
      ],
      voicePromptEn: 'Which begs the question: why did conversion climb? Because we finally removed the friction on step one.',
      voicePromptVi: 'Điều đó đặt ra câu hỏi: vì sao tỷ lệ chuyển đổi lại tăng? Vì cuối cùng ta đã gỡ bỏ điểm nghẽn ở bước đầu tiên.',
      nextDayTeaser: {
        vi: 'Ngày 5: Nhấn mạnh bằng trợ động từ "do/does/did" & Tổng hợp nghệ thuật nhấn mạnh!',
        en: 'Day 5: Emphatic "do/does/did" & synthesizing C1 focus devices!',
      },
    },
    {
      dayNumber: 5,
      slug: 'emphatic-do-rhetorical-synthesis',
      title: {
        vi: 'Trợ động từ nhấn mạnh (do/does/did) & Nghệ thuật nhấn mạnh tổng hợp',
        en: 'Emphatic "Do/Does/Did" & Rhetorical Synthesis',
      },
      subtitle: {
        vi: 'we do recognize, it did happen, cadence, rhetorical polish',
        en: 'Blend emphatic auxiliaries, clefts, and fronting into fluent speeches',
      },
      goal: {
        vi: 'Phối hợp hài hòa "do/does/did" nhấn mạnh (khẳng định lại trước sự hoài nghi) cùng câu chẻ và đảo thành phần trong một bài nói C1 hoàn chỉnh.',
        en: 'Combine emphatic "do/does/did" with clefts and fronting for poised, authoritative C1 delivery.',
      },
      intro: {
        vi: 'Khi muốn bác bỏ nhẹ một nhận định sai ("Anh nói chúng tôi không quan tâm đến chi phí, nhưng thực tế chúng tôi CÓ quan tâm"), chỉ cần đặt "do/does/did" trước động từ chính và nhấn giọng vào đó: "We DO care about cost." Ngày 5 ghép toàn bộ công cụ nhấn mạnh tuần này vào một bài nói liền mạch.',
        en: 'Placing stressed "do", "does", or "did" before a main verb pushes back calmly against doubt ("We DO track that metric"). Today brings all Week 365 focus tools together.',
      },
      vocab: [
        {
          en: 'emphatic auxiliary',
          ipa: '/ɪmˈfæt̬.ɪk ɔːɡˈzɪl.jɚ.i/',
          vi: 'trợ động từ dùng để nhấn mạnh khẳng định ("do/does/did")',
          example: 'Using an emphatic auxiliary—"We did test the fallback"—silences skepticism quickly.',
          exampleVi: 'Dùng trợ động từ nhấn mạnh—"Chúng tôi THỰC SỰ đã kiểm thử phương án dự phòng"—dập tắt sự hoài nghi rất nhanh.',
        },
        {
          en: 'underscore',
          ipa: '/ˌʌn.dɚˈskɔːr/',
          vi: 'nhấn mạnh, làm nổi bật tầm quan trọng',
          example: 'Cleft sentences underscore the exact factor driving customer churn.',
          exampleVi: 'Câu chẻ nhấn mạnh chính xác yếu tố đang kéo tỷ lệ rời bỏ của khách hàng.',
        },
        {
          en: 'cadence',
          ipa: '/ˈkeɪ.dəns/',
          vi: 'nhịp điệu, âm điệu lên xuống khi nói',
          example: 'Varied sentence openings give keynote speeches a memorable cadence.',
          exampleVi: 'Cách mở câu đa dạng mang lại cho bài phát biểu chính một nhịp điệu đáng nhớ.',
        },
        {
          en: 'reiterate',
          ipa: '/riˈɪt̬.ə.reɪt/',
          vi: 'nhắc lại, nhấn mạnh lại cho chắc chắn',
          example: 'Let me reiterate: what we value most is honest early escalation.',
          exampleVi: 'Xin phép nhắc lại: điều chúng ta đề cao nhất là báo cáo rủi ro sớm một cách trung thực.',
        },
      ],
      patterns: [
        {
          en: 'Let me [reiterate] one point to [underscore] our stance: we [do] welcome critique, and [what matters most] is fixing bugs early.',
          vi: 'Tôi xin [nhắc lại] một ý để [nhấn mạnh] lập trường: chúng tôi [thực sự] hoan nghênh phản biện, và [điều quan trọng nhất] là sửa lỗi từ sớm.',
        },
      ],
      pronunciation: [
        {
          sound: 'underscore /ˌʌn.dɚˈskɔːr/ · reiterate /riˈɪt̬.ə.reɪt/',
          ipa: '/ˌʌn.dɚˈskɔːr · riˈɪt̬.ə.reɪt/',
          tip: {
            vi: 'Nhấn âm 3 SCORE trong "underscore" và âm 2 IT trong "reiterate". Luôn nhấn rõ "DO / DOES / DID" khi dùng nghĩa nhấn mạnh.',
            en: 'Stress SCORE in "underscore" and IT in "reiterate". Always stress emphatic "DO/DOES/DID".',
          },
          example: 'we DO care · underscore · reiterate',
        },
      ],
      audioLines: [
        'Emphatic "do," "does," and "did" shine when correcting a false assumption or reassuring a skeptical stakeholder.',
        'For example, "We did flag that risk in April, and what we proposed then still holds today."',
        'Combining one fronted contrast, one Wh-cleft, and a brief hypophora gives a speech natural cadence.',
        'Remember: emphasis works by contrast—if every sentence is emphasized, nothing stands out.',
      ],
      missionSteps: [
        {
          vi: 'Ghi âm bài nói 1 phút trình bày một đề xuất cải tiến công việc, dùng tối thiểu 1 trợ động từ nhấn mạnh "do/did" và 1 câu chẻ.',
          en: 'Record a 1-minute improvement pitch combining at least one emphatic "do/did" and one cleft sentence.',
        },
      ],
      voicePromptEn: 'We do appreciate tight deadlines, yet what underscores lasting success is disciplined testing—not shortcuts.',
      voicePromptVi: 'Chúng tôi thực sự thấu hiểu áp lực hạn chót, nhưng điều làm nên thành công bền vững chính là kiểm thử kỷ luật—chứ không phải đi tắt.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây tái cấu trúc câu thường thành câu nhấn mạnh C1!',
        en: 'Day 6: 8-second Speed Drill transforming flat sentences into emphatic C1!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week365-emphasis-clefts-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Nhấn mạnh bằng Fronting & Clefts',
        en: 'Speed Drill: Fronting, Clefts & Emphasis',
      },
      subtitle: {
        vi: 'Chuyển câu phẳng sang câu chẻ hoặc đảo thành phần trong 8 giây',
        en: 'Spotlight key information within 8 seconds',
      },
      goal: {
        vi: 'Biến đổi nhanh các câu SVO bình thường thành câu chẻ, câu đảo tân ngữ hoặc câu nhấn mạnh với "do/did" trong 8 giây.',
        en: 'Reframe plain SVO statements into clefts, fronted contrasts, or emphatic-do replies within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 365! Mỗi tình huống đưa ra một ý phẳng hoặc một hiểu lầm cần đính chính—bạn có 8 giây để bật lại câu nhấn mạnh sắc lẹm.',
        en: 'Time for your Week 365 Speed Drill! Spotlight the true priority or push back against a misconception in 8 seconds.',
      },
      vocab: [
        {
          en: 'misconception',
          ipa: '/ˌmɪs.kənˈsep.ʃən/',
          vi: 'sự hiểu lầm, quan niệm sai lệch',
          example: 'An It-cleft clears up a costly misconception in a single breath.',
          exampleVi: 'Một câu chẻ It hóa giải hiểu lầm tốn kém chỉ trong một hơi nói.',
        },
        {
          en: 'spotlight',
          ipa: '/ˈspɑːt.laɪt/',
          vi: 'chiếu đèn tập trung vào, làm nổi bật',
          example: 'Speakers use Wh-clefts to spotlight the solution rather than the blame.',
          exampleVi: 'Người nói dùng câu chẻ Wh để làm nổi bật giải pháp thay vì đổ lỗi.',
        },
        {
          en: 'land a point',
          ipa: '/lænd ə pɔɪnt/',
          vi: 'chốt ý trúng đích, khiến người nghe nhớ ngay',
          example: 'Fronting key terms helps you land a point memorably.',
          exampleVi: 'Đưa từ khóa lên đầu câu giúp bạn chốt ý thật đáng nhớ.',
        },
        {
          en: 'punchy',
          ipa: '/ˈpʌn.tʃi/',
          vi: 'sắc gọn, mạnh mẽ và trực diện',
          example: 'Keep your rhetorical answers punchy rather than over-explained.',
          exampleVi: 'Hãy giữ câu trả lời tu từ thật sắc gọn thay vì giải thích lê thê.',
        },
      ],
      patterns: [
        {
          en: 'To clear up that [misconception] and [land the point], [spotlight] the cause with a [punchy] cleft.',
          vi: 'Để hóa giải [hiểu lầm] đó và [chốt ý trúng đích], hãy [làm nổi bật] nguyên nhân bằng một câu chẻ [sắc gọn].',
        },
      ],
      pronunciation: [
        {
          sound: 'misconception /ˌmɪs.kənˈsep.ʃən/ · punchy /ˈpʌn.tʃi/',
          ipa: '/ˌmɪs.kənˈsep.ʃən · ˈpʌn.tʃi/',
          tip: {
            vi: 'Nhấn âm 3 SEP trong "misconception" và bật rõ âm /tʃ/ trong "punchy".',
            en: 'Stress SEP in "misconception" and keep /tʃ/ crisp in "punchy".',
          },
          example: 'misconception · spotlight · punchy',
        },
      ],
      audioLines: [
        'Flat SVO sentences treat every word as equally important.',
        'When you need to correct a misconception or land a point, clefts and fronting tell listeners where to look.',
        'Keep your voice steady, stress the spotlighted word, and pause briefly after fronted elements.',
        'Ready? Respond to the next three prompts in under eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và chú ý nhấn giọng đúng từ trọng tâm.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each with clear focal stress.',
        },
      ],
      voicePromptEn: 'To clear up the misconception, let’s spotlight the solution with a punchy Wh-cleft.',
      voicePromptVi: 'Để hóa giải hiểu lầm, hãy làm nổi bật giải pháp bằng một câu chẻ Wh thật sắc gọn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai hỏi đáp sau bài thuyết trình chính (Keynote Q&A) cùng Điều phối viên Julian!',
        en: 'Day 7: Role-play a high-stakes Keynote Q&A with moderator Julian!',
      },
      speedDrill: [
        {
          id: 'w365-sd1',
          promptEn: 'Someone thinks high price caused the drop in sign-ups, whereas confusing checkout steps caused it. Correct them with an It-cleft.',
          promptVi: 'Có người nghĩ giá cao làm giảm lượt đăng ký, trong khi bước thanh toán rối rắm mới là nguyên nhân. Hãy đính chính bằng câu chẻ It.',
          sampleAnswerEn: 'Actually, it wasn’t the price that slowed sign-ups—it was our confusing checkout flow.',
          sampleAnswerVi: 'Thực ra không phải mức giá làm chậm lượt đăng ký—chính quy trình thanh toán rối rắm mới là nguyên nhân.',
          targetSeconds: 8,
        },
        {
          id: 'w365-sd2',
          promptEn: 'A client asks what single change would fix team handoffs right now. Answer using "What..." or "All...".',
          promptVi: 'Khách hàng hỏi thay đổi duy nhất nào sẽ sửa ngay khâu bàn giao nhóm lúc này. Trả lời bằng "What..." hoặc "All...".',
          sampleAnswerEn: 'What we need most is one shared checklist—all it takes is five minutes per shift.',
          sampleAnswerVi: 'Điều chúng ta cần nhất là một bảng kiểm dùng chung—tất cả chỉ tốn năm phút mỗi ca.',
          targetSeconds: 8,
        },
        {
          id: 'w365-sd3',
          promptEn: 'A stakeholder claims your team never warned them about the risk, even though you sent two emails. Push back using emphatic "did".',
          promptVi: 'Một bên liên quan nói nhóm bạn chưa từng cảnh báo rủi ro, dù bạn đã gửi hai email. Hãy phản hồi bằng trợ động từ nhấn mạnh "did".',
          sampleAnswerEn: 'Actually, we did warn everyone twice—it was the timing of the freeze that caught us off guard.',
          sampleAnswerVi: 'Thực ra chúng tôi CÓ cảnh báo mọi người hai lần rồi—chính thời điểm đóng băng mới khiến ta bất ngờ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week365-keynote-emphasis-roleplay',
      title: {
        vi: 'Nhập vai: Hỏi đáp sân khấu chính (Keynote Q&A)',
        en: 'Role-Play: High-Stakes Keynote Q&A',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Điều phối viên Julian',
        en: '6-turn keynote Q&A with moderator Julian',
      },
      goal: {
        vi: 'Ứng biến sắc sảo trên sân khấu hỏi đáp bằng câu chẻ, đảo thành phần, câu hỏi tu từ và trợ động từ nhấn mạnh.',
        en: 'Command a live Q&A stage using clefts, fronting, hypophora, and emphatic auxiliaries.',
      },
      intro: {
        vi: 'Bạn vừa kết thúc bài phát biểu về tái thiết kế trải nghiệm khách hàng tại hội nghị thường niên. Điều phối viên Julian bắt đầu chuyển những câu hỏi hóc búa từ khán giả—hãy trả lời thật bản lĩnh và thu hút!',
        en: 'You just wrapped up a keynote on customer experience transformation. Moderator Julian is feeding you pointed audience questions—anchor every answer with Week 365 emphasis.',
      },
      vocab: [
        {
          en: 'move the needle',
          ipa: '/muːv ðə ˈniː.dəl/',
          vi: 'tạo ra thay đổi rõ rệt, tác động thực chất đến kết quả',
          example: 'What truly moved the needle was cutting onboarding from ten steps to three.',
          exampleVi: 'Điều thực sự tạo khác biệt là rút quy trình đón khách từ mười bước xuống còn ba.',
        },
        {
          en: 'on the surface',
          ipa: '/ɑːn ðə ˈsɜːr.fɪs/',
          vi: 'nhìn bề ngoài thì',
          example: 'On the surface, the redesign looked cosmetic; underneath, it transformed trust.',
          exampleVi: 'Nhìn bề ngoài bản thiết kế lại có vẻ chỉ chỉnh giao diện; bên dưới nó đã thay đổi hoàn toàn niềm tin.',
        },
        {
          en: 'non-negotiable',
          ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/',
          vi: 'không thể thương lượng, nguyên tắc bất di bất dịch',
          example: 'Speed we can adjust; user privacy is non-negotiable.',
          exampleVi: 'Tốc độ có thể điều chỉnh; quyền riêng tư người dùng là điều bất di bất dịch.',
        },
        {
          en: 'takeaway',
          ipa: '/ˈteɪk.ə.weɪ/',
          vi: 'bài học cốt lõi, thông điệp đọng lại',
          example: 'If there is one takeaway today, it is that clarity beats cleverness.',
          exampleVi: 'Nếu có một thông điệp đọng lại hôm nay, thì đó là sự rõ ràng luôn thắng sự cầu kỳ.',
        },
      ],
      patterns: [
        {
          en: 'If there is one [takeaway] I’d leave you with, [it is] that what [moves the needle] is clarity—privacy remains [non-negotiable].',
          vi: 'Nếu có một [thông điệp cốt lõi] tôi muốn gửi lại, [đó là] điều thực sự [tạo thay đổi] chính là sự rõ ràng—còn quyền riêng tư vẫn [bất di bất dịch].',
        },
      ],
      pronunciation: [
        {
          sound: 'non-negotiable /ˌnɑːn.nəˈɡoʊ.ʃə.bəl/ · takeaway /ˈteɪk.ə.weɪ/',
          ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl · ˈteɪk.ə.weɪ/',
          tip: {
            vi: 'Nhấn âm GO trong "non-negotiable" (-GO-shuh-buhl) và âm 1 TAKE trong "takeaway".',
            en: 'Stress GO in "non-negotiable" and TAKE in "takeaway".',
          },
          example: 'move the needle · non-negotiable · takeaway',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Great talk! One audience member asks if flashy AI features drove your retention jump.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Actually, it wasn’t flashy AI that moved the needle—it was cutting friction in setup.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Interesting. Critics still worry your team ignored privacy safeguards to move that fast.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We did move fast, yes—but privacy is non-negotiable, and user trust we will never gamble with.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Fair answer. What single takeaway should product leaders bring back tomorrow?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Why do users stay? Because clarity respects their time—all they ask is an effortless first minute.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt hỏi đáp cùng Julian và ghi âm lại câu chốt cuối cùng theo phong cách thuyết trình sân khấu.',
          en: 'Complete all 6 Q&A turns with Julian and record your final takeaway with keynote cadence.',
        },
      ],
      voicePromptEn: 'It wasn’t flashy features that moved the needle; what matters most is clarity, and privacy remains non-negotiable.',
      voicePromptVi: 'Không phải tính năng hào nhoáng tạo ra khác biệt; điều quan trọng nhất là sự rõ ràng, và quyền riêng tư vẫn bất di bất dịch.',
      nextDayTeaser: {
        vi: 'Tuần 366: Checkpoint 33 · Ôn tập Ngữ pháp C1 Tuần 357–365!',
        en: 'Week 366: Checkpoint 33 · C1 Grammar Weeks 357–365 Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên hỏi đáp trực tiếp sau bài thuyết trình chính tại hội nghị sản phẩm cùng điều phối viên Julian.',
          en: 'Live keynote Q&A moderated by Julian following your talk on customer experience.',
        },
        partnerName: 'Julian',
        learnerRole: 'Diễn giả chính (Keynote Speaker)',
        lines: [
          {
            speaker: 'partner',
            en: 'Fascinating keynote! Our first question from the floor: did lower pricing cause your huge retention surge?',
            vi: 'Bài thuyết trình rất cuốn hút! Câu hỏi đầu tiên từ khán giả: phải chăng giảm giá đã tạo ra cú tăng vọt giữ chân khách hàng?',
          },
          {
            speaker: 'learner',
            en: 'Great question—actually, it wasn’t pricing that moved the needle; it was simplifying day-one onboarding.',
            vi: 'Câu hỏi rất hay—thực ra không phải giá cả tạo ra khác biệt; chính việc tối giản khâu đón khách ngày đầu mới là chìa khóa.',
            hint: {
              vi: 'Dùng câu chẻ "it wasn’t... that moved the needle; it was...".',
              en: 'Use an It-cleft correcting the assumption plus "moved the needle".',
            },
          },
          {
            speaker: 'partner',
            en: 'A skeptic in row three asks whether your team even consulted security engineers during that sprint.',
            vi: 'Một người hoài nghi ở hàng ba hỏi liệu nhóm bạn có tham vấn kỹ sư bảo mật trong đợt chạy nước rút đó không.',
          },
          {
            speaker: 'learner',
            en: 'We did consult them from day one—timelines we can bend, but user security we never compromise.',
            vi: 'Chúng tôi CÓ tham vấn họ ngay từ ngày đầu—tiến độ có thể điều chỉnh, nhưng bảo mật người dùng thì tuyệt đối không thỏa hiệp.',
            hint: {
              vi: 'Dùng trợ động từ nhấn mạnh "did" và đảo tân ngữ (Fronting).',
              en: 'Combine emphatic "did" with fronted object contrast.',
            },
          },
          {
            speaker: 'partner',
            en: 'Clear boundary. To close, what should founders prioritize first when auditing their own flow?',
            vi: 'Ranh giới rất rõ ràng. Để khép lại, các nhà sáng lập nên ưu tiên gì trước tiên khi rà soát quy trình của họ?',
          },
          {
            speaker: 'learner',
            en: 'Why do users leave silently? Because of small frictions—what matters most is fixing that first-minute takeaway.',
            vi: 'Vì sao người dùng rời đi trong im lặng? Vì những vướng mắc nhỏ—điều quan trọng nhất là trau chuốt trải nghiệm phút đầu tiên.',
            hint: {
              vi: 'Dùng phép tự hỏi–tự đáp (hypophora) và câu chẻ "what matters most is...".',
              en: 'Use hypophora followed by a Wh-cleft.',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_366 = buildWeekLessons({
  weekNumber: 366,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 33 · Ôn tập Ngữ pháp C1 Tuần 357–365',
  weekTitleEn: 'Checkpoint 33 · C1 Grammar Weeks 357–365 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint33-cohesion-ellipsis-reference',
      title: {
        vi: 'Checkpoint 33 · Ngày 1: Rà soát Mạch liên kết, Tỉnh lược & Thay thế',
        en: 'Checkpoint 33 · Day 1: Cohesion, Ellipsis & Substitution Audit',
      },
      subtitle: {
        vi: 'one/ones, do so, stranded auxiliaries, cohesive economy',
        en: 'Eliminate clunky repetition across multi-sentence explanations',
      },
      goal: {
        vi: 'Kiểm tra và củng cố khả năng dùng tỉnh lược & thay thế tự nhiên trong hệ thống ngữ pháp C1 Tuần 357–365.',
        en: 'Consolidate nominal, verbal, and auxiliary ellipsis for crisp, cohesive C1 speech.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 33! Trong 7 ngày tới, chúng ta hệ thống lại toàn bộ các trụ cột ngữ pháp C1 từ Tuần 357–365: từ liên kết câu, động từ khiếm khuyết sắc thái, giả định–phân từ rút gọn, đến nhượng bộ, câu chẻ và đảo ngữ. Ngày 1 bắt đầu với sức mạnh của sự súc tích.',
        en: 'Welcome to Checkpoint 33! This week synthesizes the C1 grammar toolkit from Weeks 357–365—blending cohesion, nuanced modality, concession, clefts, and inversion into effortless spoken control.',
      },
      vocab: [
        {
          en: 'synthesis',
          ipa: '/ˈsɪn.θə.sɪs/',
          vi: 'sự tổng hợp hài hòa nhiều kỹ năng/cấu trúc',
          example: 'Checkpoint weeks turn isolated rules into an active synthesis you can speak spontaneously.',
          exampleVi: 'Các tuần Checkpoint biến những quy tắc rời rạc thành sự tổng hợp sống động giúp bạn nói tự nhiên.',
        },
        {
          en: 'referent',
          ipa: '/ˈref.ɚ.ənt/',
          vi: 'đối tượng được quy chiếu/thay thế trong câu',
          example: 'Keep your referent clear before substituting a noun with "the former" or "one".',
          exampleVi: 'Hãy giữ đối tượng quy chiếu thật rõ trước khi thay danh từ bằng "the former" hay "one".',
        },
        {
          en: 'redundancy-free',
          ipa: '/rɪˈdʌn.dən.si friː/',
          vi: 'không dư thừa, cô đọng',
          example: 'Auxiliary ellipsis produces redundancy-free answers during rapid board reviews.',
          exampleVi: 'Tỉnh lược trợ động từ tạo ra câu trả lời cô đọng không thừa thãi trong các buổi họp nhanh.',
        },
        {
          en: 'cohesive device',
          ipa: '/koʊˈhiː.sɪv dɪˈvaɪs/',
          vi: 'phương tiện liên kết mạch văn/lời nói',
          example: 'Substitution and ellipsis are subtle cohesive devices that outperform repetitive transitions.',
          exampleVi: 'Thay thế và tỉnh lược là những phương tiện liên kết tinh tế, hiệu quả hơn việc lặp từ nối.',
        },
      ],
      patterns: [
        {
          en: 'We reviewed both drafts—[the latter] was far more [cohesive], and Legal asked us to circulate [the same] version.',
          vi: 'Chúng tôi đã xem cả hai bản nháp—[bản sau] [mạch lạc] hơn hẳn, và pháp chế đề nghị gửi lưu hành đúng bản đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesis /ˈsɪn.θə.sɪs/ · referent /ˈref.ɚ.ənt/',
          ipa: '/ˈsɪn.θə.sɪs · ˈref.ɚ.ənt/',
          tip: {
            vi: 'Giữ âm /θ/ vô thanh ở giữa "synthesis" và nhấn âm 1 REF trong "referent".',
            en: 'Keep /θ/ clean in "synthesis" and stress REF in "referent".',
          },
          example: 'synthesis · referent · cohesive device',
        },
      ],
      audioLines: [
        'Checkpoint 33 brings together nine weeks of advanced C1 grammar so every tool works in concert.',
        'Start by auditing your cohesion: can you replace a repeated verb phrase with "do so" or a stranded auxiliary?',
        'When your referent is unmistakable, substitution trims clutter without sacrificing clarity.',
        'Listen back to your own speech and spot any spot where "one" or "if not" saves four extra words.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tự nói lại bản tóm tắt 30 giây về một dự án trong tuần, cố tình dùng "do so", "the latter" và 1 trợ động từ đứng cuối.',
          en: 'Listen and record a 30-second project update deliberately using "do so", "the latter", and one stranded auxiliary.',
        },
      ],
      voicePromptEn: 'When your referent is unmistakable, "do so" and stranded auxiliaries create redundancy-free cohesion.',
      voicePromptVi: 'Khi đối tượng quy chiếu đã rõ, "do so" và trợ động từ đứng cuối sẽ tạo ra sự liên kết cô đọng không dư thừa.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kiểm tra Nghe hiểu — Động từ khiếm khuyết, Giả định thức & Điều kiện hỗn hợp!',
        en: 'Day 2: Listening Audit on Modals, Subjunctive & Mixed Conditionals!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint33-modality-subjunctive-audit',
      title: {
        vi: 'Checkpoint 33 · Ngày 2: Khiếm khuyết sắc thái, Giả định & Điều kiện hỗn hợp',
        en: 'Checkpoint 33 · Day 2: Modals, Subjunctive & Mixed Conditionals',
      },
      subtitle: {
        vi: 'needn’t have, would rather, were it not for, insist that + bare V',
        en: 'Diagnose hypothetical time shifts and formal stance markers',
      },
      goal: {
        vi: 'Nghe phân biệt chính xác các cấu trúc giả định, điều kiện hỗn hợp ("Were it not for...", "Had we acted...") và khiếm khuyết quá khứ Tuần 357–363.',
        en: 'Audit your listening comprehension across counterfactual conditionals, mandative subjunctives, and modal perfects.',
      },
      intro: {
        vi: 'Ngày 2 rà soát phần ngữ pháp tinh tế nhất trong giao tiếp C1: điều kiện hỗn hợp và đảo ngữ điều kiện (Tuần 357–361) kết hợp động từ khiếm khuyết sắc thái cao (Tuần 363). Nghe kỹ và hoàn thành bài kiểm tra 3 câu để kiểm chứng độ nhạy tai!',
        en: 'Day 2 pairs inverted and mixed conditionals (Weeks 357–361) with nuanced modal perfects (Week 363). Train your ear on subtle time-reference shifts in the 3-item quiz.',
      },
      vocab: [
        {
          en: 'were it not for',
          ipa: '/wɜːr ɪt nɑːt fɔːr/',
          vi: 'nếu không nhờ có / nếu không phải vì (đảo ngữ điều kiện loại 2 trang trọng)',
          example: 'Were it not for automated backups, last night’s crash would cripple operations today.',
          exampleVi: 'Nếu không nhờ sao lưu tự động, sự cố tối qua hẳn đã làm tê liệt vận hành hôm nay.',
        },
        {
          en: 'had it not been for',
          ipa: '/hæd ɪt nɑːt bɪn fɔːr/',
          vi: 'nếu trước đây không có / nếu không nhờ (đảo ngữ điều kiện loại 3/hỗn hợp)',
          example: 'Had it not been for her early audit, we’d still be chasing the wrong bug now.',
          exampleVi: 'Nếu trước đây không nhờ cô ấy kiểm tra sớm, giờ này ta vẫn đang đuổi theo lỗi sai hướng.',
        },
        {
          en: 'insist that',
          ipa: '/ɪnˈsɪst ðæt/',
          vi: 'khăng khăng yêu cầu rằng (theo sau bởi động từ nguyên mẫu giả định)',
          example: 'Regulators insisted that the bank submit a full stress test by noon.',
          exampleVi: 'Cơ quan quản lý yêu cầu ngân hàng phải nộp bài kiểm tra sức chịu đựng đầy đủ trước trưa.',
        },
        {
          en: 'counterfactual',
          ipa: '/ˌkaʊn.t̬ɚˈfæk.tʃu.əl/',
          vi: 'trái với thực tế đã hoặc đang xảy ra (mệnh đề giả định)',
          example: 'Counterfactual phrasing lets leaders explore alternative timelines cleanly.',
          exampleVi: 'Cách diễn đạt giả định trái thực tế giúp lãnh đạo cân nhắc các kịch bản thay thế mạch lạc.',
        },
      ],
      patterns: [
        {
          en: '[Had it not been for] our contingency plan, we [would be] scrambling today—though in hindsight we [needn’t have] panicked.',
          vi: '[Nếu không nhờ] kế hoạch dự phòng trước đó, hôm nay ta [đã phải] xoay xở chật vật—dù nhìn lại thì lẽ ra [cũng chẳng cần] hoảng.',
        },
      ],
      pronunciation: [
        {
          sound: 'counterfactual /ˌkaʊn.t̬ɚˈfæk.tʃu.əl/ · submit /səbˈmɪt/',
          ipa: '/ˌkaʊn.t̬ɚˈfæk.tʃu.əl · səbˈmɪt/',
          tip: {
            vi: 'Đọc "counterfactual" nhấn âm 3 FAC và giữ rõ âm /tʃu/ ở "-tual". Với giả định thức ("that he submit"), không thêm "-s".',
            en: 'Stress FAC in "counterfactual" (/tʃu.əl/) and remember to drop "-s" in mandative subjunctive ("that she submit").',
          },
          example: 'were it not for · counterfactual · submit',
        },
      ],
      audioLines: [
        'Mixed conditionals link a past cause to a present reality, as in "Had we locked the rate, we’d pay less now."',
        'Formal inverted openers like "Were it not for" or "Should anyone object" drop "if" while keeping crisp authority.',
        'Meanwhile, mandative subjunctive—like "We recommended that she stay"—keeps the bare verb after verbs of urgency.',
        'Combine that with "needn’t have" and "would rather" to express time, duty, and regret with zero ambiguity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành 3 câu hỏi kiểm tra và đọc to 2 câu đảo ngữ điều kiện "Were it not for..." và "Had it not been for...".',
          en: 'Listen to the passage, finish the 3-item quiz, and speak one "Were it not for" and one "Had it not been for" sentence.',
        },
      ],
      voicePromptEn: 'Had it not been for the team’s calm contingency plan, we would still be resolving outages today.',
      voicePromptVi: 'Nếu trước đó không nhờ kế hoạch dự phòng bình tĩnh của cả đội, hôm nay chúng ta vẫn đang phải xử lý sự cố.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập Mệnh đề phân từ rút gọn & Nhượng bộ nâng cao (W359–364)!',
        en: 'Day 3: Participle Clauses & Advanced Concession Synthesis!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các quy tắc về điều kiện hỗn hợp, đảo ngữ điều kiện và giả định thức rồi chọn đáp án đúng.',
          en: 'Listen carefully to the C1 grammar checkpoints and pick the accurate option.',
        },
        items: [
          {
            id: 'w366-d2-q1',
            audioText: 'Mixed conditionals link a past cause to a present reality, as in "Had we locked the rate, we’d pay less now."',
            question: {
              vi: 'Câu điều kiện hỗn hợp "Had we locked the rate, we’d pay less now" kết nối hai mốc thời gian nào?',
              en: 'Which two time frames does that mixed conditional connect?',
            },
            options: [
              'A future plan to a past regret',
              'A past hypothetical cause to a present consequence',
              'Two routine habits in the present',
              'A past action to an earlier past event',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Had we locked" giả định nguyên nhân quá khứ, còn "we’d pay less now" chỉ hệ quả ở hiện tại.',
              en: 'It links a counterfactual past action ("Had we locked") to a present result ("now").',
            },
          },
          {
            id: 'w366-d2-q2',
            audioText: 'Formal inverted openers like "Were it not for" or "Should anyone object" drop "if" while keeping crisp authority.',
            question: {
              vi: 'Khi đảo ngữ với "Were it not for" hoặc "Should anyone object", từ nào được lược bỏ?',
              en: 'Which word is omitted in formal inverted conditionals like "Were it not for..."?',
            },
            options: [
              'If',
              'Not',
              'Would',
              'Should',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đảo trợ động từ ("Were", "Had", "Should") lên đầu câu giúp lược bỏ "if" và tăng tính trang trọng.',
              en: 'Inversion replaces "if" with a fronted auxiliary ("Were", "Had", "Should").',
            },
          },
          {
            id: 'w366-d2-q3',
            audioText: 'Meanwhile, mandative subjunctive—like "We recommended that she stay"—keeps the bare verb after verbs of urgency.',
            question: {
              vi: 'Trong câu giả định trang trọng ("We recommended that she stay"), động từ sau chủ ngữ ở dạng nào?',
              en: 'Which verb form follows the subject in a mandative subjunctive clause?',
            },
            options: [
              'Third-person singular with "-s"',
              'Past continuous tense',
              'The bare base verb without "-s"',
              'A passive modal with "might"',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Giả định thức dùng động từ nguyên mẫu không chia ("stay", "submit", "be") bất kể chủ ngữ ngôi thứ ba.',
              en: 'The mandative subjunctive uses the bare base form ("stay", "be") regardless of subject.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint33-concession-complex-clauses',
      title: {
        vi: 'Checkpoint 33 · Ngày 3: Mệnh đề phân từ & Nhượng bộ nâng cao',
        en: 'Checkpoint 33 · Day 3: Participle Clauses & Advanced Concession',
      },
      subtitle: {
        vi: 'having weighed, albeit, much as, notwithstanding',
        en: 'Pack cause, sequence, and concession into lean C1 sentences',
      },
      goal: {
        vi: 'Kết hợp mệnh đề phân từ rút gọn ("Having weighed the risks...") với các cấu trúc nhượng bộ Tuần 364 mà không mắc lỗi lệch chủ ngữ (dangling participle).',
        en: 'Pair participle clauses with Week 364 concessive structures while avoiding dangling participles.',
      },
      intro: {
        vi: 'Mệnh đề phân từ ("Having reviewed...", "Faced with...") giúp nén nguyên nhân và trình tự thời gian rất gọn. Khi ghép cùng "albeit", "notwithstanding" hay "even so", câu nói của bạn đạt độ nén thông tin chuẩn C1—chỉ cần nhớ hai vế phải cùng chủ ngữ!',
        en: 'Participle clauses compress sequence and cause, while Week 364 concessions balance competing realities. Today you fuse both cleanly—watching out for subject alignment.',
      },
      vocab: [
        {
          en: 'having weighed',
          ipa: '/ˈhæv.ɪŋ weɪd/',
          vi: 'sau khi đã cân nhắc kỹ (phân từ hoàn thành chỉ hành động xảy ra trước)',
          example: 'Having weighed every caveat, the committee backed the phased plan, albeit cautiously.',
          exampleVi: 'Sau khi cân nhắc mọi lưu ý, ủy ban đã ủng hộ kế hoạch theo giai đoạn, dẫu vẫn thận trọng.',
        },
        {
          en: 'faced with',
          ipa: '/feɪst wɪð/',
          vi: 'khi đứng trước / đối mặt với (phân từ quá khứ mang nghĩa bị động/tình thế)',
          example: 'Faced with shrinking margins, they prioritized retention over rapid expansion.',
          exampleVi: 'Đối mặt với biên lợi nhuận thu hẹp, họ ưu tiên giữ chân khách hàng hơn mở rộng ồ ạt.',
        },
        {
          en: 'dangling participle',
          ipa: '/ˈdæŋ.ɡlɪŋ ˈpɑːr.t̬ə.sɪ.pəl/',
          vi: 'lỗi phân từ lơ lửng (chủ ngữ vế sau không khớp với hành động ở cụm phân từ đầu câu)',
          example: 'Saying "Walking into the lobby, the banner caught my eye" creates a dangling participle.',
          exampleVi: 'Nói "Walking into the lobby, the banner caught my eye" tạo ra lỗi phân từ lơ lửng (tấm băng rôn không tự đi vào sảnh được).',
        },
        {
          en: 'unanimous',
          ipa: '/juːˈnæn.ə.məs/',
          vi: 'nhất trí hoàn toàn, đồng thuận 100%',
          example: 'Granted, the debate ran late; even so, the final vote was unanimous.',
          exampleVi: 'Công nhận cuộc tranh luận kéo dài muộn; dẫu vậy, lá phiếu cuối cùng vẫn nhất trí tuyệt đối.',
        },
      ],
      patterns: [
        {
          en: '[Having weighed] the vendor risks, the board approved the contract—[albeit] with strict quarterly milestones.',
          vi: '[Sau khi đã cân nhắc] rủi ro nhà cung cấp, hội đồng thông qua hợp đồng—[dẫu] kèm các cột mốc kiểm tra theo quý chặt chẽ.',
        },
      ],
      pronunciation: [
        {
          sound: 'unanimous /juːˈnæn.ə.məs/ · weighed /weɪd/',
          ipa: '/juːˈnæn.ə.məs · weɪd/',
          tip: {
            vi: 'Nhấn âm 2 NAN trong "unanimous" (yoo-NAN-uh-muhs) và phát âm "weighed" giống hệt "wade" (/weɪd/).',
            en: 'Stress NAN in "unanimous" (yoo-NAN-uh-muhs) and pronounce "weighed" /weɪd/.',
          },
          example: 'having weighed · faced with · unanimous',
        },
      ],
      audioLines: [
        'A perfect participle like "Having analyzed the logs" signals an action completed before the main clause.',
        'Always verify that the noun right after the comma is the true agent of that opening participle.',
        'Pairing "Faced with tight constraints" with "albeit" or "even so" builds dense, readable executive prose.',
        'Keep one main focus per sentence so density never turns into confusion.',
      ],
      missionSteps: [
        {
          vi: 'Sửa câu lỗi phân từ lơ lửng "Having checked the figures, the forecast looked solid" thành câu đúng chủ ngữ và thêm vế "albeit...".',
          en: 'Fix the dangling participle "Having checked the figures, the forecast looked solid" and add an "albeit..." qualifier.',
        },
      ],
      voicePromptEn: 'Having weighed the client’s objections, we kept the core rollout intact, albeit on a gentler timeline.',
      voicePromptVi: 'Sau khi cân nhắc các phản biện của khách hàng, chúng tôi giữ nguyên cốt lõi đợt triển khai, dẫu theo lộ trình êm hơn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập Câu chẻ, Đảo tân ngữ & Đảo ngữ phủ định (Never have I / Not only did)!',
        en: 'Day 4: Clefts, Fronting & Negative Inversion Review!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint33-clefts-fronting-inversion',
      title: {
        vi: 'Checkpoint 33 · Ngày 4: Câu chẻ, Đảo tân ngữ & Đảo ngữ phủ định',
        en: 'Checkpoint 33 · Day 4: Clefts, Fronting & Negative Inversion',
      },
      subtitle: {
        vi: 'not only did, rarely have we, it was X that, fronting',
        en: 'Distinguish fronting from inversion that flips auxiliary and subject',
      },
      goal: {
        vi: 'Phân biệt chính xác khi nào đảo thành phần KHÔNG đảo trợ động từ ("That risk we cannot take") và khi nào BẮT BUỘC đảo trợ động từ ("Not only did we...", "Seldom have I...").',
        en: 'Contrast object fronting (no auxiliary flip) with negative-adverbial inversion (auxiliary before subject).',
      },
      intro: {
        vi: 'Một điểm rất dễ nhầm ở trình độ C1: khi đưa tân ngữ thường lên đầu ("That proposal, I liked"), chủ ngữ vẫn đứng trước động từ. Nhưng khi mở đầu bằng cụm phủ định hoặc giới hạn ("Not only...", "Seldom...", "Under no circumstances..."), ta BẮT BUỘC phải đảo trợ động từ lên trước chủ ngữ!',
        en: 'Object fronting keeps normal subject–verb order ("That mistake, we fixed"), whereas negative or restrictive openers ("Rarely", "Not until", "Only then") trigger auxiliary–subject inversion.',
      },
      vocab: [
        {
          en: 'under no circumstances',
          ipa: '/ˈʌn.dɚ noʊ ˈsɜːr.kəm.stæn.sɪz/',
          vi: 'dù trong bất kỳ hoàn cảnh nào cũng không (kích hoạt đảo ngữ ngay sau đó)',
          example: 'Under no circumstances should unverified keys be pushed to a public repo.',
          exampleVi: 'Trong bất kỳ hoàn cảnh nào cũng không được đẩy khóa chưa xác thực lên kho công khai.',
        },
        {
          en: 'not until',
          ipa: '/nɑːt ʌnˈtɪl/',
          vi: 'mãi cho đến khi... thì mới (đảo ngữ nằm ở mệnh đề CHÍNH phía sau)',
          example: 'Not until the final audit did we spot the silent billing discrepancy.',
          exampleVi: 'Mãi cho đến kỳ kiểm toán cuối cùng, chúng tôi mới phát hiện ra sai lệch hóa đơn âm thầm.',
        },
        {
          en: 'rarely have we',
          ipa: '/ˈrer.li hæv wiː/',
          vi: 'hiếm khi nào chúng tôi từng...',
          example: 'Rarely have we seen onboarding adoption climb so sharply in week one.',
          exampleVi: 'Hiếm khi nào chúng tôi thấy tỷ lệ tiếp nhận tăng vọt ngay trong tuần đầu như vậy.',
        },
        {
          en: 'discrepancy',
          ipa: '/dɪˈskrep.ən.si/',
          vi: 'sự chênh lệch, bất nhất giữa hai số liệu/tài liệu',
          example: 'It was a minor rounding discrepancy that triggered the entire review.',
          exampleVi: 'Chính một sai lệch làm tròn nhỏ đã kích hoạt toàn bộ đợt rà soát.',
        },
      ],
      patterns: [
        {
          en: '[Not until] we ran user sessions [did we realize] that [what blocked sign-ups] was the second screen.',
          vi: '[Mãi đến khi] tổ chức các buổi thử nghiệm người dùng, [chúng tôi mới nhận ra] rằng [điều cản trở đăng ký] là màn hình thứ hai.',
          note: {
            vi: 'Với "Not until..." và "Only after...", đảo ngữ KHÔNG xảy ra ở vế phụ ngay sau nó mà xảy ra ở mệnh đề chính phía sau.',
            en: 'With "Not until..." and "Only after...", inversion occurs in the main clause, not inside the time clause.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'discrepancy /dɪˈskrep.ən.si/ · circumstances /ˈsɜːr.kəm.stæn.sɪz/',
          ipa: '/dɪˈskrep.ən.si · ˈsɜːr.kəm.stæn.sɪz/',
          tip: {
            vi: 'Nhấn âm 2 CREP trong "discrepancy" và âm 1 CIR trong "circumstances".',
            en: 'Stress CREP in "discrepancy" and CIR in "circumstances".',
          },
          example: 'under no circumstances · not until · discrepancy',
        },
      ],
      audioLines: [
        'Negative inversion adds unmistakable gravity: "Seldom have market conditions shifted this rapidly."',
        'Watch the delayed inversion trap: in "Not until May did sales recover," "did" waits for the main clause.',
        'Compare that with object fronting—"That rumor I can dismiss immediately"—where subject "I" stays before "can."',
        'Reserve negative inversion for key turning points so it always commands attention.',
      ],
      missionSteps: [
        {
          vi: 'Đặt 1 câu dùng "Not until..." (chú ý đảo ngữ ở vế chính) và 1 câu dùng "Under no circumstances..." cho quy tắc công việc.',
          en: 'Speak one "Not until..." sentence with delayed main-clause inversion and one "Under no circumstances..." workplace rule.',
        },
      ],
      voicePromptEn: 'Not until the final review did we spot the discrepancy; under no circumstances should we ship unverified data.',
      voicePromptVi: 'Mãi đến buổi rà soát cuối chúng tôi mới phát hiện sự chênh lệch; trong mọi hoàn cảnh tuyệt đối không xuất dữ liệu chưa kiểm chứng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp toàn diện Ngữ pháp C1 Tuần 357–365 trong một bài nói mạch lạc!',
        en: 'Day 5: Full C1 Grammar Synthesis across Weeks 357–365!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint33-c1-grammar-synthesis',
      title: {
        vi: 'Checkpoint 33 · Ngày 5: Tổng hòa Ngữ pháp C1 trong diễn ngôn thực tế',
        en: 'Checkpoint 33 · Day 5: Integrated C1 Grammar Synthesis',
      },
      subtitle: {
        vi: 'economy, stance, concession, emphasis in one unified flow',
        en: 'Combine Weeks 357–365 seamlessly in a 90-second talk',
      },
      goal: {
        vi: 'Phối hợp nhịp nhàng cả 4 trụ cột ngữ pháp (Tỉnh lược, Khiếm khuyết, Nhượng bộ, Nhấn mạnh/Đảo ngữ) trong một phần trình bày 90 giây tự nhiên.',
        en: 'Blend cohesion, nuanced modality, concession, and focus structures naturally in a 90-second speech.',
      },
      intro: {
        vi: 'Ngữ pháp C1 thực thụ không phải là nhồi nhét mọi cấu trúc vào một câu, mà là chọn đúng công cụ cho đúng mục đích: tỉnh lược để gọn, khiếm khuyết để khéo, nhượng bộ để công bằng, và câu chẻ/đảo ngữ để chốt ý.',
        en: 'True C1 mastery is orchestration, not cramming: ellipsis keeps flow tight, modals keep tone diplomatic, concessions build trust, and clefts or inversion anchor your close.',
      },
      vocab: [
        {
          en: 'orchestrate',
          ipa: '/ˈɔːr.kə.streɪt/',
          vi: 'phối hợp nhịp nhàng nhiều yếu tố thành một tổng thể',
          example: 'Great speakers orchestrate concession and emphasis so their arguments flow naturally.',
          exampleVi: 'Diễn giả giỏi biết phối hợp nhượng bộ và nhấn mạnh để lập luận tuôn chảy tự nhiên.',
        },
        {
          en: 'calibrate tone',
          ipa: '/ˈkæl.ə.breɪt toʊn/',
          vi: 'cân chỉnh sắc thái giọng điệu cho vừa vặn ngữ cảnh',
          example: 'Modal verbs help you calibrate tone before delivering unwelcome news.',
          exampleVi: 'Động từ khiếm khuyết giúp bạn cân chỉnh giọng điệu trước khi báo tin không vui.',
        },
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.t̬əl/',
          vi: 'mang tính bước ngoặt, then chốt',
          example: 'Save inversion for the pivotal insight you want executives to quote afterward.',
          exampleVi: 'Hãy dành đảo ngữ cho nhận định bước ngoặt mà bạn muốn lãnh đạo trích dẫn lại sau buổi họp.',
        },
        {
          en: 'unforced',
          ipa: '/ʌnˈfɔːrst/',
          vi: 'tự nhiên, không gượng gạo lên gân',
          example: 'When grammar becomes automatic, even formal structures sound completely unforced.',
          exampleVi: 'Khi ngữ pháp thành phản xạ, ngay cả cấu trúc trang trọng cũng nghe hoàn toàn tự nhiên.',
        },
      ],
      patterns: [
        {
          en: '[Much as] we hoped to launch sooner, [what proved pivotal] was testing thoroughly—[had we rushed], we would [now] be patching bugs.',
          vi: '[Dù] ta rất mong ra mắt sớm hơn, [điều mang tính bước ngoặt] là kiểm thử kỹ—[nếu ta vội], thì [hiện tại] đã phải vá lỗi rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'orchestrate /ˈɔːr.kə.streɪt/ · pivotal /ˈpɪv.ə.t̬əl/',
          ipa: '/ˈɔːr.kə.streɪt · ˈpɪv.ə.t̬əl/',
          tip: {
            vi: 'Nhấn âm 1 OR trong "orchestrate" và âm 1 PIV trong "pivotal" (PIV-uh-tuhl).',
            en: 'Stress OR in "orchestrate" and PIV in "pivotal" (PIV-uh-tuhl).',
          },
          example: 'orchestrate · calibrate tone · pivotal',
        },
      ],
      audioLines: [
        'Listen to how four C1 tools cooperate in one brief executive update.',
        '"Much as we welcomed rapid growth, what slowed support down was outdated tooling—albeit briefly."',
        '"Had we postponed that fix, we’d still be firefighting today; as it stands, we needn’t have worried."',
        'Notice that each structure plays a distinct role, leaving the delivery crisp and unforced.',
      ],
      missionSteps: [
        {
          vi: 'Nói liền mạch 60–90 giây tổng kết một bài học từ thất bại trong công việc/học tập, dùng đủ 4 nhóm cấu trúc C1.',
          en: 'Record a 60–90 second talk on a lesson learned from a setback, weaving all four C1 grammar pillars.',
        },
      ],
      voicePromptEn: 'To calibrate tone and stay unforced, orchestrate concession before landing your pivotal takeaway with a cleft.',
      voicePromptVi: 'Để cân chỉnh giọng điệu tự nhiên không gượng ép, hãy phối hợp nhượng bộ trước khi chốt ý then chốt bằng câu chẻ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Checkpoint 33 Speed Drill — Biến đổi ngữ pháp C1 cấp tốc trong 8 giây!',
        en: 'Day 6: Checkpoint 33 Speed Drill — Rapid C1 Grammar Transformations!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week366-checkpoint33-speed-drill',
      title: {
        vi: 'Checkpoint 33 · Ngày 6: Speed Drill Biến đổi Ngữ pháp C1',
        en: 'Checkpoint 33 · Day 6: C1 Grammar Speed Drill',
      },
      subtitle: {
        vi: 'Kiểm tra phản xạ 8 giây trên toàn bộ cấu trúc Tuần 357–365',
        en: '8-second transformations across ellipsis, modals, concession & inversion',
      },
      goal: {
        vi: 'Thực hiện chuẩn xác các phép chuyển đổi ngữ pháp C1 (câu chẻ, đảo ngữ, khiếm khuyết, nhượng bộ) dưới áp lực thời gian 8 giây.',
        en: 'Execute rapid C1 structural transformations cleanly within 8 seconds per prompt.',
      },
      intro: {
        vi: 'Bài kiểm tra tốc độ Checkpoint 33! Ba tình huống dưới đây thử thách trực tiếp phản xạ ngữ pháp từ Tuần 357–365. Bật câu chuẩn xác ngay trong 8 giây!',
        en: 'Time for your Checkpoint 33 Speed Drill! These three prompts test your live command of Weeks 357–365 grammar under an 8-second timer.',
      },
      vocab: [
        {
          en: 'automaticity',
          ipa: '/ˌɔː.t̬ə.məˈtɪs.ə.t̬i/',
          vi: 'tính tự động hóa, phản xạ không cần nghĩ từng quy tắc',
          example: 'Timed drills build grammatical automaticity when you speak under pressure.',
          exampleVi: 'Bài luyện bấm giờ xây dựng phản xạ ngữ pháp tự động khi bạn nói dưới áp lực.',
        },
        {
          en: 'precision',
          ipa: '/prɪˈsɪʒ.ən/',
          vi: 'độ chuẩn xác cao',
          example: 'C1 fluency pairs speed with grammatical precision.',
          exampleVi: 'Sự trôi chảy C1 kết hợp tốc độ cùng độ chuẩn xác ngữ pháp.',
        },
        {
          en: 'recast',
          ipa: '/ˌriːˈkæst/',
          vi: 'chuyển dạng, viết/nói lại theo cấu trúc mới',
          example: 'Practice recasting plain B2 sentences into clefts or inverted conditionals.',
          exampleVi: 'Hãy luyện chuyển các câu B2 thông thường thành câu chẻ hoặc điều kiện đảo ngữ.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'cột mốc đánh giá chuẩn mực',
          example: 'Checkpoint 33 serves as your grammar benchmark before the final C1 modules.',
          exampleVi: 'Checkpoint 33 đóng vai trò cột mốc chuẩn ngữ pháp trước các học phần cuối của chặng C1.',
        },
      ],
      patterns: [
        {
          en: 'The goal of a timed [recast] is balancing speed with [precision] until C1 patterns reach [automaticity].',
          vi: 'Mục tiêu của bài [chuyển dạng] bấm giờ là cân bằng tốc độ với [độ chuẩn xác] cho đến khi mẫu câu C1 đạt [tính tự động].',
        },
      ],
      pronunciation: [
        {
          sound: 'precision /prɪˈsɪʒ.ən/ · automaticity /ˌɔː.t̬ə.məˈtɪs.ə.t̬i/',
          ipa: '/prɪˈsɪʒ.ən · ˌɔː.t̬ə.məˈtɪs.ə.t̬i/',
          tip: {
            vi: 'Dùng âm /ʒ/ trong "precision" (pri-SIZH-uhn) và nhấn âm 4 TIS trong "automaticity".',
            en: 'Use /ʒ/ in "precision" (pri-SIZH-uhn) and stress TIS in "automaticity".',
          },
          example: 'automaticity · precision · benchmark',
        },
      ],
      audioLines: [
        'Speed drills verify whether a grammar rule lives only on paper or on the tip of your tongue.',
        'Listen carefully for the target cue in each prompt: mixed conditional, concession, or focus inversion.',
        'Do not rush your articulation—clear phrasing beats mumbled speed every time.',
        'Take a breath and complete all three transformations in eight seconds each.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và kiểm tra lại xem đã đúng trợ động từ/thì chưa.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each and self-verify verb tenses and auxiliaries.',
        },
      ],
      voicePromptEn: 'Timed recasts build automaticity so your C1 grammar stays both swift and unforced under pressure.',
      voicePromptVi: 'Các bài chuyển dạng bấm giờ tạo nên phản xạ tự động để ngữ pháp C1 của bạn vừa nhanh nhạy vừa tự nhiên khi chịu áp lực.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng phản biện tốt nghiệp Checkpoint 33 cùng Giám khảo Dr. Sterling!',
        en: 'Day 7: Checkpoint 33 Executive Panel Defense with Dr. Sterling!',
      },
      speedDrill: [
        {
          id: 'w366-sd1',
          promptEn: 'Recast using "Had it not been for...": "We hired a local advisor last year, so we aren’t struggling with compliance now."',
          promptVi: 'Chuyển sang "Had it not been for...": "Năm ngoái ta thuê cố vấn địa phương, nên giờ không chật vật với tuân thủ."',
          sampleAnswerEn: 'Had it not been for hiring a local advisor last year, we would be struggling with compliance now.',
          sampleAnswerVi: 'Nếu năm ngoái không nhờ thuê cố vấn địa phương, giờ này ta đã phải chật vật với tuân thủ rồi.',
          targetSeconds: 8,
        },
        {
          id: 'w366-sd2',
          promptEn: 'You prepared a long appendix nobody opened because the client approved early. Respond using "needn’t have" and "albeit".',
          promptVi: 'Bạn soạn phụ lục dài nhưng chẳng ai mở vì khách hàng đã duyệt sớm. Phản hồi bằng "needn’t have" và "albeit".',
          sampleAnswerEn: 'In hindsight I needn’t have drafted that appendix, albeit it felt reassuring to have ready.',
          sampleAnswerVi: 'Nhìn lại thì lẽ ra mình không cần soạn phần phụ lục đó, dẫu có sẵn cũng thấy yên tâm hơn.',
          targetSeconds: 8,
        },
        {
          id: 'w366-sd3',
          promptEn: 'Emphasize that we only spotted the bug after running a live simulation. Start with "Not until...".',
          promptVi: 'Nhấn mạnh rằng mãi sau khi chạy mô phỏng trực tiếp ta mới phát hiện ra lỗi. Bắt đầu bằng "Not until...".',
          sampleAnswerEn: 'Not until we ran a live simulation did we spot the bug—and what fixed it was one index change.',
          sampleAnswerVi: 'Mãi đến khi chạy mô phỏng trực tiếp chúng tôi mới phát hiện lỗi—và thứ sửa được nó chỉ là một thay đổi chỉ mục.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week366-checkpoint33-panel-roleplay',
      title: {
        vi: 'Checkpoint 33 · Ngày 7: Bảo vệ đề án trước Hội đồng đánh giá',
        en: 'Checkpoint 33 · Day 7: Executive Panel Grammar Defense',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Chủ tịch Hội đồng Dr. Sterling',
        en: '6-turn panel defense with Chair Dr. Sterling',
      },
      goal: {
        vi: 'Vượt qua phiên chất vấn tổng hợp Checkpoint 33 bằng sự kết hợp nhuần nhuyễn giữa tỉnh lược, khiếm khuyết, nhượng bộ và nhấn mạnh C1.',
        en: 'Navigate a rigorous C1 panel defense integrating ellipsis, modals, conditionals, concession, and clefts.',
      },
      intro: {
        vi: 'Chào mừng đến buổi bảo vệ tổng kết Checkpoint 33 cùng Tiến sĩ Sterling! Đây là bài sát hạch thực chiến cho toàn bộ ngữ pháp C1 Tuần 357–365: hãy trả lời dứt khoát, công tâm và tinh tế từng câu chữ.',
        en: 'Welcome to your Checkpoint 33 capstone defense with Dr. Sterling! Combine every grammar pillar from Weeks 357–365 to defend your team’s quarterly transformation plan.',
      },
      vocab: [
        {
          en: 'robust',
          ipa: '/roʊˈbʌst/',
          vi: 'vững chắc, chịu tải tốt trước biến động',
          example: 'Our governance framework proved robust, regional volatility notwithstanding.',
          exampleVi: 'Khung quản trị của chúng tôi chứng minh độ vững vàng, bất chấp biến động khu vực.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy, suy rộng xu hướng từ dữ liệu hiện có',
          example: 'Tempting though it may be to extrapolate from week one, we need a larger sample.',
          exampleVi: 'Dù việc suy rộng từ dữ liệu tuần một rất hấp dẫn, ta vẫn cần mẫu lớn hơn.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình rõ ràng',
          example: 'What anchors cross-functional speed is clear accountability.',
          exampleVi: 'Điều neo giữ tốc độ phối hợp liên phòng ban chính là trách nhiệm giải trình rõ ràng.',
        },
        {
          en: 'vindicate',
          ipa: '/ˈvɪn.dɪ.keɪt/',
          vi: 'chứng minh là đúng đắn sau khi từng bị nghi ngờ',
          example: 'Q4 outcomes completely vindicated our decision to slow down and test thoroughly.',
          exampleVi: 'Kết quả Q4 đã chứng minh hoàn toàn sự đúng đắn của quyết định đi chậm lại để kiểm thử kỹ.',
        },
      ],
      patterns: [
        {
          en: 'Had we not [vindicated] that choice with [robust] data, [rarely would] the panel have backed expanding it.',
          vi: 'Nếu chúng ta không [chứng minh] lựa chọn đó bằng dữ liệu [vững chắc], [hiếm khi nào] hội đồng lại ủng hộ mở rộng nó.',
        },
      ],
      pronunciation: [
        {
          sound: 'extrapolate /ɪkˈstræp.ə.leɪt/ · vindicate /ˈvɪn.dɪ.keɪt/',
          ipa: '/ɪkˈstræp.ə.leɪt · ˈvɪn.dɪ.keɪt/',
          tip: {
            vi: 'Nhấn âm 2 STRAP trong "extrapolate" và âm 1 VIN trong "vindicate".',
            en: 'Stress STRAP in "extrapolate" and VIN in "vindicate".',
          },
          example: 'robust · extrapolate · vindicate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Sterling',
          text: 'Your pilot cut costs by twelve percent—did your team sacrifice service quality to do so?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'No, we didn’t—it was automation, not staffing cuts, that delivered those savings.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Sterling',
          text: 'Still, twelve percent over six weeks looks narrow. Isn’t it risky to extrapolate so early?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Tempting though it is to extrapolate fast, we’d rather run a second validation cycle first.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Sterling',
          text: 'Fair prudence. Looking back, what would have happened without your mid-sprint audit?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Had it not been for that audit, we would still be debugging billing errors—it truly vindicated accountability.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt chất vấn cùng Dr. Sterling và tự đánh giá năng lực Checkpoint 33 trước khi bước sang Tuần 367.',
          en: 'Complete all 6 turns with Dr. Sterling and self-rate your Checkpoint 33 command before advancing to Week 367.',
        },
      ],
      voicePromptEn: 'Had it not been for clear accountability, those savings would have vanished; thankfully, Q4 results vindicated our approach.',
      voicePromptVi: 'Nếu không nhờ trách nhiệm giải trình rõ ràng, khoản tiết kiệm đó hẳn đã tan biến; may mắn là kết quả Q4 đã chứng minh hướng đi của ta đúng đắn.',
      nextDayTeaser: {
        vi: 'Tuần 367: Mở đầu chặng tiếp theo — Phong cách diễn thuyết & Hùng biện C1!',
        en: 'Week 367: Advancing into C1 Rhetoric, Framing & Executive Storytelling!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên bảo vệ tổng kết Checkpoint 33 trước Chủ tịch Hội đồng Dr. Sterling bằng ngữ pháp C1 tổng hợp.',
          en: 'Checkpoint 33 capstone defense before Panel Chair Dr. Sterling using integrated C1 grammar.',
        },
        partnerName: 'Dr. Sterling',
        learnerRole: 'Trưởng đề án chuyển đổi (Transformation Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to the panel. Your rollout trimmed overhead by twelve percent—did you trim customer support to do so?',
            vi: 'Chào mừng đến hội đồng. Đợt triển khai của bạn giảm 12% chi phí vận hành—các bạn có cắt giảm hỗ trợ khách hàng để làm vậy không?',
          },
          {
            speaker: 'learner',
            en: 'No, we didn’t—it wasn’t support cuts that trimmed overhead; it was automating repetitive ticket routing.',
            vi: 'Không ạ—không phải cắt giảm hỗ trợ đã giảm chi phí; chính việc tự động hóa phân luồng phiếu lặp lại mới làm được điều đó.',
            hint: {
              vi: 'Dùng trợ động từ tỉnh lược ("we didn’t") và câu chẻ "it wasn’t...; it was...".',
              en: 'Combine auxiliary ellipsis ("we didn’t") with a corrective It-cleft.',
            },
          },
          {
            speaker: 'partner',
            en: 'Noted. Even so, six weeks is brief—wouldn’t you agree it’s premature to extrapolate company-wide results?',
            vi: 'Ghi nhận. Dẫu vậy, sáu tuần vẫn hơi ngắn—bạn có đồng ý là hơi vội nếu suy rộng kết quả cho toàn công ty không?',
          },
          {
            speaker: 'learner',
            en: 'Much as the early curve excites us, extrapolating too fast remains untenable; I’d rather we validated Q2 first.',
            vi: 'Dù đường cong ban đầu rất đáng khích lệ, suy rộng quá nhanh vẫn không vững; tôi muốn ta kiểm chứng xong Q2 trước.',
            hint: {
              vi: 'Dùng "Much as" và "I’d rather we + V2".',
              en: 'Combine "Much as" with "I’d rather we validated...".',
            },
          },
          {
            speaker: 'partner',
            en: 'Prudent stance. Looking at the rough launch week, what saved the pilot from derailing?',
            vi: 'Lập trường thận trọng đấy. Nhìn lại tuần ra mắt trắc trở, điều gì đã cứu chương trình thử nghiệm khỏi trật bánh?',
          },
          {
            speaker: 'learner',
            en: 'Had it not been for our pre-launch audit, we’d be firefighting now—what vindicated us was robust accountability, albeit tested under pressure.',
            vi: 'Nếu không nhờ đợt kiểm tra trước ra mắt, giờ ta đã phải chữa cháy rồi—điều chứng minh ta đúng chính là trách nhiệm giải trình vững chắc, dẫu đã bị thử thách dưới áp lực.',
            hint: {
              vi: 'Kết hợp "Had it not been for...", Wh-cleft ("what vindicated us was...") và "albeit".',
              en: 'Fuse a mixed inverted conditional, Wh-cleft, and "albeit".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_362_TO_366: LessonDay[] = [
  ...WEEK_362,
  ...WEEK_363,
  ...WEEK_364,
  ...WEEK_365,
  ...WEEK_366,
];
