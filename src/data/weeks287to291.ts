import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_287 = buildWeekLessons({
  weekNumber: 287,
  level: 'Level B2→C1',
  weekTitleVi: 'Diễn đạt sắc thái tinh tế & Hedging chuẩn C1',
  weekTitleEn: 'C1 Hedging, Precision & Diplomatic Nuance',
  days: [
    {
      dayNumber: 1,
      slug: 'epistemic-hedging-tentative-claims',
      title: { vi: 'Hedging nhận thức: Khẳng định có chừng mực', en: 'Epistemic Hedging & Tentative Claims' },
      subtitle: { vi: 'plausible, tentatively, warrant, to a certain extent', en: 'Signal calibrated certainty without sounding hesitant' },
      goal: {
        vi: 'Thể hiện mức độ chắc chắn có căn cứ (hedging) bằng trạng từ và động từ chuẩn C1 thay vì nói tuyệt đối hóa.',
        en: 'Express calibrated certainty using C1 hedging adverbs and verbs rather than sweeping generalizations.',
      },
      intro: {
        vi: 'Chào mừng bạn bước vào Level B2→C1! Ở trình độ C1, người nói thuyết phục nhất không phải người khẳng định 100% mọi thứ, mà là người biết rào đón học thuật và chuyên nghiệp (hedging) để bảo vệ lập luận trước phản biện.',
        en: 'Welcome to Level B2→C1! Persuasive C1 speakers rarely make absolute claims; they use disciplined hedging to match the strength of their evidence.',
      },
      vocab: [
        { en: 'plausible', ipa: '/ˈplɔː.zə.bəl/', vi: 'hợp lý, có khả năng đúng', example: 'Given the Q2 churn spike, it seems plausible that onboarding friction played a role.', exampleVi: 'Xét đà tăng rời bỏ ở quý 2, có vẻ hợp lý khi cho rằng rào cản lúc làm quen sản phẩm đã tác động.' },
        { en: 'tentatively', ipa: '/ˈten.tə.tɪv.li/', vi: 'một cách thận trọng, bước đầu (chưa chốt cứng)', example: 'We can tentatively attribute the recovery to revised pricing tiers.', exampleVi: 'Ta có thể bước đầu quy sự phục hồi này cho các gói giá đã điều chỉnh.' },
        { en: 'warrant', ipa: '/ˈwɔːr.ənt/', vi: 'đáng để, biện minh cho (hành động/kết luận)', example: 'These preliminary figures certainly warrant closer investigation.', exampleVi: 'Những con số sơ bộ này chắc chắn đáng để điều tra kỹ hơn.' },
        { en: 'to a certain extent', ipa: '/tuː ə ˈsɝː.tən ɪkˈstent/', vi: 'ở một mức độ nhất định', example: 'Automation addresses efficiency to a certain extent, yet oversight remains vital.', exampleVi: 'Tự động hóa giải quyết hiệu suất ở một mức độ nhất định, nhưng sự giám sát vẫn thiết yếu.' },
      ],
      patterns: [
        {
          en: 'While the hypothesis appears [plausible], we can only [tentatively] conclude that it [warrants] a broader rollout.',
          vi: 'Dù giả thuyết có vẻ [hợp lý], ta chỉ có thể kết luận [thận trọng] rằng nó [đáng để] triển khai rộng hơn.',
          note: {
            vi: 'Kết hợp "appears plausible" với "tentatively" giúp câu nói vừa tự tin vừa an toàn về mặt dữ liệu.',
            en: 'Pairing "appears plausible" with "tentatively" signals rigor rather than uncertainty.',
          },
        },
        {
          en: 'This trend holds true [to a certain extent], though additional variables may be at play.',
          vi: 'Xu hướng này đúng [ở một mức độ nhất định], dù có thể còn các biến số khác tác động.',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɔː.zə.bəl/ · tentatively /ˈten.tə.tɪv.li/',
          ipa: '/ˈplɔː.zə.bəl · ˈten.tə.tɪv.li/',
          tip: { vi: 'Âm "s" trong "plausible" đọc thành /z/: PLAW-zuh-buhl; giữ rõ âm tiết giữa trong "tentatively".', en: 'Pronounce the "s" in "plausible" as /z/: PLAW-zuh-buhl; keep every syllable crisp in "tentatively".' },
          example: 'plausible · tentatively · warrant',
        },
      ],
      audioLines: [
        'At the C1 level, absolute statements often invite unnecessary pushback in serious discussions.',
        'Instead of saying "This policy solved everything," say "It seems plausible that the policy helped to a certain extent."',
        'Words like "tentatively" and "warrant" let you state a clear direction without overstating your evidence.',
        'Precision in hedging shows intellectual maturity, not a lack of confidence.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chuyển câu tuyệt đối "Remote work always boosts productivity" sang dạng hedging chuẩn C1.', en: 'Listen and hedge the absolute claim "Remote work always boosts productivity" at C1 level.' },
      ],
      voicePromptEn: 'While this explanation appears plausible to a certain extent, the findings tentatively warrant a second review.',
      voicePromptVi: 'Dù lời giải thích này có vẻ hợp lý ở một mức độ nhất định, các phát hiện bước đầu đáng để rà soát lại lần hai.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phân biệt lời góp ý thẳng thắn và phản hồi ngoại giao khéo léo!', en: 'Day 2: Listening to diplomatic pushback and tactful disagreement!' },
    },
    {
      dayNumber: 2,
      slug: 'diplomatic-softening-disagreement',
      title: { vi: 'Phản hồi bất đồng tinh tế & Giảm nhẹ phê bình', en: 'Diplomatic Softening & Tactful Pushback' },
      subtitle: { vi: 'with all due respect, reservations, counterproductive, nuanced', en: 'Disagree firmly without damaging executive rapport' },
      goal: {
        vi: 'Nghe hiểu và diễn đạt sự không đồng tình sắc bén nhưng khéo léo (diplomatic pushback) trong họp cấp cao.',
        en: 'Recognize and deliver firm yet diplomatic pushback during high-stakes discussions.',
      },
      intro: {
        vi: 'Trong môi trường lãnh đạo quốc tế, nói thẳng "Your plan will fail" dễ tạo phòng thủ. Hôm nay bạn luyện tai nghe và dùng những cụm giảm nhẹ đầy uy lực như "have reservations about" hay "counterproductive".',
        en: 'In senior meetings, blunt rejection triggers defensiveness. Today you train your ear and voice to deliver tactful, high-trust disagreement.',
      },
      vocab: [
        { en: 'with all due respect', ipa: '/wɪð ɔːl djuː rɪˈspekt/', vi: 'xin phép nói thẳng với tất cả sự tôn trọng (trước khi phản bác)', example: 'With all due respect, cutting QA timelines right now could backfire.', exampleVi: 'Xin phép nói thẳng với tất cả sự tôn trọng, cắt giảm thời gian kiểm thử lúc này có thể phản tác dụng.' },
        { en: 'reservations', ipa: '/ˌrez.ɚˈveɪ.ʃənz/', vi: 'những e ngại, băn khoăn có cơ sở', example: 'Several directors expressed strong reservations about rushing the merger.', exampleVi: 'Một số giám đốc bày tỏ sự e ngại sâu sắc về việc thúc đẩy sáp nhập quá gấp.' },
        { en: 'counterproductive', ipa: '/ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/', vi: 'phản tác dụng, đi ngược mục tiêu', example: 'Micromanaging senior engineers often proves counterproductive.', exampleVi: 'Quản lý vi mô các kỹ sư cấp cao thường tỏ ra phản tác dụng.' },
        { en: 'nuanced', ipa: '/ˈnuː.ɑːnst/', vi: 'tinh tế, có nhiều tầng sắc thái', example: 'Customer feedback calls for a more nuanced interpretation than raw star ratings.', exampleVi: 'Phản hồi khách hàng đòi hỏi cách diễn giải tinh tế hơn là chỉ nhìn điểm sao thô.' },
      ],
      patterns: [
        {
          en: 'I appreciate the intent behind this proposal, yet I still have [reservations] that it could prove [counterproductive].',
          vi: 'Tôi trân trọng thiện chí của đề xuất này, nhưng tôi vẫn có [e ngại] rằng nó có thể [phản tác dụng].',
        },
      ],
      pronunciation: [
        {
          sound: 'reservations /ˌrez.ɚˈveɪ.ʃənz/ · counterproductive /ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/',
          ipa: '/ˌrez.ɚˈveɪ.ʃənz · ˌkaʊn.t̬ɚ.prəˈdʌk.tɪv/',
          tip: { vi: 'Nhấn âm VAY trong "reservations" và DUC trong "counterproductive".', en: 'Stress VAY in "reservations" and DUC in "counterproductive".' },
          example: 'reservations · counterproductive · nuanced',
        },
      ],
      audioLines: [
        'Diplomatic speakers acknowledge the goal before questioning the method.',
        'Saying "I have slight reservations about the timeline" invites collaboration rather than conflict.',
        'Notice that "with all due respect" must stay calm in tone—if said sharply, it sounds hostile.',
        'Framing a critique around what might be counterproductive keeps the focus on shared results.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài nghe 3 câu hỏi và thu âm 1 câu phản đối khéo kế hoạch cắt giảm đào tạo.', en: 'Complete the 3-item listening quiz and record a tactful objection to cutting training.' },
      ],
      voicePromptEn: 'I see the urgency, yet I have reservations that freezing hiring now could prove counterproductive in Q4.',
      voicePromptVi: 'Tôi hiểu tính cấp bách, nhưng tôi e ngại rằng đóng băng tuyển dụng lúc này có thể phản tác dụng vào quý 4.',
      nextDayTeaser: { vi: 'Ngày 3: Thay thế từ vựng chung chung bằng động từ & tính từ chính xác chuẩn C1!', en: 'Day 3: Upgrading vague B2 vocabulary to sharp C1 precision!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe từng đoạn ngắn trong cuộc họp và chọn nhận định đúng về sắc thái người nói.', en: 'Listen to each meeting excerpt and choose the accurate interpretation of the speaker’s nuance.' },
        items: [
          {
            id: 'w287d2-q1',
            audioText: 'I appreciate how quickly your team assembled this draft, though I have some reservations about launching before legal signs off.',
            question: { vi: 'Người nói đang thể hiện thái độ gì?', en: 'What stance is the speaker taking?' },
            options: [
              'They want to praise the team and launch immediately',
              'They acknowledge the effort while tactfully opposing an early launch',
              'They believe the legal team is slowing everyone down',
              'They are refusing to read the draft completely',
            ],
            correctIndex: 1,
            explanation: { vi: 'Họ khen nỗ lực làm nhanh ("appreciate"), rồi dùng "have some reservations" để cản việc ra mắt sớm.', en: 'They validate the effort first, then use "reservations" to push back against launching prematurely.' },
          },
          {
            id: 'w287d2-q2',
            audioText: 'With all due respect, doubling mandatory status meetings may actually prove counterproductive when engineers need deep focus.',
            question: { vi: 'Tại sao người nói dùng "counterproductive"?', en: 'Why does the speaker describe the meetings as "counterproductive"?' },
            options: [
              'To suggest extra meetings will hurt rather than help output',
              'To ask for two more hours of status calls per week',
              'To prove engineers enjoy frequent check-ins',
              'To announce a new meeting schedule starting Monday',
            ],
            correctIndex: 0,
            explanation: { vi: '"Counterproductive" nghĩa là làm ngược lại mục tiêu tăng hiệu quả.', en: '"Counterproductive" signals the policy will undermine engineering output.' },
          },
          {
            id: 'w287d2-q3',
            audioText: 'Rather than labeling the campaign a total failure, a more nuanced reading shows strong brand lift in Tier-1 cities.',
            question: { vi: 'Ý chính của cách nhìn "nuanced reading" ở đây là gì?', en: 'What does a "nuanced reading" reveal here?' },
            options: [
              'The campaign failed equally in every region',
              'Brand lift declined sharply in major cities',
              'Results are mixed, with real gains in key urban markets',
              'Marketing metrics should be ignored altogether',
            ],
            correctIndex: 2,
            explanation: { vi: 'Cách nhìn tinh tế ("nuanced") tách bạch được điểm sáng tăng nhận diện ở thành phố lớn.', en: 'A nuanced interpretation separates weak overall totals from real gains in Tier-1 cities.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'lexical-precision-vs-vagueness',
      title: { vi: 'Độ chính xác từ vựng: Thay "very big/bad" bằng chuẩn C1', en: 'Lexical Precision: Replacing Vague Qualifiers' },
      subtitle: { vi: 'exacerbate, mitigate, unprecedented, marginal', en: 'Express exact magnitude and impact effortlessly' },
      goal: {
        vi: 'Loại bỏ các cụm mờ nhạt như "make worse", "make smaller", "very rare" và thay bằng động từ/tính từ C1 sắc nét.',
        en: 'Replace generic B2 phrases like "make worse" or "very small" with exact C1 verbs and adjectives.',
      },
      intro: {
        vi: 'Điểm khác biệt lớn giữa B2 và C1 là độ nét của từ vựng (lexical precision). Thay vì nói "make the problem worse", người nói C1 dùng "exacerbate"; thay vì "a tiny improvement", họ nói "a marginal gain".',
        en: 'A hallmark of C1 fluency is precision. Instead of saying "make the crisis worse," C1 speakers say "exacerbate the crisis"; instead of "a tiny gain," they say "a marginal gain."',
      },
      vocab: [
        { en: 'exacerbate', ipa: '/ɪɡˈzæs.ɚ.beɪt/', vi: 'làm trầm trọng thêm (vấn đề sẵn có)', example: 'Delayed communication only exacerbated client anxiety during the outage.', exampleVi: 'Việc chậm thông tin chỉ làm nỗi lo của khách hàng trầm trọng thêm trong lúc sập hệ thống.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu, làm dịu bớt tác động xấu', example: 'Diversifying suppliers helped mitigate currency volatility.', exampleVi: 'Đa dạng hóa nhà cung cấp giúp giảm thiểu biến động tỷ giá.' },
        { en: 'unprecedented', ipa: '/ʌnˈpres.ə.den.t̬ɪd/', vi: 'chưa từng có tiền lệ', example: 'The coastal grid faced unprecedented demand during the heatwave.', exampleVi: 'Lưới điện ven biển đối mặt nhu cầu chưa từng có tiền lệ suốt đợt nắng nóng.' },
        { en: 'marginal', ipa: '/ˈmɑːr.dʒə.nəl/', vi: 'không đáng kể, rất nhỏ (ở mức cận biên)', example: 'Redesigning the footer yielded only a marginal uptick in conversions.', exampleVi: 'Thiết kế lại chân trang chỉ mang lại mức tăng chuyển đổi không đáng kể.' },
      ],
      patterns: [
        {
          en: 'Rather than [mitigating] the bottleneck, the shortcut [exacerbated] delays while delivering only [marginal] savings.',
          vi: 'Thay vì [giảm thiểu] điểm nghẽn, lối tắt đó lại [làm trầm trọng thêm] sự chậm trễ mà chỉ tiết kiệm [không đáng kể].',
        },
      ],
      pronunciation: [
        {
          sound: 'exacerbate /ɪɡˈzæs.ɚ.beɪt/ · unprecedented /ʌnˈpres.ə.den.t̬ɪd/',
          ipa: '/ɪɡˈzæs.ɚ.beɪt · ʌnˈpres.ə.den.t̬ɪd/',
          tip: { vi: 'Nhấn âm ZAS trong "exacerbate" (ig-ZAS-er-bayt) và PRES trong "unprecedented".', en: 'Stress ZAS in "exacerbate" and PRES in "unprecedented".' },
          example: 'exacerbate · mitigate · unprecedented · marginal',
        },
      ],
      audioLines: [
        'Vague modifiers like "very bad" or "really small" blur your credibility in expert rooms.',
        'Use "exacerbate" when an action worsens an existing flaw, and "mitigate" when it softens risk.',
        'Reserve "unprecedented" strictly for events with no historical parallel—avoid overusing it.',
        'When an improvement barely moves the needle, calling it "marginal" sounds crisp and objective.',
      ],
      missionSteps: [
        { vi: 'Nghe và nói lại câu phân tích một thay đổi chính sách bằng cả hai từ "mitigate" và "marginal".', en: 'Listen and summarize a policy shift using both "mitigate" and "marginal".' },
      ],
      voicePromptEn: 'Although the new fee aimed to mitigate congestion, it delivered marginal benefits and exacerbated complaints.',
      voicePromptVi: 'Dù mức phí mới nhằm giảm thiểu ùn tắc, nó chỉ mang lại lợi ích không đáng kể và làm phàn nàn trầm trọng thêm.',
      nextDayTeaser: { vi: 'Ngày 4: Rào đón điều kiện bằng albeit, notwithstanding và caveat!', en: 'Day 4: Strategic qualifiers using albeit, notwithstanding, and caveats!' },
    },
    {
      dayNumber: 4,
      slug: 'qualifiers-concessive-framing',
      title: { vi: 'Rào đón điều kiện & Nhượng bộ chiến lược', en: 'Strategic Qualifiers & Concessive Framing' },
      subtitle: { vi: 'albeit, notwithstanding, contingent upon, caveat', en: 'Pack conditions and exceptions cleanly into one breath' },
      goal: {
        vi: 'Nén điều kiện ràng buộc và ngoại lệ vào cùng một câu mượt mà chuẩn C1 thay vì tách nhiều câu vụn.',
        en: 'Embed conditions, exceptions, and caveats seamlessly into single C1 sentences.',
      },
      intro: {
        vi: 'Người nói C1 biết cách thừa nhận ngoại lệ ngay trong mạch câu chính bằng những liên từ cô đọng như "albeit" hoặc "contingent upon". Điều này giúp bài nói gọn gàng, sắc sảo và khó bị bắt bẻ.',
        en: 'C1 speakers pack exceptions directly into their main clause with compact connectors like "albeit" and "contingent upon," keeping arguments tight and bulletproof.',
      },
      vocab: [
        { en: 'albeit', ipa: '/ɔːlˈbiː.ɪt/', vi: 'mặc dù (dùng gọn trước cụm tính từ/danh từ/giới từ)', example: 'Adoption grew steadily throughout Asia, albeit at an uneven pace.', exampleVi: 'Mức độ đón nhận tăng đều khắp châu Á, mặc dù với tốc độ chưa đồng đều.' },
        { en: 'notwithstanding', ipa: '/ˌnɑːt.wɪðˈstæn.dɪŋ/', vi: 'bất chấp, mặc cho (trang trọng)', example: 'Short-term volatility notwithstanding, the long-term fundamentals remain sound.', exampleVi: 'Bất chấp biến động ngắn hạn, các nền tảng dài hạn vẫn vững chắc.' },
        { en: 'contingent upon', ipa: '/kənˈtɪn.dʒənt əˈpɑːn/', vi: 'tùy thuộc vào, phụ thuộc điều kiện', example: 'Final budget approval is contingent upon verifiable pilot metrics.', exampleVi: 'Việc phê duyệt ngân sách cuối cùng tùy thuộc vào các chỉ số thử nghiệm kiểm chứng được.' },
        { en: 'caveat', ipa: '/ˈkæv.i.ɑːt/', vi: 'lưu ý giới hạn, điều kiện kèm theo', example: 'I endorse the forecast, with one important caveat regarding supply lead times.', exampleVi: 'Tôi ủng hộ dự báo này, kèm theo một lưu ý quan trọng về thời gian chờ nguồn cung.' },
      ],
      patterns: [
        {
          en: 'Our expansion plan looks promising, [albeit] [contingent upon] local regulatory clearance.',
          vi: 'Kế hoạch mở rộng của ta rất hứa hẹn, [mặc dù] [tùy thuộc vào] việc được cơ quan quản lý địa phương thông qua.',
        },
      ],
      pronunciation: [
        {
          sound: 'albeit /ɔːlˈbiː.ɪt/ · caveat /ˈkæv.i.ɑːt/',
          ipa: '/ɔːlˈbiː.ɪt · ˈkæv.i.ɑːt/',
          tip: { vi: '"Albeit" đọc 3 âm tiết: awl-BEE-it; "caveat" nhấn âm đầu: KAV-ee-aht.', en: '"Albeit" has 3 syllables: awl-BEE-it; stress the first syllable of "caveat": KAV-ee-aht.' },
          example: 'albeit · caveat · contingent upon',
        },
      ],
      audioLines: [
        'Use "albeit" to attach a quick qualification without starting a whole new clause.',
        'For example: "The prototype performed reliably, albeit under controlled lab conditions."',
        'When funding or approval depends on a milestone, "contingent upon" states the boundary cleanly.',
        'Adding "with one caveat" signals foresight before critics even raise the point.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và luyện nối một kết quả tích cực với điều kiện giới hạn bằng "albeit" hoặc "caveat".', en: 'Listen and link a positive outcome to a clear boundary using "albeit" or "caveat".' },
      ],
      voicePromptEn: 'Growth resumed in Q3, albeit slowly, with future hiring contingent upon sustained cash flow.',
      voicePromptVi: 'Tăng trưởng đã trở lại trong quý 3, dù còn chậm, với việc tuyển thêm phụ thuộc vào dòng tiền ổn định.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp lập trường C1 tinh tế trong bài nói 1 phút!', en: 'Day 5: Delivering a cohesive 1-minute nuanced stance!' },
    },
    {
      dayNumber: 5,
      slug: 'nuanced-stance-synthesis-talk',
      title: { vi: 'Tổng hợp lập trường tinh tế chuẩn C1', en: 'Synthesizing a Nuanced C1 Stance' },
      subtitle: { vi: 'disproportionate, overarching, ambiguous, calibrate', en: 'Deliver a balanced 1-minute commentary with precision' },
      goal: {
        vi: 'Kết nối hedging, độ chính xác từ vựng và nhượng bộ chiến lược vào một đoạn phát biểu 1 phút mạch lạc.',
        en: 'Combine hedging, lexical precision, and concessive qualifiers in a 1-minute spoken commentary.',
      },
      intro: {
        vi: 'Hôm nay bạn ráp toàn bộ công cụ Tuần 287 thành một bài nói mẫu hoàn chỉnh về việc cân đối giữa tăng tốc AI và kiểm soát rủi ro—đầy sắc thái, khách quan và chuẩn mực điều hành.',
        en: 'Today you weave every tool from Week 287 into a polished 1-minute stance on balancing rapid AI deployment with risk governance.',
      },
      vocab: [
        { en: 'disproportionate', ipa: '/ˌdɪs.prəˈpɔːr.ʃən.ət/', vi: 'mất cân xứng, chênh lệch quá mức', example: 'Unchecked automation can impose a disproportionate burden on entry-level roles.', exampleVi: 'Tự động hóa thiếu kiểm soát có thể đặt gánh nặng mất cân xứng lên các vị trí mới vào nghề.' },
        { en: 'overarching', ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/', vi: 'bao trùm, xuyên suốt tổng thể', example: 'Our overarching priority is reliability rather than speed alone.', exampleVi: 'Ưu tiên bao trùm của chúng ta là độ tin cậy chứ không chỉ riêng tốc độ.' },
        { en: 'ambiguous', ipa: '/æmˈbɪɡ.ju.əs/', vi: 'mơ hồ, có thể hiểu theo nhiều nghĩa', example: 'Ambiguous ownership guidelines always slow down crisis response.', exampleVi: 'Hướng dẫn phân quyền mơ hồ luôn làm chậm phản ứng khi khủng hoảng.' },
        { en: 'calibrate', ipa: '/ˈkæl.ə.breɪt/', vi: 'hiệu chỉnh, cân chỉnh chính xác theo bối cảnh', example: 'Leaders must calibrate communication tone to match cultural expectations.', exampleVi: 'Người dẫn dắt phải cân chỉnh giọng điệu giao tiếp sao cho khớp kỳ vọng văn hóa.' },
      ],
      patterns: [
        {
          en: 'To achieve our [overarching] goal without creating [disproportionate] risk, we should [calibrate] the rollout carefully.',
          vi: 'Để đạt mục tiêu [bao trùm] mà không tạo rủi ro [mất cân xứng], ta cần [cân chỉnh] đợt triển khai thật kỹ.',
        },
      ],
      pronunciation: [
        {
          sound: 'disproportionate /ˌdɪs.prəˈpɔːr.ʃən.ət/ · ambiguous /æmˈbɪɡ.ju.əs/',
          ipa: '/ˌdɪs.prəˈpɔːr.ʃən.ət · æmˈbɪɡ.ju.əs/',
          tip: { vi: 'Nhấn âm POR trong "disproportionate" và BIG trong "ambiguous".', en: 'Stress POR in "disproportionate" and BIG in "ambiguous".' },
          example: 'disproportionate · overarching · ambiguous · calibrate',
        },
      ],
      audioLines: [
        'Our overarching goal is to capture efficiency gains without introducing disproportionate operational risk.',
        'While initial pilot metrics look plausible, we can only tentatively scale them—albeit contingent upon clearer audit trails.',
        'Ambiguous guidelines would exacerbate team friction rather than mitigate it.',
        'With one caveat around vendor readiness, calibrating our rollout in two phases remains the most prudent path.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu tốc độ tự nhiên rồi thu âm lại trọn vẹn trong 1 phút không nhìn chữ.', en: 'Listen to the model commentary and record a full 1-minute take without notes.' },
      ],
      voicePromptEn: 'Our overarching goal is to calibrate the rollout carefully so we mitigate risk without ambiguous rules.',
      voicePromptVi: 'Mục tiêu bao trùm của ta là cân chỉnh đợt triển khai cẩn thận để giảm thiểu rủi ro mà không có quy định mơ hồ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill rào đón & chính xác hóa câu nói trong 8 giây!', en: 'Day 6: Speed Drill on C1 hedging and lexical precision in 8 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week287-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hedging & Sắc thái chuẩn C1', en: 'Speed Drill: C1 Hedging & Nuance' },
      subtitle: { vi: 'Tinh chỉnh câu khẳng định thô thành câu chuẩn C1 trong 8 giây', en: 'Transform blunt claims into calibrated C1 statements in 8 seconds' },
      goal: {
        vi: 'Bật phản xạ chuyển câu nói cực đoan sang diễn đạt cân bằng, ngoại giao trong 8 giây.',
        en: 'Reframe blunt or overconfident statements into diplomatic C1 language within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 287! Mỗi tình huống cho bạn 8 giây để nâng cấp một phát biểu thô ráp thành câu nói sắc sảo, rào đón chặt chẽ.',
        en: 'Time for Week 287 Speed Drill! You have 8 seconds per prompt to upgrade a blunt remark into calibrated C1 phrasing.',
      },
      vocab: [
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi (có thể vận hành bền vững)', example: 'Solar microgrids are now a viable option for remote clinics.', exampleVi: 'Lưới điện mặt trời quy mô nhỏ nay là lựa chọn khả thi cho các trạm y tế vùng xa.' },
        { en: 'skewed', ipa: '/skjuːd/', vi: 'bị lệch, méo mó (số liệu/góc nhìn)', example: 'Voluntary surveys often produce skewed satisfaction scores.', exampleVi: 'Khảo sát tự nguyện thường cho ra điểm hài lòng bị lệch.' },
        { en: 'pragmatic', ipa: '/præɡˈmæt̬.ɪk/', vi: 'thực tế, thực dụng theo hướng giải quyết vấn đề', example: 'We need a pragmatic compromise rather than an ideological debate.', exampleVi: 'Ta cần một thỏa hiệp thực tế thay vì tranh luận thuần lý thuyết.' },
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh bằng dữ kiện cụ thể', example: 'Could you substantiate that forecast with regional retention data?', exampleVi: 'Bạn có thể chứng minh dự báo đó bằng dữ liệu giữ chân khách hàng theo vùng không?' },
      ],
      patterns: [
        {
          en: 'That sounds [viable] in theory, yet without data to [substantiate] it, a [pragmatic] pilot is safer.',
          vi: 'Nghe có vẻ [khả thi] trên lý thuyết, nhưng nếu thiếu dữ liệu [chứng minh], một thử nghiệm [thực tế] sẽ an toàn hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/ · substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/ˈvaɪ.ə.bəl · səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Đọc rõ 3 âm tiết "VI-uh-buhl" cho "viable" và nhấn âm STAN trong "substantiate".', en: 'Articulate all 3 syllables in "viable" and stress STAN in "substantiate".' },
          example: 'viable · skewed · pragmatic · substantiate',
        },
      ],
      audioLines: [
        'In C1 meetings, you rarely have ten minutes to polish an answer—you must hedge in real time.',
        'Notice how shifting "This will definitely fail" to "I have reservations this is viable as scoped" saves relationships.',
        'When numbers look too good to be true, ask calmly whether the sample might be skewed.',
        'Ready for three 8-second prompts? Keep your tone steady and measured!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 3 câu Speed Drill trong giới hạn 8 giây mỗi câu.', en: 'Complete all 3 Speed Drill prompts within the 8-second target.' },
      ],
      voicePromptEn: 'The proposal looks pragmatically viable, provided we substantiate the projections with unskewed data.',
      voicePromptVi: 'Đề xuất có vẻ khả thi về mặt thực tế, miễn là ta chứng minh được các dự phóng bằng dữ liệu không bị lệch.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp đánh giá rủi ro chiến lược cùng Giám đốc Clara!', en: 'Day 7: Role-Play a high-stakes strategy review with Director Clara!' },
      speedDrill: [
        {
          id: 'w287-sd1',
          promptEn: 'A colleague claims: "Our new pricing model guarantees 40% growth." Hedge this claim diplomatically in 8 seconds.',
          promptVi: 'Đồng nghiệp khẳng định: "Mô hình giá mới đảm bảo tăng trưởng 40%." Hãy rào đón lại thật khéo trong 8 giây.',
          sampleAnswerEn: 'The model looks plausible, though we can only tentatively project gains contingent upon early retention data.',
          sampleAnswerVi: 'Mô hình nghe có vẻ hợp lý, nhưng ta chỉ có thể dự phóng thận trọng tùy thuộc dữ liệu giữ chân ban đầu.',
          targetSeconds: 8,
        },
        {
          id: 'w287-sd2',
          promptEn: 'You disagree with a manager’s plan to skip user testing before launch. Push back tactfully.',
          promptVi: 'Bạn không đồng ý với kế hoạch bỏ qua bước thử nghiệm người dùng trước khi ra mắt. Hãy phản hồi khéo léo.',
          sampleAnswerEn: 'With all due respect, I have reservations that skipping testing could prove counterproductive and exacerbate support volume.',
          sampleAnswerVi: 'Xin phép nói thẳng, tôi e rằng bỏ qua thử nghiệm có thể phản tác dụng và làm lượng yêu cầu hỗ trợ tăng nặng thêm.',
          targetSeconds: 8,
        },
        {
          id: 'w287-sd3',
          promptEn: 'Summarize a good pilot result that had one weakness: only 20 users were surveyed.',
          promptVi: 'Tóm tắt một kết quả thử nghiệm tốt nhưng có một điểm yếu: mới khảo sát 20 người dùng.',
          sampleAnswerEn: 'Early feedback is encouraging, albeit with one caveat: the small sample may be somewhat skewed.',
          sampleAnswerVi: 'Phản hồi ban đầu rất khả quan, mặc dù kèm một lưu ý: mẫu nhỏ này có thể hơi bị lệch.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week287-roleplay',
      title: { vi: 'Nhập vai: Họp rà soát rủi ro đầy tinh tế', en: 'Role-Play: Tactful Stakeholder Review' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Giám đốc Sản phẩm Clara', en: '6-turn diplomatic strategy review with VP of Product Clara' },
      goal: {
        vi: 'Vận dụng hedging, từ vựng chính xác và nhượng bộ chiến lược trong cuộc họp phản biện trực tiếp.',
        en: 'Apply C1 hedging, lexical precision, and concessive framing in a live review conversation.',
      },
      intro: {
        vi: 'Bạn đang họp 1-1 với Clara (Phó Chủ tịch Sản phẩm). Cô ấy muốn đẩy nhanh lịch ra mắt tính năng AI mới, còn bạn cần nêu rủi ro một cách tinh tế, thuyết phục và mang tính xây dựng.',
        en: 'You are in a 1-on-1 review with Clara, VP of Product. She wants to accelerate an AI feature launch; your job is to raise calibrated concerns diplomatically.',
      },
      vocab: [
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận chung của tập thể', example: 'After an hour of debate, the committee reached a pragmatic consensus.', exampleVi: 'Sau một giờ tranh luận, ủy ban đã đạt được đồng thuận thực tế.' },
        { en: 'ramifications', ipa: '/ˌræm.ə.fəˈkeɪ.ʃənz/', vi: 'hệ lụy, tác động dây chuyền sâu rộng', example: 'We must weigh the reputational ramifications before publishing early results.', exampleVi: 'Ta phải cân nhắc các hệ lụy uy tín trước khi công bố kết quả sớm.' },
        { en: 'reconcile', ipa: '/ˈrek.ən.saɪl/', vi: 'dung hòa, hóa giải (hai mục tiêu/quan điểm trái ngược)', example: 'The challenge is reconciling rapid innovation with strict privacy safeguards.', exampleVi: 'Thách thức là dung hòa đổi mới nhanh với các hàng rào bảo mật nghiêm ngặt.' },
        { en: 'measured', ipa: '/ˈmeʒ.ɚd/', vi: 'điềm tĩnh, chừng mực và có cân nhắc', example: 'Investors responded well to her measured assessment of market headwinds.', exampleVi: 'Nhà đầu tư phản hồi tích cực trước đánh giá chừng mực của bà về sức cản thị trường.' },
      ],
      patterns: [
        {
          en: 'To [reconcile] speed with quality, a [measured] phased launch seems far less risky than an all-at-once release.',
          vi: 'Để [dung hòa] tốc độ và chất lượng, việc ra mắt từng giai đoạn [có cân nhắc] có vẻ ít rủi ro hơn nhiều so với tung ra ồ ạt.',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · ramifications /ˌræm.ə.fəˈkeɪ.ʃənz/',
          ipa: '/kənˈsen.səs · ˌræm.ə.fəˈkeɪ.ʃənz/',
          tip: { vi: 'Nhấn âm SEN trong "consensus" và CAY trong "ramifications".', en: 'Stress SEN in "consensus" and CAY in "ramifications".' },
          example: 'consensus · ramifications · reconcile · measured',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Clara', text: 'I’d love to move our AI assistant launch up by three weeks—marketing already has momentum.' },
        { speaker: 'B', speakerLabel: 'You', text: 'I appreciate the momentum, Clara, though I have slight reservations about compressing the QA cycle.' },
        { speaker: 'A', speakerLabel: 'Clara', text: 'Fair enough—what specifically concerns you if we ship early?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Early error rates look marginal, albeit with one caveat: enterprise edge cases could exacerbate support load.' },
        { speaker: 'A', speakerLabel: 'Clara', text: 'So how do we reconcile marketing’s deadline with engineering’s safety threshold?' },
        { speaker: 'B', speakerLabel: 'You', text: 'A measured beta for 10% of accounts seems viable, contingent upon clean latency metrics by Friday.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại nhập vai 6 lượt với Clara và tự chấm điểm sắc thái C1.', en: 'Complete the 6-turn role-play with Clara and score your C1 diplomacy.' },
      ],
      voicePromptEn: 'To reconcile speed with trust, a measured beta rollout seems plausible, contingent upon stable error rates.',
      voicePromptVi: 'Để dung hòa tốc độ với niềm tin, việc mở thử nghiệm beta chừng mực có vẻ hợp lý, tùy thuộc tỷ lệ lỗi ổn định.',
      nextDayTeaser: { vi: 'Tuần 288: Ngôn ngữ học thuật & Trích dẫn nguồn tin cậy!', en: 'Week 288: Academic Register & Citing Evidence!' },
      rolePlay: {
        scenario: {
          vi: 'Họp 1-1 với Phó Chủ tịch Sản phẩm Clara để thương lượng lịch ra mắt tính năng AI một cách tinh tế.',
          en: '1-on-1 review with VP of Product Clara to negotiate an AI launch timeline diplomatically.',
        },
        partnerName: 'Clara (VP of Product)',
        learnerRole: 'Trưởng nhóm Chiến lược Sản phẩm (Product Lead)',
        lines: [
          { speaker: 'partner', en: 'Marketing is eager to announce our AI assistant next Monday. Are we ready to pull the launch forward?', vi: 'Bộ phận Marketing đang rất muốn công bố trợ lý AI vào thứ Hai tới. Ta đã sẵn sàng đẩy lịch ra mắt lên sớm chưa?' },
          { speaker: 'learner', en: 'I share their enthusiasm, though with all due respect, I have reservations that rushing QA could prove counterproductive.', vi: 'Tôi hiểu sự hào hứng đó, nhưng xin phép nói thẳng, tôi e ngại rằng thúc ép kiểm thử có thể phản tác dụng.', hint: { vi: 'Dùng "reservations" và "counterproductive".', en: 'Use "reservations" and "counterproductive".' } },
          { speaker: 'partner', en: 'Why counterproductive? Our pilot satisfaction score hit 92% last week.', vi: 'Sao lại phản tác dụng? Điểm hài lòng thử nghiệm tuần trước đạt tới 92% cơ mà.' },
          { speaker: 'learner', en: 'That score is encouraging, albeit with one caveat: the pilot sample may be skewed toward tech-savvy users.', vi: 'Điểm số đó rất khích lệ, mặc dù kèm một lưu ý: mẫu thử nghiệm có thể hơi lệch về nhóm người dùng rành công nghệ.', hint: { vi: 'Dùng "albeit", "caveat", "skewed".', en: 'Use "albeit", "caveat", and "skewed".' } },
          { speaker: 'partner', en: 'Good catch. Still, delaying completely has reputational ramifications—how do we reconcile both sides?', vi: 'Phát hiện hay đấy. Dù vậy, hoãn hoàn toàn cũng có hệ lụy uy tín—làm sao dung hòa cả hai phía?' },
          { speaker: 'learner', en: 'A measured phased rollout seems viable, contingent upon keeping error rates marginal during the first week.', vi: 'Triển khai từng bước có cân nhắc có vẻ khả thi, tùy thuộc vào việc giữ tỷ lệ lỗi ở mức rất nhỏ trong tuần đầu.', hint: { vi: 'Dùng "measured", "viable", "contingent upon", "marginal".', en: 'Use "measured", "viable", "contingent upon", and "marginal".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w287-c1', label: { vi: 'Hedging có chừng mực', en: 'Calibrated C1 hedging' }, description: { vi: 'Dùng tự nhiên "plausible", "tentatively", "reservations", "contingent upon".', en: 'Used calibrated hedging rather than blunt or hesitant language.' }, maxPoints: 5 },
        { id: 'w287-c2', label: { vi: 'Từ vựng chính xác & nhượng bộ', en: 'Precision & concessive framing' }, description: { vi: 'Kết hợp khéo "albeit", "caveat", "marginal", "counterproductive".', en: 'Embedded caveats and exact descriptors smoothly.' }, maxPoints: 5 },
        { id: 'w287-c3', label: { vi: 'Giọng điệu ngoại giao điềm tĩnh', en: 'Measured executive tone' }, description: { vi: 'Giữ nhịp nói bình tĩnh, tôn trọng đối tác nhưng lập trường vẫn vững.', en: 'Maintained a calm, constructive, authoritative tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_288 = buildWeekLessons({
  weekNumber: 288,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngôn ngữ học thuật & Trích dẫn nguồn tin cậy',
  weekTitleEn: 'Academic Register & Citing Evidence',
  days: [
    {
      dayNumber: 1,
      slug: 'academic-register-nominalization',
      title: { vi: 'Văn phong học thuật & Danh từ hóa chuẩn C1', en: 'Academic Register & C1 Nominalization' },
      subtitle: { vi: 'proliferation, implementation, discrepancy, predominantly', en: 'Condense wordy clauses into authoritative academic prose' },
      goal: {
        vi: 'Chuyển đổi câu nói thông thường thành văn phong học thuật cô đọng bằng kỹ thuật danh từ hóa (nominalization).',
        en: 'Elevate conversational clauses into concise academic phrasing using nominalization.',
      },
      intro: {
        vi: 'Văn phong học thuật C1 không có nghĩa là viết dài dòng khó hiểu—nó dùng danh từ trừu tượng ("the proliferation of...", "a discrepancy between...") để nén nguyên nhân và kết quả vào một mạch phân tích sắc bén.',
        en: 'C1 academic register is not about sounding stiff—it uses nominalization ("the proliferation of...", "a discrepancy between...") to pack complex cause and effect cleanly.',
      },
      vocab: [
        { en: 'proliferation', ipa: '/prəˌlɪf.əˈreɪ.ʃən/', vi: 'sự gia tăng nhanh chóng, bùng nổ về số lượng', example: 'The proliferation of generative tools has reshaped entry-level hiring.', exampleVi: 'Sự bùng nổ các công cụ tạo sinh đã định hình lại tuyển dụng cấp đầu vào.' },
        { en: 'implementation', ipa: '/ˌɪm.plə.menˈteɪ.ʃən/', vi: 'sự triển khai thực thi (chính sách/kế hoạch)', example: 'Policy success depends less on design than on consistent implementation.', exampleVi: 'Thành công của chính sách phụ thuộc ít vào bản thiết kế mà nhiều vào sự thực thi nhất quán.' },
        { en: 'discrepancy', ipa: '/dɪˈskrep.ən.si/', vi: 'sự chênh lệch, bất nhất giữa hai số liệu/báo cáo', example: 'Auditors flagged a glaring discrepancy between self-reported hours and billing logs.', exampleVi: 'Kiểm toán viên chỉ ra sự chênh lệch rõ rệt giữa giờ tự khai và nhật ký tính phí.' },
        { en: 'predominantly', ipa: '/prɪˈdɑː.mə.nənt.li/', vi: 'phần lớn, chủ yếu là', example: 'Early adoption occurred predominantly among urban university graduates.', exampleVi: 'Sự đón nhận sớm diễn ra chủ yếu ở nhóm sinh viên tốt nghiệp đại học tại đô thị.' },
      ],
      patterns: [
        {
          en: 'The rapid [proliferation] of remote tools exposed a [discrepancy] in [implementation] across regional offices.',
          vi: 'Sự [gia tăng nhanh] của các công cụ làm từ xa đã bộc lộ [sự bất nhất] trong khâu [thực thi] giữa các văn phòng vùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'proliferation /prəˌlɪf.əˈreɪ.ʃən/ · discrepancy /dɪˈskrep.ən.si/',
          ipa: '/prəˌlɪf.əˈreɪ.ʃən · dɪˈskrep.ən.si/',
          tip: { vi: 'Nhấn âm RAY trong "proliferation" và CREP trong "discrepancy".', en: 'Stress RAY in "proliferation" and CREP in "discrepancy".' },
          example: 'proliferation · implementation · discrepancy · predominantly',
        },
      ],
      audioLines: [
        'In academic and policy speaking, nominalization turns actions into concepts you can compare.',
        'Instead of saying "People are using more AI apps, and offices apply rules differently," condense it.',
        'Say "The proliferation of AI tools has highlighted a discrepancy in policy implementation."',
        'Notice how "predominantly" replaces casual words like "mostly" with crisp precision.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chuyển câu "Many people use phones too much" thành cụm danh từ hóa chuẩn C1.', en: 'Listen and nominalize "Many people use phones too much" into a formal C1 phrase.' },
      ],
      voicePromptEn: 'The proliferation of hybrid models revealed a discrepancy in implementation, predominantly across mid-sized teams.',
      voicePromptVi: 'Sự gia tăng nhanh của mô hình kết hợp đã bộc lộ sự bất nhất trong thực thi, chủ yếu ở các nhóm quy mô vừa.',
      nextDayTeaser: { vi: 'Ngày 2: Động từ tường thuật & Thể hiện thái độ với nguồn trích dẫn!', en: 'Day 2: Reporting verbs that signal author stance and source credibility!' },
    },
    {
      dayNumber: 2,
      slug: 'reporting-verbs-stance-attribution',
      title: { vi: 'Động từ tường thuật & Trích dẫn nguồn tin cậy', en: 'Reporting Verbs & Source Attribution' },
      subtitle: { vi: 'corroborate, postulate, contend, refute', en: 'Show whether you endorse, question, or challenge a cited study' },
      goal: {
        vi: 'Phân biệt sắc thái ủng hộ, trung lập hay bác bỏ qua động từ trích dẫn thay vì lặp đi lặp lại "say" hoặc "state".',
        en: 'Distinguish endorsement, neutrality, and refutation through exact C1 reporting verbs.',
      },
      intro: {
        vi: 'Khi trích dẫn nghiên cứu, chọn động từ nào sẽ ngầm cho người nghe biết độ tin cậy của nguồn đó! "Corroborate" xác nhận bằng chứng độc lập, còn "postulate" hay "contend" giữ khoảng cách khách quan khi luận điểm còn đang tranh luận.',
        en: 'The reporting verb you pick tells listeners how strongly the evidence holds up. "Corroborate" signals independent confirmation, whereas "postulate" or "contend" marks a claim still open to debate.',
      },
      vocab: [
        { en: 'corroborate', ipa: '/kəˈrɑː.bə.reɪt/', vi: 'củng cố, xác nhận thêm (bằng nguồn độc lập)', example: 'Field interviews corroborate the survey’s findings on commuter fatigue.', exampleVi: 'Các cuộc phỏng vấn thực địa củng cố thêm phát hiện của khảo sát về sự mệt mỏi khi đi làm.' },
        { en: 'postulate', ipa: '/ˈpɑːs.tʃə.leɪt/', vi: 'đặt giả thuyết, đề xuất giả định ban đầu', example: 'Economists postulate that housing supply constraints drive long-term inflation.', exampleVi: 'Các nhà kinh tế đặt giả thuyết rằng nút thắt nguồn cung nhà ở thúc đẩy lạm phát dài hạn.' },
        { en: 'contend', ipa: '/kənˈtend/', vi: 'lập luận, khẳng định quan điểm (trong tranh luận)', example: 'Several historians contend that trade routes shifted earlier than once believed.', exampleVi: 'Một số sử gia lập luận rằng các tuyến thương mại dịch chuyển sớm hơn nhận định trước đây.' },
        { en: 'refute', ipa: '/rɪˈfjuːt/', vi: 'bác bỏ hoàn toàn bằng lập luận/bằng chứng', example: 'Controlled lab trials effectively refuted the initial safety concern.', exampleVi: 'Các thử nghiệm đối chứng trong phòng lab đã bác bỏ hoàn toàn lo ngại an toàn ban đầu.' },
      ],
      patterns: [
        {
          en: 'While Dr. Patel [contends] that pricing drove retention, independent telemetry [corroborates] a simpler UX effect.',
          vi: 'Trong khi TS. Patel [lập luận] rằng giá cả thúc đẩy giữ chân, dữ liệu đo đạc độc lập lại [củng cố] tác động đơn giản hơn từ trải nghiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · postulate /ˈpɑːs.tʃə.leɪt/',
          ipa: '/kəˈrɑː.bə.reɪt · ˈpɑːs.tʃə.leɪt/',
          tip: { vi: 'Nhấn âm ROB trong "corroborate" và âm đầu POS trong "postulate".', en: 'Stress ROB in "corroborate" and POS in "postulate".' },
          example: 'corroborate · postulate · contend · refute',
        },
      ],
      audioLines: [
        'Replacing "The paper says" with precise reporting verbs immediately upgrades your academic authority.',
        'Use "corroborate" when a second study backs up the first with fresh data.',
        'Use "postulate" or "contend" when presenting a theory that other scholars still debate.',
        'Reserve "refute" strictly for cases where solid evidence disproves a claim.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài nghe 3 câu hỏi và thu âm 1 câu đối chiếu hai nghiên cứu dùng "contend" và "refute".', en: 'Complete the 3-item listening quiz and record a sentence contrasting two studies with "contend" and "refute".' },
      ],
      voicePromptEn: 'Although earlier theorists postulated a single cause, recent clinical trials corroborate a multifactor model and refute the old claim.',
      voicePromptVi: 'Dù các học giả trước đặt giả thuyết về một nguyên nhân đơn lẻ, thử nghiệm lâm sàng gần đây củng cố mô hình đa yếu tố và bác bỏ nhận định cũ.',
      nextDayTeaser: { vi: 'Ngày 3: Đánh giá phương pháp nghiên cứu & Phát hiện thiên kiến mẫu!', en: 'Day 3: Critiquing research methodology and anecdotal evidence!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe từng trích dẫn học thuật và chọn ý nghĩa chính xác nhất của động từ tường thuật được dùng.', en: 'Listen to each academic citation and choose what the reporting verb reveals about the evidence.' },
        items: [
          {
            id: 'w288d2-q1',
            audioText: 'Satellite thermal readings from three independent agencies corroborate last year’s glacier retreat estimates.',
            question: { vi: 'Động từ "corroborate" cho thấy điều gì về số liệu năm ngoái?', en: 'What does "corroborate" tell us about last year’s estimates?' },
            options: [
              'Three agencies proved the estimates were fabricated',
              'Independent satellite data confirms the earlier estimates',
              'The agencies refused to release their thermal readings',
              'Glacier retreat has stopped completely since last year',
            ],
            correctIndex: 1,
            explanation: { vi: '"Corroborate" nghĩa là các nguồn độc lập mới xác nhận lại kết quả trước đó.', en: '"Corroborate" means independent evidence confirms the earlier finding.' },
          },
          {
            id: 'w288d2-q2',
            audioText: 'The authors postulate that micro-breaks boost memory consolidation, though they admit larger trials are needed.',
            question: { vi: 'Mức độ chắc chắn của "postulate" ở đây là gì?', en: 'How certain is the claim marked by "postulate"?' },
            options: [
              'It is proposed as a working theory still needing bigger trials',
              'It is already proven beyond any scientific doubt',
              'It has been permanently disproven by lab experiments',
              'It is an official government regulation',
            ],
            correctIndex: 0,
            explanation: { vi: '"Postulate" diễn tả giả thuyết đang đề xuất, chưa phải chân lý đã chốt.', en: '"Postulate" frames the idea as a proposed hypothesis awaiting larger validation.' },
          },
          {
            id: 'w288d2-q3',
            audioText: 'Long-term audit data decisively refutes the claim that zero-fee shipping doubled net profit margins.',
            question: { vi: 'Dữ liệu kiểm toán đã làm gì với nhận định về miễn phí vận chuyển?', en: 'What did the audit data do to the shipping claim?' },
            options: [
              'It supported the claim with minor adjustments',
              'It showed the claim was only true during holidays',
              'It disproved the claim with solid long-term evidence',
              'It postponed the audit for another fiscal year',
            ],
            correctIndex: 2,
            explanation: { vi: '"Refute" nghĩa là bác bỏ hoàn toàn bằng chứng cứ vững chắc.', en: '"Refute" means to disprove a claim convincingly using evidence.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'evaluating-methodology-sample-bias',
      title: { vi: 'Đánh giá phương pháp nghiên cứu & Độ tin cậy mẫu', en: 'Evaluating Methodology & Data Integrity' },
      subtitle: { vi: 'empirical, longitudinal, rigorous, anecdotal', en: 'Separate hard peer-reviewed evidence from weak stories' },
      goal: {
        vi: 'Nhận xét chất lượng thiết kế nghiên cứu (thực nghiệm, dài hạn, chặt chẽ hay chỉ là giai thoại cá biệt).',
        en: 'Evaluate study quality—distinguishing empirical longitudinal design from anecdotal claims.',
      },
      intro: {
        vi: 'Không phải con số nào trích ra cũng đáng tin ngang nhau! Ở mức C1, bạn biết hỏi: Đây là bằng chứng thực nghiệm dài hạn (longitudinal empirical evidence) hay chỉ là vài câu chuyện đơn lẻ (anecdotal)?',
        en: 'Not all cited evidence carries equal weight. At C1, you evaluate whether a claim rests on rigorous longitudinal data or merely anecdotal stories.',
      },
      vocab: [
        { en: 'empirical', ipa: '/ɪmˈpɪr.ɪ.kəl/', vi: 'mang tính thực nghiệm, dựa trên quan sát/đo lường thực tế', example: 'Policy decisions should rest on empirical evidence rather than intuition alone.', exampleVi: 'Quyết định chính sách nên dựa trên bằng chứng thực nghiệm chứ không chỉ trực giác.' },
        { en: 'longitudinal', ipa: '/ˌlɑːn.dʒəˈtuː.dən.əl/', vi: 'nghiên cứu theo chiều dọc (theo dõi qua nhiều năm)', example: 'A ten-year longitudinal study tracked how bilingualism affects cognitive flexibility.', exampleVi: 'Một nghiên cứu theo chiều dọc 10 năm đã theo dõi song ngữ ảnh hưởng ra sao đến sự linh hoạt nhận thức.' },
        { en: 'rigorous', ipa: '/ˈrɪɡ.ɚ.əs/', vi: 'nghiêm ngặt, chặt chẽ về tiêu chuẩn kiểm chứng', example: 'The dataset underwent rigorous peer review before publication.', exampleVi: 'Bộ dữ liệu đã trải qua bình duyệt nghiêm ngặt trước khi công bố.' },
        { en: 'anecdotal', ipa: '/ˌæn.ɪkˈdoʊ.t̬əl/', vi: 'mang tính giai thoại cá biệt, chưa đủ đại diện thống kê', example: 'Anecdotal praise from two clients cannot replace a broad usability test.', exampleVi: 'Lời khen mang tính cá biệt từ hai khách hàng không thể thay thế bài kiểm thử diện rộng.' },
      ],
      patterns: [
        {
          en: 'While [anecdotal] feedback feels vivid, only a [rigorous] [longitudinal] study provides reliable [empirical] proof.',
          vi: 'Dù phản hồi [cá biệt] nghe sinh động, chỉ một nghiên cứu [theo chiều dọc] [chặt chẽ] mới cho bằng chứng [thực nghiệm] đáng tin.',
        },
      ],
      pronunciation: [
        {
          sound: 'empirical /ɪmˈpɪr.ɪ.kəl/ · longitudinal /ˌlɑːn.dʒəˈtuː.dən.əl/',
          ipa: '/ɪmˈpɪr.ɪ.kəl · ˌlɑːn.dʒəˈtuː.dən.əl/',
          tip: { vi: 'Nhấn âm PIR trong "empirical" và TOO trong "longitudinal".', en: 'Stress PIR in "empirical" and TOO in "longitudinal".' },
          example: 'empirical · longitudinal · rigorous · anecdotal',
        },
      ],
      audioLines: [
        'One vivid story in a presentation often persuades listeners faster than a spreadsheet—yet it remains anecdotal.',
        'To test lasting impact, researchers rely on longitudinal designs that follow the same group over time.',
        'Calling a method "rigorous" implies strict controls against bias and confounding variables.',
        'Always ask whether an argument is grounded in empirical data or selective storytelling.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và tự phân biệt 1 ví dụ "anecdotal" với 1 ví dụ "empirical" trong công việc của bạn.', en: 'Listen and contrast one anecdotal example with one empirical example from your field.' },
      ],
      voicePromptEn: 'Although anecdotal stories sound persuasive, rigorous longitudinal research offers stronger empirical grounding.',
      voicePromptVi: 'Dù câu chuyện cá biệt nghe rất thuyết phục, nghiên cứu theo chiều dọc chặt chẽ mang lại nền tảng thực nghiệm vững hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Phân biệt rạch ròi giữa tương quan (correlation) và nhân quả (causation)!', en: 'Day 4: Separating correlation from causation in reports!' },
    },
    {
      dayNumber: 4,
      slug: 'correlation-causation-caution',
      title: { vi: 'Phân biệt Tương quan & Nhân quả trong báo cáo', en: 'Distinguishing Correlation from Causation' },
      subtitle: { vi: 'correlation, causation, attributable to, conclusive', en: 'Avoid jumping to causal leaps when reading data' },
      goal: {
        vi: 'Trình bày mối liên hệ dữ liệu một cách chuẩn xác, tránh ngộ nhận hai biến tăng cùng nhau thì biến này gây ra biến kia.',
        en: 'Describe statistical relationships accurately without mistaking mere correlation for direct causation.',
      },
      intro: {
        vi: 'Hai đường biểu đồ cùng đi lên không tự động chứng minh A gây ra B! Người nói C1 biết dùng "correlation", "attributable to" và chỉ rõ khi nào bằng chứng vẫn chưa "conclusive".',
        en: 'Two trend lines rising together do not prove A caused B. C1 speakers separate correlation from causation and flag when evidence is not yet conclusive.',
      },
      vocab: [
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'mối tương quan (hai yếu tố biến động cùng nhịp)', example: 'There is a clear correlation between sleep consistency and daytime focus.', exampleVi: 'Có mối tương quan rõ rệt giữa nhịp ngủ ổn định và sự tập trung ban ngày.' },
        { en: 'causation', ipa: '/kɔːˈzeɪ.ʃən/', vi: 'quan hệ nhân quả (một yếu tố trực tiếp gây ra yếu tố kia)', example: 'Observational data alone rarely establishes direct causation.', exampleVi: 'Dữ liệu quan sát đơn thuần hiếm khi xác lập được quan hệ nhân quả trực tiếp.' },
        { en: 'attributable to', ipa: '/əˈtrɪb.jə.t̬ə.bəl tuː/', vi: 'có thể quy nguyên nhân là do', example: 'Roughly half of the revenue gain is attributable to seasonal demand.', exampleVi: 'Khoảng một nửa mức tăng doanh thu là do nhu cầu theo mùa.' },
        { en: 'conclusive', ipa: '/kənˈkluː.sɪv/', vi: 'mang tính kết luận dứt khoát, không thể chối cãi', example: 'Until we run a randomized test, the link remains suggestive rather than conclusive.', exampleVi: 'Cho đến khi chạy thử nghiệm ngẫu nhiên, mối liên hệ mới mang tính gợi mở chứ chưa dứt khoát.' },
      ],
      patterns: [
        {
          en: 'While the [correlation] is striking, it is not yet [conclusive] proof of [causation]—part of the shift may be [attributable to] pricing.',
          vi: 'Dù [mối tương quan] rất nổi bật, đây chưa phải bằng chứng [dứt khoát] về [nhân quả]—một phần thay đổi có thể [là do] giá bán.',
        },
      ],
      pronunciation: [
        {
          sound: 'correlation /ˌkɔːr.əˈleɪ.ʃən/ · attributable /əˈtrɪb.jə.t̬ə.bəl/',
          ipa: '/ˌkɔːr.əˈleɪ.ʃən · əˈtrɪb.jə.t̬ə.bəl/',
          tip: { vi: 'Nhấn âm LAY trong "correlation" và TRIB trong "attributable".', en: 'Stress LAY in "correlation" and TRIB in "attributable".' },
          example: 'correlation · causation · attributable to · conclusive',
        },
      ],
      audioLines: [
        'One of the fastest ways to lose credibility in a data review is confusing correlation with causation.',
        'Ice cream sales and sunburns rise together every July, yet neither causes the other—heat drives both.',
        'When discussing partial drivers, "largely attributable to" sounds far sharper than "because of."',
        'If randomized controls are missing, describe findings as promising rather than conclusive.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và giải thích ngắn gọn tại sao hai xu hướng tăng cùng lúc chưa đủ chứng minh nhân quả.', en: 'Listen and explain in two sentences why two rising trends do not prove causation.' },
      ],
      voicePromptEn: 'We see a strong correlation here, though without controlled testing the causation is not conclusive and may be attributable to seasonality.',
      voicePromptVi: 'Ta thấy tương quan mạnh ở đây, nhưng nếu thiếu kiểm thử đối chứng thì nhân quả chưa dứt khoát và có thể do yếu tố mùa vụ.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp các nguồn nghiên cứu đối lập thành bài nói 1 phút!', en: 'Day 5: Synthesizing diverging academic studies in 1 minute!' },
    },
    {
      dayNumber: 5,
      slug: 'academic-literature-synthesis',
      title: { vi: 'Tổng hợp tài liệu & Đối chiếu nguồn đa chiều', en: 'Synthesizing Competing Evidence Verbally' },
      subtitle: { vi: 'converge, diverge, prevailing, paradigm', en: 'Map scholarly consensus and disagreement in one crisp talk' },
      goal: {
        vi: 'Trình bày tóm tắt nơi các nghiên cứu đồng thuận, nơi chúng phân kỳ và xu hướng lý thuyết chủ đạo hiện nay.',
        en: 'Summarize where studies converge, where they diverge, and what the prevailing paradigm suggests.',
      },
      intro: {
        vi: 'Ở trình độ C1, bạn không kể lể từng bài báo theo thứ tự A rồi B rồi C—bạn nhóm chúng theo chủ đề: điểm đồng thuận (converge), điểm rẽ nhánh (diverge) và mô hình chủ đạo (prevailing paradigm).',
        en: 'At C1, you do not summarize Source A, then Source B, then Source C in isolation—you synthesize where evidence converges, where it diverges, and how the paradigm is shifting.',
      },
      vocab: [
        { en: 'converge', ipa: '/kənˈvɝːdʒ/', vi: 'hội tụ, đi đến cùng kết luận', example: 'Three independent meta-analyses converge on the value of spaced repetition.', exampleVi: 'Ba phân tích tổng hợp độc lập đều hội tụ ở giá trị của ôn tập ngắt quãng.' },
        { en: 'diverge', ipa: '/daɪˈvɝːdʒ/', vi: 'phân kỳ, tách nhánh (đưa ra kết quả trái chiều)', example: 'Economists diverge sharply over how quickly automation will alter wage tiers.', exampleVi: 'Các nhà kinh tế phân kỳ rõ rệt về tốc độ tự động hóa làm thay đổi bậc lương.' },
        { en: 'prevailing', ipa: '/prɪˈveɪ.lɪŋ/', vi: 'đang thịnh hành, chiếm ưu thế hiện nay', example: 'Recent data challenges the prevailing assumption about consumer brand loyalty.', exampleVi: 'Dữ liệu gần đây thách thức giả định thịnh hành về lòng trung thành thương hiệu.' },
        { en: 'paradigm', ipa: '/ˈper.ə.daɪm/', vi: 'hệ hình tư duy, mô hình chuẩn mực trong một ngành', example: 'Personalized medicine represents a paradigm shift away from one-size-fits-all treatment.', exampleVi: 'Y học cá thể hóa đại diện cho sự dịch chuyển hệ hình khỏi phác đồ đại trà.' },
      ],
      patterns: [
        {
          en: 'Across recent literature, findings [converge] on the core benefit, yet [diverge] over whether the [prevailing] [paradigm] still holds.',
          vi: 'Qua các tài liệu gần đây, kết quả [hội tụ] ở lợi ích cốt lõi, nhưng [phân kỳ] về việc liệu [mô hình] [thịnh hành] có còn đúng.',
        },
      ],
      pronunciation: [
        {
          sound: 'paradigm /ˈper.ə.daɪm/ · converge /kənˈvɝːdʒ/',
          ipa: '/ˈper.ə.daɪm · kənˈvɝːdʒ/',
          tip: { vi: 'Chữ "g" trong "paradigm" câm hoàn toàn: PAIR-uh-dime.', en: 'The "g" in "paradigm" is completely silent: PAIR-uh-dime.' },
          example: 'paradigm · converge · diverge · prevailing',
        },
      ],
      audioLines: [
        'Recent studies on flexible work converge on one empirical point: employee retention improves markedly.',
        'Where scholars diverge, however, is on long-term mentorship for junior staff.',
        'Several researchers contend that the prevailing office paradigm underestimates intentional hybrid design.',
        'Taken together, the longitudinal evidence corroborates a balanced model rather than rigid mandates.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn tổng hợp mẫu và tự nói lại bản tóm tắt 4 câu với từ khóa "converge", "diverge", "paradigm".', en: 'Listen to the synthesis model and deliver a 4-sentence summary using "converge", "diverge", and "paradigm".' },
      ],
      voicePromptEn: 'Multiple studies converge on retention gains, yet diverge on mentorship, challenging the prevailing workplace paradigm.',
      voicePromptVi: 'Nhiều nghiên cứu hội tụ ở lợi ích giữ chân nhân sự, nhưng phân kỳ về cố vấn nghề nghiệp, thách thức mô hình công sở hiện hành.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill trích dẫn nguồn & phản biện dữ liệu trong 8 giây!', en: 'Day 6: Speed Drill on citing evidence and critiquing data in 8 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week288-speed-drill',
      title: { vi: 'Phản xạ nhanh: Trích dẫn & Đánh giá bằng chứng', en: 'Speed Drill: Academic Register & Evidence' },
      subtitle: { vi: 'Phản hồi câu hỏi về nguồn trích dẫn & độ tin cậy trong 8 giây', en: 'Assess study quality and cite evidence smoothly in 8 seconds' },
      goal: {
        vi: 'Trả lời nhanh các câu hỏi kiểm tra trích dẫn, nguồn dữ liệu và giới hạn phương pháp trong 8 giây.',
        en: 'Respond to questions on source credibility, methodology, and evidence limits within 8 seconds.',
      },
      intro: {
        vi: 'Sẵn sàng cho Speed Drill Tuần 288! Hãy dùng động từ tường thuật chuẩn và giữ lập luận khách quan trong 8 giây cho mỗi câu.',
        en: 'Ready for Week 288 Speed Drill! Use sharp reporting verbs and objective framing within 8 seconds per prompt.',
      },
      vocab: [
        { en: 'cite', ipa: '/saɪt/', vi: 'trích dẫn (nguồn/tác giả/số liệu)', example: 'Always cite primary datasets rather than secondhand blog summaries.', exampleVi: 'Luôn trích dẫn bộ dữ liệu gốc thay vì các bản tóm tắt qua tay trên blog.' },
        { en: 'underscore', ipa: '/ˌʌn.dɚˈskɔːr/', vi: 'nhấn mạnh, làm nổi bật tầm quan trọng', example: 'The audit results underscore the need for transparent reporting.', exampleVi: 'Kết quả kiểm toán nhấn mạnh nhu cầu báo cáo minh bạch.' },
        { en: 'extrapolate', ipa: '/ɪkˈstræp.ə.leɪt/', vi: 'ngoại suy, suy rộng ra ngoài phạm vi mẫu', example: 'It is risky to extrapolate national trends from a single city pilot.', exampleVi: 'Sẽ rủi ro nếu ngoại suy xu hướng quốc gia chỉ từ thử nghiệm ở một thành phố.' },
        { en: 'methodology', ipa: '/ˌmeθ.əˈdɑː.lə.dʒi/', vi: 'phương pháp luận nghiên cứu', example: 'Before accepting the headline figure, inspect the survey methodology.', exampleVi: 'Trước khi tin con số giật tít, hãy kiểm tra phương pháp luận khảo sát.' },
      ],
      patterns: [
        {
          en: 'The [methodology] [underscores] an important trend, yet we should not [extrapolate] too broadly from one sample.',
          vi: '[Phương pháp luận] này [nhấn mạnh] một xu hướng quan trọng, nhưng ta không nên [ngoại suy] quá rộng từ một mẫu.',
        },
      ],
      pronunciation: [
        {
          sound: 'extrapolate /ɪkˈstræp.ə.leɪt/ · methodology /ˌmeθ.əˈdɑː.lə.dʒi/',
          ipa: '/ɪkˈstræp.ə.leɪt · ˌmeθ.əˈdɑː.lə.dʒi/',
          tip: { vi: 'Nhấn âm STRAP trong "extrapolate" và DOL trong "methodology".', en: 'Stress STRAP in "extrapolate" and DOL in "methodology".' },
          example: 'cite · underscore · extrapolate · methodology',
        },
      ],
      audioLines: [
        'In academic Q&A, reviewers immediately test whether you over-extrapolate from narrow data.',
        'Notice how "underscore" emphasizes a takeaway cleanly without exaggerated adjectives.',
        'When someone cites a weak blog post, calmly ask about the primary methodology.',
        'Let’s run three 8-second prompts to sharpen your citation reflexes.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây mỗi lượt.', en: 'Complete all 3 Speed Drill prompts in 8 seconds each.' },
      ],
      voicePromptEn: 'While the findings underscore strong regional engagement, we should inspect the methodology before extrapolating globally.',
      voicePromptVi: 'Dù kết quả nhấn mạnh mức tương tác vùng rất mạnh, ta cần xem kỹ phương pháp luận trước khi ngoại suy ra toàn cầu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bảo vệ bằng chứng nghiên cứu tại Hội thảo Chuyên môn!', en: 'Day 7: Role-Play defending your evidence in a research seminar!' },
      speedDrill: [
        {
          id: 'w288-sd1',
          promptEn: 'Someone cites a single customer story to demand a major product pivot. Respond using academic register.',
          promptVi: 'Ai đó trích dẫn duy nhất một câu chuyện khách hàng để đòi xoay trục sản phẩm lớn. Hãy phản hồi chuẩn học thuật.',
          sampleAnswerEn: 'That story is compelling, yet anecdotal feedback alone cannot warrant a pivot without rigorous empirical data.',
          sampleAnswerVi: 'Câu chuyện đó rất đáng chú ý, nhưng phản hồi cá biệt đơn thuần chưa đủ biện minh cho việc xoay trục nếu thiếu dữ liệu thực nghiệm chặt chẽ.',
          targetSeconds: 8,
        },
        {
          id: 'w288-sd2',
          promptEn: 'A report shows higher coffee intake correlates with higher productivity. Warn against jumping to causation.',
          promptVi: 'Một báo cáo cho thấy uống cà phê nhiều tương quan với năng suất cao hơn. Hãy cảnh báo không vội kết luận nhân quả.',
          sampleAnswerEn: 'There is a clear correlation, yet observational data is not conclusive proof of direct causation.',
          sampleAnswerVi: 'Có mối tương quan rõ rệt, nhưng dữ liệu quan sát chưa phải bằng chứng dứt khoát về nhân quả trực tiếp.',
          targetSeconds: 8,
        },
        {
          id: 'w288-sd3',
          promptEn: 'Explain why you cited two separate studies instead of just one.',
          promptVi: 'Giải thích lý do bạn trích dẫn hai nghiên cứu độc lập thay vì chỉ một.',
          sampleAnswerEn: 'The second longitudinal study corroborates the first, underscoring a consistent pattern rather than an outlier.',
          sampleAnswerVi: 'Nghiên cứu theo chiều dọc thứ hai củng cố nghiên cứu đầu, nhấn mạnh một quy luật nhất quán chứ không phải ngoại lệ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week288-roleplay',
      title: { vi: 'Nhập vai: Bảo vệ bằng chứng tại Hội thảo Nghiên cứu', en: 'Role-Play: Defending Evidence in a Research Seminar' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Giáo sư hướng dẫn Dr. Marcus Hale', en: '6-turn seminar Q&A with Senior Researcher Dr. Marcus Hale' },
      goal: {
        vi: 'Trình bày, trích dẫn và bảo vệ giới hạn bằng chứng trước câu hỏi chất vấn học thuật.',
        en: 'Present, cite, and defend methodological limits during academic questioning.',
      },
      intro: {
        vi: 'Bạn đang trình bày tóm tắt nghiên cứu về hiệu quả đào tạo nội bộ trước Tiến sĩ Marcus Hale. Hãy trả lời rành mạch bằng ngôn ngữ học thuật C1, không né tránh giới hạn dữ liệu.',
        en: 'You are presenting an internal learning study to Dr. Marcus Hale. Answer his sharp methodological questions using poised C1 academic register.',
      },
      vocab: [
        { en: 'scrutiny', ipa: '/ˈskruː.tən.i/', vi: 'sự soi xét, thẩm định kỹ lưỡng', example: 'Every assumption in the white paper will face boardroom scrutiny.', exampleVi: 'Mọi giả định trong báo cáo chuyên sâu sẽ đối mặt sự thẩm định kỹ từ ban lãnh đạo.' },
        { en: 'reproducible', ipa: '/ˌriː.prəˈduː.sə.bəl/', vi: 'có thể tái lập, lặp lại ra kết quả tương tự', example: 'Transparent code makes statistical findings reproducible across labs.', exampleVi: 'Mã nguồn minh bạch giúp kết quả thống kê có thể tái lập giữa các phòng nghiên cứu.' },
        { en: 'limitation', ipa: '/ˌlɪm.əˈteɪ.ʃən/', vi: 'giới hạn, phạm vi hạn chế của nghiên cứu', example: 'Acknowledging a study’s primary limitation actually strengthens its credibility.', exampleVi: 'Thừa nhận giới hạn chính của nghiên cứu thực ra lại củng cố độ tin cậy.' },
        { en: 'compelling', ipa: '/kəmˈpel.ɪŋ/', vi: 'thuyết phục mạnh mẽ, khó cưỡng lại', example: 'The retention delta offers a compelling case for expanding mentorship.', exampleVi: 'Mức chênh lệch giữ chân nhân sự mang lại lập luận thuyết phục để mở rộng cố vấn.' },
      ],
      patterns: [
        {
          en: 'To withstand [scrutiny], we explicitly documented each [limitation] while presenting [compelling], [reproducible] results.',
          vi: 'Để đứng vững trước [sự thẩm định], ta đã ghi rõ từng [giới hạn] trong khi trình bày các kết quả [thuyết phục] và [tái lập được].',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutiny /ˈskruː.tən.i/ · reproducible /ˌriː.prəˈduː.sə.bəl/',
          ipa: '/ˈskruː.tən.i · ˌriː.prəˈduː.sə.bəl/',
          tip: { vi: 'Nhấn âm đầu SKROO trong "scrutiny" và DOO trong "reproducible".', en: 'Stress SKROO in "scrutiny" and DOO in "reproducible".' },
          example: 'scrutiny · reproducible · limitation · compelling',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dr. Hale', text: 'Your retention numbers look compelling, though I noticed a discrepancy between Cohort A and Cohort B.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Good eye, Dr. Hale—that discrepancy is predominantly attributable to differences in onboarding length.' },
        { speaker: 'A', speakerLabel: 'Dr. Hale', text: 'Do external studies corroborate your claim, or is this mostly anecdotal?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Two longitudinal studies converge on a similar trend, though our own sample cannot prove direct causation.' },
        { speaker: 'A', speakerLabel: 'Dr. Hale', text: 'I appreciate your candor on that limitation. What would make the dataset withstand broader scrutiny?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Extending follow-up to twelve months so the methodology becomes fully reproducible across departments.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 lượt đối thoại học thuật cùng Dr. Hale và tự chấm điểm.', en: 'Complete the 6-turn academic Q&A with Dr. Hale and self-rate.' },
      ],
      voicePromptEn: 'Acknowledging that limitation helps our findings withstand scrutiny while keeping the reproducible evidence compelling.',
      voicePromptVi: 'Thừa nhận giới hạn đó giúp phát hiện của ta đứng vững trước sự thẩm định mà vẫn giữ tính thuyết phục của bằng chứng tái lập được.',
      nextDayTeaser: { vi: 'Tuần 289: Lập luận đa chiều & Cấu trúc phản biện nâng cao!', en: 'Week 289: Multi-Angle Argumentation & Rebuttal!' },
      rolePlay: {
        scenario: {
          vi: 'Bảo vệ báo cáo nghiên cứu đào tạo nhân sự trước hội đồng thẩm định do Tiến sĩ Marcus Hale chủ trì.',
          en: 'Defending a workplace learning study during seminar scrutiny led by Dr. Marcus Hale.',
        },
        partnerName: 'Dr. Marcus Hale',
        learnerRole: 'Nghiên cứu viên trình bày (Lead Analyst)',
        lines: [
          { speaker: 'partner', en: 'Interesting presentation. Still, your paper cites a 18% productivity gain—isn’t that extrapolating quite far from a six-week pilot?', vi: 'Bài trình bày thú vị đấy. Nhưng báo cáo trích dẫn mức tăng năng suất 18%—liệu có phải đang ngoại suy hơi xa từ thử nghiệm 6 tuần không?' },
          { speaker: 'learner', en: 'That is a fair limitation to flag, Dr. Hale; we present the 18% gain tentatively rather than as conclusive proof.', vi: 'Đó là giới hạn rất xác đáng cần nêu, thưa Tiến sĩ Hale; chúng tôi trình bày mức tăng 18% một cách thận trọng chứ chưa coi là bằng chứng dứt khoát.', hint: { vi: 'Dùng "limitation", "tentatively", "conclusive".', en: 'Use "limitation", "tentatively", and "conclusive".' } },
          { speaker: 'partner', en: 'Glad to hear it. Do any external empirical studies corroborate what you observed?', vi: 'Nghe vậy rất tốt. Có nghiên cứu thực nghiệm bên ngoài nào củng cố điều bạn quan sát không?' },
          { speaker: 'learner', en: 'Yes—two longitudinal reports converge on similar engagement gains, though scholars diverge on long-term retention.', vi: 'Có ạ—hai báo cáo theo chiều dọc đều hội tụ ở mức tăng gắn kết tương tự, dù học giả còn phân kỳ về độ giữ chân dài hạn.', hint: { vi: 'Dùng "longitudinal", "converge", "diverge".', en: 'Use "longitudinal", "converge", and "diverge".' } },
          { speaker: 'partner', en: 'And how do you respond to critics who contend the gain is solely attributable to novelty?', vi: 'Và bạn phản hồi sao với những người lập luận rằng mức tăng chỉ đơn thuần do yếu tố mới mẻ?' },
          { speaker: 'learner', en: 'While novelty may explain part of it, our rigorous control group helps refute the idea that novelty accounts for the entire shift.', vi: 'Dù sự mới mẻ có thể giải thích một phần, nhóm đối chứng chặt chẽ của chúng tôi giúp bác bỏ ý kiến cho rằng sự mới mẻ quyết định toàn bộ thay đổi.', hint: { vi: 'Dùng "rigorous" và "refute".', en: 'Use "rigorous" and "refute".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w288-c1', label: { vi: 'Ngôn ngữ học thuật cô đọng', en: 'Academic register & nominalization' }, description: { vi: 'Dùng chính xác "discrepancy", "empirical", "longitudinal", "limitation".', en: 'Maintained formal, concise academic register.' }, maxPoints: 5 },
        { id: 'w288-c2', label: { vi: 'Động từ trích dẫn & logic nhân quả', en: 'Reporting verbs & causal precision' }, description: { vi: 'Phân biệt rạch ròi "corroborate", "converge", "diverge", "refute".', en: 'Chose accurate reporting verbs and avoided causal leaps.' }, maxPoints: 5 },
        { id: 'w288-c3', label: { vi: 'Bản lĩnh trả lời chất vấn', en: 'Poise under scholarly scrutiny' }, description: { vi: 'Thừa nhận giới hạn thẳng thắn mà không làm yếu lập luận chính.', en: 'Handled methodological scrutiny calmly and transparently.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_289 = buildWeekLessons({
  weekNumber: 289,
  level: 'Level B2→C1',
  weekTitleVi: 'Lập luận đa chiều & Cấu trúc phản biện nâng cao',
  weekTitleEn: 'Multi-Angle Argumentation & Rebuttal',
  days: [
    {
      dayNumber: 1,
      slug: 'framing-competing-perspectives',
      title: { vi: 'Đặt vấn đề đa chiều & Góc nhìn đối lập', en: 'Framing Multi-Angle Perspectives' },
      subtitle: { vi: 'multifaceted, proponent, detractor, dichotomy', en: 'Move debates beyond simplistic two-sided clashes' },
      goal: {
        vi: 'Mở đầu vấn đề phức tạp bằng cách gọi tên các bên liên quan và phá vỡ lối suy nghĩ đen-trắng đơn giản.',
        en: 'Introduce complex issues by mapping stakeholders and breaking false black-and-white framing.',
      },
      intro: {
        vi: 'Lập luận chuẩn C1 không vội chọn phe ngay câu đầu tiên. Người nói giỏi biết phác họa bức tranh đa diện (multifaceted)—nêu lập trường của cả phe ủng hộ (proponents) lẫn phe phản biện (detractors).',
        en: 'Strong C1 arguments do not open with blind partisanship. They map a multifaceted landscape, summarizing what proponents champion and what detractors warn against.',
      },
      vocab: [
        { en: 'multifaceted', ipa: '/ˌmʌl.tiˈfæs.ə.t̬ɪd/', vi: 'đa diện, có nhiều khía cạnh đan xen', example: 'Urban affordability is a multifaceted challenge spanning zoning, transit, and wages.', exampleVi: 'Khả năng chi trả nhà ở đô thị là bài toán đa diện gồm quy hoạch, giao thông và thu nhập.' },
        { en: 'proponent', ipa: '/prəˈpoʊ.nənt/', vi: 'người ủng hộ, người đề xướng (một chính sách/ý tưởng)', example: 'Proponents of congestion pricing point to cleaner air and faster bus routes.', exampleVi: 'Những người ủng hộ thu phí vào nội đô chỉ ra không khí sạch hơn và xe buýt chạy nhanh hơn.' },
        { en: 'detractor', ipa: '/dɪˈtræk.tɚ/', vi: 'người chỉ trích, phản đối (một chủ trương)', example: 'Detractors worry the policy disproportionately burdens suburban shift workers.', exampleVi: 'Những người phản đối lo chính sách gây gánh nặng bất cân xứng lên lao động theo ca vùng ven.' },
        { en: 'dichotomy', ipa: '/daɪˈkɑː.t̬ə.mi/', vi: 'sự phân đôi đối lập rạch ròi (thường mang tính giản lược)', example: 'Framing growth versus sustainability as a rigid dichotomy misses green innovation.', exampleVi: 'Đặt tăng trưởng đối đầu bền vững như một sự phân đôi cứng nhắc đã bỏ qua đổi mới xanh.' },
      ],
      patterns: [
        {
          en: 'Rather than viewing this as a rigid [dichotomy], we must recognize a [multifaceted] debate where [proponents] and [detractors] both raise valid points.',
          vi: 'Thay vì xem đây là [sự phân đôi] cứng nhắc, ta cần nhìn nhận một cuộc tranh luận [đa diện] nơi cả [phe ủng hộ] lẫn [phe phản đối] đều có lý lẽ đáng nghe.',
        },
      ],
      pronunciation: [
        {
          sound: 'multifaceted /ˌmʌl.tiˈfæs.ə.t̬ɪd/ · dichotomy /daɪˈkɑː.t̬ə.mi/',
          ipa: '/ˌmʌl.tiˈfæs.ə.t̬ɪd · daɪˈkɑː.t̬ə.mi/',
          tip: { vi: 'Nhấn âm FAS trong "multifaceted" và KOT trong "dichotomy" (dy-KOT-uh-mee).', en: 'Stress FAS in "multifaceted" and KOT in "dichotomy" (dy-KOT-uh-mee).' },
          example: 'multifaceted · proponent · detractor · dichotomy',
        },
      ],
      audioLines: [
        'Great debaters earn trust by summarizing the opposing view fairly before offering their own.',
        'Calling an issue "multifaceted" signals you will look at economic, social, and practical angles together.',
        'Pair "proponents argue" with "detractors counter" to structure balanced openings cleanly.',
        'Watch out for a false dichotomy—most real decisions allow hybrid paths between two extremes.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và mở đầu chủ đề "4-day workweek" bằng góc nhìn của cả proponents và detractors.', en: 'Listen and frame the 4-day workweek debate using both "proponents" and "detractors".' },
      ],
      voicePromptEn: 'Rather than a simple dichotomy, AI regulation is a multifaceted debate where proponents seek safety and detractors fear slower innovation.',
      voicePromptVi: 'Thay vì một sự phân đôi đơn giản, quản lý AI là cuộc tranh luận đa diện nơi phe ủng hộ tìm kiếm an toàn còn phe phản đối lo ngại chậm đổi mới.',
      nextDayTeaser: { vi: 'Ngày 2: Cấu trúc Nhượng bộ & Xoay trục phản biện (Concession-and-Pivot)!', en: 'Day 2: Concession-and-Pivot structures for persuasive rebuttal!' },
    },
    {
      dayNumber: 2,
      slug: 'concession-and-pivot-rebuttal',
      title: { vi: 'Nhượng bộ rồi Xoay trục phản biện (Concession & Pivot)', en: 'Concession-and-Pivot Rebuttal Structures' },
      subtitle: { vi: 'concede, premise, overlook, nonetheless', en: 'Validate part of an opponent’s point before dismantling its core' },
      goal: {
        vi: 'Sử dụng cấu trúc nhượng bộ có chiến lược rồi xoay trục sang điểm yếu cốt lõi của lập luận đối phương.',
        en: 'Acknowledge valid parts of an argument before pivoting decisively to its overlooked flaw.',
      },
      intro: {
        vi: 'Phản biện kiểu "You are completely wrong" rất dễ bị coi là bảo thủ. Ở C1, kỹ thuật đỉnh cao là "Concede & Pivot": thừa nhận điểm hợp lý nhỏ bên ngoài (concede), rồi bẻ gãy tiền đề chính (premise) bằng "nonetheless" hoặc "overlook".',
        en: 'Saying "You are totally wrong" makes listeners tune out. At C1, master the Concession-and-Pivot: concede a fair detail, then show what the central premise overlooks.',
      },
      vocab: [
        { en: 'concede', ipa: '/kənˈsiːd/', vi: 'thừa nhận (một phần đúng trong ý của đối phương)', example: 'I readily concede that upfront infrastructure costs are substantial.', exampleVi: 'Tôi sẵn sàng thừa nhận rằng chi phí hạ tầng ban đầu là rất lớn.' },
        { en: 'premise', ipa: '/ˈprem.ɪs/', vi: 'tiền đề, giả định nền tảng của một lập luận', example: 'That entire forecast rests on a flawed premise about stable fuel prices.', exampleVi: 'Toàn bộ dự báo đó dựa trên một tiền đề sai về giá nhiên liệu ổn định.' },
        { en: 'overlook', ipa: '/ˌoʊ.vɚˈlʊk/', vi: 'bỏ sót, không tính đến yếu tố quan trọng', example: 'Short-term cost models often overlook employee turnover expenses.', exampleVi: 'Các mô hình chi phí ngắn hạn thường bỏ sót chi phí nghỉ việc của nhân sự.' },
        { en: 'nonetheless', ipa: '/ˌnʌn.ðəˈles/', vi: 'tuy nhiên, dẫu vậy vẫn', example: 'Transitioning legacy systems takes effort; nonetheless, inaction costs far more.', exampleVi: 'Chuyển đổi hệ thống cũ tốn công sức; dẫu vậy, không hành động còn tốn kém hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'While I [concede] that initial costs are high, that [premise] [overlooks] long-term maintenance savings; [nonetheless], phased funding helps.',
          vi: 'Dù tôi [thừa nhận] chi phí ban đầu cao, [tiền đề] đó đã [bỏ sót] khoản tiết kiệm bảo trì dài hạn; [dẫu vậy], cấp vốn theo giai đoạn sẽ giúp ích.',
        },
      ],
      pronunciation: [
        {
          sound: 'premise /ˈprem.ɪs/ · nonetheless /ˌnʌn.ðəˈles/',
          ipa: '/ˈprem.ɪs · ˌnʌn.ðəˈles/',
          tip: { vi: '"Premise" nhấn âm đầu PREM-iss (không đọc pree-MISE); "nonetheless" nhấn âm cuối LESS.', en: 'Stress PREM in "premise" (PREM-iss) and LESS in "nonetheless".' },
          example: 'concede · premise · overlook · nonetheless',
        },
      ],
      audioLines: [
        'Conceding a minor point disarms your opponent and makes you sound fair-minded.',
        'Use phrases like "Granted," or "I readily concede that..." to open your rebuttal smoothly.',
        'Then pivot straight to the core: "However, that premise overlooks..."',
        'Close the turn with "nonetheless" to re-anchor your constructive recommendation.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và luyện cấu trúc Concede & Pivot để phản biện ý kiến "AI sẽ thay thế hoàn toàn giáo viên".', en: 'Listen and build a Concession-and-Pivot rebuttal to "AI will completely replace teachers."' },
      ],
      voicePromptEn: 'While I concede that automation cuts routine grading, that premise overlooks human mentorship; nonetheless, blended support works best.',
      voicePromptVi: 'Dù tôi thừa nhận tự động hóa giảm việc chấm bài lặp lại, tiền đề đó bỏ sót vai trò cố vấn con người; dẫu vậy, hỗ trợ kết hợp vẫn hiệu quả nhất.',
      nextDayTeaser: { vi: 'Ngày 3: Cân đo đánh đổi (Trade-offs) giữa hai mục tiêu đều hợp lý!', en: 'Day 3: Weighing trade-offs between competing priorities!' },
    },
    {
      dayNumber: 3,
      slug: 'weighing-trade-offs-priorities',
      title: { vi: 'Cân đo Đánh đổi & Thứ tự ưu tiên', en: 'Weighing Trade-Offs & Competing Priorities' },
      subtitle: { vi: 'trade-off, short-sighted, sustainable, outweigh', en: 'Articulate why one gain justifies an unavoidable cost' },
      goal: {
        vi: 'Phân tích rành mạch mặt được – mặt mất (trade-offs) và chứng minh lợi ích dài hạn vượt trội hơn rủi ro ngắn hạn.',
        en: 'Analyze competing costs and benefits clearly and justify long-term priorities.',
      },
      intro: {
        vi: 'Trong điều hành và chính sách, hiếm có lựa chọn nào hoàn hảo 100%—mọi phương án đều có sự đánh đổi (trade-off). Khả năng phân tích lợi ích nào vượt trội (outweigh) chi phí nào là dấu ấn rõ nét của tư duy C1.',
        en: 'In strategy and policy, virtually no choice is cost-free. Explaining why one benefit outweighs a real trade-off is central to C1 persuasion.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɑːf/', vi: 'sự đánh đổi (được cái này phải chấp nhận giảm cái kia)', example: 'Every security layer introduces a usability trade-off that teams must balance.', exampleVi: 'Mỗi lớp bảo mật đều tạo ra một sự đánh đổi về độ tiện dụng mà nhóm phải cân bằng.' },
        { en: 'short-sighted', ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/', vi: 'thiển cận, chỉ nhìn lợi ích ngắn hạn', example: 'Slashing R&D to lift quarterly margins often proves short-sighted.', exampleVi: 'Cắt giảm R&D để đẩy biên lợi nhuận quý thường tỏ ra thiển cận.' },
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, duy trì được lâu dài', example: 'Steady organic growth is far more sustainable than subsidized expansion.', exampleVi: 'Tăng trưởng tự nhiên ổn định bền vững hơn nhiều so với mở rộng bằng trợ giá.' },
        { en: 'outweigh', ipa: '/ˌaʊtˈweɪ/', vi: 'vượt trội hơn, nặng ký hơn (về lợi ích hoặc rủi ro)', example: 'Long-term trust gains far outweigh the temporary delay in shipping.', exampleVi: 'Lợi ích niềm tin dài hạn vượt trội hơn hẳn sự chậm trễ giao hàng tạm thời.' },
      ],
      patterns: [
        {
          en: 'Admittedly, there is a clear [trade-off] here, yet the [sustainable] gains far [outweigh] any [short-sighted] savings.',
          vi: 'Phải thừa nhận là có sự [đánh đổi] rõ rệt ở đây, nhưng lợi ích [bền vững] vượt trội hơn hẳn mọi khoản tiết kiệm [thiển cận].',
        },
      ],
      pronunciation: [
        {
          sound: 'outweigh /ˌaʊtˈweɪ/ · sustainable /səˈsteɪ.nə.bəl/',
          ipa: '/ˌaʊtˈweɪ · səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nhấn âm WEIGH trong "outweigh" và STAY trong "sustainable".', en: 'Stress WEIGH in "outweigh" and STAY in "sustainable".' },
          example: 'trade-off · short-sighted · sustainable · outweigh',
        },
      ],
      audioLines: [
        'Pretending a strategy has zero downsides destroys trust immediately.',
        'Instead, name the trade-off upfront—for instance, speed versus accuracy or cost versus resilience.',
        'Use "outweigh" to show you have weighed both sides carefully rather than ignoring costs.',
        'Calling a quick fix "short-sighted" contrasts cleanly with advocating a "sustainable" path.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và trình bày sự đánh đổi giữa chất lượng và tốc độ trong một dự án thực tế.', en: 'Listen and explain a real-world speed-versus-quality trade-off using "outweigh".' },
      ],
      voicePromptEn: 'There is an undeniable cost trade-off, yet sustainable customer trust far outweighs any short-sighted savings.',
      voicePromptVi: 'Không thể phủ nhận có sự đánh đổi chi phí, nhưng niềm tin khách hàng bền vững vượt trội hơn hẳn khoản tiết kiệm thiển cận.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe nhận diện phản biện chủ động (Pre-emptive Defense)!', en: 'Day 4: Listening to pre-emptive counterarguments in action!' },
    },
    {
      dayNumber: 4,
      slug: 'counterarguments-preemptive-defense',
      title: { vi: 'Dự đoán phản đối & Phòng thủ lập luận chủ động', en: 'Pre-Empting Counterarguments Smoothly' },
      subtitle: { vi: 'preempt, rebuttal, hold water, valid critique', en: 'Address objections before critics can raise them' },
      goal: {
        vi: 'Nghe hiểu cách diễn giả chặn trước ý kiến phản đối (pre-empting) và tự xây dựng lớp phòng thủ lập luận vững chắc.',
        en: 'Recognize and use pre-emptive framing to neutralize predictable counterarguments early.',
      },
      intro: {
        vi: 'Thay vì đợi người khác chất vấn mới lúng túng đỡ đòn, diễn giả C1 chủ động gọi tên phản biện ngay trong bài nói: "Critics might reasonably ask... Yet that argument doesn’t hold water when..."',
        en: 'Rather than waiting to be cornered in Q&A, C1 speakers raise the strongest objection themselves—and answer it cleanly before moving on.',
      },
      vocab: [
        { en: 'preempt', ipa: '/ˌpriːˈempt/', vi: 'chặn trước, đón đầu xử lý trước khi xảy ra', example: 'Transparent FAQs help preempt common stakeholder objections.', exampleVi: 'Bảng hỏi đáp minh bạch giúp đón đầu xử lý các phản đối phổ biến của đối tác.' },
        { en: 'rebuttal', ipa: '/rɪˈbʌt̬.əl/', vi: 'lời phản bác có lý lẽ', example: 'Her calm rebuttal dismantled three assumptions in under thirty seconds.', exampleVi: 'Lời phản bác bình tĩnh của cô ấy đã tháo gỡ ba giả định chỉ trong dưới 30 giây.' },
        { en: 'hold water', ipa: '/hoʊld ˈwɔː.t̬ɚ/', vi: 'đứng vững, hợp lý (khi bị soi xét)', example: 'Without audited numbers, that cost-saving claim simply does not hold water.', exampleVi: 'Nếu thiếu số liệu kiểm toán, tuyên bố tiết kiệm chi phí đó đơn giản là không đứng vững.' },
        { en: 'valid critique', ipa: '/ˈvæl.ɪd krɪˈtiːk/', vi: 'lời phê bình xác đáng, có cơ sở', example: 'Rising server latency is a valid critique that our roadmap directly addresses.', exampleVi: 'Độ trễ máy chủ tăng là lời phê bình xác đáng mà lộ trình của ta xử lý trực tiếp.' },
      ],
      patterns: [
        {
          en: 'To [preempt] a [valid critique], critics might ask about cost; yet the claim that it is unaffordable does not [hold water].',
          vi: 'Để [đón đầu] một [phê bình xác đáng], người phản biện có thể hỏi về chi phí; nhưng lập luận rằng ta không kham nổi thì không [đứng vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'preempt /ˌpriːˈempt/ · rebuttal /rɪˈbʌt̬.əl/',
          ipa: '/ˌpriːˈempt · rɪˈbʌt̬.əl/',
          tip: { vi: 'Tách rõ 2 nguyên âm trong "preempt" (pree-EMPT); nhấn âm BUT trong "rebuttal".', en: 'Keep both vowels distinct in "preempt" (pree-EMPT); stress BUT in "rebuttal".' },
          example: 'preempt · rebuttal · hold water · valid critique',
        },
      ],
      audioLines: [
        'Pre-empting a counterargument shows you have stress-tested your own thinking.',
        'If an objection is genuinely strong, call it a "valid critique" and adapt your plan around it.',
        'If a counterargument relies on weak logic, explain calmly why it fails to hold water.',
        'Notice how smooth rebuttals stay focused on evidence, never personal pride.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài nghe 3 câu hỏi và thu âm 1 câu đón đầu phản đối bằng "valid critique" hoặc "hold water".', en: 'Complete the 3-item listening quiz and record a pre-emptive defense using "valid critique" or "hold water".' },
      ],
      voicePromptEn: 'To preempt a valid critique on timeline risk, let me share why the claim that delays are inevitable does not hold water.',
      voicePromptVi: 'Để đón đầu một phê bình xác đáng về rủi ro tiến độ, hãy để tôi nêu lý do nhận định chậm trễ là tất yếu không đứng vững.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói phản biện đa chiều 1 phút chuẩn C1!', en: 'Day 5: Delivering a balanced 1-minute C1 argument!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe từng đoạn tranh luận ngắn và chọn chiến lược phản biện mà người nói đang sử dụng.', en: 'Listen to each short debate clip and identify the speaker’s rebuttal strategy.' },
        items: [
          {
            id: 'w289d4-q1',
            audioText: 'Now, some of you may rightly raise a valid critique: retraining takes two full quarters before productivity rebounds.',
            question: { vi: 'Người nói đang làm gì ở câu này?', en: 'What is the speaker doing here?' },
            options: [
              'Dismissing the audience’s concerns as irrelevant',
              'Pre-empting a strong objection fairly before answering it',
              'Canceling the retraining program immediately',
              'Claiming productivity will jump on day one',
            ],
            correctIndex: 1,
            explanation: { vi: 'Người nói chủ động nêu ra "valid critique" trước để đón đầu câu hỏi phản biện.', en: 'They surface a predictable valid critique upfront to address it proactively.' },
          },
          {
            id: 'w289d4-q2',
            audioText: 'The argument that strict emissions rules always kill manufacturing jobs simply doesn’t hold water when we look at Nordic plants.',
            question: { vi: 'Cụm "doesn’t hold water" mang nghĩa gì?', en: 'What does "doesn’t hold water" mean in this rebuttal?' },
            options: [
              'The argument fails to stand up against real-world evidence',
              'Nordic plants suffer from water shortages',
              'Emissions rules have not been written yet',
              'Manufacturing jobs always decline under every policy',
            ],
            correctIndex: 0,
            explanation: { vi: '"Doesn’t hold water" nghĩa là lập luận không đứng vững trước bằng chứng thực tế.', en: '"Doesn’t hold water" means the argument collapses when tested against evidence.' },
          },
          {
            id: 'w289d4-q3',
            audioText: 'Granted, open-source audits require extra documentation; nonetheless, the long-term security gains far outweigh that overhead.',
            question: { vi: 'Cấu trúc "Granted ... nonetheless" thể hiện bước đi nào?', en: 'What rhetorical move does "Granted ... nonetheless" perform?' },
            options: [
              'Ignoring security overhead altogether',
              'Conceding a real cost before pivoting to why the benefit wins',
              'Rejecting open-source audits completely',
              'Changing the topic away from security',
            ],
            correctIndex: 1,
            explanation: { vi: 'Diễn giả nhượng bộ chi phí tài liệu ("Granted"), rồi xoay trục khẳng định lợi ích vượt trội ("nonetheless").', en: 'They concede the documentation cost and pivot to the larger security payoff.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'structured-c1-debate-monologue',
      title: { vi: 'Bài nói phản biện đa chiều 1 phút chuẩn C1', en: 'Delivering a Balanced 1-Minute C1 Argument' },
      subtitle: { vi: 'synthesis, trajectory, imperative, on balance', en: 'Weave multiple angles into a decisive conclusion' },
      goal: {
        vi: 'Trình bày một lập luận hoàn chỉnh gồm: khung đa chiều → nhượng bộ → phản bác → chốt tổng thể ("on balance").',
        en: 'Deliver a structured 1-minute argument moving from framing to concession, rebuttal, and balanced synthesis.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện cấu trúc vàng cho mọi bài thi nói C1 và mọi cuộc họp chiến lược: Đặt khung đa chiều (Multifaceted) → Nhượng bộ điểm đúng (Concede) → Chỉ ra điểm bị bỏ sót (Overlook) → Kết luận tổng thể (On balance).',
        en: 'Today you master the gold-standard C1 speaking arc: Multi-angle framing → Fair concession → Crisp rebuttal → Decisive "on balance" synthesis.',
      },
      vocab: [
        { en: 'synthesis', ipa: '/ˈsɪn.θə.sɪs/', vi: 'sự tổng hợp kết tinh từ nhiều góc nhìn', example: 'A strong conclusion offers a clear synthesis rather than repeating earlier bullets.', exampleVi: 'Một kết luận hay mang lại sự tổng hợp sắc nét chứ không lặp lại các gạch đầu dòng cũ.' },
        { en: 'trajectory', ipa: '/trəˈdʒek.tɚ.i/', vi: 'quỹ đạo, chiều hướng phát triển dài hạn', example: 'Short-term noise should not distract us from the positive five-year trajectory.', exampleVi: 'Nhiễu động ngắn hạn không nên làm ta lạc khỏi quỹ đạo tích cực 5 năm.' },
        { en: 'imperative', ipa: '/ɪmˈper.ə.tɪv/', vi: 'yêu cầu cấp thiết, mệnh lệnh chiến lược', example: 'Upskilling mid-career staff has shifted from a perk to an economic imperative.', exampleVi: 'Nâng cao kỹ năng nhân sự giữa sự nghiệp đã chuyển từ phúc lợi thành yêu cầu cấp thiết.' },
        { en: 'on balance', ipa: '/ɑːn ˈbæl.əns/', vi: 'xét tổng thể mọi mặt thì', example: 'On balance, hybrid collaboration preserves autonomy while protecting culture.', exampleVi: 'Xét tổng thể mọi mặt, cộng tác kết hợp giữ được tính tự chủ mà vẫn bảo vệ văn hóa.' },
      ],
      patterns: [
        {
          en: '[On balance], once we weigh the [trajectory] and economic [imperative], a balanced [synthesis] favors phased reform.',
          vi: '[Xét tổng thể], khi cân nhắc [quỹ đạo] phát triển và [yêu cầu cấp thiết] kinh tế, một [tổng hợp] cân bằng nghiêng về cải cách theo giai đoạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesis /ˈsɪn.θə.sɪs/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ˈsɪn.θə.sɪs · trəˈdʒek.tɚ.i/',
          tip: { vi: 'Đưa đầu lưỡi nhẹ ra với âm /θ/ trong "synthesis"; nhấn âm JEC trong "trajectory".', en: 'Keep /θ/ crisp in "synthesis"; stress JEC in "trajectory".' },
          example: 'synthesis · trajectory · imperative · on balance',
        },
      ],
      audioLines: [
        'Urban congestion pricing is a multifaceted issue rather than a simple drivers-versus-city dichotomy.',
        'Proponents highlight cleaner air, while detractors rightly note a valid critique about commuter costs.',
        'While I concede that upfront transit upgrades cost money, that objection overlooks the long-term productivity trajectory.',
        'On balance, reinvesting toll revenue into public rail creates a sustainable synthesis where benefits outweigh friction.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 4 câu và thu âm lại một mạch 1 phút với giọng dứt khoát, mạch lạc.', en: 'Listen to the 4-line model and record a cohesive 1-minute delivery.' },
      ],
      voicePromptEn: 'On balance, investing in workforce reskilling is an imperative whose long-term trajectory outweighs short-term costs.',
      voicePromptVi: 'Xét tổng thể, đầu tư tái đào tạo nhân lực là yêu cầu cấp thiết có quỹ đạo dài hạn vượt trội chi phí ngắn hạn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xoay trục phản biện trong 8 giây!', en: 'Day 6: Speed Drill on multi-angle rebuttal in 8 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week289-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phản biện đa chiều & Xoay trục', en: 'Speed Drill: Multi-Angle Rebuttal' },
      subtitle: { vi: 'Đón đầu phản đối & cân đo đánh đổi trong 8 giây', en: 'Concede, pivot, and weigh trade-offs within 8 seconds' },
      goal: {
        vi: 'Phản xạ phản biện cân bằng mà sắc bén khi gặp ý kiến trái chiều bất ngờ.',
        en: 'Deliver poised, balanced rebuttals under 8-second time pressure.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 289! Hãy giữ quy tắc vàng: công nhận ngắn gọn → xoay trục vào điểm bị bỏ sót → chốt cân bằng.',
        en: 'Time for Week 289 Speed Drill! Follow the golden rule: brief concession → pivot to overlooked factor → balanced takeaway.',
      },
      vocab: [
        { en: 'unintended', ipa: '/ˌʌn.ɪnˈten.dɪd/', vi: 'ngoài ý muốn, không lường trước', example: 'Rigid KPI quotas often trigger unintended gaming behavior.', exampleVi: 'Chỉ tiêu KPI cứng nhắc thường gây ra hành vi lách luật ngoài ý muốn.' },
        { en: 'double-edged', ipa: '/ˌdʌb.əlˈedʒd/', vi: 'hai lưỡi (vừa có lợi vừa tiềm ẩn hại)', example: 'Instant messaging is a double-edged sword for deep concentration.', exampleVi: 'Nhắn tin tức thời là con dao hai lưỡi đối với sự tập trung sâu.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'xoay trục (chuyển hướng lập luận hoặc chiến lược)', example: 'After hearing user complaints, the speaker pivoted smoothly to safety metrics.', exampleVi: 'Sau khi nghe phàn nàn, diễn giả xoay trục mượt sang chỉ số an toàn.' },
        { en: 'underlying', ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ/', vi: 'ẩn sâu bên dưới, cốt lõi gốc rễ', example: 'Quick patches fail when they ignore the underlying incentive structure.', exampleVi: 'Vá lỗi nhanh sẽ thất bại nếu bỏ qua cấu trúc động lực cốt lõi bên dưới.' },
      ],
      patterns: [
        {
          en: 'Convenience is [double-edged]: while it boosts speed, ignoring the [underlying] risk invites [unintended] fallout.',
          vi: 'Sự tiện lợi có tính [hai lưỡi]: dù tăng tốc độ, bỏ qua rủi ro [cốt lõi] sẽ dẫn đến hệ quả [ngoài ý muốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'unintended /ˌʌn.ɪnˈten.dɪd/ · underlying /ˌʌn.dɚˈlaɪ.ɪŋ/',
          ipa: '/ˌʌn.ɪnˈten.dɪd · ˌʌn.dɚˈlaɪ.ɪŋ/',
          tip: { vi: 'Nhấn âm TEN trong "unintended" và LIE trong "underlying".', en: 'Stress TEN in "unintended" and LIE in "underlying".' },
          example: 'unintended · double-edged · pivot · underlying',
        },
      ],
      audioLines: [
        'In live debates, reactive speakers argue defensively; C1 speakers pivot deliberately.',
        'Pointing out an "unintended consequence" is a calm way to challenge an overly simple proposal.',
        'Calling a trend "double-edged" shows you grasp both upside and risk in two words.',
        'Let’s tackle three 8-second rebuttal scenarios.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây mỗi câu.', en: 'Complete all 3 Speed Drill prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'That shortcut is double-edged because it ignores underlying incentives and risks unintended consequences.',
      voicePromptVi: 'Lối tắt đó có tính hai lưỡi vì nó bỏ qua động lực cốt lõi và có nguy cơ gây hệ quả ngoài ý muốn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Tọa đàm Chính sách AI & Lao động!', en: 'Day 7: Role-Play a policy panel debate on AI regulation!' },
      speedDrill: [
        {
          id: 'w289-sd1',
          promptEn: 'Someone says: "Either we ban phones in schools completely or students will never learn." Break this black-and-white framing in 8 seconds.',
          promptVi: 'Ai đó nói: "Hoặc cấm hẳn điện thoại ở trường, hoặc học sinh sẽ chẳng học được gì." Phá vỡ lối nghĩ nhị nguyên này trong 8 giây.',
          sampleAnswerEn: 'That frames a false dichotomy; guided digital literacy offers a middle path where learning gains outweigh distraction.',
          sampleAnswerVi: 'Cách đặt vấn đề đó là phân đôi giả; rèn năng lực số có hướng dẫn tạo lối đi giữa nơi lợi ích học tập vượt trội sự xao nhãng.',
          targetSeconds: 8,
        },
        {
          id: 'w289-sd2',
          promptEn: 'Concede that strict office attendance helps onboarding, then pivot to why full mandates backfire.',
          promptVi: 'Thừa nhận lên văn phòng giúp đào tạo nhân sự mới, rồi xoay trục sang lý do bắt buộc 100% dễ phản tác dụng.',
          sampleAnswerEn: 'While I concede in-person mentoring helps juniors, rigid mandates overlook retention losses among senior staff.',
          sampleAnswerVi: 'Dù tôi thừa nhận hướng dẫn trực tiếp giúp nhân sự trẻ, quy định cứng nhắc bỏ sót nguy cơ mất người ở nhóm nhân sự cấp cao.',
          targetSeconds: 8,
        },
        {
          id: 'w289-sd3',
          promptEn: 'A teammate claims cutting customer support staff saves $200k cleanly. Point out the hidden trade-off.',
          promptVi: 'Đồng đội nói cắt giảm nhân sự CSKH giúp tiết kiệm gọn 200 nghìn đô. Chỉ ra sự đánh đổi ẩn giấu.',
          sampleAnswerEn: 'That premise seems short-sighted; the churn trade-off would likely outweigh any immediate payroll savings.',
          sampleAnswerVi: 'Tiền đề đó có vẻ thiển cận; sự đánh đổi bằng tỷ lệ rời bỏ khách hàng nhiều khả năng sẽ lớn hơn khoản tiết kiệm lương trước mắt.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week289-roleplay',
      title: { vi: 'Nhập vai: Tọa đàm Chính sách Điều tiết AI', en: 'Role-Play: Policy Panel Debate on AI Regulation' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng chuyên gia phản biện Julian Reed', en: '6-turn policy panel exchange with analyst Julian Reed' },
      goal: {
        vi: 'Tranh luận văn minh, đa chiều và phản bác sắc bén trong một buổi tọa đàm chuyên môn.',
        en: 'Engage in balanced, persuasive policy debate with smooth concessions and rebuttals.',
      },
      intro: {
        vi: 'Bạn là diễn giả trên bàn tọa đàm về chính sách AI cùng Julian Reed (người ủng hộ nới lỏng tối đa để tăng tốc đổi mới). Hãy phản biện đa chiều, công nhận điểm đúng của Julian rồi bảo vệ lập trường cân bằng.',
        en: 'You are on a policy panel opposite Julian Reed, who favors minimal regulation to maximize speed. Validate his strongest point while defending balanced safeguards.',
      },
      vocab: [
        { en: 'stifle', ipa: '/ˈstaɪ.fəl/', vi: 'bóp nghẹt, kìm hãm (sự sáng tạo/tăng trưởng)', example: 'Overly rigid licensing rules risk stifling small research startups.', exampleVi: 'Quy định cấp phép quá cứng nhắc có nguy cơ kìm hãm các startup nghiên cứu nhỏ.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'hàng rào bảo vệ, biện pháp phòng ngừa rủi ro', example: 'Clear audit trails act as an essential safeguard for medical AI.', exampleVi: 'Nhật ký kiểm toán rõ ràng đóng vai trò hàng rào bảo vệ thiết yếu cho AI y tế.' },
        { en: 'equitable', ipa: '/ˈek.wɪ.t̬ə.bəl/', vi: 'công bằng, hợp tình hợp lý cho các bên', example: 'Transparent licensing keeps market access equitable for smaller builders.', exampleVi: 'Cấp phép minh bạch giữ quyền tiếp cận thị trường công bằng cho các đơn vị nhỏ.' },
        { en: 'reckon', ipa: '/ˈrek.ən/', vi: 'đối diện và tính toán nghiêm túc với (hệ quả)', example: 'Regulators must reckon with how fast automated tools cross borders.', exampleVi: 'Nhà quản lý phải đối diện nghiêm túc với tốc độ công cụ tự động vượt biên giới.' },
      ],
      patterns: [
        {
          en: 'We need [safeguards] that protect users without [stifling] startups, keeping competition [equitable] as we [reckon] with rapid change.',
          vi: 'Ta cần những [hàng rào bảo vệ] cho người dùng mà không [kìm hãm] startup, giữ cạnh tranh [công bằng] khi ta [đối diện] biến đổi nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'stifle /ˈstaɪ.fəl/ · equitable /ˈek.wɪ.t̬ə.bəl/',
          ipa: '/ˈstaɪ.fəl · ˈek.wɪ.t̬ə.bəl/',
          tip: { vi: 'Nhấn âm đầu STY trong "stifle" và EK trong "equitable" (EK-wi-tuh-buhl).', en: 'Stress STY in "stifle" and EK in "equitable" (EK-wi-tuh-buhl).' },
          example: 'stifle · safeguard · equitable · reckon',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Julian', text: 'Let’s be candid—heavy AI rules will stifle startups while giants absorb the compliance bill.' },
        { speaker: 'B', speakerLabel: 'You', text: 'That is a valid critique, Julian, and I concede poorly written rules hurt smaller teams.' },
        { speaker: 'A', speakerLabel: 'Julian', text: 'Then why regulate early models at all before we see where the market settles?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Because waiting overlooks systemic risk; nonetheless, tiered safeguards avoid a speed-versus-safety dichotomy.' },
        { speaker: 'A', speakerLabel: 'Julian', text: 'Tiered rules sound neat on paper, yet won’t enforcement still lag behind the technology?' },
        { speaker: 'B', speakerLabel: 'You', text: 'On balance, clear transparency standards give the ecosystem an equitable baseline rather than short-sighted deregulation.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành tọa đàm 6 lượt cùng Julian Reed và tự chấm điểm khả năng phản biện.', en: 'Complete the 6-turn policy debate with Julian Reed and self-rate.' },
      ],
      voicePromptEn: 'Tiered safeguards prevent a false dichotomy by protecting the public without stifling equitable innovation.',
      voicePromptVi: 'Các hàng rào bảo vệ phân tầng tránh sự phân đôi giả bằng cách bảo vệ công chúng mà không kìm hãm đổi mới công bằng.',
      nextDayTeaser: { vi: 'Tuần 290: Ngụy biện logic & Phát hiện lỗ hổng lập luận!', en: 'Week 290: Spotting Logical Fallacies in Debate!' },
      rolePlay: {
        scenario: {
          vi: 'Tranh luận trên bàn tọa đàm chính sách AI cùng chuyên gia Julian Reed về ranh giới giữa đổi mới và kiểm soát rủi ro.',
          en: 'Policy panel exchange with analyst Julian Reed on balancing AI innovation against public safeguards.',
        },
        partnerName: 'Julian Reed',
        learnerRole: 'Chuyên gia Chính sách Công nghệ (Policy Panelist)',
        lines: [
          { speaker: 'partner', en: 'To open our panel: either we leave AI builders unrestricted to compete globally, or heavy regulation will stifle every startup.', vi: 'Mở đầu tọa đàm: hoặc ta để các nhóm phát triển AI tự do cạnh tranh toàn cầu, hoặc quy định nặng nề sẽ bóp nghẹt mọi startup.' },
          { speaker: 'learner', en: 'That frames a rather rigid dichotomy, Julian; though I concede poorly targeted compliance can burden small teams.', vi: 'Cách đặt vấn đề đó tạo ra sự phân đôi hơi cứng nhắc, Julian; dù tôi thừa nhận quy trình tuân thủ thiếu trọng tâm có thể gây gánh nặng cho nhóm nhỏ.', hint: { vi: 'Dùng "dichotomy" và "concede".', en: 'Use "dichotomy" and "concede".' } },
          { speaker: 'partner', en: 'Exactly my point—why add safeguards now when safety tools are still evolving?', vi: 'Đúng ý tôi rồi—tại sao phải thêm hàng rào ngay bây giờ khi công cụ an toàn vẫn đang phát triển?' },
          { speaker: 'learner', en: 'Because skipping oversight overlooks real public exposure; nonetheless, proportional rules can protect users equitably.', vi: 'Bởi vì bỏ qua giám sát sẽ bỏ sót rủi ro thực tế cho công chúng; dẫu vậy, quy định tương xứng có thể bảo vệ người dùng công bằng.', hint: { vi: 'Dùng "overlooks", "nonetheless", "equitably".', en: 'Use "overlooks", "nonetheless", and "equitably".' } },
          { speaker: 'partner', en: 'Critics still contend compliance delays will cost us the lead. Does that worry hold any water for you?', vi: 'Nhiều ý kiến vẫn lập luận rằng chậm vì tuân thủ sẽ khiến ta mất lợi thế dẫn đầu. Nỗi lo đó có đứng vững với bạn không?' },
          { speaker: 'learner', en: 'It is a valid critique on paper, yet on balance, public trust far outweighs short-sighted speed without guardrails.', vi: 'Đó là một phê bình xác đáng trên lý thuyết, nhưng xét tổng thể, niềm tin công chúng vượt trội hơn hẳn tốc độ thiển cận thiếu rào chắn.', hint: { vi: 'Dùng "valid critique", "on balance", "outweighs", "short-sighted".', en: 'Use "valid critique", "on balance", "outweighs", and "short-sighted".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w289-c1', label: { vi: 'Khung lập luận đa chiều', en: 'Multi-angle framing' }, description: { vi: 'Tránh nhị nguyên đơn giản, dùng tốt "dichotomy", "proponents", "detractors".', en: 'Avoided binary framing and mapped competing viewpoints fairly.' }, maxPoints: 5 },
        { id: 'w289-c2', label: { vi: 'Nhượng bộ & Xoay trục sắc bén', en: 'Concession & pivot precision' }, description: { vi: 'Vận dụng mượt "concede", "overlook", "nonetheless", "outweigh".', en: 'Executed concessions and pivots naturally.' }, maxPoints: 5 },
        { id: 'w289-c3', label: { vi: 'Phong thái tranh luận văn minh', en: 'Constructive debate poise' }, description: { vi: 'Phản bác dứt khoát mà vẫn tôn trọng đối tác.', en: 'Challenged arguments firmly without hostility.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_290 = buildWeekLessons({
  weekNumber: 290,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngụy biện logic & Phát hiện lỗ hổng lập luận',
  weekTitleEn: 'Spotting Logical Fallacies in Debate',
  days: [
    {
      dayNumber: 1,
      slug: 'strawman-ad-hominem-fallacies',
      title: { vi: 'Ngụy biện Bù nhìn rơm & Công kích cá nhân', en: 'Spotting Strawman & Ad Hominem Attacks' },
      subtitle: { vi: 'strawman, ad hominem, distort, merit', en: 'Bring debates back to the actual argument calmly' },
      goal: {
        vi: 'Nhận diện và gọi tên ngụy biện bóp méo quan điểm (strawman) và công kích cá nhân (ad hominem) để kéo tranh luận về trọng tâm.',
        en: 'Identify strawman distortions and ad hominem attacks, redirecting debate to the merits of the argument.',
      },
      intro: {
        vi: 'Khi một người không bẻ được lý lẽ của bạn, họ thường bóp méo câu nói của bạn thành phiên bản cực đoan dễ đánh (strawman) hoặc quay sang công kích động cơ/tuổi tác của bạn (ad hominem). Tuần 290 giúp bạn bóc tách sạch sẽ mọi ngụy biện.',
        en: 'When opponents cannot defeat your logic, they often distort your stance into an easier target (strawman) or attack you personally (ad hominem). Week 290 equips you to spot and dismantle fallacies cleanly.',
      },
      vocab: [
        { en: 'strawman', ipa: '/ˈstrɔː.mæn/', vi: 'ngụy biện bù nhìn rơm (bóp méo ý đối phương cho dễ công kích)', example: 'Claiming I want zero growth is a classic strawman of my sustainability proposal.', exampleVi: 'Bảo rằng tôi muốn tăng trưởng bằng không là kiểu bù nhìn rơm kinh điển đối với đề xuất bền vững của tôi.' },
        { en: 'ad hominem', ipa: '/ˌæd ˈhɑː.mɪ.nem/', vi: 'ngụy biện công kích cá nhân (nhắm vào người nói thay vì lý lẽ)', example: 'Dismissing a junior analyst’s data because of her age is purely ad hominem.', exampleVi: 'Bác bỏ dữ liệu của chuyên viên trẻ chỉ vì tuổi đời của cô ấy thuần túy là công kích cá nhân.' },
        { en: 'distort', ipa: '/dɪˈstɔːrt/', vi: 'bóp méo, xuyên tạc ý nghĩa gốc', example: 'Selective quoting can distort a nuanced policy recommendation beyond recognition.', exampleVi: 'Trích dẫn cắt xén có thể bóp méo một khuyến nghị chính sách tinh tế đến mức không nhận ra.' },
        { en: 'merit', ipa: '/ˈmer.ɪt/', vi: 'giá trị thực chất, tính đúng đắn nội tại (của lập luận)', example: 'Let’s evaluate the proposal on its analytical merits rather than office politics.', exampleVi: 'Hãy đánh giá đề xuất dựa trên giá trị phân tích thực chất thay vì phe phái nội bộ.' },
      ],
      patterns: [
        {
          en: 'That framing [distorts] my position into a [strawman]; let’s judge the proposal on its [merits] rather than [ad hominem] remarks.',
          vi: 'Cách diễn giải đó [bóp méo] quan điểm của tôi thành [bù nhìn rơm]; hãy xét đề xuất dựa trên [giá trị thực chất] thay vì [công kích cá nhân].',
        },
      ],
      pronunciation: [
        {
          sound: 'ad hominem /ˌæd ˈhɑː.mɪ.nem/ · distort /dɪˈstɔːrt/',
          ipa: '/ˌæd ˈhɑː.mɪ.nem · dɪˈstɔːrt/',
          tip: { vi: 'Nhấn âm HOM trong "ad hominem" (ad HOM-i-nem) và STORT trong "distort".', en: 'Stress HOM in "ad hominem" (ad HOM-i-nem) and STORT in "distort".' },
          example: 'strawman · ad hominem · distort · merit',
        },
      ],
      audioLines: [
        'A strawman fallacy works by exaggerating your partner’s claim until it sounds absurd.',
        'For example, if you suggest capping overtime, someone replies: "So you want us to miss every deadline?"',
        'An ad hominem shift attacks the speaker’s background instead of testing the evidence.',
        'Simply clarify: "That distorts my actual point—let’s examine the evidence on its merits."',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và viết/nói 1 câu gỡ ngụy biện khi bị gán ý "muốn kìm hãm công ty".', en: 'Listen and deliver a calm correction when someone strawmans your caution as "anti-growth."' },
      ],
      voicePromptEn: 'Saying I oppose innovation is a strawman that distorts my point; let’s evaluate the safeguards on their merits.',
      voicePromptVi: 'Bảo rằng tôi phản đối đổi mới là ngụy biện bù nhìn rơm bóp méo ý tôi; hãy xét các hàng rào bảo vệ dựa trên giá trị thực chất.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bóc tách Ngụy biện Song đề giả & Dốc trượt phóng đại!', en: 'Day 2: Listening to expose False Dilemmas and Slippery Slopes!' },
    },
    {
      dayNumber: 2,
      slug: 'false-dilemma-slippery-slope',
      title: { vi: 'Ngụy biện Song đề giả & Dốc trượt phóng đại', en: 'Exposing False Dilemmas & Slippery Slopes' },
      subtitle: { vi: 'false dilemma, slippery slope, binary, inevitably', en: 'Spot forced either-or traps and exaggerated chain reactions' },
      goal: {
        vi: 'Nhận diện ngay bẫy ép chọn 1 trong 2 cực (false dilemma) và chuỗi suy diễn thảm họa thiếu căn cứ (slippery slope).',
        en: 'Detect forced binary traps (false dilemmas) and unsupported doom chains (slippery slopes) in audio debates.',
      },
      intro: {
        vi: 'Hai ngụy biện cực kỳ phổ biến trong họp hành và truyền thông là False Dilemma ("Chỉ có cách A hoặc thảm họa B") và Slippery Slope ("Nếu nhượng bộ bước 1 thì chắc chắn sụp đổ toàn tập"). Hôm nay bạn luyện tai bắt trúng cả hai.',
        en: 'Two traps dominate debates: the False Dilemma ("Either my plan or total ruin") and the Slippery Slope ("One small concession inevitably leads to collapse"). Today you learn to catch both on the fly.',
      },
      vocab: [
        { en: 'false dilemma', ipa: '/fɔːls dɪˈlem.ə/', vi: 'ngụy biện song đề giả (ép chọn 1 trong 2 khi thực tế có nhiều lựa chọn)', example: 'Presenting speed and accuracy as an either-or choice is a false dilemma.', exampleVi: 'Đặt tốc độ và độ chính xác thành lựa chọn một mất một còn là ngụy biện song đề giả.' },
        { en: 'slippery slope', ipa: '/ˌslɪp.ər.i ˈsloʊp/', vi: 'ngụy biện dốc trượt (suy diễn chuỗi hậu quả cực đoan thiếu chứng cứ)', example: 'Claiming flexible Fridays will destroy work ethic altogether is a slippery slope.', exampleVi: 'Bảo rằng thứ Sáu linh hoạt sẽ phá hủy hoàn toàn đạo đức nghề nghiệp là ngụy biện dốc trượt.' },
        { en: 'binary', ipa: '/ˈbaɪ.nə.ri/', vi: 'nhị nguyên, chỉ chia làm hai thái cực đối lập', example: 'Real-world policy design rarely fits inside a neat binary choice.', exampleVi: 'Thiết kế chính sách thực tế hiếm khi nằm gọn trong lựa chọn nhị nguyên.' },
        { en: 'inevitably', ipa: '/ɪnˈev.ə.t̬ə.bli/', vi: 'tất yếu, không thể tránh khỏi (thường bị lạm dụng trong ngụy biện)', example: 'A single policy exception does not inevitably erode every company standard.', exampleVi: 'Một ngoại lệ chính sách đơn lẻ không tất yếu làm xói mòn mọi tiêu chuẩn công ty.' },
      ],
      patterns: [
        {
          en: 'Reducing this to a [binary] choice creates a [false dilemma], just as assuming one step [inevitably] triggers collapse is a [slippery slope].',
          vi: 'Thu hẹp việc này thành lựa chọn [nhị nguyên] tạo ra [song đề giả], cũng như cho rằng một bước nhỏ [tất yếu] gây sụp đổ là [dốc trượt].',
        },
      ],
      pronunciation: [
        {
          sound: 'dilemma /dɪˈlem.ə/ · inevitably /ɪnˈev.ə.t̬ə.bli/',
          ipa: '/dɪˈlem.ə · ɪnˈev.ə.t̬ə.bli/',
          tip: { vi: 'Nhấn âm LEM trong "dilemma" và EV trong "inevitably" (in-EV-i-tuh-blee).', en: 'Stress LEM in "dilemma" and EV in "inevitably".' },
          example: 'false dilemma · slippery slope · binary · inevitably',
        },
      ],
      audioLines: [
        'Watch for the word "either" in heated debates—it often signals a false dilemma hiding third options.',
        'Similarly, words like "inevitably" or "next thing you know" can betray a slippery slope fallacy.',
        'Not every small exception snowballs into chaos; ask for the causal link between step one and the extreme outcome.',
        'Calmly introducing a practical middle option breaks binary pressure immediately.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài nghe 3 câu hỏi và thu âm 1 câu phá vỡ song đề giả.', en: 'Complete the 3-item listening quiz and record a line breaking a false dilemma.' },
      ],
      voicePromptEn: 'That either-or framing is a false dilemma, and assuming minor flexibility inevitably ruins standards is a classic slippery slope.',
      voicePromptVi: 'Cách đặt lựa chọn một mất một còn đó là song đề giả, còn cho rằng linh hoạt nhẹ tất yếu phá hỏng tiêu chuẩn là dốc trượt kinh điển.',
      nextDayTeaser: { vi: 'Ngày 3: Phát hiện ngụy biện Chọn lọc dữ liệu (Cherry-picking) & Khái quát hóa vội vàng!', en: 'Day 3: Spotting cherry-picking and hasty generalizations!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe từng phát biểu và chọn đúng tên lỗ hổng logic mà người nói mắc phải.', en: 'Listen to each statement and identify the logical fallacy embedded in it.' },
        items: [
          {
            id: 'w290d2-q1',
            audioText: 'If we let employees work remotely on Fridays, next month nobody will collaborate, and by year-end productivity will collapse completely.',
            question: { vi: 'Lập luận này minh họa ngụy biện nào?', en: 'Which fallacy does this argument illustrate?' },
            options: [
              'Strawman distortion',
              'Slippery slope fallacy',
              'Ad hominem attack',
              'Appeal to authority',
            ],
            correctIndex: 1,
            explanation: { vi: 'Người nói suy diễn một chuỗi sụp đổ cực đoan không có bằng chứng từ một thay đổi nhỏ ("slippery slope").', en: 'It jumps from one modest policy change to total collapse without causal proof.' },
          },
          {
            id: 'w290d2-q2',
            audioText: 'Either we cut all training budgets this quarter or the company goes bankrupt—there is no other way.',
            question: { vi: 'Điểm yếu chính của phát biểu này là gì?', en: 'What is the core flaw in this statement?' },
            options: [
              'It creates a false dilemma by ignoring realistic middle options',
              'It uses overly cautious hedging language',
              'It cites too many longitudinal studies',
              'It attacks the finance director personally',
            ],
            correctIndex: 0,
            explanation: { vi: 'Câu nói ép vào 2 thái cực ("either... or...") trong khi thực tế có nhiều phương án tiết kiệm khác ("false dilemma").', en: 'It forces a binary choice while ignoring viable alternatives.' },
          },
          {
            id: 'w290d2-q3',
            audioText: 'You only care about user privacy because your background is in legal compliance, so your technical critique doesn’t count.',
            question: { vi: 'Đây là kiểu ngụy biện nào?', en: 'Which fallacy appears here?' },
            options: [
              'False dilemma',
              'Slippery slope',
              'Ad hominem attack',
              'Cherry-picking data',
            ],
            correctIndex: 2,
            explanation: { vi: 'Thay vì phản bác luận điểm kỹ thuật, họ công kích xuất thân nghề nghiệp của người nói ("ad hominem").', en: 'It dismisses the argument by targeting the speaker’s background rather than the merits.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cherry-picking-anecdotal-bias',
      title: { vi: 'Chọn lọc dữ liệu (Cherry-Picking) & Khái quát vội', en: 'Cherry-Picking & Hasty Generalizations' },
      subtitle: { vi: 'cherry-pick, unrepresentative, generalization, outlier', en: 'Spot selective stats and skewed samples in pitches' },
      goal: {
        vi: 'Phát hiện khi đối phương chỉ nhặt vài số liệu đẹp hoặc cá biệt (cherry-picking/outliers) để kết luận cho toàn bộ bức tranh.',
        en: 'Challenge arguments built on cherry-picked metrics, outliers, and unrepresentative samples.',
      },
      intro: {
        vi: 'Trong các bài thuyết trình bán hàng hay tranh luận, người ta rất hay chỉ chiếu 1 tuần tăng trưởng kỷ lục và lờ đi 11 tháng còn lại—đó là "cherry-picking". Hôm nay bạn học cách hỏi trúng tim đen của mẫu dữ liệu.',
        en: 'In pitches and debates, speakers love spotlighting one record week while hiding eleven flat months—classic cherry-picking. Today you learn to expose unrepresentative slices.',
      },
      vocab: [
        { en: 'cherry-pick', ipa: '/ˈtʃer.i.pɪk/', vi: 'chọn lọc thiên vị (chỉ lấy ví dụ/số liệu có lợi cho mình)', example: 'Highlighting three glowing reviews while hiding forty complaints is cherry-picking.', exampleVi: 'Chỉ khoe ba đánh giá khen ngợi trong khi giấu bốn mươi phàn nàn là chọn lọc thiên vị.' },
        { en: 'unrepresentative', ipa: '/ˌʌn.rep.rɪˈzen.t̬ə.t̬ɪv/', vi: 'không mang tính đại diện cho tổng thể', example: 'Polling only power users yields an unrepresentative picture of average learners.', exampleVi: 'Chỉ khảo sát nhóm người dùng chuyên sâu cho ra bức tranh không đại diện cho người học phổ thông.' },
        { en: 'generalization', ipa: '/ˌdʒen.ɚ.ə.ləˈzeɪ.ʃən/', vi: 'sự khái quát hóa (dễ thành vội vàng nếu thiếu mẫu chuẩn)', example: 'Drawing sweeping generalizations from two regional branches invites costly errors.', exampleVi: 'Rút ra khái quát vội vàng chỉ từ hai chi nhánh vùng dễ dẫn tới sai lầm tốn kém.' },
        { en: 'outlier', ipa: '/ˈaʊtˌlaɪ.ɚ/', vi: 'điểm ngoại lai, trường hợp cá biệt lệch hẳn số đông', example: 'One holiday viral spike was an outlier rather than our baseline growth rate.', exampleVi: 'Một đợt bùng nổ dịp lễ chỉ là ngoại lệ cá biệt chứ không phải tốc độ tăng trưởng nền.' },
      ],
      patterns: [
        {
          en: 'Those figures appear [cherry-picked] from an [outlier] week, making any broad [generalization] [unrepresentative].',
          vi: 'Những con số đó có vẻ bị [chọn lọc thiên vị] từ một tuần [ngoại lệ], khiến mọi [khái quát] rộng đều [thiếu tính đại diện].',
        },
      ],
      pronunciation: [
        {
          sound: 'unrepresentative /ˌʌn.rep.rɪˈzen.t̬ə.t̬ɪv/ · outlier /ˈaʊtˌlaɪ.ɚ/',
          ipa: '/ˌʌn.rep.rɪˈzen.t̬ə.t̬ɪv · ˈaʊtˌlaɪ.ɚ/',
          tip: { vi: 'Nhấn âm ZEN trong "unrepresentative" và OUT trong "outlier".', en: 'Stress ZEN in "unrepresentative" and OUT in "outlier".' },
          example: 'cherry-pick · unrepresentative · generalization · outlier',
        },
      ],
      audioLines: [
        'Cherry-picking happens when a speaker quotes only the slice of data that flatters their conclusion.',
        'One unusually high-performing branch is often an outlier, not proof the whole model works.',
        'Ask politely: "How does this sample compare against the full annual baseline?"',
        'Exposing an unrepresentative slice prevents hasty generalizations from driving big budgets.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và phản hồi một slide chỉ khoe 2 ngày doanh số cao nhất tháng.', en: 'Listen and challenge a slide that showcases only the two highest sales days of the month.' },
      ],
      voicePromptEn: 'Because those numbers cherry-pick a holiday outlier, any broader generalization would be unrepresentative of normal demand.',
      voicePromptVi: 'Vì những con số đó chọn lọc thiên vị một ngoại lệ dịp lễ, mọi sự khái quát rộng hơn sẽ không đại diện cho nhu cầu bình thường.',
      nextDayTeaser: { vi: 'Ngày 4: Lạm dụng uy tín (Appeal to Authority) & Lập luận vòng quanh!', en: 'Day 4: Spotting appeals to authority and circular reasoning!' },
    },
    {
      dayNumber: 4,
      slug: 'appeal-to-authority-circular-logic',
      title: { vi: 'Lạm dụng uy tín & Lập luận vòng quanh', en: 'Appeal to Authority & Circular Reasoning' },
      subtitle: { vi: 'circular reasoning, tautology, credibility, unsubstantiated', en: 'Separate true expertise from empty status claims' },
      goal: {
        vi: 'Phát hiện câu nói nghe có vẻ cao siêu nhưng thực chất lặp lại chính tiền đề (circular reasoning) hoặc dựa hơi tên tuổi thiếu bằng chứng.',
        en: 'Expose circular logic and unsubstantiated name-dropping disguised as evidence.',
      },
      intro: {
        vi: 'Đôi khi trong phòng họp, ai đó nói: "Chính sách này đúng vì nó hiệu quả, mà nó hiệu quả vì đó là chính sách đúng"—đó là lập luận vòng quanh (circular reasoning). Hoặc họ dẫn tên một nhân vật nổi tiếng ngoài chuyên ngành thay cho dữ liệu thật.',
        en: 'Sometimes speakers disguise empty claims inside loops ("This rule works because it is effective") or lean on famous names outside their field instead of real proof.',
      },
      vocab: [
        { en: 'circular reasoning', ipa: '/ˈsɝː.kjə.lɚ ˈriː.zən.ɪŋ/', vi: 'lập luận vòng quanh (lấy kết luận làm tiền đề chứng minh cho chính nó)', example: 'Saying our brand is trusted because customers trust us is pure circular reasoning.', exampleVi: 'Nói thương hiệu ta đáng tin vì khách hàng tin ta thuần túy là lập luận vòng quanh.' },
        { en: 'tautology', ipa: '/tɔːˈtɑː.lə.dʒi/', vi: 'câu nói thừa lặp ý (chỉ đổi cách diễn đạt mà không thêm thông tin)', example: '"Winners succeed because they win" is an empty tautology, not an explanation.', exampleVi: '"Người thắng thành công vì họ thắng" chỉ là câu lặp ý rỗng, không phải lời giải thích.' },
        { en: 'credibility', ipa: '/ˌkred.əˈbɪl.ə.t̬i/', vi: 'uy tín, độ tin cậy chuyên môn thực chất', example: 'Citing relevant domain expertise adds credibility; celebrity quotes do not.', exampleVi: 'Trích dẫn chuyên môn đúng lĩnh vực tăng độ tin cậy; trích lời người nổi tiếng thì không.' },
        { en: 'unsubstantiated', ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/', vi: 'chưa được kiểm chứng, thiếu căn cứ thực tế', example: 'Bold market forecasts remain unsubstantiated until tested against real churn.', exampleVi: 'Dự báo thị trường táo bạo vẫn thiếu căn cứ cho tới khi được thử bằng tỷ lệ rời bỏ thực tế.' },
      ],
      patterns: [
        {
          en: 'Repeating the conclusion in different words is [circular reasoning], leaving the core claim [unsubstantiated] despite famous names.',
          vi: 'Lặp lại kết luận bằng từ khác chỉ là [lập luận vòng quanh], khiến luận điểm cốt lõi vẫn [thiếu căn cứ] dù có gắn tên tuổi nổi tiếng.',
        },
      ],
      pronunciation: [
        {
          sound: 'tautology /tɔːˈtɑː.lə.dʒi/ · unsubstantiated /ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          ipa: '/tɔːˈtɑː.lə.dʒi · ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          tip: { vi: 'Nhấn âm TOL trong "tautology" (taw-TOL-uh-jee) và STAN trong "unsubstantiated".', en: 'Stress TOL in "tautology" and STAN in "unsubstantiated".' },
          example: 'circular reasoning · tautology · credibility · unsubstantiated',
        },
      ],
      audioLines: [
        'True expert credibility comes from relevant methods and evidence, never mere fame.',
        'If a speaker cites a tech billionaire on public healthcare without clinical data, question the link.',
        'Circular reasoning hides behind confident phrasing by repeating its own premise as proof.',
        'Asking "What independent evidence supports that?" immediately reveals unsubstantiated loops.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và nhận diện một câu lặp ý (tautology) hoặc thiếu căn cứ trong quảng cáo/tin tức.', en: 'Listen and spot one circular claim or tautology you have heard in media or ads.' },
      ],
      voicePromptEn: 'That explanation relies on circular reasoning, leaving the claim unsubstantiated despite borrowing outside credibility.',
      voicePromptVi: 'Lời giải thích đó dựa vào lập luận vòng quanh, khiến tuyên bố vẫn thiếu căn cứ dù mượn uy tín từ bên ngoài.',
      nextDayTeaser: { vi: 'Ngày 5: Gọi tên lỗ hổng logic một cách lịch thiệp, không gây hấn!', en: 'Day 5: Calling out logical flaws tactfully without hostility!' },
    },
    {
      dayNumber: 5,
      slug: 'calling-out-flaws-diplomatically',
      title: { vi: 'Bóc tách lỗ hổng logic lịch thiệp & sắc bén', en: 'Calling Out Logical Flaws Without Hostility' },
      subtitle: { vi: 'conflate, tenuous, non sequitur, reframe', en: 'Disarm fallacies gracefully in professional conversations' },
      goal: {
        vi: 'Chỉ ra sự đánh tráo khái niệm (conflate) hoặc mối nối lỏng lẻo (tenuous) mà vẫn giữ được thiện cảm phòng họp.',
        en: 'Point out conflated concepts and tenuous links tactfully while keeping discussions constructive.',
      },
      intro: {
        vi: 'Biết tên ngụy biện là một chuyện; nói sao để người đối diện không mất mặt mà vẫn phải công nhận lỗ hổng mới là đẳng cấp C1! Thay vì quát "That’s a fallacy!", hãy nói "We may be conflating X with Y" hoặc "That link feels somewhat tenuous."',
        en: 'Knowing fallacy names is step one; pointing them out without triggering ego is C1 mastery. Instead of shouting "Fallacy!", say "We may be conflating X with Y" or "That causal link looks somewhat tenuous."',
      },
      vocab: [
        { en: 'conflate', ipa: '/kənˈfleɪt/', vi: 'đánh đồng, gộp lẫn hai khái niệm khác nhau', example: 'We should not conflate activity volume with actual strategic impact.', exampleVi: 'Ta không nên đánh đồng khối lượng hoạt động với tác động chiến lược thực chất.' },
        { en: 'tenuous', ipa: '/ˈten.ju.əs/', vi: 'mong manh, lỏng lẻo (mối liên hệ/bằng chứng)', example: 'The connection between office snacks and retention seems tenuous at best.', exampleVi: 'Mối liên hệ giữa đồ ăn nhẹ văn phòng và việc giữ chân nhân sự có vẻ khá lỏng lẻo.' },
        { en: 'non sequitur', ipa: '/ˌnɑːn ˈsek.wɪ.t̬ɚ/', vi: 'kết luận trật đường ray (không suy ra được từ tiền đề trước)', example: 'Jumping from high website traffic to guaranteed profitability is a non sequitur.', exampleVi: 'Nhảy từ lượng truy cập cao sang chắc chắn có lãi là một kết luận không suy ra từ tiền đề.' },
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'định khung lại vấn đề cho đúng bản chất', example: 'Allow me to reframe the debate around long-term unit economics.', exampleVi: 'Cho phép tôi định khung lại cuộc tranh luận xoay quanh kinh tế đơn vị dài hạn.' },
      ],
      patterns: [
        {
          en: 'Before proceeding, let’s [reframe] this carefully so we do not [conflate] two distinct metrics via a [tenuous] link.',
          vi: 'Trước khi đi tiếp, hãy [định khung lại] thật kỹ để ta không [đánh đồng] hai chỉ số khác nhau qua một mối nối [lỏng lẻo].',
        },
      ],
      pronunciation: [
        {
          sound: 'conflate /kənˈfleɪt/ · tenuous /ˈten.ju.əs/',
          ipa: '/kənˈfleɪt · ˈten.ju.əs/',
          tip: { vi: 'Nhấn âm FLATE trong "conflate" và âm đầu TEN trong "tenuous" (TEN-yoo-uhs).', en: 'Stress FLATE in "conflate" and TEN in "tenuous".' },
          example: 'conflate · tenuous · non sequitur · reframe',
        },
      ],
      audioLines: [
        'In real meetings, labeling someone’s logic "stupid" shuts down problem-solving immediately.',
        'Instead, gently separate mixed ideas by saying, "I worry we may be conflating speed with readiness."',
        'Describing a connection as "tenuous" or "a bit of a non sequitur" keeps the critique analytical, not personal.',
        'Finish by offering to reframe the question around shared measurable goals.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu và thu âm 1 phút tách bạch hai khái niệm hay bị đánh đồng bằng "conflate" và "reframe".', en: 'Listen and record a 1-minute response separating two commonly confused metrics with "conflate" and "reframe".' },
      ],
      voicePromptEn: 'Rather than conflating downloads with active retention through a tenuous link, let’s reframe our target around weekly engagement.',
      voicePromptVi: 'Thay vì đánh đồng lượt tải với mức giữ chân thực qua mối nối lỏng lẻo, hãy định khung lại mục tiêu quanh tương tác hàng tuần.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill bóc tách ngụy biện trong 8 giây!', en: 'Day 6: Speed Drill exposing logical fallacies in 8 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week290-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bóc tách ngụy biện trong 8 giây', en: 'Speed Drill: Exposing Fallacies Fast' },
      subtitle: { vi: 'Nhận diện & chỉnh hướng lập luận sai logic trong 8 giây', en: 'Name and neutralize logical traps in 8 seconds' },
      goal: {
        vi: 'Bật phản xạ xử lý đánh lạc hướng (red herring), công kích và gộp lẫn khái niệm trong 8 giây.',
        en: 'Spot red herrings, deflections, and flawed logic rapidly within 8 seconds.',
      },
      intro: {
        vi: 'Vào Speed Drill Tuần 290! Khi đối phương tung hỏa mù đánh lạc hướng hoặc đánh đồng số liệu, bạn chỉ có 8 giây để kéo cuộc họp trở lại đường ray logic.',
        en: 'Time for Week 290 Speed Drill! You have 8 seconds per prompt to cut through distractions and restore logical clarity.',
      },
      vocab: [
        { en: 'deflect', ipa: '/dɪˈflekt/', vi: 'lái né, đánh lạc hướng khỏi câu hỏi chính', example: 'Rather than answering budget questions, the speaker tried to deflect blame.', exampleVi: 'Thay vì trả lời câu hỏi ngân sách, người nói cố lái né trách nhiệm.' },
        { en: 'red herring', ipa: '/ˌred ˈher.ɪŋ/', vi: 'ngụy biện cá trích đỏ (tung chi tiết phụ để đánh lạc hướng)', example: 'Debating logo colors during a cash-flow crisis is a classic red herring.', exampleVi: 'Tranh cãi màu logo giữa khủng hoảng dòng tiền là ngụy biện đánh lạc hướng kinh điển.' },
        { en: 'disingenuous', ipa: '/ˌdɪs.ɪnˈdʒen.ju.əs/', vi: 'thiếu thành thật, giả vờ ngây thơ trong tranh luận', example: 'Pretending small fees never affect users feels somewhat disingenuous.', exampleVi: 'Giả vờ rằng phí nhỏ chẳng bao giờ ảnh hưởng người dùng nghe có vẻ thiếu thành thật.' },
        { en: 'invalidate', ipa: '/ɪnˈvæl.ə.deɪt/', vi: 'làm mất hiệu lực, bác bỏ tính hợp lệ', example: 'Unverified data points can invalidate an entire quarterly projection.', exampleVi: 'Các điểm dữ liệu chưa kiểm chứng có thể làm mất hiệu lực cả dự phóng quý.' },
      ],
      patterns: [
        {
          en: 'Bringing up minor details feels like a [red herring] to [deflect] from the flaw that [invalidates] the forecast.',
          vi: 'Đưa chi tiết phụ lên giống như [tung hỏa mù] để [lái né] khỏi lỗ hổng đang [làm mất hiệu lực] dự báo.',
        },
      ],
      pronunciation: [
        {
          sound: 'disingenuous /ˌdɪs.ɪnˈdʒen.ju.əs/ · invalidate /ɪnˈvæl.ə.deɪt/',
          ipa: '/ˌdɪs.ɪnˈdʒen.ju.əs · ɪnˈvæl.ə.deɪt/',
          tip: { vi: 'Nhấn âm JEN trong "disingenuous" và VAL trong "invalidate".', en: 'Stress JEN in "disingenuous" and VAL in "invalidate".' },
          example: 'deflect · red herring · disingenuous · invalidate',
        },
      ],
      audioLines: [
        'A "red herring" pulls attention toward an irrelevant side topic when the core argument weakens.',
        'Notice how "deflect" names the move accurately without accusing someone of malice.',
        'If a flawed premise invalidates a model, keep your correction calm and specific.',
        'Here come three 8-second prompts—spot the flaw and reframe cleanly.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 3 câu Speed Drill trong 8 giây mỗi lượt.', en: 'Complete all 3 Speed Drill prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'That side point feels like a red herring designed to deflect from the sample bias invalidating the report.',
      voicePromptVi: 'Ý phụ đó giống như hỏa mù nhằm lái né khỏi thiên kiến mẫu đang làm mất hiệu lực bản báo cáo.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phản biện lập luận lỗi trong họp chiến lược!', en: 'Day 7: Role-Play challenging flawed logic in a strategy meeting!' },
      speedDrill: [
        {
          id: 'w290-sd1',
          promptEn: 'During a debate on server outages, a colleague brings up how nice the new office cafeteria is. Redirect the room in 8 seconds.',
          promptVi: 'Giữa cuộc họp bàn về sập máy chủ, đồng nghiệp lại lái sang khen căng-tin mới đẹp. Hãy kéo cuộc họp về trọng tâm trong 8 giây.',
          sampleAnswerEn: 'Appreciating the cafeteria feels like a red herring here; let’s reframe back to resolving our outage root causes.',
          sampleAnswerVi: 'Khen căng-tin ở đây hơi giống tung hỏa mù đánh lạc hướng; hãy định khung lại về xử lý nguyên nhân gốc rễ sự cố.',
          targetSeconds: 8,
        },
        {
          id: 'w290-sd2',
          promptEn: 'A teammate says: "Our app is popular because lots of people use it." Point out the logical flaw.',
          promptVi: 'Đồng đội nói: "Ứng dụng của ta phổ biến vì rất nhiều người dùng nó." Chỉ ra lỗ hổng logic.',
          sampleAnswerEn: 'That is circular reasoning—a tautology that leaves actual product value unsubstantiated without retention proof.',
          sampleAnswerVi: 'Đó là lập luận vòng quanh—một câu lặp ý khiến giá trị thực của sản phẩm vẫn thiếu căn cứ nếu chưa có bằng chứng giữ chân.',
          targetSeconds: 8,
        },
        {
          id: 'w290-sd3',
          promptEn: 'Someone distorts your call for phased testing by claiming you want to stop innovation forever.',
          promptVi: 'Ai đó bóp méo đề xuất thử nghiệm theo giai đoạn của bạn thành muốn dừng đổi mới vĩnh viễn.',
          sampleAnswerEn: 'That distorts my view into a strawman; let’s evaluate phased testing on its merits rather than extremes.',
          sampleAnswerVi: 'Cách nói đó bóp méo ý tôi thành bù nhìn rơm; hãy đánh giá thử nghiệm theo giai đoạn dựa trên giá trị thực chất.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week290-roleplay',
      title: { vi: 'Nhập vai: Chặn đứng lập luận lỗi trong họp chiến lược', en: 'Role-Play: Challenging Flawed Logic in Strategy' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng đồng nghiệp bảo thủ Derek Lin', en: '6-turn strategy debate with colleague Derek Lin' },
      goal: {
        vi: 'Vạch trần các ngụy biện strawman, song đề giả, dốc trượt và chọn lọc dữ liệu một cách điềm tĩnh, chuyên nghiệp.',
        en: 'Expose strawman, false dilemma, slippery slope, and cherry-picking flaws calmly and persuasively.',
      },
      intro: {
        vi: 'Trong buổi họp ngân sách quý, đồng nghiệp Derek Lin liên tiếp dùng các lập luận ngụy biện để đòi cắt toàn bộ ngân sách nghiên cứu người dùng. Hãy bình tĩnh bóc tách từng lỗ hổng để bảo vệ quyết định sáng suốt.',
        en: 'During a quarterly budget meeting, Derek Lin uses several fallacies to demand cutting user research entirely. Calmly dismantle each logical flaw.',
      },
      vocab: [
        { en: 'scrutinize', ipa: '/ˈskruː.tə.naɪz/', vi: 'soi xét, kiểm tra kỹ lưỡng từng chi tiết', example: 'We should scrutinize every assumption before locking annual spend.', exampleVi: 'Ta nên kiểm tra kỹ mọi giả định trước khi chốt chi tiêu cả năm.' },
        { en: 'unfounded', ipa: '/ʌnˈfaʊn.dɪd/', vi: 'vô căn cứ, không có cơ sở chứng minh', example: 'Fears of an immediate talent exodus proved largely unfounded.', exampleVi: 'Nỗi lo chảy máu chất xám tức thì hóa ra phần lớn là vô căn cứ.' },
        { en: 'spectrum', ipa: '/ˈspek.trəm/', vi: 'phổ rộng, dải nhiều mức độ khác nhau (trái với nhị nguyên)', example: 'Budget options sit along a spectrum rather than at two harsh extremes.', exampleVi: 'Các phương án ngân sách nằm trên một dải phổ rộng chứ không ở hai thái cực khắc nghiệt.' },
        { en: 'ground', ipa: '/ɡraʊnd/', vi: 'đặt nền tảng vững chắc trên (dữ liệu/thực tế)', example: 'Grounding our plan in representative baselines keeps debate objective.', exampleVi: 'Đặt nền tảng kế hoạch trên các mốc đại diện giúp tranh luận khách quan.' },
      ],
      patterns: [
        {
          en: 'Once we [scrutinize] that claim, the fear looks [unfounded]—our choices sit across a [spectrum] we can [ground] in data.',
          vi: 'Khi ta [soi xét kỹ] nhận định đó, nỗi lo có vẻ [vô căn cứ]—lựa chọn của ta nằm trên cả một [dải phổ] có thể [đặt nền] bằng dữ liệu.',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutinize /ˈskruː.tə.naɪz/ · spectrum /ˈspek.trəm/',
          ipa: '/ˈskruː.tə.naɪz · ˈspek.trəm/',
          tip: { vi: 'Nhấn âm đầu SKROO trong "scrutinize" và SPEK trong "spectrum".', en: 'Stress SKROO in "scrutinize" and SPEK in "spectrum".' },
          example: 'scrutinize · unfounded · spectrum · ground',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Derek', text: 'Either we cut user research completely or we blow our margin—plus our last two tests were huge wins anyway.' },
        { speaker: 'B', speakerLabel: 'You', text: 'That feels like a false dilemma, Derek, and citing just two wins risks cherry-picking outliers.' },
        { speaker: 'A', speakerLabel: 'Derek', text: 'So you’re saying we should spend blindly forever? One extra study leads to endless delays!' },
        { speaker: 'B', speakerLabel: 'You', text: 'That distorts my view into a strawman and a slippery slope—budget choices sit along a spectrum.' },
        { speaker: 'A', speakerLabel: 'Derek', text: 'Fine, yet nobody from engineering ever complains about shipping faster.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Let’s not conflate speed with product fit; grounding our scope in representative data keeps both intact.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đối thoại 6 lượt cùng Derek Lin và tự chấm điểm phát hiện ngụy biện.', en: 'Complete the 6-turn strategy debate with Derek Lin and self-rate.' },
      ],
      voicePromptEn: 'Once we scrutinize those assumptions, the slippery-slope fear looks unfounded; let’s ground our budget along a realistic spectrum.',
      voicePromptVi: 'Khi soi xét kỹ các giả định đó, nỗi lo dốc trượt có vẻ vô căn cứ; hãy đặt nền tảng ngân sách trên một phổ phương án thực tế.',
      nextDayTeaser: { vi: 'Tuần 291: Thuyết trình điều hành (Executive Storytelling) cho Ban Giám đốc!', en: 'Week 291: Executive Storytelling & Boardroom Framing!' },
      rolePlay: {
        scenario: {
          vi: 'Phản biện trong cuộc họp ngân sách quý với đồng nghiệp Derek Lin khi anh ấy liên tiếp dùng ngụy biện.',
          en: 'Challenging Derek Lin’s logical fallacies during a quarterly product budget debate.',
        },
        partnerName: 'Derek Lin',
        learnerRole: 'Trưởng nhóm Nghiên cứu & Chiến lược (Strategy Lead)',
        lines: [
          { speaker: 'partner', en: 'Let’s be practical: either we eliminate UX research this quarter or we miss our profit target completely.', vi: 'Thực tế đi: hoặc ta xóa bỏ nghiên cứu UX quý này, hoặc ta lỡ hoàn toàn mục tiêu lợi nhuận.' },
          { speaker: 'learner', en: 'Reducing this to a binary choice creates a false dilemma, Derek—our options sit along a spectrum of lean methods.', vi: 'Thu hẹp thành lựa chọn nhị nguyên tạo ra song đề giả đấy, Derek—lựa chọn của ta nằm trên một dải phổ các phương pháp tinh gọn.', hint: { vi: 'Dùng "binary", "false dilemma", "spectrum".', en: 'Use "binary", "false dilemma", and "spectrum".' } },
          { speaker: 'partner', en: 'Sure, keep research—and next quarter everyone will demand three-month delays for every tiny button change!', vi: 'Ừ cứ giữ nghiên cứu đi—rồi quý sau ai cũng đòi hoãn ba tháng chỉ để đổi một cái nút nhỏ!' },
          { speaker: 'learner', en: 'Assuming lean validation inevitably stalls every release is a slippery slope; that fear looks largely unfounded.', vi: 'Cho rằng kiểm chứng tinh gọn tất yếu làm tắc mọi đợt phát hành là ngụy biện dốc trượt; nỗi lo đó có vẻ khá vô căn cứ.', hint: { vi: 'Dùng "inevitably", "slippery slope", "unfounded".', en: 'Use "inevitably", "slippery slope", and "unfounded".' } },
          { speaker: 'partner', en: 'Well, you only defend research because your team runs it—plus last month’s quick launch worked fine without tests!', vi: 'Thì bạn bênh nghiên cứu chẳng qua vì nhóm bạn phụ trách thôi—với lại đợt ra mắt nhanh tháng trước không cần thử nghiệm vẫn ổn đấy thôi!' },
          { speaker: 'learner', en: 'Let’s avoid ad hominem remarks and cherry-picking one outlier; grounding our plan in representative data serves everyone.', vi: 'Hãy tránh công kích cá nhân và chọn lọc thiên vị một ngoại lệ; đặt kế hoạch trên dữ liệu đại diện sẽ tốt cho tất cả mọi người.', hint: { vi: 'Dùng "ad hominem", "cherry-picking", "outlier", "grounding".', en: 'Use "ad hominem", "cherry-picking", "outlier", and "grounding".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w290-c1', label: { vi: 'Nhận diện đúng tên ngụy biện', en: 'Accurate fallacy detection' }, description: { vi: 'Gọi đúng "false dilemma", "slippery slope", "strawman", "ad hominem", "cherry-picking".', en: 'Identified each fallacy accurately in context.' }, maxPoints: 5 },
        { id: 'w290-c2', label: { vi: 'Định khung lại dựa trên dữ liệu', en: 'Constructive reframing' }, description: { vi: 'Kéo tranh luận về "spectrum", "merits", "representative data".', en: 'Redirected debate back to evidence and balanced options.' }, maxPoints: 5 },
        { id: 'w290-c3', label: { vi: 'Giữ bình tĩnh không đối đầu cá nhân', en: 'Calm, non-hostile delivery' }, description: { vi: 'Giọng nói điềm đạm, phân tích rõ ràng không công kích ngược.', en: 'Maintained analytical poise throughout the clash.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_291 = buildWeekLessons({
  weekNumber: 291,
  level: 'Level B2→C1',
  weekTitleVi: 'Thuyết trình điều hành (Executive Storytelling)',
  weekTitleEn: 'Executive Storytelling & Boardroom Framing',
  days: [
    {
      dayNumber: 1,
      slug: 'bluf-bottom-line-up-front',
      title: { vi: 'Tư duy BLUF: Đưa kết luận trọng tâm lên đầu', en: 'BLUF & High-Impact Executive Opening' },
      subtitle: { vi: 'bottom line, distill, actionable, clarity', en: 'Win busy executives in your very first 15 seconds' },
      goal: {
        vi: 'Mở đầu bài báo cáo cho lãnh đạo theo nguyên tắc BLUF (Bottom Line Up Front)—chốt quyết định trước khi giải thích chi tiết.',
        en: 'Open executive updates with the Bottom Line Up Front before unpacking supporting details.',
      },
      intro: {
        vi: 'Trong phòng họp Ban Giám đốc, trình bày kiểu kể chuyện trinh thám (giấu kết luận đến phút cuối) là lỗi phổ biến nhất. Lãnh đạo cấp cao cần BLUF: Bottom Line Up Front—nói rõ khuyến nghị và hành động ngay 15 giây đầu tiên.',
        en: 'In the boardroom, saving your conclusion for the end loses busy decision-makers. Executive storytellers use BLUF—Bottom Line Up Front—delivering the decision in the first 15 seconds.',
      },
      vocab: [
        { en: 'bottom line', ipa: '/ˌbɑː.t̬əm ˈlaɪn/', vi: 'kết luận cốt lõi, điểm mấu chốt cuối cùng', example: 'The bottom line is that shifting cloud vendors cuts latency by 28% without extra spend.', exampleVi: 'Điểm mấu chốt là chuyển nhà cung cấp đám mây giảm độ trễ 28% mà không tốn thêm chi phí.' },
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc, cô đọng (nhiều thông tin thành tinh túy)', example: 'Great advisors distill forty pages of research into three strategic choices.', exampleVi: 'Cố vấn giỏi chắt lọc bốn mươi trang nghiên cứu thành ba lựa chọn chiến lược.' },
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'có thể hành động ngay, cụ thể hóa thành việc làm', example: 'Every quarterly slide deck should end with clear, actionable next steps.', exampleVi: 'Mỗi bộ slide hàng quý nên kết thúc bằng các bước hành động cụ thể, rõ ràng.' },
        { en: 'clarity', ipa: '/ˈkler.ə.t̬i/', vi: 'sự sáng rõ, minh bạch thông điệp', example: 'Executive clarity comes from cutting noise rather than adding jargon.', exampleVi: 'Sự sáng rõ cấp điều hành đến từ việc cắt bỏ nhiễu chứ không phải nhồi thuật ngữ.' },
      ],
      patterns: [
        {
          en: 'To [distill] this for [clarity]: the [bottom line] is we need one [actionable] shift before Q3.',
          vi: 'Để [chắt lọc] cho thật [sáng rõ]: [điểm mấu chốt] là ta cần một chuyển dịch [hành động được ngay] trước quý 3.',
        },
      ],
      pronunciation: [
        {
          sound: 'distill /dɪˈstɪl/ · actionable /ˈæk.ʃən.ə.bəl/',
          ipa: '/dɪˈstɪl · ˈæk.ʃən.ə.bəl/',
          tip: { vi: 'Nhấn âm STILL trong "distill" và AK trong "actionable".', en: 'Stress STILL in "distill" and AK in "actionable".' },
          example: 'bottom line · distill · actionable · clarity',
        },
      ],
      audioLines: [
        'Executives rarely ask "What did you do all month?"—they ask "What must we decide today?"',
        'BLUF—Bottom Line Up Front—means stating your core recommendation in your opening sentence.',
        'Once you distill the takeaway with total clarity, leaders actually listen closer to your evidence.',
        'Always close the opening with an actionable decision, budget ask, or timeline checkpoint.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và viết lại phần mở đầu báo cáo dài dòng thành 1 câu BLUF sắc nét.', en: 'Listen and compress a rambling project update into one crisp BLUF opening sentence.' },
      ],
      voicePromptEn: 'To distill three months of testing with complete clarity, the bottom line is an actionable pivot toward enterprise onboarding.',
      voicePromptVi: 'Để chắt lọc ba tháng thử nghiệm một cách sáng rõ nhất, điểm mấu chốt là xoay trục hành động ngay sang quy trình khách hàng doanh nghiệp.',
      nextDayTeaser: { vi: 'Ngày 2: Nguyên tắc Kim tự tháp & Cấu trúc hóa vấn đề cho Ban Giám đốc!', en: 'Day 2: The Pyramid Principle and Boardroom Framing!' },
    },
    {
      dayNumber: 2,
      slug: 'pyramid-principle-boardroom-framing',
      title: { vi: 'Nguyên tắc Kim tự tháp & Khung vấn đề Ban Giám đốc', en: 'The Pyramid Principle & Boardroom Framing' },
      subtitle: { vi: 'complication, strategic imperative, inflection point, alignment', en: 'Structure Situation–Complication–Resolution effortlessly' },
      goal: {
        vi: 'Sắp xếp câu chuyện điều hành theo chuỗi Situation → Complication → Resolution để tạo sự đồng thuận cấp cao.',
        en: 'Frame boardroom narratives with Situation–Complication–Resolution to drive rapid executive alignment.',
      },
      intro: {
        vi: 'Kể chuyện điều hành không phải kể tiểu thuyết—nó tuân theo Nguyên tắc Kim tự tháp (Pyramid Principle): Bối cảnh chung (Situation) → Biến cố/Nút thắt (Complication) → Yêu cầu chiến lược & Giải pháp (Resolution).',
        en: 'Executive storytelling follows the Pyramid Principle: shared Situation → urgent Complication → decisive Resolution.',
      },
      vocab: [
        { en: 'complication', ipa: '/ˌkɑːm.pləˈkeɪ.ʃən/', vi: 'nút thắt biến động (yếu tố làm thay đổi trạng thái cũ)', example: 'Rising acquisition costs introduced a sharp complication to our expansion model.', exampleVi: 'Chi phí thu hút khách tăng đã tạo ra nút thắt biến động mạnh cho mô hình mở rộng.' },
        { en: 'strategic imperative', ipa: '/strəˈtiː.dʒɪk ɪmˈper.ə.tɪv/', vi: 'nhiệm vụ chiến lược tối quan trọng không thể trì hoãn', example: 'Securing recurring enterprise revenue is now our top strategic imperative.', exampleVi: 'Đảm bảo doanh thu định kỳ từ doanh nghiệp nay là nhiệm vụ chiến lược hàng đầu của ta.' },
        { en: 'inflection point', ipa: '/ɪnˈflek.ʃən pɔɪnt/', vi: 'điểm uốn bước ngoặt (nơi xu hướng đổi chiều rõ rệt)', example: 'AI-assisted support has reached an inflection point in cost per ticket.', exampleVi: 'Hỗ trợ khách hàng có AI đã chạm điểm uốn bước ngoặt về chi phí mỗi yêu cầu.' },
        { en: 'alignment', ipa: '/əˈlaɪn.mənt/', vi: 'sự thống nhất mục tiêu & hướng đi giữa các khối', example: 'Without cross-functional alignment, even strong strategies stall in execution.', exampleVi: 'Nếu thiếu sự thống nhất liên phòng ban, ngay cả chiến lược hay cũng chững lại khi thực thi.' },
      ],
      patterns: [
        {
          en: 'At this [inflection point], the recent [complication] makes cross-team [alignment] a [strategic imperative].',
          vi: 'Tại [điểm uốn bước ngoặt] này, [nút thắt] gần đây biến sự [thống nhất] liên nhóm thành [nhiệm vụ chiến lược cấp thiết].',
        },
      ],
      pronunciation: [
        {
          sound: 'inflection /ɪnˈflek.ʃən/ · alignment /əˈlaɪn.mənt/',
          ipa: '/ɪnˈflek.ʃən · əˈlaɪn.mənt/',
          tip: { vi: 'Nhấn âm FLEK trong "inflection" và giữ chữ "g" câm trong "alignment" (uh-LINE-muhnt).', en: 'Stress FLEK in "inflection"; keep "g" silent in "alignment" (uh-LINE-muhnt).' },
          example: 'complication · strategic imperative · inflection point · alignment',
        },
      ],
      audioLines: [
        'Start your narrative on neutral ground: state the Situation everyone in the room already agrees on.',
        'Next, introduce the Complication—the market shift or inflection point forcing action today.',
        'Frame your recommendation as a clear strategic imperative tied directly to company goals.',
        'Close by asking for explicit alignment on owners, budget, and milestones.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và phác thảo 3 câu Situation–Complication–Resolution cho một dự án bạn biết.', en: 'Listen and outline a 3-sentence Situation–Complication–Resolution arc for a real project.' },
      ],
      voicePromptEn: 'At this inflection point, rising churn creates a clear complication, making cross-team alignment our top strategic imperative.',
      voicePromptVi: 'Tại điểm uốn bước ngoặt này, tỷ lệ rời bỏ tăng tạo ra nút thắt rõ rệt, khiến sự thống nhất liên nhóm thành nhiệm vụ chiến lược hàng đầu.',
      nextDayTeaser: { vi: 'Ngày 3: Biến số liệu khô khan thành câu chuyện thuyết phục!', en: 'Day 3: Turning raw metrics into a memorable narrative arc!' },
    },
    {
      dayNumber: 3,
      slug: 'humanizing-data-narrative-arc',
      title: { vi: 'Biến số liệu khô khan thành câu chuyện thuyết phục', en: 'Turning Raw Metrics into a Narrative Arc' },
      subtitle: { vi: 'churn, bottleneck, tangible, resonate', en: 'Make spreadsheets tell a human and financial story' },
      goal: {
        vi: 'Kết nối con số hiệu suất với trải nghiệm khách hàng cụ thể để thông điệp dễ nhớ và chạm tới quyết định.',
        en: 'Connect raw metrics to tangible customer friction so numbers resonate with decision-makers.',
      },
      intro: {
        vi: 'Không ai nhớ hết một bảng Excel 30 dòng sau cuộc họp—nhưng mọi người sẽ nhớ một nút thắt cụ thể (bottleneck) gắn với con số biết nói. Hôm nay bạn học cách thổi hồn kể chuyện vào dữ liệu.',
        en: 'Nobody remembers a 30-row spreadsheet after a meeting—they remember a clear bottleneck paired with a tangible human story. Today you make metrics resonate.',
      },
      vocab: [
        { en: 'churn', ipa: '/tʃɝːn/', vi: 'tỷ lệ khách hàng/nhân sự rời bỏ trong một kỳ', example: 'Reducing first-month churn by just 3% compounds annual recurring revenue dramatically.', exampleVi: 'Giảm tỷ lệ rời bỏ tháng đầu chỉ 3% giúp tăng kép doanh thu định kỳ năm rất mạnh.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'nút thắt cổ chai (điểm nghẽn kìm hãm cả quy trình)', example: 'Manual invoice verification became the single bottleneck delaying client activation.', exampleVi: 'Khâu xác minh hóa đơn thủ công đã trở thành nút thắt cổ chai duy nhất làm chậm kích hoạt khách.' },
        { en: 'tangible', ipa: '/ˈtæn.dʒə.bəl/', vi: 'hữu hình, sờ nắm và đo đếm được rõ ràng', example: 'Cutting setup time from four days to twenty minutes delivers tangible customer relief.', exampleVi: 'Giảm thời gian cài đặt từ 4 ngày xuống 20 phút mang lại sự nhẹ nhõm rõ rệt cho khách.' },
        { en: 'resonate', ipa: '/ˈrez.ə.neɪt/', vi: 'tạo tiếng vang, chạm đúng mối quan tâm của người nghe', example: 'Framing savings in engineering hours saved will resonate strongly with the CTO.', exampleVi: 'Quy đổi khoản tiết kiệm thành số giờ kỹ sư giữ lại được sẽ chạm đúng mối quan tâm của CTO.' },
      ],
      patterns: [
        {
          en: 'Behind the 14% [churn] sits one [tangible] [bottleneck]—fixing it will [resonate] with both users and finance.',
          vi: 'Đằng sau mức [rời bỏ] 14% là một [nút thắt cổ chai] [rõ rệt]—gỡ nó sẽ [tạo tiếng vang] với cả người dùng lẫn tài chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'tangible /ˈtæn.dʒə.bəl/ · resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈtæn.dʒə.bəl · ˈrez.ə.neɪt/',
          tip: { vi: 'Nhấn âm đầu TAN trong "tangible" (TAN-juh-buhl) và REZ trong "resonate".', en: 'Stress TAN in "tangible" and REZ in "resonate".' },
          example: 'churn · bottleneck · tangible · resonate',
        },
      ],
      audioLines: [
        'Raw numbers describe what happened; storytelling explains why it matters to real people and revenue.',
        'Instead of reciting five churn percentages, spotlight the single onboarding bottleneck behind them.',
        'Pair the metric with a tangible example—such as a customer waiting four days for approval.',
        'Translate technical fixes into outcomes that resonate with each executive’s core mandate.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và kể lại ý nghĩa của một chỉ số (như tỷ lệ hủy đơn hoặc thời gian chờ) trong 2 câu.', en: 'Listen and turn one dry metric (like wait time or cancellation rate) into a 2-sentence story.' },
      ],
      voicePromptEn: 'Eliminating that single approval bottleneck delivers tangible value and cuts churn in a way that resonates with the board.',
      voicePromptVi: 'Loại bỏ nút thắt phê duyệt duy nhất đó mang lại giá trị rõ rệt và giảm tỷ lệ rời bỏ theo cách chạm đúng mối quan tâm của ban lãnh đạo.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe chiến lược ứng phó câu hỏi hóc búa từ Ban Điều hành!', en: 'Day 4: Listening to poised C-Suite Q&A under pressure!' },
    },
    {
      dayNumber: 4,
      slug: 'handling-c-suite-q-and-a',
      title: { vi: 'Ứng phó câu hỏi hóc búa từ Ban Điều hành', en: 'Handling Tough C-Suite Q&A Under Pressure' },
      subtitle: { vi: 'candidly, downside risk, contingency, ownership', en: 'Answer hard CFO and CEO challenges with calm authority' },
      goal: {
        vi: 'Nghe hiểu và xử lý các câu hỏi xoáy về rủi ro tài chính, phương án dự phòng và trách nhiệm giải trình.',
        en: 'Handle sharp C-suite questions on downside risk, contingencies, and accountability smoothly.',
      },
      intro: {
        vi: 'Bài thuyết trình hay đến đâu vẫn được chấm điểm thật sự ở phần Q&A! Khi CFO hỏi "Nếu giả định sai thì sao?", người nói C1 không vòng vo—họ trả lời thẳng thắn (candidly), nêu rủi ro tối đa (downside risk), phương án dự phòng (contingency) và nhận trách nhiệm rõ ràng (ownership).',
        en: 'Great decks are won or lost in Q&A. When executives press on worst-case scenarios, C1 leaders speak candidly, quantify downside risk, outline a contingency, and claim clear ownership.',
      },
      vocab: [
        { en: 'candidly', ipa: '/ˈkæn.dɪd.li/', vi: 'một cách thẳng thắn, không che giấu', example: 'Speaking candidly, adoption in legacy regions lagged our initial target by eight percent.', exampleVi: 'Nói thẳng thắn, mức đón nhận ở các vùng truyền thống chậm hơn mục tiêu đầu 8%.' },
        { en: 'downside risk', ipa: '/ˈdaʊn.saɪd rɪsk/', vi: 'rủi ro sụt giảm tối đa nếu kịch bản xấu xảy ra', example: 'Capping pilot spend at $25k strictly limits our financial downside risk.', exampleVi: 'Khóa trần chi phí thử nghiệm ở 25 nghìn đô giúp giới hạn chặt rủi ro tài chính tối đa.' },
        { en: 'contingency', ipa: '/kənˈtɪn.dʒən.si/', vi: 'phương án dự phòng khi tình huống bất lợi xảy ra', example: 'Our contingency plan reverts traffic automatically if latency crosses 300 milliseconds.', exampleVi: 'Phương án dự phòng của ta tự động chuyển luồng lại nếu độ trễ vượt 300 mili-giây.' },
        { en: 'ownership', ipa: '/ˈoʊ.nɚ.ʃɪp/', vi: 'tinh thần làm chủ và nhận trách nhiệm trực tiếp', example: 'Clear single-point ownership ensures fast escalation if metrics slip.', exampleVi: 'Trách nhiệm đầu mối rõ ràng đảm bảo xử lý leo thang nhanh nếu chỉ số chệch hướng.' },
      ],
      patterns: [
        {
          en: 'Speaking [candidly], the [downside risk] is capped—we have a tested [contingency] ready and clear [ownership] assigned.',
          vi: 'Nói [thẳng thắn], [rủi ro tối đa] đã được khóa trần—ta có sẵn [phương án dự phòng] đã kiểm thử và phân rõ [trách nhiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'candidly /ˈkæn.dɪd.li/ · contingency /kənˈtɪn.dʒən.si/',
          ipa: '/ˈkæn.dɪd.li · kənˈtɪn.dʒən.si/',
          tip: { vi: 'Nhấn âm đầu KAN trong "candidly" và TIN trong "contingency".', en: 'Stress KAN in "candidly" and TIN in "contingency".' },
          example: 'candidly · downside risk · contingency · ownership',
        },
      ],
      audioLines: [
        'When a CEO asks a tough question, never dodge—answer "Yes," "No," or "Here is what we know candidly."',
        'Quantifying downside risk calms financial leaders faster than optimistic promises.',
        'Having a pre-agreed contingency trigger proves you are steering proactively.',
        'Explicit ownership reassures the board someone is accountable every Monday morning.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài nghe 3 câu hỏi và thu âm câu trả lời cho câu hỏi "What if sales drop 15%?"', en: 'Complete the 3-item listening quiz and record a poised reply to "What if sales drop 15%?"' },
      ],
      voicePromptEn: 'Speaking candidly, our downside risk is capped, with a pre-tested contingency and clear single-team ownership.',
      voicePromptVi: 'Nói thẳng thắn, rủi ro tối đa đã được giới hạn, kèm phương án dự phòng đã kiểm thử và trách nhiệm rõ ràng của một nhóm đầu mối.',
      nextDayTeaser: { vi: 'Ngày 5: Bài thuyết trình điều hành 1 phút hoàn chỉnh!', en: 'Day 5: Delivering a 1-minute executive pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe từng đoạn hỏi đáp giữa Giám đốc điều hành và trưởng nhóm, rồi chọn nhận xét đúng nhất.', en: 'Listen to each executive Q&A exchange and choose the best evaluation of the response.' },
        items: [
          {
            id: 'w291d4-q1',
            audioText: 'Candidly, our European rollout slipped by three weeks due to customs clearance, though my team takes full ownership and has already re-sequenced inventory.',
            question: { vi: 'Điểm mạnh nổi bật trong câu trả lời này là gì?', en: 'What makes this executive response effective?' },
            options: [
              'It blames customs while refusing responsibility',
              'It admits the delay candidly, claims ownership, and states the fix',
              'It hides the three-week delay until next quarter',
              'It asks the CEO to call customs personally',
            ],
            correctIndex: 1,
            explanation: { vi: 'Người nói thẳng thắn thừa nhận trễ ("candidly"), nhận trách nhiệm ("full ownership") và nêu ngay hướng xử lý.', en: 'They speak candidly, take ownership, and immediately show the corrective action.' },
          },
          {
            id: 'w291d4-q2',
            audioText: 'To contain downside risk, we capped initial inventory at ten percent and built an instant refund contingency if sell-through dips below forecast.',
            question: { vi: 'Mục đích chính của phương án dự phòng ("contingency") được nêu là gì?', en: 'What is the purpose of the contingency described here?' },
            options: [
              'To expand inventory to one hundred percent immediately',
              'To guarantee forecast numbers never fluctuate',
              'To limit financial loss automatically if early sales underperform',
              'To delay product launch indefinitely',
            ],
            correctIndex: 2,
            explanation: { vi: 'Khóa trần tồn kho 10% và đặt sẵn điều kiện hoàn trả giúp kiểm soát rủi ro tối đa ("downside risk").', en: 'Capping inventory and setting a fallback trigger limits financial downside risk.' },
          },
          {
            id: 'w291d4-q3',
            audioText: 'The bottom line is simple: approving $40,000 today unlocks $220,000 in annual support savings with payback inside ten weeks.',
            question: { vi: 'Cách mở đầu này tuân theo nguyên tắc nào?', en: 'Which presentation principle does this line follow?' },
            options: [
              'BLUF—delivering the ask and financial payoff immediately',
              'Saving the budget request for the final slide',
              'Using circular reasoning to avoid numbers',
              'Presenting anecdotes instead of financial outcomes',
            ],
            correctIndex: 0,
            explanation: { vi: 'Họ đưa thẳng số tiền đề xuất và hiệu quả hoàn vốn lên đầu câu ("bottom line").', en: 'It puts the exact budget ask and ROI right upfront (BLUF).' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'high-stakes-executive-pitch',
      title: { vi: 'Bài thuyết trình điều hành 1 phút hoàn chỉnh', en: 'Delivering a 1-Minute Executive Pitch' },
      subtitle: { vi: 'catalyst, leverage, scalability, decisive', en: 'Pitch strategy, ROI, and action in sixty crisp seconds' },
      goal: {
        vi: 'Trình bày trọn vẹn bài thuyết trình 1 phút trước Ban Giám đốc: BLUF → Nút thắt → Giá trị đòn bẩy → Hành động chốt.',
        en: 'Deliver a polished 1-minute boardroom pitch integrating BLUF, bottleneck framing, ROI, and decisive action.',
      },
      intro: {
        vi: 'Hôm nay bạn ráp mọi mảnh ghép của Tuần 291 thành một bài pitch 1 phút chuẩn mực Ban Giám đốc—ngắn gọn, giàu hình ảnh chiến lược và thúc đẩy ra quyết định ngay lập tức.',
        en: 'Today you synthesize all of Week 291 into a 1-minute executive pitch built to earn a decisive "yes" in the boardroom.',
      },
      vocab: [
        { en: 'catalyst', ipa: '/ˈkæt̬.əl.ɪst/', vi: 'chất xúc tác (tạo cú hích tăng tốc chuyển đổi)', example: 'Self-serve onboarding can serve as a catalyst for mid-market expansion.', exampleVi: 'Quy trình tự làm quen sản phẩm có thể đóng vai trò chất xúc tác mở rộng phân khúc vừa.' },
        { en: 'leverage', ipa: '/ˈlev.ɚ.ɪdʒ/', vi: 'tận dụng tối đa đòn bẩy (tài nguyên/lợi thế sẵn có)', example: 'We can leverage existing partner channels rather than building sales teams from scratch.', exampleVi: 'Ta có thể tận dụng kênh đối tác sẵn có thay vì xây đội ngũ bán hàng từ con số không.' },
        { en: 'scalability', ipa: '/ˌskeɪ.ləˈbɪl.ə.t̬i/', vi: 'khả năng mở rộng quy mô mà chi phí không phình tương ứng', example: 'Automating compliance checks unlocks real operational scalability.', exampleVi: 'Tự động hóa kiểm tra tuân thủ mở khóa khả năng mở rộng quy mô vận hành thực sự.' },
        { en: 'decisive', ipa: '/dɪˈsaɪ.sɪv/', vi: 'dứt khoát, mang tính quyết định tạo khác biệt', example: 'A decisive shift toward recurring tiers stabilized quarterly cash flow.', exampleVi: 'Một bước chuyển dứt khoát sang gói định kỳ đã ổn định dòng tiền hàng quý.' },
      ],
      patterns: [
        {
          en: 'By [leveraging] our existing platform as a [catalyst], we unlock [scalability] through one [decisive] Q3 investment.',
          vi: 'Bằng cách [tận dụng] nền tảng sẵn có làm [chất xúc tác], ta mở khóa [khả năng mở rộng] qua một khoản đầu tư [dứt khoát] vào quý 3.',
        },
      ],
      pronunciation: [
        {
          sound: 'catalyst /ˈkæt̬.əl.ɪst/ · scalability /ˌskeɪ.ləˈbɪl.ə.t̬i/',
          ipa: '/ˈkæt̬.əl.ɪst · ˌskeɪ.ləˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm đầu KAT trong "catalyst" và BIL trong "scalability".', en: 'Stress KAT in "catalyst" and BIL in "scalability".' },
          example: 'catalyst · leverage · scalability · decisive',
        },
      ],
      audioLines: [
        'The bottom line is that approving a $50k onboarding redesign now unlocks $300k in retained revenue this year.',
        'Enterprise demand is growing, yet a four-day manual setup bottleneck is driving 12% early churn.',
        'By leveraging existing automation as a catalyst, we gain real scalability without adding headcount.',
        'Downside risk is capped via a two-week pilot—I ask for decisive alignment to kick off Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn pitch mẫu 4 câu và thu âm bài thuyết trình 1 phút đầy tự tin, dứt khoát.', en: 'Listen to the 4-line pitch and record your own confident 1-minute delivery.' },
      ],
      voicePromptEn: 'Leveraging automation as a catalyst unlocks true scalability, and a decisive pilot now caps downside risk.',
      voicePromptVi: 'Tận dụng tự động hóa làm chất xúc tác mở khóa khả năng mở rộng thực sự, và một thử nghiệm dứt khoát ngay bây giờ giúp khóa chặt rủi ro.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chốt thông điệp Ban Giám đốc trong 8 giây!', en: 'Day 6: Speed Drill on boardroom framing in 8 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week291-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thuyết trình & Q&A Ban Giám đốc', en: 'Speed Drill: Boardroom Framing & Q&A' },
      subtitle: { vi: 'Chốt thông điệp chiến lược trong 8 giây', en: 'Deliver crisp executive answers in 8 seconds' },
      goal: {
        vi: 'Bật phản xạ tóm tắt lực cản, lực đẩy, đà tăng trưởng và yêu cầu quyết định chỉ trong 8 giây.',
        en: 'Deliver sharp boardroom updates covering headwinds, traction, and mandates within 8 seconds.',
      },
      intro: {
        vi: 'Vào Speed Drill Tuần 291! Giám đốc điều hành hiếm khi cho bạn 2 phút để khởi động—hãy trả lời thẳng trọng tâm trong 8 giây.',
        en: 'Time for Week 291 Speed Drill! Executives rarely wait two minutes for a warm-up—land your point cleanly in 8 seconds.',
      },
      vocab: [
        { en: 'headwind', ipa: '/ˈhed.wɪnd/', vi: 'gió ngược, lực cản thị trường/vĩ mô', example: 'Higher borrowing rates remain a macro headwind for mid-size buyers.', exampleVi: 'Lãi suất vay cao vẫn là lực cản vĩ mô với nhóm khách hàng quy mô vừa.' },
        { en: 'tailwind', ipa: '/ˈteɪl.wɪnd/', vi: 'gió xuôi, yếu tố thuận lợi thúc đẩy đà tăng', example: 'New digital invoicing rules act as a strong tailwind for our software.', exampleVi: 'Quy định hóa đơn điện tử mới đóng vai trò lực đẩy mạnh cho phần mềm của ta.' },
        { en: 'traction', ipa: '/ˈtræk.ʃən/', vi: 'đà bám thị trường, sức kéo thực tế từ khách hàng', example: 'Organic referrals show genuine product traction beyond paid ads.', exampleVi: 'Lượt giới thiệu tự nhiên cho thấy sức kéo sản phẩm thực chất vượt ra ngoài quảng cáo trả phí.' },
        { en: 'mandate', ipa: '/ˈmæn.deɪt/', vi: 'quyền ủy thác / nhiệm vụ chỉ đạo chính thức từ lãnh đạo', example: 'Our team received a clear mandate to cut onboarding time in half.', exampleVi: 'Nhóm chúng tôi nhận được chỉ đạo rõ ràng phải giảm một nửa thời gian làm quen.' },
      ],
      patterns: [
        {
          en: 'Despite macro [headwinds], strong organic [traction] gives us a clear [tailwind] to deliver on our Q3 [mandate].',
          vi: 'Bất chấp [lực cản] vĩ mô, [sức kéo] tự nhiên mạnh mẽ tạo cho ta [lực đẩy] rõ rệt để hoàn thành [nhiệm vụ] quý 3.',
        },
      ],
      pronunciation: [
        {
          sound: 'headwind /ˈhed.wɪnd/ · mandate /ˈmæn.deɪt/',
          ipa: '/ˈhed.wɪnd · ˈmæn.deɪt/',
          tip: { vi: 'Nhấn âm đầu ở cả "HEAD-wind", "TAIL-wind" và "MAN-date".', en: 'Stress the first syllable in "HEADwind", "TAILwind", and "MANdate".' },
          example: 'headwind · tailwind · traction · mandate',
        },
      ],
      audioLines: [
        'Executive vocabulary like "headwind," "tailwind," and "traction" compresses long market stories into seconds.',
        'When asked about momentum, lead with tangible traction before explaining external headwinds.',
        'Close every funding request by linking it back to your explicit leadership mandate.',
        'Ready for three 8-second boardroom prompts? Keep your tone composed and decisive.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây mỗi câu.', en: 'Complete all 3 Speed Drill prompts within 8 seconds each.' },
      ],
      voicePromptEn: 'Despite currency headwinds, enterprise traction remains a strong tailwind toward our profitability mandate.',
      voicePromptVi: 'Bất chấp lực cản tỷ giá, sức kéo ở phân khúc doanh nghiệp vẫn là lực đẩy mạnh hướng tới mục tiêu lợi nhuận.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Trình bày Chiến lược Quý 3 trước Ban Điều hành!', en: 'Day 7: Role-Play your Q3 Boardroom Strategy Pitch!' },
      speedDrill: [
        {
          id: 'w291-sd1',
          promptEn: 'The CEO interrupts: "Give me the bottom line on our mobile redesign in one breath." Respond in 8 seconds.',
          promptVi: 'CEO ngắt lời: "Cho tôi kết luận mấu chốt về đợt thiết kế lại bản di động trong một hơi." Trả lời trong 8 giây.',
          sampleAnswerEn: 'The bottom line is that fixing checkout friction cuts cart churn by 9% and pays back within two months.',
          sampleAnswerVi: 'Điểm mấu chốt là xử lý rào cản thanh toán giúp giảm 9% tỷ lệ bỏ giỏ hàng và hoàn vốn trong vòng hai tháng.',
          targetSeconds: 8,
        },
        {
          id: 'w291-sd2',
          promptEn: 'The CFO asks what happens if adoption slows down in Q3. Address downside risk and contingency.',
          promptVi: 'CFO hỏi điều gì xảy ra nếu tốc độ đón nhận chậm lại ở quý 3. Trả lời về rủi ro và phương án dự phòng.',
          sampleAnswerEn: 'Downside risk is capped at $30k, with an automated contingency to pause ad spend if weekly traction dips.',
          sampleAnswerVi: 'Rủi ro tối đa được khóa trần ở 30 nghìn đô, kèm phương án dự phòng tự động tạm dừng chi quảng cáo nếu sức kéo tuần giảm.',
          targetSeconds: 8,
        },
        {
          id: 'w291-sd3',
          promptEn: 'Summarize why your team should leverage an existing partner network instead of building in-house.',
          promptVi: 'Tóm tắt lý do nhóm nên tận dụng mạng lưới đối tác sẵn có thay vì tự xây từ đầu.',
          sampleAnswerEn: 'Leveraging partner channels acts as a catalyst for rapid scalability without adding fixed payroll headwinds.',
          sampleAnswerVi: 'Tận dụng kênh đối tác đóng vai trò chất xúc tác mở rộng nhanh mà không tăng thêm gánh nặng quỹ lương cố định.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week291-roleplay',
      title: { vi: 'Nhập vai: Trình bày Chiến lược Q3 trước Ban Điều hành', en: 'Role-Play: Boardroom Q3 Strategy Pitch' },
      subtitle: { vi: 'Đối thoại 6 lượt cùng Giám đốc Tài chính Victoria Chen', en: '6-turn boardroom pitch with CFO Victoria Chen' },
      goal: {
        vi: 'Tổng hợp toàn bộ kỹ năng B2→C1 Tuần 287–291: hedging tinh tế, dẫn chứng chuẩn xác, lập luận đa chiều, tránh ngụy biện và kể chuyện điều hành.',
        en: 'Integrate C1 hedging, evidence, multi-angle framing, fallacy awareness, and executive storytelling in a boardroom pitch.',
      },
      intro: {
        vi: 'Đây là buổi họp chốt ngân sách Quý 3 với CFO Victoria Chen. Hãy mở đầu bằng BLUF sắc nét, biến số liệu thành câu chuyện rõ ràng, ứng phó thẳng thắn câu hỏi rủi ro và xin phê duyệt hành động.',
        en: 'It is Q3 budget approval day with CFO Victoria Chen. Open with BLUF, frame the bottleneck story, handle risk questions candidly, and secure alignment.',
      },
      vocab: [
        { en: 'ratify', ipa: '/ˈræt̬.ə.faɪ/', vi: 'phê chuẩn chính thức (kế hoạch/ngân sách)', example: 'The board voted unanimously to ratify the phased expansion budget.', exampleVi: 'Hội đồng đã bỏ phiếu nhất trí phê chuẩn ngân sách mở rộng theo giai đoạn.' },
        { en: 'allocation', ipa: '/ˌæl.əˈkeɪ.ʃən/', vi: 'sự phân bổ (ngân sách, nguồn lực)', example: 'Smart capital allocation prioritizes bottlenecks with the fastest payback.', exampleVi: 'Phân bổ vốn thông minh ưu tiên các nút thắt hoàn vốn nhanh nhất.' },
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn đối sánh hiệu suất', example: 'We set a clear retention benchmark before unlocking phase-two funds.', exampleVi: 'Ta đặt mốc chuẩn giữ chân rõ ràng trước khi mở khóa vốn giai đoạn hai.' },
        { en: 'deliverable', ipa: '/dɪˈlɪv.ɚ.ə.bəl/', vi: 'sản phẩm/kết quả đầu ra cụ thể cam kết bàn giao', example: 'Every milestone carries a measurable deliverable and a named owner.', exampleVi: 'Mỗi cột mốc đều gắn với đầu ra đo đếm được và người chịu trách nhiệm cụ thể.' },
      ],
      patterns: [
        {
          en: 'Before asking the board to [ratify] this [allocation], we locked in clear [benchmarks] and weekly [deliverables].',
          vi: 'Trước khi đề nghị hội đồng [phê chuẩn] khoản [phân bổ] này, ta đã chốt sẵn các [mốc chuẩn] rõ ràng và [đầu ra] hàng tuần.',
        },
      ],
      pronunciation: [
        {
          sound: 'ratify /ˈræt̬.ə.faɪ/ · allocation /ˌæl.əˈkeɪ.ʃən/',
          ipa: '/ˈræt̬.ə.faɪ · ˌæl.əˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm đầu RAT trong "ratify" và CAY trong "allocation".', en: 'Stress RAT in "ratify" and CAY in "allocation".' },
          example: 'ratify · allocation · benchmark · deliverable',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Victoria', text: 'We have ten minutes before the board votes—give me the bottom line on your Q3 proposal.' },
        { speaker: 'B', speakerLabel: 'You', text: 'The bottom line is that a $60k allocation to automate onboarding cuts early churn and pays back in Q4.' },
        { speaker: 'A', speakerLabel: 'Victoria', text: 'That sounds promising, yet what complication makes this a strategic imperative right now?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Manual review created a four-day bottleneck; fixing it is a catalyst for scalable enterprise traction.' },
        { speaker: 'A', speakerLabel: 'Victoria', text: 'Candidly, I have reservations about downside risk if engineering slips. What is our contingency?' },
        { speaker: 'B', speakerLabel: 'You', text: 'Phase-two spend is contingent upon hitting a strict six-week benchmark, with single-team ownership on every deliverable.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành buổi thuyết trình 6 lượt cùng CFO Victoria Chen và tự đánh giá năng lực C1.', en: 'Complete the 6-turn boardroom pitch with CFO Victoria Chen and self-rate.' },
      ],
      voicePromptEn: 'Before you ratify this allocation, every deliverable carries named ownership and phase-two funds remain contingent upon our Q3 benchmark.',
      voicePromptVi: 'Trước khi chị phê chuẩn khoản phân bổ này, mọi đầu ra đều có người chịu trách nhiệm rõ và vốn giai đoạn hai tùy thuộc mốc chuẩn quý 3.',
      nextDayTeaser: { vi: 'Tuần 292: Kỹ năng Đàm phán Cấp cao & Quản trị Bất đồng Chiến lược!', en: 'Week 292: High-Stakes Negotiation & Managing Strategic Disagreement!' },
      rolePlay: {
        scenario: {
          vi: 'Thuyết trình xin phê duyệt ngân sách Quý 3 trước Giám đốc Tài chính Victoria Chen.',
          en: 'Pitching a Q3 strategic budget allocation to CFO Victoria Chen in the boardroom.',
        },
        partnerName: 'Victoria Chen (CFO)',
        learnerRole: 'Giám đốc Chiến lược Sản phẩm (Strategy Lead)',
        lines: [
          { speaker: 'partner', en: 'We’re tight on time today. Before we look at the appendix, what is the bottom line of your Q3 request?', vi: 'Hôm nay mình khá gấp thời gian. Trước khi xem phụ lục, điểm mấu chốt trong đề xuất quý 3 của bạn là gì?' },
          { speaker: 'learner', en: 'To distill it with clarity: a $60k allocation to fix onboarding cuts first-month churn and delivers actionable payback before year-end.', vi: 'Để chắt lọc sáng rõ nhất: phân bổ 60 nghìn đô sửa quy trình làm quen sẽ giảm tỷ lệ rời bỏ tháng đầu và hoàn vốn thực chất trước cuối năm.', hint: { vi: 'Dùng "distill", "clarity", "allocation", "churn".', en: 'Use "distill", "clarity", "allocation", and "churn".' } },
          { speaker: 'partner', en: 'Helpful framing. Still, why is this a strategic imperative now rather than waiting until next year?', vi: 'Đóng khung tốt đấy. Nhưng tại sao đây là nhiệm vụ chiến lược ngay lúc này mà không đợi sang năm?' },
          { speaker: 'learner', en: 'Because manual verification became a tangible bottleneck; removing it acts as a catalyst for scalable growth despite macro headwinds.', vi: 'Bởi vì khâu xác minh thủ công đã thành nút thắt rõ rệt; tháo gỡ nó đóng vai trò chất xúc tác cho tăng trưởng mở rộng bất chấp lực cản vĩ mô.', hint: { vi: 'Dùng "tangible", "bottleneck", "catalyst", "headwinds".', en: 'Use "tangible", "bottleneck", "catalyst", and "headwinds".' } },
          { speaker: 'partner', en: 'Fair enough—now speak candidly about downside risk. What happens if adoption lags our projection?', vi: 'Hợp lý—giờ hãy nói thẳng thắn về rủi ro tối đa. Điều gì xảy ra nếu tốc độ đón nhận chậm hơn dự phóng?' },
          { speaker: 'learner', en: 'Our downside risk is capped by a clear contingency: phase-two funding stays contingent upon hitting a strict six-week benchmark and deliverable.', vi: 'Rủi ro tối đa được khóa trần bằng phương án dự phòng rõ: vốn giai đoạn hai tùy thuộc việc đạt mốc chuẩn 6 tuần và đầu ra cụ thể.', hint: { vi: 'Dùng "downside risk", "contingency", "benchmark", "deliverable".', en: 'Use "downside risk", "contingency", "benchmark", and "deliverable".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w291-c1', label: { vi: 'Mở đầu BLUF & Khung Kim tự tháp', en: 'BLUF & Pyramid framing' }, description: { vi: 'Đưa kết luận lên đầu, dẫn mạch Situation–Complication–Resolution rõ ràng.', en: 'Led with bottom line and structured narrative cleanly.' }, maxPoints: 5 },
        { id: 'w291-c2', label: { vi: 'Kể chuyện dữ liệu & Quản trị rủi ro', en: 'Data storytelling & risk candor' }, description: { vi: 'Kết hợp mượt "bottleneck", "catalyst", "downside risk", "contingency".', en: 'Connected metrics to tangible stakes and candid contingencies.' }, maxPoints: 5 },
        { id: 'w291-c3', label: { vi: 'Phong thái Ban Giám đốc chuẩn C1', en: 'Boardroom executive poise' }, description: { vi: 'Phát biểu dứt khoát, cô đọng, không rườm rà khi bị CFO chất vấn.', en: 'Maintained crisp, authoritative composure under C-suite Q&A.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_287_TO_291: LessonDay[] = [
  ...WEEK_287,
  ...WEEK_288,
  ...WEEK_289,
  ...WEEK_290,
  ...WEEK_291,
];
