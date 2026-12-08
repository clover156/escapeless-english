import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_97 = buildWeekLessons({
  weekNumber: 97,
  level: 'Level A2→B1',
  weekTitleVi: 'Trình bày quan điểm có cấu trúc: First of all, Furthermore…',
  weekTitleEn: 'Structuring Opinions: First of all, Furthermore…',
  days: [
    {
      dayNumber: 1,
      slug: 'opinion-openers-and-framing',
      title: { vi: 'Mở đầu quan điểm rõ ràng & tự tin', en: 'Opening & Framing Your Opinion' },
      subtitle: { vi: 'In my opinion, From my perspective, Personally, I believe…', en: 'State your stance clearly before giving reasons' },
      goal: {
        vi: 'Mở đầu quan điểm cá nhân tự nhiên, tránh lặp mãi "I think" trong mọi câu.',
        en: 'Introduce your viewpoint naturally without overusing "I think".',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 2 của chặng A2→B1! Ở trình độ B1, người nghe đánh giá cao việc bạn nêu rõ lập trường ngay câu đầu bằng các cụm như "From my perspective" hoặc "Personally, I believe…" trước khi giải thích.',
        en: 'Welcome to Module 2 of Level A2→B1! At B1, listeners appreciate a clear stance upfront using phrases like "From my perspective" or "Personally, I believe…" before you explain why.',
      },
      vocab: [
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, quan điểm', example: 'From my perspective, flexible hours boost productivity.', exampleVi: 'Theo góc nhìn của tôi, giờ làm việc linh hoạt giúp tăng năng suất.' },
        { en: 'personally', ipa: '/ˈpɝː.sən.əl.i/', vi: 'cá nhân tôi thì', example: 'Personally, I prefer working in small teams.', exampleVi: 'Cá nhân tôi thích làm việc trong nhóm nhỏ hơn.' },
        { en: 'convinced', ipa: '/kənˈvɪnst/', vi: 'tin chắc, bị thuyết phục', example: 'I am convinced that regular feedback helps everyone grow.', exampleVi: 'Tôi tin chắc rằng phản hồi thường xuyên giúp mọi người tiến bộ.' },
        { en: 'stance', ipa: '/stæns/', vi: 'lập trường', example: 'She took a clear stance on the new policy.', exampleVi: 'Cô ấy giữ lập trường rõ ràng về chính sách mới.' },
        { en: 'tend to', ipa: '/tend tuː/', vi: 'có xu hướng', example: 'I tend to agree with the second proposal.', exampleVi: 'Tôi có xu hướng đồng ý với đề xuất thứ hai.' },
        { en: 'worthwhile', ipa: '/ˌwɝːθˈwaɪl/', vi: 'đáng giá, xứng đáng', example: 'Learning a second language is definitely worthwhile.', exampleVi: 'Học thêm một ngôn ngữ chắc chắn là điều rất đáng giá.' },
      ],
      patterns: [
        {
          en: 'From my perspective, [topic] is [worthwhile / essential] because [reason].',
          vi: 'Theo góc nhìn của tôi, [chủ đề] rất [đáng giá / thiết yếu] vì [lý do].',
          note: { vi: 'Dùng "From my perspective" khi muốn nghe chín chắn và khách quan hơn "I think".', en: 'Use "From my perspective" to sound more thoughtful and professional than "I think".' },
        },
        {
          en: 'Personally, I believe that [clause].',
          vi: 'Cá nhân tôi tin rằng [mệnh đề].',
        },
        {
          en: 'I tend to think that [clause].',
          vi: 'Tôi có xu hướng cho rằng [mệnh đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective /pɚˈspek.tɪv/',
          ipa: '/pɚˈspek.tɪv/',
          tip: { vi: 'Nhấn âm tiết thứ hai "-SPEK-", âm đầu /pɚ/ đọc nhẹ và lướt.', en: 'Stress the second syllable "-SPEK-" and keep the first syllable /pɚ/ light.' },
          example: 'perspective · personally · convinced',
        },
        {
          sound: 'worthwhile /ˌwɝːθˈwaɪl/',
          ipa: '/ˌwɝːθˈwaɪl/',
          tip: { vi: 'Đặt nhẹ đầu lưỡi giữa hai răng cho âm /θ/ trước khi chuyển sang /waɪl/.', en: 'Place your tongue lightly between your teeth for /θ/ before gliding into /waɪl/.' },
          example: 'worthwhile · stance · tend to',
        },
      ],
      audioLines: [
        'From my perspective, learning English in short daily sessions is far more effective.',
        'Personally, I believe that consistency matters more than studying for hours once a week.',
        'I am convinced that speaking aloud every day builds real confidence.',
        'I tend to think that making small mistakes is a worthwhile part of the process.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách nhấn giọng ở cụm mở đầu quan điểm.', en: 'Listen to the 4 lines and notice the stress on the opinion openers.' },
        { vi: 'Thu âm 2 câu nêu quan điểm của bạn về việc học online hoặc làm việc từ xa.', en: 'Record 2 sentences stating your view on online learning or remote work.' },
      ],
      voicePromptEn: 'From my perspective, daily practice is worthwhile because it builds steady confidence.',
      voicePromptVi: 'Theo góc nhìn của tôi, luyện tập hằng ngày rất đáng giá vì nó xây dựng sự tự tin vững vàng.',
      nextDayTeaser: { vi: 'Ngày 2: Sắp xếp ý mạch lạc với First of all, Secondly, Finally!', en: 'Day 2: Sequencing your points with First of all, Secondly, Finally!' },
    },
    {
      dayNumber: 2,
      slug: 'sequencing-points-clearly',
      title: { vi: 'Sắp xếp ý mạch lạc: First of all, Secondly…', en: 'Sequencing Points: First of all, Secondly…' },
      subtitle: { vi: 'First of all, Secondly, Last but not least', en: 'Guide your listener step by step through your reasons' },
      goal: {
        vi: 'Nghe bắt được cấu trúc liệt kê 2–3 luận điểm và dùng từ nối tuần tự tự nhiên.',
        en: 'Catch sequenced arguments in speech and organize 2–3 points smoothly.',
      },
      intro: {
        vi: 'Khi có nhiều hơn một lý do, đừng nói dồn thành một câu dài. Hãy đánh dấu từng ý bằng "First of all", "Secondly" và "Finally" để người nghe theo kịp ngay lập tức.',
        en: 'When you have multiple reasons, signpost each one with "First of all", "Secondly", and "Finally" so your listener can follow effortlessly.',
      },
      vocab: [
        { en: 'first of all', ipa: '/ˈfɝːst əv ɔːl/', vi: 'trước hết, đầu tiên là', example: 'First of all, the new schedule saves commuting time.', exampleVi: 'Trước hết, lịch trình mới giúp tiết kiệm thời gian đi lại.' },
        { en: 'secondly', ipa: '/ˈsek.ənd.li/', vi: 'thứ hai là', example: 'Secondly, it gives parents more time with their kids.', exampleVi: 'Thứ hai là, nó giúp phụ huynh có thêm thời gian bên con.' },
        { en: 'finally', ipa: '/ˈfaɪ.nəl.i/', vi: 'cuối cùng là', example: 'Finally, it lowers office electricity costs.', exampleVi: 'Cuối cùng là, nó giảm chi phí điện cho văn phòng.' },
        { en: 'last but not least', ipa: '/læst bʌt nɑːt liːst/', vi: 'cuối cùng nhưng không kém phần quan trọng', example: 'Last but not least, team morale has improved.', exampleVi: 'Cuối cùng nhưng không kém phần quan trọng, tinh thần nhóm đã tốt hơn.' },
        { en: 'key reason', ipa: '/kiː ˈriː.zən/', vi: 'lý do then chốt', example: 'Cost is a key reason for choosing this vendor.', exampleVi: 'Chi phí là một lý do then chốt để chọn nhà cung cấp này.' },
      ],
      patterns: [
        {
          en: 'I support [idea] for two main reasons. First of all, [point 1]. Secondly, [point 2].',
          vi: 'Tôi ủng hộ [ý tưởng] vì hai lý do chính. Trước hết, [ý 1]. Thứ hai, [ý 2].',
          note: { vi: 'Nói rõ số lượng lý do trước ("two main reasons") giúp câu trả lời nghe rất có tổ chức.', en: 'Announcing the number of reasons upfront ("two main reasons") makes you sound organized.' },
        },
        {
          en: 'Last but not least, [final point].',
          vi: 'Cuối cùng nhưng không kém phần quan trọng, [ý cuối].',
        },
      ],
      pronunciation: [
        {
          sound: 'first of all /ˈfɝːst əv ɔːl/',
          ipa: '/ˈfɝːst əv ɔːl/',
          tip: { vi: 'Nối âm mượt giữa "first-of-all": /ˈfɝːs.təv.ɔːl/, đừng ngắt từng chữ rời rạc.', en: 'Link the words smoothly: "first-of-all" without hard stops between words.' },
          example: 'first of all · secondly · finally',
        },
        {
          sound: 'last but not least /læst bʌt nɑːt liːst/',
          ipa: '/læst bʌt nɑːt liːst/',
          tip: { vi: 'Nhấn mạnh vào "last" và "least", đọc nhẹ "but not" ở giữa.', en: 'Stress "last" and "least" while keeping "but not" light.' },
          example: 'last but not least · key reason',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Do you think our neighborhood should add a bike lane on the main street?' },
        { speaker: 'B', speakerLabel: 'Daniel', text: 'Yes, I support it for three main reasons. First of all, it makes cycling much safer for students.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'That is true. What else?' },
        { speaker: 'B', speakerLabel: 'Daniel', text: 'Secondly, it encourages people to drive less, which reduces morning traffic. And finally, local shops often get more foot traffic when streets are bike-friendly.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Good points. Last but not least, it probably makes the street quieter too.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và đếm 3 lý do Daniel đưa ra cho làn đường xe đạp.', en: 'Listen to the dialogue and count Daniel’s 3 reasons for the bike lane.' },
        { vi: 'Làm bài kiểm tra nghe hiểu bên dưới.', en: 'Complete the listening quiz below.' },
      ],
      voicePromptEn: 'I like working from a café for two reasons. First of all, the atmosphere helps me focus. Secondly, good coffee keeps my energy up.',
      voicePromptVi: 'Tôi thích làm việc ở quán cà phê vì hai lý do. Trước hết, không khí giúp tôi tập trung. Thứ hai, cà phê ngon giúp tôi giữ năng lượng.',
      nextDayTeaser: { vi: 'Ngày 3: Bổ sung ý & dẫn chứng thuyết phục với Furthermore, In addition, For instance!', en: 'Day 3: Adding weight & examples with Furthermore, In addition, For instance!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và Daniel rồi chọn đáp án đúng.', en: 'Listen to Linh and Daniel and choose the correct answers.' },
        items: [
          {
            id: 'w97d2-q1',
            question: { vi: 'Lý do đầu tiên Daniel ủng hộ làn đường xe đạp là gì?', en: 'What is Daniel’s first reason for supporting the bike lane?' },
            options: ['It lowers parking fees', 'It makes cycling safer for students', 'It widens the sidewalk'],
            correctIndex: 1,
            explanation: { vi: 'Daniel nói: "First of all, it makes cycling much safer for students."', en: 'Daniel says it makes cycling much safer for students.' },
          },
          {
            id: 'w97d2-q2',
            question: { vi: 'Lý do thứ hai là gì?', en: 'What is his second reason?' },
            options: ['People drive less, reducing morning traffic', 'Bikes are cheaper than buses', 'The city has extra budget'],
            correctIndex: 0,
            explanation: { vi: 'Daniel nói nó khuyến khích mọi người lái xe ít hơn và giảm kẹt xe buổi sáng.', en: 'It encourages people to drive less and reduces morning traffic.' },
          },
          {
            id: 'w97d2-q3',
            question: { vi: 'Linh bổ sung thêm lợi ích cuối cùng nào?', en: 'What final benefit does Linh add?' },
            options: ['Faster bus routes', 'A quieter street', 'More street lights'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "Last but not least, it probably makes the street quieter too."', en: 'Linh notes it probably makes the street quieter too.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'adding-weight-and-examples',
      title: { vi: 'Mở rộng ý & Nêu ví dụ: Furthermore, For instance', en: 'Adding Weight & Examples: Furthermore, For instance' },
      subtitle: { vi: 'Furthermore, In addition, For instance, Specifically', en: 'Support your opinion with concrete evidence' },
      goal: {
        vi: 'Nâng cấp câu trả lời bằng cách nối thêm ý bổ trợ và đưa ví dụ cụ thể.',
        en: 'Strengthen your arguments by adding supporting points and concrete examples.',
      },
      intro: {
        vi: 'Một quan điểm hay luôn cần ví dụ đi kèm. Hôm nay bạn sẽ dùng "Furthermore" / "In addition" để thêm sức nặng, và "For instance" để minh họa bằng tình huống thực tế.',
        en: 'Strong opinions always include examples. Today you will use "Furthermore" and "In addition" to build momentum, plus "For instance" to illustrate with real examples.',
      },
      vocab: [
        { en: 'furthermore', ipa: '/ˌfɝː.ðɚˈmɔːr/', vi: 'hơn nữa, thêm vào đó', example: 'The course is affordable. Furthermore, it includes live coaching.', exampleVi: 'Khóa học có giá phải chăng. Hơn nữa, nó còn có buổi hướng dẫn trực tiếp.' },
        { en: 'in addition', ipa: '/ɪn əˈdɪʃ.ən/', vi: 'ngoài ra', example: 'In addition, all materials are available offline.', exampleVi: 'Ngoài ra, toàn bộ tài liệu đều có thể xem ngoại tuyến.' },
        { en: 'for instance', ipa: '/fɔːr ˈɪn.stəns/', vi: 'ví dụ như', example: 'You can practice anywhere; for instance, during your morning commute.', exampleVi: 'Bạn có thể luyện tập ở bất cứ đâu; ví dụ như trên đường đi làm buổi sáng.' },
        { en: 'specifically', ipa: '/spəˈsɪf.ɪ.kəl.i/', vi: 'cụ thể là', example: 'Specifically, I improved my listening speed in four weeks.', exampleVi: 'Cụ thể là tôi đã cải thiện tốc độ nghe trong bốn tuần.' },
        { en: 'evidence', ipa: '/ˈev.ə.dəns/', vi: 'bằng chứng, dẫn chứng', example: 'There is clear evidence that sleep affects memory.', exampleVi: 'Có bằng chứng rõ ràng cho thấy giấc ngủ ảnh hưởng đến trí nhớ.' },
      ],
      patterns: [
        {
          en: '[Point 1]. Furthermore, [stronger point 2].',
          vi: '[Ý 1]. Hơn nữa, [ý 2 mạnh hơn].',
          note: { vi: 'Dùng "Furthermore" hoặc "In addition" ở đầu câu mới, sau đó luôn có dấu phẩy.', en: 'Place "Furthermore" or "In addition" at the start of a new sentence followed by a comma.' },
        },
        {
          en: 'For instance, [concrete example].',
          vi: 'Ví dụ như, [ví dụ cụ thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'furthermore /ˌfɝː.ðɚˈmɔːr/',
          ipa: '/ˌfɝː.ðɚˈmɔːr/',
          tip: { vi: 'Âm "th" giữa từ là âm rung /ð/, trọng âm chính rơi vào "-MORE".', en: 'Use the voiced /ð/ in the middle and put primary stress on "-MORE".' },
          example: 'furthermore · in addition · for instance',
        },
        {
          sound: 'specifically /spəˈsɪf.ɪ.kəl.i/',
          ipa: '/spəˈsɪf.ɪ.kəl.i/',
          tip: { vi: 'Trong giao tiếp nhanh, người Mỹ thường đọc gọn thành 4 âm tiết: spə-SIF-ik-lee.', en: 'In natural US speech, it often compresses to 4 syllables: spuh-SIF-ik-lee.' },
          example: 'specifically · evidence',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mark', text: 'Why does your team prefer weekly check-ins over long monthly meetings?' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'Well, weekly check-ins keep everyone aligned on priorities. Furthermore, small problems get solved before they grow.' },
        { speaker: 'A', speakerLabel: 'Mark', text: 'Can you give an example?' },
        { speaker: 'B', speakerLabel: 'Hannah', text: 'Sure. For instance, last week our designer spotted a missing link on Monday instead of waiting until the end of the month. In addition, short fifteen-minute calls leave more time for deep work.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Hannah dùng "Furthermore", "For instance" và "In addition".', en: 'Listen to how Hannah uses "Furthermore", "For instance", and "In addition".' },
        { vi: 'Hoàn thành bài nghe hiểu 3 câu.', en: 'Complete the 3-question listening quiz.' },
      ],
      voicePromptEn: 'Short daily walks are great for health. Furthermore, they clear your mind. For instance, a fifteen-minute walk after lunch helps me focus.',
      voicePromptVi: 'Đi bộ ngắn hằng ngày rất tốt cho sức khỏe. Hơn nữa, nó giúp đầu óc tỉnh táo. Ví dụ như đi bộ 15 phút sau bữa trưa giúp tôi tập trung hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Chốt lại quan điểm gọn đẹp với Overall, All in all, To sum up!', en: 'Day 4: Wrapping up cleanly with Overall, All in all, To sum up!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin đúng.', en: 'Listen to the dialogue and choose the correct details.' },
        items: [
          {
            id: 'w97d3-q1',
            question: { vi: 'Theo Hannah, lợi ích thêm của họp ngắn hằng tuần là gì?', en: 'What additional benefit of weekly check-ins does Hannah mention?' },
            options: ['They replace all emails', 'Small problems get solved early', 'Managers can skip reports'],
            correctIndex: 1,
            explanation: { vi: 'Hannah nói: "Furthermore, small problems get solved before they grow."', en: 'She says small problems get solved before they grow.' },
          },
          {
            id: 'w97d3-q2',
            question: { vi: 'Ví dụ cụ thể của Hannah là gì?', en: 'What concrete example does Hannah give?' },
            options: ['A designer spotted a missing link on Monday', 'A client changed the deadline', 'The team finished a project early'],
            correctIndex: 0,
            explanation: { vi: 'Cô ấy lấy ví dụ: "last week our designer spotted a missing link on Monday".', en: 'Her designer spotted a missing link on Monday.' },
          },
          {
            id: 'w97d3-q3',
            question: { vi: 'Cuộc họp ngắn 15 phút còn giúp ích gì nữa?', en: 'What else do 15-minute calls allow?' },
            options: ['Longer lunch breaks', 'More time for deep work', 'Fewer team members needed'],
            correctIndex: 1,
            explanation: { vi: 'Hannah kết luận: "short fifteen-minute calls leave more time for deep work."', en: 'They leave more time for deep work.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'summarizing-and-concluding',
      title: { vi: 'Tổng kết & Chốt quan điểm: Overall, To sum up', en: 'Summarizing & Concluding: Overall, To sum up' },
      subtitle: { vi: 'Overall, All in all, To sum up, In conclusion', en: 'End your opinion cleanly without trailing off' },
      goal: {
        vi: 'Biết cách gói gọn lập luận bằng câu kết súc tích, không bị bỏ lửng.',
        en: 'Wrap up your argument with a crisp concluding statement instead of trailing off.',
      },
      intro: {
        vi: 'Nhiều người nói rất tốt phần mở đầu và thân ý, nhưng cuối câu lại ngập ngừng "...so yeah". Hôm nay bạn sẽ luyện các cụm chốt ý cực gọn như "Overall", "All in all" và "To sum up".',
        en: 'Many speakers start strong and trail off with "...so yeah." Today you will practice crisp wrap-up phrases like "Overall", "All in all", and "To sum up".',
      },
      vocab: [
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɔːl/', vi: 'nhìn chung, tổng thể thì', example: 'Overall, the new app is much easier to navigate.', exampleVi: 'Nhìn chung, ứng dụng mới dễ điều hướng hơn nhiều.' },
        { en: 'all in all', ipa: '/ˌɔːl ɪn ˈɔːl/', vi: 'xét về mọi mặt', example: 'All in all, it was a productive workshop.', exampleVi: 'Xét về mọi mặt, đó là một buổi hội thảo hiệu quả.' },
        { en: 'to sum up', ipa: '/tuː sʌm ʌp/', vi: 'tóm lại là', example: 'To sum up, clear communication prevents most delays.', exampleVi: 'Tóm lại là giao tiếp rõ ràng giúp tránh hầu hết sự chậm trễ.' },
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điểm rút ra chính', example: 'My main takeaway is that preparation saves time.', exampleVi: 'Điểm rút ra chính của tôi là sự chuẩn bị giúp tiết kiệm thời gian.' },
        { en: 'recommend', ipa: '/ˌrek.əˈmend/', vi: 'đề xuất, khuyên dùng', example: 'I would strongly recommend trying the hybrid schedule.', exampleVi: 'Tôi rất khuyên bạn nên thử lịch làm việc kết hợp.' },
      ],
      patterns: [
        {
          en: 'Overall, I think [summary of your stance].',
          vi: 'Nhìn chung, tôi nghĩ [tóm tắt lập trường của bạn].',
          note: { vi: 'Dùng "Overall" hoặc "All in all" trong hội thoại tự nhiên; "To sum up" hợp khi trình bày ý rõ ràng.', en: 'Use "Overall" or "All in all" in casual talks; "To sum up" fits structured presentations.' },
        },
        {
          en: 'To sum up, [point 1] and [point 2], so I recommend [action].',
          vi: 'Tóm lại, [ý 1] và [ý 2], vì vậy tôi đề xuất [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'overall /ˌoʊ.vɚˈɔːl/',
          ipa: '/ˌoʊ.vɚˈɔːl/',
          tip: { vi: 'Nhấn mạnh vào âm cuối "-ALL" (/ˈɔːl/), không đọc ngang bằng cả ba âm tiết.', en: 'Put the main stress on "-ALL" (/ˈɔːl/) rather than keeping all syllables flat.' },
          example: 'overall · all in all · takeaway',
        },
        {
          sound: 'to sum up /tuː sʌm ʌp/',
          ipa: '/tuː sʌm ʌp/',
          tip: { vi: 'Nối "sum-up" thành /sʌ.mʌp/, "to" đọc lướt /tə/.', en: 'Link "sum-up" as /sʌ.mʌp/ and reduce "to" to /tə/.' },
          example: 'to sum up · recommend',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: 'So after testing both project tools for two weeks, what is your verdict?' },
        { speaker: 'B', speakerLabel: 'Noah', text: 'First of all, Tool A has a cleaner dashboard. Furthermore, its mobile notifications are much more reliable.' },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'And what about the price?' },
        { speaker: 'B', speakerLabel: 'Noah', text: 'It costs slightly more, but it saves our team hours each week. All in all, Tool A is the better fit, so I recommend switching next month.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Noah kết nối từ mở đầu đến câu chốt "All in all…".', en: 'Listen to how Noah connects his points to his "All in all…" conclusion.' },
        { vi: 'Trả lời 3 câu hỏi nghe hiểu.', en: 'Answer the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'Overall, the hybrid schedule gives us both focus time and teamwork, so I recommend keeping it.',
      voicePromptVi: 'Nhìn chung, lịch làm việc kết hợp cho chúng ta cả thời gian tập trung lẫn làm việc nhóm, nên tôi đề xuất giữ nguyên lịch này.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép trọn bài nói 4 bước cho một lựa chọn công việc hoặc học tập!', en: 'Day 5: Putting all 4 steps together in a mini-presentation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe nhận xét của Noah và chọn đáp án đúng.', en: 'Listen to Noah’s review and choose the correct answers.' },
        items: [
          {
            id: 'w97d4-q1',
            question: { vi: 'Ưu điểm đầu tiên của Tool A là gì?', en: 'What is the first advantage of Tool A?' },
            options: ['Lower price', 'A cleaner dashboard', 'Longer free trial'],
            correctIndex: 1,
            explanation: { vi: 'Noah nói: "First of all, Tool A has a cleaner dashboard."', en: 'Noah says Tool A has a cleaner dashboard.' },
          },
          {
            id: 'w97d4-q2',
            question: { vi: 'Điều gì về Tool A đáng tin cậy hơn?', en: 'What is more reliable in Tool A?' },
            options: ['Mobile notifications', 'Video calls', 'File exports'],
            correctIndex: 0,
            explanation: { vi: 'Anh ấy nói thêm: "Furthermore, its mobile notifications are much more reliable."', en: 'Its mobile notifications are much more reliable.' },
          },
          {
            id: 'w97d4-q3',
            question: { vi: 'Noah đề xuất điều gì ở câu kết?', en: 'What does Noah recommend at the end?' },
            options: ['Testing a third tool', 'Switching to Tool A next month', 'Keeping the old tool'],
            correctIndex: 1,
            explanation: { vi: 'Noah chốt: "All in all, Tool A is the better fit, so I recommend switching next month."', en: 'He recommends switching next month.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'mini-presentation-4-step-opinion',
      title: { vi: 'Bài nói ngắn 4 bước: Bảo vệ một lựa chọn', en: '4-Step Mini-Presentation: Defending a Choice' },
      subtitle: { vi: 'Stance → Sequence → Example → Conclusion', en: 'Deliver a 45-second structured opinion smoothly' },
      goal: {
        vi: 'Ghép trọn vẹn 4 bước (Mở đầu → Liệt kê → Ví dụ → Chốt ý) trong một lượt nói 30–45 giây.',
        en: 'Combine all 4 steps (Stance → Reasons → Example → Conclusion) in a 30–45 second turn.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ lắp ghép mọi mảnh ghép của Tuần 97 thành một bài nói hoàn chỉnh. Công thức 4 bước này dùng được cho mọi câu hỏi phỏng vấn, họp nhóm hay thi nói B1.',
        en: 'Today you will assemble all pieces of Week 97 into one smooth response. This 4-step structure works for job interviews, team meetings, and B1 speaking tasks.',
      },
      vocab: [
        { en: 'remote work', ipa: '/rɪˈmoʊt wɝːk/', vi: 'làm việc từ xa', example: 'Remote work reduces daily stress for many employees.', exampleVi: 'Làm việc từ xa giúp giảm căng thẳng hằng ngày cho nhiều nhân viên.' },
        { en: 'productivity', ipa: '/ˌproʊ.dʌkˈtɪv.ə.t̬i/', vi: 'năng suất làm việc', example: 'Quiet mornings improve my productivity.', exampleVi: 'Buổi sáng yên tĩnh giúp cải thiện năng suất của tôi.' },
        { en: 'collaboration', ipa: '/kəˌlæb.əˈreɪ.ʃən/', vi: 'sự cộng tác', example: 'In-person days are great for team collaboration.', exampleVi: 'Những ngày lên văn phòng rất tuyệt cho sự cộng tác nhóm.' },
        { en: 'for this reason', ipa: '/fɔːr ðɪs ˈriː.zən/', vi: 'vì lý do này', example: 'For this reason, I prefer a hybrid model.', exampleVi: 'Vì lý do này, tôi thích mô hình làm việc kết hợp hơn.' },
        { en: 'structured', ipa: '/ˈstrʌk.tʃɚd/', vi: 'có cấu trúc, mạch lạc', example: 'A structured answer is easy to remember.', exampleVi: 'Một câu trả lời có cấu trúc rất dễ nhớ.' },
      ],
      patterns: [
        {
          en: 'From my perspective, [stance]. First of all, [reason 1]. Furthermore, [reason 2]. For instance, [example]. All in all, [conclusion].',
          vi: 'Theo góc nhìn của tôi, [lập trường]. Trước hết, [lý do 1]. Hơn nữa, [lý do 2]. Ví dụ như, [ví dụ]. Xét về mọi mặt, [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'productivity /ˌproʊ.dʌkˈtɪv.ə.t̬i/',
          ipa: '/ˌproʊ.dʌkˈtɪv.ə.t̬i/',
          tip: { vi: 'Nhấn mạnh âm "-TIV-", âm /t/ cuối biến thành flap /t̬/ nhẹ như chữ "đ" lướt.', en: 'Stress "-TIV-" and use a light flap /t̬/ before the final "-y".' },
          example: 'productivity · collaboration',
        },
        {
          sound: 'for this reason /fɔːr ðɪs ˈriː.zən/',
          ipa: '/fɔːr ðɪs ˈriː.zən/',
          tip: { vi: 'Giữ rõ âm /ð/ ở "this" và nhấn mạnh vào "reason".', en: 'Keep the voiced /ð/ in "this" and stress "reason".' },
          example: 'for this reason · structured',
        },
      ],
      audioLines: [
        'From my perspective, a hybrid work schedule is the smartest option for most teams.',
        'First of all, working from home two days a week saves hours of commuting and boosts individual productivity.',
        'Furthermore, spending three days in the office keeps team collaboration strong.',
        'For instance, our team solves design questions twice as fast when we sit together on Tuesdays.',
        'All in all, a hybrid model gives us the best of both worlds.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói 5 câu và theo dõi đủ 4 bước cấu trúc.', en: 'Listen to the 5-line talk and track all 4 structural steps.' },
        { vi: 'Tự thu âm bài nói 4 bước về chủ đề: học nhóm hay tự học một mình.', en: 'Record your own 4-step talk on group study vs. studying alone.' },
      ],
      voicePromptEn: 'From my perspective, a hybrid schedule works best. First of all, it saves commuting time. Furthermore, office days support collaboration. All in all, it balances focus and teamwork.',
      voicePromptVi: 'Theo góc nhìn của tôi, lịch kết hợp hiệu quả nhất. Trước hết, nó tiết kiệm thời gian đi lại. Hơn nữa, ngày ở văn phòng hỗ trợ cộng tác. Xét chung, nó cân bằng giữa tập trung và làm việc nhóm.',
      nextDayTeaser: { vi: 'Ngày 6: Luyện phát âm & phản xạ tốc độ cao với bộ câu hỏi quan điểm!', en: 'Day 6: Pronunciation clinic & rapid opinion Q&A!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-qa-structured-opinions',
      title: { vi: 'Phản xạ nhanh: Trình bày quan điểm trong 5 giây', en: 'Speed Drill: Structured Opinions' },
      subtitle: { vi: 'Nối ý tức thì với First of all, Furthermore, Overall', en: 'Think fast and structure answers under time pressure' },
      goal: {
        vi: 'Phản xạ bật ra cụm mở đầu và từ nối mạch lạc ngay khi nghe câu hỏi.',
        en: 'Trigger opinion openers and linking words automatically under time pressure.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ luyện phản xạ nhanh! Đừng cố nói quá dài — chỉ cần dùng đúng một cụm mở đầu hoặc từ nối mượt mà cho mỗi câu hỏi.',
        en: 'Today is all about speed! Do not overthink — just hit one clean opener or linker for each question.',
      },
      vocab: [
        { en: 'in my view', ipa: '/ɪn maɪ vjuː/', vi: 'theo quan điểm của tôi', example: 'In my view, practical skills matter most.', exampleVi: 'Theo quan điểm của tôi, kỹ năng thực hành quan trọng nhất.' },
        { en: 'on top of that', ipa: '/ɑːn tɑːp əv ðæt/', vi: 'thêm vào đó (tự nhiên trong văn nói)', example: 'On top of that, the location is super convenient.', exampleVi: 'Thêm vào đó, vị trí rất thuận tiện.' },
      ],
      patterns: [
        {
          en: 'In my view, [opinion]. On top of that, [extra reason].',
          vi: 'Theo quan điểm của tôi, [ý kiến]. Thêm vào đó, [lý do thêm].',
        },
      ],
      pronunciation: [
        {
          sound: 'on top of that /ɑːn tɑːp əv ðæt/',
          ipa: '/ɑːn tɑːp əv ðæt/',
          tip: { vi: 'Nối "top-of" thành /tɑː.pəv/, nhấn vào "top" và "that".', en: 'Link "top-of" smoothly as /tɑː.pəv/, stressing "top" and "that".' },
          example: 'on top of that · in my view',
        },
      ],
      audioLines: [
        'In my view, morning exercise sets a positive tone for the whole day.',
        'First of all, it wakes up your body. Furthermore, it reduces stress before work.',
        'On top of that, you feel proud of finishing something early.',
        'All in all, twenty minutes in the morning is completely worthwhile.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu hỏi phản xạ nhanh trong giới hạn giây.', en: 'Complete all 5 speed drill prompts within the timer.' },
        { vi: 'Chú ý ngắt nghỉ nhẹ sau mỗi từ nối.', en: 'Pause briefly after each linking phrase for clarity.' },
      ],
      voicePromptEn: 'In my view, cooking at home is better. First of all, it saves money. On top of that, you control the ingredients.',
      voicePromptVi: 'Theo quan điểm của tôi, nấu ăn ở nhà tốt hơn. Trước hết, nó tiết kiệm tiền. Thêm vào đó, bạn kiểm soát được nguyên liệu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp nhóm bảo vệ đề xuất lịch làm việc mới!', en: 'Day 7: Role-play defending a new schedule in a team meeting!' },
      speedDrill: [
        {
          id: 'w97-sd1',
          questionEn: 'What is your opinion on four-day workweeks?',
          questionVi: 'Quan điểm của bạn về tuần làm việc 4 ngày là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'From my perspective, a four-day workweek is worthwhile because people stay more focused.',
          hintVi: 'Mở đầu bằng "From my perspective…" hoặc "Personally, I believe…".',
        },
        {
          id: 'w97-sd2',
          questionEn: 'Give two quick reasons why reading every day helps.',
          questionVi: 'Nêu nhanh 2 lý do việc đọc sách mỗi ngày có ích.',
          responseSeconds: 6,
          modelAnswerEn: 'First of all, it expands your vocabulary. Secondly, it helps you unwind before sleep.',
          hintVi: 'Dùng cặp "First of all… Secondly…".',
        },
        {
          id: 'w97-sd3',
          questionEn: 'Add another reason and an example for learning English.',
          questionVi: 'Bổ sung thêm lý do và một ví dụ cho việc học tiếng Anh.',
          responseSeconds: 6,
          modelAnswerEn: 'Furthermore, it opens career doors. For instance, you can join international projects.',
          hintVi: 'Dùng "Furthermore…" + "For instance…".',
        },
        {
          id: 'w97-sd4',
          questionEn: 'Wrap up your opinion on taking short breaks during work.',
          questionVi: 'Chốt lại quan điểm về việc nghỉ giải lao ngắn khi làm việc.',
          responseSeconds: 5,
          modelAnswerEn: 'All in all, short breaks prevent burnout and keep productivity steady.',
          hintVi: 'Dùng "Overall…" hoặc "All in all…".',
        },
        {
          id: 'w97-sd5',
          questionEn: 'Why do you prefer small teams over large teams?',
          questionVi: 'Vì sao bạn thích làm việc trong nhóm nhỏ hơn nhóm lớn?',
          responseSeconds: 5,
          modelAnswerEn: 'In my view, small teams communicate faster. On top of that, everyone feels heard.',
          hintVi: 'Dùng "In my view…" + "On top of that…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-team-opinion-meeting',
      title: { vi: 'Nhập vai: Trình bày quan điểm trong cuộc họp nhóm', en: 'Role-Play: Sharing a Structured Opinion at Work' },
      subtitle: { vi: 'Họp nhóm cùng quản lý Maya về lịch học/làm việc mới', en: 'Present a 4-step opinion to your manager Maya' },
      goal: {
        vi: 'Trình bày quan điểm có mở đầu, lý do tuần tự, ví dụ và câu chốt trong hội thoại thực tế.',
        en: 'Deliver an opinion with an opener, sequenced reasons, an example, and a wrap-up in conversation.',
      },
      intro: {
        vi: 'Trong buổi họp nhóm hôm nay, quản lý Maya hỏi ý kiến bạn về việc chuyển sang giờ làm việc linh hoạt (bắt đầu từ 8:00 đến 10:00 sáng). Hãy trả lời thật mạch lạc nhé!',
        en: 'In today’s team check-in, your manager Maya asks what you think about flexible morning start times (8:00–10:00 a.m.). Keep your points well-structured!',
      },
      vocab: [
        { en: 'flexible hours', ipa: '/ˈflek.sə.bəl ˈaʊ.ɚz/', vi: 'giờ làm việc linh hoạt', example: 'Flexible hours help commuters avoid rush hour.', exampleVi: 'Giờ linh hoạt giúp người đi làm tránh giờ cao điểm.' },
        { en: 'rush hour', ipa: '/ˈrʌʃ ˌaʊ.ɚ/', vi: 'giờ cao điểm', example: 'Traffic is heavy during rush hour.', exampleVi: 'Giao thông rất đông vào giờ cao điểm.' },
      ],
      patterns: [
        {
          en: 'Personally, I support [idea] for two reasons. First of all, … Furthermore, …',
          vi: 'Cá nhân tôi ủng hộ [ý tưởng] vì hai lý do. Trước hết, … Hơn nữa, …',
        },
      ],
      pronunciation: [
        {
          sound: 'flexible /ˈflek.sə.bəl/',
          ipa: '/ˈflek.sə.bəl/',
          tip: { vi: 'Nhấn âm đầu "FLEK-", đọc rõ cụm phụ âm /ks/ ở giữa.', en: 'Stress "FLEK-" and pronounce the /ks/ cluster clearly.' },
          example: 'flexible hours · rush hour',
        },
      ],
      audioLines: [
        'Personally, I believe flexible start times would help our whole team.',
        'First of all, people can avoid heavy rush hour traffic.',
        'Furthermore, early birds can start at eight while others peak around ten.',
        'All in all, it boosts morale without hurting our core meeting hours.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt nhập vai cùng Maya.', en: 'Complete all 4 learner turns in the role-play with Maya.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí B1 bên dưới.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'From my perspective, flexible hours are worthwhile. First of all, they reduce commuting stress. All in all, I recommend trying it for one month.',
      voicePromptVi: 'Theo góc nhìn của tôi, giờ linh hoạt rất đáng thử. Trước hết, nó giảm căng thẳng đi lại. Xét chung, tôi đề xuất thử trong một tháng.',
      nextDayTeaser: { vi: 'Tuần 98: Đồng ý một phần & Phản biện lịch sự mà không gây mất lòng!', en: 'Week 98: Partial agreement & polite counterarguments!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp nhóm hàng tuần với quản lý Maya bàn về đề xuất giờ bắt đầu làm việc linh hoạt.', en: 'Weekly team meeting with manager Maya discussing flexible morning start times.' },
        partnerName: 'Maya',
        learnerRole: 'Thành viên nhóm (Team Member)',
        lines: [
          { speaker: 'partner', en: 'Hey, thanks for joining! We are thinking about testing flexible start times between 8 and 10 a.m. What is your initial take?', vi: 'Chào bạn, cảm ơn đã tham gia! Nhóm đang cân nhắc thử nghiệm giờ bắt đầu linh hoạt từ 8 đến 10 giờ sáng. Quan điểm ban đầu của bạn thế nào?' },
          { speaker: 'learner', en: 'From my perspective, flexible start times are a great idea for two main reasons. First of all, people can avoid heavy rush hour traffic.', vi: 'Theo góc nhìn của tôi, giờ bắt đầu linh hoạt là ý tưởng rất hay vì hai lý do chính. Trước hết, mọi người tránh được kẹt xe giờ cao điểm.', hint: { vi: 'Mở đầu bằng "From my perspective…" + "First of all…".', en: 'Open with "From my perspective…" + "First of all…".' } },
          { speaker: 'partner', en: 'Avoiding rush hour is definitely a plus. What is your second reason?', vi: 'Tránh giờ cao điểm chắc chắn là điểm cộng. Lý do thứ hai của bạn là gì?' },
          { speaker: 'learner', en: 'Secondly, everyone has different energy peaks. Furthermore, people who start early can finish deep work before midday.', vi: 'Thứ hai, mỗi người có khung giờ năng lượng khác nhau. Hơn nữa, người bắt đầu sớm có thể làm xong việc cần tập trung trước trưa.', hint: { vi: 'Dùng "Secondly…" và "Furthermore…".', en: 'Use "Secondly…" and "Furthermore…".' } },
          { speaker: 'partner', en: 'Good point! Can you give an example of how that helps our team?', vi: 'Ý hay đấy! Bạn có thể cho ví dụ việc đó giúp nhóm mình thế nào không?' },
          { speaker: 'learner', en: 'For instance, our support team could cover early client messages while others handle late afternoon calls.', vi: 'Ví dụ như nhóm hỗ trợ có thể xử lý tin nhắn khách hàng sớm trong khi các bạn khác phụ trách cuộc gọi cuối chiều.', hint: { vi: 'Dùng "For instance…" để nêu ví dụ thực tế.', en: 'Use "For instance…" for a practical example.' } },
          { speaker: 'partner', en: 'That makes a lot of sense. So what is your final recommendation?', vi: 'Nghe rất hợp lý. Vậy đề xuất cuối cùng của bạn là gì?' },
          { speaker: 'learner', en: 'All in all, it is definitely worthwhile, so I recommend testing it for one month and reviewing the results.', vi: 'Xét về mọi mặt, điều này rất đáng làm, nên tôi đề xuất thử nghiệm một tháng rồi đánh giá kết quả.', hint: { vi: 'Chốt bằng "All in all…" hoặc "Overall…".', en: 'Wrap up with "All in all…" or "Overall…".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w97-c1', label: { vi: 'Mở đầu & chốt quan điểm rõ ràng', en: 'Clear opinion opener & wrap-up' }, description: { vi: 'Dùng được cụm mở đầu (From my perspective / Personally) và câu kết (All in all / Overall).', en: 'Used an opinion opener and a clean concluding phrase.' }, maxPoints: 5 },
        { id: 'w97-c2', label: { vi: 'Sắp xếp ý mạch lạc bằng từ nối', en: 'Coherent sequencing & examples' }, description: { vi: 'Kết hợp tự nhiên First of all, Secondly, Furthermore, For instance.', en: 'Naturally linked points with First of all, Secondly, Furthermore, For instance.' }, maxPoints: 5 },
        { id: 'w97-c3', label: { vi: 'Trọng âm & nhịp ngắt sau từ nối', en: 'Stress and phrasing pauses' }, description: { vi: 'Ngắt nhẹ sau từ nối và nhấn đúng trọng âm từ khóa.', en: 'Paused briefly after linkers and stressed key words.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_98 = buildWeekLessons({
  weekNumber: 98,
  level: 'Level A2→B1',
  weekTitleVi: 'Đồng ý một phần & Phản biện lịch sự',
  weekTitleEn: 'Partial Agreement & Polite Counterarguments',
  days: [
    {
      dayNumber: 1,
      slug: 'partial-agreement-openers',
      title: { vi: 'Đồng ý một phần trước khi nêu góc nhìn khác', en: 'Partial Agreement Before Disagreeing' },
      subtitle: { vi: 'I see your point, but… / That’s true to some extent…', en: 'Acknowledge the other person politely first' },
      goal: {
        vi: 'Biết công nhận điểm hợp lý của người khác trước khi đưa ra ý kiến khác biệt.',
        en: 'Acknowledge the other person’s valid point before introducing a different view.',
      },
      intro: {
        vi: 'Trong tiếng Anh giao tiếp B1, nói thẳng "I disagree" dễ gây căng thẳng. Người bản xứ thường đệm một câu đồng ý một phần như "I see your point, but…" hoặc "That’s true to some extent…" để cuộc trò chuyện luôn tôn trọng lẫn nhau.',
        en: 'Saying "I disagree" directly can sound abrupt. Native speakers soften it by acknowledging part of the idea first: "I see your point, but…" or "That’s true to some extent…".',
      },
      vocab: [
        { en: 'to some extent', ipa: '/tuː sʌm ɪkˈstent/', vi: 'ở một mức độ nào đó', example: 'I agree with you to some extent, though cost is still an issue.', exampleVi: 'Tôi đồng ý với bạn ở một mức độ nào đó, dù chi phí vẫn là vấn đề.' },
        { en: 'valid point', ipa: '/ˈvæl.ɪd pɔɪnt/', vi: 'luận điểm hợp lý', example: 'That is a valid point about customer wait times.', exampleVi: 'Đó là một luận điểm hợp lý về thời gian chờ của khách hàng.' },
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'nghe cũng có lý', example: 'Fair enough, but we still need a backup plan.', exampleVi: 'Nghe cũng có lý, nhưng chúng ta vẫn cần phương án dự phòng.' },
        { en: 'however', ipa: '/haʊˈev.ɚ/', vi: 'tuy nhiên', example: 'The design looks sleek; however, it takes longer to load.', exampleVi: 'Thiết kế trông gọn đẹp; tuy nhiên, nó tải hơi lâu.' },
        { en: 'acknowledge', ipa: '/əkˈnɑː.lɪdʒ/', vi: 'công nhận, thừa nhận', example: 'I acknowledge the effort, yet we missed the deadline.', exampleVi: 'Tôi ghi nhận nỗ lực đó, nhưng chúng ta vẫn trễ hạn.' },
      ],
      patterns: [
        {
          en: 'I see your point; however, [counterpoint].',
          vi: 'Tôi hiểu ý bạn; tuy nhiên, [ý phản biện].',
          note: { vi: 'Giữ giọng điệu bình tĩnh và hạ giọng nhẹ ở "however" để nghe chuyên nghiệp.', en: 'Keep your tone calm and steady on "however" to sound constructive.' },
        },
        {
          en: 'That is true to some extent, but [different angle].',
          vi: 'Điều đó đúng ở một mức độ nào đó, nhưng [góc nhìn khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'extent /ɪkˈstent/',
          ipa: '/ɪkˈstent/',
          tip: { vi: 'Nhấn âm hai "-STENT", không bỏ âm /t/ cuối.', en: 'Stress the second syllable "-STENT" and keep the final /t/.' },
          example: 'to some extent · valid point',
        },
        {
          sound: 'however /haʊˈev.ɚ/',
          ipa: '/haʊˈev.ɚ/',
          tip: { vi: 'Nhấn mạnh âm "-EV-", âm "how" đọc ngắn và nhẹ hơn.', en: 'Stress "-EV-" and keep "how" lighter.' },
          example: 'however · acknowledge',
        },
      ],
      audioLines: [
        'I see your point about hiring more staff; however, our budget is tight this quarter.',
        'That is true to some extent, but training current staff might be faster.',
        'You make a valid point about speed, yet quality still comes first.',
        'Fair enough, let us look at both options side by side.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện ngữ điệu mềm mại khi chuyển sang "however / but".', en: 'Listen to the 4 lines and practice the calm transition into "however / but".' },
        { vi: 'Thu âm 2 câu đồng ý một phần với ý kiến về việc tăng giá sản phẩm.', en: 'Record 2 partial-agreement sentences about raising product prices.' },
      ],
      voicePromptEn: 'I see your point about working faster; however, we still need time to check for errors.',
      voicePromptVi: 'Tôi hiểu ý bạn về việc làm nhanh hơn; tuy nhiên, chúng ta vẫn cần thời gian kiểm tra lỗi.',
      nextDayTeaser: { vi: 'Ngày 2: Làm dịu câu phản đối với "I’m not sure I agree" & "On the other hand"!', en: 'Day 2: Softening disagreements with "I’m not sure I agree"!' },
    },
    {
      dayNumber: 2,
      slug: 'softening-disagreements',
      title: { vi: 'Làm dịu sự bất đồng: I’m not sure I agree…', en: 'Softening Disagreements Politely' },
      subtitle: { vi: 'I’m not sure I agree, On the other hand, I’m afraid…', en: 'Disagree without sounding defensive or harsh' },
      goal: {
        vi: 'Nghe nhận diện được cách nói giảm nhẹ khi ai đó không đồng tình và dùng lại tự nhiên.',
        en: 'Recognize polite disagreement softeners in conversation and use them naturally.',
      },
      intro: {
        vi: 'Khi bạn muốn phản đối nhưng vẫn giữ không khí hợp tác, các cụm đệm như "I’m not sure I completely agree" hay "On the other hand" sẽ giúp câu nói mềm hơn rất nhiều.',
        en: 'When you disagree but want to stay collaborative, softeners like "I’m not sure I completely agree" and "On the other hand" keep the conversation constructive.',
      },
      vocab: [
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác', example: 'It saves time; on the other hand, it costs more.', exampleVi: 'Nó tiết kiệm thời gian; mặt khác, nó tốn kém hơn.' },
        { en: 'I’m afraid', ipa: '/aɪm əˈfreɪd/', vi: 'tôi e rằng (cách nói lịch sự)', example: 'I am afraid I cannot agree with that timeline.', exampleVi: 'Tôi e rằng tôi không thể đồng ý với mốc thời gian đó.' },
        { en: 'not necessarily', ipa: '/nɑːt ˌnes.əˈser.əl.i/', vi: 'không hẳn là vậy', example: 'Cheaper tools are not necessarily better in the long run.', exampleVi: 'Công cụ rẻ hơn không hẳn sẽ tốt hơn về lâu dài.' },
        { en: 'overlook', ipa: '/ˌoʊ.vɚˈlʊk/', vi: 'bỏ sót, xem nhẹ', example: 'We should not overlook the maintenance costs.', exampleVi: 'Chúng ta không nên bỏ sót chi phí bảo trì.' },
        { en: 'realistic', ipa: '/ˌriː.əˈlɪs.tɪk/', vi: 'thực tế, khả thi', example: 'A two-week deadline does not sound realistic.', exampleVi: 'Hạn chót hai tuần nghe không thực tế lắm.' },
      ],
      patterns: [
        {
          en: 'I am not sure I completely agree with [idea], because [reason].',
          vi: 'Tôi không chắc mình hoàn toàn đồng ý với [ý tưởng], vì [lý do].',
          note: { vi: 'Thêm "completely" giúp câu phản biện nghe nhẹ nhàng và mở lòng hơn.', en: 'Adding "completely" softens the disagreement and invites discussion.' },
        },
        {
          en: 'That is not necessarily true. On the other hand, [alternative].',
          vi: 'Điều đó không hẳn đúng. Mặt khác, [lựa chọn khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'necessarily /ˌnes.əˈser.əl.i/',
          ipa: '/ˌnes.əˈser.əl.i/',
          tip: { vi: 'Nhấn mạnh âm "-SER-", giữ nhịp đều: nes-uh-SER-uh-lee.', en: 'Put primary stress on "-SER-": nes-uh-SER-uh-lee.' },
          example: 'not necessarily · realistic',
        },
        {
          sound: 'on the other hand /ɑːn ði ˈʌð.ɚ hænd/',
          ipa: '/ɑːn ði ˈʌð.ɚ hænd/',
          tip: { vi: '"the" đứng trước nguyên âm "other" nên đọc là /ði/ thay vì /ðə/.', en: 'Pronounce "the" as /ði/ before the vowel sound in "other".' },
          example: 'on the other hand · overlook',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Kevin', text: 'I think we should launch the new website this Friday to beat our competitors.' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'I see your point about launching early, Kevin, but I am not sure I completely agree with Friday.' },
        { speaker: 'A', speakerLabel: 'Kevin', text: 'Why not? Most of the pages look ready.' },
        { speaker: 'B', speakerLabel: 'Lan', text: 'True, they look great. On the other hand, we have not tested mobile checkout yet. Faster is not necessarily better if customers hit bugs.' },
        { speaker: 'A', speakerLabel: 'Kevin', text: 'Fair enough. Maybe Monday is more realistic.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Lan phản biện Kevin mà vẫn giữ được sự đồng thuận.', en: 'Listen to how Lan pushes back on Kevin while staying respectful.' },
        { vi: 'Làm bài tập nghe hiểu 3 câu.', en: 'Complete the 3-question listening quiz.' },
      ],
      voicePromptEn: 'I am not sure I completely agree with rushing the launch. On the other hand, testing for two extra days sounds more realistic.',
      voicePromptVi: 'Tôi không chắc mình hoàn toàn đồng ý với việc ra mắt vội. Mặt khác, kiểm tra thêm hai ngày nghe thực tế hơn.',
      nextDayTeaser: { vi: 'Ngày 3: Nhượng bộ một phần rồi chuyển hướng bằng "While it’s true that…"!', en: 'Day 3: Conceding and pivoting with "While it’s true that…"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Kevin và Lan rồi chọn đáp án đúng.', en: 'Listen to Kevin and Lan and choose the correct answers.' },
        items: [
          {
            id: 'w98d2-q1',
            question: { vi: 'Kevin muốn ra mắt trang web mới khi nào?', en: 'When does Kevin want to launch the new website?' },
            options: ['Next Monday', 'This Friday', 'Next month'],
            correctIndex: 1,
            explanation: { vi: 'Kevin nói: "I think we should launch the new website this Friday".', en: 'Kevin wants to launch this Friday.' },
          },
          {
            id: 'w98d2-q2',
            question: { vi: 'Lan lo ngại điều gì chưa được kiểm tra?', en: 'What does Lan say has not been tested yet?' },
            options: ['Mobile checkout', 'The contact form', 'Desktop colors'],
            correctIndex: 0,
            explanation: { vi: 'Lan nói: "we have not tested mobile checkout yet."', en: 'Mobile checkout has not been tested yet.' },
          },
          {
            id: 'w98d2-q3',
            question: { vi: 'Cuối cùng Kevin đồng ý phương án nào?', en: 'What does Kevin agree to at the end?' },
            options: ['Launching tonight', 'Waiting until Monday', 'Skipping mobile support'],
            correctIndex: 1,
            explanation: { vi: 'Kevin nói: "Fair enough. Maybe Monday is more realistic."', en: 'He agrees Monday is more realistic.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'conceding-and-pivoting',
      title: { vi: 'Nhượng bộ & Chuyển hướng: While it’s true that…', en: 'Conceding & Pivoting: While it’s true that…' },
      subtitle: { vi: 'While it’s true that…, Even though…, I still think…', en: 'Combine concession and counterpoint in one smooth sentence' },
      goal: {
        vi: 'Gộp cả ý đồng tình và ý phản biện vào một câu phức mạch lạc chuẩn B1.',
        en: 'Combine a concession and a counterpoint into one fluent B1 complex sentence.',
      },
      intro: {
        vi: 'Thay vì tách thành hai câu rời, mẫu câu "While it’s true that A, I still think B" giúp bạn công nhận ý đối phương ở mệnh đề đầu và nhấn mạnh lập trường của mình ở mệnh đề sau.',
        en: 'Instead of two choppy sentences, "While it’s true that A, I still think B" lets you acknowledge the other side first and land your point cleanly in the second half.',
      },
      vocab: [
        { en: 'while it’s true that', ipa: '/waɪl ɪts truː ðæt/', vi: 'mặc dù đúng là', example: 'While it is true that classes are early, they end by noon.', exampleVi: 'Mặc dù đúng là lớp học sớm, nhưng buổi trưa đã xong.' },
        { en: 'even though', ipa: '/ˈiː.vən ðoʊ/', vi: 'mặc dù', example: 'Even though the software is pricey, it cuts errors in half.', exampleVi: 'Mặc dù phần mềm đắt, nó giảm một nửa số lỗi.' },
        { en: 'nevertheless', ipa: '/ˌnev.ɚ.ðəˈles/', vi: 'tuy nhiên, dẫu vậy', example: 'The route is longer; nevertheless, it is much safer.', exampleVi: 'Tuyến đường dài hơn; dẫu vậy, nó an toàn hơn nhiều.' },
        { en: 'outweigh', ipa: '/ˌaʊtˈweɪ/', vi: 'vượt trội hơn, nặng ký hơn', example: 'The long-term benefits outweigh the initial cost.', exampleVi: 'Lợi ích lâu dài vượt trội hơn chi phí ban đầu.' },
        { en: 'concern', ipa: '/kənˈsɝːn/', vi: 'mối lo ngại', example: 'My main concern is how users will adapt.', exampleVi: 'Mối lo ngại chính của tôi là người dùng sẽ thích nghi thế nào.' },
      ],
      patterns: [
        {
          en: 'While it is true that [concession], I still believe [your point].',
          vi: 'Mặc dù đúng là [ý nhượng bộ], tôi vẫn tin rằng [ý của bạn].',
          note: { vi: 'Không dùng "but" sau mệnh đề có "While" hoặc "Even though" trong cùng một câu.', en: 'Do not add "but" after a "While" or "Even though" clause in the same sentence.' },
        },
        {
          en: 'Even though [drawback], the benefits outweigh [cost/risk].',
          vi: 'Mặc dù [nhược điểm], các lợi ích vẫn vượt trội hơn [chi phí/rủi ro].',
        },
      ],
      pronunciation: [
        {
          sound: 'even though /ˈiː.vən ðoʊ/',
          ipa: '/ˈiː.vən ðoʊ/',
          tip: { vi: 'Âm "th" trong "though" là /ð/ rung, đọc là /ðoʊ/ giống "tho", không đọc thành /θoʊ/.', en: 'Use the voiced /ð/ in "though" (/ðoʊ/), not /θ/.' },
          example: 'even though · nevertheless',
        },
        {
          sound: 'outweigh /ˌaʊtˈweɪ/',
          ipa: '/ˌaʊtˈweɪ/',
          tip: { vi: 'Nhấn âm hai "-WEIGH", đọc liền mạch hai âm tiết.', en: 'Stress the second syllable "-WEIGH".' },
          example: 'outweigh · concern',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: 'Are you sure about moving our workshop to Saturday morning? People might want to sleep in.' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'While it is true that some people prefer free Saturdays, attendance is actually higher than on weekday evenings.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Really? Even with the early start?' },
        { speaker: 'B', speakerLabel: 'Trang', text: 'Yes. Even though waking up at eight takes effort, people are much fresher and focus better. Overall, the energy benefits outweigh the early alarm.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Trang dùng "While it is true that…" và "Even though…".', en: 'Listen to how Trang uses "While it is true that…" and "Even though…".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'While it is true that commuting by train takes forty minutes, I still prefer it because I can read.',
      voicePromptVi: 'Mặc dù đúng là đi tàu mất 40 phút, tôi vẫn thích hơn vì có thể đọc sách.',
      nextDayTeaser: { vi: 'Ngày 4: Đặt câu hỏi phản biện khéo léo trong cuộc họp: "Have we considered…?"', en: 'Day 4: Respectful pushback with "Have we considered…?"' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án chính xác.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w98d3-q1',
            question: { vi: 'Sam lo ngại điều gì về buổi workshop sáng thứ Bảy?', en: 'What is Sam’s concern about a Saturday morning workshop?' },
            options: ['The room will be too small', 'People might want to sleep in', 'The trainer is unavailable'],
            correctIndex: 1,
            explanation: { vi: 'Sam nói: "People might want to sleep in."', en: 'Sam says people might want to sleep in.' },
          },
          {
            id: 'w98d3-q2',
            question: { vi: 'Theo Trang, tỷ lệ tham gia vào sáng thứ Bảy thế nào?', en: 'According to Trang, how is Saturday morning attendance?' },
            options: ['Lower than Fridays', 'Higher than weekday evenings', 'About the same as Mondays'],
            correctIndex: 1,
            explanation: { vi: 'Trang nói: "attendance is actually higher than on weekday evenings."', en: 'Attendance is higher than on weekday evenings.' },
          },
          {
            id: 'w98d3-q3',
            question: { vi: 'Trang kết luận lợi ích nào vượt trội hơn việc dậy sớm?', en: 'What benefit does Trang say outweighs the early alarm?' },
            options: ['Lower room rental', 'Better energy and focus', 'Free breakfast'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy nói mọi người tỉnh táo, tập trung hơn và "the energy benefits outweigh the early alarm."', en: 'People are fresher and focus better.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'respectful-pushback-questions',
      title: { vi: 'Đặt câu hỏi phản biện khéo léo', en: 'Respectful Pushback Using Questions' },
      subtitle: { vi: 'Have we considered…? / Another angle is…', en: 'Challenge an idea by inviting the other person to think' },
      goal: {
        vi: 'Phản biện khéo bằng câu hỏi gợi mở thay vì phủ nhận trực tiếp.',
        en: 'Challenge an idea tactfully using open questions instead of blunt rejections.',
      },
      intro: {
        vi: 'Một mẹo giao tiếp cực hiệu quả nơi công sở: thay vì nói "That won’t work", hãy hỏi "Have we considered…?" hoặc "How would that affect…?". Người nghe sẽ tự nhận ra lỗ hổng mà không cảm thấy bị công kích.',
        en: 'A top workplace skill: instead of saying "That won’t work", ask "Have we considered…?" or "How would that affect…?". It invites collaboration instead of defensiveness.',
      },
      vocab: [
        { en: 'angle', ipa: '/ˈæŋ.ɡəl/', vi: 'góc độ, khía cạnh', example: 'Another angle is how new customers will find the button.', exampleVi: 'Một góc độ khác là khách hàng mới sẽ tìm nút đó thế nào.' },
        { en: 'consider', ipa: '/kənˈsɪd.ɚ/', vi: 'cân nhắc, xem xét', example: 'Have we considered the training time needed?', exampleVi: 'Chúng ta đã cân nhắc thời gian đào tạo cần thiết chưa?' },
        { en: 'impact', ipa: '/ˈɪm.pækt/', vi: 'tác động, ảnh hưởng', example: 'How would this change impact our support team?', exampleVi: 'Thay đổi này sẽ tác động đến nhóm hỗ trợ thế nào?' },
        { en: 'unintended', ipa: '/ˌʌn.ɪnˈten.dɪd/', vi: 'ngoài ý muốn', example: 'Could there be unintended delays with that rule?', exampleVi: 'Liệu quy định đó có gây ra sự chậm trễ ngoài ý muốn không?' },
        { en: 'worth checking', ipa: '/wɝːθ ˈtʃek.ɪŋ/', vi: 'đáng để kiểm tra', example: 'That detail is definitely worth checking first.', exampleVi: 'Chi tiết đó chắc chắn đáng để kiểm tra trước.' },
      ],
      patterns: [
        {
          en: 'Have we considered [factor / risk]?',
          vi: 'Chúng ta đã cân nhắc [yếu tố / rủi ro] chưa?',
          note: { vi: 'Dùng "we" thay vì "you" để tạo cảm giác cùng một đội giải quyết vấn đề.', en: 'Using "we" instead of "you" keeps it collaborative.' },
        },
        {
          en: 'Another angle is [new perspective]. What do you think?',
          vi: 'Một góc độ khác là [góc nhìn mới]. Bạn nghĩ sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'considered /kənˈsɪd.ɚd/',
          ipa: '/kənˈsɪd.ɚd/',
          tip: { vi: 'Nhấn âm "-SID-", âm cuối "-ed" đọc nhẹ thành /d/.', en: 'Stress "-SID-" and finish with a soft /d/.' },
          example: 'considered · impact · angle',
        },
        {
          sound: 'unintended /ˌʌn.ɪnˈten.dɪd/',
          ipa: '/ˌʌn.ɪnˈten.dɪd/',
          tip: { vi: 'Nhấn chính vào "-TEN-", đọc rõ đuôi /-dɪd/.', en: 'Stress "-TEN-" and pronounce the ending /-dɪd/ clearly.' },
          example: 'unintended · worth checking',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Let us remove phone support completely and move all customer questions to chat.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'I see why chat saves time, David. Have we considered our older customers who prefer calling?' },
        { speaker: 'A', speakerLabel: 'David', text: 'Hmm, I assumed most people use chat now.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Many do, yes. Another angle is urgent billing issues—how would removing phone support impact resolution speed? Maybe keeping phone hours in the morning is worth checking.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Mai đặt 2 câu hỏi gợi mở để phản biện đề xuất của David.', en: 'Listen to how Mai uses 2 open questions to push back on David’s proposal.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'I see why that sounds faster. Have we considered how it might impact newer team members?',
      voicePromptVi: 'Tôi hiểu vì sao cách đó nghe nhanh hơn. Chúng ta đã cân nhắc xem nó ảnh hưởng thế nào đến các thành viên mới chưa?',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành tranh luận cân bằng về làm việc từ xa vs. tại văn phòng!', en: 'Day 5: Balanced debate on remote work vs. office culture!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w98d4-q1',
            question: { vi: 'David đề xuất bỏ kênh hỗ trợ nào?', en: 'Which support channel does David want to remove?' },
            options: ['Email support', 'Phone support', 'Live chat'],
            correctIndex: 1,
            explanation: { vi: 'David nói: "Let us remove phone support completely".', en: 'David suggests removing phone support completely.' },
          },
          {
            id: 'w98d4-q2',
            question: { vi: 'Nhóm khách hàng nào Mai nhắc đến đầu tiên?', en: 'Which group of customers does Mai ask about first?' },
            options: ['VIP clients', 'Older customers who prefer calling', 'International buyers'],
            correctIndex: 1,
            explanation: { vi: 'Mai hỏi: "Have we considered our older customers who prefer calling?"', en: 'She mentions older customers who prefer calling.' },
          },
          {
            id: 'w98d4-q3',
            question: { vi: 'Giải pháp trung hòa Mai gợi ý là gì?', en: 'What middle-ground idea does Mai suggest checking?' },
            options: ['Closing support on Fridays', 'Keeping phone hours in the morning', 'Hiring more chat agents'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "Maybe keeping phone hours in the morning is worth checking."', en: 'Keeping phone hours in the morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'balanced-debate-practice',
      title: { vi: 'Tranh luận cân bằng: Văn phòng hay Từ xa?', en: 'Balanced Debate: Office vs. Remote Culture' },
      subtitle: { vi: 'Kết hợp đồng ý một phần + phản biện + câu hỏi mở', en: 'Combine concession, pushback, and constructive questions' },
      goal: {
        vi: 'Trình bày phản biện đa chiều, vừa giữ được sự tôn trọng vừa bảo vệ vững lập trường.',
        en: 'Deliver a balanced counterargument that stays respectful while holding your ground.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ tổng hợp toàn bộ kỹ năng phản biện lịch sự của Tuần 98 qua một tình huống tranh luận quen thuộc: văn hóa làm việc tại văn phòng so với làm việc từ xa.',
        en: 'Today you will combine all of Week 98’s polite disagreement tools in a classic workplace debate: in-office culture versus remote work.',
      },
      vocab: [
        { en: 'spontaneous', ipa: '/spɑːnˈteɪ.ni.əs/', vi: 'tự phát, ngẫu hứng', example: 'Spontaneous hallway chats often spark good ideas.', exampleVi: 'Những cuộc trò chuyện ngẫu hứng ngoài hành lang hay nảy ra ý tưởng tốt.' },
        { en: 'isolation', ipa: '/ˌaɪ.səˈleɪ.ʃən/', vi: 'sự cô lập, tách biệt', example: 'Full-time remote work can cause feelings of isolation.', exampleVi: 'Làm việc từ xa toàn thời gian có thể gây cảm giác tách biệt.' },
        { en: 'autonomy', ipa: '/ɔːˈtɑː.nə.mi/', vi: 'quyền tự chủ', example: 'Employees value autonomy over their daily schedule.', exampleVi: 'Nhân viên trân trọng quyền tự chủ với lịch trình hằng ngày.' },
        { en: 'middle ground', ipa: '/ˈmɪd.əl ɡraʊnd/', vi: 'điểm chung, giải pháp dung hòa', example: 'Let us find a middle ground that works for both sides.', exampleVi: 'Hãy tìm một điểm dung hòa phù hợp cho cả hai phía.' },
      ],
      patterns: [
        {
          en: 'I see your point about [benefit]. While it is true that [concession], have we considered [counterpoint]?',
          vi: 'Tôi hiểu ý bạn về [lợi ích]. Mặc dù đúng là [nhượng bộ], chúng ta đã cân nhắc [ý phản biện] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'spontaneous /spɑːnˈteɪ.ni.əs/',
          ipa: '/spɑːnˈteɪ.ni.əs/',
          tip: { vi: 'Nhấn âm hai "-TEI-", đọc rõ 4 âm tiết: spon-TAY-nee-uhs.', en: 'Stress "-TEI-" across 4 clear syllables: spon-TAY-nee-uhs.' },
          example: 'spontaneous · isolation',
        },
        {
          sound: 'autonomy /ɔːˈtɑː.nə.mi/',
          ipa: '/ɔːˈtɑː.nə.mi/',
          tip: { vi: 'Nhấn âm hai "-TAH-", giữ nhẹ hai âm cuối "-nə-mi".', en: 'Stress "-TAH-" and keep the ending "-nuh-mee" light.' },
          example: 'autonomy · middle ground',
        },
      ],
      audioLines: [
        'I see your point about remote work giving people more autonomy.',
        'While it is true that solo tasks are easier at home, I am not sure I completely agree with going 100% remote.',
        'On the other hand, new hires can feel isolation without spontaneous chats in the office.',
        'Have we considered a middle ground where teams meet in person two days a week?',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn phản biện 4 câu và chú ý nhịp chuyển ý mềm mại.', en: 'Listen to the 4-line counterargument and note the smooth transitions.' },
        { vi: 'Thu âm phản biện của riêng bạn bảo vệ quan điểm ngược lại (ủng hộ làm từ xa).', en: 'Record your own polite counterargument defending full remote work.' },
      ],
      voicePromptEn: 'While it is true that office days help spontaneous chats, I still think remote teams can bond through regular check-ins.',
      voicePromptVi: 'Mặc dù đúng là ngày ở văn phòng giúp trò chuyện tự phát, tôi vẫn nghĩ nhóm làm từ xa có thể gắn kết qua các buổi trao đổi đều đặn.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao với các câu phát biểu gây tranh cãi nhẹ!', en: 'Day 6: Speed Drill responding politely to strong statements!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-polite-counterarguments',
      title: { vi: 'Phản xạ nhanh: Đỡ lời & Phản biện lịch sự', en: 'Speed Drill: Polite Counterarguments' },
      subtitle: { vi: 'Bật ngay cụm đệm trước khi nêu góc nhìn khác', en: 'React fast with softeners and balanced counterpoints' },
      goal: {
        vi: 'Phản ứng nhanh trong 5–6 giây khi nghe một ý kiến phiến diện mà không bị lúng túng.',
        en: 'Respond in 5–6 seconds to one-sided claims using polite softeners.',
      },
      intro: {
        vi: 'Trong bài luyện tốc độ hôm nay, bạn sẽ nghe một phát biểu hơi cứng nhắc và phản hồi lại thật khéo bằng các mẫu câu đã học.',
        en: 'In today’s speed drill, you will hear a strong statement and push back politely using Week 98 patterns.',
      },
      vocab: [
        { en: 'partially', ipa: '/ˈpɑːr.ʃəl.i/', vi: 'một phần', example: 'I partially agree, though there is another side.', exampleVi: 'Tôi đồng ý một phần, dù vẫn còn khía cạnh khác.' },
        { en: 'depends on', ipa: '/dɪˈpendz ɑːn/', vi: 'tùy thuộc vào', example: 'That depends on the size of the project.', exampleVi: 'Điều đó còn tùy thuộc vào quy mô dự án.' },
      ],
      patterns: [
        {
          en: 'I partially agree; however, it really depends on [factor].',
          vi: 'Tôi đồng ý một phần; tuy nhiên, điều đó còn tùy thuộc vào [yếu tố].',
        },
      ],
      pronunciation: [
        {
          sound: 'partially /ˈpɑːr.ʃəl.i/',
          ipa: '/ˈpɑːr.ʃəl.i/',
          tip: { vi: 'Đọc là /ˈpɑːr.ʃəl.i/ (PAR-shuh-lee), âm "ti" thành /ʃ/.', en: 'Pronounce "ti" as /ʃ/: PAR-shuh-lee.' },
          example: 'partially · depends on',
        },
      ],
      audioLines: [
        'I partially agree with that; however, it really depends on the team.',
        'That is a valid point, yet we should not overlook the long-term cost.',
        'While it is true that AI speeds up drafts, human review is still essential.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống phản biện nhanh.', en: 'Complete all 5 rapid counterargument prompts.' },
        { vi: 'Luôn bắt đầu bằng một cụm công nhận hoặc làm dịu.', en: 'Always start with a polite acknowledgment or softener.' },
      ],
      voicePromptEn: 'I partially agree; however, it really depends on each person’s learning style.',
      voicePromptVi: 'Tôi đồng ý một phần; tuy nhiên, điều đó còn tùy thuộc vào phong cách học của mỗi người.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp dự án phản biện lịch sự với đồng nghiệp Liam!', en: 'Day 7: Role-play a project trade-off meeting with Liam!' },
      speedDrill: [
        {
          id: 'w98-sd1',
          questionEn: '"Meetings are always a waste of time." Respond politely.',
          questionVi: '"Họp hành lúc nào cũng tốn thời gian." Hãy phản biện lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'I see your point; however, short meetings with a clear agenda can save hours of confusion.',
          hintVi: 'Dùng "I see your point; however…".',
        },
        {
          id: 'w98-sd2',
          questionEn: '"The cheapest option is always the smartest choice." Respond politely.',
          questionVi: '"Phương án rẻ nhất lúc nào cũng thông minh nhất." Phản biện nhẹ nhàng.',
          responseSeconds: 5,
          modelAnswerEn: 'That is true to some extent, but cheaper options are not necessarily better in the long run.',
          hintVi: 'Dùng "That is true to some extent, but…".',
        },
        {
          id: 'w98-sd3',
          questionEn: '"Everyone should work seven days a week to succeed." Respond politely.',
          questionVi: '"Ai cũng nên làm việc 7 ngày/tuần để thành công." Phản hồi khéo.',
          responseSeconds: 6,
          modelAnswerEn: 'While it is true that hard work matters, I still believe rest is essential for steady performance.',
          hintVi: 'Dùng "While it is true that…, I still believe…".',
        },
        {
          id: 'w98-sd4',
          questionEn: '"Let’s cancel our customer survey to save two days." Push back with a question.',
          questionVi: '"Bỏ khảo sát khách hàng để tiết kiệm 2 ngày nhé." Phản biện bằng câu hỏi.',
          responseSeconds: 5,
          modelAnswerEn: 'Have we considered how cancelling the survey might impact our product launch?',
          hintVi: 'Dùng "Have we considered…?".',
        },
        {
          id: 'w98-sd5',
          questionEn: '"Online courses are never as good as in-person classes." Respond.',
          questionVi: '"Khóa học online không bao giờ tốt bằng học trực tiếp." Phản hồi.',
          responseSeconds: 5,
          modelAnswerEn: 'I partially agree; however, it really depends on the learner’s discipline and goals.',
          hintVi: 'Dùng "I partially agree; however, it depends on…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-polite-project-pushback',
      title: { vi: 'Nhập vai: Phản biện kế hoạch dự án cùng Liam', en: 'Role-Play: Polite Pushback with Liam' },
      subtitle: { vi: 'Trao đổi về ngân sách & thời hạn ra mắt chiến dịch mới', en: 'Push back constructively on a rushed campaign plan' },
      goal: {
        vi: 'Ứng dụng trọn bộ cụm đồng ý một phần, nhượng bộ và câu hỏi phản biện trong một cuộc họp.',
        en: 'Use partial agreement, concession, and constructive questions in a realistic meeting.',
      },
      intro: {
        vi: 'Đồng nghiệp Liam muốn rút ngắn thời gian chuẩn bị chiến dịch từ 3 tuần xuống còn 1 tuần và cắt bước kiểm thử. Hãy phản biện thật khéo để bảo vệ chất lượng mà vẫn giữ hòa khí!',
        en: 'Your coworker Liam wants to cut campaign prep from 3 weeks to 1 week and skip testing. Push back tactfully to protect quality while keeping rapport strong.',
      },
      vocab: [
        { en: 'rushed', ipa: '/rʌʃt/', vi: 'vội vàng, gấp gáp', example: 'A rushed launch often leads to extra support tickets.', exampleVi: 'Ra mắt vội vàng thường dẫn đến nhiều yêu cầu hỗ trợ phát sinh.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp, phương án dung hòa', example: 'Two weeks is a reasonable compromise.', exampleVi: 'Hai tuần là một phương án dung hòa hợp lý.' },
      ],
      patterns: [
        {
          en: 'I see your point about [goal]; however, have we considered [risk]?',
          vi: 'Tôi hiểu ý bạn về [mục tiêu]; tuy nhiên, chúng ta đã cân nhắc [rủi ro] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Nhấn âm đầu "KOM-", âm cuối là /-maɪz/.', en: 'Stress "KOM-" and finish with /-maɪz/.' },
          example: 'compromise · rushed',
        },
      ],
      audioLines: [
        'I see your point about launching early, Liam; however, one week feels too tight.',
        'While it is true that we want to move fast, skipping testing could cause bugs.',
        'Have we considered a middle ground of two weeks with a quick pilot test?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đối thoại phản biện với Liam.', en: 'Complete all 4 learner turns with Liam.' },
        { vi: 'Kiểm tra lại điểm tự đánh giá theo 3 tiêu chí B1.', en: 'Check your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'I see your point about speed; however, two weeks is a safer compromise.',
      voicePromptVi: 'Tôi hiểu ý bạn về tốc độ; tuy nhiên, hai tuần là phương án dung hòa an toàn hơn.',
      nextDayTeaser: { vi: 'Tuần 99: So sánh ưu nhược điểm chi tiết & Đánh giá trade-offs!', en: 'Week 99: Pros, cons & detailed comparisons!' },
      rolePlay: {
        scenario: { vi: 'Họp nhanh với đồng nghiệp Liam về kế hoạch ra mắt chiến dịch mới.', en: 'Quick planning sync with coworker Liam about launching a new campaign.' },
        partnerName: 'Liam',
        learnerRole: 'Đồng nghiệp phụ trách chất lượng (Project Teammate)',
        lines: [
          { speaker: 'partner', en: 'Hey! I think we should launch the new campaign next Monday—just one week from now—to hit this month’s target.', vi: 'Chào bạn! Mình nghĩ mình nên chạy chiến dịch mới vào thứ Hai tuần tới—chỉ một tuần nữa thôi—để kịp chỉ tiêu tháng này.' },
          { speaker: 'learner', en: 'I see your point about hitting this month’s target, Liam; however, I am not sure one week is realistic for the design team.', vi: 'Mình hiểu ý bạn về việc đạt chỉ tiêu tháng này, Liam; tuy nhiên, mình không chắc một tuần có thực tế cho nhóm thiết kế không.', hint: { vi: 'Dùng "I see your point…; however, I am not sure…".', en: 'Use "I see your point…; however, I am not sure…".' } },
          { speaker: 'partner', en: 'We can keep it simple and skip the pilot test. Moving fast matters most right now.', vi: 'Mình có thể làm đơn giản và bỏ qua bước chạy thử. Bây giờ tốc độ là quan trọng nhất.' },
          { speaker: 'learner', en: 'While it is true that speed matters, skipping the pilot test could lead to unintended errors with customers.', vi: 'Mặc dù đúng là tốc độ quan trọng, việc bỏ bước chạy thử có thể gây ra lỗi ngoài ý muốn với khách hàng.', hint: { vi: 'Dùng "While it is true that…" để nhượng bộ rồi nêu rủi ro.', en: 'Use "While it is true that…" to concede and pivot.' } },
          { speaker: 'partner', en: 'Hmm, I guess bugs would slow us down later. What would you suggest instead?', vi: 'Ừm, đúng là có lỗi thì sau này cũng chậm lại. Bạn gợi ý thế nào?' },
          { speaker: 'learner', en: 'Have we considered a middle ground? If we take two weeks, we can run a quick three-day test first.', vi: 'Chúng ta đã cân nhắc phương án dung hòa chưa? Nếu lấy hai tuần, mình có thể chạy thử nhanh ba ngày trước.', hint: { vi: 'Đặt câu hỏi gợi mở "Have we considered…?".', en: 'Ask "Have we considered…?".' } },
          { speaker: 'partner', en: 'Two weeks with a three-day test actually sounds fair. Let’s propose that to the team.', vi: 'Hai tuần kèm chạy thử ba ngày nghe cũng hợp lý đấy. Để mình đề xuất với nhóm nhé.', },
          { speaker: 'learner', en: 'Great! I appreciate you being open to that compromise.', vi: 'Tuyệt! Cảm ơn bạn đã cởi mở với phương án dung hòa này nhé.', hint: { vi: 'Kết thúc lịch sự bằng lời cảm ơn.', en: 'Close politely with appreciation.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w98-c1', label: { vi: 'Công nhận ý đối phương trước khi phản biện', en: 'Acknowledged before pushing back' }, description: { vi: 'Dùng được "I see your point" hoặc "While it is true that…".', en: 'Used "I see your point" or "While it is true that…".' }, maxPoints: 5 },
        { id: 'w98-c2', label: { vi: 'Đặt câu hỏi gợi mở & đề xuất dung hòa', en: 'Constructive questions & compromise' }, description: { vi: 'Dùng "Have we considered…?" và đưa phương án trung hòa tự nhiên.', en: 'Used "Have we considered…?" and offered a middle ground.' }, maxPoints: 5 },
        { id: 'w98-c3', label: { vi: 'Giọng điệu bình tĩnh, chuyên nghiệp', en: 'Calm, collaborative tone' }, description: { vi: 'Giữ nhịp nói ổn định, không ngắt gắt ở từ nối.', en: 'Maintained steady pacing without harsh emphasis.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_99 = buildWeekLessons({
  weekNumber: 99,
  level: 'Level A2→B1',
  weekTitleVi: 'So sánh ưu nhược điểm chi tiết',
  weekTitleEn: 'Pros, Cons & Detailed Comparisons',
  days: [
    {
      dayNumber: 1,
      slug: 'weighing-advantages-and-drawbacks',
      title: { vi: 'Phân tích ưu & nhược điểm: Advantage, Drawback, Trade-off', en: 'Weighing Pros, Cons & Trade-offs' },
      subtitle: { vi: 'advantage, drawback, downside, benefit, trade-off', en: 'Move beyond "good thing" and "bad thing"' },
      goal: {
        vi: 'Thay thế "good/bad" bằng từ vựng B1 chính xác khi phân tích ưu nhược điểm.',
        en: 'Replace basic "good/bad" labels with precise B1 pros-and-cons vocabulary.',
      },
      intro: {
        vi: 'Ở B1, khi đánh giá một lựa chọn, bạn cần gọi tên rõ mặt lợi ("benefit / advantage"), mặt hạn chế ("drawback / downside") và sự đánh đổi ("trade-off").',
        en: 'At B1, evaluating choices means naming specific benefits, drawbacks, downsides, and trade-offs instead of just calling things "good" or "bad".',
      },
      vocab: [
        { en: 'advantage', ipa: '/ədˈvæn.t̬ɪdʒ/', vi: 'ưu điểm, lợi thế', example: 'A major advantage of this apartment is natural light.', exampleVi: 'Một ưu điểm lớn của căn hộ này là ánh sáng tự nhiên.' },
        { en: 'drawback', ipa: '/ˈdrɔː.bæk/', vi: 'nhược điểm, hạn chế', example: 'The main drawback is the noisy street outside.', exampleVi: 'Nhược điểm chính là con phố bên ngoài khá ồn.' },
        { en: 'downside', ipa: '/ˈdaʊn.saɪd/', vi: 'mặt trái, bất lợi', example: 'One downside of freelancing is irregular income.', exampleVi: 'Một mặt trái của làm tự do là thu nhập không đều.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'There is always a trade-off between price and speed.', exampleVi: 'Luôn có sự đánh đổi giữa giá cả và tốc độ.' },
        { en: 'convenience', ipa: '/kənˈviːn.jəns/', vi: 'sự tiện lợi', example: 'Online shopping offers unmatched convenience.', exampleVi: 'Mua sắm trực tuyến mang lại sự tiện lợi khó sánh.' },
      ],
      patterns: [
        {
          en: 'One major advantage of [X] is [benefit], while the main drawback is [issue].',
          vi: 'Một ưu điểm lớn của [X] là [lợi ích], trong khi nhược điểm chính là [vấn đề].',
        },
        {
          en: 'There is a clear trade-off between [A] and [B].',
          vi: 'Có một sự đánh đổi rõ ràng giữa [A] và [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'advantage /ədˈvæn.t̬ɪdʒ/',
          ipa: '/ədˈvæn.t̬ɪdʒ/',
          tip: { vi: 'Nhấn âm hai "-VAN-", âm cuối là /dʒ/ nhẹ.', en: 'Stress "-VAN-" and finish with a soft /dʒ/.' },
          example: 'advantage · drawback · downside',
        },
        {
          sound: 'convenience /kənˈviːn.jəns/',
          ipa: '/kənˈviːn.jəns/',
          tip: { vi: 'Nhấn âm "-VEEN-", giữ âm cuối /s/ rõ.', en: 'Stress "-VEEN-" and keep the final /s/ crisp.' },
          example: 'convenience · trade-off',
        },
      ],
      audioLines: [
        'One major advantage of living downtown is convenience.',
        'You can walk to cafés, offices, and transit stops in minutes.',
        'However, the main drawback is higher rent and street noise.',
        'There is always a trade-off between space and location.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng "advantage", "drawback", "trade-off".', en: 'Listen to the 4 lines and notice "advantage", "drawback", and "trade-off".' },
        { vi: 'Thu âm 2 câu nêu 1 ưu điểm và 1 nhược điểm của phương tiện công cộng.', en: 'Record 2 sentences giving one advantage and one drawback of public transit.' },
      ],
      voicePromptEn: 'One major advantage of working freelance is flexibility, while the main downside is irregular income.',
      voicePromptVi: 'Một ưu điểm lớn của làm việc tự do là sự linh hoạt, trong khi mặt trái chính là thu nhập không đều.',
      nextDayTeaser: { vi: 'Ngày 2: Đối chiếu hai lựa chọn sắc nét với Whereas, Unlike, Compared to!', en: 'Day 2: Contrasting options sharply with Whereas, Unlike, Compared to!' },
    },
    {
      dayNumber: 2,
      slug: 'highlighting-contrasts',
      title: { vi: 'Đối chiếu sắc nét: Whereas, Unlike, Compared to', en: 'Contrasting Options: Whereas, Unlike, Compared to' },
      subtitle: { vi: 'whereas, while, unlike, compared to', en: 'Put two choices side by side clearly' },
      goal: {
        vi: 'Nghe hiểu và tự đặt câu đối chiếu trực tiếp hai phương án khác nhau.',
        en: 'Understand and form direct side-by-side contrasts between two options.',
      },
      intro: {
        vi: 'Để so sánh hai sản phẩm, hai công việc hay hai thành phố, đừng chỉ dùng "but". Hãy dùng "whereas" (trong khi đó), "unlike" (không giống như) và "compared to" (so với).',
        en: 'When comparing two products, jobs, or cities, go beyond "but". Use "whereas", "unlike", and "compared to" for sharp, clear contrasts.',
      },
      vocab: [
        { en: 'whereas', ipa: '/werˈæz/', vi: 'trong khi đó (đối lập)', example: 'Plan A charges monthly, whereas Plan B bills annually.', exampleVi: 'Gói A tính phí theo tháng, trong khi gói B tính theo năm.' },
        { en: 'unlike', ipa: '/ʌnˈlaɪk/', vi: 'không giống như', example: 'Unlike the older model, this laptop charges via USB-C.', exampleVi: 'Không giống mẫu cũ, chiếc laptop này sạc qua cổng USB-C.' },
        { en: 'compared to', ipa: '/kəmˈperd tuː/', vi: 'so với', example: 'Compared to last year, our delivery times are faster.', exampleVi: 'So với năm ngoái, thời gian giao hàng của chúng tôi nhanh hơn.' },
        { en: 'in contrast', ipa: '/ɪn ˈkɑːn.træst/', vi: 'trái lại', example: 'In contrast, the smaller café feels much quieter.', exampleVi: 'Trái lại, quán cà phê nhỏ hơn cho cảm giác yên tĩnh hơn nhiều.' },
        { en: 'affordable', ipa: '/əˈfɔːr.də.bəl/', vi: 'vừa túi tiền, phải chăng', example: 'Trains are more affordable than domestic flights.', exampleVi: 'Tàu hỏa có giá phải chăng hơn các chuyến bay nội địa.' },
      ],
      patterns: [
        {
          en: '[Option A] is [feature], whereas [Option B] is [opposite feature].',
          vi: '[Phương án A] có [đặc điểm], trong khi đó [Phương án B] lại [đặc điểm đối lập].',
        },
        {
          en: 'Unlike [Option A], [Option B] offers [benefit].',
          vi: 'Không giống như [Phương án A], [Phương án B] mang lại [lợi ích].',
        },
      ],
      pronunciation: [
        {
          sound: 'whereas /werˈæz/',
          ipa: '/werˈæz/',
          tip: { vi: 'Nhấn âm hai "-AS" (/ˈæz/), đọc liền mượt từ "where" sang "as".', en: 'Stress the second syllable "-AS" (/ˈæz/).' },
          example: 'whereas · unlike · compared to',
        },
        {
          sound: 'affordable /əˈfɔːr.də.bəl/',
          ipa: '/əˈfɔːr.də.bəl/',
          tip: { vi: 'Nhấn âm "-FOR-", âm đầu /ə/ đọc rất nhẹ.', en: 'Stress "-FOR-" and keep the initial /ə/ light.' },
          example: 'affordable · in contrast',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'I am torn between two coworking spaces. How do they compare?' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Well, Hub One is right downtown, whereas Hub Two is twenty minutes away near the park.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'What about pricing and noise?' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Compared to Hub One, Hub Two is much more affordable. Also, unlike Hub One, it has quiet phone booths for calls.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'Oh, quiet booths sound essential. Hub Two might be worth the extra commute.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Sara đối chiếu Hub One và Hub Two bằng "whereas", "compared to", "unlike".', en: 'Listen to how Sara contrasts Hub One and Hub Two.' },
        { vi: 'Hoàn thành bài nghe hiểu 3 câu.', en: 'Complete the 3-question listening quiz.' },
      ],
      voicePromptEn: 'Compared to the old office, the new space is brighter, whereas the old one was closer to the train.',
      voicePromptVi: 'So với văn phòng cũ, không gian mới sáng sủa hơn, trong khi chỗ cũ lại gần ga tàu hơn.',
      nextDayTeaser: { vi: 'Ngày 3: So sánh mức độ tinh tế: far better, slightly cheaper, not nearly as…!', en: 'Day 3: Nuanced comparisons: far better, slightly cheaper, not nearly as…!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Minh và Sara rồi chọn đáp án đúng.', en: 'Listen to Minh and Sara and choose the correct answers.' },
        items: [
          {
            id: 'w99d2-q1',
            question: { vi: 'Hub Two nằm ở đâu?', en: 'Where is Hub Two located?' },
            options: ['Right downtown', 'Twenty minutes away near the park', 'Inside a shopping mall'],
            correctIndex: 1,
            explanation: { vi: 'Sara nói: "Hub Two is twenty minutes away near the park."', en: 'It is twenty minutes away near the park.' },
          },
          {
            id: 'w99d2-q2',
            question: { vi: 'So với Hub One, giá của Hub Two thế nào?', en: 'How does Hub Two’s price compare to Hub One?' },
            options: ['Much more expensive', 'About the same', 'Much more affordable'],
            correctIndex: 2,
            explanation: { vi: 'Sara nói: "Compared to Hub One, Hub Two is much more affordable."', en: 'Hub Two is much more affordable.' },
          },
          {
            id: 'w99d2-q3',
            question: { vi: 'Hub Two có gì mà Hub One không có?', en: 'What does Hub Two have that Hub One lacks?' },
            options: ['Free lunch', 'Quiet phone booths for calls', '24/7 parking'],
            correctIndex: 1,
            explanation: { vi: 'Sara nói: "unlike Hub One, it has quiet phone booths for calls."', en: 'Quiet phone booths for calls.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'nuanced-degree-comparisons',
      title: { vi: 'So sánh mức độ tinh tế: Far more / Slightly / Not nearly as', en: 'Nuanced Comparisons: Far More, Slightly, Not Nearly As' },
      subtitle: { vi: 'far more effective, slightly cheaper, not nearly as crowded', en: 'Show exact differences instead of plain "more" or "less"' },
      goal: {
        vi: 'Dùng trạng từ chỉ mức độ để nói rõ sự khác biệt lớn ("far/much") hay nhỏ ("slightly/a bit").',
        en: 'Use degree modifiers to show whether a difference is huge ("far/much") or small ("slightly/a bit").',
      },
      intro: {
        vi: 'Thay vì chỉ nói "A is cheaper than B", thêm một từ chỉ mức độ sẽ giúp thông tin chính xác gấp đôi: "slightly cheaper" (rẻ hơn chút xíu) khác hoàn toàn với "far cheaper" (rẻ hơn nhiều)!',
        en: 'Adding a degree modifier makes comparisons twice as informative: "slightly cheaper" means a tiny gap, while "far cheaper" signals a huge difference.',
      },
      vocab: [
        { en: 'far more', ipa: '/fɑːr mɔːr/', vi: 'hơn rất nhiều', example: 'Video calls are far more personal than emails.', exampleVi: 'Gọi video mang tính cá nhân hơn email rất nhiều.' },
        { en: 'slightly', ipa: '/ˈslaɪt.li/', vi: 'hơi, một chút', example: 'The express train is slightly more expensive.', exampleVi: 'Tàu nhanh đắt hơn một chút.' },
        { en: 'not nearly as', ipa: '/nɑːt ˈnɪr.li æz/', vi: 'còn lâu mới bằng', example: 'This neighborhood is not nearly as noisy as downtown.', exampleVi: 'Khu này còn lâu mới ồn bằng trung tâm.' },
        { en: 'just as', ipa: '/dʒʌst æz/', vi: 'ngang bằng, chẳng kém gì', example: 'The smaller café is just as cozy as the famous one.', exampleVi: 'Quán cà phê nhỏ ấm cúng chẳng kém gì quán nổi tiếng.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy', example: 'Fiber internet is far more reliable during storms.', exampleVi: 'Mạng cáp quang đáng tin cậy hơn nhiều khi trời bão.' },
      ],
      patterns: [
        {
          en: '[A] is [far / slightly] [more + adj / adj-er] than [B].',
          vi: '[A] [hơn nhiều / hơn chút] so với [B].',
          note: { vi: '"far" hoặc "much" nhấn mạnh chênh lệch lớn; "slightly" hoặc "a bit" chỉ chênh lệch nhỏ.', en: 'Use "far/much" for big gaps and "slightly/a bit" for small ones.' },
        },
        {
          en: '[A] is not nearly as [adj] as [B].',
          vi: '[A] không [tính từ] bằng [B] đâu (kém hơn nhiều).',
        },
      ],
      pronunciation: [
        {
          sound: 'slightly /ˈslaɪt.li/',
          ipa: '/ˈslaɪt.li/',
          tip: { vi: 'Đọc rõ cụm /sl/ ở đầu và âm /t/ chặn nhẹ trước "ly": SLAIT-lee.', en: 'Keep the /sl/ cluster crisp and hold the /t/ lightly before "-ly".' },
          example: 'slightly · far more · reliable',
        },
        {
          sound: 'not nearly as /nɑːt ˈnɪr.li æz/',
          ipa: '/nɑːt ˈnɪr.li æz/',
          tip: { vi: 'Nhấn mạnh vào "not" và "nearly", đọc nhẹ "as".', en: 'Stress "not" and "nearly", keeping "as" weak.' },
          example: 'not nearly as · just as',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena', text: 'Did you switch to the new commuter train line?' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Yes! The ticket is slightly more expensive, maybe two dollars more a week.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'Is it worth it?' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'Totally. It is far more reliable than the bus, and it is not nearly as crowded in the morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Tom dùng "slightly", "far more" và "not nearly as".', en: 'Listen to Tom using "slightly", "far more", and "not nearly as".' },
        { vi: 'Làm bài tập nghe hiểu 3 câu.', en: 'Complete the 3-question listening quiz.' },
      ],
      voicePromptEn: 'The new laptop is slightly heavier, but it is far faster and not nearly as loud as my old one.',
      voicePromptVi: 'Chiếc laptop mới nặng hơn một chút, nhưng nhanh hơn nhiều và còn lâu mới ồn bằng máy cũ của tôi.',
      nextDayTeaser: { vi: 'Ngày 4: Cân nhắc ngắn hạn vs. dài hạn với "worth the cost" & "in the long run"!', en: 'Day 4: Short-term vs. long-term decisions: "worth the cost" & "in the long run"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w99d3-q1',
            question: { vi: 'Giá vé tuyến tàu mới chênh lệch thế nào?', en: 'How does the new train ticket price compare?' },
            options: ['Far cheaper', 'Slightly more expensive', 'Twice as expensive'],
            correctIndex: 1,
            explanation: { vi: 'Tom nói: "The ticket is slightly more expensive, maybe two dollars more a week."', en: 'It is slightly more expensive.' },
          },
          {
            id: 'w99d3-q2',
            question: { vi: 'Tuyến tàu mới có ưu điểm nổi bật nào so với xe buýt?', en: 'How does the train compare to the bus in reliability?' },
            options: ['Slightly slower', 'Far more reliable', 'Just as delayed'],
            correctIndex: 1,
            explanation: { vi: 'Tom nói: "It is far more reliable than the bus".', en: 'It is far more reliable than the bus.' },
          },
          {
            id: 'w99d3-q3',
            question: { vi: 'Mức độ đông đúc buổi sáng trên tàu thế nào?', en: 'How crowded is the train in the morning?' },
            options: ['Not nearly as crowded as the bus', 'Much more crowded', 'Packed every morning'],
            correctIndex: 0,
            explanation: { vi: 'Tom nói: "it is not nearly as crowded in the morning."', en: 'Not nearly as crowded.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'short-term-vs-long-term-value',
      title: { vi: 'Đánh giá giá trị: Worth the cost & In the long run', en: 'Evaluating Value: Worth the Cost & In the Long Run' },
      subtitle: { vi: 'in the long run, short-term, worth the investment, pay off', en: 'Compare upfront effort with future payoff' },
      goal: {
        vi: 'So sánh được chi phí/nỗ lực trước mắt với giá trị lâu dài khi ra quyết định.',
        en: 'Compare upfront cost or effort against long-term value when deciding.',
      },
      intro: {
        vi: 'Nhiều lựa chọn lúc đầu có vẻ tốn kém hoặc mất công, nhưng về lâu dài lại rất hời. Hôm nay bạn sẽ dùng "in the long run", "worth the investment" và "pay off" để giải thích điều đó.',
        en: 'Some choices look pricey upfront but save money or stress later. Today you will practice "in the long run", "worth the investment", and "pay off".',
      },
      vocab: [
        { en: 'in the long run', ipa: '/ɪn ðə lɔːŋ rʌn/', vi: 'về lâu dài', example: 'Buying quality shoes saves money in the long run.', exampleVi: 'Mua giày chất lượng giúp tiết kiệm tiền về lâu dài.' },
        { en: 'worth the investment', ipa: '/wɝːθ ði ɪnˈvest.mənt/', vi: 'đáng đầu tư', example: 'An ergonomic chair is worth the investment.', exampleVi: 'Một chiếc ghế công thái học rất đáng đầu tư.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'đem lại kết quả xứng đáng', example: 'All those evening practice hours will pay off.', exampleVi: 'Tất cả những giờ luyện tập buổi tối đó sẽ được đền đáp xứng đáng.' },
        { en: 'upfront', ipa: '/ˌʌpˈfrʌnt/', vi: 'trước mắt, trả trước', example: 'The upfront cost is higher, but maintenance is free.', exampleVi: 'Chi phí ban đầu cao hơn, nhưng bảo trì miễn phí.' },
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, duy trì lâu dài được', example: 'Thirty minutes a day is a sustainable pace.', exampleVi: 'Ba mươi phút mỗi ngày là nhịp độ bền vững.' },
      ],
      patterns: [
        {
          en: 'Although the upfront cost is [higher], it is worth the investment in the long run.',
          vi: 'Dù chi phí ban đầu [cao hơn], nó rất đáng đầu tư về lâu dài.',
        },
        {
          en: '[Effort] may take time now, but it will pay off later.',
          vi: '[Nỗ lực] có thể mất thời gian lúc này, nhưng sau này sẽ đem lại kết quả xứng đáng.',
        },
      ],
      pronunciation: [
        {
          sound: 'investment /ɪnˈvest.mənt/',
          ipa: '/ɪnˈvest.mənt/',
          tip: { vi: 'Nhấn âm hai "-VEST-", giữ nhẹ âm /t/ cuối.', en: 'Stress "-VEST-" and finish lightly on /t/.' },
          example: 'worth the investment · upfront',
        },
        {
          sound: 'sustainable /səˈsteɪ.nə.bəl/',
          ipa: '/səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nhấn âm "-STAY-", đọc mượt 4 âm tiết: suh-STAY-nuh-buhl.', en: 'Stress "-STAY-" across 4 smooth syllables.' },
          example: 'sustainable · in the long run',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nga', text: 'Are you going with the basic espresso machine or the mid-range one?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'I am leaning toward the mid-range one. The upfront price is higher, whereas the basic one breaks down easily.' },
        { speaker: 'A', speakerLabel: 'Nga', text: 'So you think the extra money is worth the investment?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Definitely. Since I make coffee every morning, it will pay off in the long run and save me café trips.' },
      ],
      missionSteps: [
        { vi: 'Nghe lý do Ben chọn máy pha cà phê tầm trung.', en: 'Listen to why Ben chooses the mid-range espresso machine.' },
        { vi: 'Trả lời 3 câu hỏi nghe hiểu.', en: 'Answer the 3 listening quiz questions.' },
      ],
      voicePromptEn: 'The upfront cost is higher, but it is worth the investment because it saves money in the long run.',
      voicePromptVi: 'Chi phí ban đầu cao hơn, nhưng rất đáng đầu tư vì nó tiết kiệm tiền về lâu dài.',
      nextDayTeaser: { vi: 'Ngày 5: So sánh trọn vẹn hai lựa chọn cuộc sống (Thành phố vs. Ngoại ô)!', en: 'Day 5: Comparing two real-life options in full!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen to the dialogue and choose the correct details.' },
        items: [
          {
            id: 'w99d4-q1',
            question: { vi: 'Ben đang nghiêng về lựa chọn nào?', en: 'Which machine is Ben leaning toward?' },
            options: ['The basic one', 'The mid-range one', 'The most expensive commercial one'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "I am leaning toward the mid-range one."', en: 'He is leaning toward the mid-range one.' },
          },
          {
            id: 'w99d4-q2',
            question: { vi: 'Nhược điểm của máy cơ bản là gì?', en: 'What is the drawback of the basic model?' },
            options: ['It is too heavy', 'It breaks down easily', 'It has no warranty'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "whereas the basic one breaks down easily."', en: 'The basic one breaks down easily.' },
          },
          {
            id: 'w99d4-q3',
            question: { vi: 'Vì sao Ben tin máy tầm trung sẽ sinh lời về lâu dài?', en: 'Why does Ben think it will pay off in the long run?' },
            options: ['He can resell it', 'He makes coffee every morning and will save café trips', 'It uses cheaper beans'],
            correctIndex: 1,
            explanation: { vi: 'Anh ấy tự pha cà phê mỗi sáng và sẽ tiết kiệm tiền ra quán.', en: 'He makes coffee every morning and saves café trips.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'comparing-two-real-life-options',
      title: { vi: 'So sánh hai lựa chọn thực tế: Thành phố hay Ngoại ô?', en: 'Comparing Two Options: City vs. Suburbs' },
      subtitle: { vi: 'Kết hợp pros/cons, đối chiếu và đánh giá dài hạn', en: 'Combine pros, cons, modifiers, and long-term value' },
      goal: {
        vi: 'Trình bày bài so sánh 40 giây rõ ràng giữa hai lựa chọn quen thuộc trong đời sống.',
        en: 'Deliver a clear 40-second comparison between two everyday lifestyle options.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép toàn bộ công cụ của Tuần 99 để so sánh hai lựa chọn sống: trung tâm thành phố và vùng ngoại ô yên tĩnh.',
        en: 'Today you will combine all of Week 99’s tools to compare two living options: downtown city life versus the quieter suburbs.',
      },
      vocab: [
        { en: 'suburbs', ipa: '/ˈsʌb.ɝːbz/', vi: 'vùng ngoại ô', example: 'The suburbs offer bigger apartments for the same rent.', exampleVi: 'Vùng ngoại ô có căn hộ rộng hơn với cùng mức tiền thuê.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'quãng đường đi làm hằng ngày', example: 'A shorter commute gives me an extra hour every day.', exampleVi: 'Quãng đường đi làm ngắn hơn cho tôi thêm một tiếng mỗi ngày.' },
        { en: 'amenities', ipa: '/əˈmen.ə.t̬iz/', vi: 'tiện ích xung quanh', example: 'Downtown has endless amenities within walking distance.', exampleVi: 'Trung tâm có vô số tiện ích trong tầm đi bộ.' },
        { en: 'peaceful', ipa: '/ˈpiːs.fəl/', vi: 'yên bình', example: 'Evenings in the suburbs are far more peaceful.', exampleVi: 'Buổi tối ở ngoại ô yên bình hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'When comparing [A] and [B], [A] offers [pro], whereas [B] is [far more / slightly] [adj].',
          vi: 'Khi so sánh [A] và [B], [A] mang lại [ưu điểm], trong khi [B] lại [tính từ mức độ] hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'amenities /əˈmen.ə.t̬iz/',
          ipa: '/əˈmen.ə.t̬iz/',
          tip: { vi: 'Nhấn âm "-MEN-", âm /t/ trước "-ies" đọc lướt nhẹ /t̬/.', en: 'Stress "-MEN-" and flap the /t/ lightly before "-ies".' },
          example: 'amenities · suburbs · commute',
        },
        {
          sound: 'peaceful /ˈpiːs.fəl/',
          ipa: '/ˈpiːs.fəl/',
          tip: { vi: 'Kéo dài nguyên âm /iː/ ở "peace" để không nhầm với âm ngắn.', en: 'Hold the long /iː/ in "peace".' },
          example: 'peaceful · trade-off',
        },
      ],
      audioLines: [
        'When comparing city living and the suburbs, there is a clear trade-off between convenience and space.',
        'Living downtown gives you endless amenities, whereas the suburbs are far more peaceful and affordable.',
        'One drawback of the suburbs is a longer commute, though remote work makes that slightly easier.',
        'In the long run, choosing the suburbs pays off if you value quiet evenings and extra room.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn so sánh 4 câu và chú ý các từ nối đối chiếu.', en: 'Listen to the 4-line comparison and note the contrast linkers.' },
        { vi: 'Thu âm bài so sánh của bạn giữa học nhóm trực tiếp và học qua video call.', en: 'Record your own comparison between in-person classes and video classes.' },
      ],
      voicePromptEn: 'Living downtown offers great convenience, whereas the suburbs are far more peaceful and slightly cheaper.',
      voicePromptVi: 'Sống ở trung tâm mang lại sự tiện lợi tuyệt vời, trong khi ngoại ô yên bình hơn nhiều và rẻ hơn một chút.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao so sánh ưu nhược điểm!', en: 'Day 6: Speed Drill on pros, cons, and nuanced comparisons!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-pros-cons',
      title: { vi: 'Phản xạ nhanh: So sánh ưu nhược điểm', en: 'Speed Drill: Pros, Cons & Comparisons' },
      subtitle: { vi: 'Bật nhanh advantage, drawback, whereas, far more, slightly', en: 'Contrast options smoothly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ bật ra câu so sánh có mức độ và từ nối đối lập trong thời gian ngắn.',
        en: 'Produce nuanced comparisons and pros/cons statements rapidly.',
      },
      intro: {
        vi: 'Hãy giữ câu trả lời ngắn gọn nhưng sắc nét: nêu rõ mức độ ("far / slightly") hoặc một cặp ưu – nhược điểm rõ ràng.',
        en: 'Keep answers tight and sharp: include a clear degree modifier ("far / slightly") or a crisp pro-and-con pair.',
      },
      vocab: [
        { en: 'by contrast', ipa: '/baɪ ˈkɑːn.træst/', vi: 'ngược lại, đối lập lại', example: 'By contrast, cycling costs almost nothing.', exampleVi: 'Ngược lại, đi xe đạp hầu như không tốn chi phí.' },
        { en: 'equally', ipa: '/ˈiː.kwə.li/', vi: 'ngang nhau, tương đương', example: 'Both options are equally reliable.', exampleVi: 'Cả hai lựa chọn đều đáng tin cậy ngang nhau.' },
      ],
      patterns: [
        {
          en: 'One advantage is [pro]; by contrast, the downside is [con].',
          vi: 'Một ưu điểm là [mặt lợi]; ngược lại, mặt trái là [mặt hại].',
        },
      ],
      pronunciation: [
        {
          sound: 'equally /ˈiː.kwə.li/',
          ipa: '/ˈiː.kwə.li/',
          tip: { vi: 'Nhấn âm đầu "EE-", đọc rõ âm /kw/ ở giữa.', en: 'Stress "EE-" and keep the /kw/ glide clear.' },
          example: 'equally · by contrast',
        },
      ],
      audioLines: [
        'One major advantage of public transit is low cost, whereas driving offers more flexibility.',
        'Typing notes is slightly faster, though handwriting is far better for memory.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu hỏi phản xạ so sánh.', en: 'Complete all 5 comparison speed drills.' },
        { vi: 'Đọc rõ âm cuối của "advantage", "drawback", "slightly".', en: 'Pronounce endings clearly on "advantage", "drawback", and "slightly".' },
      ],
      voicePromptEn: 'One advantage of e-books is convenience, whereas paper books are far easier on the eyes.',
      voicePromptVi: 'Một ưu điểm của sách điện tử là sự tiện lợi, trong khi sách giấy dễ chịu cho mắt hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tư vấn so sánh hai gói dịch vụ/khóa học cho bạn bè!', en: 'Day 7: Role-play advising a friend on two real options!' },
      speedDrill: [
        {
          id: 'w99-sd1',
          questionEn: 'Name one advantage and one drawback of working at a café.',
          questionVi: 'Nêu một ưu điểm và một nhược điểm của việc làm ở quán cà phê.',
          responseSeconds: 6,
          modelAnswerEn: 'One advantage is the lively atmosphere, while the main drawback is background noise.',
          hintVi: 'Dùng "One advantage is…, while the main drawback is…".',
        },
        {
          id: 'w99-sd2',
          questionEn: 'Compare buying a used laptop vs. a brand-new one using "far" or "slightly".',
          questionVi: 'So sánh mua laptop cũ và mới có dùng "far" hoặc "slightly".',
          responseSeconds: 5,
          modelAnswerEn: 'A used laptop is far cheaper, though a new one is slightly more reliable.',
          hintVi: 'Dùng "far" cho chênh lệch lớn, "slightly" cho chênh lệch nhỏ.',
        },
        {
          id: 'w99-sd3',
          questionEn: 'Contrast small companies and big corporations using "whereas".',
          questionVi: 'Đối chiếu công ty nhỏ và tập đoàn lớn bằng "whereas".',
          responseSeconds: 6,
          modelAnswerEn: 'Small companies move faster, whereas big corporations offer more structured training.',
          hintVi: 'Đặt "whereas" nối hai mệnh đề đối lập.',
        },
        {
          id: 'w99-sd4',
          questionEn: 'Why is learning a skill slowly better "in the long run"?',
          questionVi: 'Vì sao học một kỹ năng từ từ lại tốt hơn về lâu dài?',
          responseSeconds: 5,
          modelAnswerEn: 'It feels slower upfront, but steady habits pay off in the long run.',
          hintVi: 'Dùng "upfront" và "in the long run".',
        },
        {
          id: 'w99-sd5',
          questionEn: 'Compare bus vs. motorbike using "not nearly as… as".',
          questionVi: 'So sánh xe buýt và xe máy dùng "not nearly as… as".',
          responseSeconds: 5,
          modelAnswerEn: 'The bus is not nearly as flexible as a motorbike, but it is safer in the rain.',
          hintVi: 'Dùng "not nearly as + adj + as".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-advising-on-options',
      title: { vi: 'Nhập vai: Tư vấn chọn khóa học/gói tập cùng Emma', en: 'Role-Play: Comparing Two Options with Emma' },
      subtitle: { vi: 'Giúp bạn thân Emma chọn giữa hai phòng tập gần nhà', en: 'Help your friend Emma weigh pros and cons of two gyms' },
      goal: {
        vi: 'So sánh chi tiết hai lựa chọn bằng ưu/nhược điểm, mức độ chênh lệch và giá trị lâu dài.',
        en: 'Compare two options using pros/cons, degree modifiers, and long-term value.',
      },
      intro: {
        vi: 'Bạn thân Emma đang phân vân giữa hai phòng tập: CityFit (gần nhà, giá cao hơn) và FlexGym (xa hơn 15 phút, giá rẻ hơn). Hãy giúp Emma phân tích thật rõ ràng!',
        en: 'Your friend Emma is choosing between two gyms: CityFit (close by, pricier) and FlexGym (15 minutes away, cheaper). Help her compare the trade-offs!',
      },
      vocab: [
        { en: 'membership', ipa: '/ˈmem.bɚ.ʃɪp/', vi: 'gói hội viên', example: 'The annual membership includes group classes.', exampleVi: 'Gói hội viên năm bao gồm các lớp tập nhóm.' },
        { en: 'stick with', ipa: '/stɪk wɪð/', vi: 'kiên trì theo đuổi', example: 'A closer gym is easier to stick with.', exampleVi: 'Phòng tập gần nhà dễ duy trì lâu dài hơn.' },
      ],
      patterns: [
        {
          en: 'Compared to [B], [A] is [slightly/far] [adj], so in the long run…',
          vi: 'So với [B], [A] [hơn chút/hơn nhiều], nên về lâu dài…',
        },
      ],
      pronunciation: [
        {
          sound: 'membership /ˈmem.bɚ.ʃɪp/',
          ipa: '/ˈmem.bɚ.ʃɪp/',
          tip: { vi: 'Nhấn âm đầu "MEM-", đọc rõ âm /ʃ/ ở "-ship".', en: 'Stress "MEM-" and pronounce /ʃ/ clearly in "-ship".' },
          example: 'membership · stick with',
        },
      ],
      audioLines: [
        'One major advantage of CityFit is that it is five minutes away.',
        'FlexGym is slightly cheaper, whereas CityFit is far easier to stick with on rainy days.',
        'In the long run, paying a bit more is worth the investment.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt tư vấn so sánh cho Emma.', en: 'Complete all 4 advising turns with Emma.' },
        { vi: 'Kiểm tra lại kết quả theo 3 tiêu chí B1.', en: 'Review your performance with the 3 rubric criteria.' },
      ],
      voicePromptEn: 'Compared to FlexGym, CityFit is slightly pricier, but it is far easier to stick with in the long run.',
      voicePromptVi: 'So với FlexGym, CityFit đắt hơn một chút, nhưng về lâu dài lại dễ duy trì hơn nhiều.',
      nextDayTeaser: { vi: 'Tuần 100: Đưa ra giải pháp & Đề xuất cải tiến công việc thực tế!', en: 'Week 100: Proposing solutions & improvements!' },
      rolePlay: {
        scenario: { vi: 'Uống cà phê và giúp bạn thân Emma so sánh hai phòng tập CityFit và FlexGym.', en: 'Over coffee, helping your friend Emma compare two gyms: CityFit and FlexGym.' },
        partnerName: 'Emma',
        learnerRole: 'Bạn thân tư vấn (Trusted Friend)',
        lines: [
          { speaker: 'partner', en: 'I really need to pick a gym this week. CityFit is five minutes from my place, while FlexGym is twenty minutes away. How should I decide?', vi: 'Tuần này mình phải chọn một phòng tập rồi. CityFit cách nhà 5 phút, còn FlexGym cách 20 phút. Mình nên quyết định sao đây?' },
          { speaker: 'learner', en: 'There is a clear trade-off between distance and price. One major advantage of CityFit is convenience, whereas FlexGym is more affordable.', vi: 'Đây là sự đánh đổi rõ ràng giữa khoảng cách và giá cả. Một ưu điểm lớn của CityFit là sự tiện lợi, trong khi FlexGym có giá dễ chịu hơn.', hint: { vi: 'Dùng "trade-off", "advantage" và "whereas".', en: 'Use "trade-off", "advantage", and "whereas".' } },
          { speaker: 'partner', en: 'True! FlexGym is about fifteen dollars cheaper per month. Is that difference big enough?', vi: 'Đúng rồi! FlexGym rẻ hơn khoảng 15 đô mỗi tháng. Chênh lệch đó có đáng kể không?' },
          { speaker: 'learner', en: 'Compared to CityFit, FlexGym is only slightly cheaper, and it is not nearly as convenient on busy weeknights.', vi: 'So với CityFit, FlexGym chỉ rẻ hơn một chút thôi, và còn lâu mới tiện bằng vào những tối trong tuần bận rộn.', hint: { vi: 'Dùng "slightly" và "not nearly as… as".', en: 'Use "slightly" and "not nearly as… as".' } },
          { speaker: 'partner', en: 'Good point—I know I get lazy when it rains. What about the equipment?', vi: 'Hợp lý đấy—mình biết mình hay lười khi trời mưa. Thế còn máy móc thì sao?' },
          { speaker: 'learner', en: 'Both are equally well-equipped, though CityFit has slightly newer machines. The main downside of CityFit is just the higher upfront membership.', vi: 'Cả hai trang bị tốt ngang nhau, dù CityFit có máy mới hơn chút. Mặt trái chính của CityFit chỉ là phí hội viên ban đầu cao hơn thôi.', hint: { vi: 'Dùng "equally" hoặc "downside".', en: 'Use "equally" or "downside".' } },
          { speaker: 'partner', en: 'So overall, which one would you pick if you were me?', vi: 'Vậy nhìn chung, nếu là mình bạn sẽ chọn chỗ nào?' },
          { speaker: 'learner', en: 'I would pick CityFit. It is far easier to stick with, so it is worth the investment in the long run.', vi: 'Mình sẽ chọn CityFit. Nó dễ duy trì hơn nhiều, nên về lâu dài rất đáng đầu tư.', hint: { vi: 'Chốt bằng "worth the investment" và "in the long run".', en: 'Wrap up with "worth the investment" and "in the long run".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w99-c1', label: { vi: 'Dùng chuẩn từ vựng ưu/nhược điểm & đánh đổi', en: 'Accurate pros, cons & trade-off vocabulary' }, description: { vi: 'Sử dụng tự nhiên advantage, downside/drawback, trade-off.', en: 'Used advantage, downside/drawback, and trade-off naturally.' }, maxPoints: 5 },
        { id: 'w99-c2', label: { vi: 'So sánh mức độ & đối chiếu sắc nét', en: 'Nuanced modifiers & contrast linkers' }, description: { vi: 'Kết hợp được whereas, compared to, slightly, far, not nearly as.', en: 'Combined whereas, compared to, slightly, far, or not nearly as.' }, maxPoints: 5 },
        { id: 'w99-c3', label: { vi: 'Đánh giá được giá trị dài hạn', en: 'Long-term value reasoning' }, description: { vi: 'Chốt được bằng in the long run / worth the investment.', en: 'Concluded with in the long run / worth the investment.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_100 = buildWeekLessons({
  weekNumber: 100,
  level: 'Level A2→B1',
  weekTitleVi: 'Đưa ra giải pháp & Đề xuất cải tiến',
  weekTitleEn: 'Proposing Solutions & Improvements',
  days: [
    {
      dayNumber: 1,
      slug: 'identifying-root-causes',
      title: { vi: 'Chỉ ra nguyên nhân gốc rễ & Điểm nghẽn', en: 'Identifying Root Causes & Bottlenecks' },
      subtitle: { vi: 'root cause, bottleneck, inefficient, address the issue', en: 'Describe what is broken clearly before fixing it' },
      goal: {
        vi: 'Mô tả chính xác vấn đề và nguyên nhân gốc rễ trong công việc hoặc sinh hoạt hằng ngày.',
        en: 'Describe a problem and its root cause clearly before proposing a fix.',
      },
      intro: {
        vi: 'Chào mừng Tuần 100! Muốn đề xuất giải pháp thuyết phục, trước tiên bạn cần gọi tên đúng nguyên nhân gốc rễ ("root cause") và điểm nghẽn ("bottleneck") thay vì chỉ than phiền chung chung.',
        en: 'Welcome to Week 100! To propose a convincing solution, start by naming the root cause and bottleneck clearly instead of complaining vaguely.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'Unclear instructions are the root cause of these errors.', exampleVi: 'Hướng dẫn không rõ là nguyên nhân gốc rễ của các lỗi này.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'điểm nghẽn, nút thắt cổ chai', example: 'Manual approval has become a major bottleneck.', exampleVi: 'Việc duyệt thủ công đã trở thành điểm nghẽn lớn.' },
        { en: 'inefficient', ipa: '/ˌɪn.ɪˈfɪʃ.ənt/', vi: 'kém hiệu quả, tốn công', example: 'Copying data into three spreadsheets is inefficient.', exampleVi: 'Chép dữ liệu vào ba bảng tính rất kém hiệu quả.' },
        { en: 'address the issue', ipa: '/əˈdres ði ˈɪʃ.uː/', vi: 'giải quyết vấn đề', example: 'We need to address the issue before Friday.', exampleVi: 'Chúng ta cần giải quyết vấn đề này trước thứ Sáu.' },
        { en: 'recurring', ipa: '/rɪˈkɝː.ɪŋ/', vi: 'lặp đi lặp lại', example: 'Late handoffs have become a recurring problem.', exampleVi: 'Bàn giao trễ đã thành vấn đề lặp đi lặp lại.' },
      ],
      patterns: [
        {
          en: 'The root cause of [problem] seems to be [cause].',
          vi: 'Nguyên nhân gốc rễ của [vấn đề] có vẻ là [nguyên nhân].',
          note: { vi: 'Dùng "seems to be" để nghe khách quan và tránh đổ lỗi cá nhân.', en: 'Use "seems to be" to sound objective rather than blaming people.' },
        },
        {
          en: 'Right now, [process] is a bottleneck because [reason].',
          vi: 'Hiện tại, [quy trình] đang là điểm nghẽn vì [lý do].',
        },
      ],
      pronunciation: [
        {
          sound: 'bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/ˈbɑː.t̬əl.nek/',
          tip: { vi: 'Nhấn âm đầu "BOT-", chữ "tt" đọc lướt như /t̬/ nhẹ.', en: 'Stress "BOT-" and use a light flap /t̬/ in the middle.' },
          example: 'bottleneck · root cause',
        },
        {
          sound: 'inefficient /ˌɪn.ɪˈfɪʃ.ənt/',
          ipa: '/ˌɪn.ɪˈfɪʃ.ənt/',
          tip: { vi: 'Nhấn âm "-FI-", âm "ci" đọc là /ʃ/: in-uh-FISH-uhnt.', en: 'Stress "-FI-" and pronounce "ci" as /ʃ/.' },
          example: 'inefficient · recurring',
        },
      ],
      audioLines: [
        'We have noticed a recurring delay in sending client invoices.',
        'The root cause seems to be that two teams enter the same numbers twice.',
        'That manual check has become a real bottleneck every Thursday.',
        'It is inefficient, so we should address the issue this week.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mô tả vấn đề và chú ý cách dùng "root cause", "bottleneck".', en: 'Listen to the 4 problem-framing lines.' },
        { vi: 'Thu âm 2 câu mô tả một điểm nghẽn nhỏ trong công việc hoặc việc học của bạn.', en: 'Record 2 sentences describing a small bottleneck in your work or study.' },
      ],
      voicePromptEn: 'The root cause of our morning rush seems to be packing bags late. It has become a recurring bottleneck.',
      voicePromptVi: 'Nguyên nhân gốc rễ của sự vội vã buổi sáng có vẻ là do chuẩn bị túi đồ muộn. Nó đã thành một điểm nghẽn lặp đi lặp lại.',
      nextDayTeaser: { vi: 'Ngày 2: Đề xuất giải pháp thực tế với "One solution would be to…"!', en: 'Day 2: Suggesting practical fixes with "One solution would be to…"!' },
    },
    {
      dayNumber: 2,
      slug: 'suggesting-practical-fixes',
      title: { vi: 'Đề xuất giải pháp thực tế: One solution would be to…', en: 'Suggesting Practical Fixes' },
      subtitle: { vi: 'One solution would be to…, We could streamline…, automate', en: 'Pitch clear, actionable solutions calmly' },
      goal: {
        vi: 'Nghe nhận diện giải pháp được đề xuất và biết cách mở lời gợi ý hành động cụ thể.',
        en: 'Catch proposed solutions in speech and pitch concrete fixes smoothly.',
      },
      intro: {
        vi: 'Khi đã chỉ ra vấn đề, hãy chuyển ngay sang giải pháp bằng "One solution would be to…" hoặc "We could streamline this by…". Cụm này vừa lịch sự vừa tập trung vào hành động.',
        en: 'Once the issue is clear, pivot straight to action with "One solution would be to…" or "We could streamline this by…".',
      },
      vocab: [
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, làm cho trơn tru hơn', example: 'We can streamline the onboarding checklist.', exampleVi: 'Chúng ta có thể tinh gọn danh sách hướng dẫn nhân viên mới.' },
        { en: 'automate', ipa: '/ˈɔː.t̬ə.meɪt/', vi: 'tự động hóa', example: 'Let us automate the weekly reminder email.', exampleVi: 'Hãy tự động hóa email nhắc nhở hằng tuần.' },
        { en: 'template', ipa: '/ˈtem.plət/', vi: 'mẫu có sẵn', example: 'Using a shared template saves twenty minutes per report.', exampleVi: 'Dùng mẫu chung giúp tiết kiệm 20 phút cho mỗi báo cáo.' },
        { en: 'assign', ipa: '/əˈsaɪn/', vi: 'phân công', example: 'We should assign one person to review final drafts.', exampleVi: 'Chúng ta nên phân công một người duyệt bản nháp cuối.' },
        { en: 'practical', ipa: '/ˈpræk.tɪ.kəl/', vi: 'thiết thực, khả thi', example: 'That sounds like a practical first step.', exampleVi: 'Nghe có vẻ là một bước đầu tiên rất thiết thực.' },
      ],
      patterns: [
        {
          en: 'One solution would be to [verb] [object].',
          vi: 'Một giải pháp sẽ là [làm gì đó].',
        },
        {
          en: 'We could streamline [process] by [verb-ing].',
          vi: 'Chúng ta có thể tinh gọn [quy trình] bằng cách [làm gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline /ˈstriːm.laɪn/',
          ipa: '/ˈstriːm.laɪn/',
          tip: { vi: 'Đọc rõ cụm 3 phụ âm /str/ ở đầu từ, nhấn vào "STREAM-".', en: 'Pronounce the /str/ cluster cleanly and stress "STREAM-".' },
          example: 'streamline · template',
        },
        {
          sound: 'automate /ˈɔː.t̬ə.meɪt/',
          ipa: '/ˈɔː.t̬ə.meɪt/',
          tip: { vi: 'Nhấn âm đầu "AW-", âm /t/ giữa đọc lướt thành flap /t̬/.', en: 'Stress "AW-" and flap the middle /t/ lightly.' },
          example: 'automate · practical',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chris', text: 'Our customer support inbox gets messy every Monday morning.' },
        { speaker: 'B', speakerLabel: 'vy', text: 'Right, because everyone replies from different folders. One solution would be to use a shared template for common questions.' },
        { speaker: 'A', speakerLabel: 'Chris', text: 'That is practical. Anything else?' },
        { speaker: 'B', speakerLabel: 'Vy', text: 'We could also streamline sorting by automating tags for billing and shipping.' },
      ],
      missionSteps: [
        { vi: 'Nghe hai giải pháp Vy đề xuất cho Chris.', en: 'Listen to the two fixes Vy suggests to Chris.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'One solution would be to create a shared template. We could also streamline approvals by assigning one reviewer.',
      voicePromptVi: 'Một giải pháp là tạo một mẫu dùng chung. Chúng ta cũng có thể tinh gọn việc duyệt bằng cách phân công một người phụ trách.',
      nextDayTeaser: { vi: 'Ngày 3: Đề xuất nâng cấp & cải tiến khéo léo với "It might help if we…"!', en: 'Day 3: Recommending upgrades with "It might help if we…"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w100d2-q1',
            question: { vi: 'Vấn đề được nêu ra vào sáng thứ Hai là gì?', en: 'What problem happens every Monday morning?' },
            options: ['The website goes down', 'The customer support inbox gets messy', 'Staff arrive late'],
            correctIndex: 1,
            explanation: { vi: 'Chris nói: "Our customer support inbox gets messy every Monday morning."', en: 'The customer support inbox gets messy.' },
          },
          {
            id: 'w100d2-q2',
            question: { vi: 'Giải pháp đầu tiên của Vy là gì?', en: 'What is Vy’s first solution?' },
            options: ['Hire two interns', 'Use a shared template for common questions', 'Delete old emails'],
            correctIndex: 1,
            explanation: { vi: 'Vy gợi ý: "One solution would be to use a shared template for common questions."', en: 'Use a shared template for common questions.' },
          },
          {
            id: 'w100d2-q3',
            question: { vi: 'Vy đề xuất tự động hóa phần nào?', en: 'What does Vy suggest automating?' },
            options: ['Tags for billing and shipping', 'Phone greetings', 'Weekly invoices'],
            correctIndex: 0,
            explanation: { vi: 'Cô ấy nói: "by automating tags for billing and shipping."', en: 'Automating tags for billing and shipping.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'recommending-improvements',
      title: { vi: 'Đề xuất cải tiến khéo léo: It might help if we…', en: 'Recommending Improvements Tactfully' },
      subtitle: { vi: 'It might help if we…, I’d recommend upgrading…, clarify', en: 'Suggest upgrades without sounding bossy' },
      goal: {
        vi: 'Biết cách đề xuất cải tiến quy trình hoặc sản phẩm một cách mềm mại, dễ tiếp thu.',
        en: 'Recommend improvements tactfully so teammates feel encouraged rather than criticized.',
      },
      intro: {
        vi: 'Khi góp ý cải tiến cho sản phẩm hoặc cách làm của đồng nghiệp, dùng "It might help if we…" hoặc "I’d recommend…" sẽ nghe mang tính xây dựng hơn nhiều so với "You should…".',
        en: 'When suggesting improvements, "It might help if we…" or "I’d recommend…" sounds much more constructive than "You should…".',
      },
      vocab: [
        { en: 'upgrade', ipa: '/ʌpˈɡreɪd/', vi: 'nâng cấp', example: 'I would recommend upgrading our microphone before the webinar.', exampleVi: 'Tôi khuyên nên nâng cấp micro trước buổi hội thảo.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'It might help if we clarify the deadline in the subject line.', exampleVi: 'Sẽ hữu ích nếu chúng ta làm rõ hạn chót ngay ở dòng tiêu đề.' },
        { en: 'feedback', ipa: '/ˈfiːd.bæk/', vi: 'phản hồi, góp ý', example: 'Early user feedback helped us improve the menu.', exampleVi: 'Phản hồi sớm từ người dùng giúp chúng tôi cải thiện menu.' },
        { en: 'prevent', ipa: '/prɪˈvent/', vi: 'ngăn ngừa, tránh', example: 'Adding a confirmation pop-up prevents accidental clicks.', exampleVi: 'Thêm hộp thoại xác nhận giúp tránh bấm nhầm.' },
        { en: 'smooth', ipa: '/smuːð/', vi: 'mượt mà, trôi chảy', example: 'A quick checklist makes handoffs much smoother.', exampleVi: 'Một danh sách kiểm tra nhanh giúp việc bàn giao mượt mà hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'It might help if we [past simple / base verb in casual speech -> clarify / upgraded].',
          vi: 'Có lẽ sẽ hữu ích nếu chúng ta [làm rõ / nâng cấp…].',
          note: { vi: 'Trong tiếng Anh chuẩn B1, sau "It might help if we…" thường dùng thì hiện tại đơn (clarify) hoặc quá khứ giả định (clarified).', en: 'Both "if we clarify" and "if we clarified" are natural; present simple is very common in speech.' },
        },
        {
          en: 'I would recommend [verb-ing] to prevent [problem].',
          vi: 'Tôi đề xuất [làm gì] để ngăn ngừa [vấn đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'clarify /ˈkler.ə.faɪ/',
          ipa: '/ˈkler.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu "KLER-", âm cuối là /-faɪ/.', en: 'Stress "KLER-" and finish cleanly on /-faɪ/.' },
          example: 'clarify · upgrade · prevent',
        },
        {
          sound: 'smooth /smuːð/',
          ipa: '/smuːð/',
          tip: { vi: 'Âm cuối là /ð/ rung nhẹ, không đọc thành /t/ hay /s/.', en: 'End with a soft voiced /ð/, not /t/ or /s/.' },
          example: 'smooth · feedback',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ryan', text: 'Users keep asking where to download their receipts after paying.' },
        { speaker: 'B', speakerLabel: 'An', text: 'It might help if we clarify the download link right on the thank-you page.' },
        { speaker: 'A', speakerLabel: 'Ryan', text: 'Good idea. Right now it is hidden inside an email.' },
        { speaker: 'B', speakerLabel: 'An', text: 'Exactly. I would also recommend adding a big green button to prevent confusion.' },
      ],
      missionSteps: [
        { vi: 'Nghe hai gợi ý cải tiến của An cho trang thanh toán.', en: 'Listen to An’s two improvement ideas for the checkout page.' },
        { vi: 'Hoàn thành bài nghe hiểu 3 câu.', en: 'Complete the 3-question listening quiz.' },
      ],
      voicePromptEn: 'It might help if we clarify the steps upfront. I would also recommend adding a short checklist to prevent mistakes.',
      voicePromptVi: 'Sẽ hữu ích nếu chúng ta làm rõ các bước ngay từ đầu. Tôi cũng đề xuất thêm một danh sách kiểm tra ngắn để tránh sai sót.',
      nextDayTeaser: { vi: 'Ngày 4: Giải thích tác động tích cực của giải pháp: "This would reduce… / As a result…"', en: 'Day 4: Explaining expected impact: "This would reduce…"' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w100d3-q1',
            question: { vi: 'Người dùng đang gặp khó khăn gì sau khi thanh toán?', en: 'What are users asking about after paying?' },
            options: ['How to cancel', 'Where to download their receipts', 'How to change passwords'],
            correctIndex: 1,
            explanation: { vi: 'Ryan nói: "Users keep asking where to download their receipts after paying."', en: 'Where to download their receipts.' },
          },
          {
            id: 'w100d3-q2',
            question: { vi: 'Hiện tại link tải hóa đơn đang ở đâu?', en: 'Where is the download link currently hidden?' },
            options: ['Inside an email', 'In the footer', 'On the login page'],
            correctIndex: 0,
            explanation: { vi: 'Ryan nói: "Right now it is hidden inside an email."', en: 'Inside an email.' },
          },
          {
            id: 'w100d3-q3',
            question: { vi: 'An đề xuất thêm gì để tránh nhầm lẫn?', en: 'What else does An recommend adding?' },
            options: ['A chat pop-up', 'A big green button', 'A PDF guide'],
            correctIndex: 1,
            explanation: { vi: 'An nói: "I would also recommend adding a big green button to prevent confusion."', en: 'A big green button.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'explaining-expected-impact',
      title: { vi: 'Giải thích tác động: This would reduce… / As a result…', en: 'Explaining Expected Impact' },
      subtitle: { vi: 'This would reduce…, As a result…, save hours', en: 'Show why your solution is worth doing' },
      goal: {
        vi: 'Nêu bật được kết quả cụ thể nếu giải pháp được áp dụng ("giảm lỗi, tiết kiệm thời gian").',
        en: 'Highlight concrete outcomes of your proposal such as fewer errors or saved time.',
      },
      intro: {
        vi: 'Một đề xuất hay không chỉ nói "làm gì", mà còn cho thấy "kết quả ra sao". Hôm nay bạn sẽ luyện cách nối giải pháp với tác động bằng "This would reduce…" và "As a result…".',
        en: 'A strong proposal explains not just what to do, but what will improve. Today you will connect solutions to outcomes using "This would reduce…" and "As a result…".',
      },
      vocab: [
        { en: 'as a result', ipa: '/æz ə rɪˈzʌlt/', vi: 'kết quả là', example: 'As a result, our response time dropped by half.', exampleVi: 'Kết quả là thời gian phản hồi của chúng tôi giảm một nửa.' },
        { en: 'cut down on', ipa: '/kʌt daʊn ɑːn/', vi: 'cắt giảm', example: 'This change would cut down on repeat questions.', exampleVi: 'Thay đổi này sẽ cắt giảm các câu hỏi lặp lại.' },
        { en: 'free up', ipa: '/friː ʌp/', vi: 'giải phóng (thời gian/nguồn lực)', example: 'Automating reports frees up two hours every Friday.', exampleVi: 'Tự động hóa báo cáo giải phóng hai tiếng mỗi thứ Sáu.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'đo lường được', example: 'We want a measurable improvement in customer scores.', exampleVi: 'Chúng tôi muốn một sự cải thiện đo lường được ở điểm hài lòng.' },
        { en: 'workload', ipa: '/ˈwɝːk.loʊd/', vi: 'khối lượng công việc', example: 'Sharing templates reduces everyone’s workload.', exampleVi: 'Chia sẻ mẫu chung giúp giảm khối lượng công việc của mọi người.' },
      ],
      patterns: [
        {
          en: 'This would [reduce / cut down on] [problem]. As a result, we could [benefit].',
          vi: 'Điều này sẽ [giảm / cắt giảm] [vấn đề]. Kết quả là chúng ta có thể [lợi ích].',
        },
        {
          en: 'It would also free up [time] for [higher-value work].',
          vi: 'Nó cũng sẽ giải phóng [thời gian] cho [việc quan trọng hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'as a result /æz ə rɪˈzʌlt/',
          ipa: '/æz ə rɪˈzʌlt/',
          tip: { vi: 'Nối mượt "as-a" (/æ.zə/), nhấn mạnh vào "-ZULT".', en: 'Link "as-a" smoothly and stress "-ZULT".' },
          example: 'as a result · cut down on',
        },
        {
          sound: 'measurable /ˈmeʒ.ɚ.ə.bəl/',
          ipa: '/ˈmeʒ.ɚ.ə.bəl/',
          tip: { vi: 'Âm giữa là /ʒ/ rung nhẹ: MEZH-er-uh-buhl.', en: 'Use the voiced /ʒ/ sound: MEZH-er-uh-buhl.' },
          example: 'measurable · workload',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'If we switch to a single weekly update doc, what impact do you expect?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'First, this would cut down on status meetings. As a result, everyone gets two extra hours of focus time.' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'What about tracking blockers?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Highlighting blockers in red frees up managers to jump in faster, giving us a measurable drop in delays.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Linh chứng minh tác động cụ thể của giải pháp.', en: 'Listen to how Linh explains the concrete impact of her solution.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Using a shared checklist would cut down on repeat mistakes. As a result, it would free up time for creative work.',
      voicePromptVi: 'Dùng danh sách kiểm tra chung sẽ cắt giảm lỗi lặp lại. Kết quả là nó sẽ giải phóng thời gian cho công việc sáng tạo.',
      nextDayTeaser: { vi: 'Ngày 5: Trình bày trọn vẹn đề xuất cải tiến 3 bước tại nơi làm việc!', en: 'Day 5: Pitching a complete 3-step process improvement!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w100d4-q1',
            question: { vi: 'Giải pháp dùng một tài liệu cập nhật tuần sẽ cắt giảm điều gì?', en: 'What would the weekly update doc cut down on?' },
            options: ['Client emails', 'Status meetings', 'Travel costs'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "this would cut down on status meetings."', en: 'It would cut down on status meetings.' },
          },
          {
            id: 'w100d4-q2',
            question: { vi: 'Mọi người sẽ có thêm bao nhiêu thời gian tập trung?', en: 'How much extra focus time does everyone get?' },
            options: ['Thirty minutes', 'Two hours', 'One full day'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "everyone gets two extra hours of focus time."', en: 'Two extra hours of focus time.' },
          },
          {
            id: 'w100d4-q3',
            question: { vi: 'Làm thế nào để quản lý xử lý vướng mắc nhanh hơn?', en: 'How can managers jump in faster on blockers?' },
            options: ['By highlighting blockers in red', 'By calling daily stand-ups', 'By hiring an assistant'],
            correctIndex: 0,
            explanation: { vi: 'Cô ấy nói: "Highlighting blockers in red frees up managers to jump in faster".', en: 'Highlighting blockers in red.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'pitching-process-improvement',
      title: { vi: 'Trình bày đề xuất cải tiến 3 bước: Vấn đề → Giải pháp → Tác động', en: 'Pitching an Improvement: Problem → Fix → Impact' },
      subtitle: { vi: 'Cấu trúc 3 phần giúp sếp và đồng nghiệp gật đầu ngay', en: 'A crisp 3-part pitch structure for meetings' },
      goal: {
        vi: 'Trình bày trọn vẹn một đề xuất cải tiến trong 40 giây theo mạch Vấn đề → Giải pháp → Kết quả.',
        en: 'Deliver a 40-second improvement pitch following Problem → Solution → Impact.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ ghép toàn bộ Tuần 100 thành công thức 3 bước: (1) Gọi tên điểm nghẽn, (2) Đề xuất cách sửa thực tế, (3) Chỉ ra tác động tích cực.',
        en: 'Today you will assemble Week 100 into a 3-step pitch: (1) Name the bottleneck, (2) Propose a practical fix, (3) Show the positive impact.',
      },
      vocab: [
        { en: 'onboarding', ipa: '/ˈɑːn.bɔːr.dɪŋ/', vi: 'quy trình tiếp nhận nhân viên/khách mới', example: 'Our onboarding process takes too many manual emails.', exampleVi: 'Quy trình tiếp nhận mới của chúng ta tốn quá nhiều email thủ công.' },
        { en: 'implement', ipa: '/ˈɪm.plə.ment/', vi: 'triển khai, áp dụng', example: 'We can implement this change next week.', exampleVi: 'Chúng ta có thể triển khai thay đổi này vào tuần tới.' },
        { en: 'consistent', ipa: '/kənˈsɪs.tənt/', vi: 'nhất quán, đồng bộ', example: 'A guide keeps answers consistent across the team.', exampleVi: 'Tài liệu hướng dẫn giúp câu trả lời đồng bộ trong cả nhóm.' },
        { en: 'pilot', ipa: '/ˈpaɪ.lət/', vi: 'thử nghiệm nhỏ', example: 'Let us run a two-week pilot first.', exampleVi: 'Hãy chạy thử nghiệm nhỏ trong hai tuần trước.' },
      ],
      patterns: [
        {
          en: 'Right now, [problem/bottleneck]. One solution would be to [fix]. This would [impact], so I recommend running a quick pilot.',
          vi: 'Hiện tại, [vấn đề/điểm nghẽn]. Một giải pháp là [cách sửa]. Điều này sẽ [tác động], nên tôi đề xuất thử nghiệm nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'implement /ˈɪm.plə.ment/',
          ipa: '/ˈɪm.plə.ment/',
          tip: { vi: 'Nhấn âm đầu "IM-", giữ nhẹ hai âm sau: IM-pluh-ment.', en: 'Stress "IM-" and keep the rest light.' },
          example: 'implement · consistent · pilot',
        },
        {
          sound: 'onboarding /ˈɑːn.bɔːr.dɪŋ/',
          ipa: '/ˈɑːn.bɔːr.dɪŋ/',
          tip: { vi: 'Nhấn âm đầu "ON-", nối mượt sang "-boarding".', en: 'Stress "ON-" and glide smoothly into "-boarding".' },
          example: 'onboarding · workload',
        },
      ],
      audioLines: [
        'Right now, new team members spend two days hunting for basic setup links, which is a clear bottleneck.',
        'One solution would be to build a single one-page onboarding checklist.',
        'It might also help if we record three short screen-share videos for common tools.',
        'This would cut down on repeat questions and free up senior staff for project work.',
      ],
      missionSteps: [
        { vi: 'Nghe bài đề xuất 4 câu và nhận diện đủ 3 phần: Vấn đề, Giải pháp, Tác động.', en: 'Listen to the 4-line pitch and spot Problem, Fix, and Impact.' },
        { vi: 'Thu âm đề xuất cải tiến một thói quen hoặc quy trình quanh bạn.', en: 'Record your own 3-part improvement pitch for a daily or work process.' },
      ],
      voicePromptEn: 'Right now, our shared drive is messy. One solution would be to create standard folders. This would save time every day.',
      voicePromptVi: 'Hiện tại, thư mục chung của chúng ta hơi lộn xộn. Một giải pháp là tạo các thư mục chuẩn. Điều này sẽ tiết kiệm thời gian mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao đưa ra giải pháp cho các tình huống bất ngờ!', en: 'Day 6: Speed Drill proposing quick solutions!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-proposing-solutions',
      title: { vi: 'Phản xạ nhanh: Đề xuất giải pháp tức thì', en: 'Speed Drill: Proposing Solutions' },
      subtitle: { vi: 'Bật nhanh root cause, One solution would be…, This would…', en: 'Diagnose and suggest fixes in 5–6 seconds' },
      goal: {
        vi: 'Phản ứng nhanh với một vấn đề cụ thể bằng một giải pháp thực tế và tác động rõ ràng.',
        en: 'Respond rapidly to a problem with a practical fix and clear outcome.',
      },
      intro: {
        vi: 'Trong phần luyện tốc độ hôm nay, hãy tập trung vào sự súc tích: nghe vấn đề xong là bật ngay giải pháp hoặc tác động tích cực.',
        en: 'Focus on crispness today: hear the problem and immediately fire back a practical fix or expected impact.',
      },
      vocab: [
        { en: 'workaround', ipa: '/ˈwɝːk.ə.raʊnd/', vi: 'giải pháp tạm thời', example: 'Until the update arrives, we have a simple workaround.', exampleVi: 'Trước khi có bản cập nhật, chúng ta có một giải pháp tạm thời đơn giản.' },
        { en: 'priority', ipa: '/praɪˈɔːr.ə.t̬i/', vi: 'ưu tiên hàng đầu', example: 'Fixing the login bug is our top priority.', exampleVi: 'Sửa lỗi đăng nhập là ưu tiên hàng đầu của chúng tôi.' },
      ],
      patterns: [
        {
          en: 'Until we fix [root cause], a simple workaround is to [action].',
          vi: 'Trong lúc chờ xử lý [nguyên nhân gốc], giải pháp tạm thời đơn giản là [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'priority /praɪˈɔːr.ə.t̬i/',
          ipa: '/praɪˈɔːr.ə.t̬i/',
          tip: { vi: 'Nhấn âm hai "-OR-", âm /t/ cuối thành flap /t̬/.', en: 'Stress "-OR-" and flap the final /t/.' },
          example: 'priority · workaround',
        },
      ],
      audioLines: [
        'One solution would be to set a clear agenda before every meeting.',
        'This would cut down on off-topic chats and save thirty minutes a day.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống đề xuất giải pháp nhanh.', en: 'Complete all 5 solution-pitching speed drills.' },
        { vi: 'Giữ nhịp nói chắc chắn ở "One solution would be to…".', en: 'Keep steady pacing on "One solution would be to…".' },
      ],
      voicePromptEn: 'One solution would be to send a short reminder the day before. As a result, fewer people will forget.',
      voicePromptVi: 'Một giải pháp là gửi lời nhắc ngắn vào ngày hôm trước. Kết quả là sẽ ít người quên hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp cải tiến quy trình cùng trưởng nhóm Noah!', en: 'Day 7: Role-play an operations review meeting with Noah!' },
      speedDrill: [
        {
          id: 'w100-sd1',
          questionEn: 'Our team keeps missing small details in final reports. Propose a fix.',
          questionVi: 'Nhóm hay sót chi tiết nhỏ trong báo cáo cuối. Đề xuất giải pháp.',
          responseSeconds: 5,
          modelAnswerEn: 'One solution would be to use a shared five-point checklist before sending reports.',
          hintVi: 'Dùng "One solution would be to…".',
        },
        {
          id: 'w100-sd2',
          questionEn: 'New hires ask the same setup questions every week. How can we streamline this?',
          questionVi: 'Nhân viên mới hỏi cùng một câu hỏi mỗi tuần. Tinh gọn thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'We could streamline onboarding by creating a short FAQ page with screenshots.',
          hintVi: 'Dùng "We could streamline… by…".',
        },
        {
          id: 'w100-sd3',
          questionEn: 'People often talk over each other in online calls. Suggest an improvement.',
          questionVi: 'Mọi người hay nói đè nhau khi họp online. Gợi ý cải tiến.',
          responseSeconds: 5,
          modelAnswerEn: 'It might help if we use the raise-hand button and assign a meeting host.',
          hintVi: 'Dùng "It might help if we…".',
        },
        {
          id: 'w100-sd4',
          questionEn: 'Explain the impact of automating weekly reminder emails.',
          questionVi: 'Giải thích tác động của việc tự động hóa email nhắc nhở hằng tuần.',
          responseSeconds: 5,
          modelAnswerEn: 'This would cut down on manual work and free up an hour every week.',
          hintVi: 'Dùng "This would cut down on…" hoặc "free up…".',
        },
        {
          id: 'w100-sd5',
          questionEn: 'What is the root cause of having too many long meetings?',
          questionVi: 'Nguyên nhân gốc rễ của việc họp quá dài là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'The root cause seems to be unclear goals and not sharing notes beforehand.',
          hintVi: 'Dùng "The root cause seems to be…".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-operations-improvement',
      title: { vi: 'Nhập vai: Đề xuất cải tiến quy trình cùng Noah', en: 'Role-Play: Pitching Improvements to Noah' },
      subtitle: { vi: 'Giải quyết tình trạng giao hàng/phản hồi chậm trong nhóm', en: 'Diagnose delays and pitch a practical improvement plan' },
      goal: {
        vi: 'Trình bày trọn vẹn vấn đề, nguyên nhân gốc rễ, giải pháp và tác động kỳ vọng trong buổi họp đánh giá.',
        en: 'Present root cause, practical fix, and expected impact in a realistic review meeting.',
      },
      intro: {
        vi: 'Trưởng nhóm Noah đang tìm cách giảm tình trạng khách hàng chờ phản hồi lâu vào đầu tuần. Hãy cùng Noah phân tích điểm nghẽn và đề xuất phương án cải tiến!',
        en: 'Team lead Noah wants to reduce slow customer replies on Monday mornings. Help him diagnose the bottleneck and pitch a practical fix!',
      },
      vocab: [
        { en: 'backlog', ipa: '/ˈbæk.lɑːɡ/', vi: 'lượng việc tồn đọng', example: 'Weekend messages create a Monday backlog.', exampleVi: 'Tin nhắn cuối tuần tạo ra lượng việc tồn đọng vào thứ Hai.' },
        { en: 'measure', ipa: '/ˈmeʒ.ɚ/', vi: 'đo lường', example: 'We can measure success after two weeks.', exampleVi: 'Chúng ta có thể đo lường kết quả sau hai tuần.' },
      ],
      patterns: [
        {
          en: 'The root cause seems to be [cause]. One solution would be to [fix]. This would [impact].',
          vi: 'Nguyên nhân gốc có vẻ là [nguyên nhân]. Một giải pháp là [cách sửa]. Điều này sẽ [tác động].',
        },
      ],
      pronunciation: [
        {
          sound: 'backlog /ˈbæk.lɑːɡ/',
          ipa: '/ˈbæk.lɑːɡ/',
          tip: { vi: 'Nhấn âm đầu "BAK-", giữ rõ âm /ɡ/ ở cuối.', en: 'Stress "BAK-" and finish clearly on /ɡ/.' },
          example: 'backlog · measure',
        },
      ],
      audioLines: [
        'The root cause of the Monday backlog seems to be uncategorized weekend emails.',
        'One solution would be to automate tags and use shared reply templates.',
        'As a result, we could clear the inbox twice as fast.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt trao đổi đề xuất cải tiến với Noah.', en: 'Complete all 4 improvement-pitching turns with Noah.' },
        { vi: 'Đối chiếu bài nói với 3 tiêu chí đánh giá B1.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'One solution would be to automate email tags. As a result, we would clear the Monday backlog much faster.',
      voicePromptVi: 'Một giải pháp là tự động gắn nhãn email. Kết quả là chúng ta sẽ xử lý xong lượng việc tồn thứ Hai nhanh hơn nhiều.',
      nextDayTeaser: { vi: 'Tuần 101: Thuyết phục & Đàm phán nhẹ nhàng để đạt thỏa thuận đôi bên cùng có lợi!', en: 'Week 101: Persuasion & everyday negotiation!' },
      rolePlay: {
        scenario: { vi: 'Buổi họp rà soát quy trình với trưởng nhóm Noah về tình trạng tồn đọng tin nhắn sáng thứ Hai.', en: 'Operations review meeting with team lead Noah about Monday message backlogs.' },
        partnerName: 'Noah',
        learnerRole: 'Thành viên đề xuất cải tiến (Team Member)',
        lines: [
          { speaker: 'partner', en: 'Thanks for flagging the slow Monday replies. What do you think is causing the delay?', vi: 'Cảm ơn bạn đã báo về việc trả lời chậm sáng thứ Hai. Bạn nghĩ nguyên nhân do đâu?' },
          { speaker: 'learner', en: 'The root cause seems to be that weekend messages pile up without categories, creating a huge bottleneck.', vi: 'Nguyên nhân gốc có vẻ là tin nhắn cuối tuần dồn lại mà không được phân loại, tạo ra một điểm nghẽn lớn.', hint: { vi: 'Dùng "The root cause seems to be…" và "bottleneck".', en: 'Use "The root cause seems to be…" and "bottleneck".' } },
          { speaker: 'partner', en: 'That makes sense. Sorting them manually takes forever. What fix would you propose?', vi: 'Hợp lý đấy. Phân loại thủ công mất rất nhiều thời gian. Bạn đề xuất sửa thế nào?' },
          { speaker: 'learner', en: 'One solution would be to automate basic tags for billing and orders. It might also help if we use a shared template for common replies.', vi: 'Một giải pháp là tự động gắn nhãn cơ bản cho thanh toán và đơn hàng. Cũng sẽ hữu ích nếu mình dùng mẫu chung cho các câu hỏi phổ biến.', hint: { vi: 'Dùng "One solution would be to…" và "It might help if we…".', en: 'Use "One solution would be to…" and "It might help if we…".' } },
          { speaker: 'partner', en: 'I like that. What kind of impact should we expect if we try this?', vi: 'Mình thích ý đó. Nếu thử cách này thì mình kỳ vọng tác động gì?' },
          { speaker: 'learner', en: 'This would cut down on sorting time and free up the team for urgent cases. As a result, response times should drop noticeably.', vi: 'Điều này sẽ cắt giảm thời gian phân loại và giải phóng nhóm cho các ca khẩn cấp. Kết quả là thời gian phản hồi sẽ giảm rõ rệt.', hint: { vi: 'Dùng "cut down on", "free up" và "As a result…".', en: 'Use "cut down on", "free up", and "As a result…".' } },
          { speaker: 'partner', en: 'Sounds practical. Should we roll it out everywhere right away?', vi: 'Nghe rất thiết thực. Mình có nên áp dụng toàn bộ ngay lập tức không?' },
          { speaker: 'learner', en: 'I would recommend running a two-week pilot first so we can measure the results and adjust smoothly.', vi: 'Mình đề xuất chạy thử nghiệm hai tuần trước để đo lường kết quả và điều chỉnh cho mượt mà.', hint: { vi: 'Dùng "pilot" và "measure".', en: 'Use "pilot" and "measure".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w100-c1', label: { vi: 'Chẩn đoán đúng nguyên nhân & điểm nghẽn', en: 'Clear problem & root-cause framing' }, description: { vi: 'Dùng được root cause / bottleneck khách quan.', en: 'Used root cause or bottleneck objectively.' }, maxPoints: 5 },
        { id: 'w100-c2', label: { vi: 'Đề xuất giải pháp cụ thể & khả thi', en: 'Actionable, tactful solution' }, description: { vi: 'Dùng chuẩn "One solution would be to…" / "It might help if we…".', en: 'Used "One solution would be to…" or "It might help if we…".' }, maxPoints: 5 },
        { id: 'w100-c3', label: { vi: 'Nêu rõ tác động & kế hoạch thử nghiệm', en: 'Expected impact & pilot step' }, description: { vi: 'Liên kết được kết quả (cut down on, free up, as a result) và bước pilot.', en: 'Connected outcomes and a practical pilot step.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_101 = buildWeekLessons({
  weekNumber: 101,
  level: 'Level A2→B1',
  weekTitleVi: 'Thuyết phục & Đàm phán nhẹ nhàng',
  weekTitleEn: 'Persuasion & Everyday Negotiation',
  days: [
    {
      dayNumber: 1,
      slug: 'win-win-negotiation-framing',
      title: { vi: 'Tư duy đàm phán đôi bên cùng có lợi (Win-Win)', en: 'Building Win-Win Framing' },
      subtitle: { vi: 'mutually beneficial, flexible, reasonable, on the same page', en: 'Set a cooperative tone before making an ask' },
      goal: {
        vi: 'Mở đầu cuộc thương lượng nhẹ nhàng, tạo cảm giác hợp tác thay vì đối đầu.',
        en: 'Open a negotiation with a cooperative, win-win tone instead of a demanding one.',
      },
      intro: {
        vi: 'Đàm phán hằng ngày không phải là thắng-thua, mà là tìm điểm chung để cả hai đều thoải mái: đổi lịch hẹn, thương lượng giá thuê, hay điều chỉnh hạn nộp bài. Hôm nay bạn sẽ học cách mở lời thật khéo!',
        en: 'Everyday negotiation is not a battle—it is finding a solution that works for both sides, whether adjusting a deadline, rent, or schedule.',
      },
      vocab: [
        { en: 'mutually beneficial', ipa: '/ˈmjuː.tʃu.ə.li ˌben.əˈfɪʃ.əl/', vi: 'đôi bên cùng có lợi', example: 'I hope we can find a mutually beneficial arrangement.', exampleVi: 'Tôi hy vọng chúng ta tìm được phương án đôi bên cùng có lợi.' },
        { en: 'flexible', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', example: 'I am flexible on the delivery date if we keep the price.', exampleVi: 'Tôi có thể linh hoạt ngày giao nếu chúng ta giữ nguyên giá.' },
        { en: 'reasonable', ipa: '/ˈriː.zən.ə.bəl/', vi: 'hợp lý, phải chăng', example: 'That sounds like a reasonable request.', exampleVi: 'Nghe có vẻ là một yêu cầu hợp lý.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung quan điểm/thống nhất', example: 'Let us make sure we are on the same page about the scope.', exampleVi: 'Hãy đảm bảo chúng ta thống nhất về phạm vi công việc.' },
        { en: 'arrangement', ipa: '/əˈreɪndʒ.mənt/', vi: 'sự sắp xếp, thỏa thuận', example: 'This arrangement works well for both teams.', exampleVi: 'Thỏa thuận này phù hợp cho cả hai nhóm.' },
      ],
      patterns: [
        {
          en: 'I want to make sure this works for both of us. Would [arrangement] be reasonable?',
          vi: 'Tôi muốn đảm bảo cách này ổn cho cả hai bên. Liệu [thỏa thuận] có hợp lý không?',
        },
        {
          en: 'I am flexible on [item A], as long as we can [item B].',
          vi: 'Tôi có thể linh hoạt về [mục A], miễn là chúng ta [mục B].',
        },
      ],
      pronunciation: [
        {
          sound: 'reasonable /ˈriː.zən.ə.bəl/',
          ipa: '/ˈriː.zən.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu "REE-", thường đọc gọn thành 3 âm tiết: REEZ-nuh-buhl.', en: 'Stress "REE-" and compress smoothly: REEZ-nuh-buhl.' },
          example: 'reasonable · arrangement',
        },
        {
          sound: 'mutually /ˈmjuː.tʃu.ə.li/',
          ipa: '/ˈmjuː.tʃu.ə.li/',
          tip: { vi: 'Âm đầu là /mjuː/, âm giữa "-tu-" đọc thành /tʃu/.', en: 'Start with /mjuː/ and pronounce "-tu-" as /tʃu/.' },
          example: 'mutually beneficial · flexible',
        },
      ],
      audioLines: [
        'I want to make sure we are on the same page before signing.',
        'I am flexible on the move-in date, as long as we can keep the monthly rent steady.',
        'A two-year lease feels like a mutually beneficial arrangement.',
        'Does that sound reasonable on your end?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở lời đàm phán nhẹ nhàng và để ý ngữ điệu thân thiện.', en: 'Listen to the 4 cooperative negotiation lines.' },
        { vi: 'Thu âm 2 câu đề nghị đổi lịch hẹn hoặc giờ làm việc linh hoạt.', en: 'Record 2 sentences proposing a flexible schedule arrangement.' },
      ],
      voicePromptEn: 'I am flexible on the meeting time, as long as we can wrap up before five.',
      voicePromptVi: 'Tôi có thể linh hoạt giờ họp, miễn là chúng ta kết thúc trước năm giờ.',
      nextDayTeaser: { vi: 'Ngày 2: Lập luận thuyết phục: "The main reason is… / Think of it this way…"', en: 'Day 2: Making persuasive cases with "Think of it this way…"' },
    },
    {
      dayNumber: 2,
      slug: 'making-persuasive-cases',
      title: { vi: 'Thuyết phục khéo léo: Think of it this way…', en: 'Making Persuasive Cases' },
      subtitle: { vi: 'Think of it this way…, In the end…, guarantee', en: 'Help the other person see the benefit for them' },
      goal: {
        vi: 'Nghe hiểu lập luận thuyết phục và biết cách trình bày lợi ích đứng từ phía người nghe.',
        en: 'Understand persuasive framing and present benefits from the listener’s perspective.',
      },
      intro: {
        vi: 'Bí quyết thuyết phục hiệu quả nhất là cho đối phương thấy họ được lợi gì. Cụm "Think of it this way…" (Hãy nghĩ theo hướng này nhé…) giúp bạn đổi góc nhìn của người nghe một cách tự nhiên.',
        en: 'The secret to persuasion is showing what the other side gains. "Think of it this way…" gently shifts how your listener views the offer.',
      },
      vocab: [
        { en: 'think of it this way', ipa: '/θɪŋk əv ɪt ðɪs weɪ/', vi: 'hãy nghĩ theo hướng này nhé', example: 'Think of it this way: an early discount brings steady cash flow.', exampleVi: 'Hãy nghĩ theo hướng này nhé: giảm giá sớm giúp có dòng tiền ổn định.' },
        { en: 'in exchange for', ipa: '/ɪn ɪksˈtʃeɪndʒ fɔːr/', vi: 'đổi lại', example: 'I can extend the contract in exchange for free maintenance.', exampleVi: 'Tôi có thể gia hạn hợp đồng để đổi lại bảo trì miễn phí.' },
        { en: 'guarantee', ipa: '/ˌɡer.ənˈtiː/', vi: 'đảm bảo, cam kết', example: 'A longer contract guarantees steady income for you.', exampleVi: 'Hợp đồng dài hơn đảm bảo thu nhập ổn định cho bạn.' },
        { en: 'peace of mind', ipa: '/piːs əv maɪnd/', vi: 'sự yên tâm', example: 'Having backup support gives everyone peace of mind.', exampleVi: 'Có hỗ trợ dự phòng giúp mọi người yên tâm.' },
        { en: 'reliable tenant', ipa: '/rɪˈlaɪ.ə.bəl ˈten.ənt/', vi: 'người thuê nhà đáng tin cậy', example: 'Good communication shows you are a reliable tenant.', exampleVi: 'Giao tiếp tốt cho thấy bạn là người thuê nhà đáng tin cậy.' },
      ],
      patterns: [
        {
          en: 'Think of it this way: if [my proposal], it guarantees [benefit for them].',
          vi: 'Hãy nghĩ theo hướng này nhé: nếu [đề xuất của tôi], điều đó đảm bảo [lợi ích cho bạn].',
        },
        {
          en: 'I can offer [A] in exchange for [B].',
          vi: 'Tôi có thể đưa ra [A] để đổi lấy [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'guarantee /ˌɡer.ənˈtiː/',
          ipa: '/ˌɡer.ənˈtiː/',
          tip: { vi: 'Nhấn mạnh âm cuối "-TEE" (/ˈtiː/), hai âm đầu đọc nhẹ.', en: 'Put primary stress on "-TEE" (/ˈtiː/).' },
          example: 'guarantee · in exchange for',
        },
        {
          sound: 'think of it this way /θɪŋk əv ɪt ðɪs weɪ/',
          ipa: '/θɪŋk əv ɪt ðɪs weɪ/',
          tip: { vi: 'Nối mượt "think-of-it", giữ rõ âm /θ/ ở đầu và /ð/ ở "this".', en: 'Link "think-of-it" smoothly while keeping /θ/ and /ð/ distinct.' },
          example: 'think of it this way · peace of mind',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Landlord', text: 'I usually do not lower the monthly rent once I post the listing.' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'I completely understand. Think of it this way: I am looking for a two-year lease and can pay three months upfront.' },
        { speaker: 'A', speakerLabel: 'Landlord', text: 'A two-year lease is nice. Why does that matter to me?' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'It guarantees a reliable tenant and zero vacancy costs. In exchange for a longer lease, could we do five percent off the monthly rate?' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Khai thuyết phục chủ nhà bằng lợi ích cho chính chủ nhà.', en: 'Listen to how Khai persuades the landlord using benefits for the landlord.' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Think of it this way: a longer contract guarantees steady work for your team in exchange for a small discount.',
      voicePromptVi: 'Hãy nghĩ theo hướng này nhé: hợp đồng dài hơn đảm bảo công việc ổn định cho nhóm bạn để đổi lấy một mức giảm giá nhỏ.',
      nextDayTeaser: { vi: 'Ngày 3: Thương lượng điều khoản & thời hạn với "Could we meet halfway?"!', en: 'Day 3: Negotiating terms & deadlines with "Could we meet halfway?"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w101d2-q1',
            question: { vi: 'Khai đề nghị ký hợp đồng thuê bao lâu?', en: 'How long a lease is Khai offering?' },
            options: ['Six months', 'One year', 'Two years'],
            correctIndex: 2,
            explanation: { vi: 'Khai nói: "I am looking for a two-year lease and can pay three months upfront."', en: 'He is offering a two-year lease.' },
          },
          {
            id: 'w101d2-q2',
            question: { vi: 'Điều đó mang lại lợi ích gì cho chủ nhà?', en: 'What benefit does Khai highlight for the landlord?' },
            options: ['Free repairs', 'Zero vacancy costs and a reliable tenant', 'Higher utility payments'],
            correctIndex: 1,
            explanation: { vi: 'Khai nói: "It guarantees a reliable tenant and zero vacancy costs."', en: 'A reliable tenant and zero vacancy costs.' },
          },
          {
            id: 'w101d2-q3',
            question: { vi: 'Đổi lại, Khai xin giảm bao nhiêu phần trăm tiền thuê?', en: 'In exchange, what discount does Khai ask for?' },
            options: ['5% off', '15% off', '20% off'],
            correctIndex: 0,
            explanation: { vi: 'Anh ấy hỏi: "could we do five percent off the monthly rate?"', en: 'Five percent off the monthly rate.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'negotiating-terms-and-deadlines',
      title: { vi: 'Thương lượng điều khoản: Could we meet halfway?', en: 'Negotiating Terms: Meeting Halfway' },
      subtitle: { vi: 'meet halfway, would you be open to…, push back', en: 'Ask for adjustments politely without sounding demanding' },
      goal: {
        vi: 'Biết cách đề nghị lùi hạn, chia đôi chênh lệch hoặc mở rộng điều kiện một cách lịch sự.',
        en: 'Ask to adjust deadlines, split differences, or propose alternatives politely.',
      },
      intro: {
        vi: 'Khi hai bên còn lệch nhau về giá hoặc thời hạn, câu hỏi "Could we meet halfway?" (Mình gặp nhau ở điểm giữa được không?) hoặc "Would you be open to…?" luôn mở ra cánh cửa thương lượng nhẹ nhàng nhất.',
        en: 'When two sides are apart on price or timing, "Could we meet halfway?" and "Would you be open to…?" open the door to a smooth deal.',
      },
      vocab: [
        { en: 'meet halfway', ipa: '/miːt ˌhæfˈweɪ/', vi: 'gặp nhau ở điểm giữa (nhượng bộ đôi bên)', example: 'Can we meet halfway at two hundred dollars?', exampleVi: 'Mình có thể gặp nhau ở mức giữa là 200 đô không?' },
        { en: 'would you be open to', ipa: '/wʊd juː bi ˈoʊ.pən tuː/', vi: 'bạn có sẵn lòng / cởi mở với… không', example: 'Would you be open to extending the deadline by two days?', exampleVi: 'Bạn có cởi mở với việc gia hạn thêm hai ngày không?' },
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'dời lại (lịch, hạn)', example: 'Could we push back the review until Thursday?', exampleVi: 'Chúng ta có thể dời buổi đánh giá sang thứ Năm được không?' },
        { en: 'narrow down', ipa: '/ˈner.oʊ daʊn/', vi: 'thu hẹp lại', example: 'Let us narrow down the scope so we finish on time.', exampleVi: 'Hãy thu hẹp phạm vi lại để xong đúng hạn.' },
        { en: 'partial', ipa: '/ˈpɑːr.ʃəl/', vi: 'một phần', example: 'I can send a partial draft tomorrow morning.', exampleVi: 'Tôi có thể gửi bản nháp một phần vào sáng mai.' },
      ],
      patterns: [
        {
          en: 'Would you be open to [verb-ing / noun]?',
          vi: 'Bạn có cởi mở với việc [làm gì / phương án gì] không?',
          note: { vi: 'Luôn dùng V-ing sau "open to" vì "to" ở đây là giới từ.', en: 'Always use a noun or V-ing after "open to" because "to" is a preposition.' },
        },
        {
          en: 'Could we meet halfway on [price / deadline]?',
          vi: 'Chúng ta có thể gặp nhau ở mức giữa về [giá / hạn chót] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'halfway /ˌhæfˈweɪ/',
          ipa: '/ˌhæfˈweɪ/',
          tip: { vi: 'Chữ "l" trong "half" câm hoàn toàn: /ˌhæfˈweɪ/, nhấn vào "-WAY".', en: 'The "l" in "half" is silent: /ˌhæfˈweɪ/, stressing "-WAY".' },
          example: 'meet halfway · narrow down',
        },
        {
          sound: 'partial /ˈpɑːr.ʃəl/',
          ipa: '/ˈpɑːr.ʃəl/',
          tip: { vi: 'Đọc là PAR-shuhl, âm "ti" thành /ʃ/.', en: 'Pronounce "ti" as /ʃ/: PAR-shuhl.' },
          example: 'partial · push back',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'We really need the full design package by Tuesday afternoon.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'I want to deliver quality work for you. Would you be open to pushing back the final files to Thursday?' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Thursday is a bit late because our team meets on Wednesday morning.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Got it. Could we meet halfway? I can send a partial draft on Tuesday for your meeting, and deliver the polished files on Thursday.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Minh dùng "Would you be open to…" và "Could we meet halfway?".', en: 'Listen to Minh using "Would you be open to…" and "Could we meet halfway?".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'Would you be open to pushing back the deadline by one day? Or could we meet halfway with a partial draft first?',
      voicePromptVi: 'Bạn có cởi mở với việc dời hạn thêm một ngày không? Hoặc chúng ta gặp nhau ở điểm giữa với một bản nháp một phần trước nhé?',
      nextDayTeaser: { vi: 'Ngày 4: Xử lý lời từ chối/lo ngại bình tĩnh với "What if we…?"!', en: 'Day 4: Handling objections calmly with "What if we…?"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w101d3-q1',
            question: { vi: 'Khách hàng ban đầu muốn nhận trọn bộ thiết kế khi nào?', en: 'When does the client originally want the full design package?' },
            options: ['Monday morning', 'Tuesday afternoon', 'Friday evening'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng nói: "We really need the full design package by Tuesday afternoon."', en: 'By Tuesday afternoon.' },
          },
          {
            id: 'w101d3-q2',
            question: { vi: 'Vì sao thứ Năm hơi muộn với khách hàng?', en: 'Why is Thursday a bit late for the client?' },
            options: ['Their team meets on Wednesday morning', 'They are going on holiday', 'The printer closes early'],
            correctIndex: 0,
            explanation: { vi: 'Khách hàng nói: "our team meets on Wednesday morning."', en: 'Their team meets on Wednesday morning.' },
          },
          {
            id: 'w101d3-q3',
            question: { vi: 'Phương án gặp nhau ở điểm giữa của Minh là gì?', en: 'How does Minh propose meeting halfway?' },
            options: ['Cancel half the pages', 'Send a partial draft Tuesday and polished files Thursday', 'Work over the weekend'],
            correctIndex: 1,
            explanation: { vi: 'Minh đề nghị gửi bản nháp một phần vào thứ Ba và bản hoàn chỉnh vào thứ Năm.', en: 'A partial draft on Tuesday and polished files on Thursday.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'handling-objections-calmly',
      title: { vi: 'Xử lý lo ngại bình tĩnh: I understand your concern…', en: 'Handling Objections Calmly' },
      subtitle: { vi: 'I understand your concern, What if we…, reassure', en: 'Turn a "no" or hesitation into a "what if"' },
      goal: {
        vi: 'Không bị khựng khi đối phương nêu lo ngại; biết công nhận cảm xúc rồi mở phương án "What if we…?".',
        en: 'Stay calm when hearing an objection, validate the concern, and pivot to "What if we…?".',
      },
      intro: {
        vi: 'Trong đàm phán, lời từ chối đầu tiên thường chỉ là một mối lo ngại chưa được giải tỏa. Hãy công nhận nó bằng "I understand your concern" rồi đặt câu hỏi thử nghiệm "What if we…?".',
        en: 'In negotiation, an early "no" is often just an unaddressed worry. Validate it with "I understand your concern" and test an option with "What if we…?".',
      },
      vocab: [
        { en: 'reassure', ipa: '/ˌriː.əˈʃʊr/', vi: 'trấn an, làm yên lòng', example: 'A free trial helps reassure hesitant buyers.', exampleVi: 'Dùng thử miễn phí giúp trấn an người mua còn đắn đo.' },
        { en: 'hesitant', ipa: '/ˈhez.ə.tənt/', vi: 'do dự, ngại ngùng', example: 'She was hesitant about committing to a full year.', exampleVi: 'Cô ấy do dự khi cam kết cả một năm.' },
        { en: 'what if we', ipa: '/wʌt ɪf wiː/', vi: 'nhỡ đâu / hay là chúng ta thử…', example: 'What if we split the payment into two parts?', exampleVi: 'Hay là chúng ta chia thanh toán thành hai đợt nhé?' },
        { en: 'risk-free', ipa: '/ˈrɪsk.friː/', vi: 'không rủi ro', example: 'A thirty-day refund makes the trial risk-free.', exampleVi: 'Chính sách hoàn tiền 30 ngày giúp việc dùng thử không có rủi ro.' },
        { en: 'budget constraint', ipa: '/ˈbʌdʒ.ɪt kənˈstreɪnt/', vi: 'hạn chế ngân sách', example: 'Due to budget constraints, we need a smaller starter plan.', exampleVi: 'Do hạn chế ngân sách, chúng tôi cần gói khởi đầu nhỏ hơn.' },
      ],
      patterns: [
        {
          en: 'I understand your concern about [worry]. What if we [safe option]?',
          vi: 'Tôi hiểu mối lo của bạn về [nỗi lo]. Hay là chúng ta thử [phương án an toàn] nhé?',
        },
        {
          en: 'To reassure you, we can include [safety net].',
          vi: 'Để bạn yên tâm, chúng tôi có thể kèm theo [bảo đảm].',
        },
      ],
      pronunciation: [
        {
          sound: 'reassure /ˌriː.əˈʃʊr/',
          ipa: '/ˌriː.əˈʃʊr/',
          tip: { vi: 'Nhấn âm cuối "-SURE" (/ʃʊr/), không đọc thành /s/.', en: 'Stress "-SURE" (/ʃʊr/), using /ʃ/ not /s/.' },
          example: 'reassure · hesitant',
        },
        {
          sound: 'constraint /kənˈstreɪnt/',
          ipa: '/kənˈstreɪnt/',
          tip: { vi: 'Nhấn âm "-STRAINT", giữ rõ âm /t/ ở cuối.', en: 'Stress "-STRAINT" and pronounce the final /t/.' },
          example: 'budget constraint · risk-free',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mia', text: 'I like your coaching program, but I am hesitant to pay for six months upfront.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'I completely understand your concern about committing upfront, Mia. What if we start with a one-month trial first?' },
        { speaker: 'A', speakerLabel: 'Mia', text: 'That feels much safer. What happens if I want to pause later?' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'To reassure you, you can pause or cancel anytime with zero extra fees.' },
      ],
      missionSteps: [
        { vi: 'Nghe cách Tuấn trấn an nỗi lo của Mia bằng "What if we…".', en: 'Listen to how Tuan addresses Mia’s hesitation with "What if we…".' },
        { vi: 'Hoàn thành bài kiểm tra nghe hiểu.', en: 'Complete the listening quiz.' },
      ],
      voicePromptEn: 'I understand your concern about the budget. What if we split the project into two smaller phases?',
      voicePromptVi: 'Tôi hiểu mối lo của bạn về ngân sách. Hay là chúng ta chia dự án thành hai giai đoạn nhỏ hơn nhé?',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành thuyết phục trong 3 tình huống đời thường!', en: 'Day 5: Everyday negotiation scenarios!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answers.' },
        items: [
          {
            id: 'w101d4-q1',
            question: { vi: 'Mia đang do dự điều gì?', en: 'What is Mia hesitant about?' },
            options: ['The class schedule', 'Paying for six months upfront', 'The teacher’s accent'],
            correctIndex: 1,
            explanation: { vi: 'Mia nói: "I am hesitant to pay for six months upfront."', en: 'Paying for six months upfront.' },
          },
          {
            id: 'w101d4-q2',
            question: { vi: 'Tuấn gợi ý phương án thử nghiệm nào?', en: 'What does Tuan suggest with "What if we…?"' },
            options: ['A one-month trial first', 'A group discount', 'Free textbooks'],
            correctIndex: 0,
            explanation: { vi: 'Tuấn nói: "What if we start with a one-month trial first?"', en: 'Starting with a one-month trial.' },
          },
          {
            id: 'w101d4-q3',
            question: { vi: 'Tuấn trấn an Mia thế nào nếu cô ấy muốn tạm dừng?', en: 'How does Tuan reassure Mia about pausing later?' },
            options: ['She gets a partial credit', 'She can pause or cancel anytime with zero extra fees', 'She must give 30 days notice'],
            correctIndex: 1,
            explanation: { vi: 'Tuấn nói: "you can pause or cancel anytime with zero extra fees."', en: 'Pause or cancel anytime with zero extra fees.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'everyday-negotiation-scenarios',
      title: { vi: 'Đàm phán đời thường: Tiền nhà, Lịch trình & Phạm vi việc', en: 'Everyday Negotiation: Rent, Schedule & Scope' },
      subtitle: { vi: 'Ghép Win-Win + Think of it this way + Meet halfway', en: 'Combine all persuasion steps smoothly' },
      goal: {
        vi: 'Biết cách phối hợp cả 4 kỹ thuật đàm phán trong một lượt nói tự nhiên.',
        en: 'Blend win-win framing, value explanation, and compromise in one natural flow.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ tổng hợp toàn bộ công cụ Tuần 101 để tự tin thương lượng trong những tình huống rất thực tế: xin dời hạn, đổi ca làm hoặc hỏi ưu đãi dịch vụ.',
        en: 'Today you will combine all Week 101 tools for real-life negotiations: adjusting deadlines, swapping shifts, or asking for fair terms.',
      },
      vocab: [
        { en: 'scope', ipa: '/skoʊp/', vi: 'phạm vi công việc', example: 'Adding three extra pages is outside the original scope.', exampleVi: 'Thêm ba trang nữa nằm ngoài phạm vi ban đầu.' },
        { en: 'swap', ipa: '/swɑːp/', vi: 'đổi cho nhau', example: 'Could we swap Friday shifts this week?', exampleVi: 'Mình đổi ca thứ Sáu tuần này cho nhau được không?' },
        { en: 'deal', ipa: '/diːl/', vi: 'thỏa thuận', example: 'That sounds like a fair deal to me.', exampleVi: 'Nghe có vẻ là một thỏa thuận công bằng với tôi.' },
        { en: 'appreciate', ipa: '/əˈpriː.ʃi.eɪt/', vi: 'trân trọng, cảm kích', example: 'I really appreciate your flexibility on this.', exampleVi: 'Tôi thực sự trân trọng sự linh hoạt của bạn trong việc này.' },
      ],
      patterns: [
        {
          en: 'I understand [concern]. Think of it this way: [mutual benefit]. Would you be open to [proposal]?',
          vi: 'Tôi hiểu [nỗi lo]. Hãy nghĩ theo hướng này: [lợi ích chung]. Bạn có cởi mở với [đề xuất] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'appreciate /əˈpriː.ʃi.eɪt/',
          ipa: '/əˈpriː.ʃi.eɪt/',
          tip: { vi: 'Nhấn âm "-PREE-", âm "ci" đọc thành /ʃi/.', en: 'Stress "-PREE-" and pronounce "ci" as /ʃi/.' },
          example: 'appreciate · scope · swap',
        },
      ],
      audioLines: [
        'I want to make sure we are on the same page about the project scope.',
        'I understand your concern about hitting Friday’s launch.',
        'What if we finish the core pages by Friday, and add the bonus section next Tuesday?',
        'Think of it this way: you launch on time without sacrificing quality. Does that sound reasonable?',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn thuyết phục 4 câu và để ý giọng điệu bình tĩnh, tích cực.', en: 'Listen to the 4-line persuasion flow and note the calm, positive tone.' },
        { vi: 'Thu âm lời đề nghị đổi ca làm hoặc dời lịch hẹn theo mẫu trên.', en: 'Record your own polite ask to swap a shift or reschedule a meeting.' },
      ],
      voicePromptEn: 'I understand your concern about Friday. What if we launch the main pages Friday and add the extras Tuesday?',
      voicePromptVi: 'Tôi hiểu mối lo của bạn về thứ Sáu. Hay là chúng ta ra mắt các trang chính vào thứ Sáu và bổ sung phần thêm vào thứ Ba nhé?',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ tốc độ cao đàm phán khéo trong 5 giây!', en: 'Day 6: Speed Drill on everyday persuasion!' },
    },
    {
      dayNumber: 6,
      slug: 'speed-drill-persuasion',
      title: { vi: 'Phản xạ nhanh: Thuyết phục & Thương lượng', en: 'Speed Drill: Persuasion & Negotiation' },
      subtitle: { vi: 'Bật nhanh Would you be open to…, What if we…, Meet halfway', en: 'Respond smoothly to pushback in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh bằng câu hỏi gợi mở và giải pháp đôi bên cùng có lợi.',
        en: 'Respond rapidly to objections with win-win questions and compromises.',
      },
      intro: {
        vi: 'Khi đàm phán trực tiếp, bạn chỉ có vài giây để đáp lại một lời từ chối. Hãy luyện phản xạ bật ngay các cụm mềm dẻo nhé!',
        en: 'In live negotiation, you only have a few seconds to respond to pushback. Drill your win-win openers until they feel automatic!',
      },
      vocab: [
        { en: 'fair deal', ipa: '/fer diːl/', vi: 'thỏa thuận công bằng', example: 'Splitting the fee is a fair deal.', exampleVi: 'Chia đôi phí là một thỏa thuận công bằng.' },
        { en: 'throw in', ipa: '/θroʊ ɪn/', vi: 'tặng kèm, thêm vào', example: 'Can you throw in free delivery?', exampleVi: 'Bạn có thể miễn phí giao hàng kèm theo không?' },
      ],
      patterns: [
        {
          en: 'Could we meet halfway if you throw in [small perk]?',
          vi: 'Mình gặp nhau ở điểm giữa được không nếu bạn thêm kèm [ưu đãi nhỏ]?',
        },
      ],
      pronunciation: [
        {
          sound: 'throw in /θroʊ ɪn/',
          ipa: '/θroʊ ɪn/',
          tip: { vi: 'Đặt lưỡi nhẹ cho âm /θ/ ở "throw" và nối mượt sang "in".', en: 'Keep /θ/ clean in "throw" and link smoothly into "in".' },
          example: 'throw in · fair deal',
        },
      ],
      audioLines: [
        'I understand your concern; what if we test this for two weeks first?',
        'Would you be open to meeting halfway on the delivery fee?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu hỏi phản xạ đàm phán.', en: 'Complete all 5 negotiation speed drills.' },
        { vi: 'Giữ giọng điệu thân thiện ở cuối câu hỏi.', en: 'Use a friendly rising tone at the end of polite questions.' },
      ],
      voicePromptEn: 'Would you be open to meeting halfway if I pay upfront today?',
      voicePromptVi: 'Bạn có cởi mở với việc gặp nhau ở điểm giữa nếu hôm nay tôi thanh toán trước không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đàm phán thời hạn & phạm vi dự án với khách hàng Clara!', en: 'Day 7: Role-play negotiating scope and deadlines with Clara!' },
      speedDrill: [
        {
          id: 'w101-sd1',
          questionEn: 'Ask a coworker politely to swap a Saturday shift with you.',
          questionVi: 'Nhờ đồng nghiệp đổi ca thứ Bảy với bạn một cách lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Would you be open to swapping Saturday shifts if I cover your Sunday morning?',
          hintVi: 'Dùng "Would you be open to…?".',
        },
        {
          id: 'w101-sd2',
          questionEn: 'A seller refuses to lower the price. Suggest meeting halfway.',
          questionVi: 'Người bán không giảm giá. Gợi ý gặp nhau ở điểm giữa.',
          responseSeconds: 5,
          modelAnswerEn: 'I understand; could we meet halfway, or could you throw in free shipping?',
          hintVi: 'Dùng "meet halfway" hoặc "throw in".',
        },
        {
          id: 'w101-sd3',
          questionEn: 'A client is hesitant to sign a 6-month plan. Reassure them.',
          questionVi: 'Khách hàng ngại ký gói 6 tháng. Hãy trấn an họ.',
          responseSeconds: 6,
          modelAnswerEn: 'I understand your concern. What if we start with a one-month trial risk-free?',
          hintVi: 'Dùng "I understand your concern. What if we…?".',
        },
        {
          id: 'w101-sd4',
          questionEn: 'Explain why an early payment benefits the vendor.',
          questionVi: 'Giải thích vì sao thanh toán sớm có lợi cho nhà cung cấp.',
          responseSeconds: 5,
          modelAnswerEn: 'Think of it this way: paying upfront guarantees steady cash flow in exchange for a small discount.',
          hintVi: 'Dùng "Think of it this way…" và "in exchange for…".',
        },
        {
          id: 'w101-sd5',
          questionEn: 'Negotiate pushing back a deadline by two days.',
          questionVi: 'Thương lượng dời hạn chót thêm hai ngày.',
          responseSeconds: 5,
          modelAnswerEn: 'I am flexible on the extra edits, as long as we can push back the final deadline by two days.',
          hintVi: 'Dùng "flexible on…" và "push back".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'roleplay-negotiating-with-clara',
      title: { vi: 'Nhập vai: Đàm phán phạm vi & hạn chót cùng Clara', en: 'Role-Play: Negotiating Scope & Deadlines with Clara' },
      subtitle: { vi: 'Khách hàng Clara muốn thêm việc nhưng vẫn giữ hạn cũ', en: 'Handle extra requests while keeping terms fair' },
      goal: {
        vi: 'Thương lượng thành công một phương án đôi bên cùng có lợi mà vẫn giữ mối quan hệ tốt với khách hàng.',
        en: 'Negotiate a fair win-win compromise while keeping great client rapport.',
      },
      intro: {
        vi: 'Khách hàng Clara vừa nhắn xin thêm 2 trang thiết kế mới vào dự án nhưng vẫn muốn nhận toàn bộ vào thứ Sáu. Hãy vận dụng toàn bộ kỹ năng Tuần 101 để đàm phán thật khéo!',
        en: 'Your client Clara just asked for 2 extra design pages while keeping Friday’s deadline. Use Week 101 skills to negotiate a fair win-win solution!',
      },
      vocab: [
        { en: 'deliverable', ipa: '/dɪˈlɪv.ɚ.ə.bəl/', vi: 'hạng mục bàn giao', example: 'We can send the main deliverables on Friday.', exampleVi: 'Chúng tôi có thể gửi các hạng mục chính vào thứ Sáu.' },
        { en: 'quality', ipa: '/ˈkwɑː.lə.t̬i/', vi: 'chất lượng', example: 'Rushing extra pages could hurt quality.', exampleVi: 'Làm vội các trang thêm có thể ảnh hưởng chất lượng.' },
      ],
      patterns: [
        {
          en: 'I want to make sure we are on the same page. What if we [phase 1] Friday and [phase 2] Monday?',
          vi: 'Tôi muốn đảm bảo chúng ta thống nhất. Hay là mình [giai đoạn 1] thứ Sáu và [giai đoạn 2] thứ Hai?',
        },
      ],
      pronunciation: [
        {
          sound: 'deliverable /dɪˈlɪv.ɚ.ə.bəl/',
          ipa: '/dɪˈlɪv.ɚ.ə.bəl/',
          tip: { vi: 'Nhấn âm "-LIV-", đọc nhẹ các âm sau: dih-LIV-er-uh-buhl.', en: 'Stress "-LIV-" and keep the trailing syllables light.' },
          example: 'deliverable · quality',
        },
      ],
      audioLines: [
        'I want to make sure we are on the same page about Friday’s deliverables.',
        'Think of it this way: splitting the extras into Monday guarantees top quality on the main pages.',
        'Would you be open to that arrangement?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đàm phán cùng Clara.', en: 'Complete all 4 negotiation turns with Clara.' },
        { vi: 'Kiểm tra điểm đánh giá theo 3 tiêu chí B1.', en: 'Review your performance against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'I understand your concern about Friday. What if we deliver the main pages Friday and add the two extras on Monday?',
      voicePromptVi: 'Tôi hiểu mối lo của bạn về thứ Sáu. Hay là mình bàn giao các trang chính vào thứ Sáu và thêm hai trang phụ vào thứ Hai nhé?',
      nextDayTeaser: { vi: 'Tuần 102: Câu điều kiện loại 2 — Nói về tình huống giả định "If I had…, I would…"!', en: 'Week 102: Second Conditional — Hypothetical situations!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi nhanh với khách hàng Clara khi chị ấy đề nghị thêm 2 trang thiết kế nhưng giữ nguyên hạn thứ Sáu.', en: 'Quick call with client Clara who wants 2 extra pages without extending Friday’s deadline.' },
        partnerName: 'Clara',
        learnerRole: 'Người phụ trách dự án (Project Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi! Quick ask—could we add two extra product pages to the package and still deliver everything this Friday?', vi: 'Chào bạn! Hỏi nhanh chút—mình thêm hai trang sản phẩm vào gói và vẫn giao toàn bộ thứ Sáu này được không?' },
          { speaker: 'learner', en: 'I want to make sure we are on the same page, Clara. Adding two pages is outside our original scope, so finishing all of them by Friday would be tight.', vi: 'Mình muốn đảm bảo hai bên thống nhất nhé, Clara. Thêm hai trang nằm ngoài phạm vi ban đầu, nên làm xong hết vào thứ Sáu sẽ rất gấp.', hint: { vi: 'Dùng "on the same page" và "scope".', en: 'Use "on the same page" and "scope".' } },
          { speaker: 'partner', en: 'I see, but we really want to show the main site to our team on Friday afternoon.', vi: 'Mình hiểu, nhưng bên mình rất muốn cho nhóm xem trang chính vào chiều thứ Sáu.' },
          { speaker: 'learner', en: 'I understand your concern about Friday’s demo. Think of it this way: if we keep the main pages for Friday, it guarantees top quality for your meeting.', vi: 'Mình hiểu mối lo của bạn về buổi trình bày thứ Sáu. Hãy nghĩ theo hướng này: nếu giữ các trang chính cho thứ Sáu, điều đó đảm bảo chất lượng tốt nhất cho cuộc họp.', hint: { vi: 'Dùng "I understand your concern…" + "Think of it this way…".', en: 'Use "I understand your concern…" + "Think of it this way…".' } },
          { speaker: 'partner', en: 'That is fair. So when could we get the two extra pages?', vi: 'Nghe cũng hợp lý. Vậy khi nào bên mình nhận được hai trang thêm?' },
          { speaker: 'learner', en: 'Could we meet halfway? What if we deliver the main deliverables on Friday and push back the two extra pages to Tuesday?', vi: 'Mình gặp nhau ở điểm giữa được không? Hay là mình giao hạng mục chính vào thứ Sáu và dời hai trang thêm sang thứ Ba nhé?', hint: { vi: 'Dùng "Could we meet halfway?" và "What if we…?".', en: 'Use "Could we meet halfway?" and "What if we…?".' } },
          { speaker: 'partner', en: 'Tuesday works! Would you be able to keep the extra fee reasonable?', vi: 'Thứ Ba ổn đấy! Bạn giữ mức phí thêm hợp lý giúp mình được không?' },
          { speaker: 'learner', en: 'Yes, I am flexible on the fee since we are already working together. I really appreciate your flexibility too!', vi: 'Được chứ, mình có thể linh hoạt phần phí vì hai bên đang hợp tác sẵn. Mình cũng rất trân trọng sự linh hoạt của bạn!', hint: { vi: 'Dùng "flexible" và "appreciate".', en: 'Use "flexible" and "appreciate".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w101-c1', label: { vi: 'Mở đầu hợp tác & công nhận nỗi lo', en: 'Cooperative framing & empathy' }, description: { vi: 'Dùng được "on the same page" / "I understand your concern".', en: 'Used "on the same page" and "I understand your concern".' }, maxPoints: 5 },
        { id: 'w101-c2', label: { vi: 'Thuyết phục từ góc nhìn lợi ích đối phương', en: 'Value-based persuasion' }, description: { vi: 'Dùng được "Think of it this way…" và "guarantees".', en: 'Used "Think of it this way…" and "guarantees".' }, maxPoints: 5 },
        { id: 'w101-c3', label: { vi: 'Đề xuất điểm chung đôi bên cùng có lợi', en: 'Win-win compromise' }, description: { vi: 'Dùng tự nhiên "meet halfway", "what if we", "flexible".', en: 'Naturally used "meet halfway", "what if we", and "flexible".' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_97_TO_101: LessonDay[] = [
  ...WEEK_97,
  ...WEEK_98,
  ...WEEK_99,
  ...WEEK_100,
  ...WEEK_101,
];
