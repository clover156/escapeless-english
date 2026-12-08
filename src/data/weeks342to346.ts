import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_342 = buildWeekLessons({
  weekNumber: 342,
  level: 'Level B2→C1',
  weekTitleVi: 'Lịch sử hiện đại & Bài học cho thế giới hôm nay',
  weekTitleEn: 'Modern History & Lessons for Today',
  days: [
    {
      dayNumber: 1,
      slug: 'postwar-order-global-institutions',
      title: {
        vi: 'Trật tự hậu chiến & Nguồn gốc các thể chế toàn cầu',
        en: 'The Postwar Order & Global Institutions',
      },
      subtitle: {
        vi: 'geopolitics, multilateralism, sovereignty, reconstruction',
        en: 'Explain how post-1945 frameworks still shape modern diplomacy',
      },
      goal: {
        vi: 'Phân tích nguồn gốc và vai trò của các thể chế đa phương sau năm 1945 bằng vốn từ lịch sử – chính trị chuẩn C1.',
        en: 'Analyze why postwar multilateral institutions emerged and how they still anchor global politics at C1 level.',
      },
      intro: {
        vi: 'Nhiều quy tắc thương mại, luật quốc tế và liên minh ngày nay đều bắt nguồn từ nỗ lực tái thiết thế giới sau Thế chiến II. Tuần 342 mở đầu bằng ngôn ngữ chuẩn xác để bàn luận lịch sử hiện đại gắn với bối cảnh đương đại.',
        en: 'Modern trade norms, international law, and security alliances trace back to the reconstruction effort after 1945. Week 342 opens with C1 vocabulary for connecting modern history to contemporary global affairs.',
      },
      vocab: [
        {
          en: 'geopolitics',
          ipa: '/ˌdʒiː.oʊˈpɑː.lə.tɪks/',
          vi: 'địa chính trị (sự tác động của địa lý, tài nguyên lên chính trị quốc tế)',
          example: 'Shifting supply routes and energy corridors have reshaped twenty-first-century geopolitics.',
          exampleVi: 'Các tuyến cung ứng và hành lang năng lượng thay đổi đã định hình lại địa chính trị thế kỷ 21.',
        },
        {
          en: 'multilateralism',
          ipa: '/ˌmʌl.t̬iˈlæt̬.ɚ.əl.ɪ.zəm/',
          vi: 'chủ nghĩa đa phương (nhiều quốc gia cùng hợp tác giải quyết vấn đề chung)',
          example: 'Supporters argue that multilateralism remains essential for tackling cross-border climate risks.',
          exampleVi: 'Những người ủng hộ cho rằng chủ nghĩa đa phương vẫn thiết yếu để ứng phó rủi ro khí hậu xuyên biên giới.',
        },
        {
          en: 'sovereignty',
          ipa: '/ˈsɑːv.rən.ti/',
          vi: 'chủ quyền quốc gia, quyền tự quyết tối cao',
          example: 'Digital regulation often sparks friction between global tech standards and national sovereignty.',
          exampleVi: 'Quy định số thường tạo ra ma sát giữa chuẩn mực công nghệ toàn cầu và chủ quyền quốc gia.',
        },
        {
          en: 'reconstruction',
          ipa: '/ˌriː.kənˈstrʌk.ʃən/',
          vi: 'công cuộc tái thiết sau chiến tranh hoặc khủng hoảng',
          example: 'Postwar economic reconstruction succeeded largely because aid was paired with institutional reform.',
          exampleVi: 'Công cuộc tái thiết kinh tế hậu chiến thành công phần lớn nhờ viện trợ đi kèm cải cách thể chế.',
        },
      ],
      patterns: [
        {
          en: 'Forged during postwar [reconstruction], [multilateralism] constantly balances national [sovereignty] against shifting [geopolitics].',
          vi: 'Được hun đúc trong thời kỳ [tái thiết] hậu chiến, [chủ nghĩa đa phương] luôn phải cân bằng giữa [chủ quyền] quốc gia và biến động [địa chính trị].',
          note: {
            vi: 'Dùng để mở đầu bài phân tích lịch sử–chính trị cấp độ C1 rất súc tích.',
            en: 'A crisp C1 framing sentence for historical and international-relations commentary.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'sovereignty /ˈsɑːv.rən.ti/ · multilateralism /ˌmʌl.t̬iˈlæt̬.ɚ.əl.ɪ.zəm/',
          ipa: '/ˈsɑːv.rən.ti · ˌmʌl.t̬iˈlæt̬.ɚ.əl.ɪ.zəm/',
          tip: {
            vi: 'Đọc "sovereignty" là SOV-rən-tee (3 âm tiết gọn, chữ "g" câm); nhấn âm LAT trong "multilateralism".',
            en: 'Say "sovereignty" in 3 crisp syllables (SOV-rən-tee, silent "g"); stress LAT in "multilateralism".',
          },
          example: 'sovereignty · geopolitics · multilateralism',
        },
      ],
      audioLines: [
        'Out of the devastation of 1945 came an ambitious blueprint for global reconstruction.',
        'Architects of the postwar order bet on multilateralism to curb destructive rivalries.',
        'Yet tensions between collective rules and national sovereignty never truly disappeared.',
        'Understanding those founding compromises clarifies why today’s geopolitics feels both familiar and fragile.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý phát âm chuẩn từ "sovereignty" và thu âm 1 nhận định ngắn về giá trị của hợp tác đa phương hiện nay.',
          en: 'Listen to all 4 lines, nail the pronunciation of "sovereignty", and record one reflection on modern multilateral cooperation.',
        },
      ],
      voicePromptEn: 'Postwar reconstruction built multilateral institutions that still mediate between national sovereignty and global geopolitics.',
      voicePromptVi: 'Công cuộc tái thiết hậu chiến đã dựng nên các thể chế đa phương vẫn đang điều tiết giữa chủ quyền quốc gia và địa chính trị toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Chuyển dịch công nghiệp, Đô thị hóa & Bài kiểm tra nghe C1!',
        en: 'Day 2: Industrial shifts, social upheaval, and your Week 342 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'industrial-shifts-social-upheaval',
      title: {
        vi: 'Chuyển dịch công nghiệp & Biến động xã hội hiện đại',
        en: 'Industrial Shifts & Social Upheaval',
      },
      subtitle: {
        vi: 'urbanization, dislocation, precedent, catalyst',
        en: 'Listen for how past economic transitions mirror modern AI debates',
      },
      goal: {
        vi: 'Nghe hiểu cách các làn sóng công nghiệp trước đây làm xáo trộn thị trường lao động và hoàn thành 3 câu hỏi Listening Quiz.',
        en: 'Comprehend how past industrial transitions reshaped society and answer all 3 C1 listening questions.',
      },
      intro: {
        vi: 'Nỗi lo công nghệ thay thế việc làm không hề mới—từ máy dệt hơi nước đến dây chuyền tự động hóa, xã hội luôn trải qua giai đoạn chông chênh trước khi thích nghi. Hãy luyện nghe phân tích lịch sử hôm nay.',
        en: 'Anxiety over automation is hardly new. From mechanized looms to assembly lines, rapid transitions always caused upheaval before new norms emerged. Train your C1 listening ear on historical parallels.',
      },
      vocab: [
        {
          en: 'urbanization',
          ipa: '/ˌɜːr.bən.əˈzeɪ.ʃən/',
          vi: 'quá trình đô thị hóa',
          example: 'Rapid nineteenth-century urbanization outpaced housing supply and public sanitation.',
          exampleVi: 'Quá trình đô thị hóa nhanh chóng ở thế kỷ 19 đã vượt xa nguồn cung nhà ở và vệ sinh công cộng.',
        },
        {
          en: 'dislocation',
          ipa: '/ˌdɪs.loʊˈkeɪ.ʃən/',
          vi: 'sự xáo trộn sâu sắc (về việc làm, đời sống, cấu trúc xã hội)',
          example: 'Factory closures triggered severe economic dislocation across former manufacturing towns.',
          exampleVi: 'Việc đóng cửa nhà máy đã gây ra sự xáo trộn kinh tế nghiêm trọng khắp các thị trấn công nghiệp cũ.',
        },
        {
          en: 'precedent',
          ipa: '/ˈpres.ə.dənt/',
          vi: 'tiền lệ (sự kiện trước đó làm mẫu mực hoặc tham chiếu cho hiện tại)',
          example: 'History offers clear precedents for how societies eventually cushion technological shocks.',
          exampleVi: 'Lịch sử mang lại những tiền lệ rõ ràng về cách xã hội rốt cuộc giảm xóc trước các cú sốc công nghệ.',
        },
        {
          en: 'catalyst',
          ipa: '/ˈkæt̬.əl.ɪst/',
          vi: 'chất xúc tác (yếu tố thúc đẩy thay đổi diễn ra nhanh hơn)',
          example: 'The printing press served as a powerful catalyst for widespread literacy and civic debate.',
          exampleVi: 'Máy in đóng vai trò chất xúc tác mạnh mẽ cho phong trào biết chữ rộng rãi và tranh luận công dân.',
        },
      ],
      patterns: [
        {
          en: 'While industrialization acted as a [catalyst] for [urbanization], it also caused acute social [dislocation] with lasting [precedents].',
          vi: 'Trong khi công nghiệp hóa đóng vai trò [chất xúc tác] cho [đô thị hóa], nó cũng gây ra [xáo trộn] xã hội sâu sắc với nhiều [tiền lệ] lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'precedent /ˈpres.ə.dənt/ · catalyst /ˈkæt̬.əl.ɪst/',
          ipa: '/ˈpres.ə.dənt · ˈkæt̬.əl.ɪst/',
          tip: {
            vi: 'Phân biệt danh từ "precedent" (PRES-uh-dənt, nhấn âm 1) với tính từ "preceding" (pri-SEE-ding).',
            en: 'Distinguish noun "precedent" (PRES-uh-dənt, stress 1) from "preceding" (pri-SEE-ding).',
          },
          example: 'precedent · catalyst · dislocation',
        },
      ],
      audioLines: [
        'Every wave of mechanization promised prosperity, yet initially triggered painful labor dislocation.',
        'Accelerated urbanization crowded millions into cities long before labor protections existed.',
        'Eventually, public outrage acted as a catalyst for compulsory schooling and workplace safety laws.',
        'That historical precedent reminds policymakers today that innovation requires deliberate social buffers.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ đoạn phân tích, hoàn thành 3 câu Listening Quiz và tóm tắt thành tiếng bài học cho kỷ nguyên AI.',
          en: 'Listen carefully, complete the 3-item quiz, and summarize aloud what this precedent implies for the AI era.',
        },
      ],
      voicePromptEn: 'Industrialization was a catalyst for urbanization, yet its social dislocation set a clear precedent for safety nets.',
      voicePromptVi: 'Công nghiệp hóa là chất xúc tác cho đô thị hóa, nhưng sự xáo trộn xã hội của nó đã đặt tiền lệ rõ ràng cho lưới an sinh.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chiến tranh Lạnh, Răn đe hạt nhân & Các cuộc đối đầu ý thức hệ!',
        en: 'Day 3: Cold War dynamics, deterrence, and non-aligned diplomacy!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định lịch sử và chọn phương án diễn đạt chính xác nhất.',
          en: 'Listen to each historical statement and select the most accurate interpretation.',
        },
        items: [
          {
            id: 'w342-d2-q1',
            audioText: 'Every wave of mechanization promised prosperity, yet initially triggered painful labor dislocation.',
            question: {
              vi: 'Theo đoạn nghe, tác động ban đầu của các làn sóng cơ giới hóa là gì?',
              en: 'According to the clip, what was the initial effect of mechanization waves?',
            },
            options: [
              'Immediate wage equality for factory workers',
              'Painful disruption to existing jobs and livelihoods',
              'A rapid decline in city populations',
              'Complete elimination of manual labor overnight',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Painful labor dislocation" nghĩa là sự xáo trộn, mất ổn định nặng nề đối với việc làm hiện hữu.',
              en: '"Labor dislocation" refers to painful disruption to workers’ jobs and stability.',
            },
          },
          {
            id: 'w342-d2-q2',
            audioText: 'Eventually, public outrage acted as a catalyst for compulsory schooling and workplace safety laws.',
            question: {
              vi: 'Điều gì đã thúc đẩy sự ra đời của giáo dục bắt buộc và luật an toàn lao động?',
              en: 'What served as the catalyst for compulsory schooling and safety laws?',
            },
            options: [
              'Voluntary donations from railroad owners',
              'Widespread public anger and pressure',
              'Decreasing urban populations',
              'Foreign military intervention',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự phẫn nộ của công chúng (public outrage) đóng vai trò chất xúc tác thúc đẩy cải cách.',
              en: 'Public outrage functioned as the catalyst driving legislative reform.',
            },
          },
          {
            id: 'w342-d2-q3',
            audioText: 'That historical precedent reminds policymakers today that innovation requires deliberate social buffers.',
            question: {
              vi: 'Bài học cốt lõi dành cho nhà hoạch định chính sách hiện nay là gì?',
              en: 'What core lesson does this historical precedent offer modern policymakers?',
            },
            options: [
              'Technological progress should be banned temporarily',
              'Markets always self-correct without regulation',
              'Rapid innovation needs intentional policies to protect people',
              'Urban growth is no longer relevant to policy',
            ],
            correctIndex: 2,
            explanation: {
              vi: '"Deliberate social buffers" chỉ các chính sách an sinh có chủ đích để bảo vệ người dân khi công nghệ thay đổi nhanh.',
              en: 'Innovation needs intentional social buffers so workers are not left behind.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cold-war-ideological-rivalry',
      title: {
        vi: 'Chiến tranh Lạnh, Răn đe & Thế giới Không liên kết',
        en: 'Cold War Rivalry, Deterrence & Non-Alignment',
      },
      subtitle: {
        vi: 'ideological, containment, deterrence, non-aligned',
        en: 'Analyze bipolar tension and diplomatic balancing acts',
      },
      goal: {
        vi: 'Sử dụng chính xác các khái niệm Chiến tranh Lạnh để phân tích cạnh tranh nước lớn và chiến lược tự chủ của các quốc gia tầm trung.',
        en: 'Use Cold War terminology accurately to compare superpower rivalry with modern strategic autonomy.',
      },
      intro: {
        vi: 'Trong gần nửa thế kỷ, thế giới bị chia cắt bởi cuộc đối đầu ý thức hệ mà không bùng nổ thành chiến tranh trực diện giữa hai siêu cường. Hôm nay bạn học cách diễn đạt sắc sảo về răn đe và ngoại giao cân bằng.',
        en: 'For nearly half a century, rival superpowers competed fiercely without direct war—while many newly independent nations refused to pick a side. Today covers the vocabulary of deterrence and balancing.',
      },
      vocab: [
        {
          en: 'ideological',
          ipa: '/ˌaɪ.di.əˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc về hệ tư tưởng, ý thức hệ',
          example: 'Beneath trade disputes often lie deeper ideological disagreements about governance.',
          exampleVi: 'Bên dưới các tranh chấp thương mại thường ẩn chứa bất đồng sâu xa về hệ tư tưởng quản trị.',
        },
        {
          en: 'containment',
          ipa: '/kənˈteɪn.mənt/',
          vi: 'chính sách kiềm chế (ngăn không cho đối thủ mở rộng ảnh hưởng)',
          example: 'Strategists debated whether containment prevented escalation or prolonged regional standoffs.',
          exampleVi: 'Các chiến lược gia tranh luận liệu chính sách kiềm chế giúp ngăn leo thang hay kéo dài thế đối đầu khu vực.',
        },
        {
          en: 'deterrence',
          ipa: '/dɪˈtɜːr.əns/',
          vi: 'sự răn đe (khiến đối phương chùn bước vì cái giá phải trả quá cao)',
          example: 'Credible deterrence relies on clear communication as much as defensive capability.',
          exampleVi: 'Sự răn đe đáng tin cậy phụ thuộc vào thông điệp rõ ràng không kém gì năng lực phòng thủ.',
        },
        {
          en: 'non-aligned',
          ipa: '/ˌnɑːn.əˈlaɪnd/',
          vi: 'không liên kết (giữ thế độc lập, không ngả hẳn về khối quân sự nào)',
          example: 'Several non-aligned nations sought diplomatic space to trade with both rival blocs.',
          exampleVi: 'Nhiều quốc gia không liên kết tìm kiếm không gian ngoại giao để giao thương với cả hai khối đối địch.',
        },
      ],
      patterns: [
        {
          en: 'While superpowers pursued [containment] and [deterrence], [non-aligned] states resisted [ideological] polarization to protect their autonomy.',
          vi: 'Trong khi các siêu cường theo đuổi [kiềm chế] và [răn đe], các nước [không liên kết] tránh sự phân cực [ý thức hệ] để bảo vệ quyền tự chủ.',
        },
      ],
      pronunciation: [
        {
          sound: 'ideological /ˌaɪ.di.əˈlɑː.dʒɪ.kəl/ · deterrence /dɪˈtɜːr.əns/',
          ipa: '/ˌaɪ.di.əˈlɑː.dʒɪ.kəl · dɪˈtɜːr.əns/',
          tip: {
            vi: 'Nhấn âm LODGE trong "ideological" và âm TER trong "deterrence".',
            en: 'Stress LODGE in "ideological" and TER in "deterrence".',
          },
          example: 'ideological · containment · deterrence',
        },
      ],
      audioLines: [
        'Cold War strategy rested on a fragile paradox: mutual deterrence meant total war was unthinkable.',
        'Yet ideological competition spilled outward through proxy conflicts and fierce diplomatic containment.',
        'Refusing to be boxed in, dozens of newly independent nations championed a non-aligned path.',
        'Their balancing strategy still resonates whenever middle powers navigate rivalry between major blocs.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng lời của bạn sự khác biệt giữa "containment" và "non-aligned diplomacy".',
          en: 'Listen and explain aloud in your own words how non-aligned diplomacy differs from containment.',
        },
      ],
      voicePromptEn: 'When ideological rivalry intensifies, credible deterrence and non-aligned diplomacy shape how middle powers preserve autonomy.',
      voicePromptVi: 'Khi cạnh tranh ý thức hệ gia tăng, răn đe đáng tin và ngoại giao không liên kết định hình cách các nước tầm trung giữ quyền tự chủ.',
      nextDayTeaser: {
        vi: 'Ngày 4: Phi thực dân hóa, Quyền tự quyết & Hòa giải lịch sử!',
        en: 'Day 4: Decolonization, self-determination, and historical reconciliation!',
      },
    },
    {
      dayNumber: 4,
      slug: 'decolonization-postcolonial-identity',
      title: {
        vi: 'Phi thực dân hóa & Kiến tạo bản sắc quốc gia',
        en: 'Decolonization & Postcolonial Nation-Building',
      },
      subtitle: {
        vi: 'decolonization, self-determination, legacy, reconciliation',
        en: 'Discuss independence movements and reckoning with historical legacies',
      },
      goal: {
        vi: 'Trình bày mạch lạc tiến trình giành độc lập thế kỷ 20 và bài toán đối diện di sản lịch sử một cách khách quan, nhân văn.',
        en: 'Discuss twentieth-century independence movements and historical reconciliation with nuance and sensitivity.',
      },
      intro: {
        vi: 'Nửa sau thế kỷ 20 chứng kiến bản đồ thế giới thay đổi tận gốc khi hàng loạt quốc gia giành độc lập. Ngày 4 cung cấp ngôn ngữ trang trọng để bàn về di sản thuộc địa, quyền tự quyết và hòa giải.',
        en: 'The mid-twentieth century redrew the world map as nations claimed independence. Day 4 gives you measured C1 language for discussing self-determination, complex legacies, and reconciliation.',
      },
      vocab: [
        {
          en: 'decolonization',
          ipa: '/diːˌkɑː.lə.nəˈzeɪ.ʃən/',
          vi: 'quá trình phi thực dân hóa (thoát khỏi ách cai trị thuộc địa)',
          example: 'Waves of decolonization across Asia and Africa transformed the membership of the United Nations.',
          exampleVi: 'Các làn sóng phi thực dân hóa ở châu Á và châu Phi đã làm thay đổi diện mạo thành viên Liên Hợp Quốc.',
        },
        {
          en: 'self-determination',
          ipa: '/ˌself.dɪˌtɜːr.mɪˈneɪ.ʃən/',
          vi: 'quyền tự quyết của dân tộc hoặc cộng đồng',
          example: 'The principle of self-determination inspired generations of civic and independence leaders.',
          exampleVi: 'Nguyên tắc quyền tự quyết đã truyền cảm hứng cho nhiều thế hệ lãnh đạo độc lập và công dân.',
        },
        {
          en: 'legacy',
          ipa: '/ˈleɡ.ə.si/',
          vi: 'di sản, hệ quả để lại từ quá khứ',
          example: 'Arbitrary colonial borders left an enduring legacy of linguistic and administrative tension.',
          exampleVi: 'Những đường biên giới thời thuộc địa áp đặt đã để lại di sản dai dẳng về căng thẳng ngôn ngữ và hành chính.',
        },
        {
          en: 'reconciliation',
          ipa: '/ˌrek.ən.sɪl.iˈeɪ.ʃən/',
          vi: 'sự hòa giải, hàn gắn sau xung đột hoặc bất công lịch sử',
          example: 'Truth commissions showed that lasting reconciliation begins with acknowledging documented harm.',
          exampleVi: 'Các ủy ban sự thật cho thấy hòa giải bền vững bắt đầu từ việc thừa nhận những tổn thương có thật.',
        },
      ],
      patterns: [
        {
          en: 'Even after [decolonization] secured [self-determination], confronting a painful [legacy] remains vital for genuine [reconciliation].',
          vi: 'Ngay cả sau khi [phi thực dân hóa] giành được [quyền tự quyết], việc đối diện [di sản] đau thương vẫn thiết yếu cho [hòa giải] thực chất.',
        },
      ],
      pronunciation: [
        {
          sound: 'decolonization /diːˌkɑː.lə.nəˈzeɪ.ʃən/ · reconciliation /ˌrek.ən.sɪl.iˈeɪ.ʃən/',
          ipa: '/diːˌkɑː.lə.nəˈzeɪ.ʃən · ˌrek.ən.sɪl.iˈeɪ.ʃən/',
          tip: {
            vi: 'Cả hai danh từ đuôi "-ation" đều nhấn trọng âm ngay trước "-tion": ZAY-shən và AY-shən.',
            en: 'Both "-ation" nouns stress the syllable right before "-tion": ZAY-shən and AY-shən.',
          },
          example: 'decolonization · self-determination · reconciliation',
        },
      ],
      audioLines: [
        'Mid-century decolonization was driven by an unstoppable demand for political self-determination.',
        'Yet independence day was only the starting line; new nations inherited uneven infrastructure and fragile borders.',
        'Examining that complex legacy honestly helps citizens separate structural problems from cultural pride.',
        'Across former divides, historical reconciliation grows stronger when facts are faced without denial.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và ghi âm 2 câu phân tích vì sao hòa giải lịch sử cần sự trung thực trước dữ kiện.',
          en: 'Listen and record 2 sentences explaining why historical reconciliation depends on honest confrontation with facts.',
        },
      ],
      voicePromptEn: 'While decolonization fulfilled self-determination, confronting its complex legacy is essential for lasting reconciliation.',
      voicePromptVi: 'Trong khi phi thực dân hóa thực thi quyền tự quyết, việc đối diện di sản phức tạp của nó là thiết yếu cho hòa giải bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 5: Phép loại suy lịch sử — Dùng quá khứ soi chiếu hiện tại mà không sa vào ngụy biện!',
        en: 'Day 5: Historical analogies—learning from the past without misapplying it!',
      },
    },
    {
      dayNumber: 5,
      slug: 'historical-analogies-present-caution',
      title: {
        vi: 'Phép loại suy lịch sử & Tư duy phản biện trước hiện tại',
        en: 'Historical Analogies & Analytical Caution',
      },
      subtitle: {
        vi: 'historical analogy, anachronism, trajectory, reckoning',
        en: 'Apply lessons from the past without oversimplifying today',
      },
      goal: {
        vi: 'Đánh giá ưu–nhược điểm của việc so sánh sự kiện hiện tại với quá khứ (historical analogy) và tránh lỗi gán ghép thời đại (anachronism).',
        en: 'Evaluate the strengths and limits of historical analogies while avoiding anachronistic judgments.',
      },
      intro: {
        vi: 'Mark Twain từng được gán câu nói: "Lịch sử không lặp lại, nhưng nó thường vần điệu." Tuy nhiên, lấy một sự kiện năm 1929 hay 1962 áp cứng vào hiện tại rất dễ dẫn tới sai lầm. Ngày 5 rèn độ sắc sảo C1 khi tổng hợp lịch sử.',
        en: 'History may rhyme, yet no two eras are identical. Applying a 1930s or 1970s analogy carelessly can distort modern choices. Day 5 sharpens your C1 precision for historical reasoning.',
      },
      vocab: [
        {
          en: 'historical analogy',
          ipa: '/hɪˈstɔːr.ɪ.kəl əˈnæl.ə.dʒi/',
          vi: 'phép loại suy lịch sử (so sánh tình huống hiện tại với một tiền lệ quá khứ)',
          example: 'Every historical analogy illuminates certain patterns while obscuring uniquely modern variables.',
          exampleVi: 'Mỗi phép loại suy lịch sử đều soi sáng một vài quy luật nhưng lại dễ che mờ những biến số đặc thù hiện đại.',
        },
        {
          en: 'anachronism',
          ipa: '/əˈnæk.rə.nɪ.zəm/',
          vi: 'lỗi sai niên đại, gán ghép chuẩn mực thời nay cho thời xưa',
          example: 'Judging ancient city-states strictly by modern electoral norms risks falling into anachronism.',
          exampleVi: 'Đánh giá các thành bang cổ đại thuần túy theo chuẩn bầu cử hiện đại dễ rơi vào lỗi gán ghép thời đại.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo, chiều hướng phát triển dài hạn',
          example: 'Demographic shifts quietly alter a nation’s economic trajectory over decades.',
          exampleVi: 'Sự dịch chuyển nhân khẩu học âm thầm thay đổi quỹ đạo kinh tế của một quốc gia qua nhiều thập kỷ.',
        },
        {
          en: 'reckoning',
          ipa: '/ˈrek.ən.ɪŋ/',
          vi: 'thời khắc đối diện sự thật và trả giá/tính sổ hệ quả dài hạn',
          example: 'Ignoring deferred maintenance inevitably leads to an infrastructural reckoning.',
          exampleVi: 'Phớt lờ việc bảo trì bị trì hoãn chắc chắn dẫn đến thời khắc đối mặt hệ quả hạ tầng.',
        },
      ],
      patterns: [
        {
          en: 'While a [historical analogy] can clarify long-term [trajectories], we must guard against [anachronism] before any moral [reckoning].',
          vi: 'Dù [phép loại suy lịch sử] giúp làm rõ [quỹ đạo] dài hạn, ta cần tránh [gán ghép thời đại] trước khi đưa ra [phán xét] đạo đức.',
        },
      ],
      pronunciation: [
        {
          sound: 'anachronism /əˈnæk.rə.nɪ.zəm/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/əˈnæk.rə.nɪ.zəm · trəˈdʒek.tɚ.i/',
          tip: {
            vi: 'Nhấn âm NAK trong "anachronism" (uh-NAK-ruh-niz-əm) và JEC trong "trajectory".',
            en: 'Stress NAK in "anachronism" (uh-NAK-ruh-niz-əm) and JEC in "trajectory".',
          },
          example: 'anachronism · analogy · trajectory',
        },
      ],
      audioLines: [
        'Decision-makers love reaching for a tidy historical analogy when an unfamiliar crisis erupts.',
        'Comparing parallels helps reveal long-term trajectories that daily news cycles often hide.',
        'Yet sloppy parallels invite anachronism—assuming past actors shared today’s tools, motives, or constraints.',
        'Wise readers treat history as a compass for perspective, not a crystal ball predicting exact outcomes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về 1 bài học lịch sử bạn thấy hữu ích nhưng không nên áp dụng máy móc.',
          en: 'Listen to the synthesis and record a 1-minute talk on one historical lesson worth adapting carefully.',
        },
      ],
      voicePromptEn: 'A careful historical analogy illuminates long-term trajectories, provided we avoid anachronism and oversimplification.',
      voicePromptVi: 'Một phép loại suy lịch sử thận trọng giúp soi rõ quỹ đạo dài hạn, miễn là ta tránh gán ghép thời đại và đơn giản hóa quá mức.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Phân tích dòng chảy lịch sử hiện đại!',
        en: 'Day 6: 8-second Speed Drill on modern history and today’s world!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week342-modern-history-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phân tích Lịch sử & Hiện tại',
        en: 'Speed Drill: Modern History in Today’s World',
      },
      subtitle: {
        vi: 'watershed, pendulum swing, unintended consequence, retrospect',
        en: 'Deliver crisp 8-second C1 historical evaluations',
      },
      goal: {
        vi: 'Phản xạ nói trong 8 giây với lập luận lịch sử chặt chẽ về bước ngoặt, hệ quả ngoài dự tính và góc nhìn hồi cố.',
        en: 'Respond in 8 seconds using sharp C1 vocabulary for turning points and historical lessons.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 342! Bạn chỉ có 8 giây để trả lời mỗi câu hỏi hóc búa về cách lịch sử cận – hiện đại soi chiếu thế giới hôm nay.',
        en: 'Time for Week 342 Speed Drill! Answer each C1 history prompt within 8 seconds, linking past turning points to modern policy.',
      },
      vocab: [
        {
          en: 'watershed',
          ipa: '/ˈwɑː.t̬ɚ.ʃed/',
          vi: 'bước ngoặt lịch sử phân chia hai thời kỳ rõ rệt',
          example: 'The 1989 fall of the Berlin Wall marked a geopolitical watershed for Europe.',
          exampleVi: 'Sự kiện Bức tường Berlin sụp đổ năm 1989 đánh dấu một bước ngoặt địa chính trị cho châu Âu.',
        },
        {
          en: 'pendulum swing',
          ipa: '/ˈpen.dʒə.ləm swɪŋ/',
          vi: 'sự dao động qua lại giữa hai thái cực theo chu kỳ lịch sử',
          example: 'Economic policy often experiences a pendulum swing between deregulation and tighter oversight.',
          exampleVi: 'Chính sách kinh tế thường trải qua sự dao động con lắc giữa nới lỏng và siết chặt giám sát.',
        },
        {
          en: 'unintended consequence',
          ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɑːn.sə.kwens/',
          vi: 'hệ quả ngoài dự tính (kết quả bất ngờ phát sinh từ một quyết sách)',
          example: 'Well-meaning subsidies sometimes generate unintended consequences in local housing markets.',
          exampleVi: 'Các khoản trợ cấp thiện chí đôi khi tạo ra hệ quả ngoài dự tính trên thị trường nhà ở địa phương.',
        },
        {
          en: 'in retrospect',
          ipa: '/ɪn ˈret.rə.spekt/',
          vi: 'nhìn lại, xét theo góc nhìn hồi cố sau khi sự việc đã qua',
          example: 'In retrospect, underinvesting in grid resilience left regions vulnerable to extreme weather.',
          exampleVi: 'Nhìn lại thì việc đầu tư thiếu hụt cho độ bền lưới điện đã khiến nhiều vùng dễ tổn thương trước thời tiết cực đoan.',
        },
      ],
      patterns: [
        {
          en: '[In retrospect], that [watershed] reform triggered a [pendulum swing] alongside several [unintended consequences].',
          vi: '[Nhìn lại thì], cuộc cải cách [mang tính bước ngoặt] đó đã kích hoạt một [cú lắc con lắc] cùng nhiều [hệ quả ngoài dự tính].',
        },
      ],
      pronunciation: [
        {
          sound: 'watershed /ˈwɑː.t̬ɚ.ʃed/ · retrospect /ˈret.rə.spekt/',
          ipa: '/ˈwɑː.t̬ɚ.ʃed · ˈret.rə.spekt/',
          tip: {
            vi: 'Giữ âm đầu /ˈwɑː/ trong "watershed" và bật đủ cụm phụ âm cuối /kt/ trong "retrospect".',
            en: 'Keep /ˈwɑː/ clear in "watershed" and release the final /kt/ cluster in "retrospect".',
          },
          example: 'watershed · retrospect · consequence',
        },
      ],
      audioLines: [
        'History rarely moves in a straight line; it shifts through watersheds and periodic pendulum swings.',
        'What looks decisive in the moment often reveals surprising unintended consequences decades later.',
        'Viewing crises in retrospect builds humility without paralyzing present action.',
        'Practice condensing complex historical lessons into one sharp, 8-second takeaway.',
      ],
      missionSteps: [
        {
          vi: 'Chạy cả 3 câu Speed Drill trong 8 giây/câu, dùng ít nhất 2 từ vựng mục tiêu mỗi lần trả lời.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each using at least 2 target chunks.',
        },
      ],
      voicePromptEn: 'In retrospect, every historical watershed teaches us to anticipate unintended consequences and pendulum swings.',
      voicePromptVi: 'Nhìn lại thì mọi bước ngoặt lịch sử đều dạy ta lường trước các hệ quả ngoài dự tính và sự dao động chu kỳ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Bàn tròn Lịch sử & Chính sách công cùng Giáo sư Marcus Chen!',
        en: 'Day 7: Role-Play a History & Policy Roundtable with Professor Marcus Chen!',
      },
      speedDrill: [
        {
          id: 'w342-sd1',
          promptEn: 'Why do historians warn against relying too literally on a single historical analogy when facing a modern crisis?',
          promptVi: 'Vì sao các nhà sử học cảnh báo không nên dựa quá cứng nhắc vào một phép loại suy lịch sử duy nhất khi gặp khủng hoảng hiện nay?',
          sampleAnswerEn: 'Because every historical analogy risks anachronism and overlooks unique modern variables or unintended consequences.',
          sampleAnswerVi: 'Vì mọi phép loại suy lịch sử đều tiềm ẩn nguy cơ gán ghép thời đại và bỏ sót biến số hiện đại hoặc hệ quả ngoài dự tính.',
          targetSeconds: 8,
        },
        {
          id: 'w342-sd2',
          promptEn: 'What does nineteenth-century industrial dislocation teach governments about rapid AI adoption today?',
          promptVi: 'Sự xáo trộn công nghiệp thế kỷ 19 dạy chính phủ điều gì về việc ứng dụng AI nhanh chóng hiện nay?',
          sampleAnswerEn: 'It sets a clear precedent that technological catalysts require deliberate social buffers and retraining before unrest grows.',
          sampleAnswerVi: 'Nó đặt tiền lệ rõ rằng chất xúc tác công nghệ đòi hỏi lưới an sinh và đào tạo lại có chủ đích trước khi bất ổn lan rộng.',
          targetSeconds: 8,
        },
        {
          id: 'w342-sd3',
          promptEn: 'Why do many middle powers value strategic autonomy rather than rigid ideological alignment?',
          promptVi: 'Vì sao nhiều quốc gia tầm trung coi trọng quyền tự chủ chiến lược thay vì liên kết ý thức hệ cứng nhắc?',
          sampleAnswerEn: 'Drawing on non-aligned precedents, they want flexibility to protect sovereignty amid shifting geopolitics.',
          sampleAnswerVi: 'Rút kinh nghiệm từ tiền lệ không liên kết, họ muốn giữ sự linh hoạt để bảo vệ chủ quyền giữa địa chính trị biến động.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week342-historical-roundtable-roleplay',
      title: {
        vi: 'Nhập vai: Bàn tròn Lịch sử & Chính sách công',
        en: 'Role-Play: History & Public Policy Roundtable',
      },
      subtitle: {
        vi: 'historiography, revisionism, nuanced, foresight',
        en: '6-turn C1 seminar dialogue with Professor Marcus Chen',
      },
      goal: {
        vi: 'Vận dụng tổng hợp từ vựng Tuần 342 trong buổi tọa đàm bàn tròn với Giáo sư Sử học Marcus Chen.',
        en: 'Synthesize Week 342 historical concepts fluently in a 6-turn roundtable with Professor Marcus Chen.',
      },
      intro: {
        vi: 'Bạn là khách mời tham gia tọa đàm đại học về chủ đề "Lịch sử hiện đại có dạy được gì cho thế kỷ 21?". Hãy trao đổi 6 lượt cùng Giáo sư Marcus Chen với góc nhìn cân bằng, giàu tính lịch sử.',
        en: 'You are a guest speaker at a university policy roundtable moderated by Historian Marcus Chen. Engage across 6 turns with balanced, evidence-minded C1 insight.',
      },
      vocab: [
        {
          en: 'historiography',
          ipa: '/hɪˌstɔːr.iˈɑː.ɡrə.fi/',
          vi: 'sử học luận (cách lịch sử được nghiên cứu, diễn giải và viết lại qua các thời kỳ)',
          example: 'Modern historiography places greater weight on everyday citizens’ diaries alongside treaties.',
          exampleVi: 'Sử học luận hiện đại coi trọng nhật ký của người dân thường song hành cùng các hiệp ước.',
        },
        {
          en: 'revisionism',
          ipa: '/rɪˈvɪʒ.ə.nɪ.zəm/',
          vi: 'chủ nghĩa xét lại lịch sử (việc xem xét lại diễn giải cũ dựa trên tư liệu hoặc góc nhìn mới)',
          example: 'Evidence-based revisionism corrects myths, whereas ideological distortion erases inconvenient facts.',
          exampleVi: 'Việc xem xét lại lịch sử dựa trên bằng chứng giúp sửa sai huyền thoại, còn bóp méo theo ý thức hệ lại xóa bỏ sự thật bất lợi.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'giàu sắc thái, tinh tế, nhìn đa chiều không trắng–đen',
          example: 'A nuanced reading of the postwar era credits both diplomatic vision and local grassroots agency.',
          exampleVi: 'Cách đọc giàu sắc thái về thời hậu chiến ghi nhận cả tầm nhìn ngoại giao lẫn vai trò cộng đồng địa phương.',
        },
        {
          en: 'foresight',
          ipa: '/ˈfɔːr.saɪt/',
          vi: 'tầm nhìn xa trông rộng, khả năng dự liệu trước',
          example: 'Studying past institutional failures equips leaders with sharper strategic foresight.',
          exampleVi: 'Nghiên cứu những thất bại thể chế trong quá khứ trang bị cho lãnh đạo tầm nhìn chiến lược sắc bén hơn.',
        },
      ],
      patterns: [
        {
          en: 'A [nuanced] [historiography] avoids simplistic heroes and villains, turning hindsight into practical [foresight].',
          vi: 'Một nền [sử học luận] [giàu sắc thái] tránh lối kể anh hùng–phản diện đơn giản, biến góc nhìn hồi cố thành [tầm nhìn dự liệu] thực tiễn.',
        },
      ],
      pronunciation: [
        {
          sound: 'historiography /hɪˌstɔːr.iˈɑː.ɡrə.fi/ · nuanced /ˈnuː.ɑːnst/',
          ipa: '/hɪˌstɔːr.iˈɑː.ɡrə.fi · ˈnuː.ɑːnst/',
          tip: {
            vi: 'Nhấn âm OG trong "historiography" (-OG-ruh-fee); đọc "nuanced" 2 âm tiết gọn NOO-ahnst.',
            en: 'Stress OG in "historiography" (-OG-ruh-fee); pronounce "nuanced" crisply as NOO-ahnst.',
          },
          example: 'historiography · nuanced · foresight',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Prof. Marcus Chen',
          text: 'Welcome to our roundtable. Do postwar institutions still hold up amid today’s shifting geopolitics?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'They remain vital anchors for multilateralism, though they must adapt to new sovereignty concerns.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Marcus Chen',
          text: 'Agreed. And when commentators invoke nineteenth-century industrial dislocation for AI, is that analogy fair?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It is a helpful precedent for needing social buffers, provided we avoid anachronism about today’s speed.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Marcus Chen',
          text: 'Well put. Finally, how do we cultivate a nuanced historiography without distorting the record?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'By welcoming evidence-led revisionism, facing legacy harms honestly, and turning retrospect into foresight.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Giáo sư Marcus Chen và tự chấm điểm phát âm, lập luận C1.',
          en: 'Complete the 6-turn roundtable with Professor Marcus Chen and review your C1 rubric.',
        },
      ],
      voicePromptEn: 'A nuanced historiography balances historical analogy with foresight while confronting complex legacies honestly.',
      voicePromptVi: 'Sử học luận giàu sắc thái cân bằng giữa phép loại suy lịch sử và tầm nhìn dự liệu, đồng thời đối diện trung thực với các di sản phức tạp.',
      nextDayTeaser: {
        vi: 'Tuần 343: Triết học thực hành — Chủ nghĩa Khắc kỷ & Nghệ thuật sống hạnh phúc!',
        en: 'Week 343: Practical Philosophy — Stoicism & Well-Being!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm Bàn tròn Lịch sử & Chính sách công do Giáo sư Marcus Chen điều phối.',
          en: 'University History & Public Policy Roundtable moderated by Professor Marcus Chen.',
        },
        partnerName: 'Prof. Marcus Chen',
        learnerRole: 'Diễn giả Khách mời (Policy & History Fellow)',
        lines: [
          {
            speaker: 'partner',
            en: 'Glad you could join our roundtable! Looking at the postwar order, are multilateral institutions still relevant in an era of sharper geopolitics?',
            vi: 'Rất vui bạn tham gia bàn tròn! Nhìn vào trật tự hậu chiến, các thể chế đa phương còn phù hợp trong kỷ nguyên địa chính trị gay gắt hiện nay không?',
          },
          {
            speaker: 'learner',
            en: 'Definitely—multilateralism still prevents zero-sum escalation, though reconstruction frameworks must evolve to respect modern sovereignty.',
            vi: 'Chắc chắn rồi—chủ nghĩa đa phương vẫn giúp ngăn leo thang được-mất, dù các khung tái thiết cần tiến hóa để tôn trọng chủ quyền hiện đại.',
            hint: {
              vi: 'Dùng "multilateralism", "reconstruction", và "sovereignty".',
              en: 'Use "multilateralism", "reconstruction", and "sovereignty".',
            },
          },
          {
            speaker: 'partner',
            en: 'That is a balanced take. Many pundits compare AI disruption to nineteenth-century industrial dislocation—how far does that historical analogy hold?',
            vi: 'Góc nhìn rất cân bằng. Nhiều nhà bình luận ví tác động của AI với sự xáo trộn công nghiệp thế kỷ 19—phép loại suy lịch sử đó đúng đến đâu?',
          },
          {
            speaker: 'learner',
            en: 'It offers a useful precedent showing innovation needs social buffers, yet we must avoid anachronism because digital speed creates distinct unintended consequences.',
            vi: 'Nó cho ta tiền lệ hữu ích rằng đổi mới cần lưới an sinh, nhưng ta phải tránh gán ghép thời đại vì tốc độ số tạo ra những hệ quả ngoài dự tính khác biệt.',
            hint: {
              vi: 'Nhắc tới "precedent", "anachronism", và "unintended consequences".',
              en: 'Include "precedent", "anachronism", and "unintended consequences".',
            },
          },
          {
            speaker: 'partner',
            en: 'And when nations revisit sensitive chapters like decolonization, how can public debate stay constructive rather than divisive?',
            vi: 'Và khi các quốc gia nhìn lại những chương nhạy cảm như phi thực dân hóa, tranh luận công chúng làm sao để mang tính xây dựng thay vì chia rẽ?',
          },
          {
            speaker: 'learner',
            en: 'Through nuanced historiography—facing complex legacies honestly, welcoming evidence-based revisionism, and treating reconciliation as shared foresight.',
            vi: 'Thông qua sử học luận giàu sắc thái—đối diện trung thực với di sản phức tạp, đón nhận việc xét lại dựa trên bằng chứng và coi hòa giải là tầm nhìn chung cho tương lai.',
            hint: {
              vi: 'Dùng "nuanced", "historiography", "legacies", "reconciliation", và "foresight".',
              en: 'Use "nuanced", "historiography", "legacies", "reconciliation", and "foresight".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w342-c1',
          label: { vi: 'Vốn từ lịch sử – chính trị C1', en: 'C1 historical & policy lexis' },
          description: { vi: 'Dùng chính xác "multilateralism", "sovereignty", "precedent", "anachronism", "historiography".', en: 'Deployed target historical and policy terms accurately in context.' },
          maxPoints: 5,
        },
        {
          id: 'w342-c2',
          label: { vi: 'Lập luận cân bằng & sắc thái', en: 'Balanced, nuanced reasoning' },
          description: { vi: 'Soi chiếu quá khứ với hiện tại tinh tế, không gán ghép đơn giản.', en: 'Connected past parallels to modern realities without oversimplifying.' },
          maxPoints: 5,
        },
        {
          id: 'w342-c3',
          label: { vi: 'Ngữ điệu học thuật tự nhiên', en: 'Confident seminar delivery' },
          description: { vi: 'Trọng âm chuẩn trên các từ đa âm tiết và nhịp nói điềm tĩnh, mạch lạc.', en: 'Clear stress on multisyllabic terms with measured academic pacing.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_343 = buildWeekLessons({
  weekNumber: 343,
  level: 'Level B2→C1',
  weekTitleVi: 'Triết học thực hành: Chủ nghĩa khắc kỷ & Hạnh phúc',
  weekTitleEn: 'Practical Philosophy: Stoicism & Well-Being',
  days: [
    {
      dayNumber: 1,
      slug: 'stoic-dichotomy-of-control',
      title: {
        vi: 'Lưỡng phân kiểm soát trong Chủ nghĩa Khắc kỷ',
        en: 'The Stoic Dichotomy of Control',
      },
      subtitle: {
        vi: 'dichotomy, equanimity, agency, stoic',
        en: 'Separate external events from your deliberate response',
      },
      goal: {
        vi: 'Diễn giải rành mạch nguyên lý "những gì trong tầm kiểm soát và ngoài tầm kiểm soát" của triết học Khắc kỷ ở trình độ C1.',
        en: 'Articulate Epictetus’s dichotomy of control and personal agency with crisp C1 clarity.',
      },
      intro: {
        vi: 'Chủ nghĩa Khắc kỷ (Stoicism) không phải là kìm nén cảm xúc lạnh lùng, mà là triết lý thực hành giúp ta đặt năng lượng đúng chỗ. Tuần 343 khởi đầu bằng công cụ kinh điển: lưỡng phân kiểm soát.',
        en: 'Stoicism is not cold emotional suppression; it is a practical philosophy for directing energy wisely. Week 343 begins with its foundational tool: distinguishing what is up to us from what is not.',
      },
      vocab: [
        {
          en: 'dichotomy',
          ipa: '/daɪˈkɑː.t̬ə.mi/',
          vi: 'sự phân đôi rạch ròi thành hai mặt đối lập hoặc tách biệt',
          example: 'Stoic thinkers begin with a strict dichotomy between our intentions and external outcomes.',
          exampleVi: 'Các triết gia Khắc kỷ bắt đầu bằng sự phân đôi rạch ròi giữa ý định của ta và kết quả bên ngoài.',
        },
        {
          en: 'equanimity',
          ipa: '/ˌek.wəˈnɪm.ə.t̬i/',
          vi: 'sự điềm tĩnh quân bình nội tâm giữa biến cố',
          example: 'Practicing equanimity helps surgeons stay steady when complications arise mid-operation.',
          exampleVi: 'Rèn luyện sự quân bình nội tâm giúp bác sĩ phẫu thuật giữ vững tay khi biến chứng xảy ra.',
        },
        {
          en: 'agency',
          ipa: '/ˈeɪ.dʒən.si/',
          vi: 'năng lực tự chủ và chủ động lựa chọn hành động',
          example: 'Even under tight constraints, reclaiming small pockets of personal agency reduces helplessness.',
          exampleVi: 'Ngay cả trong hoàn cảnh gò bó, việc giành lại những khoảng tự chủ nhỏ cũng giảm cảm giác bất lực.',
        },
        {
          en: 'stoic',
          ipa: '/ˈstoʊ.ɪk/',
          vi: 'kiên định, điềm tĩnh chịu đựng nghịch cảnh; thuộc Chủ nghĩa Khắc kỷ',
          example: 'A genuinely stoic attitude acknowledges disappointment without letting panic take the wheel.',
          exampleVi: 'Thái độ khắc kỷ đích thực thừa nhận nỗi thất vọng nhưng không để hoảng loạn cầm lái.',
        },
      ],
      patterns: [
        {
          en: 'Anchoring yourself in the [dichotomy] of control preserves personal [agency] and fosters quiet [equanimity].',
          vi: 'Neo mình vào [sự phân đôi] quyền kiểm soát giúp giữ vững [năng lực tự chủ] và nuôi dưỡng [sự điềm tĩnh quân bình].',
        },
      ],
      pronunciation: [
        {
          sound: 'dichotomy /daɪˈkɑː.t̬ə.mi/ · equanimity /ˌek.wəˈnɪm.ə.t̬i/',
          ipa: '/daɪˈkɑː.t̬ə.mi · ˌek.wəˈnɪm.ə.t̬i/',
          tip: {
            vi: 'Đọc "dichotomy" là dye-KOT-ə-mee (âm /k/, không phải /tʃ/); nhấn âm NIM trong "equanimity".',
            en: 'Say "dichotomy" as dye-KOT-ə-mee (/k/, not /tʃ/); stress NIM in "equanimity".',
          },
          example: 'dichotomy · equanimity · agency',
        },
      ],
      audioLines: [
        'Much of everyday anxiety stems from pouring energy into outcomes we cannot fully govern.',
        'Epictetus proposed a radical dichotomy: distinguish your own judgments from external events.',
        'Rather than breeding passivity, that clarity concentrates your agency where effort actually counts.',
        'Over time, investing solely in your response cultivates durable equanimity under pressure.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý âm /k/ trong "dichotomy" và thu âm 1 tình huống công việc bạn áp dụng nguyên lý phân đôi kiểm soát.',
          en: 'Listen to all 4 lines, nail /k/ in "dichotomy", and record one work situation where you apply the dichotomy of control.',
        },
      ],
      voicePromptEn: 'Respecting the dichotomy of control channels our agency into effort rather than worry, nurturing lasting equanimity.',
      voicePromptVi: 'Tôn trọng sự phân đôi quyền kiểm soát hướng năng lực tự chủ vào nỗ lực thay vì lo âu, nuôi dưỡng sự quân bình bền lâu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Eudaimonia vs. Khoái lạc tức thời & Bài kiểm tra nghe Triết học!',
        en: 'Day 2: Eudaimonia vs. fleeting pleasure, plus your Week 343 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'eudaimonia-vs-hedonic-pleasure',
      title: {
        vi: 'Eudaimonia: Hạnh phúc viên mãn hay khoái lạc nhất thời?',
        en: 'Eudaimonia vs. Hedonic Well-Being',
      },
      subtitle: {
        vi: 'eudaimonia, hedonic, flourishing, temperance',
        en: 'Listen to why Aristotle and Stoics prized purpose over comfort',
      },
      goal: {
        vi: 'Nghe phân biệt hạnh phúc khoái cảm (hedonic) và hạnh phúc trưởng thành sâu sắc (eudaimonia), đồng thời hoàn thành Listening Quiz 3 câu.',
        en: 'Distinguish fleeting hedonic pleasure from deep eudaimonic flourishing in a 3-item C1 listening quiz.',
      },
      intro: {
        vi: 'Tiếng Anh có một từ rất giàu nghĩa mượn từ triết học Hy Lạp: "eudaimonia"—trạng thái sống đúng giá trị và phát triển trọn vẹn tiềm năng người. Hôm nay bạn luyện nghe phân tích triết lý hạnh phúc này.',
        en: 'Ancient philosophy separates short-lived comfort from eudaimonia—living in alignment with character and purpose. Listen closely to today’s philosophical contrast and complete the 3-item check.',
      },
      vocab: [
        {
          en: 'eudaimonia',
          ipa: '/ˌjuː.daɪˈmoʊ.ni.ə/',
          vi: 'hạnh phúc viên mãn nhờ sống có đạo đức, mục đích và phát huy trọn vẹn bản thân',
          example: 'Ancient ethics defined eudaimonia not as constant cheerfulness, but as a well-lived life.',
          exampleVi: 'Đạo đức học cổ đại định nghĩa eudaimonia không phải lúc nào cũng vui vẻ, mà là một cuộc đời đáng sống.',
        },
        {
          en: 'hedonic',
          ipa: '/hiˈdɑː.nɪk/',
          vi: 'thuộc khoái lạc, tìm kiếm cảm giác dễ chịu ngắn hạn',
          example: 'Researchers warn of the hedonic treadmill, where material upgrades quickly feel ordinary.',
          exampleVi: 'Các nhà nghiên cứu cảnh báo về guồng quay khoái lạc, nơi nâng cấp vật chất nhanh chóng trở nên bình thường.',
        },
        {
          en: 'flourishing',
          ipa: '/ˈflɜːr.ɪ.ʃɪŋ/',
          vi: 'sự nở rộ, phát triển thịnh vượng toàn diện về tinh thần và nhân cách',
          example: 'Community belonging and meaningful craft contribute heavily to human flourishing.',
          exampleVi: 'Cảm giác thuộc về cộng đồng và công việc có ý nghĩa đóng góp lớn cho sự nở rộ của con người.',
        },
        {
          en: 'temperance',
          ipa: '/ˈtem.pɚ.əns/',
          vi: 'đức tính tiết độ, biết điểm dừng và tự chủ ham muốn',
          example: 'Digital temperance means setting boundaries around feeds designed to hijack attention.',
          exampleVi: 'Sự tiết độ thời số nghĩa là đặt ranh giới quanh những dòng tin được thiết kế để chiếm đoạt sự chú ý.',
        },
      ],
      patterns: [
        {
          en: 'Unlike fleeting [hedonic] comfort, genuine human [flourishing]—or [eudaimonia]—grows from purpose and daily [temperance].',
          vi: 'Khác với sự dễ chịu [khoái lạc] nhất thời, [sự nở rộ] đích thực của con người—tức [eudaimonia]—lớn lên từ mục đích sống và sự [tiết độ] hằng ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'eudaimonia /ˌjuː.daɪˈmoʊ.ni.ə/ · hedonic /hiˈdɑː.nɪk/',
          ipa: '/ˌjuː.daɪˈmoʊ.ni.ə · hiˈdɑː.nɪk/',
          tip: {
            vi: 'Đọc "eudaimonia" là yoo-dye-MOH-nee-ə; nhấn âm DON trong "hedonic".',
            en: 'Pronounce "eudaimonia" as yoo-dye-MOH-nee-ə; stress DON in "hedonic".',
          },
          example: 'eudaimonia · hedonic · temperance',
        },
      ],
      audioLines: [
        'Modern consumer culture often equates happiness with hedonic spikes—novelty, comfort, and instant applause.',
        'Yet psychological adaptation guarantees that passive pleasures fade rapidly, leaving people chasing the next distraction.',
        'Classical thinkers championed eudaimonia instead: human flourishing rooted in character, craft, and contribution.',
        'Practicing temperance protects that deeper fulfillment from being crowded out by trivial impulses.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, trả lời 3 câu hỏi Listening Quiz và nói to 1 thói quen nuôi dưỡng eudaimonia của bạn.',
          en: 'Listen, complete the 3-item quiz, and speak aloud one habit that nurtures eudaimonia in your life.',
        },
      ],
      voicePromptEn: 'True human flourishing comes less from hedonic novelty than from eudaimonia, purpose, and steady temperance.',
      voicePromptVi: 'Sự nở rộ đích thực của con người đến ít hơn từ cảm giác mới lạ khoái lạc mà nhiều hơn từ eudaimonia, mục đích và tiết độ bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tái khung nghịch cảnh & Thái độ đón nhận thực tại (Amor Fati)!',
        en: 'Day 3: Cognitive reframing, adversity, and embracing reality!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các luận điểm triết học về hạnh phúc và chọn đáp án đúng nhất.',
          en: 'Listen to the philosophical points on well-being and choose the best answer.',
        },
        items: [
          {
            id: 'w343-d2-q1',
            audioText: 'Yet psychological adaptation guarantees that passive pleasures fade rapidly, leaving people chasing the next distraction.',
            question: {
              vi: 'Vì sao khoái lạc thụ động khó mang lại hạnh phúc lâu dài?',
              en: 'Why do passive hedonic pleasures fail to provide lasting satisfaction?',
            },
            options: [
              'They require too much physical discipline',
              'Psychological adaptation makes their thrill wear off quickly',
              'Ancient philosophers forbade all forms of comfort',
              'They are universally unaffordable',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự thích nghi tâm lý (psychological adaptation) khiến cảm giác hưng phấn nhanh chóng phai nhạt.',
              en: 'Psychological adaptation causes passive thrills to fade rapidly.',
            },
          },
          {
            id: 'w343-d2-q2',
            audioText: 'Classical thinkers championed eudaimonia instead: human flourishing rooted in character, craft, and contribution.',
            question: {
              vi: 'Theo các nhà tư tưởng cổ điển, "eudaimonia" bắt nguồn từ đâu?',
              en: 'According to classical thinkers, what anchors eudaimonia?',
            },
            options: [
              'Accumulating luxury possessions',
              'Avoiding all demanding responsibilities',
              'Character, meaningful work, and contribution to others',
              'Pursuing constant emotional excitement',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Eudaimonia bắt nguồn từ nhân cách (character), tay nghề/công việc (craft) và sự đóng góp (contribution).',
              en: 'Eudaimonia is rooted in character, craft, and contribution.',
            },
          },
          {
            id: 'w343-d2-q3',
            audioText: 'Practicing temperance protects that deeper fulfillment from being crowded out by trivial impulses.',
            question: {
              vi: 'Đức tính tiết độ (temperance) đóng vai trò gì trong hạnh phúc sâu sắc?',
              en: 'How does temperance support deeper fulfillment?',
            },
            options: [
              'It stops shallow impulses from crowding out meaningful goals',
              'It eliminates the need for social relationships',
              'It maximizes short-term hedonic thrills',
              'It encourages ignoring personal values',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tiết độ giúp bảo vệ sự viên mãn sâu sắc khỏi bị lấn át bởi những xung động tầm thường.',
              en: 'Temperance prevents trivial impulses from crowding out deeper fulfillment.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reframing-adversity-impermanence',
      title: {
        vi: 'Tái khung nghịch cảnh & Nhìn nhận tính vô thường',
        en: 'Reframing Adversity & Impermanence',
      },
      subtitle: {
        vi: 'adversity, reframing, resilience, impermanence',
        en: 'Turn setbacks into training ground without toxic positivity',
      },
      goal: {
        vi: 'Phân biệt giữa tái khung nhận thức thực tế (reframing) và lạc quan độc hại khi đối diện khó khăn.',
        en: 'Describe cognitive reframing and Stoic resilience cleanly while steering clear of naive optimism.',
      },
      intro: {
        vi: 'Marcus Aurelius viết: "Trở ngại trên đường đi trở thành chính con đường." Nhưng tái khung không phải tự lừa mình rằng nỗi đau không tồn tại, mà là hỏi: mình có thể học hay rèn đức tính gì từ đây?',
        en: 'Marcus Aurelius wrote that the impediment to action advances action. Reframing adversity does not deny pain; it asks what virtue or insight the setback makes possible.',
      },
      vocab: [
        {
          en: 'adversity',
          ipa: '/ədˈvɜːr.sə.t̬i/',
          vi: 'nghịch cảnh, hoàn cảnh trắc trở khó khăn',
          example: 'Shared adversity often reveals who remains steady and supportive under strain.',
          exampleVi: 'Nghịch cảnh chung thường cho thấy ai là người vẫn điềm tĩnh và nâng đỡ đồng đội khi căng thẳng.',
        },
        {
          en: 'reframing',
          ipa: '/ˌriːˈfreɪ.mɪŋ/',
          vi: 'tái đóng khung nhận thức (đổi góc nhìn để tìm nghĩa hoặc giải pháp mới)',
          example: 'Cognitive reframing turns a harsh critique into diagnostic feedback rather than a personal attack.',
          exampleVi: 'Tái khung nhận thức biến lời phê bình gay gắt thành dữ liệu chẩn đoán thay vì sự công kích cá nhân.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng phục hồi và bật dậy sau biến cố',
          example: 'Psychological resilience grows through supported challenge, not isolation or denial.',
          exampleVi: 'Sức bền tâm lý lớn lên qua thử thách có nâng đỡ, chứ không phải sự cô lập hay chối bỏ.',
        },
        {
          en: 'impermanence',
          ipa: '/ɪmˈpɜːr.mə.nəns/',
          vi: 'tính vô thường, sự không vĩnh cửu của mọi trạng thái',
          example: 'Remembering the impermanence of both praise and crisis keeps ego and fear in check.',
          exampleVi: 'Nhớ đến tính vô thường của cả lời khen lẫn khủng hoảng giúp kiềm chế cái tôi và nỗi sợ.',
        },
      ],
      patterns: [
        {
          en: 'Honest [reframing] treats [adversity] as a crucible for [resilience], grounded in the quiet truth of [impermanence].',
          vi: '[Tái khung nhận thức] trung thực coi [nghịch cảnh] là lò rèn [sức bền], đặt trên sự thật bình thản về tính [vô thường].',
        },
      ],
      pronunciation: [
        {
          sound: 'adversity /ədˈvɜːr.sə.t̬i/ · impermanence /ɪmˈpɜːr.mə.nəns/',
          ipa: '/ədˈvɜːr.sə.t̬i · ɪmˈpɜːr.mə.nəns/',
          tip: {
            vi: 'Nhấn âm VER trong "adversity" và âm PER trong "impermanence".',
            en: 'Stress VER in "adversity" and PER in "impermanence".',
          },
          example: 'adversity · resilience · impermanence',
        },
      ],
      audioLines: [
        'Authentic resilience has nothing to do with pretending painful setbacks are secretly wonderful.',
        'Rather, Stoic reframing shifts your question from "Why did this happen?" to "What can I practice here?"',
        'Adversity then becomes an unforgiving mirror that strengthens patience, courage, and clarity.',
        'Reflecting on impermanence softens both arrogance during triumphs and despair during storms.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và kể lại 1 lần bạn tái khung một thất bại nhỏ thành bài học thực tế.',
          en: 'Listen and recount aloud one small setback you reframed into useful feedback.',
        },
      ],
      voicePromptEn: 'Grounded reframing turns adversity into resilience while impermanence reminds us that neither triumph nor storm lasts forever.',
      voicePromptVi: 'Sự tái khung vững vàng biến nghịch cảnh thành sức bền, còn tính vô thường nhắc ta rằng cả thắng lợi lẫn giông bão đều không vĩnh viễn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tách bạch bình tĩnh trước lo âu thời đại số (Mindful Detachment)!',
        en: 'Day 4: Mindful detachment and taming digital-age rumination!',
      },
    },
    {
      dayNumber: 4,
      slug: 'mindful-detachment-digital-anxiety',
      title: {
        vi: 'Tách bạch bình tĩnh trước lo âu thời đại số',
        en: 'Mindful Detachment & Digital-Age Calm',
      },
      subtitle: {
        vi: 'detachment, rumination, tranquility, intentionality',
        en: 'Interrupt endless mental loops with deliberate focus',
      },
      goal: {
        vi: 'Mô tả cơ chế suy nghĩ luẩn quẩn (rumination) và cách thực hành sự tách bạch lành mạnh để bảo vệ sự tĩnh tại.',
        en: 'Diagnose mental rumination and articulate how mindful detachment protects tranquility.',
      },
      intro: {
        vi: 'Thông báo liên tục và tin tức dồn dập khiến tâm trí ta dễ rơi vào vòng lặp nghiền ngẫm tiêu cực (rumination). Ngày 4 trang bị từ vựng C1 để bàn về sự tĩnh tại có chủ đích.',
        en: 'Relentless notifications and breaking-news feeds trap the mind in loops of rumination. Day 4 builds C1 fluency around healthy detachment and intentional living.',
      },
      vocab: [
        {
          en: 'detachment',
          ipa: '/dɪˈtætʃ.mənt/',
          vi: 'sự tách bạch điềm tĩnh (quan tâm mà không bị cảm xúc cuốn trôi hoặc bám chấp)',
          example: 'Healthy emotional detachment lets mentors care deeply without absorbing every crisis as their own.',
          exampleVi: 'Sự tách bạch cảm xúc lành mạnh giúp người cố vấn quan tâm sâu sắc mà không ôm mọi khủng hoảng vào mình.',
        },
        {
          en: 'rumination',
          ipa: '/ˌruː.məˈneɪ.ʃən/',
          vi: 'sự nghiền ngẫm luẩn quẩn (nhai đi nhai lại nỗi lo trong đầu mà không giải quyết được)',
          example: 'Late-night rumination over past conversations rarely yields insight; it mainly drains sleep.',
          exampleVi: 'Việc nghiền ngẫm lúc nửa đêm về các cuộc trò chuyện cũ hiếm khi tạo ra sáng kiến; nó chủ yếu rút cạn giấc ngủ.',
        },
        {
          en: 'tranquility',
          ipa: '/træŋˈkwɪl.ə.t̬i/',
          vi: 'sự tĩnh lặng, thanh thản sâu bên trong',
          example: 'Seneca argued that tranquility requires guarding attention against trivial outrage.',
          exampleVi: 'Seneca lập luận rằng sự thanh thản đòi hỏi phải bảo vệ sự chú ý trước những cơn phẫn nộ tầm thường.',
        },
        {
          en: 'intentionality',
          ipa: '/ɪnˌten.ʃənˈæl.ə.t̬i/',
          vi: 'tính có chủ đích, làm chủ lựa chọn thay vì phản xạ máy móc',
          example: 'Designing mornings with intentionality prevents reactive inbox checking from setting your mood.',
          exampleVi: 'Thiết kế buổi sáng có chủ đích giúp ngăn việc kiểm tra hộp thư theo phản xạ chi phối tâm trạng cả ngày.',
        },
      ],
      patterns: [
        {
          en: 'Replacing reactive [rumination] with calm [detachment] and daily [intentionality] restores genuine [tranquility].',
          vi: 'Thay thế sự [nghiền ngẫm luẩn quẩn] bằng [tách bạch] bình tĩnh và [tính có chủ đích] hằng ngày sẽ khôi phục [sự thanh thản] đích thực.',
        },
      ],
      pronunciation: [
        {
          sound: 'rumination /ˌruː.məˈneɪ.ʃən/ · tranquility /træŋˈkwɪl.ə.t̬i/',
          ipa: '/ˌruː.məˈneɪ.ʃən · træŋˈkwɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm NAY trong "rumination" và âm KWIL trong "tranquility" (trăng-KWIL-ə-tee).',
            en: 'Stress NAY in "rumination" and KWIL in "tranquility" (trang-KWIL-ə-tee).',
          },
          example: 'rumination · detachment · tranquility',
        },
      ],
      audioLines: [
        'Digital feeds reward outrage, pulling our minds into unproductive cycles of rumination.',
        'Stoic detachment is not apathy; it is stepping back one pace so impulse does not dictate action.',
        'When you schedule deep work and rest with intentionality, tranquility becomes a habit, not an accident.',
        'Guard your attention as fiercely as your time, because what you dwell on shapes how you feel.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ranh giới số giúp bạn giảm "rumination" trong tuần này.',
          en: 'Listen and state aloud one digital boundary that helps you reduce rumination this week.',
        },
      ],
      voicePromptEn: 'Protecting tranquility means noticing rumination early and returning to mindful detachment and intentionality.',
      voicePromptVi: 'Bảo vệ sự thanh thản nghĩa là nhận ra vòng lặp nghiền ngẫm sớm và quay về với tách bạch tỉnh thức cùng sự chủ đích.',
      nextDayTeaser: {
        vi: 'Ngày 5: Đạo đức thường nhật & Cuộc sống có ý nghĩa (Virtue Ethics)!',
        en: 'Day 5: Everyday ethics, altruism, and meaningful living!',
      },
    },
    {
      dayNumber: 5,
      slug: 'everyday-ethics-meaningful-living',
      title: {
        vi: 'Đạo đức thường nhật & Cuộc sống có chủ đích',
        en: 'Everyday Ethics & Meaningful Living',
      },
      subtitle: {
        vi: 'virtue ethics, integrity, altruism, contemplation',
        en: 'Connect inner reflection to ethical responsibility toward others',
      },
      goal: {
        vi: 'Tổng hợp mối liên hệ giữa tu dưỡng cá nhân và trách nhiệm cộng đồng trong triết học thực hành.',
        en: 'Synthesize personal contemplation with civic responsibility and virtue ethics at C1 level.',
      },
      intro: {
        vi: 'Triết học Khắc kỷ không tách rời con người khỏi xã hội—trái lại, họ coi mỗi người là công dân thế giới có bổn phận tử tế và công bằng. Ngày 5 nối kết nội tâm với hành động cộng đồng.',
        en: 'Stoicism was never solitary escapism; its practitioners saw themselves as citizens bound to fairness and service. Day 5 connects inner reflection to ethical action in the world.',
      },
      vocab: [
        {
          en: 'virtue ethics',
          ipa: '/ˈvɜːr.tʃuː ˈeθ.ɪks/',
          vi: 'đạo đức học đức hạnh (chú trọng việc rèn luyện phẩm chất con người hơn là chỉ quy tắc cứng)',
          example: 'Virtue ethics asks not only what rule applies, but what kind of person this choice builds.',
          exampleVi: 'Đạo đức học đức hạnh không chỉ hỏi quy tắc nào áp dụng, mà hỏi lựa chọn này rèn nên con người ra sao.',
        },
        {
          en: 'integrity',
          ipa: '/ɪnˈteɡ.rə.t̬i/',
          vi: 'sự chính trực, nhất quán giữa lời nói, giá trị và hành động',
          example: 'Real integrity shows when keeping a promise carries an inconvenient personal cost.',
          exampleVi: 'Sự chính trực thật sự lộ rõ khi giữ lời hứa đòi hỏi một cái giá cá nhân bất tiện.',
        },
        {
          en: 'altruism',
          ipa: '/ˈæl.tru.ɪ.zəm/',
          vi: 'lòng vị tha, hành động vì lợi ích người khác',
          example: 'Studies consistently link everyday altruism—mentoring or volunteering—with steadier life satisfaction.',
          exampleVi: 'Các nghiên cứu đều liên kết lòng vị tha thường nhật—như cố vấn hay tình nguyện—với mức hài lòng sống vững hơn.',
        },
        {
          en: 'contemplation',
          ipa: '/ˌkɑːn.təmˈpleɪ.ʃən/',
          vi: 'sự chiêm nghiệm tĩnh tâm sâu sắc',
          example: 'Evening contemplation helps align tomorrow’s calendar with what actually matters.',
          exampleVi: 'Sự chiêm nghiệm buổi tối giúp cân chỉnh lịch trình ngày mai theo đúng điều thực sự quan trọng.',
        },
      ],
      patterns: [
        {
          en: 'Quiet [contemplation] matters most when it translates [integrity] and [virtue ethics] into everyday [altruism].',
          vi: 'Sự [chiêm nghiệm] tĩnh lặng có giá trị nhất khi chuyển hóa [chính trực] và [đạo đức đức hạnh] thành [lòng vị tha] thường nhật.',
        },
      ],
      pronunciation: [
        {
          sound: 'integrity /ɪnˈteɡ.rə.t̬i/ · altruism /ˈæl.tru.ɪ.zəm/',
          ipa: '/ɪnˈteɡ.rə.t̬i · ˈæl.tru.ɪ.zəm/',
          tip: {
            vi: 'Nhấn âm TEG trong "integrity" và âm AL trong "altruism" (AL-troo-iz-əm).',
            en: 'Stress TEG in "integrity" and AL in "altruism" (AL-troo-iz-əm).',
          },
          example: 'integrity · altruism · contemplation',
        },
      ],
      audioLines: [
        'Practical philosophy asks a blunt question: do your values show up in ordinary Tuesday choices?',
        'Through the lens of virtue ethics, small habits quietly forge integrity long before a crisis arrives.',
        'Yet reflection without service turns inward; genuine flourishing thrives on altruism and civic care.',
        'Ten minutes of evening contemplation keeps ambition accountable to kindness.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về 1 giá trị đạo đức bạn muốn giữ nhất trong năm nay.',
          en: 'Listen and record a 1-minute talk on one core ethical value you prioritize this year.',
        },
      ],
      voicePromptEn: 'Through virtue ethics and evening contemplation, personal integrity grows outward into everyday altruism.',
      voicePromptVi: 'Qua đạo đức học đức hạnh và chiêm nghiệm mỗi tối, sự chính trực cá nhân lan tỏa thành lòng vị tha thường nhật.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Ứng dụng Chủ nghĩa Khắc kỷ dưới áp lực!',
        en: 'Day 6: 8-second Speed Drill on applying Stoicism under pressure!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week343-stoicism-wellbeing-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Triết lý Khắc kỷ & Tự chủ nội tâm',
        en: 'Speed Drill: Stoicism Under Real Pressure',
      },
      subtitle: {
        vi: 'grounded, indifference, premeditation, composure',
        en: 'Give poised 8-second philosophical responses to modern stressors',
      },
      goal: {
        vi: 'Phản hồi nhanh gọn trong 8 giây trước các tình huống stress thực tế bằng tư duy Khắc kỷ chuẩn C1.',
        en: 'Respond calmly within 8 seconds to modern stress dilemmas using Stoic C1 framing.',
      },
      intro: {
        vi: 'Khi trễ chuyến bay, bị chê bai vô lý hay lo âu trước bước ngoặt lớn, triết học thực hành có giúp ta phản ứng khác đi không? Hãy thử tốc độ phản xạ 8 giây hôm nay!',
        en: 'When flights cancel or unfair critique hits, practical philosophy proves its worth in seconds. Test your 8-second C1 fluency in today’s Speed Drill.',
      },
      vocab: [
        {
          en: 'grounded',
          ipa: '/ˈɡraʊn.dɪd/',
          vi: 'vững vàng, thực tế, không bị cuốn theo ảo vọng hay hoảng loạn',
          example: 'Regular walks and honest friends keep high achievers grounded.',
          exampleVi: 'Việc đi bộ đều đặn và những người bạn thẳng thắn giúp người thành đạt luôn giữ chân trên mặt đất.',
        },
        {
          en: 'indifference',
          ipa: '/ɪnˈdɪf.ɚ.əns/',
          vi: 'sự dửng dưng hoặc thái độ không lệ thuộc hạnh phúc vào yếu tố ngoại cảnh',
          example: 'Stoics urged neither cold indifference to people nor obsession with status.',
          exampleVi: 'Người Khắc kỷ không cổ vũ sự vô cảm với con người, nhưng khuyên đừng lệ thuộc vào danh vọng.',
        },
        {
          en: 'premeditation',
          ipa: '/priːˌmed.əˈteɪ.ʃən/',
          vi: 'sự dự liệu trước khó khăn (premeditatio malorum) để bình tĩnh đón nhận',
          example: 'A brief premeditation of setbacks removes half their shock value.',
          exampleVi: 'Việc dự liệu trước các trở ngại giúp triệt tiêu một nửa cú sốc khi chúng xảy ra.',
        },
        {
          en: 'composure',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          vi: 'phong thái điềm tĩnh, tự chủ cảm xúc',
          example: 'Maintaining composure during tense negotiations earns silent respect.',
          exampleVi: 'Giữ được phong thái điềm tĩnh trong đàm phán căng thẳng giúp bạn giành được sự tôn trọng thầm lặng.',
        },
      ],
      patterns: [
        {
          en: 'A moment of Stoic [premeditation] keeps us [grounded] so we respond with [composure] rather than bitter [indifference].',
          vi: 'Một thoáng [dự liệu trước] kiểu Khắc kỷ giúp ta [vững vàng] để đáp trả bằng [sự điềm tĩnh] chứ không phải [thờ ơ] cay nghiệt.',
        },
      ],
      pronunciation: [
        {
          sound: 'composure /kəmˈpoʊ.ʒɚ/ · premeditation /priːˌmed.əˈteɪ.ʃən/',
          ipa: '/kəmˈpoʊ.ʒɚ · priːˌmed.əˈteɪ.ʃən/',
          tip: {
            vi: 'Âm giữa trong "composure" là /ʒ/ nhẹ nhàng (kəm-POH-zhər), không đọc thành /z/.',
            en: 'Use the soft /ʒ/ sound in "composure" (kəm-POH-zhər), not /z/.',
          },
          example: 'composure · grounded · premeditation',
        },
      ],
      audioLines: [
        'Stoic premeditation means rehearsing mild obstacles calmly before the day begins.',
        'That mental rehearsal keeps you grounded when delays or friction inevitably appear.',
        'Remember: calm composure is warm and present, never cold indifference to others’ feelings.',
        'Let us test how crisply you apply these principles in eight seconds flat.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời 3 tình huống Speed Drill trong 8 giây/câu và kiểm tra độ tự nhiên của giọng nói.',
          en: 'Answer all 3 Speed Drill prompts within 8 seconds each with calm, natural pacing.',
        },
      ],
      voicePromptEn: 'Calm premeditation keeps us grounded and protects our composure without turning into cold indifference.',
      voicePromptVi: 'Sự dự liệu bình tĩnh giúp ta vững vàng và giữ phong thái điềm đạm mà không biến thành sự vô cảm lạnh lẽo.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Café Triết học cùng tác giả Claire Bennett!',
        en: 'Day 7: Role-Play a Practical Philosophy Café chat with author Claire Bennett!',
      },
      speedDrill: [
        {
          id: 'w343-sd1',
          promptEn: 'A friend says Stoicism just means bottling up emotions and acting robotic. How do you clarify in one sentence?',
          promptVi: 'Một người bạn nói Chủ nghĩa Khắc kỷ chỉ là kìm nén cảm xúc như người máy. Bạn giải thích lại trong một câu thế nào?',
          sampleAnswerEn: 'Stoicism does not suppress emotion; it uses the dichotomy of control and reframing to cultivate steady equanimity.',
          sampleAnswerVi: 'Chủ nghĩa Khắc kỷ không đè nén cảm xúc; nó dùng lưỡng phân kiểm soát và tái khung để nuôi dưỡng sự quân bình nội tâm.',
          targetSeconds: 8,
        },
        {
          id: 'w343-sd2',
          promptEn: 'Why does chasing constant hedonic comfort rarely deliver lasting happiness?',
          promptVi: 'Vì sao việc theo đuổi cảm giác khoái lạc thoải mái liên tục hiếm khi mang lại hạnh phúc bền vững?',
          sampleAnswerEn: 'Because hedonic thrills fade fast through adaptation, whereas eudaimonia grows from purpose, temperance, and integrity.',
          sampleAnswerVi: 'Vì khoái cảm dễ phai nhanh do thích nghi tâm lý, trong khi eudaimonia lớn lên từ mục đích, tiết độ và sự chính trực.',
          targetSeconds: 8,
        },
        {
          id: 'w343-sd3',
          promptEn: 'Your flight is delayed four hours right before an important conference. Give a grounded Stoic response.',
          promptVi: 'Chuyến bay của bạn bị hoãn 4 tiếng ngay trước hội thảo quan trọng. Hãy phản hồi theo tinh thần Khắc kỷ vững vàng.',
          sampleAnswerEn: 'I cannot control the airline schedule, so I will protect my composure and use this spare time with intentionality.',
          sampleAnswerVi: 'Tôi không kiểm soát được lịch bay, nên tôi sẽ giữ sự điềm tĩnh và dùng khoảng thời gian trống này một cách có chủ đích.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week343-philosophy-cafe-roleplay',
      title: {
        vi: 'Nhập vai: Café Triết học & Hạnh phúc thực hành',
        en: 'Role-Play: Practical Philosophy Café Dialogue',
      },
      subtitle: {
        vi: 'pragmatic, self-mastery, perspective, fulfillment',
        en: '6-turn thoughtful conversation with author Claire Bennett',
      },
      goal: {
        vi: 'Trò chuyện sâu sắc 6 lượt về hạnh phúc, sự tự chủ và triết lý sống hiện đại cùng tác giả Claire Bennett.',
        en: 'Hold a nuanced 6-turn philosophical discussion on Stoicism and modern well-being with Claire Bennett.',
      },
      intro: {
        vi: 'Buổi chiều ở quán sách cùng Claire Bennett—tác giả viết về triết học thực hành. Hãy trao đổi 6 lượt tự nhiên về cách sống vững vàng giữa nhịp sống hiện đại.',
        en: 'Over coffee at an independent bookshop, author Claire Bennett asks how ancient philosophy actually helps people thrive today. Respond across 6 thoughtful C1 turns.',
      },
      vocab: [
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực tế, chú trọng hiệu quả ứng dụng hơn lý thuyết suông',
          example: 'People appreciate a pragmatic philosophy that works during morning traffic, not just in textbooks.',
          exampleVi: 'Mọi người trân trọng một triết lý thực tế phát huy tác dụng ngay lúc kẹt xe buổi sáng, chứ không chỉ nằm trên sách vở.',
        },
        {
          en: 'self-mastery',
          ipa: '/ˌselfˈmæs.tɚ.i/',
          vi: 'năng lực làm chủ bản thân (cảm xúc, thói quen, phản ứng)',
          example: 'Self-mastery begins with noticing an impulse before acting on it.',
          exampleVi: 'Làm chủ bản thân bắt đầu từ việc nhận diện xung động trước khi hành động theo nó.',
        },
        {
          en: 'perspective',
          ipa: '/pɚˈspek.tɪv/',
          vi: 'góc nhìn bao quát, chiều sâu nhận thức đặt sự việc đúng tầm',
          example: 'Stepping back into nature restores perspective when minor deadlines feel overwhelming.',
          exampleVi: 'Bước ra thiên nhiên giúp khôi phục góc nhìn bao quát khi những hạn chót nhỏ bỗng trở nên ngột ngạt.',
        },
        {
          en: 'fulfillment',
          ipa: '/fʊlˈfɪl.mənt/',
          vi: 'cảm giác viên mãn, trọn vẹn ý nghĩa',
          example: 'Deep fulfillment often arrives quietly after sustained service rather than overnight acclaim.',
          exampleVi: 'Sự viên mãn sâu sắc thường đến lặng lẽ sau quá trình cống hiến bền bỉ hơn là tiếng vang sau một đêm.',
        },
      ],
      patterns: [
        {
          en: 'What makes philosophy [pragmatic] is how [self-mastery] and wider [perspective] unlock quiet [fulfillment].',
          vi: 'Điều khiến triết học mang tính [thực tế] là cách [làm chủ bản thân] và [góc nhìn bao quát] mở ra [sự viên mãn] tĩnh tại.',
        },
      ],
      pronunciation: [
        {
          sound: 'pragmatic /præɡˈmæt̬.ɪk/ · perspective /pɚˈspek.tɪv/',
          ipa: '/præɡˈmæt̬.ɪk · pɚˈspek.tɪv/',
          tip: {
            vi: 'Nhấn âm MAT trong "pragmatic" và SPEK trong "perspective"; đọc gọn tiếp đầu ngữ "per-" thành /pɚ/.',
            en: 'Stress MAT in "pragmatic" and SPEK in "perspective"; keep "per-" light as /pɚ/.',
          },
          example: 'pragmatic · perspective · fulfillment',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Claire Bennett',
          text: 'Why do you think twenty-first-century readers keep returning to ancient Stoicism?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Because it is deeply pragmatic—the dichotomy of control instantly relieves wasted anxiety.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire Bennett',
          text: 'True, though critics worry self-mastery sounds too inward-looking. How do you answer that?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Real equanimity frees up energy for altruism and integrity rather than retreating from society.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Claire Bennett',
          text: 'And what separates fleeting comfort from lasting fulfillment in your view?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Eudaimonia—choosing temperance, widening perspective on impermanence, and serving something larger than ego.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại Café Triết học cùng Claire Bennett và thu âm bản đúc kết 1 phút.',
          en: 'Complete the 6-turn Philosophy Café dialogue with Claire Bennett and record a 1-minute synthesis.',
        },
      ],
      voicePromptEn: 'Pragmatic self-mastery widens our perspective on impermanence and turns daily integrity into lasting fulfillment.',
      voicePromptVi: 'Sự làm chủ bản thân thực tế mở rộng góc nhìn về tính vô thường và biến sự chính trực hằng ngày thành viên mãn bền lâu.',
      nextDayTeaser: {
        vi: 'Tuần 344: Ngôn ngữ học, Giọng điệu vùng miền & Sự biến đổi của tiếng Anh toàn cầu!',
        en: 'Week 344: Linguistics, Accents & World Englishes!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc trò chuyện bên tách cà phê về triết học thực hành và hạnh phúc cùng tác giả Claire Bennett.',
          en: 'Coffee-shop conversation on practical philosophy and modern well-being with author Claire Bennett.',
        },
        partnerName: 'Claire Bennett',
        learnerRole: 'Độc giả & Người đối thoại (Thoughtful Reader)',
        lines: [
          {
            speaker: 'partner',
            en: 'I love how packed this philosophy event was tonight! What draws modern readers back to Stoic ideas?',
            vi: 'Mình rất thích không khí đông đúc ở buổi tọa đàm triết học tối nay! Điều gì kéo độc giả hiện đại quay lại với tư tưởng Khắc kỷ vậy?',
          },
          {
            speaker: 'learner',
            en: 'It feels remarkably pragmatic—the dichotomy of control cuts through digital noise and restores a real sense of agency.',
            vi: 'Nó rất thực tế—nguyên lý lưỡng phân kiểm soát giúp gạt bớt nhiễu loạn thời số và khôi phục cảm giác tự chủ thực sự.',
            hint: {
              vi: 'Dùng "pragmatic", "dichotomy of control", và "agency".',
              en: 'Use "pragmatic", "dichotomy of control", and "agency".',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed, though some readers wonder if chasing tranquility turns into cold detachment when tough challenges hit.',
            vi: 'Đúng vậy, nhưng vài độc giả băn khoăn liệu theo đuổi sự thanh thản có biến thành tách bạch lạnh lùng khi nghịch cảnh ập tới không.',
          },
          {
            speaker: 'learner',
            en: 'Not at all—authentic self-mastery uses reframing to meet adversity with composure, while keeping our perspective grounded in impermanence.',
            vi: 'Không hề—sự làm chủ bản thân đích thực dùng tái khung để đón nghịch cảnh với phong thái điềm tĩnh, đồng thời giữ góc nhìn vững vàng trên tính vô thường.',
            hint: {
              vi: 'Nhắc tới "self-mastery", "reframing", "adversity", "composure", và "impermanence".',
              en: 'Include "self-mastery", "reframing", "adversity", "composure", and "impermanence".',
            },
          },
          {
            speaker: 'partner',
            en: 'Beautifully said. Still, how do we keep personal well-being from becoming overly self-centered?',
            vi: 'Diễn đạt hay quá. Dù vậy, làm sao để sự an yên cá nhân không trở nên quá vị kỷ?',
          },
          {
            speaker: 'learner',
            en: 'By anchoring fulfillment in eudaimonia—pairing temperance and contemplation with everyday integrity and altruism.',
            vi: 'Bằng cách neo sự viên mãn vào eudaimonia—kết hợp sự tiết độ và chiêm nghiệm với chính trực thường nhật và lòng vị tha.',
            hint: {
              vi: 'Dùng "fulfillment", "eudaimonia", "temperance", "integrity", và "altruism".',
              en: 'Use "fulfillment", "eudaimonia", "temperance", "integrity", and "altruism".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w343-c1',
          label: { vi: 'Từ vựng triết học thực hành C1', en: 'C1 philosophical vocabulary' },
          description: { vi: 'Vận dụng mượt mà "dichotomy", "eudaimonia", "reframing", "composure", "integrity".', en: 'Used core Stoic and well-being vocabulary naturally and accurately.' },
          maxPoints: 5,
        },
        {
          id: 'w343-c2',
          label: { vi: 'Chiều sâu phản biện & sắc thái', en: 'Depth & balanced nuance' },
          description: { vi: 'Phân biệt rõ làm chủ nội tâm với vô cảm, và hạnh phúc sâu sắc với khoái lạc.', en: 'Distinguished self-mastery from coldness and eudaimonia from hedonic pleasure.' },
          maxPoints: 5,
        },
        {
          id: 'w343-c3',
          label: { vi: 'Nhịp điệu điềm tĩnh & truyền cảm', en: 'Measured, expressive delivery' },
          description: { vi: 'Giọng nói vững vàng, ngắt nghỉ hợp lý, phát âm chuẩn từ triết học đa âm tiết.', en: 'Composed pacing with crisp pronunciation of multisyllabic philosophical terms.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_344 = buildWeekLessons({
  weekNumber: 344,
  level: 'Level B2→C1',
  weekTitleVi: 'Ngôn ngữ học, Giọng điệu vùng miền & Sự biến đổi tiếng Anh',
  weekTitleEn: 'Linguistics, Accents & World Englishes',
  days: [
    {
      dayNumber: 1,
      slug: 'world-englishes-global-ownership',
      title: {
        vi: 'Tiếng Anh Toàn cầu (World Englishes) & Quyền sở hữu ngôn ngữ',
        en: 'World Englishes & Global Ownership',
      },
      subtitle: {
        vi: 'lingua franca, vernacular, codification, intelligibility',
        en: 'Explore how English evolves across continents and communities',
      },
      goal: {
        vi: 'Trình bày quan điểm ngôn ngữ học hiện đại về tính hợp pháp của các biến thể tiếng Anh toàn cầu và ưu tiên độ dễ hiểu (intelligibility).',
        en: 'Discuss World Englishes, local innovation, and mutual intelligibility over rigid native-speaker myths at C1 level.',
      },
      intro: {
        vi: 'Ngày nay người nói tiếng Anh như ngôn ngữ thứ hai đông hơn người bản xứ gấp nhiều lần. Từ Singapore, Ấn Độ đến Nigeria và Ireland, tiếng Anh đang được bản địa hóa mạnh mẽ. Tuần 344 mở đầu bằng góc nhìn khoa học ngôn ngữ.',
        en: 'Non-native speakers now far outnumber native speakers globally, transforming English from one homeland tongue into diverse World Englishes. Week 344 equips you to analyze linguistic variation like a sociolinguist.',
      },
      vocab: [
        {
          en: 'lingua franca',
          ipa: '/ˌlɪŋ.ɡwə ˈfræŋ.kə/',
          vi: 'ngôn ngữ cầu nối chung giữa các cộng đồng khác tiếng mẹ đẻ',
          example: 'English functions as an international lingua franca in aviation, diplomacy, and open-source software.',
          exampleVi: 'Tiếng Anh đóng vai trò ngôn ngữ cầu nối quốc tế trong hàng không, ngoại giao và phần mềm mã nguồn mở.',
        },
        {
          en: 'vernacular',
          ipa: '/vɚˈnæk.jə.lɚ/',
          vi: 'tiếng nói bản địa thường ngày (đối lập với văn phong hàn lâm chuẩn mực)',
          example: 'Local vernacular idioms often enter mainstream dictionaries after decades of everyday use.',
          exampleVi: 'Các thành ngữ bình dân bản địa thường đi vào từ điển chính thống sau nhiều thập kỷ được dùng hằng ngày.',
        },
        {
          en: 'codification',
          ipa: '/ˌkɑː.dɪ.fɪˈkeɪ.ʃən/',
          vi: 'sự hệ thống hóa, chuẩn hóa vào từ điển và sách ngữ pháp',
          example: 'Dictionary codification usually trails behind real spoken innovations by several years.',
          exampleVi: 'Việc chuẩn hóa trong từ điển thường đi sau những đổi mới trong khẩu ngữ thực tế nhiều năm.',
        },
        {
          en: 'intelligibility',
          ipa: '/ɪnˌtel.ə.dʒəˈbɪl.ə.t̬i/',
          vi: 'mức độ nghe hiểu rõ ràng lẫn nhau',
          example: 'For global teams, clear intelligibility matters far more than erasing every trace of a regional accent.',
          exampleVi: 'Đối với các đội ngũ toàn cầu, mức độ nghe hiểu rõ ràng quan trọng hơn nhiều so với việc xóa sạch dấu ấn giọng vùng miền.',
        },
      ],
      patterns: [
        {
          en: 'Because English serves as a global [lingua franca], mutual [intelligibility] outweighs rigid [codification] or suppressing local [vernaculars].',
          vi: 'Vì tiếng Anh đóng vai trò [ngôn ngữ cầu nối] toàn cầu, [khả năng hiểu nhau] quan trọng hơn [chuẩn hóa] cứng nhắc hay triệt tiêu [tiếng bản địa].',
        },
      ],
      pronunciation: [
        {
          sound: 'vernacular /vɚˈnæk.jə.lɚ/ · intelligibility /ɪnˌtel.ə.dʒəˈbɪl.ə.t̬i/',
          ipa: '/vɚˈnæk.jə.lɚ · ɪnˌtel.ə.dʒəˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm NAK trong "vernacular" và âm BIL trong "intelligibility".',
            en: 'Stress NAK in "vernacular" and BIL in "intelligibility".',
          },
          example: 'lingua franca · vernacular · intelligibility',
        },
      ],
      audioLines: [
        'As a global lingua franca, English belongs not to a single nation, but to everyone who speaks it.',
        'Across continents, speakers blend local vernacular rhythms and expressions into thriving regional varieties.',
        'Dictionary codification captures only a snapshot of a language constantly reshaped by daily conversation.',
        'Linguists therefore prioritize mutual intelligibility—clear rhythm and stress—over chasing one uniform accent.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 2 câu nêu quan điểm vì sao độ dễ hiểu (intelligibility) quan trọng hơn việc bắt chước một giọng duy nhất.',
          en: 'Listen and record 2 sentences explaining why mutual intelligibility matters more than mimicking one prestige accent.',
        },
      ],
      voicePromptEn: 'In a global lingua franca, mutual intelligibility matters far more than erasing local vernacular heritage.',
      voicePromptVi: 'Trong một ngôn ngữ cầu nối toàn cầu, khả năng hiểu rõ nhau quan trọng hơn nhiều so với việc xóa bỏ dấu ấn tiếng nói bản địa.',
      nextDayTeaser: {
        vi: 'Ngày 2: Biến đổi âm vị, Giọng vùng miền & Bài kiểm tra nghe Ngôn ngữ học!',
        en: 'Day 2: Accent variation, phonological shifts, and your Week 344 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'phonological-shifts-regional-accents',
      title: {
        vi: 'Biến đổi âm vị & Bản sắc giọng điệu vùng miền',
        en: 'Phonological Shifts & Regional Accents',
      },
      subtitle: {
        vi: 'phonology, intonation, rhoticity, dialect',
        en: 'Listen to how systematic sound rules distinguish accents',
      },
      goal: {
        vi: 'Nghe hiểu cơ chế hệ thống đứng sau các giọng tiếng Anh (như rhoticity, ngữ điệu, phương ngữ) và hoàn thành Listening Quiz 3 câu.',
        en: 'Understand systematic phonological differences across English accents and complete a 3-item listening quiz.',
      },
      intro: {
        vi: 'Giọng vùng miền không phải là "nói sai" hay cẩu thả—mỗi giọng đều tuân theo quy luật âm vị nhất quán (như việc phát âm âm /r/ cuối âm tiết trong giọng Mỹ–Ireland so với nhiều giọng Anh–Úc). Hãy luyện tai nghe phân tích hôm nay.',
        en: 'Regional accents are never random errors; each follows coherent sound rules—such as pronouncing or dropping post-vocalic /r/. Listen closely to today’s linguistic analysis and take the quiz.',
      },
      vocab: [
        {
          en: 'phonology',
          ipa: '/fəˈnɑː.lə.dʒi/',
          vi: 'âm vị học (hệ thống quy luật tổ chức âm thanh trong một ngôn ngữ hoặc phương ngữ)',
          example: 'Studying phonology explains why speakers systematically swap certain vowels across regions.',
          exampleVi: 'Nghiên cứu âm vị học giải thích vì sao người nói các vùng chuyển đổi một số nguyên âm một cách có hệ thống.',
        },
        {
          en: 'intonation',
          ipa: '/ˌɪn.təˈneɪ.ʃən/',
          vi: 'ngữ điệu lên xuống của câu nói',
          example: 'Rising intonation at the end of a statement can signal openness—or uncertainty, depending on the region.',
          exampleVi: 'Ngữ điệu lên giọng cuối câu trần thuật có thể báo hiệu sự cởi mở—hoặc ngập ngừng, tùy từng vùng.',
        },
        {
          en: 'rhoticity',
          ipa: '/roʊˈtɪs.ə.t̬i/',
          vi: 'tính hữu âm /r/ (việc có phát âm âm /r/ sau nguyên âm trong từ như "car" hay "hard")',
          example: 'Rhoticity separates General American and Scottish accents from standard Southern British speech.',
          exampleVi: 'Tính phát âm /r/ cuối tách biệt giọng Mỹ chuẩn và Scotland khỏi giọng chuẩn miền Nam nước Anh.',
        },
        {
          en: 'dialect',
          ipa: '/ˈdaɪ.ə.lekt/',
          vi: 'phương ngữ (biến thể vùng miền khác biệt cả từ vựng, ngữ pháp lẫn phát âm)',
          example: 'Unlike an accent, which concerns pronunciation alone, a dialect includes distinctive grammar and vocabulary.',
          exampleVi: 'Khác với giọng điệu chỉ nằm ở phát âm, phương ngữ bao gồm cả ngữ pháp và từ vựng đặc trưng.',
        },
      ],
      patterns: [
        {
          en: 'Every [dialect] obeys its own [phonology], where features like [rhoticity] and [intonation] signal regional identity.',
          vi: 'Mỗi [phương ngữ] đều tuân theo hệ [âm vị học] riêng, nơi các đặc trưng như [âm /r/] và [ngữ điệu] đánh dấu bản sắc vùng miền.',
        },
      ],
      pronunciation: [
        {
          sound: 'phonology /fəˈnɑː.lə.dʒi/ · rhoticity /roʊˈtɪs.ə.t̬i/',
          ipa: '/fəˈnɑː.lə.dʒi · roʊˈtɪs.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm NOL trong "phonology" và âm TIS trong "rhoticity" (âm "h" câm: roh-TIS-ə-tee).',
            en: 'Stress NOL in "phonology" and TIS in "rhoticity" (silent "h": roh-TIS-ə-tee).',
          },
          example: 'phonology · rhoticity · dialect',
        },
      ],
      audioLines: [
        'People often confuse accent with dialect, though linguists draw a neat boundary between the two.',
        'An accent reflects phonology—how vowels, consonants, and sentence intonation are pronounced.',
        'For example, rhoticity determines whether the "r" in "park" and "card" is clearly voiced or dropped.',
        'A full dialect goes further, carrying distinct local words and sentence structures alongside sound.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ đoạn phân tích, trả lời 3 câu hỏi Listening Quiz và đọc to 2 từ "park, card" theo cả kiểu rhotic (Mỹ) lẫn non-rhotic (Anh).',
          en: 'Listen, complete the 3-item quiz, and say "park, card" aloud contrasting rhotic and non-rhotic pronunciation.',
        },
      ],
      voicePromptEn: 'A regional dialect spans grammar and vocabulary, whereas phonology and rhoticity define an accent’s sound system.',
      voicePromptVi: 'Phương ngữ vùng miền bao gồm cả ngữ pháp và từ vựng, còn âm vị học và tính phát âm /r/ định hình hệ thống âm thanh của một giọng nói.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chuyển mã ngôn ngữ (Code-Switching) & Linh hoạt ngữ vực xã hội!',
        en: 'Day 3: Code-switching, register flexibility, and sociolinguistic prestige!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng giải thích ngôn ngữ học và chọn đáp án chính xác nhất.',
          en: 'Listen to each linguistic explanation and choose the most accurate option.',
        },
        items: [
          {
            id: 'w344-d2-q1',
            audioText: 'An accent reflects phonology—how vowels, consonants, and sentence intonation are pronounced.',
            question: {
              vi: 'Theo đoạn nghe, "accent" (giọng điệu) chủ yếu phản ánh điều gì?',
              en: 'According to the clip, what does an accent primarily reflect?',
            },
            options: [
              'Written spelling conventions',
              'Pronunciation of sounds and intonation patterns',
              'Formal academic grammar rules',
              'Historical dictionary definitions',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Giọng điệu phản ánh âm vị học—cách phát âm nguyên âm, phụ âm và ngữ điệu câu.',
              en: 'An accent reflects phonology: how sounds and intonation are produced.',
            },
          },
          {
            id: 'w344-d2-q2',
            audioText: 'For example, rhoticity determines whether the "r" in "park" and "card" is clearly voiced or dropped.',
            question: {
              vi: 'Đặc trưng "rhoticity" quyết định điều gì trong lời nói?',
              en: 'What feature does rhoticity determine in speech?',
            },
            options: [
              'Whether speakers raise pitch on questions',
              'Whether post-vowel "r" sounds are pronounced or omitted',
              'Whether slang words enter formal speeches',
              'How quickly a speaker pauses between clauses',
            ],
            correctIndex: 1,
            explanation: {
              vi: '"Rhoticity" quyết định việc âm /r/ đứng sau nguyên âm (như trong "park", "card") có được phát âm rõ hay lược bỏ.',
              en: 'Rhoticity governs whether the "r" after a vowel in words like "park" is pronounced.',
            },
          },
          {
            id: 'w344-d2-q3',
            audioText: 'A full dialect goes further, carrying distinct local words and sentence structures alongside sound.',
            question: {
              vi: 'Điểm khiến một "dialect" (phương ngữ) rộng hơn một "accent" là gì?',
              en: 'What makes a dialect broader than an accent alone?',
            },
            options: [
              'It includes distinctive local vocabulary and grammar as well',
              'It is always spoken faster than standard language',
              'It exists only in written literature',
              'It eliminates all regional intonation',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Phương ngữ bao hàm cả từ vựng và cấu trúc ngữ pháp riêng của vùng, không chỉ phát âm.',
              en: 'A dialect encompasses unique local vocabulary and grammar alongside pronunciation.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'code-switching-sociolinguistic-register',
      title: {
        vi: 'Chuyển mã ngôn ngữ (Code-Switching) & Ngữ vực xã hội',
        en: 'Code-Switching & Register Flexibility',
      },
      subtitle: {
        vi: 'code-switching, register, sociolinguistics, prestige',
        en: 'Adapt vocabulary and tone seamlessly across social contexts',
      },
      goal: {
        vi: 'Giải thích hiện tượng chuyển mã (code-switching) và thay đổi ngữ vực (register) như một năng lực giao tiếp tinh tế chuẩn C1.',
        en: 'Explain code-switching and register shifting as hallmarks of sociolinguistic competence at C1 level.',
      },
      intro: {
        vi: 'Không ai nói chuyện với thẩm phán hay hội đồng quản trị giống hệt lúc nhắn tin với bạn thân. Khả năng xoay chuyển mượt mà giữa các ngữ vực—hay xen kẽ hai ngôn ngữ một cách tự nhiên—là dấu hiệu của người sử dụng ngôn ngữ bậc thầy.',
        en: 'Nobody addresses a courtroom or boardroom the exact way they text close friends. Shifting register smoothly—or alternating between languages in bilingual circles—reflects high sociolinguistic skill.',
      },
      vocab: [
        {
          en: 'code-switching',
          ipa: '/ˈkoʊdˌswɪtʃ.ɪŋ/',
          vi: 'chuyển mã ngôn ngữ (luân chuyển giữa hai ngôn ngữ hoặc hai lối nói tùy đối tượng và ngữ cảnh)',
          example: 'Bilingual colleagues often use code-switching to express technical precision alongside cultural warmth.',
          exampleVi: 'Đồng nghiệp song ngữ thường chuyển mã để vừa diễn đạt chuẩn xác chuyên môn vừa giữ sự gần gũi văn hóa.',
        },
        {
          en: 'register',
          ipa: '/ˈredʒ.ə.stɚ/',
          vi: 'ngữ vực (mức độ trang trọng hay thân mật của ngôn từ tùy hoàn cảnh)',
          example: 'C1 proficiency shows up in choosing the right register—from formal briefs to casual Slack updates.',
          exampleVi: 'Trình độ C1 thể hiện ở việc chọn đúng ngữ vực—từ văn bản trang trọng đến tin nhắn Slack thân mật.',
        },
        {
          en: 'sociolinguistics',
          ipa: '/ˌsoʊ.si.oʊ.lɪŋˈɡwɪs.tɪks/',
          vi: 'ngôn ngữ học xã hội (nghiên cứu mối quan hệ giữa ngôn ngữ, tầng lớp, bản sắc và quyền lực)',
          example: 'Sociolinguistics demonstrates how pronunciation often shapes listeners’ snap judgments about status.',
          exampleVi: 'Ngôn ngữ học xã hội chỉ ra cách phát âm thường ảnh hưởng tới đánh giá tức thì của người nghe về địa vị.',
        },
        {
          en: 'prestige',
          ipa: '/preˈstiːʒ/',
          vi: 'uy tín xã hội (mức độ được coi trọng về mặt văn hóa–địa vị)',
          example: 'Historically, capitals bestowed social prestige on one regional variety while sidelining rural speech.',
          exampleVi: 'Trong lịch sử, các kinh đô thường trao uy tín xã hội cho một biến thể vùng trung tâm và gạt lề tiếng nói nông thôn.',
        },
      ],
      patterns: [
        {
          en: 'Through [sociolinguistics], we see how [code-switching] and agile [register] shifts balance local solidarity with institutional [prestige].',
          vi: 'Qua góc nhìn [ngôn ngữ học xã hội], ta thấy [chuyển mã] và điều chỉnh [ngữ vực] linh hoạt cân bằng giữa gắn kết cộng đồng và [uy tín] thể chế.',
        },
      ],
      pronunciation: [
        {
          sound: 'register /ˈredʒ.ə.stɚ/ · prestige /preˈstiːʒ/',
          ipa: '/ˈredʒ.ə.stɚ · preˈstiːʒ/',
          tip: {
            vi: 'Nhấn âm đầu RED in "register"; giữ âm cuối /ʒ/ mềm mại trong "prestige" (pres-TEEZH).',
            en: 'Stress RED in "register"; end "prestige" on soft /ʒ/ (pres-TEEZH).',
          },
          example: 'register · prestige · sociolinguistics',
        },
      ],
      audioLines: [
        'Every speaker possesses a repertoire of voices, shifting register effortlessly from kitchen table to boardroom.',
        'In multilingual communities, code-switching follows subtle grammatical rules rather than messy confusion.',
        'Sociolinguistics reveals why certain speech styles carry institutional prestige while others signal closeness.',
        'True fluency is not speaking stiffly everywhere; it is knowing which register fits each human moment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử nói cùng một ý ("I disagree with that plan") theo 2 ngữ vực: thân mật với bạn và trang trọng trong cuộc họp.',
          en: 'Listen and express "I disagree with that plan" aloud in two registers: casual peer chat and formal boardroom.',
        },
      ],
      voicePromptEn: 'Mastery of register and code-switching balances warmth with institutional prestige across social contexts.',
      voicePromptVi: 'Việc làm chủ ngữ vực và chuyển mã giúp cân bằng sự gần gũi với uy tín chuẩn mực trong mọi bối cảnh xã hội.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ngôn ngữ tiến hóa — Từ mới (Neologisms), Tiếng lóng & Dịch chuyển ngữ nghĩa!',
        en: 'Day 4: Neologisms, semantic shifts, and how digital culture reshapes the lexicon!',
      },
    },
    {
      dayNumber: 4,
      slug: 'language-evolution-neologisms-semantic-shift',
      title: {
        vi: 'Ngôn ngữ tiến hóa: Từ mới, Tiếng lóng & Dịch chuyển ngữ nghĩa',
        en: 'Neologisms, Slang & Semantic Shifts',
      },
      subtitle: {
        vi: 'neologism, colloquialism, semantic shift, lexicon',
        en: 'Track how living languages invent terms and repurpose old words',
      },
      goal: {
        vi: 'Phân tích sự hình thành từ mới (neologism) và sự biến đổi nghĩa theo thời gian (semantic shift) với thái độ khoa học cởi mở.',
        en: 'Analyze lexical innovation and semantic drift without mistaking language change for decline.',
      },
      intro: {
        vi: 'Từ "nice" thế kỷ 14 từng có nghĩa là "ngốc nghếch", còn "awful" từng mang nghĩa "đầy kính sợ"! Ngôn ngữ sống luôn nảy nở từ mới và đổi nghĩa cũ từng ngày. Hôm nay bạn khám phá quy luật tiến hóa của vốn từ.',
        en: 'Centuries ago, "nice" meant foolish and "awful" meant awe-inspiring. Living languages constantly coin words and bend meanings. Day 4 explores how the English lexicon evolves.',
      },
      vocab: [
        {
          en: 'neologism',
          ipa: '/niˈɑː.lə.dʒɪ.zəm/',
          vi: 'từ mới được đặt ra hoặc ghép thành để gọi tên hiện tượng mới',
          example: 'Terms like "binge-watch" and "deepfake" began as playful neologisms before entering major dictionaries.',
          exampleVi: 'Các từ như "binge-watch" hay "deepfake" khởi đầu là từ mới vui tai trước khi bước vào các từ điển lớn.',
        },
        {
          en: 'colloquialism',
          ipa: '/kəˈloʊ.kwi.ə.lɪ.zəm/',
          vi: 'cách nói khẩu ngữ thân mật đời thường',
          example: 'Dropping an occasional colloquialism into a keynote can humanize an otherwise dense presentation.',
          exampleVi: 'Chêm một vài cách nói đời thường vào bài phát biểu chính có thể làm phần trình bày dày đặc thông tin trở nên gần gũi hơn.',
        },
        {
          en: 'semantic shift',
          ipa: '/sɪˈmæn.tɪk ʃɪft/',
          vi: 'sự dịch chuyển ngữ nghĩa (một từ cũ dần mang nghĩa mới theo thời gian)',
          example: 'Words like "viral" and "cloud" underwent rapid semantic shift in the internet era.',
          exampleVi: 'Những từ như "viral" và "cloud" đã trải qua sự dịch chuyển ngữ nghĩa rất nhanh trong kỷ nguyên internet.',
        },
        {
          en: 'lexicon',
          ipa: '/ˈlek.sə.kɑːn/',
          vi: 'kho từ vựng của một ngôn ngữ, ngành nghề hoặc cá nhân',
          example: 'Algorithmic platforms accelerate how rapidly youth slang enters the broader English lexicon.',
          exampleVi: 'Các nền tảng thuật toán đẩy nhanh tốc độ tiếng lóng giới trẻ gia nhập kho từ vựng tiếng Anh chung.',
        },
      ],
      patterns: [
        {
          en: 'Every living [lexicon] grows through fresh [neologisms], everyday [colloquialisms], and gradual [semantic shifts].',
          vi: 'Mọi [kho từ vựng] sống động đều phát triển nhờ các [từ mới], [khẩu ngữ đời thường] và sự [dịch chuyển ngữ nghĩa] dần dần.',
        },
      ],
      pronunciation: [
        {
          sound: 'neologism /niˈɑː.lə.dʒɪ.zəm/ · colloquialism /kəˈloʊ.kwi.ə.lɪ.zəm/',
          ipa: '/niˈɑː.lə.dʒɪ.zəm · kəˈloʊ.kwi.ə.lɪ.zəm/',
          tip: {
            vi: 'Nhấn âm OL trong "neologism" và âm LOH trong "colloquialism" (kə-LOH-kwee-ə-liz-əm).',
            en: 'Stress OL in "neologism" and LOH in "colloquialism" (kə-LOH-kwee-ə-liz-əm).',
          },
          example: 'neologism · colloquialism · lexicon',
        },
      ],
      audioLines: [
        'Every generation worries that new slang is ruining the language, yet history tells a livelier story.',
        'Technology and culture spark neologisms whenever existing words fail to capture emerging experiences.',
        'At the same time, semantic shift quietly repurposes familiar terms like "feed," "scroll," and "stream."',
        'A changing lexicon is not decay—it is proof that a language remains nimble and alive.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ về từ tiếng Anh có nghĩa mới trong thời đại mạng xã hội (semantic shift).',
          en: 'Listen and name one English word whose meaning shifted noticeably in the social-media era.',
        },
      ],
      voicePromptEn: 'Neologisms and semantic shifts expand the modern lexicon, proving that colloquialisms keep language alive.',
      voicePromptVi: 'Từ mới và sự dịch chuyển ngữ nghĩa làm giàu kho từ vựng hiện đại, chứng tỏ khẩu ngữ đời thường giữ cho ngôn ngữ luôn sống động.',
      nextDayTeaser: {
        vi: 'Ngày 5: Định kiến giọng điệu (Accent Bias) & Hòa nhập ngôn ngữ nơi công sở!',
        en: 'Day 5: Challenging accent bias and building linguistic inclusion!',
      },
    },
    {
      dayNumber: 5,
      slug: 'linguistic-prejudice-accent-inclusion',
      title: {
        vi: 'Định kiến giọng điệu & Hòa nhập ngôn ngữ nơi công sở',
        en: 'Accent Bias & Linguistic Inclusion',
      },
      subtitle: {
        vi: 'stigma, accommodation, eloquence, inclusive',
        en: 'Separate speaking competence from accent stereotypes',
      },
      goal: {
        vi: 'Bình luận sâu sắc về định kiến giọng nói (linguistic prejudice) và cách xây dựng giao tiếp đa văn hóa công bằng hơn.',
        en: 'Critique accent stigma constructively and advocate communication accommodation in global workplaces.',
      },
      intro: {
        vi: 'Nghiên cứu cho thấy người nghe thường vô thức đánh giá độ tin cậy hay trí tuệ qua giọng vùng miền—một dạng thiên kiến ẩn. Ngày 5 giúp bạn gọi tên định kiến này và đề xuất tinh thần lắng nghe hai chiều.',
        en: 'Studies show listeners unconsciously judge credibility by accent—a hidden social bias. Day 5 explores how global teams replace accent stigma with mutual accommodation and genuine eloquence.',
      },
      vocab: [
        {
          en: 'stigma',
          ipa: '/ˈstɪɡ.mə/',
          vi: 'sự kỳ thị, vết hằn định kiến xã hội',
          example: 'Unchecked accent stigma can silence brilliant specialists in international meetings.',
          exampleVi: 'Sự kỳ thị giọng điệu không được kiểm soát có thể khiến những chuyên gia xuất sắc e ngại lên tiếng trong họp quốc tế.',
        },
        {
          en: 'accommodation',
          ipa: '/əˌkɑː.məˈdeɪ.ʃən/',
          vi: 'sự điều chỉnh phối hợp hai chiều để người đối diện dễ hiểu hơn',
          example: 'Communication accommodation works both ways: clear pacing from speakers and patient listening from audiences.',
          exampleVi: 'Sự điều chỉnh giao tiếp vận hành hai chiều: nhịp nói rõ từ người trình bày và lắng nghe kiên nhẫn từ khán giả.',
        },
        {
          en: 'eloquence',
          ipa: '/ˈel.ə.kwəns/',
          vi: 'tài hùng biện, khả năng diễn đạt mạch lạc, giàu sức thuyết phục',
          example: 'True eloquence rests on clarity of thought and vivid phrasing, regardless of birthplace.',
          exampleVi: 'Sự hùng biện đích thực dựa trên tư duy sáng rõ và cách đặt câu giàu hình ảnh, bất kể quê quán ở đâu.',
        },
        {
          en: 'inclusive',
          ipa: '/ɪnˈkluː.sɪv/',
          vi: 'bao trùm, hòa nhập, tôn trọng sự đa dạng',
          example: 'Inclusive meetings pause briefly for questions rather than rewarding only the fastest talkers.',
          exampleVi: 'Các cuộc họp mang tính hòa nhập dành khoảng lặng cho câu hỏi thay vì chỉ ưu ái người nói nhanh nhất.',
        },
      ],
      patterns: [
        {
          en: 'Dismantling accent [stigma] requires mutual [accommodation] and recognizing [eloquence] in every [inclusive] global voice.',
          vi: 'Xóa bỏ [định kiến] giọng điệu đòi hỏi sự [điều chỉnh phối hợp] hai chiều và ghi nhận [sự mạch lạc thuyết phục] ở mọi giọng nói [hòa nhập] toàn cầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'eloquence /ˈel.ə.kwəns/ · stigma /ˈstɪɡ.mə/',
          ipa: '/ˈel.ə.kwəns · ˈstɪɡ.mə/',
          tip: {
            vi: 'Nhấn âm EL trong "eloquence" (EL-ə-kwəns) và giữ âm /ɡ/ rõ trong "stigma".',
            en: 'Stress EL in "eloquence" (EL-ə-kwəns) and keep /ɡ/ crisp in "stigma".',
          },
          example: 'eloquence · stigma · accommodation',
        },
      ],
      audioLines: [
        'Too often, listeners mistake a familiar prestige accent for expertise while overlooking sharp ideas.',
        'Confronting linguistic stigma starts with separating clear reasoning from superficial accent bias.',
        'Sociolinguists emphasize communication accommodation: slowing idioms slightly while training our ears widely.',
        'In an inclusive workplace, eloquence is measured by insight and clarity—never by where you grew up.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về cách bạn giữ độ rõ ràng (clarity) mà vẫn tự hào về bản sắc giọng nói của mình.',
          en: 'Listen and record a 1-minute talk on balancing clear intelligibility with pride in your natural accent.',
        },
      ],
      voicePromptEn: 'Inclusive global teams replace accent stigma with mutual accommodation and measure eloquence by clarity of thought.',
      voicePromptVi: 'Các đội ngũ toàn cầu hòa nhập thay thế định kiến giọng điệu bằng sự phối hợp hai chiều và đo lường sự thuyết phục bằng tư duy sáng rõ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Bình luận Ngôn ngữ học & Tiếng Anh Toàn cầu!',
        en: 'Day 6: 8-second Speed Drill on linguistics and World Englishes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week344-linguistics-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Ngôn ngữ học & Tiếng Anh Toàn cầu',
        en: 'Speed Drill: Accents & Living Language',
      },
      subtitle: {
        vi: 'idiomatic, regionalism, enunciation, adaptability',
        en: 'Respond in 8 seconds to questions on accents and language shift',
      },
      goal: {
        vi: 'Phản xạ nói trong 8 giây với lập luận ngôn ngữ học sắc bén về thành ngữ vùng, phát âm rõ ràng và khả năng thích nghi.',
        en: 'Deliver sharp 8-second C1 explanations about idioms, regionalisms, and linguistic adaptability.',
      },
      intro: {
        vi: 'Đã đến lúc thử tốc độ phản xạ ngôn ngữ học! Hãy lắng nghe câu hỏi thực tế về giọng điệu, từ lóng và tiếng Anh quốc tế rồi bật câu trả lời chuẩn C1 trong đúng 8 giây.',
        en: 'Time for Week 344 Speed Drill! Answer each question on regional variation, slang, and global English within 8 crisp seconds.',
      },
      vocab: [
        {
          en: 'idiomatic',
          ipa: '/ˌɪd.i.əˈmæt̬.ɪk/',
          vi: 'mang tính thành ngữ tự nhiên như người bản địa',
          example: 'Overusing dense idiomatic expressions can confuse international clients during technical calls.',
          exampleVi: 'Lạm dụng quá nhiều thành ngữ dày đặc có thể gây khó hiểu cho khách hàng quốc tế trong cuộc gọi kỹ thuật.',
        },
        {
          en: 'regionalism',
          ipa: '/ˈriː.dʒən.əl.ɪ.zəm/',
          vi: 'từ ngữ hoặc cách diễn đạt đặc trưng của một vùng địa phương',
          example: 'British and American regionalisms—from "lift" to "elevator"—add color without blocking meaning.',
          exampleVi: 'Các từ địa phương Anh và Mỹ—từ "lift" đến "elevator"—tạo thêm sắc thái mà không cản trở ý nghĩa.',
        },
        {
          en: 'enunciation',
          ipa: '/ɪˌnʌn.siˈeɪ.ʃən/',
          vi: 'sự phát âm rành mạch từng âm tiết',
          example: 'Crisp enunciation of word endings boosts clarity across noisy video calls.',
          exampleVi: 'Sự phát âm rành mạch các âm cuối giúp tăng độ rõ ràng trên những cuộc gọi video nhiều tạp âm.',
        },
        {
          en: 'adaptability',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i/',
          vi: 'khả năng thích nghi linh hoạt theo đối tượng giao tiếp',
          example: 'Linguistic adaptability lets global professionals adjust speed and idioms for diverse rooms.',
          exampleVi: 'Khả năng thích nghi ngôn ngữ giúp chuyên gia toàn cầu điều chỉnh tốc độ và thành ngữ cho phù hợp từng phòng họp đa dạng.',
        },
      ],
      patterns: [
        {
          en: 'Clear [enunciation] and audience [adaptability] turn local [regionalisms] and [idiomatic] speech into bridges rather than barriers.',
          vi: '[Phát âm rành mạch] và [khả năng thích nghi] với người nghe biến [từ địa phương] và cách nói [thành ngữ] thành nhịp cầu thay vì rào cản.',
        },
      ],
      pronunciation: [
        {
          sound: 'enunciation /ɪˌnʌn.siˈeɪ.ʃən/ · idiomatic /ˌɪd.i.əˈmæt̬.ɪk/',
          ipa: '/ɪˌnʌn.siˈeɪ.ʃən · ˌɪd.i.əˈmæt̬.ɪk/',
          tip: {
            vi: 'Nhấn âm AY trong "enunciation" và âm MAT trong "idiomatic".',
            en: 'Stress AY in "enunciation" and MAT in "idiomatic".',
          },
          example: 'enunciation · idiomatic · adaptability',
        },
      ],
      audioLines: [
        'Great global communicators do not abandon their identity; they practice linguistic adaptability.',
        'They pair crisp enunciation with awareness of when regionalisms or dense idiomatic phrasing might confuse listeners.',
        'Even native speakers need to tune down local slang in cross-cultural negotiations.',
        'Practice delivering these linguistic insights concisely in eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu với phát âm rành mạch (crisp enunciation).',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each using crisp enunciation.',
        },
      ],
      voicePromptEn: 'Crisp enunciation and linguistic adaptability ensure regionalisms and idiomatic nuance enrich global conversation.',
      voicePromptVi: 'Sự phát âm rành mạch và khả năng thích nghi ngôn ngữ bảo đảm từ địa phương và sắc thái thành ngữ làm giàu cuộc trò chuyện toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Khách mời Podcast Ngôn ngữ học cùng Host Liam O’Connor!',
        en: 'Day 7: Role-Play a Linguistics Podcast Interview with Host Liam O’Connor!',
      },
      speedDrill: [
        {
          id: 'w344-sd1',
          promptEn: 'A teammate worries their non-native accent makes them sound unprofessional. What reassuring linguistic point do you make?',
          promptVi: 'Một đồng nghiệp lo giọng không phải bản xứ khiến họ kém chuyên nghiệp. Bạn trấn an bằng luận điểm ngôn ngữ học nào?',
          sampleAnswerEn: 'In a global lingua franca, clear enunciation and mutual intelligibility matter far more than erasing your accent.',
          sampleAnswerVi: 'Trong một ngôn ngữ cầu nối toàn cầu, phát âm rành mạch và khả năng hiểu lẫn nhau quan trọng hơn nhiều so với việc xóa giọng gốc.',
          targetSeconds: 8,
        },
        {
          id: 'w344-sd2',
          promptEn: 'Why do linguists reject the claim that internet slang is "destroying" English?',
          promptVi: 'Vì sao các nhà ngôn ngữ học bác bỏ nhận định rằng tiếng lóng internet đang "phá hủy" tiếng Anh?',
          sampleAnswerEn: 'Neologisms and semantic shifts have always enriched the lexicon while speakers still shift registers when formality demands.',
          sampleAnswerVi: 'Từ mới và sự dịch chuyển ngữ nghĩa luôn làm giàu kho từ vựng, trong khi người nói vẫn biết chuyển ngữ vực khi cần trang trọng.',
          targetSeconds: 8,
        },
        {
          id: 'w344-sd3',
          promptEn: 'How can native speakers communicate better on international calls?',
          promptVi: 'Người bản xứ có thể làm gì để giao tiếp hiệu quả hơn trong các cuộc gọi quốc tế?',
          sampleAnswerEn: 'Through communication accommodation—trimming obscure regionalisms and dense idiomatic references for inclusive clarity.',
          sampleAnswerVi: 'Bằng sự điều chỉnh giao tiếp hai chiều—tiết chế từ địa phương khó hiểu và thành ngữ dày đặc để mọi người đều nghe rõ.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week344-linguistics-podcast-roleplay',
      title: {
        vi: 'Nhập vai: Khách mời Podcast Ngôn ngữ học',
        en: 'Role-Play: World Englishes Podcast Interview',
      },
      subtitle: {
        vi: 'descriptive, prescriptive, nuance, fluency',
        en: '6-turn podcast interview with Host Liam O’Connor',
      },
      goal: {
        vi: 'Bảo vệ góc nhìn mô tả khoa học (descriptive linguistics) trong buổi phỏng vấn podcast 6 lượt cùng Host người Ireland Liam O’Connor.',
        en: 'Articulate a descriptive, globally minded perspective on English variation in a 6-turn podcast with Liam O’Connor.',
      },
      intro: {
        vi: 'Bạn là khách mời trên podcast "Living Tongues" cùng Host Liam O’Connor (người nói giọng Dublin rhotic đặc trưng). Hãy trò chuyện 6 lượt đầy thuyết phục về cách tiếng Anh biến đổi khắp thế giới.',
        en: 'You are the featured guest on the "Living Tongues" podcast hosted by Dublin-based linguist Liam O’Connor. Discuss World Englishes, accent stigma, and language change across 6 lively turns.',
      },
      vocab: [
        {
          en: 'descriptive',
          ipa: '/dɪˈskrɪp.tɪv/',
          vi: 'mang tính mô tả (ghi nhận cách ngôn ngữ thực sự được dùng thay vì phán xét đúng–sai cứng nhắc)',
          example: 'Modern dictionaries take a descriptive approach, documenting real usage across communities.',
          exampleVi: 'Các từ điển hiện đại theo hướng mô tả, ghi nhận cách dùng thực tế trong các cộng đồng.',
        },
        {
          en: 'prescriptive',
          ipa: '/prɪˈskrɪp.tɪv/',
          vi: 'mang tính quy phạm áp đặt (ra lệnh phải nói/viết thế nào mới "chuẩn")',
          example: 'Overly prescriptive rules often ignore centuries of natural spoken grammar.',
          exampleVi: 'Các quy tắc áp đặt quá mức thường phớt lờ hàng thế kỷ ngữ pháp khẩu ngữ tự nhiên.',
        },
        {
          en: 'nuance',
          ipa: '/ˈnuː.ɑːns/',
          vi: 'sắc thái tinh tế về nghĩa, giọng điệu hoặc bối cảnh',
          example: 'Regional expressions often preserve cultural nuance that standard paraphrases flatten.',
          exampleVi: 'Các cách diễn đạt vùng miền thường giữ được sắc thái văn hóa mà câu viết chuẩn dễ làm phẳng đi.',
        },
        {
          en: 'fluency',
          ipa: '/ˈfluː.ən.si/',
          vi: 'sự trôi chảy, linh hoạt và tự nhiên khi sử dụng ngôn ngữ',
          example: 'Real fluency combines smooth pacing, rich vocabulary, and sensitivity to your listener.',
          exampleVi: 'Sự trôi chảy thực sự kết hợp nhịp nói mượt mà, vốn từ phong phú và sự tinh tế với người nghe.',
        },
      ],
      patterns: [
        {
          en: 'Taking a [descriptive] rather than rigidly [prescriptive] view reveals how [fluency] thrives on [nuance] and adaptability.',
          vi: 'Chọn góc nhìn [mô tả] thay vì [áp đặt] cứng nhắc cho thấy [sự trôi chảy] phát triển nhờ [sắc thái] và khả năng thích nghi.',
        },
      ],
      pronunciation: [
        {
          sound: 'descriptive /dɪˈskrɪp.tɪv/ · prescriptive /prɪˈskrɪp.tɪv/',
          ipa: '/dɪˈskrɪp.tɪv · prɪˈskrɪp.tɪv/',
          tip: {
            vi: 'Giữ trọng âm ở âm 2 SKRIP trong cả hai từ đối lập: de-SKRIP-tiv và pre-SKRIP-tiv.',
            en: 'Keep stress on SKRIP in both contrasting adjectives: de-SKRIP-tiv vs. pre-SKRIP-tiv.',
          },
          example: 'descriptive · prescriptive · fluency',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Liam O’Connor',
          text: 'Welcome to Living Tongues! Who really owns English now that it serves as a global lingua franca?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Every community that uses it—local vernaculars enrich English faster than dictionary codification can track.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Liam O’Connor',
          text: 'Fair point! Yet people still judge regional accents or features like rhoticity unfairly.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That accent stigma confuses prestige with competence; mutual intelligibility and eloquence matter far more.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Liam O’Connor',
          text: 'So should teachers abandon grammar standards in favor of pure descriptive freedom?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Not abandon—pair descriptive curiosity with register awareness so learners gain both precision and adaptability.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt phỏng vấn Podcast cùng Liam O’Connor và thu âm phần kết luận 1 phút về tương lai tiếng Anh toàn cầu.',
          en: 'Complete the 6-turn podcast interview with Liam O’Connor and record a 1-minute takeaway on World Englishes.',
        },
      ],
      voicePromptEn: 'A descriptive lens celebrates regional nuance and neologisms while cultivating agile register awareness and global fluency.',
      voicePromptVi: 'Lăng kính mô tả trân trọng sắc thái vùng miền và từ mới, đồng thời nuôi dưỡng nhận thức ngữ vực linh hoạt và sự trôi chảy toàn cầu.',
      nextDayTeaser: {
        vi: 'Tuần 345: Hài hước châm biếm (Satire), Chơi chữ & Sắc thái văn hóa ẩn!',
        en: 'Week 345: Satire, Wordplay & Cultural Subtext!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phỏng vấn trên podcast Ngôn ngữ học "Living Tongues" do Liam O’Connor dẫn chương trình.',
          en: 'Guest interview on the "Living Tongues" linguistics podcast hosted by Liam O’Connor.',
        },
        partnerName: 'Liam O’Connor',
        learnerRole: 'Khách mời Ngôn ngữ học (Guest Linguist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for joining Living Tongues! With so many varieties worldwide, does "standard English" even mean one fixed thing anymore?',
            vi: 'Cảm ơn bạn đã tham gia Living Tongues! Với quá nhiều biến thể toàn cầu hiện nay, "tiếng Anh chuẩn" còn chỉ một khuôn mẫu cố định duy nhất nữa không?',
          },
          {
            speaker: 'learner',
            en: 'Hardly—as a global lingua franca, English thrives across diverse vernaculars, where mutual intelligibility outweighs rigid codification.',
            vi: 'Gần như không—với tư cách ngôn ngữ cầu nối toàn cầu, tiếng Anh phát triển qua nhiều tiếng bản địa đa dạng, nơi khả năng hiểu nhau quan trọng hơn chuẩn hóa cứng nhắc.',
            hint: {
              vi: 'Dùng "lingua franca", "vernaculars", "intelligibility", và "codification".',
              en: 'Use "lingua franca", "vernaculars", "intelligibility", and "codification".',
            },
          },
          {
            speaker: 'partner',
            en: 'Hear, hear! Yet accent bias persists—people still attach social prestige to certain dialects over others.',
            vi: 'Chuẩn quá! Thế nhưng định kiến giọng điệu vẫn dai dẳng—người ta vẫn gắn uy tín xã hội cho vài phương ngữ nhất định hơn những giọng khác.',
          },
          {
            speaker: 'learner',
            en: 'Exactly, and sociolinguistics exposes that stigma—real eloquence rests on clarity and accommodation, not imitating one prestige phonology.',
            vi: 'Chính xác, và ngôn ngữ học xã hội phơi bày sự kỳ thị đó—tài hùng biện thật sự nằm ở sự sáng rõ và điều chỉnh hai chiều, chứ không phải bắt chước một âm vị uy tín duy nhất.',
            hint: {
              vi: 'Nhắc tới "sociolinguistics", "stigma", "eloquence", "accommodation", và "phonology".',
              en: 'Include "sociolinguistics", "stigma", "eloquence", "accommodation", and "phonology".',
            },
          },
          {
            speaker: 'partner',
            en: 'And what do you tell prescriptive critics who panic over neologisms and semantic shift online?',
            vi: 'Còn bạn sẽ nói gì với những người theo chủ nghĩa quy phạm hay hoảng hốt trước từ mới và sự dịch chuyển ngữ nghĩa trên mạng?',
          },
          {
            speaker: 'learner',
            en: 'I encourage a descriptive mindset: neologisms keep the lexicon vibrant, while agile code-switching and register awareness preserve nuance and fluency.',
            vi: 'Tôi khuyến khích tư duy mô tả: từ mới giữ cho kho từ vựng sống động, còn chuyển mã linh hoạt và nhận thức ngữ vực giúp bảo toàn sắc thái và sự trôi chảy.',
            hint: {
              vi: 'Dùng "descriptive", "neologisms", "lexicon", "code-switching", "register", và "fluency".',
              en: 'Use "descriptive", "neologisms", "lexicon", "code-switching", "register", and "fluency".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w344-c1',
          label: { vi: 'Thuật ngữ ngôn ngữ học C1', en: 'C1 linguistics vocabulary' },
          description: { vi: 'Dùng chuẩn xác "lingua franca", "phonology", "register", "neologism", "descriptive".', en: 'Applied core linguistics terminology accurately and effortlessly.' },
          maxPoints: 5,
        },
        {
          id: 'w344-c2',
          label: { vi: 'Lập luận khoa học & cởi mở', en: 'Balanced descriptive stance' },
          description: { vi: 'Cân bằng giữa tôn trọng đa dạng giọng vùng miền và chuẩn rõ ràng khi giao tiếp.', en: 'Balanced linguistic diversity with practical intelligibility and register fit.' },
          maxPoints: 5,
        },
        {
          id: 'w344-c3',
          label: { vi: 'Phát âm rành mạch & nhịp podcast', en: 'Podcast fluency & enunciation' },
          description: { vi: 'Giọng tự nhiên, nhấn đúng trọng âm các từ dài như "sociolinguistics", "intelligibility".', en: 'Natural conversational flow with accurate stress on complex academic terms.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_345 = buildWeekLessons({
  weekNumber: 345,
  level: 'Level B2→C1',
  weekTitleVi: 'Hài hước châm biếm, Chơi chữ & Sắc thái văn hóa',
  weekTitleEn: 'Satire, Wordplay & Cultural Subtext',
  days: [
    {
      dayNumber: 1,
      slug: 'satire-irony-social-critique',
      title: {
        vi: 'Nghệ thuật châm biếm (Satire) & Phê bình xã hội tinh tế',
        en: 'Satire, Parody & Pointed Social Critique',
      },
      subtitle: {
        vi: 'satire, caricature, lampoon, parody',
        en: 'Distinguish sharp social satire from light imitation',
      },
      goal: {
        vi: 'Phân biệt chính xác các hình thức châm biếm (satire, parody, caricature, lampoon) và mục đích phê bình văn hóa đằng sau tiếng cười.',
        en: 'Differentiate satire, parody, and caricature while analyzing their social commentary at C1 level.',
      },
      intro: {
        vi: 'Ở trình độ C1, hiểu tiếng Anh không chỉ là hiểu nghĩa đen trên mặt chữ, mà còn là đọc ra lưỡi dao sắc bén ẩn trong tiếng cười. Tuần 345 mở đầu bằng nghệ thuật châm biếm (satire)—vũ khí phê bình quyền lực và thói hư tật xấu qua hài hước.',
        en: 'At C1, true fluency means catching the critique hidden inside humor. Week 345 opens with satire—the craft of exposing folly, hypocrisy, and institutional absurdity through wit.',
      },
      vocab: [
        {
          en: 'satire',
          ipa: '/ˈsæt.aɪr/',
          vi: 'nghệ thuật trào phúng, châm biếm nhằm phê bình thói hư tật xấu hoặc bất cập xã hội',
          example: 'Effective political satire exaggerates absurdity until viewers recognize real-world contradictions.',
          exampleVi: 'Châm biếm chính trị hiệu quả phóng đại sự phi lý cho đến khi khán giả nhận ra mâu thuẫn ngoài đời thật.',
        },
        {
          en: 'caricature',
          ipa: '/ˈker.ə.kə.tʃʊr/',
          vi: 'tranh hoặc chân dung biếm họa (phóng đại một nét đặc trưng để gây cười hoặc chế giễu)',
          example: 'Late-night sketches often reduce complex policies into a snappy two-minute caricature.',
          exampleVi: 'Các tiểu phẩm hài đêm khuya thường thu gọn chính sách phức tạp thành một bức biếm họa chớp nhoáng dài hai phút.',
        },
        {
          en: 'lampoon',
          ipa: '/læmˈpuːn/',
          vi: 'chế giễu công khai, đả kích hài hước',
          example: 'The editorial cartoon lampooned corporate buzzwords that say nothing in twenty syllables.',
          exampleVi: 'Tranh biếm họa tòa soạn đã chế giễu thứ thuật ngữ sáo rỗng doanh nghiệp nói dài dòng mà chẳng mang nghĩa gì.',
        },
        {
          en: 'parody',
          ipa: '/ˈper.ə.di/',
          vi: 'tác phẩm nhại phong cách (bắt chước hình thức quen thuộc để tạo hiệu ứng hài hước)',
          example: 'The comedy channel released a deadpan parody of overly dramatic smartphone launch keynotes.',
          exampleVi: 'Kênh hài đã tung một video nhại giọng tỉnh bơ các buổi ra mắt điện thoại làm quá kịch tính.',
        },
      ],
      patterns: [
        {
          en: 'While [parody] playfully mimics style, sharp [satire] uses [caricature] to [lampoon] institutional hypocrisy.',
          vi: 'Trong khi [tác phẩm nhại] bắt chước phong cách cho vui, [châm biếm] sắc sảo dùng [biếm họa] để [đả kích hài hước] sự đạo đức giả của thể chế.',
        },
      ],
      pronunciation: [
        {
          sound: 'satire /ˈsæt.aɪr/ · caricature /ˈker.ə.kə.tʃʊr/',
          ipa: '/ˈsæt.aɪr · ˈker.ə.kə.tʃʊr/',
          tip: {
            vi: 'Đọc "satire" là SAT-ire (vần với "fire"); nhấn âm đầu KER trong "caricature".',
            en: 'Say "satire" as SAT-ire (rhymes with "fire"); stress KER in "caricature".',
          },
          example: 'satire · caricature · parody',
        },
      ],
      audioLines: [
        'People often lump parody and satire together, yet their targets differ sharply.',
        'Parody borrows a recognizable style—a thriller trailer or tech keynote—simply for playful exaggeration.',
        'Satire aims higher: it uses irony or caricature to lampoon arrogance, complacency, or social absurdity.',
        'When satire misses its mark, audiences stay confused; when it lands, laughter sparks sudden reflection.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ về sự khác biệt giữa "parody" và "satire" trong phim ảnh hoặc báo chí.',
          en: 'Listen and explain aloud one example separating playful parody from pointed satire.',
        },
      ],
      voicePromptEn: 'Whereas parody mimics familiar formats, pointed satire uses caricature to lampoon genuine social flaws.',
      voicePromptVi: 'Trong khi tác phẩm nhại bắt chước khuôn mẫu quen thuộc, châm biếm sắc sảo dùng biếm họa để đả kích những bất cập xã hội có thật.',
      nextDayTeaser: {
        vi: 'Ngày 2: Hài hước khô khan (Dry Wit) & Bài kiểm tra nghe bắt sóng hàm ý!',
        en: 'Day 2: Dry wit, deadpan humor, and your Week 345 Listening Quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'dry-wit-wry-irony-listening',
      title: {
        vi: 'Hài hước khô khan (Dry Wit) & Bắt sóng ý tại ngôn ngoại',
        en: 'Dry Wit, Wry Irony & Implicit Subtext',
      },
      subtitle: {
        vi: 'dry wit, wry, facetious, deadpan',
        en: 'Listen for understated irony masked behind a serious tone',
      },
      goal: {
        vi: 'Nghe nhận diện sự mỉa mai tinh tế, giọng mặt lạnh (deadpan) và câu đùa nửa thật nửa giả qua Listening Quiz 3 câu.',
        en: 'Detect dry wit, wry humor, and facetious remarks via vocal cues in a 3-item C1 listening quiz.',
      },
      intro: {
        vi: 'Không phải câu đùa nào cũng đi kèm tiếng cười hay nháy mắt. Trong văn hóa Anh–Mỹ–Úc, "dry wit" thường được thốt ra bằng giọng thản nhiên như đọc bản tin thời tiết. Hôm nay bạn luyện tai nghe đọc vị tầng nghĩa này.',
        en: 'Not every joke announces itself with a grin. In English comedy and conversation, dry wit often sounds completely matter-of-fact. Train your ear to catch subtle irony in today’s quiz.',
      },
      vocab: [
        {
          en: 'dry wit',
          ipa: '/draɪ wɪt/',
          vi: 'khiếu hài hước khô khan, thâm thúy, không phô trương biểu cảm',
          example: 'Her dry wit turned a three-hour budget review into the sharpest meeting of the week.',
          exampleVi: 'Khiếu hài hước thâm thúy của cô ấy biến buổi rà soát ngân sách ba tiếng thành cuộc họp sắc sảo nhất tuần.',
        },
        {
          en: 'wry',
          ipa: '/raɪ/',
          vi: 'cười nhếch mép chua chát, mỉa mai nhẹ nhàng trước sự trớ trêu',
          example: 'He offered a wry smile when the "paperless office" memo arrived as a printed handout.',
          exampleVi: 'Anh ấy nở nụ cười mỉa mai nhẹ khi thông báo "văn phòng không giấy" được phát dưới dạng bản in.',
        },
        {
          en: 'facetious',
          ipa: '/fəˈsiː.ʃəs/',
          vi: 'đùa cợt thiếu nghiêm túc vào lúc không hợp lắm (hoặc cố tình nói đùa cho nhẹ)',
          example: 'Do not take that comment literally—she was only being facetious about moving to Antarctica.',
          exampleVi: 'Đừng hiểu câu đó theo nghĩa đen—cô ấy chỉ đùa cợt về chuyện dọn sang Nam Cực thôi.',
        },
        {
          en: 'deadpan',
          ipa: '/ˈded.pæn/',
          vi: 'mặt lạnh, giọng tỉnh bơ hoàn toàn không lộ cảm xúc khi nói đùa',
          example: 'Comedians who master deadpan delivery let the absurdity of the sentence do all the work.',
          exampleVi: 'Các diễn viên hài làm chủ giọng tỉnh bơ để chính sự phi lý của câu nói tự tạo tiếng cười.',
        },
      ],
      patterns: [
        {
          en: 'Delivered with [deadpan] restraint, a [wry] remark of [dry wit] can easily confuse listeners who miss its [facetious] tone.',
          vi: 'Được thốt ra với vẻ [tỉnh bơ] tiết chế, một nhận xét [châm biếm nhẹ] đầy [hài hước khô khan] rất dễ làm người nghe hiểu lầm nếu lỡ mất giọng [đùa cợt].',
        },
      ],
      pronunciation: [
        {
          sound: 'wry /raɪ/ · facetious /fəˈsiː.ʃəs/',
          ipa: '/raɪ · fəˈsiː.ʃəs/',
          tip: {
            vi: 'Chữ "w" câm trong "wry" (đọc y hệt "rye"); nhấn âm SEE trong "facetious" (fə-SEE-shəs).',
            en: 'Silent "w" in "wry" (sounds like "rye"); stress SEE in "facetious" (fə-SEE-shəs).',
          },
          example: 'wry · facetious · deadpan',
        },
      ],
      audioLines: [
        'Dry wit thrives on contrast: the wilder the claim, the calmer the speaker’s voice.',
        'When a colleague sighs with wry amusement that "nothing inspires creativity like a surprise 5 p.m. deadline," read the irony.',
        'Deadpan delivery avoids winking, trusting listeners to catch the gap between literal words and reality.',
        'Still, being facetious during tense moments backfires if teammates take an absurd remark at face value.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, hoàn thành 3 câu hỏi Listening Quiz và đọc thử câu ví dụ với giọng tỉnh bơ (deadpan).',
          en: 'Listen, pass the 3-item quiz, and practice delivering one wry remark in calm deadpan tone.',
        },
      ],
      voicePromptEn: 'Dry wit relies on wry irony and deadpan timing, though facetious comments fail if taken at face value.',
      voicePromptVi: 'Hài hước khô khan dựa vào sự mỉa mai nhẹ nhàng và nhịp mặt lạnh, dù câu đùa cợt sẽ phản tác dụng nếu bị hiểu theo nghĩa đen.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chơi chữ (Wordplay), Puns & Tầng nghĩa kép trong truyền thông!',
        en: 'Day 3: Wordplay, puns, and double meanings in headlines and speech!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các nhận định về hài hước khô khan và chọn câu trả lời đúng nhất.',
          en: 'Listen to the insights on dry wit and select the most accurate option.',
        },
        items: [
          {
            id: 'w345-d2-q1',
            audioText: 'Dry wit thrives on contrast: the wilder the claim, the calmer the speaker’s voice.',
            question: {
              vi: 'Điều gì tạo nên sức hút của "dry wit" (hài hước khô khan)?',
              en: 'What creates the comedic effect in dry wit?',
            },
            options: [
              'Loud laughter right before the punchline',
              'Contrast between an exaggerated claim and a calm, steady voice',
              'Explaining the joke immediately afterward',
              'Using rapid hand gestures to emphasize every word',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự tương phản giữa nội dung phóng đại/trớ trêu và giọng nói điềm tĩnh tạo nên hiệu ứng dry wit.',
              en: 'Contrast between an extreme claim and calm delivery creates dry wit.',
            },
          },
          {
            id: 'w345-d2-q2',
            audioText: 'Deadpan delivery avoids winking, trusting listeners to catch the gap between literal words and reality.',
            question: {
              vi: 'Phong cách "deadpan" đòi hỏi người nghe phải tự nhận ra điều gì?',
              en: 'What does deadpan delivery trust listeners to recognize?',
            },
            options: [
              'Hidden grammar mistakes in the sentence',
              'The contrast between literal phrasing and actual reality',
              'Which famous movie the quote comes from',
              'Whether the speaker is feeling exhausted',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Người nói giọng tỉnh bơ tin tưởng người nghe tự thấy khoảng cách giữa nghĩa đen câu chữ và thực tế.',
              en: 'Listeners must notice the mismatch between literal words and real-world reality.',
            },
          },
          {
            id: 'w345-d2-q3',
            audioText: 'Still, being facetious during tense moments backfires if teammates take an absurd remark at face value.',
            question: {
              vi: 'Khi nào việc đùa cợt (being facetious) dễ gây phản tác dụng?',
              en: 'When can being facetious backfire at work?',
            },
            options: [
              'When audiences expect dry academic statistics',
              'When stressed teammates interpret an absurd joke literally',
              'When everyone already shares the same cultural background',
              'When the speaker smiles too warmly',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Trong lúc căng thẳng, đồng nghiệp có thể hiểu theo nghĩa đen (at face value) một câu nói đùa vô lý.',
              en: 'It backfires when teammates take an absurdly facetious remark literally.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'wordplay-puns-double-meanings',
      title: {
        vi: 'Chơi chữ, Đồng âm (Puns) & Đa nghĩa trong truyền thông',
        en: 'Wordplay, Puns & Double Meanings',
      },
      subtitle: {
        vi: 'wordplay, pun, ambiguity, double entendre',
        en: 'Decode clever headlines, slogans, and double meanings',
      },
      goal: {
        vi: 'Giải mã cơ chế chơi chữ dựa trên từ đồng âm hoặc đa nghĩa trong tiêu đề báo chí, quảng cáo và đối thoại thông minh.',
        en: 'Decode puns, deliberate ambiguity, and double meanings across journalism, branding, and banter.',
      },
      intro: {
        vi: 'Tiêu đề báo tiếng Anh—nhất là trên The Economist hay các trang thể thao—cực kỳ chuộng chơi chữ dựa vào sự đa nghĩa (ambiguity). Hôm nay bạn học cách giải mã và tạo một câu chơi chữ duyên dáng.',
        en: 'English headlines and clever ads adore wordplay built on overlapping sounds and double meanings. Day 3 unpacks how ambiguity becomes wit rather than confusion.',
      },
      vocab: [
        {
          en: 'wordplay',
          ipa: '/ˈwɜːrd.pleɪ/',
          vi: 'nghệ thuật chơi chữ thông minh dựa trên âm thanh hoặc đa nghĩa',
          example: 'Newspaper headline writers rely on punchy wordplay to hook busy commuters in seconds.',
          exampleVi: 'Người viết tiêu đề báo dựa vào lối chơi chữ gọn sắc để thu hút người đi làm bận rộn chỉ trong vài giây.',
        },
        {
          en: 'pun',
          ipa: '/pʌn/',
          vi: 'câu chơi chữ dùng một từ có hai nghĩa hoặc hai từ phát âm gần giống nhau',
          example: 'Calling a bakery newsletter "daily bread" is an obvious pun, yet still charming in small doses.',
          exampleVi: 'Gọi bản tin tiệm bánh là "daily bread" là lối chơi chữ khá lộ, nhưng dùng vừa phải vẫn rất duyên.',
        },
        {
          en: 'ambiguity',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          vi: 'tính đa nghĩa, mơ hồ (cố ý trong văn chương/hài hước hoặc vô ý trong văn bản)',
          example: 'While legal contracts banish ambiguity, comedy and poetry actively play with it.',
          exampleVi: 'Trong khi hợp đồng pháp lý loại bỏ tính đa nghĩa, hài kịch và thơ ca lại chủ động đùa nghịch với nó.',
        },
        {
          en: 'double entendre',
          ipa: '/ˌdʌb.əl ɑːnˈtɑːn.drə/',
          vi: 'câu nói hai tầng nghĩa (một nghĩa ngây thơ bề mặt, một nghĩa ẩn táo bạo hoặc châm biếm)',
          example: 'Classic stage comedies hid sly double entendres inside seemingly polite drawing-room dialogue.',
          exampleVi: 'Hài kịch sân khấu cổ điển thường giấu những câu hai nghĩa tinh quái bên trong lời thoại phòng khách tưởng chừng lịch sự.',
        },
      ],
      patterns: [
        {
          en: 'Clever [wordplay] turns lexical [ambiguity] into a crisp [pun] or playful [double entendre].',
          vi: 'Lối [chơi chữ] thông minh biến [tính đa nghĩa] từ vựng thành một [câu chơi chữ] gọn sắc hoặc [câu hai nghĩa] đầy dí dỏm.',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/ · double entendre /ˌdʌb.əl ɑːnˈtɑːn.drə/',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i · ˌdʌb.əl ɑːnˈtɑːn.drə/',
          tip: {
            vi: 'Nhấn âm GYOO trong "ambiguity"; đọc cụm mượn tiếng Pháp "entendre" là ahn-TAHN-drə.',
            en: 'Stress GYOO in "ambiguity"; pronounce French loanword "entendre" as ahn-TAHN-drə.',
          },
          example: 'ambiguity · wordplay · double entendre',
        },
      ],
      audioLines: [
        'In technical writing, ambiguity is a flaw; in wordplay, ambiguity is the entire engine of delight.',
        'A pun works by colliding two meanings of one sound—like "time flies like an arrow; fruit flies like a banana."',
        'Meanwhile, a sly double entendre lets a sentence sound innocent on the surface while winking underneath.',
        'Once you notice sound-alike roots and idioms, English headlines suddenly sparkle with hidden jokes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh câu chơi chữ nổi tiếng: "Time flies like an arrow; fruit flies like a banana."',
          en: 'Listen and explain aloud how the two meanings of "flies" and "like" create that classic pun.',
        },
      ],
      voicePromptEn: 'Skillful wordplay exploits lexical ambiguity to craft memorable puns and sly double entendres.',
      voicePromptVi: 'Nghệ thuật chơi chữ khéo léo khai thác tính đa nghĩa từ vựng để tạo nên những câu chơi chữ đáng nhớ và tầng nghĩa kép tinh tế.',
      nextDayTeaser: {
        vi: 'Ngày 4: Uyển ngữ (Euphemism) & Đọc vị hàm ý ngoại giao ẩn sau sự lịch thiệp!',
        en: 'Day 4: Euphemisms, innuendo, and reading between polite lines!',
      },
    },
    {
      dayNumber: 4,
      slug: 'euphemisms-diplomatic-subtext',
      title: {
        vi: 'Uyển ngữ (Euphemism) & Tầng nghĩa ẩn sau sự lịch thiệp',
        en: 'Euphemisms & Diplomatic Subtext',
      },
      subtitle: {
        vi: 'euphemism, innuendo, read between the lines, oblique',
        en: 'Decode softened corporate, political, and social phrasing',
      },
      goal: {
        vi: 'Nhận diện uyển ngữ (euphemism) và cách nói vòng vo ngoại giao để hiểu đúng thông điệp thật mà không bị "ru ngủ" bởi từ ngữ mượt mà.',
        en: 'Spot corporate and diplomatic euphemisms accurately and articulate what they conceal.',
      },
      intro: {
        vi: 'Khi thông cáo báo chí viết "rightsizing the workforce" thay vì sa thải, hay nhà ngoại giao nhận xét "a frank exchange of views" thay vì tranh cãi nảy lửa, đó là uyển ngữ và lối nói ẩn ý. Ngày 4 giúp bạn đọc vị giữa các dòng chữ.',
        en: 'When press releases say "rightsizing" instead of layoffs or diplomats note "a frank exchange of views" after a clash, euphemism is at work. Day 4 trains you to read between polite lines.',
      },
      vocab: [
        {
          en: 'euphemism',
          ipa: '/ˈjuː.fə.mɪ.zəm/',
          vi: 'uyển ngữ (cách nói trại đi nhẹ nhàng hơn để thay cho từ ngữ thô ráp, nhạy cảm)',
          example: '"Career transition services" is a polite corporate euphemism for outplacement after layoffs.',
          exampleVi: '"Dịch vụ chuyển đổi nghề nghiệp" là uyển ngữ lịch sự của doanh nghiệp cho hỗ trợ tìm việc sau cắt giảm nhân sự.',
        },
        {
          en: 'innuendo',
          ipa: '/ˌɪn.juˈen.doʊ/',
          vi: 'lời ám chỉ ngầm (thường mang ý chê bai hoặc ẩn ý kín đáo)',
          example: 'Responsible journalism relies on documented evidence rather than vague innuendo.',
          exampleVi: 'Báo chí có trách nhiệm dựa vào bằng chứng xác thực chứ không dựa vào những lời ám chỉ mơ hồ.',
        },
        {
          en: 'read between the lines',
          ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
          vi: 'đọc hiểu hàm ý ẩn sâu giữa các dòng chữ',
          example: 'Reading between the lines of the quarterly letter, investors sensed growing caution about supply costs.',
          exampleVi: 'Đọc kỹ hàm ý trong bức thư quý, nhà đầu tư cảm nhận được sự dè dặt ngày càng tăng về chi phí cung ứng.',
        },
        {
          en: 'oblique',
          ipa: '/əˈbliːk/',
          vi: 'gián tiếp, nói vòng vo, không đi thẳng vào vấn đề',
          example: 'Her oblique reference to "scheduling discipline" clearly targeted chronically late teammates.',
          exampleVi: 'Lời nhắc khéo gián tiếp của cô ấy về "kỷ luật giờ giấc" rõ ràng nhắm vào những đồng nghiệp hay trễ.',
        },
      ],
      patterns: [
        {
          en: 'When corporate memos rely on [euphemisms] and [oblique] phrasing, readers must [read between the lines] without inventing baseless [innuendo].',
          vi: 'Khi thông báo doanh nghiệp dùng nhiều [uyển ngữ] và cách nói [vòng vo], người đọc phải [đọc vị hàm ý] nhưng không suy diễn [ám chỉ] vô căn cứ.',
        },
      ],
      pronunciation: [
        {
          sound: 'euphemism /ˈjuː.fə.mɪ.zəm/ · oblique /əˈbliːk/',
          ipa: '/ˈjuː.fə.mɪ.zəm · əˈbliːk/',
          tip: {
            vi: 'Đọc "euphemism" bắt đầu bằng YOO-fə-miz-əm; nhấn âm BLEEK trong "oblique" (ə-BLEEK).',
            en: 'Start "euphemism" with YOO-fə-miz-əm; stress BLEEK in "oblique" (ə-BLEEK).',
          },
          example: 'euphemism · innuendo · oblique',
        },
      ],
      audioLines: [
        'Diplomatic and corporate English frequently softens uncomfortable realities behind polished euphemisms.',
        'Words like "streamlining" or "candid discussions" invite experienced readers to read between the lines.',
        'While oblique phrasing preserves face during sensitive negotiations, excessive vagueness erodes public trust.',
        'Know the difference between tactful softened speech and manipulative spin or unverified innuendo.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và dịch nghĩa thẳng cho 2 uyển ngữ quen thuộc: "creative differences" và "let go".',
          en: 'Listen and state aloud the plain, direct meaning behind "creative differences" and "be let go."',
        },
      ],
      voicePromptEn: 'Spotting euphemisms and oblique phrasing lets you read between the lines while staying alert to unfair innuendo.',
      voicePromptVi: 'Nhận ra uyển ngữ và cách nói gián tiếp giúp bạn đọc vị giữa các dòng chữ mà vẫn tỉnh táo trước những lời ám chỉ thiếu công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ranh giới hài hước & Căn chỉnh theo bối cảnh đa văn hóa!',
        en: 'Day 5: Cultural boundaries, punching up, and humor calibration!',
      },
    },
    {
      dayNumber: 5,
      slug: 'humor-boundaries-cultural-calibration',
      title: {
        vi: 'Ranh giới hài hước & Điều chỉnh theo bối cảnh văn hóa',
        en: 'Humor Boundaries & Cultural Calibration',
      },
      subtitle: {
        vi: 'punch up, tone-deaf, repartee, tactful',
        en: 'Keep wit sharp, generous, and culturally astute',
      },
      goal: {
        vi: 'Phân tích nguyên tắc hài hước có đạo đức ("punch up, not down") và tránh các lỗi đùa vô duyên thiếu nhạy cảm văn hóa (tone-deaf).',
        en: 'Articulate why ethical satire punches up and how tactful speakers adapt wit across cultures.',
      },
      intro: {
        vi: 'Ranh giới giữa một câu đối đáp thông minh (repartee) và một bình luận vô duyên (tone-deaf) đôi khi rất mong manh—đặc biệt trong môi trường đa quốc gia. Ngày 5 giúp bạn hoàn thiện la bàn văn hóa khi dùng hài hước C1.',
        en: 'The line between sparkling repartee and a tone-deaf misfire can be razor-thin in international rooms. Day 5 refines your cultural compass for C1 wit.',
      },
      vocab: [
        {
          en: 'punch up',
          ipa: '/pʌntʃ ʌp/',
          vi: 'châm biếm nhắm lên phía quyền lực hoặc hệ thống (tránh cười cợt người yếu thế)',
          example: 'Great satire punches up at unchecked power rather than mocking vulnerable communities.',
          exampleVi: 'Châm biếm xuất sắc nhắm mũi dùi vào quyền lực thiếu kiểm soát thay vì chế giễu những cộng đồng yếu thế.',
        },
        {
          en: 'tone-deaf',
          ipa: '/ˈtoʊn.def/',
          vi: 'thiếu nhạy cảm trước hoàn cảnh, nói đùa hoặc phát ngôn lệch pha gây phản cảm',
          example: 'Joking about luxury vacations right after budget cuts felt hopelessly tone-deaf.',
          exampleVi: 'Đùa về kỳ nghỉ xa xỉ ngay sau khi cắt giảm ngân sách nghe thật sự thiếu nhạy cảm với hoàn cảnh.',
        },
        {
          en: 'repartee',
          ipa: '/ˌrep.ɑːrˈtiː/',
          vi: 'màn đối đáp nhanh trí, dí dỏm qua lại đầy duyên dáng',
          example: 'Their lively repartee on stage charmed the audience before the serious Q&A began.',
          exampleVi: 'Màn đối đáp nhanh trí đầy duyên dáng của họ trên sân khấu chinh phục khán giả trước phần hỏi đáp nghiêm túc.',
        },
        {
          en: 'tactful',
          ipa: '/ˈtækt.fəl/',
          vi: 'khéo léo, tinh tế biết giữ thể diện và cảm xúc người khác',
          example: 'A tactful moderator defused the awkward silence with a gentle, self-deprecating aside.',
          exampleVi: 'Người điều phối khéo léo đã hóa giải khoảng lặng gượng gạo bằng một câu tự trào nhẹ nhàng.',
        },
      ],
      patterns: [
        {
          en: 'To avoid sounding [tone-deaf], [tactful] speakers [punch up] at shared absurdities and keep [repartee] generous.',
          vi: 'Để tránh trở nên [lệch pha thiếu nhạy cảm], người nói [khéo léo] chỉ [châm biếm hướng lên] những điều phi lý chung và giữ [màn đối đáp] rộng lượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'repartee /ˌrep.ɑːrˈtiː/ · tactful /ˈtækt.fəl/',
          ipa: '/ˌrep.ɑːrˈtiː · ˈtækt.fəl/',
          tip: {
            vi: 'Nhấn âm cuối TEE trong "repartee" (rep-ar-TEE); giữ âm /kt/ trước "-ful" trong "tactful".',
            en: 'Stress final TEE in "repartee" (rep-ar-TEE); keep /kt/ clear before "-ful" in "tactful".',
          },
          example: 'repartee · tactful · tone-deaf',
        },
      ],
      audioLines: [
        'Humor is deeply cultural: what counts as affectionate teasing in one country may sting in another.',
        'Seasoned satirists follow a simple compass—punch up at pomposity and power, never down at hardship.',
        'In global workplaces, tactful repartee builds camaraderie without leaving anyone alienated or mocked.',
        'Checking the emotional temperature of the room saves even clever speakers from a tone-deaf blunder.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút về 1 nguyên tắc giúp hài hước trở thành cầu nối văn hóa an toàn.',
          en: 'Listen and record a 1-minute talk on one principle that keeps humor safe and welcoming across cultures.',
        },
      ],
      voicePromptEn: 'Tactful repartee avoids tone-deaf misfires by punching up at shared absurdities rather than mocking people.',
      voicePromptVi: 'Màn đối đáp khéo léo tránh được sự lệch pha thiếu nhạy cảm bằng cách châm biếm những điều phi lý chung thay vì chế giễu con người.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — Giải mã châm biếm & Đối đáp sắc sảo!',
        en: 'Day 6: 8-second Speed Drill on decoding satire and witty repartee!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week345-satire-wordplay-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giải mã Châm biếm & Sắc thái văn hóa',
        en: 'Speed Drill: Decoding Satire & Subtext',
      },
      subtitle: {
        vi: 'quip, caustic, tongue-in-cheek, cleverness',
        en: 'Spot hidden irony and calibrate responses in 8 seconds',
      },
      goal: {
        vi: 'Phản ứng tức thì trong 8 giây trước các câu đùa mỉa mai, uyển ngữ công sở và ranh giới châm biếm chuẩn C1.',
        en: 'Respond incisively within 8 seconds to ironic quips, euphemisms, and cultural humor dilemmas.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 345! Bạn cần nhận ra nhanh đâu là lời trêu chọc thiện chí (tongue-in-cheek), đâu là châm biếm cay nghiệt (caustic) và ứng biến lịch thiệp trong 8 giây.',
        en: 'Time for Week 345 Speed Drill! Distinguish playful tongue-in-cheek banter from caustic barbs and respond with poised C1 wit in 8 seconds.',
      },
      vocab: [
        {
          en: 'quip',
          ipa: '/kwɪp/',
          vi: 'câu nói đùa ngắn, sắc và thông minh ngay tại chỗ',
          example: 'His quick quip about Monday coffee broke the tension before the audit review.',
          exampleVi: 'Câu nói đùa nhanh trí của anh ấy về cà phê sáng thứ Hai đã phá tan căng thẳng trước buổi kiểm toán.',
        },
        {
          en: 'caustic',
          ipa: '/ˈkɑː.stɪk/',
          vi: 'cay nghiệt, châm chọc sắc lạnh làm đau lòng',
          example: 'Caustic sarcasm often damages team morale even when the point underneath is valid.',
          exampleVi: 'Sự mỉa mai cay nghiệt thường làm tổn hại tinh thần nhóm ngay cả khi ý bên dưới có phần đúng.',
        },
        {
          en: 'tongue-in-cheek',
          ipa: '/ˌtʌŋ.ɪnˈtʃiːk/',
          vi: 'nửa đùa nửa thật, hài hước nhẹ nhàng không ác ý',
          example: 'Their "survival guide for endless Zoom calls" was a tongue-in-cheek tribute to remote work.',
          exampleVi: 'Cuốn "cẩm nang sinh tồn qua các cuộc gọi Zoom vô tận" là lời tri ân nửa đùa nửa thật dành cho làm việc từ xa.',
        },
        {
          en: 'cleverness',
          ipa: '/ˈklev.ɚ.nəs/',
          vi: 'sự lanh lợi, khéo léo trí tuệ (đôi khi có sắc thái khoe khéo nếu thiếu chân thành)',
          example: 'Audiences value genuine empathy and clarity over flashy verbal cleverness alone.',
          exampleVi: 'Khán giả trân trọng sự thấu cảm chân thành và sáng rõ hơn là chỉ khoe mẽ sự khéo léo ngôn từ.',
        },
      ],
      patterns: [
        {
          en: 'A light [tongue-in-cheek] [quip] builds warmth, whereas [caustic] [cleverness] at a colleague’s expense destroys trust.',
          vi: 'Một [câu đùa ngắn] [nửa thật nửa đùa] nhẹ nhàng tạo sự ấm áp, còn [sự sắc sảo] [cay nghiệt] lấy đồng nghiệp làm trò cười sẽ phá hủy niềm tin.',
        },
      ],
      pronunciation: [
        {
          sound: 'caustic /ˈkɑː.stɪk/ · quip /kwɪp/',
          ipa: '/ˈkɑː.stɪk · kwɪp/',
          tip: {
            vi: 'Đọc "caustic" với nguyên âm mở /ɑː/ (KAW-stik) và bật âm tròn môi /kw/ trong "quip".',
            en: 'Say "caustic" as KAW-stik and round /kw/ cleanly in "quip".',
          },
          example: 'caustic · quip · tongue-in-cheek',
        },
      ],
      audioLines: [
        'A well-timed tongue-in-cheek quip signals confidence and warmth in equal measure.',
        'By contrast, caustic humor trades long-term rapport for a fleeting burst of cleverness.',
        'Reading cultural subtext means spotting both playful wordplay and hidden corporate euphemisms instantly.',
        'Ready for three rapid-fire scenarios? Keep your delivery crisp and composed in eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 tình huống Speed Drill trong 8 giây/câu mà không ngập ngừng.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each with crisp, poised delivery.',
        },
      ],
      voicePromptEn: 'Warm, tongue-in-cheek quips win trust, whereas caustic cleverness undermines rapport across cultures.',
      voicePromptVi: 'Những câu đùa nửa thật nửa vui ấm áp giành được niềm tin, còn sự sắc sảo cay nghiệt lại làm xói mòn thiện cảm đa văn hóa.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Biên tập chuyên mục Châm biếm & Văn hóa cùng Tổng biên tập Evelyn Shaw!',
        en: 'Day 7: Role-Play a Satire Column Editorial Pitch with Editor Evelyn Shaw!',
      },
      speedDrill: [
        {
          id: 'w345-sd1',
          promptEn: 'A company memo announces "organizational realignment to maximize synergies." What does reading between the lines tell you?',
          promptVi: 'Thông báo công ty viết "tái cân chỉnh tổ chức để tối đa hóa cộng hưởng". Đọc vị hàm ý cho bạn biết điều gì?',
          sampleAnswerEn: 'Those phrases look like classic corporate euphemisms signaling restructuring or likely layoffs beneath oblique wording.',
          sampleAnswerVi: 'Đó là những uyển ngữ doanh nghiệp điển hình báo hiệu tái cơ cấu hoặc cắt giảm nhân sự ẩn dưới câu chữ vòng vo.',
          targetSeconds: 8,
        },
        {
          id: 'w345-sd2',
          promptEn: 'Why is a tongue-in-cheek joke about your own coffee addiction safer than a caustic quip about a coworker?',
          promptVi: 'Vì sao một câu đùa về thói quen nghiện cà phê của chính mình an toàn hơn câu châm chọc sắc lạnh nhắm vào đồng nghiệp?',
          sampleAnswerEn: 'Because self-directed tongue-in-cheek humor stays tactful, whereas caustic cleverness risks sounding tone-deaf and hurting trust.',
          sampleAnswerVi: 'Vì đùa tự trào vẫn giữ được sự khéo léo, còn châm chọc cay nghiệt dễ trở nên vô duyên và làm tổn hại niềm tin.',
          targetSeconds: 8,
        },
        {
          id: 'w345-sd3',
          promptEn: 'How does effective satire differ from mere parody in journalism or television?',
          promptVi: 'Châm biếm (satire) hiệu quả khác với nhại phong cách (parody) đơn thuần trên báo chí hoặc truyền hình ở điểm nào?',
          sampleAnswerEn: 'While parody playfully imitates style, satire punches up with irony or caricature to expose real institutional flaws.',
          sampleAnswerVi: 'Trong khi parody bắt chước phong cách cho vui, satire châm biếm hướng lên bằng mỉa mai hoặc biếm họa để phơi bày bất cập thật.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week345-editorial-pitch-roleplay',
      title: {
        vi: 'Nhập vai: Họp biên tập chuyên mục Châm biếm & Văn hóa',
        en: 'Role-Play: Satire & Culture Column Pitch',
      },
      subtitle: {
        vi: 'editorial, subversive, resonance, calibrate',
        en: '6-turn newsroom pitch with Senior Editor Evelyn Shaw',
      },
      goal: {
        vi: 'Bảo vệ ý tưởng bài viết châm biếm–văn hóa 6 lượt cùng Biên tập viên Cấp cao Evelyn Shaw, cân bằng giữa sắc sảo và tinh tế.',
        en: 'Pitch a sharp cultural satire column across 6 turns with Editor Evelyn Shaw, balancing edge and tact.',
      },
      intro: {
        vi: 'Bạn là cây bút chuyên mục Văn hóa đang thuyết trình ý tưởng loạt bài châm biếm về ngôn ngữ công sở hiện đại trước Biên tập viên Evelyn Shaw. Hãy bảo vệ ý tưởng bằng vốn từ Tuần 345 thật sắc nét!',
        en: 'You are a culture columnist pitching a satirical series on modern workplace buzzwords to Senior Editor Evelyn Shaw. Defend your angle with sharp C1 wit and editorial restraint.',
      },
      vocab: [
        {
          en: 'editorial',
          ipa: '/ˌed.ɪˈtɔːr.i.əl/',
          vi: 'thuộc về biên tập, bài xã luận hoặc quan điểm tòa soạn',
          example: 'Our editorial standard demands sharp critique backed by fair, accurate reporting.',
          exampleVi: 'Chuẩn mực biên tập của chúng tôi đòi hỏi phê bình sắc bén đi kèm tường thuật công bằng và chính xác.',
        },
        {
          en: 'subversive',
          ipa: '/səbˈvɜːr.sɪv/',
          vi: 'mang tính lật đổ ngầm các khuôn mẫu cũ, thách thức định kiến bằng tư duy mới',
          example: 'The sharpest satire feels gently subversive, questioning habits people assumed were natural.',
          exampleVi: 'Lối châm biếm sắc nhất mang tính thách thức ngầm nhẹ nhàng, đặt câu hỏi với những thói quen người ta ngỡ là hiển nhiên.',
        },
        {
          en: 'resonance',
          ipa: '/ˈrez.ən.əns/',
          vi: 'độ ngân vang, sức chạm và đồng cảm sâu rộng nơi người đọc',
          example: 'Cultural commentary achieves real resonance when readers nod, laugh, and recognize themselves.',
          exampleVi: 'Bình luận văn hóa đạt sức chạm thực sự khi độc giả vừa gật gù, vừa bật cười và nhận ra chính mình.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'cân chỉnh liều lượng, điều tiết sắc thái cho vừa vặn',
          example: 'Good editors help writers calibrate irony so the piece bites without feeling cruel.',
          exampleVi: 'Biên tập viên giỏi giúp tác giả cân chỉnh độ mỉa mai để bài viết sắc sảo mà không trở nên tàn nhẫn.',
        },
      ],
      patterns: [
        {
          en: 'To achieve lasting [resonance], an [editorial] satire must [calibrate] its [subversive] edge with tact.',
          vi: 'Để đạt [sức chạm] bền lâu, một bài châm biếm [biên tập] phải [cân chỉnh] mũi nhọn [thách thức khuôn mẫu] bằng sự khéo léo.',
        },
      ],
      pronunciation: [
        {
          sound: 'subversive /səbˈvɜːr.sɪv/ · resonance /ˈrez.ən.əns/',
          ipa: '/səbˈvɜːr.sɪv · ˈrez.ən.əns/',
          tip: {
            vi: 'Nhấn âm VER trong "subversive" và âm REZ trong "resonance" (REZ-ə-nəns).',
            en: 'Stress VER in "subversive" and REZ in "resonance" (REZ-ə-nəns).',
          },
          example: 'subversive · resonance · editorial',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Evelyn Shaw',
          text: 'Your pitch on corporate euphemisms looks promising—why turn it into satire instead of a straight essay?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Satire and parody expose oblique jargon faster, helping readers read between the lines while smiling.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Evelyn Shaw',
          text: 'I like the subversive angle, though how do we prevent the column from sounding caustic or tone-deaf?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We punch up at absurd systems with dry wit rather than mocking everyday workers caught inside them.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Evelyn Shaw',
          text: 'Smart calibration. Will there be wordplay in the headlines as well?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yes—one crisp pun per headline for resonance, keeping editorial clarity sharp and tactful.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt thuyết trình ý tưởng cùng Evelyn Shaw và thu âm 1 đoạn giới thiệu chuyên mục dài 1 phút.',
          en: 'Complete the 6-turn editorial pitch with Evelyn Shaw and record a 1-minute column intro.',
        },
      ],
      voicePromptEn: 'Great editorial satire calibrates subversive dry wit and wordplay to punch up with lasting cultural resonance.',
      voicePromptVi: 'Châm biếm tòa soạn xuất sắc biết cân chỉnh nét hài hước thách thức khuôn mẫu và lối chơi chữ để hướng lên trên với sức chạm văn hóa bền lâu.',
      nextDayTeaser: {
        vi: 'Tuần 346: Checkpoint 31 · Ôn tập tổng hợp C1 Tuần 337–345!',
        en: 'Week 346: Checkpoint 31 · C1 Weeks 337–345 Comprehensive Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi họp duyệt ý tưởng chuyên mục Châm biếm & Văn hóa cùng Biên tập viên Cấp cao Evelyn Shaw.',
          en: 'Newsroom pitch meeting for a satire & culture column with Senior Editor Evelyn Shaw.',
        },
        partnerName: 'Evelyn Shaw',
        learnerRole: 'Cây bút Chuyên mục Văn hóa (Culture Columnist)',
        lines: [
          {
            speaker: 'partner',
            en: 'I read your outline on corporate jargon and modern media—what makes satire the right vehicle for this editorial series?',
            vi: 'Tôi đã đọc đề cương của bạn về thuật ngữ công sở và truyền thông hiện đại—điều gì khiến châm biếm là hình thức phù hợp cho loạt bài xã luận này?',
          },
          {
            speaker: 'learner',
            en: 'Satire and light parody unpack corporate euphemisms vividly, inviting readers to read between the lines of oblique buzzwords with a wry smile.',
            vi: 'Châm biếm và nhại nhẹ nhàng bóc tách uyển ngữ công sở rất sống động, mời độc giả đọc vị hàm ý sau những từ sáo rỗng vòng vo với nụ cười mỉa mai nhẹ.',
            hint: {
              vi: 'Dùng "satire", "parody", "euphemisms", "read between the lines", và "wry".',
              en: 'Use "satire", "parody", "euphemisms", "read between the lines", and "wry".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sharp pitch. My main concern is tone—how do we keep the subversive edge from tipping into caustic or tone-deaf mockery?',
            vi: 'Ý tưởng sắc đấy. Điều tôi băn khoăn nhất là tông giọng—làm sao giữ nét thách thức ngầm mà không trượt sang chế giễu cay nghiệt hay thiếu nhạy cảm?',
          },
          {
            speaker: 'learner',
            en: 'We calibrate every draft carefully: punch up at empty hype with deadpan dry wit, while staying tactful toward real employees.',
            vi: 'Ta cân chỉnh từng bản nháp kỹ lưỡng: hướng mũi dùi lên thói phô trương rỗng tuếch bằng hài hước tỉnh bơ, đồng thời giữ sự khéo léo với nhân viên thật.',
            hint: {
              vi: 'Dùng "calibrate", "punch up", "deadpan", "dry wit", và "tactful".',
              en: 'Use "calibrate", "punch up", "deadpan", "dry wit", and "tactful".',
            },
          },
          {
            speaker: 'partner',
            en: 'That gives us real moral footing. What about the headlines—will you lean on wordplay or straight reporting?',
            vi: 'Điều đó tạo nền tảng đạo đức rất vững. Còn tiêu đề thì sao—bạn sẽ dùng chơi chữ hay viết trực diện?',
          },
          {
            speaker: 'learner',
            en: 'A single crisp pun or playful ambiguity per headline—just enough cleverness for cultural resonance without obscuring our point.',
            vi: 'Mỗi tiêu đề một lối chơi chữ gọn sắc hoặc đa nghĩa vừa đủ—đủ khéo léo để tạo sức chạm văn hóa mà không làm mờ thông điệp.',
            hint: {
              vi: 'Dùng "pun", "ambiguity", "cleverness", và "resonance".',
              en: 'Use "pun", "ambiguity", "cleverness", and "resonance".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w345-c1',
          label: { vi: 'Từ vựng châm biếm & sắc thái C1', en: 'C1 satire & subtext lexis' },
          description: { vi: 'Phân biệt chuẩn xác "satire", "parody", "euphemism", "dry wit", "wordplay".', en: 'Distinguished satire, parody, euphemisms, and wordplay with precision.' },
          maxPoints: 5,
        },
        {
          id: 'w345-c2',
          label: { vi: 'Cân chỉnh văn hóa & đạo đức hài hước', en: 'Ethical & cultural calibration' },
          description: { vi: 'Nêu rõ nguyên tắc "punch up", tránh "caustic" hay "tone-deaf" khi phản biện.', en: 'Articulated punching-up ethics and tactful tone calibration clearly.' },
          maxPoints: 5,
        },
        {
          id: 'w345-c3',
          label: { vi: 'Biểu cảm & nhịp nhấn thuyết trình', en: 'Witty, poised pitch delivery' },
          description: { vi: 'Giọng tự tin, kiểm soát nhịp nghỉ khi đưa ví dụ châm biếm và chơi chữ.', en: 'Confident pitch pacing with crisp control over ironic examples.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_346 = buildWeekLessons({
  weekNumber: 346,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 31 · Ôn tập C1 Tuần 337–345',
  weekTitleEn: 'Checkpoint 31 · C1 Weeks 337–345 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint31-historical-institutional-synthesis',
      title: {
        vi: 'Checkpoint 31: Tổng hợp Lịch sử hiện đại & Tư duy thể chế',
        en: 'Checkpoint 31: Modern History & Institutional Synthesis',
      },
      subtitle: {
        vi: 'continuity, paradigm, contextualize, lesson learned',
        en: 'Connect historical shifts to present-day global dilemmas',
      },
      goal: {
        vi: 'Hệ thống hóa năng lực diễn giải lịch sử hiện đại và các chuyển dịch thể chế từ chặng Tuần 337–345 ở chuẩn C1.',
        en: 'Synthesize modern historical trajectories and institutional continuity across Weeks 337–345 at C1 level.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Tuần 346 — Checkpoint 31! Chặng Tuần 337–345 rèn cho bạn tư duy nhân văn, văn hóa và phản biện C1: từ lịch sử hiện đại, triết học Khắc kỷ, ngôn ngữ học toàn cầu đến châm biếm văn hóa. Hôm nay ta củng cố năng lực đặt vấn đề trong bối cảnh lịch sử.',
        en: 'Welcome to Week 346 — Checkpoint 31! Across Weeks 337–345, you expanded your C1 humanities repertoire across modern history, practical philosophy, World Englishes, and cultural satire. Day 1 anchors historical contextualization.',
      },
      vocab: [
        {
          en: 'continuity',
          ipa: '/ˌkɑːn.təˈnuː.ə.t̬i/',
          vi: 'tính liên tục, mạch nối xuyên suốt qua các thời kỳ biến động',
          example: 'Historians trace institutional continuity beneath dramatic political headlines.',
          exampleVi: 'Các nhà sử học lần theo tính liên tục của thể chế ẩn dưới những dòng tít chính trị kịch tính.',
        },
        {
          en: 'paradigm',
          ipa: '/ˈper.ə.daɪm/',
          vi: 'hệ hình tư duy, khuôn mẫu nền tảng của một thời đại hoặc ngành học',
          example: 'Postwar multilateralism represented a major paradigm shift away from isolationist diplomacy.',
          exampleVi: 'Chủ nghĩa đa phương hậu chiến đại diện cho một sự chuyển dịch hệ hình lớn rời xa ngoại giao biệt lập.',
        },
        {
          en: 'contextualize',
          ipa: '/kənˈteks.tʃu.ə.laɪz/',
          vi: 'đặt sự kiện vào đúng bối cảnh lịch sử, văn hóa hoặc xã hội của nó',
          example: 'To avoid anachronism, writers must contextualize primary sources within their era.',
          exampleVi: 'Để tránh lỗi gán ghép thời đại, người viết phải đặt tư liệu gốc vào đúng bối cảnh thời kỳ của nó.',
        },
        {
          en: 'watershed moment',
          ipa: '/ˈwɑː.t̬ɚ.ʃed ˈmoʊ.mənt/',
          vi: 'thời khắc bước ngoặt mang tính phân thủy lịch sử',
          example: 'Decolonization proved a watershed moment that reshaped global representation.',
          exampleVi: 'Quá trình phi thực dân hóa là thời khắc bước ngoặt làm thay đổi diện mạo đại diện toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'When we [contextualize] a [watershed moment], we can distinguish genuine [paradigm] shifts from quiet institutional [continuity].',
          vi: 'Khi biết [đặt vào bối cảnh] một [thời khắc bước ngoặt], ta phân biệt được chuyển dịch [hệ hình] thực sự với [tính liên tục] thầm lặng của thể chế.',
        },
      ],
      pronunciation: [
        {
          sound: 'paradigm /ˈper.ə.daɪm/ · continuity /ˌkɑːn.təˈnuː.ə.t̬i/',
          ipa: '/ˈper.ə.daɪm · ˌkɑːn.təˈnuː.ə.t̬i/',
          tip: {
            vi: 'Chữ "g" trong "paradigm" hoàn toàn câm (PER-ə-dime); nhấn âm NOO trong "continuity".',
            en: 'The "g" in "paradigm" is silent (PER-ə-dime); stress NOO in "continuity".',
          },
          example: 'paradigm · continuity · contextualize',
        },
      ],
      audioLines: [
        'Checkpoint 31 opens by testing how clearly you connect past watersheds to modern decisions.',
        'Rather than treating headlines as unprecedented, C1 speakers contextualize change within long trajectories.',
        'Spot where a genuine paradigm shift occurred—and where institutional continuity quietly persisted.',
        'That disciplined perspective builds foresight without falling into clumsy historical analogies.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và luyện đọc chuẩn "paradigm" (âm "g" câm) rồi nêu 1 ví dụ về chuyển dịch hệ hình hiện đại.',
          en: 'Listen, drill the silent "g" in "paradigm", and record one modern example of a paradigm shift.',
        },
      ],
      voicePromptEn: 'Learning to contextualize each watershed moment separates real paradigm shifts from enduring institutional continuity.',
      voicePromptVi: 'Biết đặt từng thời khắc bước ngoặt vào đúng bối cảnh giúp phân biệt chuyển dịch hệ hình thật sự với tính liên tục bền bỉ của thể chế.',
      nextDayTeaser: {
        vi: 'Ngày 2: Checkpoint 31 Nghe hiểu — Triết lý Khắc kỷ, Tự chủ & Sức bền nội tâm!',
        en: 'Day 2: Checkpoint 31 Listening — Stoic Perspective, Discernment & Inner Equilibrium!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint31-philosophy-equilibrium-listening',
      title: {
        vi: 'Checkpoint 31 Nghe hiểu: Triết lý sống & Quân bình nội tâm',
        en: 'Checkpoint 31 Listening: Stoicism & Discernment',
      },
      subtitle: {
        vi: 'stoicism, discernment, equilibrium, introspection',
        en: 'Synthesize practical philosophy concepts in a C1 listening check',
      },
      goal: {
        vi: 'Nghe hiểu sâu các lập luận triết học thực hành về sự sáng suốt (discernment), tự vấn (introspection) và hoàn thành Listening Quiz 3 câu.',
        en: 'Demonstrate C1 listening comprehension of Stoic discernment and equilibrium across 3 quiz items.',
      },
      intro: {
        vi: 'Ngày 2 của Checkpoint 31 kết hợp ôn tập Triết học thực hành với bài kiểm tra nghe tốc độ chuẩn C1. Hãy lắng nghe kỹ để phân biệt đúng các sắc thái giữa tự chủ nội tâm và né tránh cảm xúc.',
        en: 'Day 2 of Checkpoint 31 pairs practical philosophy synthesis with a C1-paced listening check. Listen closely for how discernment and introspection turn Stoic theory into everyday stability.',
      },
      vocab: [
        {
          en: 'stoicism',
          ipa: '/ˈstoʊ.ɪ.sɪ.zəm/',
          vi: 'Chủ nghĩa Khắc kỷ (triết lý rèn đức hạnh, tự chủ và điềm tĩnh trước biến cố)',
          example: 'Modern stoicism appeals to clinicians and founders alike for its focus on controllable habits.',
          exampleVi: 'Chủ nghĩa Khắc kỷ hiện đại thu hút cả bác sĩ lẫn nhà sáng lập nhờ tập trung vào những thói quen kiểm soát được.',
        },
        {
          en: 'discernment',
          ipa: '/dɪˈsɜːrn.mənt/',
          vi: 'sự sáng suốt phân định rạch ròi (nhìn thấu bản chất và ưu tiên đúng việc)',
          example: 'Moral discernment helps leaders separate urgent noise from genuinely consequential choices.',
          exampleVi: 'Sự sáng suốt phân định giúp người lãnh đạo tách nhiễu loạn gấp gáp khỏi những lựa chọn thực sự hệ trọng.',
        },
        {
          en: 'equilibrium',
          ipa: '/ˌiː.kwəˈlɪb.ri.əm/',
          vi: 'trạng thái cân bằng ổn định về tâm lý hoặc hệ thống',
          example: 'After sudden disappointment, deliberate breathing and reframing restore emotional equilibrium.',
          exampleVi: 'Sau nỗi thất vọng bất ngờ, hít thở chủ đích và tái khung giúp khôi phục trạng thái cân bằng cảm xúc.',
        },
        {
          en: 'introspection',
          ipa: '/ˌɪn.trəˈspek.ʃən/',
          vi: 'sự tự vấn, soi chiếu nội tâm một cách trung thực',
          example: 'Without regular introspection, busy schedules easily replace purpose with mere motion.',
          exampleVi: 'Nếu thiếu sự tự vấn đều đặn, lịch trình bận rộn dễ thay thế mục đích sống bằng sự chuyển động đơn thuần.',
        },
      ],
      patterns: [
        {
          en: 'Regular [introspection] sharpens moral [discernment], allowing practical [stoicism] to anchor emotional [equilibrium].',
          vi: 'Sự [tự vấn] đều đặn mài sắc [khả năng phân định] đạo đức, giúp [Chủ nghĩa Khắc kỷ] thực hành giữ vững [trạng thái cân bằng] cảm xúc.',
        },
      ],
      pronunciation: [
        {
          sound: 'discernment /dɪˈsɜːrn.mənt/ · equilibrium /ˌiː.kwəˈlɪb.ri.əm/',
          ipa: '/dɪˈsɜːrn.mənt · ˌiː.kwəˈlɪb.ri.əm/',
          tip: {
            vi: 'Nhấn âm SERN trong "discernment" và âm LIB trong "equilibrium" (ee-kwə-LIB-ree-əm).',
            en: 'Stress SERN in "discernment" and LIB in "equilibrium" (ee-kwə-LIB-ree-əm).',
          },
          example: 'discernment · equilibrium · introspection',
        },
      ],
      audioLines: [
        'Practical stoicism begins with discernment: noticing where your agency ends and external chance begins.',
        'Through honest introspection, you catch anxious rumination before it hijacks your afternoon.',
        'That quiet pause restores equilibrium without turning into cold indifference toward the people around you.',
        'Ultimately, eudaimonia grows when character, temperance, and purposeful service stay aligned.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp Tuần 343, hoàn thành 3 câu Listening Quiz và tự tóm tắt bài học bằng 2 câu hoàn chỉnh.',
          en: 'Listen, complete the 3-item Checkpoint quiz, and summarize the philosophical takeaway in 2 spoken sentences.',
        },
      ],
      voicePromptEn: 'Practical stoicism unites honest introspection and moral discernment to safeguard inner equilibrium.',
      voicePromptVi: 'Chủ nghĩa Khắc kỷ thực hành kết hợp sự tự vấn trung thực và khả năng phân định sáng suốt để bảo vệ trạng thái cân bằng nội tâm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Checkpoint 31 Ngôn ngữ học — Chuyển mã, Ngữ vực & Tiếng Anh Toàn cầu!',
        en: 'Day 3: Checkpoint 31 Linguistics — Register Shifts & Mutual Intelligibility!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các luận điểm ôn tập Checkpoint 31 và chọn đáp án đúng nhất.',
          en: 'Listen to the Checkpoint 31 synthesis statements and select the best answer.',
        },
        items: [
          {
            id: 'w346-d2-q1',
            audioText: 'Practical stoicism begins with discernment: noticing where your agency ends and external chance begins.',
            question: {
              vi: 'Theo đoạn nghe, "discernment" trong Chủ nghĩa Khắc kỷ giúp ta phân biệt điều gì?',
              en: 'According to the clip, what does Stoic discernment help you distinguish?',
            },
            options: [
              'Which historical periods are worth memorizing',
              'The boundary between personal agency and external chance',
              'How to win every debate through sarcasm',
              'Whether hedonic pleasure lasts longer than sleep',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự sáng suốt phân định giúp nhận ra ranh giới giữa quyền tự chủ cá nhân và yếu tố may rủi bên ngoài.',
              en: 'Discernment identifies where personal agency ends and external chance begins.',
            },
          },
          {
            id: 'w346-d2-q2',
            audioText: 'Through honest introspection, you catch anxious rumination before it hijacks your afternoon.',
            question: {
              vi: 'Lợi ích trực tiếp của "honest introspection" là gì?',
              en: 'What immediate benefit comes from honest introspection?',
            },
            options: [
              'It eliminates every challenging task at work',
              'It spots anxious mental loops early before they take over your day',
              'It replaces the need for community altruism',
              'It guarantees permanent emotional excitement',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tự vấn trung thực giúp bắt được vòng lặp lo âu (rumination) trước khi nó chi phối cả buổi chiều.',
              en: 'Introspection catches rumination early before it hijacks your afternoon.',
            },
          },
          {
            id: 'w346-d2-q3',
            audioText: 'That quiet pause restores equilibrium without turning into cold indifference toward the people around you.',
            question: {
              vi: 'Khoảng dừng bình tĩnh đó khác với sự vô cảm lạnh lùng ở điểm nào?',
              en: 'How does that calm pause differ from cold indifference?',
            },
            options: [
              'It restores inner balance while keeping empathy for others intact',
              'It demands complete isolation from social life',
              'It encourages suppressing all disappointment permanently',
              'It focuses exclusively on chasing status and praise',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nó khôi phục sự cân bằng nội tâm (equilibrium) mà không biến thành thờ ơ lạnh nhạt với người xung quanh.',
              en: 'It restores inner equilibrium while remaining warm and caring toward others.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint31-linguistics-register-mastery',
      title: {
        vi: 'Checkpoint 31: Giọng điệu, Chuyển mã & Độ chuẩn xác Ngôn ngữ',
        en: 'Checkpoint 31: World Englishes & Register Mastery',
      },
      subtitle: {
        vi: 'register shift, mutual intelligibility, articulation, idiolect',
        en: 'Demonstrate agile C1 control across formal and informal contexts',
      },
      goal: {
        vi: 'Tổng hợp kiến thức Tuần 344 để điều chỉnh ngữ vực linh hoạt, phát âm rành mạch và tôn trọng bản sắc ngôn ngữ cá nhân (idiolect).',
        en: 'Consolidate Week 344 linguistics by calibrating register shifts, articulation, and mutual intelligibility.',
      },
      intro: {
        vi: 'Một người đạt chuẩn C1 không nói một giọng cứng đơ trong mọi tình huống, cũng không tự ti vì giọng vùng miền. Ngày 3 của Checkpoint 31 rèn phản xạ xoay chuyển ngữ vực và giữ độ sáng rõ toàn cầu.',
        en: 'C1 mastery means adapting register seamlessly across audiences without erasing your identity. Day 3 of Checkpoint 31 sharpens your sociolinguistic agility.',
      },
      vocab: [
        {
          en: 'register shift',
          ipa: '/ˈredʒ.ə.stɚ ʃɪft/',
          vi: 'sự chuyển đổi ngữ vực (từ thân mật sang trang trọng hoặc ngược lại tùy ngữ cảnh)',
          example: 'Seamless register shifts allow consultants to brief executives and chat warmly with junior engineers.',
          exampleVi: 'Khả năng chuyển đổi ngữ vực mượt mà giúp chuyên gia tư vấn vừa báo cáo lãnh đạo vừa trò chuyện thân thiện với kỹ sư trẻ.',
        },
        {
          en: 'mutual intelligibility',
          ipa: '/ˈmjuː.tʃu.əl ɪnˌtel.ə.dʒəˈbɪl.ə.t̬i/',
          vi: 'khả năng hai người nói các biến thể khác nhau vẫn nghe hiểu rõ ràng lẫn nhau',
          example: 'Clear word stress preserves mutual intelligibility across British, Indian, and American speakers.',
          exampleVi: 'Trọng âm từ rõ ràng bảo toàn khả năng hiểu lẫn nhau giữa người nói Anh, Ấn Độ và Mỹ.',
        },
        {
          en: 'articulation',
          ipa: '/ɑːrˌtɪk.jəˈleɪ.ʃən/',
          vi: 'sự phát âm rõ nét; hoặc cách diễn đạt ý tưởng khúc chiết, mạch lạc',
          example: 'Calm articulation of complex arguments carries authority in any accent.',
          exampleVi: 'Sự phát âm và diễn đạt khúc chiết các lập luận phức tạp luôn tạo uy tín ở bất kỳ giọng điệu nào.',
        },
        {
          en: 'idiolect',
          ipa: '/ˈɪd.i.oʊ.lekt/',
          vi: 'ngôn ngữ cá nhân (dấu ấn từ vựng và cách nói riêng của từng người)',
          example: 'Your reading habits and hometown experiences quietly shape your personal idiolect.',
          exampleVi: 'Thói quen đọc sách và trải nghiệm quê hương âm thầm định hình phong cách ngôn ngữ cá nhân của bạn.',
        },
      ],
      patterns: [
        {
          en: 'Effective [articulation] respects each speaker’s [idiolect] while using [register shifts] to protect [mutual intelligibility].',
          vi: 'Sự [diễn đạt khúc chiết] hiệu quả tôn trọng [dấu ấn ngôn ngữ cá nhân] của mỗi người nhưng vẫn dùng [chuyển đổi ngữ vực] để bảo vệ [khả năng hiểu lẫn nhau].',
        },
      ],
      pronunciation: [
        {
          sound: 'articulation /ɑːrˌtɪk.jəˈleɪ.ʃən/ · idiolect /ˈɪd.i.oʊ.lekt/',
          ipa: '/ɑːrˌtɪk.jəˈleɪ.ʃən · ˈɪd.i.oʊ.lekt/',
          tip: {
            vi: 'Nhấn âm LAY trong "articulation" và âm ID trong "idiolect" (ID-ee-oh-lekt).',
            en: 'Stress LAY in "articulation" and ID in "idiolect" (ID-ee-oh-lekt).',
          },
          example: 'articulation · idiolect · mutual intelligibility',
        },
      ],
      audioLines: [
        'Every fluent speaker carries a unique idiolect shaped by family, profession, and media.',
        'In global English, diversity of phonology is an asset as long as articulation stays clear.',
        'Knowing when to execute a register shift—dropping niche slang in mixed rooms—reflects real care.',
        'Mutual intelligibility turns World Englishes from a Babel of dialects into a shared civic bridge.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành 1 lần chuyển đổi ngữ vực: nói 1 câu góp ý dự án theo kiểu bạn bè rồi chuyển ngay sang kiểu hội đồng quản trị.',
          en: 'Listen and perform one live register shift aloud: state project feedback casually, then elevate it to boardroom C1.',
        },
      ],
      voicePromptEn: 'Respecting every idiolect while mastering crisp articulation and agile register shifts secures mutual intelligibility.',
      voicePromptVi: 'Tôn trọng dấu ấn ngôn ngữ cá nhân song hành với phát âm rành mạch và chuyển đổi ngữ vực linh hoạt bảo đảm khả năng hiểu lẫn nhau.',
      nextDayTeaser: {
        vi: 'Ngày 4: Checkpoint 31 Sắc thái văn hóa — Giải mã Châm biếm, Uyển ngữ & Chơi chữ!',
        en: 'Day 4: Checkpoint 31 Cultural Subtext — Satire, Euphemisms & Wordplay!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint31-subtext-cultural-savviness',
      title: {
        vi: 'Checkpoint 31: Giải mã Châm biếm, Chơi chữ & Sắc thái văn hóa',
        en: 'Checkpoint 31: Satire, Wordplay & Cultural Savviness',
      },
      subtitle: {
        vi: 'subtext, ironic detachment, nuanced critique, savviness',
        en: 'Read between diplomatic lines and calibrate humor across borders',
      },
      goal: {
        vi: 'Ôn tập khả năng đọc vị hàm ý (subtext), uyển ngữ và sắc thái hài hước châm biếm của Tuần 345 trước bối cảnh đa văn hóa.',
        en: 'Review how C1 communicators decode subtext, irony, and wordplay while calibrating cultural sensitivity.',
      },
      intro: {
        vi: 'Tiếng Anh trình độ cao hiếm khi nói thẳng tuột mọi điều: từ bài xã luận châm biếm đến thư phản hồi lịch thiệp, tầng nghĩa thật nằm ở subtext. Ngày 4 tổng hợp sự tinh nhạy văn hóa này.',
        en: 'Advanced English rarely puts every intention on the surface. From satirical columns to diplomatic memos, real meaning lives in subtext. Day 4 consolidates your cultural savviness.',
      },
      vocab: [
        {
          en: 'subtext',
          ipa: '/ˈsʌb.tekst/',
          vi: 'hàm ý sâu xa ẩn sau bề mặt câu chữ',
          example: 'Catching the subtext of a polite refusal saves you from misreading gentle boundaries.',
          exampleVi: 'Bắt được hàm ý của một lời từ chối lịch sự giúp bạn không hiểu nhầm những ranh giới nhẹ nhàng.',
        },
        {
          en: 'ironic detachment',
          ipa: '/aɪˈrɑː.nɪk dɪˈtætʃ.mənt/',
          vi: 'thái độ lùi lại mỉa mai nhẹ nhàng (quan sát sự phi lý như người ngoài cuộc tỉnh táo)',
          example: 'Essayists use ironic detachment to spotlight absurd trends without shouting.',
          exampleVi: 'Các nhà viết tiểu luận dùng thái độ mỉa mai điềm tĩnh để rọi sáng các xu hướng phi lý mà không cần gào thét.',
        },
        {
          en: 'nuanced critique',
          ipa: '/ˈnuː.ɑːnst krɪˈtiːk/',
          vi: 'lời phê bình tinh tế, đa chiều, ghi nhận mặt phức tạp của vấn đề',
          example: 'A nuanced critique balances playful satire with fair recognition of structural constraints.',
          exampleVi: 'Một lời phê bình giàu sắc thái cân bằng giữa châm biếm dí dỏm và ghi nhận công bằng những ràng buộc hệ thống.',
        },
        {
          en: 'savviness',
          ipa: '/ˈsæv.i.nəs/',
          vi: 'sự sành sỏi, nhạy bén thực tế trước quy tắc ngầm và văn hóa',
          example: 'Cultural savviness helps speakers recognize when a pun delights and when it falls flat.',
          exampleVi: 'Sự nhạy bén văn hóa giúp người nói nhận ra khi nào chơi chữ tạo hứng thú và khi nào nó lạc điệu.',
        },
      ],
      patterns: [
        {
          en: 'Cultural [savviness] lets us decode [subtext] and deliver a [nuanced critique] with light [ironic detachment] rather than hostility.',
          vi: 'Sự [nhạy bén văn hóa] giúp ta giải mã [hàm ý] và đưa ra [phê bình tinh tế] với chút [mỉa mai điềm tĩnh] thay vì thái độ thù địch.',
        },
      ],
      pronunciation: [
        {
          sound: 'savviness /ˈsæv.i.nəs/ · critique /krɪˈtiːk/',
          ipa: '/ˈsæv.i.nəs · krɪˈtiːk/',
          tip: {
            vi: 'Nhấn âm đầu SAV trong "savviness"; nhấn âm cuối TEEK trong "critique" (kri-TEEK).',
            en: 'Stress SAV in "savviness" and final TEEK in "critique" (kri-TEEK).',
          },
          example: 'savviness · subtext · critique',
        },
      ],
      audioLines: [
        'Understanding cultural subtext is what separates textbook accuracy from lived C1 fluency.',
        'Whether decoding a corporate euphemism or a satirical pun, pause to ask what remains unsaid.',
        'Gentle ironic detachment lets you offer nuanced critique without sliding into caustic cynicism.',
        'True cross-cultural savviness always pairs verbal agility with human warmth.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện đọc nhấn đúng trọng âm "critique" cùng "ironic", rồi tự nêu 1 ví dụ về "reading between the lines".',
          en: 'Listen, drill stress on "critique" and "ironic", and give one spoken example of reading between the lines.',
        },
      ],
      voicePromptEn: 'Cultural savviness decodes hidden subtext and channels ironic detachment into nuanced, humane critique.',
      voicePromptVi: 'Sự nhạy bén văn hóa giải mã hàm ý ẩn và chuyển hóa nét mỉa mai điềm tĩnh thành phê bình tinh tế, nhân văn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Liên kết đa chủ đề — Lập luận học thuật & văn hóa C1 chặt chẽ!',
        en: 'Day 5: Cross-disciplinary C1 synthesis and cohesive argumentation!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint31-cross-disciplinary-synthesis',
      title: {
        vi: 'Checkpoint 31: Kết nối Đa ngành & Lập luận C1 Chặt chẽ',
        en: 'Checkpoint 31: Cross-Disciplinary C1 Argumentation',
      },
      subtitle: {
        vi: 'synthesis, corroborate, counterpoint, cohesion',
        en: 'Weave history, philosophy, linguistics, and culture into unified speech',
      },
      goal: {
        vi: 'Rèn kỹ năng nối kết mượt mà nhiều lĩnh vực nhân văn (lịch sử, triết học, ngôn ngữ, văn hóa) thành một bài nói 1 phút giàu sức thuyết phục chuẩn C1.',
        en: 'Weave history, philosophy, linguistics, and cultural analysis into a cohesive 1-minute C1 argument.',
      },
      intro: {
        vi: 'Ở kỳ thi hoặc buổi thảo luận cấp cao, câu hỏi thường không đứng riêng một chủ đề mà đan xen lịch sử với đạo đức hay ngôn ngữ với văn hóa. Ngày 5 giúp bạn rèn bản lĩnh tổng hợp liên ngành trước Speed Drill và Diễn đàn cuối chặng.',
        en: 'High-level interviews and seminars rarely stay inside a single discipline. Day 5 trains your C1 ability to corroborate claims, introduce fair counterpoints, and maintain effortless cohesion across Weeks 337–345.',
      },
      vocab: [
        {
          en: 'synthesis',
          ipa: '/ˈsɪn.θə.sɪs/',
          vi: 'sự tổng hợp sáng tạo nhiều nguồn ý tưởng thành luận điểm thống nhất',
          example: 'Strong essays move beyond summary to genuine synthesis across history and ethics.',
          exampleVi: 'Bài luận hay vượt lên trên việc tóm tắt để đạt tới sự tổng hợp thực chất giữa lịch sử và đạo đức học.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố, xác chứng thêm bằng nguồn độc lập hoặc bằng chứng bổ sung',
          example: 'Archival letters corroborate oral testimonies about postwar community resilience.',
          exampleVi: 'Các bức thư lưu trữ củng cố thêm cho lời kể truyền miệng về sức bền cộng đồng thời hậu chiến.',
        },
        {
          en: 'counterpoint',
          ipa: '/ˈkaʊn.t̬ɚ.pɔɪnt/',
          vi: 'luận điểm đối trọng, góc nhìn bổ sung ngược chiều làm bài nói cân bằng hơn',
          example: 'Raising an honest counterpoint early makes your main thesis far more credible.',
          exampleVi: 'Đưa ra một luận điểm đối trọng trung thực từ sớm khiến luận án chính của bạn đáng tin cậy hơn hẳn.',
        },
        {
          en: 'cohesion',
          ipa: '/koʊˈhiː.ʒən/',
          vi: 'tính mạch lạc, gắn kết tự nhiên giữa các câu và ý trong diễn ngôn',
          example: 'Logical transitions give a spontaneous two-minute speech remarkable cohesion.',
          exampleVi: 'Các từ nối logic mang lại cho bài nói ứng biến hai phút tính mạch lạc đáng kinh ngạc.',
        },
      ],
      patterns: [
        {
          en: 'To maintain [cohesion] during cross-topic [synthesis], [corroborate] your thesis with evidence and honor one fair [counterpoint].',
          vi: 'Để giữ [tính mạch lạc] khi [tổng hợp] đa chủ đề, hãy [xác chứng] luận điểm bằng dẫn chứng và tôn trọng một [luận điểm đối trọng] xác đáng.',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · cohesion /koʊˈhiː.ʒən/',
          ipa: '/kəˈrɑː.bə.reɪt · koʊˈhiː.ʒən/',
          tip: {
            vi: 'Nhấn âm ROB trong "corroborate" và âm HEE trong "cohesion" (kết thúc bằng âm /ʒən/).',
            en: 'Stress ROB in "corroborate" and HEE in "cohesion" (ending in /ʒən/).',
          },
          example: 'corroborate · cohesion · counterpoint',
        },
      ],
      audioLines: [
        'Across Weeks 337 to 345, you practiced viewing complex topics through multiple human lenses.',
        'True C1 synthesis links historical precedent, Stoic self-command, linguistic diversity, and cultural wit.',
        'Whenever you speak unscripted, corroborate claims with concrete examples and acknowledge a thoughtful counterpoint.',
        'That disciplined cohesion turns scattered facts into memorable, persuasive English.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút kết nối ít nhất 2 chủ đề (ví dụ: lịch sử & ngôn ngữ hoặc triết học & hài hước).',
          en: 'Listen and record a 1-minute talk bridging at least two Checkpoint 31 themes seamlessly.',
        },
      ],
      voicePromptEn: 'Disciplined synthesis corroborates arguments with concrete evidence and honors fair counterpoints with clear cohesion.',
      voicePromptVi: 'Sự tổng hợp bài bản củng cố lập luận bằng dẫn chứng cụ thể và tôn trọng luận điểm đối trọng xác đáng với tính mạch lạc rõ ràng.',
      nextDayTeaser: {
        vi: 'Ngày 6: Checkpoint 31 Speed Drill — Xoay chuyển chủ đề C1 trong 8 giây!',
        en: 'Day 6: Checkpoint 31 Speed Drill — Rapid C1 Switching in 8 Seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week346-checkpoint31-speed-drill',
      title: {
        vi: 'Checkpoint 31 Speed Drill: Phản xạ tổng hợp C1 trong 8 giây',
        en: 'Checkpoint 31 Speed Drill: Rapid C1 Humanities Switching',
      },
      subtitle: {
        vi: 'nimble, extemporaneous, incisive, poised',
        en: 'Handle sudden topic switches across history, philosophy, language & wit',
      },
      goal: {
        vi: 'Bật phản xạ trôi chảy trong 8 giây khi câu hỏi chuyển đột ngột giữa lịch sử, triết học, ngôn ngữ và châm biếm văn hóa.',
        en: 'Switch seamlessly between Weeks 337–345 domains in 8-second extemporaneous C1 responses.',
      },
      intro: {
        vi: 'Bài Speed Drill cuối chặng Checkpoint 31! Không báo trước chủ đề—bạn sẽ nghe 3 câu hỏi xoay vòng qua lịch sử, Chủ nghĩa Khắc kỷ, tiếng Anh toàn cầu và châm biếm văn hóa, mỗi câu trả lời gói gọn sắc bén trong 8 giây.',
        en: 'Welcome to the Checkpoint 31 Speed Drill! Expect rapid domain switching across history, Stoicism, linguistics, and cultural satire—answer crisply within 8 seconds each.',
      },
      vocab: [
        {
          en: 'nimble',
          ipa: '/ˈnɪm.bəl/',
          vi: 'linh hoạt, nhanh nhạy xoay chuyển tư duy và ngôn từ',
          example: 'Live Q&A panels reward speakers who stay intellectually nimble under surprise follow-ups.',
          exampleVi: 'Các phiên hỏi đáp trực tiếp đánh giá cao diễn giả giữ được tư duy linh hoạt trước câu hỏi bất ngờ.',
        },
        {
          en: 'extemporaneous',
          ipa: '/ɪkˌstem.pəˈreɪ.ni.əs/',
          vi: 'ứng khẩu có chuẩn bị nền tảng nhưng không đọc thuộc lòng từng chữ',
          example: 'Extemporaneous speaking sounds natural because you organize ideas around keywords rather than scripts.',
          exampleVi: 'Nói ứng khẩu nghe tự nhiên vì bạn sắp xếp ý quanh từ khóa thay vì đọc thuộc lòng kịch bản.',
        },
        {
          en: 'incisive',
          ipa: '/ɪnˈsaɪ.sɪv/',
          vi: 'sắc bén, đi thẳng vào cốt lõi vấn đề',
          example: 'An incisive two-sentence answer often persuades a room faster than a ten-minute monologue.',
          exampleVi: 'Một câu trả lời sắc bén dài hai câu thường thuyết phục cả phòng nhanh hơn độc thoại mười phút.',
        },
        {
          en: 'poised',
          ipa: '/pɔɪzd/',
          vi: 'điềm đạm, tự tin và làm chủ phong thái',
          example: 'Remaining poised during tough questions signals credibility before you even finish speaking.',
          exampleVi: 'Giữ phong thái điềm đạm trước các câu hỏi hóc búa tạo ra sự tin cậy ngay cả trước khi bạn nói hết câu.',
        },
      ],
      patterns: [
        {
          en: 'Even in [extemporaneous] Q&A, staying [nimble] and [poised] helps you deliver an [incisive] answer in seconds.',
          vi: 'Ngay cả khi hỏi đáp [ứng khẩu], sự [linh hoạt] và [điềm đạm] giúp bạn đưa ra câu trả lời [sắc bén] chỉ trong vài giây.',
        },
      ],
      pronunciation: [
        {
          sound: 'extemporaneous /ɪkˌstem.pəˈreɪ.ni.əs/ · incisive /ɪnˈsaɪ.sɪv/',
          ipa: '/ɪkˌstem.pəˈreɪ.ni.əs · ɪnˈsaɪ.sɪv/',
          tip: {
            vi: 'Nhấn âm RAY trong "extemporaneous" và âm SY in "incisive" (in-SY-siv).',
            en: 'Stress RAY in "extemporaneous" and SY in "incisive" (in-SY-siv).',
          },
          example: 'extemporaneous · incisive · poised',
        },
      ],
      audioLines: [
        'Checkpoint drills measure real fluency when the topic pivots without warning.',
        'Stay poised, grab one clear anchor concept, and resist rambling past the core point.',
        'Whether discussing historical precedents, Stoic agency, or World Englishes, keep your phrasing incisive.',
        'Take a steady breath—your eight-second extemporaneous sprint starts now.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill Checkpoint 31 trong 8 giây/câu và kiểm tra độ rõ âm cuối.',
          en: 'Complete all 3 Checkpoint 31 Speed Drill prompts within 8 seconds each with clean ending sounds.',
        },
      ],
      voicePromptEn: 'Staying nimble and poised turns extemporaneous pressure into an incisive C1 performance.',
      voicePromptVi: 'Giữ sự linh hoạt và điềm đạm biến áp lực ứng khẩu thành màn trình diễn tiếng Anh C1 sắc bén.',
      nextDayTeaser: {
        vi: 'Ngày 7: Diễn đàn Checkpoint 31 — Hội thảo Văn hóa & Tư tưởng C1 cùng Giáo sư Elena Navarro!',
        en: 'Day 7: Checkpoint 31 Finale — C1 Humanities & Culture Forum with Dr. Elena Navarro!',
      },
      speedDrill: [
        {
          id: 'w346-sd1',
          promptEn: 'How can studying modern history protect leaders from repeating costly mistakes without misusing historical analogies?',
          promptVi: 'Nghiên cứu lịch sử hiện đại giúp lãnh đạo tránh lặp lại sai lầm đắt giá ra sao mà không lạm dụng phép loại suy lịch sử?',
          sampleAnswerEn: 'By contextualizing past precedents to spot structural trajectories while avoiding anachronism and unintended consequences.',
          sampleAnswerVi: 'Bằng cách đặt tiền lệ quá khứ vào đúng bối cảnh để nhận ra quỹ đạo cấu trúc, đồng thời tránh gán ghép thời đại và hệ quả ngoài dự tính.',
          targetSeconds: 8,
        },
        {
          id: 'w346-sd2',
          promptEn: 'What unites Stoic equanimity and global English communication in a stressful international workplace?',
          promptVi: 'Điều gì kết nối sự quân bình Khắc kỷ với giao tiếp tiếng Anh toàn cầu trong môi trường công sở quốc tế nhiều áp lực?',
          sampleAnswerEn: 'Personal agency and discernment—focusing on clear articulation, mutual accommodation, and calm composure under strain.',
          sampleAnswerVi: 'Quyền tự chủ và sự sáng suốt—tập trung vào phát âm rành mạch, điều chỉnh hai chiều và phong thái điềm tĩnh dưới áp lực.',
          targetSeconds: 8,
        },
        {
          id: 'w346-sd3',
          promptEn: 'When using humor or irony in a multicultural team, what single rule keeps your wit safe and effective?',
          promptVi: 'Khi dùng hài hước hay mỉa mai trong đội ngũ đa văn hóa, nguyên tắc cốt lõi nào giúp câu đùa vừa duyên vừa an toàn?',
          sampleAnswerEn: 'Stay tactful and punch up at shared absurdities—never caustic at teammates—while checking cultural subtext.',
          sampleAnswerVi: 'Giữ sự khéo léo và chỉ châm biếm điều phi lý chung—không cay nghiệt nhắm vào đồng nghiệp—đồng thời để ý sắc thái văn hóa.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week346-checkpoint31-humanities-forum-roleplay',
      title: {
        vi: 'Checkpoint 31: Diễn đàn Văn hóa – Tư tưởng C1',
        en: 'Checkpoint 31 Finale: C1 Humanities & Culture Forum',
      },
      subtitle: {
        vi: 'humanities, intellectual rigor, cultural fluency, eloquent',
        en: '6-turn Checkpoint 31 panel with Moderator Dr. Elena Navarro',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc buổi tọa đàm tổng kết Checkpoint 31 cùng Tiến sĩ Elena Navarro, kết nối lịch sử, triết học, ngôn ngữ và văn hóa chuẩn CEFR C1.',
        en: 'Pass Checkpoint 31 oral synthesis across 6 forum turns uniting history, philosophy, linguistics, and satire with Dr. Elena Navarro.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi đến bài đánh giá chốt chặng Checkpoint 31 (Tuần 337–345)! Hôm nay bạn ngồi trên ghế diễn giả tại Diễn đàn Nhân văn & Văn hóa do Tiến sĩ Elena Navarro điều phối—hãy thể hiện bản lĩnh C1 tự tin, mạch lạc và sâu sắc!',
        en: 'Congratulations on reaching the Checkpoint 31 Finale! Today you join Moderator Dr. Elena Navarro on stage at the Humanities & Culture Forum to showcase your C1 synthesis across Weeks 337–345.',
      },
      vocab: [
        {
          en: 'humanities',
          ipa: '/hjuːˈmæn.ə.t̬iz/',
          vi: 'khoa học nhân văn (lịch sử, triết học, ngôn ngữ, văn học và văn hóa)',
          example: 'The humanities train citizens to question easy slogans and evaluate complex human motives.',
          exampleVi: 'Khoa học nhân văn rèn cho công dân thói quen đặt câu hỏi trước khẩu hiệu dễ dãi và đánh giá động cơ phức tạp của con người.',
        },
        {
          en: 'intellectual rigor',
          ipa: '/ˌɪn.t̬əlˈek.tʃu.əl ˈrɪɡ.ɚ/',
          vi: 'sự chặt chẽ, nghiêm cẩn về mặt trí tuệ và lập luận',
          example: 'Intellectual rigor means welcoming counterpoints and checking sources before drawing sweeping conclusions.',
          exampleVi: 'Sự nghiêm cẩn trí tuệ nghĩa là đón nhận luận điểm đối trọng và kiểm tra nguồn trước khi rút ra kết luận rộng.',
        },
        {
          en: 'cultural fluency',
          ipa: '/ˈkʌl.tʃɚ.əl ˈfluː.ən.si/',
          vi: 'sự thông thạo văn hóa (hiểu ngữ cảnh, sắc thái, hài hước và quy tắc ứng xử ngầm)',
          example: 'True cultural fluency pairs grammatical precision with empathy for subtext and regional voices.',
          exampleVi: 'Sự thông thạo văn hóa thực thụ kết hợp chuẩn xác ngữ pháp với sự thấu cảm dành cho hàm ý và tiếng nói vùng miền.',
        },
        {
          en: 'eloquent',
          ipa: '/ˈel.ə.kwənt/',
          vi: 'hùng hồn, lưu loát và giàu sức lay động',
          example: 'Her eloquent closing statement wove historical memory and practical wisdom into a hopeful call to action.',
          exampleVi: 'Lời kết đầy sức lay động của cô ấy đã dệt ký ức lịch sử và trí tuệ thực hành thành lời kêu gọi hành động đầy hy vọng.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [intellectual rigor] in the [humanities] with warm [cultural fluency], C1 speakers become genuinely [eloquent] global thinkers.',
          vi: 'Khi kết hợp [sự chặt chẽ trí tuệ] trong [khoa học nhân văn] với [sự thông thạo văn hóa] ấm áp, người nói C1 trở thành những tư duy toàn cầu [giàu sức thuyết phục] thực thụ.',
        },
      ],
      pronunciation: [
        {
          sound: 'humanities /hjuːˈmæn.ə.t̬iz/ · eloquent /ˈel.ə.kwənt/',
          ipa: '/hjuːˈmæn.ə.t̬iz · ˈel.ə.kwənt/',
          tip: {
            vi: 'Nhấn âm MAN trong "humanities" (hyoo-MAN-ə-teez) và âm EL trong "eloquent".',
            en: 'Stress MAN in "humanities" (hyoo-MAN-ə-teez) and EL in "eloquent".',
          },
          example: 'humanities · intellectual rigor · eloquent',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Elena Navarro',
          text: 'Welcome to Checkpoint 31’s Humanities Forum! Why do history and philosophy still anchor modern communication?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'They supply intellectual rigor—historical contextualization prevents short-term panic while Stoic agency steadies judgment.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Elena Navarro',
          text: 'Well framed. How does studying World Englishes reshape how global teams collaborate?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It replaces accent stigma with mutual intelligibility, treating agile register shifts as shared accommodation.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Elena Navarro',
          text: 'And what role do satire and cultural subtext play in a polarized media world?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'When calibrated tactfully, wry wit punches up at hypocrisy and builds cultural fluency across divides.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại Diễn đàn Checkpoint 31 cùng Tiến sĩ Elena Navarro và tự chấm điểm tổng kết chặng Tuần 337–345.',
          en: 'Complete all 6 turns of the Checkpoint 31 Humanities Forum with Dr. Elena Navarro and complete your self-assessment.',
        },
      ],
      voicePromptEn: 'Combining intellectual rigor across the humanities with cultural fluency makes our English both nuanced and eloquent.',
      voicePromptVi: 'Kết hợp sự chặt chẽ trí tuệ trong khoa học nhân văn với sự thông thạo văn hóa giúp tiếng Anh của ta vừa giàu sắc thái vừa đầy sức thuyết phục.',
      nextDayTeaser: {
        vi: 'Chúc mừng bạn vượt qua Checkpoint 31! Sẵn sàng bước tiếp hành trình C1 nâng cao!',
        en: 'Checkpoint 31 complete! Ready to advance to the next stage of C1 mastery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Diễn đàn Văn hóa – Tư tưởng tổng kết Checkpoint 31 do Tiến sĩ Elena Navarro điều phối.',
          en: 'Checkpoint 31 Humanities & Culture Forum moderated by Dr. Elena Navarro.',
        },
        partnerName: 'Dr. Elena Navarro',
        learnerRole: 'Diễn giả Tổng kết Checkpoint 31 (Checkpoint 31 Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to our Checkpoint 31 Finale! Looking across modern history and practical philosophy, how do the humanities strengthen everyday leadership?',
            vi: 'Chào mừng đến Diễn đàn chốt chặng Checkpoint 31! Nhìn từ lịch sử hiện đại đến triết học thực hành, khoa học nhân văn củng cố năng lực lãnh đạo thường nhật thế nào?',
          },
          {
            speaker: 'learner',
            en: 'They cultivate intellectual rigor—contextualizing watersheds saves us from anachronism, while Stoic discernment and equanimity steady our choices.',
            vi: 'Nó rèn giũa sự chặt chẽ trí tuệ—đặt các bước ngoặt vào bối cảnh giúp tránh gán ghép thời đại, còn sự sáng suốt và quân bình Khắc kỷ giữ vững các lựa chọn của ta.',
            hint: {
              vi: 'Dùng "intellectual rigor", "contextualizing", "anachronism", "discernment", và "equanimity".',
              en: 'Use "intellectual rigor", "contextualizing", "anachronism", "discernment", and "equanimity".',
            },
          },
          {
            speaker: 'partner',
            en: 'A compelling synthesis. Turning to language itself, what should international organizations learn from World Englishes and sociolinguistics?',
            vi: 'Một sự tổng hợp rất thuyết phục. Chuyển sang khía cạnh ngôn ngữ, các tổ chức quốc tế cần học gì từ Tiếng Anh Toàn cầu và ngôn ngữ học xã hội?',
          },
          {
            speaker: 'learner',
            en: 'Prioritize mutual intelligibility over accent stigma—respect each speaker’s idiolect while using clear articulation and agile register shifts.',
            vi: 'Hãy ưu tiên khả năng hiểu lẫn nhau thay vì kỳ thị giọng điệu—tôn trọng dấu ấn cá nhân của mỗi người nói đồng thời giữ phát âm khúc chiết và chuyển ngữ vực linh hoạt.',
            hint: {
              vi: 'Dùng "mutual intelligibility", "stigma", "idiolect", "articulation", và "register shifts".',
              en: 'Use "mutual intelligibility", "stigma", "idiolect", "articulation", and "register shifts".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, in a fast-moving global culture, how do satire, wordplay, and subtext contribute to an eloquent public conversation?',
            vi: 'Cuối cùng, trong nền văn hóa toàn cầu chuyển động nhanh, châm biếm, chơi chữ và hàm ý đóng góp gì cho một cuộc đối thoại công chúng đầy sức thuyết phục?',
          },
          {
            speaker: 'learner',
            en: 'Tactful satire punches up at euphemisms and hype, sharpening cultural fluency so nuanced critique invites reflection without caustic division.',
            vi: 'Châm biếm khéo léo hướng mũi dùi lên uyển ngữ và thói phô trương, mài sắc sự thông thạo văn hóa để phê bình tinh tế khơi gợi suy ngẫm mà không gây chia rẽ cay nghiệt.',
            hint: {
              vi: 'Dùng "tactful", "satire", "punch up", "euphemisms", "cultural fluency", và "nuanced critique".',
              en: 'Use "tactful", "satire", "punch up", "euphemisms", "cultural fluency", and "nuanced critique".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w346-c1',
          label: { vi: 'Tổng hợp liên ngành Tuần 337–345', en: 'Cross-domain C1 synthesis (Weeks 337–345)' },
          description: { vi: 'Kết nối nhuần nhuyễn lịch sử, triết học, ngôn ngữ học và văn hóa châm biếm.', en: 'Wove history, philosophy, linguistics, and satire seamlessly together.' },
          maxPoints: 5,
        },
        {
          id: 'w346-c2',
          label: { vi: 'Độ chuẩn xác từ vựng & sắc thái C1', en: 'C1 lexical precision & nuance' },
          description: { vi: 'Vận dụng tự nhiên các từ khóa trừu tượng, rào đón hợp lý và cân bằng phản biện.', en: 'Used abstract C1 vocabulary with measured counterpoints and nuance.' },
          maxPoints: 5,
        },
        {
          id: 'w346-c3',
          label: { vi: 'Phong thái hùng biện & phát âm rõ nét', en: 'Eloquent delivery & articulation' },
          description: { vi: 'Giọng nói điềm tĩnh, nhấn đúng trọng âm từ dài và giữ nhịp hội thảo tự nhiên.', en: 'Poised forum pacing with crisp stress on complex multisyllabic words.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_342_TO_346: LessonDay[] = [
  ...WEEK_342,
  ...WEEK_343,
  ...WEEK_344,
  ...WEEK_345,
  ...WEEK_346,
];
